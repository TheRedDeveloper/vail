import{G as e,I as t,K as n,L as r}from"./C_AU1OAK.js";import{n as i,t as a}from"./CmRlVfI3.js";import{t as o}from"./DclECHGd.js";var s=class{constructor(e){this.value=e}valueOf(){return this.value}},c=class extends s{constructor(e=`???`){super(e)}toString(e){return`{${this.value}}`}},l=class extends s{constructor(e,t={}){super(e),this.opts=t}toString(e){if(e)try{return e.memoizeIntlObject(Intl.NumberFormat,this.opts).format(this.value)}catch(t){e.reportError(t)}return this.value.toString(10)}},u=class e extends s{static supportsValue(t){if(typeof t==`number`||t instanceof Date)return!0;if(t instanceof s)return e.supportsValue(t.valueOf());if(`Temporal`in globalThis){let e=globalThis.Temporal;if(t instanceof e.Instant||t instanceof e.PlainDateTime||t instanceof e.PlainDate||t instanceof e.PlainMonthDay||t instanceof e.PlainTime||t instanceof e.PlainYearMonth)return!0}return!1}constructor(t,n={}){t instanceof e?(n={...t.opts,...n},t=t.value):t instanceof s&&(t=t.valueOf()),typeof t==`object`&&`calendarId`in t&&n.calendar===void 0&&(n={...n,calendar:t.calendarId}),super(t),this.opts=n}[Symbol.toPrimitive](e){return e===`string`?this.toString():this.toNumber()}toNumber(){let e=this.value;if(typeof e==`number`)return e;if(e instanceof Date)return e.getTime();if(`epochMilliseconds`in e)return e.epochMilliseconds;if(`toZonedDateTime`in e)return e.toZonedDateTime(`UTC`).epochMilliseconds;throw TypeError(`Unwrapping a non-number value as a number`)}toString(e){if(e)try{return e.memoizeIntlObject(Intl.DateTimeFormat,this.opts).format(this.value)}catch(t){e.reportError(t)}return typeof this.value==`number`||this.value instanceof Date?new Date(this.value).toISOString():this.value.toString()}},d=100,f=`⁨`,p=`⁩`;function m(e,t,n){return n===t||n instanceof l&&t instanceof l&&n.value===t.value||t instanceof l&&typeof n==`string`&&n===e.memoizeIntlObject(Intl.PluralRules,t.opts).select(t.value)}function h(e,t,n){return t[n]?w(e,t[n].value):(e.reportError(RangeError(`No default`)),new c)}function g(e,t){let n=[],r=Object.create(null);for(let i of t)i.type===`narg`?r[i.name]=_(e,i.value):n.push(_(e,i));return{positional:n,named:r}}function _(e,t){switch(t.type){case`str`:return t.value;case`num`:return new l(t.value,{minimumFractionDigits:t.precision});case`var`:return v(e,t);case`mesg`:return y(e,t);case`term`:return b(e,t);case`func`:return x(e,t);case`select`:return S(e,t);default:return new c}}function v(e,{name:t}){let n;if(e.params){if(Object.prototype.hasOwnProperty.call(e.params,t))n=e.params[t];else return new c(`$${t}`)}else if(e.args&&Object.prototype.hasOwnProperty.call(e.args,t))n=e.args[t];else return e.reportError(ReferenceError(`Unknown variable: $${t}`)),new c(`$${t}`);if(n instanceof s)return n;switch(typeof n){case`string`:return n;case`number`:return new l(n);case`object`:if(u.supportsValue(n))return new u(n);default:return e.reportError(TypeError(`Variable type not supported: $${t}, ${typeof n}`)),new c(`$${t}`)}}function y(e,{name:t,attr:n}){let r=e.bundle._messages.get(t);if(!r)return e.reportError(ReferenceError(`Unknown message: ${t}`)),new c(t);if(n){let i=r.attributes[n];return i?w(e,i):(e.reportError(ReferenceError(`Unknown attribute: ${n}`)),new c(`${t}.${n}`))}return r.value?w(e,r.value):(e.reportError(ReferenceError(`No value: ${t}`)),new c(t))}function b(e,{name:t,attr:n,args:r}){let i=`-${t}`,a=e.bundle._terms.get(i);if(!a)return e.reportError(ReferenceError(`Unknown term: ${i}`)),new c(i);if(n){let t=a.attributes[n];if(t){e.params=g(e,r).named;let n=w(e,t);return e.params=null,n}return e.reportError(ReferenceError(`Unknown attribute: ${n}`)),new c(`${i}.${n}`)}e.params=g(e,r).named;let o=w(e,a.value);return e.params=null,o}function x(e,{name:t,args:n}){let r=e.bundle._functions[t];if(!r)return e.reportError(ReferenceError(`Unknown function: ${t}()`)),new c(`${t}()`);if(typeof r!=`function`)return e.reportError(TypeError(`Function ${t}() is not callable`)),new c(`${t}()`);try{let t=g(e,n);return r(t.positional,t.named)}catch(n){return e.reportError(n),new c(`${t}()`)}}function S(e,{selector:t,variants:n,star:r}){let i=_(e,t);if(i instanceof c)return h(e,n,r);for(let t of n)if(m(e,i,_(e,t.key)))return w(e,t.value);return h(e,n,r)}function C(e,t){if(e.dirty.has(t))return e.reportError(RangeError(`Cyclic reference`)),new c;e.dirty.add(t);let n=[],r=e.bundle._useIsolating&&t.length>1;for(let i of t)if(typeof i==`string`)n.push(e.bundle._transform(i));else{if(e.placeables++,e.placeables>d)throw e.dirty.delete(t),RangeError(`Too many placeables expanded: ${e.placeables}, max allowed is ${d}`);r&&n.push(f),n.push(_(e,i).toString(e)),r&&n.push(p)}return e.dirty.delete(t),n.join(``)}function w(e,t){return typeof t==`string`?e.bundle._transform(t):C(e,t)}var T=class{constructor(e,t,n){this.dirty=new WeakSet,this.params=null,this.placeables=0,this.bundle=e,this.errors=t,this.args=n}reportError(e){if(!this.errors||!(e instanceof Error))throw e;this.errors.push(e)}memoizeIntlObject(e,t){let n=this.bundle._intls.get(e);n||(n={},this.bundle._intls.set(e,n));let r=JSON.stringify(t);return n[r]||(n[r]=new e(this.bundle.locales,t)),n[r]}};function E(e,t){let n=Object.create(null);for(let[r,i]of Object.entries(e))t.includes(r)&&(n[r]=i.valueOf());return n}var D=[`unitDisplay`,`currencyDisplay`,`useGrouping`,`minimumIntegerDigits`,`minimumFractionDigits`,`maximumFractionDigits`,`minimumSignificantDigits`,`maximumSignificantDigits`];function ee(e,t){let n=e[0];if(n instanceof c)return new c(`NUMBER(${n.valueOf()})`);if(n instanceof l)return new l(n.valueOf(),{...n.opts,...E(t,D)});if(n instanceof u)return new l(n.toNumber(),{...E(t,D)});throw TypeError(`Invalid argument to NUMBER`)}var te=[`dateStyle`,`timeStyle`,`fractionalSecondDigits`,`dayPeriod`,`hour12`,`weekday`,`era`,`year`,`month`,`day`,`hour`,`minute`,`second`,`timeZoneName`];function ne(e,t){let n=e[0];if(n instanceof c)return new c(`DATETIME(${n.valueOf()})`);if(n instanceof u||n instanceof l)return new u(n,E(t,te));throw TypeError(`Invalid argument to DATETIME`)}var O=new Map;function re(e){let t=Array.isArray(e)?e.join(` `):e,n=O.get(t);return n===void 0&&(n=new Map,O.set(t,n)),n}var k=class{constructor(e,{functions:t,useIsolating:n=!0,transform:r=e=>e}={}){this._terms=new Map,this._messages=new Map,this.locales=Array.isArray(e)?e:[e],this._functions={NUMBER:ee,DATETIME:ne,...t},this._useIsolating=n,this._transform=r,this._intls=re(e)}hasMessage(e){return this._messages.has(e)}getMessage(e){return this._messages.get(e)}addResource(e,{allowOverrides:t=!1}={}){let n=[];for(let r=0;r<e.body.length;r++){let i=e.body[r];if(i.id.startsWith(`-`)){if(t===!1&&this._terms.has(i.id)){n.push(Error(`Attempt to override an existing term: "${i.id}"`));continue}this._terms.set(i.id,i)}else{if(t===!1&&this._messages.has(i.id)){n.push(Error(`Attempt to override an existing message: "${i.id}"`));continue}this._messages.set(i.id,i)}}return n}formatPattern(e,t=null,n=null){if(typeof e==`string`)return this._transform(e);let r=new T(this,n,t);try{return C(r,e).toString(r)}catch(e){if(r.errors&&e instanceof Error)return r.errors.push(e),new c().toString(r);throw e}}},A=/^(-?[a-zA-Z][\w-]*) *= */gm,j=/\.([a-zA-Z][\w-]*) *= */y,ie=/\*?\[/y,M=/(-?[0-9]+(?:\.([0-9]+))?)/y,ae=/([a-zA-Z][\w-]*)/y,N=/([$-])?([a-zA-Z][\w-]*)(?:\.([a-zA-Z][\w-]*))?/y,oe=/^[A-Z][A-Z0-9_-]*$/,P=/([^{}\n\r]+)/y,se=/([^\\"\n\r]*)/y,F=/\\([\\"])/y,I=/\\u([a-fA-F0-9]{4})|\\U([a-fA-F0-9]{6})/y,ce=/^\n+/,L=/ +$/,le=/ *\r?\n/g,ue=/( *)$/,R=/{\s*/y,z=/\s*}/y,B=/\[\s*/y,V=/\s*] */y,H=/\s*\(\s*/y,de=/\s*->\s*/y,fe=/\s*:\s*/y,U=/\s*,?\s*/y,pe=/\s+/y,me=class{constructor(e){this.body=[],A.lastIndex=0;let t=0;for(;;){let n=A.exec(e);if(n===null)break;t=A.lastIndex;try{this.body.push(s(n[1]))}catch(e){if(e instanceof SyntaxError)continue;throw e}}function n(n){return n.lastIndex=t,n.test(e)}function r(n,r){if(e[t]===n)return t++,!0;if(r)throw new r(`Expected ${n}`);return!1}function i(e,r){if(n(e))return t=e.lastIndex,!0;if(r)throw new r(`Expected ${e.toString()}`);return!1}function a(n){n.lastIndex=t;let r=n.exec(e);if(r===null)throw SyntaxError(`Expected ${n.toString()}`);return t=n.lastIndex,r}function o(e){return a(e)[1]}function s(e){let t=l(),n=c();if(t===null&&Object.keys(n).length===0)throw SyntaxError(`Expected message value or attributes`);return{id:e,value:t,attributes:n}}function c(){let e=Object.create(null);for(;n(j);){let t=o(j),n=l();if(n===null)throw SyntaxError(`Expected attribute value`);e[t]=n}return e}function l(){let r;if(n(P)&&(r=o(P)),e[t]===`{`||e[t]===`}`)return u(r?[r]:[],1/0);let i=x();return i?r?u([r,i],i.length):(i.value=S(i.value,ce),u([i],i.length)):r?S(r,L):null}function u(r=[],i){for(;;){if(n(P)){r.push(o(P));continue}if(e[t]===`{`){r.push(d());continue}if(e[t]===`}`)throw SyntaxError(`Unbalanced closing brace`);let a=x();if(a)r.push(a),i=Math.min(i,a.length);else break}let a=r.length-1,s=r[a];typeof s==`string`&&(r[a]=S(s,L));let c=[];for(let e of r)e instanceof W&&(e=e.value.slice(0,e.value.length-i)),e&&c.push(e);return c}function d(){i(R,SyntaxError);let e=f();if(i(z))return e;if(i(de)){let t=h();return i(z,SyntaxError),{type:`select`,selector:e,...t}}throw SyntaxError(`Unclosed placeable`)}function f(){if(e[t]===`{`)return d();if(n(N)){let[,e,t,n=null]=a(N);if(e===`$`)return{type:`var`,name:t};if(i(H)){let r=p();if(e===`-`)return{type:`term`,name:t,attr:n,args:r};if(oe.test(t))return{type:`func`,name:t,args:r};throw SyntaxError(`Function names must be all upper-case`)}return e===`-`?{type:`term`,name:t,attr:n,args:[]}:{type:`mesg`,name:t,attr:n}}return _()}function p(){let n=[];for(;;){switch(e[t]){case`)`:return t++,n;case void 0:throw SyntaxError(`Unclosed argument list`)}n.push(m()),i(U)}}function m(){let e=f();return e.type===`mesg`&&i(fe)?{type:`narg`,name:e.name,value:_()}:e}function h(){let e=[],t=0,i;for(;n(ie);){r(`*`)&&(i=t);let n=g(),a=l();if(a===null)throw SyntaxError(`Expected variant value`);e[t++]={key:n,value:a}}if(t===0)return null;if(i===void 0)throw SyntaxError(`Expected default variant`);return{variants:e,star:i}}function g(){i(B,SyntaxError);let e;return e=n(M)?v():{type:`str`,value:o(ae)},i(V,SyntaxError),e}function _(){if(n(M))return v();if(e[t]===`"`)return y();throw SyntaxError(`Invalid expression`)}function v(){let[,e,t=``]=a(M),n=t.length;return{type:`num`,value:parseFloat(e),precision:n}}function y(){r(`"`,SyntaxError);let n=``;for(;;)if(n+=o(se),e[t]===`\\`)n+=b();else{if(r(`"`))return{type:`str`,value:n};throw SyntaxError(`Unclosed string literal`)}}function b(){if(n(F))return o(F);if(n(I)){let[,e,t]=a(I),n=parseInt(e||t,16);return n<=55295||57344<=n?String.fromCodePoint(n):`�`}throw SyntaxError(`Unknown escape sequence`)}function x(){let n=t;switch(i(pe),e[t]){case`.`:case`[`:case`*`:case`}`:case void 0:return!1;case`{`:return C(e.slice(n,t))}return e[t-1]===` `&&C(e.slice(n,t))}function S(e,t){return e.replace(t,``)}function C(e){let t=e.replace(le,`
`),n=ue.exec(e)[1].length;return new W(t,n)}}},W=class{constructor(e,t){this.value=e,this.length=t}},he=RegExp(`^([a-z]{2,3}|\\*)(?:-([a-z]{4}|\\*))?(?:-([a-z]{2}|\\*))?(?:-(([0-9][a-z0-9]{3}|[a-z0-9]{5,8})|\\*))?$`,`i`),G=class{constructor(e){let t=he.exec(e.replace(/_/g,`-`));if(!t){this.isWellFormed=!1;return}let[,n,r,i,a]=t;n&&(this.language=n.toLowerCase()),r&&(this.script=r[0].toUpperCase()+r.slice(1)),i&&(this.region=i.toUpperCase()),this.variant=a,this.isWellFormed=!0}isEqual(e){return this.language===e.language&&this.script===e.script&&this.region===e.region&&this.variant===e.variant}matches(e,t=!1,n=!1){return(this.language===e.language||t&&this.language===void 0||n&&e.language===void 0)&&(this.script===e.script||t&&this.script===void 0||n&&e.script===void 0)&&(this.region===e.region||t&&this.region===void 0||n&&e.region===void 0)&&(this.variant===e.variant||t&&this.variant===void 0||n&&e.variant===void 0)}toString(){return[this.language,this.script,this.region,this.variant].filter(e=>e!==void 0).join(`-`)}clearVariants(){this.variant=void 0}clearRegion(){this.region=void 0}addLikelySubtags(){let e=_e(this.toString().toLowerCase());return e?(this.language=e.language,this.script=e.script,this.region=e.region,this.variant=e.variant,!0):!1}},K={ar:`ar-arab-eg`,"az-arab":`az-arab-ir`,"az-ir":`az-arab-ir`,be:`be-cyrl-by`,da:`da-latn-dk`,el:`el-grek-gr`,en:`en-latn-us`,fa:`fa-arab-ir`,ja:`ja-jpan-jp`,ko:`ko-kore-kr`,pt:`pt-latn-br`,sr:`sr-cyrl-rs`,"sr-ru":`sr-latn-ru`,sv:`sv-latn-se`,ta:`ta-taml-in`,uk:`uk-cyrl-ua`,zh:`zh-hans-cn`,"zh-hant":`zh-hant-tw`,"zh-hk":`zh-hant-hk`,"zh-mo":`zh-hant-mo`,"zh-tw":`zh-hant-tw`,"zh-gb":`zh-hant-gb`,"zh-us":`zh-hant-us`},ge=[`az`,`bg`,`cs`,`de`,`es`,`fi`,`fr`,`hu`,`it`,`lt`,`lv`,`nl`,`pl`,`ro`,`ru`];function _e(e){if(Object.prototype.hasOwnProperty.call(K,e))return new G(K[e]);let t=new G(e);return t.language&&ge.includes(t.language)?(t.region=t.language.toUpperCase(),t):null}function ve(e,t,n){let r=new Set,i=new Map;for(let e of t)new G(e).isWellFormed&&i.set(e,new G(e));outer:for(let t of e){let e=t.toLowerCase(),a=new G(e);if(a.language!==void 0){for(let t of i.keys())if(e===t.toLowerCase()){if(r.add(t),i.delete(t),n===`lookup`)return Array.from(r);if(n===`filtering`)continue;continue outer}for(let[e,t]of i.entries())if(t.matches(a,!0,!1)){if(r.add(e),i.delete(e),n===`lookup`)return Array.from(r);if(n===`filtering`)continue;continue outer}if(a.addLikelySubtags()){for(let[e,t]of i.entries())if(t.matches(a,!0,!1)){if(r.add(e),i.delete(e),n===`lookup`)return Array.from(r);if(n===`filtering`)continue;continue outer}}a.clearVariants();for(let[e,t]of i.entries())if(t.matches(a,!0,!0)){if(r.add(e),i.delete(e),n===`lookup`)return Array.from(r);if(n===`filtering`)continue;continue outer}if(a.clearRegion(),a.addLikelySubtags()){for(let[e,t]of i.entries())if(t.matches(a,!0,!1)){if(r.add(e),i.delete(e),n===`lookup`)return Array.from(r);if(n===`filtering`)continue;continue outer}}a.clearRegion();for(let[e,t]of i.entries())if(t.matches(a,!0,!0)){if(r.add(e),i.delete(e),n===`lookup`)return Array.from(r);if(n===`filtering`)continue;continue outer}}}return Array.from(r)}function ye(e,t,{strategy:n=`filtering`,defaultLocale:r}={}){let i=ve(Array.from(e??[]).map(String),Array.from(t??[]).map(String),n);if(n===`lookup`){if(r===void 0)throw Error("defaultLocale cannot be undefined for strategy `lookup`");i.length===0&&i.push(r)}else r&&!i.includes(r)&&i.push(r);return i}var be=`# Made by me (RedDev)\r
\r
# Shared / Navigation\r
skip-to-main = Skip to main content\r
nav-primary = Primary\r
nav-create = Create\r
nav-create-aria = Create VAIL tag\r
nav-search = Browse\r
nav-search-aria = Browse registry\r
nav-search-placeholder = Search by title or VAIL tag (e.g. Celeste, L0, I!*)\r
nav-a11y-aria = Display and reading options\r
nav-lang-aria = Language: { $name }\r
opens-new-tab = (opens in a new tab)\r
\r
# Accessibility menu\r
a11y-menu-title = Display & Reading\r
a11y-theme-label = Theme\r
a11y-theme-dark = Dark\r
a11y-theme-light = Light\r
a11y-theme-high-contrast = High Contrast\r
a11y-scale-label = Text Size\r
a11y-font-label = Reading Font\r
a11y-font-default = Default\r
a11y-font-hyperlegible = Hyperlegible\r
a11y-reset = Reset to defaults\r
\r
# Language menu\r
lang-menu-title = Language\r
lang-search-placeholder = Search languages...\r
lang-search-aria = Search interface languages\r
lang-empty = No matching languages\r
\r
# Home page\r
site-description = VAIL is a short, easy-to-read accessibility tag for games, software, and interactive things.\r
home-lead = A short accessibility tag for games, software, and interactive things. A VAIL tag shows what something needs from your sight, hearing, physical input, and language.\r
home-example = Example:\r
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})\r
home-example-hint = click to see what it means or\r
home-example-aria = Inspect example VAIL tag { $tag }\r
home-browse-tags = browse tags\r
home-create-own = create your own\r
\r
home-demands = Demands\r
pillar-vision = Vision\r
pillar-vision-desc = How much sight is needed, from blind-playable to busy visuals.\r
pillar-audio = Audio\r
pillar-audio-desc = How much hearing is needed, from silent-friendly to sound-based cues.\r
pillar-input = Input\r
pillar-input-desc = How fast or complex the controls are, plus supported devices.\r
pillar-language = Language\r
pillar-language-desc = How complex the language is and which languages are included.\r
\r
home-scale = Scale\r
tier-0-label = Unnecessary\r
tier-0-symbol-sr = Symbol 0:\r
tier-0-desc = Not needed for the full experience; nothing is lost without it (e.g. \`A0\` silent or fully captioned, \`L0\` no words).\r
tier-1-label = Optional\r
tier-1-symbol-sr = Symbol 1:\r
tier-1-desc = Adds meaning, atmosphere, or feel, but works fully without it (e.g. music in \`A1\`, visuals in \`V1\`).\r
tier-low-label = Low\r
tier-low-symbol-sr = Symbol - (hyphen):\r
tier-low-desc = Very light need: big UI, relaxed pace, or short simple labels.\r
tier-std-label = Standard\r
tier-std-symbol-sr = Empty (no symbol):\r
tier-std-desc = Normal everyday expectations for software or games.\r
tier-heavy-label = Heavy\r
tier-heavy-symbol-sr = Symbol ! (exclamation mark):\r
tier-heavy-desc = High demand: strict timers, required sound cues, tiny UI, or heavy language.\r
tier-assisted-label = Assisted\r
tier-assisted-symbol-sr = Symbol * (asterisk):\r
tier-assisted-desc = Add to any level when built-in accessibility options are included.\r
\r
home-devices-title = Input Device Codes\r
home-devices-note = Together = AND (\`mk\`), slash = OR (\`m/t\`).\r
home-lang-codes-title = Language Codes\r
home-lang-codes-note = Two-letter language codes follow the \`L\` level.\r
home-lang-code-0 = No words (no code)\r
home-lang-code-1-3 = Codes joined with \`/\` (e.g. \`Len/de\`)\r
home-lang-code-4-plus = Total count in parens (e.g. \`L(12)\`)\r
\r
# Input devices\r
device-m = Mouse\r
device-k = Keyboard\r
device-t = Touch\r
device-p = Pen\r
device-g = Gamepad\r
device-w = Wheel\r
device-w-full = Steering wheel\r
device-n = Motion\r
device-b = Body\r
device-c = Camera\r
device-v = Voice\r
device-s = Switch\r
device-s-full = Adaptive switch\r
device-o = Other\r
device-o-full = Other input\r
\r
# Tag explainer & parser\r
explainer-no-tag = No VAIL tag given\r
explainer-hint-default = Put the VAIL tag after \`#\` in the URL.\r
explainer-invalid-title = Invalid VAIL Tag\r
explainer-expected-format = Expected format: V[level][*]:A[level][*]:I[level][*][devices]:L[level][*][langs]\r
explainer-read-overview = Read the VAIL overview\r
tag-aria = VAIL tag { $tag }\r
\r
error-empty-tag = Empty VAIL tag.\r
error-slot-count = Expected 4 parts separated by colons (V:A:I:L), found { $count }.\r
error-invalid-input-tier = Input (I) cannot use 0 or 1; input is always needed.\r
error-invalid-syntax = One or more parts do not match the VAIL format.\r
\r
subject = { $categoryType ->\r
    [g] This game\r
    [s] This software\r
    [w] This website\r
    [v] This service\r
    [e] This experience\r
   *[t] This thing\r
}\r
subject-mid = { $categoryType ->\r
    [g] this game\r
    [s] this software\r
    [w] this website\r
    [v] this service\r
    [e] this experience\r
   *[t] this thing\r
}\r
\r
desc-v-0 = { $subject } needs no sight at all. Blind users can use and talk about everything in it.\r
desc-v-1 = { $subject } has visuals that add meaning or feel, but works fully without sight.\r
desc-v-low = { $subject } only needs basic sight, with large shapes, high contrast, and simple UI.\r
desc-v-std = { $subject } uses normal vision for typical menus, text, and visual cues.\r
desc-v-heavy = { $subject } has high visual demand, like tiny UI, color-only cues, or busy screens.\r
\r
desc-a-0 = { $subject } needs no sound at all. Deaf users can use and talk about everything in it.\r
desc-a-1 = { $subject } has sound that adds meaning or feel, but works fully without sound.\r
desc-a-low = { $subject } only needs basic sound awareness.\r
desc-a-std = { $subject } uses normal hearing for typical speech and sound cues.\r
desc-a-heavy = { $subject } requires good hearing, like rhythm timing or listening for sound direction.\r
\r
desc-i-low = { $subject } uses calm, simple actions.\r
desc-i-std = { $subject } uses normal speed and everyday controls.\r
desc-i-heavy = { $subject } needs fast reactions, strict timers, or intense controls.\r
\r
desc-l-0 = { $subject } has no words anywhere.\r
desc-l-1 = { $subject } has words, but works using icons and visuals alone.\r
desc-l-low = { $subject } only uses simple words, short labels, and clear prompts.\r
desc-l-std = { $subject } uses normal language for everyday menus and dialogue.\r
desc-l-heavy = { $subject } uses heavy language, like long text, wordplay, or fast speech.\r
\r
assisted-v = Includes vision options like colorblind modes or resizable UI.\r
assisted-a = Includes sound options like captions or separate volume sliders.\r
assisted-i = Includes input options like custom keybinds or assist modes.\r
assisted-l = Includes language options like dyslexia-friendly fonts or plain language.\r
\r
extra-accepted-input = Accepted input: { $methods }.\r
extra-or = or\r
extra-no-lang = No written or spoken words.\r
extra-lang-count = Supports { $count } languages.\r
extra-lang-list = Supported { $count ->\r
    [one] language\r
   *[other] languages\r
}: { $list }.\r
\r
# Browse page\r
search-title = Browse Registry - VAIL\r
search-empty-title = No matching entries found\r
search-empty-body = Can't find what you need?\r
search-empty-cta = Add it yourself\r
search-inspect-tag = Inspect VAIL tag\r
search-pagination = Pagination\r
search-prev = Previous\r
search-next = Next\r
search-page-of = Page { $current } of { $total }\r
search-status = Showing { $shown } of { $total } { $total ->\r
    [one] entry\r
   *[other] entries\r
}, page { $current } of { $totalPages }.\r
search-status-empty = No matching entries found.\r
\r
# Quiz page\r
quiz-title = Create a VAIL Tag - VAIL\r
quiz-step-status = Step { $current } of { $total }\r
quiz-cat-heading = What is this for?\r
quiz-cat-game = Game\r
quiz-cat-game-desc = Video game or interactive game\r
quiz-cat-software = Software\r
quiz-cat-software-desc = App, tool, or program\r
quiz-cat-website = Website\r
quiz-cat-website-desc = Web page or online store\r
quiz-cat-service = Service\r
quiz-cat-service-desc = Banking, booking, travel, or support\r
quiz-cat-experience = Experience\r
quiz-cat-experience-desc = VR/AR, escape room, or museum\r
quiz-cat-thing = Thing\r
quiz-cat-thing-desc = Device, ticket machine, or other thing\r
\r
quiz-v-tier-heading = How much sight does { $subject-mid } need?\r
quiz-v-assisted-heading = Does { $subject-mid } include vision options?\r
quiz-v-assisted-yes-desc = Colorblind modes, resizable UI, high contrast, or screen narration\r
quiz-v-assisted-no-desc = No built-in vision options\r
\r
quiz-a-tier-heading = How much hearing does { $subject-mid } need?\r
quiz-a-assisted-heading = Does { $subject-mid } include sound options?\r
quiz-a-assisted-yes-desc = Captions, visual sound cues, or separate volume sliders\r
quiz-a-assisted-no-desc = No built-in sound options\r
\r
quiz-i-tier-heading = How demanding are the controls and timing for { $subject-mid }?\r
quiz-i-tier-note = Input is always needed, so \`0\` and \`1\` do not apply.\r
quiz-i-assisted-heading = Does { $subject-mid } include input options?\r
quiz-i-assisted-yes-desc = Custom keybinds, toggle instead of hold, speed sliders, or assist modes\r
quiz-i-assisted-no-desc = No built-in input options\r
quiz-i-methods-heading = Which input devices work with it?\r
quiz-i-methods-placeholder = e.g. Mouse + Keyboard, Touch\r
quiz-i-methods-group = Input option { $index }\r
quiz-i-methods-remove = Remove input option\r
quiz-i-methods-add = + Add another input option\r
\r
quiz-l-tier-heading = How complex is the language in { $subject-mid }?\r
quiz-l-assisted-heading = Does { $subject-mid } include language options?\r
quiz-l-assisted-yes-desc = Dyslexia-friendly fonts, plain language, or word guides\r
quiz-l-assisted-no-desc = No built-in language options\r
quiz-l-count-heading = How many languages does { $subject-mid } have?\r
quiz-l-count-aria = Number of supported languages\r
quiz-l-count-error = Enter a whole number of 1 or more.\r
quiz-l-count-note = Written as \`({ $count })\`.\r
quiz-l-codes-heading = Which { $count ->\r
    [one] language\r
   *[other] languages\r
} does { $subject-mid } have?\r
quiz-l-search-placeholder = Search languages (e.g. English, ja, Spanish)\r
quiz-l-search-aria = Search languages\r
quiz-l-selected-count = { $selected } / { $total } selected\r
quiz-l-empty = No languages match "{ $query }".\r
\r
quiz-yes = Yes\r
quiz-no = No\r
quiz-result-heading = Your VAIL tag is ready\r
quiz-open-explainer = Open in Explainer\r
quiz-snippet-url = Explainer Link\r
quiz-snippet-tag = Plain Tag\r
quiz-copy = Copy\r
quiz-copied = Copied!\r
quiz-back = Back\r
quiz-start-over = Start Over\r
quiz-continue = Continue\r
quiz-finish = Finish\r
quiz-add-to-registry = Add to registry\r
\r
# Registry item & trait pages\r
item-meta-desc = { $title } ({ $category }) VAIL accessibility tag: { $vail }.\r
item-edit-entry = Edit on GitHub\r
item-like-this-g = Games like this\r
item-like-this-s = Software like this\r
item-like-this-w = Websites like this\r
item-like-this-v = Services like this\r
item-like-this-e = Experiences like this\r
item-like-this-t = Things like this\r
\r
trait-across-categories = Across categories ({ $count })\r
trait-no-vision = No vision needed\r
trait-optional-vision = Optional vision\r
trait-low-vision = Low vision demand\r
trait-assisted-vision = Assisted vision options\r
trait-heavy-vision = Heavy vision demand\r
trait-no-audio = No audio needed\r
trait-optional-audio = Optional audio\r
trait-low-audio = Low audio demand\r
trait-assisted-audio = Assisted audio options\r
trait-heavy-audio = Heavy audio demand\r
trait-low-input = Low input demand\r
trait-assisted-input = Assisted input options\r
trait-heavy-input = Heavy input demand\r
trait-no-language = Language-free\r
trait-optional-language = Optional language\r
trait-low-language = Basic language\r
trait-assisted-language = Assisted language options\r
trait-heavy-language = Heavy language demand\r
\r
# Submit page\r
submit-title = Add to Registry\r
submit-lead = Add a line to registry.csv on GitHub and open a pull request.\r
submit-open-github = Edit registry.csv on GitHub\r
\r
# Toki Pona lacks CLDR data\r
lang-tp = Toki Pona\r
`,xe={tp:`toki pona`},q=`vail-locale-v1`,J=Object.assign({"./locales/af.ftl":()=>o(()=>import(`./QWLbzUFi.js`).then(e=>e.default),[],import.meta.url),"./locales/ar.ftl":()=>o(()=>import(`./B-Az12RX.js`).then(e=>e.default),[],import.meta.url),"./locales/az.ftl":()=>o(()=>import(`./CYpkzDk8.js`).then(e=>e.default),[],import.meta.url),"./locales/be.ftl":()=>o(()=>import(`./DHEF0wvQ.js`).then(e=>e.default),[],import.meta.url),"./locales/bg.ftl":()=>o(()=>import(`./CTD7CBMB.js`).then(e=>e.default),[],import.meta.url),"./locales/bn.ftl":()=>o(()=>import(`./d3zD0C9z.js`).then(e=>e.default),[],import.meta.url),"./locales/bs.ftl":()=>o(()=>import(`./YD2nuHLK.js`).then(e=>e.default),[],import.meta.url),"./locales/ca.ftl":()=>o(()=>import(`./DbloOaKw.js`).then(e=>e.default),[],import.meta.url),"./locales/cs.ftl":()=>o(()=>import(`./Cj8kuHrx.js`).then(e=>e.default),[],import.meta.url),"./locales/cy.ftl":()=>o(()=>import(`./CPJUtT_C.js`).then(e=>e.default),[],import.meta.url),"./locales/da.ftl":()=>o(()=>import(`./BN0i8X_M.js`).then(e=>e.default),[],import.meta.url),"./locales/de.ftl":()=>o(()=>import(`./DXHZk_TA.js`).then(e=>e.default),[],import.meta.url),"./locales/el.ftl":()=>o(()=>import(`./BTPh1Jy9.js`).then(e=>e.default),[],import.meta.url),"./locales/es.ftl":()=>o(()=>import(`./BLjVY50H.js`).then(e=>e.default),[],import.meta.url),"./locales/et.ftl":()=>o(()=>import(`./B_IVqU_S.js`).then(e=>e.default),[],import.meta.url),"./locales/fa.ftl":()=>o(()=>import(`./CElHxVPV.js`).then(e=>e.default),[],import.meta.url),"./locales/fi.ftl":()=>o(()=>import(`./DjFwDrLY.js`).then(e=>e.default),[],import.meta.url),"./locales/fr.ftl":()=>o(()=>import(`./DRxWHzXX.js`).then(e=>e.default),[],import.meta.url),"./locales/ga.ftl":()=>o(()=>import(`./NmSeM5r3.js`).then(e=>e.default),[],import.meta.url),"./locales/gu.ftl":()=>o(()=>import(`./D4cYl3tb.js`).then(e=>e.default),[],import.meta.url),"./locales/he.ftl":()=>o(()=>import(`./Cw8wzClD.js`).then(e=>e.default),[],import.meta.url),"./locales/hi.ftl":()=>o(()=>import(`./-xX6x4Js.js`).then(e=>e.default),[],import.meta.url),"./locales/hr.ftl":()=>o(()=>import(`./BECHJ8xk.js`).then(e=>e.default),[],import.meta.url),"./locales/hu.ftl":()=>o(()=>import(`./DGYad-m4.js`).then(e=>e.default),[],import.meta.url),"./locales/hy.ftl":()=>o(()=>import(`./DT_eGevq.js`).then(e=>e.default),[],import.meta.url),"./locales/id.ftl":()=>o(()=>import(`./CkrT8cxn.js`).then(e=>e.default),[],import.meta.url),"./locales/is.ftl":()=>o(()=>import(`./3xAPjwAu.js`).then(e=>e.default),[],import.meta.url),"./locales/it.ftl":()=>o(()=>import(`./Bob0IqFB.js`).then(e=>e.default),[],import.meta.url),"./locales/ja.ftl":()=>o(()=>import(`./D1TUkaaU.js`).then(e=>e.default),[],import.meta.url),"./locales/ka.ftl":()=>o(()=>import(`./BokKXwu2.js`).then(e=>e.default),[],import.meta.url),"./locales/kk.ftl":()=>o(()=>import(`./E7CUW8Dm.js`).then(e=>e.default),[],import.meta.url),"./locales/kn.ftl":()=>o(()=>import(`./8ddpAGKX.js`).then(e=>e.default),[],import.meta.url),"./locales/ko.ftl":()=>o(()=>import(`./B9KWdopE.js`).then(e=>e.default),[],import.meta.url),"./locales/lt.ftl":()=>o(()=>import(`./C21-DilI.js`).then(e=>e.default),[],import.meta.url),"./locales/lv.ftl":()=>o(()=>import(`./CUlFOxAu.js`).then(e=>e.default),[],import.meta.url),"./locales/mk.ftl":()=>o(()=>import(`./BmkmlnWx.js`).then(e=>e.default),[],import.meta.url),"./locales/ml.ftl":()=>o(()=>import(`./BsDHsFKH.js`).then(e=>e.default),[],import.meta.url),"./locales/mr.ftl":()=>o(()=>import(`./CdpnBKU8.js`).then(e=>e.default),[],import.meta.url),"./locales/ms.ftl":()=>o(()=>import(`./BlQyyTi-.js`).then(e=>e.default),[],import.meta.url),"./locales/nl.ftl":()=>o(()=>import(`./CIHg1JBd.js`).then(e=>e.default),[],import.meta.url),"./locales/no.ftl":()=>o(()=>import(`./BSnnib7l.js`).then(e=>e.default),[],import.meta.url),"./locales/pa.ftl":()=>o(()=>import(`./CepG64Mn.js`).then(e=>e.default),[],import.meta.url),"./locales/pl.ftl":()=>o(()=>import(`./CXF4HBve.js`).then(e=>e.default),[],import.meta.url),"./locales/pt.ftl":()=>o(()=>import(`./DkA5GfvD.js`).then(e=>e.default),[],import.meta.url),"./locales/ro.ftl":()=>o(()=>import(`./DGGbsfpg.js`).then(e=>e.default),[],import.meta.url),"./locales/ru.ftl":()=>o(()=>import(`./B2BugkHC.js`).then(e=>e.default),[],import.meta.url),"./locales/sk.ftl":()=>o(()=>import(`./NovWZEgh.js`).then(e=>e.default),[],import.meta.url),"./locales/sl.ftl":()=>o(()=>import(`./BO0wD3wp.js`).then(e=>e.default),[],import.meta.url),"./locales/sq.ftl":()=>o(()=>import(`./OwEuHH_R.js`).then(e=>e.default),[],import.meta.url),"./locales/sr.ftl":()=>o(()=>import(`./CoxJIlrd.js`).then(e=>e.default),[],import.meta.url),"./locales/sv.ftl":()=>o(()=>import(`./Lo8i-cQ8.js`).then(e=>e.default),[],import.meta.url),"./locales/sw.ftl":()=>o(()=>import(`./CYuwcAy2.js`).then(e=>e.default),[],import.meta.url),"./locales/ta.ftl":()=>o(()=>import(`./bdS52fV6.js`).then(e=>e.default),[],import.meta.url),"./locales/te.ftl":()=>o(()=>import(`./DllzwmnY.js`).then(e=>e.default),[],import.meta.url),"./locales/th.ftl":()=>o(()=>import(`./-bH1z9LI.js`).then(e=>e.default),[],import.meta.url),"./locales/tl.ftl":()=>o(()=>import(`./78hfBp1z.js`).then(e=>e.default),[],import.meta.url),"./locales/tp.ftl":()=>o(()=>import(`./DtyrvNBC.js`).then(e=>e.default),[],import.meta.url),"./locales/tr.ftl":()=>o(()=>import(`./DWA2_0oC.js`).then(e=>e.default),[],import.meta.url),"./locales/uk.ftl":()=>o(()=>import(`./DJ6JIxqZ.js`).then(e=>e.default),[],import.meta.url),"./locales/ur.ftl":()=>o(()=>import(`./BBM3hI0g.js`).then(e=>e.default),[],import.meta.url),"./locales/uz.ftl":()=>o(()=>import(`./BHqVbzBn.js`).then(e=>e.default),[],import.meta.url),"./locales/vi.ftl":()=>o(()=>import(`./DSS2G20N.js`).then(e=>e.default),[],import.meta.url),"./locales/zh.ftl":()=>o(()=>import(`./CgdE4VZF.js`).then(e=>e.default),[],import.meta.url)}),Se=new Set(a),Y=[...i,...a].filter(e=>e===`en`||!!J[`./locales/${e}.ftl`]);function Ce(e){return Se.has(e)}function X(e,t){let n=new k(e,{useIsolating:!1});return n.addResource(new me(t)),n}var Z=X(`en`,be),Q=new Map([[`en`,Z]]);function we(e){let t=xe[e];if(t)return t;try{if(typeof Intl<`u`&&Intl.DisplayNames){let t=new Intl.DisplayNames([e],{type:`language`}).of(e);if(t)return t.charAt(0).toUpperCase()+t.slice(1)}}catch{}return e.toUpperCase()}function $(e){return typeof e==`string`&&Y.includes(e)}var Te=new class{#e=n(`en`);get locale(){return r(this.#e)}set locale(t){e(this.#e,t,!0)}#t=n(t(Z));get activeBundle(){return r(this.#t)}set activeBundle(t){e(this.#t,t,!0)}initialized=!1;has(e){return!!(this.activeBundle.getMessage(e)?.value||Z.getMessage(e)?.value)}t(e,t){let n=this.activeBundle.getMessage(e);if(n?.value)return this.activeBundle.formatPattern(n.value,t);let r=Z.getMessage(e);return r?.value?Z.formatPattern(r.value,t):e}async loadLocale(e){let t=Q.get(e);if(!t){let n=J[`./locales/${e}.ftl`];n?(t=X(e,await n()),Q.set(e,t)):t=Z}this.locale=e,this.activeBundle=t}async init(e={}){if(typeof window>`u`)return;let{routeLocale:t,isCoreRoute:n=!1}=e;if(t){this.initialized=!0,await this.setLocale(t,{persist:!1});return}if(this.initialized)return;this.initialized=!0;let r=`en`,i=!1,a=!1;try{let e=new URLSearchParams(window.location.search).get(`lang`)?.trim().toLowerCase();$(e)&&(r=e,i=!0,a=!0)}catch{}if(!i)try{let e=localStorage.getItem(q);$(e)&&(r=e,i=!0)}catch{}if(!i&&typeof navigator<`u`){let e=ye(navigator.languages?.length?navigator.languages:[navigator.language],Y,{defaultLocale:`en`});e.length>0&&$(e[0])&&(r=e[0])}r!==`en`||a?await this.setLocale(r,{persist:a}):document.documentElement.lang=`en`,n&&this.syncCoreUrl(r)}syncCoreUrl(e){if(typeof window>`u`)return;let{pathname:t,search:n,hash:r}=window.location,i=t.split(`/`).filter(Boolean),a=i[0],o=a&&$(a)?i.slice(1):i,s=`/${e}/${o.length>0?`${o.join(`/`)}/`:``}`;s!==t&&window.history.replaceState(window.history.state,``,`${s}${n}${r}`)}async setLocale(e,t={}){let{persist:n=!0}=t,r=Q.get(e);if(!r){let t=J[`./locales/${e}.ftl`];t?(r=X(e,await t()),Q.set(e,r)):r=Z}if(this.locale=e,this.activeBundle=r,typeof document<`u`&&(document.documentElement.lang=e),n)try{localStorage.setItem(q,e)}catch{}}};export{$ as a,Ce as i,we as n,Te as r,Y as t};