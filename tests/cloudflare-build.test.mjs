import { describe, test, beforeEach, afterEach } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { createHash } from 'node:crypto'
import { spawnSync } from 'node:child_process'
import { ROOT } from '../scripts/sync.mjs'

describe('Cloudflare build of committed docs',()=>{
  let base,repo;
  const write=(rel,text)=>{const f=path.join(repo,rel);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,text)};
  const run=(args=[],env={})=>spawnSync(process.execPath,['scripts/site.mjs','build-cloudflare',...args],{
    cwd:repo,encoding:'utf8',env:{...process.env,CI:'true',SITE_BASE:'/',FIXTURE_BAD_LINK:'',FIXTURE_BUILD_FAILURE:'',...env},timeout:30000,windowsHide:true
  });
  const builderRan=()=>fs.existsSync(path.join(repo,'builder-ran'));
  beforeEach(()=>{
    base=fs.mkdtempSync(path.join(os.tmpdir(),'wiki-site-cloudflare-'));
    repo=path.join(base,'repo');fs.mkdirSync(repo);
    write('package.json',JSON.stringify({type:'module'}));
    for(const p of ['scripts/site.mjs','scripts/sync.mjs','scripts/check.mjs','scripts/logging.mjs','.vitepress/public-links.mjs']){
      const dest=path.join(repo,p);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.copyFileSync(path.join(ROOT,p),dest);
    }
    fs.mkdirSync(path.join(repo,'node_modules'));
    for(const dependency of ['markdown-it','parse5','saxes'])fs.symlinkSync(path.join(ROOT,'node_modules',dependency),path.join(repo,'node_modules',dependency),process.platform==='win32'?'junction':'dir');
    write('node_modules/vitepress/package.json','{"type":"commonjs"}');
    write('node_modules/vitepress/bin/vitepress.js',[
      'const fs = require("node:fs")',
      'fs.writeFileSync("builder-ran", "yes")',
      'if (process.env.FIXTURE_BUILD_FAILURE) process.exit(42)',
      'fs.mkdirSync("site", { recursive: true })',
      'fs.writeFileSync("site/index.html", process.env.FIXTURE_BAD_LINK ? "<a href=\\"missing.html\\">bad</a>" : "<!doctype html><title>Fixture</title><p>Text</p>")'
    ].join('\n'));
    write('publish.json',JSON.stringify({
      article_roots:['articles'],reference_roots:[],asset_roots:[],asset_extensions:[],
      deny_components:[],deny_prefixes:['.','00_'],deny_files:[],exclude:[]
    }));
    const docs={'index.md':'# Home\n','articles/a.md':'# Text\n'};
    const files={};
    for(const [p,text]of Object.entries(docs)){
      write('docs/'+p,text);files[p]=createHash('sha256').update(text).digest('hex');
    }
    write('docs/.wiki-site-owned','');
    write('sync-manifest.json',JSON.stringify({files,missing:[],errors:[],corrections:[],article_count:1,asset_count:0}));
  });
  afterEach(()=>{
    const resolved=fs.realpathSync(base),parent=fs.realpathSync(os.tmpdir()),rel=path.relative(parent,resolved);
    assert(rel&&!rel.startsWith('..')&&!path.isAbsolute(rel));
    fs.rmSync(base,{recursive:true,force:true});
  });
  test('builds and verifies committed docs with no Wiki source and without reading local source settings',()=>{
    write('local.json','{invalid local configuration');
    const before=fs.readFileSync(path.join(repo,'sync-manifest.json'));
    const result=run();
    assert.equal(result.status,0,result.stdout+result.stderr);
    assert.match(result.stdout,/Publication scope OK/);
    assert.match(result.stdout,/Built site OK/);
    assert(builderRan());
    assert.deepEqual(fs.readFileSync(path.join(repo,'sync-manifest.json')),before);
    assert.equal(fs.existsSync(path.join(base,'wiki')),false);
  });
  test('edited committed docs stop the build before VitePress runs',()=>{
    write('docs/articles/a.md','# Changed\n');
    const result=run();
    assert.notEqual(result.status,0);
    assert.match(result.stderr,/Edited or missing generated file/);
    assert.equal(builderRan(),false);
  });
  test('an unexpected file stops the build before VitePress runs',()=>{
    write('docs/private/secret.md','# Private\n');
    const result=run();
    assert.notEqual(result.status,0);
    assert.match(result.stderr,/Unexpected docs file/);
    assert.equal(builderRan(),false);
  });
  test('a failed VitePress build returns failure',()=>{
    const result=run([],{FIXTURE_BUILD_FAILURE:'1'});
    assert.notEqual(result.status,0);
    assert.match(result.stderr,/VitePress exited: 42/);
  });
  test('broken generated links fail the build after VitePress runs',()=>{
    const result=run([],{FIXTURE_BAD_LINK:'1'});
    assert.notEqual(result.status,0);
    assert(builderRan());
    assert.match(result.stderr,/missing built target/);
  });
  test('a GitHub Pages base path is rejected for the Cloudflare entry',()=>{
    const result=run([],{SITE_BASE:'/Wiki-Site/'});
    assert.notEqual(result.status,0);
    assert.match(result.stderr,/Cloudflare Pages requires SITE_BASE/);
    assert.equal(builderRan(),false);
  });
  test('the Cloudflare entry cannot accidentally synchronize a source directory',()=>{
    const result=run(['--source',path.join(base,'wiki')]);
    assert.notEqual(result.status,0);
    assert.match(result.stderr,/--source is not supported/);
    assert.equal(builderRan(),false);
  });
  test('the deployment command stops when its test command fails',()=>{
    const pkg=JSON.parse(fs.readFileSync(path.join(ROOT,'package.json'),'utf8'));
    write('package.json',JSON.stringify({type:'module',scripts:{
      test:'node -e "process.exit(23)"','build:cloudflare':pkg.scripts['build:cloudflare']
    }}));
    const options={cwd:repo,encoding:'utf8',env:{...process.env,CI:'true',SITE_BASE:'/'},timeout:30000,windowsHide:true};
    const result=process.env.npm_execpath
      ?spawnSync(process.execPath,[process.env.npm_execpath,'run','build:cloudflare'],options)
      :spawnSync(process.platform==='win32'?'npm.cmd':'npm',['run','build:cloudflare'],{...options,shell:process.platform==='win32'});
    assert.notEqual(result.status,0,result.stdout+result.stderr);
    assert.match(result.stdout,/process\.exit\(23\)/);
    assert.equal(builderRan(),false);
  });
});
