import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"Web制作・学習Wiki","description":"","frontmatter":{},"headers":[{"level":3,"title":"再整備率について","slug":"再整備率について","link":"#再整備率について","children":[]},{"level":3,"title":"整備進捗","slug":"整備進捗","link":"#整備進捗","children":[]}],"relativePath":"index.md","filePath":"index.md"}');
const _sfc_main = { name: "index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_WikiProgress = resolveComponent("WikiProgress");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="web制作学習wiki" tabindex="-1">Web制作・学習Wiki <a class="header-anchor" href="#web制作学習wiki" aria-label="Permalink to &quot;Web制作・学習Wiki&quot;">​</a></h1><h3 id="再整備率について" tabindex="-1">再整備率について <a class="header-anchor" href="#再整備率について" aria-label="Permalink to &quot;再整備率について&quot;">​</a></h3><p>本Wikiは、学習や実装を通じて得た知識・経験を、その都度蓄積し、構造化する仕組みの構築を優先しています。</p><p>知識の蓄積と全体の整合性の維持を並行して進めているため、現時点では著者自身もすべての内容を十分に把握できているわけではありません。</p><p>そのため、蓄積した知識を改めて整理し、作成時の記憶や経験に依存せず、著者自身や第三者が内容・意図・知識の関係性を理解できる状態への整備を進めています。</p><p><strong>再整備率</strong>は、こうした再整理を経て、理解し直せる状態に整備された資料が全体に占める割合を示しています。</p><p>個人の記憶力や理解力に依存するのではなく、Wiki自体が知識を保持し、必要なときに理解を再構築できる環境を目指しています。</p><h3 id="整備進捗" tabindex="-1">整備進捗 <a class="header-anchor" href="#整備進捗" aria-label="Permalink to &quot;整備進捗&quot;">​</a></h3>`);
  _push(ssrRenderComponent(_component_WikiProgress, null, null, _parent));
  _push(`</div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
