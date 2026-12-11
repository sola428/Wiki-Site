import { ssrInterpolate, ssrRenderAttrs, ssrRenderAttr, ssrRenderStyle, ssrIncludeBooleanAttr, ssrRenderList, ssrLooseContain, ssrLooseEqual, ssrRenderClass, ssrRenderSlot, ssrRenderComponent, ssrRenderVNode, renderToString } from "vue/server-renderer";
import { shallowRef, inject, computed, ref, watch, onUnmounted, reactive, markRaw, readonly, nextTick, defineComponent, h, onMounted, useSSRContext, mergeProps, unref, watchEffect, onUpdated, resolveComponent, createVNode, resolveDynamicComponent, withCtx, renderSlot, createTextVNode, toDisplayString, openBlock, createBlock, createCommentVNode, watchPostEffect, Fragment, renderList, provide, useSlots, onBeforeUnmount, createSlots, createSSRApp } from "vue";
import { usePreferredDark, useDark, useMediaQuery, useWindowSize, onKeyStroke, useWindowScroll, useScrollLock } from "@vueuse/core";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
function deserializeFunctions(r) {
  return Array.isArray(r) ? r.map(deserializeFunctions) : typeof r == "object" && r !== null ? Object.keys(r).reduce((t, n) => (t[n] = deserializeFunctions(r[n]), t), {}) : typeof r == "string" && r.startsWith("_vp-fn_") ? new Function(`return ${r.slice(7)}`)() : r;
}
const siteData = deserializeFunctions(JSON.parse('{"lang":"ja-JP","dir":"ltr","title":"Web制作・学習Wiki","description":"HTML・CSSの仕組みと実装を学ぶノート","base":"/","head":[],"router":{"prefetchLinks":true},"appearance":false,"themeConfig":{"siteTitle":"Web制作・学習Wiki","sidebar":[{"text":"ホーム","link":"/"},{"text":"導入","collapsed":true,"items":[{"text":"HTML・CSS","collapsed":true,"items":[{"text":"ボックスとdisplay","collapsed":true,"items":[{"text":"widthが箱ごとに決まる流れ","link":"/01_導入/01_HTML・CSS/05_ボックスとdisplay/01_widthが箱ごとに決まる流れ.html"},{"text":"marginとpaddingの違い","link":"/01_導入/01_HTML・CSS/05_ボックスとdisplay/02_marginとpaddingの違い.html"},{"text":"マージン相殺（margin collapsing）","link":"/01_導入/01_HTML・CSS/05_ボックスとdisplay/03_兄弟要素のマージン相殺.html"},{"text":"親子要素のマージン相殺まとめ","link":"/01_導入/01_HTML・CSS/05_ボックスとdisplay/04_親子要素のマージン相殺.html"},{"text":"paddingやborderがあると親子のマージン相殺は起こらない","link":"/01_導入/01_HTML・CSS/05_ボックスとdisplay/05_borderがあると親子のマージン相殺は起こらない.html"},{"text":"Flex・Gridではマージン相殺が起こらない","link":"/01_導入/01_HTML・CSS/05_ボックスとdisplay/06_Flex・Gridではマージン相殺が起こらない.html"},{"text":"負のmarginの基本（通常のブロック配置）","link":"/01_導入/01_HTML・CSS/05_ボックスとdisplay/07_負のmarginの基本.html"},{"text":"正のmarginと、後続に反映されるY座標","link":"/01_導入/01_HTML・CSS/05_ボックスとdisplay/08_正のmarginと後続のY座標.html"},{"text":"負のmarginを含むマージン相殺","link":"/01_導入/01_HTML・CSS/05_ボックスとdisplay/09_負のmarginを含むマージン相殺.html"},{"text":"負のmargin同士のマージン相殺","link":"/01_導入/01_HTML・CSS/05_ボックスとdisplay/10_負のmargin同士のマージン相殺.html"},{"text":"paddingと負のmarginによる位置調整","link":"/01_導入/01_HTML・CSS/05_ボックスとdisplay/11_paddingと負のmarginによる位置調整.html"}]},{"text":"インラインと行の仕組み","collapsed":true,"items":[{"text":"テキストや画像はどう配置される？","link":"/01_導入/01_HTML・CSS/08_インラインと行の仕組み/01_テキストや画像はどう配置される.html"},{"text":"インラインブロックとインラインボックスの違い","link":"/01_導入/01_HTML・CSS/08_インラインと行の仕組み/02_インラインブロックとインラインボックスの違い.html"},{"text":"疑似要素は行内とFlexでどう並ぶか","link":"/01_導入/01_HTML・CSS/08_インラインと行の仕組み/03_疑似要素は行内とFlexでどう並ぶか.html"},{"text":"absoluteにすると疑似要素の配置はどう変わるか","link":"/01_導入/01_HTML・CSS/08_インラインと行の仕組み/04_absoluteにすると疑似要素の配置はどう変わるか.html"},{"text":"block・inline-blockの外側と内側を理解する","link":"/01_導入/01_HTML・CSS/08_インラインと行の仕組み/05_block・inline-blockの外側と内側を理解する.html"},{"text":"inline-blockとinline-flexを使い分ける","link":"/01_導入/01_HTML・CSS/08_インラインと行の仕組み/06_inline-blockとinline-flexを使い分ける.html"}]},{"text":"レイアウト","collapsed":true,"items":[{"text":"下へ寄せるときはどの箱の余った高さを使うか","link":"/01_導入/01_HTML・CSS/09_レイアウト/01_下へ寄せるときはどの箱の余った高さを使うか.html"},{"text":"Gridの親・行・列・中身はどうつながる？","link":"/01_導入/01_HTML・CSS/09_レイアウト/02_Gridの親と行列と中身の関係.html"}]},{"text":"メディアの表示枠と重ね配置","collapsed":true,"items":[{"text":"absoluteで画像のどの端を親に合わせるか","link":"/01_導入/01_HTML・CSS/11_メディアの表示枠と重ね配置/01_absoluteで画像のどの端を親に合わせるか.html"}]}]}]},{"text":"基礎","collapsed":true,"items":[{"text":"HTML・CSS","collapsed":true,"items":[{"text":"HTMLの土台","collapsed":true,"items":[{"text":"HTMLの土台をつかむ","link":"/02_基礎/01_HTML・CSS/01_HTMLの土台/01_HTMLの土台をつかむ.html"},{"text":"HTML・CSS・JavaScriptの担当を分ける","link":"/02_基礎/01_HTML・CSS/01_HTMLの土台/02_HTML・CSS・JavaScriptの担当を分ける.html"},{"text":"タグ・内容・要素を区別する","link":"/02_基礎/01_HTML・CSS/01_HTMLの土台/03_タグ・内容・要素を区別する.html"},{"text":"要素の入れ子と親子関係を読む","link":"/02_基礎/01_HTML・CSS/01_HTMLの土台/04_要素の入れ子と親子関係を読む.html"},{"text":"void要素と終了タグを理解する","link":"/02_基礎/01_HTML・CSS/01_HTMLの土台/05_void要素と終了タグを理解する.html"},{"text":"HTMLからDOMツリーが作られる","link":"/02_基礎/01_HTML・CSS/01_HTMLの土台/06_HTMLからDOMツリーが作られる.html"},{"text":"HTMLソースとDOMの違いを知る","link":"/02_基礎/01_HTML・CSS/01_HTMLの土台/07_HTMLソースとDOMの違いを知る.html"}]},{"text":"HTML文書の骨格","collapsed":true,"items":[{"text":"最小のHTML文書を作る","link":"/02_基礎/01_HTML・CSS/02_HTML文書の骨格/01_最小のHTML文書を作る.html"},{"text":"DOCTYPEの役割を理解する","link":"/02_基礎/01_HTML・CSS/02_HTML文書の骨格/02_DOCTYPEの役割を理解する.html"},{"text":"html・head・bodyの役割を分ける","link":"/02_基礎/01_HTML・CSS/02_HTML文書の骨格/03_html・head・bodyの役割を分ける.html"},{"text":"langで文書の言語を示す","link":"/02_基礎/01_HTML・CSS/02_HTML文書の骨格/04_langで文書の言語を示す.html"},{"text":"charsetで文字エンコーディングを指定する","link":"/02_基礎/01_HTML・CSS/02_HTML文書の骨格/05_charsetで文字エンコーディングを指定する.html"},{"text":"viewportで表示領域を設定する","link":"/02_基礎/01_HTML・CSS/02_HTML文書の骨格/06_viewportで表示領域を設定する.html"},{"text":"titleで文書の名前を付ける","link":"/02_基礎/01_HTML・CSS/02_HTML文書の骨格/07_titleで文書の名前を付ける.html"},{"text":"CSSを読み込む","link":"/02_基礎/01_HTML・CSS/02_HTML文書の骨格/08_CSSを読み込む.html"},{"text":"JavaScriptを読み込む","link":"/02_基礎/01_HTML・CSS/02_HTML文書の骨格/09_JavaScriptを読み込む.html"},{"text":"scriptの読み込みと実行タイミングを知る","link":"/02_基礎/01_HTML・CSS/02_HTML文書の骨格/10_scriptの読み込みと実行タイミングを知る.html"},{"text":"baseで相対URLの基準を変える","link":"/02_基礎/01_HTML・CSS/02_HTML文書の骨格/11_baseで相対URLの基準を変える.html"}]},{"text":"HTML属性の基本","collapsed":true,"items":[{"text":"HTML属性の基本をつかむ","link":"/02_基礎/01_HTML・CSS/03_HTML属性の基本/01_HTML属性の基本をつかむ.html"},{"text":"属性名と属性値の構文を読む","link":"/02_基礎/01_HTML・CSS/03_HTML属性の基本/02_属性名と属性値の構文を読む.html"},{"text":"idとclassを使い分ける","link":"/02_基礎/01_HTML・CSS/03_HTML属性の基本/03_idとclassを使い分ける.html"},{"text":"ブール属性と列挙型属性を区別する","link":"/02_基礎/01_HTML・CSS/03_HTML属性の基本/04_ブール属性と列挙型属性を区別する.html"},{"text":"roleとARIA属性で意味と状態を補う","link":"/02_基礎/01_HTML・CSS/03_HTML属性の基本/05_roleとARIA属性で意味と状態を補う.html"},{"text":"data属性に独自データを持たせる","link":"/02_基礎/01_HTML・CSS/03_HTML属性の基本/06_data属性に独自データを持たせる.html"},{"text":"tabindexとフォーカス順を扱う","link":"/02_基礎/01_HTML・CSS/03_HTML属性の基本/07_tabindexとフォーカス順を扱う.html"}]},{"text":"HTMLの意味と構造","collapsed":true,"items":[{"text":"意味からHTML要素を選ぶ","link":"/02_基礎/01_HTML・CSS/04_HTMLの意味と構造/01_意味からHTML要素を選ぶ.html"},{"text":"ページの主内容をmainで示す","link":"/02_基礎/01_HTML・CSS/04_HTMLの意味と構造/02_ページの主内容をmainで示す.html"},{"text":"主要なナビゲーションをnavで囲む","link":"/02_基礎/01_HTML・CSS/04_HTMLの意味と構造/03_主要なナビゲーションをnavで囲む.html"},{"text":"章をsectionで分ける","link":"/02_基礎/01_HTML・CSS/04_HTMLの意味と構造/04_章をsectionで分ける.html"},{"text":"独立した内容をarticleで囲む","link":"/02_基礎/01_HTML・CSS/04_HTMLの意味と構造/05_独立した内容をarticleで囲む.html"},{"text":"補足内容をasideで分ける","link":"/02_基礎/01_HTML・CSS/04_HTMLの意味と構造/06_補足内容をasideで分ける.html"},{"text":"headerの担当範囲を決める","link":"/02_基礎/01_HTML・CSS/04_HTMLの意味と構造/07_headerの担当範囲を決める.html"},{"text":"footerの担当範囲を決める","link":"/02_基礎/01_HTML・CSS/04_HTMLの意味と構造/08_footerの担当範囲を決める.html"},{"text":"見出し階層を決める","link":"/02_基礎/01_HTML・CSS/04_HTMLの意味と構造/09_見出し階層を決める.html"},{"text":"リンクとボタンを使い分ける","link":"/02_基礎/01_HTML・CSS/04_HTMLの意味と構造/10_リンクとボタンを使い分ける.html"},{"text":"一覧をul・ol・liで組む","link":"/02_基礎/01_HTML・CSS/04_HTMLの意味と構造/11_一覧をul・ol・liで組む.html"},{"text":"カード1件のHTMLを決める","link":"/02_基礎/01_HTML・CSS/04_HTMLの意味と構造/12_カード1件のHTMLを決める.html"},{"text":"パンくずをHTMLで組む","link":"/02_基礎/01_HTML・CSS/04_HTMLの意味と構造/13_パンくずをHTMLで組む.html"},{"text":"バナー一覧をHTMLで組む","link":"/02_基礎/01_HTML・CSS/04_HTMLの意味と構造/14_バナー一覧をHTMLで組む.html"},{"text":"日付をtimeで表す","link":"/02_基礎/01_HTML・CSS/04_HTMLの意味と構造/15_日付をtimeで表す.html"},{"text":"画像を段落に含めるか判断する","link":"/02_基礎/01_HTML・CSS/04_HTMLの意味と構造/16_画像を段落に含めるか判断する.html"},{"text":"図版をfigureでまとめる","link":"/02_基礎/01_HTML・CSS/04_HTMLの意味と構造/17_図版をfigureでまとめる.html"},{"text":"連絡先をaddressで表す","link":"/02_基礎/01_HTML・CSS/04_HTMLの意味と構造/18_連絡先をaddressで表す.html"},{"text":"住所内の改行と段落を分ける","link":"/02_基礎/01_HTML・CSS/04_HTMLの意味と構造/19_住所内の改行と段落を分ける.html"}]},{"text":"ボックスとdisplay","collapsed":true,"items":[{"text":"ボックスとdisplayの読み方","link":"/02_基礎/01_HTML・CSS/05_ボックスとdisplay/01_ボックスとdisplayの読み方.html"},{"text":"一つの箱を作る","link":"/02_基礎/01_HTML・CSS/05_ボックスとdisplay/02_一つの箱を作る.html"},{"text":"ボックスモデルの4領域","link":"/02_基礎/01_HTML・CSS/05_ボックスとdisplay/03_ボックスモデルの4領域.html"},{"text":"box-sizingでwidthの範囲を決める","link":"/02_基礎/01_HTML・CSS/05_ボックスとdisplay/04_box-sizingでwidthの範囲を決める.html"},{"text":"blockとinlineの広がり方","link":"/02_基礎/01_HTML・CSS/05_ボックスとdisplay/05_blockとinlineの広がり方.html"},{"text":"要素とCSSの箱の関係","link":"/02_基礎/01_HTML・CSS/05_ボックスとdisplay/06_要素とCSSの箱の関係.html"},{"text":"CSSに書いた値と実際の寸法を分ける","link":"/02_基礎/01_HTML・CSS/05_ボックスとdisplay/07_CSSに書いた値と実際の寸法を分ける.html"},{"text":"パーセント指定と包含ブロック","link":"/02_基礎/01_HTML・CSS/05_ボックスとdisplay/08_パーセント指定と包含ブロック.html"},{"text":"widthのautoと100パーセントを比べる","link":"/02_基礎/01_HTML・CSS/05_ボックスとdisplay/09_widthのautoと100パーセントを比べる.html"},{"text":"DOM上の親と包含ブロックを区別する","link":"/02_基礎/01_HTML・CSS/05_ボックスとdisplay/10_DOM上の親と包含ブロックを区別する.html"},{"text":"heightのパーセントが効く条件","link":"/02_基礎/01_HTML・CSS/05_ボックスとdisplay/11_heightのパーセントが効く条件.html"},{"text":"箱の大きさが予想と違うときの確認順","link":"/02_基礎/01_HTML・CSS/05_ボックスとdisplay/12_箱の大きさが予想と違うときの確認順.html"},{"text":"既定の余白をどこまで消すか決める","link":"/02_基礎/01_HTML・CSS/05_ボックスとdisplay/13_既定の余白をどこまで消すか決める.html"},{"text":"リストの既定表示を整える","link":"/02_基礎/01_HTML・CSS/05_ボックスとdisplay/14_リストの既定表示を整える.html"}]},{"text":"CSSカスケードとDevToolsの見方","collapsed":true,"items":[{"text":"DevToolsで適用されたCSSを確認する","link":"/02_基礎/01_HTML・CSS/06_CSSカスケードとDevToolsの見方/01_DevToolsで適用されたCSSを確認する.html"},{"text":"優先条件が同じときの記述順","link":"/02_基礎/01_HTML・CSS/06_CSSカスケードとDevToolsの見方/02_優先条件が同じときの記述順.html"},{"text":"セレクタの詳細度を比べる","link":"/02_基礎/01_HTML・CSS/06_CSSカスケードとDevToolsの見方/03_セレクタの詳細度を比べる.html"},{"text":"カスケード全体の優先順位","link":"/02_基礎/01_HTML・CSS/06_CSSカスケードとDevToolsの見方/04_カスケード全体の優先順位.html"},{"text":"Consoleで表示を測る","link":"/02_基礎/01_HTML・CSS/06_CSSカスケードとDevToolsの見方/05_Consoleで表示を測る.html"}]},{"text":"ブラウザ挙動と表示のズレ","collapsed":true,"items":[{"text":"ブラウザが表示を作る基本フロー","link":"/02_基礎/01_HTML・CSS/07_ブラウザ挙動と表示のズレ/01_ブラウザが表示を作る基本フロー.html"},{"text":"読み込み後や幅変更で起きる位置ずれ","link":"/02_基礎/01_HTML・CSS/07_ブラウザ挙動と表示のズレ/02_読み込み後や幅変更で起きる位置ずれ.html"},{"text":"カンプとブラウザで測る場所をそろえる","link":"/02_基礎/01_HTML・CSS/07_ブラウザ挙動と表示のズレ/03_カンプとブラウザで測る場所をそろえる.html"},{"text":"ブラウザで実際に使われたフォントを確認する","link":"/02_基礎/01_HTML・CSS/07_ブラウザ挙動と表示のズレ/04_ブラウザで実際に使われたフォントを確認する.html"},{"text":"DevToolsで計算後の寸法を確認する","link":"/02_基礎/01_HTML・CSS/07_ブラウザ挙動と表示のズレ/05_DevToolsで計算後の寸法を確認する.html"},{"text":"Gridのトラックとgapを確認する","link":"/02_基礎/01_HTML・CSS/07_ブラウザ挙動と表示のズレ/06_Gridのトラックとgapを確認する.html"},{"text":"DevToolsで試した変更を確認する","link":"/02_基礎/01_HTML・CSS/07_ブラウザ挙動と表示のズレ/07_DevToolsで試した変更を確認する.html"},{"text":"意図しない幅でmedia queryが効く原因を調べる","link":"/02_基礎/01_HTML・CSS/07_ブラウザ挙動と表示のズレ/08_意図しない幅でmedia queryが効く原因を調べる.html"},{"text":"imgの幅は、通常の要素と何が違うのか？","link":"/02_基礎/01_HTML・CSS/07_ブラウザ挙動と表示のズレ/09_imgの幅は通常の要素と何が違うのか.html"},{"text":"imgを置換要素として扱う規則はどこにあるのか","link":"/02_基礎/01_HTML・CSS/07_ブラウザ挙動と表示のズレ/10_imgを置換要素として扱う規則はどこにあるのか.html"}]},{"text":"インラインと行の仕組み","collapsed":true,"items":[{"text":"文字の行間と高さを確認する","link":"/02_基礎/01_HTML・CSS/08_インラインと行の仕組み/01_文字の行間と高さを確認する.html"},{"text":"line-heightの指定値と継承","link":"/02_基礎/01_HTML・CSS/08_インラインと行の仕組み/02_line-heightの指定値と継承.html"},{"text":"inline-blockとinline-flexを使い分ける","link":"/02_基礎/01_HTML・CSS/08_インラインと行の仕組み/03_inline-blockとinline-flexを使い分ける.html"},{"text":"ベースラインと見た目のずれ","link":"/02_基礎/01_HTML・CSS/08_インラインと行の仕組み/04_ベースラインと見た目のずれ.html"},{"text":"HTMLの空白とCSSの間隔を区別する","link":"/02_基礎/01_HTML・CSS/08_インラインと行の仕組み/05_HTMLの空白とCSSの間隔を区別する.html"},{"text":"文字と要素の箱を中央に寄せる","link":"/02_基礎/01_HTML・CSS/08_インラインと行の仕組み/06_文字と要素の箱を中央に寄せる.html"}]},{"text":"レイアウト","collapsed":true,"items":[{"text":"レイアウトで調整したいことから読む","link":"/02_基礎/01_HTML・CSS/09_レイアウト/01_レイアウトで調整したいことから読む.html"},{"text":"通常フローを基準にする","link":"/02_基礎/01_HTML・CSS/09_レイアウト/02_通常フローを基準にする.html"},{"text":"FlexとGridで直下の子を並べる","link":"/02_基礎/01_HTML・CSS/09_レイアウト/03_FlexとGridで直下の子を並べる.html"},{"text":"親子のレイアウト文脈を区別する","link":"/02_基礎/01_HTML・CSS/09_レイアウト/04_親子のレイアウト文脈を区別する.html"},{"text":"コンテンツの最大幅と左右余白を作る","link":"/02_基礎/01_HTML・CSS/09_レイアウト/05_コンテンツの最大幅と左右余白を作る.html"},{"text":"gapとmarginとpaddingを使い分ける","link":"/02_基礎/01_HTML・CSS/09_レイアウト/06_gapとmarginとpaddingを使い分ける.html"},{"text":"marginの相殺が起きる場所を確認する","link":"/02_基礎/01_HTML・CSS/09_レイアウト/07_marginの相殺が起きる場所を確認する.html"},{"text":"配置が成立する幅でブレークポイントを決める","link":"/02_基礎/01_HTML・CSS/09_レイアウト/08_配置が成立する幅でブレークポイントを決める.html"},{"text":"transformの種類と順序を実演で確認する","link":"/02_基礎/01_HTML・CSS/09_レイアウト/09_transformの種類と順序を実演で確認する.html"}]},{"text":"Flex","collapsed":true,"items":[{"text":"Flexで調整したいことから読む","link":"/02_基礎/01_HTML・CSS/10_Flex/01_Flexで調整したいことから読む.html"},{"text":"Flexで子の位置を揃える","link":"/02_基礎/01_HTML・CSS/10_Flex/02_Flexで子の位置を揃える.html"},{"text":"Flexで固定幅と可変幅を組み合わせる","link":"/02_基礎/01_HTML・CSS/10_Flex/03_Flexで固定幅と可変幅を組み合わせる.html"}]},{"text":"Grid","collapsed":true,"items":[{"text":"Gridはどんなレイアウトで使う？","link":"/02_基礎/01_HTML・CSS/11_Grid/01_Gridはどんなレイアウトで使う.html"},{"text":"子要素を2列・3列に並べるには？","link":"/02_基礎/01_HTML・CSS/11_Grid/02_子要素を2列・3列に並べるには.html"},{"text":"frで列幅はどう決まる？","link":"/02_基礎/01_HTML・CSS/11_Grid/03_frで列幅はどう決まる.html"},{"text":"1frなのに列が広がるのはなぜ？","link":"/02_基礎/01_HTML・CSS/11_Grid/04_1frなのに列が広がるのはなぜ.html"},{"text":"列数を自動変更するには？","link":"/02_基礎/01_HTML・CSS/11_Grid/05_列数を自動変更するには.html"},{"text":"auto-fitとauto-fillの違い","link":"/02_基礎/01_HTML・CSS/11_Grid/06_auto-fitとauto-fillの違い.html"},{"text":"行の高さはどう決まる？","link":"/02_基礎/01_HTML・CSS/11_Grid/07_行の高さはどう決まる.html"},{"text":"子要素を指定位置に配置するには？","link":"/02_基礎/01_HTML・CSS/11_Grid/08_子要素を指定位置に配置するには.html"},{"text":"子要素を上下左右に揃えるには？","link":"/02_基礎/01_HTML・CSS/11_Grid/09_子要素を上下左右に揃えるには.html"},{"text":"列幅と子要素のサイズの違い","link":"/02_基礎/01_HTML・CSS/11_Grid/10_列幅と子要素のサイズの違い.html"},{"text":"Gridが想定どおりに並ばない原因","link":"/02_基礎/01_HTML・CSS/11_Grid/11_Gridが想定どおりに並ばない原因.html"},{"text":"Gridの列幅はどのように決まる？ ― 1frとmax-contentの計算の違い","link":"/02_基礎/01_HTML・CSS/11_Grid/12_Gridの列幅はどのように決まる.html"}]},{"text":"画像と背景","collapsed":true,"items":[{"text":"画像と背景で迷ったときの確認順","link":"/02_基礎/01_HTML・CSS/12_画像と背景/01_画像と背景で迷ったときの確認順.html"},{"text":"imgとbackground-imageを選ぶ","link":"/02_基礎/01_HTML・CSS/12_画像と背景/02_imgとbackground-imageを選ぶ.html"},{"text":"背景画像を描くboxを確認する","link":"/02_基礎/01_HTML・CSS/12_画像と背景/03_背景画像を描くboxを確認する.html"},{"text":"background-sizeのcoverとcontainを選ぶ","link":"/02_基礎/01_HTML・CSS/12_画像と背景/04_background-sizeのcoverとcontainを選ぶ.html"},{"text":"background-imageとmask-imageを区別する","link":"/02_基礎/01_HTML・CSS/12_画像と背景/05_background-imageとmask-imageを区別する.html"},{"text":"mask-imageで単色アイコンを作る","link":"/02_基礎/01_HTML・CSS/12_画像と背景/06_mask-imageで単色アイコンを作る.html"},{"text":"mask-imageで要素の端をフェードさせる","link":"/02_基礎/01_HTML・CSS/12_画像と背景/07_mask-imageで要素の端をフェードさせる.html"},{"text":"SVGとラスター画像を選ぶ","link":"/02_基礎/01_HTML・CSS/12_画像と背景/08_SVGとラスター画像を選ぶ.html"},{"text":"ラスター画像の形式を選ぶ","link":"/02_基礎/01_HTML・CSS/12_画像と背景/09_ラスター画像の形式を選ぶ.html"},{"text":"外部SVGとインラインSVGを使い分ける","link":"/02_基礎/01_HTML・CSS/12_画像と背景/10_外部SVGとインラインSVGを使い分ける.html"},{"text":"SVGファイルを分ける単位を決める","link":"/02_基礎/01_HTML・CSS/12_画像と背景/11_SVGファイルを分ける単位を決める.html"},{"text":"文字を画像にする前に確認する","link":"/02_基礎/01_HTML・CSS/12_画像と背景/12_文字を画像にする前に確認する.html"},{"text":"アウトライン文字のaltを決める","link":"/02_基礎/01_HTML・CSS/12_画像と背景/13_アウトライン文字のaltを決める.html"}]},{"text":"メディアの表示枠と重ね配置","collapsed":true,"items":[{"text":"メディアの表示枠と重ね配置を選ぶ","link":"/02_基礎/01_HTML・CSS/13_メディアの表示枠と重ね配置/01_メディアの表示枠と重ね配置を選ぶ.html"},{"text":"表示枠・画像要素・画像内容の役割を分ける","link":"/02_基礎/01_HTML・CSS/13_メディアの表示枠と重ね配置/02_表示枠・画像要素・画像内容の役割を分ける.html"},{"text":"画像の読み込み前に表示領域を予約する","link":"/02_基礎/01_HTML・CSS/13_メディアの表示枠と重ね配置/03_画像の読み込み前に表示領域を予約する.html"},{"text":"画像読み込み前後の表示領域を確認する","link":"/02_基礎/01_HTML・CSS/13_メディアの表示枠と重ね配置/04_画像読み込み前後の表示領域を確認する.html"},{"text":"画像の上に文字や部品を重ねる","link":"/02_基礎/01_HTML・CSS/13_メディアの表示枠と重ね配置/05_画像の上に文字や部品を重ねる.html"},{"text":"画像上の特定位置に部品を置く","link":"/02_基礎/01_HTML・CSS/13_メディアの表示枠と重ね配置/06_画像上の特定位置に部品を置く.html"},{"text":"動画を自然比率か比率枠で表示する","link":"/02_基礎/01_HTML・CSS/13_メディアの表示枠と重ね配置/07_動画を自然比率か比率枠で表示する.html"},{"text":"動画と重ねる部品の枠を分ける","link":"/02_基礎/01_HTML・CSS/13_メディアの表示枠と重ね配置/08_動画と重ねる部品の枠を分ける.html"}]},{"text":"レスポンシブ画像設計","collapsed":true,"items":[{"text":"レスポンシブ画像設計の選び方","link":"/02_基礎/01_HTML・CSS/14_レスポンシブ画像設計/01_レスポンシブ画像設計の選び方.html"},{"text":"画像全体を自然比率で表示する","link":"/02_基礎/01_HTML・CSS/14_レスポンシブ画像設計/02_画像全体を自然比率で表示する.html"},{"text":"決めた表示領域に画像を合わせる","link":"/02_基礎/01_HTML・CSS/14_レスポンシブ画像設計/03_決めた表示領域に画像を合わせる.html"},{"text":"比率で表示領域を作る","link":"/02_基礎/01_HTML・CSS/14_レスポンシブ画像設計/04_比率で表示領域を作る.html"},{"text":"高さで表示領域を作る","link":"/02_基礎/01_HTML・CSS/14_レスポンシブ画像設計/05_高さで表示領域を作る.html"},{"text":"画像切替","link":"/02_基礎/01_HTML・CSS/14_レスポンシブ画像設計/06_画像切替.html"},{"text":"srcsetとsizesで画像候補を選ぶ","link":"/02_基礎/01_HTML・CSS/14_レスポンシブ画像設計/07_srcsetとsizesで画像候補を選ぶ.html"}]},{"text":"表示制御","collapsed":true,"items":[{"text":"表示制御で迷ったときの確認順","link":"/02_基礎/01_HTML・CSS/15_表示制御/01_表示制御で迷ったときの確認順.html"},{"text":"SPとPCで表示する要素を切り替える","link":"/02_基礎/01_HTML・CSS/15_表示制御/02_SPとPCで表示する要素を切り替える.html"},{"text":"表示制御Utilityに存在条件だけを持たせる","link":"/02_基礎/01_HTML・CSS/15_表示制御/03_表示制御Utilityに存在条件だけを持たせる.html"},{"text":"display-revertの戻り先を確認する","link":"/02_基礎/01_HTML・CSS/15_表示制御/04_display-revertの戻り先を確認する.html"},{"text":"表示後もFlexとGridを保つ方法を選ぶ","link":"/02_基礎/01_HTML・CSS/15_表示制御/05_表示後もFlexとGridを保つ方法を選ぶ.html"},{"text":"SPとPCで重複する情報を揃える","link":"/02_基礎/01_HTML・CSS/15_表示制御/06_SPとPCで重複する情報を揃える.html"},{"text":"表示条件とレイアウトを分ける","link":"/02_基礎/01_HTML・CSS/15_表示制御/07_表示条件とレイアウトを分ける.html"},{"text":"レスポンシブ表示と開閉状態を分ける","link":"/02_基礎/01_HTML・CSS/15_表示制御/08_レスポンシブ表示と開閉状態を分ける.html"}]},{"text":"セレクタと構造依存","collapsed":true,"items":[{"text":"セレクタと構造依存で迷ったときの確認順","link":"/02_基礎/01_HTML・CSS/16_セレクタと構造依存/01_セレクタと構造依存で迷ったときの確認順.html"},{"text":"セレクタが選ぶ要素を確認する","link":"/02_基礎/01_HTML・CSS/16_セレクタと構造依存/02_セレクタが選ぶ要素を確認する.html"},{"text":"セレクタの影響範囲をクラスで固定する","link":"/02_基礎/01_HTML・CSS/16_セレクタと構造依存/03_セレクタの影響範囲をクラスで固定する.html"},{"text":"隣接する兄弟要素を選ぶ","link":"/02_基礎/01_HTML・CSS/16_セレクタと構造依存/04_隣接する兄弟要素を選ぶ.html"},{"text":"nth-childとnth-of-typeを使い分ける","link":"/02_基礎/01_HTML・CSS/16_セレクタと構造依存/05_nth-childとnth-of-typeを使い分ける.html"},{"text":"nth-childのof-Sで対象を絞って数える","link":"/02_基礎/01_HTML・CSS/16_セレクタと構造依存/06_nth-childのof-Sで対象を絞って数える.html"},{"text":"構造依存から明示クラスへ切り替える","link":"/02_基礎/01_HTML・CSS/16_セレクタと構造依存/07_構造依存から明示クラスへ切り替える.html"}]},{"text":"UI部品の実装判断","collapsed":true,"items":[{"text":"UIごとに固定と可変を分ける","link":"/02_基礎/01_HTML・CSS/17_UI部品の実装判断/01_UIごとに固定と可変を分ける.html"},{"text":"画像を自然比率か表示枠へ収めるか選ぶ","link":"/02_基礎/01_HTML・CSS/17_UI部品の実装判断/02_画像を自然比率か表示枠へ収めるか選ぶ.html"},{"text":"反復一覧の間隔と区切り線を分ける","link":"/02_基礎/01_HTML・CSS/17_UI部品の実装判断/03_反復一覧の間隔と区切り線を分ける.html"},{"text":"ステップ番号をHTMLとCSSで分ける","link":"/02_基礎/01_HTML・CSS/17_UI部品の実装判断/04_ステップ番号をHTMLとCSSで分ける.html"},{"text":"バナーの実装方法を選ぶ","link":"/02_基礎/01_HTML・CSS/17_UI部品の実装判断/05_バナーの実装方法を選ぶ.html"},{"text":"カード一覧とカード内部の責務を分ける","link":"/02_基礎/01_HTML・CSS/17_UI部品の実装判断/06_カード一覧とカード内部の責務を分ける.html"},{"text":"カードの可変本文と下寄せ要素を両立する","link":"/02_基礎/01_HTML・CSS/17_UI部品の実装判断/07_カードの可変本文と下寄せ要素を両立する.html"},{"text":"人物写真を同じ枠へ収める","link":"/02_基礎/01_HTML・CSS/17_UI部品の実装判断/08_人物写真を同じ枠へ収める.html"},{"text":"CTAとナビリンクの操作範囲を作る","link":"/02_基礎/01_HTML・CSS/17_UI部品の実装判断/09_CTAとナビリンクの操作範囲を作る.html"},{"text":"同じボタンを共通部品か差分として扱う","link":"/02_基礎/01_HTML・CSS/17_UI部品の実装判断/10_同じボタンを共通部品か差分として扱う.html"},{"text":"MVの表示領域を作る","link":"/02_基礎/01_HTML・CSS/17_UI部品の実装判断/11_MVの表示領域を作る.html"},{"text":"iframeの表示領域を作る","link":"/02_基礎/01_HTML・CSS/17_UI部品の実装判断/12_iframeの表示領域を作る.html"},{"text":"装飾アイコンを疑似要素か実要素で作る","link":"/02_基礎/01_HTML・CSS/17_UI部品の実装判断/13_装飾アイコンを疑似要素か実要素で作る.html"},{"text":"ラベルを小さな意味表示として作る","link":"/02_基礎/01_HTML・CSS/17_UI部品の実装判断/14_ラベルを小さな意味表示として作る.html"},{"text":"SPヘッダーを通常フローか重ね配置か選ぶ","link":"/02_基礎/01_HTML・CSS/17_UI部品の実装判断/15_SPヘッダーを通常フローか重ね配置か選ぶ.html"},{"text":"ハンバーガーの移動と重なり順","link":"/02_基礎/01_HTML・CSS/17_UI部品の実装判断/16_ハンバーガーの移動と重なり順.html"}]}]},{"text":"Figma","collapsed":true,"items":[{"text":"Figmaから実装情報を読み取る","link":"/02_基礎/12_Figma/01_Figmaから実装情報を読み取る.html"},{"text":"画像レイヤーから書き出し寸法を求める","link":"/02_基礎/12_Figma/02_画像レイヤーから書き出し寸法を求める.html"},{"text":"Figmaの指定とCSSの値を分ける","link":"/02_基礎/12_Figma/03_Figmaの指定とCSSの値を分ける.html"},{"text":"文字スタイルをJSONへ渡す","link":"/02_基礎/12_Figma/04_文字スタイルをJSONへ渡す.html"},{"text":"カンプからcolumn-gapの割合を決める","link":"/02_基礎/12_Figma/05_カンプからcolumn-gapの割合を決める.html"}]},{"text":"ITパスポート","collapsed":true,"items":[{"text":"ITパスポート","link":"/02_基礎/17_ITパスポート/01_ITパスポート.html"},{"text":"ITパスポートの用語をやさしく読む100問","link":"/02_基礎/17_ITパスポート/02_用語解説.html"}]}]},{"text":"詳細","collapsed":true,"items":[{"text":"HTML・CSS","collapsed":true,"items":[{"text":"contenteditable属性とcontentEditableプロパティを区別する","link":"/03_詳細/01_HTML・CSS/01_contenteditable属性とcontentEditableプロパティを区別する.html"},{"text":"意味構造とアクセシビリティツリー","link":"/03_詳細/01_HTML・CSS/02_意味構造とアクセシビリティツリー.html"},{"text":"transform後の外接矩形","link":"/03_詳細/01_HTML・CSS/03_transform後の外接矩形.html"},{"text":"位置を指定しただけなのに、なぜ箱まで広がる？","link":"/03_詳細/01_HTML・CSS/04_insetで広がる条件を調べる.html"},{"text":"line-heightの算出値と継承を区別する","link":"/03_詳細/01_HTML・CSS/05_line-heightの算出値と継承を区別する.html"},{"text":"floatで文章を図版に回り込ませる","link":"/03_詳細/01_HTML・CSS/06_floatで文章を図版に回り込ませる.html"},{"text":"absoluteの子がFlexで中央に見える条件を調べる","link":"/03_詳細/01_HTML・CSS/07_absoluteの子がFlexで中央に見える条件を調べる.html"},{"text":"inline-blockのベースラインが決まる条件を比べる","link":"/03_詳細/01_HTML・CSS/08_inline-blockのベースラインが決まる条件を比べる.html"},{"text":"レイアウト","collapsed":true,"items":[{"text":"Grid","collapsed":true,"items":[{"text":"可変列の幅が0になる条件","link":"/03_詳細/01_HTML・CSS/09_レイアウト/Grid/04_可変列の幅が0になる条件.html"},{"text":"入れ子のGridで親子の列・行を揃えるには","link":"/03_詳細/01_HTML・CSS/09_レイアウト/Grid/12_入れ子のGridで親子の列・行を揃えるには.html"},{"text":"列幅とgapの一般式と整数パーセントの条件","link":"/03_詳細/01_HTML・CSS/09_レイアウト/Grid/13_列幅とgapの一般式と整数パーセントの条件.html"},{"text":"Gridで割合gapの基準はどう決まる？","link":"/03_詳細/01_HTML・CSS/09_レイアウト/Grid/14_Gridで割合gapの基準はどう決まる.html"}]}]},{"text":"flowとflow-root・独立したBFCを理解する","link":"/03_詳細/01_HTML・CSS/10_flowとflow-root・独立したBFCを理解する.html"}]}]},{"text":"参照","collapsed":true,"items":[{"text":"CSSOM","link":"/05_参照/CSSOM.html"},{"text":"CSSのサイズ指定と関数","link":"/05_参照/CSSのサイズ指定と関数.html"},{"text":"CSS適用境界","link":"/05_参照/CSS適用境界.html"},{"text":"DOM","link":"/05_参照/DOM.html"},{"text":"アートディレクション","link":"/05_参照/アートディレクション.html"},{"text":"インラインコンテンツとインラインボックス","link":"/05_参照/インラインコンテンツとインラインボックス.html"},{"text":"テキストノード","link":"/05_参照/テキストノード.html"},{"text":"テキストノードとCSS適用境界","link":"/05_参照/テキストノードとCSS適用境界.html"},{"text":"ペイン","link":"/05_参照/ペイン.html"},{"text":"内容由来のサイズと自動最小サイズ","link":"/05_参照/内容由来のサイズと自動最小サイズ.html"},{"text":"状態変化","link":"/05_参照/状態変化.html"},{"text":"状態変化（DOM→CSSOM→Layout→Paint）","link":"/05_参照/状態変化（DOM→CSSOM→Layout→Paint）.html"},{"text":"置換要素","link":"/05_参照/置換要素.html"},{"text":"置換要素（img・input・video）","link":"/05_参照/置換要素（img・input・video）.html"},{"text":"行ボックスとベースライン","link":"/05_参照/行ボックスとベースライン.html"},{"text":"非置換inline","link":"/05_参照/非置換inline.html"}]},{"text":"暗記","collapsed":true,"items":[{"text":"暗記カードの使い方","link":"/09_暗記/01_暗記の使い方.html"},{"text":"覚えたリスト","link":"/09_暗記/01_覚えたリスト.html"},{"text":"HTML単語帳","link":"/09_暗記/02_HTML.html"},{"text":"CSS単語帳","link":"/09_暗記/03_CSS.html"},{"text":"JavaScript単語帳","link":"/09_暗記/04_JavaScript.html"},{"text":"jQuery単語帳","link":"/09_暗記/05_jQuery.html"},{"text":"Git・GitHub単語帳","link":"/09_暗記/07_Git・GitHub.html"},{"text":"DevTools単語帳","link":"/09_暗記/08_DevTools.html"},{"text":"Webの仕組み・公開単語帳","link":"/09_暗記/09_Webの仕組み・公開.html"},{"text":"ITパスポート単語帳","link":"/09_暗記/資格試験/01_ITパスポート.html"}]}],"nav":[],"aside":false,"outline":false,"docFooter":{"prev":"前の記事","next":"次の記事"},"sidebarMenuLabel":"記事を選ぶ","returnToTopLabel":"上に戻る","darkModeSwitchLabel":"テーマ","footer":{"message":"学習・制作と並行して更新しています。"}},"locales":{},"scrollOffset":134,"cleanUrls":false}'));
const __vite_import_meta_env__ = {};
const EXTERNAL_URL_RE = /^(?:[a-z]+:|\/\/)/i;
const APPEARANCE_KEY = "vitepress-theme-appearance";
const HASH_RE = /#.*$/;
const HASH_OR_QUERY_RE = /[?#].*$/;
const INDEX_OR_EXT_RE = /(?:(^|\/)index)?\.(?:md|html)$/;
const inBrowser = typeof document !== "undefined";
const notFoundPageData = {
  relativePath: "404.md",
  filePath: "",
  title: "404",
  description: "Not Found",
  headers: [],
  frontmatter: { sidebar: false, layout: "page" },
  lastUpdated: 0,
  isNotFound: true
};
function isActive(currentPath, matchPath, asRegex = false) {
  if (matchPath === void 0) {
    return false;
  }
  currentPath = normalize(`/${currentPath}`);
  if (asRegex) {
    return new RegExp(matchPath).test(currentPath);
  }
  if (normalize(matchPath) !== currentPath) {
    return false;
  }
  const hashMatch = matchPath.match(HASH_RE);
  if (hashMatch) {
    return (inBrowser ? location.hash : "") === hashMatch[0];
  }
  return true;
}
function normalize(path) {
  return decodeURI(path).replace(HASH_OR_QUERY_RE, "").replace(INDEX_OR_EXT_RE, "$1");
}
function isExternal(path) {
  return EXTERNAL_URL_RE.test(path);
}
function getLocaleForPath(siteData2, relativePath) {
  return Object.keys((siteData2 == null ? void 0 : siteData2.locales) || {}).find((key) => key !== "root" && !isExternal(key) && isActive(relativePath, `/${key}/`, true)) || "root";
}
function resolveSiteDataByRoute(siteData2, relativePath) {
  var _a, _b, _c, _d, _e, _f, _g;
  const localeIndex = getLocaleForPath(siteData2, relativePath);
  return Object.assign({}, siteData2, {
    localeIndex,
    lang: ((_a = siteData2.locales[localeIndex]) == null ? void 0 : _a.lang) ?? siteData2.lang,
    dir: ((_b = siteData2.locales[localeIndex]) == null ? void 0 : _b.dir) ?? siteData2.dir,
    title: ((_c = siteData2.locales[localeIndex]) == null ? void 0 : _c.title) ?? siteData2.title,
    titleTemplate: ((_d = siteData2.locales[localeIndex]) == null ? void 0 : _d.titleTemplate) ?? siteData2.titleTemplate,
    description: ((_e = siteData2.locales[localeIndex]) == null ? void 0 : _e.description) ?? siteData2.description,
    head: mergeHead(siteData2.head, ((_f = siteData2.locales[localeIndex]) == null ? void 0 : _f.head) ?? []),
    themeConfig: {
      ...siteData2.themeConfig,
      ...(_g = siteData2.locales[localeIndex]) == null ? void 0 : _g.themeConfig
    }
  });
}
function createTitle(siteData2, pageData) {
  const title = pageData.title || siteData2.title;
  const template = pageData.titleTemplate ?? siteData2.titleTemplate;
  if (typeof template === "string" && template.includes(":title")) {
    return template.replace(/:title/g, title);
  }
  const templateString = createTitleTemplate(siteData2.title, template);
  if (title === templateString.slice(3)) {
    return title;
  }
  return `${title}${templateString}`;
}
function createTitleTemplate(siteTitle, template) {
  if (template === false) {
    return "";
  }
  if (template === true || template === void 0) {
    return ` | ${siteTitle}`;
  }
  if (siteTitle === template) {
    return "";
  }
  return ` | ${template}`;
}
function hasTag(head, tag) {
  const [tagType, tagAttrs] = tag;
  if (tagType !== "meta")
    return false;
  const keyAttr = Object.entries(tagAttrs)[0];
  if (keyAttr == null)
    return false;
  return head.some(([type, attrs]) => type === tagType && attrs[keyAttr[0]] === keyAttr[1]);
}
function mergeHead(prev, curr) {
  return [...prev.filter((tagAttrs) => !hasTag(curr, tagAttrs)), ...curr];
}
const INVALID_CHAR_REGEX = /[\u0000-\u001F"#$&*+,:;<=>?[\]^`{|}\u007F]/g;
const DRIVE_LETTER_REGEX = /^[a-z]:/i;
function sanitizeFileName(name) {
  const match = DRIVE_LETTER_REGEX.exec(name);
  const driveLetter = match ? match[0] : "";
  return driveLetter + name.slice(driveLetter.length).replace(INVALID_CHAR_REGEX, "_").replace(/(^|\/)_+(?=[^/]*$)/, "$1");
}
const KNOWN_EXTENSIONS = /* @__PURE__ */ new Set();
function treatAsHtml(filename) {
  var _a;
  if (KNOWN_EXTENSIONS.size === 0) {
    const extraExts = typeof process === "object" && ((_a = process.env) == null ? void 0 : _a.VITE_EXTRA_EXTENSIONS) || (__vite_import_meta_env__ == null ? void 0 : __vite_import_meta_env__.VITE_EXTRA_EXTENSIONS) || "";
    ("3g2,3gp,aac,ai,apng,au,avif,bin,bmp,cer,class,conf,crl,css,csv,dll,doc,eps,epub,exe,gif,gz,ics,ief,jar,jpe,jpeg,jpg,js,json,jsonld,m4a,man,mid,midi,mjs,mov,mp2,mp3,mp4,mpe,mpeg,mpg,mpp,oga,ogg,ogv,ogx,opus,otf,p10,p7c,p7m,p7s,pdf,png,ps,qt,roff,rtf,rtx,ser,svg,t,tif,tiff,tr,ts,tsv,ttf,txt,vtt,wav,weba,webm,webp,woff,woff2,xhtml,xml,yaml,yml,zip" + (extraExts && typeof extraExts === "string" ? "," + extraExts : "")).split(",").forEach((ext2) => KNOWN_EXTENSIONS.add(ext2));
  }
  const ext = filename.split(".").pop();
  return ext == null || !KNOWN_EXTENSIONS.has(ext.toLowerCase());
}
const dataSymbol = Symbol();
const siteDataRef = shallowRef(siteData);
function initData(route) {
  const site = computed(() => resolveSiteDataByRoute(siteDataRef.value, route.data.relativePath));
  const appearance = site.value.appearance;
  const isDark = appearance === "force-dark" ? ref(true) : appearance === "force-auto" ? usePreferredDark() : appearance ? useDark({
    storageKey: APPEARANCE_KEY,
    initialValue: () => appearance === "dark" ? "dark" : "auto",
    ...typeof appearance === "object" ? appearance : {}
  }) : ref(false);
  const hashRef = ref(inBrowser ? location.hash : "");
  if (inBrowser) {
    window.addEventListener("hashchange", () => {
      hashRef.value = location.hash;
    });
  }
  watch(() => route.data, () => {
    hashRef.value = inBrowser ? location.hash : "";
  });
  return {
    site,
    theme: computed(() => site.value.themeConfig),
    page: computed(() => route.data),
    frontmatter: computed(() => route.data.frontmatter),
    params: computed(() => route.data.params),
    lang: computed(() => site.value.lang),
    dir: computed(() => route.data.frontmatter.dir || site.value.dir),
    localeIndex: computed(() => site.value.localeIndex || "root"),
    title: computed(() => createTitle(site.value, route.data)),
    description: computed(() => route.data.description || site.value.description),
    isDark,
    hash: computed(() => hashRef.value)
  };
}
function useData$1() {
  const data2 = inject(dataSymbol);
  if (!data2) {
    throw new Error("vitepress data not properly injected in app");
  }
  return data2;
}
function joinPath(base, path) {
  return `${base}${path}`.replace(/\/+/g, "/");
}
function withBase(path) {
  return EXTERNAL_URL_RE.test(path) || !path.startsWith("/") ? path : joinPath(siteDataRef.value.base, path);
}
function pathToFile(path) {
  let pagePath = path.replace(/\.html$/, "");
  pagePath = decodeURIComponent(pagePath);
  pagePath = pagePath.replace(/\/$/, "/index");
  {
    if (inBrowser) {
      const base = "/";
      pagePath = sanitizeFileName(pagePath.slice(base.length).replace(/\//g, "_") || "index") + ".md";
      let pageHash = __VP_HASH_MAP__[pagePath.toLowerCase()];
      if (!pageHash) {
        pagePath = pagePath.endsWith("_index.md") ? pagePath.slice(0, -9) + ".md" : pagePath.slice(0, -3) + "_index.md";
        pageHash = __VP_HASH_MAP__[pagePath.toLowerCase()];
      }
      if (!pageHash)
        return null;
      pagePath = `${base}${"assets"}/${pagePath}.${pageHash}.js`;
    } else {
      pagePath = `./${sanitizeFileName(pagePath.slice(1).replace(/\//g, "_"))}.md.js`;
    }
  }
  return pagePath;
}
let contentUpdatedCallbacks = [];
function onContentUpdated(fn) {
  contentUpdatedCallbacks.push(fn);
  onUnmounted(() => {
    contentUpdatedCallbacks = contentUpdatedCallbacks.filter((f) => f !== fn);
  });
}
function getScrollOffset() {
  let scrollOffset = siteDataRef.value.scrollOffset;
  let offset = 0;
  let padding = 24;
  if (typeof scrollOffset === "object" && "padding" in scrollOffset) {
    padding = scrollOffset.padding;
    scrollOffset = scrollOffset.selector;
  }
  if (typeof scrollOffset === "number") {
    offset = scrollOffset;
  } else if (typeof scrollOffset === "string") {
    offset = tryOffsetSelector(scrollOffset, padding);
  } else if (Array.isArray(scrollOffset)) {
    for (const selector of scrollOffset) {
      const res = tryOffsetSelector(selector, padding);
      if (res) {
        offset = res;
        break;
      }
    }
  }
  return offset;
}
function tryOffsetSelector(selector, padding) {
  const el = document.querySelector(selector);
  if (!el)
    return 0;
  const bot = el.getBoundingClientRect().bottom;
  if (bot < 0)
    return 0;
  return bot + padding;
}
const RouterSymbol = Symbol();
const fakeHost = "http://a.com";
const getDefaultRoute = () => ({
  path: "/",
  component: null,
  data: notFoundPageData
});
function createRouter(loadPageModule, fallbackComponent) {
  const route = reactive(getDefaultRoute());
  const router = {
    route,
    go
  };
  async function go(href = inBrowser ? location.href : "/") {
    var _a, _b;
    href = normalizeHref(href);
    if (await ((_a = router.onBeforeRouteChange) == null ? void 0 : _a.call(router, href)) === false)
      return;
    if (inBrowser && href !== normalizeHref(location.href)) {
      history.replaceState({ scrollPosition: window.scrollY }, "");
      history.pushState({}, "", href);
    }
    await loadPage(href);
    await ((_b = router.onAfterRouteChange ?? router.onAfterRouteChanged) == null ? void 0 : _b(href));
  }
  let latestPendingPath = null;
  async function loadPage(href, scrollPosition = 0, isRetry = false) {
    var _a, _b;
    if (await ((_a = router.onBeforePageLoad) == null ? void 0 : _a.call(router, href)) === false)
      return;
    const targetLoc = new URL(href, fakeHost);
    const pendingPath = latestPendingPath = targetLoc.pathname;
    try {
      let page = await loadPageModule(pendingPath);
      if (!page) {
        throw new Error(`Page not found: ${pendingPath}`);
      }
      if (latestPendingPath === pendingPath) {
        latestPendingPath = null;
        const { default: comp, __pageData } = page;
        if (!comp) {
          throw new Error(`Invalid route component: ${comp}`);
        }
        await ((_b = router.onAfterPageLoad) == null ? void 0 : _b.call(router, href));
        route.path = inBrowser ? pendingPath : withBase(pendingPath);
        route.component = markRaw(comp);
        route.data = true ? markRaw(__pageData) : readonly(__pageData);
        if (inBrowser) {
          nextTick(() => {
            let actualPathname = siteDataRef.value.base + __pageData.relativePath.replace(/(?:(^|\/)index)?\.md$/, "$1");
            if (!siteDataRef.value.cleanUrls && !actualPathname.endsWith("/")) {
              actualPathname += ".html";
            }
            if (actualPathname !== targetLoc.pathname) {
              targetLoc.pathname = actualPathname;
              href = actualPathname + targetLoc.search + targetLoc.hash;
              history.replaceState({}, "", href);
            }
            if (targetLoc.hash && !scrollPosition) {
              let target = null;
              try {
                target = document.getElementById(decodeURIComponent(targetLoc.hash).slice(1));
              } catch (e) {
                console.warn(e);
              }
              if (target) {
                scrollTo(target, targetLoc.hash);
                return;
              }
            }
            window.scrollTo(0, scrollPosition);
          });
        }
      }
    } catch (err) {
      if (!/fetch|Page not found/.test(err.message) && !/^\/404(\.html|\/)?$/.test(href)) {
        console.error(err);
      }
      if (!isRetry) {
        try {
          const res = await fetch(siteDataRef.value.base + "hashmap.json");
          window.__VP_HASH_MAP__ = await res.json();
          await loadPage(href, scrollPosition, true);
          return;
        } catch (e) {
        }
      }
      if (latestPendingPath === pendingPath) {
        latestPendingPath = null;
        route.path = inBrowser ? pendingPath : withBase(pendingPath);
        route.component = fallbackComponent ? markRaw(fallbackComponent) : null;
        const relativePath = inBrowser ? pendingPath.replace(/(^|\/)$/, "$1index").replace(/(\.html)?$/, ".md").replace(/^\//, "") : "404.md";
        route.data = { ...notFoundPageData, relativePath };
      }
    }
  }
  if (inBrowser) {
    if (history.state === null) {
      history.replaceState({}, "");
    }
    window.addEventListener("click", (e) => {
      if (e.defaultPrevented || !(e.target instanceof Element) || e.target.closest("button") || // temporary fix for docsearch action buttons
      e.button !== 0 || e.ctrlKey || e.shiftKey || e.altKey || e.metaKey)
        return;
      const link2 = e.target.closest("a");
      if (!link2 || link2.closest(".vp-raw") || link2.hasAttribute("download") || link2.hasAttribute("target"))
        return;
      const linkHref = link2.getAttribute("href") ?? (link2 instanceof SVGAElement ? link2.getAttribute("xlink:href") : null);
      if (linkHref == null)
        return;
      const { href, origin, pathname, hash, search } = new URL(linkHref, link2.baseURI);
      const currentUrl = new URL(location.href);
      if (origin === currentUrl.origin && treatAsHtml(pathname)) {
        e.preventDefault();
        if (pathname === currentUrl.pathname && search === currentUrl.search) {
          if (hash !== currentUrl.hash) {
            history.pushState({}, "", href);
            window.dispatchEvent(new HashChangeEvent("hashchange", {
              oldURL: currentUrl.href,
              newURL: href
            }));
          }
          if (hash) {
            scrollTo(link2, hash, link2.classList.contains("header-anchor"));
          } else {
            window.scrollTo(0, 0);
          }
        } else {
          go(href);
        }
      }
    }, { capture: true });
    window.addEventListener("popstate", async (e) => {
      var _a;
      if (e.state === null)
        return;
      const href = normalizeHref(location.href);
      await loadPage(href, e.state && e.state.scrollPosition || 0);
      await ((_a = router.onAfterRouteChange ?? router.onAfterRouteChanged) == null ? void 0 : _a(href));
    });
    window.addEventListener("hashchange", (e) => {
      e.preventDefault();
    });
  }
  return router;
}
function useRouter() {
  const router = inject(RouterSymbol);
  if (!router) {
    throw new Error("useRouter() is called without provider.");
  }
  return router;
}
function useRoute() {
  return useRouter().route;
}
function scrollTo(el, hash, smooth = false) {
  let target = null;
  try {
    target = el.classList.contains("header-anchor") ? el : document.getElementById(decodeURIComponent(hash).slice(1));
  } catch (e) {
    console.warn(e);
  }
  if (target) {
    let scrollToTarget = function() {
      if (!smooth || Math.abs(targetTop - window.scrollY) > window.innerHeight)
        window.scrollTo(0, targetTop);
      else
        window.scrollTo({ left: 0, top: targetTop, behavior: "smooth" });
    };
    const targetPadding = parseInt(window.getComputedStyle(target).paddingTop, 10);
    const targetTop = window.scrollY + target.getBoundingClientRect().top - getScrollOffset() + targetPadding;
    requestAnimationFrame(scrollToTarget);
  }
}
function normalizeHref(href) {
  const url = new URL(href, fakeHost);
  url.pathname = url.pathname.replace(/(^|\/)index(\.html)?$/, "$1");
  if (siteDataRef.value.cleanUrls)
    url.pathname = url.pathname.replace(/\.html$/, "");
  else if (!url.pathname.endsWith("/") && !url.pathname.endsWith(".html"))
    url.pathname += ".html";
  return url.pathname + url.search + url.hash;
}
const runCbs = () => contentUpdatedCallbacks.forEach((fn) => fn());
const Content = defineComponent({
  name: "VitePressContent",
  props: {
    as: { type: [Object, String], default: "div" }
  },
  setup(props) {
    const route = useRoute();
    const { frontmatter, site } = useData$1();
    watch(frontmatter, runCbs, { deep: true, flush: "post" });
    return () => h(props.as, site.value.contentProps ?? { style: { position: "relative" } }, [
      route.component ? h(route.component, {
        onVnodeMounted: runCbs,
        onVnodeUpdated: runCbs,
        onVnodeUnmounted: runCbs
      }) : "404 Page Not Found"
    ]);
  }
});
const attached = /* @__PURE__ */ new WeakSet();
function attachAnalytics(router, getAnalytics, afterRender) {
  if (attached.has(router)) return;
  attached.add(router);
  const previous = router.onAfterRouteChange;
  router.onAfterRouteChange = async function(to) {
    var _a;
    await (previous == null ? void 0 : previous.call(router, to));
    try {
      await afterRender();
      (_a = getAnalytics()) == null ? void 0 : _a.trackPage();
    } catch {
    }
  };
}
const _sfc_main$1b = {
  __name: "AnalyticsConsent",
  __ssrInlineRender: true,
  setup(__props) {
    const enabled = ref(false);
    const open = ref(false);
    const choice = ref("unknown");
    let analytics, unsubscribe;
    onMounted(async () => {
      analytics = window.__wikiAnalytics;
      if (!(analytics == null ? void 0 : analytics.enabled)) return;
      enabled.value = true;
      choice.value = analytics.getConsent();
      open.value = choice.value === "unknown";
      unsubscribe = analytics.subscribe((value) => {
        choice.value = value;
        if (value !== "unknown") open.value = false;
      });
      await nextTick();
      analytics.trackPage();
    });
    onUnmounted(() => unsubscribe == null ? void 0 : unsubscribe());
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      if (enabled.value && open.value) {
        _push(`<aside class="analytics" aria-label="アクセス解析の設定" data-v-af088f0f><section class="analytics-panel" aria-labelledby="analytics-title" data-v-af088f0f><h2 id="analytics-title" data-v-af088f0f>アクセス解析について</h2><p data-v-af088f0f>許可するとCookieなどを利用して閲覧ページなどの利用状況をGoogleへ送信し、サイト改善に利用します。許可するまで送信しません。</p>`);
        if (choice.value === "granted") {
          _push(`<p data-v-af088f0f>現在は許可しています。許可を取り消すとページを再読み込みし、以後の解析を停止します。</p>`);
        } else if (choice.value === "denied") {
          _push(`<p data-v-af088f0f>現在は許可していません。サイトはそのまま利用できます。</p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<a href="https://policies.google.com/technologies/partner-sites?hl=ja" target="_blank" rel="noopener noreferrer" data-v-af088f0f>Googleによるデータの利用について</a><div class="analytics-actions" data-v-af088f0f><button type="button" data-v-af088f0f>${ssrInterpolate(choice.value === "granted" ? "許可を取り消す" : "許可しない")}</button><button type="button" data-v-af088f0f>許可する</button></div></section></aside>`);
      } else {
        _push(`<!---->`);
      }
      if (enabled.value && !open.value) {
        _push(`<div class="analytics-preferences" data-v-af088f0f><button type="button" class="analytics-settings" data-v-af088f0f>アクセス解析の設定</button></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<!--]-->`);
    };
  }
};
const _sfc_setup$1b = _sfc_main$1b.setup;
_sfc_main$1b.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../.vitepress/theme/AnalyticsConsent.vue");
  return _sfc_setup$1b ? _sfc_setup$1b(props, ctx) : void 0;
};
const AnalyticsConsent = /* @__PURE__ */ _export_sfc(_sfc_main$1b, [["__scopeId", "data-v-af088f0f"]]);
const data$1 = JSON.parse(`[{"path":"09_暗記/02_HTML.md","title":"HTML単語帳","purposes":["Web制作"],"technology":"HTML","cards":[{"id":"HTML-001","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"HTML文書の先頭で標準モードを使うために書く宣言は？","answerHtml":"<p><code>&lt;!doctype html&gt;</code></p>\\n","referenceHtml":""},{"id":"HTML-002","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"文書全体の言語が日本語だと宣言するには？","answerHtml":"<p><code>&lt;html lang=&quot;ja&quot;&gt;</code></p>\\n","referenceHtml":""},{"id":"HTML-003","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"HTMLの文字エンコーディングをUTF-8と宣言するには？","answerHtml":"<p><code>&lt;meta charset=&quot;utf-8&quot;&gt;</code> を <code>&lt;head&gt;</code> の先頭付近に置く。</p>\\n","referenceHtml":""},{"id":"HTML-004","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"ブラウザのタブに表示される文書タイトルを指定する要素は？","answerHtml":"<p><code>&lt;title&gt;</code>。<code>&lt;head&gt;</code> 内に置く。</p>\\n","referenceHtml":""},{"id":"HTML-005","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"スマートフォンでレイアウトのビューポート幅を端末幅に合わせる定番の指定は？","answerHtml":"<p><code>&lt;meta name=&quot;viewport&quot; content=&quot;width=device-width, initial-scale=1&quot;&gt;</code></p>\\n","referenceHtml":""},{"id":"HTML-006","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"ページ固有の主要コンテンツを包む要素は？","answerHtml":"<p><code>&lt;main&gt;</code></p>\\n","referenceHtml":""},{"id":"HTML-007","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"主要なナビゲーションリンクのまとまりを表す要素は？","answerHtml":"<p><code>&lt;nav&gt;</code></p>\\n","referenceHtml":""},{"id":"HTML-008","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"<code>&lt;h1&gt;</code>〜<code>&lt;h6&gt;</code> の番号は何を表す？","answerHtml":"<p>見出しの階層。<code>&lt;h1&gt;</code> が最上位で、<code>&lt;h6&gt;</code> が最下位。</p>\\n","referenceHtml":""},{"id":"HTML-009","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"順序に意味があるリストと、順序に意味がないリストに使う要素は？","answerHtml":"<p>順序に意味があるなら <code>&lt;ol&gt;</code>、ないなら <code>&lt;ul&gt;</code>。</p>\\n","referenceHtml":""},{"id":"HTML-010","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"<code>&lt;ul&gt;</code> や <code>&lt;ol&gt;</code> の各項目を表す要素は？","answerHtml":"<p><code>&lt;li&gt;</code></p>\\n","referenceHtml":""},{"id":"HTML-011","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"リンク先を指定してリンクを作る基本の書き方は？","answerHtml":"<p><code>&lt;a href=&quot;about.html&quot;&gt;概要&lt;/a&gt;</code></p>\\n","referenceHtml":""},{"id":"HTML-013","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"ページ内で一つの要素を識別する属性は？","answerHtml":"<p><code>id</code>。同じ文書内では値を一意にする。</p>\\n","referenceHtml":""},{"id":"HTML-014","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"メニューを開くなど、ページ上で操作を実行するために使う要素は？","answerHtml":"<p><code>&lt;button&gt;</code></p>\\n","referenceHtml":""},{"id":"HTML-015","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"<code>&lt;img&gt;</code> で画像のURLを指定する属性は？","answerHtml":"<p><code>src</code></p>\\n","referenceHtml":""},{"id":"HTML-016","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"情報を伝える画像に、同じ情報を伝える代替テキストを付ける属性は？","answerHtml":"<p><code>alt</code>。例 <code>alt=&quot;営業時間は平日10時から18時&quot;</code>。</p>\\n","referenceHtml":""},{"id":"HTML-019","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"<code>&lt;form&gt;</code> の送信先URLを指定する属性は？","answerHtml":"<p><code>action</code></p>\\n","referenceHtml":""},{"id":"HTML-020","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"送信データで入力項目の名前になる属性は？","answerHtml":"<p><code>name</code>。例 <code>name=&quot;email&quot;</code>。</p>\\n","referenceHtml":""},{"id":"HTML-023","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"対応するフォーム入力を必須にする属性は？","answerHtml":"<p><code>required</code></p>\\n","referenceHtml":""},{"id":"HTML-024","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"<code>&lt;form&gt;</code> の送信方法をGETまたはPOSTに指定する属性は？","answerHtml":"<p><code>method</code>。例 <code>method=&quot;post&quot;</code>。</p>\\n","referenceHtml":""},{"id":"HTML-012","level":2,"dependsOn":["HTML-011","HTML-013"],"purposes":["Web制作"],"questionHtml":"同じページ内の <code>id=&quot;contact&quot;</code> の位置へ移動するリンクは？","answerHtml":"<p><code>&lt;a href=&quot;#contact&quot;&gt;お問い合わせへ&lt;/a&gt;</code></p>\\n","referenceHtml":""},{"id":"HTML-017","level":2,"dependsOn":["HTML-016"],"purposes":["Web制作"],"questionHtml":"装飾だけの画像で、支援技術に画像の読み上げを省いてもらうには？","answerHtml":"<p><code>alt=&quot;&quot;</code> と明示する。</p>\\n","referenceHtml":""},{"id":"HTML-018","level":2,"dependsOn":["HTML-015","HTML-016"],"purposes":["Web制作"],"questionHtml":"画面幅に応じて別の構図の画像を出し分けるHTMLの構造は？","answerHtml":"<p><code>&lt;picture&gt;</code> に、条件と候補を指定した <code>&lt;source media=&quot;…&quot; srcset=&quot;…&quot;&gt;</code> と末尾の <code>&lt;img src=&quot;…&quot; alt=&quot;…&quot;&gt;</code> を置く。</p>\\n","referenceHtml":""},{"id":"HTML-021","level":2,"dependsOn":["HTML-013"],"purposes":["Web制作"],"questionHtml":"<code>id=&quot;email&quot;</code> の入力欄に「メールアドレス」のラベルを関連づけるには？","answerHtml":"<p><code>&lt;label for=&quot;email&quot;&gt;メールアドレス&lt;/label&gt;</code>。<code>for</code> の値と入力欄の <code>id</code> をそろえる。</p>\\n","referenceHtml":""},{"id":"HTML-022","level":2,"dependsOn":["HTML-014"],"purposes":["Web制作"],"questionHtml":"フォーム内の <code>&lt;button&gt;</code> で、送信するボタンと、送信せずに操作するボタンを作る指定は？","answerHtml":"<p>送信は <code>type=&quot;submit&quot;</code>。その他の操作は <code>type=&quot;button&quot;</code>。</p>\\n","referenceHtml":""},{"id":"HTML-025","level":3,"dependsOn":["HTML-019","HTML-020","HTML-021","HTML-022","HTML-023","HTML-024"],"purposes":["Web制作"],"questionHtml":"必須のメール欄をラベル付きで作り、<code>email</code> という名前で <code>/contact</code> にPOSTするには？","answerHtml":"<pre><code class=\\"language-html\\">&lt;form action=&quot;/contact&quot; method=&quot;post&quot;&gt;\\n  &lt;label for=&quot;email&quot;&gt;メールアドレス&lt;/label&gt;\\n  &lt;input id=&quot;email&quot; name=&quot;email&quot; type=&quot;email&quot; required&gt;\\n  &lt;button type=&quot;submit&quot;&gt;送信&lt;/button&gt;\\n&lt;/form&gt;\\n</code></pre>\\n<p>送信先がPOSTによる受付に対応していることを前提とする。</p>\\n","referenceHtml":""}]},{"path":"09_暗記/03_CSS.md","title":"CSS単語帳","purposes":["Web制作"],"technology":"CSS","cards":[{"id":"CSS-001","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"属性値の前方一致を表す演算子","answerHtml":"<p><code>^=</code></p>\\n","referenceHtml":""},{"id":"CSS-002","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"属性値の後方一致を表す演算子","answerHtml":"<p><code>$=</code></p>\\n","referenceHtml":""},{"id":"CSS-003","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"属性値の部分一致を表す演算子","answerHtml":"<p><code>*=</code></p>\\n","referenceHtml":""},{"id":"CSS-004","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"属性値の完全一致を表す演算子","answerHtml":"<p><code>=</code></p>\\n","referenceHtml":""},{"id":"CSS-005","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"属性と値を指定する基本構文","answerHtml":"<p><code>[属性名=&quot;値&quot;]</code></p>\\n","referenceHtml":""},{"id":"CSS-006","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"<code>absolute</code>・<code>fixed</code> の通常フローでの扱い","answerHtml":"<p>通常フローから外れる</p>\\n","referenceHtml":""},{"id":"CSS-007","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"<code>absolute</code> の配置基準","answerHtml":"<p>包含ブロック（通常は位置指定された直近の祖先）</p>\\n","referenceHtml":""},{"id":"CSS-008","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"<code>fixed</code> の配置基準","answerHtml":"<p>通常はビューポート</p>\\n","referenceHtml":""},{"id":"CSS-009","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"<code>left</code>・<code>right</code>・<code>top</code>・<code>bottom</code> の役割","answerHtml":"<p>配置基準の対応する辺からの距離を指定する</p>\\n","referenceHtml":""},{"id":"CSS-010","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"<code>left</code> の百分率の基準","answerHtml":"<p>包含ブロックの幅</p>\\n","referenceHtml":""},{"id":"CSS-011","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"<code>translateX()</code> の百分率の基準","answerHtml":"<p>通常は要素自身の幅（変形の参照ボックスの幅）</p>\\n","referenceHtml":""},{"id":"CSS-012","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"<code>width: 100%</code> の基準","answerHtml":"<p>包含ブロックの幅</p>\\n","referenceHtml":""},{"id":"CSS-013","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"<code>z-index</code> の役割","answerHtml":"<p>重なり順を制御する</p>\\n","referenceHtml":""},{"id":"CSS-014","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"<code>fixed</code> の包含ブロックを変更する指定の例","answerHtml":"<p>祖先の <code>transform</code>（<code>none</code> 以外）</p>\\n","referenceHtml":""},{"id":"CSS-015","level":2,"dependsOn":["CSS-006","CSS-007","CSS-008"],"purposes":["Web制作"],"questionHtml":"absoluteとfixedの違い","answerHtml":"<p>フローから外れる点は共通し、通常の配置基準が異なる</p>\\n","referenceHtml":""},{"id":"CSS-016","level":2,"dependsOn":["CSS-006","CSS-009","CSS-010","CSS-011"],"purposes":["Web制作"],"questionHtml":"absoluteまたはfixedの要素を横方向に中央寄せする","answerHtml":"<p><code>left: 50%;</code> <code>transform: translateX(-50%);</code></p>\\n","referenceHtml":""},{"id":"CSS-017","level":2,"dependsOn":["CSS-008","CSS-009"],"purposes":["Web制作"],"questionHtml":"画面下端に固定する","answerHtml":"<p><code>position: fixed;</code> <code>bottom: 0;</code></p>\\n","referenceHtml":""},{"id":"CSS-018","level":3,"dependsOn":["CSS-016","CSS-017"],"purposes":["Web制作"],"questionHtml":"要素を画面下部の中央に固定する","answerHtml":"<pre><code class=\\"language-css\\">position: fixed;\\nbottom: 0;\\nleft: 50%;\\ntransform: translateX(-50%);\\n</code></pre>\\n<p>前提：通常のビューポート基準のfixed配置。</p>\\n<p><img src=\\"/07_%E7%94%BB%E5%83%8F/02_img/%E6%9A%97%E8%A8%98/09_09_03_CSS-018_%E7%94%BB%E9%9D%A2%E4%B8%8B%E9%83%A8%E3%81%AE%E4%B8%AD%E5%A4%AE%E5%9B%BA%E5%AE%9A_01.svg\\" alt=\\"ビューポートの下端中央に固定要素を配置する図\\"></p>\\n","referenceHtml":""},{"id":"CSS-019","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"要素の境界線より外側の余白を指定するプロパティは？","answerHtml":"<p><code>margin</code></p>\\n","referenceHtml":""},{"id":"CSS-020","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"内容と境界線の間の余白を指定するプロパティは？","answerHtml":"<p><code>padding</code></p>\\n","referenceHtml":""},{"id":"CSS-021","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"<code>width</code> や <code>height</code> の指定値に <code>padding</code> と <code>border</code> を含めるには？","answerHtml":"<p><code>box-sizing: border-box;</code></p>\\n","referenceHtml":""},{"id":"CSS-022","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"要素の幅に上限を設けるプロパティは？","answerHtml":"<p><code>max-width</code></p>\\n","referenceHtml":""},{"id":"CSS-023","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"通常フローで、親に余り幅がある、幅の決まったブロックを横書きで中央に置くには？","answerHtml":"<p><code>margin-inline: auto;</code></p>\\n","referenceHtml":""},{"id":"CSS-024","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"画像の幅をCSSで変えたとき、高さを縦横比に合わせて自動で決める指定は？","answerHtml":"<p><code>height: auto;</code></p>\\n","referenceHtml":""},{"id":"CSS-026","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"通常フローで単独表示するインライン画像に、ベースライン由来の下の隙間がある。画像をブロックに変える指定は？","answerHtml":"<p><code>display: block;</code></p>\\n","referenceHtml":""},{"id":"CSS-027","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"行の高さを、その要素の文字サイズの1.5倍にするCSSは？","answerHtml":"<p><code>line-height: 1.5;</code></p>\\n","referenceHtml":""},{"id":"CSS-029","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"第一候補が使えないときに代替フォントへ切り替える指定は？","answerHtml":"<p><code>font-family: &quot;Noto Sans JP&quot;, sans-serif;</code> のように候補をカンマ区切りで順に書く。</p>\\n","referenceHtml":""},{"id":"CSS-030","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"CSSの <code>1rem</code> はどこの文字サイズを基準にする？","answerHtml":"<p>ルート要素（HTML文書では <code>html</code>）の文字サイズ。</p>\\n","referenceHtml":""},{"id":"CSS-031","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"ブロック内の文字やその他の行内コンテンツを横書きで中央に揃えるには？","answerHtml":"<p><code>text-align: center;</code></p>\\n","referenceHtml":""},{"id":"CSS-032","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"長いURLなどが行幅に収まらないとき、途中で折り返せるようにするには？","answerHtml":"<p><code>overflow-wrap: anywhere;</code></p>\\n","referenceHtml":""},{"id":"CSS-033","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"親をFlexコンテナにする指定は？","answerHtml":"<p><code>display: flex;</code></p>\\n","referenceHtml":""},{"id":"CSS-034","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"Flexの主軸を行方向か列方向に決めるプロパティは？","answerHtml":"<p><code>flex-direction</code>。行方向は <code>row</code>、列方向は <code>column</code>。</p>\\n","referenceHtml":""},{"id":"CSS-035","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"Flexアイテムを主軸方向に揃えるプロパティは？","answerHtml":"<p><code>justify-content</code></p>\\n","referenceHtml":""},{"id":"CSS-036","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"Flexアイテムを交差軸方向に揃える、親側のプロパティは？","answerHtml":"<p><code>align-items</code></p>\\n","referenceHtml":""},{"id":"CSS-037","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"FlexやGridで、アイテムやトラックの間隔をまとめて指定するプロパティは？","answerHtml":"<p><code>gap</code></p>\\n","referenceHtml":""},{"id":"CSS-038","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"Flexで子が主軸方向の1行に収まらないとき、次の行へ送れるようにするには？","answerHtml":"<p><code>flex-wrap: wrap;</code></p>\\n","referenceHtml":""},{"id":"CSS-040","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"親をGridコンテナにする指定は？","answerHtml":"<p><code>display: grid;</code></p>\\n","referenceHtml":""},{"id":"CSS-041","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"Gridの明示的な列の本数と幅を指定するプロパティは？","answerHtml":"<p><code>grid-template-columns</code></p>\\n","referenceHtml":""},{"id":"CSS-042","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"Gridの列幅に使う <code>fr</code> の数値は、何の配分比を表す？","answerHtml":"<p>柔軟なトラックに配分する空きスペースの比率。</p>\\n","referenceHtml":""},{"id":"CSS-043","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"Gridの列幅パターンを3回繰り返す構文は？","answerHtml":"<p><code>repeat(3, パターン)</code></p>\\n","referenceHtml":""},{"id":"CSS-046","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"縦横比を保った画像で、枠を埋める場合と画像全体を収める場合の <code>object-fit</code> は？","answerHtml":"<p>枠を埋めるなら <code>cover</code>。画像全体を収めるなら <code>contain</code>。</p>\\n","referenceHtml":""},{"id":"CSS-047","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"<code>object-fit: cover</code> で切り抜く画像の上側を優先して見せるには？","answerHtml":"<p><code>object-position: center top;</code></p>\\n","referenceHtml":""},{"id":"CSS-048","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"ビューポート幅が800px以上のときにCSSを適用する書き方は？","answerHtml":"<p><code>@media (min-width: 800px) { … }</code></p>\\n","referenceHtml":""},{"id":"CSS-050","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"詳細度では、ID・クラス・要素名のどの種類から順に個数を比べる？","answerHtml":"<p>ID → クラス → 要素名の順。たとえばIDが1つ多い方が、クラスの個数にかかわらず勝つ。</p>\\n","referenceHtml":""},{"id":"CSS-051","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"同じ要素・プロパティに対し、記述順より上位のカスケード条件が同じ宣言が2つある。どちらが適用される？","answerHtml":"<p>後に書かれた宣言。</p>\\n","referenceHtml":""},{"id":"CSS-053","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"CSSカスタムプロパティ <code>--accent</code> に色を定義する構文は？","answerHtml":"<p><code>--accent: #176faa;</code></p>\\n","referenceHtml":""},{"id":"CSS-055","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"横書きGridで、子を列いっぱいに伸ばさず、各グリッド領域の横方向の始端へ揃える親側の指定は？","answerHtml":"<p><code>justify-items: start;</code></p>\\n","referenceHtml":""},{"id":"CSS-025","level":2,"dependsOn":["CSS-012","CSS-022","CSS-024"],"purposes":["Web制作"],"questionHtml":"画像を親の幅まで縮められるようにし、画像自身の幅を超える拡大は避けたい。どう指定する？","answerHtml":"<p><code>max-width: 100%;</code> と <code>height: auto;</code>。<code>width</code> が <code>auto</code> の画像に使う。</p>\\n","referenceHtml":""},{"id":"CSS-028","level":2,"dependsOn":["CSS-027"],"purposes":["Web制作"],"questionHtml":"親が <code>font-size: 30px; line-height: 1.5;</code>、子が <code>font-size: 20px;</code> のとき、子の行高は？","answerHtml":"<p><code>30px</code>。継承した倍率 <code>1.5</code> を子の <code>20px</code> に掛ける。</p>\\n","referenceHtml":""},{"id":"CSS-039","level":2,"dependsOn":["CSS-033","CSS-035","CSS-036"],"purposes":["Web制作"],"questionHtml":"幅と高さに余裕がある親の中央に、1つの子をFlexで置くには？","answerHtml":"<p><code>display: flex; justify-content: center; align-items: center;</code></p>\\n","referenceHtml":""},{"id":"CSS-044","level":2,"dependsOn":["CSS-041","CSS-042"],"purposes":["Web制作"],"questionHtml":"Gridで中身に応じた列の自動最小幅を外し、最小幅を0にして <code>1fr</code> で配分するには？","answerHtml":"<p>列幅に <code>minmax(0, 1fr)</code> を指定する。中身自体は列からはみ出す場合がある。</p>\\n","referenceHtml":""},{"id":"CSS-052","level":2,"dependsOn":["CSS-050","CSS-051"],"purposes":["Web制作"],"questionHtml":"先に <code>.card .title { color: blue; }</code>、後に <code>.title { color: red; }</code> がある。両方が一致し、詳細度と記述順以外の条件が同じときの色は？","answerHtml":"<p><code>blue</code>。クラス2つのセレクタの方が詳細度が高い。</p>\\n","referenceHtml":""},{"id":"CSS-054","level":2,"dependsOn":["CSS-053"],"purposes":["Web制作"],"questionHtml":"定義済みのCSSカスタムプロパティ <code>--accent</code> を文字色に使うには？","answerHtml":"<p><code>color: var(--accent);</code></p>\\n","referenceHtml":""},{"id":"CSS-056","level":2,"dependsOn":["CSS-041"],"purposes":["Web制作"],"questionHtml":"Gridの列幅そのものを、内容の任意の折り返しを使わずに収まる幅にする指定は？","answerHtml":"<p>列幅に <code>max-content</code> を指定する。例 <code>grid-template-columns: repeat(3, max-content);</code>。</p>\\n","referenceHtml":""},{"id":"CSS-045","level":3,"dependsOn":["CSS-043","CSS-044"],"purposes":["Web制作"],"questionHtml":"Gridで、中身の長さが違っても幅が均等な3列を作る列指定は？","answerHtml":"<p><code>grid-template-columns: repeat(3, minmax(0, 1fr));</code></p>\\n","referenceHtml":""},{"id":"CSS-049","level":4,"dependsOn":["CSS-040","CSS-041","CSS-045","CSS-048"],"purposes":["Web制作"],"questionHtml":"<code>.list</code> を狭い画面では1列、800px以上では中身に左右されない均等3列にするには？","answerHtml":"<pre><code class=\\"language-css\\">.list {\\n  display: grid;\\n  grid-template-columns: minmax(0, 1fr);\\n}\\n\\n@media (min-width: 800px) {\\n  .list {\\n    grid-template-columns: repeat(3, minmax(0, 1fr));\\n  }\\n}\\n</code></pre>\\n","referenceHtml":""}]},{"path":"09_暗記/04_JavaScript.md","title":"JavaScript単語帳","purposes":["Web制作"],"technology":"JavaScript","cards":[{"id":"JS-001","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"文書内で<code>.item</code>に最初に一致する要素を1つ取得するには？","answerHtml":"<p><code>document.querySelector('.item')</code></p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「ドキュメント、ドット、クエリセレクター、カッコ開き、クォート、ドット、アイテム、クォート、カッコ閉じ」</p>\\n","referenceHtml":"<p><span class=\\"unavailable\\" title=\\"この参照先はサイトの公開対象外、または確認中です\\">DOMとイベント</span></p>\\n"},{"id":"JS-002","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"文書内で<code>.item</code>に一致するすべての要素を取得するには？","answerHtml":"<p><code>document.querySelectorAll('.item')</code></p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「ドキュメント、ドット、クエリセレクターオール、カッコ開き、クォート、ドット、アイテム、クォート、カッコ閉じ」</p>\\n","referenceHtml":""},{"id":"JS-003","level":2,"dependsOn":["JS-006","JS-007"],"purposes":["Web制作"],"questionHtml":"変数<code>element</code>に入っている要素へ<code>active</code>クラスを追加するには？","answerHtml":"<p><code>element.classList.add('active')</code></p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「エレメント、ドット、クラスリスト、ドット、アド、カッコ開き、クォート、アクティブ、クォート、カッコ閉じ」</p>\\n","referenceHtml":""},{"id":"JS-004","level":2,"dependsOn":["JS-010"],"purposes":["Web制作"],"questionHtml":"変数<code>element</code>に入っている要素がクリックされたとき、関数<code>handler</code>を実行するには？","answerHtml":"<p><code>element.addEventListener('click', handler)</code></p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「エレメント、ドット、アドイベントリスナー、カッコ開き、クォート、クリック、クォート、カンマ、ハンドラー、カッコ閉じ」</p>\\n","referenceHtml":""},{"id":"JS-005","level":2,"dependsOn":["JS-006","JS-009"],"purposes":["Web制作"],"questionHtml":"変数<code>element</code>に入っている要素の<code>active</code>クラスを、あれば外し、なければ付けるには？","answerHtml":"<p><code>element.classList.toggle('active')</code></p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「エレメント、ドット、クラスリスト、ドット、トグル、カッコ開き、クォート、アクティブ、クォート、カッコ閉じ」</p>\\n","referenceHtml":""},{"id":"JS-006","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"要素のクラス一覧を扱うプロパティ","answerHtml":"<p><code>classList</code></p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「クラスリスト」</p>\\n","referenceHtml":""},{"id":"JS-007","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"<code>classList</code> でクラスを追加するメソッド","answerHtml":"<p><code>add()</code></p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「アド、カッコ開き、カッコ閉じ」</p>\\n","referenceHtml":""},{"id":"JS-008","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"<code>classList</code> でクラスを削除するメソッド","answerHtml":"<p><code>remove()</code></p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「リムーブ、カッコ開き、カッコ閉じ」</p>\\n","referenceHtml":""},{"id":"JS-009","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"<code>classList</code> でクラスの有無を切り替えるメソッド","answerHtml":"<p><code>toggle()</code></p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「トグル、カッコ開き、カッコ閉じ」</p>\\n","referenceHtml":""},{"id":"JS-010","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"イベントリスナーを登録するメソッド","answerHtml":"<p><code>addEventListener()</code></p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「アドイベントリスナー、カッコ開き、カッコ閉じ」</p>\\n","referenceHtml":""},{"id":"JS-011","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"属性値を取得するメソッド","answerHtml":"<p><code>getAttribute()</code></p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「ゲットアトリビュート、カッコ開き、カッコ閉じ」</p>\\n","referenceHtml":""},{"id":"JS-012","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"ウィンドウの内側の横幅を取得するプロパティ","answerHtml":"<p><code>window.innerWidth</code></p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「ウィンドウ、ドット、インナーウィズ」</p>\\n","referenceHtml":""},{"id":"JS-013","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"<code>classList</code> で指定したクラスの有無を調べるには？","answerHtml":"<p><code>contains()</code></p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「コンテインズ、カッコ開き、カッコ閉じ」</p>\\n","referenceHtml":""},{"id":"JS-014","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"要素の属性値を設定するメソッドは？","answerHtml":"<p><code>setAttribute()</code></p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「セットアトリビュート、カッコ開き、カッコ閉じ」</p>\\n","referenceHtml":""},{"id":"JS-015","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"ページが縦にどれだけスクロールされたかを取得するには？","answerHtml":"<p><code>window.scrollY</code></p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「ウィンドウ、ドット、スクロールワイ」</p>\\n","referenceHtml":""},{"id":"JS-016","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"取り消し可能なイベントの既定動作を止めるには？","answerHtml":"<p><code>event.preventDefault()</code></p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「イベント、ドット、プリベントデフォルト、カッコ開き、カッコ閉じ」</p>\\n","referenceHtml":""},{"id":"JS-017","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"実行中のイベントリスナーを登録した要素を取得するには？","answerHtml":"<p><code>event.currentTarget</code></p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「イベント、ドット、カレントターゲット」</p>\\n","referenceHtml":""},{"id":"JS-018","level":3,"dependsOn":["JS-001","JS-004","JS-005"],"purposes":["Web制作"],"questionHtml":"<code>.button</code> をクリックするたびに、<code>.menu</code> の <code>active</code> クラスを切り替えるには？","answerHtml":"<pre><code class=\\"language-js\\">document.querySelector(&quot;.button&quot;)\\n  .addEventListener(&quot;click&quot;, function () {\\n    document.querySelector(&quot;.menu&quot;)\\n      .classList.toggle(&quot;active&quot;);\\n  });\\n</code></pre>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<ul class=\\"phonetic-reading\\">\\n<li>「ドキュメント、ドット、クエリセレクター、カッコ開き、ダブルクォート、ドット、ボタン、ダブルクォート、カッコ閉じ」</li>\\n<li>「ドット、アドイベントリスナー、カッコ開き、ダブルクォート、クリック、ダブルクォート、カンマ、ファンクション、カッコ開き、カッコ閉じ、波カッコ開き」</li>\\n<li>「ドキュメント、ドット、クエリセレクター、カッコ開き、ダブルクォート、ドット、メニュー、ダブルクォート、カッコ閉じ」</li>\\n<li>「ドット、クラスリスト、ドット、トグル、カッコ開き、ダブルクォート、アクティブ、ダブルクォート、カッコ閉じ、セミコロン」</li>\\n<li>「波カッコ閉じ、カッコ閉じ、セミコロン」</li>\\n</ul>\\n<p><img src=\\"/07_%E7%94%BB%E5%83%8F/02_img/%E6%9A%97%E8%A8%98/09_09_04_JS-018_%E3%82%AF%E3%83%AA%E3%83%83%E3%82%AF%E3%81%AB%E3%82%88%E3%82%8B%E3%83%A1%E3%83%8B%E3%83%A5%E3%83%BC%E5%88%87%E3%82%8A%E6%9B%BF%E3%81%88_01.svg\\" alt=\\"クリックによるメニューの切り替え\\"></p>\\n<p><code>.button</code> と <code>.menu</code> を取得できる状態で実行する。開閉の見た目は <code>active</code> クラスに対応するCSSで設定する。</p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<ul class=\\"phonetic-reading\\">\\n<li>「ドット、ボタン」</li>\\n<li>「ドット、メニュー」</li>\\n<li>「アクティブ」</li>\\n</ul>\\n","referenceHtml":""},{"id":"JS-019","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"あとで別の値を代入しない変数を宣言するには？","answerHtml":"<p><code>const price = 100;</code>。<code>const</code> は変数への再代入を禁止する。配列やオブジェクト自体の変更は可能。</p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<ul class=\\"phonetic-reading\\">\\n<li>「コンスト、プライス、イコール、ヒャク、セミコロン」</li>\\n<li>「コンスト」</li>\\n</ul>\\n","referenceHtml":""},{"id":"JS-020","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"あとで別の値を代入する変数を宣言するには？","answerHtml":"<p><code>let count = 0;</code> のように <code>let</code> を使う。</p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<ul class=\\"phonetic-reading\\">\\n<li>「レット、カウント、イコール、ゼロ、セミコロン」</li>\\n<li>「レット」</li>\\n</ul>\\n","referenceHtml":""},{"id":"JS-021","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"文字列の中へ変数 <code>count</code> の値を埋め込むには？","answerHtml":"<p>テンプレートリテラル。例 <code>\`件数：\${count}\`</code>。</p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「バッククォート、ケンスウ、コロン、ドル、波カッコ開き、カウント、波カッコ閉じ、バッククォート」</p>\\n","referenceHtml":""},{"id":"JS-022","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"オブジェクト <code>item</code> の <code>name</code> プロパティにドットでアクセスするには？","answerHtml":"<p><code>item.name</code></p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「アイテム、ドット、ネーム」</p>\\n","referenceHtml":""},{"id":"JS-023","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"型変換せず、2つの値が等しいか比較する演算子は？","answerHtml":"<p><code>===</code>。例 <code>1 === &quot;1&quot;</code> は <code>false</code>。</p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<ul class=\\"phonetic-reading\\">\\n<li>「イコール、イコール、イコール」</li>\\n<li>「イチ、イコール、イコール、イコール、ダブルクォート、イチ、ダブルクォート」</li>\\n<li>「フォルス」</li>\\n</ul>\\n","referenceHtml":""},{"id":"JS-024","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"条件を満たすときだけ処理を実行する基本構文は？","answerHtml":"<pre><code class=\\"language-js\\">if (count &gt; 0) {\\n  show();\\n}\\n</code></pre>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<ul class=\\"phonetic-reading\\">\\n<li>「イフ、カッコ開き、カウント、大なり、ゼロ、カッコ閉じ、波カッコ開き」</li>\\n<li>「ショウ、カッコ開き、カッコ閉じ、セミコロン」</li>\\n<li>「波カッコ閉じ」</li>\\n</ul>\\n","referenceHtml":""},{"id":"JS-025","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"<code>if</code> で2つの条件が両方成立したか確認する演算子は？","answerHtml":"<p>論理ANDの <code>&amp;&amp;</code>。例 <code>if (ready &amp;&amp; visible) { … }</code>。</p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<ul class=\\"phonetic-reading\\">\\n<li>「アンド、アンド」</li>\\n<li>「イフ、カッコ開き、レディ、アンド、アンド、ビジブル、カッコ閉じ、波カッコ開き、三点リーダー、波カッコ閉じ」</li>\\n</ul>\\n","referenceHtml":""},{"id":"JS-026","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"引数 <code>name</code> を受け取る名前付き関数 <code>show</code> を宣言するには？","answerHtml":"<p><code>function show(name) { … }</code></p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「ファンクション、ショウ、カッコ開き、ネーム、カッコ閉じ、波カッコ開き、三点リーダー、波カッコ閉じ」</p>\\n","referenceHtml":""},{"id":"JS-027","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"関数の処理をそこで終え、値を呼び出し元に返すには？","answerHtml":"<p><code>return 値;</code></p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「リターン、アタイ、セミコロン」</p>\\n","referenceHtml":""},{"id":"JS-029","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"配列 <code>items</code> の長さを取得するには？","answerHtml":"<p><code>items.length</code></p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「アイテムズ、ドット、レングス」</p>\\n","referenceHtml":""},{"id":"JS-030","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"配列 <code>items</code> の先頭の値を取り出す添字は？","answerHtml":"<p><code>items[0]</code>。添字は0から始まる。</p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「アイテムズ、角カッコ開き、ゼロ、角カッコ閉じ」</p>\\n","referenceHtml":""},{"id":"JS-031","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"配列の各要素について表示などの処理を行うメソッドは？","answerHtml":"<p><code>.forEach()</code>。各要素を引数にコールバックを実行する。</p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「ドット、フォーイーチ、カッコ開き、カッコ閉じ」</p>\\n","referenceHtml":""},{"id":"JS-032","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"配列の各要素を変換した結果から、新しい配列を作るメソッドは？","answerHtml":"<p><code>.map()</code>。コールバックが各要素の変換結果を返す。</p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「ドット、マップ、カッコ開き、カッコ閉じ」</p>\\n","referenceHtml":""},{"id":"JS-033","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"配列から条件に合う要素だけを取り出し、新しい配列を作るメソッドは？","answerHtml":"<p><code>.filter()</code>。コールバックが真と判定した要素を残す。</p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「ドット、フィルター、カッコ開き、カッコ閉じ」</p>\\n","referenceHtml":""},{"id":"JS-035","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"取得済みのテキスト入力欄 <code>input</code> の現在の値を読むには？","answerHtml":"<p><code>input.value</code>。得られる値は文字列。</p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「インプット、ドット、バリュー」</p>\\n","referenceHtml":""},{"id":"JS-036","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"数値の文字列 <code>&quot;12&quot;</code> を数値 <code>12</code> に変換するには？","answerHtml":"<p><code>Number(&quot;12&quot;)</code>。空文字や空白だけの文字列では <code>0</code> になる。</p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<ul class=\\"phonetic-reading\\">\\n<li>「ナンバー、カッコ開き、ダブルクォート、ジュウニ、ダブルクォート、カッコ閉じ」</li>\\n<li>「ゼロ」</li>\\n</ul>\\n","referenceHtml":""},{"id":"JS-037","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"文字列の先頭と末尾の空白を取り除くメソッドは？","answerHtml":"<p><code>.trim()</code></p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「ドット、トリム、カッコ開き、カッコ閉じ」</p>\\n","referenceHtml":""},{"id":"JS-038","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"ユーザーがテキスト入力欄の値を編集するたびに発生するイベントは？","answerHtml":"<p><code>input</code></p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「インプット」</p>\\n","referenceHtml":""},{"id":"JS-039","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"フォームの送信時の処理を登録するとき、フォーム要素に対して使うイベント名は？","answerHtml":"<p><code>submit</code></p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「サブミット」</p>\\n","referenceHtml":""},{"id":"JS-041","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"取得済みの要素 <code>message</code> の中身をプレーンテキストに置き換えるには？","answerHtml":"<p><code>message.textContent = &quot;保存しました&quot;;</code></p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「メッセージ、ドット、テキストコンテント、イコール、ダブルクォート、保存しました、ダブルクォート、セミコロン」</p>\\n","referenceHtml":""},{"id":"JS-028","level":2,"dependsOn":["JS-026","JS-027"],"purposes":["Web制作"],"questionHtml":"受け取った文字列 <code>name</code> に「さん」を付けて返す名前付き関数 <code>format</code> を書くには？","answerHtml":"<pre><code class=\\"language-js\\">function format(name) {\\n  return name + &quot;さん&quot;;\\n}\\n</code></pre>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<ul class=\\"phonetic-reading\\">\\n<li>「ファンクション、フォーマット、カッコ開き、ネーム、カッコ閉じ、波カッコ開き」</li>\\n<li>「リターン、ネーム、プラス、ダブルクォート、サン、ダブルクォート、セミコロン」</li>\\n<li>「波カッコ閉じ」</li>\\n</ul>\\n","referenceHtml":""},{"id":"JS-034","level":2,"dependsOn":["JS-022","JS-026","JS-027","JS-032"],"purposes":["Web制作"],"questionHtml":"<code>items</code> の各オブジェクトから <code>name</code> を取り出し、名前だけの配列を作るには？","answerHtml":"<pre><code class=\\"language-js\\">const names = items.map(function (item) {\\n  return item.name;\\n});\\n</code></pre>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<ul class=\\"phonetic-reading\\">\\n<li>「コンスト、ネームズ、イコール、アイテムズ、ドット、マップ、カッコ開き、ファンクション、カッコ開き、アイテム、カッコ閉じ、波カッコ開き」</li>\\n<li>「リターン、アイテム、ドット、ネーム、セミコロン」</li>\\n<li>「波カッコ閉じ、カッコ閉じ、セミコロン」</li>\\n</ul>\\n","referenceHtml":""},{"id":"JS-040","level":2,"dependsOn":["JS-017"],"purposes":["Web制作"],"questionHtml":"ボタンに登録したクリックリスナーで、内側の <code>span</code> をクリックした。<code>event.target</code> と <code>event.currentTarget</code> はそれぞれ何を指す？","answerHtml":"<p><code>target</code> はクリック対象の <code>span</code>。<code>currentTarget</code> はリスナーを登録したボタン。</p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<ul class=\\"phonetic-reading\\">\\n<li>「ターゲット」</li>\\n<li>「スパン」</li>\\n<li>「カレントターゲット」</li>\\n</ul>\\n","referenceHtml":""},{"id":"JS-042","level":2,"dependsOn":["JS-010","JS-017","JS-035","JS-038","JS-041"],"purposes":["Web制作"],"questionHtml":"取得済みの入力欄 <code>input</code> の入力内容を、編集するたびに要素 <code>preview</code> へ表示するには？","answerHtml":"<pre><code class=\\"language-js\\">input.addEventListener(&quot;input&quot;, function (event) {\\n  preview.textContent = event.currentTarget.value;\\n});\\n</code></pre>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<ul class=\\"phonetic-reading\\">\\n<li>「インプット、ドット、アドイベントリスナー、カッコ開き、ダブルクォート、インプット、ダブルクォート、カンマ、ファンクション、カッコ開き、イベント、カッコ閉じ、波カッコ開き」</li>\\n<li>「プレビュー、ドット、テキストコンテント、イコール、イベント、ドット、カレントターゲット、ドット、バリュー、セミコロン」</li>\\n<li>「波カッコ閉じ、カッコ閉じ、セミコロン」</li>\\n</ul>\\n","referenceHtml":""},{"id":"JS-043","level":2,"dependsOn":["JS-010","JS-016","JS-023","JS-024","JS-035","JS-037","JS-039"],"purposes":["Web制作"],"questionHtml":"取得済みの <code>form</code> とテキスト入力欄 <code>input</code> がある。送信時に入力が空、または空白だけなら送信を止めるには？","answerHtml":"<pre><code class=\\"language-js\\">form.addEventListener(&quot;submit&quot;, function (event) {\\n  if (input.value.trim() === &quot;&quot;) {\\n    event.preventDefault();\\n  }\\n});\\n</code></pre>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<ul class=\\"phonetic-reading\\">\\n<li>「フォーム、ドット、アドイベントリスナー、カッコ開き、ダブルクォート、サブミット、ダブルクォート、カンマ、ファンクション、カッコ開き、イベント、カッコ閉じ、波カッコ開き」</li>\\n<li>「イフ、カッコ開き、インプット、ドット、バリュー、ドット、トリム、カッコ開き、カッコ閉じ、イコール、イコール、イコール、ダブルクォート、ダブルクォート、カッコ閉じ、波カッコ開き」</li>\\n<li>「イベント、ドット、プリベントデフォルト、カッコ開き、カッコ閉じ、セミコロン」</li>\\n<li>「波カッコ閉じ」</li>\\n<li>「波カッコ閉じ、カッコ閉じ、セミコロン」</li>\\n</ul>\\n","referenceHtml":""}]},{"path":"09_暗記/05_jQuery.md","title":"jQuery単語帳","purposes":["Web制作"],"technology":"jQuery","cards":[{"id":"JQ-001","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"セレクタに一致する要素をjQueryオブジェクトとして取得する","answerHtml":"<p><code>$(&quot;セレクタ&quot;)</code></p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「ドル、カッコ開き、ダブルクォート、セレクタ、ダブルクォート、カッコ閉じ」</p>\\n","referenceHtml":""},{"id":"JQ-002","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"取得済みのDOM要素や <code>window</code> をjQueryで扱うには？","answerHtml":"<p><code>$(element)</code>、<code>$(window)</code></p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<ul class=\\"phonetic-reading\\">\\n<li>「ドル、カッコ開き、エレメント、カッコ閉じ」</li>\\n<li>「ドル、カッコ開き、ウィンドウ、カッコ閉じ」</li>\\n</ul>\\n","referenceHtml":""},{"id":"JQ-003","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"クラスを追加する","answerHtml":"<p><code>.addClass()</code></p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「ドット、アドクラス、カッコ開き、カッコ閉じ」</p>\\n","referenceHtml":""},{"id":"JQ-004","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"クラスを削除する","answerHtml":"<p><code>.removeClass()</code></p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「ドット、リムーブクラス、カッコ開き、カッコ閉じ」</p>\\n","referenceHtml":""},{"id":"JQ-005","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"クラスの有無を切り替える","answerHtml":"<p><code>.toggleClass()</code></p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「ドット、トグルクラス、カッコ開き、カッコ閉じ」</p>\\n","referenceHtml":""},{"id":"JQ-006","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"クラスの有無を確認する","answerHtml":"<p><code>.hasClass()</code></p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「ドット、ハズクラス、カッコ開き、カッコ閉じ」</p>\\n","referenceHtml":""},{"id":"JQ-007","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"イベント処理を登録する","answerHtml":"<p><code>.on()</code></p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「ドット、オン、カッコ開き、カッコ閉じ」</p>\\n","referenceHtml":""},{"id":"JQ-008","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"属性値を取得する","answerHtml":"<p><code>.attr(&quot;属性名&quot;)</code></p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「ドット、アトリ、カッコ開き、ダブルクォート、ゾクセイメイ、ダブルクォート、カッコ閉じ」</p>\\n","referenceHtml":""},{"id":"JQ-009","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"属性値を設定する","answerHtml":"<p><code>.attr(&quot;属性名&quot;, &quot;値&quot;)</code></p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「ドット、アトリ、カッコ開き、ダブルクォート、ゾクセイメイ、ダブルクォート、カンマ、ダブルクォート、アタイ、ダブルクォート、カッコ閉じ」</p>\\n","referenceHtml":""},{"id":"JQ-010","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"縦スクロール量を取得する","answerHtml":"<p><code>.scrollTop()</code></p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「ドット、スクロールトップ、カッコ開き、カッコ閉じ」</p>\\n","referenceHtml":""},{"id":"JQ-011","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"最初に一致した要素の文書基準の座標を取得するには？","answerHtml":"<p><code>.offset()</code> は <code>top</code> と <code>left</code> を持つオブジェクトを返す。</p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<ul class=\\"phonetic-reading\\">\\n<li>「ドット、オフセット、カッコ開き、カッコ閉じ」</li>\\n<li>「トップ」</li>\\n<li>「レフト」</li>\\n</ul>\\n","referenceHtml":""},{"id":"JQ-012","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"数値の変化をアニメーションさせる","answerHtml":"<p><code>.animate()</code></p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「ドット、アニメイト、カッコ開き、カッコ閉じ」</p>\\n","referenceHtml":""},{"id":"JQ-013","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"子孫要素からセレクタに一致する要素を探す","answerHtml":"<p><code>.find()</code></p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「ドット、ファインド、カッコ開き、カッコ閉じ」</p>\\n","referenceHtml":""},{"id":"JQ-014","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"現在の要素を含め、最も近い一致する祖先を探す","answerHtml":"<p><code>.closest()</code></p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「ドット、クローゼスト、カッコ開き、カッコ閉じ」</p>\\n","referenceHtml":""},{"id":"JQ-015","level":2,"dependsOn":["JQ-001","JQ-005"],"purposes":["Web制作"],"questionHtml":"<code>.menu</code> のクラスを切り替える","answerHtml":"<p><code>$(&quot;.menu&quot;).toggleClass(&quot;active&quot;);</code></p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「ドル、カッコ開き、ダブルクォート、ドット、メニュー、ダブルクォート、カッコ閉じ、ドット、トグルクラス、カッコ開き、ダブルクォート、アクティブ、ダブルクォート、カッコ閉じ、セミコロン」</p>\\n","referenceHtml":""},{"id":"JQ-016","level":2,"dependsOn":["JQ-001","JQ-007"],"purposes":["Web制作"],"questionHtml":"<code>.button</code> にクリック時の処理を登録する","answerHtml":"<p><code>$(&quot;.button&quot;).on(&quot;click&quot;, handler);</code></p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「ドル、カッコ開き、ダブルクォート、ドット、ボタン、ダブルクォート、カッコ閉じ、ドット、オン、カッコ開き、ダブルクォート、クリック、ダブルクォート、カンマ、ハンドラー、カッコ閉じ、セミコロン」</p>\\n","referenceHtml":""},{"id":"JQ-017","level":2,"dependsOn":["JQ-002","JQ-010"],"purposes":["Web制作"],"questionHtml":"ページの縦スクロール量を取得する","answerHtml":"<p><code>$(window).scrollTop()</code></p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「ドル、カッコ開き、ウィンドウ、カッコ閉じ、ドット、スクロールトップ、カッコ開き、カッコ閉じ」</p>\\n","referenceHtml":""},{"id":"JQ-018","level":2,"dependsOn":["JQ-001","JQ-011"],"purposes":["Web制作"],"questionHtml":"<code>.section</code> の文書上の縦位置を取得する","answerHtml":"<p><code>$(&quot;.section&quot;).offset().top</code></p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「ドル、カッコ開き、ダブルクォート、ドット、セクション、ダブルクォート、カッコ閉じ、ドット、オフセット、カッコ開き、カッコ閉じ、ドット、トップ」</p>\\n","referenceHtml":""},{"id":"JQ-019","level":2,"dependsOn":["JQ-001","JQ-010","JQ-012"],"purposes":["Web制作"],"questionHtml":"ページの縦スクロール位置を <code>position</code> まで500msで動かすには？","answerHtml":"<p><code>$('html, body').animate({ scrollTop: position }, 500)</code></p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「ドル、カッコ開き、クォート、エイチティーエムエル、カンマ、ボディ、クォート、カッコ閉じ、ドット、アニメイト、カッコ開き、波カッコ開き、スクロールトップ、コロン、ポジション、波カッコ閉じ、カンマ、ゴヒャク、カッコ閉じ」</p>\\n<p>ページ先頭へ移動するときは <code>position</code> に <code>0</code> を使う。</p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<ul class=\\"phonetic-reading\\">\\n<li>「ポジション」</li>\\n<li>「ゼロ」</li>\\n</ul>\\n","referenceHtml":""},{"id":"JQ-020","level":3,"dependsOn":["JQ-015","JQ-016"],"purposes":["Web制作"],"questionHtml":"<code>.button</code> をクリックするたびに、<code>.menu</code> の <code>active</code> クラスを切り替えるには？","answerHtml":"<pre><code class=\\"language-js\\">$(&quot;.button&quot;).on(&quot;click&quot;, function () {\\n  $(&quot;.menu&quot;).toggleClass(&quot;active&quot;);\\n});\\n</code></pre>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<ul class=\\"phonetic-reading\\">\\n<li>「ドル、カッコ開き、ダブルクォート、ドット、ボタン、ダブルクォート、カッコ閉じ、ドット、オン、カッコ開き、ダブルクォート、クリック、ダブルクォート、カンマ、ファンクション、カッコ開き、カッコ閉じ、波カッコ開き」</li>\\n<li>「ドル、カッコ開き、ダブルクォート、ドット、メニュー、ダブルクォート、カッコ閉じ、ドット、トグルクラス、カッコ開き、ダブルクォート、アクティブ、ダブルクォート、カッコ閉じ、セミコロン」</li>\\n<li>「波カッコ閉じ、カッコ閉じ、セミコロン」</li>\\n</ul>\\n<p><img src=\\"/07_%E7%94%BB%E5%83%8F/02_img/%E6%9A%97%E8%A8%98/09_09_04_JS-018_%E3%82%AF%E3%83%AA%E3%83%83%E3%82%AF%E3%81%AB%E3%82%88%E3%82%8B%E3%83%A1%E3%83%8B%E3%83%A5%E3%83%BC%E5%88%87%E3%82%8A%E6%9B%BF%E3%81%88_01.svg\\" alt=\\"クリックによるメニューの切り替え\\"></p>\\n<p>開閉の見た目は <code>active</code> クラスに対応するCSSで設定する。</p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「アクティブ」</p>\\n","referenceHtml":""},{"id":"JQ-021","level":3,"dependsOn":["JQ-018","JQ-019"],"purposes":["Web制作"],"questionHtml":"<code>.section</code> の上端まで滑らかにスクロールするには？","answerHtml":"<pre><code class=\\"language-js\\">const position = $('.section').offset().top;\\n\\n$('html, body').animate({ scrollTop: position }, 500);\\n</code></pre>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<ul class=\\"phonetic-reading\\">\\n<li>「コンスト、ポジション、イコール、ドル、カッコ開き、クォート、ドット、セクション、クォート、カッコ閉じ、ドット、オフセット、カッコ開き、カッコ閉じ、ドット、トップ、セミコロン」</li>\\n<li>「ドル、カッコ開き、クォート、エイチティーエムエル、カンマ、ボディ、クォート、カッコ閉じ、ドット、アニメイト、カッコ開き、波カッコ開き、スクロールトップ、コロン、ポジション、波カッコ閉じ、カンマ、ゴヒャク、カッコ閉じ、セミコロン」</li>\\n</ul>\\n<p><code>.offset().top</code> で求めた文書基準の縦座標を、<code>scrollTop</code> の目標値に渡す。</p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<ul class=\\"phonetic-reading\\">\\n<li>「ドット、オフセット、カッコ開き、カッコ閉じ、ドット、トップ」</li>\\n<li>「スクロールトップ」</li>\\n</ul>\\n<p><img src=\\"/07_%E7%94%BB%E5%83%8F/02_img/%E6%9A%97%E8%A8%98/09_09_05_JQ-021_%E6%8C%87%E5%AE%9A%E3%82%BB%E3%82%AF%E3%82%B7%E3%83%A7%E3%83%B3%E3%81%B8%E3%81%AE%E3%82%B9%E3%82%AF%E3%83%AD%E3%83%BC%E3%83%AB_01.svg\\" alt=\\"文書の先頭からセクションの上端までの距離\\"></p>\\n<p><code>.section</code> は文書内に表示用のボックスを持ち、その上端までページをスクロールできることを前提とする。</p>\\n<p class=\\"phonetic-reading\\"><strong>音読</strong></p>\\n<p class=\\"phonetic-reading\\">「ドット、セクション」</p>\\n","referenceHtml":""}]},{"path":"09_暗記/07_Git・GitHub.md","title":"Git・GitHub単語帳","purposes":["Web制作"],"technology":"Git・GitHub","cards":[{"id":"GIT-001","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"現在のブランチ、未追跡のファイル、変更のステージ状況を確認するコマンドは？","answerHtml":"<p><code>git status</code></p>\\n","referenceHtml":""},{"id":"GIT-002","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"追跡中ファイルの、まだステージしていない差分を見るには？","answerHtml":"<p><code>git diff</code></p>\\n","referenceHtml":""},{"id":"GIT-004","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"<code>index.html</code> の現在の内容を次のコミットの対象としてステージするには？","answerHtml":"<p><code>git add index.html</code></p>\\n","referenceHtml":""},{"id":"GIT-005","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"ステージ済みの内容を、メッセージを付けてローカルで記録するには？","answerHtml":"<p><code>git commit -m &quot;見出しを更新&quot;</code></p>\\n","referenceHtml":""},{"id":"GIT-006","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"コミット履歴を1件1行で表示するには？","answerHtml":"<p><code>git log --oneline</code></p>\\n","referenceHtml":""},{"id":"GIT-007","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"既存のリポジトリを自分のPCに複製するには？","answerHtml":"<p><code>git clone &lt;リポジトリのURL&gt;</code></p>\\n","referenceHtml":""},{"id":"GIT-008","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"現在の位置から <code>feature/header</code> ブランチを作り、そのブランチに切り替えるには？","answerHtml":"<p><code>git switch -c feature/header</code></p>\\n","referenceHtml":""},{"id":"GIT-009","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"既存のローカルブランチ <code>main</code> に切り替えるには？","answerHtml":"<p><code>git switch main</code></p>\\n","referenceHtml":""},{"id":"GIT-010","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"リモート <code>origin</code> の更新を取得し、現在の作業ブランチへの取り込みは後で行うには？","answerHtml":"<p><code>git fetch origin</code></p>\\n","referenceHtml":""},{"id":"GIT-012","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"ローカルの <code>feature/header</code> を <code>origin</code> に初めて送り、追跡先を設定するには？","answerHtml":"<p><code>git push -u origin feature/header</code></p>\\n","referenceHtml":""},{"id":"GIT-003","level":2,"dependsOn":["GIT-002"],"purposes":["Web制作"],"questionHtml":"次のコミットに入るようステージした差分を見るには？","answerHtml":"<p><code>git diff --staged</code></p>\\n","referenceHtml":""},{"id":"GIT-011","level":2,"dependsOn":["GIT-010"],"purposes":["Web制作"],"questionHtml":"追跡先が設定済みのブランチで、そのリモートの更新を取得し、現在のブランチへ取り込むには？","answerHtml":"<p><code>git pull</code>。取得後の取り込み方法は設定やオプションに従う。</p>\\n","referenceHtml":""},{"id":"GIT-013","level":2,"dependsOn":["GIT-008","GIT-012"],"purposes":["Web制作"],"questionHtml":"GitHubに送った作業ブランチの変更について、<code>main</code> に取り込む前にレビューを依頼するには？","answerHtml":"<p>プルリクエストを開く。<code>base</code> に取り込み先の <code>main</code>、<code>compare</code> に作業ブランチを指定する。</p>\\n","referenceHtml":""}]},{"path":"09_暗記/08_DevTools.md","title":"DevTools単語帳","purposes":["Web制作"],"technology":"DevTools","cards":[{"id":"DEV-001","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"Chromeで画面上のパーツを選び、対応するDOM要素を表示するには？","answerHtml":"<p>対象を右クリックして「検証」を選び、<code>Elements</code> で確認する。</p>\\n","referenceHtml":""},{"id":"DEV-005","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"Chrome DevToolsでビューポートを幅390pxなどに変え、レイアウトの崩れを確認する機能は？","answerHtml":"<p>デバイスツールバー（<code>Device Toolbar</code>）を開き、<code>Responsive</code> で幅を設定する。</p>\\n","referenceHtml":""},{"id":"DEV-006","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"JavaScriptエラーのメッセージと、発生したファイル・行番号を確認するパネルは？","answerHtml":"<p><code>Console</code>。エラーの右側などにあるファイル名と行番号へのリンクを開く。</p>\\n","referenceHtml":""},{"id":"DEV-007","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"読み込んだCSSファイルの実際のリクエストURLとHTTPステータスを確認するには？","answerHtml":"<p><code>Network</code> でページを再読み込みし、要求を選択して <code>Headers → General</code> の <code>Request URL</code> と <code>Status Code</code> を見る。</p>\\n","referenceHtml":""},{"id":"DEV-002","level":2,"dependsOn":["DEV-001"],"purposes":["Web制作"],"questionHtml":"選んだ要素に自分のCSSルールが一致しているか、宣言が上書きされているかをどこで確認する？","answerHtml":"<p><code>Elements → Styles</code>。一致したルールが並び、上書きされた宣言には取り消し線が付く。</p>\\n","referenceHtml":""},{"id":"DEV-003","level":2,"dependsOn":["DEV-001"],"purposes":["Web制作"],"questionHtml":"選んだ要素の <code>font-size</code> など、ブラウザが解決したプロパティの値を確認する欄は？","answerHtml":"<p><code>Elements → Computed</code>。調べたいプロパティ名で絞り込む。</p>\\n","referenceHtml":""},{"id":"DEV-004","level":3,"dependsOn":["DEV-003","CSS-019","CSS-020"],"purposes":["Web制作"],"questionHtml":"選んだ要素の内容領域のサイズと、<code>padding</code> や <code>margin</code> の内訳を図で確認するには？","answerHtml":"<p><code>Elements → Computed</code> のボックスモデル図。</p>\\n","referenceHtml":""},{"id":"DEV-008","level":3,"dependsOn":["DEV-007","WEB-003","WEB-007"],"purposes":["Web制作"],"questionHtml":"公開ページの画像が404になった。HTMLに書いたパスが原因かをどう切り分ける？","answerHtml":"<p><code>Network</code> の <code>Request URL</code> と、画像の公開URLを比較する。フォルダ、ファイル名、大文字と小文字の違いを確認する。</p>\\n","referenceHtml":""}]},{"path":"09_暗記/09_Webの仕組み・公開.md","title":"Webの仕組み・公開単語帳","purposes":["Web制作"],"technology":"Webの仕組み・公開","cards":[{"id":"WEB-001","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"<code>https://example.com/works/?tag=web#top</code> のスキーム・ホスト・パス・クエリー・フラグメントは？","answerHtml":"<p>順に <code>https</code>、<code>example.com</code>、<code>/works/</code>、<code>tag=web</code>、<code>top</code>。</p>\\n","referenceHtml":""},{"id":"WEB-004","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"<code>example.com</code> のようなドメイン名から、接続先のIPアドレスなどを調べる仕組みは？","answerHtml":"<p>DNS。</p>\\n","referenceHtml":""},{"id":"WEB-005","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"HTTPで、ブラウザからサーバーへ送るメッセージとサーバーから返ってくるメッセージを何と呼ぶ？","answerHtml":"<p>ブラウザからはリクエスト、サーバーからはレスポンス。</p>\\n","referenceHtml":""},{"id":"WEB-006","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"HTTPステータスの <code>200 OK</code> は何を示す？","answerHtml":"<p>リクエストが成功したこと。</p>\\n","referenceHtml":""},{"id":"WEB-007","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"HTTPステータスの <code>404 Not Found</code> は何を示す？","answerHtml":"<p>要求されたリソースが見つからないという応答。</p>\\n","referenceHtml":""},{"id":"WEB-008","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"GitHub Pagesの公開元がブランチかGitHub Actionsかを確認する場所は？","answerHtml":"<p>リポジトリの <code>Settings → Pages → Build and deployment</code>。</p>\\n","referenceHtml":""},{"id":"WEB-009","level":1,"dependsOn":[],"purposes":["Web制作"],"questionHtml":"<code>https://</code> でアクセスするとき、HTTP通信を暗号化する仕組みは？","answerHtml":"<p>TLS。</p>\\n","referenceHtml":""},{"id":"WEB-002","level":2,"dependsOn":["WEB-001"],"purposes":["Web制作"],"questionHtml":"<code>https://example.com/works/index.html</code> のHTML内で <code>img/photo.jpg</code> を指定した。<code>&lt;base&gt;</code> がない場合のURLは？","answerHtml":"<p><code>https://example.com/works/img/photo.jpg</code>。文書URLが指すディレクトリを起点にする。</p>\\n","referenceHtml":""},{"id":"WEB-003","level":2,"dependsOn":["WEB-001"],"purposes":["Web制作"],"questionHtml":"<code>https://example.com/site/index.html</code> で <code>/img/photo.jpg</code> を指定した。<code>&lt;base&gt;</code> がない場合のURLは？","answerHtml":"<p><code>https://example.com/img/photo.jpg</code>。先頭の <code>/</code> は同じオリジンのルートから指定する。</p>\\n","referenceHtml":""},{"id":"WEB-010","level":2,"dependsOn":["WEB-008"],"purposes":["Web制作"],"questionHtml":"GitHub Pagesの公開元を <code>main</code> ブランチの <code>/docs</code> に設定した静的HTMLサイトで、トップページの <code>index.html</code> を置く場所は？","answerHtml":"<p><code>main</code> の <code>docs/index.html</code>。公開元として指定したディレクトリの直下に置く。</p>\\n","referenceHtml":""}]},{"path":"09_暗記/資格試験/01_ITパスポート.md","title":"ITパスポート単語帳","purposes":["資格試験"],"technology":"ITパスポート","cards":[{"id":"ITP-001","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"計画・実行・評価・改善を繰り返すサイクルは？","answerHtml":"<p><strong>英語表記</strong>：PDCA = Plan / Do / Check / Act</p>\\n<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-001\\" class=\\"vp-raw\\">PDCA</a>。Plan → Do → Check → Act の順。</p>\\n","referenceHtml":""},{"id":"ITP-002","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"担当者が所属部門とプロジェクトの両方の指揮系統に入る組織形態は？","answerHtml":"<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-002\\" class=\\"vp-raw\\">マトリックス組織</a>。</p>\\n","referenceHtml":""},{"id":"ITP-003","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"苦情を種類別に件数の多い順で並べ、上位の原因が全体の何％を占めるか見たい。何を使う？","answerHtml":"<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-003\\" class=\\"vp-raw\\">パレート図</a>。件数の棒グラフと累積比率の折れ線を使う。</p>\\n<p><img src=\\"/07_%E7%94%BB%E5%83%8F/02_img/%E6%9A%97%E8%A8%98/IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/09_09_01_ITP-003_%E3%83%91%E3%83%AC%E3%83%BC%E3%83%88%E5%9B%B3.svg\\" alt=\\"苦情件数の棒を多い順に並べ、累積比率を折れ線で示す。配送40件と商品30件の合計は100件のうち70％。\\"></p>\\n","referenceHtml":""},{"id":"ITP-004","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"広告費と売上の関係を、月ごとの2つの値を点として描いて調べる図は？","answerHtml":"<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-004\\" class=\\"vp-raw\\">散布図</a>。</p>\\n","referenceHtml":""},{"id":"ITP-005","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"販売数に応じて総額が変化する費用と、一定の範囲で販売数が変わっても総額がほぼ一定の費用を何と呼ぶ？","answerHtml":"<p>前者は<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-005\\" class=\\"vp-raw\\">変動費</a>、後者は<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-005\\" class=\\"vp-raw\\">固定費</a>。</p>\\n","referenceHtml":""},{"id":"ITP-006","level":2,"dependsOn":["ITP-005"],"purposes":["資格試験"],"questionHtml":"商品が1個1,200円で売れ、1個につき変動費が700円かかる。1個売るごとに固定費の回収と利益に回せる額は？","answerHtml":"<p>500円。販売単価から1個当たりの変動費を引いた額が、1個当たりの<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-006\\" class=\\"vp-raw\\">限界利益</a>。</p>\\n","referenceHtml":""},{"id":"ITP-007","level":3,"dependsOn":["ITP-005","ITP-006"],"purposes":["資格試験"],"questionHtml":"単価1,200円、1個当たりの変動費700円、月の固定費12万円。月の利益が0円になる販売数は？","answerHtml":"<p>240個。<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-007\\" class=\\"vp-raw\\">損益分岐点</a>の販売数は、固定費 ÷ 1個当たりの限界利益。120,000 ÷ (1,200 − 700) = 240。</p>\\n<p><img src=\\"/07_%E7%94%BB%E5%83%8F/02_img/%E6%9A%97%E8%A8%98/IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/09_09_01_ITP-007_%E6%90%8D%E7%9B%8A%E5%88%86%E5%B2%90%E7%82%B9.svg\\" alt=\\"売上は1個1,200円、総費用は固定費12万円に1個700円を加えた額。240個で両方が28.8万円になる。\\"></p>\\n","referenceHtml":""},{"id":"ITP-008","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"期末時点の資産・負債・純資産を確認する財務諸表は？","answerHtml":"<p><strong>英語表記</strong>：B/S = Balance Sheet</p>\\n<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-008\\" class=\\"vp-raw\\">貸借対照表</a>（B/S）。</p>\\n","referenceHtml":""},{"id":"ITP-009","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"1年間の収益・費用・利益を確認する財務諸表は？","answerHtml":"<p><strong>英語表記</strong>：P/L = Profit and Loss Statement</p>\\n<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-009\\" class=\\"vp-raw\\">損益計算書</a>（P/L）。</p>\\n","referenceHtml":""},{"id":"ITP-010","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"自分で書いた記事や描いたイラストなど、創作的な表現を保護する権利は？","answerHtml":"<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-010\\" class=\\"vp-raw\\">著作権</a>。創作した時点で発生する。</p>\\n","referenceHtml":""},{"id":"ITP-011","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"新しい技術的な発明を出願し、審査を経て登録することで得られる権利は？","answerHtml":"<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-011\\" class=\\"vp-raw\\">特許権</a>。</p>\\n","referenceHtml":""},{"id":"ITP-012","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"商品やサービスの名称・ロゴを識別標識として登録し、保護する権利は？","answerHtml":"<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-012\\" class=\\"vp-raw\\">商標権</a>。</p>\\n","referenceHtml":""},{"id":"ITP-013","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"商談で相手に開示した秘密情報の扱いを約束する契約は？","answerHtml":"<p><strong>英語表記</strong>：NDA = Non-Disclosure Agreement</p>\\n<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-013\\" class=\\"vp-raw\\">NDA</a>（<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-013\\" class=\\"vp-raw\\">秘密保持契約</a>）。</p>\\n","referenceHtml":""},{"id":"ITP-014","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"企業が顧客の個人情報を取り扱う場合の基本ルールを定める日本の法律は？","answerHtml":"<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-014\\" class=\\"vp-raw\\">個人情報保護法</a>。</p>\\n","referenceHtml":""},{"id":"ITP-015","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"中小の受託事業者が関わる委託取引の公正化と、その事業者の利益保護を目的とする法律は？","answerHtml":"<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-015\\" class=\\"vp-raw\\">中小受託取引適正化法</a>（<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-015\\" class=\\"vp-raw\\">取適法</a>）。</p>\\n","referenceHtml":""},{"id":"ITP-016","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"自社の強み・弱みと、外部の機会・脅威を整理する分析は？","answerHtml":"<p><strong>英語表記</strong>：SWOT = Strengths / Weaknesses / Opportunities / Threats</p>\\n<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-016\\" class=\\"vp-raw\\">SWOT分析</a>。強みと弱みは内部環境、機会と脅威は外部環境。</p>\\n","referenceHtml":""},{"id":"ITP-017","level":2,"dependsOn":["ITP-016"],"purposes":["資格試験"],"questionHtml":"<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-017\\" class=\\"vp-raw\\">SWOT分析</a>で「社内に経験のある技術者が多い」と「市場に有力な競合が参入した」は、それぞれどの区分？","answerHtml":"<p><strong>英語表記</strong>：SWOT = Strengths / Weaknesses / Opportunities / Threats</p>\\n<p>前者は<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-017\\" class=\\"vp-raw\\">強み</a>（内部）。後者は<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-017\\" class=\\"vp-raw\\">脅威</a>（外部）。</p>\\n","referenceHtml":""},{"id":"ITP-018","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"市場成長率と相対的市場占有率を軸に、事業を「花形」「金のなる木」などに分ける手法は？","answerHtml":"<p><strong>英語表記</strong>：PPM = Product Portfolio Management</p>\\n<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-018\\" class=\\"vp-raw\\">PPM</a>（プロダクトポートフォリオマネジメント）。</p>\\n","referenceHtml":""},{"id":"ITP-019","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"売る商品、価格、流通経路、販促を整理するマーケティングの枠組みは？","answerHtml":"<p><strong>英語表記</strong>：4P = Product / Price / Place / Promotion</p>\\n<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-019\\" class=\\"vp-raw\\">4P</a>。Product、Price、Place、Promotion。</p>\\n","referenceHtml":""},{"id":"ITP-020","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"市場を分け、狙う顧客層を決め、その顧客からの見え方を定める手順は？","answerHtml":"<p><strong>英語表記</strong>：STP = Segmentation / Targeting / Positioning</p>\\n<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-020\\" class=\\"vp-raw\\">STP</a>。セグメンテーション → ターゲティング → ポジショニング。</p>\\n","referenceHtml":""},{"id":"ITP-021","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"最終目標にどれだけ近づいているか、業務の進み具合を測る主要指標は？","answerHtml":"<p><strong>英語表記</strong>：KPI = Key Performance Indicator</p>\\n<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-021\\" class=\\"vp-raw\\">KPI</a>（重要業績評価指標）。</p>\\n","referenceHtml":""},{"id":"ITP-022","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"達成したい最終成果を数値で表した指標は？","answerHtml":"<p><strong>英語表記</strong>：KGI = Key Goal Indicator</p>\\n<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-022\\" class=\\"vp-raw\\">KGI</a>（重要目標達成指標）。</p>\\n","referenceHtml":""},{"id":"ITP-023","level":2,"dependsOn":["ITP-021","ITP-022"],"purposes":["資格試験"],"questionHtml":"半年後の<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-023\\" class=\\"vp-raw\\">解約率</a>を3％以下にする。そのために毎月の<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-023\\" class=\\"vp-raw\\">オンボーディング完了率</a>を追う。どちらがKGIで、どちらがKPI？","answerHtml":"<p><strong>英語表記</strong>：KPI = Key Performance Indicator；KGI = Key Goal Indicator</p>\\n<p>KGIは半年後の<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-023\\" class=\\"vp-raw\\">解約率</a>3％以下。KPIは毎月の<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-023\\" class=\\"vp-raw\\">オンボーディング完了率</a>。</p>\\n","referenceHtml":""},{"id":"ITP-024","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"顧客情報と対応履歴を活用して、顧客との関係を維持・改善する考え方は？","answerHtml":"<p><strong>英語表記</strong>：CRM = Customer Relationship Management</p>\\n<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-024\\" class=\\"vp-raw\\">CRM</a>（顧客関係管理）。</p>\\n","referenceHtml":""},{"id":"ITP-025","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"会計・販売・在庫などの基幹業務のデータを統合し、経営資源を全社で管理する考え方は？","answerHtml":"<p><strong>英語表記</strong>：ERP = Enterprise Resource Planning</p>\\n<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-025\\" class=\\"vp-raw\\">ERP</a>（企業資源計画）。そのための統合システムもERPと呼ぶ。</p>\\n","referenceHtml":""},{"id":"ITP-026","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"調達から生産・物流・販売まで、企業間を含めた供給の流れを全体で管理する考え方は？","answerHtml":"<p><strong>英語表記</strong>：SCM = Supply Chain Management</p>\\n<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-026\\" class=\\"vp-raw\\">SCM</a>（サプライチェーンマネジメント）。</p>\\n","referenceHtml":""},{"id":"ITP-027","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"将来の製品と、必要な技術をいつ開発するかを時間軸で整理する図は？","answerHtml":"<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-027\\" class=\\"vp-raw\\">技術ロードマップ</a>。</p>\\n","referenceHtml":""},{"id":"ITP-028","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"店頭で商品が売れた時点で、商品・数量・販売時刻などを記録する仕組みは？","answerHtml":"<p><strong>英語表記</strong>：POS = Point of Sale</p>\\n<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-028\\" class=\\"vp-raw\\">POS</a>（販売時点情報管理）。</p>\\n","referenceHtml":""},{"id":"ITP-029","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"生成AIが、存在しない論文名などの誤った情報をもっともらしく出力する現象は？","answerHtml":"<p><strong>英語表記</strong>：AI = Artificial Intelligence</p>\\n<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-029\\" class=\\"vp-raw\\">ハルシネーション</a>。重要な記述は一次資料などで確認する。</p>\\n","referenceHtml":""},{"id":"ITP-030","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"センサー付きの機器など、さまざまなモノがネットワークにつながってデータをやり取りする仕組みは？","answerHtml":"<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-030\\" class=\\"vp-raw\\">IoT</a>（Internet of Things）。</p>\\n","referenceHtml":""},{"id":"ITP-031","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"データやデジタル技術を使い、業務に加えて製品・サービスやビジネスモデルまで変革する取組は？","answerHtml":"<p><strong>英語表記</strong>：DX = Digital Transformation</p>\\n<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-031\\" class=\\"vp-raw\\">DX</a>（デジタルトランスフォーメーション）。</p>\\n","referenceHtml":""},{"id":"ITP-032","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"部門をまたいだ業務の流れを根本から見直し、再設計する取組は？","answerHtml":"<p><strong>英語表記</strong>：BPR = Business Process Reengineering</p>\\n<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-032\\" class=\\"vp-raw\\">BPR</a>（ビジネスプロセスリエンジニアリング）。</p>\\n","referenceHtml":""},{"id":"ITP-033","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"提供者が運用する完成済みのメールや会計アプリを、利用者がネット経由で使うクラウド形態は？","answerHtml":"<p><strong>英語表記</strong>：SaaS = Software as a Service；PaaS = Platform as a Service；IaaS = Infrastructure as a Service；OS = Operating System</p>\\n<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-033\\" class=\\"vp-raw\\">SaaS</a>。利用者は提供済みのアプリを使う。</p>\\n<p><img src=\\"/07_%E7%94%BB%E5%83%8F/02_img/%E6%9A%97%E8%A8%98/IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/09_09_01_ITP-033_%E3%82%AF%E3%83%A9%E3%82%A6%E3%83%89%E6%8F%90%E4%BE%9B%E5%BD%A2%E6%85%8B.svg\\" alt=\\"SaaSでは提供者がアプリまで運用する。PaaSでは利用者がアプリを運用する。IaaSでは利用者がOS・実行環境とアプリを運用する。\\"></p>\\n","referenceHtml":""},{"id":"ITP-034","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"アプリを開発・実行する環境を借り、利用者が自分のアプリを動かすクラウド形態は？","answerHtml":"<p><strong>英語表記</strong>：SaaS = Software as a Service；PaaS = Platform as a Service；IaaS = Infrastructure as a Service；OS = Operating System</p>\\n<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-034\\" class=\\"vp-raw\\">PaaS</a>。実行基盤は提供者が運用する。</p>\\n<p><img src=\\"/07_%E7%94%BB%E5%83%8F/02_img/%E6%9A%97%E8%A8%98/IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/09_09_01_ITP-033_%E3%82%AF%E3%83%A9%E3%82%A6%E3%83%89%E6%8F%90%E4%BE%9B%E5%BD%A2%E6%85%8B.svg\\" alt=\\"SaaSでは提供者がアプリまで運用する。PaaSでは利用者がアプリを運用する。IaaSでは利用者がOS・実行環境とアプリを運用する。\\"></p>\\n","referenceHtml":""},{"id":"ITP-035","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"仮想サーバーやストレージなどを借り、利用者がゲストOSやアプリを管理するクラウド形態は？","answerHtml":"<p><strong>英語表記</strong>：SaaS = Software as a Service；PaaS = Platform as a Service；IaaS = Infrastructure as a Service；OS = Operating System</p>\\n<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-035\\" class=\\"vp-raw\\">IaaS</a>。提供者はインフラを提供する。</p>\\n<p><img src=\\"/07_%E7%94%BB%E5%83%8F/02_img/%E6%9A%97%E8%A8%98/IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/09_09_01_ITP-033_%E3%82%AF%E3%83%A9%E3%82%A6%E3%83%89%E6%8F%90%E4%BE%9B%E5%BD%A2%E6%85%8B.svg\\" alt=\\"SaaSでは提供者がアプリまで運用する。PaaSでは利用者がアプリを運用する。IaaSでは利用者がOS・実行環境とアプリを運用する。\\"></p>\\n","referenceHtml":""},{"id":"ITP-036","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"システム調達に向け、候補事業者の技術や対応範囲などの情報を集めるための依頼書は？","answerHtml":"<p><strong>英語表記</strong>：RFI = Request for Information</p>\\n<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-036\\" class=\\"vp-raw\\">RFI</a>（情報提供依頼書）。</p>\\n","referenceHtml":""},{"id":"ITP-037","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"調達の目的・要件を示し、事業者に実現方法や費用などの具体的な提案を求める依頼書は？","answerHtml":"<p><strong>英語表記</strong>：RFP = Request for Proposal</p>\\n<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-037\\" class=\\"vp-raw\\">RFP</a>（提案依頼書）。</p>\\n","referenceHtml":""},{"id":"ITP-038","level":2,"dependsOn":["ITP-036","ITP-037"],"purposes":["資格試験"],"questionHtml":"クラウド導入で、まず各社が何を提供できるか調べ、その後、自社の要件に沿った提案を受けたい。どの依頼書をどの順に使う？","answerHtml":"<p><strong>英語表記</strong>：RFI = Request for Information；RFP = Request for Proposal</p>\\n<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-038\\" class=\\"vp-raw\\">RFI</a>で情報を集め、要件が固まった段階で<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-038\\" class=\\"vp-raw\\">RFP</a>を出して具体的な提案を求める。</p>\\n","referenceHtml":""},{"id":"ITP-039","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"要件定義・設計・実装・テストなどの工程を順に進める開発モデルは？","answerHtml":"<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-039\\" class=\\"vp-raw\\">ウォーターフォールモデル</a>。</p>\\n","referenceHtml":""},{"id":"ITP-040","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"短い期間で使える成果を作り、フィードバックを得て開発方針を調整する進め方は？","answerHtml":"<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-040\\" class=\\"vp-raw\\">アジャイル開発</a>。</p>\\n","referenceHtml":""},{"id":"ITP-041","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"個別のプログラムを確認するテストと、組み合わせたプログラム間の連携を確認するテストは？","answerHtml":"<p>個別確認は<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-041\\" class=\\"vp-raw\\">単体テスト</a>。連携確認は<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-041\\" class=\\"vp-raw\\">結合テスト</a>。</p>\\n","referenceHtml":""},{"id":"ITP-042","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"発注者や利用者側が、納品されたシステムが受け入れ基準を満たすか確認するテストは？","answerHtml":"<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-042\\" class=\\"vp-raw\\">受入れテスト</a>。</p>\\n","referenceHtml":""},{"id":"ITP-043","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"内部のコード構造を前提にせず、仕様に沿って入力と出力の対応を確認するテスト手法は？","answerHtml":"<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-043\\" class=\\"vp-raw\\">ブラックボックステスト</a>。</p>\\n","referenceHtml":""},{"id":"ITP-044","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"プロジェクトの成果物や作業を階層的に分解し、管理できる単位まで整理したものは？","answerHtml":"<p><strong>英語表記</strong>：WBS = Work Breakdown Structure</p>\\n<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-044\\" class=\\"vp-raw\\">WBS</a>（作業分解構成図）。</p>\\n","referenceHtml":""},{"id":"ITP-045","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"作業名を縦に並べ、開始日から終了日までを横棒で示す工程表は？","answerHtml":"<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-045\\" class=\\"vp-raw\\">ガントチャート</a>。</p>\\n","referenceHtml":""},{"id":"ITP-046","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"作業の依存関係を表した工程で、余裕がなく、遅れると全体の完了が遅れる経路は？","answerHtml":"<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-046\\" class=\\"vp-raw\\">クリティカルパス</a>。通常の工程ネットワークでは、開始から完了までの所要時間が最長の経路。</p>\\n","referenceHtml":""},{"id":"ITP-047","level":2,"dependsOn":["ITP-046"],"purposes":["資格試験"],"questionHtml":"A（3日）の後にC（5日）、B（4日）の後にD（2日）を実施する。AとBは同時に開始でき、CとDの両方が終われば完了する。完了までの最短日数と<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-047\\" class=\\"vp-raw\\">クリティカルパス</a>は？","answerHtml":"<p>8日、A → C。2経路は並行に進み、A → C は8日、B → D は6日なので、完了は8日かかる。</p>\\n<p><img src=\\"/07_%E7%94%BB%E5%83%8F/02_img/%E6%9A%97%E8%A8%98/IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/09_09_01_ITP-047_%E3%82%AF%E3%83%AA%E3%83%86%E3%82%A3%E3%82%AB%E3%83%AB%E3%83%91%E3%82%B9.svg\\" alt=\\"開始からAとBに分岐する。AからCの経路は8日、BからDの経路は6日。両方の完了を待つため最短8日。\\"></p>\\n","referenceHtml":""},{"id":"ITP-048","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"プロジェクトで作るものや、実施する作業の範囲を表す用語は？","answerHtml":"<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-048\\" class=\\"vp-raw\\">スコープ</a>。</p>\\n","referenceHtml":""},{"id":"ITP-049","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"提供者と利用者の間で、稼働率や問い合わせへの応答時間などのサービス水準を取り決めたものは？","answerHtml":"<p><strong>英語表記</strong>：SLA = Service Level Agreement</p>\\n<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-049\\" class=\\"vp-raw\\">SLA</a>（サービスレベル合意書）。</p>\\n","referenceHtml":""},{"id":"ITP-050","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"ITサービスで予定外の中断や品質低下が起きたとき、その事象を何と呼ぶ？","answerHtml":"<p><strong>英語表記</strong>：IT = Information Technology</p>\\n<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-050\\" class=\\"vp-raw\\">インシデント</a>。</p>\\n","referenceHtml":""},{"id":"ITP-051","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"ITサービス管理で、一つ以上のインシデントの原因または潜在的な原因を何と呼ぶ？","answerHtml":"<p><strong>英語表記</strong>：IT = Information Technology</p>\\n<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-051\\" class=\\"vp-raw\\">問題（プロブレム）</a>。</p>\\n","referenceHtml":""},{"id":"ITP-052","level":2,"dependsOn":["ITP-050","ITP-051"],"purposes":["資格試験"],"questionHtml":"注文画面が何度も停止する。まず業務を再開させる活動と、その後に根本原因を分析して再発を防ぐ活動は、それぞれ何の管理？","answerHtml":"<p>サービスを復旧させるのは<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-052\\" class=\\"vp-raw\\">インシデント管理</a>。原因を分析して再発を防ぐのは<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-052\\" class=\\"vp-raw\\">問題管理</a>。</p>\\n","referenceHtml":""},{"id":"ITP-053","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"ITサービスマネジメントの実践方法をまとめたガイドは？","answerHtml":"<p><strong>英語表記</strong>：IT = Information Technology；ITIL = Information Technology Infrastructure Library</p>\\n<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-053\\" class=\\"vp-raw\\">ITIL</a>。</p>\\n","referenceHtml":""},{"id":"ITP-054","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"停電時に短時間だけ機器へ電力を供給し、安全に停止できるようにする装置は？","answerHtml":"<p><strong>英語表記</strong>：UPS = Uninterruptible Power Supply</p>\\n<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-054\\" class=\\"vp-raw\\">UPS</a>（無停電電源装置）。</p>\\n","referenceHtml":""},{"id":"ITP-055","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"独立した立場から、情報システムに関わるリスクへの対策などを点検・評価する活動は？","answerHtml":"<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-055\\" class=\\"vp-raw\\">システム監査</a>。</p>\\n","referenceHtml":""},{"id":"ITP-056","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"監査で指摘した改善事項について、その後の対応状況を確かめる活動は？","answerHtml":"<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-056\\" class=\\"vp-raw\\">フォローアップ</a>。</p>\\n","referenceHtml":""},{"id":"ITP-057","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"一人で支払いの申請・承認を完結できないように、担当を分ける統制は？","answerHtml":"<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-057\\" class=\\"vp-raw\\">職務分掌</a>。</p>\\n","referenceHtml":""},{"id":"ITP-058","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"業務の有効性・効率性、報告の信頼性、法令遵守、資産の保全を支える組織内の仕組みは？","answerHtml":"<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-058\\" class=\\"vp-raw\\">内部統制</a>。</p>\\n","referenceHtml":""},{"id":"ITP-059","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"1<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-059\\" class=\\"vp-raw\\">バイト</a>は何<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-059\\" class=\\"vp-raw\\">ビット</a>？","answerHtml":"<p>8<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-059\\" class=\\"vp-raw\\">ビット</a>。</p>\\n","referenceHtml":""},{"id":"ITP-060","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-060\\" class=\\"vp-raw\\">2進数</a>の各<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-060\\" class=\\"vp-raw\\">桁の重み</a>は、右端から順にどう並ぶ？","answerHtml":"<p>1、2、4、8、16、… のように、右端を1として左へ1桁移るごとに2倍になる。</p>\\n","referenceHtml":""},{"id":"ITP-061","level":2,"dependsOn":["ITP-060"],"purposes":["資格試験"],"questionHtml":"<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-061\\" class=\\"vp-raw\\">2進数</a>の10110を<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-061\\" class=\\"vp-raw\\">10進数</a>にするといくつ？","answerHtml":"<p>22。1が立っている桁の重みを足すと 16 + 4 + 2 = 22。</p>\\n<p><img src=\\"/07_%E7%94%BB%E5%83%8F/02_img/%E6%9A%97%E8%A8%98/IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/09_09_01_ITP-061_2%E9%80%B2%E6%95%B0%E3%81%AE%E6%A1%81%E3%81%AE%E9%87%8D%E3%81%BF.svg\\" alt=\\"左から順に桁の重みは16、8、4、2、1。1が立っている桁の重みだけを足すと22になる。\\"></p>\\n","referenceHtml":""},{"id":"ITP-062","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"2つの条件で、両方が真のとき真になる演算と、少なくとも一方が真のとき真になる演算は？","answerHtml":"<p>両方なら<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-062\\" class=\\"vp-raw\\">AND（論理積）</a>。少なくとも一方なら<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-062\\" class=\\"vp-raw\\">OR（論理和）</a>。</p>\\n","referenceHtml":""},{"id":"ITP-063","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"条件の真と偽を反転させる演算は？","answerHtml":"<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-063\\" class=\\"vp-raw\\">NOT（否定）</a>。</p>\\n","referenceHtml":""},{"id":"ITP-064","level":2,"dependsOn":["ITP-062","ITP-063"],"purposes":["資格試験"],"questionHtml":"「会員で、利用停止中でない」と判定する条件を、会員を A、利用停止中を B として論理演算で表すと？","answerHtml":"<p>A <a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-064\\" class=\\"vp-raw\\">AND</a> (<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-064\\" class=\\"vp-raw\\">NOT</a> B)。</p>\\n","referenceHtml":""},{"id":"ITP-065","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"数値のデータを小さい順に並べたとき、中央の値を表す指標は？","answerHtml":"<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-065\\" class=\\"vp-raw\\">中央値</a>。データ件数が偶数なら、中央2つの値の平均を取る。</p>\\n","referenceHtml":""},{"id":"ITP-066","level":2,"dependsOn":["ITP-065"],"purposes":["資格試験"],"questionHtml":"待ち時間が 3、4、5、6、42 分だった。<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-066\\" class=\\"vp-raw\\">平均値</a>（全体の合計 ÷ 件数）と<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-066\\" class=\\"vp-raw\\">中央値</a>はいくつで、極端な値の影響を抑えて普段の待ち時間を表したいならどちら？","answerHtml":"<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-066\\" class=\\"vp-raw\\">平均値</a>は12分、<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-066\\" class=\\"vp-raw\\">中央値</a>は5分。この例では中央値の方が42分という極端な値の影響を受けにくい。</p>\\n","referenceHtml":""},{"id":"ITP-067","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"複数の値を順に格納し、添字で要素を取り出せるデータ構造は？","answerHtml":"<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-067\\" class=\\"vp-raw\\">配列</a>。</p>\\n","referenceHtml":""},{"id":"ITP-068","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"先に入れた要素から先に取り出すデータ構造は？","answerHtml":"<p><strong>英語表記</strong>：FIFO = First In, First Out</p>\\n<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-068\\" class=\\"vp-raw\\">キュー</a>（待ち行列）。<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-068\\" class=\\"vp-raw\\">FIFO</a>（先入れ先出し）。</p>\\n","referenceHtml":""},{"id":"ITP-069","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"最後に入れた要素から先に取り出すデータ構造は？","answerHtml":"<p><strong>英語表記</strong>：LIFO = Last In, First Out</p>\\n<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-069\\" class=\\"vp-raw\\">スタック</a>。<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-069\\" class=\\"vp-raw\\">LIFO</a>（後入れ先出し）。</p>\\n","referenceHtml":""},{"id":"ITP-070","level":2,"dependsOn":["ITP-068","ITP-069"],"purposes":["資格試験"],"questionHtml":"空の<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-070\\" class=\\"vp-raw\\">キュー</a>と空の<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-070\\" class=\\"vp-raw\\">スタック</a>に、それぞれ A、B、C の順で入れた。各構造から1個取り出すと何が出る？","answerHtml":"<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-070\\" class=\\"vp-raw\\">キュー</a>からはA。<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-070\\" class=\\"vp-raw\\">スタック</a>からはC。</p>\\n<p><img src=\\"/07_%E7%94%BB%E5%83%8F/02_img/%E6%9A%97%E8%A8%98/IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/09_09_01_ITP-070_%E3%82%AD%E3%83%A5%E3%83%BC%E3%81%A8%E3%82%B9%E3%82%BF%E3%83%83%E3%82%AF.svg\\" alt=\\"A、B、Cの順に入れる。キューは先入れ先出しでAが出る。スタックは後入れ先出しでCが出る。\\"></p>\\n","referenceHtml":""},{"id":"ITP-071","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"プログラムの命令を取り出して解釈し、演算や制御を行う主要装置は？","answerHtml":"<p><strong>英語表記</strong>：CPU = Central Processing Unit</p>\\n<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-071\\" class=\\"vp-raw\\">CPU</a>（中央処理装置）。</p>\\n","referenceHtml":""},{"id":"ITP-072","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"実行中のプログラムやデータを一時的に保持する、通常は電源を切ると内容が消える装置は？","answerHtml":"<p><strong>英語表記</strong>：RAM = Random Access Memory</p>\\n<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-072\\" class=\\"vp-raw\\">主記憶</a>（一般に<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-072\\" class=\\"vp-raw\\">RAM</a>を用いる）。</p>\\n","referenceHtml":""},{"id":"ITP-073","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"CPUと主記憶の速度差を埋めるため、最近使ったデータなどを保持する高速なメモリは？","answerHtml":"<p><strong>英語表記</strong>：CPU = Central Processing Unit</p>\\n<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-073\\" class=\\"vp-raw\\">キャッシュメモリ</a>。</p>\\n","referenceHtml":""},{"id":"ITP-074","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"フラッシュメモリでデータを保持する補助記憶装置は？","answerHtml":"<p><strong>英語表記</strong>：SSD = Solid State Drive</p>\\n<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-074\\" class=\\"vp-raw\\">SSD</a>。</p>\\n","referenceHtml":""},{"id":"ITP-075","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"メモリや入出力機器を管理し、アプリが動く共通の環境を提供するソフトウェアは？","answerHtml":"<p><strong>英語表記</strong>：OS = Operating System</p>\\n<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-075\\" class=\\"vp-raw\\">OS</a>（オペレーティングシステム）。</p>\\n","referenceHtml":""},{"id":"ITP-076","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"ソースコードが公開され、ライセンス条件の下で利用・改変・再配布できるソフトウェアは？","answerHtml":"<p><strong>英語表記</strong>：OSS = Open Source Software</p>\\n<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-076\\" class=\\"vp-raw\\">OSS</a>（オープンソースソフトウェア）。</p>\\n","referenceHtml":""},{"id":"ITP-077","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"観測期間のうち、システムが稼働していた時間の割合を求める式は？","answerHtml":"<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-077\\" class=\\"vp-raw\\">稼働時間 ÷ (稼働時間 + 停止時間)</a>。百分率ならさらに100を掛ける。</p>\\n","referenceHtml":""},{"id":"ITP-078","level":2,"dependsOn":["ITP-077"],"purposes":["資格試験"],"questionHtml":"連続した200時間のうち停止が2時間だった。観測期間の<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-078\\" class=\\"vp-raw\\">稼働率</a>は何％？","answerHtml":"<p>99％。稼働198時間 ÷ 全体200時間 × 100。</p>\\n","referenceHtml":""},{"id":"ITP-079","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"障害の有無などにかかわらず情報や機能を利用しやすくする考え方は？","answerHtml":"<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-079\\" class=\\"vp-raw\\">アクセシビリティ</a>。キーボードで操作できるようにすることなどが例。</p>\\n","referenceHtml":""},{"id":"ITP-080","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"圧縮したデータを展開したとき、元のデータを完全に復元できる圧縮方式を何と呼ぶ？","answerHtml":"<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-080\\" class=\\"vp-raw\\">可逆圧縮</a>。</p>\\n","referenceHtml":""},{"id":"ITP-081","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"顧客表の各行を一意に識別するため、重複やNULLを認めないキーは？","answerHtml":"<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-081\\" class=\\"vp-raw\\">主キー</a>。</p>\\n","referenceHtml":""},{"id":"ITP-082","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"注文明細の「商品ID」が、商品表の商品IDを参照している。注文明細側のキーは何と呼ぶ？","answerHtml":"<p><strong>英語表記</strong>：ID = Identifier</p>\\n<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-082\\" class=\\"vp-raw\\">外部キー</a>。</p>\\n","referenceHtml":""},{"id":"ITP-083","level":2,"dependsOn":["ITP-081","ITP-082"],"purposes":["資格試験"],"questionHtml":"顧客表の顧客IDで各顧客を識別し、注文表の顧客IDで注文した顧客を表す。各表で顧客IDの役割は？","answerHtml":"<p><strong>英語表記</strong>：ID = Identifier</p>\\n<p>顧客表では<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-083\\" class=\\"vp-raw\\">主キー</a>。注文表では顧客表を参照する<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-083\\" class=\\"vp-raw\\">外部キー</a>。同じ顧客が複数回注文できるので、注文表の顧客IDは重複し得る。</p>\\n<p><img src=\\"/07_%E7%94%BB%E5%83%8F/02_img/%E6%9A%97%E8%A8%98/IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/09_09_01_ITP-083_%E4%B8%BB%E3%82%AD%E3%83%BC%E3%81%A8%E5%A4%96%E9%83%A8%E3%82%AD%E3%83%BC.svg\\" alt=\\"顧客表のC01は主キー。注文501と502の顧客IDはともにC01で、同じ主キーを参照する外部キー。\\"></p>\\n","referenceHtml":""},{"id":"ITP-084","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"SQLで表から条件を満たす行を取り出すとき、取得と条件指定に使うキーワードは？","answerHtml":"<p><strong>英語表記</strong>：SQL = Structured Query Language</p>\\n<p>取得は <a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-084\\" class=\\"vp-raw\\">SELECT</a>、行の条件指定は <a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-084\\" class=\\"vp-raw\\">WHERE</a>。</p>\\n","referenceHtml":""},{"id":"ITP-085","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"振込元の減額と振込先の増額のうち、片方だけが確定する事態を防ぐ<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-085\\" class=\\"vp-raw\\">トランザクション</a>の性質は？","answerHtml":"<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-085\\" class=\\"vp-raw\\">原子性</a>。両方の更新を一つの<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-085\\" class=\\"vp-raw\\">トランザクション</a>にまとめ、両方とも確定するか、どちらの更新も反映しないかのどちらかにする。</p>\\n","referenceHtml":""},{"id":"ITP-086","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"ネットワークでパケットを送るとき、送信元や宛先を表す論理的なアドレスは？","answerHtml":"<p><strong>英語表記</strong>：IP = Internet Protocol</p>\\n<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-086\\" class=\\"vp-raw\\">IPアドレス</a>。</p>\\n","referenceHtml":""},{"id":"ITP-087","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"端末をネットワークにつないだとき、IPアドレスなどの設定を自動で配布するプロトコルは？","answerHtml":"<p><strong>英語表記</strong>：IP = Internet Protocol；DHCP = Dynamic Host Configuration Protocol</p>\\n<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-087\\" class=\\"vp-raw\\">DHCP</a>。</p>\\n","referenceHtml":""},{"id":"ITP-088","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"再送・順序制御を行う転送プロトコルと、これらをプロトコル自体では行わずデータグラムを送る転送プロトコルは？","answerHtml":"<p><strong>英語表記</strong>：TCP = Transmission Control Protocol；UDP = User Datagram Protocol</p>\\n<p>再送・順序制御を行うのは<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-088\\" class=\\"vp-raw\\">TCP</a>。データグラムを送るのは<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-088\\" class=\\"vp-raw\\">UDP</a>。</p>\\n","referenceHtml":""},{"id":"ITP-089","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"情報セキュリティの3要素は？","answerHtml":"<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-089\\" class=\\"vp-raw\\">機密性</a>（許可された人だけが利用）、<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-089\\" class=\\"vp-raw\\">完全性</a>（正確さと完全さを維持）、<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-089\\" class=\\"vp-raw\\">可用性</a>（必要なときに利用可能）。</p>\\n","referenceHtml":""},{"id":"ITP-090","level":2,"dependsOn":["ITP-089"],"purposes":["資格試験"],"questionHtml":"顧客表が無断で書き換えられた。別の日には障害で誰も使えなくなった。それぞれ主に損なわれた要素は？","answerHtml":"<p>無断の書き換えは<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-090\\" class=\\"vp-raw\\">完全性</a>。障害による利用不能は<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-090\\" class=\\"vp-raw\\">可用性</a>。</p>\\n","referenceHtml":""},{"id":"ITP-091","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-091\\" class=\\"vp-raw\\">リスク</a>の大きさを評価するときに組み合わせる二つの観点は？","answerHtml":"<p>発生する可能性と、発生したときの影響の大きさ。</p>\\n","referenceHtml":""},{"id":"ITP-092","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"情報セキュリティで、リスクを生む活動をやめる対応と、対策して発生可能性や影響を下げる対応は？","answerHtml":"<p>活動をやめるのは<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-092\\" class=\\"vp-raw\\">リスク回避</a>。可能性や影響を下げるのは<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-092\\" class=\\"vp-raw\\">リスク低減</a>。</p>\\n","referenceHtml":""},{"id":"ITP-093","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"知識・所持・生体のうち、異なる種類の要素を複数組み合わせる認証は？","answerHtml":"<p><strong>英語表記</strong>：MFA = Multi-Factor Authentication</p>\\n<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-093\\" class=\\"vp-raw\\">多要素認証</a>（<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-093\\" class=\\"vp-raw\\">MFA</a>）。</p>\\n","referenceHtml":""},{"id":"ITP-094","level":2,"dependsOn":["ITP-093"],"purposes":["資格試験"],"questionHtml":"パスワードと秘密の質問を使う方式、パスワードと登録済みの物理セキュリティキーを使う方式のうち、<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-094\\" class=\\"vp-raw\\">多要素認証</a>になるのは？","answerHtml":"<p>パスワードと物理セキュリティキーの方式。知識と所持を組み合わせる。秘密の質問もパスワードも知識に当たる。</p>\\n","referenceHtml":""},{"id":"ITP-095","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"暗号化と復号に同じ鍵を使う暗号方式は？","answerHtml":"<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-095\\" class=\\"vp-raw\\">共通鍵暗号方式</a>。</p>\\n","referenceHtml":""},{"id":"ITP-096","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-096\\" class=\\"vp-raw\\">公開鍵</a>と<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-096\\" class=\\"vp-raw\\">秘密鍵</a>のペアがある。受信者だけが読めるように暗号化するとき、送信者と受信者はどの鍵を使う？","answerHtml":"<p>送信者は受信者の<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-096\\" class=\\"vp-raw\\">公開鍵</a>で暗号化し、受信者は自分の<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-096\\" class=\\"vp-raw\\">秘密鍵</a>で復号する。</p>\\n<p><img src=\\"/07_%E7%94%BB%E5%83%8F/02_img/%E6%9A%97%E8%A8%98/IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/09_09_01_ITP-096_%E5%85%AC%E9%96%8B%E9%8D%B5%E6%9A%97%E5%8F%B7%E3%81%A8%E9%9B%BB%E5%AD%90%E7%BD%B2%E5%90%8D.svg\\" alt=\\"公開鍵暗号では受信者の公開鍵で暗号化し、その秘密鍵で復号する。電子署名では送信者の秘密鍵で署名し、その公開鍵で検証する。\\"></p>\\n","referenceHtml":""},{"id":"ITP-097","level":2,"dependsOn":["ITP-096"],"purposes":["資格試験"],"questionHtml":"<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-097\\" class=\\"vp-raw\\">電子署名</a>で、送信者はどの鍵で署名し、受信者はどの鍵で検証する？","answerHtml":"<p>送信者が自分の<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-097\\" class=\\"vp-raw\\">秘密鍵</a>で署名し、受信者が送信者の<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-097\\" class=\\"vp-raw\\">公開鍵</a>で検証する。</p>\\n<p><img src=\\"/07_%E7%94%BB%E5%83%8F/02_img/%E6%9A%97%E8%A8%98/IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/09_09_01_ITP-096_%E5%85%AC%E9%96%8B%E9%8D%B5%E6%9A%97%E5%8F%B7%E3%81%A8%E9%9B%BB%E5%AD%90%E7%BD%B2%E5%90%8D.svg\\" alt=\\"公開鍵暗号では受信者の公開鍵で暗号化し、その秘密鍵で復号する。電子署名では送信者の秘密鍵で署名し、その公開鍵で検証する。\\"></p>\\n","referenceHtml":""},{"id":"ITP-098","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"データから固定長の要約値を作り、公開済みの要約値との照合でファイルの変化を確認するときに使う関数は？","answerHtml":"<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-098\\" class=\\"vp-raw\\">ハッシュ関数</a>。得られる要約値は<a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-098\\" class=\\"vp-raw\\">ハッシュ値</a>。</p>\\n","referenceHtml":""},{"id":"ITP-099","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"本物のサービスを装った通知で、別サイトへ誘導して認証情報を入力させようとする手口は？","answerHtml":"<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-099\\" class=\\"vp-raw\\">フィッシング</a>。通知のリンクから入力せず、いつもの公式アプリやブックマークから確かめる。</p>\\n","referenceHtml":""},{"id":"ITP-100","level":1,"dependsOn":[],"purposes":["資格試験"],"questionHtml":"データを暗号化するなどして利用を妨げ、復旧や情報の非公開と引き換えに金銭を要求するマルウェアは？","answerHtml":"<p><a href=\\"/02_%E5%9F%BA%E7%A4%8E/17_IT%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88/02_%E7%94%A8%E8%AA%9E%E8%A7%A3%E8%AA%AC.html#itp-100\\" class=\\"vp-raw\\">ランサムウェア</a>。</p>\\n","referenceHtml":""}]}]`);
const examRoot = "09_暗記/資格試験/";
function isExamPath(file) {
  return typeof file === "string" && file.startsWith(examRoot);
}
function examGroup(file) {
  if (!isExamPath(file)) return "";
  return file.replace(/_覚えたリスト(?=\.(?:md|html)$)/, "").replace(/\.(?:md|html)$/, "");
}
function scopeDecks(decks, currentPath) {
  const group = examGroup(currentPath);
  return decks.filter((deck) => group ? examGroup(deck.path) === group : !isExamPath(deck.path));
}
const cardId = /^[A-Z][A-Z0-9]*-\d{3,}$/;
const unique = (values) => [...new Set(values)];
const technologyOf = (deck) => deck.technology || deck.title.replace(/単語帳$/, "") || deck.title;
const purposesOf = (deck) => {
  var _a;
  return ((_a = deck.purposes) == null ? void 0 : _a.length) ? deck.purposes : ["Web制作"];
};
const cardPurposes = (card, deck) => {
  var _a;
  return ((_a = card.purposes) == null ? void 0 : _a.length) ? card.purposes : purposesOf(deck);
};
function listPurposes(decks, includeDefaults = true) {
  return unique([...includeDefaults ? ["Web制作", "アプリ開発"] : [], ...decks.flatMap((deck) => [...purposesOf(deck), ...deck.cards.flatMap((card) => cardPurposes(card, deck))])]);
}
function listTechnologies(decks, purpose) {
  return unique(decks.filter((deck) => purposesOf(deck).includes(purpose) || deck.cards.some((card) => cardPurposes(card, deck).includes(purpose))).map(technologyOf));
}
function selectCards(decks, { purpose, technology, level = "all" }) {
  const seen = /* @__PURE__ */ new Set(), result = [];
  for (const deck of decks) {
    if (technologyOf(deck) !== technology) continue;
    for (const card of deck.cards) {
      if (!cardPurposes(card, deck).includes(purpose) || seen.has(card.id)) continue;
      if (level === "unset" ? card.level != null : level !== "all" && String(card.level) !== String(level)) continue;
      seen.add(card.id);
      result.push(card);
    }
  }
  return result;
}
function listLevels(decks, purpose, technology) {
  return unique(selectCards(decks, { purpose, technology }).map((card) => card.level ?? null)).sort((a, b) => a === null ? 1 : b === null ? -1 : a - b);
}
function defaultSelection(decks, path) {
  const deck = decks.find((item) => item.path === path);
  const purpose = deck ? purposesOf(deck)[0] : "Web制作";
  return { purpose, technology: deck ? technologyOf(deck) : listTechnologies(decks, purpose)[0] || "", level: "all" };
}
const storageKey$1 = "sw428.wiki.flashcards.v1";
const cleanHistory = (value) => Object.fromEntries(Object.entries(value || {}).filter(([id, state]) => cardId.test(id) && typeof state === "boolean"));
function loadHistory(getStorage) {
  try {
    const raw = getStorage().getItem(storageKey$1);
    if (!raw) return { history: {}, error: false };
    const data2 = JSON.parse(raw);
    if ((data2 == null ? void 0 : data2.version) !== 1 || !data2.cards || typeof data2.cards !== "object" || Array.isArray(data2.cards)) throw new Error("Invalid history");
    return { history: cleanHistory(data2.cards), error: false };
  } catch {
    return { history: {}, error: true };
  }
}
function saveHistory(getStorage, history2) {
  try {
    getStorage().setItem(storageKey$1, JSON.stringify({ version: 1, cards: cleanHistory(history2) }));
    return true;
  } catch {
    return false;
  }
}
const defaultBatchSize = 10;
function validBatchSize(value) {
  return Number.isSafeInteger(value) && value >= 0;
}
function createStudy(cards = [], history2 = {}, random = Math.random, batchSize = defaultBatchSize) {
  const study = {
    cards: [...cards],
    history: cleanHistory(history2),
    batchSize: validBatchSize(batchSize) ? batchSize : defaultBatchSize,
    startQuestion: 0,
    queue: [],
    batchIds: [],
    order: [],
    visited: [],
    index: 0,
    revealed: false,
    shuffled: false,
    get current() {
      return this.cards.find((c) => c.id === this.order[this.index]) || null;
    },
    get canGoBack() {
      return this.visited.length > 0 || this.index > 0;
    },
    get knownCount() {
      return this.cards.filter((c) => this.history[c.id] === true).length;
    },
    get remainingCount() {
      return this.cards.length - this.knownCount;
    },
    get percent() {
      return this.cards.length ? Math.round(this.knownCount / this.cards.length * 100) : 0;
    },
    get hasMore() {
      return this.cards.some((c) => this.history[c.id] !== true && !this.batchIds.includes(c.id));
    },
    reconcile(preferred) {
      const allowed = new Set(this.cards.filter((c) => this.history[c.id] !== true).map((c) => c.id));
      this.order = this.batchIds.filter((id) => allowed.has(id));
      const found = this.order.indexOf(preferred);
      this.index = found >= 0 ? found : Math.max(0, Math.min(this.index, this.order.length - 1));
      this.revealed = false;
    },
    startBatch(preferred) {
      const offset = Math.max(0, this.startQuestion - 1);
      const ordered = [...this.cards.slice(offset), ...this.cards.slice(0, offset)];
      const eligible = ordered.filter((c) => this.history[c.id] !== true).map((c) => c.id);
      if (this.shuffled) {
        const first = this.startQuestion ? 1 : 0;
        for (let i = eligible.length - 1; i > first; i--) {
          const j = first + Math.floor(random() * (i + 1 - first));
          [eligible[i], eligible[j]] = [eligible[j], eligible[i]];
        }
      }
      this.queue = eligible;
      this.selectBatch(preferred);
    },
    selectBatch(preferred) {
      this.visited = [];
      const eligible = new Set(this.cards.filter((c) => this.history[c.id] !== true).map((c) => c.id));
      this.queue = this.queue.filter((id) => eligible.has(id));
      this.batchIds = this.batchSize ? this.queue.slice(0, this.batchSize) : [...this.queue];
      this.index = 0;
      this.reconcile(preferred);
    },
    nextBatch() {
      const previous = new Set(this.batchIds);
      this.queue = [...this.queue.filter((id) => !previous.has(id)), ...this.queue.filter((id) => previous.has(id))];
      this.selectBatch();
    },
    setCards(next) {
      var _a;
      const current = (_a = this.current) == null ? void 0 : _a.id;
      this.cards = [...next];
      this.startQuestion = 0;
      this.startBatch(current);
    },
    restore(next) {
      var _a;
      const current = (_a = this.current) == null ? void 0 : _a.id;
      this.history = cleanHistory(next);
      this.startBatch(current);
    },
    setBatchSize(value) {
      if (!validBatchSize(value)) return false;
      this.batchSize = value;
      this.startBatch();
      return true;
    },
    setStartQuestion(value) {
      if (!Number.isSafeInteger(value) || value < 0 || value > this.cards.length) return false;
      this.startQuestion = value;
      this.startBatch();
      return true;
    },
    setRandom(value) {
      this.shuffled = Boolean(value);
      this.startBatch();
    },
    move(step) {
      if (step < 0 && !this.canGoBack) return false;
      if (step < 0 && this.visited.length) {
        const previous = this.visited.pop();
        const changed = this.history[previous] === true;
        if (changed) this.history = { ...this.history, [previous]: false };
        this.reconcile(previous);
        return changed;
      }
      if (step > 0 && this.current) this.visited.push(this.current.id);
      this.index = this.order.length ? (this.index + step + this.order.length) % this.order.length : 0;
      this.revealed = false;
      return false;
    },
    rate(value) {
      if (!this.current || typeof value !== "boolean") return false;
      const next = this.order[(this.index + 1) % this.order.length];
      this.history = { ...this.history, [this.current.id]: value };
      if (value) {
        this.visited.push(this.current.id);
        this.reconcile(next);
      } else this.move(1);
      return true;
    },
    reset() {
      const ids = new Set(this.cards.map((c) => c.id));
      this.history = Object.fromEntries(Object.entries(this.history).filter(([id]) => !ids.has(id)));
      this.startBatch();
    }
  };
  study.startBatch();
  return study;
}
const settingsKey = "sw428.wiki.flashcards.settings.v1";
function normalizeBatchSize(value) {
  if (!validBatchSize(value)) return defaultBatchSize;
  if (value === 0) return 0;
  const rounded = Math.ceil(value / 10) * 10;
  return Number.isSafeInteger(rounded) ? rounded : Math.floor(value / 10) * 10;
}
function batchSizeOptions(cardCount, currentBatchSize = defaultBatchSize) {
  const maximum = Math.max(10, Math.ceil(cardCount / 10) * 10);
  const options = Array.from({ length: maximum / 10 }, (_, index) => (index + 1) * 10);
  const selected = normalizeBatchSize(currentBatchSize);
  if (selected > maximum) options.push(selected);
  return options;
}
function startQuestionOptions(cardCount) {
  return Array.from({ length: Math.ceil(cardCount / 10) }, (_, index) => index * 10 + 1);
}
function loadSettings(getStorage) {
  try {
    const raw = getStorage().getItem(settingsKey);
    if (!raw) return { batchSize: defaultBatchSize, error: false };
    const data2 = JSON.parse(raw);
    if ((data2 == null ? void 0 : data2.version) !== 1 || !validBatchSize(data2.batchSize)) throw new Error("Invalid settings");
    return { batchSize: normalizeBatchSize(data2.batchSize), error: false };
  } catch {
    return { batchSize: defaultBatchSize, error: true };
  }
}
const controlsOrderKey = "sw428.wiki.flashcards.controls-order.v2";
const controlsOrderOptions = [{ "value": "unknown-reveal-known", "label": "× ↻ ○" }, { "value": "known-unknown-reveal", "label": "○ × ↻" }, { "value": "known-reveal-unknown", "label": "○ ↻ ×" }, { "value": "unknown-known-reveal", "label": "× ○ ↻" }, { "value": "reveal-known-unknown", "label": "↻ ○ ×" }, { "value": "reveal-unknown-known", "label": "↻ × ○" }];
function loadControlsOrder(getStorage) {
  try {
    const value = getStorage().getItem(controlsOrderKey);
    return controlsOrderOptions.some((option) => option.value === value) ? value : controlsOrderOptions[0].value;
  } catch {
    return controlsOrderOptions[0].value;
  }
}
const phoneticKey = "sw428.wiki.flashcards.phonetic.v1";
function loadPhonetic(getStorage) {
  try {
    return getStorage().getItem(phoneticKey) !== "off";
  } catch {
    return true;
  }
}
function learnedCards(decks, history2) {
  const seen = /* @__PURE__ */ new Set(), result = [];
  for (const deck of decks) for (const card of deck.cards) {
    if (history2[card.id] !== true || seen.has(card.id)) continue;
    seen.add(card.id);
    result.push({ ...card, technology: deck.technology || deck.title, deckPath: deck.path.replace(/\.md$/, ".html") });
  }
  return result;
}
const countsKey = "sw428.wiki.flashcards.counts.v1";
const valid = (value) => Number.isSafeInteger(value) && value >= 0;
const cleanCounts = (value) => Object.fromEntries(Object.entries(value || {}).filter(
  ([id, count]) => cardId.test(id) && count && valid(count.known) && valid(count.unknown)
).map(([id, count]) => [id, { known: count.known, unknown: count.unknown }]));
function loadCounts(getStorage) {
  try {
    const raw = getStorage().getItem(countsKey);
    if (!raw) return { counts: {}, error: false };
    const data2 = JSON.parse(raw);
    if ((data2 == null ? void 0 : data2.version) !== 1 || !data2.cards || typeof data2.cards !== "object" || Array.isArray(data2.cards)) throw new Error("Invalid counts");
    return { counts: cleanCounts(data2.cards), error: false };
  } catch {
    return { counts: {}, error: true };
  }
}
function saveCounts(getStorage, counts) {
  try {
    getStorage().setItem(countsKey, JSON.stringify({ version: 1, cards: cleanCounts(counts) }));
    return true;
  } catch {
    return false;
  }
}
function recordRating(counts, id, known) {
  if (!cardId.test(id) || typeof known !== "boolean") return counts;
  const next = cleanCounts(counts), count = next[id] || { known: 0, unknown: 0 };
  const field = known ? "known" : "unknown";
  count[field] = Math.min(Number.MAX_SAFE_INTEGER, count[field] + 1);
  return { ...next, [id]: count };
}
const _sfc_main$1a = {
  __name: "Flashcards",
  __ssrInlineRender: true,
  setup(__props) {
    const { page } = useData$1();
    const scopedDecks = computed(() => scopeDecks(data$1, page.value.relativePath));
    const deck = computed(() => data$1.find((item) => item.path === page.value.relativePath));
    const selection = reactive(defaultSelection(scopedDecks.value, page.value.relativePath));
    const purposes = computed(() => listPurposes(scopedDecks.value, !isExamPath(page.value.relativePath)));
    const technologies = computed(() => listTechnologies(scopedDecks.value, selection.purpose));
    const levels = computed(() => listLevels(scopedDecks.value, selection.purpose, selection.technology));
    const selectedCards = computed(() => selectCards(scopedDecks.value, selection));
    const study = reactive(createStudy(selectedCards.value));
    const notice = ref(""), settingsNotice = ref(""), ready = ref(false), question = ref();
    const batchSizes = computed(() => batchSizeOptions(selectedCards.value.length, study.batchSize));
    const starts = computed(() => startQuestionOptions(selectedCards.value.length));
    const counts = ref({}), countsNotice = ref(""), modal = ref("");
    ref();
    ref();
    const term = ref(null);
    const remembered = computed(() => learnedCards(scopedDecks.value, study.history));
    function restoreCounts() {
      const result = loadCounts(() => window.localStorage);
      counts.value = result.counts;
      countsNotice.value = result.error ? "回数を読み込めませんでした。この画面では0回から記録します。" : "";
    }
    function persistCounts() {
      countsNotice.value = saveCounts(() => window.localStorage, counts.value) ? "" : "回数を保存できません。この画面を開いている間は記録を続けられます。";
    }
    const cardOnly = ref(false);
    const pressedRating = ref("");
    function clearRatingPress() {
      pressedRating.value = "";
    }
    function releaseRatingKey(event) {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") clearRatingPress();
    }
    const phonetic = ref(true);
    const controlsOrder = ref(controlsOrderOptions[0].value);
    watch(cardOnly, (value) => document.documentElement.classList.toggle("wiki-card-only", value), { flush: "sync" });
    watch([() => study.current, notice, settingsNotice], ([card, warning, settingsWarning]) => {
      if (!card || warning || settingsWarning) cardOnly.value = false;
    });
    const intro = withBase("/09_暗記/01_暗記の使い方.html");
    const questionNumber = computed(() => selectedCards.value.findIndex((card) => {
      var _a;
      return card.id === ((_a = study.current) == null ? void 0 : _a.id);
    }) + 1);
    watch(() => {
      var _a;
      return (_a = deck.value) == null ? void 0 : _a.path;
    }, () => Object.assign(selection, defaultSelection(scopedDecks.value, page.value.relativePath)));
    watch(selectedCards, (cards) => {
      study.setCards(cards);
    });
    function restore() {
      const result = loadHistory(() => window.localStorage);
      study.restore(result.history);
      if (result.error) notice.value = "保存した履歴を読み込めませんでした。この画面では未回答から始めます。";
    }
    function persist() {
      notice.value = saveHistory(() => window.localStorage, study.history) ? "" : "このブラウザに履歴を保存できません。この画面を開いている間は学習を続けられます。";
    }
    function focusQuestion() {
      nextTick(() => {
        var _a;
        return (_a = question.value) == null ? void 0 : _a.focus({ preventScroll: true });
      });
    }
    function rate(value) {
      var _a;
      const id = (_a = study.current) == null ? void 0 : _a.id;
      if (study.rate(value)) {
        counts.value = recordRating(counts.value, id, value);
        persistCounts();
        persist();
        focusQuestion();
      }
    }
    function restoreSettings() {
      const result = loadSettings(() => window.localStorage);
      study.setBatchSize(result.batchSize);
      settingsNotice.value = result.error ? "問題数の設定を読み込めなかったため、10問ずつに戻しました。" : "";
    }
    function move(step) {
      if (study.move(step)) persist();
    }
    function keyboard(event) {
      var _a, _b, _c;
      if (modal.value || term.value || event.defaultPrevented || event.repeat || event.isComposing || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || !ready.value || !study.current && !(event.key === "ArrowUp" && study.canGoBack)) return;
      const control = (_b = (_a = event.target) == null ? void 0 : _a.closest) == null ? void 0 : _b.call(_a, 'a, button, input, select, textarea, [contenteditable], [role="textbox"]');
      if (((_c = event.target) == null ? void 0 : _c.isContentEditable) || control && !control.matches(".question, .controls button")) return;
      if (!["ArrowLeft", "ArrowRight", "ArrowDown", " ", "ArrowUp"].includes(event.key)) return;
      event.preventDefault();
      if (event.key === "ArrowDown" || event.key === " ") study.revealed = !study.revealed;
      else if (event.key === "ArrowUp") {
        move(-1);
        focusQuestion();
      } else {
        pressedRating.value = event.key === "ArrowRight" ? "known" : "unknown";
        rate(event.key === "ArrowRight");
      }
    }
    function storageChanged(event) {
      if (event.key === countsKey || event.key === null) restoreCounts();
      if (event.key === phoneticKey || event.key === null) phonetic.value = loadPhonetic(() => window.localStorage);
      if (event.key === controlsOrderKey || event.key === null) controlsOrder.value = loadControlsOrder(() => window.localStorage);
      if (event.key === settingsKey || event.key === null) restoreSettings();
      if (event.key === storageKey$1 || event.key === null) restore();
    }
    onMounted(() => {
      phonetic.value = loadPhonetic(() => window.localStorage);
      controlsOrder.value = loadControlsOrder(() => window.localStorage);
      restoreSettings();
      restore();
      restoreCounts();
      ready.value = true;
      window.addEventListener("storage", storageChanged);
      window.addEventListener("keydown", keyboard);
      window.addEventListener("keyup", releaseRatingKey);
      window.addEventListener("pointerup", clearRatingPress);
      window.addEventListener("pointercancel", clearRatingPress);
      window.addEventListener("blur", clearRatingPress);
    });
    onUnmounted(() => {
      window.removeEventListener("storage", storageChanged);
      window.removeEventListener("keydown", keyboard);
      window.removeEventListener("keyup", releaseRatingKey);
      window.removeEventListener("pointerup", clearRatingPress);
      window.removeEventListener("pointercancel", clearRatingPress);
      window.removeEventListener("blur", clearRatingPress);
      document.documentElement.classList.remove("wiki-card-only");
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      _push(`<section${ssrRenderAttrs(mergeProps({
        class: ["flashcards", { "card-only": cardOnly.value }],
        "aria-labelledby": "flashcard-title"
      }, _attrs))} data-v-b4d0e9c7><a class="back"${ssrRenderAttr("href", unref(intro))} style="${ssrRenderStyle(!cardOnly.value ? null : { display: "none" })}" data-v-b4d0e9c7>暗記の使い方</a><header style="${ssrRenderStyle(!cardOnly.value ? null : { display: "none" })}" data-v-b4d0e9c7><h1 id="flashcard-title" data-v-b4d0e9c7>${ssrInterpolate(selection.technology ? selection.technology + "単語帳" : "暗記カード")}</h1></header><fieldset class="classification"${ssrIncludeBooleanAttr(!ready.value) ? " disabled" : ""} style="${ssrRenderStyle(!cardOnly.value ? null : { display: "none" })}" data-v-b4d0e9c7><legend data-v-b4d0e9c7>学習する範囲</legend><label data-v-b4d0e9c7>用途 <select${ssrRenderAttr("value", selection.purpose)} data-v-b4d0e9c7><!--[-->`);
      ssrRenderList(purposes.value, (purpose) => {
        _push(`<option${ssrRenderAttr("value", purpose)} data-v-b4d0e9c7>${ssrInterpolate(purpose)}</option>`);
      });
      _push(`<!--]--></select></label><label data-v-b4d0e9c7>技術分野 <select${ssrRenderAttr("value", selection.technology)}${ssrIncludeBooleanAttr(!technologies.value.length) ? " disabled" : ""} data-v-b4d0e9c7>`);
      if (!technologies.value.length) {
        _push(`<option value="" data-v-b4d0e9c7>準備中</option>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<!--[-->`);
      ssrRenderList(technologies.value, (technology) => {
        _push(`<option${ssrRenderAttr("value", technology)} data-v-b4d0e9c7>${ssrInterpolate(technology)}</option>`);
      });
      _push(`<!--]--></select></label><label data-v-b4d0e9c7>チャンクレベル <select${ssrIncludeBooleanAttr(!levels.value.length) ? " disabled" : ""} data-v-b4d0e9c7><option value="all" data-v-b4d0e9c7${ssrIncludeBooleanAttr(Array.isArray(selection.level) ? ssrLooseContain(selection.level, "all") : ssrLooseEqual(selection.level, "all")) ? " selected" : ""}>全レベル</option><!--[-->`);
      ssrRenderList(levels.value, (level) => {
        _push(`<option${ssrRenderAttr("value", level === null ? "unset" : String(level))} data-v-b4d0e9c7${ssrIncludeBooleanAttr(Array.isArray(selection.level) ? ssrLooseContain(selection.level, level === null ? "unset" : String(level)) : ssrLooseEqual(selection.level, level === null ? "unset" : String(level))) ? " selected" : ""}>${ssrInterpolate(level === null ? "レベル未設定" : "レベル " + level)}</option>`);
      });
      _push(`<!--]--></select></label></fieldset><div class="summary" aria-live="polite" style="${ssrRenderStyle(!cardOnly.value ? null : { display: "none" })}" data-v-b4d0e9c7><div class="set-progress" data-v-b4d0e9c7><span class="eyebrow" data-v-b4d0e9c7>このセット</span>`);
      if (study.order.length) {
        _push(`<p data-v-b4d0e9c7><strong data-v-b4d0e9c7>${ssrInterpolate(study.index + 1)}</strong> / ${ssrInterpolate(study.order.length)} 問</p>`);
      } else {
        _push(`<p data-v-b4d0e9c7>${ssrInterpolate(study.cards.length ? "完了" : "準備中")}</p>`);
      }
      _push(`</div><div class="history-actions" data-v-b4d0e9c7><button type="button" class="reset"${ssrIncludeBooleanAttr(!ready.value || !study.cards.length) ? " disabled" : ""} data-v-b4d0e9c7>リセット</button><button type="button" class="learned-link"${ssrIncludeBooleanAttr(!ready.value) ? " disabled" : ""} data-v-b4d0e9c7>覚えたリスト</button><button type="button" class="counts-link"${ssrIncludeBooleanAttr(!ready.value) ? " disabled" : ""} data-v-b4d0e9c7>回数表</button></div><div class="mastery" data-v-b4d0e9c7><span class="eyebrow" data-v-b4d0e9c7>習得率 ${ssrInterpolate(study.percent)}%・覚えた ${ssrInterpolate(study.knownCount)} 問</span><progress${ssrRenderAttr("value", study.knownCount)}${ssrRenderAttr("max", study.cards.length || 1)} aria-label="選択範囲の習得率" data-v-b4d0e9c7></progress></div></div><fieldset class="options"${ssrIncludeBooleanAttr(!ready.value) ? " disabled" : ""} style="${ssrRenderStyle(!cardOnly.value ? null : { display: "none" })}" data-v-b4d0e9c7><legend data-v-b4d0e9c7>出題の設定</legend><label data-v-b4d0e9c7>出題数 <select${ssrRenderAttr("value", study.batchSize)} data-v-b4d0e9c7><!--[-->`);
      ssrRenderList(batchSizes.value, (count) => {
        _push(`<option${ssrRenderAttr("value", count)} data-v-b4d0e9c7>${ssrInterpolate(count)}問</option>`);
      });
      _push(`<!--]--><option${ssrRenderAttr("value", 0)} data-v-b4d0e9c7>未習得の全問</option></select></label><label data-v-b4d0e9c7>開始する問題 <select class="start-question"${ssrRenderAttr("value", study.startQuestion)}${ssrIncludeBooleanAttr(!selectedCards.value.length) ? " disabled" : ""} data-v-b4d0e9c7><option${ssrRenderAttr("value", 0)} data-v-b4d0e9c7>指定なし</option><!--[-->`);
      ssrRenderList(starts.value, (number) => {
        _push(`<option${ssrRenderAttr("value", number)} data-v-b4d0e9c7>問題${ssrInterpolate(number)}</option>`);
      });
      _push(`<!--]--></select></label><label data-v-b4d0e9c7><input type="checkbox"${ssrIncludeBooleanAttr(study.shuffled) ? " checked" : ""} data-v-b4d0e9c7>ランダム順</label></fieldset><p class="study-note" style="${ssrRenderStyle(!cardOnly.value ? null : { display: "none" })}" data-v-b4d0e9c7>覚えた問題は出題しません。未習得の問題は繰り返し出題します。覚えきる前でも、次のセットへ進めます。</p>`);
      if (settingsNotice.value) {
        _push(`<p class="notice" role="status" style="${ssrRenderStyle(!cardOnly.value ? null : { display: "none" })}" data-v-b4d0e9c7>${ssrInterpolate(settingsNotice.value)}</p>`);
      } else {
        _push(`<!---->`);
      }
      if (!ready.value) {
        _push(`<p class="loading" role="status" data-v-b4d0e9c7>学習履歴を読み込んでいます。</p>`);
      } else if (study.current) {
        _push(`<!--[--><div class="position" style="${ssrRenderStyle(!cardOnly.value ? null : { display: "none" })}" data-v-b4d0e9c7><span data-v-b4d0e9c7>選択範囲の残り ${ssrInterpolate(study.remainingCount)} 問</span><span class="key-guide" data-v-b4d0e9c7>↓ めくる / → ○ / ← × / ↑ 前へ</span></div>`);
        if (study.current.level !== null) {
          _push(`<p class="chunk" data-v-b4d0e9c7>チャンクレベル ${ssrInterpolate(study.current.level)}</p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="card-preferences" style="${ssrRenderStyle(!cardOnly.value ? null : { display: "none" })}" data-v-b4d0e9c7><label class="controls-order" data-v-b4d0e9c7><span class="sr-only" data-v-b4d0e9c7>ボタンの並び</span><select class="controls-order-select"${ssrRenderAttr("value", controlsOrder.value)} data-v-b4d0e9c7><!--[-->`);
        ssrRenderList(unref(controlsOrderOptions), (option) => {
          _push(`<option${ssrRenderAttr("value", option.value)} data-v-b4d0e9c7>${ssrInterpolate(option.label)}</option>`);
        });
        _push(`<!--]--></select></label><div class="display-options" data-v-b4d0e9c7><button type="button" class="phonetic-toggle"${ssrRenderAttr("aria-pressed", phonetic.value)} data-v-b4d0e9c7>音韻符号化 ${ssrInterpolate(phonetic.value ? "ON" : "OFF")}</button></div></div><div class="swipe-area" data-v-b4d0e9c7><div class="card" data-v-b4d0e9c7><div class="card-display" data-v-b4d0e9c7><span class="eyebrow question-number" data-v-b4d0e9c7>問題${ssrInterpolate(questionNumber.value)}/${ssrInterpolate(study.remainingCount)}</span><button type="button" class="display-toggle"${ssrRenderAttr("aria-pressed", cardOnly.value)}${ssrRenderAttr("aria-label", cardOnly.value ? "周囲を表示" : "周囲を隠す")}${ssrRenderAttr("title", cardOnly.value ? "周囲を表示" : "周囲を隠す")} data-v-b4d0e9c7><svg class="display-icon" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" data-v-b4d0e9c7><path${ssrRenderAttr("d", cardOnly.value ? "M3 8h5V3m0 5L3 3M16 3v5h5m-5 0 5-5M3 16h5v5m0-5-5 5m13 0v-5h5m-5 0 5 5" : "M8 3H3v5m0-5 6 6M16 3h5v5m0-5-6 6M3 16v5h5m-5 0 6-6m12 1v5h-5m5 0-6-6")} data-v-b4d0e9c7></path></svg></button></div><div class="question" role="group" aria-label="問題" tabindex="0" data-v-b4d0e9c7><span class="prompt" data-v-b4d0e9c7>${study.current.questionHtml ?? ""}</span></div>`);
        if (study.revealed) {
          _push(`<div id="flashcard-answer" class="${ssrRenderClass([{ "hide-phonetic": !phonetic.value }, "answer"])}" aria-live="polite" data-v-b4d0e9c7><p class="eyebrow" data-v-b4d0e9c7>答え</p><div data-v-b4d0e9c7>${study.current.answerHtml ?? ""}</div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="controls" data-v-b4d0e9c7><!--[-->`);
        ssrRenderList(controlsOrder.value.split("-"), (action) => {
          _push(`<!--[-->`);
          if (action === "known") {
            _push(`<button type="button" class="${ssrRenderClass([{ "rating-pressed": pressedRating.value === "known" }, "primary"])}" aria-keyshortcuts="ArrowRight" aria-label="覚えた" title="覚えた" data-v-b4d0e9c7><span aria-hidden="true" data-v-b4d0e9c7>○</span></button>`);
          } else if (action === "unknown") {
            _push(`<button type="button" class="${ssrRenderClass({ "rating-pressed": pressedRating.value === "unknown" })}" aria-keyshortcuts="ArrowLeft" aria-label="まだ覚えていない" title="まだ覚えていない" data-v-b4d0e9c7><span aria-hidden="true" data-v-b4d0e9c7>×</span></button>`);
          } else {
            _push(`<button type="button" class="reveal" aria-keyshortcuts="ArrowDown Space"${ssrRenderAttr("aria-expanded", study.revealed)} aria-controls="flashcard-answer"${ssrRenderAttr("aria-label", study.revealed ? "答えを隠す" : "答えを見る")}${ssrRenderAttr("title", study.revealed ? "答えを隠す" : "答えを見る")} data-v-b4d0e9c7><span aria-hidden="true" data-v-b4d0e9c7>↻</span></button>`);
          }
          _push(`<!--]-->`);
        });
        _push(`<!--]--></div></div>`);
        if (study.revealed && ((_a = study.current.dependsOn) == null ? void 0 : _a.length)) {
          _push(`<p class="dependencies" data-v-b4d0e9c7>形成に利用する下位チャンク：${ssrInterpolate(study.current.dependsOn.join("、"))}</p>`);
        } else {
          _push(`<!---->`);
        }
        if (study.revealed && study.current.referenceHtml) {
          _push(`<div class="references" data-v-b4d0e9c7>${study.current.referenceHtml ?? ""}</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><p class="swipe-hint" style="${ssrRenderStyle(!cardOnly.value ? null : { display: "none" })}" data-v-b4d0e9c7>左スワイプで次へ・右スワイプで前へ</p>`);
        if (study.hasMore) {
          _push(`<button type="button" class="next-batch" style="${ssrRenderStyle(!cardOnly.value ? null : { display: "none" })}" data-v-b4d0e9c7>次のセットへ</button>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<!--]-->`);
      } else {
        _push(`<div class="empty" role="status" data-v-b4d0e9c7><h2 data-v-b4d0e9c7>${ssrInterpolate(study.hasMore ? "このセットをすべて覚えました" : study.cards.length ? "全問、習得済みです" : selection.technology ? "この技術分野の問題は準備中です" : "この用途の問題は準備中です")}</h2>`);
        if (study.hasMore) {
          _push(`<p data-v-b4d0e9c7>未習得の問題は、あと${ssrInterpolate(study.remainingCount)}問あります。</p>`);
        } else {
          _push(`<p data-v-b4d0e9c7>${ssrInterpolate(study.cards.length ? "もう一度出題するには、上の「リセット」を使ってください。" : "問題が追加されると、ここから学習できます。")}</p>`);
        }
        if (study.hasMore) {
          _push(`<button type="button" class="primary" data-v-b4d0e9c7>次のセットへ</button>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
      }
      if (countsNotice.value) {
        _push(`<p class="notice" role="status" style="${ssrRenderStyle(!cardOnly.value ? null : { display: "none" })}" data-v-b4d0e9c7>${ssrInterpolate(countsNotice.value)}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<dialog class="${ssrRenderClass([{ "hide-phonetic": !phonetic.value }, "history-modal"])}" aria-labelledby="history-modal-title" data-v-b4d0e9c7><div class="modal-heading" data-v-b4d0e9c7><h2 id="history-modal-title" data-v-b4d0e9c7>${ssrInterpolate(modal.value === "learned" ? "覚えたリスト" : "回数表")}</h2><button type="button" class="modal-close" aria-label="閉じる" data-v-b4d0e9c7>×</button></div>`);
      if (modal.value === "learned") {
        _push(`<!--[--><p data-v-b4d0e9c7>覚えた問題 ${ssrInterpolate(remembered.value.length)} 問</p>`);
        if (!remembered.value.length) {
          _push(`<p data-v-b4d0e9c7>覚えた問題はまだありません。</p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<!--[-->`);
        ssrRenderList(remembered.value, (card) => {
          _push(`<article class="remembered-card" data-v-b4d0e9c7><p class="eyebrow" data-v-b4d0e9c7>${ssrInterpolate(card.technology)} · ${ssrInterpolate(card.id)}</p><div data-v-b4d0e9c7>${card.questionHtml ?? ""}</div><details data-v-b4d0e9c7><summary data-v-b4d0e9c7>答えを見る</summary><div data-v-b4d0e9c7>${card.answerHtml ?? ""}</div>`);
          if (card.referenceHtml) {
            _push(`<div data-v-b4d0e9c7>${card.referenceHtml ?? ""}</div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</details></article>`);
        });
        _push(`<!--]--><!--]-->`);
      } else if (modal.value === "counts") {
        _push(`<!--[--><p data-v-b4d0e9c7>選択中の用途・技術分野・レベルの全問題です。回数はこのブラウザに保存します。</p><button type="button" class="counts-reset"${ssrIncludeBooleanAttr(!selectedCards.value.length) ? " disabled" : ""} data-v-b4d0e9c7>回数をリセット</button>`);
        if (countsNotice.value) {
          _push(`<p role="status" data-v-b4d0e9c7>${ssrInterpolate(countsNotice.value)}</p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="counts-scroll" data-v-b4d0e9c7><table class="counts-table" data-v-b4d0e9c7><caption class="sr-only" data-v-b4d0e9c7>各問題で○・×を押した回数</caption><thead data-v-b4d0e9c7><tr data-v-b4d0e9c7><th scope="col" data-v-b4d0e9c7>問題</th><th scope="col" data-v-b4d0e9c7>○</th><th scope="col" data-v-b4d0e9c7>×</th></tr></thead><tbody data-v-b4d0e9c7><!--[-->`);
        ssrRenderList(selectedCards.value, (card, index) => {
          var _a2, _b;
          _push(`<tr data-v-b4d0e9c7><th scope="row" data-v-b4d0e9c7><span data-v-b4d0e9c7>問題${ssrInterpolate(index + 1)}</span><div data-v-b4d0e9c7>${card.questionHtml ?? ""}</div></th><td data-v-b4d0e9c7>${ssrInterpolate(((_a2 = counts.value[card.id]) == null ? void 0 : _a2.known) || 0)}</td><td data-v-b4d0e9c7>${ssrInterpolate(((_b = counts.value[card.id]) == null ? void 0 : _b.unknown) || 0)}</td></tr>`);
        });
        _push(`<!--]--></tbody></table></div><!--]-->`);
      } else {
        _push(`<!---->`);
      }
      _push(`</dialog><dialog class="history-modal term-modal" aria-labelledby="term-modal-title" data-v-b4d0e9c7>`);
      if (term.value) {
        _push(`<!--[--><div class="modal-heading" data-v-b4d0e9c7><h2 id="term-modal-title" data-v-b4d0e9c7>${ssrInterpolate(term.value.title)}</h2><button type="button" class="term-close" aria-label="解説を閉じる" data-v-b4d0e9c7>×</button></div>`);
        if (term.value.loading) {
          _push(`<p role="status" data-v-b4d0e9c7>解説を読み込んでいます。</p>`);
        } else if (term.value.error) {
          _push(`<p role="status" data-v-b4d0e9c7>解説を読み込めませんでした。<a${ssrRenderAttr("href", term.value.href)} data-v-b4d0e9c7>記事を開く</a></p>`);
        } else {
          _push(`<div class="term-content vp-doc" data-v-b4d0e9c7>${term.value.html ?? ""}</div>`);
        }
        _push(`<!--]-->`);
      } else {
        _push(`<!---->`);
      }
      _push(`</dialog>`);
      if (notice.value) {
        _push(`<p class="notice" role="status" style="${ssrRenderStyle(!cardOnly.value ? null : { display: "none" })}" data-v-b4d0e9c7>${ssrInterpolate(notice.value)}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</section>`);
    };
  }
};
const _sfc_setup$1a = _sfc_main$1a.setup;
_sfc_main$1a.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../.vitepress/theme/Flashcards.vue");
  return _sfc_setup$1a ? _sfc_setup$1a(props, ctx) : void 0;
};
const Flashcards = /* @__PURE__ */ _export_sfc(_sfc_main$1a, [["__scopeId", "data-v-b4d0e9c7"]]);
const _sfc_main$19 = {
  __name: "LearnedCards",
  __ssrInlineRender: true,
  setup(__props) {
    const { page } = useData$1();
    const history2 = ref({}), ready = ref(false), notice = ref(""), phonetic = ref(true);
    const cards = computed(() => learnedCards(scopeDecks(data$1, page.value.relativePath), history2.value));
    function restore() {
      const result = loadHistory(() => window.localStorage);
      history2.value = result.history;
      notice.value = result.error ? "このブラウザに保存された学習履歴を読み込めませんでした。" : "";
      ready.value = true;
    }
    function storageChanged(event) {
      if (event.key === phoneticKey || event.key === null) phonetic.value = loadPhonetic(() => window.localStorage);
      if (event.key === storageKey$1 || event.key === null) restore();
    }
    onMounted(() => {
      phonetic.value = loadPhonetic(() => window.localStorage);
      restore();
      window.addEventListener("storage", storageChanged);
    });
    onUnmounted(() => window.removeEventListener("storage", storageChanged));
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(mergeProps({
        class: ["learned", { "hide-phonetic": !phonetic.value }],
        "aria-label": "覚えた問題の一覧"
      }, _attrs))} data-v-94cff389><a${ssrRenderAttr("href", unref(withBase)("/09_暗記/01_暗記の使い方.html"))} data-v-94cff389>暗記の使い方</a>`);
      if (!ready.value) {
        _push(`<p role="status" data-v-94cff389>学習履歴を読み込んでいます。</p>`);
      } else if (notice.value) {
        _push(`<p class="notice" role="status" data-v-94cff389>${ssrInterpolate(notice.value)}</p>`);
      } else {
        _push(`<!--[--><p class="learned-count" role="status" data-v-94cff389>覚えた問題 ${ssrInterpolate(cards.value.length)} 問</p>`);
        if (!cards.value.length) {
          _push(`<p class="learned-empty" data-v-94cff389>覚えた問題はまだありません。</p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<!--[-->`);
        ssrRenderList(cards.value, (card) => {
          _push(`<article class="learned-card" data-v-94cff389><p class="meta" data-v-94cff389>${ssrInterpolate(card.technology)} · ${ssrInterpolate(card.id)}`);
          if (card.level != null) {
            _push(`<span data-v-94cff389> · チャンクレベル ${ssrInterpolate(card.level)}</span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</p><div class="learned-question" data-v-94cff389>${card.questionHtml ?? ""}</div><details data-v-94cff389><summary data-v-94cff389>答えを見る</summary><div class="learned-answer" data-v-94cff389>${card.answerHtml ?? ""}</div>`);
          if (card.referenceHtml) {
            _push(`<div class="references" data-v-94cff389>${card.referenceHtml ?? ""}</div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</details><a class="deck-link"${ssrRenderAttr("href", unref(withBase)("/" + card.deckPath))} data-v-94cff389>${ssrInterpolate(card.technology)}の暗記カードへ</a></article>`);
        });
        _push(`<!--]--><!--]-->`);
      }
      _push(`</section>`);
    };
  }
};
const _sfc_setup$19 = _sfc_main$19.setup;
_sfc_main$19.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../.vitepress/theme/LearnedCards.vue");
  return _sfc_setup$19 ? _sfc_setup$19(props, ctx) : void 0;
};
const LearnedCards = /* @__PURE__ */ _export_sfc(_sfc_main$19, [["__scopeId", "data-v-94cff389"]]);
const video = "/assets/flashcards-demo.BMR4Y9j0.webm";
const poster = "/assets/flashcards-demo.B0-6K-Wo.jpg";
const _sfc_main$18 = {
  __name: "StudyDemo",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<figure${ssrRenderAttrs(mergeProps({ class: "study-demo" }, _attrs))} data-v-7e36eea9><video controls playsinline preload="none"${ssrRenderAttr("src", unref(video))}${ssrRenderAttr("poster", unref(poster))} aria-label="瞬時に答えが浮かぶ問題は○、数回めくっても自分の感覚になっていない問題は×を選ぶ操作デモ" aria-describedby="study-demo-caption" data-v-7e36eea9> お使いのブラウザでは動画を再生できません。<a${ssrRenderAttr("href", unref(video))} data-v-7e36eea9>デモ動画を開く</a></video><figcaption id="study-demo-caption" data-v-7e36eea9>操作例：約34秒・音声なし。瞬時に答えが浮かぶ問題は○、数回めくっても自分の感覚になっていない問題は×を選びます。</figcaption></figure>`);
    };
  }
};
const _sfc_setup$18 = _sfc_main$18.setup;
_sfc_main$18.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../.vitepress/theme/StudyDemo.vue");
  return _sfc_setup$18 ? _sfc_setup$18(props, ctx) : void 0;
};
const StudyDemo = /* @__PURE__ */ _export_sfc(_sfc_main$18, [["__scopeId", "data-v-7e36eea9"]]);
const data = JSON.parse('{"asOf":"2026-12-02","groups":[{"key":"articles","title":"記事（Markdown）","completed":4,"total":229,"percent":1.7},{"key":"images","title":"画像・図解（SVG等）","completed":11,"total":155,"percent":7.1}]}');
const _sfc_main$17 = {
  __name: "WikiProgress",
  __ssrInlineRender: true,
  setup(__props) {
    const groups = data.groups;
    const metrics = ["再整備率"];
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(mergeProps({
        class: "progress",
        "aria-labelledby": "wiki-progress-title"
      }, _attrs))} data-v-4dc963d3><header data-v-4dc963d3><h4 id="wiki-progress-title" data-v-4dc963d3>Wikiの整備状況</h4><p data-v-4dc963d3>知識の構造化から、理解しやすい資料へ。</p></header><!--[-->`);
      ssrRenderList(unref(groups), (group) => {
        _push(`<div class="group" data-v-4dc963d3><h5 data-v-4dc963d3>${ssrInterpolate(group.title)}</h5><!--[-->`);
        ssrRenderList(metrics, (metric) => {
          _push(`<div class="metric" data-v-4dc963d3><div class="row" data-v-4dc963d3><span data-v-4dc963d3>${ssrInterpolate(metric)}</span><span class="value" data-v-4dc963d3>${ssrInterpolate(group.percent.toFixed(1))}% <small data-v-4dc963d3>（${ssrInterpolate(group.completed)} / ${ssrInterpolate(group.total)}）</small></span></div><div class="bar" role="progressbar"${ssrRenderAttr("aria-label", group.title + " " + metric)}${ssrRenderAttr("aria-valuenow", group.percent)}${ssrRenderAttr("aria-valuemin", 0)}${ssrRenderAttr("aria-valuemax", 100)}${ssrRenderAttr("aria-valuetext", group.completed + "件 / " + group.total + "件")} data-v-4dc963d3><span style="${ssrRenderStyle({ width: group.percent + "%" })}" data-v-4dc963d3></span></div></div>`);
        });
        _push(`<!--]--></div>`);
      });
      _push(`<!--]--><footer data-v-4dc963d3>公開分・概成指定を基準（${ssrInterpolate(unref(data).asOf)}）</footer></section>`);
    };
  }
};
const _sfc_setup$17 = _sfc_main$17.setup;
_sfc_main$17.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../.vitepress/theme/WikiProgress.vue");
  return _sfc_setup$17 ? _sfc_setup$17(props, ctx) : void 0;
};
const WikiProgress = /* @__PURE__ */ _export_sfc(_sfc_main$17, [["__scopeId", "data-v-4dc963d3"]]);
const _sfc_main$16 = /* @__PURE__ */ defineComponent({
  __name: "VPBadge",
  __ssrInlineRender: true,
  props: {
    text: {},
    type: { default: "tip" }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<span${ssrRenderAttrs(mergeProps({
        class: ["VPBadge", __props.type]
      }, _attrs))}>`);
      ssrRenderSlot(_ctx.$slots, "default", {}, () => {
        _push(`${ssrInterpolate(__props.text)}`);
      }, _push, _parent);
      _push(`</span>`);
    };
  }
});
const _sfc_setup$16 = _sfc_main$16.setup;
_sfc_main$16.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPBadge.vue");
  return _sfc_setup$16 ? _sfc_setup$16(props, ctx) : void 0;
};
const _sfc_main$15 = /* @__PURE__ */ defineComponent({
  __name: "VPBackdrop",
  __ssrInlineRender: true,
  props: {
    show: { type: Boolean }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      if (__props.show) {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "VPBackdrop" }, _attrs))} data-v-fc479d2d></div>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup$15 = _sfc_main$15.setup;
_sfc_main$15.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPBackdrop.vue");
  return _sfc_setup$15 ? _sfc_setup$15(props, ctx) : void 0;
};
const VPBackdrop = /* @__PURE__ */ _export_sfc(_sfc_main$15, [["__scopeId", "data-v-fc479d2d"]]);
const useData = useData$1;
function throttleAndDebounce(fn, delay) {
  let timeoutId;
  let called = false;
  return () => {
    if (timeoutId)
      clearTimeout(timeoutId);
    if (!called) {
      fn();
      (called = true) && setTimeout(() => called = false, delay);
    } else
      timeoutId = setTimeout(fn, delay);
  };
}
function ensureStartingSlash(path) {
  return path.startsWith("/") ? path : `/${path}`;
}
function normalizeLink$1(url) {
  const { pathname, search, hash, protocol } = new URL(url, "http://a.com");
  if (isExternal(url) || url.startsWith("#") || !protocol.startsWith("http") || !treatAsHtml(pathname))
    return url;
  const { site } = useData();
  const normalizedPath = pathname.endsWith("/") || pathname.endsWith(".html") ? url : url.replace(/(?:(^\.+)\/)?.*$/, `$1${pathname.replace(/(\.md)?$/, site.value.cleanUrls ? "" : ".html")}${search}${hash}`);
  return withBase(normalizedPath);
}
function useLangs({ correspondingLink = false } = {}) {
  const { site, localeIndex, page, theme: theme2, hash } = useData();
  const currentLang = computed(() => {
    var _a, _b;
    return {
      label: (_a = site.value.locales[localeIndex.value]) == null ? void 0 : _a.label,
      link: ((_b = site.value.locales[localeIndex.value]) == null ? void 0 : _b.link) || (localeIndex.value === "root" ? "/" : `/${localeIndex.value}/`)
    };
  });
  const localeLinks = computed(() => Object.entries(site.value.locales).flatMap(([key, value]) => currentLang.value.label === value.label ? [] : {
    text: value.label,
    link: normalizeLink(value.link || (key === "root" ? "/" : `/${key}/`), theme2.value.i18nRouting !== false && correspondingLink, page.value.relativePath.slice(currentLang.value.link.length - 1), !site.value.cleanUrls) + hash.value
  }));
  return { localeLinks, currentLang };
}
function normalizeLink(link2, addPath, path, addExt) {
  return addPath ? link2.replace(/\/$/, "") + ensureStartingSlash(path.replace(/(^|\/)index\.md$/, "$1").replace(/\.md$/, addExt ? ".html" : "")) : link2;
}
const _sfc_main$14 = /* @__PURE__ */ defineComponent({
  __name: "NotFound",
  __ssrInlineRender: true,
  setup(__props) {
    const { theme: theme2 } = useData();
    const { currentLang } = useLangs();
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c, _d, _e;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "NotFound" }, _attrs))} data-v-401a93fc><p class="code" data-v-401a93fc>${ssrInterpolate(((_a = unref(theme2).notFound) == null ? void 0 : _a.code) ?? "404")}</p><h1 class="title" data-v-401a93fc>${ssrInterpolate(((_b = unref(theme2).notFound) == null ? void 0 : _b.title) ?? "PAGE NOT FOUND")}</h1><div class="divider" data-v-401a93fc></div><blockquote class="quote" data-v-401a93fc>${ssrInterpolate(((_c = unref(theme2).notFound) == null ? void 0 : _c.quote) ?? "But if you don't change your direction, and if you keep looking, you may end up where you are heading.")}</blockquote><div class="action" data-v-401a93fc><a class="link"${ssrRenderAttr("href", unref(withBase)(unref(currentLang).link))}${ssrRenderAttr("aria-label", ((_d = unref(theme2).notFound) == null ? void 0 : _d.linkLabel) ?? "go to home")} data-v-401a93fc>${ssrInterpolate(((_e = unref(theme2).notFound) == null ? void 0 : _e.linkText) ?? "Take me home")}</a></div></div>`);
    };
  }
});
const _sfc_setup$14 = _sfc_main$14.setup;
_sfc_main$14.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/NotFound.vue");
  return _sfc_setup$14 ? _sfc_setup$14(props, ctx) : void 0;
};
const NotFound = /* @__PURE__ */ _export_sfc(_sfc_main$14, [["__scopeId", "data-v-401a93fc"]]);
function getSidebar(_sidebar, path) {
  if (Array.isArray(_sidebar))
    return addBase(_sidebar);
  if (_sidebar == null)
    return [];
  path = ensureStartingSlash(path);
  const dir = Object.keys(_sidebar).sort((a, b) => {
    return b.split("/").length - a.split("/").length;
  }).find((dir2) => {
    return path.startsWith(ensureStartingSlash(dir2));
  });
  const sidebar = dir ? _sidebar[dir] : [];
  return Array.isArray(sidebar) ? addBase(sidebar) : addBase(sidebar.items, sidebar.base);
}
function getSidebarGroups(sidebar) {
  const groups = [];
  let lastGroupIndex = 0;
  for (const index in sidebar) {
    const item = sidebar[index];
    if (item.items) {
      lastGroupIndex = groups.push(item);
      continue;
    }
    if (!groups[lastGroupIndex]) {
      groups.push({ items: [] });
    }
    groups[lastGroupIndex].items.push(item);
  }
  return groups;
}
function getFlatSideBarLinks(sidebar) {
  const links = [];
  function recursivelyExtractLinks(items) {
    for (const item of items) {
      if (item.text && item.link) {
        links.push({
          text: item.text,
          link: item.link,
          docFooterText: item.docFooterText
        });
      }
      if (item.items) {
        recursivelyExtractLinks(item.items);
      }
    }
  }
  recursivelyExtractLinks(sidebar);
  return links;
}
function addBase(items, _base) {
  return [...items].map((_item) => {
    const item = { ..._item };
    const base = item.base || _base;
    if (base && item.link)
      item.link = base + item.link;
    if (item.items)
      item.items = addBase(item.items, base);
    return item;
  });
}
function useSidebar() {
  const { frontmatter, page, theme: theme2 } = useData();
  const is960 = useMediaQuery("(min-width: 960px)");
  const isOpen = ref(false);
  const _sidebar = computed(() => {
    const sidebarConfig = theme2.value.sidebar;
    const relativePath = page.value.relativePath;
    return sidebarConfig ? getSidebar(sidebarConfig, relativePath) : [];
  });
  const sidebar = ref(_sidebar.value);
  watch(_sidebar, (next, prev) => {
    if (JSON.stringify(next) !== JSON.stringify(prev))
      sidebar.value = _sidebar.value;
  });
  const hasSidebar = computed(() => {
    return frontmatter.value.sidebar !== false && sidebar.value.length > 0 && frontmatter.value.layout !== "home";
  });
  const leftAside = computed(() => {
    if (hasAside)
      return frontmatter.value.aside == null ? theme2.value.aside === "left" : frontmatter.value.aside === "left";
    return false;
  });
  const hasAside = computed(() => {
    if (frontmatter.value.layout === "home")
      return false;
    if (frontmatter.value.aside != null)
      return !!frontmatter.value.aside;
    return theme2.value.aside !== false;
  });
  const isSidebarEnabled = computed(() => hasSidebar.value && is960.value);
  const sidebarGroups = computed(() => {
    return hasSidebar.value ? getSidebarGroups(sidebar.value) : [];
  });
  function open() {
    isOpen.value = true;
  }
  function close() {
    isOpen.value = false;
  }
  function toggle() {
    isOpen.value ? close() : open();
  }
  return {
    isOpen,
    sidebar,
    sidebarGroups,
    hasSidebar,
    hasAside,
    leftAside,
    isSidebarEnabled,
    open,
    close,
    toggle
  };
}
function useCloseSidebarOnEscape(isOpen, close) {
  let triggerElement;
  watchEffect(() => {
    triggerElement = isOpen.value ? document.activeElement : void 0;
  });
  onMounted(() => {
    window.addEventListener("keyup", onEscape);
  });
  onUnmounted(() => {
    window.removeEventListener("keyup", onEscape);
  });
  function onEscape(e) {
    if (e.key === "Escape" && isOpen.value) {
      close();
      triggerElement == null ? void 0 : triggerElement.focus();
    }
  }
}
function useAside() {
  const { hasSidebar } = useSidebar();
  const is960 = useMediaQuery("(min-width: 960px)");
  const is1280 = useMediaQuery("(min-width: 1280px)");
  const isAsideEnabled = computed(() => {
    if (!is1280.value && !is960.value) {
      return false;
    }
    return hasSidebar.value ? is1280.value : is960.value;
  });
  return {
    isAsideEnabled
  };
}
const ignoreRE = /\b(?:VPBadge|header-anchor|footnote-ref|ignore-header)\b/;
const resolvedHeaders = [];
function resolveTitle(theme2) {
  return typeof theme2.outline === "object" && !Array.isArray(theme2.outline) && theme2.outline.label || theme2.outlineTitle || "On this page";
}
function getHeaders(range) {
  const headers = [
    ...document.querySelectorAll(".VPDoc :where(h1,h2,h3,h4,h5,h6)")
  ].filter((el) => el.id && el.hasChildNodes()).map((el) => {
    const level = Number(el.tagName[1]);
    return {
      element: el,
      title: serializeHeader(el),
      link: "#" + el.id,
      level
    };
  });
  return resolveHeaders(headers, range);
}
function serializeHeader(h2) {
  let ret = "";
  for (const node of h2.childNodes) {
    if (node.nodeType === 1) {
      if (ignoreRE.test(node.className))
        continue;
      ret += node.textContent;
    } else if (node.nodeType === 3) {
      ret += node.textContent;
    }
  }
  return ret.trim();
}
function resolveHeaders(headers, range) {
  if (range === false) {
    return [];
  }
  const levelsRange = (typeof range === "object" && !Array.isArray(range) ? range.level : range) || 2;
  const [high, low] = typeof levelsRange === "number" ? [levelsRange, levelsRange] : levelsRange === "deep" ? [2, 6] : levelsRange;
  return buildTree(headers, high, low);
}
function useActiveAnchor(container, marker) {
  const { isAsideEnabled } = useAside();
  const onScroll = throttleAndDebounce(setActiveLink, 100);
  let prevActiveLink = null;
  onMounted(() => {
    requestAnimationFrame(setActiveLink);
    window.addEventListener("scroll", onScroll);
  });
  onUpdated(() => {
    activateLink(location.hash);
  });
  onUnmounted(() => {
    window.removeEventListener("scroll", onScroll);
  });
  function setActiveLink() {
    if (!isAsideEnabled.value) {
      return;
    }
    const scrollY = window.scrollY;
    const innerHeight = window.innerHeight;
    const offsetHeight = document.body.offsetHeight;
    const isBottom = Math.abs(scrollY + innerHeight - offsetHeight) < 1;
    const headers = resolvedHeaders.map(({ element, link: link2 }) => ({
      link: link2,
      top: getAbsoluteTop(element)
    })).filter(({ top }) => !Number.isNaN(top)).sort((a, b) => a.top - b.top);
    if (!headers.length) {
      activateLink(null);
      return;
    }
    if (scrollY < 1) {
      activateLink(null);
      return;
    }
    if (isBottom) {
      activateLink(headers[headers.length - 1].link);
      return;
    }
    let activeLink = null;
    for (const { link: link2, top } of headers) {
      if (top > scrollY + getScrollOffset() + 4) {
        break;
      }
      activeLink = link2;
    }
    activateLink(activeLink);
  }
  function activateLink(hash) {
    if (prevActiveLink) {
      prevActiveLink.classList.remove("active");
    }
    if (hash == null) {
      prevActiveLink = null;
    } else {
      prevActiveLink = container.value.querySelector(`a[href="${decodeURIComponent(hash)}"]`);
    }
    const activeLink = prevActiveLink;
    if (activeLink) {
      activeLink.classList.add("active");
      marker.value.style.top = activeLink.offsetTop + 39 + "px";
      marker.value.style.opacity = "1";
    } else {
      marker.value.style.top = "33px";
      marker.value.style.opacity = "0";
    }
  }
}
function getAbsoluteTop(element) {
  let offsetTop = 0;
  while (element !== document.body) {
    if (element === null) {
      return NaN;
    }
    offsetTop += element.offsetTop;
    element = element.offsetParent;
  }
  return offsetTop;
}
function buildTree(data2, min, max) {
  resolvedHeaders.length = 0;
  const result = [];
  const stack = [];
  data2.forEach((item) => {
    const node = { ...item, children: [] };
    let parent = stack[stack.length - 1];
    while (parent && parent.level >= node.level) {
      stack.pop();
      parent = stack[stack.length - 1];
    }
    if (node.element.classList.contains("ignore-header") || parent && "shouldIgnore" in parent) {
      stack.push({ level: node.level, shouldIgnore: true });
      return;
    }
    if (node.level > max || node.level < min)
      return;
    resolvedHeaders.push({ element: node.element, link: node.link });
    if (parent)
      parent.children.push(node);
    else
      result.push(node);
    stack.push(node);
  });
  return result;
}
const _sfc_main$13 = /* @__PURE__ */ defineComponent({
  __name: "VPDocOutlineItem",
  __ssrInlineRender: true,
  props: {
    headers: {},
    root: { type: Boolean }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_VPDocOutlineItem = resolveComponent("VPDocOutlineItem", true);
      _push(`<ul${ssrRenderAttrs(mergeProps({
        class: ["VPDocOutlineItem", __props.root ? "root" : "nested"]
      }, _attrs))} data-v-44753bbd><!--[-->`);
      ssrRenderList(__props.headers, ({ children, link: link2, title }) => {
        _push(`<li data-v-44753bbd><a class="outline-link"${ssrRenderAttr("href", link2)}${ssrRenderAttr("title", title)} data-v-44753bbd>${ssrInterpolate(title)}</a>`);
        if (children == null ? void 0 : children.length) {
          _push(ssrRenderComponent(_component_VPDocOutlineItem, { headers: children }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`</li>`);
      });
      _push(`<!--]--></ul>`);
    };
  }
});
const _sfc_setup$13 = _sfc_main$13.setup;
_sfc_main$13.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPDocOutlineItem.vue");
  return _sfc_setup$13 ? _sfc_setup$13(props, ctx) : void 0;
};
const VPDocOutlineItem = /* @__PURE__ */ _export_sfc(_sfc_main$13, [["__scopeId", "data-v-44753bbd"]]);
const _sfc_main$12 = /* @__PURE__ */ defineComponent({
  __name: "VPDocAsideOutline",
  __ssrInlineRender: true,
  setup(__props) {
    const { frontmatter, theme: theme2 } = useData();
    const headers = shallowRef([]);
    onContentUpdated(() => {
      headers.value = getHeaders(frontmatter.value.outline ?? theme2.value.outline);
    });
    const container = ref();
    const marker = ref();
    useActiveAnchor(container, marker);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<nav${ssrRenderAttrs(mergeProps({
        "aria-labelledby": "doc-outline-aria-label",
        class: ["VPDocAsideOutline", { "has-outline": headers.value.length > 0 }],
        ref_key: "container",
        ref: container
      }, _attrs))} data-v-abb7256a><div class="content" data-v-abb7256a><div class="outline-marker" data-v-abb7256a></div><div aria-level="2" class="outline-title" id="doc-outline-aria-label" role="heading" data-v-abb7256a>${ssrInterpolate(unref(resolveTitle)(unref(theme2)))}</div>`);
      _push(ssrRenderComponent(VPDocOutlineItem, {
        headers: headers.value,
        root: true
      }, null, _parent));
      _push(`</div></nav>`);
    };
  }
});
const _sfc_setup$12 = _sfc_main$12.setup;
_sfc_main$12.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPDocAsideOutline.vue");
  return _sfc_setup$12 ? _sfc_setup$12(props, ctx) : void 0;
};
const VPDocAsideOutline = /* @__PURE__ */ _export_sfc(_sfc_main$12, [["__scopeId", "data-v-abb7256a"]]);
const _sfc_main$11 = /* @__PURE__ */ defineComponent({
  __name: "VPDocAsideCarbonAds",
  __ssrInlineRender: true,
  props: {
    carbonAds: {}
  },
  setup(__props) {
    const VPCarbonAds = () => null;
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "VPDocAsideCarbonAds" }, _attrs))}>`);
      _push(ssrRenderComponent(unref(VPCarbonAds), { "carbon-ads": __props.carbonAds }, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup$11 = _sfc_main$11.setup;
_sfc_main$11.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPDocAsideCarbonAds.vue");
  return _sfc_setup$11 ? _sfc_setup$11(props, ctx) : void 0;
};
const _sfc_main$10 = /* @__PURE__ */ defineComponent({
  __name: "VPDocAside",
  __ssrInlineRender: true,
  setup(__props) {
    const { theme: theme2 } = useData();
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "VPDocAside" }, _attrs))} data-v-4c4de3fc>`);
      ssrRenderSlot(_ctx.$slots, "aside-top", {}, null, _push, _parent);
      ssrRenderSlot(_ctx.$slots, "aside-outline-before", {}, null, _push, _parent);
      _push(ssrRenderComponent(VPDocAsideOutline, null, null, _parent));
      ssrRenderSlot(_ctx.$slots, "aside-outline-after", {}, null, _push, _parent);
      _push(`<div class="spacer" data-v-4c4de3fc></div>`);
      ssrRenderSlot(_ctx.$slots, "aside-ads-before", {}, null, _push, _parent);
      if (unref(theme2).carbonAds) {
        _push(ssrRenderComponent(_sfc_main$11, {
          "carbon-ads": unref(theme2).carbonAds
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      ssrRenderSlot(_ctx.$slots, "aside-ads-after", {}, null, _push, _parent);
      ssrRenderSlot(_ctx.$slots, "aside-bottom", {}, null, _push, _parent);
      _push(`</div>`);
    };
  }
});
const _sfc_setup$10 = _sfc_main$10.setup;
_sfc_main$10.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPDocAside.vue");
  return _sfc_setup$10 ? _sfc_setup$10(props, ctx) : void 0;
};
const VPDocAside = /* @__PURE__ */ _export_sfc(_sfc_main$10, [["__scopeId", "data-v-4c4de3fc"]]);
function useEditLink() {
  const { theme: theme2, page } = useData();
  return computed(() => {
    const { text = "Edit this page", pattern = "" } = theme2.value.editLink || {};
    let url;
    if (typeof pattern === "function") {
      url = pattern(page.value);
    } else {
      url = pattern.replace(/:path/g, page.value.filePath);
    }
    return { url, text };
  });
}
function usePrevNext() {
  const { page, theme: theme2, frontmatter } = useData();
  return computed(() => {
    var _a, _b, _c, _d, _e, _f, _g, _h;
    const sidebar = getSidebar(theme2.value.sidebar, page.value.relativePath);
    const links = getFlatSideBarLinks(sidebar);
    const candidates = uniqBy(links, (link2) => link2.link.replace(/[?#].*$/, ""));
    const index = candidates.findIndex((link2) => {
      return isActive(page.value.relativePath, link2.link);
    });
    const hidePrev = ((_a = theme2.value.docFooter) == null ? void 0 : _a.prev) === false && !frontmatter.value.prev || frontmatter.value.prev === false;
    const hideNext = ((_b = theme2.value.docFooter) == null ? void 0 : _b.next) === false && !frontmatter.value.next || frontmatter.value.next === false;
    return {
      prev: hidePrev ? void 0 : {
        text: (typeof frontmatter.value.prev === "string" ? frontmatter.value.prev : typeof frontmatter.value.prev === "object" ? frontmatter.value.prev.text : void 0) ?? ((_c = candidates[index - 1]) == null ? void 0 : _c.docFooterText) ?? ((_d = candidates[index - 1]) == null ? void 0 : _d.text),
        link: (typeof frontmatter.value.prev === "object" ? frontmatter.value.prev.link : void 0) ?? ((_e = candidates[index - 1]) == null ? void 0 : _e.link)
      },
      next: hideNext ? void 0 : {
        text: (typeof frontmatter.value.next === "string" ? frontmatter.value.next : typeof frontmatter.value.next === "object" ? frontmatter.value.next.text : void 0) ?? ((_f = candidates[index + 1]) == null ? void 0 : _f.docFooterText) ?? ((_g = candidates[index + 1]) == null ? void 0 : _g.text),
        link: (typeof frontmatter.value.next === "object" ? frontmatter.value.next.link : void 0) ?? ((_h = candidates[index + 1]) == null ? void 0 : _h.link)
      }
    };
  });
}
function uniqBy(array, keyFn) {
  const seen = /* @__PURE__ */ new Set();
  return array.filter((item) => {
    const k = keyFn(item);
    return seen.has(k) ? false : seen.add(k);
  });
}
const _sfc_main$$ = /* @__PURE__ */ defineComponent({
  __name: "VPLink",
  __ssrInlineRender: true,
  props: {
    tag: {},
    href: {},
    noIcon: { type: Boolean },
    target: {},
    rel: {}
  },
  setup(__props) {
    const props = __props;
    const tag = computed(() => props.tag ?? (props.href ? "a" : "span"));
    const isExternal2 = computed(
      () => props.href && EXTERNAL_URL_RE.test(props.href) || props.target === "_blank"
    );
    return (_ctx, _push, _parent, _attrs) => {
      ssrRenderVNode(_push, createVNode(resolveDynamicComponent(tag.value), mergeProps({
        class: ["VPLink", {
          link: __props.href,
          "vp-external-link-icon": isExternal2.value,
          "no-icon": __props.noIcon
        }],
        href: __props.href ? unref(normalizeLink$1)(__props.href) : void 0,
        target: __props.target ?? (isExternal2.value ? "_blank" : void 0),
        rel: __props.rel ?? (isExternal2.value ? "noreferrer" : void 0)
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            ssrRenderSlot(_ctx.$slots, "default", {}, null, _push2, _parent2, _scopeId);
          } else {
            return [
              renderSlot(_ctx.$slots, "default")
            ];
          }
        }),
        _: 3
      }), _parent);
    };
  }
});
const _sfc_setup$$ = _sfc_main$$.setup;
_sfc_main$$.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPLink.vue");
  return _sfc_setup$$ ? _sfc_setup$$(props, ctx) : void 0;
};
const _sfc_main$_ = /* @__PURE__ */ defineComponent({
  __name: "VPDocFooterLastUpdated",
  __ssrInlineRender: true,
  setup(__props) {
    const { theme: theme2, page, lang } = useData();
    const date = computed(
      () => new Date(page.value.lastUpdated)
    );
    const isoDatetime = computed(() => date.value.toISOString());
    const datetime = ref("");
    onMounted(() => {
      watchEffect(() => {
        var _a, _b, _c;
        datetime.value = new Intl.DateTimeFormat(
          ((_b = (_a = theme2.value.lastUpdated) == null ? void 0 : _a.formatOptions) == null ? void 0 : _b.forceLocale) ? lang.value : void 0,
          ((_c = theme2.value.lastUpdated) == null ? void 0 : _c.formatOptions) ?? {
            dateStyle: "short",
            timeStyle: "short"
          }
        ).format(date.value);
      });
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      _push(`<p${ssrRenderAttrs(mergeProps({ class: "VPLastUpdated" }, _attrs))} data-v-2bef4f1b>${ssrInterpolate(((_a = unref(theme2).lastUpdated) == null ? void 0 : _a.text) || unref(theme2).lastUpdatedText || "Last updated")}: <time${ssrRenderAttr("datetime", isoDatetime.value)} data-v-2bef4f1b>${ssrInterpolate(datetime.value)}</time></p>`);
    };
  }
});
const _sfc_setup$_ = _sfc_main$_.setup;
_sfc_main$_.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPDocFooterLastUpdated.vue");
  return _sfc_setup$_ ? _sfc_setup$_(props, ctx) : void 0;
};
const VPDocFooterLastUpdated = /* @__PURE__ */ _export_sfc(_sfc_main$_, [["__scopeId", "data-v-2bef4f1b"]]);
const _sfc_main$Z = /* @__PURE__ */ defineComponent({
  __name: "VPDocFooter",
  __ssrInlineRender: true,
  setup(__props) {
    const { theme: theme2, page, frontmatter } = useData();
    const editLink = useEditLink();
    const control = usePrevNext();
    const hasEditLink = computed(
      () => theme2.value.editLink && frontmatter.value.editLink !== false
    );
    const hasLastUpdated = computed(() => page.value.lastUpdated);
    const showFooter = computed(
      () => hasEditLink.value || hasLastUpdated.value || control.value.prev || control.value.next
    );
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c, _d;
      if (showFooter.value) {
        _push(`<footer${ssrRenderAttrs(mergeProps({ class: "VPDocFooter" }, _attrs))} data-v-d0fb7722>`);
        ssrRenderSlot(_ctx.$slots, "doc-footer-before", {}, null, _push, _parent);
        if (hasEditLink.value || hasLastUpdated.value) {
          _push(`<div class="edit-info" data-v-d0fb7722>`);
          if (hasEditLink.value) {
            _push(`<div class="edit-link" data-v-d0fb7722>`);
            _push(ssrRenderComponent(_sfc_main$$, {
              class: "edit-link-button",
              href: unref(editLink).url,
              "no-icon": true
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`<span class="vpi-square-pen edit-link-icon" data-v-d0fb7722${_scopeId}></span> ${ssrInterpolate(unref(editLink).text)}`);
                } else {
                  return [
                    createVNode("span", { class: "vpi-square-pen edit-link-icon" }),
                    createTextVNode(" " + toDisplayString(unref(editLink).text), 1)
                  ];
                }
              }),
              _: 1
            }, _parent));
            _push(`</div>`);
          } else {
            _push(`<!---->`);
          }
          if (hasLastUpdated.value) {
            _push(`<div class="last-updated" data-v-d0fb7722>`);
            _push(ssrRenderComponent(VPDocFooterLastUpdated, null, null, _parent));
            _push(`</div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div>`);
        } else {
          _push(`<!---->`);
        }
        if (((_a = unref(control).prev) == null ? void 0 : _a.link) || ((_b = unref(control).next) == null ? void 0 : _b.link)) {
          _push(`<nav class="prev-next" aria-labelledby="doc-footer-aria-label" data-v-d0fb7722><span class="visually-hidden" id="doc-footer-aria-label" data-v-d0fb7722>Pager</span><div class="pager" data-v-d0fb7722>`);
          if ((_c = unref(control).prev) == null ? void 0 : _c.link) {
            _push(ssrRenderComponent(_sfc_main$$, {
              class: "pager-link prev",
              href: unref(control).prev.link
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                var _a2, _b2;
                if (_push2) {
                  _push2(`<span class="desc" data-v-d0fb7722${_scopeId}>${(((_a2 = unref(theme2).docFooter) == null ? void 0 : _a2.prev) || "Previous page") ?? ""}</span><span class="title" data-v-d0fb7722${_scopeId}>${unref(control).prev.text ?? ""}</span>`);
                } else {
                  return [
                    createVNode("span", {
                      class: "desc",
                      innerHTML: ((_b2 = unref(theme2).docFooter) == null ? void 0 : _b2.prev) || "Previous page"
                    }, null, 8, ["innerHTML"]),
                    createVNode("span", {
                      class: "title",
                      innerHTML: unref(control).prev.text
                    }, null, 8, ["innerHTML"])
                  ];
                }
              }),
              _: 1
            }, _parent));
          } else {
            _push(`<!---->`);
          }
          _push(`</div><div class="pager" data-v-d0fb7722>`);
          if ((_d = unref(control).next) == null ? void 0 : _d.link) {
            _push(ssrRenderComponent(_sfc_main$$, {
              class: "pager-link next",
              href: unref(control).next.link
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                var _a2, _b2;
                if (_push2) {
                  _push2(`<span class="desc" data-v-d0fb7722${_scopeId}>${(((_a2 = unref(theme2).docFooter) == null ? void 0 : _a2.next) || "Next page") ?? ""}</span><span class="title" data-v-d0fb7722${_scopeId}>${unref(control).next.text ?? ""}</span>`);
                } else {
                  return [
                    createVNode("span", {
                      class: "desc",
                      innerHTML: ((_b2 = unref(theme2).docFooter) == null ? void 0 : _b2.next) || "Next page"
                    }, null, 8, ["innerHTML"]),
                    createVNode("span", {
                      class: "title",
                      innerHTML: unref(control).next.text
                    }, null, 8, ["innerHTML"])
                  ];
                }
              }),
              _: 1
            }, _parent));
          } else {
            _push(`<!---->`);
          }
          _push(`</div></nav>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</footer>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup$Z = _sfc_main$Z.setup;
_sfc_main$Z.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPDocFooter.vue");
  return _sfc_setup$Z ? _sfc_setup$Z(props, ctx) : void 0;
};
const VPDocFooter = /* @__PURE__ */ _export_sfc(_sfc_main$Z, [["__scopeId", "data-v-d0fb7722"]]);
const _sfc_main$Y = /* @__PURE__ */ defineComponent({
  __name: "VPDoc",
  __ssrInlineRender: true,
  setup(__props) {
    const { theme: theme2 } = useData();
    const route = useRoute();
    const { hasSidebar, hasAside, leftAside } = useSidebar();
    const pageName = computed(
      () => route.path.replace(/[./]+/g, "_").replace(/_html$/, "")
    );
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Content = resolveComponent("Content");
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: ["VPDoc", { "has-sidebar": unref(hasSidebar), "has-aside": unref(hasAside) }]
      }, _attrs))} data-v-e89bba9e>`);
      ssrRenderSlot(_ctx.$slots, "doc-top", {}, null, _push, _parent);
      _push(`<div class="container" data-v-e89bba9e>`);
      if (unref(hasAside)) {
        _push(`<div class="${ssrRenderClass([{ "left-aside": unref(leftAside) }, "aside"])}" data-v-e89bba9e><div class="aside-curtain" data-v-e89bba9e></div><div class="aside-container" data-v-e89bba9e><div class="aside-content" data-v-e89bba9e>`);
        _push(ssrRenderComponent(VPDocAside, null, {
          "aside-top": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "aside-top", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "aside-top", {}, void 0, true)
              ];
            }
          }),
          "aside-bottom": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "aside-bottom", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "aside-bottom", {}, void 0, true)
              ];
            }
          }),
          "aside-outline-before": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "aside-outline-before", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "aside-outline-before", {}, void 0, true)
              ];
            }
          }),
          "aside-outline-after": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "aside-outline-after", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "aside-outline-after", {}, void 0, true)
              ];
            }
          }),
          "aside-ads-before": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "aside-ads-before", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "aside-ads-before", {}, void 0, true)
              ];
            }
          }),
          "aside-ads-after": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "aside-ads-after", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "aside-ads-after", {}, void 0, true)
              ];
            }
          }),
          _: 3
        }, _parent));
        _push(`</div></div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="content" data-v-e89bba9e><div class="content-container" data-v-e89bba9e>`);
      ssrRenderSlot(_ctx.$slots, "doc-before", {}, null, _push, _parent);
      _push(`<main class="main" data-v-e89bba9e>`);
      _push(ssrRenderComponent(_component_Content, {
        class: ["vp-doc", [
          pageName.value,
          unref(theme2).externalLinkIcon && "external-link-icon-enabled"
        ]]
      }, null, _parent));
      _push(`</main>`);
      _push(ssrRenderComponent(VPDocFooter, null, {
        "doc-footer-before": withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            ssrRenderSlot(_ctx.$slots, "doc-footer-before", {}, null, _push2, _parent2, _scopeId);
          } else {
            return [
              renderSlot(_ctx.$slots, "doc-footer-before", {}, void 0, true)
            ];
          }
        }),
        _: 3
      }, _parent));
      ssrRenderSlot(_ctx.$slots, "doc-after", {}, null, _push, _parent);
      _push(`</div></div></div>`);
      ssrRenderSlot(_ctx.$slots, "doc-bottom", {}, null, _push, _parent);
      _push(`</div>`);
    };
  }
});
const _sfc_setup$Y = _sfc_main$Y.setup;
_sfc_main$Y.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPDoc.vue");
  return _sfc_setup$Y ? _sfc_setup$Y(props, ctx) : void 0;
};
const VPDoc = /* @__PURE__ */ _export_sfc(_sfc_main$Y, [["__scopeId", "data-v-e89bba9e"]]);
const _sfc_main$X = /* @__PURE__ */ defineComponent({
  __name: "VPButton",
  __ssrInlineRender: true,
  props: {
    tag: {},
    size: { default: "medium" },
    theme: { default: "brand" },
    text: {},
    href: {},
    target: {},
    rel: {}
  },
  setup(__props) {
    const props = __props;
    const isExternal2 = computed(
      () => props.href && EXTERNAL_URL_RE.test(props.href)
    );
    const component = computed(() => {
      return props.tag || (props.href ? "a" : "button");
    });
    return (_ctx, _push, _parent, _attrs) => {
      ssrRenderVNode(_push, createVNode(resolveDynamicComponent(component.value), mergeProps({
        class: ["VPButton", [__props.size, __props.theme]],
        href: __props.href ? unref(normalizeLink$1)(__props.href) : void 0,
        target: props.target ?? (isExternal2.value ? "_blank" : void 0),
        rel: props.rel ?? (isExternal2.value ? "noreferrer" : void 0)
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(__props.text)}`);
          } else {
            return [
              createTextVNode(toDisplayString(__props.text), 1)
            ];
          }
        }),
        _: 1
      }), _parent);
    };
  }
});
const _sfc_setup$X = _sfc_main$X.setup;
_sfc_main$X.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPButton.vue");
  return _sfc_setup$X ? _sfc_setup$X(props, ctx) : void 0;
};
const VPButton = /* @__PURE__ */ _export_sfc(_sfc_main$X, [["__scopeId", "data-v-78faf56e"]]);
const _sfc_main$W = /* @__PURE__ */ defineComponent({
  ...{ inheritAttrs: false },
  __name: "VPImage",
  __ssrInlineRender: true,
  props: {
    image: {},
    alt: {}
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_VPImage = resolveComponent("VPImage", true);
      if (__props.image) {
        _push(`<!--[-->`);
        if (typeof __props.image === "string" || "src" in __props.image) {
          _push(`<img${ssrRenderAttrs(mergeProps({ class: "VPImage" }, typeof __props.image === "string" ? _ctx.$attrs : { ...__props.image, ..._ctx.$attrs }, {
            src: unref(withBase)(typeof __props.image === "string" ? __props.image : __props.image.src),
            alt: __props.alt ?? (typeof __props.image === "string" ? "" : __props.image.alt || "")
          }))} data-v-8148aad2>`);
        } else {
          _push(`<!--[-->`);
          _push(ssrRenderComponent(_component_VPImage, mergeProps({
            class: "dark",
            image: __props.image.dark,
            alt: __props.image.alt
          }, _ctx.$attrs), null, _parent));
          _push(ssrRenderComponent(_component_VPImage, mergeProps({
            class: "light",
            image: __props.image.light,
            alt: __props.image.alt
          }, _ctx.$attrs), null, _parent));
          _push(`<!--]-->`);
        }
        _push(`<!--]-->`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup$W = _sfc_main$W.setup;
_sfc_main$W.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPImage.vue");
  return _sfc_setup$W ? _sfc_setup$W(props, ctx) : void 0;
};
const VPImage = /* @__PURE__ */ _export_sfc(_sfc_main$W, [["__scopeId", "data-v-8148aad2"]]);
const _sfc_main$V = /* @__PURE__ */ defineComponent({
  __name: "VPHero",
  __ssrInlineRender: true,
  props: {
    name: {},
    text: {},
    tagline: {},
    image: {},
    actions: {}
  },
  setup(__props) {
    const heroImageSlotExists = inject("hero-image-slot-exists");
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: ["VPHero", { "has-image": __props.image || unref(heroImageSlotExists) }]
      }, _attrs))} data-v-66675467><div class="container" data-v-66675467><div class="main" data-v-66675467>`);
      ssrRenderSlot(_ctx.$slots, "home-hero-info-before", {}, null, _push, _parent);
      ssrRenderSlot(_ctx.$slots, "home-hero-info", {}, () => {
        _push(`<h1 class="heading" data-v-66675467>`);
        if (__props.name) {
          _push(`<span class="name clip" data-v-66675467>${__props.name ?? ""}</span>`);
        } else {
          _push(`<!---->`);
        }
        if (__props.text) {
          _push(`<span class="text" data-v-66675467>${__props.text ?? ""}</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</h1>`);
        if (__props.tagline) {
          _push(`<p class="tagline" data-v-66675467>${__props.tagline ?? ""}</p>`);
        } else {
          _push(`<!---->`);
        }
      }, _push, _parent);
      ssrRenderSlot(_ctx.$slots, "home-hero-info-after", {}, null, _push, _parent);
      if (__props.actions) {
        _push(`<div class="actions" data-v-66675467><!--[-->`);
        ssrRenderList(__props.actions, (action) => {
          _push(`<div class="action" data-v-66675467>`);
          _push(ssrRenderComponent(VPButton, {
            tag: "a",
            size: "medium",
            theme: action.theme,
            text: action.text,
            href: action.link,
            target: action.target,
            rel: action.rel
          }, null, _parent));
          _push(`</div>`);
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<!---->`);
      }
      ssrRenderSlot(_ctx.$slots, "home-hero-actions-after", {}, null, _push, _parent);
      _push(`</div>`);
      if (__props.image || unref(heroImageSlotExists)) {
        _push(`<div class="image" data-v-66675467><div class="image-container" data-v-66675467><div class="image-bg" data-v-66675467></div>`);
        ssrRenderSlot(_ctx.$slots, "home-hero-image", {}, () => {
          if (__props.image) {
            _push(ssrRenderComponent(VPImage, {
              class: "image-src",
              image: __props.image
            }, null, _parent));
          } else {
            _push(`<!---->`);
          }
        }, _push, _parent);
        _push(`</div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div>`);
    };
  }
});
const _sfc_setup$V = _sfc_main$V.setup;
_sfc_main$V.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPHero.vue");
  return _sfc_setup$V ? _sfc_setup$V(props, ctx) : void 0;
};
const VPHero = /* @__PURE__ */ _export_sfc(_sfc_main$V, [["__scopeId", "data-v-66675467"]]);
const _sfc_main$U = /* @__PURE__ */ defineComponent({
  __name: "VPHomeHero",
  __ssrInlineRender: true,
  setup(__props) {
    const { frontmatter: fm } = useData();
    return (_ctx, _push, _parent, _attrs) => {
      if (unref(fm).hero) {
        _push(ssrRenderComponent(VPHero, mergeProps({
          class: "VPHomeHero",
          name: unref(fm).hero.name,
          text: unref(fm).hero.text,
          tagline: unref(fm).hero.tagline,
          image: unref(fm).hero.image,
          actions: unref(fm).hero.actions
        }, _attrs), {
          "home-hero-info-before": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "home-hero-info-before", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "home-hero-info-before")
              ];
            }
          }),
          "home-hero-info": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "home-hero-info", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "home-hero-info")
              ];
            }
          }),
          "home-hero-info-after": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "home-hero-info-after", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "home-hero-info-after")
              ];
            }
          }),
          "home-hero-actions-after": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "home-hero-actions-after", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "home-hero-actions-after")
              ];
            }
          }),
          "home-hero-image": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "home-hero-image", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "home-hero-image")
              ];
            }
          }),
          _: 3
        }, _parent));
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup$U = _sfc_main$U.setup;
_sfc_main$U.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPHomeHero.vue");
  return _sfc_setup$U ? _sfc_setup$U(props, ctx) : void 0;
};
const _sfc_main$T = /* @__PURE__ */ defineComponent({
  __name: "VPFeature",
  __ssrInlineRender: true,
  props: {
    icon: {},
    title: {},
    details: {},
    link: {},
    linkText: {},
    rel: {},
    target: {}
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(_sfc_main$$, mergeProps({
        class: "VPFeature",
        href: __props.link,
        rel: __props.rel,
        target: __props.target,
        "no-icon": true,
        tag: __props.link ? "a" : "div"
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<article class="box" data-v-2dd519ea${_scopeId}>`);
            if (typeof __props.icon === "object" && __props.icon.wrap) {
              _push2(`<div class="icon" data-v-2dd519ea${_scopeId}>`);
              _push2(ssrRenderComponent(VPImage, {
                image: __props.icon,
                alt: __props.icon.alt,
                height: __props.icon.height || 48,
                width: __props.icon.width || 48
              }, null, _parent2, _scopeId));
              _push2(`</div>`);
            } else if (typeof __props.icon === "object") {
              _push2(ssrRenderComponent(VPImage, {
                image: __props.icon,
                alt: __props.icon.alt,
                height: __props.icon.height || 48,
                width: __props.icon.width || 48
              }, null, _parent2, _scopeId));
            } else if (__props.icon) {
              _push2(`<div class="icon" data-v-2dd519ea${_scopeId}>${__props.icon ?? ""}</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<h2 class="title" data-v-2dd519ea${_scopeId}>${__props.title ?? ""}</h2>`);
            if (__props.details) {
              _push2(`<p class="details" data-v-2dd519ea${_scopeId}>${__props.details ?? ""}</p>`);
            } else {
              _push2(`<!---->`);
            }
            if (__props.linkText) {
              _push2(`<div class="link-text" data-v-2dd519ea${_scopeId}><p class="link-text-value" data-v-2dd519ea${_scopeId}>${ssrInterpolate(__props.linkText)} <span class="vpi-arrow-right link-text-icon" data-v-2dd519ea${_scopeId}></span></p></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</article>`);
          } else {
            return [
              createVNode("article", { class: "box" }, [
                typeof __props.icon === "object" && __props.icon.wrap ? (openBlock(), createBlock("div", {
                  key: 0,
                  class: "icon"
                }, [
                  createVNode(VPImage, {
                    image: __props.icon,
                    alt: __props.icon.alt,
                    height: __props.icon.height || 48,
                    width: __props.icon.width || 48
                  }, null, 8, ["image", "alt", "height", "width"])
                ])) : typeof __props.icon === "object" ? (openBlock(), createBlock(VPImage, {
                  key: 1,
                  image: __props.icon,
                  alt: __props.icon.alt,
                  height: __props.icon.height || 48,
                  width: __props.icon.width || 48
                }, null, 8, ["image", "alt", "height", "width"])) : __props.icon ? (openBlock(), createBlock("div", {
                  key: 2,
                  class: "icon",
                  innerHTML: __props.icon
                }, null, 8, ["innerHTML"])) : createCommentVNode("", true),
                createVNode("h2", {
                  class: "title",
                  innerHTML: __props.title
                }, null, 8, ["innerHTML"]),
                __props.details ? (openBlock(), createBlock("p", {
                  key: 3,
                  class: "details",
                  innerHTML: __props.details
                }, null, 8, ["innerHTML"])) : createCommentVNode("", true),
                __props.linkText ? (openBlock(), createBlock("div", {
                  key: 4,
                  class: "link-text"
                }, [
                  createVNode("p", { class: "link-text-value" }, [
                    createTextVNode(toDisplayString(__props.linkText) + " ", 1),
                    createVNode("span", { class: "vpi-arrow-right link-text-icon" })
                  ])
                ])) : createCommentVNode("", true)
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
});
const _sfc_setup$T = _sfc_main$T.setup;
_sfc_main$T.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPFeature.vue");
  return _sfc_setup$T ? _sfc_setup$T(props, ctx) : void 0;
};
const VPFeature = /* @__PURE__ */ _export_sfc(_sfc_main$T, [["__scopeId", "data-v-2dd519ea"]]);
const _sfc_main$S = /* @__PURE__ */ defineComponent({
  __name: "VPFeatures",
  __ssrInlineRender: true,
  props: {
    features: {}
  },
  setup(__props) {
    const props = __props;
    const grid = computed(() => {
      const length = props.features.length;
      if (!length) {
        return;
      } else if (length === 2) {
        return "grid-2";
      } else if (length === 3) {
        return "grid-3";
      } else if (length % 3 === 0) {
        return "grid-6";
      } else if (length > 3) {
        return "grid-4";
      }
    });
    return (_ctx, _push, _parent, _attrs) => {
      if (__props.features) {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "VPFeatures" }, _attrs))} data-v-d04df975><div class="container" data-v-d04df975><div class="items" data-v-d04df975><!--[-->`);
        ssrRenderList(__props.features, (feature) => {
          _push(`<div class="${ssrRenderClass([[grid.value], "item"])}" data-v-d04df975>`);
          _push(ssrRenderComponent(VPFeature, {
            icon: feature.icon,
            title: feature.title,
            details: feature.details,
            link: feature.link,
            "link-text": feature.linkText,
            rel: feature.rel,
            target: feature.target
          }, null, _parent));
          _push(`</div>`);
        });
        _push(`<!--]--></div></div></div>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup$S = _sfc_main$S.setup;
_sfc_main$S.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPFeatures.vue");
  return _sfc_setup$S ? _sfc_setup$S(props, ctx) : void 0;
};
const VPFeatures = /* @__PURE__ */ _export_sfc(_sfc_main$S, [["__scopeId", "data-v-d04df975"]]);
const _sfc_main$R = /* @__PURE__ */ defineComponent({
  __name: "VPHomeFeatures",
  __ssrInlineRender: true,
  setup(__props) {
    const { frontmatter: fm } = useData();
    return (_ctx, _push, _parent, _attrs) => {
      if (unref(fm).features) {
        _push(ssrRenderComponent(VPFeatures, mergeProps({
          class: "VPHomeFeatures",
          features: unref(fm).features
        }, _attrs), null, _parent));
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup$R = _sfc_main$R.setup;
_sfc_main$R.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPHomeFeatures.vue");
  return _sfc_setup$R ? _sfc_setup$R(props, ctx) : void 0;
};
const _sfc_main$Q = /* @__PURE__ */ defineComponent({
  __name: "VPHomeContent",
  __ssrInlineRender: true,
  setup(__props) {
    const { width: vw } = useWindowSize({
      initialWidth: 0,
      includeScrollbar: false
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: "vp-doc container",
        style: unref(vw) ? { "--vp-offset": `calc(50% - ${unref(vw) / 2}px)` } : {}
      }, _attrs))} data-v-6266d981>`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</div>`);
    };
  }
});
const _sfc_setup$Q = _sfc_main$Q.setup;
_sfc_main$Q.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPHomeContent.vue");
  return _sfc_setup$Q ? _sfc_setup$Q(props, ctx) : void 0;
};
const VPHomeContent = /* @__PURE__ */ _export_sfc(_sfc_main$Q, [["__scopeId", "data-v-6266d981"]]);
const _sfc_main$P = /* @__PURE__ */ defineComponent({
  __name: "VPHome",
  __ssrInlineRender: true,
  setup(__props) {
    const { frontmatter, theme: theme2 } = useData();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Content = resolveComponent("Content");
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: ["VPHome", {
          "external-link-icon-enabled": unref(theme2).externalLinkIcon
        }]
      }, _attrs))} data-v-138fec73>`);
      ssrRenderSlot(_ctx.$slots, "home-hero-before", {}, null, _push, _parent);
      _push(ssrRenderComponent(_sfc_main$U, null, {
        "home-hero-info-before": withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            ssrRenderSlot(_ctx.$slots, "home-hero-info-before", {}, null, _push2, _parent2, _scopeId);
          } else {
            return [
              renderSlot(_ctx.$slots, "home-hero-info-before", {}, void 0, true)
            ];
          }
        }),
        "home-hero-info": withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            ssrRenderSlot(_ctx.$slots, "home-hero-info", {}, null, _push2, _parent2, _scopeId);
          } else {
            return [
              renderSlot(_ctx.$slots, "home-hero-info", {}, void 0, true)
            ];
          }
        }),
        "home-hero-info-after": withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            ssrRenderSlot(_ctx.$slots, "home-hero-info-after", {}, null, _push2, _parent2, _scopeId);
          } else {
            return [
              renderSlot(_ctx.$slots, "home-hero-info-after", {}, void 0, true)
            ];
          }
        }),
        "home-hero-actions-after": withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            ssrRenderSlot(_ctx.$slots, "home-hero-actions-after", {}, null, _push2, _parent2, _scopeId);
          } else {
            return [
              renderSlot(_ctx.$slots, "home-hero-actions-after", {}, void 0, true)
            ];
          }
        }),
        "home-hero-image": withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            ssrRenderSlot(_ctx.$slots, "home-hero-image", {}, null, _push2, _parent2, _scopeId);
          } else {
            return [
              renderSlot(_ctx.$slots, "home-hero-image", {}, void 0, true)
            ];
          }
        }),
        _: 3
      }, _parent));
      ssrRenderSlot(_ctx.$slots, "home-hero-after", {}, null, _push, _parent);
      ssrRenderSlot(_ctx.$slots, "home-features-before", {}, null, _push, _parent);
      _push(ssrRenderComponent(_sfc_main$R, null, null, _parent));
      ssrRenderSlot(_ctx.$slots, "home-features-after", {}, null, _push, _parent);
      if (unref(frontmatter).markdownStyles !== false) {
        _push(ssrRenderComponent(VPHomeContent, null, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_Content, null, null, _parent2, _scopeId));
            } else {
              return [
                createVNode(_component_Content)
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(ssrRenderComponent(_component_Content, null, null, _parent));
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup$P = _sfc_main$P.setup;
_sfc_main$P.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPHome.vue");
  return _sfc_setup$P ? _sfc_setup$P(props, ctx) : void 0;
};
const VPHome = /* @__PURE__ */ _export_sfc(_sfc_main$P, [["__scopeId", "data-v-138fec73"]]);
const _sfc_main$O = {};
function _sfc_ssrRender$1(_ctx, _push, _parent, _attrs) {
  const _component_Content = resolveComponent("Content");
  _push(`<div${ssrRenderAttrs(mergeProps({ class: "VPPage" }, _attrs))}>`);
  ssrRenderSlot(_ctx.$slots, "page-top", {}, null, _push, _parent);
  _push(ssrRenderComponent(_component_Content, null, null, _parent));
  ssrRenderSlot(_ctx.$slots, "page-bottom", {}, null, _push, _parent);
  _push(`</div>`);
}
const _sfc_setup$O = _sfc_main$O.setup;
_sfc_main$O.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPPage.vue");
  return _sfc_setup$O ? _sfc_setup$O(props, ctx) : void 0;
};
const VPPage = /* @__PURE__ */ _export_sfc(_sfc_main$O, [["ssrRender", _sfc_ssrRender$1]]);
const _sfc_main$N = /* @__PURE__ */ defineComponent({
  __name: "VPContent",
  __ssrInlineRender: true,
  setup(__props) {
    const { page, frontmatter } = useData();
    const { hasSidebar } = useSidebar();
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: ["VPContent", {
          "has-sidebar": unref(hasSidebar),
          "is-home": unref(frontmatter).layout === "home"
        }],
        id: "VPContent"
      }, _attrs))} data-v-b11234e7>`);
      if (unref(page).isNotFound) {
        ssrRenderSlot(_ctx.$slots, "not-found", {}, () => {
          _push(ssrRenderComponent(NotFound, null, null, _parent));
        }, _push, _parent);
      } else if (unref(frontmatter).layout === "page") {
        _push(ssrRenderComponent(VPPage, null, {
          "page-top": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "page-top", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "page-top", {}, void 0, true)
              ];
            }
          }),
          "page-bottom": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "page-bottom", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "page-bottom", {}, void 0, true)
              ];
            }
          }),
          _: 3
        }, _parent));
      } else if (unref(frontmatter).layout === "home") {
        _push(ssrRenderComponent(VPHome, null, {
          "home-hero-before": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "home-hero-before", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "home-hero-before", {}, void 0, true)
              ];
            }
          }),
          "home-hero-info-before": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "home-hero-info-before", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "home-hero-info-before", {}, void 0, true)
              ];
            }
          }),
          "home-hero-info": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "home-hero-info", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "home-hero-info", {}, void 0, true)
              ];
            }
          }),
          "home-hero-info-after": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "home-hero-info-after", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "home-hero-info-after", {}, void 0, true)
              ];
            }
          }),
          "home-hero-actions-after": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "home-hero-actions-after", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "home-hero-actions-after", {}, void 0, true)
              ];
            }
          }),
          "home-hero-image": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "home-hero-image", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "home-hero-image", {}, void 0, true)
              ];
            }
          }),
          "home-hero-after": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "home-hero-after", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "home-hero-after", {}, void 0, true)
              ];
            }
          }),
          "home-features-before": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "home-features-before", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "home-features-before", {}, void 0, true)
              ];
            }
          }),
          "home-features-after": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "home-features-after", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "home-features-after", {}, void 0, true)
              ];
            }
          }),
          _: 3
        }, _parent));
      } else if (unref(frontmatter).layout && unref(frontmatter).layout !== "doc") {
        ssrRenderVNode(_push, createVNode(resolveDynamicComponent(unref(frontmatter).layout), null, null), _parent);
      } else {
        _push(ssrRenderComponent(VPDoc, null, {
          "doc-top": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "doc-top", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "doc-top", {}, void 0, true)
              ];
            }
          }),
          "doc-bottom": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "doc-bottom", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "doc-bottom", {}, void 0, true)
              ];
            }
          }),
          "doc-footer-before": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "doc-footer-before", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "doc-footer-before", {}, void 0, true)
              ];
            }
          }),
          "doc-before": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "doc-before", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "doc-before", {}, void 0, true)
              ];
            }
          }),
          "doc-after": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "doc-after", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "doc-after", {}, void 0, true)
              ];
            }
          }),
          "aside-top": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "aside-top", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "aside-top", {}, void 0, true)
              ];
            }
          }),
          "aside-outline-before": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "aside-outline-before", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "aside-outline-before", {}, void 0, true)
              ];
            }
          }),
          "aside-outline-after": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "aside-outline-after", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "aside-outline-after", {}, void 0, true)
              ];
            }
          }),
          "aside-ads-before": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "aside-ads-before", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "aside-ads-before", {}, void 0, true)
              ];
            }
          }),
          "aside-ads-after": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "aside-ads-after", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "aside-ads-after", {}, void 0, true)
              ];
            }
          }),
          "aside-bottom": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "aside-bottom", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "aside-bottom", {}, void 0, true)
              ];
            }
          }),
          _: 3
        }, _parent));
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup$N = _sfc_main$N.setup;
_sfc_main$N.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPContent.vue");
  return _sfc_setup$N ? _sfc_setup$N(props, ctx) : void 0;
};
const VPContent = /* @__PURE__ */ _export_sfc(_sfc_main$N, [["__scopeId", "data-v-b11234e7"]]);
const _sfc_main$M = /* @__PURE__ */ defineComponent({
  __name: "VPFooter",
  __ssrInlineRender: true,
  setup(__props) {
    const { theme: theme2, frontmatter } = useData();
    const { hasSidebar } = useSidebar();
    return (_ctx, _push, _parent, _attrs) => {
      if (unref(theme2).footer && unref(frontmatter).footer !== false) {
        _push(`<footer${ssrRenderAttrs(mergeProps({
          class: ["VPFooter", { "has-sidebar": unref(hasSidebar) }]
        }, _attrs))} data-v-eb61269d><div class="container" data-v-eb61269d>`);
        if (unref(theme2).footer.message) {
          _push(`<p class="message" data-v-eb61269d>${unref(theme2).footer.message ?? ""}</p>`);
        } else {
          _push(`<!---->`);
        }
        if (unref(theme2).footer.copyright) {
          _push(`<p class="copyright" data-v-eb61269d>${unref(theme2).footer.copyright ?? ""}</p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></footer>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup$M = _sfc_main$M.setup;
_sfc_main$M.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPFooter.vue");
  return _sfc_setup$M ? _sfc_setup$M(props, ctx) : void 0;
};
const VPFooter = /* @__PURE__ */ _export_sfc(_sfc_main$M, [["__scopeId", "data-v-eb61269d"]]);
function useLocalNav() {
  const { theme: theme2, frontmatter } = useData();
  const headers = shallowRef([]);
  const hasLocalNav = computed(() => {
    return headers.value.length > 0;
  });
  onContentUpdated(() => {
    headers.value = getHeaders(frontmatter.value.outline ?? theme2.value.outline);
  });
  return {
    headers,
    hasLocalNav
  };
}
const _sfc_main$L = /* @__PURE__ */ defineComponent({
  __name: "VPLocalNavOutlineDropdown",
  __ssrInlineRender: true,
  props: {
    headers: {},
    navHeight: {}
  },
  setup(__props) {
    const { theme: theme2 } = useData();
    const open = ref(false);
    const vh = ref(0);
    const main = ref();
    ref();
    function closeOnClickOutside(e) {
      var _a;
      if (!((_a = main.value) == null ? void 0 : _a.contains(e.target))) {
        open.value = false;
      }
    }
    watch(open, (value) => {
      if (value) {
        document.addEventListener("click", closeOnClickOutside);
        return;
      }
      document.removeEventListener("click", closeOnClickOutside);
    });
    onKeyStroke("Escape", () => {
      open.value = false;
    });
    onContentUpdated(() => {
      open.value = false;
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: "VPLocalNavOutlineDropdown",
        style: { "--vp-vh": vh.value + "px" },
        ref_key: "main",
        ref: main
      }, _attrs))} data-v-cf000884>`);
      if (__props.headers.length > 0) {
        _push(`<button class="${ssrRenderClass({ open: open.value })}" data-v-cf000884><span class="menu-text" data-v-cf000884>${ssrInterpolate(unref(resolveTitle)(unref(theme2)))}</span><span class="vpi-chevron-right icon" data-v-cf000884></span></button>`);
      } else {
        _push(`<button data-v-cf000884>${ssrInterpolate(unref(theme2).returnToTopLabel || "Return to top")}</button>`);
      }
      if (open.value) {
        _push(`<div class="items" data-v-cf000884><div class="header" data-v-cf000884><a class="top-link" href="#" data-v-cf000884>${ssrInterpolate(unref(theme2).returnToTopLabel || "Return to top")}</a></div><div class="outline" data-v-cf000884>`);
        _push(ssrRenderComponent(VPDocOutlineItem, { headers: __props.headers }, null, _parent));
        _push(`</div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup$L = _sfc_main$L.setup;
_sfc_main$L.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPLocalNavOutlineDropdown.vue");
  return _sfc_setup$L ? _sfc_setup$L(props, ctx) : void 0;
};
const VPLocalNavOutlineDropdown = /* @__PURE__ */ _export_sfc(_sfc_main$L, [["__scopeId", "data-v-cf000884"]]);
const _sfc_main$K = /* @__PURE__ */ defineComponent({
  __name: "VPLocalNav",
  __ssrInlineRender: true,
  props: {
    open: { type: Boolean }
  },
  emits: ["open-menu"],
  setup(__props) {
    const { theme: theme2, frontmatter } = useData();
    const { hasSidebar } = useSidebar();
    const { headers } = useLocalNav();
    const { y } = useWindowScroll();
    const navHeight = ref(0);
    onMounted(() => {
      navHeight.value = parseInt(
        getComputedStyle(document.documentElement).getPropertyValue(
          "--vp-nav-height"
        )
      );
    });
    onContentUpdated(() => {
      headers.value = getHeaders(frontmatter.value.outline ?? theme2.value.outline);
    });
    const empty = computed(() => {
      return headers.value.length === 0;
    });
    const emptyAndNoSidebar = computed(() => {
      return empty.value && !hasSidebar.value;
    });
    const classes = computed(() => {
      return {
        VPLocalNav: true,
        "has-sidebar": hasSidebar.value,
        empty: empty.value,
        fixed: emptyAndNoSidebar.value
      };
    });
    return (_ctx, _push, _parent, _attrs) => {
      if (unref(frontmatter).layout !== "home" && (!emptyAndNoSidebar.value || unref(y) >= navHeight.value)) {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: classes.value }, _attrs))} data-v-fa75a170><div class="container" data-v-fa75a170>`);
        if (unref(hasSidebar)) {
          _push(`<button class="menu"${ssrRenderAttr("aria-expanded", __props.open)} aria-controls="VPSidebarNav" data-v-fa75a170><span class="vpi-align-left menu-icon" data-v-fa75a170></span><span class="menu-text" data-v-fa75a170>${ssrInterpolate(unref(theme2).sidebarMenuLabel || "Menu")}</span></button>`);
        } else {
          _push(`<!---->`);
        }
        _push(ssrRenderComponent(VPLocalNavOutlineDropdown, {
          headers: unref(headers),
          navHeight: navHeight.value
        }, null, _parent));
        _push(`</div></div>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup$K = _sfc_main$K.setup;
_sfc_main$K.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPLocalNav.vue");
  return _sfc_setup$K ? _sfc_setup$K(props, ctx) : void 0;
};
const VPLocalNav = /* @__PURE__ */ _export_sfc(_sfc_main$K, [["__scopeId", "data-v-fa75a170"]]);
function useNav() {
  const isScreenOpen = ref(false);
  function openScreen() {
    isScreenOpen.value = true;
    window.addEventListener("resize", closeScreenOnTabletWindow);
  }
  function closeScreen() {
    isScreenOpen.value = false;
    window.removeEventListener("resize", closeScreenOnTabletWindow);
  }
  function toggleScreen() {
    isScreenOpen.value ? closeScreen() : openScreen();
  }
  function closeScreenOnTabletWindow() {
    window.outerWidth >= 768 && closeScreen();
  }
  const route = useRoute();
  watch(() => route.path, closeScreen);
  return {
    isScreenOpen,
    openScreen,
    closeScreen,
    toggleScreen
  };
}
const _sfc_main$J = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
  _push(`<button${ssrRenderAttrs(mergeProps({
    class: "VPSwitch",
    type: "button",
    role: "switch"
  }, _attrs))} data-v-d5494aa5><span class="check" data-v-d5494aa5>`);
  if (_ctx.$slots.default) {
    _push(`<span class="icon" data-v-d5494aa5>`);
    ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
    _push(`</span>`);
  } else {
    _push(`<!---->`);
  }
  _push(`</span></button>`);
}
const _sfc_setup$J = _sfc_main$J.setup;
_sfc_main$J.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPSwitch.vue");
  return _sfc_setup$J ? _sfc_setup$J(props, ctx) : void 0;
};
const VPSwitch = /* @__PURE__ */ _export_sfc(_sfc_main$J, [["ssrRender", _sfc_ssrRender], ["__scopeId", "data-v-d5494aa5"]]);
const _sfc_main$I = /* @__PURE__ */ defineComponent({
  __name: "VPSwitchAppearance",
  __ssrInlineRender: true,
  setup(__props) {
    const { isDark, theme: theme2 } = useData();
    const toggleAppearance = inject("toggle-appearance", () => {
      isDark.value = !isDark.value;
    });
    const switchTitle = ref("");
    watchPostEffect(() => {
      switchTitle.value = isDark.value ? theme2.value.lightModeSwitchTitle || "Switch to light theme" : theme2.value.darkModeSwitchTitle || "Switch to dark theme";
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(VPSwitch, mergeProps({
        title: switchTitle.value,
        class: "VPSwitchAppearance",
        "aria-checked": unref(isDark),
        onClick: unref(toggleAppearance)
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="vpi-sun sun" data-v-66ebaa9a${_scopeId}></span><span class="vpi-moon moon" data-v-66ebaa9a${_scopeId}></span>`);
          } else {
            return [
              createVNode("span", { class: "vpi-sun sun" }),
              createVNode("span", { class: "vpi-moon moon" })
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
});
const _sfc_setup$I = _sfc_main$I.setup;
_sfc_main$I.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPSwitchAppearance.vue");
  return _sfc_setup$I ? _sfc_setup$I(props, ctx) : void 0;
};
const VPSwitchAppearance = /* @__PURE__ */ _export_sfc(_sfc_main$I, [["__scopeId", "data-v-66ebaa9a"]]);
const _sfc_main$H = /* @__PURE__ */ defineComponent({
  __name: "VPNavBarAppearance",
  __ssrInlineRender: true,
  setup(__props) {
    const { site } = useData();
    return (_ctx, _push, _parent, _attrs) => {
      if (unref(site).appearance && unref(site).appearance !== "force-dark" && unref(site).appearance !== "force-auto") {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "VPNavBarAppearance" }, _attrs))} data-v-20a8d27b>`);
        _push(ssrRenderComponent(VPSwitchAppearance, null, null, _parent));
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup$H = _sfc_main$H.setup;
_sfc_main$H.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPNavBarAppearance.vue");
  return _sfc_setup$H ? _sfc_setup$H(props, ctx) : void 0;
};
const VPNavBarAppearance = /* @__PURE__ */ _export_sfc(_sfc_main$H, [["__scopeId", "data-v-20a8d27b"]]);
const focusedElement = ref();
let active = false;
let listeners = 0;
function useFlyout(options) {
  const focus = ref(false);
  if (inBrowser) {
    !active && activateFocusTracking();
    listeners++;
    const unwatch = watch(focusedElement, (el) => {
      var _a, _b, _c;
      if (el === options.el.value || ((_a = options.el.value) == null ? void 0 : _a.contains(el))) {
        focus.value = true;
        (_b = options.onFocus) == null ? void 0 : _b.call(options);
      } else {
        focus.value = false;
        (_c = options.onBlur) == null ? void 0 : _c.call(options);
      }
    });
    onUnmounted(() => {
      unwatch();
      listeners--;
      if (!listeners) {
        deactivateFocusTracking();
      }
    });
  }
  return readonly(focus);
}
function activateFocusTracking() {
  document.addEventListener("focusin", handleFocusIn);
  active = true;
  focusedElement.value = document.activeElement;
}
function deactivateFocusTracking() {
  document.removeEventListener("focusin", handleFocusIn);
}
function handleFocusIn() {
  focusedElement.value = document.activeElement;
}
const _sfc_main$G = /* @__PURE__ */ defineComponent({
  __name: "VPMenuLink",
  __ssrInlineRender: true,
  props: {
    item: {}
  },
  setup(__props) {
    const { page } = useData();
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "VPMenuLink" }, _attrs))} data-v-f18f2fc4>`);
      _push(ssrRenderComponent(_sfc_main$$, {
        class: {
          active: unref(isActive)(
            unref(page).relativePath,
            __props.item.activeMatch || __props.item.link,
            !!__props.item.activeMatch
          )
        },
        href: __props.item.link,
        target: __props.item.target,
        rel: __props.item.rel,
        "no-icon": __props.item.noIcon
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span data-v-f18f2fc4${_scopeId}>${__props.item.text ?? ""}</span>`);
          } else {
            return [
              createVNode("span", {
                innerHTML: __props.item.text
              }, null, 8, ["innerHTML"])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup$G = _sfc_main$G.setup;
_sfc_main$G.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPMenuLink.vue");
  return _sfc_setup$G ? _sfc_setup$G(props, ctx) : void 0;
};
const VPMenuLink = /* @__PURE__ */ _export_sfc(_sfc_main$G, [["__scopeId", "data-v-f18f2fc4"]]);
const _sfc_main$F = /* @__PURE__ */ defineComponent({
  __name: "VPMenuGroup",
  __ssrInlineRender: true,
  props: {
    text: {},
    items: {}
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "VPMenuGroup" }, _attrs))} data-v-33ab74c7>`);
      if (__props.text) {
        _push(`<p class="title" data-v-33ab74c7>${ssrInterpolate(__props.text)}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<!--[-->`);
      ssrRenderList(__props.items, (item) => {
        _push(`<!--[-->`);
        if ("link" in item) {
          _push(ssrRenderComponent(VPMenuLink, { item }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`<!--]-->`);
      });
      _push(`<!--]--></div>`);
    };
  }
});
const _sfc_setup$F = _sfc_main$F.setup;
_sfc_main$F.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPMenuGroup.vue");
  return _sfc_setup$F ? _sfc_setup$F(props, ctx) : void 0;
};
const VPMenuGroup = /* @__PURE__ */ _export_sfc(_sfc_main$F, [["__scopeId", "data-v-33ab74c7"]]);
const _sfc_main$E = /* @__PURE__ */ defineComponent({
  __name: "VPMenu",
  __ssrInlineRender: true,
  props: {
    items: {}
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "VPMenu" }, _attrs))} data-v-bd00ff3e>`);
      if (__props.items) {
        _push(`<div class="items" data-v-bd00ff3e><!--[-->`);
        ssrRenderList(__props.items, (item) => {
          _push(`<!--[-->`);
          if ("link" in item) {
            _push(ssrRenderComponent(VPMenuLink, { item }, null, _parent));
          } else if ("component" in item) {
            ssrRenderVNode(_push, createVNode(resolveDynamicComponent(item.component), mergeProps({ ref_for: true }, item.props), null), _parent);
          } else {
            _push(ssrRenderComponent(VPMenuGroup, {
              text: item.text,
              items: item.items
            }, null, _parent));
          }
          _push(`<!--]-->`);
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<!---->`);
      }
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</div>`);
    };
  }
});
const _sfc_setup$E = _sfc_main$E.setup;
_sfc_main$E.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPMenu.vue");
  return _sfc_setup$E ? _sfc_setup$E(props, ctx) : void 0;
};
const VPMenu = /* @__PURE__ */ _export_sfc(_sfc_main$E, [["__scopeId", "data-v-bd00ff3e"]]);
const _sfc_main$D = /* @__PURE__ */ defineComponent({
  __name: "VPFlyout",
  __ssrInlineRender: true,
  props: {
    icon: {},
    button: {},
    label: {},
    items: {}
  },
  setup(__props) {
    const open = ref(false);
    const el = ref();
    useFlyout({ el, onBlur });
    function onBlur() {
      open.value = false;
    }
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: "VPFlyout",
        ref_key: "el",
        ref: el
      }, _attrs))} data-v-9bc45edb><button type="button" class="button" aria-haspopup="true"${ssrRenderAttr("aria-expanded", open.value)}${ssrRenderAttr("aria-label", __props.label)} data-v-9bc45edb>`);
      if (__props.button || __props.icon) {
        _push(`<span class="text" data-v-9bc45edb>`);
        if (__props.icon) {
          _push(`<span class="${ssrRenderClass([__props.icon, "option-icon"])}" data-v-9bc45edb></span>`);
        } else {
          _push(`<!---->`);
        }
        if (__props.button) {
          _push(`<span data-v-9bc45edb>${__props.button ?? ""}</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<span class="vpi-chevron-down text-icon" data-v-9bc45edb></span></span>`);
      } else {
        _push(`<span class="vpi-more-horizontal icon" data-v-9bc45edb></span>`);
      }
      _push(`</button><div class="menu" data-v-9bc45edb>`);
      _push(ssrRenderComponent(VPMenu, { items: __props.items }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            ssrRenderSlot(_ctx.$slots, "default", {}, null, _push2, _parent2, _scopeId);
          } else {
            return [
              renderSlot(_ctx.$slots, "default", {}, void 0, true)
            ];
          }
        }),
        _: 3
      }, _parent));
      _push(`</div></div>`);
    };
  }
});
const _sfc_setup$D = _sfc_main$D.setup;
_sfc_main$D.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPFlyout.vue");
  return _sfc_setup$D ? _sfc_setup$D(props, ctx) : void 0;
};
const VPFlyout = /* @__PURE__ */ _export_sfc(_sfc_main$D, [["__scopeId", "data-v-9bc45edb"]]);
const _sfc_main$C = /* @__PURE__ */ defineComponent({
  __name: "VPSocialLink",
  __ssrInlineRender: true,
  props: {
    icon: {},
    link: {},
    ariaLabel: {}
  },
  setup(__props) {
    var _a;
    const props = __props;
    const el = ref();
    onMounted(async () => {
      var _a2;
      await nextTick();
      const span = (_a2 = el.value) == null ? void 0 : _a2.children[0];
      if (span instanceof HTMLElement && span.className.startsWith("vpi-social-") && (getComputedStyle(span).maskImage || getComputedStyle(span).webkitMaskImage) === "none") {
        span.style.setProperty(
          "--icon",
          `url('https://api.iconify.design/simple-icons/${props.icon}.svg')`
        );
      }
    });
    const svg = computed(() => {
      if (typeof props.icon === "object") return props.icon.svg;
      return `<span class="vpi-social-${props.icon}"></span>`;
    });
    {
      typeof props.icon === "string" && ((_a = useSSRContext()) == null ? void 0 : _a.vpSocialIcons.add(props.icon));
    }
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<a${ssrRenderAttrs(mergeProps({
        ref_key: "el",
        ref: el,
        class: "VPSocialLink no-icon",
        href: __props.link,
        "aria-label": __props.ariaLabel ?? (typeof __props.icon === "string" ? __props.icon : ""),
        target: "_blank",
        rel: "noopener"
      }, _attrs))} data-v-645aa1cc>${svg.value ?? ""}</a>`);
    };
  }
});
const _sfc_setup$C = _sfc_main$C.setup;
_sfc_main$C.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPSocialLink.vue");
  return _sfc_setup$C ? _sfc_setup$C(props, ctx) : void 0;
};
const VPSocialLink = /* @__PURE__ */ _export_sfc(_sfc_main$C, [["__scopeId", "data-v-645aa1cc"]]);
const _sfc_main$B = /* @__PURE__ */ defineComponent({
  __name: "VPSocialLinks",
  __ssrInlineRender: true,
  props: {
    links: {}
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "VPSocialLinks" }, _attrs))} data-v-a896609d><!--[-->`);
      ssrRenderList(__props.links, ({ link: link2, icon, ariaLabel }) => {
        _push(ssrRenderComponent(VPSocialLink, {
          key: link2,
          icon,
          link: link2,
          ariaLabel
        }, null, _parent));
      });
      _push(`<!--]--></div>`);
    };
  }
});
const _sfc_setup$B = _sfc_main$B.setup;
_sfc_main$B.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPSocialLinks.vue");
  return _sfc_setup$B ? _sfc_setup$B(props, ctx) : void 0;
};
const VPSocialLinks = /* @__PURE__ */ _export_sfc(_sfc_main$B, [["__scopeId", "data-v-a896609d"]]);
const _sfc_main$A = /* @__PURE__ */ defineComponent({
  __name: "VPNavBarExtra",
  __ssrInlineRender: true,
  setup(__props) {
    const { site, theme: theme2 } = useData();
    const { localeLinks, currentLang } = useLangs({ correspondingLink: true });
    const hasExtraContent = computed(
      () => localeLinks.value.length && currentLang.value.label || site.value.appearance || theme2.value.socialLinks
    );
    return (_ctx, _push, _parent, _attrs) => {
      if (hasExtraContent.value) {
        _push(ssrRenderComponent(VPFlyout, mergeProps({
          class: "VPNavBarExtra",
          label: "extra navigation"
        }, _attrs), {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              if (unref(localeLinks).length && unref(currentLang).label) {
                _push2(`<div class="group translations" data-v-6e688020${_scopeId}><p class="trans-title" data-v-6e688020${_scopeId}>${ssrInterpolate(unref(currentLang).label)}</p><!--[-->`);
                ssrRenderList(unref(localeLinks), (locale) => {
                  _push2(ssrRenderComponent(VPMenuLink, { item: locale }, null, _parent2, _scopeId));
                });
                _push2(`<!--]--></div>`);
              } else {
                _push2(`<!---->`);
              }
              if (unref(site).appearance && unref(site).appearance !== "force-dark" && unref(site).appearance !== "force-auto") {
                _push2(`<div class="group" data-v-6e688020${_scopeId}><div class="item appearance" data-v-6e688020${_scopeId}><p class="label" data-v-6e688020${_scopeId}>${ssrInterpolate(unref(theme2).darkModeSwitchLabel || "Appearance")}</p><div class="appearance-action" data-v-6e688020${_scopeId}>`);
                _push2(ssrRenderComponent(VPSwitchAppearance, null, null, _parent2, _scopeId));
                _push2(`</div></div></div>`);
              } else {
                _push2(`<!---->`);
              }
              if (unref(theme2).socialLinks) {
                _push2(`<div class="group" data-v-6e688020${_scopeId}><div class="item social-links" data-v-6e688020${_scopeId}>`);
                _push2(ssrRenderComponent(VPSocialLinks, {
                  class: "social-links-list",
                  links: unref(theme2).socialLinks
                }, null, _parent2, _scopeId));
                _push2(`</div></div>`);
              } else {
                _push2(`<!---->`);
              }
            } else {
              return [
                unref(localeLinks).length && unref(currentLang).label ? (openBlock(), createBlock("div", {
                  key: 0,
                  class: "group translations"
                }, [
                  createVNode("p", { class: "trans-title" }, toDisplayString(unref(currentLang).label), 1),
                  (openBlock(true), createBlock(Fragment, null, renderList(unref(localeLinks), (locale) => {
                    return openBlock(), createBlock(VPMenuLink, {
                      key: locale.link,
                      item: locale
                    }, null, 8, ["item"]);
                  }), 128))
                ])) : createCommentVNode("", true),
                unref(site).appearance && unref(site).appearance !== "force-dark" && unref(site).appearance !== "force-auto" ? (openBlock(), createBlock("div", {
                  key: 1,
                  class: "group"
                }, [
                  createVNode("div", { class: "item appearance" }, [
                    createVNode("p", { class: "label" }, toDisplayString(unref(theme2).darkModeSwitchLabel || "Appearance"), 1),
                    createVNode("div", { class: "appearance-action" }, [
                      createVNode(VPSwitchAppearance)
                    ])
                  ])
                ])) : createCommentVNode("", true),
                unref(theme2).socialLinks ? (openBlock(), createBlock("div", {
                  key: 2,
                  class: "group"
                }, [
                  createVNode("div", { class: "item social-links" }, [
                    createVNode(VPSocialLinks, {
                      class: "social-links-list",
                      links: unref(theme2).socialLinks
                    }, null, 8, ["links"])
                  ])
                ])) : createCommentVNode("", true)
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup$A = _sfc_main$A.setup;
_sfc_main$A.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPNavBarExtra.vue");
  return _sfc_setup$A ? _sfc_setup$A(props, ctx) : void 0;
};
const VPNavBarExtra = /* @__PURE__ */ _export_sfc(_sfc_main$A, [["__scopeId", "data-v-6e688020"]]);
const _sfc_main$z = /* @__PURE__ */ defineComponent({
  __name: "VPNavBarHamburger",
  __ssrInlineRender: true,
  props: {
    active: { type: Boolean }
  },
  emits: ["click"],
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<button${ssrRenderAttrs(mergeProps({
        type: "button",
        class: ["VPNavBarHamburger", { active: __props.active }],
        "aria-label": "mobile navigation",
        "aria-expanded": __props.active,
        "aria-controls": "VPNavScreen"
      }, _attrs))} data-v-e9949870><span class="container" data-v-e9949870><span class="top" data-v-e9949870></span><span class="middle" data-v-e9949870></span><span class="bottom" data-v-e9949870></span></span></button>`);
    };
  }
});
const _sfc_setup$z = _sfc_main$z.setup;
_sfc_main$z.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPNavBarHamburger.vue");
  return _sfc_setup$z ? _sfc_setup$z(props, ctx) : void 0;
};
const VPNavBarHamburger = /* @__PURE__ */ _export_sfc(_sfc_main$z, [["__scopeId", "data-v-e9949870"]]);
const _sfc_main$y = /* @__PURE__ */ defineComponent({
  __name: "VPNavBarMenuLink",
  __ssrInlineRender: true,
  props: {
    item: {}
  },
  setup(__props) {
    const { page } = useData();
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(_sfc_main$$, mergeProps({
        class: {
          VPNavBarMenuLink: true,
          active: unref(isActive)(
            unref(page).relativePath,
            __props.item.activeMatch || __props.item.link,
            !!__props.item.activeMatch
          )
        },
        href: __props.item.link,
        target: __props.item.target,
        rel: __props.item.rel,
        "no-icon": __props.item.noIcon,
        tabindex: "0"
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span data-v-c2151f92${_scopeId}>${__props.item.text ?? ""}</span>`);
          } else {
            return [
              createVNode("span", {
                innerHTML: __props.item.text
              }, null, 8, ["innerHTML"])
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
});
const _sfc_setup$y = _sfc_main$y.setup;
_sfc_main$y.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPNavBarMenuLink.vue");
  return _sfc_setup$y ? _sfc_setup$y(props, ctx) : void 0;
};
const VPNavBarMenuLink = /* @__PURE__ */ _export_sfc(_sfc_main$y, [["__scopeId", "data-v-c2151f92"]]);
const _sfc_main$x = /* @__PURE__ */ defineComponent({
  __name: "VPNavBarMenuGroup",
  __ssrInlineRender: true,
  props: {
    item: {}
  },
  setup(__props) {
    const props = __props;
    const { page } = useData();
    const isChildActive = (navItem) => {
      if ("component" in navItem) return false;
      if ("link" in navItem) {
        return isActive(
          page.value.relativePath,
          navItem.link,
          !!props.item.activeMatch
        );
      }
      return navItem.items.some(isChildActive);
    };
    const childrenActive = computed(() => isChildActive(props.item));
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(VPFlyout, mergeProps({
        class: {
          VPNavBarMenuGroup: true,
          active: unref(isActive)(unref(page).relativePath, __props.item.activeMatch, !!__props.item.activeMatch) || childrenActive.value
        },
        button: __props.item.text,
        items: __props.item.items
      }, _attrs), null, _parent));
    };
  }
});
const _sfc_setup$x = _sfc_main$x.setup;
_sfc_main$x.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPNavBarMenuGroup.vue");
  return _sfc_setup$x ? _sfc_setup$x(props, ctx) : void 0;
};
const _sfc_main$w = /* @__PURE__ */ defineComponent({
  __name: "VPNavBarMenu",
  __ssrInlineRender: true,
  setup(__props) {
    const { theme: theme2 } = useData();
    return (_ctx, _push, _parent, _attrs) => {
      if (unref(theme2).nav) {
        _push(`<nav${ssrRenderAttrs(mergeProps({
          "aria-labelledby": "main-nav-aria-label",
          class: "VPNavBarMenu"
        }, _attrs))} data-v-9fbc1c8d><span id="main-nav-aria-label" class="visually-hidden" data-v-9fbc1c8d> Main Navigation </span><!--[-->`);
        ssrRenderList(unref(theme2).nav, (item) => {
          _push(`<!--[-->`);
          if ("link" in item) {
            _push(ssrRenderComponent(VPNavBarMenuLink, { item }, null, _parent));
          } else if ("component" in item) {
            ssrRenderVNode(_push, createVNode(resolveDynamicComponent(item.component), mergeProps({ ref_for: true }, item.props), null), _parent);
          } else {
            _push(ssrRenderComponent(_sfc_main$x, { item }, null, _parent));
          }
          _push(`<!--]-->`);
        });
        _push(`<!--]--></nav>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup$w = _sfc_main$w.setup;
_sfc_main$w.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPNavBarMenu.vue");
  return _sfc_setup$w ? _sfc_setup$w(props, ctx) : void 0;
};
const VPNavBarMenu = /* @__PURE__ */ _export_sfc(_sfc_main$w, [["__scopeId", "data-v-9fbc1c8d"]]);
function createSearchTranslate(defaultTranslations) {
  const { localeIndex, theme: theme2 } = useData();
  function translate(key) {
    var _a, _b, _c;
    const keyPath = key.split(".");
    const themeObject = (_a = theme2.value.search) == null ? void 0 : _a.options;
    const isObject = themeObject && typeof themeObject === "object";
    const locales = isObject && ((_c = (_b = themeObject.locales) == null ? void 0 : _b[localeIndex.value]) == null ? void 0 : _c.translations) || null;
    const translations = isObject && themeObject.translations || null;
    let localeResult = locales;
    let translationResult = translations;
    let defaultResult = defaultTranslations;
    const lastKey = keyPath.pop();
    for (const k of keyPath) {
      let fallbackResult = null;
      const foundInFallback = defaultResult == null ? void 0 : defaultResult[k];
      if (foundInFallback) {
        fallbackResult = defaultResult = foundInFallback;
      }
      const foundInTranslation = translationResult == null ? void 0 : translationResult[k];
      if (foundInTranslation) {
        fallbackResult = translationResult = foundInTranslation;
      }
      const foundInLocale = localeResult == null ? void 0 : localeResult[k];
      if (foundInLocale) {
        fallbackResult = localeResult = foundInLocale;
      }
      if (!foundInFallback) {
        defaultResult = fallbackResult;
      }
      if (!foundInTranslation) {
        translationResult = fallbackResult;
      }
      if (!foundInLocale) {
        localeResult = fallbackResult;
      }
    }
    return (localeResult == null ? void 0 : localeResult[lastKey]) ?? (translationResult == null ? void 0 : translationResult[lastKey]) ?? (defaultResult == null ? void 0 : defaultResult[lastKey]) ?? "";
  }
  return translate;
}
const _sfc_main$v = /* @__PURE__ */ defineComponent({
  __name: "VPNavBarSearchButton",
  __ssrInlineRender: true,
  setup(__props) {
    const defaultTranslations = {
      button: {
        buttonText: "Search",
        buttonAriaLabel: "Search"
      }
    };
    const translate = createSearchTranslate(defaultTranslations);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<button${ssrRenderAttrs(mergeProps({
        type: "button",
        class: "DocSearch DocSearch-Button",
        "aria-label": unref(translate)("button.buttonAriaLabel")
      }, _attrs))}><span class="DocSearch-Button-Container"><span class="vp-icon DocSearch-Search-Icon"></span><span class="DocSearch-Button-Placeholder">${ssrInterpolate(unref(translate)("button.buttonText"))}</span></span><span class="DocSearch-Button-Keys"><kbd class="DocSearch-Button-Key"></kbd><kbd class="DocSearch-Button-Key">K</kbd></span></button>`);
    };
  }
});
const _sfc_setup$v = _sfc_main$v.setup;
_sfc_main$v.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPNavBarSearchButton.vue");
  return _sfc_setup$v ? _sfc_setup$v(props, ctx) : void 0;
};
const _sfc_main$u = /* @__PURE__ */ defineComponent({
  __name: "VPNavBarSearch",
  __ssrInlineRender: true,
  setup(__props) {
    const VPLocalSearchBox = () => null;
    const VPAlgoliaSearchBox = () => null;
    const { theme: theme2 } = useData();
    const loaded = ref(false);
    const actuallyLoaded = ref(false);
    onMounted(() => {
      {
        return;
      }
    });
    function load() {
      if (!loaded.value) {
        loaded.value = true;
        setTimeout(poll, 16);
      }
    }
    function poll() {
      const e = new Event("keydown");
      e.key = "k";
      e.metaKey = true;
      window.dispatchEvent(e);
      setTimeout(() => {
        if (!document.querySelector(".DocSearch-Modal")) {
          poll();
        }
      }, 16);
    }
    const showSearch = ref(false);
    const provider = "";
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "VPNavBarSearch" }, _attrs))}>`);
      if (unref(provider) === "local") {
        _push(`<!--[-->`);
        if (showSearch.value) {
          _push(ssrRenderComponent(unref(VPLocalSearchBox), {
            onClose: ($event) => showSearch.value = false
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`<div id="local-search">`);
        _push(ssrRenderComponent(_sfc_main$v, {
          onClick: ($event) => showSearch.value = true
        }, null, _parent));
        _push(`</div><!--]-->`);
      } else if (unref(provider) === "algolia") {
        _push(`<!--[-->`);
        if (loaded.value) {
          _push(ssrRenderComponent(unref(VPAlgoliaSearchBox), {
            algolia: ((_a = unref(theme2).search) == null ? void 0 : _a.options) ?? unref(theme2).algolia,
            onVnodeBeforeMount: ($event) => actuallyLoaded.value = true
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        if (!actuallyLoaded.value) {
          _push(`<div id="docsearch">`);
          _push(ssrRenderComponent(_sfc_main$v, { onClick: load }, null, _parent));
          _push(`</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<!--]-->`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup$u = _sfc_main$u.setup;
_sfc_main$u.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPNavBarSearch.vue");
  return _sfc_setup$u ? _sfc_setup$u(props, ctx) : void 0;
};
const _sfc_main$t = /* @__PURE__ */ defineComponent({
  __name: "VPNavBarSocialLinks",
  __ssrInlineRender: true,
  setup(__props) {
    const { theme: theme2 } = useData();
    return (_ctx, _push, _parent, _attrs) => {
      if (unref(theme2).socialLinks) {
        _push(ssrRenderComponent(VPSocialLinks, mergeProps({
          class: "VPNavBarSocialLinks",
          links: unref(theme2).socialLinks
        }, _attrs), null, _parent));
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup$t = _sfc_main$t.setup;
_sfc_main$t.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPNavBarSocialLinks.vue");
  return _sfc_setup$t ? _sfc_setup$t(props, ctx) : void 0;
};
const VPNavBarSocialLinks = /* @__PURE__ */ _export_sfc(_sfc_main$t, [["__scopeId", "data-v-17eb1a2f"]]);
const _sfc_main$s = /* @__PURE__ */ defineComponent({
  __name: "VPNavBarTitle",
  __ssrInlineRender: true,
  setup(__props) {
    const { site, theme: theme2 } = useData();
    const { hasSidebar } = useSidebar();
    const { currentLang } = useLangs();
    const link2 = computed(
      () => {
        var _a;
        return typeof theme2.value.logoLink === "string" ? theme2.value.logoLink : (_a = theme2.value.logoLink) == null ? void 0 : _a.link;
      }
    );
    const rel = computed(
      () => {
        var _a;
        return typeof theme2.value.logoLink === "string" ? void 0 : (_a = theme2.value.logoLink) == null ? void 0 : _a.rel;
      }
    );
    const target = computed(
      () => {
        var _a;
        return typeof theme2.value.logoLink === "string" ? void 0 : (_a = theme2.value.logoLink) == null ? void 0 : _a.target;
      }
    );
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: ["VPNavBarTitle", { "has-sidebar": unref(hasSidebar) }]
      }, _attrs))} data-v-b2ff7e4c><a class="title"${ssrRenderAttr("href", link2.value ?? unref(normalizeLink$1)(unref(currentLang).link))}${ssrRenderAttr("rel", rel.value)}${ssrRenderAttr("target", target.value)} data-v-b2ff7e4c>`);
      ssrRenderSlot(_ctx.$slots, "nav-bar-title-before", {}, null, _push, _parent);
      if (unref(theme2).logo) {
        _push(ssrRenderComponent(VPImage, {
          class: "logo",
          image: unref(theme2).logo
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      if (unref(theme2).siteTitle) {
        _push(`<span data-v-b2ff7e4c>${unref(theme2).siteTitle ?? ""}</span>`);
      } else if (unref(theme2).siteTitle === void 0) {
        _push(`<span data-v-b2ff7e4c>${ssrInterpolate(unref(site).title)}</span>`);
      } else {
        _push(`<!---->`);
      }
      ssrRenderSlot(_ctx.$slots, "nav-bar-title-after", {}, null, _push, _parent);
      _push(`</a></div>`);
    };
  }
});
const _sfc_setup$s = _sfc_main$s.setup;
_sfc_main$s.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPNavBarTitle.vue");
  return _sfc_setup$s ? _sfc_setup$s(props, ctx) : void 0;
};
const VPNavBarTitle = /* @__PURE__ */ _export_sfc(_sfc_main$s, [["__scopeId", "data-v-b2ff7e4c"]]);
const _sfc_main$r = /* @__PURE__ */ defineComponent({
  __name: "VPNavBarTranslations",
  __ssrInlineRender: true,
  setup(__props) {
    const { theme: theme2 } = useData();
    const { localeLinks, currentLang } = useLangs({ correspondingLink: true });
    return (_ctx, _push, _parent, _attrs) => {
      if (unref(localeLinks).length && unref(currentLang).label) {
        _push(ssrRenderComponent(VPFlyout, mergeProps({
          class: "VPNavBarTranslations",
          icon: "vpi-languages",
          label: unref(theme2).langMenuLabel || "Change language"
        }, _attrs), {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<div class="items" data-v-39d7384f${_scopeId}><p class="title" data-v-39d7384f${_scopeId}>${ssrInterpolate(unref(currentLang).label)}</p><!--[-->`);
              ssrRenderList(unref(localeLinks), (locale) => {
                _push2(ssrRenderComponent(VPMenuLink, { item: locale }, null, _parent2, _scopeId));
              });
              _push2(`<!--]--></div>`);
            } else {
              return [
                createVNode("div", { class: "items" }, [
                  createVNode("p", { class: "title" }, toDisplayString(unref(currentLang).label), 1),
                  (openBlock(true), createBlock(Fragment, null, renderList(unref(localeLinks), (locale) => {
                    return openBlock(), createBlock(VPMenuLink, {
                      key: locale.link,
                      item: locale
                    }, null, 8, ["item"]);
                  }), 128))
                ])
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup$r = _sfc_main$r.setup;
_sfc_main$r.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPNavBarTranslations.vue");
  return _sfc_setup$r ? _sfc_setup$r(props, ctx) : void 0;
};
const VPNavBarTranslations = /* @__PURE__ */ _export_sfc(_sfc_main$r, [["__scopeId", "data-v-39d7384f"]]);
const _sfc_main$q = /* @__PURE__ */ defineComponent({
  __name: "VPNavBar",
  __ssrInlineRender: true,
  props: {
    isScreenOpen: { type: Boolean }
  },
  emits: ["toggle-screen"],
  setup(__props) {
    const props = __props;
    const { y } = useWindowScroll();
    const { hasSidebar } = useSidebar();
    const { frontmatter } = useData();
    const classes = ref({});
    watchPostEffect(() => {
      classes.value = {
        "has-sidebar": hasSidebar.value,
        "home": frontmatter.value.layout === "home",
        "top": y.value === 0,
        "screen-open": props.isScreenOpen
      };
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: ["VPNavBar", classes.value]
      }, _attrs))} data-v-ddf11810><div class="wrapper" data-v-ddf11810><div class="container" data-v-ddf11810><div class="title" data-v-ddf11810>`);
      _push(ssrRenderComponent(VPNavBarTitle, null, {
        "nav-bar-title-before": withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            ssrRenderSlot(_ctx.$slots, "nav-bar-title-before", {}, null, _push2, _parent2, _scopeId);
          } else {
            return [
              renderSlot(_ctx.$slots, "nav-bar-title-before", {}, void 0, true)
            ];
          }
        }),
        "nav-bar-title-after": withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            ssrRenderSlot(_ctx.$slots, "nav-bar-title-after", {}, null, _push2, _parent2, _scopeId);
          } else {
            return [
              renderSlot(_ctx.$slots, "nav-bar-title-after", {}, void 0, true)
            ];
          }
        }),
        _: 3
      }, _parent));
      _push(`</div><div class="content" data-v-ddf11810><div class="content-body" data-v-ddf11810>`);
      ssrRenderSlot(_ctx.$slots, "nav-bar-content-before", {}, null, _push, _parent);
      _push(ssrRenderComponent(_sfc_main$u, { class: "search" }, null, _parent));
      _push(ssrRenderComponent(VPNavBarMenu, { class: "menu" }, null, _parent));
      _push(ssrRenderComponent(VPNavBarTranslations, { class: "translations" }, null, _parent));
      _push(ssrRenderComponent(VPNavBarAppearance, { class: "appearance" }, null, _parent));
      _push(ssrRenderComponent(VPNavBarSocialLinks, { class: "social-links" }, null, _parent));
      _push(ssrRenderComponent(VPNavBarExtra, { class: "extra" }, null, _parent));
      ssrRenderSlot(_ctx.$slots, "nav-bar-content-after", {}, null, _push, _parent);
      _push(ssrRenderComponent(VPNavBarHamburger, {
        class: "hamburger",
        active: __props.isScreenOpen,
        onClick: ($event) => _ctx.$emit("toggle-screen")
      }, null, _parent));
      _push(`</div></div></div></div><div class="divider" data-v-ddf11810><div class="divider-line" data-v-ddf11810></div></div></div>`);
    };
  }
});
const _sfc_setup$q = _sfc_main$q.setup;
_sfc_main$q.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPNavBar.vue");
  return _sfc_setup$q ? _sfc_setup$q(props, ctx) : void 0;
};
const VPNavBar = /* @__PURE__ */ _export_sfc(_sfc_main$q, [["__scopeId", "data-v-ddf11810"]]);
const _sfc_main$p = /* @__PURE__ */ defineComponent({
  __name: "VPNavScreenAppearance",
  __ssrInlineRender: true,
  setup(__props) {
    const { site, theme: theme2 } = useData();
    return (_ctx, _push, _parent, _attrs) => {
      if (unref(site).appearance && unref(site).appearance !== "force-dark" && unref(site).appearance !== "force-auto") {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "VPNavScreenAppearance" }, _attrs))} data-v-fe557bbc><p class="text" data-v-fe557bbc>${ssrInterpolate(unref(theme2).darkModeSwitchLabel || "Appearance")}</p>`);
        _push(ssrRenderComponent(VPSwitchAppearance, null, null, _parent));
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup$p = _sfc_main$p.setup;
_sfc_main$p.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPNavScreenAppearance.vue");
  return _sfc_setup$p ? _sfc_setup$p(props, ctx) : void 0;
};
const VPNavScreenAppearance = /* @__PURE__ */ _export_sfc(_sfc_main$p, [["__scopeId", "data-v-fe557bbc"]]);
const _sfc_main$o = /* @__PURE__ */ defineComponent({
  __name: "VPNavScreenMenuLink",
  __ssrInlineRender: true,
  props: {
    item: {}
  },
  setup(__props) {
    const closeScreen = inject("close-screen");
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(_sfc_main$$, mergeProps({
        class: "VPNavScreenMenuLink",
        href: __props.item.link,
        target: __props.item.target,
        rel: __props.item.rel,
        "no-icon": __props.item.noIcon,
        onClick: unref(closeScreen)
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span data-v-b4086757${_scopeId}>${__props.item.text ?? ""}</span>`);
          } else {
            return [
              createVNode("span", {
                innerHTML: __props.item.text
              }, null, 8, ["innerHTML"])
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
});
const _sfc_setup$o = _sfc_main$o.setup;
_sfc_main$o.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPNavScreenMenuLink.vue");
  return _sfc_setup$o ? _sfc_setup$o(props, ctx) : void 0;
};
const VPNavScreenMenuLink = /* @__PURE__ */ _export_sfc(_sfc_main$o, [["__scopeId", "data-v-b4086757"]]);
const _sfc_main$n = /* @__PURE__ */ defineComponent({
  __name: "VPNavScreenMenuGroupLink",
  __ssrInlineRender: true,
  props: {
    item: {}
  },
  setup(__props) {
    const closeScreen = inject("close-screen");
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(_sfc_main$$, mergeProps({
        class: "VPNavScreenMenuGroupLink",
        href: __props.item.link,
        target: __props.item.target,
        rel: __props.item.rel,
        "no-icon": __props.item.noIcon,
        onClick: unref(closeScreen)
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span data-v-de162444${_scopeId}>${__props.item.text ?? ""}</span>`);
          } else {
            return [
              createVNode("span", {
                innerHTML: __props.item.text
              }, null, 8, ["innerHTML"])
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
});
const _sfc_setup$n = _sfc_main$n.setup;
_sfc_main$n.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPNavScreenMenuGroupLink.vue");
  return _sfc_setup$n ? _sfc_setup$n(props, ctx) : void 0;
};
const VPNavScreenMenuGroupLink = /* @__PURE__ */ _export_sfc(_sfc_main$n, [["__scopeId", "data-v-de162444"]]);
const _sfc_main$m = /* @__PURE__ */ defineComponent({
  __name: "VPNavScreenMenuGroupSection",
  __ssrInlineRender: true,
  props: {
    text: {},
    items: {}
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "VPNavScreenMenuGroupSection" }, _attrs))} data-v-02516d91>`);
      if (__props.text) {
        _push(`<p class="title" data-v-02516d91>${ssrInterpolate(__props.text)}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<!--[-->`);
      ssrRenderList(__props.items, (item) => {
        _push(ssrRenderComponent(VPNavScreenMenuGroupLink, {
          key: item.text,
          item
        }, null, _parent));
      });
      _push(`<!--]--></div>`);
    };
  }
});
const _sfc_setup$m = _sfc_main$m.setup;
_sfc_main$m.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPNavScreenMenuGroupSection.vue");
  return _sfc_setup$m ? _sfc_setup$m(props, ctx) : void 0;
};
const VPNavScreenMenuGroupSection = /* @__PURE__ */ _export_sfc(_sfc_main$m, [["__scopeId", "data-v-02516d91"]]);
const _sfc_main$l = /* @__PURE__ */ defineComponent({
  __name: "VPNavScreenMenuGroup",
  __ssrInlineRender: true,
  props: {
    text: {},
    items: {}
  },
  setup(__props) {
    const props = __props;
    const isOpen = ref(false);
    const groupId = computed(
      () => `NavScreenGroup-${props.text.replace(" ", "-").toLowerCase()}`
    );
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: ["VPNavScreenMenuGroup", { open: isOpen.value }]
      }, _attrs))} data-v-474a5c75><button class="button"${ssrRenderAttr("aria-controls", groupId.value)}${ssrRenderAttr("aria-expanded", isOpen.value)} data-v-474a5c75><span class="button-text" data-v-474a5c75>${__props.text ?? ""}</span><span class="vpi-plus button-icon" data-v-474a5c75></span></button><div${ssrRenderAttr("id", groupId.value)} class="items" data-v-474a5c75><!--[-->`);
      ssrRenderList(__props.items, (item) => {
        _push(`<!--[-->`);
        if ("link" in item) {
          _push(`<div class="item" data-v-474a5c75>`);
          _push(ssrRenderComponent(VPNavScreenMenuGroupLink, { item }, null, _parent));
          _push(`</div>`);
        } else if ("component" in item) {
          _push(`<div class="item" data-v-474a5c75>`);
          ssrRenderVNode(_push, createVNode(resolveDynamicComponent(item.component), mergeProps({ ref_for: true }, item.props, { "screen-menu": "" }), null), _parent);
          _push(`</div>`);
        } else {
          _push(`<div class="group" data-v-474a5c75>`);
          _push(ssrRenderComponent(VPNavScreenMenuGroupSection, {
            text: item.text,
            items: item.items
          }, null, _parent));
          _push(`</div>`);
        }
        _push(`<!--]-->`);
      });
      _push(`<!--]--></div></div>`);
    };
  }
});
const _sfc_setup$l = _sfc_main$l.setup;
_sfc_main$l.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPNavScreenMenuGroup.vue");
  return _sfc_setup$l ? _sfc_setup$l(props, ctx) : void 0;
};
const VPNavScreenMenuGroup = /* @__PURE__ */ _export_sfc(_sfc_main$l, [["__scopeId", "data-v-474a5c75"]]);
const _sfc_main$k = /* @__PURE__ */ defineComponent({
  __name: "VPNavScreenMenu",
  __ssrInlineRender: true,
  setup(__props) {
    const { theme: theme2 } = useData();
    return (_ctx, _push, _parent, _attrs) => {
      if (unref(theme2).nav) {
        _push(`<nav${ssrRenderAttrs(mergeProps({ class: "VPNavScreenMenu" }, _attrs))}><!--[-->`);
        ssrRenderList(unref(theme2).nav, (item) => {
          _push(`<!--[-->`);
          if ("link" in item) {
            _push(ssrRenderComponent(VPNavScreenMenuLink, { item }, null, _parent));
          } else if ("component" in item) {
            ssrRenderVNode(_push, createVNode(resolveDynamicComponent(item.component), mergeProps({ ref_for: true }, item.props, { "screen-menu": "" }), null), _parent);
          } else {
            _push(ssrRenderComponent(VPNavScreenMenuGroup, {
              text: item.text || "",
              items: item.items
            }, null, _parent));
          }
          _push(`<!--]-->`);
        });
        _push(`<!--]--></nav>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup$k = _sfc_main$k.setup;
_sfc_main$k.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPNavScreenMenu.vue");
  return _sfc_setup$k ? _sfc_setup$k(props, ctx) : void 0;
};
const _sfc_main$j = /* @__PURE__ */ defineComponent({
  __name: "VPNavScreenSocialLinks",
  __ssrInlineRender: true,
  setup(__props) {
    const { theme: theme2 } = useData();
    return (_ctx, _push, _parent, _attrs) => {
      if (unref(theme2).socialLinks) {
        _push(ssrRenderComponent(VPSocialLinks, mergeProps({
          class: "VPNavScreenSocialLinks",
          links: unref(theme2).socialLinks
        }, _attrs), null, _parent));
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup$j = _sfc_main$j.setup;
_sfc_main$j.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPNavScreenSocialLinks.vue");
  return _sfc_setup$j ? _sfc_setup$j(props, ctx) : void 0;
};
const _sfc_main$i = /* @__PURE__ */ defineComponent({
  __name: "VPNavScreenTranslations",
  __ssrInlineRender: true,
  setup(__props) {
    const { localeLinks, currentLang } = useLangs({ correspondingLink: true });
    const isOpen = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      if (unref(localeLinks).length && unref(currentLang).label) {
        _push(`<div${ssrRenderAttrs(mergeProps({
          class: ["VPNavScreenTranslations", { open: isOpen.value }]
        }, _attrs))} data-v-7107e154><button class="title" data-v-7107e154><span class="vpi-languages icon lang" data-v-7107e154></span> ${ssrInterpolate(unref(currentLang).label)} <span class="vpi-chevron-down icon chevron" data-v-7107e154></span></button><ul class="list" data-v-7107e154><!--[-->`);
        ssrRenderList(unref(localeLinks), (locale) => {
          _push(`<li class="item" data-v-7107e154>`);
          _push(ssrRenderComponent(_sfc_main$$, {
            class: "link",
            href: locale.link
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(locale.text)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(locale.text), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(`</li>`);
        });
        _push(`<!--]--></ul></div>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup$i = _sfc_main$i.setup;
_sfc_main$i.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPNavScreenTranslations.vue");
  return _sfc_setup$i ? _sfc_setup$i(props, ctx) : void 0;
};
const VPNavScreenTranslations = /* @__PURE__ */ _export_sfc(_sfc_main$i, [["__scopeId", "data-v-7107e154"]]);
const _sfc_main$h = /* @__PURE__ */ defineComponent({
  __name: "VPNavScreen",
  __ssrInlineRender: true,
  props: {
    open: { type: Boolean }
  },
  setup(__props) {
    const screen = ref(null);
    useScrollLock(inBrowser ? document.body : null);
    return (_ctx, _push, _parent, _attrs) => {
      if (__props.open) {
        _push(`<div${ssrRenderAttrs(mergeProps({
          class: "VPNavScreen",
          ref_key: "screen",
          ref: screen,
          id: "VPNavScreen"
        }, _attrs))} data-v-611349ec><div class="container" data-v-611349ec>`);
        ssrRenderSlot(_ctx.$slots, "nav-screen-content-before", {}, null, _push, _parent);
        _push(ssrRenderComponent(_sfc_main$k, { class: "menu" }, null, _parent));
        _push(ssrRenderComponent(VPNavScreenTranslations, { class: "translations" }, null, _parent));
        _push(ssrRenderComponent(VPNavScreenAppearance, { class: "appearance" }, null, _parent));
        _push(ssrRenderComponent(_sfc_main$j, { class: "social-links" }, null, _parent));
        ssrRenderSlot(_ctx.$slots, "nav-screen-content-after", {}, null, _push, _parent);
        _push(`</div></div>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup$h = _sfc_main$h.setup;
_sfc_main$h.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPNavScreen.vue");
  return _sfc_setup$h ? _sfc_setup$h(props, ctx) : void 0;
};
const VPNavScreen = /* @__PURE__ */ _export_sfc(_sfc_main$h, [["__scopeId", "data-v-611349ec"]]);
const _sfc_main$g = /* @__PURE__ */ defineComponent({
  __name: "VPNav",
  __ssrInlineRender: true,
  setup(__props) {
    const { isScreenOpen, closeScreen, toggleScreen } = useNav();
    const { frontmatter } = useData();
    const hasNavbar = computed(() => {
      return frontmatter.value.navbar !== false;
    });
    provide("close-screen", closeScreen);
    watchEffect(() => {
      if (inBrowser) {
        document.documentElement.classList.toggle("hide-nav", !hasNavbar.value);
      }
    });
    return (_ctx, _push, _parent, _attrs) => {
      if (hasNavbar.value) {
        _push(`<header${ssrRenderAttrs(mergeProps({ class: "VPNav" }, _attrs))} data-v-1972e76c>`);
        _push(ssrRenderComponent(VPNavBar, {
          "is-screen-open": unref(isScreenOpen),
          onToggleScreen: unref(toggleScreen)
        }, {
          "nav-bar-title-before": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "nav-bar-title-before", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "nav-bar-title-before", {}, void 0, true)
              ];
            }
          }),
          "nav-bar-title-after": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "nav-bar-title-after", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "nav-bar-title-after", {}, void 0, true)
              ];
            }
          }),
          "nav-bar-content-before": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "nav-bar-content-before", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "nav-bar-content-before", {}, void 0, true)
              ];
            }
          }),
          "nav-bar-content-after": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "nav-bar-content-after", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "nav-bar-content-after", {}, void 0, true)
              ];
            }
          }),
          _: 3
        }, _parent));
        _push(ssrRenderComponent(VPNavScreen, { open: unref(isScreenOpen) }, {
          "nav-screen-content-before": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "nav-screen-content-before", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "nav-screen-content-before", {}, void 0, true)
              ];
            }
          }),
          "nav-screen-content-after": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "nav-screen-content-after", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "nav-screen-content-after", {}, void 0, true)
              ];
            }
          }),
          _: 3
        }, _parent));
        _push(`</header>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup$g = _sfc_main$g.setup;
_sfc_main$g.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPNav.vue");
  return _sfc_setup$g ? _sfc_setup$g(props, ctx) : void 0;
};
const VPNav = /* @__PURE__ */ _export_sfc(_sfc_main$g, [["__scopeId", "data-v-1972e76c"]]);
const _sfc_main$f = {
  __name: "SidebarEntry",
  __ssrInlineRender: true,
  props: { item: { type: Object, required: true } },
  setup(__props) {
    const props = __props;
    const { page } = useData$1();
    const normalize2 = (value) => decodeURI(value || "").replace(/\.(md|html)$/, "").replace(/\/$/, "").replace(/^\//, "");
    const current = computed(() => normalize2(page.value.relativePath));
    const contains = (item) => {
      var _a;
      return item.link ? normalize2(item.link) === current.value : (_a = item.items) == null ? void 0 : _a.some(contains);
    };
    const active2 = computed(() => !!props.item.link && contains(props.item));
    const expanded = ref(false);
    watch([current, () => props.item], () => {
      expanded.value = !!contains(props.item);
    }, { immediate: true });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_SidebarEntry = resolveComponent("SidebarEntry", true);
      if (__props.item.items && __props.item.text) {
        _push(`<details${ssrRenderAttrs(mergeProps({
          class: "chapter",
          open: expanded.value
        }, _attrs))}><summary>${ssrInterpolate(__props.item.text)}</summary><div class="chapter-children"><!--[-->`);
        ssrRenderList(__props.item.items, (child) => {
          _push(ssrRenderComponent(_component_SidebarEntry, {
            key: child.link || child.text,
            item: child
          }, null, _parent));
        });
        _push(`<!--]--></div></details>`);
      } else if (__props.item.items) {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "chapter-links" }, _attrs))}><!--[-->`);
        ssrRenderList(__props.item.items, (child) => {
          _push(ssrRenderComponent(_component_SidebarEntry, {
            key: child.link || child.text,
            item: child
          }, null, _parent));
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<a${ssrRenderAttrs(mergeProps({
          class: ["chapter-link", { active: active2.value }],
          href: unref(withBase)(__props.item.link),
          "aria-current": active2.value ? "page" : void 0
        }, _attrs))}>${ssrInterpolate(__props.item.text)}</a>`);
      }
    };
  }
};
const _sfc_setup$f = _sfc_main$f.setup;
_sfc_main$f.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../.vitepress/theme/SidebarEntry.vue");
  return _sfc_setup$f ? _sfc_setup$f(props, ctx) : void 0;
};
const sidebarKey = Symbol("wiki-sidebar");
const storageKey = "wiki-sidebar-preferences";
function createSidebarState(storage) {
  const state = reactive({ always: true, hover: true, opened: false });
  function save() {
    try {
      storage == null ? void 0 : storage.setItem(storageKey, JSON.stringify({ always: state.always, hover: state.hover }));
    } catch {
    }
  }
  return {
    state,
    restore() {
      try {
        const saved = JSON.parse((storage == null ? void 0 : storage.getItem(storageKey)) || "null");
        if (typeof (saved == null ? void 0 : saved.always) === "boolean") state.always = saved.always;
        if (typeof (saved == null ? void 0 : saved.hover) === "boolean") state.hover = saved.hover;
      } catch {
      }
    },
    setAlways(value) {
      state.always = value;
      state.opened = false;
      save();
    },
    setHover(value) {
      state.hover = value;
      save();
    },
    enter() {
      if (!state.always && state.hover) state.opened = true;
    },
    toggle() {
      if (!state.always) state.opened = !state.opened;
    },
    close() {
      state.opened = false;
    }
  };
}
const _sfc_main$e = {
  __name: "SidebarGroup",
  __ssrInlineRender: true,
  props: { items: { type: Array, required: true } },
  setup(__props) {
    const menu = inject(sidebarKey);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "chapter-sidebar" }, _attrs))}><div class="sidebar-toolbar">`);
      if (unref(menu)) {
        _push(`<div class="sidebar-preferences"><button class="sidebar-switch" type="button" role="switch"${ssrRenderAttr("aria-checked", unref(menu).state.always)} aria-label="記事一覧を常に表示"><span>常に表示</span><span class="switch-value">${ssrInterpolate(unref(menu).state.always ? "ON" : "OFF")}</span></button><button class="sidebar-switch" type="button" role="switch"${ssrRenderAttr("aria-checked", unref(menu).state.hover)} aria-label="▷にマウスを重ねて記事一覧を開く"><span>▷で開く</span><span class="switch-value">${ssrInterpolate(unref(menu).state.hover ? "ON" : "OFF")}</span></button></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><!--[-->`);
      ssrRenderList(__props.items, (item) => {
        _push(ssrRenderComponent(_sfc_main$f, {
          key: item.text || item.link || "home",
          item
        }, null, _parent));
      });
      _push(`<!--]--></div>`);
    };
  }
};
const _sfc_setup$e = _sfc_main$e.setup;
_sfc_main$e.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../.vitepress/theme/SidebarGroup.vue");
  return _sfc_setup$e ? _sfc_setup$e(props, ctx) : void 0;
};
const _sfc_main$d = /* @__PURE__ */ defineComponent({
  __name: "VPSidebar",
  __ssrInlineRender: true,
  props: {
    open: { type: Boolean }
  },
  setup(__props) {
    const { sidebarGroups, hasSidebar } = useSidebar();
    const props = __props;
    const navEl = ref(null);
    const isLocked = useScrollLock(inBrowser ? document.body : null);
    watch(
      [props, navEl],
      () => {
        var _a;
        if (props.open) {
          isLocked.value = true;
          (_a = navEl.value) == null ? void 0 : _a.focus();
        } else isLocked.value = false;
      },
      { immediate: true, flush: "post" }
    );
    const key = ref(0);
    watch(
      sidebarGroups,
      () => {
        key.value += 1;
      },
      { deep: true }
    );
    return (_ctx, _push, _parent, _attrs) => {
      if (unref(hasSidebar)) {
        _push(`<aside${ssrRenderAttrs(mergeProps({
          class: ["VPSidebar", { open: __props.open }],
          ref_key: "navEl",
          ref: navEl
        }, _attrs))} data-v-712fa0b9><div class="curtain" data-v-712fa0b9></div><nav class="nav" id="VPSidebarNav" aria-labelledby="sidebar-aria-label" tabindex="-1" data-v-712fa0b9><span class="visually-hidden" id="sidebar-aria-label" data-v-712fa0b9> Sidebar Navigation </span>`);
        ssrRenderSlot(_ctx.$slots, "sidebar-nav-before", {}, null, _push, _parent);
        _push(ssrRenderComponent(_sfc_main$e, {
          items: unref(sidebarGroups),
          key: key.value
        }, null, _parent));
        ssrRenderSlot(_ctx.$slots, "sidebar-nav-after", {}, null, _push, _parent);
        _push(`</nav></aside>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup$d = _sfc_main$d.setup;
_sfc_main$d.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPSidebar.vue");
  return _sfc_setup$d ? _sfc_setup$d(props, ctx) : void 0;
};
const VPSidebar = /* @__PURE__ */ _export_sfc(_sfc_main$d, [["__scopeId", "data-v-712fa0b9"]]);
const _sfc_main$c = /* @__PURE__ */ defineComponent({
  __name: "VPSkipLink",
  __ssrInlineRender: true,
  setup(__props) {
    const { theme: theme2 } = useData();
    const route = useRoute();
    const backToTop = ref();
    watch(() => route.path, () => backToTop.value.focus());
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[--><span tabindex="-1" data-v-14c9b0da></span><a href="#VPContent" class="VPSkipLink visually-hidden" data-v-14c9b0da>${ssrInterpolate(unref(theme2).skipToContentLabel || "Skip to content")}</a><!--]-->`);
    };
  }
});
const _sfc_setup$c = _sfc_main$c.setup;
_sfc_main$c.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPSkipLink.vue");
  return _sfc_setup$c ? _sfc_setup$c(props, ctx) : void 0;
};
const VPSkipLink = /* @__PURE__ */ _export_sfc(_sfc_main$c, [["__scopeId", "data-v-14c9b0da"]]);
const _sfc_main$b = /* @__PURE__ */ defineComponent({
  __name: "Layout",
  __ssrInlineRender: true,
  setup(__props) {
    const {
      isOpen: isSidebarOpen,
      open: openSidebar,
      close: closeSidebar
    } = useSidebar();
    const route = useRoute();
    watch(() => route.path, closeSidebar);
    useCloseSidebarOnEscape(isSidebarOpen, closeSidebar);
    const { frontmatter } = useData();
    const slots = useSlots();
    const heroImageSlotExists = computed(() => !!slots["home-hero-image"]);
    provide("hero-image-slot-exists", heroImageSlotExists);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Content = resolveComponent("Content");
      if (unref(frontmatter).layout !== false) {
        _push(`<div${ssrRenderAttrs(mergeProps({
          class: ["Layout", unref(frontmatter).pageClass]
        }, _attrs))} data-v-8ec277a9>`);
        ssrRenderSlot(_ctx.$slots, "layout-top", {}, null, _push, _parent);
        _push(ssrRenderComponent(VPSkipLink, null, null, _parent));
        _push(ssrRenderComponent(VPBackdrop, {
          class: "backdrop",
          show: unref(isSidebarOpen),
          onClick: unref(closeSidebar)
        }, null, _parent));
        _push(ssrRenderComponent(VPNav, null, {
          "nav-bar-title-before": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "nav-bar-title-before", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "nav-bar-title-before", {}, void 0, true)
              ];
            }
          }),
          "nav-bar-title-after": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "nav-bar-title-after", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "nav-bar-title-after", {}, void 0, true)
              ];
            }
          }),
          "nav-bar-content-before": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "nav-bar-content-before", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "nav-bar-content-before", {}, void 0, true)
              ];
            }
          }),
          "nav-bar-content-after": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "nav-bar-content-after", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "nav-bar-content-after", {}, void 0, true)
              ];
            }
          }),
          "nav-screen-content-before": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "nav-screen-content-before", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "nav-screen-content-before", {}, void 0, true)
              ];
            }
          }),
          "nav-screen-content-after": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "nav-screen-content-after", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "nav-screen-content-after", {}, void 0, true)
              ];
            }
          }),
          _: 3
        }, _parent));
        _push(ssrRenderComponent(VPLocalNav, {
          open: unref(isSidebarOpen),
          onOpenMenu: unref(openSidebar)
        }, null, _parent));
        _push(ssrRenderComponent(VPSidebar, { open: unref(isSidebarOpen) }, {
          "sidebar-nav-before": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "sidebar-nav-before", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "sidebar-nav-before", {}, void 0, true)
              ];
            }
          }),
          "sidebar-nav-after": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "sidebar-nav-after", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "sidebar-nav-after", {}, void 0, true)
              ];
            }
          }),
          _: 3
        }, _parent));
        _push(ssrRenderComponent(VPContent, null, {
          "page-top": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "page-top", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "page-top", {}, void 0, true)
              ];
            }
          }),
          "page-bottom": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "page-bottom", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "page-bottom", {}, void 0, true)
              ];
            }
          }),
          "not-found": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "not-found", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "not-found", {}, void 0, true)
              ];
            }
          }),
          "home-hero-before": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "home-hero-before", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "home-hero-before", {}, void 0, true)
              ];
            }
          }),
          "home-hero-info-before": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "home-hero-info-before", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "home-hero-info-before", {}, void 0, true)
              ];
            }
          }),
          "home-hero-info": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "home-hero-info", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "home-hero-info", {}, void 0, true)
              ];
            }
          }),
          "home-hero-info-after": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "home-hero-info-after", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "home-hero-info-after", {}, void 0, true)
              ];
            }
          }),
          "home-hero-actions-after": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "home-hero-actions-after", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "home-hero-actions-after", {}, void 0, true)
              ];
            }
          }),
          "home-hero-image": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "home-hero-image", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "home-hero-image", {}, void 0, true)
              ];
            }
          }),
          "home-hero-after": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "home-hero-after", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "home-hero-after", {}, void 0, true)
              ];
            }
          }),
          "home-features-before": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "home-features-before", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "home-features-before", {}, void 0, true)
              ];
            }
          }),
          "home-features-after": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "home-features-after", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "home-features-after", {}, void 0, true)
              ];
            }
          }),
          "doc-footer-before": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "doc-footer-before", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "doc-footer-before", {}, void 0, true)
              ];
            }
          }),
          "doc-before": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "doc-before", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "doc-before", {}, void 0, true)
              ];
            }
          }),
          "doc-after": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "doc-after", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "doc-after", {}, void 0, true)
              ];
            }
          }),
          "doc-top": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "doc-top", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "doc-top", {}, void 0, true)
              ];
            }
          }),
          "doc-bottom": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "doc-bottom", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "doc-bottom", {}, void 0, true)
              ];
            }
          }),
          "aside-top": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "aside-top", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "aside-top", {}, void 0, true)
              ];
            }
          }),
          "aside-bottom": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "aside-bottom", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "aside-bottom", {}, void 0, true)
              ];
            }
          }),
          "aside-outline-before": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "aside-outline-before", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "aside-outline-before", {}, void 0, true)
              ];
            }
          }),
          "aside-outline-after": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "aside-outline-after", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "aside-outline-after", {}, void 0, true)
              ];
            }
          }),
          "aside-ads-before": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "aside-ads-before", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "aside-ads-before", {}, void 0, true)
              ];
            }
          }),
          "aside-ads-after": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderSlot(_ctx.$slots, "aside-ads-after", {}, null, _push2, _parent2, _scopeId);
            } else {
              return [
                renderSlot(_ctx.$slots, "aside-ads-after", {}, void 0, true)
              ];
            }
          }),
          _: 3
        }, _parent));
        _push(ssrRenderComponent(VPFooter, null, null, _parent));
        ssrRenderSlot(_ctx.$slots, "layout-bottom", {}, null, _push, _parent);
        _push(`</div>`);
      } else {
        _push(ssrRenderComponent(_component_Content, _attrs, null, _parent));
      }
    };
  }
});
const _sfc_setup$b = _sfc_main$b.setup;
_sfc_main$b.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/Layout.vue");
  return _sfc_setup$b ? _sfc_setup$b(props, ctx) : void 0;
};
const Layout = /* @__PURE__ */ _export_sfc(_sfc_main$b, [["__scopeId", "data-v-8ec277a9"]]);
const GridSettings = {
  xmini: [[0, 2]],
  mini: [],
  small: [
    [920, 6],
    [768, 5],
    [640, 4],
    [480, 3],
    [0, 2]
  ],
  medium: [
    [960, 5],
    [832, 4],
    [640, 3],
    [480, 2]
  ],
  big: [
    [832, 3],
    [640, 2]
  ]
};
function useSponsorsGrid({ el, size = "medium" }) {
  const onResize = throttleAndDebounce(manage, 100);
  onMounted(() => {
    manage();
    window.addEventListener("resize", onResize);
  });
  onUnmounted(() => {
    window.removeEventListener("resize", onResize);
  });
  function manage() {
    adjustSlots(el.value, size);
  }
}
function adjustSlots(el, size) {
  const tsize = el.children.length;
  const asize = el.querySelectorAll(".vp-sponsor-grid-item:not(.empty)").length;
  const grid = setGrid(el, size, asize);
  manageSlots(el, grid, tsize, asize);
}
function setGrid(el, size, items) {
  const settings = GridSettings[size];
  const screen = window.innerWidth;
  let grid = 1;
  settings.some(([breakpoint, value]) => {
    if (screen >= breakpoint) {
      grid = items < value ? items : value;
      return true;
    }
  });
  setGridData(el, grid);
  return grid;
}
function setGridData(el, value) {
  el.dataset.vpGrid = String(value);
}
function manageSlots(el, grid, tsize, asize) {
  const diff = tsize - asize;
  const rem = asize % grid;
  const drem = rem === 0 ? rem : grid - rem;
  neutralizeSlots(el, drem - diff);
}
function neutralizeSlots(el, count) {
  if (count === 0) {
    return;
  }
  count > 0 ? addSlots(el, count) : removeSlots(el, count * -1);
}
function addSlots(el, count) {
  for (let i = 0; i < count; i++) {
    const slot = document.createElement("div");
    slot.classList.add("vp-sponsor-grid-item", "empty");
    el.append(slot);
  }
}
function removeSlots(el, count) {
  for (let i = 0; i < count; i++) {
    el.removeChild(el.lastElementChild);
  }
}
const _sfc_main$a = /* @__PURE__ */ defineComponent({
  __name: "VPSponsorsGrid",
  __ssrInlineRender: true,
  props: {
    size: { default: "medium" },
    data: {}
  },
  setup(__props) {
    const props = __props;
    const el = ref(null);
    useSponsorsGrid({ el, size: props.size });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: ["VPSponsorsGrid vp-sponsor-grid", [__props.size]],
        ref_key: "el",
        ref: el
      }, _attrs))}><!--[-->`);
      ssrRenderList(__props.data, (sponsor) => {
        _push(`<div class="vp-sponsor-grid-item"><a class="vp-sponsor-grid-link"${ssrRenderAttr("href", sponsor.url)} target="_blank" rel="sponsored noopener"><article class="vp-sponsor-grid-box"><h4 class="visually-hidden">${ssrInterpolate(sponsor.name)}</h4><img class="vp-sponsor-grid-image"${ssrRenderAttr("src", sponsor.img)}${ssrRenderAttr("alt", sponsor.name)}></article></a></div>`);
      });
      _push(`<!--]--></div>`);
    };
  }
});
const _sfc_setup$a = _sfc_main$a.setup;
_sfc_main$a.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPSponsorsGrid.vue");
  return _sfc_setup$a ? _sfc_setup$a(props, ctx) : void 0;
};
const _sfc_main$9 = /* @__PURE__ */ defineComponent({
  __name: "VPSponsors",
  __ssrInlineRender: true,
  props: {
    mode: { default: "normal" },
    tier: {},
    size: {},
    data: {}
  },
  setup(__props) {
    const props = __props;
    const sponsors = computed(() => {
      const isSponsors = props.data.some((s) => {
        return "items" in s;
      });
      if (isSponsors) {
        return props.data;
      }
      return [
        { tier: props.tier, size: props.size, items: props.data }
      ];
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: ["VPSponsors vp-sponsor", [__props.mode]]
      }, _attrs))}><!--[-->`);
      ssrRenderList(sponsors.value, (sponsor, index) => {
        _push(`<section class="vp-sponsor-section">`);
        if (sponsor.tier) {
          _push(`<h3 class="vp-sponsor-tier">${ssrInterpolate(sponsor.tier)}</h3>`);
        } else {
          _push(`<!---->`);
        }
        _push(ssrRenderComponent(_sfc_main$a, {
          size: sponsor.size,
          data: sponsor.items
        }, null, _parent));
        _push(`</section>`);
      });
      _push(`<!--]--></div>`);
    };
  }
});
const _sfc_setup$9 = _sfc_main$9.setup;
_sfc_main$9.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPSponsors.vue");
  return _sfc_setup$9 ? _sfc_setup$9(props, ctx) : void 0;
};
const _sfc_main$8 = /* @__PURE__ */ defineComponent({
  __name: "VPDocAsideSponsors",
  __ssrInlineRender: true,
  props: {
    tier: {},
    size: {},
    data: {}
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "VPDocAsideSponsors" }, _attrs))}>`);
      _push(ssrRenderComponent(_sfc_main$9, {
        mode: "aside",
        tier: __props.tier,
        size: __props.size,
        data: __props.data
      }, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup$8 = _sfc_main$8.setup;
_sfc_main$8.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPDocAsideSponsors.vue");
  return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
const _sfc_main$7 = /* @__PURE__ */ defineComponent({
  __name: "VPHomeSponsors",
  __ssrInlineRender: true,
  props: {
    message: {},
    actionText: { default: "Become a sponsor" },
    actionLink: {},
    data: {}
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "VPHomeSponsors" }, _attrs))} data-v-4787cf59><div class="container" data-v-4787cf59><div class="header" data-v-4787cf59><div class="love" data-v-4787cf59><span class="vpi-heart icon" data-v-4787cf59></span></div>`);
      if (__props.message) {
        _push(`<h2 class="message" data-v-4787cf59>${ssrInterpolate(__props.message)}</h2>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="sponsors" data-v-4787cf59>`);
      _push(ssrRenderComponent(_sfc_main$9, { data: __props.data }, null, _parent));
      _push(`</div>`);
      if (__props.actionLink) {
        _push(`<div class="action" data-v-4787cf59>`);
        _push(ssrRenderComponent(VPButton, {
          theme: "sponsor",
          text: __props.actionText,
          href: __props.actionLink
        }, null, _parent));
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></section>`);
    };
  }
});
const _sfc_setup$7 = _sfc_main$7.setup;
_sfc_main$7.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPHomeSponsors.vue");
  return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
const _sfc_main$6 = /* @__PURE__ */ defineComponent({
  __name: "VPTeamMembersItem",
  __ssrInlineRender: true,
  props: {
    size: { default: "medium" },
    member: {}
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<article${ssrRenderAttrs(mergeProps({
        class: ["VPTeamMembersItem", [__props.size]]
      }, _attrs))} data-v-bdc0b9b3><div class="profile" data-v-bdc0b9b3><figure class="avatar" data-v-bdc0b9b3><img class="avatar-img"${ssrRenderAttr("src", __props.member.avatar)}${ssrRenderAttr("alt", __props.member.name)} data-v-bdc0b9b3></figure><div class="data" data-v-bdc0b9b3><h1 class="name" data-v-bdc0b9b3>${ssrInterpolate(__props.member.name)}</h1>`);
      if (__props.member.title || __props.member.org) {
        _push(`<p class="affiliation" data-v-bdc0b9b3>`);
        if (__props.member.title) {
          _push(`<span class="title" data-v-bdc0b9b3>${ssrInterpolate(__props.member.title)}</span>`);
        } else {
          _push(`<!---->`);
        }
        if (__props.member.title && __props.member.org) {
          _push(`<span class="at" data-v-bdc0b9b3> @ </span>`);
        } else {
          _push(`<!---->`);
        }
        if (__props.member.org) {
          _push(ssrRenderComponent(_sfc_main$$, {
            class: ["org", { link: __props.member.orgLink }],
            href: __props.member.orgLink,
            "no-icon": ""
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(__props.member.org)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(__props.member.org), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`</p>`);
      } else {
        _push(`<!---->`);
      }
      if (__props.member.desc) {
        _push(`<p class="desc" data-v-bdc0b9b3>${__props.member.desc ?? ""}</p>`);
      } else {
        _push(`<!---->`);
      }
      if (__props.member.links) {
        _push(`<div class="links" data-v-bdc0b9b3>`);
        _push(ssrRenderComponent(VPSocialLinks, {
          links: __props.member.links
        }, null, _parent));
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div>`);
      if (__props.member.sponsor) {
        _push(`<div class="sp" data-v-bdc0b9b3>`);
        _push(ssrRenderComponent(_sfc_main$$, {
          class: "sp-link",
          href: __props.member.sponsor,
          "no-icon": ""
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<span class="vpi-heart sp-icon" data-v-bdc0b9b3${_scopeId}></span> ${ssrInterpolate(__props.member.actionText || "Sponsor")}`);
            } else {
              return [
                createVNode("span", { class: "vpi-heart sp-icon" }),
                createTextVNode(" " + toDisplayString(__props.member.actionText || "Sponsor"), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</article>`);
    };
  }
});
const _sfc_setup$6 = _sfc_main$6.setup;
_sfc_main$6.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPTeamMembersItem.vue");
  return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
const VPTeamMembersItem = /* @__PURE__ */ _export_sfc(_sfc_main$6, [["__scopeId", "data-v-bdc0b9b3"]]);
const _sfc_main$5 = /* @__PURE__ */ defineComponent({
  __name: "VPTeamMembers",
  __ssrInlineRender: true,
  props: {
    size: { default: "medium" },
    members: {}
  },
  setup(__props) {
    const props = __props;
    const classes = computed(() => [props.size, `count-${props.members.length}`]);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: ["VPTeamMembers", classes.value]
      }, _attrs))} data-v-8e52780b><div class="container" data-v-8e52780b><!--[-->`);
      ssrRenderList(__props.members, (member) => {
        _push(`<div class="item" data-v-8e52780b>`);
        _push(ssrRenderComponent(VPTeamMembersItem, {
          size: __props.size,
          member
        }, null, _parent));
        _push(`</div>`);
      });
      _push(`<!--]--></div></div>`);
    };
  }
});
const _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPTeamMembers.vue");
  return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
const _sfc_main$4 = {};
const _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPTeamPage.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
const _sfc_main$3 = {};
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPTeamPageSection.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const _sfc_main$2 = {};
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../../../Desktop/Wiki-Site/node_modules/vitepress/dist/client/theme-default/components/VPTeamPageTitle.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const theme = {
  Layout,
  enhanceApp: ({ app }) => {
    app.component("Badge", _sfc_main$16);
  }
};
function createAnimationClock(svg, {
  duration,
  steps,
  onChange = () => {
  },
  requestFrame = requestAnimationFrame,
  cancelFrame = cancelAnimationFrame
} = {}) {
  const animations = svg.getAnimations({ subtree: true });
  for (const animation of animations) animation.pause();
  svg.pauseAnimations();
  let time = steps[0], playing = false, frame = null, previous = null;
  function seek(value) {
    time = (value % duration + duration) % duration;
    svg.setCurrentTime(time);
    for (const animation of animations) animation.currentTime = time * 1e3;
    const stage = Math.max(0, steps.findLastIndex((step2) => step2 <= time + 2e-3));
    onChange({ time, playing, stage });
  }
  function tick(timestamp) {
    if (!playing) return;
    if (previous !== null) seek(time + (timestamp - previous) / 1e3);
    previous = timestamp;
    frame = requestFrame(tick);
  }
  function pause() {
    playing = false;
    if (frame !== null) cancelFrame(frame);
    frame = null;
    previous = null;
    seek(time);
  }
  function play() {
    if (playing) return;
    playing = true;
    previous = null;
    seek(time);
    frame = requestFrame(tick);
  }
  function step(direction = 1) {
    pause();
    const next = direction > 0 ? steps.find((t) => t > time + 2e-3) : steps.findLast((t) => t < time - 2e-3);
    seek(next ?? (direction > 0 ? steps[0] : steps.at(-1)));
  }
  seek(time);
  return { play, pause, step, destroy: pause };
}
const _sfc_main$1 = {
  __name: "AnimationPlayer",
  __ssrInlineRender: true,
  props: { duration: { type: Number, required: true }, steps: { type: Array, required: true } },
  setup(__props) {
    const props = __props;
    const wrapper = ref(), host = ref(), ready = ref(false), failed = ref(false);
    const playing = ref(false), stage = ref(0);
    let clock, controller, shadow, disposed = false;
    async function load() {
      failed.value = false;
      controller == null ? void 0 : controller.abort();
      controller = new AbortController();
      try {
        const image = wrapper.value.querySelector("img");
        const url = new URL(image.currentSrc || image.src, window.location.href);
        if (url.origin !== window.location.origin) throw new Error("SVG must be local");
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) throw new Error("SVG load failed");
        const doc = new DOMParser().parseFromString(await response.text(), "image/svg+xml");
        if (disposed) return;
        if (doc.documentElement.localName !== "svg" || doc.querySelector("parsererror,script,foreignObject,iframe,object,embed")) throw new Error("Invalid SVG");
        for (const element of doc.querySelectorAll("*")) {
          for (const attribute of element.attributes) {
            if (/^on/i.test(attribute.localName) || attribute.localName === "href" && !attribute.value.startsWith("#")) throw new Error("Active SVG");
          }
        }
        for (const style of doc.querySelectorAll("style")) {
          style.textContent = style.textContent.replace(/@media\s*\(\s*prefers-reduced-motion\s*:\s*no-preference\s*\)/g, "@media all").replace(/@media\s*\(\s*prefers-reduced-motion\s*:\s*reduce\s*\)/g, "@media not all");
        }
        const svg = document.importNode(doc.documentElement, true);
        svg.style.display = "block";
        svg.style.margin = "0 auto";
        svg.style.maxWidth = "100%";
        svg.style.height = "auto";
        shadow || (shadow = host.value.attachShadow({ mode: "open" }));
        shadow.replaceChildren(svg);
        svg.getBoundingClientRect();
        clock = createAnimationClock(svg, {
          duration: props.duration,
          steps: props.steps,
          onChange: (state) => {
            playing.value = state.playing;
            stage.value = state.stage;
          }
        });
        ready.value = true;
      } catch (error) {
        if (error.name !== "AbortError" && !disposed) failed.value = true;
        shadow == null ? void 0 : shadow.replaceChildren();
      }
    }
    function visibility() {
      if (document.hidden) clock == null ? void 0 : clock.pause();
    }
    onMounted(() => {
      load();
      document.addEventListener("visibilitychange", visibility);
    });
    onBeforeUnmount(() => {
      disposed = true;
      controller == null ? void 0 : controller.abort();
      clock == null ? void 0 : clock.destroy();
      document.removeEventListener("visibilitychange", visibility);
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<span${ssrRenderAttrs(mergeProps({
        ref_key: "wrapper",
        ref: wrapper,
        class: ["animation-player", { "is-ready": ready.value }]
      }, _attrs))}>`);
      if (ready.value) {
        _push(`<span class="animation-controls" role="group" aria-label="図のアニメーション操作"><button type="button">${ssrInterpolate(playing.value ? "停止" : "再生")}</button><button type="button">前の段階</button><button type="button">次の段階</button><span class="animation-status" aria-live="polite">${ssrInterpolate(playing.value ? "再生中" : "停止中")} · 段階 ${ssrInterpolate(stage.value + 1)} / ${ssrInterpolate(__props.steps.length)}</span></span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<span class="animation-drawing"></span>`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      if (failed.value) {
        _push(`<span class="animation-error">図の操作を読み込めませんでした。<button type="button">再読み込み</button></span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</span>`);
    };
  }
};
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../.vitepress/theme/AnimationPlayer.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = {
  __name: "SidebarLayout",
  __ssrInlineRender: true,
  setup(__props) {
    const menu = createSidebarState({
      getItem: (key) => window.localStorage.getItem(key),
      setItem: (key, value) => window.localStorage.setItem(key, value)
    });
    provide(sidebarKey, menu);
    const { state } = menu;
    const { frontmatter, theme: theme$1 } = useData$1();
    const route = useRoute();
    const hasMenu = computed(() => frontmatter.value.sidebar !== false && frontmatter.value.layout !== "home" && !!theme$1.value.sidebar);
    const trigger = ref();
    let closeTimer;
    const isMenuPart = (element) => {
      var _a;
      return !!((_a = element == null ? void 0 : element.closest) == null ? void 0 : _a.call(element, ".VPSidebar, .wiki-sidebar-trigger"));
    };
    function cancelClose() {
      clearTimeout(closeTimer);
    }
    function outside(event) {
      if (!isMenuPart(event.target)) menu.close();
    }
    function escape(event) {
      var _a;
      if (event.key === "Escape" && !state.always && state.opened) {
        menu.close();
        (_a = trigger.value) == null ? void 0 : _a.focus();
      }
    }
    watch(() => route.path, () => {
      cancelClose();
      menu.close();
    });
    watch(() => state.always, cancelClose);
    onMounted(() => {
      menu.restore();
      document.addEventListener("pointerdown", outside);
      document.addEventListener("keydown", escape);
    });
    onUnmounted(() => {
      cancelClose();
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: ["wiki-shell", { "wiki-sidebar-unpinned": !unref(state).always, "wiki-sidebar-open": unref(state).opened }]
      }, _attrs))}>`);
      if (hasMenu.value && !unref(state).always) {
        _push(`<button class="wiki-sidebar-trigger" type="button" aria-controls="VPSidebarNav"${ssrRenderAttr("aria-expanded", unref(state).opened)}${ssrRenderAttr("aria-label", unref(state).opened ? "記事一覧を閉じる" : "記事一覧を開く")}><span aria-hidden="true">${ssrInterpolate(unref(state).opened ? "◁" : "▷")}</span></button>`);
      } else {
        _push(`<!---->`);
      }
      _push(ssrRenderComponent(unref(theme).Layout, null, createSlots({ _: 2 }, [
        renderList(_ctx.$slots, (_, name) => {
          return {
            name,
            fn: withCtx((slotProps, _push2, _parent2, _scopeId) => {
              if (_push2) {
                ssrRenderSlot(_ctx.$slots, name, slotProps || {}, null, _push2, _parent2, _scopeId);
              } else {
                return [
                  renderSlot(_ctx.$slots, name, slotProps || {})
                ];
              }
            })
          };
        })
      ]), _parent));
      _push(`</div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../.vitepress/theme/SidebarLayout.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const RawTheme = {
  extends: theme,
  Layout: {
    setup() {
      const { frontmatter } = useData$1();
      return () => h(_sfc_main, { class: { "wiki-flashcards": frontmatter.value.layout === "flashcards" } }, {
        [frontmatter.value.layout === "flashcards" ? "layout-bottom" : "doc-after"]: () => h(AnalyticsConsent)
      });
    }
  },
  enhanceApp({ app, router }) {
    if (inBrowser) attachAnalytics(router, () => window.__wikiAnalytics, nextTick);
    app.component("AnimationPlayer", _sfc_main$1);
    app.component("flashcards", Flashcards);
    app.component("LearnedCards", LearnedCards);
    app.component("StudyDemo", StudyDemo);
    app.component("WikiProgress", WikiProgress);
  }
};
const ClientOnly = defineComponent({
  setup(_, { slots }) {
    const show = ref(false);
    onMounted(() => {
      show.value = true;
    });
    return () => show.value && slots.default ? slots.default() : null;
  }
});
function useCodeGroups() {
  if (inBrowser) {
    window.addEventListener("click", (e) => {
      var _a;
      const el = e.target;
      if (el.matches(".vp-code-group input")) {
        const group = (_a = el.parentElement) == null ? void 0 : _a.parentElement;
        if (!group)
          return;
        const i = Array.from(group.querySelectorAll("input")).indexOf(el);
        if (i < 0)
          return;
        const blocks = group.querySelector(".blocks");
        if (!blocks)
          return;
        const current = Array.from(blocks.children).find((child) => child.classList.contains("active"));
        if (!current)
          return;
        const next = blocks.children[i];
        if (!next || current === next)
          return;
        current.classList.remove("active");
        next.classList.add("active");
        const label = group == null ? void 0 : group.querySelector(`label[for="${el.id}"]`);
        label == null ? void 0 : label.scrollIntoView({ block: "nearest" });
      }
    });
  }
}
function useCopyCode() {
  if (inBrowser) {
    const timeoutIdMap = /* @__PURE__ */ new WeakMap();
    window.addEventListener("click", (e) => {
      var _a;
      const el = e.target;
      if (el.matches('div[class*="language-"] > button.copy')) {
        const parent = el.parentElement;
        const sibling = (_a = el.nextElementSibling) == null ? void 0 : _a.nextElementSibling;
        if (!parent || !sibling) {
          return;
        }
        const isShell = /language-(shellscript|shell|bash|sh|zsh)/.test(parent.className);
        const ignoredNodes = [".vp-copy-ignore", ".diff.remove"];
        const clone = sibling.cloneNode(true);
        clone.querySelectorAll(ignoredNodes.join(",")).forEach((node) => node.remove());
        let text = clone.textContent || "";
        if (isShell) {
          text = text.replace(/^ *(\$|>) /gm, "").trim();
        }
        copyToClipboard(text).then(() => {
          el.classList.add("copied");
          clearTimeout(timeoutIdMap.get(el));
          const timeoutId = setTimeout(() => {
            el.classList.remove("copied");
            el.blur();
            timeoutIdMap.delete(el);
          }, 2e3);
          timeoutIdMap.set(el, timeoutId);
        });
      }
    });
  }
}
async function copyToClipboard(text) {
  try {
    return navigator.clipboard.writeText(text);
  } catch {
    const element = document.createElement("textarea");
    const previouslyFocusedElement = document.activeElement;
    element.value = text;
    element.setAttribute("readonly", "");
    element.style.contain = "strict";
    element.style.position = "absolute";
    element.style.left = "-9999px";
    element.style.fontSize = "12pt";
    const selection = document.getSelection();
    const originalRange = selection ? selection.rangeCount > 0 && selection.getRangeAt(0) : null;
    document.body.appendChild(element);
    element.select();
    element.selectionStart = 0;
    element.selectionEnd = text.length;
    document.execCommand("copy");
    document.body.removeChild(element);
    if (originalRange) {
      selection.removeAllRanges();
      selection.addRange(originalRange);
    }
    if (previouslyFocusedElement) {
      previouslyFocusedElement.focus();
    }
  }
}
function useUpdateHead(route, siteDataByRouteRef) {
  let isFirstUpdate = true;
  let managedHeadElements = [];
  const updateHeadTags = (newTags) => {
    if (isFirstUpdate) {
      isFirstUpdate = false;
      newTags.forEach((tag) => {
        const headEl = createHeadElement(tag);
        for (const el of document.head.children) {
          if (el.isEqualNode(headEl)) {
            managedHeadElements.push(el);
            return;
          }
        }
      });
      return;
    }
    const newElements = newTags.map(createHeadElement);
    managedHeadElements.forEach((oldEl, oldIndex) => {
      const matchedIndex = newElements.findIndex((newEl) => newEl == null ? void 0 : newEl.isEqualNode(oldEl ?? null));
      if (matchedIndex !== -1) {
        delete newElements[matchedIndex];
      } else {
        oldEl == null ? void 0 : oldEl.remove();
        delete managedHeadElements[oldIndex];
      }
    });
    newElements.forEach((el) => el && document.head.appendChild(el));
    managedHeadElements = [...managedHeadElements, ...newElements].filter(Boolean);
  };
  watchEffect(() => {
    const pageData = route.data;
    const siteData2 = siteDataByRouteRef.value;
    const pageDescription = pageData && pageData.description;
    const frontmatterHead = pageData && pageData.frontmatter.head || [];
    const title = createTitle(siteData2, pageData);
    if (title !== document.title) {
      document.title = title;
    }
    const description = pageDescription || siteData2.description;
    let metaDescriptionElement = document.querySelector(`meta[name=description]`);
    if (metaDescriptionElement) {
      if (metaDescriptionElement.getAttribute("content") !== description) {
        metaDescriptionElement.setAttribute("content", description);
      }
    } else {
      createHeadElement(["meta", { name: "description", content: description }]);
    }
    updateHeadTags(mergeHead(siteData2.head, filterOutHeadDescription(frontmatterHead)));
  });
}
function createHeadElement([tag, attrs, innerHTML]) {
  const el = document.createElement(tag);
  for (const key in attrs) {
    el.setAttribute(key, attrs[key]);
  }
  if (innerHTML) {
    el.innerHTML = innerHTML;
  }
  if (tag === "script" && attrs.async == null) {
    el.async = false;
  }
  return el;
}
function isMetaDescription(headConfig) {
  return headConfig[0] === "meta" && headConfig[1] && headConfig[1].name === "description";
}
function filterOutHeadDescription(head) {
  return head.filter((h2) => !isMetaDescription(h2));
}
const hasFetched = /* @__PURE__ */ new Set();
const createLink = () => document.createElement("link");
const viaDOM = (url) => {
  const link2 = createLink();
  link2.rel = `prefetch`;
  link2.href = url;
  document.head.appendChild(link2);
};
const viaXHR = (url) => {
  const req = new XMLHttpRequest();
  req.open("GET", url, req.withCredentials = true);
  req.send();
};
let link;
const doFetch = inBrowser && (link = createLink()) && link.relList && link.relList.supports && link.relList.supports("prefetch") ? viaDOM : viaXHR;
function usePrefetch() {
  if (!inBrowser) {
    return;
  }
  if (!window.IntersectionObserver) {
    return;
  }
  let conn;
  if ((conn = navigator.connection) && (conn.saveData || /2g/.test(conn.effectiveType))) {
    return;
  }
  const rIC = window.requestIdleCallback || setTimeout;
  let observer = null;
  const observeLinks = () => {
    if (observer) {
      observer.disconnect();
    }
    observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const link2 = entry.target;
          observer.unobserve(link2);
          const { pathname } = link2;
          if (!hasFetched.has(pathname)) {
            hasFetched.add(pathname);
            const pageChunkPath = pathToFile(pathname);
            if (pageChunkPath)
              doFetch(pageChunkPath);
          }
        }
      });
    });
    rIC(() => {
      document.querySelectorAll("#app a").forEach((link2) => {
        const { hostname, pathname } = new URL(link2.href instanceof SVGAnimatedString ? link2.href.animVal : link2.href, link2.baseURI);
        const extMatch = pathname.match(/\.\w+$/);
        if (extMatch && extMatch[0] !== ".html") {
          return;
        }
        if (
          // only prefetch same tab navigation, since a new tab will load
          // the lean js chunk instead.
          link2.target !== "_blank" && // only prefetch inbound links
          hostname === location.hostname
        ) {
          if (pathname !== location.pathname) {
            observer.observe(link2);
          } else {
            hasFetched.add(pathname);
          }
        }
      });
    });
  };
  onMounted(observeLinks);
  const route = useRoute();
  watch(() => route.path, observeLinks);
  onUnmounted(() => {
    observer && observer.disconnect();
  });
}
function resolveThemeExtends(theme2) {
  if (theme2.extends) {
    const base = resolveThemeExtends(theme2.extends);
    return {
      ...base,
      ...theme2,
      async enhanceApp(ctx) {
        if (base.enhanceApp)
          await base.enhanceApp(ctx);
        if (theme2.enhanceApp)
          await theme2.enhanceApp(ctx);
      }
    };
  }
  return theme2;
}
const Theme = resolveThemeExtends(RawTheme);
const VitePressApp = defineComponent({
  name: "VitePressApp",
  setup() {
    const { site, lang, dir } = useData$1();
    onMounted(() => {
      watchEffect(() => {
        document.documentElement.lang = lang.value;
        document.documentElement.dir = dir.value;
      });
    });
    if (site.value.router.prefetchLinks) {
      usePrefetch();
    }
    useCopyCode();
    useCodeGroups();
    if (Theme.setup)
      Theme.setup();
    return () => h(Theme.Layout);
  }
});
async function createApp() {
  globalThis.__VITEPRESS__ = true;
  const router = newRouter();
  const app = newApp();
  app.provide(RouterSymbol, router);
  const data2 = initData(router.route);
  app.provide(dataSymbol, data2);
  app.component("Content", Content);
  app.component("ClientOnly", ClientOnly);
  Object.defineProperties(app.config.globalProperties, {
    $frontmatter: {
      get() {
        return data2.frontmatter.value;
      }
    },
    $params: {
      get() {
        return data2.page.value.params;
      }
    }
  });
  if (Theme.enhanceApp) {
    await Theme.enhanceApp({
      app,
      router,
      siteData: siteDataRef
    });
  }
  return { app, router, data: data2 };
}
function newApp() {
  return createSSRApp(VitePressApp);
}
function newRouter() {
  let isInitialPageLoad = inBrowser;
  return createRouter((path) => {
    let pageFilePath = pathToFile(path);
    let pageModule = null;
    if (pageFilePath) {
      if (isInitialPageLoad) {
        pageFilePath = pageFilePath.replace(/\.js$/, ".lean.js");
      }
      if (false) ;
      else {
        pageModule = import(
          /*@vite-ignore*/
          pageFilePath
        );
      }
    }
    if (inBrowser) {
      isInitialPageLoad = false;
    }
    return pageModule;
  }, Theme.NotFound);
}
if (inBrowser) {
  createApp().then(({ app, router, data: data2 }) => {
    router.go().then(() => {
      useUpdateHead(router.route, data2.site);
      app.mount("#app");
    });
  });
}
async function render(path) {
  const { app, router } = await createApp();
  await router.go(path);
  const ctx = { content: "", vpSocialIcons: /* @__PURE__ */ new Set() };
  ctx.content = await renderToString(app, ctx);
  return ctx;
}
export {
  render
};
