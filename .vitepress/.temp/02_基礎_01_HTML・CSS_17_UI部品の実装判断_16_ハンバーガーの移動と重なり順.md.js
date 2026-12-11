import { ssrRenderAttrs, ssrRenderAttr } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const _imports_0 = "/assets/02_17_16_%E7%A7%BB%E5%8B%95%E8%B7%9D%E9%9B%A2.DTFtQOs6.svg";
const _imports_1 = "/assets/02_17_16_%E9%87%8D%E3%81%AA%E3%82%8A%E9%A0%86.DK9YZRag.svg";
const __pageData = JSON.parse('{"title":"ハンバーガーの移動と重なり順","description":"","frontmatter":{},"headers":[{"level":2,"title":"移動距離","slug":"移動距離","link":"#移動距離","children":[]},{"level":2,"title":"変形と重なり順","slug":"変形と重なり順","link":"#変形と重なり順","children":[]},{"level":2,"title":"実演","slug":"実演","link":"#実演","children":[]}],"relativePath":"02_基礎/01_HTML・CSS/17_UI部品の実装判断/16_ハンバーガーの移動と重なり順.md","filePath":"02_基礎/01_HTML・CSS/17_UI部品の実装判断/16_ハンバーガーの移動と重なり順.md"}');
const _sfc_main = { name: "02_基礎/01_HTML・CSS/17_UI部品の実装判断/16_ハンバーガーの移動と重なり順.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="16_ハンバーガーの移動と重なり順" tabindex="-1">ハンバーガーの移動と重なり順 <a class="header-anchor" href="#16_ハンバーガーの移動と重なり順" aria-label="Permalink to &quot;ハンバーガーの移動と重なり順&quot;">​</a></h1><p>3本の線が中央に集まり、×になる仕組みを確認する。</p><h2 id="移動距離" tabindex="-1">移動距離 <a class="header-anchor" href="#移動距離" aria-label="Permalink to &quot;移動距離&quot;">​</a></h2><p><img${ssrRenderAttr("src", _imports_0)} alt="線の高さ2pxとgap10pxを合わせた12pxだけ、上の線は下へ、下の線は上へ移動する"></p><h2 id="変形と重なり順" tabindex="-1">変形と重なり順 <a class="header-anchor" href="#変形と重なり順" aria-label="Permalink to &quot;変形と重なり順&quot;">​</a></h2><p><img${ssrRenderAttr("src", _imports_1)} alt="個別のz-index・order指定がない場合、手前から3本目、2本目、1本目となり、2本目が隠れる"></p><p>個別の z-index や order を指定していない場合、後に記述した線が手前に描画されます。分解図は描画順を表す模式図で、実際のCSSに奥行きを設定しているわけではありません。</p><h2 id="実演" tabindex="-1">実演 <a class="header-anchor" href="#実演" aria-label="Permalink to &quot;実演&quot;">​</a></h2><p><span class="unavailable" title="この参照先はサイトの公開対象外、または確認中です">ハンバーガーの移動と重なり順を操作する</span></p><p><a href="./../09_レイアウト/09_transformの種類と順序を実演で確認する.html">transformの種類と順序を実演で確認する</a></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("02_基礎/01_HTML・CSS/17_UI部品の実装判断/16_ハンバーガーの移動と重なり順.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _16_______________ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _16_______________ as default
};
