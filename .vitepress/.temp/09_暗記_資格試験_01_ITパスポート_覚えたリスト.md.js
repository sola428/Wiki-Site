import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ITパスポートの覚えたリスト","description":"","frontmatter":{"sidebar":false,"outline":false,"prev":false,"next":false},"headers":[],"relativePath":"09_暗記/資格試験/01_ITパスポート_覚えたリスト.md","filePath":"09_暗記/資格試験/01_ITパスポート_覚えたリスト.md"}');
const _sfc_main = { name: "09_暗記/資格試験/01_ITパスポート_覚えたリスト.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_LearnedCards = resolveComponent("LearnedCards");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="itパスポートの覚えたリスト" tabindex="-1">ITパスポートの覚えたリスト <a class="header-anchor" href="#itパスポートの覚えたリスト" aria-label="Permalink to &quot;ITパスポートの覚えたリスト&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_LearnedCards, null, null, _parent));
  _push(`</div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("09_暗記/資格試験/01_ITパスポート_覚えたリスト.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _01_IT____________ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _01_IT____________ as default
};
