import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ITパスポート","description":"","frontmatter":{},"headers":[],"relativePath":"02_基礎/17_ITパスポート/01_ITパスポート.md","filePath":"02_基礎/17_ITパスポート/01_ITパスポート.md"}');
const _sfc_main = { name: "02_基礎/17_ITパスポート/01_ITパスポート.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="itパスポート" tabindex="-1">ITパスポート <a class="header-anchor" href="#itパスポート" aria-label="Permalink to &quot;ITパスポート&quot;">​</a></h1><p>ITパスポートの基礎知識を整理するページです。</p><p>用語の意味や身近な例を確認するときは、<a href="./02_用語解説.html">用語解説</a>へ進みます。単語帳と同じ ITP-001〜ITP-100 の番号で読めます。</p><p>反復練習は <a href="./../../09_暗記/資格試験/01_ITパスポート.html">ITパスポート単語帳</a> を利用します。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("02_基礎/17_ITパスポート/01_ITパスポート.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _01_IT_____ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _01_IT_____ as default
};
