import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"Figmaの指定とCSSの値を分ける","description":"","frontmatter":{},"headers":[{"level":2,"title":"どの段階の値かを分ける","slug":"どの段階の値かを分ける","link":"#どの段階の値かを分ける","children":[]},{"level":2,"title":"行の高さで見る","slug":"行の高さで見る","link":"#行の高さで見る","children":[]},{"level":2,"title":"このページのまとめ","slug":"このページのまとめ","link":"#このページのまとめ","children":[]}],"relativePath":"02_基礎/12_Figma/03_Figmaの指定とCSSの値を分ける.md","filePath":"02_基礎/12_Figma/03_Figmaの指定とCSSの値を分ける.md"}');
const _sfc_main = { name: "02_基礎/12_Figma/03_Figmaの指定とCSSの値を分ける.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="03_figmaの指定とcssの値を分ける" tabindex="-1">Figmaの指定とCSSの値を分ける</h1><p>Figmaで確認した指定は、CSSで採用する値と同じとは限らない。元の指定を先に残し、変換や表示調整は実装側の判断として分ける。</p><h2 id="どの段階の値かを分ける" tabindex="-1">どの段階の値かを分ける</h2><table tabindex="0"><thead><tr><th>段階</th><th>確認すること</th></tr></thead><tbody><tr><td>Figmaの指定</td><td>選択した文字レイヤーやスタイルに、どの値・単位・Autoが指定されているか</td></tr><tr><td>JSONの値</td><td>書き出しツールが、その情報のうち何をどの形式で残したか</td></tr><tr><td>CSSの値</td><td>元の指定を踏まえ、ブラウザでは何を指定したか</td></tr><tr><td>ブラウザの結果</td><td>指定したCSSで、実際にどう表示されたか</td></tr></tbody></table><p>JSONはカンプの全情報ではない。書き出す対象や形式によって、直接指定された値が含まれなかったり、表現が変わったりする。JSONに値が見当たらないときは「Figmaでも未指定」と決めず、元のレイヤーやスタイルを確認する。</p><h2 id="行の高さで見る" tabindex="-1">行の高さで見る</h2><p>たとえばFigmaで、文字サイズが18px、行の高さが27pxと明示されていたとする。元の指定は<code>27px</code>である。</p><p>CSSでは、文字サイズに行の高さを連動させたいなら、単位なしの倍率を検討する。</p><div class="language-css vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">css</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">.text</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> {</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">  font-size</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">18</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">px</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">;</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">  line-height</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">1.5</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">;</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">}</span></span></code></pre></div><p>この文字サイズでは<code>18px × 1.5 = 27px</code>相当になる。ただし、<code>1.5</code>は文字サイズに連動する倍率で、固定の<code>27px</code>とは意味が違う。行の高さを固定する判断なら、CSSも<code>line-height: 27px</code>にする。どちらを採用しても、Figmaの元指定が<code>1.5</code>だったことにはしない。</p><p>Figmaで行の高さがAutoなら、元の指定はAutoのまま記録する。CSSでは<code>line-height: normal</code>から試せるが、Figmaとブラウザの見た目が必ず一致するわけではない。</p><p>フォントファイルには、基準線より上の高さを表すアセンダー、下の深さを表すディセンダーなどのフォントメトリクスがある。使うフォントファイルが違えば、Autoや<code>normal</code>で得られる行の高さや、行の中での文字の見え方も変わり得る。固定の<code>27px</code>を指定した場合、その値自体は変わらないが、文字の見え方は変わり得る。</p><p>表示を見てCSSを調整しても、Figmaの元指定まで変更しない。行の高さの計算や<code>normal</code>の挙動は<a href="./../01_HTML・CSS/08_インラインと行の仕組み/01_文字の行間と高さを確認する.html">文字の行間と高さを確認する</a>で確認する。</p><h2 id="このページのまとめ" tabindex="-1">このページのまとめ</h2><ul><li>Figmaの指定、JSONの値、CSSの値、ブラウザの結果を分ける。</li><li>JSONにない値を、Figmaでも未指定だったと決めない。</li><li>CSSで倍率への変換や表示調整をしても、Figmaの元指定は書き換えない。</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("02_基礎/12_Figma/03_Figmaの指定とCSSの値を分ける.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _03_Figma____CSS______ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _03_Figma____CSS______ as default
};
