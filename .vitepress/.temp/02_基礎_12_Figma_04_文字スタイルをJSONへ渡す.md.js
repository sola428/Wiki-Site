import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"文字スタイルをJSONへ渡す","description":"","frontmatter":{},"headers":[{"level":2,"title":"今回の受け渡し方","slug":"今回の受け渡し方","link":"#今回の受け渡し方","children":[]},{"level":2,"title":"名前には基本値と必要な差分を入れる","slug":"名前には基本値と必要な差分を入れる","link":"#名前には基本値と必要な差分を入れる","children":[]},{"level":2,"title":"JSONでAutoが残ったか確認する","slug":"jsonでautoが残ったか確認する","link":"#jsonでautoが残ったか確認する","children":[]},{"level":2,"title":"CSSは元指定と分けて決める","slug":"cssは元指定と分けて決める","link":"#cssは元指定と分けて決める","children":[]}],"relativePath":"02_基礎/12_Figma/04_文字スタイルをJSONへ渡す.md","filePath":"02_基礎/12_Figma/04_文字スタイルをJSONへ渡す.md"}');
const _sfc_main = { name: "02_基礎/12_Figma/04_文字スタイルをJSONへ渡す.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="04_文字スタイルをjsonへ渡す" tabindex="-1">文字スタイルをJSONへ渡す</h1><p>Figmaの文字指定をGPTへ渡してCSSを考えるときは、スタイル名を見分ける目印にし、元の指定値はFigmaと書き出したJSONで確認する。プラグインがCSSを決めるわけではない。</p><h2 id="今回の受け渡し方" tabindex="-1">今回の受け渡し方</h2><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>Figmaの文字レイヤー</span></span>
<span class="line"><span>→ Text Styles Generatorで文字スタイルを整理</span></span>
<span class="line"><span>→ Design TokensでJSONを書き出す</span></span>
<span class="line"><span>→ GPTへ元の指定とJSONを渡す</span></span>
<span class="line"><span>→ CSSを決め、ブラウザでカンプと比較する</span></span></code></pre></div><p>Design TokensのJSONは、スタイル化されていない文字レイヤーを含め、カンプの全指定を必ず収集するものではない。まず対象の文字レイヤーと生成されたスタイルが一致するか確認し、JSONにない値を未指定と決めない。元の指定、JSON、CSS、表示結果の区別は<a href="./03_Figmaの指定とCSSの値を分ける.html">Figmaの指定とCSSの値を分ける</a>で扱う。</p><h2 id="名前には基本値と必要な差分を入れる" tabindex="-1">名前には基本値と必要な差分を入れる</h2><p>今回の命名では、文字サイズと太さを基本にし、通常と違う行の高さや文字間隔が明示されている場合だけ差分を足す。Figmaの文字スタイルに用途名が登録されており、基本値だけでは区別できないときは、元の固有名を一般名へ置き換えて最後に付ける。</p><div class="language-text vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>20-bold                 → 20px・Bold・行の高さはAuto</span></span>
<span class="line"><span>20-bold-lh20-heading    → 20px・Bold・行の高さ20px・登録した用途名heading</span></span>
<span class="line"><span>20-regular-lh30-5       → 20px・Regular・行の高さ30.5pxを明示</span></span>
<span class="line"><span>30-bold-ls5             → 30px・Bold・文字間隔に別の指定がある</span></span></code></pre></div><p><code>lh</code>は<code>line-height</code>（行の高さ）、<code>ls</code>は<code>letter-spacing</code>（文字間隔）の略。<code>30-5</code>は、名前の中で小数点のある<code>30.5</code>を表す書き方。ここでの<code>heading</code>はフォントファミリー名ではなく、Figmaの文字スタイルに登録した用途名を一般化した例。</p><p>この運用では、行の高さがAutoなら名前に<code>lh</code>を付けない。Figmaで20pxと明示されている場合だけ<code>lh20</code>を付け、Autoと区別する。<code>lh20</code>はCSSに必ず<code>line-height: 20px</code>と書く指示ではなく、Figmaの元指定を見分ける目印。CSSで固定値を保つか倍率へ変えるかは実装時に判断する。</p><p><code>ls5</code>も含め、名前だけから単位やFigmaの全指定を復元しない。値と単位は元の文字スタイルで確認する。ブラウザで行の高さを調整しても、Figmaのスタイル名を実装後の値に合わせて変更しない。</p><p>複数ページで文字指定を共有する場合、CSSのクラス名は<code>.t-20-bold</code>のように<code>t-</code>を付ける。Figmaの全スタイルを機械的にクラス化するわけではない。用途名クラスとの役割分担は<span class="unavailable" title="この参照先はサイトの公開対象外、または確認中です">CSS設計のタイポグラフィ用クラス</span>で扱う。</p><h2 id="jsonでautoが残ったか確認する" tabindex="-1">JSONでAutoが残ったか確認する</h2><p>今回共有されたOriginal形式の書き出し例には、次の情報があった。</p><div class="language-json vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">json</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">{</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">  &quot;lineHeight&quot;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">: {</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">    &quot;value&quot;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">&quot;normal&quot;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">,</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">    &quot;type&quot;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">&quot;string&quot;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">,</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">    &quot;unit&quot;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">&quot;auto&quot;</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  }</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">}</span></span></code></pre></div><p>この運用では当面<code>Original (deprecated)</code>で書き出し、対象スタイルのJSONに<code>unit: &quot;auto&quot;</code>が残るか確認する。<code>value: &quot;normal&quot;</code>だけを見て、Figmaの元指定がAutoだったと推定しない。形式やプラグインの版が変われば、同じ確認をやり直す。Originalは旧形式であり、どの環境でもAutoを保持するという一般則にはしない。</p><h2 id="cssは元指定と分けて決める" tabindex="-1">CSSは元指定と分けて決める</h2><p>FigmaでAutoなら、CSSでは<code>line-height: normal</code>から試し、ブラウザでカンプと比較する。合わない場合はCSS側を調整するが、Figmaの元指定はAutoのまま残す。</p><p>Figmaで行の高さが20pxと明示されていたなら、元の指定は<code>20px</code>である。文字サイズも20pxのとき、CSSの<code>line-height: 1</code>は同じ20px相当になるが、固定長を倍率へ変える実装判断である。固定値を保つなら<code>line-height: 20px</code>を使う。どちらを採用しても、Figmaの指定が<code>1</code>だったことにはしない。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("02_基礎/12_Figma/04_文字スタイルをJSONへ渡す.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _04________JSON___ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _04________JSON___ as default
};
