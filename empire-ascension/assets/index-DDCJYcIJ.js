(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))s(u);new MutationObserver(u=>{for(const f of u)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function a(u){const f={};return u.integrity&&(f.integrity=u.integrity),u.referrerPolicy&&(f.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?f.credentials="include":u.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(u){if(u.ep)return;u.ep=!0;const f=a(u);fetch(u.href,f)}})();function tM(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var Vh={exports:{}},oe={};var Lv;function eM(){if(Lv)return oe;Lv=1;var o=Symbol.for("react.transitional.element"),n=Symbol.for("react.portal"),a=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),_=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),M=Symbol.iterator;function b(z){return z===null||typeof z!="object"?null:(z=M&&z[M]||z["@@iterator"],typeof z=="function"?z:null)}var R={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,S={};function I(z,ct,J){this.props=z,this.context=ct,this.refs=S,this.updater=J||R}I.prototype.isReactComponent={},I.prototype.setState=function(z,ct){if(typeof z!="object"&&typeof z!="function"&&z!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,z,ct,"setState")},I.prototype.forceUpdate=function(z){this.updater.enqueueForceUpdate(this,z,"forceUpdate")};function P(){}P.prototype=I.prototype;function U(z,ct,J){this.props=z,this.context=ct,this.refs=S,this.updater=J||R}var V=U.prototype=new P;V.constructor=U,y(V,I.prototype),V.isPureReactComponent=!0;var H=Array.isArray;function O(){}var Y={H:null,A:null,T:null,S:null},w=Object.prototype.hasOwnProperty;function C(z,ct,J){var nt=J.ref;return{$$typeof:o,type:z,key:ct,ref:nt!==void 0?nt:null,props:J}}function G(z,ct){return C(z.type,ct,z.props)}function it(z){return typeof z=="object"&&z!==null&&z.$$typeof===o}function ut(z){var ct={"=":"=0",":":"=2"};return"$"+z.replace(/[=:]/g,function(J){return ct[J]})}var gt=/\/+/g;function lt(z,ct){return typeof z=="object"&&z!==null&&z.key!=null?ut(""+z.key):ct.toString(36)}function W(z){switch(z.status){case"fulfilled":return z.value;case"rejected":throw z.reason;default:switch(typeof z.status=="string"?z.then(O,O):(z.status="pending",z.then(function(ct){z.status==="pending"&&(z.status="fulfilled",z.value=ct)},function(ct){z.status==="pending"&&(z.status="rejected",z.reason=ct)})),z.status){case"fulfilled":return z.value;case"rejected":throw z.reason}}throw z}function at(z,ct,J,nt,yt){var Ut=typeof z;(Ut==="undefined"||Ut==="boolean")&&(z=null);var bt=!1;if(z===null)bt=!0;else switch(Ut){case"bigint":case"string":case"number":bt=!0;break;case"object":switch(z.$$typeof){case o:case n:bt=!0;break;case v:return bt=z._init,at(bt(z._payload),ct,J,nt,yt)}}if(bt)return yt=yt(z),bt=nt===""?"."+lt(z,0):nt,H(yt)?(J="",bt!=null&&(J=bt.replace(gt,"$&/")+"/"),at(yt,ct,J,"",function(L){return L})):yt!=null&&(it(yt)&&(yt=G(yt,J+(yt.key==null||z&&z.key===yt.key?"":(""+yt.key).replace(gt,"$&/")+"/")+bt)),ct.push(yt)),1;bt=0;var Mt=nt===""?".":nt+":";if(H(z))for(var Yt=0;Yt<z.length;Yt++)nt=z[Yt],Ut=Mt+lt(nt,Yt),bt+=at(nt,ct,J,Ut,yt);else if(Yt=b(z),typeof Yt=="function")for(z=Yt.call(z),Yt=0;!(nt=z.next()).done;)nt=nt.value,Ut=Mt+lt(nt,Yt++),bt+=at(nt,ct,J,Ut,yt);else if(Ut==="object"){if(typeof z.then=="function")return at(W(z),ct,J,nt,yt);throw ct=String(z),Error("Objects are not valid as a React child (found: "+(ct==="[object Object]"?"object with keys {"+Object.keys(z).join(", ")+"}":ct)+"). If you meant to render a collection of children, use an array instead.")}return bt}function j(z,ct,J){if(z==null)return z;var nt=[],yt=0;return at(z,nt,"","",function(Ut){return ct.call(J,Ut,yt++)}),nt}function _t(z){if(z._status===-1){var ct=z._result,J=ct();J.then(function(nt){(z._status===0||z._status===-1)&&(z._status=1,z._result=nt,J.status===void 0&&(J.status="fulfilled",J.value=nt))},function(nt){(z._status===0||z._status===-1)&&(z._status=2,z._result=nt,J.status===void 0&&(J.status="rejected",J.reason=nt))}),z._status===-1&&(z._status=0,z._result=J)}if(z._status===1)return z._result.default;throw z._result}var St=typeof reportError=="function"?reportError:function(z){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var ct=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof z=="object"&&z!==null&&typeof z.message=="string"?String(z.message):String(z),error:z});if(!window.dispatchEvent(ct))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",z);return}console.error(z)};function Ht(z){var ct=Y.T,J={};J.types=ct!==null?ct.types:null,Y.T=J;try{var nt=z(),yt=Y.S;yt!==null&&yt(J,nt),typeof nt=="object"&&nt!==null&&typeof nt.then=="function"&&nt.then(O,St)}catch(Ut){St(Ut)}finally{ct!==null&&J.types!==null&&(ct.types=J.types),Y.T=ct}}function re(z){var ct=Y.T;if(ct!==null){var J=ct.types;J===null?ct.types=[z]:J.indexOf(z)===-1&&J.push(z)}else Ht(re.bind(null,z))}var Ee={map:j,forEach:function(z,ct,J){j(z,function(){ct.apply(this,arguments)},J)},count:function(z){var ct=0;return j(z,function(){ct++}),ct},toArray:function(z){return j(z,function(ct){return ct})||[]},only:function(z){if(!it(z))throw Error("React.Children.only expected to receive a single React element child.");return z}};return oe.Activity=m,oe.Children=Ee,oe.Component=I,oe.Fragment=a,oe.Profiler=u,oe.PureComponent=U,oe.StrictMode=s,oe.Suspense=_,oe.ViewTransition=x,oe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Y,oe.__COMPILER_RUNTIME={__proto__:null,c:function(z){return Y.H.useMemoCache(z)}},oe.addTransitionType=re,oe.cache=function(z){return function(){return z.apply(null,arguments)}},oe.cacheSignal=function(){return null},oe.cloneElement=function(z,ct,J){if(z==null)throw Error("The argument must be a React element, but you passed "+z+".");var nt=y({},z.props),yt=z.key;if(ct!=null)for(Ut in ct.key!==void 0&&(yt=""+ct.key),ct)!w.call(ct,Ut)||Ut==="key"||Ut==="__self"||Ut==="__source"||Ut==="ref"&&ct.ref===void 0||(nt[Ut]=ct[Ut]);var Ut=arguments.length-2;if(Ut===1)nt.children=J;else if(1<Ut){for(var bt=Array(Ut),Mt=0;Mt<Ut;Mt++)bt[Mt]=arguments[Mt+2];nt.children=bt}return C(z.type,yt,nt)},oe.createContext=function(z){return z={$$typeof:h,_currentValue:z,_currentValue2:z,_threadCount:0,Provider:null,Consumer:null},z.Provider=z,z.Consumer={$$typeof:f,_context:z},z},oe.createElement=function(z,ct,J){var nt,yt={},Ut=null;if(ct!=null)for(nt in ct.key!==void 0&&(Ut=""+ct.key),ct)w.call(ct,nt)&&nt!=="key"&&nt!=="__self"&&nt!=="__source"&&(yt[nt]=ct[nt]);var bt=arguments.length-2;if(bt===1)yt.children=J;else if(1<bt){for(var Mt=Array(bt),Yt=0;Yt<bt;Yt++)Mt[Yt]=arguments[Yt+2];yt.children=Mt}if(z&&z.defaultProps)for(nt in bt=z.defaultProps,bt)yt[nt]===void 0&&(yt[nt]=bt[nt]);return C(z,Ut,yt)},oe.createRef=function(){return{current:null}},oe.forwardRef=function(z){return{$$typeof:d,render:z}},oe.isValidElement=it,oe.lazy=function(z){return{$$typeof:v,_payload:{_status:-1,_result:z},_init:_t}},oe.memo=function(z,ct){return{$$typeof:g,type:z,compare:ct===void 0?null:ct}},oe.startTransition=Ht,oe.unstable_useCacheRefresh=function(){return Y.H.useCacheRefresh()},oe.use=function(z){return Y.H.use(z)},oe.useActionState=function(z,ct,J){return Y.H.useActionState(z,ct,J)},oe.useCallback=function(z,ct){return Y.H.useCallback(z,ct)},oe.useContext=function(z){return Y.H.useContext(z)},oe.useDebugValue=function(){},oe.useDeferredValue=function(z,ct){return Y.H.useDeferredValue(z,ct)},oe.useEffect=function(z,ct){return Y.H.useEffect(z,ct)},oe.useEffectEvent=function(z){return Y.H.useEffectEvent(z)},oe.useId=function(){return Y.H.useId()},oe.useImperativeHandle=function(z,ct,J){return Y.H.useImperativeHandle(z,ct,J)},oe.useInsertionEffect=function(z,ct){return Y.H.useInsertionEffect(z,ct)},oe.useLayoutEffect=function(z,ct){return Y.H.useLayoutEffect(z,ct)},oe.useMemo=function(z,ct){return Y.H.useMemo(z,ct)},oe.useOptimistic=function(z,ct){return Y.H.useOptimistic(z,ct)},oe.useReducer=function(z,ct,J){return Y.H.useReducer(z,ct,J)},oe.useRef=function(z){return Y.H.useRef(z)},oe.useState=function(z){return Y.H.useState(z)},oe.useSyncExternalStore=function(z,ct,J){return Y.H.useSyncExternalStore(z,ct,J)},oe.useTransition=function(){return Y.H.useTransition()},oe.version="19.3.1",oe}var Ov;function gp(){return Ov||(Ov=1,Vh.exports=eM()),Vh.exports}var er=gp();const Pe=tM(er);var Xh={exports:{}},jo={},qh={exports:{}},Yh={};var zv;function nM(){return zv||(zv=1,(function(o){function n(W,at){var j=W.length;W.push(at);t:for(;0<j;){var _t=j-1>>>1,St=W[_t];if(0<u(St,at))W[_t]=at,W[j]=St,j=_t;else break t}}function a(W){return W.length===0?null:W[0]}function s(W){if(W.length===0)return null;var at=W[0],j=W.pop();if(j!==at){W[0]=j;t:for(var _t=0,St=W.length,Ht=St>>>1;_t<Ht;){var re=2*(_t+1)-1,Ee=W[re],z=re+1,ct=W[z];if(0>u(Ee,j))z<St&&0>u(ct,Ee)?(W[_t]=ct,W[z]=j,_t=z):(W[_t]=Ee,W[re]=j,_t=re);else if(z<St&&0>u(ct,j))W[_t]=ct,W[z]=j,_t=z;else break t}}return at}function u(W,at){var j=W.sortIndex-at.sortIndex;return j!==0?j:W.id-at.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var _=[],g=[],v=1,m=null,x=3,M=!1,b=!1,R=!1,y=!1,S=typeof setTimeout=="function"?setTimeout:null,I=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;function U(W){for(var at=a(g);at!==null;){if(at.callback===null)s(g);else if(at.startTime<=W)s(g),at.sortIndex=at.expirationTime,n(_,at);else break;at=a(g)}}function V(W){if(R=!1,U(W),!b)if(a(_)!==null)b=!0,H||(H=!0,it());else{var at=a(g);at!==null&&lt(V,at.startTime-W)}}var H=!1,O=-1,Y=5,w=-1;function C(){return y?!0:!(o.unstable_now()-w<Y)}function G(){if(y=!1,H){var W=o.unstable_now();w=W;var at=!0;try{t:{b=!1,R&&(R=!1,I(O),O=-1),M=!0;var j=x;try{e:{for(U(W),m=a(_);m!==null&&!(m.expirationTime>W&&C());){var _t=m.callback;if(typeof _t=="function"){m.callback=null,x=m.priorityLevel;var St=_t(m.expirationTime<=W);if(W=o.unstable_now(),typeof St=="function"){m.callback=St,U(W),at=!0;break e}m===a(_)&&s(_),U(W)}else s(_);m=a(_)}if(m!==null)at=!0;else{var Ht=a(g);Ht!==null&&lt(V,Ht.startTime-W),at=!1}}break t}finally{m=null,x=j,M=!1}at=void 0}}finally{at?it():H=!1}}}var it;if(typeof P=="function")it=function(){P(G)};else if(typeof MessageChannel<"u"){var ut=new MessageChannel,gt=ut.port2;ut.port1.onmessage=G,it=function(){gt.postMessage(null)}}else it=function(){S(G,0)};function lt(W,at){O=S(function(){W(o.unstable_now())},at)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(W){W.callback=null},o.unstable_forceFrameRate=function(W){0>W||125<W?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Y=0<W?Math.floor(1e3/W):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(W){switch(x){case 1:case 2:case 3:var at=3;break;default:at=x}var j=x;x=at;try{return W()}finally{x=j}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(W,at){switch(W){case 1:case 2:case 3:case 4:case 5:break;default:W=3}var j=x;x=W;try{return at()}finally{x=j}},o.unstable_scheduleCallback=function(W,at,j){var _t=o.unstable_now();switch(typeof j=="object"&&j!==null?(j=j.delay,j=typeof j=="number"&&0<j?_t+j:_t):j=_t,W){case 1:var St=-1;break;case 2:St=250;break;case 5:St=1073741823;break;case 4:St=1e4;break;default:St=5e3}return St=j+St,W={id:v++,callback:at,priorityLevel:W,startTime:j,expirationTime:St,sortIndex:-1},j>_t?(W.sortIndex=j,n(g,W),a(_)===null&&W===a(g)&&(R?(I(O),O=-1):R=!0,lt(V,j-_t))):(W.sortIndex=St,n(_,W),b||M||(b=!0,H||(H=!0,it()))),W},o.unstable_shouldYield=C,o.unstable_wrapCallback=function(W){var at=x;return function(){var j=x;x=at;try{return W.apply(this,arguments)}finally{x=j}}}})(Yh)),Yh}var Pv;function iM(){return Pv||(Pv=1,qh.exports=nM()),qh.exports}var kh={exports:{}},Rn={};var Iv;function aM(){if(Iv)return Rn;Iv=1;var o=gp();function n(v){var m="https://react.dev/errors/"+v;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)m+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+v+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function a(){}var s={d:{f:a,r:function(){throw Error(n(522))},D:a,C:a,L:a,m:a,X:a,S:a,M:a},p:0,findDOMNode:null},u=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,m,x){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u,key:M==null?null:M===h?h:""+M,children:v,containerInfo:m,implementation:x}}var _=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(v,m){if(v==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return Rn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Rn.browser=function(v){return{$$typeof:f,_reason:v}},Rn.createPortal=function(v,m){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(n(299));return d(v,m,null,x)},Rn.flushSync=function(v){var m=_.T,x=s.p;try{if(_.T=null,s.p=2,v)return v()}finally{_.T=m,s.p=x,s.d.f()}},Rn.preconnect=function(v,m){typeof v=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,s.d.C(v,m))},Rn.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},Rn.preinit=function(v,m){if(typeof v=="string"&&m&&typeof m.as=="string"){var x=m.as,M=g(x,m.crossOrigin),b=typeof m.integrity=="string"?m.integrity:void 0,R=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;x==="style"?s.d.S(v,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:M,integrity:b,fetchPriority:R}):x==="script"&&s.d.X(v,{crossOrigin:M,integrity:b,fetchPriority:R,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},Rn.preinitModule=function(v,m){if(typeof v=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var x=g(m.as,m.crossOrigin);s.d.M(v,{crossOrigin:x,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&s.d.M(v)},Rn.preload=function(v,m){if(typeof v=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var x=m.as,M=g(x,m.crossOrigin);s.d.L(v,x,{crossOrigin:M,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},Rn.preloadModule=function(v,m){if(typeof v=="string")if(m){var x=g(m.as,m.crossOrigin);s.d.m(v,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:x,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else s.d.m(v)},Rn.requestFormReset=function(v){s.d.r(v)},Rn.unstable_batchedUpdates=function(v,m){return v(m)},Rn.useFormState=function(v,m,x){return _.H.useFormState(v,m,x)},Rn.useFormStatus=function(){return _.H.useHostTransitionStatus()},Rn.version="19.3.1",Rn}var Bv;function rM(){if(Bv)return kh.exports;Bv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(n){console.error(n)}}return o(),kh.exports=aM(),kh.exports}var Fv;function sM(){if(Fv)return jo;Fv=1;var o=iM(),n=gp(),a=rM();function s(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)e+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var e=t,i=e;i&&!i.alternate;)e=i,(e.flags&4098)!==0&&(t=e.return),i=e.return;for(;e.return;)e=e.return;return e.tag===3?t:null}function h(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function d(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function _(t){if(f(t)!==t)throw Error(s(188))}function g(t){var e=t.alternate;if(!e){if(e=f(t),e===null)throw Error(s(188));return e!==t?null:t}for(var i=t,r=e;;){var l=i.return;if(l===null)break;var c=l.alternate;if(c===null){if(r=l.return,r!==null){i=r;continue}break}if(l.child===c.child){for(c=l.child;c;){if(c===i)return _(l),t;if(c===r)return _(l),e;c=c.sibling}throw Error(s(188))}if(i.return!==r.return)i=l,r=c;else{for(var p=!1,E=l.child;E;){if(E===i){p=!0,i=l,r=c;break}if(E===r){p=!0,r=l,i=c;break}E=E.sibling}if(!p){for(E=c.child;E;){if(E===i){p=!0,i=c,r=l;break}if(E===r){p=!0,r=c,i=l;break}E=E.sibling}if(!p)throw Error(s(189))}}if(i.alternate!==r)throw Error(s(190))}if(i.tag!==3)throw Error(s(188));return i.stateNode.current===i?t:e}function v(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=v(t),e!==null)return e;t=t.sibling}return null}function m(t,e,i,r,l,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&i(t,r,l,c)||(t.tag!==22||t.memoizedState===null)&&(e||t.tag!==5&&t.tag!==27)&&m(t.child,e,i,r,l,c))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var e=!1;for(t=t.return;t!==null&&(t.tag===4&&(e=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return e}function b(t){var e=[null,null],i=x(t);return i===null||R(e,t,i.child,{foundSelf:!1}),e}function R(t,e,i,r){for(;i!==null;){if(i===e)r.foundSelf=!0;else if(i.tag===5||i.tag===27||i.tag===6){if(r.foundSelf)return t[1]=i,!0;t[0]=i}else if((i.tag!==22||i.memoizedState===null)&&R(t,e,i.child,r))return!0;i=i.sibling}return!1}function y(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var S=null,I=null;function P(t,e,i){return t===i?!0:t===e?(S=t,!0):!1}function U(t,e,i){return t===i?(I=t,!1):t===e?(I!==null&&(S=t),!0):!1}function V(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function H(t,e,i){for(var r=0,l=t;l;l=i(l))r++;l=0;for(var c=e;c;c=i(c))l++;for(;0<r-l;)t=i(t),r--;for(;0<l-r;)e=i(e),l--;for(;r--;){if(t===e||e!==null&&t===e.alternate)return t;t=i(t),e=i(e)}return null}var O=Object.assign,Y=Symbol.for("react.element"),w=Symbol.for("react.transitional.element"),C=Symbol.for("react.portal"),G=Symbol.for("react.fragment"),it=Symbol.for("react.strict_mode"),ut=Symbol.for("react.profiler"),gt=Symbol.for("react.consumer"),lt=Symbol.for("react.context"),W=Symbol.for("react.forward_ref"),at=Symbol.for("react.suspense"),j=Symbol.for("react.suspense_list"),_t=Symbol.for("react.memo"),St=Symbol.for("react.lazy"),Ht=Symbol.for("react.activity"),re=Symbol.for("react.legacy_hidden"),Ee=Symbol.for("react.memo_cache_sentinel"),z=Symbol.for("react.view_transition"),ct=Symbol.for("react.recoverable"),J=Symbol.iterator;function nt(t){return t===null||typeof t!="object"?null:(t=J&&t[J]||t["@@iterator"],typeof t=="function"?t:null)}var yt=Symbol.for("react.client.reference");function Ut(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===yt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case G:return"Fragment";case ut:return"Profiler";case it:return"StrictMode";case at:return"Suspense";case j:return"SuspenseList";case Ht:return"Activity";case z:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case C:return"Portal";case lt:return t.displayName||"Context";case gt:return(t._context.displayName||"Context")+".Consumer";case W:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case _t:return e=t.displayName||null,e!==null?e:Ut(t.type)||"Memo";case St:e=t._payload,t=t._init;try{return Ut(t(e))}catch{}}return null}var bt=Array.isArray,Mt=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Yt=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,L={pending:!1,data:null,method:null,action:null},He=[],ae=-1;function Kt(t){return{current:t}}function Nt(t){0>ae||(t.current=He[ae],He[ae]=null,ae--)}function ne(t,e){ae++,He[ae]=t.current,t.current=e}var Bt=Kt(null),se=Kt(null),qe=Kt(null),ke=Kt(null);function D(t,e){switch(ne(qe,e),ne(se,t),ne(Bt,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?V_(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=V_(e),t=X_(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Nt(Bt),ne(Bt,t)}function T(){Nt(Bt),Nt(se),Nt(qe)}function tt(t){var e=t.memoizedState;e!==null&&(Ds._currentValue=e.memoizedState,ne(ke,t)),e=Bt.current;var i=X_(e,t.type);e!==i&&(ne(se,t),ne(Bt,i))}function dt(t){se.current===t&&(Nt(Bt),Nt(se)),ke.current===t&&(Nt(ke),Ds._currentValue=L)}var vt,ft;function Vt(t){if(vt===void 0)try{throw Error()}catch(i){var e=i.stack.trim().match(/\n( *(at )?)/);vt=e&&e[1]||"",ft=-1<i.stack.indexOf(`
    at`)?" (<anonymous>)":-1<i.stack.indexOf("@")?"@unknown:0:0":""}return`
`+vt+t+ft}var Rt=!1;function Wt(t,e){if(!t||Rt)return"";Rt=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(e){var pt=function(){throw Error()};if(Object.defineProperty(pt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(pt,[])}catch(Dt){var X=Dt}Reflect.construct(t,[],pt)}else{try{pt.call()}catch(Dt){X=Dt}pt=!1;try{var $=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),pt=!0,new t}finally{pt&&($!==void 0?Object.defineProperty(t.prototype,"props",$):delete t.prototype.props)}}}else{try{throw Error()}catch(Dt){X=Dt}(pt=t())&&typeof pt.catch=="function"&&pt.catch(function(){})}}catch(Dt){if(Dt&&X&&typeof Dt.stack=="string")return[Dt.stack,X.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=r.DetermineComponentFrameRoot(),p=c[0],E=c[1];if(p&&E){var N=p.split(`
`),k=E.split(`
`);for(l=r=0;r<N.length&&!N[r].includes("DetermineComponentFrameRoot");)r++;for(;l<k.length&&!k[l].includes("DetermineComponentFrameRoot");)l++;if(r===N.length||l===k.length)for(r=N.length-1,l=k.length-1;1<=r&&0<=l&&N[r]!==k[l];)l--;for(;1<=r&&0<=l;r--,l--)if(N[r]!==k[l]){if(r!==1||l!==1)do if(r--,l--,0>l||N[r]!==k[l]){var et=`
`+N[r].replace(" at new "," at ");return t.displayName&&et.includes("<anonymous>")&&(et=et.replace("<anonymous>",t.displayName)),et}while(1<=r&&0<=l);break}}}finally{Rt=!1,Error.prepareStackTrace=i}return(i=t?t.displayName||t.name:"")?Vt(i):""}function jt(t,e){switch(t.tag){case 26:case 27:case 5:return Vt(t.type);case 16:return Vt("Lazy");case 13:return t.child!==e&&e!==null?Vt("Suspense Fallback"):Vt("Suspense");case 19:return Vt("SuspenseList");case 0:case 15:return Wt(t.type,!1);case 11:return Wt(t.type.render,!1);case 1:return Wt(t.type,!0);case 31:return Vt("Activity");case 30:return Vt("ViewTransition");default:return""}}function Tt(t){try{var e="",i=null;do e+=jt(t,i),i=t,t=t.return;while(t);return e}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var Lt=Object.prototype.hasOwnProperty,ee=o.unstable_scheduleCallback,Zt=o.unstable_cancelCallback,Ot=o.unstable_shouldYield,ue=o.unstable_requestPaint,F=o.unstable_now,At=o.unstable_getCurrentPriorityLevel,wt=o.unstable_ImmediatePriority,Gt=o.unstable_UserBlockingPriority,xt=o.unstable_NormalPriority,mt=o.unstable_LowPriority,kt=o.unstable_IdlePriority,le=o.log,Ge=o.unstable_setDisableYieldValue,Se=null,Je=null;function dn(t){if(typeof le=="function"&&Ge(t),Je&&typeof Je.setStrictMode=="function")try{Je.setStrictMode(Se,t)}catch{}}var wn=Math.clz32?Math.clz32:pl,ji=Math.log,ao=Math.LN2;function pl(t){return t>>>=0,t===0?32:31-(ji(t)/ao|0)|0}var sr=256,Ki=262144,or=4194304;function ri(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function lr(t,e,i){var r=t.pendingLanes;if(r===0)return 0;var l=0,c=t.suspendedLanes,p=t.pingedLanes;t=t.warmLanes;var E=r&134217727;return E!==0?(r=E&~c,r!==0?l=ri(r):(p&=E,p!==0?l=ri(p):i||(i=E&~t,i!==0&&(l=ri(i))))):(E=r&~c,E!==0?l=ri(E):p!==0?l=ri(p):i||(i=r&~t,i!==0&&(l=ri(i)))),l===0?0:e!==0&&e!==l&&(e&c)===0&&(c=l&-l,i=e&-e,c>=i||c===32&&(i&4194048)!==0)?e:l}function xa(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function ml(t,e){(e&8)!==0&&(e|=e&32);var i=t.entangledLanes;if(i!==0)for(t=t.entanglements,i&=e;0<i;){var r=31-wn(i),l=1<<r;e|=t[r],i&=~l}return e}function mc(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function gl(){var t=or;return or<<=1,(or&62914560)===0&&(or=4194304),t}function ro(t){for(var e=[],i=0;31>i;i++)e.push(t);return e}function ur(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function gc(t,e,i,r,l,c){var p=t.pendingLanes;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=i,t.entangledLanes&=i,t.errorRecoveryDisabledLanes&=i,t.shellSuspendCounter=0;var E=t.entanglements,N=t.expirationTimes,k=t.hiddenUpdates;for(i=p&~i;0<i;){var et=31-wn(i),pt=1<<et;E[et]=0,N[et]=-1;var X=k[et];if(X!==null)for(k[et]=null,et=0;et<X.length;et++){var $=X[et];$!==null&&($.lane&=-536870913)}i&=~pt}r!==0&&A(t,r,0),c!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=c&~(p&~e))}function A(t,e,i){t.pendingLanes|=e,t.suspendedLanes&=~e;var r=31-wn(e);t.entangledLanes|=e,t.entanglements[r]=t.entanglements[r]|1073741824|i&261930}function Z(t,e){var i=t.entangledLanes|=e;for(t=t.entanglements;i;){var r=31-wn(i),l=1<<r;l&e|t[r]&e&&(t[r]|=e),i&=~l}}function rt(t,e){var i=e&-e;return i=(i&42)!==0?1:st(i),(i&(t.suspendedLanes|e))!==0?0:i}function st(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function K(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Et(){var t=Yt.p;return t!==0?t:(t=window.event,t===void 0?32:bv(t.type))}function zt(t,e){var i=Yt.p;try{return Yt.p=t,e()}finally{Yt.p=i}}var It=Math.random().toString(36).slice(2),Ct="__reactFiber$"+It,Xt="__reactProps$"+It,te="__reactContainer$"+It,Jt="__reactEvents$"+It,ge="__reactListeners$"+It,Oe="__reactHandles$"+It,Ke="__reactResources$"+It,De="__reactMarker$"+It,Ae="__reactLoad$"+It;function $t(t){delete t[Ct],delete t[Xt],delete t[ge],delete t[Oe]}function Ue(t){var e;if(e=t[Ct])return e;for(var i=t.parentNode;i;){if(e=i[te]||i[Ct]){if(i=e.alternate,e.child!==null||i!==null&&i.child!==null)for(t=sv(t);t!==null;){if(i=t[Ct])return i;t=sv(t)}return e}t=i,i=t.parentNode}return null}function pe(t){if(t=t[Ct]||t[te]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function pn(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(s(33))}function Zn(t){var e=t[Ke];return e||(e=t[Ke]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function be(t){t[De]=!0}function ya(t){t[Ae]=void 0}var We=new Set,On={};function on(t,e){tn(t,e),tn(t+"Capture",e)}function tn(t,e){for(On[t]=e,t=0;t<e.length;t++)We.add(e[t])}var Dn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Wr={},Ui={};function SS(t){return Lt.call(Ui,t)?!0:Lt.call(Wr,t)?!1:Dn.test(t)?Ui[t]=!0:(Wr[t]=!0,!1)}var Re=!1;function Cp(){var t=Re;return Re=!1,t}function _l(t,e,i){if(SS(e))if(i===null)t.removeAttribute(e);else{switch(typeof i){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var r=e.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,i)}}function vl(t,e,i){if(i===null)t.removeAttribute(e);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,i)}}function Qi(t,e,i,r){if(r===null)t.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(i);return}t.setAttributeNS(e,i,r)}}function jn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function wp(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function xS(t,e,i){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var l=r.get,c=r.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return l.call(this)},set:function(p){i=""+p,c.call(this,p)}}),Object.defineProperty(t,e,{enumerable:r.enumerable}),{getValue:function(){return i},setValue:function(p){i=""+p},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function _c(t){if(!t._valueTracker){var e=wp(t)?"checked":"value";t._valueTracker=xS(t,e,""+t[e])}}function Dp(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var i=e.getValue(),r="";return t&&(r=wp(t)?t.checked?"true":"false":t.value),t=r,t!==i?(e.setValue(t),!0):!1}var yS=/[\n"\\]/g;function si(t){return t.replace(yS,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function vc(t,e,i,r,l,c,p,E){t.name="",p!=null&&typeof p!="function"&&typeof p!="symbol"&&typeof p!="boolean"?t.type=p:t.removeAttribute("type"),e!=null?p==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+jn(e)):t.value!==""+jn(e)&&(t.value=""+jn(e)):p!=="submit"&&p!=="reset"||t.removeAttribute("value"),e!=null?p==="number"&&t.value==e?Sc(t,jn(t.value)):Sc(t,jn(e)):i!=null?Sc(t,jn(i)):r!=null&&t.removeAttribute("value"),l==null&&c!=null&&(t.defaultChecked=!!c),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?t.name=""+jn(E):t.removeAttribute("name")}function Up(t,e,i,r,l,c,p,E){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),e!=null||i!=null){if(!(c!=="submit"&&c!=="reset"||e!=null)){_c(t);return}i=i!=null?""+jn(i):"",e=e!=null?""+jn(e):i,E||e===t.value||(t.value=e),t.defaultValue=e}r=r??l,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=E?t.checked:!!r,t.defaultChecked=!!r,p!=null&&typeof p!="function"&&typeof p!="symbol"&&typeof p!="boolean"&&(t.name=p),_c(t)}function Sc(t,e){t.defaultValue!==""+e&&(t.defaultValue=""+e)}function Zr(t,e,i,r){if(t=t.options,e){e={};for(var l=0;l<i.length;l++)e["$"+i[l]]=!0;for(i=0;i<t.length;i++)l=e.hasOwnProperty("$"+t[i].value),t[i].selected!==l&&(t[i].selected=l),l&&r&&(t[i].defaultSelected=!0)}else{for(i=""+jn(i),e=null,l=0;l<t.length;l++){if(t[l].value===i){t[l].selected=!0,r&&(t[l].defaultSelected=!0);return}e!==null||t[l].disabled||(e=t[l])}e!==null&&(e.selected=!0)}}function Np(t,e,i){if(e!=null&&(e=""+jn(e),e!==t.value&&(t.value=e),i==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=i!=null?""+jn(i):""}function Lp(t,e,i,r){if(e==null){if(r!=null){if(i!=null)throw Error(s(92));if(bt(r)){if(1<r.length)throw Error(s(93));r=r[0]}i=r}i==null&&(i=""),e=i}i=jn(e),t.defaultValue=i,r=t.textContent,r===i&&r!==""&&r!==null&&(t.value=r),_c(t)}function jr(t,e){if(e){var i=t.firstChild;if(i&&i===t.lastChild&&i.nodeType===3){i.nodeValue=e;return}}t.textContent=e}var MS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Op(t,e,i){var r=e.indexOf("--")===0;i==null||typeof i=="boolean"||i===""?r?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":r?t.setProperty(e,i):typeof i!="number"||i===0||MS.has(e)?e==="float"?t.cssFloat=i:t[e]=(""+i).trim():t[e]=i+"px"}function zp(t,e,i){if(e!=null&&typeof e!="object")throw Error(s(62));if(t=t.style,i!=null){for(var r in i)!i.hasOwnProperty(r)||e!=null&&e.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Re=!0);for(var l in e)r=e[l],e.hasOwnProperty(l)&&i[l]!==r&&(Op(t,l,r),Re=!0)}else for(var c in e)e.hasOwnProperty(c)&&Op(t,c,e[c])}function xc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ES=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),TS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Sl(t){return TS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Ni(){}var yc=null;function Mc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Kr=null,Qr=null;function Pp(t){var e=pe(t);if(e&&(t=e.stateNode)){var i=t[Xt]||null;t:switch(t=e.stateNode,e.type){case"input":if(vc(t,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name),e=i.name,i.type==="radio"&&e!=null){for(i=t;i.parentNode;)i=i.parentNode;for(i=i.querySelectorAll('input[name="'+si(""+e)+'"][type="radio"]'),e=0;e<i.length;e++){var r=i[e];if(r!==t&&r.form===t.form){var l=r[Xt]||null;if(!l)throw Error(s(90));vc(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(e=0;e<i.length;e++)r=i[e],r.form===t.form&&Dp(r)}break t;case"textarea":Np(t,i.value,i.defaultValue);break t;case"select":e=i.value,e!=null&&Zr(t,!!i.multiple,e,!1)}}}var Ec=!1;function Ip(t,e,i){if(Ec)return t(e,i);Ec=!0;try{var r=t(e);return r}finally{if(Ec=!1,(Kr!==null||Qr!==null)&&(Su(),Kr&&(e=Kr,t=Qr,Qr=Kr=null,Pp(e),t)))for(e=0;e<t.length;e++)Pp(t[e])}}function so(t,e){var i=t.stateNode;if(i===null)return null;var r=i[Xt]||null;if(r===null)return null;i=r[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(i&&typeof i!="function")throw Error(s(231,e,typeof i));return i}var Ji=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Tc=!1;if(Ji)try{var oo={};Object.defineProperty(oo,"passive",{get:function(){Tc=!0}}),window.addEventListener("test",oo,oo),window.removeEventListener("test",oo,oo)}catch{Tc=!1}var Ma=null,Ac=null,xl=null;function Bp(){if(xl)return xl;var t,e=Ac,i=e.length,r,l="value"in Ma?Ma.value:Ma.textContent,c=l.length;for(t=0;t<i&&e[t]===l[t];t++);var p=i-t;for(r=1;r<=p&&e[i-r]===l[c-r];r++);return xl=l.slice(t,1<r?1-r:void 0)}function yl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Ml(){return!0}function Fp(){return!1}function zn(t){function e(i,r,l,c,p){this._reactName=i,this._targetInst=l,this.type=r,this.nativeEvent=c,this.target=p,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(i=t[E],this[E]=i?i(c):c[E]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Ml:Fp,this.isPropagationStopped=Fp,this}return O(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=Ml)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=Ml)},persist:function(){},isPersistent:Ml}),e}var Ea={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},El=zn(Ea),lo=O({},Ea,{view:0,detail:0}),AS=zn(lo),bc,Rc,uo,Tl=O({},lo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:wc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==uo&&(uo&&t.type==="mousemove"?(bc=t.screenX-uo.screenX,Rc=t.screenY-uo.screenY):Rc=bc=0,uo=t),bc)},movementY:function(t){return"movementY"in t?t.movementY:Rc}}),Hp=zn(Tl),bS=O({},Tl,{dataTransfer:0}),RS=zn(bS),CS=O({},lo,{relatedTarget:0}),Cc=zn(CS),wS=O({},Ea,{animationName:0,elapsedTime:0,pseudoElement:0}),DS=zn(wS),US=O({},Ea,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),NS=zn(US),LS=O({},Ea,{data:0}),Gp=zn(LS),OS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},zS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},PS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function IS(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=PS[t])?!!e[t]:!1}function wc(){return IS}var BS=O({},lo,{key:function(t){if(t.key){var e=OS[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=yl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?zS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:wc,charCode:function(t){return t.type==="keypress"?yl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?yl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),FS=zn(BS),HS=O({},Tl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Vp=zn(HS),GS=O({},Ea,{submitter:0}),VS=zn(GS),XS=O({},lo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:wc}),qS=zn(XS),YS=O({},Ea,{propertyName:0,elapsedTime:0,pseudoElement:0}),kS=zn(YS),WS=O({},Tl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),ZS=zn(WS),jS=O({},Ea,{newState:0,oldState:0,source:0}),KS=zn(jS),QS=[9,13,27,32],Dc=Ji&&"CompositionEvent"in window,co=null;Ji&&"documentMode"in document&&(co=document.documentMode);var JS=Ji&&"TextEvent"in window&&!co,Xp=Ji&&(!Dc||co&&8<co&&11>=co),qp=" ",Yp=!1;function kp(t,e){switch(t){case"keyup":return QS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Wp(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Jr=!1;function $S(t,e){switch(t){case"compositionend":return Wp(e);case"keypress":return e.which!==32?null:(Yp=!0,qp);case"textInput":return t=e.data,t===qp&&Yp?null:t;default:return null}}function tx(t,e){if(Jr)return t==="compositionend"||!Dc&&kp(t,e)?(t=Bp(),xl=Ac=Ma=null,Jr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Xp&&e.locale!=="ko"?null:e.data;default:return null}}var ex={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Zp(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!ex[t.type]:e==="textarea"}function jp(t,e,i,r){Kr?Qr?Qr.push(r):Qr=[r]:Kr=r,e=Au(e,"onChange"),0<e.length&&(i=new El("onChange","change",null,i,r),t.push({event:i,listeners:e}))}var fo=null,ho=null;function nx(t){P_(t,0)}function Al(t){var e=pn(t);if(Dp(e))return t}function Kp(t,e){if(t==="change")return e}var Qp=!1;if(Ji){var Uc;if(Ji){var Nc="oninput"in document;if(!Nc){var Jp=document.createElement("div");Jp.setAttribute("oninput","return;"),Nc=typeof Jp.oninput=="function"}Uc=Nc}else Uc=!1;Qp=Uc&&(!document.documentMode||9<document.documentMode)}function $p(){fo&&(fo.detachEvent("onpropertychange",tm),ho=fo=null)}function tm(t){if(t.propertyName==="value"&&Al(ho)){var e=[];jp(e,ho,t,Mc(t)),Ip(nx,e)}}function ix(t,e,i){t==="focusin"?($p(),fo=e,ho=i,fo.attachEvent("onpropertychange",tm)):t==="focusout"&&$p()}function ax(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Al(ho)}function rx(t,e){if(t==="click")return Al(e)}function sx(t,e){if(t==="input"||t==="change")return Al(e)}function ox(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Kn=typeof Object.is=="function"?Object.is:ox;function po(t,e){if(Kn(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var i=Object.keys(t),r=Object.keys(e);if(i.length!==r.length)return!1;for(r=0;r<i.length;r++){var l=i[r];if(!Lt.call(e,l)||!Kn(t[l],e[l]))return!1}return!0}function Lc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function em(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function nm(t,e){var i=em(t);t=0;for(var r;i;){if(i.nodeType===3){if(r=t+i.textContent.length,t<=e&&r>=e)return{node:i,offset:e-t};t=r}t:{for(;i;){if(i.nextSibling){i=i.nextSibling;break t}i=i.parentNode}i=void 0}i=em(i)}}function im(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?im(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function am(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=Lc(t.document);e instanceof t.HTMLIFrameElement;){try{var i=typeof e.contentWindow.location.href=="string"}catch{i=!1}if(i)t=e.contentWindow;else break;e=Lc(t.document)}return e}function Oc(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var lx=Ji&&"documentMode"in document&&11>=document.documentMode,$r=null,zc=null,mo=null,Pc=!1;function rm(t,e,i){var r=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;Pc||$r==null||$r!==Lc(r)||(r=$r,"selectionStart"in r&&Oc(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),mo&&po(mo,r)||(mo=r,r=Au(zc,"onSelect"),0<r.length&&(e=new El("onSelect","select",null,e,i),t.push({event:e,listeners:r}),e.target=$r)))}function cr(t,e){var i={};return i[t.toLowerCase()]=e.toLowerCase(),i["Webkit"+t]="webkit"+e,i["Moz"+t]="moz"+e,i}var ts={animationend:cr("Animation","AnimationEnd"),animationiteration:cr("Animation","AnimationIteration"),animationstart:cr("Animation","AnimationStart"),transitionrun:cr("Transition","TransitionRun"),transitionstart:cr("Transition","TransitionStart"),transitioncancel:cr("Transition","TransitionCancel"),transitionend:cr("Transition","TransitionEnd")},Ic={},sm={};Ji&&(sm=document.createElement("div").style,"AnimationEvent"in window||(delete ts.animationend.animation,delete ts.animationiteration.animation,delete ts.animationstart.animation),"TransitionEvent"in window||delete ts.transitionend.transition);function fr(t){if(Ic[t])return Ic[t];if(!ts[t])return t;var e=ts[t],i;for(i in e)if(e.hasOwnProperty(i)&&i in sm)return Ic[t]=e[i];return t}var om=fr("animationend"),lm=fr("animationiteration"),um=fr("animationstart"),ux=fr("transitionrun"),cx=fr("transitionstart"),fx=fr("transitioncancel"),cm=fr("transitionend"),fm=new Map,Bc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Bc.push("scrollEnd");function vi(t,e){fm.set(t,e),on(e,[t])}var hx=0;function $i(t,e){if(t.name!=null&&t.name!=="auto")return t.name;if(e.autoName!==null)return e.autoName;t=Mi.identifierPrefix;var i=hx++;return t="_"+t+"t_"+i.toString(32)+"_",e.autoName=t}function hm(t){if(t==null||typeof t=="string")return t;var e=null,i=xs;if(i!==null)for(var r=0;r<i.length;r++){var l=t[i[r]];if(l!=null){if(l==="none")return"none";e=e==null?l:e+(" "+l)}}return e??t.default}function ta(t,e){return t=hm(t),e=hm(e),e==null?t==="auto"?null:t:e==="auto"?null:e}var bl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},oi=[],es=0,Fc=0;function Rl(){for(var t=es,e=Fc=es=0;e<t;){var i=oi[e];oi[e++]=null;var r=oi[e];oi[e++]=null;var l=oi[e];oi[e++]=null;var c=oi[e];if(oi[e++]=null,r!==null&&l!==null){var p=r.pending;p===null?l.next=l:(l.next=p.next,p.next=l),r.pending=l}c!==0&&dm(i,l,c)}}function Cl(t,e,i,r){oi[es++]=t,oi[es++]=e,oi[es++]=i,oi[es++]=r,Fc|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function Hc(t,e,i,r){return Cl(t,e,i,r),wl(t)}function hr(t,e){return Cl(t,null,null,e),wl(t)}function dm(t,e,i){t.lanes|=i;var r=t.alternate;r!==null&&(r.lanes|=i);for(var l=!1,c=t.return;c!==null;)c.childLanes|=i,r=c.alternate,r!==null&&(r.childLanes|=i),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(l=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,l&&e!==null&&(l=31-wn(i),t=c.hiddenUpdates,r=t[l],r===null?t[l]=[e]:r.push(e),e.lane=i|536870912),c):null}function wl(t){if(50<Io)throw Io=0,vu=null,Error(s(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var ns={};function dx(t,e,i,r){this.tag=t,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Hn(t,e,i,r){return new dx(t,e,i,r)}function Gc(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ea(t,e){var i=t.alternate;return i===null?(i=Hn(t.tag,e,t.key,t.mode),i.elementType=t.elementType,i.type=t.type,i.stateNode=t.stateNode,i.alternate=t,t.alternate=i):(i.pendingProps=e,i.type=t.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=t.flags&1206910976,i.childLanes=t.childLanes,i.lanes=t.lanes,i.child=t.child,i.memoizedProps=t.memoizedProps,i.memoizedState=t.memoizedState,i.updateQueue=t.updateQueue,e=t.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},i.sibling=t.sibling,i.index=t.index,i.ref=t.ref,i.refCleanup=t.refCleanup,i}function pm(t,e){t.flags&=1206910978;var i=t.alternate;return i===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=i.childLanes,t.lanes=i.lanes,t.child=i.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=i.memoizedProps,t.memoizedState=i.memoizedState,t.updateQueue=i.updateQueue,t.type=i.type,e=i.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function Dl(t,e,i,r,l,c){var p=0;if(r=t,typeof r=="function")Gc(r)&&(p=1);else if(typeof r=="string")p=Gy(t,i,Bt.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Ht:return t=Hn(31,i,e,l),t.elementType=Ht,t.lanes=c,t;case G:return dr(i.children,l,c,e);case it:p=8,l|=24;break;case ut:return t=Hn(12,i,e,l|2),t.elementType=ut,t.lanes=c,t;case at:return t=Hn(13,i,e,l),t.elementType=at,t.lanes=c,t;case j:return t=Hn(19,i,e,l),t.elementType=j,t.lanes=c,t;case re:case z:return t=l|32,t=Hn(30,i,e,t),t.elementType=z,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case lt:p=10;break t;case gt:p=9;break t;case W:p=11;break t;case _t:p=14;break t;case St:p=16,r=null;break t}p=29,i=Error(s(130,t===null?"null":typeof t,"")),r=null}return e=Hn(p,i,e,l),e.elementType=t,e.type=r,e.lanes=c,e}function dr(t,e,i,r){return t=Hn(7,t,r,e),t.lanes=i,t}function Vc(t,e,i){return t=Hn(6,t,null,e),t.lanes=i,t}function mm(t){var e=Hn(18,null,null,0);return e.stateNode=t,e}function Xc(t,e,i){return e=Hn(4,t.children!==null?t.children:[],t.key,e),e.lanes=i,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var gm=new WeakMap;function li(t,e){if(typeof t=="object"&&t!==null){var i=gm.get(t);return i!==void 0?i:(e={value:t,source:e,stack:Tt(e)},gm.set(t,e),e)}return{value:t,source:e,stack:Tt(e)}}var is=[],as=0,Ul=null,go=0,ui=[],ci=0,Ta=null,Li=1,Oi="";function na(t,e){is[as++]=go,is[as++]=Ul,Ul=t,go=e}function _m(t,e,i){ui[ci++]=Li,ui[ci++]=Oi,ui[ci++]=Ta,Ta=t;var r=Li;t=Oi;var l=32-wn(r)-1;r&=~(1<<l),i+=1;var c=32-wn(e)+l;if(30<c){var p=l-l%5;c=(r&(1<<p)-1).toString(32),r>>=p,l-=p,Li=1<<32-wn(e)+l|i<<l|r,Oi=c+t}else Li=1<<c|i<<l|r,Oi=t}function Nl(t){t.return!==null&&(na(t,1),_m(t,1,0))}function qc(t){for(;t===Ul;)Ul=is[--as],is[as]=null,go=is[--as],is[as]=null;for(;t===Ta;)Ta=ui[--ci],ui[ci]=null,Oi=ui[--ci],ui[ci]=null,Li=ui[--ci],ui[ci]=null}function vm(t,e){ui[ci++]=Li,ui[ci++]=Oi,ui[ci++]=Ta,Li=e.id,Oi=e.overflow,Ta=t}var vn=null,Ze=null,me=!1,Aa=null,fi=!1,Yc=Error(s(519));function ba(t){var e=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw _o(li(e,t)),Yc}function Sm(t){var e=t.stateNode,i=t.type,r=t.memoizedProps;switch(e[Ct]=t,e[Xt]=r,i){case"dialog":ve("cancel",e),ve("close",e);break;case"iframe":case"object":case"embed":ve("load",e);break;case"video":case"audio":for(i=0;i<Fo.length;i++)ve(Fo[i],e);break;case"source":ve("error",e);break;case"img":case"image":case"link":ve("error",e),ve("load",e);break;case"details":ve("toggle",e);break;case"input":ve("invalid",e),Up(e,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":ve("invalid",e);break;case"textarea":ve("invalid",e),Lp(e,r.value,r.defaultValue,r.children)}i=r.children,typeof i!="string"&&typeof i!="number"&&typeof i!="bigint"||e.textContent===""+i||r.suppressHydrationWarning===!0||H_(e.textContent,i)?(r.popover!=null&&(ve("beforetoggle",e),ve("toggle",e)),r.onScroll!=null&&ve("scroll",e),r.onScrollEnd!=null&&ve("scrollend",e),r.onClick!=null&&(e.onclick=Ni),e=!0):e=!1,e||ba(t,!0)}function Ll(t){for(vn=t.return;vn;)switch(vn.tag){case 5:case 31:case 13:fi=!1;return;case 27:case 3:fi=!0;return;default:vn=vn.return}}function rs(t){if(t!==vn)return!1;if(!me)return Ll(t),me=!0,!1;var e=t.tag,i;if((i=e!==3&&e!==27)&&((i=e===5)&&(i=t.type,i=!(i!=="form"&&i!=="button")||Mh(t.type,t.memoizedProps)),i=!i),i&&Ze&&ba(t),Ll(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ze=rv(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ze=rv(t)}else e===27?(e=Ze,Va(t.type)?(t=Uh,Uh=null,Ze=t):Ze=e):Ze=vn?di(t.stateNode.nextSibling):null;return!0}function pr(){Ze=vn=null,me=!1}function kc(){var t=Aa;return t!==null&&(Xn===null?Xn=t:Xn.push.apply(Xn,t),Aa=null),t}function _o(t){Aa===null?Aa=[t]:Aa.push(t)}var Wc=Kt(null),mr=null,ia=null;function Ra(t,e,i){ne(Wc,e._currentValue),e._currentValue=i}function aa(t){t._currentValue=Wc.current,Nt(Wc)}function Ol(t,e,i){for(;t!==null;){var r=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,r!==null&&(r.childLanes|=e)):r!==null&&(r.childLanes&e)!==e&&(r.childLanes|=e),t===i)break;t=t.return}}function Zc(t,e,i,r){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var c=l.dependencies;if(c!==null){var p=l.child;c=c.firstContext;t:for(;c!==null;){var E=c;c=l;for(var N=0;N<e.length;N++)if(E.context===e[N]){c.lanes|=i,E=c.alternate,E!==null&&(E.lanes|=i),Ol(c.return,i,t),r||(p=null);break t}c=E.next}}else if(l.tag===18){if(p=l.return,p===null)throw Error(s(341));p.lanes|=i,c=p.alternate,c!==null&&(c.lanes|=i),Ol(p,i,t),p=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=i,p=l.alternate,p!==null&&(p.lanes|=i),Ol(l.return,i,t),p=l.child,p=p!==null?p.sibling:null):p=l.child;if(p!==null)p.return=l;else for(p=l;p!==null;){if(p===t){p=null;break}if(l=p.sibling,l!==null){l.return=p.return,p=l;break}p=p.return}l=p}}function gr(t,e,i,r){t=null;for(var l=e,c=!1;l!==null;){if(!c){if((l.flags&524288)!==0)c=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var p=l.alternate;if(p===null)throw Error(s(387));if(p=p.memoizedProps,p!==null){var E=l.type;Kn(l.pendingProps.value,p.value)||(t!==null?t.push(E):t=[E])}}else if(l===ke.current){if(p=l.alternate,p===null)throw Error(s(387));p.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Ds):t=[Ds])}l=l.return}return t!==null&&Zc(e,t,i,r),e.flags|=262144,t!==null}function zl(t){for(t=t.firstContext;t!==null;){if(!Kn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function _r(t){mr=t,ia=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Mn(t){return xm(mr,t)}function Pl(t,e){return mr===null&&_r(t),xm(t,e)}function xm(t,e){var i=e._currentValue;if(e={context:e,memoizedValue:i,next:null},ia===null){if(t===null)throw Error(s(308));ia=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else ia=ia.next=e;return i}var px=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(i,r){t.push(r)}};this.abort=function(){e.aborted=!0,t.forEach(function(i){return i()})}},mx=o.unstable_scheduleCallback,gx=o.unstable_NormalPriority,ln={$$typeof:lt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function jc(){return{controller:new px,data:new Map,refCount:0}}function vo(t){t.refCount--,t.refCount===0&&mx(gx,function(){t.controller.abort()})}function ym(t,e){if((t.pendingLanes&4194048)!==0){var i=t.transitionTypes;for(i===null&&(i=t.transitionTypes=[]),t=0;t<e.length;t++){var r=e[t];i.indexOf(r)===-1&&i.push(r)}}}var So=null;function _x(t){var e=t.transitionTypes;return t.transitionTypes=null,e}var xo=null,Kc=0,vr=0,ss=null;function vx(t,e){if(xo===null){var i=xo=[];Kc=0,vr=dh(),ss={status:"pending",value:void 0,then:function(r){i.push(r)}}}return Kc++,e.then(Mm,Mm),e}function Mm(){if(--Kc===0&&(So=null,xo!==null)){ss!==null&&(ss.status="fulfilled");var t=xo;xo=null,vr=0,ss=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function Sx(t,e){var i=[],r={status:"pending",value:null,reason:null,then:function(l){i.push(l)}};return t.then(function(){r.status="fulfilled",r.value=e;for(var l=0;l<i.length;l++)(0,i[l])(e)},function(l){for(r.status="rejected",r.reason=l,l=0;l<i.length;l++)(0,i[l])(void 0)}),r}var Em=Mt.S;Mt.S=function(t,e){if(m_=F(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&vx(t,e),So!==null)for(var i=Ts;i!==null;)ym(i,So),i=i.next;if(i=t.types,i!==null){for(var r=Ts;r!==null;)ym(r,i),r=r.next;if(vr!==0){r=So,r===null&&(r=So=[]);for(var l=0;l<i.length;l++){var c=i[l];r.indexOf(c)===-1&&r.push(c)}}}Em!==null&&Em(t,e)};var Sr=Kt(null);function Qc(){var t=Sr.current;return t!==null?t:Ye.pooledCache}function Il(t,e){e===null?ne(Sr,Sr.current):ne(Sr,e.pool)}function Tm(){var t=Qc();return t===null?null:{parent:ln._currentValue,pool:t}}var os=Error(s(460)),Jc=Error(s(474)),Bl=Error(s(542)),Fl={then:function(){}};function Am(t){return t=t.status,t==="fulfilled"||t==="rejected"}function bm(t,e,i){switch(i=t[i],i===void 0?t.push(e):i!==e&&(e.then(Ni,Ni),e=i),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Cm(t),t===void 0&&!("reason"in e)?Error(s(600)):t;default:if(typeof e.status=="string")e.then(Ni,Ni);else{if(t=Ye,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=e,t.status="pending",t.then(function(r){if(e.status==="pending"){var l=e;l.status="fulfilled",l.value=r}},function(r){if(e.status==="pending"){var l=e;l.status="rejected",l.reason=r}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Cm(t),t}throw yr=e,os}}function xr(t){try{var e=t._init;return e(t._payload)}catch(i){throw i!==null&&typeof i=="object"&&typeof i.then=="function"?(yr=i,os):i}}var yr=null;function Rm(){if(yr===null)throw Error(s(459));var t=yr;return yr=null,t}function Cm(t){if(t===os||t===Bl)throw Error(s(483))}var ls=null,yo=0;function Hl(t){var e=yo;return yo+=1,ls===null&&(ls=[]),bm(ls,t,e)}function Ca(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function Gl(t,e){throw e.$$typeof===Y?Error(s(525)):(t=Object.prototype.toString.call(e),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function wm(t){function e(q,B){if(t){var Q=q.deletions;Q===null?(q.deletions=[B],q.flags|=16):Q.push(B)}}function i(q,B){if(!t)return null;for(;B!==null;)e(q,B),B=B.sibling;return null}function r(q){for(var B=new Map;q!==null;)q.key===null?B.set(q.index,q):B.set(q.key,q),q=q.sibling;return B}function l(q,B){return q=ea(q,B),q.index=0,q.sibling=null,q}function c(q,B,Q){return q.index=Q,t?(Q=q.alternate,Q!==null?(Q=Q.index,Q<B?(q.flags|=2,B):Q):(q.flags|=134217730,B)):(q.flags|=1048576,B)}function p(q){return t&&q.alternate===null&&(q.flags|=134217730),q}function E(q,B,Q,ht){return B===null||B.tag!==6?(B=Vc(Q,q.mode,ht),B.return=q,B):(B=l(B,Q),B.return=q,B)}function N(q,B,Q,ht){var Ft=Q.type;return Ft===G?(q=et(q,B,Q.props.children,ht,Q.key),Ca(q,Q),q):B!==null&&(B.elementType===Ft||typeof Ft=="object"&&Ft!==null&&Ft.$$typeof===St&&xr(Ft)===B.type)?(B=l(B,Q.props),Ca(B,Q),B.return=q,B):(B=Dl(Q.type,Q.key,Q.props,null,q.mode,ht),Ca(B,Q),B.return=q,B)}function k(q,B,Q,ht){return B===null||B.tag!==4||B.stateNode.containerInfo!==Q.containerInfo||B.stateNode.implementation!==Q.implementation?(B=Xc(Q,q.mode,ht),B.return=q,B):(B=l(B,Q.children||[]),B.return=q,B)}function et(q,B,Q,ht,Ft){return B===null||B.tag!==7?(B=dr(Q,q.mode,ht,Ft),B.return=q,B):(B=l(B,Q),B.return=q,B)}function pt(q,B,Q){if(typeof B=="string"&&B!==""||typeof B=="number"||typeof B=="bigint")return B=Vc(""+B,q.mode,Q),B.return=q,B;if(typeof B=="object"&&B!==null){switch(B.$$typeof){case w:return Q=Dl(B.type,B.key,B.props,null,q.mode,Q),Ca(Q,B),Q.return=q,Q;case C:return B=Xc(B,q.mode,Q),B.return=q,B;case St:return B=xr(B),pt(q,B,Q)}if(bt(B)||nt(B))return B=dr(B,q.mode,Q,null),B.return=q,B;if(typeof B.then=="function")return pt(q,Hl(B),Q);if(B.$$typeof===lt)return pt(q,Pl(q,B),Q);Gl(q,B)}return null}function X(q,B,Q,ht){var Ft=B!==null?B.key:null;if(typeof Q=="string"&&Q!==""||typeof Q=="number"||typeof Q=="bigint")return Ft!==null?null:E(q,B,""+Q,ht);if(typeof Q=="object"&&Q!==null){switch(Q.$$typeof){case w:return Q.key===Ft?N(q,B,Q,ht):null;case C:return Q.key===Ft?k(q,B,Q,ht):null;case St:return Q=xr(Q),X(q,B,Q,ht)}if(bt(Q)||nt(Q))return Ft!==null?null:et(q,B,Q,ht,null);if(typeof Q.then=="function")return X(q,B,Hl(Q),ht);if(Q.$$typeof===lt)return X(q,B,Pl(q,Q),ht);Gl(q,Q)}return null}function $(q,B,Q,ht,Ft){if(typeof ht=="string"&&ht!==""||typeof ht=="number"||typeof ht=="bigint")return q=q.get(Q)||null,E(B,q,""+ht,Ft);if(typeof ht=="object"&&ht!==null){switch(ht.$$typeof){case w:return q=q.get(ht.key===null?Q:ht.key)||null,N(B,q,ht,Ft);case C:return q=q.get(ht.key===null?Q:ht.key)||null,k(B,q,ht,Ft);case St:return ht=xr(ht),$(q,B,Q,ht,Ft)}if(bt(ht)||nt(ht))return q=q.get(Q)||null,et(B,q,ht,Ft,null);if(typeof ht.then=="function")return $(q,B,Q,Hl(ht),Ft);if(ht.$$typeof===lt)return $(q,B,Q,Pl(B,ht),Ft);Gl(B,ht)}return null}function Dt(q,B,Q,ht){for(var Ft=null,ye=null,Qt=B,ie=B=0,fn=null;Qt!==null&&ie<Q.length;ie++){Qt.index>ie?(fn=Qt,Qt=null):fn=Qt.sibling;var Te=X(q,Qt,Q[ie],ht);if(Te===null){Qt===null&&(Qt=fn);break}t&&Qt&&Te.alternate===null&&e(q,Qt),B=c(Te,B,ie),ye===null?Ft=Te:ye.sibling=Te,ye=Te,Qt=fn}if(ie===Q.length)return i(q,Qt),me&&na(q,ie),Ft;if(Qt===null){for(;ie<Q.length;ie++)Qt=pt(q,Q[ie],ht),Qt!==null&&(B=c(Qt,B,ie),ye===null?Ft=Qt:ye.sibling=Qt,ye=Qt);return me&&na(q,ie),Ft}for(Qt=r(Qt);ie<Q.length;ie++)fn=$(Qt,q,ie,Q[ie],ht),fn!==null&&(t&&(Te=fn.alternate,Te!==null&&Qt.delete(Te.key===null?ie:Te.key)),B=c(fn,B,ie),ye===null?Ft=fn:ye.sibling=fn,ye=fn);return t&&Qt.forEach(function(Wa){return e(q,Wa)}),me&&na(q,ie),Ft}function qt(q,B,Q,ht){if(Q==null)throw Error(s(151));for(var Ft=null,ye=null,Qt=B,ie=B=0,fn=null,Te=Q.next();Qt!==null&&!Te.done;ie++,Te=Q.next()){Qt.index>ie?(fn=Qt,Qt=null):fn=Qt.sibling;var Wa=X(q,Qt,Te.value,ht);if(Wa===null){Qt===null&&(Qt=fn);break}t&&Qt&&Wa.alternate===null&&e(q,Qt),B=c(Wa,B,ie),ye===null?Ft=Wa:ye.sibling=Wa,ye=Wa,Qt=fn}if(Te.done)return i(q,Qt),me&&na(q,ie),Ft;if(Qt===null){for(;!Te.done;ie++,Te=Q.next())Te=pt(q,Te.value,ht),Te!==null&&(B=c(Te,B,ie),ye===null?Ft=Te:ye.sibling=Te,ye=Te);return me&&na(q,ie),Ft}for(Qt=r(Qt);!Te.done;ie++,Te=Q.next())Te=$(Qt,q,ie,Te.value,ht),Te!==null&&(t&&(fn=Te.alternate,fn!==null&&Qt.delete(fn.key===null?ie:fn.key)),B=c(Te,B,ie),ye===null?Ft=Te:ye.sibling=Te,ye=Te);return t&&Qt.forEach(function($y){return e(q,$y)}),me&&na(q,ie),Ft}function fe(q,B,Q,ht){if(typeof Q=="object"&&Q!==null&&Q.type===G&&Q.key===null&&Q.props.ref===void 0&&(Q=Q.props.children),typeof Q=="object"&&Q!==null){switch(Q.$$typeof){case w:t:{for(var Ft=Q.key;B!==null;){if(B.key===Ft){if(Ft=Q.type,Ft===G){if(B.tag===7){i(q,B.sibling),ht=l(B,Q.props.children),Ca(ht,Q),ht.return=q,q=ht;break t}}else if(B.elementType===Ft||typeof Ft=="object"&&Ft!==null&&Ft.$$typeof===St&&xr(Ft)===B.type){i(q,B.sibling),ht=l(B,Q.props),Ca(ht,Q),ht.return=q,q=ht;break t}i(q,B);break}else e(q,B);B=B.sibling}Q.type===G?(ht=dr(Q.props.children,q.mode,ht,Q.key),Ca(ht,Q),ht.return=q,q=ht):(ht=Dl(Q.type,Q.key,Q.props,null,q.mode,ht),Ca(ht,Q),ht.return=q,q=ht)}return p(q);case C:t:{for(Ft=Q.key;B!==null;){if(B.key===Ft)if(B.tag===4&&B.stateNode.containerInfo===Q.containerInfo&&B.stateNode.implementation===Q.implementation){i(q,B.sibling),ht=l(B,Q.children||[]),ht.return=q,q=ht;break t}else{i(q,B);break}else e(q,B);B=B.sibling}ht=Xc(Q,q.mode,ht),ht.return=q,q=ht}return p(q);case St:return Q=xr(Q),fe(q,B,Q,ht)}if(bt(Q))return Dt(q,B,Q,ht);if(nt(Q)){if(Ft=nt(Q),typeof Ft!="function")throw Error(s(150));return Q=Ft.call(Q),qt(q,B,Q,ht)}if(typeof Q.then=="function")return fe(q,B,Hl(Q),ht);if(Q.$$typeof===lt)return fe(q,B,Pl(q,Q),ht);Gl(q,Q)}return typeof Q=="string"&&Q!==""||typeof Q=="number"||typeof Q=="bigint"?(Q=""+Q,B!==null&&B.tag===6?(i(q,B.sibling),ht=l(B,Q),ht.return=q,q=ht):(i(q,B),ht=Vc(Q,q.mode,ht),ht.return=q,q=ht),p(q)):i(q,B)}return function(q,B,Q,ht){try{yo=0;var Ft=fe(q,B,Q,ht);return ls=null,Ft}catch(Qt){if(Qt===os||Qt===Bl)throw Qt;var ye=Hn(29,Qt,null,q.mode);return ye.lanes=ht,ye.return=q,ye}}}var Mr=wm(!0),Dm=wm(!1),wa=!1;function $c(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function tf(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Da(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ua(t,e,i){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Ne&2)!==0){var l=r.pending;return l===null?e.next=e:(e.next=l.next,l.next=e),r.pending=e,e=wl(t),dm(t,null,i),e}return Cl(t,r,e,i),wl(t)}function Mo(t,e,i){if(e=e.updateQueue,e!==null&&(e=e.shared,(i&4194048)!==0)){var r=e.lanes;r&=t.pendingLanes,i|=r,e.lanes=i,Z(t,i)}}function ef(t,e){var i=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,i===r)){var l=null,c=null;if(i=i.firstBaseUpdate,i!==null){do{var p={lane:i.lane,tag:i.tag,payload:i.payload,callback:null,next:null};c===null?l=c=p:c=c.next=p,i=i.next}while(i!==null);c===null?l=c=e:c=c.next=e}else l=c=e;i={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:c,shared:r.shared,callbacks:r.callbacks},t.updateQueue=i;return}t=i.lastBaseUpdate,t===null?i.firstBaseUpdate=e:t.next=e,i.lastBaseUpdate=e}var nf=!1;function Eo(){if(nf){var t=ss;if(t!==null)throw t}}function To(t,e,i,r){nf=!1;var l=t.updateQueue;wa=!1;var c=l.firstBaseUpdate,p=l.lastBaseUpdate,E=l.shared.pending;if(E!==null){l.shared.pending=null;var N=E,k=N.next;N.next=null,p===null?c=k:p.next=k,p=N;var et=t.alternate;et!==null&&(et=et.updateQueue,E=et.lastBaseUpdate,E!==p&&(E===null?et.firstBaseUpdate=k:E.next=k,et.lastBaseUpdate=N))}if(c!==null){var pt=l.baseState;p=0,et=k=N=null,E=c;do{var X=E.lane&-536870913,$=X!==E.lane;if($?(xe&X)===X:(r&X)===X){X!==0&&X===vr&&(nf=!0),et!==null&&(et=et.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});t:{var Dt=t,qt=E;X=e;var fe=i;switch(qt.tag){case 1:if(Dt=qt.payload,typeof Dt=="function"){pt=Dt.call(fe,pt,X);break t}pt=Dt;break t;case 3:Dt.flags=Dt.flags&-65537|128;case 0:if(Dt=qt.payload,X=typeof Dt=="function"?Dt.call(fe,pt,X):Dt,X==null)break t;pt=O({},pt,X);break t;case 2:wa=!0}}X=E.callback,X!==null&&(t.flags|=64,$&&(t.flags|=8192),$=l.callbacks,$===null?l.callbacks=[X]:$.push(X))}else $={lane:X,tag:E.tag,payload:E.payload,callback:E.callback,next:null},et===null?(k=et=$,N=pt):et=et.next=$,p|=X;if(E=E.next,E===null){if(E=l.shared.pending,E===null)break;$=E,E=$.next,$.next=null,l.lastBaseUpdate=$,l.shared.pending=null}}while(!0);et===null&&(N=pt),l.baseState=N,l.firstBaseUpdate=k,l.lastBaseUpdate=et,c===null&&(l.shared.lanes=0),Ba|=p,t.lanes=p,t.memoizedState=pt}}function Um(t,e){if(typeof t!="function")throw Error(s(191,t));t.call(e)}function Nm(t,e){var i=t.callbacks;if(i!==null)for(t.callbacks=null,t=0;t<i.length;t++)Um(i[t],e)}var Na=Kt(null),Vl=Kt(0);function Lm(t,e){t=ua,ne(Vl,t),ne(Na,e),ua=t|e.baseLanes}function af(){ne(Vl,ua),ne(Na,Na.current)}function rf(){ua=Vl.current,Nt(Na),Nt(Vl)}var En=Kt(null),Un=null;function La(t){var e=t.alternate;ne(Tn,Tn.current&1),ne(En,t),Un===null&&(e===null||Na.current!==null||e.memoizedState!==null)&&(Un=t)}function sf(t){ne(Tn,Tn.current),ne(En,t),Un===null&&(Un=t)}function Om(t){t.tag===22?(ne(Tn,Tn.current),ne(En,t),Un===null&&(Un=t)):Oa()}function Oa(){ne(Tn,Tn.current),ne(En,En.current)}function Qn(t){Nt(En),Un===t&&(Un=null),Nt(Tn)}var Tn=Kt(0);function Ao(t,e){ne(En,En.current),ne(Tn,e)}function of(t){Nt(Tn),Nt(En),Un===t&&(Un=null)}function Xl(t){for(var e=t;e!==null;){if(e.tag===13){var i=e.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||wh(i)||Dh(i)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var ra=0,ce=null,Ve=null,un=null,ql=!1,us=!1,Er=!1,Yl=0,bo=0,cs=null,xx=0;function en(){throw Error(s(321))}function lf(t,e){if(e===null)return!1;for(var i=0;i<e.length&&i<t.length;i++)if(!Kn(t[i],e[i]))return!1;return!0}function uf(t,e,i,r,l,c){return ra=c,ce=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Mt.H=t===null||t.memoizedState===null?_g:vg,Er=!1,c=i(r,l),Er=!1,us&&(c=Pm(e,i,r,l)),zm(t),c}function zm(t){Mt.H=Jl;var e=Ve!==null&&Ve.next!==null;if(ra=0,un=Ve=ce=null,ql=!1,bo=0,cs=null,e)throw Error(s(300));t===null||cn||(t=t.dependencies,t!==null&&zl(t)&&(cn=!0))}function Pm(t,e,i,r){ce=t;var l=0;do{if(us&&(cs=null),bo=0,us=!1,25<=l)throw Error(s(301));if(l+=1,un=Ve=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}Mt.H=Cx,c=e(i,r)}while(us);return c}function yx(){var t=Mt.H,e=t.useState()[0];return e=typeof e.then=="function"?Ro(e):e,t=t.useState()[0],(Ve!==null?Ve.memoizedState:null)!==t&&(ce.flags|=1024),e}function cf(){var t=Yl!==0;return Yl=0,t}function ff(t,e,i){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~i}function hf(t){if(ql){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}ql=!1}ra=0,un=Ve=ce=null,us=!1,bo=Yl=0,cs=null}function Pn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return un===null?ce.memoizedState=un=t:un=un.next=t,un}function rn(){if(Ve===null){var t=ce.alternate;t=t!==null?t.memoizedState:null}else t=Ve.next;var e=un===null?ce.memoizedState:un.next;if(e!==null)un=e,Ve=t;else{if(t===null)throw ce.alternate===null?Error(s(467)):Error(s(310));Ve=t,t={memoizedState:Ve.memoizedState,baseState:Ve.baseState,baseQueue:Ve.baseQueue,queue:Ve.queue,next:null},un===null?ce.memoizedState=un=t:un=un.next=t}return un}function kl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Ro(t){var e=bo;return bo+=1,cs===null&&(cs=[]),t=bm(cs,t,e),e=ce,(un===null?e.memoizedState:un.next)===null&&(e=e.alternate,Mt.H=e===null||e.memoizedState===null?_g:vg),t}function Wl(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Ro(t);if(t.$$typeof===ct)return;if(t.$$typeof===lt)return Mn(t)}throw Error(s(438,String(t)))}function df(t){var e=null,i=ce.updateQueue;if(i!==null&&(e=i.memoCache),e==null){var r=ce.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(e={data:r.data.map(function(l){return l.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),i===null&&(i=kl(),ce.updateQueue=i),i.memoCache=e,i=e.data[e.index],i===void 0)for(i=e.data[e.index]=Array(t),r=0;r<t;r++)i[r]=Ee;return e.index++,i}function sa(t,e){return typeof e=="function"?e(t):e}function Zl(t){var e=rn();return pf(e,Ve,t)}function pf(t,e,i){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=i;var l=t.baseQueue,c=r.pending;if(c!==null){if(l!==null){var p=l.next;l.next=c.next,c.next=p}e.baseQueue=l=c,r.pending=null}if(c=t.baseState,l===null)t.memoizedState=c;else{e=l.next;var E=p=null,N=null,k=e,et=!1;do{var pt=k.lane&-536870913;if(pt!==k.lane?(xe&pt)===pt:(ra&pt)===pt){var X=k.revertLane;if(X===0)N!==null&&(N=N.next={lane:0,revertLane:0,gesture:null,action:k.action,hasEagerState:k.hasEagerState,eagerState:k.eagerState,next:null}),pt===vr&&(et=!0);else if((ra&X)===X){k=k.next,X===vr&&(et=!0);continue}else pt={lane:0,revertLane:k.revertLane,gesture:null,action:k.action,hasEagerState:k.hasEagerState,eagerState:k.eagerState,next:null},N===null?(E=N=pt,p=c):N=N.next=pt,ce.lanes|=X,Ba|=X;pt=k.action,Er&&i(c,pt),c=k.hasEagerState?k.eagerState:i(c,pt)}else X={lane:pt,revertLane:k.revertLane,gesture:k.gesture,action:k.action,hasEagerState:k.hasEagerState,eagerState:k.eagerState,next:null},N===null?(E=N=X,p=c):N=N.next=X,ce.lanes|=pt,Ba|=pt;k=k.next}while(k!==null&&k!==e);if(N===null?p=c:N.next=E,!Kn(c,t.memoizedState)&&(cn=!0,et&&(i=ss,i!==null)))throw i;t.memoizedState=c,t.baseState=p,t.baseQueue=N,r.lastRenderedState=c}return l===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function mf(t){var e=rn(),i=e.queue;if(i===null)throw Error(s(311));i.lastRenderedReducer=t;var r=i.dispatch,l=i.pending,c=e.memoizedState;if(l!==null){i.pending=null;var p=l=l.next;do c=t(c,p.action),p=p.next;while(p!==l);Kn(c,e.memoizedState)||(cn=!0),e.memoizedState=c,e.baseQueue===null&&(e.baseState=c),i.lastRenderedState=c}return[c,r]}function Im(t,e,i){var r=ce,l=rn(),c=me;if(c){if(i===void 0)throw Error(s(407));i=i()}else i=e();var p=!Kn((Ve||l).memoizedState,i);if(p&&(l.memoizedState=i,cn=!0),l=l.queue,vf(Hm.bind(null,r,l,t),[t]),t=l.getSnapshot!==e||p||un!==null&&(un.memoizedState.tag&1)!==0,fs(t?9:8,{destroy:void 0},Fm.bind(null,r,l,i,e),null),t){if(r.flags|=2048,Ye===null)throw Error(s(349));c||(ra&127)!==0||Bm(r,e,i)}return i}function Bm(t,e,i){t.flags|=16384,t={getSnapshot:e,value:i},e=ce.updateQueue,e===null?(e=kl(),ce.updateQueue=e,e.stores=[t]):(i=e.stores,i===null?e.stores=[t]:i.push(t))}function Fm(t,e,i,r){e.value=i,e.getSnapshot=r,Gm(e)&&Vm(t)}function Hm(t,e,i){return i(function(){Gm(e)&&Vm(t)})}function Gm(t){var e=t.getSnapshot;t=t.value;try{var i=e();return!Kn(t,i)}catch{return!0}}function Vm(t){var e=hr(t,2);e!==null&&qn(e,t,2)}function gf(t){var e=Pn();if(typeof t=="function"){var i=t;if(t=i(),Er){dn(!0);try{i()}finally{dn(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:sa,lastRenderedState:t},e}function Xm(t,e,i,r){return t.baseState=i,pf(t,Ve,typeof r=="function"?r:sa)}function Mx(t,e,i,r,l){if(Ql(t))throw Error(s(485));if(t=e.action,t!==null){var c={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(p){c.listeners.push(p)}};Mt.T!==null?i(!0):c.isTransition=!1,r(c),i=e.pending,i===null?(c.next=e.pending=c,qm(e,c)):(c.next=i.next,e.pending=i.next=c)}}function qm(t,e){var i=e.action,r=e.payload,l=t.state;if(e.isTransition){var c=Mt.T,p={};p.types=c!==null?c.types:null,Mt.T=p;try{var E=i(l,r),N=Mt.S;N!==null&&N(p,E),Ym(t,e,E)}catch(k){_f(t,e,k)}finally{c!==null&&p.types!==null&&(c.types=p.types),Mt.T=c}}else try{c=i(l,r),Ym(t,e,c)}catch(k){_f(t,e,k)}}function Ym(t,e,i){i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(function(r){km(t,e,r)},function(r){return _f(t,e,r)}):km(t,e,i)}function km(t,e,i){e.status="fulfilled",e.value=i,Wm(e),t.state=i,e=t.pending,e!==null&&(i=e.next,i===e?t.pending=null:(i=i.next,e.next=i,qm(t,i)))}function _f(t,e,i){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do e.status="rejected",e.reason=i,Wm(e),e=e.next;while(e!==r)}t.action=null}function Wm(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function Zm(t,e){return e}function jm(t,e){if(me){var i=Ye.formState;if(i!==null){t:{var r=ce;if(me){if(Ze){e:{for(var l=Ze,c=fi;l.nodeType!==8;){if(!c){l=null;break e}if(l=di(l.nextSibling),l===null){l=null;break e}}c=l.data,l=c==="F!"||c==="F"?l:null}if(l){Ze=di(l.nextSibling),r=l.data==="F!";break t}}ba(r)}r=!1}r&&(e=i[0])}}return i=Pn(),i.memoizedState=i.baseState=e,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Zm,lastRenderedState:e},i.queue=r,i=pg.bind(null,ce,r),r.dispatch=i,r=gf(!1),c=Ef.bind(null,ce,!1,r.queue),r=Pn(),l={state:e,dispatch:null,action:t,pending:null},r.queue=l,i=Mx.bind(null,ce,l,c,i),l.dispatch=i,r.memoizedState=t,[e,i,!1]}function Km(t){var e=rn();return Qm(e,Ve,t)}function Qm(t,e,i){if(e=pf(t,e,Zm)[0],t=Zl(sa)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var r=Ro(e)}catch(p){throw p===os?Bl:p}else r=e;e=rn();var l=e.queue,c=l.dispatch;return i!==e.memoizedState&&(ce.flags|=2048,fs(9,{destroy:void 0},Ex.bind(null,l,i),null)),[r,c,t]}function Ex(t,e){t.action=e}function Jm(t){var e=rn(),i=Ve;if(i!==null)return Qm(e,i,t);rn(),e=e.memoizedState,i=rn();var r=i.queue.dispatch;return i.memoizedState=t,[e,r,!1]}function fs(t,e,i,r){return t={tag:t,create:i,deps:r,inst:e,next:null},e=ce.updateQueue,e===null&&(e=kl(),ce.updateQueue=e),i=e.lastEffect,i===null?e.lastEffect=t.next=t:(r=i.next,i.next=t,t.next=r,e.lastEffect=t),t}function $m(){return rn().memoizedState}function jl(t,e,i,r){var l=Pn();ce.flags|=t,l.memoizedState=fs(1|e,{destroy:void 0},i,r===void 0?null:r)}function Kl(t,e,i,r){var l=rn();r=r===void 0?null:r;var c=l.memoizedState.inst;Ve!==null&&r!==null&&lf(r,Ve.memoizedState.deps)?l.memoizedState=fs(e,c,i,r):(ce.flags|=t,l.memoizedState=fs(1|e,c,i,r))}function tg(t,e){jl(8390656,8,t,e)}function vf(t,e){Kl(2048,8,t,e)}function Tx(t){ce.flags|=4;var e=ce.updateQueue;if(e===null)e=kl(),ce.updateQueue=e,e.events=[t];else{var i=e.events;i===null?e.events=[t]:i.push(t)}}function eg(t){var e=rn().memoizedState;return Tx({ref:e,nextImpl:t}),function(){if((Ne&2)!==0)throw Error(s(440));return e.impl.apply(void 0,arguments)}}function ng(t,e){return Kl(4,2,t,e)}function ig(t,e){return Kl(4,4,t,e)}function ag(t,e){if(typeof e=="function"){t=t();var i=e(t);return function(){typeof i=="function"?i():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function rg(t,e,i){i=i!=null?i.concat([t]):null,Kl(4,4,ag.bind(null,e,t),i)}function Sf(){}function sg(t,e){var i=rn();e=e===void 0?null:e;var r=i.memoizedState;return e!==null&&lf(e,r[1])?r[0]:(i.memoizedState=[t,e],t)}function og(t,e){var i=rn();e=e===void 0?null:e;var r=i.memoizedState;if(e!==null&&lf(e,r[1]))return r[0];if(r=t(),Er){dn(!0);try{t()}finally{dn(!1)}}return i.memoizedState=[r,e],r}function xf(t,e,i){return i===void 0||(ra&1073741824)!==0&&(xe&261930)===0?t.memoizedState=e:(t.memoizedState=i,t=__(),ce.lanes|=t,Ba|=t,i)}function lg(t,e,i,r){return Kn(i,e)?i:Na.current!==null?(t=xf(t,i,r),Kn(t,e)||(cn=!0),t):(ra&106)===0||(ra&1073741824)!==0&&(xe&261930)===0?(cn=!0,t.memoizedState=i):(t=__(),ce.lanes|=t,Ba|=t,e)}function ug(t,e,i,r,l){var c=Yt.p;Yt.p=c!==0&&8>c?c:8;var p=Mt.T,E={};E.types=p!==null?p.types:null,Mt.T=E,Ef(t,!1,e,i);try{var N=l(),k=Mt.S;if(k!==null&&k(E,N),N!==null&&typeof N=="object"&&typeof N.then=="function"){var et=Sx(N,r);Co(t,e,et,ei(t))}else Co(t,e,r,ei(t))}catch(pt){Co(t,e,{then:function(){},status:"rejected",reason:pt},ei())}finally{Yt.p=c,p!==null&&E.types!==null&&(p.types=E.types),Mt.T=p}}function Ax(){}function yf(t,e,i,r){if(t.tag!==5)throw Error(s(476));var l=cg(t).queue;ug(t,l,e,L,i===null?Ax:function(){return fg(t),i(r)})}function cg(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:L,baseState:L,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:sa,lastRenderedState:L},next:null};var i={};return e.next={memoizedState:i,baseState:i,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:sa,lastRenderedState:i},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function fg(t){var e=cg(t);e.next===null&&(e=t.alternate.memoizedState),Co(t,e.next.queue,{},ei())}function Mf(){return Mn(Ds)}function hg(){return rn().memoizedState}function dg(){return rn().memoizedState}function bx(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var i=ei();t=Da(i);var r=Ua(e,t,i);r!==null&&(qn(r,e,i),Mo(r,e,i)),e={cache:jc()},t.payload=e;return}e=e.return}}function Rx(t,e,i){var r=ei();i={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},Ql(t)?mg(e,i):(i=Hc(t,e,i,r),i!==null&&(qn(i,t,r),gg(i,e,r)))}function pg(t,e,i){var r=ei();Co(t,e,i,r)}function Co(t,e,i,r){var l={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null};if(Ql(t))mg(e,l);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=e.lastRenderedReducer,c!==null))try{var p=e.lastRenderedState,E=c(p,i);if(l.hasEagerState=!0,l.eagerState=E,Kn(E,p))return Cl(t,e,l,0),Ye===null&&Rl(),!1}catch{}if(i=Hc(t,e,l,r),i!==null)return qn(i,t,r),gg(i,e,r),!0}return!1}function Ef(t,e,i,r){if(r={lane:2,revertLane:dh(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Ql(t)){if(e)throw Error(s(479))}else e=Hc(t,i,r,2),e!==null&&qn(e,t,2)}function Ql(t){var e=t.alternate;return t===ce||e!==null&&e===ce}function mg(t,e){us=ql=!0;var i=t.pending;i===null?e.next=e:(e.next=i.next,i.next=e),t.pending=e}function gg(t,e,i){if((i&4194048)!==0){var r=e.lanes;r&=t.pendingLanes,i|=r,e.lanes=i,Z(t,i)}}var Jl={readContext:Mn,use:Wl,useCallback:en,useContext:en,useEffect:en,useImperativeHandle:en,useLayoutEffect:en,useInsertionEffect:en,useMemo:en,useReducer:en,useRef:en,useState:en,useDebugValue:en,useDeferredValue:en,useTransition:en,useSyncExternalStore:en,useId:en,useHostTransitionStatus:en,useFormState:en,useActionState:en,useOptimistic:en,useMemoCache:en,useCacheRefresh:en,useEffectEvent:en},_g={readContext:Mn,use:Wl,useCallback:function(t,e){return Pn().memoizedState=[t,e===void 0?null:e],t},useContext:Mn,useEffect:tg,useImperativeHandle:function(t,e,i){i=i!=null?i.concat([t]):null,jl(4194308,4,ag.bind(null,e,t),i)},useLayoutEffect:function(t,e){return jl(4194308,4,t,e)},useInsertionEffect:function(t,e){jl(4,2,t,e)},useMemo:function(t,e){var i=Pn();e=e===void 0?null:e;var r=t();if(Er){dn(!0);try{t()}finally{dn(!1)}}return i.memoizedState=[r,e],r},useReducer:function(t,e,i){var r=Pn();if(i!==void 0){var l=i(e);if(Er){dn(!0);try{i(e)}finally{dn(!1)}}}else l=e;return r.memoizedState=r.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},r.queue=t,t=t.dispatch=Rx.bind(null,ce,t),[r.memoizedState,t]},useRef:function(t){var e=Pn();return t={current:t},e.memoizedState=t},useState:function(t){t=gf(t);var e=t.queue,i=pg.bind(null,ce,e);return e.dispatch=i,[t.memoizedState,i]},useDebugValue:Sf,useDeferredValue:function(t,e){var i=Pn();return xf(i,t,e)},useTransition:function(){var t=gf(!1);return t=ug.bind(null,ce,t.queue,!0,!1),Pn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,i){var r=ce,l=Pn();if(me){if(i===void 0)throw Error(s(407));i=i()}else{if(i=e(),Ye===null)throw Error(s(349));(xe&127)!==0||Bm(r,e,i)}l.memoizedState=i;var c={value:i,getSnapshot:e};return l.queue=c,tg(Hm.bind(null,r,c,t),[t]),r.flags|=2048,fs(9,{destroy:void 0},Fm.bind(null,r,c,i,e),null),i},useId:function(){var t=Pn(),e=Ye.identifierPrefix;if(me){var i=Oi,r=Li;i=(r&~(1<<32-wn(r)-1)).toString(32)+i,e="_"+e+"R_"+i,i=Yl++,0<i&&(e+="H"+i.toString(32)),e+="_"}else i=xx++,e="_"+e+"r_"+i.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:Mf,useFormState:jm,useActionState:jm,useOptimistic:function(t){var e=Pn();e.memoizedState=e.baseState=t;var i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=i,e=Ef.bind(null,ce,!0,i),i.dispatch=e,[t,e]},useMemoCache:df,useCacheRefresh:function(){return Pn().memoizedState=bx.bind(null,ce)},useEffectEvent:function(t){var e=Pn(),i={impl:t};return e.memoizedState=i,function(){if((Ne&2)!==0)throw Error(s(440));return i.impl.apply(void 0,arguments)}}},vg={readContext:Mn,use:Wl,useCallback:sg,useContext:Mn,useEffect:vf,useImperativeHandle:rg,useInsertionEffect:ng,useLayoutEffect:ig,useMemo:og,useReducer:Zl,useRef:$m,useState:function(){return Zl(sa)},useDebugValue:Sf,useDeferredValue:function(t,e){var i=rn();return lg(i,Ve.memoizedState,t,e)},useTransition:function(){var t=Zl(sa)[0],e=rn().memoizedState;return[typeof t=="boolean"?t:Ro(t),e]},useSyncExternalStore:Im,useId:hg,useHostTransitionStatus:Mf,useFormState:Km,useActionState:Km,useOptimistic:function(t,e){var i=rn();return Xm(i,Ve,t,e)},useMemoCache:df,useCacheRefresh:dg,useEffectEvent:eg},Cx={readContext:Mn,use:Wl,useCallback:sg,useContext:Mn,useEffect:vf,useImperativeHandle:rg,useInsertionEffect:ng,useLayoutEffect:ig,useMemo:og,useReducer:mf,useRef:$m,useState:function(){return mf(sa)},useDebugValue:Sf,useDeferredValue:function(t,e){var i=rn();return Ve===null?xf(i,t,e):lg(i,Ve.memoizedState,t,e)},useTransition:function(){var t=mf(sa)[0],e=rn().memoizedState;return[typeof t=="boolean"?t:Ro(t),e]},useSyncExternalStore:Im,useId:hg,useHostTransitionStatus:Mf,useFormState:Jm,useActionState:Jm,useOptimistic:function(t,e){var i=rn();return Ve!==null?Xm(i,Ve,t,e):(i.baseState=t,[t,i.queue.dispatch])},useMemoCache:df,useCacheRefresh:dg,useEffectEvent:eg};function Tf(t,e,i,r){e=t.memoizedState,i=i(r,e),i=i==null?e:O({},e,i),t.memoizedState=i,t.lanes===0&&(t.updateQueue.baseState=i)}var Af={enqueueSetState:function(t,e,i){t=t._reactInternals;var r=ei(),l=Da(r);l.payload=e,i!=null&&(l.callback=i),e=Ua(t,l,r),e!==null&&(qn(e,t,r),Mo(e,t,r))},enqueueReplaceState:function(t,e,i){t=t._reactInternals;var r=ei(),l=Da(r);l.tag=1,l.payload=e,i!=null&&(l.callback=i),e=Ua(t,l,r),e!==null&&(qn(e,t,r),Mo(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var i=ei(),r=Da(i);r.tag=2,e!=null&&(r.callback=e),e=Ua(t,r,i),e!==null&&(qn(e,t,i),Mo(e,t,i))}};function Sg(t,e,i,r,l,c,p){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,c,p):e.prototype&&e.prototype.isPureReactComponent?!po(i,r)||!po(l,c):!0}function xg(t,e,i,r){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(i,r),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(i,r),e.state!==t&&Af.enqueueReplaceState(e,e.state,null)}function Tr(t,e){var i=e;if("ref"in e){i={};for(var r in e)r!=="ref"&&(i[r]=e[r])}if(t=t.defaultProps){i===e&&(i=O({},i));for(var l in t)i[l]===void 0&&(i[l]=t[l])}return i}function yg(t){bl(t)}function Mg(t){console.error(t)}function Eg(t){bl(t)}function $l(t,e){try{var i=t.onUncaughtError;i(e.value,{componentStack:e.stack})}catch(r){setTimeout(function(){throw r})}}function Tg(t,e,i){try{var r=t.onCaughtError;r(i.value,{componentStack:i.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function bf(t,e,i){return i=Da(i),i.tag=3,i.payload={element:null},i.callback=function(){$l(t,e)},i}function Ag(t){return t=Da(t),t.tag=3,t}function bg(t,e,i,r){var l=i.type.getDerivedStateFromError;if(typeof l=="function"){var c=r.value;t.payload=function(){return l(c)},t.callback=function(){Tg(e,i,r)}}var p=i.stateNode;p!==null&&typeof p.componentDidCatch=="function"&&(t.callback=function(){Tg(e,i,r),typeof l!="function"&&(Fa===null?Fa=new Set([this]):Fa.add(this));var E=r.stack;this.componentDidCatch(r.value,{componentStack:E!==null?E:""})})}function wx(t,e,i,r,l){if(i.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(e=i.alternate,e!==null&&gr(e,i,l,!0),i=En.current,i!==null){switch(i.tag){case 31:case 13:case 19:return Un===null?xu():i.alternate===null&&nn===0&&(nn=3),i.flags&=-257,i.flags|=65536,i.lanes=l,r===Fl?i.flags|=16384:(e=i.updateQueue,e===null?i.updateQueue=new Set([r]):e.add(r),ch(t,r,l)),!1;case 22:return i.flags|=65536,r===Fl?i.flags|=16384:(e=i.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([r])},i.updateQueue=e):(i=e.retryQueue,i===null?e.retryQueue=new Set([r]):i.add(r)),ch(t,r,l)),!1}throw Error(s(435,i.tag))}return ch(t,r,l),xu(),!1}if(me)return e=En.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=l,r!==Yc&&(t=Error(s(422),{cause:r}),_o(li(t,i)))):(r!==Yc&&(e=Error(s(423),{cause:r}),_o(li(e,i))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,r=li(r,i),l=bf(t.stateNode,r,l),ef(t,l),nn!==4&&(nn=2)),!1;var c=Error(s(520),{cause:r});if(c=li(c,i),Po===null?Po=[c]:Po.push(c),nn!==4&&(nn=2),e===null)return!0;r=li(r,i),i=e;do{switch(i.tag){case 3:return i.flags|=65536,t=l&-l,i.lanes|=t,t=bf(i.stateNode,r,t),ef(i,t),!1;case 1:if(e=i.type,c=i.stateNode,(i.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(Fa===null||!Fa.has(c))))return i.flags|=65536,l&=-l,i.lanes|=l,l=Ag(l),bg(l,t,i,r),ef(i,l),!1;break;case 22:if(i.memoizedState!==null)return i.flags|=65536,!1}i=i.return}while(i!==null);return!1}var Rf=Error(s(461)),cn=!1;function mn(t,e,i,r){e.child=t===null?Dm(e,null,i,r):Mr(e,t.child,i,r)}function Rg(t,e,i,r,l){i=i.render;var c=e.ref;if("ref"in r){var p={};for(var E in r)E!=="ref"&&(p[E]=r[E])}else p=r;return _r(e),r=uf(t,e,i,p,c,l),E=cf(),t!==null&&!cn?(ff(t,e,l),oa(t,e,l)):(me&&E&&Nl(e),e.flags|=1,mn(t,e,r,l),e.child)}function Cg(t,e,i,r,l){if(t===null){var c=i.type;return typeof c=="function"&&!Gc(c)&&c.defaultProps===void 0&&i.compare===null?(e.tag=15,e.type=c,wg(t,e,c,r,l)):(t=Dl(i.type,null,r,e,e.mode,l),t.ref=e.ref,t.return=e,e.child=t)}if(c=t.child,!zf(t,l)){var p=c.memoizedProps;if(i=i.compare,i=i!==null?i:po,i(p,r)&&t.ref===e.ref)return oa(t,e,l)}return e.flags|=1,t=ea(c,r),t.ref=e.ref,t.return=e,e.child=t}function wg(t,e,i,r,l){if(t!==null){var c=t.memoizedProps;if(po(c,r)&&t.ref===e.ref)if(cn=!1,e.pendingProps=r=c,zf(t,l))(t.flags&131072)!==0&&(cn=!0);else return e.lanes=t.lanes,oa(t,e,l)}return Cf(t,e,i,r,l)}function Dg(t,e,i,r){var l=r.children,c=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((e.flags&128)!==0){if(c=c!==null?c.baseLanes|i:i,t!==null){for(r=e.child=t.child,l=0;r!==null;)l=l|r.lanes|r.childLanes,r=r.sibling;r=l&~c}else r=0,e.child=null;return Ug(t,e,c,i,r)}if((i&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&Il(e,c!==null?c.cachePool:null),c!==null?Lm(e,c):af(),Om(e);else return r=e.lanes=536870912,Ug(t,e,c!==null?c.baseLanes|i:i,i,r)}else c!==null?(Il(e,c.cachePool),Lm(e,c),Oa(),e.memoizedState=null):(t!==null&&Il(e,null),af(),Oa());return mn(t,e,l,i),e.child}function wo(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Ug(t,e,i,r,l){var c=Qc();return c=c===null?null:{parent:ln._currentValue,pool:c},e.memoizedState={baseLanes:i,cachePool:c},t!==null&&Il(e,null),af(),Om(e),t!==null&&gr(t,e,r,!0),e.childLanes=l,null}function tu(t,e){return e=eu({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function Ng(t,e,i){return Mr(e,t.child,null,i),t=tu(e,e.pendingProps),t.flags|=2,Qn(e),e.memoizedState=null,t}function Dx(t,e,i){var r=e.pendingProps,l=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(me){if(r.mode==="hidden")return t=tu(e,r),e.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},wo(null,t);if(sf(e),(t=Ze)?(t=av(t,fi),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Ta!==null?{id:Li,overflow:Oi}:null,retryLane:536870912,hydrationErrors:null},i=mm(t),i.return=e,e.child=i,vn=e,Ze=null)):t=null,t===null)throw ba(e);return e.lanes=536870912,null}return tu(e,r)}var c=t.memoizedState;if(c!==null){var p=c.dehydrated;if(sf(e),l)if(e.flags&256)e.flags&=-257,e=Ng(t,e,i);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(s(558));else if(cn||gr(t,e,i,!1),l=(i&t.childLanes)!==0,cn||l){if(Na.current===null){if(r=Ye,r!==null&&(p=rt(r,i),p!==0&&p!==c.retryLane))throw c.retryLane=p,hr(t,p),qn(r,t,p),Rf;xu()}e=Ng(t,e,i)}else t=c.treeContext,Ze=di(p.nextSibling),vn=e,me=!0,Aa=null,fi=!1,t!==null&&vm(e,t),e=tu(e,r),e.flags|=134221824;return e}return t=ea(t.child,{mode:r.mode,children:r.children}),t.ref=e.ref,e.child=t,t.return=e,t}function hs(t,e){var i=e.ref;if(i===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof i!="function"&&typeof i!="object")throw Error(s(284));(t===null||t.ref!==i)&&(e.flags|=4194816)}}function Cf(t,e,i,r,l){return _r(e),i=uf(t,e,i,r,void 0,l),r=cf(),t!==null&&!cn?(ff(t,e,l),oa(t,e,l)):(me&&r&&Nl(e),e.flags|=1,mn(t,e,i,l),e.child)}function Lg(t,e,i,r,l,c){return _r(e),e.updateQueue=null,i=Pm(e,r,i,l),zm(t),r=cf(),t!==null&&!cn?(ff(t,e,c),oa(t,e,c)):(me&&r&&Nl(e),e.flags|=1,mn(t,e,i,c),e.child)}function Og(t,e,i,r,l){if(_r(e),e.stateNode===null){var c=ns,p=i.contextType;typeof p=="object"&&p!==null&&(c=Mn(p)),c=new i(r,c),e.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=Af,e.stateNode=c,c._reactInternals=e,c=e.stateNode,c.props=r,c.state=e.memoizedState,c.refs={},$c(e),p=i.contextType,c.context=typeof p=="object"&&p!==null?Mn(p):ns,c.state=e.memoizedState,p=i.getDerivedStateFromProps,typeof p=="function"&&(Tf(e,i,p,r),c.state=e.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(p=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),p!==c.state&&Af.enqueueReplaceState(c,c.state,null),To(e,r,c,l),Eo(),c.state=e.memoizedState),typeof c.componentDidMount=="function"&&(e.flags|=4194308),r=!0}else if(t===null){c=e.stateNode;var E=e.memoizedProps,N=Tr(i,E);c.props=N;var k=c.context,et=i.contextType;p=ns,typeof et=="object"&&et!==null&&(p=Mn(et));var pt=i.getDerivedStateFromProps;et=typeof pt=="function"||typeof c.getSnapshotBeforeUpdate=="function",E=e.pendingProps!==E,et||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(E||k!==p)&&xg(e,c,r,p),wa=!1;var X=e.memoizedState;c.state=X,To(e,r,c,l),Eo(),k=e.memoizedState,E||X!==k||wa?(typeof pt=="function"&&(Tf(e,i,pt,r),k=e.memoizedState),(N=wa||Sg(e,i,N,r,X,k,p))?(et||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(e.flags|=4194308)):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=r,e.memoizedState=k),c.props=r,c.state=k,c.context=p,r=N):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),r=!1)}else{c=e.stateNode,tf(t,e),p=e.memoizedProps,et=Tr(i,p),c.props=et,pt=e.pendingProps,X=c.context,k=i.contextType,N=ns,typeof k=="object"&&k!==null&&(N=Mn(k)),E=i.getDerivedStateFromProps,(k=typeof E=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(p!==pt||X!==N)&&xg(e,c,r,N),wa=!1,X=e.memoizedState,c.state=X,To(e,r,c,l),Eo();var $=e.memoizedState;p!==pt||X!==$||wa||t!==null&&t.dependencies!==null&&zl(t.dependencies)?(typeof E=="function"&&(Tf(e,i,E,r),$=e.memoizedState),(et=wa||Sg(e,i,et,r,X,$,N)||t!==null&&t.dependencies!==null&&zl(t.dependencies))?(k||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(r,$,N),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(r,$,N)),typeof c.componentDidUpdate=="function"&&(e.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof c.componentDidUpdate!="function"||p===t.memoizedProps&&X===t.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||p===t.memoizedProps&&X===t.memoizedState||(e.flags|=1024),e.memoizedProps=r,e.memoizedState=$),c.props=r,c.state=$,c.context=N,r=et):(typeof c.componentDidUpdate!="function"||p===t.memoizedProps&&X===t.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||p===t.memoizedProps&&X===t.memoizedState||(e.flags|=1024),r=!1)}return c=r,hs(t,e),r=(e.flags&128)!==0,c||r?(c=e.stateNode,i=r&&typeof i.getDerivedStateFromError!="function"?null:c.render(),e.flags|=1,t!==null&&r?(e.child=Mr(e,t.child,null,l),e.child=Mr(e,null,i,l)):mn(t,e,i,l),e.memoizedState=c.state,t=e.child):t=oa(t,e,l),t}function zg(t,e,i,r){return pr(),e.flags|=256,mn(t,e,i,r),e.child}var wf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Df(t){return{baseLanes:t,cachePool:Tm()}}function Uf(t,e,i){return t=t!==null?t.childLanes&~i:0,e&&(t|=ti),t}function Pg(t,e,i){var r=e.pendingProps,l=!1,c=(e.flags&128)!==0,p;if((p=c)||(p=t!==null&&t.memoizedState===null?!1:(Tn.current&2)!==0),p&&(l=!0,e.flags&=-129),p=(e.flags&32)!==0,e.flags&=-33,t===null){if(me){if(l?La(e):Oa(),(t=Ze)?(t=av(t,fi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Ta!==null?{id:Li,overflow:Oi}:null,retryLane:536870912,hydrationErrors:null},i=mm(t),i.return=e,e.child=i,vn=e,Ze=null)):t=null,t===null)throw ba(e);return Dh(t)?e.lanes=32:e.lanes=536870912,null}return c=r.children,r=r.fallback,l?(Oa(),l=e.mode,c=eu({mode:"hidden",children:c},l),r=dr(r,l,i,null),c.return=e,r.return=e,c.sibling=r,e.child=c,r=e.child,r.memoizedState=Df(i),r.childLanes=Uf(t,p,i),e.memoizedState=wf,wo(null,r)):(La(e),Nf(e,c))}var E=t.memoizedState;if(E!==null){var N=E.dehydrated;if(N!==null)return Ux(t,e,c,p,r,N,E,i)}return l?(Oa(),l=r.fallback,c=e.mode,E=t.child,N=E.sibling,r=ea(E,{mode:"hidden",children:r.children}),r.subtreeFlags=E.subtreeFlags&1206910976,N!==null?l=ea(N,l):(l=dr(l,c,i,null),l.flags|=2),l.return=e,r.return=e,r.sibling=l,e.child=r,wo(null,r),r=e.child,l=t.child.memoizedState,l===null?l=Df(i):(c=l.cachePool,c!==null?(E=ln._currentValue,c=c.parent!==E?{parent:E,pool:E}:c):c=Tm(),l={baseLanes:l.baseLanes|i,cachePool:c}),r.memoizedState=l,r.childLanes=Uf(t,p,i),e.memoizedState=wf,wo(t.child,r)):(La(e),i=t.child,t=i.sibling,i=ea(i,{mode:"visible",children:r.children}),i.return=e,i.sibling=null,t!==null&&(p=e.deletions,p===null?(e.deletions=[t],e.flags|=16):p.push(t)),e.child=i,e.memoizedState=null,i)}function Nf(t,e){return e=eu({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function eu(t,e){return t=Hn(22,t,null,e),t.lanes=0,t}function nu(t,e,i){return Mr(e,t.child,null,i),t=Nf(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Ux(t,e,i,r,l,c,p,E){if(i)return e.flags&256?(La(e),e.flags&=-257,nu(t,e,E)):e.memoizedState!==null?(Oa(),e.child=t.child,e.flags|=128,null):(Oa(),c=l.fallback,p=e.mode,l=eu({mode:"visible",children:l.children},p),c=dr(c,p,E,null),c.flags|=2,l.return=e,c.return=e,l.sibling=c,e.child=l,Mr(e,t.child,null,E),l=e.child,l.memoizedState=Df(E),l.childLanes=Uf(t,r,E),e.memoizedState=wf,wo(null,l));if(La(e),Dh(c)){if(r=c.nextSibling&&c.nextSibling.dataset,r)var N=r.dgst;return r=N,r!==""&&(l=Error(s(419)),l.stack="",l.digest=r,_o({value:l,source:null,stack:null})),nu(t,e,E)}if(cn||gr(t,e,E,!1),r=(E&t.childLanes)!==0,cn||r){if(Na.current!==null)return nu(t,e,E);if(r=Ye,r!==null&&(l=rt(r,E),l!==0&&l!==p.retryLane))throw p.retryLane=l,hr(t,l),qn(r,t,l),Rf;return wh(c)||xu(),nu(t,e,E)}return wh(c)?(e.flags|=192,e.child=t.child,null):(t=p.treeContext,Ze=di(c.nextSibling),vn=e,me=!0,Aa=null,fi=!1,t!==null&&vm(e,t),e=Nf(e,l.children),e.flags|=134221824,e)}function Ig(t,e,i){t.lanes|=e;var r=t.alternate;r!==null&&(r.lanes|=e),Ol(t.return,e,i)}function Bg(t){for(var e=null;t!==null;){var i=t.alternate;i!==null&&Xl(i)===null&&(e=t),t=t.sibling}return e}function iu(t,e,i,r,l,c){var p=t.memoizedState;p===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:r,tail:i,tailMode:l,treeForkCount:c}:(p.isBackwards=e,p.rendering=null,p.renderingStartTime=0,p.last=r,p.tail=i,p.tailMode=l,p.treeForkCount=c)}function Lf(t){var e=t.child;for(t.child=null;e!==null;){var i=e.sibling;e.sibling=t.child,t.child=e,e=i}}function Of(t,e,i){var r=e.pendingProps,l=r.revealOrder,c=r.tail;r=r.children;var p=Tn.current;if(e.flags&128)return Ao(e,p),null;var E=(p&2)!==0;if(E?(p=p&1|2,e.flags|=128):p&=1,Ao(e,p),l==="backwards"&&t!==null?(Lf(t),mn(t,e,r,i),Lf(t)):mn(t,e,r,i),r=me?go:0,!E&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Ig(t,i,e);else if(t.tag===19)Ig(t,i,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":i=Bg(e.child),i===null?(l=e.child,e.child=null):(l=i.sibling,i.sibling=null,Lf(e)),iu(e,!0,l,null,c,r);break;case"unstable_legacy-backwards":for(i=null,l=e.child,e.child=null;l!==null;){if(t=l.alternate,t!==null&&Xl(t)===null){e.child=l;break}t=l.sibling,l.sibling=i,i=l,l=t}iu(e,!0,i,null,c,r);break;case"together":iu(e,!1,null,null,void 0,r);break;case"independent":e.memoizedState=null;break;default:i=Bg(e.child),i===null?(l=e.child,e.child=null):(l=i.sibling,i.sibling=null),iu(e,!1,l,i,c,r)}return e.child}function Fg(t,e,i){var r=e.pendingProps;return Ra(e,e.type,r.value),mn(t,e,r.children,i),e.child}function oa(t,e,i){if(t!==null&&(e.dependencies=t.dependencies),Ba|=e.lanes,(i&e.childLanes)===0)if(t!==null){if(gr(t,e,i,!1),(i&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(s(153));if(e.child!==null){for(t=e.child,i=ea(t,t.pendingProps),e.child=i,i.return=e;t.sibling!==null;)t=t.sibling,i=i.sibling=ea(t,t.pendingProps),i.return=e;i.sibling=null}return e.child}function zf(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&zl(t)))}function Nx(t,e,i){switch(e.tag){case 3:D(e,e.stateNode.containerInfo),Ra(e,ln,t.memoizedState.cache),pr();break;case 27:case 5:tt(e);break;case 4:D(e,e.stateNode.containerInfo);break;case 10:Ra(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,sf(e),null;break;case 13:var r=e.memoizedState;if(r!==null){if(r.dehydrated!==null)return La(e),e.flags|=128,null;r=gr(t,e,i,!1);var l=e.child.childLanes;return r||(i&l)!==0?Pg(t,e,i):(La(e),t=oa(t,e,i),t!==null?t.sibling:null)}La(e);break;case 19:if(e.flags&128)return Of(t,e,i);if(l=(t.flags&128)!==0,r=(i&e.childLanes)!==0,r||(gr(t,e,i,!1),r=(i&e.childLanes)!==0),l){if(r)return Of(t,e,i);e.flags|=128}if(l=e.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Ao(e,Tn.current),r)break;return null;case 22:return e.lanes=0,Dg(t,e,i,e.pendingProps);case 24:Ra(e,ln,t.memoizedState.cache)}return oa(t,e,i)}function Hg(t,e,i){if(t!==null)if(t.memoizedProps!==e.pendingProps)cn=!0;else{if(!zf(t,i)&&(e.flags&128)===0)return cn=!1,Nx(t,e,i);cn=(t.flags&131072)!==0}else cn=!1,me&&(e.flags&1048576)!==0&&_m(e,go,e.index);switch(e.lanes=0,e.tag){case 16:t:{var r=e.pendingProps;if(t=xr(e.elementType),e.type=t,typeof t=="function")Gc(t)?(r=Tr(t,r),e.tag=1,e=Og(null,e,t,r,i)):(e.tag=0,e=Cf(null,e,t,r,i));else{if(t!=null){var l=t.$$typeof;if(l===W){e.tag=11,e=Rg(null,e,t,r,i);break t}else if(l===_t){e.tag=14,e=Cg(null,e,t,r,i);break t}else if(l===lt){e.tag=10,e.type=t,e=Fg(null,e,i);break t}}throw e=Ut(t)||t,Error(s(306,e,""))}}return e;case 0:return Cf(t,e,e.type,e.pendingProps,i);case 1:return r=e.type,l=Tr(r,e.pendingProps),Og(t,e,r,l,i);case 3:t:{if(D(e,e.stateNode.containerInfo),t===null)throw Error(s(387));r=e.pendingProps;var c=e.memoizedState;l=c.element,tf(t,e),To(e,r,null,i);var p=e.memoizedState;if(r=p.cache,Ra(e,ln,r),r!==c.cache&&Zc(e,[ln],i,!0),Eo(),r=p.element,c.isDehydrated)if(c={element:r,isDehydrated:!1,cache:p.cache},e.updateQueue.baseState=c,e.memoizedState=c,e.flags&256){e=zg(t,e,r,i);break t}else if(r!==l){l=li(Error(s(424)),e),_o(l),e=zg(t,e,r,i);break t}else for(t=e.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Ze=di(t.firstChild),vn=e,me=!0,Aa=null,fi=!0,i=Dm(e,null,r,i),e.child=i;i;)i.flags=i.flags&-3|134221824,i=i.sibling;else{if(pr(),r===l){e=oa(t,e,i);break t}mn(t,e,r,i)}e=e.child}return e;case 26:return hs(t,e),t===null?(i=fv(e.type,null,e.pendingProps,null))?e.memoizedState=i:me||(e.stateNode=q_(e.type,e.pendingProps,qe.current,e)):e.memoizedState=fv(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return tt(e),t===null&&me&&(r=e.stateNode=ov(e.type,e.pendingProps,qe.current),vn=e,fi=!0,l=Ze,Va(e.type)?(Uh=l,Ze=di(r.firstChild)):Ze=l),mn(t,e,e.pendingProps.children,i),hs(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&me&&((l=r=Ze)&&(r=by(r,e.type,e.pendingProps,fi),r!==null?(e.stateNode=r,vn=e,Ze=di(r.firstChild),fi=!1,l=!0):l=!1),l||ba(e)),tt(e),l=e.type,c=e.pendingProps,p=t!==null?t.memoizedProps:null,r=c.children,Mh(l,c)?r=null:p!==null&&Mh(l,p)&&(e.flags|=32),e.memoizedState!==null&&(l=uf(t,e,yx,null,null,i),Ds._currentValue=l),hs(t,e),mn(t,e,r,i),e.child;case 6:return t===null&&me&&((t=i=Ze)&&(i=Ry(i,e.pendingProps,fi),i!==null?(e.stateNode=i,vn=e,Ze=null,t=!0):t=!1),t||ba(e)),null;case 13:return Pg(t,e,i);case 4:return D(e,e.stateNode.containerInfo),r=e.pendingProps,t===null?e.child=Mr(e,null,r,i):mn(t,e,r,i),e.child;case 11:return Rg(t,e,e.type,e.pendingProps,i);case 7:return r=e.pendingProps,hs(t,e),mn(t,e,r,i),e.child;case 8:return mn(t,e,e.pendingProps.children,i),e.child;case 12:return mn(t,e,e.pendingProps.children,i),e.child;case 10:return Fg(t,e,i);case 9:return l=e.type._context,r=e.pendingProps.children,_r(e),l=Mn(l),r=r(l),e.flags|=1,mn(t,e,r,i),e.child;case 14:return Cg(t,e,e.type,e.pendingProps,i);case 15:return wg(t,e,e.type,e.pendingProps,i);case 19:return Of(t,e,i);case 31:return Dx(t,e,i);case 22:return Dg(t,e,i,e.pendingProps);case 24:return _r(e),r=Mn(ln),t===null?(l=Qc(),l===null&&(l=Ye,c=jc(),l.pooledCache=c,c.refCount++,c!==null&&(l.pooledCacheLanes|=i),l=c),e.memoizedState={parent:r,cache:l},$c(e),Ra(e,ln,l)):((t.lanes&i)!==0&&(tf(t,e),To(e,null,null,i),Eo()),l=t.memoizedState,c=e.memoizedState,l.parent!==r?(l={parent:r,cache:r},e.memoizedState=l,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=l),Ra(e,ln,r)):(r=c.cache,Ra(e,ln,r),r!==l.cache&&Zc(e,[ln],i,!0))),mn(t,e,e.pendingProps.children,i),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=e.pendingProps,r.name!=null&&r.name!=="auto"?e.flags|=t===null?18882560:18874368:me&&Nl(e),t!==null&&t.memoizedProps.name!==r.name?e.flags|=4194816:hs(t,e),mn(t,e,r.children,i),e.child;case 29:throw e.pendingProps}throw Error(s(156,e.tag))}function la(t){t.flags|=4}function Pf(t,e,i,r,l){var c;if((c=(t.mode&32)!==0)&&(c=i===null?mv(e,r):mv(e,r)&&(r.src!==i.src||r.srcSet!==i.srcSet)),c){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(y_())t.flags|=8192;else throw yr=Fl,Jc}else t.flags&=-16777217}function Gg(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!gv(e))if(y_())t.flags|=8192;else throw yr=Fl,Jc}function au(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?gl():536870912,t.lanes|=e,_s|=e)}function Do(t,e){if(!me)switch(t.tailMode){case"visible":break;case"collapsed":for(var i=t.tail,r=null;i!==null;)i.alternate!==null&&(r=i),i=i.sibling;r===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(e=t.tail,i=null;e!==null;)e.alternate!==null&&(i=e),e=e.sibling;i===null?t.tail=null:i.sibling=null}}function je(t){var e=t.alternate!==null&&t.alternate.child===t.child,i=0,r=0;if(e)for(var l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags&1206910976,r|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=r,t.childLanes=i,e}function Lx(t,e,i){var r=e.pendingProps;switch(qc(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return je(e),null;case 1:return je(e),null;case 3:return i=e.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),e.memoizedState.cache!==r&&(e.flags|=2048),aa(ln),T(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(rs(e)?la(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,kc())),je(e),null;case 26:var l=e.type,c=e.memoizedState;return t===null?(la(e),c!==null?(je(e),Gg(e,c)):(je(e),Pf(e,l,null,r,i))):c?c!==t.memoizedState?(la(e),je(e),Gg(e,c)):(je(e),e.flags&=-16777217):(t=t.memoizedProps,t!==r&&la(e),je(e),Pf(e,l,t,r,i)),null;case 27:if(dt(e),i=qe.current,l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==r&&la(e);else{if(!r){if(e.stateNode===null)throw Error(s(166));return je(e),e.subtreeFlags&=-33554433,null}t=Bt.current,rs(e)?Sm(e):(t=ov(l,r,i),e.stateNode=t,la(e))}return je(e),e.subtreeFlags&=-33554433,null;case 5:if(dt(e),l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==r&&la(e);else{if(!r){if(e.stateNode===null)throw Error(s(166));return je(e),e.subtreeFlags&=-33554433,null}if(c=Bt.current,rs(e))Sm(e);else{var p=Go(qe.current);switch(c){case 1:c=p.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:c=p.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":c=p.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":c=p.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":c=p.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof r.is=="string"?p.createElement("select",{is:r.is}):p.createElement("select"),r.multiple?c.multiple=!0:r.size&&(c.size=r.size);break;default:c=typeof r.is=="string"?p.createElement(l,{is:r.is}):p.createElement(l)}}c[Ct]=e,c[Xt]=r;t:for(p=e.child;p!==null;){if(p.tag===5||p.tag===6)c.appendChild(p.stateNode);else if(p.tag!==4&&p.tag!==27&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===e)break t;for(;p.sibling===null;){if(p.return===null||p.return===e)break t;p=p.return}p.sibling.return=p.return,p=p.sibling}e.stateNode=c;t:switch(bn(c,l,r),l){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&la(e)}}return je(e),e.subtreeFlags&=-33554433,Pf(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,i),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==r&&la(e);else{if(typeof r!="string"&&e.stateNode===null)throw Error(s(166));if(t=qe.current,rs(e)){if(t=e.stateNode,i=e.memoizedProps,r=null,l=vn,l!==null)switch(l.tag){case 27:case 5:r=l.memoizedProps}t[Ct]=e,t=!!(t.nodeValue===i||r!==null&&r.suppressHydrationWarning===!0||H_(t.nodeValue,i)),t||ba(e,!0)}else t=Go(t).createTextNode(r),t[Ct]=e,e.stateNode=t}return je(e),null;case 31:if(i=e.memoizedState,t===null||t.memoizedState!==null){if(r=rs(e),i!==null){if(t===null){if(!r)throw Error(s(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Ct]=e}else pr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;je(e),t=!1}else i=kc(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),t=!0;if(!t)return e.flags&256?(Qn(e),e):(Qn(e),null);if((e.flags&128)!==0)throw Error(s(558))}return je(e),null;case 13:if(r=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=rs(e),r!==null&&r.dehydrated!==null){if(t===null){if(!l)throw Error(s(318));if(l=e.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(s(317));l[Ct]=e}else pr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;je(e),l=!1}else l=kc(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return e.flags&256?(Qn(e),e):(Qn(e),null)}return Qn(e),(e.flags&128)!==0?(e.lanes=i,e):(i=r!==null,t=t!==null&&t.memoizedState!==null,i&&(r=e.child,l=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(l=r.alternate.memoizedState.cachePool.pool),c=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(c=r.memoizedState.cachePool.pool),c!==l&&(r.flags|=2048)),i!==t&&i&&(e.child.flags|=8192),au(e,e.updateQueue),je(e),null);case 4:return T(),t===null&&_h(e.stateNode.containerInfo),e.flags|=67108864,je(e),null;case 10:return aa(e.type),je(e),null;case 19:if(of(e),r=e.memoizedState,r===null)return je(e),null;if(l=(e.flags&128)!==0,c=r.rendering,c===null)if(l)Do(r,!1);else{if(nn!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(c=Xl(t),c!==null){for(e.flags|=128,Do(r,!1),t=c.updateQueue,e.updateQueue=t,au(e,t),e.subtreeFlags=0,t=i,i=e.child;i!==null;)pm(i,t),i=i.sibling;return Ao(e,Tn.current&1|2),me&&na(e,r.treeForkCount),e.child}t=t.sibling}r.tail!==null&&F()>gu&&(e.flags|=128,l=!0,Do(r,!1),e.lanes=4194304)}else{if(!l)if(t=Xl(c),t!==null){if(e.flags|=128,l=!0,t=t.updateQueue,e.updateQueue=t,au(e,t),Do(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!c.alternate&&!me)return je(e),null}else 2*F()-r.renderingStartTime>gu&&i!==536870912&&(e.flags|=128,l=!0,Do(r,!1),e.lanes=4194304);r.isBackwards?(c.sibling=e.child,e.child=c):(t=r.last,t!==null?t.sibling=c:e.child=c,r.last=c)}if(r.tail!==null){t=r.tail;t:{for(i=t;i!==null;){if(i.alternate!==null){i=!1;break t}i=i.sibling}i=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=F(),t.sibling=null,c=Tn.current,c=l?c&1|2:c&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!i||me?Ao(e,c):(i=c,ne(En,e),ne(Tn,i),Un===null&&(Un=e)),me&&na(e,r.treeForkCount),t}return je(e),null;case 22:case 23:return Qn(e),rf(),r=e.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(e.flags|=8192):r&&(e.flags|=8192),r?(i&536870912)!==0&&(e.flags&128)===0&&(je(e),e.subtreeFlags&6&&(e.flags|=8192)):je(e),i=e.updateQueue,i!==null&&au(e,i.retryQueue),i=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),r=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),r!==i&&(e.flags|=2048),t!==null&&Nt(Sr),null;case 24:return i=null,t!==null&&(i=t.memoizedState.cache),e.memoizedState.cache!==i&&(e.flags|=2048),aa(ln),je(e),null;case 25:return null;case 30:return e.flags|=33554432,je(e),null}throw Error(s(156,e.tag))}function Ox(t,e){switch(qc(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return aa(ln),T(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return dt(e),null;case 31:if(e.memoizedState!==null){if(Qn(e),e.alternate===null)throw Error(s(340));pr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(Qn(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(s(340));pr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return of(e),t=e.flags,t&65536?(e.flags=t&-65537|128,t=e.memoizedState,t!==null&&(t.rendering=null,t.tail=null),e.flags|=4,e):null;case 4:return T(),null;case 10:return aa(e.type),null;case 22:case 23:return Qn(e),rf(),t!==null&&Nt(Sr),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return aa(ln),null;case 25:return null;default:return null}}function Vg(t,e){switch(qc(e),e.tag){case 3:aa(ln),T();break;case 26:case 27:case 5:dt(e);break;case 4:T();break;case 31:e.memoizedState!==null&&Qn(e);break;case 13:Qn(e);break;case 19:of(e);break;case 10:aa(e.type);break;case 22:case 23:Qn(e),rf(),t!==null&&Nt(Sr);break;case 24:aa(ln)}}function Uo(t,e){try{var i=e.updateQueue,r=i!==null?i.lastEffect:null;if(r!==null){var l=r.next;i=l;do{if((i.tag&t)===t){r=void 0;var c=i.create,p=i.inst;r=c(),p.destroy=r}i=i.next}while(i!==l)}}catch(E){Be(e,e.return,E)}}function za(t,e,i){try{var r=e.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var c=l.next;r=c;do{if((r.tag&t)===t){var p=r.inst,E=p.destroy;if(E!==void 0){p.destroy=void 0,l=e;var N=i,k=E;try{k()}catch(et){Be(l,N,et)}}}r=r.next}while(r!==c)}}catch(et){Be(e,e.return,et)}}function Xg(t){var e=t.updateQueue;if(e!==null){var i=t.stateNode;try{Nm(e,i)}catch(r){Be(t,t.return,r)}}}function qg(t,e,i){i.props=Tr(t.type,t.memoizedProps),i.state=t.memoizedState;try{i.componentWillUnmount()}catch(r){Be(t,e,r)}}function zi(t,e){try{var i=t.ref;if(i!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var l=t.stateNode,c=$i(t.memoizedProps,l);(l.ref===null||l.ref.name!==c)&&(l.ref=Q_(c)),r=l.ref;break;case 7:if(t.stateNode===null){var p=new ni(t);m(t.child,!1,Ty,p,void 0,void 0),t.stateNode=p}r=t.stateNode;break;default:r=t.stateNode}typeof i=="function"?t.refCleanup=i(r):i.current=r}}catch(E){Be(t,e,E)}}function An(t,e){var i=t.ref,r=t.refCleanup;if(i!==null)if(typeof r=="function")try{r()}catch(l){Be(t,e,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof i=="function")try{i(null)}catch(l){Be(t,e,l)}else i.current=null}function ru(t,e){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&e!==null)for(var i=0;i<e.length;i++)iv(t.stateNode,e[i])}function Yg(t){for(var e=t.return;e!==null&&(Bf(e)&&iv(t.stateNode,e.stateNode),!If(e));)e=e.return}function No(t){for(var e=t.return;e!==null&&(Bf(e)&&Ay(t.stateNode,e.stateNode),!If(e));)e=e.return}function If(t){return t.tag===5||t.tag===3||t.tag===27}function Bf(t){return t&&t.tag===7&&t.stateNode!==null}function Ff(t){var e=t.type,i=t.memoizedProps,r=t.stateNode;try{t:switch(e){case"button":case"input":case"select":case"textarea":i.autoFocus&&r.focus();break t;case"img":i.src?r.src=i.src:i.srcSet&&(r.srcset=i.srcSet)}}catch(l){Be(t,t.return,l)}}function Hf(t,e,i){try{var r=t.stateNode;sy(r,t.type,i,e),r[Xt]=e}catch(l){Be(t,t.return,l)}}function kg(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Va(t.type)||t.tag===4}function Gf(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||kg(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Va(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Vf(t,e,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?(i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i).insertBefore(l,e):(e=i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i,e.appendChild(l),i=i._reactRootContainer,i!=null||e.onclick!==null||(e.onclick=Ni)),ru(t,r),Re=!0;else if(l!==4&&(l===27&&(ru(t,r),r=null,Va(t.type)&&(i=t.stateNode,e=null)),t=t.child,t!==null))for(Vf(t,e,i,r),t=t.sibling;t!==null;)Vf(t,e,i,r),t=t.sibling}function su(t,e,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?i.insertBefore(l,e):i.appendChild(l),ru(t,r),Re=!0;else if(l!==4&&(l===27&&(ru(t,r),r=null,Va(t.type)&&(i=t.stateNode)),t=t.child,t!==null))for(su(t,e,i,r),t=t.sibling;t!==null;)su(t,e,i,r),t=t.sibling}function Wg(t){var e=t.stateNode,i=t.memoizedProps;try{for(var r=t.type,l=e.attributes;l.length;)e.removeAttributeNode(l[0]);bn(e,r,i),e[Ct]=t,e[Xt]=i}catch(c){Be(t,t.return,c)}}var ou=!1,Jn=null;function Zg(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(ou=!0)}var Pi=null;function jg(){var t=Pi;return Pi=null,t}var Gn=0;function ds(t,e,i,r,l){return Gn=0,Kg(t.child,e,i,r,l)}function Kg(t,e,i,r,l){for(var c=!1;t!==null;){if(t.tag===5){var p=t.stateNode;if(r!==null){var E=Ah(p);r.push(E),E.view&&(c=!0)}else c||Ah(p).view&&(c=!0);ou=!0,j_(p,Gn===0?e:e+"_"+Gn,i),Gn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||Kg(t.child,e,i,r,l)&&(c=!0));t=t.sibling}return c}function Ii(t,e){for(;t!==null;)t.tag===5?K_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&e||Ii(t.child,e)),t=t.sibling}function lu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(lu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var e=t.memoizedProps;if(e.name==null||e.name==="auto")throw Error(s(544));var i=e.name;e=ta(e.default,e.share),e!=="none"&&(ds(t,i,e,null,!1)||Ii(t.child,!1))}t=t.sibling}}function Xf(t,e){if(t.tag===30){var i=t.stateNode,r=t.memoizedProps,l=$i(r,i),c=ta(r.default,i.paired?r.share:r.enter);c!=="none"?ds(t,l,c,null,!1)?(lu(t),i.paired||e||ys(t,r.onEnter)):Ii(t.child,!1):lu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Xf(t,e),t=t.sibling;else lu(t)}function qf(t){if(Jn!==null&&Jn.size!==0){var e=Jn;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var i=t.memoizedProps,r=i.name;if(r!=null&&r!=="auto"){var l=e.get(r);if(l!==void 0){var c=ta(i.default,i.share);if(c!=="none"&&(ds(t,r,c,null,!1)?(c=t.stateNode,l.paired=c,c.paired=l,ys(t,i.onShare)):Ii(t.child,!1)),e.delete(r),e.size===0)break}}}qf(t)}t=t.sibling}}}function Yf(t){if(t.tag===30){var e=t.memoizedProps,i=$i(e,t.stateNode),r=Jn!==null?Jn.get(i):void 0,l=ta(e.default,r!==void 0?e.share:e.exit);l!=="none"&&(ds(t,i,l,null,!1)?r!==void 0?(l=t.stateNode,r.paired=l,l.paired=r,Jn.delete(i),ys(t,e.onShare)):ys(t,e.onExit):Ii(t.child,!1)),Jn!==null&&qf(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Yf(t),t=t.sibling;else Jn!==null&&qf(t)}function Qg(t){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,i=$i(e,t.stateNode);e=ta(e.default,e.update),t.flags&=-5,e!=="none"&&ds(t,i,e,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Qg(t);t=t.sibling}}function kf(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.stateNode;e.paired!==null&&(e.paired=null,Ii(t.child,!1))}kf(t)}t=t.sibling}}function uu(t){if(t.tag===30)t.stateNode.paired=null,Ii(t.child,!1),kf(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)uu(t),t=t.sibling;else kf(t)}function Jg(t){for(t=t.child;t!==null;)t.tag===30?Ii(t.child,!1):(t.subtreeFlags&33554432)!==0&&Jg(t),t=t.sibling}function Wf(t,e,i,r,l,c,p){for(var E=!1;e!==null;){if(e.tag===5){var N=e.stateNode;if(c!==null&&Gn<c.length){var k=c[Gn],et=Ah(N);(k.view||et.view)&&(E=!0);var pt;if(pt=(t.flags&4)===0)if(et.clip)pt=!0;else{pt=k.rect;var X=et.rect;pt=pt.y!==X.y||pt.x!==X.x||pt.height!==X.height||pt.width!==X.width}pt&&(t.flags|=4),et.abs?et=!k.abs:(k=k.rect,et=et.rect,et=k.height!==et.height||k.width!==et.width),et&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&j_(N,Gn===0?i:i+"_"+Gn,l),E&&(t.flags&4)!==0||(Pi===null&&(Pi=[]),Pi.push(N,Gn===0?r:r+"_"+Gn,e.memoizedProps)),Gn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&p?t.flags|=e.flags&32:Wf(t,e.child,i,r,l,c,p)&&(E=!0));e=e.sibling}return E}function $g(t,e){for(t=t.child;t!==null;){if(t.tag===30){var i=t.memoizedProps,r=t.stateNode,l=$i(i,r),c=ta(i.default,i.update),p;p=t.memoizedState,t.memoizedState=null,r=t;var E=t.child;Gn=0,l=Wf(r,E,l,l,c,p,!1),(t.flags&4)!==0&&l&&ys(t,i.onUpdate)}else(t.subtreeFlags&33554432)!==0&&$g(t);t=t.sibling}}var Sn=!1,ze=!1,Bi=!1,Zf=!1,t_=typeof WeakSet=="function"?WeakSet:Set,xn=null,Fi=!1,Lo=!1,cu=!1,jf=!1;function zx(t,e,i){if(t=t.containerInfo,xh=Us,t=am(t),Oc(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var l=r.getSelection&&r.getSelection();if(l&&l.rangeCount!==0){r=l.anchorNode;var c=l.anchorOffset,p=l.focusNode;l=l.focusOffset;try{r.nodeType,p.nodeType}catch{r=null;break t}var E=0,N=-1,k=-1,et=0,pt=0,X=t,$=null;e:for(;;){for(var Dt;X!==r||c!==0&&X.nodeType!==3||(N=E+c),X!==p||l!==0&&X.nodeType!==3||(k=E+l),X.nodeType===3&&(E+=X.nodeValue.length),(Dt=X.firstChild)!==null;)$=X,X=Dt;for(;;){if(X===t)break e;if($===r&&++et===c&&(N=E),$===p&&++pt===l&&(k=E),(Dt=X.nextSibling)!==null)break;X=$,$=X.parentNode}X=Dt}r=N===-1||k===-1?null:{start:N,end:k}}else r=null}r=r||{start:0,end:0}}else r=null;for(yh={focusedElem:t,selectionRange:r},Us=!1,i=(i&335544064)===i,xn=e,e=i?9270:1024;xn!==null;){if(t=xn,i&&(r=t.deletions,r!==null))for(c=0;c<r.length;c++)i&&Yf(r[c]);if(t.alternate===null&&(t.flags&2)!==0)i&&Zg(t),fu(i);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&i&&Yf(r),fu(i);continue}else if(r!==null&&r.memoizedState!==null){i&&Zg(t),fu(i);continue}}r=t.child,(t.subtreeFlags&e)!==0&&r!==null?(r.return=t,xn=r):(i&&Qg(t),fu(i))}}Jn=null}function fu(t){for(;xn!==null;){var e=xn,i=t,r=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&r!==null){i=void 0,l=r.memoizedProps,r=r.memoizedState;var c=e.stateNode;try{var p=Tr(e.type,l);i=c.getSnapshotBeforeUpdate(p,r),c.__reactInternalSnapshotBeforeUpdate=i}catch(E){Be(e,e.return,E)}}break;case 3:if((l&1024)!==0){if(r=e.stateNode.containerInfo,i=r.nodeType,i===9)Ch(r);else if(i===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":Ch(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:i&&r!==null&&(i=$i(r.memoizedProps,r.stateNode),l=e.memoizedProps,l=ta(l.default,l.update),l!=="none"&&ds(r,i,l,r.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(s(163))}if(r=e.sibling,r!==null){r.return=e.return,xn=r;break}xn=e.return}}function e_(t,e,i){var r=i.flags;switch(i.tag){case 0:case 11:case 15:Hi(t,i),r&4&&Uo(5,i);break;case 1:if(Hi(t,i),r&4)if(t=i.stateNode,e===null)try{t.componentDidMount()}catch(p){Be(i,i.return,p)}else{var l=Tr(i.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(l,e,t.__reactInternalSnapshotBeforeUpdate)}catch(p){Be(i,i.return,p)}}r&64&&Xg(i),r&512&&zi(i,i.return);break;case 3:if(Hi(t,i),r&64&&(t=i.updateQueue,t!==null)){if(e=null,i.child!==null)switch(i.child.tag){case 27:case 5:e=i.child.stateNode;break;case 1:e=i.child.stateNode}try{Nm(t,e)}catch(p){Be(i,i.return,p)}}break;case 27:e===null&&r&4&&Wg(i);case 26:case 5:Hi(t,i),e===null&&r&4&&Ff(i),r&512&&zi(i,i.return);break;case 12:Hi(t,i);break;case 31:Hi(t,i),r&4&&r_(t,i);break;case 13:Hi(t,i),r&4&&s_(t,i),r&64&&(t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(i=Wx.bind(null,i),Cy(t,i))));break;case 22:if(r=i.memoizedState!==null||Sn,!r){var c=e!==null&&e.memoizedState!==null||ze;e=Sn,l=ze,Sn=r,(ze=c)&&!l?(r=2,(i.subtreeFlags&8772)!==0&&(r|=1),yi(t,i,r)):Hi(t,i),Sn=e,ze=l}break;case 30:Hi(t,i),r&512&&zi(i,i.return);break;case 7:r&512&&zi(i,i.return);default:Hi(t,i)}}function Kf(t,e){for(t=t.child;t!==null;)n_(t,e),t=t.sibling}function n_(t,e){switch(t.tag){case 5:case 26:try{var i=t.stateNode;if(e){var r=i.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var l=t.stateNode,c=t.memoizedProps.style,p=c!=null&&c.hasOwnProperty("display")?c.display:null;l.style.display=p==null||typeof p=="boolean"?"":(""+p).trim()}}catch(N){Be(t,t.return,N)}Qf(t,e);break;case 6:try{t.stateNode.nodeValue=e?"":t.memoizedProps,Re=!0}catch(N){Be(t,t.return,N)}break;case 18:try{var E=t.stateNode;e?Z_(E,!0):Z_(t.stateNode,!1)}catch(N){Be(t,t.return,N)}break;case 22:case 23:t.memoizedState===null&&Kf(t,e);break;default:Kf(t,e)}}function Qf(t,e){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var i=t,r=e;switch(i.tag){case 4:n_(i,r);break t;case 22:i.memoizedState===null&&Qf(i,r);break t;default:Qf(i,r)}}t=t.sibling}}function i_(t){var e=t.alternate;e!==null&&(t.alternate=null,i_(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&$t(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Qe=null,Vn=!1;function Si(t,e,i){for(i=i.child;i!==null;)a_(t,e,i),i=i.sibling}function a_(t,e,i){if(Je&&typeof Je.onCommitFiberUnmount=="function")try{Je.onCommitFiberUnmount(Se,i)}catch{}switch(i.tag){case 26:ze||An(i,e),Si(t,e,i),i.memoizedState?i.memoizedState.count--:i.stateNode&&!ze&&(i=i.stateNode,i.parentNode.removeChild(i));break;case 27:ze||An(i,e),No(i);var r=Qe,l=Vn;Va(i.type)&&(Qe=i.stateNode,Vn=!1),Si(t,e,i),lv(i.stateNode,i.type,i.memoizedProps),Qe=r,Vn=l;break;case 5:ze||An(i,e),No(i);case 6:if(i.tag===6&&No(i),r=Qe,l=Vn,Qe=null,Si(t,e,i),Qe=r,Vn=l,Qe!==null)if(Vn)try{(Qe.nodeType===9?Qe.body:Qe.nodeName==="HTML"?Qe.ownerDocument.body:Qe).removeChild(i.stateNode),Re=!0}catch(c){Be(i,e,c)}else try{Qe.removeChild(i.stateNode),Re=!0}catch(c){Be(i,e,c)}break;case 18:Qe!==null&&(Vn?(t=Qe,W_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,i.stateNode),Ns(t)):W_(Qe,i.stateNode));break;case 4:r=Qe,l=Vn,Qe=i.stateNode.containerInfo,Vn=!0,Si(t,e,i),Qe=r,Vn=l;break;case 0:case 11:case 14:case 15:za(2,i,e),ze||za(4,i,e),Si(t,e,i);break;case 1:ze||(An(i,e),r=i.stateNode,typeof r.componentWillUnmount=="function"&&qg(i,e,r)),Si(t,e,i);break;case 21:Si(t,e,i);break;case 22:ze=(r=ze)||i.memoizedState!==null,Si(t,e,i),ze=r;break;case 30:An(i,e),Si(t,e,i);break;case 7:ze||An(i,e),Si(t,e,i);break;default:Si(t,e,i)}}function r_(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Ns(t)}catch(i){Be(e,e.return,i)}}}function s_(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Ns(t)}catch(i){Be(e,e.return,i)}}function Px(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new t_),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new t_),e;default:throw Error(s(435,t.tag))}}function hu(t,e){var i=Px(t);e.forEach(function(r){if(!i.has(r)){i.add(r);var l=Zx.bind(null,t,r);r.then(l,l)}})}function In(t,e,i){var r=e.deletions;if(r!==null)for(var l=0;l<r.length;l++){var c=r[l],p=t,E=e,N=E;t:for(;N!==null;){switch(N.tag){case 27:if(Va(N.type)){Qe=N.stateNode,Vn=!1;break t}break;case 5:Qe=N.stateNode,Vn=!1;break t;case 3:case 4:Qe=N.stateNode.containerInfo,Vn=!0;break t}N=N.return}if(Qe===null)throw Error(s(160));a_(p,E,c),Qe=null,Vn=!1,p=c.alternate,p!==null&&(p.return=null),c.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)o_(e,t,i),e=e.sibling}var xi=null;function o_(t,e,i){var r=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var c=0;c<r.length;c++){var p=r[c];p.ref.impl=p.nextImpl}In(e,t,i),Bn(t),l&4&&(za(3,t,t.return),Uo(3,t),za(5,t,t.return));break;case 1:In(e,t,i),Bn(t),l&512&&(ze||r===null||An(r,r.return)),l&64&&Sn&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(i=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=i===null?e:i.concat(e))));break;case 26:if(c=xi,In(e,t,i),Bn(t),l&512&&(ze||r===null||An(r,r.return)),l&4)if(l=r!==null?r.memoizedState:null,i=t.memoizedState,r===null)if(i===null)if(t.stateNode===null)if(Sn)t.stateNode=q_(t.type,t.memoizedProps,e.containerInfo,t);else{t:{e=t.type,i=t.memoizedProps,l=c.ownerDocument||c;e:switch(e){case"title":r=l.getElementsByTagName("title")[0],(!r||r[De]||r[Ct]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=l.createElement(e),l.head.insertBefore(r,l.querySelector("head > title"))),bn(r,e,i),r[Ct]=t,be(r),e=r;break t;case"link":if(c=pv("link","href",l).get(e+(i.href||""))){for(p=0;p<c.length;p++)if(r=c[p],r.getAttribute("href")===(i.href==null||i.href===""?null:i.href)&&r.getAttribute("rel")===(i.rel==null?null:i.rel)&&r.getAttribute("title")===(i.title==null?null:i.title)&&r.getAttribute("crossorigin")===(i.crossOrigin==null?null:i.crossOrigin)){c.splice(p,1);break e}}r=l.createElement(e),bn(r,e,i),l.head.appendChild(r);break;case"meta":if(c=pv("meta","content",l).get(e+(i.content||""))){for(p=0;p<c.length;p++)if(r=c[p],r.getAttribute("content")===(i.content==null?null:""+i.content)&&r.getAttribute("name")===(i.name==null?null:i.name)&&r.getAttribute("property")===(i.property==null?null:i.property)&&r.getAttribute("http-equiv")===(i.httpEquiv==null?null:i.httpEquiv)&&r.getAttribute("charset")===(i.charSet==null?null:i.charSet)){c.splice(p,1);break e}}r=l.createElement(e),bn(r,e,i),l.head.appendChild(r);break;default:throw Error(s(468,e))}r[Ct]=t,be(r),e=r}t.stateNode=e}else Sn||zh(c,t.type,t.stateNode);else t.stateNode=dv(c,i,t.memoizedProps);else l!==i?(l===null?(e=r.stateNode,e===null||ze||e.parentNode.removeChild(e)):l.count--,i===null?Sn||zh(c,t.type,t.stateNode):dv(c,i,t.memoizedProps)):i===null&&t.stateNode!==null&&Hf(t,t.memoizedProps,r.memoizedProps);break;case 27:In(e,t,i),Bn(t),l&512&&(ze||r===null||An(r,r.return)),r!==null&&l&4&&Hf(t,t.memoizedProps,r.memoizedProps);break;case 5:if(c=Bi,Bi=!1,In(e,t,i),Bi=c,Bn(t),l&512&&(ze||r===null||An(r,r.return)),t.flags&32){e=t.stateNode;try{jr(e,""),Re=!0}catch(et){Be(t,t.return,et)}}l&4&&t.stateNode!=null&&(e=t.memoizedProps,Hf(t,e,r!==null?r.memoizedProps:e)),l&1024&&(Zf=!0);break;case 6:if(In(e,t,i),Bn(t),l&4){if(t.stateNode===null)throw Error(s(162));e=t.memoizedProps,i=t.stateNode;try{i.nodeValue=e,Re=!0}catch(et){Be(t,t.return,et)}}break;case 3:if(Re=!1,Ru=null,c=xi,xi=Vo(e.containerInfo),In(e,t,i),xi=c,Bn(t),l&4&&r!==null&&r.memoizedState.isDehydrated)try{Ns(e.containerInfo)}catch(et){Be(t,t.return,et)}Zf&&(Zf=!1,l_(t)),Re=!1;break;case 4:l=Bi,Bi=Sn,r=Cp(),c=xi,xi=Vo(t.stateNode.containerInfo),In(e,t,i),Bn(t),xi=c,Re&&Lo&&(cu=!0),Re=r,Bi=l;break;case 12:In(e,t,i),Bn(t);break;case 31:In(e,t,i),Bn(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,hu(t,e)));break;case 13:In(e,t,i),Bn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(mu=F()),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,hu(t,e)));break;case 22:c=t.memoizedState!==null,p=r!==null&&r.memoizedState!==null;var E=Sn,N=ze,k=Bi;Sn=E||c,Bi=k||c,ze=N||p,In(e,t,i),ze=N,Bi=k,Sn=E,Bn(t),l&8192&&(e=t.stateNode,e._visibility=c?e._visibility&-2:e._visibility|1,!c||r===null||p||Sn||ze||(e=p||ze,i=Sn,r=ze,Sn=c||Sn,ze=e,Pa(t,2),Sn=i,ze=r),!c&&Bi||Kf(t,c)),l&4&&(e=t.updateQueue,e!==null&&(i=e.retryQueue,i!==null&&(e.retryQueue=null,hu(t,i))));break;case 19:In(e,t,i),Bn(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,hu(t,e)));break;case 30:l&512&&(ze||r===null||An(r,r.return)),l=Cp(),c=Lo,p=(i&335544064)===i,E=t.memoizedProps,Lo=p&&ta(E.default,E.update)!=="none",In(e,t,i),Bn(t),p&&r!==null&&Re&&(t.flags|=4),Lo=c,Re=l;break;case 21:break;case 7:l&512&&(ze||r===null||An(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:In(e,t,i),Bn(t)}}function Bn(t){var e=t.flags;if(e&2){try{for(var i,r=t.return;r!==null;){if(kg(r)){i=r;break}r=r.return}r=null;for(var l=t.return;l!==null;){if(Bf(l)){var c=l.stateNode;r===null?r=[c]:r.push(c)}if(If(l))break;l=l.return}var p=r;if(i==null)throw Error(s(160));switch(i.tag){case 27:var E=i.stateNode,N=Gf(t);su(t,N,E,p);break;case 5:var k=i.stateNode;i.flags&32&&(jr(k,""),i.flags&=-33);var et=Gf(t);su(t,et,k,p);break;case 3:case 4:var pt=i.stateNode.containerInfo,X=Gf(t);Vf(t,X,pt,p);break;default:throw Error(s(161))}}catch($){Be(t,t.return,$)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function l_(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;l_(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,Us=!0,e.reset(),Us=!1),t=t.sibling}}function ps(t,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)u_(e,t),e=e.sibling;else $g(e)}function u_(t,e){var i=t.alternate;if(i===null)Xf(t,!1);else switch(t.tag){case 3:if(jf=Fi=!1,jg(),ps(e,t),!Fi&&!cu){if(t=Pi,t!==null)for(var r=0;r<t.length;r+=3){i=t[r];var l=t[r+1];K_(i,t[r+2]),i=i.ownerDocument.documentElement,i!==null&&i.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=e.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),jf=!0}Pi=null;break;case 5:ps(e,t);break;case 4:r=Fi,Fi=!1,ps(e,t),Fi&&(cu=!0),Fi=r;break;case 22:t.memoizedState===null&&(i.memoizedState!==null?Xf(t,!1):ps(e,t));break;case 30:r=Fi,l=jg(),Fi=!1,ps(e,t),Fi&&(t.flags|=4);var c=t.memoizedProps,p=t.stateNode;e=$i(c,p),p=$i(i.memoizedProps,p);var E=ta(c.default,c.update);E==="none"?e=!1:(c=i.memoizedState,i.memoizedState=null,i=t.child,Gn=0,e=Wf(t,i,e,p,E,c,!0),Gn!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&e?(ys(t,t.memoizedProps.onUpdate),Pi=l):l!==null&&(l.push.apply(l,Pi),Pi=l),Fi=(t.flags&32)!==0?!0:r;break;default:ps(e,t)}}function Hi(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)e_(t,e.alternate,e),e=e.sibling}function Pa(t,e){for(t=t.child;t!==null;){var i=t,r=e;switch(i.tag){case 0:case 11:case 14:case 15:za(4,i,i.return),Pa(i,r);break;case 1:An(i,i.return);var l=i.stateNode;typeof l.componentWillUnmount=="function"&&qg(i,i.return,l),Pa(i,r);break;case 27:(r&2)!==0&&lv(i.stateNode,i.type,i.memoizedProps);case 5:An(i,i.return),i.tag!==5&&i.tag!==27||No(i),Pa(i,r);break;case 6:No(i);break;case 26:An(i,i.return),l=i.stateNode,i.memoizedState!==null||l===null||ze||l.parentNode.removeChild(l),Pa(i,r);break;case 22:i.memoizedState===null&&Pa(i,r);break;case 30:An(i,i.return),Pa(i,r);break;case 7:An(i,i.return);default:Pa(i,r)}t=t.sibling}}function yi(t,e,i){for(i=(e.subtreeFlags&8772)!==0?i:i&-2,e=e.child;e!==null;){var r=e.alternate,l=t,c=e,p=c.flags,E=(i&1)!==0;switch(c.tag){case 0:case 11:case 15:yi(l,c,i),Uo(4,c);break;case 1:if(yi(l,c,i),r=c,l=r.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(et){Be(r,r.return,et)}if(r=c,l=r.updateQueue,l!==null){var N=r.stateNode;try{var k=l.shared.hiddenCallbacks;if(k!==null)for(l.shared.hiddenCallbacks=null,l=0;l<k.length;l++)Um(k[l],N)}catch(et){Be(r,r.return,et)}}E&&p&64&&Xg(c),zi(c,c.return);break;case 27:(i&2)!==0&&Wg(c);case 5:c.tag!==5&&c.tag!==27||Yg(c),yi(l,c,i),E&&r===null&&p&4&&Ff(c),zi(c,c.return);break;case 6:Yg(c);break;case 26:N=c.stateNode,c.memoizedState!==null||N===null||Sn||zh(Vo(N.ownerDocument),c.type,N),yi(l,c,i),E&&r===null&&p&4&&Ff(c),zi(c,c.return);break;case 12:yi(l,c,i);break;case 31:yi(l,c,i),E&&p&4&&r_(l,c);break;case 13:yi(l,c,i),E&&p&4&&s_(l,c);break;case 22:c.memoizedState===null&&yi(l,c,i),zi(c,c.return);break;case 30:yi(l,c,i),zi(c,c.return);break;case 7:zi(c,c.return);default:yi(l,c,i)}e=e.sibling}}function Jf(t,e){var i=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==i&&(t!=null&&t.refCount++,i!=null&&vo(i))}function $f(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&vo(t))}function hi(t,e,i,r){var l=(i&335544064)===i;if(e.subtreeFlags&(l?10262:10256))for(e=e.child;e!==null;)c_(t,e,i,r),e=e.sibling;else l&&Jg(e)}function c_(t,e,i,r){var l=(i&335544064)===i;l&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&uu(e);var c=e.flags;switch(e.tag){case 0:case 11:case 15:hi(t,e,i,r),c&2048&&Uo(9,e);break;case 1:hi(t,e,i,r);break;case 3:hi(t,e,i,r),l&&jf&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,e.alternate!==null&&(c=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==c&&(e.refCount++,c!=null&&vo(c)));break;case 12:if(c&2048){hi(t,e,i,r),c=e.stateNode;try{var p=e.memoizedProps,E=p.id,N=p.onPostCommit;typeof N=="function"&&N(E,e.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(k){Be(e,e.return,k)}}else hi(t,e,i,r);break;case 31:hi(t,e,i,r);break;case 13:hi(t,e,i,r);break;case 23:break;case 22:p=e.stateNode,E=e.alternate,e.memoizedState!==null?(l&&E!==null&&E.memoizedState===null&&uu(E),p._visibility&2?hi(t,e,i,r):Oo(t,e)):(l&&E!==null&&E.memoizedState!==null&&uu(e),p._visibility&2?hi(t,e,i,r):(p._visibility|=2,ms(t,e,i,r,(e.subtreeFlags&10256)!==0||!1))),c&2048&&Jf(E,e);break;case 24:hi(t,e,i,r),c&2048&&$f(e.alternate,e);break;case 30:l&&(c=e.alternate,c!==null&&(Ii(c.child,!0),Ii(e.child,!0))),hi(t,e,i,r);break;default:hi(t,e,i,r)}}function ms(t,e,i,r,l){for(l=l&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var c=t,p=e,E=i,N=r,k=p.flags;switch(p.tag){case 0:case 11:case 15:ms(c,p,E,N,l),Uo(8,p);break;case 23:break;case 22:var et=p.stateNode;p.memoizedState!==null?et._visibility&2?ms(c,p,E,N,l):Oo(c,p):(et._visibility|=2,ms(c,p,E,N,l)),l&&k&2048&&Jf(p.alternate,p);break;case 24:ms(c,p,E,N,l),l&&k&2048&&$f(p.alternate,p);break;default:ms(c,p,E,N,l)}e=e.sibling}}function Oo(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var i=t,r=e,l=r.flags;switch(r.tag){case 22:Oo(i,r),l&2048&&Jf(r.alternate,r);break;case 24:Oo(i,r),l&2048&&$f(r.alternate,r);break;default:Oo(i,r)}e=e.sibling}}var Ar=8192;function br(t,e,i){if(t.subtreeFlags&Ar)for(t=t.child;t!==null;)f_(t,e,i),t=t.sibling}function f_(t,e,i){switch(t.tag){case 26:br(t,e,i),t.flags&Ar&&(t.memoizedState!==null?Vy(i,xi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(e&335544128)===e&&vv(i,t)));break;case 5:br(t,e,i),t.flags&Ar&&(t=t.stateNode,(e&335544128)===e&&vv(i,t));break;case 3:case 4:var r=xi;xi=Vo(t.stateNode.containerInfo),br(t,e,i),xi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Ar,Ar=16777216,br(t,e,i),Ar=r):br(t,e,i));break;case 30:if((t.flags&Ar)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var l=t.stateNode;l.paired=null,Jn===null&&(Jn=new Map),Jn.set(r,l)}br(t,e,i);break;default:br(t,e,i)}}function h_(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function zo(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var i=0;i<e.length;i++){var r=e[i];xn=r,p_(r,t)}h_(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)d_(t),t=t.sibling}function d_(t){switch(t.tag){case 0:case 11:case 15:zo(t),t.flags&2048&&za(9,t,t.return);break;case 3:zo(t);break;case 12:zo(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,du(t)):zo(t);break;default:zo(t)}}function du(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var i=0;i<e.length;i++){var r=e[i];xn=r,p_(r,t)}h_(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:za(8,e,e.return),du(e);break;case 22:i=e.stateNode,i._visibility&2&&(i._visibility&=-3,du(e));break;default:du(e)}t=t.sibling}}function p_(t,e){for(;xn!==null;){var i=xn;switch(i.tag){case 0:case 11:case 15:za(8,i,e);break;case 23:case 22:if(i.memoizedState!==null&&i.memoizedState.cachePool!==null){var r=i.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:vo(i.memoizedState.cache)}if(r=i.child,r!==null)r.return=i,xn=r;else t:for(i=t;xn!==null;){r=xn;var l=r.sibling,c=r.return;if(i_(r),r===i){xn=null;break t}if(l!==null){l.return=c,xn=l;break t}xn=c}}}var Ix={getCacheForType:function(t){var e=Mn(ln),i=e.data.get(t);return i===void 0&&(i=t(),e.data.set(t,i)),i},cacheSignal:function(){return Mn(ln).controller.signal}},Bx=typeof WeakMap=="function"?WeakMap:Map,Ne=0,Ye=null,_e=null,xe=0,Ie=0,$n=null,Ia=!1,gs=!1,th=!1,ua=0,nn=0,Ba=0,Rr=0,pu=0,ti=0,_s=0,Po=null,Xn=null,eh=!1,mu=0,m_=0,gu=1/0,_u=null,Fa=null,$e=0,Mi=null,Cr=null,Gi=0,nh=0,ih=null,g_=null,vs=null,Ss=null,xs=null,Io=0,vu=null;function ei(){return(Ne&2)!==0&&xe!==0?xe&-xe:Mt.T!==null?dh():Et()}function __(){if(ti===0)if((xe&536870912)===0||me){var t=Ki;Ki<<=1,(Ki&3932160)===0&&(Ki=262144),ti=t}else ti=536870912;return t=En.current,t!==null&&(t.flags|=32),ti}function ys(t,e){if(e!=null){var i=t.stateNode,r=i.ref;r===null&&(r=i.ref=Q_($i(t.memoizedProps,i))),Ss===null&&(Ss=[]),Ss.push(e.bind(null,r))}}function qn(t,e,i){(t===Ye&&(Ie===2||Ie===9)||t.cancelPendingCommit!==null)&&(Ms(t,0),Ha(t,xe,ti,!1)),ur(t,i),((Ne&2)===0||t!==Ye)&&(t===Ye&&((Ne&2)===0&&(Rr|=i),nn===4&&Ha(t,xe,ti,!1)),Vi(t))}function v_(t,e,i){if((Ne&6)!==0)throw Error(s(327));var r=!i&&(e&127)===0&&(e&t.expiredLanes)===0||xa(t,e),l=r?Gx(t,e):rh(t,e,!0),c=r;do{if(l===0){gs&&!r&&Ha(t,e,0,!1);break}else{if(i=t.current.alternate,c&&!Fx(i)){l=rh(t,e,!1),c=!1;continue}if(l===2){if(c=e,t.errorRecoveryDisabledLanes&c)var p=0;else p=t.pendingLanes&-536870913,p=p!==0?p:p&536870912?536870912:0;if(p!==0){e=p;t:{var E=t;l=Po;var N=E.current.memoizedState.isDehydrated;if(N&&(Ms(E,p).flags|=256),p=rh(E,p,!1),p!==2&&p!==6){if(th&&!N){E.errorRecoveryDisabledLanes|=c,Rr|=c,l=4;break t}c=Xn,Xn=l,c!==null&&(Xn===null?Xn=c:Xn.push.apply(Xn,c))}l=p}if(c=!1,l!==2)continue}}if(l===1){Ms(t,0),Ha(t,e,0,!0);break}t:{switch(r=t,c=l,c){case 0:case 1:throw Error(s(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:Ha(r,e,ti,!Ia);break t;case 2:Xn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((e&62914560)===e&&(l=mu+300-F(),10<l)){if(Ha(r,e,ti,!Ia),lr(r,0,!0)!==0)break t;Gi=e,r.timeoutHandle=Th(S_.bind(null,r,i,Xn,_u,eh,e,ti,Rr,_s,Ia,c,"Throttled",-0,0),l);break t}S_(r,i,Xn,_u,eh,e,ti,Rr,_s,Ia,c,null,-0,0)}}break}while(!0);Vi(t)}function S_(t,e,i,r,l,c,p,E,N,k,et,pt,X,$){t.timeoutHandle=-1;var Dt=e.subtreeFlags,qt=(c&335544064)===c;if(pt=null,(qt||Dt&8192||(Dt&16785408)===16785408)&&(pt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ni},Jn=null,f_(e,c,pt),qt&&(Dt=pt,qt=t.containerInfo,qt=(qt.nodeType===9?qt:qt.ownerDocument).__reactViewTransition,qt!=null&&(Dt.count++,Dt.waitingForViewTransition=!0,Dt=Yo.bind(Dt),qt.finished.then(Dt,Dt))),Dt=(c&62914560)===c?mu-F():(c&4194048)===c?m_-F():0,Dt=Xy(pt,Dt),Dt!==null)){Gi=c,t.cancelPendingCommit=Dt(R_.bind(null,t,e,c,i,r,l,p,E,N,k,et,pt,null,X,$)),Ha(t,c,p,!k);return}R_(t,e,c,i,r,l,p,E,N,k,et,pt)}function Fx(t){for(var e=t;;){var i=e.tag;if((i===0||i===11||i===15)&&e.flags&16384&&(i=e.updateQueue,i!==null&&(i=i.stores,i!==null)))for(var r=0;r<i.length;r++){var l=i[r],c=l.getSnapshot;l=l.value;try{if(!Kn(c(),l))return!1}catch{return!1}}if(i=e.child,e.subtreeFlags&16384&&i!==null)i.return=e,e=i;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Ha(t,e,i,r){e=ml(t,e),e&=~pu,e&=~Rr,t.suspendedLanes|=e,t.pingedLanes&=~e,r&&(t.warmLanes|=e),r=t.expirationTimes;for(var l=e;0<l;){var c=31-wn(l),p=1<<c;r[c]=-1,l&=~p}i!==0&&A(t,i,e)}function Su(){return(Ne&6)===0?(Bo(0),!1):!0}function ah(){if(_e!==null){if(Ie===0)var t=_e.return;else t=_e,ia=mr=null,hf(t),ls=null,yo=0,t=_e;for(;t!==null;)Vg(t.alternate,t),t=t.return;_e=null}}function Ms(t,e){var i=t.timeoutHandle;return i!==-1&&(t.timeoutHandle=-1,uy(i)),i=t.cancelPendingCommit,i!==null&&(t.cancelPendingCommit=null,i()),Gi=0,ah(),Ye=t,_e=i=ea(t.current,null),xe=e,Ie=0,$n=null,Ia=!1,gs=xa(t,e),th=!1,_s=ti=pu=Rr=Ba=nn=0,Xn=Po=null,eh=!1,ua=ml(t,e),Rl(),i}function x_(t,e){ce=null,Mt.H=Jl,e===os||e===Bl?(e=Rm(),Ie=3):e===Jc?(e=Rm(),Ie=4):Ie=e===Rf?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,$n=e,_e===null&&(nn=1,$l(t,li(e,t.current)))}function y_(){var t=En.current;return t===null?!0:(xe&4194048)===xe?Un===null:(xe&62914560)===xe||(xe&536870912)!==0?t===Un:!1}function M_(){var t=Mt.H;return Mt.H=Jl,t===null?Jl:t}function E_(){var t=Mt.A;return Mt.A=Ix,t}function xu(){nn=4,Ia||(xe&4194048)!==xe&&En.current!==null||(gs=!0),(Ba&134217727)===0&&(Rr&134217727)===0||Ye===null||Ha(Ye,xe,ti,!1)}function rh(t,e,i){var r=Ne;Ne|=2;var l=M_(),c=E_();(Ye!==t||xe!==e)&&(_u=null,Ms(t,e)),e=!1;var p=nn;t:do try{if(Ie!==0&&_e!==null){var E=_e,N=$n;switch(Ie){case 8:ah(),p=6;break t;case 3:case 2:case 9:case 6:En.current===null&&(e=!0);var k=Ie;if(Ie=0,$n=null,Es(t,E,N,k),i&&gs){p=0;break t}break;default:k=Ie,Ie=0,$n=null,Es(t,E,N,k)}}Hx(),p=nn;break}catch(et){x_(t,et)}while(!0);return e&&t.shellSuspendCounter++,ia=mr=null,Ne=r,Mt.H=l,Mt.A=c,_e===null&&(Ye=null,xe=0,Rl()),p}function Hx(){for(;_e!==null;)T_(_e)}function Gx(t,e){var i=Ne;Ne|=2;var r=M_(),l=E_();Ye!==t||xe!==e?(_u=null,gu=F()+500,Ms(t,e)):gs=xa(t,e);t:do try{if(Ie!==0&&_e!==null){e=_e;var c=$n;e:switch(Ie){case 1:Ie=0,$n=null,Es(t,e,c,1);break;case 2:case 9:if(Am(c)){Ie=0,$n=null,A_(e);break}e=function(){Ie!==2&&Ie!==9||Ye!==t||(Ie=7),Vi(t)},c.then(e,e);break t;case 3:Ie=7;break t;case 4:Ie=5;break t;case 7:Am(c)?(Ie=0,$n=null,A_(e)):(Ie=0,$n=null,Es(t,e,c,7));break;case 5:var p=null;switch(_e.tag){case 26:p=_e.memoizedState;case 5:case 27:var E=_e;if(p?gv(p):E.stateNode.complete){Ie=0,$n=null;var N=E.sibling;if(N!==null)_e=N;else{var k=E.return;k!==null?(_e=k,yu(k)):_e=null}break e}}Ie=0,$n=null,Es(t,e,c,5);break;case 6:Ie=0,$n=null,Es(t,e,c,6);break;case 8:ah(),nn=6;break t;default:throw Error(s(462))}}Vx();break}catch(et){x_(t,et)}while(!0);return ia=mr=null,Mt.H=r,Mt.A=l,Ne=i,_e!==null?0:(Ye=null,xe=0,Rl(),nn)}function Vx(){for(;_e!==null&&!Ot();)T_(_e)}function T_(t){var e=Hg(t.alternate,t,ua);t.memoizedProps=t.pendingProps,e===null?yu(t):_e=e}function A_(t){var e=t,i=e.alternate;switch(e.tag){case 15:case 0:e=Lg(i,e,e.pendingProps,e.type,void 0,xe);break;case 11:e=Lg(i,e,e.pendingProps,e.type.render,e.ref,xe);break;case 5:hf(e);var r=e;r===vn&&(me?(Ll(r),r.tag===5&&r.stateNode!=null&&(Ze=r.stateNode)):(Ll(r),me=!0));default:Vg(i,e),e=_e=pm(e,ua),e=Hg(i,e,ua)}t.memoizedProps=t.pendingProps,e===null?yu(t):_e=e}function Es(t,e,i,r){ia=mr=null,hf(e),ls=null,yo=0;var l=e.return;try{if(wx(t,l,e,i,xe)){nn=1,$l(t,li(i,t.current)),_e=null;return}}catch(c){if(l!==null)throw _e=l,c;nn=1,$l(t,li(i,t.current)),_e=null;return}e.flags&32768?(me||r===1?t=!0:gs||(xe&536870912)!==0?t=!1:(Ia=t=!0,(r===2||r===9||r===3||r===6)&&(r=En.current,r!==null&&r.tag===13&&(r.flags|=16384))),b_(e,t)):yu(e)}function yu(t){var e=t;do{if((e.flags&32768)!==0){b_(e,Ia);return}t=e.return;var i=Lx(e.alternate,e,ua);if(i!==null){_e=i;return}if(e=e.sibling,e!==null){_e=e;return}_e=e=t}while(e!==null);nn===0&&(nn=5)}function b_(t,e){do{var i=Ox(t.alternate,t);if(i!==null){i.flags&=32767,_e=i;return}if(i=t.return,i!==null&&(i.flags|=32768,i.subtreeFlags=0,i.deletions=null),!e&&(t=t.sibling,t!==null)){_e=t;return}_e=t=i}while(t!==null);nn=6,_e=null}function R_(t,e,i,r,l,c,p,E,N,k,et,pt){t.cancelPendingCommit=null;do Mu();while($e!==0);if((Ne&6)!==0)throw Error(s(327));if(e!==null){if(e===t.current)throw Error(s(177));t===Ye&&(_e=Ye=null,xe=0),Cr=e,Mi=t,Gi=i,ih=l,g_=r,Xx(t,e,i,p,E,N,pt)}}function Xx(t,e,i,r,l,c,p){var E=e.lanes|e.childLanes;if(nh=E,E|=Fc,gc(t,i,E,r,l,c),Ss=null,(i&335544064)===i?(xs=_x(t),r=10262):(xs=null,r=10256),(e.subtreeFlags&r)!==0||(e.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,jx(xt,function(){return uh(),null})):(t.callbackNode=null,t.callbackPriority=0),ou=!1,r=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||r){r=Mt.T,Mt.T=null,l=Yt.p,Yt.p=2,c=Ne,Ne|=4;try{zx(t,e,i)}finally{Ne=c,Yt.p=l,Mt.T=r}}$e=1,ou?vs=my(p,t.containerInfo,xs,sh,oh,Yx,lh,uh,qx):(sh(),oh(),lh())}function qx(t){if($e!==0){var e=Mi.onRecoverableError;e(t,{componentStack:null})}}function Yx(){$e===3&&($e=0,u_(Cr,Mi),$e=4)}function sh(){if($e===1){$e=0;var t=Mi,e=Cr,i=Gi,r=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||r){r=Mt.T,Mt.T=null;var l=Yt.p;Yt.p=2;var c=Ne;Ne|=4;try{Lo=cu=!1,o_(e,t,i),i=yh;var p=am(t.containerInfo),E=i.focusedElem,N=i.selectionRange;if(p!==E&&E&&E.ownerDocument&&im(E.ownerDocument.documentElement,E)){if(N!==null&&Oc(E)){var k=N.start,et=N.end;if(et===void 0&&(et=k),"selectionStart"in E)E.selectionStart=k,E.selectionEnd=Math.min(et,E.value.length);else{var pt=E.ownerDocument||document,X=pt&&pt.defaultView||window;if(X.getSelection){var $=X.getSelection(),Dt=E.textContent.length,qt=Math.min(N.start,Dt),fe=N.end===void 0?qt:Math.min(N.end,Dt);!$.extend&&qt>fe&&(p=fe,fe=qt,qt=p);var q=nm(E,qt),B=nm(E,fe);if(q&&B&&($.rangeCount!==1||$.anchorNode!==q.node||$.anchorOffset!==q.offset||$.focusNode!==B.node||$.focusOffset!==B.offset)){var Q=pt.createRange();Q.setStart(q.node,q.offset),$.removeAllRanges(),qt>fe?($.addRange(Q),$.extend(B.node,B.offset)):(Q.setEnd(B.node,B.offset),$.addRange(Q))}}}}for(pt=[],$=E;$=$.parentNode;)$.nodeType===1&&pt.push({element:$,left:$.scrollLeft,top:$.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<pt.length;E++){var ht=pt[E];ht.element.scrollLeft=ht.left,ht.element.scrollTop=ht.top}}Us=!!xh,yh=xh=null}finally{Ne=c,Yt.p=l,Mt.T=r}}t.current=e,$e=2}}function oh(){if($e===2){$e=0;var t=Mi,e=Cr,i=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||i){i=Mt.T,Mt.T=null;var r=Yt.p;Yt.p=2;var l=Ne;Ne|=4;try{e_(t,e.alternate,e)}finally{Ne=l,Yt.p=r,Mt.T=i}}$e=3}}function lh(){if($e===4||$e===3){$e=0;var t=vs;vs=null,ue();var e=Mi,i=Cr,r=Gi,l=g_,c=(r&335544064)===r?10262:10256;if((i.subtreeFlags&c)!==0||(i.flags&c)!==0?$e=5:($e=0,Cr=Mi=null,C_(e,e.pendingLanes)),c=e.pendingLanes,c===0&&(Fa=null),K(r),i=i.stateNode,Je&&typeof Je.onCommitFiberRoot=="function")try{Je.onCommitFiberRoot(Se,i,void 0,(i.current.flags&128)===128)}catch{}if(l!==null){i=Mt.T,c=Yt.p,Yt.p=2,Mt.T=null;try{for(var p=e.onRecoverableError,E=0;E<l.length;E++){var N=l[E];p(N.value,{componentStack:N.stack})}}finally{Mt.T=i,Yt.p=c}}if(l=Ss,p=xs,xs=null,l!==null&&(Ss=null,p===null&&(p=[]),t!==null))for(N=0;N<l.length;N++)i=(0,l[N])(p),i!==void 0&&t.finished.finally(i);(Gi&3)!==0&&Mu(),Vi(e),c=e.pendingLanes,(r&261930)!==0&&(c&42)!==0?e===vu?Io++:(Io=0,vu=e):(Io=0,vu=null),Bo(0)}}function C_(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,vo(e)))}function Mu(){return vs!==null&&(vs.skipTransition(),vs=null),sh(),oh(),lh(),uh()}function uh(){if($e!==5)return!1;var t=Mi,e=nh;nh=0;var i=K(Gi),r=Mt.T,l=Yt.p;try{Yt.p=32>i?32:i,Mt.T=null,i=ih,ih=null;var c=Mi,p=Gi;if($e=0,Cr=Mi=null,Gi=0,(Ne&6)!==0)throw Error(s(331));var E=Ne;if(Ne|=4,d_(c.current),c_(c,c.current,p,i),Ne=E,Bo(0,!1),Je&&typeof Je.onPostCommitFiberRoot=="function")try{Je.onPostCommitFiberRoot(Se,c)}catch{}return!0}finally{Yt.p=l,Mt.T=r,C_(t,e)}}function w_(t,e,i){e=li(i,e),e=bf(t.stateNode,e,2),t=Ua(t,e,2),t!==null&&(ur(t,2),Vi(t))}function Be(t,e,i){if(t.tag===3)w_(t,t,i);else for(;e!==null;){if(e.tag===3){w_(e,t,i);break}else if(e.tag===1){var r=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Fa===null||!Fa.has(r))){t=li(i,t),i=Ag(2),r=Ua(e,i,2),r!==null&&(bg(i,r,e,t),ur(r,2),Vi(r));break}}e=e.return}}function ch(t,e,i){var r=t.pingCache;if(r===null){r=t.pingCache=new Bx;var l=new Set;r.set(e,l)}else l=r.get(e),l===void 0&&(l=new Set,r.set(e,l));l.has(i)||(th=!0,l.add(i),t=kx.bind(null,t,e,i),e.then(t,t))}function kx(t,e,i){var r=t.pingCache;r!==null&&r.delete(e),t.pingedLanes|=t.suspendedLanes&i,t.warmLanes&=~i,Ye===t&&(xe&i)===i&&((nn===4||nn===3&&(xe&62914560)===xe&&300>F()-mu)&&(Ne&2)===0?Ms(t,0):pu|=i,_s===xe&&(_s=0)),Vi(t)}function D_(t,e){e===0&&(e=gl()),t=hr(t,e),t!==null&&(ur(t,e),Vi(t))}function Wx(t){var e=t.memoizedState,i=0;e!==null&&(i=e.retryLane),D_(t,i)}function Zx(t,e){var i=0;switch(t.tag){case 31:case 13:var r=t.stateNode,l=t.memoizedState;l!==null&&(i=l.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(e),D_(t,i)}function jx(t,e){return ee(t,e)}var Ts=null,As=null,fh=!1,Eu=!1,hh=!1,Ga=0;function Vi(t){t!==As&&t.next===null&&(As===null?Ts=As=t:As=As.next=t),Eu=!0,fh||(fh=!0,Qx())}function Bo(t,e){if(!hh&&Eu){hh=!0;do for(var i=!1,r=Ts;r!==null;){if(t!==0){var l=r.pendingLanes;if(l===0)var c=0;else{var p=r.suspendedLanes,E=r.pingedLanes;c=(1<<31-wn(42|t)+1)-1,c&=l&~(p&~E),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(i=!0,O_(r,c))}else c=xe,c=lr(r,r===Ye?c:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(c&3)===0||xa(r,c)||(i=!0,O_(r,c));r=r.next}while(i);hh=!1}}function Kx(){U_()}function U_(){Eu=fh=!1;var t=0;Ga!==0&&ly()&&(t=Ga);for(var e=F(),i=null,r=Ts;r!==null;){var l=r.next,c=N_(r,e);c===0?(r.next=null,i===null?Ts=l:i.next=l,l===null&&(As=i)):(i=r,(t!==0||(c&3)!==0)&&(Eu=!0)),r=l}$e!==0&&$e!==5||Bo(t),Ga!==0&&(Ga=0)}function N_(t,e){for(var i=t.suspendedLanes,r=t.pingedLanes,l=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var p=31-wn(c),E=1<<p,N=l[p];N===-1?((E&i)===0||(E&r)!==0)&&(l[p]=mc(E,e)):N<=e&&(t.expiredLanes|=E),c&=~E}if(e=Ye,i=xe,i=lr(t,t===e?i:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,i===0||t===e&&(Ie===2||Ie===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&Zt(r),t.callbackNode=null,t.callbackPriority=0;if((i&3)===0||xa(t,i)){if(e=i&-i,e===t.callbackPriority)return e;switch(r!==null&&Zt(r),K(i)){case 2:case 8:i=Gt;break;case 32:i=xt;break;case 268435456:i=kt;break;default:i=xt}return r=L_.bind(null,t),i=ee(i,r),t.callbackPriority=e,t.callbackNode=i,e}return r!==null&&r!==null&&Zt(r),t.callbackPriority=2,t.callbackNode=null,2}function L_(t,e){if($e!==0&&$e!==5)return t.callbackNode=null,t.callbackPriority=0,null;var i=t.callbackNode;if(Mu()&&t.callbackNode!==i)return null;var r=xe;return r=lr(t,t===Ye?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(v_(t,r,e),N_(t,F()),t.callbackNode!=null&&t.callbackNode===i?L_.bind(null,t):null)}function O_(t,e){if(Mu())return null;v_(t,e,!0)}function Qx(){cy(function(){(Ne&6)!==0?ee(wt,Kx):U_()})}function dh(){if(Ga===0){var t=vr;t===0&&(t=sr,sr<<=1,(sr&261888)===0&&(sr=256)),Ga=t}return Ga}function z_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Sl(t)}function Jx(t,e,i,r,l){if(e==="submit"&&i&&i.stateNode===l){var c=z_((l[Xt]||null).action),p=r.submitter;p&&(e=(e=p[Xt]||null)?z_(e.formAction):p.getAttribute("formAction"),e!==null&&(c=e,p=null));var E=new El("action","action",null,r,l);t.push({event:E,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Ga!==0){var N=new FormData(l,p);yf(i,{pending:!0,data:N,method:l.method,action:c},null,N)}}else typeof c=="function"&&(E.preventDefault(),N=new FormData(l,p),yf(i,{pending:!0,data:N,method:l.method,action:c},c,N))},currentTarget:l}]})}}for(var ph=0;ph<Bc.length;ph++){var mh=Bc[ph],$x=mh.toLowerCase(),ty=mh[0].toUpperCase()+mh.slice(1);vi($x,"on"+ty)}vi(om,"onAnimationEnd"),vi(lm,"onAnimationIteration"),vi(um,"onAnimationStart"),vi("dblclick","onDoubleClick"),vi("focusin","onFocus"),vi("focusout","onBlur"),vi(ux,"onTransitionRun"),vi(cx,"onTransitionStart"),vi(fx,"onTransitionCancel"),vi(cm,"onTransitionEnd"),tn("onMouseEnter",["mouseout","mouseover"]),tn("onMouseLeave",["mouseout","mouseover"]),tn("onPointerEnter",["pointerout","pointerover"]),tn("onPointerLeave",["pointerout","pointerover"]),on("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),on("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),on("onBeforeInput",["compositionend","keypress","textInput","paste"]),on("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),on("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),on("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Fo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ey=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Fo));function P_(t,e){e=(e&4)!==0;for(var i=0;i<t.length;i++){var r=t[i],l=r.event;r=r.listeners;t:{var c=void 0;if(e)for(var p=r.length-1;0<=p;p--){var E=r[p],N=E.instance,k=E.currentTarget;if(E=E.listener,N!==c&&l.isPropagationStopped())break t;c=E,l.currentTarget=k;try{c(l)}catch(et){bl(et)}l.currentTarget=null,c=N}else for(p=0;p<r.length;p++){if(E=r[p],N=E.instance,k=E.currentTarget,E=E.listener,N!==c&&l.isPropagationStopped())break t;c=E,l.currentTarget=k;try{c(l)}catch(et){bl(et)}l.currentTarget=null,c=N}}}}function ve(t,e){var i=e[Jt];i===void 0&&(i=e[Jt]=new Set);var r=t+"__bubble";i.has(r)||(I_(e,t,2,!1),i.add(r))}function gh(t,e,i){var r=0;e&&(r|=4),I_(i,t,r,e)}var Tu="_reactListening"+Math.random().toString(36).slice(2);function _h(t){if(!t[Tu]){t[Tu]=!0,We.forEach(function(i){i!=="selectionchange"&&(ey.has(i)||gh(i,!1,t),gh(i,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Tu]||(e[Tu]=!0,gh("selectionchange",!1,e))}}function I_(t,e,i,r){switch(bv(e)){case 2:var l=Wy;break;case 8:l=Zy;break;default:l=Ih}i=l.bind(null,e,i,t),l=void 0,!Tc||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(l=!0),r?l!==void 0?t.addEventListener(e,i,{capture:!0,passive:l}):t.addEventListener(e,i,!0):l!==void 0?t.addEventListener(e,i,{passive:l}):t.addEventListener(e,i,!1)}function vh(t,e,i,r,l){var c=r;if((e&1)===0&&(e&2)===0&&r!==null)t:for(;;){if(r===null)return;var p=r.tag;if(p===3||p===4){var E=r.stateNode.containerInfo;if(E===l)break;if(p===4)for(p=r.return;p!==null;){var N=p.tag;if((N===3||N===4)&&p.stateNode.containerInfo===l)return;p=p.return}for(;E!==null;){if(p=Ue(E),p===null)return;if(N=p.tag,N===5||N===6||N===26||N===27){r=c=p;continue t}E=E.parentNode}}r=r.return}Ip(function(){var k=c,et=Mc(i),pt=[];t:{var X=fm.get(t);if(X!==void 0){var $=El,Dt=t;switch(t){case"keypress":if(yl(i)===0)break t;case"keydown":case"keyup":$=FS;break;case"focusin":Dt="focus",$=Cc;break;case"focusout":Dt="blur",$=Cc;break;case"beforeblur":case"afterblur":$=Cc;break;case"click":if(i.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":$=Hp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":$=RS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":$=qS;break;case om:case lm:case um:$=DS;break;case cm:$=kS;break;case"scroll":case"scrollend":$=AS;break;case"wheel":$=ZS;break;case"copy":case"cut":case"paste":$=NS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":$=Vp;break;case"submit":$=VS;break;case"toggle":case"beforetoggle":$=KS}var qt=(e&4)!==0,fe=!qt&&(t==="scroll"||t==="scrollend"),q=qt?X!==null?X+"Capture":null:X;qt=[];for(var B=k,Q;B!==null;){var ht=B;if(Q=ht.stateNode,ht=ht.tag,ht!==5&&ht!==26&&ht!==27||Q===null||q===null||(ht=so(B,q),ht!=null&&qt.push(Ho(B,ht,Q))),fe)break;B=B.return}0<qt.length&&(X=new $(X,Dt,null,i,et),pt.push({event:X,listeners:qt}))}}if((e&7)===0){t:{if($=t==="mouseover"||t==="pointerover",X=t==="mouseout"||t==="pointerout",$&&i!==yc&&(Dt=i.relatedTarget||i.fromElement)&&(Ue(Dt)||Dt[te]))break t;(X||$)&&(Dt=et.window===et?et:($=et.ownerDocument)?$.defaultView||$.parentWindow:window,X?($=i.relatedTarget||i.toElement,X=k,$=$?Ue($):null,$!==null&&(fe=f($),qt=$.tag,$!==fe||qt!==5&&qt!==27&&qt!==6)&&($=null)):(X=null,$=k),X!==$&&(qt=Hp,ht="onMouseLeave",q="onMouseEnter",B="mouse",(t==="pointerout"||t==="pointerover")&&(qt=Vp,ht="onPointerLeave",q="onPointerEnter",B="pointer"),fe=X==null?Dt:pn(X),Q=$==null?Dt:pn($),Dt=new qt(ht,B+"leave",X,i,et),Dt.target=fe,Dt.relatedTarget=Q,ht=null,Ue(et)===k&&(qt=new qt(q,B+"enter",$,i,et),qt.target=Q,qt.relatedTarget=fe,ht=qt),fe=ht,qt=X&&$?H(X,$,ny):null,X!==null&&B_(pt,Dt,X,qt,!1),$!==null&&fe!==null&&B_(pt,fe,$,qt,!0)))}t:{if(X=k?pn(k):window,$=X.nodeName&&X.nodeName.toLowerCase(),$==="select"||$==="input"&&X.type==="file")var Ft=Kp;else if(Zp(X))if(Qp)Ft=sx;else{Ft=ax;var ye=ix}else $=X.nodeName,!$||$.toLowerCase()!=="input"||X.type!=="checkbox"&&X.type!=="radio"?k&&xc(k.elementType)&&(Ft=Kp):Ft=rx;if(Ft&&(Ft=Ft(t,k))){jp(pt,Ft,i,et);break t}ye&&ye(t,X,k)}switch(ye=k?pn(k):window,t){case"focusin":(Zp(ye)||ye.contentEditable==="true")&&($r=ye,zc=k,mo=null);break;case"focusout":mo=zc=$r=null;break;case"mousedown":Pc=!0;break;case"contextmenu":case"mouseup":case"dragend":Pc=!1,rm(pt,i,et);break;case"selectionchange":if(lx)break;case"keydown":case"keyup":rm(pt,i,et)}var Qt;if(Dc)t:{switch(t){case"compositionstart":var ie="onCompositionStart";break t;case"compositionend":ie="onCompositionEnd";break t;case"compositionupdate":ie="onCompositionUpdate";break t}ie=void 0}else Jr?kp(t,i)&&(ie="onCompositionEnd"):t==="keydown"&&i.keyCode===229&&(ie="onCompositionStart");ie&&(Xp&&i.locale!=="ko"&&(Jr||ie!=="onCompositionStart"?ie==="onCompositionEnd"&&Jr&&(Qt=Bp()):(Ma=et,Ac="value"in Ma?Ma.value:Ma.textContent,Jr=!0)),ye=Au(k,ie),0<ye.length&&(ie=new Gp(ie,t,null,i,et),pt.push({event:ie,listeners:ye}),Qt?ie.data=Qt:(Qt=Wp(i),Qt!==null&&(ie.data=Qt)))),(Qt=JS?$S(t,i):tx(t,i))&&(ie=Au(k,"onBeforeInput"),0<ie.length&&(ye=new Gp("onBeforeInput","beforeinput",null,i,et),pt.push({event:ye,listeners:ie}),ye.data=Qt)),Jx(pt,t,k,i,et)}P_(pt,e)})}function Ho(t,e,i){return{instance:t,listener:e,currentTarget:i}}function Au(t,e){for(var i=e+"Capture",r=[];t!==null;){var l=t,c=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||c===null||(l=so(t,i),l!=null&&r.unshift(Ho(t,l,c)),l=so(t,e),l!=null&&r.push(Ho(t,l,c))),t.tag===3)return r;t=t.return}return[]}function ny(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function B_(t,e,i,r,l){for(var c=e._reactName,p=[];i!==null&&i!==r;){var E=i,N=E.alternate,k=E.stateNode;if(E=E.tag,N!==null&&N===r)break;E!==5&&E!==26&&E!==27||k===null||(N=k,l?(k=so(i,c),k!=null&&p.unshift(Ho(i,k,N))):l||(k=so(i,c),k!=null&&p.push(Ho(i,k,N)))),i=i.return}p.length!==0&&t.push({event:e,listeners:p})}var iy=/\r\n?/g,ay=/\u0000|\uFFFD/g;function F_(t){return(typeof t=="string"?t:""+t).replace(iy,`
`).replace(ay,"")}function H_(t,e){return e=F_(e),F_(t)===e}function Fe(t,e,i,r,l,c){switch(i){case"children":if(typeof r=="string")e==="body"||e==="textarea"&&r===""||jr(t,r);else if(typeof r=="number"||typeof r=="bigint")e!=="body"&&jr(t,""+r);else return;break;case"className":vl(t,"class",r);break;case"tabIndex":vl(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":vl(t,i,r);break;case"style":zp(t,r,c);return;case"data":if(e!=="object"){vl(t,"data",r);break}case"src":case"href":if(r===""&&(e!=="a"||i!=="href")){t.removeAttribute(i);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=Sl(r),t.setAttribute(i,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(i,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(i==="formAction"?(e!=="input"&&Fe(t,e,"name",l.name,l,null),Fe(t,e,"formEncType",l.formEncType,l,null),Fe(t,e,"formMethod",l.formMethod,l,null),Fe(t,e,"formTarget",l.formTarget,l,null)):(Fe(t,e,"encType",l.encType,l,null),Fe(t,e,"method",l.method,l,null),Fe(t,e,"target",l.target,l,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=Sl(r),t.setAttribute(i,r);break;case"onClick":r!=null&&(t.onclick=Ni);return;case"onScroll":r!=null&&ve("scroll",t);return;case"onScrollEnd":r!=null&&ve("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));c?.__html!==i&&(t.innerHTML=i)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}i=Sl(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,""):t.removeAttribute(i);break;case"capture":case"download":r===!0?t.setAttribute(i,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(i,r):t.removeAttribute(i);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(i):t.setAttribute(i,r);break;case"popover":ve("beforetoggle",t),ve("toggle",t),_l(t,"popover",r);break;case"xlinkActuate":Qi(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":Qi(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":Qi(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":Qi(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":Qi(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":Qi(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":Qi(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":Qi(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":Qi(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":_l(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")i=ES.get(i)||i,_l(t,i,r);else return}Re=!0}function Sh(t,e,i,r,l,c){switch(i){case"style":zp(t,r,c);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));c?.__html!==i&&(t.innerHTML=i)}}break;case"children":if(typeof r=="string")jr(t,r);else if(typeof r=="number"||typeof r=="bigint")jr(t,""+r);else return;break;case"onScroll":r!=null&&ve("scroll",t);return;case"onScrollEnd":r!=null&&ve("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Ni);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!On.hasOwnProperty(i))t:{if(i[0]==="o"&&i[1]==="n"&&(l=i.endsWith("Capture"),c=i.slice(2,l?i.length-7:void 0),e=t[Xt]||null,e=e!=null?e[i]:null,typeof e=="function"&&t.removeEventListener(c,e,l),typeof r=="function")){typeof e!="function"&&e!==null&&(i in t?t[i]=null:t.hasAttribute(i)&&t.removeAttribute(i)),t.addEventListener(c,r,l);break t}Re=!0,i in t?t[i]=r:r===!0?t.setAttribute(i,""):_l(t,i,r)}return}Re=!0}function bn(t,e,i){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ve("error",t),ve("load",t);var r=!1,l=!1,c;for(c in i)if(i.hasOwnProperty(c)){var p=i[c];if(p!=null)switch(c){case"src":r=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:Fe(t,e,c,p,i,null)}}l&&Fe(t,e,"srcSet",i.srcSet,i,null),r&&Fe(t,e,"src",i.src,i,null);return;case"input":ve("invalid",t);var E=c=p=l=null,N=null,k=null;for(r in i)if(i.hasOwnProperty(r)){var et=i[r];if(et!=null)switch(r){case"name":l=et;break;case"type":p=et;break;case"checked":N=et;break;case"defaultChecked":k=et;break;case"value":c=et;break;case"defaultValue":E=et;break;case"children":case"dangerouslySetInnerHTML":if(et!=null)throw Error(s(137,e));break;default:Fe(t,e,r,et,i,null)}}Up(t,c,E,N,k,p,l,!1);return;case"select":ve("invalid",t),r=p=c=null;for(l in i)if(i.hasOwnProperty(l)&&(E=i[l],E!=null))switch(l){case"value":c=E;break;case"defaultValue":p=E;break;case"multiple":r=E;default:Fe(t,e,l,E,i,null)}e=c,i=p,t.multiple=!!r,e!=null?Zr(t,!!r,e,!1):i!=null&&Zr(t,!!r,i,!0);return;case"textarea":ve("invalid",t),c=l=r=null;for(p in i)if(i.hasOwnProperty(p)&&(E=i[p],E!=null))switch(p){case"value":r=E;break;case"defaultValue":l=E;break;case"children":c=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(s(91));break;default:Fe(t,e,p,E,i,null)}Lp(t,r,l,c);return;case"option":for(N in i)i.hasOwnProperty(N)&&(r=i[N],r!=null)&&(N==="selected"?t.selected=r&&typeof r!="function"&&typeof r!="symbol":Fe(t,e,N,r,i,null));return;case"dialog":ve("beforetoggle",t),ve("toggle",t),ve("cancel",t),ve("close",t);break;case"iframe":case"object":ve("load",t);break;case"video":case"audio":for(r=0;r<Fo.length;r++)ve(Fo[r],t);break;case"image":ve("error",t),ve("load",t);break;case"details":ve("toggle",t);break;case"embed":case"source":case"link":ve("error",t),ve("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(k in i)if(i.hasOwnProperty(k)&&(r=i[k],r!=null))switch(k){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:Fe(t,e,k,r,i,null)}return;default:if(xc(e)){for(et in i)i.hasOwnProperty(et)&&(r=i[et],r!==void 0&&Sh(t,e,et,r,i,void 0));return}}for(E in i)i.hasOwnProperty(E)&&(r=i[E],r!=null&&Fe(t,e,E,r,i,null))}var ry={};function sy(t,e,i,r){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,c=null,p=null,E=null,N=null,k=null,et=null;for($ in i){var pt=i[$];if(i.hasOwnProperty($)&&pt!=null)switch($){case"checked":break;case"value":break;case"defaultValue":N=pt;default:r.hasOwnProperty($)||Fe(t,e,$,null,r,pt)}}for(var X in r){var $=r[X];if(pt=i[X],r.hasOwnProperty(X)&&($!=null||pt!=null))switch(X){case"type":$!==pt&&(Re=!0),c=$;break;case"name":$!==pt&&(Re=!0),l=$;break;case"checked":$!==pt&&(Re=!0),k=$;break;case"defaultChecked":$!==pt&&(Re=!0),et=$;break;case"value":$!==pt&&(Re=!0),p=$;break;case"defaultValue":$!==pt&&(Re=!0),E=$;break;case"children":case"dangerouslySetInnerHTML":if($!=null)throw Error(s(137,e));break;default:$!==pt&&Fe(t,e,X,$,r,pt)}}vc(t,p,E,N,k,et,c,l);return;case"select":$=p=E=X=null;for(c in i)if(N=i[c],i.hasOwnProperty(c)&&N!=null)switch(c){case"value":break;case"multiple":$=N;default:r.hasOwnProperty(c)||Fe(t,e,c,null,r,N)}for(l in r)if(c=r[l],N=i[l],r.hasOwnProperty(l)&&(c!=null||N!=null))switch(l){case"value":c!==N&&(Re=!0),X=c;break;case"defaultValue":c!==N&&(Re=!0),E=c;break;case"multiple":c!==N&&(Re=!0),p=c;default:c!==N&&Fe(t,e,l,c,r,N)}e=E,i=p,r=$,X!=null?Zr(t,!!i,X,!1):!!r!=!!i&&(e!=null?Zr(t,!!i,e,!0):Zr(t,!!i,i?[]:"",!1));return;case"textarea":$=X=null;for(E in i)if(l=i[E],i.hasOwnProperty(E)&&l!=null&&!r.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:Fe(t,e,E,null,r,l)}for(p in r)if(l=r[p],c=i[p],r.hasOwnProperty(p)&&(l!=null||c!=null))switch(p){case"value":l!==c&&(Re=!0),X=l;break;case"defaultValue":l!==c&&(Re=!0),$=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(s(91));break;default:l!==c&&Fe(t,e,p,l,r,c)}Np(t,X,$);return;case"option":for(var Dt in i)X=i[Dt],i.hasOwnProperty(Dt)&&X!=null&&!r.hasOwnProperty(Dt)&&(Dt==="selected"?t.selected=!1:Fe(t,e,Dt,null,r,X));for(N in r)X=r[N],$=i[N],r.hasOwnProperty(N)&&X!==$&&(X!=null||$!=null)&&(N==="selected"?(X!==$&&(Re=!0),t.selected=X&&typeof X!="function"&&typeof X!="symbol"):Fe(t,e,N,X,r,$));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var qt in i)X=i[qt],i.hasOwnProperty(qt)&&X!=null&&!r.hasOwnProperty(qt)&&Fe(t,e,qt,null,r,X);for(k in r)if(X=r[k],$=i[k],r.hasOwnProperty(k)&&X!==$&&(X!=null||$!=null))switch(k){case"children":case"dangerouslySetInnerHTML":if(X!=null)throw Error(s(137,e));break;default:Fe(t,e,k,X,r,$)}return;default:if(xc(e)){for(var fe in i)X=i[fe],i.hasOwnProperty(fe)&&X!==void 0&&!r.hasOwnProperty(fe)&&Sh(t,e,fe,void 0,r,X);for(et in r)X=r[et],$=i[et],!r.hasOwnProperty(et)||X===$||X===void 0&&$===void 0||Sh(t,e,et,X,r,$);return}}for(var q in i)X=i[q],i.hasOwnProperty(q)&&X!=null&&!r.hasOwnProperty(q)&&Fe(t,e,q,null,r,X);for(pt in r)X=r[pt],$=i[pt],!r.hasOwnProperty(pt)||X===$||X==null&&$==null||Fe(t,e,pt,X,r,$)}function G_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function oy(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,i=performance.getEntriesByType("resource"),r=0;r<i.length;r++){var l=i[r],c=l.transferSize,p=l.initiatorType,E=l.duration;if(c&&E&&G_(p)){for(p=0,E=l.responseEnd,r+=1;r<i.length;r++){var N=i[r],k=N.startTime;if(k>E)break;var et=N.transferSize,pt=N.initiatorType;et&&G_(pt)&&(N=N.responseEnd,p+=et*(N<E?1:(E-k)/(N-k)))}if(--r,e+=8*(c+p)/(l.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var xh=null,yh=null;function Go(t){return t.nodeType===9?t:t.ownerDocument}function V_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function X_(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function q_(t,e,i,r){return i=Go(i).createElement(t),i[Ct]=r,i[Xt]=e,bn(i,t,e),be(i),i}function Mh(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Eh=null;function ly(){var t=window.event;return t&&t.type==="popstate"?t===Eh?!1:(Eh=t,!0):(Eh=null,!1)}var Th=typeof setTimeout=="function"?setTimeout:void 0,uy=typeof clearTimeout=="function"?clearTimeout:void 0,Y_=typeof Promise=="function"?Promise:void 0,k_=typeof requestAnimationFrame=="function"?requestAnimationFrame:Th,cy=typeof queueMicrotask=="function"?queueMicrotask:typeof Y_<"u"?function(t){return Y_.resolve(null).then(t).catch(fy)}:Th;function fy(t){setTimeout(function(){throw t})}function Va(t){return t==="head"}function W_(t,e){var i=e,r=0;do{var l=i.nextSibling;if(t.removeChild(i),l&&l.nodeType===8)if(i=l.data,i==="/$"||i==="/&"){if(r===0){t.removeChild(l),Ns(e);return}r--}else if(i==="$"||i==="$?"||i==="$~"||i==="$!"||i==="&")r++;else if(i==="html")Nh(t.ownerDocument.documentElement);else if(i==="head"){i=t.ownerDocument.head,Nh(i);for(var c=i.firstChild;c;){var p=c.nextSibling,E=c.nodeName;c[De]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&c.rel.toLowerCase()==="stylesheet"||i.removeChild(c),c=p}}else i==="body"&&Nh(t.ownerDocument.body);i=l}while(i);Ns(e)}function Z_(t,e){var i=t;t=0;do{var r=i.nextSibling;if(i.nodeType===1?e?(i._stashedDisplay=i.style.display,i.style.display="none"):(i.style.display=i._stashedDisplay||"",i.getAttribute("style")===""&&i.removeAttribute("style")):i.nodeType===3&&(e?(i._stashedText=i.nodeValue,i.nodeValue=""):i.nodeValue=i._stashedText||""),r&&r.nodeType===8)if(i=r.data,i==="/$"){if(t===0)break;t--}else i!=="$"&&i!=="$?"&&i!=="$~"&&i!=="$!"||t++;i=r}while(i)}function j_(t,e,i){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,t.style.viewTransitionName=e,i!=null&&(t.style.viewTransitionClass=i),i=getComputedStyle(t),i.display==="inline"){if(e=t.getClientRects(),e.length===1)var r=1;else for(var l=r=0;l<e.length;l++){var c=e[l];0<c.width&&0<c.height&&r++}r===1&&(t=t.style,t.display=e.length===1?"inline-block":"block",t.marginTop="-"+i.paddingTop,t.marginBottom="-"+i.paddingBottom)}}function K_(t,e){t=t.style,e=e.style;var i=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;t.viewTransitionName=i==null||typeof i=="boolean"?"":(""+i).trim(),i=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,t.viewTransitionClass=i==null||typeof i=="boolean"?"":(""+i).trim(),t.display==="inline-block"&&(e==null?t.display=t.margin="":(i=e.display,t.display=i==null||typeof i=="boolean"?"":i,i=e.margin,i!=null?t.margin=i:(i=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],t.marginTop=i==null||typeof i=="boolean"?"":i,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],t.marginBottom=e==null||typeof e=="boolean"?"":e)))}function hy(t,e,i){return i=i.ownerDocument.defaultView,{rect:t,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=i.innerHeight&&t.left<=i.innerWidth}}function Ah(t){var e=t.getBoundingClientRect(),i=getComputedStyle(t);return hy(e,i,t)}function dy(t){return t.documentElement.clientHeight}function py(t){this.addEventListener("load",t),this.addEventListener("error",t)}function my(t,e,i,r,l,c,p,E,N){var k=e.nodeType===9?e:e.ownerDocument;try{var et=k.startViewTransition({update:function(){var X=k.defaultView,$=X.navigation&&X.navigation.transition,Dt=k.fonts.status;r();var qt=[];if(Dt==="loaded"&&(dy(k),k.fonts.status==="loading"&&qt.push(k.fonts.ready)),Dt=qt.length,t!==null)for(var fe=t.suspenseyImages,q=0,B=0;B<fe.length;B++){var Q=fe[B];if(!Q.complete){var ht=Q.getBoundingClientRect();if(0<ht.bottom&&0<ht.right&&ht.top<X.innerHeight&&ht.left<X.innerWidth){if(q+=_v(Q),q>Cu){qt.length=Dt;break}Q=new Promise(py.bind(Q)),qt.push(Q)}}}if(0<qt.length)return X=Promise.race([Promise.all(qt),new Promise(function(Ft){return setTimeout(Ft,500)})]).then(l,l),($?Promise.allSettled([$.finished,X]):X).then(c,c);if(l(),$)return $.finished.then(c,c);c()},types:i});k.__reactViewTransition=et;var pt=[];return et.ready.then(function(){for(var X=k.documentElement.getAnimations({subtree:!0}),$=0;$<X.length;$++){var Dt=X[$],qt=Dt.effect,fe=qt.pseudoElement;if(fe!=null&&fe.startsWith("::view-transition")){pt.push(Dt),Dt=qt.getKeyframes();for(var q=fe=void 0,B=!0,Q=0;Q<Dt.length;Q++){var ht=Dt[Q],Ft=ht.width;if(fe===void 0)fe=Ft;else if(fe!==Ft){B=!1;break}if(Ft=ht.height,q===void 0)q=Ft;else if(q!==Ft){B=!1;break}delete ht.width,delete ht.height,ht.transform==="none"&&delete ht.transform}B&&fe!==void 0&&q!==void 0&&(qt.setKeyframes(Dt),B=getComputedStyle(qt.target,qt.pseudoElement),B.width!==fe||B.height!==q)&&(B=Dt[0],B.width=fe,B.height=q,B=Dt[Dt.length-1],B.width=fe,B.height=q,qt.setKeyframes(Dt))}}p()},function(X){k.__reactViewTransition===et&&(k.__reactViewTransition=null);try{typeof X=="object"&&X!==null&&X.name==="InvalidStateError"&&(X.message==="View transition was skipped because document visibility state is hidden."||X.message==="Skipping view transition because document visibility state has become hidden."||X.message==="Skipping view transition because viewport size changed."||X.message==="Transition was aborted because of invalid state")&&(X=null),X!==null&&N(X)}finally{r(),l(),p()}}),et.finished.finally(function(){for(var X=0;X<pt.length;X++)pt[X].cancel();k.__reactViewTransition===et&&(k.__reactViewTransition=null),E()}),et}catch{return r(),l(),p(),null}}function wr(t,e){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+e+")"}wr.prototype.animate=function(t,e){return e=typeof e=="number"?{duration:e}:O({},e),e.pseudoElement=this._selector,this._scope.animate(t,e)},wr.prototype.getAnimations=function(){for(var t=this._scope,e=this._selector,i=t.getAnimations({subtree:!0}),r=[],l=0;l<i.length;l++){var c=i[l].effect;c!==null&&c.target===t&&c.pseudoElement===e&&r.push(i[l])}return r},wr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Q_(t){return{name:t,group:new wr("group",t),imagePair:new wr("image-pair",t),old:new wr("old",t),new:new wr("new",t)}}function ni(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ni.prototype.addEventListener=function(t,e,i){var r=null,l=null;if(!(i!=null&&typeof i!="boolean"&&(r=i.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if($_(c,t,e,i)===-1){var p=this,E=e;i!=null&&typeof i!="boolean"&&i.once===!0&&(E=function(N){p.removeEventListener(t,e,i),typeof e=="function"?e.call(this,N):e.handleEvent(N)}),r!==null&&(l=p.removeEventListener.bind(p,t,e,i),r.addEventListener("abort",l,{once:!0}),l=r.removeEventListener.bind(r,"abort",l)),r=bs(i),c.push({type:t,listener:e,optionsOrUseCapture:i,attachedListener:E,cleanup:l}),m(this._fragmentFiber.child,!1,gy,t,E,r)}this._eventListeners=c}};function gy(t,e,i,r){return y(t).addEventListener(e,i,r),!1}ni.prototype.removeEventListener=function(t,e,i){var r=this._eventListeners;if(r!==null&&(e=$_(r,t,e,i),e!==-1)){var l=r[e];i=l.attachedListener;var c=l.cleanup;l=bs(l.optionsOrUseCapture),m(this._fragmentFiber.child,!1,_y,t,i,l),r.splice(e,1),c!==null&&c()}};function _y(t,e,i,r){return y(t).removeEventListener(e,i,r),!1}function bs(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function J_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function $_(t,e,i,r){if(t.length===0)return-1;r=J_(r);for(var l=0;l<t.length;l++){var c=t[l];if(c.type===e&&c.listener===i&&J_(c.optionsOrUseCapture)===r)return l}return-1}ni.prototype.dispatchEvent=function(t){var e=x(this._fragmentFiber);if(e===null)return!0;e=y(e);var i=this._eventListeners;if(i!==null&&0<i.length||!t.bubbles){var r=e.nodeType===9?e.createComment(""):document.createTextNode("");if(i)for(var l=0;l<i.length;l++){var c=i[l];r.addEventListener(c.type,c.attachedListener,bs(c.optionsOrUseCapture))}if(e.appendChild(r),t=r.dispatchEvent(t),i)for(l=0;l<i.length;l++)c=i[l],r.removeEventListener(c.type,c.attachedListener,bs(c.optionsOrUseCapture));return e.removeChild(r),t}return e.dispatchEvent(t)},ni.prototype.focus=function(t){m(this._fragmentFiber.child,!0,tv,t,void 0,void 0)};function tv(t,e){return t.tag===6?!1:(t=y(t),wy(t,e))}ni.prototype.focusLast=function(t){var e=[];m(this._fragmentFiber.child,!0,bh,e,void 0,void 0);for(var i=e.length-1;0<=i&&!tv(e[i],t);i--);};function bh(t,e){return e.push(t),!1}ni.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=y(t),t=Go(t).activeElement,t!==null&&m(this._fragmentFiber.child,!1,vy,t,void 0,void 0))};function vy(t,e){return t.tag===6?!1:(t=y(t),t===e||t.contains(e)?(e.blur(),!0):!1)}ni.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),m(this._fragmentFiber.child,!1,Sy,t,void 0,void 0)};function Sy(t,e){return t.tag===6||(t=y(t),e.observe(t)),!1}ni.prototype.unobserveUsing=function(t){var e=this._observers;if(e!==null&&e.has(t)){e.delete(t),m(this._fragmentFiber.child,!1,xy,t,void 0,void 0);for(var i=e=0;i<Ei.length;i++){var r=Ei[i];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Ei[e++]=r}Ei.length=e}};function xy(t,e){return t.tag===6||(t=y(t),e.unobserve(t)),!1}var Ei=[],Rh=!1;function yy(t,e,i){Ei.push({fragmentInstance:t,observer:e,instance:i}),Rh||(Rh=!0,Dy(function(){Rh=!1;var r=Ei;Ei=[];for(var l=0;l<r.length;l++){var c=r[l];c.observer.unobserve(c.instance)}}))}ni.prototype.getClientRects=function(){var t=[];return m(this._fragmentFiber.child,!1,My,t,void 0,void 0),t};function My(t,e){if(t.tag===6){t=t.stateNode;var i=t.ownerDocument.createRange();i.selectNodeContents(t),e.push.apply(e,i.getClientRects())}else t=y(t),e.push.apply(e,t.getClientRects());return!1}ni.prototype.getRootNode=function(t){var e=x(this._fragmentFiber);return e===null?this:y(e).getRootNode(t)},ni.prototype.compareDocumentPosition=function(t){var e=x(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var i=[];m(this._fragmentFiber.child,!1,bh,i,void 0,void 0);var r=y(e);if(i.length===0){if(i=r,M(this._fragmentFiber)){t:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break t}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(i=e)}e=this._fragmentFiber;var l=r=i.compareDocumentPosition(t);return i===t?l=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(i=b(e)[1],i===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=y(i).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=y(i[0]),l=y(i[i.length-1]);var c=M(this._fragmentFiber)?e.parentElement:r;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=c.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var p=e.compareDocumentPosition(t),E=l.compareDocumentPosition(t),N=p&Node.DOCUMENT_POSITION_CONTAINED_BY||E&Node.DOCUMENT_POSITION_CONTAINED_BY;return E=r&&c&&p&Node.DOCUMENT_POSITION_FOLLOWING&&E&Node.DOCUMENT_POSITION_PRECEDING,e=r&&e===t||c&&l===t||N||E?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&e===t||!c&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:p,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Ey(e,this._fragmentFiber,i[0],i[i.length-1],t)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Ey(t,e,i,r,l){var c=Ue(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(i=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===e||c.alternate===e)){i=!0;break t}c=c.return}i=!1}return i}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=l.ownerDocument,l===c||l===c.documentElement||l===c.body;t:{for(c=e,e=x(e);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==e&&c.alternate!==e)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((e=!!c)&&!(e=c===i)&&(e=H(i,c,V),e===null?e=!1:(m(e,!0,P,c,i),c=S,S=null,e=c!==null)),e):t&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!c)&&!(e=c===r)&&(e=H(r,c,V),e===null?e=!1:(m(e,!0,U,c,r),c=S,I=S=null,e=c!==null)),e):!1}function ev(t,e){var i=t.ownerDocument.createRange();i.selectNodeContents(t),t=i.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,e?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ni.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var e=[];m(this._fragmentFiber.child,!1,bh,e,void 0,void 0);var i=t!==!1;if(e.length===0){var r=b(this._fragmentFiber);if(r=i?r[1]||r[0]||x(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=y(r),ev(t,i);return}if(r=y(r),r.nodeType!==9){if(r.nodeType===11){i="host"in r?r.host:null,i!==null&&i.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=i?e.length-1:0;r!==(i?-1:e.length);){var l=e[r];l.tag===6?(l=y(l),ev(l,i)):y(l).scrollIntoView(t),r+=i?-1:1}};function Ty(t,e){return t=y(t),nv(t,e),!1}function nv(t,e){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(e)}function iv(t,e){var i=e._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.addEventListener(l.type,l.attachedListener,bs(l.optionsOrUseCapture))}t.nodeType!==3&&(i=e._observers,i!==null&&i.forEach(function(c){for(var p=0,E=0;E<Ei.length;E++){var N=Ei[E];(N.fragmentInstance!==e||N.observer!==c||N.instance!==t)&&(Ei[p++]=N)}Ei.length=p,c.observe(t)}),nv(t,e))}function Ay(t,e){var i=e._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.removeEventListener(l.type,l.attachedListener,bs(l.optionsOrUseCapture))}t.nodeType!==3&&(i=e._observers,i!==null&&i.forEach(function(c){typeof c.rootMargin=="string"?yy(e,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(e))}function Ch(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var i=e;switch(e=e.nextSibling,i.nodeName){case"HTML":case"HEAD":case"BODY":Ch(i),$t(i);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(i.rel.toLowerCase()==="stylesheet")continue}t.removeChild(i)}}function by(t,e,i,r){for(;t.nodeType===1;){var l=i;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[De])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var c=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=di(t.nextSibling),t===null)break}return null}function Ry(t,e,i){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!i||(t=di(t.nextSibling),t===null))return null;return t}function av(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=di(t.nextSibling),t===null))return null;return t}function wh(t){return t.data==="$?"||t.data==="$~"}function Dh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function Cy(t,e){var i=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||i.readyState!=="loading")e();else{var r=function(){e(),i.removeEventListener("DOMContentLoaded",r)};i.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function di(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var Uh=null;function rv(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var i=t.data;if(i==="/$"||i==="/&"){if(e===0)return di(t.nextSibling);e--}else i!=="$"&&i!=="$!"&&i!=="$?"&&i!=="$~"&&i!=="&"||e++}t=t.nextSibling}return null}function sv(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var i=t.data;if(i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"){if(e===0)return t;e--}else i!=="/$"&&i!=="/&"||e++}t=t.previousSibling}return null}function wy(t,e){function i(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",i,!0),(t.focus||HTMLElement.prototype.focus).call(t,e)}finally{t.ownerDocument.removeEventListener("focus",i,!0)}return r}function Dy(t){k_(function(){k_(function(e){return t(e)})})}function ov(t,e,i){switch(e=Go(i),t){case"html":if(t=e.documentElement,!t)throw Error(s(452));return t;case"head":if(t=e.head,!t)throw Error(s(453));return t;case"body":if(t=e.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function lv(t,e,i){for(var r in i){var l=i[r];i.hasOwnProperty(r)&&l!=null&&Fe(t,e,r,null,ry,l)}i.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Ni&&(t.onclick=null),$t(t)}function Nh(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);$t(t)}var pi=new Map,uv=new Set;function Vo(t){if(typeof t.getRootNode=="function"){var e=t.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return t.nodeType===9?t:t.ownerDocument}var ca=Yt.d;Yt.d={f:Uy,r:Ny,D:Ly,C:Oy,L:zy,m:Py,X:By,S:Iy,M:Fy};function Uy(){var t=ca.f(),e=Su();return t||e}function Ny(t){var e=pe(t);e!==null&&e.tag===5&&e.type==="form"?fg(e):ca.r(t)}var Rs=typeof document>"u"?null:document;function cv(t,e,i){var r=Rs;if(r&&typeof e=="string"&&e){var l=si(e);l='link[rel="'+t+'"][href="'+l+'"]',typeof i=="string"&&(l+='[crossorigin="'+i+'"]'),uv.has(l)||(uv.add(l),t={rel:t,crossOrigin:i,href:e},r.querySelector(l)===null&&(e=r.createElement("link"),bn(e,"link",t),be(e),r.head.appendChild(e)))}}function Ly(t){ca.D(t),cv("dns-prefetch",t,null)}function Oy(t,e){ca.C(t,e),cv("preconnect",t,e)}function zy(t,e,i){ca.L(t,e,i);var r=Rs;if(r&&t&&e){var l='link[rel="preload"][as="'+si(e)+'"]';e==="image"&&i&&i.imageSrcSet?(l+='[imagesrcset="'+si(i.imageSrcSet)+'"]',typeof i.imageSizes=="string"&&(l+='[imagesizes="'+si(i.imageSizes)+'"]')):l+='[href="'+si(t)+'"]';var c=l;switch(e){case"style":c=Cs(t);break;case"script":c=ws(t)}if(!(pi.has(c)||(t=O({rel:"preload",href:e==="image"&&i&&i.imageSrcSet?void 0:t,as:e},i),pi.set(c,t),r.querySelector(l)!==null||e==="style"&&r.querySelector(Xo(c))||e==="script"&&r.querySelector(qo(c))))){var p=r.createElement("link");bn(p,"link",t),e==="style"&&(p[Ae]=!0,p.onload=p.onerror=function(){ya(p)}),be(p),r.head.appendChild(p)}}}function Py(t,e){ca.m(t,e);var i=Rs;if(i&&t){var r=e&&typeof e.as=="string"?e.as:"script",l='link[rel="modulepreload"][as="'+si(r)+'"][href="'+si(t)+'"]',c=l;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=ws(t)}if(!pi.has(c)&&(t=O({rel:"modulepreload",href:t},e),pi.set(c,t),i.querySelector(l)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(i.querySelector(qo(c)))return}r=i.createElement("link"),bn(r,"link",t),be(r),i.head.appendChild(r)}}}function Iy(t,e,i){ca.S(t,e,i);var r=Rs;if(r&&t){var l=Zn(r).hoistableStyles,c=Cs(t);e=e||"default";var p=l.get(c);if(!p){var E={loading:0,preload:null};if(p=r.querySelector(Xo(c)))E.loading=5;else{t=O({rel:"stylesheet",href:t,"data-precedence":e},i),(i=pi.get(c))&&Lh(t,i);var N=p=r.createElement("link");be(N),bn(N,"link",t),N._p=new Promise(function(k,et){N.onload=k,N.onerror=et}),N.addEventListener("load",function(){E.loading|=1}),N.addEventListener("error",function(){E.loading|=2}),E.loading|=4,bu(p,e,r)}p={type:"stylesheet",instance:p,count:1,state:E},l.set(c,p)}}}function By(t,e){ca.X(t,e);var i=Rs;if(i&&t){var r=Zn(i).hoistableScripts,l=ws(t),c=r.get(l);c||(c=i.querySelector(qo(l)),c||(t=O({src:t,async:!0},e),(e=pi.get(l))&&Oh(t,e),c=i.createElement("script"),be(c),bn(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function Fy(t,e){ca.M(t,e);var i=Rs;if(i&&t){var r=Zn(i).hoistableScripts,l=ws(t),c=r.get(l);c||(c=i.querySelector(qo(l)),c||(t=O({src:t,async:!0,type:"module"},e),(e=pi.get(l))&&Oh(t,e),c=i.createElement("script"),be(c),bn(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function fv(t,e,i,r){var l=(l=qe.current)?Vo(l):null;if(!l)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof i.precedence=="string"&&typeof i.href=="string"?(i=Cs(i.href),e=Zn(l).hoistableStyles,r=e.get(i),r||(r={type:"style",instance:null,count:0,state:null},e.set(i,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(i.rel==="stylesheet"&&typeof i.href=="string"&&typeof i.precedence=="string"){t=Cs(i.href);var c=Zn(l).hoistableStyles,p=c.get(t);if(p||(l=l.ownerDocument||l,p={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,p),(c=l.querySelector(Xo(t)))?c._p||(p.instance=c,p.state.loading=5):(c=pi.get(t),c||(c={rel:"preload",as:"style",href:i.href,crossOrigin:i.crossOrigin,integrity:i.integrity,media:i.media,hrefLang:i.hrefLang,referrerPolicy:i.referrerPolicy},pi.set(t,c)),Hy(l,t,c,p.state))),e&&r===null)throw Error(s(528,""));return p}if(e&&r!==null)throw Error(s(529,""));return null;case"script":return e=i.async,i=i.src,typeof i=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(i=ws(i),e=Zn(l).hoistableScripts,r=e.get(i),r||(r={type:"script",instance:null,count:0,state:null},e.set(i,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Cs(t){return'href="'+si(t)+'"'}function Xo(t){return'link[rel="stylesheet"]['+t+"]"}function hv(t){return O({},t,{"data-precedence":t.precedence,precedence:null})}function Hy(t,e,i,r){if(e=t.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[Ae]!==!0){r.loading=1;return}}else e=t.createElement("link"),e[Ae]=!0,e.onload=e.onerror=ya.bind(null,e),bn(e,"link",i),be(e),t.head.appendChild(e);r.preload=e,e.addEventListener("load",function(){return r.loading|=1}),e.addEventListener("error",function(){return r.loading|=2})}function ws(t){return'[src="'+si(t)+'"]'}function qo(t){return"script[async]"+t}function dv(t,e,i){if(e.count++,e.instance===null)switch(e.type){case"style":var r=t.querySelector('style[data-href~="'+si(i.href)+'"]');if(r)return e.instance=r,be(r),r;var l=O({},i,{"data-href":i.href,"data-precedence":i.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),be(r),bn(r,"style",l),bu(r,i.precedence,t),e.instance=r;case"stylesheet":l=Cs(i.href);var c=t.querySelector(Xo(l));if(c)return e.state.loading|=4,e.instance=c,be(c),c;r=hv(i),(l=pi.get(l))&&Lh(r,l),c=(t.ownerDocument||t).createElement("link"),be(c);var p=c;return p._p=new Promise(function(E,N){p.onload=E,p.onerror=N}),bn(c,"link",r),e.state.loading|=4,bu(c,i.precedence,t),e.instance=c;case"script":return c=ws(i.src),(l=t.querySelector(qo(c)))?(e.instance=l,be(l),l):(r=i,(l=pi.get(c))&&(r=O({},i),Oh(r,l)),t=t.ownerDocument||t,l=t.createElement("script"),be(l),bn(l,"link",r),t.head.appendChild(l),e.instance=l);case"void":return null;default:throw Error(s(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(r=e.instance,e.state.loading|=4,bu(r,i.precedence,t));return e.instance}function bu(t,e,i){for(var r=i.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=r.length?r[r.length-1]:null,c=l,p=0;p<r.length;p++){var E=r[p];if(E.dataset.precedence===e)c=E;else if(c!==l)break}c?c.parentNode.insertBefore(t,c.nextSibling):(e=i.nodeType===9?i.head:i,e.insertBefore(t,e.firstChild))}function Lh(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function Oh(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Ru=null;function pv(t,e,i){if(Ru===null){var r=new Map,l=Ru=new Map;l.set(i,r)}else l=Ru,r=l.get(i),r||(r=new Map,l.set(i,r));if(r.has(t))return r;for(r.set(t,null),i=i.getElementsByTagName(t),l=0;l<i.length;l++){var c=i[l];if(!(c[De]||c[Ct]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var p=c.getAttribute(e)||"";p=t+p;var E=r.get(p);E?E.push(c):r.set(p,[c])}}return r}function zh(t,e,i){t=t.ownerDocument||t,t.head.insertBefore(i,e==="title"?t.querySelector("head > title"):null)}function Gy(t,e,i){if(i===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(t=e.disabled,typeof e.precedence=="string"&&t==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function mv(t,e){return t==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function gv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function _v(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function vv(t,e){typeof e.decode=="function"&&(t.imgCount++,e.complete||(t.imgBytes+=_v(e),t.suspenseyImages.push(e)),t=qy.bind(t),e.decode().then(t,t))}function Vy(t,e,i,r){if(i.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var l=Cs(r.href),c=e.querySelector(Xo(l));if(c){e=c._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=Yo.bind(t),e.then(t,t)),i.state.loading|=4,i.instance=c,be(c);return}c=e.ownerDocument||e,r=hv(r),(l=pi.get(l))&&Lh(r,l),c=c.createElement("link"),be(c);var p=c;p._p=new Promise(function(E,N){p.onload=E,p.onerror=N}),bn(c,"link",r),i.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(i,e),(e=i.state.preload)&&(i.state.loading&3)===0&&(t.count++,i=Yo.bind(t),e.addEventListener("load",i),e.addEventListener("error",i))}}var Cu=0;function Xy(t,e){return t.stylesheets&&t.count===0&&Du(t,t.stylesheets),0<t.count||0<t.imgCount?function(i){var r=setTimeout(function(){if(t.stylesheets&&Du(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+e);0<t.imgBytes&&Cu===0&&(Cu=62500*oy());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Du(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>Cu?50:800)+e);return t.unsuspend=i,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(l)}}:null}function Sv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Du(t,t.stylesheets);else if(t.unsuspend){var e=t.unsuspend;t.unsuspend=null,e()}}}function Yo(){this.count--,Sv(this)}function qy(){this.imgCount--,Sv(this)}var wu=null;function Du(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,wu=new Map,e.forEach(Yy,t),wu=null,Yo.call(t))}function Yy(t,e){if(!(e.state.loading&4)){var i=wu.get(t);if(i)var r=i.get(null);else{i=new Map,wu.set(t,i);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<l.length;c++){var p=l[c];(p.nodeName==="LINK"||p.getAttribute("media")!=="not all")&&(i.set(p.dataset.precedence,p),r=p)}r&&i.set(null,r)}l=e.instance,p=l.getAttribute("data-precedence"),c=i.get(p)||r,c===r&&i.set(null,l),i.set(p,l),this.count++,r=Yo.bind(this),l.addEventListener("load",r),l.addEventListener("error",r),c?c.parentNode.insertBefore(l,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),e.state.loading|=4}}var Ds={$$typeof:lt,Provider:null,Consumer:null,_currentValue:L,_currentValue2:L,_threadCount:0};function ky(t,e,i,r,l,c,p,E,N){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ro(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ro(0),this.hiddenUpdates=ro(null),this.identifierPrefix=r,this.onUncaughtError=l,this.onCaughtError=c,this.onRecoverableError=p,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=N,this.transitionTypes=null,this.incompleteTransitions=new Map}function xv(t,e,i,r,l,c,p,E,N,k,et,pt){return t=new ky(t,e,i,p,N,k,et,pt,E),e=1,c===!0&&(e|=24),c=Hn(3,null,null,e),t.current=c,c.stateNode=t,e=jc(),e.refCount++,t.pooledCache=e,e.refCount++,c.memoizedState={element:r,isDehydrated:i,cache:e},$c(c),t}function yv(t){return t?(t=ns,t):ns}function Mv(t,e,i,r,l,c){l=yv(l),r.context===null?r.context=l:r.pendingContext=l,r=Da(e),r.payload={element:i},c=c===void 0?null:c,c!==null&&(r.callback=c),i=Ua(t,r,e),i!==null&&(qn(i,t,e),Mo(i,t,e))}function Ev(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var i=t.retryLane;t.retryLane=i!==0&&i<e?i:e}}function Ph(t,e){Ev(t,e),(t=t.alternate)&&Ev(t,e)}function Tv(t){if(t.tag===13||t.tag===31){var e=hr(t,67108864);e!==null&&qn(e,t,67108864),Ph(t,67108864)}}function Av(t){if(t.tag===13||t.tag===31){var e=ei();e=st(e);var i=hr(t,e);i!==null&&qn(i,t,e),Ph(t,e)}}var Us=!0;function Wy(t,e,i,r){var l=Mt.T;Mt.T=null;var c=Yt.p;try{Yt.p=2,Ih(t,e,i,r)}finally{Yt.p=c,Mt.T=l}}function Zy(t,e,i,r){var l=Mt.T;Mt.T=null;var c=Yt.p;try{Yt.p=8,Ih(t,e,i,r)}finally{Yt.p=c,Mt.T=l}}function Ih(t,e,i,r){if(Us){var l=Bh(r);if(l===null)vh(t,e,r,Uu,i),Rv(t,r);else if(Ky(l,t,e,i,r))r.stopPropagation();else if(Rv(t,r),e&4&&-1<jy.indexOf(t)){for(;l!==null;){var c=pe(l);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var p=ri(c.pendingLanes);if(p!==0){var E=c;for(E.pendingLanes|=2,E.entangledLanes|=2;p;){var N=1<<31-wn(p);E.entanglements[1]|=N,p&=~N}Vi(c),(Ne&6)===0&&(gu=F()+500,Bo(0))}}break;case 31:case 13:E=hr(c,2),E!==null&&qn(E,c,2),Su(),Ph(c,2)}if(c=Bh(r),c===null&&vh(t,e,r,Uu,i),c===l)break;l=c}l!==null&&r.stopPropagation()}else vh(t,e,r,null,i)}}function Bh(t){return t=Mc(t),Fh(t)}var Uu=null;function Fh(t){if(Uu=null,t=Ue(t),t!==null){var e=f(t);if(e===null)t=null;else{var i=e.tag;if(i===13){if(t=h(e),t!==null)return t;t=null}else if(i===31){if(t=d(e),t!==null)return t;t=null}else if(i===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return Uu=t,null}function bv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(At()){case wt:return 2;case Gt:return 8;case xt:case mt:return 32;case kt:return 268435456;default:return 32}default:return 32}}var Hh=!1,Xa=null,qa=null,Ya=null,ko=new Map,Wo=new Map,ka=[],jy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Rv(t,e){switch(t){case"focusin":case"focusout":Xa=null;break;case"dragenter":case"dragleave":qa=null;break;case"mouseover":case"mouseout":Ya=null;break;case"pointerover":case"pointerout":ko.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Wo.delete(e.pointerId)}}function Zo(t,e,i,r,l,c){return t===null||t.nativeEvent!==c?(t={blockedOn:e,domEventName:i,eventSystemFlags:r,nativeEvent:c,targetContainers:[l]},e!==null&&(e=pe(e),e!==null&&Tv(e)),t):(t.eventSystemFlags|=r,e=t.targetContainers,l!==null&&e.indexOf(l)===-1&&e.push(l),t)}function Ky(t,e,i,r,l){switch(e){case"focusin":return Xa=Zo(Xa,t,e,i,r,l),!0;case"dragenter":return qa=Zo(qa,t,e,i,r,l),!0;case"mouseover":return Ya=Zo(Ya,t,e,i,r,l),!0;case"pointerover":var c=l.pointerId;return ko.set(c,Zo(ko.get(c)||null,t,e,i,r,l)),!0;case"gotpointercapture":return c=l.pointerId,Wo.set(c,Zo(Wo.get(c)||null,t,e,i,r,l)),!0}return!1}function Cv(t){var e=Ue(t.target);if(e!==null){var i=f(e);if(i!==null){if(e=i.tag,e===13){if(e=h(i),e!==null){t.blockedOn=e,zt(t.priority,function(){Av(i)});return}}else if(e===31){if(e=d(i),e!==null){t.blockedOn=e,zt(t.priority,function(){Av(i)});return}}else if(e===3&&i.stateNode.current.memoizedState.isDehydrated){t.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Nu(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var i=Bh(t.nativeEvent);if(i===null){i=t.nativeEvent;var r=new i.constructor(i.type,i);yc=r,i.target.dispatchEvent(r),yc=null}else return e=pe(i),e!==null&&Tv(e),t.blockedOn=i,!1;e.shift()}return!0}function wv(t,e,i){Nu(t)&&i.delete(e)}function Qy(){Hh=!1,Xa!==null&&Nu(Xa)&&(Xa=null),qa!==null&&Nu(qa)&&(qa=null),Ya!==null&&Nu(Ya)&&(Ya=null),ko.forEach(wv),Wo.forEach(wv)}function Lu(t,e){t.blockedOn===e&&(t.blockedOn=null,Hh||(Hh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,Qy)))}var Ou=null;function Dv(t){Ou!==t&&(Ou=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Ou===t&&(Ou=null);for(var e=0;e<t.length;e+=3){var i=t[e],r=t[e+1],l=t[e+2];if(typeof r!="function"){if(Fh(r||i)===null)continue;break}var c=pe(i);c!==null&&(t.splice(e,3),e-=3,yf(c,{pending:!0,data:l,method:i.method,action:r},r,l))}}))}function Ns(t){function e(N){return Lu(N,t)}Xa!==null&&Lu(Xa,t),qa!==null&&Lu(qa,t),Ya!==null&&Lu(Ya,t),ko.forEach(e),Wo.forEach(e);for(var i=0;i<ka.length;i++){var r=ka[i];r.blockedOn===t&&(r.blockedOn=null)}for(;0<ka.length&&(i=ka[0],i.blockedOn===null);)Cv(i),i.blockedOn===null&&ka.shift();if(i=(t.ownerDocument||t).$$reactFormReplay,i!=null)for(r=0;r<i.length;r+=3){var l=i[r],c=i[r+1],p=l[Xt]||null;if(typeof c=="function")p||Dv(i);else if(p){var E=null;if(c&&c.hasAttribute("formAction")){if(l=c,p=c[Xt]||null)E=p.formAction;else if(Fh(l)!==null)continue}else E=p.action;typeof E=="function"?i[r+1]=E:(i.splice(r,3),r-=3),Dv(i)}}}function Uv(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(p){return l=p})},focusReset:"manual",scroll:"manual"})}function e(){l!==null&&(l(),l=null),r||setTimeout(i,20)}function i(){if(!r&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(i,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),l!==null&&(l(),l=null)}}}function Gh(t){this._internalRoot=t}zu.prototype.render=Gh.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(s(409));var i=e.current,r=ei();Mv(i,r,t,e,null,null)},zu.prototype.unmount=Gh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Mv(t.current,2,null,t,null,null),Su(),e[te]=null}};function zu(t){this._internalRoot=t}zu.prototype.unstable_scheduleHydration=function(t){if(t){var e=Et();t={blockedOn:null,target:t,priority:e};for(var i=0;i<ka.length&&e!==0&&e<ka[i].priority;i++);ka.splice(i,0,t),i===0&&Cv(t)}};var Nv=n.version;if(Nv!=="19.3.1")throw Error(s(527,Nv,"19.3.1"));Yt.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=g(e),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var Jy={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Mt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Pu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Pu.isDisabled&&Pu.supportsFiber)try{Se=Pu.inject(Jy),Je=Pu}catch{}}return jo.createRoot=function(t,e){if(!u(t))throw Error(s(299));var i=!1,r="",l=yg,c=Mg,p=Eg;return e!=null&&(e.unstable_strictMode===!0&&(i=!0),e.identifierPrefix!==void 0&&(r=e.identifierPrefix),e.onUncaughtError!==void 0&&(l=e.onUncaughtError),e.onCaughtError!==void 0&&(c=e.onCaughtError),e.onRecoverableError!==void 0&&(p=e.onRecoverableError)),e=xv(t,1,!1,null,null,i,r,null,l,c,p,Uv),t[te]=e.current,_h(t),new Gh(e)},jo.hydrateRoot=function(t,e,i){if(!u(t))throw Error(s(299));var r=!1,l="",c=yg,p=Mg,E=Eg,N=null;return i!=null&&(i.unstable_strictMode===!0&&(r=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(c=i.onUncaughtError),i.onCaughtError!==void 0&&(p=i.onCaughtError),i.onRecoverableError!==void 0&&(E=i.onRecoverableError),i.formState!==void 0&&(N=i.formState)),e=xv(t,1,!0,e,i??null,r,l,N,c,p,E,Uv),e.context=yv(null),i=e.current,r=ei(),r=st(r),l=Da(r),l.callback=null,Ua(i,l,r),i=r,e.current.lanes=i,ur(e,i),Vi(e),t[te]=e.current,_h(t),new zu(e)},jo.version="19.3.1",jo}var Hv;function oM(){if(Hv)return Xh.exports;Hv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(n){console.error(n)}}return o(),Xh.exports=sM(),Xh.exports}var lM=oM();const _p="180",uM=0,Gv=1,cM=2,F0=1,fM=2,ga=3,ar=0,kn=1,_a=2,nr=0,Zs=1,Vv=2,Xv=3,qv=4,hM=5,Br=100,dM=101,pM=102,mM=103,gM=104,_M=200,vM=201,SM=202,xM=203,Ad=204,bd=205,yM=206,MM=207,EM=208,TM=209,AM=210,bM=211,RM=212,CM=213,wM=214,Rd=0,Cd=1,wd=2,Ks=3,Dd=4,Ud=5,Nd=6,Ld=7,H0=0,DM=1,UM=2,ir=0,NM=1,LM=2,OM=3,zM=4,PM=5,IM=6,BM=7,G0=300,Qs=301,Js=302,Od=303,zd=304,hc=306,Pd=1e3,Hr=1001,Id=1002,Di=1003,FM=1004,Iu=1005,qi=1006,Wh=1007,Gr=1008,Wi=1009,V0=1010,X0=1011,al=1012,vp=1013,Xr=1014,va=1015,ul=1016,Sp=1017,xp=1018,rl=1020,q0=35902,Y0=35899,k0=1021,W0=1022,Ci=1023,sl=1026,ol=1027,Z0=1028,yp=1029,j0=1030,Mp=1031,Ep=1033,ac=33776,rc=33777,sc=33778,oc=33779,Bd=35840,Fd=35841,Hd=35842,Gd=35843,Vd=36196,Xd=37492,qd=37496,Yd=37808,kd=37809,Wd=37810,Zd=37811,jd=37812,Kd=37813,Qd=37814,Jd=37815,$d=37816,tp=37817,ep=37818,np=37819,ip=37820,ap=37821,rp=36492,sp=36494,op=36495,lp=36283,up=36284,cp=36285,fp=36286,HM=3200,GM=3201,K0=0,VM=1,tr="",gi="srgb",$s="srgb-linear",uc="linear",Xe="srgb",Ls=7680,Yv=519,XM=512,qM=513,YM=514,Q0=515,kM=516,WM=517,ZM=518,jM=519,kv=35044,Wv="300 es",Yi=2e3,cc=2001;class eo{addEventListener(n,a){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[n]===void 0&&(s[n]=[]),s[n].indexOf(a)===-1&&s[n].push(a)}hasEventListener(n,a){const s=this._listeners;return s===void 0?!1:s[n]!==void 0&&s[n].indexOf(a)!==-1}removeEventListener(n,a){const s=this._listeners;if(s===void 0)return;const u=s[n];if(u!==void 0){const f=u.indexOf(a);f!==-1&&u.splice(f,1)}}dispatchEvent(n){const a=this._listeners;if(a===void 0)return;const s=a[n.type];if(s!==void 0){n.target=this;const u=s.slice(0);for(let f=0,h=u.length;f<h;f++)u[f].call(this,n);n.target=null}}}const Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zh=Math.PI/180,hp=180/Math.PI;function cl(){const o=Math.random()*4294967295|0,n=Math.random()*4294967295|0,a=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Nn[o&255]+Nn[o>>8&255]+Nn[o>>16&255]+Nn[o>>24&255]+"-"+Nn[n&255]+Nn[n>>8&255]+"-"+Nn[n>>16&15|64]+Nn[n>>24&255]+"-"+Nn[a&63|128]+Nn[a>>8&255]+"-"+Nn[a>>16&255]+Nn[a>>24&255]+Nn[s&255]+Nn[s>>8&255]+Nn[s>>16&255]+Nn[s>>24&255]).toLowerCase()}function Me(o,n,a){return Math.max(n,Math.min(a,o))}function KM(o,n){return(o%n+n)%n}function jh(o,n,a){return(1-a)*o+a*n}function Ko(o,n){switch(n.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Yn(o,n){switch(n.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class Le{constructor(n=0,a=0){Le.prototype.isVector2=!0,this.x=n,this.y=a}get width(){return this.x}set width(n){this.x=n}get height(){return this.y}set height(n){this.y=n}set(n,a){return this.x=n,this.y=a,this}setScalar(n){return this.x=n,this.y=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y)}copy(n){return this.x=n.x,this.y=n.y,this}add(n){return this.x+=n.x,this.y+=n.y,this}addScalar(n){return this.x+=n,this.y+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this}subScalar(n){return this.x-=n,this.y-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this}multiply(n){return this.x*=n.x,this.y*=n.y,this}multiplyScalar(n){return this.x*=n,this.y*=n,this}divide(n){return this.x/=n.x,this.y/=n.y,this}divideScalar(n){return this.multiplyScalar(1/n)}applyMatrix3(n){const a=this.x,s=this.y,u=n.elements;return this.x=u[0]*a+u[3]*s+u[6],this.y=u[1]*a+u[4]*s+u[7],this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this}clamp(n,a){return this.x=Me(this.x,n.x,a.x),this.y=Me(this.y,n.y,a.y),this}clampScalar(n,a){return this.x=Me(this.x,n,a),this.y=Me(this.y,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Me(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(n){return this.x*n.x+this.y*n.y}cross(n){return this.x*n.y-this.y*n.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(n){const a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(n)/a;return Math.acos(Me(s,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){const a=this.x-n.x,s=this.y-n.y;return a*a+s*s}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this}equals(n){return n.x===this.x&&n.y===this.y}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this}rotateAround(n,a){const s=Math.cos(a),u=Math.sin(a),f=this.x-n.x,h=this.y-n.y;return this.x=f*s-h*u+n.x,this.y=f*u+h*s+n.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class fl{constructor(n=0,a=0,s=0,u=1){this.isQuaternion=!0,this._x=n,this._y=a,this._z=s,this._w=u}static slerpFlat(n,a,s,u,f,h,d){let _=s[u+0],g=s[u+1],v=s[u+2],m=s[u+3];const x=f[h+0],M=f[h+1],b=f[h+2],R=f[h+3];if(d===0){n[a+0]=_,n[a+1]=g,n[a+2]=v,n[a+3]=m;return}if(d===1){n[a+0]=x,n[a+1]=M,n[a+2]=b,n[a+3]=R;return}if(m!==R||_!==x||g!==M||v!==b){let y=1-d;const S=_*x+g*M+v*b+m*R,I=S>=0?1:-1,P=1-S*S;if(P>Number.EPSILON){const V=Math.sqrt(P),H=Math.atan2(V,S*I);y=Math.sin(y*H)/V,d=Math.sin(d*H)/V}const U=d*I;if(_=_*y+x*U,g=g*y+M*U,v=v*y+b*U,m=m*y+R*U,y===1-d){const V=1/Math.sqrt(_*_+g*g+v*v+m*m);_*=V,g*=V,v*=V,m*=V}}n[a]=_,n[a+1]=g,n[a+2]=v,n[a+3]=m}static multiplyQuaternionsFlat(n,a,s,u,f,h){const d=s[u],_=s[u+1],g=s[u+2],v=s[u+3],m=f[h],x=f[h+1],M=f[h+2],b=f[h+3];return n[a]=d*b+v*m+_*M-g*x,n[a+1]=_*b+v*x+g*m-d*M,n[a+2]=g*b+v*M+d*x-_*m,n[a+3]=v*b-d*m-_*x-g*M,n}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get w(){return this._w}set w(n){this._w=n,this._onChangeCallback()}set(n,a,s,u){return this._x=n,this._y=a,this._z=s,this._w=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(n){return this._x=n.x,this._y=n.y,this._z=n.z,this._w=n.w,this._onChangeCallback(),this}setFromEuler(n,a=!0){const s=n._x,u=n._y,f=n._z,h=n._order,d=Math.cos,_=Math.sin,g=d(s/2),v=d(u/2),m=d(f/2),x=_(s/2),M=_(u/2),b=_(f/2);switch(h){case"XYZ":this._x=x*v*m+g*M*b,this._y=g*M*m-x*v*b,this._z=g*v*b+x*M*m,this._w=g*v*m-x*M*b;break;case"YXZ":this._x=x*v*m+g*M*b,this._y=g*M*m-x*v*b,this._z=g*v*b-x*M*m,this._w=g*v*m+x*M*b;break;case"ZXY":this._x=x*v*m-g*M*b,this._y=g*M*m+x*v*b,this._z=g*v*b+x*M*m,this._w=g*v*m-x*M*b;break;case"ZYX":this._x=x*v*m-g*M*b,this._y=g*M*m+x*v*b,this._z=g*v*b-x*M*m,this._w=g*v*m+x*M*b;break;case"YZX":this._x=x*v*m+g*M*b,this._y=g*M*m+x*v*b,this._z=g*v*b-x*M*m,this._w=g*v*m-x*M*b;break;case"XZY":this._x=x*v*m-g*M*b,this._y=g*M*m-x*v*b,this._z=g*v*b+x*M*m,this._w=g*v*m+x*M*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(n,a){const s=a/2,u=Math.sin(s);return this._x=n.x*u,this._y=n.y*u,this._z=n.z*u,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(n){const a=n.elements,s=a[0],u=a[4],f=a[8],h=a[1],d=a[5],_=a[9],g=a[2],v=a[6],m=a[10],x=s+d+m;if(x>0){const M=.5/Math.sqrt(x+1);this._w=.25/M,this._x=(v-_)*M,this._y=(f-g)*M,this._z=(h-u)*M}else if(s>d&&s>m){const M=2*Math.sqrt(1+s-d-m);this._w=(v-_)/M,this._x=.25*M,this._y=(u+h)/M,this._z=(f+g)/M}else if(d>m){const M=2*Math.sqrt(1+d-s-m);this._w=(f-g)/M,this._x=(u+h)/M,this._y=.25*M,this._z=(_+v)/M}else{const M=2*Math.sqrt(1+m-s-d);this._w=(h-u)/M,this._x=(f+g)/M,this._y=(_+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(n,a){let s=n.dot(a)+1;return s<1e-8?(s=0,Math.abs(n.x)>Math.abs(n.z)?(this._x=-n.y,this._y=n.x,this._z=0,this._w=s):(this._x=0,this._y=-n.z,this._z=n.y,this._w=s)):(this._x=n.y*a.z-n.z*a.y,this._y=n.z*a.x-n.x*a.z,this._z=n.x*a.y-n.y*a.x,this._w=s),this.normalize()}angleTo(n){return 2*Math.acos(Math.abs(Me(this.dot(n),-1,1)))}rotateTowards(n,a){const s=this.angleTo(n);if(s===0)return this;const u=Math.min(1,a/s);return this.slerp(n,u),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(n){return this._x*n._x+this._y*n._y+this._z*n._z+this._w*n._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let n=this.length();return n===0?(this._x=0,this._y=0,this._z=0,this._w=1):(n=1/n,this._x=this._x*n,this._y=this._y*n,this._z=this._z*n,this._w=this._w*n),this._onChangeCallback(),this}multiply(n){return this.multiplyQuaternions(this,n)}premultiply(n){return this.multiplyQuaternions(n,this)}multiplyQuaternions(n,a){const s=n._x,u=n._y,f=n._z,h=n._w,d=a._x,_=a._y,g=a._z,v=a._w;return this._x=s*v+h*d+u*g-f*_,this._y=u*v+h*_+f*d-s*g,this._z=f*v+h*g+s*_-u*d,this._w=h*v-s*d-u*_-f*g,this._onChangeCallback(),this}slerp(n,a){if(a===0)return this;if(a===1)return this.copy(n);const s=this._x,u=this._y,f=this._z,h=this._w;let d=h*n._w+s*n._x+u*n._y+f*n._z;if(d<0?(this._w=-n._w,this._x=-n._x,this._y=-n._y,this._z=-n._z,d=-d):this.copy(n),d>=1)return this._w=h,this._x=s,this._y=u,this._z=f,this;const _=1-d*d;if(_<=Number.EPSILON){const M=1-a;return this._w=M*h+a*this._w,this._x=M*s+a*this._x,this._y=M*u+a*this._y,this._z=M*f+a*this._z,this.normalize(),this}const g=Math.sqrt(_),v=Math.atan2(g,d),m=Math.sin((1-a)*v)/g,x=Math.sin(a*v)/g;return this._w=h*m+this._w*x,this._x=s*m+this._x*x,this._y=u*m+this._y*x,this._z=f*m+this._z*x,this._onChangeCallback(),this}slerpQuaternions(n,a,s){return this.copy(n).slerp(a,s)}random(){const n=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),s=Math.random(),u=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(u*Math.sin(n),u*Math.cos(n),f*Math.sin(a),f*Math.cos(a))}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._w===this._w}fromArray(n,a=0){return this._x=n[a],this._y=n[a+1],this._z=n[a+2],this._w=n[a+3],this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._w,n}fromBufferAttribute(n,a){return this._x=n.getX(a),this._y=n.getY(a),this._z=n.getZ(a),this._w=n.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ot{constructor(n=0,a=0,s=0){ot.prototype.isVector3=!0,this.x=n,this.y=a,this.z=s}set(n,a,s){return s===void 0&&(s=this.z),this.x=n,this.y=a,this.z=s,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this}multiplyVectors(n,a){return this.x=n.x*a.x,this.y=n.y*a.y,this.z=n.z*a.z,this}applyEuler(n){return this.applyQuaternion(Zv.setFromEuler(n))}applyAxisAngle(n,a){return this.applyQuaternion(Zv.setFromAxisAngle(n,a))}applyMatrix3(n){const a=this.x,s=this.y,u=this.z,f=n.elements;return this.x=f[0]*a+f[3]*s+f[6]*u,this.y=f[1]*a+f[4]*s+f[7]*u,this.z=f[2]*a+f[5]*s+f[8]*u,this}applyNormalMatrix(n){return this.applyMatrix3(n).normalize()}applyMatrix4(n){const a=this.x,s=this.y,u=this.z,f=n.elements,h=1/(f[3]*a+f[7]*s+f[11]*u+f[15]);return this.x=(f[0]*a+f[4]*s+f[8]*u+f[12])*h,this.y=(f[1]*a+f[5]*s+f[9]*u+f[13])*h,this.z=(f[2]*a+f[6]*s+f[10]*u+f[14])*h,this}applyQuaternion(n){const a=this.x,s=this.y,u=this.z,f=n.x,h=n.y,d=n.z,_=n.w,g=2*(h*u-d*s),v=2*(d*a-f*u),m=2*(f*s-h*a);return this.x=a+_*g+h*m-d*v,this.y=s+_*v+d*g-f*m,this.z=u+_*m+f*v-h*g,this}project(n){return this.applyMatrix4(n.matrixWorldInverse).applyMatrix4(n.projectionMatrix)}unproject(n){return this.applyMatrix4(n.projectionMatrixInverse).applyMatrix4(n.matrixWorld)}transformDirection(n){const a=this.x,s=this.y,u=this.z,f=n.elements;return this.x=f[0]*a+f[4]*s+f[8]*u,this.y=f[1]*a+f[5]*s+f[9]*u,this.z=f[2]*a+f[6]*s+f[10]*u,this.normalize()}divide(n){return this.x/=n.x,this.y/=n.y,this.z/=n.z,this}divideScalar(n){return this.multiplyScalar(1/n)}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this}clamp(n,a){return this.x=Me(this.x,n.x,a.x),this.y=Me(this.y,n.y,a.y),this.z=Me(this.z,n.z,a.z),this}clampScalar(n,a){return this.x=Me(this.x,n,a),this.y=Me(this.y,n,a),this.z=Me(this.z,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Me(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this.z=n.z+(a.z-n.z)*s,this}cross(n){return this.crossVectors(this,n)}crossVectors(n,a){const s=n.x,u=n.y,f=n.z,h=a.x,d=a.y,_=a.z;return this.x=u*_-f*d,this.y=f*h-s*_,this.z=s*d-u*h,this}projectOnVector(n){const a=n.lengthSq();if(a===0)return this.set(0,0,0);const s=n.dot(this)/a;return this.copy(n).multiplyScalar(s)}projectOnPlane(n){return Kh.copy(this).projectOnVector(n),this.sub(Kh)}reflect(n){return this.sub(Kh.copy(n).multiplyScalar(2*this.dot(n)))}angleTo(n){const a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(n)/a;return Math.acos(Me(s,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){const a=this.x-n.x,s=this.y-n.y,u=this.z-n.z;return a*a+s*s+u*u}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)+Math.abs(this.z-n.z)}setFromSpherical(n){return this.setFromSphericalCoords(n.radius,n.phi,n.theta)}setFromSphericalCoords(n,a,s){const u=Math.sin(a)*n;return this.x=u*Math.sin(s),this.y=Math.cos(a)*n,this.z=u*Math.cos(s),this}setFromCylindrical(n){return this.setFromCylindricalCoords(n.radius,n.theta,n.y)}setFromCylindricalCoords(n,a,s){return this.x=n*Math.sin(a),this.y=s,this.z=n*Math.cos(a),this}setFromMatrixPosition(n){const a=n.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(n){const a=this.setFromMatrixColumn(n,0).length(),s=this.setFromMatrixColumn(n,1).length(),u=this.setFromMatrixColumn(n,2).length();return this.x=a,this.y=s,this.z=u,this}setFromMatrixColumn(n,a){return this.fromArray(n.elements,a*4)}setFromMatrix3Column(n,a){return this.fromArray(n.elements,a*3)}setFromEuler(n){return this.x=n._x,this.y=n._y,this.z=n._z,this}setFromColor(n){return this.x=n.r,this.y=n.g,this.z=n.b,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const n=Math.random()*Math.PI*2,a=Math.random()*2-1,s=Math.sqrt(1-a*a);return this.x=s*Math.cos(n),this.y=a,this.z=s*Math.sin(n),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Kh=new ot,Zv=new fl;class he{constructor(n,a,s,u,f,h,d,_,g){he.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],n!==void 0&&this.set(n,a,s,u,f,h,d,_,g)}set(n,a,s,u,f,h,d,_,g){const v=this.elements;return v[0]=n,v[1]=u,v[2]=d,v[3]=a,v[4]=f,v[5]=_,v[6]=s,v[7]=h,v[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(n){const a=this.elements,s=n.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],this}extractBasis(n,a,s){return n.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(n){const a=n.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){const s=n.elements,u=a.elements,f=this.elements,h=s[0],d=s[3],_=s[6],g=s[1],v=s[4],m=s[7],x=s[2],M=s[5],b=s[8],R=u[0],y=u[3],S=u[6],I=u[1],P=u[4],U=u[7],V=u[2],H=u[5],O=u[8];return f[0]=h*R+d*I+_*V,f[3]=h*y+d*P+_*H,f[6]=h*S+d*U+_*O,f[1]=g*R+v*I+m*V,f[4]=g*y+v*P+m*H,f[7]=g*S+v*U+m*O,f[2]=x*R+M*I+b*V,f[5]=x*y+M*P+b*H,f[8]=x*S+M*U+b*O,this}multiplyScalar(n){const a=this.elements;return a[0]*=n,a[3]*=n,a[6]*=n,a[1]*=n,a[4]*=n,a[7]*=n,a[2]*=n,a[5]*=n,a[8]*=n,this}determinant(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],h=n[4],d=n[5],_=n[6],g=n[7],v=n[8];return a*h*v-a*d*g-s*f*v+s*d*_+u*f*g-u*h*_}invert(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],h=n[4],d=n[5],_=n[6],g=n[7],v=n[8],m=v*h-d*g,x=d*_-v*f,M=g*f-h*_,b=a*m+s*x+u*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/b;return n[0]=m*R,n[1]=(u*g-v*s)*R,n[2]=(d*s-u*h)*R,n[3]=x*R,n[4]=(v*a-u*_)*R,n[5]=(u*f-d*a)*R,n[6]=M*R,n[7]=(s*_-g*a)*R,n[8]=(h*a-s*f)*R,this}transpose(){let n;const a=this.elements;return n=a[1],a[1]=a[3],a[3]=n,n=a[2],a[2]=a[6],a[6]=n,n=a[5],a[5]=a[7],a[7]=n,this}getNormalMatrix(n){return this.setFromMatrix4(n).invert().transpose()}transposeIntoArray(n){const a=this.elements;return n[0]=a[0],n[1]=a[3],n[2]=a[6],n[3]=a[1],n[4]=a[4],n[5]=a[7],n[6]=a[2],n[7]=a[5],n[8]=a[8],this}setUvTransform(n,a,s,u,f,h,d){const _=Math.cos(f),g=Math.sin(f);return this.set(s*_,s*g,-s*(_*h+g*d)+h+n,-u*g,u*_,-u*(-g*h+_*d)+d+a,0,0,1),this}scale(n,a){return this.premultiply(Qh.makeScale(n,a)),this}rotate(n){return this.premultiply(Qh.makeRotation(-n)),this}translate(n,a){return this.premultiply(Qh.makeTranslation(n,a)),this}makeTranslation(n,a){return n.isVector2?this.set(1,0,n.x,0,1,n.y,0,0,1):this.set(1,0,n,0,1,a,0,0,1),this}makeRotation(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,-s,0,s,a,0,0,0,1),this}makeScale(n,a){return this.set(n,0,0,0,a,0,0,0,1),this}equals(n){const a=this.elements,s=n.elements;for(let u=0;u<9;u++)if(a[u]!==s[u])return!1;return!0}fromArray(n,a=0){for(let s=0;s<9;s++)this.elements[s]=n[s+a];return this}toArray(n=[],a=0){const s=this.elements;return n[a]=s[0],n[a+1]=s[1],n[a+2]=s[2],n[a+3]=s[3],n[a+4]=s[4],n[a+5]=s[5],n[a+6]=s[6],n[a+7]=s[7],n[a+8]=s[8],n}clone(){return new this.constructor().fromArray(this.elements)}}const Qh=new he;function J0(o){for(let n=o.length-1;n>=0;--n)if(o[n]>=65535)return!0;return!1}function fc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function QM(){const o=fc("canvas");return o.style.display="block",o}const jv={};function ll(o){o in jv||(jv[o]=!0,console.warn(o))}function JM(o,n,a){return new Promise(function(s,u){function f(){switch(o.clientWaitSync(n,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:u();break;case o.TIMEOUT_EXPIRED:setTimeout(f,a);break;default:s()}}setTimeout(f,a)})}const Kv=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qv=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $M(){const o={enabled:!0,workingColorSpace:$s,spaces:{},convert:function(u,f,h){return this.enabled===!1||f===h||!f||!h||(this.spaces[f].transfer===Xe&&(u.r=Sa(u.r),u.g=Sa(u.g),u.b=Sa(u.b)),this.spaces[f].primaries!==this.spaces[h].primaries&&(u.applyMatrix3(this.spaces[f].toXYZ),u.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Xe&&(u.r=js(u.r),u.g=js(u.g),u.b=js(u.b))),u},workingToColorSpace:function(u,f){return this.convert(u,this.workingColorSpace,f)},colorSpaceToWorking:function(u,f){return this.convert(u,f,this.workingColorSpace)},getPrimaries:function(u){return this.spaces[u].primaries},getTransfer:function(u){return u===tr?uc:this.spaces[u].transfer},getToneMappingMode:function(u){return this.spaces[u].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(u,f=this.workingColorSpace){return u.fromArray(this.spaces[f].luminanceCoefficients)},define:function(u){Object.assign(this.spaces,u)},_getMatrix:function(u,f,h){return u.copy(this.spaces[f].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(u){return this.spaces[u].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(u=this.workingColorSpace){return this.spaces[u].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(u,f){return ll("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(u,f)},toWorkingColorSpace:function(u,f){return ll("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(u,f)}},n=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[$s]:{primaries:n,whitePoint:s,transfer:uc,toXYZ:Kv,fromXYZ:Qv,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:gi},outputColorSpaceConfig:{drawingBufferColorSpace:gi}},[gi]:{primaries:n,whitePoint:s,transfer:Xe,toXYZ:Kv,fromXYZ:Qv,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:gi}}}),o}const Ce=$M();function Sa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function js(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Os;class tE{static getDataURL(n,a="image/png"){if(/^data:/i.test(n.src)||typeof HTMLCanvasElement>"u")return n.src;let s;if(n instanceof HTMLCanvasElement)s=n;else{Os===void 0&&(Os=fc("canvas")),Os.width=n.width,Os.height=n.height;const u=Os.getContext("2d");n instanceof ImageData?u.putImageData(n,0,0):u.drawImage(n,0,0,n.width,n.height),s=Os}return s.toDataURL(a)}static sRGBToLinear(n){if(typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap){const a=fc("canvas");a.width=n.width,a.height=n.height;const s=a.getContext("2d");s.drawImage(n,0,0,n.width,n.height);const u=s.getImageData(0,0,n.width,n.height),f=u.data;for(let h=0;h<f.length;h++)f[h]=Sa(f[h]/255)*255;return s.putImageData(u,0,0),a}else if(n.data){const a=n.data.slice(0);for(let s=0;s<a.length;s++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[s]=Math.floor(Sa(a[s]/255)*255):a[s]=Sa(a[s]);return{data:a,width:n.width,height:n.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),n}}let eE=0;class Tp{constructor(n=null){this.isSource=!0,Object.defineProperty(this,"id",{value:eE++}),this.uuid=cl(),this.data=n,this.dataReady=!0,this.version=0}getSize(n){const a=this.data;return typeof HTMLVideoElement<"u"&&a instanceof HTMLVideoElement?n.set(a.videoWidth,a.videoHeight,0):a instanceof VideoFrame?n.set(a.displayHeight,a.displayWidth,0):a!==null?n.set(a.width,a.height,a.depth||0):n.set(0,0,0),n}set needsUpdate(n){n===!0&&this.version++}toJSON(n){const a=n===void 0||typeof n=="string";if(!a&&n.images[this.uuid]!==void 0)return n.images[this.uuid];const s={uuid:this.uuid,url:""},u=this.data;if(u!==null){let f;if(Array.isArray(u)){f=[];for(let h=0,d=u.length;h<d;h++)u[h].isDataTexture?f.push(Jh(u[h].image)):f.push(Jh(u[h]))}else f=Jh(u);s.url=f}return a||(n.images[this.uuid]=s),s}}function Jh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?tE.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let nE=0;const $h=new ot;class Wn extends eo{constructor(n=Wn.DEFAULT_IMAGE,a=Wn.DEFAULT_MAPPING,s=Hr,u=Hr,f=qi,h=Gr,d=Ci,_=Wi,g=Wn.DEFAULT_ANISOTROPY,v=tr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nE++}),this.uuid=cl(),this.name="",this.source=new Tp(n),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=s,this.wrapT=u,this.magFilter=f,this.minFilter=h,this.anisotropy=g,this.format=d,this.internalFormat=null,this.type=_,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(n&&n.depth&&n.depth>1),this.pmremVersion=0}get width(){return this.source.getSize($h).x}get height(){return this.source.getSize($h).y}get depth(){return this.source.getSize($h).z}get image(){return this.source.data}set image(n=null){this.source.data=n}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(n,a){this.updateRanges.push({start:n,count:a})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(n){return this.name=n.name,this.source=n.source,this.mipmaps=n.mipmaps.slice(0),this.mapping=n.mapping,this.channel=n.channel,this.wrapS=n.wrapS,this.wrapT=n.wrapT,this.magFilter=n.magFilter,this.minFilter=n.minFilter,this.anisotropy=n.anisotropy,this.format=n.format,this.internalFormat=n.internalFormat,this.type=n.type,this.offset.copy(n.offset),this.repeat.copy(n.repeat),this.center.copy(n.center),this.rotation=n.rotation,this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrix.copy(n.matrix),this.generateMipmaps=n.generateMipmaps,this.premultiplyAlpha=n.premultiplyAlpha,this.flipY=n.flipY,this.unpackAlignment=n.unpackAlignment,this.colorSpace=n.colorSpace,this.renderTarget=n.renderTarget,this.isRenderTargetTexture=n.isRenderTargetTexture,this.isArrayTexture=n.isArrayTexture,this.userData=JSON.parse(JSON.stringify(n.userData)),this.needsUpdate=!0,this}setValues(n){for(const a in n){const s=n[a];if(s===void 0){console.warn(`THREE.Texture.setValues(): parameter '${a}' has value of undefined.`);continue}const u=this[a];if(u===void 0){console.warn(`THREE.Texture.setValues(): property '${a}' does not exist.`);continue}u&&s&&u.isVector2&&s.isVector2||u&&s&&u.isVector3&&s.isVector3||u&&s&&u.isMatrix3&&s.isMatrix3?u.copy(s):this[a]=s}}toJSON(n){const a=n===void 0||typeof n=="string";if(!a&&n.textures[this.uuid]!==void 0)return n.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(n).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),a||(n.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(n){if(this.mapping!==G0)return n;if(n.applyMatrix3(this.matrix),n.x<0||n.x>1)switch(this.wrapS){case Pd:n.x=n.x-Math.floor(n.x);break;case Hr:n.x=n.x<0?0:1;break;case Id:Math.abs(Math.floor(n.x)%2)===1?n.x=Math.ceil(n.x)-n.x:n.x=n.x-Math.floor(n.x);break}if(n.y<0||n.y>1)switch(this.wrapT){case Pd:n.y=n.y-Math.floor(n.y);break;case Hr:n.y=n.y<0?0:1;break;case Id:Math.abs(Math.floor(n.y)%2)===1?n.y=Math.ceil(n.y)-n.y:n.y=n.y-Math.floor(n.y);break}return this.flipY&&(n.y=1-n.y),n}set needsUpdate(n){n===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(n){n===!0&&this.pmremVersion++}}Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=G0;Wn.DEFAULT_ANISOTROPY=1;class an{constructor(n=0,a=0,s=0,u=1){an.prototype.isVector4=!0,this.x=n,this.y=a,this.z=s,this.w=u}get width(){return this.z}set width(n){this.z=n}get height(){return this.w}set height(n){this.w=n}set(n,a,s,u){return this.x=n,this.y=a,this.z=s,this.w=u,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this.w=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setW(n){return this.w=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this.w=n.w!==void 0?n.w:1,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this.w+=n.w,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this.w+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this.w=n.w+a.w,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this.w+=n.w*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this.w-=n.w,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this.w-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this.w=n.w-a.w,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this.w*=n.w,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this.w*=n,this}applyMatrix4(n){const a=this.x,s=this.y,u=this.z,f=this.w,h=n.elements;return this.x=h[0]*a+h[4]*s+h[8]*u+h[12]*f,this.y=h[1]*a+h[5]*s+h[9]*u+h[13]*f,this.z=h[2]*a+h[6]*s+h[10]*u+h[14]*f,this.w=h[3]*a+h[7]*s+h[11]*u+h[15]*f,this}divide(n){return this.x/=n.x,this.y/=n.y,this.z/=n.z,this.w/=n.w,this}divideScalar(n){return this.multiplyScalar(1/n)}setAxisAngleFromQuaternion(n){this.w=2*Math.acos(n.w);const a=Math.sqrt(1-n.w*n.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=n.x/a,this.y=n.y/a,this.z=n.z/a),this}setAxisAngleFromRotationMatrix(n){let a,s,u,f;const _=n.elements,g=_[0],v=_[4],m=_[8],x=_[1],M=_[5],b=_[9],R=_[2],y=_[6],S=_[10];if(Math.abs(v-x)<.01&&Math.abs(m-R)<.01&&Math.abs(b-y)<.01){if(Math.abs(v+x)<.1&&Math.abs(m+R)<.1&&Math.abs(b+y)<.1&&Math.abs(g+M+S-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;const P=(g+1)/2,U=(M+1)/2,V=(S+1)/2,H=(v+x)/4,O=(m+R)/4,Y=(b+y)/4;return P>U&&P>V?P<.01?(s=0,u=.707106781,f=.707106781):(s=Math.sqrt(P),u=H/s,f=O/s):U>V?U<.01?(s=.707106781,u=0,f=.707106781):(u=Math.sqrt(U),s=H/u,f=Y/u):V<.01?(s=.707106781,u=.707106781,f=0):(f=Math.sqrt(V),s=O/f,u=Y/f),this.set(s,u,f,a),this}let I=Math.sqrt((y-b)*(y-b)+(m-R)*(m-R)+(x-v)*(x-v));return Math.abs(I)<.001&&(I=1),this.x=(y-b)/I,this.y=(m-R)/I,this.z=(x-v)/I,this.w=Math.acos((g+M+S-1)/2),this}setFromMatrixPosition(n){const a=n.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this.w=Math.min(this.w,n.w),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this.w=Math.max(this.w,n.w),this}clamp(n,a){return this.x=Me(this.x,n.x,a.x),this.y=Me(this.y,n.y,a.y),this.z=Me(this.z,n.z,a.z),this.w=Me(this.w,n.w,a.w),this}clampScalar(n,a){return this.x=Me(this.x,n,a),this.y=Me(this.y,n,a),this.z=Me(this.z,n,a),this.w=Me(this.w,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Me(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z+this.w*n.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this.w+=(n.w-this.w)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this.z=n.z+(a.z-n.z)*s,this.w=n.w+(a.w-n.w)*s,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z&&n.w===this.w}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this.w=n[a+3],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n[a+3]=this.w,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this.w=n.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class iE extends eo{constructor(n=1,a=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},s),this.isRenderTarget=!0,this.width=n,this.height=a,this.depth=s.depth,this.scissor=new an(0,0,n,a),this.scissorTest=!1,this.viewport=new an(0,0,n,a);const u={width:n,height:a,depth:s.depth},f=new Wn(u);this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}_setTextureOptions(n={}){const a={minFilter:qi,generateMipmaps:!1,flipY:!1,internalFormat:null};n.mapping!==void 0&&(a.mapping=n.mapping),n.wrapS!==void 0&&(a.wrapS=n.wrapS),n.wrapT!==void 0&&(a.wrapT=n.wrapT),n.wrapR!==void 0&&(a.wrapR=n.wrapR),n.magFilter!==void 0&&(a.magFilter=n.magFilter),n.minFilter!==void 0&&(a.minFilter=n.minFilter),n.format!==void 0&&(a.format=n.format),n.type!==void 0&&(a.type=n.type),n.anisotropy!==void 0&&(a.anisotropy=n.anisotropy),n.colorSpace!==void 0&&(a.colorSpace=n.colorSpace),n.flipY!==void 0&&(a.flipY=n.flipY),n.generateMipmaps!==void 0&&(a.generateMipmaps=n.generateMipmaps),n.internalFormat!==void 0&&(a.internalFormat=n.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(a)}get texture(){return this.textures[0]}set texture(n){this.textures[0]=n}set depthTexture(n){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),n!==null&&(n.renderTarget=this),this._depthTexture=n}get depthTexture(){return this._depthTexture}setSize(n,a,s=1){if(this.width!==n||this.height!==a||this.depth!==s){this.width=n,this.height=a,this.depth=s;for(let u=0,f=this.textures.length;u<f;u++)this.textures[u].image.width=n,this.textures[u].image.height=a,this.textures[u].image.depth=s,this.textures[u].isArrayTexture=this.textures[u].image.depth>1;this.dispose()}this.viewport.set(0,0,n,a),this.scissor.set(0,0,n,a)}clone(){return new this.constructor().copy(this)}copy(n){this.width=n.width,this.height=n.height,this.depth=n.depth,this.scissor.copy(n.scissor),this.scissorTest=n.scissorTest,this.viewport.copy(n.viewport),this.textures.length=0;for(let a=0,s=n.textures.length;a<s;a++){this.textures[a]=n.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;const u=Object.assign({},n.textures[a].image);this.textures[a].source=new Tp(u)}return this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,n.depthTexture!==null&&(this.depthTexture=n.depthTexture.clone()),this.samples=n.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qr extends iE{constructor(n=1,a=1,s={}){super(n,a,s),this.isWebGLRenderTarget=!0}}class $0 extends Wn{constructor(n=null,a=1,s=1,u=1){super(null),this.isDataArrayTexture=!0,this.image={data:n,width:a,height:s,depth:u},this.magFilter=Di,this.minFilter=Di,this.wrapR=Hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(n){this.layerUpdates.add(n)}clearLayerUpdates(){this.layerUpdates.clear()}}class aE extends Wn{constructor(n=null,a=1,s=1,u=1){super(null),this.isData3DTexture=!0,this.image={data:n,width:a,height:s,depth:u},this.magFilter=Di,this.minFilter=Di,this.wrapR=Hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class hl{constructor(n=new ot(1/0,1/0,1/0),a=new ot(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=n,this.max=a}set(n,a){return this.min.copy(n),this.max.copy(a),this}setFromArray(n){this.makeEmpty();for(let a=0,s=n.length;a<s;a+=3)this.expandByPoint(Ti.fromArray(n,a));return this}setFromBufferAttribute(n){this.makeEmpty();for(let a=0,s=n.count;a<s;a++)this.expandByPoint(Ti.fromBufferAttribute(n,a));return this}setFromPoints(n){this.makeEmpty();for(let a=0,s=n.length;a<s;a++)this.expandByPoint(n[a]);return this}setFromCenterAndSize(n,a){const s=Ti.copy(a).multiplyScalar(.5);return this.min.copy(n).sub(s),this.max.copy(n).add(s),this}setFromObject(n,a=!1){return this.makeEmpty(),this.expandByObject(n,a)}clone(){return new this.constructor().copy(this)}copy(n){return this.min.copy(n.min),this.max.copy(n.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(n){return this.isEmpty()?n.set(0,0,0):n.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(n){return this.isEmpty()?n.set(0,0,0):n.subVectors(this.max,this.min)}expandByPoint(n){return this.min.min(n),this.max.max(n),this}expandByVector(n){return this.min.sub(n),this.max.add(n),this}expandByScalar(n){return this.min.addScalar(-n),this.max.addScalar(n),this}expandByObject(n,a=!1){n.updateWorldMatrix(!1,!1);const s=n.geometry;if(s!==void 0){const f=s.getAttribute("position");if(a===!0&&f!==void 0&&n.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)n.isMesh===!0?n.getVertexPosition(h,Ti):Ti.fromBufferAttribute(f,h),Ti.applyMatrix4(n.matrixWorld),this.expandByPoint(Ti);else n.boundingBox!==void 0?(n.boundingBox===null&&n.computeBoundingBox(),Bu.copy(n.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Bu.copy(s.boundingBox)),Bu.applyMatrix4(n.matrixWorld),this.union(Bu)}const u=n.children;for(let f=0,h=u.length;f<h;f++)this.expandByObject(u[f],a);return this}containsPoint(n){return n.x>=this.min.x&&n.x<=this.max.x&&n.y>=this.min.y&&n.y<=this.max.y&&n.z>=this.min.z&&n.z<=this.max.z}containsBox(n){return this.min.x<=n.min.x&&n.max.x<=this.max.x&&this.min.y<=n.min.y&&n.max.y<=this.max.y&&this.min.z<=n.min.z&&n.max.z<=this.max.z}getParameter(n,a){return a.set((n.x-this.min.x)/(this.max.x-this.min.x),(n.y-this.min.y)/(this.max.y-this.min.y),(n.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(n){return n.max.x>=this.min.x&&n.min.x<=this.max.x&&n.max.y>=this.min.y&&n.min.y<=this.max.y&&n.max.z>=this.min.z&&n.min.z<=this.max.z}intersectsSphere(n){return this.clampPoint(n.center,Ti),Ti.distanceToSquared(n.center)<=n.radius*n.radius}intersectsPlane(n){let a,s;return n.normal.x>0?(a=n.normal.x*this.min.x,s=n.normal.x*this.max.x):(a=n.normal.x*this.max.x,s=n.normal.x*this.min.x),n.normal.y>0?(a+=n.normal.y*this.min.y,s+=n.normal.y*this.max.y):(a+=n.normal.y*this.max.y,s+=n.normal.y*this.min.y),n.normal.z>0?(a+=n.normal.z*this.min.z,s+=n.normal.z*this.max.z):(a+=n.normal.z*this.max.z,s+=n.normal.z*this.min.z),a<=-n.constant&&s>=-n.constant}intersectsTriangle(n){if(this.isEmpty())return!1;this.getCenter(Qo),Fu.subVectors(this.max,Qo),zs.subVectors(n.a,Qo),Ps.subVectors(n.b,Qo),Is.subVectors(n.c,Qo),Za.subVectors(Ps,zs),ja.subVectors(Is,Ps),Dr.subVectors(zs,Is);let a=[0,-Za.z,Za.y,0,-ja.z,ja.y,0,-Dr.z,Dr.y,Za.z,0,-Za.x,ja.z,0,-ja.x,Dr.z,0,-Dr.x,-Za.y,Za.x,0,-ja.y,ja.x,0,-Dr.y,Dr.x,0];return!td(a,zs,Ps,Is,Fu)||(a=[1,0,0,0,1,0,0,0,1],!td(a,zs,Ps,Is,Fu))?!1:(Hu.crossVectors(Za,ja),a=[Hu.x,Hu.y,Hu.z],td(a,zs,Ps,Is,Fu))}clampPoint(n,a){return a.copy(n).clamp(this.min,this.max)}distanceToPoint(n){return this.clampPoint(n,Ti).distanceTo(n)}getBoundingSphere(n){return this.isEmpty()?n.makeEmpty():(this.getCenter(n.center),n.radius=this.getSize(Ti).length()*.5),n}intersect(n){return this.min.max(n.min),this.max.min(n.max),this.isEmpty()&&this.makeEmpty(),this}union(n){return this.min.min(n.min),this.max.max(n.max),this}applyMatrix4(n){return this.isEmpty()?this:(fa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(n),fa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(n),fa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(n),fa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(n),fa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(n),fa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(n),fa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(n),fa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(n),this.setFromPoints(fa),this)}translate(n){return this.min.add(n),this.max.add(n),this}equals(n){return n.min.equals(this.min)&&n.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(n){return this.min.fromArray(n.min),this.max.fromArray(n.max),this}}const fa=[new ot,new ot,new ot,new ot,new ot,new ot,new ot,new ot],Ti=new ot,Bu=new hl,zs=new ot,Ps=new ot,Is=new ot,Za=new ot,ja=new ot,Dr=new ot,Qo=new ot,Fu=new ot,Hu=new ot,Ur=new ot;function td(o,n,a,s,u){for(let f=0,h=o.length-3;f<=h;f+=3){Ur.fromArray(o,f);const d=u.x*Math.abs(Ur.x)+u.y*Math.abs(Ur.y)+u.z*Math.abs(Ur.z),_=n.dot(Ur),g=a.dot(Ur),v=s.dot(Ur);if(Math.max(-Math.max(_,g,v),Math.min(_,g,v))>d)return!1}return!0}const rE=new hl,Jo=new ot,ed=new ot;class Ap{constructor(n=new ot,a=-1){this.isSphere=!0,this.center=n,this.radius=a}set(n,a){return this.center.copy(n),this.radius=a,this}setFromPoints(n,a){const s=this.center;a!==void 0?s.copy(a):rE.setFromPoints(n).getCenter(s);let u=0;for(let f=0,h=n.length;f<h;f++)u=Math.max(u,s.distanceToSquared(n[f]));return this.radius=Math.sqrt(u),this}copy(n){return this.center.copy(n.center),this.radius=n.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(n){return n.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(n){return n.distanceTo(this.center)-this.radius}intersectsSphere(n){const a=this.radius+n.radius;return n.center.distanceToSquared(this.center)<=a*a}intersectsBox(n){return n.intersectsSphere(this)}intersectsPlane(n){return Math.abs(n.distanceToPoint(this.center))<=this.radius}clampPoint(n,a){const s=this.center.distanceToSquared(n);return a.copy(n),s>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(n){return this.isEmpty()?(n.makeEmpty(),n):(n.set(this.center,this.center),n.expandByScalar(this.radius),n)}applyMatrix4(n){return this.center.applyMatrix4(n),this.radius=this.radius*n.getMaxScaleOnAxis(),this}translate(n){return this.center.add(n),this}expandByPoint(n){if(this.isEmpty())return this.center.copy(n),this.radius=0,this;Jo.subVectors(n,this.center);const a=Jo.lengthSq();if(a>this.radius*this.radius){const s=Math.sqrt(a),u=(s-this.radius)*.5;this.center.addScaledVector(Jo,u/s),this.radius+=u}return this}union(n){return n.isEmpty()?this:this.isEmpty()?(this.copy(n),this):(this.center.equals(n.center)===!0?this.radius=Math.max(this.radius,n.radius):(ed.subVectors(n.center,this.center).setLength(n.radius),this.expandByPoint(Jo.copy(n.center).add(ed)),this.expandByPoint(Jo.copy(n.center).sub(ed))),this)}equals(n){return n.center.equals(this.center)&&n.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(n){return this.radius=n.radius,this.center.fromArray(n.center),this}}const ha=new ot,nd=new ot,Gu=new ot,Ka=new ot,id=new ot,Vu=new ot,ad=new ot;class sE{constructor(n=new ot,a=new ot(0,0,-1)){this.origin=n,this.direction=a}set(n,a){return this.origin.copy(n),this.direction.copy(a),this}copy(n){return this.origin.copy(n.origin),this.direction.copy(n.direction),this}at(n,a){return a.copy(this.origin).addScaledVector(this.direction,n)}lookAt(n){return this.direction.copy(n).sub(this.origin).normalize(),this}recast(n){return this.origin.copy(this.at(n,ha)),this}closestPointToPoint(n,a){a.subVectors(n,this.origin);const s=a.dot(this.direction);return s<0?a.copy(this.origin):a.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(n){return Math.sqrt(this.distanceSqToPoint(n))}distanceSqToPoint(n){const a=ha.subVectors(n,this.origin).dot(this.direction);return a<0?this.origin.distanceToSquared(n):(ha.copy(this.origin).addScaledVector(this.direction,a),ha.distanceToSquared(n))}distanceSqToSegment(n,a,s,u){nd.copy(n).add(a).multiplyScalar(.5),Gu.copy(a).sub(n).normalize(),Ka.copy(this.origin).sub(nd);const f=n.distanceTo(a)*.5,h=-this.direction.dot(Gu),d=Ka.dot(this.direction),_=-Ka.dot(Gu),g=Ka.lengthSq(),v=Math.abs(1-h*h);let m,x,M,b;if(v>0)if(m=h*_-d,x=h*d-_,b=f*v,m>=0)if(x>=-b)if(x<=b){const R=1/v;m*=R,x*=R,M=m*(m+h*x+2*d)+x*(h*m+x+2*_)+g}else x=f,m=Math.max(0,-(h*x+d)),M=-m*m+x*(x+2*_)+g;else x=-f,m=Math.max(0,-(h*x+d)),M=-m*m+x*(x+2*_)+g;else x<=-b?(m=Math.max(0,-(-h*f+d)),x=m>0?-f:Math.min(Math.max(-f,-_),f),M=-m*m+x*(x+2*_)+g):x<=b?(m=0,x=Math.min(Math.max(-f,-_),f),M=x*(x+2*_)+g):(m=Math.max(0,-(h*f+d)),x=m>0?f:Math.min(Math.max(-f,-_),f),M=-m*m+x*(x+2*_)+g);else x=h>0?-f:f,m=Math.max(0,-(h*x+d)),M=-m*m+x*(x+2*_)+g;return s&&s.copy(this.origin).addScaledVector(this.direction,m),u&&u.copy(nd).addScaledVector(Gu,x),M}intersectSphere(n,a){ha.subVectors(n.center,this.origin);const s=ha.dot(this.direction),u=ha.dot(ha)-s*s,f=n.radius*n.radius;if(u>f)return null;const h=Math.sqrt(f-u),d=s-h,_=s+h;return _<0?null:d<0?this.at(_,a):this.at(d,a)}intersectsSphere(n){return n.radius<0?!1:this.distanceSqToPoint(n.center)<=n.radius*n.radius}distanceToPlane(n){const a=n.normal.dot(this.direction);if(a===0)return n.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(n.normal)+n.constant)/a;return s>=0?s:null}intersectPlane(n,a){const s=this.distanceToPlane(n);return s===null?null:this.at(s,a)}intersectsPlane(n){const a=n.distanceToPoint(this.origin);return a===0||n.normal.dot(this.direction)*a<0}intersectBox(n,a){let s,u,f,h,d,_;const g=1/this.direction.x,v=1/this.direction.y,m=1/this.direction.z,x=this.origin;return g>=0?(s=(n.min.x-x.x)*g,u=(n.max.x-x.x)*g):(s=(n.max.x-x.x)*g,u=(n.min.x-x.x)*g),v>=0?(f=(n.min.y-x.y)*v,h=(n.max.y-x.y)*v):(f=(n.max.y-x.y)*v,h=(n.min.y-x.y)*v),s>h||f>u||((f>s||isNaN(s))&&(s=f),(h<u||isNaN(u))&&(u=h),m>=0?(d=(n.min.z-x.z)*m,_=(n.max.z-x.z)*m):(d=(n.max.z-x.z)*m,_=(n.min.z-x.z)*m),s>_||d>u)||((d>s||s!==s)&&(s=d),(_<u||u!==u)&&(u=_),u<0)?null:this.at(s>=0?s:u,a)}intersectsBox(n){return this.intersectBox(n,ha)!==null}intersectTriangle(n,a,s,u,f){id.subVectors(a,n),Vu.subVectors(s,n),ad.crossVectors(id,Vu);let h=this.direction.dot(ad),d;if(h>0){if(u)return null;d=1}else if(h<0)d=-1,h=-h;else return null;Ka.subVectors(this.origin,n);const _=d*this.direction.dot(Vu.crossVectors(Ka,Vu));if(_<0)return null;const g=d*this.direction.dot(id.cross(Ka));if(g<0||_+g>h)return null;const v=-d*Ka.dot(ad);return v<0?null:this.at(v/h,f)}applyMatrix4(n){return this.origin.applyMatrix4(n),this.direction.transformDirection(n),this}equals(n){return n.origin.equals(this.origin)&&n.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class sn{constructor(n,a,s,u,f,h,d,_,g,v,m,x,M,b,R,y){sn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],n!==void 0&&this.set(n,a,s,u,f,h,d,_,g,v,m,x,M,b,R,y)}set(n,a,s,u,f,h,d,_,g,v,m,x,M,b,R,y){const S=this.elements;return S[0]=n,S[4]=a,S[8]=s,S[12]=u,S[1]=f,S[5]=h,S[9]=d,S[13]=_,S[2]=g,S[6]=v,S[10]=m,S[14]=x,S[3]=M,S[7]=b,S[11]=R,S[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new sn().fromArray(this.elements)}copy(n){const a=this.elements,s=n.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],a[9]=s[9],a[10]=s[10],a[11]=s[11],a[12]=s[12],a[13]=s[13],a[14]=s[14],a[15]=s[15],this}copyPosition(n){const a=this.elements,s=n.elements;return a[12]=s[12],a[13]=s[13],a[14]=s[14],this}setFromMatrix3(n){const a=n.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(n,a,s){return n.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(n,a,s){return this.set(n.x,a.x,s.x,0,n.y,a.y,s.y,0,n.z,a.z,s.z,0,0,0,0,1),this}extractRotation(n){const a=this.elements,s=n.elements,u=1/Bs.setFromMatrixColumn(n,0).length(),f=1/Bs.setFromMatrixColumn(n,1).length(),h=1/Bs.setFromMatrixColumn(n,2).length();return a[0]=s[0]*u,a[1]=s[1]*u,a[2]=s[2]*u,a[3]=0,a[4]=s[4]*f,a[5]=s[5]*f,a[6]=s[6]*f,a[7]=0,a[8]=s[8]*h,a[9]=s[9]*h,a[10]=s[10]*h,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(n){const a=this.elements,s=n.x,u=n.y,f=n.z,h=Math.cos(s),d=Math.sin(s),_=Math.cos(u),g=Math.sin(u),v=Math.cos(f),m=Math.sin(f);if(n.order==="XYZ"){const x=h*v,M=h*m,b=d*v,R=d*m;a[0]=_*v,a[4]=-_*m,a[8]=g,a[1]=M+b*g,a[5]=x-R*g,a[9]=-d*_,a[2]=R-x*g,a[6]=b+M*g,a[10]=h*_}else if(n.order==="YXZ"){const x=_*v,M=_*m,b=g*v,R=g*m;a[0]=x+R*d,a[4]=b*d-M,a[8]=h*g,a[1]=h*m,a[5]=h*v,a[9]=-d,a[2]=M*d-b,a[6]=R+x*d,a[10]=h*_}else if(n.order==="ZXY"){const x=_*v,M=_*m,b=g*v,R=g*m;a[0]=x-R*d,a[4]=-h*m,a[8]=b+M*d,a[1]=M+b*d,a[5]=h*v,a[9]=R-x*d,a[2]=-h*g,a[6]=d,a[10]=h*_}else if(n.order==="ZYX"){const x=h*v,M=h*m,b=d*v,R=d*m;a[0]=_*v,a[4]=b*g-M,a[8]=x*g+R,a[1]=_*m,a[5]=R*g+x,a[9]=M*g-b,a[2]=-g,a[6]=d*_,a[10]=h*_}else if(n.order==="YZX"){const x=h*_,M=h*g,b=d*_,R=d*g;a[0]=_*v,a[4]=R-x*m,a[8]=b*m+M,a[1]=m,a[5]=h*v,a[9]=-d*v,a[2]=-g*v,a[6]=M*m+b,a[10]=x-R*m}else if(n.order==="XZY"){const x=h*_,M=h*g,b=d*_,R=d*g;a[0]=_*v,a[4]=-m,a[8]=g*v,a[1]=x*m+R,a[5]=h*v,a[9]=M*m-b,a[2]=b*m-M,a[6]=d*v,a[10]=R*m+x}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(n){return this.compose(oE,n,lE)}lookAt(n,a,s){const u=this.elements;return ii.subVectors(n,a),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),Qa.crossVectors(s,ii),Qa.lengthSq()===0&&(Math.abs(s.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),Qa.crossVectors(s,ii)),Qa.normalize(),Xu.crossVectors(ii,Qa),u[0]=Qa.x,u[4]=Xu.x,u[8]=ii.x,u[1]=Qa.y,u[5]=Xu.y,u[9]=ii.y,u[2]=Qa.z,u[6]=Xu.z,u[10]=ii.z,this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){const s=n.elements,u=a.elements,f=this.elements,h=s[0],d=s[4],_=s[8],g=s[12],v=s[1],m=s[5],x=s[9],M=s[13],b=s[2],R=s[6],y=s[10],S=s[14],I=s[3],P=s[7],U=s[11],V=s[15],H=u[0],O=u[4],Y=u[8],w=u[12],C=u[1],G=u[5],it=u[9],ut=u[13],gt=u[2],lt=u[6],W=u[10],at=u[14],j=u[3],_t=u[7],St=u[11],Ht=u[15];return f[0]=h*H+d*C+_*gt+g*j,f[4]=h*O+d*G+_*lt+g*_t,f[8]=h*Y+d*it+_*W+g*St,f[12]=h*w+d*ut+_*at+g*Ht,f[1]=v*H+m*C+x*gt+M*j,f[5]=v*O+m*G+x*lt+M*_t,f[9]=v*Y+m*it+x*W+M*St,f[13]=v*w+m*ut+x*at+M*Ht,f[2]=b*H+R*C+y*gt+S*j,f[6]=b*O+R*G+y*lt+S*_t,f[10]=b*Y+R*it+y*W+S*St,f[14]=b*w+R*ut+y*at+S*Ht,f[3]=I*H+P*C+U*gt+V*j,f[7]=I*O+P*G+U*lt+V*_t,f[11]=I*Y+P*it+U*W+V*St,f[15]=I*w+P*ut+U*at+V*Ht,this}multiplyScalar(n){const a=this.elements;return a[0]*=n,a[4]*=n,a[8]*=n,a[12]*=n,a[1]*=n,a[5]*=n,a[9]*=n,a[13]*=n,a[2]*=n,a[6]*=n,a[10]*=n,a[14]*=n,a[3]*=n,a[7]*=n,a[11]*=n,a[15]*=n,this}determinant(){const n=this.elements,a=n[0],s=n[4],u=n[8],f=n[12],h=n[1],d=n[5],_=n[9],g=n[13],v=n[2],m=n[6],x=n[10],M=n[14],b=n[3],R=n[7],y=n[11],S=n[15];return b*(+f*_*m-u*g*m-f*d*x+s*g*x+u*d*M-s*_*M)+R*(+a*_*M-a*g*x+f*h*x-u*h*M+u*g*v-f*_*v)+y*(+a*g*m-a*d*M-f*h*m+s*h*M+f*d*v-s*g*v)+S*(-u*d*v-a*_*m+a*d*x+u*h*m-s*h*x+s*_*v)}transpose(){const n=this.elements;let a;return a=n[1],n[1]=n[4],n[4]=a,a=n[2],n[2]=n[8],n[8]=a,a=n[6],n[6]=n[9],n[9]=a,a=n[3],n[3]=n[12],n[12]=a,a=n[7],n[7]=n[13],n[13]=a,a=n[11],n[11]=n[14],n[14]=a,this}setPosition(n,a,s){const u=this.elements;return n.isVector3?(u[12]=n.x,u[13]=n.y,u[14]=n.z):(u[12]=n,u[13]=a,u[14]=s),this}invert(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],h=n[4],d=n[5],_=n[6],g=n[7],v=n[8],m=n[9],x=n[10],M=n[11],b=n[12],R=n[13],y=n[14],S=n[15],I=m*y*g-R*x*g+R*_*M-d*y*M-m*_*S+d*x*S,P=b*x*g-v*y*g-b*_*M+h*y*M+v*_*S-h*x*S,U=v*R*g-b*m*g+b*d*M-h*R*M-v*d*S+h*m*S,V=b*m*_-v*R*_-b*d*x+h*R*x+v*d*y-h*m*y,H=a*I+s*P+u*U+f*V;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/H;return n[0]=I*O,n[1]=(R*x*f-m*y*f-R*u*M+s*y*M+m*u*S-s*x*S)*O,n[2]=(d*y*f-R*_*f+R*u*g-s*y*g-d*u*S+s*_*S)*O,n[3]=(m*_*f-d*x*f-m*u*g+s*x*g+d*u*M-s*_*M)*O,n[4]=P*O,n[5]=(v*y*f-b*x*f+b*u*M-a*y*M-v*u*S+a*x*S)*O,n[6]=(b*_*f-h*y*f-b*u*g+a*y*g+h*u*S-a*_*S)*O,n[7]=(h*x*f-v*_*f+v*u*g-a*x*g-h*u*M+a*_*M)*O,n[8]=U*O,n[9]=(b*m*f-v*R*f-b*s*M+a*R*M+v*s*S-a*m*S)*O,n[10]=(h*R*f-b*d*f+b*s*g-a*R*g-h*s*S+a*d*S)*O,n[11]=(v*d*f-h*m*f-v*s*g+a*m*g+h*s*M-a*d*M)*O,n[12]=V*O,n[13]=(v*R*u-b*m*u+b*s*x-a*R*x-v*s*y+a*m*y)*O,n[14]=(b*d*u-h*R*u-b*s*_+a*R*_+h*s*y-a*d*y)*O,n[15]=(h*m*u-v*d*u+v*s*_-a*m*_-h*s*x+a*d*x)*O,this}scale(n){const a=this.elements,s=n.x,u=n.y,f=n.z;return a[0]*=s,a[4]*=u,a[8]*=f,a[1]*=s,a[5]*=u,a[9]*=f,a[2]*=s,a[6]*=u,a[10]*=f,a[3]*=s,a[7]*=u,a[11]*=f,this}getMaxScaleOnAxis(){const n=this.elements,a=n[0]*n[0]+n[1]*n[1]+n[2]*n[2],s=n[4]*n[4]+n[5]*n[5]+n[6]*n[6],u=n[8]*n[8]+n[9]*n[9]+n[10]*n[10];return Math.sqrt(Math.max(a,s,u))}makeTranslation(n,a,s){return n.isVector3?this.set(1,0,0,n.x,0,1,0,n.y,0,0,1,n.z,0,0,0,1):this.set(1,0,0,n,0,1,0,a,0,0,1,s,0,0,0,1),this}makeRotationX(n){const a=Math.cos(n),s=Math.sin(n);return this.set(1,0,0,0,0,a,-s,0,0,s,a,0,0,0,0,1),this}makeRotationY(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,0,s,0,0,1,0,0,-s,0,a,0,0,0,0,1),this}makeRotationZ(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,-s,0,0,s,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(n,a){const s=Math.cos(a),u=Math.sin(a),f=1-s,h=n.x,d=n.y,_=n.z,g=f*h,v=f*d;return this.set(g*h+s,g*d-u*_,g*_+u*d,0,g*d+u*_,v*d+s,v*_-u*h,0,g*_-u*d,v*_+u*h,f*_*_+s,0,0,0,0,1),this}makeScale(n,a,s){return this.set(n,0,0,0,0,a,0,0,0,0,s,0,0,0,0,1),this}makeShear(n,a,s,u,f,h){return this.set(1,s,f,0,n,1,h,0,a,u,1,0,0,0,0,1),this}compose(n,a,s){const u=this.elements,f=a._x,h=a._y,d=a._z,_=a._w,g=f+f,v=h+h,m=d+d,x=f*g,M=f*v,b=f*m,R=h*v,y=h*m,S=d*m,I=_*g,P=_*v,U=_*m,V=s.x,H=s.y,O=s.z;return u[0]=(1-(R+S))*V,u[1]=(M+U)*V,u[2]=(b-P)*V,u[3]=0,u[4]=(M-U)*H,u[5]=(1-(x+S))*H,u[6]=(y+I)*H,u[7]=0,u[8]=(b+P)*O,u[9]=(y-I)*O,u[10]=(1-(x+R))*O,u[11]=0,u[12]=n.x,u[13]=n.y,u[14]=n.z,u[15]=1,this}decompose(n,a,s){const u=this.elements;let f=Bs.set(u[0],u[1],u[2]).length();const h=Bs.set(u[4],u[5],u[6]).length(),d=Bs.set(u[8],u[9],u[10]).length();this.determinant()<0&&(f=-f),n.x=u[12],n.y=u[13],n.z=u[14],Ai.copy(this);const g=1/f,v=1/h,m=1/d;return Ai.elements[0]*=g,Ai.elements[1]*=g,Ai.elements[2]*=g,Ai.elements[4]*=v,Ai.elements[5]*=v,Ai.elements[6]*=v,Ai.elements[8]*=m,Ai.elements[9]*=m,Ai.elements[10]*=m,a.setFromRotationMatrix(Ai),s.x=f,s.y=h,s.z=d,this}makePerspective(n,a,s,u,f,h,d=Yi,_=!1){const g=this.elements,v=2*f/(a-n),m=2*f/(s-u),x=(a+n)/(a-n),M=(s+u)/(s-u);let b,R;if(_)b=f/(h-f),R=h*f/(h-f);else if(d===Yi)b=-(h+f)/(h-f),R=-2*h*f/(h-f);else if(d===cc)b=-h/(h-f),R=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return g[0]=v,g[4]=0,g[8]=x,g[12]=0,g[1]=0,g[5]=m,g[9]=M,g[13]=0,g[2]=0,g[6]=0,g[10]=b,g[14]=R,g[3]=0,g[7]=0,g[11]=-1,g[15]=0,this}makeOrthographic(n,a,s,u,f,h,d=Yi,_=!1){const g=this.elements,v=2/(a-n),m=2/(s-u),x=-(a+n)/(a-n),M=-(s+u)/(s-u);let b,R;if(_)b=1/(h-f),R=h/(h-f);else if(d===Yi)b=-2/(h-f),R=-(h+f)/(h-f);else if(d===cc)b=-1/(h-f),R=-f/(h-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return g[0]=v,g[4]=0,g[8]=0,g[12]=x,g[1]=0,g[5]=m,g[9]=0,g[13]=M,g[2]=0,g[6]=0,g[10]=b,g[14]=R,g[3]=0,g[7]=0,g[11]=0,g[15]=1,this}equals(n){const a=this.elements,s=n.elements;for(let u=0;u<16;u++)if(a[u]!==s[u])return!1;return!0}fromArray(n,a=0){for(let s=0;s<16;s++)this.elements[s]=n[s+a];return this}toArray(n=[],a=0){const s=this.elements;return n[a]=s[0],n[a+1]=s[1],n[a+2]=s[2],n[a+3]=s[3],n[a+4]=s[4],n[a+5]=s[5],n[a+6]=s[6],n[a+7]=s[7],n[a+8]=s[8],n[a+9]=s[9],n[a+10]=s[10],n[a+11]=s[11],n[a+12]=s[12],n[a+13]=s[13],n[a+14]=s[14],n[a+15]=s[15],n}}const Bs=new ot,Ai=new sn,oE=new ot(0,0,0),lE=new ot(1,1,1),Qa=new ot,Xu=new ot,ii=new ot,Jv=new sn,$v=new fl;class Zi{constructor(n=0,a=0,s=0,u=Zi.DEFAULT_ORDER){this.isEuler=!0,this._x=n,this._y=a,this._z=s,this._order=u}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get order(){return this._order}set order(n){this._order=n,this._onChangeCallback()}set(n,a,s,u=this._order){return this._x=n,this._y=a,this._z=s,this._order=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(n){return this._x=n._x,this._y=n._y,this._z=n._z,this._order=n._order,this._onChangeCallback(),this}setFromRotationMatrix(n,a=this._order,s=!0){const u=n.elements,f=u[0],h=u[4],d=u[8],_=u[1],g=u[5],v=u[9],m=u[2],x=u[6],M=u[10];switch(a){case"XYZ":this._y=Math.asin(Me(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(x,g),this._z=0);break;case"YXZ":this._x=Math.asin(-Me(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(_,g)):(this._y=Math.atan2(-m,f),this._z=0);break;case"ZXY":this._x=Math.asin(Me(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-m,M),this._z=Math.atan2(-h,g)):(this._y=0,this._z=Math.atan2(_,f));break;case"ZYX":this._y=Math.asin(-Me(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(x,M),this._z=Math.atan2(_,f)):(this._x=0,this._z=Math.atan2(-h,g));break;case"YZX":this._z=Math.asin(Me(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(-v,g),this._y=Math.atan2(-m,f)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-Me(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(x,g),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-v,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,s===!0&&this._onChangeCallback(),this}setFromQuaternion(n,a,s){return Jv.makeRotationFromQuaternion(n),this.setFromRotationMatrix(Jv,a,s)}setFromVector3(n,a=this._order){return this.set(n.x,n.y,n.z,a)}reorder(n){return $v.setFromEuler(this),this.setFromQuaternion($v,n)}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._order===this._order}fromArray(n){return this._x=n[0],this._y=n[1],this._z=n[2],n[3]!==void 0&&(this._order=n[3]),this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._order,n}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Zi.DEFAULT_ORDER="XYZ";class tS{constructor(){this.mask=1}set(n){this.mask=(1<<n|0)>>>0}enable(n){this.mask|=1<<n|0}enableAll(){this.mask=-1}toggle(n){this.mask^=1<<n|0}disable(n){this.mask&=~(1<<n|0)}disableAll(){this.mask=0}test(n){return(this.mask&n.mask)!==0}isEnabled(n){return(this.mask&(1<<n|0))!==0}}let uE=0;const t0=new ot,Fs=new fl,da=new sn,qu=new ot,$o=new ot,cE=new ot,fE=new fl,e0=new ot(1,0,0),n0=new ot(0,1,0),i0=new ot(0,0,1),a0={type:"added"},hE={type:"removed"},Hs={type:"childadded",child:null},rd={type:"childremoved",child:null};class Cn extends eo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uE++}),this.uuid=cl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Cn.DEFAULT_UP.clone();const n=new ot,a=new Zi,s=new fl,u=new ot(1,1,1);function f(){s.setFromEuler(a,!1)}function h(){a.setFromQuaternion(s,void 0,!1)}a._onChange(f),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:n},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:u},modelViewMatrix:{value:new sn},normalMatrix:{value:new he}}),this.matrix=new sn,this.matrixWorld=new sn,this.matrixAutoUpdate=Cn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tS,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(n){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(n),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(n){return this.quaternion.premultiply(n),this}setRotationFromAxisAngle(n,a){this.quaternion.setFromAxisAngle(n,a)}setRotationFromEuler(n){this.quaternion.setFromEuler(n,!0)}setRotationFromMatrix(n){this.quaternion.setFromRotationMatrix(n)}setRotationFromQuaternion(n){this.quaternion.copy(n)}rotateOnAxis(n,a){return Fs.setFromAxisAngle(n,a),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(n,a){return Fs.setFromAxisAngle(n,a),this.quaternion.premultiply(Fs),this}rotateX(n){return this.rotateOnAxis(e0,n)}rotateY(n){return this.rotateOnAxis(n0,n)}rotateZ(n){return this.rotateOnAxis(i0,n)}translateOnAxis(n,a){return t0.copy(n).applyQuaternion(this.quaternion),this.position.add(t0.multiplyScalar(a)),this}translateX(n){return this.translateOnAxis(e0,n)}translateY(n){return this.translateOnAxis(n0,n)}translateZ(n){return this.translateOnAxis(i0,n)}localToWorld(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(this.matrixWorld)}worldToLocal(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(da.copy(this.matrixWorld).invert())}lookAt(n,a,s){n.isVector3?qu.copy(n):qu.set(n,a,s);const u=this.parent;this.updateWorldMatrix(!0,!1),$o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?da.lookAt($o,qu,this.up):da.lookAt(qu,$o,this.up),this.quaternion.setFromRotationMatrix(da),u&&(da.extractRotation(u.matrixWorld),Fs.setFromRotationMatrix(da),this.quaternion.premultiply(Fs.invert()))}add(n){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return n===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",n),this):(n&&n.isObject3D?(n.removeFromParent(),n.parent=this,this.children.push(n),n.dispatchEvent(a0),Hs.child=n,this.dispatchEvent(Hs),Hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",n),this)}remove(n){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const a=this.children.indexOf(n);return a!==-1&&(n.parent=null,this.children.splice(a,1),n.dispatchEvent(hE),rd.child=n,this.dispatchEvent(rd),rd.child=null),this}removeFromParent(){const n=this.parent;return n!==null&&n.remove(this),this}clear(){return this.remove(...this.children)}attach(n){return this.updateWorldMatrix(!0,!1),da.copy(this.matrixWorld).invert(),n.parent!==null&&(n.parent.updateWorldMatrix(!0,!1),da.multiply(n.parent.matrixWorld)),n.applyMatrix4(da),n.removeFromParent(),n.parent=this,this.children.push(n),n.updateWorldMatrix(!1,!0),n.dispatchEvent(a0),Hs.child=n,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(n){return this.getObjectByProperty("id",n)}getObjectByName(n){return this.getObjectByProperty("name",n)}getObjectByProperty(n,a){if(this[n]===a)return this;for(let s=0,u=this.children.length;s<u;s++){const h=this.children[s].getObjectByProperty(n,a);if(h!==void 0)return h}}getObjectsByProperty(n,a,s=[]){this[n]===a&&s.push(this);const u=this.children;for(let f=0,h=u.length;f<h;f++)u[f].getObjectsByProperty(n,a,s);return s}getWorldPosition(n){return this.updateWorldMatrix(!0,!1),n.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,n,cE),n}getWorldScale(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,fE,n),n}getWorldDirection(n){this.updateWorldMatrix(!0,!1);const a=this.matrixWorld.elements;return n.set(a[8],a[9],a[10]).normalize()}raycast(){}traverse(n){n(this);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].traverse(n)}traverseVisible(n){if(this.visible===!1)return;n(this);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].traverseVisible(n)}traverseAncestors(n){const a=this.parent;a!==null&&(n(a),a.traverseAncestors(n))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(n){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].updateMatrixWorld(n)}updateWorldMatrix(n,a){const s=this.parent;if(n===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),a===!0){const u=this.children;for(let f=0,h=u.length;f<h;f++)u[f].updateWorldMatrix(!1,!0)}}toJSON(n){const a=n===void 0||typeof n=="string",s={};a&&(n={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const u={};u.uuid=this.uuid,u.type=this.type,this.name!==""&&(u.name=this.name),this.castShadow===!0&&(u.castShadow=!0),this.receiveShadow===!0&&(u.receiveShadow=!0),this.visible===!1&&(u.visible=!1),this.frustumCulled===!1&&(u.frustumCulled=!1),this.renderOrder!==0&&(u.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(u.userData=this.userData),u.layers=this.layers.mask,u.matrix=this.matrix.toArray(),u.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(u.matrixAutoUpdate=!1),this.isInstancedMesh&&(u.type="InstancedMesh",u.count=this.count,u.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(u.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(u.type="BatchedMesh",u.perObjectFrustumCulled=this.perObjectFrustumCulled,u.sortObjects=this.sortObjects,u.drawRanges=this._drawRanges,u.reservedRanges=this._reservedRanges,u.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),u.instanceInfo=this._instanceInfo.map(d=>({...d})),u.availableInstanceIds=this._availableInstanceIds.slice(),u.availableGeometryIds=this._availableGeometryIds.slice(),u.nextIndexStart=this._nextIndexStart,u.nextVertexStart=this._nextVertexStart,u.geometryCount=this._geometryCount,u.maxInstanceCount=this._maxInstanceCount,u.maxVertexCount=this._maxVertexCount,u.maxIndexCount=this._maxIndexCount,u.geometryInitialized=this._geometryInitialized,u.matricesTexture=this._matricesTexture.toJSON(n),u.indirectTexture=this._indirectTexture.toJSON(n),this._colorsTexture!==null&&(u.colorsTexture=this._colorsTexture.toJSON(n)),this.boundingSphere!==null&&(u.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(u.boundingBox=this.boundingBox.toJSON()));function f(d,_){return d[_.uuid]===void 0&&(d[_.uuid]=_.toJSON(n)),_.uuid}if(this.isScene)this.background&&(this.background.isColor?u.background=this.background.toJSON():this.background.isTexture&&(u.background=this.background.toJSON(n).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(u.environment=this.environment.toJSON(n).uuid);else if(this.isMesh||this.isLine||this.isPoints){u.geometry=f(n.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const _=d.shapes;if(Array.isArray(_))for(let g=0,v=_.length;g<v;g++){const m=_[g];f(n.shapes,m)}else f(n.shapes,_)}}if(this.isSkinnedMesh&&(u.bindMode=this.bindMode,u.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(n.skeletons,this.skeleton),u.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let _=0,g=this.material.length;_<g;_++)d.push(f(n.materials,this.material[_]));u.material=d}else u.material=f(n.materials,this.material);if(this.children.length>0){u.children=[];for(let d=0;d<this.children.length;d++)u.children.push(this.children[d].toJSON(n).object)}if(this.animations.length>0){u.animations=[];for(let d=0;d<this.animations.length;d++){const _=this.animations[d];u.animations.push(f(n.animations,_))}}if(a){const d=h(n.geometries),_=h(n.materials),g=h(n.textures),v=h(n.images),m=h(n.shapes),x=h(n.skeletons),M=h(n.animations),b=h(n.nodes);d.length>0&&(s.geometries=d),_.length>0&&(s.materials=_),g.length>0&&(s.textures=g),v.length>0&&(s.images=v),m.length>0&&(s.shapes=m),x.length>0&&(s.skeletons=x),M.length>0&&(s.animations=M),b.length>0&&(s.nodes=b)}return s.object=u,s;function h(d){const _=[];for(const g in d){const v=d[g];delete v.metadata,_.push(v)}return _}}clone(n){return new this.constructor().copy(this,n)}copy(n,a=!0){if(this.name=n.name,this.up.copy(n.up),this.position.copy(n.position),this.rotation.order=n.rotation.order,this.quaternion.copy(n.quaternion),this.scale.copy(n.scale),this.matrix.copy(n.matrix),this.matrixWorld.copy(n.matrixWorld),this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrixWorldAutoUpdate=n.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=n.matrixWorldNeedsUpdate,this.layers.mask=n.layers.mask,this.visible=n.visible,this.castShadow=n.castShadow,this.receiveShadow=n.receiveShadow,this.frustumCulled=n.frustumCulled,this.renderOrder=n.renderOrder,this.animations=n.animations.slice(),this.userData=JSON.parse(JSON.stringify(n.userData)),a===!0)for(let s=0;s<n.children.length;s++){const u=n.children[s];this.add(u.clone())}return this}}Cn.DEFAULT_UP=new ot(0,1,0);Cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const bi=new ot,pa=new ot,sd=new ot,ma=new ot,Gs=new ot,Vs=new ot,r0=new ot,od=new ot,ld=new ot,ud=new ot,cd=new an,fd=new an,hd=new an;class Ri{constructor(n=new ot,a=new ot,s=new ot){this.a=n,this.b=a,this.c=s}static getNormal(n,a,s,u){u.subVectors(s,a),bi.subVectors(n,a),u.cross(bi);const f=u.lengthSq();return f>0?u.multiplyScalar(1/Math.sqrt(f)):u.set(0,0,0)}static getBarycoord(n,a,s,u,f){bi.subVectors(u,a),pa.subVectors(s,a),sd.subVectors(n,a);const h=bi.dot(bi),d=bi.dot(pa),_=bi.dot(sd),g=pa.dot(pa),v=pa.dot(sd),m=h*g-d*d;if(m===0)return f.set(0,0,0),null;const x=1/m,M=(g*_-d*v)*x,b=(h*v-d*_)*x;return f.set(1-M-b,b,M)}static containsPoint(n,a,s,u){return this.getBarycoord(n,a,s,u,ma)===null?!1:ma.x>=0&&ma.y>=0&&ma.x+ma.y<=1}static getInterpolation(n,a,s,u,f,h,d,_){return this.getBarycoord(n,a,s,u,ma)===null?(_.x=0,_.y=0,"z"in _&&(_.z=0),"w"in _&&(_.w=0),null):(_.setScalar(0),_.addScaledVector(f,ma.x),_.addScaledVector(h,ma.y),_.addScaledVector(d,ma.z),_)}static getInterpolatedAttribute(n,a,s,u,f,h){return cd.setScalar(0),fd.setScalar(0),hd.setScalar(0),cd.fromBufferAttribute(n,a),fd.fromBufferAttribute(n,s),hd.fromBufferAttribute(n,u),h.setScalar(0),h.addScaledVector(cd,f.x),h.addScaledVector(fd,f.y),h.addScaledVector(hd,f.z),h}static isFrontFacing(n,a,s,u){return bi.subVectors(s,a),pa.subVectors(n,a),bi.cross(pa).dot(u)<0}set(n,a,s){return this.a.copy(n),this.b.copy(a),this.c.copy(s),this}setFromPointsAndIndices(n,a,s,u){return this.a.copy(n[a]),this.b.copy(n[s]),this.c.copy(n[u]),this}setFromAttributeAndIndices(n,a,s,u){return this.a.fromBufferAttribute(n,a),this.b.fromBufferAttribute(n,s),this.c.fromBufferAttribute(n,u),this}clone(){return new this.constructor().copy(this)}copy(n){return this.a.copy(n.a),this.b.copy(n.b),this.c.copy(n.c),this}getArea(){return bi.subVectors(this.c,this.b),pa.subVectors(this.a,this.b),bi.cross(pa).length()*.5}getMidpoint(n){return n.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(n){return Ri.getNormal(this.a,this.b,this.c,n)}getPlane(n){return n.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(n,a){return Ri.getBarycoord(n,this.a,this.b,this.c,a)}getInterpolation(n,a,s,u,f){return Ri.getInterpolation(n,this.a,this.b,this.c,a,s,u,f)}containsPoint(n){return Ri.containsPoint(n,this.a,this.b,this.c)}isFrontFacing(n){return Ri.isFrontFacing(this.a,this.b,this.c,n)}intersectsBox(n){return n.intersectsTriangle(this)}closestPointToPoint(n,a){const s=this.a,u=this.b,f=this.c;let h,d;Gs.subVectors(u,s),Vs.subVectors(f,s),od.subVectors(n,s);const _=Gs.dot(od),g=Vs.dot(od);if(_<=0&&g<=0)return a.copy(s);ld.subVectors(n,u);const v=Gs.dot(ld),m=Vs.dot(ld);if(v>=0&&m<=v)return a.copy(u);const x=_*m-v*g;if(x<=0&&_>=0&&v<=0)return h=_/(_-v),a.copy(s).addScaledVector(Gs,h);ud.subVectors(n,f);const M=Gs.dot(ud),b=Vs.dot(ud);if(b>=0&&M<=b)return a.copy(f);const R=M*g-_*b;if(R<=0&&g>=0&&b<=0)return d=g/(g-b),a.copy(s).addScaledVector(Vs,d);const y=v*b-M*m;if(y<=0&&m-v>=0&&M-b>=0)return r0.subVectors(f,u),d=(m-v)/(m-v+(M-b)),a.copy(u).addScaledVector(r0,d);const S=1/(y+R+x);return h=R*S,d=x*S,a.copy(s).addScaledVector(Gs,h).addScaledVector(Vs,d)}equals(n){return n.a.equals(this.a)&&n.b.equals(this.b)&&n.c.equals(this.c)}}const eS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ja={h:0,s:0,l:0},Yu={h:0,s:0,l:0};function dd(o,n,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?o+(n-o)*6*a:a<1/2?n:a<2/3?o+(n-o)*6*(2/3-a):o}class we{constructor(n,a,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(n,a,s)}set(n,a,s){if(a===void 0&&s===void 0){const u=n;u&&u.isColor?this.copy(u):typeof u=="number"?this.setHex(u):typeof u=="string"&&this.setStyle(u)}else this.setRGB(n,a,s);return this}setScalar(n){return this.r=n,this.g=n,this.b=n,this}setHex(n,a=gi){return n=Math.floor(n),this.r=(n>>16&255)/255,this.g=(n>>8&255)/255,this.b=(n&255)/255,Ce.colorSpaceToWorking(this,a),this}setRGB(n,a,s,u=Ce.workingColorSpace){return this.r=n,this.g=a,this.b=s,Ce.colorSpaceToWorking(this,u),this}setHSL(n,a,s,u=Ce.workingColorSpace){if(n=KM(n,1),a=Me(a,0,1),s=Me(s,0,1),a===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+a):s+a-s*a,h=2*s-f;this.r=dd(h,f,n+1/3),this.g=dd(h,f,n),this.b=dd(h,f,n-1/3)}return Ce.colorSpaceToWorking(this,u),this}setStyle(n,a=gi){function s(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+n+" will be ignored.")}let u;if(u=/^(\w+)\(([^\)]*)\)/.exec(n)){let f;const h=u[1],d=u[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,a);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,a);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,a);break;default:console.warn("THREE.Color: Unknown color model "+n)}}else if(u=/^\#([A-Fa-f\d]+)$/.exec(n)){const f=u[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,a);if(h===6)return this.setHex(parseInt(f,16),a);console.warn("THREE.Color: Invalid hex color "+n)}else if(n&&n.length>0)return this.setColorName(n,a);return this}setColorName(n,a=gi){const s=eS[n.toLowerCase()];return s!==void 0?this.setHex(s,a):console.warn("THREE.Color: Unknown color "+n),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(n){return this.r=n.r,this.g=n.g,this.b=n.b,this}copySRGBToLinear(n){return this.r=Sa(n.r),this.g=Sa(n.g),this.b=Sa(n.b),this}copyLinearToSRGB(n){return this.r=js(n.r),this.g=js(n.g),this.b=js(n.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(n=gi){return Ce.workingToColorSpace(Ln.copy(this),n),Math.round(Me(Ln.r*255,0,255))*65536+Math.round(Me(Ln.g*255,0,255))*256+Math.round(Me(Ln.b*255,0,255))}getHexString(n=gi){return("000000"+this.getHex(n).toString(16)).slice(-6)}getHSL(n,a=Ce.workingColorSpace){Ce.workingToColorSpace(Ln.copy(this),a);const s=Ln.r,u=Ln.g,f=Ln.b,h=Math.max(s,u,f),d=Math.min(s,u,f);let _,g;const v=(d+h)/2;if(d===h)_=0,g=0;else{const m=h-d;switch(g=v<=.5?m/(h+d):m/(2-h-d),h){case s:_=(u-f)/m+(u<f?6:0);break;case u:_=(f-s)/m+2;break;case f:_=(s-u)/m+4;break}_/=6}return n.h=_,n.s=g,n.l=v,n}getRGB(n,a=Ce.workingColorSpace){return Ce.workingToColorSpace(Ln.copy(this),a),n.r=Ln.r,n.g=Ln.g,n.b=Ln.b,n}getStyle(n=gi){Ce.workingToColorSpace(Ln.copy(this),n);const a=Ln.r,s=Ln.g,u=Ln.b;return n!==gi?`color(${n} ${a.toFixed(3)} ${s.toFixed(3)} ${u.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(s*255)},${Math.round(u*255)})`}offsetHSL(n,a,s){return this.getHSL(Ja),this.setHSL(Ja.h+n,Ja.s+a,Ja.l+s)}add(n){return this.r+=n.r,this.g+=n.g,this.b+=n.b,this}addColors(n,a){return this.r=n.r+a.r,this.g=n.g+a.g,this.b=n.b+a.b,this}addScalar(n){return this.r+=n,this.g+=n,this.b+=n,this}sub(n){return this.r=Math.max(0,this.r-n.r),this.g=Math.max(0,this.g-n.g),this.b=Math.max(0,this.b-n.b),this}multiply(n){return this.r*=n.r,this.g*=n.g,this.b*=n.b,this}multiplyScalar(n){return this.r*=n,this.g*=n,this.b*=n,this}lerp(n,a){return this.r+=(n.r-this.r)*a,this.g+=(n.g-this.g)*a,this.b+=(n.b-this.b)*a,this}lerpColors(n,a,s){return this.r=n.r+(a.r-n.r)*s,this.g=n.g+(a.g-n.g)*s,this.b=n.b+(a.b-n.b)*s,this}lerpHSL(n,a){this.getHSL(Ja),n.getHSL(Yu);const s=jh(Ja.h,Yu.h,a),u=jh(Ja.s,Yu.s,a),f=jh(Ja.l,Yu.l,a);return this.setHSL(s,u,f),this}setFromVector3(n){return this.r=n.x,this.g=n.y,this.b=n.z,this}applyMatrix3(n){const a=this.r,s=this.g,u=this.b,f=n.elements;return this.r=f[0]*a+f[3]*s+f[6]*u,this.g=f[1]*a+f[4]*s+f[7]*u,this.b=f[2]*a+f[5]*s+f[8]*u,this}equals(n){return n.r===this.r&&n.g===this.g&&n.b===this.b}fromArray(n,a=0){return this.r=n[a],this.g=n[a+1],this.b=n[a+2],this}toArray(n=[],a=0){return n[a]=this.r,n[a+1]=this.g,n[a+2]=this.b,n}fromBufferAttribute(n,a){return this.r=n.getX(a),this.g=n.getY(a),this.b=n.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ln=new we;we.NAMES=eS;let dE=0;class dl extends eo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dE++}),this.uuid=cl(),this.name="",this.type="Material",this.blending=Zs,this.side=ar,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ad,this.blendDst=bd,this.blendEquation=Br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ls,this.stencilZFail=Ls,this.stencilZPass=Ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(n){this._alphaTest>0!=n>0&&this.version++,this._alphaTest=n}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(n){if(n!==void 0)for(const a in n){const s=n[a];if(s===void 0){console.warn(`THREE.Material: parameter '${a}' has value of undefined.`);continue}const u=this[a];if(u===void 0){console.warn(`THREE.Material: '${a}' is not a property of THREE.${this.type}.`);continue}u&&u.isColor?u.set(s):u&&u.isVector3&&s&&s.isVector3?u.copy(s):this[a]=s}}toJSON(n){const a=n===void 0||typeof n=="string";a&&(n={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(n).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(n).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(n).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(n).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(n).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(n).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(n).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(n).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(n).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(n).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(n).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(n).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(n).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(n).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(n).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(n).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(n).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(n).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(n).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(n).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(n).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(n).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(n).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(n).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(n).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(n).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==Zs&&(s.blending=this.blending),this.side!==ar&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Ad&&(s.blendSrc=this.blendSrc),this.blendDst!==bd&&(s.blendDst=this.blendDst),this.blendEquation!==Br&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==Ks&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yv&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ls&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Ls&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Ls&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function u(f){const h=[];for(const d in f){const _=f[d];delete _.metadata,h.push(_)}return h}if(a){const f=u(n.textures),h=u(n.images);f.length>0&&(s.textures=f),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(n){this.name=n.name,this.blending=n.blending,this.side=n.side,this.vertexColors=n.vertexColors,this.opacity=n.opacity,this.transparent=n.transparent,this.blendSrc=n.blendSrc,this.blendDst=n.blendDst,this.blendEquation=n.blendEquation,this.blendSrcAlpha=n.blendSrcAlpha,this.blendDstAlpha=n.blendDstAlpha,this.blendEquationAlpha=n.blendEquationAlpha,this.blendColor.copy(n.blendColor),this.blendAlpha=n.blendAlpha,this.depthFunc=n.depthFunc,this.depthTest=n.depthTest,this.depthWrite=n.depthWrite,this.stencilWriteMask=n.stencilWriteMask,this.stencilFunc=n.stencilFunc,this.stencilRef=n.stencilRef,this.stencilFuncMask=n.stencilFuncMask,this.stencilFail=n.stencilFail,this.stencilZFail=n.stencilZFail,this.stencilZPass=n.stencilZPass,this.stencilWrite=n.stencilWrite;const a=n.clippingPlanes;let s=null;if(a!==null){const u=a.length;s=new Array(u);for(let f=0;f!==u;++f)s[f]=a[f].clone()}return this.clippingPlanes=s,this.clipIntersection=n.clipIntersection,this.clipShadows=n.clipShadows,this.shadowSide=n.shadowSide,this.colorWrite=n.colorWrite,this.precision=n.precision,this.polygonOffset=n.polygonOffset,this.polygonOffsetFactor=n.polygonOffsetFactor,this.polygonOffsetUnits=n.polygonOffsetUnits,this.dithering=n.dithering,this.alphaTest=n.alphaTest,this.alphaHash=n.alphaHash,this.alphaToCoverage=n.alphaToCoverage,this.premultipliedAlpha=n.premultipliedAlpha,this.forceSinglePass=n.forceSinglePass,this.visible=n.visible,this.toneMapped=n.toneMapped,this.userData=JSON.parse(JSON.stringify(n.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(n){n===!0&&this.version++}}class nS extends dl{constructor(n){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.combine=H0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(n)}copy(n){return super.copy(n),this.color.copy(n.color),this.map=n.map,this.lightMap=n.lightMap,this.lightMapIntensity=n.lightMapIntensity,this.aoMap=n.aoMap,this.aoMapIntensity=n.aoMapIntensity,this.specularMap=n.specularMap,this.alphaMap=n.alphaMap,this.envMap=n.envMap,this.envMapRotation.copy(n.envMapRotation),this.combine=n.combine,this.reflectivity=n.reflectivity,this.refractionRatio=n.refractionRatio,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.wireframeLinecap=n.wireframeLinecap,this.wireframeLinejoin=n.wireframeLinejoin,this.fog=n.fog,this}}const hn=new ot,ku=new Le;let pE=0;class ki{constructor(n,a,s=!1){if(Array.isArray(n))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pE++}),this.name="",this.array=n,this.itemSize=a,this.count=n!==void 0?n.length/a:0,this.normalized=s,this.usage=kv,this.updateRanges=[],this.gpuType=va,this.version=0}onUploadCallback(){}set needsUpdate(n){n===!0&&this.version++}setUsage(n){return this.usage=n,this}addUpdateRange(n,a){this.updateRanges.push({start:n,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(n){return this.name=n.name,this.array=new n.array.constructor(n.array),this.itemSize=n.itemSize,this.count=n.count,this.normalized=n.normalized,this.usage=n.usage,this.gpuType=n.gpuType,this}copyAt(n,a,s){n*=this.itemSize,s*=a.itemSize;for(let u=0,f=this.itemSize;u<f;u++)this.array[n+u]=a.array[s+u];return this}copyArray(n){return this.array.set(n),this}applyMatrix3(n){if(this.itemSize===2)for(let a=0,s=this.count;a<s;a++)ku.fromBufferAttribute(this,a),ku.applyMatrix3(n),this.setXY(a,ku.x,ku.y);else if(this.itemSize===3)for(let a=0,s=this.count;a<s;a++)hn.fromBufferAttribute(this,a),hn.applyMatrix3(n),this.setXYZ(a,hn.x,hn.y,hn.z);return this}applyMatrix4(n){for(let a=0,s=this.count;a<s;a++)hn.fromBufferAttribute(this,a),hn.applyMatrix4(n),this.setXYZ(a,hn.x,hn.y,hn.z);return this}applyNormalMatrix(n){for(let a=0,s=this.count;a<s;a++)hn.fromBufferAttribute(this,a),hn.applyNormalMatrix(n),this.setXYZ(a,hn.x,hn.y,hn.z);return this}transformDirection(n){for(let a=0,s=this.count;a<s;a++)hn.fromBufferAttribute(this,a),hn.transformDirection(n),this.setXYZ(a,hn.x,hn.y,hn.z);return this}set(n,a=0){return this.array.set(n,a),this}getComponent(n,a){let s=this.array[n*this.itemSize+a];return this.normalized&&(s=Ko(s,this.array)),s}setComponent(n,a,s){return this.normalized&&(s=Yn(s,this.array)),this.array[n*this.itemSize+a]=s,this}getX(n){let a=this.array[n*this.itemSize];return this.normalized&&(a=Ko(a,this.array)),a}setX(n,a){return this.normalized&&(a=Yn(a,this.array)),this.array[n*this.itemSize]=a,this}getY(n){let a=this.array[n*this.itemSize+1];return this.normalized&&(a=Ko(a,this.array)),a}setY(n,a){return this.normalized&&(a=Yn(a,this.array)),this.array[n*this.itemSize+1]=a,this}getZ(n){let a=this.array[n*this.itemSize+2];return this.normalized&&(a=Ko(a,this.array)),a}setZ(n,a){return this.normalized&&(a=Yn(a,this.array)),this.array[n*this.itemSize+2]=a,this}getW(n){let a=this.array[n*this.itemSize+3];return this.normalized&&(a=Ko(a,this.array)),a}setW(n,a){return this.normalized&&(a=Yn(a,this.array)),this.array[n*this.itemSize+3]=a,this}setXY(n,a,s){return n*=this.itemSize,this.normalized&&(a=Yn(a,this.array),s=Yn(s,this.array)),this.array[n+0]=a,this.array[n+1]=s,this}setXYZ(n,a,s,u){return n*=this.itemSize,this.normalized&&(a=Yn(a,this.array),s=Yn(s,this.array),u=Yn(u,this.array)),this.array[n+0]=a,this.array[n+1]=s,this.array[n+2]=u,this}setXYZW(n,a,s,u,f){return n*=this.itemSize,this.normalized&&(a=Yn(a,this.array),s=Yn(s,this.array),u=Yn(u,this.array),f=Yn(f,this.array)),this.array[n+0]=a,this.array[n+1]=s,this.array[n+2]=u,this.array[n+3]=f,this}onUpload(n){return this.onUploadCallback=n,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const n={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(n.name=this.name),this.usage!==kv&&(n.usage=this.usage),n}}class iS extends ki{constructor(n,a,s){super(new Uint16Array(n),a,s)}}class aS extends ki{constructor(n,a,s){super(new Uint32Array(n),a,s)}}class Vr extends ki{constructor(n,a,s){super(new Float32Array(n),a,s)}}let mE=0;const mi=new sn,pd=new Cn,Xs=new ot,ai=new hl,tl=new hl,yn=new ot;class kr extends eo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mE++}),this.uuid=cl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(n){return Array.isArray(n)?this.index=new(J0(n)?aS:iS)(n,1):this.index=n,this}setIndirect(n){return this.indirect=n,this}getIndirect(){return this.indirect}getAttribute(n){return this.attributes[n]}setAttribute(n,a){return this.attributes[n]=a,this}deleteAttribute(n){return delete this.attributes[n],this}hasAttribute(n){return this.attributes[n]!==void 0}addGroup(n,a,s=0){this.groups.push({start:n,count:a,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(n,a){this.drawRange.start=n,this.drawRange.count=a}applyMatrix4(n){const a=this.attributes.position;a!==void 0&&(a.applyMatrix4(n),a.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new he().getNormalMatrix(n);s.applyNormalMatrix(f),s.needsUpdate=!0}const u=this.attributes.tangent;return u!==void 0&&(u.transformDirection(n),u.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(n){return mi.makeRotationFromQuaternion(n),this.applyMatrix4(mi),this}rotateX(n){return mi.makeRotationX(n),this.applyMatrix4(mi),this}rotateY(n){return mi.makeRotationY(n),this.applyMatrix4(mi),this}rotateZ(n){return mi.makeRotationZ(n),this.applyMatrix4(mi),this}translate(n,a,s){return mi.makeTranslation(n,a,s),this.applyMatrix4(mi),this}scale(n,a,s){return mi.makeScale(n,a,s),this.applyMatrix4(mi),this}lookAt(n){return pd.lookAt(n),pd.updateMatrix(),this.applyMatrix4(pd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(n){const a=this.getAttribute("position");if(a===void 0){const s=[];for(let u=0,f=n.length;u<f;u++){const h=n[u];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new Vr(s,3))}else{const s=Math.min(n.length,a.count);for(let u=0;u<s;u++){const f=n[u];a.setXYZ(u,f.x,f.y,f.z||0)}n.length>a.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hl);const n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ot(-1/0,-1/0,-1/0),new ot(1/0,1/0,1/0));return}if(n!==void 0){if(this.boundingBox.setFromBufferAttribute(n),a)for(let s=0,u=a.length;s<u;s++){const f=a[s];ai.setFromBufferAttribute(f),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ap);const n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ot,1/0);return}if(n){const s=this.boundingSphere.center;if(ai.setFromBufferAttribute(n),a)for(let f=0,h=a.length;f<h;f++){const d=a[f];tl.setFromBufferAttribute(d),this.morphTargetsRelative?(yn.addVectors(ai.min,tl.min),ai.expandByPoint(yn),yn.addVectors(ai.max,tl.max),ai.expandByPoint(yn)):(ai.expandByPoint(tl.min),ai.expandByPoint(tl.max))}ai.getCenter(s);let u=0;for(let f=0,h=n.count;f<h;f++)yn.fromBufferAttribute(n,f),u=Math.max(u,s.distanceToSquared(yn));if(a)for(let f=0,h=a.length;f<h;f++){const d=a[f],_=this.morphTargetsRelative;for(let g=0,v=d.count;g<v;g++)yn.fromBufferAttribute(d,g),_&&(Xs.fromBufferAttribute(n,g),yn.add(Xs)),u=Math.max(u,s.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const n=this.index,a=this.attributes;if(n===null||a.position===void 0||a.normal===void 0||a.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=a.position,u=a.normal,f=a.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ki(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],_=[];for(let Y=0;Y<s.count;Y++)d[Y]=new ot,_[Y]=new ot;const g=new ot,v=new ot,m=new ot,x=new Le,M=new Le,b=new Le,R=new ot,y=new ot;function S(Y,w,C){g.fromBufferAttribute(s,Y),v.fromBufferAttribute(s,w),m.fromBufferAttribute(s,C),x.fromBufferAttribute(f,Y),M.fromBufferAttribute(f,w),b.fromBufferAttribute(f,C),v.sub(g),m.sub(g),M.sub(x),b.sub(x);const G=1/(M.x*b.y-b.x*M.y);isFinite(G)&&(R.copy(v).multiplyScalar(b.y).addScaledVector(m,-M.y).multiplyScalar(G),y.copy(m).multiplyScalar(M.x).addScaledVector(v,-b.x).multiplyScalar(G),d[Y].add(R),d[w].add(R),d[C].add(R),_[Y].add(y),_[w].add(y),_[C].add(y))}let I=this.groups;I.length===0&&(I=[{start:0,count:n.count}]);for(let Y=0,w=I.length;Y<w;++Y){const C=I[Y],G=C.start,it=C.count;for(let ut=G,gt=G+it;ut<gt;ut+=3)S(n.getX(ut+0),n.getX(ut+1),n.getX(ut+2))}const P=new ot,U=new ot,V=new ot,H=new ot;function O(Y){V.fromBufferAttribute(u,Y),H.copy(V);const w=d[Y];P.copy(w),P.sub(V.multiplyScalar(V.dot(w))).normalize(),U.crossVectors(H,w);const G=U.dot(_[Y])<0?-1:1;h.setXYZW(Y,P.x,P.y,P.z,G)}for(let Y=0,w=I.length;Y<w;++Y){const C=I[Y],G=C.start,it=C.count;for(let ut=G,gt=G+it;ut<gt;ut+=3)O(n.getX(ut+0)),O(n.getX(ut+1)),O(n.getX(ut+2))}}computeVertexNormals(){const n=this.index,a=this.getAttribute("position");if(a!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new ki(new Float32Array(a.count*3),3),this.setAttribute("normal",s);else for(let x=0,M=s.count;x<M;x++)s.setXYZ(x,0,0,0);const u=new ot,f=new ot,h=new ot,d=new ot,_=new ot,g=new ot,v=new ot,m=new ot;if(n)for(let x=0,M=n.count;x<M;x+=3){const b=n.getX(x+0),R=n.getX(x+1),y=n.getX(x+2);u.fromBufferAttribute(a,b),f.fromBufferAttribute(a,R),h.fromBufferAttribute(a,y),v.subVectors(h,f),m.subVectors(u,f),v.cross(m),d.fromBufferAttribute(s,b),_.fromBufferAttribute(s,R),g.fromBufferAttribute(s,y),d.add(v),_.add(v),g.add(v),s.setXYZ(b,d.x,d.y,d.z),s.setXYZ(R,_.x,_.y,_.z),s.setXYZ(y,g.x,g.y,g.z)}else for(let x=0,M=a.count;x<M;x+=3)u.fromBufferAttribute(a,x+0),f.fromBufferAttribute(a,x+1),h.fromBufferAttribute(a,x+2),v.subVectors(h,f),m.subVectors(u,f),v.cross(m),s.setXYZ(x+0,v.x,v.y,v.z),s.setXYZ(x+1,v.x,v.y,v.z),s.setXYZ(x+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const n=this.attributes.normal;for(let a=0,s=n.count;a<s;a++)yn.fromBufferAttribute(n,a),yn.normalize(),n.setXYZ(a,yn.x,yn.y,yn.z)}toNonIndexed(){function n(d,_){const g=d.array,v=d.itemSize,m=d.normalized,x=new g.constructor(_.length*v);let M=0,b=0;for(let R=0,y=_.length;R<y;R++){d.isInterleavedBufferAttribute?M=_[R]*d.data.stride+d.offset:M=_[R]*v;for(let S=0;S<v;S++)x[b++]=g[M++]}return new ki(x,v,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const a=new kr,s=this.index.array,u=this.attributes;for(const d in u){const _=u[d],g=n(_,s);a.setAttribute(d,g)}const f=this.morphAttributes;for(const d in f){const _=[],g=f[d];for(let v=0,m=g.length;v<m;v++){const x=g[v],M=n(x,s);_.push(M)}a.morphAttributes[d]=_}a.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,_=h.length;d<_;d++){const g=h[d];a.addGroup(g.start,g.count,g.materialIndex)}return a}toJSON(){const n={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),Object.keys(this.userData).length>0&&(n.userData=this.userData),this.parameters!==void 0){const _=this.parameters;for(const g in _)_[g]!==void 0&&(n[g]=_[g]);return n}n.data={attributes:{}};const a=this.index;a!==null&&(n.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});const s=this.attributes;for(const _ in s){const g=s[_];n.data.attributes[_]=g.toJSON(n.data)}const u={};let f=!1;for(const _ in this.morphAttributes){const g=this.morphAttributes[_],v=[];for(let m=0,x=g.length;m<x;m++){const M=g[m];v.push(M.toJSON(n.data))}v.length>0&&(u[_]=v,f=!0)}f&&(n.data.morphAttributes=u,n.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(n.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(n.data.boundingSphere=d.toJSON()),n}clone(){return new this.constructor().copy(this)}copy(n){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const a={};this.name=n.name;const s=n.index;s!==null&&this.setIndex(s.clone());const u=n.attributes;for(const g in u){const v=u[g];this.setAttribute(g,v.clone(a))}const f=n.morphAttributes;for(const g in f){const v=[],m=f[g];for(let x=0,M=m.length;x<M;x++)v.push(m[x].clone(a));this.morphAttributes[g]=v}this.morphTargetsRelative=n.morphTargetsRelative;const h=n.groups;for(let g=0,v=h.length;g<v;g++){const m=h[g];this.addGroup(m.start,m.count,m.materialIndex)}const d=n.boundingBox;d!==null&&(this.boundingBox=d.clone());const _=n.boundingSphere;return _!==null&&(this.boundingSphere=_.clone()),this.drawRange.start=n.drawRange.start,this.drawRange.count=n.drawRange.count,this.userData=n.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const s0=new sn,Nr=new sE,Wu=new Ap,o0=new ot,Zu=new ot,ju=new ot,Ku=new ot,md=new ot,Qu=new ot,l0=new ot,Ju=new ot;class wi extends Cn{constructor(n=new kr,a=new nS){super(),this.isMesh=!0,this.type="Mesh",this.geometry=n,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(n,a){return super.copy(n,a),n.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=n.morphTargetInfluences.slice()),n.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},n.morphTargetDictionary)),this.material=Array.isArray(n.material)?n.material.slice():n.material,this.geometry=n.geometry,this}updateMorphTargets(){const a=this.geometry.morphAttributes,s=Object.keys(a);if(s.length>0){const u=a[s[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=u.length;f<h;f++){const d=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(n,a){const s=this.geometry,u=s.attributes.position,f=s.morphAttributes.position,h=s.morphTargetsRelative;a.fromBufferAttribute(u,n);const d=this.morphTargetInfluences;if(f&&d){Qu.set(0,0,0);for(let _=0,g=f.length;_<g;_++){const v=d[_],m=f[_];v!==0&&(md.fromBufferAttribute(m,n),h?Qu.addScaledVector(md,v):Qu.addScaledVector(md.sub(a),v))}a.add(Qu)}return a}raycast(n,a){const s=this.geometry,u=this.material,f=this.matrixWorld;u!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Wu.copy(s.boundingSphere),Wu.applyMatrix4(f),Nr.copy(n.ray).recast(n.near),!(Wu.containsPoint(Nr.origin)===!1&&(Nr.intersectSphere(Wu,o0)===null||Nr.origin.distanceToSquared(o0)>(n.far-n.near)**2))&&(s0.copy(f).invert(),Nr.copy(n.ray).applyMatrix4(s0),!(s.boundingBox!==null&&Nr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(n,a,Nr)))}_computeIntersections(n,a,s){let u;const f=this.geometry,h=this.material,d=f.index,_=f.attributes.position,g=f.attributes.uv,v=f.attributes.uv1,m=f.attributes.normal,x=f.groups,M=f.drawRange;if(d!==null)if(Array.isArray(h))for(let b=0,R=x.length;b<R;b++){const y=x[b],S=h[y.materialIndex],I=Math.max(y.start,M.start),P=Math.min(d.count,Math.min(y.start+y.count,M.start+M.count));for(let U=I,V=P;U<V;U+=3){const H=d.getX(U),O=d.getX(U+1),Y=d.getX(U+2);u=$u(this,S,n,s,g,v,m,H,O,Y),u&&(u.faceIndex=Math.floor(U/3),u.face.materialIndex=y.materialIndex,a.push(u))}}else{const b=Math.max(0,M.start),R=Math.min(d.count,M.start+M.count);for(let y=b,S=R;y<S;y+=3){const I=d.getX(y),P=d.getX(y+1),U=d.getX(y+2);u=$u(this,h,n,s,g,v,m,I,P,U),u&&(u.faceIndex=Math.floor(y/3),a.push(u))}}else if(_!==void 0)if(Array.isArray(h))for(let b=0,R=x.length;b<R;b++){const y=x[b],S=h[y.materialIndex],I=Math.max(y.start,M.start),P=Math.min(_.count,Math.min(y.start+y.count,M.start+M.count));for(let U=I,V=P;U<V;U+=3){const H=U,O=U+1,Y=U+2;u=$u(this,S,n,s,g,v,m,H,O,Y),u&&(u.faceIndex=Math.floor(U/3),u.face.materialIndex=y.materialIndex,a.push(u))}}else{const b=Math.max(0,M.start),R=Math.min(_.count,M.start+M.count);for(let y=b,S=R;y<S;y+=3){const I=y,P=y+1,U=y+2;u=$u(this,h,n,s,g,v,m,I,P,U),u&&(u.faceIndex=Math.floor(y/3),a.push(u))}}}}function gE(o,n,a,s,u,f,h,d){let _;if(n.side===kn?_=s.intersectTriangle(h,f,u,!0,d):_=s.intersectTriangle(u,f,h,n.side===ar,d),_===null)return null;Ju.copy(d),Ju.applyMatrix4(o.matrixWorld);const g=a.ray.origin.distanceTo(Ju);return g<a.near||g>a.far?null:{distance:g,point:Ju.clone(),object:o}}function $u(o,n,a,s,u,f,h,d,_,g){o.getVertexPosition(d,Zu),o.getVertexPosition(_,ju),o.getVertexPosition(g,Ku);const v=gE(o,n,a,s,Zu,ju,Ku,l0);if(v){const m=new ot;Ri.getBarycoord(l0,Zu,ju,Ku,m),u&&(v.uv=Ri.getInterpolatedAttribute(u,d,_,g,m,new Le)),f&&(v.uv1=Ri.getInterpolatedAttribute(f,d,_,g,m,new Le)),h&&(v.normal=Ri.getInterpolatedAttribute(h,d,_,g,m,new ot),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const x={a:d,b:_,c:g,normal:new ot,materialIndex:0};Ri.getNormal(Zu,ju,Ku,x.normal),v.face=x,v.barycoord=m}return v}class Yr extends kr{constructor(n=1,a=1,s=1,u=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:n,height:a,depth:s,widthSegments:u,heightSegments:f,depthSegments:h};const d=this;u=Math.floor(u),f=Math.floor(f),h=Math.floor(h);const _=[],g=[],v=[],m=[];let x=0,M=0;b("z","y","x",-1,-1,s,a,n,h,f,0),b("z","y","x",1,-1,s,a,-n,h,f,1),b("x","z","y",1,1,n,s,a,u,h,2),b("x","z","y",1,-1,n,s,-a,u,h,3),b("x","y","z",1,-1,n,a,s,u,f,4),b("x","y","z",-1,-1,n,a,-s,u,f,5),this.setIndex(_),this.setAttribute("position",new Vr(g,3)),this.setAttribute("normal",new Vr(v,3)),this.setAttribute("uv",new Vr(m,2));function b(R,y,S,I,P,U,V,H,O,Y,w){const C=U/O,G=V/Y,it=U/2,ut=V/2,gt=H/2,lt=O+1,W=Y+1;let at=0,j=0;const _t=new ot;for(let St=0;St<W;St++){const Ht=St*G-ut;for(let re=0;re<lt;re++){const Ee=re*C-it;_t[R]=Ee*I,_t[y]=Ht*P,_t[S]=gt,g.push(_t.x,_t.y,_t.z),_t[R]=0,_t[y]=0,_t[S]=H>0?1:-1,v.push(_t.x,_t.y,_t.z),m.push(re/O),m.push(1-St/Y),at+=1}}for(let St=0;St<Y;St++)for(let Ht=0;Ht<O;Ht++){const re=x+Ht+lt*St,Ee=x+Ht+lt*(St+1),z=x+(Ht+1)+lt*(St+1),ct=x+(Ht+1)+lt*St;_.push(re,Ee,ct),_.push(Ee,z,ct),j+=6}d.addGroup(M,j,w),M+=j,x+=at}}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new Yr(n.width,n.height,n.depth,n.widthSegments,n.heightSegments,n.depthSegments)}}function to(o){const n={};for(const a in o){n[a]={};for(const s in o[a]){const u=o[a][s];u&&(u.isColor||u.isMatrix3||u.isMatrix4||u.isVector2||u.isVector3||u.isVector4||u.isTexture||u.isQuaternion)?u.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),n[a][s]=null):n[a][s]=u.clone():Array.isArray(u)?n[a][s]=u.slice():n[a][s]=u}}return n}function Fn(o){const n={};for(let a=0;a<o.length;a++){const s=to(o[a]);for(const u in s)n[u]=s[u]}return n}function _E(o){const n=[];for(let a=0;a<o.length;a++)n.push(o[a].clone());return n}function rS(o){const n=o.getRenderTarget();return n===null?o.outputColorSpace:n.isXRRenderTarget===!0?n.texture.colorSpace:Ce.workingColorSpace}const vE={clone:to,merge:Fn};var SE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class rr extends dl{constructor(n){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=SE,this.fragmentShader=xE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,n!==void 0&&this.setValues(n)}copy(n){return super.copy(n),this.fragmentShader=n.fragmentShader,this.vertexShader=n.vertexShader,this.uniforms=to(n.uniforms),this.uniformsGroups=_E(n.uniformsGroups),this.defines=Object.assign({},n.defines),this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.fog=n.fog,this.lights=n.lights,this.clipping=n.clipping,this.extensions=Object.assign({},n.extensions),this.glslVersion=n.glslVersion,this}toJSON(n){const a=super.toJSON(n);a.glslVersion=this.glslVersion,a.uniforms={};for(const u in this.uniforms){const h=this.uniforms[u].value;h&&h.isTexture?a.uniforms[u]={type:"t",value:h.toJSON(n).uuid}:h&&h.isColor?a.uniforms[u]={type:"c",value:h.getHex()}:h&&h.isVector2?a.uniforms[u]={type:"v2",value:h.toArray()}:h&&h.isVector3?a.uniforms[u]={type:"v3",value:h.toArray()}:h&&h.isVector4?a.uniforms[u]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?a.uniforms[u]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?a.uniforms[u]={type:"m4",value:h.toArray()}:a.uniforms[u]={value:h}}Object.keys(this.defines).length>0&&(a.defines=this.defines),a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;const s={};for(const u in this.extensions)this.extensions[u]===!0&&(s[u]=!0);return Object.keys(s).length>0&&(a.extensions=s),a}}class sS extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new sn,this.projectionMatrix=new sn,this.projectionMatrixInverse=new sn,this.coordinateSystem=Yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(n,a){return super.copy(n,a),this.matrixWorldInverse.copy(n.matrixWorldInverse),this.projectionMatrix.copy(n.projectionMatrix),this.projectionMatrixInverse.copy(n.projectionMatrixInverse),this.coordinateSystem=n.coordinateSystem,this}getWorldDirection(n){return super.getWorldDirection(n).negate()}updateMatrixWorld(n){super.updateMatrixWorld(n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(n,a){super.updateWorldMatrix(n,a),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const $a=new ot,u0=new Le,c0=new Le;class _i extends sS{constructor(n=50,a=1,s=.1,u=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=n,this.zoom=1,this.near=s,this.far=u,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.fov=n.fov,this.zoom=n.zoom,this.near=n.near,this.far=n.far,this.focus=n.focus,this.aspect=n.aspect,this.view=n.view===null?null:Object.assign({},n.view),this.filmGauge=n.filmGauge,this.filmOffset=n.filmOffset,this}setFocalLength(n){const a=.5*this.getFilmHeight()/n;this.fov=hp*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){const n=Math.tan(Zh*.5*this.fov);return .5*this.getFilmHeight()/n}getEffectiveFOV(){return hp*2*Math.atan(Math.tan(Zh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(n,a,s){$a.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),a.set($a.x,$a.y).multiplyScalar(-n/$a.z),$a.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set($a.x,$a.y).multiplyScalar(-n/$a.z)}getViewSize(n,a){return this.getViewBounds(n,u0,c0),a.subVectors(c0,u0)}setViewOffset(n,a,s,u,f,h){this.aspect=n/a,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const n=this.near;let a=n*Math.tan(Zh*.5*this.fov)/this.zoom,s=2*a,u=this.aspect*s,f=-.5*u;const h=this.view;if(this.view!==null&&this.view.enabled){const _=h.fullWidth,g=h.fullHeight;f+=h.offsetX*u/_,a-=h.offsetY*s/g,u*=h.width/_,s*=h.height/g}const d=this.filmOffset;d!==0&&(f+=n*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+u,a,a-s,n,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){const a=super.toJSON(n);return a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null&&(a.object.view=Object.assign({},this.view)),a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}}const qs=-90,Ys=1;class yE extends Cn{constructor(n,a,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const u=new _i(qs,Ys,n,a);u.layers=this.layers,this.add(u);const f=new _i(qs,Ys,n,a);f.layers=this.layers,this.add(f);const h=new _i(qs,Ys,n,a);h.layers=this.layers,this.add(h);const d=new _i(qs,Ys,n,a);d.layers=this.layers,this.add(d);const _=new _i(qs,Ys,n,a);_.layers=this.layers,this.add(_);const g=new _i(qs,Ys,n,a);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const n=this.coordinateSystem,a=this.children.concat(),[s,u,f,h,d,_]=a;for(const g of a)this.remove(g);if(n===Yi)s.up.set(0,1,0),s.lookAt(1,0,0),u.up.set(0,1,0),u.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),_.up.set(0,1,0),_.lookAt(0,0,-1);else if(n===cc)s.up.set(0,-1,0),s.lookAt(-1,0,0),u.up.set(0,-1,0),u.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),_.up.set(0,-1,0),_.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+n);for(const g of a)this.add(g),g.updateMatrixWorld()}update(n,a){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:u}=this;this.coordinateSystem!==n.coordinateSystem&&(this.coordinateSystem=n.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,_,g,v]=this.children,m=n.getRenderTarget(),x=n.getActiveCubeFace(),M=n.getActiveMipmapLevel(),b=n.xr.enabled;n.xr.enabled=!1;const R=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,n.setRenderTarget(s,0,u),n.render(a,f),n.setRenderTarget(s,1,u),n.render(a,h),n.setRenderTarget(s,2,u),n.render(a,d),n.setRenderTarget(s,3,u),n.render(a,_),n.setRenderTarget(s,4,u),n.render(a,g),s.texture.generateMipmaps=R,n.setRenderTarget(s,5,u),n.render(a,v),n.setRenderTarget(m,x,M),n.xr.enabled=b,s.texture.needsPMREMUpdate=!0}}class oS extends Wn{constructor(n=[],a=Qs,s,u,f,h,d,_,g,v){super(n,a,s,u,f,h,d,_,g,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(n){this.image=n}}class ME extends qr{constructor(n=1,a={}){super(n,n,a),this.isWebGLCubeRenderTarget=!0;const s={width:n,height:n,depth:1},u=[s,s,s,s,s,s];this.texture=new oS(u),this._setTextureOptions(a),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},u=new Yr(5,5,5),f=new rr({name:"CubemapFromEquirect",uniforms:to(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:kn,blending:nr});f.uniforms.tEquirect.value=a;const h=new wi(u,f),d=a.minFilter;return a.minFilter===Gr&&(a.minFilter=qi),new yE(1,10,this).update(n,h),a.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(n,a=!0,s=!0,u=!0){const f=n.getRenderTarget();for(let h=0;h<6;h++)n.setRenderTarget(this,h),n.clear(a,s,u);n.setRenderTarget(f)}}class nl extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const EE={type:"move"};class gd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ot,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ot),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ot,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ot),this._grip}dispatchEvent(n){return this._targetRay!==null&&this._targetRay.dispatchEvent(n),this._grip!==null&&this._grip.dispatchEvent(n),this._hand!==null&&this._hand.dispatchEvent(n),this}connect(n){if(n&&n.hand){const a=this._hand;if(a)for(const s of n.hand.values())this._getHandJoint(a,s)}return this.dispatchEvent({type:"connected",data:n}),this}disconnect(n){return this.dispatchEvent({type:"disconnected",data:n}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(n,a,s){let u=null,f=null,h=null;const d=this._targetRay,_=this._grip,g=this._hand;if(n&&a.session.visibilityState!=="visible-blurred"){if(g&&n.hand){h=!0;for(const R of n.hand.values()){const y=a.getJointPose(R,s),S=this._getHandJoint(g,R);y!==null&&(S.matrix.fromArray(y.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=y.radius),S.visible=y!==null}const v=g.joints["index-finger-tip"],m=g.joints["thumb-tip"],x=v.position.distanceTo(m.position),M=.02,b=.005;g.inputState.pinching&&x>M+b?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:n.handedness,target:this})):!g.inputState.pinching&&x<=M-b&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:n.handedness,target:this}))}else _!==null&&n.gripSpace&&(f=a.getPose(n.gripSpace,s),f!==null&&(_.matrix.fromArray(f.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,f.linearVelocity?(_.hasLinearVelocity=!0,_.linearVelocity.copy(f.linearVelocity)):_.hasLinearVelocity=!1,f.angularVelocity?(_.hasAngularVelocity=!0,_.angularVelocity.copy(f.angularVelocity)):_.hasAngularVelocity=!1));d!==null&&(u=a.getPose(n.targetRaySpace,s),u===null&&f!==null&&(u=f),u!==null&&(d.matrix.fromArray(u.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,u.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(u.linearVelocity)):d.hasLinearVelocity=!1,u.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(u.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(EE)))}return d!==null&&(d.visible=u!==null),_!==null&&(_.visible=f!==null),g!==null&&(g.visible=h!==null),this}_getHandJoint(n,a){if(n.joints[a.jointName]===void 0){const s=new nl;s.matrixAutoUpdate=!1,s.visible=!1,n.joints[a.jointName]=s,n.add(s)}return n.joints[a.jointName]}}class TE extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zi,this.environmentIntensity=1,this.environmentRotation=new Zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(n,a){return super.copy(n,a),n.background!==null&&(this.background=n.background.clone()),n.environment!==null&&(this.environment=n.environment.clone()),n.fog!==null&&(this.fog=n.fog.clone()),this.backgroundBlurriness=n.backgroundBlurriness,this.backgroundIntensity=n.backgroundIntensity,this.backgroundRotation.copy(n.backgroundRotation),this.environmentIntensity=n.environmentIntensity,this.environmentRotation.copy(n.environmentRotation),n.overrideMaterial!==null&&(this.overrideMaterial=n.overrideMaterial.clone()),this.matrixAutoUpdate=n.matrixAutoUpdate,this}toJSON(n){const a=super.toJSON(n);return this.fog!==null&&(a.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(a.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(a.object.backgroundIntensity=this.backgroundIntensity),a.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(a.object.environmentIntensity=this.environmentIntensity),a.object.environmentRotation=this.environmentRotation.toArray(),a}}const _d=new ot,AE=new ot,bE=new he;class Pr{constructor(n=new ot(1,0,0),a=0){this.isPlane=!0,this.normal=n,this.constant=a}set(n,a){return this.normal.copy(n),this.constant=a,this}setComponents(n,a,s,u){return this.normal.set(n,a,s),this.constant=u,this}setFromNormalAndCoplanarPoint(n,a){return this.normal.copy(n),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(n,a,s){const u=_d.subVectors(s,a).cross(AE.subVectors(n,a)).normalize();return this.setFromNormalAndCoplanarPoint(u,n),this}copy(n){return this.normal.copy(n.normal),this.constant=n.constant,this}normalize(){const n=1/this.normal.length();return this.normal.multiplyScalar(n),this.constant*=n,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(n){return this.normal.dot(n)+this.constant}distanceToSphere(n){return this.distanceToPoint(n.center)-n.radius}projectPoint(n,a){return a.copy(n).addScaledVector(this.normal,-this.distanceToPoint(n))}intersectLine(n,a){const s=n.delta(_d),u=this.normal.dot(s);if(u===0)return this.distanceToPoint(n.start)===0?a.copy(n.start):null;const f=-(n.start.dot(this.normal)+this.constant)/u;return f<0||f>1?null:a.copy(n.start).addScaledVector(s,f)}intersectsLine(n){const a=this.distanceToPoint(n.start),s=this.distanceToPoint(n.end);return a<0&&s>0||s<0&&a>0}intersectsBox(n){return n.intersectsPlane(this)}intersectsSphere(n){return n.intersectsPlane(this)}coplanarPoint(n){return n.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(n,a){const s=a||bE.getNormalMatrix(n),u=this.coplanarPoint(_d).applyMatrix4(n),f=this.normal.applyMatrix3(s).normalize();return this.constant=-u.dot(f),this}translate(n){return this.constant-=n.dot(this.normal),this}equals(n){return n.normal.equals(this.normal)&&n.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Lr=new Ap,RE=new Le(.5,.5),tc=new ot;class bp{constructor(n=new Pr,a=new Pr,s=new Pr,u=new Pr,f=new Pr,h=new Pr){this.planes=[n,a,s,u,f,h]}set(n,a,s,u,f,h){const d=this.planes;return d[0].copy(n),d[1].copy(a),d[2].copy(s),d[3].copy(u),d[4].copy(f),d[5].copy(h),this}copy(n){const a=this.planes;for(let s=0;s<6;s++)a[s].copy(n.planes[s]);return this}setFromProjectionMatrix(n,a=Yi,s=!1){const u=this.planes,f=n.elements,h=f[0],d=f[1],_=f[2],g=f[3],v=f[4],m=f[5],x=f[6],M=f[7],b=f[8],R=f[9],y=f[10],S=f[11],I=f[12],P=f[13],U=f[14],V=f[15];if(u[0].setComponents(g-h,M-v,S-b,V-I).normalize(),u[1].setComponents(g+h,M+v,S+b,V+I).normalize(),u[2].setComponents(g+d,M+m,S+R,V+P).normalize(),u[3].setComponents(g-d,M-m,S-R,V-P).normalize(),s)u[4].setComponents(_,x,y,U).normalize(),u[5].setComponents(g-_,M-x,S-y,V-U).normalize();else if(u[4].setComponents(g-_,M-x,S-y,V-U).normalize(),a===Yi)u[5].setComponents(g+_,M+x,S+y,V+U).normalize();else if(a===cc)u[5].setComponents(_,x,y,U).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(n){if(n.boundingSphere!==void 0)n.boundingSphere===null&&n.computeBoundingSphere(),Lr.copy(n.boundingSphere).applyMatrix4(n.matrixWorld);else{const a=n.geometry;a.boundingSphere===null&&a.computeBoundingSphere(),Lr.copy(a.boundingSphere).applyMatrix4(n.matrixWorld)}return this.intersectsSphere(Lr)}intersectsSprite(n){Lr.center.set(0,0,0);const a=RE.distanceTo(n.center);return Lr.radius=.7071067811865476+a,Lr.applyMatrix4(n.matrixWorld),this.intersectsSphere(Lr)}intersectsSphere(n){const a=this.planes,s=n.center,u=-n.radius;for(let f=0;f<6;f++)if(a[f].distanceToPoint(s)<u)return!1;return!0}intersectsBox(n){const a=this.planes;for(let s=0;s<6;s++){const u=a[s];if(tc.x=u.normal.x>0?n.max.x:n.min.x,tc.y=u.normal.y>0?n.max.y:n.min.y,tc.z=u.normal.z>0?n.max.z:n.min.z,u.distanceToPoint(tc)<0)return!1}return!0}containsPoint(n){const a=this.planes;for(let s=0;s<6;s++)if(a[s].distanceToPoint(n)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class lS extends Wn{constructor(n,a,s=Xr,u,f,h,d=Di,_=Di,g,v=sl,m=1){if(v!==sl&&v!==ol)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const x={width:n,height:a,depth:m};super(x,u,f,h,d,_,v,s,g),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(n){return super.copy(n),this.source=new Tp(Object.assign({},n.image)),this.compareFunction=n.compareFunction,this}toJSON(n){const a=super.toJSON(n);return this.compareFunction!==null&&(a.compareFunction=this.compareFunction),a}}class uS extends Wn{constructor(n=null){super(),this.sourceTexture=n,this.isExternalTexture=!0}copy(n){return super.copy(n),this.sourceTexture=n.sourceTexture,this}}class dc extends kr{constructor(n=1,a=1,s=1,u=1){super(),this.type="PlaneGeometry",this.parameters={width:n,height:a,widthSegments:s,heightSegments:u};const f=n/2,h=a/2,d=Math.floor(s),_=Math.floor(u),g=d+1,v=_+1,m=n/d,x=a/_,M=[],b=[],R=[],y=[];for(let S=0;S<v;S++){const I=S*x-h;for(let P=0;P<g;P++){const U=P*m-f;b.push(U,-I,0),R.push(0,0,1),y.push(P/d),y.push(1-S/_)}}for(let S=0;S<_;S++)for(let I=0;I<d;I++){const P=I+g*S,U=I+g*(S+1),V=I+1+g*(S+1),H=I+1+g*S;M.push(P,U,H),M.push(U,V,H)}this.setIndex(M),this.setAttribute("position",new Vr(b,3)),this.setAttribute("normal",new Vr(R,3)),this.setAttribute("uv",new Vr(y,2))}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new dc(n.width,n.height,n.widthSegments,n.heightSegments)}}class f0 extends dl{constructor(n){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new we(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=K0,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(n)}copy(n){return super.copy(n),this.defines={STANDARD:""},this.color.copy(n.color),this.roughness=n.roughness,this.metalness=n.metalness,this.map=n.map,this.lightMap=n.lightMap,this.lightMapIntensity=n.lightMapIntensity,this.aoMap=n.aoMap,this.aoMapIntensity=n.aoMapIntensity,this.emissive.copy(n.emissive),this.emissiveMap=n.emissiveMap,this.emissiveIntensity=n.emissiveIntensity,this.bumpMap=n.bumpMap,this.bumpScale=n.bumpScale,this.normalMap=n.normalMap,this.normalMapType=n.normalMapType,this.normalScale.copy(n.normalScale),this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this.roughnessMap=n.roughnessMap,this.metalnessMap=n.metalnessMap,this.alphaMap=n.alphaMap,this.envMap=n.envMap,this.envMapRotation.copy(n.envMapRotation),this.envMapIntensity=n.envMapIntensity,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.wireframeLinecap=n.wireframeLinecap,this.wireframeLinejoin=n.wireframeLinejoin,this.flatShading=n.flatShading,this.fog=n.fog,this}}class CE extends dl{constructor(n){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=HM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(n)}copy(n){return super.copy(n),this.depthPacking=n.depthPacking,this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this}}class wE extends dl{constructor(n){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(n)}copy(n){return super.copy(n),this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this}}class cS extends Cn{constructor(n,a=1){super(),this.isLight=!0,this.type="Light",this.color=new we(n),this.intensity=a}dispose(){}copy(n,a){return super.copy(n,a),this.color.copy(n.color),this.intensity=n.intensity,this}toJSON(n){const a=super.toJSON(n);return a.object.color=this.color.getHex(),a.object.intensity=this.intensity,this.groundColor!==void 0&&(a.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(a.object.distance=this.distance),this.angle!==void 0&&(a.object.angle=this.angle),this.decay!==void 0&&(a.object.decay=this.decay),this.penumbra!==void 0&&(a.object.penumbra=this.penumbra),this.shadow!==void 0&&(a.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(a.object.target=this.target.uuid),a}}class DE extends cS{constructor(n,a,s){super(n,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new we(a)}copy(n,a){return super.copy(n,a),this.groundColor.copy(n.groundColor),this}}const vd=new sn,h0=new ot,d0=new ot;class UE{constructor(n){this.camera=n,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.mapType=Wi,this.map=null,this.mapPass=null,this.matrix=new sn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bp,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new an(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(n){const a=this.camera,s=this.matrix;h0.setFromMatrixPosition(n.matrixWorld),a.position.copy(h0),d0.setFromMatrixPosition(n.target.matrixWorld),a.lookAt(d0),a.updateMatrixWorld(),vd.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vd,a.coordinateSystem,a.reversedDepth),a.reversedDepth?s.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(vd)}getViewport(n){return this._viewports[n]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(n){return this.camera=n.camera.clone(),this.intensity=n.intensity,this.bias=n.bias,this.radius=n.radius,this.autoUpdate=n.autoUpdate,this.needsUpdate=n.needsUpdate,this.normalBias=n.normalBias,this.blurSamples=n.blurSamples,this.mapSize.copy(n.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const n={};return this.intensity!==1&&(n.intensity=this.intensity),this.bias!==0&&(n.bias=this.bias),this.normalBias!==0&&(n.normalBias=this.normalBias),this.radius!==1&&(n.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(n.mapSize=this.mapSize.toArray()),n.camera=this.camera.toJSON(!1).object,delete n.camera.matrix,n}}class fS extends sS{constructor(n=-1,a=1,s=1,u=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=n,this.right=a,this.top=s,this.bottom=u,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.left=n.left,this.right=n.right,this.top=n.top,this.bottom=n.bottom,this.near=n.near,this.far=n.far,this.zoom=n.zoom,this.view=n.view===null?null:Object.assign({},n.view),this}setViewOffset(n,a,s,u,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const n=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,u=(this.top+this.bottom)/2;let f=s-n,h=s+n,d=u+a,_=u-a;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=g*this.view.offsetX,h=f+g*this.view.width,d-=v*this.view.offsetY,_=d-v*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,_,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){const a=super.toJSON(n);return a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null&&(a.object.view=Object.assign({},this.view)),a}}class NE extends UE{constructor(){super(new fS(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class LE extends cS{constructor(n,a){super(n,a),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.target=new Cn,this.shadow=new NE}dispose(){this.shadow.dispose()}copy(n){return super.copy(n),this.target=n.target.clone(),this.shadow=n.shadow.clone(),this}}class OE extends _i{constructor(n=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=n}}function p0(o,n,a,s){const u=zE(s);switch(a){case k0:return o*n;case Z0:return o*n/u.components*u.byteLength;case yp:return o*n/u.components*u.byteLength;case j0:return o*n*2/u.components*u.byteLength;case Mp:return o*n*2/u.components*u.byteLength;case W0:return o*n*3/u.components*u.byteLength;case Ci:return o*n*4/u.components*u.byteLength;case Ep:return o*n*4/u.components*u.byteLength;case ac:case rc:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*8;case sc:case oc:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case Fd:case Gd:return Math.max(o,16)*Math.max(n,8)/4;case Bd:case Hd:return Math.max(o,8)*Math.max(n,8)/2;case Vd:case Xd:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*8;case qd:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case Yd:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case kd:return Math.floor((o+4)/5)*Math.floor((n+3)/4)*16;case Wd:return Math.floor((o+4)/5)*Math.floor((n+4)/5)*16;case Zd:return Math.floor((o+5)/6)*Math.floor((n+4)/5)*16;case jd:return Math.floor((o+5)/6)*Math.floor((n+5)/6)*16;case Kd:return Math.floor((o+7)/8)*Math.floor((n+4)/5)*16;case Qd:return Math.floor((o+7)/8)*Math.floor((n+5)/6)*16;case Jd:return Math.floor((o+7)/8)*Math.floor((n+7)/8)*16;case $d:return Math.floor((o+9)/10)*Math.floor((n+4)/5)*16;case tp:return Math.floor((o+9)/10)*Math.floor((n+5)/6)*16;case ep:return Math.floor((o+9)/10)*Math.floor((n+7)/8)*16;case np:return Math.floor((o+9)/10)*Math.floor((n+9)/10)*16;case ip:return Math.floor((o+11)/12)*Math.floor((n+9)/10)*16;case ap:return Math.floor((o+11)/12)*Math.floor((n+11)/12)*16;case rp:case sp:case op:return Math.ceil(o/4)*Math.ceil(n/4)*16;case lp:case up:return Math.ceil(o/4)*Math.ceil(n/4)*8;case cp:case fp:return Math.ceil(o/4)*Math.ceil(n/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function zE(o){switch(o){case Wi:case V0:return{byteLength:1,components:1};case al:case X0:case ul:return{byteLength:2,components:1};case Sp:case xp:return{byteLength:2,components:4};case Xr:case vp:case va:return{byteLength:4,components:1};case q0:case Y0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_p}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_p);function hS(){let o=null,n=!1,a=null,s=null;function u(f,h){a(f,h),s=o.requestAnimationFrame(u)}return{start:function(){n!==!0&&a!==null&&(s=o.requestAnimationFrame(u),n=!0)},stop:function(){o.cancelAnimationFrame(s),n=!1},setAnimationLoop:function(f){a=f},setContext:function(f){o=f}}}function PE(o){const n=new WeakMap;function a(d,_){const g=d.array,v=d.usage,m=g.byteLength,x=o.createBuffer();o.bindBuffer(_,x),o.bufferData(_,g,v),d.onUploadCallback();let M;if(g instanceof Float32Array)M=o.FLOAT;else if(typeof Float16Array<"u"&&g instanceof Float16Array)M=o.HALF_FLOAT;else if(g instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(g instanceof Int16Array)M=o.SHORT;else if(g instanceof Uint32Array)M=o.UNSIGNED_INT;else if(g instanceof Int32Array)M=o.INT;else if(g instanceof Int8Array)M=o.BYTE;else if(g instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:x,type:M,bytesPerElement:g.BYTES_PER_ELEMENT,version:d.version,size:m}}function s(d,_,g){const v=_.array,m=_.updateRanges;if(o.bindBuffer(g,d),m.length===0)o.bufferSubData(g,0,v);else{m.sort((M,b)=>M.start-b.start);let x=0;for(let M=1;M<m.length;M++){const b=m[x],R=m[M];R.start<=b.start+b.count+1?b.count=Math.max(b.count,R.start+R.count-b.start):(++x,m[x]=R)}m.length=x+1;for(let M=0,b=m.length;M<b;M++){const R=m[M];o.bufferSubData(g,R.start*v.BYTES_PER_ELEMENT,v,R.start,R.count)}_.clearUpdateRanges()}_.onUploadCallback()}function u(d){return d.isInterleavedBufferAttribute&&(d=d.data),n.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const _=n.get(d);_&&(o.deleteBuffer(_.buffer),n.delete(d))}function h(d,_){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=n.get(d);(!v||v.version<d.version)&&n.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const g=n.get(d);if(g===void 0)n.set(d,a(d,_));else if(g.version<d.version){if(g.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(g.buffer,d,_),g.version=d.version}}return{get:u,remove:f,update:h}}var IE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,BE=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,FE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,HE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,GE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,VE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,XE=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,qE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,YE=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,kE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,WE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ZE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jE=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,KE=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,QE=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,JE=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,$E=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,eT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nT=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,iT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,aT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,rT=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,sT=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,oT=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,lT=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,uT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dT="gl_FragColor = linearToOutputTexel( gl_FragColor );",pT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,gT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_T=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,vT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ST=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,xT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,MT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ET=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,TT=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,AT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,RT=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,CT=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,wT=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,DT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,UT=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,NT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,LT=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,OT=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,zT=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,PT=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,IT=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,BT=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,FT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,HT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,GT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,VT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,XT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,YT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,kT=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,WT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ZT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,KT=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,QT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,JT=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,$T=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,eA=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,nA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,aA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rA=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,sA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,oA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,uA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fA=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,hA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_A=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vA=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,SA=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,xA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,yA=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,MA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,EA=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,TA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,AA=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,bA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,RA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,CA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wA=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,DA=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,UA=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,NA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,LA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,OA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,zA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const PA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,IA=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,BA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,FA=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,HA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,GA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,VA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,XA=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,qA=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,YA=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,kA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,WA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ZA=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,jA=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,KA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,QA=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,JA=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$A=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tb=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,eb=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nb=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ib=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ab=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sb=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ob=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lb=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ub=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cb=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,fb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,hb=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,db=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,pb=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,mb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,de={alphahash_fragment:IE,alphahash_pars_fragment:BE,alphamap_fragment:FE,alphamap_pars_fragment:HE,alphatest_fragment:GE,alphatest_pars_fragment:VE,aomap_fragment:XE,aomap_pars_fragment:qE,batching_pars_vertex:YE,batching_vertex:kE,begin_vertex:WE,beginnormal_vertex:ZE,bsdfs:jE,iridescence_fragment:KE,bumpmap_pars_fragment:QE,clipping_planes_fragment:JE,clipping_planes_pars_fragment:$E,clipping_planes_pars_vertex:tT,clipping_planes_vertex:eT,color_fragment:nT,color_pars_fragment:iT,color_pars_vertex:aT,color_vertex:rT,common:sT,cube_uv_reflection_fragment:oT,defaultnormal_vertex:lT,displacementmap_pars_vertex:uT,displacementmap_vertex:cT,emissivemap_fragment:fT,emissivemap_pars_fragment:hT,colorspace_fragment:dT,colorspace_pars_fragment:pT,envmap_fragment:mT,envmap_common_pars_fragment:gT,envmap_pars_fragment:_T,envmap_pars_vertex:vT,envmap_physical_pars_fragment:wT,envmap_vertex:ST,fog_vertex:xT,fog_pars_vertex:yT,fog_fragment:MT,fog_pars_fragment:ET,gradientmap_pars_fragment:TT,lightmap_pars_fragment:AT,lights_lambert_fragment:bT,lights_lambert_pars_fragment:RT,lights_pars_begin:CT,lights_toon_fragment:DT,lights_toon_pars_fragment:UT,lights_phong_fragment:NT,lights_phong_pars_fragment:LT,lights_physical_fragment:OT,lights_physical_pars_fragment:zT,lights_fragment_begin:PT,lights_fragment_maps:IT,lights_fragment_end:BT,logdepthbuf_fragment:FT,logdepthbuf_pars_fragment:HT,logdepthbuf_pars_vertex:GT,logdepthbuf_vertex:VT,map_fragment:XT,map_pars_fragment:qT,map_particle_fragment:YT,map_particle_pars_fragment:kT,metalnessmap_fragment:WT,metalnessmap_pars_fragment:ZT,morphinstance_vertex:jT,morphcolor_vertex:KT,morphnormal_vertex:QT,morphtarget_pars_vertex:JT,morphtarget_vertex:$T,normal_fragment_begin:tA,normal_fragment_maps:eA,normal_pars_fragment:nA,normal_pars_vertex:iA,normal_vertex:aA,normalmap_pars_fragment:rA,clearcoat_normal_fragment_begin:sA,clearcoat_normal_fragment_maps:oA,clearcoat_pars_fragment:lA,iridescence_pars_fragment:uA,opaque_fragment:cA,packing:fA,premultiplied_alpha_fragment:hA,project_vertex:dA,dithering_fragment:pA,dithering_pars_fragment:mA,roughnessmap_fragment:gA,roughnessmap_pars_fragment:_A,shadowmap_pars_fragment:vA,shadowmap_pars_vertex:SA,shadowmap_vertex:xA,shadowmask_pars_fragment:yA,skinbase_vertex:MA,skinning_pars_vertex:EA,skinning_vertex:TA,skinnormal_vertex:AA,specularmap_fragment:bA,specularmap_pars_fragment:RA,tonemapping_fragment:CA,tonemapping_pars_fragment:wA,transmission_fragment:DA,transmission_pars_fragment:UA,uv_pars_fragment:NA,uv_pars_vertex:LA,uv_vertex:OA,worldpos_vertex:zA,background_vert:PA,background_frag:IA,backgroundCube_vert:BA,backgroundCube_frag:FA,cube_vert:HA,cube_frag:GA,depth_vert:VA,depth_frag:XA,distanceRGBA_vert:qA,distanceRGBA_frag:YA,equirect_vert:kA,equirect_frag:WA,linedashed_vert:ZA,linedashed_frag:jA,meshbasic_vert:KA,meshbasic_frag:QA,meshlambert_vert:JA,meshlambert_frag:$A,meshmatcap_vert:tb,meshmatcap_frag:eb,meshnormal_vert:nb,meshnormal_frag:ib,meshphong_vert:ab,meshphong_frag:rb,meshphysical_vert:sb,meshphysical_frag:ob,meshtoon_vert:lb,meshtoon_frag:ub,points_vert:cb,points_frag:fb,shadow_vert:hb,shadow_frag:db,sprite_vert:pb,sprite_frag:mb},Pt={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},Xi={basic:{uniforms:Fn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:Fn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new we(0)}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:Fn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:Fn([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:Fn([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new we(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:Fn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:Fn([Pt.points,Pt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:Fn([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:Fn([Pt.common,Pt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:Fn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:Fn([Pt.sprite,Pt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distanceRGBA:{uniforms:Fn([Pt.common,Pt.displacementmap,{referencePosition:{value:new ot},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distanceRGBA_vert,fragmentShader:de.distanceRGBA_frag},shadow:{uniforms:Fn([Pt.lights,Pt.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Xi.physical={uniforms:Fn([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};const ec={r:0,b:0,g:0},Or=new Zi,gb=new sn;function _b(o,n,a,s,u,f,h){const d=new we(0);let _=f===!0?0:1,g,v,m=null,x=0,M=null;function b(P){let U=P.isScene===!0?P.background:null;return U&&U.isTexture&&(U=(P.backgroundBlurriness>0?a:n).get(U)),U}function R(P){let U=!1;const V=b(P);V===null?S(d,_):V&&V.isColor&&(S(V,1),U=!0);const H=o.xr.getEnvironmentBlendMode();H==="additive"?s.buffers.color.setClear(0,0,0,1,h):H==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||U)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function y(P,U){const V=b(U);V&&(V.isCubeTexture||V.mapping===hc)?(v===void 0&&(v=new wi(new Yr(1,1,1),new rr({name:"BackgroundCubeMaterial",uniforms:to(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(H,O,Y){this.matrixWorld.copyPosition(Y.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),u.update(v)),Or.copy(U.backgroundRotation),Or.x*=-1,Or.y*=-1,Or.z*=-1,V.isCubeTexture&&V.isRenderTargetTexture===!1&&(Or.y*=-1,Or.z*=-1),v.material.uniforms.envMap.value=V,v.material.uniforms.flipEnvMap.value=V.isCubeTexture&&V.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=U.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(gb.makeRotationFromEuler(Or)),v.material.toneMapped=Ce.getTransfer(V.colorSpace)!==Xe,(m!==V||x!==V.version||M!==o.toneMapping)&&(v.material.needsUpdate=!0,m=V,x=V.version,M=o.toneMapping),v.layers.enableAll(),P.unshift(v,v.geometry,v.material,0,0,null)):V&&V.isTexture&&(g===void 0&&(g=new wi(new dc(2,2),new rr({name:"BackgroundMaterial",uniforms:to(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:ar,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),u.update(g)),g.material.uniforms.t2D.value=V,g.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,g.material.toneMapped=Ce.getTransfer(V.colorSpace)!==Xe,V.matrixAutoUpdate===!0&&V.updateMatrix(),g.material.uniforms.uvTransform.value.copy(V.matrix),(m!==V||x!==V.version||M!==o.toneMapping)&&(g.material.needsUpdate=!0,m=V,x=V.version,M=o.toneMapping),g.layers.enableAll(),P.unshift(g,g.geometry,g.material,0,0,null))}function S(P,U){P.getRGB(ec,rS(o)),s.buffers.color.setClear(ec.r,ec.g,ec.b,U,h)}function I(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0)}return{getClearColor:function(){return d},setClearColor:function(P,U=1){d.set(P),_=U,S(d,_)},getClearAlpha:function(){return _},setClearAlpha:function(P){_=P,S(d,_)},render:R,addToRenderList:y,dispose:I}}function vb(o,n){const a=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},u=x(null);let f=u,h=!1;function d(C,G,it,ut,gt){let lt=!1;const W=m(ut,it,G);f!==W&&(f=W,g(f.object)),lt=M(C,ut,it,gt),lt&&b(C,ut,it,gt),gt!==null&&n.update(gt,o.ELEMENT_ARRAY_BUFFER),(lt||h)&&(h=!1,U(C,G,it,ut),gt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,n.get(gt).buffer))}function _(){return o.createVertexArray()}function g(C){return o.bindVertexArray(C)}function v(C){return o.deleteVertexArray(C)}function m(C,G,it){const ut=it.wireframe===!0;let gt=s[C.id];gt===void 0&&(gt={},s[C.id]=gt);let lt=gt[G.id];lt===void 0&&(lt={},gt[G.id]=lt);let W=lt[ut];return W===void 0&&(W=x(_()),lt[ut]=W),W}function x(C){const G=[],it=[],ut=[];for(let gt=0;gt<a;gt++)G[gt]=0,it[gt]=0,ut[gt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:it,attributeDivisors:ut,object:C,attributes:{},index:null}}function M(C,G,it,ut){const gt=f.attributes,lt=G.attributes;let W=0;const at=it.getAttributes();for(const j in at)if(at[j].location>=0){const St=gt[j];let Ht=lt[j];if(Ht===void 0&&(j==="instanceMatrix"&&C.instanceMatrix&&(Ht=C.instanceMatrix),j==="instanceColor"&&C.instanceColor&&(Ht=C.instanceColor)),St===void 0||St.attribute!==Ht||Ht&&St.data!==Ht.data)return!0;W++}return f.attributesNum!==W||f.index!==ut}function b(C,G,it,ut){const gt={},lt=G.attributes;let W=0;const at=it.getAttributes();for(const j in at)if(at[j].location>=0){let St=lt[j];St===void 0&&(j==="instanceMatrix"&&C.instanceMatrix&&(St=C.instanceMatrix),j==="instanceColor"&&C.instanceColor&&(St=C.instanceColor));const Ht={};Ht.attribute=St,St&&St.data&&(Ht.data=St.data),gt[j]=Ht,W++}f.attributes=gt,f.attributesNum=W,f.index=ut}function R(){const C=f.newAttributes;for(let G=0,it=C.length;G<it;G++)C[G]=0}function y(C){S(C,0)}function S(C,G){const it=f.newAttributes,ut=f.enabledAttributes,gt=f.attributeDivisors;it[C]=1,ut[C]===0&&(o.enableVertexAttribArray(C),ut[C]=1),gt[C]!==G&&(o.vertexAttribDivisor(C,G),gt[C]=G)}function I(){const C=f.newAttributes,G=f.enabledAttributes;for(let it=0,ut=G.length;it<ut;it++)G[it]!==C[it]&&(o.disableVertexAttribArray(it),G[it]=0)}function P(C,G,it,ut,gt,lt,W){W===!0?o.vertexAttribIPointer(C,G,it,gt,lt):o.vertexAttribPointer(C,G,it,ut,gt,lt)}function U(C,G,it,ut){R();const gt=ut.attributes,lt=it.getAttributes(),W=G.defaultAttributeValues;for(const at in lt){const j=lt[at];if(j.location>=0){let _t=gt[at];if(_t===void 0&&(at==="instanceMatrix"&&C.instanceMatrix&&(_t=C.instanceMatrix),at==="instanceColor"&&C.instanceColor&&(_t=C.instanceColor)),_t!==void 0){const St=_t.normalized,Ht=_t.itemSize,re=n.get(_t);if(re===void 0)continue;const Ee=re.buffer,z=re.type,ct=re.bytesPerElement,J=z===o.INT||z===o.UNSIGNED_INT||_t.gpuType===vp;if(_t.isInterleavedBufferAttribute){const nt=_t.data,yt=nt.stride,Ut=_t.offset;if(nt.isInstancedInterleavedBuffer){for(let bt=0;bt<j.locationSize;bt++)S(j.location+bt,nt.meshPerAttribute);C.isInstancedMesh!==!0&&ut._maxInstanceCount===void 0&&(ut._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let bt=0;bt<j.locationSize;bt++)y(j.location+bt);o.bindBuffer(o.ARRAY_BUFFER,Ee);for(let bt=0;bt<j.locationSize;bt++)P(j.location+bt,Ht/j.locationSize,z,St,yt*ct,(Ut+Ht/j.locationSize*bt)*ct,J)}else{if(_t.isInstancedBufferAttribute){for(let nt=0;nt<j.locationSize;nt++)S(j.location+nt,_t.meshPerAttribute);C.isInstancedMesh!==!0&&ut._maxInstanceCount===void 0&&(ut._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let nt=0;nt<j.locationSize;nt++)y(j.location+nt);o.bindBuffer(o.ARRAY_BUFFER,Ee);for(let nt=0;nt<j.locationSize;nt++)P(j.location+nt,Ht/j.locationSize,z,St,Ht*ct,Ht/j.locationSize*nt*ct,J)}}else if(W!==void 0){const St=W[at];if(St!==void 0)switch(St.length){case 2:o.vertexAttrib2fv(j.location,St);break;case 3:o.vertexAttrib3fv(j.location,St);break;case 4:o.vertexAttrib4fv(j.location,St);break;default:o.vertexAttrib1fv(j.location,St)}}}}I()}function V(){Y();for(const C in s){const G=s[C];for(const it in G){const ut=G[it];for(const gt in ut)v(ut[gt].object),delete ut[gt];delete G[it]}delete s[C]}}function H(C){if(s[C.id]===void 0)return;const G=s[C.id];for(const it in G){const ut=G[it];for(const gt in ut)v(ut[gt].object),delete ut[gt];delete G[it]}delete s[C.id]}function O(C){for(const G in s){const it=s[G];if(it[C.id]===void 0)continue;const ut=it[C.id];for(const gt in ut)v(ut[gt].object),delete ut[gt];delete it[C.id]}}function Y(){w(),h=!0,f!==u&&(f=u,g(f.object))}function w(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:d,reset:Y,resetDefaultState:w,dispose:V,releaseStatesOfGeometry:H,releaseStatesOfProgram:O,initAttributes:R,enableAttribute:y,disableUnusedAttributes:I}}function Sb(o,n,a){let s;function u(g){s=g}function f(g,v){o.drawArrays(s,g,v),a.update(v,s,1)}function h(g,v,m){m!==0&&(o.drawArraysInstanced(s,g,v,m),a.update(v,s,m))}function d(g,v,m){if(m===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,g,0,v,0,m);let M=0;for(let b=0;b<m;b++)M+=v[b];a.update(M,s,1)}function _(g,v,m,x){if(m===0)return;const M=n.get("WEBGL_multi_draw");if(M===null)for(let b=0;b<g.length;b++)h(g[b],v[b],x[b]);else{M.multiDrawArraysInstancedWEBGL(s,g,0,v,0,x,0,m);let b=0;for(let R=0;R<m;R++)b+=v[R]*x[R];a.update(b,s,1)}}this.setMode=u,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=_}function xb(o,n,a,s){let u;function f(){if(u!==void 0)return u;if(n.has("EXT_texture_filter_anisotropic")===!0){const O=n.get("EXT_texture_filter_anisotropic");u=o.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else u=0;return u}function h(O){return!(O!==Ci&&s.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(O){const Y=O===ul&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(O!==Wi&&s.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==va&&!Y)}function _(O){if(O==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=a.precision!==void 0?a.precision:"highp";const v=_(g);v!==g&&(console.warn("THREE.WebGLRenderer:",g,"not supported, using",v,"instead."),g=v);const m=a.logarithmicDepthBuffer===!0,x=a.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),S=o.getParameter(o.MAX_VERTEX_ATTRIBS),I=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),P=o.getParameter(o.MAX_VARYING_VECTORS),U=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),V=b>0,H=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:_,textureFormatReadable:h,textureTypeReadable:d,precision:g,logarithmicDepthBuffer:m,reversedDepthBuffer:x,maxTextures:M,maxVertexTextures:b,maxTextureSize:R,maxCubemapSize:y,maxAttributes:S,maxVertexUniforms:I,maxVaryings:P,maxFragmentUniforms:U,vertexTextures:V,maxSamples:H}}function yb(o){const n=this;let a=null,s=0,u=!1,f=!1;const h=new Pr,d=new he,_={value:null,needsUpdate:!1};this.uniform=_,this.numPlanes=0,this.numIntersection=0,this.init=function(m,x){const M=m.length!==0||x||s!==0||u;return u=x,s=m.length,M},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(m,x){a=v(m,x,0)},this.setState=function(m,x,M){const b=m.clippingPlanes,R=m.clipIntersection,y=m.clipShadows,S=o.get(m);if(!u||b===null||b.length===0||f&&!y)f?v(null):g();else{const I=f?0:s,P=I*4;let U=S.clippingState||null;_.value=U,U=v(b,x,P,M);for(let V=0;V!==P;++V)U[V]=a[V];S.clippingState=U,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=I}};function g(){_.value!==a&&(_.value=a,_.needsUpdate=s>0),n.numPlanes=s,n.numIntersection=0}function v(m,x,M,b){const R=m!==null?m.length:0;let y=null;if(R!==0){if(y=_.value,b!==!0||y===null){const S=M+R*4,I=x.matrixWorldInverse;d.getNormalMatrix(I),(y===null||y.length<S)&&(y=new Float32Array(S));for(let P=0,U=M;P!==R;++P,U+=4)h.copy(m[P]).applyMatrix4(I,d),h.normal.toArray(y,U),y[U+3]=h.constant}_.value=y,_.needsUpdate=!0}return n.numPlanes=R,n.numIntersection=0,y}}function Mb(o){let n=new WeakMap;function a(h,d){return d===Od?h.mapping=Qs:d===zd&&(h.mapping=Js),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===Od||d===zd)if(n.has(h)){const _=n.get(h).texture;return a(_,h.mapping)}else{const _=h.image;if(_&&_.height>0){const g=new ME(_.height);return g.fromEquirectangularTexture(o,h),n.set(h,g),h.addEventListener("dispose",u),a(g.texture,h.mapping)}else return null}}return h}function u(h){const d=h.target;d.removeEventListener("dispose",u);const _=n.get(d);_!==void 0&&(n.delete(d),_.dispose())}function f(){n=new WeakMap}return{get:s,dispose:f}}const Ws=4,m0=[.125,.215,.35,.446,.526,.582],Fr=20,Sd=new fS,g0=new we;let xd=null,yd=0,Md=0,Ed=!1;const Ir=(1+Math.sqrt(5))/2,ks=1/Ir,_0=[new ot(-Ir,ks,0),new ot(Ir,ks,0),new ot(-ks,0,Ir),new ot(ks,0,Ir),new ot(0,Ir,-ks),new ot(0,Ir,ks),new ot(-1,1,-1),new ot(1,1,-1),new ot(-1,1,1),new ot(1,1,1)],Eb=new ot;class v0{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,a=0,s=.1,u=100,f={}){const{size:h=256,position:d=Eb}=f;xd=this._renderer.getRenderTarget(),yd=this._renderer.getActiveCubeFace(),Md=this._renderer.getActiveMipmapLevel(),Ed=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const _=this._allocateTargets();return _.depthBuffer=!0,this._sceneToCubeUV(n,s,u,_,d),a>0&&this._blur(_,0,0,a),this._applyPMREM(_),this._cleanup(_),_}fromEquirectangular(n,a=null){return this._fromTexture(n,a)}fromCubemap(n,a=null){return this._fromTexture(n,a)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=y0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=x0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(xd,yd,Md),this._renderer.xr.enabled=Ed,n.scissorTest=!1,nc(n,0,0,n.width,n.height)}_fromTexture(n,a){n.mapping===Qs||n.mapping===Js?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),xd=this._renderer.getRenderTarget(),yd=this._renderer.getActiveCubeFace(),Md=this._renderer.getActiveMipmapLevel(),Ed=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=a||this._allocateTargets();return this._textureToCubeUV(n,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),a=4*this._cubeSize,s={magFilter:qi,minFilter:qi,generateMipmaps:!1,type:ul,format:Ci,colorSpace:$s,depthBuffer:!1},u=S0(n,a,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==a){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=S0(n,a,s);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Tb(f)),this._blurMaterial=Ab(f,n,a)}return u}_compileMaterial(n){const a=new wi(this._lodPlanes[0],n);this._renderer.compile(a,Sd)}_sceneToCubeUV(n,a,s,u,f){const _=new _i(90,1,a,s),g=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],m=this._renderer,x=m.autoClear,M=m.toneMapping;m.getClearColor(g0),m.toneMapping=ir,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(u),m.clearDepth(),m.setRenderTarget(null));const R=new nS({name:"PMREM.Background",side:kn,depthWrite:!1,depthTest:!1}),y=new wi(new Yr,R);let S=!1;const I=n.background;I?I.isColor&&(R.color.copy(I),n.background=null,S=!0):(R.color.copy(g0),S=!0);for(let P=0;P<6;P++){const U=P%3;U===0?(_.up.set(0,g[P],0),_.position.set(f.x,f.y,f.z),_.lookAt(f.x+v[P],f.y,f.z)):U===1?(_.up.set(0,0,g[P]),_.position.set(f.x,f.y,f.z),_.lookAt(f.x,f.y+v[P],f.z)):(_.up.set(0,g[P],0),_.position.set(f.x,f.y,f.z),_.lookAt(f.x,f.y,f.z+v[P]));const V=this._cubeSize;nc(u,U*V,P>2?V:0,V,V),m.setRenderTarget(u),S&&m.render(y,_),m.render(n,_)}y.geometry.dispose(),y.material.dispose(),m.toneMapping=M,m.autoClear=x,n.background=I}_textureToCubeUV(n,a){const s=this._renderer,u=n.mapping===Qs||n.mapping===Js;u?(this._cubemapMaterial===null&&(this._cubemapMaterial=y0()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=x0());const f=u?this._cubemapMaterial:this._equirectMaterial,h=new wi(this._lodPlanes[0],f),d=f.uniforms;d.envMap.value=n;const _=this._cubeSize;nc(a,0,0,3*_,2*_),s.setRenderTarget(a),s.render(h,Sd)}_applyPMREM(n){const a=this._renderer,s=a.autoClear;a.autoClear=!1;const u=this._lodPlanes.length;for(let f=1;f<u;f++){const h=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),d=_0[(u-f-1)%_0.length];this._blur(n,f-1,f,h,d)}a.autoClear=s}_blur(n,a,s,u,f){const h=this._pingPongRenderTarget;this._halfBlur(n,h,a,s,u,"latitudinal",f),this._halfBlur(h,n,s,s,u,"longitudinal",f)}_halfBlur(n,a,s,u,f,h,d){const _=this._renderer,g=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,m=new wi(this._lodPlanes[u],g),x=g.uniforms,M=this._sizeLods[s]-1,b=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*Fr-1),R=f/b,y=isFinite(f)?1+Math.floor(v*R):Fr;y>Fr&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Fr}`);const S=[];let I=0;for(let O=0;O<Fr;++O){const Y=O/R,w=Math.exp(-Y*Y/2);S.push(w),O===0?I+=w:O<y&&(I+=2*w)}for(let O=0;O<S.length;O++)S[O]=S[O]/I;x.envMap.value=n.texture,x.samples.value=y,x.weights.value=S,x.latitudinal.value=h==="latitudinal",d&&(x.poleAxis.value=d);const{_lodMax:P}=this;x.dTheta.value=b,x.mipInt.value=P-s;const U=this._sizeLods[u],V=3*U*(u>P-Ws?u-P+Ws:0),H=4*(this._cubeSize-U);nc(a,V,H,3*U,2*U),_.setRenderTarget(a),_.render(m,Sd)}}function Tb(o){const n=[],a=[],s=[];let u=o;const f=o-Ws+1+m0.length;for(let h=0;h<f;h++){const d=Math.pow(2,u);a.push(d);let _=1/d;h>o-Ws?_=m0[h-o+Ws-1]:h===0&&(_=0),s.push(_);const g=1/(d-2),v=-g,m=1+g,x=[v,v,m,v,m,m,v,v,m,m,v,m],M=6,b=6,R=3,y=2,S=1,I=new Float32Array(R*b*M),P=new Float32Array(y*b*M),U=new Float32Array(S*b*M);for(let H=0;H<M;H++){const O=H%3*2/3-1,Y=H>2?0:-1,w=[O,Y,0,O+2/3,Y,0,O+2/3,Y+1,0,O,Y,0,O+2/3,Y+1,0,O,Y+1,0];I.set(w,R*b*H),P.set(x,y*b*H);const C=[H,H,H,H,H,H];U.set(C,S*b*H)}const V=new kr;V.setAttribute("position",new ki(I,R)),V.setAttribute("uv",new ki(P,y)),V.setAttribute("faceIndex",new ki(U,S)),n.push(V),u>Ws&&u--}return{lodPlanes:n,sizeLods:a,sigmas:s}}function S0(o,n,a){const s=new qr(o,n,a);return s.texture.mapping=hc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function nc(o,n,a,s,u){o.viewport.set(n,a,s,u),o.scissor.set(n,a,s,u)}function Ab(o,n,a){const s=new Float32Array(Fr),u=new ot(0,1,0);return new rr({name:"SphericalGaussianBlur",defines:{n:Fr,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/a,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:u}},vertexShader:Rp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:nr,depthTest:!1,depthWrite:!1})}function x0(){return new rr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:nr,depthTest:!1,depthWrite:!1})}function y0(){return new rr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:nr,depthTest:!1,depthWrite:!1})}function Rp(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function bb(o){let n=new WeakMap,a=null;function s(d){if(d&&d.isTexture){const _=d.mapping,g=_===Od||_===zd,v=_===Qs||_===Js;if(g||v){let m=n.get(d);const x=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return a===null&&(a=new v0(o)),m=g?a.fromEquirectangular(d,m):a.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,n.set(d,m),m.texture;if(m!==void 0)return m.texture;{const M=d.image;return g&&M&&M.height>0||v&&M&&u(M)?(a===null&&(a=new v0(o)),m=g?a.fromEquirectangular(d):a.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,n.set(d,m),d.addEventListener("dispose",f),m.texture):null}}}return d}function u(d){let _=0;const g=6;for(let v=0;v<g;v++)d[v]!==void 0&&_++;return _===g}function f(d){const _=d.target;_.removeEventListener("dispose",f);const g=n.get(_);g!==void 0&&(n.delete(_),g.dispose())}function h(){n=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:s,dispose:h}}function Rb(o){const n={};function a(s){if(n[s]!==void 0)return n[s];let u;switch(s){case"WEBGL_depth_texture":u=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":u=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":u=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":u=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:u=o.getExtension(s)}return n[s]=u,u}return{has:function(s){return a(s)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(s){const u=a(s);return u===null&&ll("THREE.WebGLRenderer: "+s+" extension not supported."),u}}}function Cb(o,n,a,s){const u={},f=new WeakMap;function h(m){const x=m.target;x.index!==null&&n.remove(x.index);for(const b in x.attributes)n.remove(x.attributes[b]);x.removeEventListener("dispose",h),delete u[x.id];const M=f.get(x);M&&(n.remove(M),f.delete(x)),s.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,a.memory.geometries--}function d(m,x){return u[x.id]===!0||(x.addEventListener("dispose",h),u[x.id]=!0,a.memory.geometries++),x}function _(m){const x=m.attributes;for(const M in x)n.update(x[M],o.ARRAY_BUFFER)}function g(m){const x=[],M=m.index,b=m.attributes.position;let R=0;if(M!==null){const I=M.array;R=M.version;for(let P=0,U=I.length;P<U;P+=3){const V=I[P+0],H=I[P+1],O=I[P+2];x.push(V,H,H,O,O,V)}}else if(b!==void 0){const I=b.array;R=b.version;for(let P=0,U=I.length/3-1;P<U;P+=3){const V=P+0,H=P+1,O=P+2;x.push(V,H,H,O,O,V)}}else return;const y=new(J0(x)?aS:iS)(x,1);y.version=R;const S=f.get(m);S&&n.remove(S),f.set(m,y)}function v(m){const x=f.get(m);if(x){const M=m.index;M!==null&&x.version<M.version&&g(m)}else g(m);return f.get(m)}return{get:d,update:_,getWireframeAttribute:v}}function wb(o,n,a){let s;function u(x){s=x}let f,h;function d(x){f=x.type,h=x.bytesPerElement}function _(x,M){o.drawElements(s,M,f,x*h),a.update(M,s,1)}function g(x,M,b){b!==0&&(o.drawElementsInstanced(s,M,f,x*h,b),a.update(M,s,b))}function v(x,M,b){if(b===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,f,x,0,b);let y=0;for(let S=0;S<b;S++)y+=M[S];a.update(y,s,1)}function m(x,M,b,R){if(b===0)return;const y=n.get("WEBGL_multi_draw");if(y===null)for(let S=0;S<x.length;S++)g(x[S]/h,M[S],R[S]);else{y.multiDrawElementsInstancedWEBGL(s,M,0,f,x,0,R,0,b);let S=0;for(let I=0;I<b;I++)S+=M[I]*R[I];a.update(S,s,1)}}this.setMode=u,this.setIndex=d,this.render=_,this.renderInstances=g,this.renderMultiDraw=v,this.renderMultiDrawInstances=m}function Db(o){const n={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,h,d){switch(a.calls++,h){case o.TRIANGLES:a.triangles+=d*(f/3);break;case o.LINES:a.lines+=d*(f/2);break;case o.LINE_STRIP:a.lines+=d*(f-1);break;case o.LINE_LOOP:a.lines+=d*f;break;case o.POINTS:a.points+=d*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function u(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:n,render:a,programs:null,autoReset:!0,reset:u,update:s}}function Ub(o,n,a){const s=new WeakMap,u=new an;function f(h,d,_){const g=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,m=v!==void 0?v.length:0;let x=s.get(d);if(x===void 0||x.count!==m){let C=function(){Y.dispose(),s.delete(d),d.removeEventListener("dispose",C)};var M=C;x!==void 0&&x.texture.dispose();const b=d.morphAttributes.position!==void 0,R=d.morphAttributes.normal!==void 0,y=d.morphAttributes.color!==void 0,S=d.morphAttributes.position||[],I=d.morphAttributes.normal||[],P=d.morphAttributes.color||[];let U=0;b===!0&&(U=1),R===!0&&(U=2),y===!0&&(U=3);let V=d.attributes.position.count*U,H=1;V>n.maxTextureSize&&(H=Math.ceil(V/n.maxTextureSize),V=n.maxTextureSize);const O=new Float32Array(V*H*4*m),Y=new $0(O,V,H,m);Y.type=va,Y.needsUpdate=!0;const w=U*4;for(let G=0;G<m;G++){const it=S[G],ut=I[G],gt=P[G],lt=V*H*4*G;for(let W=0;W<it.count;W++){const at=W*w;b===!0&&(u.fromBufferAttribute(it,W),O[lt+at+0]=u.x,O[lt+at+1]=u.y,O[lt+at+2]=u.z,O[lt+at+3]=0),R===!0&&(u.fromBufferAttribute(ut,W),O[lt+at+4]=u.x,O[lt+at+5]=u.y,O[lt+at+6]=u.z,O[lt+at+7]=0),y===!0&&(u.fromBufferAttribute(gt,W),O[lt+at+8]=u.x,O[lt+at+9]=u.y,O[lt+at+10]=u.z,O[lt+at+11]=gt.itemSize===4?u.w:1)}}x={count:m,texture:Y,size:new Le(V,H)},s.set(d,x),d.addEventListener("dispose",C)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)_.getUniforms().setValue(o,"morphTexture",h.morphTexture,a);else{let b=0;for(let y=0;y<g.length;y++)b+=g[y];const R=d.morphTargetsRelative?1:1-b;_.getUniforms().setValue(o,"morphTargetBaseInfluence",R),_.getUniforms().setValue(o,"morphTargetInfluences",g)}_.getUniforms().setValue(o,"morphTargetsTexture",x.texture,a),_.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:f}}function Nb(o,n,a,s){let u=new WeakMap;function f(_){const g=s.render.frame,v=_.geometry,m=n.get(_,v);if(u.get(m)!==g&&(n.update(m),u.set(m,g)),_.isInstancedMesh&&(_.hasEventListener("dispose",d)===!1&&_.addEventListener("dispose",d),u.get(_)!==g&&(a.update(_.instanceMatrix,o.ARRAY_BUFFER),_.instanceColor!==null&&a.update(_.instanceColor,o.ARRAY_BUFFER),u.set(_,g))),_.isSkinnedMesh){const x=_.skeleton;u.get(x)!==g&&(x.update(),u.set(x,g))}return m}function h(){u=new WeakMap}function d(_){const g=_.target;g.removeEventListener("dispose",d),a.remove(g.instanceMatrix),g.instanceColor!==null&&a.remove(g.instanceColor)}return{update:f,dispose:h}}const dS=new Wn,M0=new lS(1,1),pS=new $0,mS=new aE,gS=new oS,E0=[],T0=[],A0=new Float32Array(16),b0=new Float32Array(9),R0=new Float32Array(4);function no(o,n,a){const s=o[0];if(s<=0||s>0)return o;const u=n*a;let f=E0[u];if(f===void 0&&(f=new Float32Array(u),E0[u]=f),n!==0){s.toArray(f,0);for(let h=1,d=0;h!==n;++h)d+=a,o[h].toArray(f,d)}return f}function gn(o,n){if(o.length!==n.length)return!1;for(let a=0,s=o.length;a<s;a++)if(o[a]!==n[a])return!1;return!0}function _n(o,n){for(let a=0,s=n.length;a<s;a++)o[a]=n[a]}function pc(o,n){let a=T0[n];a===void 0&&(a=new Int32Array(n),T0[n]=a);for(let s=0;s!==n;++s)a[s]=o.allocateTextureUnit();return a}function Lb(o,n){const a=this.cache;a[0]!==n&&(o.uniform1f(this.addr,n),a[0]=n)}function Ob(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2f(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(gn(a,n))return;o.uniform2fv(this.addr,n),_n(a,n)}}function zb(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3f(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else if(n.r!==void 0)(a[0]!==n.r||a[1]!==n.g||a[2]!==n.b)&&(o.uniform3f(this.addr,n.r,n.g,n.b),a[0]=n.r,a[1]=n.g,a[2]=n.b);else{if(gn(a,n))return;o.uniform3fv(this.addr,n),_n(a,n)}}function Pb(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4f(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(gn(a,n))return;o.uniform4fv(this.addr,n),_n(a,n)}}function Ib(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(gn(a,n))return;o.uniformMatrix2fv(this.addr,!1,n),_n(a,n)}else{if(gn(a,s))return;R0.set(s),o.uniformMatrix2fv(this.addr,!1,R0),_n(a,s)}}function Bb(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(gn(a,n))return;o.uniformMatrix3fv(this.addr,!1,n),_n(a,n)}else{if(gn(a,s))return;b0.set(s),o.uniformMatrix3fv(this.addr,!1,b0),_n(a,s)}}function Fb(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(gn(a,n))return;o.uniformMatrix4fv(this.addr,!1,n),_n(a,n)}else{if(gn(a,s))return;A0.set(s),o.uniformMatrix4fv(this.addr,!1,A0),_n(a,s)}}function Hb(o,n){const a=this.cache;a[0]!==n&&(o.uniform1i(this.addr,n),a[0]=n)}function Gb(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2i(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(gn(a,n))return;o.uniform2iv(this.addr,n),_n(a,n)}}function Vb(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3i(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else{if(gn(a,n))return;o.uniform3iv(this.addr,n),_n(a,n)}}function Xb(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4i(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(gn(a,n))return;o.uniform4iv(this.addr,n),_n(a,n)}}function qb(o,n){const a=this.cache;a[0]!==n&&(o.uniform1ui(this.addr,n),a[0]=n)}function Yb(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2ui(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(gn(a,n))return;o.uniform2uiv(this.addr,n),_n(a,n)}}function kb(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3ui(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else{if(gn(a,n))return;o.uniform3uiv(this.addr,n),_n(a,n)}}function Wb(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4ui(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(gn(a,n))return;o.uniform4uiv(this.addr,n),_n(a,n)}}function Zb(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u);let f;this.type===o.SAMPLER_2D_SHADOW?(M0.compareFunction=Q0,f=M0):f=dS,a.setTexture2D(n||f,u)}function jb(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTexture3D(n||mS,u)}function Kb(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTextureCube(n||gS,u)}function Qb(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTexture2DArray(n||pS,u)}function Jb(o){switch(o){case 5126:return Lb;case 35664:return Ob;case 35665:return zb;case 35666:return Pb;case 35674:return Ib;case 35675:return Bb;case 35676:return Fb;case 5124:case 35670:return Hb;case 35667:case 35671:return Gb;case 35668:case 35672:return Vb;case 35669:case 35673:return Xb;case 5125:return qb;case 36294:return Yb;case 36295:return kb;case 36296:return Wb;case 35678:case 36198:case 36298:case 36306:case 35682:return Zb;case 35679:case 36299:case 36307:return jb;case 35680:case 36300:case 36308:case 36293:return Kb;case 36289:case 36303:case 36311:case 36292:return Qb}}function $b(o,n){o.uniform1fv(this.addr,n)}function t1(o,n){const a=no(n,this.size,2);o.uniform2fv(this.addr,a)}function e1(o,n){const a=no(n,this.size,3);o.uniform3fv(this.addr,a)}function n1(o,n){const a=no(n,this.size,4);o.uniform4fv(this.addr,a)}function i1(o,n){const a=no(n,this.size,4);o.uniformMatrix2fv(this.addr,!1,a)}function a1(o,n){const a=no(n,this.size,9);o.uniformMatrix3fv(this.addr,!1,a)}function r1(o,n){const a=no(n,this.size,16);o.uniformMatrix4fv(this.addr,!1,a)}function s1(o,n){o.uniform1iv(this.addr,n)}function o1(o,n){o.uniform2iv(this.addr,n)}function l1(o,n){o.uniform3iv(this.addr,n)}function u1(o,n){o.uniform4iv(this.addr,n)}function c1(o,n){o.uniform1uiv(this.addr,n)}function f1(o,n){o.uniform2uiv(this.addr,n)}function h1(o,n){o.uniform3uiv(this.addr,n)}function d1(o,n){o.uniform4uiv(this.addr,n)}function p1(o,n,a){const s=this.cache,u=n.length,f=pc(a,u);gn(s,f)||(o.uniform1iv(this.addr,f),_n(s,f));for(let h=0;h!==u;++h)a.setTexture2D(n[h]||dS,f[h])}function m1(o,n,a){const s=this.cache,u=n.length,f=pc(a,u);gn(s,f)||(o.uniform1iv(this.addr,f),_n(s,f));for(let h=0;h!==u;++h)a.setTexture3D(n[h]||mS,f[h])}function g1(o,n,a){const s=this.cache,u=n.length,f=pc(a,u);gn(s,f)||(o.uniform1iv(this.addr,f),_n(s,f));for(let h=0;h!==u;++h)a.setTextureCube(n[h]||gS,f[h])}function _1(o,n,a){const s=this.cache,u=n.length,f=pc(a,u);gn(s,f)||(o.uniform1iv(this.addr,f),_n(s,f));for(let h=0;h!==u;++h)a.setTexture2DArray(n[h]||pS,f[h])}function v1(o){switch(o){case 5126:return $b;case 35664:return t1;case 35665:return e1;case 35666:return n1;case 35674:return i1;case 35675:return a1;case 35676:return r1;case 5124:case 35670:return s1;case 35667:case 35671:return o1;case 35668:case 35672:return l1;case 35669:case 35673:return u1;case 5125:return c1;case 36294:return f1;case 36295:return h1;case 36296:return d1;case 35678:case 36198:case 36298:case 36306:case 35682:return p1;case 35679:case 36299:case 36307:return m1;case 35680:case 36300:case 36308:case 36293:return g1;case 36289:case 36303:case 36311:case 36292:return _1}}class S1{constructor(n,a,s){this.id=n,this.addr=s,this.cache=[],this.type=a.type,this.setValue=Jb(a.type)}}class x1{constructor(n,a,s){this.id=n,this.addr=s,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=v1(a.type)}}class y1{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,a,s){const u=this.seq;for(let f=0,h=u.length;f!==h;++f){const d=u[f];d.setValue(n,a[d.id],s)}}}const Td=/(\w+)(\])?(\[|\.)?/g;function C0(o,n){o.seq.push(n),o.map[n.id]=n}function M1(o,n,a){const s=o.name,u=s.length;for(Td.lastIndex=0;;){const f=Td.exec(s),h=Td.lastIndex;let d=f[1];const _=f[2]==="]",g=f[3];if(_&&(d=d|0),g===void 0||g==="["&&h+2===u){C0(a,g===void 0?new S1(d,o,n):new x1(d,o,n));break}else{let m=a.map[d];m===void 0&&(m=new y1(d),C0(a,m)),a=m}}}class lc{constructor(n,a){this.seq=[],this.map={};const s=n.getProgramParameter(a,n.ACTIVE_UNIFORMS);for(let u=0;u<s;++u){const f=n.getActiveUniform(a,u),h=n.getUniformLocation(a,f.name);M1(f,h,this)}}setValue(n,a,s,u){const f=this.map[a];f!==void 0&&f.setValue(n,s,u)}setOptional(n,a,s){const u=a[s];u!==void 0&&this.setValue(n,s,u)}static upload(n,a,s,u){for(let f=0,h=a.length;f!==h;++f){const d=a[f],_=s[d.id];_.needsUpdate!==!1&&d.setValue(n,_.value,u)}}static seqWithValue(n,a){const s=[];for(let u=0,f=n.length;u!==f;++u){const h=n[u];h.id in a&&s.push(h)}return s}}function w0(o,n,a){const s=o.createShader(n);return o.shaderSource(s,a),o.compileShader(s),s}const E1=37297;let T1=0;function A1(o,n){const a=o.split(`
`),s=[],u=Math.max(n-6,0),f=Math.min(n+6,a.length);for(let h=u;h<f;h++){const d=h+1;s.push(`${d===n?">":" "} ${d}: ${a[h]}`)}return s.join(`
`)}const D0=new he;function b1(o){Ce._getMatrix(D0,Ce.workingColorSpace,o);const n=`mat3( ${D0.elements.map(a=>a.toFixed(4))} )`;switch(Ce.getTransfer(o)){case uc:return[n,"LinearTransferOETF"];case Xe:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[n,"LinearTransferOETF"]}}function U0(o,n,a){const s=o.getShaderParameter(n,o.COMPILE_STATUS),f=(o.getShaderInfoLog(n)||"").trim();if(s&&f==="")return"";const h=/ERROR: 0:(\d+)/.exec(f);if(h){const d=parseInt(h[1]);return a.toUpperCase()+`

`+f+`

`+A1(o.getShaderSource(n),d)}else return f}function R1(o,n){const a=b1(n);return[`vec4 ${o}( vec4 value ) {`,`	return ${a[1]}( vec4( value.rgb * ${a[0]}, value.a ) );`,"}"].join(`
`)}function C1(o,n){let a;switch(n){case NM:a="Linear";break;case LM:a="Reinhard";break;case OM:a="Cineon";break;case zM:a="ACESFilmic";break;case IM:a="AgX";break;case BM:a="Neutral";break;case PM:a="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),a="Linear"}return"vec3 "+o+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}const ic=new ot;function w1(){Ce.getLuminanceCoefficients(ic);const o=ic.x.toFixed(4),n=ic.y.toFixed(4),a=ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${n}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function D1(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(il).join(`
`)}function U1(o){const n=[];for(const a in o){const s=o[a];s!==!1&&n.push("#define "+a+" "+s)}return n.join(`
`)}function N1(o,n){const a={},s=o.getProgramParameter(n,o.ACTIVE_ATTRIBUTES);for(let u=0;u<s;u++){const f=o.getActiveAttrib(n,u),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),a[h]={type:f.type,location:o.getAttribLocation(n,h),locationSize:d}}return a}function il(o){return o!==""}function N0(o,n){const a=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function L0(o,n){return o.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const L1=/^[ \t]*#include +<([\w\d./]+)>/gm;function dp(o){return o.replace(L1,z1)}const O1=new Map;function z1(o,n){let a=de[n];if(a===void 0){const s=O1.get(n);if(s!==void 0)a=de[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,s);else throw new Error("Can not resolve #include <"+n+">")}return dp(a)}const P1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function O0(o){return o.replace(P1,I1)}function I1(o,n,a,s){let u="";for(let f=parseInt(n);f<parseInt(a);f++)u+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return u}function z0(o){let n=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?n+=`
#define HIGH_PRECISION`:o.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}function B1(o){let n="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===F0?n="SHADOWMAP_TYPE_PCF":o.shadowMapType===fM?n="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===ga&&(n="SHADOWMAP_TYPE_VSM"),n}function F1(o){let n="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case Qs:case Js:n="ENVMAP_TYPE_CUBE";break;case hc:n="ENVMAP_TYPE_CUBE_UV";break}return n}function H1(o){let n="ENVMAP_MODE_REFLECTION";return o.envMap&&o.envMapMode===Js&&(n="ENVMAP_MODE_REFRACTION"),n}function G1(o){let n="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case H0:n="ENVMAP_BLENDING_MULTIPLY";break;case DM:n="ENVMAP_BLENDING_MIX";break;case UM:n="ENVMAP_BLENDING_ADD";break}return n}function V1(o){const n=o.envMapCubeUVHeight;if(n===null)return null;const a=Math.log2(n)-2,s=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,a),112)),texelHeight:s,maxMip:a}}function X1(o,n,a,s){const u=o.getContext(),f=a.defines;let h=a.vertexShader,d=a.fragmentShader;const _=B1(a),g=F1(a),v=H1(a),m=G1(a),x=V1(a),M=D1(a),b=U1(f),R=u.createProgram();let y,S,I=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(y=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b].filter(il).join(`
`),y.length>0&&(y+=`
`),S=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b].filter(il).join(`
`),S.length>0&&(S+=`
`)):(y=[z0(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+v:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+_:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(il).join(`
`),S=[z0(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+g:"",a.envMap?"#define "+v:"",a.envMap?"#define "+m:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor||a.batchingColor?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+_:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==ir?"#define TONE_MAPPING":"",a.toneMapping!==ir?de.tonemapping_pars_fragment:"",a.toneMapping!==ir?C1("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,R1("linearToOutputTexel",a.outputColorSpace),w1(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(il).join(`
`)),h=dp(h),h=N0(h,a),h=L0(h,a),d=dp(d),d=N0(d,a),d=L0(d,a),h=O0(h),d=O0(d),a.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,y=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,S=["#define varying in",a.glslVersion===Wv?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===Wv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const P=I+y+h,U=I+S+d,V=w0(u,u.VERTEX_SHADER,P),H=w0(u,u.FRAGMENT_SHADER,U);u.attachShader(R,V),u.attachShader(R,H),a.index0AttributeName!==void 0?u.bindAttribLocation(R,0,a.index0AttributeName):a.morphTargets===!0&&u.bindAttribLocation(R,0,"position"),u.linkProgram(R);function O(G){if(o.debug.checkShaderErrors){const it=u.getProgramInfoLog(R)||"",ut=u.getShaderInfoLog(V)||"",gt=u.getShaderInfoLog(H)||"",lt=it.trim(),W=ut.trim(),at=gt.trim();let j=!0,_t=!0;if(u.getProgramParameter(R,u.LINK_STATUS)===!1)if(j=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(u,R,V,H);else{const St=U0(u,V,"vertex"),Ht=U0(u,H,"fragment");console.error("THREE.WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(R,u.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+lt+`
`+St+`
`+Ht)}else lt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",lt):(W===""||at==="")&&(_t=!1);_t&&(G.diagnostics={runnable:j,programLog:lt,vertexShader:{log:W,prefix:y},fragmentShader:{log:at,prefix:S}})}u.deleteShader(V),u.deleteShader(H),Y=new lc(u,R),w=N1(u,R)}let Y;this.getUniforms=function(){return Y===void 0&&O(this),Y};let w;this.getAttributes=function(){return w===void 0&&O(this),w};let C=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=u.getProgramParameter(R,E1)),C},this.destroy=function(){s.releaseStatesOfProgram(this),u.deleteProgram(R),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=T1++,this.cacheKey=n,this.usedTimes=1,this.program=R,this.vertexShader=V,this.fragmentShader=H,this}let q1=0;class Y1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const a=n.vertexShader,s=n.fragmentShader,u=this._getShaderStage(a),f=this._getShaderStage(s),h=this._getShaderCacheForMaterial(n);return h.has(u)===!1&&(h.add(u),u.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(n){const a=this.materialCache.get(n);for(const s of a)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const a=this.materialCache;let s=a.get(n);return s===void 0&&(s=new Set,a.set(n,s)),s}_getShaderStage(n){const a=this.shaderCache;let s=a.get(n);return s===void 0&&(s=new k1(n),a.set(n,s)),s}}class k1{constructor(n){this.id=q1++,this.code=n,this.usedTimes=0}}function W1(o,n,a,s,u,f,h){const d=new tS,_=new Y1,g=new Set,v=[],m=u.logarithmicDepthBuffer,x=u.vertexTextures;let M=u.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(w){return g.add(w),w===0?"uv":`uv${w}`}function y(w,C,G,it,ut){const gt=it.fog,lt=ut.geometry,W=w.isMeshStandardMaterial?it.environment:null,at=(w.isMeshStandardMaterial?a:n).get(w.envMap||W),j=at&&at.mapping===hc?at.image.height:null,_t=b[w.type];w.precision!==null&&(M=u.getMaxPrecision(w.precision),M!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",M,"instead."));const St=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,Ht=St!==void 0?St.length:0;let re=0;lt.morphAttributes.position!==void 0&&(re=1),lt.morphAttributes.normal!==void 0&&(re=2),lt.morphAttributes.color!==void 0&&(re=3);let Ee,z,ct,J;if(_t){const Se=Xi[_t];Ee=Se.vertexShader,z=Se.fragmentShader}else Ee=w.vertexShader,z=w.fragmentShader,_.update(w),ct=_.getVertexShaderID(w),J=_.getFragmentShaderID(w);const nt=o.getRenderTarget(),yt=o.state.buffers.depth.getReversed(),Ut=ut.isInstancedMesh===!0,bt=ut.isBatchedMesh===!0,Mt=!!w.map,Yt=!!w.matcap,L=!!at,He=!!w.aoMap,ae=!!w.lightMap,Kt=!!w.bumpMap,Nt=!!w.normalMap,ne=!!w.displacementMap,Bt=!!w.emissiveMap,se=!!w.metalnessMap,qe=!!w.roughnessMap,ke=w.anisotropy>0,D=w.clearcoat>0,T=w.dispersion>0,tt=w.iridescence>0,dt=w.sheen>0,vt=w.transmission>0,ft=ke&&!!w.anisotropyMap,Vt=D&&!!w.clearcoatMap,Rt=D&&!!w.clearcoatNormalMap,Wt=D&&!!w.clearcoatRoughnessMap,jt=tt&&!!w.iridescenceMap,Tt=tt&&!!w.iridescenceThicknessMap,Lt=dt&&!!w.sheenColorMap,ee=dt&&!!w.sheenRoughnessMap,Zt=!!w.specularMap,Ot=!!w.specularColorMap,ue=!!w.specularIntensityMap,F=vt&&!!w.transmissionMap,At=vt&&!!w.thicknessMap,wt=!!w.gradientMap,Gt=!!w.alphaMap,xt=w.alphaTest>0,mt=!!w.alphaHash,kt=!!w.extensions;let le=ir;w.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(le=o.toneMapping);const Ge={shaderID:_t,shaderType:w.type,shaderName:w.name,vertexShader:Ee,fragmentShader:z,defines:w.defines,customVertexShaderID:ct,customFragmentShaderID:J,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:M,batching:bt,batchingColor:bt&&ut._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&ut.instanceColor!==null,instancingMorph:Ut&&ut.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:nt===null?o.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:$s,alphaToCoverage:!!w.alphaToCoverage,map:Mt,matcap:Yt,envMap:L,envMapMode:L&&at.mapping,envMapCubeUVHeight:j,aoMap:He,lightMap:ae,bumpMap:Kt,normalMap:Nt,displacementMap:x&&ne,emissiveMap:Bt,normalMapObjectSpace:Nt&&w.normalMapType===VM,normalMapTangentSpace:Nt&&w.normalMapType===K0,metalnessMap:se,roughnessMap:qe,anisotropy:ke,anisotropyMap:ft,clearcoat:D,clearcoatMap:Vt,clearcoatNormalMap:Rt,clearcoatRoughnessMap:Wt,dispersion:T,iridescence:tt,iridescenceMap:jt,iridescenceThicknessMap:Tt,sheen:dt,sheenColorMap:Lt,sheenRoughnessMap:ee,specularMap:Zt,specularColorMap:Ot,specularIntensityMap:ue,transmission:vt,transmissionMap:F,thicknessMap:At,gradientMap:wt,opaque:w.transparent===!1&&w.blending===Zs&&w.alphaToCoverage===!1,alphaMap:Gt,alphaTest:xt,alphaHash:mt,combine:w.combine,mapUv:Mt&&R(w.map.channel),aoMapUv:He&&R(w.aoMap.channel),lightMapUv:ae&&R(w.lightMap.channel),bumpMapUv:Kt&&R(w.bumpMap.channel),normalMapUv:Nt&&R(w.normalMap.channel),displacementMapUv:ne&&R(w.displacementMap.channel),emissiveMapUv:Bt&&R(w.emissiveMap.channel),metalnessMapUv:se&&R(w.metalnessMap.channel),roughnessMapUv:qe&&R(w.roughnessMap.channel),anisotropyMapUv:ft&&R(w.anisotropyMap.channel),clearcoatMapUv:Vt&&R(w.clearcoatMap.channel),clearcoatNormalMapUv:Rt&&R(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Wt&&R(w.clearcoatRoughnessMap.channel),iridescenceMapUv:jt&&R(w.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&R(w.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&R(w.sheenColorMap.channel),sheenRoughnessMapUv:ee&&R(w.sheenRoughnessMap.channel),specularMapUv:Zt&&R(w.specularMap.channel),specularColorMapUv:Ot&&R(w.specularColorMap.channel),specularIntensityMapUv:ue&&R(w.specularIntensityMap.channel),transmissionMapUv:F&&R(w.transmissionMap.channel),thicknessMapUv:At&&R(w.thicknessMap.channel),alphaMapUv:Gt&&R(w.alphaMap.channel),vertexTangents:!!lt.attributes.tangent&&(Nt||ke),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,pointsUvs:ut.isPoints===!0&&!!lt.attributes.uv&&(Mt||Gt),fog:!!gt,useFog:w.fog===!0,fogExp2:!!gt&&gt.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:yt,skinning:ut.isSkinnedMesh===!0,morphTargets:lt.morphAttributes.position!==void 0,morphNormals:lt.morphAttributes.normal!==void 0,morphColors:lt.morphAttributes.color!==void 0,morphTargetsCount:Ht,morphTextureStride:re,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:w.dithering,shadowMapEnabled:o.shadowMap.enabled&&G.length>0,shadowMapType:o.shadowMap.type,toneMapping:le,decodeVideoTexture:Mt&&w.map.isVideoTexture===!0&&Ce.getTransfer(w.map.colorSpace)===Xe,decodeVideoTextureEmissive:Bt&&w.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(w.emissiveMap.colorSpace)===Xe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===_a,flipSided:w.side===kn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:kt&&w.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&w.extensions.multiDraw===!0||bt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ge.vertexUv1s=g.has(1),Ge.vertexUv2s=g.has(2),Ge.vertexUv3s=g.has(3),g.clear(),Ge}function S(w){const C=[];if(w.shaderID?C.push(w.shaderID):(C.push(w.customVertexShaderID),C.push(w.customFragmentShaderID)),w.defines!==void 0)for(const G in w.defines)C.push(G),C.push(w.defines[G]);return w.isRawShaderMaterial===!1&&(I(C,w),P(C,w),C.push(o.outputColorSpace)),C.push(w.customProgramCacheKey),C.join()}function I(w,C){w.push(C.precision),w.push(C.outputColorSpace),w.push(C.envMapMode),w.push(C.envMapCubeUVHeight),w.push(C.mapUv),w.push(C.alphaMapUv),w.push(C.lightMapUv),w.push(C.aoMapUv),w.push(C.bumpMapUv),w.push(C.normalMapUv),w.push(C.displacementMapUv),w.push(C.emissiveMapUv),w.push(C.metalnessMapUv),w.push(C.roughnessMapUv),w.push(C.anisotropyMapUv),w.push(C.clearcoatMapUv),w.push(C.clearcoatNormalMapUv),w.push(C.clearcoatRoughnessMapUv),w.push(C.iridescenceMapUv),w.push(C.iridescenceThicknessMapUv),w.push(C.sheenColorMapUv),w.push(C.sheenRoughnessMapUv),w.push(C.specularMapUv),w.push(C.specularColorMapUv),w.push(C.specularIntensityMapUv),w.push(C.transmissionMapUv),w.push(C.thicknessMapUv),w.push(C.combine),w.push(C.fogExp2),w.push(C.sizeAttenuation),w.push(C.morphTargetsCount),w.push(C.morphAttributeCount),w.push(C.numDirLights),w.push(C.numPointLights),w.push(C.numSpotLights),w.push(C.numSpotLightMaps),w.push(C.numHemiLights),w.push(C.numRectAreaLights),w.push(C.numDirLightShadows),w.push(C.numPointLightShadows),w.push(C.numSpotLightShadows),w.push(C.numSpotLightShadowsWithMaps),w.push(C.numLightProbes),w.push(C.shadowMapType),w.push(C.toneMapping),w.push(C.numClippingPlanes),w.push(C.numClipIntersection),w.push(C.depthPacking)}function P(w,C){d.disableAll(),C.supportsVertexTextures&&d.enable(0),C.instancing&&d.enable(1),C.instancingColor&&d.enable(2),C.instancingMorph&&d.enable(3),C.matcap&&d.enable(4),C.envMap&&d.enable(5),C.normalMapObjectSpace&&d.enable(6),C.normalMapTangentSpace&&d.enable(7),C.clearcoat&&d.enable(8),C.iridescence&&d.enable(9),C.alphaTest&&d.enable(10),C.vertexColors&&d.enable(11),C.vertexAlphas&&d.enable(12),C.vertexUv1s&&d.enable(13),C.vertexUv2s&&d.enable(14),C.vertexUv3s&&d.enable(15),C.vertexTangents&&d.enable(16),C.anisotropy&&d.enable(17),C.alphaHash&&d.enable(18),C.batching&&d.enable(19),C.dispersion&&d.enable(20),C.batchingColor&&d.enable(21),C.gradientMap&&d.enable(22),w.push(d.mask),d.disableAll(),C.fog&&d.enable(0),C.useFog&&d.enable(1),C.flatShading&&d.enable(2),C.logarithmicDepthBuffer&&d.enable(3),C.reversedDepthBuffer&&d.enable(4),C.skinning&&d.enable(5),C.morphTargets&&d.enable(6),C.morphNormals&&d.enable(7),C.morphColors&&d.enable(8),C.premultipliedAlpha&&d.enable(9),C.shadowMapEnabled&&d.enable(10),C.doubleSided&&d.enable(11),C.flipSided&&d.enable(12),C.useDepthPacking&&d.enable(13),C.dithering&&d.enable(14),C.transmission&&d.enable(15),C.sheen&&d.enable(16),C.opaque&&d.enable(17),C.pointsUvs&&d.enable(18),C.decodeVideoTexture&&d.enable(19),C.decodeVideoTextureEmissive&&d.enable(20),C.alphaToCoverage&&d.enable(21),w.push(d.mask)}function U(w){const C=b[w.type];let G;if(C){const it=Xi[C];G=vE.clone(it.uniforms)}else G=w.uniforms;return G}function V(w,C){let G;for(let it=0,ut=v.length;it<ut;it++){const gt=v[it];if(gt.cacheKey===C){G=gt,++G.usedTimes;break}}return G===void 0&&(G=new X1(o,C,w,f),v.push(G)),G}function H(w){if(--w.usedTimes===0){const C=v.indexOf(w);v[C]=v[v.length-1],v.pop(),w.destroy()}}function O(w){_.remove(w)}function Y(){_.dispose()}return{getParameters:y,getProgramCacheKey:S,getUniforms:U,acquireProgram:V,releaseProgram:H,releaseShaderCache:O,programs:v,dispose:Y}}function Z1(){let o=new WeakMap;function n(h){return o.has(h)}function a(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function u(h,d,_){o.get(h)[d]=_}function f(){o=new WeakMap}return{has:n,get:a,remove:s,update:u,dispose:f}}function j1(o,n){return o.groupOrder!==n.groupOrder?o.groupOrder-n.groupOrder:o.renderOrder!==n.renderOrder?o.renderOrder-n.renderOrder:o.material.id!==n.material.id?o.material.id-n.material.id:o.z!==n.z?o.z-n.z:o.id-n.id}function P0(o,n){return o.groupOrder!==n.groupOrder?o.groupOrder-n.groupOrder:o.renderOrder!==n.renderOrder?o.renderOrder-n.renderOrder:o.z!==n.z?n.z-o.z:o.id-n.id}function I0(){const o=[];let n=0;const a=[],s=[],u=[];function f(){n=0,a.length=0,s.length=0,u.length=0}function h(m,x,M,b,R,y){let S=o[n];return S===void 0?(S={id:m.id,object:m,geometry:x,material:M,groupOrder:b,renderOrder:m.renderOrder,z:R,group:y},o[n]=S):(S.id=m.id,S.object=m,S.geometry=x,S.material=M,S.groupOrder=b,S.renderOrder=m.renderOrder,S.z=R,S.group=y),n++,S}function d(m,x,M,b,R,y){const S=h(m,x,M,b,R,y);M.transmission>0?s.push(S):M.transparent===!0?u.push(S):a.push(S)}function _(m,x,M,b,R,y){const S=h(m,x,M,b,R,y);M.transmission>0?s.unshift(S):M.transparent===!0?u.unshift(S):a.unshift(S)}function g(m,x){a.length>1&&a.sort(m||j1),s.length>1&&s.sort(x||P0),u.length>1&&u.sort(x||P0)}function v(){for(let m=n,x=o.length;m<x;m++){const M=o[m];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:a,transmissive:s,transparent:u,init:f,push:d,unshift:_,finish:v,sort:g}}function K1(){let o=new WeakMap;function n(s,u){const f=o.get(s);let h;return f===void 0?(h=new I0,o.set(s,[h])):u>=f.length?(h=new I0,f.push(h)):h=f[u],h}function a(){o=new WeakMap}return{get:n,dispose:a}}function Q1(){const o={};return{get:function(n){if(o[n.id]!==void 0)return o[n.id];let a;switch(n.type){case"DirectionalLight":a={direction:new ot,color:new we};break;case"SpotLight":a={position:new ot,direction:new ot,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new ot,color:new we,distance:0,decay:0};break;case"HemisphereLight":a={direction:new ot,skyColor:new we,groundColor:new we};break;case"RectAreaLight":a={color:new we,position:new ot,halfWidth:new ot,halfHeight:new ot};break}return o[n.id]=a,a}}}function J1(){const o={};return{get:function(n){if(o[n.id]!==void 0)return o[n.id];let a;switch(n.type){case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[n.id]=a,a}}}let $1=0;function tR(o,n){return(n.castShadow?2:0)-(o.castShadow?2:0)+(n.map?1:0)-(o.map?1:0)}function eR(o){const n=new Q1,a=J1(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)s.probe.push(new ot);const u=new ot,f=new sn,h=new sn;function d(g){let v=0,m=0,x=0;for(let w=0;w<9;w++)s.probe[w].set(0,0,0);let M=0,b=0,R=0,y=0,S=0,I=0,P=0,U=0,V=0,H=0,O=0;g.sort(tR);for(let w=0,C=g.length;w<C;w++){const G=g[w],it=G.color,ut=G.intensity,gt=G.distance,lt=G.shadow&&G.shadow.map?G.shadow.map.texture:null;if(G.isAmbientLight)v+=it.r*ut,m+=it.g*ut,x+=it.b*ut;else if(G.isLightProbe){for(let W=0;W<9;W++)s.probe[W].addScaledVector(G.sh.coefficients[W],ut);O++}else if(G.isDirectionalLight){const W=n.get(G);if(W.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const at=G.shadow,j=a.get(G);j.shadowIntensity=at.intensity,j.shadowBias=at.bias,j.shadowNormalBias=at.normalBias,j.shadowRadius=at.radius,j.shadowMapSize=at.mapSize,s.directionalShadow[M]=j,s.directionalShadowMap[M]=lt,s.directionalShadowMatrix[M]=G.shadow.matrix,I++}s.directional[M]=W,M++}else if(G.isSpotLight){const W=n.get(G);W.position.setFromMatrixPosition(G.matrixWorld),W.color.copy(it).multiplyScalar(ut),W.distance=gt,W.coneCos=Math.cos(G.angle),W.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),W.decay=G.decay,s.spot[R]=W;const at=G.shadow;if(G.map&&(s.spotLightMap[V]=G.map,V++,at.updateMatrices(G),G.castShadow&&H++),s.spotLightMatrix[R]=at.matrix,G.castShadow){const j=a.get(G);j.shadowIntensity=at.intensity,j.shadowBias=at.bias,j.shadowNormalBias=at.normalBias,j.shadowRadius=at.radius,j.shadowMapSize=at.mapSize,s.spotShadow[R]=j,s.spotShadowMap[R]=lt,U++}R++}else if(G.isRectAreaLight){const W=n.get(G);W.color.copy(it).multiplyScalar(ut),W.halfWidth.set(G.width*.5,0,0),W.halfHeight.set(0,G.height*.5,0),s.rectArea[y]=W,y++}else if(G.isPointLight){const W=n.get(G);if(W.color.copy(G.color).multiplyScalar(G.intensity),W.distance=G.distance,W.decay=G.decay,G.castShadow){const at=G.shadow,j=a.get(G);j.shadowIntensity=at.intensity,j.shadowBias=at.bias,j.shadowNormalBias=at.normalBias,j.shadowRadius=at.radius,j.shadowMapSize=at.mapSize,j.shadowCameraNear=at.camera.near,j.shadowCameraFar=at.camera.far,s.pointShadow[b]=j,s.pointShadowMap[b]=lt,s.pointShadowMatrix[b]=G.shadow.matrix,P++}s.point[b]=W,b++}else if(G.isHemisphereLight){const W=n.get(G);W.skyColor.copy(G.color).multiplyScalar(ut),W.groundColor.copy(G.groundColor).multiplyScalar(ut),s.hemi[S]=W,S++}}y>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Pt.LTC_FLOAT_1,s.rectAreaLTC2=Pt.LTC_FLOAT_2):(s.rectAreaLTC1=Pt.LTC_HALF_1,s.rectAreaLTC2=Pt.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=m,s.ambient[2]=x;const Y=s.hash;(Y.directionalLength!==M||Y.pointLength!==b||Y.spotLength!==R||Y.rectAreaLength!==y||Y.hemiLength!==S||Y.numDirectionalShadows!==I||Y.numPointShadows!==P||Y.numSpotShadows!==U||Y.numSpotMaps!==V||Y.numLightProbes!==O)&&(s.directional.length=M,s.spot.length=R,s.rectArea.length=y,s.point.length=b,s.hemi.length=S,s.directionalShadow.length=I,s.directionalShadowMap.length=I,s.pointShadow.length=P,s.pointShadowMap.length=P,s.spotShadow.length=U,s.spotShadowMap.length=U,s.directionalShadowMatrix.length=I,s.pointShadowMatrix.length=P,s.spotLightMatrix.length=U+V-H,s.spotLightMap.length=V,s.numSpotLightShadowsWithMaps=H,s.numLightProbes=O,Y.directionalLength=M,Y.pointLength=b,Y.spotLength=R,Y.rectAreaLength=y,Y.hemiLength=S,Y.numDirectionalShadows=I,Y.numPointShadows=P,Y.numSpotShadows=U,Y.numSpotMaps=V,Y.numLightProbes=O,s.version=$1++)}function _(g,v){let m=0,x=0,M=0,b=0,R=0;const y=v.matrixWorldInverse;for(let S=0,I=g.length;S<I;S++){const P=g[S];if(P.isDirectionalLight){const U=s.directional[m];U.direction.setFromMatrixPosition(P.matrixWorld),u.setFromMatrixPosition(P.target.matrixWorld),U.direction.sub(u),U.direction.transformDirection(y),m++}else if(P.isSpotLight){const U=s.spot[M];U.position.setFromMatrixPosition(P.matrixWorld),U.position.applyMatrix4(y),U.direction.setFromMatrixPosition(P.matrixWorld),u.setFromMatrixPosition(P.target.matrixWorld),U.direction.sub(u),U.direction.transformDirection(y),M++}else if(P.isRectAreaLight){const U=s.rectArea[b];U.position.setFromMatrixPosition(P.matrixWorld),U.position.applyMatrix4(y),h.identity(),f.copy(P.matrixWorld),f.premultiply(y),h.extractRotation(f),U.halfWidth.set(P.width*.5,0,0),U.halfHeight.set(0,P.height*.5,0),U.halfWidth.applyMatrix4(h),U.halfHeight.applyMatrix4(h),b++}else if(P.isPointLight){const U=s.point[x];U.position.setFromMatrixPosition(P.matrixWorld),U.position.applyMatrix4(y),x++}else if(P.isHemisphereLight){const U=s.hemi[R];U.direction.setFromMatrixPosition(P.matrixWorld),U.direction.transformDirection(y),R++}}}return{setup:d,setupView:_,state:s}}function B0(o){const n=new eR(o),a=[],s=[];function u(v){g.camera=v,a.length=0,s.length=0}function f(v){a.push(v)}function h(v){s.push(v)}function d(){n.setup(a)}function _(v){n.setupView(a,v)}const g={lightsArray:a,shadowsArray:s,camera:null,lights:n,transmissionRenderTarget:{}};return{init:u,state:g,setupLights:d,setupLightsView:_,pushLight:f,pushShadow:h}}function nR(o){let n=new WeakMap;function a(u,f=0){const h=n.get(u);let d;return h===void 0?(d=new B0(o),n.set(u,[d])):f>=h.length?(d=new B0(o),h.push(d)):d=h[f],d}function s(){n=new WeakMap}return{get:a,dispose:s}}const iR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,aR=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function rR(o,n,a){let s=new bp;const u=new Le,f=new Le,h=new an,d=new CE({depthPacking:GM}),_=new wE,g={},v=a.maxTextureSize,m={[ar]:kn,[kn]:ar,[_a]:_a},x=new rr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:iR,fragmentShader:aR}),M=x.clone();M.defines.HORIZONTAL_PASS=1;const b=new kr;b.setAttribute("position",new ki(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new wi(b,x),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=F0;let S=this.type;this.render=function(H,O,Y){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||H.length===0)return;const w=o.getRenderTarget(),C=o.getActiveCubeFace(),G=o.getActiveMipmapLevel(),it=o.state;it.setBlending(nr),it.buffers.depth.getReversed()===!0?it.buffers.color.setClear(0,0,0,0):it.buffers.color.setClear(1,1,1,1),it.buffers.depth.setTest(!0),it.setScissorTest(!1);const ut=S!==ga&&this.type===ga,gt=S===ga&&this.type!==ga;for(let lt=0,W=H.length;lt<W;lt++){const at=H[lt],j=at.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",at,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;u.copy(j.mapSize);const _t=j.getFrameExtents();if(u.multiply(_t),f.copy(j.mapSize),(u.x>v||u.y>v)&&(u.x>v&&(f.x=Math.floor(v/_t.x),u.x=f.x*_t.x,j.mapSize.x=f.x),u.y>v&&(f.y=Math.floor(v/_t.y),u.y=f.y*_t.y,j.mapSize.y=f.y)),j.map===null||ut===!0||gt===!0){const Ht=this.type!==ga?{minFilter:Di,magFilter:Di}:{};j.map!==null&&j.map.dispose(),j.map=new qr(u.x,u.y,Ht),j.map.texture.name=at.name+".shadowMap",j.camera.updateProjectionMatrix()}o.setRenderTarget(j.map),o.clear();const St=j.getViewportCount();for(let Ht=0;Ht<St;Ht++){const re=j.getViewport(Ht);h.set(f.x*re.x,f.y*re.y,f.x*re.z,f.y*re.w),it.viewport(h),j.updateMatrices(at,Ht),s=j.getFrustum(),U(O,Y,j.camera,at,this.type)}j.isPointLightShadow!==!0&&this.type===ga&&I(j,Y),j.needsUpdate=!1}S=this.type,y.needsUpdate=!1,o.setRenderTarget(w,C,G)};function I(H,O){const Y=n.update(R);x.defines.VSM_SAMPLES!==H.blurSamples&&(x.defines.VSM_SAMPLES=H.blurSamples,M.defines.VSM_SAMPLES=H.blurSamples,x.needsUpdate=!0,M.needsUpdate=!0),H.mapPass===null&&(H.mapPass=new qr(u.x,u.y)),x.uniforms.shadow_pass.value=H.map.texture,x.uniforms.resolution.value=H.mapSize,x.uniforms.radius.value=H.radius,o.setRenderTarget(H.mapPass),o.clear(),o.renderBufferDirect(O,null,Y,x,R,null),M.uniforms.shadow_pass.value=H.mapPass.texture,M.uniforms.resolution.value=H.mapSize,M.uniforms.radius.value=H.radius,o.setRenderTarget(H.map),o.clear(),o.renderBufferDirect(O,null,Y,M,R,null)}function P(H,O,Y,w){let C=null;const G=Y.isPointLight===!0?H.customDistanceMaterial:H.customDepthMaterial;if(G!==void 0)C=G;else if(C=Y.isPointLight===!0?_:d,o.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){const it=C.uuid,ut=O.uuid;let gt=g[it];gt===void 0&&(gt={},g[it]=gt);let lt=gt[ut];lt===void 0&&(lt=C.clone(),gt[ut]=lt,O.addEventListener("dispose",V)),C=lt}if(C.visible=O.visible,C.wireframe=O.wireframe,w===ga?C.side=O.shadowSide!==null?O.shadowSide:O.side:C.side=O.shadowSide!==null?O.shadowSide:m[O.side],C.alphaMap=O.alphaMap,C.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,C.map=O.map,C.clipShadows=O.clipShadows,C.clippingPlanes=O.clippingPlanes,C.clipIntersection=O.clipIntersection,C.displacementMap=O.displacementMap,C.displacementScale=O.displacementScale,C.displacementBias=O.displacementBias,C.wireframeLinewidth=O.wireframeLinewidth,C.linewidth=O.linewidth,Y.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const it=o.properties.get(C);it.light=Y}return C}function U(H,O,Y,w,C){if(H.visible===!1)return;if(H.layers.test(O.layers)&&(H.isMesh||H.isLine||H.isPoints)&&(H.castShadow||H.receiveShadow&&C===ga)&&(!H.frustumCulled||s.intersectsObject(H))){H.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,H.matrixWorld);const ut=n.update(H),gt=H.material;if(Array.isArray(gt)){const lt=ut.groups;for(let W=0,at=lt.length;W<at;W++){const j=lt[W],_t=gt[j.materialIndex];if(_t&&_t.visible){const St=P(H,_t,w,C);H.onBeforeShadow(o,H,O,Y,ut,St,j),o.renderBufferDirect(Y,null,ut,St,H,j),H.onAfterShadow(o,H,O,Y,ut,St,j)}}}else if(gt.visible){const lt=P(H,gt,w,C);H.onBeforeShadow(o,H,O,Y,ut,lt,null),o.renderBufferDirect(Y,null,ut,lt,H,null),H.onAfterShadow(o,H,O,Y,ut,lt,null)}}const it=H.children;for(let ut=0,gt=it.length;ut<gt;ut++)U(it[ut],O,Y,w,C)}function V(H){H.target.removeEventListener("dispose",V);for(const Y in g){const w=g[Y],C=H.target.uuid;C in w&&(w[C].dispose(),delete w[C])}}}const sR={[Rd]:Cd,[wd]:Nd,[Dd]:Ld,[Ks]:Ud,[Cd]:Rd,[Nd]:wd,[Ld]:Dd,[Ud]:Ks};function oR(o,n){function a(){let F=!1;const At=new an;let wt=null;const Gt=new an(0,0,0,0);return{setMask:function(xt){wt!==xt&&!F&&(o.colorMask(xt,xt,xt,xt),wt=xt)},setLocked:function(xt){F=xt},setClear:function(xt,mt,kt,le,Ge){Ge===!0&&(xt*=le,mt*=le,kt*=le),At.set(xt,mt,kt,le),Gt.equals(At)===!1&&(o.clearColor(xt,mt,kt,le),Gt.copy(At))},reset:function(){F=!1,wt=null,Gt.set(-1,0,0,0)}}}function s(){let F=!1,At=!1,wt=null,Gt=null,xt=null;return{setReversed:function(mt){if(At!==mt){const kt=n.get("EXT_clip_control");mt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),At=mt;const le=xt;xt=null,this.setClear(le)}},getReversed:function(){return At},setTest:function(mt){mt?nt(o.DEPTH_TEST):yt(o.DEPTH_TEST)},setMask:function(mt){wt!==mt&&!F&&(o.depthMask(mt),wt=mt)},setFunc:function(mt){if(At&&(mt=sR[mt]),Gt!==mt){switch(mt){case Rd:o.depthFunc(o.NEVER);break;case Cd:o.depthFunc(o.ALWAYS);break;case wd:o.depthFunc(o.LESS);break;case Ks:o.depthFunc(o.LEQUAL);break;case Dd:o.depthFunc(o.EQUAL);break;case Ud:o.depthFunc(o.GEQUAL);break;case Nd:o.depthFunc(o.GREATER);break;case Ld:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Gt=mt}},setLocked:function(mt){F=mt},setClear:function(mt){xt!==mt&&(At&&(mt=1-mt),o.clearDepth(mt),xt=mt)},reset:function(){F=!1,wt=null,Gt=null,xt=null,At=!1}}}function u(){let F=!1,At=null,wt=null,Gt=null,xt=null,mt=null,kt=null,le=null,Ge=null;return{setTest:function(Se){F||(Se?nt(o.STENCIL_TEST):yt(o.STENCIL_TEST))},setMask:function(Se){At!==Se&&!F&&(o.stencilMask(Se),At=Se)},setFunc:function(Se,Je,dn){(wt!==Se||Gt!==Je||xt!==dn)&&(o.stencilFunc(Se,Je,dn),wt=Se,Gt=Je,xt=dn)},setOp:function(Se,Je,dn){(mt!==Se||kt!==Je||le!==dn)&&(o.stencilOp(Se,Je,dn),mt=Se,kt=Je,le=dn)},setLocked:function(Se){F=Se},setClear:function(Se){Ge!==Se&&(o.clearStencil(Se),Ge=Se)},reset:function(){F=!1,At=null,wt=null,Gt=null,xt=null,mt=null,kt=null,le=null,Ge=null}}}const f=new a,h=new s,d=new u,_=new WeakMap,g=new WeakMap;let v={},m={},x=new WeakMap,M=[],b=null,R=!1,y=null,S=null,I=null,P=null,U=null,V=null,H=null,O=new we(0,0,0),Y=0,w=!1,C=null,G=null,it=null,ut=null,gt=null;const lt=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,at=0;const j=o.getParameter(o.VERSION);j.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(j)[1]),W=at>=1):j.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),W=at>=2);let _t=null,St={};const Ht=o.getParameter(o.SCISSOR_BOX),re=o.getParameter(o.VIEWPORT),Ee=new an().fromArray(Ht),z=new an().fromArray(re);function ct(F,At,wt,Gt){const xt=new Uint8Array(4),mt=o.createTexture();o.bindTexture(F,mt),o.texParameteri(F,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(F,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let kt=0;kt<wt;kt++)F===o.TEXTURE_3D||F===o.TEXTURE_2D_ARRAY?o.texImage3D(At,0,o.RGBA,1,1,Gt,0,o.RGBA,o.UNSIGNED_BYTE,xt):o.texImage2D(At+kt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,xt);return mt}const J={};J[o.TEXTURE_2D]=ct(o.TEXTURE_2D,o.TEXTURE_2D,1),J[o.TEXTURE_CUBE_MAP]=ct(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[o.TEXTURE_2D_ARRAY]=ct(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),J[o.TEXTURE_3D]=ct(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),nt(o.DEPTH_TEST),h.setFunc(Ks),Kt(!1),Nt(Gv),nt(o.CULL_FACE),He(nr);function nt(F){v[F]!==!0&&(o.enable(F),v[F]=!0)}function yt(F){v[F]!==!1&&(o.disable(F),v[F]=!1)}function Ut(F,At){return m[F]!==At?(o.bindFramebuffer(F,At),m[F]=At,F===o.DRAW_FRAMEBUFFER&&(m[o.FRAMEBUFFER]=At),F===o.FRAMEBUFFER&&(m[o.DRAW_FRAMEBUFFER]=At),!0):!1}function bt(F,At){let wt=M,Gt=!1;if(F){wt=x.get(At),wt===void 0&&(wt=[],x.set(At,wt));const xt=F.textures;if(wt.length!==xt.length||wt[0]!==o.COLOR_ATTACHMENT0){for(let mt=0,kt=xt.length;mt<kt;mt++)wt[mt]=o.COLOR_ATTACHMENT0+mt;wt.length=xt.length,Gt=!0}}else wt[0]!==o.BACK&&(wt[0]=o.BACK,Gt=!0);Gt&&o.drawBuffers(wt)}function Mt(F){return b!==F?(o.useProgram(F),b=F,!0):!1}const Yt={[Br]:o.FUNC_ADD,[dM]:o.FUNC_SUBTRACT,[pM]:o.FUNC_REVERSE_SUBTRACT};Yt[mM]=o.MIN,Yt[gM]=o.MAX;const L={[_M]:o.ZERO,[vM]:o.ONE,[SM]:o.SRC_COLOR,[Ad]:o.SRC_ALPHA,[AM]:o.SRC_ALPHA_SATURATE,[EM]:o.DST_COLOR,[yM]:o.DST_ALPHA,[xM]:o.ONE_MINUS_SRC_COLOR,[bd]:o.ONE_MINUS_SRC_ALPHA,[TM]:o.ONE_MINUS_DST_COLOR,[MM]:o.ONE_MINUS_DST_ALPHA,[bM]:o.CONSTANT_COLOR,[RM]:o.ONE_MINUS_CONSTANT_COLOR,[CM]:o.CONSTANT_ALPHA,[wM]:o.ONE_MINUS_CONSTANT_ALPHA};function He(F,At,wt,Gt,xt,mt,kt,le,Ge,Se){if(F===nr){R===!0&&(yt(o.BLEND),R=!1);return}if(R===!1&&(nt(o.BLEND),R=!0),F!==hM){if(F!==y||Se!==w){if((S!==Br||U!==Br)&&(o.blendEquation(o.FUNC_ADD),S=Br,U=Br),Se)switch(F){case Zs:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Vv:o.blendFunc(o.ONE,o.ONE);break;case Xv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case qv:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Zs:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Vv:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case Xv:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qv:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}I=null,P=null,V=null,H=null,O.set(0,0,0),Y=0,y=F,w=Se}return}xt=xt||At,mt=mt||wt,kt=kt||Gt,(At!==S||xt!==U)&&(o.blendEquationSeparate(Yt[At],Yt[xt]),S=At,U=xt),(wt!==I||Gt!==P||mt!==V||kt!==H)&&(o.blendFuncSeparate(L[wt],L[Gt],L[mt],L[kt]),I=wt,P=Gt,V=mt,H=kt),(le.equals(O)===!1||Ge!==Y)&&(o.blendColor(le.r,le.g,le.b,Ge),O.copy(le),Y=Ge),y=F,w=!1}function ae(F,At){F.side===_a?yt(o.CULL_FACE):nt(o.CULL_FACE);let wt=F.side===kn;At&&(wt=!wt),Kt(wt),F.blending===Zs&&F.transparent===!1?He(nr):He(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),h.setFunc(F.depthFunc),h.setTest(F.depthTest),h.setMask(F.depthWrite),f.setMask(F.colorWrite);const Gt=F.stencilWrite;d.setTest(Gt),Gt&&(d.setMask(F.stencilWriteMask),d.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),d.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Bt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?nt(o.SAMPLE_ALPHA_TO_COVERAGE):yt(o.SAMPLE_ALPHA_TO_COVERAGE)}function Kt(F){C!==F&&(F?o.frontFace(o.CW):o.frontFace(o.CCW),C=F)}function Nt(F){F!==uM?(nt(o.CULL_FACE),F!==G&&(F===Gv?o.cullFace(o.BACK):F===cM?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):yt(o.CULL_FACE),G=F}function ne(F){F!==it&&(W&&o.lineWidth(F),it=F)}function Bt(F,At,wt){F?(nt(o.POLYGON_OFFSET_FILL),(ut!==At||gt!==wt)&&(o.polygonOffset(At,wt),ut=At,gt=wt)):yt(o.POLYGON_OFFSET_FILL)}function se(F){F?nt(o.SCISSOR_TEST):yt(o.SCISSOR_TEST)}function qe(F){F===void 0&&(F=o.TEXTURE0+lt-1),_t!==F&&(o.activeTexture(F),_t=F)}function ke(F,At,wt){wt===void 0&&(_t===null?wt=o.TEXTURE0+lt-1:wt=_t);let Gt=St[wt];Gt===void 0&&(Gt={type:void 0,texture:void 0},St[wt]=Gt),(Gt.type!==F||Gt.texture!==At)&&(_t!==wt&&(o.activeTexture(wt),_t=wt),o.bindTexture(F,At||J[F]),Gt.type=F,Gt.texture=At)}function D(){const F=St[_t];F!==void 0&&F.type!==void 0&&(o.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function T(){try{o.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{o.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function dt(){try{o.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function vt(){try{o.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ft(){try{o.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Vt(){try{o.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Rt(){try{o.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Wt(){try{o.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function jt(){try{o.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Tt(){try{o.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Lt(F){Ee.equals(F)===!1&&(o.scissor(F.x,F.y,F.z,F.w),Ee.copy(F))}function ee(F){z.equals(F)===!1&&(o.viewport(F.x,F.y,F.z,F.w),z.copy(F))}function Zt(F,At){let wt=g.get(At);wt===void 0&&(wt=new WeakMap,g.set(At,wt));let Gt=wt.get(F);Gt===void 0&&(Gt=o.getUniformBlockIndex(At,F.name),wt.set(F,Gt))}function Ot(F,At){const Gt=g.get(At).get(F);_.get(At)!==Gt&&(o.uniformBlockBinding(At,Gt,F.__bindingPointIndex),_.set(At,Gt))}function ue(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},_t=null,St={},m={},x=new WeakMap,M=[],b=null,R=!1,y=null,S=null,I=null,P=null,U=null,V=null,H=null,O=new we(0,0,0),Y=0,w=!1,C=null,G=null,it=null,ut=null,gt=null,Ee.set(0,0,o.canvas.width,o.canvas.height),z.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:nt,disable:yt,bindFramebuffer:Ut,drawBuffers:bt,useProgram:Mt,setBlending:He,setMaterial:ae,setFlipSided:Kt,setCullFace:Nt,setLineWidth:ne,setPolygonOffset:Bt,setScissorTest:se,activeTexture:qe,bindTexture:ke,unbindTexture:D,compressedTexImage2D:T,compressedTexImage3D:tt,texImage2D:jt,texImage3D:Tt,updateUBOMapping:Zt,uniformBlockBinding:Ot,texStorage2D:Rt,texStorage3D:Wt,texSubImage2D:dt,texSubImage3D:vt,compressedTexSubImage2D:ft,compressedTexSubImage3D:Vt,scissor:Lt,viewport:ee,reset:ue}}function lR(o,n,a,s,u,f,h){const d=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,_=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new Le,v=new WeakMap;let m;const x=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(D,T){return M?new OffscreenCanvas(D,T):fc("canvas")}function R(D,T,tt){let dt=1;const vt=ke(D);if((vt.width>tt||vt.height>tt)&&(dt=tt/Math.max(vt.width,vt.height)),dt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const ft=Math.floor(dt*vt.width),Vt=Math.floor(dt*vt.height);m===void 0&&(m=b(ft,Vt));const Rt=T?b(ft,Vt):m;return Rt.width=ft,Rt.height=Vt,Rt.getContext("2d").drawImage(D,0,0,ft,Vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+vt.width+"x"+vt.height+") to ("+ft+"x"+Vt+")."),Rt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+vt.width+"x"+vt.height+")."),D;return D}function y(D){return D.generateMipmaps}function S(D){o.generateMipmap(D)}function I(D){return D.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?o.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function P(D,T,tt,dt,vt=!1){if(D!==null){if(o[D]!==void 0)return o[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ft=T;if(T===o.RED&&(tt===o.FLOAT&&(ft=o.R32F),tt===o.HALF_FLOAT&&(ft=o.R16F),tt===o.UNSIGNED_BYTE&&(ft=o.R8)),T===o.RED_INTEGER&&(tt===o.UNSIGNED_BYTE&&(ft=o.R8UI),tt===o.UNSIGNED_SHORT&&(ft=o.R16UI),tt===o.UNSIGNED_INT&&(ft=o.R32UI),tt===o.BYTE&&(ft=o.R8I),tt===o.SHORT&&(ft=o.R16I),tt===o.INT&&(ft=o.R32I)),T===o.RG&&(tt===o.FLOAT&&(ft=o.RG32F),tt===o.HALF_FLOAT&&(ft=o.RG16F),tt===o.UNSIGNED_BYTE&&(ft=o.RG8)),T===o.RG_INTEGER&&(tt===o.UNSIGNED_BYTE&&(ft=o.RG8UI),tt===o.UNSIGNED_SHORT&&(ft=o.RG16UI),tt===o.UNSIGNED_INT&&(ft=o.RG32UI),tt===o.BYTE&&(ft=o.RG8I),tt===o.SHORT&&(ft=o.RG16I),tt===o.INT&&(ft=o.RG32I)),T===o.RGB_INTEGER&&(tt===o.UNSIGNED_BYTE&&(ft=o.RGB8UI),tt===o.UNSIGNED_SHORT&&(ft=o.RGB16UI),tt===o.UNSIGNED_INT&&(ft=o.RGB32UI),tt===o.BYTE&&(ft=o.RGB8I),tt===o.SHORT&&(ft=o.RGB16I),tt===o.INT&&(ft=o.RGB32I)),T===o.RGBA_INTEGER&&(tt===o.UNSIGNED_BYTE&&(ft=o.RGBA8UI),tt===o.UNSIGNED_SHORT&&(ft=o.RGBA16UI),tt===o.UNSIGNED_INT&&(ft=o.RGBA32UI),tt===o.BYTE&&(ft=o.RGBA8I),tt===o.SHORT&&(ft=o.RGBA16I),tt===o.INT&&(ft=o.RGBA32I)),T===o.RGB&&(tt===o.UNSIGNED_INT_5_9_9_9_REV&&(ft=o.RGB9_E5),tt===o.UNSIGNED_INT_10F_11F_11F_REV&&(ft=o.R11F_G11F_B10F)),T===o.RGBA){const Vt=vt?uc:Ce.getTransfer(dt);tt===o.FLOAT&&(ft=o.RGBA32F),tt===o.HALF_FLOAT&&(ft=o.RGBA16F),tt===o.UNSIGNED_BYTE&&(ft=Vt===Xe?o.SRGB8_ALPHA8:o.RGBA8),tt===o.UNSIGNED_SHORT_4_4_4_4&&(ft=o.RGBA4),tt===o.UNSIGNED_SHORT_5_5_5_1&&(ft=o.RGB5_A1)}return(ft===o.R16F||ft===o.R32F||ft===o.RG16F||ft===o.RG32F||ft===o.RGBA16F||ft===o.RGBA32F)&&n.get("EXT_color_buffer_float"),ft}function U(D,T){let tt;return D?T===null||T===Xr||T===rl?tt=o.DEPTH24_STENCIL8:T===va?tt=o.DEPTH32F_STENCIL8:T===al&&(tt=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Xr||T===rl?tt=o.DEPTH_COMPONENT24:T===va?tt=o.DEPTH_COMPONENT32F:T===al&&(tt=o.DEPTH_COMPONENT16),tt}function V(D,T){return y(D)===!0||D.isFramebufferTexture&&D.minFilter!==Di&&D.minFilter!==qi?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function H(D){const T=D.target;T.removeEventListener("dispose",H),Y(T),T.isVideoTexture&&v.delete(T)}function O(D){const T=D.target;T.removeEventListener("dispose",O),C(T)}function Y(D){const T=s.get(D);if(T.__webglInit===void 0)return;const tt=D.source,dt=x.get(tt);if(dt){const vt=dt[T.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&w(D),Object.keys(dt).length===0&&x.delete(tt)}s.remove(D)}function w(D){const T=s.get(D);o.deleteTexture(T.__webglTexture);const tt=D.source,dt=x.get(tt);delete dt[T.__cacheKey],h.memory.textures--}function C(D){const T=s.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),s.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(T.__webglFramebuffer[dt]))for(let vt=0;vt<T.__webglFramebuffer[dt].length;vt++)o.deleteFramebuffer(T.__webglFramebuffer[dt][vt]);else o.deleteFramebuffer(T.__webglFramebuffer[dt]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[dt])}else{if(Array.isArray(T.__webglFramebuffer))for(let dt=0;dt<T.__webglFramebuffer.length;dt++)o.deleteFramebuffer(T.__webglFramebuffer[dt]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let dt=0;dt<T.__webglColorRenderbuffer.length;dt++)T.__webglColorRenderbuffer[dt]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[dt]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const tt=D.textures;for(let dt=0,vt=tt.length;dt<vt;dt++){const ft=s.get(tt[dt]);ft.__webglTexture&&(o.deleteTexture(ft.__webglTexture),h.memory.textures--),s.remove(tt[dt])}s.remove(D)}let G=0;function it(){G=0}function ut(){const D=G;return D>=u.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+u.maxTextures),G+=1,D}function gt(D){const T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function lt(D,T){const tt=s.get(D);if(D.isVideoTexture&&se(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&tt.__version!==D.version){const dt=D.image;if(dt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(tt,D,T);return}}else D.isExternalTexture&&(tt.__webglTexture=D.sourceTexture?D.sourceTexture:null);a.bindTexture(o.TEXTURE_2D,tt.__webglTexture,o.TEXTURE0+T)}function W(D,T){const tt=s.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&tt.__version!==D.version){J(tt,D,T);return}a.bindTexture(o.TEXTURE_2D_ARRAY,tt.__webglTexture,o.TEXTURE0+T)}function at(D,T){const tt=s.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&tt.__version!==D.version){J(tt,D,T);return}a.bindTexture(o.TEXTURE_3D,tt.__webglTexture,o.TEXTURE0+T)}function j(D,T){const tt=s.get(D);if(D.version>0&&tt.__version!==D.version){nt(tt,D,T);return}a.bindTexture(o.TEXTURE_CUBE_MAP,tt.__webglTexture,o.TEXTURE0+T)}const _t={[Pd]:o.REPEAT,[Hr]:o.CLAMP_TO_EDGE,[Id]:o.MIRRORED_REPEAT},St={[Di]:o.NEAREST,[FM]:o.NEAREST_MIPMAP_NEAREST,[Iu]:o.NEAREST_MIPMAP_LINEAR,[qi]:o.LINEAR,[Wh]:o.LINEAR_MIPMAP_NEAREST,[Gr]:o.LINEAR_MIPMAP_LINEAR},Ht={[XM]:o.NEVER,[jM]:o.ALWAYS,[qM]:o.LESS,[Q0]:o.LEQUAL,[YM]:o.EQUAL,[ZM]:o.GEQUAL,[kM]:o.GREATER,[WM]:o.NOTEQUAL};function re(D,T){if(T.type===va&&n.has("OES_texture_float_linear")===!1&&(T.magFilter===qi||T.magFilter===Wh||T.magFilter===Iu||T.magFilter===Gr||T.minFilter===qi||T.minFilter===Wh||T.minFilter===Iu||T.minFilter===Gr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(D,o.TEXTURE_WRAP_S,_t[T.wrapS]),o.texParameteri(D,o.TEXTURE_WRAP_T,_t[T.wrapT]),(D===o.TEXTURE_3D||D===o.TEXTURE_2D_ARRAY)&&o.texParameteri(D,o.TEXTURE_WRAP_R,_t[T.wrapR]),o.texParameteri(D,o.TEXTURE_MAG_FILTER,St[T.magFilter]),o.texParameteri(D,o.TEXTURE_MIN_FILTER,St[T.minFilter]),T.compareFunction&&(o.texParameteri(D,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(D,o.TEXTURE_COMPARE_FUNC,Ht[T.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Di||T.minFilter!==Iu&&T.minFilter!==Gr||T.type===va&&n.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||s.get(T).__currentAnisotropy){const tt=n.get("EXT_texture_filter_anisotropic");o.texParameterf(D,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,u.getMaxAnisotropy())),s.get(T).__currentAnisotropy=T.anisotropy}}}function Ee(D,T){let tt=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",H));const dt=T.source;let vt=x.get(dt);vt===void 0&&(vt={},x.set(dt,vt));const ft=gt(T);if(ft!==D.__cacheKey){vt[ft]===void 0&&(vt[ft]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,tt=!0),vt[ft].usedTimes++;const Vt=vt[D.__cacheKey];Vt!==void 0&&(vt[D.__cacheKey].usedTimes--,Vt.usedTimes===0&&w(T)),D.__cacheKey=ft,D.__webglTexture=vt[ft].texture}return tt}function z(D,T,tt){return Math.floor(Math.floor(D/tt)/T)}function ct(D,T,tt,dt){const ft=D.updateRanges;if(ft.length===0)a.texSubImage2D(o.TEXTURE_2D,0,0,0,T.width,T.height,tt,dt,T.data);else{ft.sort((Tt,Lt)=>Tt.start-Lt.start);let Vt=0;for(let Tt=1;Tt<ft.length;Tt++){const Lt=ft[Vt],ee=ft[Tt],Zt=Lt.start+Lt.count,Ot=z(ee.start,T.width,4),ue=z(Lt.start,T.width,4);ee.start<=Zt+1&&Ot===ue&&z(ee.start+ee.count-1,T.width,4)===Ot?Lt.count=Math.max(Lt.count,ee.start+ee.count-Lt.start):(++Vt,ft[Vt]=ee)}ft.length=Vt+1;const Rt=o.getParameter(o.UNPACK_ROW_LENGTH),Wt=o.getParameter(o.UNPACK_SKIP_PIXELS),jt=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,T.width);for(let Tt=0,Lt=ft.length;Tt<Lt;Tt++){const ee=ft[Tt],Zt=Math.floor(ee.start/4),Ot=Math.ceil(ee.count/4),ue=Zt%T.width,F=Math.floor(Zt/T.width),At=Ot,wt=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,ue),o.pixelStorei(o.UNPACK_SKIP_ROWS,F),a.texSubImage2D(o.TEXTURE_2D,0,ue,F,At,wt,tt,dt,T.data)}D.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,Rt),o.pixelStorei(o.UNPACK_SKIP_PIXELS,Wt),o.pixelStorei(o.UNPACK_SKIP_ROWS,jt)}}function J(D,T,tt){let dt=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(dt=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(dt=o.TEXTURE_3D);const vt=Ee(D,T),ft=T.source;a.bindTexture(dt,D.__webglTexture,o.TEXTURE0+tt);const Vt=s.get(ft);if(ft.version!==Vt.__version||vt===!0){a.activeTexture(o.TEXTURE0+tt);const Rt=Ce.getPrimaries(Ce.workingColorSpace),Wt=T.colorSpace===tr?null:Ce.getPrimaries(T.colorSpace),jt=T.colorSpace===tr||Rt===Wt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let Tt=R(T.image,!1,u.maxTextureSize);Tt=qe(T,Tt);const Lt=f.convert(T.format,T.colorSpace),ee=f.convert(T.type);let Zt=P(T.internalFormat,Lt,ee,T.colorSpace,T.isVideoTexture);re(dt,T);let Ot;const ue=T.mipmaps,F=T.isVideoTexture!==!0,At=Vt.__version===void 0||vt===!0,wt=ft.dataReady,Gt=V(T,Tt);if(T.isDepthTexture)Zt=U(T.format===ol,T.type),At&&(F?a.texStorage2D(o.TEXTURE_2D,1,Zt,Tt.width,Tt.height):a.texImage2D(o.TEXTURE_2D,0,Zt,Tt.width,Tt.height,0,Lt,ee,null));else if(T.isDataTexture)if(ue.length>0){F&&At&&a.texStorage2D(o.TEXTURE_2D,Gt,Zt,ue[0].width,ue[0].height);for(let xt=0,mt=ue.length;xt<mt;xt++)Ot=ue[xt],F?wt&&a.texSubImage2D(o.TEXTURE_2D,xt,0,0,Ot.width,Ot.height,Lt,ee,Ot.data):a.texImage2D(o.TEXTURE_2D,xt,Zt,Ot.width,Ot.height,0,Lt,ee,Ot.data);T.generateMipmaps=!1}else F?(At&&a.texStorage2D(o.TEXTURE_2D,Gt,Zt,Tt.width,Tt.height),wt&&ct(T,Tt,Lt,ee)):a.texImage2D(o.TEXTURE_2D,0,Zt,Tt.width,Tt.height,0,Lt,ee,Tt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){F&&At&&a.texStorage3D(o.TEXTURE_2D_ARRAY,Gt,Zt,ue[0].width,ue[0].height,Tt.depth);for(let xt=0,mt=ue.length;xt<mt;xt++)if(Ot=ue[xt],T.format!==Ci)if(Lt!==null)if(F){if(wt)if(T.layerUpdates.size>0){const kt=p0(Ot.width,Ot.height,T.format,T.type);for(const le of T.layerUpdates){const Ge=Ot.data.subarray(le*kt/Ot.data.BYTES_PER_ELEMENT,(le+1)*kt/Ot.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,xt,0,0,le,Ot.width,Ot.height,1,Lt,Ge)}T.clearLayerUpdates()}else a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,xt,0,0,0,Ot.width,Ot.height,Tt.depth,Lt,Ot.data)}else a.compressedTexImage3D(o.TEXTURE_2D_ARRAY,xt,Zt,Ot.width,Ot.height,Tt.depth,0,Ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?wt&&a.texSubImage3D(o.TEXTURE_2D_ARRAY,xt,0,0,0,Ot.width,Ot.height,Tt.depth,Lt,ee,Ot.data):a.texImage3D(o.TEXTURE_2D_ARRAY,xt,Zt,Ot.width,Ot.height,Tt.depth,0,Lt,ee,Ot.data)}else{F&&At&&a.texStorage2D(o.TEXTURE_2D,Gt,Zt,ue[0].width,ue[0].height);for(let xt=0,mt=ue.length;xt<mt;xt++)Ot=ue[xt],T.format!==Ci?Lt!==null?F?wt&&a.compressedTexSubImage2D(o.TEXTURE_2D,xt,0,0,Ot.width,Ot.height,Lt,Ot.data):a.compressedTexImage2D(o.TEXTURE_2D,xt,Zt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?wt&&a.texSubImage2D(o.TEXTURE_2D,xt,0,0,Ot.width,Ot.height,Lt,ee,Ot.data):a.texImage2D(o.TEXTURE_2D,xt,Zt,Ot.width,Ot.height,0,Lt,ee,Ot.data)}else if(T.isDataArrayTexture)if(F){if(At&&a.texStorage3D(o.TEXTURE_2D_ARRAY,Gt,Zt,Tt.width,Tt.height,Tt.depth),wt)if(T.layerUpdates.size>0){const xt=p0(Tt.width,Tt.height,T.format,T.type);for(const mt of T.layerUpdates){const kt=Tt.data.subarray(mt*xt/Tt.data.BYTES_PER_ELEMENT,(mt+1)*xt/Tt.data.BYTES_PER_ELEMENT);a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,mt,Tt.width,Tt.height,1,Lt,ee,kt)}T.clearLayerUpdates()}else a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Tt.width,Tt.height,Tt.depth,Lt,ee,Tt.data)}else a.texImage3D(o.TEXTURE_2D_ARRAY,0,Zt,Tt.width,Tt.height,Tt.depth,0,Lt,ee,Tt.data);else if(T.isData3DTexture)F?(At&&a.texStorage3D(o.TEXTURE_3D,Gt,Zt,Tt.width,Tt.height,Tt.depth),wt&&a.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Tt.width,Tt.height,Tt.depth,Lt,ee,Tt.data)):a.texImage3D(o.TEXTURE_3D,0,Zt,Tt.width,Tt.height,Tt.depth,0,Lt,ee,Tt.data);else if(T.isFramebufferTexture){if(At)if(F)a.texStorage2D(o.TEXTURE_2D,Gt,Zt,Tt.width,Tt.height);else{let xt=Tt.width,mt=Tt.height;for(let kt=0;kt<Gt;kt++)a.texImage2D(o.TEXTURE_2D,kt,Zt,xt,mt,0,Lt,ee,null),xt>>=1,mt>>=1}}else if(ue.length>0){if(F&&At){const xt=ke(ue[0]);a.texStorage2D(o.TEXTURE_2D,Gt,Zt,xt.width,xt.height)}for(let xt=0,mt=ue.length;xt<mt;xt++)Ot=ue[xt],F?wt&&a.texSubImage2D(o.TEXTURE_2D,xt,0,0,Lt,ee,Ot):a.texImage2D(o.TEXTURE_2D,xt,Zt,Lt,ee,Ot);T.generateMipmaps=!1}else if(F){if(At){const xt=ke(Tt);a.texStorage2D(o.TEXTURE_2D,Gt,Zt,xt.width,xt.height)}wt&&a.texSubImage2D(o.TEXTURE_2D,0,0,0,Lt,ee,Tt)}else a.texImage2D(o.TEXTURE_2D,0,Zt,Lt,ee,Tt);y(T)&&S(dt),Vt.__version=ft.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function nt(D,T,tt){if(T.image.length!==6)return;const dt=Ee(D,T),vt=T.source;a.bindTexture(o.TEXTURE_CUBE_MAP,D.__webglTexture,o.TEXTURE0+tt);const ft=s.get(vt);if(vt.version!==ft.__version||dt===!0){a.activeTexture(o.TEXTURE0+tt);const Vt=Ce.getPrimaries(Ce.workingColorSpace),Rt=T.colorSpace===tr?null:Ce.getPrimaries(T.colorSpace),Wt=T.colorSpace===tr||Vt===Rt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);const jt=T.isCompressedTexture||T.image[0].isCompressedTexture,Tt=T.image[0]&&T.image[0].isDataTexture,Lt=[];for(let mt=0;mt<6;mt++)!jt&&!Tt?Lt[mt]=R(T.image[mt],!0,u.maxCubemapSize):Lt[mt]=Tt?T.image[mt].image:T.image[mt],Lt[mt]=qe(T,Lt[mt]);const ee=Lt[0],Zt=f.convert(T.format,T.colorSpace),Ot=f.convert(T.type),ue=P(T.internalFormat,Zt,Ot,T.colorSpace),F=T.isVideoTexture!==!0,At=ft.__version===void 0||dt===!0,wt=vt.dataReady;let Gt=V(T,ee);re(o.TEXTURE_CUBE_MAP,T);let xt;if(jt){F&&At&&a.texStorage2D(o.TEXTURE_CUBE_MAP,Gt,ue,ee.width,ee.height);for(let mt=0;mt<6;mt++){xt=Lt[mt].mipmaps;for(let kt=0;kt<xt.length;kt++){const le=xt[kt];T.format!==Ci?Zt!==null?F?wt&&a.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+mt,kt,0,0,le.width,le.height,Zt,le.data):a.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+mt,kt,ue,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?wt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+mt,kt,0,0,le.width,le.height,Zt,Ot,le.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+mt,kt,ue,le.width,le.height,0,Zt,Ot,le.data)}}}else{if(xt=T.mipmaps,F&&At){xt.length>0&&Gt++;const mt=ke(Lt[0]);a.texStorage2D(o.TEXTURE_CUBE_MAP,Gt,ue,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(Tt){F?wt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,Lt[mt].width,Lt[mt].height,Zt,Ot,Lt[mt].data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ue,Lt[mt].width,Lt[mt].height,0,Zt,Ot,Lt[mt].data);for(let kt=0;kt<xt.length;kt++){const Ge=xt[kt].image[mt].image;F?wt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+mt,kt+1,0,0,Ge.width,Ge.height,Zt,Ot,Ge.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+mt,kt+1,ue,Ge.width,Ge.height,0,Zt,Ot,Ge.data)}}else{F?wt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,Zt,Ot,Lt[mt]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ue,Zt,Ot,Lt[mt]);for(let kt=0;kt<xt.length;kt++){const le=xt[kt];F?wt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+mt,kt+1,0,0,Zt,Ot,le.image[mt]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+mt,kt+1,ue,Zt,Ot,le.image[mt])}}}y(T)&&S(o.TEXTURE_CUBE_MAP),ft.__version=vt.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function yt(D,T,tt,dt,vt,ft){const Vt=f.convert(tt.format,tt.colorSpace),Rt=f.convert(tt.type),Wt=P(tt.internalFormat,Vt,Rt,tt.colorSpace),jt=s.get(T),Tt=s.get(tt);if(Tt.__renderTarget=T,!jt.__hasExternalTextures){const Lt=Math.max(1,T.width>>ft),ee=Math.max(1,T.height>>ft);vt===o.TEXTURE_3D||vt===o.TEXTURE_2D_ARRAY?a.texImage3D(vt,ft,Wt,Lt,ee,T.depth,0,Vt,Rt,null):a.texImage2D(vt,ft,Wt,Lt,ee,0,Vt,Rt,null)}a.bindFramebuffer(o.FRAMEBUFFER,D),Bt(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,dt,vt,Tt.__webglTexture,0,ne(T)):(vt===o.TEXTURE_2D||vt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,dt,vt,Tt.__webglTexture,ft),a.bindFramebuffer(o.FRAMEBUFFER,null)}function Ut(D,T,tt){if(o.bindRenderbuffer(o.RENDERBUFFER,D),T.depthBuffer){const dt=T.depthTexture,vt=dt&&dt.isDepthTexture?dt.type:null,ft=U(T.stencilBuffer,vt),Vt=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Rt=ne(T);Bt(T)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Rt,ft,T.width,T.height):tt?o.renderbufferStorageMultisample(o.RENDERBUFFER,Rt,ft,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,ft,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Vt,o.RENDERBUFFER,D)}else{const dt=T.textures;for(let vt=0;vt<dt.length;vt++){const ft=dt[vt],Vt=f.convert(ft.format,ft.colorSpace),Rt=f.convert(ft.type),Wt=P(ft.internalFormat,Vt,Rt,ft.colorSpace),jt=ne(T);tt&&Bt(T)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,jt,Wt,T.width,T.height):Bt(T)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,jt,Wt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,Wt,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function bt(D,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(a.bindFramebuffer(o.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const dt=s.get(T.depthTexture);dt.__renderTarget=T,(!dt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),lt(T.depthTexture,0);const vt=dt.__webglTexture,ft=ne(T);if(T.depthTexture.format===sl)Bt(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,vt,0,ft):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,vt,0);else if(T.depthTexture.format===ol)Bt(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,vt,0,ft):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,vt,0);else throw new Error("Unknown depthTexture format")}function Mt(D){const T=s.get(D),tt=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){const dt=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),dt){const vt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,dt.removeEventListener("dispose",vt)};dt.addEventListener("dispose",vt),T.__depthDisposeCallback=vt}T.__boundDepthTexture=dt}if(D.depthTexture&&!T.__autoAllocateDepthBuffer){if(tt)throw new Error("target.depthTexture not supported in Cube render targets");const dt=D.texture.mipmaps;dt&&dt.length>0?bt(T.__webglFramebuffer[0],D):bt(T.__webglFramebuffer,D)}else if(tt){T.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(a.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[dt]),T.__webglDepthbuffer[dt]===void 0)T.__webglDepthbuffer[dt]=o.createRenderbuffer(),Ut(T.__webglDepthbuffer[dt],D,!1);else{const vt=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ft=T.__webglDepthbuffer[dt];o.bindRenderbuffer(o.RENDERBUFFER,ft),o.framebufferRenderbuffer(o.FRAMEBUFFER,vt,o.RENDERBUFFER,ft)}}else{const dt=D.texture.mipmaps;if(dt&&dt.length>0?a.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[0]):a.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),Ut(T.__webglDepthbuffer,D,!1);else{const vt=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ft=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,ft),o.framebufferRenderbuffer(o.FRAMEBUFFER,vt,o.RENDERBUFFER,ft)}}a.bindFramebuffer(o.FRAMEBUFFER,null)}function Yt(D,T,tt){const dt=s.get(D);T!==void 0&&yt(dt.__webglFramebuffer,D,D.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),tt!==void 0&&Mt(D)}function L(D){const T=D.texture,tt=s.get(D),dt=s.get(T);D.addEventListener("dispose",O);const vt=D.textures,ft=D.isWebGLCubeRenderTarget===!0,Vt=vt.length>1;if(Vt||(dt.__webglTexture===void 0&&(dt.__webglTexture=o.createTexture()),dt.__version=T.version,h.memory.textures++),ft){tt.__webglFramebuffer=[];for(let Rt=0;Rt<6;Rt++)if(T.mipmaps&&T.mipmaps.length>0){tt.__webglFramebuffer[Rt]=[];for(let Wt=0;Wt<T.mipmaps.length;Wt++)tt.__webglFramebuffer[Rt][Wt]=o.createFramebuffer()}else tt.__webglFramebuffer[Rt]=o.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){tt.__webglFramebuffer=[];for(let Rt=0;Rt<T.mipmaps.length;Rt++)tt.__webglFramebuffer[Rt]=o.createFramebuffer()}else tt.__webglFramebuffer=o.createFramebuffer();if(Vt)for(let Rt=0,Wt=vt.length;Rt<Wt;Rt++){const jt=s.get(vt[Rt]);jt.__webglTexture===void 0&&(jt.__webglTexture=o.createTexture(),h.memory.textures++)}if(D.samples>0&&Bt(D)===!1){tt.__webglMultisampledFramebuffer=o.createFramebuffer(),tt.__webglColorRenderbuffer=[],a.bindFramebuffer(o.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let Rt=0;Rt<vt.length;Rt++){const Wt=vt[Rt];tt.__webglColorRenderbuffer[Rt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,tt.__webglColorRenderbuffer[Rt]);const jt=f.convert(Wt.format,Wt.colorSpace),Tt=f.convert(Wt.type),Lt=P(Wt.internalFormat,jt,Tt,Wt.colorSpace,D.isXRRenderTarget===!0),ee=ne(D);o.renderbufferStorageMultisample(o.RENDERBUFFER,ee,Lt,D.width,D.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Rt,o.RENDERBUFFER,tt.__webglColorRenderbuffer[Rt])}o.bindRenderbuffer(o.RENDERBUFFER,null),D.depthBuffer&&(tt.__webglDepthRenderbuffer=o.createRenderbuffer(),Ut(tt.__webglDepthRenderbuffer,D,!0)),a.bindFramebuffer(o.FRAMEBUFFER,null)}}if(ft){a.bindTexture(o.TEXTURE_CUBE_MAP,dt.__webglTexture),re(o.TEXTURE_CUBE_MAP,T);for(let Rt=0;Rt<6;Rt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Wt=0;Wt<T.mipmaps.length;Wt++)yt(tt.__webglFramebuffer[Rt][Wt],D,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Wt);else yt(tt.__webglFramebuffer[Rt],D,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0);y(T)&&S(o.TEXTURE_CUBE_MAP),a.unbindTexture()}else if(Vt){for(let Rt=0,Wt=vt.length;Rt<Wt;Rt++){const jt=vt[Rt],Tt=s.get(jt);let Lt=o.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Lt=D.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(Lt,Tt.__webglTexture),re(Lt,jt),yt(tt.__webglFramebuffer,D,jt,o.COLOR_ATTACHMENT0+Rt,Lt,0),y(jt)&&S(Lt)}a.unbindTexture()}else{let Rt=o.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Rt=D.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(Rt,dt.__webglTexture),re(Rt,T),T.mipmaps&&T.mipmaps.length>0)for(let Wt=0;Wt<T.mipmaps.length;Wt++)yt(tt.__webglFramebuffer[Wt],D,T,o.COLOR_ATTACHMENT0,Rt,Wt);else yt(tt.__webglFramebuffer,D,T,o.COLOR_ATTACHMENT0,Rt,0);y(T)&&S(Rt),a.unbindTexture()}D.depthBuffer&&Mt(D)}function He(D){const T=D.textures;for(let tt=0,dt=T.length;tt<dt;tt++){const vt=T[tt];if(y(vt)){const ft=I(D),Vt=s.get(vt).__webglTexture;a.bindTexture(ft,Vt),S(ft),a.unbindTexture()}}}const ae=[],Kt=[];function Nt(D){if(D.samples>0){if(Bt(D)===!1){const T=D.textures,tt=D.width,dt=D.height;let vt=o.COLOR_BUFFER_BIT;const ft=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Vt=s.get(D),Rt=T.length>1;if(Rt)for(let jt=0;jt<T.length;jt++)a.bindFramebuffer(o.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+jt,o.RENDERBUFFER,null),a.bindFramebuffer(o.FRAMEBUFFER,Vt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+jt,o.TEXTURE_2D,null,0);a.bindFramebuffer(o.READ_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer);const Wt=D.texture.mipmaps;Wt&&Wt.length>0?a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer[0]):a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let jt=0;jt<T.length;jt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(vt|=o.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(vt|=o.STENCIL_BUFFER_BIT)),Rt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Vt.__webglColorRenderbuffer[jt]);const Tt=s.get(T[jt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Tt,0)}o.blitFramebuffer(0,0,tt,dt,0,0,tt,dt,vt,o.NEAREST),_===!0&&(ae.length=0,Kt.length=0,ae.push(o.COLOR_ATTACHMENT0+jt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(ae.push(ft),Kt.push(ft),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,Kt)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,ae))}if(a.bindFramebuffer(o.READ_FRAMEBUFFER,null),a.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Rt)for(let jt=0;jt<T.length;jt++){a.bindFramebuffer(o.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+jt,o.RENDERBUFFER,Vt.__webglColorRenderbuffer[jt]);const Tt=s.get(T[jt]).__webglTexture;a.bindFramebuffer(o.FRAMEBUFFER,Vt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+jt,o.TEXTURE_2D,Tt,0)}a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&_){const T=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function ne(D){return Math.min(u.maxSamples,D.samples)}function Bt(D){const T=s.get(D);return D.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function se(D){const T=h.render.frame;v.get(D)!==T&&(v.set(D,T),D.update())}function qe(D,T){const tt=D.colorSpace,dt=D.format,vt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||tt!==$s&&tt!==tr&&(Ce.getTransfer(tt)===Xe?(dt!==Ci||vt!==Wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",tt)),T}function ke(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(g.width=D.naturalWidth||D.width,g.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(g.width=D.displayWidth,g.height=D.displayHeight):(g.width=D.width,g.height=D.height),g}this.allocateTextureUnit=ut,this.resetTextureUnits=it,this.setTexture2D=lt,this.setTexture2DArray=W,this.setTexture3D=at,this.setTextureCube=j,this.rebindTextures=Yt,this.setupRenderTarget=L,this.updateRenderTargetMipmap=He,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Bt}function uR(o,n){function a(s,u=tr){let f;const h=Ce.getTransfer(u);if(s===Wi)return o.UNSIGNED_BYTE;if(s===Sp)return o.UNSIGNED_SHORT_4_4_4_4;if(s===xp)return o.UNSIGNED_SHORT_5_5_5_1;if(s===q0)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===Y0)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===V0)return o.BYTE;if(s===X0)return o.SHORT;if(s===al)return o.UNSIGNED_SHORT;if(s===vp)return o.INT;if(s===Xr)return o.UNSIGNED_INT;if(s===va)return o.FLOAT;if(s===ul)return o.HALF_FLOAT;if(s===k0)return o.ALPHA;if(s===W0)return o.RGB;if(s===Ci)return o.RGBA;if(s===sl)return o.DEPTH_COMPONENT;if(s===ol)return o.DEPTH_STENCIL;if(s===Z0)return o.RED;if(s===yp)return o.RED_INTEGER;if(s===j0)return o.RG;if(s===Mp)return o.RG_INTEGER;if(s===Ep)return o.RGBA_INTEGER;if(s===ac||s===rc||s===sc||s===oc)if(h===Xe)if(f=n.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===ac)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===rc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===sc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===oc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=n.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===ac)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===rc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===sc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===oc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Bd||s===Fd||s===Hd||s===Gd)if(f=n.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===Bd)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Fd)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Hd)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Gd)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Vd||s===Xd||s===qd)if(f=n.get("WEBGL_compressed_texture_etc"),f!==null){if(s===Vd||s===Xd)return h===Xe?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===qd)return h===Xe?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Yd||s===kd||s===Wd||s===Zd||s===jd||s===Kd||s===Qd||s===Jd||s===$d||s===tp||s===ep||s===np||s===ip||s===ap)if(f=n.get("WEBGL_compressed_texture_astc"),f!==null){if(s===Yd)return h===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===kd)return h===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Wd)return h===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Zd)return h===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===jd)return h===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Kd)return h===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Qd)return h===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Jd)return h===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===$d)return h===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===tp)return h===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===ep)return h===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===np)return h===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===ip)return h===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===ap)return h===Xe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===rp||s===sp||s===op)if(f=n.get("EXT_texture_compression_bptc"),f!==null){if(s===rp)return h===Xe?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===sp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===op)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===lp||s===up||s===cp||s===fp)if(f=n.get("EXT_texture_compression_rgtc"),f!==null){if(s===lp)return f.COMPRESSED_RED_RGTC1_EXT;if(s===up)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===cp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===fp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===rl?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:a}}const cR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fR=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class hR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,a){if(this.texture===null){const s=new uS(n.texture);(n.depthNear!==a.depthNear||n.depthFar!==a.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=s}}getMesh(n){if(this.texture!==null&&this.mesh===null){const a=n.cameras[0].viewport,s=new rr({vertexShader:cR,fragmentShader:fR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:a.z},depthHeight:{value:a.w}}});this.mesh=new wi(new dc(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class dR extends eo{constructor(n,a){super();const s=this;let u=null,f=1,h=null,d="local-floor",_=1,g=null,v=null,m=null,x=null,M=null,b=null;const R=typeof XRWebGLBinding<"u",y=new hR,S={},I=a.getContextAttributes();let P=null,U=null;const V=[],H=[],O=new Le;let Y=null;const w=new _i;w.viewport=new an;const C=new _i;C.viewport=new an;const G=[w,C],it=new OE;let ut=null,gt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let nt=V[J];return nt===void 0&&(nt=new gd,V[J]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(J){let nt=V[J];return nt===void 0&&(nt=new gd,V[J]=nt),nt.getGripSpace()},this.getHand=function(J){let nt=V[J];return nt===void 0&&(nt=new gd,V[J]=nt),nt.getHandSpace()};function lt(J){const nt=H.indexOf(J.inputSource);if(nt===-1)return;const yt=V[nt];yt!==void 0&&(yt.update(J.inputSource,J.frame,g||h),yt.dispatchEvent({type:J.type,data:J.inputSource}))}function W(){u.removeEventListener("select",lt),u.removeEventListener("selectstart",lt),u.removeEventListener("selectend",lt),u.removeEventListener("squeeze",lt),u.removeEventListener("squeezestart",lt),u.removeEventListener("squeezeend",lt),u.removeEventListener("end",W),u.removeEventListener("inputsourceschange",at);for(let J=0;J<V.length;J++){const nt=H[J];nt!==null&&(H[J]=null,V[J].disconnect(nt))}ut=null,gt=null,y.reset();for(const J in S)delete S[J];n.setRenderTarget(P),M=null,x=null,m=null,u=null,U=null,ct.stop(),s.isPresenting=!1,n.setPixelRatio(Y),n.setSize(O.width,O.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){f=J,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){d=J,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||h},this.setReferenceSpace=function(J){g=J},this.getBaseLayer=function(){return x!==null?x:M},this.getBinding=function(){return m===null&&R&&(m=new XRWebGLBinding(u,a)),m},this.getFrame=function(){return b},this.getSession=function(){return u},this.setSession=async function(J){if(u=J,u!==null){if(P=n.getRenderTarget(),u.addEventListener("select",lt),u.addEventListener("selectstart",lt),u.addEventListener("selectend",lt),u.addEventListener("squeeze",lt),u.addEventListener("squeezestart",lt),u.addEventListener("squeezeend",lt),u.addEventListener("end",W),u.addEventListener("inputsourceschange",at),I.xrCompatible!==!0&&await a.makeXRCompatible(),Y=n.getPixelRatio(),n.getSize(O),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Ut=null,bt=null;I.depth&&(bt=I.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,yt=I.stencil?ol:sl,Ut=I.stencil?rl:Xr);const Mt={colorFormat:a.RGBA8,depthFormat:bt,scaleFactor:f};m=this.getBinding(),x=m.createProjectionLayer(Mt),u.updateRenderState({layers:[x]}),n.setPixelRatio(1),n.setSize(x.textureWidth,x.textureHeight,!1),U=new qr(x.textureWidth,x.textureHeight,{format:Ci,type:Wi,depthTexture:new lS(x.textureWidth,x.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:I.stencil,colorSpace:n.outputColorSpace,samples:I.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}else{const yt={antialias:I.antialias,alpha:!0,depth:I.depth,stencil:I.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(u,a,yt),u.updateRenderState({baseLayer:M}),n.setPixelRatio(1),n.setSize(M.framebufferWidth,M.framebufferHeight,!1),U=new qr(M.framebufferWidth,M.framebufferHeight,{format:Ci,type:Wi,colorSpace:n.outputColorSpace,stencilBuffer:I.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(_),g=null,h=await u.requestReferenceSpace(d),ct.setContext(u),ct.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function at(J){for(let nt=0;nt<J.removed.length;nt++){const yt=J.removed[nt],Ut=H.indexOf(yt);Ut>=0&&(H[Ut]=null,V[Ut].disconnect(yt))}for(let nt=0;nt<J.added.length;nt++){const yt=J.added[nt];let Ut=H.indexOf(yt);if(Ut===-1){for(let Mt=0;Mt<V.length;Mt++)if(Mt>=H.length){H.push(yt),Ut=Mt;break}else if(H[Mt]===null){H[Mt]=yt,Ut=Mt;break}if(Ut===-1)break}const bt=V[Ut];bt&&bt.connect(yt)}}const j=new ot,_t=new ot;function St(J,nt,yt){j.setFromMatrixPosition(nt.matrixWorld),_t.setFromMatrixPosition(yt.matrixWorld);const Ut=j.distanceTo(_t),bt=nt.projectionMatrix.elements,Mt=yt.projectionMatrix.elements,Yt=bt[14]/(bt[10]-1),L=bt[14]/(bt[10]+1),He=(bt[9]+1)/bt[5],ae=(bt[9]-1)/bt[5],Kt=(bt[8]-1)/bt[0],Nt=(Mt[8]+1)/Mt[0],ne=Yt*Kt,Bt=Yt*Nt,se=Ut/(-Kt+Nt),qe=se*-Kt;if(nt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(qe),J.translateZ(se),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),bt[10]===-1)J.projectionMatrix.copy(nt.projectionMatrix),J.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const ke=Yt+se,D=L+se,T=ne-qe,tt=Bt+(Ut-qe),dt=He*L/D*ke,vt=ae*L/D*ke;J.projectionMatrix.makePerspective(T,tt,dt,vt,ke,D),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function Ht(J,nt){nt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(nt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(u===null)return;let nt=J.near,yt=J.far;y.texture!==null&&(y.depthNear>0&&(nt=y.depthNear),y.depthFar>0&&(yt=y.depthFar)),it.near=C.near=w.near=nt,it.far=C.far=w.far=yt,(ut!==it.near||gt!==it.far)&&(u.updateRenderState({depthNear:it.near,depthFar:it.far}),ut=it.near,gt=it.far),it.layers.mask=J.layers.mask|6,w.layers.mask=it.layers.mask&3,C.layers.mask=it.layers.mask&5;const Ut=J.parent,bt=it.cameras;Ht(it,Ut);for(let Mt=0;Mt<bt.length;Mt++)Ht(bt[Mt],Ut);bt.length===2?St(it,w,C):it.projectionMatrix.copy(w.projectionMatrix),re(J,it,Ut)};function re(J,nt,yt){yt===null?J.matrix.copy(nt.matrixWorld):(J.matrix.copy(yt.matrixWorld),J.matrix.invert(),J.matrix.multiply(nt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(nt.projectionMatrix),J.projectionMatrixInverse.copy(nt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=hp*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return it},this.getFoveation=function(){if(!(x===null&&M===null))return _},this.setFoveation=function(J){_=J,x!==null&&(x.fixedFoveation=J),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=J)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(it)},this.getCameraTexture=function(J){return S[J]};let Ee=null;function z(J,nt){if(v=nt.getViewerPose(g||h),b=nt,v!==null){const yt=v.views;M!==null&&(n.setRenderTargetFramebuffer(U,M.framebuffer),n.setRenderTarget(U));let Ut=!1;yt.length!==it.cameras.length&&(it.cameras.length=0,Ut=!0);for(let L=0;L<yt.length;L++){const He=yt[L];let ae=null;if(M!==null)ae=M.getViewport(He);else{const Nt=m.getViewSubImage(x,He);ae=Nt.viewport,L===0&&(n.setRenderTargetTextures(U,Nt.colorTexture,Nt.depthStencilTexture),n.setRenderTarget(U))}let Kt=G[L];Kt===void 0&&(Kt=new _i,Kt.layers.enable(L),Kt.viewport=new an,G[L]=Kt),Kt.matrix.fromArray(He.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(He.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(ae.x,ae.y,ae.width,ae.height),L===0&&(it.matrix.copy(Kt.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale)),Ut===!0&&it.cameras.push(Kt)}const bt=u.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&u.depthUsage=="gpu-optimized"&&R){m=s.getBinding();const L=m.getDepthInformation(yt[0]);L&&L.isValid&&L.texture&&y.init(L,u.renderState)}if(bt&&bt.includes("camera-access")&&R){n.state.unbindTexture(),m=s.getBinding();for(let L=0;L<yt.length;L++){const He=yt[L].camera;if(He){let ae=S[He];ae||(ae=new uS,S[He]=ae);const Kt=m.getCameraImage(He);ae.sourceTexture=Kt}}}}for(let yt=0;yt<V.length;yt++){const Ut=H[yt],bt=V[yt];Ut!==null&&bt!==void 0&&bt.update(Ut,nt,g||h)}Ee&&Ee(J,nt),nt.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:nt}),b=null}const ct=new hS;ct.setAnimationLoop(z),this.setAnimationLoop=function(J){Ee=J},this.dispose=function(){}}}const zr=new Zi,pR=new sn;function mR(o,n){function a(y,S){y.matrixAutoUpdate===!0&&y.updateMatrix(),S.value.copy(y.matrix)}function s(y,S){S.color.getRGB(y.fogColor.value,rS(o)),S.isFog?(y.fogNear.value=S.near,y.fogFar.value=S.far):S.isFogExp2&&(y.fogDensity.value=S.density)}function u(y,S,I,P,U){S.isMeshBasicMaterial||S.isMeshLambertMaterial?f(y,S):S.isMeshToonMaterial?(f(y,S),m(y,S)):S.isMeshPhongMaterial?(f(y,S),v(y,S)):S.isMeshStandardMaterial?(f(y,S),x(y,S),S.isMeshPhysicalMaterial&&M(y,S,U)):S.isMeshMatcapMaterial?(f(y,S),b(y,S)):S.isMeshDepthMaterial?f(y,S):S.isMeshDistanceMaterial?(f(y,S),R(y,S)):S.isMeshNormalMaterial?f(y,S):S.isLineBasicMaterial?(h(y,S),S.isLineDashedMaterial&&d(y,S)):S.isPointsMaterial?_(y,S,I,P):S.isSpriteMaterial?g(y,S):S.isShadowMaterial?(y.color.value.copy(S.color),y.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function f(y,S){y.opacity.value=S.opacity,S.color&&y.diffuse.value.copy(S.color),S.emissive&&y.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(y.map.value=S.map,a(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,a(S.alphaMap,y.alphaMapTransform)),S.bumpMap&&(y.bumpMap.value=S.bumpMap,a(S.bumpMap,y.bumpMapTransform),y.bumpScale.value=S.bumpScale,S.side===kn&&(y.bumpScale.value*=-1)),S.normalMap&&(y.normalMap.value=S.normalMap,a(S.normalMap,y.normalMapTransform),y.normalScale.value.copy(S.normalScale),S.side===kn&&y.normalScale.value.negate()),S.displacementMap&&(y.displacementMap.value=S.displacementMap,a(S.displacementMap,y.displacementMapTransform),y.displacementScale.value=S.displacementScale,y.displacementBias.value=S.displacementBias),S.emissiveMap&&(y.emissiveMap.value=S.emissiveMap,a(S.emissiveMap,y.emissiveMapTransform)),S.specularMap&&(y.specularMap.value=S.specularMap,a(S.specularMap,y.specularMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest);const I=n.get(S),P=I.envMap,U=I.envMapRotation;P&&(y.envMap.value=P,zr.copy(U),zr.x*=-1,zr.y*=-1,zr.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(zr.y*=-1,zr.z*=-1),y.envMapRotation.value.setFromMatrix4(pR.makeRotationFromEuler(zr)),y.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=S.reflectivity,y.ior.value=S.ior,y.refractionRatio.value=S.refractionRatio),S.lightMap&&(y.lightMap.value=S.lightMap,y.lightMapIntensity.value=S.lightMapIntensity,a(S.lightMap,y.lightMapTransform)),S.aoMap&&(y.aoMap.value=S.aoMap,y.aoMapIntensity.value=S.aoMapIntensity,a(S.aoMap,y.aoMapTransform))}function h(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,S.map&&(y.map.value=S.map,a(S.map,y.mapTransform))}function d(y,S){y.dashSize.value=S.dashSize,y.totalSize.value=S.dashSize+S.gapSize,y.scale.value=S.scale}function _(y,S,I,P){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.size.value=S.size*I,y.scale.value=P*.5,S.map&&(y.map.value=S.map,a(S.map,y.uvTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,a(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function g(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.rotation.value=S.rotation,S.map&&(y.map.value=S.map,a(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,a(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function v(y,S){y.specular.value.copy(S.specular),y.shininess.value=Math.max(S.shininess,1e-4)}function m(y,S){S.gradientMap&&(y.gradientMap.value=S.gradientMap)}function x(y,S){y.metalness.value=S.metalness,S.metalnessMap&&(y.metalnessMap.value=S.metalnessMap,a(S.metalnessMap,y.metalnessMapTransform)),y.roughness.value=S.roughness,S.roughnessMap&&(y.roughnessMap.value=S.roughnessMap,a(S.roughnessMap,y.roughnessMapTransform)),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)}function M(y,S,I){y.ior.value=S.ior,S.sheen>0&&(y.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),y.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(y.sheenColorMap.value=S.sheenColorMap,a(S.sheenColorMap,y.sheenColorMapTransform)),S.sheenRoughnessMap&&(y.sheenRoughnessMap.value=S.sheenRoughnessMap,a(S.sheenRoughnessMap,y.sheenRoughnessMapTransform))),S.clearcoat>0&&(y.clearcoat.value=S.clearcoat,y.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(y.clearcoatMap.value=S.clearcoatMap,a(S.clearcoatMap,y.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,a(S.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(y.clearcoatNormalMap.value=S.clearcoatNormalMap,a(S.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===kn&&y.clearcoatNormalScale.value.negate())),S.dispersion>0&&(y.dispersion.value=S.dispersion),S.iridescence>0&&(y.iridescence.value=S.iridescence,y.iridescenceIOR.value=S.iridescenceIOR,y.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(y.iridescenceMap.value=S.iridescenceMap,a(S.iridescenceMap,y.iridescenceMapTransform)),S.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=S.iridescenceThicknessMap,a(S.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),S.transmission>0&&(y.transmission.value=S.transmission,y.transmissionSamplerMap.value=I.texture,y.transmissionSamplerSize.value.set(I.width,I.height),S.transmissionMap&&(y.transmissionMap.value=S.transmissionMap,a(S.transmissionMap,y.transmissionMapTransform)),y.thickness.value=S.thickness,S.thicknessMap&&(y.thicknessMap.value=S.thicknessMap,a(S.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=S.attenuationDistance,y.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(y.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(y.anisotropyMap.value=S.anisotropyMap,a(S.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=S.specularIntensity,y.specularColor.value.copy(S.specularColor),S.specularColorMap&&(y.specularColorMap.value=S.specularColorMap,a(S.specularColorMap,y.specularColorMapTransform)),S.specularIntensityMap&&(y.specularIntensityMap.value=S.specularIntensityMap,a(S.specularIntensityMap,y.specularIntensityMapTransform))}function b(y,S){S.matcap&&(y.matcap.value=S.matcap)}function R(y,S){const I=n.get(S).light;y.referencePosition.value.setFromMatrixPosition(I.matrixWorld),y.nearDistance.value=I.shadow.camera.near,y.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:u}}function gR(o,n,a,s){let u={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function _(I,P){const U=P.program;s.uniformBlockBinding(I,U)}function g(I,P){let U=u[I.id];U===void 0&&(b(I),U=v(I),u[I.id]=U,I.addEventListener("dispose",y));const V=P.program;s.updateUBOMapping(I,V);const H=n.render.frame;f[I.id]!==H&&(x(I),f[I.id]=H)}function v(I){const P=m();I.__bindingPointIndex=P;const U=o.createBuffer(),V=I.__size,H=I.usage;return o.bindBuffer(o.UNIFORM_BUFFER,U),o.bufferData(o.UNIFORM_BUFFER,V,H),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,P,U),U}function m(){for(let I=0;I<d;I++)if(h.indexOf(I)===-1)return h.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(I){const P=u[I.id],U=I.uniforms,V=I.__cache;o.bindBuffer(o.UNIFORM_BUFFER,P);for(let H=0,O=U.length;H<O;H++){const Y=Array.isArray(U[H])?U[H]:[U[H]];for(let w=0,C=Y.length;w<C;w++){const G=Y[w];if(M(G,H,w,V)===!0){const it=G.__offset,ut=Array.isArray(G.value)?G.value:[G.value];let gt=0;for(let lt=0;lt<ut.length;lt++){const W=ut[lt],at=R(W);typeof W=="number"||typeof W=="boolean"?(G.__data[0]=W,o.bufferSubData(o.UNIFORM_BUFFER,it+gt,G.__data)):W.isMatrix3?(G.__data[0]=W.elements[0],G.__data[1]=W.elements[1],G.__data[2]=W.elements[2],G.__data[3]=0,G.__data[4]=W.elements[3],G.__data[5]=W.elements[4],G.__data[6]=W.elements[5],G.__data[7]=0,G.__data[8]=W.elements[6],G.__data[9]=W.elements[7],G.__data[10]=W.elements[8],G.__data[11]=0):(W.toArray(G.__data,gt),gt+=at.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,it,G.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(I,P,U,V){const H=I.value,O=P+"_"+U;if(V[O]===void 0)return typeof H=="number"||typeof H=="boolean"?V[O]=H:V[O]=H.clone(),!0;{const Y=V[O];if(typeof H=="number"||typeof H=="boolean"){if(Y!==H)return V[O]=H,!0}else if(Y.equals(H)===!1)return Y.copy(H),!0}return!1}function b(I){const P=I.uniforms;let U=0;const V=16;for(let O=0,Y=P.length;O<Y;O++){const w=Array.isArray(P[O])?P[O]:[P[O]];for(let C=0,G=w.length;C<G;C++){const it=w[C],ut=Array.isArray(it.value)?it.value:[it.value];for(let gt=0,lt=ut.length;gt<lt;gt++){const W=ut[gt],at=R(W),j=U%V,_t=j%at.boundary,St=j+_t;U+=_t,St!==0&&V-St<at.storage&&(U+=V-St),it.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),it.__offset=U,U+=at.storage}}}const H=U%V;return H>0&&(U+=V-H),I.__size=U,I.__cache={},this}function R(I){const P={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(P.boundary=4,P.storage=4):I.isVector2?(P.boundary=8,P.storage=8):I.isVector3||I.isColor?(P.boundary=16,P.storage=12):I.isVector4?(P.boundary=16,P.storage=16):I.isMatrix3?(P.boundary=48,P.storage=48):I.isMatrix4?(P.boundary=64,P.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),P}function y(I){const P=I.target;P.removeEventListener("dispose",y);const U=h.indexOf(P.__bindingPointIndex);h.splice(U,1),o.deleteBuffer(u[P.id]),delete u[P.id],delete f[P.id]}function S(){for(const I in u)o.deleteBuffer(u[I]);h=[],u={},f={}}return{bind:_,update:g,dispose:S}}class _R{constructor(n={}){const{canvas:a=QM(),context:s=null,depth:u=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:_=!0,preserveDrawingBuffer:g=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:x=!1}=n;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=h;const b=new Uint32Array(4),R=new Int32Array(4);let y=null,S=null;const I=[],P=[];this.domElement=a,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ir,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const U=this;let V=!1;this._outputColorSpace=gi;let H=0,O=0,Y=null,w=-1,C=null;const G=new an,it=new an;let ut=null;const gt=new we(0);let lt=0,W=a.width,at=a.height,j=1,_t=null,St=null;const Ht=new an(0,0,W,at),re=new an(0,0,W,at);let Ee=!1;const z=new bp;let ct=!1,J=!1;const nt=new sn,yt=new ot,Ut=new an,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Mt=!1;function Yt(){return Y===null?j:1}let L=s;function He(A,Z){return a.getContext(A,Z)}try{const A={alpha:!0,depth:u,stencil:f,antialias:d,premultipliedAlpha:_,preserveDrawingBuffer:g,powerPreference:v,failIfMajorPerformanceCaveat:m};if("setAttribute"in a&&a.setAttribute("data-engine",`three.js r${_p}`),a.addEventListener("webglcontextlost",wt,!1),a.addEventListener("webglcontextrestored",Gt,!1),a.addEventListener("webglcontextcreationerror",xt,!1),L===null){const Z="webgl2";if(L=He(Z,A),L===null)throw He(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ae,Kt,Nt,ne,Bt,se,qe,ke,D,T,tt,dt,vt,ft,Vt,Rt,Wt,jt,Tt,Lt,ee,Zt,Ot,ue;function F(){ae=new Rb(L),ae.init(),Zt=new uR(L,ae),Kt=new xb(L,ae,n,Zt),Nt=new oR(L,ae),Kt.reversedDepthBuffer&&x&&Nt.buffers.depth.setReversed(!0),ne=new Db(L),Bt=new Z1,se=new lR(L,ae,Nt,Bt,Kt,Zt,ne),qe=new Mb(U),ke=new bb(U),D=new PE(L),Ot=new vb(L,D),T=new Cb(L,D,ne,Ot),tt=new Nb(L,T,D,ne),Tt=new Ub(L,Kt,se),Rt=new yb(Bt),dt=new W1(U,qe,ke,ae,Kt,Ot,Rt),vt=new mR(U,Bt),ft=new K1,Vt=new nR(ae),jt=new _b(U,qe,ke,Nt,tt,M,_),Wt=new rR(U,tt,Kt),ue=new gR(L,ne,Kt,Nt),Lt=new Sb(L,ae,ne),ee=new wb(L,ae,ne),ne.programs=dt.programs,U.capabilities=Kt,U.extensions=ae,U.properties=Bt,U.renderLists=ft,U.shadowMap=Wt,U.state=Nt,U.info=ne}F();const At=new dR(U,L);this.xr=At,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const A=ae.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ae.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(A){A!==void 0&&(j=A,this.setSize(W,at,!1))},this.getSize=function(A){return A.set(W,at)},this.setSize=function(A,Z,rt=!0){if(At.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=A,at=Z,a.width=Math.floor(A*j),a.height=Math.floor(Z*j),rt===!0&&(a.style.width=A+"px",a.style.height=Z+"px"),this.setViewport(0,0,A,Z)},this.getDrawingBufferSize=function(A){return A.set(W*j,at*j).floor()},this.setDrawingBufferSize=function(A,Z,rt){W=A,at=Z,j=rt,a.width=Math.floor(A*rt),a.height=Math.floor(Z*rt),this.setViewport(0,0,A,Z)},this.getCurrentViewport=function(A){return A.copy(G)},this.getViewport=function(A){return A.copy(Ht)},this.setViewport=function(A,Z,rt,st){A.isVector4?Ht.set(A.x,A.y,A.z,A.w):Ht.set(A,Z,rt,st),Nt.viewport(G.copy(Ht).multiplyScalar(j).round())},this.getScissor=function(A){return A.copy(re)},this.setScissor=function(A,Z,rt,st){A.isVector4?re.set(A.x,A.y,A.z,A.w):re.set(A,Z,rt,st),Nt.scissor(it.copy(re).multiplyScalar(j).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(A){Nt.setScissorTest(Ee=A)},this.setOpaqueSort=function(A){_t=A},this.setTransparentSort=function(A){St=A},this.getClearColor=function(A){return A.copy(jt.getClearColor())},this.setClearColor=function(){jt.setClearColor(...arguments)},this.getClearAlpha=function(){return jt.getClearAlpha()},this.setClearAlpha=function(){jt.setClearAlpha(...arguments)},this.clear=function(A=!0,Z=!0,rt=!0){let st=0;if(A){let K=!1;if(Y!==null){const Et=Y.texture.format;K=Et===Ep||Et===Mp||Et===yp}if(K){const Et=Y.texture.type,zt=Et===Wi||Et===Xr||Et===al||Et===rl||Et===Sp||Et===xp,It=jt.getClearColor(),Ct=jt.getClearAlpha(),Xt=It.r,te=It.g,Jt=It.b;zt?(b[0]=Xt,b[1]=te,b[2]=Jt,b[3]=Ct,L.clearBufferuiv(L.COLOR,0,b)):(R[0]=Xt,R[1]=te,R[2]=Jt,R[3]=Ct,L.clearBufferiv(L.COLOR,0,R))}else st|=L.COLOR_BUFFER_BIT}Z&&(st|=L.DEPTH_BUFFER_BIT),rt&&(st|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){a.removeEventListener("webglcontextlost",wt,!1),a.removeEventListener("webglcontextrestored",Gt,!1),a.removeEventListener("webglcontextcreationerror",xt,!1),jt.dispose(),ft.dispose(),Vt.dispose(),Bt.dispose(),qe.dispose(),ke.dispose(),tt.dispose(),Ot.dispose(),ue.dispose(),dt.dispose(),At.dispose(),At.removeEventListener("sessionstart",dn),At.removeEventListener("sessionend",wn),ji.stop()};function wt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),V=!0}function Gt(){console.log("THREE.WebGLRenderer: Context Restored."),V=!1;const A=ne.autoReset,Z=Wt.enabled,rt=Wt.autoUpdate,st=Wt.needsUpdate,K=Wt.type;F(),ne.autoReset=A,Wt.enabled=Z,Wt.autoUpdate=rt,Wt.needsUpdate=st,Wt.type=K}function xt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function mt(A){const Z=A.target;Z.removeEventListener("dispose",mt),kt(Z)}function kt(A){le(A),Bt.remove(A)}function le(A){const Z=Bt.get(A).programs;Z!==void 0&&(Z.forEach(function(rt){dt.releaseProgram(rt)}),A.isShaderMaterial&&dt.releaseShaderCache(A))}this.renderBufferDirect=function(A,Z,rt,st,K,Et){Z===null&&(Z=bt);const zt=K.isMesh&&K.matrixWorld.determinant()<0,It=ml(A,Z,rt,st,K);Nt.setMaterial(st,zt);let Ct=rt.index,Xt=1;if(st.wireframe===!0){if(Ct=T.getWireframeAttribute(rt),Ct===void 0)return;Xt=2}const te=rt.drawRange,Jt=rt.attributes.position;let ge=te.start*Xt,Oe=(te.start+te.count)*Xt;Et!==null&&(ge=Math.max(ge,Et.start*Xt),Oe=Math.min(Oe,(Et.start+Et.count)*Xt)),Ct!==null?(ge=Math.max(ge,0),Oe=Math.min(Oe,Ct.count)):Jt!=null&&(ge=Math.max(ge,0),Oe=Math.min(Oe,Jt.count));const Ke=Oe-ge;if(Ke<0||Ke===1/0)return;Ot.setup(K,st,It,rt,Ct);let De,Ae=Lt;if(Ct!==null&&(De=D.get(Ct),Ae=ee,Ae.setIndex(De)),K.isMesh)st.wireframe===!0?(Nt.setLineWidth(st.wireframeLinewidth*Yt()),Ae.setMode(L.LINES)):Ae.setMode(L.TRIANGLES);else if(K.isLine){let $t=st.linewidth;$t===void 0&&($t=1),Nt.setLineWidth($t*Yt()),K.isLineSegments?Ae.setMode(L.LINES):K.isLineLoop?Ae.setMode(L.LINE_LOOP):Ae.setMode(L.LINE_STRIP)}else K.isPoints?Ae.setMode(L.POINTS):K.isSprite&&Ae.setMode(L.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)ll("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ae.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))Ae.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const $t=K._multiDrawStarts,Ue=K._multiDrawCounts,pe=K._multiDrawCount,pn=Ct?D.get(Ct).bytesPerElement:1,Zn=Bt.get(st).currentProgram.getUniforms();for(let be=0;be<pe;be++)Zn.setValue(L,"_gl_DrawID",be),Ae.render($t[be]/pn,Ue[be])}else if(K.isInstancedMesh)Ae.renderInstances(ge,Ke,K.count);else if(rt.isInstancedBufferGeometry){const $t=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Ue=Math.min(rt.instanceCount,$t);Ae.renderInstances(ge,Ke,Ue)}else Ae.render(ge,Ke)};function Ge(A,Z,rt){A.transparent===!0&&A.side===_a&&A.forceSinglePass===!1?(A.side=kn,A.needsUpdate=!0,ri(A,Z,rt),A.side=ar,A.needsUpdate=!0,ri(A,Z,rt),A.side=_a):ri(A,Z,rt)}this.compile=function(A,Z,rt=null){rt===null&&(rt=A),S=Vt.get(rt),S.init(Z),P.push(S),rt.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),A!==rt&&A.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),S.setupLights();const st=new Set;return A.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Et=K.material;if(Et)if(Array.isArray(Et))for(let zt=0;zt<Et.length;zt++){const It=Et[zt];Ge(It,rt,K),st.add(It)}else Ge(Et,rt,K),st.add(Et)}),S=P.pop(),st},this.compileAsync=function(A,Z,rt=null){const st=this.compile(A,Z,rt);return new Promise(K=>{function Et(){if(st.forEach(function(zt){Bt.get(zt).currentProgram.isReady()&&st.delete(zt)}),st.size===0){K(A);return}setTimeout(Et,10)}ae.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let Se=null;function Je(A){Se&&Se(A)}function dn(){ji.stop()}function wn(){ji.start()}const ji=new hS;ji.setAnimationLoop(Je),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(A){Se=A,At.setAnimationLoop(A),A===null?ji.stop():ji.start()},At.addEventListener("sessionstart",dn),At.addEventListener("sessionend",wn),this.render=function(A,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(At.cameraAutoUpdate===!0&&At.updateCamera(Z),Z=At.getCamera()),A.isScene===!0&&A.onBeforeRender(U,A,Z,Y),S=Vt.get(A,P.length),S.init(Z),P.push(S),nt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),z.setFromProjectionMatrix(nt,Yi,Z.reversedDepth),J=this.localClippingEnabled,ct=Rt.init(this.clippingPlanes,J),y=ft.get(A,I.length),y.init(),I.push(y),At.enabled===!0&&At.isPresenting===!0){const Et=U.xr.getDepthSensingMesh();Et!==null&&ao(Et,Z,-1/0,U.sortObjects)}ao(A,Z,0,U.sortObjects),y.finish(),U.sortObjects===!0&&y.sort(_t,St),Mt=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,Mt&&jt.addToRenderList(y,A),this.info.render.frame++,ct===!0&&Rt.beginShadows();const rt=S.state.shadowsArray;Wt.render(rt,A,Z),ct===!0&&Rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const st=y.opaque,K=y.transmissive;if(S.setupLights(),Z.isArrayCamera){const Et=Z.cameras;if(K.length>0)for(let zt=0,It=Et.length;zt<It;zt++){const Ct=Et[zt];sr(st,K,A,Ct)}Mt&&jt.render(A);for(let zt=0,It=Et.length;zt<It;zt++){const Ct=Et[zt];pl(y,A,Ct,Ct.viewport)}}else K.length>0&&sr(st,K,A,Z),Mt&&jt.render(A),pl(y,A,Z);Y!==null&&O===0&&(se.updateMultisampleRenderTarget(Y),se.updateRenderTargetMipmap(Y)),A.isScene===!0&&A.onAfterRender(U,A,Z),Ot.resetDefaultState(),w=-1,C=null,P.pop(),P.length>0?(S=P[P.length-1],ct===!0&&Rt.setGlobalState(U.clippingPlanes,S.state.camera)):S=null,I.pop(),I.length>0?y=I[I.length-1]:y=null};function ao(A,Z,rt,st){if(A.visible===!1)return;if(A.layers.test(Z.layers)){if(A.isGroup)rt=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(Z);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||z.intersectsSprite(A)){st&&Ut.setFromMatrixPosition(A.matrixWorld).applyMatrix4(nt);const zt=tt.update(A),It=A.material;It.visible&&y.push(A,zt,It,rt,Ut.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||z.intersectsObject(A))){const zt=tt.update(A),It=A.material;if(st&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ut.copy(A.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),Ut.copy(zt.boundingSphere.center)),Ut.applyMatrix4(A.matrixWorld).applyMatrix4(nt)),Array.isArray(It)){const Ct=zt.groups;for(let Xt=0,te=Ct.length;Xt<te;Xt++){const Jt=Ct[Xt],ge=It[Jt.materialIndex];ge&&ge.visible&&y.push(A,zt,ge,rt,Ut.z,Jt)}}else It.visible&&y.push(A,zt,It,rt,Ut.z,null)}}const Et=A.children;for(let zt=0,It=Et.length;zt<It;zt++)ao(Et[zt],Z,rt,st)}function pl(A,Z,rt,st){const K=A.opaque,Et=A.transmissive,zt=A.transparent;S.setupLightsView(rt),ct===!0&&Rt.setGlobalState(U.clippingPlanes,rt),st&&Nt.viewport(G.copy(st)),K.length>0&&Ki(K,Z,rt),Et.length>0&&Ki(Et,Z,rt),zt.length>0&&Ki(zt,Z,rt),Nt.buffers.depth.setTest(!0),Nt.buffers.depth.setMask(!0),Nt.buffers.color.setMask(!0),Nt.setPolygonOffset(!1)}function sr(A,Z,rt,st){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;S.state.transmissionRenderTarget[st.id]===void 0&&(S.state.transmissionRenderTarget[st.id]=new qr(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?ul:Wi,minFilter:Gr,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ce.workingColorSpace}));const Et=S.state.transmissionRenderTarget[st.id],zt=st.viewport||G;Et.setSize(zt.z*U.transmissionResolutionScale,zt.w*U.transmissionResolutionScale);const It=U.getRenderTarget(),Ct=U.getActiveCubeFace(),Xt=U.getActiveMipmapLevel();U.setRenderTarget(Et),U.getClearColor(gt),lt=U.getClearAlpha(),lt<1&&U.setClearColor(16777215,.5),U.clear(),Mt&&jt.render(rt);const te=U.toneMapping;U.toneMapping=ir;const Jt=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),S.setupLightsView(st),ct===!0&&Rt.setGlobalState(U.clippingPlanes,st),Ki(A,rt,st),se.updateMultisampleRenderTarget(Et),se.updateRenderTargetMipmap(Et),ae.has("WEBGL_multisampled_render_to_texture")===!1){let ge=!1;for(let Oe=0,Ke=Z.length;Oe<Ke;Oe++){const De=Z[Oe],Ae=De.object,$t=De.geometry,Ue=De.material,pe=De.group;if(Ue.side===_a&&Ae.layers.test(st.layers)){const pn=Ue.side;Ue.side=kn,Ue.needsUpdate=!0,or(Ae,rt,st,$t,Ue,pe),Ue.side=pn,Ue.needsUpdate=!0,ge=!0}}ge===!0&&(se.updateMultisampleRenderTarget(Et),se.updateRenderTargetMipmap(Et))}U.setRenderTarget(It,Ct,Xt),U.setClearColor(gt,lt),Jt!==void 0&&(st.viewport=Jt),U.toneMapping=te}function Ki(A,Z,rt){const st=Z.isScene===!0?Z.overrideMaterial:null;for(let K=0,Et=A.length;K<Et;K++){const zt=A[K],It=zt.object,Ct=zt.geometry,Xt=zt.group;let te=zt.material;te.allowOverride===!0&&st!==null&&(te=st),It.layers.test(rt.layers)&&or(It,Z,rt,Ct,te,Xt)}}function or(A,Z,rt,st,K,Et){A.onBeforeRender(U,Z,rt,st,K,Et),A.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),K.onBeforeRender(U,Z,rt,st,A,Et),K.transparent===!0&&K.side===_a&&K.forceSinglePass===!1?(K.side=kn,K.needsUpdate=!0,U.renderBufferDirect(rt,Z,st,K,A,Et),K.side=ar,K.needsUpdate=!0,U.renderBufferDirect(rt,Z,st,K,A,Et),K.side=_a):U.renderBufferDirect(rt,Z,st,K,A,Et),A.onAfterRender(U,Z,rt,st,K,Et)}function ri(A,Z,rt){Z.isScene!==!0&&(Z=bt);const st=Bt.get(A),K=S.state.lights,Et=S.state.shadowsArray,zt=K.state.version,It=dt.getParameters(A,K.state,Et,Z,rt),Ct=dt.getProgramCacheKey(It);let Xt=st.programs;st.environment=A.isMeshStandardMaterial?Z.environment:null,st.fog=Z.fog,st.envMap=(A.isMeshStandardMaterial?ke:qe).get(A.envMap||st.environment),st.envMapRotation=st.environment!==null&&A.envMap===null?Z.environmentRotation:A.envMapRotation,Xt===void 0&&(A.addEventListener("dispose",mt),Xt=new Map,st.programs=Xt);let te=Xt.get(Ct);if(te!==void 0){if(st.currentProgram===te&&st.lightsStateVersion===zt)return xa(A,It),te}else It.uniforms=dt.getUniforms(A),A.onBeforeCompile(It,U),te=dt.acquireProgram(It,Ct),Xt.set(Ct,te),st.uniforms=It.uniforms;const Jt=st.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Jt.clippingPlanes=Rt.uniform),xa(A,It),st.needsLights=gl(A),st.lightsStateVersion=zt,st.needsLights&&(Jt.ambientLightColor.value=K.state.ambient,Jt.lightProbe.value=K.state.probe,Jt.directionalLights.value=K.state.directional,Jt.directionalLightShadows.value=K.state.directionalShadow,Jt.spotLights.value=K.state.spot,Jt.spotLightShadows.value=K.state.spotShadow,Jt.rectAreaLights.value=K.state.rectArea,Jt.ltc_1.value=K.state.rectAreaLTC1,Jt.ltc_2.value=K.state.rectAreaLTC2,Jt.pointLights.value=K.state.point,Jt.pointLightShadows.value=K.state.pointShadow,Jt.hemisphereLights.value=K.state.hemi,Jt.directionalShadowMap.value=K.state.directionalShadowMap,Jt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Jt.spotShadowMap.value=K.state.spotShadowMap,Jt.spotLightMatrix.value=K.state.spotLightMatrix,Jt.spotLightMap.value=K.state.spotLightMap,Jt.pointShadowMap.value=K.state.pointShadowMap,Jt.pointShadowMatrix.value=K.state.pointShadowMatrix),st.currentProgram=te,st.uniformsList=null,te}function lr(A){if(A.uniformsList===null){const Z=A.currentProgram.getUniforms();A.uniformsList=lc.seqWithValue(Z.seq,A.uniforms)}return A.uniformsList}function xa(A,Z){const rt=Bt.get(A);rt.outputColorSpace=Z.outputColorSpace,rt.batching=Z.batching,rt.batchingColor=Z.batchingColor,rt.instancing=Z.instancing,rt.instancingColor=Z.instancingColor,rt.instancingMorph=Z.instancingMorph,rt.skinning=Z.skinning,rt.morphTargets=Z.morphTargets,rt.morphNormals=Z.morphNormals,rt.morphColors=Z.morphColors,rt.morphTargetsCount=Z.morphTargetsCount,rt.numClippingPlanes=Z.numClippingPlanes,rt.numIntersection=Z.numClipIntersection,rt.vertexAlphas=Z.vertexAlphas,rt.vertexTangents=Z.vertexTangents,rt.toneMapping=Z.toneMapping}function ml(A,Z,rt,st,K){Z.isScene!==!0&&(Z=bt),se.resetTextureUnits();const Et=Z.fog,zt=st.isMeshStandardMaterial?Z.environment:null,It=Y===null?U.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:$s,Ct=(st.isMeshStandardMaterial?ke:qe).get(st.envMap||zt),Xt=st.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,te=!!rt.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Jt=!!rt.morphAttributes.position,ge=!!rt.morphAttributes.normal,Oe=!!rt.morphAttributes.color;let Ke=ir;st.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Ke=U.toneMapping);const De=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Ae=De!==void 0?De.length:0,$t=Bt.get(st),Ue=S.state.lights;if(ct===!0&&(J===!0||A!==C)){const tn=A===C&&st.id===w;Rt.setState(st,A,tn)}let pe=!1;st.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==Ue.state.version||$t.outputColorSpace!==It||K.isBatchedMesh&&$t.batching===!1||!K.isBatchedMesh&&$t.batching===!0||K.isBatchedMesh&&$t.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&$t.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&$t.instancing===!1||!K.isInstancedMesh&&$t.instancing===!0||K.isSkinnedMesh&&$t.skinning===!1||!K.isSkinnedMesh&&$t.skinning===!0||K.isInstancedMesh&&$t.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&$t.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&$t.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&$t.instancingMorph===!1&&K.morphTexture!==null||$t.envMap!==Ct||st.fog===!0&&$t.fog!==Et||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==Rt.numPlanes||$t.numIntersection!==Rt.numIntersection)||$t.vertexAlphas!==Xt||$t.vertexTangents!==te||$t.morphTargets!==Jt||$t.morphNormals!==ge||$t.morphColors!==Oe||$t.toneMapping!==Ke||$t.morphTargetsCount!==Ae)&&(pe=!0):(pe=!0,$t.__version=st.version);let pn=$t.currentProgram;pe===!0&&(pn=ri(st,Z,K));let Zn=!1,be=!1,ya=!1;const We=pn.getUniforms(),On=$t.uniforms;if(Nt.useProgram(pn.program)&&(Zn=!0,be=!0,ya=!0),st.id!==w&&(w=st.id,be=!0),Zn||C!==A){Nt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),We.setValue(L,"projectionMatrix",A.projectionMatrix),We.setValue(L,"viewMatrix",A.matrixWorldInverse);const Dn=We.map.cameraPosition;Dn!==void 0&&Dn.setValue(L,yt.setFromMatrixPosition(A.matrixWorld)),Kt.logarithmicDepthBuffer&&We.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&We.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),C!==A&&(C=A,be=!0,ya=!0)}if(K.isSkinnedMesh){We.setOptional(L,K,"bindMatrix"),We.setOptional(L,K,"bindMatrixInverse");const tn=K.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),We.setValue(L,"boneTexture",tn.boneTexture,se))}K.isBatchedMesh&&(We.setOptional(L,K,"batchingTexture"),We.setValue(L,"batchingTexture",K._matricesTexture,se),We.setOptional(L,K,"batchingIdTexture"),We.setValue(L,"batchingIdTexture",K._indirectTexture,se),We.setOptional(L,K,"batchingColorTexture"),K._colorsTexture!==null&&We.setValue(L,"batchingColorTexture",K._colorsTexture,se));const on=rt.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&Tt.update(K,rt,pn),(be||$t.receiveShadow!==K.receiveShadow)&&($t.receiveShadow=K.receiveShadow,We.setValue(L,"receiveShadow",K.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(On.envMap.value=Ct,On.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&Z.environment!==null&&(On.envMapIntensity.value=Z.environmentIntensity),be&&(We.setValue(L,"toneMappingExposure",U.toneMappingExposure),$t.needsLights&&mc(On,ya),Et&&st.fog===!0&&vt.refreshFogUniforms(On,Et),vt.refreshMaterialUniforms(On,st,j,at,S.state.transmissionRenderTarget[A.id]),lc.upload(L,lr($t),On,se)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(lc.upload(L,lr($t),On,se),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&We.setValue(L,"center",K.center),We.setValue(L,"modelViewMatrix",K.modelViewMatrix),We.setValue(L,"normalMatrix",K.normalMatrix),We.setValue(L,"modelMatrix",K.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){const tn=st.uniformsGroups;for(let Dn=0,Wr=tn.length;Dn<Wr;Dn++){const Ui=tn[Dn];ue.update(Ui,pn),ue.bind(Ui,pn)}}return pn}function mc(A,Z){A.ambientLightColor.needsUpdate=Z,A.lightProbe.needsUpdate=Z,A.directionalLights.needsUpdate=Z,A.directionalLightShadows.needsUpdate=Z,A.pointLights.needsUpdate=Z,A.pointLightShadows.needsUpdate=Z,A.spotLights.needsUpdate=Z,A.spotLightShadows.needsUpdate=Z,A.rectAreaLights.needsUpdate=Z,A.hemisphereLights.needsUpdate=Z}function gl(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(A,Z,rt){const st=Bt.get(A);st.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),Bt.get(A.texture).__webglTexture=Z,Bt.get(A.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:rt,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,Z){const rt=Bt.get(A);rt.__webglFramebuffer=Z,rt.__useDefaultFramebuffer=Z===void 0};const ro=L.createFramebuffer();this.setRenderTarget=function(A,Z=0,rt=0){Y=A,H=Z,O=rt;let st=!0,K=null,Et=!1,zt=!1;if(A){const Ct=Bt.get(A);if(Ct.__useDefaultFramebuffer!==void 0)Nt.bindFramebuffer(L.FRAMEBUFFER,null),st=!1;else if(Ct.__webglFramebuffer===void 0)se.setupRenderTarget(A);else if(Ct.__hasExternalTextures)se.rebindTextures(A,Bt.get(A.texture).__webglTexture,Bt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Jt=A.depthTexture;if(Ct.__boundDepthTexture!==Jt){if(Jt!==null&&Bt.has(Jt)&&(A.width!==Jt.image.width||A.height!==Jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(A)}}const Xt=A.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(zt=!0);const te=Bt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(te[Z])?K=te[Z][rt]:K=te[Z],Et=!0):A.samples>0&&se.useMultisampledRTT(A)===!1?K=Bt.get(A).__webglMultisampledFramebuffer:Array.isArray(te)?K=te[rt]:K=te,G.copy(A.viewport),it.copy(A.scissor),ut=A.scissorTest}else G.copy(Ht).multiplyScalar(j).floor(),it.copy(re).multiplyScalar(j).floor(),ut=Ee;if(rt!==0&&(K=ro),Nt.bindFramebuffer(L.FRAMEBUFFER,K)&&st&&Nt.drawBuffers(A,K),Nt.viewport(G),Nt.scissor(it),Nt.setScissorTest(ut),Et){const Ct=Bt.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ct.__webglTexture,rt)}else if(zt){const Ct=Z;for(let Xt=0;Xt<A.textures.length;Xt++){const te=Bt.get(A.textures[Xt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Xt,te.__webglTexture,rt,Ct)}}else if(A!==null&&rt!==0){const Ct=Bt.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ct.__webglTexture,rt)}w=-1},this.readRenderTargetPixels=function(A,Z,rt,st,K,Et,zt,It=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Bt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&zt!==void 0&&(Ct=Ct[zt]),Ct){Nt.bindFramebuffer(L.FRAMEBUFFER,Ct);try{const Xt=A.textures[It],te=Xt.format,Jt=Xt.type;if(!Kt.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Kt.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=A.width-st&&rt>=0&&rt<=A.height-K&&(A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+It),L.readPixels(Z,rt,st,K,Zt.convert(te),Zt.convert(Jt),Et))}finally{const Xt=Y!==null?Bt.get(Y).__webglFramebuffer:null;Nt.bindFramebuffer(L.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(A,Z,rt,st,K,Et,zt,It=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Bt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&zt!==void 0&&(Ct=Ct[zt]),Ct)if(Z>=0&&Z<=A.width-st&&rt>=0&&rt<=A.height-K){Nt.bindFramebuffer(L.FRAMEBUFFER,Ct);const Xt=A.textures[It],te=Xt.format,Jt=Xt.type;if(!Kt.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Kt.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ge=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ge),L.bufferData(L.PIXEL_PACK_BUFFER,Et.byteLength,L.STREAM_READ),A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+It),L.readPixels(Z,rt,st,K,Zt.convert(te),Zt.convert(Jt),0);const Oe=Y!==null?Bt.get(Y).__webglFramebuffer:null;Nt.bindFramebuffer(L.FRAMEBUFFER,Oe);const Ke=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await JM(L,Ke,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ge),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Et),L.deleteBuffer(ge),L.deleteSync(Ke),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,Z=null,rt=0){const st=Math.pow(2,-rt),K=Math.floor(A.image.width*st),Et=Math.floor(A.image.height*st),zt=Z!==null?Z.x:0,It=Z!==null?Z.y:0;se.setTexture2D(A,0),L.copyTexSubImage2D(L.TEXTURE_2D,rt,0,0,zt,It,K,Et),Nt.unbindTexture()};const ur=L.createFramebuffer(),gc=L.createFramebuffer();this.copyTextureToTexture=function(A,Z,rt=null,st=null,K=0,Et=null){Et===null&&(K!==0?(ll("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Et=K,K=0):Et=0);let zt,It,Ct,Xt,te,Jt,ge,Oe,Ke;const De=A.isCompressedTexture?A.mipmaps[Et]:A.image;if(rt!==null)zt=rt.max.x-rt.min.x,It=rt.max.y-rt.min.y,Ct=rt.isBox3?rt.max.z-rt.min.z:1,Xt=rt.min.x,te=rt.min.y,Jt=rt.isBox3?rt.min.z:0;else{const on=Math.pow(2,-K);zt=Math.floor(De.width*on),It=Math.floor(De.height*on),A.isDataArrayTexture?Ct=De.depth:A.isData3DTexture?Ct=Math.floor(De.depth*on):Ct=1,Xt=0,te=0,Jt=0}st!==null?(ge=st.x,Oe=st.y,Ke=st.z):(ge=0,Oe=0,Ke=0);const Ae=Zt.convert(Z.format),$t=Zt.convert(Z.type);let Ue;Z.isData3DTexture?(se.setTexture3D(Z,0),Ue=L.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(se.setTexture2DArray(Z,0),Ue=L.TEXTURE_2D_ARRAY):(se.setTexture2D(Z,0),Ue=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,Z.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,Z.unpackAlignment);const pe=L.getParameter(L.UNPACK_ROW_LENGTH),pn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Zn=L.getParameter(L.UNPACK_SKIP_PIXELS),be=L.getParameter(L.UNPACK_SKIP_ROWS),ya=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,De.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,De.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Xt),L.pixelStorei(L.UNPACK_SKIP_ROWS,te),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Jt);const We=A.isDataArrayTexture||A.isData3DTexture,On=Z.isDataArrayTexture||Z.isData3DTexture;if(A.isDepthTexture){const on=Bt.get(A),tn=Bt.get(Z),Dn=Bt.get(on.__renderTarget),Wr=Bt.get(tn.__renderTarget);Nt.bindFramebuffer(L.READ_FRAMEBUFFER,Dn.__webglFramebuffer),Nt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Wr.__webglFramebuffer);for(let Ui=0;Ui<Ct;Ui++)We&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Bt.get(A).__webglTexture,K,Jt+Ui),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Bt.get(Z).__webglTexture,Et,Ke+Ui)),L.blitFramebuffer(Xt,te,zt,It,ge,Oe,zt,It,L.DEPTH_BUFFER_BIT,L.NEAREST);Nt.bindFramebuffer(L.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(K!==0||A.isRenderTargetTexture||Bt.has(A)){const on=Bt.get(A),tn=Bt.get(Z);Nt.bindFramebuffer(L.READ_FRAMEBUFFER,ur),Nt.bindFramebuffer(L.DRAW_FRAMEBUFFER,gc);for(let Dn=0;Dn<Ct;Dn++)We?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,on.__webglTexture,K,Jt+Dn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,on.__webglTexture,K),On?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,tn.__webglTexture,Et,Ke+Dn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,tn.__webglTexture,Et),K!==0?L.blitFramebuffer(Xt,te,zt,It,ge,Oe,zt,It,L.COLOR_BUFFER_BIT,L.NEAREST):On?L.copyTexSubImage3D(Ue,Et,ge,Oe,Ke+Dn,Xt,te,zt,It):L.copyTexSubImage2D(Ue,Et,ge,Oe,Xt,te,zt,It);Nt.bindFramebuffer(L.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else On?A.isDataTexture||A.isData3DTexture?L.texSubImage3D(Ue,Et,ge,Oe,Ke,zt,It,Ct,Ae,$t,De.data):Z.isCompressedArrayTexture?L.compressedTexSubImage3D(Ue,Et,ge,Oe,Ke,zt,It,Ct,Ae,De.data):L.texSubImage3D(Ue,Et,ge,Oe,Ke,zt,It,Ct,Ae,$t,De):A.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Et,ge,Oe,zt,It,Ae,$t,De.data):A.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Et,ge,Oe,De.width,De.height,Ae,De.data):L.texSubImage2D(L.TEXTURE_2D,Et,ge,Oe,zt,It,Ae,$t,De);L.pixelStorei(L.UNPACK_ROW_LENGTH,pe),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,pn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Zn),L.pixelStorei(L.UNPACK_SKIP_ROWS,be),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ya),Et===0&&Z.generateMipmaps&&L.generateMipmap(Ue),Nt.unbindTexture()},this.initRenderTarget=function(A){Bt.get(A).__webglFramebuffer===void 0&&se.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?se.setTextureCube(A,0):A.isData3DTexture?se.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?se.setTexture2DArray(A,0):se.setTexture2D(A,0),Nt.unbindTexture()},this.resetState=function(){H=0,O=0,Y=null,Nt.reset(),Ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const a=this.getContext();a.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(n),a.unpackColorSpace=Ce._getUnpackColorSpace()}}const io=[{name:"Street Market",cost:25,income:1},{name:"Coffee House",cost:150,income:8},{name:"Tech Studio",cost:1200,income:65},{name:"Property Group",cost:1e4,income:550},{name:"Global Holdings",cost:85e3,income:4900}],pp=()=>({cash:100,levels:io.map(()=>0),earned:0,updated:Date.now()}),_S=o=>o.levels.reduce((n,a,s)=>n+a*io[s].income,0),mp=(o,n)=>Math.ceil(io[n].cost*1.15**o.levels[n]);function vR(o,n){if(!Number.isInteger(n)||!io[n])return o;const a=mp(o,n);if(o.cash<a||o.levels[n]>=100)return o;let s=[...o.levels];return s[n]++,{...o,cash:o.cash-a,levels:s}}function vS(o,n){let a=_S(o)*Math.max(0,Math.min(28800,n));return{...o,cash:o.cash+a,earned:o.earned+a,updated:Date.now()}}function SR(o){return{...o,cash:o.cash+1,earned:o.earned+1}}function xR(o,n=Date.now()){try{let a=JSON.parse(o);return!a||!Array.isArray(a.levels)||a.levels.length!==io.length||a.levels.some(s=>!Number.isInteger(s)||s<0||s>100)||![a.cash,a.earned,a.updated].every(s=>Number.isFinite(s)&&s>=0)?pp():vS(a,(n-a.updated)/1e3)}catch{return pp()}}const el=o=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0}).format(o);function yR({levels:o}){const n=er.useRef(null),a=er.useRef(null);return er.useEffect(()=>{let s;try{s=new _R({antialias:!0,alpha:!0})}catch{return}let u=n.current;u.appendChild(s.domElement),s.setPixelRatio(Math.min(devicePixelRatio,2));const f=new TE,h=new _i(40,1,.1,100);h.position.set(13,12,17),h.lookAt(0,2,0),f.add(new DE(13428991,2635821,2));const d=new LE(16766624,3);d.position.set(5,12,8),f.add(d);const _=new wi(new Yr(15,.25,10),new f0({color:1518898}));f.add(_);let g=[];for(let b=0;b<5;b++){let R=new nl,y=new wi(new Yr(1.65,1,2),new f0({color:[4685183,11569749,4354443,6721405,12624493][b],metalness:.35,roughness:.35}));R.add(y),R.position.set((b-2)*2.5,0,0),f.add(R),g.push(y)}a.current=g;const v=()=>{let b=u.clientWidth,R=u.clientHeight||300;s.setSize(b,R),h.aspect=b/R,h.updateProjectionMatrix()};let m=new ResizeObserver(v);m.observe(u),v();let x;const M=()=>{s.render(f,h),x=requestAnimationFrame(M)};return M(),()=>{cancelAnimationFrame(x),m.disconnect(),f.traverse(b=>{b.geometry?.dispose(),b.material?.dispose()}),s.dispose(),s.domElement.remove(),a.current=null}},[]),er.useEffect(()=>{a.current?.forEach((s,u)=>{let f=.25+Math.log2(1+o[u])*2;s.scale.y=f,s.position.y=f/2+.13,s.visible=o[u]>0})},[o]),Pe.createElement("div",{className:"skyline",ref:n,"aria-label":"Growing 3D business district"})}function MR(){const[o,n]=er.useState(()=>{try{return xR(localStorage.getItem("empire-v1"))}catch{return pp()}});return er.useEffect(()=>{let a=Date.now();const s=setInterval(()=>{const u=Date.now();n(f=>vS(f,(u-a)/1e3)),a=u},500);return()=>clearInterval(s)},[]),er.useEffect(()=>{try{localStorage.setItem("empire-v1",JSON.stringify(o))}catch{}},[o]),Pe.createElement("main",null,Pe.createElement("header",null,Pe.createElement("span",null,"HRP GAME STUDIOS / BUSINESS SIMULATION"),Pe.createElement("h1",null,"Empire ",Pe.createElement("em",null,"Ascension")),Pe.createElement("p",null,"Start small. Build a global legacy.")),Pe.createElement("div",{className:"metrics"},Pe.createElement("article",null,"Cash",Pe.createElement("strong",null,el(o.cash))),Pe.createElement("article",null,"Income per second",Pe.createElement("strong",null,el(_S(o)))),Pe.createElement("article",null,"Lifetime earnings",Pe.createElement("strong",null,el(o.earned)))),Pe.createElement("section",{className:"district"},Pe.createElement("div",null,Pe.createElement("span",null,"YOUR DISTRICT"),Pe.createElement("h2",null,"Build your skyline"),Pe.createElement("p",null,"Every business level creates passive income. Your district grows with your investments."),Pe.createElement("button",{onClick:()=>n(SR)},"Complete a deal +$1")),Pe.createElement(yR,{levels:o.levels})),Pe.createElement("h2",null,"Business portfolio"),Pe.createElement("div",{className:"firms"},io.map((a,s)=>Pe.createElement("article",{key:a.name},Pe.createElement("span",null,"SECTOR ",String(s+1).padStart(2,"0")),Pe.createElement("h3",null,a.name),Pe.createElement("p",null,"Level ",o.levels[s]," · ",el(o.levels[s]*a.income),"/s"),Pe.createElement("button",{disabled:o.cash<mp(o,s)||o.levels[s]>=100,onClick:()=>n(u=>vR(u,s))},"Invest ",el(mp(o,s)))))),Pe.createElement("footer",null,"Prototype · Offline earnings capped at 8 hours · Simulation currency only"))}lM.createRoot(document.getElementById("root")).render(Pe.createElement(MR,null));
