(()=>{var Lv=Object.create;var Em=Object.defineProperty;var jv=Object.getOwnPropertyDescriptor;var Kv=Object.getOwnPropertyNames;var Iv=Object.getPrototypeOf,Zv=Object.prototype.hasOwnProperty;var na=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var Wv=(e,t,a,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Kv(t))!Zv.call(e,i)&&i!==a&&Em(e,i,{get:()=>t[i],enumerable:!(o=jv(t,i))||o.enumerable});return e};var R=(e,t,a)=>(a=e!=null?Lv(Iv(e)):{},Wv(t||!e||!e.__esModule?Em(a,"default",{value:e,enumerable:!0}):a,e));var Gm=na(F=>{"use strict";var Ln=Symbol.for("react.transitional.element"),Jv=Symbol.for("react.portal"),Pv=Symbol.for("react.fragment"),$v=Symbol.for("react.strict_mode"),e1=Symbol.for("react.profiler"),t1=Symbol.for("react.consumer"),a1=Symbol.for("react.context"),o1=Symbol.for("react.forward_ref"),i1=Symbol.for("react.suspense"),l1=Symbol.for("react.memo"),Om=Symbol.for("react.lazy"),r1=Symbol.for("react.activity"),Um=Symbol.iterator;function n1(e){return e===null||typeof e!="object"?null:(e=Um&&e[Um]||e["@@iterator"],typeof e=="function"?e:null)}var Dm={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Tm=Object.assign,Vm={};function Qo(e,t,a){this.props=e,this.context=t,this.refs=Vm,this.updater=a||Dm}Qo.prototype.isReactComponent={};Qo.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Qo.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Ym(){}Ym.prototype=Qo.prototype;function jn(e,t,a){this.props=e,this.context=t,this.refs=Vm,this.updater=a||Dm}var Kn=jn.prototype=new Ym;Kn.constructor=jn;Tm(Kn,Qo.prototype);Kn.isPureReactComponent=!0;var wm=Array.isArray;function Xn(){}var ge={H:null,A:null,T:null,S:null},km=Object.prototype.hasOwnProperty;function In(e,t,a){var o=a.ref;return{$$typeof:Ln,type:e,key:t,ref:o!==void 0?o:null,props:a}}function s1(e,t){return In(e.type,t,e.props)}function Zn(e){return typeof e=="object"&&e!==null&&e.$$typeof===Ln}function u1(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(a){return t[a]})}var Rm=/\/+/g;function Hn(e,t){return typeof e=="object"&&e!==null&&e.key!=null?u1(""+e.key):t.toString(36)}function c1(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Xn,Xn):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Fo(e,t,a,o,i){var l=typeof e;(l==="undefined"||l==="boolean")&&(e=null);var r=!1;if(e===null)r=!0;else switch(l){case"bigint":case"string":case"number":r=!0;break;case"object":switch(e.$$typeof){case Ln:case Jv:r=!0;break;case Om:return r=e._init,Fo(r(e._payload),t,a,o,i)}}if(r)return i=i(e),r=o===""?"."+Hn(e,0):o,wm(i)?(a="",r!=null&&(a=r.replace(Rm,"$&/")+"/"),Fo(i,t,a,"",function(c){return c})):i!=null&&(Zn(i)&&(i=s1(i,a+(i.key==null||e&&e.key===i.key?"":(""+i.key).replace(Rm,"$&/")+"/")+r)),t.push(i)),1;r=0;var n=o===""?".":o+":";if(wm(e))for(var s=0;s<e.length;s++)o=e[s],l=n+Hn(o,s),r+=Fo(o,t,a,l,i);else if(s=n1(e),typeof s=="function")for(e=s.call(e),s=0;!(o=e.next()).done;)o=o.value,l=n+Hn(o,s++),r+=Fo(o,t,a,l,i);else if(l==="object"){if(typeof e.then=="function")return Fo(c1(e),t,a,o,i);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return r}function tr(e,t,a){if(e==null)return e;var o=[],i=0;return Fo(e,o,"","",function(l){return t.call(a,l,i++)}),o}function f1(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a)},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var zm=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},m1={map:tr,forEach:function(e,t,a){tr(e,function(){t.apply(this,arguments)},a)},count:function(e){var t=0;return tr(e,function(){t++}),t},toArray:function(e){return tr(e,function(t){return t})||[]},only:function(e){if(!Zn(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};F.Activity=r1;F.Children=m1;F.Component=Qo;F.Fragment=Pv;F.Profiler=e1;F.PureComponent=jn;F.StrictMode=$v;F.Suspense=i1;F.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=ge;F.__COMPILER_RUNTIME={__proto__:null,c:function(e){return ge.H.useMemoCache(e)}};F.cache=function(e){return function(){return e.apply(null,arguments)}};F.cacheSignal=function(){return null};F.cloneElement=function(e,t,a){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var o=Tm({},e.props),i=e.key;if(t!=null)for(l in t.key!==void 0&&(i=""+t.key),t)!km.call(t,l)||l==="key"||l==="__self"||l==="__source"||l==="ref"&&t.ref===void 0||(o[l]=t[l]);var l=arguments.length-2;if(l===1)o.children=a;else if(1<l){for(var r=Array(l),n=0;n<l;n++)r[n]=arguments[n+2];o.children=r}return In(e.type,i,o)};F.createContext=function(e){return e={$$typeof:a1,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:t1,_context:e},e};F.createElement=function(e,t,a){var o,i={},l=null;if(t!=null)for(o in t.key!==void 0&&(l=""+t.key),t)km.call(t,o)&&o!=="key"&&o!=="__self"&&o!=="__source"&&(i[o]=t[o]);var r=arguments.length-2;if(r===1)i.children=a;else if(1<r){for(var n=Array(r),s=0;s<r;s++)n[s]=arguments[s+2];i.children=n}if(e&&e.defaultProps)for(o in r=e.defaultProps,r)i[o]===void 0&&(i[o]=r[o]);return In(e,l,i)};F.createRef=function(){return{current:null}};F.forwardRef=function(e){return{$$typeof:o1,render:e}};F.isValidElement=Zn;F.lazy=function(e){return{$$typeof:Om,_payload:{_status:-1,_result:e},_init:f1}};F.memo=function(e,t){return{$$typeof:l1,type:e,compare:t===void 0?null:t}};F.startTransition=function(e){var t=ge.T,a={};ge.T=a;try{var o=e(),i=ge.S;i!==null&&i(a,o),typeof o=="object"&&o!==null&&typeof o.then=="function"&&o.then(Xn,zm)}catch(l){zm(l)}finally{t!==null&&a.types!==null&&(t.types=a.types),ge.T=t}};F.unstable_useCacheRefresh=function(){return ge.H.useCacheRefresh()};F.use=function(e){return ge.H.use(e)};F.useActionState=function(e,t,a){return ge.H.useActionState(e,t,a)};F.useCallback=function(e,t){return ge.H.useCallback(e,t)};F.useContext=function(e){return ge.H.useContext(e)};F.useDebugValue=function(){};F.useDeferredValue=function(e,t){return ge.H.useDeferredValue(e,t)};F.useEffect=function(e,t){return ge.H.useEffect(e,t)};F.useEffectEvent=function(e){return ge.H.useEffectEvent(e)};F.useId=function(){return ge.H.useId()};F.useImperativeHandle=function(e,t,a){return ge.H.useImperativeHandle(e,t,a)};F.useInsertionEffect=function(e,t){return ge.H.useInsertionEffect(e,t)};F.useLayoutEffect=function(e,t){return ge.H.useLayoutEffect(e,t)};F.useMemo=function(e,t){return ge.H.useMemo(e,t)};F.useOptimistic=function(e,t){return ge.H.useOptimistic(e,t)};F.useReducer=function(e,t,a){return ge.H.useReducer(e,t,a)};F.useRef=function(e){return ge.H.useRef(e)};F.useState=function(e){return ge.H.useState(e)};F.useSyncExternalStore=function(e,t,a){return ge.H.useSyncExternalStore(e,t,a)};F.useTransition=function(){return ge.H.useTransition()};F.version="19.2.3"});var j=na((aS,Nm)=>{"use strict";Nm.exports=Gm()});var Zm=na(xe=>{"use strict";function $n(e,t){var a=e.length;e.push(t);e:for(;0<a;){var o=a-1>>>1,i=e[o];if(0<ar(i,t))e[o]=t,e[a]=i,a=o;else break e}}function sa(e){return e.length===0?null:e[0]}function ir(e){if(e.length===0)return null;var t=e[0],a=e.pop();if(a!==t){e[0]=a;e:for(var o=0,i=e.length,l=i>>>1;o<l;){var r=2*(o+1)-1,n=e[r],s=r+1,c=e[s];if(0>ar(n,a))s<i&&0>ar(c,n)?(e[o]=c,e[s]=a,o=s):(e[o]=n,e[r]=a,o=r);else if(s<i&&0>ar(c,a))e[o]=c,e[s]=a,o=s;else break e}}return t}function ar(e,t){var a=e.sortIndex-t.sortIndex;return a!==0?a:e.id-t.id}xe.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Fm=performance,xe.unstable_now=function(){return Fm.now()}):(Wn=Date,Qm=Wn.now(),xe.unstable_now=function(){return Wn.now()-Qm});var Fm,Wn,Qm,ha=[],ka=[],p1=1,Lt=null,vt=3,es=!1,Gi=!1,Ni=!1,ts=!1,Xm=typeof setTimeout=="function"?setTimeout:null,Lm=typeof clearTimeout=="function"?clearTimeout:null,qm=typeof setImmediate<"u"?setImmediate:null;function or(e){for(var t=sa(ka);t!==null;){if(t.callback===null)ir(ka);else if(t.startTime<=e)ir(ka),t.sortIndex=t.expirationTime,$n(ha,t);else break;t=sa(ka)}}function as(e){if(Ni=!1,or(e),!Gi)if(sa(ha)!==null)Gi=!0,Ho||(Ho=!0,qo());else{var t=sa(ka);t!==null&&os(as,t.startTime-e)}}var Ho=!1,Fi=-1,jm=5,Km=-1;function Im(){return ts?!0:!(xe.unstable_now()-Km<jm)}function Jn(){if(ts=!1,Ho){var e=xe.unstable_now();Km=e;var t=!0;try{e:{Gi=!1,Ni&&(Ni=!1,Lm(Fi),Fi=-1),es=!0;var a=vt;try{t:{for(or(e),Lt=sa(ha);Lt!==null&&!(Lt.expirationTime>e&&Im());){var o=Lt.callback;if(typeof o=="function"){Lt.callback=null,vt=Lt.priorityLevel;var i=o(Lt.expirationTime<=e);if(e=xe.unstable_now(),typeof i=="function"){Lt.callback=i,or(e),t=!0;break t}Lt===sa(ha)&&ir(ha),or(e)}else ir(ha);Lt=sa(ha)}if(Lt!==null)t=!0;else{var l=sa(ka);l!==null&&os(as,l.startTime-e),t=!1}}break e}finally{Lt=null,vt=a,es=!1}t=void 0}}finally{t?qo():Ho=!1}}}var qo;typeof qm=="function"?qo=function(){qm(Jn)}:typeof MessageChannel<"u"?(Pn=new MessageChannel,Hm=Pn.port2,Pn.port1.onmessage=Jn,qo=function(){Hm.postMessage(null)}):qo=function(){Xm(Jn,0)};var Pn,Hm;function os(e,t){Fi=Xm(function(){e(xe.unstable_now())},t)}xe.unstable_IdlePriority=5;xe.unstable_ImmediatePriority=1;xe.unstable_LowPriority=4;xe.unstable_NormalPriority=3;xe.unstable_Profiling=null;xe.unstable_UserBlockingPriority=2;xe.unstable_cancelCallback=function(e){e.callback=null};xe.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):jm=0<e?Math.floor(1e3/e):5};xe.unstable_getCurrentPriorityLevel=function(){return vt};xe.unstable_next=function(e){switch(vt){case 1:case 2:case 3:var t=3;break;default:t=vt}var a=vt;vt=t;try{return e()}finally{vt=a}};xe.unstable_requestPaint=function(){ts=!0};xe.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var a=vt;vt=e;try{return t()}finally{vt=a}};xe.unstable_scheduleCallback=function(e,t,a){var o=xe.unstable_now();switch(typeof a=="object"&&a!==null?(a=a.delay,a=typeof a=="number"&&0<a?o+a:o):a=o,e){case 1:var i=-1;break;case 2:i=250;break;case 5:i=1073741823;break;case 4:i=1e4;break;default:i=5e3}return i=a+i,e={id:p1++,callback:t,priorityLevel:e,startTime:a,expirationTime:i,sortIndex:-1},a>o?(e.sortIndex=a,$n(ka,e),sa(ha)===null&&e===sa(ka)&&(Ni?(Lm(Fi),Fi=-1):Ni=!0,os(as,a-o))):(e.sortIndex=i,$n(ha,e),Gi||es||(Gi=!0,Ho||(Ho=!0,qo()))),e};xe.unstable_shouldYield=Im;xe.unstable_wrapCallback=function(e){var t=vt;return function(){var a=vt;vt=t;try{return e.apply(this,arguments)}finally{vt=a}}}});var Jm=na((iS,Wm)=>{"use strict";Wm.exports=Zm()});var $m=na(bt=>{"use strict";var d1=j();function Pm(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Ga(){}var St={d:{f:Ga,r:function(){throw Error(Pm(522))},D:Ga,C:Ga,L:Ga,m:Ga,X:Ga,S:Ga,M:Ga},p:0,findDOMNode:null},g1=Symbol.for("react.portal");function h1(e,t,a){var o=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:g1,key:o==null?null:""+o,children:e,containerInfo:t,implementation:a}}var Qi=d1.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function lr(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}bt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=St;bt.createPortal=function(e,t){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(Pm(299));return h1(e,t,null,a)};bt.flushSync=function(e){var t=Qi.T,a=St.p;try{if(Qi.T=null,St.p=2,e)return e()}finally{Qi.T=t,St.p=a,St.d.f()}};bt.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,St.d.C(e,t))};bt.prefetchDNS=function(e){typeof e=="string"&&St.d.D(e)};bt.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var a=t.as,o=lr(a,t.crossOrigin),i=typeof t.integrity=="string"?t.integrity:void 0,l=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;a==="style"?St.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:o,integrity:i,fetchPriority:l}):a==="script"&&St.d.X(e,{crossOrigin:o,integrity:i,fetchPriority:l,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};bt.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var a=lr(t.as,t.crossOrigin);St.d.M(e,{crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0})}}else t==null&&St.d.M(e)};bt.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var a=t.as,o=lr(a,t.crossOrigin);St.d.L(e,a,{crossOrigin:o,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};bt.preloadModule=function(e,t){if(typeof e=="string")if(t){var a=lr(t.as,t.crossOrigin);St.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0})}else St.d.m(e)};bt.requestFormReset=function(e){St.d.r(e)};bt.unstable_batchedUpdates=function(e,t){return e(t)};bt.useFormState=function(e,t,a){return Qi.H.useFormState(e,t,a)};bt.useFormStatus=function(){return Qi.H.useHostTransitionStatus()};bt.version="19.2.3"});var ap=na((rS,tp)=>{"use strict";function ep(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(ep)}catch(e){console.error(e)}}ep(),tp.exports=$m()});var dh=na(zn=>{"use strict";var Ze=Jm(),Ud=j(),v1=ap();function A(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function wd(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function El(e){var t=e,a=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(a=t.return),e=t.return;while(e)}return t.tag===3?a:null}function Rd(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function zd(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function op(e){if(El(e)!==e)throw Error(A(188))}function _1(e){var t=e.alternate;if(!t){if(t=El(e),t===null)throw Error(A(188));return t!==e?null:e}for(var a=e,o=t;;){var i=a.return;if(i===null)break;var l=i.alternate;if(l===null){if(o=i.return,o!==null){a=o;continue}break}if(i.child===l.child){for(l=i.child;l;){if(l===a)return op(i),e;if(l===o)return op(i),t;l=l.sibling}throw Error(A(188))}if(a.return!==o.return)a=i,o=l;else{for(var r=!1,n=i.child;n;){if(n===a){r=!0,a=i,o=l;break}if(n===o){r=!0,o=i,a=l;break}n=n.sibling}if(!r){for(n=l.child;n;){if(n===a){r=!0,a=l,o=i;break}if(n===o){r=!0,o=l,a=i;break}n=n.sibling}if(!r)throw Error(A(189))}}if(a.alternate!==o)throw Error(A(190))}if(a.tag!==3)throw Error(A(188));return a.stateNode.current===a?e:t}function Od(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=Od(e),t!==null)return t;e=e.sibling}return null}var _e=Object.assign,y1=Symbol.for("react.element"),rr=Symbol.for("react.transitional.element"),Zi=Symbol.for("react.portal"),Zo=Symbol.for("react.fragment"),Dd=Symbol.for("react.strict_mode"),ks=Symbol.for("react.profiler"),Td=Symbol.for("react.consumer"),Aa=Symbol.for("react.context"),Ou=Symbol.for("react.forward_ref"),Gs=Symbol.for("react.suspense"),Ns=Symbol.for("react.suspense_list"),Du=Symbol.for("react.memo"),Na=Symbol.for("react.lazy");Symbol.for("react.scope");var Fs=Symbol.for("react.activity");Symbol.for("react.legacy_hidden");Symbol.for("react.tracing_marker");var x1=Symbol.for("react.memo_cache_sentinel");Symbol.for("react.view_transition");var ip=Symbol.iterator;function qi(e){return e===null||typeof e!="object"?null:(e=ip&&e[ip]||e["@@iterator"],typeof e=="function"?e:null)}var S1=Symbol.for("react.client.reference");function Qs(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===S1?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Zo:return"Fragment";case ks:return"Profiler";case Dd:return"StrictMode";case Gs:return"Suspense";case Ns:return"SuspenseList";case Fs:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case Zi:return"Portal";case Aa:return e.displayName||"Context";case Td:return(e._context.displayName||"Context")+".Consumer";case Ou:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Du:return t=e.displayName||null,t!==null?t:Qs(e.type)||"Memo";case Na:t=e._payload,e=e._init;try{return Qs(e(t))}catch{}}return null}var Wi=Array.isArray,G=Ud.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ae=v1.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,So={pending:!1,data:null,method:null,action:null},qs=[],Wo=-1;function pa(e){return{current:e}}function at(e){0>Wo||(e.current=qs[Wo],qs[Wo]=null,Wo--)}function me(e,t){Wo++,qs[Wo]=e.current,e.current=t}var ma=pa(null),pl=pa(null),Wa=pa(null),Nr=pa(null);function Fr(e,t){switch(me(Wa,t),me(pl,e),me(ma,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?fd(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=fd(t),e=eh(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}at(ma),me(ma,e)}function di(){at(ma),at(pl),at(Wa)}function Hs(e){e.memoizedState!==null&&me(Nr,e);var t=ma.current,a=eh(t,e.type);t!==a&&(me(pl,e),me(ma,a))}function Qr(e){pl.current===e&&(at(ma),at(pl)),Nr.current===e&&(at(Nr),Al._currentValue=So)}var is,lp;function vo(e){if(is===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);is=t&&t[1]||"",lp=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+is+e+lp}var ls=!1;function rs(e,t){if(!e||ls)return"";ls=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(t){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(h){var m=h}Reflect.construct(e,[],p)}else{try{p.call()}catch(h){m=h}e.call(p.prototype)}}else{try{throw Error()}catch(h){m=h}(p=e())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(h){if(h&&m&&typeof h.stack=="string")return[h.stack,m.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var l=o.DetermineComponentFrameRoot(),r=l[0],n=l[1];if(r&&n){var s=r.split(`
`),c=n.split(`
`);for(i=o=0;o<s.length&&!s[o].includes("DetermineComponentFrameRoot");)o++;for(;i<c.length&&!c[i].includes("DetermineComponentFrameRoot");)i++;if(o===s.length||i===c.length)for(o=s.length-1,i=c.length-1;1<=o&&0<=i&&s[o]!==c[i];)i--;for(;1<=o&&0<=i;o--,i--)if(s[o]!==c[i]){if(o!==1||i!==1)do if(o--,i--,0>i||s[o]!==c[i]){var g=`
`+s[o].replace(" at new "," at ");return e.displayName&&g.includes("<anonymous>")&&(g=g.replace("<anonymous>",e.displayName)),g}while(1<=o&&0<=i);break}}}finally{ls=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?vo(a):""}function b1(e,t){switch(e.tag){case 26:case 27:case 5:return vo(e.type);case 16:return vo("Lazy");case 13:return e.child!==t&&t!==null?vo("Suspense Fallback"):vo("Suspense");case 19:return vo("SuspenseList");case 0:case 15:return rs(e.type,!1);case 11:return rs(e.type.render,!1);case 1:return rs(e.type,!0);case 31:return vo("Activity");default:return""}}function rp(e){try{var t="",a=null;do t+=b1(e,a),a=e,e=e.return;while(e);return t}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var Xs=Object.prototype.hasOwnProperty,Tu=Ze.unstable_scheduleCallback,ns=Ze.unstable_cancelCallback,C1=Ze.unstable_shouldYield,A1=Ze.unstable_requestPaint,Nt=Ze.unstable_now,B1=Ze.unstable_getCurrentPriorityLevel,Vd=Ze.unstable_ImmediatePriority,Yd=Ze.unstable_UserBlockingPriority,qr=Ze.unstable_NormalPriority,M1=Ze.unstable_LowPriority,kd=Ze.unstable_IdlePriority,E1=Ze.log,U1=Ze.unstable_setDisableYieldValue,Ul=null,Ft=null;function La(e){if(typeof E1=="function"&&U1(e),Ft&&typeof Ft.setStrictMode=="function")try{Ft.setStrictMode(Ul,e)}catch{}}var Qt=Math.clz32?Math.clz32:z1,w1=Math.log,R1=Math.LN2;function z1(e){return e>>>=0,e===0?32:31-(w1(e)/R1|0)|0}var nr=256,sr=262144,ur=4194304;function _o(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function gn(e,t,a){var o=e.pendingLanes;if(o===0)return 0;var i=0,l=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var n=o&134217727;return n!==0?(o=n&~l,o!==0?i=_o(o):(r&=n,r!==0?i=_o(r):a||(a=n&~e,a!==0&&(i=_o(a))))):(n=o&~l,n!==0?i=_o(n):r!==0?i=_o(r):a||(a=o&~e,a!==0&&(i=_o(a)))),i===0?0:t!==0&&t!==i&&(t&l)===0&&(l=i&-i,a=t&-t,l>=a||l===32&&(a&4194048)!==0)?t:i}function wl(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function O1(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Gd(){var e=ur;return ur<<=1,(ur&62914560)===0&&(ur=4194304),e}function ss(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function Rl(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function D1(e,t,a,o,i,l){var r=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var n=e.entanglements,s=e.expirationTimes,c=e.hiddenUpdates;for(a=r&~a;0<a;){var g=31-Qt(a),p=1<<g;n[g]=0,s[g]=-1;var m=c[g];if(m!==null)for(c[g]=null,g=0;g<m.length;g++){var h=m[g];h!==null&&(h.lane&=-536870913)}a&=~p}o!==0&&Nd(e,o,0),l!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=l&~(r&~t))}function Nd(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var o=31-Qt(t);e.entangledLanes|=t,e.entanglements[o]=e.entanglements[o]|1073741824|a&261930}function Fd(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var o=31-Qt(a),i=1<<o;i&t|e[o]&t&&(e[o]|=t),a&=~i}}function Qd(e,t){var a=t&-t;return a=(a&42)!==0?1:Vu(a),(a&(e.suspendedLanes|t))!==0?0:a}function Vu(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Yu(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function qd(){var e=ae.p;return e!==0?e:(e=window.event,e===void 0?32:fh(e.type))}function np(e,t){var a=ae.p;try{return ae.p=e,t()}finally{ae.p=a}}var uo=Math.random().toString(36).slice(2),ct="__reactFiber$"+uo,Dt="__reactProps$"+uo,Bi="__reactContainer$"+uo,Ls="__reactEvents$"+uo,T1="__reactListeners$"+uo,V1="__reactHandles$"+uo,sp="__reactResources$"+uo,zl="__reactMarker$"+uo;function ku(e){delete e[ct],delete e[Dt],delete e[Ls],delete e[T1],delete e[V1]}function Jo(e){var t=e[ct];if(t)return t;for(var a=e.parentNode;a;){if(t=a[Bi]||a[ct]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=hd(e);e!==null;){if(a=e[ct])return a;e=hd(e)}return t}e=a,a=e.parentNode}return null}function Mi(e){if(e=e[ct]||e[Bi]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Ji(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(A(33))}function ni(e){var t=e[sp];return t||(t=e[sp]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function tt(e){e[zl]=!0}var Hd=new Set,Xd={};function zo(e,t){gi(e,t),gi(e+"Capture",t)}function gi(e,t){for(Xd[e]=t,e=0;e<t.length;e++)Hd.add(t[e])}var Y1=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),up={},cp={};function k1(e){return Xs.call(cp,e)?!0:Xs.call(up,e)?!1:Y1.test(e)?cp[e]=!0:(up[e]=!0,!1)}function Ar(e,t,a){if(k1(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var o=t.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+a)}}function cr(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+a)}}function va(e,t,a,o){if(o===null)e.removeAttribute(a);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,""+o)}}function Kt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Ld(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function G1(e,t,a){var o=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var i=o.get,l=o.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(r){a=""+r,l.call(this,r)}}),Object.defineProperty(e,t,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(r){a=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function js(e){if(!e._valueTracker){var t=Ld(e)?"checked":"value";e._valueTracker=G1(e,t,""+e[t])}}function jd(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),o="";return e&&(o=Ld(e)?e.checked?"true":"false":e.value),e=o,e!==a?(t.setValue(e),!0):!1}function Hr(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var N1=/[\n"\\]/g;function Wt(e){return e.replace(N1,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Ks(e,t,a,o,i,l,r,n){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),t!=null?r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Kt(t)):e.value!==""+Kt(t)&&(e.value=""+Kt(t)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),t!=null?Is(e,r,Kt(t)):a!=null?Is(e,r,Kt(a)):o!=null&&e.removeAttribute("value"),i==null&&l!=null&&(e.defaultChecked=!!l),i!=null&&(e.checked=i&&typeof i!="function"&&typeof i!="symbol"),n!=null&&typeof n!="function"&&typeof n!="symbol"&&typeof n!="boolean"?e.name=""+Kt(n):e.removeAttribute("name")}function Kd(e,t,a,o,i,l,r,n){if(l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"&&(e.type=l),t!=null||a!=null){if(!(l!=="submit"&&l!=="reset"||t!=null)){js(e);return}a=a!=null?""+Kt(a):"",t=t!=null?""+Kt(t):a,n||t===e.value||(e.value=t),e.defaultValue=t}o=o??i,o=typeof o!="function"&&typeof o!="symbol"&&!!o,e.checked=n?e.checked:!!o,e.defaultChecked=!!o,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r),js(e)}function Is(e,t,a){t==="number"&&Hr(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function si(e,t,a,o){if(e=e.options,t){t={};for(var i=0;i<a.length;i++)t["$"+a[i]]=!0;for(a=0;a<e.length;a++)i=t.hasOwnProperty("$"+e[a].value),e[a].selected!==i&&(e[a].selected=i),i&&o&&(e[a].defaultSelected=!0)}else{for(a=""+Kt(a),t=null,i=0;i<e.length;i++){if(e[i].value===a){e[i].selected=!0,o&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function Id(e,t,a){if(t!=null&&(t=""+Kt(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+Kt(a):""}function Zd(e,t,a,o){if(t==null){if(o!=null){if(a!=null)throw Error(A(92));if(Wi(o)){if(1<o.length)throw Error(A(93));o=o[0]}a=o}a==null&&(a=""),t=a}a=Kt(t),e.defaultValue=a,o=e.textContent,o===a&&o!==""&&o!==null&&(e.value=o),js(e)}function hi(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var F1=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function fp(e,t,a){var o=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?o?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":o?e.setProperty(t,a):typeof a!="number"||a===0||F1.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function Wd(e,t,a){if(t!=null&&typeof t!="object")throw Error(A(62));if(e=e.style,a!=null){for(var o in a)!a.hasOwnProperty(o)||t!=null&&t.hasOwnProperty(o)||(o.indexOf("--")===0?e.setProperty(o,""):o==="float"?e.cssFloat="":e[o]="");for(var i in t)o=t[i],t.hasOwnProperty(i)&&a[i]!==o&&fp(e,i,o)}else for(var l in t)t.hasOwnProperty(l)&&fp(e,l,t[l])}function Gu(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Q1=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),q1=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Br(e){return q1.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Ba(){}var Zs=null;function Nu(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Po=null,ui=null;function mp(e){var t=Mi(e);if(t&&(e=t.stateNode)){var a=e[Dt]||null;e:switch(e=t.stateNode,t.type){case"input":if(Ks(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Wt(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var o=a[t];if(o!==e&&o.form===e.form){var i=o[Dt]||null;if(!i)throw Error(A(90));Ks(o,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<a.length;t++)o=a[t],o.form===e.form&&jd(o)}break e;case"textarea":Id(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&si(e,!!a.multiple,t,!1)}}}var us=!1;function Jd(e,t,a){if(us)return e(t,a);us=!0;try{var o=e(t);return o}finally{if(us=!1,(Po!==null||ui!==null)&&(En(),Po&&(t=Po,e=ui,ui=Po=null,mp(t),e)))for(t=0;t<e.length;t++)mp(e[t])}}function dl(e,t){var a=e.stateNode;if(a===null)return null;var o=a[Dt]||null;if(o===null)return null;a=o[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(e=e.type,o=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!o;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(A(231,t,typeof a));return a}var Ra=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ws=!1;if(Ra)try{Xo={},Object.defineProperty(Xo,"passive",{get:function(){Ws=!0}}),window.addEventListener("test",Xo,Xo),window.removeEventListener("test",Xo,Xo)}catch{Ws=!1}var Xo,ja=null,Fu=null,Mr=null;function Pd(){if(Mr)return Mr;var e,t=Fu,a=t.length,o,i="value"in ja?ja.value:ja.textContent,l=i.length;for(e=0;e<a&&t[e]===i[e];e++);var r=a-e;for(o=1;o<=r&&t[a-o]===i[l-o];o++);return Mr=i.slice(e,1<o?1-o:void 0)}function Er(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function fr(){return!0}function pp(){return!1}function Tt(e){function t(a,o,i,l,r){this._reactName=a,this._targetInst=i,this.type=o,this.nativeEvent=l,this.target=r,this.currentTarget=null;for(var n in e)e.hasOwnProperty(n)&&(a=e[n],this[n]=a?a(l):l[n]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?fr:pp,this.isPropagationStopped=pp,this}return _e(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=fr)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=fr)},persist:function(){},isPersistent:fr}),t}var Oo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},hn=Tt(Oo),Ol=_e({},Oo,{view:0,detail:0}),H1=Tt(Ol),cs,fs,Hi,vn=_e({},Ol,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Qu,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Hi&&(Hi&&e.type==="mousemove"?(cs=e.screenX-Hi.screenX,fs=e.screenY-Hi.screenY):fs=cs=0,Hi=e),cs)},movementY:function(e){return"movementY"in e?e.movementY:fs}}),dp=Tt(vn),X1=_e({},vn,{dataTransfer:0}),L1=Tt(X1),j1=_e({},Ol,{relatedTarget:0}),ms=Tt(j1),K1=_e({},Oo,{animationName:0,elapsedTime:0,pseudoElement:0}),I1=Tt(K1),Z1=_e({},Oo,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),W1=Tt(Z1),J1=_e({},Oo,{data:0}),gp=Tt(J1),P1={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},$1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},e2={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function t2(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=e2[e])?!!t[e]:!1}function Qu(){return t2}var a2=_e({},Ol,{key:function(e){if(e.key){var t=P1[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Er(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?$1[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Qu,charCode:function(e){return e.type==="keypress"?Er(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Er(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),o2=Tt(a2),i2=_e({},vn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),hp=Tt(i2),l2=_e({},Ol,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Qu}),r2=Tt(l2),n2=_e({},Oo,{propertyName:0,elapsedTime:0,pseudoElement:0}),s2=Tt(n2),u2=_e({},vn,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),c2=Tt(u2),f2=_e({},Oo,{newState:0,oldState:0}),m2=Tt(f2),p2=[9,13,27,32],qu=Ra&&"CompositionEvent"in window,el=null;Ra&&"documentMode"in document&&(el=document.documentMode);var d2=Ra&&"TextEvent"in window&&!el,$d=Ra&&(!qu||el&&8<el&&11>=el),vp=" ",_p=!1;function e0(e,t){switch(e){case"keyup":return p2.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function t0(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var $o=!1;function g2(e,t){switch(e){case"compositionend":return t0(t);case"keypress":return t.which!==32?null:(_p=!0,vp);case"textInput":return e=t.data,e===vp&&_p?null:e;default:return null}}function h2(e,t){if($o)return e==="compositionend"||!qu&&e0(e,t)?(e=Pd(),Mr=Fu=ja=null,$o=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return $d&&t.locale!=="ko"?null:t.data;default:return null}}var v2={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function yp(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!v2[e.type]:t==="textarea"}function a0(e,t,a,o){Po?ui?ui.push(o):ui=[o]:Po=o,t=sn(t,"onChange"),0<t.length&&(a=new hn("onChange","change",null,a,o),e.push({event:a,listeners:t}))}var tl=null,gl=null;function _2(e){Jg(e,0)}function _n(e){var t=Ji(e);if(jd(t))return e}function xp(e,t){if(e==="change")return t}var o0=!1;Ra&&(Ra?(pr="oninput"in document,pr||(ps=document.createElement("div"),ps.setAttribute("oninput","return;"),pr=typeof ps.oninput=="function"),mr=pr):mr=!1,o0=mr&&(!document.documentMode||9<document.documentMode));var mr,pr,ps;function Sp(){tl&&(tl.detachEvent("onpropertychange",i0),gl=tl=null)}function i0(e){if(e.propertyName==="value"&&_n(gl)){var t=[];a0(t,gl,e,Nu(e)),Jd(_2,t)}}function y2(e,t,a){e==="focusin"?(Sp(),tl=t,gl=a,tl.attachEvent("onpropertychange",i0)):e==="focusout"&&Sp()}function x2(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return _n(gl)}function S2(e,t){if(e==="click")return _n(t)}function b2(e,t){if(e==="input"||e==="change")return _n(t)}function C2(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Ht=typeof Object.is=="function"?Object.is:C2;function hl(e,t){if(Ht(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),o=Object.keys(t);if(a.length!==o.length)return!1;for(o=0;o<a.length;o++){var i=a[o];if(!Xs.call(t,i)||!Ht(e[i],t[i]))return!1}return!0}function bp(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Cp(e,t){var a=bp(e);e=0;for(var o;a;){if(a.nodeType===3){if(o=e+a.textContent.length,e<=t&&o>=t)return{node:a,offset:t-e};e=o}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=bp(a)}}function l0(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?l0(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function r0(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Hr(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=Hr(e.document)}return t}function Hu(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var A2=Ra&&"documentMode"in document&&11>=document.documentMode,ei=null,Js=null,al=null,Ps=!1;function Ap(e,t,a){var o=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Ps||ei==null||ei!==Hr(o)||(o=ei,"selectionStart"in o&&Hu(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),al&&hl(al,o)||(al=o,o=sn(Js,"onSelect"),0<o.length&&(t=new hn("onSelect","select",null,t,a),e.push({event:t,listeners:o}),t.target=ei)))}function ho(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var ti={animationend:ho("Animation","AnimationEnd"),animationiteration:ho("Animation","AnimationIteration"),animationstart:ho("Animation","AnimationStart"),transitionrun:ho("Transition","TransitionRun"),transitionstart:ho("Transition","TransitionStart"),transitioncancel:ho("Transition","TransitionCancel"),transitionend:ho("Transition","TransitionEnd")},ds={},n0={};Ra&&(n0=document.createElement("div").style,"AnimationEvent"in window||(delete ti.animationend.animation,delete ti.animationiteration.animation,delete ti.animationstart.animation),"TransitionEvent"in window||delete ti.transitionend.transition);function Do(e){if(ds[e])return ds[e];if(!ti[e])return e;var t=ti[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in n0)return ds[e]=t[a];return e}var s0=Do("animationend"),u0=Do("animationiteration"),c0=Do("animationstart"),B2=Do("transitionrun"),M2=Do("transitionstart"),E2=Do("transitioncancel"),f0=Do("transitionend"),m0=new Map,$s="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");$s.push("scrollEnd");function la(e,t){m0.set(e,t),zo(t,[e])}var Xr=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},jt=[],ai=0,Xu=0;function yn(){for(var e=ai,t=Xu=ai=0;t<e;){var a=jt[t];jt[t++]=null;var o=jt[t];jt[t++]=null;var i=jt[t];jt[t++]=null;var l=jt[t];if(jt[t++]=null,o!==null&&i!==null){var r=o.pending;r===null?i.next=i:(i.next=r.next,r.next=i),o.pending=i}l!==0&&p0(a,i,l)}}function xn(e,t,a,o){jt[ai++]=e,jt[ai++]=t,jt[ai++]=a,jt[ai++]=o,Xu|=o,e.lanes|=o,e=e.alternate,e!==null&&(e.lanes|=o)}function Lu(e,t,a,o){return xn(e,t,a,o),Lr(e)}function To(e,t){return xn(e,null,null,t),Lr(e)}function p0(e,t,a){e.lanes|=a;var o=e.alternate;o!==null&&(o.lanes|=a);for(var i=!1,l=e.return;l!==null;)l.childLanes|=a,o=l.alternate,o!==null&&(o.childLanes|=a),l.tag===22&&(e=l.stateNode,e===null||e._visibility&1||(i=!0)),e=l,l=l.return;return e.tag===3?(l=e.stateNode,i&&t!==null&&(i=31-Qt(a),e=l.hiddenUpdates,o=e[i],o===null?e[i]=[t]:o.push(t),t.lane=a|536870912),l):null}function Lr(e){if(50<fl)throw fl=0,xu=null,Error(A(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var oi={};function U2(e,t,a,o){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function kt(e,t,a,o){return new U2(e,t,a,o)}function ju(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ea(e,t){var a=e.alternate;return a===null?(a=kt(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function d0(e,t){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Ur(e,t,a,o,i,l){var r=0;if(o=e,typeof e=="function")ju(e)&&(r=1);else if(typeof e=="string")r=z_(e,a,ma.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case Fs:return e=kt(31,a,t,i),e.elementType=Fs,e.lanes=l,e;case Zo:return bo(a.children,i,l,t);case Dd:r=8,i|=24;break;case ks:return e=kt(12,a,t,i|2),e.elementType=ks,e.lanes=l,e;case Gs:return e=kt(13,a,t,i),e.elementType=Gs,e.lanes=l,e;case Ns:return e=kt(19,a,t,i),e.elementType=Ns,e.lanes=l,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Aa:r=10;break e;case Td:r=9;break e;case Ou:r=11;break e;case Du:r=14;break e;case Na:r=16,o=null;break e}r=29,a=Error(A(130,e===null?"null":typeof e,"")),o=null}return t=kt(r,a,t,i),t.elementType=e,t.type=o,t.lanes=l,t}function bo(e,t,a,o){return e=kt(7,e,o,t),e.lanes=a,e}function gs(e,t,a){return e=kt(6,e,null,t),e.lanes=a,e}function g0(e){var t=kt(18,null,null,0);return t.stateNode=e,t}function hs(e,t,a){return t=kt(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Bp=new WeakMap;function Jt(e,t){if(typeof e=="object"&&e!==null){var a=Bp.get(e);return a!==void 0?a:(t={value:e,source:t,stack:rp(t)},Bp.set(e,t),t)}return{value:e,source:t,stack:rp(t)}}var ii=[],li=0,jr=null,vl=0,It=[],Zt=0,lo=null,ua=1,ca="";function ba(e,t){ii[li++]=vl,ii[li++]=jr,jr=e,vl=t}function h0(e,t,a){It[Zt++]=ua,It[Zt++]=ca,It[Zt++]=lo,lo=e;var o=ua;e=ca;var i=32-Qt(o)-1;o&=~(1<<i),a+=1;var l=32-Qt(t)+i;if(30<l){var r=i-i%5;l=(o&(1<<r)-1).toString(32),o>>=r,i-=r,ua=1<<32-Qt(t)+i|a<<i|o,ca=l+e}else ua=1<<l|a<<i|o,ca=e}function Ku(e){e.return!==null&&(ba(e,1),h0(e,1,0))}function Iu(e){for(;e===jr;)jr=ii[--li],ii[li]=null,vl=ii[--li],ii[li]=null;for(;e===lo;)lo=It[--Zt],It[Zt]=null,ca=It[--Zt],It[Zt]=null,ua=It[--Zt],It[Zt]=null}function v0(e,t){It[Zt++]=ua,It[Zt++]=ca,It[Zt++]=lo,ua=t.id,ca=t.overflow,lo=e}var ft=null,ve=null,I=!1,Ja=null,Pt=!1,eu=Error(A(519));function ro(e){var t=Error(A(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw _l(Jt(t,e)),eu}function Mp(e){var t=e.stateNode,a=e.type,o=e.memoizedProps;switch(t[ct]=e,t[Dt]=o,a){case"dialog":X("cancel",t),X("close",t);break;case"iframe":case"object":case"embed":X("load",t);break;case"video":case"audio":for(a=0;a<bl.length;a++)X(bl[a],t);break;case"source":X("error",t);break;case"img":case"image":case"link":X("error",t),X("load",t);break;case"details":X("toggle",t);break;case"input":X("invalid",t),Kd(t,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":X("invalid",t);break;case"textarea":X("invalid",t),Zd(t,o.value,o.defaultValue,o.children)}a=o.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||o.suppressHydrationWarning===!0||$g(t.textContent,a)?(o.popover!=null&&(X("beforetoggle",t),X("toggle",t)),o.onScroll!=null&&X("scroll",t),o.onScrollEnd!=null&&X("scrollend",t),o.onClick!=null&&(t.onclick=Ba),t=!0):t=!1,t||ro(e,!0)}function Ep(e){for(ft=e.return;ft;)switch(ft.tag){case 5:case 31:case 13:Pt=!1;return;case 27:case 3:Pt=!0;return;default:ft=ft.return}}function Lo(e){if(e!==ft)return!1;if(!I)return Ep(e),I=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Bu(e.type,e.memoizedProps)),a=!a),a&&ve&&ro(e),Ep(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(A(317));ve=gd(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(A(317));ve=gd(e)}else t===27?(t=ve,co(e.type)?(e=wu,wu=null,ve=e):ve=t):ve=ft?ea(e.stateNode.nextSibling):null;return!0}function Mo(){ve=ft=null,I=!1}function vs(){var e=Ja;return e!==null&&(zt===null?zt=e:zt.push.apply(zt,e),Ja=null),e}function _l(e){Ja===null?Ja=[e]:Ja.push(e)}var tu=pa(null),Vo=null,Ma=null;function Qa(e,t,a){me(tu,t._currentValue),t._currentValue=a}function Ua(e){e._currentValue=tu.current,at(tu)}function au(e,t,a){for(;e!==null;){var o=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,o!==null&&(o.childLanes|=t)):o!==null&&(o.childLanes&t)!==t&&(o.childLanes|=t),e===a)break;e=e.return}}function ou(e,t,a,o){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var l=i.dependencies;if(l!==null){var r=i.child;l=l.firstContext;e:for(;l!==null;){var n=l;l=i;for(var s=0;s<t.length;s++)if(n.context===t[s]){l.lanes|=a,n=l.alternate,n!==null&&(n.lanes|=a),au(l.return,a,e),o||(r=null);break e}l=n.next}}else if(i.tag===18){if(r=i.return,r===null)throw Error(A(341));r.lanes|=a,l=r.alternate,l!==null&&(l.lanes|=a),au(r,a,e),r=null}else r=i.child;if(r!==null)r.return=i;else for(r=i;r!==null;){if(r===e){r=null;break}if(i=r.sibling,i!==null){i.return=r.return,r=i;break}r=r.return}i=r}}function Ei(e,t,a,o){e=null;for(var i=t,l=!1;i!==null;){if(!l){if((i.flags&524288)!==0)l=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var r=i.alternate;if(r===null)throw Error(A(387));if(r=r.memoizedProps,r!==null){var n=i.type;Ht(i.pendingProps.value,r.value)||(e!==null?e.push(n):e=[n])}}else if(i===Nr.current){if(r=i.alternate,r===null)throw Error(A(387));r.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e!==null?e.push(Al):e=[Al])}i=i.return}e!==null&&ou(t,e,a,o),t.flags|=262144}function Kr(e){for(e=e.firstContext;e!==null;){if(!Ht(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Eo(e){Vo=e,Ma=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function mt(e){return _0(Vo,e)}function dr(e,t){return Vo===null&&Eo(e),_0(e,t)}function _0(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},Ma===null){if(e===null)throw Error(A(308));Ma=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Ma=Ma.next=t;return a}var w2=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,o){e.push(o)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},R2=Ze.unstable_scheduleCallback,z2=Ze.unstable_NormalPriority,qe={$$typeof:Aa,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Zu(){return{controller:new w2,data:new Map,refCount:0}}function Dl(e){e.refCount--,e.refCount===0&&R2(z2,function(){e.controller.abort()})}var ol=null,iu=0,vi=0,ci=null;function O2(e,t){if(ol===null){var a=ol=[];iu=0,vi=xc(),ci={status:"pending",value:void 0,then:function(o){a.push(o)}}}return iu++,t.then(Up,Up),t}function Up(){if(--iu===0&&ol!==null){ci!==null&&(ci.status="fulfilled");var e=ol;ol=null,vi=0,ci=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function D2(e,t){var a=[],o={status:"pending",value:null,reason:null,then:function(i){a.push(i)}};return e.then(function(){o.status="fulfilled",o.value=t;for(var i=0;i<a.length;i++)(0,a[i])(t)},function(i){for(o.status="rejected",o.reason=i,i=0;i<a.length;i++)(0,a[i])(void 0)}),o}var wp=G.S;G.S=function(e,t){Og=Nt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&O2(e,t),wp!==null&&wp(e,t)};var Co=pa(null);function Wu(){var e=Co.current;return e!==null?e:se.pooledCache}function wr(e,t){t===null?me(Co,Co.current):me(Co,t.pool)}function y0(){var e=Wu();return e===null?null:{parent:qe._currentValue,pool:e}}var Ui=Error(A(460)),Ju=Error(A(474)),Sn=Error(A(542)),Ir={then:function(){}};function Rp(e){return e=e.status,e==="fulfilled"||e==="rejected"}function x0(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(Ba,Ba),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Op(e),e;default:if(typeof t.status=="string")t.then(Ba,Ba);else{if(e=se,e!==null&&100<e.shellSuspendCounter)throw Error(A(482));e=t,e.status="pending",e.then(function(o){if(t.status==="pending"){var i=t;i.status="fulfilled",i.value=o}},function(o){if(t.status==="pending"){var i=t;i.status="rejected",i.reason=o}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Op(e),e}throw Ao=t,Ui}}function yo(e){try{var t=e._init;return t(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Ao=a,Ui):a}}var Ao=null;function zp(){if(Ao===null)throw Error(A(459));var e=Ao;return Ao=null,e}function Op(e){if(e===Ui||e===Sn)throw Error(A(483))}var fi=null,yl=0;function gr(e){var t=yl;return yl+=1,fi===null&&(fi=[]),x0(fi,e,t)}function Xi(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function hr(e,t){throw t.$$typeof===y1?Error(A(525)):(e=Object.prototype.toString.call(t),Error(A(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function S0(e){function t(u,f){if(e){var d=u.deletions;d===null?(u.deletions=[f],u.flags|=16):d.push(f)}}function a(u,f){if(!e)return null;for(;f!==null;)t(u,f),f=f.sibling;return null}function o(u){for(var f=new Map;u!==null;)u.key!==null?f.set(u.key,u):f.set(u.index,u),u=u.sibling;return f}function i(u,f){return u=Ea(u,f),u.index=0,u.sibling=null,u}function l(u,f,d){return u.index=d,e?(d=u.alternate,d!==null?(d=d.index,d<f?(u.flags|=67108866,f):d):(u.flags|=67108866,f)):(u.flags|=1048576,f)}function r(u){return e&&u.alternate===null&&(u.flags|=67108866),u}function n(u,f,d,_){return f===null||f.tag!==6?(f=gs(d,u.mode,_),f.return=u,f):(f=i(f,d),f.return=u,f)}function s(u,f,d,_){var C=d.type;return C===Zo?g(u,f,d.props.children,_,d.key):f!==null&&(f.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===Na&&yo(C)===f.type)?(f=i(f,d.props),Xi(f,d),f.return=u,f):(f=Ur(d.type,d.key,d.props,null,u.mode,_),Xi(f,d),f.return=u,f)}function c(u,f,d,_){return f===null||f.tag!==4||f.stateNode.containerInfo!==d.containerInfo||f.stateNode.implementation!==d.implementation?(f=hs(d,u.mode,_),f.return=u,f):(f=i(f,d.children||[]),f.return=u,f)}function g(u,f,d,_,C){return f===null||f.tag!==7?(f=bo(d,u.mode,_,C),f.return=u,f):(f=i(f,d),f.return=u,f)}function p(u,f,d){if(typeof f=="string"&&f!==""||typeof f=="number"||typeof f=="bigint")return f=gs(""+f,u.mode,d),f.return=u,f;if(typeof f=="object"&&f!==null){switch(f.$$typeof){case rr:return d=Ur(f.type,f.key,f.props,null,u.mode,d),Xi(d,f),d.return=u,d;case Zi:return f=hs(f,u.mode,d),f.return=u,f;case Na:return f=yo(f),p(u,f,d)}if(Wi(f)||qi(f))return f=bo(f,u.mode,d,null),f.return=u,f;if(typeof f.then=="function")return p(u,gr(f),d);if(f.$$typeof===Aa)return p(u,dr(u,f),d);hr(u,f)}return null}function m(u,f,d,_){var C=f!==null?f.key:null;if(typeof d=="string"&&d!==""||typeof d=="number"||typeof d=="bigint")return C!==null?null:n(u,f,""+d,_);if(typeof d=="object"&&d!==null){switch(d.$$typeof){case rr:return d.key===C?s(u,f,d,_):null;case Zi:return d.key===C?c(u,f,d,_):null;case Na:return d=yo(d),m(u,f,d,_)}if(Wi(d)||qi(d))return C!==null?null:g(u,f,d,_,null);if(typeof d.then=="function")return m(u,f,gr(d),_);if(d.$$typeof===Aa)return m(u,f,dr(u,d),_);hr(u,d)}return null}function h(u,f,d,_,C){if(typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint")return u=u.get(d)||null,n(f,u,""+_,C);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case rr:return u=u.get(_.key===null?d:_.key)||null,s(f,u,_,C);case Zi:return u=u.get(_.key===null?d:_.key)||null,c(f,u,_,C);case Na:return _=yo(_),h(u,f,d,_,C)}if(Wi(_)||qi(_))return u=u.get(d)||null,g(f,u,_,C,null);if(typeof _.then=="function")return h(u,f,d,gr(_),C);if(_.$$typeof===Aa)return h(u,f,d,dr(f,_),C);hr(f,_)}return null}function x(u,f,d,_){for(var C=null,B=null,S=f,b=f=0,U=null;S!==null&&b<d.length;b++){S.index>b?(U=S,S=null):U=S.sibling;var w=m(u,S,d[b],_);if(w===null){S===null&&(S=U);break}e&&S&&w.alternate===null&&t(u,S),f=l(w,f,b),B===null?C=w:B.sibling=w,B=w,S=U}if(b===d.length)return a(u,S),I&&ba(u,b),C;if(S===null){for(;b<d.length;b++)S=p(u,d[b],_),S!==null&&(f=l(S,f,b),B===null?C=S:B.sibling=S,B=S);return I&&ba(u,b),C}for(S=o(S);b<d.length;b++)U=h(S,u,b,d[b],_),U!==null&&(e&&U.alternate!==null&&S.delete(U.key===null?b:U.key),f=l(U,f,b),B===null?C=U:B.sibling=U,B=U);return e&&S.forEach(function(k){return t(u,k)}),I&&ba(u,b),C}function y(u,f,d,_){if(d==null)throw Error(A(151));for(var C=null,B=null,S=f,b=f=0,U=null,w=d.next();S!==null&&!w.done;b++,w=d.next()){S.index>b?(U=S,S=null):U=S.sibling;var k=m(u,S,w.value,_);if(k===null){S===null&&(S=U);break}e&&S&&k.alternate===null&&t(u,S),f=l(k,f,b),B===null?C=k:B.sibling=k,B=k,S=U}if(w.done)return a(u,S),I&&ba(u,b),C;if(S===null){for(;!w.done;b++,w=d.next())w=p(u,w.value,_),w!==null&&(f=l(w,f,b),B===null?C=w:B.sibling=w,B=w);return I&&ba(u,b),C}for(S=o(S);!w.done;b++,w=d.next())w=h(S,u,b,w.value,_),w!==null&&(e&&w.alternate!==null&&S.delete(w.key===null?b:w.key),f=l(w,f,b),B===null?C=w:B.sibling=w,B=w);return e&&S.forEach(function(q){return t(u,q)}),I&&ba(u,b),C}function v(u,f,d,_){if(typeof d=="object"&&d!==null&&d.type===Zo&&d.key===null&&(d=d.props.children),typeof d=="object"&&d!==null){switch(d.$$typeof){case rr:e:{for(var C=d.key;f!==null;){if(f.key===C){if(C=d.type,C===Zo){if(f.tag===7){a(u,f.sibling),_=i(f,d.props.children),_.return=u,u=_;break e}}else if(f.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===Na&&yo(C)===f.type){a(u,f.sibling),_=i(f,d.props),Xi(_,d),_.return=u,u=_;break e}a(u,f);break}else t(u,f);f=f.sibling}d.type===Zo?(_=bo(d.props.children,u.mode,_,d.key),_.return=u,u=_):(_=Ur(d.type,d.key,d.props,null,u.mode,_),Xi(_,d),_.return=u,u=_)}return r(u);case Zi:e:{for(C=d.key;f!==null;){if(f.key===C)if(f.tag===4&&f.stateNode.containerInfo===d.containerInfo&&f.stateNode.implementation===d.implementation){a(u,f.sibling),_=i(f,d.children||[]),_.return=u,u=_;break e}else{a(u,f);break}else t(u,f);f=f.sibling}_=hs(d,u.mode,_),_.return=u,u=_}return r(u);case Na:return d=yo(d),v(u,f,d,_)}if(Wi(d))return x(u,f,d,_);if(qi(d)){if(C=qi(d),typeof C!="function")throw Error(A(150));return d=C.call(d),y(u,f,d,_)}if(typeof d.then=="function")return v(u,f,gr(d),_);if(d.$$typeof===Aa)return v(u,f,dr(u,d),_);hr(u,d)}return typeof d=="string"&&d!==""||typeof d=="number"||typeof d=="bigint"?(d=""+d,f!==null&&f.tag===6?(a(u,f.sibling),_=i(f,d),_.return=u,u=_):(a(u,f),_=gs(d,u.mode,_),_.return=u,u=_),r(u)):a(u,f)}return function(u,f,d,_){try{yl=0;var C=v(u,f,d,_);return fi=null,C}catch(S){if(S===Ui||S===Sn)throw S;var B=kt(29,S,null,u.mode);return B.lanes=_,B.return=u,B}finally{}}}var Uo=S0(!0),b0=S0(!1),Fa=!1;function Pu(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function lu(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Pa(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function $a(e,t,a){var o=e.updateQueue;if(o===null)return null;if(o=o.shared,(te&2)!==0){var i=o.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),o.pending=t,t=Lr(e),p0(e,null,a),t}return xn(e,o,t,a),Lr(e)}function il(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var o=t.lanes;o&=e.pendingLanes,a|=o,t.lanes=a,Fd(e,a)}}function _s(e,t){var a=e.updateQueue,o=e.alternate;if(o!==null&&(o=o.updateQueue,a===o)){var i=null,l=null;if(a=a.firstBaseUpdate,a!==null){do{var r={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};l===null?i=l=r:l=l.next=r,a=a.next}while(a!==null);l===null?i=l=t:l=l.next=t}else i=l=t;a={baseState:o.baseState,firstBaseUpdate:i,lastBaseUpdate:l,shared:o.shared,callbacks:o.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var ru=!1;function ll(){if(ru){var e=ci;if(e!==null)throw e}}function rl(e,t,a,o){ru=!1;var i=e.updateQueue;Fa=!1;var l=i.firstBaseUpdate,r=i.lastBaseUpdate,n=i.shared.pending;if(n!==null){i.shared.pending=null;var s=n,c=s.next;s.next=null,r===null?l=c:r.next=c,r=s;var g=e.alternate;g!==null&&(g=g.updateQueue,n=g.lastBaseUpdate,n!==r&&(n===null?g.firstBaseUpdate=c:n.next=c,g.lastBaseUpdate=s))}if(l!==null){var p=i.baseState;r=0,g=c=s=null,n=l;do{var m=n.lane&-536870913,h=m!==n.lane;if(h?(K&m)===m:(o&m)===m){m!==0&&m===vi&&(ru=!0),g!==null&&(g=g.next={lane:0,tag:n.tag,payload:n.payload,callback:null,next:null});e:{var x=e,y=n;m=t;var v=a;switch(y.tag){case 1:if(x=y.payload,typeof x=="function"){p=x.call(v,p,m);break e}p=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=y.payload,m=typeof x=="function"?x.call(v,p,m):x,m==null)break e;p=_e({},p,m);break e;case 2:Fa=!0}}m=n.callback,m!==null&&(e.flags|=64,h&&(e.flags|=8192),h=i.callbacks,h===null?i.callbacks=[m]:h.push(m))}else h={lane:m,tag:n.tag,payload:n.payload,callback:n.callback,next:null},g===null?(c=g=h,s=p):g=g.next=h,r|=m;if(n=n.next,n===null){if(n=i.shared.pending,n===null)break;h=n,n=h.next,h.next=null,i.lastBaseUpdate=h,i.shared.pending=null}}while(!0);g===null&&(s=p),i.baseState=s,i.firstBaseUpdate=c,i.lastBaseUpdate=g,l===null&&(i.shared.lanes=0),so|=r,e.lanes=r,e.memoizedState=p}}function C0(e,t){if(typeof e!="function")throw Error(A(191,e));e.call(t)}function A0(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)C0(a[e],t)}var _i=pa(null),Zr=pa(0);function Dp(e,t){e=Ta,me(Zr,e),me(_i,t),Ta=e|t.baseLanes}function nu(){me(Zr,Ta),me(_i,_i.current)}function $u(){Ta=Zr.current,at(_i),at(Zr)}var Xt=pa(null),$t=null;function qa(e){var t=e.alternate;me(Te,Te.current&1),me(Xt,e),$t===null&&(t===null||_i.current!==null||t.memoizedState!==null)&&($t=e)}function su(e){me(Te,Te.current),me(Xt,e),$t===null&&($t=e)}function B0(e){e.tag===22?(me(Te,Te.current),me(Xt,e),$t===null&&($t=e)):Ha(e)}function Ha(){me(Te,Te.current),me(Xt,Xt.current)}function Yt(e){at(Xt),$t===e&&($t=null),at(Te)}var Te=pa(0);function Wr(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Eu(a)||Uu(a)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var za=0,Q=null,ne=null,Fe=null,Jr=!1,mi=!1,wo=!1,Pr=0,xl=0,pi=null,T2=0;function Ue(){throw Error(A(321))}function ec(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!Ht(e[a],t[a]))return!1;return!0}function tc(e,t,a,o,i,l){return za=l,Q=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,G.H=e===null||e.memoizedState===null?ag:mc,wo=!1,l=a(o,i),wo=!1,mi&&(l=E0(t,a,o,i)),M0(e),l}function M0(e){G.H=Sl;var t=ne!==null&&ne.next!==null;if(za=0,Fe=ne=Q=null,Jr=!1,xl=0,pi=null,t)throw Error(A(300));e===null||He||(e=e.dependencies,e!==null&&Kr(e)&&(He=!0))}function E0(e,t,a,o){Q=e;var i=0;do{if(mi&&(pi=null),xl=0,mi=!1,25<=i)throw Error(A(301));if(i+=1,Fe=ne=null,e.updateQueue!=null){var l=e.updateQueue;l.lastEffect=null,l.events=null,l.stores=null,l.memoCache!=null&&(l.memoCache.index=0)}G.H=og,l=t(a,o)}while(mi);return l}function V2(){var e=G.H,t=e.useState()[0];return t=typeof t.then=="function"?Tl(t):t,e=e.useState()[0],(ne!==null?ne.memoizedState:null)!==e&&(Q.flags|=1024),t}function ac(){var e=Pr!==0;return Pr=0,e}function oc(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function ic(e){if(Jr){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Jr=!1}za=0,Fe=ne=Q=null,mi=!1,xl=Pr=0,pi=null}function Ct(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Fe===null?Q.memoizedState=Fe=e:Fe=Fe.next=e,Fe}function Ve(){if(ne===null){var e=Q.alternate;e=e!==null?e.memoizedState:null}else e=ne.next;var t=Fe===null?Q.memoizedState:Fe.next;if(t!==null)Fe=t,ne=e;else{if(e===null)throw Q.alternate===null?Error(A(467)):Error(A(310));ne=e,e={memoizedState:ne.memoizedState,baseState:ne.baseState,baseQueue:ne.baseQueue,queue:ne.queue,next:null},Fe===null?Q.memoizedState=Fe=e:Fe=Fe.next=e}return Fe}function bn(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Tl(e){var t=xl;return xl+=1,pi===null&&(pi=[]),e=x0(pi,e,t),t=Q,(Fe===null?t.memoizedState:Fe.next)===null&&(t=t.alternate,G.H=t===null||t.memoizedState===null?ag:mc),e}function Cn(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Tl(e);if(e.$$typeof===Aa)return mt(e)}throw Error(A(438,String(e)))}function lc(e){var t=null,a=Q.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var o=Q.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(t={data:o.data.map(function(i){return i.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=bn(),Q.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),o=0;o<e;o++)a[o]=x1;return t.index++,a}function Oa(e,t){return typeof t=="function"?t(e):t}function Rr(e){var t=Ve();return rc(t,ne,e)}function rc(e,t,a){var o=e.queue;if(o===null)throw Error(A(311));o.lastRenderedReducer=a;var i=e.baseQueue,l=o.pending;if(l!==null){if(i!==null){var r=i.next;i.next=l.next,l.next=r}t.baseQueue=i=l,o.pending=null}if(l=e.baseState,i===null)e.memoizedState=l;else{t=i.next;var n=r=null,s=null,c=t,g=!1;do{var p=c.lane&-536870913;if(p!==c.lane?(K&p)===p:(za&p)===p){var m=c.revertLane;if(m===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),p===vi&&(g=!0);else if((za&m)===m){c=c.next,m===vi&&(g=!0);continue}else p={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},s===null?(n=s=p,r=l):s=s.next=p,Q.lanes|=m,so|=m;p=c.action,wo&&a(l,p),l=c.hasEagerState?c.eagerState:a(l,p)}else m={lane:p,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},s===null?(n=s=m,r=l):s=s.next=m,Q.lanes|=p,so|=p;c=c.next}while(c!==null&&c!==t);if(s===null?r=l:s.next=n,!Ht(l,e.memoizedState)&&(He=!0,g&&(a=ci,a!==null)))throw a;e.memoizedState=l,e.baseState=r,e.baseQueue=s,o.lastRenderedState=l}return i===null&&(o.lanes=0),[e.memoizedState,o.dispatch]}function ys(e){var t=Ve(),a=t.queue;if(a===null)throw Error(A(311));a.lastRenderedReducer=e;var o=a.dispatch,i=a.pending,l=t.memoizedState;if(i!==null){a.pending=null;var r=i=i.next;do l=e(l,r.action),r=r.next;while(r!==i);Ht(l,t.memoizedState)||(He=!0),t.memoizedState=l,t.baseQueue===null&&(t.baseState=l),a.lastRenderedState=l}return[l,o]}function U0(e,t,a){var o=Q,i=Ve(),l=I;if(l){if(a===void 0)throw Error(A(407));a=a()}else a=t();var r=!Ht((ne||i).memoizedState,a);if(r&&(i.memoizedState=a,He=!0),i=i.queue,nc(z0.bind(null,o,i,e),[e]),i.getSnapshot!==t||r||Fe!==null&&Fe.memoizedState.tag&1){if(o.flags|=2048,yi(9,{destroy:void 0},R0.bind(null,o,i,a,t),null),se===null)throw Error(A(349));l||(za&127)!==0||w0(o,t,a)}return a}function w0(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=Q.updateQueue,t===null?(t=bn(),Q.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function R0(e,t,a,o){t.value=a,t.getSnapshot=o,O0(t)&&D0(e)}function z0(e,t,a){return a(function(){O0(t)&&D0(e)})}function O0(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!Ht(e,a)}catch{return!0}}function D0(e){var t=To(e,2);t!==null&&Ot(t,e,2)}function uu(e){var t=Ct();if(typeof e=="function"){var a=e;if(e=a(),wo){La(!0);try{a()}finally{La(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Oa,lastRenderedState:e},t}function T0(e,t,a,o){return e.baseState=a,rc(e,ne,typeof o=="function"?o:Oa)}function Y2(e,t,a,o,i){if(Bn(e))throw Error(A(485));if(e=t.action,e!==null){var l={payload:i,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){l.listeners.push(r)}};G.T!==null?a(!0):l.isTransition=!1,o(l),a=t.pending,a===null?(l.next=t.pending=l,V0(t,l)):(l.next=a.next,t.pending=a.next=l)}}function V0(e,t){var a=t.action,o=t.payload,i=e.state;if(t.isTransition){var l=G.T,r={};G.T=r;try{var n=a(i,o),s=G.S;s!==null&&s(r,n),Tp(e,t,n)}catch(c){cu(e,t,c)}finally{l!==null&&r.types!==null&&(l.types=r.types),G.T=l}}else try{l=a(i,o),Tp(e,t,l)}catch(c){cu(e,t,c)}}function Tp(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(o){Vp(e,t,o)},function(o){return cu(e,t,o)}):Vp(e,t,a)}function Vp(e,t,a){t.status="fulfilled",t.value=a,Y0(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,V0(e,a)))}function cu(e,t,a){var o=e.pending;if(e.pending=null,o!==null){o=o.next;do t.status="rejected",t.reason=a,Y0(t),t=t.next;while(t!==o)}e.action=null}function Y0(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function k0(e,t){return t}function Yp(e,t){if(I){var a=se.formState;if(a!==null){e:{var o=Q;if(I){if(ve){t:{for(var i=ve,l=Pt;i.nodeType!==8;){if(!l){i=null;break t}if(i=ea(i.nextSibling),i===null){i=null;break t}}l=i.data,i=l==="F!"||l==="F"?i:null}if(i){ve=ea(i.nextSibling),o=i.data==="F!";break e}}ro(o)}o=!1}o&&(t=a[0])}}return a=Ct(),a.memoizedState=a.baseState=t,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:k0,lastRenderedState:t},a.queue=o,a=$0.bind(null,Q,o),o.dispatch=a,o=uu(!1),l=fc.bind(null,Q,!1,o.queue),o=Ct(),i={state:t,dispatch:null,action:e,pending:null},o.queue=i,a=Y2.bind(null,Q,i,l,a),i.dispatch=a,o.memoizedState=e,[t,a,!1]}function kp(e){var t=Ve();return G0(t,ne,e)}function G0(e,t,a){if(t=rc(e,t,k0)[0],e=Rr(Oa)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var o=Tl(t)}catch(r){throw r===Ui?Sn:r}else o=t;t=Ve();var i=t.queue,l=i.dispatch;return a!==t.memoizedState&&(Q.flags|=2048,yi(9,{destroy:void 0},k2.bind(null,i,a),null)),[o,l,e]}function k2(e,t){e.action=t}function Gp(e){var t=Ve(),a=ne;if(a!==null)return G0(t,a,e);Ve(),t=t.memoizedState,a=Ve();var o=a.queue.dispatch;return a.memoizedState=e,[t,o,!1]}function yi(e,t,a,o){return e={tag:e,create:a,deps:o,inst:t,next:null},t=Q.updateQueue,t===null&&(t=bn(),Q.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(o=a.next,a.next=e,e.next=o,t.lastEffect=e),e}function N0(){return Ve().memoizedState}function zr(e,t,a,o){var i=Ct();Q.flags|=e,i.memoizedState=yi(1|t,{destroy:void 0},a,o===void 0?null:o)}function An(e,t,a,o){var i=Ve();o=o===void 0?null:o;var l=i.memoizedState.inst;ne!==null&&o!==null&&ec(o,ne.memoizedState.deps)?i.memoizedState=yi(t,l,a,o):(Q.flags|=e,i.memoizedState=yi(1|t,l,a,o))}function Np(e,t){zr(8390656,8,e,t)}function nc(e,t){An(2048,8,e,t)}function G2(e){Q.flags|=4;var t=Q.updateQueue;if(t===null)t=bn(),Q.updateQueue=t,t.events=[e];else{var a=t.events;a===null?t.events=[e]:a.push(e)}}function F0(e){var t=Ve().memoizedState;return G2({ref:t,nextImpl:e}),function(){if((te&2)!==0)throw Error(A(440));return t.impl.apply(void 0,arguments)}}function Q0(e,t){return An(4,2,e,t)}function q0(e,t){return An(4,4,e,t)}function H0(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="function"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function X0(e,t,a){a=a!=null?a.concat([e]):null,An(4,4,H0.bind(null,t,e),a)}function sc(){}function L0(e,t){var a=Ve();t=t===void 0?null:t;var o=a.memoizedState;return t!==null&&ec(t,o[1])?o[0]:(a.memoizedState=[e,t],e)}function j0(e,t){var a=Ve();t=t===void 0?null:t;var o=a.memoizedState;if(t!==null&&ec(t,o[1]))return o[0];if(o=e(),wo){La(!0);try{e()}finally{La(!1)}}return a.memoizedState=[o,t],o}function uc(e,t,a){return a===void 0||(za&1073741824)!==0&&(K&261930)===0?e.memoizedState=t:(e.memoizedState=a,e=Tg(),Q.lanes|=e,so|=e,a)}function K0(e,t,a,o){return Ht(a,t)?a:_i.current!==null?(e=uc(e,a,o),Ht(e,t)||(He=!0),e):(za&42)===0||(za&1073741824)!==0&&(K&261930)===0?(He=!0,e.memoizedState=a):(e=Tg(),Q.lanes|=e,so|=e,t)}function I0(e,t,a,o,i){var l=ae.p;ae.p=l!==0&&8>l?l:8;var r=G.T,n={};G.T=n,fc(e,!1,t,a);try{var s=i(),c=G.S;if(c!==null&&c(n,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var g=D2(s,o);nl(e,t,g,qt(e))}else nl(e,t,o,qt(e))}catch(p){nl(e,t,{then:function(){},status:"rejected",reason:p},qt())}finally{ae.p=l,r!==null&&n.types!==null&&(r.types=n.types),G.T=r}}function N2(){}function fu(e,t,a,o){if(e.tag!==5)throw Error(A(476));var i=Z0(e).queue;I0(e,i,t,So,a===null?N2:function(){return W0(e),a(o)})}function Z0(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:So,baseState:So,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Oa,lastRenderedState:So},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Oa,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function W0(e){var t=Z0(e);t.next===null&&(t=e.alternate.memoizedState),nl(e,t.next.queue,{},qt())}function cc(){return mt(Al)}function J0(){return Ve().memoizedState}function P0(){return Ve().memoizedState}function F2(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=qt();e=Pa(a);var o=$a(t,e,a);o!==null&&(Ot(o,t,a),il(o,t,a)),t={cache:Zu()},e.payload=t;return}t=t.return}}function Q2(e,t,a){var o=qt();a={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Bn(e)?eg(t,a):(a=Lu(e,t,a,o),a!==null&&(Ot(a,e,o),tg(a,t,o)))}function $0(e,t,a){var o=qt();nl(e,t,a,o)}function nl(e,t,a,o){var i={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Bn(e))eg(t,i);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=t.lastRenderedReducer,l!==null))try{var r=t.lastRenderedState,n=l(r,a);if(i.hasEagerState=!0,i.eagerState=n,Ht(n,r))return xn(e,t,i,0),se===null&&yn(),!1}catch{}finally{}if(a=Lu(e,t,i,o),a!==null)return Ot(a,e,o),tg(a,t,o),!0}return!1}function fc(e,t,a,o){if(o={lane:2,revertLane:xc(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},Bn(e)){if(t)throw Error(A(479))}else t=Lu(e,a,o,2),t!==null&&Ot(t,e,2)}function Bn(e){var t=e.alternate;return e===Q||t!==null&&t===Q}function eg(e,t){mi=Jr=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function tg(e,t,a){if((a&4194048)!==0){var o=t.lanes;o&=e.pendingLanes,a|=o,t.lanes=a,Fd(e,a)}}var Sl={readContext:mt,use:Cn,useCallback:Ue,useContext:Ue,useEffect:Ue,useImperativeHandle:Ue,useLayoutEffect:Ue,useInsertionEffect:Ue,useMemo:Ue,useReducer:Ue,useRef:Ue,useState:Ue,useDebugValue:Ue,useDeferredValue:Ue,useTransition:Ue,useSyncExternalStore:Ue,useId:Ue,useHostTransitionStatus:Ue,useFormState:Ue,useActionState:Ue,useOptimistic:Ue,useMemoCache:Ue,useCacheRefresh:Ue};Sl.useEffectEvent=Ue;var ag={readContext:mt,use:Cn,useCallback:function(e,t){return Ct().memoizedState=[e,t===void 0?null:t],e},useContext:mt,useEffect:Np,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,zr(4194308,4,H0.bind(null,t,e),a)},useLayoutEffect:function(e,t){return zr(4194308,4,e,t)},useInsertionEffect:function(e,t){zr(4,2,e,t)},useMemo:function(e,t){var a=Ct();t=t===void 0?null:t;var o=e();if(wo){La(!0);try{e()}finally{La(!1)}}return a.memoizedState=[o,t],o},useReducer:function(e,t,a){var o=Ct();if(a!==void 0){var i=a(t);if(wo){La(!0);try{a(t)}finally{La(!1)}}}else i=t;return o.memoizedState=o.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},o.queue=e,e=e.dispatch=Q2.bind(null,Q,e),[o.memoizedState,e]},useRef:function(e){var t=Ct();return e={current:e},t.memoizedState=e},useState:function(e){e=uu(e);var t=e.queue,a=$0.bind(null,Q,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:sc,useDeferredValue:function(e,t){var a=Ct();return uc(a,e,t)},useTransition:function(){var e=uu(!1);return e=I0.bind(null,Q,e.queue,!0,!1),Ct().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var o=Q,i=Ct();if(I){if(a===void 0)throw Error(A(407));a=a()}else{if(a=t(),se===null)throw Error(A(349));(K&127)!==0||w0(o,t,a)}i.memoizedState=a;var l={value:a,getSnapshot:t};return i.queue=l,Np(z0.bind(null,o,l,e),[e]),o.flags|=2048,yi(9,{destroy:void 0},R0.bind(null,o,l,a,t),null),a},useId:function(){var e=Ct(),t=se.identifierPrefix;if(I){var a=ca,o=ua;a=(o&~(1<<32-Qt(o)-1)).toString(32)+a,t="_"+t+"R_"+a,a=Pr++,0<a&&(t+="H"+a.toString(32)),t+="_"}else a=T2++,t="_"+t+"r_"+a.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:cc,useFormState:Yp,useActionState:Yp,useOptimistic:function(e){var t=Ct();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=fc.bind(null,Q,!0,a),a.dispatch=t,[e,t]},useMemoCache:lc,useCacheRefresh:function(){return Ct().memoizedState=F2.bind(null,Q)},useEffectEvent:function(e){var t=Ct(),a={impl:e};return t.memoizedState=a,function(){if((te&2)!==0)throw Error(A(440));return a.impl.apply(void 0,arguments)}}},mc={readContext:mt,use:Cn,useCallback:L0,useContext:mt,useEffect:nc,useImperativeHandle:X0,useInsertionEffect:Q0,useLayoutEffect:q0,useMemo:j0,useReducer:Rr,useRef:N0,useState:function(){return Rr(Oa)},useDebugValue:sc,useDeferredValue:function(e,t){var a=Ve();return K0(a,ne.memoizedState,e,t)},useTransition:function(){var e=Rr(Oa)[0],t=Ve().memoizedState;return[typeof e=="boolean"?e:Tl(e),t]},useSyncExternalStore:U0,useId:J0,useHostTransitionStatus:cc,useFormState:kp,useActionState:kp,useOptimistic:function(e,t){var a=Ve();return T0(a,ne,e,t)},useMemoCache:lc,useCacheRefresh:P0};mc.useEffectEvent=F0;var og={readContext:mt,use:Cn,useCallback:L0,useContext:mt,useEffect:nc,useImperativeHandle:X0,useInsertionEffect:Q0,useLayoutEffect:q0,useMemo:j0,useReducer:ys,useRef:N0,useState:function(){return ys(Oa)},useDebugValue:sc,useDeferredValue:function(e,t){var a=Ve();return ne===null?uc(a,e,t):K0(a,ne.memoizedState,e,t)},useTransition:function(){var e=ys(Oa)[0],t=Ve().memoizedState;return[typeof e=="boolean"?e:Tl(e),t]},useSyncExternalStore:U0,useId:J0,useHostTransitionStatus:cc,useFormState:Gp,useActionState:Gp,useOptimistic:function(e,t){var a=Ve();return ne!==null?T0(a,ne,e,t):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:lc,useCacheRefresh:P0};og.useEffectEvent=F0;function xs(e,t,a,o){t=e.memoizedState,a=a(o,t),a=a==null?t:_e({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var mu={enqueueSetState:function(e,t,a){e=e._reactInternals;var o=qt(),i=Pa(o);i.payload=t,a!=null&&(i.callback=a),t=$a(e,i,o),t!==null&&(Ot(t,e,o),il(t,e,o))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var o=qt(),i=Pa(o);i.tag=1,i.payload=t,a!=null&&(i.callback=a),t=$a(e,i,o),t!==null&&(Ot(t,e,o),il(t,e,o))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=qt(),o=Pa(a);o.tag=2,t!=null&&(o.callback=t),t=$a(e,o,a),t!==null&&(Ot(t,e,a),il(t,e,a))}};function Fp(e,t,a,o,i,l,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(o,l,r):t.prototype&&t.prototype.isPureReactComponent?!hl(a,o)||!hl(i,l):!0}function Qp(e,t,a,o){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,o),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,o),t.state!==e&&mu.enqueueReplaceState(t,t.state,null)}function Ro(e,t){var a=t;if("ref"in t){a={};for(var o in t)o!=="ref"&&(a[o]=t[o])}if(e=e.defaultProps){a===t&&(a=_e({},a));for(var i in e)a[i]===void 0&&(a[i]=e[i])}return a}function ig(e){Xr(e)}function lg(e){console.error(e)}function rg(e){Xr(e)}function $r(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(o){setTimeout(function(){throw o})}}function qp(e,t,a){try{var o=e.onCaughtError;o(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function pu(e,t,a){return a=Pa(a),a.tag=3,a.payload={element:null},a.callback=function(){$r(e,t)},a}function ng(e){return e=Pa(e),e.tag=3,e}function sg(e,t,a,o){var i=a.type.getDerivedStateFromError;if(typeof i=="function"){var l=o.value;e.payload=function(){return i(l)},e.callback=function(){qp(t,a,o)}}var r=a.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){qp(t,a,o),typeof i!="function"&&(eo===null?eo=new Set([this]):eo.add(this));var n=o.stack;this.componentDidCatch(o.value,{componentStack:n!==null?n:""})})}function q2(e,t,a,o,i){if(a.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(t=a.alternate,t!==null&&Ei(t,a,i,!0),a=Xt.current,a!==null){switch(a.tag){case 31:case 13:return $t===null?ln():a.alternate===null&&we===0&&(we=3),a.flags&=-257,a.flags|=65536,a.lanes=i,o===Ir?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([o]):t.add(o),zs(e,o,i)),!1;case 22:return a.flags|=65536,o===Ir?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([o])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([o]):a.add(o)),zs(e,o,i)),!1}throw Error(A(435,a.tag))}return zs(e,o,i),ln(),!1}if(I)return t=Xt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=i,o!==eu&&(e=Error(A(422),{cause:o}),_l(Jt(e,a)))):(o!==eu&&(t=Error(A(423),{cause:o}),_l(Jt(t,a))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,o=Jt(o,a),i=pu(e.stateNode,o,i),_s(e,i),we!==4&&(we=2)),!1;var l=Error(A(520),{cause:o});if(l=Jt(l,a),cl===null?cl=[l]:cl.push(l),we!==4&&(we=2),t===null)return!0;o=Jt(o,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=i&-i,a.lanes|=e,e=pu(a.stateNode,o,e),_s(a,e),!1;case 1:if(t=a.type,l=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||l!==null&&typeof l.componentDidCatch=="function"&&(eo===null||!eo.has(l))))return a.flags|=65536,i&=-i,a.lanes|=i,i=ng(i),sg(i,e,a,o),_s(a,i),!1}a=a.return}while(a!==null);return!1}var pc=Error(A(461)),He=!1;function ut(e,t,a,o){t.child=e===null?b0(t,null,a,o):Uo(t,e.child,a,o)}function Hp(e,t,a,o,i){a=a.render;var l=t.ref;if("ref"in o){var r={};for(var n in o)n!=="ref"&&(r[n]=o[n])}else r=o;return Eo(t),o=tc(e,t,a,r,l,i),n=ac(),e!==null&&!He?(oc(e,t,i),Da(e,t,i)):(I&&n&&Ku(t),t.flags|=1,ut(e,t,o,i),t.child)}function Xp(e,t,a,o,i){if(e===null){var l=a.type;return typeof l=="function"&&!ju(l)&&l.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=l,ug(e,t,l,o,i)):(e=Ur(a.type,null,o,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(l=e.child,!dc(e,i)){var r=l.memoizedProps;if(a=a.compare,a=a!==null?a:hl,a(r,o)&&e.ref===t.ref)return Da(e,t,i)}return t.flags|=1,e=Ea(l,o),e.ref=t.ref,e.return=t,t.child=e}function ug(e,t,a,o,i){if(e!==null){var l=e.memoizedProps;if(hl(l,o)&&e.ref===t.ref)if(He=!1,t.pendingProps=o=l,dc(e,i))(e.flags&131072)!==0&&(He=!0);else return t.lanes=e.lanes,Da(e,t,i)}return du(e,t,a,o,i)}function cg(e,t,a,o){var i=o.children,l=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((t.flags&128)!==0){if(l=l!==null?l.baseLanes|a:a,e!==null){for(o=t.child=e.child,i=0;o!==null;)i=i|o.lanes|o.childLanes,o=o.sibling;o=i&~l}else o=0,t.child=null;return Lp(e,t,l,a,o)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&wr(t,l!==null?l.cachePool:null),l!==null?Dp(t,l):nu(),B0(t);else return o=t.lanes=536870912,Lp(e,t,l!==null?l.baseLanes|a:a,a,o)}else l!==null?(wr(t,l.cachePool),Dp(t,l),Ha(t),t.memoizedState=null):(e!==null&&wr(t,null),nu(),Ha(t));return ut(e,t,i,a),t.child}function Pi(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Lp(e,t,a,o,i){var l=Wu();return l=l===null?null:{parent:qe._currentValue,pool:l},t.memoizedState={baseLanes:a,cachePool:l},e!==null&&wr(t,null),nu(),B0(t),e!==null&&Ei(e,t,o,!0),t.childLanes=i,null}function Or(e,t){return t=en({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function jp(e,t,a){return Uo(t,e.child,null,a),e=Or(t,t.pendingProps),e.flags|=2,Yt(t),t.memoizedState=null,e}function H2(e,t,a){var o=t.pendingProps,i=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(I){if(o.mode==="hidden")return e=Or(t,o),t.lanes=536870912,Pi(null,e);if(su(t),(e=ve)?(e=ah(e,Pt),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:lo!==null?{id:ua,overflow:ca}:null,retryLane:536870912,hydrationErrors:null},a=g0(e),a.return=t,t.child=a,ft=t,ve=null)):e=null,e===null)throw ro(t);return t.lanes=536870912,null}return Or(t,o)}var l=e.memoizedState;if(l!==null){var r=l.dehydrated;if(su(t),i)if(t.flags&256)t.flags&=-257,t=jp(e,t,a);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(A(558));else if(He||Ei(e,t,a,!1),i=(a&e.childLanes)!==0,He||i){if(o=se,o!==null&&(r=Qd(o,a),r!==0&&r!==l.retryLane))throw l.retryLane=r,To(e,r),Ot(o,e,r),pc;ln(),t=jp(e,t,a)}else e=l.treeContext,ve=ea(r.nextSibling),ft=t,I=!0,Ja=null,Pt=!1,e!==null&&v0(t,e),t=Or(t,o),t.flags|=4096;return t}return e=Ea(e.child,{mode:o.mode,children:o.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Dr(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(A(284));(e===null||e.ref!==a)&&(t.flags|=4194816)}}function du(e,t,a,o,i){return Eo(t),a=tc(e,t,a,o,void 0,i),o=ac(),e!==null&&!He?(oc(e,t,i),Da(e,t,i)):(I&&o&&Ku(t),t.flags|=1,ut(e,t,a,i),t.child)}function Kp(e,t,a,o,i,l){return Eo(t),t.updateQueue=null,a=E0(t,o,a,i),M0(e),o=ac(),e!==null&&!He?(oc(e,t,l),Da(e,t,l)):(I&&o&&Ku(t),t.flags|=1,ut(e,t,a,l),t.child)}function Ip(e,t,a,o,i){if(Eo(t),t.stateNode===null){var l=oi,r=a.contextType;typeof r=="object"&&r!==null&&(l=mt(r)),l=new a(o,l),t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,l.updater=mu,t.stateNode=l,l._reactInternals=t,l=t.stateNode,l.props=o,l.state=t.memoizedState,l.refs={},Pu(t),r=a.contextType,l.context=typeof r=="object"&&r!==null?mt(r):oi,l.state=t.memoizedState,r=a.getDerivedStateFromProps,typeof r=="function"&&(xs(t,a,r,o),l.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(r=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),r!==l.state&&mu.enqueueReplaceState(l,l.state,null),rl(t,o,l,i),ll(),l.state=t.memoizedState),typeof l.componentDidMount=="function"&&(t.flags|=4194308),o=!0}else if(e===null){l=t.stateNode;var n=t.memoizedProps,s=Ro(a,n);l.props=s;var c=l.context,g=a.contextType;r=oi,typeof g=="object"&&g!==null&&(r=mt(g));var p=a.getDerivedStateFromProps;g=typeof p=="function"||typeof l.getSnapshotBeforeUpdate=="function",n=t.pendingProps!==n,g||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(n||c!==r)&&Qp(t,l,o,r),Fa=!1;var m=t.memoizedState;l.state=m,rl(t,o,l,i),ll(),c=t.memoizedState,n||m!==c||Fa?(typeof p=="function"&&(xs(t,a,p,o),c=t.memoizedState),(s=Fa||Fp(t,a,s,o,m,c,r))?(g||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount()),typeof l.componentDidMount=="function"&&(t.flags|=4194308)):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=o,t.memoizedState=c),l.props=o,l.state=c,l.context=r,o=s):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),o=!1)}else{l=t.stateNode,lu(e,t),r=t.memoizedProps,g=Ro(a,r),l.props=g,p=t.pendingProps,m=l.context,c=a.contextType,s=oi,typeof c=="object"&&c!==null&&(s=mt(c)),n=a.getDerivedStateFromProps,(c=typeof n=="function"||typeof l.getSnapshotBeforeUpdate=="function")||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(r!==p||m!==s)&&Qp(t,l,o,s),Fa=!1,m=t.memoizedState,l.state=m,rl(t,o,l,i),ll();var h=t.memoizedState;r!==p||m!==h||Fa||e!==null&&e.dependencies!==null&&Kr(e.dependencies)?(typeof n=="function"&&(xs(t,a,n,o),h=t.memoizedState),(g=Fa||Fp(t,a,g,o,m,h,s)||e!==null&&e.dependencies!==null&&Kr(e.dependencies))?(c||typeof l.UNSAFE_componentWillUpdate!="function"&&typeof l.componentWillUpdate!="function"||(typeof l.componentWillUpdate=="function"&&l.componentWillUpdate(o,h,s),typeof l.UNSAFE_componentWillUpdate=="function"&&l.UNSAFE_componentWillUpdate(o,h,s)),typeof l.componentDidUpdate=="function"&&(t.flags|=4),typeof l.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof l.componentDidUpdate!="function"||r===e.memoizedProps&&m===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&m===e.memoizedState||(t.flags|=1024),t.memoizedProps=o,t.memoizedState=h),l.props=o,l.state=h,l.context=s,o=g):(typeof l.componentDidUpdate!="function"||r===e.memoizedProps&&m===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&m===e.memoizedState||(t.flags|=1024),o=!1)}return l=o,Dr(e,t),o=(t.flags&128)!==0,l||o?(l=t.stateNode,a=o&&typeof a.getDerivedStateFromError!="function"?null:l.render(),t.flags|=1,e!==null&&o?(t.child=Uo(t,e.child,null,i),t.child=Uo(t,null,a,i)):ut(e,t,a,i),t.memoizedState=l.state,e=t.child):e=Da(e,t,i),e}function Zp(e,t,a,o){return Mo(),t.flags|=256,ut(e,t,a,o),t.child}var Ss={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function bs(e){return{baseLanes:e,cachePool:y0()}}function Cs(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=Gt),e}function fg(e,t,a){var o=t.pendingProps,i=!1,l=(t.flags&128)!==0,r;if((r=l)||(r=e!==null&&e.memoizedState===null?!1:(Te.current&2)!==0),r&&(i=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if(I){if(i?qa(t):Ha(t),(e=ve)?(e=ah(e,Pt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:lo!==null?{id:ua,overflow:ca}:null,retryLane:536870912,hydrationErrors:null},a=g0(e),a.return=t,t.child=a,ft=t,ve=null)):e=null,e===null)throw ro(t);return Uu(e)?t.lanes=32:t.lanes=536870912,null}var n=o.children;return o=o.fallback,i?(Ha(t),i=t.mode,n=en({mode:"hidden",children:n},i),o=bo(o,i,a,null),n.return=t,o.return=t,n.sibling=o,t.child=n,o=t.child,o.memoizedState=bs(a),o.childLanes=Cs(e,r,a),t.memoizedState=Ss,Pi(null,o)):(qa(t),gu(t,n))}var s=e.memoizedState;if(s!==null&&(n=s.dehydrated,n!==null)){if(l)t.flags&256?(qa(t),t.flags&=-257,t=As(e,t,a)):t.memoizedState!==null?(Ha(t),t.child=e.child,t.flags|=128,t=null):(Ha(t),n=o.fallback,i=t.mode,o=en({mode:"visible",children:o.children},i),n=bo(n,i,a,null),n.flags|=2,o.return=t,n.return=t,o.sibling=n,t.child=o,Uo(t,e.child,null,a),o=t.child,o.memoizedState=bs(a),o.childLanes=Cs(e,r,a),t.memoizedState=Ss,t=Pi(null,o));else if(qa(t),Uu(n)){if(r=n.nextSibling&&n.nextSibling.dataset,r)var c=r.dgst;r=c,o=Error(A(419)),o.stack="",o.digest=r,_l({value:o,source:null,stack:null}),t=As(e,t,a)}else if(He||Ei(e,t,a,!1),r=(a&e.childLanes)!==0,He||r){if(r=se,r!==null&&(o=Qd(r,a),o!==0&&o!==s.retryLane))throw s.retryLane=o,To(e,o),Ot(r,e,o),pc;Eu(n)||ln(),t=As(e,t,a)}else Eu(n)?(t.flags|=192,t.child=e.child,t=null):(e=s.treeContext,ve=ea(n.nextSibling),ft=t,I=!0,Ja=null,Pt=!1,e!==null&&v0(t,e),t=gu(t,o.children),t.flags|=4096);return t}return i?(Ha(t),n=o.fallback,i=t.mode,s=e.child,c=s.sibling,o=Ea(s,{mode:"hidden",children:o.children}),o.subtreeFlags=s.subtreeFlags&65011712,c!==null?n=Ea(c,n):(n=bo(n,i,a,null),n.flags|=2),n.return=t,o.return=t,o.sibling=n,t.child=o,Pi(null,o),o=t.child,n=e.child.memoizedState,n===null?n=bs(a):(i=n.cachePool,i!==null?(s=qe._currentValue,i=i.parent!==s?{parent:s,pool:s}:i):i=y0(),n={baseLanes:n.baseLanes|a,cachePool:i}),o.memoizedState=n,o.childLanes=Cs(e,r,a),t.memoizedState=Ss,Pi(e.child,o)):(qa(t),a=e.child,e=a.sibling,a=Ea(a,{mode:"visible",children:o.children}),a.return=t,a.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=a,t.memoizedState=null,a)}function gu(e,t){return t=en({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function en(e,t){return e=kt(22,e,null,t),e.lanes=0,e}function As(e,t,a){return Uo(t,e.child,null,a),e=gu(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Wp(e,t,a){e.lanes|=t;var o=e.alternate;o!==null&&(o.lanes|=t),au(e.return,t,a)}function Bs(e,t,a,o,i,l){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:o,tail:a,tailMode:i,treeForkCount:l}:(r.isBackwards=t,r.rendering=null,r.renderingStartTime=0,r.last=o,r.tail=a,r.tailMode=i,r.treeForkCount=l)}function mg(e,t,a){var o=t.pendingProps,i=o.revealOrder,l=o.tail;o=o.children;var r=Te.current,n=(r&2)!==0;if(n?(r=r&1|2,t.flags|=128):r&=1,me(Te,r),ut(e,t,o,a),o=I?vl:0,!n&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Wp(e,a,t);else if(e.tag===19)Wp(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case"forwards":for(a=t.child,i=null;a!==null;)e=a.alternate,e!==null&&Wr(e)===null&&(i=a),a=a.sibling;a=i,a===null?(i=t.child,t.child=null):(i=a.sibling,a.sibling=null),Bs(t,!1,i,a,l,o);break;case"backwards":case"unstable_legacy-backwards":for(a=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Wr(e)===null){t.child=i;break}e=i.sibling,i.sibling=a,a=i,i=e}Bs(t,!0,a,null,l,o);break;case"together":Bs(t,!1,null,null,void 0,o);break;default:t.memoizedState=null}return t.child}function Da(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),so|=t.lanes,(a&t.childLanes)===0)if(e!==null){if(Ei(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(A(153));if(t.child!==null){for(e=t.child,a=Ea(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=Ea(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function dc(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Kr(e)))}function X2(e,t,a){switch(t.tag){case 3:Fr(t,t.stateNode.containerInfo),Qa(t,qe,e.memoizedState.cache),Mo();break;case 27:case 5:Hs(t);break;case 4:Fr(t,t.stateNode.containerInfo);break;case 10:Qa(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,su(t),null;break;case 13:var o=t.memoizedState;if(o!==null)return o.dehydrated!==null?(qa(t),t.flags|=128,null):(a&t.child.childLanes)!==0?fg(e,t,a):(qa(t),e=Da(e,t,a),e!==null?e.sibling:null);qa(t);break;case 19:var i=(e.flags&128)!==0;if(o=(a&t.childLanes)!==0,o||(Ei(e,t,a,!1),o=(a&t.childLanes)!==0),i){if(o)return mg(e,t,a);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),me(Te,Te.current),o)break;return null;case 22:return t.lanes=0,cg(e,t,a,t.pendingProps);case 24:Qa(t,qe,e.memoizedState.cache)}return Da(e,t,a)}function pg(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)He=!0;else{if(!dc(e,a)&&(t.flags&128)===0)return He=!1,X2(e,t,a);He=(e.flags&131072)!==0}else He=!1,I&&(t.flags&1048576)!==0&&h0(t,vl,t.index);switch(t.lanes=0,t.tag){case 16:e:{var o=t.pendingProps;if(e=yo(t.elementType),t.type=e,typeof e=="function")ju(e)?(o=Ro(e,o),t.tag=1,t=Ip(null,t,e,o,a)):(t.tag=0,t=du(null,t,e,o,a));else{if(e!=null){var i=e.$$typeof;if(i===Ou){t.tag=11,t=Hp(null,t,e,o,a);break e}else if(i===Du){t.tag=14,t=Xp(null,t,e,o,a);break e}}throw t=Qs(e)||e,Error(A(306,t,""))}}return t;case 0:return du(e,t,t.type,t.pendingProps,a);case 1:return o=t.type,i=Ro(o,t.pendingProps),Ip(e,t,o,i,a);case 3:e:{if(Fr(t,t.stateNode.containerInfo),e===null)throw Error(A(387));o=t.pendingProps;var l=t.memoizedState;i=l.element,lu(e,t),rl(t,o,null,a);var r=t.memoizedState;if(o=r.cache,Qa(t,qe,o),o!==l.cache&&ou(t,[qe],a,!0),ll(),o=r.element,l.isDehydrated)if(l={element:o,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=l,t.memoizedState=l,t.flags&256){t=Zp(e,t,o,a);break e}else if(o!==i){i=Jt(Error(A(424)),t),_l(i),t=Zp(e,t,o,a);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(ve=ea(e.firstChild),ft=t,I=!0,Ja=null,Pt=!0,a=b0(t,null,o,a),t.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(Mo(),o===i){t=Da(e,t,a);break e}ut(e,t,o,a)}t=t.child}return t;case 26:return Dr(e,t),e===null?(a=_d(t.type,null,t.pendingProps,null))?t.memoizedState=a:I||(a=t.type,e=t.pendingProps,o=un(Wa.current).createElement(a),o[ct]=t,o[Dt]=e,pt(o,a,e),tt(o),t.stateNode=o):t.memoizedState=_d(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Hs(t),e===null&&I&&(o=t.stateNode=oh(t.type,t.pendingProps,Wa.current),ft=t,Pt=!0,i=ve,co(t.type)?(wu=i,ve=ea(o.firstChild)):ve=i),ut(e,t,t.pendingProps.children,a),Dr(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&I&&((i=o=ve)&&(o=__(o,t.type,t.pendingProps,Pt),o!==null?(t.stateNode=o,ft=t,ve=ea(o.firstChild),Pt=!1,i=!0):i=!1),i||ro(t)),Hs(t),i=t.type,l=t.pendingProps,r=e!==null?e.memoizedProps:null,o=l.children,Bu(i,l)?o=null:r!==null&&Bu(i,r)&&(t.flags|=32),t.memoizedState!==null&&(i=tc(e,t,V2,null,null,a),Al._currentValue=i),Dr(e,t),ut(e,t,o,a),t.child;case 6:return e===null&&I&&((e=a=ve)&&(a=y_(a,t.pendingProps,Pt),a!==null?(t.stateNode=a,ft=t,ve=null,e=!0):e=!1),e||ro(t)),null;case 13:return fg(e,t,a);case 4:return Fr(t,t.stateNode.containerInfo),o=t.pendingProps,e===null?t.child=Uo(t,null,o,a):ut(e,t,o,a),t.child;case 11:return Hp(e,t,t.type,t.pendingProps,a);case 7:return ut(e,t,t.pendingProps,a),t.child;case 8:return ut(e,t,t.pendingProps.children,a),t.child;case 12:return ut(e,t,t.pendingProps.children,a),t.child;case 10:return o=t.pendingProps,Qa(t,t.type,o.value),ut(e,t,o.children,a),t.child;case 9:return i=t.type._context,o=t.pendingProps.children,Eo(t),i=mt(i),o=o(i),t.flags|=1,ut(e,t,o,a),t.child;case 14:return Xp(e,t,t.type,t.pendingProps,a);case 15:return ug(e,t,t.type,t.pendingProps,a);case 19:return mg(e,t,a);case 31:return H2(e,t,a);case 22:return cg(e,t,a,t.pendingProps);case 24:return Eo(t),o=mt(qe),e===null?(i=Wu(),i===null&&(i=se,l=Zu(),i.pooledCache=l,l.refCount++,l!==null&&(i.pooledCacheLanes|=a),i=l),t.memoizedState={parent:o,cache:i},Pu(t),Qa(t,qe,i)):((e.lanes&a)!==0&&(lu(e,t),rl(t,null,null,a),ll()),i=e.memoizedState,l=t.memoizedState,i.parent!==o?(i={parent:o,cache:o},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),Qa(t,qe,o)):(o=l.cache,Qa(t,qe,o),o!==i.cache&&ou(t,[qe],a,!0))),ut(e,t,t.pendingProps.children,a),t.child;case 29:throw t.pendingProps}throw Error(A(156,t.tag))}function _a(e){e.flags|=4}function Ms(e,t,a,o,i){if((t=(e.mode&32)!==0)&&(t=!1),t){if(e.flags|=16777216,(i&335544128)===i)if(e.stateNode.complete)e.flags|=8192;else if(kg())e.flags|=8192;else throw Ao=Ir,Ju}else e.flags&=-16777217}function Jp(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!rh(t))if(kg())e.flags|=8192;else throw Ao=Ir,Ju}function vr(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?Gd():536870912,e.lanes|=t,xi|=t)}function Li(e,t){if(!I)switch(e.tailMode){case"hidden":t=e.tail;for(var a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var o=null;a!==null;)a.alternate!==null&&(o=a),a=a.sibling;o===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:o.sibling=null}}function he(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,o=0;if(t)for(var i=e.child;i!==null;)a|=i.lanes|i.childLanes,o|=i.subtreeFlags&65011712,o|=i.flags&65011712,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)a|=i.lanes|i.childLanes,o|=i.subtreeFlags,o|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=o,e.childLanes=a,t}function L2(e,t,a){var o=t.pendingProps;switch(Iu(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return he(t),null;case 1:return he(t),null;case 3:return a=t.stateNode,o=null,e!==null&&(o=e.memoizedState.cache),t.memoizedState.cache!==o&&(t.flags|=2048),Ua(qe),di(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(Lo(t)?_a(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,vs())),he(t),null;case 26:var i=t.type,l=t.memoizedState;return e===null?(_a(t),l!==null?(he(t),Jp(t,l)):(he(t),Ms(t,i,null,o,a))):l?l!==e.memoizedState?(_a(t),he(t),Jp(t,l)):(he(t),t.flags&=-16777217):(e=e.memoizedProps,e!==o&&_a(t),he(t),Ms(t,i,e,o,a)),null;case 27:if(Qr(t),a=Wa.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==o&&_a(t);else{if(!o){if(t.stateNode===null)throw Error(A(166));return he(t),null}e=ma.current,Lo(t)?Mp(t,e):(e=oh(i,o,a),t.stateNode=e,_a(t))}return he(t),null;case 5:if(Qr(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==o&&_a(t);else{if(!o){if(t.stateNode===null)throw Error(A(166));return he(t),null}if(l=ma.current,Lo(t))Mp(t,l);else{var r=un(Wa.current);switch(l){case 1:l=r.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:l=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":l=r.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":l=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":l=r.createElement("div"),l.innerHTML="<script><\/script>",l=l.removeChild(l.firstChild);break;case"select":l=typeof o.is=="string"?r.createElement("select",{is:o.is}):r.createElement("select"),o.multiple?l.multiple=!0:o.size&&(l.size=o.size);break;default:l=typeof o.is=="string"?r.createElement(i,{is:o.is}):r.createElement(i)}}l[ct]=t,l[Dt]=o;e:for(r=t.child;r!==null;){if(r.tag===5||r.tag===6)l.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break e;for(;r.sibling===null;){if(r.return===null||r.return===t)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}t.stateNode=l;e:switch(pt(l,i,o),i){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break e;case"img":o=!0;break e;default:o=!1}o&&_a(t)}}return he(t),Ms(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,a),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==o&&_a(t);else{if(typeof o!="string"&&t.stateNode===null)throw Error(A(166));if(e=Wa.current,Lo(t)){if(e=t.stateNode,a=t.memoizedProps,o=null,i=ft,i!==null)switch(i.tag){case 27:case 5:o=i.memoizedProps}e[ct]=t,e=!!(e.nodeValue===a||o!==null&&o.suppressHydrationWarning===!0||$g(e.nodeValue,a)),e||ro(t,!0)}else e=un(e).createTextNode(o),e[ct]=t,t.stateNode=e}return he(t),null;case 31:if(a=t.memoizedState,e===null||e.memoizedState!==null){if(o=Lo(t),a!==null){if(e===null){if(!o)throw Error(A(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(A(557));e[ct]=t}else Mo(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;he(t),e=!1}else a=vs(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return t.flags&256?(Yt(t),t):(Yt(t),null);if((t.flags&128)!==0)throw Error(A(558))}return he(t),null;case 13:if(o=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=Lo(t),o!==null&&o.dehydrated!==null){if(e===null){if(!i)throw Error(A(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(A(317));i[ct]=t}else Mo(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;he(t),i=!1}else i=vs(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(Yt(t),t):(Yt(t),null)}return Yt(t),(t.flags&128)!==0?(t.lanes=a,t):(a=o!==null,e=e!==null&&e.memoizedState!==null,a&&(o=t.child,i=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(i=o.alternate.memoizedState.cachePool.pool),l=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(l=o.memoizedState.cachePool.pool),l!==i&&(o.flags|=2048)),a!==e&&a&&(t.child.flags|=8192),vr(t,t.updateQueue),he(t),null);case 4:return di(),e===null&&Sc(t.stateNode.containerInfo),he(t),null;case 10:return Ua(t.type),he(t),null;case 19:if(at(Te),o=t.memoizedState,o===null)return he(t),null;if(i=(t.flags&128)!==0,l=o.rendering,l===null)if(i)Li(o,!1);else{if(we!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(l=Wr(e),l!==null){for(t.flags|=128,Li(o,!1),e=l.updateQueue,t.updateQueue=e,vr(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)d0(a,e),a=a.sibling;return me(Te,Te.current&1|2),I&&ba(t,o.treeForkCount),t.child}e=e.sibling}o.tail!==null&&Nt()>an&&(t.flags|=128,i=!0,Li(o,!1),t.lanes=4194304)}else{if(!i)if(e=Wr(l),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,vr(t,e),Li(o,!0),o.tail===null&&o.tailMode==="hidden"&&!l.alternate&&!I)return he(t),null}else 2*Nt()-o.renderingStartTime>an&&a!==536870912&&(t.flags|=128,i=!0,Li(o,!1),t.lanes=4194304);o.isBackwards?(l.sibling=t.child,t.child=l):(e=o.last,e!==null?e.sibling=l:t.child=l,o.last=l)}return o.tail!==null?(e=o.tail,o.rendering=e,o.tail=e.sibling,o.renderingStartTime=Nt(),e.sibling=null,a=Te.current,me(Te,i?a&1|2:a&1),I&&ba(t,o.treeForkCount),e):(he(t),null);case 22:case 23:return Yt(t),$u(),o=t.memoizedState!==null,e!==null?e.memoizedState!==null!==o&&(t.flags|=8192):o&&(t.flags|=8192),o?(a&536870912)!==0&&(t.flags&128)===0&&(he(t),t.subtreeFlags&6&&(t.flags|=8192)):he(t),a=t.updateQueue,a!==null&&vr(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),o=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(o=t.memoizedState.cachePool.pool),o!==a&&(t.flags|=2048),e!==null&&at(Co),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Ua(qe),he(t),null;case 25:return null;case 30:return null}throw Error(A(156,t.tag))}function j2(e,t){switch(Iu(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Ua(qe),di(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Qr(t),null;case 31:if(t.memoizedState!==null){if(Yt(t),t.alternate===null)throw Error(A(340));Mo()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Yt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(A(340));Mo()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return at(Te),null;case 4:return di(),null;case 10:return Ua(t.type),null;case 22:case 23:return Yt(t),$u(),e!==null&&at(Co),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Ua(qe),null;case 25:return null;default:return null}}function dg(e,t){switch(Iu(t),t.tag){case 3:Ua(qe),di();break;case 26:case 27:case 5:Qr(t);break;case 4:di();break;case 31:t.memoizedState!==null&&Yt(t);break;case 13:Yt(t);break;case 19:at(Te);break;case 10:Ua(t.type);break;case 22:case 23:Yt(t),$u(),e!==null&&at(Co);break;case 24:Ua(qe)}}function Vl(e,t){try{var a=t.updateQueue,o=a!==null?a.lastEffect:null;if(o!==null){var i=o.next;a=i;do{if((a.tag&e)===e){o=void 0;var l=a.create,r=a.inst;o=l(),r.destroy=o}a=a.next}while(a!==i)}}catch(n){ie(t,t.return,n)}}function no(e,t,a){try{var o=t.updateQueue,i=o!==null?o.lastEffect:null;if(i!==null){var l=i.next;o=l;do{if((o.tag&e)===e){var r=o.inst,n=r.destroy;if(n!==void 0){r.destroy=void 0,i=t;var s=a,c=n;try{c()}catch(g){ie(i,s,g)}}}o=o.next}while(o!==l)}}catch(g){ie(t,t.return,g)}}function gg(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{A0(t,a)}catch(o){ie(e,e.return,o)}}}function hg(e,t,a){a.props=Ro(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(o){ie(e,t,o)}}function sl(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var o=e.stateNode;break;case 30:o=e.stateNode;break;default:o=e.stateNode}typeof a=="function"?e.refCleanup=a(o):a.current=o}}catch(i){ie(e,t,i)}}function fa(e,t){var a=e.ref,o=e.refCleanup;if(a!==null)if(typeof o=="function")try{o()}catch(i){ie(e,t,i)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(i){ie(e,t,i)}else a.current=null}function vg(e){var t=e.type,a=e.memoizedProps,o=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&o.focus();break e;case"img":a.src?o.src=a.src:a.srcSet&&(o.srcset=a.srcSet)}}catch(i){ie(e,e.return,i)}}function Es(e,t,a){try{var o=e.stateNode;m_(o,e.type,a,t),o[Dt]=t}catch(i){ie(e,e.return,i)}}function _g(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&co(e.type)||e.tag===4}function Us(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||_g(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&co(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function hu(e,t,a){var o=e.tag;if(o===5||o===6)e=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(e),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=Ba));else if(o!==4&&(o===27&&co(e.type)&&(a=e.stateNode,t=null),e=e.child,e!==null))for(hu(e,t,a),e=e.sibling;e!==null;)hu(e,t,a),e=e.sibling}function tn(e,t,a){var o=e.tag;if(o===5||o===6)e=e.stateNode,t?a.insertBefore(e,t):a.appendChild(e);else if(o!==4&&(o===27&&co(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(tn(e,t,a),e=e.sibling;e!==null;)tn(e,t,a),e=e.sibling}function yg(e){var t=e.stateNode,a=e.memoizedProps;try{for(var o=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);pt(t,o,a),t[ct]=e,t[Dt]=a}catch(l){ie(e,e.return,l)}}var Ca=!1,Qe=!1,ws=!1,Pp=typeof WeakSet=="function"?WeakSet:Set,et=null;function K2(e,t){if(e=e.containerInfo,Cu=pn,e=r0(e),Hu(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var o=a.getSelection&&a.getSelection();if(o&&o.rangeCount!==0){a=o.anchorNode;var i=o.anchorOffset,l=o.focusNode;o=o.focusOffset;try{a.nodeType,l.nodeType}catch{a=null;break e}var r=0,n=-1,s=-1,c=0,g=0,p=e,m=null;t:for(;;){for(var h;p!==a||i!==0&&p.nodeType!==3||(n=r+i),p!==l||o!==0&&p.nodeType!==3||(s=r+o),p.nodeType===3&&(r+=p.nodeValue.length),(h=p.firstChild)!==null;)m=p,p=h;for(;;){if(p===e)break t;if(m===a&&++c===i&&(n=r),m===l&&++g===o&&(s=r),(h=p.nextSibling)!==null)break;p=m,m=p.parentNode}p=h}a=n===-1||s===-1?null:{start:n,end:s}}else a=null}a=a||{start:0,end:0}}else a=null;for(Au={focusedElem:e,selectionRange:a},pn=!1,et=t;et!==null;)if(t=et,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,et=e;else for(;et!==null;){switch(t=et,l=t.alternate,e=t.flags,t.tag){case 0:if((e&4)!==0&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(a=0;a<e.length;a++)i=e[a],i.ref.impl=i.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&l!==null){e=void 0,a=t,i=l.memoizedProps,l=l.memoizedState,o=a.stateNode;try{var x=Ro(a.type,i);e=o.getSnapshotBeforeUpdate(x,l),o.__reactInternalSnapshotBeforeUpdate=e}catch(y){ie(a,a.return,y)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,a=e.nodeType,a===9)Mu(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Mu(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(A(163))}if(e=t.sibling,e!==null){e.return=t.return,et=e;break}et=t.return}}function xg(e,t,a){var o=a.flags;switch(a.tag){case 0:case 11:case 15:xa(e,a),o&4&&Vl(5,a);break;case 1:if(xa(e,a),o&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(r){ie(a,a.return,r)}else{var i=Ro(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){ie(a,a.return,r)}}o&64&&gg(a),o&512&&sl(a,a.return);break;case 3:if(xa(e,a),o&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{A0(e,t)}catch(r){ie(a,a.return,r)}}break;case 27:t===null&&o&4&&yg(a);case 26:case 5:xa(e,a),t===null&&o&4&&vg(a),o&512&&sl(a,a.return);break;case 12:xa(e,a);break;case 31:xa(e,a),o&4&&Cg(e,a);break;case 13:xa(e,a),o&4&&Ag(e,a),o&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=a_.bind(null,a),x_(e,a))));break;case 22:if(o=a.memoizedState!==null||Ca,!o){t=t!==null&&t.memoizedState!==null||Qe,i=Ca;var l=Qe;Ca=o,(Qe=t)&&!l?Sa(e,a,(a.subtreeFlags&8772)!==0):xa(e,a),Ca=i,Qe=l}break;case 30:break;default:xa(e,a)}}function Sg(e){var t=e.alternate;t!==null&&(e.alternate=null,Sg(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&ku(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Se=null,Rt=!1;function ya(e,t,a){for(a=a.child;a!==null;)bg(e,t,a),a=a.sibling}function bg(e,t,a){if(Ft&&typeof Ft.onCommitFiberUnmount=="function")try{Ft.onCommitFiberUnmount(Ul,a)}catch{}switch(a.tag){case 26:Qe||fa(a,t),ya(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Qe||fa(a,t);var o=Se,i=Rt;co(a.type)&&(Se=a.stateNode,Rt=!1),ya(e,t,a),ml(a.stateNode),Se=o,Rt=i;break;case 5:Qe||fa(a,t);case 6:if(o=Se,i=Rt,Se=null,ya(e,t,a),Se=o,Rt=i,Se!==null)if(Rt)try{(Se.nodeType===9?Se.body:Se.nodeName==="HTML"?Se.ownerDocument.body:Se).removeChild(a.stateNode)}catch(l){ie(a,t,l)}else try{Se.removeChild(a.stateNode)}catch(l){ie(a,t,l)}break;case 18:Se!==null&&(Rt?(e=Se,pd(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),Ai(e)):pd(Se,a.stateNode));break;case 4:o=Se,i=Rt,Se=a.stateNode.containerInfo,Rt=!0,ya(e,t,a),Se=o,Rt=i;break;case 0:case 11:case 14:case 15:no(2,a,t),Qe||no(4,a,t),ya(e,t,a);break;case 1:Qe||(fa(a,t),o=a.stateNode,typeof o.componentWillUnmount=="function"&&hg(a,t,o)),ya(e,t,a);break;case 21:ya(e,t,a);break;case 22:Qe=(o=Qe)||a.memoizedState!==null,ya(e,t,a),Qe=o;break;default:ya(e,t,a)}}function Cg(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Ai(e)}catch(a){ie(t,t.return,a)}}}function Ag(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Ai(e)}catch(a){ie(t,t.return,a)}}function I2(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Pp),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Pp),t;default:throw Error(A(435,e.tag))}}function _r(e,t){var a=I2(e);t.forEach(function(o){if(!a.has(o)){a.add(o);var i=o_.bind(null,e,o);o.then(i,i)}})}function Ut(e,t){var a=t.deletions;if(a!==null)for(var o=0;o<a.length;o++){var i=a[o],l=e,r=t,n=r;e:for(;n!==null;){switch(n.tag){case 27:if(co(n.type)){Se=n.stateNode,Rt=!1;break e}break;case 5:Se=n.stateNode,Rt=!1;break e;case 3:case 4:Se=n.stateNode.containerInfo,Rt=!0;break e}n=n.return}if(Se===null)throw Error(A(160));bg(l,r,i),Se=null,Rt=!1,l=i.alternate,l!==null&&(l.return=null),i.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Bg(t,e),t=t.sibling}var ia=null;function Bg(e,t){var a=e.alternate,o=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Ut(t,e),wt(e),o&4&&(no(3,e,e.return),Vl(3,e),no(5,e,e.return));break;case 1:Ut(t,e),wt(e),o&512&&(Qe||a===null||fa(a,a.return)),o&64&&Ca&&(e=e.updateQueue,e!==null&&(o=e.callbacks,o!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?o:a.concat(o))));break;case 26:var i=ia;if(Ut(t,e),wt(e),o&512&&(Qe||a===null||fa(a,a.return)),o&4){var l=a!==null?a.memoizedState:null;if(o=e.memoizedState,a===null)if(o===null)if(e.stateNode===null){e:{o=e.type,a=e.memoizedProps,i=i.ownerDocument||i;t:switch(o){case"title":l=i.getElementsByTagName("title")[0],(!l||l[zl]||l[ct]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=i.createElement(o),i.head.insertBefore(l,i.querySelector("head > title"))),pt(l,o,a),l[ct]=e,tt(l),o=l;break e;case"link":var r=xd("link","href",i).get(o+(a.href||""));if(r){for(var n=0;n<r.length;n++)if(l=r[n],l.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&l.getAttribute("rel")===(a.rel==null?null:a.rel)&&l.getAttribute("title")===(a.title==null?null:a.title)&&l.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){r.splice(n,1);break t}}l=i.createElement(o),pt(l,o,a),i.head.appendChild(l);break;case"meta":if(r=xd("meta","content",i).get(o+(a.content||""))){for(n=0;n<r.length;n++)if(l=r[n],l.getAttribute("content")===(a.content==null?null:""+a.content)&&l.getAttribute("name")===(a.name==null?null:a.name)&&l.getAttribute("property")===(a.property==null?null:a.property)&&l.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&l.getAttribute("charset")===(a.charSet==null?null:a.charSet)){r.splice(n,1);break t}}l=i.createElement(o),pt(l,o,a),i.head.appendChild(l);break;default:throw Error(A(468,o))}l[ct]=e,tt(l),o=l}e.stateNode=o}else Sd(i,e.type,e.stateNode);else e.stateNode=yd(i,o,e.memoizedProps);else l!==o?(l===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):l.count--,o===null?Sd(i,e.type,e.stateNode):yd(i,o,e.memoizedProps)):o===null&&e.stateNode!==null&&Es(e,e.memoizedProps,a.memoizedProps)}break;case 27:Ut(t,e),wt(e),o&512&&(Qe||a===null||fa(a,a.return)),a!==null&&o&4&&Es(e,e.memoizedProps,a.memoizedProps);break;case 5:if(Ut(t,e),wt(e),o&512&&(Qe||a===null||fa(a,a.return)),e.flags&32){i=e.stateNode;try{hi(i,"")}catch(x){ie(e,e.return,x)}}o&4&&e.stateNode!=null&&(i=e.memoizedProps,Es(e,i,a!==null?a.memoizedProps:i)),o&1024&&(ws=!0);break;case 6:if(Ut(t,e),wt(e),o&4){if(e.stateNode===null)throw Error(A(162));o=e.memoizedProps,a=e.stateNode;try{a.nodeValue=o}catch(x){ie(e,e.return,x)}}break;case 3:if(Yr=null,i=ia,ia=cn(t.containerInfo),Ut(t,e),ia=i,wt(e),o&4&&a!==null&&a.memoizedState.isDehydrated)try{Ai(t.containerInfo)}catch(x){ie(e,e.return,x)}ws&&(ws=!1,Mg(e));break;case 4:o=ia,ia=cn(e.stateNode.containerInfo),Ut(t,e),wt(e),ia=o;break;case 12:Ut(t,e),wt(e);break;case 31:Ut(t,e),wt(e),o&4&&(o=e.updateQueue,o!==null&&(e.updateQueue=null,_r(e,o)));break;case 13:Ut(t,e),wt(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Mn=Nt()),o&4&&(o=e.updateQueue,o!==null&&(e.updateQueue=null,_r(e,o)));break;case 22:i=e.memoizedState!==null;var s=a!==null&&a.memoizedState!==null,c=Ca,g=Qe;if(Ca=c||i,Qe=g||s,Ut(t,e),Qe=g,Ca=c,wt(e),o&8192)e:for(t=e.stateNode,t._visibility=i?t._visibility&-2:t._visibility|1,i&&(a===null||s||Ca||Qe||xo(e)),a=null,t=e;;){if(t.tag===5||t.tag===26){if(a===null){s=a=t;try{if(l=s.stateNode,i)r=l.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none";else{n=s.stateNode;var p=s.memoizedProps.style,m=p!=null&&p.hasOwnProperty("display")?p.display:null;n.style.display=m==null||typeof m=="boolean"?"":(""+m).trim()}}catch(x){ie(s,s.return,x)}}}else if(t.tag===6){if(a===null){s=t;try{s.stateNode.nodeValue=i?"":s.memoizedProps}catch(x){ie(s,s.return,x)}}}else if(t.tag===18){if(a===null){s=t;try{var h=s.stateNode;i?dd(h,!0):dd(s.stateNode,!1)}catch(x){ie(s,s.return,x)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;a===t&&(a=null),t=t.return}a===t&&(a=null),t.sibling.return=t.return,t=t.sibling}o&4&&(o=e.updateQueue,o!==null&&(a=o.retryQueue,a!==null&&(o.retryQueue=null,_r(e,a))));break;case 19:Ut(t,e),wt(e),o&4&&(o=e.updateQueue,o!==null&&(e.updateQueue=null,_r(e,o)));break;case 30:break;case 21:break;default:Ut(t,e),wt(e)}}function wt(e){var t=e.flags;if(t&2){try{for(var a,o=e.return;o!==null;){if(_g(o)){a=o;break}o=o.return}if(a==null)throw Error(A(160));switch(a.tag){case 27:var i=a.stateNode,l=Us(e);tn(e,l,i);break;case 5:var r=a.stateNode;a.flags&32&&(hi(r,""),a.flags&=-33);var n=Us(e);tn(e,n,r);break;case 3:case 4:var s=a.stateNode.containerInfo,c=Us(e);hu(e,c,s);break;default:throw Error(A(161))}}catch(g){ie(e,e.return,g)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Mg(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Mg(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function xa(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)xg(e,t.alternate,t),t=t.sibling}function xo(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:no(4,t,t.return),xo(t);break;case 1:fa(t,t.return);var a=t.stateNode;typeof a.componentWillUnmount=="function"&&hg(t,t.return,a),xo(t);break;case 27:ml(t.stateNode);case 26:case 5:fa(t,t.return),xo(t);break;case 22:t.memoizedState===null&&xo(t);break;case 30:xo(t);break;default:xo(t)}e=e.sibling}}function Sa(e,t,a){for(a=a&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var o=t.alternate,i=e,l=t,r=l.flags;switch(l.tag){case 0:case 11:case 15:Sa(i,l,a),Vl(4,l);break;case 1:if(Sa(i,l,a),o=l,i=o.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(c){ie(o,o.return,c)}if(o=l,i=o.updateQueue,i!==null){var n=o.stateNode;try{var s=i.shared.hiddenCallbacks;if(s!==null)for(i.shared.hiddenCallbacks=null,i=0;i<s.length;i++)C0(s[i],n)}catch(c){ie(o,o.return,c)}}a&&r&64&&gg(l),sl(l,l.return);break;case 27:yg(l);case 26:case 5:Sa(i,l,a),a&&o===null&&r&4&&vg(l),sl(l,l.return);break;case 12:Sa(i,l,a);break;case 31:Sa(i,l,a),a&&r&4&&Cg(i,l);break;case 13:Sa(i,l,a),a&&r&4&&Ag(i,l);break;case 22:l.memoizedState===null&&Sa(i,l,a),sl(l,l.return);break;case 30:break;default:Sa(i,l,a)}t=t.sibling}}function gc(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Dl(a))}function hc(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Dl(e))}function oa(e,t,a,o){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Eg(e,t,a,o),t=t.sibling}function Eg(e,t,a,o){var i=t.flags;switch(t.tag){case 0:case 11:case 15:oa(e,t,a,o),i&2048&&Vl(9,t);break;case 1:oa(e,t,a,o);break;case 3:oa(e,t,a,o),i&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Dl(e)));break;case 12:if(i&2048){oa(e,t,a,o),e=t.stateNode;try{var l=t.memoizedProps,r=l.id,n=l.onPostCommit;typeof n=="function"&&n(r,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(s){ie(t,t.return,s)}}else oa(e,t,a,o);break;case 31:oa(e,t,a,o);break;case 13:oa(e,t,a,o);break;case 23:break;case 22:l=t.stateNode,r=t.alternate,t.memoizedState!==null?l._visibility&2?oa(e,t,a,o):ul(e,t):l._visibility&2?oa(e,t,a,o):(l._visibility|=2,Ko(e,t,a,o,(t.subtreeFlags&10256)!==0||!1)),i&2048&&gc(r,t);break;case 24:oa(e,t,a,o),i&2048&&hc(t.alternate,t);break;default:oa(e,t,a,o)}}function Ko(e,t,a,o,i){for(i=i&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var l=e,r=t,n=a,s=o,c=r.flags;switch(r.tag){case 0:case 11:case 15:Ko(l,r,n,s,i),Vl(8,r);break;case 23:break;case 22:var g=r.stateNode;r.memoizedState!==null?g._visibility&2?Ko(l,r,n,s,i):ul(l,r):(g._visibility|=2,Ko(l,r,n,s,i)),i&&c&2048&&gc(r.alternate,r);break;case 24:Ko(l,r,n,s,i),i&&c&2048&&hc(r.alternate,r);break;default:Ko(l,r,n,s,i)}t=t.sibling}}function ul(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,o=t,i=o.flags;switch(o.tag){case 22:ul(a,o),i&2048&&gc(o.alternate,o);break;case 24:ul(a,o),i&2048&&hc(o.alternate,o);break;default:ul(a,o)}t=t.sibling}}var $i=8192;function jo(e,t,a){if(e.subtreeFlags&$i)for(e=e.child;e!==null;)Ug(e,t,a),e=e.sibling}function Ug(e,t,a){switch(e.tag){case 26:jo(e,t,a),e.flags&$i&&e.memoizedState!==null&&O_(a,ia,e.memoizedState,e.memoizedProps);break;case 5:jo(e,t,a);break;case 3:case 4:var o=ia;ia=cn(e.stateNode.containerInfo),jo(e,t,a),ia=o;break;case 22:e.memoizedState===null&&(o=e.alternate,o!==null&&o.memoizedState!==null?(o=$i,$i=16777216,jo(e,t,a),$i=o):jo(e,t,a));break;default:jo(e,t,a)}}function wg(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function ji(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var o=t[a];et=o,zg(o,e)}wg(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Rg(e),e=e.sibling}function Rg(e){switch(e.tag){case 0:case 11:case 15:ji(e),e.flags&2048&&no(9,e,e.return);break;case 3:ji(e);break;case 12:ji(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Tr(e)):ji(e);break;default:ji(e)}}function Tr(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var o=t[a];et=o,zg(o,e)}wg(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:no(8,t,t.return),Tr(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,Tr(t));break;default:Tr(t)}e=e.sibling}}function zg(e,t){for(;et!==null;){var a=et;switch(a.tag){case 0:case 11:case 15:no(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var o=a.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:Dl(a.memoizedState.cache)}if(o=a.child,o!==null)o.return=a,et=o;else e:for(a=e;et!==null;){o=et;var i=o.sibling,l=o.return;if(Sg(o),o===a){et=null;break e}if(i!==null){i.return=l,et=i;break e}et=l}}}var Z2={getCacheForType:function(e){var t=mt(qe),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a},cacheSignal:function(){return mt(qe).controller.signal}},W2=typeof WeakMap=="function"?WeakMap:Map,te=0,se=null,L=null,K=0,oe=0,Vt=null,Ka=!1,wi=!1,vc=!1,Ta=0,we=0,so=0,Bo=0,_c=0,Gt=0,xi=0,cl=null,zt=null,vu=!1,Mn=0,Og=0,an=1/0,on=null,eo=null,Ie=0,to=null,Si=null,wa=0,_u=0,yu=null,Dg=null,fl=0,xu=null;function qt(){return(te&2)!==0&&K!==0?K&-K:G.T!==null?xc():qd()}function Tg(){if(Gt===0)if((K&536870912)===0||I){var e=sr;sr<<=1,(sr&3932160)===0&&(sr=262144),Gt=e}else Gt=536870912;return e=Xt.current,e!==null&&(e.flags|=32),Gt}function Ot(e,t,a){(e===se&&(oe===2||oe===9)||e.cancelPendingCommit!==null)&&(bi(e,0),Ia(e,K,Gt,!1)),Rl(e,a),((te&2)===0||e!==se)&&(e===se&&((te&2)===0&&(Bo|=a),we===4&&Ia(e,K,Gt,!1)),da(e))}function Vg(e,t,a){if((te&6)!==0)throw Error(A(327));var o=!a&&(t&127)===0&&(t&e.expiredLanes)===0||wl(e,t),i=o?$2(e,t):Rs(e,t,!0),l=o;do{if(i===0){wi&&!o&&Ia(e,t,0,!1);break}else{if(a=e.current.alternate,l&&!J2(a)){i=Rs(e,t,!1),l=!1;continue}if(i===2){if(l=t,e.errorRecoveryDisabledLanes&l)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;e:{var n=e;i=cl;var s=n.current.memoizedState.isDehydrated;if(s&&(bi(n,r).flags|=256),r=Rs(n,r,!1),r!==2){if(vc&&!s){n.errorRecoveryDisabledLanes|=l,Bo|=l,i=4;break e}l=zt,zt=i,l!==null&&(zt===null?zt=l:zt.push.apply(zt,l))}i=r}if(l=!1,i!==2)continue}}if(i===1){bi(e,0),Ia(e,t,0,!0);break}e:{switch(o=e,l=i,l){case 0:case 1:throw Error(A(345));case 4:if((t&4194048)!==t)break;case 6:Ia(o,t,Gt,!Ka);break e;case 2:zt=null;break;case 3:case 5:break;default:throw Error(A(329))}if((t&62914560)===t&&(i=Mn+300-Nt(),10<i)){if(Ia(o,t,Gt,!Ka),gn(o,0,!0)!==0)break e;wa=t,o.timeoutHandle=th($p.bind(null,o,a,zt,on,vu,t,Gt,Bo,xi,Ka,l,"Throttled",-0,0),i);break e}$p(o,a,zt,on,vu,t,Gt,Bo,xi,Ka,l,null,-0,0)}}break}while(!0);da(e)}function $p(e,t,a,o,i,l,r,n,s,c,g,p,m,h){if(e.timeoutHandle=-1,p=t.subtreeFlags,p&8192||(p&16785408)===16785408){p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ba},Ug(t,l,p);var x=(l&62914560)===l?Mn-Nt():(l&4194048)===l?Og-Nt():0;if(x=D_(p,x),x!==null){wa=l,e.cancelPendingCommit=x(td.bind(null,e,t,l,a,o,i,r,n,s,g,p,null,m,h)),Ia(e,l,r,!c);return}}td(e,t,l,a,o,i,r,n,s)}function J2(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var o=0;o<a.length;o++){var i=a[o],l=i.getSnapshot;i=i.value;try{if(!Ht(l(),i))return!1}catch{return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Ia(e,t,a,o){t&=~_c,t&=~Bo,e.suspendedLanes|=t,e.pingedLanes&=~t,o&&(e.warmLanes|=t),o=e.expirationTimes;for(var i=t;0<i;){var l=31-Qt(i),r=1<<l;o[l]=-1,i&=~r}a!==0&&Nd(e,a,t)}function En(){return(te&6)===0?(Yl(0,!1),!1):!0}function yc(){if(L!==null){if(oe===0)var e=L.return;else e=L,Ma=Vo=null,ic(e),fi=null,yl=0,e=L;for(;e!==null;)dg(e.alternate,e),e=e.return;L=null}}function bi(e,t){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,g_(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),wa=0,yc(),se=e,L=a=Ea(e.current,null),K=t,oe=0,Vt=null,Ka=!1,wi=wl(e,t),vc=!1,xi=Gt=_c=Bo=so=we=0,zt=cl=null,vu=!1,(t&8)!==0&&(t|=t&32);var o=e.entangledLanes;if(o!==0)for(e=e.entanglements,o&=t;0<o;){var i=31-Qt(o),l=1<<i;t|=e[i],o&=~l}return Ta=t,yn(),a}function Yg(e,t){Q=null,G.H=Sl,t===Ui||t===Sn?(t=zp(),oe=3):t===Ju?(t=zp(),oe=4):oe=t===pc?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Vt=t,L===null&&(we=1,$r(e,Jt(t,e.current)))}function kg(){var e=Xt.current;return e===null?!0:(K&4194048)===K?$t===null:(K&62914560)===K||(K&536870912)!==0?e===$t:!1}function Gg(){var e=G.H;return G.H=Sl,e===null?Sl:e}function Ng(){var e=G.A;return G.A=Z2,e}function ln(){we=4,Ka||(K&4194048)!==K&&Xt.current!==null||(wi=!0),(so&134217727)===0&&(Bo&134217727)===0||se===null||Ia(se,K,Gt,!1)}function Rs(e,t,a){var o=te;te|=2;var i=Gg(),l=Ng();(se!==e||K!==t)&&(on=null,bi(e,t)),t=!1;var r=we;e:do try{if(oe!==0&&L!==null){var n=L,s=Vt;switch(oe){case 8:yc(),r=6;break e;case 3:case 2:case 9:case 6:Xt.current===null&&(t=!0);var c=oe;if(oe=0,Vt=null,ri(e,n,s,c),a&&wi){r=0;break e}break;default:c=oe,oe=0,Vt=null,ri(e,n,s,c)}}P2(),r=we;break}catch(g){Yg(e,g)}while(!0);return t&&e.shellSuspendCounter++,Ma=Vo=null,te=o,G.H=i,G.A=l,L===null&&(se=null,K=0,yn()),r}function P2(){for(;L!==null;)Fg(L)}function $2(e,t){var a=te;te|=2;var o=Gg(),i=Ng();se!==e||K!==t?(on=null,an=Nt()+500,bi(e,t)):wi=wl(e,t);e:do try{if(oe!==0&&L!==null){t=L;var l=Vt;t:switch(oe){case 1:oe=0,Vt=null,ri(e,t,l,1);break;case 2:case 9:if(Rp(l)){oe=0,Vt=null,ed(t);break}t=function(){oe!==2&&oe!==9||se!==e||(oe=7),da(e)},l.then(t,t);break e;case 3:oe=7;break e;case 4:oe=5;break e;case 7:Rp(l)?(oe=0,Vt=null,ed(t)):(oe=0,Vt=null,ri(e,t,l,7));break;case 5:var r=null;switch(L.tag){case 26:r=L.memoizedState;case 5:case 27:var n=L;if(r?rh(r):n.stateNode.complete){oe=0,Vt=null;var s=n.sibling;if(s!==null)L=s;else{var c=n.return;c!==null?(L=c,Un(c)):L=null}break t}}oe=0,Vt=null,ri(e,t,l,5);break;case 6:oe=0,Vt=null,ri(e,t,l,6);break;case 8:yc(),we=6;break e;default:throw Error(A(462))}}e_();break}catch(g){Yg(e,g)}while(!0);return Ma=Vo=null,G.H=o,G.A=i,te=a,L!==null?0:(se=null,K=0,yn(),we)}function e_(){for(;L!==null&&!C1();)Fg(L)}function Fg(e){var t=pg(e.alternate,e,Ta);e.memoizedProps=e.pendingProps,t===null?Un(e):L=t}function ed(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=Kp(a,t,t.pendingProps,t.type,void 0,K);break;case 11:t=Kp(a,t,t.pendingProps,t.type.render,t.ref,K);break;case 5:ic(t);default:dg(a,t),t=L=d0(t,Ta),t=pg(a,t,Ta)}e.memoizedProps=e.pendingProps,t===null?Un(e):L=t}function ri(e,t,a,o){Ma=Vo=null,ic(t),fi=null,yl=0;var i=t.return;try{if(q2(e,i,t,a,K)){we=1,$r(e,Jt(a,e.current)),L=null;return}}catch(l){if(i!==null)throw L=i,l;we=1,$r(e,Jt(a,e.current)),L=null;return}t.flags&32768?(I||o===1?e=!0:wi||(K&536870912)!==0?e=!1:(Ka=e=!0,(o===2||o===9||o===3||o===6)&&(o=Xt.current,o!==null&&o.tag===13&&(o.flags|=16384))),Qg(t,e)):Un(t)}function Un(e){var t=e;do{if((t.flags&32768)!==0){Qg(t,Ka);return}e=t.return;var a=L2(t.alternate,t,Ta);if(a!==null){L=a;return}if(t=t.sibling,t!==null){L=t;return}L=t=e}while(t!==null);we===0&&(we=5)}function Qg(e,t){do{var a=j2(e.alternate,e);if(a!==null){a.flags&=32767,L=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){L=e;return}L=e=a}while(e!==null);we=6,L=null}function td(e,t,a,o,i,l,r,n,s){e.cancelPendingCommit=null;do wn();while(Ie!==0);if((te&6)!==0)throw Error(A(327));if(t!==null){if(t===e.current)throw Error(A(177));if(l=t.lanes|t.childLanes,l|=Xu,D1(e,a,l,r,n,s),e===se&&(L=se=null,K=0),Si=t,to=e,wa=a,_u=l,yu=i,Dg=o,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,i_(qr,function(){return jg(),null})):(e.callbackNode=null,e.callbackPriority=0),o=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||o){o=G.T,G.T=null,i=ae.p,ae.p=2,r=te,te|=4;try{K2(e,t,a)}finally{te=r,ae.p=i,G.T=o}}Ie=1,qg(),Hg(),Xg()}}function qg(){if(Ie===1){Ie=0;var e=to,t=Si,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=G.T,G.T=null;var o=ae.p;ae.p=2;var i=te;te|=4;try{Bg(t,e);var l=Au,r=r0(e.containerInfo),n=l.focusedElem,s=l.selectionRange;if(r!==n&&n&&n.ownerDocument&&l0(n.ownerDocument.documentElement,n)){if(s!==null&&Hu(n)){var c=s.start,g=s.end;if(g===void 0&&(g=c),"selectionStart"in n)n.selectionStart=c,n.selectionEnd=Math.min(g,n.value.length);else{var p=n.ownerDocument||document,m=p&&p.defaultView||window;if(m.getSelection){var h=m.getSelection(),x=n.textContent.length,y=Math.min(s.start,x),v=s.end===void 0?y:Math.min(s.end,x);!h.extend&&y>v&&(r=v,v=y,y=r);var u=Cp(n,y),f=Cp(n,v);if(u&&f&&(h.rangeCount!==1||h.anchorNode!==u.node||h.anchorOffset!==u.offset||h.focusNode!==f.node||h.focusOffset!==f.offset)){var d=p.createRange();d.setStart(u.node,u.offset),h.removeAllRanges(),y>v?(h.addRange(d),h.extend(f.node,f.offset)):(d.setEnd(f.node,f.offset),h.addRange(d))}}}}for(p=[],h=n;h=h.parentNode;)h.nodeType===1&&p.push({element:h,left:h.scrollLeft,top:h.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<p.length;n++){var _=p[n];_.element.scrollLeft=_.left,_.element.scrollTop=_.top}}pn=!!Cu,Au=Cu=null}finally{te=i,ae.p=o,G.T=a}}e.current=t,Ie=2}}function Hg(){if(Ie===2){Ie=0;var e=to,t=Si,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=G.T,G.T=null;var o=ae.p;ae.p=2;var i=te;te|=4;try{xg(e,t.alternate,t)}finally{te=i,ae.p=o,G.T=a}}Ie=3}}function Xg(){if(Ie===4||Ie===3){Ie=0,A1();var e=to,t=Si,a=wa,o=Dg;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?Ie=5:(Ie=0,Si=to=null,Lg(e,e.pendingLanes));var i=e.pendingLanes;if(i===0&&(eo=null),Yu(a),t=t.stateNode,Ft&&typeof Ft.onCommitFiberRoot=="function")try{Ft.onCommitFiberRoot(Ul,t,void 0,(t.current.flags&128)===128)}catch{}if(o!==null){t=G.T,i=ae.p,ae.p=2,G.T=null;try{for(var l=e.onRecoverableError,r=0;r<o.length;r++){var n=o[r];l(n.value,{componentStack:n.stack})}}finally{G.T=t,ae.p=i}}(wa&3)!==0&&wn(),da(e),i=e.pendingLanes,(a&261930)!==0&&(i&42)!==0?e===xu?fl++:(fl=0,xu=e):fl=0,Yl(0,!1)}}function Lg(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Dl(t)))}function wn(){return qg(),Hg(),Xg(),jg()}function jg(){if(Ie!==5)return!1;var e=to,t=_u;_u=0;var a=Yu(wa),o=G.T,i=ae.p;try{ae.p=32>a?32:a,G.T=null,a=yu,yu=null;var l=to,r=wa;if(Ie=0,Si=to=null,wa=0,(te&6)!==0)throw Error(A(331));var n=te;if(te|=4,Rg(l.current),Eg(l,l.current,r,a),te=n,Yl(0,!1),Ft&&typeof Ft.onPostCommitFiberRoot=="function")try{Ft.onPostCommitFiberRoot(Ul,l)}catch{}return!0}finally{ae.p=i,G.T=o,Lg(e,t)}}function ad(e,t,a){t=Jt(a,t),t=pu(e.stateNode,t,2),e=$a(e,t,2),e!==null&&(Rl(e,2),da(e))}function ie(e,t,a){if(e.tag===3)ad(e,e,a);else for(;t!==null;){if(t.tag===3){ad(t,e,a);break}else if(t.tag===1){var o=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(eo===null||!eo.has(o))){e=Jt(a,e),a=ng(2),o=$a(t,a,2),o!==null&&(sg(a,o,t,e),Rl(o,2),da(o));break}}t=t.return}}function zs(e,t,a){var o=e.pingCache;if(o===null){o=e.pingCache=new W2;var i=new Set;o.set(t,i)}else i=o.get(t),i===void 0&&(i=new Set,o.set(t,i));i.has(a)||(vc=!0,i.add(a),e=t_.bind(null,e,t,a),t.then(e,e))}function t_(e,t,a){var o=e.pingCache;o!==null&&o.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,se===e&&(K&a)===a&&(we===4||we===3&&(K&62914560)===K&&300>Nt()-Mn?(te&2)===0&&bi(e,0):_c|=a,xi===K&&(xi=0)),da(e)}function Kg(e,t){t===0&&(t=Gd()),e=To(e,t),e!==null&&(Rl(e,t),da(e))}function a_(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),Kg(e,a)}function o_(e,t){var a=0;switch(e.tag){case 31:case 13:var o=e.stateNode,i=e.memoizedState;i!==null&&(a=i.retryLane);break;case 19:o=e.stateNode;break;case 22:o=e.stateNode._retryCache;break;default:throw Error(A(314))}o!==null&&o.delete(t),Kg(e,a)}function i_(e,t){return Tu(e,t)}var rn=null,Io=null,Su=!1,nn=!1,Os=!1,Za=0;function da(e){e!==Io&&e.next===null&&(Io===null?rn=Io=e:Io=Io.next=e),nn=!0,Su||(Su=!0,r_())}function Yl(e,t){if(!Os&&nn){Os=!0;do for(var a=!1,o=rn;o!==null;){if(!t)if(e!==0){var i=o.pendingLanes;if(i===0)var l=0;else{var r=o.suspendedLanes,n=o.pingedLanes;l=(1<<31-Qt(42|e)+1)-1,l&=i&~(r&~n),l=l&201326741?l&201326741|1:l?l|2:0}l!==0&&(a=!0,od(o,l))}else l=K,l=gn(o,o===se?l:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(l&3)===0||wl(o,l)||(a=!0,od(o,l));o=o.next}while(a);Os=!1}}function l_(){Ig()}function Ig(){nn=Su=!1;var e=0;Za!==0&&d_()&&(e=Za);for(var t=Nt(),a=null,o=rn;o!==null;){var i=o.next,l=Zg(o,t);l===0?(o.next=null,a===null?rn=i:a.next=i,i===null&&(Io=a)):(a=o,(e!==0||(l&3)!==0)&&(nn=!0)),o=i}Ie!==0&&Ie!==5||Yl(e,!1),Za!==0&&(Za=0)}function Zg(e,t){for(var a=e.suspendedLanes,o=e.pingedLanes,i=e.expirationTimes,l=e.pendingLanes&-62914561;0<l;){var r=31-Qt(l),n=1<<r,s=i[r];s===-1?((n&a)===0||(n&o)!==0)&&(i[r]=O1(n,t)):s<=t&&(e.expiredLanes|=n),l&=~n}if(t=se,a=K,a=gn(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o=e.callbackNode,a===0||e===t&&(oe===2||oe===9)||e.cancelPendingCommit!==null)return o!==null&&o!==null&&ns(o),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||wl(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(o!==null&&ns(o),Yu(a)){case 2:case 8:a=Yd;break;case 32:a=qr;break;case 268435456:a=kd;break;default:a=qr}return o=Wg.bind(null,e),a=Tu(a,o),e.callbackPriority=t,e.callbackNode=a,t}return o!==null&&o!==null&&ns(o),e.callbackPriority=2,e.callbackNode=null,2}function Wg(e,t){if(Ie!==0&&Ie!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(wn()&&e.callbackNode!==a)return null;var o=K;return o=gn(e,e===se?o:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o===0?null:(Vg(e,o,t),Zg(e,Nt()),e.callbackNode!=null&&e.callbackNode===a?Wg.bind(null,e):null)}function od(e,t){if(wn())return null;Vg(e,t,!0)}function r_(){h_(function(){(te&6)!==0?Tu(Vd,l_):Ig()})}function xc(){if(Za===0){var e=vi;e===0&&(e=nr,nr<<=1,(nr&261888)===0&&(nr=256)),Za=e}return Za}function id(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Br(""+e)}function ld(e,t){var a=t.ownerDocument.createElement("input");return a.name=t.name,a.value=t.value,e.id&&a.setAttribute("form",e.id),t.parentNode.insertBefore(a,t),e=new FormData(e),a.parentNode.removeChild(a),e}function n_(e,t,a,o,i){if(t==="submit"&&a&&a.stateNode===i){var l=id((i[Dt]||null).action),r=o.submitter;r&&(t=(t=r[Dt]||null)?id(t.formAction):r.getAttribute("formAction"),t!==null&&(l=t,r=null));var n=new hn("action","action",null,o,i);e.push({event:n,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(Za!==0){var s=r?ld(i,r):new FormData(i);fu(a,{pending:!0,data:s,method:i.method,action:l},null,s)}}else typeof l=="function"&&(n.preventDefault(),s=r?ld(i,r):new FormData(i),fu(a,{pending:!0,data:s,method:i.method,action:l},l,s))},currentTarget:i}]})}}for(yr=0;yr<$s.length;yr++)xr=$s[yr],rd=xr.toLowerCase(),nd=xr[0].toUpperCase()+xr.slice(1),la(rd,"on"+nd);var xr,rd,nd,yr;la(s0,"onAnimationEnd");la(u0,"onAnimationIteration");la(c0,"onAnimationStart");la("dblclick","onDoubleClick");la("focusin","onFocus");la("focusout","onBlur");la(B2,"onTransitionRun");la(M2,"onTransitionStart");la(E2,"onTransitionCancel");la(f0,"onTransitionEnd");gi("onMouseEnter",["mouseout","mouseover"]);gi("onMouseLeave",["mouseout","mouseover"]);gi("onPointerEnter",["pointerout","pointerover"]);gi("onPointerLeave",["pointerout","pointerover"]);zo("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));zo("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));zo("onBeforeInput",["compositionend","keypress","textInput","paste"]);zo("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));zo("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));zo("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var bl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),s_=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(bl));function Jg(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var o=e[a],i=o.event;o=o.listeners;e:{var l=void 0;if(t)for(var r=o.length-1;0<=r;r--){var n=o[r],s=n.instance,c=n.currentTarget;if(n=n.listener,s!==l&&i.isPropagationStopped())break e;l=n,i.currentTarget=c;try{l(i)}catch(g){Xr(g)}i.currentTarget=null,l=s}else for(r=0;r<o.length;r++){if(n=o[r],s=n.instance,c=n.currentTarget,n=n.listener,s!==l&&i.isPropagationStopped())break e;l=n,i.currentTarget=c;try{l(i)}catch(g){Xr(g)}i.currentTarget=null,l=s}}}}function X(e,t){var a=t[Ls];a===void 0&&(a=t[Ls]=new Set);var o=e+"__bubble";a.has(o)||(Pg(t,e,2,!1),a.add(o))}function Ds(e,t,a){var o=0;t&&(o|=4),Pg(a,e,o,t)}var Sr="_reactListening"+Math.random().toString(36).slice(2);function Sc(e){if(!e[Sr]){e[Sr]=!0,Hd.forEach(function(a){a!=="selectionchange"&&(s_.has(a)||Ds(a,!1,e),Ds(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Sr]||(t[Sr]=!0,Ds("selectionchange",!1,t))}}function Pg(e,t,a,o){switch(fh(t)){case 2:var i=Y_;break;case 8:i=k_;break;default:i=Bc}a=i.bind(null,t,a,e),i=void 0,!Ws||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),o?i!==void 0?e.addEventListener(t,a,{capture:!0,passive:i}):e.addEventListener(t,a,!0):i!==void 0?e.addEventListener(t,a,{passive:i}):e.addEventListener(t,a,!1)}function Ts(e,t,a,o,i){var l=o;if((t&1)===0&&(t&2)===0&&o!==null)e:for(;;){if(o===null)return;var r=o.tag;if(r===3||r===4){var n=o.stateNode.containerInfo;if(n===i)break;if(r===4)for(r=o.return;r!==null;){var s=r.tag;if((s===3||s===4)&&r.stateNode.containerInfo===i)return;r=r.return}for(;n!==null;){if(r=Jo(n),r===null)return;if(s=r.tag,s===5||s===6||s===26||s===27){o=l=r;continue e}n=n.parentNode}}o=o.return}Jd(function(){var c=l,g=Nu(a),p=[];e:{var m=m0.get(e);if(m!==void 0){var h=hn,x=e;switch(e){case"keypress":if(Er(a)===0)break e;case"keydown":case"keyup":h=o2;break;case"focusin":x="focus",h=ms;break;case"focusout":x="blur",h=ms;break;case"beforeblur":case"afterblur":h=ms;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=dp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=L1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=r2;break;case s0:case u0:case c0:h=I1;break;case f0:h=s2;break;case"scroll":case"scrollend":h=H1;break;case"wheel":h=c2;break;case"copy":case"cut":case"paste":h=W1;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=hp;break;case"toggle":case"beforetoggle":h=m2}var y=(t&4)!==0,v=!y&&(e==="scroll"||e==="scrollend"),u=y?m!==null?m+"Capture":null:m;y=[];for(var f=c,d;f!==null;){var _=f;if(d=_.stateNode,_=_.tag,_!==5&&_!==26&&_!==27||d===null||u===null||(_=dl(f,u),_!=null&&y.push(Cl(f,_,d))),v)break;f=f.return}0<y.length&&(m=new h(m,x,null,a,g),p.push({event:m,listeners:y}))}}if((t&7)===0){e:{if(m=e==="mouseover"||e==="pointerover",h=e==="mouseout"||e==="pointerout",m&&a!==Zs&&(x=a.relatedTarget||a.fromElement)&&(Jo(x)||x[Bi]))break e;if((h||m)&&(m=g.window===g?g:(m=g.ownerDocument)?m.defaultView||m.parentWindow:window,h?(x=a.relatedTarget||a.toElement,h=c,x=x?Jo(x):null,x!==null&&(v=El(x),y=x.tag,x!==v||y!==5&&y!==27&&y!==6)&&(x=null)):(h=null,x=c),h!==x)){if(y=dp,_="onMouseLeave",u="onMouseEnter",f="mouse",(e==="pointerout"||e==="pointerover")&&(y=hp,_="onPointerLeave",u="onPointerEnter",f="pointer"),v=h==null?m:Ji(h),d=x==null?m:Ji(x),m=new y(_,f+"leave",h,a,g),m.target=v,m.relatedTarget=d,_=null,Jo(g)===c&&(y=new y(u,f+"enter",x,a,g),y.target=d,y.relatedTarget=v,_=y),v=_,h&&x)t:{for(y=u_,u=h,f=x,d=0,_=u;_;_=y(_))d++;_=0;for(var C=f;C;C=y(C))_++;for(;0<d-_;)u=y(u),d--;for(;0<_-d;)f=y(f),_--;for(;d--;){if(u===f||f!==null&&u===f.alternate){y=u;break t}u=y(u),f=y(f)}y=null}else y=null;h!==null&&sd(p,m,h,y,!1),x!==null&&v!==null&&sd(p,v,x,y,!0)}}e:{if(m=c?Ji(c):window,h=m.nodeName&&m.nodeName.toLowerCase(),h==="select"||h==="input"&&m.type==="file")var B=xp;else if(yp(m))if(o0)B=b2;else{B=x2;var S=y2}else h=m.nodeName,!h||h.toLowerCase()!=="input"||m.type!=="checkbox"&&m.type!=="radio"?c&&Gu(c.elementType)&&(B=xp):B=S2;if(B&&(B=B(e,c))){a0(p,B,a,g);break e}S&&S(e,m,c),e==="focusout"&&c&&m.type==="number"&&c.memoizedProps.value!=null&&Is(m,"number",m.value)}switch(S=c?Ji(c):window,e){case"focusin":(yp(S)||S.contentEditable==="true")&&(ei=S,Js=c,al=null);break;case"focusout":al=Js=ei=null;break;case"mousedown":Ps=!0;break;case"contextmenu":case"mouseup":case"dragend":Ps=!1,Ap(p,a,g);break;case"selectionchange":if(A2)break;case"keydown":case"keyup":Ap(p,a,g)}var b;if(qu)e:{switch(e){case"compositionstart":var U="onCompositionStart";break e;case"compositionend":U="onCompositionEnd";break e;case"compositionupdate":U="onCompositionUpdate";break e}U=void 0}else $o?e0(e,a)&&(U="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(U="onCompositionStart");U&&($d&&a.locale!=="ko"&&($o||U!=="onCompositionStart"?U==="onCompositionEnd"&&$o&&(b=Pd()):(ja=g,Fu="value"in ja?ja.value:ja.textContent,$o=!0)),S=sn(c,U),0<S.length&&(U=new gp(U,e,null,a,g),p.push({event:U,listeners:S}),b?U.data=b:(b=t0(a),b!==null&&(U.data=b)))),(b=d2?g2(e,a):h2(e,a))&&(U=sn(c,"onBeforeInput"),0<U.length&&(S=new gp("onBeforeInput","beforeinput",null,a,g),p.push({event:S,listeners:U}),S.data=b)),n_(p,e,c,a,g)}Jg(p,t)})}function Cl(e,t,a){return{instance:e,listener:t,currentTarget:a}}function sn(e,t){for(var a=t+"Capture",o=[];e!==null;){var i=e,l=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||l===null||(i=dl(e,a),i!=null&&o.unshift(Cl(e,i,l)),i=dl(e,t),i!=null&&o.push(Cl(e,i,l))),e.tag===3)return o;e=e.return}return[]}function u_(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function sd(e,t,a,o,i){for(var l=t._reactName,r=[];a!==null&&a!==o;){var n=a,s=n.alternate,c=n.stateNode;if(n=n.tag,s!==null&&s===o)break;n!==5&&n!==26&&n!==27||c===null||(s=c,i?(c=dl(a,l),c!=null&&r.unshift(Cl(a,c,s))):i||(c=dl(a,l),c!=null&&r.push(Cl(a,c,s)))),a=a.return}r.length!==0&&e.push({event:t,listeners:r})}var c_=/\r\n?/g,f_=/\u0000|\uFFFD/g;function ud(e){return(typeof e=="string"?e:""+e).replace(c_,`
`).replace(f_,"")}function $g(e,t){return t=ud(t),ud(e)===t}function re(e,t,a,o,i,l){switch(a){case"children":typeof o=="string"?t==="body"||t==="textarea"&&o===""||hi(e,o):(typeof o=="number"||typeof o=="bigint")&&t!=="body"&&hi(e,""+o);break;case"className":cr(e,"class",o);break;case"tabIndex":cr(e,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":cr(e,a,o);break;case"style":Wd(e,o,l);break;case"data":if(t!=="object"){cr(e,"data",o);break}case"src":case"href":if(o===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(a);break}o=Br(""+o),e.setAttribute(a,o);break;case"action":case"formAction":if(typeof o=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof l=="function"&&(a==="formAction"?(t!=="input"&&re(e,t,"name",i.name,i,null),re(e,t,"formEncType",i.formEncType,i,null),re(e,t,"formMethod",i.formMethod,i,null),re(e,t,"formTarget",i.formTarget,i,null)):(re(e,t,"encType",i.encType,i,null),re(e,t,"method",i.method,i,null),re(e,t,"target",i.target,i,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(a);break}o=Br(""+o),e.setAttribute(a,o);break;case"onClick":o!=null&&(e.onclick=Ba);break;case"onScroll":o!=null&&X("scroll",e);break;case"onScrollEnd":o!=null&&X("scrollend",e);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(A(61));if(a=o.__html,a!=null){if(i.children!=null)throw Error(A(60));e.innerHTML=a}}break;case"multiple":e.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":e.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){e.removeAttribute("xlink:href");break}a=Br(""+o),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,""+o):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":o===!0?e.setAttribute(a,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,o):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?e.setAttribute(a,o):e.removeAttribute(a);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?e.removeAttribute(a):e.setAttribute(a,o);break;case"popover":X("beforetoggle",e),X("toggle",e),Ar(e,"popover",o);break;case"xlinkActuate":va(e,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":va(e,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":va(e,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":va(e,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":va(e,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":va(e,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":va(e,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":va(e,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":va(e,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":Ar(e,"is",o);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=Q1.get(a)||a,Ar(e,a,o))}}function bu(e,t,a,o,i,l){switch(a){case"style":Wd(e,o,l);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(A(61));if(a=o.__html,a!=null){if(i.children!=null)throw Error(A(60));e.innerHTML=a}}break;case"children":typeof o=="string"?hi(e,o):(typeof o=="number"||typeof o=="bigint")&&hi(e,""+o);break;case"onScroll":o!=null&&X("scroll",e);break;case"onScrollEnd":o!=null&&X("scrollend",e);break;case"onClick":o!=null&&(e.onclick=Ba);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Xd.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(i=a.endsWith("Capture"),t=a.slice(2,i?a.length-7:void 0),l=e[Dt]||null,l=l!=null?l[a]:null,typeof l=="function"&&e.removeEventListener(t,l,i),typeof o=="function")){typeof l!="function"&&l!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(t,o,i);break e}a in e?e[a]=o:o===!0?e.setAttribute(a,""):Ar(e,a,o)}}}function pt(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":X("error",e),X("load",e);var o=!1,i=!1,l;for(l in a)if(a.hasOwnProperty(l)){var r=a[l];if(r!=null)switch(l){case"src":o=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(A(137,t));default:re(e,t,l,r,a,null)}}i&&re(e,t,"srcSet",a.srcSet,a,null),o&&re(e,t,"src",a.src,a,null);return;case"input":X("invalid",e);var n=l=r=i=null,s=null,c=null;for(o in a)if(a.hasOwnProperty(o)){var g=a[o];if(g!=null)switch(o){case"name":i=g;break;case"type":r=g;break;case"checked":s=g;break;case"defaultChecked":c=g;break;case"value":l=g;break;case"defaultValue":n=g;break;case"children":case"dangerouslySetInnerHTML":if(g!=null)throw Error(A(137,t));break;default:re(e,t,o,g,a,null)}}Kd(e,l,n,s,c,r,i,!1);return;case"select":X("invalid",e),o=r=l=null;for(i in a)if(a.hasOwnProperty(i)&&(n=a[i],n!=null))switch(i){case"value":l=n;break;case"defaultValue":r=n;break;case"multiple":o=n;default:re(e,t,i,n,a,null)}t=l,a=r,e.multiple=!!o,t!=null?si(e,!!o,t,!1):a!=null&&si(e,!!o,a,!0);return;case"textarea":X("invalid",e),l=i=o=null;for(r in a)if(a.hasOwnProperty(r)&&(n=a[r],n!=null))switch(r){case"value":o=n;break;case"defaultValue":i=n;break;case"children":l=n;break;case"dangerouslySetInnerHTML":if(n!=null)throw Error(A(91));break;default:re(e,t,r,n,a,null)}Zd(e,o,i,l);return;case"option":for(s in a)if(a.hasOwnProperty(s)&&(o=a[s],o!=null))switch(s){case"selected":e.selected=o&&typeof o!="function"&&typeof o!="symbol";break;default:re(e,t,s,o,a,null)}return;case"dialog":X("beforetoggle",e),X("toggle",e),X("cancel",e),X("close",e);break;case"iframe":case"object":X("load",e);break;case"video":case"audio":for(o=0;o<bl.length;o++)X(bl[o],e);break;case"image":X("error",e),X("load",e);break;case"details":X("toggle",e);break;case"embed":case"source":case"link":X("error",e),X("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in a)if(a.hasOwnProperty(c)&&(o=a[c],o!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(A(137,t));default:re(e,t,c,o,a,null)}return;default:if(Gu(t)){for(g in a)a.hasOwnProperty(g)&&(o=a[g],o!==void 0&&bu(e,t,g,o,a,void 0));return}}for(n in a)a.hasOwnProperty(n)&&(o=a[n],o!=null&&re(e,t,n,o,a,null))}function m_(e,t,a,o){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,l=null,r=null,n=null,s=null,c=null,g=null;for(h in a){var p=a[h];if(a.hasOwnProperty(h)&&p!=null)switch(h){case"checked":break;case"value":break;case"defaultValue":s=p;default:o.hasOwnProperty(h)||re(e,t,h,null,o,p)}}for(var m in o){var h=o[m];if(p=a[m],o.hasOwnProperty(m)&&(h!=null||p!=null))switch(m){case"type":l=h;break;case"name":i=h;break;case"checked":c=h;break;case"defaultChecked":g=h;break;case"value":r=h;break;case"defaultValue":n=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(A(137,t));break;default:h!==p&&re(e,t,m,h,o,p)}}Ks(e,r,n,s,c,g,l,i);return;case"select":h=r=n=m=null;for(l in a)if(s=a[l],a.hasOwnProperty(l)&&s!=null)switch(l){case"value":break;case"multiple":h=s;default:o.hasOwnProperty(l)||re(e,t,l,null,o,s)}for(i in o)if(l=o[i],s=a[i],o.hasOwnProperty(i)&&(l!=null||s!=null))switch(i){case"value":m=l;break;case"defaultValue":n=l;break;case"multiple":r=l;default:l!==s&&re(e,t,i,l,o,s)}t=n,a=r,o=h,m!=null?si(e,!!a,m,!1):!!o!=!!a&&(t!=null?si(e,!!a,t,!0):si(e,!!a,a?[]:"",!1));return;case"textarea":h=m=null;for(n in a)if(i=a[n],a.hasOwnProperty(n)&&i!=null&&!o.hasOwnProperty(n))switch(n){case"value":break;case"children":break;default:re(e,t,n,null,o,i)}for(r in o)if(i=o[r],l=a[r],o.hasOwnProperty(r)&&(i!=null||l!=null))switch(r){case"value":m=i;break;case"defaultValue":h=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(A(91));break;default:i!==l&&re(e,t,r,i,o,l)}Id(e,m,h);return;case"option":for(var x in a)if(m=a[x],a.hasOwnProperty(x)&&m!=null&&!o.hasOwnProperty(x))switch(x){case"selected":e.selected=!1;break;default:re(e,t,x,null,o,m)}for(s in o)if(m=o[s],h=a[s],o.hasOwnProperty(s)&&m!==h&&(m!=null||h!=null))switch(s){case"selected":e.selected=m&&typeof m!="function"&&typeof m!="symbol";break;default:re(e,t,s,m,o,h)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var y in a)m=a[y],a.hasOwnProperty(y)&&m!=null&&!o.hasOwnProperty(y)&&re(e,t,y,null,o,m);for(c in o)if(m=o[c],h=a[c],o.hasOwnProperty(c)&&m!==h&&(m!=null||h!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(m!=null)throw Error(A(137,t));break;default:re(e,t,c,m,o,h)}return;default:if(Gu(t)){for(var v in a)m=a[v],a.hasOwnProperty(v)&&m!==void 0&&!o.hasOwnProperty(v)&&bu(e,t,v,void 0,o,m);for(g in o)m=o[g],h=a[g],!o.hasOwnProperty(g)||m===h||m===void 0&&h===void 0||bu(e,t,g,m,o,h);return}}for(var u in a)m=a[u],a.hasOwnProperty(u)&&m!=null&&!o.hasOwnProperty(u)&&re(e,t,u,null,o,m);for(p in o)m=o[p],h=a[p],!o.hasOwnProperty(p)||m===h||m==null&&h==null||re(e,t,p,m,o,h)}function cd(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function p_(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,a=performance.getEntriesByType("resource"),o=0;o<a.length;o++){var i=a[o],l=i.transferSize,r=i.initiatorType,n=i.duration;if(l&&n&&cd(r)){for(r=0,n=i.responseEnd,o+=1;o<a.length;o++){var s=a[o],c=s.startTime;if(c>n)break;var g=s.transferSize,p=s.initiatorType;g&&cd(p)&&(s=s.responseEnd,r+=g*(s<n?1:(n-c)/(s-c)))}if(--o,t+=8*(l+r)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Cu=null,Au=null;function un(e){return e.nodeType===9?e:e.ownerDocument}function fd(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function eh(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Bu(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Vs=null;function d_(){var e=window.event;return e&&e.type==="popstate"?e===Vs?!1:(Vs=e,!0):(Vs=null,!1)}var th=typeof setTimeout=="function"?setTimeout:void 0,g_=typeof clearTimeout=="function"?clearTimeout:void 0,md=typeof Promise=="function"?Promise:void 0,h_=typeof queueMicrotask=="function"?queueMicrotask:typeof md<"u"?function(e){return md.resolve(null).then(e).catch(v_)}:th;function v_(e){setTimeout(function(){throw e})}function co(e){return e==="head"}function pd(e,t){var a=t,o=0;do{var i=a.nextSibling;if(e.removeChild(a),i&&i.nodeType===8)if(a=i.data,a==="/$"||a==="/&"){if(o===0){e.removeChild(i),Ai(t);return}o--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")o++;else if(a==="html")ml(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,ml(a);for(var l=a.firstChild;l;){var r=l.nextSibling,n=l.nodeName;l[zl]||n==="SCRIPT"||n==="STYLE"||n==="LINK"&&l.rel.toLowerCase()==="stylesheet"||a.removeChild(l),l=r}}else a==="body"&&ml(e.ownerDocument.body);a=i}while(a);Ai(t)}function dd(e,t){var a=e;e=0;do{var o=a.nextSibling;if(a.nodeType===1?t?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(t?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),o&&o.nodeType===8)if(a=o.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=o}while(a)}function Mu(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Mu(a),ku(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function __(e,t,a,o){for(;e.nodeType===1;){var i=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!o&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(o){if(!e[zl])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(l=e.getAttribute("rel"),l==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(l!==i.rel||e.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute("title")!==(i.title==null?null:i.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(l=e.getAttribute("src"),(l!==(i.src==null?null:i.src)||e.getAttribute("type")!==(i.type==null?null:i.type)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&l&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var l=i.name==null?null:""+i.name;if(i.type==="hidden"&&e.getAttribute("name")===l)return e}else return e;if(e=ea(e.nextSibling),e===null)break}return null}function y_(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=ea(e.nextSibling),e===null))return null;return e}function ah(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=ea(e.nextSibling),e===null))return null;return e}function Eu(e){return e.data==="$?"||e.data==="$~"}function Uu(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function x_(e,t){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||a.readyState!=="loading")t();else{var o=function(){t(),a.removeEventListener("DOMContentLoaded",o)};a.addEventListener("DOMContentLoaded",o),e._reactRetry=o}}function ea(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var wu=null;function gd(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(t===0)return ea(e.nextSibling);t--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||t++}e=e.nextSibling}return null}function hd(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(t===0)return e;t--}else a!=="/$"&&a!=="/&"||t++}e=e.previousSibling}return null}function oh(e,t,a){switch(t=un(a),e){case"html":if(e=t.documentElement,!e)throw Error(A(452));return e;case"head":if(e=t.head,!e)throw Error(A(453));return e;case"body":if(e=t.body,!e)throw Error(A(454));return e;default:throw Error(A(451))}}function ml(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);ku(e)}var ta=new Map,vd=new Set;function cn(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Va=ae.d;ae.d={f:S_,r:b_,D:C_,C:A_,L:B_,m:M_,X:U_,S:E_,M:w_};function S_(){var e=Va.f(),t=En();return e||t}function b_(e){var t=Mi(e);t!==null&&t.tag===5&&t.type==="form"?W0(t):Va.r(e)}var Ri=typeof document>"u"?null:document;function ih(e,t,a){var o=Ri;if(o&&typeof t=="string"&&t){var i=Wt(t);i='link[rel="'+e+'"][href="'+i+'"]',typeof a=="string"&&(i+='[crossorigin="'+a+'"]'),vd.has(i)||(vd.add(i),e={rel:e,crossOrigin:a,href:t},o.querySelector(i)===null&&(t=o.createElement("link"),pt(t,"link",e),tt(t),o.head.appendChild(t)))}}function C_(e){Va.D(e),ih("dns-prefetch",e,null)}function A_(e,t){Va.C(e,t),ih("preconnect",e,t)}function B_(e,t,a){Va.L(e,t,a);var o=Ri;if(o&&e&&t){var i='link[rel="preload"][as="'+Wt(t)+'"]';t==="image"&&a&&a.imageSrcSet?(i+='[imagesrcset="'+Wt(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(i+='[imagesizes="'+Wt(a.imageSizes)+'"]')):i+='[href="'+Wt(e)+'"]';var l=i;switch(t){case"style":l=Ci(e);break;case"script":l=zi(e)}ta.has(l)||(e=_e({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),ta.set(l,e),o.querySelector(i)!==null||t==="style"&&o.querySelector(kl(l))||t==="script"&&o.querySelector(Gl(l))||(t=o.createElement("link"),pt(t,"link",e),tt(t),o.head.appendChild(t)))}}function M_(e,t){Va.m(e,t);var a=Ri;if(a&&e){var o=t&&typeof t.as=="string"?t.as:"script",i='link[rel="modulepreload"][as="'+Wt(o)+'"][href="'+Wt(e)+'"]',l=i;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":l=zi(e)}if(!ta.has(l)&&(e=_e({rel:"modulepreload",href:e},t),ta.set(l,e),a.querySelector(i)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Gl(l)))return}o=a.createElement("link"),pt(o,"link",e),tt(o),a.head.appendChild(o)}}}function E_(e,t,a){Va.S(e,t,a);var o=Ri;if(o&&e){var i=ni(o).hoistableStyles,l=Ci(e);t=t||"default";var r=i.get(l);if(!r){var n={loading:0,preload:null};if(r=o.querySelector(kl(l)))n.loading=5;else{e=_e({rel:"stylesheet",href:e,"data-precedence":t},a),(a=ta.get(l))&&bc(e,a);var s=r=o.createElement("link");tt(s),pt(s,"link",e),s._p=new Promise(function(c,g){s.onload=c,s.onerror=g}),s.addEventListener("load",function(){n.loading|=1}),s.addEventListener("error",function(){n.loading|=2}),n.loading|=4,Vr(r,t,o)}r={type:"stylesheet",instance:r,count:1,state:n},i.set(l,r)}}}function U_(e,t){Va.X(e,t);var a=Ri;if(a&&e){var o=ni(a).hoistableScripts,i=zi(e),l=o.get(i);l||(l=a.querySelector(Gl(i)),l||(e=_e({src:e,async:!0},t),(t=ta.get(i))&&Cc(e,t),l=a.createElement("script"),tt(l),pt(l,"link",e),a.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},o.set(i,l))}}function w_(e,t){Va.M(e,t);var a=Ri;if(a&&e){var o=ni(a).hoistableScripts,i=zi(e),l=o.get(i);l||(l=a.querySelector(Gl(i)),l||(e=_e({src:e,async:!0,type:"module"},t),(t=ta.get(i))&&Cc(e,t),l=a.createElement("script"),tt(l),pt(l,"link",e),a.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},o.set(i,l))}}function _d(e,t,a,o){var i=(i=Wa.current)?cn(i):null;if(!i)throw Error(A(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(t=Ci(a.href),a=ni(i).hoistableStyles,o=a.get(t),o||(o={type:"style",instance:null,count:0,state:null},a.set(t,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Ci(a.href);var l=ni(i).hoistableStyles,r=l.get(e);if(r||(i=i.ownerDocument||i,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},l.set(e,r),(l=i.querySelector(kl(e)))&&!l._p&&(r.instance=l,r.state.loading=5),ta.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},ta.set(e,a),l||R_(i,e,a,r.state))),t&&o===null)throw Error(A(528,""));return r}if(t&&o!==null)throw Error(A(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=zi(a),a=ni(i).hoistableScripts,o=a.get(t),o||(o={type:"script",instance:null,count:0,state:null},a.set(t,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(A(444,e))}}function Ci(e){return'href="'+Wt(e)+'"'}function kl(e){return'link[rel="stylesheet"]['+e+"]"}function lh(e){return _e({},e,{"data-precedence":e.precedence,precedence:null})}function R_(e,t,a,o){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?o.loading=1:(t=e.createElement("link"),o.preload=t,t.addEventListener("load",function(){return o.loading|=1}),t.addEventListener("error",function(){return o.loading|=2}),pt(t,"link",a),tt(t),e.head.appendChild(t))}function zi(e){return'[src="'+Wt(e)+'"]'}function Gl(e){return"script[async]"+e}function yd(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var o=e.querySelector('style[data-href~="'+Wt(a.href)+'"]');if(o)return t.instance=o,tt(o),o;var i=_e({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return o=(e.ownerDocument||e).createElement("style"),tt(o),pt(o,"style",i),Vr(o,a.precedence,e),t.instance=o;case"stylesheet":i=Ci(a.href);var l=e.querySelector(kl(i));if(l)return t.state.loading|=4,t.instance=l,tt(l),l;o=lh(a),(i=ta.get(i))&&bc(o,i),l=(e.ownerDocument||e).createElement("link"),tt(l);var r=l;return r._p=new Promise(function(n,s){r.onload=n,r.onerror=s}),pt(l,"link",o),t.state.loading|=4,Vr(l,a.precedence,e),t.instance=l;case"script":return l=zi(a.src),(i=e.querySelector(Gl(l)))?(t.instance=i,tt(i),i):(o=a,(i=ta.get(l))&&(o=_e({},a),Cc(o,i)),e=e.ownerDocument||e,i=e.createElement("script"),tt(i),pt(i,"link",o),e.head.appendChild(i),t.instance=i);case"void":return null;default:throw Error(A(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(o=t.instance,t.state.loading|=4,Vr(o,a.precedence,e));return t.instance}function Vr(e,t,a){for(var o=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=o.length?o[o.length-1]:null,l=i,r=0;r<o.length;r++){var n=o[r];if(n.dataset.precedence===t)l=n;else if(l!==i)break}l?l.parentNode.insertBefore(e,l.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function bc(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Cc(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Yr=null;function xd(e,t,a){if(Yr===null){var o=new Map,i=Yr=new Map;i.set(a,o)}else i=Yr,o=i.get(a),o||(o=new Map,i.set(a,o));if(o.has(e))return o;for(o.set(e,null),a=a.getElementsByTagName(e),i=0;i<a.length;i++){var l=a[i];if(!(l[zl]||l[ct]||e==="link"&&l.getAttribute("rel")==="stylesheet")&&l.namespaceURI!=="http://www.w3.org/2000/svg"){var r=l.getAttribute(t)||"";r=e+r;var n=o.get(r);n?n.push(l):o.set(r,[l])}}return o}function Sd(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function z_(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function rh(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function O_(e,t,a,o){if(a.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var i=Ci(o.href),l=t.querySelector(kl(i));if(l){t=l._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=fn.bind(e),t.then(e,e)),a.state.loading|=4,a.instance=l,tt(l);return}l=t.ownerDocument||t,o=lh(o),(i=ta.get(i))&&bc(o,i),l=l.createElement("link"),tt(l);var r=l;r._p=new Promise(function(n,s){r.onload=n,r.onerror=s}),pt(l,"link",o),a.instance=l}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,t),(t=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=fn.bind(e),t.addEventListener("load",a),t.addEventListener("error",a))}}var Ys=0;function D_(e,t){return e.stylesheets&&e.count===0&&kr(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var o=setTimeout(function(){if(e.stylesheets&&kr(e,e.stylesheets),e.unsuspend){var l=e.unsuspend;e.unsuspend=null,l()}},6e4+t);0<e.imgBytes&&Ys===0&&(Ys=62500*p_());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&kr(e,e.stylesheets),e.unsuspend)){var l=e.unsuspend;e.unsuspend=null,l()}},(e.imgBytes>Ys?50:800)+t);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(o),clearTimeout(i)}}:null}function fn(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)kr(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var mn=null;function kr(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,mn=new Map,t.forEach(T_,e),mn=null,fn.call(e))}function T_(e,t){if(!(t.state.loading&4)){var a=mn.get(e);if(a)var o=a.get(null);else{a=new Map,mn.set(e,a);for(var i=e.querySelectorAll("link[data-precedence],style[data-precedence]"),l=0;l<i.length;l++){var r=i[l];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(a.set(r.dataset.precedence,r),o=r)}o&&a.set(null,o)}i=t.instance,r=i.getAttribute("data-precedence"),l=a.get(r)||o,l===o&&a.set(null,i),a.set(r,i),this.count++,o=fn.bind(this),i.addEventListener("load",o),i.addEventListener("error",o),l?l.parentNode.insertBefore(i,l.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var Al={$$typeof:Aa,Provider:null,Consumer:null,_currentValue:So,_currentValue2:So,_threadCount:0};function V_(e,t,a,o,i,l,r,n,s){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ss(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ss(0),this.hiddenUpdates=ss(null),this.identifierPrefix=o,this.onUncaughtError=i,this.onCaughtError=l,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.incompleteTransitions=new Map}function nh(e,t,a,o,i,l,r,n,s,c,g,p){return e=new V_(e,t,a,r,s,c,g,p,n),t=1,l===!0&&(t|=24),l=kt(3,null,null,t),e.current=l,l.stateNode=e,t=Zu(),t.refCount++,e.pooledCache=t,t.refCount++,l.memoizedState={element:o,isDehydrated:a,cache:t},Pu(l),e}function sh(e){return e?(e=oi,e):oi}function uh(e,t,a,o,i,l){i=sh(i),o.context===null?o.context=i:o.pendingContext=i,o=Pa(t),o.payload={element:a},l=l===void 0?null:l,l!==null&&(o.callback=l),a=$a(e,o,t),a!==null&&(Ot(a,e,t),il(a,e,t))}function bd(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function Ac(e,t){bd(e,t),(e=e.alternate)&&bd(e,t)}function ch(e){if(e.tag===13||e.tag===31){var t=To(e,67108864);t!==null&&Ot(t,e,67108864),Ac(e,67108864)}}function Cd(e){if(e.tag===13||e.tag===31){var t=qt();t=Vu(t);var a=To(e,t);a!==null&&Ot(a,e,t),Ac(e,t)}}var pn=!0;function Y_(e,t,a,o){var i=G.T;G.T=null;var l=ae.p;try{ae.p=2,Bc(e,t,a,o)}finally{ae.p=l,G.T=i}}function k_(e,t,a,o){var i=G.T;G.T=null;var l=ae.p;try{ae.p=8,Bc(e,t,a,o)}finally{ae.p=l,G.T=i}}function Bc(e,t,a,o){if(pn){var i=Ru(o);if(i===null)Ts(e,t,o,dn,a),Ad(e,o);else if(N_(i,e,t,a,o))o.stopPropagation();else if(Ad(e,o),t&4&&-1<G_.indexOf(e)){for(;i!==null;){var l=Mi(i);if(l!==null)switch(l.tag){case 3:if(l=l.stateNode,l.current.memoizedState.isDehydrated){var r=_o(l.pendingLanes);if(r!==0){var n=l;for(n.pendingLanes|=2,n.entangledLanes|=2;r;){var s=1<<31-Qt(r);n.entanglements[1]|=s,r&=~s}da(l),(te&6)===0&&(an=Nt()+500,Yl(0,!1))}}break;case 31:case 13:n=To(l,2),n!==null&&Ot(n,l,2),En(),Ac(l,2)}if(l=Ru(o),l===null&&Ts(e,t,o,dn,a),l===i)break;i=l}i!==null&&o.stopPropagation()}else Ts(e,t,o,null,a)}}function Ru(e){return e=Nu(e),Mc(e)}var dn=null;function Mc(e){if(dn=null,e=Jo(e),e!==null){var t=El(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=Rd(t),e!==null)return e;e=null}else if(a===31){if(e=zd(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return dn=e,null}function fh(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(B1()){case Vd:return 2;case Yd:return 8;case qr:case M1:return 32;case kd:return 268435456;default:return 32}default:return 32}}var zu=!1,ao=null,oo=null,io=null,Bl=new Map,Ml=new Map,Xa=[],G_="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Ad(e,t){switch(e){case"focusin":case"focusout":ao=null;break;case"dragenter":case"dragleave":oo=null;break;case"mouseover":case"mouseout":io=null;break;case"pointerover":case"pointerout":Bl.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ml.delete(t.pointerId)}}function Ki(e,t,a,o,i,l){return e===null||e.nativeEvent!==l?(e={blockedOn:t,domEventName:a,eventSystemFlags:o,nativeEvent:l,targetContainers:[i]},t!==null&&(t=Mi(t),t!==null&&ch(t)),e):(e.eventSystemFlags|=o,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function N_(e,t,a,o,i){switch(t){case"focusin":return ao=Ki(ao,e,t,a,o,i),!0;case"dragenter":return oo=Ki(oo,e,t,a,o,i),!0;case"mouseover":return io=Ki(io,e,t,a,o,i),!0;case"pointerover":var l=i.pointerId;return Bl.set(l,Ki(Bl.get(l)||null,e,t,a,o,i)),!0;case"gotpointercapture":return l=i.pointerId,Ml.set(l,Ki(Ml.get(l)||null,e,t,a,o,i)),!0}return!1}function mh(e){var t=Jo(e.target);if(t!==null){var a=El(t);if(a!==null){if(t=a.tag,t===13){if(t=Rd(a),t!==null){e.blockedOn=t,np(e.priority,function(){Cd(a)});return}}else if(t===31){if(t=zd(a),t!==null){e.blockedOn=t,np(e.priority,function(){Cd(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Gr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=Ru(e.nativeEvent);if(a===null){a=e.nativeEvent;var o=new a.constructor(a.type,a);Zs=o,a.target.dispatchEvent(o),Zs=null}else return t=Mi(a),t!==null&&ch(t),e.blockedOn=a,!1;t.shift()}return!0}function Bd(e,t,a){Gr(e)&&a.delete(t)}function F_(){zu=!1,ao!==null&&Gr(ao)&&(ao=null),oo!==null&&Gr(oo)&&(oo=null),io!==null&&Gr(io)&&(io=null),Bl.forEach(Bd),Ml.forEach(Bd)}function br(e,t){e.blockedOn===t&&(e.blockedOn=null,zu||(zu=!0,Ze.unstable_scheduleCallback(Ze.unstable_NormalPriority,F_)))}var Cr=null;function Md(e){Cr!==e&&(Cr=e,Ze.unstable_scheduleCallback(Ze.unstable_NormalPriority,function(){Cr===e&&(Cr=null);for(var t=0;t<e.length;t+=3){var a=e[t],o=e[t+1],i=e[t+2];if(typeof o!="function"){if(Mc(o||a)===null)continue;break}var l=Mi(a);l!==null&&(e.splice(t,3),t-=3,fu(l,{pending:!0,data:i,method:a.method,action:o},o,i))}}))}function Ai(e){function t(s){return br(s,e)}ao!==null&&br(ao,e),oo!==null&&br(oo,e),io!==null&&br(io,e),Bl.forEach(t),Ml.forEach(t);for(var a=0;a<Xa.length;a++){var o=Xa[a];o.blockedOn===e&&(o.blockedOn=null)}for(;0<Xa.length&&(a=Xa[0],a.blockedOn===null);)mh(a),a.blockedOn===null&&Xa.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(o=0;o<a.length;o+=3){var i=a[o],l=a[o+1],r=i[Dt]||null;if(typeof l=="function")r||Md(a);else if(r){var n=null;if(l&&l.hasAttribute("formAction")){if(i=l,r=l[Dt]||null)n=r.formAction;else if(Mc(i)!==null)continue}else n=r.action;typeof n=="function"?a[o+1]=n:(a.splice(o,3),o-=3),Md(a)}}}function ph(){function e(l){l.canIntercept&&l.info==="react-transition"&&l.intercept({handler:function(){return new Promise(function(r){return i=r})},focusReset:"manual",scroll:"manual"})}function t(){i!==null&&(i(),i=null),o||setTimeout(a,20)}function a(){if(!o&&!navigation.transition){var l=navigation.currentEntry;l&&l.url!=null&&navigation.navigate(l.url,{state:l.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,i=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(a,100),function(){o=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),i!==null&&(i(),i=null)}}}function Ec(e){this._internalRoot=e}Rn.prototype.render=Ec.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(A(409));var a=t.current,o=qt();uh(a,o,e,t,null,null)};Rn.prototype.unmount=Ec.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;uh(e.current,2,null,e,null,null),En(),t[Bi]=null}};function Rn(e){this._internalRoot=e}Rn.prototype.unstable_scheduleHydration=function(e){if(e){var t=qd();e={blockedOn:null,target:e,priority:t};for(var a=0;a<Xa.length&&t!==0&&t<Xa[a].priority;a++);Xa.splice(a,0,e),a===0&&mh(e)}};var Ed=Ud.version;if(Ed!=="19.2.3")throw Error(A(527,Ed,"19.2.3"));ae.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(A(188)):(e=Object.keys(e).join(","),Error(A(268,e)));return e=_1(t),e=e!==null?Od(e):null,e=e===null?null:e.stateNode,e};var Q_={bundleType:0,version:"19.2.3",rendererPackageName:"react-dom",currentDispatcherRef:G,reconcilerVersion:"19.2.3"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Ii=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Ii.isDisabled&&Ii.supportsFiber))try{Ul=Ii.inject(Q_),Ft=Ii}catch{}var Ii;zn.createRoot=function(e,t){if(!wd(e))throw Error(A(299));var a=!1,o="",i=ig,l=lg,r=rg;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(o=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(l=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=nh(e,1,!1,null,null,a,o,null,i,l,r,ph),e[Bi]=t.current,Sc(e),new Ec(t)};zn.hydrateRoot=function(e,t,a){if(!wd(e))throw Error(A(299));var o=!1,i="",l=ig,r=lg,n=rg,s=null;return a!=null&&(a.unstable_strictMode===!0&&(o=!0),a.identifierPrefix!==void 0&&(i=a.identifierPrefix),a.onUncaughtError!==void 0&&(l=a.onUncaughtError),a.onCaughtError!==void 0&&(r=a.onCaughtError),a.onRecoverableError!==void 0&&(n=a.onRecoverableError),a.formState!==void 0&&(s=a.formState)),t=nh(e,1,!0,t,a??null,o,i,s,l,r,n,ph),t.context=sh(null),a=t.current,o=qt(),o=Vu(o),i=Pa(o),i.callback=null,$a(a,i,o),a=o,t.current.lanes=a,Rl(t,a),da(t),e[Bi]=t.current,Sc(e),new Rn(t)};zn.version="19.2.3"});var vh=na((sS,hh)=>{"use strict";function gh(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(gh)}catch(e){console.error(e)}}gh(),hh.exports=dh()});var Mh=na(Fn=>{"use strict";var ty=Symbol.for("react.transitional.element"),ay=Symbol.for("react.fragment");function Bh(e,t,a){var o=null;if(a!==void 0&&(o=""+a),t.key!==void 0&&(o=""+t.key),"key"in t){a={};for(var i in t)i!=="key"&&(a[i]=t[i])}else a=t;return t=a.ref,{$$typeof:ty,type:e,key:o,ref:t!==void 0?t:null,props:a}}Fn.Fragment=ay;Fn.jsx=Bh;Fn.jsxs=Bh});var Z=na((s5,Eh)=>{"use strict";Eh.exports=Mh()});var Mt=R(j()),Hv=R(vh());var _h=`#version 300 es
precision mediump float;

layout(location = 0) in vec4 a_position;

uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_imageAspectRatio;
uniform float u_originX;
uniform float u_originY;
uniform float u_worldWidth;
uniform float u_worldHeight;
uniform float u_fit;
uniform float u_scale;
uniform float u_rotation;
uniform float u_offsetX;
uniform float u_offsetY;

out vec2 v_objectUV;
out vec2 v_objectBoxSize;
out vec2 v_responsiveUV;
out vec2 v_responsiveBoxGivenSize;
out vec2 v_patternUV;
out vec2 v_patternBoxSize;
out vec2 v_imageUV;

vec3 getBoxSize(float boxRatio, vec2 givenBoxSize) {
  vec2 box = vec2(0.);
  // fit = none
  box.x = boxRatio * min(givenBoxSize.x / boxRatio, givenBoxSize.y);
  float noFitBoxWidth = box.x;
  if (u_fit == 1.) { // fit = contain
    box.x = boxRatio * min(u_resolution.x / boxRatio, u_resolution.y);
  } else if (u_fit == 2.) { // fit = cover
    box.x = boxRatio * max(u_resolution.x / boxRatio, u_resolution.y);
  }
  box.y = box.x / boxRatio;
  return vec3(box, noFitBoxWidth);
}

void main() {
  gl_Position = a_position;

  vec2 uv = gl_Position.xy * .5;
  vec2 boxOrigin = vec2(.5 - u_originX, u_originY - .5);
  vec2 givenBoxSize = vec2(u_worldWidth, u_worldHeight);
  givenBoxSize = max(givenBoxSize, vec2(1.)) * u_pixelRatio;
  float r = u_rotation * 3.14159265358979323846 / 180.;
  mat2 graphicRotation = mat2(cos(r), sin(r), -sin(r), cos(r));
  vec2 graphicOffset = vec2(-u_offsetX, u_offsetY);


  // ===================================================

  float fixedRatio = 1.;
  vec2 fixedRatioBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );

  v_objectBoxSize = getBoxSize(fixedRatio, fixedRatioBoxGivenSize).xy;
  vec2 objectWorldScale = u_resolution.xy / v_objectBoxSize;

  v_objectUV = uv;
  v_objectUV *= objectWorldScale;
  v_objectUV += boxOrigin * (objectWorldScale - 1.);
  v_objectUV += graphicOffset;
  v_objectUV /= u_scale;
  v_objectUV = graphicRotation * v_objectUV;

  // ===================================================

  v_responsiveBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );
  float responsiveRatio = v_responsiveBoxGivenSize.x / v_responsiveBoxGivenSize.y;
  vec2 responsiveBoxSize = getBoxSize(responsiveRatio, v_responsiveBoxGivenSize).xy;
  vec2 responsiveBoxScale = u_resolution.xy / responsiveBoxSize;

  #ifdef ADD_HELPERS
  v_responsiveHelperBox = uv;
  v_responsiveHelperBox *= responsiveBoxScale;
  v_responsiveHelperBox += boxOrigin * (responsiveBoxScale - 1.);
  #endif

  v_responsiveUV = uv;
  v_responsiveUV *= responsiveBoxScale;
  v_responsiveUV += boxOrigin * (responsiveBoxScale - 1.);
  v_responsiveUV += graphicOffset;
  v_responsiveUV /= u_scale;
  v_responsiveUV.x *= responsiveRatio;
  v_responsiveUV = graphicRotation * v_responsiveUV;
  v_responsiveUV.x /= responsiveRatio;

  // ===================================================

  float patternBoxRatio = givenBoxSize.x / givenBoxSize.y;
  vec2 patternBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );
  patternBoxRatio = patternBoxGivenSize.x / patternBoxGivenSize.y;

  vec3 boxSizeData = getBoxSize(patternBoxRatio, patternBoxGivenSize);
  v_patternBoxSize = boxSizeData.xy;
  float patternBoxNoFitBoxWidth = boxSizeData.z;
  vec2 patternBoxScale = u_resolution.xy / v_patternBoxSize;

  v_patternUV = uv;
  v_patternUV += graphicOffset / patternBoxScale;
  v_patternUV += boxOrigin;
  v_patternUV -= boxOrigin / patternBoxScale;
  v_patternUV *= u_resolution.xy;
  v_patternUV /= u_pixelRatio;
  if (u_fit > 0.) {
    v_patternUV *= (patternBoxNoFitBoxWidth / v_patternBoxSize.x);
  }
  v_patternUV /= u_scale;
  v_patternUV = graphicRotation * v_patternUV;
  v_patternUV += boxOrigin / patternBoxScale;
  v_patternUV -= boxOrigin;
  // x100 is a default multiplier between vertex and fragmant shaders
  // we use it to avoid UV presision issues
  v_patternUV *= .01;

  // ===================================================

  vec2 imageBoxSize;
  if (u_fit == 1.) { // contain
    imageBoxSize.x = min(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
  } else if (u_fit == 2.) { // cover
    imageBoxSize.x = max(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
  } else {
    imageBoxSize.x = min(10.0, 10.0 / u_imageAspectRatio * u_imageAspectRatio);
  }
  imageBoxSize.y = imageBoxSize.x / u_imageAspectRatio;
  vec2 imageBoxScale = u_resolution.xy / imageBoxSize;

  v_imageUV = uv;
  v_imageUV *= imageBoxScale;
  v_imageUV += boxOrigin * (imageBoxScale - 1.);
  v_imageUV += graphicOffset;
  v_imageUV /= u_scale;
  v_imageUV.x *= u_imageAspectRatio;
  v_imageUV = graphicRotation * v_imageUV;
  v_imageUV.x /= u_imageAspectRatio;

  v_imageUV += .5;
  v_imageUV.y = 1. - v_imageUV.y;
}`;var yh=1920*1080*4,Nl=class{parentElement;canvasElement;gl;program=null;uniformLocations={};fragmentShader;rafId=null;lastRenderTime=0;currentFrame=0;speed=0;currentSpeed=0;providedUniforms;mipmaps=[];hasBeenDisposed=!1;resolutionChanged=!0;textures=new Map;minPixelRatio;maxPixelCount;isSafari=X_();uniformCache={};textureUnitMap=new Map;ownerDocument;constructor(t,a,o,i,l=0,r=0,n=2,s=yh,c=[]){if(t?.nodeType===1)this.parentElement=t;else throw new Error("Paper Shaders: parent element must be an HTMLElement");if(this.ownerDocument=t.ownerDocument,!this.ownerDocument.querySelector("style[data-paper-shader]")){let m=this.ownerDocument.createElement("style");m.innerHTML=H_,m.setAttribute("data-paper-shader",""),this.ownerDocument.head.prepend(m)}let g=this.ownerDocument.createElement("canvas");this.canvasElement=g,this.parentElement.prepend(g),this.fragmentShader=a,this.providedUniforms=o,this.mipmaps=c,this.currentFrame=r,this.minPixelRatio=n,this.maxPixelCount=s;let p=g.getContext("webgl2",i);if(!p)throw new Error("Paper Shaders: WebGL is not supported in this browser");this.gl=p,this.initProgram(),this.setupPositionAttribute(),this.setupUniforms(),this.setUniformValues(this.providedUniforms),this.setupResizeObserver(),visualViewport?.addEventListener("resize",this.handleVisualViewportChange),this.setupIntersectionObserver(),this.setSpeed(l),this.parentElement.setAttribute("data-paper-shader",""),this.parentElement.paperShaderMount=this,this.ownerDocument.addEventListener("visibilitychange",this.handleDocumentVisibilityChange)}initProgram=()=>{let t=q_(this.gl,_h,this.fragmentShader);t&&(this.program=t)};setupPositionAttribute=()=>{let t=this.gl.getAttribLocation(this.program,"a_position"),a=this.gl.createBuffer();this.gl.bindBuffer(this.gl.ARRAY_BUFFER,a);let o=[-1,-1,1,-1,-1,1,-1,1,1,-1,1,1];this.gl.bufferData(this.gl.ARRAY_BUFFER,new Float32Array(o),this.gl.STATIC_DRAW),this.gl.enableVertexAttribArray(t),this.gl.vertexAttribPointer(t,2,this.gl.FLOAT,!1,0,0)};setupUniforms=()=>{let t={u_time:this.gl.getUniformLocation(this.program,"u_time"),u_pixelRatio:this.gl.getUniformLocation(this.program,"u_pixelRatio"),u_resolution:this.gl.getUniformLocation(this.program,"u_resolution")};Object.entries(this.providedUniforms).forEach(([a,o])=>{if(t[a]=this.gl.getUniformLocation(this.program,a),o instanceof HTMLImageElement){let i=`${a}AspectRatio`;t[i]=this.gl.getUniformLocation(this.program,i)}}),this.uniformLocations=t};renderScale=1;parentWidth=0;parentHeight=0;parentDevicePixelWidth=0;parentDevicePixelHeight=0;devicePixelsSupported=!1;intersectionObserver=null;isInViewport=!0;resizeObserver=null;setupResizeObserver=()=>{this.resizeObserver=new ResizeObserver(([t])=>{if(t?.borderBoxSize[0]){let a=t.devicePixelContentBoxSize?.[0];a!==void 0&&(this.devicePixelsSupported=!0,this.parentDevicePixelWidth=a.inlineSize,this.parentDevicePixelHeight=a.blockSize),this.parentWidth=t.borderBoxSize[0].inlineSize,this.parentHeight=t.borderBoxSize[0].blockSize}this.handleResize()}),this.resizeObserver.observe(this.parentElement)};setupIntersectionObserver=()=>{let t=this.ownerDocument.defaultView;t?.IntersectionObserver&&(this.intersectionObserver=new t.IntersectionObserver(([a])=>{this.isInViewport=a?.isIntersecting??!0,this.updateCurrentSpeed()}),this.intersectionObserver.observe(this.parentElement))};handleVisualViewportChange=()=>{this.resizeObserver?.disconnect(),this.setupResizeObserver()};handleResize=()=>{let t=0,a=0,o=Math.max(1,window.devicePixelRatio),i=visualViewport?.scale??1;if(this.devicePixelsSupported){let g=Math.max(1,this.minPixelRatio/o);t=this.parentDevicePixelWidth*g*i,a=this.parentDevicePixelHeight*g*i}else{let g=Math.max(o,this.minPixelRatio)*i;if(this.isSafari){let p=L_(this.ownerDocument);g*=Math.max(1,p)}t=Math.round(this.parentWidth)*g,a=Math.round(this.parentHeight)*g}let l=Math.sqrt(this.maxPixelCount)/Math.sqrt(t*a),r=Math.min(1,l),n=Math.round(t*r),s=Math.round(a*r),c=n/Math.round(this.parentWidth);(this.canvasElement.width!==n||this.canvasElement.height!==s||this.renderScale!==c)&&(this.renderScale=c,this.canvasElement.width=n,this.canvasElement.height=s,this.resolutionChanged=!0,this.gl.viewport(0,0,this.gl.canvas.width,this.gl.canvas.height),this.render(performance.now()))};render=t=>{if(this.hasBeenDisposed)return;if(this.program===null){console.warn("Tried to render before program or gl was initialized");return}let a=t-this.lastRenderTime;this.lastRenderTime=t,this.currentSpeed!==0&&(this.currentFrame+=a*this.currentSpeed),this.gl.clear(this.gl.COLOR_BUFFER_BIT),this.gl.useProgram(this.program),this.gl.uniform1f(this.uniformLocations.u_time,this.currentFrame*.001),this.resolutionChanged&&(this.gl.uniform2f(this.uniformLocations.u_resolution,this.gl.canvas.width,this.gl.canvas.height),this.gl.uniform1f(this.uniformLocations.u_pixelRatio,this.renderScale),this.resolutionChanged=!1),this.gl.drawArrays(this.gl.TRIANGLES,0,6),this.currentSpeed!==0?this.requestRender():this.rafId=null};requestRender=()=>{this.rafId!==null&&cancelAnimationFrame(this.rafId),this.rafId=requestAnimationFrame(this.render)};setTextureUniform=(t,a)=>{if(!a.complete||a.naturalWidth===0)throw new Error(`Paper Shaders: image for uniform ${t} must be fully loaded`);let o=this.textures.get(t);o&&this.gl.deleteTexture(o),this.textureUnitMap.has(t)||this.textureUnitMap.set(t,this.textureUnitMap.size);let i=this.textureUnitMap.get(t);this.gl.activeTexture(this.gl.TEXTURE0+i);let l=this.gl.createTexture();this.gl.bindTexture(this.gl.TEXTURE_2D,l),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_S,this.gl.CLAMP_TO_EDGE),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_T,this.gl.CLAMP_TO_EDGE),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MIN_FILTER,this.gl.LINEAR),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MAG_FILTER,this.gl.LINEAR),this.gl.texImage2D(this.gl.TEXTURE_2D,0,this.gl.RGBA,this.gl.RGBA,this.gl.UNSIGNED_BYTE,a),this.mipmaps.includes(t)&&(this.gl.generateMipmap(this.gl.TEXTURE_2D),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MIN_FILTER,this.gl.LINEAR_MIPMAP_LINEAR));let r=this.gl.getError();if(r!==this.gl.NO_ERROR||l===null){console.error("Paper Shaders: WebGL error when uploading texture:",r);return}this.textures.set(t,l);let n=this.uniformLocations[t];if(n){this.gl.uniform1i(n,i);let s=`${t}AspectRatio`,c=this.uniformLocations[s];if(c){let g=a.naturalWidth/a.naturalHeight;this.gl.uniform1f(c,g)}}};areUniformValuesEqual=(t,a)=>t===a?!0:Array.isArray(t)&&Array.isArray(a)&&t.length===a.length?t.every((o,i)=>this.areUniformValuesEqual(o,a[i])):!1;setUniformValues=t=>{this.gl.useProgram(this.program),Object.entries(t).forEach(([a,o])=>{let i=o;if(o instanceof HTMLImageElement&&(i=`${o.src.slice(0,200)}|${o.naturalWidth}x${o.naturalHeight}`),this.areUniformValuesEqual(this.uniformCache[a],i))return;this.uniformCache[a]=i;let l=this.uniformLocations[a];if(!l){console.warn(`Uniform location for ${a} not found`);return}if(o instanceof HTMLImageElement)this.setTextureUniform(a,o);else if(Array.isArray(o)){let r=null,n=null;if(o[0]!==void 0&&Array.isArray(o[0])){let s=o[0].length;if(o.every(c=>c.length===s))r=o.flat(),n=s;else{console.warn(`All child arrays must be the same length for ${a}`);return}}else r=o,n=r.length;switch(n){case 2:this.gl.uniform2fv(l,r);break;case 3:this.gl.uniform3fv(l,r);break;case 4:this.gl.uniform4fv(l,r);break;case 9:this.gl.uniformMatrix3fv(l,!1,r);break;case 16:this.gl.uniformMatrix4fv(l,!1,r);break;default:console.warn(`Unsupported uniform array length: ${n}`)}}else typeof o=="number"?this.gl.uniform1f(l,o):typeof o=="boolean"?this.gl.uniform1i(l,o?1:0):console.warn(`Unsupported uniform type for ${a}: ${typeof o}`)})};getCurrentFrame=()=>this.currentFrame;setFrame=t=>{this.currentFrame=t,this.lastRenderTime=performance.now(),this.render(performance.now())};setSpeed=(t=1)=>{this.speed=t,this.updateCurrentSpeed()};updateCurrentSpeed=()=>{this.setCurrentSpeed(this.ownerDocument.hidden||!this.isInViewport?0:this.speed)};setCurrentSpeed=t=>{this.currentSpeed=t,this.rafId===null&&t!==0&&(this.lastRenderTime=performance.now(),this.rafId=requestAnimationFrame(this.render)),this.rafId!==null&&t===0&&(cancelAnimationFrame(this.rafId),this.rafId=null)};setMaxPixelCount=(t=yh)=>{this.maxPixelCount=t,this.handleResize()};setMinPixelRatio=(t=2)=>{this.minPixelRatio=t,this.handleResize()};setUniforms=t=>{this.setUniformValues(t),this.providedUniforms={...this.providedUniforms,...t},this.render(performance.now())};handleDocumentVisibilityChange=()=>{this.updateCurrentSpeed()};dispose=()=>{this.hasBeenDisposed=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.gl&&this.program&&(this.textures.forEach(t=>{this.gl.deleteTexture(t)}),this.textures.clear(),this.gl.deleteProgram(this.program),this.program=null,this.gl.bindBuffer(this.gl.ARRAY_BUFFER,null),this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER,null),this.gl.bindRenderbuffer(this.gl.RENDERBUFFER,null),this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,null),this.gl.getError()),this.resizeObserver&&(this.resizeObserver.disconnect(),this.resizeObserver=null),this.intersectionObserver&&(this.intersectionObserver.disconnect(),this.intersectionObserver=null),visualViewport?.removeEventListener("resize",this.handleVisualViewportChange),this.ownerDocument.removeEventListener("visibilitychange",this.handleDocumentVisibilityChange),this.uniformLocations={},this.canvasElement.remove(),delete this.parentElement.paperShaderMount}};function xh(e,t,a){let o=e.createShader(t);return o?(e.shaderSource(o,a),e.compileShader(o),e.getShaderParameter(o,e.COMPILE_STATUS)?o:(console.error("An error occurred compiling the shaders: "+e.getShaderInfoLog(o)),e.deleteShader(o),null)):null}function q_(e,t,a){let o=e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT),i=o?o.precision:null;i&&i<23&&(t=t.replace(/precision\s+(lowp|mediump)\s+float;/g,"precision highp float;"),a=a.replace(/precision\s+(lowp|mediump)\s+float/g,"precision highp float").replace(/\b(uniform|varying|attribute)\s+(lowp|mediump)\s+(\w+)/g,"$1 highp $3"));let l=xh(e,e.VERTEX_SHADER,t),r=xh(e,e.FRAGMENT_SHADER,a);if(!l||!r)return null;let n=e.createProgram();return n?(e.attachShader(n,l),e.attachShader(n,r),e.linkProgram(n),e.getProgramParameter(n,e.LINK_STATUS)?(e.detachShader(n,l),e.detachShader(n,r),e.deleteShader(l),e.deleteShader(r),n):(console.error("Unable to initialize the shader program: "+e.getProgramInfoLog(n)),e.deleteProgram(n),e.deleteShader(l),e.deleteShader(r),null)):null}var H_=`@layer paper-shaders {
  :where([data-paper-shader]) {
    isolation: isolate;
    position: relative;

    & canvas {
      contain: strict;
      display: block;
      position: absolute;
      inset: 0;
      z-index: -1;
      width: 100%;
      height: 100%;
      border-radius: inherit;
      corner-shape: inherit;
    }
  }
}`;function X_(){let e=navigator.userAgent.toLowerCase();return e.includes("safari")&&!e.includes("chrome")&&!e.includes("android")}function L_(e){let t=visualViewport?.scale??1,a=visualViewport?.width??window.innerWidth,o=window.innerWidth-e.documentElement.clientWidth,i=t*a+o,l=outerWidth/i,r=Math.round(100*l);return r%5===0?r/100:r===33?1/3:r===67?2/3:r===133?4/3:l}var M={fit:"contain",scale:1,rotation:0,offsetX:0,offsetY:0,originX:.5,originY:.5,worldWidth:0,worldHeight:0},D={fit:"none",scale:1,rotation:0,offsetX:0,offsetY:0,originX:.5,originY:.5,worldWidth:0,worldHeight:0},z={none:0,contain:1,cover:2};var V=`
#define TWO_PI 6.28318530718
#define PI 3.14159265358979323846
`,P=`
vec2 rotate(vec2 uv, float th) {
  return mat2(cos(th), sin(th), -sin(th), cos(th)) * uv;
}
`,fo=`
  float hash11(float p) {
    p = fract(p * 0.3183099) + 0.1;
    p *= p + 19.19;
    return fract(p * p);
  }
`,ot=`
  float hash21(vec2 p) {
    p = fract(p * vec2(0.3183099, 0.3678794)) + 0.1;
    p += dot(p, p + 19.19);
    return fract(p.x * p.y);
  }
`;var aa=`
  float randomR(vec2 p) {
    vec2 uv = floor(p) / 100. + .5;
    return texture(u_noiseTexture, fract(uv)).r;
  }
`,Oi=`
  vec2 randomGB(vec2 p) {
    vec2 uv = floor(p) / 100. + .5;
    return texture(u_noiseTexture, fract(uv)).gb;
  }
`,be=`
  color += 1. / 256. * (fract(sin(dot(.014 * gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453123) - .5);
`,_t=`
vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
    -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1;
  i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0))
    + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy),
      dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}
`,Sh=`
float fiberRandom(vec2 p) {
  vec2 uv = floor(p) / 100.;
  return texture(u_noiseTexture, fract(uv)).b;
}

float fiberValueNoise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = fiberRandom(i);
  float b = fiberRandom(i + vec2(1.0, 0.0));
  float c = fiberRandom(i + vec2(0.0, 1.0));
  float d = fiberRandom(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  float x1 = mix(a, b, u.x);
  float x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}

float fiberNoiseFbm(in vec2 n, vec2 seedOffset) {
  float total = 0.0, amplitude = 1.;
  for (int i = 0; i < 4; i++) {
    n = rotate(n, .7);
    total += fiberValueNoise(n + seedOffset) * amplitude;
    n *= 2.;
    amplitude *= 0.6;
  }
  return total;
}

float fiberNoise(vec2 uv, vec2 seedOffset) {
  float epsilon = 0.001;
  float n1 = fiberNoiseFbm(uv + vec2(epsilon, 0.0), seedOffset);
  float n2 = fiberNoiseFbm(uv - vec2(epsilon, 0.0), seedOffset);
  float n3 = fiberNoiseFbm(uv + vec2(0.0, epsilon), seedOffset);
  float n4 = fiberNoiseFbm(uv - vec2(0.0, epsilon), seedOffset);
  return length(vec2(n1 - n2, n3 - n4)) / (2.0 * epsilon);
}
`;var Uc={maxColorCount:10},wc=`#version 300 es
precision mediump float;

uniform float u_time;

uniform vec4 u_colors[${Uc.maxColorCount}];
uniform float u_colorsCount;

uniform float u_distortion;
uniform float u_swirl;
uniform float u_grainMixer;
uniform float u_grainOverlay;

in vec2 v_objectUV;
out vec4 fragColor;

${V}
${P}
${ot}

float valueNoise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  float x1 = mix(a, b, u.x);
  float x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}

float noise(vec2 n, vec2 seedOffset) {
  return valueNoise(n + seedOffset);
}

vec2 getPosition(int i, float t) {
  float a = float(i) * .37;
  float b = .6 + fract(float(i) / 3.) * .9;
  float c = .8 + fract(float(i + 1) / 4.);

  float x = sin(t * b + a);
  float y = cos(t * c + a * 1.5);

  return .5 + .5 * vec2(x, y);
}

void main() {
  vec2 uv = v_objectUV;
  uv += .5;
  vec2 grainUV = uv * 1000.;

  float grain = noise(grainUV, vec2(0.));
  float mixerGrain = .4 * u_grainMixer * (grain - .5);

  const float firstFrameOffset = 41.5;
  float t = .5 * (u_time + firstFrameOffset);

  float radius = smoothstep(0., 1., length(uv - .5));
  float center = 1. - radius;
  for (float i = 1.; i <= 2.; i++) {
    uv.x += u_distortion * center / i * sin(t + i * .4 * smoothstep(.0, 1., uv.y)) * cos(.2 * t + i * 2.4 * smoothstep(.0, 1., uv.y));
    uv.y += u_distortion * center / i * cos(t + i * 2. * smoothstep(.0, 1., uv.x));
  }

  vec2 uvRotated = uv;
  uvRotated -= vec2(.5);
  float angle = 3. * u_swirl * radius;
  uvRotated = rotate(uvRotated, -angle);
  uvRotated += vec2(.5);

  vec3 color = vec3(0.);
  float opacity = 0.;
  float totalWeight = 0.;

  for (int i = 0; i < ${Uc.maxColorCount}; i++) {
    if (i >= int(u_colorsCount)) break;

    vec2 pos = getPosition(i, t) + mixerGrain;
    vec3 colorFraction = u_colors[i].rgb * u_colors[i].a;
    float opacityFraction = u_colors[i].a;

    float dist = length(uvRotated - pos);

    dist = pow(dist, 3.5);
    float weight = 1. / (dist + 1e-3);
    color += colorFraction * weight;
    opacity += opacityFraction * weight;
    totalWeight += weight;
  }

  color /= max(1e-4, totalWeight);
  opacity /= max(1e-4, totalWeight);

  float grainOverlay = valueNoise(rotate(grainUV, 1.) + vec2(3.));
  grainOverlay = mix(grainOverlay, valueNoise(rotate(grainUV, 2.) + vec2(-1.)), .5);
  grainOverlay = pow(grainOverlay, 1.3);

  float grainOverlayV = grainOverlay * 2. - 1.;
  vec3 grainOverlayColor = vec3(step(0., grainOverlayV));
  float grainOverlayStrength = u_grainOverlay * abs(grainOverlayV);
  grainOverlayStrength = pow(grainOverlayStrength, .8);
  color = mix(color, grainOverlayColor, .35 * grainOverlayStrength);

  opacity += .5 * grainOverlayStrength;
  opacity = clamp(opacity, 0., 1.);

  fragColor = vec4(color, opacity);
}
`;var On={maxColorCount:10,maxNoiseIterations:8},Rc=`#version 300 es
precision mediump float;

uniform float u_time;

uniform sampler2D u_noiseTexture;

uniform vec4 u_colorBack;
uniform vec4 u_colors[${On.maxColorCount}];
uniform float u_colorsCount;

uniform float u_thickness;
uniform float u_radius;
uniform float u_innerShape;
uniform float u_noiseScale;
uniform float u_noiseIterations;

in vec2 v_objectUV;

out vec4 fragColor;

${V}
${aa}
float valueNoise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = randomR(i);
  float b = randomR(i + vec2(1.0, 0.0));
  float c = randomR(i + vec2(0.0, 1.0));
  float d = randomR(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  float x1 = mix(a, b, u.x);
  float x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}
vec2 fbm(vec2 n0, vec2 n1) {
  vec2 total = vec2(0.0);
  float amplitude = .4;
  for (int i = 0; i < ${On.maxNoiseIterations}; i++) {
    if (i >= int(u_noiseIterations)) break;
    total.x += valueNoise(n0) * amplitude;
    total.y += valueNoise(n1) * amplitude;
    n0 *= 1.99;
    n1 *= 1.99;
    amplitude *= 0.65;
  }
  return total;
}

float getNoise(vec2 uv, vec2 pUv, float t) {
  vec2 pUvLeft = pUv + .03 * t;
  float period = max(abs(u_noiseScale * TWO_PI), 1e-6);
  vec2 pUvRight = vec2(fract(pUv.x / period) * period, pUv.y) + .03 * t;
  vec2 noise = fbm(pUvLeft, pUvRight);
  return mix(noise.y, noise.x, smoothstep(-.25, .25, uv.x));
}

float getRingShape(vec2 uv) {
  float radius = u_radius;
  float thickness = u_thickness;

  float distance = length(uv);
  float ringValue = 1. - smoothstep(radius, radius + thickness, distance);
  ringValue *= smoothstep(radius - pow(u_innerShape, 3.) * thickness, radius, distance);

  return ringValue;
}

void main() {
  vec2 shape_uv = v_objectUV;

  float t = u_time;

  float cycleDuration = 3.;
  float period2 = 2.0 * cycleDuration;
  float localTime1 = fract((0.1 * t + cycleDuration) / period2) * period2;
  float localTime2 = fract((0.1 * t) / period2) * period2;
  float timeBlend = .5 + .5 * sin(.1 * t * PI / cycleDuration - .5 * PI);

  float atg = atan(shape_uv.y, shape_uv.x) + .001;
  float l = length(shape_uv);
  float radialOffset = .5 * l - inversesqrt(max(1e-4, l));
  vec2 polar_uv1 = vec2(atg, localTime1 - radialOffset) * u_noiseScale;
  vec2 polar_uv2 = vec2(atg, localTime2 - radialOffset) * u_noiseScale;
  
  float noise1 = getNoise(shape_uv, polar_uv1, t);
  float noise2 = getNoise(shape_uv, polar_uv2, t);

  float noise = mix(noise1, noise2, timeBlend);

  shape_uv *= (.8 + 1.2 * noise);

  float ringShape = getRingShape(shape_uv);

  float mixer = ringShape * ringShape * (u_colorsCount - 1.);
  int idxLast = int(u_colorsCount) - 1;
  vec4 gradient = u_colors[idxLast];
  gradient.rgb *= gradient.a;
  for (int i = ${On.maxColorCount} - 2; i >= 0; i--) {
    float localT = clamp(mixer - float(idxLast - i - 1), 0., 1.);
    vec4 c = u_colors[i];
    c.rgb *= c.a;
    gradient = mix(gradient, c, localT);
  }

  vec3 color = gradient.rgb * ringShape;
  float opacity = gradient.a * ringShape;

  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  color = color + bgColor * (1. - opacity);
  opacity = opacity + u_colorBack.a * (1. - opacity);

  ${be}

  fragColor = vec4(color, opacity);
}
`;var zc=`#version 300 es
precision mediump float;

uniform float u_time;
uniform vec2 u_resolution;
uniform float u_pixelRatio;

uniform vec4 u_colorFront;
uniform vec4 u_colorMid;
uniform vec4 u_colorBack;
uniform float u_brightness;
uniform float u_contrast;

in vec2 v_patternUV;

out vec4 fragColor;

${P}

float neuroShape(vec2 uv, float t) {
  vec2 sine_acc = vec2(0.);
  vec2 res = vec2(0.);
  float scale = 8.;

  for (int j = 0; j < 15; j++) {
    uv = rotate(uv, 1.);
    sine_acc = rotate(sine_acc, 1.);
    vec2 layer = uv * scale + float(j) + sine_acc - t;
    sine_acc += sin(layer);
    res += (.5 + .5 * cos(layer)) / scale;
    scale *= (1.2);
  }
  return res.x + res.y;
}

void main() {
  vec2 shape_uv = v_patternUV;
  shape_uv *= .13;

  float t = .5 * u_time;

  float noise = neuroShape(shape_uv, t);

  noise = (1. + u_brightness) * noise * noise;
  noise = pow(noise, .7 + 6. * u_contrast);
  noise = min(1.4, noise);

  float blend = smoothstep(0.7, 1.4, noise);

  vec4 frontC = u_colorFront;
  frontC.rgb *= frontC.a;
  vec4 midC = u_colorMid;
  midC.rgb *= midC.a;
  vec4 blendFront = mix(midC, frontC, blend);

  float safeNoise = max(noise, 0.0);
  vec3 color = blendFront.rgb * safeNoise;
  float opacity = clamp(blendFront.a * safeNoise, 0., 1.);

  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  color = color + bgColor * (1. - opacity);
  opacity = opacity + u_colorBack.a * (1. - opacity);

  ${be}

  fragColor = vec4(color, opacity);
}
`;var Oc={maxColorCount:10},Dc=`#version 300 es
precision mediump float;

uniform float u_time;

uniform sampler2D u_noiseTexture;

uniform vec4 u_colorBack;
uniform vec4 u_colors[${Oc.maxColorCount}];
uniform float u_colorsCount;
uniform float u_stepsPerColor;
uniform float u_size;
uniform float u_sizeRange;
uniform float u_spreading;

in vec2 v_patternUV;

out vec4 fragColor;

${V}
${P}
${aa}
${Oi}


vec3 voronoiShape(vec2 uv, float time) {
  vec2 i_uv = floor(uv);
  vec2 f_uv = fract(uv);

  float spreading = .25 * clamp(u_spreading, 0., 1.);

  float minDist = 1.;
  vec2 randomizer = vec2(0.);
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 tileOffset = vec2(float(x), float(y));
      vec2 rand = randomGB(i_uv + tileOffset);
      vec2 cellCenter = vec2(.5 + 1e-4);
      cellCenter += spreading * cos(time + TWO_PI * rand);
      cellCenter -= .5;
      cellCenter = rotate(cellCenter, randomR(vec2(rand.x, rand.y)) + .1 * time);
      cellCenter += .5;
      float dist = length(tileOffset + cellCenter - f_uv);
      if (dist < minDist) {
        minDist = dist;
        randomizer = rand;
      }
    }
  }

  return vec3(minDist, randomizer);
}

void main() {

  vec2 shape_uv = v_patternUV;
  shape_uv *= 1.5;

  const float firstFrameOffset = -10.;
  float t = u_time + firstFrameOffset;

  vec3 voronoi = voronoiShape(shape_uv, t) + 1e-4;

  float radius = .25 * clamp(u_size, 0., 1.) - .5 * clamp(u_sizeRange, 0., 1.) * voronoi[2];
  float dist = voronoi[0];
  float edgeWidth = fwidth(dist);
  float dots = 1. - smoothstep(radius - edgeWidth, radius + edgeWidth, dist);

  float shape = voronoi[1];

  float mixer = shape * (u_colorsCount - 1.);
  mixer = (shape - .5 / u_colorsCount) * u_colorsCount;
  float steps = max(1., u_stepsPerColor);

  vec4 gradient = u_colors[0];
  gradient.rgb *= gradient.a;
  for (int i = 1; i < ${Oc.maxColorCount}; i++) {
    if (i >= int(u_colorsCount)) break;
    float localT = clamp(mixer - float(i - 1), 0.0, 1.0);
    localT = round(localT * steps) / steps;
    vec4 c = u_colors[i];
    c.rgb *= c.a;
    gradient = mix(gradient, c, localT);
  }

  if ((mixer < 0.) || (mixer > (u_colorsCount - 1.))) {
    float localT = mixer + 1.;
    if (mixer > (u_colorsCount - 1.)) {
      localT = mixer - (u_colorsCount - 1.);
    }
    localT = round(localT * steps) / steps;
    vec4 cFst = u_colors[0];
    cFst.rgb *= cFst.a;
    vec4 cLast = u_colors[int(u_colorsCount - 1.)];
    cLast.rgb *= cLast.a;
    gradient = mix(cLast, cFst, localT);
  }

  vec3 color = gradient.rgb * dots;
  float opacity = gradient.a * dots;

  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  color = color + bgColor * (1. - opacity);
  opacity = opacity + u_colorBack.a * (1. - opacity);

  fragColor = vec4(color, opacity);
}
`;var Tc=`#version 300 es
precision mediump float;

uniform vec4 u_colorBack;
uniform vec4 u_colorFill;
uniform vec4 u_colorStroke;
uniform float u_dotSize;
uniform float u_gapX;
uniform float u_gapY;
uniform float u_strokeWidth;
uniform float u_sizeRange;
uniform float u_opacityRange;
uniform float u_shape;

in vec2 v_patternUV;

out vec4 fragColor;

${V}
${_t}

float polygon(vec2 p, float N, float rot) {
  float a = atan(p.x, p.y) + rot;
  float r = TWO_PI / float(N);

  return cos(floor(.5 + a / r) * r - a) * length(p);
}

void main() {

  // x100 is a default multiplier between vertex and fragmant shaders
  // we use it to avoid UV presision issues
  vec2 shape_uv = 100. * v_patternUV;

  vec2 gap = max(abs(vec2(u_gapX, u_gapY)), vec2(1e-6));
  vec2 grid = fract(shape_uv / gap) + 1e-4;
  vec2 grid_idx = floor(shape_uv / gap);
  float sizeRandomizer = .5 + .8 * snoise(2. * vec2(grid_idx.x * 100., grid_idx.y));
  float opacity_randomizer = .5 + .7 * snoise(2. * vec2(grid_idx.y, grid_idx.x));

  vec2 center = vec2(0.5) - 1e-3;
  vec2 p = (grid - center) * vec2(u_gapX, u_gapY);

  float baseSize = u_dotSize * (1. - sizeRandomizer * u_sizeRange);
  float strokeWidth = u_strokeWidth * (1. - sizeRandomizer * u_sizeRange);

  float dist;
  if (u_shape < 0.5) {
    // Circle
    dist = length(p);
  } else if (u_shape < 1.5) {
    // Diamond
    strokeWidth *= 1.5;
    dist = polygon(1.5 * p, 4., .25 * PI);
  } else if (u_shape < 2.5) {
    // Square
    dist = polygon(1.03 * p, 4., 1e-3);
  } else {
    // Triangle
    strokeWidth *= 1.5;
    p = p * 2. - 1.;
    p *= .9;
    p.y = 1. - p.y;
    p.y -= .75 * baseSize;
    dist = polygon(p, 3., 1e-3);
  }

  float edgeWidth = fwidth(dist);
  float shapeOuter = 1. - smoothstep(baseSize - edgeWidth, baseSize + edgeWidth, dist - strokeWidth);
  float shapeInner = 1. - smoothstep(baseSize - edgeWidth, baseSize + edgeWidth, dist);
  float stroke = shapeOuter - shapeInner;

  float dotOpacity = max(0., 1. - opacity_randomizer * u_opacityRange);
  stroke *= dotOpacity;
  shapeInner *= dotOpacity;

  stroke *= u_colorStroke.a;
  shapeInner *= u_colorFill.a;

  vec3 color = vec3(0.);
  color += stroke * u_colorStroke.rgb;
  color += shapeInner * u_colorFill.rgb;
  color += (1. - shapeInner - stroke) * u_colorBack.rgb * u_colorBack.a;

  float opacity = 0.;
  opacity += stroke;
  opacity += shapeInner;
  opacity += (1. - opacity) * u_colorBack.a;

  fragColor = vec4(color, opacity);
}
`,Fl={circle:0,diamond:1,square:2,triangle:3};var Vc={maxColorCount:10},Yc=`#version 300 es
precision mediump float;

uniform float u_time;
uniform float u_scale;

uniform vec4 u_colors[${Vc.maxColorCount}];
uniform float u_colorsCount;
uniform float u_stepsPerColor;
uniform float u_softness;

in vec2 v_patternUV;

out vec4 fragColor;

${_t}

float getNoise(vec2 uv, float t) {
  float noise = .5 * snoise(uv - vec2(0., .3 * t));
  noise += .5 * snoise(2. * uv + vec2(0., .32 * t));

  return noise;
}

float steppedSmooth(float m, float steps, float softness) {
  float stepT = floor(m * steps) / steps;
  float f = m * steps - floor(m * steps);
  float fw = steps * fwidth(m);
  float smoothed = smoothstep(.5 - softness, min(1., .5 + softness + fw), f);
  return stepT + smoothed / steps;
}

void main() {
  vec2 shape_uv = v_patternUV;
  shape_uv *= .1;

  float t = .2 * u_time;

  float shape = .5 + .5 * getNoise(shape_uv, t);

  bool u_extraSides = true;

  float mixer = shape * (u_colorsCount - 1.);
  if (u_extraSides == true) {
    mixer = (shape - .5 / u_colorsCount) * u_colorsCount;
  }

  float steps = max(1., u_stepsPerColor);

  vec4 gradient = u_colors[0];
  gradient.rgb *= gradient.a;
  for (int i = 1; i < ${Vc.maxColorCount}; i++) {
    if (i >= int(u_colorsCount)) break;

    float localM = clamp(mixer - float(i - 1), 0., 1.);
    localM = steppedSmooth(localM, steps, .5 * u_softness);

    vec4 c = u_colors[i];
    c.rgb *= c.a;
    gradient = mix(gradient, c, localM);
  }

  if (u_extraSides == true) {
    if ((mixer < 0.) || (mixer > (u_colorsCount - 1.))) {
      float localM = mixer + 1.;
      if (mixer > (u_colorsCount - 1.)) {
        localM = mixer - (u_colorsCount - 1.);
      }
      localM = steppedSmooth(localM, steps, .5 * u_softness);
      vec4 cFst = u_colors[0];
      cFst.rgb *= cFst.a;
      vec4 cLast = u_colors[int(u_colorsCount - 1.)];
      cLast.rgb *= cLast.a;
      gradient = mix(cLast, cFst, localM);
    }
  }

  vec3 color = gradient.rgb;
  float opacity = gradient.a;

  ${be}

  fragColor = vec4(color, opacity);
}
`;var Dn={maxColorCount:8,maxBallsCount:20},kc=`#version 300 es
precision mediump float;

uniform float u_time;

uniform sampler2D u_noiseTexture;

uniform vec4 u_colorBack;
uniform vec4 u_colors[${Dn.maxColorCount}];
uniform float u_colorsCount;
uniform float u_size;
uniform float u_sizeRange;
uniform float u_count;

in vec2 v_objectUV;

out vec4 fragColor;

${V}
${aa}
float noise(float x) {
  float i = floor(x);
  float f = fract(x);
  float u = f * f * (3.0 - 2.0 * f);
  vec2 p0 = vec2(i, 0.0);
  vec2 p1 = vec2(i + 1.0, 0.0);
  return mix(randomR(p0), randomR(p1), u);
}

float getBallShape(vec2 uv, vec2 c, float p) {
  float s = .5 * length(uv - c);
  s = 1. - clamp(s, 0., 1.);
  s = pow(s, p);
  return s;
}

void main() {
  vec2 shape_uv = v_objectUV;

  shape_uv += .5;

  const float firstFrameOffset = 2503.4;
  float t = .2 * (u_time + firstFrameOffset);

  vec3 totalColor = vec3(0.);
  float totalShape = 0.;
  float totalOpacity = 0.;

  for (int i = 0; i < ${Dn.maxBallsCount}; i++) {
    if (i >= int(ceil(u_count))) break;

    float idxFract = float(i) / float(${Dn.maxBallsCount});
    float angle = TWO_PI * idxFract;

    float speed = 1. - .2 * idxFract;
    float noiseX = noise(angle * 10. + float(i) + t * speed);
    float noiseY = noise(angle * 20. + float(i) - t * speed);

    vec2 pos = vec2(.5) + 1e-4 + .9 * (vec2(noiseX, noiseY) - .5);

    int safeIndex = i % int(u_colorsCount + 0.5);
    vec4 ballColor = u_colors[safeIndex];
    ballColor.rgb *= ballColor.a;

    float sizeFrac = 1.;
    if (float(i) > floor(u_count - 1.)) {
      sizeFrac *= fract(u_count);
    }

    float shape = getBallShape(shape_uv, pos, 45. - 30. * u_size * sizeFrac);
    shape *= pow(u_size, .2);
    shape = smoothstep(0., 1., shape);

    totalColor += ballColor.rgb * shape;
    totalShape += shape;
    totalOpacity += ballColor.a * shape;
  }

  totalColor /= max(totalShape, 1e-4);
  totalOpacity /= max(totalShape, 1e-4);

  float edge_width = fwidth(totalShape);
  float finalShape = smoothstep(.4, .4 + edge_width, totalShape);

  vec3 color = totalColor * finalShape;
  float opacity = totalOpacity * finalShape;

  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  color = color + bgColor * (1. - opacity);
  opacity = opacity + u_colorBack.a * (1. - opacity);

  ${be}

  fragColor = vec4(color, opacity);
}
`;var Gc=`#version 300 es
precision mediump float;

uniform float u_time;

uniform vec4 u_colorFront;
uniform vec4 u_colorBack;
uniform float u_proportion;
uniform float u_softness;
uniform float u_octaveCount;
uniform float u_persistence;
uniform float u_lacunarity;

in vec2 v_patternUV;

out vec4 fragColor;

${V}
${fo}
${ot}

float hash31(vec3 p) {
  p = fract(p * 0.3183099) + 0.1;
  p += dot(p, p.yzx + 19.19);
  return fract(p.x * (p.y + p.z));
}

vec3 gradientPredefined(float hash) {
  int idx = int(hash * 12.0) % 12;

  if (idx == 0) return vec3(1, 1, 0);
  if (idx == 1) return vec3(-1, 1, 0);
  if (idx == 2) return vec3(1, -1, 0);
  if (idx == 3) return vec3(-1, -1, 0);
  if (idx == 4) return vec3(1, 0, 1);
  if (idx == 5) return vec3(-1, 0, 1);
  if (idx == 6) return vec3(1, 0, -1);
  if (idx == 7) return vec3(-1, 0, -1);
  if (idx == 8) return vec3(0, 1, 1);
  if (idx == 9) return vec3(0, -1, 1);
  if (idx == 10) return vec3(0, 1, -1);
  return vec3(0, -1, -1);// idx == 11
}

float interpolateSafe(float v000, float v001, float v010, float v011,
float v100, float v101, float v110, float v111, vec3 t) {
  t = clamp(t, 0.0, 1.0);

  float v00 = mix(v000, v100, t.x);
  float v01 = mix(v001, v101, t.x);
  float v10 = mix(v010, v110, t.x);
  float v11 = mix(v011, v111, t.x);

  float v0 = mix(v00, v10, t.y);
  float v1 = mix(v01, v11, t.y);

  return mix(v0, v1, t.z);
}

vec3 fade(vec3 t) {
  return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
}

float perlinNoise(vec3 position, float seed) {
  position += vec3(seed * 127.1, seed * 311.7, seed * 74.7);

  vec3 i = floor(position);
  vec3 f = fract(position);
  float h000 = hash31(i);
  float h001 = hash31(i + vec3(0, 0, 1));
  float h010 = hash31(i + vec3(0, 1, 0));
  float h011 = hash31(i + vec3(0, 1, 1));
  float h100 = hash31(i + vec3(1, 0, 0));
  float h101 = hash31(i + vec3(1, 0, 1));
  float h110 = hash31(i + vec3(1, 1, 0));
  float h111 = hash31(i + vec3(1, 1, 1));
  vec3 g000 = gradientPredefined(h000);
  vec3 g001 = gradientPredefined(h001);
  vec3 g010 = gradientPredefined(h010);
  vec3 g011 = gradientPredefined(h011);
  vec3 g100 = gradientPredefined(h100);
  vec3 g101 = gradientPredefined(h101);
  vec3 g110 = gradientPredefined(h110);
  vec3 g111 = gradientPredefined(h111);
  float v000 = dot(g000, f - vec3(0, 0, 0));
  float v001 = dot(g001, f - vec3(0, 0, 1));
  float v010 = dot(g010, f - vec3(0, 1, 0));
  float v011 = dot(g011, f - vec3(0, 1, 1));
  float v100 = dot(g100, f - vec3(1, 0, 0));
  float v101 = dot(g101, f - vec3(1, 0, 1));
  float v110 = dot(g110, f - vec3(1, 1, 0));
  float v111 = dot(g111, f - vec3(1, 1, 1));

  vec3 u = fade(f);
  return interpolateSafe(v000, v001, v010, v011, v100, v101, v110, v111, u);
}

float p_noise(vec3 position, int octaveCount, float persistence, float lacunarity) {
  float value = 0.0;
  float amplitude = 1.0;
  float frequency = 10.0;
  float maxValue = 0.0;
  octaveCount = clamp(octaveCount, 1, 8);

  for (int i = 0; i < octaveCount; i++) {
    float seed = float(i) * 0.7319;
    value += perlinNoise(position * frequency, seed) * amplitude;
    maxValue += amplitude;
    amplitude *= persistence;
    frequency *= lacunarity;
  }
  return value;
}

float get_max_amp(float persistence, float octaveCount) {
  persistence = clamp(persistence * 0.999, 0.0, 0.999);
  octaveCount = clamp(octaveCount, 1.0, 8.0);

  if (abs(persistence - 1.0) < 0.001) {
    return octaveCount;
  }

  return (1.0 - pow(persistence, octaveCount)) / max(1e-4, (1.0 - persistence));
}

void main() {
  vec2 uv = v_patternUV;
  uv *= .5;

  float t = .2 * u_time;

  vec3 p = vec3(uv, t);

  float octCount = floor(u_octaveCount);
  float noise = p_noise(p, int(octCount), u_persistence, u_lacunarity);

  float max_amp = get_max_amp(u_persistence, octCount);
  float noise_normalized = clamp((noise + max_amp) / max(1e-4, (2. * max_amp)) + (u_proportion - .5), 0.0, 1.0);
  float sharpness = clamp(u_softness, 0., 1.);
  float smooth_w = 0.5 * max(fwidth(noise_normalized), 0.001);
  float res = smoothstep(
  .5 - .5 * sharpness - smooth_w,
  .5 + .5 * sharpness + smooth_w,
  noise_normalized
  );

  vec3 fgColor = u_colorFront.rgb * u_colorFront.a;
  float fgOpacity = u_colorFront.a;
  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  float bgOpacity = u_colorBack.a;

  vec3 color = fgColor * res;
  float opacity = fgOpacity * res;

  color += bgColor * (1. - opacity);
  opacity += bgOpacity * (1. - opacity);

  ${be}

  fragColor = vec4(color, opacity);
}
`;var Nc={maxColorCount:5},Fc=`#version 300 es
precision mediump float;

uniform float u_time;

uniform float u_scale;

uniform sampler2D u_noiseTexture;

uniform vec4 u_colors[${Nc.maxColorCount}];
uniform float u_colorsCount;

uniform float u_stepsPerColor;
uniform vec4 u_colorGlow;
uniform vec4 u_colorGap;
uniform float u_distortion;
uniform float u_gap;
uniform float u_glow;

in vec2 v_patternUV;

out vec4 fragColor;

${V}
${Oi}

vec4 voronoi(vec2 x, float t) {
  vec2 ip = floor(x);
  vec2 fp = fract(x);

  vec2 mg, mr;
  float md = 8.;
  float rand = 0.;

  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 o = randomGB(ip + g);
      float raw_hash = o.x;
      o = .5 + u_distortion * sin(t + TWO_PI * o);
      vec2 r = g + o - fp;
      float d = dot(r, r);

      if (d < md) {
        md = d;
        mr = r;
        mg = g;
        rand = raw_hash;
      }
    }
  }

  md = 8.;
  for (int j = -2; j <= 2; j++) {
    for (int i = -2; i <= 2; i++) {
      vec2 g = mg + vec2(float(i), float(j));
      vec2 o = randomGB(ip + g);
      o = .5 + u_distortion * sin(t + TWO_PI * o);
      vec2 r = g + o - fp;
      if (dot(mr - r, mr - r) > .00001) {
        md = min(md, dot(.5 * (mr + r), normalize(r - mr)));
      }
    }
  }

  return vec4(md, mr, rand);
}

void main() {
  vec2 shape_uv = v_patternUV;
  shape_uv *= 1.25;

  float t = u_time;

  vec4 voronoiRes = voronoi(shape_uv, t);

  float shape = clamp(voronoiRes.w, 0., 1.);
  float mixer = shape * (u_colorsCount - 1.);
  mixer = (shape - .5 / u_colorsCount) * u_colorsCount;
  float steps = max(1., u_stepsPerColor);

  vec4 gradient = u_colors[0];
  gradient.rgb *= gradient.a;
  for (int i = 1; i < ${Nc.maxColorCount}; i++) {
    if (i >= int(u_colorsCount)) break;
    float localT = clamp(mixer - float(i - 1), 0.0, 1.0);
    localT = round(localT * steps) / steps;
    vec4 c = u_colors[i];
    c.rgb *= c.a;
    gradient = mix(gradient, c, localT);
  }

  if ((mixer < 0.) || (mixer > (u_colorsCount - 1.))) {
    float localT = mixer + 1.;
    if (mixer > (u_colorsCount - 1.)) {
      localT = mixer - (u_colorsCount - 1.);
    }
    localT = round(localT * steps) / steps;
    vec4 cFst = u_colors[0];
    cFst.rgb *= cFst.a;
    vec4 cLast = u_colors[int(u_colorsCount - 1.)];
    cLast.rgb *= cLast.a;
    gradient = mix(cLast, cFst, localT);
  }

  vec3 cellColor = gradient.rgb;
  float cellOpacity = gradient.a;

  float glows = length(voronoiRes.yz * u_glow);
  glows = pow(glows, 1.5);

  vec3 color = mix(cellColor, u_colorGlow.rgb * u_colorGlow.a, u_colorGlow.a * glows);
  float opacity = cellOpacity + u_colorGlow.a * glows;

  float edge = voronoiRes.x;
  float smoothEdge = .02 / (2. * u_scale) * (1. + .5 * u_gap);
  edge = smoothstep(u_gap - smoothEdge, u_gap + smoothEdge, edge);

  color = mix(u_colorGap.rgb * u_colorGap.a, color, edge);
  opacity = mix(u_colorGap.a, opacity, edge);

  fragColor = vec4(color, opacity);
}
`;var Qc=`#version 300 es
precision mediump float;

uniform vec4 u_colorFront;
uniform vec4 u_colorBack;
uniform float u_shape;
uniform float u_frequency;
uniform float u_amplitude;
uniform float u_spacing;
uniform float u_proportion;
uniform float u_softness;

in vec2 v_patternUV;

out vec4 fragColor;

${V}

void main() {
  vec2 shape_uv = v_patternUV;
  shape_uv *= 4.;

  float wave = .5 * cos(shape_uv.x * u_frequency * TWO_PI);
  float zigzag = 2. * abs(fract(shape_uv.x * u_frequency) - .5);
  float irregular = sin(shape_uv.x * .25 * u_frequency * TWO_PI) * cos(shape_uv.x * u_frequency * TWO_PI);
  float irregular2 = .75 * (sin(shape_uv.x * u_frequency * TWO_PI) + .5 * cos(shape_uv.x * .5 * u_frequency * TWO_PI));

  float offset = mix(zigzag, wave, smoothstep(0., 1., u_shape));
  offset = mix(offset, irregular, smoothstep(1., 2., u_shape));
  offset = mix(offset, irregular2, smoothstep(2., 3., u_shape));
  offset *= 2. * u_amplitude;

  float spacing = (.001 + u_spacing);
  float shape = .5 + .5 * sin((shape_uv.y + offset) * PI / spacing);

  float aa = .0001 + fwidth(shape);
  float dc = 1. - clamp(u_proportion, 0., 1.);
  float e0 = dc - u_softness - aa;
  float e1 = dc + u_softness + aa;
  float res = smoothstep(min(e0, e1), max(e0, e1), shape);

  vec3 fgColor = u_colorFront.rgb * u_colorFront.a;
  float fgOpacity = u_colorFront.a;
  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  float bgOpacity = u_colorBack.a;

  vec3 color = fgColor * res;
  float opacity = fgOpacity * res;

  color += bgColor * (1. - opacity);
  opacity += bgOpacity * (1. - opacity);

  fragColor = vec4(color, opacity);
}
`;var qc={maxColorCount:10},Hc=`#version 300 es
precision mediump float;

uniform float u_time;
uniform float u_scale;

uniform sampler2D u_noiseTexture;

uniform vec4 u_colors[${qc.maxColorCount}];
uniform float u_colorsCount;
uniform float u_proportion;
uniform float u_softness;
uniform float u_shape;
uniform float u_shapeScale;
uniform float u_distortion;
uniform float u_swirl;
uniform float u_swirlIterations;

in vec2 v_patternUV;

out vec4 fragColor;

${V}
${P}
float randomG(vec2 p) {
  vec2 uv = floor(p) / 100. + .5;
  return texture(u_noiseTexture, fract(uv)).g;
}
float valueNoise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = randomG(i);
  float b = randomG(i + vec2(1.0, 0.0));
  float c = randomG(i + vec2(0.0, 1.0));
  float d = randomG(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  float x1 = mix(a, b, u.x);
  float x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}


void main() {
  vec2 uv = v_patternUV;
  uv *= .5;

  const float firstFrameOffset = 118.;
  float t = 0.0625 * (u_time + firstFrameOffset);

  float n1 = valueNoise(uv * 1. + t);
  float n2 = valueNoise(uv * 2. - t);
  float angle = n1 * TWO_PI;
  uv.x += 4. * u_distortion * n2 * cos(angle);
  uv.y += 4. * u_distortion * n2 * sin(angle);

  float swirl = u_swirl;
  for (int i = 1; i <= 20; i++) {
    if (i >= int(u_swirlIterations)) break;
    float iFloat = float(i);
    //    swirl *= (1. - smoothstep(.0, .25, length(fwidth(uv))));
    uv.x += swirl / iFloat * cos(t + iFloat * 1.5 * uv.y);
    uv.y += swirl / iFloat * cos(t + iFloat * 1. * uv.x);
  }

  float proportion = clamp(u_proportion, 0., 1.);

  float shape = 0.;
  if (u_shape < .5) {
    vec2 checksShape_uv = uv * (.5 + 3.5 * u_shapeScale);
    shape = .5 + .5 * sin(checksShape_uv.x) * cos(checksShape_uv.y);
    shape += .48 * sign(proportion - .5) * pow(abs(proportion - .5), .5);
  } else if (u_shape < 1.5) {
    vec2 stripesShape_uv = uv * (2. * u_shapeScale);
    float f = fract(stripesShape_uv.y);
    shape = smoothstep(.0, .55, f) * (1.0 - smoothstep(.45, 1., f));
    shape += .48 * sign(proportion - .5) * pow(abs(proportion - .5), .5);
  } else {
    float shapeScaling = 5. * (1. - u_shapeScale);
    float e0 = 0.45 - shapeScaling;
    float e1 = 0.55 + shapeScaling;
    shape = smoothstep(min(e0, e1), max(e0, e1), 1.0 - uv.y + 0.3 * (proportion - 0.5));
  }

  float mixer = shape * (u_colorsCount - 1.);
  vec4 gradient = u_colors[0];
  gradient.rgb *= gradient.a;
  float aa = fwidth(shape);
  for (int i = 1; i < ${qc.maxColorCount}; i++) {
    if (i >= int(u_colorsCount)) break;
    float m = clamp(mixer - float(i - 1), 0.0, 1.0);

    float localMixerStart = floor(m);
    float softness = .5 * u_softness + fwidth(m);
    float smoothed = smoothstep(max(0., .5 - softness - aa), min(1., .5 + softness + aa), m - localMixerStart);
    float stepped = localMixerStart + smoothed;

    m = mix(stepped, m, u_softness);

    vec4 c = u_colors[i];
    c.rgb *= c.a;
    gradient = mix(gradient, c, m);
  }

  vec3 color = gradient.rgb;
  float opacity = gradient.a;

  ${be}

  fragColor = vec4(color, opacity);
}
`,Ql={checks:0,stripes:1,edge:2};var Xc={maxColorCount:5},Lc=`#version 300 es
precision mediump float;

uniform float u_time;

uniform sampler2D u_noiseTexture;

uniform vec4 u_colorBack;
uniform vec4 u_colorBloom;
uniform vec4 u_colors[${Xc.maxColorCount}];
uniform float u_colorsCount;

uniform float u_density;
uniform float u_spotty;
uniform float u_midSize;
uniform float u_midIntensity;
uniform float u_intensity;
uniform float u_bloom;

in vec2 v_objectUV;

out vec4 fragColor;

${V}
${P}
${aa}
float valueNoise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = randomR(i);
  float b = randomR(i + vec2(1.0, 0.0));
  float c = randomR(i + vec2(0.0, 1.0));
  float d = randomR(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  float x1 = mix(a, b, u.x);
  float x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}

${fo}

float raysShape(vec2 uv, float r, float freq, float intensity, float radius) {
  float a = atan(uv.y, uv.x);
  vec2 left = vec2(a * freq, r);
  vec2 right = vec2(fract(a / TWO_PI) * TWO_PI * freq, r);
  float n_left = pow(valueNoise(left), intensity);
  float n_right = pow(valueNoise(right), intensity);
  float shape = mix(n_right, n_left, smoothstep(-.15, .15, uv.x));
  return shape;
}

void main() {
  vec2 shape_uv = v_objectUV;

  float t = .2 * u_time;

  float radius = length(shape_uv);
  float spots = 6.5 * abs(u_spotty);

  float intensity = 4. - 3. * clamp(u_intensity, 0., 1.);

  float delta = 1. - smoothstep(0., 1., radius);

  float midSize = 10. * abs(u_midSize);
  float ms_lo = 0.02 * midSize;
  float ms_hi = max(midSize, 1e-6);
  float middleShape = pow(u_midIntensity, 0.3) * (1. - smoothstep(ms_lo, ms_hi, 3.0 * radius));
  middleShape = pow(middleShape, 5.0);

  vec3 accumColor = vec3(0.0);
  float accumAlpha = 0.0;

  for (int i = 0; i < ${Xc.maxColorCount}; i++) {
    if (i >= int(u_colorsCount)) break;

    vec2 rotatedUV = rotate(shape_uv, float(i) + 1.0);

    float r1 = radius * (1.0 + 0.4 * float(i)) - 3.0 * t;
    float r2 = 0.5 * radius * (1.0 + spots) - 2.0 * t;
    float density = 6. * u_density + step(.5, u_density) * pow(4.5 * (u_density - .5), 4.);
    float f = mix(1.0, 3.0 + 0.5 * float(i), hash11(float(i) * 15.)) * density;

    float ray = raysShape(rotatedUV, r1, 5.0 * f, intensity, radius);
    ray *= raysShape(rotatedUV, r2, 4.0 * f, intensity, radius);
    ray += (1. + 4. * ray) * middleShape;
    ray = clamp(ray, 0.0, 1.0);

    float srcAlpha = u_colors[i].a * ray;
    vec3 srcColor = u_colors[i].rgb * srcAlpha;

    vec3 alphaBlendColor = accumColor + (1.0 - accumAlpha) * srcColor;
    float alphaBlendAlpha = accumAlpha + (1.0 - accumAlpha) * srcAlpha;

    vec3 addBlendColor = accumColor + srcColor;
    float addBlendAlpha = accumAlpha + srcAlpha;

    accumColor = mix(alphaBlendColor, addBlendColor, u_bloom);
    accumAlpha = mix(alphaBlendAlpha, addBlendAlpha, u_bloom);
  }

  float overlayAlpha = u_colorBloom.a;
  vec3 overlayColor = u_colorBloom.rgb * overlayAlpha;

  vec3 colorWithOverlay = accumColor + accumAlpha * overlayColor;
  accumColor = mix(accumColor, colorWithOverlay, u_bloom);

  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;

  vec3 color = accumColor + (1. - accumAlpha) * bgColor;
  float opacity = accumAlpha + (1. - accumAlpha) * u_colorBack.a;
  color = clamp(color, 0., 1.);
  opacity = clamp(opacity, 0., 1.);

  ${be}

  fragColor = vec4(color, opacity);
}
`;var jc=`#version 300 es
precision mediump float;

uniform float u_time;

uniform vec4 u_colorBack;
uniform vec4 u_colorFront;
uniform float u_density;
uniform float u_distortion;
uniform float u_strokeWidth;
uniform float u_strokeCap;
uniform float u_strokeTaper;
uniform float u_noise;
uniform float u_noiseFrequency;
uniform float u_softness;

in vec2 v_patternUV;

out vec4 fragColor;

${V}
${_t}

void main() {
  vec2 uv = 2. * v_patternUV;

  float t = u_time;
  float l = length(uv);
  float density = clamp(u_density, 0., 1.);
  l = pow(max(l, 1e-6), density);
  float angle = atan(uv.y, uv.x) - t;
  float angleNormalised = angle / TWO_PI;

  angleNormalised += .125 * u_noise * snoise(16. * pow(u_noiseFrequency, 3.) * uv);

  float offset = l + angleNormalised;
  offset -= u_distortion * (sin(4. * l - .5 * t) * cos(PI + l + .5 * t));
  float stripe = fract(offset);

  float shape = 2. * abs(stripe - .5);
  float width = 1. - clamp(u_strokeWidth, .005 * u_strokeTaper, 1.);


  float wCap = mix(width, (1. - stripe) * (1. - step(.5, stripe)), (1. - clamp(l, 0., 1.)));
  width = mix(width, wCap, u_strokeCap);
  width *= (1. - clamp(u_strokeTaper, 0., 1.) * l);

  float fw = fwidth(offset);
  float fwMult = 4. - 3. * (smoothstep(.05, .4, 2. * u_strokeWidth) * smoothstep(.05, .4, 2. * (1. - u_strokeWidth)));
  float pixelSize = mix(fwMult * fw, fwidth(shape), clamp(fw, 0., 1.));
  pixelSize = mix(pixelSize, .002, u_strokeCap * (1. - clamp(l, 0., 1.)));

  float res = smoothstep(width - pixelSize - u_softness, width + pixelSize + u_softness, shape);

  vec3 fgColor = u_colorFront.rgb * u_colorFront.a;
  float fgOpacity = u_colorFront.a;
  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  float bgOpacity = u_colorBack.a;

  vec3 color = fgColor * res;
  float opacity = fgOpacity * res;

  color += bgColor * (1. - opacity);
  opacity += bgOpacity * (1. - opacity);

  ${be}

  fragColor = vec4(color, opacity);
}
`;var Kc={maxColorCount:10},Ic=`#version 300 es
precision mediump float;

uniform float u_time;

uniform vec4 u_colorBack;
uniform vec4 u_colors[${Kc.maxColorCount}];
uniform float u_colorsCount;
uniform float u_bandCount;
uniform float u_twist;
uniform float u_center;
uniform float u_proportion;
uniform float u_softness;
uniform float u_noise;
uniform float u_noiseFrequency;

in vec2 v_objectUV;

out vec4 fragColor;

${V}
${_t}
${P}

void main() {
  vec2 shape_uv = v_objectUV;

  float l = length(shape_uv);
  l = max(1e-4, l);

  float t = u_time;

  float angle = ceil(u_bandCount) * atan(shape_uv.y, shape_uv.x) + t;
  float angle_norm = angle / TWO_PI;

  float twist = 3. * clamp(u_twist, 0., 1.);
  float offset = pow(l, -twist) + angle_norm;

  float shape = fract(offset);
  shape = 1. - abs(2. * shape - 1.);
  shape += u_noise * snoise(15. * pow(u_noiseFrequency, 2.) * shape_uv);

  float mid = smoothstep(.2, .2 + .8 * u_center, pow(l, twist));
  shape = mix(0., shape, mid);

  float proportion = clamp(u_proportion, 0., 1.);
  float exponent = mix(.25, 1., proportion * 2.);
  exponent = mix(exponent, 10., max(0., proportion * 2. - 1.));
  shape = pow(shape, exponent);

  float mixer = shape * u_colorsCount;
  vec4 gradient = u_colors[0];
  gradient.rgb *= gradient.a;

  float outerShape = 0.;
  for (int i = 1; i < ${Kc.maxColorCount+1}; i++) {
    if (i > int(u_colorsCount)) break;

    float m = clamp(mixer - float(i - 1), 0., 1.);
    float aa = fwidth(m);
    m = smoothstep(.5 - .5 * u_softness - aa, .5 + .5 * u_softness + aa, m);

    if (i == 1) {
      outerShape = m;
    }

    vec4 c = u_colors[i - 1];
    c.rgb *= c.a;
    gradient = mix(gradient, c, m);
  }

  float midAA = .1 * fwidth(pow(l, -twist));
  float outerMid = smoothstep(.2, .2 + midAA, pow(l, twist));
  outerShape = mix(0., outerShape, outerMid);

  vec3 color = gradient.rgb * outerShape;
  float opacity = gradient.a * outerShape;

  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  color = color + bgColor * (1.0 - opacity);
  opacity = opacity + u_colorBack.a * (1.0 - opacity);

  ${be}

  fragColor = vec4(color, opacity);
}
`;var Zc=`#version 300 es
precision mediump float;

uniform float u_time;

uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_originX;
uniform float u_originY;
uniform float u_worldWidth;
uniform float u_worldHeight;
uniform float u_fit;
uniform float u_scale;
uniform float u_rotation;
uniform float u_offsetX;
uniform float u_offsetY;

uniform float u_pxSize;
uniform vec4 u_colorBack;
uniform vec4 u_colorFront;
uniform float u_shape;
uniform float u_type;

out vec4 fragColor;

${_t}
${V}
${fo}
${ot}

float getSimplexNoise(vec2 uv, float t) {
  float noise = .5 * snoise(uv - vec2(0., .3 * t));
  noise += .5 * snoise(2. * uv + vec2(0., .32 * t));

  return noise;
}

const int bayer2x2[4] = int[4](0, 2, 3, 1);
const int bayer4x4[16] = int[16](
0, 8, 2, 10,
12, 4, 14, 6,
3, 11, 1, 9,
15, 7, 13, 5
);

const int bayer8x8[64] = int[64](
0, 32, 8, 40, 2, 34, 10, 42,
48, 16, 56, 24, 50, 18, 58, 26,
12, 44, 4, 36, 14, 46, 6, 38,
60, 28, 52, 20, 62, 30, 54, 22,
3, 35, 11, 43, 1, 33, 9, 41,
51, 19, 59, 27, 49, 17, 57, 25,
15, 47, 7, 39, 13, 45, 5, 37,
63, 31, 55, 23, 61, 29, 53, 21
);

float getBayerValue(vec2 uv, int size) {
  ivec2 pos = ivec2(fract(uv / float(size)) * float(size));
  int index = pos.y * size + pos.x;

  if (size == 2) {
    return float(bayer2x2[index]) / 4.0;
  } else if (size == 4) {
    return float(bayer4x4[index]) / 16.0;
  } else if (size == 8) {
    return float(bayer8x8[index]) / 64.0;
  }
  return 0.0;
}


void main() {
  float t = .5 * u_time;

  float pxSize = u_pxSize * u_pixelRatio;
  vec2 pxSizeUV = gl_FragCoord.xy - .5 * u_resolution;
  pxSizeUV /= pxSize;
  vec2 canvasPixelizedUV = (floor(pxSizeUV) + .5) * pxSize;
  vec2 normalizedUV = canvasPixelizedUV / u_resolution;

  vec2 ditheringNoiseUV = canvasPixelizedUV;
  vec2 shapeUV = normalizedUV;

  vec2 boxOrigin = vec2(.5 - u_originX, u_originY - .5);
  vec2 givenBoxSize = vec2(u_worldWidth, u_worldHeight);
  givenBoxSize = max(givenBoxSize, vec2(1.)) * u_pixelRatio;
  float r = u_rotation * PI / 180.;
  mat2 graphicRotation = mat2(cos(r), sin(r), -sin(r), cos(r));
  vec2 graphicOffset = vec2(-u_offsetX, u_offsetY);

  float patternBoxRatio = givenBoxSize.x / givenBoxSize.y;
  vec2 boxSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );
  
  if (u_shape > 3.5) {
    vec2 objectBoxSize = vec2(0.);
    // fit = none
    objectBoxSize.x = min(boxSize.x, boxSize.y);
    if (u_fit == 1.) { // fit = contain
      objectBoxSize.x = min(u_resolution.x, u_resolution.y);
    } else if (u_fit == 2.) { // fit = cover
      objectBoxSize.x = max(u_resolution.x, u_resolution.y);
    }
    objectBoxSize.y = objectBoxSize.x;
    vec2 objectWorldScale = u_resolution.xy / objectBoxSize;

    shapeUV *= objectWorldScale;
    shapeUV += boxOrigin * (objectWorldScale - 1.);
    shapeUV += vec2(-u_offsetX, u_offsetY);
    shapeUV /= u_scale;
    shapeUV = graphicRotation * shapeUV;
  } else {
    vec2 patternBoxSize = vec2(0.);
    // fit = none
    patternBoxSize.x = patternBoxRatio * min(boxSize.x / patternBoxRatio, boxSize.y);
    float patternWorldNoFitBoxWidth = patternBoxSize.x;
    if (u_fit == 1.) { // fit = contain
      patternBoxSize.x = patternBoxRatio * min(u_resolution.x / patternBoxRatio, u_resolution.y);
    } else if (u_fit == 2.) { // fit = cover
      patternBoxSize.x = patternBoxRatio * max(u_resolution.x / patternBoxRatio, u_resolution.y);
    }
    patternBoxSize.y = patternBoxSize.x / patternBoxRatio;
    vec2 patternWorldScale = u_resolution.xy / patternBoxSize;

    shapeUV += vec2(-u_offsetX, u_offsetY) / patternWorldScale;
    shapeUV += boxOrigin;
    shapeUV -= boxOrigin / patternWorldScale;
    shapeUV *= u_resolution.xy;
    shapeUV /= u_pixelRatio;
    if (u_fit > 0.) {
      shapeUV *= (patternWorldNoFitBoxWidth / patternBoxSize.x);
    }
    shapeUV /= u_scale;
    shapeUV = graphicRotation * shapeUV;
    shapeUV += boxOrigin / patternWorldScale;
    shapeUV -= boxOrigin;
    shapeUV += .5;
  }

  float shape = 0.;
  if (u_shape < 1.5) {
    // Simplex noise
    shapeUV *= .001;

    shape = 0.5 + 0.5 * getSimplexNoise(shapeUV, t);
    shape = smoothstep(0.3, 0.9, shape);

  } else if (u_shape < 2.5) {
    // Warp
    shapeUV *= .003;

    for (float i = 1.0; i < 6.0; i++) {
      shapeUV.x += 0.6 / i * cos(i * 2.5 * shapeUV.y + t);
      shapeUV.y += 0.6 / i * cos(i * 1.5 * shapeUV.x + t);
    }

    shape = .15 / max(0.001, abs(sin(t - shapeUV.y - shapeUV.x)));
    shape = smoothstep(0.02, 1., shape);

  } else if (u_shape < 3.5) {
    // Dots
    shapeUV *= .05;

    float stripeIdx = floor(2. * shapeUV.x / TWO_PI);
    float rand = hash11(stripeIdx * 10.);
    rand = sign(rand - .5) * pow(.1 + abs(rand), .4);
    shape = sin(shapeUV.x) * cos(shapeUV.y - 5. * rand * t);
    shape = pow(abs(shape), 6.);

  } else if (u_shape < 4.5) {
    // Sine wave
    shapeUV *= 4.;

    float wave = cos(.5 * shapeUV.x - 2. * t) * sin(1.5 * shapeUV.x + t) * (.75 + .25 * cos(3. * t));
    shape = 1. - smoothstep(-1., 1., shapeUV.y + wave);

  } else if (u_shape < 5.5) {
    // Ripple

    float dist = length(shapeUV);
    float waves = sin(pow(dist, 1.7) * 7. - 3. * t) * .5 + .5;
    shape = waves;

  } else if (u_shape < 6.5) {
    // Swirl

    float l = length(shapeUV);
    float angle = 6. * atan(shapeUV.y, shapeUV.x) + 4. * t;
    float twist = 1.2;
    float offset = 1. / pow(max(l, 1e-6), twist) + angle / TWO_PI;
    float mid = smoothstep(0., 1., pow(l, twist));
    shape = mix(0., fract(offset), mid);

  } else {
    // Sphere
    shapeUV *= 2.;

    float d = 1. - pow(length(shapeUV), 2.);
    vec3 pos = vec3(shapeUV, sqrt(max(0., d)));
    vec3 lightPos = normalize(vec3(cos(1.5 * t), .8, sin(1.25 * t)));
    shape = .5 + .5 * dot(lightPos, pos);
    shape *= step(0., d);
  }


  int type = int(floor(u_type));
  float dithering = 0.0;

  switch (type) {
    case 1: {
      dithering = step(hash21(ditheringNoiseUV), shape);
    } break;
    case 2:
    dithering = getBayerValue(pxSizeUV, 2);
    break;
    case 3:
    dithering = getBayerValue(pxSizeUV, 4);
    break;
    default :
    dithering = getBayerValue(pxSizeUV, 8);
    break;
  }

  dithering -= .5;
  float res = step(.5, shape + dithering);

  vec3 fgColor = u_colorFront.rgb * u_colorFront.a;
  float fgOpacity = u_colorFront.a;
  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  float bgOpacity = u_colorBack.a;

  vec3 color = fgColor * res;
  float opacity = fgOpacity * res;

  color += bgColor * (1. - opacity);
  opacity += bgOpacity * (1. - opacity);

  fragColor = vec4(color, opacity);
}
`,ql={simplex:1,warp:2,dots:3,wave:4,ripple:5,swirl:6,sphere:7},mo={random:1,"2x2":2,"4x4":3,"8x8":4};var Wc={maxColorCount:7},Jc=`#version 300 es
precision lowp float;

uniform mediump float u_time;
uniform mediump vec2 u_resolution;
uniform mediump float u_pixelRatio;

uniform sampler2D u_noiseTexture;

uniform vec4 u_colorBack;
uniform vec4 u_colors[${Wc.maxColorCount}];
uniform float u_colorsCount;
uniform float u_softness;
uniform float u_intensity;
uniform float u_noise;
uniform float u_shape;

uniform mediump float u_originX;
uniform mediump float u_originY;
uniform mediump float u_worldWidth;
uniform mediump float u_worldHeight;
uniform mediump float u_fit;

uniform mediump float u_scale;
uniform mediump float u_rotation;
uniform mediump float u_offsetX;
uniform mediump float u_offsetY;

in vec2 v_objectUV;
in vec2 v_patternUV;
in vec2 v_objectBoxSize;
in vec2 v_patternBoxSize;

out vec4 fragColor;

${V}
${_t}
${P}
${aa}

float valueNoiseR(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = randomR(i);
  float b = randomR(i + vec2(1.0, 0.0));
  float c = randomR(i + vec2(0.0, 1.0));
  float d = randomR(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  float x1 = mix(a, b, u.x);
  float x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}
vec4 fbmR(vec2 n0, vec2 n1, vec2 n2, vec2 n3) {
  float amplitude = 0.2;
  vec4 total = vec4(0.);
  for (int i = 0; i < 3; i++) {
    n0 = rotate(n0, 0.3);
    n1 = rotate(n1, 0.3);
    n2 = rotate(n2, 0.3);
    n3 = rotate(n3, 0.3);
    total.x += valueNoiseR(n0) * amplitude;
    total.y += valueNoiseR(n1) * amplitude;
    total.z += valueNoiseR(n2) * amplitude;
    total.z += valueNoiseR(n3) * amplitude;
    n0 *= 1.99;
    n1 *= 1.99;
    n2 *= 1.99;
    n3 *= 1.99;
    amplitude *= 0.6;
  }
  return total;
}

${fo}

vec2 truchet(vec2 uv, float idx){
  idx = fract(((idx - .5) * 2.));
  if (idx > 0.75) {
    uv = vec2(1.0) - uv;
  } else if (idx > 0.5) {
    uv = vec2(1.0 - uv.x, uv.y);
  } else if (idx > 0.25) {
    uv = 1.0 - vec2(1.0 - uv.x, uv.y);
  }
  return uv;
}

void main() {

  const float firstFrameOffset = 7.;
  float t = .1 * (u_time + firstFrameOffset);

  vec2 shape_uv = vec2(0.);
  vec2 grain_uv = vec2(0.);

  float r = u_rotation * PI / 180.;
  float cr = cos(r);
  float sr = sin(r);
  mat2 graphicRotation = mat2(cr, sr, -sr, cr);
  vec2 graphicOffset = vec2(-u_offsetX, u_offsetY);

  if (u_shape > 3.5) {
    shape_uv = v_objectUV;
    grain_uv = shape_uv;

    // apply inverse transform to grain_uv so it respects the originXY
    grain_uv = transpose(graphicRotation) * grain_uv;
    grain_uv *= u_scale;
    grain_uv -= graphicOffset;
    grain_uv *= v_objectBoxSize;
    grain_uv *= .7;
  } else {
    shape_uv = .5 * v_patternUV;
    grain_uv = 100. * v_patternUV;

    // apply inverse transform to grain_uv so it respects the originXY
    grain_uv = transpose(graphicRotation) * grain_uv;
    grain_uv *= u_scale;
    if (u_fit > 0.) {
      vec2 givenBoxSize = vec2(u_worldWidth, u_worldHeight);
      givenBoxSize = max(givenBoxSize, vec2(1.)) * u_pixelRatio;
      float patternBoxRatio = givenBoxSize.x / givenBoxSize.y;
      vec2 patternBoxGivenSize = vec2(
      (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
      (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
      );
      patternBoxRatio = patternBoxGivenSize.x / patternBoxGivenSize.y;
      float patternBoxNoFitBoxWidth = patternBoxRatio * min(patternBoxGivenSize.x / patternBoxRatio, patternBoxGivenSize.y);
      grain_uv /= (patternBoxNoFitBoxWidth / v_patternBoxSize.x);
    }
    vec2 patternBoxScale = u_resolution.xy / v_patternBoxSize;
    grain_uv -= graphicOffset / patternBoxScale;
    grain_uv *= 1.6;
  }


  float shape = 0.;

  if (u_shape < 1.5) {
    // Sine wave

    float wave = cos(.5 * shape_uv.x - 4. * t) * sin(1.5 * shape_uv.x + 2. * t) * (.75 + .25 * cos(6. * t));
    shape = 1. - smoothstep(-1., 1., shape_uv.y + wave);

  } else if (u_shape < 2.5) {
    // Grid (dots)

    float stripeIdx = floor(2. * shape_uv.x / TWO_PI);
    float rand = hash11(stripeIdx * 100.);
    rand = sign(rand - .5) * pow(4. * abs(rand), .3);
    shape = sin(shape_uv.x) * cos(shape_uv.y - 5. * rand * t);
    shape = pow(abs(shape), 4.);

  } else if (u_shape < 3.5) {
    // Truchet pattern

    float n2 = valueNoiseR(shape_uv * .4 - 3.75 * t);
    shape_uv.x += 10.;
    shape_uv *= .6;

    vec2 tile = truchet(fract(shape_uv), randomR(floor(shape_uv)));

    float distance1 = length(tile);
    float distance2 = length(tile - vec2(1.));

    n2 -= .5;
    n2 *= .1;
    shape = smoothstep(.2, .55, distance1 + n2) * (1. - smoothstep(.45, .8, distance1 - n2));
    shape += smoothstep(.2, .55, distance2 + n2) * (1. - smoothstep(.45, .8, distance2 - n2));

    shape = pow(shape, 1.5);

  } else if (u_shape < 4.5) {
    // Corners

    shape_uv *= .6;
    vec2 outer = vec2(.5);

    vec2 bl = smoothstep(vec2(0.), outer, shape_uv + vec2(.1 + .1 * sin(3. * t), .2 - .1 * sin(5.25 * t)));
    vec2 tr = smoothstep(vec2(0.), outer, 1. - shape_uv);
    shape = 1. - bl.x * bl.y * tr.x * tr.y;

    shape_uv = -shape_uv;
    bl = smoothstep(vec2(0.), outer, shape_uv + vec2(.1 + .1 * sin(3. * t), .2 - .1 * cos(5.25 * t)));
    tr = smoothstep(vec2(0.), outer, 1. - shape_uv);
    shape -= bl.x * bl.y * tr.x * tr.y;

    shape = 1. - smoothstep(0., 1., shape);

  } else if (u_shape < 5.5) {
    // Ripple

    shape_uv *= 2.;
    float dist = length(.4 * shape_uv);
    float waves = sin(pow(dist, 1.2) * 5. - 3. * t) * .5 + .5;
    shape = waves;

  } else if (u_shape < 6.5) {
    // Blob

    t *= 2.;

    vec2 f1_traj = .25 * vec2(1.3 * sin(t), .2 + 1.3 * cos(.6 * t + 4.));
    vec2 f2_traj = .2 * vec2(1.2 * sin(-t), 1.3 * sin(1.6 * t));
    vec2 f3_traj = .25 * vec2(1.7 * cos(-.6 * t), cos(-1.6 * t));
    vec2 f4_traj = .3 * vec2(1.4 * cos(.8 * t), 1.2 * sin(-.6 * t - 3.));

    shape = .5 * pow(1. - clamp(0., 1., length(shape_uv + f1_traj)), 5.);
    shape += .5 * pow(1. - clamp(0., 1., length(shape_uv + f2_traj)), 5.);
    shape += .5 * pow(1. - clamp(0., 1., length(shape_uv + f3_traj)), 5.);
    shape += .5 * pow(1. - clamp(0., 1., length(shape_uv + f4_traj)), 5.);

    shape = smoothstep(.0, .9, shape);
    float edge = smoothstep(.25, .3, shape);
    shape = mix(.0, shape, edge);

  } else {
    // Sphere

    shape_uv *= 2.;
    float d = 1. - pow(length(shape_uv), 2.);
    vec3 pos = vec3(shape_uv, sqrt(max(d, 0.)));
    vec3 lightPos = normalize(vec3(cos(1.5 * t), .8, sin(1.25 * t)));
    shape = .5 + .5 * dot(lightPos, pos);
    shape *= step(0., d);
  }

  float baseNoise = snoise(grain_uv * .5);
  vec4 fbmVals = fbmR(
  .002 * grain_uv + 10.,
  .003 * grain_uv,
  .001 * grain_uv,
  rotate(.4 * grain_uv, 2.)
  );
  float grainDist = baseNoise * snoise(grain_uv * .2) - fbmVals.x - fbmVals.y;
  float rawNoise = .75 * baseNoise - fbmVals.w - fbmVals.z;
  float noise = clamp(rawNoise, 0., 1.);

  shape += u_intensity * 2. / u_colorsCount * (grainDist + .5);
  shape += u_noise * 10. / u_colorsCount * noise;

  float aa = fwidth(shape);

  shape = clamp(shape - .5 / u_colorsCount, 0., 1.);
  float totalShape = smoothstep(0., u_softness + 2. * aa, clamp(shape * u_colorsCount, 0., 1.));
  float mixer = shape * (u_colorsCount - 1.);

  int cntStop = int(u_colorsCount) - 1;
  vec4 gradient = u_colors[0];
  gradient.rgb *= gradient.a;
  for (int i = 1; i < ${Wc.maxColorCount}; i++) {
    if (i > cntStop) break;

    float localT = clamp(mixer - float(i - 1), 0., 1.);
    localT = smoothstep(.5 - .5 * u_softness - aa, .5 + .5 * u_softness + aa, localT);

    vec4 c = u_colors[i];
    c.rgb *= c.a;
    gradient = mix(gradient, c, localT);
  }

  vec3 color = gradient.rgb * totalShape;
  float opacity = gradient.a * totalShape;

  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  color = color + bgColor * (1.0 - opacity);
  opacity = opacity + u_colorBack.a * (1.0 - opacity);

  fragColor = vec4(color, opacity);
}
`,Hl={wave:1,dots:2,truchet:3,corners:4,ripple:5,blob:6,sphere:7};var Tn={maxColorCount:5,maxSpots:4},Pc=`#version 300 es
precision lowp float;

uniform float u_time;

uniform vec4 u_colorBack;
uniform vec4 u_colors[${Tn.maxColorCount}];
uniform float u_colorsCount;
uniform float u_roundness;
uniform float u_thickness;
uniform float u_marginLeft;
uniform float u_marginRight;
uniform float u_marginTop;
uniform float u_marginBottom;
uniform float u_aspectRatio;
uniform float u_softness;
uniform float u_intensity;
uniform float u_bloom;
uniform float u_spotSize;
uniform float u_spots;
uniform float u_pulse;
uniform float u_smoke;
uniform float u_smokeSize;

uniform sampler2D u_noiseTexture;

in vec2 v_responsiveUV;
in vec2 v_responsiveBoxGivenSize;
in vec2 v_patternUV;

out vec4 fragColor;

${V}

float beat(float time) {
  float first = pow(abs(sin(time * TWO_PI)), 10.);
  float second = pow(abs(sin((time - .15) * TWO_PI)), 10.);

  return clamp(first + 0.6 * second, 0.0, 1.0);
}

float sst(float edge0, float edge1, float x) {
  return smoothstep(edge0, edge1, x);
}

float roundedBox(vec2 uv, vec2 halfSize, float distance, float cornerDistance, float thickness, float softness) {
  float borderDistance = abs(distance);
  float aa = 2. * fwidth(distance);
  float border = 1. - sst(min(mix(thickness, -thickness, softness), thickness + aa), max(mix(thickness, -thickness, softness), thickness + aa), borderDistance);
  float cornerFadeCircles = 0.;
  cornerFadeCircles = mix(1., cornerFadeCircles, sst(0., 1., length((uv + halfSize) / thickness)));
  cornerFadeCircles = mix(1., cornerFadeCircles, sst(0., 1., length((uv - vec2(-halfSize.x, halfSize.y)) / thickness)));
  cornerFadeCircles = mix(1., cornerFadeCircles, sst(0., 1., length((uv - vec2(halfSize.x, -halfSize.y)) / thickness)));
  cornerFadeCircles = mix(1., cornerFadeCircles, sst(0., 1., length((uv - halfSize) / thickness)));
  aa = fwidth(cornerDistance);
  float cornerFade = sst(0., mix(aa, thickness, softness), cornerDistance);
  cornerFade *= cornerFadeCircles;
  border += cornerFade;
  return border;
}

${Oi}

float randomG(vec2 p) {
  vec2 uv = floor(p) / 100. + .5;
  return texture(u_noiseTexture, fract(uv)).g;
}
float valueNoise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = randomG(i);
  float b = randomG(i + vec2(1.0, 0.0));
  float c = randomG(i + vec2(0.0, 1.0));
  float d = randomG(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  float x1 = mix(a, b, u.x);
  float x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}

void main() {
  const float firstFrameOffset = 109.;
  float t = 1.2 * (u_time + firstFrameOffset);

  vec2 borderUV = v_responsiveUV;
  float pulse = u_pulse * beat(.18 * u_time);

  float canvasRatio = v_responsiveBoxGivenSize.x / v_responsiveBoxGivenSize.y;
  vec2 halfSize = vec2(.5);
  borderUV.x *= max(canvasRatio, 1.);
  borderUV.y /= min(canvasRatio, 1.);
  halfSize.x *= max(canvasRatio, 1.);
  halfSize.y /= min(canvasRatio, 1.);

  float mL = u_marginLeft;
  float mR = u_marginRight;
  float mT = u_marginTop;
  float mB = u_marginBottom;
  float mX = mL + mR;
  float mY = mT + mB;

  if (u_aspectRatio > 0.) {
    float shapeRatio = canvasRatio * (1. - mX) / max(1. - mY, 1e-6);
    float freeX = shapeRatio > 1. ? (1. - mX) * (1. - 1. / max(abs(shapeRatio), 1e-6)) : 0.;
    float freeY = shapeRatio < 1. ? (1. - mY) * (1. - shapeRatio) : 0.;
    mL += freeX * 0.5;
    mR += freeX * 0.5;
    mT += freeY * 0.5;
    mB += freeY * 0.5;
    mX = mL + mR;
    mY = mT + mB;
  }

  float thickness = .5 * u_thickness * min(halfSize.x, halfSize.y);

  halfSize.x *= (1. - mX);
  halfSize.y *= (1. - mY);

  vec2 centerShift = vec2(
  (mL - mR) * max(canvasRatio, 1.) * 0.5,
  (mB - mT) / min(canvasRatio, 1.) * 0.5
  );

  borderUV -= centerShift;
  halfSize -= mix(thickness, 0., u_softness);

  float radius = mix(0., min(halfSize.x, halfSize.y), u_roundness);
  vec2 d = abs(borderUV) - halfSize + radius;
  float outsideDistance = length(max(d, .0001)) - radius;
  float insideDistance = min(max(d.x, d.y), .0001);
  float cornerDistance = abs(min(max(d.x, d.y) - .45 * radius, .0));
  float distance = outsideDistance + insideDistance;

  float borderThickness = mix(thickness, 3. * thickness, u_softness);
  float border = roundedBox(borderUV, halfSize, distance, cornerDistance, borderThickness, u_softness);
  border = pow(border, 1. + u_softness);

  vec2 smokeUV = .3 * u_smokeSize * v_patternUV;
  float smoke = clamp(3. * valueNoise(2.7 * smokeUV + .5 * t), 0., 1.);
  smoke -= valueNoise(3.4 * smokeUV - .5 * t);
  float smokeThickness = thickness + .2;
  smokeThickness = min(.4, max(smokeThickness, .1));
  smoke *= roundedBox(borderUV, halfSize, distance, cornerDistance, smokeThickness, 1.);
  smoke = 30. * smoke * smoke;
  smoke *= mix(0., .5, pow(u_smoke, 2.));
  smoke *= mix(1., pulse, u_pulse);
  smoke = clamp(smoke, 0., 1.);
  border += smoke;

  border = clamp(border, 0., 1.);

  vec3 blendColor = vec3(0.);
  float blendAlpha = 0.;
  vec3 addColor = vec3(0.);
  float addAlpha = 0.;

  float bloom = 4. * u_bloom;
  float intensity = 1. + (1. + 4. * u_softness) * u_intensity;

  float angle = atan(borderUV.y, borderUV.x) / TWO_PI;

  for (int colorIdx = 0; colorIdx < ${Tn.maxColorCount}; colorIdx++) {
    if (colorIdx >= int(u_colorsCount)) break;
    float colorIdxF = float(colorIdx);

    vec3 c = u_colors[colorIdx].rgb * u_colors[colorIdx].a;
    float a = u_colors[colorIdx].a;

    for (int spotIdx = 0; spotIdx < ${Tn.maxSpots}; spotIdx++) {
      if (spotIdx >= int(u_spots)) break;
      float spotIdxF = float(spotIdx);

      vec2 randVal = randomGB(vec2(spotIdxF * 10. + 2., 40. + colorIdxF));

      float time = (.1 + .15 * abs(sin(spotIdxF * (2. + colorIdxF)) * cos(spotIdxF * (2. + 2.5 * colorIdxF)))) * t + randVal.x * 3.;
      time *= mix(1., -1., step(.5, randVal.y));

      float mask = .5 + .5 * mix(
      sin(t + spotIdxF * (5. - 1.5 * colorIdxF)),
      cos(t + spotIdxF * (3. + 1.3 * colorIdxF)),
      step(mod(colorIdxF, 2.), .5)
      );

      float p = clamp(2. * u_pulse - randVal.x, 0., 1.);
      mask = mix(mask, pulse, p);

      float atg1 = fract(angle + time);
      float spotSize = .05 + .6 * pow(u_spotSize, 2.) + .05 * randVal.x;
      spotSize = mix(spotSize, .1, p);
      float sector = sst(.5 - spotSize, .5, atg1) * (1. - sst(.5, .5 + spotSize, atg1));

      sector *= mask;
      sector *= border;
      sector *= intensity;
      sector = clamp(sector, 0., 1.);

      vec3 srcColor = c * sector;
      float srcAlpha = a * sector;

      blendColor += ((1. - blendAlpha) * srcColor);
      blendAlpha = blendAlpha + (1. - blendAlpha) * srcAlpha;
      addColor += srcColor;
      addAlpha += srcAlpha;
    }
  }

  vec3 accumColor = mix(blendColor, addColor, bloom);
  float accumAlpha = mix(blendAlpha, addAlpha, bloom);
  accumAlpha = clamp(accumAlpha, 0., 1.);

  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  vec3 color = accumColor + (1. - accumAlpha) * bgColor;
  float opacity = accumAlpha + (1. - accumAlpha) * u_colorBack.a;

  ${be}

  fragColor = vec4(color, opacity);
}`,Xl={auto:0,square:1};var Vn={maxColorCount:7},$c=`#version 300 es
precision lowp float;

uniform float u_time;
uniform mediump float u_scale;

uniform vec4 u_colors[${Vn.maxColorCount}];
uniform float u_colorsCount;
uniform vec4 u_colorBack;
uniform float u_density;
uniform float u_angle1;
uniform float u_angle2;
uniform float u_length;
uniform bool u_edges;
uniform float u_blur;
uniform float u_fadeIn;
uniform float u_fadeOut;
uniform float u_gradient;

in vec2 v_objectUV;

out vec4 fragColor;

${V}

const float zLimit = .5;

vec2 getPanel(float angle, vec2 uv, float invLength, float aa) {
  float sinA = sin(angle);
  float cosA = cos(angle);

  float denom = sinA - uv.y * cosA;
  if (abs(denom) < .01) return vec2(0.);

  float z = uv.y / denom;

  if (z <= 0. || z > zLimit) return vec2(0.);

  float zRatio = z / zLimit;
  float panelMap = 1. - zRatio;
  float x = uv.x * (cosA * z + 1.) * invLength;

  float zOffset = zRatio - .5;
  float left = -.5 + zOffset * u_angle1;
  float right = .5 - zOffset * u_angle2;
  float blurX = aa + 2. * panelMap * u_blur;

  float leftEdge1 = left - blurX;
  float leftEdge2 = left + .25 * blurX;
  float rightEdge1 = right - .25 * blurX;
  float rightEdge2 = right + blurX;

  float panel = smoothstep(leftEdge1, leftEdge2, x) * (1.0 - smoothstep(rightEdge1, rightEdge2, x));
  panel *= mix(0., panel, smoothstep(0., .01 / max(u_scale, 1e-6), panelMap));

  float midScreen = abs(sinA);
  if (u_edges == true) {
    panelMap = mix(.99, panelMap, panel * clamp(panelMap / (.15 * (1. - pow(midScreen, .1))), 0.0, 1.0));
  } else if (midScreen < .07) {
    panel *= (midScreen * 15.);
  }

  return vec2(panel, panelMap);
}

vec4 blendColor(vec4 colorA, float panelMask, float panelMap) {
  float fade = 1. - smoothstep(.97 - .97 * u_fadeIn, 1., panelMap);

  fade *= smoothstep(-.2 * (1. - u_fadeOut), u_fadeOut, panelMap);

  vec3 blendedRGB = mix(vec3(0.), colorA.rgb, fade);
  float blendedAlpha = mix(0., colorA.a, fade);

  return vec4(blendedRGB, blendedAlpha) * panelMask;
}

void main() {
  vec2 uv = v_objectUV;
  uv *= 1.25;

  float t = .02 * u_time;
  t = fract(t);
  bool reverseTime = (t < 0.5);

  vec3 color = vec3(0.);
  float opacity = 0.;

  float aa = .005 / u_scale;
  int colorsCount = int(u_colorsCount);

  vec4 premultipliedColors[${Vn.maxColorCount}];
  for (int i = 0; i < ${Vn.maxColorCount}; i++) {
    if (i >= colorsCount) break;
    vec4 c = u_colors[i];
    c.rgb *= c.a;
    premultipliedColors[i] = c;
  }

  float invLength = 1.5 / max(u_length, .001);

  float totalColorWeight = 0.;
  int panelsNumber = 12;

  float densityNormalizer = 1.;
  if (colorsCount == 4) {
    panelsNumber = 16;
    densityNormalizer = 1.34;
  } else if (colorsCount == 5) {
    panelsNumber = 20;
    densityNormalizer = 1.67;
  } else if (colorsCount == 7) {
    panelsNumber = 14;
    densityNormalizer = 1.17;
  }

  float fPanelsNumber = float(panelsNumber);

  float totalPanelsShape = 0.;
  float panelGrad = 1. - clamp(u_gradient, 0., 1.);

  for (int set = 0; set < 2; set++) {
    bool isForward = (set == 0 && !reverseTime) || (set == 1 && reverseTime);
    if (!isForward) continue;

    for (int i = 0; i <= 20; i++) {
      if (i >= panelsNumber) break;

      int idx = panelsNumber - 1 - i;

      float offset = float(idx) / fPanelsNumber;
      if (set == 1) {
        offset += .5;
      }

      float densityFract = densityNormalizer * fract(t + offset);
      float angleNorm = densityFract / u_density;
      if (densityFract >= .5 || angleNorm >= .3) continue;

      float smoothDensity = clamp((.5 - densityFract) / .1, 0., 1.) * clamp(densityFract / .01, 0., 1.);
      float smoothAngle = clamp((.3 - angleNorm) / .05, 0., 1.);
      if (smoothDensity * smoothAngle < .001) continue;

      if (angleNorm > .5) {
        angleNorm = 0.5;
      }
      vec2 panel = getPanel(angleNorm * TWO_PI + PI, uv, invLength, aa);
      if (panel[0] <= .001) continue;
      float panelMask = panel[0] * smoothDensity * smoothAngle;
      float panelMap = panel[1];

      int colorIdx = idx % colorsCount;
      int nextColorIdx = (idx + 1) % colorsCount;

      vec4 colorA = premultipliedColors[colorIdx];
      vec4 colorB = premultipliedColors[nextColorIdx];

      colorA = mix(colorA, colorB, max(0., smoothstep(.0, .45, panelMap) - panelGrad));
      vec4 blended = blendColor(colorA, panelMask, panelMap);
      color = blended.rgb + color * (1. - blended.a);
      opacity = blended.a + opacity * (1. - blended.a);
    }


    for (int i = 0; i <= 20; i++) {
      if (i >= panelsNumber) break;

      int idx = panelsNumber - 1 - i;

      float offset = float(idx) / fPanelsNumber;
      if (set == 0) {
        offset += .5;
      }

      float densityFract = densityNormalizer * fract(-t + offset);
      float angleNorm = -densityFract / u_density;
      if (densityFract >= .5 || angleNorm < -.3) continue;

      float smoothDensity = clamp((.5 - densityFract) / .1, 0., 1.) * clamp(densityFract / .01, 0., 1.);
      float smoothAngle = clamp((angleNorm + .3) / .05, 0., 1.);
      if (smoothDensity * smoothAngle < .001) continue;

      vec2 panel = getPanel(angleNorm * TWO_PI + PI, uv, invLength, aa);
      float panelMask = panel[0] * smoothDensity * smoothAngle;
      if (panelMask <= .001) continue;
      float panelMap = panel[1];

      int colorIdx = (colorsCount - (idx % colorsCount)) % colorsCount;
      if (colorIdx < 0) colorIdx += colorsCount;
      int nextColorIdx = (colorIdx + 1) % colorsCount;

      vec4 colorA = premultipliedColors[colorIdx];
      vec4 colorB = premultipliedColors[nextColorIdx];

      colorA = mix(colorA, colorB, max(0., smoothstep(.0, .45, panelMap) - panelGrad));
      vec4 blended = blendColor(colorA, panelMask, panelMap);
      color = blended.rgb + color * (1. - blended.a);
      opacity = blended.a + opacity * (1. - blended.a);
    }
  }

  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  color = color + bgColor * (1.0 - opacity);
  opacity = opacity + u_colorBack.a * (1.0 - opacity);

  ${be}

  fragColor = vec4(color, opacity);
}
`;var ef={maxColorCount:10},tf=`#version 300 es
precision mediump float;

uniform vec4 u_colors[${ef.maxColorCount}];
uniform float u_colorsCount;

uniform float u_positions;
uniform float u_waveX;
uniform float u_waveXShift;
uniform float u_waveY;
uniform float u_waveYShift;
uniform float u_mixing;
uniform float u_grainMixer;
uniform float u_grainOverlay;

in vec2 v_objectUV;
out vec4 fragColor;

${V}
${P}
${ot}

float valueNoise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  float x1 = mix(a, b, u.x);
  float x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}

float noise(vec2 n, vec2 seedOffset) {
  return valueNoise(n + seedOffset);
}

vec2 getPosition(int i, float t) {
  float a = float(i) * .37;
  float b = .6 + mod(float(i), 3.) * .3;
  float c = .8 + mod(float(i + 1), 4.) * 0.25;

  float x = sin(t * b + a);
  float y = cos(t * c + a * 1.5);

  return .5 + .5 * vec2(x, y);
}

void main() {
  vec2 uv = v_objectUV;
  uv += .5;
  vec2 grainUV = uv * 1000.;

  float grain = noise(grainUV, vec2(0.));
  float mixerGrain = .4 * u_grainMixer * (grain - .5);

  float radius = smoothstep(0., 1., length(uv - .5));
  float center = 1. - radius;
  for (float i = 1.; i <= 2.; i++) {
    uv.x += u_waveX * center / i * cos(TWO_PI * u_waveXShift + i * 2. * smoothstep(.0, 1., uv.y));
    uv.y += u_waveY * center / i * cos(TWO_PI * u_waveYShift + i * 2. * smoothstep(.0, 1., uv.x));
  }

  vec3 color = vec3(0.);
  float opacity = 0.;
  float totalWeight = 0.;
  float positionSeed = 25. + .33 * u_positions;

  for (int i = 0; i < ${ef.maxColorCount}; i++) {
    if (i >= int(u_colorsCount)) break;

    vec2 pos = getPosition(i, positionSeed) + mixerGrain;
    float dist = length(uv - pos);
    dist = length(uv - pos);

    vec3 colorFraction = u_colors[i].rgb * u_colors[i].a;
    float opacityFraction = u_colors[i].a;

    float mixing = pow(u_mixing, .7);
    float power = mix(2., 1., mixing);
    dist = pow(dist, power);

    float w = 1. / (dist + 1e-3);
    float baseSharpness = mix(.0, 8., clamp(w, 0., 1.));
    float sharpness = mix(baseSharpness, 1., mixing);
    w = pow(w, sharpness);
    color += colorFraction * w;
    opacity += opacityFraction * w;
    totalWeight += w;
  }

  color /= max(1e-4, totalWeight);
  opacity /= max(1e-4, totalWeight);

  float grainOverlay = valueNoise(rotate(grainUV, 1.) + vec2(3.));
  grainOverlay = mix(grainOverlay, valueNoise(rotate(grainUV, 2.) + vec2(-1.)), .5);
  grainOverlay = pow(grainOverlay, 1.3);

  float grainOverlayV = grainOverlay * 2. - 1.;
  vec3 grainOverlayColor = vec3(step(0., grainOverlayV));
  float grainOverlayStrength = u_grainOverlay * abs(grainOverlayV);
  grainOverlayStrength = pow(grainOverlayStrength, .8);
  color = mix(color, grainOverlayColor, .35 * grainOverlayStrength);

  opacity += .5 * grainOverlayStrength;
  opacity = clamp(opacity, 0., 1.);

  fragColor = vec4(color, opacity);
}
`;var af={maxColorCount:10},of=`#version 300 es
precision mediump float;

uniform vec4 u_colorBack;
uniform vec4 u_colors[${af.maxColorCount}];
uniform float u_colorsCount;

uniform float u_radius;
uniform float u_focalDistance;
uniform float u_focalAngle;
uniform float u_falloff;
uniform float u_mixing;
uniform float u_distortion;
uniform float u_distortionShift;
uniform float u_distortionFreq;
uniform float u_grainMixer;
uniform float u_grainOverlay;

in vec2 v_objectUV;
out vec4 fragColor;

${V}
${P}
${ot}

float valueNoise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  float x1 = mix(a, b, u.x);
  float x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}

float noise(vec2 n, vec2 seedOffset) {
  return valueNoise(n + seedOffset);
}

vec2 getPosition(int i, float t) {
  float a = float(i) * .37;
  float b = .6 + mod(float(i), 3.) * .3;
  float c = .8 + mod(float(i + 1), 4.) * 0.25;

  float x = sin(t * b + a);
  float y = cos(t * c + a * 1.5);

  return .5 + .5 * vec2(x, y);
}

void main() {
  vec2 uv = 2. * v_objectUV;
  vec2 grainUV = uv * 1000.;

  vec2 center = vec2(0.);
  float angleRad = -radians(u_focalAngle + 90.);
  vec2 focalPoint = vec2(cos(angleRad), sin(angleRad)) * u_focalDistance;
  float radius = u_radius;

  vec2 c_to_uv = uv - center;
  vec2 f_to_uv = uv - focalPoint;
  vec2 f_to_c = center - focalPoint;
  float r = length(c_to_uv);

  float fragAngle = atan(c_to_uv.y, c_to_uv.x);
  float angleDiff = fract((fragAngle - angleRad + PI) / TWO_PI) * TWO_PI - PI;

  float halfAngle = acos(clamp(radius / max(u_focalDistance, 1e-4), 0.0, 1.0));
  float e0 = 0.6 * PI, e1 = halfAngle;
  float lo = min(e0, e1), hi = max(e0, e1);
  float s  = smoothstep(lo, hi, abs(angleDiff));
  float isInSector = (e1 >= e0) ? (1.0 - s) : s;

  float a = dot(f_to_uv, f_to_uv);
  float b = -2.0 * dot(f_to_uv, f_to_c);
  float c = dot(f_to_c, f_to_c) - radius * radius;

  float discriminant = b * b - 4.0 * a * c;
  float t = 1.0;

  if (discriminant >= 0.0) {
    float sqrtD = sqrt(discriminant);
    float div = max(1e-4, 2.0 * a);
    float t0 = (-b - sqrtD) / div;
    float t1 = (-b + sqrtD) / div;
    t = max(t0, t1);
    if (t < 0.0) t = 0.0;
  }

  float dist = length(f_to_uv);
  float normalized = dist / max(1e-4, length(f_to_uv * t));
  float shape = clamp(normalized, 0.0, 1.0);

  float falloffMapped = mix(.2 + .8 * max(0., u_falloff + 1.), mix(1., 15., u_falloff * u_falloff), step(.0, u_falloff));

  float falloffExp = mix(falloffMapped, 1., shape);
  shape = pow(shape, falloffExp);
  shape = 1. - clamp(shape, 0., 1.);


  float outerMask = .002;
  float outer = 1.0 - smoothstep(radius - outerMask, radius + outerMask, r);
  outer = mix(outer, 1., isInSector);

  shape = mix(0., shape, outer);
  shape *= 1. - smoothstep(radius - .01, radius, r);

  float angle = atan(f_to_uv.y, f_to_uv.x);
  shape -= pow(u_distortion, 2.) * shape * pow(abs(sin(PI * clamp(length(f_to_uv) - 0.2 + u_distortionShift, 0.0, 1.0))), 4.0) * (sin(u_distortionFreq * angle) + cos(floor(0.65 * u_distortionFreq) * angle));

  float grain = noise(grainUV, vec2(0.));
  float mixerGrain = .4 * u_grainMixer * (grain - .5);

  float mixer = shape * u_colorsCount + mixerGrain;
  vec4 gradient = u_colors[0];
  gradient.rgb *= gradient.a;

  float outerShape = 0.;
  for (int i = 1; i < ${af.maxColorCount+1}; i++) {
    if (i > int(u_colorsCount)) break;
    float mLinear = clamp(mixer - float(i - 1), 0.0, 1.0);

    float aa = fwidth(mLinear);
    float width = min(u_mixing, 0.5);
    float t = clamp((mLinear - (0.5 - width - aa)) / (2. * width + 2. * aa), 0., 1.);
    float p = mix(2., 1., clamp((u_mixing - 0.5) * 2., 0., 1.));
    float m = t < 0.5
      ? 0.5 * pow(2. * t, p)
      : 1. - 0.5 * pow(2. * (1. - t), p);

    float quadBlend = clamp((u_mixing - 0.5) * 2., 0., 1.);
    m = mix(m, m * m, 0.5 * quadBlend);
    
    if (i == 1) {
      outerShape = m;
    }

    vec4 c = u_colors[i - 1];
    c.rgb *= c.a;
    gradient = mix(gradient, c, m);
  }

  vec3 color = gradient.rgb * outerShape;
  float opacity = gradient.a * outerShape;

  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  color = color + bgColor * (1.0 - opacity);
  opacity = opacity + u_colorBack.a * (1.0 - opacity);

  float grainOverlay = valueNoise(rotate(grainUV, 1.) + vec2(3.));
  grainOverlay = mix(grainOverlay, valueNoise(rotate(grainUV, 2.) + vec2(-1.)), .5);
  grainOverlay = pow(grainOverlay, 1.3);

  float grainOverlayV = grainOverlay * 2. - 1.;
  vec3 grainOverlayColor = vec3(step(0., grainOverlayV));
  float grainOverlayStrength = u_grainOverlay * abs(grainOverlayV);
  grainOverlayStrength = pow(grainOverlayStrength, .8);
  color = mix(color, grainOverlayColor, .35 * grainOverlayStrength);

  opacity += .5 * grainOverlayStrength;
  opacity = clamp(opacity, 0., 1.);

  fragColor = vec4(color, opacity);
}
`;var lf=`#version 300 es
precision mediump float;

uniform vec2 u_resolution;
uniform float u_pixelRatio;

uniform vec4 u_colorFront;
uniform vec4 u_colorBack;

uniform sampler2D u_image;
uniform float u_imageAspectRatio;

uniform float u_contrast;
uniform float u_roughness;
uniform float u_fiber;
uniform float u_fiberSize;
uniform float u_crumples;
uniform float u_crumpleSize;
uniform float u_folds;
uniform float u_foldCount;
uniform float u_drops;
uniform float u_seed;
uniform float u_fade;

uniform sampler2D u_noiseTexture;

in vec2 v_imageUV;

out vec4 fragColor;

float getUvFrame(vec2 uv) {
  float aax = 2. * fwidth(uv.x);
  float aay = 2. * fwidth(uv.y);

  float left   = smoothstep(0., aax, uv.x);
  float right = 1. - smoothstep(1. - aax, 1., uv.x);
  float bottom = smoothstep(0., aay, uv.y);
  float top = 1. - smoothstep(1. - aay, 1., uv.y);

  return left * right * bottom * top;
}

${V}
${P}
${aa}
float valueNoise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = randomR(i);
  float b = randomR(i + vec2(1.0, 0.0));
  float c = randomR(i + vec2(0.0, 1.0));
  float d = randomR(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  float x1 = mix(a, b, u.x);
  float x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}
float fbm(vec2 n) {
  float total = 0.0, amplitude = .4;
  for (int i = 0; i < 3; i++) {
    total += valueNoise(n) * amplitude;
    n *= 1.99;
    amplitude *= 0.65;
  }
  return total;
}


float randomG(vec2 p) {
  vec2 uv = floor(p) / 50. + .5;
  return texture(u_noiseTexture, fract(uv)).g;
}
float roughness(vec2 p) {
  p *= .1;
  float o = 0.;
  for (float i = 0.; ++i < 4.; p *= 2.1) {
    vec4 w = vec4(floor(p), ceil(p));
    vec2 f = fract(p);
    o += mix(
    mix(randomG(w.xy), randomG(w.xw), f.y),
    mix(randomG(w.zy), randomG(w.zw), f.y),
    f.x);
    o += .2 / exp(2. * abs(sin(.2 * p.x + .5 * p.y)));
  }
  return o / 3.;
}

${Sh}

vec2 randomGB(vec2 p) {
  vec2 uv = floor(p) / 50. + .5;
  return texture(u_noiseTexture, fract(uv)).gb;
}
float crumpledNoise(vec2 t, float pw) {
  vec2 p = floor(t);
  float wsum = 0.;
  float cl = 0.;
  for (int y = -1; y < 2; y += 1) {
    for (int x = -1; x < 2; x += 1) {
      vec2 b = vec2(float(x), float(y));
      vec2 q = b + p;
      vec2 q2 = q - floor(q / 8.) * 8.;
      vec2 c = q + randomGB(q2);
      vec2 r = c - t;
      float w = pow(smoothstep(0., 1., 1. - abs(r.x)), pw) * pow(smoothstep(0., 1., 1. - abs(r.y)), pw);
      cl += (.5 + .5 * sin((q2.x + q2.y * 5.) * 8.)) * w;
      wsum += w;
    }
  }
  return pow(wsum != 0.0 ? cl / wsum : 0.0, .5) * 2.;
}
float crumplesShape(vec2 uv) {
  return crumpledNoise(uv * .25, 16.) * crumpledNoise(uv * .5, 2.);
}


vec2 folds(vec2 uv) {
  vec3 pp = vec3(0.);
  float l = 9.;
  for (float i = 0.; i < 15.; i++) {
    if (i >= u_foldCount) break;
    vec2 rand = randomGB(vec2(i, i * u_seed));
    float an = rand.x * TWO_PI;
    vec2 p = vec2(cos(an), sin(an)) * rand.y;
    float dist = distance(uv, p);
    l = min(l, dist);

    if (l == dist) {
      pp.xy = (uv - p.xy);
      pp.z = dist;
    }
  }
  return mix(pp.xy, vec2(0.), pow(pp.z, .25));
}

float drops(vec2 uv) {
  vec2 iDropsUV = floor(uv);
  vec2 fDropsUV = fract(uv);
  float dropsMinDist = 1.;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 neighbor = vec2(float(i), float(j));
      vec2 offset = randomGB(iDropsUV + neighbor);
      offset = .5 + .5 * sin(10. * u_seed + TWO_PI * offset);
      vec2 pos = neighbor + offset - fDropsUV;
      float dist = length(pos);
      dropsMinDist = min(dropsMinDist, dropsMinDist*dist);
    }
  }
  return 1. - smoothstep(.05, .09, pow(dropsMinDist, .5));
}

float lst(float edge0, float edge1, float x) {
  return clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
}

void main() {

  vec2 imageUV = v_imageUV;
  vec2 patternUV = v_imageUV - .5;
  patternUV = 5. * (patternUV * vec2(u_imageAspectRatio, 1.));

  vec2 roughnessUv = 1.5 * (gl_FragCoord.xy - .5 * u_resolution) / u_pixelRatio;
  float roughness = roughness(roughnessUv + vec2(1., 0.)) - roughness(roughnessUv - vec2(1., 0.));

  vec2 crumplesUV = fract(patternUV * .02 / u_crumpleSize - u_seed) * 32.;
  float crumples = u_crumples * (crumplesShape(crumplesUV + vec2(.05, 0.)) - crumplesShape(crumplesUV));

  vec2 fiberUV = 2. / u_fiberSize * patternUV;
  float fiber = fiberNoise(fiberUV, vec2(0.));
  fiber = .5 * u_fiber * (fiber - 1.);

  vec2 normal = vec2(0.);
  vec2 normalImage = vec2(0.);

  vec2 foldsUV = patternUV * .12;
  foldsUV = rotate(foldsUV, 4. * u_seed);
  vec2 w = folds(foldsUV);
  foldsUV = rotate(foldsUV + .007 * cos(u_seed), .01 * sin(u_seed));
  vec2 w2 = folds(foldsUV);

  float drops = u_drops * drops(patternUV * 2.);

  float fade = u_fade * fbm(.17 * patternUV + 10. * u_seed);
  fade = clamp(8. * fade * fade * fade, 0., 1.);

  w = mix(w, vec2(0.), fade);
  w2 = mix(w2, vec2(0.), fade);
  crumples = mix(crumples, 0., fade);
  drops = mix(drops, 0., fade);
  fiber *= mix(1., .5, fade);
  roughness *= mix(1., .5, fade);

  normal.xy += u_folds * min(5. * u_contrast, 1.) * 4. * max(vec2(0.), w + w2);
  normalImage.xy += u_folds * 2. * w;

  normal.xy += crumples;
  normalImage.xy += 1.5 * crumples;

  normal.xy += 3. * drops;
  normalImage.xy += .2 * drops;

  normal.xy += u_roughness * 1.5 * roughness;
  normal.xy += fiber;

  normalImage += u_roughness * .75 * roughness;
  normalImage += .2 * fiber;

  vec3 lightPos = vec3(1., 2., 1.);
  float res = dot(normalize(vec3(normal, 9.5 - 9. * pow(u_contrast, .1))), normalize(lightPos));

  vec3 fgColor = u_colorFront.rgb * u_colorFront.a;
  float fgOpacity = u_colorFront.a;
  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  float bgOpacity = u_colorBack.a;

  imageUV += .02 * normalImage;
  float frame = getUvFrame(imageUV);
  vec4 image = texture(u_image, imageUV);
  image.rgb += .6 * pow(u_contrast, .4) * (res - .7);

  frame *= image.a;

  vec3 color = fgColor * res;
  float opacity = fgOpacity * res;

  color += bgColor * (1. - opacity);
  opacity += bgOpacity * (1. - opacity);
  opacity = mix(opacity, 1., frame);

  color -= .007 * drops;

  color.rgb = mix(color, image.rgb, frame);

  fragColor = vec4(color, opacity);
}
`;var rf=`#version 300 es
precision mediump float;

uniform float u_time;

uniform vec4 u_colorBack;
uniform vec4 u_colorHighlight;

uniform sampler2D u_image;
uniform float u_imageAspectRatio;

uniform float u_size;
uniform float u_highlights;
uniform float u_layering;
uniform float u_edges;
uniform float u_caustic;
uniform float u_waves;

in vec2 v_imageUV;

out vec4 fragColor;

${V}
${P}
${_t}

float getUvFrame(vec2 uv) {
  float aax = 2. * fwidth(uv.x);
  float aay = 2. * fwidth(uv.y);

  float left   = smoothstep(0., aax, uv.x);
  float right = 1.0 - smoothstep(1. - aax, 1., uv.x);
  float bottom = smoothstep(0., aay, uv.y);
  float top = 1.0 - smoothstep(1. - aay, 1., uv.y);

  return left * right * bottom * top;
}

mat2 rotate2D(float r) {
  return mat2(cos(r), sin(r), -sin(r), cos(r));
}

float getCausticNoise(vec2 uv, float t, float scale) {
  vec2 n = vec2(.1);
  vec2 N = vec2(.1);
  mat2 m = rotate2D(.5);
  for (int j = 0; j < 6; j++) {
    uv *= m;
    n *= m;
    vec2 q = uv * scale + float(j) + n + (.5 + .5 * float(j)) * (mod(float(j), 2.) - 1.) * t;
    n += sin(q);
    N += cos(q) / scale;
    scale *= 1.1;
  }
  return (N.x + N.y + 1.);
}

void main() {
  vec2 imageUV = v_imageUV;
  vec2 patternUV = v_imageUV - .5;
  patternUV = (patternUV * vec2(u_imageAspectRatio, 1.));
  patternUV /= (.01 + .09 * u_size);

  float t = u_time;

  float wavesNoise = snoise((.3 + .1 * sin(t)) * .1 * patternUV + vec2(0., .4 * t));

  float causticNoise = getCausticNoise(patternUV + u_waves * vec2(1., -1.) * wavesNoise, 2. * t, 1.5);

  causticNoise += u_layering * getCausticNoise(patternUV + 2. * u_waves * vec2(1., -1.) * wavesNoise, 1.5 * t, 2.);
  causticNoise = causticNoise * causticNoise;

  float edgesDistortion = smoothstep(0., .1, imageUV.x);
  edgesDistortion *= smoothstep(0., .1, imageUV.y);
  edgesDistortion *= (smoothstep(1., 1.1, imageUV.x) + (1.0 - smoothstep(.8, .95, imageUV.x)));
  edgesDistortion *= (1.0 - smoothstep(.9, 1., imageUV.y));
  edgesDistortion = mix(edgesDistortion, 1., u_edges);

  float causticNoiseDistortion = .02 * causticNoise * edgesDistortion;

  float wavesDistortion = .1 * u_waves * wavesNoise;

  imageUV += vec2(wavesDistortion, -wavesDistortion);
  imageUV += (u_caustic * causticNoiseDistortion);

  float frame = getUvFrame(imageUV);

  vec4 image = texture(u_image, imageUV);
  vec4 backColor = u_colorBack;
  backColor.rgb *= backColor.a;

  vec3 color = mix(backColor.rgb, image.rgb, image.a * frame);
  float opacity = backColor.a + image.a * frame;

  causticNoise = max(-.2, causticNoise);

  float hightlight = .025 * u_highlights * causticNoise;
  hightlight *= u_colorHighlight.a;
  color = mix(color, u_colorHighlight.rgb, .05 * u_highlights * causticNoise);
  opacity += hightlight;

  color += hightlight * (.5 + .5 * wavesNoise);
  opacity += hightlight * (.5 + .5 * wavesNoise);

  opacity = clamp(opacity, 0., 1.);

  fragColor = vec4(color, opacity);
}
`;var nf=`#version 300 es
precision mediump float;

uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_rotation;

uniform vec4 u_colorBack;
uniform vec4 u_colorShadow;
uniform vec4 u_colorHighlight;

uniform sampler2D u_image;
uniform float u_imageAspectRatio;

uniform float u_size;
uniform float u_shadows;
uniform float u_angle;
uniform float u_stretch;
uniform float u_shape;
uniform float u_distortion;
uniform float u_highlights;
uniform float u_distortionShape;
uniform float u_shift;
uniform float u_blur;
uniform float u_edges;
uniform float u_marginLeft;
uniform float u_marginRight;
uniform float u_marginTop;
uniform float u_marginBottom;
uniform float u_grainMixer;
uniform float u_grainOverlay;

in vec2 v_imageUV;

out vec4 fragColor;

${V}
${P}
${ot}

float valueNoise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  float x1 = mix(a, b, u.x);
  float x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}

float getUvFrame(vec2 uv, float softness) {
  float aax = 2. * fwidth(uv.x);
  float aay = 2. * fwidth(uv.y);
  float left   = smoothstep(0., aax + softness, uv.x);
  float right  = 1. - smoothstep(1. - softness - aax, 1., uv.x);
  float bottom = smoothstep(0., aay + softness, uv.y);
  float top    = 1. - smoothstep(1. - softness - aay, 1., uv.y);
  return left * right * bottom * top;
}

const int MAX_RADIUS = 50;
vec4 samplePremultiplied(sampler2D tex, vec2 uv) {
  vec4 c = texture(tex, uv);
  c.rgb *= c.a;
  return c;
}
vec4 getBlur(sampler2D tex, vec2 uv, vec2 texelSize, vec2 dir, float sigma) {
  if (sigma <= .5) return texture(tex, uv);
  int radius = int(min(float(MAX_RADIUS), ceil(3.0 * sigma)));

  float twoSigma2 = 2.0 * sigma * sigma;
  float gaussianNorm = 1.0 / sqrt(TWO_PI * sigma * sigma);

  vec4 sum = samplePremultiplied(tex, uv) * gaussianNorm;
  float weightSum = gaussianNorm;

  for (int i = 1; i <= MAX_RADIUS; i++) {
    if (i > radius) break;

    float x = float(i);
    float w = exp(-(x * x) / twoSigma2) * gaussianNorm;

    vec2 offset = dir * texelSize * x;
    vec4 s1 = samplePremultiplied(tex, uv + offset);
    vec4 s2 = samplePremultiplied(tex, uv - offset);

    sum += (s1 + s2) * w;
    weightSum += 2.0 * w;
  }

  vec4 result = sum / weightSum;
  if (result.a > 0.) {
    result.rgb /= result.a;
  }

  return result;
}

vec2 rotateAspect(vec2 p, float a, float aspect) {
  p.x *= aspect;
  p = rotate(p, a);
  p.x /= aspect;
  return p;
}

float smoothFract(float x) {
  float f = fract(x);
  float w = fwidth(x);

  float edge = abs(f - 0.5) - 0.5;
  float band = smoothstep(-w, w, edge);

  return mix(f, 1.0 - f, band);
}

void main() {

  float patternRotation = -u_angle * PI / 180.;
  float patternSize = mix(200., 5., u_size);

  vec2 uv = v_imageUV;

  vec2 uvMask = gl_FragCoord.xy / u_resolution.xy;
  vec2 sw = vec2(.005);
  vec4 margins = vec4(u_marginLeft, u_marginTop, u_marginRight, u_marginBottom);
  float mask =
  smoothstep(margins[0], margins[0] + sw.x, uvMask.x + sw.x) *
  smoothstep(margins[2], margins[2] + sw.x, 1.0 - uvMask.x + sw.x) *
  smoothstep(margins[1], margins[1] + sw.y, uvMask.y + sw.y) *
  smoothstep(margins[3], margins[3] + sw.y, 1.0 - uvMask.y + sw.y);
  float maskOuter =
  smoothstep(margins[0] - sw.x, margins[0], uvMask.x + sw.x) *
  smoothstep(margins[2] - sw.x, margins[2], 1.0 - uvMask.x + sw.x) *
  smoothstep(margins[1] - sw.y, margins[1], uvMask.y + sw.y) *
  smoothstep(margins[3] - sw.y, margins[3], 1.0 - uvMask.y + sw.y);
  float maskStroke = maskOuter - mask;
  float maskInner =
  smoothstep(margins[0] - 2. * sw.x, margins[0], uvMask.x) *
  smoothstep(margins[2] - 2. * sw.x, margins[2], 1.0 - uvMask.x) *
  smoothstep(margins[1] - 2. * sw.y, margins[1], uvMask.y) *
  smoothstep(margins[3] - 2. * sw.y, margins[3], 1.0 - uvMask.y);
  float maskStrokeInner = maskInner - mask;

  uv -= .5;
  uv *= patternSize;
  uv = rotateAspect(uv, patternRotation, u_imageAspectRatio);

  float curve = 0.;
  float patternY = uv.y / u_imageAspectRatio;
  if (u_shape > 4.5) {
    // pattern
    curve = .5 + .5 * sin(.5 * PI * uv.x) * cos(.5 * PI * patternY);
  } else if (u_shape > 3.5) {
    // zigzag
    curve = 10. * abs(fract(.1 * patternY) - .5);
  } else if (u_shape > 2.5) {
    // wave
    curve = 4. * sin(.23 * patternY);
  } else if (u_shape > 1.5) {
    // lines irregular
    curve = .5 + .5 * sin(.5 * uv.x) * sin(1.7 * uv.x);
  } else {
    // lines
  }

  vec2 UvToFract = uv + curve;
  vec2 fractOrigUV = fract(uv);
  vec2 floorOrigUV = floor(uv);

  float x = smoothFract(UvToFract.x);
  float xNonSmooth = fract(UvToFract.x) + .0001;

  float highlightsWidth = 2. * max(.001, fwidth(UvToFract.x));
  highlightsWidth += 2. * maskStrokeInner;
  float highlights = smoothstep(0., highlightsWidth, xNonSmooth);
  highlights *= smoothstep(1., 1. - highlightsWidth, xNonSmooth);
  highlights = 1. - highlights;
  highlights *= u_highlights;
  highlights = clamp(highlights, 0., 1.);
  highlights *= mask;

  float shadows = pow(x, 1.3);
  float distortion = 0.;
  float fadeX = 1.;
  float frameFade = 0.;

  float aa = fwidth(xNonSmooth);
  aa = max(aa, fwidth(uv.x));
  aa = max(aa, fwidth(UvToFract.x));
  aa = max(aa, .0001);

  if (u_distortionShape == 1.) {
    distortion = -pow(1.5 * x, 3.);
    distortion += (.5 - u_shift);

    frameFade = pow(1.5 * x, 3.);
    aa = max(.2, aa);
    aa += mix(.2, 0., u_size);
    fadeX = smoothstep(0., aa, xNonSmooth) * smoothstep(1., 1. - aa, xNonSmooth);
    distortion = mix(.5, distortion, fadeX);
  } else if (u_distortionShape == 2.) {
    distortion = 2. * pow(x, 2.);
    distortion -= (.5 + u_shift);

    frameFade = pow(abs(x - .5), 4.);
    aa = max(.2, aa);
    aa += mix(.2, 0., u_size);
    fadeX = smoothstep(0., aa, xNonSmooth) * smoothstep(1., 1. - aa, xNonSmooth);
    distortion = mix(.5, distortion, fadeX);
    frameFade = mix(1., frameFade, .5 * fadeX);
  } else if (u_distortionShape == 3.) {
    distortion = pow(2. * (xNonSmooth - .5), 6.);
    distortion -= .25;
    distortion -= u_shift;

    frameFade = 1. - 2. * pow(abs(x - .4), 2.);
    aa = .15;
    aa += mix(.1, 0., u_size);
    fadeX = smoothstep(0., aa, xNonSmooth) * smoothstep(1., 1. - aa, xNonSmooth);
    frameFade = mix(1., frameFade, fadeX);

  } else if (u_distortionShape == 4.) {
    x = xNonSmooth;
    distortion = sin((x + .25) * TWO_PI);
    shadows = .5 + .5 * asin(distortion) / (.5 * PI);
    distortion *= .5;
    distortion -= u_shift;
    frameFade = .5 + .5 * sin(x * TWO_PI);
  } else if (u_distortionShape == 5.) {
    distortion -= pow(abs(x), .2) * x;
    distortion += .33;
    distortion -= 3. * u_shift;
    distortion *= .33;

    frameFade = .3 * (smoothstep(.0, 1., x));
    shadows = pow(x, 2.5);

    aa = max(.1, aa);
    aa += mix(.1, 0., u_size);
    fadeX = smoothstep(0., aa, xNonSmooth) * smoothstep(1., 1. - aa, xNonSmooth);
    distortion *= fadeX;
  }

  vec2 dudx = dFdx(v_imageUV);
  vec2 dudy = dFdy(v_imageUV);
  vec2 grainUV = v_imageUV - .5;
  grainUV *= (.8 / vec2(length(dudx), length(dudy)));
  grainUV += .5;
  float grain = valueNoise(grainUV);
  grain = smoothstep(.4, .7, grain);
  grain *= u_grainMixer;
  distortion = mix(distortion, 0., grain);

  shadows = min(shadows, 1.);
  shadows += maskStrokeInner;
  shadows *= mask;
  shadows = min(shadows, 1.);
  shadows *= pow(u_shadows, 2.);
  shadows = clamp(shadows, 0., 1.);

  distortion *= 3. * u_distortion;
  frameFade *= u_distortion;

  fractOrigUV.x += distortion;
  floorOrigUV = rotateAspect(floorOrigUV, -patternRotation, u_imageAspectRatio);
  fractOrigUV = rotateAspect(fractOrigUV, -patternRotation, u_imageAspectRatio);

  uv = (floorOrigUV + fractOrigUV) / patternSize;
  uv += pow(maskStroke, 4.);

  uv += vec2(.5);

  uv = mix(v_imageUV, uv, smoothstep(0., .7, mask));
  float blur = mix(0., 50., u_blur);
  blur = mix(0., blur, smoothstep(.5, 1., mask));

  float edgeDistortion = mix(.0, .04, u_edges);
  edgeDistortion += .06 * frameFade * u_edges;
  edgeDistortion *= mask;
  float frame = getUvFrame(uv, edgeDistortion);

  float stretch = 1. - smoothstep(0., .5, xNonSmooth) * smoothstep(1., 1. - .5, xNonSmooth);
  stretch = pow(stretch, 2.);
  stretch *= mask;
  stretch *= getUvFrame(uv, .1 + .05 * mask * frameFade);
  uv.y = mix(uv.y, .5, u_stretch * stretch);

  vec4 image = getBlur(u_image, uv, 1. / u_resolution / u_pixelRatio, vec2(0., 1.), blur);
  image.rgb *= image.a;
  vec4 backColor = u_colorBack;
  backColor.rgb *= backColor.a;
  vec4 highlightColor = u_colorHighlight;
  highlightColor.rgb *= highlightColor.a;
  vec4 shadowColor = u_colorShadow;

  vec3 color = highlightColor.rgb * highlights;
  float opacity = highlightColor.a * highlights;

  shadows = mix(shadows * shadowColor.a, 0., highlights);
  color = mix(color, shadowColor.rgb * shadowColor.a, .5 * shadows);
  color += .5 * pow(shadows, .5) * shadowColor.rgb;
  opacity += shadows;
  color = clamp(color, vec3(0.), vec3(1.));
  opacity = clamp(opacity, 0., 1.);

  color += image.rgb * (1. - opacity) * frame;
  opacity += image.a * (1. - opacity) * frame;

  color += backColor.rgb * (1. - opacity);
  opacity += backColor.a * (1. - opacity);

  float grainOverlay = valueNoise(rotate(grainUV, 1.) + vec2(3.));
  grainOverlay = mix(grainOverlay, valueNoise(rotate(grainUV, 2.) + vec2(-1.)), .5);
  grainOverlay = pow(grainOverlay, 1.3);

  float grainOverlayV = grainOverlay * 2. - 1.;
  vec3 grainOverlayColor = vec3(step(0., grainOverlayV));
  float grainOverlayStrength = u_grainOverlay * abs(grainOverlayV);
  grainOverlayStrength = pow(grainOverlayStrength, .8);
  grainOverlayStrength *= mask;
  color = mix(color, grainOverlayColor, .35 * grainOverlayStrength);

  opacity += .5 * grainOverlayStrength;
  opacity = clamp(opacity, 0., 1.);

  fragColor = vec4(color, opacity);
}
`,Ll={lines:1,linesIrregular:2,wave:3,zigzag:4,pattern:5},jl={prism:1,lens:2,contour:3,cascade:4,flat:5};var sf=`#version 300 es
precision mediump float;

uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_originX;
uniform float u_originY;
uniform float u_worldWidth;
uniform float u_worldHeight;
uniform float u_fit;

uniform float u_scale;
uniform float u_rotation;
uniform float u_offsetX;
uniform float u_offsetY;

uniform vec4 u_colorFront;
uniform vec4 u_colorBack;
uniform vec4 u_colorHighlight;

uniform sampler2D u_image;
uniform float u_imageAspectRatio;

uniform float u_type;
uniform float u_pxSize;
uniform bool u_originalColors;
uniform bool u_inverted;
uniform float u_colorSteps;

out vec4 fragColor;


${ot}
${V}

float getUvFrame(vec2 uv, vec2 pad) {
  float aa = 0.0001;

  float left   = smoothstep(-pad.x, -pad.x + aa, uv.x);
  float right  = smoothstep(1.0 + pad.x, 1.0 + pad.x - aa, uv.x);
  float bottom = smoothstep(-pad.y, -pad.y + aa, uv.y);
  float top    = smoothstep(1.0 + pad.y, 1.0 + pad.y - aa, uv.y);

  return left * right * bottom * top;
}

vec2 getImageUV(vec2 uv) {
  vec2 boxOrigin = vec2(.5 - u_originX, u_originY - .5);
  float r = u_rotation * PI / 180.;
  mat2 graphicRotation = mat2(cos(r), sin(r), -sin(r), cos(r));
  vec2 graphicOffset = vec2(-u_offsetX, u_offsetY);

  vec2 imageBoxSize;
  if (u_fit == 1.) { // contain
    imageBoxSize.x = min(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
  } else if (u_fit == 2.) { // cover
    imageBoxSize.x = max(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
  } else {
    imageBoxSize.x = min(10.0, 10.0 / u_imageAspectRatio * u_imageAspectRatio);
  }
  imageBoxSize.y = imageBoxSize.x / u_imageAspectRatio;
  vec2 imageBoxScale = u_resolution.xy / imageBoxSize;

  vec2 imageUV = uv;
  imageUV *= imageBoxScale;
  imageUV += boxOrigin * (imageBoxScale - 1.);
  imageUV += graphicOffset;
  imageUV /= u_scale;
  imageUV.x *= u_imageAspectRatio;
  imageUV = graphicRotation * imageUV;
  imageUV.x /= u_imageAspectRatio;

  imageUV += .5;
  imageUV.y = 1. - imageUV.y;

  return imageUV;
}

const int bayer2x2[4] = int[4](0, 2, 3, 1);
const int bayer4x4[16] = int[16](
0, 8, 2, 10,
12, 4, 14, 6,
3, 11, 1, 9,
15, 7, 13, 5
);

const int bayer8x8[64] = int[64](
0, 32, 8, 40, 2, 34, 10, 42,
48, 16, 56, 24, 50, 18, 58, 26,
12, 44, 4, 36, 14, 46, 6, 38,
60, 28, 52, 20, 62, 30, 54, 22,
3, 35, 11, 43, 1, 33, 9, 41,
51, 19, 59, 27, 49, 17, 57, 25,
15, 47, 7, 39, 13, 45, 5, 37,
63, 31, 55, 23, 61, 29, 53, 21
);

float getBayerValue(vec2 uv, int size) {
  ivec2 pos = ivec2(fract(uv / float(size)) * float(size));
  int index = pos.y * size + pos.x;

  if (size == 2) {
    return float(bayer2x2[index]) / 4.0;
  } else if (size == 4) {
    return float(bayer4x4[index]) / 16.0;
  } else if (size == 8) {
    return float(bayer8x8[index]) / 64.0;
  }
  return 0.0;
}


void main() {

  float pxSize = u_pxSize * u_pixelRatio;
  vec2 pxSizeUV = gl_FragCoord.xy - .5 * u_resolution;
  pxSizeUV /= pxSize;
  vec2 canvasPixelizedUV = (floor(pxSizeUV) + .5) * pxSize;
  vec2 normalizedUV = canvasPixelizedUV / u_resolution;

  vec2 imageUV = getImageUV(normalizedUV);
  vec2 ditheringNoiseUV = canvasPixelizedUV;
  vec4 image = texture(u_image, imageUV);
  float frame = getUvFrame(imageUV, pxSize / u_resolution);

  int type = int(floor(u_type));
  float dithering = 0.0;

  float lum = dot(vec3(.2126, .7152, .0722), image.rgb);
  lum = u_inverted ? (1. - lum) : lum;

  switch (type) {
    case 1: {
      dithering = step(hash21(ditheringNoiseUV), lum);
    } break;
    case 2:
    dithering = getBayerValue(pxSizeUV, 2);
    break;
    case 3:
    dithering = getBayerValue(pxSizeUV, 4);
    break;
    default :
    dithering = getBayerValue(pxSizeUV, 8);
    break;
  }

  float colorSteps = max(floor(u_colorSteps), 1.);
  vec3 color = vec3(0.0);
  float opacity = 1.;

  dithering -= .5;
  float brightness = clamp(lum + dithering / colorSteps, 0.0, 1.0);
  brightness = mix(0.0, brightness, frame);
  brightness = mix(0.0, brightness, image.a);
  float quantLum = floor(brightness * colorSteps + 0.5) / colorSteps;
  quantLum = mix(0.0, quantLum, frame);

  if (u_originalColors == true) {
    vec3 normColor = image.rgb / max(lum, 0.001);
    color = normColor * quantLum;

    float quantAlpha = floor(image.a * colorSteps + 0.5) / colorSteps;
    opacity = mix(quantLum, 1., quantAlpha);
  } else {
    vec3 fgColor = u_colorFront.rgb * u_colorFront.a;
    float fgOpacity = u_colorFront.a;
    vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
    float bgOpacity = u_colorBack.a;
    vec3 hlColor = u_colorHighlight.rgb * u_colorHighlight.a;
    float hlOpacity = u_colorHighlight.a;

    fgColor = mix(fgColor, hlColor, step(1.02 - .02 * u_colorSteps, brightness));
    fgOpacity = mix(fgOpacity, hlOpacity, step(1.02 - .02 * u_colorSteps, brightness));

    color = fgColor * quantLum;
    opacity = fgOpacity * quantLum;
    color += bgColor * (1.0 - opacity);
    opacity += bgOpacity * (1.0 - opacity);
  }

  fragColor = vec4(color, opacity);
}
`;var bh={maxSamples:50},uf=`#version 300 es
precision mediump float;

uniform sampler2D u_image;
uniform float u_imageAspectRatio;
uniform float u_spread;
uniform float u_bias;
uniform float u_angle;
uniform float u_perspective;
uniform float u_count;
uniform float u_dispersion;
uniform float u_dispersionShift;
uniform float u_dispersionColor;
uniform float u_focusCenter;
uniform float u_focusEdges;
uniform float u_swirl;
uniform float u_noise;
uniform float u_noiseFrequency;
uniform float u_noiseOffset;
uniform float u_lensBulge;
uniform float u_lensCircle;
uniform float u_grainMixer;
uniform float u_grainOverlay;
uniform float u_imageX;
uniform float u_imageY;

in vec2 v_imageUV;

out vec4 fragColor;

${V}
${ot}
${P}

float valueNoise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = hash21(i);
  float b = hash21(i + vec2(1., 0.));
  float c = hash21(i + vec2(0., 1.));
  float d = hash21(i + vec2(1., 1.));
  vec2 u = f * f * (3. - 2. * f);
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float getUvFrame(vec2 uv) {
  vec2 invAA = 1. / clamp(fwidth(uv), 1e-5, .02);
  vec2 lo = clamp(uv * invAA + .5, 0., 1.);
  vec2 hi = clamp((1. - uv) * invAA + .5, 0., 1.);
  return lo.x * hi.x * lo.y * hi.y;
}

vec4 sampleOverWhite(vec2 uv) {
  vec4 img = texture(u_image, uv);
  float cover = img.a * getUvFrame(uv);
  vec3 colorOverWhite = mix(vec3(1.), img.rgb, cover);
  return vec4(colorOverWhite, cover);
}

vec3 hueColor(float hue) {
  vec3 rgb = clamp(abs(mod(hue * 6. + vec3(0., 4., 2.), 6.) - 3.) - 1., 0., 1.);
  rgb = rgb * rgb * (3. - 2. * rgb);
  return rgb;
}
                                            
float boxInradius() {
  return .5 * min(u_imageAspectRatio, 1.);
}

float boxOutradius() {
  return .5 * length(vec2(u_imageAspectRatio, 1.));
}

float spreadReach() {
  return .7 * pow(u_spread, 1.3 + 2.7 * u_spread);
}

float innerCircleMask(float radius, float inradius) {
  return 1. - smoothstep(.5 * inradius, 1.1 * inradius, radius);
}

float dispersionCurve(float t, float biasPow) {
  float mirroredT = u_bias < 0. ? 1. - t : t;
  float curved = pow(mirroredT, biasPow);
  return u_bias < 0. ? 1. - curved : curved;
}

vec2 getSpread(vec2 fromCenter, float radius, vec2 warpedUV, float edgeAA, float inradius, float outradius, float reach, out float outStrength) {
  float angleRad = radians(u_angle);
  vec2 uniformDir = vec2(cos(angleRad), sin(angleRad));

  float invInradius = 1. / inradius;
  vec2 radialDir = fromCenter * invInradius;
  float maxLen = (outradius + reach) * invInradius;
  float radialLen = radius * invInradius;
  if (radialLen > maxLen) radialDir *= maxLen / radialLen;
  vec2 spreadDir = mix(uniformDir, radialDir, u_perspective);

  float bandProximity = smoothstep(inradius * .8, inradius, radius);
  float lensCircleMaxing = bandProximity * u_lensCircle * u_lensCircle * u_lensCircle;
  spreadDir = mix(spreadDir, radialDir, lensCircleMaxing);

  vec2 warpedAbs = abs(warpedUV - .5);
  float inner = mix(1., smoothstep(0., mix(inradius, outradius, u_focusCenter), radius), u_focusCenter);
  float boxDist = max(warpedAbs.x, warpedAbs.y) * 2.;
  float outer = mix(1., 1. - min(boxDist, 1.), u_focusEdges);
  float strength = inner * outer;

  strength *= mix(1., mix(.15, .03, max(-u_lensBulge, 0.)), lensCircleMaxing);

  vec2 outside = max(warpedAbs - .5, 0.);
  float margin = max(reach * length(spreadDir) * (1. - u_lensCircle), edgeAA);
  strength *= 1. - smoothstep(0., margin, length(outside));

  outStrength = strength;
  vec2 axis = spreadDir * (reach * strength);

  if (u_noise > 0.) {
    float turn = (valueNoise(fromCenter * u_noiseFrequency * 18. + u_noiseOffset * 30.) - .5) * 2. * u_noise;
    float cs = cos(turn), sn = sin(turn);
    axis = mat2(cs, -sn, sn, cs) * axis;
  }

  axis.x /= u_imageAspectRatio;
  return axis;
}

vec2 lensWarp(vec2 fromCenter, float radius, float inradius, out float bulgeFade) {
  bulgeFade = 1.;
  if (u_lensBulge == 0. && u_lensCircle <= 0.) return fromCenter;
  if (radius < 1e-5) return fromCenter;
  
  float r = radius;

  if (u_lensBulge != 0.) {
    float rn = radius / inradius;
    float bulge = abs(u_lensBulge) * (u_lensBulge > 0. ? 1.4 : 1.2);
    if (u_lensBulge > 0.) bulgeFade = 1. - smoothstep(1.45, 1.53, rn * bulge);
    float map = u_lensBulge > 0.
      ? tan(min(rn * bulge, 1.53)) / tan(bulge)
      : atan(rn * tan(bulge)) / bulge;
    float bulgeScale = map / rn;
    fromCenter *= bulgeScale;
    r *= bulgeScale;
  }

  if (u_lensCircle > 0.) {
    vec2 dir = fromCenter / max(r, 1e-5);
    vec2 halfBox = vec2(u_imageAspectRatio, 1.) * .5;
    float rBox = min(halfBox.x / max(abs(dir.x), 1e-4), halfBox.y / max(abs(dir.y), 1e-4));
    float band = inradius * mix(.03, .2, .5 * (u_lensBulge + 1.));
    float innerEdge = inradius - band;
    float over = smoothstep(0., 1., (r - innerEdge) / band);
    float g = r + (rBox - inradius) * pow(over, 14.);
    fromCenter = dir * mix(r, g, u_lensCircle);
  }

  return fromCenter;
}

void main() {
  vec2 uv = v_imageUV;

  float invAspect = 1. / u_imageAspectRatio;
  float inradius = boxInradius();
  float outradius = boxOutradius();
  float reach = spreadReach();

  vec2 fromCenter = uv - .5;
  fromCenter.x *= u_imageAspectRatio;
  float radius = length(fromCenter);

  float bulgeFade;
  vec2 warpedFromCenter = lensWarp(fromCenter, radius, inradius, bulgeFade);
  vec2 baseUV = vec2(warpedFromCenter.x * invAspect, warpedFromCenter.y) + .5;

  vec2 baseDerivative = fwidth(baseUV);
  float edgeAA = clamp(2. * max(baseDerivative.x, baseDerivative.y), .001, .02);

  float spreadStrength;
  vec2 spreadAxis = getSpread(fromCenter, radius, baseUV, edgeAA, inradius, outradius, reach, spreadStrength);

  vec2 grainUV = vec2(0.);
  if (u_grainMixer > 0. || u_grainOverlay > 0.) {
    vec2 dudx = dFdx(v_imageUV);
    vec2 dudy = dFdy(v_imageUV);
    grainUV = (v_imageUV - .5) * (.8 / vec2(length(dudx), length(dudy))) + .5;
  }

  if (u_grainMixer > 0.) {
    float grainSeed = valueNoise(grainUV);
    vec2 jit = fract(grainSeed * vec2(157.31, 113.57)) * 2. - 1.;
    spreadAxis += jit * .3 * u_grainMixer * length(spreadAxis);
  }

  float count = floor(u_count);
  int countInteger = int(count);

  float invCount = 1. / count;
  float invSpan = 1. / max(count - 1., 1.);
  float hueBase = u_dispersionColor + .5;
  float biasPower = 1. + 2. * abs(u_bias);
  vec2 tapBias = .5 - vec2(u_imageX, u_imageY);

  float centerAmount = clamp(1. - u_dispersionShift, 0., 1.);
  float edgesAmount = clamp(1. + u_dispersionShift, 0., 1.);
  float dispersion = u_dispersion * mix(edgesAmount, centerAmount, innerCircleMask(radius, inradius));
  float dispersionPower = pow(dispersion, .8);

  float warpedRadius = length(warpedFromCenter);
  float swirlAngle = u_swirl * .4 * PI * spreadStrength * u_spread * min(1., inradius / max(warpedRadius, 1e-4));

  vec3 colorSum = vec3(0.);
  vec3 weightSum = vec3(0.);
  float coverSum = 0.;

  for (int i = 0; i < ${bh.maxSamples}; i++) {
    if (i >= countInteger) break;

    float layer = float(i);
    float hue = hueBase + layer * invCount;

    float spread = layer * invSpan;
    if (u_bias != 0.) spread = dispersionCurve(spread, biasPower);

    // mix(axis, -axis, spread) is axis scaled by the signed position along the fan
    float fanPos = 1. - 2. * spread;
    vec2 tapUV = baseUV + spreadAxis * fanPos - .5;

    if (u_swirl != 0.) {
      tapUV.x *= u_imageAspectRatio;
      tapUV = rotate(tapUV, swirlAngle * fanPos);
      tapUV.x *= invAspect;
    }

    vec4 tap = sampleOverWhite(tapUV + tapBias);
    vec3 weight = 1. - dispersionPower * hueColor(hue);

    colorSum += tap.rgb * weight;
    weightSum += weight;
    coverSum += tap.a;
  }

  vec3 color = colorSum / max(weightSum, 1e-4);
  float coverAvg = coverSum * invCount;

  float ground = min(color.r, min(color.g, color.b));
  float alpha = max(coverAvg, 1. - ground);
  vec3 premult = max(color - (1. - alpha), 0.);
  fragColor = vec4(premult, alpha) * bulgeFade;

  if (u_grainOverlay > 0.) {
    float grain = valueNoise(rotate(grainUV, 1.) + vec2(3.));
    grain = mix(grain, valueNoise(rotate(grainUV, 2.) + vec2(-1.)), .5);
    grain = pow(grain, 1.3);
    float grainV = grain * 2. - 1.;
    float grainStrength = pow(u_grainOverlay * abs(grainV), .8) * fragColor.a;
    fragColor.rgb = mix(fragColor.rgb, vec3(step(0., grainV)) * fragColor.a, .35 * grainStrength);
  }
}
`;var ff={maxColorCount:10},mf=`#version 300 es
precision highp float;

in mediump vec2 v_imageUV;
in mediump vec2 v_objectUV;
out vec4 fragColor;

uniform sampler2D u_image;
uniform float u_time;
uniform mediump float u_imageAspectRatio;

uniform vec4 u_colorBack;
uniform vec4 u_colors[${ff.maxColorCount}];
uniform float u_colorsCount;

uniform float u_angle;
uniform float u_noise;
uniform float u_innerGlow;
uniform float u_outerGlow;
uniform float u_contour;

#define TWO_PI 6.28318530718
#define PI 3.14159265358979323846

float getImgFrame(vec2 uv, float th) {
  float frame = 1.;
  frame *= smoothstep(0., th, uv.y);
  frame *= 1. - smoothstep(1. - th, 1., uv.y);
  frame *= smoothstep(0., th, uv.x);
  frame *= 1. - smoothstep(1. - th, 1., uv.x);
  return frame;
}

float circle(vec2 uv, vec2 c, vec2 r) {
  return 1. - smoothstep(r[0], r[1], length(uv - c));
}

float lst(float edge0, float edge1, float x) {
  return clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
}

float sst(float edge0, float edge1, float x) {
  return smoothstep(edge0, edge1, x);
}

float shadowShape(vec2 uv, float t, float contour) {
  vec2 scaledUV = uv;

  // base shape tranjectory
  float posY = mix(-1., 2., t);

  // scaleX when it's moving down
  scaledUV.y -= .5;
  float mainCircleScale = sst(0., .8, posY) * lst(1.4, .9, posY);
  scaledUV *= vec2(1., 1. + 1.5 * mainCircleScale);
  scaledUV.y += .5;

  // base shape
  float innerR = .4;
  float outerR = 1. - .3 * (sst(.1, .2, t) * (1. - sst(.2, .5, t)));
  float s = circle(scaledUV, vec2(.5, posY - .2), vec2(innerR, outerR));
  float shapeSizing = sst(.2, .3, t) * sst(.6, .3, t);
  s = pow(s, 1.4);
  s *= 1.2;

  // flat gradient to take over the shadow shape
  float topFlattener = 0.;
  {
    float pos = posY - uv.y;
    float edge = 1.2;
    topFlattener = lst(-.4, 0., pos) * (1. - sst(.0, edge, pos));
    topFlattener = pow(topFlattener, 3.);
    float topFlattenerMixer = (1. - sst(.0, .3, pos));
    s = mix(topFlattener, s, topFlattenerMixer);
  }

  // apple right circle
  {
    float visibility = sst(.6, .7, t) * (1. - sst(.8, .9, t));
    float angle = -2. -t * TWO_PI;
    float rightCircle = circle(uv, vec2(.95 - .2 * cos(angle), .4 - .1 * sin(angle)), vec2(.15, .3));
    rightCircle *= visibility;
    s = mix(s, 0., rightCircle);
  }

  // apple top circle
  {
    float topCircle = circle(uv, vec2(.5, .19), vec2(.05, .25));
    topCircle += 2. * contour * circle(uv, vec2(.5, .19), vec2(.2, .5));
    float visibility = .55 * sst(.2, .3, t) * (1. - sst(.3, .45, t));
    topCircle *= visibility;
    s = mix(s, 0., topCircle);
  }

  float leafMask = circle(uv, vec2(.53, .13), vec2(.08, .19));
  leafMask = mix(leafMask, 0., 1. - sst(.4, .54, uv.x));
  leafMask = mix(0., leafMask, sst(.0, .2, uv.y));
  leafMask *= (sst(.5, 1.1, posY) * sst(1.5, 1.3, posY));
  s += leafMask;

  // apple bottom circle
  {
    float visibility = sst(.0, .4, t) * (1. - sst(.6, .8, t));
    s = mix(s, 0., visibility * circle(uv, vec2(.52, .92), vec2(.09, .25)));
  }

  // random balls that are invisible if apple logo is selected
  {
    float pos = sst(.0, .6, t) * (1. - sst(.6, 1., t));
    s = mix(s, .5, circle(uv, vec2(.0, 1.2 - .5 * pos), vec2(.1, .3)));
    s = mix(s, .0, circle(uv, vec2(1., .5 + .5 * pos), vec2(.1, .3)));

    s = mix(s, 1., circle(uv, vec2(.95, .2 + .2 * sst(.3, .4, t) * sst(.7, .5, t)), vec2(.07, .22)));
    s = mix(s, 1., circle(uv, vec2(.95, .2 + .2 * sst(.3, .4, t) * (1. - sst(.5, .7, t))), vec2(.07, .22)));
    s /= max(1e-4, sst(1., .85, uv.y));
  }

  s = clamp(0., 1., s);
  return s;
}

float blurEdge3x3(sampler2D tex, vec2 uv, vec2 dudx, vec2 dudy, float radius, float centerSample) {
  vec2 texel = 1.0 / vec2(textureSize(tex, 0));
  vec2 r = radius * texel;

  float w1 = 1.0, w2 = 2.0, w4 = 4.0;
  float norm = 16.0;
  float sum = w4 * centerSample;

  sum += w2 * textureGrad(tex, uv + vec2(0.0, -r.y), dudx, dudy).g;
  sum += w2 * textureGrad(tex, uv + vec2(0.0, r.y), dudx, dudy).g;
  sum += w2 * textureGrad(tex, uv + vec2(-r.x, 0.0), dudx, dudy).g;
  sum += w2 * textureGrad(tex, uv + vec2(r.x, 0.0), dudx, dudy).g;

  sum += w1 * textureGrad(tex, uv + vec2(-r.x, -r.y), dudx, dudy).g;
  sum += w1 * textureGrad(tex, uv + vec2(r.x, -r.y), dudx, dudy).g;
  sum += w1 * textureGrad(tex, uv + vec2(-r.x, r.y), dudx, dudy).g;
  sum += w1 * textureGrad(tex, uv + vec2(r.x, r.y), dudx, dudy).g;

  return sum / norm;
}

void main() {
  vec2 uv = v_objectUV + .5;
  uv.y = 1. - uv.y;

  vec2 imgUV = v_imageUV;
  imgUV -= .5;
  imgUV *= 0.5714285714285714;
  imgUV += .5;
  float imgSoftFrame = getImgFrame(imgUV, .03);

  vec4 img = texture(u_image, imgUV);
  vec2 dudx = dFdx(imgUV);
  vec2 dudy = dFdy(imgUV);

  if (img.a == 0.) {
    fragColor = u_colorBack;
    return;
  }

  float t = .1 * u_time;
  t -= .3;

  float tCopy = t + 1. / 3.;
  float tCopy2 = t + 2. / 3.;

  t = mod(t, 1.);
  tCopy = mod(tCopy, 1.);
  tCopy2 = mod(tCopy2, 1.);

  vec2 animationUV = imgUV - vec2(.5);
  float angle = -u_angle * PI / 180.;
  float cosA = cos(angle);
  float sinA = sin(angle);
  animationUV = vec2(
  animationUV.x * cosA - animationUV.y * sinA,
  animationUV.x * sinA + animationUV.y * cosA
  ) + vec2(.5);

  float shape = img[0];

  img[1] = blurEdge3x3(u_image, imgUV, dudx, dudy, 8., img[1]);

  float outerBlur = 1. - mix(1., img[1], shape);
  float innerBlur = mix(img[1], 0., shape);
  float contour = mix(img[2], 0., shape);

  outerBlur *= imgSoftFrame;

  float shadow = shadowShape(animationUV, t, innerBlur);
  float shadowCopy = shadowShape(animationUV, tCopy, innerBlur);
  float shadowCopy2 = shadowShape(animationUV, tCopy2, innerBlur);

  float inner = .8 + .8 * innerBlur;
  inner = mix(inner, 0., shadow);
  inner = mix(inner, 0., shadowCopy);
  inner = mix(inner, 0., shadowCopy2);

  inner *= mix(0., 2., u_innerGlow);

  inner += (u_contour * 2.) * contour;
  inner = min(1., inner);
  inner *= (1. - shape);

  float outer = 0.;
  {
    t *= 3.;
    t = mod(t - .1, 1.);

    outer = .9 * pow(outerBlur, .8);
    float y = mod(animationUV.y - t, 1.);
    float animatedMask = sst(.3, .65, y) * (1. - sst(.65, 1., y));
    animatedMask = .5 + animatedMask;
    outer *= animatedMask;
    outer *= mix(0., 5., pow(u_outerGlow, 2.));
    outer *= imgSoftFrame;
  }

  inner = pow(inner, 1.2);
  float heat = clamp(inner + outer, 0., 1.);

  heat += (.005 + .35 * u_noise) * (fract(sin(dot(uv, vec2(12.9898, 78.233))) * 43758.5453123) - .5);

  float mixer = heat * u_colorsCount;
  vec4 gradient = u_colors[0];
  gradient.rgb *= gradient.a;
  float outerShape = 0.;
  for (int i = 1; i < ${ff.maxColorCount+1}; i++) {
    if (i > int(u_colorsCount)) break;
    float m = clamp(mixer - float(i - 1), 0., 1.);
    if (i == 1) {
      outerShape = m;
    }
    vec4 c = u_colors[i - 1];
    c.rgb *= c.a;
    gradient = mix(gradient, c, m);
  }

  vec3 color = gradient.rgb * outerShape;
  float opacity = gradient.a * outerShape;

  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  color = color + bgColor * (1.0 - opacity);
  opacity = opacity + u_colorBack.a * (1.0 - opacity);

  color += .02 * (fract(sin(dot(uv + 1., vec2(12.9898, 78.233))) * 43758.5453123) - .5);

  fragColor = vec4(color, opacity);
}
`;function Yn(e){let t=document.createElement("canvas"),a=1e3;return new Promise((o,i)=>{let l=new Image;l.crossOrigin="anonymous",l.addEventListener("load",()=>{(typeof e=="string"?e.endsWith(".svg"):e.type==="image/svg+xml")&&(l.width=a,l.height=a);let r=l.naturalWidth/l.naturalHeight,n=Math.floor(a*.15),s=Math.ceil(n*2.5),c=a,g=a;r>1?g=Math.floor(a/r):c=Math.floor(a*r),t.width=c+2*s,t.height=g+2*s;let p=t.getContext("2d",{willReadFrequently:!0});if(!p)throw new Error("Failed to get canvas 2d context");p.fillStyle="white",p.fillRect(0,0,t.width,t.height),p.drawImage(l,s,s,c,g);let{width:m,height:h}=t,y=p.getImageData(0,0,m,h).data,v=m*h,u=new Uint8ClampedArray(v);for(let w=0;w<v;w++){let k=w*4,q=y[k]??0,pe=y[k+1]??0,ue=y[k+2]??0;u[w]=.299*q+.587*pe+.114*ue|0}let f=n,d=Math.max(1,Math.round(.12*n)),_=5,C=cf(u,m,h,f,3),B=cf(u,m,h,d,3),S=cf(u,m,h,_,1),b=p.createImageData(m,h),U=b.data;for(let w=0;w<v;w++){let k=w*4;U[k]=S[w]??0,U[k+1]=C[w]??0,U[k+2]=B[w]??0,U[k+3]=255}p.putImageData(b,0,0),t.toBlob(w=>{if(!w){i(new Error("Failed to create PNG blob"));return}o({blob:w})},"image/png")}),l.addEventListener("error",()=>{i(new Error("Failed to load image"))}),l.src=typeof e=="string"?e:URL.createObjectURL(e)})}function Ch(e,t,a,o){if(o<=0)return e.slice();let i=new Uint8ClampedArray(t*a),l=new Uint32Array(t*a);for(let r=0;r<a;r++){let n=0;for(let s=0;s<t;s++){let c=r*t+s,g=e[c]??0;n+=g,l[c]=n+(r>0?l[c-t]??0:0)}}for(let r=0;r<a;r++){let n=Math.max(0,r-o),s=Math.min(a-1,r+o);for(let c=0;c<t;c++){let g=Math.max(0,c-o),p=Math.min(t-1,c+o),m=s*t+p,h=s*t+(g-1),x=(n-1)*t+p,y=(n-1)*t+(g-1),v=l[m]??0,u=g>0?l[h]??0:0,f=n>0?l[x]??0:0,d=g>0&&n>0?l[y]??0:0,_=v-u-f+d,C=(p-g+1)*(s-n+1);i[r*t+c]=Math.round(_/C)}}return i}function cf(e,t,a,o,i){if(o<=0||i<=1)return Ch(e,t,a,o);let l=e,r=e;for(let n=0;n<i;n++)r=Ch(l,t,a,o),l=r;return r}var pf=`#version 300 es
precision mediump float;

uniform sampler2D u_image;
uniform float u_imageAspectRatio;

uniform vec2 u_resolution;
uniform float u_time;

uniform vec4 u_colorBack;
uniform vec4 u_colorTint;

uniform float u_softness;
uniform float u_repetition;
uniform float u_shiftRed;
uniform float u_shiftBlue;
uniform float u_distortion;
uniform float u_contour;
uniform float u_angle;

uniform float u_shape;
uniform bool u_isImage;

in vec2 v_objectUV;
in vec2 v_responsiveUV;
in vec2 v_responsiveBoxGivenSize;
in vec2 v_imageUV;

out vec4 fragColor;

${V}
${P}
${_t}

float getColorChanges(float c1, float c2, float stripe_p, vec3 w, float blur, float bump, float tint) {

  float ch = mix(c2, c1, smoothstep(.0, 2. * blur, stripe_p));

  float border = w[0];
  ch = mix(ch, c2, smoothstep(border, border + 2. * blur, stripe_p));

  if (u_isImage == true) {
    bump = smoothstep(.2, .8, bump);
  }
  border = w[0] + .4 * (1. - bump) * w[1];
  ch = mix(ch, c1, smoothstep(border, border + 2. * blur, stripe_p));

  border = w[0] + .5 * (1. - bump) * w[1];
  ch = mix(ch, c2, smoothstep(border, border + 2. * blur, stripe_p));

  border = w[0] + w[1];
  ch = mix(ch, c1, smoothstep(border, border + 2. * blur, stripe_p));

  float gradient_t = (stripe_p - w[0] - w[1]) / w[2];
  float gradient = mix(c1, c2, smoothstep(0., 1., gradient_t));
  ch = mix(ch, gradient, smoothstep(border, border + .5 * blur, stripe_p));

  // Tint color is applied with color burn blending
  ch = mix(ch, 1. - min(1., (1. - ch) / max(tint, 0.0001)), u_colorTint.a);
  return ch;
}

float getImgFrame(vec2 uv, float th) {
  float frame = 1.;
  frame *= smoothstep(0., th, uv.y);
  frame *= 1.0 - smoothstep(1. - th, 1., uv.y);
  frame *= smoothstep(0., th, uv.x);
  frame *= 1.0 - smoothstep(1. - th, 1., uv.x);
  return frame;
}

float blurEdge3x3(sampler2D tex, vec2 uv, vec2 dudx, vec2 dudy, float radius, float centerSample) {
  vec2 texel = 1.0 / vec2(textureSize(tex, 0));
  vec2 r = radius * texel;

  float w1 = 1.0, w2 = 2.0, w4 = 4.0;
  float norm = 16.0;
  float sum = w4 * centerSample;

  sum += w2 * textureGrad(tex, uv + vec2(0.0, -r.y), dudx, dudy).r;
  sum += w2 * textureGrad(tex, uv + vec2(0.0, r.y), dudx, dudy).r;
  sum += w2 * textureGrad(tex, uv + vec2(-r.x, 0.0), dudx, dudy).r;
  sum += w2 * textureGrad(tex, uv + vec2(r.x, 0.0), dudx, dudy).r;

  sum += w1 * textureGrad(tex, uv + vec2(-r.x, -r.y), dudx, dudy).r;
  sum += w1 * textureGrad(tex, uv + vec2(r.x, -r.y), dudx, dudy).r;
  sum += w1 * textureGrad(tex, uv + vec2(-r.x, r.y), dudx, dudy).r;
  sum += w1 * textureGrad(tex, uv + vec2(r.x, r.y), dudx, dudy).r;

  return sum / norm;
}

float lst(float edge0, float edge1, float x) {
  return clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
}

void main() {

  const float firstFrameOffset = 2.8;
  float t = .3 * (u_time + firstFrameOffset);

  vec2 uv = v_imageUV;
  vec2 dudx = dFdx(v_imageUV);
  vec2 dudy = dFdy(v_imageUV);
  vec4 img = textureGrad(u_image, uv, dudx, dudy);

  if (u_isImage == false) {
    uv = v_objectUV + .5;
    uv.y = 1. - uv.y;
  }

  float cycleWidth = u_repetition;
  float edge = 0.;
  float contOffset = 1.;

  vec2 rotatedUV = uv - vec2(.5);
  float angle = (-u_angle + 70.) * PI / 180.;
  float cosA = cos(angle);
  float sinA = sin(angle);
  rotatedUV = vec2(
  rotatedUV.x * cosA - rotatedUV.y * sinA,
  rotatedUV.x * sinA + rotatedUV.y * cosA
  ) + vec2(.5);

  if (u_isImage == true) {
    float edgeRaw = img.r;
    edge = blurEdge3x3(u_image, uv, dudx, dudy, 6., edgeRaw);
    edge = pow(edge, 1.6);
    edge *= mix(0.0, 1.0, smoothstep(0.0, 0.4, u_contour));
  } else {
    if (u_shape < 1.) {
      // full-fill on canvas
      vec2 borderUV = v_responsiveUV + .5;
      float ratio = v_responsiveBoxGivenSize.x / v_responsiveBoxGivenSize.y;
      vec2 mask = min(borderUV, 1. - borderUV);
      vec2 pixel_thickness = min(250. / v_responsiveBoxGivenSize, vec2(.5));
      float maskX = smoothstep(0.0, pixel_thickness.x, mask.x);
      float maskY = smoothstep(0.0, pixel_thickness.y, mask.y);
      maskX = pow(maskX, .25);
      maskY = pow(maskY, .25);
      edge = clamp(1. - maskX * maskY, 0., 1.);

      uv = v_responsiveUV;
      if (ratio > 1.) {
        uv.y /= ratio;
      } else {
        uv.x *= ratio;
      }
      uv += .5;
      uv.y = 1. - uv.y;

      cycleWidth *= 2.;
      contOffset = 1.5;

    } else if (u_shape < 2.) {
      // circle
      vec2 shapeUV = uv - .5;
      shapeUV *= .67;
      edge = pow(clamp(3. * length(shapeUV), 0., 1.), 18.);
    } else if (u_shape < 3.) {
      // daisy
      vec2 shapeUV = uv - .5;
      shapeUV *= 1.68;

      float r = length(shapeUV) * 2.;
      float a = atan(shapeUV.y, shapeUV.x) + .2;
      r *= (1. + .05 * sin(3. * a + 2. * t));
      float f = abs(cos(a * 3.));
      edge = smoothstep(f, f + .7, r);
      edge *= edge;

      uv *= .8;
      cycleWidth *= 1.6;

    } else if (u_shape < 4.) {
      // diamond
      vec2 shapeUV = uv - .5;
      shapeUV = rotate(shapeUV, .25 * PI);
      shapeUV *= 1.42;
      shapeUV += .5;
      vec2 mask = min(shapeUV, 1. - shapeUV);
      vec2 pixel_thickness = vec2(.15);
      float maskX = smoothstep(0.0, pixel_thickness.x, mask.x);
      float maskY = smoothstep(0.0, pixel_thickness.y, mask.y);
      maskX = pow(maskX, .25);
      maskY = pow(maskY, .25);
      edge = clamp(1. - maskX * maskY, 0., 1.);
    } else if (u_shape < 5.) {
      // metaballs
      vec2 shapeUV = uv - .5;
      shapeUV *= 1.3;
      edge = 0.;
      for (int i = 0; i < 5; i++) {
        float fi = float(i);
        float speed = 1.5 + 2./3. * sin(fi * 12.345);
        float angle = -fi * 1.5;
        vec2 dir1 = vec2(cos(angle), sin(angle));
        vec2 dir2 = vec2(cos(angle + 1.57), sin(angle + 1.));
        vec2 traj = .4 * (dir1 * sin(t * speed + fi * 1.23) + dir2 * cos(t * (speed * 0.7) + fi * 2.17));
        float d = length(shapeUV + traj);
        edge += pow(1.0 - clamp(d, 0.0, 1.0), 4.0);
      }
      edge = 1. - smoothstep(.65, .9, edge);
      edge = pow(edge, 4.);
    }

    edge = mix(smoothstep(.9 - 2. * fwidth(edge), .9, edge), edge, smoothstep(0.0, 0.4, u_contour));

  }

  float opacity = 0.;
  if (u_isImage == true) {
    opacity = img.g;
    float frame = getImgFrame(v_imageUV, 0.);
    opacity *= frame;
  } else {
    opacity = 1. - smoothstep(.9 - 2. * fwidth(edge), .9, edge);
    if (u_shape < 2.) {
      edge = 1.2 * edge;
    } else if (u_shape < 5.) {
      edge = 1.8 * pow(edge, 1.5);
    }
  }

  float diagBLtoTR = rotatedUV.x - rotatedUV.y;
  float diagTLtoBR = rotatedUV.x + rotatedUV.y;

  vec3 color = vec3(0.);
  vec3 color1 = vec3(.98, 0.98, 1.);
  vec3 color2 = vec3(.1, .1, .1 + .1 * smoothstep(.7, 1.3, diagTLtoBR));

  vec2 grad_uv = uv - .5;

  float dist = length(grad_uv + vec2(0., .2 * diagBLtoTR));
  grad_uv = rotate(grad_uv, (.25 - .2 * diagBLtoTR) * PI);
  float direction = grad_uv.x;

  float bump = pow(1.8 * dist, 1.2);
  bump = 1. - bump;
  bump *= pow(uv.y, .3);


  float thin_strip_1_ratio = .12 / cycleWidth * (1. - .4 * bump);
  float thin_strip_2_ratio = .07 / cycleWidth * (1. + .4 * bump);
  float wide_strip_ratio = (1. - thin_strip_1_ratio - thin_strip_2_ratio);

  float thin_strip_1_width = cycleWidth * thin_strip_1_ratio;
  float thin_strip_2_width = cycleWidth * thin_strip_2_ratio;

  float noise = snoise(uv - t);

  edge += (1. - edge) * u_distortion * noise;

  direction += diagBLtoTR;
  float contour = 0.;
  direction -= 2. * noise * diagBLtoTR * (smoothstep(0., 1., edge) * (1.0 - smoothstep(0., 1., edge)));
  direction *= mix(1., 1. - edge, smoothstep(.5, 1., u_contour));
  direction -= 1.7 * edge * smoothstep(.5, 1., u_contour);
  direction += .2 * pow(u_contour, 4.) * (1.0 - smoothstep(0., 1., edge));

  bump *= clamp(pow(uv.y, .1), .3, 1.);
  direction *= (.1 + (1.1 - edge) * bump);

  direction *= (.4 + .6 * (1.0 - smoothstep(.5, 1., edge)));
  direction += .18 * (smoothstep(.1, .2, uv.y) * (1.0 - smoothstep(.2, .4, uv.y)));
  direction += .03 * (smoothstep(.1, .2, 1. - uv.y) * (1.0 - smoothstep(.2, .4, 1. - uv.y)));

  direction *= (.5 + .5 * pow(uv.y, 2.));
  direction *= cycleWidth;
  direction -= t;


  float colorDispersion = (1. - bump);
  colorDispersion = clamp(colorDispersion, 0., 1.);
  float dispersionRed = colorDispersion;
  dispersionRed += .03 * bump * noise;
  dispersionRed += 5. * (smoothstep(-.1, .2, uv.y) * (1.0 - smoothstep(.1, .5, uv.y))) * (smoothstep(.4, .6, bump) * (1.0 - smoothstep(.4, 1., bump)));
  dispersionRed -= diagBLtoTR;

  float dispersionBlue = colorDispersion;
  dispersionBlue *= 1.3;
  dispersionBlue += (smoothstep(0., .4, uv.y) * (1.0 - smoothstep(.1, .8, uv.y))) * (smoothstep(.4, .6, bump) * (1.0 - smoothstep(.4, .8, bump)));
  dispersionBlue -= .2 * edge;

  dispersionRed *= (u_shiftRed / 20.);
  dispersionBlue *= (u_shiftBlue / 20.);

  float blur = 0.;
  float rExtraBlur = 0.;
  float gExtraBlur = 0.;
  if (u_isImage == true) {
    float softness = 0.05 * u_softness;
    blur = softness + .5 * smoothstep(1., 10., u_repetition) * smoothstep(.0, 1., edge);
    float smallCanvasT = 1.0 - smoothstep(100., 500., min(u_resolution.x, u_resolution.y));
    blur += smallCanvasT * smoothstep(.0, 1., edge);
    rExtraBlur = softness * (0.05 + .1 * (u_shiftRed / 20.) * bump);
    gExtraBlur = softness * 0.05 / max(0.001, abs(1. - diagBLtoTR));
  } else {
    blur = u_softness / 15. + .3 * contour;
  }

  vec3 w = vec3(thin_strip_1_width, thin_strip_2_width, wide_strip_ratio);
  w[1] -= .02 * smoothstep(.0, 1., edge + bump);
  float stripe_r = fract(direction + dispersionRed);
  float r = getColorChanges(color1.r, color2.r, stripe_r, w, blur + fwidth(stripe_r) + rExtraBlur, bump, u_colorTint.r);
  float stripe_g = fract(direction);
  float g = getColorChanges(color1.g, color2.g, stripe_g, w, blur + fwidth(stripe_g) + gExtraBlur, bump, u_colorTint.g);
  float stripe_b = fract(direction - dispersionBlue);
  float b = getColorChanges(color1.b, color2.b, stripe_b, w, blur + fwidth(stripe_b), bump, u_colorTint.b);

  color = vec3(r, g, b);
  color *= opacity;

  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  color = color + bgColor * (1. - opacity);
  opacity = opacity + u_colorBack.a * (1. - opacity);

  ${be}

  fragColor = vec4(color, opacity);
}
`,Yo={measurePerformance:!1,workingSize:512,iterations:40};function kn(e){let t=document.createElement("canvas"),a=t.getContext("2d"),o=typeof e=="string"&&e.startsWith("blob:");return new Promise((i,l)=>{if(!e||!a){l(new Error("Invalid file or canvas context"));return}let r=o&&fetch(e).then(c=>c.headers.get("Content-Type")),n=new Image;n.crossOrigin="anonymous";let s=performance.now();n.onload=async()=>{let c,g=await r;g?c=g==="image/svg+xml":typeof e=="string"?c=e.endsWith(".svg")||e.startsWith("data:image/svg+xml"):c=e.type==="image/svg+xml";let p=n.width||n.naturalWidth,m=n.height||n.naturalHeight;if(c){let H=p/m;p>m?(p=4096,m=4096/H):(m=4096,p=4096*H),n.width=p,n.height=m}let h=Math.min(p,m),y=Yo.workingSize/h,v=Math.round(p*y),u=Math.round(m*y);Yo.measurePerformance&&(console.log("[Processing Mode]"),console.log(`  Original: ${p}×${m}`),console.log(`  Working: ${v}×${u} (${(y*100).toFixed(1)}% scale)`),y<1&&console.log(`  Speedup: ~${Math.round(1/(y*y))}×`)),t.width=p,t.height=m;let f=document.createElement("canvas");f.width=v,f.height=u;let d=f.getContext("2d");d.drawImage(n,0,0,v,u);let _=performance.now(),B=d.getImageData(0,0,v,u).data,S=new Uint8Array(v*u),b=new Uint8Array(v*u),U=0;for(let N=0,H=0;N<B.length;N+=4,H++){let $e=B[N+3]===0?0:1;S[H]=$e,U+=$e}let w=[],k=[];for(let N=0;N<u;N++)for(let H=0;H<v;H++){let ce=N*v+H;if(!S[ce])continue;let $e=!1;H===0||H===v-1||N===0||N===u-1?$e=!0:$e=!S[ce-1]||!S[ce+1]||!S[ce-v]||!S[ce+v]||!S[ce-v-1]||!S[ce-v+1]||!S[ce+v-1]||!S[ce+v+1],$e?(b[ce]=1,w.push(ce)):k.push(ce)}Yo.measurePerformance&&(console.log(`[Mask Building] Time: ${(performance.now()-_).toFixed(2)}ms`),console.log(`  Shape pixels: ${U} / ${v*u} (${(U/(v*u)*100).toFixed(1)}%)`),console.log(`  Interior pixels: ${k.length}`),console.log(`  Boundary pixels: ${w.length}`));let q=j_(S,b,new Uint32Array(k),new Uint32Array(w),v,u),pe=performance.now(),ue=K_(q,S,b,v,u);Yo.measurePerformance&&console.log(`[Poisson Solve] Time: ${(performance.now()-pe).toFixed(2)}ms`);let de=0,De;for(let N=0;N<k.length;N++){let H=k[N];ue[H]>de&&(de=ue[H])}let Et=document.createElement("canvas");Et.width=v,Et.height=u;let ra=Et.getContext("2d"),nt=ra.createImageData(v,u);for(let N=0;N<u;N++)for(let H=0;H<v;H++){let ce=N*v+H,$e=ce*4;if(!S[ce])nt.data[$e]=255,nt.data[$e+1]=255,nt.data[$e+2]=255,nt.data[$e+3]=0;else{let No=255*(1-ue[ce]/de);nt.data[$e]=No,nt.data[$e+1]=No,nt.data[$e+2]=No,nt.data[$e+3]=255}}ra.putImageData(nt,0,0),a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",a.drawImage(Et,0,0,v,u,0,0,p,m);let st=a.getImageData(0,0,p,m),Go=document.createElement("canvas");Go.width=p,Go.height=m;let go=Go.getContext("2d");go.drawImage(n,0,0,p,m);let $l=go.getImageData(0,0,p,m);for(let N=0;N<st.data.length;N+=4){let H=$l.data[N+3],ce=st.data[N+3];H===0?(st.data[N]=255,st.data[N+1]=0):(st.data[N]=ce===0?0:st.data[N],st.data[N+1]=H),st.data[N+2]=255,st.data[N+3]=255}a.putImageData(st,0,0),De=st,t.toBlob(N=>{if(!N){l(new Error("Failed to create PNG blob"));return}if(Yo.measurePerformance){let H=performance.now()-s;if(console.log(`[Total Processing Time] ${H.toFixed(2)}ms`),y<1){let ce=H*Math.pow(p*m/(v*u),1.5);console.log(`[Estimated time at full resolution] ~${ce.toFixed(0)}ms`),console.log(`[Time saved] ~${(ce-H).toFixed(0)}ms (${Math.round(ce/H)}× faster)`)}}i({imageData:De,pngBlob:N})},"image/png")},n.onerror=()=>l(new Error("Failed to load image")),n.src=typeof e=="string"?e:URL.createObjectURL(e)})}function j_(e,t,a,o,i,l){let r=a.length,n=new Int32Array(r*4);for(let s=0;s<r;s++){let c=a[s],g=c%i,p=Math.floor(c/i);n[s*4+0]=g<i-1&&e[c+1]?c+1:-1,n[s*4+1]=g>0&&e[c-1]?c-1:-1,n[s*4+2]=p>0&&e[c-i]?c-i:-1,n[s*4+3]=p<l-1&&e[c+i]?c+i:-1}return{interiorPixels:a,boundaryPixels:o,pixelCount:r,neighborIndices:n}}function K_(e,t,a,o,i){let l=Yo.iterations,r=.01,n=new Float32Array(o*i),{interiorPixels:s,neighborIndices:c,pixelCount:g}=e,p=performance.now(),m=1.9,h=[],x=[];for(let y=0;y<g;y++){let v=s[y],u=v%o,f=Math.floor(v/o);(u+f)%2===0?h.push(y):x.push(y)}for(let y=0;y<l;y++){for(let v of h){let u=s[v],f=c[v*4+0],d=c[v*4+1],_=c[v*4+2],C=c[v*4+3],B=0;f>=0&&(B+=n[f]),d>=0&&(B+=n[d]),_>=0&&(B+=n[_]),C>=0&&(B+=n[C]);let S=(r+B)/4;n[u]=m*S+(1-m)*n[u]}for(let v of x){let u=s[v],f=c[v*4+0],d=c[v*4+1],_=c[v*4+2],C=c[v*4+3],B=0;f>=0&&(B+=n[f]),d>=0&&(B+=n[d]),_>=0&&(B+=n[_]),C>=0&&(B+=n[C]);let S=(r+B)/4;n[u]=m*S+(1-m)*n[u]}}if(Yo.measurePerformance){let y=performance.now()-p;console.log(`[Optimized Poisson Solver (SOR ω=${m})]`),console.log(`  Working size: ${o}×${i}`),console.log(`  Iterations: ${l}`),console.log(`  Time: ${y.toFixed(2)}ms`),console.log(`  Interior pixels processed: ${g}`),console.log(`  Speed: ${(l*g/(y*1e3)).toFixed(2)} Mpixels/sec`)}return n}var Kl={none:0,circle:1,daisy:2,diamond:3,metaballs:4};var df=`#version 300 es
precision mediump float;

uniform float u_rotation;

uniform float u_time;

uniform vec4 u_colorFront;
uniform vec4 u_colorBack;
uniform float u_radius;
uniform float u_contrast;

uniform sampler2D u_image;
uniform float u_imageAspectRatio;

uniform float u_size;
uniform float u_grainMixer;
uniform float u_grainOverlay;
uniform float u_grainSize;
uniform float u_grid;
uniform bool u_originalColors;
uniform bool u_inverted;
uniform float u_type;

in vec2 v_imageUV;

out vec4 fragColor;

${V}
${P}
${ot}

float valueNoise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  float x1 = mix(a, b, u.x);
  float x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}

float lst(float edge0, float edge1, float x) {
  return clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
}

float sst(float edge0, float edge1, float x) {
  return smoothstep(edge0, edge1, x);
}

float getCircle(vec2 uv, float r, float baseR) {
  r = mix(.25 * baseR, 0., r);
  float d = length(uv - .5);
  float aa = fwidth(d);
  return 1. - smoothstep(r - aa, r + aa, d);
}

float getCell(vec2 uv) {
  float insideX = step(0.0, uv.x) * (1.0 - step(1.0, uv.x));
  float insideY = step(0.0, uv.y) * (1.0 - step(1.0, uv.y));
  return insideX * insideY;
}

float getCircleWithHole(vec2 uv, float r, float baseR) {
  float cell = getCell(uv);

  r = mix(.75 * baseR, 0., r);
  float rMod = mod(r, .5);

  float d = length(uv - .5);
  float aa = fwidth(d);
  float circle = 1. - smoothstep(rMod - aa, rMod + aa, d);
  if (r < .5) {
    return circle;
  } else {
    return cell - circle;
  }
}

float getGooeyBall(vec2 uv, float r, float baseR) {
  float d = length(uv - .5);
  float sizeRadius = .3;
  if (u_grid == 1.) {
    sizeRadius = .42;
  }
  sizeRadius = mix(sizeRadius * baseR, 0., r);
  d = 1. - sst(0., sizeRadius, d);

  d = pow(d, 2. + baseR);
  return d;
}

float getSoftBall(vec2 uv, float r, float baseR) {
  float d = length(uv - .5);
  float sizeRadius = clamp(baseR, 0., 1.);
  sizeRadius = mix(.5 * sizeRadius, 0., r);
  d = 1. - lst(0., sizeRadius, d);
  float powRadius = 1. - lst(0., 2., baseR);
  d = pow(d, 4. + 3. * powRadius);
  return d;
}

float getUvFrame(vec2 uv, vec2 pad) {
  float aa = 0.0001;

  float left   = smoothstep(-pad.x, -pad.x + aa, uv.x);
  float right  = smoothstep(1.0 + pad.x, 1.0 + pad.x - aa, uv.x);
  float bottom = smoothstep(-pad.y, -pad.y + aa, uv.y);
  float top    = smoothstep(1.0 + pad.y, 1.0 + pad.y - aa, uv.y);

  return left * right * bottom * top;
}

float sigmoid(float x, float k) {
  return 1.0 / (1.0 + exp(-k * (x - 0.5)));
}

float getLumAtPx(vec2 uv, float contrast) {
  vec4 tex = texture(u_image, uv);
  vec3 color = vec3(
  sigmoid(tex.r, contrast),
  sigmoid(tex.g, contrast),
  sigmoid(tex.b, contrast)
  );
  float lum = dot(vec3(0.2126, 0.7152, 0.0722), color);
  lum = mix(1., lum, tex.a);
  lum = u_inverted ? (1. - lum) : lum;
  return lum;
}

float getLumBall(vec2 p, vec2 pad, vec2 inCellOffset, float contrast, float baseR, float stepSize, out vec4 ballColor) {
  p += inCellOffset;
  vec2 uv_i = floor(p);
  vec2 uv_f = fract(p);
  vec2 samplingUV = (uv_i + .5 - inCellOffset) * pad + vec2(.5);
  float outOfFrame = getUvFrame(samplingUV, pad * stepSize);

  float lum = getLumAtPx(samplingUV, contrast);
  ballColor = texture(u_image, samplingUV);
  ballColor.rgb *= ballColor.a;
  ballColor *= outOfFrame;

  float ball = 0.;
  if (u_type == 0.) {
    // classic
    ball = getCircle(uv_f, lum, baseR);
  } else if (u_type == 1.) {
    // gooey
    ball = getGooeyBall(uv_f, lum, baseR);
  } else if (u_type == 2.) {
    // holes
    ball = getCircleWithHole(uv_f, lum, baseR);
  } else if (u_type == 3.) {
    // soft
    ball = getSoftBall(uv_f, lum, baseR);
  }

  return ball * outOfFrame;
}


void main() {

  float stepMultiplier = 1.;
  if (u_type == 0.) {
    // classic
    stepMultiplier = 2.;
  } else if (u_type == 1. || u_type == 3.) {
    // gooey & soft
    stepMultiplier = 6.;
  }

  float cellsPerSide = mix(300., 7., pow(u_size, .7));
  cellsPerSide /= stepMultiplier;
  float cellSizeY = 1. / cellsPerSide;
  vec2 pad = cellSizeY * vec2(1. / u_imageAspectRatio, 1.);
  if (u_type == 1. && u_grid == 1.) {
    // gooey diagonal grid works differently
    pad *= .7;
  }

  vec2 uv = v_imageUV;
  uv -= vec2(.5);
  uv /= pad;

  float contrast = mix(0., 15., pow(u_contrast, 1.5));
  float baseRadius = u_radius;
  if (u_originalColors == true) {
    contrast = mix(.1, 4., pow(u_contrast, 2.));
    baseRadius = 2. * pow(.5 * u_radius, .3);
  }

  float totalShape = 0.;
  vec3 totalColor = vec3(0.);
  float totalOpacity = 0.;

  vec4 ballColor;
  float shape;
  float stepSize = 1. / stepMultiplier;
  for (float x = -0.5; x < 0.5; x += stepSize) {
    for (float y = -0.5; y < 0.5; y += stepSize) {
      vec2 offset = vec2(x, y);

      if (u_grid == 1.) {
        float rowIndex = floor((y + .5) / stepSize);
        float colIndex = floor((x + .5) / stepSize);
        if (stepSize == 1.) {
          rowIndex = floor(uv.y + y + 1.);
          if (u_type == 1.) {
            colIndex = floor(uv.x + x + 1.);
          }
        }
        if (u_type == 1.) {
          if (mod(rowIndex + colIndex, 2.) == 1.) {
            continue;
          }
        } else {
          if (mod(rowIndex, 2.) == 1.) {
            offset.x += .5 * stepSize;
          }
        }
      }

      shape = getLumBall(uv, pad, offset, contrast, baseRadius, stepSize, ballColor);
      totalColor   += ballColor.rgb * shape;
      totalShape   += shape;
      totalOpacity += shape;
    }
  }

  const float eps = 1e-4;

  totalColor /= max(totalShape, eps);
  totalOpacity /= max(totalShape, eps);

  float finalShape = 0.;
  if (u_type == 0.) {
    finalShape = min(1., totalShape);
  } else if (u_type == 1.) {
    float aa = fwidth(totalShape);
    float th = .5;
    finalShape = smoothstep(th - aa, th + aa, totalShape);
  } else if (u_type == 2.) {
    finalShape = min(1., totalShape);
  } else if (u_type == 3.) {
    finalShape = totalShape;
  }

  vec2 grainSize = mix(2000., 200., u_grainSize) * vec2(1., 1. / u_imageAspectRatio);
  vec2 grainUV = v_imageUV - .5;
  grainUV *= grainSize;
  grainUV += .5;
  float grain = valueNoise(grainUV);
  grain = smoothstep(.55, .7 + .2 * u_grainMixer, grain);
  grain *= u_grainMixer;
  finalShape = mix(finalShape, 0., grain);

  vec3 color = vec3(0.);
  float opacity = 0.;

  if (u_originalColors == true) {
    color = totalColor * finalShape;
    opacity = totalOpacity * finalShape;

    vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
    color = color + bgColor * (1. - opacity);
    opacity = opacity + u_colorBack.a * (1. - opacity);
  } else {
    vec3 fgColor = u_colorFront.rgb * u_colorFront.a;
    float fgOpacity = u_colorFront.a;
    vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
    float bgOpacity = u_colorBack.a;

    color = fgColor * finalShape;
    opacity = fgOpacity * finalShape;
    color += bgColor * (1. - opacity);
    opacity += bgOpacity * (1. - opacity);
  }

  float grainOverlay = valueNoise(rotate(grainUV, 1.) + vec2(3.));
  grainOverlay = mix(grainOverlay, valueNoise(rotate(grainUV, 2.) + vec2(-1.)), .5);
  grainOverlay = pow(grainOverlay, 1.3);

  float grainOverlayV = grainOverlay * 2. - 1.;
  vec3 grainOverlayColor = vec3(step(0., grainOverlayV));
  float grainOverlayStrength = u_grainOverlay * abs(grainOverlayV);
  grainOverlayStrength = pow(grainOverlayStrength, .8);
  color = mix(color, grainOverlayColor, .5 * grainOverlayStrength);

  opacity += .5 * grainOverlayStrength;
  opacity = clamp(opacity, 0., 1.);

  fragColor = vec4(color, opacity);
}
`,Il={classic:0,gooey:1,holes:2,soft:3},Zl={square:0,hex:1};var gf=`#version 300 es
precision mediump float;

uniform sampler2D u_image;
uniform float u_imageAspectRatio;

uniform vec4 u_colorBack;
uniform vec4 u_colorC;
uniform vec4 u_colorM;
uniform vec4 u_colorY;
uniform vec4 u_colorK;
uniform float u_size;
uniform float u_minDot;
uniform float u_contrast;
uniform float u_grainSize;
uniform float u_grainMixer;
uniform float u_grainOverlay;
uniform float u_gridNoise;
uniform float u_softness;
uniform float u_floodC;
uniform float u_floodM;
uniform float u_floodY;
uniform float u_floodK;
uniform float u_gainC;
uniform float u_gainM;
uniform float u_gainY;
uniform float u_gainK;
uniform float u_type;
uniform sampler2D u_noiseTexture;

in vec2 v_imageUV;
out vec4 fragColor;

const float shiftC = -.5;
const float shiftM = -.25;
const float shiftY = .2;
const float shiftK = 0.;

// Precomputed sin/cos for rotation angles (15°, 75°, 0°, 45°)
const float cosC = 0.9659258;  const float sinC = 0.2588190;   // 15°
const float cosM = 0.2588190;  const float sinM = 0.9659258;   // 75°
const float cosY = 1.0;        const float sinY = 0.0;         // 0°
const float cosK = 0.7071068;  const float sinK = 0.7071068;   // 45°

${V}

vec2 randomRG(vec2 p) {
  vec2 uv = floor(p) / 100. + .5;
  return texture(u_noiseTexture, fract(uv)).rg;
}
vec3 hash23(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.3183099, 0.3678794, 0.3141592)) + 0.1;
  p3 += dot(p3, p3.yzx + 19.19);
  return fract(vec3(p3.x * p3.y, p3.y * p3.z, p3.z * p3.x));
}

float sst(float edge0, float edge1, float x) {
  return smoothstep(edge0, edge1, x);
}

vec3 valueNoise3(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  vec3 a = hash23(i);
  vec3 b = hash23(i + vec2(1.0, 0.0));
  vec3 c = hash23(i + vec2(0.0, 1.0));
  vec3 d = hash23(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  vec3 x1 = mix(a, b, u.x);
  vec3 x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}

float getUvFrame(vec2 uv, vec2 pad) {
  float left   = smoothstep(-pad.x, 0., uv.x);
  float right  = smoothstep(1. + pad.x, 1., uv.x);
  float bottom = smoothstep(-pad.y, 0., uv.y);
  float top    = smoothstep(1. + pad.y, 1., uv.y);

  return left * right * bottom * top;
}

vec4 RGBAtoCMYK(vec4 rgba) {
  float k = 1. - max(max(rgba.r, rgba.g), rgba.b);
  float denom = 1. - k;
  vec3 cmy = vec3(0.);
  if (denom > 1e-5) {
    cmy = (1. - rgba.rgb - vec3(k)) / denom;
  }
  return vec4(cmy, k) * rgba.a;
}

vec3 applyContrast(vec3 rgb) {
  return clamp((rgb - 0.5) * u_contrast + 0.5, 0.0, 1.0);
}

// Single-component CMYK extractors with contrast built-in, alpha-aware
float getCyan(vec4 rgba) {
  vec3 c = clamp((rgba.rgb - 0.5) * u_contrast + 0.5, 0.0, 1.0);
  float maxRGB = max(max(c.r, c.g), c.b);
  return (maxRGB > 1e-5 ? (maxRGB - c.r) / maxRGB : 0.) * rgba.a;
}
float getMagenta(vec4 rgba) {
  vec3 c = clamp((rgba.rgb - 0.5) * u_contrast + 0.5, 0.0, 1.0);
  float maxRGB = max(max(c.r, c.g), c.b);
  return (maxRGB > 1e-5 ? (maxRGB - c.g) / maxRGB : 0.) * rgba.a;
}
float getYellow(vec4 rgba) {
  vec3 c = clamp((rgba.rgb - 0.5) * u_contrast + 0.5, 0.0, 1.0);
  float maxRGB = max(max(c.r, c.g), c.b);
  return (maxRGB > 1e-5 ? (maxRGB - c.b) / maxRGB : 0.) * rgba.a;
}
float getBlack(vec4 rgba) {
  vec3 c = clamp((rgba.rgb - 0.5) * u_contrast + 0.5, 0.0, 1.0);
  return (1. - max(max(c.r, c.g), c.b)) * rgba.a;
}

vec2 cellCenterPos(vec2 uv, vec2 cellOffset, float channelIdx) {
  vec2 cellCenter = floor(uv) + .5 + cellOffset;
  return cellCenter + (randomRG(cellCenter + channelIdx * 50.) - .5) * u_gridNoise;
}

vec2 gridToImageUV(vec2 cellCenter, float cosA, float sinA, float shift, vec2 pad) {
  vec2 uvGrid = mat2(cosA, -sinA, sinA, cosA) * (cellCenter - shift);
  return uvGrid * pad + 0.5;
}

void colorMask(vec2 pos, vec2 cellCenter, float rad, float transparency, float grain, float channelAddon, float channelgain, float generalComp, bool isJoined, inout float outMask) {
  float dist = length(pos - cellCenter);

  float radius = rad;
  radius *= (1. + generalComp);
  radius += (.15 + channelgain * radius);
  radius = max(0., radius);
  radius = mix(0., radius, transparency);
  radius += channelAddon;
  radius *= (1. - grain);

  float mask = 1. - sst(0., radius, dist);
  if (isJoined) {
    // ink or sharp (joined)
    mask = pow(mask, 1.2);
  } else {
    // dots (separate)
    mask = sst(.5 - .5 * u_softness, .51 + .49 * u_softness, mask);
  }

  mask *= mix(1., mix(.5, 1., 1.5 * radius), u_softness);
  outMask += mask;
}

vec3 applyInk(vec3 paper, vec3 inkColor, float cov) {
  vec3 inkEffect = mix(vec3(1.0), inkColor, clamp(cov, 0.0, 1.0));
  return paper * inkEffect;
}

void main() {
  vec2 uv = v_imageUV;

  float cellsPerSide = mix(400.0, 7.0, pow(u_size, 0.7));
  float cellSizeY = 1.0 / cellsPerSide;
  vec2 pad = cellSizeY * vec2(1.0 / u_imageAspectRatio, 1.0);
  vec2 uvGrid = (uv - .5) / pad;
  float insideImageBox = getUvFrame(uv, pad);

  float generalComp = .1 * u_softness + .1 * u_gridNoise + .1 * (1. - step(0.5, u_type)) * (1.5 - u_softness);

  vec2 uvC = mat2(cosC, sinC, -sinC, cosC) * uvGrid + shiftC;
  vec2 uvM = mat2(cosM, sinM, -sinM, cosM) * uvGrid + shiftM;
  vec2 uvY = mat2(cosY, sinY, -sinY, cosY) * uvGrid + shiftY;
  vec2 uvK = mat2(cosK, sinK, -sinK, cosK) * uvGrid + shiftK;

  vec2 grainSize = mix(2000., 200., u_grainSize) * vec2(1., 1. / u_imageAspectRatio);
  vec2 grainUV = (v_imageUV - .5) * grainSize + .5;
  vec3 noiseValues = valueNoise3(grainUV);
  float grain = sst(.55, 1., noiseValues.r);
  grain *= u_grainMixer;

  vec4 outMask = vec4(0.);
  bool isJoined = u_type > 0.5;

  if (u_type < 1.5) {
    // dots or ink: per-cell color sampling
    for (int dy = -1; dy <= 1; dy++) {
      for (int dx = -1; dx <= 1; dx++) {
        vec2 cellOffset = vec2(float(dx), float(dy));

        vec2 cellCenterC = cellCenterPos(uvC, cellOffset, 0.);
        vec4 texC = texture(u_image, gridToImageUV(cellCenterC, cosC, sinC, shiftC, pad));
        colorMask(uvC, cellCenterC, getCyan(texC), insideImageBox * texC.a, grain, u_floodC, u_gainC, generalComp, isJoined, outMask[0]);

        vec2 cellCenterM = cellCenterPos(uvM, cellOffset, 1.);
        vec4 texM = texture(u_image, gridToImageUV(cellCenterM, cosM, sinM, shiftM, pad));
        colorMask(uvM, cellCenterM, getMagenta(texM), insideImageBox * texM.a, grain, u_floodM, u_gainM, generalComp, isJoined, outMask[1]);

        vec2 cellCenterY = cellCenterPos(uvY, cellOffset, 2.);
        vec4 texY = texture(u_image, gridToImageUV(cellCenterY, cosY, sinY, shiftY, pad));
        colorMask(uvY, cellCenterY, getYellow(texY), insideImageBox * texY.a, grain, u_floodY, u_gainY, generalComp, isJoined, outMask[2]);

        vec2 cellCenterK = cellCenterPos(uvK, cellOffset, 3.);
        vec4 texK = texture(u_image, gridToImageUV(cellCenterK, cosK, sinK, shiftK, pad));
        colorMask(uvK, cellCenterK, getBlack(texK), insideImageBox * texK.a, grain, u_floodK, u_gainK, generalComp, isJoined, outMask[3]);
      }
    }
  } else {
    // sharp: direct px color sampling
    vec4 tex = texture(u_image, uv);
    tex.rgb = applyContrast(tex.rgb);
    insideImageBox *= tex.a;
    vec4 cmykOriginal = RGBAtoCMYK(tex);
    for (int dy = -1; dy <= 1; dy++) {
      for (int dx = -1; dx <= 1; dx++) {
        vec2 cellOffset = vec2(float(dx), float(dy));

        colorMask(uvC, cellCenterPos(uvC, cellOffset, 0.), cmykOriginal.x, insideImageBox, grain, u_floodC, u_gainC, generalComp, isJoined, outMask[0]);
        colorMask(uvM, cellCenterPos(uvM, cellOffset, 1.), cmykOriginal.y, insideImageBox, grain, u_floodM, u_gainM, generalComp, isJoined, outMask[1]);
        colorMask(uvY, cellCenterPos(uvY, cellOffset, 2.), cmykOriginal.z, insideImageBox, grain, u_floodY, u_gainY, generalComp, isJoined, outMask[2]);
        colorMask(uvK, cellCenterPos(uvK, cellOffset, 3.), cmykOriginal.w, insideImageBox, grain, u_floodK, u_gainK, generalComp, isJoined, outMask[3]);
      }
    }
  }

  float shape;

  float C = outMask[0];
  float M = outMask[1];
  float Y = outMask[2];
  float K = outMask[3];

  if (isJoined) {
    // ink or sharp: apply threshold for joined dots
    float th = .5;
    float sLeft = th * u_softness;
    float sRight = (1. - th) * u_softness + .01;
    C = smoothstep(th - sLeft - fwidth(C), th + sRight, C);
    M = smoothstep(th - sLeft - fwidth(M), th + sRight, M);
    Y = smoothstep(th - sLeft - fwidth(Y), th + sRight, Y);
    K = smoothstep(th - sLeft - fwidth(K), th + sRight, K);
  }

  C *= u_colorC.a;
  M *= u_colorM.a;
  Y *= u_colorY.a;
  K *= u_colorK.a;

  vec3 ink = vec3(1.);
  ink = applyInk(ink, u_colorK.rgb, K);
  ink = applyInk(ink, u_colorC.rgb, C);
  ink = applyInk(ink, u_colorM.rgb, M);
  ink = applyInk(ink, u_colorY.rgb, Y);

  shape = clamp(max(max(C, M), max(Y, K)), 0., 1.);

  vec3 color = u_colorBack.rgb * u_colorBack.a;

  float opacity = u_colorBack.a;
  color = mix(color, ink, shape);
  opacity += shape;
  opacity = clamp(opacity, 0., 1.);

  float grainOverlay = mix(noiseValues.g, noiseValues.b, .5);
  grainOverlay = pow(grainOverlay, 1.3);

  float grainOverlayV = grainOverlay * 2. - 1.;
  vec3 grainOverlayColor = vec3(step(0., grainOverlayV));
  float grainOverlayStrength = u_grainOverlay * abs(grainOverlayV);
  grainOverlayStrength = pow(grainOverlayStrength, .8);
  color = mix(color, grainOverlayColor, .5 * grainOverlayStrength);

  opacity += .5 * grainOverlayStrength;
  opacity = clamp(opacity, 0., 1.);

  fragColor = vec4(color, opacity);
}
`,Wl={dots:0,ink:1,sharp:2};var hf={maxColorCount:6},vf=`#version 300 es
precision mediump float;

in mediump vec2 v_imageUV;
in mediump vec2 v_objectUV;
in mediump vec2 v_responsiveUV;
in mediump vec2 v_responsiveBoxGivenSize;
out vec4 fragColor;

// Image
uniform sampler2D u_image;
uniform float u_imageAspectRatio;

// Canvas
uniform vec2 u_resolution;
uniform float u_time;

// Colors
uniform vec4 u_colors[${hf.maxColorCount}];
uniform float u_colorsCount;
uniform vec4 u_colorBack;
uniform vec4 u_colorInner;

// Effect controls
uniform float u_innerDistortion;
uniform float u_outerDistortion;
uniform float u_outerGlow;
uniform float u_innerGlow;
uniform float u_offset;
uniform float u_angle;
uniform float u_size;

// Shape controls
uniform float u_shape;
uniform bool u_isImage;

${V}
${P}

// 9x9 Gaussian blur on R and G channels
vec2 gaussBlur9x9RG(sampler2D tex, vec2 uv, vec2 dudx, vec2 dudy, float radius) {
  vec2 texel = 1.0 / vec2(textureSize(tex, 0));
  vec2 r = max(radius, 0.0) * texel;
  // Pascal's row 8: sum = 256, 2D norm = 65536
  const float k[9] = float[9](1.0, 8.0, 28.0, 56.0, 70.0, 56.0, 28.0, 8.0, 1.0);
  vec2 sum = vec2(0.0);

  for (int j = -4; j <= 4; ++j) {
    float wy = k[j + 4];
    for (int i = -4; i <= 4; ++i) {
      float w = k[i + 4] * wy;
      vec2 off = vec2(float(i) * r.x, float(j) * r.y);
      sum += w * texture(tex, uv + off).rg;
    }
  }

  return sum / 65536.0;
}

float sst(float a, float b, float x) {
  return smoothstep(a, b, x);
}

void main() {
  float time = u_time;

  float roundness = 0.;
  float imgAlpha = 0.;

  if (u_isImage == true) {
    // Image sampling (UV scaled inward to account for padding)
    vec2 imageUV = v_imageUV;
    imageUV -= .5;
    imageUV *= .95;
    imageUV += .5;

    vec2 dudx = dFdx(v_imageUV);
    vec2 dudy = dFdy(v_imageUV);

    // Blurred image: x = roundness, y = alpha
    vec2 blurred = gaussBlur9x9RG(u_image, imageUV, dudx, dudy, 10.);
    roundness = 1. - blurred.x;
    vec2 texelA = 1.0 / vec2(textureSize(u_image, 0));
    const float k3[3] = float[3](1.0, 2.0, 1.0);
    for (int j = -1; j <= 1; ++j) {
      for (int i = -1; i <= 1; ++i) {
        imgAlpha += k3[i + 1] * k3[j + 1] * texture(u_image, imageUV + vec2(float(i) * texelA.x, float(j) * texelA.y)).g;
      }
    }
    imgAlpha /= 16.0;
  } else {
    vec2 uv = v_objectUV + .5;
    uv.y = 1. - uv.y;
    float edge = 0.;

    if (u_shape < 1.) {
      // full-fill on canvas
      vec2 borderUV = v_responsiveUV + .5;
      vec2 mask = min(borderUV, 1. - borderUV);
      vec2 pixel_thickness = min(250. / v_responsiveBoxGivenSize, vec2(.5));
      float maskX = smoothstep(0.0, pixel_thickness.x, mask.x);
      float maskY = smoothstep(0.0, pixel_thickness.y, mask.y);
      maskX = pow(maskX, .25);
      maskY = pow(maskY, .25);
      edge = clamp(1. - maskX * maskY, 0., 1.);
    } else if (u_shape < 2.) {
      // circle
      vec2 shapeUV = uv - .5;
      shapeUV *= .67;
      edge = pow(clamp(3. * length(shapeUV), 0., 1.), 18.);
    } else if (u_shape < 3.) {
      // daisy
      vec2 shapeUV = uv - .5;
      shapeUV *= 1.68;

      float r = length(shapeUV) * 2.;
      float a = atan(shapeUV.y, shapeUV.x) + .2;
      r *= (1. + .05 * sin(3. * a + 2. * time));
      float f = abs(cos(a * 3.));
      edge = smoothstep(f, f + .7, r);
      edge *= edge;
    } else if (u_shape < 4.) {
      // diamond
      vec2 shapeUV = uv - .5;
      shapeUV = rotate(shapeUV, .25 * PI);
      shapeUV *= 1.42;
      shapeUV += .5;
      vec2 mask = min(shapeUV, 1. - shapeUV);
      vec2 pixel_thickness = vec2(.15);
      float maskX = smoothstep(0.0, pixel_thickness.x, mask.x);
      float maskY = smoothstep(0.0, pixel_thickness.y, mask.y);
      maskX = pow(maskX, .25);
      maskY = pow(maskY, .25);
      edge = clamp(1. - maskX * maskY, 0., 1.);
    } else if (u_shape < 5.) {
      // metaballs
      vec2 shapeUV = uv - .5;
      shapeUV *= 1.3;
      edge = 0.;
      for (int i = 0; i < 5; i++) {
        float fi = float(i);
        float speed = 1.5 + 2./3. * sin(fi * 12.345);
        float angle = -fi * 1.5;
        vec2 dir1 = vec2(cos(angle), sin(angle));
        vec2 dir2 = vec2(cos(angle + 1.57), sin(angle + 1.));
        vec2 traj = .4 * (dir1 * sin(time * speed + fi * 1.23) + dir2 * cos(time * (speed * 0.7) + fi * 2.17));
        float d = length(shapeUV + traj);
        edge += pow(1.0 - clamp(d, 0.0, 1.0), 4.0);
      }
      edge = 1. - smoothstep(.65, .9, edge);
      edge = pow(edge, 4.);
    }

    imgAlpha = 1. - smoothstep(.9 - 2. * fwidth(edge), .9, edge);
    roundness = 1. - edge;
  }

// Smoke UV setup
  vec2 smokeUV = v_objectUV;
  smokeUV = rotate(smokeUV, u_angle * PI / 180.);
  smokeUV *= mix(4., 1., u_size);

  // Two swirl paths: inner (shape-masked) and outer (free), each with independent distortion
  vec2 innerUV = smokeUV;
  vec2 outerUV = smokeUV;

  // Vertical displacement — applied independently to inner and outer
  innerUV.y += u_innerDistortion * (1. - sst(0., 1., length(.4 * innerUV)));
  innerUV.y -= .4 * u_innerDistortion;
  innerUV.y += .7 * u_offset * roundness;

  outerUV.y += u_outerDistortion * (1. - sst(0., 1., length(.4 * outerUV)));
  outerUV.y -= .4 * u_outerDistortion;

  float innerSwirl = u_innerDistortion * roundness;
  float outerSwirl = u_outerDistortion;

  for (int i = 1; i < 5; i++) {
    float fi = float(i);

    float stretchIn = max(length(dFdx(innerUV)), length(dFdy(innerUV)));
    float dampenIn = 1. / (1. + stretchIn * 8.);
    float sIn = innerSwirl * dampenIn;
    innerUV.x += sIn / fi * cos(time + fi * 2.9 * innerUV.y);
    innerUV.y += sIn / fi * cos(time + fi * 1.5 * innerUV.x);

    float stretchOut = max(length(dFdx(outerUV)), length(dFdy(outerUV)));
    float dampenOut = 1. / (1. + stretchOut * 8.);
    float sOut = outerSwirl * dampenOut;
    outerUV.x += sOut / fi * cos(time + fi * 2.9 * outerUV.y);
    outerUV.y += sOut / fi * cos(time + fi * 1.5 * outerUV.x);
  }

  // Smoke shapes from swirl fields
  float innerShape = exp(-1.5 * dot(innerUV, innerUV));
  float outerShape = exp(-1.5 * dot(outerUV, outerUV));

  // Visibility masks
  float outerMask = pow(u_outerGlow, 2.) * (1. - imgAlpha);
  float innerMask = (.01 + .99 * u_innerGlow) * imgAlpha;

  innerShape *= innerMask;
  outerShape *= outerMask;

  // Color gradient
  float mixer = (innerShape + outerShape) * u_colorsCount;
  vec4 gradient = u_colors[0];
  gradient.rgb *= gradient.a;

  float smokeMask = 0.;
  for (int i = 1; i < ${hf.maxColorCount+1}; i++) {
    if (i > int(u_colorsCount)) break;

    float m = sst(0., 1., clamp(mixer - float(i - 1), 0., 1.));
    if (i == 1) smokeMask = m;

    vec4 c = u_colors[i - 1];
    c.rgb *= c.a;
    gradient = mix(gradient, c, m);
  }

  // Compositing (premultiplied alpha, front-to-back)
  vec3 color = gradient.rgb * smokeMask;
  float opacity = gradient.a * smokeMask;

  float innerOpacity = u_colorInner.a * imgAlpha;
  vec3 innerColor = u_colorInner.rgb * innerOpacity;
  color += innerColor * (1.0 - opacity);
  opacity += innerOpacity * (1.0 - opacity);

  vec3 backColor = u_colorBack.rgb * u_colorBack.a;
  color += backColor * (1.0 - opacity);
  opacity += u_colorBack.a * (1.0 - opacity);

  fragColor = vec4(color, opacity);
}
`,ko={measurePerformance:!1,workingSize:512,iterations:32};function Gn(e){let t=document.createElement("canvas"),a=t.getContext("2d"),o=typeof e=="string"&&e.startsWith("blob:");return new Promise((i,l)=>{if(!e||!a){l(new Error("Invalid file or canvas context"));return}let r=o&&fetch(e).then(c=>c.headers.get("Content-Type")),n=new Image;n.crossOrigin="anonymous";let s=performance.now();n.onload=async()=>{let c,g=await r;g?c=g==="image/svg+xml":typeof e=="string"?c=e.endsWith(".svg")||e.startsWith("data:image/svg+xml"):c=e.type==="image/svg+xml";let p=n.width||n.naturalWidth,m=n.height||n.naturalHeight;if(c){let fe=p/m;p>m?(p=4096,m=4096/fe):(m=4096,p=4096*fe),n.width=p,n.height=m}let h=Math.min(p,m),y=ko.workingSize/h,v=Math.round(p*y),u=Math.round(m*y);ko.measurePerformance&&(console.log("[Processing Mode]"),console.log(`  Original: ${p}×${m}`),console.log(`  Working: ${v}×${u} (${(y*100).toFixed(1)}% scale)`),y<1&&console.log(`  Speedup: ~${Math.round(1/(y*y))}×`)),t.width=p,t.height=m;let f=.025,d=Math.ceil(v*f),_=Math.ceil(u*f),C=v-2*d,B=u-2*_,S=document.createElement("canvas");S.width=v,S.height=u;let b=S.getContext("2d");b.drawImage(n,d,_,C,B);let U=performance.now(),k=b.getImageData(0,0,v,u).data,q=new Uint8Array(v*u),pe=new Uint8Array(v*u),ue=0;for(let W=0,fe=0;W<k.length;W+=4,fe++){let xt=k[W+3]===0?0:1;q[fe]=xt,ue+=xt}let de=[],De=[];for(let W=0;W<u;W++)for(let fe=0;fe<v;fe++){let Be=W*v+fe;if(!q[Be])continue;let xt=!1;fe===0||fe===v-1||W===0||W===u-1?xt=!0:xt=!q[Be-1]||!q[Be+1]||!q[Be-v]||!q[Be+v]||!q[Be-v-1]||!q[Be-v+1]||!q[Be+v-1]||!q[Be+v+1],xt?(pe[Be]=1,de.push(Be)):De.push(Be)}ko.measurePerformance&&(console.log(`[Mask Building] Time: ${(performance.now()-U).toFixed(2)}ms`),console.log(`  Shape pixels: ${ue} / ${v*u} (${(ue/(v*u)*100).toFixed(1)}%)`),console.log(`  Interior pixels: ${De.length}`),console.log(`  Boundary pixels: ${de.length}`));let Et=I_(q,pe,new Uint32Array(De),new Uint32Array(de),v,u),ra=performance.now(),nt=Z_(Et,q,pe,v,u);ko.measurePerformance&&console.log(`[Poisson Solve] Time: ${(performance.now()-ra).toFixed(2)}ms`);let st=0,Go;for(let W=0;W<De.length;W++){let fe=De[W];nt[fe]>st&&(st=nt[fe])}let go=document.createElement("canvas");go.width=v,go.height=u;let $l=go.getContext("2d"),N=$l.createImageData(v,u);for(let W=0;W<u;W++)for(let fe=0;fe<v;fe++){let Be=W*v+fe,xt=Be*4;if(!q[Be])N.data[xt]=255,N.data[xt+1]=255,N.data[xt+2]=255,N.data[xt+3]=0;else{let qn=255*(1-nt[Be]/st);N.data[xt]=qn,N.data[xt+1]=qn,N.data[xt+2]=qn,N.data[xt+3]=255}}$l.putImageData(N,0,0),a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",a.drawImage(go,0,0,v,u,0,0,p,m);let H=a.getImageData(0,0,p,m),ce=Math.ceil(p*f),$e=Math.ceil(m*f),er=document.createElement("canvas");er.width=p,er.height=m;let No=er.getContext("2d");No.drawImage(n,ce,$e,p-2*ce,m-2*$e);let Xv=No.getImageData(0,0,p,m);for(let W=0;W<H.data.length;W+=4){let fe=Xv.data[W+3],Be=H.data[W+3];fe===0?(H.data[W]=255,H.data[W+1]=0):(H.data[W]=Be===0?0:H.data[W],H.data[W+1]=fe),H.data[W+2]=255,H.data[W+3]=255}a.putImageData(H,0,0),Go=H,t.toBlob(W=>{if(!W){l(new Error("Failed to create PNG blob"));return}if(ko.measurePerformance){let fe=performance.now()-s;if(console.log(`[Total Processing Time] ${fe.toFixed(2)}ms`),y<1){let Be=fe*Math.pow(p*m/(v*u),1.5);console.log(`[Estimated time at full resolution] ~${Be.toFixed(0)}ms`),console.log(`[Time saved] ~${(Be-fe).toFixed(0)}ms (${Math.round(Be/fe)}× faster)`)}}i({imageData:Go,pngBlob:W})},"image/png")},n.onerror=()=>l(new Error("Failed to load image")),n.src=typeof e=="string"?e:URL.createObjectURL(e)})}function I_(e,t,a,o,i,l){let r=a.length,n=new Int32Array(r*4);for(let s=0;s<r;s++){let c=a[s],g=c%i,p=Math.floor(c/i);n[s*4+0]=g<i-1&&e[c+1]?c+1:-1,n[s*4+1]=g>0&&e[c-1]?c-1:-1,n[s*4+2]=p>0&&e[c-i]?c-i:-1,n[s*4+3]=p<l-1&&e[c+i]?c+i:-1}return{interiorPixels:a,boundaryPixels:o,pixelCount:r,neighborIndices:n}}function Z_(e,t,a,o,i){let l=ko.iterations,r=.01,n=new Float32Array(o*i),{interiorPixels:s,neighborIndices:c,pixelCount:g}=e,p=performance.now(),m=1.9,h=[],x=[];for(let v=0;v<g;v++){let u=s[v],f=u%o,d=Math.floor(u/o);(f+d)%2===0?h.push(v):x.push(v)}for(let v=0;v<l;v++){for(let u of h){let f=s[u],d=c[u*4+0],_=c[u*4+1],C=c[u*4+2],B=c[u*4+3],S=0;d>=0&&(S+=n[d]),_>=0&&(S+=n[_]),C>=0&&(S+=n[C]),B>=0&&(S+=n[B]);let b=(r+S)/4;n[f]=m*b+(1-m)*n[f]}for(let u of x){let f=s[u],d=c[u*4+0],_=c[u*4+1],C=c[u*4+2],B=c[u*4+3],S=0;d>=0&&(S+=n[d]),_>=0&&(S+=n[_]),C>=0&&(S+=n[C]),B>=0&&(S+=n[B]);let b=(r+S)/4;n[f]=m*b+(1-m)*n[f]}}let y=new Float32Array(o*i);for(let v=0;v<3;v++){y.set(n);for(let u=0;u<g;u++){let f=s[u],d=c[u*4+0],_=c[u*4+1],C=c[u*4+2],B=c[u*4+3],S=0,b=0;d>=0&&(S+=y[d],b++),_>=0&&(S+=y[_],b++),C>=0&&(S+=y[C],b++),B>=0&&(S+=y[B],b++),n[f]=b>0?(y[f]+S/b)*.5:y[f]}}if(ko.measurePerformance){let v=performance.now()-p;console.log(`[Optimized Poisson Solver (SOR ω=${m})]`),console.log(`  Working size: ${o}×${i}`),console.log(`  Iterations: ${l}`),console.log(`  Time: ${v.toFixed(2)}ms`),console.log(`  Interior pixels processed: ${g}`),console.log(`  Speed: ${(l*g/(v*1e3)).toFixed(2)} Mpixels/sec`)}return n}var Jl={none:0,circle:1,daisy:2,diamond:3,metaballs:4};function E(e){if(Array.isArray(e))return e.length===4?e:e.length===3?[...e,1]:Di;if(typeof e!="string")return Di;let t,a,o,i=1;if(e.startsWith("#"))[t,a,o,i]=W_(e);else if(e.startsWith("rgb")){let l=J_(e);if(l===null)return Di;[t,a,o,i]=l}else if(e.startsWith("hsl")){let l=P_(e);if(l===null)return Di;[t,a,o,i]=$_(l)}else return console.error("Unsupported color format",e),Di;return[Nn(t,0,1),Nn(a,0,1),Nn(o,0,1),Nn(i,0,1)]}function W_(e){if(e=e.replace(/^#/,""),(e.length===3||e.length===4)&&(e=e.split("").map(l=>l+l).join("")),e.length===6&&(e=e+"ff"),!/^[0-9a-f]{8}$/i.test(e))return console.warn("Invalid hex color"),Di;let t=parseInt(e.slice(0,2),16)/255,a=parseInt(e.slice(2,4),16)/255,o=parseInt(e.slice(4,6),16)/255,i=parseInt(e.slice(6,8),16)/255;return[t,a,o,i]}function J_(e){let t=e.match(/^rgba?\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*([0-9.]+))?\s*\)$/i);return t?[parseInt(t[1]??"0")/255,parseInt(t[2]??"0")/255,parseInt(t[3]??"0")/255,t[4]===void 0?1:parseFloat(t[4])]:null}function P_(e){let t=e.match(/^hsla?\s*\(\s*(\d+)\s*,\s*(\d+)%\s*,\s*(\d+)%\s*(?:,\s*([0-9.]+))?\s*\)$/i);return t?[parseInt(t[1]??"0"),parseInt(t[2]??"0"),parseInt(t[3]??"0"),t[4]===void 0?1:parseFloat(t[4])]:null}function $_(e){let[t,a,o,i]=e,l=t/360,r=a/100,n=o/100,s,c,g;if(a===0)s=c=g=n;else{let p=(x,y,v)=>(v<0&&(v+=1),v>1&&(v-=1),v<.16666666666666666?x+(y-x)*6*v:v<.5?y:v<.6666666666666666?x+(y-x)*(.6666666666666666-v)*6:x),m=n<.5?n*(1+r):n+r-n*r,h=2*n-m;s=p(h,m,l+1/3),c=p(h,m,l),g=p(h,m,l-1/3)}return[s,c,g,i]}var Nn=(e,t,a)=>Math.min(Math.max(e,t),a),Di=[.5,.5,.5,1];function Ye(){if(typeof window>"u")return;let e=new Image;return e.src=ey,e}var ey="data:image/png;base64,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";var _f="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";var At=R(j(),1);var Ti=R(j(),1);function Ah(e){let t=Ti.useRef(void 0),a=Ti.useCallback(o=>{let i=e.map(l=>{if(l!=null){if(typeof l=="function"){let r=l,n=r(o);return typeof n=="function"?n:()=>{r(null)}}return l.current=o,()=>{l.current=null}}});return()=>{i.forEach(l=>l?.())}},e);return Ti.useMemo(()=>e.every(o=>o==null)?null:o=>{t.current&&(t.current(),t.current=void 0),o!=null&&(t.current=a(o))},e)}function yf(e){if(e.naturalWidth<1024&&e.naturalHeight<1024){if(e.naturalWidth<1||e.naturalHeight<1)return;let t=e.naturalWidth/e.naturalHeight;e.width=Math.round(t>1?1024*t:1024),e.height=Math.round(t>1?1024:1024/t)}}var wh=R(Z(),1);async function Uh(e){let t={},a=[],o=l=>{try{return l.startsWith("/")||new URL(l),!0}catch{return!1}},i=l=>{try{return l.startsWith("/")?!1:new URL(l,window.location.origin).origin!==window.location.origin}catch{return!1}};return Object.entries(e).forEach(([l,r])=>{if(typeof r=="string"){let n=r||_f;if(!o(n)){console.warn(`Uniform "${l}" has invalid URL "${n}". Skipping image loading.`);return}let s=new Promise((c,g)=>{let p=new Image;i(n)&&(p.crossOrigin="anonymous"),p.onload=()=>{yf(p),t[l]=p,c()},p.onerror=()=>{console.error(`Could not set uniforms. Failed to load image at ${n}`),g()},p.src=n});a.push(s)}else if(r instanceof HTMLImageElement){let n=r.decode().then(()=>{yf(r),t[l]=r});a.push(n)}else t[l]=r}),await Promise.all(a),t}var O=(0,At.forwardRef)(function({fragmentShader:t,uniforms:a,webGlContextAttributes:o,speed:i=0,frame:l=0,width:r,height:n,minPixelRatio:s,maxPixelCount:c,mipmaps:g,style:p,...m},h){let[x,y]=(0,At.useState)(!1),v=(0,At.useRef)(null),u=(0,At.useRef)(null),f=(0,At.useRef)(o);(0,At.useEffect)(()=>((async()=>{let C=await Uh(a);v.current&&!u.current&&(u.current=new Nl(v.current,t,C,f.current,i,l,s,c,g),y(!0))})(),()=>{u.current?.dispose(),u.current=null}),[t]),(0,At.useEffect)(()=>{let _=!1;return(async()=>{let B=await Uh(a);_||u.current?.setUniforms(B)})(),()=>{_=!0}},[a,x]),(0,At.useEffect)(()=>{u.current?.setSpeed(i)},[i,x]),(0,At.useEffect)(()=>{u.current?.setMaxPixelCount(c)},[c,x]),(0,At.useEffect)(()=>{u.current?.setMinPixelRatio(s)},[s,x]),(0,At.useEffect)(()=>{u.current?.setFrame(l)},[l,x]);let d=Ah([v,h]);return(0,wh.jsx)("div",{ref:d,style:r!==void 0||n!==void 0?{width:typeof r=="string"&&isNaN(+r)===!1?+r:r,height:typeof n=="string"&&isNaN(+n)===!1?+n:n,...p}:p,...m})});O.displayName="ShaderMount";var Rh=R(j(),1);function Y(e,t){if(Object.keys(e).length!==Object.keys(t).length)return!1;for(let a in e){if(a==="colors"){let o=Array.isArray(e.colors),i=Array.isArray(t.colors);if(!o||!i){if(Object.is(e.colors,t.colors)===!1)return!1;continue}if(e.colors?.length!==t.colors?.length||!e.colors?.every((l,r)=>l===t.colors?.[r]))return!1;continue}if(Object.is(e[a],t[a])===!1)return!1}return!0}var zh=R(Z(),1),dt={name:"Default",params:{...M,speed:1,frame:0,colors:["#e0eaff","#241d9a","#f75092","#9f50d3"],distortion:.8,swirl:.1,grainMixer:0,grainOverlay:0}},oy={name:"Purple",params:{...M,speed:.6,frame:0,colors:["#aaa7d7","#3c2b8e"],distortion:1,swirl:1,grainMixer:0,grainOverlay:0}},iy={name:"Beach",params:{...M,speed:.1,frame:0,colors:["#bcecf6","#00aaff","#00f7ff","#ffd447"],distortion:.8,swirl:.35,grainMixer:0,grainOverlay:0}},ly={name:"Ink",params:{...M,speed:1,frame:0,colors:["#ffffff","#000000"],distortion:1,swirl:.2,rotation:90,grainMixer:0,grainOverlay:0}},xf=[dt,ly,oy,iy],Sf=(0,Rh.memo)(function({speed:t=dt.params.speed,frame:a=dt.params.frame,colors:o=dt.params.colors,distortion:i=dt.params.distortion,swirl:l=dt.params.swirl,grainMixer:r=dt.params.grainMixer,grainOverlay:n=dt.params.grainOverlay,fit:s=dt.params.fit,rotation:c=dt.params.rotation,scale:g=dt.params.scale,originX:p=dt.params.originX,originY:m=dt.params.originY,offsetX:h=dt.params.offsetX,offsetY:x=dt.params.offsetY,worldWidth:y=dt.params.worldWidth,worldHeight:v=dt.params.worldHeight,...u}){let f={u_colors:o.map(E),u_colorsCount:o.length,u_distortion:i,u_swirl:l,u_grainMixer:r,u_grainOverlay:n,u_fit:z[s],u_rotation:c,u_scale:g,u_offsetX:h,u_offsetY:x,u_originX:p,u_originY:m,u_worldWidth:y,u_worldHeight:v};return(0,zh.jsx)(O,{...u,speed:t,frame:a,fragmentShader:wc,uniforms:f})},Y);var Oh=R(j(),1);var Dh=R(Z(),1),We={name:"Default",params:{...M,speed:.5,frame:0,colorBack:"#000000",colors:["#ffffff"],noiseScale:3,noiseIterations:8,radius:.25,thickness:.65,innerShape:.7,scale:.8}},ry={name:"Solar",params:{...M,speed:1,frame:0,colorBack:"#000000",colors:["#ffffff","#ffca0a","#fc6203","#fc620366"],noiseScale:2,noiseIterations:3,radius:.4,thickness:.8,innerShape:4,scale:2,offsetY:1}},ny={name:"Line",params:{...M,frame:0,colorBack:"#000000",colors:["#4540a4","#1fe8ff"],noiseScale:1.1,noiseIterations:2,radius:.38,thickness:.01,innerShape:.88,speed:4}},sy={name:"Cloud",params:{...M,frame:0,colorBack:"#81ADEC",colors:["#ffffff"],noiseScale:3,noiseIterations:10,radius:.5,thickness:.65,innerShape:.85,speed:.5,scale:2.5}},bf=[We,ny,ry,sy],Cf=(0,Oh.memo)(function({speed:t=We.params.speed,frame:a=We.params.frame,colorBack:o=We.params.colorBack,colors:i=We.params.colors,noiseScale:l=We.params.noiseScale,thickness:r=We.params.thickness,radius:n=We.params.radius,innerShape:s=We.params.innerShape,noiseIterations:c=We.params.noiseIterations,fit:g=We.params.fit,scale:p=We.params.scale,rotation:m=We.params.rotation,originX:h=We.params.originX,originY:x=We.params.originY,offsetX:y=We.params.offsetX,offsetY:v=We.params.offsetY,worldWidth:u=We.params.worldWidth,worldHeight:f=We.params.worldHeight,...d}){let _={u_colorBack:E(o),u_colors:i.map(E),u_colorsCount:i.length,u_noiseScale:l,u_thickness:r,u_radius:n,u_innerShape:s,u_noiseIterations:c,u_noiseTexture:Ye(),u_fit:z[g],u_scale:p,u_rotation:m,u_offsetX:y,u_offsetY:v,u_originX:h,u_originY:x,u_worldWidth:u,u_worldHeight:f};return(0,Dh.jsx)(O,{...d,speed:t,frame:a,fragmentShader:Rc,uniforms:_})},Y);var Th=R(j(),1);var Vh=R(Z(),1),gt={name:"Default",params:{...D,speed:1,frame:0,colorFront:"#ffffff",colorMid:"#47a6ff",colorBack:"#000000",brightness:.05,contrast:.3}},uy={name:"Sensation",params:{...D,speed:1,frame:0,colorFront:"#00c8ff",colorMid:"#fbff00",colorBack:"#8b42ff",brightness:.19,contrast:.12,scale:3}},cy={name:"Bloodstream",params:{...D,speed:1,frame:0,colorFront:"#ff0000",colorMid:"#ff0000",colorBack:"#ffffff",brightness:.24,contrast:.17,scale:.7}},fy={name:"Ghost",params:{...D,speed:1,frame:0,colorFront:"#ffffff",colorMid:"#000000",colorBack:"#ffffff",brightness:0,contrast:1,scale:.55}},Af=[gt,uy,cy,fy],Bf=(0,Th.memo)(function({speed:t=gt.params.speed,frame:a=gt.params.frame,colorFront:o=gt.params.colorFront,colorMid:i=gt.params.colorMid,colorBack:l=gt.params.colorBack,brightness:r=gt.params.brightness,contrast:n=gt.params.contrast,fit:s=gt.params.fit,scale:c=gt.params.scale,rotation:g=gt.params.rotation,originX:p=gt.params.originX,originY:m=gt.params.originY,offsetX:h=gt.params.offsetX,offsetY:x=gt.params.offsetY,worldWidth:y=gt.params.worldWidth,worldHeight:v=gt.params.worldHeight,...u}){let f={u_colorFront:E(o),u_colorMid:E(i),u_colorBack:E(l),u_brightness:r,u_contrast:n,u_fit:z[s],u_scale:c,u_rotation:g,u_offsetX:h,u_offsetY:x,u_originX:p,u_originY:m,u_worldWidth:y,u_worldHeight:v};return(0,Vh.jsx)(O,{...u,speed:t,frame:a,fragmentShader:zc,uniforms:f})},Y);var Yh=R(j(),1);var kh=R(Z(),1),it={name:"Default",params:{...D,speed:1.5,frame:0,colorBack:"#000000",colors:["#ffc96b","#ff6200","#ff2f00","#421100","#1a0000"],size:1,sizeRange:0,spreading:1,stepsPerColor:4}},my={name:"Shine",params:{...D,speed:.1,frame:0,colors:["#ffffff","#006aff","#fff675"],colorBack:"#000000",stepsPerColor:4,size:.3,sizeRange:.2,spreading:1,scale:.4}},py={name:"Bubbles",params:{...D,speed:.4,frame:0,colors:["#D0D2D5"],colorBack:"#989CA4",stepsPerColor:2,size:.9,sizeRange:.7,spreading:1,scale:1.64}},dy={name:"Hallucinatory",params:{...D,speed:5,frame:0,colors:["#000000"],colorBack:"#ffe500",stepsPerColor:2,size:.65,sizeRange:0,spreading:.3,scale:.5}},Mf=[it,py,my,dy],Ef=(0,Yh.memo)(function({speed:t=it.params.speed,frame:a=it.params.frame,colorBack:o=it.params.colorBack,colors:i=it.params.colors,size:l=it.params.size,sizeRange:r=it.params.sizeRange,spreading:n=it.params.spreading,stepsPerColor:s=it.params.stepsPerColor,fit:c=it.params.fit,scale:g=it.params.scale,rotation:p=it.params.rotation,originX:m=it.params.originX,originY:h=it.params.originY,offsetX:x=it.params.offsetX,offsetY:y=it.params.offsetY,worldWidth:v=it.params.worldWidth,worldHeight:u=it.params.worldHeight,...f}){let d={u_colorBack:E(o),u_colors:i.map(E),u_colorsCount:i.length,u_size:l,u_sizeRange:r,u_spreading:n,u_stepsPerColor:s,u_noiseTexture:Ye(),u_fit:z[c],u_scale:g,u_rotation:p,u_offsetX:x,u_offsetY:y,u_originX:m,u_originY:h,u_worldWidth:v,u_worldHeight:u};return(0,kh.jsx)(O,{...f,speed:t,frame:a,fragmentShader:Dc,uniforms:d})},Y);var Gh=R(j(),1);var Nh=R(Z(),1),Xe={name:"Default",params:{...D,colorBack:"#000000",colorFill:"#ffffff",colorStroke:"#ffaa00",size:2,gapX:32,gapY:32,strokeWidth:0,sizeRange:0,opacityRange:0,shape:"circle"}},gy={name:"Triangles",params:{...D,colorBack:"#ffffff",colorFill:"#ffffff",colorStroke:"#808080",size:5,gapX:32,gapY:32,strokeWidth:1,sizeRange:0,opacityRange:0,shape:"triangle"}},hy={name:"Tree line",params:{...D,colorBack:"#f4fce7",colorFill:"#052e19",colorStroke:"#000000",size:8,gapX:20,gapY:90,strokeWidth:0,sizeRange:1,opacityRange:.6,shape:"circle"}},vy={name:"Wallpaper",params:{...D,colorBack:"#204030",colorFill:"#000000",colorStroke:"#bd955b",size:9,gapX:32,gapY:32,strokeWidth:1,sizeRange:0,opacityRange:0,shape:"diamond"}},Uf=[Xe,gy,hy,vy],wf=(0,Gh.memo)(function({colorBack:t=Xe.params.colorBack,colorFill:a=Xe.params.colorFill,colorStroke:o=Xe.params.colorStroke,size:i=Xe.params.size,gapX:l=Xe.params.gapX,gapY:r=Xe.params.gapY,strokeWidth:n=Xe.params.strokeWidth,sizeRange:s=Xe.params.sizeRange,opacityRange:c=Xe.params.opacityRange,shape:g=Xe.params.shape,fit:p=Xe.params.fit,scale:m=Xe.params.scale,rotation:h=Xe.params.rotation,originX:x=Xe.params.originX,originY:y=Xe.params.originY,offsetX:v=Xe.params.offsetX,offsetY:u=Xe.params.offsetY,worldWidth:f=Xe.params.worldWidth,worldHeight:d=Xe.params.worldHeight,maxPixelCount:_=6016*3384,...C}){let B={u_colorBack:E(t),u_colorFill:E(a),u_colorStroke:E(o),u_dotSize:i,u_gapX:l,u_gapY:r,u_strokeWidth:n,u_sizeRange:s,u_opacityRange:c,u_shape:Fl[g],u_fit:z[p],u_scale:m,u_rotation:h,u_offsetX:v,u_offsetY:u,u_originX:x,u_originY:y,u_worldWidth:f,u_worldHeight:d};return(0,Nh.jsx)(O,{...C,maxPixelCount:_,fragmentShader:Tc,uniforms:B})},Y);var Fh=R(j(),1);var Qh=R(Z(),1),Bt={name:"Default",params:{...D,scale:.6,speed:.5,frame:0,colors:["#4449CF","#FFD1E0","#F94446","#FFD36B","#FFFFFF"],stepsPerColor:2,softness:0}},_y={name:"Bubblegum",params:{...D,speed:2,frame:0,colors:["#ffffff","#ff9e9e","#5f57ff","#00f7ff"],stepsPerColor:1,softness:1,scale:1.6}},yy={name:"Spots",params:{...D,speed:.6,frame:0,colors:["#ff7b00","#f9ffeb","#320d82"],stepsPerColor:1,softness:0,scale:1}},xy={name:"First contact",params:{...D,speed:2,frame:0,colors:["#e8cce6","#120d22","#442c44","#e6baba","#fff5f5"],stepsPerColor:2,softness:0,scale:.2}},Rf=[Bt,yy,xy,_y],zf=(0,Fh.memo)(function({speed:t=Bt.params.speed,frame:a=Bt.params.frame,colors:o=Bt.params.colors,stepsPerColor:i=Bt.params.stepsPerColor,softness:l=Bt.params.softness,fit:r=Bt.params.fit,scale:n=Bt.params.scale,rotation:s=Bt.params.rotation,originX:c=Bt.params.originX,originY:g=Bt.params.originY,offsetX:p=Bt.params.offsetX,offsetY:m=Bt.params.offsetY,worldWidth:h=Bt.params.worldWidth,worldHeight:x=Bt.params.worldHeight,...y}){let v={u_colors:o.map(E),u_colorsCount:o.length,u_stepsPerColor:i,u_softness:l,u_fit:z[r],u_scale:n,u_rotation:s,u_offsetX:p,u_offsetY:m,u_originX:c,u_originY:g,u_worldWidth:h,u_worldHeight:x};return(0,Qh.jsx)(O,{...y,speed:t,frame:a,fragmentShader:Yc,uniforms:v})},Y);var qh=R(j(),1);var Hh=R(Z(),1),yt={name:"Default",params:{...M,scale:1,speed:1,frame:0,colorBack:"#000000",colors:["#6e33cc","#ff5500","#ffc105","#ffc800","#f585ff"],count:10,size:.83}},Sy={name:"Ink Drops",params:{...M,scale:1,speed:2,frame:0,colorBack:"#ffffff00",colors:["#000000"],count:18,size:.1}},by={name:"Background",params:{...M,speed:.5,frame:0,colors:["#ae00ff","#00ff95","#ffc105"],colorBack:"#2a273f",count:13,size:.81,scale:4,rotation:0,offsetX:-.3}},Cy={name:"Solar",params:{...M,speed:1,frame:0,colors:["#ffc800","#ff5500","#ffc105"],colorBack:"#102f84",count:7,size:.75,scale:1}},Of=[yt,Sy,Cy,by],Df=(0,qh.memo)(function({speed:t=yt.params.speed,frame:a=yt.params.frame,colorBack:o=yt.params.colorBack,colors:i=yt.params.colors,size:l=yt.params.size,count:r=yt.params.count,fit:n=yt.params.fit,rotation:s=yt.params.rotation,scale:c=yt.params.scale,originX:g=yt.params.originX,originY:p=yt.params.originY,offsetX:m=yt.params.offsetX,offsetY:h=yt.params.offsetY,worldWidth:x=yt.params.worldWidth,worldHeight:y=yt.params.worldHeight,...v}){let u={u_colorBack:E(o),u_colors:i.map(E),u_colorsCount:i.length,u_size:l,u_count:r,u_noiseTexture:Ye(),u_fit:z[n],u_rotation:s,u_scale:c,u_offsetX:m,u_offsetY:h,u_originX:g,u_originY:p,u_worldWidth:x,u_worldHeight:y};return(0,Hh.jsx)(O,{...v,speed:t,frame:a,fragmentShader:kc,uniforms:u})},Y);var Xh=R(j(),1);var Lh=R(Z(),1),lt={name:"Default",params:{...D,scale:.6,colorFront:"#ffbb00",colorBack:"#000000",shape:0,frequency:.5,amplitude:.5,spacing:1.2,proportion:.1,softness:0}},Ay={name:"Groovy",params:{...D,scale:5,rotation:90,colorFront:"#fcfcee",colorBack:"#ff896b",shape:3,frequency:.2,amplitude:.25,spacing:1.17,proportion:.57,softness:0}},By={name:"Tangled up",params:{...D,scale:.5,rotation:0,colorFront:"#133a41",colorBack:"#c2d8b6",shape:2.07,frequency:.44,amplitude:.57,spacing:1.05,proportion:.75,softness:0}},My={name:"Ride the wave",params:{...D,scale:1.7,rotation:0,colorFront:"#fdffe6",colorBack:"#1f1f1f",shape:2.25,frequency:.2,amplitude:1,spacing:1.25,proportion:1,softness:0}},Tf=[lt,Ay,By,My],Vf=(0,Xh.memo)(function({colorFront:t=lt.params.colorFront,colorBack:a=lt.params.colorBack,shape:o=lt.params.shape,frequency:i=lt.params.frequency,amplitude:l=lt.params.amplitude,spacing:r=lt.params.spacing,proportion:n=lt.params.proportion,softness:s=lt.params.softness,fit:c=lt.params.fit,scale:g=lt.params.scale,rotation:p=lt.params.rotation,offsetX:m=lt.params.offsetX,offsetY:h=lt.params.offsetY,originX:x=lt.params.originX,originY:y=lt.params.originY,worldWidth:v=lt.params.worldWidth,worldHeight:u=lt.params.worldHeight,maxPixelCount:f=6016*3384,...d}){let _={u_colorFront:E(t),u_colorBack:E(a),u_shape:o,u_frequency:i,u_amplitude:l,u_spacing:r,u_proportion:n,u_softness:s,u_fit:z[c],u_scale:g,u_rotation:p,u_offsetX:m,u_offsetY:h,u_originX:x,u_originY:y,u_worldWidth:v,u_worldHeight:u};return(0,Lh.jsx)(O,{...d,fragmentShader:Qc,uniforms:_})},Y);var jh=R(j(),1);var Kh=R(Z(),1),Re={name:"Default",params:{...D,speed:.5,frame:0,colorBack:"#632ad5",colorFront:"#fccff7",proportion:.35,softness:.1,octaveCount:1,persistence:1,lacunarity:1.5}},Ey={name:"Nintendo Water",params:{...D,scale:1/.2,speed:.4,frame:0,colorBack:"#2d69d4",colorFront:"#d1eefc",proportion:.42,softness:0,octaveCount:2,persistence:.55,lacunarity:1.8}},Uy={name:"Moss",params:{...D,scale:1/.15,speed:.02,frame:0,colorBack:"#05ff4a",colorFront:"#262626",proportion:.65,softness:.35,octaveCount:6,persistence:1,lacunarity:2.55}},wy={name:"Worms",params:{...D,scale:.9,speed:0,frame:0,colorBack:"#ffffff00",colorFront:"#595959",proportion:.5,softness:0,octaveCount:1,persistence:1,lacunarity:1.5}},Yf=[Re,Ey,Uy,wy],kf=(0,jh.memo)(function({speed:t=Re.params.speed,frame:a=Re.params.frame,colorFront:o=Re.params.colorFront,colorBack:i=Re.params.colorBack,proportion:l=Re.params.proportion,softness:r=Re.params.softness,octaveCount:n=Re.params.octaveCount,persistence:s=Re.params.persistence,lacunarity:c,fit:g=Re.params.fit,worldWidth:p=Re.params.worldWidth,worldHeight:m=Re.params.worldHeight,scale:h=Re.params.scale,rotation:x=Re.params.rotation,originX:y=Re.params.originX,originY:v=Re.params.originY,offsetX:u=Re.params.offsetX,offsetY:f=Re.params.offsetY,...d}){let _={u_colorBack:E(i),u_colorFront:E(o),u_proportion:l,u_softness:r??Re.params.softness,u_octaveCount:n??Re.params.octaveCount,u_persistence:s??Re.params.persistence,u_lacunarity:c??Re.params.lacunarity,u_fit:z[g],u_scale:h,u_rotation:x,u_offsetX:u,u_offsetY:f,u_originX:y,u_originY:v,u_worldWidth:p,u_worldHeight:m};return(0,Kh.jsx)(O,{...d,speed:t,frame:a,fragmentShader:Gc,uniforms:_})},Y);var Ih=R(j(),1);var Zh=R(Z(),1),Je={name:"Default",params:{...D,speed:.5,frame:0,colors:["#ff8247","#ffe53d"],stepsPerColor:3,colorGlow:"#ffffff",colorGap:"#2e0000",distortion:.4,gap:.04,glow:0,scale:.5}},Ry={name:"Cells",params:{...D,scale:.5,speed:.5,frame:0,colors:["#ffffff"],stepsPerColor:1,colorGlow:"#ffffff",colorGap:"#000000",distortion:.5,gap:.03,glow:.8}},zy={name:"Bubbles",params:{...D,scale:.75,speed:.5,frame:0,colors:["#83c9fb"],stepsPerColor:1,colorGlow:"#ffffff",colorGap:"#ffffff",distortion:.4,gap:0,glow:1}},Oy={name:"Lights",params:{...D,scale:3.3,speed:.5,frame:0,colors:["#fffffffc","#bbff00","#00ffff"],colorGlow:"#ff00d0",colorGap:"#ff00d0",stepsPerColor:2,distortion:.38,gap:0,glow:1}},Gf=[Je,Oy,Ry,zy],Nf=(0,Ih.memo)(function({speed:t=Je.params.speed,frame:a=Je.params.frame,colors:o=Je.params.colors,stepsPerColor:i=Je.params.stepsPerColor,colorGlow:l=Je.params.colorGlow,colorGap:r=Je.params.colorGap,distortion:n=Je.params.distortion,gap:s=Je.params.gap,glow:c=Je.params.glow,fit:g=Je.params.fit,scale:p=Je.params.scale,rotation:m=Je.params.rotation,originX:h=Je.params.originX,originY:x=Je.params.originY,offsetX:y=Je.params.offsetX,offsetY:v=Je.params.offsetY,worldWidth:u=Je.params.worldWidth,worldHeight:f=Je.params.worldHeight,...d}){let _={u_colors:o.map(E),u_colorsCount:o.length,u_stepsPerColor:i,u_colorGlow:E(l),u_colorGap:E(r),u_distortion:n,u_gap:s,u_glow:c,u_noiseTexture:Ye(),u_fit:z[g],u_scale:p,u_rotation:m,u_offsetX:y,u_offsetY:v,u_originX:h,u_originY:x,u_worldWidth:u,u_worldHeight:f};return(0,Zh.jsx)(O,{...d,speed:t,frame:a,fragmentShader:Fc,uniforms:_})},Y);var Wh=R(j(),1);var Jh=R(Z(),1),Le={name:"Default",params:{...D,rotation:0,speed:1,frame:0,colors:["#121212","#9470ff","#121212","#8838ff"],proportion:.45,softness:1,distortion:.25,swirl:.8,swirlIterations:10,shapeScale:.1,shape:"checks"}},Dy={name:"Cauldron Pot",params:{...D,scale:.9,rotation:160,speed:10,frame:0,colors:["#a7e58b","#324472","#0a180d"],proportion:.64,softness:1.5,distortion:.2,swirl:.86,swirlIterations:7,shapeScale:.6,shape:"edge"}},Ty={name:"Live Ink",params:{...D,scale:1.2,rotation:44,offsetY:-.3,speed:2.5,frame:0,colors:["#111314","#9faeab","#f3fee7","#f3fee7"],proportion:.05,softness:0,distortion:.25,swirl:.8,swirlIterations:10,shapeScale:.28,shape:"checks"}},Vy={name:"Kelp",params:{...D,scale:.8,rotation:50,speed:20,frame:0,colors:["#dbff8f","#404f3e","#091316"],proportion:.67,softness:0,distortion:0,swirl:.2,swirlIterations:3,shapeScale:1,shape:"stripes"}},Yy={name:"Nectar",params:{...D,scale:2,offsetY:.6,rotation:0,speed:4.2,frame:0,colors:["#151310","#d3a86b","#f0edea"],proportion:.24,softness:1,distortion:.21,swirl:.57,swirlIterations:10,shapeScale:.75,shape:"edge"}},ky={name:"Passion",params:{...D,scale:2.5,rotation:1.35,speed:3,frame:0,colors:["#3b1515","#954751","#ffc085"],proportion:.5,softness:1,distortion:.09,swirl:.9,swirlIterations:6,shapeScale:.25,shape:"checks"}},Ff=[Le,Dy,Ty,Vy,Yy,ky],Qf=(0,Wh.memo)(function({speed:t=Le.params.speed,frame:a=Le.params.frame,colors:o=Le.params.colors,proportion:i=Le.params.proportion,softness:l=Le.params.softness,distortion:r=Le.params.distortion,swirl:n=Le.params.swirl,swirlIterations:s=Le.params.swirlIterations,shapeScale:c=Le.params.shapeScale,shape:g=Le.params.shape,fit:p=Le.params.fit,scale:m=Le.params.scale,rotation:h=Le.params.rotation,originX:x=Le.params.originX,originY:y=Le.params.originY,offsetX:v=Le.params.offsetX,offsetY:u=Le.params.offsetY,worldWidth:f=Le.params.worldWidth,worldHeight:d=Le.params.worldHeight,..._}){let C={u_colors:o.map(E),u_colorsCount:o.length,u_proportion:i,u_softness:l,u_distortion:r,u_swirl:n,u_swirlIterations:s,u_shapeScale:c,u_shape:Ql[g],u_noiseTexture:Ye(),u_scale:m,u_rotation:h,u_fit:z[p],u_offsetX:v,u_offsetY:u,u_originX:x,u_originY:y,u_worldWidth:f,u_worldHeight:d};return(0,Jh.jsx)(O,{..._,speed:t,frame:a,fragmentShader:Hc,uniforms:C})},Y);var Ph=R(j(),1);var $h=R(Z(),1),ke={name:"Default",params:{...M,offsetX:0,offsetY:-.55,colorBack:"#000000",colorBloom:"#0000ff",colors:["#a600ff6e","#6200fff0","#ffffff","#33fff5"],density:.3,spotty:.3,midIntensity:.4,midSize:.2,intensity:.8,bloom:.4,speed:.75,frame:0}},Gy={name:"Warp",params:{...M,colorBack:"#000000",colorBloom:"#222288",colors:["#ff47d4","#ff8c00","#ffffff"],density:.45,spotty:.15,midIntensity:.4,midSize:.33,intensity:.79,bloom:.4,speed:2,frame:0}},Ny={name:"Linear",params:{...M,offsetX:.2,offsetY:-.8,colorBack:"#000000",colorBloom:"#eeeeee",colors:["#ffffff1f","#ffffff3d","#ffffff29"],density:.41,spotty:.25,midSize:.1,midIntensity:.75,intensity:.79,bloom:1,speed:.5,frame:0}},Fy={name:"Ether",params:{...M,offsetX:-.6,colorBack:"#090f1d",colorBloom:"#ffffff",colors:["#148effa6","#c4dffebe","#232a47"],density:.03,spotty:.77,midSize:.1,midIntensity:.6,intensity:.6,bloom:.6,speed:1,frame:0}},qf=[ke,Gy,Ny,Fy],Hf=(0,Ph.memo)(function({speed:t=ke.params.speed,frame:a=ke.params.frame,colorBloom:o=ke.params.colorBloom,colorBack:i=ke.params.colorBack,colors:l=ke.params.colors,density:r=ke.params.density,spotty:n=ke.params.spotty,midIntensity:s=ke.params.midIntensity,midSize:c=ke.params.midSize,intensity:g=ke.params.intensity,bloom:p=ke.params.bloom,fit:m=ke.params.fit,scale:h=ke.params.scale,rotation:x=ke.params.rotation,originX:y=ke.params.originX,originY:v=ke.params.originY,offsetX:u=ke.params.offsetX,offsetY:f=ke.params.offsetY,worldWidth:d=ke.params.worldWidth,worldHeight:_=ke.params.worldHeight,...C}){let B={u_colorBloom:E(o),u_colorBack:E(i),u_colors:l.map(E),u_colorsCount:l.length,u_density:r,u_spotty:n,u_midIntensity:s,u_midSize:c,u_intensity:g,u_bloom:p,u_noiseTexture:Ye(),u_fit:z[m],u_scale:h,u_rotation:x,u_offsetX:u,u_offsetY:f,u_originX:y,u_originY:v,u_worldWidth:d,u_worldHeight:_};return(0,$h.jsx)(O,{...C,speed:t,frame:a,fragmentShader:Lc,uniforms:B})},Y);var ev=R(j(),1);var tv=R(Z(),1),ze={name:"Default",params:{...D,scale:1,colorBack:"#001429",colorFront:"#79D1FF",density:1,distortion:0,strokeWidth:.5,strokeTaper:0,strokeCap:0,noise:0,noiseFrequency:0,softness:0,speed:1,frame:0}},Qy={name:"Droplet",params:{...D,colorBack:"#effafe",colorFront:"#bf40a0",density:.9,distortion:0,strokeWidth:.75,strokeTaper:.18,strokeCap:1,noise:.74,noiseFrequency:.33,softness:.02,speed:1,frame:0}},qy={name:"Jungle",params:{...D,scale:1.3,density:.5,colorBack:"#a0ef2a",colorFront:"#288b18",distortion:0,strokeWidth:.5,strokeTaper:0,strokeCap:0,noise:1,noiseFrequency:.25,softness:0,speed:.75,frame:0}},Hy={name:"Swirl",params:{...D,scale:.45,colorBack:"#b3e6d9",colorFront:"#1a2b4d",density:.2,distortion:0,strokeWidth:.5,strokeTaper:0,strokeCap:0,noise:0,noiseFrequency:.3,softness:.5,speed:1,frame:0}},Xf=[ze,qy,Qy,Hy],Lf=(0,ev.memo)(function({speed:t=ze.params.speed,frame:a=ze.params.frame,colorBack:o=ze.params.colorBack,colorFront:i=ze.params.colorFront,density:l=ze.params.density,distortion:r=ze.params.distortion,strokeWidth:n=ze.params.strokeWidth,strokeTaper:s=ze.params.strokeTaper,strokeCap:c=ze.params.strokeCap,noiseFrequency:g=ze.params.noiseFrequency,noise:p=ze.params.noise,softness:m=ze.params.softness,fit:h=ze.params.fit,rotation:x=ze.params.rotation,scale:y=ze.params.scale,originX:v=ze.params.originX,originY:u=ze.params.originY,offsetX:f=ze.params.offsetX,offsetY:d=ze.params.offsetY,worldWidth:_=ze.params.worldWidth,worldHeight:C=ze.params.worldHeight,...B}){let S={u_colorBack:E(o),u_colorFront:E(i),u_density:l,u_distortion:r,u_strokeWidth:n,u_strokeTaper:s,u_strokeCap:c,u_noiseFrequency:g,u_noise:p,u_softness:m,u_fit:z[h],u_scale:y,u_rotation:x,u_offsetX:f,u_offsetY:d,u_originX:v,u_originY:u,u_worldWidth:_,u_worldHeight:C};return(0,tv.jsx)(O,{...B,speed:t,frame:a,fragmentShader:jc,uniforms:S})},Y);var av=R(j(),1);var ov=R(Z(),1),Ge={name:"Default",params:{...M,speed:.32,frame:0,colorBack:"#330000",colors:["#ffd1d1","#ff8a8a","#660000"],bandCount:4,twist:.1,center:.2,proportion:.5,softness:0,noiseFrequency:.4,noise:.2}},Xy={name:"Opening",params:{...M,offsetX:-.4,offsetY:1,speed:.5,frame:0,colorBack:"#ff8b61",colors:["#fefff0","#ffd8bd","#ff8b61"],bandCount:2,twist:.3,center:.2,proportion:.5,softness:0,noiseFrequency:0,noise:0,scale:1}},Ly={name:"007",params:{...M,speed:1,frame:0,colorBack:"#E9E7DA",colors:["#000000"],bandCount:5,twist:.3,center:0,proportion:0,softness:0,noiseFrequency:.5,noise:0}},jy={name:"Candy",params:{...M,speed:1,frame:0,colorBack:"#ffcd66",colors:["#6bbceb","#d7b3ff","#ff9fff"],bandCount:2,twist:.15,center:.2,proportion:.5,softness:1,noiseFrequency:.5,noise:0}},jf=[Ge,Ly,Xy,jy],Kf=(0,av.memo)(function({speed:t=Ge.params.speed,frame:a=Ge.params.frame,colorBack:o=Ge.params.colorBack,colors:i=Ge.params.colors,bandCount:l=Ge.params.bandCount,twist:r=Ge.params.twist,center:n=Ge.params.center,proportion:s=Ge.params.proportion,softness:c=Ge.params.softness,noiseFrequency:g=Ge.params.noiseFrequency,noise:p=Ge.params.noise,fit:m=Ge.params.fit,rotation:h=Ge.params.rotation,scale:x=Ge.params.scale,originX:y=Ge.params.originX,originY:v=Ge.params.originY,offsetX:u=Ge.params.offsetX,offsetY:f=Ge.params.offsetY,worldWidth:d=Ge.params.worldWidth,worldHeight:_=Ge.params.worldHeight,...C}){let B={u_colorBack:E(o),u_colors:i.map(E),u_colorsCount:i.length,u_bandCount:l,u_twist:r,u_center:n,u_proportion:s,u_softness:c,u_noiseFrequency:g,u_noise:p,u_fit:z[m],u_scale:x,u_rotation:h,u_offsetX:u,u_offsetY:f,u_originX:y,u_originY:v,u_worldWidth:d,u_worldHeight:_};return(0,ov.jsx)(O,{...C,speed:t,frame:a,fragmentShader:Ic,uniforms:B})},Y);var iv=R(j(),1);var lv=R(Z(),1),ht={name:"Default",params:{...D,speed:1,frame:0,scale:.6,colorBack:"#000000",colorFront:"#00b2ff",shape:"sphere",type:"4x4",size:2}},Ky={name:"Sine Wave",params:{...D,speed:1,frame:0,colorBack:"#730d54",colorFront:"#00becc",shape:"wave",type:"4x4",size:11,scale:1.2}},Iy={name:"Bugs",params:{...D,speed:1,frame:0,colorBack:"#000000",colorFront:"#008000",shape:"dots",type:"random",size:9}},Zy={name:"Ripple",params:{...M,speed:1,frame:0,colorBack:"#603520",colorFront:"#c67953",shape:"ripple",type:"2x2",size:3}},Wy={name:"Swirl",params:{...M,speed:1,frame:0,colorBack:"#00000000",colorFront:"#47a8e1",shape:"swirl",type:"8x8",size:2}},Jy={name:"Warp",params:{...M,speed:1,frame:0,colorBack:"#301c2a",colorFront:"#56ae6c",shape:"warp",type:"4x4",size:2.5}},If=[ht,Jy,Ky,Zy,Iy,Wy],Zf=(0,iv.memo)(function({speed:t=ht.params.speed,frame:a=ht.params.frame,colorBack:o=ht.params.colorBack,colorFront:i=ht.params.colorFront,shape:l=ht.params.shape,type:r=ht.params.type,pxSize:n,size:s=n===void 0?ht.params.size:n,fit:c=ht.params.fit,scale:g=ht.params.scale,rotation:p=ht.params.rotation,originX:m=ht.params.originX,originY:h=ht.params.originY,offsetX:x=ht.params.offsetX,offsetY:y=ht.params.offsetY,worldWidth:v=ht.params.worldWidth,worldHeight:u=ht.params.worldHeight,...f}){let d={u_colorBack:E(o),u_colorFront:E(i),u_shape:ql[l],u_type:mo[r],u_pxSize:s,u_fit:z[c],u_scale:g,u_rotation:p,u_offsetX:x,u_offsetY:y,u_originX:m,u_originY:h,u_worldWidth:v,u_worldHeight:u};return(0,lv.jsx)(O,{...f,speed:t,frame:a,fragmentShader:Zc,uniforms:d})});var rv=R(j(),1);var nv=R(Z(),1),rt={name:"Default",params:{...M,speed:1,frame:0,colorBack:"#000000",colors:["#7300ff","#eba8ff","#00bfff","#2a00ff"],softness:.5,intensity:.5,noise:.25,shape:"corners"}},Py={name:"Wave",params:{...D,speed:1,frame:0,colorBack:"#000a0f",colors:["#c4730b","#bdad5f","#d8ccc7"],softness:.7,intensity:.15,noise:.5,shape:"wave"}},$y={name:"Dots",params:{...D,scale:.6,speed:1,frame:0,colorBack:"#0a0000",colors:["#6f0000","#0080ff","#f2ebc9","#33cc33"],softness:1,intensity:1,noise:.7,shape:"dots"}},ex={name:"Truchet",params:{...D,speed:1,frame:0,colorBack:"#0a0000",colors:["#6f2200","#eabb7c","#39b523"],softness:0,intensity:.2,noise:1,shape:"truchet"}},tx={name:"Ripple",params:{...M,scale:.5,speed:1,frame:0,colorBack:"#140a00",colors:["#6f2d00","#88ddae","#2c0b1d"],softness:.5,intensity:.5,noise:.5,shape:"ripple"}},ax={name:"Blob",params:{...M,scale:1.3,speed:1,frame:0,colorBack:"#0f0e18",colors:["#3e6172","#a49b74","#568c50"],softness:0,intensity:.15,noise:.5,shape:"blob"}},Wf=[rt,Py,$y,ex,tx,ax],Jf=(0,rv.memo)(function({speed:t=rt.params.speed,frame:a=rt.params.frame,colorBack:o=rt.params.colorBack,colors:i=rt.params.colors,softness:l=rt.params.softness,intensity:r=rt.params.intensity,noise:n=rt.params.noise,shape:s=rt.params.shape,fit:c=rt.params.fit,scale:g=rt.params.scale,rotation:p=rt.params.rotation,originX:m=rt.params.originX,originY:h=rt.params.originY,offsetX:x=rt.params.offsetX,offsetY:y=rt.params.offsetY,worldWidth:v=rt.params.worldWidth,worldHeight:u=rt.params.worldHeight,...f}){let d={u_colorBack:E(o),u_colors:i.map(E),u_colorsCount:i.length,u_softness:l,u_intensity:r,u_noise:n,u_shape:Hl[s],u_noiseTexture:Ye(),u_fit:z[c],u_scale:g,u_rotation:p,u_offsetX:x,u_offsetY:y,u_originX:m,u_originY:h,u_worldWidth:v,u_worldHeight:u};return(0,nv.jsx)(O,{...f,speed:t,frame:a,fragmentShader:Jc,uniforms:d})});var sv=R(j(),1);var uv=R(Z(),1),le={name:"Default",params:{...M,speed:1,frame:0,scale:.6,colorBack:"#000000",colors:["#0dc1fd","#d915ef","#ff3f2ecc"],roundness:.25,thickness:.1,margin:0,marginLeft:0,marginRight:0,marginTop:0,marginBottom:0,aspectRatio:"auto",softness:.75,intensity:.2,bloom:.25,spots:5,spotSize:.5,pulse:.25,smoke:.3,smokeSize:.6}},ox={name:"Circle",params:{...M,aspectRatio:"square",scale:.6,speed:1,frame:0,colorBack:"#000000",colors:["#0dc1fd","#d915ef","#ff3f2ecc"],roundness:1,margin:0,marginLeft:0,marginRight:0,marginTop:0,marginBottom:0,thickness:0,softness:.75,intensity:.2,bloom:.45,spots:3,spotSize:.4,pulse:.5,smoke:1,smokeSize:0}},ix={name:"Northern lights",params:{...M,speed:.18,scale:1.1,frame:0,colors:["#4c4794","#774a7d","#12694a","#0aff78","#4733cc"],colorBack:"#0c182c",roundness:0,thickness:1,softness:1,margin:0,marginLeft:0,marginRight:0,marginTop:0,marginBottom:0,aspectRatio:"auto",intensity:.1,bloom:.2,spots:4,spotSize:.25,pulse:0,smoke:.32,smokeSize:.5}},lx={name:"Solid line",params:{...M,speed:1,frame:0,colors:["#81ADEC"],colorBack:"#00000000",roundness:0,thickness:.05,margin:0,marginLeft:0,marginRight:0,marginTop:0,marginBottom:0,aspectRatio:"auto",softness:0,intensity:0,bloom:.15,spots:4,spotSize:1,pulse:0,smoke:0,smokeSize:0}},Pf=[le,ox,ix,lx],$f=(0,sv.memo)(function({speed:t=le.params.speed,frame:a=le.params.frame,colors:o=le.params.colors,colorBack:i=le.params.colorBack,roundness:l=le.params.roundness,thickness:r=le.params.thickness,aspectRatio:n=le.params.aspectRatio,softness:s=le.params.softness,bloom:c=le.params.bloom,intensity:g=le.params.intensity,spots:p=le.params.spots,spotSize:m=le.params.spotSize,pulse:h=le.params.pulse,smoke:x=le.params.smoke,smokeSize:y=le.params.smokeSize,margin:v,marginLeft:u=v??le.params.marginLeft,marginRight:f=v??le.params.marginRight,marginTop:d=v??le.params.marginTop,marginBottom:_=v??le.params.marginBottom,fit:C=le.params.fit,rotation:B=le.params.rotation,scale:S=le.params.scale,originX:b=le.params.originX,originY:U=le.params.originY,offsetX:w=le.params.offsetX,offsetY:k=le.params.offsetY,worldWidth:q=le.params.worldWidth,worldHeight:pe=le.params.worldHeight,...ue}){let de={u_colorBack:E(i),u_colors:o.map(E),u_colorsCount:o.length,u_roundness:l,u_thickness:r,u_marginLeft:u,u_marginRight:f,u_marginTop:d,u_marginBottom:_,u_aspectRatio:Xl[n],u_softness:s,u_intensity:g,u_bloom:c,u_spots:p,u_spotSize:m,u_pulse:h,u_smoke:x,u_smokeSize:y,u_noiseTexture:Ye(),u_fit:z[C],u_rotation:B,u_scale:S,u_offsetX:w,u_offsetY:k,u_originX:b,u_originY:U,u_worldWidth:q,u_worldHeight:pe};return(0,uv.jsx)(O,{...ue,speed:t,frame:a,fragmentShader:Pc,uniforms:de})},Y);var cv=R(j(),1);var fv=R(Z(),1),Me={name:"Default",params:{...M,speed:.5,frame:0,colors:["#ff9d00","#fd4f30","#809bff","#6d2eff","#333aff","#f15cff","#ffd557"],colorBack:"#000000",angle1:0,angle2:0,length:1.1,edges:!1,blur:0,fadeIn:1,fadeOut:.3,gradient:0,density:3,scale:.8}},rx={name:"Glass",params:{...M,rotation:112,speed:1,frame:0,colors:["#00cfff","#ff2d55","#34c759","#af52de"],colorBack:"#ffffff00",angle1:.3,angle2:.3,length:1,edges:!0,blur:.25,fadeIn:.85,fadeOut:.3,gradient:0,density:1.6}},nx={name:"Gradient",params:{...M,speed:.5,frame:0,colors:["#f2ff00","#00000000","#00000000","#5a0283","#005eff"],colorBack:"#8ffff2",angle1:.4,angle2:.4,length:3,edges:!1,blur:.5,fadeIn:1,fadeOut:.39,gradient:.78,density:1.65,scale:1.72,rotation:270,offsetX:.18}},sx={name:"Opening",params:{...M,speed:2,frame:0,colors:["#00ffff"],colorBack:"#570044",angle1:-1,angle2:-1,length:.52,edges:!1,blur:0,fadeIn:0,fadeOut:1,gradient:0,density:2.21,scale:2.32,rotation:360,offsetX:-.3,offsetY:.6}},em=[Me,rx,nx,sx],tm=(0,cv.memo)(function({speed:t=Me.params.speed,frame:a=Me.params.frame,colors:o=Me.params.colors,colorBack:i=Me.params.colorBack,angle1:l=Me.params.angle1,angle2:r=Me.params.angle2,length:n=Me.params.length,edges:s=Me.params.edges,blur:c=Me.params.blur,fadeIn:g=Me.params.fadeIn,fadeOut:p=Me.params.fadeOut,density:m=Me.params.density,gradient:h=Me.params.gradient,fit:x=Me.params.fit,scale:y=Me.params.scale,rotation:v=Me.params.rotation,originX:u=Me.params.originX,originY:f=Me.params.originY,offsetX:d=Me.params.offsetX,offsetY:_=Me.params.offsetY,worldWidth:C=Me.params.worldWidth,worldHeight:B=Me.params.worldHeight,...S}){let b={u_colors:o.map(E),u_colorsCount:o.length,u_colorBack:E(i),u_angle1:l,u_angle2:r,u_length:n,u_edges:s,u_blur:c,u_fadeIn:g,u_fadeOut:p,u_density:m,u_gradient:h,u_fit:z[x],u_scale:y,u_rotation:v,u_offsetX:d,u_offsetY:_,u_originX:u,u_originY:f,u_worldWidth:C,u_worldHeight:B};return(0,fv.jsx)(O,{...S,speed:t,frame:a,fragmentShader:$c,uniforms:b})},Y);var mv=R(j(),1);var pv=R(Z(),1),Ne={name:"Default",params:{...M,rotation:270,speed:0,frame:0,colors:["#ffad0a","#6200ff","#e2a3ff","#ff99fd"],positions:2,waveX:1,waveXShift:.6,waveY:1,waveYShift:.21,mixing:.93,grainMixer:0,grainOverlay:0}},ux={name:"Sea",params:{...M,speed:0,frame:0,colors:["#013b65","#03738c","#a3d3ff","#f2faef"],positions:0,waveX:.53,waveXShift:0,waveY:.95,waveYShift:.64,mixing:.5,grainMixer:0,grainOverlay:0}},cx={name:"1960s",params:{...M,speed:0,frame:0,colors:["#000000","#082400","#b1aa91","#8e8c15"],positions:42,waveX:.45,waveXShift:0,waveY:1,waveYShift:0,mixing:0,grainMixer:.37,grainOverlay:.78}},fx={name:"Sunset",params:{...M,speed:0,frame:0,colors:["#264653","#9c2b2b","#f4a261","#ffffff"],positions:0,waveX:.6,waveXShift:.7,waveY:.7,waveYShift:.7,mixing:.5,grainMixer:0,grainOverlay:0}},am=[Ne,cx,fx,ux],om=(0,mv.memo)(function({speed:t=Ne.params.speed,frame:a=Ne.params.frame,colors:o=Ne.params.colors,positions:i=Ne.params.positions,waveX:l=Ne.params.waveX,waveXShift:r=Ne.params.waveXShift,waveY:n=Ne.params.waveY,waveYShift:s=Ne.params.waveYShift,mixing:c=Ne.params.mixing,grainMixer:g=Ne.params.grainMixer,grainOverlay:p=Ne.params.grainOverlay,fit:m=Ne.params.fit,rotation:h=Ne.params.rotation,scale:x=Ne.params.scale,originX:y=Ne.params.originX,originY:v=Ne.params.originY,offsetX:u=Ne.params.offsetX,offsetY:f=Ne.params.offsetY,worldWidth:d=Ne.params.worldWidth,worldHeight:_=Ne.params.worldHeight,...C}){let B={u_colors:o.map(E),u_colorsCount:o.length,u_positions:i,u_waveX:l,u_waveXShift:r,u_waveY:n,u_waveYShift:s,u_mixing:c,u_grainMixer:g,u_grainOverlay:p,u_fit:z[m],u_rotation:h,u_scale:x,u_offsetX:u,u_offsetY:f,u_originX:y,u_originY:v,u_worldWidth:d,u_worldHeight:_};return(0,pv.jsx)(O,{...C,speed:t,frame:a,fragmentShader:tf,uniforms:B})},Y);var dv=R(j(),1);var gv=R(Z(),1),Ce={name:"Default",params:{...M,scale:1,speed:0,frame:0,colorBack:"#000000",colors:["#00bbff","#00ffe1","#ffffff"],radius:.8,focalDistance:.99,focalAngle:0,falloff:.24,mixing:.5,distortion:0,distortionShift:0,distortionFreq:12,grainMixer:0,grainOverlay:0}},mx={name:"Cross Section",params:{...M,scale:1,speed:0,frame:0,colorBack:"#3d348b",colors:["#7678ed","#f7b801","#f18701","#37a066"],radius:1,focalDistance:0,focalAngle:0,falloff:0,mixing:0,distortion:1,distortionShift:0,distortionFreq:12,grainMixer:0,grainOverlay:0}},px={name:"Radial",params:{...M,scale:1,speed:0,frame:0,colorBack:"#264653",colors:["#9c2b2b","#f4a261","#ffffff"],radius:1,focalDistance:0,focalAngle:0,falloff:0,mixing:1,distortion:0,distortionShift:0,distortionFreq:12,grainMixer:0,grainOverlay:0}},dx={name:"Lo-Fi",params:{...M,speed:0,frame:0,colorBack:"#2e1f27",colors:["#d72638","#3f88c5","#f49d37"],radius:1,focalDistance:0,focalAngle:0,falloff:.9,mixing:.7,distortion:0,distortionShift:0,distortionFreq:12,grainMixer:1,grainOverlay:.5}},im=[Ce,dx,mx,px],lm=(0,dv.memo)(function({speed:t=Ce.params.speed,frame:a=Ce.params.frame,colorBack:o=Ce.params.colorBack,colors:i=Ce.params.colors,radius:l=Ce.params.radius,focalDistance:r=Ce.params.focalDistance,focalAngle:n=Ce.params.focalAngle,falloff:s=Ce.params.falloff,grainMixer:c=Ce.params.grainMixer,mixing:g=Ce.params.mixing,distortion:p=Ce.params.distortion,distortionShift:m=Ce.params.distortionShift,distortionFreq:h=Ce.params.distortionFreq,grainOverlay:x=Ce.params.grainOverlay,fit:y=Ce.params.fit,rotation:v=Ce.params.rotation,scale:u=Ce.params.scale,originX:f=Ce.params.originX,originY:d=Ce.params.originY,offsetX:_=Ce.params.offsetX,offsetY:C=Ce.params.offsetY,worldWidth:B=Ce.params.worldWidth,worldHeight:S=Ce.params.worldHeight,...b}){let U={u_colorBack:E(o),u_colors:i.map(E),u_colorsCount:i.length,u_radius:l,u_focalDistance:r,u_focalAngle:n,u_falloff:s,u_mixing:g,u_distortion:p,u_distortionShift:m,u_distortionFreq:h,u_grainMixer:c,u_grainOverlay:x,u_fit:z[y],u_rotation:v,u_scale:u,u_offsetX:_,u_offsetY:C,u_originX:f,u_originY:d,u_worldWidth:B,u_worldHeight:S};return(0,gv.jsx)(O,{...b,speed:t,frame:a,fragmentShader:of,uniforms:U})},Y);var hv=R(j(),1);var vv=R(Z(),1),ye={name:"Default",params:{...M,fit:"cover",scale:.6,speed:0,frame:0,colorFront:"#9fadbc",colorBack:"#ffffff",contrast:.3,roughness:.4,fiber:.3,fiberSize:.2,crumples:.3,crumpleSize:.35,folds:.65,foldCount:5,fade:0,drops:.2,seed:5.8}},gx={name:"Abstract",params:{...M,fit:"cover",speed:0,frame:0,scale:.6,colorFront:"#00eeff",colorBack:"#ff0a81",contrast:.85,roughness:0,fiber:.1,fiberSize:.2,crumples:0,crumpleSize:.3,folds:1,foldCount:3,fade:0,drops:.2,seed:2.2}},hx={name:"Cardboard",params:{...M,fit:"cover",speed:0,frame:0,scale:.6,colorFront:"#c7b89e",colorBack:"#999180",contrast:.4,roughness:0,fiber:.35,fiberSize:.14,crumples:.7,crumpleSize:.1,folds:0,foldCount:1,fade:0,drops:.1,seed:1.6}},vx={name:"Details",params:{...M,speed:0,frame:0,fit:"cover",scale:3,colorFront:"#00000000",colorBack:"#00000000",contrast:0,roughness:1,fiber:.27,fiberSize:.22,crumples:1,crumpleSize:.5,folds:1,foldCount:15,fade:0,drops:0,seed:6}},rm=[ye,hx,gx,vx],nm=(0,hv.memo)(function({speed:t=ye.params.speed,frame:a=ye.params.frame,colorFront:o=ye.params.colorFront,colorBack:i=ye.params.colorBack,image:l="",contrast:r=ye.params.contrast,roughness:n=ye.params.roughness,fiber:s=ye.params.fiber,crumples:c=ye.params.crumples,folds:g=ye.params.folds,drops:p=ye.params.drops,seed:m=ye.params.seed,fiberScale:h,fiberSize:x=h===void 0?ye.params.fiberSize:.2/h,crumplesScale:y,crumpleSize:v=y===void 0?ye.params.crumpleSize:.2/y,blur:u,fade:f=u===void 0?ye.params.fade:u,foldsNumber:d,foldCount:_=d===void 0?ye.params.foldCount:d,fit:C=ye.params.fit,scale:B=ye.params.scale,rotation:S=ye.params.rotation,originX:b=ye.params.originX,originY:U=ye.params.originY,offsetX:w=ye.params.offsetX,offsetY:k=ye.params.offsetY,worldWidth:q=ye.params.worldWidth,worldHeight:pe=ye.params.worldHeight,...ue}){let de=typeof window<"u"&&{u_noiseTexture:Ye()},De={u_image:l,u_colorFront:E(o),u_colorBack:E(i),u_contrast:r,u_roughness:n,u_fiber:s,u_fiberSize:x,u_crumples:c,u_crumpleSize:v,u_foldCount:_,u_folds:g,u_fade:f,u_drops:p,u_seed:m,...de,u_fit:z[C],u_scale:B,u_rotation:S,u_offsetX:w,u_offsetY:k,u_originX:b,u_originY:U,u_worldWidth:q,u_worldHeight:pe};return(0,vv.jsx)(O,{...ue,speed:t,frame:a,fragmentShader:lf,mipmaps:["u_image"],uniforms:De})},Y);var _v=R(j(),1);var yv=R(Z(),1),$={name:"Default",params:{...M,fit:"cover",speed:0,frame:0,colorBack:"#00000000",colorShadow:"#000000",colorHighlight:"#ffffff",shadows:.25,size:.5,angle:0,distortionShape:"prism",highlights:.1,shape:"lines",distortion:.5,shift:0,blur:0,edges:.25,stretch:0,margin:0,marginLeft:0,marginRight:0,marginTop:0,marginBottom:0,grainMixer:0,grainOverlay:0}},_x={name:"Waves",params:{...M,fit:"cover",scale:1.2,speed:0,frame:0,colorBack:"#00000000",colorShadow:"#000000",colorHighlight:"#ffffff",shadows:0,size:.9,angle:0,distortionShape:"contour",highlights:0,shape:"wave",distortion:.5,shift:0,blur:.1,edges:.5,stretch:1,margin:0,marginLeft:0,marginRight:0,marginTop:0,marginBottom:0,grainMixer:0,grainOverlay:.05}},yx={name:"Abstract",params:{...M,fit:"cover",scale:4,speed:0,frame:0,colorBack:"#00000000",colorShadow:"#000000",colorHighlight:"#ffffff",shadows:0,size:.7,angle:30,distortionShape:"flat",highlights:0,shape:"linesIrregular",distortion:1,shift:0,blur:1,edges:.5,stretch:1,margin:0,marginLeft:0,marginRight:0,marginTop:0,marginBottom:0,grainMixer:.1,grainOverlay:.1}},xx={name:"Folds",params:{...M,fit:"cover",speed:0,frame:0,colorBack:"#00000000",colorShadow:"#000000",colorHighlight:"#ffffff",shadows:.4,size:.4,angle:0,distortionShape:"cascade",highlights:0,shape:"lines",distortion:.75,shift:0,blur:.25,edges:.5,stretch:0,margin:.1,marginLeft:.1,marginRight:.1,marginTop:.1,marginBottom:.1,grainMixer:0,grainOverlay:0}},sm=[$,yx,_x,xx],um=(0,_v.memo)(function({speed:t=$.params.speed,frame:a=$.params.frame,colorBack:o=$.params.colorBack,colorShadow:i=$.params.colorShadow,colorHighlight:l=$.params.colorHighlight,image:r="",shadows:n=$.params.shadows,angle:s=$.params.angle,distortion:c=$.params.distortion,distortionShape:g=$.params.distortionShape,highlights:p=$.params.highlights,shape:m=$.params.shape,shift:h=$.params.shift,blur:x=$.params.blur,edges:y=$.params.edges,margin:v,marginLeft:u=v??$.params.marginLeft,marginRight:f=v??$.params.marginRight,marginTop:d=v??$.params.marginTop,marginBottom:_=v??$.params.marginBottom,grainMixer:C=$.params.grainMixer,grainOverlay:B=$.params.grainOverlay,stretch:S=$.params.stretch,count:b,size:U=b===void 0?$.params.size:Math.pow(1/(b*1.6),1/6)/.7-.5,fit:w=$.params.fit,scale:k=$.params.scale,rotation:q=$.params.rotation,originX:pe=$.params.originX,originY:ue=$.params.originY,offsetX:de=$.params.offsetX,offsetY:De=$.params.offsetY,worldWidth:Et=$.params.worldWidth,worldHeight:ra=$.params.worldHeight,...nt}){let st={u_image:r,u_colorBack:E(o),u_colorShadow:E(i),u_colorHighlight:E(l),u_shadows:n,u_size:U,u_angle:s,u_distortion:c,u_shift:h,u_blur:x,u_edges:y,u_stretch:S,u_distortionShape:jl[g],u_highlights:p,u_shape:Ll[m],u_marginLeft:u,u_marginRight:f,u_marginTop:d,u_marginBottom:_,u_grainMixer:C,u_grainOverlay:B,u_fit:z[w],u_scale:k,u_rotation:q,u_offsetX:de,u_offsetY:De,u_originX:pe,u_originY:ue,u_worldWidth:Et,u_worldHeight:ra};return(0,yv.jsx)(O,{...nt,speed:t,frame:a,fragmentShader:nf,mipmaps:["u_image"],uniforms:st})});var xv=R(j(),1);var Sv=R(Z(),1),je={name:"Default",params:{...M,scale:.8,speed:1,frame:0,colorBack:"#909090",colorHighlight:"#ffffff",highlights:.07,layering:.5,edges:.8,waves:.3,caustic:.1,size:1}},Sx={name:"Abstract",params:{...M,fit:"cover",scale:3,speed:1,frame:0,colorBack:"#909090",colorHighlight:"#ffffff",highlights:0,layering:0,edges:1,waves:1,caustic:.4,size:.15}},bx={name:"Streaming",params:{...M,fit:"contain",scale:.4,speed:2,frame:0,colorBack:"#909090",colorHighlight:"#ffffff",highlights:0,layering:0,edges:0,waves:.5,caustic:0,size:.5}},Cx={name:"Slow-mo",params:{...M,fit:"cover",scale:1,speed:.1,frame:0,colorBack:"#909090",colorHighlight:"#ffffff",highlights:.4,layering:0,edges:0,waves:0,caustic:.2,size:.7}},cm=[je,Cx,Sx,bx],fm=(0,xv.memo)(function({speed:t=je.params.speed,frame:a=je.params.frame,colorBack:o=je.params.colorBack,colorHighlight:i=je.params.colorHighlight,image:l="",highlights:r=je.params.highlights,layering:n=je.params.layering,waves:s=je.params.waves,edges:c=je.params.edges,caustic:g=je.params.caustic,effectScale:p,size:m=p===void 0?je.params.size:10/9/p-1/9,fit:h=je.params.fit,scale:x=je.params.scale,rotation:y=je.params.rotation,originX:v=je.params.originX,originY:u=je.params.originY,offsetX:f=je.params.offsetX,offsetY:d=je.params.offsetY,worldWidth:_=je.params.worldWidth,worldHeight:C=je.params.worldHeight,...B}){let S={u_image:l,u_colorBack:E(o),u_colorHighlight:E(i),u_highlights:r,u_layering:n,u_waves:s,u_edges:c,u_caustic:g,u_size:m,u_fit:z[h],u_rotation:y,u_scale:x,u_offsetX:f,u_offsetY:d,u_originX:v,u_originY:u,u_worldWidth:_,u_worldHeight:C};return(0,Sv.jsx)(O,{...B,speed:t,frame:a,fragmentShader:rf,mipmaps:["u_image"],uniforms:S})},Y);var bv=R(j(),1);var Cv=R(Z(),1),Ke={name:"Default",params:{...M,fit:"cover",speed:0,frame:0,colorFront:"#94ffaf",colorBack:"#000c38",colorHighlight:"#eaff94",type:"8x8",size:2,colorSteps:2,originalColors:!1,inverted:!1}},Ax={name:"Retro",params:{...M,fit:"cover",speed:0,frame:0,colorFront:"#eeeeee",colorBack:"#5452ff",colorHighlight:"#eeeeee",type:"2x2",size:3,colorSteps:1,originalColors:!0,inverted:!1}},Bx={name:"Noise",params:{...M,fit:"cover",speed:0,frame:0,colorFront:"#a2997c",colorBack:"#000000",colorHighlight:"#ededed",type:"random",size:1,colorSteps:1,originalColors:!1,inverted:!1}},Mx={name:"Natural",params:{...M,fit:"cover",speed:0,frame:0,colorFront:"#ffffff",colorBack:"#000000",colorHighlight:"#ffffff",type:"8x8",size:2,colorSteps:5,originalColors:!0,inverted:!1}},mm=[Ke,Bx,Ax,Mx],pm=(0,bv.memo)(function({speed:t=Ke.params.speed,frame:a=Ke.params.frame,colorFront:o=Ke.params.colorFront,colorBack:i=Ke.params.colorBack,colorHighlight:l=Ke.params.colorHighlight,image:r="",type:n=Ke.params.type,colorSteps:s=Ke.params.colorSteps,originalColors:c=Ke.params.originalColors,inverted:g=Ke.params.inverted,pxSize:p,size:m=p===void 0?Ke.params.size:p,fit:h=Ke.params.fit,scale:x=Ke.params.scale,rotation:y=Ke.params.rotation,originX:v=Ke.params.originX,originY:u=Ke.params.originY,offsetX:f=Ke.params.offsetX,offsetY:d=Ke.params.offsetY,worldWidth:_=Ke.params.worldWidth,worldHeight:C=Ke.params.worldHeight,...B}){let S={u_image:r,u_colorFront:E(o),u_colorBack:E(i),u_colorHighlight:E(l),u_type:mo[n],u_pxSize:m,u_colorSteps:s,u_originalColors:c,u_inverted:g,u_fit:z[h],u_rotation:y,u_scale:x,u_offsetX:f,u_offsetY:d,u_originX:v,u_originY:u,u_worldWidth:_,u_worldHeight:C};return(0,Cv.jsx)(O,{...B,speed:t,frame:a,fragmentShader:sf,uniforms:S})},Y);var Av=R(j(),1);var Bv=R(Z(),1),ee={name:"Default",params:{...M,scale:1,fit:"contain",speed:0,frame:0,spread:.6,bias:1,angle:0,perspective:.1,count:35,dispersion:1,dispersionShift:0,dispersionColor:.6,focusCenter:.8,focusEdges:1,swirl:.35,noise:0,noiseFrequency:.25,noiseOffset:0,lensBulge:0,lensCircle:0,grainMixer:0,grainOverlay:0,imageX:0,imageY:0}},Ex={name:"Fisheye",params:{...M,scale:1,fit:"contain",speed:0,frame:0,spread:.7,bias:1,angle:0,perspective:.75,count:15,dispersion:1,dispersionShift:0,dispersionColor:.7,focusCenter:.9,focusEdges:1,swirl:1,noise:0,noiseFrequency:.25,noiseOffset:0,lensBulge:.95,lensCircle:1,grainMixer:.5,grainOverlay:0,imageX:0,imageY:0}},Ux={name:"Duotone",params:{...M,fit:"contain",speed:0,frame:0,spread:.1,bias:0,angle:0,perspective:0,count:2,dispersion:1,dispersionShift:0,dispersionColor:.1,focusCenter:0,focusEdges:0,swirl:0,noise:0,noiseFrequency:.25,noiseOffset:0,lensBulge:0,lensCircle:0,grainMixer:.1,grainOverlay:.3,imageX:0,imageY:0}},wx={name:"Smoke",params:{...M,scale:1,fit:"contain",speed:0,frame:0,spread:.65,bias:-1,angle:0,perspective:.4,count:50,dispersion:0,dispersionShift:0,dispersionColor:.31,focusCenter:0,focusEdges:.6,swirl:0,noise:1,noiseFrequency:.35,noiseOffset:.3,lensBulge:0,lensCircle:0,grainMixer:0,grainOverlay:0,imageX:0,imageY:0}},dm=[ee,Ex,Ux,wx],gm=(0,Av.memo)(function({speed:t=ee.params.speed,frame:a=ee.params.frame,image:o="",spread:i=ee.params.spread,bias:l=ee.params.bias,angle:r=ee.params.angle,perspective:n=ee.params.perspective,count:s=ee.params.count,dispersion:c=ee.params.dispersion,dispersionShift:g=ee.params.dispersionShift,dispersionColor:p=ee.params.dispersionColor,focusCenter:m=ee.params.focusCenter,focusEdges:h=ee.params.focusEdges,swirl:x=ee.params.swirl,noise:y=ee.params.noise,noiseFrequency:v=ee.params.noiseFrequency,noiseOffset:u=ee.params.noiseOffset,lensBulge:f=ee.params.lensBulge,lensCircle:d=ee.params.lensCircle,grainMixer:_=ee.params.grainMixer,grainOverlay:C=ee.params.grainOverlay,imageX:B=ee.params.imageX,imageY:S=ee.params.imageY,fit:b=ee.params.fit,scale:U=ee.params.scale,rotation:w=ee.params.rotation,originX:k=ee.params.originX,originY:q=ee.params.originY,offsetX:pe=ee.params.offsetX,offsetY:ue=ee.params.offsetY,worldWidth:de=ee.params.worldWidth,worldHeight:De=ee.params.worldHeight,...Et}){let ra={u_image:o,u_spread:i,u_bias:l,u_angle:r,u_perspective:n,u_count:s,u_dispersion:c,u_dispersionShift:g,u_dispersionColor:p,u_focusCenter:m,u_focusEdges:h,u_swirl:x,u_noise:y,u_noiseFrequency:v,u_noiseOffset:u,u_lensBulge:f,u_lensCircle:d,u_grainMixer:_,u_grainOverlay:C,u_imageX:B,u_imageY:S,u_fit:z[b],u_rotation:w,u_scale:U,u_offsetX:pe,u_offsetY:ue,u_originX:k,u_originY:q,u_worldWidth:de,u_worldHeight:De};return(0,Bv.jsx)(O,{...Et,speed:t,frame:a,fragmentShader:uf,mipmaps:["u_image"],uniforms:ra})},Y);var po=R(j(),1);var Ya="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";var Rx=e=>typeof e=="object"&&typeof e.then=="function",Mv=[];function zx(e,t){if(e===t)return!0;if(!e||!t)return!1;let a=e.length;if(t.length!==a)return!1;for(let o=0;o<a;o++)if(e[o]!==t[o])return!1;return!0}function Ox(e,t=null){t===null&&(t=[e]);for(let o of Mv)if(zx(t,o.keys)){if(Object.prototype.hasOwnProperty.call(o,"error"))throw o.error;if(Object.prototype.hasOwnProperty.call(o,"response"))return o.response;throw o.promise}let a={keys:t,promise:(Rx(e)?e:e(...t)).then(o=>{a.response=o}).catch(o=>a.error=o)};throw Mv.push(a),a.promise}var Vi=(e,t)=>Ox(e,t);var Ev=R(Z(),1),Pe={name:"Default",params:{...M,scale:.75,speed:1,frame:0,contour:.5,angle:0,noise:0,innerGlow:.5,outerGlow:.5,colorBack:"#000000",colors:["#11206a","#1f3ba2","#2f63e7","#6bd7ff","#ffe679","#ff991e","#ff4c00"]}},Dx={name:"Sepia",params:{...M,scale:.75,speed:.5,frame:0,contour:.5,angle:0,noise:.75,innerGlow:.5,outerGlow:.5,colorBack:"#000000",colors:["#997F45","#ffffff"]}},hm=[Pe,Dx],vm=(0,po.memo)(function({speed:t=Pe.params.speed,frame:a=Pe.params.frame,image:o="",contour:i=Pe.params.contour,angle:l=Pe.params.angle,noise:r=Pe.params.noise,innerGlow:n=Pe.params.innerGlow,outerGlow:s=Pe.params.outerGlow,colorBack:c=Pe.params.colorBack,colors:g=Pe.params.colors,suspendWhenProcessingImage:p=!1,fit:m=Pe.params.fit,offsetX:h=Pe.params.offsetX,offsetY:x=Pe.params.offsetY,originX:y=Pe.params.originX,originY:v=Pe.params.originY,rotation:u=Pe.params.rotation,scale:f=Pe.params.scale,worldHeight:d=Pe.params.worldHeight,worldWidth:_=Pe.params.worldWidth,...C}){let B=typeof o=="string"?o:o.src,[S,b]=(0,po.useState)(Ya),U;p&&typeof window<"u"?U=Vi(()=>Yn(B).then(k=>URL.createObjectURL(k.blob)),[B,"heatmap"]):U=S,(0,po.useLayoutEffect)(()=>{if(p)return;if(!B){b(Ya);return}let k,q=!0;return Yn(B).then(pe=>{q&&(k=URL.createObjectURL(pe.blob),b(k))}),()=>{q=!1}},[B,p]);let w=(0,po.useMemo)(()=>({u_image:U,u_contour:i,u_angle:l,u_noise:r,u_innerGlow:n,u_outerGlow:s,u_colorBack:E(c),u_colors:g.map(E),u_colorsCount:g.length,u_fit:z[m],u_offsetX:h,u_offsetY:x,u_originX:y,u_originY:v,u_rotation:u,u_scale:f,u_worldHeight:d,u_worldWidth:_}),[t,a,i,l,r,n,s,g,c,U,m,h,x,y,v,u,f,d,_]);return(0,Ev.jsx)(O,{...C,speed:t,frame:a,fragmentShader:mf,mipmaps:["u_image"],uniforms:w})},Y);var Yi=R(j(),1);var Uv=R(Z(),1),Oe={name:"Default",params:{...M,scale:.6,speed:1,frame:0,colorBack:"#AAAAAC",colorTint:"#ffffff",distortion:.07,repetition:2,shiftRed:.3,shiftBlue:.3,contour:.4,softness:.1,angle:70,shape:"diamond"}},Tx={name:"Noir",params:{...M,scale:.6,speed:1,frame:0,colorBack:"#000000",colorTint:"#606060",softness:.45,repetition:1.5,shiftRed:0,shiftBlue:0,distortion:0,contour:0,angle:90,shape:"diamond"}},Vx={name:"Backdrop",params:{...M,speed:1,frame:0,scale:1,colorBack:"#AAAAAC",colorTint:"#ffffff",softness:.05,repetition:1.5,shiftRed:.3,shiftBlue:.3,distortion:.1,contour:.4,shape:"none",angle:90,worldWidth:0,worldHeight:0}},Yx={name:"Stripes",params:{...M,speed:1,frame:0,scale:.6,colorBack:"#000000",colorTint:"#2c5d72",softness:.8,repetition:6,shiftRed:1,shiftBlue:-1,distortion:.4,contour:.4,shape:"circle",angle:0}},_m=[Oe,Tx,Vx,Yx],ym=(0,Yi.memo)(function({colorBack:t=Oe.params.colorBack,colorTint:a=Oe.params.colorTint,speed:o=Oe.params.speed,frame:i=Oe.params.frame,image:l="",contour:r=Oe.params.contour,distortion:n=Oe.params.distortion,softness:s=Oe.params.softness,repetition:c=Oe.params.repetition,shiftRed:g=Oe.params.shiftRed,shiftBlue:p=Oe.params.shiftBlue,angle:m=Oe.params.angle,shape:h=Oe.params.shape,suspendWhenProcessingImage:x=!1,fit:y=Oe.params.fit,scale:v=Oe.params.scale,rotation:u=Oe.params.rotation,originX:f=Oe.params.originX,originY:d=Oe.params.originY,offsetX:_=Oe.params.offsetX,offsetY:C=Oe.params.offsetY,worldWidth:B=Oe.params.worldWidth,worldHeight:S=Oe.params.worldHeight,...b}){let U=typeof l=="string"?l:l.src,[w,k]=(0,Yi.useState)(Ya),q;x&&typeof window<"u"&&U?q=Vi(()=>kn(U).then(ue=>URL.createObjectURL(ue.pngBlob)),[U,"liquid-metal"]):q=w,(0,Yi.useLayoutEffect)(()=>{if(x)return;if(!U){k(Ya);return}let ue,de=!0;return kn(U).then(De=>{de&&(ue=URL.createObjectURL(De.pngBlob),k(ue))}),()=>{de=!1}},[U,x]);let pe={u_colorBack:E(t),u_colorTint:E(a),u_image:q,u_contour:r,u_distortion:n,u_softness:s,u_repetition:c,u_shiftRed:g,u_shiftBlue:p,u_angle:m,u_isImage:!!l,u_shape:Kl[h],u_fit:z[y],u_scale:v,u_rotation:u,u_offsetX:_,u_offsetY:C,u_originX:f,u_originY:d,u_worldWidth:B,u_worldHeight:S};return(0,Uv.jsx)(O,{...b,speed:o,frame:i,fragmentShader:pf,mipmaps:["u_image"],uniforms:pe})});var wv=R(j(),1);var Rv=R(Z(),1),Ae={name:"Default",params:{...M,fit:"cover",speed:0,frame:0,colorBack:"#f2f1e8",colorFront:"#2b2b2b",size:.5,radius:1.25,contrast:.4,originalColors:!1,inverted:!1,grainMixer:.2,grainOverlay:.2,grainSize:.5,grid:"hex",type:"gooey"}},kx={name:"LED screen",params:{...M,fit:"cover",speed:0,frame:0,colorBack:"#000000",colorFront:"#29ff7b",size:.5,radius:1.5,contrast:.3,originalColors:!1,inverted:!1,grainMixer:0,grainOverlay:0,grainSize:.5,grid:"square",type:"soft"}},Gx={name:"Mosaic",params:{...M,fit:"cover",speed:0,frame:0,colorBack:"#000000",colorFront:"#b2aeae",size:.6,radius:2,contrast:.01,originalColors:!0,inverted:!1,grainMixer:0,grainOverlay:0,grainSize:.5,grid:"hex",type:"classic"}},Nx={name:"Round and square",params:{...M,fit:"cover",speed:0,frame:0,colorBack:"#141414",colorFront:"#ff8000",size:.8,radius:1,contrast:1,originalColors:!1,inverted:!0,grainMixer:.05,grainOverlay:.3,grainSize:.5,grid:"square",type:"holes"}},xm=[Ae,kx,Gx,Nx],Sm=(0,wv.memo)(function({speed:t=Ae.params.speed,frame:a=Ae.params.frame,colorFront:o=Ae.params.colorFront,colorBack:i=Ae.params.colorBack,image:l="",size:r=Ae.params.size,radius:n=Ae.params.radius,contrast:s=Ae.params.contrast,originalColors:c=Ae.params.originalColors,inverted:g=Ae.params.inverted,grainMixer:p=Ae.params.grainMixer,grainOverlay:m=Ae.params.grainOverlay,grainSize:h=Ae.params.grainSize,grid:x=Ae.params.grid,type:y=Ae.params.type,fit:v=Ae.params.fit,scale:u=Ae.params.scale,rotation:f=Ae.params.rotation,originX:d=Ae.params.originX,originY:_=Ae.params.originY,offsetX:C=Ae.params.offsetX,offsetY:B=Ae.params.offsetY,worldWidth:S=Ae.params.worldWidth,worldHeight:b=Ae.params.worldHeight,...U}){let w={u_image:l,u_colorFront:E(o),u_colorBack:E(i),u_size:r,u_radius:n,u_contrast:s,u_originalColors:c,u_inverted:g,u_grainMixer:p,u_grainOverlay:m,u_grainSize:h,u_grid:Zl[x],u_type:Il[y],u_fit:z[v],u_rotation:f,u_scale:u,u_offsetX:C,u_offsetY:B,u_originX:d,u_originY:_,u_worldWidth:S,u_worldHeight:b};return(0,Rv.jsx)(O,{...U,speed:t,frame:a,fragmentShader:df,uniforms:w})},Y);var zv=R(j(),1);var Ov=R(Z(),1),J={name:"Default",params:{...M,scale:1,fit:"cover",speed:0,frame:0,colorBack:"#fbfaf5",colorC:"#00b4ff",colorM:"#fc519f",colorY:"#ffd800",colorK:"#231f20",size:.2,contrast:1,softness:1,grainSize:.5,grainMixer:0,grainOverlay:0,gridNoise:.2,floodC:.15,floodM:0,floodY:0,floodK:0,gainC:.3,gainM:0,gainY:.2,gainK:0,type:"ink"}},Fx={name:"Drops",params:{...M,scale:1,fit:"cover",speed:0,frame:0,colorBack:"#eeefd7",colorC:"#00b2ff",colorM:"#fc4f4f",colorY:"#ffd900",colorK:"#231f20",size:.88,contrast:1.15,softness:0,grainSize:.01,grainMixer:.05,grainOverlay:.25,gridNoise:.5,floodC:.15,floodM:0,floodY:0,floodK:0,gainC:1,gainM:.44,gainY:-1,gainK:0,type:"ink"}},Qx={name:"Newspaper",params:{...M,scale:1,fit:"cover",speed:0,frame:0,colorBack:"#f2f1e8",colorC:"#7a7a75",colorM:"#7a7a75",colorY:"#7a7a75",colorK:"#231f20",size:.01,contrast:2,softness:.2,grainSize:0,grainMixer:0,grainOverlay:.2,gridNoise:.6,floodC:0,floodM:0,floodY:0,floodK:.1,gainC:-.17,gainM:-.45,gainY:-.45,gainK:0,type:"dots"}},qx={name:"Vintage",params:{...M,scale:1,fit:"cover",speed:0,frame:0,colorBack:"#fffaf0",colorC:"#59afc5",colorM:"#d8697c",colorY:"#fad85c",colorK:"#2d2824",size:.2,contrast:1.25,softness:.4,grainSize:.5,grainMixer:.15,grainOverlay:.1,gridNoise:.45,floodC:.15,floodM:0,floodY:0,floodK:0,gainC:.3,gainM:0,gainY:.2,gainK:0,type:"sharp"}},bm=[J,Fx,Qx,qx],Cm=(0,zv.memo)(function({speed:t=J.params.speed,frame:a=J.params.frame,colorBack:o=J.params.colorBack,colorC:i=J.params.colorC,colorM:l=J.params.colorM,colorY:r=J.params.colorY,colorK:n=J.params.colorK,image:s="",size:c=J.params.size,contrast:g=J.params.contrast,softness:p=J.params.softness,grainSize:m=J.params.grainSize,grainMixer:h=J.params.grainMixer,grainOverlay:x=J.params.grainOverlay,gridNoise:y=J.params.gridNoise,floodC:v=J.params.floodC,floodM:u=J.params.floodM,floodY:f=J.params.floodY,floodK:d=J.params.floodK,gainC:_=J.params.gainC,gainM:C=J.params.gainM,gainY:B=J.params.gainY,gainK:S=J.params.gainK,type:b=J.params.type,fit:U=J.params.fit,scale:w=J.params.scale,rotation:k=J.params.rotation,originX:q=J.params.originX,originY:pe=J.params.originY,offsetX:ue=J.params.offsetX,offsetY:de=J.params.offsetY,worldWidth:De=J.params.worldWidth,worldHeight:Et=J.params.worldHeight,...ra}){let nt={u_image:s,u_noiseTexture:Ye(),u_colorBack:E(o),u_colorC:E(i),u_colorM:E(l),u_colorY:E(r),u_colorK:E(n),u_size:c,u_contrast:g,u_softness:p,u_grainSize:m,u_grainMixer:h,u_grainOverlay:x,u_gridNoise:y,u_floodC:v,u_floodM:u,u_floodY:f,u_floodK:d,u_gainC:_,u_gainM:C,u_gainY:B,u_gainK:S,u_type:Wl[b],u_fit:z[U],u_rotation:k,u_scale:w,u_offsetX:ue,u_offsetY:de,u_originX:q,u_originY:pe,u_worldWidth:De,u_worldHeight:Et};return(0,Ov.jsx)(O,{...ra,speed:t,frame:a,fragmentShader:gf,uniforms:nt})},Y);var ki=R(j(),1);var Dv=R(Z(),1),Ee={name:"Default",params:{...M,scale:.6,speed:1,frame:0,colorBack:"#f0efea",colorInner:"#fafaf5",colors:["#333333","#e7e6df"],outerGlow:.55,innerGlow:1,innerDistortion:.8,outerDistortion:.6,offset:0,angle:0,size:.8,shape:"diamond"}},Hx={name:"Fluorescent",params:{...M,scale:.6,speed:1,frame:0,colorBack:"#000000",colorInner:"#000000",colors:["#2fb64c","#cdff61","#ffffff"],outerGlow:0,innerGlow:1,innerDistortion:1,outerDistortion:.8,offset:0,angle:0,size:.8,shape:"diamond"}},Xx={name:"Fire",params:{...M,scale:.6,speed:1,frame:0,colorBack:"#000000",colorInner:"#000000",colors:["#fe5b16","#f7ff61","#ffffff"],outerGlow:1,innerGlow:.65,innerDistortion:.6,outerDistortion:.8,offset:0,angle:0,size:.8,shape:"diamond"}},Lx={name:"Infrared",params:{...M,scale:.6,speed:.5,frame:0,colorBack:"#cd28dc",colorInner:"#00000000",colors:["#ff9900","#fff67a","#dcff52","#00ffbb","#0077ff"],outerGlow:1,innerGlow:1,innerDistortion:1,outerDistortion:1,offset:.2,angle:0,size:1,shape:"diamond"}},Am=[Ee,Xx,Hx,Lx],Bm=(0,ki.memo)(function({colorBack:t=Ee.params.colorBack,colors:a=Ee.params.colors,speed:o=Ee.params.speed,frame:i=Ee.params.frame,image:l="",innerDistortion:r=Ee.params.innerDistortion,outerDistortion:n=Ee.params.outerDistortion,outerGlow:s=Ee.params.outerGlow,innerGlow:c=Ee.params.innerGlow,colorInner:g=Ee.params.colorInner,offset:p=Ee.params.offset,angle:m=Ee.params.angle,size:h=Ee.params.size,shape:x=Ee.params.shape,suspendWhenProcessingImage:y=!1,fit:v=Ee.params.fit,scale:u=Ee.params.scale,rotation:f=Ee.params.rotation,originX:d=Ee.params.originX,originY:_=Ee.params.originY,offsetX:C=Ee.params.offsetX,offsetY:B=Ee.params.offsetY,worldWidth:S=Ee.params.worldWidth,worldHeight:b=Ee.params.worldHeight,...U}){let w=typeof l=="string"?l:l.src,[k,q]=(0,ki.useState)(Ya),pe;y&&typeof window<"u"&&w?pe=Vi(()=>Gn(w).then(de=>URL.createObjectURL(de.pngBlob)),[w,"gemSmoke"]):pe=k,(0,ki.useLayoutEffect)(()=>{if(y)return;if(!w){q(Ya);return}let de,De=!0;return Gn(w).then(Et=>{De&&(de=URL.createObjectURL(Et.pngBlob),q(de))}),()=>{De=!1}},[w,y]);let ue={u_colors:a.map(E),u_colorsCount:a.length,u_colorBack:E(t),u_image:pe,u_innerDistortion:r,u_outerDistortion:n,u_outerGlow:s,u_innerGlow:c,u_colorInner:E(g),u_offset:p,u_angle:m,u_size:h,u_isImage:!!l,u_shape:Jl[x],u_fit:z[v],u_scale:u,u_rotation:f,u_offsetX:C,u_offsetY:B,u_originX:d,u_originY:_,u_worldWidth:S,u_worldHeight:b};return(0,Dv.jsx)(O,{...U,speed:o,frame:i,fragmentShader:vf,mipmaps:["u_image"],uniforms:ue})},Y);var Vv=[{id:"gradient",nameEn:"Gradients",nameZh:"渐变"},{id:"fluid",nameEn:"Fluid",nameZh:"流体"},{id:"noise",nameEn:"Noise",nameZh:"噪声"},{id:"pattern",nameEn:"Patterns",nameZh:"图案"},{id:"optic",nameEn:"Optics",nameZh:"光学"}],jx=new Set(["fit","scale","rotation","originX","originY","offsetX","offsetY","worldWidth","worldHeight","frame","image"]),Yv={speed:[-2,2,.05],angle:[0,360,1],focalAngle:[0,360,1],count:[1,10,1],positions:[2,10,1],bandCount:[1,24,1],foldCount:[0,12,1],spots:[0,16,1],drops:[0,30,1],noiseIterations:[1,8,1],octaveCount:[1,6,1],colorSteps:[2,8,1],stepsPerColor:[1,8,1],seed:[0,100,1],radius:[0,2,.01],midSize:[0,2,.01],twist:[-5,5,.05],noiseFrequency:[0,20,.1],frequency:[0,20,.1],size:[0,2,.01]},Qn=[{url:"/styles/wabi-sabi.jpg",nameEn:"Wabi-Sabi",nameZh:"侘寂"},{url:"/styles/scandinavian.jpg",nameEn:"Scandinavian",nameZh:"北欧"},{url:"/placeholder.jpg",nameEn:"Studio",nameZh:"工作室"}],ga=Qn[0].url,Tv=["marginLeft","marginRight","marginTop","marginBottom"],Pl=[{id:"mesh-gradient",nameEn:"MeshGradient",nameZh:"网格渐变",descEn:"Multi-point gradient field with organic swirls and film grain.",descZh:"多点渐变场,带有机旋涡与胶片颗粒。",category:"gradient",Component:Sf,presets:xf},{id:"static-mesh-gradient",nameEn:"StaticMeshGradient",nameZh:"静态网格渐变",descEn:"Non-animated mesh gradient tuned for hero backgrounds.",descZh:"无动画网格渐变,适合 hero 背景。",category:"gradient",Component:om,presets:am},{id:"static-radial-gradient",nameEn:"StaticRadialGradient",nameZh:"静态径向渐变",descEn:"Radial gradient with focal point and falloff control.",descZh:"径向渐变,焦点与衰减可控。",category:"gradient",Component:lm,presets:im},{id:"grain-gradient",nameEn:"GrainGradient",nameZh:"颗粒渐变",descEn:"Grainy gradient masked by waves, dots, truchet and more.",descZh:"带颗粒的渐变,支持波浪/圆点/曲尺等遮罩形状。",category:"gradient",Component:Jf,presets:Wf,enums:{shape:Hl}},{id:"color-panels",nameEn:"ColorPanels",nameZh:"色块面板",descEn:"Angular color panels sliding over each other.",descZh:"多角度色块互相滑移。",category:"gradient",Component:tm,presets:em},{id:"smoke-ring",nameEn:"SmokeRing",nameZh:"烟圈",descEn:"Turbulent smoke ring with a configurable inner cutout.",descZh:"湍流烟圈,内孔形状可调。",category:"fluid",Component:Cf,presets:bf},{id:"gem-smoke",nameEn:"GemSmoke",nameZh:"宝石烟",descEn:"Smoke swirling inside a gem-shaped boundary.",descZh:"在宝石形状边界内盘旋的烟。",category:"fluid",Component:Bm,presets:Am,defaultImage:ga,enums:{shape:Jl}},{id:"metaballs",nameEn:"Metaballs",nameZh:"变形球",descEn:"Gooey blob field where color bubbles merge.",descZh:"黏连液泡互相融合的场。",category:"fluid",Component:Df,presets:Of},{id:"liquid-metal",nameEn:"LiquidMetal",nameZh:"液态金属",descEn:"Chrome-like metallic flow with RGB shift.",descZh:"铬金属质感流动,带 RGB 通道偏移。",category:"fluid",Component:ym,presets:_m,defaultImage:ga,enums:{shape:Kl}},{id:"water",nameEn:"Water",nameZh:"水面",descEn:"Caustic water surface refracting an image.",descZh:"折射图像的焦散水面。",category:"fluid",Component:fm,presets:cm,defaultImage:ga},{id:"simplex-noise",nameEn:"SimplexNoise",nameZh:"单纯形噪声",descEn:"Flowing simplex bands between up to ten colors.",descZh:"最多十色之间流动的单纯形色带。",category:"noise",Component:zf,presets:Rf},{id:"perlin-noise",nameEn:"PerlinNoise",nameZh:"柏林噪声",descEn:"Classic Perlin fog with octave, persistence and lacunarity.",descZh:"经典柏林雾,倍频/持续度/间隙度可调。",category:"noise",Component:kf,presets:Yf},{id:"neuro-noise",nameEn:"NeuroNoise",nameZh:"神经噪声",descEn:"Three-tone neural fizz with brightness and contrast.",descZh:"三色神经泡沫,亮度对比度可调。",category:"noise",Component:Bf,presets:Af},{id:"dithering",nameEn:"Dithering",nameZh:"抖动",descEn:"Ordered dithering drawn as simplex, dots, waves and more.",descZh:"有序抖动图案,含单纯形/圆点/波形等形状。",category:"noise",Component:Zf,presets:If,enums:{shape:ql,type:mo}},{id:"image-dithering",nameEn:"ImageDithering",nameZh:"图像抖动",descEn:"Retro ordered dithering applied to an image.",descZh:"对图像施加复古有序抖动。",category:"noise",Component:pm,presets:mm,defaultImage:ga,enums:{type:mo}},{id:"paper-texture",nameEn:"PaperTexture",nameZh:"纸张纹理",descEn:"Fiber, folds and crumples on a paper base.",descZh:"纸张上的纤维、折痕与褶皱。",category:"noise",Component:nm,presets:rm,defaultImage:ga},{id:"dot-grid",nameEn:"DotGrid",nameZh:"点阵网格",descEn:"Static dot lattice with shape, gap and stroke control.",descZh:"静态点阵,形状/间距/描边可控。",category:"pattern",Component:wf,presets:Uf,enums:{shape:Fl}},{id:"dot-orbit",nameEn:"DotOrbit",nameZh:"点阵轨道",descEn:"Dots orbiting in color bands across a dark field.",descZh:"圆点沿色带在暗场上环绕。",category:"pattern",Component:Ef,presets:Mf},{id:"voronoi",nameEn:"Voronoi",nameZh:"泰森多边形",descEn:"Voronoi cells with glow and gap strokes.",descZh:"带辉光与缝隙描边的泰森多边形。",category:"pattern",Component:Nf,presets:Gf},{id:"spiral",nameEn:"Spiral",nameZh:"螺旋",descEn:"Line spiral with taper, cap and noise wobble.",descZh:"线状螺旋,收尖/端帽/噪声扰动可调。",category:"pattern",Component:Lf,presets:Xf},{id:"waves",nameEn:"Waves",nameZh:"波纹",descEn:"Layered wave lines as a static composable pattern.",descZh:"分层波线,静态可组合图案。",category:"pattern",Component:Vf,presets:Tf,hiddenParams:["shape"]},{id:"warp",nameEn:"Warp",nameZh:"翘曲",descEn:"Checks and stripes warped by swirl iterations.",descZh:"棋盘/条纹经旋涡迭代翘曲。",category:"pattern",Component:Qf,presets:Ff,enums:{shape:Ql}},{id:"swirl",nameEn:"Swirl",nameZh:"旋涡",descEn:"Banded swirl field with a movable center.",descZh:"条带旋涡,中心可移动。",category:"pattern",Component:Kf,presets:jf},{id:"halftone-dots",nameEn:"HalftoneDots",nameZh:"半调网点",descEn:"Print halftone of an image in square or hex grids.",descZh:"图像印刷半调,方/六边形网格。",category:"pattern",Component:Sm,presets:xm,defaultImage:ga,enums:{grid:Zl,type:Il}},{id:"halftone-cmyk",nameEn:"HalftoneCmyk",nameZh:"四色半调",descEn:"CMYK print screen with per-plate flood control.",descZh:"四色印刷网屏,各色版墨量可控。",category:"pattern",Component:Cm,presets:bm,defaultImage:ga,enums:{type:Wl}},{id:"pulsing-border",nameEn:"PulsingBorder",nameZh:"呼吸边框",descEn:"Animated glowing border that breathes around content.",descZh:"绕内容呼吸的动画发光边框。",category:"pattern",Component:$f,presets:Pf,hiddenParams:Tv,enums:{aspectRatio:Xl}},{id:"god-rays",nameEn:"GodRays",nameZh:"丁达尔光",descEn:"Volumetric light shafts with bloom.",descZh:"体积光束,带辉光。",category:"optic",Component:Hf,presets:qf},{id:"lens-distortion",nameEn:"LensDistortion",nameZh:"镜头畸变",descEn:"Anamorphic lens over an image with RGB dispersion.",descZh:"变形宽银幕镜头,带 RGB 色散。",category:"optic",Component:gm,presets:dm,defaultImage:ga},{id:"fluted-glass",nameEn:"FlutedGlass",nameZh:"槽纹玻璃",descEn:"Reeded glass channels refracting an image.",descZh:"竖槽玻璃折射背后的图像。",category:"optic",Component:um,presets:sm,defaultImage:ga,hiddenParams:Tv,enums:{shape:Ll,distortionShape:jl}},{id:"heatmap",nameEn:"Heatmap",nameZh:"热力图",descEn:"Contour heatmap of an image's luminance.",descZh:"按图像亮度生成的等值热力图。",category:"optic",Component:vm,presets:hm,defaultImage:ga}];function Mm(e){let a={...e.presets[0]?.params??{}};return e.defaultImage&&(a.image=e.defaultImage),a}function kv(e){let t=new Set([...jx,...e.hiddenParams??[]]);return Object.keys(e.presets[0]?.params??{}).filter(o=>!t.has(o)).sort((o,i)=>+(i==="speed")-+(o==="speed"))}var Gv="data:image/jpeg;base64,/9j/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAQABAADASIAAhEBAxEB/8QAHQAAAgMBAQEBAQAAAAAAAAAAAAECAwQFBgcICf/EAFQQAAICAQIEBAIGBgQJCQYHAQABAgMRBCEFEjFBBhNRYSJxFDKBkZTRBxUjQqHBMzRSsRYkNVViZHJ0hCU2Q0VTY4KSkwgmREZz4RdUVoOi8PHC/8QAGgEBAQEBAQEBAAAAAAAAAAAAAAECAwQFBv/EACYRAQEAAgICAwEAAwEBAQEAAAABAhEDEiExE0FRBBQiYTIFQnH/2gAMAwEAAhEDEQA/AP1MIfYAAMD7AEJ+oADwACwMAo7DEGQhiGAC3EMQUwEMAAAAADuABuDAGAhiABgAAACGAAAAAYAMgCDcQwAQAAAAAAxD7AHYMi2AAGAgAAABiAAAYgABoQwAYAEAAAUAAAAAACAYAACYwAGAggBhkAoAQAMBDAAEADDICAYCGgGAshkIA3AAoAAAO4AAAAAAMAAAAQwDcAAADcBAPcBD7AAADAYgyGwAACAYgAB5AQAMBAAw6AHqAbgAgH2AQAAxAAAAAAAAAAAAAAAAAAEl7iGACAACAQ2AUCAAAAABiAAAAAAAYgAAAAAAAAAAAAAAAAAYCABiAAAAAAAAAAAAGHYQAAAAAAAAAAwAQxAMQAAAAAAAADAQwDI8kRgAwAAABAMGwYgDsAgAAAAAAAAAAAAAAGIAAAAAAAAAAAAAGIAAAAAAAAAAAAYAIAABiAAAAAABAAAAAAxAAAAAAAAAAAMBDEADEAwEAAAAAAMQwABAAAAAAAAAAAAAADAGAgAeQEAAAAAAAAAAAAAAAAAAAAAAMQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADEADBCAB9hkRoBiAAABMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGIBiAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGIAyCYmADyD6hgTAMjwLAwAAAAAYAIAAAAAAAAAAAGAgGIAAYgAAAAAAAaAQAMQxAAAAAAAAAAAAAAAAAAAAAAAMBAAwEAAAAAAAAAAAAAxAMBAAAAAAAAAAAAwAQAAAAAAAAAAAAAMQAAAAAAAAAAAADAQxAAAAAAAAAAAAAMAEAAAAAMAAYgGIBgIAAAAAAAAYAIYAAgAAAAAAAAABgAAAAIAAAAAAAAYCAYAAhiAA7gAAAAAYABgIBgACGIAAAAAAYCGAAIYAAgAAAAAAABgIYAACGIBiAAAAAAGAAIYAAgAAAAAAAAABgACAYAIAAAAAAAGACGAAAgAAAAAAAYCGAAAAIBiAAAAAAABgAAAAIYAIAAAABgIBgAgGACAAAAAAAAAAAYAIYgAAGIAAYAAgAAAAAAAAAYgAYCGACGIAAAAAAAAYAAhgAAIAABiAAGIYAAAAAAgGIAAAAAGIBgAAAAAhgIAAAABgIYAAAAAIAAAABgIYhgAAAAACAAAAAAABgAAAAAAIAAAAAAYhgIYAAAIYAIAAAAAGIYAAAAAIYgAAAAABgAAAAAAACAAAAAAGIYAAAAAAAIAAAAAABiGAAAAAgAAAAABgAAAAAgAAAAAAAAAAAYCAAAAAAAAABiAAAYgAAAAAAAAGIAGAgAAAAAAAAGgAAaBjABdgGIBAx7AAgBgAAAAMBAAAAAAAAAAAADAQDEAAAAAAAAAAAAMBAAdgAAAAAAAAAAAAGACAAAAAAAAGIAGIYgGIAAAAAAAAAAAAYAIAAAAGAAAAAAAxAAxDEAAAAAAAAADAAAAAQAAAAAAAAAMQwAQAAAAAAAAAAAAwEAAAAAAAAAAAAAAAAAAADwDQCAYgAAAAAAAAAAAAAAAAAAAAAAAAAAAF1GuoYGAhgAAAAACGACAYgEAxMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGIAAAAAAAAAAAAAAAGIAAAAAAAAAAAAAAAAAAAAAAAAAAA6IBgAAAh9hAMQDAQAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGIYgAAABjAAEAxECAYigAAAAAAAAAAGAAIBiAAAAAAGAAIYDAAAAAAEADAQDABAHQAEAAAYAYmAAAAADABDAQAAAAAAAAAMBAAwAQxAAAAAAAAAMAEMAAQDEAAAAAAAAMAABDEAAAAAAAAADAQwABAAAAAAAAAAAAwAAABADAAAAAAGACGAAAgAAAAAAAAABgAhgIAAAAAAAAAAAGAAAgAAAAAAAAAa6gAAIAAAAYCABgMAAAAAAQDEAhg0GAAAaD0AQDwGAAAxuAC7AMQAAwAAEMA7AIAHkMiGADEgAYAAAG3oAAJgPIgF2AfcAEMOgwEIl2FgAAMCAYgAAAAABiGAAAAAAACAAAAAAGAkMAABAMQAAAMQAMQwAAAAABAMQAAAAwAAEAwEMAAQAAAAAAwAQwAAAAABAAAAAADAAAAAAABAAxAAAAwAAAA2AAABAAAAAADAAAAEAwEMBMBiAAAAAYCAYAIBgAYAP7wDAAADEyB9wBgUAAAAAAAAAAAAAAACAAGACGAAAAABgMAAB2ABAAwAAAAAAAAABDAAEMAAAAAAAAAAAwIYgEAwAQ8AMBAAAAAIAAAABrqIeADHQeAAAxsGAABbhgYgAAGAgYwAQYGACwGBiAGIYAIBjAiMMAABgYALAMYgDAiQgEHYeAAAAAAAEAxAAAAAADEMAABAMBAAAAAAAADABAMBAAxDEAAMAEA8AAAMAFjYYAAgGIAAYALAYGACwGBgAgGACGIYAAAAAAEAAwAQBgMFAAYYYAADAYAAAMAIB4DACAePYMAAAG4AAbhhgABgMAIB4EADACbgAABuAAQDtAAADtP0AAA7QMAAdoAAEO0DEGQwO0DEPAFCAYAABuGGAAGGGAAQYAm4DAAA7QMAAbgAABuAAGgwNwIYYAbgQwAbgAABuBDABsIYYDBdhAPAYGwAAbgAACAADAYABDwIAAYhsMAAgBD3DDKFgRLAsAIB4FygADwwwwAAwwwwAQ8MWGAAGGGGAAGH6Dw/QBAPDDDAQDwwwwEMMBgAAMDwAhgGGAAAYYAAYYYYAIePYMAAh4DACGGB4AQBgAAAwwwAAGAwAhhgMMAAMAAAGAwB/Pn9c8U2/5U4h+Jn+Yfrjin+dOIfiZ/mYQZ5N16dNr4xxT/Oev/Ez/ADIS4xxRL/Kev/Ez/MyshIbppqfGuKrpxXiC+Wqs/Mou47xhdOL8SX/F2fmUT6GW7oalSwanxHxtLC4zxP8AF2fmYJ+IeNNvPGOJv56uz8yrVGCXU6yudjo/r3jH+duI/iZ/mP8AXvF/87cR/Ez/ADOaPsB0f17xf/O3EfxU/wAxrj3GV04vxJf8VZ+ZzQRUdaPiHjS/654n+Ls/MsXiHjf+eeJ/i7PzOTEn2JtqOzR4g405f5Z4n+Ls/M6en47xlr/K/Em/96s/M85o4OU8I9JodLHCcupm1mxs/XvGFH/K/EvxVn5lMuO8YfXi3EfxVn5mizSJwzHYwPTycmsElZm10eN8YTz+tuI5/wB6s/MmuNcXzvxXiH4mf5mfyMB5b+wqttPGOLOSX604h+Jn+Z1NNxjiUcf8pa77dRP8ziUQSlk2wztg55+SV6nh3FuIzmnLiOtcV/rE/wAzvaXi3EbZKNeu1bftdL8zynCNNdqGlGL5X3Pofh/hMaqU3HMvVnzefK4/bpjXU4Tdrowj5mr1Um/W2T/mej0mo1Kis6nUf+pIy6TSSkkow2R19NpG2lJfYfNzyy/XWRo0N2pnNZvvx/8AUZ2oW3Jb22f+ZmPTaby8NI1KW25z7Zfq6iUr7F/0tmf9plNt17W1ti/8TJuLlLoRswk8lne/Z4czV6rUQT/b3f8AnZkWq1LePpF3/qM0azEmZfqRzg3vKfbNKzUahLe+7/1GVQu1DbzqLv8Azv8AMJy52SWMdELnZ9ml1VtzaTut/wDOzbGduP6a3/zsxV9Vn7DbHDjuZ75frWmXVXXxi351v/nZ4zxFq9ZGufLq9VFf6Nsl/M9nrGuTfoeJ8SSSpm+x24csu3tLI+P+JONcUo1jjXxTiEV7ama/mW8D4xxOytufE9fJ56vUzf8AM5Xip510n2yT8PS/ZyXufe//AAzh/wCnq/1pxJwx+sdb+In+ZyuK8T4mqnjiWuX/ABE/zNkOn2HL4w8VM5S3b0XGaeK1PG+Lx1FiXFeI9X/8TP8AMqfHOLL/AK14h+Jn+Zk1X9Ys/wBopZ6o8tdBcd4sn/lXiH4mf5nQ4Rx7i8tdUpcW4i456fSrPzPPYNnCn/jlbJn/AOaPt3h3iWvnCLlrtXL53Sf8z33CtZqXBc2pvb97JfmfK/Cl3Koxk9j6Twy2PLF5Pgc9ylax09BZq7Y15d9uf9tnH1mu1KjJrVXrH/eP8zRfYpR67HG19jz7HLC232ZeGPV8U1cU8azUr/8Adl+ZzLeK61SX+O6rH/1pfmWax8z9zmuqTtXoeqS69uVrtaTXa2a5nrdV/wCtL8y6XENav/jNX/60vzKNNVitG6rTcyy0ebPPKX26YzwxWazX5TWu1f8A60vzM1t3FMcz12txn/t5/mehp4epPLWwa3SrCSW3yOvByZWplHnI6riMWv8AH9b/AOvP8yceIcQi2nr9Y/8A9+f5nR+jKOdjJfR19j2e3FRLimt767V5/wDrS/MrlxXWr/47Vf8ArS/Mxa18ksoxStbXTcnS/p2dC/jWuhH+v6zP/wBef5nOlxjibb/5S134if5mecZze5Dy2nv0O2MsZt20x4txV/8AWevx/vM/zHbxjiij/lLXfiJ/mZJ2Rh2M1tqk9jp9JN7aZ8a4qn/lPX/iZ/mKHGOJvrxPX/iZ/mc+yW44P3M7rTqfrbiWF/yjrvxE/wAy7T8R4lKX+Udc1/vE/wAzkqeGjTp9Qq5Z7GsWcnTu13EopNcR1y/4if5md8V4ok/+Utd+In+ZVPUq17Aoc2NjptibiceMcUX/AFnr/wARP8y6HGOK/wCc9f8AiZ/mZnRh5JTqfJk74VMqlbxriqjlcU4h+Jn+ZR+veL/514jn/eZ/mZJT5Z8sug1CMm2mWsy2Nq49xVL/ACpxD8TP8zLbx/irbzxTX/iZ/mVX14RkdMnJZM2UxydSPGeKeXvxPXZ/3if5mazjPFl/1pr/AMTP8yLqko5afQzzi8PJny6SypPjfFf86a/7dTP8ymfG+J8v+U9dn/eJ/mZb4NGaSe7ZvBK0Xcc4otlxTXr/AImf5mT9e8W5v8q8Q/Ez/Mx3y3ZlTzI6VrF24cc4qv8ArTiH4mf5li49xf8AztxH8VP8zkwWxNR9zhW46a49xhLC4txFf8VP8zPZx7jGf8r8S/FWfmZsFFyJGmiXHeL534txL8VZ+ZB8a4tvnivEH/xM/wAzG8Fb6m2XSXGeK7f8qa/8TP8AMnHi/E314lrvxE/zOYmWRZKOnDi3Esr/AJS134if5miHFuJ/5y134if5nJg9zSmYu1je+LcTx/lLX/iJ/mRfF+J/5y134if5mNspslhCbabHxjiWf8pa78RP8yyPGeJtY/WWu/ET/M5Se5dE2xXRXFeIr/rHW/iJ/mEuL8Tx/lLXfiJ/mYeYjKWxnyjY+M8UWccT1/4mf5lE+NcU/wA56/8AEz/MxzkUTkJtW2XGuKp7cU4h+Jn+ZVLjXFcv/lTiH4mf5mJsrk2bg3vjfFf86cQ/Ez/Mi+N8W/zrxD8TP8zntkW8mldB8d4uunFuIr/irPzIPj/GV/1vxL8VZ+Zhw2LkZR0Fx/jP+eOJfi7PzJR49xhr/K/EvxVn5nOUCeNiWjpR47xjvxfiX4qz8ya45xj/ADtxL8VZ+Zy0TizOx0lxvjGP8rcR/FWfmJ8c4v8A524j+Ks/Mw5RBvYg2y47xjGP1txH8VZ+ZD9e8YXTi/EfxVn5mN4K5GtrHR/wg41hf8scS/F2fmL9f8Z78Y4l+Ks/M5zYmwrpfr3jH+d+JfirPzF+vuMf534j+Ks/M5rkR5h5HT/XvF8/5W4j+Ks/MP19xhf9bcR/FWfmctyE5DVHU/X3GP8AO3EfxVn5h+v+ML/rfiP4qz8zlcwuY1qm3V/wh40v+uOJfi7PzIPxBxnr+uOJfirPzOY2Rbygjp/4Rca/zzxP8XZ+ZF+IeNf554n+Ls/M5uA5So3/AK+4w+vF+JP56qz8wXG+LZTfFeIPHrqZ/mYlD1E44KPWgMR5XoJoi0SYpAVT6GS/oa5mS/oaiVy9V3MMurN2pMUurOsc6SW40hImURfQY9ktxYDKUSZGJMjcdXg1aeZdz1Whrylk87wJc0ML1PX8PqykccqulkKMrp1IW6RRzhHc0mmTW6I6mlOTMTLydXnJ6X2KZ6fC2R6SGhlbL4YmuvgS5c2v7C3kk9pp42qqTliMWz0vAuBT1dsXYny9cHRp4XGE8Qh3PdeGeHQqrUpRR5+f+jU8GOO1XCuBxorjywWcbHr+EcKxFOSLtNRD4Ukeg0VKhBbHy887fbtMVVOkUEkkjRVUlL+ZokkllmeVyi+qOF03pZOXKhQ3ksmZ2qTy2FVqznJnHzUrpNpR27HL1k3zYLnfmL7GOcuabeT1XzGKr5W+qMupW2EjfOUYQOfKXNY2cM8teFkU11PqyUmkyxv4coqcJOXM00c+211pZCaTWepZPUxS2MN0nHLzuc+3USWcssm03ps12r2e+x4fxFqueMlnY6/ENQ3F5Z4/jN+IvLZ7ODDyza+e+Ikpapsl4f8Aqv5lPGpc9+exdwD6r+Z9r/8AJj7ehg8ROXxd5qkdNfUOVxZ/s5HKe3ovp8+1f9Zs+ZQ+pfq9tRZ8ynY9c9PLSNXDXjVwMxfonjUwfuTL0j6Z4fm8Ra7Hv+D2NxScj5p4fntHc9/wWbaWT4n9GPlcXp+dKGGZNQ+aLyOyfTBTdYsYZwwxXJytRW1JhGvmxtuaLMOWWWaaMZPbqj1TxHLTdw6mLilNHVhRA5dVnK0joVXYXU82WO66YtlfLXs0VXKMnh9ymy5NbspjqorKk1lHTix0ZVXqa1F7HO1OIwbex0NRqa8NuWDh6zUqyTUeh6t6jlXI1K5rZehklFRl8jp2xjy5zuczVLG6ZvHPbGik4roZNVNKLfcrtucfmYb7W08s6yLpTdc+Z7lDueSu2zcp5mzUxGp257grem5k3Hht9S6g2edklGzfdmNDc2kZo6emnm1I7+mrTijzPDJ8+pjH1PaaPTtwTLimlMqduhCUPgaZ0/IaW5m1NTinsd8LpnLF5LiceS54MitnB7M18VlnUtIws1axpctVJ7PJv0U42WR5ltk5MVmR0NOuVLBMcrtjKTT2F/D9NZoOeOM4PJaqjlk1E6/0qcNLy8z6HFt1Ky03k9dxxynlwwuWNYb45zlHO1MklhHU1DUovByNTF5Zm4dZ4dsct+3OueclcIvJrlU5PCRZXo5y36HOy11mUiivfoaYUWTXwwbOlodDCO8z0/BK9G7oRsSN48Fy9s5c8x9PEWaS6EcyrkkYbtlvsfXPEen0NfD3KCXNg+W8ShHzG4jl4Pj+zi5/kc2T3KpPcskiHucdO5r1JKRXnBCUhobK5ZZojI59MzXCRLiRc3sVzXr0GnkJLZ5MtxVHqXIqj1ZYjTNPsRslsNldjDKic9ypyHPqVSNaU5Mg2JvcEssaBy53Gobk4ItjElqq1WPy/Y0KA+Ux2GfkItGmUdiiSLKKmRc8EpvBnk9+puQXeYPmM3N7j5hpFzkVzluRzkiyyKbnuLnIvYWC6EubqJyFgko+wEcibJuJFxAWcjwOMdy2MEwKlEkoGhV5JKvcz2XTMoE1A0Kv2Jxr9idl0zKshKODY4exTOIlHoRBkF1OLsJEJEmRYFcjJqOhrn1Mmo6GoX05eo7mKXVm3UdWYpfWOscqESIokA+wksD7CNIlEmQXUmiVqOzwGfLN46NnvuFyhJR/uPn/AAR4b+Z7Phk0sep5uSeWtvV1TjGCx1CurzJrmMlE/gW+TZRZmW5y0b26mnrjBbJF83sjJVZt1Juz1ONltVs01UXLOx6bh9ihWvY8lXqVCD9joaHiUbJxjk4cmFpK+gcK+LdnoKZrlR5Ph+rjCuO5unxWuEPrHgzvl2xdnWaqNcHlnn9VxHllvLCZh1XEvMbblseT47xnyroxUuhnHC51nLLUfQYauMoJp7E4anHc8Pw7iVltUMya2OzRrOiya63Fntt6R3c0Vh4Rks1ark25YSMS1nw+h5zj/FPLsUYt4G8r4h4j0tvEVa+WLyTrnlL1PHaDiSwsyw2dqviVaju/4nHPDJuWPS6aClvIvmlhpnP4dqFKhSzuzTKzOx04+K/aXJRqYx5XscDiEXGTkumTt6iMmm0zkcVTVLy92eiYa8sWvP661OLx1PGcbueJHq9XlKWep5TjMHiR7ODGbYeI4p/SGvw/9WXzMvFYtTRp4A/hl8z6N/8ALeHt6BfV+w5PFf6OR1E/hOXxTeuRynt6L6fP9Z/WbPmU4L9Z/WbPmU/aeqenlvsi3TbXRK0sltKasRL6HsuB2tOOHue94PqXs84Pn3B4Y5XLY9hw+2MUsny/6Mdo9YtXzNbrYcrFLfJxK7d8Jm2D+Hd7+h58caVZfckS02oxHPQzzr5k2VSn5Sx2PRMfHlztdeGoyuuS2Gq3e55p6txfctWuSj3ycrxtSu1quJKEcN7nPfEuZtqW5x9TqJ2tvomZk5RezO2GEiWu5ZrXJPMslELm31yzlOyUsJrYtVvLFblzx/Ebb78LdmG29cryzPqL2zDZb1yy4cbNqzVWR33ORqNQstF2ptymc6UXKWep7MMdRnYUnOWS+MewqanjoaIVPYmX/FlQVfoN1muFTx0CUH6HLasvlNsJVbGyqvme6LZ0bGdqq4FRz6+Pssn0XQVfskmeV8L6VS1U3jse+0em+BbHXFZGbyVvsYtfUvLlt2O3KrDZzdcsVTz6HSM18x4k/wDHbPZmSTNOvknrbn/pMzN7lcqnVjO519JycuZYONHdllt8oLCZrH3tjLy62s1EVU0vQ87fe+bqWXahyqe5zZWb7s793PHHTbXfvhslOCnujBBmqi3DSkdMct+KWa9HCtRecFrt5cbFk45imgqq8x7o6dfxmZfqHnSa2L9JbOufNzNDemecJELoyrjusGbLPLrNV1NVqJavTeW5Ns81raHHKkbtFqGrkmz0Wv4E9ToFdDCeMo11vJNsbnHdPA+Sn1Iz00cZN/kuu3ksWGngv1Gmj5WYdTOPFtvLk04F2mklmO5jls8M7VMJOxxayjm8Sr8u7buYz49TcdMM93SulmyG+DFQu5vpWxwydYsihy6ElFkZ5ObSpdSaK0TW5UqXYrs6FqWSM1sNoxzW7KpI0WdSvlbNbFDiNRLXDHUSWBsEVuWwRBLfclFmarQkJ4I82xByOYc2sGeci2bXKZpyN4wQsZnk9y2TKZ9TrBFsIrcNycEUgSZPlZKMS1QJtdM7gCgaXAOX2J2NKFAsVecbFqiTSwS5LpmlDBBxNNi2Kn3LKmkFEtgivJKEvcUaIpEnhFamKU0Z0qxsFIpcxOe3UdRdKRROW5Fz3K5TLMU29LkMlfMHMcdO6bZFsXMRlIugp9jJqPqmicuuTJqJbMsLXO1D3Zjl1Neoe7Mj6nWOVNEiKJIoGIbEVDj1JkIrcsI1HS4TPD29T1egtwlk8ZoJcth6XRXYSOWU2ZV6qjVYilktq1qjLr3OCrny9Sqeqa2TZjqxt7GrXJ9yyWuWN5I8ZDWS/tMmtU31k2Z+Nez0ep4rs41/eHDuJ2w1MHnueeVuS6u1xkmW8Us0bfT9LxicoLDLZcQm18U2eF0nEOWKXMa/1ntvLY+bn/N5dZm9VquKqFLzLCwfPuN8Zd+t+B5SeCrjXGG4OEJbvY8zKxt5b3PRwfyyea555bfWODa7NFfxdju1a7C6nzLgnEnGmC5umx2lxJ4ypHDk/nvZca9pbxTEcKR5TjnEfMvWJdDnXcSlLZSMVk+eWZPdlw4Jj5pbt1q+KeXjD6F+m4vZbqIR3w3g5OmphJrKOzwvQuy5eXDo+pnO4T2eX0jhetUqq4J9Ed6h80epwOA8NnyxlZF5PV6fSKMUea8uPqNyVmsWUlg5HF6ueKil7npLKeVdDkarTynNvBMuXx4XTx2u0+Ox5LjVMlzbbH03UaH4XzI8h4i0ijXJ47Hbg5fKafI+N7W4wT4D0l8w8Qx5dQ0R4C9pfM+x7xXH29Cnsczif1Gb+bCOdxL6jOU9u9vh4TWJfSbPmU4L9Wv8Zs+ZUuh6Z6efRJYNGihzXpvotynoaOHySva9US+l09JoJ4aPR6KzCWWeX0beUd7RyeFk8nJjtzr0Wmfw8yN1U5dzBopZpS9zfU1y9jjMZGLWmMueOPQqvq5q23nKLtOlzfMtvSVbXY1b4ZcOVbbwkRlS0ss6DiluVTXNtg5fI1pgUG1gn5GY5aNUauVlsksYL8iuZZXymWzMe51boZzsc++tvsbxy2lc+yay8soslFrKNF9OM5MMoPmwerjsrnUJVOecbjhpJPGxpoi09zraeuLW6OuWUc92OTHTNdiyqrfc61tMcbGWyvlOX2sqVVUGtyvUVJPsQ83l7lV2oz3LcdrLRlQ6FqlkxOzL6grMPdnnsdY9n4PrUp2S9z32nqXLHbseJ8DQzp3N92e8rcVWvXB0xbjLqIJZwef40+TT2vHRNnqLeXG55LxY+TQ3tP8AdO+LGT5PdY5X2P8A0mV8++7K7pcs37sodu5rTlW6NuCu23m7mKV2/UIzytzUxc7ErLPUzSZdYm1lGd+5vrYq+mW5ZKWGjLCXK9i1zyjUSx0dJqMrlken8PcNjrr8Zwu54imWJnsvDWsnpfjT7Hq4ct3VcObHU3Hc4pwmrRLLeWeU4hOE20mtjf4i41bqHy5ex5ZWTdnxNl5eSb1F4eO63XT4do/N1Mcep7LV6+Gl0Cpe7xseX4PqI1tyl17EOK6x3Xpb4R04tY47Y5d5Zac7iVsXY5epjp1TcuXOUX6yrzK8nMc40Zfc55XV26YyZR1bXXVW57ZPM62buvbxsX3652bNlMZxbOeeUy8R148Lj5FFb9GbqovHQjQ44Rtr5cI8+WLvMlST7kLI7dDZ8PcjPlx2OcwXbnqLz0LK65N9DXGMS2HKuyN/Gz2UQ082tkRt01ij0OjVNEp3xW0khMIxcq87ZFxeJJogmd3UUV6iDccZODfF1WOLM54XFvHLZSZETkQlIzI2k5YCMiqUhJ7mtDVzZQslSew+bYzcVTlIyzZbOWxRN7lkFcmVyZKTINm0CLaylMtgwsaIstjjYzxZYpYM2KtbSE5FTmQdg6pto5hqexl8wPMHU2vnLYplIi5lcpFk0bSchxljuUN+4lIqNfmEJWerKG2LI0L3P3IuZVkMl0JufuRcttxCbA9Crl6h5qOYrvckrvc5dXXbo+avUTs9zn+d7g7R1NtsrPcy3TyVStK5z5u5ZE2quecmcssZXg0hokhJbDKBkST6EQiS6liIRJolbi/TfWOxpbHHG5xqXiR09PLGDLObqO98u5VK3fcq5sx6lUm+4047aY279S6Fvuc5N5Lq3uNLt0YXF0bvsOfFstTLpLk3fSeXoyq3Wy5dmzK3tuVy9ydYvZG62U3lvLZQ5PO5ZPqQZdDRpdVKmWz2OjDiGV9bBxq652PEItnX0HCLbXm18qOWfWea1F1ercnmO7N+jruvmsRb9zp8L4HXlcyykes4fwqK5fLrX2I+fz/0YzxHSTbl8H4TOxw8zo+x9B4DwmFSTUVkp0Og8uMdsM9bwjSKME2fF5s8s67YY6buHaRRiso6sKuWPYroSSSSNkIbboxhG2K6vmWyM/0TKbaOvKrbdEHBKJ6Jj4Yec11GIv4Tw/iOj4Jn0nXQSi+54vj9KcJ+5vj3MlfA/F1PJqtuhh4J1kdjx3Dl1SXucbgn1pH3uO7wYnt3V03OfxDeLN+NjDrvqMkdvp4fW/1qz5lW5drf63Z8ynsd56cfsmSqbhYpLqiLY4LMkUem4ZJW8vZnquH6VzS6YPN8DozKOVse34fDEYpLJ4OXk1XOzayFflJJGqtprqWyp+FZRCNO7wcpybYsX0WYkjbYnOO3Q56i4yTR0qJpwSZjPIkZvICGnw84N8lHGUL63wxOFya1HMuWJY9CKr5jrV6GVkuaS2NL4bGMMo1LUcCVK32bMuoril03O9ZSq/hwYdVQmmjeNo81fXuzNHT5beNzpaqtwm/Qozyrc9EzYrNGvlZqpxFdSCXMy6MEkdNs2C2TSyjNfPMHuW3PZ+hgtsUU0zphWLGPU2cudzDZe+hq1K502mcq3KkejXhcfLXXd6s0KaeDm15yaYN7ZOOWLrH0rwlb5eirUX8z1dWp+Ddnznw3q3UowfQ9dC7mjlMkiyuvZqsR3Z5bxXqlLQWrPVGu/UNReWeR8S67mqcE+p1xTKvGah/EzDOTzhGy/wCLJjfwvc64zbBxWFllM7d8IjdZ2Rn3N269JJ+t9V+27CyafQy1vBY3ssjsdYkpFsJdiiJNbMsrNi+P1keo4TOKpWfQ81XHOGdHT6nkjjODtx3q5549ppt11SnNtMx+SovL6Ep35W7KJ3pJ7mrcd7SY5SaX8/lx2eDFbfh7vcov1RklcpdSfJ+L8d910VqOZYbOTxGL5m98MmrHF5TLbEr69upbe00THrduN3JR2aJ21uEmmiuLzI89mneeW6h4SN9T2MFCNtWyOWWTci/Oxnvk+zZdkz27tvJmVbChOXqzTU84yZYI1VbYN7YsdCiK5TNrNi6jLkku5s1mgao5mn0N442+nK2SuRo7nGzDezMvGYxVimu5orr5bPkZOLzyupu4/wCvlqe3N5iLZBv7wbOUjqbYsgBRNMlnYrQ0yaU2yubJvoVsoqkVt/eWMrkVCXUmngrJgWKRLmKkwyBNzI8xFsAHzBkiGNwG2RHgMALAYGkySiwI5AnyMfIBXgMFvlklX7AUYDBpVXsRlXgmxQpsakyCJGXVLmY+dkALoT53kWWIAFJZDHsSFLqCkAAVkn0ESfQgwicd2TRCOcliM1rFZU8M30voYK+ptoIZNsX8JGQR6DSNOOkNyyMsdxNAkVF0bME/MMuSyLWCaNLnMTlllTYJ7g0sa5nhGzT6aDa5lkyUv4jo6Z9DGd01I6WjoimuVJHY0lTlJJLucvRbtHr/AA9o+acZuOX2R87mysdJHb4Lw5yhF2L7D1mj0cYRXJFZM/DtOoRWerPQaOlRjsfMzu/btIop077o7OhfLFRexRiMcmnTcvVnK47WOnp8HQhhLPc4yvXNiJohftuzWE14LW661YwjPK3bdmW2/wBXsVebt1OtibGtsXKzx3H7P2cvTud/iGoxFvJ4XxJrP2Uln7i4Y7pa+S+OpqzWZXTJx+C555G7xPPn1DfbJh4O8TkfbwmsEnt3FhrJg1/1GbU9jDr38DMO/wBPE6/+tWfMoL9d/WrPmUHonpwvsbk6Fm6PzIdyyn+lj8xfSvacH2cEke84VS+SO254vw7FSlHJ9F4TCMa0j439OXlnS10Pk3RnnDHRbnZnhUvBj+jttt9zhhnWcox11Nyy0bI1pR2Jwr9hy+CG/Q1ctpplsbT67G3SVc0eZnK1Fq5vtOpoLlKlJDDzWXUpSwkaVW3HfoY6Z5aOhGacUjvIOVrqIqLaONqMKLPRcRcVUzzGtlyRe5uQrj615lLocycsvCNOpnlyyZYrLyXWmFtUHjYsk2lu9wq2SLp1+ZH3LM9ezTnX2PJy9dNpZR1tTp3HdnJ1qymdcMpazpkrvzs2WSoVqyjmzbU2b9Jc4pKTPocVl9sZTXpS6XCWMEoxbklg2Ttg+pCiUJXL5jLCLM67PCYNYe+x6Om+UIYycjROKisI3c6MdZF3Uddq5cr23PIcXlOU25M9TdFSizy/HPhngquHazHdl9DTOWG8kfhZ0x8lc9575Fh5Nk6s7oh5Zq41OymKJsnypMeFgnUuSMET7EW0iLlsa1pN7a6Z52JcslLZsy0T5ZdTqVpTimX3D1UHlR3Mlkm8mzUbRwkY5o453Xh1xjNYjLa8PY2WbGS1Exq2IRs7M06e3kl7GGWzCNjXc745ac7jt09TSroc0epzORxsw10Nen1PLhPoapURu+KPU3lO03GMb1uqooXQ2VlKplW90XQZ48/FejFKTwjLOWZGmf1TFJ/GTErVBdDRBbmel5wa4rZYOunO1s4al9Jhn1O/xi2C0cYpdTgaHPmxOhxebWmTb6Hp4fEebk85OFqrIVRk87nA1dztsbOjrnzxeHuclrdoxyZfTvhEAwyWAOTrIQDGF0iPA8DSIRFkJdS3lISRRTIqezLZFbKyQJPAE4ogSW4+UsjAsVew2KOUOQ0+X7ElWNrpmUCSrNcavYtjTt0J2NOe68EXBnRnUVOobNMsay6FRdGroaaqkyWkjKqROnc6kaVjoRdW/Qz2NOfGksjQbY1exZCkdlYfI23KLK+p2ZVbdDJbVuxKPO8r9B8rOh9H9gen9i9nTVc/lY8P0NzofoJ0DsaYmn6Bg2OkhKvA7GmZkWWTWCrO5pKYyJJFZD2RDuTl0IhDj1LEQiTRmtYrK/rG2jsYofWRspfQGTdDdDfuQhJcpLIcQ2LPuJkTQkxZaGl6kkiAWWLEvRnQ0eldjW3U7Wn4VmOOXJ5+T+jHD2unmITxJG7TWbnX1fh+c4OVcWpfI4d1Vuks5LYuLQw5sOX1T09HwjE7Fnoj3vBtTCmEd1lHzDhuolHdM9TwzWPCyzz83F2dMa+n6TiVfw5kkdmjiUMJRlufNtLrOh6XhN0XFSbWx8/k4tOsyexouc/ik/sLvOy8Z2POviMEuWEixcQwllnHrV29JC5RXXoKziCSxk8pfxOUXtLqRo1M75bPb1LMPtLdPTfTeZ9RX65QhiLeTkxlL4VFMv8AKlNlsZ2p1epdkW2zxniGxuD3PWavTSjBnkuORcYvm3OvFPJt8w8QJ+Zn1Zj4S/2kjf4jXx/aczhT/ayPr4/+Vjup5Ri1r+FmqL+Eyaz6rMO89PG67+tT+ZQjTr1/jU/mZzvPTkME6f6SPzIonX/SR+Yvo2914eksx7bHvOG2xUI7nzrgVmJRTPc8Na5VufJ58N1z7PRws5ksvY0xknX8jl0ywsMsnqeSKRw+NLWmdiw0upnuk3HfoUS1K9dyuy/m2E46bZ7a5W28sDrcPr8naW7Fp6lGtYXxS3Ztqq2yzthxa8sb20x5cZWxVZrFSnlhjli9zkcT2Tz6G7NCWs4i7n8PRHLvs5oycmZ3bjuZdRqG4uK6GZaquyPNnBQoPJOFuzTe5GNiUsM6I0UJGuvCRjjL4upd5iwjhlKK9Zumjz+rqll4PQzXMnk5+prW6NYZdSx5fWQcXzLsUwu2OprKlv7nHnU4zaXQ+jxZ+E6tKnnuXaLLvjuZa44xk1aJft0dLkaer0WeVG1bdTDoHiKOnBpx32E8sVRY8ReTyfHZZtPUaySjFnj+Kz5rmaI4t7w2ZvMcX1NF/UyTXqalarZVYpLdjntuYYzcWXeZzLc7TLcc+vkSsQKz7yqZWpY+YlXTRJv1IIqc2HmF3CSr4bM7GheY4OLVmb2OjpbPLW4hY1arZmWRK23nnsLtuefO+XXH0zWxMlvU3WIxXLqMSs81lGeWUzTIon1Z1jKKeDoaHUyg1nc53c1adbjdno1t6Kmdd8d8ZJT0b3cDl0txxg6NGqnHGdzNzmXs62elNtE1F5TMNlUubod16ytx+JIpdtE32yXHDG+mcsrPbn0Qk2tmdPS6ac2k1sTrsoXTBfHW1wXwpHbpjPblcrXV4dw+HOubCNXiDhUnoZSr3WDzk+Lzi8xZ63w/xSHEtDKrUdUsHbjywv8Aq4ZzKf7Pl88xnKM+qZmvhvlI7fivTx03EJeWvhZx4z5o4Z585q6ezDzJWbA8EpRwwx6nJ1RwPA8DUSbCSJYz0LtLQ7rYwiehjwjy6VJrfGTphx3NjPOY+3mJVy64ZTNNdUd62mCbTRRbpIzWyN3hsZnLHBkVs2avTyqeexjfU52We2979CPUuhHcqj1NNay+hlYnCPQujDIVxNNcDNqqfLJxr3L+UlGCyTYrjWXxr2JQisovjHYloxW1lLhhm6yJnkt8FlFcYbmqmspijVSZqr4wWCMoF0OhGTIipQ9iyEcCyTg8FDnFcpivXU3WP4TDeWCryV6B5K9jVyi5Ucnp0yukTpRr5SLj1AxTpM91eEdGa2Mt62ZqVmxyL44yZe5t1C3ZjfVnbFyoRJCXQeTSCWcECbIhDiWpFaLF2M1vFOHU1UvoZYbM0VPoIZNiexJMqi8onFv1K41PcT6kk8jwVkkWV7zivcrJRbUk12ZL6aj1vBtOpcux7bhnDeaMdjyfhWaulBdz6pwfSfBF4PzP/wBDkuOWnXjx2o03B4uKzFHA8V+Eq9Vp5Trjia6YPpFFDxjG5XrdHKcGuXY+dwc/Jjn2ldcsJp+cnob9He6Zwec7M7mg0VyScml7ZPecc8O+ZNzUMP5HEXD7K/haex+kw/p+TFwmPVkr5q2svobocStUeWrKQ48PlhyabyENFNPHLt6nLPOVpdHicoreW5YuKvG8jNfosxfL1+RzLdNbCzfJidab09FTrPOabb5f7z2fAdK7aozaxE+fcFqs1GsrraxHJ9e4TSoUQrh6Hn5MvOouPlKvSqT5YpHQp0ajBbLJv0mi5Ie/qbY6XbLRrDjrTyvE9KlB56Hz7xDWoqfofVeLU4i11PnXibStV2PojvjjqpXxfxPtP7Tk8Lf7WR1vE+PNaXZnI4a/20j6eP8A5XF24PZFGr+qy2DyijVfVZzd/p5LiC/xqZnwaeIf1qZmO09OdIlB/HH5iCO0slSx6ThlmHHB7LhercYJNnheGyy4nqeHyzFNHDPCV58vD1tetXIm2Qep5222cjnaS3I+Y13OV45GJ5dlWx9Rwtipp5+RxfOa75Lab25InSNPa6KSsUWzqQgsHmOGankwm9ju1auOOpNaIvnDr6HmOO38r5V26nc1etjCt4e547i17lKTz1Jcdm3Ou1LT6lXm5WUzHqJPmIKzbqOg0ym08p7kJX46vco8z3KLbO5vHHyN8dW4tbmmGqTaeThuzK3eMDjfhYbN5cMpt6dXxcc5MOqvW+OpzatU+XDkRnbnucZwarUF8smK6vLyaJTzuUWTyd8ZoqrGOpq0CzbkyykaNBLEso2j0mkeIpmuVuEczTz2Ro59tzpGKlqbMwe55LiDzbI9DqrMQZ5rWyzJspI51v1mZp/I02vdmaXUsVTNBGbRKSKpdTUqHOWWJEScUXa6AYJITAuotUHuWyv5n8JibLK2Xt4NNtci9MyVy6GiMjjXSCZjuRomzPYMUrJY8FDNFnczvqdpWaXc10djIupt066CkbqV0yaE8FFXRF2ThW1OoexjlJqWzNOoZjb+I3gzWmqb9WaIt46mWpmqs1dsG18J0uCXTpbcJNHPeMGrh7w2a4rrJnOeGPxDbK2/mk28nJjsdLjH9Imc1Gs75aw9JS3FgM9h9znXSFgYwwRdu34ZrjLUpy9T1XF7IxohGK6nk+AvksTe252uIXc0Op7+Dxi8XN5yQp0cL10zk7vD/B9upqdkXj0yeZ0etlXbH0TPp3AOP0V6NRm0ml3Os1XK7j5f4q4NPQSlCyOPdHiprEmvQ+m/pB4pVrJvy2tj5pd9dnm55NvTw715Qj1yaat2Z4minqeau8a6jVWZa+xprexhpYSj1IZJKQRdHOS6PQzxljqWKexBG17bmaT3LbZdcszylszUiJwZppZjjLdGmpksabovYhJkFLYTZnSJZwyUXuVZJx6gWTfwmG9myf1TFcWDbgWGTA4vTtBog0WkZbFFE0ZL1szbNdTJf0LErkahbsxS6m7U9zFL6x3xcaBgurA0hPIiTIhEo9S1FSyXIzW8Tj1L6+xQupu0elt1Mkq4t+5N6MjT2RoqrlY8Ri2/Y7eg8OuUou6ba9Eep4fweihLkrWfVnLPnmPpy67eQ0nBtVdj4OVe51tP4Zk0nbJv5HstPpVHsdbRcOlqGlCO3qeTP+q/Tcwjw1XhqpPPLn5lsuBQgny1LHyPqFHA4QjusyG+CRnL6ux57/VWuj55wLhllGtrkoPkzu8H2PgVNcqY8qRyVwuNawoJL5HX4FF0TUMPlPF/RZy/7fbWE6vR06aKj0QWaeOHlGypKUU10FZjoeTHi8utrh63RRlB7I81dwyPmSxHbJ7u2Cde5xNbVFSeD6GE6xjW3mv1dHHQy2aBLKS2PTxpUokPoSsljBnPI6vJ/q5yltHJTquFNxwo7/I9zDh6XREpcOTecHGZ3aXF5PgvCZVWwcY/EfR+EaZQri2tzn6PRqE+iO3ptkl0wdMPN2SadjS1px9jTKKjHtgy6WfwLLLpNyTPfhZpmuTxGCkpHhvFVMVo7HjbDPe65NxaX3nifFkebR2QjnoNmn5y8TL/ABiT7cxyOHbXM9B4xq8vUuL9Tz+g2uZ9DC7xXF2I9EU6r6jLY9OpRqn8DMO308rr/wCsyM5o1/8AWZGc6z0xQxoOoY3KjqcPbTWWel0NuEkea0EHJxwj0WirlhHPLJyzjrwm2hSmQrg8LOxNQcnhHHLJjQbclsTpbUi+unCWSbrjE8+XJ58JY16bUODWXsbPpyS2e5xpS5H7FUrsPbY6Y3bLs6jW7P4upxtVc5ybbK7LvcyW2e5uRYhc8szS2LJSb6lTluakaBXNFjawQl0NxKzWPDKlY0y25dzJPqdoi124fUnG99zI3uCbyLNrK1u3JBzz1KuYOYzpdpykadFIwTkbdD0RNJa7mmeyNWdjHp+iNedgjLrZYgzzupe7O9r5fCzz2pfUsIxWMpkWWvcok9zcCkUS6lkpe5VJmgLOWTRUn3JJ7lFuUJ9iGRuQUmWVvcoctyytio0wfQujIzxLUYsblSmzNYy2bM9gkKqsZS3knNlb6nSM0R+sjfp+xgj9Y30dESkbq+hY+hCvoTfQ4V0Y9S9zJl8xp1PUyL6x1wZrXV2NUDLT8zVAtYWdjRoPrMz/ALpfoH8bHH/6Zz9MfGPrnMOrxhfFk5JvP21h6Czkl9gho5uhrqTrjzSSIZNvDqvMsz2RrGbqZXUdHRw8qCNMpOyBRf8ABFIt0i5o7nuwmvDxZ3flVVXibbJ38RlTBwg98D1tqqgzm6aPnzed8lvjxGZN+aw63UTubc22zmze7PRa3h7UcpHH1GllFvY4cmGT0ceU+mSPUvqZS4uMt9i6vqcK7Rqh2NNb2MsDTX0OdVYmNMiiQE0yaexXFE+wRVYyiTLrEUSLBKPU1VGWC3NdKJVaI9BMnCOwNEEUtycV02CKLa0QRmvhMN63OnOOxhvW5oaRgBwekmRl3JvuQZRVMx39GbLOhlvXwssSuTqerMEvrHQ1PVmCX1mdsXKkNAgNkAiTIsM04ly6FMepcjNaxXaWvzLox9T2nCKIwjFJYPIcPajqItnsOHWLlR5uXa16bRQXKvY62nimjg6W7EVg7nCa7dZd5dSyu79DyZY1l1eH0O+xQS27nt+FaGNVcUo74MPBuF+RBNrLPR0ONeMtHn5MbpvFJaZcu6CGnjHsaHfDHYot1UI7njydDnp1joiej06jLOCqGrjN4ybK54w1shKjpaf4Y4FZ3Mr1KSRk1ev5E8vCLLNjRdeknlnE1ep5pNJnK4pxmMeZc2yOVRxB32LfY9Enjabei098nPCecnoNDVGUU33PPcMg5STksHpKcxSx0OdwJW2NMcCsqSXTYlU8xLsJonVdsagomrSpqWWU2OKkWRtUUZ3o06UbEmkjXzRUOpw69Rm1YZ0Y2OUdkbw59eE6q9bJ8rweQ41Xzqeeh62/6ryeY49JV0y7m5ybpp+f/wBIdSr1kmls2eO0X9Oz3n6Rq3tP1Z4PRf1hn1+G7wSOpF7FOp+qWx+qU6j6odp6eZ1+2okZjTxD+syM51npzpEoLMkhE6X+1j8xTTt6FKKUUjvaJNJHB0bfMj0Wiw0jycl0xk6aUXDPcVMfibYV/VeWOiSexy9xyrVGI1Xlb9CCeMItg1g5WLGbUxShLBybJuLZ1dbYowZxrJZbO/Fj4ZolbsVuTbIT2Y4s9HUSS2INE2yL9xoqDRGRJyyReDUZqi1bexlsj1Ns0Z7EdIjK0Ra2LpIios0sQwJJv3Lo15fQujBJdDNy0rI65PsdLRVtKJna3R0dJHZZMdtlbaVsjR2K6o7FklsVlzte/heDhal7s7PEWcPUPdmo1GKxmab3LrXu9il9TpBXJkH13JSK5FQ8giLCJRYJseSsBstr/iUrJoqjnsKL60XRRCEX6Fyjsc7W5FNi+8y2bG2xGS0sKyz7lfcsmVvqbZpw+sdHTpbHPq+sdHT+xMlxbIdCb6EIDk2kcG2LUrczJPmNN7zJlEWuY64s1fT2NcOiM1fY0wJawsfQejni0jJ7GbncLMjC6qWbjbxSHNBtHEez3PQOStp+w4+qqcZtpbHfkm/Kcd+mYYhrc4ux53OtwiUYyxJ4OQjTRNp7HTjuqznNx6a7TK7DiS8h6erL2ZRw+6cIJye3uVcS4lFpwT3PbMpJuvHcbbpzNfc7LWuyHoZ8liyyptSeV1I5lGSZy7eduvXxp6C+Snp8nJahKTTNmns8ynBztVXKFja9TtldzbhjNXSU+HK+OYdTn26SzTzxOLS7M7PC75RtSmsxPYS4JXxHRZiluso458cy9O+Gdnt84ri+pprTwadbop6HUyqmt0VJbHkymneXZYGkNIlH1M6UJFiWxGJYlt0GkZ7F1M7RqsM7Roggt0baV0MtfVGygyrRFbA0Tj0EyCKRdWtytFsGgHZ9UwXrc32P4TDe1kqLxiQ0cHqBBkyEgKpmW/ozVMy3rY1Erk6ruYJ/WOhqu5gn9Y7YuVKI+gl0GbARfQkyPcM1KJdEqgWroYrWKdcuSaa7HouG6pSisPDPNrqdDhenu1OqhVp4ynN9omMsdrk95wSu3X6qvT6dOU5PGx9z8M+GY8O0cIyhm6Sy/Y4P6J/CkeHaWGo1EVLUy3y19U+s1UqKW25z64xzm64cuHyhHCOffppVtt52PYSrTTOJxaHLF7bHDkwljpHD8xRzl9DlcQ4tTVmPOnP0Rw/FPH46NThCXx9EeKjxSdknKc8t9T52XDb5W56fT+D69X3Zcum56aq/nSxnB8s8K65zteHl5Po2gnzVp5PFzW4XTeHl0pNuPVHJ4pNquW+2DddelHC2PNeIdb5emsTfY5YZ25aaymo8ZxjWynq3GO6zg7XAKZTcZyXw9keYpi9Rr4rGcvZLufVOB8IWn00JXJc7Wceh9rDC3HTz72u0Utk1sdnTWbJNlUKIJYSRVcpU7ozlx2eWo6Xncr6kp6yMV12PNa3isaYrmlg4+q47GXwqW5wsrW3qdRxKKt2kC4hF/vI8FquLY35sIWh4ypzSlLO/XJnLiutrMn03h9il8TZ2qbVynh9DxGEa4vm2R1aeKRcViR4Mtyuseg1Fy5G2eS49dzQlvsbNTxBSjs9jyXiLiKr0825JLudeK3K6TKafNv0gWqaUVukeC0b/AMYZ6LxJrPpVljW8ex5zRv8Axg/R8GNxw1XL7dWO6KdR0NEI5WSrUR2LXWenl+If1mRnNPEl/jLM3c6T0yGEXhprsNoMFHZ0M1JxaPS8P3SPIaFuMk0em0FzSSXU83Ji55125yUavfoUVPlfUSzP625LHKjnjNeHC1N6jHUn9JSW3UwX7blStwmbmEpto1Nzn1Mb+YSnuLqdJOohN+ooPI7FuSphhZNSwNkHuWNZK5vBrSKLXhkHLbcldl7lLbNSCTlsQkxMiypodSaj6ka1kuSFUowG0SRGbOOSoJZmjq6WPwo5UWlYsnW0s1hYJJUboRSiRs6EoPKFZ0ZscfiD3ZxdR6nY1z+JnJvRqVXPtTyUy6e5rsW5RKPobmQzTK2XWJrqUs3EJiiNsEUMiyfUEsySCr9LR5jTl0OrTTBLaKM1CUYpI2UvPcxa1IsjTGS6blVlfJs0bKyOpS5TntpzLV7GO1dTdajFcbiVjsRUy6wpfU6RhKrqdCh7IwUrLN9K6ZM5LGuEttxzkuUhEjY9jk2y3PdlMH8RO17vJCvqdZGK2VGmPQy1djVExUOXQyWmqa+Ex27Egv0uo5XyyZdclNZRypPD26mjT6nG0mejHL6rNx+4LKVnbqQ8mRs2lumCi/QtwlWZaZY0SlLB6nw74feqj5k/qo4cE+boeu4LxmGk0jhNYaN8eEl8sZ5Wzw5vHoR4dmG2ex5G2yVk22dfxLxB63VNrocXGxjlz3dRrjx1N1OFjhjcu+kJ9TMyuRiZWN3F2NHqoxljJsm42pdNzzMZuEspnT0mp6ZZ6OPk+nDPj+46kKlWspHqeAcYVWmdVmduhxNAoaivGxojop18zgso6Xftzlnpl8TXwv1PPHqziqSwauKOSl8S3Obze55eT29GHpe5LI4yM/NuSUjm6NKkslnOZFImpbBErZ7lDl1CxsolIukaIz3RqqsOdGW5pqZnTToxt2Iyt33M/Nt1E5DQ0qzJZG3BiUvUshIaRpss+Ex22dSyUtupkue4kHWGiK6kked6gyEkTIsCqZlv6M1T6Ga/oWJXJ1Xc58+p0dV1Zzp/WO+LnSQxIZtB3IvqSyRYZqUS6PRFUS6K2MVvFZVB2WxhFfFJ4PrX6PeEVaWKnyp2vrJo+YcHinroN9j7L4OaVXU5Z5aSzb7L4Z5YaeEUeoqfwnhvD+qVcIpvZHqK9bDlTzg4dlkbr58sWeF8c8dr4foppyXmyWyydjxF4g0/DtDOyc1zY2Xqz87+OfEl2r1Fs7JZcui9BL28M5XTj8c4tZq+Iybk2slENTLbc4UbXKzmbeWzoU2dNztlxSRxfSvAsW6VLdts+o8OlFVrc+XeC7FDQ1pbM9xRrOSK3Pz39eFudeviuo791iw8s8X4tvitLOWTq365uLWTwvjTW40UoqXVnL+fhtzi55eHR8BVR1XE3qJ7xqWEvc+qV6hPHqfHf0a63lhNN7uR9Notysp7H6HDDrNOGNdvz0ZNdqE65LJgt1TS67HE4/xNaPhmovnLCjF436sZYbb+niuP8elLiVsYzeIPlSOVPjLXxKWDyWv18vNnOUt28nLs187HiLZMP5tudye01HHsv4p7ENDx3OoXJLoeJc5S+s2y/S2uuezO1/nx0z2fXdBxuc8KU2ei0nGYpLmkfHtDxKUEss6C45yLLfQ+dyfx7vh3x5NPrl3GIOvKlhI+f+KeOPVTdVMsxT3Z5zVeILb63CqTSb3aMsJuUctnX+f+Ocd3S8nZHVybreTm6LP0k3aiWYMw6N/4zn2Pf9Edqrp7kNSttydUvhI3/VZxr0T08txNf4yzIbeKf1kx4OuPpzpoEJDTKOjoY5w2ei4fFJxz3PP6N/VPS8LhzNSfRdDhyOWbsVQ+HoRujhGiDxAptlhbnmjjXPv2T3OfKWJG/VNYZzpdWerjglzZZdF7GVPctjLKNZQiyTJweEUrqTg8IxIJSINd2T6saSOsRk1EehRymu1ZZFQHY0ztCUMsv5GNRwY7qhGtY2HylyWCPc1Mtoqkml6Ga6WDbPGDDd1ZqTZFVbcrUdrSLCRyaY/Hk6+l7Gix0alsFv1WEJYRXqJYgzA4+tfxs5lvU26qXxMw2SyRWefUqki6XUrn0LBltijNJbmu1mazqdsUVPOQGxGhOPuPOJJkUN9AOlRPKRqg8YOPTc4NJ9DfVqIvuYsaldWmWSGrmuXHczw1CS26kZSc3l9Tnpraqb2Ml3U2TWxju6msSsliKWi+zqVM6sVbp4pPfqb6ombTRN9cMYMZVZDxsU3dDS47Ga9YRzntpgte4qepOz+Aqup2npitlSNMUUVdDTExURn9Ux2G63oYbepIsZp9SBZPqQNxpbVdKGO6Ndepi1h7MwR3yS6FmViXF0lqYIqt1baxExYELnaTGJSbk8sWAQ8GWkZLYrZa1sVzLCqpIIWOLygl1K28GoxXc4bxB1Si0z3nAdXRq0oya5muh8phPlezOzwjiNmmui039h2w5fquOfHvzHvvEfh9XU+ZSt12PDajQ2UyacWfSOHcVWp0K8xZeOpw9cqbLZLbJ1zwmXlz488sfDxLhKL3TQYPTW8PjZnlwcvV6GVLyonmy47Hox5JWDBJdCXKPkObbPMofU0zj1K+TcqIQW5qrRXCDz0NVUPYzVGNiODUqtuhF1ew2KEmTimWqr2LY1bk2rNNbdDJZ13OpZVsYba8NllR0kMiuhI871BkWTIsKpkZr1szVMzXdDSVydV3OfZ1OjqurOdZ1OuLlSyAhnRA3uRZJkWEqcexdEpj0L49EYrWLTobPL1MJe59O8K8SVfKm8HyqLw8ne4TxCVUlucc8dxa++8N4rFRj8SOlqPEFOmolOyxLC9ep8Yq8Q+VWsSblj1Mmo4zbqZ81k3hdjz9Kzt63xNx+eunO2yeK4/Vjk+W8S1ctXqpzb2zsb+K8QlbDy4PZ9Tkcu56eDj6+a55XYi+htoljBkjE0VPB6NbYe78Ma5QojHPQ9XVxDZZZ8t4fqnp57PZndp4rlL4j5/P/L2u3XHPUex1PEcQeGeE8S8RV0uRNtJmyzWzvTjHLyZf1N9KnmbeWY4+HHiu8jLK5IeGOKPRXLfG59N4b4kpnUsyR89j4aklmM9xz4Vq6PqSf2M9XyYZfbHmPo2r8SaauDk5LY+e+LfEdnFZ+VU2qI7/ADOVqqtQtred/aY1VKXY1qL2tczVVuTyzIq+X5noloLLP3cIrs4Q8e5qcknhLHCQ02dOXC5ReHkhLh0l9U33lTTJGyWepZGq+/6kW0dTh3CZWzTnHv0weu0HBVGKbh8tjhyc+OBHkNDwzUKv4ommdFtX1ke7XCW4fDH7jma/h04J80W0c8ebs6YzTx97fI0YtI2tQdTidPlN7bHI07/xk7/TpK7dT2Qr38JGp7IVz+E5V3np5/if9YMnY1cS3vMqRuemfssh3D1GUdHQyy4nqeGy5YI8hopcs0ek0VyUU8nLPHbjm9B5iws9DPfasGR6hNdStzznLMY8biWqszEwtk755lhFbWT0Y46NDO5bB5RSovcsimWzar0yWdiuCZbCDeCdUNAy2Ne3QjOLRminG40llEsbiwYtDcECjuOKfcJNJHOqjJbFT2ZKUyuTN4s0T6GacdzT1XQrnBHaVZFWnh8Z09PFozaavdvB0KoYwNrVkdirVPEGXSWxl1b+BkZcXUv4mYrNnk1XvLZlnuXSqnJ5IzZJrchJbBFFnUzWGizqUWHXEVMSG/YEjamhjSB9CIiWVdSBZV9Yg11PBpi2Z6sGqK2MVqFLdMx3LqbZGO5biNMVqK19YusRXBZmdIxW7TR6HQqjsYtP2N1bWyOOTcSa23MGrl1N82uU5uqluTH2tYrZPJOjqVT6llOx2YrfStjSl0MtT6GmLOdTQs+qzDYjbY8Ix2b5JKsZpdSLJz6kTahPBLJFDwFMQwIoSGJDChlUi1lU+pYzVMitlkyvsbZETXps86MsdmbNGs2L0yD6e74HLGkWemDDrZ41MsM28NXJo18jk6uzOpluejkusY8+E/2roaO1qSTeTbrIQsgsrc5ejeWm+xstt3SJjl48mU8+HH1lCrueFsyiUFg2695kmZX7nny9u+PpksiVcppsWxSyKlWjXTDczQ6o20Gaq5RWCPKXLoRa3IIxiiyEUCRZHsEQtjsc69b9Dp29Dn3rdlguSJCQzg9QIskRl0KquZmu6M0zM1/RlSuTq+5zbfrHS1a6nNs+sdcXKl2GlkiTR0SE+hHuT7kPUFTjnYvj0RTHoXxMVcUl1La201hlS6l0EZhk0Qskl3ZY7ptYzsVRXwjSwb1HGmsvqSwJE0zSFgkngi2LmCNVc9+ps08syRyubBq0lr5+jJl6HqOHxTR6DQV9Ged4VJzajHOfQ994f4RO5RlasL0Pmc+3XFXp9PO54hHJt/VU+TM1ueu0fDa6K1iKyTv06edjxTK7dNPnGu4Nzyb5Tlz4RCqeXHJ9H1WlSzsef11Kc2kezDkutMXF5mWlXSKJV8NlbvjY7Gm0jssaa2ydqnSQjFRSMXksq6eMt4P6oz/qjlllx2PoL0K5ctIVHCHqLoqMdmanLUseW4Xw3M0lDoet0PB7LIRbhhHo9BwGumC+FZ9Tu6PSQhHlwYylvmkjyseGxqrwo4Zx+K6CHLJNLf2Pomp0ceR7HlOMVKKkn2MY7xrenxrxZo/JjKUVseMof+Mn0bxrHOnswj5xR/WT6fFd4pHYpewW7xFV0Hb0M16MfTg8RX7YxvBr4k/2xj7m8fSU0HcESSCLqHho6+knstzk0rc6FDexuTbjm6sJPCHKe2DPBvGSSyNOQxuS5SUYtlsYlKrUCyECfIWQgZtQRgaYV+xGtfEjdCOxm1GeUNjPYjoTiY7o9TAysS3YWPfBDm+LYmhe3hbGe1k5S2M022TqbGewNBFZCT3LIpxJsjEsSzuLdLFumjsdCuvKyZtLA2xTSQmSVVOLS3Ofrn8LOnd9XJytd9U3tI4128mZ5ZNF31mUTNqplghJbFrjuJx2JsY7EZ5pm22Jnsjt0OkozP3GupJxDlN7BHcbWScYFkYbGdqpVbbLYVYwXRr9i1QexLkyKY4NCWxCtYRZ2WTFqyoTM1nc0zM9i9RF2yWohVH4sllgUrc6So1Uroa44xuZ6kaEc8m4VksRObqHuzde/hZzLnuXEqmRZT1KpPctq6nSsttWTRF+plr2wXxZxpErHsZLOposexmse4xVTPqQZKT3InQMkiKJIVqGDGsCZAEsCQBSZVMtl0KpljNUzKycyDNxk09zoaBZtgvc563wdfg8Oa6JrGbqZeI9fW/L0S27HAum3dL5nb1kuTSJL0PPt5mzfNdeHPin26Oing0Tl8Rh0ksM0yeWmZl8LZ5VarfDM+dzRqN0ZWc8vbcVWlXdllrKc79CKtg9zZS3sYISNVMuhFb09iLayVqWwuYiLk/Uth6GZSLIy9wLbuhztQzZbLYwXvco1Il3IZ9xpnnepLqRkwyJsqoTM93Rl8jPb0ZUrlavucyzqdPV9zmWfWOuLlUSawRQ0dEhkejGxdgVOJfHoURL49DnVxTXUvh2KF1L60SLkuX1egLoNdBPY6OFNyxgOcg2RyVFjkRyQcthIC6O7wdPQVTssjCqPNJvbBz9NCVlijFZbPoHhfhcalGySzN9znnlpY7Xhbgy08Y2XpSsf8D6JwxQhGO2Dg6GrCijuURUYo8nJOzpj4dzTyhN7SQ71FRaORGbhJNMhqNa1nMjy5cX3HTaPEbYxi9zzGruTtwnu2W8Y4tXXCSc1zeh5zTat3annlI1jjqbc7XrNJXGFaf3m6idbaWVk8ytc9oQbz3Olw5y5k2zFwvs29HVWrOvQ7nBdHFT5muxytC15XMd3hVmOpvCK6vlJbYDaG2Cyuaayyi+S3eTrlPCi+xeUzwnG7nOyabwkep4prq9PpZyk/qo+Z8X4vGfmYZ5ru3UaeZ8WyT01iXofN6l/jR7LjWrd8J+h4+v+tI+hwyzHyn26lfRBb9Uda2HavhYrvj6ef4l/TGRGziW1xk7mp6S+z9Br5C7jRRp08eZnY02mlJJ8pl4bUsRb3bPS6HTSkliJm8mnHObc90Sit4kYweT0b0UnFc0SmPC5WW4iizklcrNOTXFvZLJojU8Zw8nptHwSMcc0cs6EuEVuOFHDFzZeMcHjoEV6notZw10JvlyjkXVJSexOwpglnY1QksIzOLi0WQkVFs2mZ7U32L4rmHKBNDlXVtyzhlag18zqTpyjJdXyvoVGSa2Kmss0OO7IOIWRBLCWEHJutixImlgKhGKRFywyc3hGZy+IxYrqaaWyN0Hsc3SvZep0YPYzplXfsmcjXPY6+o+qcbWvfB0hHMs3e5TJbmixEOX1NbVUo53BxRbgGs9SIy2R9iidTZvlH2IOHqalNsHk+weT7G5wQnEdhkjVuWxrSLlHcEh2TaMYexYoexKLQ3JYJtNoYx2Bg5ZYskWE0imyJY2QmajbHbHcdUcMnNZZZXE3tFta2LcbEYxwkSfQxXSM2plhHOse5u1TMFnU3ilV536F1JT3L6jVZaoFxVWi5LKOVNoWdOpmsNNnQyz6lxVVIiSkxZNqaJIjHckiUgGABoIYkSQEZdCmexdIpmWM1RMrfyLJ9SqT3NspRe6PRcBhmabR52G8kj1XAI4jlnTjnljkv8Aq6PF7OWpRXocSD3N3F7czwYIMzy3dOOajXQ8NGpvKRgg8NbmpSykZxq1ZYsxMcu5tj8UcGO5YkxlCM1r3KM7ltnVlDMtRZBmqp9DLDqa6UZW1oT2EnuNLYEghotgQSLYICNvQwXdTo2rbcwXrcsVcpEuZGVW7dRq046d9tLkJyM/m+4O1DS7WyZntezCVv3FNtmw0lrDq31ObZ1NupllsxT6nbFzpRJEUSRpYCJNkGVKnD5GiHRGeBfHojnWsVi6mmpZexmiss20R2RIZLYw2IzgaoR2FZA3K81rDKOMlcmabI7szzRSVWWVQdklGKyyDRv0EFHEu4t0rucG0sKYptLn7s9vwWSUEjxmjnjlO9oNV5aWWeXPdaj3uhtSitzpw1KS3Z4qniGEmmLV8djpq25z37IzprensNZxKnT0ynZNRjHueF4r4rd10lTlQ6I8vxbjV+uteZNV52ic2Vu+c7lnFsuTvT1k75udjyWUazllyw6s4CvfqbeHvnviu+RcNJt7DhkZWpSeT02mzCK26GLgWljTRGVn1n29Dq2SiujOFiyNmk1vwxj03weg0mrUYrc8Q58s8p+5fXxdQW7Od/1V7tcS5VuzHruORrre6PGajjqaxHY4XEuLPkl8fYTLfg27HHvEMr9NYufq+iPEarUysTbkcTUcYdt0q+Z4TJLVRlHdnfDi15pLs9fbiuRwK8/Szpam1z+RzY/1tHpk1GnYr6ILvqsKug7ehyr0Y+nn+J/0yMaNvE/6ZGM3PSX2CSBIEB6Xg9PmeWl3PfcK0ka647bnjfC0edRfosH0jhWm+Bc27PJyWuOXtFaXmSyjVRw9QSk1u2dWnSLlyibSi4xfVPBjHe3OqaNNHC2L/o8cdDVTVsmXeWmuh22mnC1mmjKEotbYPE8SpULGl6n0HiLjCEmeE4m8yk/cb1Wa41mxRzYZfYtmZZ/WZ2wy2jdp5fDsXmHTTxsbISTwddIbiZr4fCzWZNZYlFpGKrDJdSqXUJ2bsq5ssir47jZVGRKU1ympEU3TZn5viWSdrKM/Gi9R2NO1hGyEvfBztPLY2QexiwTteYnI1j+JnTsezORrJfGVWSb6kGxWS6lLnuXRVyHzFPORcxplc5Cckyh2EJW4EgvciLkZZW+5B3F6q1uaIuz1MUruwvM9y9TTf5nuJ2L1MSt9xO0vU02eYHOYvN9xq0dRt59xN5M8Z+5LnJpqG1ll1aM6eZGiDCxeuiIzYJkJvqRpk1MstmKw0Xy3Zkk9zrjGLST3NFLMppp6FsTbZX2Lk1gzwfQuycrBG1mWxl1rMtjLIbRlISZXJiTOml2u5h8xSpMfN7jRtdzBzZKubbqNSJpey3mHzbFPM/UOYaXstk9iqbE5epCTLIlqEnuQ2JSIlZSr+uvmeu4KsU5PJVfXXzPWcJl+w29Drxe3Pk9MWvsctRIhBkdY8amQoTRxz9umPpcn0NFUtjIpFlc0SFjoUy3wyGshhZKq7MNGuzFlZ0nmaZ9OPYUtbl9y5ZNFL6mG06+psqXQyVvc2UvoZVoXQMbjT2Qs7jSJxRbWtiqLLoMgV3Q59/U6F2OU59zKOR9I9xrUe5gSkPDJ4dG76R7h9I9zEk+4NMai+Wt3+5XO7Pcz4ZFp9y6h5OyWcmdvLLJplXcqGiaIokirA+hAn2IdypU4GmHQzQNMOhzyawWQ6o6GnXQ58Opv08lsYM/ToVoVsUFclsSm0bjw5Xyx2QzkonDc2tJorlE1KsrE47mvTPCRFw9hxTi0X21MnUotxg31ajZb7HDhZj2JPUNLC6nO4ba7O3qOKrT1vleZPojj26yy+blY8sySblLMnlscVgsxkYubQ7M9Bx65ZVHYsTeOhZFmSzmS7nX8N4lq1OXRdDhyR0eEXeVLC9cksdJX0mvVuMVhk1rG1uzgaTVqdazLc0PURit2jhcHTbpWat42+88zreMLz5QhLZMXG+Lx0ujmq3mb2R4X6XLmcpN5byZvF2jNr2U+KtLeRyuKcVflSw/Y4NmveOrMN+olY9+hrD+fV3WbWrTz55Sk3vk6NMm0tzk6N7P1ydWjoj0VcV7fwmOP9aXzNb6GTOdUjNdY7FXQd31RVdB2r4WcK9OPpweJf0qMaNnEl+1RkRqekvsYGuoMaW4HtvBdfmKOFsj6lwulRrimfPvBlPk6WvK3lufSuHuPIvkcMo82V8uhzquGMHO1VjlJzi8Y6myz4oPc4fE9R5UHFd9jnpmuxpeIwSSn6djRZr61F4Z416ppL4txrVvvLJuRNujxTVucZPOx5HWXKUmjr6m7NUt9sHnZtNsl8M1TbLcy2+qNkoZ7Ga2PLk1hkiFU8M0xsxuZIPBbzLGGemZC+WofqZNRZnO+4rJdTHdZuX2QpvcgnuVysIuYkVpUhOWSiM8sm5HSRBNopT/aIJzK655sRdDq6d9DbB/CjnUvoa4S26nLITuexxdXL42dW6Xws4upfxMxFZrJbsolIla8GeUtzrIVbzic8lfMRciWJpZKWxnnYSm9jPNmsYCywr59yMmR7nSQW8wcxCI2FPmByZHAMBue5KMt9imXUnAI0wZbkph0RbFZZmxqJx6miDKIR3L4JmaqzKK7ZbMkyi17dTKsd7zJmZvdl9nUpa3OsYpLqaquxmitzXUthUXQ2LVsiMETxsYoz3PBls7mq5bmWaLiqiXUSJyjv0DlNmkRj5R4BpEeR8oY3BpEY3H3DlC6RbIss5SElsBW+gksdyTEwhweJI9Jwe5cmMnm49TocPvdVi9DWF1WcpuN/FKmredIxRkd1xjqKfsORqdNKqT22Lnj9mGX0gpE1JlKJo5ttMbPU2ae1NNM5sXgtrnyyyWVmxLXLEuZGPn3N1zUovPc50lyyaLlCVbCW5qpmYoM01MxWm1WbdReZ6so5thORRqjaWxtMKkWRkRWq23YxWzJzlsZLJbhFX0b2D6N7HV8tB5S9Dz9q9XVy/o/sL6P7HV8tegnWvQdjq5X0f2K50Y7HXlWsdCi2tYZZalxcS6vBmksM6WpjjJz7Op2xrlUV1JEYkjSwEH1JkO+5UqcOxph0M8eqNMOiOeTWCa6o1UyMq9y2DSMxc/ToVT7lrkYoWYLfMN6eHP20ZyS5dimEy5S26BguUTh7FqewNrBYKXEjylkmQkwIpbkklkg2OL3zkIuSJJbFallkshrE5EYWOueUwbK5P1Dti6un4i4Y3LLeMNR6nDbK5vYnVrazX6ueqs5pvZdEYZSJz2KJs1IiuT3I9AfUTKNmhe7Ovp+iOPonuzsabojNbwXT6GNf1pGyZjX9aXzMOrtU9Cdq+EVC+EssXwnnyejH087xRYsRjSN/Fli1GHsanovsDj9ZfMWNxx6plR9J8O2JV1LPRI91oLf2a36HzbgGo/Zw9cHsdHqfhXxHnyy8vPnHpHblYb2PK+I9dGq+NcXu92/Q6UtXFQfNI8F4h1crOIOUXt2GPmueTrx1Ck+pohZt1POaPUt9ToR1KS6nboy26q9xg0u+xzZT+LfYdt/PnLM7sy+pM8PCNLnsVTWepWp7jdqOWtCm1cuWjPO7Hcv1FicWcm2zDe53wmxpnbnO5kts6lLuyUWWHaRVrse+4vM9TNzdSLn7mtDYrMEndt1MPORdnuaiNNlvuOizMzBKfuW6Sfxlo71Evc1wlsc3Ty6G6DeDjkJWy+BnIveZM6lzxBnJu6s5xqMlplm9zVYZLOp2hRkQkxcwRJ9yia3L/sKp9RBQ1l5IsskRwdIBEkhRJpAQYMm0QYFb6k4dSMuo6+oGmvoaIooqNVfYxWonGJNLBKEdhyi0Z21pXJ7Ge/oXyM93UkSs092VuPsWSQjpERjHc01R6FMPrGivsSi+K9STQokuxztZZbVuUTiabOpTLoajSlxFy7lmAwa2qHKPlLMDwNmlXKHKW47sWPYmzSvlDlRbhBhDZpS4kJRNDj6FMzUpYzyWGQZZZ1K2aYEepfX2KYmitdBVjrcO1ThhSex2HXDU1/YebqjjGDq6LUSraT6Gsc/qsZYfinU6OVTbS2MvK0z1MFDU19snK1+hlVLmS2GWP3DHL6rmJCbLXAHDBz23o4PMSjUQ3yiyKxNL1PR6TgynQpTjzNouXJMZ5XDjud8PKxRfXszdxLQ/RrViOMmeEDMyl8xbjcbqluRwaHD2F5ZdsqkicUTVfqWRq2JtWeecGS3qdK2tpGK2HURHVwGCeAwjzPZtDCwJpFjWSLQFM0UWrZmqS2M9vRlSuTql1ObZ1Z1NUupzLep3xcclcSXQSJG1hEH1LCt7ZDNWQ7GmHQzQNMOhjJrBMaeBegm9zMay9LYy9yyM++TNz4H5h1jx5RsjYXQtOcrPcnGwaZ6ukrd+pPzDnq0auGk6trmVykUebnuR8waTS9y3Gpmfn6klMM6a4PYnkzVy3LOYiyJyZHuLINldYT6lVjLJMqmw2ps7mabLrHsZ5vcqI53AWdySA06Lqzs6Z7HI0a3Z16FsjNbwXWPYxL+tx+ZsnujDJ41KfuYdXoKOhO3oUaefwlk5bYPPXox9OLxZfHHBg+Zv4n9eJhwanovskSjs0JD7hXouF3OEINdUeh03EMJbnjuH24STZ1qrElszhnx7rz5+3d1OvlOGE3g8/xOfNKL7l0rvh6nO1VnNJHTh49VyyadLN8prVjx1OZpptGtWHq05tDsx3Knbh9Sqywy32YjsS47HQ87JCV2O5hqtzHfqOczjcGl1t+3UwaizLyiVks53Mtm7OmGOhGcyvmcmScdxwh8R1QmnghJNGtx26EJQM7GX5kJZRplWUzgalFLexfo/rfaQ5PU1aOvfJbR0tN0Ruj0MtMcJGlN4OOVENQ/gZy7Tpah/CznWGYsZrDLbsbJGW9HWKzZ3GupHuNFrKa2RCxE1gJLYyM8kRLGsEWjcoIk0RityaRasRZGSJvqKQgofUlX1FLqOBUaqzVVu1sZKzXQYrUbK1sEkEXsgmznWlFmNzHczVbLGTFY9y4xKrYg7hsdEOPU019jPFbmiBMiro5JN7EEwk9jmzFc+rKWWTIM1GkRoO4woXsPv0AkFRaEyYgI46h2JD3Ag0ymZfIos7lhWazqVS6ls+pU+p0c0qzXUZYdUaquxK1Guvsa61sZa+xqr6GStuk1Dqmt9jsrk1FXzR5xHQ4dqOSXK3sdMMvqueWP2z6vTuqx7bGeUdj0WqqVtee5xJwak0+xnLHVXG7jHy4si36n0jg3l+RB4zlHzyyKPeeHpqejqfseP+r/AM+H0f4NXPVc3xpTFW0uEcRaZ5quGOh7bxhTnQ1WL914PGw6l/my7YM/3YdeW6NR2FylnYMHoeJFQyWwiEUW1oCm6GxguhudO1bGG5blVrGCHg8z1F2EyXfciwqqfQz2mmZmt7liVy9X0Zy7up1dWupyrup2xcskESRFEkdEgIPqWEJdQZJQ6mmHQzwNMOhzyXFNLJCRJCmSe2svSqRFvBN47lLe52jzX2mpbElL3K10HkItVg+cqyLmCaaFP3GplGSUXkrOl6kTg8lMItmmutkXSyGxbFDrqZfCrYzskVKI1F+hqVXsNVE7NaZHBkJ1vJ0PKIulDsOTOplUqd+h2JUddiP0f2Hccj6Pv0Jxp9jqfRx/Rydxn0VK32OjXXhdA0tKWdjYobdDNyaxYbVg583i/wC06mpWDk2/1j7Surr0T2RdOexm0/Qua2OOTvh6c3XvM0ZTVrV8aM2BGywA8AksgTrk4tNG+nUPCXcwxRfX2N4yV5+RrdzaKnlvLBIeDpJI4JV5RcpsritiaWxUOUmUzy2XOPqRcSChJqRL+8s5Q5RVUyRS4Gtx9iLghBmUNyyFe5byllcUQVeX7B5fqalFNCaM2oyTr9jPOvL6G+cdilxLKrH5XsbdJWklsJw2NWmh0LaNNcNibWCcEsBPocbUY9T9U58zdquhifcuNVTNbdDJejdNbGS5HeKxtbgluOWzHFbipUooclt0HFEmYRmktyGC2xbkDcCityaIpbliWTTSDISLZRa3INAUzQR65JSW4RXqVFtZto6IxV9UjfStkZpGiPQjPoS7Fc31OVbZ7njJjk9y/US3ZmkbxiUNizuAGkTh1NEDPAviSlWpik9hoUuhzZVN9SDJSIs01AiWNxLuP5laNdSQkMgQfMYAAdAACM/qmezoaJdDNYWJWezqVMtn1Kn1OjFTh1NVPUyw6mqnqiVY2VmmHQyVs1QeTK1YWQk4yTRWmTj0CO7o7fMpSfUxa+vlsb7MOHWYymy/XR5q8+h09xiTVce49h4Qs5tFFemx4+09J4OsSrms9JHk/pm8Ht/iy1yx6PxDX5vCLV3jueBisM+gcQthLQ3RbX1TwEmud46HL+Tcxsej/wCjq5SproIfYSe57HzU0XQKEy6D9QFd0MF3U3W9DDd1CtiJCQ0eZ6wRZN7kJAVz6Ga3oapma3oWJXK1fc5V31jrazucq5bnbFyyVokiKJm0gIvqSIy6lMk4dTTDojPDqaaznkuCaITWxNbELDMby9KJlTLJ+5Wd8Xlvs4khR6EhUIBkoVuXUCMYtmmqlstpp9jbTSZuQqpoNlVCLaqtlk1V1pHO5CmFKWC6NRcor0JqJnYq8sarLgyibFPILkLW0J4RNqrVYvK9izmQ+ddxsVqtehJVrHYHNZ3LItP0IidFay9iyUdidDTbxgdzWBK3i5es7nGs/rC+Z2NW+px5/wBOjri6OtQtkXyWxTp+hpXQ45PRh6cvXxxJGXCN/EFujFgkrekcCwTwLuNpUol0CmJZBnXB5+Voi9iSZSpElI6uC+PYnHBTGROMtskFoEFIeSGjwgwGRoCDQicl0INlAkTgiGSyvpkgmvceCKJozYKbFsV4NE1kqkgiD67mujokZH1Nmn6IlVpTIze25LYqm+qOdRl1T2MUupq1LM0l1NYNRXIzW75NMjNb0O0GSfUIDn1ZGHUtSrUNiWCTOaKbSrGS6wqXU3AFiIEkaaDISLGVyAgxgwCLKupvq2RioW5ur2JVi3sUWdy59Ci3oc2mO/qUdy67qVHSMkAEkjSJVougVwW5bAzSpojJ7D7EZswitiG2RRpqJIaFFbDCpR7ks7kUiWCBMAfyAADA11DsBGfQzWdDTNbGexbMsKyz6lT6ltnUra3OjFSh1NNb6GaPU0VslWNdbNVbMlbWxphJGVXLqWLdFKluWxawgjTp5cs0zpTalDf0OPGeGjdVbmPUuNSxztSuWTRbwrWy0k5YezDWpNtoww2kxcd+KuOVxu47Ou4zOUHHme6MGksc1l9WY7Y56l2ieCTCYzw3nyZZ+3SfQjkbe2xBMjCxMurM8XuXQf3FBczDc9zZa9jDc9wOghorTJZPM9iRFiyJtAKbM1hfMotLEcvV9zlX9Tq6vqzk3dWdsXLJBdSXciupI2mJkX1JEWUqyBqrMtfU1V9Dnk1gmiFhYQs6GY1l6ZprcrwWzKztHly9mhgiyqGXuVDqr5mbqKemw6Kemx0KasI55ZCuqk1V1YSLa6y5Rwc7VQhHBYsIhOSRVKzdk9o0uaB2JGN2idvuNDW7CLs9zL5nuJ2F0NLtx3IO1+pllZ1K5WDqrZ5vuCt9zEp5Hzl6jarC2MzmqzfqWxt9WS4o62ntWWW2Tyjmaaxc3U1822ck03izarozkXPFyOtqN0zk3/0yOkdHW08tka09kc/TS6GxPZHDJ6cPTLrv3TJg16zfBlMOhYItE8BgqWK+g1LApFMpY7nbB5eVoVhJTMangmp7nV52yE9y6E9jBGePmXRn03GlbVJElJGRWe+5OM8ksGnJJNYKIvJPOwNptkJA3sRzkKkmWwexnyy6hZ3ZKi6MXJ7IvjV6kqY9DQ4mLU2yzhhGW2LTN011MtnVkgytbo10PCRkk/jNFbLVa87FVj2BPYUu5zqMV73KWW39SjJrFpGfQz2miXQzW9DtEZbMZIJ7js7kI9TWir4sZCL9yRixEJ9Ct9S9ohy7llEESRLkJcpdqrZCRbKJVJbssEXjIshjcF1KNNCNkNkZKVsjXDoZqpsz3PCLsvBmufUzBlmyBKQjaDuNCHEKtity2K2K4Fq6IzUHYqmWvp0Kp9TKIADBdTTUSQ0CXsSChYJISQ8ECYhsCqEMEtyWCCua2M9nRmqxbGa1bGolZLOpUXWLcqwbYoXqXQl3KUicegI1wkXRnjuYoyLFMml22qz3Jqwwqz3JeYTRtujb7l9d+Dlq33Jq3bqNDq2WKccGKWIyIQv7ZHOWVnKNybZWzSa6BS+WWCcVzQT9iq3NbTM5Nzy2+ZsR8wyeb7kfN9zOh0I2F0LDmRtLoW7dQNltiwYrJZYWW5RmnYIOwmPJFEkeZ6hkH1GhBUJFFnQvkUW9ylczV9zk3fWOtrOrOTf9Y7YuOSCJEV1JG0hoiyRFiFTr6o11mSvqsmuoxk1gsIyWSS6k4xyYnhvL0yzgVcjOl5WexGVHsdZk8mXthjHL6GzT19CyvT7mumpIXJE6K+mxuqhsV1QxjY1QWEcrQ4xwskLJjsmjLbP+JJArJb9SttkXLLISn0NSCTkLJDmE5GtCzmIymVuRHmXruXQm5bkHIHIjKQ0HzMM+pAWepRapYBTx3KWxJjQ6Gls+I3qexyNLL4zowey3MWN4i55RzNR/TI6VnQ5upX7VFjpW6h9DZF7Iw0djbDojlk74elGq7Gc06rsZzk7AMDQdtwM9uxnmzVcjHazvg8vMg5JMakVSe5OJ208q+LLIyKops7XDPDnGeJR5tDwzWXx/tRqePv6C2QjnRky6D7npIeAePQ5HqdPp9Mpb5v1NccfNc2S2rwg0pfSOMcNqkn9WMpzb+6ODN5MZ9tTG15pTJqWT1UfCvCYTat4/KSSzmrSvd+m7RdXwHw/FJvWcSseN0qox/mzN5cWpx5PHuQlI95Hg/huLz5HErFj962Mf7kOPDeARTcOE6iT7KepeP4Iz82K/HXh645Zprie309HCaunAqpSf9q6bN1cdBGtcnANGn6uU3/M53mlX4q8JVLHdGhSTPZ2XUKSdfBOHxf8AsN/zJw1mzS4Pw3mffyv/ALmbySp8V/XhJvZ4MVzxnDPqEdWlBJ8J4a9uvkFb1U0m1wrhmMf/AJdCckX4/wDr5O5fGaq93se/lPUSt5o6Hh8Us9NPE2aPU6iiGJaDh8pP956dGvlPi/6+eKLx0ZXZLCPptnFtRFtrh/DemP6sjHZrtQ/rcN4Y0/8AV0Y77Pj/AOvmNr5pFfKfTatRfGxuXDeGyT6Z062Nj4nCEXF8B4RKWOroNTk0vx18ll9Uy29z65dxDTy5ebw9wltd1S1/MrV/DW5O3w1wyTfopL+Zuc0T46+O2Rb6FTWGfaFLgHlZs8K6Jyi8/DZNZ+e5G6HhG2af+C0Ip/2dRNGpzwvFXxxEkfaNPoPAlksW8Curz15b5PH8TraXwp+jvWYxRqqW+3nNC8sZ+OvgkdySh7H6R0n6I/A3Ea+bTariFbS3auT/AL0aK/0AcB1EW9NxzWx/2oRl+RqXfpmyx+aVDPYcoH6Ru/8AZzqaX0bxA3/t0fkzmar/ANnPiib+jcZ0k125q5I15Tb8+TizPNH3LXf+z54qqTent0F+3RWOOfvR43jP6KPF/C+Z38G1Eox/eq+NfwLDb520KP1kbuJcO1Wgt8vWaa6ifpZBx/vMlcfiyaVqq6F8em5VWWmKob6ma15L5vYyze5FquRB7MnIhI1GQhr3FnA4vc0L4Fi6FcCxGKBlU3uWPcqmyREe40nkS6k4lWJIkJIlj3KoXUfcEMjSLQhvqADityWPYI9SYFU0UWRyaZrYomvYRGOyBU44Nc4kORG9ss6h9w+U0+WHll2aZh9y/wAsXJ1GzSrcC1w9hcg2aV5fqPmZPkDkBpBSaedzTCWUinkLILCLKljr6FKdK9UV8Rhy1N+hPhLzGUX6mjX181E/kcsr5dscfDgeZtsxeZ7lT6iwdNOTQrfctjb7mPcabJo22St9ymU9+pVn1ItjRt6lEkRRNHkesCY0JhUJFFpokUWlHL1fc5F/1jr6zucm/qdsHHJWupJEY9yRtIkRkyRXLqCrIdTVUZazVV0MZNYLV1NVUc42Mq6m/S42OVreXpbXXknKo00wyi7yyTJ5cvbFGrBdCvGC9VexNRSNbRCEcDnLCJtbFFucBFFlnXczznknb3MljNyCTmJyz3KnIXMb0LkyM5FbkRb9RoScg5t8FTkCe5dC1sEV8w+YCbeCMpbkHIg5PsNCbfqwyQzuJyA1aWXx9TqU9EcfSP4zr0fVM5N4pz6M52p/pUdKfQ5ur/pESOn01UdjZDojHR2NkOhyyd+NVqexSXajoik5OwHgEhpEGe4xXG65YMN/U78bzczOupbAob3JxlhnoeR+i/8A2ZvDfhziPDeJ8S4zXTdra7lTUrcNVR5U+ZJ93l7+x9O4x+j67XRm+F+IkoPpXOGUvti/5H5m/RB4gfDPEMtBOxw0/EI+VnOMWfuP7ctfafQ/E/iDjPBqktO7OVRcW1NrHucstb1Y64TxuO9xX9EfiOUuanUaHVP2ucW/vRwNV+i/xRp3GX6tdnN/2VsJfzPnXEPHHHdTpbtPPX6hxsllydj5l6YfbqcteLfEVVzthxjXKzl5ObzpZ5fTqZ6RqPqy8AeIKsqzg+ryll4jn+4ol4c4jRnzOG6tNPG9Muv3HyafiXj1s5O3i+vk5LDk75Za+8nHxJxuKilxXXfD0/byyv4mLxtzT6k+Fayu3lnotRF+jql+Rojw23CzRZH5wZ8xo8Y+JKbHOrjnEFJ9X58n/MnLxp4mnqa758c4hK2tcsZO57L5ZwT4x9Plo3HH7KSf+ySnXKNafJKK6ZwfNf8AD3xU5N/rzWZffmILxz4og21xjUyysfFh/wAidF0+s06RSry4tv5D+jQSy0sHymPjzxUlFLi9uEsfUj+RZp/HfiWmfOuIeZLOf2lUJL7sE6HXf2+pSphlYSB0QeySPm136SPE1y5LLdHKOMLGmin/AARPSfpE8SVUeTCWjaaw5S08W/vM9dHR9J+jQxjlQ/o0Vu0sI+cy8e+IpSTlZpc+1CB+O/EfluLnpXnv5CC/HX0GWlhN5S2EtHFrONjwdXjfxFhJy0yWP+xQ/wDDfxBFNOen5X/3KJvS/Fa9tdpopLoiP0WEsvB4HW+NePX0qqU6IxXeNKTFV4049GCh51CWMZ8mP5Bfj/691PRwk8pJFdmkgl0SR5BeN+NxcP29Hw9P2EP47CfjnjXxqV1DUu/kQ2/gTyfH/wBeqnpotYS6/wATNHQc1eYxbw+yyeeXjXjKUVG+nC9KY/kFPjPjlVrnDX8qlnKVccb+2CeY1MJ+u/Lh8021CSa9iC0l6fw1zyvRHlr+P8Xtk8cU1G7y8SwVvifF5rl/WmseV2sY3U+N9D4LrOI6Oxquu5xb6KLPofhrjetVH7aEq8P9/bJ+dZR4nak58R1bXvbL8yNXDtTY35movkuuXY2amej4dv2Tw7jNEaIyu1NUWllpzSNlfiThSebOI6SPzuiv5n41o4Y8tSnOT6byZ0IcHjCCb3N/5Omf8Xf2/XOo8Z+G9NXz38b4fBf/AFos89xD9L3hDTtwq11mrn6UUya+94R+dtHwrT2RcLIt7bM9FwzwvoVTCyWZQabcH9pnL+yrP5J9u5+kH9J3BvEvCb+HR8Mu+N0ZRjdqZKLrf9pYTaa69UfmiEVzvle2dj6V40t03DeHa23S8yhqsUaeLa2W/NJfZ/ej5tTHCPTw5XKbrhy4Y43UaILYk+gRQSexuuaq2Wxnk9yVst2U5EEmVyZJsrkyyAb9xxe/XchncIPc2jZB7FhTB9C1M51A9kUze5bJ7Geb3EDTJxZRknGRdK0RfQsUjMpE1IKvygbRVzBzEVY8AivmHzBFq6kkypS9SSkF2lLoVNFjlsQYFcoiUNywO5URURuPYsSHgiqeUXIX8ocqCKOQXIaOUOUDPyegKBo5SShnsXas3l7kow23NHJ7ByjaLuF7XNeqOlfDNUk+6Odo8R1Eex2Gk4mM67cfp5CdeLJRx0YvL36G/WVcmpnhe5VyG5l4cspqsvIHJ7Gvyw5C7TTG6w5DX5YvL6jZp2kSIoZ5XqTYpbi7sT6lVGRTYXSKLOhSubrO5yL1uzr6zuci7qzrg45K49yaIImbSGQl1JlcupCp19jXUZYdTXVuYyawWdzZppYwYy+l9DnY3l6djT2dDSpI5lM8YNUJmNPNfbUpIbkZ1Iti0X0ycn3KpvKLHuiuRZUZrUjLZA6EoJlE68nSUYHDqR5cG11+xF1muwycjYOBsVXoDqL2GB1kHHG5ulWVyr9i9hjeUyLbyaZVlcq9yyijPqGdicoNMi4lEWxL5k1DcarYE9I/jOxQ/hRydNF851aFhbmMmsV8+hztX/SI6Euhz9V/SIkdWih9DZDoY6Oxsgcs3fjQv6IpZdf0RUji7BIk0C6jwFZ716nOv6nS1BzNQd+N5uZklLDHzldj+ISe56Y8daabJQthOEnGcXlNPdP1P0fW4+KvBOg4vGPPZfXyXRis4sjtL+Kz9p+bI9D77/7NvEFq+Gca4Hc8qtx1dS9M/DL+6P3mM54axuq+Y+IuGvh+tlDdwe6Zx8rLPr/6TOAuiybknyyk3HbqfIb4OqyUWsNGI6bVyiskotIg5Z+ZHmX2hdrdluicZJ9MFCmNPD2JpZV8cdyaUWZ+ddxqaWCaWVp2JwwtjNCXuTjL03ZFlbIKPsWVSSk8rbsZYSx9YtU/QxY6TJuVkXjZFlWJ2Rilt3ObzNPqa6pyhunuzFxa7OzLy1FfCslNygkklu3sZfpLSxJZJK2M5Ry8JbmNaa7Lb6oJY5dzm3wxPodKc011OdqJZnsaxS1U4kXDcksj6HRz2SikhpJbCbFlMmjsb2NGkscLV7sz5LacuyOPUlxamT0lKUsN9MdC2LxCUcpN9DNVbHEctLYsoaac+62Rwsd5WylNRjzL4jYrPhWdl0MEJtvr0LoSc8RMWNbdLhWJXNt5WT0+s1EdH4cnyvlt1DdcX69cnm+G1pShBdM7s1eMdfXpfJS+poNP5snnZya/PC+0zMe2RllrF8s/SDrVqeM16Op/sNFBVJf6fWT+/b7Dg1LCK52SvvnbN805ycm33bL4dj62M6zT5eV3drEiu1pLcsyZ9RLCYRktl8TIJinLcjk3pNrH0K5bZyPJGRU2ix1t5E0OrqBrr6FiKq+haYqCb29jLN7s0WdDNPqIIOW41IgxG1XRmT5zPkfMNLtoUx8/uZ+YFImjbTzj5zOpgpe40baVMmp+5lU/UkpbZ9CaXbRz7A5GdT9x86Gja7mGpFHMNSJoaFIkpmfmY+caGjnHze5nUySkQaE+o89CmMssmmFWoaZBsccvomBa8EWCUn2Y/Km/3WEEJcs4v0Z3K8SivkcN02f2Tt6OqyVMW12MZ+nXjcziVeL1Jd0ZeU63E6JckZY3TMS0030SGF8JnNVnUfYfKafotmew1pLPY1tnTK4Ii4G36Ha/QkuH3vol942aLKJZ3KeYal7nHTutyDZXze4c3qNLtJv1KLejJuXuVWS2ZYWufq31OTf1Opq3nJy7up1xcsla6kyKJG2YZCXUn3K59RFqyHY11dDJX2NVRjNrBai2rsVIuqW5zby9NVT7mqD6GatGhZI819rs7DU/UrW63YY6k0yuU/cXN95UtgchoW5E0VqWCafcoOXYPLJJ5Jp7EtEFBIUoLuWSaRW5e4lRVOK3KJQL5SRF4NbGdw33Iyh7GrCYciL2GGde5W6jfKBDkLMhi8vBLlXoaHAPLNdhDTVrzDpVwxEz6aGJnRrhsS1rFmsjhHN1X1zr3xOTrFixFjq0UdjZHsZNP0Rsh0OWb0cau/oiotv6IrRxdUktyRFdSRFZ9R8jm6iPU6dq6mK6GTvx15uVy5R+IIwNLryw5MdUenbx1XCJ9N/9n3XfQf0laGtvENZVZpn9seZfxij53CG56XwJqf1f4x4Jq28KrWVNv250n/DJLSP0p474TLWUtRWGsyzjsj83eL+HPR6xywuWXdH648UUy8vkhSrJPOG3hLbv7H5t/SjpZVXZsq8pyw0lvzPG7+Rz+3Wb0+Zt7dSHN1ySm8Mqe/c0LHJtbAplWfcFLD+0C/I+ZporTyxqW25NLKujLfYuhLGDNF7E1LHUljUrUp+pNN5yZc5XXYujJepixqVoqac1zdtzXXLK2OdF/FnJqqy5PGWZs03GuO7wTim3hdSqGcLZmqvljBNde5zrcVNTinuZ5tuWTTbJuXojOlie/oWFQy+uBSbfUsbTRU1yrGW/mWMUvmwi8IUmVJtNtdDTK5y6AtXXVOMZPfKM9tiim5PGCrhtXNqVddvl/CmLJpN+Xq63zpSkvkjTW3nd7GSM8J+v9xbXLu+hwsemNcJSi1lZz0wb9Hs4zmt3lJM5cbVGO/bpg26S9OMXLKfoYsaldmGojp9Dda1nki3n3PI+PuLS1PDb7l8MtXZCHTGYpZ/kju8YudXBpxgvry5eZenU8D4sm3XoqG3mPNN/adeDCb248+d1pxNP2NcVuZ6I4NMcJHsrxQ5PYw6me7NVsuWJzrnuyyCpvcaK0ya7G2UgkMUlsBDqWVLfJBIuqXQC6C2RYRSJ4MUVW9DNM0WmWfVlxEGCGBsIBg0AhhgEkAAGMdx4YBkMkdw3GlS5h8xBZZbCtsGyTZJZL4UF0aPYgyYfuCyuuTaqAdJNqx5ZOO5so0VmptVdMHKb7I954Y/R7dq5Rnqotp/u9iWjw3DtDqdddGvTVSnJvGyPcaL9Hur8mNl8ZSk19WJ9k8K+CdNonFqqKa9j6BpeCUwgk6109Djllb6dcZJ7flLXeHfoOefTyjj1RzJ0wj0SP1nxXwzpNTU1OqL+aPB8Y/R9orObloim+6M7s9rNPgcoxXTqR2PpvE/0eKDbqjJfJnA1PgnU1P4HNl7xrq8hJbM6OguXlJZ6G3UeFtdBPG/zRVpfD3EK2+ZJozlluNYTVZ+INTqbXYwxnstzr6rhWsjB5rysHBso19bf+LS2GH4cmttcZruWRkn0OTOesg99NMX0zUQ60TX2HRzd2rDe5voxg8tDikoNc9U/uNVXHK4r4oyS+RmrHO81eoecjlfSPcPpHua6nZ1fOQncvU5X0gT1HuOp2dR3L1KrLso57vz3IO73L1Oy3UWZMFjyyyyeShm4xTXUsRXHqSKsSIT6kl16kJfWBU6+qya6jJDqjXV0MZtYLkX09jP3Rop2OVbybakXpYRnrl09S5yI8uXs8r7ROSKpS36kXLc1o0tcvUM5KubJZHA0h53JqS2RW2hNkFql7k+cz82Fki5jQ0uZVOfuVOZXKeWJBOU8MFPcqbBGtDTGXTJZzLuZlIkpk0LpMg2R5tsMBoSSRNRyVrJNJ9wL9PH9psb4R2MGleLFk6KawmGsWfU9Djaz+kR2NTLqcbWf0iN4urVQtkbILYy6ZbI2Q6HLN341Oo6IqLtT0KM7nJ1SGRHkCNiyZrImmRVJI64PPysvJv0H5az0L0lkbiju8dVQgatO5VzjODxKL5l8yuKLYYXyIj9oanULU8K0mrknKN+nhNL1cop/zPhn6XdBKyMLLGq4KC3isvum3959a8M6p639HfALnlt6KqO3qopP+4+ZfpTrlPTWRk21KLgs932JlPLpjfD8/wBrXO/mVSZbfFwsab3TZQ+puKWRpkXs16EgJReCWfUrTJBVzediSeGyqLx1JmTaxPHcshNNlEW22i+CSXv6ma1Kui8o3aezEE1hM56eFh9DTpWnle5jJ0xrc5+6yOMtipRSXQT2RjTptbzb5ZVKfxGO++yqxykk6n37ocbfMWYvYsjO2uEuYhdNRhnv0KlKa6Mu5OfDZdIzOUmiSkoxy2O+qUqpqH1sbGinSctcZXPfsvQWkjjylLUX7xarj0T7m+jLtgvdFuoqipZ7ss0kfj5sbpFt3GdarpxltnuPzcJ5Znc1zJeqJJ5bRz06bX+a8LC3N+jtw25M5Ly3HHqb9EnKbXqSwleh1ddF/Ar7LG1ZVKLhjpJt4f8ABnzzxNiziMEv3a0j6NLT22eHdZZBpRqnCyWe6zjH3nzriy5+IWyS6YX8DXCzz+nNUcIl0RbKGCqeyZ6HlZ75dTBY8s0XyMstzeMKj7smiOCcUaRNA+gJDCIpfEaKylLLL61sZqrYrJJ9CMemwN9TNRTb1MzWWzRYQ5cs1FUYDlNKgPyzWxlwGDS6yLrfoBRgC514Fy4BpXsBJoMFNIMajzMeDRTXljYKqc4NdVPTYt09Rurp26GLkaZoUY7FioNkaiXJgztrTH5K9CVemlbZGEFmUnhI1YR3vB2ijqeKQlJZUWTY9x+jnwSpKFtleZPdto+28L8ORoqioVLp6B4I0NVWhqSiuiPdUVqMFhG8cdpbp5zT8LsqeeQ1qEo7OLR3cELa4yXRGukTdcK1KS+JHPv0sHk7OrrUcnI1M1DO5i4xuZOXqNBCSfQ5Wp4ZB/ur7jp6rWKOcyOVquJwhluSOOWDpMnOv4RW8/AjDbweCX9GvuNV/Ga45zIxX8erS+ssHPrXTsw6rg9eGvLRx7+B15f7NHR1PiSiLfNNGK3xNpe8kiyVLk5Oo4HXv+zWPkczUcDq3+BHd1HiPStdUcnV+INK08tFm03HA1fBKsv4EcLiXC41wk1HY9Hq+OaWWfiwcPiHE6LItKaSNyVLY+a+Yw8xkAOzCfOw52QQwJczDmYkthoAbfcMDwMKIoYIYUIhLqyaIS6hKnDqa6jJX1Rrq6GM2sFqLq3hIpJxeDm3k2Ql3JuZkU8MbsyWR5sva9z9xc+5n5vcOZsukaFIl5hniySY0i/n33YOZTzAm30Q0JuYm9iUKLLGsRe50NNw2UnlpszcsYutuXu+iZKKbPRQ4VjHwGung/M/qmPmxWY15qrTzm9otlr0dv8A2bPa0cI5IpRhj3N0eEfD9XJi88a6Pm89LbF7wkL6Nbn6jPpM+BOVe8XkpfA9tokv9ETo8BHTWP8AdY/ImusWe4lwdx2wFfB9/q5M/wCTDpXjqdLOcvqvBur4dZPpA9lTwN8q+HB09LwiMY7R3OWX9c+mpxvC6fg84tyksDv0cq0e/s4W1H6v3HJ1/D1FPYuH9G61008Dqoyi3k5Gq3sR6riulcMvGx5bVrFn2nuwy3Ctun6I1roY9O/hRsj0OeTvxqdV9Qzpl+q+oZ0YdUkS6kUPsRSl1INZ7GvTUOyXTJ1tPw1SSTSNTOYuHLNvPY3GoZR6O/gz5cxX8Dn3aCyvKwdceXHJ4rjY5uMD37Fs6ZQ6pkUn6G55ZfqL9ENq1H6MuEKTzyRsrx6Yskec/Sbp5S0EpJLEVnPyydH9A9ru/R6qs/0OrtX2NRl/Mj+kuqVnB7o9OWefTYuTeL8w8TqlDUybhyxn8UcdGsvdGCWz9zt+IGpa6cU21D4VntFdEceaNRpW90RyiWMEcPsFP5ko7EWvQcc4CJt7k0ubfoVbN9CxNkFsdkWQe5TFtothF9zNai6LTWO5fQ3GXv2M8Xy9C+r66M10jYp7dNx2b15IR3NMHiCT3OdbjHJKUcSWcmZ1fR251rMH1j6fI32R3bwLZQaaCVTCUZx5luizzoeXzRexmi4OcnU8J7NepXhQTi3syjXXcms98l9l/mSS6HPzHljutidc5ueXHZ9xYsrXcnyLPV9CVDlDLcdy2jEsNrml29jS4RUU58qM3L6WY78q61zwjP8AgWcj64wTcVCO+yHJKyDWduhNpo6tPK1RcWs9Tq8O0U5XJSwt+uTHV+zUFHO3R5OzoZ8sll5z6mMrdOmGMeg1lVek8F6yGc87jl/+LZHyO+XPdZLPWTZ9Y8QXKHgu5JbTsil9mfyPkWe76m/5vVrn/T7kElsZL3hM1Texi1Dyel5axWblfLk0OOQVfc6Soo5PYfK0aVWNw9htGXAMvlX3aIODJsQitzRBEIRaZbFC0MjJk31KpmRF7saRDO5dDr7FWJxiTUBwRakTYpda9BeWvQ0YDBdjM616EXVnsanEXIXYySq9iLqNvIJwGxiVO5ror6bDUN+hpphgWi6mvpsbaoFFSx8jRGWEc2jliKKLLFkLrDJZMQXO33PYeBbFC5S9WeEcj1fhG1wcWi0j9P8Ag/ikY6atOS6H0HRamu6tYks4Pz5wHiMq6otNo9Po/E1tGMTwaxz0uWD7K2l3Mup1VVUHzSR8vu8aaiMcKw89xLxnfLKlazXyMda+n8R4vVDmTksHleJ8dqivrL7z5nxDxZa21Kzb5nmeIeJpyz8eETe2pNPpHEPEEHn40jzfEvEEY5+JY+Z4DXeI247SPN8R8QTmniW/zGjb3XEfEmG/jwvmcy7xEuV/H/E+caviVtks5Zjlq7Wt2x1ht7LiPiJqTxP7jl2eI5PueZnOU92yBesTbuX8ducvhmyifGb5reTOVv3FgaibabdbdN/Xl95nlfY+s395HAsYLoPlfoPkZu8gfkGOzrphcGPkZuVA/IJ2NMCgx8jN3kEZUjsaY8YEXWxwUS2LLtPSQ0QTJla2ERn1JrqQl1CVOHU10mSHU11HPJrBaHYBNmY3keRplbBNm5HmyWKSJ5RTFN9DXTpp2PaLFsjKrPcnBTk9kzraThMpYck2dzR8G6fDnPscM/6McW5ja8zp9DZZJZWx2dFwd7fC3k9VouDJYbidvR8LUV0PFyf2b9OmPG8xpeDbJuJ2NLwdKP1dz0mn4csLMdjraTQR642PLlz2tzB5Wrg/T4cs36XgyUk3E9ZVoopZwi6OnUc7HP5a31cCPC44Xwl9XDFjddDt8ixvgtrhFLqh8lOrkfq+PL9XYo/VkXn4T0DUfYglElzq6ees4XHO8UV18Lin9XueocIv5EFVHOTlc6dY48NBFY+Evq0CzsjqKEUy6iEWzMyq6jl2aJcuOU4PFNBFRey3Pb3KPK8HA4qoqL6YPRx1LHyzj+lSU0j53r1+3fzPqXiiPLGcony7X73y+Z9j+a7jlk0UbJI1IyUfVRqibydcFep+qZ0X6n6pnXQw6pDIofcivQcKpTUXg9PoNHzpPl2OJwCCsUEe94XpcRj3PDy8nW6YyjNDhsZVnP1XDIrKccnta9NmHQy6nSrH1csxhyVwyxfOtdwhJZUTkXcKnHomfTZ6BTb2MWp4ckniJ7OPnscrg9X+gCLr8N8W0839TVRmvtjj/wD5N/6Qq/pWklUoSUK+ayc89eXt/Eh+iGp0W8XqaxGdcJ4+Ta/mb/G8JLhlkEpPmyopdc+57ccu+O4xPF8vy74mg48W1KWcc2d/fc4kltuei8WUzq4paptyk9233yedm8Pc3L4aqsF0CXt1Eu5pDDGQ9R+gB+8vQtityC3JLZe5BOK+LKLFLf3K45SJma1Kt7FkZPO3qVrcnF4RmtSttffLLZWKutuXRLsVUrmy2WuOFiXc510jG9ZKx7Jpe5JWNp80o4+TL4VJS2e3uXSlXXH49/sCzTlTdcH8Lxl9iVkoRgu+S+2laiXM1yw7erILTZliKzFFRVRDZvHxe5fB7Yb3I+U1J4eJR/iKl+bJ7YkhaRuor1DzyShE0wonCXNZdzP0wU1WSi1GSxLs/U0pvOHuY01tY5ys2lul6k4PCeckals33J9nkIvok8x77bHY0s4prLwlg5WnWHn2N1GZWYbwpNI55eXbF2PFlyr8I0w+q3Jvp1wv/ufLsn0TxzZy+GtNFYyo5fzbSz/A+bKR14fGLzf0X/ZKT2Mtm/UveCtxO23nVJJlsYgo7lsVtuXsiKgNxLB4yTsM0oexFwNEkR5S9lUqG5JRLUssHEbRRKJVOOTU0miPKXYy8uOxOO2C/kH5ZdqhGWCfORlHBCT3ILudElIy8zGplGpSRLKMqn7klYiG2jYClWe41NFF8EXw7GaEky6MiWq0xZJy2KFInkioWMzzLpMrkslRTI9R4UWcHmZI9X4RWXH5irj7fTOGJqheuC12Si3uy7hVWaF8ijW1yhJ4Mx2rLq9RJRe55riurks77s62tk98nmuJtttFjDkazVyeW5HA1+tms7m/iM3HKPOa6byzcSs+p1U5vGWZXLPUi3lvJJbmmUWiPKWtBgIp5d+g+UtxsGPUCvkyCqNEEi2MES1qRj8lg6n6HThUm90OVK64J2XouVGBqlI1YQYOLszeSg8lGnAY9iLpldKKp1m2S2KbEVLHK1MTDZszpapHNu6nXFxyQiWLoVomjREiMiRGXULUodTZV2McOprqMZrguBLIE4rJiOmSDW3sW0aadstlsbNHopXSWU+U9JoOGKMVhGOTmmDz9d1x9Fw3pmOT0PD+FZx8J09FwvLi2j03DuHRSW2587m/prpjg5eg4OsRzA7+l4SkvqnZ0OhSS2OrRpVlHgy5bk7TFxKuHKKXwmzT8PSzlHYVKS7CbUV2MbaZKtKo9i+uKgwnastlSs5pBW3mXYrm8dil3NL0KpX9cs1EWzmsdTJPUuPcp1OoUY7Pc51mp5m98F0lrrLVtdWTjqvuOFLULIoazMsdjUxTb0sNTnvuWq9Y3eDi16nZIuruc2ZuK7dR3Lrkvotec5Oct49dxRudexz0u3UtsbTZxOItuEjXZfzLOUcbieoSi8vc74JXi/FNijTLPc+Y67+lk/c+geI7efmy8nz/AF39LL5n2P5vEcqvo+qjUuiMlD+FGqHQ65OuCvU/UM6NGp+oZ0c3U8EiKG2Qen8PTcHF7n0bhGoXLHLPmfA5/DHB7fhMnhNM+f8A0Y+WLXutNOM4roiyWnjJNnI0NksbvodKq/4d2eWWxn2ktFlbIov0SSex0qtQmkF04vudJkljR4BSo4xfHG1lLX3NFnjZSWhm3nbZYKvDU4w8Qaff6/NH70zoeLoOWmsi2llPdn1/5Mt8bzZzWT8teNouHFZ5bk8t7/M8xZhvK7nsP0gqP6yzFY2xt3a6njpLDS7M9U9CEo4w/QXcmRS3KyGtyWN8i7jzsgBIlGO7DKJwe3uFgaaJpPC6IS6k4rDM1qQ4ppl1dbbTfRb7EYxb37F8Nmt9jNajTR1XsW2yW3qZq3u1FNlts4rGXuc/t1+g57bojLDTb3QnJPuNP7ipsc2ItPZEtG1KEmmY9XYop79exVpbL1W64xwn0l6DSb8tUW5Ocl05tmX6aMJT5ls+5RCPJXGPZEW3F80G0/Yuk7Ojrly1qa7NNGmvDipb7nO08p3ZhZJNdUdaEUodd0jN8LPKEZY2aXUtW/QOWDznOfYHHlSe7zsY23I01SSS7HQ03xeWkm8yWTJpaq5SfNl43wd7h1EYKKhHqznllp1xlYPHkbH4b09t0FF88a0l6LJ86SZ9b/SdBR8H6d95aiKX/lkfKOXY3xZbxeX+iazQSHykkvvLEkdNuCrCQ9izkIuDwJkaQY0wa3Fg1tNGD6CfqL7xtdBiJYFgu00RJRItkoteo2aNR7ksIaaxkWS7aVWRWSmcdzQ+pFxLtNM3KJr16mhxWROA7Iz4Dcv5CPIXYryNPBLlBQGxODwXQe5TBF0FkEXwZZ22KolmewjQIv5EiMmUUyR63wbhuPzPJy6np/B08WL5kq4+32jgkOahfIWvoTT7h4fszQvkatfjlMx208fxCneR5Xiqw3jY9fxaxLODxfE5uUpdSxmx5biT+KW55vWt5Z6XiMJSb5YS+44Wp0l82+Wmx/8AhZqZRnTkvuNI2Lhusl009n/lLYcI1z6aaf3F7T9OtYESwjpR4Hr3j9hJF0PD3EJf9F/Enefq9Lfpx8A0d+PhjiDx8CRavCeuk+xPlx/V+LL8edi98l0Xueih4N1r6tfcaI+DNUlvN/cZvNj+tziy/Hm4TJOaaPSPwfqI9ZS+4U/Cd3dz+4z8uK/Fk5w8CRMCOPYGSEwquS2KLFszRLoUW9GUrm6rucy7qdTVexy7up1xcMla6k16kF1JI0kTIS6ktiMuojVSh1Rrqexkh1NdRnJcF2eh0uG6Z2yWVscxdUer4HTlR2PNy59I6+3b4Vw1OMdj0el4d9XKHwSlYimtz1Wn0yaTwfH5ea1mYsWh0CjjY61GnUMdC+mpRXQsk1hLB5Lbk6SSNGn5Ulg288YpHOqkoLL6hbqEi44m26duV7lEt85ZijqMt77CepWep10bXP67T6EHYov3M09VFtma27mlnJNK6FluehmkpOT3Kq7Nuu5c7MRWw9JWbVxfVvcwyi08JYR0ZZseSu2vl7CVmxzb4tbFdSUZZz0LdVNxzk5k9TjO51x8xHcqn8Ocm7RvfJ57TanmSyzrafUxSSyYylbjtO3C7Fampvdo5N+qlEhXrOVZb3M9abdTVWeXHocHiFyalvuWaviKlscXXaluLy0snbiwrNrgccl9Znhta82P3Z6ni9zk2m8nldX9Y+xwTUc1+n+qjZHsZNP9VGuHQuTtgr1H1DMjTqPqGZdDm6mJ9AZFlHU4Vc4Sisnu+DamEYx5nufPuHP4k/Q9JorsRzk83Pjtyyun0OjVRcdmkT+mcn1pHjqtdKpLEidnFG47s8XxVju9tVr1naRc9epLqfPnxVpN82MEYcabeHPBqcVO76Jw7ia0/FtHbzbQti38sns/FyjOMq85zF5R8LXFn1jM+0caX6y8PcM4tByxZRCUuV9cx3X959D+SXGWOOfmyvzj+kSElxJNRxDCcce54yW7wz2PjxW/rWdd3M44ytuh5KcGpbdj24+jSrAkstk5Ra7EMts0mikn26olFb5aAce4Q+jJR64EkxrZ+5CJ59CyEc7y+4hGO2X1LU2tn9hK0tjsiyC5pL3KV1Lam8rH3mK6RrVfKvhbIWxwt+/csjjHUqumkjMaqjeGd8/MzanXRj8MMuXoi62TcXlYRjhUrZNVrEF1ka05236Gm8zU2OU1iKOlFcqS6EaoKMMRWMEt1jINaT6rqV8uF1GnldhrdIirdK8SlulhZ3OnB5imntjqcuj+kxth9ToRxGMYp/JGa1iujJ7/AMSyLbkvZGat8zlJ9ng0UrMsv0MV0xdDQ/XnLPbPU9NwfdwT3z8J5jS7tLbd42PXcIjzTrXZ7I8/JXfBT+l6cYcB4Pp47eZbOxr2SS/mfKHDHc+kfphu5uN6DSRxjT6SLa9HJt/3YPAeW+yydOPxi8XPd5syg8lkEXeTN9IS+4a0137tU3/4Te3PqiooJJF0NHqZdNPY/wDwl8OF66a201n3Ge0a61zJR6leDt/qHiMltpZkoeGuJz6admpnD48vxwsElDY9FDwlxWX/AEGC6Pg3ijX9EPkn6Tiy/Hl+X1IuLfQ9VLwdxKPWszXeGOIVrLqf3FmcpeO/jzMluRbwduzgmqi/jrkvsKXwmxfWUvuOkrFwrlKexJTydH9VvO6ZbDhf+izR1rmJ5JHXjwvC6E48Mx2Ida4vLkOVnfXDUuxL9WrH1SeTrXm3B+glXJ9Is9J+rl/ZLqOHwTXNgvlZh5eaq0Oos+pVJmyvgOvs+rp5Hv8AhGk00cc0oo9XoadHhZsh95xy5Mp9O+H8+NnmvkFfhbiUv+gZpr8I8Sf/AEeD7npYaFLeUGb6q9A98wOV583X/Gw/XwSPg/iPdJF0PBevk0nt9h9/hp9DLpyZNNej0fTESf5GbX+Pg+AV+BNZJbza+w2Ufo71E8c05/cffatDpcbKJphptNFdIk+fM+DCPgX/AOG8s/FKZ0+D+BpaO7K58ZPtU6dOl9WJV5VK3UUZ+bL9anFh+PN8H4T5FaTN2p4f5keh14uEdlFFsHFrdF+atfHHjNT4eVrw4ZyUVeD6pSzKqL+w941DGyQRsUeyHyZJ1n48Y/BuncceRH7iifg2jp5UfuPeT1Cx0RTK3PVIltv2s1+PC/4G0pP9nH7iD8H1f2F9x7p2rvgJTjjsc939amnho+Eak94Itr8KUp71r7j1/MhOaz6Ddaebr8MUJ71x+4vh4ZoW/lxO/GxeqJTtXLuwm3n/ANQUQX1I/cVy4LQtuWP3HV1F273M6mpPruZtajlWcFo7xiUT4HS+yO60vUpm0jO614fl1dUSRBP7ySfqfXfNSE+gCfQKjPoZ59C+RRZ0KVz9V0Zy7+p1NV0OXf1Z1wcclSJp7FaJo2zEkKQ0KRGqlDqaajNDqaazOS4rovdHs/D+8Ynil1R63w9ZhRPH/TP9XWPpfA47RPV0YUFnY8jwSa5Y5Z6WNq5EfEzm6RulYpbInWljd7lGkrc95dOxs8pcqJjibZ7JdTn6q57nQuo2eWczUR5X8jpIiNdksZexVfOTy08GHUatxk4x+8o+kN/Wlk6zBW+ubzuy+c8pbnOrsys9EWVOVlvfBm46JXSpknjCNOG8cxVp4cqTx1NFliSON9qdcFFMqvkt12M9ur5OrMGs1qx9YdLTarWzTys7HB1MmptpmvW6yKi8dWcPV6l8ryz08eFc7W1atweDVRxBpLMjzlN7lLHVmh5Szk63jSZPRviHNFZYp62O+Geads5S64wR86ak+ZsnxL2dt6lzm99iGpnzQZzqL3zbk9Ra5Jo6YYapvbj8T3k8HndWvi3PSamHU4Ouj8R7+Oh6dfCjXEzadfCjTnBMnXBVqfqMyo06hrkZlRjTps+4mthrclgKs003D7ztaXUxwkzhwRoqcs7J5XoZykyceSaehVmVs9jPfY5fVfQy6fzpLHJN/YbFRfKO1Nn2ROepHDVrHbZJ7Nlcm0sp9DcuF62W601r/wDCJcE4nZtHSW/calxOt/GBaiS7s/RP6H9YuPfo3norJZs0dk6mu6T+KL/i/uPhVfhfjMn8OhsaPrv6AtHxLgvHNXpNfpp16XW07N9FOO6+9OR148sZkmWGWtvm/wClTh0qdarmsPmlXv7HzeSwnnqj9Dfpt4THGq+HllBeZHbq98v7j8+3xSl03O88eD3GeWOpHC3yskuXC233A0IShESreXvkm9iUegRFrHVDj27Mkt2WNZTx/EiyFFdRtZEs9iSi5LoRrR1Jylg3VV4iiuiCXrk1V1/E3zfJGMq6SEq1h5MV8sXPL2RvunFQzNpHL8t3ycpZUW+nqSGSpuWpk4wyq11l6muqpQjiKwkThWorCWEg6NpstrMmixh5yJ7vclJPG38SLW24hpHeK26BiWFhocs4xjqDzhIqJ1tx3b3OpS1bDmxhLqcnODp6Bp1yT3y8JGMm8WhV4SedupOhPHVPcnZywi5S+rFbkqnFtNYw+iOdu3WTTfoFGLWd8bfNntOAVu7W0VqOFtg8lpKsyqwsR+sz6T+jnQPVcXrsksxh8T+w8+fl1x9O9xXwHpuJcSt1mprUrJ4WWuySS/giiP6PdBDpTH7j6TJxSKZWxXZDqxdPBx8C6KPSmP3FtfgzRx60R+49tzqXoVyTfQdFljy9PhLRxf8AQw+42Q8M6Rf9FA7ajJPOWSbwupnovZyV4e0qX9HEcOAaVf8ARROl5nuTVm27L1h2rnLgmnXSuIPhGnivqL7jqQtXTOQnNY3HWHauPLhGne3lr7ii3gOnmv6OOPkdxcr7g8MupF3t5S/wxpZpp1Q+45uo8G6Waf7KP3HuJ/MrSz3EtiafN9R4EoknivBzb/AWFmOUfXPhWEyNkq0t4m5yWM3GPiup8F6ivPLn7jl6jw3raXtDKXsfd5Rpn+6Z7NDTasci+41Oap8cr8/36DVU/Wpl9xjsjZF7wkvsPv8AfwGixPMF9xy9T4T09ra8tGpzs3hfD5Ta6piVnqfXdV4GomniODk6jwEt+XY6zmxrF4rHznzWujaJR1Fkek5L7T1mr8FaiGXDODi6vw3rac4g9vY1M8KnTKMMddqI9Lppr3Jx41qq+l8/vM1/CtbDOa5fcYbNHqV9aEi6wrO8o9Bp/FOtqf8ASt/M6em8b6iGOaW54n6PavrKX3Aq37mbx4VqcmUfS9P4+lFLneToU+P4PHM8HyVL1FJtLqY+DGtTmyfY347ofWe5dT4y09mP2iyfE+Z+rJRusj0mzN/mxanPX33T+JtNJL9rHJ0Icd08ksTW/ufnqvX31rabNtPHdVWl8bMX+b8bnPPuP0BXxGuz6s0aI6qvG8kz4Tp/FupqWG8mteNb+ryjN4Movy419qlqq21uWRtg1s0z4xT42mn8TZ1tJ45qeOaeDN4soszxr6XbPfZFErJ+h5LT+MNNOKzYjp6bxBprkv2kTncMnSZR2VZN+oTnLbZmeniemmtpRNUdVp5LaUc/Mz1q9orrnJy3NHLKXUdc6m9pLJc7K0t8DSbY7KHJZRndEo7m92LL32KbbU30GllZ+R9+pRdCST7mlZb2Y5VuRNG35UGhAfVeFLIN4I9wyFhS6FFnctl0KLOjCVh1XQ5d509V0OZedcHLJSia6EESNspoUhJ+4NhbVkDTX0M0N+hpr6GMlxT9D1Ph9N8h5fG/Q9X4d35Op5f6J/q6x9G4FHMUemrr5nFY2PNcGzyxPUaaWcNHxrjbkvh06vhikuw1YzNzPGSEZOT6nWcd/E3Gu6zMWcLVylOUlHc6mqn8GE9znwi3LLaLOLK/SWxz7tFKcPRmVaJxbT+89A+Vx3S2MrgpT2Z1nHn+J2jFDTqMVk06WEYtNktRXhbMNPXnbLbJeDO/S98Y3OyKil0MN9+c77Gx0Ll3eWZ7dGp9XsZn8mdW8kcPiGoxlp9Di6nXqTe/Q9VfwaNy3exz7fDlPoenD+Wz25XPbyl2s8x7dfQpddlvZv5Hs9P4YoUk2ken4RwjQ08qnCL+aOnxXH0k8vlWm4dqHLMabJfKLN8uG6+UPh0l7+UGffuE6bhsUsV15+R6KnSaKUVywh9xnpk6zGPy9VwTik+mh1D/APAXLwtxq7DhobF8z9TV8P0+MquH3FsNDSv3I/cPjq9cX5cp8Gcecv6o182b4eBeOWbOiK+bP0v9FqS+pH7hfRq4r6q+4vx5LJi/Ncv0a8at+sq4/eUv9EHFb5ZndCP/AIT9NOMF0ghxUf7CNyZT7Xcfm+n9D2tWFPUtfKJsh+hq1/X1dn2JH6DcYeiyNRjjaKM2ZX7amc/HwJfoXra+PUXM01foV0axzTtkv9o+5ZXoiUVnsTpf1r5J+PjVH6GuFRfxQlL5tnQo/RHweDSemT+Z9WUe5NJJZb3L8f7T5Xzqj9F/Bq1to6/tRqh+j3hUF8OlqWP9E99GcWhTSkuqL8UYvJa8RHwbw6Cx5FX3FlfhfQxePJh9x6uVKb2+8g6op9kYvFGpm4VXh3RxX9FD7ixcD0kGv2UfuO4oRx6g4JLLQ+OHeufTwnTR3VcfuNFOlqptjOEUnF5TSLJza6LYr55NGpjMWbbXj/0scPldoHraq3bFcqlDGeZN4f8AeflLjej+i8Sup38tPNcvWL6H7W1lcdXo7NPcsxn09mfnD9J3he/Q8RsTpbhO2bomo4W+7i/t6fP3PR335ceuvD5NKOGV8vrsdCenaliSakiuWnzuuq+812Tqx8uQUcY6I1On36EVRJt9NnsXsmqpSJxy0/h2LfIcXumS5cexLk11URralh4TL661HLy236ix8SeepYnlmbWpE6nyvDZb5uEord9ku5nXxSwkbtNXGOJPeT74MWtRS9PKac7l8olcanHGOi7HRvliDX8jG9n1EpYrxuxqKSBxWc9xNpdcGksJ9NiDFzPG4pyzjsVDls8kJPpkbmn3E2sdSokdHhsksL3yc5tY6m/hjWZZ7Izl6aw9uq5JtN9GsJFmngnPPZFHMk1t26GvQQlbOKUcLucL4do7PDK+aDb/ALJ9q/R1oY6LhX0mccTu2XyPm/hfhNvEuIabS1x2lu3jt3Z9qjolRTCqv4YQjypHHzbtu3XhfZfH1M8rIt5ZB0vfchKnbqaZXK+EVlkY6yGcJmWWllPOGwq4dJzTyTdXUdD6VFrYy6i97tJmvT6BRWXguemrxhl1am5HCerks/CJa2fdM7T0MJdEiL4fBbNInWr3jlfTpLrsH0udn1cnUnw6vHYnVoqoPoh1p2jnUztkzTBSbwzTZTCP1QzGOPUnVe8VTpk453FXS8muNiezJpr5mujPdmWmy87FdmlTzk0W28rxsSXxrOUXrE7Vlq0kev8AeaoaeEY7rBRfa63szNdq5cudzOpF810JUV+qyVfRlls5UNba5PqXfS7ejzkSyrZY02xw+mSHkOf7qKFbJvM2zXp9TCKSbNbieWWzRKWzgvuM8uD1WZ5q19x23qKmum5RfqFj4TN0s28/qPD2nknmuP3HI1PhTTSz+yX3Hq/NsnPZE1VZJZaEP/68JLwVp7E/gX3GHUeAKnF8sT6O4z5sJblsaZy6mplkmo+L679H9iz5eTiajwNrYyfIm/sP0J9DcnusifD45eYL7jU5MozccX5s1HhHiNSf7N4+Rz7eB66t/FTLC9j9O2cO08liUF9xlu8P6a3rXHHyNTmyS4YvzLPh+ogviqkvsKnRNdYtfYfpO7wjo7E81I42r8DaSecVo3836z8b4HKL9MCawfZdZ+j2qSfIsbHB1n6PbYpuGS/NinxZPmv2iy18z2Wq8D62tbJ/ccrUeGOIVvamTXrg3OTGs3jyjhwlYn8MpL7TXXq9TWsq2X3llnDdVTtOqS+wotqsS3hJfYXeNTVjZXxvXQa5bpbG2rxVr6V/SZPOvmWSmU2upOmNXtY9rT451dX1nlmyr9IM8/G2fOpS5upBepm8OFWcuT61p/Hlc8c0kmdTTeMdLZjmnHJ8S8zA46hx6N/eYv8APj9NTmr9BabxLop4/aRR06eNaSbXxxPzbHiF8PqzkvtNEON6yDTjbL7zH+N+Vuc/7HGGKKcuhJL1PZ1efuiHyLNvkNJLqOifIocZNdCqVU5dEbuaKRJNMvQ7uNbo7p9Imd8Ivm+h6RNYLYP1ZuY6Ytebh4fufcmvD8u89z1CzjJNUSm8pmtMbedp8NKX15s2VeFa5dXt8zu16exNs1URnFLmTbNTFLk42m8L6dfWSOtpPDWjWE4LJv8AJ8xJptYOhpNMuXLk8m5hGe9ZavDWhwvhj9x0tJwPT1/0UV9xdp9M3JpSbZ1NLpJwSy3k18eN+mLnVen0jqium3oaldKuOOhcqElibeSf0CE1lSy16mfgw/Dvf1kWou5ur3LlOaz8W5qhpq4LfsWwoqe76F+Ofidqw1zsk8SkXSiuX62DZGiG/RoTpik21sT45+HasThlbOTFHSt78z+00yiopuKyUynJJPCRm4LMkJUf2pZLIUqOMEXdnvEq89NN5Sx3OdlalbeX4epXLbG+5l+lx/toHqerTMWVrbXGSxuxJww+ZnMnrsPd7FS10JS64MXau35kIx2IO302OVdrYqKw2UQ12zf2k1WpXoadTdBZhOSwdXRcevoS5ptnjo8Sz0Qvp8p52aM3FqZafU+H+Kk+VWSwd/R8cpuksWL7z4dXrLJS2zg20cT1FUk4OROrpMv194q1ddnRot85Y3aPkPD/ABRbU0pt/aep0PiamxLnml82ZtrU09snB9WgslFLY4Wn4pTf/R2I2PUQay55J2a6tkW5dgnNQ6lFWogugW2eZskybNLY2wfXBY5Lsc5wmpZS2+RfXKSjupCVbFjc3LZsUo2PdMlmXL9VkVOzf4WNimVsoLdkq79vif8AEp1EZTeGnkrr0snLdvBz3WtRsWqW/wARnv1TTbTRRdpZZ2b+4s0+iUtpfxHmmpCr1z/eZOeuz8jQuH1+qIWaOpLtsXVTcZFq3J9Sb1WFgvq0NcnskXrRUZ+JIklsXccuWpbniOcGfxHwOrxLwjlf7PVQfNXPHdHbelpUtsYCS8uElX36L3N4Xr7Zz/29PzD4t8I306myxckbVvKCjjP+kvY8NqdFbVa4OElNdup+mPGXD7NbpI2wg46mufX+0vRo+TcU0K1PnWwgoW1v4q31j7r2/Mty1TGbj5tZRdHEpVyx6pbCjBvdZPYToVbWY8uepBV1ODTrWc/EmifI1OJ5OOV16jzzPGM+x6Z6WE02owaxvlGOemjBbR37vHQsz2XDThy07msqLjjoyUNJJdVJv3O3GHLhYb+aJqvLThjPfIuadXJVEo4wnh9MIshGS+tn7joyjHbOz67FdnLyvP2E3tdOfblrEc++SpxfdF2W3v1E0ajKlrZZRWoproWyKlLZ5NRlHGE0iqZZKWxS+uc/YajNDwRl9VilIg5ZNMrI9UdXhFbsnLl+04ynvg9FwOPLpm4Qc7rHhLtj1OfJ4jph7dGFUPrKKeEkmzscH07lcsRysbGarRzumo45Yp5bfoj6h+jjwu77I6/WQxpq38Kf779Pkjy5Zb8PTJry9Z4G4THhOgWqth/jV8V16wj6HorbZNcxKcFPDz9iLFXX3LPWmLfO3OatlPKTFLnjlPO51uaqEcJNs5+ps5pNxiyWaWXZVSkv3WXxu5VujLXKbTxBldnnP9ySeSS6XW2+Oqy8dBTsy8825jhTNr4ub7iPlz5lu8F7p1jqU2OKy5Ebb8vZlMX8HLh5Ms4yct28FubMwanfKTxFNjU7YrOCvTThB77mid6s2itidl6s07ZyayNOU12TLFBZy1kjL4M4QmS2KbbJR6LclTK6fZEZTUt31+Qo6pV7LZjsaR1TsjnJj+m3wfKkdBzVm73yQnCC6xTMWtSM9Vlt8vjTN8NLGcMsyxlFPMVgnHUyWVkkv6tn42V6KCfRFlmnhFdEYIaqzmznHzLJ6rn/AHje5pjV2lfXDk2MPlLme/3lrsm++xW08NvY55Xbcml1VGd8lvkJ9dzHXO1PCexpqk0/ibyJVsaqqYxw8bFzsrjHGDK54W8upB8r3bOnbTn121qdTfYsi4dUjlWS8t5UupGF0pNb4XzJ8jXR07dXCuXZElrK5I504xl7lE4tZw3gd06OjO+E5b4RZCUeXY47ml33+YSvlFfW2J3Xo6NtjWeUpjJt5b3M9WphjMpbk5X1Z6kuSzFoc4qO6M05Rk/qEJampvGVhDqtg5ZxsTa6RdVU9pxX3FOp0WlcceWvuNV802lHKKpQTWZNjdHHs4DpL5P9lH7jBrvCGjnW/wBmvuPTJxrW7KbNVGWyfT3L2sTT5/b4Aotsb5cI5PEP0cJy/Y5R9SnqN0oLHuaIYdfM3llnLlC4Yvhev/R5qq03W3j1Zxr/AAfr602oNr5H6Bsuq354plCWm1D5ZQWDpOfJi8WL856jw/rqfrUsw2cPvh9aqS+w/TGq4NprY8yqT+w4ut8NUTWPJWH7G5/T+s/Bv0/PM63D60WiuXofcNV4I09zl8GDh6z9H8MtwTOk/oxY+DJ8kjNroicW3u1uZoyfqTVuFvls9bzNUUm8tMm4oyed7E4Tyt2yppcoRyySiupVzwW7bbF9IiovEclNL00/Uvg492YVqU19V7DeofVRw2VHWrlFLcvhbFbpdDhQvs5nvsWc9zWyeCys2O9DVxxukWq9yWVj7zg1ebn4spGvTxm3iT+E3Kzp29PqJR+s0zpU6yKSzhHnPJuTThtjoXVUX2TbTWV6m5Usey0uqSw3h+h1tHrVnMkmjxum08mkrL64P3Z2aqqYQj5uqil6qRuVzsd/VcRqS6JP3Mi4u45bivmjFX+r7G4vVJvO3Myeplw6iCXmRm+uwFlfFJW2txbwvU0S4m49sP3ObDV6eC8ymtNP1ZJ8Qg15lunXKvRk2adSPEZuvdL7CD4hbKL5YnNhxbT3SSr0zybqdRG2LzQq16NkNKZcRtj9Z4+RRqNfZZFKOU/cvu0UZtyhF4W+cCjbTFYnS5fNEVzK7dVKbzjBonXqZRyk0vU6nJp50c1a8uT6JLJPQ1+ZGSlOW3tgzcV2430bUvEk9vkXrT2OOJSOjZXbBS8uSS90Za7r0pZgpv2RzuKyqloW1mTyvmSr0Ky+uxRfrbotctTUmyyq3UuPNKXIjFkai6Wi5lt0QnpIRxnYlXqXFJSs5n6I1QvhZFc1e67+pm2NRm8qmP7uRvyobqA5Q5pZi8NEJ125XJBP3Od20X0iMJL4GvsL/pEZ45YoKqZyi+dInXpoprMkmZum4hKfM+iSRmsndzPy2zfZpqltzrJnno28NWpL2JtubaNDxXWaTEpz2R6zhfiiElHzJJv3PEx0km8WTzEsWn5HlNqK7mbjK6S19j4bxLTXqLclv2O/pZaeUc7Hwiji1mlxyWPKPRcL8R2tRdlu3dZMyWLfL69KdCwm0iSnSlthnjeH8a0dzh5lseZ+rO5DWabtNS+Re7PV05ThJ/DsSrnWvrNGOm2t9NyxrOZJInY0neq5JuLMq2zhPBfCUMb4LYwjKPwYJra+mVQc/UFW+boXQk65YbX2IdkovLSlkoqVMnu2V8kU3ljU3lpt5JSqx8T2+Zne19FCSjhJ7E3FS3jLJiudnmLkWV6lsfOhFtJJE2uk4tRfxbl0r6VHHLlmRXpZ58ZKvpVbykv4jZ1VcT08NUm4xw/lszwHiDwtOVk7qG67pPMcrZ+2f/7sfQY3tz2xGPuTs5b4qMopr1RPa+n594jweanidbg/VLZf/Y4Wr0N1ck41vKXVbpo/Q3GeCx1EW4QjP/SS3R47X8FWnhF3xrhU5YUoQcuV+67HLLeNdsbMnyP6NY8Tgu2cZ6mZ1zUnGaeerWOh9R1PhnMubTyob65jsvng5+p4HbXBxt00dt9vT1XqT5Wuj53OCTaeF8mVuK5cZXqd7imn0lHM1Ncy/dyeeuk5Z8qEse+x0mW3OzSPMlHD3xsZrpfC8sLI2d5JP2M9kc7SbZuRhVKWFu0yuVkevMic4QXVJmaxRW+EdIxSsuhjHMvvKnfDpzL7yucks7FNnL3SOkjFqx3R5vrdiM74/wBpfeZbFDHRFGI9kjcxYtapXxk8JpiVmfUojjsW1pyey2LpnayuW6ym1nGF1Z9D4JTKqiuHlYtnFNpLHKvc4nhjw7q9XfC3yJYi04preT7JI+8+Cv0ftRr1PG4OEXv5Ofim/wDS9F7Hm5s/qO/FjrzXN8DeFJcYvjfqk69BB/FN9bH6L8z7FVp9PXTCiiKhVBcsYx2SQVaequqNNEYwhFYiorCSIWVNfDGeH7HGTTrbtbDTVqSSlv7ls6a4r3MUdLc5c6sLFGXRzbZd6TX/AFphXWo4xkHp6+rijPicNuYz232RaTkydjTp1U1xWeVYFdCLWVFfYZ655guaT9imx2t7NqI7GmmMIYxJbklRF7rCMHNOMtk2/Ua1VynhxwvYnaL1aLqa11kUWVUcu8iUr65fXTKvMpc2t2Zt21JYdVVKeUy2MYqX1cmb9/4XhE5WxitnlrqIVbanj4dip0SlFuUiEtTKyOIR+0qbvxJ8ikiXRIvdGI72Iq+jQkvrpsy2X2KH9Dl/Mrqtv52+VL2Rm2NSOpDTRjs5ZJvQqW7awcvz9WpZ5Vj3ZRZxbURs5HHfI7RetrtLR1xT2yVrQQcm0mYHxOcIfFKK+0zri+olJ8rgorui7ida7NmnjyuOHkzw0sFLDTyzjy49KFqXLKT9i+vjEpScpwlDHqiWxZjXWspjXH6pncotbpmePGI2rEuZ/YOOvilhV/eS6JKmrFzYwSldGPZ5KadfRKaUuVPuX3Spl8UE9/YaXbFbqs2Y3HHUJxwlJkpaZ2TzF4FVVOmfXm+wmqu4tjmSTnB/aWKCe0Y4+wVsr7OWMYpL5E3or5RTTSZqYM3Jmut8pvM195TGTtTbmsexulwrK5rGnII6RQaT6Lsi3BJkwS0srFmLeCMdJOKfNzNe507WopKEWRdnwtP7idYvauU8RTiovmIuM2t1h+5uacn2iVzy5tYW3cmmtsMapqXZmyNkKopyaz7AqXN5chLRrn55t490WRLU3rK3HKTZht4vTCWJP7OponKhpxhXKRXHTUZcpU7vsxtGaXHKJxxGO/uSpupt325n6GTV6etc8o0Nv2MEa76k3Vp5ZfuTe2no48s4/BDPuFs5xray/sOJX+sMbJr2WQVXErMuTagVHU09db3knKTLp1wo+JQOdVRq4pNJ8q7lGp1urjJJJ/Ng06tuvsUcQqlkps1Oonj4cGfTW2cvNJ8zLIX2Sn8SxHqS3a60HdNP49iqU5uK5sKLNMraZSeIycilV2WP4INY6ZIr8pOS22WSceXLbQko++fkWKCxnK+17n2nyiaW3YnHlUd3uRi+uXt8w54p+n8SoscOaOVJEo1QTXNu/YrruT6tYJV2xlJpZT9tyjQoKHRIUIrmx1yDw1tGf3ElGTWeSSRUThGL6JY+RojZDlUVszNVzxksxzHrhmlS7+Wo57lkZq2qKlHDaeOxpUoxS+GOxmo5X8T339DoVRriuZwUkzcSqlfZY8crSXTcsrVrliyeJPosGymyEXzKqLz9yOhpbG3zKFeMdGjcjLm6Xh/0i1uy+SivRHc0nAqVFylXfYl0TezHp9fZVOMq6Ycy6xgtsHT0PEdXqptW1WRq/sPfJuSMW1gfB7+eD02lcF/aznB1KOFXWx8myhSa35m0g1PE7NLfCFkFUs4jzb/3HRhdzvFP0Wdvdb5Gom65l/BpRyp+VWv9pNlP0TMlCdiUV6RPQzhe2/MWlntjCW5BafVTu5nqaoJLHJ0J1JXPp02iUl9ZzfpBmqenrrkoKdSfv1JajS3vKr1unjP05tzm66Tojy2W1OT6zSyX0joV0Tdr5dRHD7dAs03LzJ2Rb77o4904wgmtRFp947GOGosrk1K5zr67LLOdya026mChL4tRKL9kQi3CvK1NmH7F9M67KW5c6UlnfqYdXr6q0oV03zn2xHJi7WVop1DhW15s5p7/ABE6+I21t4o5o+qIUaKMoR1FkZOT3xnoCtfmeXXF79eXojFta8N92u0N9cPPTpkvRFrr0MuHytruc55+r6nLlpPPk42yi49UpI00xjXViucXybYXYly37XWlUXTKWI12KXyLrNM+729ilzvhF/tFLutjDdfqYzTWnna33UsHGxuOvXplFKUcv5srnZySeJqPtkxxdzipT5op9kyrKssaw213azgzWo1/SLI2btuK9ESlq4SW3mZfsVp348tJcuOuGiu1yy19V+uCaa20rUrkxyTZF6ppbwaRTByrUU5cyfXA7OZxzul64I1CepnKTa5kl2IvVXS/6KX2meWpfLhQlzeuCEbr5/XjY1/o9ENNtkNTOSUba4xXrgtUp8rdfLg570duoWXKW3RN4wRjS6m4ebJ9sLLJpp1atXdDElZ8S9Ea9J4q1Gmb8y2TijzVlfkLnum4L/SbRsptrVfNCNdjfuLjsl093w/x3FxhvJv0xuev4N4iWuaw5RR8Vs4nTp5JyjyuP9hZOjovFK5ouhyjjs4tM53j/Gu/6/QGmshPOMtl/O4RbUc/afG+D+ONRGKcsRy8Ywz2vB/E1WqivPnmT/di9yejW3r6rk/ikkixTqlJ5yzBp506pJ1xnjr1NHktPmWIpevUS0si9RhnmhF4IuKnLM4yaKa7mp8rnLGeyIa6Ootg1XzJdsovhG7l00Yb7P3ZU7KXF/GmvZnFhwzX20yU5w5s944Zu0WhjWlG6UFjrjuJd/RZI0Shp5JNx5u+Sl00OzbkUn6mq7T0wcUrMfJE1RSo7WRa9cDqTJT9HSi/2Vbz7lM5QjDklRL/AMKN8aa4pKL5898lN+mu5E4OOz9CZT8JXPjGuFn9HOLk0UcTv4fG6VOqlXXYo82J/C5Ls0zp16ZuTdkp5fd4wZPGXhmjj3h91p8urrjmm5dn6P2YxxtxpllNzb5zxviFWlvnOq2dnM3idTw4fNdGeO43xF6uqUVr7VJrbDwn8vyPL8dnruFa27S32zhfTLDjKTynk4N3FtRn40nL16HlmO69WtR19TTFSe7U/wC0+5y9S5wlv09UZLOJ2SfxRlF+zM1mtz3fqdsZY55LbbV6pmOy1rfJTdqMtvDyZLb2/U74xxu2my9My23LvgpnY317lE5NnSRi2p2XLOxTO3OQlF+n8SDg+6WTpNOd2rlJtkMSbNHlvvgapfcvaJ1tUwznc63BYQ+l1yshzwTy16mSulNm/Svy3s8Izll4bxw8v2J4I4Jwzh/B9DrVRF6q+iFk7J42bWcRXZbnopeVOafMsvokcLgeh1M+BcNUaYPl01aSlPr8KNttGrplstJU1/pZZ4dvRp0Hp7JfFCSS9hqNkVvFPHdnHr+mZedQ5PPZcsS27TatrM7Yx9nLcbXTsSdfLhPEinyLp/FXZCKODDTShunZZZnfFiwTvv1VFLm64qK9ZkuazB1blKt/FfBv2Mrvxlzab7LlMOl4tmpNuD9sdzXDidTUVZCqHNupYyNymrGjT3+bKMHFxfujVqc1pOPM/sMtWqk1zxsi8ekRfrecUuam26WdlGBfDNlV6h3TXNXnm90YZQ1jk3KTT9o7I6/6wttwlo7IP1eEXQv1Dg09PBp+sln7jNxlamVjjQhNJ885S/8ACKuKW8nJ59Ed3kvlHE1Vhr6pktp1Upc1coRxtjGw66XttkjvtiSXqW10U5wp5b9QWk1Nlq8yTcfRLGSUtBc5YhGMdtmxrabaVo61D4Gm/YTrcIJTjleiMenp4jpXywlCazl7dyzV6+yuOL7Ixl/oltiSVKzksjy10PmXdlP0DU2Pmi4w9EW6aTWHGdk+bfllhML3qJvNEEsPDfoZ1K1uzwru4Vc1/TLm7pMxy4FVGebrMTfds3V0amdmLLovP+jjBo+hKt/FZ5jfdy6fYXpKdrHPXAtI688zsfyyKXB6KqnKcWo+mDTa7NM/6xhdUkhLXVNJW2WOXpgXXo3XLsWgjJR8ufOnjZErZ0JNKlyfqdVRjfByWIx/0lgnWtJCMVNqTfpuZ67Xs83O+3zJOvSNwXsTlO2dUnLTOOUemk6aJNeTW165MOs1umnZyydXTHL6mushMtvNQlpFPleVM6mlddkE03yoHVC+2UYOmqPXEYbsNPXKu1qU064vphbmPDbS7qIxaeU2uuRV2UKG9q9yN+qokmqKFOyPVZMvmTTsa0OZNdU9kVHQjfCS/Y2Y+aLKZXTb6tPo10OVRxC2pxVlUHBoov43qKpTTprio9vMxhfIbkZ1t6NLkaU+dt/wIXyrqi3vn3PKrjWqveVfCMfWGZYJrifK/jtldNb4aSyOy9XoYShLltcW2uzLIWV23S/xeTXsefh4hlZS3KuuGOig+ZmrR8erbbndNbbxjDAmSXF15Qrsly8ih65K50aeEspKTMMOOcNnbGvz0rJ9Ivqyy3WaSM8VuU5doot0kXRcMyxW8EbJucdq3yhTro1xknCKysrLRGGudm75Iwx/azkzbGtJqqulKShzOXqK2McbQWX6FP0uqUmlLf5krtbTKjyoy5ZvvjLJ7VCb08Y8s4qMvmOGjjZvzNZ7Y6GbQ8NhO2d0U3Yv3rH/AHIhrLNTbPk0sbuZbOXL8I0m2yWhpUm3d9i6jdGlUOVSk0vUq0/D5wgrJTslZ35uiF53kSnF218ze3Nsi0jVTGmSVajJlGo02nk3GcNkc2+fFJuPlOiOXjLyXV6XUwa+maiPmPflzsTsujhpqOfdLGemTX9Cqj8Uo7eiZCdSq/pXD5p7mWes06jJStm5ZyktxCtMqI7zqqwzm3z1bnKMFhPZOKOlTqdNOOMTlldHlFkHGVfMoKMMeu4pt+OYrrvn7SUYOXSJWprGcL5FsJycW4QfzyfZfNPEEt459skobRX7Ncq6FKlYovOf4EuW/Cfw5XXfoBdZXmKcsQXboSi4xziclL1SKoqzDTy/tRZFJNxc5OL7OSQRKMXzbSsln7CWJtpuE+XPVsUa8rCk0vRS6luornGcVVJS7tyWd/Ro0iSnGC+pl+7ySUo2S3coPosP8yp0ykueM5RXfljFOJcqa648qk5trPxz/I1GRVXOW/n2Yj1WYmuE7OVQrrtlnq20lL7SFEVGeYv4Wt99vuLYXrMZ2RhFJ8seVZy+5qJa1rnUvKqpcZersz/A7uh0eIrltlK5reDtjBL+Jy9LiyXmVuFcs5+LCk/tZ0dLONMfKtuhKby2nFSX3o3GK6y0lWmXmzjVFR3bVrk/4F1l9N9cVGq1SlLlTWmsnuZdNCdkoYSUIYbiopZ9lzSNEqNXqYTu0dVNdkXl5kuaPssPBth0tJoJaiHKp35WeVWqVT+5ouhwmEI8tc+e3GZc2oaUftOUtFxX6NG6rU6eqxdY+U8xX2yIUafW011y13FLoRWUoyphBJfe2aln4lldyej0tUHCyVFlvSXLqHt+ZVPS6aLUaJVZTw5uyUm/kc7VWaaC8uerstsmsRfNJ599ok6Iafy1GV+pnzfu8suWL+1L+8Wo3UVU1zcIuE5PPNzySZmthLMud1Rj08vZ/wB6LK+HqcVbXqmttoSthCX2IlDQRlbKVmo1HNj9/VQyl7YM1XMhTDUS2dXlt4kuVJrHvg3abS6bSzi2ueS2ivMS/uFqL9FXdXVHT6iM28KXmJtv/wAxZqVpa5uuEoX2d1PUqP8AAz1XaVmp0qTUIrzO/LNS/h1ITvqSlF1pSlv8Sab+5MzaVUU33X0eWpt/Eo37L+7+4Ws1MMvl0b33U8Sm5fxM2EFetpxKP7JR74Un/IKtdpVJRr+uu3lSXz7GCVmtnfa3XbKCxywk4wSfpjmK5/T4zquq09MHHqnc217HO2NyO9LUN45ao5a2zF5/iU/tpVKXLTGXdbJHNnxCuU4q2WnsblyuM3l/Y8FNtsvpCspvpqjjllBdH/DZnO2NadZW1qLhbOuWVhpS2/gShOCglHllVjZtNLPyOL50JzcHZCSSfwNt5+5In5umcU+RpNf9FTZLJztajpXxjKvzKo6SvHWU1n+Znjdp64c8dXpHYt24pYT+8ojy31pfRLPKSz8dGH9vMyNOm07Uk6Y0xbbzKUI/3GNyNard+s6bJxVV9bljsmzR8Nqbm5yb35UsGVXaan9n+znLGFiWclitpysQy2u0c/zMW/jU/wCpS0/JHnrhBS95YKpU6qc8Yqik+isb/kix0WXYnXNw5ezaX5hKcKn5Tsrk+6m8/wBxY3KjZoXiXxQ8yS653MktK6nFSnu9suOd/sLpXwik8046fDHbP2ohKdl2HGMYJ9HhZ/uZpqVVKuUJNSnHPt1f3lH0Syc+eNkvh6YxkLsrzFdZZKS6Jrb7NivT28rUZu2Tb+oo5/kgbaZ6ad0J+fJ8qW3O4rP2C03C66YqWbYrP/aRwaYw8yPN5esgn2rhg2Qor5GpVauTxlObe3u9yKsojpq004pt7pzf5GmvycqX7CaxnpjJRBKE/LhU5xks80nJ5/iRlp77Gp1UVLff4M4+8y0uu4jTSk5wqrSeMqLe5q0/F4+Wra5Uqt75Tx95CGgsshy6mmMIvo8xWV/E59nDdQtVP6O9PXp0sYlFvf55SwZslWXT1Wk8R6p1xlTqJtNZ+DLX34PRcL8S2ckfpENZZPPRRZ4PSw1Nc1HUQ09cYJJOMsZfyb2L7dVyWcsbtNF+1m7X8TPVez6xpuNwsgmtJq2n28vOTfDiNtqThodVDHbZfzPknD+IWVKU9PrOfn6812yf2I9NwrxDbS4KzU1Z6bSbbJ5NR72KvvzK7T8u+3NJZ/gW06ayD5sLrlLmycfQcfhqIR+GUs9ZKttJ+7Z1atVGUd7bFldMqP8AM3LGLtdOWom0vKhKXZtlVtN7aca6XLO7y9iyeoojBudqjFf6X88lP0ymyMXHLUtk4xk8/aLSQ4aexN804JvsngnXGaynYpezaIRoVsspWLD/AHvhf35FKPJbGKjJJLeznUsGYq+Vk4pclcZv1w2aJXqPD42SxF78y6GeV9G0eZPHrLqee8W6+dGkc9Po7tVQ8qcaX8cfRqO2fktzXfrKnTtdPkH6YNJRrr7uI6bCto2tb6ShnH3o+PTjz2ReJQedtm8tH0jxrxLQa2FlFOselvnyznVODrmmn3Utzw2u5UnJTUsd+Y8mNr2yTTmzgkn0ccdGzBN4aT679C7ValRzlxcl6bHLt1Wd87nowwtc885F90ll4MspY7lM9Qm3llLuz1O+ODz5Zyrm8ii9s53KefL6+4KeF12OmnPs0J757CbW2Srmyl0WO5OL9XuNG1mUnjG5Nf8A9yUqXpIJWxW7kl9pNLtdnDznbJfCfxJPHLnuc2Wtrjssv5GezVW2PEVhZLMdp3j938MdN/DtPHSammxqqEeaq5SWyXozZVoK/KkpSsslnL5tl9+D8UcL45dRFLv/AGksHquG+LOIUJOjieqoa6Naiax9iZx/x5+tfNX63r0ChianGCjvlPCX3ldsaN42Trk2svEnLPufmGnx74jrqUYcZ11izlOc1KP3Szk6mn/Sz4m08eV31342XNpYv73FIXguvBOaP0J+rarpKTlJxiuilyoyS00YQ5JxsnHm2UK3Lf5+h8fp/TTxqMYRnwzR3y6fDCcPv3Z1q/026pKPm8Fqh/sXtt/wOd/mrc54+pS0lLj8Gj1Dk+8Vhv7XuWqNka2vJVb7KTUn/efNdN+mLht/PDifD9dGDb5fIsjJL33aeQ1X6TOCXVtUSnonJYU7tG7ZJ++JEvFZ9LM5ft9EjK3mmvOdmI7xXLFRM6d6sc5WRiltjn/k8nzyjxTptTZz1eMdLprnmSVuiUIqPaKyuv2no+D6mvV1yjDxDVxK1rpT5UNvZrc5XHKOksd2m223UOMbLoPm5eaND5c/7T2Z0FVOCxKzzJekrUnj5I41ulvjZUuHfTcR2lYp+a4t9sSajn3N7017tsVlbVmN3dfFr2yln+Am0tjfRNRrTk3PHXEsr7yxX+Y+Xy5wg+qUd39pj0mj1Vc4zlPTQhFbwXVfazVfbps8k7qd+vxt/Poa81nwtsv09MVzRsTSzly7fMxS1VNlkrI2VvslJrC+3JVrOG8Gul+30umv2x+0i5bfaidWh4XpaH9F02jjzrLisQSXyS3JasRVlzzJutQX70YSkitV6y1ynPlUFvGfkvL9sGyNlKilzUYx0UnjBC3Vp1qyCbri+XMK5Pf0Rnq1tXKrUyhX5cZVTlspKpvcVXD9ZZPmu1ercls/2cYRS/mWqy7UuTp08oSjspSSi/4yNFem1kKnGx17/wCl/JM3MWbVb0jrm4LUqc2s5lakl9hTbpoVtOeqr55d44a/iTsphDEtVdQnFf2OZte27ZXbqNPyLkhfJdp16Sx/3JIaNq6NL5lnO9RZPG2HHZF01BTdbhZ02cYpt/xHVPzIuPPqot/24uH8NiyOnu58tebHGG3bvn/ZbM9V2itDG6O/Mk1upvlZnjw/S1p8rnzt7yVjeDT9Ev2fm2VRWz5Yx2+/JWtNbTXJK6zUyfq4r+WC3wKNToNC0lZVOzK2fmPoU18K4cmrtNoVKaznmfRl0XQkq7ra/MT5eXk5mvb4Taq+SvMKYqtrKknltfJ9DOtrvTC9NB2qUtPFuW2ebCRbLS2yXwU1wivSSb/iUWabV6qalVqrKlHZwqjDb59WcnXaqeh1C5lr9RZnEvL0dlif2xWAsro3T0mm+LVWxrn0y8LL+zqVSlRq4OMLXGH/AHcJZa9cnHdOo1L8+lcV0yhJNL6LCDf2TZf599MbNPLUcSlc45U7vIjj+KJ5+18N13hurVpSlqb+Z9Iq1xaRVT4W4XpG8eZdZN7+ZJzf8TJZLiNdTc3qHKcdpN0ya+zJjoo8TW6iFtVqrplnEZ6avr6Z8weDy7Gv8P1aqqMa9VdQsYapio/3ozT8FcPVaVq1Wrm95LzsNfPoXWV8TjXCu2/R0Wya/pLsS+7ODPqMuTqs1GnnNrCzfu/uJr8Vqp4ZwbhtHJXUo4fLunLDN6qq0+Y26dSj6t7fceZs4VxDUyitJqeHVQi1KbcuZ4T928HN4jqI6SfO9TpVqJPkzTXK+TfqlFjX2f8AHt41aexucao7bZwlhEoU6SNUo1Q8xv62GsfafPUuJ6nTTv8A1pdRXytck6Vpmn6fHv6Gfh9HFZRdtPFOIWxcnzRhXCVft8WBuGq+jLTUVycY0w5ujjzEZ0xqzimrC2S5+x5nTW66L8vy777Gs5k0ste2f4I6EZ6tKcL+GaeyLi9pXxTb7bPcwqGujqbdRXCqflxi+lWn53L2y3sdzlflRsppyoLGLGovPuea1Gus09UaqeGNW8yjy6dRnv2W8lg6dFlEtDG7iN1sbWszplclj7EzUmkvlrlqLb5KKqjU8454R59/maJcumadlltlmMLMsbe6R4vUcS0dmq1b0nBuITtg4rnclXF5/s8019+Aru1lsLK5aWNDnF4hLXO2Xzwl/Mt8Em3rKr5Rulytzg1nOej9CrU3QcJylXUmt25Y6fkcSirU0w55alQhjeMWkn79WyFC+l6tzd9tk4bOE01DPp03Ofat9Y61+mrUZSnZw6qS3bss3x9rOZK3R+S5w4jpb7ObEpV1ysS9ljOCUtRqar64w4dVfJ2Ycq9G5Yff7j02mc6+SUYVyssimtPbJ1qP8MG5q+mbuPIV6ziV+rrrp4TLWVp4clTKpR9m5tHqtLoZVVqx6SuMn1j/AGftFqeM6LRuMbrNPDUzbcq5XqSz/o9zFxamfFYJud9NM1/R028ifzw8v+BfEZ3a7Fmloq2VdNja6ux/zMk65WWYoejil1xLODg2+GeH0QfJCi+9reN2ocWtvt3KVVptLTKq++MFOxqSUfh9kmln7ckt/FkflVT+JLm5X7RLnZFfC5pv/a/kVebDlz8O3ZZTZVC2PLjlm/7j7D5zXHMviU2seuESTXK1zSb7vKM/m4W8HjHTcnbcoxj5dfxPr8WQi7Kit0m+uXZkjF5+JOCX2lKsnNJOubb7JbfeW5aaUq5R+f8A/pRPnkt5WSl7Y2LYyajzJx8vtzP+WDPKVMK1Pz9OpY+q55ln07lX0iv4eWTU3t+zjnYqN1cuZuUp98v/APuC93VeXi1xjF7bQbbZk0+or+th2pbcskzfX8UYzroVeVlKOc59N2ajNHPHkiq8wk1s41Nte25sjXNpOyV+f3W7FX/NGOH0lwzTp4c6f15Wr7u5YoarmahRpITksNxm5N/M1EdHTadzm3TOT5lv5uozv97N9WjsfxO+iHR/Dclj5bM5UKdWsedqKcrZRhXnH3s16XR6tTUo6/UJrZRTjWsexuMutQqVJqy2y6aeG3qZY+eyRthGj6RGtTonXy83JPUTxh+q/wD9MGjqnSlG2662ecLm1bwvuwdnTw0qoirbdOsdOa6Un/Fm4xXP1WoVLhKrTqzmbS+jaaViXtubOWflxvvUKV1SsqjCSffOcmmEuE5c9Rq9LXGCeKlqpcyz6PJKOu4TPl8ud3l9H5CnOUv/ABYKjm1a5JzX0ydSjPKnGiCivZNxL7eL6SlSqnqrpW4xzKb29/gijRqOK6O1QjDQ6utSk4cy0/xSa77jr1FbcqY1a2Ti9nKqCx83gzoYq+IVzip82quhJNNO+x7/AMDL51uosV1Oku8qO6lK6zdr7cnZuqlJvl+nQbe0oyrj/DBn1XCabsTnrtYpJPEbtYo7f+EzZVlhcLstUZRnpYxzL4ZU1yb39cl3ENLGtLnm07M7KUYP+45+nufDIqErlfFN4Vmb3nHRPGcFt/EdJKuN1GilXYtrFTpJZfsm+mQMNWg005ztsU5vO61GrWFj3T/kKctLTNJUaVyb5U1ZOx59dkSVl98k3otbCDefikorHvuThdb5zqWg1Cu2XMtRs/syZsXaUL4ZjDknDL5c1VXbP7zQ1p1HkhZKTkt3ZfZGX9wN2RclHS6WE1h+ZGbdn3YbLoVxirHKvTyb3xNyy/nhfmYsalZI6eFknOq7leN3XbF49viRr0una5VOGqeN8zsivtbTX3FTnr+WP0fS0YXXMp4j9jQ7Y652YnVp4JvrGMm4/PdHO6ajXOmiOJzcZPqv8Zbf8GYdQpSTtp+kSal+5OTUfZdP7y/k1C51K+mTxhfs1n+8K9NdKznjroykv3XXBHK6ajA1qpvC092HLr5af98ma+XVRkk/NT2S5a4L+TLI6a9Sz9Kbkuv7KGMGh6dPdyitsOPLHLMt6QqV2PiesWNs5SS+5Fv0fb4bJWJr/pLp5+5Mrqri5uTntn6uVhfIU1bNy8u6yvs5Rin/ACJYsXVaTzJOSsrr9V1/vySt00YOSnbUtsPlUd/4GOyNkLYS+n6lNNpLlWMf+UslZCMXVLWXW2yWHBd/uQ1V8IW+TFxeNTKS6OOFj7hqVaU60r5Sa6Tuw/7ypajSQ+FRtc32Sk9wvsoXwyqhh93XLP8Aea1V2lUoL4HC1r/RtUjdF0Qg/hUds81lu6X3nMhGFljklnO65s7fL0LYPUR3q01c98NuY6rt0q7oVxbSqlU1nLucnL+JlWs00XDnUI83SMVKSb+/cjG1Rz/ilMJZxiL/APuWqbdjzbCH9lNb/wB46nZKXENOsKUdPCMv3vLkpY+RCHFI2QU4TUYJ4+o28+ywVKyt58xwnJb5q+s/4id08w8rTWQT35vNxj7MjR2a67b9QnJU3RXb9klzfe8A4at1VyWmuUoP4pvkTz26PZfIhHV11WODqldJrrbZzL7s9SC1XmX+YqIqMY4jvhNvrsydTutpUp8z1UrofFjNiWHjq1s9i9QXmqiqUJxx0snF5+xowW6nUSshKmemqnneMkm/l9pa9TiSc5aGUujlyfE188bE6U7NumXEFLNVNM0m24wcEl96OlC7XVuM6+H104wpyV0E1925wI3Wyvrss1cvKh0hU1HHs99xa3XW2XZjW9+jipJy93uTo13evlxKOnblZeoWdWncs/fua9D4j08HGuWrjKx52k08/dH+Z8++lutzjXVltZk5zbTfq8vqQlde1zSurw1/a7emNzN4lnI+uaDxNp7YOH0+mKX1q4tJNfadarxHo3OEfOqi8pLk5pfckfBI6p13eZLUSlNvGz2XssI7mg47KiO04zxHrJvPz9MmLx2NTOPu1Gvqtrc3KTra78y+0ur1ELIpqNkvRRUtsHxvQeNOSFcpbLmw41wzl+m56XS+MY2YjVor+ZdHGD5ft+Il3PbWpfT6EmpS5U4pvfE7MN/Yym2DjDNvkY264f8Acjzum4rZqIpWVQ53HO8F/e2Xxv1M7Y5thXBPOPJz9iMWtSVl8RcD4RxulV8Z0mn1cF8MVKl7L0i8ZX2NHzXj/wChXw9fF2cL1er4bOX1Yq3zYfdLf/8AkfXHVO6pTlqq9Njdvykm8dlzFKo5dO+fW2brHK7K1hfYiS3H014vt+YuPfod8R6OTfDtXp+Iw3xyt1yf2S2/ifMtZptXpNRZTqIuFtcnGcZLDi11TP2zZoI2uSd2unGMs8ysxHK7ZSPhP6bPCt1HE7ONafTWy0d2FdNwwq7MY3eFs8dfXJ24ue71k5cnDNbj4jKVq9CPPb6I3XVpSfIk18yiUN+jTPbK8lilW2+w/Nt9ibhvvkFHYJ5R8y31wHPZ/bZNITW/ZBUMSb3lJ/aHKvmS+Y0AoxS9CyKEsd8lkXFdRVjTDPInzpP0H9KnDHxS29CqNix+8RlJPopL7DC1ujr5Sa53M6Gm4hWtt2n2k2zgZSfV/cWQscV/9jUrNj1Wn1KsS5Z+V74wbfPxmKsoltjeOWzyVOokmnhrfsdGniEo4WXyvs1k1KxY7c46icYuvVV1vHSMUmirypODep1Em3s3tHm+1GSjXpLdxfs0Xx1PmtNwSSf7sTc0i7TqquDUK+bq8zsePvLIzri8zlS5S3zK3L+xFUtTS3Hn0089nyZ/maPpelcHywqlt0eSaXtWvQ8Xv0Uoz0Wo1NcuqnDUOCX3SR3NH+kDj+gsXlcbnutvNt83+EsnlnfBxx5UJrslFtYFOMMOTjSl/Zzy/YZuEamde9//ABg4/V5PPrtHqZJ782nim/Z4a2O3pf01NNyt4TVZLrzV3OK+5pnySLqrjjy4rL6JZQ4ThztQXMu/M9vuOd4ca1OXJ9x0n6Y+AWPl1Wh1dWf3Vy2Ri/v3+47em/SR4Y1KX+O16dv9ydMov7Xj+Z+b5zXI55hWu/JFZ+S6iqujalzrU57tV4/ikc7/ADY306Y81frTh/H+G3wS0eqp1kZJNQVsW1//AC6m67XaeNfO4vCWeSHM2z8iOymt48uybx1kpM2aPi9+jas009RXLsq52LH3NGL/AD36bnNH6dhxPWytxTw/iUaufduMEkvVfERs1l0dTYpcHu5o/vtVPm+3n2Pg2l/SV4n0UYfRtXbOK7W1+Zj7ZZf8Tt6P9MHFakvP4Zp75v8A6SMHBv8Ai0c7w5T03OXGvq0eI+INVDmp0d2jjXPfktqSa9luWRt4ldCS1D1ELpS/Z4vgkl6vETw/D/0s8M1HK+I6HV0Xb4eVZCHzSaf8Du0eM+A8TS5ePUaWco5xHTKvD+c0zlcMp7bmc+npFDV0JwlqK52P92etfM/sSKrKdV5ysnqq/MxhLFtkn8syWxyLp8N1tanDjPFdZZhL/E3zyx2WaopL7zNqNNp9VCMP1PxjUckfLg9Wpy5mumee1YXvgddEu3T1i4nKLa4lRRHlkpR8lKSfbClMy8HnrJaacb9Tq77JZzOjhjgo79FLDTM2i4RP6NfZXwizS2t5dddlNWfZNNtfeb69NOpty0S54rmjCXEHLL9PTJNT7abLuD6SqUdRxGetcFhRjLVTrkl/sqSRrrjoFpZKqmPLy4S1F+cpercnk4lN3E5Nw/UlcIczcpXa+LUpdtuVnUtplPy56h16bHLKSqsSafdZwsozldeiTftTq+McL06lTbfpKJNJydFMnJr2wmY14m0F6sVMtROde8rKOH6hP5L4cZOtp4qN01p52aiE4ve+/KXySM2o4VrtW650WzzGXxOGqlBL1xs85Esq2aY48di9Lc6OF8Ttrisv6Xo5Nz+TnJFterujvXwTVV7KS+DTuEU/Vc+Sz6BrtOnB0wslJOOLdVO37WsLJCrhmqq1MfM0elnJP4rctv5cuNy7TS6u/UXwc7tPLysczVnlJY+yTw8GfVa+ipcsdLWkt15Vbtk/ti9jR+ptZY6rb76alBvMaaox69vibNK0sYVyqddlsZLl3kln7jnZW5Y5VOqnfmNugucZSa/bQln1y1ksk1HWRVcqOWUN43WyTT/2HlG6dM2uSOjpqeMK2K5ml7rJHUcLnyZt1b08prC5FCLf24bGqbjzPE/2msr5NZRXblqS0+ljZj/+PQunqaqI+Rz6mVijiPLRKD39FBJZOtDw1VG9XQ12tsuk9pWaqTil6bbMus0NdMLIX3QuUVjllFyy39hbKTKPMWX2aqnOn4fxFKMeeM/MlFe6blLOfsCmGulCTnG1yaThCetnJRXrhYyzvabRSdlScLEoZ5a69Pyxb+19DbPSRU3TdTooxfVOpObM6ta7SPHrS8Yephq9NLT0xi18Tumm33SzKSRn11HEvPrWrlRPU86SUNH9IksvrzZR7DX+Hb9b5bjrNRXTjljXpXCjb54y8/Mol4V4VVOOnqtdt0Vhz1GrfNnrvu8m5ix2ec8tRShxDUXSlhtKUI0cuO6wm9i6NUHppainUT1FUo5zbrFDG+Nlg9I/DWgqjJ16rTR2y4Uzi5S26JtHI1PB5UVNUaLWai2OMSpnVD5btrYWVZZXFV09PY/Kq4rqI8zbjpoOyL+18qZobsVtldHh3WSljKlGqhJ+8k55fc0WaPikr4KOkeii21zvWw5vfCWUZtTp9Pq7HFqF9sEk506SU7Ht3s5kieV8Jy10+WEddoq6ouSgoWTpTfZ7JvApa3TWPy5LT8v70IVNzsa7RcV6+hNcHlzOMtPqeaWJ89mpqrwvRNbr7zXpadHw9RsWn02nuW0HHXSlNZ6vZozqVdiHPdRC/TaHyU0mnP4Z/wCy8me/T8RVas1Oq02jnYuXljVDmfrJSnJo6/0qu+Ma50edXLZeYrLFn1bexVdoI6pNqvSY2bi6+Z47LD3S+Qng28vCvhuh1X0qfG7Hqa1yQcdTFzx8oRaNl3F6voU4y1XE9Y54y0rpPbphxUUvmdLT8O4jRJZ1Gl08YWOcI06TlaT+c/5Fusr06nZTLX6N2d1ZPkl83iWM/YzW4y8zTxKDUoQ4PxO7mfL+2g5Qyumeaf8AE6Vd80vOlodJpbmv2cbsLr9uxGydUbbJQ1cr51t8yrc7E32UVFL+8qsr4gtRH6Nwiqty+Jzc4xb9pRbbJ7V+aoSXbOfZFi7Pkf34IeZH03Jxs3+qj7L5aXM1jMUs+m44PG+cY7Mi4qe8nhjSiljOSiXLF780srvkrlp4zfxVOT6NtIug4JPOGwzHd7FRGFUILEakvsRbXDGXGUVt0aKst/vPBKMGnmUm16NFRdCNsX8NuPfl6fYXtL9+zL+4y+S5YacsZL4LEeXllIsSr6ZOvKg3J59TQ7JqOcwT/wBGG/3lVdaS+q3n3LqVPPLHKXu+hqRKjXdbLmShck++eVGnTq57LTuWerlNko+enyp7GyuSi0pczb9DUjNqdGhttmpWLTQx0i1n+DNceDK2SkrYxaecV1xwv/sXaGtKeY1592zs6SErLIy5a0obvPQ3JGLS0tdOlioVURlL+1KC/kdOq+ql+ZCyuUpL6vl7L5e5GU047Qrwv7MMi1GthTW8aSxyfZLBv0wpvVGpTtlfqlYuiqfL922xmshRXU4xq1rf9uVjbNuh109QuSWkdcU8bnQVeJOKjHl9ZMml289DUQrrcVopSbWPi3/iZ1dqZ6iNlOhgo7N83ZnoLNGk5S86qOeyZjm6KMt2KzH+lsSwlY3frlhS01MIt4XLbJNGvS6imOY3q6dstsO14X/3Ceuc8ctcUpdMQyZ51X2Ny8+dax1SRiq036fTXw8y621Rj+6rWsfecq5aWKzCVzfr9IfN/AWm0V9V3mW6+2xP9yUlhG9RqjbmVmmi8bNxM3evDUcOqpW2t+Xq1Ft/9NL+86FVEKq3CDua/sy1Mmy1U3yu8yGthJdMRgsGtzrj8CvUpY3+FHO45NbjEtPNYlDT2bd3bJ/zK7a9bOWVVOO/7kmdWN1VaXmSbiljCHZqqHXmVLcH023MXGrMo5EI3Rkoy89t7fWW38DRpqbrcuXmtLbEmmT1OpjVBTqonN56Ip1Wsca023Fvtg59a3Mm2vS2SaccpR7Z6kNTVdFf0ClJfvYW33mDR66cW82t99x6vXXWTjHTbyfVy6IdV7LqqNRKcpSclH+yuVEZWSrUtrJyz0jBMouhrZw5nq1CfZRikYIabVRtVktXqHJ921gvU26lnENStqtDPnWPihCOf4sJam+axLTzjL0fKmZ6ndU0nfbP7tzfC+Djh/Fj+1uXRtjhVxCV7cHyQfZtfyJW6fVRlHD0zn3eXzGyuSm+eU8Ne5nvam5OM1nP1kakNqatL+0crLOaXeLY1K2u3lqTbT7dir4IOXPNzl8yp6yquKzhtf6RdRfLpXyuUoc8fLXVywWNx5fgnGSfXMupyvp0b4rnsW3Z7kIW8sZuKg12Tl1L4NVthKuqcvKlzTbziOeo79bGiObuWOHnfOWYY62xYX0dbPqmWT1E7Y8zqin656ESxKXGtHGe0HzP+zB5+8nTxTT2bOvUS9nGRSr5L4YRrUfZFtU7MPlcV80TaaaqddXJPGlsxjf9k/5sPpFjUpRruayvhkopFMLZVvMrVl9sj+m1Q+Ky5Z6tbIzs0dmq1M8xWkpis7S7r7imV98MuxwzjZYCzjFE3ypJvOOglrI5+KFbz0ysma1HOt1mqpjzOMbPRKt7fcTp1n0iGJ0yznLTi1/HJqttdifxwgvSMUgrhTGPNzzcjO24fPZZmMNMor1U22Ww0SlLM7LFL+x5ijsKMGo8/PLl9theZXCMpWTk/XmWWc7HSVDWOGn2gprsnzZK6uKS00Fidk3nPxTecma3VaOe3LbJ+sdsFU7NM3iFOM+sjNjcr13BvF7ojBLTOc/m8f3ntuG+M20sw6rPLHo/vbPjMJQ53LMYb7ZL4cV8h8vmppPtHqYuH46TL9fd4eKdbfyPTaGqTW7c7+VJ9tkjrVcXc6XHWQ0sbJf9GpuafvnY+F8J8WrSyzKc5tdE0mj2Wh8bUShCLqTnLdctaS+1mLuNSR9A13FNHXVHmapT6yprk38lszk3cQ0Gv4fKF1WuvobanVbpm+f1TTjujJovFVFtcVGpzl0zjKX8To1a6u980qnN4zyJ4X27nLJuPjXir9EE9b5uu8LRuqjJuT0uoioqK9Iv+T+8+RcV4PxDhWodPENNbRYuqnHH3ep+w4LiErMafQURrbzKUre/ySJ8U8Mx47oo08co0kordxjD+Z3w5sp7cc+LG+n4onFr0IP3P0N4q/QdRKE7uBanknnaqxZTXzPj3iLwdxrgVk1ruH3Qri8eaotxf2npw5scnDLiseYee+ci3w98lk1gg8+2TtLtyR7jWAx7kkt+mxUJeu5ZFL0IYfpsPDIrRDlS6ZHyrHTCKoc3uy9cz/cM1VXKv9Isjhd2S5W1l7EdvQATa6Fq52t2slOfYsjLBpmr6YNTzKzv0OjVc44wpP3ObCS9zTXa8bI3GK69FyX1m182D8tSTVjWXnpkxVWpdSUpqTzuze2W+flqPMrW2v7K3K1qYRg4vnku6ccldU7I/V5se5a7XFPmlB57YCbReqjy48pLK/7McZysw+WUVnZxh0KHqLmtqk9+uyJSt1MknCuMWvSQ0u2+mqP707HjtKTRdHkhnM4yeOjm2cuE9apLm8pr3eC5Sln9oq0/9F5M2NStb1FUYLFMZP5toh57bbUeTty//wCsoVNct28S92KaglhpP5EsXaXmRzidlmF6P8iz6RXy8slbLtsmQrsrjHlUZfLsWK6EV9RtPsZsXacNRVWko1ye3dsf0mtS+rBZWWmyuVkOXmUeTPZFfmQaxu2+qY0u171s67Izpsvra6OptfxR3tB4+8Q8O5VpeJaycV0Vz8xL/wA2Tz0fKa5ZdOyyyyvyY7bY9HIxcJfcamVfReHfpg4tW4PX6LT6pr9+KcJL+9HqtP8Apc4LektRptRpZPbMa1PH2r8j4lC6FeycOX0ISsVjeZLHokc8uDGuk5co/R3DvFXh7iOHpOKRd/bzbHHH2PB2ox09iXl6ymcsZSrXM8+qeT8qRahnEOvXPcv03F9boWvoWovrfrCbRxv8k+m5/Rft+qZ0OMOXz7lOS25YpYDT6aVUk7tRrJejnclGPvtg/O+g8f8AiPTRivpbtgu1iz/E9Bp/0raiMcazQxn/AKUJGL/PlPTc5pfb7hxDXaCiiMZ6ixW4+tGbcpfxOLZdotRCM7NTrXZjGZznF49Mo8Bo/wBJPCLoQjqY6imb78uUj0Ok8YcB1EFXXrq5vG3mvBzyxz+43jcf17Dhms0+ipjTplPHrZa5v73kst1/Jc5KVUq8d3lv7Dz1et4ddXmvU0WZWVGuaRGvRwsUpU1ucm/7exztrckdOzWOWqlYr4Rz0Txt8jbXqLLq8WypdT78q5n95xYcMb38iXMv9Lqb5PUSr8qGlrrSWOZvLEtLIr4nG/WVKuN2q06WydDUXj54OO/D843w8riXF7Lcf/nmlFejO3RZdHMLHHr1cdkb1TTKDcdVRCWO0Oo3b6PGLj11y0lahXbq7rOXGXa5cvvuaIStlyylqLV/4ERlPWK1whTRbGL2nJtJhqdVqLJcl1dNaW37MnmHtdX5ykpW33WQg8xUYpY+1LYjPiaUXGdVzf8Asrcy05qsbjJtPq2yrUPnm5Sk9n0TJ3a6NdGstbsi9JqZJxwsSikRjq4qLjdoLXj1cUl9zJQ1erwq4uUa5LGNuhk1NUoSSslOG/VvIuRMWqNsLqcS0lbq6RTSyl8+pnpqqpudlcbefmyn5rxH1wui6kfMVOFDE0xSvnc0vLarT3x1M9mutTvnmblfRG6L/tQ5n97MnCfOs11sOJVqnTP6jorS+/Jt8+pJqUJprourZz7tbXBNSpueXn4UamUTq38Rprhao6W29Qz1xy4KqNNp7YWKbs5ns5WSaz9qMz43RGCj5Nuf7LK1xWu/bypwUVlpLqN+TrdKdNwDgWh1UbdNpa6r3s7fMlJrftlnRsfD43eVG+qcn15k3n78nPv4xRCUoS0jMq4tp5TanUq63026mbWpi9BTotLqLE52KTh0ipuKXywW30RnOL1M6vLgsRby2l7PB5n9c6aM2pWOtLdKPcd/iejUNONUvg7vuXadbX5hSaQ3N77HffgfxZ/+muNfgrPyB+B/Fffw1xr8FZ+R93T5G3ATx1TJRkl2O6vBPipf/LXGvwVn5E14J8Ur/wCW+M/grPyGjbi1csnvhe45t1yXLFTR2v8AAnxVjL8OcYS/3Oz8icfB3iZP/m9xjP8Audn5AcN2OT2jygrH0ecndXhDxNn/AJvcX/B2fkTh4P8AEyX/ADd4x+Cs/IqOJGc8+xfS582Vnc6y8H+JVj/3f4x+Ds/Iuj4S8S//AKf4v+Ds/IsRysWNrmeDXTdy4y1t0NtfhLxK8t8A4v8Ag7PyNVXg3xHhf+7/ABd/8HZ+RuJXNV82+bKZuqtrlF89mJY7I6MfB3iPy1H/AAe4sv8AhJ/kaqPB3iCHL/yBxRP/AHWf5GozXHlfCEHHNzk+iTLtJr3Ft+RNv0Z6HT+FuP8AmZ/UfEvt0s/yOlpvDPHK5Z/UXEHn/VpfkbjFcTScZ1slBLTKEI9Ga/17c4yjOEHY+j9Dq6jwxx+2KjHgfEYpdvo8l/Iel8JccpSf6i4i2/8AuJfkLWdPOW8R1ck+WS27pGJavXu2LfPh9W+h7JeEuPOWf1LxBRb7UPb+Bou8MceVaguBcQkvXyGNmnk4TdySc4qfdvI9PoG7Pj1mO+yPTUeEON/FzcC4hv8A9yyyPg/jKg1+peI5/wDoyJ2lXVch1aeVSrnrbX/spCt0WltqxC26WOzOzDwnxurHLwTX4/8AoyJvw7xymP7PgvEpN9lRL8hbEkseZnwdL6inJP1Zns4CpLnm1y+jZ61cG8RSynwLiWP93l+Rk1PAfEdseT9Q8TUf93l+Rm6Wbed0dX6vclW5Wey3QT1GpuscY0cnvg7dXhXxBDD/AFHxLL/7iX5GiXhrxEvqcD4jv/3EvyM1dVwofSWm7J1qPozHZqY1ycbtVH2Xod2fg7xBbJ8/BuJ4fZ0yK4+B+LVtSlwHiDf+7yf8jHZZjXFjqXZBxqsnJe0TLKOplPDi2vWR63/BbjUP6PgvEV/w0vyIz8M+IOVY4JxJv/d5fkZtam3mZ6O6SXLKuHrjqShXfDZSy/VHpK/CvHlLm/UvEd+v+Ly/IsfhrjkOnBeIvP8Aq8vyM7aeeohbn4uZZ75LZ6WOczk5Y7M7MvDnHVDbgnEk/wDd5fkVLw1x9vP6m4l+Hl+RmxY40q41/udfUzqUW2lBt9z0M/DHiCxrm4LxLH+7y/Ii/CnHorbgnEnn/V5fkFjj1uDWJJ/JFWZVSws4ydh+FfEMU3HgnE/w0/yIy8L+I2lngfE3/wANP8jUppydVq5Sr5I1w930OJy89svMrb3zldj2D8J+Ic/5D4n9unn+RW/CXH4p8vAuKPP+rT/INPP1pQWIQbTFGOpc20oJLpk70vCfiLZfqTii/wCGn+RGXhPxJGXw8E4m1/u0/wAim3KtjY4R55xbXaKFCzk2xJ+p2IeEfETz/wAg8Uz/ALvP8hvwj4jSw+A8U3/1af5DwjjXXLKVcHn1wWwlhLKbOwvB/iHtwLif4eX5DfhLxKk/+QeJtf7vL8iaRxpTSf1cr1K5yp35opv5HXfg/wASyy1wLieF/q0/yKv8DvEnNn9Q8Uz/ALtP8jPVZXGnZnHl0pNdyEJ3SljH3HoI+D/EqbxwHijT9dNP8icfBviWK24FxTPr9Hl+RlY49a5HiyS+3Bt0rpUsSsWO6wdKrwZ4hk1z8E4j75ol+Rv0vgrjMbOaXBNe/Z0yMarUc2/UaCFCw3GT265ORq9RRdB/DJvsltk9nf4M4rZVhcE13Xp5Mjm6rwp4ghBwp4BxFr1Wnl+Q61vceJnXs+Slx3236FUq5rZrbvg9Ld4S8UZaj4f4q0/9Wn+Rll4O8VdvD/Fvws/yJcbWplHn5UQ/fePmKcK47Lllg7k/BfiqaxLw/wAW/Cz/ACKZeCPFCe3h7i7z/qs/yM9K1Mo8/NRjkzT1NkFiM5Y9mekl4I8UttLw5xd/8JP8iizwN4rim/8ABvjH4Sf5FmFTvGHQ8et0sVFSs+89dwnxlZBRilKT7Hm/8AvFdjz/AIPcXX/CWL+RbR4K8WVy28O8ZXy0ln5GcuPf01OTT6twfxRfcoYW+Nsywkeo0/FLtTVGNnky9eWX958Y0vh7xfUkpeH+MJf7pZ+R6DhPDfE2nw5cD4xnrvpbF/I43iydJyYvq92pujVFU0KU30lzmHVw1+qSr1NOmdb+tGWZL7jzlS8ST5M8L4lFr/V5r+R2dI+OJ4s4XrpZ7ypl+Rm8eTUzxeT8Qfot4RxaE7pVVabUNt81bx/A+X8a/RFxLTOcuG3R1UV25cPB+jKtFxC7Ds4fqsr/ALuSRKGh4hGWP1ZqX7+XL8hjly4+kynHl7fjjiHh/ivDpSWr0N0VHZvleDmyTTxjDP21Lg+o1Ka1XCrpxfZ0PH9x5XxL+ibQ8Ur5ocKupuf79dbX8MHonNn9xxvFj9V+T1n0E89z7Nx79BvHNNzT4ZTfdHGVGVbyeG1P6O/GNFsoPwzxeeP3oaSck/tSO+Gcy9OOWHV5aEsE1Y9ttz0a8A+L+/hfjf4Kz8iz/ALxalv4Z41+Cs/I1ZUleZ8xvsJz65R6leAvFreF4Z4x+Ds/IjLwD4tSf/uxxrH+5WfkSQeX5vVk4zXdno/8AfFzeF4Z4z+Cs/Ia/R94x6/4L8a/BWfkb1Wa4MJrPUuVqffc7K/R/wCMHLH+C/G/wVn5FkPAHi+L38L8c/BWfkWSs1xo2P3ZdByfSTWDsrwJ4uit/DPGl/wVn5E4+CPFu2fDXGvwVn5Goy5EZzystl8ZNv4nn3OrDwP4tfTwzxr8HZ+RbHwR4t3/APdrjP4Oz8jQ5UfLWyeGxN8vT4jsrwN4sxv4a4z+Ds/Il/gN4s5Vjw3xj8JZ+QRxHOtpc0Hn5lSml0TPQrwN4tz8PhvjH26Sf5B/gN4tX/y1xj8JP8iVXDjYk3use48xl9bB2n4G8WJb+GuMP/g5/kNeBvFaf/NvjDz/AKpZ+RFcbkh0Ul95Gbda+sn8ju/4DeLHL/m3xhf8JP8AIa8C+LEv+bXGHn/VJ/kB5/6Q1HlUd/YdF6ntL4ZdsLY9DDwP4sey8NcXXz0c/wAgfgbxXHdeGuL5/wB0n+QHnbrbITwlFr1wCsi49Fk78vBPiuT+Lw3xj8HZ+RH/AAI8VL/5b4x+Ds/ImlcOD7KOxor5YvLkkdL/AAJ8Vx3XhvjP4Oz8gn4L8WPD/wAHOM/g7PyJYu3OtnvhSz7kVKHWT+I6a8GeK+n+DnGfwdn5EX4N8Urr4c4x+Ds/Iml25quik0pY9iDul0i8nT/wM8Tt/wDN7jGffR2fkNeDPFC6eHuMP/g7PyGjbjSnNd2ycbEuqz8jsPwd4ob/AObvGPwdn5DXgzxVh48OcYf/AAdn5EsWVyYTlW8wsnDPpLB0dF4m4tosR03ENRFLp8WSx+DfFOd/DvGPwdn5CXgzxQl/zb4x+Ds/IzcJfcWZWO7o/wBJniDTOLeojdj+3E7el/S9q1vrNDGyXdwZ4h+DfFSX/NzjGH/qdn5Eo+DfFS6eHeLvP+qWfkc7w436bnLlPt9S0X6U+F3JK+FtLfX4MpHodD4y4Pq4JU6ytzfaWx8LXgzxY3t4e4v+En+RKHgvxbB5Xh3jH4Wf5HK/y4/TpP6L9v0Tp9fTODlG2Mm+nxEXbKySah17nwfS8D8b6WcZVcI43Brp/itn5HpOG8S8e6L4b/DvFtTD30lif9xyy/lynp1x/ox+31W5aemHPbat/wDSOPdrdHK9tznLHRJ7HB0Wp4xrUo6zwtxquTe7ejnj+49LpOEa2VcYrhGsjB/2qJL+R58uLKX0748mN+1lHFKfo8pSVmY/VSRTXxCepy/KtbzvzHWXCdZVX+y4fqW8dPKZmeh4z0hwzVL5VMkwy/Dvj+s/mT5Wnp5LPozFZZqpfDDT2ddvi2PQabRcVSxZw7Vt4x/RMqs4dxaMv2eg1j7/ANG1gvxX8T5J+sGm0WushiMVCT75K9VpuI0Ll5XOXszoVV8apm5LhmulJdF5Twxy1HHZyeeB63/0pF+K/heX/rgXU8RcknWltvLJydTZrdGuafmN56xR7OqHGZSfNwbWJ+9UsBZoOIWxUbeE62XypeF/Az8WX41OXF4yvX3tOM6bZp/2oohfpuIaqjlrp8pZ2l1we4jwjVtKP6r1aWP+ykRs4dxOqPLTwrVyi9v6Jjpl+L8uP68Nw7hWs09jlqcXzf1W0b9Rpbq8Y09b5ttkd2zgvFm1KPDtcmt/6KRP9U8Zui+fh2srlHo1S3kzePO/ROTGfb7kAmB+hfEMQCAeQyAAGQyAAGQyAgHkMiABhkQAPIZAADIZAADIZEADyGRAA8hkAAMjyIADIZEMB5FkQAPICAB5DIAABkBAPIZEADyMiAEgIjAeQTEADyIAAMhkQAMMiAB5AAAAyAAAZEADAQAMBAAx5EABkeRAA8iAQDFgAJoGBiGUAMAAAAQ0DI3kQAAhsQANACAeAAADIbiAAGIAGGRDAM4DIAAAAgHkBAAwEADAA7gAZAADICAAGIAGAhgAIAAAAAB5AQAMQAADACaAsAAF0ABANAAAABgIBgADQYbCAaAAAAAIMgAxDAAEAAADYCAMg/cBgIADIZEADyAgAMjyIAHkBAAxiEBIBAAxAAAAAAxDAAAAAQAAAAAADEMAAAAAAQDEAAAAAAMBAMBAAxALIDYCGAAAwAAAAABAAAAAAAAAhgAAIYAIOwAGdgAPsAMhkQAAAAAAAA8hkQAPICABgIAGAdg7AGQAGABkBAMBAAwAQD7e4CAAyPIgAeRZAPsAeWGRAAwyHYQEhNiY+iAMgIf2AAB9gAAxDAAAQBnYGxAAZHkQAMYkAAMAAAAAAAABDF8wABDABdhhgAAAGAgAGACGAAAAAgAAAAAAGIYCGAAAhiABiGgAPmAwEMAAAAABgAAIYgABiGAAAIAAAAQAAAAMAGAgRAAw3AoO24hiAAAAAAGAAAAAxAAAAAMQMAAYgIGIA7FAwACAAAAPQBgAuwAGAAAAoQAAAAAAAAwEMAABDEAAAAAAAAMAAAAAAQAAAAAADABDAAAQwAAEMA7AAyBDYAUAAACYAwAQD7CAAAAGAAAwAAAAAAAAAEIEAAD6AAAMQwAAABAMQB2EMQDEAwEAAAAAwAAEAxAMAAOwYAAAAGAZDIAAAAADEAxAADAAAAExgACDugBgAAAAADEHYAAAyCAOgIAAAAAAAAAAAAAAABgIAGGNxD7AABkAAADIAAAQAfMAABiABiDO4wEAAwAAAoQAAAAAAwAAAAEAAAAAAADAAAAEMAEMQAAAADEADAMgAAAAAmAwAA/vAAYxAAwAAABAA2JAAAIYAAAIBgAAAxAQMAAoAAAEAgAYCAAGIAH2AAAMh8wEA8iAAAAAAABgACGAAIAAAAAAAAYCGAwyIAG2LIAAAAAMBMEAwEMADIgYBkBAAMYhgGdgEADAAABAAB2AAAAAAAYCAYAIAGIAAAAAGAAAAAAAgAYuwAAdgAYB2AQAMBAA8gIAAAAAAAAYCGABkQAAAAAADAQxDAAyAgGIAAAAAAAABhkAAAEADEAAAAADQCGAAAAMCIASEAgDsAAAwAAABAAAAAPsAgAkAkCAYAAEQAAAAAAAAAAAAAAAAAAAAAAAAABiAAAAAAAAANwAAGAhgIYhgGAAAAOwdhAMAAAAQAAAABuAAAAAAAAAAAAAAAAAAAAAAAxAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAxAAAAAGQAAAAANwAAGIAAAAAAAAAAAAAAAAAAAAAAAAAAB9hAMQxAAAAAHYAAAAAAAABiAAAAAAAAAAAAH3DIAAxMAAQAAAAAAAAAAAADEHQAAAGAgH2EAxAAAAAAAAAAAAAAAAAAAAIAAYCGAPoAAAAAdwAQIYCAYgAAGAhgACAAAAAAAAAAABgIAAAAAAAyAAAxAAwAAAQAAAAAAAAAADABDEAAAAAAAAADAQwEAxDEAAAAADEAAMAEMBAAADAAGACQdhr5B2AAAAAAABAMQAADAQAAAMAAQAAAAAAAAAHYAGAgGIAAAAAAAABiAYgAAGhAAwAAAQAAAMQAAAABgfYMAACABgAgGAAACAAAAGAgGAAAAACAAAAAAAYAAAAAACAYCAAGIAG+ghgAAAAIBiAAAAAAABgAAAMAABAAAAAADAAAAAAAOwAGBD7CAAAYCAYAAAAAIAAAAAAAABgAAAAACAAAAAAH2AAAOwAAAACABiAAGIYAAAADEAAAAAB2ENADAAAAAAAQxAAAAAAwAQwAAAAAGIAAAAAAYAAhgAAIYgGIYAMAACIAAAAAAAAAMZEYAwAAABAAAAAAAADEMAAAABAMQAAAADEADAAAAAAEAxAAAAAMQwAAABDAQAAAAAAAMAAAABAMQAAAAAMAAAAAAAAQDEAAAdgGAAAAAAGQABAA2IAAAAYAAAAAIAAAAAAAABiGAAAdgDsAAAuwAAAAwAQwAAABAMBAAwECAYAH2AAAAAIYgAAAAAAAYAIBgAgGAgAAAAABgAAAAAgAAAAABiGAwEMCIAAAAAADwIfYAwAwAWAGACEMAEA8A0AgAYCGIAAAAAAAAAAAAYgAYgAAAAAAAAAAGAAIAGIAAAAAAAAAGAgGIAAAAAAAAAAYYAQDDACAfYAEA8AugCHgYgEBIQCAYAIAAAAAAAAAGAgAYgAAAAAAAAAAAAGIAGAYAAAAAQw7AAhiGACAAAAAAAYfYAdEGwPoGAAAGAgAQAAAAAAAAxAAxAAAAAAAH2DAQwABDBiAAAAAAGAgAAAYhgAxDAiA0AAIYwEMAAAAAAQwAQwAAAAAAAQAxDYAIBiAAAAAAAAAAAAAAAAAAABgAgGAgAAAAAAAAAAAAAAAAABoBDAAABgAAAAAhgAAIYCGIYAAAAACABAAwAQDAQAACHgAABDYfMBAPsACAAAAGAAAYGAuwDABDEMBAMAAQwAQwABAMQDEMAEAwAAAAEMAAAAAEAwAXcBgAh4EMBBsMQA0AwAAAAAAABAMQACAYC2AYgAA9AAAQCAYN+gu4AMEAwAAAAAAABDAAAAAAAAAAAAAAAAAAEwa2GAEegDAAEAAAAAAAAAAMEAAMXcAEMAEAxAAAAAAAAAAAA8AMBYBDFkBgAAAAAAAAAAAAACGAAAAAAAAAAAAAAAAAAAAAAAAAAAAxDABNAAwExgAB0AAABDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEMAEMBAMAAAAAAAAAAAAAEMAABMMgABkMgIBiAAAEB//9k=";var Nv="data:image/jpeg;base64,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";var Fv="data:image/webp;base64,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";var T=R(Z()),Wx=Object.fromEntries(Qn.map(({url:e},t)=>[e,[Gv,Nv,Fv][t]]));function Qv({text:e,copyButton:t,children:a}){let o=(0,Mt.useRef)(null),i=(0,Mt.useRef)(e);return i.current=e,(0,Mt.useEffect)(()=>{o.current.replaceChildren(t(a,()=>i.current))},[a,t]),(0,T.jsx)("span",{ref:o})}function qv({value:e,label:t,change:a}){let o=e.match(/^#([a-f\d]{6})([a-f\d]{2})?$/i);return o?(0,T.jsx)("input",{type:"color","aria-label":t,value:`#${o[1]}`,onChange:i=>a(i.target.value+(o[2]||""))}):(0,T.jsx)("input",{type:"text","aria-label":t,defaultValue:e,onBlur:i=>{CSS.supports("color",i.target.value)?a(i.target.value):i.target.value=e}},e)}function Jx({name:e,value:t,options:a,change:o}){if(Array.isArray(t))return(0,T.jsxs)("fieldset",{className:"shader-swatches",children:[(0,T.jsx)("legend",{children:e}),t.map((i,l)=>(0,T.jsx)(qv,{value:i,label:`${e} ${l+1}`,change:r=>o(t.map((n,s)=>s===l?r:n))},l)),t.length<8&&(0,T.jsx)("button",{type:"button",onClick:()=>o([...t,"#ffffff"]),children:"添加颜色"}),t.length>2&&(0,T.jsx)("button",{type:"button",onClick:()=>o(t.slice(0,-1)),children:"删除末色"})]});if(a)return(0,T.jsxs)("label",{children:[e,(0,T.jsx)("select",{value:t,onChange:i=>o(i.target.value),children:Object.keys(a).map(i=>(0,T.jsx)("option",{children:i},i))})]});if(typeof t=="boolean")return(0,T.jsxs)("label",{children:[e,(0,T.jsx)("input",{type:"checkbox",checked:t,onChange:i=>o(i.target.checked)})]});if(typeof t=="number"){let[i,l,r]=Yv[e]||[0,t>1?Math.ceil(t*2):1,Number.isInteger(t)?1:.01];return(0,T.jsxs)("label",{children:[(0,T.jsxs)("span",{children:[e,(0,T.jsx)("output",{children:t})]}),(0,T.jsx)("input",{type:"range","aria-label":e,min:Math.min(i,t),max:Math.max(l,t),step:r,value:t,onChange:n=>o(Number(n.target.value))})]})}return typeof t=="string"?(0,T.jsxs)("label",{children:[e,(0,T.jsx)(qv,{value:t,label:e,change:o})]}):null}function Px({copyButton:e}){let[t,a]=(0,Mt.useState)("all"),[o,i]=(0,Mt.useState)(Pl[0]),[l,r]=(0,Mt.useState)(0),[n,s]=(0,Mt.useState)(()=>Mm(o)),[c,g]=(0,Mt.useState)(!1),[p,m]=(0,Mt.useState)(!1),[h,x]=(0,Mt.useState)(!1),y=(0,Mt.useRef)(null);(0,Mt.useEffect)(()=>{let b=document.createElement("canvas").getContext("webgl2");x(!!b),b?.getExtension("WEBGL_lose_context")?.loseContext();let U=matchMedia("(prefers-reduced-motion: reduce)"),w=()=>m(U.matches);w(),U.addEventListener("change",w);let k=new IntersectionObserver(([q])=>g(q.isIntersecting));return k.observe(y.current),()=>{k.disconnect(),U.removeEventListener("change",w)}},[]);let v=Pl.filter(b=>t==="all"||b.category===t),u=kv(o),f=u.filter(b=>n[b]!==void 0).map(b=>`      ${b}={${JSON.stringify(n[b])}}`);o.defaultImage&&f.push('      image="/your-image.jpg"');let d=`import { ${o.nameEn} } from '@paper-design/shaders-react'

export function Background() {
  return (
    <${o.nameEn}
${f.join(`
`)}
      style={{ width: '100%', height: '100%' }}
    />
  )
}`,_=o.Component;function C(b){i(b),r(0),s(Mm(b))}function B(b){r(b),s({...o.presets[b].params,...o.defaultImage?{image:n.image}:{}})}function S(b,U){s(w=>({...w,[b]:U}))}return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)("p",{className:"shader-help",children:[Pl.length," 种 WebGL2 着色器。选择效果与预设，调好参数后复制 React 代码。"]}),(0,T.jsxs)("div",{className:"shader-tools",children:[(0,T.jsxs)("label",{children:["分类",(0,T.jsxs)("select",{value:t,onChange:b=>{let U=b.target.value;a(U),U!=="all"&&o.category!==U&&C(Pl.find(w=>w.category===U))},children:[(0,T.jsx)("option",{value:"all",children:"全部"}),Vv.map(b=>(0,T.jsx)("option",{value:b.id,children:b.nameZh},b.id))]})]}),(0,T.jsxs)("label",{children:["着色器",(0,T.jsx)("select",{value:o.id,onChange:b=>C(v.find(U=>U.id===b.target.value)),children:v.map(b=>(0,T.jsxs)("option",{value:b.id,children:[b.nameZh," · ",b.nameEn]},b.id))})]}),(0,T.jsxs)("label",{children:["预设",(0,T.jsx)("select",{value:l,onChange:b=>B(Number(b.target.value)),children:o.presets.map((b,U)=>(0,T.jsx)("option",{value:U,children:b.name},U))})]}),o.defaultImage&&(0,T.jsxs)("label",{children:["源图像",(0,T.jsx)("select",{value:n.image,onChange:b=>S("image",b.target.value),children:Qn.map(b=>(0,T.jsx)("option",{value:b.url,children:b.nameZh},b.url))})]})]}),(0,T.jsxs)("div",{className:"shader-panel",children:[(0,T.jsx)("div",{className:"shader-stage",ref:y,"aria-label":`${o.nameZh}预览`,children:h?(0,T.jsx)(_,{...n,...o.defaultImage?{image:Wx[n.image]}:{},...!c||p?{speed:0}:{},maxPixelCount:1e6,style:{width:"100%",height:"100%"}},o.id):(0,T.jsx)("p",{children:"此浏览器无法启用 WebGL2。仍可调参并复制代码。"})}),(0,T.jsxs)("div",{className:"shader-sidebar",children:[(0,T.jsx)("h3",{children:o.nameZh}),(0,T.jsx)("p",{children:o.descZh}),(0,T.jsx)("div",{className:"shader-parameters","aria-label":"参数调节",children:u.map(b=>(0,T.jsx)(Jx,{name:b,value:n[b],options:o.enums?.[b],change:U=>S(b,U)},b))}),(0,T.jsx)("button",{type:"button",onClick:()=>C(o),children:"重置参数"})]})]}),(0,T.jsxs)("div",{className:"shader-help",children:[(0,T.jsx)(Qv,{copyButton:e,text:"npm install @paper-design/shaders-react@0.0.80",children:"复制安装命令"})," ",(0,T.jsx)(Qv,{copyButton:e,text:d,children:"复制 React 代码"}),(0,T.jsx)("pre",{className:"shader-code",tabIndex:0,children:(0,T.jsx)("code",{children:d})})]})]})}window.renderStyleKitShaders=(e,t)=>(0,Hv.createRoot)(e).render((0,T.jsx)(Px,{copyButton:t}));})();
/*! Bundled license information:

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
