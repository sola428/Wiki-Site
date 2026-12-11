import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"transformの種類と順序を実演で確認する","description":"","frontmatter":{},"headers":[{"level":2,"title":"個別プロパティと変形関数","slug":"個別プロパティと変形関数","link":"#個別プロパティと変形関数","children":[]},{"level":2,"title":"rotate()の回転方向","slug":"rotateの回転方向","link":"#rotateの回転方向","children":[]},{"level":2,"title":"transformの適用順序","slug":"transformの適用順序","link":"#transformの適用順序","children":[]}],"relativePath":"02_基礎/01_HTML・CSS/09_レイアウト/09_transformの種類と順序を実演で確認する.md","filePath":"02_基礎/01_HTML・CSS/09_レイアウト/09_transformの種類と順序を実演で確認する.md"}');
const _sfc_main = { name: "02_基礎/01_HTML・CSS/09_レイアウト/09_transformの種類と順序を実演で確認する.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="09_transformの種類と順序を実演で確認する" tabindex="-1">transformの種類と順序を実演で確認する <a class="header-anchor" href="#09_transformの種類と順序を実演で確認する" aria-label="Permalink to &quot;transformの種類と順序を実演で確認する&quot;">​</a></h1><h2 id="個別プロパティと変形関数" tabindex="-1">個別プロパティと変形関数 <a class="header-anchor" href="#個別プロパティと変形関数" aria-label="Permalink to &quot;個別プロパティと変形関数&quot;">​</a></h2><p><code>transform</code> は、複数の<strong>変形関数</strong>を値として指定できるプロパティです。独立したプロパティに対応する関数がありますが、ショートハンド・ロングハンドの関係ではありません。</p><p><span class="unavailable" title="この参照先はサイトの公開対象外、または確認中です">個別プロパティと変形関数を比べる</span></p><h2 id="rotateの回転方向" tabindex="-1">rotate()の回転方向 <a class="header-anchor" href="#rotateの回転方向" aria-label="Permalink to &quot;rotate()の回転方向&quot;">​</a></h2><p><span class="unavailable" title="この参照先はサイトの公開対象外、または確認中です">rotate()の回転方向を操作する</span></p><h2 id="transformの適用順序" tabindex="-1">transformの適用順序 <a class="header-anchor" href="#transformの適用順序" aria-label="Permalink to &quot;transformの適用順序&quot;">​</a></h2><p><strong>座標系を変形するという観点では、左から右です。</strong></p><ul><li><span class="unavailable" title="この参照先はサイトの公開対象外、または確認中です">回転してから、回転後のY方向に移動する</span>：<code>transform: rotate(-45deg) translateY(10px);</code></li><li><span class="unavailable" title="この参照先はサイトの公開対象外、または確認中です">真下に移動してから、移動後の原点を中心に回転する</span>：<code>transform: translateY(10px) rotate(-45deg);</code></li></ul><p>ただし、実際にブラウザが回転してから移動するという2段階のアニメーションを行うわけではありません。変形を合成して結果を描画します。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("02_基礎/01_HTML・CSS/09_レイアウト/09_transformの種類と順序を実演で確認する.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _09_transform______________ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _09_transform______________ as default
};
