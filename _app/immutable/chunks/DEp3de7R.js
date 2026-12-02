import{t as e}from"./DclECHGd.js";import{$ as t,A as n,B as r,E as i,H as a,M as o,N as s,Q as c,R as l,V as u,W as d,Z as f,b as p,ct as m,dt as h,et as ee,ft as g,j as _,mt as v,nt as y,pt as b,tt as x,ut as S,w as te,yt as C}from"./BDM50-0u.js";var w=class{constructor(e){this.value=e}valueOf(){return this.value}},T=class extends w{constructor(e=`???`){super(e)}toString(e){return`{${this.value}}`}},E=class extends w{constructor(e,t={}){super(e),this.opts=t}toString(e){if(e)try{return e.memoizeIntlObject(Intl.NumberFormat,this.opts).format(this.value)}catch(t){e.reportError(t)}return this.value.toString(10)}},D=class e extends w{static supportsValue(t){if(typeof t==`number`||t instanceof Date)return!0;if(t instanceof w)return e.supportsValue(t.valueOf());if(`Temporal`in globalThis){let e=globalThis.Temporal;if(t instanceof e.Instant||t instanceof e.PlainDateTime||t instanceof e.PlainDate||t instanceof e.PlainMonthDay||t instanceof e.PlainTime||t instanceof e.PlainYearMonth)return!0}return!1}constructor(t,n={}){t instanceof e?(n={...t.opts,...n},t=t.value):t instanceof w&&(t=t.valueOf()),typeof t==`object`&&`calendarId`in t&&n.calendar===void 0&&(n={...n,calendar:t.calendarId}),super(t),this.opts=n}[Symbol.toPrimitive](e){return e===`string`?this.toString():this.toNumber()}toNumber(){let e=this.value;if(typeof e==`number`)return e;if(e instanceof Date)return e.getTime();if(`epochMilliseconds`in e)return e.epochMilliseconds;if(`toZonedDateTime`in e)return e.toZonedDateTime(`UTC`).epochMilliseconds;throw TypeError(`Unwrapping a non-number value as a number`)}toString(e){if(e)try{return e.memoizeIntlObject(Intl.DateTimeFormat,this.opts).format(this.value)}catch(t){e.reportError(t)}return typeof this.value==`number`||this.value instanceof Date?new Date(this.value).toISOString():this.value.toString()}},O=100,ne=`⁨`,re=`⁩`;function ie(e,t,n){return n===t||n instanceof E&&t instanceof E&&n.value===t.value||t instanceof E&&typeof n==`string`&&n===e.memoizeIntlObject(Intl.PluralRules,t.opts).select(t.value)}function k(e,t,n){return t[n]?M(e,t[n].value):(e.reportError(RangeError(`No default`)),new T)}function A(e,t){let n=[],r=Object.create(null);for(let i of t)i.type===`narg`?r[i.name]=j(e,i.value):n.push(j(e,i));return{positional:n,named:r}}function j(e,t){switch(t.type){case`str`:return t.value;case`num`:return new E(t.value,{minimumFractionDigits:t.precision});case`var`:return ae(e,t);case`mesg`:return oe(e,t);case`term`:return se(e,t);case`func`:return ce(e,t);case`select`:return le(e,t);default:return new T}}function ae(e,{name:t}){let n;if(e.params){if(Object.prototype.hasOwnProperty.call(e.params,t))n=e.params[t];else return new T(`$${t}`)}else if(e.args&&Object.prototype.hasOwnProperty.call(e.args,t))n=e.args[t];else return e.reportError(ReferenceError(`Unknown variable: $${t}`)),new T(`$${t}`);if(n instanceof w)return n;switch(typeof n){case`string`:return n;case`number`:return new E(n);case`object`:if(D.supportsValue(n))return new D(n);default:return e.reportError(TypeError(`Variable type not supported: $${t}, ${typeof n}`)),new T(`$${t}`)}}function oe(e,{name:t,attr:n}){let r=e.bundle._messages.get(t);if(!r)return e.reportError(ReferenceError(`Unknown message: ${t}`)),new T(t);if(n){let i=r.attributes[n];return i?M(e,i):(e.reportError(ReferenceError(`Unknown attribute: ${n}`)),new T(`${t}.${n}`))}return r.value?M(e,r.value):(e.reportError(ReferenceError(`No value: ${t}`)),new T(t))}function se(e,{name:t,attr:n,args:r}){let i=`-${t}`,a=e.bundle._terms.get(i);if(!a)return e.reportError(ReferenceError(`Unknown term: ${i}`)),new T(i);if(n){let t=a.attributes[n];if(t){e.params=A(e,r).named;let n=M(e,t);return e.params=null,n}return e.reportError(ReferenceError(`Unknown attribute: ${n}`)),new T(`${i}.${n}`)}e.params=A(e,r).named;let o=M(e,a.value);return e.params=null,o}function ce(e,{name:t,args:n}){let r=e.bundle._functions[t];if(!r)return e.reportError(ReferenceError(`Unknown function: ${t}()`)),new T(`${t}()`);if(typeof r!=`function`)return e.reportError(TypeError(`Function ${t}() is not callable`)),new T(`${t}()`);try{let t=A(e,n);return r(t.positional,t.named)}catch(n){return e.reportError(n),new T(`${t}()`)}}function le(e,{selector:t,variants:n,star:r}){let i=j(e,t);if(i instanceof T)return k(e,n,r);for(let t of n)if(ie(e,i,j(e,t.key)))return M(e,t.value);return k(e,n,r)}function ue(e,t){if(e.dirty.has(t))return e.reportError(RangeError(`Cyclic reference`)),new T;e.dirty.add(t);let n=[],r=e.bundle._useIsolating&&t.length>1;for(let i of t)if(typeof i==`string`)n.push(e.bundle._transform(i));else{if(e.placeables++,e.placeables>O)throw e.dirty.delete(t),RangeError(`Too many placeables expanded: ${e.placeables}, max allowed is ${O}`);r&&n.push(ne),n.push(j(e,i).toString(e)),r&&n.push(re)}return e.dirty.delete(t),n.join(``)}function M(e,t){return typeof t==`string`?e.bundle._transform(t):ue(e,t)}var de=class{constructor(e,t,n){this.dirty=new WeakSet,this.params=null,this.placeables=0,this.bundle=e,this.errors=t,this.args=n}reportError(e){if(!this.errors||!(e instanceof Error))throw e;this.errors.push(e)}memoizeIntlObject(e,t){let n=this.bundle._intls.get(e);n||(n={},this.bundle._intls.set(e,n));let r=JSON.stringify(t);return n[r]||(n[r]=new e(this.bundle.locales,t)),n[r]}};function N(e,t){let n=Object.create(null);for(let[r,i]of Object.entries(e))t.includes(r)&&(n[r]=i.valueOf());return n}var fe=[`unitDisplay`,`currencyDisplay`,`useGrouping`,`minimumIntegerDigits`,`minimumFractionDigits`,`maximumFractionDigits`,`minimumSignificantDigits`,`maximumSignificantDigits`];function pe(e,t){let n=e[0];if(n instanceof T)return new T(`NUMBER(${n.valueOf()})`);if(n instanceof E)return new E(n.valueOf(),{...n.opts,...N(t,fe)});if(n instanceof D)return new E(n.toNumber(),{...N(t,fe)});throw TypeError(`Invalid argument to NUMBER`)}var me=[`dateStyle`,`timeStyle`,`fractionalSecondDigits`,`dayPeriod`,`hour12`,`weekday`,`era`,`year`,`month`,`day`,`hour`,`minute`,`second`,`timeZoneName`];function he(e,t){let n=e[0];if(n instanceof T)return new T(`DATETIME(${n.valueOf()})`);if(n instanceof D||n instanceof E)return new D(n,N(t,me));throw TypeError(`Invalid argument to DATETIME`)}var P=new Map;function ge(e){let t=Array.isArray(e)?e.join(` `):e,n=P.get(t);return n===void 0&&(n=new Map,P.set(t,n)),n}var _e=class{constructor(e,{functions:t,useIsolating:n=!0,transform:r=e=>e}={}){this._terms=new Map,this._messages=new Map,this.locales=Array.isArray(e)?e:[e],this._functions={NUMBER:pe,DATETIME:he,...t},this._useIsolating=n,this._transform=r,this._intls=ge(e)}hasMessage(e){return this._messages.has(e)}getMessage(e){return this._messages.get(e)}addResource(e,{allowOverrides:t=!1}={}){let n=[];for(let r=0;r<e.body.length;r++){let i=e.body[r];if(i.id.startsWith(`-`)){if(t===!1&&this._terms.has(i.id)){n.push(Error(`Attempt to override an existing term: "${i.id}"`));continue}this._terms.set(i.id,i)}else{if(t===!1&&this._messages.has(i.id)){n.push(Error(`Attempt to override an existing message: "${i.id}"`));continue}this._messages.set(i.id,i)}}return n}formatPattern(e,t=null,n=null){if(typeof e==`string`)return this._transform(e);let r=new de(this,n,t);try{return ue(r,e).toString(r)}catch(e){if(r.errors&&e instanceof Error)return r.errors.push(e),new T().toString(r);throw e}}},F=/^(-?[a-zA-Z][\w-]*) *= */gm,ve=/\.([a-zA-Z][\w-]*) *= */y,ye=/\*?\[/y,I=/(-?[0-9]+(?:\.([0-9]+))?)/y,be=/([a-zA-Z][\w-]*)/y,xe=/([$-])?([a-zA-Z][\w-]*)(?:\.([a-zA-Z][\w-]*))?/y,Se=/^[A-Z][A-Z0-9_-]*$/,L=/([^{}\n\r]+)/y,Ce=/([^\\"\n\r]*)/y,we=/\\([\\"])/y,Te=/\\u([a-fA-F0-9]{4})|\\U([a-fA-F0-9]{6})/y,Ee=/^\n+/,R=/ +$/,De=/ *\r?\n/g,Oe=/( *)$/,ke=/{\s*/y,z=/\s*}/y,Ae=/\[\s*/y,je=/\s*] */y,Me=/\s*\(\s*/y,Ne=/\s*->\s*/y,Pe=/\s*:\s*/y,Fe=/\s*,?\s*/y,Ie=/\s+/y,Le=class{constructor(e){this.body=[],F.lastIndex=0;let t=0;for(;;){let n=F.exec(e);if(n===null)break;t=F.lastIndex;try{this.body.push(s(n[1]))}catch(e){if(e instanceof SyntaxError)continue;throw e}}function n(n){return n.lastIndex=t,n.test(e)}function r(n,r){if(e[t]===n)return t++,!0;if(r)throw new r(`Expected ${n}`);return!1}function i(e,r){if(n(e))return t=e.lastIndex,!0;if(r)throw new r(`Expected ${e.toString()}`);return!1}function a(n){n.lastIndex=t;let r=n.exec(e);if(r===null)throw SyntaxError(`Expected ${n.toString()}`);return t=n.lastIndex,r}function o(e){return a(e)[1]}function s(e){let t=l(),n=c();if(t===null&&Object.keys(n).length===0)throw SyntaxError(`Expected message value or attributes`);return{id:e,value:t,attributes:n}}function c(){let e=Object.create(null);for(;n(ve);){let t=o(ve),n=l();if(n===null)throw SyntaxError(`Expected attribute value`);e[t]=n}return e}function l(){let r;if(n(L)&&(r=o(L)),e[t]===`{`||e[t]===`}`)return u(r?[r]:[],1/0);let i=b();return i?r?u([r,i],i.length):(i.value=x(i.value,Ee),u([i],i.length)):r?x(r,R):null}function u(r=[],i){for(;;){if(n(L)){r.push(o(L));continue}if(e[t]===`{`){r.push(d());continue}if(e[t]===`}`)throw SyntaxError(`Unbalanced closing brace`);let a=b();if(a)r.push(a),i=Math.min(i,a.length);else break}let a=r.length-1,s=r[a];typeof s==`string`&&(r[a]=x(s,R));let c=[];for(let e of r)e instanceof B&&(e=e.value.slice(0,e.value.length-i)),e&&c.push(e);return c}function d(){i(ke,SyntaxError);let e=f();if(i(z))return e;if(i(Ne)){let t=h();return i(z,SyntaxError),{type:`select`,selector:e,...t}}throw SyntaxError(`Unclosed placeable`)}function f(){if(e[t]===`{`)return d();if(n(xe)){let[,e,t,n=null]=a(xe);if(e===`$`)return{type:`var`,name:t};if(i(Me)){let r=p();if(e===`-`)return{type:`term`,name:t,attr:n,args:r};if(Se.test(t))return{type:`func`,name:t,args:r};throw SyntaxError(`Function names must be all upper-case`)}return e===`-`?{type:`term`,name:t,attr:n,args:[]}:{type:`mesg`,name:t,attr:n}}return g()}function p(){let n=[];for(;;){switch(e[t]){case`)`:return t++,n;case void 0:throw SyntaxError(`Unclosed argument list`)}n.push(m()),i(Fe)}}function m(){let e=f();return e.type===`mesg`&&i(Pe)?{type:`narg`,name:e.name,value:g()}:e}function h(){let e=[],t=0,i;for(;n(ye);){r(`*`)&&(i=t);let n=ee(),a=l();if(a===null)throw SyntaxError(`Expected variant value`);e[t++]={key:n,value:a}}if(t===0)return null;if(i===void 0)throw SyntaxError(`Expected default variant`);return{variants:e,star:i}}function ee(){i(Ae,SyntaxError);let e;return e=n(I)?_():{type:`str`,value:o(be)},i(je,SyntaxError),e}function g(){if(n(I))return _();if(e[t]===`"`)return v();throw SyntaxError(`Invalid expression`)}function _(){let[,e,t=``]=a(I),n=t.length;return{type:`num`,value:parseFloat(e),precision:n}}function v(){r(`"`,SyntaxError);let n=``;for(;;)if(n+=o(Ce),e[t]===`\\`)n+=y();else{if(r(`"`))return{type:`str`,value:n};throw SyntaxError(`Unclosed string literal`)}}function y(){if(n(we))return o(we);if(n(Te)){let[,e,t]=a(Te),n=parseInt(e||t,16);return n<=55295||57344<=n?String.fromCodePoint(n):`�`}throw SyntaxError(`Unknown escape sequence`)}function b(){let n=t;switch(i(Ie),e[t]){case`.`:case`[`:case`*`:case`}`:case void 0:return!1;case`{`:return S(e.slice(n,t))}return e[t-1]===` `&&S(e.slice(n,t))}function x(e,t){return e.replace(t,``)}function S(e){let t=e.replace(De,`
`),n=Oe.exec(e)[1].length;return new B(t,n)}}},B=class{constructor(e,t){this.value=e,this.length=t}},Re=RegExp(`^([a-z]{2,3}|\\*)(?:-([a-z]{4}|\\*))?(?:-([a-z]{2}|\\*))?(?:-(([0-9][a-z0-9]{3}|[a-z0-9]{5,8})|\\*))?$`,`i`),V=class{constructor(e){let t=Re.exec(e.replace(/_/g,`-`));if(!t){this.isWellFormed=!1;return}let[,n,r,i,a]=t;n&&(this.language=n.toLowerCase()),r&&(this.script=r[0].toUpperCase()+r.slice(1)),i&&(this.region=i.toUpperCase()),this.variant=a,this.isWellFormed=!0}isEqual(e){return this.language===e.language&&this.script===e.script&&this.region===e.region&&this.variant===e.variant}matches(e,t=!1,n=!1){return(this.language===e.language||t&&this.language===void 0||n&&e.language===void 0)&&(this.script===e.script||t&&this.script===void 0||n&&e.script===void 0)&&(this.region===e.region||t&&this.region===void 0||n&&e.region===void 0)&&(this.variant===e.variant||t&&this.variant===void 0||n&&e.variant===void 0)}toString(){return[this.language,this.script,this.region,this.variant].filter(e=>e!==void 0).join(`-`)}clearVariants(){this.variant=void 0}clearRegion(){this.region=void 0}addLikelySubtags(){let e=Be(this.toString().toLowerCase());return e?(this.language=e.language,this.script=e.script,this.region=e.region,this.variant=e.variant,!0):!1}},H={ar:`ar-arab-eg`,"az-arab":`az-arab-ir`,"az-ir":`az-arab-ir`,be:`be-cyrl-by`,da:`da-latn-dk`,el:`el-grek-gr`,en:`en-latn-us`,fa:`fa-arab-ir`,ja:`ja-jpan-jp`,ko:`ko-kore-kr`,pt:`pt-latn-br`,sr:`sr-cyrl-rs`,"sr-ru":`sr-latn-ru`,sv:`sv-latn-se`,ta:`ta-taml-in`,uk:`uk-cyrl-ua`,zh:`zh-hans-cn`,"zh-hant":`zh-hant-tw`,"zh-hk":`zh-hant-hk`,"zh-mo":`zh-hant-mo`,"zh-tw":`zh-hant-tw`,"zh-gb":`zh-hant-gb`,"zh-us":`zh-hant-us`},ze=[`az`,`bg`,`cs`,`de`,`es`,`fi`,`fr`,`hu`,`it`,`lt`,`lv`,`nl`,`pl`,`ro`,`ru`];function Be(e){if(Object.prototype.hasOwnProperty.call(H,e))return new V(H[e]);let t=new V(e);return t.language&&ze.includes(t.language)?(t.region=t.language.toUpperCase(),t):null}function Ve(e,t,n){let r=new Set,i=new Map;for(let e of t)new V(e).isWellFormed&&i.set(e,new V(e));outer:for(let t of e){let e=t.toLowerCase(),a=new V(e);if(a.language!==void 0){for(let t of i.keys())if(e===t.toLowerCase()){if(r.add(t),i.delete(t),n===`lookup`)return Array.from(r);if(n===`filtering`)continue;continue outer}for(let[e,t]of i.entries())if(t.matches(a,!0,!1)){if(r.add(e),i.delete(e),n===`lookup`)return Array.from(r);if(n===`filtering`)continue;continue outer}if(a.addLikelySubtags()){for(let[e,t]of i.entries())if(t.matches(a,!0,!1)){if(r.add(e),i.delete(e),n===`lookup`)return Array.from(r);if(n===`filtering`)continue;continue outer}}a.clearVariants();for(let[e,t]of i.entries())if(t.matches(a,!0,!0)){if(r.add(e),i.delete(e),n===`lookup`)return Array.from(r);if(n===`filtering`)continue;continue outer}if(a.clearRegion(),a.addLikelySubtags()){for(let[e,t]of i.entries())if(t.matches(a,!0,!1)){if(r.add(e),i.delete(e),n===`lookup`)return Array.from(r);if(n===`filtering`)continue;continue outer}}a.clearRegion();for(let[e,t]of i.entries())if(t.matches(a,!0,!0)){if(r.add(e),i.delete(e),n===`lookup`)return Array.from(r);if(n===`filtering`)continue;continue outer}}}return Array.from(r)}function He(e,t,{strategy:n=`filtering`,defaultLocale:r}={}){let i=Ve(Array.from(e??[]).map(String),Array.from(t??[]).map(String),n);if(n===`lookup`){if(r===void 0)throw Error("defaultLocale cannot be undefined for strategy `lookup`");i.length===0&&i.push(r)}else r&&!i.includes(r)&&i.push(r);return i}var Ue=`# Made by me (RedDev)

# Shared / Navigation
skip-to-main = Skip to main content
nav-primary = Primary
nav-create = Create
nav-create-aria = Create VAIL tag
nav-search = Search
nav-search-aria = Search registry
nav-search-placeholder = Search by title or VAIL tag (e.g. Celeste, L0, I!*)
nav-a11y-aria = Display and reading options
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
site-description = VAIL is a short, easy-to-read accessibility tag for games, software, and interactive things.
home-lead = A short accessibility tag for games, software, and interactive things. A VAIL tag shows what something needs from your sight, hearing, physical input, and language.
home-example = Example:
home-example-aria = Inspect example VAIL tag { $tag }

home-demands = Demands
pillar-vision = Vision
pillar-vision-desc = How much sight is needed, from blind-playable to busy visuals.
pillar-audio = Audio
pillar-audio-desc = How much hearing is needed, from silent-friendly to sound-based cues.
pillar-input = Input
pillar-input-desc = How fast or complex the controls are, plus supported devices.
pillar-language = Language
pillar-language-desc = How complex the language is and which languages are included.

home-scale = Scale
tier-0-label = Unnecessary
tier-0-desc = Not needed for the full experience; nothing is lost without it (e.g. \`A0\` silent or fully captioned, \`L0\` no words).
tier-1-label = Optional
tier-1-desc = Adds meaning, atmosphere, or feel, but works fully without it (e.g. music in \`A1\`, visuals in \`V1\`).
tier-low-label = Low
tier-low-desc = Very light need: big UI, relaxed pace, or short simple labels.
tier-std-label = Standard
tier-std-desc = Normal everyday expectations for software or games.
tier-heavy-label = Heavy
tier-heavy-desc = High demand: strict timers, required sound cues, tiny UI, or heavy language.
tier-assisted-label = Assisted
tier-assisted-desc = Add to any level when built-in accessibility options are included.

home-devices-title = Input Device Codes
home-devices-note = Together = AND (\`mk\`), slash = OR (\`m/t\`).
home-lang-codes-title = Language Codes
home-lang-codes-note = Two-letter language codes follow the \`L\` level.
home-lang-code-0 = No words (no code)
home-lang-code-1-3 = Codes joined with \`/\` (e.g. \`Len/de\`)
home-lang-code-4-plus = Total count in parens (e.g. \`L(12)\`)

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

# Tag explainer & parser
explainer-no-tag = No VAIL tag given
explainer-hint-default = Put the VAIL tag after \`#\` in the URL.
explainer-invalid-title = Invalid VAIL Tag
explainer-expected-format = Expected format: V[level][*]:A[level][*]:I[level][*][devices]:L[level][*][langs]
explainer-read-overview = Read the VAIL overview
tag-aria = VAIL tag { $tag }

error-empty-tag = Empty VAIL tag.
error-slot-count = Expected 4 parts separated by colons (V:A:I:L), found { $count }.
error-invalid-input-tier = Input (I) cannot use 0 or 1; input is always needed.
error-invalid-syntax = One or more parts do not match the VAIL format.

subject = { $categoryType ->
    [g] This game
    [s] This software
    [w] This website
    [v] This service
    [e] This experience
   *[t] This thing
}
subject-mid = { $categoryType ->
    [g] this game
    [s] this software
    [w] this website
    [v] this service
    [e] this experience
   *[t] this thing
}

desc-v-0 = { $subject } needs no sight at all. Blind users can use and talk about everything in it.
desc-v-1 = { $subject } has visuals that add meaning or feel, but works fully without sight.
desc-v-low = { $subject } only needs basic sight, with large shapes, high contrast, and simple UI.
desc-v-std = { $subject } uses normal vision for typical menus, text, and visual cues.
desc-v-heavy = { $subject } has high visual demand, like tiny UI, color-only cues, or busy screens.

desc-a-0 = { $subject } needs no sound at all. Deaf users can use and talk about everything in it.
desc-a-1 = { $subject } has sound that adds meaning or feel, but works fully without sound.
desc-a-low = { $subject } only needs basic sound awareness.
desc-a-std = { $subject } uses normal hearing for typical speech and sound cues.
desc-a-heavy = { $subject } requires good hearing, like rhythm timing or listening for sound direction.

desc-i-low = { $subject } uses calm, simple actions.
desc-i-std = { $subject } uses normal speed and everyday controls.
desc-i-heavy = { $subject } needs fast reactions, strict timers, or intense controls.

desc-l-0 = { $subject } has no words anywhere.
desc-l-1 = { $subject } has words, but works using icons and visuals alone.
desc-l-low = { $subject } only uses simple words, short labels, and clear prompts.
desc-l-std = { $subject } uses normal language for everyday menus and dialogue.
desc-l-heavy = { $subject } uses heavy language, like long text, wordplay, or fast speech.

assisted-v = Includes vision options like colorblind modes or resizable UI.
assisted-a = Includes sound options like captions or separate volume sliders.
assisted-i = Includes input options like custom keybinds or assist modes.
assisted-l = Includes language options like dyslexia-friendly fonts or plain language.

extra-accepted-input = Accepted input: { $methods }.
extra-or = or
extra-no-lang = No written or spoken words.
extra-lang-count = Supports { $count } languages.
extra-lang-list = Supported { $count ->
    [one] language
   *[other] languages
}: { $list }.

# Search page
search-title = Search Registry - VAIL
search-empty-title = No matching entries found
search-empty-body = Can't find what you need? You can add a game, software, or thing to registry.csv on GitHub.
search-empty-cta = Add on GitHub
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
quiz-cat-heading = What is this for?
quiz-cat-game = Game
quiz-cat-game-desc = Video game or interactive game
quiz-cat-software = Software
quiz-cat-software-desc = App, tool, or program
quiz-cat-website = Website
quiz-cat-website-desc = Web page or online store
quiz-cat-service = Service
quiz-cat-service-desc = Banking, booking, travel, or support
quiz-cat-experience = Experience
quiz-cat-experience-desc = VR/AR, escape room, or museum
quiz-cat-thing = Thing
quiz-cat-thing-desc = Device, ticket machine, or other thing

quiz-v-tier-heading = How much sight does { $subject-mid } need?
quiz-v-assisted-heading = Does { $subject-mid } include vision options?
quiz-v-assisted-yes-desc = Colorblind modes, resizable UI, high contrast, or screen narration
quiz-v-assisted-no-desc = No built-in vision options

quiz-a-tier-heading = How much hearing does { $subject-mid } need?
quiz-a-assisted-heading = Does { $subject-mid } include sound options?
quiz-a-assisted-yes-desc = Captions, visual sound cues, or separate volume sliders
quiz-a-assisted-no-desc = No built-in sound options

quiz-i-tier-heading = How demanding are the controls and timing for { $subject-mid }?
quiz-i-tier-note = Input is always needed, so \`0\` and \`1\` do not apply.
quiz-i-assisted-heading = Does { $subject-mid } include input options?
quiz-i-assisted-yes-desc = Custom keybinds, toggle instead of hold, speed sliders, or assist modes
quiz-i-assisted-no-desc = No built-in input options
quiz-i-methods-heading = Which input devices work with it?
quiz-i-methods-placeholder = e.g. Mouse + Keyboard, Touch
quiz-i-methods-group = Input option { $index }
quiz-i-methods-remove = Remove input option
quiz-i-methods-add = + Add another input option

quiz-l-tier-heading = How complex is the language in { $subject-mid }?
quiz-l-assisted-heading = Does { $subject-mid } include language options?
quiz-l-assisted-yes-desc = Dyslexia-friendly fonts, plain language, or word guides
quiz-l-assisted-no-desc = No built-in language options
quiz-l-count-heading = How many languages does { $subject-mid } have?
quiz-l-count-aria = Number of supported languages
quiz-l-count-error = Enter a whole number of 1 or more.
quiz-l-count-note = Written as \`({ $count })\`.
quiz-l-codes-heading = Which { $count ->
    [one] language
   *[other] languages
} does { $subject-mid } have?
quiz-l-search-placeholder = Search languages (e.g. English, ja, Spanish)
quiz-l-search-aria = Search languages
quiz-l-selected-count = { $selected } / { $total } selected
quiz-l-empty = No languages match "{ $query }".

quiz-yes = Yes
quiz-no = No
quiz-result-heading = Your VAIL tag is ready
quiz-open-explainer = Open in Explainer
quiz-snippet-url = Explainer Link
quiz-snippet-tag = Plain Tag
quiz-copy = Copy
quiz-copied = Copied!
quiz-back = Back
quiz-start-over = Start Over
quiz-continue = Continue
quiz-finish = Finish

# Toki Pona lacks CLDR data
lang-tp = Toki Pona`,We=[`en`,`de`,`tp`],U=`es.zh.ja.fr.pt.ru.ko.it.ar.hi.nl.pl.tr.vi.id.uk.sv.th.cs.ro.el.hu.da.fi.no.he.bn.ms.tl.fa.ur.ta.te.mr.pa.gu.kn.ml.sk.bg.hr.sr.ca.lt.sl.lv.et.sw.af.kk.uz.az.ka.hy.be.sq.mk.bs.is.ga.cy.eu.gl.mt.lb.eo.my.km.lo.si.ne.or.as.ps.ku.am.ha.yo.ig.zu.xh.so.om.ti.rw.mg.sn.mn.ky.tg.tk.ug.bo.jv.su.ht.qu.gn.ay.mi.sm.to.fj.gd.br.fy.fo.yi.la.sa.sd.ks.dv.dz.tt.ba.cv.ce.os.av.kv.nb.nn.se.rm.oc.co.sc.an.wa.gv.kw.ln.kg.lg.rn.sg.ny.tn.st.ss.ts.ve.nd.nr.bm.ff.wo.ak.ee.tw.ki.kr.hz.ng.kj.lu.ty.mh.ch.na.bi.ho.iu.ik.cr.oj.nv.kl.ab.aa.ia.ie.io.vo.ii.za.bh.pi.ae.cu.yue.wuu.nan.hak.ceb.ilo.hil.war.bcl.arz.ary.apc.acm.apd.arq.aeb.mai.bho.awa.mag`.split(`.`),Ge={tp:`toki pona`},W=`vail-locale-v1`,G=Object.assign({"./locales/af.ftl":()=>e(()=>import(`./Bu1Hxtun.js`).then(e=>e.default),[],import.meta.url),"./locales/ar.ftl":()=>e(()=>import(`./CWPc5vXj.js`).then(e=>e.default),[],import.meta.url),"./locales/az.ftl":()=>e(()=>import(`./Clo2wzYo.js`).then(e=>e.default),[],import.meta.url),"./locales/be.ftl":()=>e(()=>import(`./FLTh4ASY.js`).then(e=>e.default),[],import.meta.url),"./locales/bg.ftl":()=>e(()=>import(`./D8QHcFq9.js`).then(e=>e.default),[],import.meta.url),"./locales/bn.ftl":()=>e(()=>import(`./BK0cZeGy.js`).then(e=>e.default),[],import.meta.url),"./locales/bs.ftl":()=>e(()=>import(`./DJ2sH-s3.js`).then(e=>e.default),[],import.meta.url),"./locales/ca.ftl":()=>e(()=>import(`./Dalt33Dt.js`).then(e=>e.default),[],import.meta.url),"./locales/cs.ftl":()=>e(()=>import(`./C4EH96-6.js`).then(e=>e.default),[],import.meta.url),"./locales/cy.ftl":()=>e(()=>import(`./C1MfwgoH.js`).then(e=>e.default),[],import.meta.url),"./locales/da.ftl":()=>e(()=>import(`./BJmUaDdh.js`).then(e=>e.default),[],import.meta.url),"./locales/de.ftl":()=>e(()=>import(`./Bagko2TZ.js`).then(e=>e.default),[],import.meta.url),"./locales/el.ftl":()=>e(()=>import(`./CMMQGde0.js`).then(e=>e.default),[],import.meta.url),"./locales/es.ftl":()=>e(()=>import(`./Coz7LU8k.js`).then(e=>e.default),[],import.meta.url),"./locales/et.ftl":()=>e(()=>import(`./MKKvzHPQ.js`).then(e=>e.default),[],import.meta.url),"./locales/fa.ftl":()=>e(()=>import(`./bQIVt1eV.js`).then(e=>e.default),[],import.meta.url),"./locales/fi.ftl":()=>e(()=>import(`./CbTglKXk.js`).then(e=>e.default),[],import.meta.url),"./locales/fr.ftl":()=>e(()=>import(`./DCbUSLRO.js`).then(e=>e.default),[],import.meta.url),"./locales/ga.ftl":()=>e(()=>import(`./DT_LcV-v.js`).then(e=>e.default),[],import.meta.url),"./locales/gu.ftl":()=>e(()=>import(`./CZ5Hkqmm.js`).then(e=>e.default),[],import.meta.url),"./locales/he.ftl":()=>e(()=>import(`./CMXsTXGO.js`).then(e=>e.default),[],import.meta.url),"./locales/hi.ftl":()=>e(()=>import(`./BkvY-Liz.js`).then(e=>e.default),[],import.meta.url),"./locales/hr.ftl":()=>e(()=>import(`./azme2Rn9.js`).then(e=>e.default),[],import.meta.url),"./locales/hu.ftl":()=>e(()=>import(`./BDIR5cYb.js`).then(e=>e.default),[],import.meta.url),"./locales/hy.ftl":()=>e(()=>import(`./BDevM1iz.js`).then(e=>e.default),[],import.meta.url),"./locales/id.ftl":()=>e(()=>import(`./DpT-odKv.js`).then(e=>e.default),[],import.meta.url),"./locales/is.ftl":()=>e(()=>import(`./C7NUrI3J.js`).then(e=>e.default),[],import.meta.url),"./locales/it.ftl":()=>e(()=>import(`./BfTQxQmR.js`).then(e=>e.default),[],import.meta.url),"./locales/ja.ftl":()=>e(()=>import(`./CSbfjmL5.js`).then(e=>e.default),[],import.meta.url),"./locales/ka.ftl":()=>e(()=>import(`./B2armVh3.js`).then(e=>e.default),[],import.meta.url),"./locales/kk.ftl":()=>e(()=>import(`./B8DLOGi6.js`).then(e=>e.default),[],import.meta.url),"./locales/kn.ftl":()=>e(()=>import(`./BMJaM1EU.js`).then(e=>e.default),[],import.meta.url),"./locales/ko.ftl":()=>e(()=>import(`./DyxB6HOD.js`).then(e=>e.default),[],import.meta.url),"./locales/lt.ftl":()=>e(()=>import(`./CUSkHi5v.js`).then(e=>e.default),[],import.meta.url),"./locales/lv.ftl":()=>e(()=>import(`./DzBqAL9a.js`).then(e=>e.default),[],import.meta.url),"./locales/mk.ftl":()=>e(()=>import(`./CbdKH--g.js`).then(e=>e.default),[],import.meta.url),"./locales/ml.ftl":()=>e(()=>import(`./BPVSXjdI.js`).then(e=>e.default),[],import.meta.url),"./locales/mr.ftl":()=>e(()=>import(`./C1nPHZWD.js`).then(e=>e.default),[],import.meta.url),"./locales/ms.ftl":()=>e(()=>import(`./BbYQ6PNu.js`).then(e=>e.default),[],import.meta.url),"./locales/nl.ftl":()=>e(()=>import(`./2gt1PsD6.js`).then(e=>e.default),[],import.meta.url),"./locales/no.ftl":()=>e(()=>import(`./BTDpms6O.js`).then(e=>e.default),[],import.meta.url),"./locales/pa.ftl":()=>e(()=>import(`./DpKz3UfK.js`).then(e=>e.default),[],import.meta.url),"./locales/pl.ftl":()=>e(()=>import(`./Y7tNg3Ft.js`).then(e=>e.default),[],import.meta.url),"./locales/pt.ftl":()=>e(()=>import(`./kD3YlGiR.js`).then(e=>e.default),[],import.meta.url),"./locales/ro.ftl":()=>e(()=>import(`./D8BDljBr.js`).then(e=>e.default),[],import.meta.url),"./locales/ru.ftl":()=>e(()=>import(`./Bf4iaxXC.js`).then(e=>e.default),[],import.meta.url),"./locales/sk.ftl":()=>e(()=>import(`./DPuGvP50.js`).then(e=>e.default),[],import.meta.url),"./locales/sl.ftl":()=>e(()=>import(`./DI3_jTU-.js`).then(e=>e.default),[],import.meta.url),"./locales/sq.ftl":()=>e(()=>import(`./PZ6UORJo.js`).then(e=>e.default),[],import.meta.url),"./locales/sr.ftl":()=>e(()=>import(`./m6IjwAMO.js`).then(e=>e.default),[],import.meta.url),"./locales/sv.ftl":()=>e(()=>import(`./CtX9WNUu.js`).then(e=>e.default),[],import.meta.url),"./locales/sw.ftl":()=>e(()=>import(`./BsFzISv2.js`).then(e=>e.default),[],import.meta.url),"./locales/ta.ftl":()=>e(()=>import(`./D1SFu16K.js`).then(e=>e.default),[],import.meta.url),"./locales/te.ftl":()=>e(()=>import(`./CMElVMdn.js`).then(e=>e.default),[],import.meta.url),"./locales/th.ftl":()=>e(()=>import(`./mdZtZQoQ.js`).then(e=>e.default),[],import.meta.url),"./locales/tl.ftl":()=>e(()=>import(`./D-WZt5R-.js`).then(e=>e.default),[],import.meta.url),"./locales/tp.ftl":()=>e(()=>import(`./C21Rdxvd.js`).then(e=>e.default),[],import.meta.url),"./locales/tr.ftl":()=>e(()=>import(`./l_Bwgn5D.js`).then(e=>e.default),[],import.meta.url),"./locales/uk.ftl":()=>e(()=>import(`./bI49EB4C.js`).then(e=>e.default),[],import.meta.url),"./locales/ur.ftl":()=>e(()=>import(`./D5qq5Mlk.js`).then(e=>e.default),[],import.meta.url),"./locales/uz.ftl":()=>e(()=>import(`./DtBFe6ex.js`).then(e=>e.default),[],import.meta.url),"./locales/vi.ftl":()=>e(()=>import(`./-JuTn5Nl.js`).then(e=>e.default),[],import.meta.url),"./locales/zh.ftl":()=>e(()=>import(`./DIkk6gcS.js`).then(e=>e.default),[],import.meta.url)}),Ke=new Set(U),K=[...We,...U].filter(e=>e===`en`||!!G[`./locales/${e}.ftl`]);function qe(e){return Ke.has(e)}function Je(e,t){let n=new _e(e,{useIsolating:!1});return n.addResource(new Le(t)),n}var q=Je(`en`,Ue),Ye=new Map([[`en`,q]]);function Xe(e){let t=Ge[e];if(t)return t;try{if(typeof Intl<`u`&&Intl.DisplayNames){let t=new Intl.DisplayNames([e],{type:`language`}).of(e);if(t)return t.charAt(0).toUpperCase()+t.slice(1)}}catch{}return e.toUpperCase()}function J(e){return typeof e==`string`&&K.includes(e)}var Y=new class{#e=h(`en`);get locale(){return y(this.#e)}set locale(e){S(this.#e,e,!0)}#t=h(x(q));get activeBundle(){return y(this.#t)}set activeBundle(e){S(this.#t,e,!0)}initialized=!1;has(e){return!!(this.activeBundle.getMessage(e)?.value||q.getMessage(e)?.value)}t(e,t){let n=this.activeBundle.getMessage(e);if(n?.value)return this.activeBundle.formatPattern(n.value,t);let r=q.getMessage(e);return r?.value?q.formatPattern(r.value,t):e}async init(){if(this.initialized||typeof window>`u`)return;this.initialized=!0;let e=`en`,t=!1,n=!1;try{let r=new URLSearchParams(window.location.search).get(`lang`)?.trim().toLowerCase();J(r)&&(e=r,t=!0,n=!0)}catch{}if(!t)try{let n=localStorage.getItem(W);J(n)&&(e=n,t=!0)}catch{}if(!t&&typeof navigator<`u`){let t=He(navigator.languages?.length?navigator.languages:[navigator.language],K,{defaultLocale:`en`});t.length>0&&J(t[0])&&(e=t[0])}e!==`en`||n?await this.setLocale(e,{persist:n}):document.documentElement.lang=`en`}async setLocale(e,t={}){let{persist:n=!0}=t,r=Ye.get(e);if(!r){let t=G[`./locales/${e}.ftl`];t?(r=Je(e,await t()),Ye.set(e,r)):r=q}if(this.locale=e,this.activeBundle=r,typeof document<`u`&&(document.documentElement.lang=e),n)try{localStorage.setItem(W,e)}catch{}}},Ze=[`g`,`s`,`w`,`v`,`e`,`t`],Qe={0:{label:`Unnecessary`,colorClass:`tier-0`,colorName:`green`},1:{label:`Optional`,colorClass:`tier-1`,colorName:`lime`},"-":{label:`Low`,colorClass:`tier-low`,colorName:`yellow`},"":{label:`Standard`,colorClass:`tier-std`,colorName:`orange`},"!":{label:`Heavy`,colorClass:`tier-heavy`,colorName:`red`}},X={m:{name:`Mouse`,detail:`standard click and scroll`},k:{name:`Keyboard`,detail:`keyboard input`},t:{name:`Touch`,detail:`standard tap and drag`},p:{name:`Pen`,detail:`stylus or drawing tablet`},g:{name:`Gamepad`,detail:`console or PC controller`},w:{name:`Steering wheel`,detail:`wheel controller`},n:{name:`Motion`,detail:`gyroscope or tilt input`},b:{name:`Body`,detail:`full-body movement`},c:{name:`Camera`,detail:`webcam, AR, or gaze tracking`},v:{name:`Voice`,detail:`voice or microphone input`},s:{name:`Adaptive switch`,detail:`single-button or switch play`},o:{name:`Other input`,detail:`other specialized input method`}},$e=null,Z=null;function et(e){let t=e.toLowerCase(),n=`lang-${t}`;if(Y.has(n))return Y.t(n);try{let n=Y.locale;return(!Z||$e!==n)&&typeof Intl<`u`&&Intl.DisplayNames&&(Z=new Intl.DisplayNames([n],{type:`language`}),$e=n),Z?.of(t)??e.toUpperCase()}catch{return e.toUpperCase()}}function tt(e){return e===void 0?``:e===`0`||e===`1`||e===`-`||e===`!`?e:null}function nt(e){let t=e.trim();if(!t)return{raw:e,valid:!1,pillars:[],error:Y.t(`error-empty-tag`)};let n=t.split(`:`);if(n.length!==4)return{raw:t,valid:!1,pillars:[],error:Y.t(`error-slot-count`,{count:n.length})};let r=[`V`,`A`,`I`,`L`],i=[],a=!0;for(let e=0;e<4;e++){let t=n[e],o=r[e];if(!t||t[0].toUpperCase()!==o){a=!1,i.push({raw:t,code:o,tier:``,assisted:!1,valid:!1});continue}let s=t.slice(1),c=``,l=!1;s.length>0&&[`0`,`1`,`-`,`!`].includes(s[0])&&(c=tt(s[0])??``,o===`I`&&(c===`0`||c===`1`)&&(l=!0),s=s.slice(1));let u=!1;if(s.startsWith(`*`)&&(u=!0,s=s.slice(1)),o===`V`||o===`A`){let e=s.length===0;e||(a=!1),i.push({raw:t,code:o,tier:c,assisted:u,valid:e})}else if(o===`I`){let e=!l,n;if(s.length>0){let t=s.split(`/`);n=[];for(let r of t){if(!r){e=!1;continue}let t=[...r];for(let n of t)X[n]||(e=!1);n.push(t)}}e||(a=!1),i.push({raw:t,code:o,tier:c,assisted:u,valid:e,inputGroups:n})}else{let e=!0,n,r;if(s.length>0){let t=s.match(/^\((\d+)\)$/);t?(r=Number(t[1]),(!Number.isFinite(r)||r<1)&&(e=!1)):/^[a-z]{2}(?:\/[a-z]{2})*$/i.test(s)?n=s.toLowerCase().split(`/`):e=!1}e||(a=!1),i.push({raw:t,code:o,tier:c,assisted:u,valid:e,langCodes:n,langCount:r})}}let o=i.some(e=>e.code===`I`&&!e.valid&&(e.tier===`0`||e.tier===`1`));return{raw:t,valid:a,pillars:i,error:a?void 0:o?Y.t(`error-invalid-input-tier`):Y.t(`error-invalid-syntax`)}}var rt={m:`device-m`,k:`device-k`,t:`device-t`,p:`device-p`,g:`device-g`,w:`device-w-full`,n:`device-n`,b:`device-b`,c:`device-c`,v:`device-v`,s:`device-s-full`,o:`device-o-full`};function it(e){let t=rt[e];return t?Y.t(t):X[e]?.name??e}function at(e){return e.map(e=>e.map(e=>it(e)).join(` + `)).join(` ${Y.t(`extra-or`)} `)}function ot(e){if(e.tier===`0`)return Y.t(`extra-no-lang`);if(e.langCount!==void 0)return Y.t(`extra-lang-count`,{count:e.langCount});if(e.langCodes&&e.langCodes.length>0){let t=e.langCodes.map(e=>`${et(e)} (${e})`);return Y.t(`extra-lang-list`,{count:t.length,list:t.join(`, `)})}return null}function Q(e){return e[Math.floor(Math.random()*e.length)]}function st(){let e=[`0`,`1`,`-`,``,`!`],t=[`-`,``,`!`],n=Object.keys(X),r=[`en`,`de`,`es`,`ja`,`fr`,`pt`],i=()=>Math.random()<.35?`*`:``,a=`V${Q(e)}${i()}`,o=`A${Q(e)}${i()}`,s=Math.random()<.5?1:2,c=[];for(let e=0;e<s;e++){let e=Q(n),t=`${e}${Math.random()<.25?Q(n.filter(t=>t!==e)):``}`;c.includes(t)||c.push(t)}let l=`I${Q(t)}${i()}${c.join(`/`)}`,u=Q(e),d=``;if(u!==`0`){if(Math.random()<.3)d=`(${4+Math.floor(Math.random()*17)})`;else{let e=1+Math.floor(Math.random()*3),t=[];for(;t.length<e;){let e=Q(r);t.includes(e)||t.push(e)}d=t.join(`/`)}}return`${a}:${o}:${l}:${`L${u}${i()}${d}`}`}var ct={0:`0`,1:`1`,"-":`low`,"":`std`,"!":`heavy`};function lt(e){return Y.t(`tier-${ct[e]}-label`)}function $(e=`t`,t=`start`){let n=t===`mid`&&Y.has(`subject-mid`)?`subject-mid`:`subject`;return Y.t(n,{categoryType:e})}function ut(e,t,n=`t`){let r={V:`pillar-vision`,A:`pillar-audio`,I:`pillar-input`,L:`pillar-language`},i=$(n,`start`),a=$(n,`mid`),o=ct[e.tier],s=e.code.toLowerCase(),c=null;return e.code===`I`&&e.inputGroups&&e.inputGroups.length>0?c=Y.t(`extra-accepted-input`,{methods:at(e.inputGroups)}):e.code===`L`&&(c=ot(e)),{title:Y.t(r[e.code]),tierLabel:lt(e.tier),demandText:e.code===`I`&&(e.tier===`0`||e.tier===`1`)?Y.t(`error-invalid-input-tier`):Y.t(`desc-${s}-${o}`,{subject:i,"subject-mid":a,categoryType:n}),assistedText:e.assisted?Y.t(`assisted-${s}`):null,extraText:c}}var dt=a(`<mark class="tag-mark svelte-81fqrg">:</mark>`),ft=a(`<span class="vail-colon svelte-81fqrg" aria-hidden="true"><!></span>`),pt=a(`<mark class="tag-mark svelte-81fqrg"> </mark>`),mt=a(`<!><span aria-hidden="true"></span>`,1),ht=a(`<span class="tier-invalid svelte-81fqrg" aria-hidden="true"></span>`),gt=a(`<code role="img"><!></code>`);function _t(e,a){v(a,!0);let h=p(a,`size`,3,`md`),x=p(a,`highlightTokens`,19,()=>[]),S=g(()=>a.tag.trim()),w=g(()=>nt(a.tag)),T=g(()=>{let e=Array(y(S).length).fill(!1),t=x().map(e=>e.trim().toLowerCase()).filter(Boolean);if(t.length===0)return e;let n=y(S).toLowerCase();for(let r of t){let t=n.indexOf(r);for(;t!==-1;){for(let n=t;n<t+r.length;n++)e[n]=!0;t=n.indexOf(r,t+1)}}return e});function E(e,t,n){if(e.length===0)return[];let r=[],i=0,a=!!n[t];for(let o=1;o<=e.length;o++){let s=o<e.length?!!n[t+o]:a;(o===e.length||s!==a)&&(r.push({text:e.slice(i,o),hit:a}),i=o,a=s)}return r}let D=g(()=>{let e=0;return y(w).pillars.map((t,n)=>{let r=n>0?e++:-1,i=e;return e+=t.raw.length,{pillar:t,colonOffset:r,textOffset:i}})});var O=gt(),ne=f(O),re=e=>{var a=u(),p=c(a);n(p,17,()=>y(D),_,(e,a)=>{let p=()=>y(a).pillar,h=()=>y(a).colonOffset,g=()=>y(a).textOffset;var v=mt(),b=c(v),x=e=>{var t=ft(),n=f(t),i=e=>{var t=dt();r(e,t)},a=e=>{var t=d(`:`);r(e,t)};s(n,e=>{y(T)[h()]?e(i):e(a,-1)}),C(t),r(e,t)};s(b,e=>{h()>=0&&e(x)});var S=ee(b);n(S,21,()=>E(p().raw,g(),y(T)),_,(e,n)=>{var i=u(),a=c(i),o=e=>{var i=pt(),a=t(i,!0);m(()=>l(a,y(n).text)),r(e,i)},f=e=>{var t=d();m(()=>l(t,y(n).text)),r(e,t)};s(a,e=>{y(n).hit?e(o):e(f,-1)}),r(e,i)}),C(S),m(()=>i(S,1,o(p().valid?Qe[p().tier].colorClass:`tier-invalid`),`svelte-81fqrg`)),r(e,v)}),r(e,a)},ie=e=>{var i=ht();n(i,21,()=>E(y(S),0,y(T)),_,(e,n)=>{var i=u(),a=c(i),o=e=>{var i=pt(),a=t(i,!0);m(()=>l(a,y(n).text)),r(e,i)},f=e=>{var t=d();m(()=>l(t,y(n).text)),r(e,t)};s(a,e=>{y(n).hit?e(o):e(f,-1)}),r(e,i)}),C(i),r(e,i)};s(ne,e=>{y(w).pillars.length===4?e(re):e(ie,-1)}),C(O),m(e=>{i(O,1,`vail-tag vail-tag-${h()??``}`,`svelte-81fqrg`),te(O,`aria-label`,e)},[()=>Y.t(`tag-aria`,{tag:a.tag})]),r(e,O),b()}export{ut as a,lt as c,K as d,Xe as f,Qe as i,nt as l,qe as m,Ze as n,$ as o,Y as p,X as r,it as s,_t as t,st as u};