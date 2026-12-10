//! Licensed to the .NET Foundation under one or more agreements.
//! The .NET Foundation licenses this file to you under the MIT license.

const e=()=>(async()=>{try{return new WebAssembly.Module(Uint8Array.from(atob("AGFzbQEAAAABBAFgAAADAgEAChABDgACaR9AAQMAAAsACxoL"),e=>e.codePointAt(0))),!0}catch(e){return!1}})(),o=async()=>WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,15,1,13,0,65,1,253,15,65,2,253,15,253,128,2,11])),t=async()=>WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11])),n=Symbol.for("wasm promise_control");function r(e,o){let t=null;const r=new Promise(function(n,r){t={isDone:!1,promise:null,resolve:o=>{t.isDone||(t.isDone=!0,n(o),e&&e())},reject:e=>{t.isDone||(t.isDone=!0,r(e),o&&o())}}});t.promise=r;const s=r;return s[n]=t,{promise:s,promise_control:t}}function s(e){return e[n]}function i(e){e&&function(e){return void 0!==e[n]}(e)||We(!1,"Promise is not controllable")}const a="__mono_message__",l=["debug","log","trace","warn","info","error"],c="MONO_WASM: ";let d,u,f,m,g,p;function h(e){m=e}function b(e){if(ke.diagnosticTracing){const o="function"==typeof e?e():e;console.debug(c+o)}}function w(e,...o){console.info(c+e,...o)}function y(e,...o){console.info(e,...o)}function v(e,...o){console.warn(c+e,...o)}function _(e,...o){if(o&&o.length>0&&o[0]&&"object"==typeof o[0]){if(o[0].silent)return;if(o[0].toString)return void console.error(c+e,o[0].toString())}console.error(c+e,...o)}function A(e,o,t){return function(...n){try{let r=n[0];if(void 0===r)r="undefined";else if(null===r)r="null";else if("function"==typeof r)r=r.toString();else if("string"!=typeof r)try{r=JSON.stringify(r)}catch(e){r=r.toString()}o(t?JSON.stringify({method:e,payload:r,arguments:n.slice(1)}):[e+r,...n.slice(1)])}catch(e){f.error(`proxyConsole failed: ${e}`)}}}function x(e,o,t){u=o,m=e,f={...o};const n=`${t}/console`.replace("https://","wss://").replace("http://","ws://");d=new WebSocket(n),d.addEventListener("error",R),d.addEventListener("close",j),function(){for(const e of l)u[e]=A(`console.${e}`,E,!0)}()}function T(e){let o=30;const t=()=>{d?0==d.bufferedAmount||0==o?(e&&y(e),function(){for(const e of l)u[e]=A(`console.${e}`,f.log,!1)}(),d.removeEventListener("error",R),d.removeEventListener("close",j),d.close(1e3,e),d=void 0):(o--,globalThis.setTimeout(t,100)):e&&f&&f.log(e)};t()}function E(e){d&&d.readyState===WebSocket.OPEN?d.send(e):f.log(e)}function R(e){f.error(`[${m}] proxy console websocket error: ${e}`,e)}function j(e){f.debug(`[${m}] proxy console websocket closed: ${e}`,e)}function D(){ke.preferredIcuAsset=C(ke.config);let e="invariant"==ke.config.globalizationMode;if(!e)if(ke.preferredIcuAsset)ke.diagnosticTracing&&b("ICU data archive(s) available, disabling invariant mode");else{if("custom"===ke.config.globalizationMode||"all"===ke.config.globalizationMode||"sharded"===ke.config.globalizationMode){const e="invariant globalization mode is inactive and no ICU data archives are available";throw _(`ERROR: ${e}`),new Error(e)}ke.diagnosticTracing&&b("ICU data archive(s) not available, using invariant globalization mode"),e=!0,ke.preferredIcuAsset=null}const o="DOTNET_SYSTEM_GLOBALIZATION_INVARIANT",t=ke.config.environmentVariables;if(void 0===t[o]&&e&&(t[o]="1"),void 0===t.TZ)try{const e=Intl.DateTimeFormat().resolvedOptions().timeZone||null;e&&(t.TZ=e)}catch(e){w("failed to detect timezone, will fallback to UTC")}}function C(e){var o;if((null===(o=e.resources)||void 0===o?void 0:o.icu)&&"invariant"!=e.globalizationMode){const o=e.applicationCulture||(Me?globalThis.navigator&&globalThis.navigator.languages&&globalThis.navigator.languages[0]:Intl.DateTimeFormat().resolvedOptions().locale);e.applicationCulture||(e.applicationCulture=o);const t=e.resources.icu;let n=null;if("custom"===e.globalizationMode){if(t.length>=1)return t[0].name}else o&&"all"!==e.globalizationMode?"sharded"===e.globalizationMode&&(n=function(e){const o=e.split("-")[0];return"en"===o||["fr","fr-FR","it","it-IT","de","de-DE","es","es-ES"].includes(e)?"icudt_EFIGS.dat":["zh","ko","ja"].includes(o)?"icudt_CJK.dat":"icudt_no_CJK.dat"}(o)):n="icudt.dat";if(n)for(let e=0;e<t.length;e++){const o=t[e];if(o.virtualPath===n)return o.name}}return e.globalizationMode="invariant",null}(new Date).valueOf();const M=class{constructor(e){this.url=e}toString(){return this.url}};async function S(e){if(Se&&"function"!=typeof globalThis.atob){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";globalThis.atob=o=>{const t=String(o).replace(/=+$/,"");let n="";for(let o=0,r=0,s=0;s<t.length;s++){const i=e.indexOf(t.charAt(s));-1!==i&&(r=o%4?64*r+i:i,o++%4&&(n+=String.fromCharCode(255&r>>(-2*o&6))))}return n}}if(Re){const e=await import(/*! webpackIgnore: true */"process"),o=14;if(e.versions.node.split(".")[0]<o)throw new Error(`NodeJS at '${e.execPath}' has too low version '${e.versions.node}', please use at least ${o}.`)}const o=/*! webpackIgnore: true */import.meta.url,t=o.indexOf("?");var n;if(t>0&&(ke.modulesUniqueQuery=o.substring(t)),ke.scriptUrl=o.replace(/\\/g,"/").replace(/[?#].*/,""),ke.scriptDirectory=(n=ke.scriptUrl).slice(0,n.lastIndexOf("/"))+"/",ke.locateFile=e=>"URL"in globalThis&&globalThis.URL!==M?new URL(e,ke.scriptDirectory).toString():I(e)?e:ke.scriptDirectory+e,ke.fetch_like=U,ke.out=console.log,ke.err=console.error,ke.onDownloadResourceProgress=e.onDownloadResourceProgress,Me&&globalThis.navigator){const e=globalThis.navigator,o=e.userAgentData&&e.userAgentData.brands;o&&o.length>0?ke.isChromium=o.some(e=>"Google Chrome"===e.brand||"Microsoft Edge"===e.brand||"Chromium"===e.brand):e.userAgent&&(ke.isChromium=e.userAgent.includes("Chrome"),ke.isFirefox=e.userAgent.includes("Firefox"))}void 0===globalThis.URL&&(globalThis.URL=M)}async function U(e,o){try{const t="function"==typeof globalThis.fetch;if(Re){const n=e.startsWith("file://");if(!n&&t)return globalThis.fetch(e,o||{credentials:"same-origin"});g||(p=await import(/*! webpackIgnore: true */"url"),g=await import(/*! webpackIgnore: true */"fs")),n&&(e=p.fileURLToPath(e));const r=await g.promises.readFile(e);return{ok:!0,headers:{length:0,get:()=>null},url:e,arrayBuffer:()=>r,json:()=>JSON.parse(r),text:()=>{throw new Error("NotImplementedException")}}}if(t)return globalThis.fetch(e,o||{credentials:"same-origin"});if("function"==typeof read)return{ok:!0,url:e,headers:{length:0,get:()=>null},arrayBuffer:()=>new Uint8Array(read(e,"binary")),json:()=>JSON.parse(read(e,"utf8")),text:()=>read(e,"utf8")}}catch(o){return{ok:!1,url:e,status:500,headers:{length:0,get:()=>null},statusText:"ERR28: "+o,arrayBuffer:()=>{throw o},json:()=>{throw o},text:()=>{throw o}}}throw new Error("No fetch implementation available")}const P=/^[a-zA-Z][a-zA-Z\d+\-.]*?:\/\//,k=/[a-zA-Z]:[\\/]/;function I(e){return Re||Se?e.startsWith("/")||e.startsWith("\\")||-1!==e.indexOf("///")||k.test(e):P.test(e)}let O,$=0;const L=[],N=[],z=new Map,F={"js-module-runtime":!0,"js-module-dotnet":!0,"js-module-native":!0,"js-module-diagnostics":!0},W={...F,"js-module-library-initializer":!0},V={...F,dotnetwasm:!0,heap:!0,manifest:!0},B={...W,manifest:!0},J={...W,dotnetwasm:!0},H={dotnetwasm:!0,symbols:!0},Q={...W,dotnetwasm:!0,symbols:!0},q={symbols:!0};function G(e){return!("icu"==e.behavior&&e.name!=ke.preferredIcuAsset)}function Z(e,o,t){null!=o||(o=[]),We(1==o.length,`Expect to have one ${t} asset in resources`);const n=o[0];return n.behavior=t,K(n),e.push(n),n}function K(e){V[e.behavior]&&z.set(e.behavior,e)}function X(e){We(V[e],`Unknown single asset behavior ${e}`);const o=z.get(e);if(o&&!o.resolvedUrl)if(o.resolvedUrl=ke.locateFile(o.name),F[o.behavior]){const e=me(o);e?("string"!=typeof e&&We(!1,"loadBootResource response for 'dotnetjs' type should be a URL string"),o.resolvedUrl=e):o.resolvedUrl=le(o.resolvedUrl,o.behavior)}else if("dotnetwasm"!==o.behavior)throw new Error(`Unknown single asset behavior ${e}`);return o}function Y(e){const o=X(e);return We(o,`Single asset for ${e} not found`),o}let ee=!1;async function oe(){if(!ee){ee=!0,ke.diagnosticTracing&&b("mono_download_assets");try{const e=[],o=[],t=(e,o)=>{!Q[e.behavior]&&G(e)&&ke.expected_instantiated_assets_count++,!J[e.behavior]&&G(e)&&(ke.expected_downloaded_assets_count++,o.push(se(e)))};for(const o of L)t(o,e);for(const e of N)t(e,o);ke.allDownloadsQueued.promise_control.resolve(),Promise.all([...e,...o]).then(()=>{ke.allDownloadsFinished.promise_control.resolve()}).catch(e=>{throw ke.err("Error in mono_download_assets: "+e),Xe(1,e),e}),await ke.runtimeModuleLoaded.promise;const n=async e=>{const o=await e;if(H[o.behavior])return"symbols"===o.behavior&&(await Pe.instantiate_symbols_asset(o),ge(o)),void++ke.actual_downloaded_assets_count;if(o.buffer){if(!Q[o.behavior]){o.buffer&&"object"==typeof o.buffer||We(!1,"asset buffer must be array-like or buffer-like or promise of these"),"string"!=typeof o.resolvedUrl&&We(!1,"resolvedUrl must be string");const e=o.resolvedUrl,t=await o.buffer,n=new Uint8Array(t);ge(o),await Pe.beforeOnRuntimeInitialized.promise,await Pe.afterInstantiateWasm.promise,Pe.instantiate_asset(o,e,n)}}else o.isOptional||We(!1,"Expected asset to have the downloaded buffer"),!J[o.behavior]&&G(o)&&ke.expected_downloaded_assets_count--,!Q[o.behavior]&&G(o)&&ke.expected_instantiated_assets_count--},r=[],s=[];for(const o of e)r.push(n(o));for(const e of o)s.push(n(e));Promise.all(r).then(()=>{Ce||Pe.coreAssetsInMemory.promise_control.resolve()}).catch(e=>{throw ke.err("Error in mono_download_assets: "+e),Xe(1,e),e}),Promise.all(s).then(async()=>{Ce||(await Pe.coreAssetsInMemory.promise,Pe.allAssetsInMemory.promise_control.resolve())}).catch(e=>{throw ke.err("Error in mono_download_assets: "+e),Xe(1,e),e})}catch(e){throw ke.err("Error in mono_download_assets: "+e),e}}}let te=!1;function ne(){if(te)return;te=!0;const e=ke.config,o=[];if(e.assets)for(const o of e.assets)"object"!=typeof o&&We(!1,`asset must be object, it was ${typeof o} : ${o}`),"string"!=typeof o.behavior&&We(!1,"asset behavior must be known string"),"string"!=typeof o.name&&We(!1,"asset name must be string"),o.resolvedUrl&&"string"!=typeof o.resolvedUrl&&We(!1,"asset resolvedUrl could be string"),o.hash&&"string"!=typeof o.hash&&We(!1,"asset resolvedUrl could be string"),o.pendingDownload&&"object"!=typeof o.pendingDownload&&We(!1,"asset pendingDownload could be object"),o.isCore?L.push(o):N.push(o),K(o);else if(e.resources){const t=e.resources;t.wasmNative||We(!1,"resources.wasmNative must be defined"),t.jsModuleNative||We(!1,"resources.jsModuleNative must be defined"),t.jsModuleRuntime||We(!1,"resources.jsModuleRuntime must be defined"),Z(N,t.wasmNative,"dotnetwasm"),Z(o,t.jsModuleNative,"js-module-native"),Z(o,t.jsModuleRuntime,"js-module-runtime"),t.jsModuleDiagnostics&&Z(o,t.jsModuleDiagnostics,"js-module-diagnostics");const n=(e,o,t)=>{const n=e;n.behavior=o,t?(n.isCore=!0,L.push(n)):N.push(n)};if(t.coreAssembly)for(let e=0;e<t.coreAssembly.length;e++)n(t.coreAssembly[e],"assembly",!0);if(t.assembly)for(let e=0;e<t.assembly.length;e++)n(t.assembly[e],"assembly",!t.coreAssembly);if(0!=e.debugLevel&&ke.isDebuggingSupported()){if(t.corePdb)for(let e=0;e<t.corePdb.length;e++)n(t.corePdb[e],"pdb",!0);if(t.pdb)for(let e=0;e<t.pdb.length;e++)n(t.pdb[e],"pdb",!t.corePdb)}if(e.loadAllSatelliteResources&&t.satelliteResources)for(const e in t.satelliteResources)for(let o=0;o<t.satelliteResources[e].length;o++){const r=t.satelliteResources[e][o];r.culture=e,n(r,"resource",!t.coreAssembly)}if(t.coreVfs)for(let e=0;e<t.coreVfs.length;e++)n(t.coreVfs[e],"vfs",!0);if(t.vfs)for(let e=0;e<t.vfs.length;e++)n(t.vfs[e],"vfs",!t.coreVfs);const r=C(e);if(r&&t.icu)for(let e=0;e<t.icu.length;e++){const o=t.icu[e];o.name===r&&n(o,"icu",!1)}if(t.wasmSymbols)for(let e=0;e<t.wasmSymbols.length;e++)n(t.wasmSymbols[e],"symbols",!1)}if(e.appsettings)for(let o=0;o<e.appsettings.length;o++){const t=e.appsettings[o],n=pe(t);"appsettings.json"!==n&&n!==`appsettings.${e.applicationEnvironment}.json`||N.push({name:t,behavior:"vfs",cache:"no-cache",useCredentials:!0})}e.assets=[...L,...N,...o]}async function re(e){const o=await se(e);return await o.pendingDownloadInternal.response,o.buffer}async function se(e){try{return await ie(e)}catch(o){if(!ke.enableDownloadRetry)throw o;if(Se||Re)throw o;if(e.pendingDownload&&e.pendingDownloadInternal==e.pendingDownload)throw o;if(e.resolvedUrl&&-1!=e.resolvedUrl.indexOf("file://"))throw o;const t="force-cache"===e.cache;if(o&&404==o.status&&!t)throw o;t&&(e.cache="reload"),e.pendingDownloadInternal=void 0,await ke.allDownloadsQueued.promise;try{return ke.diagnosticTracing&&b(`Retrying download '${e.name}'`),await ie(e)}catch(o){if(t&&o instanceof Error&&"status"in o&&404===o.status)throw o;return e.pendingDownloadInternal=void 0,await new Promise(e=>globalThis.setTimeout(e,100)),ke.diagnosticTracing&&b(`Retrying download (2) '${e.name}' after delay`),await ie(e)}}}async function ie(e){for(;O;)await O.promise;try{++$,$==ke.maxParallelDownloads&&(ke.diagnosticTracing&&b("Throttling further parallel downloads"),O=r());const o=await async function(e){if(e.pendingDownload&&(e.pendingDownloadInternal=e.pendingDownload),e.pendingDownloadInternal&&e.pendingDownloadInternal.response)return e.pendingDownloadInternal.response;if(e.buffer){const o=await e.buffer;return e.resolvedUrl||(e.resolvedUrl="undefined://"+e.name),e.pendingDownloadInternal={url:e.resolvedUrl,name:e.name,response:Promise.resolve({ok:!0,arrayBuffer:()=>o,json:()=>JSON.parse(new TextDecoder("utf-8").decode(o)),text:()=>new TextDecoder("utf-8").decode(o),headers:{get:()=>{}}})},e.pendingDownloadInternal.response}const o=e.loadRemote&&ke.config.remoteSources?ke.config.remoteSources:[""];let t;for(let n of o){n=n.trim(),"./"===n&&(n="");const o=ae(e,n);e.name===o?ke.diagnosticTracing&&b(`Attempting to download '${o}'`):ke.diagnosticTracing&&b(`Attempting to download '${o}' for ${e.name}`);try{e.resolvedUrl=o;const n=ue(e);if(e.pendingDownloadInternal=n,t=await n.response,!t||!t.ok)continue;return t}catch(e){t||(t={ok:!1,url:o,status:0,statusText:""+e});continue}}const n=e.isOptional||e.name.match(/\.pdb$/)&&ke.config.ignorePdbLoadErrors;if(t||We(!1,`Response undefined ${e.name}`),!n){const o=new Error(`download '${t.url}' for ${e.name} failed ${t.status} ${t.statusText}`);throw o.status=t.status,o}w(`optional download '${t.url}' for ${e.name} failed ${t.status} ${t.statusText}`)}(e);if(!o)return e;const t=("force-cache"===e.cache||"reload"===e.cache)&&"vfs"!==e.behavior&&"symbols"!==e.behavior;if(t&&"0"===o.headers.get("Content-Length"))throw new Error(`Failed to load resource '${e.name}': empty response`);if(H[e.behavior])return e;const n=await o.arrayBuffer();if(t&&0===n.byteLength)throw new Error(`Failed to load resource '${e.name}': empty response`);return e.buffer=n,++ke.actual_downloaded_assets_count,e}finally{if(--$,O&&$==ke.maxParallelDownloads-1){ke.diagnosticTracing&&b("Resuming more parallel downloads");const e=O;O=void 0,e.promise_control.resolve()}}}function ae(e,o){let t;return null==o&&We(!1,`sourcePrefix must be provided for ${e.name}`),e.resolvedUrl?t=e.resolvedUrl:(t=""===o?"assembly"===e.behavior||"pdb"===e.behavior?e.name:"resource"===e.behavior&&e.culture&&""!==e.culture?`${e.culture}/${e.name}`:e.name:o+e.name,t=le(ke.locateFile(t),e.behavior)),t&&"string"==typeof t||We(!1,"attemptUrl need to be path or url string"),t}function le(e,o){return ke.modulesUniqueQuery&&B[o]&&(e+=ke.modulesUniqueQuery),e}const ce=new Set,de=new Set;function ue(e){try{e.resolvedUrl||We(!1,"Request's resolvedUrl must be set");const o=function(e){let o=e.resolvedUrl;if(ke.loadBootResource){const t=me(e);if(t instanceof Promise)return t;"string"==typeof t&&(o=t)}const t={};return e.cache?t.cache=e.cache:ke.config.disableNoCacheFetch||(t.cache="no-cache"),e.useCredentials?t.credentials="include":!ke.config.disableIntegrityCheck&&e.hash&&(t.integrity=e.hash),ke.fetch_like(o,t)}(e),t={name:e.name,url:e.resolvedUrl,response:o};return de.add(e.name),t.response=t.response.then(o=>{var t;return ce.has(e.name)||("assembly"==e.behavior&&ke.loadedAssemblies.push(e.name),null===(t=ke.onDownloadResourceProgress)||void 0===t||t.call(ke,ce.size+1,de.size),ce.add(e.name)),o}),t}catch(o){const t={ok:!1,url:e.resolvedUrl,status:500,statusText:"ERR29: "+o,arrayBuffer:()=>{throw o},json:()=>{throw o}};return{name:e.name,url:e.resolvedUrl,response:Promise.resolve(t)}}}const fe={resource:"assembly",assembly:"assembly",pdb:"pdb",icu:"globalization",vfs:"configuration",manifest:"manifest",dotnetwasm:"dotnetwasm","js-module-dotnet":"dotnetjs","js-module-native":"dotnetjs","js-module-runtime":"dotnetjs"};function me(e){var o;if(ke.loadBootResource){const t=null!==(o=e.hash)&&void 0!==o?o:"",n=e.resolvedUrl,r=fe[e.behavior];if(r){const o=ke.loadBootResource(r,e.name,n,t,e.behavior);return"string"==typeof o?function(e){return"string"!=typeof e&&We(!1,"url must be a string"),!I(e)&&0!==e.indexOf("./")&&0!==e.indexOf("../")&&globalThis.URL&&globalThis.document&&globalThis.document.baseURI&&(e=new URL(e,globalThis.document.baseURI).toString()),e}(o):o}}}function ge(e){e.pendingDownloadInternal=null,e.pendingDownload=null,e.buffer=null,e.moduleExports=null}function pe(e){let o=e.lastIndexOf("/");return o>=0&&o++,e.substring(o)}async function he(e){e&&await Promise.all((null!=e?e:[]).map(e=>async function(e){try{const o=e.name;if(!e.moduleExports){const t=le(ke.locateFile(o),"js-module-library-initializer");ke.diagnosticTracing&&b(`Attempting to import '${t}' for ${e}`),e.moduleExports=await import(/*! webpackIgnore: true */t)}ke.libraryInitializers.push({scriptName:o,exports:e.moduleExports})}catch(o){v(`Failed to import library initializer '${e}': ${o}`)}}(e)))}async function be(e,o){if(!ke.libraryInitializers)return;const t=[];for(let n=0;n<ke.libraryInitializers.length;n++){const r=ke.libraryInitializers[n];r.exports[e]&&t.push(we(r.scriptName,e,()=>r.exports[e](...o)))}await Promise.all(t)}async function we(e,o,t){try{await t()}catch(t){throw v(`Failed to invoke '${o}' on library initializer '${e}': ${t}`),Xe(1,t),t}}function ye(e,o){if(e===o)return e;const t={...o};return void 0!==t.assets&&t.assets!==e.assets&&(t.assets=[...e.assets||[],...t.assets||[]]),void 0!==t.resources&&(t.resources=_e(e.resources||{assembly:[],jsModuleNative:[],jsModuleRuntime:[],wasmNative:[]},t.resources)),void 0!==t.environmentVariables&&(t.environmentVariables={...e.environmentVariables||{},...t.environmentVariables||{}}),void 0!==t.runtimeOptions&&t.runtimeOptions!==e.runtimeOptions&&(t.runtimeOptions=[...e.runtimeOptions||[],...t.runtimeOptions||[]]),Object.assign(e,t)}function ve(e,o){if(e===o)return e;const t={...o};return t.config&&(e.config||(e.config={}),t.config=ye(e.config,t.config)),Object.assign(e,t)}function _e(e,o){if(e===o)return e;const t={...o};return void 0!==t.coreAssembly&&(t.coreAssembly=[...e.coreAssembly||[],...t.coreAssembly||[]]),void 0!==t.assembly&&(t.assembly=[...e.assembly||[],...t.assembly||[]]),void 0!==t.lazyAssembly&&(t.lazyAssembly=[...e.lazyAssembly||[],...t.lazyAssembly||[]]),void 0!==t.corePdb&&(t.corePdb=[...e.corePdb||[],...t.corePdb||[]]),void 0!==t.pdb&&(t.pdb=[...e.pdb||[],...t.pdb||[]]),void 0!==t.jsModuleNative&&(t.jsModuleNative=[...e.jsModuleNative||[],...t.jsModuleNative||[]]),void 0!==t.jsModuleDiagnostics&&(t.jsModuleDiagnostics=[...e.jsModuleDiagnostics||[],...t.jsModuleDiagnostics||[]]),void 0!==t.jsModuleRuntime&&(t.jsModuleRuntime=[...e.jsModuleRuntime||[],...t.jsModuleRuntime||[]]),void 0!==t.wasmSymbols&&(t.wasmSymbols=[...e.wasmSymbols||[],...t.wasmSymbols||[]]),void 0!==t.wasmNative&&(t.wasmNative=[...e.wasmNative||[],...t.wasmNative||[]]),void 0!==t.icu&&(t.icu=[...e.icu||[],...t.icu||[]]),void 0!==t.satelliteResources&&(t.satelliteResources=function(e,o){if(e===o)return e;for(const t in o)e[t]=[...e[t]||[],...o[t]||[]];return e}(e.satelliteResources||{},t.satelliteResources||{})),void 0!==t.modulesAfterConfigLoaded&&(t.modulesAfterConfigLoaded=[...e.modulesAfterConfigLoaded||[],...t.modulesAfterConfigLoaded||[]]),void 0!==t.modulesAfterRuntimeReady&&(t.modulesAfterRuntimeReady=[...e.modulesAfterRuntimeReady||[],...t.modulesAfterRuntimeReady||[]]),void 0!==t.extensions&&(t.extensions={...e.extensions||{},...t.extensions||{}}),void 0!==t.vfs&&(t.vfs=[...e.vfs||[],...t.vfs||[]]),Object.assign(e,t)}function Ae(){const e=ke.config;if(e.environmentVariables=e.environmentVariables||{},e.runtimeOptions=e.runtimeOptions||[],e.resources=e.resources||{assembly:[],jsModuleNative:[],jsModuleRuntime:[],wasmNative:[],vfs:[],satelliteResources:{}},e.assets){ke.diagnosticTracing&&b("config.assets is deprecated, use config.resources instead");for(const o of e.assets){const t={};switch(o.behavior){case"assembly":t.assembly=[o];break;case"pdb":t.pdb=[o];break;case"resource":t.satelliteResources={},t.satelliteResources[o.culture]=[o];break;case"icu":t.icu=[o];break;case"symbols":t.wasmSymbols=[o];break;case"vfs":t.vfs=[o];break;case"dotnetwasm":t.wasmNative=[o];break;case"js-module-runtime":t.jsModuleRuntime=[o];break;case"js-module-native":t.jsModuleNative=[o];break;case"js-module-diagnostics":t.jsModuleDiagnostics=[o];break;case"js-module-dotnet":break;default:throw new Error(`Unexpected behavior ${o.behavior} of asset ${o.name}`)}_e(e.resources,t)}}e.debugLevel,void 0===e.virtualWorkingDirectory&&(e.virtualWorkingDirectory=Ue),e.applicationEnvironment||(e.applicationEnvironment="Production"),e.applicationCulture&&(e.environmentVariables.LANG=`${e.applicationCulture}.UTF-8`),Pe.diagnosticTracing=ke.diagnosticTracing=!!e.diagnosticTracing,Pe.waitForDebugger=e.waitForDebugger,ke.maxParallelDownloads=e.maxParallelDownloads||ke.maxParallelDownloads,ke.enableDownloadRetry=void 0!==e.enableDownloadRetry?e.enableDownloadRetry:ke.enableDownloadRetry}let xe=!1;async function Te(e){var o;if(xe)await ke.afterConfigLoaded.promise;else try{if(xe=!0,Ae(),await he(null===(o=ke.config.resources)||void 0===o?void 0:o.modulesAfterConfigLoaded),await be("onRuntimeConfigLoaded",[ke.config]),e.onConfigLoaded)try{await e.onConfigLoaded(ke.config,Oe),Ae()}catch(e){throw _("onConfigLoaded() failed",e),e}Ae(),ke.afterConfigLoaded.promise_control.resolve(ke.config)}catch(o){const t=`Failed to initialize config ${o} ${null==o?void 0:o.stack}`;throw ke.config=e.config=Object.assign(ke.config,{message:t,error:o,isError:!0}),Xe(1,new Error(t)),o}}function Ee(){return!!globalThis.navigator&&(ke.isChromium||ke.isFirefox)}"function"==typeof importScripts&&(globalThis.dotnetSidecar=!0);const Re="object"==typeof process&&"object"==typeof process.versions&&"string"==typeof process.versions.node,je="function"==typeof importScripts,De=je&&"undefined"!=typeof dotnetSidecar,Ce=je&&!De,Me="object"==typeof window||je&&!Re,Se=!Me&&!Re,Ue="/";let Pe={},ke={},Ie={},Oe={},$e={},Le=!1;const Ne={},ze={config:Ne},Fe={mono:{},binding:{},internal:$e,module:ze,loaderHelpers:ke,runtimeHelpers:Pe,diagnosticHelpers:Ie,api:Oe};function We(e,o){if(e)return;const t="Assert failed: "+("function"==typeof o?o():o),n=new Error(t);_(t,n),Pe.nativeAbort(n)}function Ve(){return void 0!==ke.exitCode}function Be(){return Pe.runtimeReady&&!Ve()}function Je(){Ve()&&We(!1,`.NET runtime already exited with ${ke.exitCode} ${ke.exitReason}. You can use dotnet.runMain() which doesn't exit the runtime.`),Pe.runtimeReady||We(!1,".NET runtime didn't start yet. Please call dotnet.create() first.")}function He(){Me&&(globalThis.addEventListener("unhandledrejection",eo),globalThis.addEventListener("error",oo))}let Qe,qe;function Ge(){Qe=ze.onAbort,qe=ze.onExit,ze.onAbort=Ke,ze.onExit=Ze}function Ze(e){qe&&qe(e),Xe(e,ke.exitReason)}function Ke(e){Qe&&Qe(e||ke.exitReason),Xe(1,e||ke.exitReason)}function Xe(e,o){var t;const n=o&&"object"==typeof o;e=n&&"number"==typeof o.status?o.status:void 0===e?-1:e;const r=n&&"string"==typeof o.message?o.message:""+o;(o=n?o:Pe.ExitStatus?function(e,o){const t=new Pe.ExitStatus(e);return t.message=o,t.toString=()=>o,t}(e,r):new Error("Exit with code "+e+" "+r)).status=e,o.message||(o.message=r);const s=""+(o.stack||(new Error).stack);try{Object.defineProperty(o,"stack",{get:()=>s})}catch(e){}const i=!!o.silent;if(o.silent=!0,Ve())ke.diagnosticTracing&&b("mono_exit called after exit");else{try{ze.onAbort==Ke&&(ze.onAbort=Qe),ze.onExit==Ze&&(ze.onExit=qe),Me&&(globalThis.removeEventListener("unhandledrejection",eo),globalThis.removeEventListener("error",oo)),Pe.runtimeReady?(Pe.jiterpreter_dump_stats&&Pe.jiterpreter_dump_stats(!1),0===e&&(null===(t=ke.config)||void 0===t?void 0:t.interopCleanupOnExit)&&Pe.forceDisposeProxies(!0,!0)):(ke.diagnosticTracing&&b(`abort_startup, reason: ${o}`),function(e){ke.allDownloadsQueued.promise_control.reject(e),ke.allDownloadsFinished.promise_control.reject(e),ke.afterConfigLoaded.promise_control.reject(e),ke.wasmCompilePromise.promise_control.reject(e),ke.runtimeModuleLoaded.promise_control.reject(e),Pe.dotnetReady&&(Pe.dotnetReady.promise_control.reject(e),Pe.afterInstantiateWasm.promise_control.reject(e),Pe.afterPreRun.promise_control.reject(e),Pe.beforeOnRuntimeInitialized.promise_control.reject(e),Pe.afterOnRuntimeInitialized.promise_control.reject(e),Pe.afterPostRun.promise_control.reject(e))}(o))}catch(e){v("mono_exit A failed",e)}try{i||(function(e,o){if(0!==e&&o){const e=Pe.ExitStatus&&o instanceof Pe.ExitStatus?b:_;"string"==typeof o?e(o):(void 0===o.stack&&(o.stack=(new Error).stack+""),o.message?e(Pe.stringify_as_error_with_stack?Pe.stringify_as_error_with_stack(o.message+"\n"+o.stack):o.message+"\n"+o.stack):e(JSON.stringify(o)))}!Ce&&ke.config&&(ke.config.logExitCode?ke.config.forwardConsole?T("WASM EXIT "+e):y("WASM EXIT "+e):ke.config.forwardConsole&&T())}(e,o),function(e){if(Me&&!Ce&&ke.config&&ke.config.appendElementOnExit&&document){const o=document.createElement("label");o.id="tests_done",0!==e&&(o.style.background="red"),o.innerHTML=""+e,document.body.appendChild(o)}}(e))}catch(e){v("mono_exit B failed",e)}ke.exitCode=e,ke.exitReason||(ke.exitReason=o),!Ce&&Pe.runtimeReady&&ze.runtimeKeepalivePop()}if(ke.config&&ke.config.asyncFlushOnExit&&0===e)throw(async()=>{try{await async function(){if(Re)try{const e=await import(/*! webpackIgnore: true */"process"),o=e=>new Promise((o,t)=>{e.on("error",t),e.end("","utf8",o)}),t=o(e.stderr),n=o(e.stdout);let r;const s=new Promise(e=>{r=setTimeout(()=>e("timeout"),1e3)});await Promise.race([Promise.all([n,t]),s]),clearTimeout(r)}catch(e){_(`flushing std* streams failed: ${e}`)}}()}finally{Ye(e,o)}})(),o;Ye(e,o)}function Ye(e,o){if(Pe.runtimeReady&&Pe.nativeExit)try{Pe.nativeExit(e)}catch(e){!Pe.ExitStatus||e instanceof Pe.ExitStatus||v("set_exit_code_and_quit_now failed: "+e.toString())}if(0!==e||!Me)throw Re?process.exit(e):Pe.quit&&Pe.quit(e,o),o}function eo(e){to(e,e.reason,"rejection")}function oo(e){to(e,e.error,"error")}function to(e,o,t){e.preventDefault();try{o||(o=new Error("Unhandled "+t)),void 0===o.stack&&(o.stack=(new Error).stack),o.stack=o.stack+"",o.silent||(_("Unhandled error:",o),Xe(1,o))}catch(e){}}!function(n){if(Le)throw new Error("Loader module already loaded");Le=!0,Pe=n.runtimeHelpers,ke=n.loaderHelpers,Ie=n.diagnosticHelpers,Oe=n.api,$e=n.internal,Object.assign(Oe,{INTERNAL:$e,invokeLibraryInitializers:be}),Object.assign(n.module,{config:ye(Ne,{environmentVariables:{}})});const a={mono_wasm_bindings_is_ready:!1,config:n.module.config,diagnosticTracing:!1,nativeAbort:e=>{throw e||new Error("abort")},nativeExit:e=>{throw new Error("exit:"+e)}},l={gitHash:"d203efbcc95e6e682202de9bfe890a1bfd20a3f9",config:n.module.config,diagnosticTracing:!1,maxParallelDownloads:16,enableDownloadRetry:!0,_loaded_files:[],loadedFiles:[],loadedAssemblies:[],libraryInitializers:[],workerNextNumber:1,actual_downloaded_assets_count:0,actual_instantiated_assets_count:0,expected_downloaded_assets_count:0,expected_instantiated_assets_count:0,afterConfigLoaded:r(),allDownloadsQueued:r(),allDownloadsFinished:r(),wasmCompilePromise:r(),runtimeModuleLoaded:r(),loadingWorkers:r(),is_exited:Ve,is_runtime_running:Be,assert_runtime_running:Je,mono_exit:Xe,createPromiseController:r,getPromiseController:s,assertIsControllablePromise:i,mono_download_assets:oe,resolve_single_asset_path:Y,setup_proxy_console:x,set_thread_prefix:h,installUnhandledErrorHandler:He,retrieve_asset_download:re,invokeLibraryInitializers:be,isDebuggingSupported:Ee,exceptionsFinal:e,simd:t,relaxedSimd:o};Object.assign(Pe,a),Object.assign(ke,l)}(Fe);let no,ro,so,io=!1,ao=!1;async function lo(e){if(!ao){if(ao=!0,Me&&ke.config.forwardConsole&&void 0!==globalThis.WebSocket&&x("main",globalThis.console,globalThis.location.origin),ze||We(!1,"Null moduleConfig"),ke.config||We(!1,"Null moduleConfig.config"),"function"==typeof e){const o=e(Fe.api);if(o.ready)throw new Error("Module.ready couldn't be redefined.");Object.assign(ze,o),ve(ze,o)}else{if("object"!=typeof e)throw new Error("Can't use moduleFactory callback of createDotnetRuntime function.");ve(ze,e)}await S(ze)}}async function co(e){return await lo(e),ke.config.exitOnUnhandledError&&He(),Ge(),async function(){var e;await Te(ze),ne();const o=uo();(async function(){try{const e=Y("dotnetwasm");await se(e),e&&e.pendingDownloadInternal&&e.pendingDownloadInternal.response||We(!1,"Can't load dotnet.native.wasm");const o=await e.pendingDownloadInternal.response,t=o.headers&&o.headers.get?o.headers.get("Content-Type"):void 0;let n;if("function"==typeof WebAssembly.compileStreaming&&"application/wasm"===t)n=await WebAssembly.compileStreaming(o);else{Me&&"application/wasm"!==t&&v('WebAssembly resource does not have the expected content type "application/wasm", so falling back to slower ArrayBuffer instantiation.');const e=await o.arrayBuffer();ke.diagnosticTracing&&b("instantiate_wasm_module buffered"),n=Se?await Promise.resolve(new WebAssembly.Module(e)):await WebAssembly.compile(e)}e.pendingDownloadInternal=null,e.pendingDownload=null,e.buffer=null,e.moduleExports=null,ke.wasmCompilePromise.promise_control.resolve(n)}catch(e){ke.wasmCompilePromise.promise_control.reject(e)}})(),setTimeout(async()=>{try{D(),await oe()}catch(e){Xe(1,e)}},0);const t=await Promise.all(o);return await fo(t),await Pe.dotnetReady.promise,await he(null===(e=ke.config.resources)||void 0===e?void 0:e.modulesAfterRuntimeReady),await be("onRuntimeReady",[Fe.api]),Oe}()}function uo(){const e=Y("js-module-runtime"),o=Y("js-module-native");if(no&&ro)return[no,ro,so];"object"==typeof e.moduleExports?no=e.moduleExports:(ke.diagnosticTracing&&b(`Attempting to import '${e.resolvedUrl}' for ${e.name}`),no=import(/*! webpackIgnore: true */e.resolvedUrl)),"object"==typeof o.moduleExports?ro=o.moduleExports:(ke.diagnosticTracing&&b(`Attempting to import '${o.resolvedUrl}' for ${o.name}`),ro=import(/*! webpackIgnore: true */o.resolvedUrl));const t=X("js-module-diagnostics");return t&&("object"==typeof t.moduleExports?so=t.moduleExports:(ke.diagnosticTracing&&b(`Attempting to import '${t.resolvedUrl}' for ${t.name}`),so=import(/*! webpackIgnore: true */t.resolvedUrl))),[no,ro,so]}async function fo(e){const{initializeExports:o,initializeReplacements:t,configureRuntimeStartup:n,configureEmscriptenStartup:r,configureWorkerStartup:s,setRuntimeGlobals:i,passEmscriptenInternals:a}=e[0],{default:l}=e[1],c=e[2];i(Fe),o(Fe),c&&c.setRuntimeGlobals(Fe),await n(ze),ke.runtimeModuleLoaded.promise_control.resolve(),l(()=>(Object.assign(ze,{__dotnet_runtime:{initializeReplacements:t,configureEmscriptenStartup:r,configureWorkerStartup:s,passEmscriptenInternals:a}}),ze)).catch(e=>{if(e.message&&e.message.toLowerCase().includes("out of memory"))throw new Error(".NET runtime has failed to start, because too much memory was requested. Please decrease the memory by adjusting EmccMaximumHeapSize.");throw e})}Ce&&async function(){(function(){const e=new MessageChannel,o=e.port1,t=e.port2;o.addEventListener("message",e=>{!function(e){const o=JSON.parse(e.config),t=JSON.parse(e.monoThreadInfo);ze.config=o,ze.wasmModule=e.wasmModule,ze.wasmMemory=e.wasmMemory,ze.handlers=e.handlers,io?ke.diagnosticTracing&&b("mono config already received"):(ye(ke.config,o),Pe.monoThreadInfo=t,Ae(),ke.diagnosticTracing&&b("mono config received"),io=!0,ke.afterConfigLoaded.promise_control.resolve(ke.config),Me&&o.forwardConsole&&void 0!==globalThis.WebSocket&&ke.setup_proxy_console("worker-idle",console,globalThis.location.origin))}(e.data),o.close(),t.close()},{once:!0}),o.start(),self.postMessage({[a]:{monoCmd:"preload",port:t}},[t])})(),await ke.afterConfigLoaded.promise,function(){const e=ke.config;e.assets||We(!1,"config.assets must be defined");for(const o of e.assets)K(o),q[o.behavior]&&N.push(o)}();const e=uo(),o=await Promise.all(e);return globalThis.name="em-pthread",await fo(o),ke.config.exitOnUnhandledError&&He(),Ge(),Me&&ke.config.forwardConsole&&void 0!==globalThis.WebSocket&&x("main",globalThis.console,globalThis.location.origin),await S(ze),await oe(),self.dispatchEvent(new MessageEvent("message",{data:{cmd:1,handlers:ze.handlers,wasmMemory:ze.wasmMemory,wasmModule:ze.wasmModule}})),ze}().catch(e=>Xe(1,e));const mo=new class{withModuleConfig(e){try{return ve(ze,e),this}catch(e){throw Xe(1,e),e}}withInterpreterPgo(e,o){try{return ye(Ne,{interpreterPgo:e,interpreterPgoSaveDelay:o}),Ne.runtimeOptions?Ne.runtimeOptions.push("--interp-pgo-recording"):Ne.runtimeOptions=["--interp-pgo-recording"],this}catch(e){throw Xe(1,e),e}}withConfig(e){try{return ye(Ne,e),this}catch(e){throw Xe(1,e),e}}withConfigSrc(e){return this}withVirtualWorkingDirectory(e){try{return e&&"string"==typeof e||We(!1,"must be directory path"),ye(Ne,{virtualWorkingDirectory:e}),this}catch(e){throw Xe(1,e),e}}withEnvironmentVariable(e,o){try{const t={};return t[e]=o,ye(Ne,{environmentVariables:t}),this}catch(e){throw Xe(1,e),e}}withEnvironmentVariables(e){try{return e&&"object"==typeof e||We(!1,"must be dictionary object"),ye(Ne,{environmentVariables:e}),this}catch(e){throw Xe(1,e),e}}withDiagnosticTracing(e){try{return"boolean"!=typeof e&&We(!1,"must be boolean"),ye(Ne,{diagnosticTracing:e}),this}catch(e){throw Xe(1,e),e}}withDebugging(e){try{return null!=e&&"number"==typeof e||We(!1,"must be number"),ye(Ne,{debugLevel:e}),this}catch(e){throw Xe(1,e),e}}withApplicationArguments(...e){try{return e&&Array.isArray(e)||We(!1,"must be array of strings"),ye(Ne,{applicationArguments:e}),this}catch(e){throw Xe(1,e),e}}withRuntimeOptions(e){try{return e&&Array.isArray(e)||We(!1,"must be array of strings"),Ne.runtimeOptions?Ne.runtimeOptions.push(...e):Ne.runtimeOptions=e,this}catch(e){throw Xe(1,e),e}}withMainAssembly(e){try{return ye(Ne,{mainAssemblyName:e}),this}catch(e){throw Xe(1,e),e}}withApplicationArgumentsFromQuery(){try{if(!globalThis.window)throw new Error("Missing window to the query parameters from");if(void 0===globalThis.URLSearchParams)throw new Error("URLSearchParams is supported");const e=new URLSearchParams(globalThis.window.location.search).getAll("arg");return this.withApplicationArguments(...e)}catch(e){throw Xe(1,e),e}}withApplicationEnvironment(e){try{return ye(Ne,{applicationEnvironment:e}),this}catch(e){throw Xe(1,e),e}}withApplicationCulture(e){try{return ye(Ne,{applicationCulture:e}),this}catch(e){throw Xe(1,e),e}}withResourceLoader(e){try{return ke.loadBootResource=e,this}catch(e){throw Xe(1,e),e}}async download(){try{await async function(){lo(ze),await Te(ze),ne(),D(),oe(),await ke.allDownloadsFinished.promise}()}catch(e){throw Xe(1,e),e}}async create(){try{return this.instance||(this.instance=await async function(){return await co(ze),Fe.api}()),this.instance}catch(e){throw Xe(1,e),e}}run(){return this.runMainAndExit()}async runMainAndExit(){try{return ze.config||We(!1,"Null moduleConfig.config"),this.instance||await this.create(),this.instance.runMainAndExit()}catch(e){throw Xe(1,e),e}}async runMain(){try{return ze.config||We(!1,"Null moduleConfig.config"),this.instance||await this.create(),this.instance.runMain()}catch(e){throw Xe(1,e),e}}},go=Xe,po=co;Se||"function"==typeof globalThis.URL||We(!1,"This browser/engine doesn't support URL API. Please use a modern version."),"function"!=typeof globalThis.BigInt64Array&&We(!1,"This browser/engine doesn't support BigInt64Array API. Please use a modern version. See also https://learn.microsoft.com/aspnet/core/blazor/supported-platforms"),globalThis.performance&&"function"==typeof globalThis.performance.now||We(!1,"This browser/engine doesn't support performance.now. Please use a modern version."),Se||globalThis.crypto&&"object"==typeof globalThis.crypto.subtle||We(!1,"This engine doesn't support crypto.subtle. Please use a modern version."),Se||globalThis.crypto&&"function"==typeof globalThis.crypto.getRandomValues||We(!1,"This engine doesn't support crypto.getRandomValues. Please use a modern version."),Re&&"function"!=typeof process.exit&&We(!1,"This engine doesn't support process.exit. Please use a modern version."),mo.withConfig(/*json-start*/{
  "mainAssemblyName": "Soenneker.Quark.Suite.Demo",
  "resources": {
    "hash": "sha256-OjKRVMfnM5CkDWPh2BafnlbzatSs/cuvEVCldC28c7s=",
    "jsModuleNative": [
      {
        "name": "dotnet.native.mm8jiasz8d.js"
      }
    ],
    "jsModuleRuntime": [
      {
        "name": "dotnet.runtime.er77secmon.js"
      }
    ],
    "wasmNative": [
      {
        "name": "dotnet.native.tmvsely6x1.wasm",
        "hash": "sha256-JXG1RH50TRcUx+f9j4WE3uUWOe/GCwZaR4hHAzEZM/o=",
        "cache": "force-cache"
      }
    ],
    "icu": [
      {
        "virtualPath": "icudt_CJK.dat",
        "name": "icudt_CJK.5lgyv9xn0b.dat",
        "hash": "sha256-eZuX0pntrUwNrAmFCMwpxJjFA3/Myi/rW2x9mEZ+Mbg=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "icudt_EFIGS.dat",
        "name": "icudt_EFIGS.xyuimhy3ww.dat",
        "hash": "sha256-SQcxb+bdx2UXUCU9tFdOWCr4Ctk64xghCnr0JGLWWKQ=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "icudt_no_CJK.dat",
        "name": "icudt_no_CJK.h0en30vv0c.dat",
        "hash": "sha256-T8YllylpxyWp9Aq4AiF+BMAxKXqYyzWB9RA5RqY19vs=",
        "cache": "force-cache"
      }
    ],
    "coreAssembly": [
      {
        "payloadSize": 44112,
        "virtualPath": "System.Runtime.InteropServices.JavaScript.wasm",
        "name": "System.Runtime.InteropServices.JavaScript.vyyy9pol73.wasm",
        "hash": "sha256-h1Jht/9TRzAoUOdZn6oiNl9IR+Lu8L4TnTOWKVS0OcY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 2594384,
        "virtualPath": "System.Private.CoreLib.wasm",
        "name": "System.Private.CoreLib.nbof1ouv2f.wasm",
        "hash": "sha256-48nvdr/JeC0Qv6idHYZiqxzKhH6ZZIIQZ1wuExmzWNY=",
        "cache": "force-cache"
      }
    ],
    "assembly": [
      {
        "payloadSize": 2433104,
        "virtualPath": "Bogus.wasm",
        "name": "Bogus.1xv4rmdijs.wasm",
        "hash": "sha256-ld0Iz99gTi0z8IrJQFtnCJXSg8m61uz9E6QIOQcaxwo=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 300624,
        "virtualPath": "Microsoft.AspNetCore.Components.wasm",
        "name": "Microsoft.AspNetCore.Components.7fwwp8r4cl.wasm",
        "hash": "sha256-I/XcBxzO2Bs9MJ+s+GO75IIiksVMQgX4vKKflTH+7Yk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 42576,
        "virtualPath": "Microsoft.AspNetCore.Components.Forms.wasm",
        "name": "Microsoft.AspNetCore.Components.Forms.1cv5muegql.wasm",
        "hash": "sha256-4Rusjn05DuZ6xpFSUWT0untKDsfKzttYtfNWb+91MgU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 139344,
        "virtualPath": "Microsoft.AspNetCore.Components.Web.wasm",
        "name": "Microsoft.AspNetCore.Components.Web.4bbfb8fi42.wasm",
        "hash": "sha256-AGI42G4QlTNJ6PzN/W8ZIR3vWj70ALCZfK1CbIWV45c=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 146512,
        "virtualPath": "Microsoft.AspNetCore.Components.WebAssembly.wasm",
        "name": "Microsoft.AspNetCore.Components.WebAssembly.fg1tpmmnul.wasm",
        "hash": "sha256-n50UMw4uUu5wo0dXE4o1xmD7ZysOSHDwbsX1STTVDQA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 12880,
        "virtualPath": "Microsoft.Extensions.Configuration.wasm",
        "name": "Microsoft.Extensions.Configuration.tscnpikd1g.wasm",
        "hash": "sha256-jWEoq6T9HzE0lLNlj+BD7gKnc1OXI9VV4Waqg56RZvw=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 12880,
        "virtualPath": "Microsoft.Extensions.Configuration.EnvironmentVariables.wasm",
        "name": "Microsoft.Extensions.Configuration.EnvironmentVariables.obxiquv2iw.wasm",
        "hash": "sha256-NHsYe/UyRxJHUcfGpSJszZLDLVbZLX/4QAAfi1ywmoI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 9808,
        "virtualPath": "Microsoft.Extensions.Configuration.Json.wasm",
        "name": "Microsoft.Extensions.Configuration.Json.h7jhko27n1.wasm",
        "hash": "sha256-g7A2k3C8pgv0rH1YV7020pvd7ETctKIW0T6LlSjmPiE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 54864,
        "virtualPath": "Microsoft.Extensions.DependencyInjection.wasm",
        "name": "Microsoft.Extensions.DependencyInjection.8zu2vxauhg.wasm",
        "hash": "sha256-rDOh5kQqe0LQ72vRqfUehHddhILTfBnUDGV1Qe0TwxM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 14928,
        "virtualPath": "Microsoft.Extensions.Diagnostics.wasm",
        "name": "Microsoft.Extensions.Diagnostics.5wjwn8dnqb.wasm",
        "hash": "sha256-S6zEDv7RYyeQKLxyf4e0MLuvCCrlH0znS7OdHg5dQLg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5712,
        "virtualPath": "Microsoft.Extensions.Localization.Abstractions.wasm",
        "name": "Microsoft.Extensions.Localization.Abstractions.7ikxkgtsto.wasm",
        "hash": "sha256-D4oz/gocG8kVSh44OF3xtW2Iw+RhUGIfJeLwDrV52ws=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 25168,
        "virtualPath": "Microsoft.Extensions.Logging.wasm",
        "name": "Microsoft.Extensions.Logging.w8d5zwucht.wasm",
        "hash": "sha256-UDWdAAl+BNNk8yR7RrKlAKw7vSZnHMg+4e23j2qI3/c=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 8272,
        "virtualPath": "Microsoft.Extensions.Validation.wasm",
        "name": "Microsoft.Extensions.Validation.4qafn23qnc.wasm",
        "hash": "sha256-9Kyb15WxfWbjyX89O7F2PL0fOhWO/Bj+Dp+1vOzm0cg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 55376,
        "virtualPath": "Microsoft.IO.RecyclableMemoryStream.wasm",
        "name": "Microsoft.IO.RecyclableMemoryStream.av07o1q5r3.wasm",
        "hash": "sha256-Jpy82mvTevMgRWi4XofcBOF744jNAphf1UVQQHYvkds=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 50256,
        "virtualPath": "Microsoft.JSInterop.wasm",
        "name": "Microsoft.JSInterop.yqocsw3be5.wasm",
        "hash": "sha256-tuuIEiMDZ6j4Z2zWovDFH2vw57CB+t/s4gNhvm3AuPg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 11856,
        "virtualPath": "Microsoft.JSInterop.WebAssembly.wasm",
        "name": "Microsoft.JSInterop.WebAssembly.svhgp7nalm.wasm",
        "hash": "sha256-iOOcOkw+Ap05oWqQzyrzyGyUHs8TTAr8I5P/nItoF5Q=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 63568,
        "virtualPath": "Serilog.wasm",
        "name": "Serilog.k1m0sgw4me.wasm",
        "hash": "sha256-mEsxeW8/z8I7xauIaFh0vxkELrc+S1Eyo+z+Fcxf2VA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 28240,
        "virtualPath": "Serilog.Extensions.Logging.wasm",
        "name": "Serilog.Extensions.Logging.jfqngasj3f.wasm",
        "hash": "sha256-j90I9zIT7rJkFzC5ssH0jOaqLbeCkpq3N+HV89M95JM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 11344,
        "virtualPath": "Soenneker.Asyncs.Initializers.wasm",
        "name": "Soenneker.Asyncs.Initializers.q5c25bl2q8.wasm",
        "hash": "sha256-8lR2tGEDlVrOjT8Ow0kGSVylwO9ABWgL09cOkMnj8no=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 11856,
        "virtualPath": "Soenneker.Asyncs.Locks.wasm",
        "name": "Soenneker.Asyncs.Locks.ln5wog4b5s.wasm",
        "hash": "sha256-X8PpfVb/Q1GgkQ2RUVO9FAdUms9aSrxHQ7+E1zQkB/A=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "Soenneker.Atomics.Longs.wasm",
        "name": "Soenneker.Atomics.Longs.buhsmvc58t.wasm",
        "hash": "sha256-rQT2uTNhjQ603czgsvmR1EV9VRR97lxrHLVdTIMXKa0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "Soenneker.Atomics.ValueBools.wasm",
        "name": "Soenneker.Atomics.ValueBools.x7obkjmd56.wasm",
        "hash": "sha256-o1DL3vICIWCsUKy11hciEt/i1RV6iewi3C23Kk2sQn0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "Soenneker.Atomics.ValueInts.wasm",
        "name": "Soenneker.Atomics.ValueInts.ku7bo226a6.wasm",
        "hash": "sha256-hAMGhXwhGkaxty6oiJO4qnw4ll3NWCNMDKi1S8FpyD0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5712,
        "virtualPath": "Soenneker.Atomics.ValueLazys.wasm",
        "name": "Soenneker.Atomics.ValueLazys.b4tnq46hko.wasm",
        "hash": "sha256-1YJJlOhGQvKRqRKf36FASrFVtSWs/s0vXkKHQBh3QmU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "Soenneker.Atomics.ValueLocks.wasm",
        "name": "Soenneker.Atomics.ValueLocks.ccpdg315v4.wasm",
        "hash": "sha256-dPJW6ugiaBHZsChsOvn6ljXNdOmL/9tcXCoKCWK640c=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5712,
        "virtualPath": "Soenneker.Atomics.ValueNullableLazys.wasm",
        "name": "Soenneker.Atomics.ValueNullableLazys.zyshkfi1v3.wasm",
        "hash": "sha256-6zy19t3EHWFsXfMAnI77PYhoHswR3X2z3vb0fC1RhhQ=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 8272,
        "virtualPath": "Soenneker.Atomics.ValueResources.wasm",
        "name": "Soenneker.Atomics.ValueResources.893fxgmpfg.wasm",
        "hash": "sha256-xKCe7hPQpD3WI4hOMiTYOsxb9SKF4K7DdLH1/atemlA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "Soenneker.Attributes.MapTo.wasm",
        "name": "Soenneker.Attributes.MapTo.q8h5wbaemj.wasm",
        "hash": "sha256-ds2iMXxuWM7R4W6RgILP3hR+Jr5MIAKvgj78mpe1yeA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4176,
        "virtualPath": "Soenneker.Attributes.PublicOpenApiObject.wasm",
        "name": "Soenneker.Attributes.PublicOpenApiObject.1r71p0s8na.wasm",
        "hash": "sha256-fVb45g6t710Fgbw1hREd3bKv69hX7hvhmubQyezg6/8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 45648,
        "virtualPath": "Soenneker.Blazor.C15t.wasm",
        "name": "Soenneker.Blazor.C15t.1dbokbjcti.wasm",
        "hash": "sha256-e+D6EJbDMZy7ZoiuZ8JW3kxsbzbOli4W0x2zr6uKGfU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 31312,
        "virtualPath": "Soenneker.Blazor.Cloudflare.AiSearch.wasm",
        "name": "Soenneker.Blazor.Cloudflare.AiSearch.ho4641y9dl.wasm",
        "hash": "sha256-zxrpBkFyzpOQXTSBlvvEfLK744mLBCQItrGCZmcdi5A=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 55888,
        "virtualPath": "Soenneker.Blazor.CreditCards.wasm",
        "name": "Soenneker.Blazor.CreditCards.68qly28me8.wasm",
        "hash": "sha256-BiKsl4XCI/FCFAQ2c4BvGp3tyweG2bxCt0Wtah/aXJg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "Soenneker.Blazor.Extensions.EventCallback.wasm",
        "name": "Soenneker.Blazor.Extensions.EventCallback.5t5rf26ycu.wasm",
        "hash": "sha256-Ke1bETQddh9P+3YAXQgU0KyOfxlRtfyi2SbfewbbaoE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 10832,
        "virtualPath": "Soenneker.Blazor.Extensions.IJSObjectReferences.wasm",
        "name": "Soenneker.Blazor.Extensions.IJSObjectReferences.2ko5ltj6t9.wasm",
        "hash": "sha256-koQ3oKVOQZx9oZnQdIIbUxCZdqxUAbkZYhVy6FTt/X8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 11344,
        "virtualPath": "Soenneker.Blazor.Interops.Floating.wasm",
        "name": "Soenneker.Blazor.Interops.Floating.wh3tf1ooii.wasm",
        "hash": "sha256-9EkJQf/IZ+sSmr0Crv2Lr2NQz0M7LOzhob1+jsPhtp8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 41552,
        "virtualPath": "Soenneker.Blazor.Rrweb.Replay.wasm",
        "name": "Soenneker.Blazor.Rrweb.Replay.wpmvuelhtm.wasm",
        "hash": "sha256-xOqPAAo5gU4l9QAhnJV3S9w8ok55yxoRSrO124ErCyE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 83024,
        "virtualPath": "Soenneker.Blazor.SignaturePads.wasm",
        "name": "Soenneker.Blazor.SignaturePads.ytxusxor9w.wasm",
        "hash": "sha256-xgbGSu9ELbx0WIt6qjx67L2cifzbFFNoNqJ1OqKPqtA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 9808,
        "virtualPath": "Soenneker.Blazor.Utils.Clipboard.wasm",
        "name": "Soenneker.Blazor.Utils.Clipboard.ryi7ng72ol.wasm",
        "hash": "sha256-Pf3AZEIHZSGIFyDlIG8Gj7nKfMyo8gCFrMGu1TDvqRI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 6224,
        "virtualPath": "Soenneker.Blazor.Utils.Ids.wasm",
        "name": "Soenneker.Blazor.Utils.Ids.0q9hx0tu6r.wasm",
        "hash": "sha256-iKODKaZZ/zPBdirePYhY9y5RBWp0OAyDjRJcB9AIG+I=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 14928,
        "virtualPath": "Soenneker.Blazor.Utils.JsVariable.wasm",
        "name": "Soenneker.Blazor.Utils.JsVariable.qtfqj6i9vi.wasm",
        "hash": "sha256-YgIAA1GE76eoxDKSRA+P4AlIjXAnYo/46CXQcSzHRj0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 20048,
        "virtualPath": "Soenneker.Blazor.Utils.ModuleImport.wasm",
        "name": "Soenneker.Blazor.Utils.ModuleImport.yur1fyvpsl.wasm",
        "hash": "sha256-SqoyN4WIWvwfaqUfL11W+nQGNbSaJ9UW3l1Ut3qZyyk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 29264,
        "virtualPath": "Soenneker.Blazor.Utils.ResourceLoader.wasm",
        "name": "Soenneker.Blazor.Utils.ResourceLoader.45o9yszbge.wasm",
        "hash": "sha256-eCRMxf5nw4w+eoeaUa0QStOB9Vy4Rhy1BmZmTr2rakM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 1516624,
        "virtualPath": "Soenneker.Bradix.Suite.wasm",
        "name": "Soenneker.Bradix.Suite.g8z9pr2piv.wasm",
        "hash": "sha256-YIA4GAywHZ3tM5nmEu1gI9iJIxZNa+JCYtO+9IgtOlw=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "Soenneker.DataTables.Attributes.Orderable.wasm",
        "name": "Soenneker.DataTables.Attributes.Orderable.x7cxh1rm1g.wasm",
        "hash": "sha256-HUG31qM1lKN6H14s8r3b+zpgsCeaBjmhZYXHcVsCLCI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "Soenneker.DataTables.Attributes.Searchable.wasm",
        "name": "Soenneker.DataTables.Attributes.Searchable.v7zdvhhqa9.wasm",
        "hash": "sha256-i+YZvb7iN98FLTZHWvkDwvQL8pAIEE1n6xATT8tuLso=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 8784,
        "virtualPath": "Soenneker.DataTables.Dtos.Column.wasm",
        "name": "Soenneker.DataTables.Dtos.Column.y0rd2upu1c.wasm",
        "hash": "sha256-7qsuXq3JXErkiLI+Q0MZpFEP2+Mghq3mJMKQJcQc+A8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 6736,
        "virtualPath": "Soenneker.DataTables.Dtos.ServerResponse.wasm",
        "name": "Soenneker.DataTables.Dtos.ServerResponse.lf9v0e9fm7.wasm",
        "hash": "sha256-f3bl5kxW4Wjecni2v+xkJLdFby4v4gxyT4Jyj6z6E5Q=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 8272,
        "virtualPath": "Soenneker.DataTables.Dtos.ServerSideRequest.wasm",
        "name": "Soenneker.DataTables.Dtos.ServerSideRequest.c358om4536.wasm",
        "hash": "sha256-yHuFpQ+DpPwFBOMBAKaVh/qZg5jO4BMiMPpevYOMfwU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 8784,
        "virtualPath": "Soenneker.DataTables.Extensions.ServerSideRequest.wasm",
        "name": "Soenneker.DataTables.Extensions.ServerSideRequest.87xj3gz56b.wasm",
        "hash": "sha256-1MHtDYS7a9UxEll4jV+8oFRPlWIg34OlttSzyyaYdjE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "Soenneker.Dtos.Filters.Base.wasm",
        "name": "Soenneker.Dtos.Filters.Base.ubxm6z58uv.wasm",
        "hash": "sha256-OtQFIXRVBQV7icGDEjjg6ASLepX1m9vabRnLVXd8Xfc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "Soenneker.Dtos.Filters.ExactMatch.wasm",
        "name": "Soenneker.Dtos.Filters.ExactMatch.mlzmo4u3d4.wasm",
        "hash": "sha256-Rlqy3t3CIU+VYOepImosY6ReVq/DTL1m8dR+jQ1cVRE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 6736,
        "virtualPath": "Soenneker.Dtos.IdValuePair.wasm",
        "name": "Soenneker.Dtos.IdValuePair.nnalm3bj5e.wasm",
        "hash": "sha256-zaQL5weYRfyWda1eHkTcMw0gWmTuLT6f652DgGqYiCI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "Soenneker.Dtos.Options.OrderBy.wasm",
        "name": "Soenneker.Dtos.Options.OrderBy.evr4jjrky2.wasm",
        "hash": "sha256-GjUSTHR6aBcZhWbb91kl4Nhu3tMt3RM7/muQDF2Ji0Q=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 6224,
        "virtualPath": "Soenneker.Dtos.RequestDataOptions.wasm",
        "name": "Soenneker.Dtos.RequestDataOptions.srlyxctt7s.wasm",
        "hash": "sha256-SNwQTXMJ+3nxV4vfo9K/J8N7yiqiPvvDFTbjVa27Goc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "Soenneker.Dtos.Results.Paged.wasm",
        "name": "Soenneker.Dtos.Results.Paged.diy8wp9wsb.wasm",
        "hash": "sha256-tRScSVvhDGAvvTaKck8T1uDdzRbMcR4zC49f8tvYe+M=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 9296,
        "virtualPath": "Soenneker.Enums.SortDirections.wasm",
        "name": "Soenneker.Enums.SortDirections.9p8fgstkra.wasm",
        "hash": "sha256-zaljyNtZZSskmRmznNPRYpn4Yg9XG9S2u7jp1loZ9K8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "Soenneker.Extensions.CancellationTokens.wasm",
        "name": "Soenneker.Extensions.CancellationTokens.qhhj1g89vz.wasm",
        "hash": "sha256-ToB1CNSsYB1N7q3XkmfTRzdgR73s69O4TMgM9jr4Mt4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "Soenneker.Extensions.Char.wasm",
        "name": "Soenneker.Extensions.Char.89gv7gqagf.wasm",
        "hash": "sha256-DCvGDvIchewX8EiBf6cuD/kflXZrDyWUNeQD18p7ZPo=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 16464,
        "virtualPath": "Soenneker.Extensions.Configuration.wasm",
        "name": "Soenneker.Extensions.Configuration.3mdtw8xkqs.wasm",
        "hash": "sha256-1cXZi9OMKNn0P2pz/YVsAxXd6G9NDyvn1SvfqSvNj9M=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "Soenneker.Extensions.Configuration.Logging.wasm",
        "name": "Soenneker.Extensions.Configuration.Logging.ifu3c6grw0.wasm",
        "hash": "sha256-zuBHZOzLayw/x+9KptQsMpAsFE/nk5bizeprvVjdTSE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4176,
        "virtualPath": "Soenneker.Extensions.FieldInfo.wasm",
        "name": "Soenneker.Extensions.FieldInfo.h7iwxycwv2.wasm",
        "hash": "sha256-05JdNJ7EZ2L3DBmzZCQSXSeVASpVyykAMku5n+OVHBk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "Soenneker.Extensions.Long.wasm",
        "name": "Soenneker.Extensions.Long.zqhw93ed1q.wasm",
        "hash": "sha256-JSm9ad9ZGE6SfEMAiOCmAKQ0u9j+xeMrFGRxPjQk7vw=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "Soenneker.Extensions.MemberInfo.wasm",
        "name": "Soenneker.Extensions.MemberInfo.7c6nyzq0vl.wasm",
        "hash": "sha256-KRJ56rcFoJylLyyujhavWFue7zMt88l3hIo3jVlkHTE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "Soenneker.Extensions.MethodInfo.wasm",
        "name": "Soenneker.Extensions.MethodInfo.dd8swniu2o.wasm",
        "hash": "sha256-YZVpOOPiUJtMKFpwGUaarIr+4URt66rYLBC4KNFJDD4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "Soenneker.Extensions.Serilog.LogEventLevels.wasm",
        "name": "Soenneker.Extensions.Serilog.LogEventLevels.v3f7wkgptg.wasm",
        "hash": "sha256-xYdfDOiPTOOMw+EaaScAxItLr4k7xgP6G7HsIdEfvbk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4176,
        "virtualPath": "Soenneker.Extensions.Spans.Chars.wasm",
        "name": "Soenneker.Extensions.Spans.Chars.shk5t1rgkq.wasm",
        "hash": "sha256-AHhzDLcUjJmFmZXJQQOgZoA6VDik4WfG8fImoTkse2o=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "Soenneker.Extensions.Spans.Readonly.ParameterInfos.wasm",
        "name": "Soenneker.Extensions.Spans.Readonly.ParameterInfos.yduhgdjyoc.wasm",
        "hash": "sha256-Fsjbe3KGRpRIamPfMruMaOL/QEuMCOUu+bNvBXPqk4I=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "Soenneker.Extensions.Spans.Readonly.Types.wasm",
        "name": "Soenneker.Extensions.Spans.Readonly.Types.4ou6rm51x6.wasm",
        "hash": "sha256-PHy6WrFBVbClg458eoe02qvZEc6vH9YflLjnMh7iDtE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 7760,
        "virtualPath": "Soenneker.Extensions.String.wasm",
        "name": "Soenneker.Extensions.String.xab3vpqfe9.wasm",
        "hash": "sha256-B8Ep8HkbfAjO4WDrSeDEK+Mv7dmls9vsTVheGqwVukM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "Soenneker.Extensions.Task.wasm",
        "name": "Soenneker.Extensions.Task.vtlgtosygb.wasm",
        "hash": "sha256-g6/IBh3pqKhG7arToY7da9zZXTZgizGpDArxmxALTjA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "Soenneker.Extensions.ValueTask.wasm",
        "name": "Soenneker.Extensions.ValueTask.aqtrjzk6sl.wasm",
        "hash": "sha256-Qu7BGIOf8YZIEHy/7JNQolrllmgwp26hZh7kpEgCuHE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 50256,
        "virtualPath": "Soenneker.Gen.Reflection.Runtime.wasm",
        "name": "Soenneker.Gen.Reflection.Runtime.g605purt4d.wasm",
        "hash": "sha256-KHFf2Ms0qlVxzwx2FeJjikNcKy9ncdP/h0McerYbGy8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 25168,
        "virtualPath": "Soenneker.Lepton.Suite.wasm",
        "name": "Soenneker.Lepton.Suite.jotkg8z7vu.wasm",
        "hash": "sha256-vQwIGxdBfWDlSkrY+W60o8VtW9ivxx4OiGldBR+HfTE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 11344,
        "virtualPath": "Soenneker.Librarian.Abstractions.wasm",
        "name": "Soenneker.Librarian.Abstractions.7hvtv8byvz.wasm",
        "hash": "sha256-Zex1QAnfSPbkUl5i494VIFEJS4dhCrywJJw+muB2gqA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 9296,
        "virtualPath": "Soenneker.Librarian.Browser.wasm",
        "name": "Soenneker.Librarian.Browser.0lx4gt7rb9.wasm",
        "hash": "sha256-BFf7ipgMTOhfAqrqZzfeWtuEB6IY4I+tUbREVAQbew4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 36944,
        "virtualPath": "Soenneker.Librarian.Core.wasm",
        "name": "Soenneker.Librarian.Core.whktaz7d04.wasm",
        "hash": "sha256-BHPMSaRMAeRbqr8ArGGdXVdj1pK9K7cEKuboZUua1Sw=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "Soenneker.Librarian.LocalStorage.wasm",
        "name": "Soenneker.Librarian.LocalStorage.skwpeyy226.wasm",
        "hash": "sha256-1Fj2jm0RQBHUChUeLnjup1O5X3dMJP+Uu6eib4XeO7M=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 66128,
        "virtualPath": "Soenneker.Lucide.Enums.Icons.wasm",
        "name": "Soenneker.Lucide.Enums.Icons.vjuxl9xnme.wasm",
        "hash": "sha256-6+E4OddjSC0FENM3B9Ay+QW9uJ9iVeIJiEW0QbOvtYU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4176,
        "virtualPath": "Soenneker.Lucide.Icons.wasm",
        "name": "Soenneker.Lucide.Icons.y3f3odc2mw.wasm",
        "hash": "sha256-PhvrsHp8nUlI76SY9h1FLMUts71MWUcpKllcaxB8dRQ=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 507984,
        "virtualPath": "Soenneker.Quark.Builders.wasm",
        "name": "Soenneker.Quark.Builders.tyvdhbgk4d.wasm",
        "hash": "sha256-FaB4GfmqU/pP9WHUwP1PgocEEJyzkQ9suKowB9u7GRU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 10320,
        "virtualPath": "Soenneker.Quark.Enums.Breakpoints.wasm",
        "name": "Soenneker.Quark.Enums.Breakpoints.mhtg5bcwz8.wasm",
        "hash": "sha256-SuqQ5rwoX6ogEVx5mtYzBiiU3FPgQ8IwrkduyKHEvKI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 20560,
        "virtualPath": "Soenneker.Quark.Enums.DisplayTypes.wasm",
        "name": "Soenneker.Quark.Enums.DisplayTypes.owggje1wj9.wasm",
        "hash": "sha256-aEvK5VohZgG2r/xFUEXFj2/5vztRgW2SwSuaTy47Bns=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 10832,
        "virtualPath": "Soenneker.Quark.Enums.TextAlignments.wasm",
        "name": "Soenneker.Quark.Enums.TextAlignments.gq67cfdb0m.wasm",
        "hash": "sha256-2NWwchhaZXEZjYO9qzuKBRIbB/N2iOnJbgkFOPnZQmY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 9808,
        "virtualPath": "Soenneker.Quark.Enums.TextTransforms.wasm",
        "name": "Soenneker.Quark.Enums.TextTransforms.y4w13yk5fg.wasm",
        "hash": "sha256-Dnwkdcdwlg3eSy31xqiDzmfZR5/lH5uA+Yfuqquqfy4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "Soenneker.Quark.Gen.Lucide.Abstractions.wasm",
        "name": "Soenneker.Quark.Gen.Lucide.Abstractions.6w6jyw34pp.wasm",
        "hash": "sha256-prucE9DIFzVBLI2vmUMafZ5/zUTfsCBG1ZAZYjl8Qfc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5712,
        "virtualPath": "Soenneker.Quark.Gen.SimpleIcons.Abstractions.wasm",
        "name": "Soenneker.Quark.Gen.SimpleIcons.Abstractions.filcrqwrrc.wasm",
        "hash": "sha256-51qv3BhLHXNMiYb9v6i4rkGz6E5hbcn7dMtqdEZ3AMs=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4176,
        "virtualPath": "Soenneker.Queues.Intrusive.Abstractions.wasm",
        "name": "Soenneker.Queues.Intrusive.Abstractions.laoz35rhie.wasm",
        "hash": "sha256-Q5Nh6CMCzNmSjLZQUmH2oSghAM25lUYqs2vCbA9+H7c=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 6224,
        "virtualPath": "Soenneker.Queues.Intrusive.ValueMpsc.wasm",
        "name": "Soenneker.Queues.Intrusive.ValueMpsc.rzjv6zp0s1.wasm",
        "hash": "sha256-CcdS0HCQtkHCJ1e8FlgkYeZ7bAVbZWdMWx7AULvH3EY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 95824,
        "virtualPath": "Soenneker.Reflection.Cache.wasm",
        "name": "Soenneker.Reflection.Cache.1nrpeama87.wasm",
        "hash": "sha256-LW5heTAejn0e5DuEGnUD0vP6EcRGBDcY2fHKSFF4NJ8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 15440,
        "virtualPath": "Soenneker.Serilog.Sinks.Browser.Blazor.wasm",
        "name": "Soenneker.Serilog.Sinks.Browser.Blazor.c8bym38plg.wasm",
        "hash": "sha256-XO9NZr1sPYR0yX0bpITX98INjTZNE+iYV4Fh5CYnsMs=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 94800,
        "virtualPath": "Soenneker.SimpleIcons.Enums.Icons.wasm",
        "name": "Soenneker.SimpleIcons.Enums.Icons.fsxatm2tyf.wasm",
        "hash": "sha256-cYH9JGh4jQT91Q4+rqxwtNTUNaLYDh/4WByZn6BUA/0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 97360,
        "virtualPath": "Soenneker.Utils.AutoBogus.wasm",
        "name": "Soenneker.Utils.AutoBogus.27vvqqlq24.wasm",
        "hash": "sha256-roH2ZZ7E01MAlsP96xjXiTq3aPZr0bpgoSjJ4aW/afs=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 7248,
        "virtualPath": "Soenneker.Utils.CancellationScopes.wasm",
        "name": "Soenneker.Utils.CancellationScopes.eqhxu2ry8q.wasm",
        "hash": "sha256-Bi5ZDLECzZQfwLyKf91tAHdY/eo5X7CwpqI+q1CuhTA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 9296,
        "virtualPath": "Soenneker.Utils.Debounce.wasm",
        "name": "Soenneker.Utils.Debounce.2c5mfsn8e5.wasm",
        "hash": "sha256-fmwnmkySgBmILti8bK+FbElauiQ8sDRXGZCRFIB7X0E=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 7248,
        "virtualPath": "Soenneker.Utils.Delay.wasm",
        "name": "Soenneker.Utils.Delay.ejko9ui8ip.wasm",
        "hash": "sha256-BoEhHDCsHgm3hdSETLJA6kmRvxflSnEXS2V15rLajME=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "Soenneker.Utils.Json.wasm",
        "name": "Soenneker.Utils.Json.0nt130fr45.wasm",
        "hash": "sha256-TN8oHKHe2gtE8Jl/eBomwQcdFr0VikhCDds8PXRHaUg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "Soenneker.Utils.LazyBools.wasm",
        "name": "Soenneker.Utils.LazyBools.vm19de49hc.wasm",
        "hash": "sha256-hxUWTywkxaly+bGKpln9kTFFOo7NCebU5lxLgUiUkWQ=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 7760,
        "virtualPath": "Soenneker.Utils.PooledStringBuilders.wasm",
        "name": "Soenneker.Utils.PooledStringBuilders.f5ew535otv.wasm",
        "hash": "sha256-o3CR8IkNN24wvomEFfW2IvZpva+7S3UC+jg6Hxc8ttE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "Soenneker.Utils.ReusableStringWriter.wasm",
        "name": "Soenneker.Utils.ReusableStringWriter.4b30ftlbed.wasm",
        "hash": "sha256-QNzvIdLfwAqWGQfTOLh6uFbwbDtHnBH4BUwraNU204Y=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 9296,
        "virtualPath": "Microsoft.Extensions.Configuration.Abstractions.wasm",
        "name": "Microsoft.Extensions.Configuration.Abstractions.nrw84j4oin.wasm",
        "hash": "sha256-40dXAKSkPndW00I+mKfIiaixEut+tFwyyi8nEoEBoh0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 27728,
        "virtualPath": "Microsoft.Extensions.DependencyInjection.Abstractions.wasm",
        "name": "Microsoft.Extensions.DependencyInjection.Abstractions.hefkffvf60.wasm",
        "hash": "sha256-B7qCLCDsP867zl9nqX8GXI9sMzjcC5HQF+4Q+JlRuRs=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 8272,
        "virtualPath": "Microsoft.Extensions.Diagnostics.Abstractions.wasm",
        "name": "Microsoft.Extensions.Diagnostics.Abstractions.ynojphq9gf.wasm",
        "hash": "sha256-noDH3V6fbKZJe4jRA+a/Q2r1DsNI+7EidGOBWf+/FBg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "Microsoft.Extensions.Hosting.Abstractions.wasm",
        "name": "Microsoft.Extensions.Hosting.Abstractions.f6dwizjluz.wasm",
        "hash": "sha256-tzgcC4bqfOw+S7DO8Ly5eLYIoJyU5XUjA93ddAzZ23A=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 31824,
        "virtualPath": "Microsoft.Extensions.Logging.Abstractions.wasm",
        "name": "Microsoft.Extensions.Logging.Abstractions.cg41d5x98y.wasm",
        "hash": "sha256-zH1U4NRMQH8S7AzqlUNNeWmT6a/CPKQK1Rp+WLcpdhI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 27216,
        "virtualPath": "Microsoft.Extensions.Options.wasm",
        "name": "Microsoft.Extensions.Options.p1pt8ri1ah.wasm",
        "hash": "sha256-8yeT6n3gSUjr0pXFsCYxCkzC6NpsYkSIxzpLyYoSMhk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 11344,
        "virtualPath": "Microsoft.Extensions.Primitives.wasm",
        "name": "Microsoft.Extensions.Primitives.71x20mnpk2.wasm",
        "hash": "sha256-RSSJV8/UlCCMETwrJrHbr04AwJc6cC5PNJ5V2prIQ1k=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 10320,
        "virtualPath": "System.Collections.Concurrent.wasm",
        "name": "System.Collections.Concurrent.xc4vzkhk1y.wasm",
        "hash": "sha256-0QqyxbiNOUURzrotysBavja4XUiRzqjgkpCZYggGTeI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 89680,
        "virtualPath": "System.Collections.Immutable.wasm",
        "name": "System.Collections.Immutable.6oxjh6hp6t.wasm",
        "hash": "sha256-yvVfbUYWuHfj8H6QVAf44EIBSyV+mDFJZL0FurILBl4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 14928,
        "virtualPath": "System.Collections.NonGeneric.wasm",
        "name": "System.Collections.NonGeneric.igomhe6oqb.wasm",
        "hash": "sha256-rtFgQ0mzpayuKgGxTjsa6lz1VLuZN7RL5wedRqJHIkQ=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 10832,
        "virtualPath": "System.Collections.Specialized.wasm",
        "name": "System.Collections.Specialized.vapsfaynec.wasm",
        "hash": "sha256-Fya1uFIbokJ+LMjGSWG1iBx1Tr0JNpDWuIbxT4hw29g=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 40016,
        "virtualPath": "System.Collections.wasm",
        "name": "System.Collections.m4jm8nsieg.wasm",
        "hash": "sha256-Vg4GVq3UyF9ZYfD3nym64qD07VfbDjkLYpx3C3mszpQ=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 36432,
        "virtualPath": "System.ComponentModel.Annotations.wasm",
        "name": "System.ComponentModel.Annotations.0z3gb0i34e.wasm",
        "hash": "sha256-5LyEek5SqKC+sXeKUQ62t/HZi0bF00DDEpJbe6dZ4cw=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 11856,
        "virtualPath": "System.ComponentModel.Primitives.wasm",
        "name": "System.ComponentModel.Primitives.o7xsb43i4o.wasm",
        "hash": "sha256-3D2lK9/LnGO73YcHMnCMy8912kG6NGF/KbOf0iWsxCI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 127568,
        "virtualPath": "System.ComponentModel.TypeConverter.wasm",
        "name": "System.ComponentModel.TypeConverter.ftcc7fvyw2.wasm",
        "hash": "sha256-HcEUwt1aCFzkLd5Nstnfibr+3k4pLCk2Vkz9fE6RN4s=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.ComponentModel.wasm",
        "name": "System.ComponentModel.pfa8luan0y.wasm",
        "hash": "sha256-1bP1yFk3KOxe4HafGXnP34mbMxMmnQ7LRfQDFptZSYs=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 14416,
        "virtualPath": "System.Console.wasm",
        "name": "System.Console.ej9vou8lqx.wasm",
        "hash": "sha256-ClIOtpyyiVIQLnSCxqcyD5VweGt9J7gZljNZYZzrYIE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 451152,
        "virtualPath": "System.Data.Common.wasm",
        "name": "System.Data.Common.rx026udt6b.wasm",
        "hash": "sha256-wYDyonhHQg3vDUna/l+xTzh3YGBucnor14w1+7iBrt0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 155216,
        "virtualPath": "System.Diagnostics.DiagnosticSource.wasm",
        "name": "System.Diagnostics.DiagnosticSource.bukpvxkofe.wasm",
        "hash": "sha256-wxjmaZuN5CAa2zp546JFyjL+mA5xLpZxewoV5PswDGk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 9808,
        "virtualPath": "System.Diagnostics.TraceSource.wasm",
        "name": "System.Diagnostics.TraceSource.kislwiwwas.wasm",
        "hash": "sha256-ZNSo3xoKvOXlonfuzaurpgVQYUPny8oAn7i2TfDuEKg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Diagnostics.Tracing.wasm",
        "name": "System.Diagnostics.Tracing.w2fp3ql7pm.wasm",
        "hash": "sha256-aExbIJWrbDXBb/T4ZaYI7Qt9Omcil4fa1bAKvB36++o=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 36944,
        "virtualPath": "System.Drawing.Primitives.wasm",
        "name": "System.Drawing.Primitives.37dzyb54bz.wasm",
        "hash": "sha256-j+vwZQnPcHVOkqENPJhwFjp0Jup4O8kaN6qkzNhW3WY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Drawing.wasm",
        "name": "System.Drawing.hm60chanuw.wasm",
        "hash": "sha256-ifE0Jl84pYN302ycqxS9ZFIuJNEq+ClNq/snIsNYt9k=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5712,
        "virtualPath": "System.IO.Pipelines.wasm",
        "name": "System.IO.Pipelines.b3ldvk867i.wasm",
        "hash": "sha256-+QS6iv9GZUTOhcowOLsE80ufg4lxwptdh1LzVje1kB4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 360528,
        "virtualPath": "System.Linq.Expressions.wasm",
        "name": "System.Linq.Expressions.vjz0ydgixv.wasm",
        "hash": "sha256-++nQ8ltHPBUqrDHfPiagmY2ZfoXRj1xaBJBdxUdE5VA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 83536,
        "virtualPath": "System.Linq.wasm",
        "name": "System.Linq.9ltzqrvpln.wasm",
        "hash": "sha256-c6m0CzjroaCBe6f7r3YZZjS7LTmvqhz7ZIbaE5SBlJM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 16976,
        "virtualPath": "System.Memory.wasm",
        "name": "System.Memory.ccd9ekgobq.wasm",
        "hash": "sha256-zEms/Zj0dmYd5sVUG4O7dRrbVIol5qvcbEPqLeXHe80=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 175184,
        "virtualPath": "System.Net.Http.wasm",
        "name": "System.Net.Http.t415uq77ic.wasm",
        "hash": "sha256-A7XXNFNaidDjEtcE4+iks7/J3+IPEt8PKxqO7DGas9E=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 31312,
        "virtualPath": "System.Net.Primitives.wasm",
        "name": "System.Net.Primitives.wgsrbjrf4n.wasm",
        "hash": "sha256-4E+k/U783j9KNRcpFFk6a0Za/y+dlGTB6ARbz52Daf8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 6224,
        "virtualPath": "System.ObjectModel.wasm",
        "name": "System.ObjectModel.gxzb8we6zh.wasm",
        "hash": "sha256-pHLptwpuKww1EOVTuCZhZafMGSxaVWmff4YQqsNPBbI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 68688,
        "virtualPath": "System.Private.Uri.wasm",
        "name": "System.Private.Uri.hze82xk95t.wasm",
        "hash": "sha256-IxzR2TrI9rKFO01L3B2qJw6AzBODIFTF5glMDljq1nE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 40528,
        "virtualPath": "System.Private.Xml.Linq.wasm",
        "name": "System.Private.Xml.Linq.x8ub8ehaz0.wasm",
        "hash": "sha256-4f0bOdhfsGFCM9AALnbFAaLNga+5TjDZkWkQIWpDaiw=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 1321040,
        "virtualPath": "System.Private.Xml.wasm",
        "name": "System.Private.Xml.4xjbxxirb0.wasm",
        "hash": "sha256-mP7f2SoFUZhaKgXLMdWm7FzgtMrEzH0DzPNfi1d1AFA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Runtime.InteropServices.wasm",
        "name": "System.Runtime.InteropServices.cbola2baon.wasm",
        "hash": "sha256-qM/i1nH5T3aOPRzL5OHmI2UKHupm1qqvP28klrLCbog=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 128592,
        "virtualPath": "System.Runtime.Numerics.wasm",
        "name": "System.Runtime.Numerics.ztb2e95lh9.wasm",
        "hash": "sha256-mTU8XCr/Taa7Q4BlcHCgPeqesncL2TP7g76bk6+T6oc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 6224,
        "virtualPath": "System.Runtime.Serialization.Formatters.wasm",
        "name": "System.Runtime.Serialization.Formatters.gera1uld6n.wasm",
        "hash": "sha256-OBIY9biDy4RJEd93dm5tTaVDMaMFUKN80YIoacuE+uo=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Runtime.Serialization.Primitives.wasm",
        "name": "System.Runtime.Serialization.Primitives.1cqhr5wdn5.wasm",
        "hash": "sha256-b/FTCZakITKwghlXiTXFwRNDKL/mMumLy1jYMqS6Ci4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 12368,
        "virtualPath": "System.Runtime.wasm",
        "name": "System.Runtime.sna35mtfzl.wasm",
        "hash": "sha256-uCXe3vECAeR2FBlINM+2x4w6aiR+Bcz89RUFD3UTEJw=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Security.Cryptography.Algorithms.wasm",
        "name": "System.Security.Cryptography.Algorithms.6ypp2kgfsl.wasm",
        "hash": "sha256-Yt6O4aA5e6H9Rkplo8ZAlnMaJG6X21AQtYO/Aj9f7+4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Security.Cryptography.Csp.wasm",
        "name": "System.Security.Cryptography.Csp.ole7cyibp9.wasm",
        "hash": "sha256-VIaEuwL15bSqAZLssgOydKJ7Zu3NjWe4qL5T3qYjW5c=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 22096,
        "virtualPath": "System.Security.Cryptography.wasm",
        "name": "System.Security.Cryptography.j5zq1utmaq.wasm",
        "hash": "sha256-d13sAK5N9bMSLb0tFwp0SQ199Lo/2vlptAZ4yZZRisE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Text.Encoding.Extensions.wasm",
        "name": "System.Text.Encoding.Extensions.hfs6vjb0sm.wasm",
        "hash": "sha256-k8+8pCmq0Ab7M+7zaAqoeynuhiwCMvvJ58L4zgWM5vY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 30800,
        "virtualPath": "System.Text.Encodings.Web.wasm",
        "name": "System.Text.Encodings.Web.y7p5j764rk.wasm",
        "hash": "sha256-7t3jbo4AiU54mzGwJLxplYVO1JzirfsqICPt424N6H8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 460880,
        "virtualPath": "System.Text.Json.wasm",
        "name": "System.Text.Json.4m0dapq96t.wasm",
        "hash": "sha256-pI06sqO1p3vNW3E7fhgGDv+Twr842CILtQwhl7GccdE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 264272,
        "virtualPath": "System.Text.RegularExpressions.wasm",
        "name": "System.Text.RegularExpressions.jvekf7srpx.wasm",
        "hash": "sha256-sQyTi1HdGQSIKcqlSDJBdNpA9ITOSxMGXS6uBxqGY4Y=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Threading.wasm",
        "name": "System.Threading.ikngegmbyi.wasm",
        "hash": "sha256-rvZw33H9hOTRS6t45KAQirqbe1bEE/6t6hu3L21Qveo=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4176,
        "virtualPath": "System.Xml.Linq.wasm",
        "name": "System.Xml.Linq.534ec4df8d.wasm",
        "hash": "sha256-z0fyOcP8R8aMowHeAE9txTWFJTgfgqBkPaaf9aUNWKg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.wasm",
        "name": "System.39daekcuv4.wasm",
        "hash": "sha256-acAtsL5QPwyqiXCwBuouC6GznfXzdKlfi7qBwOaZJyA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 7248,
        "virtualPath": "netstandard.wasm",
        "name": "netstandard.2n0j73bchn.wasm",
        "hash": "sha256-/oyOtQsdEQoir5j/YhXGDrfwjmsDsHVgD6dPDCMEgtM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4378704,
        "virtualPath": "Soenneker.Quark.Suite.wasm",
        "name": "Soenneker.Quark.Suite.evf3ru4gt7.wasm",
        "hash": "sha256-5hlhA/wkTz6jzfC58yWA4aLoGA4zZRjmdSuUGjotQw0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 6071376,
        "virtualPath": "Soenneker.Quark.Suite.Demo.wasm",
        "name": "Soenneker.Quark.Suite.Demo.t490btd6en.wasm",
        "hash": "sha256-Pf1x6MQqwatMmZrfywX7toClD2DIy2w0GcYzgs41JqQ=",
        "cache": "force-cache"
      }
    ]
  },
  "debugLevel": 0,
  "appsettings": [
    "../appsettings.json"
  ],
  "globalizationMode": "sharded",
  "extensions": {
    "blazor": {}
  },
  "runtimeConfig": {
    "runtimeOptions": {
      "configProperties": {
        "Microsoft.AspNetCore.Components.Routing.RegexConstraintSupport": false,
        "Serilog.Capturing.IsStructureValueSupported": false,
        "Microsoft.Extensions.DependencyInjection.VerifyOpenGenericServiceTrimmability": true,
        "System.ComponentModel.DefaultValueAttribute.IsSupported": false,
        "System.ComponentModel.Design.IDesignerHost.IsSupported": false,
        "System.ComponentModel.TypeConverter.EnableUnsafeBinaryFormatterInDesigntimeLicenseContextSerialization": false,
        "System.ComponentModel.TypeDescriptor.IsComObjectDescriptorSupported": false,
        "System.Data.DataSet.XmlSerializationIsSupported": false,
        "System.Diagnostics.Debugger.IsSupported": false,
        "System.Diagnostics.Metrics.Meter.IsSupported": true,
        "System.Diagnostics.Tracing.EventSource.IsSupported": true,
        "System.GC.Server": true,
        "System.Globalization.Invariant": false,
        "System.TimeZoneInfo.Invariant": false,
        "System.Linq.Enumerable.IsSizeOptimized": true,
        "System.Net.Http.EnableActivityPropagation": true,
        "System.Net.Http.WasmEnableStreamingResponse": true,
        "System.Net.SocketsHttpHandler.Http3Support": false,
        "System.Reflection.Metadata.MetadataUpdater.IsSupported": false,
        "System.Resources.ResourceManager.AllowCustomResourceTypes": false,
        "System.Resources.UseSystemResourceKeys": true,
        "System.Runtime.CompilerServices.RuntimeFeature.IsDynamicCodeSupported": true,
        "System.Runtime.InteropServices.BuiltInComInterop.IsSupported": false,
        "System.Runtime.InteropServices.EnableConsumingManagedCodeFromNativeHosting": false,
        "System.Runtime.InteropServices.EnableCppCLIHostActivation": false,
        "System.Runtime.InteropServices.Marshalling.EnableGeneratedComInterfaceComImportInterop": false,
        "System.Runtime.Serialization.EnableUnsafeBinaryFormatterSerialization": false,
        "System.StartupHookProvider.IsSupported": false,
        "System.Text.Encoding.EnableUnsafeUTF7Encoding": false,
        "System.Text.Json.JsonSerializer.IsReflectionEnabledByDefault": true,
        "System.Threading.Thread.EnableAutoreleasePool": false,
        "Microsoft.AspNetCore.Components.Endpoints.NavigationManager.DisableThrowNavigationException": false,
        "System.Diagnostics.StackTrace.IsLineNumberSupported": false,
        "System.Runtime.CompilerServices.RuntimeFeature.IsMultithreadingSupported": false
      }
    }
  }
}/*json-end*/);export{po as default,mo as dotnet,go as exit};
