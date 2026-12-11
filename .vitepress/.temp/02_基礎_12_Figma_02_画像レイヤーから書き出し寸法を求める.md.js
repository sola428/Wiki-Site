import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"画像レイヤーから書き出し寸法を求める","description":"","frontmatter":{},"headers":[{"level":2,"title":"最初に書き出す対象を決める","slug":"最初に書き出す対象を決める","link":"#最初に書き出す対象を決める","children":[]},{"level":2,"title":"幅から高さを求める","slug":"幅から高さを求める","link":"#幅から高さを求める","children":[]},{"level":2,"title":"「元画像のピクセル寸法」とは区別する","slug":"元画像のピクセル寸法とは区別する","link":"#元画像のピクセル寸法とは区別する","children":[]},{"level":2,"title":"判断手順","slug":"判断手順","link":"#判断手順","children":[]},{"level":2,"title":"レイヤー寸法だけでは判断できない場合","slug":"レイヤー寸法だけでは判断できない場合","link":"#レイヤー寸法だけでは判断できない場合","children":[]},{"level":2,"title":"このページのまとめ","slug":"このページのまとめ","link":"#このページのまとめ","children":[]}],"relativePath":"02_基礎/12_Figma/02_画像レイヤーから書き出し寸法を求める.md","filePath":"02_基礎/12_Figma/02_画像レイヤーから書き出し寸法を求める.md"}');
const _sfc_main = { name: "02_基礎/12_Figma/02_画像レイヤーから書き出し寸法を求める.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="02_画像レイヤーから書き出し寸法を求める" tabindex="-1">画像レイヤーから書き出し寸法を求める <a class="header-anchor" href="#02_画像レイヤーから書き出し寸法を求める" aria-label="Permalink to &quot;画像レイヤーから書き出し寸法を求める&quot;">​</a></h1><p>画像の書き出し幅だけが指定されている場合、その数字だけでは高さは決まらない。書き出す画像レイヤーのW・Hから比率を確認し、その比率を保って高さを求める。</p><h2 id="最初に書き出す対象を決める" tabindex="-1">最初に書き出す対象を決める <a class="header-anchor" href="#最初に書き出す対象を決める" aria-label="Permalink to &quot;最初に書き出す対象を決める&quot;">​</a></h2><p>Figmaでは、表示フレーム、マスク、画像レイヤーが異なる寸法を持つことがある。</p><table tabindex="0"><thead><tr><th>選択対象</th><th>数値が表すもの</th><th>書き出し比率に使う場合</th></tr></thead><tbody><tr><td>表示フレーム</td><td>カンプ上で見せる領域</td><td>表示領域そのものを書き出す場合</td></tr><tr><td>マスク</td><td>画像を見せる範囲</td><td>マスク後の見た目を書き出す場合</td></tr><tr><td>画像レイヤー</td><td>配置された画像レイヤーの範囲</td><td>画像レイヤー自体を書き出す場合</td></tr><tr><td>グループ</td><td>含まれるレイヤー全体の外接範囲</td><td>グループ全体を書き出す場合</td></tr></tbody></table><p>親フレームの寸法を見ただけでは、子の画像レイヤーの比率は分からない。仕様が画像レイヤー自体の書き出しを求めているなら、画像レイヤーを選択してW・Hを確認する。</p><h2 id="幅から高さを求める" tabindex="-1">幅から高さを求める <a class="header-anchor" href="#幅から高さを求める" aria-label="Permalink to &quot;幅から高さを求める&quot;">​</a></h2><p>次は、元の教材や案件とは関係のない一般例である。</p><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>仕様の書き出し幅</span></span>
<span class="line"><span>1800px</span></span>
<span class="line"><span></span></span>
<span class="line"><span>Figmaの表示フレーム</span></span>
<span class="line"><span>1200 × 600</span></span>
<span class="line"><span></span></span>
<span class="line"><span>Figmaの画像レイヤー</span></span>
<span class="line"><span>1200 × 800</span></span></code></pre></div><p>書き出す対象が画像レイヤーなら、使う比率は<code>1200 : 800</code>である。表示フレームの<code>1200 : 600</code>は、カンプ上で見せる範囲なので使わない。</p><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>1200 : 800 = 1800 : x</span></span>
<span class="line"><span></span></span>
<span class="line"><span>x = 800 × 1800 ÷ 1200</span></span>
<span class="line"><span>  = 1200</span></span></code></pre></div><p>したがって、書き出し寸法は次のようになる。</p><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>Figmaの画像レイヤー</span></span>
<span class="line"><span>1200 × 800</span></span>
<span class="line"><span></span></span>
<span class="line"><span>同じ比率で幅1800pxへ変更</span></span>
<span class="line"><span>↓</span></span>
<span class="line"><span></span></span>
<span class="line"><span>書き出しファイル</span></span>
<span class="line"><span>1800 × 1200</span></span></code></pre></div><h2 id="元画像のピクセル寸法とは区別する" tabindex="-1">「元画像のピクセル寸法」とは区別する <a class="header-anchor" href="#元画像のピクセル寸法とは区別する" aria-label="Permalink to &quot;「元画像のピクセル寸法」とは区別する&quot;">​</a></h2><p>Figmaの右パネルに表示されるW・Hは、Figma上に配置されたレイヤーの寸法である。画像ファイルが元から持っていたピクセル寸法と常に同じとは限らない。</p><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>元画像ファイルのピクセル寸法</span></span>
<span class="line"><span>→ 読み込む前の画像ファイルが持つ寸法</span></span>
<span class="line"><span></span></span>
<span class="line"><span>Figma上の画像レイヤー寸法</span></span>
<span class="line"><span>→ カンプ内で配置・拡大縮小されたレイヤーの寸法</span></span>
<span class="line"><span></span></span>
<span class="line"><span>書き出しファイルのピクセル寸法</span></span>
<span class="line"><span>→ Figmaの書き出し設定から生成されたファイルの寸法</span></span>
<span class="line"><span></span></span>
<span class="line"><span>Web上の表示寸法</span></span>
<span class="line"><span>→ HTML・CSSとレイアウト計算で決まる寸法</span></span></code></pre></div><p>「幅1800pxで書き出す」という指定は、元画像が最初から幅1800pxだったことを意味しない。書き出し後の目標幅である。</p><h2 id="判断手順" tabindex="-1">判断手順 <a class="header-anchor" href="#判断手順" aria-label="Permalink to &quot;判断手順&quot;">​</a></h2><ol><li>仕様から、書き出し対象と指定済みの幅を確認する。</li><li>Figmaで表示フレーム、マスク、画像レイヤーの階層を確認する。</li><li>実際に書き出すレイヤーを選択し、そのW・Hを確認する。</li><li>書き出し対象の比率を保って、指定幅から高さを計算する。</li><li>書き出したファイルのピクセル寸法と比率を確認する。</li><li>Web上の表示領域は、書き出し寸法とは別にHTML・CSSで決める。</li></ol><h2 id="レイヤー寸法だけでは判断できない場合" tabindex="-1">レイヤー寸法だけでは判断できない場合 <a class="header-anchor" href="#レイヤー寸法だけでは判断できない場合" aria-label="Permalink to &quot;レイヤー寸法だけでは判断できない場合&quot;">​</a></h2><p>次の場合は、表示されているW・Hだけで決めない。</p><ul><li>長方形の塗りとして画像が設定され、クロップ状態になっている</li><li>グループに文字や装飾が含まれている</li><li>マスク後の見た目と、マスク前の画像のどちらを書き出すか不明</li><li>元画像の解像度が不足し、指定幅へ拡大すると画質が落ちる</li><li>書き出し倍率や最終用途が仕様から分からない</li></ul><p>この場合は、どの範囲を画像ファイルとして必要としているか確認する。画面上の表示領域の作り方は<a href="./../01_HTML・CSS/14_レスポンシブ画像設計/01_レスポンシブ画像設計の選び方.html">レスポンシブ画像設計の選び方</a>へ分ける。</p><h2 id="このページのまとめ" tabindex="-1">このページのまとめ <a class="header-anchor" href="#このページのまとめ" aria-label="Permalink to &quot;このページのまとめ&quot;">​</a></h2><ul><li>幅だけの指定では、書き出し高さはまだ決まらない。</li><li>表示フレームではなく、実際に書き出す対象のW・Hから比率を確認する。</li><li>Figmaのレイヤー寸法を、元画像ファイルのピクセル寸法と同一視しない。</li><li>書き出しファイルの寸法と、Web上の表示寸法を分ける。</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("02_基礎/12_Figma/02_画像レイヤーから書き出し寸法を求める.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _02___________________ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _02___________________ as default
};
