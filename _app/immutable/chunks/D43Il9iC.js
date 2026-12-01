import{t as e}from"./DclECHGd.js";import{$ as t,ct as n,et as r,st as i}from"./BFYlsmip.js";var a=class{constructor(e){this.value=e}valueOf(){return this.value}},o=class extends a{constructor(e=`???`){super(e)}toString(e){return`{${this.value}}`}},s=class extends a{constructor(e,t={}){super(e),this.opts=t}toString(e){if(e)try{return e.memoizeIntlObject(Intl.NumberFormat,this.opts).format(this.value)}catch(t){e.reportError(t)}return this.value.toString(10)}},c=class e extends a{static supportsValue(t){if(typeof t==`number`||t instanceof Date)return!0;if(t instanceof a)return e.supportsValue(t.valueOf());if(`Temporal`in globalThis){let e=globalThis.Temporal;if(t instanceof e.Instant||t instanceof e.PlainDateTime||t instanceof e.PlainDate||t instanceof e.PlainMonthDay||t instanceof e.PlainTime||t instanceof e.PlainYearMonth)return!0}return!1}constructor(t,n={}){t instanceof e?(n={...t.opts,...n},t=t.value):t instanceof a&&(t=t.valueOf()),typeof t==`object`&&`calendarId`in t&&n.calendar===void 0&&(n={...n,calendar:t.calendarId}),super(t),this.opts=n}[Symbol.toPrimitive](e){return e===`string`?this.toString():this.toNumber()}toNumber(){let e=this.value;if(typeof e==`number`)return e;if(e instanceof Date)return e.getTime();if(`epochMilliseconds`in e)return e.epochMilliseconds;if(`toZonedDateTime`in e)return e.toZonedDateTime(`UTC`).epochMilliseconds;throw TypeError(`Unwrapping a non-number value as a number`)}toString(e){if(e)try{return e.memoizeIntlObject(Intl.DateTimeFormat,this.opts).format(this.value)}catch(t){e.reportError(t)}return typeof this.value==`number`||this.value instanceof Date?new Date(this.value).toISOString():this.value.toString()}},l=100,u=`⁨`,d=`⁩`;function f(e,t,n){return n===t||n instanceof s&&t instanceof s&&n.value===t.value||t instanceof s&&typeof n==`string`&&n===e.memoizeIntlObject(Intl.PluralRules,t.opts).select(t.value)}function p(e,t,n){return t[n]?S(e,t[n].value):(e.reportError(RangeError(`No default`)),new o)}function m(e,t){let n=[],r=Object.create(null);for(let i of t)i.type===`narg`?r[i.name]=h(e,i.value):n.push(h(e,i));return{positional:n,named:r}}function h(e,t){switch(t.type){case`str`:return t.value;case`num`:return new s(t.value,{minimumFractionDigits:t.precision});case`var`:return g(e,t);case`mesg`:return _(e,t);case`term`:return v(e,t);case`func`:return y(e,t);case`select`:return b(e,t);default:return new o}}function g(e,{name:t}){let n;if(e.params){if(Object.prototype.hasOwnProperty.call(e.params,t))n=e.params[t];else return new o(`$${t}`)}else if(e.args&&Object.prototype.hasOwnProperty.call(e.args,t))n=e.args[t];else return e.reportError(ReferenceError(`Unknown variable: $${t}`)),new o(`$${t}`);if(n instanceof a)return n;switch(typeof n){case`string`:return n;case`number`:return new s(n);case`object`:if(c.supportsValue(n))return new c(n);default:return e.reportError(TypeError(`Variable type not supported: $${t}, ${typeof n}`)),new o(`$${t}`)}}function _(e,{name:t,attr:n}){let r=e.bundle._messages.get(t);if(!r)return e.reportError(ReferenceError(`Unknown message: ${t}`)),new o(t);if(n){let i=r.attributes[n];return i?S(e,i):(e.reportError(ReferenceError(`Unknown attribute: ${n}`)),new o(`${t}.${n}`))}return r.value?S(e,r.value):(e.reportError(ReferenceError(`No value: ${t}`)),new o(t))}function v(e,{name:t,attr:n,args:r}){let i=`-${t}`,a=e.bundle._terms.get(i);if(!a)return e.reportError(ReferenceError(`Unknown term: ${i}`)),new o(i);if(n){let t=a.attributes[n];if(t){e.params=m(e,r).named;let n=S(e,t);return e.params=null,n}return e.reportError(ReferenceError(`Unknown attribute: ${n}`)),new o(`${i}.${n}`)}e.params=m(e,r).named;let s=S(e,a.value);return e.params=null,s}function y(e,{name:t,args:n}){let r=e.bundle._functions[t];if(!r)return e.reportError(ReferenceError(`Unknown function: ${t}()`)),new o(`${t}()`);if(typeof r!=`function`)return e.reportError(TypeError(`Function ${t}() is not callable`)),new o(`${t}()`);try{let t=m(e,n);return r(t.positional,t.named)}catch(n){return e.reportError(n),new o(`${t}()`)}}function b(e,{selector:t,variants:n,star:r}){let i=h(e,t);if(i instanceof o)return p(e,n,r);for(let t of n)if(f(e,i,h(e,t.key)))return S(e,t.value);return p(e,n,r)}function x(e,t){if(e.dirty.has(t))return e.reportError(RangeError(`Cyclic reference`)),new o;e.dirty.add(t);let n=[],r=e.bundle._useIsolating&&t.length>1;for(let i of t)if(typeof i==`string`)n.push(e.bundle._transform(i));else{if(e.placeables++,e.placeables>l)throw e.dirty.delete(t),RangeError(`Too many placeables expanded: ${e.placeables}, max allowed is ${l}`);r&&n.push(u),n.push(h(e,i).toString(e)),r&&n.push(d)}return e.dirty.delete(t),n.join(``)}function S(e,t){return typeof t==`string`?e.bundle._transform(t):x(e,t)}var C=class{constructor(e,t,n){this.dirty=new WeakSet,this.params=null,this.placeables=0,this.bundle=e,this.errors=t,this.args=n}reportError(e){if(!this.errors||!(e instanceof Error))throw e;this.errors.push(e)}memoizeIntlObject(e,t){let n=this.bundle._intls.get(e);n||(n={},this.bundle._intls.set(e,n));let r=JSON.stringify(t);return n[r]||(n[r]=new e(this.bundle.locales,t)),n[r]}};function w(e,t){let n=Object.create(null);for(let[r,i]of Object.entries(e))t.includes(r)&&(n[r]=i.valueOf());return n}var T=[`unitDisplay`,`currencyDisplay`,`useGrouping`,`minimumIntegerDigits`,`minimumFractionDigits`,`maximumFractionDigits`,`minimumSignificantDigits`,`maximumSignificantDigits`];function ee(e,t){let n=e[0];if(n instanceof o)return new o(`NUMBER(${n.valueOf()})`);if(n instanceof s)return new s(n.valueOf(),{...n.opts,...w(t,T)});if(n instanceof c)return new s(n.toNumber(),{...w(t,T)});throw TypeError(`Invalid argument to NUMBER`)}var te=[`dateStyle`,`timeStyle`,`fractionalSecondDigits`,`dayPeriod`,`hour12`,`weekday`,`era`,`year`,`month`,`day`,`hour`,`minute`,`second`,`timeZoneName`];function ne(e,t){let n=e[0];if(n instanceof o)return new o(`DATETIME(${n.valueOf()})`);if(n instanceof c||n instanceof s)return new c(n,w(t,te));throw TypeError(`Invalid argument to DATETIME`)}var E=new Map;function re(e){let t=Array.isArray(e)?e.join(` `):e,n=E.get(t);return n===void 0&&(n=new Map,E.set(t,n)),n}var ie=class{constructor(e,{functions:t,useIsolating:n=!0,transform:r=e=>e}={}){this._terms=new Map,this._messages=new Map,this.locales=Array.isArray(e)?e:[e],this._functions={NUMBER:ee,DATETIME:ne,...t},this._useIsolating=n,this._transform=r,this._intls=re(e)}hasMessage(e){return this._messages.has(e)}getMessage(e){return this._messages.get(e)}addResource(e,{allowOverrides:t=!1}={}){let n=[];for(let r=0;r<e.body.length;r++){let i=e.body[r];if(i.id.startsWith(`-`)){if(t===!1&&this._terms.has(i.id)){n.push(Error(`Attempt to override an existing term: "${i.id}"`));continue}this._terms.set(i.id,i)}else{if(t===!1&&this._messages.has(i.id)){n.push(Error(`Attempt to override an existing message: "${i.id}"`));continue}this._messages.set(i.id,i)}}return n}formatPattern(e,t=null,n=null){if(typeof e==`string`)return this._transform(e);let r=new C(this,n,t);try{return x(r,e).toString(r)}catch(e){if(r.errors&&e instanceof Error)return r.errors.push(e),new o().toString(r);throw e}}},D=/^(-?[a-zA-Z][\w-]*) *= */gm,O=/\.([a-zA-Z][\w-]*) *= */y,ae=/\*?\[/y,k=/(-?[0-9]+(?:\.([0-9]+))?)/y,oe=/([a-zA-Z][\w-]*)/y,A=/([$-])?([a-zA-Z][\w-]*)(?:\.([a-zA-Z][\w-]*))?/y,j=/^[A-Z][A-Z0-9_-]*$/,M=/([^{}\n\r]+)/y,se=/([^\\"\n\r]*)/y,N=/\\([\\"])/y,P=/\\u([a-fA-F0-9]{4})|\\U([a-fA-F0-9]{6})/y,ce=/^\n+/,F=/ +$/,le=/ *\r?\n/g,I=/( *)$/,L=/{\s*/y,R=/\s*}/y,z=/\[\s*/y,B=/\s*] */y,V=/\s*\(\s*/y,H=/\s*->\s*/y,U=/\s*:\s*/y,ue=/\s*,?\s*/y,de=/\s+/y,fe=class{constructor(e){this.body=[],D.lastIndex=0;let t=0;for(;;){let n=D.exec(e);if(n===null)break;t=D.lastIndex;try{this.body.push(s(n[1]))}catch(e){if(e instanceof SyntaxError)continue;throw e}}function n(n){return n.lastIndex=t,n.test(e)}function r(n,r){if(e[t]===n)return t++,!0;if(r)throw new r(`Expected ${n}`);return!1}function i(e,r){if(n(e))return t=e.lastIndex,!0;if(r)throw new r(`Expected ${e.toString()}`);return!1}function a(n){n.lastIndex=t;let r=n.exec(e);if(r===null)throw SyntaxError(`Expected ${n.toString()}`);return t=n.lastIndex,r}function o(e){return a(e)[1]}function s(e){let t=l(),n=c();if(t===null&&Object.keys(n).length===0)throw SyntaxError(`Expected message value or attributes`);return{id:e,value:t,attributes:n}}function c(){let e=Object.create(null);for(;n(O);){let t=o(O),n=l();if(n===null)throw SyntaxError(`Expected attribute value`);e[t]=n}return e}function l(){let r;if(n(M)&&(r=o(M)),e[t]===`{`||e[t]===`}`)return u(r?[r]:[],1/0);let i=x();return i?r?u([r,i],i.length):(i.value=S(i.value,ce),u([i],i.length)):r?S(r,F):null}function u(r=[],i){for(;;){if(n(M)){r.push(o(M));continue}if(e[t]===`{`){r.push(d());continue}if(e[t]===`}`)throw SyntaxError(`Unbalanced closing brace`);let a=x();if(a)r.push(a),i=Math.min(i,a.length);else break}let a=r.length-1,s=r[a];typeof s==`string`&&(r[a]=S(s,F));let c=[];for(let e of r)e instanceof W&&(e=e.value.slice(0,e.value.length-i)),e&&c.push(e);return c}function d(){i(L,SyntaxError);let e=f();if(i(R))return e;if(i(H)){let t=h();return i(R,SyntaxError),{type:`select`,selector:e,...t}}throw SyntaxError(`Unclosed placeable`)}function f(){if(e[t]===`{`)return d();if(n(A)){let[,e,t,n=null]=a(A);if(e===`$`)return{type:`var`,name:t};if(i(V)){let r=p();if(e===`-`)return{type:`term`,name:t,attr:n,args:r};if(j.test(t))return{type:`func`,name:t,args:r};throw SyntaxError(`Function names must be all upper-case`)}return e===`-`?{type:`term`,name:t,attr:n,args:[]}:{type:`mesg`,name:t,attr:n}}return _()}function p(){let n=[];for(;;){switch(e[t]){case`)`:return t++,n;case void 0:throw SyntaxError(`Unclosed argument list`)}n.push(m()),i(ue)}}function m(){let e=f();return e.type===`mesg`&&i(U)?{type:`narg`,name:e.name,value:_()}:e}function h(){let e=[],t=0,i;for(;n(ae);){r(`*`)&&(i=t);let n=g(),a=l();if(a===null)throw SyntaxError(`Expected variant value`);e[t++]={key:n,value:a}}if(t===0)return null;if(i===void 0)throw SyntaxError(`Expected default variant`);return{variants:e,star:i}}function g(){i(z,SyntaxError);let e;return e=n(k)?v():{type:`str`,value:o(oe)},i(B,SyntaxError),e}function _(){if(n(k))return v();if(e[t]===`"`)return y();throw SyntaxError(`Invalid expression`)}function v(){let[,e,t=``]=a(k),n=t.length;return{type:`num`,value:parseFloat(e),precision:n}}function y(){r(`"`,SyntaxError);let n=``;for(;;)if(n+=o(se),e[t]===`\\`)n+=b();else{if(r(`"`))return{type:`str`,value:n};throw SyntaxError(`Unclosed string literal`)}}function b(){if(n(N))return o(N);if(n(P)){let[,e,t]=a(P),n=parseInt(e||t,16);return n<=55295||57344<=n?String.fromCodePoint(n):`�`}throw SyntaxError(`Unknown escape sequence`)}function x(){let n=t;switch(i(de),e[t]){case`.`:case`[`:case`*`:case`}`:case void 0:return!1;case`{`:return C(e.slice(n,t))}return e[t-1]===` `&&C(e.slice(n,t))}function S(e,t){return e.replace(t,``)}function C(e){let t=e.replace(le,`
`),n=I.exec(e)[1].length;return new W(t,n)}}},W=class{constructor(e,t){this.value=e,this.length=t}},pe=RegExp(`^([a-z]{2,3}|\\*)(?:-([a-z]{4}|\\*))?(?:-([a-z]{2}|\\*))?(?:-(([0-9][a-z0-9]{3}|[a-z0-9]{5,8})|\\*))?$`,`i`),G=class{constructor(e){let t=pe.exec(e.replace(/_/g,`-`));if(!t){this.isWellFormed=!1;return}let[,n,r,i,a]=t;n&&(this.language=n.toLowerCase()),r&&(this.script=r[0].toUpperCase()+r.slice(1)),i&&(this.region=i.toUpperCase()),this.variant=a,this.isWellFormed=!0}isEqual(e){return this.language===e.language&&this.script===e.script&&this.region===e.region&&this.variant===e.variant}matches(e,t=!1,n=!1){return(this.language===e.language||t&&this.language===void 0||n&&e.language===void 0)&&(this.script===e.script||t&&this.script===void 0||n&&e.script===void 0)&&(this.region===e.region||t&&this.region===void 0||n&&e.region===void 0)&&(this.variant===e.variant||t&&this.variant===void 0||n&&e.variant===void 0)}toString(){return[this.language,this.script,this.region,this.variant].filter(e=>e!==void 0).join(`-`)}clearVariants(){this.variant=void 0}clearRegion(){this.region=void 0}addLikelySubtags(){let e=he(this.toString().toLowerCase());return e?(this.language=e.language,this.script=e.script,this.region=e.region,this.variant=e.variant,!0):!1}},K={ar:`ar-arab-eg`,"az-arab":`az-arab-ir`,"az-ir":`az-arab-ir`,be:`be-cyrl-by`,da:`da-latn-dk`,el:`el-grek-gr`,en:`en-latn-us`,fa:`fa-arab-ir`,ja:`ja-jpan-jp`,ko:`ko-kore-kr`,pt:`pt-latn-br`,sr:`sr-cyrl-rs`,"sr-ru":`sr-latn-ru`,sv:`sv-latn-se`,ta:`ta-taml-in`,uk:`uk-cyrl-ua`,zh:`zh-hans-cn`,"zh-hant":`zh-hant-tw`,"zh-hk":`zh-hant-hk`,"zh-mo":`zh-hant-mo`,"zh-tw":`zh-hant-tw`,"zh-gb":`zh-hant-gb`,"zh-us":`zh-hant-us`},me=[`az`,`bg`,`cs`,`de`,`es`,`fi`,`fr`,`hu`,`it`,`lt`,`lv`,`nl`,`pl`,`ro`,`ru`];function he(e){if(Object.prototype.hasOwnProperty.call(K,e))return new G(K[e]);let t=new G(e);return t.language&&me.includes(t.language)?(t.region=t.language.toUpperCase(),t):null}function q(e,t,n){let r=new Set,i=new Map;for(let e of t)new G(e).isWellFormed&&i.set(e,new G(e));outer:for(let t of e){let e=t.toLowerCase(),a=new G(e);if(a.language!==void 0){for(let t of i.keys())if(e===t.toLowerCase()){if(r.add(t),i.delete(t),n===`lookup`)return Array.from(r);if(n===`filtering`)continue;continue outer}for(let[e,t]of i.entries())if(t.matches(a,!0,!1)){if(r.add(e),i.delete(e),n===`lookup`)return Array.from(r);if(n===`filtering`)continue;continue outer}if(a.addLikelySubtags()){for(let[e,t]of i.entries())if(t.matches(a,!0,!1)){if(r.add(e),i.delete(e),n===`lookup`)return Array.from(r);if(n===`filtering`)continue;continue outer}}a.clearVariants();for(let[e,t]of i.entries())if(t.matches(a,!0,!0)){if(r.add(e),i.delete(e),n===`lookup`)return Array.from(r);if(n===`filtering`)continue;continue outer}if(a.clearRegion(),a.addLikelySubtags()){for(let[e,t]of i.entries())if(t.matches(a,!0,!1)){if(r.add(e),i.delete(e),n===`lookup`)return Array.from(r);if(n===`filtering`)continue;continue outer}}a.clearRegion();for(let[e,t]of i.entries())if(t.matches(a,!0,!0)){if(r.add(e),i.delete(e),n===`lookup`)return Array.from(r);if(n===`filtering`)continue;continue outer}}}return Array.from(r)}function ge(e,t,{strategy:n=`filtering`,defaultLocale:r}={}){let i=q(Array.from(e??[]).map(String),Array.from(t??[]).map(String),n);if(n===`lookup`){if(r===void 0)throw Error("defaultLocale cannot be undefined for strategy `lookup`");i.length===0&&i.push(r)}else r&&!i.includes(r)&&i.push(r);return i}var _e=`# Shared / Navigation
skip-to-main = Skip to main content
nav-primary = Primary
nav-create = Create
nav-create-aria = Create VAIL tag
nav-search = Search
nav-search-aria = Search registry
nav-search-placeholder = Search by title or VAIL tag (e.g. Celeste, L0, I!*)
nav-a11y-aria = Display and reading accommodations
nav-lang-aria = Language: { $name }
opens-new-tab = (opens in a new tab)

# Accessibility menu
a11y-menu-title = Display & Reading
a11y-theme-label = Theme
a11y-theme-dark = Dark
a11y-theme-light = Light
a11y-theme-high-contrast = High Contrast
a11y-scale-label = Text Size
a11y-font-label = Reading Font
a11y-font-default = Default
a11y-font-hyperlegible = Hyperlegible
a11y-reset = Reset to defaults

# Language menu
lang-menu-title = Language
lang-search-placeholder = Search languages...
lang-search-aria = Search interface languages
lang-empty = No matching languages

# Home page
site-title = VAIL - Vision · Audio · Input · Language
site-description = VAIL is a compact, human-readable accessibility tag for software, games, and interactive things.
home-subtitle = Vision · Audio · Input · Language
home-lead = A compact accessibility tag for games, software, and interactive things. A VAIL tag tells you upfront what something expects from your sight, hearing, motor input, and language understanding.
home-create-cta = Create a VAIL Tag
home-example = Example:
home-example-aria = Inspect example VAIL tag { $tag }

home-demands = Demands
pillar-vision = Vision
pillar-vision-desc = Visual perception needed, from blind-playable to high visual clutter.
pillar-audio = Audio
pillar-audio-desc = Hearing needed, from silent-friendly to rhythm or sound-hunting cues.
pillar-input = Input
pillar-input-desc = Motor and timing demand plus supported hardware.
pillar-language = Language
pillar-language-desc = Reading load and localization support.

home-scale = Scale
tier-0-label = Unnecessary
tier-0-desc = Not needed for the full experience; nothing is lost without it (e.g. A0 silent or fully captioned, L0 wordless).
tier-1-label = Optional
tier-1-desc = Adds meaning, atmosphere, or gamefeel, but fully usable without it (e.g. music in A1, visuals in V1).
tier-low-label = Low
tier-low-desc = Minimal demand: large UI, relaxed pacing, or short basic labels.
tier-std-label = Standard
tier-std-desc = Typical baseline expectations for everyday software or games.
tier-heavy-label = Heavy
tier-heavy-desc = Strict demand: tight timers, audio-mandatory cues, tiny UI, or dense prose.
tier-assisted-label = Assisted
tier-assisted-desc = Append to any when accessibility accommodations or customization options exist.

home-devices-title = Input Device Codes (I)
home-devices-note = Adjacency = AND (mk), slash = OR (m/t).
home-lang-codes-title = Language Codes (L)
home-lang-codes-note = Lowercase ISO 639-1 codes follow the L tier.
home-lang-code-0 = Language-free (no code)
home-lang-code-1-3 = Codes joined by / (e.g. Len/de)
home-lang-code-4-plus = Total count in parens (e.g. L(12))

# Input devices
device-m = Mouse
device-k = Keyboard
device-t = Touch
device-p = Pen
device-g = Gamepad
device-w = Wheel
device-w-full = Steering wheel
device-n = Motion
device-b = Body
device-c = Camera
device-v = Voice
device-s = Switch
device-s-full = Adaptive switch
device-o = Other
device-o-full = Other input

# Categories
cat-g = game
cat-s = software
cat-t = thing

# Tag explainer & parser
explainer-no-tag = No VAIL tag provided
explainer-hint-other = Put the type of thing first (using + between words), then =, then the VAIL tag after the #.
explainer-hint-default = Put the VAIL tag after the # in the URL.
explainer-rejected-notice = Custom product label was replaced with "{ $label }" because only plain, safe words are shown.
explainer-invalid-title = Invalid VAIL Tag
explainer-expected-format = Expected format: V[tier][*]:A[tier][*]:I[tier][*][methods]:L[tier][*][langs]
explainer-read-overview = Read the VAIL overview
tag-aria = VAIL tag { $tag }

error-empty-tag = Empty VAIL tag.
error-slot-count = Expected 4 colon-separated slots (V:A:I:L), found { $count }.
error-invalid-input-tier = Input (I) cannot use tier 0 or 1; input is always required.
error-invalid-syntax = One or more slots do not match the VAIL syntax.

desc-v-0 = This { $category } needs no vision at all. Blind users can experience and discuss everything in it.
desc-v-1 = This { $category } has visuals that add atmosphere or feel, but it is fully usable without sight.
desc-v-low = This { $category } only needs basic sight, using large shapes, high contrast, and minimal UI.
desc-v-std = This { $category } expects standard vision for typical UI, text, and visual cues.
desc-v-heavy = This { $category } has high visual demand, such as tiny UI, color-only cues, or visual clutter.

desc-a-0 = This { $category } needs no audio at all. Deaf users can experience and discuss everything in it.
desc-a-1 = This { $category } has audio that adds atmosphere or feel, but it is fully usable without sound.
desc-a-low = This { $category } only needs minimal audio awareness.
desc-a-std = This { $category } expects standard hearing for typical dialogue and sound cues.
desc-a-heavy = This { $category } requires audio, such as rhythm timing or directional sound cues.

desc-i-0 = Input is always required to use this { $category }.
desc-i-1 = Input is always required to use this { $category }.
desc-i-low = This { $category } uses relaxed, simple actions with low cognitive load.
desc-i-std = This { $category } uses standard pacing and typical real-time interaction.
desc-i-heavy = This { $category } demands strict reflexes, tight timers, or heavy cognitive and motor load.

desc-l-0 = This { $category } is completely language-free with no words anywhere.
desc-l-1 = This { $category } includes words, but it is usable through icons and visuals alone.
desc-l-low = This { $category } only uses basic words, short UI labels, and simple prompts.
desc-l-std = This { $category } expects standard reading for normal dialogue and menus.
desc-l-heavy = This { $category } has heavy language demand, such as dense prose, wordplay, or fast reading.

assisted-v = Includes visual accommodations like colorblind modes or scalable UI.
assisted-a = Includes audio accommodations like captions or separate volume sliders.
assisted-i = Includes input accommodations like remappable controls or assist modes.
assisted-l = Includes language accommodations like dyslexia-friendly fonts or plain-language modes.

extra-accepted-input = Accepted input: { $methods }.
extra-or = or
extra-no-lang = No written or spoken language.
extra-lang-count = Supports { $count } languages.
extra-lang-list = Supported { $count ->
    [one] language
   *[other] languages
}: { $list }.

# Search page
search-title = Search Registry - VAIL
search-empty-title = No matching entries found
search-empty-body = Don't see what you're looking for? You can add a game, software, or thing to registry.csv by opening a pull request on GitHub.
search-empty-cta = Add via GitHub PR
search-inspect-tag = Inspect VAIL tag
search-pagination = Pagination
search-prev = Previous
search-next = Next
search-page-of = Page { $current } of { $total }
search-status = Showing { $shown } of { $total } { $total ->
    [one] entry
   *[other] entries
}, page { $current } of { $totalPages }.
search-status-empty = No matching entries found.

# Quiz page
quiz-title = Create a VAIL Tag - VAIL
quiz-step-status = Step { $current } of { $total }
quiz-cat-heading = What is it that we are talking about?
quiz-cat-game = Game
quiz-cat-game-desc = Video game or interactive game
quiz-cat-software = Software
quiz-cat-software-desc = App, tool, or web service
quiz-cat-thing = Thing
quiz-cat-thing-desc = General interactive object or media
quiz-cat-other = Other
quiz-cat-other-placeholder = e.g. board game, kiosk
quiz-cat-other-error = Please enter plain words (letters, numbers, spaces), up to 40 characters, without symbols or blocked words.

quiz-v-tier-heading = How much vision does this { $category } require?
quiz-v-assisted-heading = Does this { $category } include visual accommodations?
quiz-v-assisted-yes-desc = Colorblind palettes, scalable UI, high contrast, or menu narration
quiz-v-assisted-no-desc = No built-in visual accommodations

quiz-a-tier-heading = How much audio/hearing does this { $category } require?
quiz-a-assisted-heading = Does this { $category } include audio accommodations?
quiz-a-assisted-yes-desc = Captions, visual sound radars, or separate volume sliders
quiz-a-assisted-no-desc = No built-in audio accommodations

quiz-i-tier-heading = What is the motor & pacing demand for this { $category }?
quiz-i-tier-note = Input is always required, so 0 and 1 do not apply.
quiz-i-assisted-heading = Does this { $category } include input accommodations?
quiz-i-assisted-yes-desc = Remappable controls, toggle-to-hold, speed sliders, or assist modes
quiz-i-assisted-no-desc = No built-in input accommodations
quiz-i-methods-heading = Which input methods are supported?
quiz-i-methods-placeholder = e.g. Mouse + Keyboard, Touch
quiz-i-methods-group = Input option { $index }
quiz-i-methods-remove = Remove input option
quiz-i-methods-add = + Add another input option

quiz-l-tier-heading = How much reading/language does this { $category } require?
quiz-l-assisted-heading = Does this { $category } include language accommodations?
quiz-l-assisted-yes-desc = Dyslexia-friendly fonts, plain-language modes, or term glossaries
quiz-l-assisted-no-desc = No built-in language accommodations
quiz-l-count-heading = How many languages does this { $category } support?
quiz-l-count-aria = Number of supported languages
quiz-l-count-error = Enter a whole number of 1 or more.
quiz-l-count-note = Written as ({ $count }).
quiz-l-codes-heading = Which ISO 639-1 { $count ->
    [one] language code
   *[other] language codes
} does this { $category } support?
quiz-l-search-placeholder = Search languages (e.g. English, ja, Spanish)
quiz-l-search-aria = Search languages
quiz-l-selected-count = { $selected } / { $total } selected
quiz-l-empty = No languages match "{ $query }".

quiz-yes = Yes
quiz-no = No
quiz-result-heading = Your VAIL tag is ready
quiz-open-explainer = Open in Explainer
quiz-snippet-md = Markdown
quiz-snippet-html = HTML
quiz-snippet-url = Explainer Link
quiz-snippet-tag = Plain Tag
quiz-copy = Copy
quiz-copied = Copied!
quiz-back = Back
quiz-start-over = Start Over
quiz-continue = Continue
quiz-finish = Finish
`,J=[`en`,`de`],Y=`vail-locale-v1`,ve=Object.assign({"./locales/de.ftl":()=>e(()=>import(`./BrB1Gnqw.js`).then(e=>e.default),[],import.meta.url)});function X(e,t){let n=new ie(e,{useIsolating:!1});return n.addResource(new fe(t)),n}var Z=X(`en`,_e),Q=new Map([[`en`,Z]]);function ye(e){try{if(typeof Intl<`u`&&Intl.DisplayNames){let t=new Intl.DisplayNames([e],{type:`language`}).of(e);if(t)return t.charAt(0).toUpperCase()+t.slice(1)}}catch{}return e.toUpperCase()}function $(e){return e===`en`||e===`de`}var be=new class{#e=n(`en`);get locale(){return r(this.#e)}set locale(e){i(this.#e,e,!0)}#t=n(t(Z));get activeBundle(){return r(this.#t)}set activeBundle(e){i(this.#t,e,!0)}initialized=!1;t(e,t){let n=this.activeBundle.getMessage(e);if(n?.value)return this.activeBundle.formatPattern(n.value,t);let r=Z.getMessage(e);return r?.value?Z.formatPattern(r.value,t):e}async init(){if(this.initialized||typeof window>`u`)return;this.initialized=!0;let e=`en`,t=!1;try{let n=localStorage.getItem(Y);$(n)&&(e=n,t=!0)}catch{}if(!t&&typeof navigator<`u`){let t=ge(navigator.languages?.length?navigator.languages:[navigator.language],J,{defaultLocale:`en`});t.length>0&&$(t[0])&&(e=t[0])}e===`en`?document.documentElement.lang=`en`:await this.setLocale(e,{persist:!1})}async setLocale(e,t={}){let{persist:n=!0}=t,r=Q.get(e);if(!r){let t=ve[`./locales/${e}.ftl`];t?(r=X(e,await t()),Q.set(e,r)):r=Z}if(this.locale=e,this.activeBundle=r,typeof document<`u`&&(document.documentElement.lang=e),n)try{localStorage.setItem(Y,e)}catch{}}};export{ye as n,be as r,J as t};