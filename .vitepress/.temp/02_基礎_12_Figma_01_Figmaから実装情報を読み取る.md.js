import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"Figmaから実装情報を読み取る","description":"","frontmatter":{},"headers":[{"level":2,"title":"確認したいことから選ぶ","slug":"確認したいことから選ぶ","link":"#確認したいことから選ぶ","children":[]},{"level":2,"title":"最初に数値の対象を確認する","slug":"最初に数値の対象を確認する","link":"#最初に数値の対象を確認する","children":[]},{"level":2,"title":"FigmaとHTML・CSSの担当を分ける","slug":"figmaとhtmlcssの担当を分ける","link":"#figmaとhtmlcssの担当を分ける","children":[]},{"level":2,"title":"この分野で扱わないこと","slug":"この分野で扱わないこと","link":"#この分野で扱わないこと","children":[]}],"relativePath":"02_基礎/12_Figma/01_Figmaから実装情報を読み取る.md","filePath":"02_基礎/12_Figma/01_Figmaから実装情報を読み取る.md"}');
const _sfc_main = { name: "02_基礎/12_Figma/01_Figmaから実装情報を読み取る.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="01_figmaから実装情報を読み取る" tabindex="-1">Figmaから実装情報を読み取る <a class="header-anchor" href="#01_figmaから実装情報を読み取る" aria-label="Permalink to &quot;Figmaから実装情報を読み取る&quot;">​</a></h1><p>Figmaのカンプから実装情報を読むときは、選択したレイヤーの数値をそのままCSSや書き出し設定へ移さない。まず、その数値が表示領域、画像レイヤー、マスク、文字の選択枠のどれを表しているか確認する。</p><h2 id="確認したいことから選ぶ" tabindex="-1">確認したいことから選ぶ <a class="header-anchor" href="#確認したいことから選ぶ" aria-label="Permalink to &quot;確認したいことから選ぶ&quot;">​</a></h2><table tabindex="0"><thead><tr><th>確認したいこと</th><th>読む場所</th></tr></thead><tbody><tr><td>書き出し幅だけ指定され、高さをどう決めるか分からない</td><td><a href="./02_画像レイヤーから書き出し寸法を求める.html">画像レイヤーから書き出し寸法を求める</a></td></tr><tr><td>FigmaのAutoやpx指定を、JSONの値やCSSで選んだ値と混同したくない</td><td><a href="./03_Figmaの指定とCSSの値を分ける.html">Figmaの指定とCSSの値を分ける</a></td></tr><tr><td>文字スタイルの名前を付け、JSONでAutoや明示値を確認したい</td><td><a href="./04_文字スタイルをJSONへ渡す.html">文字スタイルをJSONへ渡す</a></td></tr><tr><td>カンプの列幅と横間隔を、CSSの割合へどう直すか知りたい</td><td><a href="./05_カンプからcolumn-gapの割合を決める.html">カンプからcolumn-gapの割合を決める</a></td></tr><tr><td>書き出した画像を自然比率・比率枠・固定高のどれで表示するか決めたい</td><td><a href="./../01_HTML・CSS/14_レスポンシブ画像設計/01_レスポンシブ画像設計の選び方.html">レスポンシブ画像設計の選び方</a></td></tr><tr><td>Figmaとブラウザで文字や箱の寸法が違う理由を確認したい</td><td><a href="./../01_HTML・CSS/07_ブラウザ挙動と表示のズレ/03_カンプとブラウザで測る場所をそろえる.html">カンプとブラウザで測る場所をそろえる</a></td></tr></tbody></table><h2 id="最初に数値の対象を確認する" tabindex="-1">最初に数値の対象を確認する <a class="header-anchor" href="#最初に数値の対象を確認する" aria-label="Permalink to &quot;最初に数値の対象を確認する&quot;">​</a></h2><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>Figmaで選択したものは何か</span></span>
<span class="line"><span>├─ 表示フレーム・マスク</span></span>
<span class="line"><span>│  → 見せる範囲の大きさ</span></span>
<span class="line"><span>├─ 画像レイヤー</span></span>
<span class="line"><span>│  → 配置された画像レイヤーの大きさと比率</span></span>
<span class="line"><span>├─ グループ</span></span>
<span class="line"><span>│  → 複数レイヤーを含む外接範囲</span></span>
<span class="line"><span>└─ 文字レイヤー</span></span>
<span class="line"><span>   → 文字の選択枠。ブラウザの行ボックスとは別</span></span></code></pre></div><p>同じ場所を選んでいるように見えても、親フレームと子の画像レイヤーではW・Hが違うことがある。どのレイヤーを書き出すのか、どの領域をWeb上で再現するのかを先に分ける。</p><h2 id="figmaとhtmlcssの担当を分ける" tabindex="-1">FigmaとHTML・CSSの担当を分ける <a class="header-anchor" href="#figmaとhtmlcssの担当を分ける" aria-label="Permalink to &quot;FigmaとHTML・CSSの担当を分ける&quot;">​</a></h2><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>Figma</span></span>
<span class="line"><span>→ 素材の範囲、レイヤーの比率、書き出し対象を確認する</span></span>
<span class="line"><span></span></span>
<span class="line"><span>画像ファイル</span></span>
<span class="line"><span>→ 書き出されたピクセル寸法と画像内容を持つ</span></span>
<span class="line"><span></span></span>
<span class="line"><span>HTML・CSS</span></span>
<span class="line"><span>→ Web上の表示領域と、枠内での見せ方を決める</span></span></code></pre></div><p>Figma上の画像を書き出した寸法と、Web上で表示する幅・高さは別である。書き出し画像が大きくても、CSSの表示領域が同じ大きさになるとは限らない。</p><h2 id="この分野で扱わないこと" tabindex="-1">この分野で扱わないこと <a class="header-anchor" href="#この分野で扱わないこと" aria-label="Permalink to &quot;この分野で扱わないこと&quot;">​</a></h2><p>Figmaの操作一覧や全機能を順番に説明する分野にはしない。実装時に判断が必要になった内容から、対象、数値、書き出しを分けて追加する。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("02_基礎/12_Figma/01_Figmaから実装情報を読み取る.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _01_Figma___________ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _01_Figma___________ as default
};
