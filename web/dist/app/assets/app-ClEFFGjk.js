(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))a(s);new MutationObserver(s=>{for(const u of s)if(u.type==="childList")for(const c of u.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&a(c)}).observe(document,{childList:!0,subtree:!0});function n(s){const u={};return s.integrity&&(u.integrity=s.integrity),s.referrerPolicy&&(u.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?u.credentials="include":s.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function a(s){if(s.ep)return;s.ep=!0;const u=n(s);fetch(s.href,u)}})();const qb="modulepreload",Wb=function(o,t){return new URL(o,t).href},BS={},ic=function(t,n,a){let s=Promise.resolve();if(n&&n.length>0){let m=function(_){return Promise.all(_.map(g=>Promise.resolve(g).then(v=>({status:"fulfilled",value:v}),v=>({status:"rejected",reason:v}))))};const c=document.getElementsByTagName("link"),d=document.querySelector("meta[property=csp-nonce]"),p=d?.nonce||d?.getAttribute("nonce");s=m(n.map(_=>{if(_=Wb(_,a),_ in BS)return;BS[_]=!0;const g=_.endsWith(".css"),v=g?'[rel="stylesheet"]':"";if(a)for(let T=c.length-1;T>=0;T--){const y=c[T];if(y.href===_&&(!g||y.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${_}"]${v}`))return;const x=document.createElement("link");if(x.rel=g?"stylesheet":qb,g||(x.as="script"),x.crossOrigin="",x.href=_,p&&x.setAttribute("nonce",p),document.head.appendChild(x),g)return new Promise((T,y)=>{x.addEventListener("load",T),x.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${_}`)))})}))}function u(c){const d=new Event("vite:preloadError",{cancelable:!0});if(d.payload=c,window.dispatchEvent(d),!d.defaultPrevented)throw c}return s.then(c=>{for(const d of c||[])d.status==="rejected"&&u(d.reason);return t().catch(u)})};var lm={exports:{}},bu={};var HS;function Yb(){if(HS)return bu;HS=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function n(a,s,u){var c=null;if(u!==void 0&&(c=""+u),s.key!==void 0&&(c=""+s.key),"key"in s){u={};for(var d in s)d!=="key"&&(u[d]=s[d])}else u=s;return s=u.ref,{$$typeof:o,type:a,key:c,ref:s!==void 0?s:null,props:u}}return bu.Fragment=t,bu.jsx=n,bu.jsxs=n,bu}var GS;function jb(){return GS||(GS=1,lm.exports=Yb()),lm.exports}var I=jb(),um={exports:{}},he={};var VS;function Zb(){if(VS)return he;VS=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),a=Symbol.for("react.strict_mode"),s=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),c=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),v=Symbol.for("react.view_transition"),x=Symbol.iterator;function T(U){return U===null||typeof U!="object"?null:(U=x&&U[x]||U["@@iterator"],typeof U=="function"?U:null)}var y={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,E={};function A(U,K,St){this.props=U,this.context=K,this.refs=E,this.updater=St||y}A.prototype.isReactComponent={},A.prototype.setState=function(U,K){if(typeof U!="object"&&typeof U!="function"&&U!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,U,K,"setState")},A.prototype.forceUpdate=function(U){this.updater.enqueueForceUpdate(this,U,"forceUpdate")};function O(){}O.prototype=A.prototype;function D(U,K,St){this.props=U,this.context=K,this.refs=E,this.updater=St||y}var L=D.prototype=new O;L.constructor=D,S(L,A.prototype),L.isPureReactComponent=!0;var P=Array.isArray;function b(){}var C={H:null,A:null,T:null,S:null},H=Object.prototype.hasOwnProperty;function z(U,K,St){var Et=St.ref;return{$$typeof:o,type:U,key:K,ref:Et!==void 0?Et:null,props:St}}function Y(U,K){return z(U.type,K,U.props)}function Q(U){return typeof U=="object"&&U!==null&&U.$$typeof===o}function rt(U){var K={"=":"=0",":":"=2"};return"$"+U.replace(/[=:]/g,function(St){return K[St]})}var G=/\/+/g;function tt(U,K){return typeof U=="object"&&U!==null&&U.key!=null?rt(""+U.key):K.toString(36)}function k(U){switch(U.status){case"fulfilled":return U.value;case"rejected":throw U.reason;default:switch(typeof U.status=="string"?U.then(b,b):(U.status="pending",U.then(function(K){U.status==="pending"&&(U.status="fulfilled",U.value=K)},function(K){U.status==="pending"&&(U.status="rejected",U.reason=K)})),U.status){case"fulfilled":return U.value;case"rejected":throw U.reason}}throw U}function X(U,K,St,Et,vt){var Nt=typeof U;(Nt==="undefined"||Nt==="boolean")&&(U=null);var $t=!1;if(U===null)$t=!0;else switch(Nt){case"bigint":case"string":case"number":$t=!0;break;case"object":switch(U.$$typeof){case o:case t:$t=!0;break;case _:return $t=U._init,X($t(U._payload),K,St,Et,vt)}}if($t)return vt=vt(U),$t=Et===""?"."+tt(U,0):Et,P(vt)?(St="",$t!=null&&(St=$t.replace(G,"$&/")+"/"),X(vt,K,St,"",function(Me){return Me})):vt!=null&&(Q(vt)&&(vt=Y(vt,St+(vt.key==null||U&&U.key===vt.key?"":(""+vt.key).replace(G,"$&/")+"/")+$t)),K.push(vt)),1;$t=0;var Tt=Et===""?".":Et+":";if(P(U))for(var kt=0;kt<U.length;kt++)Et=U[kt],Nt=Tt+tt(Et,kt),$t+=X(Et,K,St,Nt,vt);else if(kt=T(U),typeof kt=="function")for(U=kt.call(U),kt=0;!(Et=U.next()).done;)Et=Et.value,Nt=Tt+tt(Et,kt++),$t+=X(Et,K,St,Nt,vt);else if(Nt==="object"){if(typeof U.then=="function")return X(k(U),K,St,Et,vt);throw K=String(U),Error("Objects are not valid as a React child (found: "+(K==="[object Object]"?"object with keys {"+Object.keys(U).join(", ")+"}":K)+"). If you meant to render a collection of children, use an array instead.")}return $t}function lt(U,K,St){if(U==null)return U;var Et=[],vt=0;return X(U,Et,"","",function(Nt){return K.call(St,Nt,vt++)}),Et}function et(U){if(U._status===-1){var K=U._result,St=K();St.then(function(Et){(U._status===0||U._status===-1)&&(U._status=1,U._result=Et,St.status===void 0&&(St.status="fulfilled",St.value=Et))},function(Et){(U._status===0||U._status===-1)&&(U._status=2,U._result=Et,St.status===void 0&&(St.status="rejected",St.reason=Et))}),U._status===-1&&(U._status=0,U._result=St)}if(U._status===1)return U._result.default;throw U._result}var ct=typeof reportError=="function"?reportError:function(U){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var K=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof U=="object"&&U!==null&&typeof U.message=="string"?String(U.message):String(U),error:U});if(!window.dispatchEvent(K))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",U);return}console.error(U)};function yt(U){var K=C.T,St={};St.types=K!==null?K.types:null,C.T=St;try{var Et=U(),vt=C.S;vt!==null&&vt(St,Et),typeof Et=="object"&&Et!==null&&typeof Et.then=="function"&&Et.then(b,ct)}catch(Nt){ct(Nt)}finally{K!==null&&St.types!==null&&(K.types=St.types),C.T=K}}function Ht(U){var K=C.T;if(K!==null){var St=K.types;St===null?K.types=[U]:St.indexOf(U)===-1&&St.push(U)}else yt(Ht.bind(null,U))}var ee={map:lt,forEach:function(U,K,St){lt(U,function(){K.apply(this,arguments)},St)},count:function(U){var K=0;return lt(U,function(){K++}),K},toArray:function(U){return lt(U,function(K){return K})||[]},only:function(U){if(!Q(U))throw Error("React.Children.only expected to receive a single React element child.");return U}};return he.Activity=g,he.Children=ee,he.Component=A,he.Fragment=n,he.Profiler=s,he.PureComponent=D,he.StrictMode=a,he.Suspense=p,he.ViewTransition=v,he.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=C,he.__COMPILER_RUNTIME={__proto__:null,c:function(U){return C.H.useMemoCache(U)}},he.addTransitionType=Ht,he.cache=function(U){return function(){return U.apply(null,arguments)}},he.cacheSignal=function(){return null},he.cloneElement=function(U,K,St){if(U==null)throw Error("The argument must be a React element, but you passed "+U+".");var Et=S({},U.props),vt=U.key;if(K!=null)for(Nt in K.key!==void 0&&(vt=""+K.key),K)!H.call(K,Nt)||Nt==="key"||Nt==="__self"||Nt==="__source"||Nt==="ref"&&K.ref===void 0||(Et[Nt]=K[Nt]);var Nt=arguments.length-2;if(Nt===1)Et.children=St;else if(1<Nt){for(var $t=Array(Nt),Tt=0;Tt<Nt;Tt++)$t[Tt]=arguments[Tt+2];Et.children=$t}return z(U.type,vt,Et)},he.createContext=function(U){return U={$$typeof:c,_currentValue:U,_currentValue2:U,_threadCount:0,Provider:null,Consumer:null},U.Provider=U,U.Consumer={$$typeof:u,_context:U},U},he.createElement=function(U,K,St){var Et,vt={},Nt=null;if(K!=null)for(Et in K.key!==void 0&&(Nt=""+K.key),K)H.call(K,Et)&&Et!=="key"&&Et!=="__self"&&Et!=="__source"&&(vt[Et]=K[Et]);var $t=arguments.length-2;if($t===1)vt.children=St;else if(1<$t){for(var Tt=Array($t),kt=0;kt<$t;kt++)Tt[kt]=arguments[kt+2];vt.children=Tt}if(U&&U.defaultProps)for(Et in $t=U.defaultProps,$t)vt[Et]===void 0&&(vt[Et]=$t[Et]);return z(U,Nt,vt)},he.createRef=function(){return{current:null}},he.forwardRef=function(U){return{$$typeof:d,render:U}},he.isValidElement=Q,he.lazy=function(U){return{$$typeof:_,_payload:{_status:-1,_result:U},_init:et}},he.memo=function(U,K){return{$$typeof:m,type:U,compare:K===void 0?null:K}},he.startTransition=yt,he.unstable_useCacheRefresh=function(){return C.H.useCacheRefresh()},he.use=function(U){return C.H.use(U)},he.useActionState=function(U,K,St){return C.H.useActionState(U,K,St)},he.useCallback=function(U,K){return C.H.useCallback(U,K)},he.useContext=function(U){return C.H.useContext(U)},he.useDebugValue=function(){},he.useDeferredValue=function(U,K){return C.H.useDeferredValue(U,K)},he.useEffect=function(U,K){return C.H.useEffect(U,K)},he.useEffectEvent=function(U){return C.H.useEffectEvent(U)},he.useId=function(){return C.H.useId()},he.useImperativeHandle=function(U,K,St){return C.H.useImperativeHandle(U,K,St)},he.useInsertionEffect=function(U,K){return C.H.useInsertionEffect(U,K)},he.useLayoutEffect=function(U,K){return C.H.useLayoutEffect(U,K)},he.useMemo=function(U,K){return C.H.useMemo(U,K)},he.useOptimistic=function(U,K){return C.H.useOptimistic(U,K)},he.useReducer=function(U,K,St){return C.H.useReducer(U,K,St)},he.useRef=function(U){return C.H.useRef(U)},he.useState=function(U){return C.H.useState(U)},he.useSyncExternalStore=function(U,K,St){return C.H.useSyncExternalStore(U,K,St)},he.useTransition=function(){return C.H.useTransition()},he.version="19.3.1",he}var kS;function n_(){return kS||(kS=1,um.exports=Zb()),um.exports}var bt=n_(),cm={exports:{}},Au={},fm={exports:{}},dm={};var XS;function Kb(){return XS||(XS=1,(function(o){function t(k,X){var lt=k.length;k.push(X);t:for(;0<lt;){var et=lt-1>>>1,ct=k[et];if(0<s(ct,X))k[et]=X,k[lt]=ct,lt=et;else break t}}function n(k){return k.length===0?null:k[0]}function a(k){if(k.length===0)return null;var X=k[0],lt=k.pop();if(lt!==X){k[0]=lt;t:for(var et=0,ct=k.length,yt=ct>>>1;et<yt;){var Ht=2*(et+1)-1,ee=k[Ht],U=Ht+1,K=k[U];if(0>s(ee,lt))U<ct&&0>s(K,ee)?(k[et]=K,k[U]=lt,et=U):(k[et]=ee,k[Ht]=lt,et=Ht);else if(U<ct&&0>s(K,lt))k[et]=K,k[U]=lt,et=U;else break t}}return X}function s(k,X){var lt=k.sortIndex-X.sortIndex;return lt!==0?lt:k.id-X.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;o.unstable_now=function(){return u.now()}}else{var c=Date,d=c.now();o.unstable_now=function(){return c.now()-d}}var p=[],m=[],_=1,g=null,v=3,x=!1,T=!1,y=!1,S=!1,E=typeof setTimeout=="function"?setTimeout:null,A=typeof clearTimeout=="function"?clearTimeout:null,O=typeof setImmediate<"u"?setImmediate:null;function D(k){for(var X=n(m);X!==null;){if(X.callback===null)a(m);else if(X.startTime<=k)a(m),X.sortIndex=X.expirationTime,t(p,X);else break;X=n(m)}}function L(k){if(y=!1,D(k),!T)if(n(p)!==null)T=!0,P||(P=!0,Q());else{var X=n(m);X!==null&&tt(L,X.startTime-k)}}var P=!1,b=-1,C=5,H=-1;function z(){return S?!0:!(o.unstable_now()-H<C)}function Y(){if(S=!1,P){var k=o.unstable_now();H=k;var X=!0;try{t:{T=!1,y&&(y=!1,A(b),b=-1),x=!0;var lt=v;try{e:{for(D(k),g=n(p);g!==null&&!(g.expirationTime>k&&z());){var et=g.callback;if(typeof et=="function"){g.callback=null,v=g.priorityLevel;var ct=et(g.expirationTime<=k);if(k=o.unstable_now(),typeof ct=="function"){g.callback=ct,D(k),X=!0;break e}g===n(p)&&a(p),D(k)}else a(p);g=n(p)}if(g!==null)X=!0;else{var yt=n(m);yt!==null&&tt(L,yt.startTime-k),X=!1}}break t}finally{g=null,v=lt,x=!1}X=void 0}}finally{X?Q():P=!1}}}var Q;if(typeof O=="function")Q=function(){O(Y)};else if(typeof MessageChannel<"u"){var rt=new MessageChannel,G=rt.port2;rt.port1.onmessage=Y,Q=function(){G.postMessage(null)}}else Q=function(){E(Y,0)};function tt(k,X){b=E(function(){k(o.unstable_now())},X)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(k){k.callback=null},o.unstable_forceFrameRate=function(k){0>k||125<k?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):C=0<k?Math.floor(1e3/k):5},o.unstable_getCurrentPriorityLevel=function(){return v},o.unstable_next=function(k){switch(v){case 1:case 2:case 3:var X=3;break;default:X=v}var lt=v;v=X;try{return k()}finally{v=lt}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(k,X){switch(k){case 1:case 2:case 3:case 4:case 5:break;default:k=3}var lt=v;v=k;try{return X()}finally{v=lt}},o.unstable_scheduleCallback=function(k,X,lt){var et=o.unstable_now();switch(typeof lt=="object"&&lt!==null?(lt=lt.delay,lt=typeof lt=="number"&&0<lt?et+lt:et):lt=et,k){case 1:var ct=-1;break;case 2:ct=250;break;case 5:ct=1073741823;break;case 4:ct=1e4;break;default:ct=5e3}return ct=lt+ct,k={id:_++,callback:X,priorityLevel:k,startTime:lt,expirationTime:ct,sortIndex:-1},lt>et?(k.sortIndex=lt,t(m,k),n(p)===null&&k===n(m)&&(y?(A(b),b=-1):y=!0,tt(L,lt-et))):(k.sortIndex=ct,t(p,k),T||x||(T=!0,P||(P=!0,Q()))),k},o.unstable_shouldYield=z,o.unstable_wrapCallback=function(k){var X=v;return function(){var lt=v;v=X;try{return k.apply(this,arguments)}finally{v=lt}}}})(dm)),dm}var qS;function Qb(){return qS||(qS=1,fm.exports=Kb()),fm.exports}var hm={exports:{}},Kn={};var WS;function Jb(){if(WS)return Kn;WS=1;var o=n_();function t(_){var g="https://react.dev/errors/"+_;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)g+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+_+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function n(){}var a={d:{f:n,r:function(){throw Error(t(522))},D:n,C:n,L:n,m:n,X:n,S:n,M:n},p:0,findDOMNode:null},s=Symbol.for("react.portal"),u=Symbol.for("react.recoverable"),c=Symbol.for("react.optimistic_key");function d(_,g,v){var x=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:s,key:x==null?null:x===c?c:""+x,children:_,containerInfo:g,implementation:v}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(_,g){if(_==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return Kn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,Kn.browser=function(_){return{$$typeof:u,_reason:_}},Kn.createPortal=function(_,g){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(t(299));return d(_,g,null,v)},Kn.flushSync=function(_){var g=p.T,v=a.p;try{if(p.T=null,a.p=2,_)return _()}finally{p.T=g,a.p=v,a.d.f()}},Kn.preconnect=function(_,g){typeof _=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,a.d.C(_,g))},Kn.prefetchDNS=function(_){typeof _=="string"&&a.d.D(_)},Kn.preinit=function(_,g){if(typeof _=="string"&&g&&typeof g.as=="string"){var v=g.as,x=m(v,g.crossOrigin),T=typeof g.integrity=="string"?g.integrity:void 0,y=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;v==="style"?a.d.S(_,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:x,integrity:T,fetchPriority:y}):v==="script"&&a.d.X(_,{crossOrigin:x,integrity:T,fetchPriority:y,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},Kn.preinitModule=function(_,g){if(typeof _=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var v=m(g.as,g.crossOrigin);a.d.M(_,{crossOrigin:v,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&a.d.M(_)},Kn.preload=function(_,g){if(typeof _=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var v=g.as,x=m(v,g.crossOrigin);a.d.L(_,v,{crossOrigin:x,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},Kn.preloadModule=function(_,g){if(typeof _=="string")if(g){var v=m(g.as,g.crossOrigin);a.d.m(_,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:v,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else a.d.m(_)},Kn.requestFormReset=function(_){a.d.r(_)},Kn.unstable_batchedUpdates=function(_,g){return _(g)},Kn.useFormState=function(_,g,v){return p.H.useFormState(_,g,v)},Kn.useFormStatus=function(){return p.H.useHostTransitionStatus()},Kn.version="19.3.1",Kn}var YS;function $b(){if(YS)return hm.exports;YS=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),hm.exports=Jb(),hm.exports}var jS;function tA(){if(jS)return Au;jS=1;var o=Qb(),t=n_(),n=$b();function a(e){var i="https://react.dev/errors/"+e;if(1<arguments.length){i+="?args[]="+encodeURIComponent(arguments[1]);for(var r=2;r<arguments.length;r++)i+="&args[]="+encodeURIComponent(arguments[r])}return"Minified React error #"+e+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function s(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function u(e){for(var i=e,r=i;r&&!r.alternate;)i=r,(i.flags&4098)!==0&&(e=i.return),r=i.return;for(;i.return;)i=i.return;return i.tag===3?e:null}function c(e){if(e.tag===13){var i=e.memoizedState;if(i===null&&(e=e.alternate,e!==null&&(i=e.memoizedState)),i!==null)return i.dehydrated}return null}function d(e){if(e.tag===31){var i=e.memoizedState;if(i===null&&(e=e.alternate,e!==null&&(i=e.memoizedState)),i!==null)return i.dehydrated}return null}function p(e){if(u(e)!==e)throw Error(a(188))}function m(e){var i=e.alternate;if(!i){if(i=u(e),i===null)throw Error(a(188));return i!==e?null:e}for(var r=e,l=i;;){var f=r.return;if(f===null)break;var h=f.alternate;if(h===null){if(l=f.return,l!==null){r=l;continue}break}if(f.child===h.child){for(h=f.child;h;){if(h===r)return p(f),e;if(h===l)return p(f),i;h=h.sibling}throw Error(a(188))}if(r.return!==l.return)r=f,l=h;else{for(var M=!1,w=f.child;w;){if(w===r){M=!0,r=f,l=h;break}if(w===l){M=!0,l=f,r=h;break}w=w.sibling}if(!M){for(w=h.child;w;){if(w===r){M=!0,r=h,l=f;break}if(w===l){M=!0,l=h,r=f;break}w=w.sibling}if(!M)throw Error(a(189))}}if(r.alternate!==l)throw Error(a(190))}if(r.tag!==3)throw Error(a(188));return r.stateNode.current===r?e:i}function _(e){var i=e.tag;if(i===5||i===26||i===27||i===6)return e;for(e=e.child;e!==null;){if(i=_(e),i!==null)return i;e=e.sibling}return null}function g(e,i,r,l,f,h){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&r(e,l,f,h)||(e.tag!==22||e.memoizedState===null)&&(i||e.tag!==5&&e.tag!==27)&&g(e.child,i,r,l,f,h))return!0;e=e.sibling}return!1}function v(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function x(e){var i=!1;for(e=e.return;e!==null&&(e.tag===4&&(i=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return i}function T(e){var i=[null,null],r=v(e);return r===null||y(i,e,r.child,{foundSelf:!1}),i}function y(e,i,r,l){for(;r!==null;){if(r===i)l.foundSelf=!0;else if(r.tag===5||r.tag===27||r.tag===6){if(l.foundSelf)return e[1]=r,!0;e[0]=r}else if((r.tag!==22||r.memoizedState===null)&&y(e,i,r.child,l))return!0;r=r.sibling}return!1}function S(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(a(559))}}var E=null,A=null;function O(e,i,r){return e===r?!0:e===i?(E=e,!0):!1}function D(e,i,r){return e===r?(A=e,!1):e===i?(A!==null&&(E=e),!0):!1}function L(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function P(e,i,r){for(var l=0,f=e;f;f=r(f))l++;f=0;for(var h=i;h;h=r(h))f++;for(;0<l-f;)e=r(e),l--;for(;0<f-l;)i=r(i),f--;for(;l--;){if(e===i||i!==null&&e===i.alternate)return e;e=r(e),i=r(i)}return null}var b=Object.assign,C=Symbol.for("react.element"),H=Symbol.for("react.transitional.element"),z=Symbol.for("react.portal"),Y=Symbol.for("react.fragment"),Q=Symbol.for("react.strict_mode"),rt=Symbol.for("react.profiler"),G=Symbol.for("react.consumer"),tt=Symbol.for("react.context"),k=Symbol.for("react.forward_ref"),X=Symbol.for("react.suspense"),lt=Symbol.for("react.suspense_list"),et=Symbol.for("react.memo"),ct=Symbol.for("react.lazy"),yt=Symbol.for("react.activity"),Ht=Symbol.for("react.legacy_hidden"),ee=Symbol.for("react.memo_cache_sentinel"),U=Symbol.for("react.view_transition"),K=Symbol.for("react.recoverable"),St=Symbol.iterator;function Et(e){return e===null||typeof e!="object"?null:(e=St&&e[St]||e["@@iterator"],typeof e=="function"?e:null)}var vt=Symbol.for("react.client.reference");function Nt(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===vt?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Y:return"Fragment";case rt:return"Profiler";case Q:return"StrictMode";case X:return"Suspense";case lt:return"SuspenseList";case yt:return"Activity";case U:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case z:return"Portal";case tt:return e.displayName||"Context";case G:return(e._context.displayName||"Context")+".Consumer";case k:var i=e.render;return e=e.displayName,e||(e=i.displayName||i.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case et:return i=e.displayName||null,i!==null?i:Nt(e.type)||"Memo";case ct:i=e._payload,e=e._init;try{return Nt(e(i))}catch{}}return null}var $t=Array.isArray,Tt=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,kt=n.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Me={pending:!1,data:null,method:null,action:null},xe=[],sn=-1;function He(e){return{current:e}}function Fe(e){0>sn||(e.current=xe[sn],xe[sn]=null,sn--)}function se(e,i){sn++,xe[sn]=e.current,e.current=i}var Ct=He(null),Kt=He(null),de=He(null),Ae=He(null);function fe(e,i){switch(se(de,i),se(Kt,e),se(Ct,null),i.nodeType){case 9:case 11:e=(e=i.documentElement)&&(e=e.namespaceURI)?jx(e):0;break;default:if(e=i.tagName,i=i.namespaceURI)i=jx(i),e=Zx(i,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Fe(Ct),se(Ct,e)}function j(){Fe(Ct),Fe(Kt),Fe(de)}function oe(e){var i=e.memoizedState;i!==null&&(Zo._currentValue=i.memoizedState,se(Ae,e)),i=Ct.current;var r=Zx(i,e.type);i!==r&&(se(Kt,e),se(Ct,r))}function Re(e){Kt.current===e&&(Fe(Ct),Fe(Kt)),Ae.current===e&&(Fe(Ae),Zo._currentValue=Me)}var Ce,Dt;function Ge(e){if(Ce===void 0)try{throw Error()}catch(r){var i=r.stack.trim().match(/\n( *(at )?)/);Ce=i&&i[1]||"",Dt=-1<r.stack.indexOf(`
    at`)?" (<anonymous>)":-1<r.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Ce+e+Dt}var ne=!1;function re(e,i){if(!e||ne)return"";ne=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(i){var xt=function(){throw Error()};if(Object.defineProperty(xt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(xt,[])}catch(Vt){var Z=Vt}Reflect.construct(e,[],xt)}else{try{xt.call()}catch(Vt){Z=Vt}xt=!1;try{var ot=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),xt=!0,new e}finally{xt&&(ot!==void 0?Object.defineProperty(e.prototype,"props",ot):delete e.prototype.props)}}}else{try{throw Error()}catch(Vt){Z=Vt}(xt=e())&&typeof xt.catch=="function"&&xt.catch(function(){})}}catch(Vt){if(Vt&&Z&&typeof Vt.stack=="string")return[Vt.stack,Z.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var f=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");f&&f.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var h=l.DetermineComponentFrameRoot(),M=h[0],w=h[1];if(M&&w){var B=M.split(`
`),$=w.split(`
`);for(f=l=0;l<B.length&&!B[l].includes("DetermineComponentFrameRoot");)l++;for(;f<$.length&&!$[f].includes("DetermineComponentFrameRoot");)f++;if(l===B.length||f===$.length)for(l=B.length-1,f=$.length-1;1<=l&&0<=f&&B[l]!==$[f];)f--;for(;1<=l&&0<=f;l--,f--)if(B[l]!==$[f]){if(l!==1||f!==1)do if(l--,f--,0>f||B[l]!==$[f]){var ut=`
`+B[l].replace(" at new "," at ");return e.displayName&&ut.includes("<anonymous>")&&(ut=ut.replace("<anonymous>",e.displayName)),ut}while(1<=l&&0<=f);break}}}finally{ne=!1,Error.prepareStackTrace=r}return(r=e?e.displayName||e.name:"")?Ge(r):""}function F(e,i){switch(e.tag){case 26:case 27:case 5:return Ge(e.type);case 16:return Ge("Lazy");case 13:return e.child!==i&&i!==null?Ge("Suspense Fallback"):Ge("Suspense");case 19:return Ge("SuspenseList");case 0:case 15:return re(e.type,!1);case 11:return re(e.type.render,!1);case 1:return re(e.type,!0);case 31:return Ge("Activity");case 30:return Ge("ViewTransition");default:return""}}function R(e){try{var i="",r=null;do i+=F(e,r),r=e,e=e.return;while(e);return i}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var it=Object.prototype.hasOwnProperty,Rt=o.unstable_scheduleCallback,Mt=o.unstable_cancelCallback,Ot=o.unstable_shouldYield,zt=o.unstable_requestPaint,dt=o.unstable_now,_t=o.unstable_getCurrentPriorityLevel,Pt=o.unstable_ImmediatePriority,V=o.unstable_UserBlockingPriority,mt=o.unstable_NormalPriority,pt=o.unstable_LowPriority,It=o.unstable_IdlePriority,wt=o.log,Ft=o.unstable_setDisableYieldValue,te=null,ae=null;function At(e){if(typeof wt=="function"&&Ft(e),ae&&typeof ae.setStrictMode=="function")try{ae.setStrictMode(te,e)}catch{}}var Yt=Math.clz32?Math.clz32:Ve,me=Math.log,Xt=Math.LN2;function Ve(e){return e>>>=0,e===0?32:31-(me(e)/Xt|0)|0}var dn=256,Ti=262144,vs=4194304;function oa(e){var i=e&42;if(i!==0)return i;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function oo(e,i,r){var l=e.pendingLanes;if(l===0)return 0;var f=0,h=e.suspendedLanes,M=e.pingedLanes;e=e.warmLanes;var w=l&134217727;return w!==0?(l=w&~h,l!==0?f=oa(l):(M&=w,M!==0?f=oa(M):r||(r=w&~e,r!==0&&(f=oa(r))))):(w=l&~h,w!==0?f=oa(w):M!==0?f=oa(M):r||(r=l&~e,r!==0&&(f=oa(r)))),f===0?0:i!==0&&i!==f&&(i&h)===0&&(h=f&-f,r=i&-i,h>=r||h===32&&(r&4194048)!==0)?i:f}function yr(e,i){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&i)===0}function Ul(e,i){(i&8)!==0&&(i|=i&32);var r=e.entangledLanes;if(r!==0)for(e=e.entanglements,r&=i;0<r;){var l=31-Yt(r),f=1<<l;i|=e[l],r&=~f}return i}function Wa(e,i){switch(e){case 1:case 2:case 4:case 8:case 64:return i+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function lo(){var e=vs;return vs<<=1,(vs&62914560)===0&&(vs=4194304),e}function uo(e){for(var i=[],r=0;31>r;r++)i.push(e);return i}function Mr(e,i){e.pendingLanes|=i,i!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function co(e,i,r,l,f,h){var M=e.pendingLanes;e.pendingLanes=r,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=r,e.entangledLanes&=r,e.errorRecoveryDisabledLanes&=r,e.shellSuspendCounter=0;var w=e.entanglements,B=e.expirationTimes,$=e.hiddenUpdates;for(r=M&~r;0<r;){var ut=31-Yt(r),xt=1<<ut;w[ut]=0,B[ut]=-1;var Z=$[ut];if(Z!==null)for($[ut]=null,ut=0;ut<Z.length;ut++){var ot=Z[ut];ot!==null&&(ot.lane&=-536870913)}r&=~xt}l!==0&&Ll(e,l,0),h!==0&&f===0&&e.tag!==0&&(e.suspendedLanes|=h&~(M&~i))}function Ll(e,i,r){e.pendingLanes|=i,e.suspendedLanes&=~i;var l=31-Yt(i);e.entangledLanes|=i,e.entanglements[l]=e.entanglements[l]|1073741824|r&261930}function Ol(e,i){var r=e.entangledLanes|=i;for(e=e.entanglements;r;){var l=31-Yt(r),f=1<<l;f&i|e[l]&i&&(e[l]|=i),r&=~f}}function Er(e,i){var r=i&-i;return r=(r&42)!==0?1:Pl(r),(r&(e.suspendedLanes|i))!==0?0:r}function Pl(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function fo(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Il(){var e=kt.p;return e!==0?e:(e=window.event,e===void 0?32:US(e.type))}function fc(e,i){var r=kt.p;try{return kt.p=e,i()}finally{kt.p=r}}var la=Math.random().toString(36).slice(2),Ln="__reactFiber$"+la,Xn="__reactProps$"+la,N="__reactContainer$"+la,q="__reactEvents$"+la,ft="__reactListeners$"+la,at="__reactHandles$"+la,st="__reactResources$"+la,Ut="__reactMarker$"+la,Wt="__reactLoad$"+la;function Lt(e){delete e[Ln],delete e[Xn],delete e[ft],delete e[at]}function Gt(e){var i;if(i=e[Ln])return i;for(var r=e.parentNode;r;){if(i=r[N]||r[Ln]){if(r=i.alternate,i.child!==null||r!==null&&r.child!==null)for(e=dS(e);e!==null;){if(r=e[Ln])return r;e=dS(e)}return i}e=r,r=e.parentNode}return null}function Zt(e){if(e=e[Ln]||e[N]){var i=e.tag;if(i===5||i===6||i===13||i===31||i===26||i===27||i===3)return e}return null}function le(e){var i=e.tag;if(i===5||i===26||i===27||i===6)return e.stateNode;throw Error(a(33))}function _e(e){var i=e[st];return i||(i=e[st]={hoistableStyles:new Map,hoistableScripts:new Map}),i}function Bt(e){e[Ut]=!0}function Te(e){e[Wt]=void 0}var hn=new Set,je={};function Le(e,i){pn(e,i),pn(e+"Capture",i)}function pn(e,i){for(je[e]=i,e=0;e<i.length;e++)hn.add(i[e])}var Qt=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),zn={},ze={};function Ya(e){return it.call(ze,e)?!0:it.call(zn,e)?!1:Qt.test(e)?ze[e]=!0:(zn[e]=!0,!1)}var ce=!1;function xs(){var e=ce;return ce=!1,e}function bi(e,i,r){if(Ya(i))if(r===null)e.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":e.removeAttribute(i);return;case"boolean":var l=i.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){e.removeAttribute(i);return}}e.setAttribute(i,r)}}function Xi(e,i,r){if(r===null)e.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(i);return}e.setAttribute(i,r)}}function ge(e,i,r,l){if(l===null)e.removeAttribute(r);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(r);return}e.setAttributeNS(i,r,l)}}function ke(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ci(e){var i=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function un(e,i,r){var l=Object.getOwnPropertyDescriptor(e.constructor.prototype,i);if(!e.hasOwnProperty(i)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var f=l.get,h=l.set;return Object.defineProperty(e,i,{configurable:!0,get:function(){return f.call(this)},set:function(M){r=""+M,h.call(this,M)}}),Object.defineProperty(e,i,{enumerable:l.enumerable}),{getValue:function(){return r},setValue:function(M){r=""+M},stopTracking:function(){e._valueTracker=null,delete e[i]}}}}function xn(e){if(!e._valueTracker){var i=ci(e)?"checked":"value";e._valueTracker=un(e,i,""+e[i])}}function qi(e){if(!e)return!1;var i=e._valueTracker;if(!i)return!0;var r=i.getValue(),l="";return e&&(l=ci(e)?e.checked?"true":"false":e.value),e=l,e!==r?(i.setValue(e),!0):!1}var dc=/[\n"\\]/g;function Wi(e){return e.replace(dc,function(i){return"\\"+i.charCodeAt(0).toString(16)+" "})}function Bd(e,i,r,l,f,h,M,w){e.name="",M!=null&&typeof M!="function"&&typeof M!="symbol"&&typeof M!="boolean"?e.type=M:e.removeAttribute("type"),i!=null?M==="number"?(i===0&&e.value===""||e.value!=i)&&(e.value=""+ke(i)):e.value!==""+ke(i)&&(e.value=""+ke(i)):M!=="submit"&&M!=="reset"||e.removeAttribute("value"),i!=null?M==="number"&&e.value==i?Hd(e,ke(e.value)):Hd(e,ke(i)):r!=null?Hd(e,ke(r)):l!=null&&e.removeAttribute("value"),f==null&&h!=null&&(e.defaultChecked=!!h),f!=null&&(e.checked=f&&typeof f!="function"&&typeof f!="symbol"),w!=null&&typeof w!="function"&&typeof w!="symbol"&&typeof w!="boolean"?e.name=""+ke(w):e.removeAttribute("name")}function F_(e,i,r,l,f,h,M,w){if(h!=null&&typeof h!="function"&&typeof h!="symbol"&&typeof h!="boolean"&&(e.type=h),i!=null||r!=null){if(!(h!=="submit"&&h!=="reset"||i!=null)){xn(e);return}r=r!=null?""+ke(r):"",i=i!=null?""+ke(i):r,w||i===e.value||(e.value=i),e.defaultValue=i}l=l??f,l=typeof l!="function"&&typeof l!="symbol"&&!!l,e.checked=w?e.checked:!!l,e.defaultChecked=!!l,M!=null&&typeof M!="function"&&typeof M!="symbol"&&typeof M!="boolean"&&(e.name=M),xn(e)}function Hd(e,i){e.defaultValue!==""+i&&(e.defaultValue=""+i)}function ho(e,i,r,l){if(e=e.options,i){i={};for(var f=0;f<r.length;f++)i["$"+r[f]]=!0;for(r=0;r<e.length;r++)f=i.hasOwnProperty("$"+e[r].value),e[r].selected!==f&&(e[r].selected=f),f&&l&&(e[r].defaultSelected=!0)}else{for(r=""+ke(r),i=null,f=0;f<e.length;f++){if(e[f].value===r){e[f].selected=!0,l&&(e[f].defaultSelected=!0);return}i!==null||e[f].disabled||(i=e[f])}i!==null&&(i.selected=!0)}}function z_(e,i,r){if(i!=null&&(i=""+ke(i),i!==e.value&&(e.value=i),r==null)){e.defaultValue!==i&&(e.defaultValue=i);return}e.defaultValue=r!=null?""+ke(r):""}function B_(e,i,r,l){if(i==null){if(l!=null){if(r!=null)throw Error(a(92));if($t(l)){if(1<l.length)throw Error(a(93));l=l[0]}r=l}r==null&&(r=""),i=r}r=ke(i),e.defaultValue=r,l=e.textContent,l===r&&l!==""&&l!==null&&(e.value=l),xn(e)}function po(e,i){if(i){var r=e.firstChild;if(r&&r===e.lastChild&&r.nodeType===3){r.nodeValue=i;return}}e.textContent=i}var hT=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function H_(e,i,r){var l=i.indexOf("--")===0;r==null||typeof r=="boolean"||r===""?l?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="":l?e.setProperty(i,r):typeof r!="number"||r===0||hT.has(i)?i==="float"?e.cssFloat=r:e[i]=(""+r).trim():e[i]=r+"px"}function G_(e,i,r){if(i!=null&&typeof i!="object")throw Error(a(62));if(e=e.style,r!=null){for(var l in r)!r.hasOwnProperty(l)||i!=null&&i.hasOwnProperty(l)||(l.indexOf("--")===0?e.setProperty(l,""):l==="float"?e.cssFloat="":e[l]="",ce=!0);for(var f in i)l=i[f],i.hasOwnProperty(f)&&r[f]!==l&&(H_(e,f,l),ce=!0)}else for(var h in i)i.hasOwnProperty(h)&&H_(e,h,i[h])}function Gd(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var pT=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),mT=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function hc(e){return mT.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function ya(){}var Vd=null;function kd(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var mo=null,_o=null;function V_(e){var i=Zt(e);if(i&&(e=i.stateNode)){var r=e[Xn]||null;t:switch(e=i.stateNode,i.type){case"input":if(Bd(e,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name),i=r.name,r.type==="radio"&&i!=null){for(r=e;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll('input[name="'+Wi(""+i)+'"][type="radio"]'),i=0;i<r.length;i++){var l=r[i];if(l!==e&&l.form===e.form){var f=l[Xn]||null;if(!f)throw Error(a(90));Bd(l,f.value,f.defaultValue,f.defaultValue,f.checked,f.defaultChecked,f.type,f.name)}}for(i=0;i<r.length;i++)l=r[i],l.form===e.form&&qi(l)}break t;case"textarea":z_(e,r.value,r.defaultValue);break t;case"select":i=r.value,i!=null&&ho(e,!!r.multiple,i,!1)}}}var Xd=!1;function k_(e,i,r){if(Xd)return e(i,r);Xd=!0;try{var l=e(i);return l}finally{if(Xd=!1,(mo!==null||_o!==null)&&(pf(),mo&&(i=mo,e=_o,_o=mo=null,V_(i),e)))for(i=0;i<e.length;i++)V_(e[i])}}function Fl(e,i){var r=e.stateNode;if(r===null)return null;var l=r[Xn]||null;if(l===null)return null;r=l[i];t:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(e=e.type,l=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!l;break t;default:e=!1}if(e)return null;if(r&&typeof r!="function")throw Error(a(231,i,typeof r));return r}var ja=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),qd=!1;if(ja)try{var zl={};Object.defineProperty(zl,"passive",{get:function(){qd=!0}}),window.addEventListener("test",zl,zl),window.removeEventListener("test",zl,zl)}catch{qd=!1}var Tr=null,Wd=null,pc=null;function X_(){if(pc)return pc;var e,i=Wd,r=i.length,l,f="value"in Tr?Tr.value:Tr.textContent,h=f.length;for(e=0;e<r&&i[e]===f[e];e++);var M=r-e;for(l=1;l<=M&&i[r-l]===f[h-l];l++);return pc=f.slice(e,1<l?1-l:void 0)}function mc(e){var i=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&i===13&&(e=13)):e=i,e===10&&(e=13),32<=e||e===13?e:0}function _c(){return!0}function q_(){return!1}function ai(e){function i(r,l,f,h,M){this._reactName=r,this._targetInst=f,this.type=l,this.nativeEvent=h,this.target=M,this.currentTarget=null;for(var w in e)e.hasOwnProperty(w)&&(r=e[w],this[w]=r?r(h):h[w]);return this.isDefaultPrevented=(h.defaultPrevented!=null?h.defaultPrevented:h.returnValue===!1)?_c:q_,this.isPropagationStopped=q_,this}return b(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=_c)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=_c)},persist:function(){},isPersistent:_c}),i}var br={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},gc=ai(br),Bl=b({},br,{view:0,detail:0}),_T=ai(Bl),Yd,jd,Hl,vc=b({},Bl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Kd,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Hl&&(Hl&&e.type==="mousemove"?(Yd=e.screenX-Hl.screenX,jd=e.screenY-Hl.screenY):jd=Yd=0,Hl=e),Yd)},movementY:function(e){return"movementY"in e?e.movementY:jd}}),W_=ai(vc),gT=b({},vc,{dataTransfer:0}),vT=ai(gT),xT=b({},Bl,{relatedTarget:0}),Zd=ai(xT),ST=b({},br,{animationName:0,elapsedTime:0,pseudoElement:0}),yT=ai(ST),MT=b({},br,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),ET=ai(MT),TT=b({},br,{data:0}),Y_=ai(TT),bT={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},AT={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},RT={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function CT(e){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(e):(e=RT[e])?!!i[e]:!1}function Kd(){return CT}var wT=b({},Bl,{key:function(e){if(e.key){var i=bT[e.key]||e.key;if(i!=="Unidentified")return i}return e.type==="keypress"?(e=mc(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?AT[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Kd,charCode:function(e){return e.type==="keypress"?mc(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?mc(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),NT=ai(wT),DT=b({},vc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),j_=ai(DT),UT=b({},br,{submitter:0}),LT=ai(UT),OT=b({},Bl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Kd}),PT=ai(OT),IT=b({},br,{propertyName:0,elapsedTime:0,pseudoElement:0}),FT=ai(IT),zT=b({},vc,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),BT=ai(zT),HT=b({},br,{newState:0,oldState:0,source:0}),GT=ai(HT),VT=[9,13,27,32],Qd=ja&&"CompositionEvent"in window,Gl=null;ja&&"documentMode"in document&&(Gl=document.documentMode);var kT=ja&&"TextEvent"in window&&!Gl,Z_=ja&&(!Qd||Gl&&8<Gl&&11>=Gl),K_=" ",Q_=!1;function J_(e,i){switch(e){case"keyup":return VT.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function $_(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var go=!1;function XT(e,i){switch(e){case"compositionend":return $_(i);case"keypress":return i.which!==32?null:(Q_=!0,K_);case"textInput":return e=i.data,e===K_&&Q_?null:e;default:return null}}function qT(e,i){if(go)return e==="compositionend"||!Qd&&J_(e,i)?(e=X_(),pc=Wd=Tr=null,go=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Z_&&i.locale!=="ko"?null:i.data;default:return null}}var WT={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function tg(e){var i=e&&e.nodeName&&e.nodeName.toLowerCase();return i==="input"?!!WT[e.type]:i==="textarea"}function eg(e,i,r,l){mo?_o?_o.push(l):_o=[l]:mo=l,i=Sf(i,"onChange"),0<i.length&&(r=new gc("onChange","change",null,r,l),e.push({event:r,listeners:i}))}var Vl=null,kl=null;function YT(e){Vx(e,0)}function xc(e){var i=le(e);if(qi(i))return e}function ng(e,i){if(e==="change")return i}var ig=!1;if(ja){var Jd;if(ja){var $d="oninput"in document;if(!$d){var ag=document.createElement("div");ag.setAttribute("oninput","return;"),$d=typeof ag.oninput=="function"}Jd=$d}else Jd=!1;ig=Jd&&(!document.documentMode||9<document.documentMode)}function rg(){Vl&&(Vl.detachEvent("onpropertychange",sg),kl=Vl=null)}function sg(e){if(e.propertyName==="value"&&xc(kl)){var i=[];eg(i,kl,e,kd(e)),k_(YT,i)}}function jT(e,i,r){e==="focusin"?(rg(),Vl=i,kl=r,Vl.attachEvent("onpropertychange",sg)):e==="focusout"&&rg()}function ZT(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return xc(kl)}function KT(e,i){if(e==="click")return xc(i)}function QT(e,i){if(e==="input"||e==="change")return xc(i)}function JT(e,i){return e===i&&(e!==0||1/e===1/i)||e!==e&&i!==i}var Ai=typeof Object.is=="function"?Object.is:JT;function Xl(e,i){if(Ai(e,i))return!0;if(typeof e!="object"||e===null||typeof i!="object"||i===null)return!1;var r=Object.keys(e),l=Object.keys(i);if(r.length!==l.length)return!1;for(l=0;l<r.length;l++){var f=r[l];if(!it.call(i,f)||!Ai(e[f],i[f]))return!1}return!0}function th(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function og(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function lg(e,i){var r=og(e);e=0;for(var l;r;){if(r.nodeType===3){if(l=e+r.textContent.length,e<=i&&l>=i)return{node:r,offset:i-e};e=l}t:{for(;r;){if(r.nextSibling){r=r.nextSibling;break t}r=r.parentNode}r=void 0}r=og(r)}}function ug(e,i){return e&&i?e===i?!0:e&&e.nodeType===3?!1:i&&i.nodeType===3?ug(e,i.parentNode):"contains"in e?e.contains(i):e.compareDocumentPosition?!!(e.compareDocumentPosition(i)&16):!1:!1}function cg(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var i=th(e.document);i instanceof e.HTMLIFrameElement;){try{var r=typeof i.contentWindow.location.href=="string"}catch{r=!1}if(r)e=i.contentWindow;else break;i=th(e.document)}return i}function eh(e){var i=e&&e.nodeName&&e.nodeName.toLowerCase();return i&&(i==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||i==="textarea"||e.contentEditable==="true")}var $T=ja&&"documentMode"in document&&11>=document.documentMode,vo=null,nh=null,ql=null,ih=!1;function fg(e,i,r){var l=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;ih||vo==null||vo!==th(l)||(l=vo,"selectionStart"in l&&eh(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),ql&&Xl(ql,l)||(ql=l,l=Sf(nh,"onSelect"),0<l.length&&(i=new gc("onSelect","select",null,i,r),e.push({event:i,listeners:l}),i.target=vo)))}function Ss(e,i){var r={};return r[e.toLowerCase()]=i.toLowerCase(),r["Webkit"+e]="webkit"+i,r["Moz"+e]="moz"+i,r}var xo={animationend:Ss("Animation","AnimationEnd"),animationiteration:Ss("Animation","AnimationIteration"),animationstart:Ss("Animation","AnimationStart"),transitionrun:Ss("Transition","TransitionRun"),transitionstart:Ss("Transition","TransitionStart"),transitioncancel:Ss("Transition","TransitionCancel"),transitionend:Ss("Transition","TransitionEnd")},ah={},dg={};ja&&(dg=document.createElement("div").style,"AnimationEvent"in window||(delete xo.animationend.animation,delete xo.animationiteration.animation,delete xo.animationstart.animation),"TransitionEvent"in window||delete xo.transitionend.transition);function ys(e){if(ah[e])return ah[e];if(!xo[e])return e;var i=xo[e],r;for(r in i)if(i.hasOwnProperty(r)&&r in dg)return ah[e]=i[r];return e}var hg=ys("animationend"),pg=ys("animationiteration"),mg=ys("animationstart"),t1=ys("transitionrun"),e1=ys("transitionstart"),n1=ys("transitioncancel"),_g=ys("transitionend"),gg=new Map,rh="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");rh.push("scrollEnd");function ua(e,i){gg.set(e,i),Le(i,[e])}var i1=0;function Za(e,i){if(e.name!=null&&e.name!=="auto")return e.name;if(i.autoName!==null)return i.autoName;e=ha.identifierPrefix;var r=i1++;return e="_"+e+"t_"+r.toString(32)+"_",i.autoName=e}function vg(e){if(e==null||typeof e=="string")return e;var i=null,r=Bo;if(r!==null)for(var l=0;l<r.length;l++){var f=e[r[l]];if(f!=null){if(f==="none")return"none";i=i==null?f:i+(" "+f)}}return i??e.default}function Ka(e,i){return e=vg(e),i=vg(i),i==null?e==="auto"?null:e:i==="auto"?null:i}var Sc=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var i=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(i))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Yi=[],So=0,sh=0;function yc(){for(var e=So,i=sh=So=0;i<e;){var r=Yi[i];Yi[i++]=null;var l=Yi[i];Yi[i++]=null;var f=Yi[i];Yi[i++]=null;var h=Yi[i];if(Yi[i++]=null,l!==null&&f!==null){var M=l.pending;M===null?f.next=f:(f.next=M.next,M.next=f),l.pending=f}h!==0&&xg(r,f,h)}}function Mc(e,i,r,l){Yi[So++]=e,Yi[So++]=i,Yi[So++]=r,Yi[So++]=l,sh|=l,e.lanes|=l,e=e.alternate,e!==null&&(e.lanes|=l)}function oh(e,i,r,l){return Mc(e,i,r,l),Ec(e)}function Ms(e,i){return Mc(e,null,null,i),Ec(e)}function xg(e,i,r){e.lanes|=r;var l=e.alternate;l!==null&&(l.lanes|=r);for(var f=!1,h=e.return;h!==null;)h.childLanes|=r,l=h.alternate,l!==null&&(l.childLanes|=r),h.tag===22&&(e=h.stateNode,e===null||e._visibility&1||(f=!0)),e=h,h=h.return;return e.tag===3?(h=e.stateNode,f&&i!==null&&(f=31-Yt(r),e=h.hiddenUpdates,l=e[f],l===null?e[f]=[i]:l.push(i),i.lane=r|536870912),h):null}function Ec(e){if(50<hu)throw hu=0,hf=null,Error(a(185));for(var i=e.return;i!==null;)e=i,i=e.return;return e.tag===3?e.stateNode:null}var yo={};function a1(e,i,r,l){this.tag=e,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function fi(e,i,r,l){return new a1(e,i,r,l)}function lh(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Qa(e,i){var r=e.alternate;return r===null?(r=fi(e.tag,i,e.key,e.mode),r.elementType=e.elementType,r.type=e.type,r.stateNode=e.stateNode,r.alternate=e,e.alternate=r):(r.pendingProps=i,r.type=e.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=e.flags&1206910976,r.childLanes=e.childLanes,r.lanes=e.lanes,r.child=e.child,r.memoizedProps=e.memoizedProps,r.memoizedState=e.memoizedState,r.updateQueue=e.updateQueue,i=e.dependencies,r.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},r.sibling=e.sibling,r.index=e.index,r.ref=e.ref,r.refCleanup=e.refCleanup,r}function Sg(e,i){e.flags&=1206910978;var r=e.alternate;return r===null?(e.childLanes=0,e.lanes=i,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=r.childLanes,e.lanes=r.lanes,e.child=r.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=r.memoizedProps,e.memoizedState=r.memoizedState,e.updateQueue=r.updateQueue,e.type=r.type,i=r.dependencies,e.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),e}function Tc(e,i,r,l,f,h){var M=0;if(l=e,typeof l=="function")lh(l)&&(M=1);else if(typeof l=="string")M=Ub(e,r,Ct.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(l){case yt:return e=fi(31,r,i,f),e.elementType=yt,e.lanes=h,e;case Y:return Es(r.children,f,h,i);case Q:M=8,f|=24;break;case rt:return e=fi(12,r,i,f|2),e.elementType=rt,e.lanes=h,e;case X:return e=fi(13,r,i,f),e.elementType=X,e.lanes=h,e;case lt:return e=fi(19,r,i,f),e.elementType=lt,e.lanes=h,e;case Ht:case U:return e=f|32,e=fi(30,r,i,e),e.elementType=U,e.lanes=h,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof l=="object"&&l!==null)switch(l.$$typeof){case tt:M=10;break t;case G:M=9;break t;case k:M=11;break t;case et:M=14;break t;case ct:M=16,l=null;break t}M=29,r=Error(a(130,e===null?"null":typeof e,"")),l=null}return i=fi(M,r,i,f),i.elementType=e,i.type=l,i.lanes=h,i}function Es(e,i,r,l){return e=fi(7,e,l,i),e.lanes=r,e}function uh(e,i,r){return e=fi(6,e,null,i),e.lanes=r,e}function yg(e){var i=fi(18,null,null,0);return i.stateNode=e,i}function ch(e,i,r){return i=fi(4,e.children!==null?e.children:[],e.key,i),i.lanes=r,i.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},i}var Mg=new WeakMap;function ji(e,i){if(typeof e=="object"&&e!==null){var r=Mg.get(e);return r!==void 0?r:(i={value:e,source:i,stack:R(i)},Mg.set(e,i),i)}return{value:e,source:i,stack:R(i)}}var Mo=[],Eo=0,bc=null,Wl=0,Zi=[],Ki=0,Ar=null,Ma=1,Ea="";function Ja(e,i){Mo[Eo++]=Wl,Mo[Eo++]=bc,bc=e,Wl=i}function Eg(e,i,r){Zi[Ki++]=Ma,Zi[Ki++]=Ea,Zi[Ki++]=Ar,Ar=e;var l=Ma;e=Ea;var f=32-Yt(l)-1;l&=~(1<<f),r+=1;var h=32-Yt(i)+f;if(30<h){var M=f-f%5;h=(l&(1<<M)-1).toString(32),l>>=M,f-=M,Ma=1<<32-Yt(i)+f|r<<f|l,Ea=h+e}else Ma=1<<h|r<<f|l,Ea=e}function Ac(e){e.return!==null&&(Ja(e,1),Eg(e,1,0))}function fh(e){for(;e===bc;)bc=Mo[--Eo],Mo[Eo]=null,Wl=Mo[--Eo],Mo[Eo]=null;for(;e===Ar;)Ar=Zi[--Ki],Zi[Ki]=null,Ea=Zi[--Ki],Zi[Ki]=null,Ma=Zi[--Ki],Zi[Ki]=null}function Tg(e,i){Zi[Ki++]=Ma,Zi[Ki++]=Ea,Zi[Ki++]=Ar,Ma=i.id,Ea=i.overflow,Ar=e}var Bn=null,on=null,be=!1,Rr=null,Qi=!1,dh=Error(a(519));function Cr(e){var i=Error(a(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Yl(ji(i,e)),dh}function bg(e){var i=e.stateNode,r=e.type,l=e.memoizedProps;switch(i[Ln]=e,i[Xn]=l,r){case"dialog":Ne("cancel",i),Ne("close",i);break;case"iframe":case"object":case"embed":Ne("load",i);break;case"video":case"audio":for(r=0;r<mu.length;r++)Ne(mu[r],i);break;case"source":Ne("error",i);break;case"img":case"image":case"link":Ne("error",i),Ne("load",i);break;case"details":Ne("toggle",i);break;case"input":Ne("invalid",i),F_(i,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":Ne("invalid",i);break;case"textarea":Ne("invalid",i),B_(i,l.value,l.defaultValue,l.children)}r=l.children,typeof r!="string"&&typeof r!="number"&&typeof r!="bigint"||i.textContent===""+r||l.suppressHydrationWarning===!0||Wx(i.textContent,r)?(l.popover!=null&&(Ne("beforetoggle",i),Ne("toggle",i)),l.onScroll!=null&&Ne("scroll",i),l.onScrollEnd!=null&&Ne("scrollend",i),l.onClick!=null&&(i.onclick=ya),i=!0):i=!1,i||Cr(e,!0)}function Rc(e){for(Bn=e.return;Bn;)switch(Bn.tag){case 5:case 31:case 13:Qi=!1;return;case 27:case 3:Qi=!0;return;default:Bn=Bn.return}}function To(e){if(e!==Bn)return!1;if(!be)return Rc(e),be=!0,!1;var i=e.tag,r;if((r=i!==3&&i!==27)&&((r=i===5)&&(r=e.type,r=!(r!=="form"&&r!=="button")||Vp(e.type,e.memoizedProps)),r=!r),r&&on&&Cr(e),Rc(e),i===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(a(317));on=fS(e)}else if(i===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(a(317));on=fS(e)}else i===27?(i=on,Xr(e.type)?(e=Qp,Qp=null,on=e):on=i):on=Bn?$i(e.stateNode.nextSibling):null;return!0}function Ts(){on=Bn=null,be=!1}function hh(){var e=Rr;return e!==null&&(pi===null?pi=e:pi.push.apply(pi,e),Rr=null),e}function Yl(e){Rr===null?Rr=[e]:Rr.push(e)}var ph=He(null),bs=null,$a=null;function wr(e,i,r){se(ph,i._currentValue),i._currentValue=r}function tr(e){e._currentValue=ph.current,Fe(ph)}function Cc(e,i,r){for(;e!==null;){var l=e.alternate;if((e.childLanes&i)!==i?(e.childLanes|=i,l!==null&&(l.childLanes|=i)):l!==null&&(l.childLanes&i)!==i&&(l.childLanes|=i),e===r)break;e=e.return}}function mh(e,i,r,l){var f=e.child;for(f!==null&&(f.return=e);f!==null;){var h=f.dependencies;if(h!==null){var M=f.child;h=h.firstContext;t:for(;h!==null;){var w=h;h=f;for(var B=0;B<i.length;B++)if(w.context===i[B]){h.lanes|=r,w=h.alternate,w!==null&&(w.lanes|=r),Cc(h.return,r,e),l||(M=null);break t}h=w.next}}else if(f.tag===18){if(M=f.return,M===null)throw Error(a(341));M.lanes|=r,h=M.alternate,h!==null&&(h.lanes|=r),Cc(M,r,e),M=null}else f.tag===13&&f.memoizedState!==null&&f.memoizedState.dehydrated===null?(f.lanes|=r,M=f.alternate,M!==null&&(M.lanes|=r),Cc(f.return,r,e),M=f.child,M=M!==null?M.sibling:null):M=f.child;if(M!==null)M.return=f;else for(M=f;M!==null;){if(M===e){M=null;break}if(f=M.sibling,f!==null){f.return=M.return,M=f;break}M=M.return}f=M}}function As(e,i,r,l){e=null;for(var f=i,h=!1;f!==null;){if(!h){if((f.flags&524288)!==0)h=!0;else if((f.flags&262144)!==0)break}if(f.tag===10){var M=f.alternate;if(M===null)throw Error(a(387));if(M=M.memoizedProps,M!==null){var w=f.type;Ai(f.pendingProps.value,M.value)||(e!==null?e.push(w):e=[w])}}else if(f===Ae.current){if(M=f.alternate,M===null)throw Error(a(387));M.memoizedState.memoizedState!==f.memoizedState.memoizedState&&(e!==null?e.push(Zo):e=[Zo])}f=f.return}return e!==null&&mh(i,e,r,l),i.flags|=262144,e!==null}function wc(e){for(e=e.firstContext;e!==null;){if(!Ai(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Rs(e){bs=e,$a=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function qn(e){return Ag(bs,e)}function Nc(e,i){return bs===null&&Rs(e),Ag(e,i)}function Ag(e,i){var r=i._currentValue;if(i={context:i,memoizedValue:r,next:null},$a===null){if(e===null)throw Error(a(308));$a=i,e.dependencies={lanes:0,firstContext:i},e.flags|=524288}else $a=$a.next=i;return r}var r1=typeof AbortController<"u"?AbortController:function(){var e=[],i=this.signal={aborted:!1,addEventListener:function(r,l){e.push(l)}};this.abort=function(){i.aborted=!0,e.forEach(function(r){return r()})}},s1=o.unstable_scheduleCallback,o1=o.unstable_NormalPriority,An={$$typeof:tt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function _h(){return{controller:new r1,data:new Map,refCount:0}}function jl(e){e.refCount--,e.refCount===0&&s1(o1,function(){e.controller.abort()})}function Rg(e,i){if((e.pendingLanes&4194048)!==0){var r=e.transitionTypes;for(r===null&&(r=e.transitionTypes=[]),e=0;e<i.length;e++){var l=i[e];r.indexOf(l)===-1&&r.push(l)}}}var Zl=null;function l1(e){var i=e.transitionTypes;return e.transitionTypes=null,i}var Kl=null,gh=0,Cs=0,bo=null;function u1(e,i){if(Kl===null){var r=Kl=[];gh=0,Cs=Lp(),bo={status:"pending",value:void 0,then:function(l){r.push(l)}}}return gh++,i.then(Cg,Cg),i}function Cg(){if(--gh===0&&(Zl=null,Kl!==null)){bo!==null&&(bo.status="fulfilled");var e=Kl;Kl=null,Cs=0,bo=null;for(var i=0;i<e.length;i++)(0,e[i])()}}function c1(e,i){var r=[],l={status:"pending",value:null,reason:null,then:function(f){r.push(f)}};return e.then(function(){l.status="fulfilled",l.value=i;for(var f=0;f<r.length;f++)(0,r[f])(i)},function(f){for(l.status="rejected",l.reason=f,f=0;f<r.length;f++)(0,r[f])(void 0)}),l}var wg=Tt.S;Tt.S=function(e,i){if(yx=dt(),typeof i=="object"&&i!==null&&typeof i.then=="function"&&u1(e,i),Zl!==null)for(var r=ko;r!==null;)Rg(r,Zl),r=r.next;if(r=e.types,r!==null){for(var l=ko;l!==null;)Rg(l,r),l=l.next;if(Cs!==0){l=Zl,l===null&&(l=Zl=[]);for(var f=0;f<r.length;f++){var h=r[f];l.indexOf(h)===-1&&l.push(h)}}}wg!==null&&wg(e,i)};var ws=He(null);function vh(){var e=ws.current;return e!==null?e:nn.pooledCache}function Dc(e,i){i===null?se(ws,ws.current):se(ws,i.pool)}function Ng(){var e=vh();return e===null?null:{parent:An._currentValue,pool:e}}var Ao=Error(a(460)),xh=Error(a(474)),Uc=Error(a(542)),Lc={then:function(){}};function Dg(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Ug(e,i,r){switch(r=e[r],r===void 0?e.push(i):r!==i&&(i.then(ya,ya),i=r),i.status){case"fulfilled":return i.value;case"rejected":throw e=i.reason,Og(e),e===void 0&&!("reason"in i)?Error(a(600)):e;default:if(typeof i.status=="string")i.then(ya,ya);else{if(e=nn,e!==null&&100<e.shellSuspendCounter)throw Error(a(482));e=i,e.status="pending",e.then(function(l){if(i.status==="pending"){var f=i;f.status="fulfilled",f.value=l}},function(l){if(i.status==="pending"){var f=i;f.status="rejected",f.reason=l}})}switch(i.status){case"fulfilled":return i.value;case"rejected":throw e=i.reason,Og(e),e}throw Ds=i,Ao}}function Ns(e){try{var i=e._init;return i(e._payload)}catch(r){throw r!==null&&typeof r=="object"&&typeof r.then=="function"?(Ds=r,Ao):r}}var Ds=null;function Lg(){if(Ds===null)throw Error(a(459));var e=Ds;return Ds=null,e}function Og(e){if(e===Ao||e===Uc)throw Error(a(483))}var Ro=null,Ql=0;function Oc(e){var i=Ql;return Ql+=1,Ro===null&&(Ro=[]),Ug(Ro,e,i)}function Nr(e,i){i=i.props.ref,e.ref=i!==void 0?i:null}function Pc(e,i){throw i.$$typeof===C?Error(a(525)):(e=Object.prototype.toString.call(i),Error(a(31,e==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":e)))}function Pg(e){function i(J,W){if(e){var nt=J.deletions;nt===null?(J.deletions=[W],J.flags|=16):nt.push(W)}}function r(J,W){if(!e)return null;for(;W!==null;)i(J,W),W=W.sibling;return null}function l(J){for(var W=new Map;J!==null;)J.key===null?W.set(J.index,J):W.set(J.key,J),J=J.sibling;return W}function f(J,W){return J=Qa(J,W),J.index=0,J.sibling=null,J}function h(J,W,nt){return J.index=nt,e?(nt=J.alternate,nt!==null?(nt=nt.index,nt<W?(J.flags|=2,W):nt):(J.flags|=134217730,W)):(J.flags|=1048576,W)}function M(J){return e&&J.alternate===null&&(J.flags|=134217730),J}function w(J,W,nt,gt){return W===null||W.tag!==6?(W=uh(nt,J.mode,gt),W.return=J,W):(W=f(W,nt),W.return=J,W)}function B(J,W,nt,gt){var jt=nt.type;return jt===Y?(J=ut(J,W,nt.props.children,gt,nt.key),Nr(J,nt),J):W!==null&&(W.elementType===jt||typeof jt=="object"&&jt!==null&&jt.$$typeof===ct&&Ns(jt)===W.type)?(W=f(W,nt.props),Nr(W,nt),W.return=J,W):(W=Tc(nt.type,nt.key,nt.props,null,J.mode,gt),Nr(W,nt),W.return=J,W)}function $(J,W,nt,gt){return W===null||W.tag!==4||W.stateNode.containerInfo!==nt.containerInfo||W.stateNode.implementation!==nt.implementation?(W=ch(nt,J.mode,gt),W.return=J,W):(W=f(W,nt.children||[]),W.return=J,W)}function ut(J,W,nt,gt,jt){return W===null||W.tag!==7?(W=Es(nt,J.mode,gt,jt),W.return=J,W):(W=f(W,nt),W.return=J,W)}function xt(J,W,nt){if(typeof W=="string"&&W!==""||typeof W=="number"||typeof W=="bigint")return W=uh(""+W,J.mode,nt),W.return=J,W;if(typeof W=="object"&&W!==null){switch(W.$$typeof){case H:return nt=Tc(W.type,W.key,W.props,null,J.mode,nt),Nr(nt,W),nt.return=J,nt;case z:return W=ch(W,J.mode,nt),W.return=J,W;case ct:return W=Ns(W),xt(J,W,nt)}if($t(W)||Et(W))return W=Es(W,J.mode,nt,null),W.return=J,W;if(typeof W.then=="function")return xt(J,Oc(W),nt);if(W.$$typeof===tt)return xt(J,Nc(J,W),nt);Pc(J,W)}return null}function Z(J,W,nt,gt){var jt=W!==null?W.key:null;if(typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint")return jt!==null?null:w(J,W,""+nt,gt);if(typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case H:return nt.key===jt?B(J,W,nt,gt):null;case z:return nt.key===jt?$(J,W,nt,gt):null;case ct:return nt=Ns(nt),Z(J,W,nt,gt)}if($t(nt)||Et(nt))return jt!==null?null:ut(J,W,nt,gt,null);if(typeof nt.then=="function")return Z(J,W,Oc(nt),gt);if(nt.$$typeof===tt)return Z(J,W,Nc(J,nt),gt);Pc(J,nt)}return null}function ot(J,W,nt,gt,jt){if(typeof gt=="string"&&gt!==""||typeof gt=="number"||typeof gt=="bigint")return J=J.get(nt)||null,w(W,J,""+gt,jt);if(typeof gt=="object"&&gt!==null){switch(gt.$$typeof){case H:return J=J.get(gt.key===null?nt:gt.key)||null,B(W,J,gt,jt);case z:return J=J.get(gt.key===null?nt:gt.key)||null,$(W,J,gt,jt);case ct:return gt=Ns(gt),ot(J,W,nt,gt,jt)}if($t(gt)||Et(gt))return J=J.get(nt)||null,ut(W,J,gt,jt,null);if(typeof gt.then=="function")return ot(J,W,nt,Oc(gt),jt);if(gt.$$typeof===tt)return ot(J,W,nt,Nc(W,gt),jt);Pc(W,gt)}return null}function Vt(J,W,nt,gt){for(var jt=null,Ue=null,ie=W,ue=W=0,wn=null;ie!==null&&ue<nt.length;ue++){ie.index>ue?(wn=ie,ie=null):wn=ie.sibling;var Be=Z(J,ie,nt[ue],gt);if(Be===null){ie===null&&(ie=wn);break}e&&ie&&Be.alternate===null&&i(J,ie),W=h(Be,W,ue),Ue===null?jt=Be:Ue.sibling=Be,Ue=Be,ie=wn}if(ue===nt.length)return r(J,ie),be&&Ja(J,ue),jt;if(ie===null){for(;ue<nt.length;ue++)ie=xt(J,nt[ue],gt),ie!==null&&(W=h(ie,W,ue),Ue===null?jt=ie:Ue.sibling=ie,Ue=ie);return be&&Ja(J,ue),jt}for(ie=l(ie);ue<nt.length;ue++)wn=ot(ie,J,ue,nt[ue],gt),wn!==null&&(e&&(Be=wn.alternate,Be!==null&&ie.delete(Be.key===null?ue:Be.key)),W=h(wn,W,ue),Ue===null?jt=wn:Ue.sibling=wn,Ue=wn);return e&&ie.forEach(function(Zr){return i(J,Zr)}),be&&Ja(J,ue),jt}function Jt(J,W,nt,gt){if(nt==null)throw Error(a(151));for(var jt=null,Ue=null,ie=W,ue=W=0,wn=null,Be=nt.next();ie!==null&&!Be.done;ue++,Be=nt.next()){ie.index>ue?(wn=ie,ie=null):wn=ie.sibling;var Zr=Z(J,ie,Be.value,gt);if(Zr===null){ie===null&&(ie=wn);break}e&&ie&&Zr.alternate===null&&i(J,ie),W=h(Zr,W,ue),Ue===null?jt=Zr:Ue.sibling=Zr,Ue=Zr,ie=wn}if(Be.done)return r(J,ie),be&&Ja(J,ue),jt;if(ie===null){for(;!Be.done;ue++,Be=nt.next())Be=xt(J,Be.value,gt),Be!==null&&(W=h(Be,W,ue),Ue===null?jt=Be:Ue.sibling=Be,Ue=Be);return be&&Ja(J,ue),jt}for(ie=l(ie);!Be.done;ue++,Be=nt.next())Be=ot(ie,J,ue,Be.value,gt),Be!==null&&(e&&(wn=Be.alternate,wn!==null&&ie.delete(wn.key===null?ue:wn.key)),W=h(Be,W,ue),Ue===null?jt=Be:Ue.sibling=Be,Ue=Be);return e&&ie.forEach(function(Xb){return i(J,Xb)}),be&&Ja(J,ue),jt}function ye(J,W,nt,gt){if(typeof nt=="object"&&nt!==null&&nt.type===Y&&nt.key===null&&nt.props.ref===void 0&&(nt=nt.props.children),typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case H:t:{for(var jt=nt.key;W!==null;){if(W.key===jt){if(jt=nt.type,jt===Y){if(W.tag===7){r(J,W.sibling),gt=f(W,nt.props.children),Nr(gt,nt),gt.return=J,J=gt;break t}}else if(W.elementType===jt||typeof jt=="object"&&jt!==null&&jt.$$typeof===ct&&Ns(jt)===W.type){r(J,W.sibling),gt=f(W,nt.props),Nr(gt,nt),gt.return=J,J=gt;break t}r(J,W);break}else i(J,W);W=W.sibling}nt.type===Y?(gt=Es(nt.props.children,J.mode,gt,nt.key),Nr(gt,nt),gt.return=J,J=gt):(gt=Tc(nt.type,nt.key,nt.props,null,J.mode,gt),Nr(gt,nt),gt.return=J,J=gt)}return M(J);case z:t:{for(jt=nt.key;W!==null;){if(W.key===jt)if(W.tag===4&&W.stateNode.containerInfo===nt.containerInfo&&W.stateNode.implementation===nt.implementation){r(J,W.sibling),gt=f(W,nt.children||[]),gt.return=J,J=gt;break t}else{r(J,W);break}else i(J,W);W=W.sibling}gt=ch(nt,J.mode,gt),gt.return=J,J=gt}return M(J);case ct:return nt=Ns(nt),ye(J,W,nt,gt)}if($t(nt))return Vt(J,W,nt,gt);if(Et(nt)){if(jt=Et(nt),typeof jt!="function")throw Error(a(150));return nt=jt.call(nt),Jt(J,W,nt,gt)}if(typeof nt.then=="function")return ye(J,W,Oc(nt),gt);if(nt.$$typeof===tt)return ye(J,W,Nc(J,nt),gt);Pc(J,nt)}return typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint"?(nt=""+nt,W!==null&&W.tag===6?(r(J,W.sibling),gt=f(W,nt),gt.return=J,J=gt):(r(J,W),gt=uh(nt,J.mode,gt),gt.return=J,J=gt),M(J)):r(J,W)}return function(J,W,nt,gt){try{Ql=0;var jt=ye(J,W,nt,gt);return Ro=null,jt}catch(ie){if(ie===Ao||ie===Uc)throw ie;var Ue=fi(29,ie,null,J.mode);return Ue.lanes=gt,Ue.return=J,Ue}}}var Us=Pg(!0),Ig=Pg(!1),Dr=!1;function Sh(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function yh(e,i){e=e.updateQueue,i.updateQueue===e&&(i.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ur(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Lr(e,i,r){var l=e.updateQueue;if(l===null)return null;if(l=l.shared,(Xe&2)!==0){var f=l.pending;return f===null?i.next=i:(i.next=f.next,f.next=i),l.pending=i,i=Ec(e),xg(e,null,r),i}return Mc(e,l,i,r),Ec(e)}function Jl(e,i,r){if(i=i.updateQueue,i!==null&&(i=i.shared,(r&4194048)!==0)){var l=i.lanes;l&=e.pendingLanes,r|=l,i.lanes=r,Ol(e,r)}}function Mh(e,i){var r=e.updateQueue,l=e.alternate;if(l!==null&&(l=l.updateQueue,r===l)){var f=null,h=null;if(r=r.firstBaseUpdate,r!==null){do{var M={lane:r.lane,tag:r.tag,payload:r.payload,callback:null,next:null};h===null?f=h=M:h=h.next=M,r=r.next}while(r!==null);h===null?f=h=i:h=h.next=i}else f=h=i;r={baseState:l.baseState,firstBaseUpdate:f,lastBaseUpdate:h,shared:l.shared,callbacks:l.callbacks},e.updateQueue=r;return}e=r.lastBaseUpdate,e===null?r.firstBaseUpdate=i:e.next=i,r.lastBaseUpdate=i}var Eh=!1;function $l(){if(Eh){var e=bo;if(e!==null)throw e}}function tu(e,i,r,l){Eh=!1;var f=e.updateQueue;Dr=!1;var h=f.firstBaseUpdate,M=f.lastBaseUpdate,w=f.shared.pending;if(w!==null){f.shared.pending=null;var B=w,$=B.next;B.next=null,M===null?h=$:M.next=$,M=B;var ut=e.alternate;ut!==null&&(ut=ut.updateQueue,w=ut.lastBaseUpdate,w!==M&&(w===null?ut.firstBaseUpdate=$:w.next=$,ut.lastBaseUpdate=B))}if(h!==null){var xt=f.baseState;M=0,ut=$=B=null,w=h;do{var Z=w.lane&-536870913,ot=Z!==w.lane;if(ot?(De&Z)===Z:(l&Z)===Z){Z!==0&&Z===Cs&&(Eh=!0),ut!==null&&(ut=ut.next={lane:0,tag:w.tag,payload:w.payload,callback:null,next:null});t:{var Vt=e,Jt=w;Z=i;var ye=r;switch(Jt.tag){case 1:if(Vt=Jt.payload,typeof Vt=="function"){xt=Vt.call(ye,xt,Z);break t}xt=Vt;break t;case 3:Vt.flags=Vt.flags&-65537|128;case 0:if(Vt=Jt.payload,Z=typeof Vt=="function"?Vt.call(ye,xt,Z):Vt,Z==null)break t;xt=b({},xt,Z);break t;case 2:Dr=!0}}Z=w.callback,Z!==null&&(e.flags|=64,ot&&(e.flags|=8192),ot=f.callbacks,ot===null?f.callbacks=[Z]:ot.push(Z))}else ot={lane:Z,tag:w.tag,payload:w.payload,callback:w.callback,next:null},ut===null?($=ut=ot,B=xt):ut=ut.next=ot,M|=Z;if(w=w.next,w===null){if(w=f.shared.pending,w===null)break;ot=w,w=ot.next,ot.next=null,f.lastBaseUpdate=ot,f.shared.pending=null}}while(!0);ut===null&&(B=xt),f.baseState=B,f.firstBaseUpdate=$,f.lastBaseUpdate=ut,h===null&&(f.shared.lanes=0),Hr|=M,e.lanes=M,e.memoizedState=xt}}function Fg(e,i){if(typeof e!="function")throw Error(a(191,e));e.call(i)}function zg(e,i){var r=e.callbacks;if(r!==null)for(e.callbacks=null,e=0;e<r.length;e++)Fg(r[e],i)}var Or=He(null),Ic=He(0);function Bg(e,i){e=rr,se(Ic,e),se(Or,i),rr=e|i.baseLanes}function Th(){se(Ic,rr),se(Or,Or.current)}function bh(){rr=Ic.current,Fe(Or),Fe(Ic)}var Wn=He(null),$n=null;function Pr(e){var i=e.alternate;se(Yn,Yn.current&1),se(Wn,e),$n===null&&(i===null||Or.current!==null||i.memoizedState!==null)&&($n=e)}function Ah(e){se(Yn,Yn.current),se(Wn,e),$n===null&&($n=e)}function Hg(e){e.tag===22?(se(Yn,Yn.current),se(Wn,e),$n===null&&($n=e)):Ir()}function Ir(){se(Yn,Yn.current),se(Wn,Wn.current)}function Ri(e){Fe(Wn),$n===e&&($n=null),Fe(Yn)}var Yn=He(0);function eu(e,i){se(Wn,Wn.current),se(Yn,i)}function Rh(e){Fe(Yn),Fe(Wn),$n===e&&($n=null)}function Fc(e){for(var i=e;i!==null;){if(i.tag===13){var r=i.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||Zp(r)||Kp(r)))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!=="independent"){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===e)break;for(;i.sibling===null;){if(i.return===null||i.return===e)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var er=0,Se=null,tn=null,Rn=null,zc=!1,Co=!1,Ls=!1,Bc=0,nu=0,wo=null,f1=0;function Sn(){throw Error(a(321))}function Ch(e,i){if(i===null)return!1;for(var r=0;r<i.length&&r<e.length;r++)if(!Ai(e[r],i[r]))return!1;return!0}function wh(e,i,r,l,f,h){return er=h,Se=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Tt.H=e===null||e.memoizedState===null?Ev:Tv,Ls=!1,h=r(l,f),Ls=!1,Co&&(h=Vg(i,r,l,f)),Gg(e),h}function Gg(e){Tt.H=Wc;var i=tn!==null&&tn.next!==null;if(er=0,Rn=tn=Se=null,zc=!1,nu=0,wo=null,i)throw Error(a(300));e===null||Cn||(e=e.dependencies,e!==null&&wc(e)&&(Cn=!0))}function Vg(e,i,r,l){Se=e;var f=0;do{if(Co&&(wo=null),nu=0,Co=!1,25<=f)throw Error(a(301));if(f+=1,Rn=tn=null,e.updateQueue!=null){var h=e.updateQueue;h.lastEffect=null,h.events=null,h.stores=null,h.memoCache!=null&&(h.memoCache.index=0)}Tt.H=x1,h=i(r,l)}while(Co);return h}function d1(){var e=Tt.H,i=e.useState()[0];return i=typeof i.then=="function"?iu(i):i,e=e.useState()[0],(tn!==null?tn.memoizedState:null)!==e&&(Se.flags|=1024),i}function Nh(){var e=Bc!==0;return Bc=0,e}function Dh(e,i,r){i.updateQueue=e.updateQueue,i.flags&=-2053,e.lanes&=~r}function Uh(e){if(zc){for(e=e.memoizedState;e!==null;){var i=e.queue;i!==null&&(i.pending=null),e=e.next}zc=!1}er=0,Rn=tn=Se=null,Co=!1,nu=Bc=0,wo=null}function ri(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Rn===null?Se.memoizedState=Rn=e:Rn=Rn.next=e,Rn}function En(){if(tn===null){var e=Se.alternate;e=e!==null?e.memoizedState:null}else e=tn.next;var i=Rn===null?Se.memoizedState:Rn.next;if(i!==null)Rn=i,tn=e;else{if(e===null)throw Se.alternate===null?Error(a(467)):Error(a(310));tn=e,e={memoizedState:tn.memoizedState,baseState:tn.baseState,baseQueue:tn.baseQueue,queue:tn.queue,next:null},Rn===null?Se.memoizedState=Rn=e:Rn=Rn.next=e}return Rn}function Hc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function iu(e){var i=nu;return nu+=1,wo===null&&(wo=[]),e=Ug(wo,e,i),i=Se,(Rn===null?i.memoizedState:Rn.next)===null&&(i=i.alternate,Tt.H=i===null||i.memoizedState===null?Ev:Tv),e}function Gc(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return iu(e);if(e.$$typeof===K)return;if(e.$$typeof===tt)return qn(e)}throw Error(a(438,String(e)))}function Lh(e){var i=null,r=Se.updateQueue;if(r!==null&&(i=r.memoCache),i==null){var l=Se.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(i={data:l.data.map(function(f){return f.slice()}),index:0})))}if(i==null&&(i={data:[],index:0}),r===null&&(r=Hc(),Se.updateQueue=r),r.memoCache=i,r=i.data[i.index],r===void 0)for(r=i.data[i.index]=Array(e),l=0;l<e;l++)r[l]=ee;return i.index++,r}function nr(e,i){return typeof i=="function"?i(e):i}function Vc(e){var i=En();return Oh(i,tn,e)}function Oh(e,i,r){var l=e.queue;if(l===null)throw Error(a(311));l.lastRenderedReducer=r;var f=e.baseQueue,h=l.pending;if(h!==null){if(f!==null){var M=f.next;f.next=h.next,h.next=M}i.baseQueue=f=h,l.pending=null}if(h=e.baseState,f===null)e.memoizedState=h;else{i=f.next;var w=M=null,B=null,$=i,ut=!1;do{var xt=$.lane&-536870913;if(xt!==$.lane?(De&xt)===xt:(er&xt)===xt){var Z=$.revertLane;if(Z===0)B!==null&&(B=B.next={lane:0,revertLane:0,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null}),xt===Cs&&(ut=!0);else if((er&Z)===Z){$=$.next,Z===Cs&&(ut=!0);continue}else xt={lane:0,revertLane:$.revertLane,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},B===null?(w=B=xt,M=h):B=B.next=xt,Se.lanes|=Z,Hr|=Z;xt=$.action,Ls&&r(h,xt),h=$.hasEagerState?$.eagerState:r(h,xt)}else Z={lane:xt,revertLane:$.revertLane,gesture:$.gesture,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},B===null?(w=B=Z,M=h):B=B.next=Z,Se.lanes|=xt,Hr|=xt;$=$.next}while($!==null&&$!==i);if(B===null?M=h:B.next=w,!Ai(h,e.memoizedState)&&(Cn=!0,ut&&(r=bo,r!==null)))throw r;e.memoizedState=h,e.baseState=M,e.baseQueue=B,l.lastRenderedState=h}return f===null&&(l.lanes=0),[e.memoizedState,l.dispatch]}function Ph(e){var i=En(),r=i.queue;if(r===null)throw Error(a(311));r.lastRenderedReducer=e;var l=r.dispatch,f=r.pending,h=i.memoizedState;if(f!==null){r.pending=null;var M=f=f.next;do h=e(h,M.action),M=M.next;while(M!==f);Ai(h,i.memoizedState)||(Cn=!0),i.memoizedState=h,i.baseQueue===null&&(i.baseState=h),r.lastRenderedState=h}return[h,l]}function kg(e,i,r){var l=Se,f=En(),h=be;if(h){if(r===void 0)throw Error(a(407));r=r()}else r=i();var M=!Ai((tn||f).memoizedState,r);if(M&&(f.memoizedState=r,Cn=!0),f=f.queue,zh(Wg.bind(null,l,f,e),[e]),e=f.getSnapshot!==i||M||Rn!==null&&(Rn.memoizedState.tag&1)!==0,No(e?9:8,{destroy:void 0},qg.bind(null,l,f,r,i),null),e){if(l.flags|=2048,nn===null)throw Error(a(349));h||(er&127)!==0||Xg(l,i,r)}return r}function Xg(e,i,r){e.flags|=16384,e={getSnapshot:i,value:r},i=Se.updateQueue,i===null?(i=Hc(),Se.updateQueue=i,i.stores=[e]):(r=i.stores,r===null?i.stores=[e]:r.push(e))}function qg(e,i,r,l){i.value=r,i.getSnapshot=l,Yg(i)&&jg(e)}function Wg(e,i,r){return r(function(){Yg(i)&&jg(e)})}function Yg(e){var i=e.getSnapshot;e=e.value;try{var r=i();return!Ai(e,r)}catch{return!0}}function jg(e){var i=Ms(e,2);i!==null&&mi(i,e,2)}function Ih(e){var i=ri();if(typeof e=="function"){var r=e;if(e=r(),Ls){At(!0);try{r()}finally{At(!1)}}}return i.memoizedState=i.baseState=e,i.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:nr,lastRenderedState:e},i}function Zg(e,i,r,l){return e.baseState=r,Oh(e,tn,typeof l=="function"?l:nr)}function h1(e,i,r,l,f){if(qc(e))throw Error(a(485));if(e=i.action,e!==null){var h={payload:f,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(M){h.listeners.push(M)}};Tt.T!==null?r(!0):h.isTransition=!1,l(h),r=i.pending,r===null?(h.next=i.pending=h,Kg(i,h)):(h.next=r.next,i.pending=r.next=h)}}function Kg(e,i){var r=i.action,l=i.payload,f=e.state;if(i.isTransition){var h=Tt.T,M={};M.types=h!==null?h.types:null,Tt.T=M;try{var w=r(f,l),B=Tt.S;B!==null&&B(M,w),Qg(e,i,w)}catch($){Fh(e,i,$)}finally{h!==null&&M.types!==null&&(h.types=M.types),Tt.T=h}}else try{h=r(f,l),Qg(e,i,h)}catch($){Fh(e,i,$)}}function Qg(e,i,r){r!==null&&typeof r=="object"&&typeof r.then=="function"?r.then(function(l){Jg(e,i,l)},function(l){return Fh(e,i,l)}):Jg(e,i,r)}function Jg(e,i,r){i.status="fulfilled",i.value=r,$g(i),e.state=r,i=e.pending,i!==null&&(r=i.next,r===i?e.pending=null:(r=r.next,i.next=r,Kg(e,r)))}function Fh(e,i,r){var l=e.pending;if(e.pending=null,l!==null){l=l.next;do i.status="rejected",i.reason=r,$g(i),i=i.next;while(i!==l)}e.action=null}function $g(e){e=e.listeners;for(var i=0;i<e.length;i++)(0,e[i])()}function tv(e,i){return i}function ev(e,i){if(be){var r=nn.formState;if(r!==null){t:{var l=Se;if(be){if(on){e:{for(var f=on,h=Qi;f.nodeType!==8;){if(!h){f=null;break e}if(f=$i(f.nextSibling),f===null){f=null;break e}}h=f.data,f=h==="F!"||h==="F"?f:null}if(f){on=$i(f.nextSibling),l=f.data==="F!";break t}}Cr(l)}l=!1}l&&(i=r[0])}}return r=ri(),r.memoizedState=r.baseState=i,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:tv,lastRenderedState:i},r.queue=l,r=Sv.bind(null,Se,l),l.dispatch=r,l=Ih(!1),h=kh.bind(null,Se,!1,l.queue),l=ri(),f={state:i,dispatch:null,action:e,pending:null},l.queue=f,r=h1.bind(null,Se,f,h,r),f.dispatch=r,l.memoizedState=e,[i,r,!1]}function nv(e){var i=En();return iv(i,tn,e)}function iv(e,i,r){if(i=Oh(e,i,tv)[0],e=Vc(nr)[0],typeof i=="object"&&i!==null&&typeof i.then=="function")try{var l=iu(i)}catch(M){throw M===Ao?Uc:M}else l=i;i=En();var f=i.queue,h=f.dispatch;return r!==i.memoizedState&&(Se.flags|=2048,No(9,{destroy:void 0},p1.bind(null,f,r),null)),[l,h,e]}function p1(e,i){e.action=i}function av(e){var i=En(),r=tn;if(r!==null)return iv(i,r,e);En(),i=i.memoizedState,r=En();var l=r.queue.dispatch;return r.memoizedState=e,[i,l,!1]}function No(e,i,r,l){return e={tag:e,create:r,deps:l,inst:i,next:null},i=Se.updateQueue,i===null&&(i=Hc(),Se.updateQueue=i),r=i.lastEffect,r===null?i.lastEffect=e.next=e:(l=r.next,r.next=e,e.next=l,i.lastEffect=e),e}function rv(){return En().memoizedState}function kc(e,i,r,l){var f=ri();Se.flags|=e,f.memoizedState=No(1|i,{destroy:void 0},r,l===void 0?null:l)}function Xc(e,i,r,l){var f=En();l=l===void 0?null:l;var h=f.memoizedState.inst;tn!==null&&l!==null&&Ch(l,tn.memoizedState.deps)?f.memoizedState=No(i,h,r,l):(Se.flags|=e,f.memoizedState=No(1|i,h,r,l))}function sv(e,i){kc(8390656,8,e,i)}function zh(e,i){Xc(2048,8,e,i)}function m1(e){Se.flags|=4;var i=Se.updateQueue;if(i===null)i=Hc(),Se.updateQueue=i,i.events=[e];else{var r=i.events;r===null?i.events=[e]:r.push(e)}}function ov(e){var i=En().memoizedState;return m1({ref:i,nextImpl:e}),function(){if((Xe&2)!==0)throw Error(a(440));return i.impl.apply(void 0,arguments)}}function lv(e,i){return Xc(4,2,e,i)}function uv(e,i){return Xc(4,4,e,i)}function cv(e,i){if(typeof i=="function"){e=e();var r=i(e);return function(){typeof r=="function"?r():i(null)}}if(i!=null)return e=e(),i.current=e,function(){i.current=null}}function fv(e,i,r){r=r!=null?r.concat([e]):null,Xc(4,4,cv.bind(null,i,e),r)}function Bh(){}function dv(e,i){var r=En();i=i===void 0?null:i;var l=r.memoizedState;return i!==null&&Ch(i,l[1])?l[0]:(r.memoizedState=[e,i],e)}function hv(e,i){var r=En();i=i===void 0?null:i;var l=r.memoizedState;if(i!==null&&Ch(i,l[1]))return l[0];if(l=e(),Ls){At(!0);try{e()}finally{At(!1)}}return r.memoizedState=[l,i],l}function Hh(e,i,r){return r===void 0||(er&1073741824)!==0&&(De&261930)===0?e.memoizedState=i:(e.memoizedState=r,e=Ex(),Se.lanes|=e,Hr|=e,r)}function pv(e,i,r,l){return Ai(r,i)?r:Or.current!==null?(e=Hh(e,r,l),Ai(e,i)||(Cn=!0),e):(er&106)===0||(er&1073741824)!==0&&(De&261930)===0?(Cn=!0,e.memoizedState=r):(e=Ex(),Se.lanes|=e,Hr|=e,i)}function mv(e,i,r,l,f){var h=kt.p;kt.p=h!==0&&8>h?h:8;var M=Tt.T,w={};w.types=M!==null?M.types:null,Tt.T=w,kh(e,!1,i,r);try{var B=f(),$=Tt.S;if($!==null&&$(w,B),B!==null&&typeof B=="object"&&typeof B.then=="function"){var ut=c1(B,l);au(e,i,ut,Di(e))}else au(e,i,l,Di(e))}catch(xt){au(e,i,{then:function(){},status:"rejected",reason:xt},Di())}finally{kt.p=h,M!==null&&w.types!==null&&(M.types=w.types),Tt.T=M}}function _1(){}function Gh(e,i,r,l){if(e.tag!==5)throw Error(a(476));var f=_v(e).queue;mv(e,f,i,Me,r===null?_1:function(){return gv(e),r(l)})}function _v(e){var i=e.memoizedState;if(i!==null)return i;i={memoizedState:Me,baseState:Me,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:nr,lastRenderedState:Me},next:null};var r={};return i.next={memoizedState:r,baseState:r,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:nr,lastRenderedState:r},next:null},e.memoizedState=i,e=e.alternate,e!==null&&(e.memoizedState=i),i}function gv(e){var i=_v(e);i.next===null&&(i=e.alternate.memoizedState),au(e,i.next.queue,{},Di())}function Vh(){return qn(Zo)}function vv(){return En().memoizedState}function xv(){return En().memoizedState}function g1(e){for(var i=e.return;i!==null;){switch(i.tag){case 24:case 3:var r=Di();e=Ur(r);var l=Lr(i,e,r);l!==null&&(mi(l,i,r),Jl(l,i,r)),i={cache:_h()},e.payload=i;return}i=i.return}}function v1(e,i,r){var l=Di();r={lane:l,revertLane:0,gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},qc(e)?yv(i,r):(r=oh(e,i,r,l),r!==null&&(mi(r,e,l),Mv(r,i,l)))}function Sv(e,i,r){var l=Di();au(e,i,r,l)}function au(e,i,r,l){var f={lane:l,revertLane:0,gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null};if(qc(e))yv(i,f);else{var h=e.alternate;if(e.lanes===0&&(h===null||h.lanes===0)&&(h=i.lastRenderedReducer,h!==null))try{var M=i.lastRenderedState,w=h(M,r);if(f.hasEagerState=!0,f.eagerState=w,Ai(w,M))return Mc(e,i,f,0),nn===null&&yc(),!1}catch{}if(r=oh(e,i,f,l),r!==null)return mi(r,e,l),Mv(r,i,l),!0}return!1}function kh(e,i,r,l){if(l={lane:2,revertLane:Lp(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},qc(e)){if(i)throw Error(a(479))}else i=oh(e,r,l,2),i!==null&&mi(i,e,2)}function qc(e){var i=e.alternate;return e===Se||i!==null&&i===Se}function yv(e,i){Co=zc=!0;var r=e.pending;r===null?i.next=i:(i.next=r.next,r.next=i),e.pending=i}function Mv(e,i,r){if((r&4194048)!==0){var l=i.lanes;l&=e.pendingLanes,r|=l,i.lanes=r,Ol(e,r)}}var Wc={readContext:qn,use:Gc,useCallback:Sn,useContext:Sn,useEffect:Sn,useImperativeHandle:Sn,useLayoutEffect:Sn,useInsertionEffect:Sn,useMemo:Sn,useReducer:Sn,useRef:Sn,useState:Sn,useDebugValue:Sn,useDeferredValue:Sn,useTransition:Sn,useSyncExternalStore:Sn,useId:Sn,useHostTransitionStatus:Sn,useFormState:Sn,useActionState:Sn,useOptimistic:Sn,useMemoCache:Sn,useCacheRefresh:Sn,useEffectEvent:Sn},Ev={readContext:qn,use:Gc,useCallback:function(e,i){return ri().memoizedState=[e,i===void 0?null:i],e},useContext:qn,useEffect:sv,useImperativeHandle:function(e,i,r){r=r!=null?r.concat([e]):null,kc(4194308,4,cv.bind(null,i,e),r)},useLayoutEffect:function(e,i){return kc(4194308,4,e,i)},useInsertionEffect:function(e,i){kc(4,2,e,i)},useMemo:function(e,i){var r=ri();i=i===void 0?null:i;var l=e();if(Ls){At(!0);try{e()}finally{At(!1)}}return r.memoizedState=[l,i],l},useReducer:function(e,i,r){var l=ri();if(r!==void 0){var f=r(i);if(Ls){At(!0);try{r(i)}finally{At(!1)}}}else f=i;return l.memoizedState=l.baseState=f,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:f},l.queue=e,e=e.dispatch=v1.bind(null,Se,e),[l.memoizedState,e]},useRef:function(e){var i=ri();return e={current:e},i.memoizedState=e},useState:function(e){e=Ih(e);var i=e.queue,r=Sv.bind(null,Se,i);return i.dispatch=r,[e.memoizedState,r]},useDebugValue:Bh,useDeferredValue:function(e,i){var r=ri();return Hh(r,e,i)},useTransition:function(){var e=Ih(!1);return e=mv.bind(null,Se,e.queue,!0,!1),ri().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,i,r){var l=Se,f=ri();if(be){if(r===void 0)throw Error(a(407));r=r()}else{if(r=i(),nn===null)throw Error(a(349));(De&127)!==0||Xg(l,i,r)}f.memoizedState=r;var h={value:r,getSnapshot:i};return f.queue=h,sv(Wg.bind(null,l,h,e),[e]),l.flags|=2048,No(9,{destroy:void 0},qg.bind(null,l,h,r,i),null),r},useId:function(){var e=ri(),i=nn.identifierPrefix;if(be){var r=Ea,l=Ma;r=(l&~(1<<32-Yt(l)-1)).toString(32)+r,i="_"+i+"R_"+r,r=Bc++,0<r&&(i+="H"+r.toString(32)),i+="_"}else r=f1++,i="_"+i+"r_"+r.toString(32)+"_";return e.memoizedState=i},useHostTransitionStatus:Vh,useFormState:ev,useActionState:ev,useOptimistic:function(e){var i=ri();i.memoizedState=i.baseState=e;var r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return i.queue=r,i=kh.bind(null,Se,!0,r),r.dispatch=i,[e,i]},useMemoCache:Lh,useCacheRefresh:function(){return ri().memoizedState=g1.bind(null,Se)},useEffectEvent:function(e){var i=ri(),r={impl:e};return i.memoizedState=r,function(){if((Xe&2)!==0)throw Error(a(440));return r.impl.apply(void 0,arguments)}}},Tv={readContext:qn,use:Gc,useCallback:dv,useContext:qn,useEffect:zh,useImperativeHandle:fv,useInsertionEffect:lv,useLayoutEffect:uv,useMemo:hv,useReducer:Vc,useRef:rv,useState:function(){return Vc(nr)},useDebugValue:Bh,useDeferredValue:function(e,i){var r=En();return pv(r,tn.memoizedState,e,i)},useTransition:function(){var e=Vc(nr)[0],i=En().memoizedState;return[typeof e=="boolean"?e:iu(e),i]},useSyncExternalStore:kg,useId:vv,useHostTransitionStatus:Vh,useFormState:nv,useActionState:nv,useOptimistic:function(e,i){var r=En();return Zg(r,tn,e,i)},useMemoCache:Lh,useCacheRefresh:xv,useEffectEvent:ov},x1={readContext:qn,use:Gc,useCallback:dv,useContext:qn,useEffect:zh,useImperativeHandle:fv,useInsertionEffect:lv,useLayoutEffect:uv,useMemo:hv,useReducer:Ph,useRef:rv,useState:function(){return Ph(nr)},useDebugValue:Bh,useDeferredValue:function(e,i){var r=En();return tn===null?Hh(r,e,i):pv(r,tn.memoizedState,e,i)},useTransition:function(){var e=Ph(nr)[0],i=En().memoizedState;return[typeof e=="boolean"?e:iu(e),i]},useSyncExternalStore:kg,useId:vv,useHostTransitionStatus:Vh,useFormState:av,useActionState:av,useOptimistic:function(e,i){var r=En();return tn!==null?Zg(r,tn,e,i):(r.baseState=e,[e,r.queue.dispatch])},useMemoCache:Lh,useCacheRefresh:xv,useEffectEvent:ov};function Xh(e,i,r,l){i=e.memoizedState,r=r(l,i),r=r==null?i:b({},i,r),e.memoizedState=r,e.lanes===0&&(e.updateQueue.baseState=r)}var qh={enqueueSetState:function(e,i,r){e=e._reactInternals;var l=Di(),f=Ur(l);f.payload=i,r!=null&&(f.callback=r),i=Lr(e,f,l),i!==null&&(mi(i,e,l),Jl(i,e,l))},enqueueReplaceState:function(e,i,r){e=e._reactInternals;var l=Di(),f=Ur(l);f.tag=1,f.payload=i,r!=null&&(f.callback=r),i=Lr(e,f,l),i!==null&&(mi(i,e,l),Jl(i,e,l))},enqueueForceUpdate:function(e,i){e=e._reactInternals;var r=Di(),l=Ur(r);l.tag=2,i!=null&&(l.callback=i),i=Lr(e,l,r),i!==null&&(mi(i,e,r),Jl(i,e,r))}};function bv(e,i,r,l,f,h,M){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(l,h,M):i.prototype&&i.prototype.isPureReactComponent?!Xl(r,l)||!Xl(f,h):!0}function Av(e,i,r,l){e=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(r,l),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(r,l),i.state!==e&&qh.enqueueReplaceState(i,i.state,null)}function Os(e,i){var r=i;if("ref"in i){r={};for(var l in i)l!=="ref"&&(r[l]=i[l])}if(e=e.defaultProps){r===i&&(r=b({},r));for(var f in e)r[f]===void 0&&(r[f]=e[f])}return r}function Rv(e){Sc(e)}function Cv(e){console.error(e)}function wv(e){Sc(e)}function Yc(e,i){try{var r=e.onUncaughtError;r(i.value,{componentStack:i.stack})}catch(l){setTimeout(function(){throw l})}}function Nv(e,i,r){try{var l=e.onCaughtError;l(r.value,{componentStack:r.stack,errorBoundary:i.tag===1?i.stateNode:null})}catch(f){setTimeout(function(){throw f})}}function Wh(e,i,r){return r=Ur(r),r.tag=3,r.payload={element:null},r.callback=function(){Yc(e,i)},r}function Dv(e){return e=Ur(e),e.tag=3,e}function Uv(e,i,r,l){var f=r.type.getDerivedStateFromError;if(typeof f=="function"){var h=l.value;e.payload=function(){return f(h)},e.callback=function(){Nv(i,r,l)}}var M=r.stateNode;M!==null&&typeof M.componentDidCatch=="function"&&(e.callback=function(){Nv(i,r,l),typeof f!="function"&&(Gr===null?Gr=new Set([this]):Gr.add(this));var w=l.stack;this.componentDidCatch(l.value,{componentStack:w!==null?w:""})})}function S1(e,i,r,l,f){if(r.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(i=r.alternate,i!==null&&As(i,r,f,!0),r=Wn.current,r!==null){switch(r.tag){case 31:case 13:case 19:return $n===null?mf():r.alternate===null&&yn===0&&(yn=3),r.flags&=-257,r.flags|=65536,r.lanes=f,l===Lc?r.flags|=16384:(i=r.updateQueue,i===null?r.updateQueue=new Set([l]):i.add(l),Np(e,l,f)),!1;case 22:return r.flags|=65536,l===Lc?r.flags|=16384:(i=r.updateQueue,i===null?(i={transitions:null,markerInstances:null,retryQueue:new Set([l])},r.updateQueue=i):(r=i.retryQueue,r===null?i.retryQueue=new Set([l]):r.add(l)),Np(e,l,f)),!1}throw Error(a(435,r.tag))}return Np(e,l,f),mf(),!1}if(be)return i=Wn.current,i!==null?((i.flags&65536)===0&&(i.flags|=256),i.flags|=65536,i.lanes=f,l!==dh&&(e=Error(a(422),{cause:l}),Yl(ji(e,r)))):(l!==dh&&(i=Error(a(423),{cause:l}),Yl(ji(i,r))),e=e.current.alternate,e.flags|=65536,f&=-f,e.lanes|=f,l=ji(l,r),f=Wh(e.stateNode,l,f),Mh(e,f),yn!==4&&(yn=2)),!1;var h=Error(a(520),{cause:l});if(h=ji(h,r),du===null?du=[h]:du.push(h),yn!==4&&(yn=2),i===null)return!0;l=ji(l,r),r=i;do{switch(r.tag){case 3:return r.flags|=65536,e=f&-f,r.lanes|=e,e=Wh(r.stateNode,l,e),Mh(r,e),!1;case 1:if(i=r.type,h=r.stateNode,(r.flags&128)===0&&(typeof i.getDerivedStateFromError=="function"||h!==null&&typeof h.componentDidCatch=="function"&&(Gr===null||!Gr.has(h))))return r.flags|=65536,f&=-f,r.lanes|=f,f=Dv(f),Uv(f,e,r,l),Mh(r,f),!1;break;case 22:if(r.memoizedState!==null)return r.flags|=65536,!1}r=r.return}while(r!==null);return!1}var Yh=Error(a(461)),Cn=!1;function On(e,i,r,l){i.child=e===null?Ig(i,null,r,l):Us(i,e.child,r,l)}function Lv(e,i,r,l,f){r=r.render;var h=i.ref;if("ref"in l){var M={};for(var w in l)w!=="ref"&&(M[w]=l[w])}else M=l;return Rs(i),l=wh(e,i,r,M,h,f),w=Nh(),e!==null&&!Cn?(Dh(e,i,f),ir(e,i,f)):(be&&w&&Ac(i),i.flags|=1,On(e,i,l,f),i.child)}function Ov(e,i,r,l,f){if(e===null){var h=r.type;return typeof h=="function"&&!lh(h)&&h.defaultProps===void 0&&r.compare===null?(i.tag=15,i.type=h,Pv(e,i,h,l,f)):(e=Tc(r.type,null,l,i,i.mode,f),e.ref=i.ref,e.return=i,i.child=e)}if(h=e.child,!ep(e,f)){var M=h.memoizedProps;if(r=r.compare,r=r!==null?r:Xl,r(M,l)&&e.ref===i.ref)return ir(e,i,f)}return i.flags|=1,e=Qa(h,l),e.ref=i.ref,e.return=i,i.child=e}function Pv(e,i,r,l,f){if(e!==null){var h=e.memoizedProps;if(Xl(h,l)&&e.ref===i.ref)if(Cn=!1,i.pendingProps=l=h,ep(e,f))(e.flags&131072)!==0&&(Cn=!0);else return i.lanes=e.lanes,ir(e,i,f)}return jh(e,i,r,l,f)}function Iv(e,i,r,l){var f=l.children,h=e!==null?e.memoizedState:null;if(e===null&&i.stateNode===null&&(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((i.flags&128)!==0){if(h=h!==null?h.baseLanes|r:r,e!==null){for(l=i.child=e.child,f=0;l!==null;)f=f|l.lanes|l.childLanes,l=l.sibling;l=f&~h}else l=0,i.child=null;return Fv(e,i,h,r,l)}if((r&536870912)!==0)i.memoizedState={baseLanes:0,cachePool:null},e!==null&&Dc(i,h!==null?h.cachePool:null),h!==null?Bg(i,h):Th(),Hg(i);else return l=i.lanes=536870912,Fv(e,i,h!==null?h.baseLanes|r:r,r,l)}else h!==null?(Dc(i,h.cachePool),Bg(i,h),Ir(),i.memoizedState=null):(e!==null&&Dc(i,null),Th(),Ir());return On(e,i,f,r),i.child}function ru(e,i){return e!==null&&e.tag===22||i.stateNode!==null||(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.sibling}function Fv(e,i,r,l,f){var h=vh();return h=h===null?null:{parent:An._currentValue,pool:h},i.memoizedState={baseLanes:r,cachePool:h},e!==null&&Dc(i,null),Th(),Hg(i),e!==null&&As(e,i,l,!0),i.childLanes=f,null}function jc(e,i){return i=Zc({mode:i.mode,children:i.children},e.mode),i.ref=e.ref,e.child=i,i.return=e,i}function zv(e,i,r){return Us(i,e.child,null,r),e=jc(i,i.pendingProps),e.flags|=2,Ri(i),i.memoizedState=null,e}function y1(e,i,r){var l=i.pendingProps,f=(i.flags&128)!==0;if(i.flags&=-129,e===null){if(be){if(l.mode==="hidden")return e=jc(i,l),i.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},ru(null,e);if(Ah(i),(e=on)?(e=cS(e,Qi),e=e!==null&&e.data==="&"?e:null,e!==null&&(i.memoizedState={dehydrated:e,treeContext:Ar!==null?{id:Ma,overflow:Ea}:null,retryLane:536870912,hydrationErrors:null},r=yg(e),r.return=i,i.child=r,Bn=i,on=null)):e=null,e===null)throw Cr(i);return i.lanes=536870912,null}return jc(i,l)}var h=e.memoizedState;if(h!==null){var M=h.dehydrated;if(Ah(i),f)if(i.flags&256)i.flags&=-257,i=zv(e,i,r);else if(i.memoizedState!==null)i.child=e.child,i.flags|=128,i=null;else throw Error(a(558));else if(Cn||As(e,i,r,!1),f=(r&e.childLanes)!==0,Cn||f){if(Or.current===null){if(l=nn,l!==null&&(M=Er(l,r),M!==0&&M!==h.retryLane))throw h.retryLane=M,Ms(e,M),mi(l,e,M),Yh;mf()}i=zv(e,i,r)}else e=h.treeContext,on=$i(M.nextSibling),Bn=i,be=!0,Rr=null,Qi=!1,e!==null&&Tg(i,e),i=jc(i,l),i.flags|=134221824;return i}return e=Qa(e.child,{mode:l.mode,children:l.children}),e.ref=i.ref,i.child=e,e.return=i,e}function Do(e,i){var r=i.ref;if(r===null)e!==null&&e.ref!==null&&(i.flags|=4194816);else{if(typeof r!="function"&&typeof r!="object")throw Error(a(284));(e===null||e.ref!==r)&&(i.flags|=4194816)}}function jh(e,i,r,l,f){return Rs(i),r=wh(e,i,r,l,void 0,f),l=Nh(),e!==null&&!Cn?(Dh(e,i,f),ir(e,i,f)):(be&&l&&Ac(i),i.flags|=1,On(e,i,r,f),i.child)}function Bv(e,i,r,l,f,h){return Rs(i),i.updateQueue=null,r=Vg(i,l,r,f),Gg(e),l=Nh(),e!==null&&!Cn?(Dh(e,i,h),ir(e,i,h)):(be&&l&&Ac(i),i.flags|=1,On(e,i,r,h),i.child)}function Hv(e,i,r,l,f){if(Rs(i),i.stateNode===null){var h=yo,M=r.contextType;typeof M=="object"&&M!==null&&(h=qn(M)),h=new r(l,h),i.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,h.updater=qh,i.stateNode=h,h._reactInternals=i,h=i.stateNode,h.props=l,h.state=i.memoizedState,h.refs={},Sh(i),M=r.contextType,h.context=typeof M=="object"&&M!==null?qn(M):yo,h.state=i.memoizedState,M=r.getDerivedStateFromProps,typeof M=="function"&&(Xh(i,r,M,l),h.state=i.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(M=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),M!==h.state&&qh.enqueueReplaceState(h,h.state,null),tu(i,l,h,f),$l(),h.state=i.memoizedState),typeof h.componentDidMount=="function"&&(i.flags|=4194308),l=!0}else if(e===null){h=i.stateNode;var w=i.memoizedProps,B=Os(r,w);h.props=B;var $=h.context,ut=r.contextType;M=yo,typeof ut=="object"&&ut!==null&&(M=qn(ut));var xt=r.getDerivedStateFromProps;ut=typeof xt=="function"||typeof h.getSnapshotBeforeUpdate=="function",w=i.pendingProps!==w,ut||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(w||$!==M)&&Av(i,h,l,M),Dr=!1;var Z=i.memoizedState;h.state=Z,tu(i,l,h,f),$l(),$=i.memoizedState,w||Z!==$||Dr?(typeof xt=="function"&&(Xh(i,r,xt,l),$=i.memoizedState),(B=Dr||bv(i,r,B,l,Z,$,M))?(ut||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount()),typeof h.componentDidMount=="function"&&(i.flags|=4194308)):(typeof h.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=l,i.memoizedState=$),h.props=l,h.state=$,h.context=M,l=B):(typeof h.componentDidMount=="function"&&(i.flags|=4194308),l=!1)}else{h=i.stateNode,yh(e,i),M=i.memoizedProps,ut=Os(r,M),h.props=ut,xt=i.pendingProps,Z=h.context,$=r.contextType,B=yo,typeof $=="object"&&$!==null&&(B=qn($)),w=r.getDerivedStateFromProps,($=typeof w=="function"||typeof h.getSnapshotBeforeUpdate=="function")||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(M!==xt||Z!==B)&&Av(i,h,l,B),Dr=!1,Z=i.memoizedState,h.state=Z,tu(i,l,h,f),$l();var ot=i.memoizedState;M!==xt||Z!==ot||Dr||e!==null&&e.dependencies!==null&&wc(e.dependencies)?(typeof w=="function"&&(Xh(i,r,w,l),ot=i.memoizedState),(ut=Dr||bv(i,r,ut,l,Z,ot,B)||e!==null&&e.dependencies!==null&&wc(e.dependencies))?($||typeof h.UNSAFE_componentWillUpdate!="function"&&typeof h.componentWillUpdate!="function"||(typeof h.componentWillUpdate=="function"&&h.componentWillUpdate(l,ot,B),typeof h.UNSAFE_componentWillUpdate=="function"&&h.UNSAFE_componentWillUpdate(l,ot,B)),typeof h.componentDidUpdate=="function"&&(i.flags|=4),typeof h.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof h.componentDidUpdate!="function"||M===e.memoizedProps&&Z===e.memoizedState||(i.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||M===e.memoizedProps&&Z===e.memoizedState||(i.flags|=1024),i.memoizedProps=l,i.memoizedState=ot),h.props=l,h.state=ot,h.context=B,l=ut):(typeof h.componentDidUpdate!="function"||M===e.memoizedProps&&Z===e.memoizedState||(i.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||M===e.memoizedProps&&Z===e.memoizedState||(i.flags|=1024),l=!1)}return h=l,Do(e,i),l=(i.flags&128)!==0,h||l?(h=i.stateNode,r=l&&typeof r.getDerivedStateFromError!="function"?null:h.render(),i.flags|=1,e!==null&&l?(i.child=Us(i,e.child,null,f),i.child=Us(i,null,r,f)):On(e,i,r,f),i.memoizedState=h.state,e=i.child):e=ir(e,i,f),e}function Gv(e,i,r,l){return Ts(),i.flags|=256,On(e,i,r,l),i.child}var Zh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Kh(e){return{baseLanes:e,cachePool:Ng()}}function Qh(e,i,r){return e=e!==null?e.childLanes&~r:0,i&&(e|=Ni),e}function Vv(e,i,r){var l=i.pendingProps,f=!1,h=(i.flags&128)!==0,M;if((M=h)||(M=e!==null&&e.memoizedState===null?!1:(Yn.current&2)!==0),M&&(f=!0,i.flags&=-129),M=(i.flags&32)!==0,i.flags&=-33,e===null){if(be){if(f?Pr(i):Ir(),(e=on)?(e=cS(e,Qi),e=e!==null&&e.data!=="&"?e:null,e!==null&&(i.memoizedState={dehydrated:e,treeContext:Ar!==null?{id:Ma,overflow:Ea}:null,retryLane:536870912,hydrationErrors:null},r=yg(e),r.return=i,i.child=r,Bn=i,on=null)):e=null,e===null)throw Cr(i);return Kp(e)?i.lanes=32:i.lanes=536870912,null}return h=l.children,l=l.fallback,f?(Ir(),f=i.mode,h=Zc({mode:"hidden",children:h},f),l=Es(l,f,r,null),h.return=i,l.return=i,h.sibling=l,i.child=h,l=i.child,l.memoizedState=Kh(r),l.childLanes=Qh(e,M,r),i.memoizedState=Zh,ru(null,l)):(Pr(i),Jh(i,h))}var w=e.memoizedState;if(w!==null){var B=w.dehydrated;if(B!==null)return M1(e,i,h,M,l,B,w,r)}return f?(Ir(),f=l.fallback,h=i.mode,w=e.child,B=w.sibling,l=Qa(w,{mode:"hidden",children:l.children}),l.subtreeFlags=w.subtreeFlags&1206910976,B!==null?f=Qa(B,f):(f=Es(f,h,r,null),f.flags|=2),f.return=i,l.return=i,l.sibling=f,i.child=l,ru(null,l),l=i.child,f=e.child.memoizedState,f===null?f=Kh(r):(h=f.cachePool,h!==null?(w=An._currentValue,h=h.parent!==w?{parent:w,pool:w}:h):h=Ng(),f={baseLanes:f.baseLanes|r,cachePool:h}),l.memoizedState=f,l.childLanes=Qh(e,M,r),i.memoizedState=Zh,ru(e.child,l)):(Pr(i),r=e.child,e=r.sibling,r=Qa(r,{mode:"visible",children:l.children}),r.return=i,r.sibling=null,e!==null&&(M=i.deletions,M===null?(i.deletions=[e],i.flags|=16):M.push(e)),i.child=r,i.memoizedState=null,r)}function Jh(e,i){return i=Zc({mode:"visible",children:i},e.mode),i.return=e,e.child=i}function Zc(e,i){return e=fi(22,e,null,i),e.lanes=0,e}function Kc(e,i,r){return Us(i,e.child,null,r),e=Jh(i,i.pendingProps.children),e.flags|=2,i.memoizedState=null,e}function M1(e,i,r,l,f,h,M,w){if(r)return i.flags&256?(Pr(i),i.flags&=-257,Kc(e,i,w)):i.memoizedState!==null?(Ir(),i.child=e.child,i.flags|=128,null):(Ir(),h=f.fallback,M=i.mode,f=Zc({mode:"visible",children:f.children},M),h=Es(h,M,w,null),h.flags|=2,f.return=i,h.return=i,f.sibling=h,i.child=f,Us(i,e.child,null,w),f=i.child,f.memoizedState=Kh(w),f.childLanes=Qh(e,l,w),i.memoizedState=Zh,ru(null,f));if(Pr(i),Kp(h)){if(l=h.nextSibling&&h.nextSibling.dataset,l)var B=l.dgst;return l=B,l!==""&&(f=Error(a(419)),f.stack="",f.digest=l,Yl({value:f,source:null,stack:null})),Kc(e,i,w)}if(Cn||As(e,i,w,!1),l=(w&e.childLanes)!==0,Cn||l){if(Or.current!==null)return Kc(e,i,w);if(l=nn,l!==null&&(f=Er(l,w),f!==0&&f!==M.retryLane))throw M.retryLane=f,Ms(e,f),mi(l,e,f),Yh;return Zp(h)||mf(),Kc(e,i,w)}return Zp(h)?(i.flags|=192,i.child=e.child,null):(e=M.treeContext,on=$i(h.nextSibling),Bn=i,be=!0,Rr=null,Qi=!1,e!==null&&Tg(i,e),i=Jh(i,f.children),i.flags|=134221824,i)}function kv(e,i,r){e.lanes|=i;var l=e.alternate;l!==null&&(l.lanes|=i),Cc(e.return,i,r)}function Xv(e){for(var i=null;e!==null;){var r=e.alternate;r!==null&&Fc(r)===null&&(i=e),e=e.sibling}return i}function Qc(e,i,r,l,f,h){var M=e.memoizedState;M===null?e.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:l,tail:r,tailMode:f,treeForkCount:h}:(M.isBackwards=i,M.rendering=null,M.renderingStartTime=0,M.last=l,M.tail=r,M.tailMode=f,M.treeForkCount=h)}function $h(e){var i=e.child;for(e.child=null;i!==null;){var r=i.sibling;i.sibling=e.child,e.child=i,i=r}}function tp(e,i,r){var l=i.pendingProps,f=l.revealOrder,h=l.tail;l=l.children;var M=Yn.current;if(i.flags&128)return eu(i,M),null;var w=(M&2)!==0;if(w?(M=M&1|2,i.flags|=128):M&=1,eu(i,M),f==="backwards"&&e!==null?($h(e),On(e,i,l,r),$h(e)):On(e,i,l,r),l=be?Wl:0,!w&&e!==null&&(e.flags&128)!==0)t:for(e=i.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&kv(e,r,i);else if(e.tag===19)kv(e,r,i);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===i)break t;for(;e.sibling===null;){if(e.return===null||e.return===i)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(f){case"backwards":r=Xv(i.child),r===null?(f=i.child,i.child=null):(f=r.sibling,r.sibling=null,$h(i)),Qc(i,!0,f,null,h,l);break;case"unstable_legacy-backwards":for(r=null,f=i.child,i.child=null;f!==null;){if(e=f.alternate,e!==null&&Fc(e)===null){i.child=f;break}e=f.sibling,f.sibling=r,r=f,f=e}Qc(i,!0,r,null,h,l);break;case"together":Qc(i,!1,null,null,void 0,l);break;case"independent":i.memoizedState=null;break;default:r=Xv(i.child),r===null?(f=i.child,i.child=null):(f=r.sibling,r.sibling=null),Qc(i,!1,f,r,h,l)}return i.child}function qv(e,i,r){var l=i.pendingProps;return wr(i,i.type,l.value),On(e,i,l.children,r),i.child}function ir(e,i,r){if(e!==null&&(i.dependencies=e.dependencies),Hr|=i.lanes,(r&i.childLanes)===0)if(e!==null){if(As(e,i,r,!1),(r&i.childLanes)===0)return null}else return null;if(e!==null&&i.child!==e.child)throw Error(a(153));if(i.child!==null){for(e=i.child,r=Qa(e,e.pendingProps),i.child=r,r.return=i;e.sibling!==null;)e=e.sibling,r=r.sibling=Qa(e,e.pendingProps),r.return=i;r.sibling=null}return i.child}function ep(e,i){return(e.lanes&i)!==0?!0:(e=e.dependencies,!!(e!==null&&wc(e)))}function E1(e,i,r){switch(i.tag){case 3:fe(i,i.stateNode.containerInfo),wr(i,An,e.memoizedState.cache),Ts();break;case 27:case 5:oe(i);break;case 4:fe(i,i.stateNode.containerInfo);break;case 10:wr(i,i.type,i.memoizedProps.value);break;case 31:if(i.memoizedState!==null)return i.flags|=128,Ah(i),null;break;case 13:var l=i.memoizedState;if(l!==null){if(l.dehydrated!==null)return Pr(i),i.flags|=128,null;l=As(e,i,r,!1);var f=i.child.childLanes;return l||(r&f)!==0?Vv(e,i,r):(Pr(i),e=ir(e,i,r),e!==null?e.sibling:null)}Pr(i);break;case 19:if(i.flags&128)return tp(e,i,r);if(f=(e.flags&128)!==0,l=(r&i.childLanes)!==0,l||(As(e,i,r,!1),l=(r&i.childLanes)!==0),f){if(l)return tp(e,i,r);i.flags|=128}if(f=i.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),eu(i,Yn.current),l)break;return null;case 22:return i.lanes=0,Iv(e,i,r,i.pendingProps);case 24:wr(i,An,e.memoizedState.cache)}return ir(e,i,r)}function Wv(e,i,r){if(e!==null)if(e.memoizedProps!==i.pendingProps)Cn=!0;else{if(!ep(e,r)&&(i.flags&128)===0)return Cn=!1,E1(e,i,r);Cn=(e.flags&131072)!==0}else Cn=!1,be&&(i.flags&1048576)!==0&&Eg(i,Wl,i.index);switch(i.lanes=0,i.tag){case 16:t:{var l=i.pendingProps;if(e=Ns(i.elementType),i.type=e,typeof e=="function")lh(e)?(l=Os(e,l),i.tag=1,i=Hv(null,i,e,l,r)):(i.tag=0,i=jh(null,i,e,l,r));else{if(e!=null){var f=e.$$typeof;if(f===k){i.tag=11,i=Lv(null,i,e,l,r);break t}else if(f===et){i.tag=14,i=Ov(null,i,e,l,r);break t}else if(f===tt){i.tag=10,i.type=e,i=qv(null,i,r);break t}}throw i=Nt(e)||e,Error(a(306,i,""))}}return i;case 0:return jh(e,i,i.type,i.pendingProps,r);case 1:return l=i.type,f=Os(l,i.pendingProps),Hv(e,i,l,f,r);case 3:t:{if(fe(i,i.stateNode.containerInfo),e===null)throw Error(a(387));l=i.pendingProps;var h=i.memoizedState;f=h.element,yh(e,i),tu(i,l,null,r);var M=i.memoizedState;if(l=M.cache,wr(i,An,l),l!==h.cache&&mh(i,[An],r,!0),$l(),l=M.element,h.isDehydrated)if(h={element:l,isDehydrated:!1,cache:M.cache},i.updateQueue.baseState=h,i.memoizedState=h,i.flags&256){i=Gv(e,i,l,r);break t}else if(l!==f){f=ji(Error(a(424)),i),Yl(f),i=Gv(e,i,l,r);break t}else for(e=i.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,on=$i(e.firstChild),Bn=i,be=!0,Rr=null,Qi=!0,r=Ig(i,null,l,r),i.child=r;r;)r.flags=r.flags&-3|134221824,r=r.sibling;else{if(Ts(),l===f){i=ir(e,i,r);break t}On(e,i,l,r)}i=i.child}return i;case 26:return Do(e,i),e===null?(r=gS(i.type,null,i.pendingProps,null))?i.memoizedState=r:be||(i.stateNode=Kx(i.type,i.pendingProps,de.current,i)):i.memoizedState=gS(i.type,e.memoizedProps,i.pendingProps,e.memoizedState),null;case 27:return oe(i),e===null&&be&&(l=i.stateNode=hS(i.type,i.pendingProps,de.current),Bn=i,Qi=!0,f=on,Xr(i.type)?(Qp=f,on=$i(l.firstChild)):on=f),On(e,i,i.pendingProps.children,r),Do(e,i),e===null&&(i.flags|=4194304),i.child;case 5:return e===null&&be&&((f=l=on)&&(l=gb(l,i.type,i.pendingProps,Qi),l!==null?(i.stateNode=l,Bn=i,on=$i(l.firstChild),Qi=!1,f=!0):f=!1),f||Cr(i)),oe(i),f=i.type,h=i.pendingProps,M=e!==null?e.memoizedProps:null,l=h.children,Vp(f,h)?l=null:M!==null&&Vp(f,M)&&(i.flags|=32),i.memoizedState!==null&&(f=wh(e,i,d1,null,null,r),Zo._currentValue=f),Do(e,i),On(e,i,l,r),i.child;case 6:return e===null&&be&&((e=r=on)&&(r=vb(r,i.pendingProps,Qi),r!==null?(i.stateNode=r,Bn=i,on=null,e=!0):e=!1),e||Cr(i)),null;case 13:return Vv(e,i,r);case 4:return fe(i,i.stateNode.containerInfo),l=i.pendingProps,e===null?i.child=Us(i,null,l,r):On(e,i,l,r),i.child;case 11:return Lv(e,i,i.type,i.pendingProps,r);case 7:return l=i.pendingProps,Do(e,i),On(e,i,l,r),i.child;case 8:return On(e,i,i.pendingProps.children,r),i.child;case 12:return On(e,i,i.pendingProps.children,r),i.child;case 10:return qv(e,i,r);case 9:return f=i.type._context,l=i.pendingProps.children,Rs(i),f=qn(f),l=l(f),i.flags|=1,On(e,i,l,r),i.child;case 14:return Ov(e,i,i.type,i.pendingProps,r);case 15:return Pv(e,i,i.type,i.pendingProps,r);case 19:return tp(e,i,r);case 31:return y1(e,i,r);case 22:return Iv(e,i,r,i.pendingProps);case 24:return Rs(i),l=qn(An),e===null?(f=vh(),f===null&&(f=nn,h=_h(),f.pooledCache=h,h.refCount++,h!==null&&(f.pooledCacheLanes|=r),f=h),i.memoizedState={parent:l,cache:f},Sh(i),wr(i,An,f)):((e.lanes&r)!==0&&(yh(e,i),tu(i,null,null,r),$l()),f=e.memoizedState,h=i.memoizedState,f.parent!==l?(f={parent:l,cache:l},i.memoizedState=f,i.lanes===0&&(i.memoizedState=i.updateQueue.baseState=f),wr(i,An,l)):(l=h.cache,wr(i,An,l),l!==f.cache&&mh(i,[An],r,!0))),On(e,i,i.pendingProps.children,r),i.child;case 30:return i.stateNode===null&&(i.stateNode={autoName:null,paired:null,clones:null,ref:null}),l=i.pendingProps,l.name!=null&&l.name!=="auto"?i.flags|=e===null?18882560:18874368:be&&Ac(i),e!==null&&e.memoizedProps.name!==l.name?i.flags|=4194816:Do(e,i),On(e,i,l.children,r),i.child;case 29:throw i.pendingProps}throw Error(a(156,i.tag))}function ar(e){e.flags|=4}function np(e,i,r,l,f){var h;if((h=(e.mode&32)!==0)&&(h=r===null?yS(i,l):yS(i,l)&&(l.src!==r.src||l.srcSet!==r.srcSet)),h){if(e.flags|=16777216,(f&335544128)===f)if(e.stateNode.complete)e.flags|=8192;else if(Rx())e.flags|=8192;else throw Ds=Lc,xh}else e.flags&=-16777217}function Yv(e,i){if(i.type!=="stylesheet"||(i.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!MS(i))if(Rx())e.flags|=8192;else throw Ds=Lc,xh}function Jc(e,i){i!==null&&(e.flags|=4),e.flags&16384&&(i=e.tag!==22?lo():536870912,e.lanes|=i,Io|=i)}function su(e,i){if(!be)switch(e.tailMode){case"visible":break;case"collapsed":for(var r=e.tail,l=null;r!==null;)r.alternate!==null&&(l=r),r=r.sibling;l===null?i||e.tail===null?e.tail=null:e.tail.sibling=null:l.sibling=null;break;default:for(i=e.tail,r=null;i!==null;)i.alternate!==null&&(r=i),i=i.sibling;r===null?e.tail=null:r.sibling=null}}function ln(e){var i=e.alternate!==null&&e.alternate.child===e.child,r=0,l=0;if(i)for(var f=e.child;f!==null;)r|=f.lanes|f.childLanes,l|=f.subtreeFlags&1206910976,l|=f.flags&1206910976,f.return=e,f=f.sibling;else for(f=e.child;f!==null;)r|=f.lanes|f.childLanes,l|=f.subtreeFlags,l|=f.flags,f.return=e,f=f.sibling;return e.subtreeFlags|=l,e.childLanes=r,i}function T1(e,i,r){var l=i.pendingProps;switch(fh(i),i.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ln(i),null;case 1:return ln(i),null;case 3:return r=i.stateNode,l=null,e!==null&&(l=e.memoizedState.cache),i.memoizedState.cache!==l&&(i.flags|=2048),tr(An),j(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(To(i)?ar(i):e===null||e.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,hh())),ln(i),null;case 26:var f=i.type,h=i.memoizedState;return e===null?(ar(i),h!==null?(ln(i),Yv(i,h)):(ln(i),np(i,f,null,l,r))):h?h!==e.memoizedState?(ar(i),ln(i),Yv(i,h)):(ln(i),i.flags&=-16777217):(e=e.memoizedProps,e!==l&&ar(i),ln(i),np(i,f,e,l,r)),null;case 27:if(Re(i),r=de.current,f=i.type,e!==null&&i.stateNode!=null)e.memoizedProps!==l&&ar(i);else{if(!l){if(i.stateNode===null)throw Error(a(166));return ln(i),i.subtreeFlags&=-33554433,null}e=Ct.current,To(i)?bg(i):(e=hS(f,l,r),i.stateNode=e,ar(i))}return ln(i),i.subtreeFlags&=-33554433,null;case 5:if(Re(i),f=i.type,e!==null&&i.stateNode!=null)e.memoizedProps!==l&&ar(i);else{if(!l){if(i.stateNode===null)throw Error(a(166));return ln(i),i.subtreeFlags&=-33554433,null}if(h=Ct.current,To(i))bg(i);else{var M=gu(de.current);switch(h){case 1:h=M.createElementNS("http://www.w3.org/2000/svg",f);break;case 2:h=M.createElementNS("http://www.w3.org/1998/Math/MathML",f);break;default:switch(f){case"svg":h=M.createElementNS("http://www.w3.org/2000/svg",f);break;case"math":h=M.createElementNS("http://www.w3.org/1998/Math/MathML",f);break;case"script":h=M.createElement("div"),h.innerHTML="<script><\/script>",h=h.removeChild(h.firstChild);break;case"select":h=typeof l.is=="string"?M.createElement("select",{is:l.is}):M.createElement("select"),l.multiple?h.multiple=!0:l.size&&(h.size=l.size);break;default:h=typeof l.is=="string"?M.createElement(f,{is:l.is}):M.createElement(f)}}h[Ln]=i,h[Xn]=l;t:for(M=i.child;M!==null;){if(M.tag===5||M.tag===6)h.appendChild(M.stateNode);else if(M.tag!==4&&M.tag!==27&&M.child!==null){M.child.return=M,M=M.child;continue}if(M===i)break t;for(;M.sibling===null;){if(M.return===null||M.return===i)break t;M=M.return}M.sibling.return=M.return,M=M.sibling}i.stateNode=h;t:switch(Zn(h,f,l),f){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break t;case"img":l=!0;break t;default:l=!1}l&&ar(i)}}return ln(i),i.subtreeFlags&=-33554433,np(i,i.type,e===null?null:e.memoizedProps,i.pendingProps,r),null;case 6:if(e&&i.stateNode!=null)e.memoizedProps!==l&&ar(i);else{if(typeof l!="string"&&i.stateNode===null)throw Error(a(166));if(e=de.current,To(i)){if(e=i.stateNode,r=i.memoizedProps,l=null,f=Bn,f!==null)switch(f.tag){case 27:case 5:l=f.memoizedProps}e[Ln]=i,e=!!(e.nodeValue===r||l!==null&&l.suppressHydrationWarning===!0||Wx(e.nodeValue,r)),e||Cr(i,!0)}else e=gu(e).createTextNode(l),e[Ln]=i,i.stateNode=e}return ln(i),null;case 31:if(r=i.memoizedState,e===null||e.memoizedState!==null){if(l=To(i),r!==null){if(e===null){if(!l)throw Error(a(318));if(e=i.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(a(557));e[Ln]=i}else Ts(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;ln(i),e=!1}else r=hh(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=r),e=!0;if(!e)return i.flags&256?(Ri(i),i):(Ri(i),null);if((i.flags&128)!==0)throw Error(a(558))}return ln(i),null;case 13:if(l=i.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(f=To(i),l!==null&&l.dehydrated!==null){if(e===null){if(!f)throw Error(a(318));if(f=i.memoizedState,f=f!==null?f.dehydrated:null,!f)throw Error(a(317));f[Ln]=i}else Ts(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;ln(i),f=!1}else f=hh(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=f),f=!0;if(!f)return i.flags&256?(Ri(i),i):(Ri(i),null)}return Ri(i),(i.flags&128)!==0?(i.lanes=r,i):(r=l!==null,e=e!==null&&e.memoizedState!==null,r&&(l=i.child,f=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(f=l.alternate.memoizedState.cachePool.pool),h=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(h=l.memoizedState.cachePool.pool),h!==f&&(l.flags|=2048)),r!==e&&r&&(i.child.flags|=8192),Jc(i,i.updateQueue),ln(i),null);case 4:return j(),e===null&&Fp(i.stateNode.containerInfo),i.flags|=67108864,ln(i),null;case 10:return tr(i.type),ln(i),null;case 19:if(Rh(i),l=i.memoizedState,l===null)return ln(i),null;if(f=(i.flags&128)!==0,h=l.rendering,h===null)if(f)su(l,!1);else{if(yn!==0||e!==null&&(e.flags&128)!==0)for(e=i.child;e!==null;){if(h=Fc(e),h!==null){for(i.flags|=128,su(l,!1),e=h.updateQueue,i.updateQueue=e,Jc(i,e),i.subtreeFlags=0,e=r,r=i.child;r!==null;)Sg(r,e),r=r.sibling;return eu(i,Yn.current&1|2),be&&Ja(i,l.treeForkCount),i.child}e=e.sibling}l.tail!==null&&dt()>ff&&(i.flags|=128,f=!0,su(l,!1),i.lanes=4194304)}else{if(!f)if(e=Fc(h),e!==null){if(i.flags|=128,f=!0,e=e.updateQueue,i.updateQueue=e,Jc(i,e),su(l,!0),l.tail===null&&l.tailMode!=="collapsed"&&l.tailMode!=="visible"&&!h.alternate&&!be)return ln(i),null}else 2*dt()-l.renderingStartTime>ff&&r!==536870912&&(i.flags|=128,f=!0,su(l,!1),i.lanes=4194304);l.isBackwards?(h.sibling=i.child,i.child=h):(e=l.last,e!==null?e.sibling=h:i.child=h,l.last=h)}if(l.tail!==null){e=l.tail;t:{for(r=e;r!==null;){if(r.alternate!==null){r=!1;break t}r=r.sibling}r=!0}return l.rendering=e,l.tail=e.sibling,l.renderingStartTime=dt(),e.sibling=null,h=Yn.current,h=f?h&1|2:h&1,l.tailMode==="visible"||l.tailMode==="collapsed"||!r||be?eu(i,h):(r=h,se(Wn,i),se(Yn,r),$n===null&&($n=i)),be&&Ja(i,l.treeForkCount),e}return ln(i),null;case 22:case 23:return Ri(i),bh(),l=i.memoizedState!==null,e!==null?e.memoizedState!==null!==l&&(i.flags|=8192):l&&(i.flags|=8192),l?(r&536870912)!==0&&(i.flags&128)===0&&(ln(i),i.subtreeFlags&6&&(i.flags|=8192)):ln(i),r=i.updateQueue,r!==null&&Jc(i,r.retryQueue),r=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),l=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(l=i.memoizedState.cachePool.pool),l!==r&&(i.flags|=2048),e!==null&&Fe(ws),null;case 24:return r=null,e!==null&&(r=e.memoizedState.cache),i.memoizedState.cache!==r&&(i.flags|=2048),tr(An),ln(i),null;case 25:return null;case 30:return i.flags|=33554432,ln(i),null}throw Error(a(156,i.tag))}function b1(e,i){switch(fh(i),i.tag){case 1:return e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 3:return tr(An),j(),e=i.flags,(e&65536)!==0&&(e&128)===0?(i.flags=e&-65537|128,i):null;case 26:case 27:case 5:return Re(i),null;case 31:if(i.memoizedState!==null){if(Ri(i),i.alternate===null)throw Error(a(340));Ts()}return e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 13:if(Ri(i),e=i.memoizedState,e!==null&&e.dehydrated!==null){if(i.alternate===null)throw Error(a(340));Ts()}return e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 19:return Rh(i),e=i.flags,e&65536?(i.flags=e&-65537|128,e=i.memoizedState,e!==null&&(e.rendering=null,e.tail=null),i.flags|=4,i):null;case 4:return j(),null;case 10:return tr(i.type),null;case 22:case 23:return Ri(i),bh(),e!==null&&Fe(ws),e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 24:return tr(An),null;case 25:return null;default:return null}}function jv(e,i){switch(fh(i),i.tag){case 3:tr(An),j();break;case 26:case 27:case 5:Re(i);break;case 4:j();break;case 31:i.memoizedState!==null&&Ri(i);break;case 13:Ri(i);break;case 19:Rh(i);break;case 10:tr(i.type);break;case 22:case 23:Ri(i),bh(),e!==null&&Fe(ws);break;case 24:tr(An)}}function ou(e,i){try{var r=i.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var f=l.next;r=f;do{if((r.tag&e)===e){l=void 0;var h=r.create,M=r.inst;l=h(),M.destroy=l}r=r.next}while(r!==f)}}catch(w){Ke(i,i.return,w)}}function Fr(e,i,r){try{var l=i.updateQueue,f=l!==null?l.lastEffect:null;if(f!==null){var h=f.next;l=h;do{if((l.tag&e)===e){var M=l.inst,w=M.destroy;if(w!==void 0){M.destroy=void 0,f=i;var B=r,$=w;try{$()}catch(ut){Ke(f,B,ut)}}}l=l.next}while(l!==h)}}catch(ut){Ke(i,i.return,ut)}}function Zv(e){var i=e.updateQueue;if(i!==null){var r=e.stateNode;try{zg(i,r)}catch(l){Ke(e,e.return,l)}}}function Kv(e,i,r){r.props=Os(e.type,e.memoizedProps),r.state=e.memoizedState;try{r.componentWillUnmount()}catch(l){Ke(e,i,l)}}function Ta(e,i){try{var r=e.ref;if(r!==null){switch(e.tag){case 26:case 27:case 5:var l=e.stateNode;break;case 30:var f=e.stateNode,h=Za(e.memoizedProps,f);(f.ref===null||f.ref.name!==h)&&(f.ref=iS(h)),l=f.ref;break;case 7:if(e.stateNode===null){var M=new Ui(e);g(e.child,!1,mb,M,void 0,void 0),e.stateNode=M}l=e.stateNode;break;default:l=e.stateNode}typeof r=="function"?e.refCleanup=r(l):r.current=l}}catch(w){Ke(e,i,w)}}function jn(e,i){var r=e.ref,l=e.refCleanup;if(r!==null)if(typeof l=="function")try{l()}catch(f){Ke(e,i,f)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof r=="function")try{r(null)}catch(f){Ke(e,i,f)}else r.current=null}function $c(e,i){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&i!==null)for(var r=0;r<i.length;r++)uS(e.stateNode,i[r])}function Qv(e){for(var i=e.return;i!==null&&(ap(i)&&uS(e.stateNode,i.stateNode),!ip(i));)i=i.return}function lu(e){for(var i=e.return;i!==null&&(ap(i)&&_b(e.stateNode,i.stateNode),!ip(i));)i=i.return}function ip(e){return e.tag===5||e.tag===3||e.tag===27}function ap(e){return e&&e.tag===7&&e.stateNode!==null}function rp(e){var i=e.type,r=e.memoizedProps,l=e.stateNode;try{t:switch(i){case"button":case"input":case"select":case"textarea":r.autoFocus&&l.focus();break t;case"img":r.src?l.src=r.src:r.srcSet&&(l.srcset=r.srcSet)}}catch(f){Ke(e,e.return,f)}}function sp(e,i,r){try{var l=e.stateNode;Q1(l,e.type,r,i),l[Xn]=i}catch(f){Ke(e,e.return,f)}}function Jv(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Xr(e.type)||e.tag===4}function op(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||Jv(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Xr(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function lp(e,i,r,l){var f=e.tag;if(f===5||f===6)f=e.stateNode,i?(r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r).insertBefore(f,i):(i=r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r,i.appendChild(f),r=r._reactRootContainer,r!=null||i.onclick!==null||(i.onclick=ya)),$c(e,l),ce=!0;else if(f!==4&&(f===27&&($c(e,l),l=null,Xr(e.type)&&(r=e.stateNode,i=null)),e=e.child,e!==null))for(lp(e,i,r,l),e=e.sibling;e!==null;)lp(e,i,r,l),e=e.sibling}function tf(e,i,r,l){var f=e.tag;if(f===5||f===6)f=e.stateNode,i?r.insertBefore(f,i):r.appendChild(f),$c(e,l),ce=!0;else if(f!==4&&(f===27&&($c(e,l),l=null,Xr(e.type)&&(r=e.stateNode)),e=e.child,e!==null))for(tf(e,i,r,l),e=e.sibling;e!==null;)tf(e,i,r,l),e=e.sibling}function $v(e){var i=e.stateNode,r=e.memoizedProps;try{for(var l=e.type,f=i.attributes;f.length;)i.removeAttributeNode(f[0]);Zn(i,l,r),i[Ln]=e,i[Xn]=r}catch(h){Ke(e,e.return,h)}}var ef=!1,Ci=null;function tx(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(ef=!0)}var ba=null;function ex(){var e=ba;return ba=null,e}var di=0;function Uo(e,i,r,l,f){return di=0,nx(e.child,i,r,l,f)}function nx(e,i,r,l,f){for(var h=!1;e!==null;){if(e.tag===5){var M=e.stateNode;if(l!==null){var w=qp(M);l.push(w),w.view&&(h=!0)}else h||qp(M).view&&(h=!0);ef=!0,eS(M,di===0?i:i+"_"+di,r),di++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&f||nx(e.child,i,r,l,f)&&(h=!0));e=e.sibling}return h}function Aa(e,i){for(;e!==null;)e.tag===5?nS(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&i||Aa(e.child,i)),e=e.sibling}function nf(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(nf(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var i=e.memoizedProps;if(i.name==null||i.name==="auto")throw Error(a(544));var r=i.name;i=Ka(i.default,i.share),i!=="none"&&(Uo(e,r,i,null,!1)||Aa(e.child,!1))}e=e.sibling}}function up(e,i){if(e.tag===30){var r=e.stateNode,l=e.memoizedProps,f=Za(l,r),h=Ka(l.default,r.paired?l.share:l.enter);h!=="none"?Uo(e,f,h,null,!1)?(nf(e),r.paired||i||Ho(e,l.onEnter)):Aa(e.child,!1):nf(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)up(e,i),e=e.sibling;else nf(e)}function cp(e){if(Ci!==null&&Ci.size!==0){var i=Ci;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var r=e.memoizedProps,l=r.name;if(l!=null&&l!=="auto"){var f=i.get(l);if(f!==void 0){var h=Ka(r.default,r.share);if(h!=="none"&&(Uo(e,l,h,null,!1)?(h=e.stateNode,f.paired=h,h.paired=f,Ho(e,r.onShare)):Aa(e.child,!1)),i.delete(l),i.size===0)break}}}cp(e)}e=e.sibling}}}function fp(e){if(e.tag===30){var i=e.memoizedProps,r=Za(i,e.stateNode),l=Ci!==null?Ci.get(r):void 0,f=Ka(i.default,l!==void 0?i.share:i.exit);f!=="none"&&(Uo(e,r,f,null,!1)?l!==void 0?(f=e.stateNode,l.paired=f,f.paired=l,Ci.delete(r),Ho(e,i.onShare)):Ho(e,i.onExit):Aa(e.child,!1)),Ci!==null&&cp(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)fp(e),e=e.sibling;else Ci!==null&&cp(e)}function ix(e){for(e=e.child;e!==null;){if(e.tag===30){var i=e.memoizedProps,r=Za(i,e.stateNode);i=Ka(i.default,i.update),e.flags&=-5,i!=="none"&&Uo(e,r,i,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&ix(e);e=e.sibling}}function dp(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var i=e.stateNode;i.paired!==null&&(i.paired=null,Aa(e.child,!1))}dp(e)}e=e.sibling}}function af(e){if(e.tag===30)e.stateNode.paired=null,Aa(e.child,!1),dp(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)af(e),e=e.sibling;else dp(e)}function ax(e){for(e=e.child;e!==null;)e.tag===30?Aa(e.child,!1):(e.subtreeFlags&33554432)!==0&&ax(e),e=e.sibling}function hp(e,i,r,l,f,h,M){for(var w=!1;i!==null;){if(i.tag===5){var B=i.stateNode;if(h!==null&&di<h.length){var $=h[di],ut=qp(B);($.view||ut.view)&&(w=!0);var xt;if(xt=(e.flags&4)===0)if(ut.clip)xt=!0;else{xt=$.rect;var Z=ut.rect;xt=xt.y!==Z.y||xt.x!==Z.x||xt.height!==Z.height||xt.width!==Z.width}xt&&(e.flags|=4),ut.abs?ut=!$.abs:($=$.rect,ut=ut.rect,ut=$.height!==ut.height||$.width!==ut.width),ut&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&eS(B,di===0?r:r+"_"+di,f),w&&(e.flags&4)!==0||(ba===null&&(ba=[]),ba.push(B,di===0?l:l+"_"+di,i.memoizedProps)),di++}else(i.tag!==22||i.memoizedState===null)&&(i.tag===30&&M?e.flags|=i.flags&32:hp(e,i.child,r,l,f,h,M)&&(w=!0));i=i.sibling}return w}function rx(e,i){for(e=e.child;e!==null;){if(e.tag===30){var r=e.memoizedProps,l=e.stateNode,f=Za(r,l),h=Ka(r.default,r.update),M;M=e.memoizedState,e.memoizedState=null,l=e;var w=e.child;di=0,f=hp(l,w,f,f,h,M,!1),(e.flags&4)!==0&&f&&Ho(e,r.onUpdate)}else(e.subtreeFlags&33554432)!==0&&rx(e);e=e.sibling}}var Hn=!1,Ye=!1,Ra=!1,pp=!1,sx=typeof WeakSet=="function"?WeakSet:Set,Gn=null,Ca=!1,uu=!1,rf=!1,mp=!1;function A1(e,i,r){if(e=e.containerInfo,Hp=Ko,e=cg(e),eh(e)){if("selectionStart"in e)var l={start:e.selectionStart,end:e.selectionEnd};else t:{l=(l=e.ownerDocument)&&l.defaultView||window;var f=l.getSelection&&l.getSelection();if(f&&f.rangeCount!==0){l=f.anchorNode;var h=f.anchorOffset,M=f.focusNode;f=f.focusOffset;try{l.nodeType,M.nodeType}catch{l=null;break t}var w=0,B=-1,$=-1,ut=0,xt=0,Z=e,ot=null;e:for(;;){for(var Vt;Z!==l||h!==0&&Z.nodeType!==3||(B=w+h),Z!==M||f!==0&&Z.nodeType!==3||($=w+f),Z.nodeType===3&&(w+=Z.nodeValue.length),(Vt=Z.firstChild)!==null;)ot=Z,Z=Vt;for(;;){if(Z===e)break e;if(ot===l&&++ut===h&&(B=w),ot===M&&++xt===f&&($=w),(Vt=Z.nextSibling)!==null)break;Z=ot,ot=Z.parentNode}Z=Vt}l=B===-1||$===-1?null:{start:B,end:$}}else l=null}l=l||{start:0,end:0}}else l=null;for(Gp={focusedElem:e,selectionRange:l},Ko=!1,r=(r&335544064)===r,Gn=i,i=r?9270:1024;Gn!==null;){if(e=Gn,r&&(l=e.deletions,l!==null))for(h=0;h<l.length;h++)r&&fp(l[h]);if(e.alternate===null&&(e.flags&2)!==0)r&&tx(e),sf(r);else{if(e.tag===22){if(l=e.alternate,e.memoizedState!==null){l!==null&&l.memoizedState===null&&r&&fp(l),sf(r);continue}else if(l!==null&&l.memoizedState!==null){r&&tx(e),sf(r);continue}}l=e.child,(e.subtreeFlags&i)!==0&&l!==null?(l.return=e,Gn=l):(r&&ix(e),sf(r))}}Ci=null}function sf(e){for(;Gn!==null;){var i=Gn,r=e,l=i.alternate,f=i.flags;switch(i.tag){case 0:case 11:case 15:break;case 1:if((f&1024)!==0&&l!==null){r=void 0,f=l.memoizedProps,l=l.memoizedState;var h=i.stateNode;try{var M=Os(i.type,f);r=h.getSnapshotBeforeUpdate(M,l),h.__reactInternalSnapshotBeforeUpdate=r}catch(w){Ke(i,i.return,w)}}break;case 3:if((f&1024)!==0){if(l=i.stateNode.containerInfo,r=l.nodeType,r===9)jp(l);else if(r===1)switch(l.nodeName){case"HEAD":case"HTML":case"BODY":jp(l);break;default:l.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:r&&l!==null&&(r=Za(l.memoizedProps,l.stateNode),f=i.memoizedProps,f=Ka(f.default,f.update),f!=="none"&&Uo(l,r,f,l.memoizedState=[],!0));break;default:if((f&1024)!==0)throw Error(a(163))}if(l=i.sibling,l!==null){l.return=i.return,Gn=l;break}Gn=i.return}}function ox(e,i,r){var l=r.flags;switch(r.tag){case 0:case 11:case 15:wa(e,r),l&4&&ou(5,r);break;case 1:if(wa(e,r),l&4)if(e=r.stateNode,i===null)try{e.componentDidMount()}catch(M){Ke(r,r.return,M)}else{var f=Os(r.type,i.memoizedProps);i=i.memoizedState;try{e.componentDidUpdate(f,i,e.__reactInternalSnapshotBeforeUpdate)}catch(M){Ke(r,r.return,M)}}l&64&&Zv(r),l&512&&Ta(r,r.return);break;case 3:if(wa(e,r),l&64&&(e=r.updateQueue,e!==null)){if(i=null,r.child!==null)switch(r.child.tag){case 27:case 5:i=r.child.stateNode;break;case 1:i=r.child.stateNode}try{zg(e,i)}catch(M){Ke(r,r.return,M)}}break;case 27:i===null&&l&4&&$v(r);case 26:case 5:wa(e,r),i===null&&l&4&&rp(r),l&512&&Ta(r,r.return);break;case 12:wa(e,r);break;case 31:wa(e,r),l&4&&fx(e,r);break;case 13:wa(e,r),l&4&&dx(e,r),l&64&&(e=r.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(r=z1.bind(null,r),xb(e,r))));break;case 22:if(l=r.memoizedState!==null||Hn,!l){var h=i!==null&&i.memoizedState!==null||Ye;i=Hn,f=Ye,Hn=l,(Ye=h)&&!f?(l=2,(r.subtreeFlags&8772)!==0&&(l|=1),da(e,r,l)):wa(e,r),Hn=i,Ye=f}break;case 30:wa(e,r),l&512&&Ta(r,r.return);break;case 7:l&512&&Ta(r,r.return);default:wa(e,r)}}function _p(e,i){for(e=e.child;e!==null;)lx(e,i),e=e.sibling}function lx(e,i){switch(e.tag){case 5:case 26:try{var r=e.stateNode;if(i){var l=r.style;typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"}else{var f=e.stateNode,h=e.memoizedProps.style,M=h!=null&&h.hasOwnProperty("display")?h.display:null;f.style.display=M==null||typeof M=="boolean"?"":(""+M).trim()}}catch(B){Ke(e,e.return,B)}gp(e,i);break;case 6:try{e.stateNode.nodeValue=i?"":e.memoizedProps,ce=!0}catch(B){Ke(e,e.return,B)}break;case 18:try{var w=e.stateNode;i?tS(w,!0):tS(e.stateNode,!1)}catch(B){Ke(e,e.return,B)}break;case 22:case 23:e.memoizedState===null&&_p(e,i);break;default:_p(e,i)}}function gp(e,i){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var r=e,l=i;switch(r.tag){case 4:lx(r,l);break t;case 22:r.memoizedState===null&&gp(r,l);break t;default:gp(r,l)}}e=e.sibling}}function ux(e){var i=e.alternate;i!==null&&(e.alternate=null,ux(i)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(i=e.stateNode,i!==null&&Lt(i)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var cn=null,hi=!1;function ca(e,i,r){for(r=r.child;r!==null;)cx(e,i,r),r=r.sibling}function cx(e,i,r){if(ae&&typeof ae.onCommitFiberUnmount=="function")try{ae.onCommitFiberUnmount(te,r)}catch{}switch(r.tag){case 26:Ye||jn(r,i),ca(e,i,r),r.memoizedState?r.memoizedState.count--:r.stateNode&&!Ye&&(r=r.stateNode,r.parentNode.removeChild(r));break;case 27:Ye||jn(r,i),lu(r);var l=cn,f=hi;Xr(r.type)&&(cn=r.stateNode,hi=!1),ca(e,i,r),pS(r.stateNode,r.type,r.memoizedProps),cn=l,hi=f;break;case 5:Ye||jn(r,i),lu(r);case 6:if(r.tag===6&&lu(r),l=cn,f=hi,cn=null,ca(e,i,r),cn=l,hi=f,cn!==null)if(hi)try{(cn.nodeType===9?cn.body:cn.nodeName==="HTML"?cn.ownerDocument.body:cn).removeChild(r.stateNode),ce=!0}catch(h){Ke(r,i,h)}else try{cn.removeChild(r.stateNode),ce=!0}catch(h){Ke(r,i,h)}break;case 18:cn!==null&&(hi?(e=cn,$x(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,r.stateNode),Qo(e)):$x(cn,r.stateNode));break;case 4:l=cn,f=hi,cn=r.stateNode.containerInfo,hi=!0,ca(e,i,r),cn=l,hi=f;break;case 0:case 11:case 14:case 15:Fr(2,r,i),Ye||Fr(4,r,i),ca(e,i,r);break;case 1:Ye||(jn(r,i),l=r.stateNode,typeof l.componentWillUnmount=="function"&&Kv(r,i,l)),ca(e,i,r);break;case 21:ca(e,i,r);break;case 22:Ye=(l=Ye)||r.memoizedState!==null,ca(e,i,r),Ye=l;break;case 30:jn(r,i),ca(e,i,r);break;case 7:Ye||jn(r,i),ca(e,i,r);break;default:ca(e,i,r)}}function fx(e,i){if(i.memoizedState===null&&(e=i.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Qo(e)}catch(r){Ke(i,i.return,r)}}}function dx(e,i){if(i.memoizedState===null&&(e=i.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Qo(e)}catch(r){Ke(i,i.return,r)}}function R1(e){switch(e.tag){case 31:case 13:case 19:var i=e.stateNode;return i===null&&(i=e.stateNode=new sx),i;case 22:return e=e.stateNode,i=e._retryCache,i===null&&(i=e._retryCache=new sx),i;default:throw Error(a(435,e.tag))}}function of(e,i){var r=R1(e);i.forEach(function(l){if(!r.has(l)){r.add(l);var f=B1.bind(null,e,l);l.then(f,f)}})}function si(e,i,r){var l=i.deletions;if(l!==null)for(var f=0;f<l.length;f++){var h=l[f],M=e,w=i,B=w;t:for(;B!==null;){switch(B.tag){case 27:if(Xr(B.type)){cn=B.stateNode,hi=!1;break t}break;case 5:cn=B.stateNode,hi=!1;break t;case 3:case 4:cn=B.stateNode.containerInfo,hi=!0;break t}B=B.return}if(cn===null)throw Error(a(160));cx(M,w,h),cn=null,hi=!1,M=h.alternate,M!==null&&(M.return=null),h.return=null}if(i.subtreeFlags&13886)for(i=i.child;i!==null;)hx(i,e,r),i=i.sibling}var fa=null;function hx(e,i,r){var l=e.alternate,f=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(f&4&&(l=e.updateQueue,l=l!==null?l.events:null,l!==null))for(var h=0;h<l.length;h++){var M=l[h];M.ref.impl=M.nextImpl}si(i,e,r),oi(e),f&4&&(Fr(3,e,e.return),ou(3,e),Fr(5,e,e.return));break;case 1:si(i,e,r),oi(e),f&512&&(Ye||l===null||jn(l,l.return)),f&64&&Hn&&(e=e.updateQueue,e!==null&&(i=e.callbacks,i!==null&&(r=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=r===null?i:r.concat(i))));break;case 26:if(h=fa,si(i,e,r),oi(e),f&512&&(Ye||l===null||jn(l,l.return)),f&4)if(f=l!==null?l.memoizedState:null,r=e.memoizedState,l===null)if(r===null)if(e.stateNode===null)if(Hn)e.stateNode=Kx(e.type,e.memoizedProps,i.containerInfo,e);else{t:{i=e.type,r=e.memoizedProps,f=h.ownerDocument||h;e:switch(i){case"title":l=f.getElementsByTagName("title")[0],(!l||l[Ut]||l[Ln]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=f.createElement(i),f.head.insertBefore(l,f.querySelector("head > title"))),Zn(l,i,r),l[Ln]=e,Bt(l),i=l;break t;case"link":if(h=SS("link","href",f).get(i+(r.href||""))){for(M=0;M<h.length;M++)if(l=h[M],l.getAttribute("href")===(r.href==null||r.href===""?null:r.href)&&l.getAttribute("rel")===(r.rel==null?null:r.rel)&&l.getAttribute("title")===(r.title==null?null:r.title)&&l.getAttribute("crossorigin")===(r.crossOrigin==null?null:r.crossOrigin)){h.splice(M,1);break e}}l=f.createElement(i),Zn(l,i,r),f.head.appendChild(l);break;case"meta":if(h=SS("meta","content",f).get(i+(r.content||""))){for(M=0;M<h.length;M++)if(l=h[M],l.getAttribute("content")===(r.content==null?null:""+r.content)&&l.getAttribute("name")===(r.name==null?null:r.name)&&l.getAttribute("property")===(r.property==null?null:r.property)&&l.getAttribute("http-equiv")===(r.httpEquiv==null?null:r.httpEquiv)&&l.getAttribute("charset")===(r.charSet==null?null:r.charSet)){h.splice(M,1);break e}}l=f.createElement(i),Zn(l,i,r),f.head.appendChild(l);break;default:throw Error(a(468,i))}l[Ln]=e,Bt(l),i=l}e.stateNode=i}else Hn||em(h,e.type,e.stateNode);else e.stateNode=xS(h,r,e.memoizedProps);else f!==r?(f===null?(i=l.stateNode,i===null||Ye||i.parentNode.removeChild(i)):f.count--,r===null?Hn||em(h,e.type,e.stateNode):xS(h,r,e.memoizedProps)):r===null&&e.stateNode!==null&&sp(e,e.memoizedProps,l.memoizedProps);break;case 27:si(i,e,r),oi(e),f&512&&(Ye||l===null||jn(l,l.return)),l!==null&&f&4&&sp(e,e.memoizedProps,l.memoizedProps);break;case 5:if(h=Ra,Ra=!1,si(i,e,r),Ra=h,oi(e),f&512&&(Ye||l===null||jn(l,l.return)),e.flags&32){i=e.stateNode;try{po(i,""),ce=!0}catch(ut){Ke(e,e.return,ut)}}f&4&&e.stateNode!=null&&(i=e.memoizedProps,sp(e,i,l!==null?l.memoizedProps:i)),f&1024&&(pp=!0);break;case 6:if(si(i,e,r),oi(e),f&4){if(e.stateNode===null)throw Error(a(162));i=e.memoizedProps,r=e.stateNode;try{r.nodeValue=i,ce=!0}catch(ut){Ke(e,e.return,ut)}}break;case 3:if(ce=!1,Mf=null,h=fa,fa=vu(i.containerInfo),si(i,e,r),fa=h,oi(e),f&4&&l!==null&&l.memoizedState.isDehydrated)try{Qo(i.containerInfo)}catch(ut){Ke(e,e.return,ut)}pp&&(pp=!1,px(e)),ce=!1;break;case 4:f=Ra,Ra=Hn,l=xs(),h=fa,fa=vu(e.stateNode.containerInfo),si(i,e,r),oi(e),fa=h,ce&&uu&&(rf=!0),ce=l,Ra=f;break;case 12:si(i,e,r),oi(e);break;case 31:si(i,e,r),oi(e),f&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,of(e,i)));break;case 13:si(i,e,r),oi(e),e.child.flags&8192&&e.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(cf=dt()),f&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,of(e,i)));break;case 22:h=e.memoizedState!==null,M=l!==null&&l.memoizedState!==null;var w=Hn,B=Ye,$=Ra;Hn=w||h,Ra=$||h,Ye=B||M,si(i,e,r),Ye=B,Ra=$,Hn=w,oi(e),f&8192&&(i=e.stateNode,i._visibility=h?i._visibility&-2:i._visibility|1,!h||l===null||M||Hn||Ye||(i=M||Ye,r=Hn,l=Ye,Hn=h||Hn,Ye=i,zr(e,2),Hn=r,Ye=l),!h&&Ra||_p(e,h)),f&4&&(i=e.updateQueue,i!==null&&(r=i.retryQueue,r!==null&&(i.retryQueue=null,of(e,r))));break;case 19:si(i,e,r),oi(e),f&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,of(e,i)));break;case 30:f&512&&(Ye||l===null||jn(l,l.return)),f=xs(),h=uu,M=(r&335544064)===r,w=e.memoizedProps,uu=M&&Ka(w.default,w.update)!=="none",si(i,e,r),oi(e),M&&l!==null&&ce&&(e.flags|=4),uu=h,ce=f;break;case 21:break;case 7:f&512&&(Ye||l===null||jn(l,l.return)),l&&l.stateNode!==null&&(l.stateNode._fragmentFiber=e);default:si(i,e,r),oi(e)}}function oi(e){var i=e.flags;if(i&2){try{for(var r,l=e.return;l!==null;){if(Jv(l)){r=l;break}l=l.return}l=null;for(var f=e.return;f!==null;){if(ap(f)){var h=f.stateNode;l===null?l=[h]:l.push(h)}if(ip(f))break;f=f.return}var M=l;if(r==null)throw Error(a(160));switch(r.tag){case 27:var w=r.stateNode,B=op(e);tf(e,B,w,M);break;case 5:var $=r.stateNode;r.flags&32&&(po($,""),r.flags&=-33);var ut=op(e);tf(e,ut,$,M);break;case 3:case 4:var xt=r.stateNode.containerInfo,Z=op(e);lp(e,Z,xt,M);break;default:throw Error(a(161))}}catch(ot){Ke(e,e.return,ot)}e.flags&=-3}i&4096&&(e.flags&=-4097)}function px(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var i=e;px(i),i.tag===5&&i.flags&1024&&(i=i.stateNode,Ko=!0,i.reset(),Ko=!1),e=e.sibling}}function Lo(e,i){if(i.subtreeFlags&9270)for(i=i.child;i!==null;)mx(i,e),i=i.sibling;else rx(i)}function mx(e,i){var r=e.alternate;if(r===null)up(e,!1);else switch(e.tag){case 3:if(mp=Ca=!1,ex(),Lo(i,e),!Ca&&!rf){if(e=ba,e!==null)for(var l=0;l<e.length;l+=3){r=e[l];var f=e[l+1];nS(r,e[l+2]),r=r.ownerDocument.documentElement,r!==null&&r.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+f+")"})}e=i.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),mp=!0}ba=null;break;case 5:Lo(i,e);break;case 4:l=Ca,Ca=!1,Lo(i,e),Ca&&(rf=!0),Ca=l;break;case 22:e.memoizedState===null&&(r.memoizedState!==null?up(e,!1):Lo(i,e));break;case 30:l=Ca,f=ex(),Ca=!1,Lo(i,e),Ca&&(e.flags|=4);var h=e.memoizedProps,M=e.stateNode;i=Za(h,M),M=Za(r.memoizedProps,M);var w=Ka(h.default,h.update);w==="none"?i=!1:(h=r.memoizedState,r.memoizedState=null,r=e.child,di=0,i=hp(e,r,i,M,w,h,!0),di!==(h===null?0:h.length)&&(e.flags|=32)),(e.flags&4)!==0&&i?(Ho(e,e.memoizedProps.onUpdate),ba=f):f!==null&&(f.push.apply(f,ba),ba=f),Ca=(e.flags&32)!==0?!0:l;break;default:Lo(i,e)}}function wa(e,i){if(i.subtreeFlags&8772)for(i=i.child;i!==null;)ox(e,i.alternate,i),i=i.sibling}function zr(e,i){for(e=e.child;e!==null;){var r=e,l=i;switch(r.tag){case 0:case 11:case 14:case 15:Fr(4,r,r.return),zr(r,l);break;case 1:jn(r,r.return);var f=r.stateNode;typeof f.componentWillUnmount=="function"&&Kv(r,r.return,f),zr(r,l);break;case 27:(l&2)!==0&&pS(r.stateNode,r.type,r.memoizedProps);case 5:jn(r,r.return),r.tag!==5&&r.tag!==27||lu(r),zr(r,l);break;case 6:lu(r);break;case 26:jn(r,r.return),f=r.stateNode,r.memoizedState!==null||f===null||Ye||f.parentNode.removeChild(f),zr(r,l);break;case 22:r.memoizedState===null&&zr(r,l);break;case 30:jn(r,r.return),zr(r,l);break;case 7:jn(r,r.return);default:zr(r,l)}e=e.sibling}}function da(e,i,r){for(r=(i.subtreeFlags&8772)!==0?r:r&-2,i=i.child;i!==null;){var l=i.alternate,f=e,h=i,M=h.flags,w=(r&1)!==0;switch(h.tag){case 0:case 11:case 15:da(f,h,r),ou(4,h);break;case 1:if(da(f,h,r),l=h,f=l.stateNode,typeof f.componentDidMount=="function")try{f.componentDidMount()}catch(ut){Ke(l,l.return,ut)}if(l=h,f=l.updateQueue,f!==null){var B=l.stateNode;try{var $=f.shared.hiddenCallbacks;if($!==null)for(f.shared.hiddenCallbacks=null,f=0;f<$.length;f++)Fg($[f],B)}catch(ut){Ke(l,l.return,ut)}}w&&M&64&&Zv(h),Ta(h,h.return);break;case 27:(r&2)!==0&&$v(h);case 5:h.tag!==5&&h.tag!==27||Qv(h),da(f,h,r),w&&l===null&&M&4&&rp(h),Ta(h,h.return);break;case 6:Qv(h);break;case 26:B=h.stateNode,h.memoizedState!==null||B===null||Hn||em(vu(B.ownerDocument),h.type,B),da(f,h,r),w&&l===null&&M&4&&rp(h),Ta(h,h.return);break;case 12:da(f,h,r);break;case 31:da(f,h,r),w&&M&4&&fx(f,h);break;case 13:da(f,h,r),w&&M&4&&dx(f,h);break;case 22:h.memoizedState===null&&da(f,h,r),Ta(h,h.return);break;case 30:da(f,h,r),Ta(h,h.return);break;case 7:Ta(h,h.return);default:da(f,h,r)}i=i.sibling}}function vp(e,i){var r=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),e=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(e=i.memoizedState.cachePool.pool),e!==r&&(e!=null&&e.refCount++,r!=null&&jl(r))}function xp(e,i){e=null,i.alternate!==null&&(e=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==e&&(i.refCount++,e!=null&&jl(e))}function Ji(e,i,r,l){var f=(r&335544064)===r;if(i.subtreeFlags&(f?10262:10256))for(i=i.child;i!==null;)_x(e,i,r,l),i=i.sibling;else f&&ax(i)}function _x(e,i,r,l){var f=(r&335544064)===r;f&&i.alternate===null&&i.return!==null&&i.return.alternate!==null&&af(i);var h=i.flags;switch(i.tag){case 0:case 11:case 15:Ji(e,i,r,l),h&2048&&ou(9,i);break;case 1:Ji(e,i,r,l);break;case 3:Ji(e,i,r,l),f&&mp&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),h&2048&&(h=null,i.alternate!==null&&(h=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==h&&(i.refCount++,h!=null&&jl(h)));break;case 12:if(h&2048){Ji(e,i,r,l),h=i.stateNode;try{var M=i.memoizedProps,w=M.id,B=M.onPostCommit;typeof B=="function"&&B(w,i.alternate===null?"mount":"update",h.passiveEffectDuration,-0)}catch($){Ke(i,i.return,$)}}else Ji(e,i,r,l);break;case 31:Ji(e,i,r,l);break;case 13:Ji(e,i,r,l);break;case 23:break;case 22:M=i.stateNode,w=i.alternate,i.memoizedState!==null?(f&&w!==null&&w.memoizedState===null&&af(w),M._visibility&2?Ji(e,i,r,l):cu(e,i)):(f&&w!==null&&w.memoizedState!==null&&af(i),M._visibility&2?Ji(e,i,r,l):(M._visibility|=2,Oo(e,i,r,l,(i.subtreeFlags&10256)!==0||!1))),h&2048&&vp(w,i);break;case 24:Ji(e,i,r,l),h&2048&&xp(i.alternate,i);break;case 30:f&&(h=i.alternate,h!==null&&(Aa(h.child,!0),Aa(i.child,!0))),Ji(e,i,r,l);break;default:Ji(e,i,r,l)}}function Oo(e,i,r,l,f){for(f=f&&((i.subtreeFlags&10256)!==0||!1),i=i.child;i!==null;){var h=e,M=i,w=r,B=l,$=M.flags;switch(M.tag){case 0:case 11:case 15:Oo(h,M,w,B,f),ou(8,M);break;case 23:break;case 22:var ut=M.stateNode;M.memoizedState!==null?ut._visibility&2?Oo(h,M,w,B,f):cu(h,M):(ut._visibility|=2,Oo(h,M,w,B,f)),f&&$&2048&&vp(M.alternate,M);break;case 24:Oo(h,M,w,B,f),f&&$&2048&&xp(M.alternate,M);break;default:Oo(h,M,w,B,f)}i=i.sibling}}function cu(e,i){if(i.subtreeFlags&10256)for(i=i.child;i!==null;){var r=e,l=i,f=l.flags;switch(l.tag){case 22:cu(r,l),f&2048&&vp(l.alternate,l);break;case 24:cu(r,l),f&2048&&xp(l.alternate,l);break;default:cu(r,l)}i=i.sibling}}var Ps=8192;function Is(e,i,r){if(e.subtreeFlags&Ps)for(e=e.child;e!==null;)gx(e,i,r),e=e.sibling}function gx(e,i,r){switch(e.tag){case 26:Is(e,i,r),e.flags&Ps&&(e.memoizedState!==null?Lb(r,fa,e.memoizedState,e.memoizedProps):(e=e.stateNode,(i&335544128)===i&&TS(r,e)));break;case 5:Is(e,i,r),e.flags&Ps&&(e=e.stateNode,(i&335544128)===i&&TS(r,e));break;case 3:case 4:var l=fa;fa=vu(e.stateNode.containerInfo),Is(e,i,r),fa=l;break;case 22:e.memoizedState===null&&(l=e.alternate,l!==null&&l.memoizedState!==null?(l=Ps,Ps=16777216,Is(e,i,r),Ps=l):Is(e,i,r));break;case 30:if((e.flags&Ps)!==0&&(l=e.memoizedProps.name,l!=null&&l!=="auto")){var f=e.stateNode;f.paired=null,Ci===null&&(Ci=new Map),Ci.set(l,f)}Is(e,i,r);break;default:Is(e,i,r)}}function vx(e){var i=e.alternate;if(i!==null&&(e=i.child,e!==null)){i.child=null;do i=e.sibling,e.sibling=null,e=i;while(e!==null)}}function fu(e){var i=e.deletions;if((e.flags&16)!==0){if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];Gn=l,Sx(l,e)}vx(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)xx(e),e=e.sibling}function xx(e){switch(e.tag){case 0:case 11:case 15:fu(e),e.flags&2048&&Fr(9,e,e.return);break;case 3:fu(e);break;case 12:fu(e);break;case 22:var i=e.stateNode;e.memoizedState!==null&&i._visibility&2&&(e.return===null||e.return.tag!==13)?(i._visibility&=-3,lf(e)):fu(e);break;default:fu(e)}}function lf(e){var i=e.deletions;if((e.flags&16)!==0){if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];Gn=l,Sx(l,e)}vx(e)}for(e=e.child;e!==null;){switch(i=e,i.tag){case 0:case 11:case 15:Fr(8,i,i.return),lf(i);break;case 22:r=i.stateNode,r._visibility&2&&(r._visibility&=-3,lf(i));break;default:lf(i)}e=e.sibling}}function Sx(e,i){for(;Gn!==null;){var r=Gn;switch(r.tag){case 0:case 11:case 15:Fr(8,r,i);break;case 23:case 22:if(r.memoizedState!==null&&r.memoizedState.cachePool!==null){var l=r.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:jl(r.memoizedState.cache)}if(l=r.child,l!==null)l.return=r,Gn=l;else t:for(r=e;Gn!==null;){l=Gn;var f=l.sibling,h=l.return;if(ux(l),l===r){Gn=null;break t}if(f!==null){f.return=h,Gn=f;break t}Gn=h}}}var C1={getCacheForType:function(e){var i=qn(An),r=i.data.get(e);return r===void 0&&(r=e(),i.data.set(e,r)),r},cacheSignal:function(){return qn(An).controller.signal}},w1=typeof WeakMap=="function"?WeakMap:Map,Xe=0,nn=null,we=null,De=0,Ze=0,wi=null,Br=!1,Po=!1,Sp=!1,rr=0,yn=0,Hr=0,Fs=0,uf=0,Ni=0,Io=0,du=null,pi=null,yp=!1,cf=0,yx=0,ff=1/0,df=null,Gr=null,mn=0,ha=null,zs=null,Na=0,Mp=0,Ep=null,Mx=null,Fo=null,zo=null,Bo=null,hu=0,hf=null;function Di(){return(Xe&2)!==0&&De!==0?De&-De:Tt.T!==null?Lp():Il()}function Ex(){if(Ni===0)if((De&536870912)===0||be){var e=Ti;Ti<<=1,(Ti&3932160)===0&&(Ti=262144),Ni=e}else Ni=536870912;return e=Wn.current,e!==null&&(e.flags|=32),Ni}function Ho(e,i){if(i!=null){var r=e.stateNode,l=r.ref;l===null&&(l=r.ref=iS(Za(e.memoizedProps,r))),zo===null&&(zo=[]),zo.push(i.bind(null,l))}}function mi(e,i,r){(e===nn&&(Ze===2||Ze===9)||e.cancelPendingCommit!==null)&&(Go(e,0),Vr(e,De,Ni,!1)),Mr(e,r),((Xe&2)===0||e!==nn)&&(e===nn&&((Xe&2)===0&&(Fs|=r),yn===4&&Vr(e,De,Ni,!1)),Da(e))}function Tx(e,i,r){if((Xe&6)!==0)throw Error(a(327));var l=!r&&(i&127)===0&&(i&e.expiredLanes)===0||yr(e,i),f=l?U1(e,i):bp(e,i,!0),h=l;do{if(f===0){Po&&!l&&Vr(e,i,0,!1);break}else{if(r=e.current.alternate,h&&!N1(r)){f=bp(e,i,!1),h=!1;continue}if(f===2){if(h=i,e.errorRecoveryDisabledLanes&h)var M=0;else M=e.pendingLanes&-536870913,M=M!==0?M:M&536870912?536870912:0;if(M!==0){i=M;t:{var w=e;f=du;var B=w.current.memoizedState.isDehydrated;if(B&&(Go(w,M).flags|=256),M=bp(w,M,!1),M!==2&&M!==6){if(Sp&&!B){w.errorRecoveryDisabledLanes|=h,Fs|=h,f=4;break t}h=pi,pi=f,h!==null&&(pi===null?pi=h:pi.push.apply(pi,h))}f=M}if(h=!1,f!==2)continue}}if(f===1){Go(e,0),Vr(e,i,0,!0);break}t:{switch(l=e,h=f,h){case 0:case 1:throw Error(a(345));case 4:if((i&4194048)!==i&&(i&62914560)!==i)break;case 6:Vr(l,i,Ni,!Br);break t;case 2:pi=null;break;case 3:case 5:break;default:throw Error(a(329))}if((i&62914560)===i&&(f=cf+300-dt(),10<f)){if(Vr(l,i,Ni,!Br),oo(l,0,!0)!==0)break t;Na=i,l.timeoutHandle=Xp(bx.bind(null,l,r,pi,df,yp,i,Ni,Fs,Io,Br,h,"Throttled",-0,0),f);break t}bx(l,r,pi,df,yp,i,Ni,Fs,Io,Br,h,null,-0,0)}}break}while(!0);Da(e)}function bx(e,i,r,l,f,h,M,w,B,$,ut,xt,Z,ot){e.timeoutHandle=-1;var Vt=i.subtreeFlags,Jt=(h&335544064)===h;if(xt=null,(Jt||Vt&8192||(Vt&16785408)===16785408)&&(xt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ya},Ci=null,gx(i,h,xt),Jt&&(Vt=xt,Jt=e.containerInfo,Jt=(Jt.nodeType===9?Jt:Jt.ownerDocument).__reactViewTransition,Jt!=null&&(Vt.count++,Vt.waitingForViewTransition=!0,Vt=yu.bind(Vt),Jt.finished.then(Vt,Vt))),Vt=(h&62914560)===h?cf-dt():(h&4194048)===h?yx-dt():0,Vt=Ob(xt,Vt),Vt!==null)){Na=h,e.cancelPendingCommit=Vt(Lx.bind(null,e,i,h,r,l,f,M,w,B,$,ut,xt,null,Z,ot)),Vr(e,h,M,!$);return}Lx(e,i,h,r,l,f,M,w,B,$,ut,xt)}function N1(e){for(var i=e;;){var r=i.tag;if((r===0||r===11||r===15)&&i.flags&16384&&(r=i.updateQueue,r!==null&&(r=r.stores,r!==null)))for(var l=0;l<r.length;l++){var f=r[l],h=f.getSnapshot;f=f.value;try{if(!Ai(h(),f))return!1}catch{return!1}}if(r=i.child,i.subtreeFlags&16384&&r!==null)r.return=i,i=r;else{if(i===e)break;for(;i.sibling===null;){if(i.return===null||i.return===e)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Vr(e,i,r,l){i=Ul(e,i),i&=~uf,i&=~Fs,e.suspendedLanes|=i,e.pingedLanes&=~i,l&&(e.warmLanes|=i),l=e.expirationTimes;for(var f=i;0<f;){var h=31-Yt(f),M=1<<h;l[h]=-1,f&=~M}r!==0&&Ll(e,r,i)}function pf(){return(Xe&6)===0?(pu(0),!1):!0}function Tp(){if(we!==null){if(Ze===0)var e=we.return;else e=we,$a=bs=null,Uh(e),Ro=null,Ql=0,e=we;for(;e!==null;)jv(e.alternate,e),e=e.return;we=null}}function Go(e,i){var r=e.timeoutHandle;return r!==-1&&(e.timeoutHandle=-1,tb(r)),r=e.cancelPendingCommit,r!==null&&(e.cancelPendingCommit=null,r()),Na=0,Tp(),nn=e,we=r=Qa(e.current,null),De=i,Ze=0,wi=null,Br=!1,Po=yr(e,i),Sp=!1,Io=Ni=uf=Fs=Hr=yn=0,pi=du=null,yp=!1,rr=Ul(e,i),yc(),r}function Ax(e,i){Se=null,Tt.H=Wc,i===Ao||i===Uc?(i=Lg(),Ze=3):i===xh?(i=Lg(),Ze=4):Ze=i===Yh?8:i!==null&&typeof i=="object"&&typeof i.then=="function"?6:1,wi=i,we===null&&(yn=1,Yc(e,ji(i,e.current)))}function Rx(){var e=Wn.current;return e===null?!0:(De&4194048)===De?$n===null:(De&62914560)===De||(De&536870912)!==0?e===$n:!1}function Cx(){var e=Tt.H;return Tt.H=Wc,e===null?Wc:e}function wx(){var e=Tt.A;return Tt.A=C1,e}function mf(){yn=4,Br||(De&4194048)!==De&&Wn.current!==null||(Po=!0),(Hr&134217727)===0&&(Fs&134217727)===0||nn===null||Vr(nn,De,Ni,!1)}function bp(e,i,r){var l=Xe;Xe|=2;var f=Cx(),h=wx();(nn!==e||De!==i)&&(df=null,Go(e,i)),i=!1;var M=yn;t:do try{if(Ze!==0&&we!==null){var w=we,B=wi;switch(Ze){case 8:Tp(),M=6;break t;case 3:case 2:case 9:case 6:Wn.current===null&&(i=!0);var $=Ze;if(Ze=0,wi=null,Vo(e,w,B,$),r&&Po){M=0;break t}break;default:$=Ze,Ze=0,wi=null,Vo(e,w,B,$)}}D1(),M=yn;break}catch(ut){Ax(e,ut)}while(!0);return i&&e.shellSuspendCounter++,$a=bs=null,Xe=l,Tt.H=f,Tt.A=h,we===null&&(nn=null,De=0,yc()),M}function D1(){for(;we!==null;)Nx(we)}function U1(e,i){var r=Xe;Xe|=2;var l=Cx(),f=wx();nn!==e||De!==i?(df=null,ff=dt()+500,Go(e,i)):Po=yr(e,i);t:do try{if(Ze!==0&&we!==null){i=we;var h=wi;e:switch(Ze){case 1:Ze=0,wi=null,Vo(e,i,h,1);break;case 2:case 9:if(Dg(h)){Ze=0,wi=null,Dx(i);break}i=function(){Ze!==2&&Ze!==9||nn!==e||(Ze=7),Da(e)},h.then(i,i);break t;case 3:Ze=7;break t;case 4:Ze=5;break t;case 7:Dg(h)?(Ze=0,wi=null,Dx(i)):(Ze=0,wi=null,Vo(e,i,h,7));break;case 5:var M=null;switch(we.tag){case 26:M=we.memoizedState;case 5:case 27:var w=we;if(M?MS(M):w.stateNode.complete){Ze=0,wi=null;var B=w.sibling;if(B!==null)we=B;else{var $=w.return;$!==null?(we=$,_f($)):we=null}break e}}Ze=0,wi=null,Vo(e,i,h,5);break;case 6:Ze=0,wi=null,Vo(e,i,h,6);break;case 8:Tp(),yn=6;break t;default:throw Error(a(462))}}L1();break}catch(ut){Ax(e,ut)}while(!0);return $a=bs=null,Tt.H=l,Tt.A=f,Xe=r,we!==null?0:(nn=null,De=0,yc(),yn)}function L1(){for(;we!==null&&!Ot();)Nx(we)}function Nx(e){var i=Wv(e.alternate,e,rr);e.memoizedProps=e.pendingProps,i===null?_f(e):we=i}function Dx(e){var i=e,r=i.alternate;switch(i.tag){case 15:case 0:i=Bv(r,i,i.pendingProps,i.type,void 0,De);break;case 11:i=Bv(r,i,i.pendingProps,i.type.render,i.ref,De);break;case 5:Uh(i);var l=i;l===Bn&&(be?(Rc(l),l.tag===5&&l.stateNode!=null&&(on=l.stateNode)):(Rc(l),be=!0));default:jv(r,i),i=we=Sg(i,rr),i=Wv(r,i,rr)}e.memoizedProps=e.pendingProps,i===null?_f(e):we=i}function Vo(e,i,r,l){$a=bs=null,Uh(i),Ro=null,Ql=0;var f=i.return;try{if(S1(e,f,i,r,De)){yn=1,Yc(e,ji(r,e.current)),we=null;return}}catch(h){if(f!==null)throw we=f,h;yn=1,Yc(e,ji(r,e.current)),we=null;return}i.flags&32768?(be||l===1?e=!0:Po||(De&536870912)!==0?e=!1:(Br=e=!0,(l===2||l===9||l===3||l===6)&&(l=Wn.current,l!==null&&l.tag===13&&(l.flags|=16384))),Ux(i,e)):_f(i)}function _f(e){var i=e;do{if((i.flags&32768)!==0){Ux(i,Br);return}e=i.return;var r=T1(i.alternate,i,rr);if(r!==null){we=r;return}if(i=i.sibling,i!==null){we=i;return}we=i=e}while(i!==null);yn===0&&(yn=5)}function Ux(e,i){do{var r=b1(e.alternate,e);if(r!==null){r.flags&=32767,we=r;return}if(r=e.return,r!==null&&(r.flags|=32768,r.subtreeFlags=0,r.deletions=null),!i&&(e=e.sibling,e!==null)){we=e;return}we=e=r}while(e!==null);yn=6,we=null}function Lx(e,i,r,l,f,h,M,w,B,$,ut,xt){e.cancelPendingCommit=null;do gf();while(mn!==0);if((Xe&6)!==0)throw Error(a(327));if(i!==null){if(i===e.current)throw Error(a(177));e===nn&&(we=nn=null,De=0),zs=i,ha=e,Na=r,Ep=f,Mx=l,O1(e,i,r,M,w,B,xt)}}function O1(e,i,r,l,f,h,M){var w=i.lanes|i.childLanes;if(Mp=w,w|=sh,co(e,r,w,l,f,h),zo=null,(r&335544064)===r?(Bo=l1(e),l=10262):(Bo=null,l=10256),(i.subtreeFlags&l)!==0||(i.flags&l)!==0?(e.callbackNode=null,e.callbackPriority=0,H1(mt,function(){return wp(),null})):(e.callbackNode=null,e.callbackPriority=0),ef=!1,l=(i.flags&13878)!==0,(i.subtreeFlags&13878)!==0||l){l=Tt.T,Tt.T=null,f=kt.p,kt.p=2,h=Xe,Xe|=4;try{A1(e,i,r)}finally{Xe=h,kt.p=f,Tt.T=l}}mn=1,ef?Fo=sb(M,e.containerInfo,Bo,Ap,Rp,I1,Cp,wp,P1):(Ap(),Rp(),Cp())}function P1(e){if(mn!==0){var i=ha.onRecoverableError;i(e,{componentStack:null})}}function I1(){mn===3&&(mn=0,mx(zs,ha),mn=4)}function Ap(){if(mn===1){mn=0;var e=ha,i=zs,r=Na,l=(i.flags&13878)!==0;if((i.subtreeFlags&13878)!==0||l){l=Tt.T,Tt.T=null;var f=kt.p;kt.p=2;var h=Xe;Xe|=4;try{uu=rf=!1,hx(i,e,r),r=Gp;var M=cg(e.containerInfo),w=r.focusedElem,B=r.selectionRange;if(M!==w&&w&&w.ownerDocument&&ug(w.ownerDocument.documentElement,w)){if(B!==null&&eh(w)){var $=B.start,ut=B.end;if(ut===void 0&&(ut=$),"selectionStart"in w)w.selectionStart=$,w.selectionEnd=Math.min(ut,w.value.length);else{var xt=w.ownerDocument||document,Z=xt&&xt.defaultView||window;if(Z.getSelection){var ot=Z.getSelection(),Vt=w.textContent.length,Jt=Math.min(B.start,Vt),ye=B.end===void 0?Jt:Math.min(B.end,Vt);!ot.extend&&Jt>ye&&(M=ye,ye=Jt,Jt=M);var J=lg(w,Jt),W=lg(w,ye);if(J&&W&&(ot.rangeCount!==1||ot.anchorNode!==J.node||ot.anchorOffset!==J.offset||ot.focusNode!==W.node||ot.focusOffset!==W.offset)){var nt=xt.createRange();nt.setStart(J.node,J.offset),ot.removeAllRanges(),Jt>ye?(ot.addRange(nt),ot.extend(W.node,W.offset)):(nt.setEnd(W.node,W.offset),ot.addRange(nt))}}}}for(xt=[],ot=w;ot=ot.parentNode;)ot.nodeType===1&&xt.push({element:ot,left:ot.scrollLeft,top:ot.scrollTop});for(typeof w.focus=="function"&&w.focus(),w=0;w<xt.length;w++){var gt=xt[w];gt.element.scrollLeft=gt.left,gt.element.scrollTop=gt.top}}Ko=!!Hp,Gp=Hp=null}finally{Xe=h,kt.p=f,Tt.T=l}}e.current=i,mn=2}}function Rp(){if(mn===2){mn=0;var e=ha,i=zs,r=(i.flags&8772)!==0;if((i.subtreeFlags&8772)!==0||r){r=Tt.T,Tt.T=null;var l=kt.p;kt.p=2;var f=Xe;Xe|=4;try{ox(e,i.alternate,i)}finally{Xe=f,kt.p=l,Tt.T=r}}mn=3}}function Cp(){if(mn===4||mn===3){mn=0;var e=Fo;Fo=null,zt();var i=ha,r=zs,l=Na,f=Mx,h=(l&335544064)===l?10262:10256;if((r.subtreeFlags&h)!==0||(r.flags&h)!==0?mn=5:(mn=0,zs=ha=null,Ox(i,i.pendingLanes)),h=i.pendingLanes,h===0&&(Gr=null),fo(l),r=r.stateNode,ae&&typeof ae.onCommitFiberRoot=="function")try{ae.onCommitFiberRoot(te,r,void 0,(r.current.flags&128)===128)}catch{}if(f!==null){r=Tt.T,h=kt.p,kt.p=2,Tt.T=null;try{for(var M=i.onRecoverableError,w=0;w<f.length;w++){var B=f[w];M(B.value,{componentStack:B.stack})}}finally{Tt.T=r,kt.p=h}}if(f=zo,M=Bo,Bo=null,f!==null&&(zo=null,M===null&&(M=[]),e!==null))for(B=0;B<f.length;B++)r=(0,f[B])(M),r!==void 0&&e.finished.finally(r);(Na&3)!==0&&gf(),Da(i),h=i.pendingLanes,(l&261930)!==0&&(h&42)!==0?i===hf?hu++:(hu=0,hf=i):(hu=0,hf=null),pu(0)}}function Ox(e,i){(e.pooledCacheLanes&=i)===0&&(i=e.pooledCache,i!=null&&(e.pooledCache=null,jl(i)))}function gf(){return Fo!==null&&(Fo.skipTransition(),Fo=null),Ap(),Rp(),Cp(),wp()}function wp(){if(mn!==5)return!1;var e=ha,i=Mp;Mp=0;var r=fo(Na),l=Tt.T,f=kt.p;try{kt.p=32>r?32:r,Tt.T=null,r=Ep,Ep=null;var h=ha,M=Na;if(mn=0,zs=ha=null,Na=0,(Xe&6)!==0)throw Error(a(331));var w=Xe;if(Xe|=4,xx(h.current),_x(h,h.current,M,r),Xe=w,pu(0,!1),ae&&typeof ae.onPostCommitFiberRoot=="function")try{ae.onPostCommitFiberRoot(te,h)}catch{}return!0}finally{kt.p=f,Tt.T=l,Ox(e,i)}}function Px(e,i,r){i=ji(r,i),i=Wh(e.stateNode,i,2),e=Lr(e,i,2),e!==null&&(Mr(e,2),Da(e))}function Ke(e,i,r){if(e.tag===3)Px(e,e,r);else for(;i!==null;){if(i.tag===3){Px(i,e,r);break}else if(i.tag===1){var l=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(Gr===null||!Gr.has(l))){e=ji(r,e),r=Dv(2),l=Lr(i,r,2),l!==null&&(Uv(r,l,i,e),Mr(l,2),Da(l));break}}i=i.return}}function Np(e,i,r){var l=e.pingCache;if(l===null){l=e.pingCache=new w1;var f=new Set;l.set(i,f)}else f=l.get(i),f===void 0&&(f=new Set,l.set(i,f));f.has(r)||(Sp=!0,f.add(r),e=F1.bind(null,e,i,r),i.then(e,e))}function F1(e,i,r){var l=e.pingCache;l!==null&&l.delete(i),e.pingedLanes|=e.suspendedLanes&r,e.warmLanes&=~r,nn===e&&(De&r)===r&&((yn===4||yn===3&&(De&62914560)===De&&300>dt()-cf)&&(Xe&2)===0?Go(e,0):uf|=r,Io===De&&(Io=0)),Da(e)}function Ix(e,i){i===0&&(i=lo()),e=Ms(e,i),e!==null&&(Mr(e,i),Da(e))}function z1(e){var i=e.memoizedState,r=0;i!==null&&(r=i.retryLane),Ix(e,r)}function B1(e,i){var r=0;switch(e.tag){case 31:case 13:var l=e.stateNode,f=e.memoizedState;f!==null&&(r=f.retryLane);break;case 19:l=e.stateNode;break;case 22:l=e.stateNode._retryCache;break;default:throw Error(a(314))}l!==null&&l.delete(i),Ix(e,r)}function H1(e,i){return Rt(e,i)}var ko=null,Xo=null,Dp=!1,vf=!1,Up=!1,kr=0;function Da(e){e!==Xo&&e.next===null&&(Xo===null?ko=Xo=e:Xo=Xo.next=e),vf=!0,Dp||(Dp=!0,V1())}function pu(e,i){if(!Up&&vf){Up=!0;do for(var r=!1,l=ko;l!==null;){if(e!==0){var f=l.pendingLanes;if(f===0)var h=0;else{var M=l.suspendedLanes,w=l.pingedLanes;h=(1<<31-Yt(42|e)+1)-1,h&=f&~(M&~w),h=h&201326741?h&201326741|1:h?h|2:0}h!==0&&(r=!0,Hx(l,h))}else h=De,h=oo(l,l===nn?h:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(h&3)===0||yr(l,h)||(r=!0,Hx(l,h));l=l.next}while(r);Up=!1}}function G1(){Fx()}function Fx(){vf=Dp=!1;var e=0;kr!==0&&$1()&&(e=kr);for(var i=dt(),r=null,l=ko;l!==null;){var f=l.next,h=zx(l,i);h===0?(l.next=null,r===null?ko=f:r.next=f,f===null&&(Xo=r)):(r=l,(e!==0||(h&3)!==0)&&(vf=!0)),l=f}mn!==0&&mn!==5||pu(e),kr!==0&&(kr=0)}function zx(e,i){for(var r=e.suspendedLanes,l=e.pingedLanes,f=e.expirationTimes,h=e.pendingLanes&-62914561;0<h;){var M=31-Yt(h),w=1<<M,B=f[M];B===-1?((w&r)===0||(w&l)!==0)&&(f[M]=Wa(w,i)):B<=i&&(e.expiredLanes|=w),h&=~w}if(i=nn,r=De,r=oo(e,e===i?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l=e.callbackNode,r===0||e===i&&(Ze===2||Ze===9)||e.cancelPendingCommit!==null)return l!==null&&l!==null&&Mt(l),e.callbackNode=null,e.callbackPriority=0;if((r&3)===0||yr(e,r)){if(i=r&-r,i===e.callbackPriority)return i;switch(l!==null&&Mt(l),fo(r)){case 2:case 8:r=V;break;case 32:r=mt;break;case 268435456:r=It;break;default:r=mt}return l=Bx.bind(null,e),r=Rt(r,l),e.callbackPriority=i,e.callbackNode=r,i}return l!==null&&l!==null&&Mt(l),e.callbackPriority=2,e.callbackNode=null,2}function Bx(e,i){if(mn!==0&&mn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var r=e.callbackNode;if(gf()&&e.callbackNode!==r)return null;var l=De;return l=oo(e,e===nn?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l===0?null:(Tx(e,l,i),zx(e,dt()),e.callbackNode!=null&&e.callbackNode===r?Bx.bind(null,e):null)}function Hx(e,i){if(gf())return null;Tx(e,i,!0)}function V1(){eb(function(){(Xe&6)!==0?Rt(Pt,G1):Fx()})}function Lp(){if(kr===0){var e=Cs;e===0&&(e=dn,dn<<=1,(dn&261888)===0&&(dn=256)),kr=e}return kr}function Gx(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:hc(e)}function k1(e,i,r,l,f){if(i==="submit"&&r&&r.stateNode===f){var h=Gx((f[Xn]||null).action),M=l.submitter;M&&(i=(i=M[Xn]||null)?Gx(i.formAction):M.getAttribute("formAction"),i!==null&&(h=i,M=null));var w=new gc("action","action",null,l,f);e.push({event:w,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(kr!==0){var B=new FormData(f,M);Gh(r,{pending:!0,data:B,method:f.method,action:h},null,B)}}else typeof h=="function"&&(w.preventDefault(),B=new FormData(f,M),Gh(r,{pending:!0,data:B,method:f.method,action:h},h,B))},currentTarget:f}]})}}for(var Op=0;Op<rh.length;Op++){var Pp=rh[Op],X1=Pp.toLowerCase(),q1=Pp[0].toUpperCase()+Pp.slice(1);ua(X1,"on"+q1)}ua(hg,"onAnimationEnd"),ua(pg,"onAnimationIteration"),ua(mg,"onAnimationStart"),ua("dblclick","onDoubleClick"),ua("focusin","onFocus"),ua("focusout","onBlur"),ua(t1,"onTransitionRun"),ua(e1,"onTransitionStart"),ua(n1,"onTransitionCancel"),ua(_g,"onTransitionEnd"),pn("onMouseEnter",["mouseout","mouseover"]),pn("onMouseLeave",["mouseout","mouseover"]),pn("onPointerEnter",["pointerout","pointerover"]),pn("onPointerLeave",["pointerout","pointerover"]),Le("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Le("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Le("onBeforeInput",["compositionend","keypress","textInput","paste"]),Le("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Le("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Le("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var mu="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),W1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(mu));function Vx(e,i){i=(i&4)!==0;for(var r=0;r<e.length;r++){var l=e[r],f=l.event;l=l.listeners;t:{var h=void 0;if(i)for(var M=l.length-1;0<=M;M--){var w=l[M],B=w.instance,$=w.currentTarget;if(w=w.listener,B!==h&&f.isPropagationStopped())break t;h=w,f.currentTarget=$;try{h(f)}catch(ut){Sc(ut)}f.currentTarget=null,h=B}else for(M=0;M<l.length;M++){if(w=l[M],B=w.instance,$=w.currentTarget,w=w.listener,B!==h&&f.isPropagationStopped())break t;h=w,f.currentTarget=$;try{h(f)}catch(ut){Sc(ut)}f.currentTarget=null,h=B}}}}function Ne(e,i){var r=i[q];r===void 0&&(r=i[q]=new Set);var l=e+"__bubble";r.has(l)||(kx(i,e,2,!1),r.add(l))}function Ip(e,i,r){var l=0;i&&(l|=4),kx(r,e,l,i)}var xf="_reactListening"+Math.random().toString(36).slice(2);function Fp(e){if(!e[xf]){e[xf]=!0,hn.forEach(function(r){r!=="selectionchange"&&(W1.has(r)||Ip(r,!1,e),Ip(r,!0,e))});var i=e.nodeType===9?e:e.ownerDocument;i===null||i[xf]||(i[xf]=!0,Ip("selectionchange",!1,i))}}function kx(e,i,r,l){switch(US(i)){case 2:var f=zb;break;case 8:f=Bb;break;default:f=im}r=f.bind(null,i,r,e),f=void 0,!qd||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(f=!0),l?f!==void 0?e.addEventListener(i,r,{capture:!0,passive:f}):e.addEventListener(i,r,!0):f!==void 0?e.addEventListener(i,r,{passive:f}):e.addEventListener(i,r,!1)}function zp(e,i,r,l,f){var h=l;if((i&1)===0&&(i&2)===0&&l!==null)t:for(;;){if(l===null)return;var M=l.tag;if(M===3||M===4){var w=l.stateNode.containerInfo;if(w===f)break;if(M===4)for(M=l.return;M!==null;){var B=M.tag;if((B===3||B===4)&&M.stateNode.containerInfo===f)return;M=M.return}for(;w!==null;){if(M=Gt(w),M===null)return;if(B=M.tag,B===5||B===6||B===26||B===27){l=h=M;continue t}w=w.parentNode}}l=l.return}k_(function(){var $=h,ut=kd(r),xt=[];t:{var Z=gg.get(e);if(Z!==void 0){var ot=gc,Vt=e;switch(e){case"keypress":if(mc(r)===0)break t;case"keydown":case"keyup":ot=NT;break;case"focusin":Vt="focus",ot=Zd;break;case"focusout":Vt="blur",ot=Zd;break;case"beforeblur":case"afterblur":ot=Zd;break;case"click":if(r.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ot=W_;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ot=vT;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ot=PT;break;case hg:case pg:case mg:ot=yT;break;case _g:ot=FT;break;case"scroll":case"scrollend":ot=_T;break;case"wheel":ot=BT;break;case"copy":case"cut":case"paste":ot=ET;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ot=j_;break;case"submit":ot=LT;break;case"toggle":case"beforetoggle":ot=GT}var Jt=(i&4)!==0,ye=!Jt&&(e==="scroll"||e==="scrollend"),J=Jt?Z!==null?Z+"Capture":null:Z;Jt=[];for(var W=$,nt;W!==null;){var gt=W;if(nt=gt.stateNode,gt=gt.tag,gt!==5&&gt!==26&&gt!==27||nt===null||J===null||(gt=Fl(W,J),gt!=null&&Jt.push(_u(W,gt,nt))),ye)break;W=W.return}0<Jt.length&&(Z=new ot(Z,Vt,null,r,ut),xt.push({event:Z,listeners:Jt}))}}if((i&7)===0){t:{if(ot=e==="mouseover"||e==="pointerover",Z=e==="mouseout"||e==="pointerout",ot&&r!==Vd&&(Vt=r.relatedTarget||r.fromElement)&&(Gt(Vt)||Vt[N]))break t;(Z||ot)&&(Vt=ut.window===ut?ut:(ot=ut.ownerDocument)?ot.defaultView||ot.parentWindow:window,Z?(ot=r.relatedTarget||r.toElement,Z=$,ot=ot?Gt(ot):null,ot!==null&&(ye=u(ot),Jt=ot.tag,ot!==ye||Jt!==5&&Jt!==27&&Jt!==6)&&(ot=null)):(Z=null,ot=$),Z!==ot&&(Jt=W_,gt="onMouseLeave",J="onMouseEnter",W="mouse",(e==="pointerout"||e==="pointerover")&&(Jt=j_,gt="onPointerLeave",J="onPointerEnter",W="pointer"),ye=Z==null?Vt:le(Z),nt=ot==null?Vt:le(ot),Vt=new Jt(gt,W+"leave",Z,r,ut),Vt.target=ye,Vt.relatedTarget=nt,gt=null,Gt(ut)===$&&(Jt=new Jt(J,W+"enter",ot,r,ut),Jt.target=nt,Jt.relatedTarget=ye,gt=Jt),ye=gt,Jt=Z&&ot?P(Z,ot,Y1):null,Z!==null&&Xx(xt,Vt,Z,Jt,!1),ot!==null&&ye!==null&&Xx(xt,ye,ot,Jt,!0)))}t:{if(Z=$?le($):window,ot=Z.nodeName&&Z.nodeName.toLowerCase(),ot==="select"||ot==="input"&&Z.type==="file")var jt=ng;else if(tg(Z))if(ig)jt=QT;else{jt=ZT;var Ue=jT}else ot=Z.nodeName,!ot||ot.toLowerCase()!=="input"||Z.type!=="checkbox"&&Z.type!=="radio"?$&&Gd($.elementType)&&(jt=ng):jt=KT;if(jt&&(jt=jt(e,$))){eg(xt,jt,r,ut);break t}Ue&&Ue(e,Z,$)}switch(Ue=$?le($):window,e){case"focusin":(tg(Ue)||Ue.contentEditable==="true")&&(vo=Ue,nh=$,ql=null);break;case"focusout":ql=nh=vo=null;break;case"mousedown":ih=!0;break;case"contextmenu":case"mouseup":case"dragend":ih=!1,fg(xt,r,ut);break;case"selectionchange":if($T)break;case"keydown":case"keyup":fg(xt,r,ut)}var ie;if(Qd)t:{switch(e){case"compositionstart":var ue="onCompositionStart";break t;case"compositionend":ue="onCompositionEnd";break t;case"compositionupdate":ue="onCompositionUpdate";break t}ue=void 0}else go?J_(e,r)&&(ue="onCompositionEnd"):e==="keydown"&&r.keyCode===229&&(ue="onCompositionStart");ue&&(Z_&&r.locale!=="ko"&&(go||ue!=="onCompositionStart"?ue==="onCompositionEnd"&&go&&(ie=X_()):(Tr=ut,Wd="value"in Tr?Tr.value:Tr.textContent,go=!0)),Ue=Sf($,ue),0<Ue.length&&(ue=new Y_(ue,e,null,r,ut),xt.push({event:ue,listeners:Ue}),ie?ue.data=ie:(ie=$_(r),ie!==null&&(ue.data=ie)))),(ie=kT?XT(e,r):qT(e,r))&&(ue=Sf($,"onBeforeInput"),0<ue.length&&(Ue=new Y_("onBeforeInput","beforeinput",null,r,ut),xt.push({event:Ue,listeners:ue}),Ue.data=ie)),k1(xt,e,$,r,ut)}Vx(xt,i)})}function _u(e,i,r){return{instance:e,listener:i,currentTarget:r}}function Sf(e,i){for(var r=i+"Capture",l=[];e!==null;){var f=e,h=f.stateNode;if(f=f.tag,f!==5&&f!==26&&f!==27||h===null||(f=Fl(e,r),f!=null&&l.unshift(_u(e,f,h)),f=Fl(e,i),f!=null&&l.push(_u(e,f,h))),e.tag===3)return l;e=e.return}return[]}function Y1(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Xx(e,i,r,l,f){for(var h=i._reactName,M=[];r!==null&&r!==l;){var w=r,B=w.alternate,$=w.stateNode;if(w=w.tag,B!==null&&B===l)break;w!==5&&w!==26&&w!==27||$===null||(B=$,f?($=Fl(r,h),$!=null&&M.unshift(_u(r,$,B))):f||($=Fl(r,h),$!=null&&M.push(_u(r,$,B)))),r=r.return}M.length!==0&&e.push({event:i,listeners:M})}var j1=/\r\n?/g,Z1=/\u0000|\uFFFD/g;function qx(e){return(typeof e=="string"?e:""+e).replace(j1,`
`).replace(Z1,"")}function Wx(e,i){return i=qx(i),qx(e)===i}function Qe(e,i,r,l,f,h){switch(r){case"children":if(typeof l=="string")i==="body"||i==="textarea"&&l===""||po(e,l);else if(typeof l=="number"||typeof l=="bigint")i!=="body"&&po(e,""+l);else return;break;case"className":Xi(e,"class",l);break;case"tabIndex":Xi(e,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":Xi(e,r,l);break;case"style":G_(e,l,h);return;case"data":if(i!=="object"){Xi(e,"data",l);break}case"src":case"href":if(l===""&&(i!=="a"||r!=="href")){e.removeAttribute(r);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(r);break}l=hc(l),e.setAttribute(r,l);break;case"action":case"formAction":if(typeof l=="function"){e.setAttribute(r,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof h=="function"&&(r==="formAction"?(i!=="input"&&Qe(e,i,"name",f.name,f,null),Qe(e,i,"formEncType",f.formEncType,f,null),Qe(e,i,"formMethod",f.formMethod,f,null),Qe(e,i,"formTarget",f.formTarget,f,null)):(Qe(e,i,"encType",f.encType,f,null),Qe(e,i,"method",f.method,f,null),Qe(e,i,"target",f.target,f,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(r);break}l=hc(l),e.setAttribute(r,l);break;case"onClick":l!=null&&(e.onclick=ya);return;case"onScroll":l!=null&&Ne("scroll",e);return;case"onScrollEnd":l!=null&&Ne("scrollend",e);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(a(61));if(r=l.__html,r!=null){if(f.children!=null)throw Error(a(60));h?.__html!==r&&(e.innerHTML=r)}}break;case"multiple":e.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":e.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){e.removeAttribute("xlink:href");break}r=hc(l),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",r);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(r,l):e.removeAttribute(r);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(r,""):e.removeAttribute(r);break;case"capture":case"download":l===!0?e.setAttribute(r,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(r,l):e.removeAttribute(r);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?e.setAttribute(r,l):e.removeAttribute(r);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?e.removeAttribute(r):e.setAttribute(r,l);break;case"popover":Ne("beforetoggle",e),Ne("toggle",e),bi(e,"popover",l);break;case"xlinkActuate":ge(e,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":ge(e,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":ge(e,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":ge(e,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":ge(e,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":ge(e,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":ge(e,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":ge(e,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":ge(e,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":bi(e,"is",l);break;case"innerText":case"textContent":return;default:if(!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")r=pT.get(r)||r,bi(e,r,l);else return}ce=!0}function Bp(e,i,r,l,f,h){switch(r){case"style":G_(e,l,h);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(a(61));if(r=l.__html,r!=null){if(f.children!=null)throw Error(a(60));h?.__html!==r&&(e.innerHTML=r)}}break;case"children":if(typeof l=="string")po(e,l);else if(typeof l=="number"||typeof l=="bigint")po(e,""+l);else return;break;case"onScroll":l!=null&&Ne("scroll",e);return;case"onScrollEnd":l!=null&&Ne("scrollend",e);return;case"onClick":l!=null&&(e.onclick=ya);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!je.hasOwnProperty(r))t:{if(r[0]==="o"&&r[1]==="n"&&(f=r.endsWith("Capture"),h=r.slice(2,f?r.length-7:void 0),i=e[Xn]||null,i=i!=null?i[r]:null,typeof i=="function"&&e.removeEventListener(h,i,f),typeof l=="function")){typeof i!="function"&&i!==null&&(r in e?e[r]=null:e.hasAttribute(r)&&e.removeAttribute(r)),e.addEventListener(h,l,f);break t}ce=!0,r in e?e[r]=l:l===!0?e.setAttribute(r,""):bi(e,r,l)}return}ce=!0}function Zn(e,i,r){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ne("error",e),Ne("load",e);var l=!1,f=!1,h;for(h in r)if(r.hasOwnProperty(h)){var M=r[h];if(M!=null)switch(h){case"src":l=!0;break;case"srcSet":f=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:Qe(e,i,h,M,r,null)}}f&&Qe(e,i,"srcSet",r.srcSet,r,null),l&&Qe(e,i,"src",r.src,r,null);return;case"input":Ne("invalid",e);var w=h=M=f=null,B=null,$=null;for(l in r)if(r.hasOwnProperty(l)){var ut=r[l];if(ut!=null)switch(l){case"name":f=ut;break;case"type":M=ut;break;case"checked":B=ut;break;case"defaultChecked":$=ut;break;case"value":h=ut;break;case"defaultValue":w=ut;break;case"children":case"dangerouslySetInnerHTML":if(ut!=null)throw Error(a(137,i));break;default:Qe(e,i,l,ut,r,null)}}F_(e,h,w,B,$,M,f,!1);return;case"select":Ne("invalid",e),l=M=h=null;for(f in r)if(r.hasOwnProperty(f)&&(w=r[f],w!=null))switch(f){case"value":h=w;break;case"defaultValue":M=w;break;case"multiple":l=w;default:Qe(e,i,f,w,r,null)}i=h,r=M,e.multiple=!!l,i!=null?ho(e,!!l,i,!1):r!=null&&ho(e,!!l,r,!0);return;case"textarea":Ne("invalid",e),h=f=l=null;for(M in r)if(r.hasOwnProperty(M)&&(w=r[M],w!=null))switch(M){case"value":l=w;break;case"defaultValue":f=w;break;case"children":h=w;break;case"dangerouslySetInnerHTML":if(w!=null)throw Error(a(91));break;default:Qe(e,i,M,w,r,null)}B_(e,l,f,h);return;case"option":for(B in r)r.hasOwnProperty(B)&&(l=r[B],l!=null)&&(B==="selected"?e.selected=l&&typeof l!="function"&&typeof l!="symbol":Qe(e,i,B,l,r,null));return;case"dialog":Ne("beforetoggle",e),Ne("toggle",e),Ne("cancel",e),Ne("close",e);break;case"iframe":case"object":Ne("load",e);break;case"video":case"audio":for(l=0;l<mu.length;l++)Ne(mu[l],e);break;case"image":Ne("error",e),Ne("load",e);break;case"details":Ne("toggle",e);break;case"embed":case"source":case"link":Ne("error",e),Ne("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for($ in r)if(r.hasOwnProperty($)&&(l=r[$],l!=null))switch($){case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:Qe(e,i,$,l,r,null)}return;default:if(Gd(i)){for(ut in r)r.hasOwnProperty(ut)&&(l=r[ut],l!==void 0&&Bp(e,i,ut,l,r,void 0));return}}for(w in r)r.hasOwnProperty(w)&&(l=r[w],l!=null&&Qe(e,i,w,l,r,null))}var K1={};function Q1(e,i,r,l){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var f=null,h=null,M=null,w=null,B=null,$=null,ut=null;for(ot in r){var xt=r[ot];if(r.hasOwnProperty(ot)&&xt!=null)switch(ot){case"checked":break;case"value":break;case"defaultValue":B=xt;default:l.hasOwnProperty(ot)||Qe(e,i,ot,null,l,xt)}}for(var Z in l){var ot=l[Z];if(xt=r[Z],l.hasOwnProperty(Z)&&(ot!=null||xt!=null))switch(Z){case"type":ot!==xt&&(ce=!0),h=ot;break;case"name":ot!==xt&&(ce=!0),f=ot;break;case"checked":ot!==xt&&(ce=!0),$=ot;break;case"defaultChecked":ot!==xt&&(ce=!0),ut=ot;break;case"value":ot!==xt&&(ce=!0),M=ot;break;case"defaultValue":ot!==xt&&(ce=!0),w=ot;break;case"children":case"dangerouslySetInnerHTML":if(ot!=null)throw Error(a(137,i));break;default:ot!==xt&&Qe(e,i,Z,ot,l,xt)}}Bd(e,M,w,B,$,ut,h,f);return;case"select":ot=M=w=Z=null;for(h in r)if(B=r[h],r.hasOwnProperty(h)&&B!=null)switch(h){case"value":break;case"multiple":ot=B;default:l.hasOwnProperty(h)||Qe(e,i,h,null,l,B)}for(f in l)if(h=l[f],B=r[f],l.hasOwnProperty(f)&&(h!=null||B!=null))switch(f){case"value":h!==B&&(ce=!0),Z=h;break;case"defaultValue":h!==B&&(ce=!0),w=h;break;case"multiple":h!==B&&(ce=!0),M=h;default:h!==B&&Qe(e,i,f,h,l,B)}i=w,r=M,l=ot,Z!=null?ho(e,!!r,Z,!1):!!l!=!!r&&(i!=null?ho(e,!!r,i,!0):ho(e,!!r,r?[]:"",!1));return;case"textarea":ot=Z=null;for(w in r)if(f=r[w],r.hasOwnProperty(w)&&f!=null&&!l.hasOwnProperty(w))switch(w){case"value":break;case"children":break;default:Qe(e,i,w,null,l,f)}for(M in l)if(f=l[M],h=r[M],l.hasOwnProperty(M)&&(f!=null||h!=null))switch(M){case"value":f!==h&&(ce=!0),Z=f;break;case"defaultValue":f!==h&&(ce=!0),ot=f;break;case"children":break;case"dangerouslySetInnerHTML":if(f!=null)throw Error(a(91));break;default:f!==h&&Qe(e,i,M,f,l,h)}z_(e,Z,ot);return;case"option":for(var Vt in r)Z=r[Vt],r.hasOwnProperty(Vt)&&Z!=null&&!l.hasOwnProperty(Vt)&&(Vt==="selected"?e.selected=!1:Qe(e,i,Vt,null,l,Z));for(B in l)Z=l[B],ot=r[B],l.hasOwnProperty(B)&&Z!==ot&&(Z!=null||ot!=null)&&(B==="selected"?(Z!==ot&&(ce=!0),e.selected=Z&&typeof Z!="function"&&typeof Z!="symbol"):Qe(e,i,B,Z,l,ot));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Jt in r)Z=r[Jt],r.hasOwnProperty(Jt)&&Z!=null&&!l.hasOwnProperty(Jt)&&Qe(e,i,Jt,null,l,Z);for($ in l)if(Z=l[$],ot=r[$],l.hasOwnProperty($)&&Z!==ot&&(Z!=null||ot!=null))switch($){case"children":case"dangerouslySetInnerHTML":if(Z!=null)throw Error(a(137,i));break;default:Qe(e,i,$,Z,l,ot)}return;default:if(Gd(i)){for(var ye in r)Z=r[ye],r.hasOwnProperty(ye)&&Z!==void 0&&!l.hasOwnProperty(ye)&&Bp(e,i,ye,void 0,l,Z);for(ut in l)Z=l[ut],ot=r[ut],!l.hasOwnProperty(ut)||Z===ot||Z===void 0&&ot===void 0||Bp(e,i,ut,Z,l,ot);return}}for(var J in r)Z=r[J],r.hasOwnProperty(J)&&Z!=null&&!l.hasOwnProperty(J)&&Qe(e,i,J,null,l,Z);for(xt in l)Z=l[xt],ot=r[xt],!l.hasOwnProperty(xt)||Z===ot||Z==null&&ot==null||Qe(e,i,xt,Z,l,ot)}function Yx(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function J1(){if(typeof performance.getEntriesByType=="function"){for(var e=0,i=0,r=performance.getEntriesByType("resource"),l=0;l<r.length;l++){var f=r[l],h=f.transferSize,M=f.initiatorType,w=f.duration;if(h&&w&&Yx(M)){for(M=0,w=f.responseEnd,l+=1;l<r.length;l++){var B=r[l],$=B.startTime;if($>w)break;var ut=B.transferSize,xt=B.initiatorType;ut&&Yx(xt)&&(B=B.responseEnd,M+=ut*(B<w?1:(w-$)/(B-$)))}if(--l,i+=8*(h+M)/(f.duration/1e3),e++,10<e)break}}if(0<e)return i/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Hp=null,Gp=null;function gu(e){return e.nodeType===9?e:e.ownerDocument}function jx(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Zx(e,i){if(e===0)switch(i){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&i==="foreignObject"?0:e}function Kx(e,i,r,l){return r=gu(r).createElement(e),r[Ln]=l,r[Xn]=i,Zn(r,e,i),Bt(r),r}function Vp(e,i){return e==="textarea"||e==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.children=="bigint"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var kp=null;function $1(){var e=window.event;return e&&e.type==="popstate"?e===kp?!1:(kp=e,!0):(kp=null,!1)}var Xp=typeof setTimeout=="function"?setTimeout:void 0,tb=typeof clearTimeout=="function"?clearTimeout:void 0,Qx=typeof Promise=="function"?Promise:void 0,Jx=typeof requestAnimationFrame=="function"?requestAnimationFrame:Xp,eb=typeof queueMicrotask=="function"?queueMicrotask:typeof Qx<"u"?function(e){return Qx.resolve(null).then(e).catch(nb)}:Xp;function nb(e){setTimeout(function(){throw e})}function Xr(e){return e==="head"}function $x(e,i){var r=i,l=0;do{var f=r.nextSibling;if(e.removeChild(r),f&&f.nodeType===8)if(r=f.data,r==="/$"||r==="/&"){if(l===0){e.removeChild(f),Qo(i);return}l--}else if(r==="$"||r==="$?"||r==="$~"||r==="$!"||r==="&")l++;else if(r==="html")Jp(e.ownerDocument.documentElement);else if(r==="head"){r=e.ownerDocument.head,Jp(r);for(var h=r.firstChild;h;){var M=h.nextSibling,w=h.nodeName;h[Ut]||w==="SCRIPT"||w==="STYLE"||w==="LINK"&&h.rel.toLowerCase()==="stylesheet"||r.removeChild(h),h=M}}else r==="body"&&Jp(e.ownerDocument.body);r=f}while(r);Qo(i)}function tS(e,i){var r=e;e=0;do{var l=r.nextSibling;if(r.nodeType===1?i?(r._stashedDisplay=r.style.display,r.style.display="none"):(r.style.display=r._stashedDisplay||"",r.getAttribute("style")===""&&r.removeAttribute("style")):r.nodeType===3&&(i?(r._stashedText=r.nodeValue,r.nodeValue=""):r.nodeValue=r._stashedText||""),l&&l.nodeType===8)if(r=l.data,r==="/$"){if(e===0)break;e--}else r!=="$"&&r!=="$?"&&r!=="$~"&&r!=="$!"||e++;r=l}while(r)}function eS(e,i,r){if(i=CSS.escape(i)!==i?"r-"+btoa(i).replace(/=/g,""):i,e.style.viewTransitionName=i,r!=null&&(e.style.viewTransitionClass=r),r=getComputedStyle(e),r.display==="inline"){if(i=e.getClientRects(),i.length===1)var l=1;else for(var f=l=0;f<i.length;f++){var h=i[f];0<h.width&&0<h.height&&l++}l===1&&(e=e.style,e.display=i.length===1?"inline-block":"block",e.marginTop="-"+r.paddingTop,e.marginBottom="-"+r.paddingBottom)}}function nS(e,i){e=e.style,i=i.style;var r=i!=null?i.hasOwnProperty("viewTransitionName")?i.viewTransitionName:i.hasOwnProperty("view-transition-name")?i["view-transition-name"]:null:null;e.viewTransitionName=r==null||typeof r=="boolean"?"":(""+r).trim(),r=i!=null?i.hasOwnProperty("viewTransitionClass")?i.viewTransitionClass:i.hasOwnProperty("view-transition-class")?i["view-transition-class"]:null:null,e.viewTransitionClass=r==null||typeof r=="boolean"?"":(""+r).trim(),e.display==="inline-block"&&(i==null?e.display=e.margin="":(r=i.display,e.display=r==null||typeof r=="boolean"?"":r,r=i.margin,r!=null?e.margin=r:(r=i.hasOwnProperty("marginTop")?i.marginTop:i["margin-top"],e.marginTop=r==null||typeof r=="boolean"?"":r,i=i.hasOwnProperty("marginBottom")?i.marginBottom:i["margin-bottom"],e.marginBottom=i==null||typeof i=="boolean"?"":i)))}function ib(e,i,r){return r=r.ownerDocument.defaultView,{rect:e,abs:i.position==="absolute"||i.position==="fixed",clip:i.clipPath!=="none"||i.overflow!=="visible"||i.filter!=="none"||i.mask!=="none"||i.mask!=="none"||i.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=r.innerHeight&&e.left<=r.innerWidth}}function qp(e){var i=e.getBoundingClientRect(),r=getComputedStyle(e);return ib(i,r,e)}function ab(e){return e.documentElement.clientHeight}function rb(e){this.addEventListener("load",e),this.addEventListener("error",e)}function sb(e,i,r,l,f,h,M,w,B){var $=i.nodeType===9?i:i.ownerDocument;try{var ut=$.startViewTransition({update:function(){var Z=$.defaultView,ot=Z.navigation&&Z.navigation.transition,Vt=$.fonts.status;l();var Jt=[];if(Vt==="loaded"&&(ab($),$.fonts.status==="loading"&&Jt.push($.fonts.ready)),Vt=Jt.length,e!==null)for(var ye=e.suspenseyImages,J=0,W=0;W<ye.length;W++){var nt=ye[W];if(!nt.complete){var gt=nt.getBoundingClientRect();if(0<gt.bottom&&0<gt.right&&gt.top<Z.innerHeight&&gt.left<Z.innerWidth){if(J+=ES(nt),J>Ef){Jt.length=Vt;break}nt=new Promise(rb.bind(nt)),Jt.push(nt)}}}if(0<Jt.length)return Z=Promise.race([Promise.all(Jt),new Promise(function(jt){return setTimeout(jt,500)})]).then(f,f),(ot?Promise.allSettled([ot.finished,Z]):Z).then(h,h);if(f(),ot)return ot.finished.then(h,h);h()},types:r});$.__reactViewTransition=ut;var xt=[];return ut.ready.then(function(){for(var Z=$.documentElement.getAnimations({subtree:!0}),ot=0;ot<Z.length;ot++){var Vt=Z[ot],Jt=Vt.effect,ye=Jt.pseudoElement;if(ye!=null&&ye.startsWith("::view-transition")){xt.push(Vt),Vt=Jt.getKeyframes();for(var J=ye=void 0,W=!0,nt=0;nt<Vt.length;nt++){var gt=Vt[nt],jt=gt.width;if(ye===void 0)ye=jt;else if(ye!==jt){W=!1;break}if(jt=gt.height,J===void 0)J=jt;else if(J!==jt){W=!1;break}delete gt.width,delete gt.height,gt.transform==="none"&&delete gt.transform}W&&ye!==void 0&&J!==void 0&&(Jt.setKeyframes(Vt),W=getComputedStyle(Jt.target,Jt.pseudoElement),W.width!==ye||W.height!==J)&&(W=Vt[0],W.width=ye,W.height=J,W=Vt[Vt.length-1],W.width=ye,W.height=J,Jt.setKeyframes(Vt))}}M()},function(Z){$.__reactViewTransition===ut&&($.__reactViewTransition=null);try{typeof Z=="object"&&Z!==null&&Z.name==="InvalidStateError"&&(Z.message==="View transition was skipped because document visibility state is hidden."||Z.message==="Skipping view transition because document visibility state has become hidden."||Z.message==="Skipping view transition because viewport size changed."||Z.message==="Transition was aborted because of invalid state")&&(Z=null),Z!==null&&B(Z)}finally{l(),f(),M()}}),ut.finished.finally(function(){for(var Z=0;Z<xt.length;Z++)xt[Z].cancel();$.__reactViewTransition===ut&&($.__reactViewTransition=null),w()}),ut}catch{return l(),f(),M(),null}}function Bs(e,i){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+i+")"}Bs.prototype.animate=function(e,i){return i=typeof i=="number"?{duration:i}:b({},i),i.pseudoElement=this._selector,this._scope.animate(e,i)},Bs.prototype.getAnimations=function(){for(var e=this._scope,i=this._selector,r=e.getAnimations({subtree:!0}),l=[],f=0;f<r.length;f++){var h=r[f].effect;h!==null&&h.target===e&&h.pseudoElement===i&&l.push(r[f])}return l},Bs.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function iS(e){return{name:e,group:new Bs("group",e),imagePair:new Bs("image-pair",e),old:new Bs("old",e),new:new Bs("new",e)}}function Ui(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Ui.prototype.addEventListener=function(e,i,r){var l=null,f=null;if(!(r!=null&&typeof r!="boolean"&&(l=r.signal||null,l!==null&&l.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var h=this._eventListeners;if(rS(h,e,i,r)===-1){var M=this,w=i;r!=null&&typeof r!="boolean"&&r.once===!0&&(w=function(B){M.removeEventListener(e,i,r),typeof i=="function"?i.call(this,B):i.handleEvent(B)}),l!==null&&(f=M.removeEventListener.bind(M,e,i,r),l.addEventListener("abort",f,{once:!0}),f=l.removeEventListener.bind(l,"abort",f)),l=qo(r),h.push({type:e,listener:i,optionsOrUseCapture:r,attachedListener:w,cleanup:f}),g(this._fragmentFiber.child,!1,ob,e,w,l)}this._eventListeners=h}};function ob(e,i,r,l){return S(e).addEventListener(i,r,l),!1}Ui.prototype.removeEventListener=function(e,i,r){var l=this._eventListeners;if(l!==null&&(i=rS(l,e,i,r),i!==-1)){var f=l[i];r=f.attachedListener;var h=f.cleanup;f=qo(f.optionsOrUseCapture),g(this._fragmentFiber.child,!1,lb,e,r,f),l.splice(i,1),h!==null&&h()}};function lb(e,i,r,l){return S(e).removeEventListener(i,r,l),!1}function qo(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function aS(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function rS(e,i,r,l){if(e.length===0)return-1;l=aS(l);for(var f=0;f<e.length;f++){var h=e[f];if(h.type===i&&h.listener===r&&aS(h.optionsOrUseCapture)===l)return f}return-1}Ui.prototype.dispatchEvent=function(e){var i=v(this._fragmentFiber);if(i===null)return!0;i=S(i);var r=this._eventListeners;if(r!==null&&0<r.length||!e.bubbles){var l=i.nodeType===9?i.createComment(""):document.createTextNode("");if(r)for(var f=0;f<r.length;f++){var h=r[f];l.addEventListener(h.type,h.attachedListener,qo(h.optionsOrUseCapture))}if(i.appendChild(l),e=l.dispatchEvent(e),r)for(f=0;f<r.length;f++)h=r[f],l.removeEventListener(h.type,h.attachedListener,qo(h.optionsOrUseCapture));return i.removeChild(l),e}return i.dispatchEvent(e)},Ui.prototype.focus=function(e){g(this._fragmentFiber.child,!0,sS,e,void 0,void 0)};function sS(e,i){return e.tag===6?!1:(e=S(e),Sb(e,i))}Ui.prototype.focusLast=function(e){var i=[];g(this._fragmentFiber.child,!0,Wp,i,void 0,void 0);for(var r=i.length-1;0<=r&&!sS(i[r],e);r--);};function Wp(e,i){return i.push(e),!1}Ui.prototype.blur=function(){var e=v(this._fragmentFiber);e!==null&&(e=S(e),e=gu(e).activeElement,e!==null&&g(this._fragmentFiber.child,!1,ub,e,void 0,void 0))};function ub(e,i){return e.tag===6?!1:(e=S(e),e===i||e.contains(i)?(i.blur(),!0):!1)}Ui.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),g(this._fragmentFiber.child,!1,cb,e,void 0,void 0)};function cb(e,i){return e.tag===6||(e=S(e),i.observe(e)),!1}Ui.prototype.unobserveUsing=function(e){var i=this._observers;if(i!==null&&i.has(e)){i.delete(e),g(this._fragmentFiber.child,!1,fb,e,void 0,void 0);for(var r=i=0;r<pa.length;r++){var l=pa[r];l.fragmentInstance===this&&l.observer===e?e.unobserve(l.instance):pa[i++]=l}pa.length=i}};function fb(e,i){return e.tag===6||(e=S(e),i.unobserve(e)),!1}var pa=[],Yp=!1;function db(e,i,r){pa.push({fragmentInstance:e,observer:i,instance:r}),Yp||(Yp=!0,yb(function(){Yp=!1;var l=pa;pa=[];for(var f=0;f<l.length;f++){var h=l[f];h.observer.unobserve(h.instance)}}))}Ui.prototype.getClientRects=function(){var e=[];return g(this._fragmentFiber.child,!1,hb,e,void 0,void 0),e};function hb(e,i){if(e.tag===6){e=e.stateNode;var r=e.ownerDocument.createRange();r.selectNodeContents(e),i.push.apply(i,r.getClientRects())}else e=S(e),i.push.apply(i,e.getClientRects());return!1}Ui.prototype.getRootNode=function(e){var i=v(this._fragmentFiber);return i===null?this:S(i).getRootNode(e)},Ui.prototype.compareDocumentPosition=function(e){var i=v(this._fragmentFiber);if(i===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var r=[];g(this._fragmentFiber.child,!1,Wp,r,void 0,void 0);var l=S(i);if(r.length===0){if(r=l,x(this._fragmentFiber)){t:{for(i=this._fragmentFiber.return;i!==null;){if(i.tag===4){i=i.stateNode.containerInfo;break t}if(i.tag===3||i.tag===5||i.tag===27)break;i=i.return}i=null}i!=null&&(r=i)}i=this._fragmentFiber;var f=l=r.compareDocumentPosition(e);return r===e?f=Node.DOCUMENT_POSITION_CONTAINS:l&Node.DOCUMENT_POSITION_CONTAINED_BY&&(r=T(i)[1],r===null?f=Node.DOCUMENT_POSITION_PRECEDING:(e=S(r).compareDocumentPosition(e),f=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),f|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}i=S(r[0]),f=S(r[r.length-1]);var h=x(this._fragmentFiber)?i.parentElement:l;if(h==null)return Node.DOCUMENT_POSITION_DISCONNECTED;l=h.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY,h=h.compareDocumentPosition(f)&Node.DOCUMENT_POSITION_CONTAINED_BY;var M=i.compareDocumentPosition(e),w=f.compareDocumentPosition(e),B=M&Node.DOCUMENT_POSITION_CONTAINED_BY||w&Node.DOCUMENT_POSITION_CONTAINED_BY;return w=l&&h&&M&Node.DOCUMENT_POSITION_FOLLOWING&&w&Node.DOCUMENT_POSITION_PRECEDING,i=l&&i===e||h&&f===e||B||w?Node.DOCUMENT_POSITION_CONTAINED_BY:!l&&i===e||!h&&f===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:M,i&Node.DOCUMENT_POSITION_DISCONNECTED||i&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||pb(i,this._fragmentFiber,r[0],r[r.length-1],e)?i:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function pb(e,i,r,l,f){var h=Gt(f);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(r=!!h)t:{for(;h!==null;){if(h.tag===7&&(h===i||h.alternate===i)){r=!0;break t}h=h.return}r=!1}return r}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(h===null)return h=f.ownerDocument,f===h||f===h.documentElement||f===h.body;t:{for(h=i,i=v(i);h!==null;){if(!(h.tag!==5&&h.tag!==3&&h.tag!==27||h!==i&&h.alternate!==i)){h=!0;break t}h=h.return}h=!1}return h}return e&Node.DOCUMENT_POSITION_PRECEDING?((i=!!h)&&!(i=h===r)&&(i=P(r,h,L),i===null?i=!1:(g(i,!0,O,h,r),h=E,E=null,i=h!==null)),i):e&Node.DOCUMENT_POSITION_FOLLOWING?((i=!!h)&&!(i=h===l)&&(i=P(l,h,L),i===null?i=!1:(g(i,!0,D,h,l),h=E,A=E=null,i=h!==null)),i):!1}function oS(e,i){var r=e.ownerDocument.createRange();r.selectNodeContents(e),e=r.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,i?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Ui.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(a(566));var i=[];g(this._fragmentFiber.child,!1,Wp,i,void 0,void 0);var r=e!==!1;if(i.length===0){var l=T(this._fragmentFiber);if(l=r?l[1]||l[0]||v(this._fragmentFiber):l[0]||l[1],l===null)return;if(l.tag===6){e=S(l),oS(e,r);return}if(l=S(l),l.nodeType!==9){if(l.nodeType===11){r="host"in l?l.host:null,r!==null&&r.scrollIntoView(e);return}l.scrollIntoView(e)}}for(l=r?i.length-1:0;l!==(r?-1:i.length);){var f=i[l];f.tag===6?(f=S(f),oS(f,r)):S(f).scrollIntoView(e),l+=r?-1:1}};function mb(e,i){return e=S(e),lS(e,i),!1}function lS(e,i){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(i)}function uS(e,i){var r=i._eventListeners;if(r!==null)for(var l=0;l<r.length;l++){var f=r[l];e.addEventListener(f.type,f.attachedListener,qo(f.optionsOrUseCapture))}e.nodeType!==3&&(r=i._observers,r!==null&&r.forEach(function(h){for(var M=0,w=0;w<pa.length;w++){var B=pa[w];(B.fragmentInstance!==i||B.observer!==h||B.instance!==e)&&(pa[M++]=B)}pa.length=M,h.observe(e)}),lS(e,i))}function _b(e,i){var r=i._eventListeners;if(r!==null)for(var l=0;l<r.length;l++){var f=r[l];e.removeEventListener(f.type,f.attachedListener,qo(f.optionsOrUseCapture))}e.nodeType!==3&&(r=i._observers,r!==null&&r.forEach(function(h){typeof h.rootMargin=="string"?db(i,h,e):h.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(i))}function jp(e){var i=e.firstChild;for(i&&i.nodeType===10&&(i=i.nextSibling);i;){var r=i;switch(i=i.nextSibling,r.nodeName){case"HTML":case"HEAD":case"BODY":jp(r),Lt(r);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(r.rel.toLowerCase()==="stylesheet")continue}e.removeChild(r)}}function gb(e,i,r,l){for(;e.nodeType===1;){var f=r;if(e.nodeName.toLowerCase()!==i.toLowerCase()){if(!l&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(l){if(!e[Ut])switch(i){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(h=e.getAttribute("rel"),h==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(h!==f.rel||e.getAttribute("href")!==(f.href==null||f.href===""?null:f.href)||e.getAttribute("crossorigin")!==(f.crossOrigin==null?null:f.crossOrigin)||e.getAttribute("title")!==(f.title==null?null:f.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(h=e.getAttribute("src"),(h!==(f.src==null?null:f.src)||e.getAttribute("type")!==(f.type==null?null:f.type)||e.getAttribute("crossorigin")!==(f.crossOrigin==null?null:f.crossOrigin))&&h&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(i==="input"&&e.type==="hidden"){var h=f.name==null?null:""+f.name;if(f.type==="hidden"&&e.getAttribute("name")===h)return e}else return e;if(e=$i(e.nextSibling),e===null)break}return null}function vb(e,i,r){if(i==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!r||(e=$i(e.nextSibling),e===null))return null;return e}function cS(e,i){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!i||(e=$i(e.nextSibling),e===null))return null;return e}function Zp(e){return e.data==="$?"||e.data==="$~"}function Kp(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function xb(e,i){var r=e.ownerDocument;if(e.data==="$~")e._reactRetry=i;else if(e.data!=="$?"||r.readyState!=="loading")i();else{var l=function(){i(),r.removeEventListener("DOMContentLoaded",l)};r.addEventListener("DOMContentLoaded",l),e._reactRetry=l}}function $i(e){for(;e!=null;e=e.nextSibling){var i=e.nodeType;if(i===1||i===3)break;if(i===8){if(i=e.data,i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"||i==="F!"||i==="F")break;if(i==="/$"||i==="/&")return null}}return e}var Qp=null;function fS(e){e=e.nextSibling;for(var i=0;e;){if(e.nodeType===8){var r=e.data;if(r==="/$"||r==="/&"){if(i===0)return $i(e.nextSibling);i--}else r!=="$"&&r!=="$!"&&r!=="$?"&&r!=="$~"&&r!=="&"||i++}e=e.nextSibling}return null}function dS(e){e=e.previousSibling;for(var i=0;e;){if(e.nodeType===8){var r=e.data;if(r==="$"||r==="$!"||r==="$?"||r==="$~"||r==="&"){if(i===0)return e;i--}else r!=="/$"&&r!=="/&"||i++}e=e.previousSibling}return null}function Sb(e,i){function r(){l=!0}if(e.ownerDocument.activeElement===e)return!0;var l=!1;try{e.ownerDocument.addEventListener("focus",r,!0),(e.focus||HTMLElement.prototype.focus).call(e,i)}finally{e.ownerDocument.removeEventListener("focus",r,!0)}return l}function yb(e){Jx(function(){Jx(function(i){return e(i)})})}function hS(e,i,r){switch(i=gu(r),e){case"html":if(e=i.documentElement,!e)throw Error(a(452));return e;case"head":if(e=i.head,!e)throw Error(a(453));return e;case"body":if(e=i.body,!e)throw Error(a(454));return e;default:throw Error(a(451))}}function pS(e,i,r){for(var l in r){var f=r[l];r.hasOwnProperty(l)&&f!=null&&Qe(e,i,l,null,K1,f)}r.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===ya&&(e.onclick=null),Lt(e)}function Jp(e){for(var i=e.attributes;i.length;)e.removeAttributeNode(i[0]);Lt(e)}var ta=new Map,mS=new Set;function vu(e){if(typeof e.getRootNode=="function"){var i=e.getRootNode();if(i.nodeType===9||i.nodeType===11)return i}return e.nodeType===9?e:e.ownerDocument}var sr=kt.d;kt.d={f:Mb,r:Eb,D:Tb,C:bb,L:Ab,m:Rb,X:wb,S:Cb,M:Nb};function Mb(){var e=sr.f(),i=pf();return e||i}function Eb(e){var i=Zt(e);i!==null&&i.tag===5&&i.type==="form"?gv(i):sr.r(e)}var Wo=typeof document>"u"?null:document;function _S(e,i,r){var l=Wo;if(l&&typeof i=="string"&&i){var f=Wi(i);f='link[rel="'+e+'"][href="'+f+'"]',typeof r=="string"&&(f+='[crossorigin="'+r+'"]'),mS.has(f)||(mS.add(f),e={rel:e,crossOrigin:r,href:i},l.querySelector(f)===null&&(i=l.createElement("link"),Zn(i,"link",e),Bt(i),l.head.appendChild(i)))}}function Tb(e){sr.D(e),_S("dns-prefetch",e,null)}function bb(e,i){sr.C(e,i),_S("preconnect",e,i)}function Ab(e,i,r){sr.L(e,i,r);var l=Wo;if(l&&e&&i){var f='link[rel="preload"][as="'+Wi(i)+'"]';i==="image"&&r&&r.imageSrcSet?(f+='[imagesrcset="'+Wi(r.imageSrcSet)+'"]',typeof r.imageSizes=="string"&&(f+='[imagesizes="'+Wi(r.imageSizes)+'"]')):f+='[href="'+Wi(e)+'"]';var h=f;switch(i){case"style":h=Yo(e);break;case"script":h=jo(e)}if(!(ta.has(h)||(e=b({rel:"preload",href:i==="image"&&r&&r.imageSrcSet?void 0:e,as:i},r),ta.set(h,e),l.querySelector(f)!==null||i==="style"&&l.querySelector(xu(h))||i==="script"&&l.querySelector(Su(h))))){var M=l.createElement("link");Zn(M,"link",e),i==="style"&&(M[Wt]=!0,M.onload=M.onerror=function(){Te(M)}),Bt(M),l.head.appendChild(M)}}}function Rb(e,i){sr.m(e,i);var r=Wo;if(r&&e){var l=i&&typeof i.as=="string"?i.as:"script",f='link[rel="modulepreload"][as="'+Wi(l)+'"][href="'+Wi(e)+'"]',h=f;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":h=jo(e)}if(!ta.has(h)&&(e=b({rel:"modulepreload",href:e},i),ta.set(h,e),r.querySelector(f)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(r.querySelector(Su(h)))return}l=r.createElement("link"),Zn(l,"link",e),Bt(l),r.head.appendChild(l)}}}function Cb(e,i,r){sr.S(e,i,r);var l=Wo;if(l&&e){var f=_e(l).hoistableStyles,h=Yo(e);i=i||"default";var M=f.get(h);if(!M){var w={loading:0,preload:null};if(M=l.querySelector(xu(h)))w.loading=5;else{e=b({rel:"stylesheet",href:e,"data-precedence":i},r),(r=ta.get(h))&&$p(e,r);var B=M=l.createElement("link");Bt(B),Zn(B,"link",e),B._p=new Promise(function($,ut){B.onload=$,B.onerror=ut}),B.addEventListener("load",function(){w.loading|=1}),B.addEventListener("error",function(){w.loading|=2}),w.loading|=4,yf(M,i,l)}M={type:"stylesheet",instance:M,count:1,state:w},f.set(h,M)}}}function wb(e,i){sr.X(e,i);var r=Wo;if(r&&e){var l=_e(r).hoistableScripts,f=jo(e),h=l.get(f);h||(h=r.querySelector(Su(f)),h||(e=b({src:e,async:!0},i),(i=ta.get(f))&&tm(e,i),h=r.createElement("script"),Bt(h),Zn(h,"link",e),r.head.appendChild(h)),h={type:"script",instance:h,count:1,state:null},l.set(f,h))}}function Nb(e,i){sr.M(e,i);var r=Wo;if(r&&e){var l=_e(r).hoistableScripts,f=jo(e),h=l.get(f);h||(h=r.querySelector(Su(f)),h||(e=b({src:e,async:!0,type:"module"},i),(i=ta.get(f))&&tm(e,i),h=r.createElement("script"),Bt(h),Zn(h,"link",e),r.head.appendChild(h)),h={type:"script",instance:h,count:1,state:null},l.set(f,h))}}function gS(e,i,r,l){var f=(f=de.current)?vu(f):null;if(!f)throw Error(a(446));switch(e){case"meta":case"title":return null;case"style":return typeof r.precedence=="string"&&typeof r.href=="string"?(r=Yo(r.href),i=_e(f).hoistableStyles,l=i.get(r),l||(l={type:"style",instance:null,count:0,state:null},i.set(r,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(r.rel==="stylesheet"&&typeof r.href=="string"&&typeof r.precedence=="string"){e=Yo(r.href);var h=_e(f).hoistableStyles,M=h.get(e);if(M||(f=f.ownerDocument||f,M={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},h.set(e,M),(h=f.querySelector(xu(e)))?h._p||(M.instance=h,M.state.loading=5):(h=ta.get(e),h||(h={rel:"preload",as:"style",href:r.href,crossOrigin:r.crossOrigin,integrity:r.integrity,media:r.media,hrefLang:r.hrefLang,referrerPolicy:r.referrerPolicy},ta.set(e,h)),Db(f,e,h,M.state))),i&&l===null)throw Error(a(528,""));return M}if(i&&l!==null)throw Error(a(529,""));return null;case"script":return i=r.async,r=r.src,typeof r=="string"&&i&&typeof i!="function"&&typeof i!="symbol"?(r=jo(r),i=_e(f).hoistableScripts,l=i.get(r),l||(l={type:"script",instance:null,count:0,state:null},i.set(r,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(a(444,e))}}function Yo(e){return'href="'+Wi(e)+'"'}function xu(e){return'link[rel="stylesheet"]['+e+"]"}function vS(e){return b({},e,{"data-precedence":e.precedence,precedence:null})}function Db(e,i,r,l){if(i=e.querySelector('link[rel="preload"][as="style"]['+i+"]")){if(i[Wt]!==!0){l.loading=1;return}}else i=e.createElement("link"),i[Wt]=!0,i.onload=i.onerror=Te.bind(null,i),Zn(i,"link",r),Bt(i),e.head.appendChild(i);l.preload=i,i.addEventListener("load",function(){return l.loading|=1}),i.addEventListener("error",function(){return l.loading|=2})}function jo(e){return'[src="'+Wi(e)+'"]'}function Su(e){return"script[async]"+e}function xS(e,i,r){if(i.count++,i.instance===null)switch(i.type){case"style":var l=e.querySelector('style[data-href~="'+Wi(r.href)+'"]');if(l)return i.instance=l,Bt(l),l;var f=b({},r,{"data-href":r.href,"data-precedence":r.precedence,href:null,precedence:null});return l=(e.ownerDocument||e).createElement("style"),Bt(l),Zn(l,"style",f),yf(l,r.precedence,e),i.instance=l;case"stylesheet":f=Yo(r.href);var h=e.querySelector(xu(f));if(h)return i.state.loading|=4,i.instance=h,Bt(h),h;l=vS(r),(f=ta.get(f))&&$p(l,f),h=(e.ownerDocument||e).createElement("link"),Bt(h);var M=h;return M._p=new Promise(function(w,B){M.onload=w,M.onerror=B}),Zn(h,"link",l),i.state.loading|=4,yf(h,r.precedence,e),i.instance=h;case"script":return h=jo(r.src),(f=e.querySelector(Su(h)))?(i.instance=f,Bt(f),f):(l=r,(f=ta.get(h))&&(l=b({},r),tm(l,f)),e=e.ownerDocument||e,f=e.createElement("script"),Bt(f),Zn(f,"link",l),e.head.appendChild(f),i.instance=f);case"void":return null;default:throw Error(a(443,i.type))}else i.type==="stylesheet"&&(i.state.loading&4)===0&&(l=i.instance,i.state.loading|=4,yf(l,r.precedence,e));return i.instance}function yf(e,i,r){for(var l=r.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),f=l.length?l[l.length-1]:null,h=f,M=0;M<l.length;M++){var w=l[M];if(w.dataset.precedence===i)h=w;else if(h!==f)break}h?h.parentNode.insertBefore(e,h.nextSibling):(i=r.nodeType===9?r.head:r,i.insertBefore(e,i.firstChild))}function $p(e,i){e.crossOrigin==null&&(e.crossOrigin=i.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=i.referrerPolicy),e.title==null&&(e.title=i.title)}function tm(e,i){e.crossOrigin==null&&(e.crossOrigin=i.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=i.referrerPolicy),e.integrity==null&&(e.integrity=i.integrity)}var Mf=null;function SS(e,i,r){if(Mf===null){var l=new Map,f=Mf=new Map;f.set(r,l)}else f=Mf,l=f.get(r),l||(l=new Map,f.set(r,l));if(l.has(e))return l;for(l.set(e,null),r=r.getElementsByTagName(e),f=0;f<r.length;f++){var h=r[f];if(!(h[Ut]||h[Ln]||e==="link"&&h.getAttribute("rel")==="stylesheet")&&h.namespaceURI!=="http://www.w3.org/2000/svg"){var M=h.getAttribute(i)||"";M=e+M;var w=l.get(M);w?w.push(h):l.set(M,[h])}}return l}function em(e,i,r){e=e.ownerDocument||e,e.head.insertBefore(r,i==="title"?e.querySelector("head > title"):null)}function Ub(e,i,r){if(r===1||i.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof i.precedence!="string"||typeof i.href!="string"||i.href==="")break;return!0;case"link":if(typeof i.rel!="string"||typeof i.href!="string"||i.href===""||i.onLoad||i.onError)break;return i.rel==="stylesheet"?(e=i.disabled,typeof i.precedence=="string"&&e==null):!0;case"script":if(i.async&&typeof i.async!="function"&&typeof i.async!="symbol"&&!i.onLoad&&!i.onError&&i.src&&typeof i.src=="string")return!0}return!1}function yS(e,i){return e==="img"&&i.src!=null&&i.src!==""&&i.onLoad==null&&i.loading!=="lazy"}function MS(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function ES(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function TS(e,i){typeof i.decode=="function"&&(e.imgCount++,i.complete||(e.imgBytes+=ES(i),e.suspenseyImages.push(i)),e=Pb.bind(e),i.decode().then(e,e))}function Lb(e,i,r,l){if(r.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(r.state.loading&4)===0){if(r.instance===null){var f=Yo(l.href),h=i.querySelector(xu(f));if(h){i=h._p,i!==null&&typeof i=="object"&&typeof i.then=="function"&&(e.count++,e=yu.bind(e),i.then(e,e)),r.state.loading|=4,r.instance=h,Bt(h);return}h=i.ownerDocument||i,l=vS(l),(f=ta.get(f))&&$p(l,f),h=h.createElement("link"),Bt(h);var M=h;M._p=new Promise(function(w,B){M.onload=w,M.onerror=B}),Zn(h,"link",l),r.instance=h}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(r,i),(i=r.state.preload)&&(r.state.loading&3)===0&&(e.count++,r=yu.bind(e),i.addEventListener("load",r),i.addEventListener("error",r))}}var Ef=0;function Ob(e,i){return e.stylesheets&&e.count===0&&bf(e,e.stylesheets),0<e.count||0<e.imgCount?function(r){var l=setTimeout(function(){if(e.stylesheets&&bf(e,e.stylesheets),e.unsuspend){var h=e.unsuspend;e.unsuspend=null,h()}},6e4+i);0<e.imgBytes&&Ef===0&&(Ef=62500*J1());var f=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&bf(e,e.stylesheets),e.unsuspend)){var h=e.unsuspend;e.unsuspend=null,h()}},(e.imgBytes>Ef?50:800)+i);return e.unsuspend=r,function(){e.unsuspend=null,clearTimeout(l),clearTimeout(f)}}:null}function bS(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)bf(e,e.stylesheets);else if(e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}}}function yu(){this.count--,bS(this)}function Pb(){this.imgCount--,bS(this)}var Tf=null;function bf(e,i){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Tf=new Map,i.forEach(Ib,e),Tf=null,yu.call(e))}function Ib(e,i){if(!(i.state.loading&4)){var r=Tf.get(e);if(r)var l=r.get(null);else{r=new Map,Tf.set(e,r);for(var f=e.querySelectorAll("link[data-precedence],style[data-precedence]"),h=0;h<f.length;h++){var M=f[h];(M.nodeName==="LINK"||M.getAttribute("media")!=="not all")&&(r.set(M.dataset.precedence,M),l=M)}l&&r.set(null,l)}f=i.instance,M=f.getAttribute("data-precedence"),h=r.get(M)||l,h===l&&r.set(null,f),r.set(M,f),this.count++,l=yu.bind(this),f.addEventListener("load",l),f.addEventListener("error",l),h?h.parentNode.insertBefore(f,h.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(f,e.firstChild)),i.state.loading|=4}}var Zo={$$typeof:tt,Provider:null,Consumer:null,_currentValue:Me,_currentValue2:Me,_threadCount:0};function Fb(e,i,r,l,f,h,M,w,B){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=uo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=uo(0),this.hiddenUpdates=uo(null),this.identifierPrefix=l,this.onUncaughtError=f,this.onCaughtError=h,this.onRecoverableError=M,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=B,this.transitionTypes=null,this.incompleteTransitions=new Map}function AS(e,i,r,l,f,h,M,w,B,$,ut,xt){return e=new Fb(e,i,r,M,B,$,ut,xt,w),i=1,h===!0&&(i|=24),h=fi(3,null,null,i),e.current=h,h.stateNode=e,i=_h(),i.refCount++,e.pooledCache=i,i.refCount++,h.memoizedState={element:l,isDehydrated:r,cache:i},Sh(h),e}function RS(e){return e?(e=yo,e):yo}function CS(e,i,r,l,f,h){f=RS(f),l.context===null?l.context=f:l.pendingContext=f,l=Ur(i),l.payload={element:r},h=h===void 0?null:h,h!==null&&(l.callback=h),r=Lr(e,l,i),r!==null&&(mi(r,e,i),Jl(r,e,i))}function wS(e,i){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var r=e.retryLane;e.retryLane=r!==0&&r<i?r:i}}function nm(e,i){wS(e,i),(e=e.alternate)&&wS(e,i)}function NS(e){if(e.tag===13||e.tag===31){var i=Ms(e,67108864);i!==null&&mi(i,e,67108864),nm(e,67108864)}}function DS(e){if(e.tag===13||e.tag===31){var i=Di();i=Pl(i);var r=Ms(e,i);r!==null&&mi(r,e,i),nm(e,i)}}var Ko=!0;function zb(e,i,r,l){var f=Tt.T;Tt.T=null;var h=kt.p;try{kt.p=2,im(e,i,r,l)}finally{kt.p=h,Tt.T=f}}function Bb(e,i,r,l){var f=Tt.T;Tt.T=null;var h=kt.p;try{kt.p=8,im(e,i,r,l)}finally{kt.p=h,Tt.T=f}}function im(e,i,r,l){if(Ko){var f=am(l);if(f===null)zp(e,i,l,Af,r),LS(e,l);else if(Gb(f,e,i,r,l))l.stopPropagation();else if(LS(e,l),i&4&&-1<Hb.indexOf(e)){for(;f!==null;){var h=Zt(f);if(h!==null)switch(h.tag){case 3:if(h=h.stateNode,h.current.memoizedState.isDehydrated){var M=oa(h.pendingLanes);if(M!==0){var w=h;for(w.pendingLanes|=2,w.entangledLanes|=2;M;){var B=1<<31-Yt(M);w.entanglements[1]|=B,M&=~B}Da(h),(Xe&6)===0&&(ff=dt()+500,pu(0))}}break;case 31:case 13:w=Ms(h,2),w!==null&&mi(w,h,2),pf(),nm(h,2)}if(h=am(l),h===null&&zp(e,i,l,Af,r),h===f)break;f=h}f!==null&&l.stopPropagation()}else zp(e,i,l,null,r)}}function am(e){return e=kd(e),rm(e)}var Af=null;function rm(e){if(Af=null,e=Gt(e),e!==null){var i=u(e);if(i===null)e=null;else{var r=i.tag;if(r===13){if(e=c(i),e!==null)return e;e=null}else if(r===31){if(e=d(i),e!==null)return e;e=null}else if(r===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;e=null}else i!==e&&(e=null)}}return Af=e,null}function US(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(_t()){case Pt:return 2;case V:return 8;case mt:case pt:return 32;case It:return 268435456;default:return 32}default:return 32}}var sm=!1,qr=null,Wr=null,Yr=null,Mu=new Map,Eu=new Map,jr=[],Hb="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function LS(e,i){switch(e){case"focusin":case"focusout":qr=null;break;case"dragenter":case"dragleave":Wr=null;break;case"mouseover":case"mouseout":Yr=null;break;case"pointerover":case"pointerout":Mu.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":Eu.delete(i.pointerId)}}function Tu(e,i,r,l,f,h){return e===null||e.nativeEvent!==h?(e={blockedOn:i,domEventName:r,eventSystemFlags:l,nativeEvent:h,targetContainers:[f]},i!==null&&(i=Zt(i),i!==null&&NS(i)),e):(e.eventSystemFlags|=l,i=e.targetContainers,f!==null&&i.indexOf(f)===-1&&i.push(f),e)}function Gb(e,i,r,l,f){switch(i){case"focusin":return qr=Tu(qr,e,i,r,l,f),!0;case"dragenter":return Wr=Tu(Wr,e,i,r,l,f),!0;case"mouseover":return Yr=Tu(Yr,e,i,r,l,f),!0;case"pointerover":var h=f.pointerId;return Mu.set(h,Tu(Mu.get(h)||null,e,i,r,l,f)),!0;case"gotpointercapture":return h=f.pointerId,Eu.set(h,Tu(Eu.get(h)||null,e,i,r,l,f)),!0}return!1}function OS(e){var i=Gt(e.target);if(i!==null){var r=u(i);if(r!==null){if(i=r.tag,i===13){if(i=c(r),i!==null){e.blockedOn=i,fc(e.priority,function(){DS(r)});return}}else if(i===31){if(i=d(r),i!==null){e.blockedOn=i,fc(e.priority,function(){DS(r)});return}}else if(i===3&&r.stateNode.current.memoizedState.isDehydrated){e.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Rf(e){if(e.blockedOn!==null)return!1;for(var i=e.targetContainers;0<i.length;){var r=am(e.nativeEvent);if(r===null){r=e.nativeEvent;var l=new r.constructor(r.type,r);Vd=l,r.target.dispatchEvent(l),Vd=null}else return i=Zt(r),i!==null&&NS(i),e.blockedOn=r,!1;i.shift()}return!0}function PS(e,i,r){Rf(e)&&r.delete(i)}function Vb(){sm=!1,qr!==null&&Rf(qr)&&(qr=null),Wr!==null&&Rf(Wr)&&(Wr=null),Yr!==null&&Rf(Yr)&&(Yr=null),Mu.forEach(PS),Eu.forEach(PS)}function Cf(e,i){e.blockedOn===i&&(e.blockedOn=null,sm||(sm=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,Vb)))}var wf=null;function IS(e){wf!==e&&(wf=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){wf===e&&(wf=null);for(var i=0;i<e.length;i+=3){var r=e[i],l=e[i+1],f=e[i+2];if(typeof l!="function"){if(rm(l||r)===null)continue;break}var h=Zt(r);h!==null&&(e.splice(i,3),i-=3,Gh(h,{pending:!0,data:f,method:r.method,action:l},l,f))}}))}function Qo(e){function i(B){return Cf(B,e)}qr!==null&&Cf(qr,e),Wr!==null&&Cf(Wr,e),Yr!==null&&Cf(Yr,e),Mu.forEach(i),Eu.forEach(i);for(var r=0;r<jr.length;r++){var l=jr[r];l.blockedOn===e&&(l.blockedOn=null)}for(;0<jr.length&&(r=jr[0],r.blockedOn===null);)OS(r),r.blockedOn===null&&jr.shift();if(r=(e.ownerDocument||e).$$reactFormReplay,r!=null)for(l=0;l<r.length;l+=3){var f=r[l],h=r[l+1],M=f[Xn]||null;if(typeof h=="function")M||IS(r);else if(M){var w=null;if(h&&h.hasAttribute("formAction")){if(f=h,M=h[Xn]||null)w=M.formAction;else if(rm(f)!==null)continue}else w=M.action;typeof w=="function"?r[l+1]=w:(r.splice(l,3),l-=3),IS(r)}}}function FS(){function e(h){h.canIntercept&&h.info==="react-transition"&&h.intercept({handler:function(){return new Promise(function(M){return f=M})},focusReset:"manual",scroll:"manual"})}function i(){f!==null&&(f(),f=null),l||setTimeout(r,20)}function r(){if(!l&&!navigation.transition){var h=navigation.currentEntry;h&&h.url!=null&&navigation.navigate(h.url,{state:h.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,f=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",i),navigation.addEventListener("navigateerror",i),setTimeout(r,100),function(){l=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",i),navigation.removeEventListener("navigateerror",i),f!==null&&(f(),f=null)}}}function om(e){this._internalRoot=e}Nf.prototype.render=om.prototype.render=function(e){var i=this._internalRoot;if(i===null)throw Error(a(409));var r=i.current,l=Di();CS(r,l,e,i,null,null)},Nf.prototype.unmount=om.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var i=e.containerInfo;CS(e.current,2,null,e,null,null),pf(),i[N]=null}};function Nf(e){this._internalRoot=e}Nf.prototype.unstable_scheduleHydration=function(e){if(e){var i=Il();e={blockedOn:null,target:e,priority:i};for(var r=0;r<jr.length&&i!==0&&i<jr[r].priority;r++);jr.splice(r,0,e),r===0&&OS(e)}};var zS=t.version;if(zS!=="19.3.1")throw Error(a(527,zS,"19.3.1"));kt.findDOMNode=function(e){var i=e._reactInternals;if(i===void 0)throw typeof e.render=="function"?Error(a(188)):(e=Object.keys(e).join(","),Error(a(268,e)));return e=m(i),e=e!==null?_(e):null,e=e===null?null:e.stateNode,e};var kb={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Tt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Df=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Df.isDisabled&&Df.supportsFiber)try{te=Df.inject(kb),ae=Df}catch{}}return Au.createRoot=function(e,i){if(!s(e))throw Error(a(299));var r=!1,l="",f=Rv,h=Cv,M=wv;return i!=null&&(i.unstable_strictMode===!0&&(r=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(f=i.onUncaughtError),i.onCaughtError!==void 0&&(h=i.onCaughtError),i.onRecoverableError!==void 0&&(M=i.onRecoverableError)),i=AS(e,1,!1,null,null,r,l,null,f,h,M,FS),e[N]=i.current,Fp(e),new om(i)},Au.hydrateRoot=function(e,i,r){if(!s(e))throw Error(a(299));var l=!1,f="",h=Rv,M=Cv,w=wv,B=null;return r!=null&&(r.unstable_strictMode===!0&&(l=!0),r.identifierPrefix!==void 0&&(f=r.identifierPrefix),r.onUncaughtError!==void 0&&(h=r.onUncaughtError),r.onCaughtError!==void 0&&(M=r.onCaughtError),r.onRecoverableError!==void 0&&(w=r.onRecoverableError),r.formState!==void 0&&(B=r.formState)),i=AS(e,1,!0,i,r??null,l,f,B,h,M,w,FS),i.context=RS(null),r=i.current,l=Di(),l=Pl(l),f=Ur(l),f.callback=null,Lr(r,f,l),r=l,i.current.lanes=r,Mr(i,r),Da(i),e[N]=i.current,Fp(e),new Nf(i)},Au.version="19.3.1",Au}var ZS;function eA(){if(ZS)return cm.exports;ZS=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),cm.exports=tA(),cm.exports}var nA=eA();const mM=bt.createContext({path:"/",navigate:()=>{}});function Dd(){return bt.useContext(mM)}const dl="/app";function Uf(o){const t=o.split("?")[0]?.split("#")[0]??"/",n=t===dl||t===`${dl}/`?"/":t.startsWith(`${dl}/`)?t.slice(dl.length):t;return n==="/"||n===""?"/":n.endsWith("/")?n:`${n}/`}function iA({children:o}){const[t,n]=bt.useState(()=>Uf(window.location.pathname));bt.useEffect(()=>{const s=()=>n(Uf(window.location.pathname));window.addEventListener("popstate",s);const u=c=>{if(c.defaultPrevented||c.metaKey||c.ctrlKey||c.shiftKey||c.button!==0)return;const d=c.target;if(!(d instanceof Element))return;const p=d.closest("a[href]");if(p===null)return;const m=p.getAttribute("href");m===null||!m.startsWith("/")||m.startsWith("//")||m.endsWith(".html")||m.endsWith(".xml")||m.endsWith(".txt")||m.startsWith("/data/")||(c.preventDefault(),window.history.pushState({},"",`${dl}${m}`),n(Uf(m)),window.scrollTo({top:0}))};return document.addEventListener("click",u),()=>{window.removeEventListener("popstate",s),document.removeEventListener("click",u)}},[]);const a=s=>{window.history.pushState({},"",`${dl}${s}`),n(Uf(s)),window.scrollTo({top:0})};return I.jsx(mM.Provider,{value:{path:t,navigate:a},children:o})}function i_(o){return{ok:!0,value:o}}function Fa(o){return{ok:!1,error:o}}function Ys(o,t,n=0,a){return a===void 0?{kind:o,status:n,message:t}:{kind:o,status:n,message:t,details:a}}function aA(o){return typeof o=="object"&&o!==null&&"error"in o}function rA(o,t){return aA(o)&&typeof o.error=="string"&&o.error.length>0?o.error:`HTTP ${t}`}async function an(o,t={}){const n=t.method??"GET",a={Accept:"application/json"};let s;t.body!==void 0&&(a["Content-Type"]="application/json",s=JSON.stringify(t.body));const u={method:n,headers:a,credentials:"same-origin"};s!==void 0&&(u.body=s),t.signal!==void 0&&(u.signal=t.signal);let c;try{c=await fetch(o,u)}catch(m){return m instanceof DOMException&&m.name==="AbortError"?Fa(Ys("aborted","requisicao cancelada")):Fa(Ys("network","sem conexao com a API"))}const d=await c.text().catch(()=>"");let p=null;if(d.length>0)try{p=JSON.parse(d)}catch{return c.ok?Fa(Ys("parse","resposta invalida da API",c.status)):Fa(Ys("http",`HTTP ${c.status}`,c.status))}return c.ok?i_(p):Fa(Ys("http",rA(p,c.status),c.status,p))}const va={login(o){return an("/api/auth/login",{method:"POST",body:o})},authMe(o){return an("/api/auth/me",Pn(o))},logout(){return an("/api/auth/logout",{method:"POST",body:{}})},profile(o){return an("/api/profile",Pn(o))},publicProfile(o,t){return an(`/api/profiles/${encodeURIComponent(o)}`,Pn(t))},countries(o){return an("/api/countries",Pn(o))},checkAlias(o,t){return an(`/api/alias/check?alias=${encodeURIComponent(o)}`,Pn(t))},community(o,t,n,a){const s=new URLSearchParams({scope:o,target:t,visitorId:n});return an(`/api/community?${s.toString()}`,Pn(a))},setHeart(o){return an("/api/hearts",{method:"POST",body:o})},setRating(o){return an("/api/ratings",{method:"POST",body:o})},favorite(o,t){const n=new URLSearchParams({visitorId:o});return an(`/api/favorites?${n.toString()}`,Pn(t))},setFavorite(o){const t={coverId:o.coverId,visitorId:o.visitorId};return o.on!==void 0&&(t.on=o.on),an("/api/favorites",{method:"POST",body:t})},comment(o){return an("/api/comments",{method:"POST",body:o})},gallery(o,t,n){const a=new URLSearchParams({targets:o.join(","),visitorId:t});return an(`/api/gallery?${a.toString()}`,Pn(n))},reactionViews(o,t){const n=new URLSearchParams({ids:o.join(",")});return an(`/api/reaction-views?${n.toString()}`,Pn(t))},timeline(o){return an("/api/timeline",Pn(o))},timelineFeed(o){return an("/api/timeline/feed",Pn(o))},postTimeline(o){return an("/api/timeline",{method:"POST",body:o})},searchPosts(o,t){return an(`/api/search/posts?q=${encodeURIComponent(o)}`,Pn(t))},forumCategories(o){return an("/api/forum/categories",Pn(o))},forumTopics(o,t){const n=new URLSearchParams;o.category!==void 0&&n.set("category",o.category),o.page!==void 0&&n.set("page",String(o.page));const a=n.size>0?`?${n.toString()}`:"";return an(`/api/forum/topics${a}`,Pn(t))},forumTopic(o,t){return an(`/api/forum/topics/${encodeURIComponent(o)}`,Pn(t))},forumReplies(o,t){return an(`/api/forum/topics/${encodeURIComponent(o)}/replies`,Pn(t))},officialUpdates(o=60,t){return an(`/api/official-updates?limit=${o}`,Pn(t))},profileTimeline(o,t){return an(`/api/profiles/${encodeURIComponent(o)}/timeline`,Pn(t))},shareTimeline(o,t){return an(`/api/timeline/${encodeURIComponent(o)}/share`,Pn(t))},blogShare(o){return an("/api/blog/share",{method:"POST",body:o})}};function Pn(o){return o===void 0?{}:{signal:o}}async function sA(o,t){const n={headers:{Accept:"application/json","Cache-Control":"no-cache"}};try{const a=await fetch(o,n);if(!a.ok)return Fa(Ys("http",`HTTP ${a.status} em ${o}`,a.status));const s=await a.json();return i_(s)}catch{return Fa(Ys("network",`nao foi possivel carregar ${o}`))}}async function zu(o,t,n){const a=await sA(o);return a.ok?a.value:t}const oA={generatedAt:"",songs:[],byKey:new Map,analysis:[],suggestions:[]},pm={site:"/data/site.json",analysis:"/data/analysis.json",suggestions:"/data/suggestions.json"};async function lA(o){const[t,n,a]=await Promise.all([zu(pm.site,{generatedAt:"",channel:{name:"MAPHRA",channelId:"",avatar:null},totals:{songs:0,reactions:0,views:0},songs:[]}),zu(pm.analysis,[]),zu(pm.suggestions,[])]),s=new Map;for(const u of t.songs)s.set(u.key,u);return{generatedAt:t.generatedAt,songs:t.songs,byKey:s,analysis:n,suggestions:a}}const $m={generatedAt:"",source:"",biography:null,vision:null,gallery:null,i18n:null,analysis:[],suggestions:[]},uA="/data/content.json";async function cA(o){const t=await zu(uA,$m);return typeof t!="object"||t===null?$m:t}const Xu={visitor:"maphra-visitor",lang:"maphra-lang",favorites:"maphra-favorites"};function _M(){try{return window.localStorage}catch{return null}}function a_(o){const t=_M();if(t===null)return null;try{return t.getItem(o)}catch{return null}}function gM(o,t){const n=_M();if(n===null)return!1;try{return n.setItem(o,t),!0}catch{return!1}}function fA(o,t){const n=a_(o);if(n===null)return Fa({kind:"missing"});let a;try{a=JSON.parse(n)}catch{return Fa({kind:"parse"})}return t(a)?i_(a):Fa({kind:"shape"})}function dA(o,t,n){const a=fA(o,t);return a.ok?a.value:n}function hA(o,t){try{return gM(o,JSON.stringify(t))}catch{return!1}}function KS(o){return typeof o=="object"&&o!==null&&!Array.isArray(o)}function pA(){try{if(typeof window.crypto.randomUUID=="function")return window.crypto.randomUUID()}catch{}return`v-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`}function Zs(){const o=a_(Xu.visitor);if(o!==null&&o.length>0)return o;const t=pA();return gM(Xu.visitor,t),t}mA();function mA(){const o=a_(Xu.lang);return o==="pt"||o==="en"?o:document.documentElement.lang.startsWith("en")?"en":"pt"}const _A=["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];function mm(o){return o<10?`0${o}`:String(o)}function Ud(o){const t=Number.isFinite(o)?o:0,n=a=>a.toFixed(1).replace(".0","").replace(".",",");return t>=1e9?`${n(t/1e9)} bi`:t>=1e6?`${n(t/1e6)} mi`:t>=1e3?`${n(t/1e3)} mil`:String(t)}function r_(o){const t=Math.max(0,Math.floor(o));if(t===0)return"";const n=Math.floor(t/3600),a=Math.floor(t%3600/60),s=t%60;return n>0?`${n}:${mm(a)}:${mm(s)}`:`${a}:${mm(s)}`}function vM(o){if(o==null||o.length===0)return"—";const t=new Date(o);if(Number.isNaN(t.getTime()))return"—";const n=_A[t.getMonth()]??"";return`${t.getDate()} de ${n} de ${t.getFullYear()}`}const gA={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function vA(o){return o==null?"":String(o).replace(/[&<>"']/g,t=>gA[t]??t)}function t0(o){return o.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}const s_="187",xA=0,QS=1,SA=2,ad=1,yA=2,Lu=3,eo=0,vi=1,pr=2,ml=0,Bu=1,JS=2,$S=3,ty=4,MA=5,fl=100,EA=101,TA=102,bA=103,AA=104,RA=200,CA=201,wA=202,NA=203,xM=204,SM=205,DA=206,UA=207,LA=208,OA=209,PA=210,IA=211,FA=212,zA=213,BA=214,e0=0,n0=1,i0=2,qu=3,a0=4,r0=5,s0=6,o0=7,yM=0,HA=1,GA=2,_r=0,MM=1,EM=2,TM=3,bM=4,AM=5,RM=6,CM=7,wM=300,Sl=301,Wu=302,_m=303,gm=304,l0=1e3,mr=1001,u0=1002,Qn=1003,VA=1004,Lf=1005,gi=1006,vm=1007,is=1008,aa=1009,NM=1010,DM=1011,Yu=1012,o_=1013,ka=1014,Ba=1015,Xa=1016,l_=1017,u_=1018,yl=1020,UM=35902,LM=35899,OM=1021,PM=1022,Ha=1023,fs=1026,as=1027,IM=1028,c_=1029,no=1030,f_=1031,d_=1033,rd=33776,sd=33777,od=33778,ld=33779,c0=35840,f0=35841,d0=35842,h0=35843,p0=36196,m0=37492,_0=37496,g0=37488,v0=37489,pd=37490,x0=37491,S0=37808,y0=37809,M0=37810,E0=37811,T0=37812,b0=37813,A0=37814,R0=37815,C0=37816,w0=37817,N0=37818,D0=37819,U0=37820,L0=37821,O0=36492,P0=36494,I0=36495,F0=36283,z0=36284,md=36285,B0=36286,kA=3200,ey=0,XA=1,ns="",ia="srgb",_d="srgb-linear",gd="linear",Je="srgb",xm=7680,qA=519,WA=512,YA=513,jA=514,FM=515,ZA=516,KA=517,zM=518,BM=519,QA=35044,ny="300 es",Sa=2e3,vd=2001;function JA(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function xd(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function $A(){const o=xd("canvas");return o.style.display="block",o}const iy={};function ay(...o){const t="THREE."+o.shift();console.log(t,...o)}function HM(o){const t=o[0];if(typeof t=="string"&&t.startsWith("TSL:")){const n=o[1];n&&n.isStackTrace?o[0]+=" "+n.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function pe(...o){o=HM(o);const t="THREE."+o.shift();{const n=o[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...o)}}function qe(...o){o=HM(o);const t="THREE."+o.shift();{const n=o[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...o)}}function ud(...o){const t=o.join(" ");t in iy||(iy[t]=!0,pe(...o))}function tR(o,t,n){return new Promise(function(a,s){function u(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:s();break;case o.TIMEOUT_EXPIRED:setTimeout(u,n);break;default:a()}}setTimeout(u,n)})}const eR={[e0]:e0,[i0]:s0,[a0]:a0,[qu]:r0,[n0]:n0,[s0]:i0,[o0]:o0,[r0]:qu};class ao{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});const a=this._listeners;a[t]===void 0&&(a[t]=[]),a[t].indexOf(n)===-1&&a[t].push(n)}hasEventListener(t,n){const a=this._listeners;return a===void 0?!1:a[t]!==void 0&&a[t].indexOf(n)!==-1}removeEventListener(t,n){const a=this._listeners;if(a===void 0)return;const s=a[t];if(s!==void 0){const u=s.indexOf(n);u!==-1&&s.splice(u,1)}}dispatchEvent(t){const n=this._listeners;if(n===void 0)return;const a=n[t.type];if(a!==void 0){t.target=this;const s=a.slice(0);for(let u=0,c=s.length;u<c;u++)s[u].call(this,t);t.target=null}}}const ti=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sm=Math.PI/180,H0=180/Math.PI;function ac(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(ti[o&255]+ti[o>>8&255]+ti[o>>16&255]+ti[o>>24&255]+"-"+ti[t&255]+ti[t>>8&255]+"-"+ti[t>>16&15|64]+ti[t>>24&255]+"-"+ti[n&63|128]+ti[n>>8&255]+"-"+ti[n>>16&255]+ti[n>>24&255]+ti[a&255]+ti[a>>8&255]+ti[a>>16&255]+ti[a>>24&255]).toLowerCase()}function Pe(o,t,n){return Math.max(t,Math.min(n,o))}function nR(o,t){return(o%t+t)%t}function ym(o,t,n){return(1-n)*o+n*t}function iR(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function h_(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function aR(o,t){if(t.constructor===Float32Array)return o;const n=h_(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/n,-1)}function rR(o,t){if(t.constructor===Float32Array)return o;const n=h_(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*n)}class $e{static{this.prototype.isVector2=!0}constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const n=this.x,a=this.y,s=t.elements;return this.x=s[0]*n+s[3]*a+s[6],this.y=s[1]*n+s[4]*a+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Pe(this.x,t.x,n.x),this.y=Pe(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=Pe(this.x,t,n),this.y=Pe(this.y,t,n),this}clampLength(t,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Pe(a,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const a=this.dot(t)/n;return Math.acos(Pe(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,a=this.y-t.y;return n*n+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,a){return this.x=t.x+(n.x-t.x)*a,this.y=t.y+(n.y-t.y)*a,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){const a=Math.cos(n),s=Math.sin(n),u=this.x-t.x,c=this.y-t.y;return this.x=u*a-c*s+t.x,this.y=u*s+c*a+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Nl{constructor(t=0,n=0,a=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=a,this._w=s}static slerpFlat(t,n,a,s,u,c,d){let p=a[s+0],m=a[s+1],_=a[s+2],g=a[s+3],v=u[c+0],x=u[c+1],T=u[c+2],y=u[c+3];if(g!==y||p!==v||m!==x||_!==T){let S=p*v+m*x+_*T+g*y;S<0&&(v=-v,x=-x,T=-T,y=-y,S=-S);let E=1-d;if(S<.9995){const A=Math.acos(S),O=Math.sin(A);E=Math.sin(E*A)/O,d=Math.sin(d*A)/O,p=p*E+v*d,m=m*E+x*d,_=_*E+T*d,g=g*E+y*d}else{p=p*E+v*d,m=m*E+x*d,_=_*E+T*d,g=g*E+y*d;const A=1/Math.sqrt(p*p+m*m+_*_+g*g);p*=A,m*=A,_*=A,g*=A}}t[n]=p,t[n+1]=m,t[n+2]=_,t[n+3]=g}static multiplyQuaternionsFlat(t,n,a,s,u,c){const d=a[s],p=a[s+1],m=a[s+2],_=a[s+3],g=u[c],v=u[c+1],x=u[c+2],T=u[c+3];return t[n]=d*T+_*g+p*x-m*v,t[n+1]=p*T+_*v+m*g-d*x,t[n+2]=m*T+_*x+d*v-p*g,t[n+3]=_*T-d*g-p*v-m*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,a,s){return this._x=t,this._y=n,this._z=a,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){const a=t._x,s=t._y,u=t._z,c=t._order,d=Math.cos,p=Math.sin,m=d(a/2),_=d(s/2),g=d(u/2),v=p(a/2),x=p(s/2),T=p(u/2);switch(c){case"XYZ":this._x=v*_*g+m*x*T,this._y=m*x*g-v*_*T,this._z=m*_*T+v*x*g,this._w=m*_*g-v*x*T;break;case"YXZ":this._x=v*_*g+m*x*T,this._y=m*x*g-v*_*T,this._z=m*_*T-v*x*g,this._w=m*_*g+v*x*T;break;case"ZXY":this._x=v*_*g-m*x*T,this._y=m*x*g+v*_*T,this._z=m*_*T+v*x*g,this._w=m*_*g-v*x*T;break;case"ZYX":this._x=v*_*g-m*x*T,this._y=m*x*g+v*_*T,this._z=m*_*T-v*x*g,this._w=m*_*g+v*x*T;break;case"YZX":this._x=v*_*g+m*x*T,this._y=m*x*g+v*_*T,this._z=m*_*T-v*x*g,this._w=m*_*g-v*x*T;break;case"XZY":this._x=v*_*g-m*x*T,this._y=m*x*g-v*_*T,this._z=m*_*T+v*x*g,this._w=m*_*g+v*x*T;break;default:pe("Quaternion: .setFromEuler() encountered an unknown order: "+c)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){const a=n/2,s=Math.sin(a);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(a),this._onChangeCallback(),this}setFromRotationMatrix(t){const n=t.elements,a=n[0],s=n[4],u=n[8],c=n[1],d=n[5],p=n[9],m=n[2],_=n[6],g=n[10],v=a+d+g;if(v>0){const x=.5/Math.sqrt(v+1);this._w=.25/x,this._x=(_-p)*x,this._y=(u-m)*x,this._z=(c-s)*x}else if(a>d&&a>g){const x=2*Math.sqrt(1+a-d-g);this._w=(_-p)/x,this._x=.25*x,this._y=(s+c)/x,this._z=(u+m)/x}else if(d>g){const x=2*Math.sqrt(1+d-a-g);this._w=(u-m)/x,this._x=(s+c)/x,this._y=.25*x,this._z=(p+_)/x}else{const x=2*Math.sqrt(1+g-a-d);this._w=(c-s)/x,this._x=(u+m)/x,this._y=(p+_)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let a=t.dot(n)+1;return a<1e-8?(a=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=a):(this._x=0,this._y=-t.z,this._z=t.y,this._w=a)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=a),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Pe(this.dot(t),-1,1)))}rotateTowards(t,n){const a=this.angleTo(t);if(a===0)return this;const s=Math.min(1,n/a);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){const a=t._x,s=t._y,u=t._z,c=t._w,d=n._x,p=n._y,m=n._z,_=n._w;return this._x=a*_+c*d+s*m-u*p,this._y=s*_+c*p+u*d-a*m,this._z=u*_+c*m+a*p-s*d,this._w=c*_-a*d-s*p-u*m,this._onChangeCallback(),this}slerp(t,n){let a=t._x,s=t._y,u=t._z,c=t._w,d=this.dot(t);d<0&&(a=-a,s=-s,u=-u,c=-c,d=-d);let p=1-n;if(d<.9995){const m=Math.acos(d),_=Math.sin(m);p=Math.sin(p*m)/_,n=Math.sin(n*m)/_,this._x=this._x*p+a*n,this._y=this._y*p+s*n,this._z=this._z*p+u*n,this._w=this._w*p+c*n,this._onChangeCallback()}else this._x=this._x*p+a*n,this._y=this._y*p+s*n,this._z=this._z*p+u*n,this._w=this._w*p+c*n,this.normalize();return this}slerpQuaternions(t,n,a){return this.copy(t).slerp(n,a)}random(){const t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),a=Math.random(),s=Math.sqrt(1-a),u=Math.sqrt(a);return this.set(s*Math.sin(t),s*Math.cos(t),u*Math.sin(n),u*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ht{static{this.prototype.isVector3=!0}constructor(t=0,n=0,a=0){this.x=t,this.y=n,this.z=a}set(t,n,a){return a===void 0&&(a=this.z),this.x=t,this.y=n,this.z=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(ry.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(ry.setFromAxisAngle(t,n))}applyMatrix3(t){const n=this.x,a=this.y,s=this.z,u=t.elements;return this.x=u[0]*n+u[3]*a+u[6]*s,this.y=u[1]*n+u[4]*a+u[7]*s,this.z=u[2]*n+u[5]*a+u[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const n=this.x,a=this.y,s=this.z,u=t.elements,c=1/(u[3]*n+u[7]*a+u[11]*s+u[15]);return this.x=(u[0]*n+u[4]*a+u[8]*s+u[12])*c,this.y=(u[1]*n+u[5]*a+u[9]*s+u[13])*c,this.z=(u[2]*n+u[6]*a+u[10]*s+u[14])*c,this}applyQuaternion(t){const n=this.x,a=this.y,s=this.z,u=t.x,c=t.y,d=t.z,p=t.w,m=2*(c*s-d*a),_=2*(d*n-u*s),g=2*(u*a-c*n);return this.x=n+p*m+c*g-d*_,this.y=a+p*_+d*m-u*g,this.z=s+p*g+u*_-c*m,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const n=this.x,a=this.y,s=this.z,u=t.elements;return this.x=u[0]*n+u[4]*a+u[8]*s,this.y=u[1]*n+u[5]*a+u[9]*s,this.z=u[2]*n+u[6]*a+u[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Pe(this.x,t.x,n.x),this.y=Pe(this.y,t.y,n.y),this.z=Pe(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=Pe(this.x,t,n),this.y=Pe(this.y,t,n),this.z=Pe(this.z,t,n),this}clampLength(t,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Pe(a,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,a){return this.x=t.x+(n.x-t.x)*a,this.y=t.y+(n.y-t.y)*a,this.z=t.z+(n.z-t.z)*a,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){const a=t.x,s=t.y,u=t.z,c=n.x,d=n.y,p=n.z;return this.x=s*p-u*d,this.y=u*c-a*p,this.z=a*d-s*c,this}projectOnVector(t){const n=t.lengthSq();if(n===0)return this.set(0,0,0);const a=t.dot(this)/n;return this.copy(t).multiplyScalar(a)}projectOnPlane(t){return Mm.copy(this).projectOnVector(t),this.sub(Mm)}reflect(t){return this.sub(Mm.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const a=this.dot(t)/n;return Math.acos(Pe(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,a=this.y-t.y,s=this.z-t.z;return n*n+a*a+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,a){const s=Math.sin(n)*t;return this.x=s*Math.sin(a),this.y=Math.cos(n)*t,this.z=s*Math.cos(a),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,a){return this.x=t*Math.sin(n),this.y=a,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){const n=this.setFromMatrixColumn(t,0).length(),a=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=a,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,n=Math.random()*2-1,a=Math.sqrt(1-n*n);return this.x=a*Math.cos(t),this.y=n,this.z=a*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Mm=new ht,ry=new Nl;class ve{static{this.prototype.isMatrix3=!0}constructor(t,n,a,s,u,c,d,p,m){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,a,s,u,c,d,p,m)}set(t,n,a,s,u,c,d,p,m){const _=this.elements;return _[0]=t,_[1]=s,_[2]=d,_[3]=n,_[4]=u,_[5]=p,_[6]=a,_[7]=c,_[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const n=this.elements,a=t.elements;return n[0]=a[0],n[1]=a[1],n[2]=a[2],n[3]=a[3],n[4]=a[4],n[5]=a[5],n[6]=a[6],n[7]=a[7],n[8]=a[8],this}extractBasis(t,n,a){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const a=t.elements,s=n.elements,u=this.elements,c=a[0],d=a[3],p=a[6],m=a[1],_=a[4],g=a[7],v=a[2],x=a[5],T=a[8],y=s[0],S=s[3],E=s[6],A=s[1],O=s[4],D=s[7],L=s[2],P=s[5],b=s[8];return u[0]=c*y+d*A+p*L,u[3]=c*S+d*O+p*P,u[6]=c*E+d*D+p*b,u[1]=m*y+_*A+g*L,u[4]=m*S+_*O+g*P,u[7]=m*E+_*D+g*b,u[2]=v*y+x*A+T*L,u[5]=v*S+x*O+T*P,u[8]=v*E+x*D+T*b,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){const t=this.elements,n=t[0],a=t[1],s=t[2],u=t[3],c=t[4],d=t[5],p=t[6],m=t[7],_=t[8];return n*c*_-n*d*m-a*u*_+a*d*p+s*u*m-s*c*p}invert(){const t=this.elements,n=t[0],a=t[1],s=t[2],u=t[3],c=t[4],d=t[5],p=t[6],m=t[7],_=t[8],g=_*c-d*m,v=d*p-_*u,x=m*u-c*p,T=n*g+a*v+s*x;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/T;return t[0]=g*y,t[1]=(s*m-_*a)*y,t[2]=(d*a-s*c)*y,t[3]=v*y,t[4]=(_*n-s*p)*y,t[5]=(s*u-d*n)*y,t[6]=x*y,t[7]=(a*p-m*n)*y,t[8]=(c*n-a*u)*y,this}transpose(){let t;const n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,a,s,u,c,d){const p=Math.cos(u),m=Math.sin(u);return this.set(a*p,a*m,-a*(p*c+m*d)+c+t,-s*m,s*p,-s*(-m*c+p*d)+d+n,0,0,1),this}scale(t,n){return ud("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Em.makeScale(t,n)),this}rotate(t){return ud("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Em.makeRotation(-t)),this}translate(t,n){return ud("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Em.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){const n=Math.cos(t),a=Math.sin(t);return this.set(n,-a,0,a,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){const n=this.elements,a=t.elements;for(let s=0;s<9;s++)if(n[s]!==a[s])return!1;return!0}fromArray(t,n=0){for(let a=0;a<9;a++)this.elements[a]=t[a+n];return this}toArray(t=[],n=0){const a=this.elements;return t[n]=a[0],t[n+1]=a[1],t[n+2]=a[2],t[n+3]=a[3],t[n+4]=a[4],t[n+5]=a[5],t[n+6]=a[6],t[n+7]=a[7],t[n+8]=a[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Em=new ve,sy=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oy=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sR(){const o={enabled:!0,workingColorSpace:_d,spaces:{},convert:function(s,u,c){return this.enabled===!1||u===c||!u||!c||(this.spaces[u].transfer===Je&&(s.r=gr(s.r),s.g=gr(s.g),s.b=gr(s.b)),this.spaces[u].primaries!==this.spaces[c].primaries&&(s.applyMatrix3(this.spaces[u].toXYZ),s.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===Je&&(s.r=_l(s.r),s.g=_l(s.g),s.b=_l(s.b))),s},workingToColorSpace:function(s,u){return this.convert(s,this.workingColorSpace,u)},colorSpaceToWorking:function(s,u){return this.convert(s,u,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ns?gd:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,u=this.workingColorSpace){return s.fromArray(this.spaces[u].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,u,c){return s.copy(this.spaces[c].fromXYZ).multiply(this.spaces[u].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],a=[.3127,.329];return o.define({[_d]:{primaries:t,whitePoint:a,transfer:gd,toXYZ:sy,fromXYZ:oy,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ia},outputColorSpaceConfig:{drawingBufferColorSpace:ia}},[ia]:{primaries:t,whitePoint:a,transfer:Je,toXYZ:sy,fromXYZ:oy,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ia}}}),o}const Oe=sR();function gr(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function _l(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Jo;class oR{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let a;if(t instanceof HTMLCanvasElement)a=t;else{Jo===void 0&&(Jo=xd("canvas")),Jo.width=t.width,Jo.height=t.height;const s=Jo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),a=Jo}return a.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const n=xd("canvas");n.width=t.width,n.height=t.height;const a=n.getContext("2d");a.drawImage(t,0,0,t.width,t.height);const s=a.getImageData(0,0,t.width,t.height),u=s.data;for(let c=0;c<u.length;c++)u[c]=gr(u[c]/255)*255;return a.putImageData(s,0,0),n}else if(t.data){const n=t.data.slice(0);for(let a=0;a<n.length;a++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[a]=Math.floor(gr(n[a]/255)*255):n[a]=gr(n[a]);return{data:n,width:t.width,height:t.height}}else return pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let lR=0;class p_{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lR++}),this.uuid=ac(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width||0,n.height||0,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const a={uuid:this.uuid,url:""},s=this.data;if(s!==null){let u;if(Array.isArray(s)){u=[];for(let c=0,d=s.length;c<d;c++)s[c].isDataTexture?u.push(Tm(s[c].image)):u.push(Tm(s[c]))}else u=Tm(s);a.url=u}return n||(t.images[this.uuid]=a),a}}function Tm(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?oR.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(pe("Texture: Unable to serialize Texture."),{})}let uR=0;const bm=new ht;class ui extends ao{constructor(t=ui.DEFAULT_IMAGE,n=ui.DEFAULT_MAPPING,a=mr,s=mr,u=gi,c=is,d=Ha,p=aa,m=ui.DEFAULT_ANISOTROPY,_=ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uR++}),this.uuid=ac(),this.name="",this.source=new p_(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=a,this.wrapT=s,this.magFilter=u,this.minFilter=c,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=p,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bm).x}get height(){return this.source.getSize(bm).y}get depth(){return this.source.getSize(bm).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const n in t){const a=t[n];if(a===void 0){pe(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){pe(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&a&&s.isVector2&&a.isVector2||s&&a&&s.isVector3&&a.isVector3||s&&a&&s.isMatrix3&&a.isMatrix3?s.copy(a):this[n]=a}}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const a={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),n||(t.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wM)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case l0:t.x=t.x-Math.floor(t.x);break;case mr:t.x=t.x<0?0:1;break;case u0:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case l0:t.y=t.y-Math.floor(t.y);break;case mr:t.y=t.y<0?0:1;break;case u0:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ui.DEFAULT_IMAGE=null;ui.DEFAULT_MAPPING=wM;ui.DEFAULT_ANISOTROPY=1;class Un{static{this.prototype.isVector4=!0}constructor(t=0,n=0,a=0,s=1){this.x=t,this.y=n,this.z=a,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,a,s){return this.x=t,this.y=n,this.z=a,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const n=this.x,a=this.y,s=this.z,u=this.w,c=t.elements;return this.x=c[0]*n+c[4]*a+c[8]*s+c[12]*u,this.y=c[1]*n+c[5]*a+c[9]*s+c[13]*u,this.z=c[2]*n+c[6]*a+c[10]*s+c[14]*u,this.w=c[3]*n+c[7]*a+c[11]*s+c[15]*u,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,a,s,u;const p=t.elements,m=p[0],_=p[4],g=p[8],v=p[1],x=p[5],T=p[9],y=p[2],S=p[6],E=p[10];if(Math.abs(_-v)<.01&&Math.abs(g-y)<.01&&Math.abs(T-S)<.01){if(Math.abs(_+v)<.1&&Math.abs(g+y)<.1&&Math.abs(T+S)<.1&&Math.abs(m+x+E-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const O=(m+1)/2,D=(x+1)/2,L=(E+1)/2,P=(_+v)/4,b=(g+y)/4,C=(T+S)/4;return O>D&&O>L?O<.01?(a=0,s=.707106781,u=.707106781):(a=Math.sqrt(O),s=P/a,u=b/a):D>L?D<.01?(a=.707106781,s=0,u=.707106781):(s=Math.sqrt(D),a=P/s,u=C/s):L<.01?(a=.707106781,s=.707106781,u=0):(u=Math.sqrt(L),a=b/u,s=C/u),this.set(a,s,u,n),this}let A=Math.sqrt((S-T)*(S-T)+(g-y)*(g-y)+(v-_)*(v-_));return Math.abs(A)<.001&&(A=1),this.x=(S-T)/A,this.y=(g-y)/A,this.z=(v-_)/A,this.w=Math.acos((m+x+E-1)/2),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Pe(this.x,t.x,n.x),this.y=Pe(this.y,t.y,n.y),this.z=Pe(this.z,t.z,n.z),this.w=Pe(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=Pe(this.x,t,n),this.y=Pe(this.y,t,n),this.z=Pe(this.z,t,n),this.w=Pe(this.w,t,n),this}clampLength(t,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Pe(a,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,a){return this.x=t.x+(n.x-t.x)*a,this.y=t.y+(n.y-t.y)*a,this.z=t.z+(n.z-t.z)*a,this.w=t.w+(n.w-t.w)*a,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class cR extends ao{constructor(t=1,n=1,a={}){super(),a=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},a),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=a.depth,this.scissor=new Un(0,0,t,n),this.scissorTest=!1,this.viewport=new Un(0,0,t,n),this.textures=[];const s=a.count;for(let u=0;u<s;u++)this.textures[u]=new ui({width:t,height:n,depth:a.depth}),this.textures[u].isRenderTargetTexture=!0,this.textures[u].renderTarget=this;this._setTextureOptions(a),this.depthBuffer=a.depthBuffer,this.stencilBuffer=a.stencilBuffer,this.resolveColorBuffer=a.resolveColorBuffer,this.resolveDepthBuffer=a.resolveDepthBuffer,this.resolveStencilBuffer=a.resolveStencilBuffer,this.storeMultisampledColorBuffer=a.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=a.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=a.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=a.depthTexture,this.samples=a.samples,this.multiview=a.multiview,this.useArrayDepthTexture=a.useArrayDepthTexture}_setTextureOptions(t={}){const n={minFilter:gi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let a=0;a<this.textures.length;a++)this.textures[a].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,a=1){if(this.width!==t||this.height!==n||this.depth!==a){this.width=t,this.height=n,this.depth=a;for(let s=0,u=this.textures.length;s<u;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=a,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,a=t.textures.length;n<a;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const s=Object.assign({},t.textures[n].image);this.textures[n].source=new p_(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const n=t.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Va extends cR{constructor(t=1,n=1,a={}){super(t,n,a),this.isWebGLRenderTarget=!0}}class GM extends ui{constructor(t=null,n=1,a=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:a,depth:s},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class fR extends ui{constructor(t=null,n=1,a=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:a,depth:s},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class bn{static{this.prototype.isMatrix4=!0}constructor(t,n,a,s,u,c,d,p,m,_,g,v,x,T,y,S){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,a,s,u,c,d,p,m,_,g,v,x,T,y,S)}set(t,n,a,s,u,c,d,p,m,_,g,v,x,T,y,S){const E=this.elements;return E[0]=t,E[4]=n,E[8]=a,E[12]=s,E[1]=u,E[5]=c,E[9]=d,E[13]=p,E[2]=m,E[6]=_,E[10]=g,E[14]=v,E[3]=x,E[7]=T,E[11]=y,E[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new bn().fromArray(this.elements)}copy(t){const n=this.elements,a=t.elements;return n[0]=a[0],n[1]=a[1],n[2]=a[2],n[3]=a[3],n[4]=a[4],n[5]=a[5],n[6]=a[6],n[7]=a[7],n[8]=a[8],n[9]=a[9],n[10]=a[10],n[11]=a[11],n[12]=a[12],n[13]=a[13],n[14]=a[14],n[15]=a[15],this}copyPosition(t){const n=this.elements,a=t.elements;return n[12]=a[12],n[13]=a[13],n[14]=a[14],this}setFromMatrix3(t){const n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,a){return this.determinantAffine()===0?(t.set(1,0,0),n.set(0,1,0),a.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this)}makeBasis(t,n,a){return this.set(t.x,n.x,a.x,0,t.y,n.y,a.y,0,t.z,n.z,a.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const n=this.elements,a=t.elements,s=1/$o.setFromMatrixColumn(t,0).length(),u=1/$o.setFromMatrixColumn(t,1).length(),c=1/$o.setFromMatrixColumn(t,2).length();return n[0]=a[0]*s,n[1]=a[1]*s,n[2]=a[2]*s,n[3]=0,n[4]=a[4]*u,n[5]=a[5]*u,n[6]=a[6]*u,n[7]=0,n[8]=a[8]*c,n[9]=a[9]*c,n[10]=a[10]*c,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){const n=this.elements,a=t.x,s=t.y,u=t.z,c=Math.cos(a),d=Math.sin(a),p=Math.cos(s),m=Math.sin(s),_=Math.cos(u),g=Math.sin(u);if(t.order==="XYZ"){const v=c*_,x=c*g,T=d*_,y=d*g;n[0]=p*_,n[4]=-p*g,n[8]=m,n[1]=x+T*m,n[5]=v-y*m,n[9]=-d*p,n[2]=y-v*m,n[6]=T+x*m,n[10]=c*p}else if(t.order==="YXZ"){const v=p*_,x=p*g,T=m*_,y=m*g;n[0]=v+y*d,n[4]=T*d-x,n[8]=c*m,n[1]=c*g,n[5]=c*_,n[9]=-d,n[2]=x*d-T,n[6]=y+v*d,n[10]=c*p}else if(t.order==="ZXY"){const v=p*_,x=p*g,T=m*_,y=m*g;n[0]=v-y*d,n[4]=-c*g,n[8]=T+x*d,n[1]=x+T*d,n[5]=c*_,n[9]=y-v*d,n[2]=-c*m,n[6]=d,n[10]=c*p}else if(t.order==="ZYX"){const v=c*_,x=c*g,T=d*_,y=d*g;n[0]=p*_,n[4]=T*m-x,n[8]=v*m+y,n[1]=p*g,n[5]=y*m+v,n[9]=x*m-T,n[2]=-m,n[6]=d*p,n[10]=c*p}else if(t.order==="YZX"){const v=c*p,x=c*m,T=d*p,y=d*m;n[0]=p*_,n[4]=y-v*g,n[8]=T*g+x,n[1]=g,n[5]=c*_,n[9]=-d*_,n[2]=-m*_,n[6]=x*g+T,n[10]=v-y*g}else if(t.order==="XZY"){const v=c*p,x=c*m,T=d*p,y=d*m;n[0]=p*_,n[4]=-g,n[8]=m*_,n[1]=v*g+y,n[5]=c*_,n[9]=x*g-T,n[2]=T*g-x,n[6]=d*_,n[10]=y*g+v}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(dR,t,hR)}lookAt(t,n,a){const s=this.elements;return Li.subVectors(t,n),Li.lengthSq()===0&&(Li.z=1),Li.normalize(),Kr.crossVectors(a,Li),Kr.lengthSq()===0&&(Math.abs(a.z)===1?Li.x+=1e-4:Li.z+=1e-4,Li.normalize(),Kr.crossVectors(a,Li)),Kr.normalize(),Of.crossVectors(Li,Kr),s[0]=Kr.x,s[4]=Of.x,s[8]=Li.x,s[1]=Kr.y,s[5]=Of.y,s[9]=Li.y,s[2]=Kr.z,s[6]=Of.z,s[10]=Li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const a=t.elements,s=n.elements,u=this.elements,c=a[0],d=a[4],p=a[8],m=a[12],_=a[1],g=a[5],v=a[9],x=a[13],T=a[2],y=a[6],S=a[10],E=a[14],A=a[3],O=a[7],D=a[11],L=a[15],P=s[0],b=s[4],C=s[8],H=s[12],z=s[1],Y=s[5],Q=s[9],rt=s[13],G=s[2],tt=s[6],k=s[10],X=s[14],lt=s[3],et=s[7],ct=s[11],yt=s[15];return u[0]=c*P+d*z+p*G+m*lt,u[4]=c*b+d*Y+p*tt+m*et,u[8]=c*C+d*Q+p*k+m*ct,u[12]=c*H+d*rt+p*X+m*yt,u[1]=_*P+g*z+v*G+x*lt,u[5]=_*b+g*Y+v*tt+x*et,u[9]=_*C+g*Q+v*k+x*ct,u[13]=_*H+g*rt+v*X+x*yt,u[2]=T*P+y*z+S*G+E*lt,u[6]=T*b+y*Y+S*tt+E*et,u[10]=T*C+y*Q+S*k+E*ct,u[14]=T*H+y*rt+S*X+E*yt,u[3]=A*P+O*z+D*G+L*lt,u[7]=A*b+O*Y+D*tt+L*et,u[11]=A*C+O*Q+D*k+L*ct,u[15]=A*H+O*rt+D*X+L*yt,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){const t=this.elements,n=t[0],a=t[4],s=t[8],u=t[12],c=t[1],d=t[5],p=t[9],m=t[13],_=t[2],g=t[6],v=t[10],x=t[14],T=t[3],y=t[7],S=t[11],E=t[15],A=p*x-m*v,O=d*x-m*g,D=d*v-p*g,L=c*x-m*_,P=c*v-p*_,b=c*g-d*_;return n*(y*A-S*O+E*D)-a*(T*A-S*L+E*P)+s*(T*O-y*L+E*b)-u*(T*D-y*P+S*b)}determinantAffine(){const t=this.elements,n=t[0],a=t[4],s=t[8],u=t[1],c=t[5],d=t[9],p=t[2],m=t[6],_=t[10];return n*(c*_-d*m)-a*(u*_-d*p)+s*(u*m-c*p)}transpose(){const t=this.elements;let n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,a){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=a),this}invert(){const t=this.elements,n=t[0],a=t[1],s=t[2],u=t[3],c=t[4],d=t[5],p=t[6],m=t[7],_=t[8],g=t[9],v=t[10],x=t[11],T=t[12],y=t[13],S=t[14],E=t[15],A=n*d-a*c,O=n*p-s*c,D=n*m-u*c,L=a*p-s*d,P=a*m-u*d,b=s*m-u*p,C=_*y-g*T,H=_*S-v*T,z=_*E-x*T,Y=g*S-v*y,Q=g*E-x*y,rt=v*E-x*S,G=A*rt-O*Q+D*Y+L*z-P*H+b*C;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const tt=1/G;return t[0]=(d*rt-p*Q+m*Y)*tt,t[1]=(s*Q-a*rt-u*Y)*tt,t[2]=(y*b-S*P+E*L)*tt,t[3]=(v*P-g*b-x*L)*tt,t[4]=(p*z-c*rt-m*H)*tt,t[5]=(n*rt-s*z+u*H)*tt,t[6]=(S*D-T*b-E*O)*tt,t[7]=(_*b-v*D+x*O)*tt,t[8]=(c*Q-d*z+m*C)*tt,t[9]=(a*z-n*Q-u*C)*tt,t[10]=(T*P-y*D+E*A)*tt,t[11]=(g*D-_*P-x*A)*tt,t[12]=(d*H-c*Y-p*C)*tt,t[13]=(n*Y-a*H+s*C)*tt,t[14]=(y*O-T*L-S*A)*tt,t[15]=(_*L-g*O+v*A)*tt,this}scale(t){const n=this.elements,a=t.x,s=t.y,u=t.z;return n[0]*=a,n[4]*=s,n[8]*=u,n[1]*=a,n[5]*=s,n[9]*=u,n[2]*=a,n[6]*=s,n[10]*=u,n[3]*=a,n[7]*=s,n[11]*=u,this}getMaxScaleOnAxis(){const t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],a=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,a,s))}makeTranslation(t,n,a){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,a,0,0,0,1),this}makeRotationX(t){const n=Math.cos(t),a=Math.sin(t);return this.set(1,0,0,0,0,n,-a,0,0,a,n,0,0,0,0,1),this}makeRotationY(t){const n=Math.cos(t),a=Math.sin(t);return this.set(n,0,a,0,0,1,0,0,-a,0,n,0,0,0,0,1),this}makeRotationZ(t){const n=Math.cos(t),a=Math.sin(t);return this.set(n,-a,0,0,a,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){const a=Math.cos(n),s=Math.sin(n),u=1-a,c=t.x,d=t.y,p=t.z,m=u*c,_=u*d;return this.set(m*c+a,m*d-s*p,m*p+s*d,0,m*d+s*p,_*d+a,_*p-s*c,0,m*p-s*d,_*p+s*c,u*p*p+a,0,0,0,0,1),this}makeScale(t,n,a){return this.set(t,0,0,0,0,n,0,0,0,0,a,0,0,0,0,1),this}makeShear(t,n,a,s,u,c){return this.set(1,a,u,0,t,1,c,0,n,s,1,0,0,0,0,1),this}compose(t,n,a){const s=this.elements,u=n._x,c=n._y,d=n._z,p=n._w,m=u+u,_=c+c,g=d+d,v=u*m,x=u*_,T=u*g,y=c*_,S=c*g,E=d*g,A=p*m,O=p*_,D=p*g,L=a.x,P=a.y,b=a.z;return s[0]=(1-(y+E))*L,s[1]=(x+D)*L,s[2]=(T-O)*L,s[3]=0,s[4]=(x-D)*P,s[5]=(1-(v+E))*P,s[6]=(S+A)*P,s[7]=0,s[8]=(T+O)*b,s[9]=(S-A)*b,s[10]=(1-(v+y))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,a){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const u=this.determinantAffine();if(u===0)return a.set(1,1,1),n.identity(),this;let c=$o.set(s[0],s[1],s[2]).length();const d=$o.set(s[4],s[5],s[6]).length(),p=$o.set(s[8],s[9],s[10]).length();u<0&&(c=-c),ma.copy(this);const m=1/c,_=1/d,g=1/p;return ma.elements[0]*=m,ma.elements[1]*=m,ma.elements[2]*=m,ma.elements[4]*=_,ma.elements[5]*=_,ma.elements[6]*=_,ma.elements[8]*=g,ma.elements[9]*=g,ma.elements[10]*=g,n.setFromRotationMatrix(ma),a.x=c,a.y=d,a.z=p,this}makePerspective(t,n,a,s,u,c,d=Sa,p=!1){const m=this.elements,_=2*u/(n-t),g=2*u/(a-s),v=(n+t)/(n-t),x=(a+s)/(a-s);let T,y;if(p)T=u/(c-u),y=c*u/(c-u);else if(d===Sa)T=-(c+u)/(c-u),y=-2*c*u/(c-u);else if(d===vd)T=-c/(c-u),y=-c*u/(c-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=_,m[4]=0,m[8]=v,m[12]=0,m[1]=0,m[5]=g,m[9]=x,m[13]=0,m[2]=0,m[6]=0,m[10]=T,m[14]=y,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(t,n,a,s,u,c,d=Sa,p=!1){const m=this.elements,_=2/(n-t),g=2/(a-s),v=-(n+t)/(n-t),x=-(a+s)/(a-s);let T,y;if(p)T=1/(c-u),y=c/(c-u);else if(d===Sa)T=-2/(c-u),y=-(c+u)/(c-u);else if(d===vd)T=-1/(c-u),y=-u/(c-u);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=_,m[4]=0,m[8]=0,m[12]=v,m[1]=0,m[5]=g,m[9]=0,m[13]=x,m[2]=0,m[6]=0,m[10]=T,m[14]=y,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(t){const n=this.elements,a=t.elements;for(let s=0;s<16;s++)if(n[s]!==a[s])return!1;return!0}fromArray(t,n=0){for(let a=0;a<16;a++)this.elements[a]=t[a+n];return this}toArray(t=[],n=0){const a=this.elements;return t[n]=a[0],t[n+1]=a[1],t[n+2]=a[2],t[n+3]=a[3],t[n+4]=a[4],t[n+5]=a[5],t[n+6]=a[6],t[n+7]=a[7],t[n+8]=a[8],t[n+9]=a[9],t[n+10]=a[10],t[n+11]=a[11],t[n+12]=a[12],t[n+13]=a[13],t[n+14]=a[14],t[n+15]=a[15],t}}const $o=new ht,ma=new bn,dR=new ht(0,0,0),hR=new ht(1,1,1),Kr=new ht,Of=new ht,Li=new ht,ly=new bn,uy=new Nl;class io{constructor(t=0,n=0,a=0,s=io.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=a,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,a,s=this._order){return this._x=t,this._y=n,this._z=a,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,a=!0){const s=t.elements,u=s[0],c=s[4],d=s[8],p=s[1],m=s[5],_=s[9],g=s[2],v=s[6],x=s[10];switch(n){case"XYZ":this._y=Math.asin(Pe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-_,x),this._z=Math.atan2(-c,u)):(this._x=Math.atan2(v,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Pe(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(d,x),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-g,u),this._z=0);break;case"ZXY":this._x=Math.asin(Pe(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-c,m)):(this._y=0,this._z=Math.atan2(p,u));break;case"ZYX":this._y=Math.asin(-Pe(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(v,x),this._z=Math.atan2(p,u)):(this._x=0,this._z=Math.atan2(-c,m));break;case"YZX":this._z=Math.asin(Pe(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-_,m),this._y=Math.atan2(-g,u)):(this._x=0,this._y=Math.atan2(d,x));break;case"XZY":this._z=Math.asin(-Pe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(v,m),this._y=Math.atan2(d,u)):(this._x=Math.atan2(-_,x),this._y=0);break;default:pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,a===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,a){return ly.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ly,n,a)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return uy.setFromEuler(this),this.setFromQuaternion(uy,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}io.DEFAULT_ORDER="XYZ";class VM{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let pR=0;const cy=new ht,tl=new Nl,or=new bn,Pf=new ht,Ru=new ht,mR=new ht,_R=new Nl,fy=new ht(1,0,0),dy=new ht(0,1,0),hy=new ht(0,0,1),py={type:"added"},gR={type:"removed"},el={type:"childadded",child:null},Am={type:"childremoved",child:null};class Hi extends ao{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pR++}),this.uuid=ac(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Hi.DEFAULT_UP.clone();const t=new ht,n=new io,a=new Nl,s=new ht(1,1,1);function u(){a.setFromEuler(n,!1)}function c(){n.setFromQuaternion(a,void 0,!1)}n._onChange(u),a._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bn},normalMatrix:{value:new ve}}),this.matrix=new bn,this.matrixWorld=new bn,this.matrixAutoUpdate=Hi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Hi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new VM,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return tl.setFromAxisAngle(t,n),this.quaternion.multiply(tl),this}rotateOnWorldAxis(t,n){return tl.setFromAxisAngle(t,n),this.quaternion.premultiply(tl),this}rotateX(t){return this.rotateOnAxis(fy,t)}rotateY(t){return this.rotateOnAxis(dy,t)}rotateZ(t){return this.rotateOnAxis(hy,t)}translateOnAxis(t,n){return cy.copy(t).applyQuaternion(this.quaternion),this.position.add(cy.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(fy,t)}translateY(t){return this.translateOnAxis(dy,t)}translateZ(t){return this.translateOnAxis(hy,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(or.copy(this.matrixWorld).invert())}lookAt(t,n,a){t.isVector3?Pf.copy(t):Pf.set(t,n,a);const s=this.parent;this.updateWorldMatrix(!0,!1),Ru.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?or.lookAt(Ru,Pf,this.up):or.lookAt(Pf,Ru,this.up),this.quaternion.setFromRotationMatrix(or),s&&(or.extractRotation(s.matrixWorld),tl.setFromRotationMatrix(or),this.quaternion.premultiply(tl.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(qe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(py),el.child=t,this.dispatchEvent(el),el.child=null):qe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}const n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(gR),Am.child=t,this.dispatchEvent(Am),Am.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),or.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),or.multiply(t.parent.matrixWorld)),t.applyMatrix4(or),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(py),el.child=t,this.dispatchEvent(el),el.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let a=0,s=this.children.length;a<s;a++){const c=this.children[a].getObjectByProperty(t,n);if(c!==void 0)return c}}getObjectsByProperty(t,n,a=[]){this[t]===n&&a.push(this);const s=this.children;for(let u=0,c=s.length;u<c;u++)s[u].getObjectsByProperty(t,n,a);return a}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ru,t,mR),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ru,_R,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const n=this.children;for(let a=0,s=n.length;a<s;a++)n[a].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const n=this.children;for(let a=0,s=n.length;a<s;a++)n[a].traverseVisible(t)}traverseAncestors(t){const n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const n=t.x,a=t.y,s=t.z,u=this.matrix.elements;u[12]+=n-u[0]*n-u[4]*a-u[8]*s,u[13]+=a-u[1]*n-u[5]*a-u[9]*s,u[14]+=s-u[2]*n-u[6]*a-u[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const n=this.children;for(let a=0,s=n.length;a<s;a++)n[a].updateMatrixWorld(t)}updateWorldMatrix(t,n,a=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||a)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,a=!0),n===!0){const u=this.children;for(let c=0,d=u.length;c<d;c++)u[c].updateWorldMatrix(!1,!0,a)}}toJSON(t){const n=t===void 0||typeof t=="string",a={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(d=>({...d})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function u(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(t)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=u(t.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let m=0,_=p.length;m<_;m++){const g=p[m];u(t.shapes,g)}else u(t.shapes,p)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,m=this.material.length;p<m;p++)d.push(u(t.materials,this.material[p]));s.material=d}else s.material=u(t.materials,this.material);if(this.children.length>0){s.children=[];for(let d=0;d<this.children.length;d++)s.children.push(this.children[d].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];s.animations.push(u(t.animations,p))}}if(n){const d=c(t.geometries),p=c(t.materials),m=c(t.textures),_=c(t.images),g=c(t.shapes),v=c(t.skeletons),x=c(t.animations),T=c(t.nodes);d.length>0&&(a.geometries=d),p.length>0&&(a.materials=p),m.length>0&&(a.textures=m),_.length>0&&(a.images=_),g.length>0&&(a.shapes=g),v.length>0&&(a.skeletons=v),x.length>0&&(a.animations=x),T.length>0&&(a.nodes=T)}return a.object=s,a;function c(d){const p=[];for(const m in d){const _=d[m];delete _.metadata,p.push(_)}return p}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let a=0;a<t.children.length;a++){const s=t.children[a];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Hi.DEFAULT_UP=new ht(0,1,0);Hi.DEFAULT_MATRIX_AUTO_UPDATE=!0;Hi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class If extends Hi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const vR={type:"move"};class Rm{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new If,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new If,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ht,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ht),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new If,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ht,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ht,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const n=this._hand;if(n)for(const a of t.hand.values())this._getHandJoint(n,a)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,a){let s=null,u=null,c=null;const d=this._targetRay,p=this._grip,m=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(m&&t.hand){c=!0;for(const y of t.hand.values()){const S=n.getJointPose(y,a),E=this._getHandJoint(m,y);S!==null&&(E.matrix.fromArray(S.transform.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale),E.matrixWorldNeedsUpdate=!0,E.jointRadius=S.radius),E.visible=S!==null}const _=m.joints["index-finger-tip"],g=m.joints["thumb-tip"],v=_.position.distanceTo(g.position),x=.02,T=.005;m.inputState.pinching&&v>x+T?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!m.inputState.pinching&&v<=x-T&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else p!==null&&t.gripSpace&&(u=n.getPose(t.gripSpace,a),u!==null&&(p.matrix.fromArray(u.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,u.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(u.linearVelocity)):p.hasLinearVelocity=!1,u.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(u.angularVelocity)):p.hasAngularVelocity=!1,p.eventsEnabled&&p.dispatchEvent({type:"gripUpdated",data:t,target:this})));d!==null&&(s=n.getPose(t.targetRaySpace,a),s===null&&u!==null&&(s=u),s!==null&&(d.matrix.fromArray(s.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,s.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(s.linearVelocity)):d.hasLinearVelocity=!1,s.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(s.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(vR)))}return d!==null&&(d.visible=s!==null),p!==null&&(p.visible=u!==null),m!==null&&(m.visible=c!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){const a=new If;a.matrixAutoUpdate=!1,a.visible=!1,t.joints[n.jointName]=a,t.add(a)}return t.joints[n.jointName]}}const kM={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qr={h:0,s:0,l:0},Ff={h:0,s:0,l:0};function Cm(o,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?o+(t-o)*6*n:n<1/2?t:n<2/3?o+(t-o)*6*(2/3-n):o}class We{constructor(t,n,a){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,a)}set(t,n,a){if(n===void 0&&a===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,a);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=ia){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Oe.colorSpaceToWorking(this,n),this}setRGB(t,n,a,s=Oe.workingColorSpace){return this.r=t,this.g=n,this.b=a,Oe.colorSpaceToWorking(this,s),this}setHSL(t,n,a,s=Oe.workingColorSpace){if(t=nR(t,1),n=Pe(n,0,1),a=Pe(a,0,1),n===0)this.r=this.g=this.b=a;else{const u=a<=.5?a*(1+n):a+n-a*n,c=2*a-u;this.r=Cm(c,u,t+1/3),this.g=Cm(c,u,t),this.b=Cm(c,u,t-1/3)}return Oe.colorSpaceToWorking(this,s),this}setStyle(t,n=ia){function a(u){u!==void 0&&parseFloat(u)<1&&pe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let u;const c=s[1],d=s[2];switch(c){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return a(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,n);if(u=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return a(u[4]),this.setRGB(Math.min(100,parseFloat(u[1]))/100,Math.min(100,parseFloat(u[2]))/100,Math.min(100,parseFloat(u[3]))/100,n);break;case"hsl":case"hsla":if(u=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return a(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,n);break;default:pe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const u=s[1],c=u.length;if(c===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,n);if(c===6)return this.setHex(parseInt(u,16),n);pe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=ia){const a=kM[t.toLowerCase()];return a!==void 0?this.setHex(a,n):pe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gr(t.r),this.g=gr(t.g),this.b=gr(t.b),this}copyLinearToSRGB(t){return this.r=_l(t.r),this.g=_l(t.g),this.b=_l(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ia){return Oe.workingToColorSpace(ei.copy(this),t),Math.round(Pe(ei.r*255,0,255))*65536+Math.round(Pe(ei.g*255,0,255))*256+Math.round(Pe(ei.b*255,0,255))}getHexString(t=ia){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=Oe.workingColorSpace){Oe.workingToColorSpace(ei.copy(this),n);const a=ei.r,s=ei.g,u=ei.b,c=Math.max(a,s,u),d=Math.min(a,s,u);let p,m;const _=(d+c)/2;if(d===c)p=0,m=0;else{const g=c-d;switch(m=_<=.5?g/(c+d):g/(2-c-d),c){case a:p=(s-u)/g+(s<u?6:0);break;case s:p=(u-a)/g+2;break;case u:p=(a-s)/g+4;break}p/=6}return t.h=p,t.s=m,t.l=_,t}getRGB(t,n=Oe.workingColorSpace){return Oe.workingToColorSpace(ei.copy(this),n),t.r=ei.r,t.g=ei.g,t.b=ei.b,t}getStyle(t=ia){Oe.workingToColorSpace(ei.copy(this),t);const n=ei.r,a=ei.g,s=ei.b;return t!==ia?`color(${t} ${n.toFixed(3)} ${a.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(a*255)},${Math.round(s*255)})`}offsetHSL(t,n,a){return this.getHSL(Qr),this.setHSL(Qr.h+t,Qr.s+n,Qr.l+a)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,a){return this.r=t.r+(n.r-t.r)*a,this.g=t.g+(n.g-t.g)*a,this.b=t.b+(n.b-t.b)*a,this}lerpHSL(t,n){this.getHSL(Qr),t.getHSL(Ff);const a=ym(Qr.h,Ff.h,n),s=ym(Qr.s,Ff.s,n),u=ym(Qr.l,Ff.l,n);return this.setHSL(a,s,u),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const n=this.r,a=this.g,s=this.b,u=t.elements;return this.r=u[0]*n+u[3]*a+u[6]*s,this.g=u[1]*n+u[4]*a+u[7]*s,this.b=u[2]*n+u[5]*a+u[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ei=new We;We.NAMES=kM;class xR extends Hi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new io,this.environmentIntensity=1,this.environmentRotation=new io,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const _a=new ht,lr=new ht,wm=new ht,ur=new ht,nl=new ht,il=new ht,my=new ht,Nm=new ht,Dm=new ht,Um=new ht,Lm=new Un,Om=new Un,Pm=new Un;class xa{constructor(t=new ht,n=new ht,a=new ht){this.a=t,this.b=n,this.c=a}static getNormal(t,n,a,s){s.subVectors(a,n),_a.subVectors(t,n),s.cross(_a);const u=s.lengthSq();return u>0?s.multiplyScalar(1/Math.sqrt(u)):s.set(0,0,0)}static getBarycoord(t,n,a,s,u){_a.subVectors(s,n),lr.subVectors(a,n),wm.subVectors(t,n);const c=_a.dot(_a),d=_a.dot(lr),p=_a.dot(wm),m=lr.dot(lr),_=lr.dot(wm),g=c*m-d*d;if(g===0)return u.set(0,0,0),null;const v=1/g,x=(m*p-d*_)*v,T=(c*_-d*p)*v;return u.set(1-x-T,T,x)}static containsPoint(t,n,a,s){return this.getBarycoord(t,n,a,s,ur)===null?!1:ur.x>=0&&ur.y>=0&&ur.x+ur.y<=1}static getInterpolation(t,n,a,s,u,c,d,p){return this.getBarycoord(t,n,a,s,ur)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(u,ur.x),p.addScaledVector(c,ur.y),p.addScaledVector(d,ur.z),p)}static getInterpolatedAttribute(t,n,a,s,u,c){return Lm.setScalar(0),Om.setScalar(0),Pm.setScalar(0),Lm.fromBufferAttribute(t,n),Om.fromBufferAttribute(t,a),Pm.fromBufferAttribute(t,s),c.setScalar(0),c.addScaledVector(Lm,u.x),c.addScaledVector(Om,u.y),c.addScaledVector(Pm,u.z),c}static isFrontFacing(t,n,a,s){return _a.subVectors(a,n),lr.subVectors(t,n),_a.cross(lr).dot(s)<0}set(t,n,a){return this.a.copy(t),this.b.copy(n),this.c.copy(a),this}setFromPointsAndIndices(t,n,a,s){return this.a.copy(t[n]),this.b.copy(t[a]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,a,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,a),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _a.subVectors(this.c,this.b),lr.subVectors(this.a,this.b),_a.cross(lr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return xa.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return xa.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,a,s,u){return xa.getInterpolation(t,this.a,this.b,this.c,n,a,s,u)}containsPoint(t){return xa.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return xa.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){const a=this.a,s=this.b,u=this.c;let c,d;nl.subVectors(s,a),il.subVectors(u,a),Nm.subVectors(t,a);const p=nl.dot(Nm),m=il.dot(Nm);if(p<=0&&m<=0)return n.copy(a);Dm.subVectors(t,s);const _=nl.dot(Dm),g=il.dot(Dm);if(_>=0&&g<=_)return n.copy(s);const v=p*g-_*m;if(v<=0&&p>=0&&_<=0&&p-_>0)return c=p/(p-_),n.copy(a).addScaledVector(nl,c);Um.subVectors(t,u);const x=nl.dot(Um),T=il.dot(Um);if(T>=0&&x<=T)return n.copy(u);const y=x*m-p*T;if(y<=0&&m>=0&&T<=0)return d=m/(m-T),n.copy(a).addScaledVector(il,d);const S=_*T-x*g;if(S<=0&&g-_>=0&&x-T>=0)return my.subVectors(u,s),d=(g-_)/(g-_+(x-T)),n.copy(s).addScaledVector(my,d);const E=1/(S+y+v);return c=y*E,d=v*E,n.copy(a).addScaledVector(nl,c).addScaledVector(il,d)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class rc{constructor(t=new ht(1/0,1/0,1/0),n=new ht(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,a=t.length;n<a;n+=3)this.expandByPoint(ga.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,a=t.count;n<a;n++)this.expandByPoint(ga.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,a=t.length;n<a;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){const a=ga.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(a),this.max.copy(t).add(a),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);const a=t.geometry;if(a!==void 0){const u=a.getAttribute("position");if(n===!0&&u!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let c=0,d=u.count;c<d;c++)t.isMesh===!0?t.getVertexPosition(c,ga):ga.fromBufferAttribute(u,c),ga.applyMatrix4(t.matrixWorld),this.expandByPoint(ga);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zf.copy(t.boundingBox)):(a.boundingBox===null&&a.computeBoundingBox(),zf.copy(a.boundingBox)),zf.applyMatrix4(t.matrixWorld),this.union(zf)}const s=t.children;for(let u=0,c=s.length;u<c;u++)this.expandByObject(s[u],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ga),ga.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,a;return t.normal.x>0?(n=t.normal.x*this.min.x,a=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,a=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,a+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,a+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,a+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,a+=t.normal.z*this.min.z),n<=-t.constant&&a>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Cu),Bf.subVectors(this.max,Cu),al.subVectors(t.a,Cu),rl.subVectors(t.b,Cu),sl.subVectors(t.c,Cu),Jr.subVectors(rl,al),$r.subVectors(sl,rl),Hs.subVectors(al,sl);let n=[0,-Jr.z,Jr.y,0,-$r.z,$r.y,0,-Hs.z,Hs.y,Jr.z,0,-Jr.x,$r.z,0,-$r.x,Hs.z,0,-Hs.x,-Jr.y,Jr.x,0,-$r.y,$r.x,0,-Hs.y,Hs.x,0];return!Im(n,al,rl,sl,Bf)||(n=[1,0,0,0,1,0,0,0,1],!Im(n,al,rl,sl,Bf))?!1:(Hf.crossVectors(Jr,$r),n=[Hf.x,Hf.y,Hf.z],Im(n,al,rl,sl,Bf))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ga).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ga).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(cr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),cr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),cr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),cr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),cr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),cr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),cr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),cr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(cr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const cr=[new ht,new ht,new ht,new ht,new ht,new ht,new ht,new ht],ga=new ht,zf=new rc,al=new ht,rl=new ht,sl=new ht,Jr=new ht,$r=new ht,Hs=new ht,Cu=new ht,Bf=new ht,Hf=new ht,Gs=new ht;function Im(o,t,n,a,s){for(let u=0,c=o.length-3;u<=c;u+=3){Gs.fromArray(o,u);const d=s.x*Math.abs(Gs.x)+s.y*Math.abs(Gs.y)+s.z*Math.abs(Gs.z),p=t.dot(Gs),m=n.dot(Gs),_=a.dot(Gs);if(Math.max(-Math.max(p,m,_),Math.min(p,m,_))>d)return!1}return!0}const Nn=new ht,Gf=new $e;let SR=0;class Ks extends ao{constructor(t,n,a=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:SR++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=a,this.usage=QA,this.updateRanges=[],this.gpuType=Ba,this.version=0,this._normalizationScale=t!==void 0?h_(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,n,a){t*=this.itemSize,a*=n.itemSize;for(let s=0,u=this.itemSize;s<u;s++)this.array[t+s]=n.array[a+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,a=this.count;n<a;n++)Gf.fromBufferAttribute(this,n),Gf.applyMatrix3(t),this.setXY(n,Gf.x,Gf.y);else if(this.itemSize===3)for(let n=0,a=this.count;n<a;n++)Nn.fromBufferAttribute(this,n),Nn.applyMatrix3(t),this.setXYZ(n,Nn.x,Nn.y,Nn.z);return this}applyMatrix4(t){for(let n=0,a=this.count;n<a;n++)Nn.fromBufferAttribute(this,n),Nn.applyMatrix4(t),this.setXYZ(n,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(t){for(let n=0,a=this.count;n<a;n++)Nn.fromBufferAttribute(this,n),Nn.applyNormalMatrix(t),this.setXYZ(n,Nn.x,Nn.y,Nn.z);return this}transformDirection(t){for(let n=0,a=this.count;n<a;n++)Nn.fromBufferAttribute(this,n),Nn.transformDirection(t),this.setXYZ(n,Nn.x,Nn.y,Nn.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let a=this.array[t*this.itemSize+n];return this.normalized&&(a=this._denormalize(a)),a}setComponent(t,n,a){return this.normalized&&(a=this._normalize(a)),this.array[t*this.itemSize+n]=a,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,a){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),a=this._normalize(a)),this.array[t+0]=n,this.array[t+1]=a,this}setXYZ(t,n,a,s){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),a=this._normalize(a),s=this._normalize(s)),this.array[t+0]=n,this.array[t+1]=a,this.array[t+2]=s,this}setXYZW(t,n,a,s,u){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),a=this._normalize(a),s=this._normalize(s),u=this._normalize(u)),this.array[t+0]=n,this.array[t+1]=a,this.array[t+2]=s,this.array[t+3]=u,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const n=this._normalizationScale;return n!==void 0?Math.max(t/n,-1):aR(t,this.array)}_normalize(t){const n=this._normalizationScale;return n!==void 0?Math.round(t*n):rR(t,this.array)}}class XM extends Ks{constructor(t,n,a){super(new Uint16Array(t),n,a)}}class qM extends Ks{constructor(t,n,a){super(new Uint32Array(t),n,a)}}class vr extends Ks{constructor(t,n,a){super(new Float32Array(t),n,a)}}const yR=new rc,wu=new ht,Fm=new ht;class m_{constructor(t=new ht,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){const a=this.center;n!==void 0?a.copy(n):yR.setFromPoints(t).getCenter(a);let s=0;for(let u=0,c=t.length;u<c;u++)s=Math.max(s,a.distanceToSquared(t[u]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){const a=this.center.distanceToSquared(t);return n.copy(t),a>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wu.subVectors(t,this.center);const n=wu.lengthSq();if(n>this.radius*this.radius){const a=Math.sqrt(n),s=(a-this.radius)*.5;this.center.addScaledVector(wu,s/a),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fm.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(wu.copy(t.center).add(Fm)),this.expandByPoint(wu.copy(t.center).sub(Fm))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let MR=0;const ea=new bn,zm=new Hi,ol=new ht,Oi=new rc,Nu=new rc,Vn=new ht;class ro extends ao{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:MR++}),this.uuid=ac(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(JA(t)?qM:XM)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,a=0){this.groups.push({start:t,count:n,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);const a=this.attributes.normal;if(a!==void 0){const u=new ve().getNormalMatrix(t);a.applyNormalMatrix(u),a.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ea.makeRotationFromQuaternion(t),this.applyMatrix4(ea),this}rotateX(t){return ea.makeRotationX(t),this.applyMatrix4(ea),this}rotateY(t){return ea.makeRotationY(t),this.applyMatrix4(ea),this}rotateZ(t){return ea.makeRotationZ(t),this.applyMatrix4(ea),this}translate(t,n,a){return ea.makeTranslation(t,n,a),this.applyMatrix4(ea),this}scale(t,n,a){return ea.makeScale(t,n,a),this.applyMatrix4(ea),this}lookAt(t){return zm.lookAt(t),zm.updateMatrix(),this.applyMatrix4(zm.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ol).negate(),this.translate(ol.x,ol.y,ol.z),this}setFromPoints(t){const n=this.getAttribute("position");if(n===void 0){const a=[];for(let s=0,u=t.length;s<u;s++){const c=t[s];a.push(c.x,c.y,c.z||0)}this.setAttribute("position",new vr(a,3))}else{const a=Math.min(t.length,n.count);for(let s=0;s<a;s++){const u=t[s];n.setXYZ(s,u.x,u.y,u.z||0)}t.length>n.count&&pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rc);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ht(-1/0,-1/0,-1/0),new ht(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let a=0,s=n.length;a<s;a++){const u=n[a];Oi.setFromBufferAttribute(u),this.morphTargetsRelative?(Vn.addVectors(this.boundingBox.min,Oi.min),this.boundingBox.expandByPoint(Vn),Vn.addVectors(this.boundingBox.max,Oi.max),this.boundingBox.expandByPoint(Vn)):(this.boundingBox.expandByPoint(Oi.min),this.boundingBox.expandByPoint(Oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new m_);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ht,1/0);return}if(t){const a=this.boundingSphere.center;if(Oi.setFromBufferAttribute(t),n)for(let u=0,c=n.length;u<c;u++){const d=n[u];Nu.setFromBufferAttribute(d),this.morphTargetsRelative?(Vn.addVectors(Oi.min,Nu.min),Oi.expandByPoint(Vn),Vn.addVectors(Oi.max,Nu.max),Oi.expandByPoint(Vn)):(Oi.expandByPoint(Nu.min),Oi.expandByPoint(Nu.max))}Oi.getCenter(a);let s=0;for(let u=0,c=t.count;u<c;u++)Vn.fromBufferAttribute(t,u),s=Math.max(s,a.distanceToSquared(Vn));if(n)for(let u=0,c=n.length;u<c;u++){const d=n[u],p=this.morphTargetsRelative;for(let m=0,_=d.count;m<_;m++)Vn.fromBufferAttribute(d,m),p&&(ol.fromBufferAttribute(t,m),Vn.add(ol)),s=Math.max(s,a.distanceToSquared(Vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const a=n.position,s=n.normal,u=n.uv;let c=this.getAttribute("tangent");(c===void 0||c.count!==a.count)&&(c=new Ks(new Float32Array(4*a.count),4),this.setAttribute("tangent",c));const d=[],p=[],m=new Uint8Array(a.count);for(let H=0;H<a.count;H++)d[H]=new ht,p[H]=new ht;const _=new ht,g=new ht,v=new ht,x=new $e,T=new $e,y=new $e,S=new ht,E=new ht;function A(H,z,Y){m[H]=m[z]=m[Y]=1,_.fromBufferAttribute(a,H),g.fromBufferAttribute(a,z),v.fromBufferAttribute(a,Y),x.fromBufferAttribute(u,H),T.fromBufferAttribute(u,z),y.fromBufferAttribute(u,Y),g.sub(_),v.sub(_),T.sub(x),y.sub(x);const Q=1/(T.x*y.y-y.x*T.y);isFinite(Q)&&(S.copy(g).multiplyScalar(y.y).addScaledVector(v,-T.y).multiplyScalar(Q),E.copy(v).multiplyScalar(T.x).addScaledVector(g,-y.x).multiplyScalar(Q),d[H].add(S),d[z].add(S),d[Y].add(S),p[H].add(E),p[z].add(E),p[Y].add(E))}let O=this.groups;O.length===0&&(O=[{start:0,count:t.count}]);for(let H=0,z=O.length;H<z;++H){const Y=O[H],Q=Y.start,rt=Y.count;for(let G=Q,tt=Q+rt;G<tt;G+=3)A(t.getX(G+0),t.getX(G+1),t.getX(G+2))}const D=new ht,L=new ht,P=new ht,b=new ht;function C(H){P.fromBufferAttribute(s,H),b.copy(P);const z=d[H];D.copy(z),D.sub(P.multiplyScalar(P.dot(z))).normalize(),L.crossVectors(b,z);const Q=L.dot(p[H])<0?-1:1;c.setXYZW(H,D.x,D.y,D.z,Q)}for(let H=0,z=a.count;H<z;++H)m[H]&&C(H);this._transformed=!0}computeVertexNormals(){const t=this.index,n=this.getAttribute("position");if(n!==void 0){let a=this.getAttribute("normal");if(a===void 0||a.count!==n.count)a=new Ks(new Float32Array(n.count*3),3),this.setAttribute("normal",a);else for(let v=0,x=a.count;v<x;v++)a.setXYZ(v,0,0,0);const s=new ht,u=new ht,c=new ht,d=new ht,p=new ht,m=new ht,_=new ht,g=new ht;if(t)for(let v=0,x=t.count;v<x;v+=3){const T=t.getX(v+0),y=t.getX(v+1),S=t.getX(v+2);s.fromBufferAttribute(n,T),u.fromBufferAttribute(n,y),c.fromBufferAttribute(n,S),_.subVectors(c,u),g.subVectors(s,u),_.cross(g),d.fromBufferAttribute(a,T),p.fromBufferAttribute(a,y),m.fromBufferAttribute(a,S),d.add(_),p.add(_),m.add(_),a.setXYZ(T,d.x,d.y,d.z),a.setXYZ(y,p.x,p.y,p.z),a.setXYZ(S,m.x,m.y,m.z)}else for(let v=0,x=n.count;v<x;v+=3)s.fromBufferAttribute(n,v+0),u.fromBufferAttribute(n,v+1),c.fromBufferAttribute(n,v+2),_.subVectors(c,u),g.subVectors(s,u),_.cross(g),a.setXYZ(v+0,_.x,_.y,_.z),a.setXYZ(v+1,_.x,_.y,_.z),a.setXYZ(v+2,_.x,_.y,_.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let n=0,a=t.count;n<a;n++)Vn.fromBufferAttribute(t,n),Vn.normalize(),t.setXYZ(n,Vn.x,Vn.y,Vn.z)}toNonIndexed(){function t(d,p){const m=d.array,_=d.itemSize,g=d.normalized,v=new m.constructor(p.length*_);let x=0,T=0;for(let y=0,S=p.length;y<S;y++){d.isInterleavedBufferAttribute?x=p[y]*d.data.stride+d.offset:x=p[y]*_;for(let E=0;E<_;E++)v[T++]=m[x++]}return new Ks(v,_,g)}if(this.index===null)return pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new ro,a=this.index.array,s=this.attributes;for(const d in s){const p=s[d],m=t(p,a);n.setAttribute(d,m)}const u=this.morphAttributes;for(const d in u){const p=[],m=u[d];for(let _=0,g=m.length;_<g;_++){const v=m[_],x=t(v,a);p.push(x)}n.morphAttributes[d]=p}n.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let d=0,p=c.length;d<p;d++){const m=c[d];n.addGroup(m.start,m.count,m.materialIndex)}return n}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(t[m]=p[m]);return t}t.data={attributes:{}};const n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const a=this.attributes;for(const p in a){const m=a[p];t.data.attributes[p]=m.toJSON(t.data)}const s={};let u=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],_=[];for(let g=0,v=m.length;g<v;g++){const x=m[g];_.push(x.toJSON(t.data))}_.length>0&&(s[p]=_,u=!0)}u&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(t.data.groups=JSON.parse(JSON.stringify(c)));const d=this.boundingSphere;return d!==null&&(t.data.boundingSphere=d.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=t.name;const a=t.index;a!==null&&this.setIndex(a.clone());const s=t.attributes;for(const m in s){const _=s[m];this.setAttribute(m,_.clone(n))}const u=t.morphAttributes;for(const m in u){const _=[],g=u[m];for(let v=0,x=g.length;v<x;v++)_.push(g[v].clone(n));this.morphAttributes[m]=_}this.morphTargetsRelative=t.morphTargetsRelative;const c=t.groups;for(let m=0,_=c.length;m<_;m++){const g=c[m];this.addGroup(g.start,g.count,g.materialIndex)}const d=t.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=t.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Bm=new ht,ER=new ht,TR=new ve;class es{constructor(t=new ht(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,a,s){return this.normal.set(t,n,a),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,a){const s=Bm.subVectors(a,n).cross(ER.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,a=!0){const s=t.delta(Bm),u=this.normal.dot(s);if(u===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;const c=-(t.start.dot(this.normal)+this.constant)/u;return a===!0&&(c<0||c>1)?null:n.copy(t.start).addScaledVector(s,c)}intersectsLine(t){const n=this.distanceToPoint(t.start),a=this.distanceToPoint(t.end);return n<0&&a>0||a<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){const a=n||TR.getNormalMatrix(t),s=this.coplanarPoint(Bm).applyMatrix4(t),u=this.normal.applyMatrix3(a).normalize();return this.constant=-s.dot(u),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let bR=0;class Ld extends ao{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bR++}),this.uuid=ac(),this.name="",this.type="Material",this.blending=Bu,this.side=eo,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xM,this.blendDst=SM,this.blendEquation=fl,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=qu,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qA,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xm,this.stencilZFail=xm,this.stencilZPass=xm,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const n in t){const a=t[n];if(a===void 0){pe(`Material: parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){pe(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(a):s&&s.isVector2&&a&&a.isVector2||s&&s.isEuler&&a&&a.isEuler||s&&s.isVector3&&a&&a.isVector3?s.copy(a):this[n]=a}}toJSON(t){const n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});const a={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};a.uuid=this.uuid,a.type=this.type,a.blending=this.blending,a.side=this.side,a.shadowSide=this.shadowSide,a.vertexColors=this.vertexColors,a.opacity=this.opacity,a.transparent=this.transparent,a.blendSrc=this.blendSrc,a.blendDst=this.blendDst,a.blendEquation=this.blendEquation,a.blendSrcAlpha=this.blendSrcAlpha,a.blendDstAlpha=this.blendDstAlpha,a.blendEquationAlpha=this.blendEquationAlpha,a.blendColor=this.blendColor.getHex(),a.blendAlpha=this.blendAlpha,a.depthFunc=this.depthFunc,a.depthTest=this.depthTest,a.depthWrite=this.depthWrite,a.colorWrite=this.colorWrite,a.clipIntersection=this.clipIntersection,a.clipShadows=this.clipShadows,a.stencilWriteMask=this.stencilWriteMask,a.stencilFunc=this.stencilFunc,a.stencilRef=this.stencilRef,a.stencilFuncMask=this.stencilFuncMask,a.stencilFail=this.stencilFail,a.stencilZFail=this.stencilZFail,a.stencilZPass=this.stencilZPass,a.stencilWrite=this.stencilWrite,a.polygonOffset=this.polygonOffset,a.polygonOffsetFactor=this.polygonOffsetFactor,a.polygonOffsetUnits=this.polygonOffsetUnits,a.dithering=this.dithering,a.alphaTest=this.alphaTest,a.alphaHash=this.alphaHash,a.alphaToCoverage=this.alphaToCoverage,a.premultipliedAlpha=this.premultipliedAlpha,a.forceSinglePass=this.forceSinglePass,a.allowOverride=this.allowOverride,a.visible=this.visible,a.toneMapped=this.toneMapped,a.name=this.name,this.color&&this.color.isColor&&(a.color=this.color.getHex()),this.roughness!==void 0&&(a.roughness=this.roughness),this.metalness!==void 0&&(a.metalness=this.metalness),this.sheen!==void 0&&(a.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(a.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(a.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(a.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(a.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(a.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(a.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(a.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(a.shininess=this.shininess),this.clearcoat!==void 0&&(a.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(a.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(a.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(a.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(a.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(a.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(a.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,a.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(a.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(a.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(a.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(a.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(a.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(a.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(a.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(a.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(a.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(a.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(a.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(a.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(a.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(a.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(a.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(a.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(a.lightMap=this.lightMap.toJSON(t).uuid,a.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(a.aoMap=this.aoMap.toJSON(t).uuid,a.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(a.bumpMap=this.bumpMap.toJSON(t).uuid,a.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(a.normalMap=this.normalMap.toJSON(t).uuid,a.normalMapType=this.normalMapType,a.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(a.displacementMap=this.displacementMap.toJSON(t).uuid,a.displacementScale=this.displacementScale,a.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(a.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(a.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(a.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(a.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(a.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(a.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(a.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(a.combine=this.combine)),this.envMapRotation!==void 0&&(a.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(a.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(a.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(a.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(a.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(a.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(a.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(a.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(a.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(a.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(a.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(a.size=this.size),this.sizeAttenuation!==void 0&&(a.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(a.clippingPlanes=this.clippingPlanes.map(u=>u.toJSON())),this.rotation!==void 0&&(a.rotation=this.rotation),this.depthPacking!==void 0&&(a.depthPacking=this.depthPacking),this.linewidth!==void 0&&(a.linewidth=this.linewidth),this.linecap!==void 0&&(a.linecap=this.linecap),this.linejoin!==void 0&&(a.linejoin=this.linejoin),this.dashSize!==void 0&&(a.dashSize=this.dashSize),this.gapSize!==void 0&&(a.gapSize=this.gapSize),this.scale!==void 0&&(a.scale=this.scale),this.wireframe!==void 0&&(a.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(a.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(a.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(a.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(a.flatShading=this.flatShading),this.fog!==void 0&&(a.fog=this.fog),Object.keys(this.userData).length>0&&(a.userData=this.userData);function s(u){const c=[];for(const d in u){const p=u[d];delete p.metadata,c.push(p)}return c}if(n){const u=s(t.textures),c=s(t.images);u.length>0&&(a.textures=u),c.length>0&&(a.images=c)}return a}fromJSON(t,n){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new We().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(a=>new es().fromJSON(a))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=n[t.map]||null),t.matcap!==void 0&&(this.matcap=n[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=n[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=n[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=n[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let a=t.normalScale;Array.isArray(a)===!1&&(a=[a,a]),this.normalScale=new $e().fromArray(a)}return t.displacementMap!==void 0&&(this.displacementMap=n[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=n[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=n[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=n[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=n[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=n[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=n[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=n[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=n[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=n[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=n[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $e().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=n[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=n[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=n[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=n[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=n[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const n=t.clippingPlanes;let a=null;if(n!==null){const s=n.length;a=new Array(s);for(let u=0;u!==s;++u)a[u]=n[u].clone()}return this.clippingPlanes=a,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const fr=new ht,Hm=new ht,Vf=new ht,kf=new ht;class AR{constructor(t=new ht,n=new ht(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fr)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);const a=n.dot(this.direction);return a<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,a)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const n=fr.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(fr.copy(this.origin).addScaledVector(this.direction,n),fr.distanceToSquared(t))}distanceSqToSegment(t,n,a,s){Hm.copy(t).add(n).multiplyScalar(.5),Vf.copy(n).sub(t).normalize(),kf.copy(this.origin).sub(Hm);const u=t.distanceTo(n)*.5,c=-this.direction.dot(Vf),d=kf.dot(this.direction),p=-kf.dot(Vf),m=kf.lengthSq(),_=Math.abs(1-c*c);let g,v,x,T;if(_>0)if(g=c*p-d,v=c*d-p,T=u*_,g>=0)if(v>=-T)if(v<=T){const y=1/_;g*=y,v*=y,x=g*(g+c*v+2*d)+v*(c*g+v+2*p)+m}else v=u,g=Math.max(0,-(c*v+d)),x=-g*g+v*(v+2*p)+m;else v=-u,g=Math.max(0,-(c*v+d)),x=-g*g+v*(v+2*p)+m;else v<=-T?(g=Math.max(0,-(-c*u+d)),v=g>0?-u:Math.min(Math.max(-u,-p),u),x=-g*g+v*(v+2*p)+m):v<=T?(g=0,v=Math.min(Math.max(-u,-p),u),x=v*(v+2*p)+m):(g=Math.max(0,-(c*u+d)),v=g>0?u:Math.min(Math.max(-u,-p),u),x=-g*g+v*(v+2*p)+m);else v=c>0?-u:u,g=Math.max(0,-(c*v+d)),x=-g*g+v*(v+2*p)+m;return a&&a.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(Hm).addScaledVector(Vf,v),x}intersectSphere(t,n){if(t.radius<0)return null;fr.subVectors(t.center,this.origin);const a=fr.dot(this.direction),s=fr.dot(fr)-a*a,u=t.radius*t.radius;if(s>u)return null;const c=Math.sqrt(u-s),d=a-c,p=a+c;return p<0?null:d<0?this.at(p,n):this.at(d,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;const a=-(this.origin.dot(t.normal)+t.constant)/n;return a>=0?a:null}intersectPlane(t,n){const a=this.distanceToPlane(t);return a===null?null:this.at(a,n)}intersectsPlane(t){const n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let a,s,u,c,d,p;const m=1/this.direction.x,_=1/this.direction.y,g=1/this.direction.z,v=this.origin;return m>=0?(a=(t.min.x-v.x)*m,s=(t.max.x-v.x)*m):(a=(t.max.x-v.x)*m,s=(t.min.x-v.x)*m),_>=0?(u=(t.min.y-v.y)*_,c=(t.max.y-v.y)*_):(u=(t.max.y-v.y)*_,c=(t.min.y-v.y)*_),a>c||u>s||((u>a||isNaN(a))&&(a=u),(c<s||isNaN(s))&&(s=c),g>=0?(d=(t.min.z-v.z)*g,p=(t.max.z-v.z)*g):(d=(t.max.z-v.z)*g,p=(t.min.z-v.z)*g),a>p||d>s)||((d>a||a!==a)&&(a=d),(p<s||s!==s)&&(s=p),s<0)?null:this.at(a>=0?a:s,n)}intersectsBox(t){return this.intersectBox(t,fr)!==null}intersectTriangle(t,n,a,s,u){const c=this.origin,d=this.direction,p=d.x,m=d.y,_=d.z,g=t.x-c.x,v=t.y-c.y,x=t.z-c.z,T=n.x-c.x,y=n.y-c.y,S=n.z-c.z,E=a.x-c.x,A=a.y-c.y,O=a.z-c.z,D=Math.abs(p),L=Math.abs(m),P=Math.abs(_);let b,C,H,z,Y,Q,rt,G,tt,k,X,lt;if(D>=L&&D>=P?(H=p,Q=g,tt=T,lt=E,p>=0?(b=m,C=_,z=v,Y=x,rt=y,G=S,k=A,X=O):(b=_,C=m,z=x,Y=v,rt=S,G=y,k=O,X=A)):L>=P?(H=m,Q=v,tt=y,lt=A,m>=0?(b=_,C=p,z=x,Y=g,rt=S,G=T,k=O,X=E):(b=p,C=_,z=g,Y=x,rt=T,G=S,k=E,X=O)):(H=_,Q=x,tt=S,lt=O,_>=0?(b=p,C=m,z=g,Y=v,rt=T,G=y,k=E,X=A):(b=m,C=p,z=v,Y=g,rt=y,G=T,k=A,X=E)),H===0)return null;const et=b/H,ct=C/H,yt=1/H,Ht=z-et*Q,ee=Y-ct*Q,U=rt-et*tt,K=G-ct*tt,St=k-et*lt,Et=X-ct*lt,vt=St*K-Et*U,Nt=Ht*Et-ee*St,$t=U*ee-K*Ht;if(s){if(vt<0||Nt<0||$t<0)return null}else if((vt<0||Nt<0||$t<0)&&(vt>0||Nt>0||$t>0))return null;const Tt=vt+Nt+$t;if(Tt===0)return null;const kt=yt*(vt*Q+Nt*tt+$t*lt);return(Tt>0?kt<0:kt>0)?null:this.at(kt/Tt,u)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class RR extends Ld{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new io,this.combine=yM,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const _y=new bn,Vs=new AR,Xf=new m_,gy=new ht,qf=new ht,Wf=new ht,Yf=new ht,Gm=new ht,jf=new ht,vy=new ht,Zf=new ht;class ds extends Hi{constructor(t=new ro,n=new RR){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,a=Object.keys(n);if(a.length>0){const s=n[a[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,c=s.length;u<c;u++){const d=s[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}getVertexPosition(t,n){const a=this.geometry,s=a.attributes.position,u=a.morphAttributes.position,c=a.morphTargetsRelative;n.fromBufferAttribute(s,t);const d=this.morphTargetInfluences;if(u&&d){jf.set(0,0,0);for(let p=0,m=u.length;p<m;p++){const _=d[p],g=u[p];_!==0&&(Gm.fromBufferAttribute(g,t),c?jf.addScaledVector(Gm,_):jf.addScaledVector(Gm.sub(n),_))}n.add(jf)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){const a=this.geometry,s=this.material,u=this.matrixWorld;s!==void 0&&(a.boundingSphere===null&&a.computeBoundingSphere(),Xf.copy(a.boundingSphere),Xf.applyMatrix4(u),Vs.copy(t.ray).recast(t.near),!(Xf.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere(Xf,gy)===null||Vs.origin.distanceToSquared(gy)>(t.far-t.near)**2))&&(_y.copy(u).invert(),Vs.copy(t.ray).applyMatrix4(_y),!(a.boundingBox!==null&&Vs.intersectsBox(a.boundingBox)===!1)&&this._computeIntersections(t,n,Vs)))}_computeIntersections(t,n,a){let s;const u=this.geometry,c=this.material,d=u.index,p=u.attributes.position,m=u.attributes.uv,_=u.attributes.uv1,g=u.attributes.normal,v=u.groups,x=u.drawRange;if(d!==null)if(Array.isArray(c))for(let T=0,y=v.length;T<y;T++){const S=v[T],E=c[S.materialIndex],A=Math.max(S.start,x.start),O=Math.min(d.count,Math.min(S.start+S.count,x.start+x.count));for(let D=A,L=O;D<L;D+=3){const P=d.getX(D),b=d.getX(D+1),C=d.getX(D+2);s=Kf(this,E,t,a,m,_,g,P,b,C),s&&(s.faceIndex=Math.floor(D/3),s.face.materialIndex=S.materialIndex,n.push(s))}}else{const T=Math.max(0,x.start),y=Math.min(d.count,x.start+x.count);for(let S=T,E=y;S<E;S+=3){const A=d.getX(S),O=d.getX(S+1),D=d.getX(S+2);s=Kf(this,c,t,a,m,_,g,A,O,D),s&&(s.faceIndex=Math.floor(S/3),n.push(s))}}else if(p!==void 0)if(Array.isArray(c))for(let T=0,y=v.length;T<y;T++){const S=v[T],E=c[S.materialIndex],A=Math.max(S.start,x.start),O=Math.min(p.count,Math.min(S.start+S.count,x.start+x.count));for(let D=A,L=O;D<L;D+=3){const P=D,b=D+1,C=D+2;s=Kf(this,E,t,a,m,_,g,P,b,C),s&&(s.faceIndex=Math.floor(D/3),s.face.materialIndex=S.materialIndex,n.push(s))}}else{const T=Math.max(0,x.start),y=Math.min(p.count,x.start+x.count);for(let S=T,E=y;S<E;S+=3){const A=S,O=S+1,D=S+2;s=Kf(this,c,t,a,m,_,g,A,O,D),s&&(s.faceIndex=Math.floor(S/3),n.push(s))}}}}function CR(o,t,n,a,s,u,c,d){let p;if(t.side===vi?p=a.intersectTriangle(c,u,s,!0,d):p=a.intersectTriangle(s,u,c,t.side===eo,d),p===null)return null;Zf.copy(d),Zf.applyMatrix4(o.matrixWorld);const m=n.ray.origin.distanceTo(Zf);return m<n.near||m>n.far?null:{distance:m,point:Zf.clone(),object:o}}function Kf(o,t,n,a,s,u,c,d,p,m){o.getVertexPosition(d,qf),o.getVertexPosition(p,Wf),o.getVertexPosition(m,Yf);const _=CR(o,t,n,a,qf,Wf,Yf,vy);if(_){const g=new ht;xa.getBarycoord(vy,qf,Wf,Yf,g),s&&(_.uv=xa.getInterpolatedAttribute(s,d,p,m,g,new $e)),u&&(_.uv1=xa.getInterpolatedAttribute(u,d,p,m,g,new $e)),c&&(_.normal=xa.getInterpolatedAttribute(c,d,p,m,g,new ht),_.normal.dot(a.direction)>0&&_.normal.multiplyScalar(-1));const v={a:d,b:p,c:m,normal:new ht,materialIndex:0};xa.getNormal(qf,Wf,Yf,v.normal),_.face=v,_.barycoord=g}return _}class wR extends ui{constructor(t=null,n=1,a=1,s,u,c,d,p,m=Qn,_=Qn,g,v){super(null,c,d,p,m,_,s,u,g,v),this.isDataTexture=!0,this.image={data:t,width:n,height:a},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ks=new m_,NR=new $e(.5,.5),Qf=new ht;class Sd{constructor(t=new es,n=new es,a=new es,s=new es,u=new es,c=new es){this.planes=[t,n,a,s,u,c]}set(t,n,a,s,u,c){const d=this.planes;return d[0].copy(t),d[1].copy(n),d[2].copy(a),d[3].copy(s),d[4].copy(u),d[5].copy(c),this}copy(t){const n=this.planes;for(let a=0;a<6;a++)n[a].copy(t.planes[a]);return this}setFromProjectionMatrix(t,n=Sa,a=!1){const s=this.planes,u=t.elements,c=u[0],d=u[1],p=u[2],m=u[3],_=u[4],g=u[5],v=u[6],x=u[7],T=u[8],y=u[9],S=u[10],E=u[11],A=u[12],O=u[13],D=u[14],L=u[15];if(s[0].setComponents(m-c,x-_,E-T,L-A).normalize(),s[1].setComponents(m+c,x+_,E+T,L+A).normalize(),s[2].setComponents(m+d,x+g,E+y,L+O).normalize(),s[3].setComponents(m-d,x-g,E-y,L-O).normalize(),a)s[4].setComponents(p,v,S,D).normalize(),s[5].setComponents(m-p,x-v,E-S,L-D).normalize();else if(s[4].setComponents(m-p,x-v,E-S,L-D).normalize(),n===Sa)s[5].setComponents(m+p,x+v,E+S,L+D).normalize();else if(n===vd)s[5].setComponents(p,v,S,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),ks.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(t){ks.center.set(0,0,0);const n=NR.distanceTo(t.center);return ks.radius=.7071067811865476+n,ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(t){const n=this.planes,a=t.center,s=-t.radius;for(let u=0;u<6;u++)if(n[u].distanceToPoint(a)<s)return!1;return!0}intersectsBox(t){const n=this.planes;for(let a=0;a<6;a++){const s=n[a];if(Qf.x=s.normal.x>0?t.max.x:t.min.x,Qf.y=s.normal.y>0?t.max.y:t.min.y,Qf.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Qf)<0)return!1}return!0}containsPoint(t){const n=this.planes;for(let a=0;a<6;a++)if(n[a].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const xy=new bn;class __{constructor(){this.coordinateSystem=Sa,this._frustums=[],this._count=0}setFromArrayCamera(t){const n=t.cameras,a=this._frustums;for(let s=0;s<n.length;s++){const u=n[s];xy.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),a[s]===void 0&&(a[s]=new Sd),a[s].setFromProjectionMatrix(xy,u.coordinateSystem,u.reversedDepth)}return this._count=n.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const n=this._frustums;for(let a=0;a<this._count;a++)if(n[a].intersectsObject(t))return!0;return!1}intersectsSprite(t){const n=this._frustums;for(let a=0;a<this._count;a++)if(n[a].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const n=this._frustums;for(let a=0;a<this._count;a++)if(n[a].intersectsSphere(t))return!0;return!1}intersectsBox(t){const n=this._frustums;for(let a=0;a<this._count;a++)if(n[a].intersectsBox(t))return!0;return!1}containsPoint(t){const n=this._frustums;for(let a=0;a<this._count;a++)if(n[a].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const n=this._frustums,a=t._frustums;for(let s=0;s<t._count;s++)n[s]===void 0&&(n[s]=new Sd),n[s].copy(a[s]);return this._count=t._count,this}clone(){return new __().copy(this)}}class WM extends ui{constructor(t=[],n=Sl,a,s,u,c,d,p,m,_){super(t,n,a,s,u,c,d,p,m,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ml extends ui{constructor(t,n,a=ka,s,u,c,d=Qn,p=Qn,m,_=fs,g=1){if(_!==fs&&_!==as)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const v={width:t,height:n,depth:g};super(v,s,u,c,d,p,_,a,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new p_(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const n=super.toJSON(t);return n.compareFunction=this.compareFunction,n}}class YM extends Ml{constructor(t,n=ka,a=Sl,s,u,c=Qn,d=Qn,p,m=fs){const _={width:t,height:t,depth:1},g=[_,_,_,_,_,_];super(t,t,n,a,s,u,c,d,p,m),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class jM extends ui{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class sc extends ro{constructor(t=1,n=1,a=1,s=1,u=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:a,widthSegments:s,heightSegments:u,depthSegments:c};const d=this;s=Math.floor(s),u=Math.floor(u),c=Math.floor(c);const p=[],m=[],_=[],g=[];let v=0,x=0;T("z","y","x",-1,-1,a,n,t,c,u,0),T("z","y","x",1,-1,a,n,-t,c,u,1),T("x","z","y",1,1,t,a,n,s,c,2),T("x","z","y",1,-1,t,a,-n,s,c,3),T("x","y","z",1,-1,t,n,a,s,u,4),T("x","y","z",-1,-1,t,n,-a,s,u,5),this.setIndex(p),this.setAttribute("position",new vr(m,3)),this.setAttribute("normal",new vr(_,3)),this.setAttribute("uv",new vr(g,2));function T(y,S,E,A,O,D,L,P,b,C,H){const z=D/b,Y=L/C,Q=D/2,rt=L/2,G=P/2,tt=b+1,k=C+1;let X=0,lt=0;const et=new ht;for(let ct=0;ct<k;ct++){const yt=ct*Y-rt;for(let Ht=0;Ht<tt;Ht++){const ee=Ht*z-Q;et[y]=ee*A,et[S]=yt*O,et[E]=G,m.push(et.x,et.y,et.z),et[y]=0,et[S]=0,et[E]=P>0?1:-1,_.push(et.x,et.y,et.z),g.push(Ht/b),g.push(1-ct/C),X+=1}}for(let ct=0;ct<C;ct++)for(let yt=0;yt<b;yt++){const Ht=v+yt+tt*ct,ee=v+yt+tt*(ct+1),U=v+(yt+1)+tt*(ct+1),K=v+(yt+1)+tt*ct;p.push(Ht,ee,K),p.push(ee,U,K),lt+=6}d.addGroup(x,lt,H),x+=lt,v+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sc(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class oc extends ro{constructor(t=1,n=1,a=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:a,heightSegments:s};const u=t/2,c=n/2,d=Math.floor(a),p=Math.floor(s),m=d+1,_=p+1,g=t/d,v=n/p,x=[],T=[],y=[],S=[];for(let E=0;E<_;E++){const A=E*v-c;for(let O=0;O<m;O++){const D=O*g-u;T.push(D,-A,0),y.push(0,0,1),S.push(O/d),S.push(1-E/p)}}for(let E=0;E<p;E++)for(let A=0;A<d;A++){const O=A+m*E,D=A+m*(E+1),L=A+1+m*(E+1),P=A+1+m*E;x.push(O,D,P),x.push(D,L,P)}this.setIndex(x),this.setAttribute("position",new vr(T,3)),this.setAttribute("normal",new vr(y,3)),this.setAttribute("uv",new vr(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oc(t.width,t.height,t.widthSegments,t.heightSegments)}}function El(o){const t={};for(const n in o){t[n]={};for(const a in o[n]){const s=o[n][a];if(Sy(s))s.isRenderTargetTexture?(pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][a]=null):t[n][a]=s.clone();else if(Array.isArray(s))if(Sy(s[0])){const u=[];for(let c=0,d=s.length;c<d;c++)u[c]=s[c].clone();t[n][a]=u}else t[n][a]=s.slice();else t[n][a]=s}}return t}function li(o){const t={};for(let n=0;n<o.length;n++){const a=El(o[n]);for(const s in a)t[s]=a[s]}return t}function Sy(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function DR(o){const t=[];for(let n=0;n<o.length;n++)t.push(o[n].clone());return t}function ZM(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Oe.workingColorSpace}const UR={clone:El,merge:li};var LR=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,OR=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class hs extends Ld{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=LR,this.fragmentShader=OR,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=El(t.uniforms),this.uniformsGroups=DR(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(const s in this.uniforms){const c=this.uniforms[s].value;c&&c.isTexture?n.uniforms[s]={type:"t",value:c.toJSON(t).uuid}:c&&c.isColor?n.uniforms[s]={type:"c",value:c.getHex()}:c&&c.isVector2?n.uniforms[s]={type:"v2",value:c.toArray()}:c&&c.isVector3?n.uniforms[s]={type:"v3",value:c.toArray()}:c&&c.isVector4?n.uniforms[s]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?n.uniforms[s]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?n.uniforms[s]={type:"m4",value:c.toArray()}:n.uniforms[s]={value:c}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const a={};for(const s in this.extensions)this.extensions[s]===!0&&(a[s]=!0);return Object.keys(a).length>0&&(n.extensions=a),n}fromJSON(t,n){if(super.fromJSON(t,n),t.uniforms!==void 0)for(const a in t.uniforms){const s=t.uniforms[a];switch(this.uniforms[a]={},s.type){case"t":this.uniforms[a].value=n[s.value]||null;break;case"c":this.uniforms[a].value=new We().setHex(s.value);break;case"v2":this.uniforms[a].value=new $e().fromArray(s.value);break;case"v3":this.uniforms[a].value=new ht().fromArray(s.value);break;case"v4":this.uniforms[a].value=new Un().fromArray(s.value);break;case"m3":this.uniforms[a].value=new ve().fromArray(s.value);break;case"m4":this.uniforms[a].value=new bn().fromArray(s.value);break;default:this.uniforms[a].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const a in t.extensions)this.extensions[a]=t.extensions[a];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class PR extends hs{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class IR extends Ld{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kA,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class FR extends Ld{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Jf=new ht,$f=new Nl,Ua=new ht;class KM extends Hi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bn,this.projectionMatrix=new bn,this.projectionMatrixInverse=new bn,this.coordinateSystem=Sa,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Jf,$f,Ua),Ua.x===1&&Ua.y===1&&Ua.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jf,$f,Ua.set(1,1,1)).invert()}updateWorldMatrix(t,n,a=!1){super.updateWorldMatrix(t,n,a),this.matrixWorld.decompose(Jf,$f,Ua),Ua.x===1&&Ua.y===1&&Ua.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jf,$f,Ua.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ts=new ht,yy=new $e,My=new $e;class Pa extends KM{constructor(t=50,n=1,a=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=a,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const n=.5*this.getFilmHeight()/t;this.fov=H0*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Sm*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return H0*2*Math.atan(Math.tan(Sm*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,a){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ts.x,ts.y).multiplyScalar(-t/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(ts.x,ts.y).multiplyScalar(-t/ts.z)}getViewSize(t,n){return this.getViewBounds(t,yy,My),n.subVectors(My,yy)}setViewOffset(t,n,a,s,u,c){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=a,this.view.offsetY=s,this.view.width=u,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let n=t*Math.tan(Sm*.5*this.fov)/this.zoom,a=2*n,s=this.aspect*a,u=-.5*s;const c=this.view;if(this.view!==null&&this.view.enabled){const p=c.fullWidth,m=c.fullHeight;u+=c.offsetX*s/p,n-=c.offsetY*a/m,s*=c.width/p,a*=c.height/m}const d=this.filmOffset;d!==0&&(u+=t*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+s,n,n-a,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class QM extends KM{constructor(t=-1,n=1,a=1,s=-1,u=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=a,this.bottom=s,this.near=u,this.far=c,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,a,s,u,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=a,this.view.offsetY=s,this.view.width=u,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),a=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let u=a-t,c=a+t,d=s+n,p=s-n;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=m*this.view.offsetX,c=u+m*this.view.width,d-=_*this.view.offsetY,p=d-_*this.view.height}this.projectionMatrix.makeOrthographic(u,c,d,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const ll=-90,ul=1;class G0 extends Hi{constructor(t,n,a){super(),this.type="CubeCamera",this.renderTarget=a,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Pa(ll,ul,t,n);s.layers=this.layers,this.add(s);const u=new Pa(ll,ul,t,n);u.layers=this.layers,this.add(u);const c=new Pa(ll,ul,t,n);c.layers=this.layers,this.add(c);const d=new Pa(ll,ul,t,n);d.layers=this.layers,this.add(d);const p=new Pa(ll,ul,t,n);p.layers=this.layers,this.add(p);const m=new Pa(ll,ul,t,n);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const t=this.coordinateSystem,n=this.children.concat(),[a,s,u,c,d,p]=n;for(const m of n)this.remove(m);if(t===Sa)a.up.set(0,1,0),a.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(t===vd)a.up.set(0,-1,0),a.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const m of n)this.add(m),m.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:a,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[u,c,d,p,m,_]=this.children,g=t.getRenderTarget(),v=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),T=t.xr.enabled;t.xr.enabled=!1;const y=a.texture.mipmapsAutoUpdate;a.texture.mipmapsAutoUpdate=!1;let S=!1;t.isWebGLRenderer===!0?S=t.state.buffers.depth.getReversed():S=t.reversedDepthBuffer,t.setRenderTarget(a,0,s),S&&t.autoClear===!1&&t.clearDepth(),t.render(n,u),t.setRenderTarget(a,1,s),S&&t.autoClear===!1&&t.clearDepth(),t.render(n,c),t.setRenderTarget(a,2,s),S&&t.autoClear===!1&&t.clearDepth(),t.render(n,d),t.setRenderTarget(a,3,s),S&&t.autoClear===!1&&t.clearDepth(),t.render(n,p),t.setRenderTarget(a,4,s),S&&t.autoClear===!1&&t.clearDepth(),t.render(n,m),a.texture.mipmapsAutoUpdate=y,t.setRenderTarget(a,5,s),S&&t.autoClear===!1&&t.clearDepth(),t.render(n,_),t.setRenderTarget(g,v,x),t.xr.enabled=T,a.texture.needsPMREMUpdate=!0}}class zR extends Pa{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function Ey(o,t,n,a){const s=BR(a);switch(n){case OM:return o*t;case IM:return o*t/s.components*s.byteLength;case c_:return o*t/s.components*s.byteLength;case no:return o*t*2/s.components*s.byteLength;case f_:return o*t*2/s.components*s.byteLength;case PM:return o*t*3/s.components*s.byteLength;case Ha:return o*t*4/s.components*s.byteLength;case d_:return o*t*4/s.components*s.byteLength;case rd:case sd:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case od:case ld:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case f0:case h0:return Math.max(o,16)*Math.max(t,8)/4;case c0:case d0:return Math.max(o,8)*Math.max(t,8)/2;case p0:case m0:case g0:case v0:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case _0:case pd:case x0:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case S0:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case y0:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case M0:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case E0:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case T0:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case b0:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case A0:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case R0:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case C0:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case w0:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case N0:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case D0:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case U0:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case L0:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case O0:case P0:case I0:return Math.ceil(o/4)*Math.ceil(t/4)*16;case F0:case z0:return Math.ceil(o/4)*Math.ceil(t/4)*8;case md:case B0:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function BR(o){switch(o){case aa:case NM:return{byteLength:1,components:1};case Yu:case DM:case Xa:return{byteLength:2,components:1};case l_:case u_:return{byteLength:2,components:4};case ka:case o_:case Ba:return{byteLength:4,components:1};case UM:case LM:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:s_}}));typeof window<"u"&&(window.__THREE__?pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=s_);function JM(){let o=null,t=!1,n=null,a=null;function s(u,c){a=o.requestAnimationFrame(s),n(u,c)}return{start:function(){t!==!0&&n!==null&&o!==null&&(a=o.requestAnimationFrame(s),t=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(a),t=!1},setAnimationLoop:function(u){n=u},setContext:function(u){o=u}}}function HR(o){const t=new WeakMap;function n(d,p){const m=d.array,_=d.usage,g=m.byteLength,v=o.createBuffer();o.bindBuffer(p,v),o.bufferData(p,m,_),d.onUploadCallback();let x;if(m instanceof Float32Array)x=o.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)x=o.HALF_FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?x=o.HALF_FLOAT:x=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)x=o.SHORT;else if(m instanceof Uint32Array)x=o.UNSIGNED_INT;else if(m instanceof Int32Array)x=o.INT;else if(m instanceof Int8Array)x=o.BYTE;else if(m instanceof Uint8Array)x=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)x=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:v,type:x,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:g}}function a(d,p,m){const _=p.array,g=p.updateRanges;if(o.bindBuffer(m,d),g.length===0)o.bufferSubData(m,0,_);else{g.sort((x,T)=>x.start-T.start);let v=0;for(let x=1;x<g.length;x++){const T=g[v],y=g[x];y.start<=T.start+T.count+1?T.count=Math.max(T.count,y.start+y.count-T.start):(++v,g[v]=y)}g.length=v+1;for(let x=0,T=g.length;x<T;x++){const y=g[x];o.bufferSubData(m,y.start*_.BYTES_PER_ELEMENT,_,y.start,y.count)}p.clearUpdateRanges()}p.onUploadCallback()}function s(d){return d.isInterleavedBufferAttribute&&(d=d.data),t.get(d)}function u(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=t.get(d);p&&(o.deleteBuffer(p.buffer),t.delete(d))}function c(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const _=t.get(d);(!_||_.version<d.version)&&t.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=t.get(d);if(m===void 0)t.set(d,n(d,p));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(m.buffer,d,p),m.version=d.version}}return{get:s,remove:u,update:c}}var GR=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,VR=`#ifdef USE_ALPHAHASH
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
#endif`,kR=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,XR=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qR=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,WR=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,YR=`#ifdef USE_AOMAP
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
#endif`,jR=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ZR=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,KR=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,QR=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,JR=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$R=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tC=`#ifdef USE_IRIDESCENCE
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
#endif`,eC=`#ifdef USE_BUMPMAP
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
#endif`,nC=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,iC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,aC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rC=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,oC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,uC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,cC=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,fC=`vec3 transformedNormal = objectNormal;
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
#endif`,dC=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hC=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pC=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mC=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_C="gl_FragColor = linearToOutputTexel( gl_FragColor );",gC=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vC=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,xC=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,SC=`#ifdef USE_ENVMAP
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
#endif`,yC=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,MC=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,EC=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,TC=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bC=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,AC=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,RC=`#ifdef USE_GRADIENTMAP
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
}`,CC=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wC=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,NC=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,DC=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,UC=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,LC=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,OC=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,PC=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,IC=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,FC=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,zC=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,BC=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,HC=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,GC=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,VC=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,kC=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,XC=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qC=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,WC=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,YC=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jC=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ZC=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,KC=`#if defined( USE_POINTS_UV )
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
#endif`,QC=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,JC=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$C=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,t3=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,e3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n3=`#ifdef USE_MORPHTARGETS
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
#endif`,i3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,r3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,s3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,u3=`#ifdef USE_NORMALMAP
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
#endif`,c3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,f3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,h3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,p3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,m3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,_3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,g3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,v3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,x3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,S3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,y3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,M3=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,E3=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,T3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,b3=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,A3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,R3=`#ifdef USE_SKINNING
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
#endif`,C3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,w3=`#ifdef USE_SKINNING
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
#endif`,N3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,D3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,U3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,L3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,O3=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,P3=`#ifdef USE_TRANSMISSION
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
#endif`,I3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,F3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,z3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,B3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const H3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,G3=`uniform sampler2D t2D;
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
}`,V3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k3=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W3=`#include <common>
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
}`,Y3=`#if DEPTH_PACKING == 3200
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
}`,j3=`#define DISTANCE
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
}`,Z3=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,K3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Q3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J3=`uniform float scale;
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
}`,$3=`uniform vec3 diffuse;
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
}`,t2=`#include <common>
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
}`,e2=`uniform vec3 diffuse;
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
}`,n2=`#define LAMBERT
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
}`,i2=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,a2=`#define MATCAP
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
}`,r2=`#define MATCAP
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
}`,s2=`#define NORMAL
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
}`,o2=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,l2=`#define PHONG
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
}`,u2=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,c2=`#define STANDARD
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
}`,f2=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,d2=`#define TOON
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
}`,h2=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,p2=`uniform float size;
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
}`,m2=`uniform vec3 diffuse;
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
}`,_2=`#include <common>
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
}`,g2=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,v2=`uniform float rotation;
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
}`,x2=`uniform vec3 diffuse;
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
}`,Ee={alphahash_fragment:GR,alphahash_pars_fragment:VR,alphamap_fragment:kR,alphamap_pars_fragment:XR,alphatest_fragment:qR,alphatest_pars_fragment:WR,aomap_fragment:YR,aomap_pars_fragment:jR,batching_pars_vertex:ZR,batching_vertex:KR,begin_vertex:QR,beginnormal_vertex:JR,bsdfs:$R,iridescence_fragment:tC,bumpmap_pars_fragment:eC,clipping_planes_fragment:nC,clipping_planes_pars_fragment:iC,clipping_planes_pars_vertex:aC,clipping_planes_vertex:rC,color_fragment:sC,color_pars_fragment:oC,color_pars_vertex:lC,color_vertex:uC,common:cC,defaultnormal_vertex:fC,displacementmap_pars_vertex:dC,displacementmap_vertex:hC,emissivemap_fragment:pC,emissivemap_pars_fragment:mC,colorspace_fragment:_C,colorspace_pars_fragment:gC,envmap_fragment:vC,envmap_common_pars_fragment:xC,envmap_pars_fragment:SC,envmap_pars_vertex:yC,envmap_physical_pars_fragment:UC,envmap_vertex:MC,fog_vertex:EC,fog_pars_vertex:TC,fog_fragment:bC,fog_pars_fragment:AC,gradientmap_pars_fragment:RC,lightmap_pars_fragment:CC,lights_lambert_fragment:wC,lights_lambert_pars_fragment:NC,lights_pars_begin:DC,lights_toon_fragment:LC,lights_toon_pars_fragment:OC,lights_phong_fragment:PC,lights_phong_pars_fragment:IC,lights_physical_fragment:FC,lights_physical_pars_fragment:zC,lights_fragment_begin:BC,lights_fragment_maps:HC,lights_fragment_end:GC,lightprobes_pars_fragment:VC,logdepthbuf_fragment:kC,logdepthbuf_pars_fragment:XC,logdepthbuf_pars_vertex:qC,logdepthbuf_vertex:WC,map_fragment:YC,map_pars_fragment:jC,map_particle_fragment:ZC,map_particle_pars_fragment:KC,metalnessmap_fragment:QC,metalnessmap_pars_fragment:JC,morphinstance_vertex:$C,morphcolor_vertex:t3,morphnormal_vertex:e3,morphtarget_pars_vertex:n3,morphtarget_vertex:i3,normal_fragment_begin:a3,normal_fragment_maps:r3,normal_pars_fragment:s3,normal_pars_vertex:o3,normal_vertex:l3,normalmap_pars_fragment:u3,clearcoat_normal_fragment_begin:c3,clearcoat_normal_fragment_maps:f3,clearcoat_pars_fragment:d3,iridescence_pars_fragment:h3,opaque_fragment:p3,packing:m3,premultiplied_alpha_fragment:_3,project_vertex:g3,dithering_fragment:v3,dithering_pars_fragment:x3,roughnessmap_fragment:S3,roughnessmap_pars_fragment:y3,shadowmap_pars_fragment:M3,shadowmap_pars_vertex:E3,shadowmap_vertex:T3,shadowmask_pars_fragment:b3,skinbase_vertex:A3,skinning_pars_vertex:R3,skinning_vertex:C3,skinnormal_vertex:w3,specularmap_fragment:N3,specularmap_pars_fragment:D3,tonemapping_fragment:U3,tonemapping_pars_fragment:L3,transmission_fragment:O3,transmission_pars_fragment:P3,uv_pars_fragment:I3,uv_pars_vertex:F3,uv_vertex:z3,worldpos_vertex:B3,background_vert:H3,background_frag:G3,backgroundCube_vert:V3,backgroundCube_frag:k3,cube_vert:X3,cube_frag:q3,depth_vert:W3,depth_frag:Y3,distance_vert:j3,distance_frag:Z3,equirect_vert:K3,equirect_frag:Q3,linedashed_vert:J3,linedashed_frag:$3,meshbasic_vert:t2,meshbasic_frag:e2,meshlambert_vert:n2,meshlambert_frag:i2,meshmatcap_vert:a2,meshmatcap_frag:r2,meshnormal_vert:s2,meshnormal_frag:o2,meshphong_vert:l2,meshphong_frag:u2,meshphysical_vert:c2,meshphysical_frag:f2,meshtoon_vert:d2,meshtoon_frag:h2,points_vert:p2,points_frag:m2,shadow_vert:_2,shadow_frag:g2,sprite_vert:v2,sprite_frag:x2},qt={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},Ia={basic:{uniforms:li([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.fog]),vertexShader:Ee.meshbasic_vert,fragmentShader:Ee.meshbasic_frag},lambert:{uniforms:li([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:Ee.meshlambert_vert,fragmentShader:Ee.meshlambert_frag},phong:{uniforms:li([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphong_vert,fragmentShader:Ee.meshphong_frag},standard:{uniforms:li([qt.common,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.roughnessmap,qt.metalnessmap,qt.fog,qt.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag},toon:{uniforms:li([qt.common,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.gradientmap,qt.fog,qt.lights,{emissive:{value:new We(0)}}]),vertexShader:Ee.meshtoon_vert,fragmentShader:Ee.meshtoon_frag},matcap:{uniforms:li([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,{matcap:{value:null}}]),vertexShader:Ee.meshmatcap_vert,fragmentShader:Ee.meshmatcap_frag},points:{uniforms:li([qt.points,qt.fog]),vertexShader:Ee.points_vert,fragmentShader:Ee.points_frag},dashed:{uniforms:li([qt.common,qt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ee.linedashed_vert,fragmentShader:Ee.linedashed_frag},depth:{uniforms:li([qt.common,qt.displacementmap]),vertexShader:Ee.depth_vert,fragmentShader:Ee.depth_frag},normal:{uniforms:li([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,{opacity:{value:1}}]),vertexShader:Ee.meshnormal_vert,fragmentShader:Ee.meshnormal_frag},sprite:{uniforms:li([qt.sprite,qt.fog]),vertexShader:Ee.sprite_vert,fragmentShader:Ee.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ee.background_vert,fragmentShader:Ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:Ee.backgroundCube_vert,fragmentShader:Ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ee.cube_vert,fragmentShader:Ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ee.equirect_vert,fragmentShader:Ee.equirect_frag},distance:{uniforms:li([qt.common,qt.displacementmap,{referencePosition:{value:new ht},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ee.distance_vert,fragmentShader:Ee.distance_frag},shadow:{uniforms:li([qt.lights,qt.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:Ee.shadow_vert,fragmentShader:Ee.shadow_frag}};Ia.physical={uniforms:li([Ia.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag};const td={r:0,b:0,g:0},S2=new bn,$M=new ve;$M.set(-1,0,0,0,1,0,0,0,1);function y2(o,t,n,a,s,u){const c=new We(0);let d=s===!0?0:1,p,m,_=null,g=0,v=null;function x(A){let O=A.isScene===!0?A.background:null;if(O&&O.isTexture){const D=A.backgroundBlurriness>0;O=t.get(O,D)}return O}function T(A){let O=!1;const D=x(A);D===null?S(c,d):D&&D.isColor&&(S(D,1),O=!0);const L=o.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,u):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,u),(o.autoClear||O)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function y(A,O){const D=x(O);D&&D.isCubeTexture?(m===void 0&&(m=new ds(new sc(1,1,1),new hs({name:"BackgroundCubeMaterial",uniforms:El(Ia.backgroundCube.uniforms),vertexShader:Ia.backgroundCube.vertexShader,fragmentShader:Ia.backgroundCube.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(L,P,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(m)),m.material.uniforms.envMap.value=D,m.material.uniforms.backgroundBlurriness.value=O.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(S2.makeRotationFromEuler(O.backgroundRotation)).transpose(),D.isRenderTargetTexture===!1&&m.material.uniforms.backgroundRotation.value.premultiply($M),m.material.toneMapped=Oe.getTransfer(D.colorSpace)!==Je,(_!==D||g!==D.version||v!==o.toneMapping)&&(m.material.needsUpdate=!0,_=D,g=D.version,v=o.toneMapping),m.layers.enableAll(),A.unshift(m,m.geometry,m.material,0,0,null)):D&&D.isTexture&&(p===void 0&&(p=new ds(new oc(2,2),new hs({name:"BackgroundMaterial",uniforms:El(Ia.background.uniforms),vertexShader:Ia.background.vertexShader,fragmentShader:Ia.background.fragmentShader,side:eo,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(p)),p.material.uniforms.t2D.value=D,p.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,p.material.toneMapped=Oe.getTransfer(D.colorSpace)!==Je,D.matrixAutoUpdate===!0&&D.updateMatrix(),p.material.uniforms.uvTransform.value.copy(D.matrix),(_!==D||g!==D.version||v!==o.toneMapping)&&(p.material.needsUpdate=!0,_=D,g=D.version,v=o.toneMapping),p.layers.enableAll(),A.unshift(p,p.geometry,p.material,0,0,null))}function S(A,O){A.getRGB(td,ZM(o)),n.buffers.color.setClear(td.r,td.g,td.b,O,u)}function E(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return c},setClearColor:function(A,O=1){c.set(A),d=O,S(c,d)},getClearAlpha:function(){return d},setClearAlpha:function(A){d=A,S(c,d)},render:T,addToRenderList:y,dispose:E}}function M2(o,t){const n=o.getParameter(o.MAX_VERTEX_ATTRIBS),a={},s=v(null);let u=s,c=!1;function d(Y,Q,rt,G,tt){let k=!1;const X=g(Y,G,rt,Q);u!==X&&(u=X,m(u.object)),k=x(Y,G,rt,tt),k&&T(Y,G,rt,tt),tt!==null&&t.update(tt,o.ELEMENT_ARRAY_BUFFER),(k||c)&&(c=!1,D(Y,Q,rt,G),tt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(tt).buffer))}function p(){return o.createVertexArray()}function m(Y){return o.bindVertexArray(Y)}function _(Y){return o.deleteVertexArray(Y)}function g(Y,Q,rt,G){const tt=G.wireframe===!0;let k=a[Q.id];k===void 0&&(k={},a[Q.id]=k);const X=Y.isInstancedMesh===!0?Y.id:0;let lt=k[X];lt===void 0&&(lt={},k[X]=lt);let et=lt[rt.id];et===void 0&&(et={},lt[rt.id]=et);let ct=et[tt];return ct===void 0&&(ct=v(p()),et[tt]=ct),ct}function v(Y){const Q=[],rt=[],G=[];for(let tt=0;tt<n;tt++)Q[tt]=0,rt[tt]=0,G[tt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Q,enabledAttributes:rt,attributeDivisors:G,object:Y,attributes:{},index:null}}function x(Y,Q,rt,G){const tt=u.attributes,k=Q.attributes;let X=0;const lt=rt.getAttributes();for(const et in lt)if(lt[et].location>=0){const yt=tt[et];let Ht=k[et];if(Ht===void 0&&(et==="instanceMatrix"&&Y.instanceMatrix&&(Ht=Y.instanceMatrix),et==="instanceColor"&&Y.instanceColor&&(Ht=Y.instanceColor)),yt===void 0||yt.attribute!==Ht||Ht&&yt.data!==Ht.data)return!0;X++}return u.attributesNum!==X||u.index!==G}function T(Y,Q,rt,G){const tt={},k=Q.attributes;let X=0;const lt=rt.getAttributes();for(const et in lt)if(lt[et].location>=0){let yt=k[et];yt===void 0&&(et==="instanceMatrix"&&Y.instanceMatrix&&(yt=Y.instanceMatrix),et==="instanceColor"&&Y.instanceColor&&(yt=Y.instanceColor));const Ht={};Ht.attribute=yt,yt&&yt.data&&(Ht.data=yt.data),tt[et]=Ht,X++}u.attributes=tt,u.attributesNum=X,u.index=G}function y(){const Y=u.newAttributes;for(let Q=0,rt=Y.length;Q<rt;Q++)Y[Q]=0}function S(Y){E(Y,0)}function E(Y,Q){const rt=u.newAttributes,G=u.enabledAttributes,tt=u.attributeDivisors;rt[Y]=1,G[Y]===0&&(o.enableVertexAttribArray(Y),G[Y]=1),tt[Y]!==Q&&(o.vertexAttribDivisor(Y,Q),tt[Y]=Q)}function A(){const Y=u.newAttributes,Q=u.enabledAttributes;for(let rt=0,G=Q.length;rt<G;rt++)Q[rt]!==Y[rt]&&(o.disableVertexAttribArray(rt),Q[rt]=0)}function O(Y,Q,rt,G,tt,k,X){X===!0?o.vertexAttribIPointer(Y,Q,rt,tt,k):o.vertexAttribPointer(Y,Q,rt,G,tt,k)}function D(Y,Q,rt,G){y();const tt=G.attributes,k=rt.getAttributes(),X=Q.defaultAttributeValues;for(const lt in k){const et=k[lt];if(et.location>=0){let ct=tt[lt];if(ct===void 0&&(lt==="instanceMatrix"&&Y.instanceMatrix&&(ct=Y.instanceMatrix),lt==="instanceColor"&&Y.instanceColor&&(ct=Y.instanceColor)),ct!==void 0){const yt=ct.normalized,Ht=ct.itemSize,ee=t.get(ct);if(ee===void 0)continue;const U=ee.buffer,K=ee.type,St=ee.bytesPerElement,Et=K===o.INT||K===o.UNSIGNED_INT||ct.gpuType===o_;if(ct.isInterleavedBufferAttribute){const vt=ct.data,Nt=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,$t=ct.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let Tt=0;Tt<et.locationSize;Tt++)E(et.location+Tt,vt.meshPerAttribute);Y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Tt=0;Tt<et.locationSize;Tt++)S(et.location+Tt);o.bindBuffer(o.ARRAY_BUFFER,U);for(let Tt=0;Tt<et.locationSize;Tt++)O(et.location+Tt,Ht/et.locationSize,K,yt,Nt*St,($t+Ht/et.locationSize*Tt)*St,Et)}else{if(ct.isInstancedBufferAttribute){for(let vt=0;vt<et.locationSize;vt++)E(et.location+vt,ct.meshPerAttribute);Y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let vt=0;vt<et.locationSize;vt++)S(et.location+vt);o.bindBuffer(o.ARRAY_BUFFER,U);for(let vt=0;vt<et.locationSize;vt++)O(et.location+vt,Ht/et.locationSize,K,yt,Ht*St,Ht/et.locationSize*vt*St,Et)}}else if(X!==void 0){const yt=X[lt];if(yt!==void 0)switch(yt.length){case 2:o.vertexAttrib2fv(et.location,yt);break;case 3:o.vertexAttrib3fv(et.location,yt);break;case 4:o.vertexAttrib4fv(et.location,yt);break;default:o.vertexAttrib1fv(et.location,yt)}}}}A()}function L(){H();for(const Y in a){const Q=a[Y];for(const rt in Q){const G=Q[rt];for(const tt in G){const k=G[tt];for(const X in k)_(k[X].object),delete k[X];delete G[tt]}}delete a[Y]}}function P(Y){if(a[Y.id]===void 0)return;const Q=a[Y.id];for(const rt in Q){const G=Q[rt];for(const tt in G){const k=G[tt];for(const X in k)_(k[X].object),delete k[X];delete G[tt]}}delete a[Y.id]}function b(Y){for(const Q in a){const rt=a[Q];for(const G in rt){const tt=rt[G];if(tt[Y.id]===void 0)continue;const k=tt[Y.id];for(const X in k)_(k[X].object),delete k[X];delete tt[Y.id]}}}function C(Y){for(const Q in a){const rt=a[Q],G=Y.isInstancedMesh===!0?Y.id:0,tt=rt[G];if(tt!==void 0){for(const k in tt){const X=tt[k];for(const lt in X)_(X[lt].object),delete X[lt];delete tt[k]}delete rt[G],Object.keys(rt).length===0&&delete a[Q]}}}function H(){z(),c=!0,u!==s&&(u=s,m(u.object))}function z(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:d,reset:H,resetDefaultState:z,dispose:L,releaseStatesOfGeometry:P,releaseStatesOfObject:C,releaseStatesOfProgram:b,initAttributes:y,enableAttribute:S,disableUnusedAttributes:A}}function E2(o,t,n){let a;function s(p){a=p}function u(p,m){o.drawArrays(a,p,m),n.update(m,a,1)}function c(p,m,_){_!==0&&(o.drawArraysInstanced(a,p,m,_),n.update(m,a,_))}function d(p,m,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,p,0,m,0,_);let v=0;for(let x=0;x<_;x++)v+=m[x];n.update(v,a,1)}this.setMode=s,this.render=u,this.renderInstances=c,this.renderMultiDraw=d}function T2(o,t,n,a){let s;function u(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");s=o.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function c(b){return!(b!==Ha&&a.convert(b)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(b){const C=b===Xa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==aa&&b!==Ba&&!C&&a.convert(b)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function p(b){if(b==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=n.precision!==void 0?n.precision:"highp";const _=p(m);_!==m&&(pe("WebGLRenderer:",m,"not supported, using",_,"instead."),m=_);const g=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),v=n.logarithmicDepthBuffer===!0&&g===!1;n.reversedDepthBuffer===!0&&g===!1&&pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&g===!0&&pe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const x=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),E=o.getParameter(o.MAX_VERTEX_ATTRIBS),A=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),O=o.getParameter(o.MAX_VARYING_VECTORS),D=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),L=o.getParameter(o.MAX_SAMPLES),P=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:p,textureFormatReadable:c,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:v,reversedDepthBuffer:g,maxTextures:x,maxVertexTextures:T,maxTextureSize:y,maxCubemapSize:S,maxAttributes:E,maxVertexUniforms:A,maxVaryings:O,maxFragmentUniforms:D,maxSamples:L,samples:P}}function b2(o){const t=this;let n=null,a=0,s=!1,u=!1;const c=new es,d=new ve,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(g,v){const x=g.length!==0||v||a!==0||s;return s=v,a=g.length,x},this.beginShadows=function(){u=!0,_(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(g,v){n=_(g,v,0)},this.setState=function(g,v,x){const T=g.clippingPlanes,y=g.clipIntersection,S=g.clipShadows,E=o.get(g);if(!s||T===null||T.length===0||u&&!S)u?_(null):m();else{const A=u?0:a,O=A*4;let D=E.clippingState||null;p.value=D,D=_(T,v,O,x);for(let L=0;L!==O;++L)D[L]=n[L];E.clippingState=D,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=A}};function m(){p.value!==n&&(p.value=n,p.needsUpdate=a>0),t.numPlanes=a,t.numIntersection=0}function _(g,v,x,T){const y=g!==null?g.length:0;let S=null;if(y!==0){if(S=p.value,T!==!0||S===null){const E=x+y*4,A=v.matrixWorldInverse;d.getNormalMatrix(A),(S===null||S.length<E)&&(S=new Float32Array(E));for(let O=0,D=x;O!==y;++O,D+=4)c.copy(g[O]).applyMatrix4(A,d),c.normal.toArray(S,D),S[D+3]=c.constant}p.value=S,p.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,S}}class g_ extends Va{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;const a={width:t,height:t,depth:1},s=[a,a,a,a,a,a];this.texture=new WM(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const a={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new sc(5,5,5),u=new hs({name:"CubemapFromEquirect",uniforms:El(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:vi,blending:ml});u.uniforms.tEquirect.value=n;const c=new ds(s,u),d=n.minFilter;return n.minFilter===is&&(n.minFilter=gi),new G0(1,10,this).update(t,c),n.minFilter=d,c.geometry.dispose(),c.material.dispose(),this}clear(t,n=!0,a=!0,s=!0){const u=t.getRenderTarget();for(let c=0;c<6;c++)t.setRenderTarget(this,c),t.clear(n,a,s);t.setRenderTarget(u)}}const Ty=256,A2=3,R2=20,tE=256,eE=16,C2=3,w2=new ht,N2=new We;class yd{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new G0(1,10,null),this._boxMesh=new ds(new sc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,n=0,a=.1,s=100,u={}){const{size:c=256,position:d=w2}=u,p=this._renderer;this._setSize(c);const m=this._allocateTarget(),_=this._getSourceTarget(!0);n>0&&(_.texture.mipmapsAutoUpdate=!1);const g=p.autoClear,v=p.autoClearColor,x=p.autoClearDepth,T=p.autoClearStencil,y=t.background;p.autoClear=!0,p.autoClearColor=!0,p.autoClearDepth=!0,p.autoClearStencil=!0,y===null&&(t.background=p.getClearColor(N2));const S=new G0(a,s,_);return S.position.copy(d),S.update(p,t),p.autoClear=g,p.autoClearColor=v,p.autoClearDepth=x,p.autoClearStencil=T,t.background=y,n>0&&(_.texture.mipmapsAutoUpdate=!0,this._blur(m,n)),this._applyPMREM(m),m}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ry(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ay(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,n){return n>0?1-Math.sqrt(1-t/n):0}_setSize(t){this._cubeSize=Math.max(Ty,iR(t))}_fromTexture(t,n){t.mapping===Sl||t.mapping===Wu?this._setSize(t.image.length===0?Ty:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const a=n||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(a),a}_allocateTarget(){const t=this._cubeSize,n=by(t,!1,!1),a=Math.log2(t)-A2;for(let s=0;s<=a;s++)n.texture.mipmaps.push({width:t>>s,height:t>>s});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(t=!1){const n=this._cubeSize,a=this._sourceTarget;return(a===null||a.width!==n||t&&a.depthBuffer===!1)&&(a!==null&&a.dispose(),this._sourceTarget=by(n,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,n,a){const s=this._boxMesh,u=this._cubeCamera;s.material=a,u.renderTarget=t,u.activeMipmapLevel=n;const c=t.width>>n;t.viewport.set(0,0,c,c),u.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let n;t.mapping===Sl||t.mapping===Wu?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ry()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ay()),n=this._equirectMaterial),n.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=D2(),this._integrationMaterial=U2());const n=this._cubeSize,a=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const u=this._integrationMaterial.uniforms;u.envMap.value=this._sourceTarget.texture,u.sourceLod.value=Math.log2(n/eE);for(let c=0;c<=a;c++){const d=yd.lodToRoughness(c,a);if(c>a-C2)u.roughness.value=d,this._renderCube(t,c,this._integrationMaterial);else{const p=d>0?Math.log2(n)+.5*Math.log2(6/(tE*Math.pow(d,4)))+.5:0;s.roughness.value=d,s.lodBias.value=p,this._renderCube(t,c,this._ggxMaterial)}}}_blur(t,n){this._blurMaterial===null&&(this._blurMaterial=L2());const a=this._blurMaterial,s=a.uniforms,u=this._sourceTarget;s.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,s.envMap.value=u.texture,this._renderCube(t,0,a),s.envMap.value=t.texture,this._renderCube(u,0,a)}}function by(o,t,n){return new g_(o,{minFilter:is,generateMipmaps:t,type:Xa,colorSpace:_d,depthBuffer:n})}function lc(o,t,n){return new hs({name:o,uniforms:t,vertexShader:Ee.cube_vert,fragmentShader:n,side:vi,blending:ml,depthTest:!1,depthWrite:!1})}function D2(){return lc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tE}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function U2(){return lc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:eE}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function L2(){return lc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${R2}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Ay(){return lc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Ry(){return lc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function O2(o){let t=new WeakMap,n=new WeakMap,a=null;function s(v,x=!1){return v==null?null:x?c(v):u(v)}function u(v){if(v&&v.isTexture){const x=v.mapping;if(x===_m||x===gm)if(t.has(v)){const T=t.get(v).texture;return d(T,v.mapping)}else{const T=v.image;if(T&&T.height>0){const y=new g_(T.height);return y.fromEquirectangularTexture(o,v),t.set(v,y),v.addEventListener("dispose",m),d(y.texture,v.mapping)}else return null}}return v}function c(v){if(v&&v.isTexture&&v.isPMREMTexture!==!0){const x=v.mapping,T=x===_m||x===gm,y=x===Sl||x===Wu;if(T||y){let S=n.get(v);const E=S!==void 0?S.texture.pmremVersion:0;if(v.isRenderTargetTexture&&v.pmremVersion!==E)return a===null&&(a=new yd(o)),S=T?a.fromEquirectangular(v,S):a.fromCubemap(v,S),S.texture.pmremVersion=v.pmremVersion,n.set(v,S),S.texture;if(S!==void 0)return S.texture;{const A=v.image;return T&&A&&A.height>0||y&&A&&p(A)?(a===null&&(a=new yd(o)),S=T?a.fromEquirectangular(v):a.fromCubemap(v),S.texture.pmremVersion=v.pmremVersion,n.set(v,S),v.addEventListener("dispose",_),S.texture):null}}}return v}function d(v,x){return x===_m?v.mapping=Sl:x===gm&&(v.mapping=Wu),v}function p(v){let x=0;const T=6;for(let y=0;y<T;y++)v[y]!==void 0&&x++;return x===T}function m(v){const x=v.target;x.removeEventListener("dispose",m);const T=t.get(x);T!==void 0&&(t.delete(x),T.dispose())}function _(v){const x=v.target;x.removeEventListener("dispose",_);const T=n.get(x);T!==void 0&&(n.delete(x),T.dispose())}function g(){t=new WeakMap,n=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:s,dispose:g}}function P2(o){const t={};function n(a){if(t[a]!==void 0)return t[a];const s=o.getExtension(a);return t[a]=s,s}return{has:function(a){return n(a)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(a){const s=n(a);return s===null&&ud("WebGLRenderer: "+a+" extension not supported."),s}}}function I2(o,t,n,a){const s={},u=new WeakMap,c=new FinalizationRegistry(T=>delete s[T]);function d(T){p(T.target)}function p(T){T.index!==null&&t.remove(T.index);for(const S in T.attributes)t.remove(T.attributes[S]);T.removeEventListener("dispose",d),delete s[T.id],c.unregister(T);const y=u.get(T);y&&(t.remove(y),u.delete(T)),a.releaseStatesOfGeometry(T),T.isInstancedBufferGeometry===!0&&delete T._maxInstanceCount,n.memory.geometries--}function m(T,y){return s[y.id]!==void 0||(y.addEventListener("dispose",d),s[y.id]=new WeakRef(y),c.register(y,y.id,y),n.memory.geometries++),y}function _(T){const y=T.attributes;for(const S in y)t.update(y[S],o.ARRAY_BUFFER)}function g(T){const y=T.index,S=T.attributes.position;let E=0;if(S===void 0)return;const A=y!==null?y.array.length:S.array.length/3-1,O=S.count>=65535?qM:XM,D=new O(Math.ceil(A/3)*6,1),L=D.array;if(y!==null){const b=y.array;E=y.version;for(let C=0,H=0;C<A;C+=3){const z=b[C+0],Y=b[C+1],Q=b[C+2];L[H++]=z,L[H++]=Y,L[H++]=Y,L[H++]=Q,L[H++]=Q,L[H++]=z}}else{E=S.version;for(let b=0,C=0;b<A;b+=3){const H=b+0,z=b+1,Y=b+2;L[C++]=H,L[C++]=z,L[C++]=z,L[C++]=Y,L[C++]=Y,L[C++]=H}}D.version=E;const P=u.get(T);P&&t.remove(P),u.set(T,D)}function v(T){const y=u.get(T);if(y){const S=T.index;S!==null&&y.version<S.version&&g(T)}else g(T);return u.get(T)}function x(){for(const T in s){const y=s[T].deref();y!==void 0&&p(y)}}return{get:m,update:_,getWireframeAttribute:v,dispose:x}}function F2(o,t,n){let a;function s(g){a=g}let u,c;function d(g){u=g.type,c=g.bytesPerElement}function p(g,v){o.drawElements(a,v,u,g*c),n.update(v,a,1)}function m(g,v,x){x!==0&&(o.drawElementsInstanced(a,v,u,g*c,x),n.update(v,a,x))}function _(g,v,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,v,0,u,g,0,x);let y=0;for(let S=0;S<x;S++)y+=v[S];n.update(y,a,1)}this.setMode=s,this.setIndex=d,this.render=p,this.renderInstances=m,this.renderMultiDraw=_}function z2(o){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function a(u,c,d){switch(n.calls++,c){case o.TRIANGLES:n.triangles+=d*(u/3);break;case o.LINES:n.lines+=d*(u/2);break;case o.LINE_STRIP:n.lines+=d*(u-1);break;case o.LINE_LOOP:n.lines+=d*u;break;case o.POINTS:n.points+=d*u;break;default:qe("WebGLInfo: Unknown draw mode:",c);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:a}}function B2(o,t,n){const a=new WeakMap,s=new Un;function u(c,d,p){const m=c.morphTargetInfluences,_=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=_!==void 0?_.length:0;let v=a.get(d);if(v===void 0||v.count!==g){let H=function(){b.dispose(),a.delete(d),d.removeEventListener("dispose",H)};v!==void 0&&v.texture.dispose();const x=d.morphAttributes.position!==void 0,T=d.morphAttributes.normal!==void 0,y=d.morphAttributes.color!==void 0,S=d.morphAttributes.position||[],E=d.morphAttributes.normal||[],A=d.morphAttributes.color||[];let O=0;x===!0&&(O=1),T===!0&&(O=2),y===!0&&(O=3);let D=d.attributes.position.count*O,L=1;D>t.maxTextureSize&&(L=Math.ceil(D/t.maxTextureSize),D=t.maxTextureSize);const P=new Float32Array(D*L*4*g),b=new GM(P,D,L,g);b.type=Ba,b.needsUpdate=!0;const C=O*4;for(let z=0;z<g;z++){const Y=S[z],Q=E[z],rt=A[z],G=D*L*4*z;for(let tt=0;tt<Y.count;tt++){const k=tt*C;x===!0&&(s.fromBufferAttribute(Y,tt),P[G+k+0]=s.x,P[G+k+1]=s.y,P[G+k+2]=s.z,P[G+k+3]=0),T===!0&&(s.fromBufferAttribute(Q,tt),P[G+k+4]=s.x,P[G+k+5]=s.y,P[G+k+6]=s.z,P[G+k+7]=0),y===!0&&(s.fromBufferAttribute(rt,tt),P[G+k+8]=s.x,P[G+k+9]=s.y,P[G+k+10]=s.z,P[G+k+11]=rt.itemSize===4?s.w:1)}}v={count:g,texture:b,size:new $e(D,L)},a.set(d,v),d.addEventListener("dispose",H)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",c.morphTexture,n);else{let x=0;for(let y=0;y<m.length;y++)x+=m[y];const T=d.morphTargetsRelative?1:1-x;p.getUniforms().setValue(o,"morphTargetBaseInfluence",T),p.getUniforms().setValue(o,"morphTargetInfluences",m)}p.getUniforms().setValue(o,"morphTargetsTexture",v.texture,n),p.getUniforms().setValue(o,"morphTargetsTextureSize",v.size)}return{update:u}}function H2(o,t,n,a,s){let u=new WeakMap;function c(m){const _=s.render.frame,g=m.geometry,v=t.get(m,g);if(u.get(v)!==_&&(t.update(v),u.set(v,_)),m.isInstancedMesh&&(m.hasEventListener("dispose",p)===!1&&m.addEventListener("dispose",p),u.get(m)!==_&&(n.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&n.update(m.instanceColor,o.ARRAY_BUFFER),u.set(m,_))),m.isSkinnedMesh){const x=m.skeleton;u.get(x)!==_&&(x.update(),u.set(x,_))}return v}function d(){u=new WeakMap}function p(m){const _=m.target;_.removeEventListener("dispose",p),a.releaseStatesOfObject(_),n.remove(_.instanceMatrix),_.instanceColor!==null&&n.remove(_.instanceColor)}return{update:c,dispose:d}}const G2={[MM]:"LINEAR_TONE_MAPPING",[EM]:"REINHARD_TONE_MAPPING",[TM]:"CINEON_TONE_MAPPING",[bM]:"ACES_FILMIC_TONE_MAPPING",[RM]:"AGX_TONE_MAPPING",[CM]:"NEUTRAL_TONE_MAPPING",[AM]:"CUSTOM_TONE_MAPPING"};function V2(o,t,n,a,s,u){const c=new Va(t,n,{type:o,depthBuffer:s,stencilBuffer:u,samples:a?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let d=null,p=null,m=null;const _=new ro;_.setAttribute("position",new vr([-1,3,0,-1,-1,0,3,-1,0],3)),_.setAttribute("uv",new vr([0,2,0,0,2,0],2));const g=new PR({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),v=new ds(_,g),x=new QM(-1,1,1,-1,0,1);let T=null,y=null,S=!1,E,A=null,O=[],D=!1;this.setSize=function(L,P){c.setSize(L,P),d!==null&&d.setSize(L,P),p!==null&&p.setSize(L,P);for(let b=0;b<O.length;b++){const C=O[b];C.setSize&&C.setSize(L,P)}},this.setEffects=function(L){O=L,D=O.length>0&&O[0].isRenderPass===!0;const P=c.width,b=c.height;O.length>0&&d===null&&(d=new Va(P,b,{type:Xa,depthBuffer:!1,stencilBuffer:!1}),p=new Va(P,b,{type:Xa,depthBuffer:!1,stencilBuffer:!1}));const C=s===!0&&O.some(H=>H.needsDepthTexture===!0);C!==(c.depthTexture!==null)&&(C===!0&&m===null&&(m=new Ml(P,b),u===!0&&(m.format=as,m.type=yl)),c.dispose(),c.depthTexture=C?m:null,c.resolveDepthBuffer=C,c.storeMultisampledDepthBuffer=C);for(let H=0;H<O.length;H++){const z=O[H];z.setSize&&z.setSize(P,b),C&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(m)}},this.begin=function(L,P){if(S||L.toneMapping===_r&&O.length===0)return!1;if(A=P,P!==null){const b=P.width,C=P.height;(c.width!==b||c.height!==C)&&this.setSize(b,C)}return D===!1&&L.setRenderTarget(c),E=L.toneMapping,L.toneMapping=_r,!0},this.hasRenderPass=function(){return D},this.end=function(L,P){L.toneMapping=E,S=!0;let b=c,C=d;for(let H=0;H<O.length;H++){const z=O[H];z.enabled!==!1&&(z.render(L,C,b,P),z.needsSwap!==!1&&(b=C,C=C===d?p:d))}if(T!==L.outputColorSpace||y!==L.toneMapping){T=L.outputColorSpace,y=L.toneMapping,g.defines={},Oe.getTransfer(T)===Je&&(g.defines.SRGB_TRANSFER="");const H=G2[y];H&&(g.defines[H]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=b.texture,L.setRenderTarget(A),L.render(v,x),A=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){c.dispose(),d!==null&&d.dispose(),p!==null&&p.dispose(),_.dispose(),g.dispose()}}const nE=new ui,iE=new Ml(1,1),aE=new YM(1),rE=new GM,sE=new fR,oE=new WM,Cy=[],wy=[],Ny=new Float32Array(16),Dy=new Float32Array(9),Uy=new Float32Array(4);function Dl(o,t,n){const a=o[0];if(a<=0||a>0)return o;const s=t*n;let u=Cy[s];if(u===void 0&&(u=new Float32Array(s),Cy[s]=u),t!==0){a.toArray(u,0);for(let c=1,d=0;c!==t;++c)d+=n,o[c].toArray(u,d)}return u}function In(o,t){if(o.length!==t.length)return!1;for(let n=0,a=o.length;n<a;n++)if(o[n]!==t[n])return!1;return!0}function Fn(o,t){for(let n=0,a=t.length;n<a;n++)o[n]=t[n]}function Od(o,t){let n=wy[t];n===void 0&&(n=new Int32Array(t),wy[t]=n);for(let a=0;a!==t;++a)n[a]=o.allocateTextureUnit();return n}function k2(o,t){const n=this.cache;n[0]!==t&&(o.uniform1f(this.addr,t),n[0]=t)}function X2(o,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(In(n,t))return;o.uniform2fv(this.addr,t),Fn(n,t)}}function q2(o,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(In(n,t))return;o.uniform3fv(this.addr,t),Fn(n,t)}}function W2(o,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(In(n,t))return;o.uniform4fv(this.addr,t),Fn(n,t)}}function Y2(o,t){const n=this.cache,a=t.elements;if(a===void 0){if(In(n,t))return;o.uniformMatrix2fv(this.addr,!1,t),Fn(n,t)}else{if(In(n,a))return;Uy.set(a),o.uniformMatrix2fv(this.addr,!1,Uy),Fn(n,a)}}function j2(o,t){const n=this.cache,a=t.elements;if(a===void 0){if(In(n,t))return;o.uniformMatrix3fv(this.addr,!1,t),Fn(n,t)}else{if(In(n,a))return;Dy.set(a),o.uniformMatrix3fv(this.addr,!1,Dy),Fn(n,a)}}function Z2(o,t){const n=this.cache,a=t.elements;if(a===void 0){if(In(n,t))return;o.uniformMatrix4fv(this.addr,!1,t),Fn(n,t)}else{if(In(n,a))return;Ny.set(a),o.uniformMatrix4fv(this.addr,!1,Ny),Fn(n,a)}}function K2(o,t){const n=this.cache;n[0]!==t&&(o.uniform1i(this.addr,t),n[0]=t)}function Q2(o,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(In(n,t))return;o.uniform2iv(this.addr,t),Fn(n,t)}}function J2(o,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(In(n,t))return;o.uniform3iv(this.addr,t),Fn(n,t)}}function $2(o,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(In(n,t))return;o.uniform4iv(this.addr,t),Fn(n,t)}}function tw(o,t){const n=this.cache;n[0]!==t&&(o.uniform1ui(this.addr,t),n[0]=t)}function ew(o,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(In(n,t))return;o.uniform2uiv(this.addr,t),Fn(n,t)}}function nw(o,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(In(n,t))return;o.uniform3uiv(this.addr,t),Fn(n,t)}}function iw(o,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(In(n,t))return;o.uniform4uiv(this.addr,t),Fn(n,t)}}function Pd(o){return o.version===0&&(o.compareFunction=BM,o.needsUpdate=!0),o}function aw(o,t,n){const a=this.cache,s=n.allocateTextureUnit();a[0]!==s&&(o.uniform1i(this.addr,s),a[0]=s);let u;this.type===o.SAMPLER_2D_SHADOW?u=Pd(iE):u=nE,n.setTexture2D(t||u,s)}function rw(o,t,n){const a=this.cache,s=n.allocateTextureUnit();a[0]!==s&&(o.uniform1i(this.addr,s),a[0]=s),n.setTexture3D(t||sE,s)}function sw(o,t,n){const a=this.cache,s=n.allocateTextureUnit();a[0]!==s&&(o.uniform1i(this.addr,s),a[0]=s);let u;this.type===o.SAMPLER_CUBE_SHADOW?u=Pd(aE):u=oE,n.setTextureCube(t||u,s)}function ow(o,t,n){const a=this.cache,s=n.allocateTextureUnit();a[0]!==s&&(o.uniform1i(this.addr,s),a[0]=s),n.setTexture2DArray(t||rE,s)}function lw(o){switch(o){case 5126:return k2;case 35664:return X2;case 35665:return q2;case 35666:return W2;case 35674:return Y2;case 35675:return j2;case 35676:return Z2;case 5124:case 35670:return K2;case 35667:case 35671:return Q2;case 35668:case 35672:return J2;case 35669:case 35673:return $2;case 5125:return tw;case 36294:return ew;case 36295:return nw;case 36296:return iw;case 35678:case 36198:case 36298:case 36306:case 35682:return aw;case 35679:case 36299:case 36307:return rw;case 35680:case 36300:case 36308:case 36293:return sw;case 36289:case 36303:case 36311:case 36292:return ow}}function uw(o,t){o.uniform1fv(this.addr,t)}function cw(o,t){const n=Dl(t,this.size,2);o.uniform2fv(this.addr,n)}function fw(o,t){const n=Dl(t,this.size,3);o.uniform3fv(this.addr,n)}function dw(o,t){const n=Dl(t,this.size,4);o.uniform4fv(this.addr,n)}function hw(o,t){const n=Dl(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,n)}function pw(o,t){const n=Dl(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,n)}function mw(o,t){const n=Dl(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,n)}function _w(o,t){o.uniform1iv(this.addr,t)}function gw(o,t){o.uniform2iv(this.addr,t)}function vw(o,t){o.uniform3iv(this.addr,t)}function xw(o,t){o.uniform4iv(this.addr,t)}function Sw(o,t){o.uniform1uiv(this.addr,t)}function yw(o,t){o.uniform2uiv(this.addr,t)}function Mw(o,t){o.uniform3uiv(this.addr,t)}function Ew(o,t){o.uniform4uiv(this.addr,t)}function Tw(o,t,n){const a=this.cache,s=t.length,u=Od(n,s);In(a,u)||(o.uniform1iv(this.addr,u),Fn(a,u));let c;this.type===o.SAMPLER_2D_SHADOW?c=Pd(iE):c=nE;for(let d=0;d!==s;++d)n.setTexture2D(t[d]||c,u[d])}function bw(o,t,n){const a=this.cache,s=t.length,u=Od(n,s);In(a,u)||(o.uniform1iv(this.addr,u),Fn(a,u));for(let c=0;c!==s;++c)n.setTexture3D(t[c]||sE,u[c])}function Aw(o,t,n){const a=this.cache,s=t.length,u=Od(n,s);In(a,u)||(o.uniform1iv(this.addr,u),Fn(a,u));let c;this.type===o.SAMPLER_CUBE_SHADOW?c=Pd(aE):c=oE;for(let d=0;d!==s;++d)n.setTextureCube(t[d]||c,u[d])}function Rw(o,t,n){const a=this.cache,s=t.length,u=Od(n,s);In(a,u)||(o.uniform1iv(this.addr,u),Fn(a,u));for(let c=0;c!==s;++c)n.setTexture2DArray(t[c]||rE,u[c])}function Cw(o){switch(o){case 5126:return uw;case 35664:return cw;case 35665:return fw;case 35666:return dw;case 35674:return hw;case 35675:return pw;case 35676:return mw;case 5124:case 35670:return _w;case 35667:case 35671:return gw;case 35668:case 35672:return vw;case 35669:case 35673:return xw;case 5125:return Sw;case 36294:return yw;case 36295:return Mw;case 36296:return Ew;case 35678:case 36198:case 36298:case 36306:case 35682:return Tw;case 35679:case 36299:case 36307:return bw;case 35680:case 36300:case 36308:case 36293:return Aw;case 36289:case 36303:case 36311:case 36292:return Rw}}class ww{constructor(t,n,a){this.id=t,this.addr=a,this.cache=[],this.type=n.type,this.setValue=lw(n.type)}}class Nw{constructor(t,n,a){this.id=t,this.addr=a,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=Cw(n.type)}}class Dw{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,a){const s=this.seq;for(let u=0,c=s.length;u!==c;++u){const d=s[u];d.setValue(t,n[d.id],a)}}}const Vm=/(\w+)(\])?(\[|\.)?/g;function Ly(o,t){o.seq.push(t),o.map[t.id]=t}function Uw(o,t,n){const a=o.name,s=a.length;for(Vm.lastIndex=0;;){const u=Vm.exec(a),c=Vm.lastIndex;let d=u[1];const p=u[2]==="]",m=u[3];if(p&&(d=d|0),m===void 0||m==="["&&c+2===s){Ly(n,m===void 0?new ww(d,o,t):new Nw(d,o,t));break}else{let g=n.map[d];g===void 0&&(g=new Dw(d),Ly(n,g)),n=g}}}class cd{constructor(t,n){this.seq=[],this.map={};const a=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let c=0;c<a;++c){const d=t.getActiveUniform(n,c),p=t.getUniformLocation(n,d.name);Uw(d,p,this)}const s=[],u=[];for(const c of this.seq)c.type===t.SAMPLER_2D_SHADOW||c.type===t.SAMPLER_CUBE_SHADOW||c.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(c):u.push(c);s.length>0&&(this.seq=s.concat(u))}setValue(t,n,a,s){const u=this.map[n];u!==void 0&&u.setValue(t,a,s)}setOptional(t,n,a){const s=n[a];s!==void 0&&this.setValue(t,a,s)}static upload(t,n,a,s){for(let u=0,c=n.length;u!==c;++u){const d=n[u],p=a[d.id];p.needsUpdate!==!1&&d.setValue(t,p.value,s)}}static seqWithValue(t,n){const a=[];for(let s=0,u=t.length;s!==u;++s){const c=t[s];c.id in n&&a.push(c)}return a}}function Oy(o,t,n){const a=o.createShader(t);return o.shaderSource(a,n),o.compileShader(a),a}const Lw=37297;let Ow=0;function Pw(o,t){const n=o.split(`
`),a=[],s=Math.max(t-6,0),u=Math.min(t+6,n.length);for(let c=s;c<u;c++){const d=c+1;a.push(`${d===t?">":" "} ${d}: ${n[c]}`)}return a.join(`
`)}const Py=new ve;function Iw(o){Oe._getMatrix(Py,Oe.workingColorSpace,o);const t=`mat3( ${Py.elements.map(n=>n.toFixed(4))} )`;switch(Oe.getTransfer(o)){case gd:return[t,"LinearTransferOETF"];case Je:return[t,"sRGBTransferOETF"];default:return pe("WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function Iy(o,t,n){const a=o.getShaderParameter(t,o.COMPILE_STATUS),u=(o.getShaderInfoLog(t)||"").trim();if(a&&u==="")return"";const c=/ERROR: 0:(\d+)/.exec(u);if(c){const d=parseInt(c[1]);return n.toUpperCase()+`

`+u+`

`+Pw(o.getShaderSource(t),d)}else return u}function Fw(o,t){const n=Iw(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const zw={[MM]:"Linear",[EM]:"Reinhard",[TM]:"Cineon",[bM]:"ACESFilmic",[RM]:"AgX",[CM]:"Neutral",[AM]:"Custom"};function Bw(o,t){const n=zw[t];return n===void 0?(pe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const ed=new ht;function Hw(){Oe.getLuminanceCoefficients(ed);const o=ed.x.toFixed(4),t=ed.y.toFixed(4),n=ed.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gw(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ou).join(`
`)}function Vw(o){const t=[];for(const n in o){const a=o[n];a!==!1&&t.push("#define "+n+" "+a)}return t.join(`
`)}function kw(o,t){const n={},a=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let s=0;s<a;s++){const u=o.getActiveAttrib(t,s),c=u.name;let d=1;u.type===o.FLOAT_MAT2&&(d=2),u.type===o.FLOAT_MAT3&&(d=3),u.type===o.FLOAT_MAT4&&(d=4),n[c]={type:u.type,location:o.getAttribLocation(t,c),locationSize:d}}return n}function Ou(o){return o!==""}function Fy(o,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function zy(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Xw=/^[ \t]*#include +<([\w\d./]+)>/gm;function V0(o){return o.replace(Xw,qw)}function qw(o,t){const n=Ee[t];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return V0(n)}const Ww=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function By(o){return o.replace(Ww,Yw)}function Yw(o,t,n,a){let s="";for(let u=parseInt(t);u<parseInt(n);u++)s+=a.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return s}function Hy(o){let t=`precision ${o.precision} float;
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
	`;return o.precision==="highp"?t+=`
#define HIGH_PRECISION`:o.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const jw={[ad]:"SHADOWMAP_TYPE_PCF",[Lu]:"SHADOWMAP_TYPE_VSM"};function Zw(o){return jw[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Kw={[Wu]:"ENVMAP_MODE_REFRACTION"};function Qw(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":Kw[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Jw={[yM]:"ENVMAP_BLENDING_MULTIPLY",[HA]:"ENVMAP_BLENDING_MIX",[GA]:"ENVMAP_BLENDING_ADD"};function $w(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":Jw[o.combine]||"ENVMAP_BLENDING_NONE"}function tN(o,t,n,a){const s=o.getContext(),u=n.defines;let c=n.vertexShader,d=n.fragmentShader;const p=Zw(n),m=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",_=Qw(n),g=$w(n),v=Gw(n),x=Vw(u),T=s.createProgram();let y,S,E=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x].filter(Ou).join(`
`),y.length>0&&(y+=`
`),S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x].filter(Ou).join(`
`),S.length>0&&(S+=`
`)):(y=[Hy(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+_:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ou).join(`
`),S=[Hy(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+m:"",n.envMap?"#define "+_:"",n.envMap?"#define "+g:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==_r?"#define TONE_MAPPING":"",n.toneMapping!==_r?Ee.tonemapping_pars_fragment:"",n.toneMapping!==_r?Bw("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ee.colorspace_pars_fragment,Fw("linearToOutputTexel",n.outputColorSpace),Hw(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ou).join(`
`)),c=V0(c),c=Fy(c,n),c=zy(c,n),d=V0(d),d=Fy(d,n),d=zy(d,n),c=By(c),d=By(d),n.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,y=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,S=["#define varying in",n.glslVersion===ny?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===ny?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const A=E+y+c,O=E+S+d,D=Oy(s,s.VERTEX_SHADER,A),L=Oy(s,s.FRAGMENT_SHADER,O);s.attachShader(T,D),s.attachShader(T,L),n.index0AttributeName!==void 0?s.bindAttribLocation(T,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(T,0,"position"),s.linkProgram(T);function P(z){if(o.debug.checkShaderErrors){const Y=s.getProgramInfoLog(T)||"",Q=s.getShaderInfoLog(D)||"",rt=s.getShaderInfoLog(L)||"",G=Y.trim(),tt=Q.trim(),k=rt.trim();let X=!0,lt=!0;if(s.getProgramParameter(T,s.LINK_STATUS)===!1)if(X=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(s,T,D,L);else{const et=Iy(s,D,"vertex"),ct=Iy(s,L,"fragment");qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(T,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+G+`
`+et+`
`+ct)}else G!==""?pe("WebGLProgram: Program Info Log:",G):(tt===""||k==="")&&(lt=!1);lt&&(z.diagnostics={runnable:X,programLog:G,vertexShader:{log:tt,prefix:y},fragmentShader:{log:k,prefix:S}})}s.deleteShader(D),s.deleteShader(L),b=new cd(s,T),C=kw(s,T)}let b;this.getUniforms=function(){return b===void 0&&P(this),b};let C;this.getAttributes=function(){return C===void 0&&P(this),C};let H=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=s.getProgramParameter(T,Lw)),H},this.destroy=function(){a.releaseStatesOfProgram(this),s.deleteProgram(T),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Ow++,this.cacheKey=t,this.usedTimes=1,this.program=T,this.vertexShader=D,this.fragmentShader=L,this}let eN=0;class nN{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,a){const s=this._getShaderCacheForMaterial(t);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const a of n)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let a=n.get(t);return a===void 0&&(a=new Set,n.set(t,a)),a}_getShaderStage(t){const n=this.shaderCache;let a=n.get(t);return a===void 0&&(a=new iN(t),n.set(t,a)),a}}class iN{constructor(t){this.id=eN++,this.code=t,this.usedTimes=0}}function aN(o){return o===no||o===pd||o===md}function rN(o,t,n,a,s,u){const c=new VM,d=new nN,p=new Set,m=[],_=new Map,g=a.logarithmicDepthBuffer,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return p.add(b),b===0?"uv":`uv${b}`}function T(b,C,H,z,Y,Q){const rt=z.fog,G=Y.geometry,tt=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?z.environment:null,k=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,X=t.get(b.envMap||tt,k),lt=v[b.type];let et=a.precision;b.precision!==null&&(et=a.getMaxPrecision(b.precision),et!==b.precision&&pe("WebGLProgram.getParameters:",b.precision,"not supported, using",et,"instead."));const ct=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,yt=ct!==void 0?ct.length:0;let Ht=0;G.morphAttributes.position!==void 0&&(Ht=1),G.morphAttributes.normal!==void 0&&(Ht=2),G.morphAttributes.color!==void 0&&(Ht=3);let ee,U,K,St;if(lt){const Xt=Ia[lt];ee=Xt.vertexShader,U=Xt.fragmentShader}else{ee=b.vertexShader,U=b.fragmentShader;const Xt=d.getVertexShaderStage(b),Ve=d.getFragmentShaderStage(b);d.update(b,Xt,Ve),K=Xt.id,St=Ve.id}const Et=o.getRenderTarget(),vt=o.state.buffers.depth.getReversed(),Nt=Y.isInstancedMesh===!0,$t=Y.isBatchedMesh===!0,Tt=!!b.map,kt=!!b.matcap,Me=!!X,xe=Me&&X.isPMREMTexture===!0,sn=!!b.aoMap,He=!!b.lightMap,Fe=!!b.bumpMap&&b.wireframe===!1,se=!!b.normalMap,Ct=!!b.displacementMap,Kt=!!b.emissiveMap,de=!!b.metalnessMap,Ae=!!b.roughnessMap,fe=b.anisotropy>0,j=b.clearcoat>0,oe=b.diffuseRoughness>0,Re=b.dispersion>0,Ce=b.retroreflectivity>0,Dt=b.iridescence>0,Ge=b.sheen>0,ne=b.transmission>0,re=fe&&!!b.anisotropyMap,F=j&&!!b.clearcoatMap,R=j&&!!b.clearcoatNormalMap,it=j&&!!b.clearcoatRoughnessMap,Rt=oe&&!!b.diffuseRoughnessMap,Mt=Dt&&!!b.iridescenceMap,Ot=Dt&&!!b.iridescenceThicknessMap,zt=Ge&&!!b.sheenColorMap,dt=Ge&&!!b.sheenRoughnessMap,_t=!!b.specularMap,Pt=!!b.specularColorMap,V=!!b.specularIntensityMap,mt=ne&&!!b.transmissionMap,pt=ne&&!!b.thicknessMap,It=!!b.gradientMap,wt=!!b.alphaMap,Ft=b.alphaTest>0,te=!!b.alphaHash,ae=!!b.extensions;let At=_r;b.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(At=o.toneMapping);const Yt=xe?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,me={shaderID:lt,shaderType:b.type,shaderName:b.name,vertexShader:ee,fragmentShader:U,defines:b.defines,customVertexShaderID:K,customFragmentShaderID:St,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:et,batching:$t,batchingColor:$t&&Y._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&Y.instanceColor!==null,instancingMorph:Nt&&Y.morphTexture!==null,outputColorSpace:Et===null?o.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:Oe.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Tt,matcap:kt,envMap:Me,envMapMode:Me&&X.mapping,envMapPMREM:xe,envMapMaxLod:xe?Yt.length-1:null,envMapSize:xe?Yt[0].width:null,aoMap:sn,lightMap:He,bumpMap:Fe,normalMap:se,displacementMap:Ct,emissiveMap:Kt,normalMapObjectSpace:se&&b.normalMapType===XA,normalMapTangentSpace:se&&b.normalMapType===ey,packedNormalMap:se&&b.normalMapType===ey&&aN(b.normalMap.format),metalnessMap:de,roughnessMap:Ae,anisotropy:fe,anisotropyMap:re,clearcoat:j,clearcoatMap:F,clearcoatNormalMap:R,clearcoatRoughnessMap:it,diffuseRoughness:oe,diffuseRoughnessMap:Rt,dispersion:Re,retroreflection:Ce,iridescence:Dt,iridescenceMap:Mt,iridescenceThicknessMap:Ot,sheen:Ge,sheenColorMap:zt,sheenRoughnessMap:dt,specularMap:_t,specularColorMap:Pt,specularIntensityMap:V,transmission:ne,transmissionMap:mt,thicknessMap:pt,gradientMap:It,opaque:b.transparent===!1&&b.blending===Bu&&b.alphaToCoverage===!1,alphaMap:wt,alphaTest:Ft,alphaHash:te,combine:b.combine,mapUv:Tt&&x(b.map.channel),aoMapUv:sn&&x(b.aoMap.channel),lightMapUv:He&&x(b.lightMap.channel),bumpMapUv:Fe&&x(b.bumpMap.channel),normalMapUv:se&&x(b.normalMap.channel),displacementMapUv:Ct&&x(b.displacementMap.channel),emissiveMapUv:Kt&&x(b.emissiveMap.channel),metalnessMapUv:de&&x(b.metalnessMap.channel),roughnessMapUv:Ae&&x(b.roughnessMap.channel),anisotropyMapUv:re&&x(b.anisotropyMap.channel),clearcoatMapUv:F&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:R&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&x(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Rt&&x(b.diffuseRoughnessMap.channel),iridescenceMapUv:Mt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ot&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:dt&&x(b.sheenRoughnessMap.channel),specularMapUv:_t&&x(b.specularMap.channel),specularColorMapUv:Pt&&x(b.specularColorMap.channel),specularIntensityMapUv:V&&x(b.specularIntensityMap.channel),transmissionMapUv:mt&&x(b.transmissionMap.channel),thicknessMapUv:pt&&x(b.thicknessMap.channel),alphaMapUv:wt&&x(b.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(se||fe),vertexNormals:!!G.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!G.attributes.uv&&(Tt||wt),fog:!!rt,useFog:b.fog===!0,fogExp2:!!rt&&rt.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||G.attributes.normal===void 0&&se===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:vt,skinning:Y.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Ht,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:Q.filter(Xt=>Xt.texture!==null).length,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:b.dithering,shadowMapEnabled:o.shadowMap.enabled&&H.length>0,shadowMapType:o.shadowMap.type,toneMapping:At,decodeVideoTexture:Tt&&b.map.isVideoTexture===!0&&Oe.getTransfer(b.map.colorSpace)===Je,decodeVideoTextureEmissive:Kt&&b.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(b.emissiveMap.colorSpace)===Je,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===pr,flipSided:b.side===vi,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ae&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&b.extensions.multiDraw===!0||$t)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return me.vertexUv1s=p.has(1),me.vertexUv2s=p.has(2),me.vertexUv3s=p.has(3),p.clear(),me}function y(b){const C=[];if(b.shaderID?C.push(b.shaderID):(C.push(b.customVertexShaderID),C.push(b.customFragmentShaderID)),b.defines!==void 0)for(const H in b.defines)C.push(H),C.push(b.defines[H]);return b.isRawShaderMaterial===!1&&(S(C,b),E(C,b),C.push(o.outputColorSpace)),C.push(b.customProgramCacheKey),C.join()}function S(b,C){b.push(C.precision),b.push(C.outputColorSpace),b.push(C.envMapMode),b.push(C.envMapPMREM),b.push(C.envMapMaxLod),b.push(C.envMapSize),b.push(C.mapUv),b.push(C.alphaMapUv),b.push(C.lightMapUv),b.push(C.aoMapUv),b.push(C.bumpMapUv),b.push(C.normalMapUv),b.push(C.displacementMapUv),b.push(C.emissiveMapUv),b.push(C.metalnessMapUv),b.push(C.roughnessMapUv),b.push(C.anisotropyMapUv),b.push(C.clearcoatMapUv),b.push(C.clearcoatNormalMapUv),b.push(C.clearcoatRoughnessMapUv),b.push(C.diffuseRoughnessMapUv),b.push(C.iridescenceMapUv),b.push(C.iridescenceThicknessMapUv),b.push(C.sheenColorMapUv),b.push(C.sheenRoughnessMapUv),b.push(C.specularMapUv),b.push(C.specularColorMapUv),b.push(C.specularIntensityMapUv),b.push(C.transmissionMapUv),b.push(C.thicknessMapUv),b.push(C.combine),b.push(C.fogExp2),b.push(C.sizeAttenuation),b.push(C.morphTargetsCount),b.push(C.numSunLights),b.push(C.numDirLights),b.push(C.numPointLights),b.push(C.numSpotLights),b.push(C.numSpotLightMaps),b.push(C.numHemiLights),b.push(C.numRectAreaLights),b.push(C.numSunLightShadows),b.push(C.numDirLightShadows),b.push(C.numPointLightShadows),b.push(C.numSpotLightShadows),b.push(C.numSpotLightShadowsWithMaps),b.push(C.numLightProbes),b.push(C.numLightProbeGrids),b.push(C.shadowMapType),b.push(C.toneMapping),b.push(C.numClippingPlanes),b.push(C.numClipIntersection),b.push(C.depthPacking)}function E(b,C){c.disableAll(),C.instancing&&c.enable(0),C.instancingColor&&c.enable(1),C.instancingMorph&&c.enable(2),C.matcap&&c.enable(3),C.envMap&&c.enable(4),C.normalMapObjectSpace&&c.enable(5),C.normalMapTangentSpace&&c.enable(6),C.clearcoat&&c.enable(7),C.iridescence&&c.enable(8),C.alphaTest&&c.enable(9),C.vertexColors&&c.enable(10),C.vertexAlphas&&c.enable(11),C.vertexUv1s&&c.enable(12),C.vertexUv2s&&c.enable(13),C.vertexUv3s&&c.enable(14),C.vertexTangents&&c.enable(15),C.anisotropy&&c.enable(16),C.alphaHash&&c.enable(17),C.batching&&c.enable(18),C.dispersion&&c.enable(19),C.retroreflection&&c.enable(24),C.diffuseRoughness&&c.enable(25),C.batchingColor&&c.enable(20),C.gradientMap&&c.enable(21),C.packedNormalMap&&c.enable(22),C.vertexNormals&&c.enable(23),b.push(c.mask),c.disableAll(),C.fog&&c.enable(0),C.useFog&&c.enable(1),C.flatShading&&c.enable(2),C.logarithmicDepthBuffer&&c.enable(3),C.reversedDepthBuffer&&c.enable(4),C.skinning&&c.enable(5),C.morphTargets&&c.enable(6),C.morphNormals&&c.enable(7),C.morphColors&&c.enable(8),C.premultipliedAlpha&&c.enable(9),C.shadowMapEnabled&&c.enable(10),C.doubleSided&&c.enable(11),C.flipSided&&c.enable(12),C.useDepthPacking&&c.enable(13),C.dithering&&c.enable(14),C.transmission&&c.enable(15),C.sheen&&c.enable(16),C.opaque&&c.enable(17),C.pointsUvs&&c.enable(18),C.decodeVideoTexture&&c.enable(19),C.decodeVideoTextureEmissive&&c.enable(20),C.alphaToCoverage&&c.enable(21),C.numLightProbeGrids>0&&c.enable(22),C.hasPositionAttribute&&c.enable(23),b.push(c.mask)}function A(b){const C=v[b.type];let H;if(C){const z=Ia[C];H=UR.clone(z.uniforms)}else H=b.uniforms;return H}function O(b,C){let H=_.get(C);return H!==void 0?++H.usedTimes:(H=new tN(o,C,b,s),m.push(H),_.set(C,H)),H}function D(b){if(--b.usedTimes===0){const C=m.indexOf(b);m[C]=m[m.length-1],m.pop(),_.delete(b.cacheKey),b.destroy()}}function L(b){d.remove(b)}function P(){d.dispose()}return{getParameters:T,getProgramCacheKey:y,getUniforms:A,acquireProgram:O,releaseProgram:D,releaseShaderCache:L,programs:m,dispose:P}}function sN(){let o=new WeakMap;function t(c){return o.has(c)}function n(c){let d=o.get(c);return d===void 0&&(d={},o.set(c,d)),d}function a(c){o.delete(c)}function s(c,d,p){o.get(c)[d]=p}function u(){o=new WeakMap}return{has:t,get:n,remove:a,update:s,dispose:u}}function oN(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.materialVariant!==t.materialVariant?o.materialVariant-t.materialVariant:o.z!==t.z?o.z-t.z:o.id-t.id}function Gy(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function Vy(){const o=[];let t=0;const n=[],a=[],s=[];function u(){t=0,n.length=0,a.length=0,s.length=0}function c(v){let x=0;return v.isInstancedMesh&&(x+=2),v.isSkinnedMesh&&(x+=1),x}function d(v,x,T,y,S,E){let A=o[t];return A===void 0?(A={id:v.id,object:v,geometry:x,material:T,materialVariant:c(v),groupOrder:y,renderOrder:v.renderOrder,z:S,group:E},o[t]=A):(A.id=v.id,A.object=v,A.geometry=x,A.material=T,A.materialVariant=c(v),A.groupOrder=y,A.renderOrder=v.renderOrder,A.z=S,A.group=E),t++,A}function p(v,x,T,y,S,E,A){A.reversedDepth===!0&&(S=-S);const O=d(v,x,T,y,S,E);T.transmission>0?a.push(O):T.transparent===!0?s.push(O):n.push(O)}function m(v,x,T,y,S,E){const A=d(v,x,T,y,S,E);T.transmission>0?a.unshift(A):T.transparent===!0?s.unshift(A):n.unshift(A)}function _(v,x){n.length>1&&n.sort(v||oN),a.length>1&&a.sort(x||Gy),s.length>1&&s.sort(x||Gy)}function g(){for(let v=t,x=o.length;v<x;v++){const T=o[v];if(T.id===null)break;T.id=null,T.object=null,T.geometry=null,T.material=null,T.group=null}}return{opaque:n,transmissive:a,transparent:s,init:u,push:p,unshift:m,finish:g,sort:_}}function lN(){let o=new WeakMap;function t(a,s){const u=o.get(a);let c;return u===void 0?(c=new Vy,o.set(a,[c])):s>=u.length?(c=new Vy,u.push(c)):c=u[s],c}function n(){o=new WeakMap}return{get:t,dispose:n}}function uN(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new ht,color:new We};break;case"SpotLight":n={position:new ht,direction:new ht,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new ht,color:new We,distance:0,decay:0};break;case"HemisphereLight":n={direction:new ht,skyColor:new We,groundColor:new We};break;case"RectAreaLight":n={color:new We,position:new ht,halfWidth:new ht,halfHeight:new ht};break}return o[t.id]=n,n}}}function cN(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=n,n}}}let fN=0;function dN(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function hN(o){const t=new uN,n=cN(),a={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)a.probe.push(new ht);const s=new ht,u=new bn,c=new bn;function d(m){let _=0,g=0,v=0;for(let Q=0;Q<9;Q++)a.probe[Q].set(0,0,0);let x=0,T=0,y=0,S=0,E=0,A=0,O=0,D=0,L=0,P=0,b=0,C=0,H=0,z=0;m.sort(dN);for(let Q=0,rt=m.length;Q<rt;Q++){const G=m[Q],tt=G.color,k=G.intensity,X=G.distance;let lt=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===no?lt=G.shadow.map.texture:lt=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)_+=tt.r*k,g+=tt.g*k,v+=tt.b*k;else if(G.isLightProbe){for(let et=0;et<9;et++)a.probe[et].addScaledVector(G.sh.coefficients[et],k);z++}else if(G.isSunLight){const et=t.get(G);if(et.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const ct=G.shadow,yt=n.get(G);yt.shadowIntensity=ct.intensity,yt.shadowBias=ct.bias,yt.shadowNormalBias=ct.normalBias,yt.shadowRadius=ct.radius,yt.shadowMapSize.copy(ct.mapSize).multiply(ct.getFrameExtents()),a.sunShadow[T]=yt,a.sunShadowMap[T]=lt;const Ht=ct.getViewportCount();for(let ee=0;ee<Ht;ee++)a.sunShadowMatrix[y+ee]=ct.getMatrix(ee),a.sunShadowCascade[y+ee]=ct._cascadeData[ee];y+=Ht,T++}a.sun[x]=et,x++}else if(G.isDirectionalLight){const et=t.get(G);if(et.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const ct=G.shadow,yt=n.get(G);yt.shadowIntensity=ct.intensity,yt.shadowBias=ct.bias,yt.shadowNormalBias=ct.normalBias,yt.shadowRadius=ct.radius,yt.shadowMapSize=ct.mapSize,a.directionalShadow[S]=yt,a.directionalShadowMap[S]=lt,a.directionalShadowMatrix[S]=G.shadow.matrix,L++}a.directional[S]=et,S++}else if(G.isSpotLight){const et=t.get(G);et.position.setFromMatrixPosition(G.matrixWorld),et.color.copy(tt).multiplyScalar(k),et.distance=X,et.coneCos=Math.cos(G.angle),et.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),et.decay=G.decay,a.spot[A]=et;const ct=G.shadow;if(G.map&&(a.spotLightMap[C]=G.map,C++,ct.updateMatrices(G),G.castShadow&&H++),a.spotLightMatrix[A]=ct.matrix,G.castShadow){const yt=n.get(G);yt.shadowIntensity=ct.intensity,yt.shadowBias=ct.bias,yt.shadowNormalBias=ct.normalBias,yt.shadowRadius=ct.radius,yt.shadowMapSize=ct.mapSize,a.spotShadow[A]=yt,a.spotShadowMap[A]=lt,b++}A++}else if(G.isRectAreaLight){const et=t.get(G);et.color.copy(tt).multiplyScalar(k),et.halfWidth.set(G.width*.5,0,0),et.halfHeight.set(0,G.height*.5,0),a.rectArea[O]=et,O++}else if(G.isPointLight){const et=t.get(G);if(et.color.copy(G.color).multiplyScalar(G.intensity),et.distance=G.distance,et.decay=G.decay,G.castShadow){const ct=G.shadow,yt=n.get(G);yt.shadowIntensity=ct.intensity,yt.shadowBias=ct.bias,yt.shadowNormalBias=ct.normalBias,yt.shadowRadius=ct.radius,yt.shadowMapSize=ct.mapSize,yt.shadowCameraNear=ct.camera.near,yt.shadowCameraFar=ct.camera.far,a.pointShadow[E]=yt,a.pointShadowMap[E]=lt,a.pointShadowMatrix[E]=G.shadow.matrix,P++}a.point[E]=et,E++}else if(G.isHemisphereLight){const et=t.get(G);et.skyColor.copy(G.color).multiplyScalar(k),et.groundColor.copy(G.groundColor).multiplyScalar(k),a.hemi[D]=et,D++}}O>0&&(o.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=qt.LTC_FLOAT_1,a.rectAreaLTC2=qt.LTC_FLOAT_2):(a.rectAreaLTC1=qt.LTC_HALF_1,a.rectAreaLTC2=qt.LTC_HALF_2)),a.ambient[0]=_,a.ambient[1]=g,a.ambient[2]=v;const Y=a.hash;(Y.sunLength!==x||Y.directionalLength!==S||Y.pointLength!==E||Y.spotLength!==A||Y.rectAreaLength!==O||Y.hemiLength!==D||Y.numSunShadows!==T||Y.numDirectionalShadows!==L||Y.numPointShadows!==P||Y.numSpotShadows!==b||Y.numSpotMaps!==C||Y.numLightProbes!==z)&&(a.sun.length=x,a.directional.length=S,a.spot.length=A,a.rectArea.length=O,a.point.length=E,a.hemi.length=D,a.sunShadow.length=T,a.sunShadowMap.length=T,a.sunShadowMatrix.length=y,a.sunShadowCascade.length=y,a.directionalShadow.length=L,a.directionalShadowMap.length=L,a.directionalShadowMatrix.length=L,a.pointShadow.length=P,a.pointShadowMap.length=P,a.pointShadowMatrix.length=P,a.spotShadow.length=b,a.spotShadowMap.length=b,a.spotLightMatrix.length=b+C-H,a.spotLightMap.length=C,a.numSpotLightShadowsWithMaps=H,a.numLightProbes=z,Y.sunLength=x,Y.directionalLength=S,Y.pointLength=E,Y.spotLength=A,Y.rectAreaLength=O,Y.hemiLength=D,Y.numSunShadows=T,Y.numDirectionalShadows=L,Y.numPointShadows=P,Y.numSpotShadows=b,Y.numSpotMaps=C,Y.numLightProbes=z,a.version=fN++)}function p(m,_){let g=0,v=0,x=0,T=0,y=0,S=0;const E=_.matrixWorldInverse;for(let A=0,O=m.length;A<O;A++){const D=m[A];if(D.isSunLight){const L=a.sun[g];L.direction.setFromMatrixPosition(D.matrixWorld),L.direction.transformDirection(E),g++}else if(D.isDirectionalLight){const L=a.directional[v];L.direction.setFromMatrixPosition(D.matrixWorld),s.setFromMatrixPosition(D.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(E),v++}else if(D.isSpotLight){const L=a.spot[T];L.position.setFromMatrixPosition(D.matrixWorld),L.position.applyMatrix4(E),L.direction.setFromMatrixPosition(D.matrixWorld),s.setFromMatrixPosition(D.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(E),T++}else if(D.isRectAreaLight){const L=a.rectArea[y];L.position.setFromMatrixPosition(D.matrixWorld),L.position.applyMatrix4(E),c.identity(),u.copy(D.matrixWorld),u.premultiply(E),c.extractRotation(u),L.halfWidth.set(D.width*.5,0,0),L.halfHeight.set(0,D.height*.5,0),L.halfWidth.applyMatrix4(c),L.halfHeight.applyMatrix4(c),y++}else if(D.isPointLight){const L=a.point[x];L.position.setFromMatrixPosition(D.matrixWorld),L.position.applyMatrix4(E),x++}else if(D.isHemisphereLight){const L=a.hemi[S];L.direction.setFromMatrixPosition(D.matrixWorld),L.direction.transformDirection(E),S++}}}return{setup:d,setupView:p,state:a}}function ky(o){const t=new hN(o),n=[],a=[],s=[];function u(g){_.camera=g,n.length=0,a.length=0,s.length=0}function c(g){g.isLightProbeGrid?s.push(g):n.push(g)}function d(g){a.push(g)}function p(){t.setup(n),s.sort((g,v)=>g.priority-v.priority||g.id-v.id)}function m(g){t.setupView(n,g)}const _={lightsArray:n,shadowsArray:a,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:u,state:_,setupLights:p,setupLightsView:m,pushLight:c,pushShadow:d}}function pN(o){let t=new WeakMap;function n(s,u=0){const c=t.get(s);let d;return c===void 0?(d=new ky(o),t.set(s,[d])):u>=c.length?(d=new ky(o),c.push(d)):d=c[u],d}function a(){t=new WeakMap}return{get:n,dispose:a}}const mN=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_N=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,gN=[new ht(1,0,0),new ht(-1,0,0),new ht(0,1,0),new ht(0,-1,0),new ht(0,0,1),new ht(0,0,-1)],vN=[new ht(0,-1,0),new ht(0,-1,0),new ht(0,0,1),new ht(0,0,-1),new ht(0,-1,0),new ht(0,-1,0)],Xy=new bn,Du=new ht,km=new ht;function xN(o,t,n){let a=new Sd;const s=new $e,u=new $e,c=new Un,d=new IR,p=new FR,m={},_=n.maxTextureSize,g={[eo]:vi,[vi]:eo,[pr]:pr},v=new hs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:mN,fragmentShader:_N}),x=v.clone();x.defines.HORIZONTAL_PASS=1;const T=new ro;T.setAttribute("position",new Ks(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new ds(T,v),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ad;let E=this.type;this.render=function(P,b,C){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||P.length===0)return;this.type===yA&&(pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ad);const H=o.getRenderTarget(),z=o.getActiveCubeFace(),Y=o.getActiveMipmapLevel(),Q=o.state;Q.setBlending(ml),Q.buffers.depth.getReversed()===!0?Q.buffers.color.setClear(0,0,0,0):Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);const rt=E!==this.type;rt&&b.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(tt=>tt.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,tt=P.length;G<tt;G++){const k=P[G],X=k.shadow;if(X===void 0){pe("WebGLShadowMap:",k,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const lt=X.getFrameExtents();s.multiply(lt),u.copy(X.mapSize),(s.x>_||s.y>_)&&(s.x>_&&(u.x=Math.floor(_/lt.x),s.x=u.x*lt.x,X.mapSize.x=u.x),s.y>_&&(u.y=Math.floor(_/lt.y),s.y=u.y*lt.y,X.mapSize.y=u.y));const et=o.state.buffers.depth.getReversed();if(X.camera._reversedDepth=et,X.map===null||rt===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Lu){if(k.isPointLight){pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Va(s.x,s.y,{format:no,type:Xa,minFilter:gi,magFilter:gi,generateMipmaps:!1}),X.map.texture.name=k.name+".shadowMap",X.map.depthTexture=new Ml(s.x,s.y,Ba),X.map.depthTexture.name=k.name+".shadowMapDepth",X.map.depthTexture.format=fs,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Qn,X.map.depthTexture.magFilter=Qn}else k.isPointLight?(X.map=new g_(s.x),X.map.depthTexture=new YM(s.x,ka)):(X.map=new Va(s.x,s.y),X.map.depthTexture=new Ml(s.x,s.y,ka)),X.map.depthTexture.name=k.name+".shadowMap",X.map.depthTexture.format=fs,this.type===ad?(X.map.depthTexture.compareFunction=et?zM:FM,X.map.depthTexture.minFilter=gi,X.map.depthTexture.magFilter=gi):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Qn,X.map.depthTexture.magFilter=Qn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);const ct=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();k.isPointLight!==!0&&X.updateMatrices(k,C);const yt=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:C.layers;for(let Ht=0;Ht<ct;Ht++){const ee=X.getCamera(Ht);if(k.isPointLight){const U=X.camera,K=X.matrix,St=k.distance||U.far;St!==U.far&&(U.far=St,U.updateProjectionMatrix()),Du.setFromMatrixPosition(k.matrixWorld),U.position.copy(Du),km.copy(U.position),km.add(gN[Ht]),U.up.copy(vN[Ht]),U.lookAt(km),U.updateMatrixWorld(),K.makeTranslation(-Du.x,-Du.y,-Du.z),Xy.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Xy,U.coordinateSystem,U.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)o.setRenderTarget(X.map,Ht),o.clear();else{Ht===0&&(o.setRenderTarget(X.map),o.clear());const U=X.getViewport(Ht);c.set(u.x*U.x,u.y*U.y,u.x*U.z,u.y*U.w),Q.viewport(c)}a=X.getFrustum(Ht),D(b,C,ee,k,yt,this.type)}X.isPointLightShadow!==!0&&this.type===Lu&&A(X,C),X.needsUpdate=!1}E=this.type,S.needsUpdate=!1,o.setRenderTarget(H,z,Y)};function A(P,b){const C=t.update(y);v.defines.VSM_SAMPLES!==P.blurSamples&&(v.defines.VSM_SAMPLES=P.blurSamples,x.defines.VSM_SAMPLES=P.blurSamples,v.needsUpdate=!0,x.needsUpdate=!0),P.mapPass===null?P.mapPass=new Va(s.x,s.y,{format:no,type:Xa}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),v.uniforms.shadow_pass.value=P.map.depthTexture,v.uniforms.resolution.value.set(P.map.width,P.map.height),v.uniforms.radius.value=P.radius,o.setRenderTarget(P.mapPass),o.clear(),o.renderBufferDirect(b,null,C,v,y,null),x.uniforms.shadow_pass.value=P.mapPass.texture,x.uniforms.resolution.value.set(P.map.width,P.map.height),x.uniforms.radius.value=P.radius,o.setRenderTarget(P.map),o.clear(),o.renderBufferDirect(b,null,C,x,y,null)}function O(P,b,C,H){let z=null;const Y=C.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(Y!==void 0)z=Y;else if(z=C.isPointLight===!0?p:d,o.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){const Q=z.uuid,rt=b.uuid;let G=m[Q];G===void 0&&(G={},m[Q]=G);let tt=G[rt];tt===void 0&&(tt=z.clone(),G[rt]=tt,b.addEventListener("dispose",L)),z=tt}if(z.visible=b.visible,z.wireframe=b.wireframe,H===Lu?z.side=b.shadowSide!==null?b.shadowSide:b.side:z.side=b.shadowSide!==null?b.shadowSide:g[b.side],z.alphaMap=b.alphaMap,z.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,z.map=b.map,z.clipShadows=b.clipShadows,z.clippingPlanes=b.clippingPlanes,z.clipIntersection=b.clipIntersection,z.displacementMap=b.displacementMap,z.displacementScale=b.displacementScale,z.displacementBias=b.displacementBias,z.wireframeLinewidth=b.wireframeLinewidth,z.linewidth=b.linewidth,C.isPointLight===!0&&z.isMeshDistanceMaterial===!0){const Q=o.properties.get(z);Q.light=C}return z}function D(P,b,C,H,z,Y){if(P.visible===!1)return;if(P.layers.test(z)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&Y===Lu)&&(!P.frustumCulled||P.intersectsFrustum(a))){P.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,P.matrixWorld);const G=t.update(P),tt=P.material;if(Array.isArray(tt)){const k=G.groups;for(let X=0,lt=k.length;X<lt;X++){const et=k[X],ct=tt[et.materialIndex];if(ct&&ct.visible){const yt=O(P,ct,H,Y);P.onBeforeShadow(o,P,b,C,G,yt,et),o.renderBufferDirect(C,null,G,yt,P,et),P.onAfterShadow(o,P,b,C,G,yt,et)}}}else if(tt.visible){const k=O(P,tt,H,Y);P.onBeforeShadow(o,P,b,C,G,k,null),o.renderBufferDirect(C,null,G,k,P,null),P.onAfterShadow(o,P,b,C,G,k,null)}}const rt=P.children;for(let G=0,tt=rt.length;G<tt;G++)D(rt[G],b,C,H,z,Y)}function L(P){P.target.removeEventListener("dispose",L);for(const C in m){const H=m[C],z=P.target.uuid;z in H&&(H[z].dispose(),delete H[z])}}}function SN(o,t){function n(){let V=!1;const mt=new Un;let pt=null;const It=new Un(0,0,0,0);return{setMask:function(wt){pt!==wt&&!V&&(o.colorMask(wt,wt,wt,wt),pt=wt)},setLocked:function(wt){V=wt},setClear:function(wt,Ft,te,ae,At){At===!0&&(wt*=ae,Ft*=ae,te*=ae),mt.set(wt,Ft,te,ae),It.equals(mt)===!1&&(o.clearColor(wt,Ft,te,ae),It.copy(mt))},reset:function(){V=!1,pt=null,It.set(-1,0,0,0)}}}function a(){let V=!1,mt=!1,pt=null,It=null,wt=null;return{setReversed:function(Ft){if(mt!==Ft){const te=t.get("EXT_clip_control");Ft?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),mt=Ft;const ae=wt;wt=null,this.setClear(ae)}},getReversed:function(){return mt},setTest:function(Ft){Ft?vt(o.DEPTH_TEST):Nt(o.DEPTH_TEST)},setMask:function(Ft){pt!==Ft&&!V&&(o.depthMask(Ft),pt=Ft)},setFunc:function(Ft){if(mt&&(Ft=eR[Ft]),It!==Ft){switch(Ft){case e0:o.depthFunc(o.NEVER);break;case n0:o.depthFunc(o.ALWAYS);break;case i0:o.depthFunc(o.LESS);break;case qu:o.depthFunc(o.LEQUAL);break;case a0:o.depthFunc(o.EQUAL);break;case r0:o.depthFunc(o.GEQUAL);break;case s0:o.depthFunc(o.GREATER);break;case o0:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}It=Ft}},setLocked:function(Ft){V=Ft},setClear:function(Ft){wt!==Ft&&(wt=Ft,mt&&(Ft=1-Ft),o.clearDepth(Ft))},reset:function(){V=!1,pt=null,It=null,wt=null,mt=!1}}}function s(){let V=!1,mt=null,pt=null,It=null,wt=null,Ft=null,te=null,ae=null,At=null;return{setTest:function(Yt){V||(Yt?vt(o.STENCIL_TEST):Nt(o.STENCIL_TEST))},setMask:function(Yt){mt!==Yt&&!V&&(o.stencilMask(Yt),mt=Yt)},setFunc:function(Yt,me,Xt){(pt!==Yt||It!==me||wt!==Xt)&&(o.stencilFunc(Yt,me,Xt),pt=Yt,It=me,wt=Xt)},setOp:function(Yt,me,Xt){(Ft!==Yt||te!==me||ae!==Xt)&&(o.stencilOp(Yt,me,Xt),Ft=Yt,te=me,ae=Xt)},setLocked:function(Yt){V=Yt},setClear:function(Yt){At!==Yt&&(o.clearStencil(Yt),At=Yt)},reset:function(){V=!1,mt=null,pt=null,It=null,wt=null,Ft=null,te=null,ae=null,At=null}}}const u=new n,c=new a,d=new s;let p={};const m=new WeakMap;let _={},g={},v={},x=new WeakMap,T=[],y=null,S=!1,E=null,A=null,O=null,D=null,L=null,P=null,b=null,C=new We(0,0,0),H=0,z=!1,Y=null,Q=null,rt=null,G=null,tt=null;const k=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,lt=0;const et=o.getParameter(o.VERSION);et.indexOf("WebGL")!==-1?(lt=parseFloat(/^WebGL (\d)/.exec(et)[1]),X=lt>=1):et.indexOf("OpenGL ES")!==-1&&(lt=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),X=lt>=2);let ct=null,yt={};const Ht=o.getParameter(o.SCISSOR_BOX),ee=o.getParameter(o.VIEWPORT),U=new Un().fromArray(Ht),K=new Un().fromArray(ee);function St(V,mt,pt,It){const wt=new Uint8Array(4),Ft=o.createTexture();o.bindTexture(V,Ft),o.texParameteri(V,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(V,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let te=0;te<pt;te++)V===o.TEXTURE_3D||V===o.TEXTURE_2D_ARRAY?o.texImage3D(mt,0,o.RGBA,1,1,It,0,o.RGBA,o.UNSIGNED_BYTE,wt):o.texImage2D(mt+te,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,wt);return Ft}const Et={};Et[o.TEXTURE_2D]=St(o.TEXTURE_2D,o.TEXTURE_2D,1),Et[o.TEXTURE_CUBE_MAP]=St(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[o.TEXTURE_2D_ARRAY]=St(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Et[o.TEXTURE_3D]=St(o.TEXTURE_3D,o.TEXTURE_3D,1,1),u.setClear(0,0,0,1),c.setClear(1),d.setClear(0),vt(o.DEPTH_TEST),c.setFunc(qu),Fe(!1),se(QS),vt(o.CULL_FACE),sn(ml);function vt(V){_[V]!==!0&&(o.enable(V),_[V]=!0)}function Nt(V){_[V]!==!1&&(o.disable(V),_[V]=!1)}function $t(V,mt){return v[V]!==mt?(o.bindFramebuffer(V,mt),v[V]=mt,V===o.DRAW_FRAMEBUFFER&&(v[o.FRAMEBUFFER]=mt),V===o.FRAMEBUFFER&&(v[o.DRAW_FRAMEBUFFER]=mt),!0):!1}function Tt(V,mt){let pt=T,It=!1;if(V){pt=x.get(mt),pt===void 0&&(pt=[],x.set(mt,pt));const wt=V.textures;if(pt.length!==wt.length||pt[0]!==o.COLOR_ATTACHMENT0){for(let Ft=0,te=wt.length;Ft<te;Ft++)pt[Ft]=o.COLOR_ATTACHMENT0+Ft;pt.length=wt.length,It=!0}}else pt[0]!==o.BACK&&(pt[0]=o.BACK,It=!0);It&&o.drawBuffers(pt)}function kt(V){return y!==V?(o.useProgram(V),y=V,!0):!1}const Me={[fl]:o.FUNC_ADD,[EA]:o.FUNC_SUBTRACT,[TA]:o.FUNC_REVERSE_SUBTRACT};Me[bA]=o.MIN,Me[AA]=o.MAX;const xe={[RA]:o.ZERO,[CA]:o.ONE,[wA]:o.SRC_COLOR,[xM]:o.SRC_ALPHA,[PA]:o.SRC_ALPHA_SATURATE,[LA]:o.DST_COLOR,[DA]:o.DST_ALPHA,[NA]:o.ONE_MINUS_SRC_COLOR,[SM]:o.ONE_MINUS_SRC_ALPHA,[OA]:o.ONE_MINUS_DST_COLOR,[UA]:o.ONE_MINUS_DST_ALPHA,[IA]:o.CONSTANT_COLOR,[FA]:o.ONE_MINUS_CONSTANT_COLOR,[zA]:o.CONSTANT_ALPHA,[BA]:o.ONE_MINUS_CONSTANT_ALPHA};function sn(V,mt,pt,It,wt,Ft,te,ae,At,Yt){if(V===ml){S===!0&&(Nt(o.BLEND),S=!1);return}if(S===!1&&(vt(o.BLEND),S=!0),V!==MA){if(V!==E||Yt!==z){if((A!==fl||L!==fl)&&(o.blendEquation(o.FUNC_ADD),A=fl,L=fl),Yt)switch(V){case Bu:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case JS:o.blendFunc(o.ONE,o.ONE);break;case $S:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case ty:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:qe("WebGLState: Invalid blending: ",V);break}else switch(V){case Bu:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case JS:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case $S:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ty:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",V);break}O=null,D=null,P=null,b=null,C.set(0,0,0),H=0,E=V,z=Yt}return}wt=wt||mt,Ft=Ft||pt,te=te||It,(mt!==A||wt!==L)&&(o.blendEquationSeparate(Me[mt],Me[wt]),A=mt,L=wt),(pt!==O||It!==D||Ft!==P||te!==b)&&(o.blendFuncSeparate(xe[pt],xe[It],xe[Ft],xe[te]),O=pt,D=It,P=Ft,b=te),(ae.equals(C)===!1||At!==H)&&(o.blendColor(ae.r,ae.g,ae.b,At),C.copy(ae),H=At),E=V,z=!1}function He(V,mt){V.side===pr?Nt(o.CULL_FACE):vt(o.CULL_FACE);let pt=V.side===vi;mt&&(pt=!pt),Fe(pt),V.blending===Bu&&V.transparent===!1?sn(ml):sn(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),c.setFunc(V.depthFunc),c.setTest(V.depthTest),c.setMask(V.depthWrite),u.setMask(V.colorWrite);const It=V.stencilWrite;d.setTest(It),It&&(d.setMask(V.stencilWriteMask),d.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),d.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Kt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?vt(o.SAMPLE_ALPHA_TO_COVERAGE):Nt(o.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(V){Y!==V&&(V?o.frontFace(o.CW):o.frontFace(o.CCW),Y=V)}function se(V){V!==xA?(vt(o.CULL_FACE),V!==Q&&(V===QS?o.cullFace(o.BACK):V===SA?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Nt(o.CULL_FACE),Q=V}function Ct(V){V!==rt&&(X&&o.lineWidth(V),rt=V)}function Kt(V,mt,pt){V?(vt(o.POLYGON_OFFSET_FILL),(G!==mt||tt!==pt)&&(G=mt,tt=pt,c.getReversed()&&(mt=-mt,pt=-pt),o.polygonOffset(mt,pt))):Nt(o.POLYGON_OFFSET_FILL)}function de(V){V?vt(o.SCISSOR_TEST):Nt(o.SCISSOR_TEST)}function Ae(V){V===void 0&&(V=o.TEXTURE0+k-1),ct!==V&&(o.activeTexture(V),ct=V)}function fe(V,mt,pt){pt===void 0&&(ct===null?pt=o.TEXTURE0+k-1:pt=ct);let It=yt[pt];It===void 0&&(It={type:void 0,texture:void 0},yt[pt]=It),(It.type!==V||It.texture!==mt)&&(ct!==pt&&(o.activeTexture(pt),ct=pt),o.bindTexture(V,mt||Et[V]),It.type=V,It.texture=mt)}function j(){const V=yt[ct];V!==void 0&&V.type!==void 0&&(o.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function oe(){try{o.compressedTexImage2D(...arguments)}catch(V){qe("WebGLState:",V)}}function Re(){try{o.compressedTexImage3D(...arguments)}catch(V){qe("WebGLState:",V)}}function Ce(){try{o.texSubImage2D(...arguments)}catch(V){qe("WebGLState:",V)}}function Dt(){try{o.texSubImage3D(...arguments)}catch(V){qe("WebGLState:",V)}}function Ge(){try{o.compressedTexSubImage2D(...arguments)}catch(V){qe("WebGLState:",V)}}function ne(){try{o.compressedTexSubImage3D(...arguments)}catch(V){qe("WebGLState:",V)}}function re(){try{o.texStorage2D(...arguments)}catch(V){qe("WebGLState:",V)}}function F(){try{o.texStorage3D(...arguments)}catch(V){qe("WebGLState:",V)}}function R(){try{o.texImage2D(...arguments)}catch(V){qe("WebGLState:",V)}}function it(){try{o.texImage3D(...arguments)}catch(V){qe("WebGLState:",V)}}function Rt(V){return g[V]!==void 0?g[V]:o.getParameter(V)}function Mt(V,mt){g[V]!==mt&&(o.pixelStorei(V,mt),g[V]=mt)}function Ot(V){U.equals(V)===!1&&(o.scissor(V.x,V.y,V.z,V.w),U.copy(V))}function zt(V){K.equals(V)===!1&&(o.viewport(V.x,V.y,V.z,V.w),K.copy(V))}function dt(V,mt){let pt=m.get(mt);pt===void 0&&(pt=new WeakMap,m.set(mt,pt));let It=pt.get(V);It===void 0&&(It=o.getUniformBlockIndex(mt,V.name),o.uniformBlockBinding(mt,It,It),pt.set(V,It))}function _t(V,mt,pt){const wt=m.get(mt).get(V);p[wt]!==pt&&(o.bindBufferBase(o.UNIFORM_BUFFER,wt,pt),p[wt]=pt)}function Pt(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),c.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),_={},g={},ct=null,yt={},v={},p={},x=new WeakMap,T=[],y=null,S=!1,E=null,A=null,O=null,D=null,L=null,P=null,b=null,C=new We(0,0,0),H=0,z=!1,Y=null,Q=null,rt=null,G=null,tt=null,U.set(0,0,o.canvas.width,o.canvas.height),K.set(0,0,o.canvas.width,o.canvas.height),u.reset(),c.reset(),d.reset()}return{buffers:{color:u,depth:c,stencil:d},enable:vt,disable:Nt,bindFramebuffer:$t,drawBuffers:Tt,useProgram:kt,setBlending:sn,setMaterial:He,setFlipSided:Fe,setCullFace:se,setLineWidth:Ct,setPolygonOffset:Kt,setScissorTest:de,activeTexture:Ae,bindTexture:fe,unbindTexture:j,compressedTexImage2D:oe,compressedTexImage3D:Re,texImage2D:R,texImage3D:it,pixelStorei:Mt,getParameter:Rt,updateUBOMapping:dt,uniformBlockBinding:_t,texStorage2D:re,texStorage3D:F,texSubImage2D:Ce,texSubImage3D:Dt,compressedTexSubImage2D:Ge,compressedTexSubImage3D:ne,scissor:Ot,viewport:zt,reset:Pt}}function yN(o,t,n,a,s,u,c){const d=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new $e,_=new WeakMap,g=new Set;let v;const x=new WeakMap,T=new Set,y=new FinalizationRegistry(F=>T.delete(F));let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(F,R){return S?new OffscreenCanvas(F,R):xd("canvas")}function A(F,R,it){let Rt=1;const Mt=re(F);if((Mt.width>it||Mt.height>it)&&(Rt=it/Math.max(Mt.width,Mt.height)),Rt<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const Ot=Math.floor(Rt*Mt.width),zt=Math.floor(Rt*Mt.height);v===void 0&&(v=E(Ot,zt));const dt=R?E(Ot,zt):v;return dt.width=Ot,dt.height=zt,dt.getContext("2d").drawImage(F,0,0,Ot,zt),pe("WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+Ot+"x"+zt+")."),dt}else return"data"in F&&pe("WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),F;return F}function O(F){return F.generateMipmaps}function D(F){o.generateMipmap(F)}function L(F){return F.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?o.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function P(F,R,it,Rt,Mt,Ot=!1){if(F!==null){if(o[F]!==void 0)return o[F];pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let zt;Rt&&(zt=t.get("EXT_texture_norm16"),zt||pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let dt=R;if(R===o.RED&&(it===o.FLOAT&&(dt=o.R32F),it===o.HALF_FLOAT&&(dt=o.R16F),it===o.UNSIGNED_BYTE&&(dt=o.R8),it===o.UNSIGNED_SHORT&&zt&&(dt=zt.R16_EXT),it===o.SHORT&&zt&&(dt=zt.R16_SNORM_EXT)),R===o.RED_INTEGER&&(it===o.UNSIGNED_BYTE&&(dt=o.R8UI),it===o.UNSIGNED_SHORT&&(dt=o.R16UI),it===o.UNSIGNED_INT&&(dt=o.R32UI),it===o.BYTE&&(dt=o.R8I),it===o.SHORT&&(dt=o.R16I),it===o.INT&&(dt=o.R32I)),R===o.RG&&(it===o.FLOAT&&(dt=o.RG32F),it===o.HALF_FLOAT&&(dt=o.RG16F),it===o.UNSIGNED_BYTE&&(dt=o.RG8),it===o.UNSIGNED_SHORT&&zt&&(dt=zt.RG16_EXT),it===o.SHORT&&zt&&(dt=zt.RG16_SNORM_EXT)),R===o.RG_INTEGER&&(it===o.UNSIGNED_BYTE&&(dt=o.RG8UI),it===o.UNSIGNED_SHORT&&(dt=o.RG16UI),it===o.UNSIGNED_INT&&(dt=o.RG32UI),it===o.BYTE&&(dt=o.RG8I),it===o.SHORT&&(dt=o.RG16I),it===o.INT&&(dt=o.RG32I)),R===o.RGB_INTEGER&&(it===o.UNSIGNED_BYTE&&(dt=o.RGB8UI),it===o.UNSIGNED_SHORT&&(dt=o.RGB16UI),it===o.UNSIGNED_INT&&(dt=o.RGB32UI),it===o.BYTE&&(dt=o.RGB8I),it===o.SHORT&&(dt=o.RGB16I),it===o.INT&&(dt=o.RGB32I)),R===o.RGBA_INTEGER&&(it===o.UNSIGNED_BYTE&&(dt=o.RGBA8UI),it===o.UNSIGNED_SHORT&&(dt=o.RGBA16UI),it===o.UNSIGNED_INT&&(dt=o.RGBA32UI),it===o.BYTE&&(dt=o.RGBA8I),it===o.SHORT&&(dt=o.RGBA16I),it===o.INT&&(dt=o.RGBA32I)),R===o.RGB&&(it===o.UNSIGNED_SHORT&&zt&&(dt=zt.RGB16_EXT),it===o.SHORT&&zt&&(dt=zt.RGB16_SNORM_EXT),it===o.UNSIGNED_INT_5_9_9_9_REV&&(dt=o.RGB9_E5),it===o.UNSIGNED_INT_10F_11F_11F_REV&&(dt=o.R11F_G11F_B10F)),R===o.RGBA){const _t=Ot?gd:Oe.getTransfer(Mt);it===o.FLOAT&&(dt=o.RGBA32F),it===o.HALF_FLOAT&&(dt=o.RGBA16F),it===o.UNSIGNED_BYTE&&(dt=_t===Je?o.SRGB8_ALPHA8:o.RGBA8),it===o.UNSIGNED_SHORT&&zt&&(dt=zt.RGBA16_EXT),it===o.SHORT&&zt&&(dt=zt.RGBA16_SNORM_EXT),it===o.UNSIGNED_SHORT_4_4_4_4&&(dt=o.RGBA4),it===o.UNSIGNED_SHORT_5_5_5_1&&(dt=o.RGB5_A1)}return(dt===o.R16F||dt===o.R32F||dt===o.RG16F||dt===o.RG32F||dt===o.RGBA16F||dt===o.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function b(F,R){let it;return F?R===null||R===ka||R===yl?it=o.DEPTH24_STENCIL8:R===Ba?it=o.DEPTH32F_STENCIL8:R===Yu&&(it=o.DEPTH24_STENCIL8,pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ka||R===yl?it=o.DEPTH_COMPONENT24:R===Ba?it=o.DEPTH_COMPONENT32F:R===Yu&&(it=o.DEPTH_COMPONENT16),it}function C(F,R){return O(F)===!0||F.isFramebufferTexture&&F.minFilter!==Qn&&F.minFilter!==gi?Math.log2(Math.max(R.width,R.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?R.mipmaps.length:1}function H(F){const R=new WeakRef(F);a.get(F).__ref=R,T.add(R),y.register(F,R,R)}function z(F){const R=a.get(F).__ref;R!==void 0&&(T.delete(R),y.unregister(R))}function Y(F){rt(F.target)}function Q(F){G(F.target)}function rt(F){F.removeEventListener("dispose",Y),z(F),k(F),F.isVideoTexture&&_.delete(F),F.isHTMLTexture&&g.delete(F)}function G(F){F.removeEventListener("dispose",Q),z(F),lt(F)}function tt(){for(const F of T){const R=F.deref();R!==void 0&&(R.isRenderTarget===!0?G(R):rt(R))}T.clear(),g.clear()}function k(F){const R=a.get(F);if(R.__webglInit===void 0)return;const it=F.source,Rt=x.get(it);if(Rt){const Mt=Rt[R.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&X(F),Object.keys(Rt).length===0&&x.delete(it)}a.remove(F)}function X(F){const R=a.get(F);o.deleteTexture(R.__webglTexture);const it=F.source,Rt=x.get(it);delete Rt[R.__cacheKey],c.memory.textures--}function lt(F){const R=a.get(F);R.__depthDisposeCallback&&R.__depthDisposeCallback();const it=F.depthTexture;if(it&&it.renderTarget===F&&rt(it),F.isWebGLCubeRenderTarget)for(let Mt=0;Mt<6;Mt++){if(Array.isArray(R.__webglFramebuffer[Mt]))for(let Ot=0;Ot<R.__webglFramebuffer[Mt].length;Ot++)o.deleteFramebuffer(R.__webglFramebuffer[Mt][Ot]);else o.deleteFramebuffer(R.__webglFramebuffer[Mt]);R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer[Mt])}else{if(Array.isArray(R.__webglFramebuffer))for(let Mt=0;Mt<R.__webglFramebuffer.length;Mt++)o.deleteFramebuffer(R.__webglFramebuffer[Mt]);else o.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&o.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let Mt=0;Mt<R.__webglColorRenderbuffer.length;Mt++)R.__webglColorRenderbuffer[Mt]&&o.deleteRenderbuffer(R.__webglColorRenderbuffer[Mt]);R.__webglDepthRenderbuffer&&o.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const Rt=F.textures;for(let Mt=0,Ot=Rt.length;Mt<Ot;Mt++){const zt=a.get(Rt[Mt]);zt.__webglTexture&&(o.deleteTexture(zt.__webglTexture),c.memory.textures--),a.remove(Rt[Mt])}a.remove(F)}let et=0;function ct(){et=0}function yt(){return et}function Ht(F){et=F}function ee(){const F=et;return F>=s.maxTextures&&pe("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),et+=1,F}function U(F){const R=[];return R.push(F.wrapS),R.push(F.wrapT),R.push(F.wrapR||0),R.push(F.magFilter),R.push(F.minFilter),R.push(F.anisotropy),R.push(F.internalFormat),R.push(F.format),R.push(F.type),R.push(F.generateMipmaps),R.push(F.mipmapsAutoUpdate),R.push(F.premultiplyAlpha),R.push(F.flipY),R.push(F.unpackAlignment),R.push(F.colorSpace),R.join()}function K(F,R){const it=a.get(F);if(F.isVideoTexture&&Ge(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&it.__version!==F.version){const Rt=F.image;if(Rt===null)pe("WebGLRenderer: Texture marked for update but no image data found.");else if(Rt.complete===!1)pe("WebGLRenderer: Texture marked for update but image is incomplete");else{He(it,F,R);return}}else F.isExternalTexture&&(it.__webglTexture=F.sourceTexture?F.sourceTexture:null);n.bindTexture(o.TEXTURE_2D,it.__webglTexture,o.TEXTURE0+R)}function St(F,R){const it=a.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&it.__version!==F.version){He(it,F,R);return}else F.isExternalTexture&&(it.__webglTexture=F.sourceTexture?F.sourceTexture:null);n.bindTexture(o.TEXTURE_2D_ARRAY,it.__webglTexture,o.TEXTURE0+R)}function Et(F,R){const it=a.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&it.__version!==F.version){He(it,F,R);return}n.bindTexture(o.TEXTURE_3D,it.__webglTexture,o.TEXTURE0+R)}function vt(F,R){const it=a.get(F);if(F.version>0&&it.__version!==F.version){Fe(it,F,R);return}n.bindTexture(o.TEXTURE_CUBE_MAP,it.__webglTexture,o.TEXTURE0+R)}const Nt={[l0]:o.REPEAT,[mr]:o.CLAMP_TO_EDGE,[u0]:o.MIRRORED_REPEAT},$t={[Qn]:o.NEAREST,[VA]:o.NEAREST_MIPMAP_NEAREST,[Lf]:o.NEAREST_MIPMAP_LINEAR,[gi]:o.LINEAR,[vm]:o.LINEAR_MIPMAP_NEAREST,[is]:o.LINEAR_MIPMAP_LINEAR},Tt={[WA]:o.NEVER,[BM]:o.ALWAYS,[YA]:o.LESS,[FM]:o.LEQUAL,[jA]:o.EQUAL,[zM]:o.GEQUAL,[ZA]:o.GREATER,[KA]:o.NOTEQUAL};function kt(F,R){if(R.type===Ba&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===gi||R.magFilter===vm||R.magFilter===Lf||R.magFilter===is||R.minFilter===gi||R.minFilter===vm||R.minFilter===Lf||R.minFilter===is)&&pe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(F,o.TEXTURE_WRAP_S,Nt[R.wrapS]),o.texParameteri(F,o.TEXTURE_WRAP_T,Nt[R.wrapT]),(F===o.TEXTURE_3D||F===o.TEXTURE_2D_ARRAY)&&o.texParameteri(F,o.TEXTURE_WRAP_R,Nt[R.wrapR]),o.texParameteri(F,o.TEXTURE_MAG_FILTER,$t[R.magFilter]),o.texParameteri(F,o.TEXTURE_MIN_FILTER,$t[R.minFilter]),R.compareFunction&&(o.texParameteri(F,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(F,o.TEXTURE_COMPARE_FUNC,Tt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Qn||R.minFilter!==Lf&&R.minFilter!==is||R.type===Ba&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||a.get(R).__currentAnisotropy){const it=t.get("EXT_texture_filter_anisotropic");o.texParameterf(F,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),a.get(R).__currentAnisotropy=R.anisotropy}}}function Me(F,R){let it=!1;F.__webglInit===void 0&&(F.__webglInit=!0,R.addEventListener("dispose",Y),H(R));const Rt=R.source;let Mt=x.get(Rt);Mt===void 0&&(Mt={},x.set(Rt,Mt));const Ot=U(R);if(Ot!==F.__cacheKey){Mt[Ot]===void 0&&(Mt[Ot]={texture:o.createTexture(),usedTimes:0},c.memory.textures++,it=!0),Mt[Ot].usedTimes++;const zt=Mt[F.__cacheKey];zt!==void 0&&(Mt[F.__cacheKey].usedTimes--,zt.usedTimes===0&&X(R)),F.__cacheKey=Ot,F.__webglTexture=Mt[Ot].texture}return it}function xe(F,R,it){return Math.floor(Math.floor(F/it)/R)}function sn(F,R,it,Rt){const Ot=F.updateRanges;if(Ot.length===0)n.texSubImage2D(o.TEXTURE_2D,0,0,0,R.width,R.height,it,Rt,R.data);else{Ot.sort((V,mt)=>V.start-mt.start);let zt=0;for(let V=1;V<Ot.length;V++){const mt=Ot[zt],pt=Ot[V],It=mt.start+mt.count,wt=xe(pt.start,R.width,4),Ft=xe(mt.start,R.width,4);pt.start<=It+1&&wt===Ft&&xe(pt.start+pt.count-1,R.width,4)===wt?mt.count=Math.max(mt.count,pt.start+pt.count-mt.start):(++zt,Ot[zt]=pt)}Ot.length=zt+1;const dt=n.getParameter(o.UNPACK_ROW_LENGTH),_t=n.getParameter(o.UNPACK_SKIP_PIXELS),Pt=n.getParameter(o.UNPACK_SKIP_ROWS);n.pixelStorei(o.UNPACK_ROW_LENGTH,R.width);for(let V=0,mt=Ot.length;V<mt;V++){const pt=Ot[V],It=Math.floor(pt.start/4),wt=Math.ceil(pt.count/4),Ft=It%R.width,te=Math.floor(It/R.width),ae=wt,At=1;n.pixelStorei(o.UNPACK_SKIP_PIXELS,Ft),n.pixelStorei(o.UNPACK_SKIP_ROWS,te),n.texSubImage2D(o.TEXTURE_2D,0,Ft,te,ae,At,it,Rt,R.data)}F.clearUpdateRanges(),n.pixelStorei(o.UNPACK_ROW_LENGTH,dt),n.pixelStorei(o.UNPACK_SKIP_PIXELS,_t),n.pixelStorei(o.UNPACK_SKIP_ROWS,Pt)}}function He(F,R,it){let Rt=o.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Rt=o.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Rt=o.TEXTURE_3D);const Mt=Me(F,R),Ot=R.source;n.bindTexture(Rt,F.__webglTexture,o.TEXTURE0+it);const zt=a.get(Ot);if(Ot.version!==zt.__version||Mt===!0){if(n.activeTexture(o.TEXTURE0+it),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){const At=Oe.getPrimaries(Oe.workingColorSpace),Yt=R.colorSpace===ns?null:Oe.getPrimaries(R.colorSpace),me=R.colorSpace===ns||At===Yt?o.NONE:o.BROWSER_DEFAULT_WEBGL;n.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,me)}n.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment);let _t=A(R.image,!1,s.maxTextureSize);_t=ne(R,_t);const Pt=u.convert(R.format,R.colorSpace),V=u.convert(R.type);let mt=P(R.internalFormat,Pt,V,R.normalized,R.colorSpace,R.isVideoTexture);kt(Rt,R);let pt;const It=R.mipmaps,wt=R.isVideoTexture!==!0,Ft=zt.__version===void 0||Mt===!0,te=Ot.dataReady,ae=C(R,_t);if(R.isDepthTexture)mt=b(R.format===as,R.type),Ft&&(wt?n.texStorage2D(o.TEXTURE_2D,1,mt,_t.width,_t.height):n.texImage2D(o.TEXTURE_2D,0,mt,_t.width,_t.height,0,Pt,V,null));else if(R.isDataTexture)if(It.length>0){wt&&Ft&&n.texStorage2D(o.TEXTURE_2D,ae,mt,It[0].width,It[0].height);for(let At=0,Yt=It.length;At<Yt;At++)pt=It[At],wt?te&&n.texSubImage2D(o.TEXTURE_2D,At,0,0,pt.width,pt.height,Pt,V,pt.data):n.texImage2D(o.TEXTURE_2D,At,mt,pt.width,pt.height,0,Pt,V,pt.data);R.generateMipmaps=!1}else wt?(Ft&&n.texStorage2D(o.TEXTURE_2D,ae,mt,_t.width,_t.height),te&&sn(R,_t,Pt,V)):n.texImage2D(o.TEXTURE_2D,0,mt,_t.width,_t.height,0,Pt,V,_t.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){wt&&Ft&&n.texStorage3D(o.TEXTURE_2D_ARRAY,ae,mt,It[0].width,It[0].height,_t.depth);for(let At=0,Yt=It.length;At<Yt;At++)if(pt=It[At],R.format!==Ha)if(Pt!==null)if(wt){if(te)if(R.layerUpdates.size>0){const me=Ey(pt.width,pt.height,R.format,R.type);for(const Xt of R.layerUpdates){const Ve=pt.data.subarray(Xt*me/pt.data.BYTES_PER_ELEMENT,(Xt+1)*me/pt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,At,0,0,Xt,pt.width,pt.height,1,Pt,Ve)}}else n.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,At,0,0,0,pt.width,pt.height,_t.depth,Pt,pt.data)}else n.compressedTexImage3D(o.TEXTURE_2D_ARRAY,At,mt,pt.width,pt.height,_t.depth,0,pt.data,0,0);else pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else wt?te&&n.texSubImage3D(o.TEXTURE_2D_ARRAY,At,0,0,0,pt.width,pt.height,_t.depth,Pt,V,pt.data):n.texImage3D(o.TEXTURE_2D_ARRAY,At,mt,pt.width,pt.height,_t.depth,0,Pt,V,pt.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{wt&&Ft&&n.texStorage2D(o.TEXTURE_2D,ae,mt,It[0].width,It[0].height);for(let At=0,Yt=It.length;At<Yt;At++)pt=It[At],R.format!==Ha?Pt!==null?wt?te&&n.compressedTexSubImage2D(o.TEXTURE_2D,At,0,0,pt.width,pt.height,Pt,pt.data):n.compressedTexImage2D(o.TEXTURE_2D,At,mt,pt.width,pt.height,0,pt.data):pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):wt?te&&n.texSubImage2D(o.TEXTURE_2D,At,0,0,pt.width,pt.height,Pt,V,pt.data):n.texImage2D(o.TEXTURE_2D,At,mt,pt.width,pt.height,0,Pt,V,pt.data)}else if(R.isDataArrayTexture)if(wt){if(Ft&&n.texStorage3D(o.TEXTURE_2D_ARRAY,ae,mt,_t.width,_t.height,_t.depth),te)if(R.layerUpdates.size>0){const At=Ey(_t.width,_t.height,R.format,R.type);for(const Yt of R.layerUpdates){const me=_t.data.subarray(Yt*At/_t.data.BYTES_PER_ELEMENT,(Yt+1)*At/_t.data.BYTES_PER_ELEMENT);n.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Yt,_t.width,_t.height,1,Pt,V,me)}R.clearLayerUpdates()}else n.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,Pt,V,_t.data)}else n.texImage3D(o.TEXTURE_2D_ARRAY,0,mt,_t.width,_t.height,_t.depth,0,Pt,V,_t.data);else if(R.isData3DTexture)wt?(Ft&&n.texStorage3D(o.TEXTURE_3D,ae,mt,_t.width,_t.height,_t.depth),te&&n.texSubImage3D(o.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,Pt,V,_t.data)):n.texImage3D(o.TEXTURE_3D,0,mt,_t.width,_t.height,_t.depth,0,Pt,V,_t.data);else if(R.isFramebufferTexture){if(Ft)if(wt)n.texStorage2D(o.TEXTURE_2D,ae,mt,_t.width,_t.height);else{let At=_t.width,Yt=_t.height;for(let me=0;me<ae;me++)n.texImage2D(o.TEXTURE_2D,me,mt,At,Yt,0,Pt,V,null),At>>=1,Yt>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in o){const At=o.canvas;if(At.hasAttribute("layoutsubtree")||At.setAttribute("layoutsubtree","true"),_t.parentNode!==At){At.appendChild(_t),g.add(R),At.onpaint=Yt=>{const me=Yt.changedElements;for(const Xt of g)me.includes(Xt.image)&&(Xt.needsUpdate=!0)},At.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,_t);else{const me=o.RGBA,Xt=o.RGBA,Ve=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,0,me,Xt,Ve,_t)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(It.length>0){if(wt&&Ft){const At=re(It[0]);n.texStorage2D(o.TEXTURE_2D,ae,mt,At.width,At.height)}for(let At=0,Yt=It.length;At<Yt;At++)pt=It[At],wt?te&&n.texSubImage2D(o.TEXTURE_2D,At,0,0,Pt,V,pt):n.texImage2D(o.TEXTURE_2D,At,mt,Pt,V,pt);R.generateMipmaps=!1}else if(wt){if(Ft){const At=re(_t);n.texStorage2D(o.TEXTURE_2D,ae,mt,At.width,At.height)}te&&n.texSubImage2D(o.TEXTURE_2D,0,0,0,Pt,V,_t)}else n.texImage2D(o.TEXTURE_2D,0,mt,Pt,V,_t);O(R)&&R.mipmapsAutoUpdate===!0&&D(Rt),zt.__version=Ot.version,R.onUpdate&&R.onUpdate(R)}F.__version=R.version}function Fe(F,R,it){if(R.image.length!==6)return;const Rt=Me(F,R),Mt=R.source;n.bindTexture(o.TEXTURE_CUBE_MAP,F.__webglTexture,o.TEXTURE0+it);const Ot=a.get(Mt);if(Mt.version!==Ot.__version||Rt===!0){n.activeTexture(o.TEXTURE0+it);const zt=Oe.getPrimaries(Oe.workingColorSpace),dt=R.colorSpace===ns?null:Oe.getPrimaries(R.colorSpace),_t=R.colorSpace===ns||zt===dt?o.NONE:o.BROWSER_DEFAULT_WEBGL;n.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);const Pt=R.isCompressedTexture||R.image[0].isCompressedTexture,V=R.image[0]&&R.image[0].isDataTexture,mt=[];for(let Xt=0;Xt<6;Xt++)!Pt&&!V?mt[Xt]=A(R.image[Xt],!0,s.maxCubemapSize):mt[Xt]=V?R.image[Xt].image:R.image[Xt],mt[Xt]=ne(R,mt[Xt]);const pt=mt[0],It=u.convert(R.format,R.colorSpace),wt=u.convert(R.type);let Ft=P(R.internalFormat,It,wt,R.normalized,R.colorSpace);const te=R.isVideoTexture!==!0,ae=Ot.__version===void 0||Rt===!0,At=Mt.dataReady;let Yt=C(R,pt);kt(o.TEXTURE_CUBE_MAP,R);let me;if(R.isDepthTexture){if(Ft=b(R.format===as,R.type),ae)if(te)n.texStorage2D(o.TEXTURE_CUBE_MAP,1,Ft,pt.width,pt.height);else for(let Xt=0;Xt<6;Xt++)n.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,Ft,pt.width,pt.height,0,It,wt,null)}else if(Pt){te&&ae&&n.texStorage2D(o.TEXTURE_CUBE_MAP,Yt,Ft,pt.width,pt.height);for(let Xt=0;Xt<6;Xt++){me=mt[Xt].mipmaps;for(let Ve=0;Ve<me.length;Ve++){const dn=me[Ve];R.format!==Ha?It!==null?te?At&&n.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Ve,0,0,dn.width,dn.height,It,dn.data):n.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Ve,Ft,dn.width,dn.height,0,dn.data):pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):te?At&&n.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Ve,0,0,dn.width,dn.height,It,wt,dn.data):n.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Ve,Ft,dn.width,dn.height,0,It,wt,dn.data)}}}else{if(me=R.mipmaps,te&&ae){me.length>0&&Yt++;const Xt=re(mt[0]);n.texStorage2D(o.TEXTURE_CUBE_MAP,Yt,Ft,Xt.width,Xt.height)}for(let Xt=0;Xt<6;Xt++)if(V){te?At&&n.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,0,0,mt[Xt].width,mt[Xt].height,It,wt,mt[Xt].data):n.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,Ft,mt[Xt].width,mt[Xt].height,0,It,wt,mt[Xt].data);for(let Ve=0;Ve<me.length;Ve++){const Ti=me[Ve].image[Xt].image;te?At&&n.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Ve+1,0,0,Ti.width,Ti.height,It,wt,Ti.data):n.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Ve+1,Ft,Ti.width,Ti.height,0,It,wt,Ti.data)}}else{te?At&&n.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,0,0,It,wt,mt[Xt]):n.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,Ft,It,wt,mt[Xt]);for(let Ve=0;Ve<me.length;Ve++){const dn=me[Ve];te?At&&n.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Ve+1,0,0,It,wt,dn.image[Xt]):n.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Ve+1,Ft,It,wt,dn.image[Xt])}}}O(R)&&R.mipmapsAutoUpdate===!0&&D(o.TEXTURE_CUBE_MAP),Ot.__version=Mt.version,R.onUpdate&&R.onUpdate(R)}F.__version=R.version}function se(F,R,it,Rt,Mt,Ot){const zt=u.convert(it.format,it.colorSpace),dt=u.convert(it.type),_t=P(it.internalFormat,zt,dt,it.normalized,it.colorSpace),Pt=a.get(R),V=a.get(it);if(V.__renderTarget=R,!Pt.__hasExternalTextures){const mt=Math.max(1,R.width>>Ot),pt=Math.max(1,R.height>>Ot);Mt===o.TEXTURE_3D||Mt===o.TEXTURE_2D_ARRAY?n.texImage3D(Mt,Ot,_t,mt,pt,R.depth,0,zt,dt,null):n.texImage2D(Mt,Ot,_t,mt,pt,0,zt,dt,null)}n.bindFramebuffer(o.FRAMEBUFFER,F),Dt(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Rt,Mt,V.__webglTexture,0,Ce(R)):(Mt===o.TEXTURE_2D||Mt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,Rt,Mt,V.__webglTexture,Ot),n.bindFramebuffer(o.FRAMEBUFFER,null)}function Ct(F,R,it){if(o.bindRenderbuffer(o.RENDERBUFFER,F),R.depthBuffer){const Rt=R.depthTexture,Mt=Rt&&Rt.isDepthTexture?Rt.type:null,Ot=b(R.stencilBuffer,Mt),zt=R.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;Dt(R)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ce(R),Ot,R.width,R.height):it?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ce(R),Ot,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,Ot,R.width,R.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,zt,o.RENDERBUFFER,F)}else{const Rt=R.textures;for(let Mt=0;Mt<Rt.length;Mt++){const Ot=Rt[Mt],zt=u.convert(Ot.format,Ot.colorSpace),dt=u.convert(Ot.type),_t=P(Ot.internalFormat,zt,dt,Ot.normalized,Ot.colorSpace);Dt(R)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ce(R),_t,R.width,R.height):it?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ce(R),_t,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,_t,R.width,R.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Kt(F,R,it){const Rt=R.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(o.FRAMEBUFFER,F),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Mt=a.get(R.depthTexture);Mt.__renderTarget=R;const Ot=Rt?R.depthTexture.image[0]:R.depthTexture.image;(!Mt.__webglTexture||Ot.width!==R.width||Ot.height!==R.height)&&(Ot.width=R.width,Ot.height=R.height,R.depthTexture.needsUpdate=!0),Rt?vt(R.depthTexture,0):K(R.depthTexture,0);const zt=Mt.__webglTexture,dt=Ce(R),_t=Rt?o.TEXTURE_CUBE_MAP_POSITIVE_X+it:o.TEXTURE_2D,Pt=R.depthTexture.format===as?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(R.depthTexture.format===fs)Dt(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Pt,_t,zt,0,dt):o.framebufferTexture2D(o.FRAMEBUFFER,Pt,_t,zt,0);else if(R.depthTexture.format===as)Dt(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Pt,_t,zt,0,dt):o.framebufferTexture2D(o.FRAMEBUFFER,Pt,_t,zt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de(F){const R=a.get(F),it=F.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==F.depthTexture){const Rt=F.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Rt){const Mt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Rt.removeEventListener("dispose",Mt)};Rt.addEventListener("dispose",Mt),R.__depthDisposeCallback=Mt}R.__boundDepthTexture=Rt}if(F.depthTexture&&!R.__autoAllocateDepthBuffer)if(it)for(let Rt=0;Rt<6;Rt++)Kt(R.__webglFramebuffer[Rt],F,Rt);else F.texture.mipmaps.length>0?Kt(R.__webglFramebuffer[0],F,0):Kt(R.__webglFramebuffer,F,0);else if(it){R.__webglDepthbuffer=[];for(let Rt=0;Rt<6;Rt++)if(n.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer[Rt]),R.__webglDepthbuffer[Rt]===void 0)R.__webglDepthbuffer[Rt]=o.createRenderbuffer(),Ct(R.__webglDepthbuffer[Rt],F,!1);else{const Mt=F.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ot=R.__webglDepthbuffer[Rt];o.bindRenderbuffer(o.RENDERBUFFER,Ot),o.framebufferRenderbuffer(o.FRAMEBUFFER,Mt,o.RENDERBUFFER,Ot)}}else if(F.texture.mipmaps.length>0?n.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer[0]):n.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=o.createRenderbuffer(),Ct(R.__webglDepthbuffer,F,!1);else{const Mt=F.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ot=R.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Ot),o.framebufferRenderbuffer(o.FRAMEBUFFER,Mt,o.RENDERBUFFER,Ot)}n.bindFramebuffer(o.FRAMEBUFFER,null)}function Ae(F,R,it){const Rt=a.get(F);R!==void 0&&se(Rt.__webglFramebuffer,F,F.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),it!==void 0&&de(F)}function fe(F){const R=F.texture,it=a.get(F),Rt=a.get(R);F.addEventListener("dispose",Q),H(F);const Mt=F.textures,Ot=F.isWebGLCubeRenderTarget===!0,zt=Mt.length>1;if(zt||(Rt.__webglTexture===void 0&&(Rt.__webglTexture=o.createTexture()),Rt.__version=R.version,c.memory.textures++),Ot){it.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(R.mipmaps.length>0){it.__webglFramebuffer[dt]=[];for(let _t=0;_t<R.mipmaps.length;_t++)it.__webglFramebuffer[dt][_t]=o.createFramebuffer()}else it.__webglFramebuffer[dt]=o.createFramebuffer()}else{if(R.mipmaps.length>0){it.__webglFramebuffer=[];for(let dt=0;dt<R.mipmaps.length;dt++)it.__webglFramebuffer[dt]=o.createFramebuffer()}else it.__webglFramebuffer=o.createFramebuffer();if(zt)for(let dt=0,_t=Mt.length;dt<_t;dt++){const Pt=a.get(Mt[dt]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=o.createTexture(),c.memory.textures++)}if(F.samples>0&&Dt(F)===!1){it.__webglMultisampledFramebuffer=o.createFramebuffer(),it.__webglColorRenderbuffer=[],n.bindFramebuffer(o.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let dt=0;dt<Mt.length;dt++){const _t=Mt[dt];it.__webglColorRenderbuffer[dt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,it.__webglColorRenderbuffer[dt]);const Pt=u.convert(_t.format,_t.colorSpace),V=u.convert(_t.type),mt=P(_t.internalFormat,Pt,V,_t.normalized,_t.colorSpace,F.isXRRenderTarget===!0),pt=Ce(F);o.renderbufferStorageMultisample(o.RENDERBUFFER,pt,mt,F.width,F.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+dt,o.RENDERBUFFER,it.__webglColorRenderbuffer[dt])}o.bindRenderbuffer(o.RENDERBUFFER,null),F.depthBuffer&&(it.__webglDepthRenderbuffer=o.createRenderbuffer(),Ct(it.__webglDepthRenderbuffer,F,!0)),n.bindFramebuffer(o.FRAMEBUFFER,null)}}if(Ot){n.bindTexture(o.TEXTURE_CUBE_MAP,Rt.__webglTexture),kt(o.TEXTURE_CUBE_MAP,R);for(let dt=0;dt<6;dt++)if(R.mipmaps.length>0)for(let _t=0;_t<R.mipmaps.length;_t++)se(it.__webglFramebuffer[dt][_t],F,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,_t);else se(it.__webglFramebuffer[dt],F,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);O(R)?D(o.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),n.unbindTexture()}else if(zt){for(let dt=0,_t=Mt.length;dt<_t;dt++){const Pt=Mt[dt],V=a.get(Pt);let mt=o.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(mt=F.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),n.bindTexture(mt,V.__webglTexture),kt(mt,Pt),se(it.__webglFramebuffer,F,Pt,o.COLOR_ATTACHMENT0+dt,mt,0),O(Pt)&&D(mt)}n.unbindTexture()}else{let dt=o.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(dt=F.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),n.bindTexture(dt,Rt.__webglTexture),kt(dt,R),R.mipmaps.length>0)for(let _t=0;_t<R.mipmaps.length;_t++)se(it.__webglFramebuffer[_t],F,R,o.COLOR_ATTACHMENT0,dt,_t);else se(it.__webglFramebuffer,F,R,o.COLOR_ATTACHMENT0,dt,0);O(R)?D(dt):R.mipmaps.length>0&&o.texParameteri(dt,o.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),n.unbindTexture()}F.depthBuffer&&de(F)}function j(F){const R=F.textures;for(let it=0,Rt=R.length;it<Rt;it++){const Mt=R[it];if(O(Mt)&&Mt.mipmapsAutoUpdate===!0){const Ot=L(F),zt=a.get(Mt).__webglTexture;n.bindTexture(Ot,zt),D(Ot),n.unbindTexture()}}}const oe=[];function Re(F){if(F.samples>0){if(Dt(F)===!1){const R=F.textures,it=F.width,Rt=F.height;let Mt=o.COLOR_BUFFER_BIT;const Ot=F.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,zt=a.get(F),dt=R.length>1;if(dt)for(let Pt=0;Pt<R.length;Pt++)n.bindFramebuffer(o.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.RENDERBUFFER,null),n.bindFramebuffer(o.FRAMEBUFFER,zt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.TEXTURE_2D,null,0);n.bindFramebuffer(o.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?n.bindFramebuffer(o.DRAW_FRAMEBUFFER,zt.__webglFramebuffer[0]):n.bindFramebuffer(o.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Pt=0;Pt<R.length;Pt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(Mt|=o.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(Mt|=o.STENCIL_BUFFER_BIT)),dt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,zt.__webglColorRenderbuffer[Pt]);const V=a.get(R[Pt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,V,0)}o.blitFramebuffer(0,0,it,Rt,0,0,it,Rt,Mt,o.NEAREST),p===!0&&(oe.length=0,oe.push(o.COLOR_ATTACHMENT0+Pt),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&oe.push(Ot),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,oe))}if(n.bindFramebuffer(o.READ_FRAMEBUFFER,null),n.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),dt)for(let Pt=0;Pt<R.length;Pt++){n.bindFramebuffer(o.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.RENDERBUFFER,zt.__webglColorRenderbuffer[Pt]);const V=a.get(R[Pt]).__webglTexture;n.bindFramebuffer(o.FRAMEBUFFER,zt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.TEXTURE_2D,V,0)}n.bindFramebuffer(o.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&p){const R=F.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[R])}}}function Ce(F){return Math.min(s.maxSamples,F.samples)}function Dt(F){const R=a.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ge(F){const R=c.render.frame;_.get(F)!==R&&(_.set(F,R),F.update())}function ne(F,R){const it=F.colorSpace,Rt=F.format,Mt=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||it!==_d&&it!==ns&&(Oe.getTransfer(it)===Je?(Rt!==Ha||Mt!==aa)&&pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qe("WebGLTextures: Unsupported texture color space:",it)),R}function re(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(m.width=F.naturalWidth||F.width,m.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(m.width=F.displayWidth,m.height=F.displayHeight):(m.width=F.width,m.height=F.height),m}this.allocateTextureUnit=ee,this.resetTextureUnits=ct,this.getTextureUnits=yt,this.setTextureUnits=Ht,this.setTexture2D=K,this.setTexture2DArray=St,this.setTexture3D=Et,this.setTextureCube=vt,this.rebindTextures=Ae,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=se,this.useMultisampledRTT=Dt,this.dispose=tt}function MN(o,t){function n(a,s=ns){let u;const c=Oe.getTransfer(s);if(a===aa)return o.UNSIGNED_BYTE;if(a===l_)return o.UNSIGNED_SHORT_4_4_4_4;if(a===u_)return o.UNSIGNED_SHORT_5_5_5_1;if(a===UM)return o.UNSIGNED_INT_5_9_9_9_REV;if(a===LM)return o.UNSIGNED_INT_10F_11F_11F_REV;if(a===NM)return o.BYTE;if(a===DM)return o.SHORT;if(a===Yu)return o.UNSIGNED_SHORT;if(a===o_)return o.INT;if(a===ka)return o.UNSIGNED_INT;if(a===Ba)return o.FLOAT;if(a===Xa)return o.HALF_FLOAT;if(a===OM)return o.ALPHA;if(a===PM)return o.RGB;if(a===Ha)return o.RGBA;if(a===fs)return o.DEPTH_COMPONENT;if(a===as)return o.DEPTH_STENCIL;if(a===IM)return o.RED;if(a===c_)return o.RED_INTEGER;if(a===no)return o.RG;if(a===f_)return o.RG_INTEGER;if(a===d_)return o.RGBA_INTEGER;if(a===rd||a===sd||a===od||a===ld)if(c===Je)if(u=t.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(a===rd)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===sd)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===od)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===ld)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=t.get("WEBGL_compressed_texture_s3tc"),u!==null){if(a===rd)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===sd)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===od)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===ld)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===c0||a===f0||a===d0||a===h0)if(u=t.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(a===c0)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===f0)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===d0)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===h0)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===p0||a===m0||a===_0||a===g0||a===v0||a===pd||a===x0)if(u=t.get("WEBGL_compressed_texture_etc"),u!==null){if(a===p0||a===m0)return c===Je?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(a===_0)return c===Je?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC;if(a===g0)return u.COMPRESSED_R11_EAC;if(a===v0)return u.COMPRESSED_SIGNED_R11_EAC;if(a===pd)return u.COMPRESSED_RG11_EAC;if(a===x0)return u.COMPRESSED_SIGNED_RG11_EAC}else return null;if(a===S0||a===y0||a===M0||a===E0||a===T0||a===b0||a===A0||a===R0||a===C0||a===w0||a===N0||a===D0||a===U0||a===L0)if(u=t.get("WEBGL_compressed_texture_astc"),u!==null){if(a===S0)return c===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===y0)return c===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===M0)return c===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===E0)return c===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===T0)return c===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===b0)return c===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===A0)return c===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===R0)return c===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===C0)return c===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===w0)return c===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===N0)return c===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===D0)return c===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===U0)return c===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===L0)return c===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===O0||a===P0||a===I0)if(u=t.get("EXT_texture_compression_bptc"),u!==null){if(a===O0)return c===Je?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===P0)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===I0)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===F0||a===z0||a===md||a===B0)if(u=t.get("EXT_texture_compression_rgtc"),u!==null){if(a===F0)return u.COMPRESSED_RED_RGTC1_EXT;if(a===z0)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===md)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===B0)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===yl?o.UNSIGNED_INT_24_8:o[a]!==void 0?o[a]:null}return{convert:n}}const EN=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,TN=`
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

}`;class bN{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){const a=new jM(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=a}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,a=new hs({vertexShader:EN,fragmentShader:TN,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new ds(new oc(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class AN extends ao{constructor(t,n){super();const a=this;let s=null,u=1,c=null,d="local-floor",p=1,m=null,_=null,g=null,v=null,x=null,T=null;const y=typeof XRWebGLBinding<"u",S=new bN,E={},A=n.getContextAttributes();let O=null,D=null;const L=[],P=[],b=new $e;let C=null,H=null;const z=new Pa;z.viewport=new Un;const Y=new Pa;Y.viewport=new Un;const Q=[z,Y],rt=new zR;let G=null,tt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let K=L[U];return K===void 0&&(K=new Rm,L[U]=K),K.getTargetRaySpace()},this.getControllerGrip=function(U){let K=L[U];return K===void 0&&(K=new Rm,L[U]=K),K.getGripSpace()},this.getHand=function(U){let K=L[U];return K===void 0&&(K=new Rm,L[U]=K),K.getHandSpace()};function k(U){const K=P.indexOf(U.inputSource);if(K===-1)return;const St=L[K];St!==void 0&&(St.update(U.inputSource,U.frame,m||c),St.dispatchEvent({type:U.type,data:U.inputSource}))}function X(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",lt);for(let U=0;U<L.length;U++){const K=P[U];K!==null&&(P[U]=null,L[U].disconnect(K))}G=null,tt=null,S.reset();for(const U in E)delete E[U];if(t.setRenderTarget(O),x=null,v=null,g=null,s=null,D=null,ee.stop(),a.isPresenting=!1,t.setPixelRatio(C),t.setSize(b.width,b.height,!1),H!==null){const U=H.camera;U.fov=H.fov,U.zoom=H.zoom,U.updateProjectionMatrix(),H=null}a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){u=U,a.isPresenting===!0&&pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){d=U,a.isPresenting===!0&&pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||c},this.setReferenceSpace=function(U){m=U},this.getBaseLayer=function(){return v!==null?v:x},this.getBinding=function(){return g===null&&y&&(g=new XRWebGLBinding(s,n)),g},this.getFrame=function(){return T},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(O=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",X),s.addEventListener("inputsourceschange",lt),A.xrCompatible!==!0&&await n.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(b),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Et=null,vt=null;A.depth&&(vt=A.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,St=A.stencil?as:fs,Et=A.stencil?yl:ka);const Nt={colorFormat:n.RGBA8,depthFormat:vt,scaleFactor:u};g=this.getBinding(),v=g.createProjectionLayer(Nt),s.updateRenderState({layers:[v]}),t.setPixelRatio(1),t.setSize(v.textureWidth,v.textureHeight,!1),D=new Va(v.textureWidth,v.textureHeight,{format:Ha,type:aa,depthTexture:new Ml(v.textureWidth,v.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:A.stencil,colorSpace:t.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}else{const St={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:u};x=new XRWebGLLayer(s,n,St),s.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),D=new Va(x.framebufferWidth,x.framebufferHeight,{format:Ha,type:aa,colorSpace:t.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(p),m=null,c=await s.requestReferenceSpace(d),ee.setContext(s),ee.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function lt(U){for(let K=0;K<U.removed.length;K++){const St=U.removed[K],Et=P.indexOf(St);Et>=0&&(P[Et]=null,L[Et].disconnect(St))}for(let K=0;K<U.added.length;K++){const St=U.added[K];let Et=P.indexOf(St);if(Et===-1){for(let Nt=0;Nt<L.length;Nt++)if(Nt>=P.length){P.push(St),Et=Nt;break}else if(P[Nt]===null){P[Nt]=St,Et=Nt;break}if(Et===-1)break}const vt=L[Et];vt&&vt.connect(St)}}function et(U,K){K===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(K.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let K=U.near,St=U.far;S.texture!==null&&(S.depthNear>0&&(K=S.depthNear),S.depthFar>0&&(St=S.depthFar)),rt.near=Y.near=z.near=K,rt.far=Y.far=z.far=St,(G!==rt.near||tt!==rt.far)&&(s.updateRenderState({depthNear:rt.near,depthFar:rt.far}),G=rt.near,tt=rt.far),rt.layers.mask=U.layers.mask|6,z.layers.mask=rt.layers.mask&-5,Y.layers.mask=rt.layers.mask&-3;const Et=U.parent,vt=rt.cameras;et(rt,Et);for(let Nt=0;Nt<vt.length;Nt++)et(vt[Nt],Et);rt.projectionMatrix.copy(z.projectionMatrix),rt.projectionMatrixInverse.copy(z.projectionMatrixInverse),H===null&&U.isPerspectiveCamera&&(H={camera:U,fov:U.fov,zoom:U.zoom}),ct(U,rt,Et)};function ct(U,K,St){St===null?U.matrix.copy(K.matrixWorld):(U.matrix.copy(St.matrixWorld),U.matrix.invert(),U.matrix.multiply(K.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(K.projectionMatrix),U.projectionMatrixInverse.copy(K.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=H0*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return rt},this.getFoveation=function(){if(!(v===null&&x===null))return p},this.setFoveation=function(U){p=U,v!==null&&(v.fixedFoveation=U),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=U)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(rt)},this.getCameraTexture=function(U){return E[U]};let yt=null;function Ht(U,K){if(_=K.getViewerPose(m||c),T=K,_!==null){const St=_.views;x!==null&&(t.setRenderTargetFramebuffer(D,x.framebuffer),t.setRenderTarget(D));let Et=!1;St.length!==rt.cameras.length&&(rt.cameras.length=0,Et=!0);for(let Tt=0;Tt<St.length;Tt++){const kt=St[Tt];let Me=null;if(x!==null)Me=x.getViewport(kt);else{const sn=g.getViewSubImage(v,kt);Me=sn.viewport,Tt===0&&(t.setRenderTargetTextures(D,sn.colorTexture,sn.depthStencilTexture),t.setRenderTarget(D))}let xe=Q[Tt];xe===void 0&&(xe=new Pa,xe.layers.enable(Tt),xe.viewport=new Un,Q[Tt]=xe),xe.matrix.fromArray(kt.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(kt.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(Me.x,Me.y,Me.width,Me.height),Tt===0&&(rt.matrix.copy(xe.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale)),Et===!0&&rt.cameras.push(xe)}const vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){g=a.getBinding();const Tt=g.getDepthInformation(St[0]);Tt&&Tt.isValid&&Tt.texture&&S.init(Tt,s.renderState)}if(vt&&vt.includes("camera-access")&&y){t.state.unbindTexture(),g=a.getBinding();for(let Tt=0;Tt<St.length;Tt++){const kt=St[Tt].camera;if(kt){let Me=E[kt];Me||(Me=new jM,E[kt]=Me);const xe=g.getCameraImage(kt);Me.sourceTexture=xe}}}}for(let St=0;St<L.length;St++){const Et=P[St],vt=L[St];Et!==null&&vt!==void 0&&vt.update(Et,K,m||c)}yt&&yt(U,K),K.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:K}),T=null}const ee=new JM;ee.setAnimationLoop(Ht),this.setAnimationLoop=function(U){yt=U},this.dispose=function(){}}}const RN=new bn,lE=new ve;lE.set(-1,0,0,0,1,0,0,0,1);function CN(o,t){function n(S,E){S.matrixAutoUpdate===!0&&S.updateMatrix(),E.value.copy(S.matrix)}function a(S,E){E.color.getRGB(S.fogColor.value,ZM(o)),E.isFog?(S.fogNear.value=E.near,S.fogFar.value=E.far):E.isFogExp2&&(S.fogDensity.value=E.density)}function s(S,E,A,O,D){E.isNodeMaterial?E.uniformsNeedUpdate=!1:E.isMeshBasicMaterial?u(S,E):E.isMeshLambertMaterial?(u(S,E),E.envMap&&(S.envMapIntensity.value=E.envMapIntensity)):E.isMeshToonMaterial?(u(S,E),g(S,E)):E.isMeshPhongMaterial?(u(S,E),_(S,E),E.envMap&&(S.envMapIntensity.value=E.envMapIntensity)):E.isMeshStandardMaterial?(u(S,E),v(S,E),E.isMeshPhysicalMaterial&&x(S,E,D)):E.isMeshMatcapMaterial?(u(S,E),T(S,E)):E.isMeshDepthMaterial?u(S,E):E.isMeshDistanceMaterial?(u(S,E),y(S,E)):E.isMeshNormalMaterial?u(S,E):E.isLineBasicMaterial?(c(S,E),E.isLineDashedMaterial&&d(S,E)):E.isPointsMaterial?p(S,E,A,O):E.isSpriteMaterial?m(S,E):E.isShadowMaterial?(S.color.value.copy(E.color),S.opacity.value=E.opacity):E.isShaderMaterial&&(E.uniformsNeedUpdate=!1)}function u(S,E){S.opacity.value=E.opacity,E.color&&S.diffuse.value.copy(E.color),E.emissive&&S.emissive.value.copy(E.emissive).multiplyScalar(E.emissiveIntensity),E.map&&(S.map.value=E.map,n(E.map,S.mapTransform)),E.alphaMap&&(S.alphaMap.value=E.alphaMap,n(E.alphaMap,S.alphaMapTransform)),E.bumpMap&&(S.bumpMap.value=E.bumpMap,n(E.bumpMap,S.bumpMapTransform),S.bumpScale.value=E.bumpScale,E.side===vi&&(S.bumpScale.value*=-1)),E.normalMap&&(S.normalMap.value=E.normalMap,n(E.normalMap,S.normalMapTransform),S.normalScale.value.copy(E.normalScale),E.side===vi&&S.normalScale.value.negate()),E.displacementMap&&(S.displacementMap.value=E.displacementMap,n(E.displacementMap,S.displacementMapTransform),S.displacementScale.value=E.displacementScale,S.displacementBias.value=E.displacementBias),E.emissiveMap&&(S.emissiveMap.value=E.emissiveMap,n(E.emissiveMap,S.emissiveMapTransform)),E.specularMap&&(S.specularMap.value=E.specularMap,n(E.specularMap,S.specularMapTransform)),E.alphaTest>0&&(S.alphaTest.value=E.alphaTest);const A=t.get(E),O=A.envMap,D=A.envMapRotation;O&&(S.envMap.value=O,S.envMapRotation.value.setFromMatrix4(RN.makeRotationFromEuler(D)).transpose(),O.isCubeTexture&&O.isRenderTargetTexture===!1&&S.envMapRotation.value.premultiply(lE),S.reflectivity.value=E.reflectivity,S.ior.value=E.ior,S.refractionRatio.value=E.refractionRatio),E.lightMap&&(S.lightMap.value=E.lightMap,S.lightMapIntensity.value=E.lightMapIntensity,n(E.lightMap,S.lightMapTransform)),E.aoMap&&(S.aoMap.value=E.aoMap,S.aoMapIntensity.value=E.aoMapIntensity,n(E.aoMap,S.aoMapTransform))}function c(S,E){S.diffuse.value.copy(E.color),S.opacity.value=E.opacity,E.map&&(S.map.value=E.map,n(E.map,S.mapTransform))}function d(S,E){S.dashSize.value=E.dashSize,S.totalSize.value=E.dashSize+E.gapSize,S.scale.value=E.scale}function p(S,E,A,O){S.diffuse.value.copy(E.color),S.opacity.value=E.opacity,S.size.value=E.size*A,S.scale.value=O*.5,E.map&&(S.map.value=E.map,n(E.map,S.uvTransform)),E.alphaMap&&(S.alphaMap.value=E.alphaMap,n(E.alphaMap,S.alphaMapTransform)),E.alphaTest>0&&(S.alphaTest.value=E.alphaTest)}function m(S,E){S.diffuse.value.copy(E.color),S.opacity.value=E.opacity,S.rotation.value=E.rotation,E.map&&(S.map.value=E.map,n(E.map,S.mapTransform)),E.alphaMap&&(S.alphaMap.value=E.alphaMap,n(E.alphaMap,S.alphaMapTransform)),E.alphaTest>0&&(S.alphaTest.value=E.alphaTest)}function _(S,E){S.specular.value.copy(E.specular),S.shininess.value=Math.max(E.shininess,1e-4)}function g(S,E){E.gradientMap&&(S.gradientMap.value=E.gradientMap)}function v(S,E){S.metalness.value=E.metalness,E.metalnessMap&&(S.metalnessMap.value=E.metalnessMap,n(E.metalnessMap,S.metalnessMapTransform)),S.roughness.value=E.roughness,E.roughnessMap&&(S.roughnessMap.value=E.roughnessMap,n(E.roughnessMap,S.roughnessMapTransform)),E.envMap&&(S.envMapIntensity.value=E.envMapIntensity)}function x(S,E,A){S.ior.value=E.ior,E.diffuseRoughness>0&&(S.diffuseRoughness.value=E.diffuseRoughness,E.diffuseRoughnessMap&&(S.diffuseRoughnessMap.value=E.diffuseRoughnessMap,n(E.diffuseRoughnessMap,S.diffuseRoughnessMapTransform))),E.sheen>0&&(S.sheenColor.value.copy(E.sheenColor).multiplyScalar(E.sheen),S.sheenRoughness.value=E.sheenRoughness,E.sheenColorMap&&(S.sheenColorMap.value=E.sheenColorMap,n(E.sheenColorMap,S.sheenColorMapTransform)),E.sheenRoughnessMap&&(S.sheenRoughnessMap.value=E.sheenRoughnessMap,n(E.sheenRoughnessMap,S.sheenRoughnessMapTransform))),E.clearcoat>0&&(S.clearcoat.value=E.clearcoat,S.clearcoatRoughness.value=E.clearcoatRoughness,E.clearcoatMap&&(S.clearcoatMap.value=E.clearcoatMap,n(E.clearcoatMap,S.clearcoatMapTransform)),E.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=E.clearcoatRoughnessMap,n(E.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),E.clearcoatNormalMap&&(S.clearcoatNormalMap.value=E.clearcoatNormalMap,n(E.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(E.clearcoatNormalScale),E.side===vi&&S.clearcoatNormalScale.value.negate())),E.dispersion>0&&(S.dispersion.value=E.dispersion),E.retroreflectivity>0&&(S.retroreflectivity.value=E.retroreflectivity),E.iridescence>0&&(S.iridescence.value=E.iridescence,S.iridescenceIOR.value=E.iridescenceIOR,S.iridescenceThicknessMinimum.value=E.iridescenceThicknessMinimum,S.iridescenceThicknessMaximum.value=E.iridescenceThicknessMaximum,E.iridescenceMap&&(S.iridescenceMap.value=E.iridescenceMap,n(E.iridescenceMap,S.iridescenceMapTransform)),E.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=E.iridescenceThicknessMap,n(E.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),E.transmission>0&&(S.transmission.value=E.transmission,S.transmissionSamplerMap.value=A.texture,S.transmissionSamplerSize.value.set(A.width,A.height),E.transmissionMap&&(S.transmissionMap.value=E.transmissionMap,n(E.transmissionMap,S.transmissionMapTransform)),S.thickness.value=E.thickness,E.thicknessMap&&(S.thicknessMap.value=E.thicknessMap,n(E.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=E.attenuationDistance,S.attenuationColor.value.copy(E.attenuationColor)),E.anisotropy>0&&(S.anisotropyVector.value.set(E.anisotropy*Math.cos(E.anisotropyRotation),E.anisotropy*Math.sin(E.anisotropyRotation)),E.anisotropyMap&&(S.anisotropyMap.value=E.anisotropyMap,n(E.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=E.specularIntensity,S.specularColor.value.copy(E.specularColor),E.specularColorMap&&(S.specularColorMap.value=E.specularColorMap,n(E.specularColorMap,S.specularColorMapTransform)),E.specularIntensityMap&&(S.specularIntensityMap.value=E.specularIntensityMap,n(E.specularIntensityMap,S.specularIntensityMapTransform))}function T(S,E){E.matcap&&(S.matcap.value=E.matcap)}function y(S,E){const A=t.get(E).light;S.referencePosition.value.setFromMatrixPosition(A.matrixWorld),S.nearDistance.value=A.shadow.camera.near,S.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:s}}function wN(o,t,n,a){let s={},u={};function c(A,O){const D=O.program;a.uniformBlockBinding(A,D,s[A.id])}function d(A,O){let D=s[A.id];D===void 0&&(T(A),D=p(A),s[A.id]=D,A.addEventListener("dispose",S));const L=O.program;a.updateUBOMapping(A,L);const P=t.render.frame;u[A.id]!==P&&(m(A),u[A.id]=P)}function p(A){const O=o.createBuffer(),D=A.__size,L=A.usage;return o.bindBuffer(o.UNIFORM_BUFFER,O),o.bufferData(o.UNIFORM_BUFFER,D,L),o.bindBuffer(o.UNIFORM_BUFFER,null),O}function m(A){const O=s[A.id],D=A.uniforms,L=A.__cache;o.bindBuffer(o.UNIFORM_BUFFER,O);for(let P=0,b=D.length;P<b;P++){const C=D[P];if(Array.isArray(C))for(let H=0,z=C.length;H<z;H++)_(C[H],P,H,L);else _(C,P,0,L)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function _(A,O,D,L){if(v(A,O,D,L)===!0){const P=A.__offset,b=A.value;if(Array.isArray(b)){let C=0;for(let H=0;H<b.length;H++){const z=b[H],Y=y(z,!0);g(z,A.__data,C),C+=Y.storage/Float32Array.BYTES_PER_ELEMENT}}else g(b,A.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,P,A.__data)}}function g(A,O,D){typeof A=="number"||typeof A=="boolean"?O[D]=A:A.isMatrix3?(O[D]=A.elements[0],O[D+1]=A.elements[1],O[D+2]=A.elements[2],O[D+3]=0,O[D+4]=A.elements[3],O[D+5]=A.elements[4],O[D+6]=A.elements[5],O[D+7]=0,O[D+8]=A.elements[6],O[D+9]=A.elements[7],O[D+10]=A.elements[8],O[D+11]=0):ArrayBuffer.isView(A)?O.set(A.subarray(0,O.length-D),D):A.toArray(O,D)}function v(A,O,D,L){const P=A.value,b=O+"_"+D;if(Array.isArray(P)){L[b]===void 0&&(L[b]=[]);const C=L[b];let H=!1;for(let z=0;z<P.length;z++)x(P[z],C,z)===!0&&(H=!0);return H}return x(P,L,b)}function x(A,O,D){if(O[D]===void 0)return typeof A=="number"||typeof A=="boolean"?O[D]=A:ArrayBuffer.isView(A)?O[D]=A.slice():O[D]=A.clone(),!0;{const L=O[D];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return O[D]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(L.equals(A)===!1)return L.copy(A),!0}}return!1}function T(A){const O=A.uniforms;let D=0;const L=16;for(let b=0,C=O.length;b<C;b++){const H=Array.isArray(O[b])?O[b]:[O[b]];for(let z=0,Y=H.length;z<Y;z++){const Q=H[z],rt=Array.isArray(Q.value)?Q.value:[Q.value],G=Array.isArray(O[b])||Array.isArray(Q.value);let tt=D;for(let X=0,lt=rt.length;X<lt;X++){const et=rt[X],ct=y(et,G),yt=D%L,Ht=yt%ct.boundary,ee=yt+Ht;D+=Ht,ee!==0&&L-ee<ct.storage&&(D+=L-ee),X===0&&(tt=D),D+=ct.storage}const k=Q.type==="int"?Int32Array:Q.type==="uint"?Uint32Array:Float32Array;Q.__data=new k((D-tt)/Float32Array.BYTES_PER_ELEMENT),Q.__offset=tt}}const P=D%L;return P>0&&(D+=L-P),A.__size=D,A.__cache={},this}function y(A,O){const D={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(D.boundary=4,D.storage=4):A.isVector2?(D.boundary=8,D.storage=8):A.isVector3||A.isColor?(D.boundary=16,D.storage=12):A.isVector4?(D.boundary=16,D.storage=16):A.isMatrix3?(D.boundary=16,D.storage=48):A.isMatrix4?(D.boundary=16,D.storage=64):A.isTexture?pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(D.boundary=16,D.storage=A.byteLength):pe("WebGLRenderer: Unsupported uniform value type.",A),O===!0&&(D.boundary=16,D.storage=Math.ceil(D.storage/16)*16),D}function S(A){const O=A.target;O.removeEventListener("dispose",S),o.deleteBuffer(s[O.id]),delete s[O.id],delete u[O.id]}function E(){for(const A in s)o.deleteBuffer(s[A]);s={},u={}}return{bind:c,update:d,dispose:E}}const NN=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let La=null;function DN(){return La===null&&(La=new wR(NN,16,16,no,Xa),La.name="DFG_LUT",La.minFilter=gi,La.magFilter=gi,La.wrapS=mr,La.wrapT=mr,La.generateMipmaps=!1,La.needsUpdate=!0),La}class UN{constructor(t={}){const{canvas:n=$A(),context:a=null,depth:s=!0,stencil:u=!1,alpha:c=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:v=!1,outputBufferType:x=aa}=t;this.isWebGLRenderer=!0;let T;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");T=a.getContextAttributes().alpha}else T=c;const y=x,S=new Set([d_,f_,c_]),E=new Set([aa,ka,Yu,yl,l_,u_]),A=new Uint32Array(4),O=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]};let L=null,P=null;const b=[],C=[];let H=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_r,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const z=this;let Y=!1,Q=null,rt=null,G=null,tt=null;this._outputColorSpace=ia;let k=0,X=0,lt=null,et=-1,ct=null;const yt=new Un,Ht=new Un;let ee=null;const U=new We(0);let K=0,St=n.width,Et=n.height,vt=1,Nt=null,$t=null;const Tt=new Un(0,0,St,Et),kt=new Un(0,0,St,Et);let Me=!1;const xe=new Sd,sn=new __;let He=!1,Fe=!1;const se=new bn,Ct=new ht,Kt=new Un,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ae=!1;function fe(){return lt===null?vt:1}let j=a;function oe(N,q){return n.getContext(N,q)}let Re,Ce,Dt,Ge,ne,re,F,R,it,Rt,Mt,Ot,zt,dt,_t,Pt,V,mt,pt,It,wt,Ft,te;try{const N={alpha:!0,depth:s,stencil:u,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:_,failIfMajorPerformanceCaveat:g};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${s_}`),n.addEventListener("webglcontextlost",Yt,!1),n.addEventListener("webglcontextrestored",me,!1),n.addEventListener("webglcontextcreationerror",Xt,!1),j===null){const q="webgl2";if(j=oe(q,N),j===null)throw oe(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ae()}catch(N){throw n.removeEventListener("webglcontextlost",Yt,!1),n.removeEventListener("webglcontextrestored",me,!1),n.removeEventListener("webglcontextcreationerror",Xt,!1),qe("WebGLRenderer: "+N.message),N}function ae(){Re=new P2(j),Re.init(),wt=new MN(j,Re),Ce=new T2(j,Re,t,wt),Dt=new SN(j,Re),Ce.reversedDepthBuffer&&v&&Dt.buffers.depth.setReversed(!0),rt=j.createFramebuffer(),G=j.createFramebuffer(),tt=j.createFramebuffer(),Ge=new z2(j),ne=new sN,re=new yN(j,Re,Dt,ne,Ce,wt,Ge),F=new O2(z),R=new HR(j),Ft=new M2(j,R),it=new I2(j,R,Ge,Ft),Rt=new H2(j,it,R,Ft,Ge),mt=new B2(j,Ce,re),_t=new b2(ne),Mt=new rN(z,F,Re,Ce,Ft,_t),Ot=new CN(z,ne),zt=new lN,dt=new pN(Re),V=new y2(z,F,Dt,Rt,T,p),Pt=new xN(z,Rt,Ce),te=new wN(j,Ge,Ce,Dt),pt=new E2(j,Re,Ge),It=new F2(j,Re,Ge),Ge.programs=Mt.programs,z.capabilities=Ce,z.extensions=Re,z.properties=ne,z.renderLists=zt,z.shadowMap=Pt,z.state=Dt,z.info=Ge}y!==aa&&(H=new V2(y,n.width,n.height,d,s,u));const At=new AN(z,j);this.xr=At,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){const N=Re.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){const N=Re.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(N){N!==void 0&&(vt=N,this.setSize(St,Et,!1))},this.getSize=function(N){return N.set(St,Et)},this.setSize=function(N,q,ft=!0){if(At.isPresenting){pe("WebGLRenderer: Can't change size while VR device is presenting.");return}St=N,Et=q,n.width=Math.floor(N*vt),n.height=Math.floor(q*vt),ft===!0&&(n.style.width=N+"px",n.style.height=q+"px"),H!==null&&H.setSize(n.width,n.height),this.setViewport(0,0,N,q)},this.getDrawingBufferSize=function(N){return N.set(St*vt,Et*vt).floor()},this.setDrawingBufferSize=function(N,q,ft){St=N,Et=q,vt=ft,n.width=Math.floor(N*ft),n.height=Math.floor(q*ft),this.setViewport(0,0,N,q)},this.setEffects=function(N){if(y===aa){qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let q=0;q<N.length;q++)if(N[q].isOutputPass===!0){pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}H.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(yt)},this.getViewport=function(N){return N.copy(Tt)},this.setViewport=function(N,q,ft,at){N.isVector4?Tt.set(N.x,N.y,N.z,N.w):Tt.set(N,q,ft,at),Dt.viewport(yt.copy(Tt).multiplyScalar(fe()).round())},this.getScissor=function(N){return N.copy(kt)},this.setScissor=function(N,q,ft,at){N.isVector4?kt.set(N.x,N.y,N.z,N.w):kt.set(N,q,ft,at),Dt.scissor(Ht.copy(kt).multiplyScalar(fe()).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(N){Dt.setScissorTest(Me=N)},this.setOpaqueSort=function(N){Nt=N},this.setTransparentSort=function(N){$t=N},this.getClearColor=function(N){return N.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor(...arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha(...arguments)},this.clear=function(N=!0,q=!0,ft=!0){let at=0;if(N){let st=!1;if(lt!==null){const Ut=lt.texture.format;st=S.has(Ut)}if(st){const Ut=lt.texture.type,Wt=E.has(Ut),Lt=V.getClearColor(),Gt=V.getClearAlpha(),Zt=Lt.r,le=Lt.g,_e=Lt.b;Wt?(A[0]=Zt,A[1]=le,A[2]=_e,A[3]=Gt,j.clearBufferuiv(j.COLOR,0,A)):(O[0]=Zt,O[1]=le,O[2]=_e,O[3]=Gt,j.clearBufferiv(j.COLOR,0,O))}else at|=j.COLOR_BUFFER_BIT}q&&(at|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ft&&(at|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),at!==0&&j.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),Q=N},this.dispose=function(){n.removeEventListener("webglcontextlost",Yt,!1),n.removeEventListener("webglcontextrestored",me,!1),n.removeEventListener("webglcontextcreationerror",Xt,!1),V.dispose(),zt.dispose(),dt.dispose(),re.dispose(),ne.dispose(),F.dispose(),Rt.dispose(),it.dispose(),Ft.dispose(),te.dispose(),Mt.dispose(),At.dispose(),At.removeEventListener("sessionstart",yr),At.removeEventListener("sessionend",Ul),Wa.stop()};function Yt(N){N.preventDefault(),ay("WebGLRenderer: Context Lost."),Y=!0}function me(){ay("WebGLRenderer: Context Restored."),Y=!1;const N=Ge.autoReset,q=Pt.enabled,ft=Pt.autoUpdate,at=Pt.needsUpdate,st=Pt.type;ae(),Ge.autoReset=N,Pt.enabled=q,Pt.autoUpdate=ft,Pt.needsUpdate=at,Pt.type=st}function Xt(N){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function Ve(N){const q=N.target;q.removeEventListener("dispose",Ve),dn(q)}function dn(N){Ti(N),ne.remove(N)}function Ti(N){const q=ne.get(N).programs;q!==void 0&&(q.forEach(function(ft){Mt.releaseProgram(ft)}),N.isShaderMaterial&&Mt.releaseShaderCache(N))}this.renderBufferDirect=function(N,q,ft,at,st,Ut){q===null&&(q=de);const Wt=st.isMesh&&st.matrixWorld.determinantAffine()<0,Lt=fc(N,q,ft,at,st);Dt.setMaterial(at,Wt);let Gt=ft.index,Zt=1;if(at.wireframe===!0){if(Gt=it.getWireframeAttribute(ft),Gt===void 0)return;Zt=2}const le=ft.drawRange,_e=ft.attributes.position;let Bt=le.start*Zt,Te=(le.start+le.count)*Zt;Ut!==null&&(Bt=Math.max(Bt,Ut.start*Zt),Te=Math.min(Te,(Ut.start+Ut.count)*Zt)),Gt!==null?(Bt=Math.max(Bt,0),Te=Math.min(Te,Gt.count)):_e!=null&&(Bt=Math.max(Bt,0),Te=Math.min(Te,_e.count));const hn=Te-Bt;if(hn<0||hn===1/0)return;Ft.setup(st,at,Lt,ft,Gt);let je,Le=pt;if(Gt!==null&&(je=R.get(Gt),Le=It,Le.setIndex(je)),st.isMesh)at.wireframe===!0?(Dt.setLineWidth(at.wireframeLinewidth*fe()),Le.setMode(j.LINES)):Le.setMode(j.TRIANGLES);else if(st.isLine){let pn=at.linewidth;pn===void 0&&(pn=1),Dt.setLineWidth(pn*fe()),st.isLineSegments?Le.setMode(j.LINES):st.isLineLoop?Le.setMode(j.LINE_LOOP):Le.setMode(j.LINE_STRIP)}else st.isPoints?Le.setMode(j.POINTS):st.isSprite&&Le.setMode(j.TRIANGLES);if(st.isBatchedMesh)if(Re.get("WEBGL_multi_draw"))Le.renderMultiDraw(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount);else{const pn=st._multiDrawStarts,Qt=st._multiDrawCounts,zn=st._multiDrawCount,ze=Gt?R.get(Gt).bytesPerElement:1,Ya=ne.get(at).currentProgram.getUniforms();for(let ce=0;ce<zn;ce++)Ya.setValue(j,"_gl_DrawID",ce),Le.render(pn[ce]/ze,Qt[ce])}else if(st.isInstancedMesh)Le.renderInstances(Bt,hn,st.count);else if(ft.isInstancedBufferGeometry){const pn=ft._maxInstanceCount!==void 0?ft._maxInstanceCount:1/0,Qt=Math.min(ft.instanceCount,pn);Le.renderInstances(Bt,hn,Qt)}else Le.render(Bt,hn)};function vs(N,q,ft,at){Q!==null&&N.isNodeMaterial&&Q.setObject(at,N),He===!0&&_t.setState(N,ft,!1),N.transparent===!0&&N.side===pr&&N.forceSinglePass===!1?(N.side=vi,N.needsUpdate=!0,Er(N,q,at),N.side=eo,N.needsUpdate=!0,Er(N,q,at),N.side=pr):Er(N,q,at)}this.compile=function(N,q,ft=null){ft===null&&(ft=N),Q!==null&&Q.renderStart(N,q,ft),P=dt.get(ft),P.init(q),C.push(P),ft.traverseVisible(function(st){st.isLight&&st.layers.test(q.layers)&&(P.pushLight(st),st.castShadow&&P.pushShadow(st))}),N!==ft&&N.traverseVisible(function(st){st.isLight&&st.layers.test(q.layers)&&(P.pushLight(st),st.castShadow&&P.pushShadow(st))}),P.setupLights(),Q!==null&&Q.updateLights(P.state.lightsArray),Fe=this.localClippingEnabled,He=_t.init(this.clippingPlanes,Fe),He===!0&&_t.setGlobalState(this.clippingPlanes,q),Q!==null&&Pt.render(P.state.shadowsArray,ft,q);const at=new Set;return N.traverse(function(st){if(!(st.isMesh||st.isPoints||st.isLine||st.isSprite))return;const Ut=st.material;if(Ut)if(Array.isArray(Ut))for(let Wt=0;Wt<Ut.length;Wt++){const Lt=Ut[Wt];vs(Lt,ft,q,st),at.add(Lt)}else vs(Ut,ft,q,st),at.add(Ut)}),P=C.pop(),Q!==null&&Q.renderEnd(),at},this.compileAsync=function(N,q,ft=null){const at=this.compile(N,q,ft);return new Promise(st=>{function Ut(){if(at.forEach(function(Wt){const Gt=ne.get(Wt).currentProgram;(Gt===void 0||Gt.isReady())&&at.delete(Wt)}),at.size===0){st(N);return}setTimeout(Ut,10)}Re.get("KHR_parallel_shader_compile")!==null?Ut():setTimeout(Ut,10)})};let oa=null;function oo(N){oa&&oa(N)}function yr(){Wa.stop()}function Ul(){Wa.start()}const Wa=new JM;Wa.setAnimationLoop(oo),typeof self<"u"&&Wa.setContext(self),this.setAnimationLoop=function(N){oa=N,At.setAnimationLoop(N),N===null?Wa.stop():Wa.start()},At.addEventListener("sessionstart",yr),At.addEventListener("sessionend",Ul),this.render=function(N,q){if(q!==void 0&&q.isCamera!==!0){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Y===!0)return;Q!==null&&Q.renderStart(N,q);const ft=At.enabled===!0&&At.isPresenting===!0,at=H!==null&&(lt===null||ft)&&H.begin(z,lt);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(H===null||H.isCompositing()===!1)&&(At.cameraAutoUpdate===!0&&At.updateCamera(q),q=At.getCamera()),N.isScene===!0&&N.onBeforeRender(z,N,q,lt),P=dt.get(N,C.length),P.init(q),P.state.textureUnits=re.getTextureUnits(),C.push(P),se.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?sn.setFromArrayCamera(q):xe.setFromProjectionMatrix(se,Sa,q.reversedDepth),Fe=this.localClippingEnabled,He=_t.init(this.clippingPlanes,Fe),L=zt.get(N,b.length),L.init(),b.push(L),this.info.render.frame++,At.enabled===!0&&At.isPresenting===!0){const Wt=z.xr.getDepthSensingMesh();Wt!==null&&lo(Wt,q,-1/0,z.sortObjects)}lo(N,q,0,z.sortObjects),L.finish(),Q!==null&&Q.updateLights(P.state.lightsArray),z.sortObjects===!0&&L.sort(Nt,$t),Ae=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,Ae&&V.addToRenderList(L,N),this.info.autoReset===!0&&this.info.reset(),He===!0&&_t.beginShadows();const st=P.state.shadowsArray;if(Pt.render(st,N,q),He===!0&&_t.endShadows(),(at&&H.hasRenderPass())===!1){const Wt=L.opaque,Lt=L.transmissive;if(P.setupLights(),q.isArrayCamera){const Gt=q.cameras;if(Lt.length>0)for(let Zt=0,le=Gt.length;Zt<le;Zt++){const _e=Gt[Zt];Mr(Wt,Lt,N,_e)}Ae&&V.render(N);for(let Zt=0,le=Gt.length;Zt<le;Zt++){const _e=Gt[Zt];uo(L,N,_e,_e.viewport)}}else Lt.length>0&&Mr(Wt,Lt,N,q),Ae&&V.render(N),uo(L,N,q)}lt!==null&&X===0&&(re.updateMultisampleRenderTarget(lt),re.updateRenderTargetMipmap(lt)),at&&H.end(z),N.isScene===!0&&N.onAfterRender(z,N,q),Ft.resetDefaultState(),et=-1,ct=null,C.pop(),C.length>0?(P=C[C.length-1],re.setTextureUnits(P.state.textureUnits),He===!0&&_t.setGlobalState(z.clippingPlanes,P.state.camera)):P=null,b.pop(),b.length>0?L=b[b.length-1]:L=null,Q!==null&&Q.renderEnd()};function lo(N,q,ft,at){if(N.visible===!1)return;if(N.layers.test(q.layers)){if(N.isGroup)ft=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(q);else if(N.isLight)P.pushLight(N),N.castShadow&&P.pushShadow(N);else if(N.isSprite){const Wt=q.isArrayCamera?sn:xe;if(!N.frustumCulled||N.intersectsFrustum(Wt)){at&&Kt.setFromMatrixPosition(N.matrixWorld).applyMatrix4(se);const Lt=Rt.update(N),Gt=N.material;Gt.visible&&L.push(N,Lt,Gt,ft,Kt.z,null,q)}}else if(N.isMesh||N.isLine||N.isPoints){const Wt=q.isArrayCamera?sn:xe;if(!N.frustumCulled||N.intersectsFrustum(Wt)){const Lt=Rt.update(N),Gt=N.material;if(at&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),Kt.copy(N.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),Kt.copy(Lt.boundingSphere.center)),Kt.applyMatrix4(N.matrixWorld).applyMatrix4(se)),Array.isArray(Gt)){const Zt=Lt.groups;for(let le=0,_e=Zt.length;le<_e;le++){const Bt=Zt[le],Te=Gt[Bt.materialIndex];Te&&Te.visible&&L.push(N,Lt,Te,ft,Kt.z,Bt,q)}}else Gt.visible&&L.push(N,Lt,Gt,ft,Kt.z,null,q)}}}const Ut=N.children;for(let Wt=0,Lt=Ut.length;Wt<Lt;Wt++)lo(Ut[Wt],q,ft,at)}function uo(N,q,ft,at){const{opaque:st,transmissive:Ut,transparent:Wt}=N;P.setupLightsView(ft),He===!0&&_t.setGlobalState(z.clippingPlanes,ft),at&&Dt.viewport(yt.copy(at)),st.length>0&&co(st,q,ft),Ut.length>0&&co(Ut,q,ft),Wt.length>0&&co(Wt,q,ft),Dt.buffers.depth.setTest(!0),Dt.buffers.depth.setMask(!0),Dt.buffers.color.setMask(!0),Dt.setPolygonOffset(!1)}function Mr(N,q,ft,at){if((ft.isScene===!0?ft.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[at.id]===void 0){const Bt=Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[at.id]=new Va(1,1,{generateMipmaps:!0,type:Bt?Xa:aa,minFilter:is,samples:Math.max(4,Ce.samples),stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Oe.workingColorSpace})}const Ut=P.state.transmissionRenderTarget[at.id],Wt=at.viewport||yt;Ut.setSize(Wt.z*z.transmissionResolutionScale,Wt.w*z.transmissionResolutionScale);const Lt=z.getRenderTarget(),Gt=z.getActiveCubeFace(),Zt=z.getActiveMipmapLevel();z.setRenderTarget(Ut),z.getClearColor(U),K=z.getClearAlpha(),K<1&&z.setClearColor(16777215,.5),z.clear(),Ae&&V.render(ft);const le=z.toneMapping;z.toneMapping=_r;const _e=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),P.setupLightsView(at),He===!0&&_t.setGlobalState(z.clippingPlanes,at),co(N,ft,at),re.updateMultisampleRenderTarget(Ut),re.updateRenderTargetMipmap(Ut),Re.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let Te=0,hn=q.length;Te<hn;Te++){const je=q[Te],{object:Le,geometry:pn,material:Qt,group:zn}=je;if(Qt.side===pr&&Le.layers.test(at.layers)){const ze=Qt.side;Qt.side=vi,Qt.needsUpdate=!0,Ll(Le,ft,at,pn,Qt,zn),Qt.side=ze,Qt.needsUpdate=!0,Bt=!0}}Bt===!0&&(re.updateMultisampleRenderTarget(Ut),re.updateRenderTargetMipmap(Ut))}z.setRenderTarget(Lt,Gt,Zt),z.setClearColor(U,K),_e!==void 0&&(at.viewport=_e),z.toneMapping=le}function co(N,q,ft){const at=q.isScene===!0?q.overrideMaterial:null;for(let st=0,Ut=N.length;st<Ut;st++){const Wt=N[st],{object:Lt,geometry:Gt,group:Zt}=Wt;let le=Wt.material;le.allowOverride===!0&&at!==null&&(le=at),Lt.layers.test(ft.layers)&&Ll(Lt,q,ft,Gt,le,Zt)}}function Ll(N,q,ft,at,st,Ut){Q!==null&&st.isNodeMaterial&&Q.setObject(N,st),N.onBeforeRender(z,q,ft,at,st,Ut),N.modelViewMatrix.multiplyMatrices(ft.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),st.onBeforeRender(z,q,ft,at,N,Ut),st.transparent===!0&&st.side===pr&&st.forceSinglePass===!1?(st.side=vi,st.needsUpdate=!0,z.renderBufferDirect(ft,q,at,st,N,Ut),st.side=eo,st.needsUpdate=!0,z.renderBufferDirect(ft,q,at,st,N,Ut),st.side=pr):z.renderBufferDirect(ft,q,at,st,N,Ut),N.onAfterRender(z,q,ft,at,st,Ut)}function Ol(N){let q=0;for(const ft of N)ft.texture!==null&&q++;return q}function Er(N,q,ft){q.isScene!==!0&&(q=de);const at=ne.get(N),st=P.state.lights,Ut=P.state.shadowsArray,Wt=st.state.version,Lt=Mt.getParameters(N,st.state,Ut,q,ft,P.state.lightProbeGridArray),Gt=Mt.getProgramCacheKey(Lt);let Zt=at.programs;at.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?q.environment:null,at.fog=q.fog;const le=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;at.envMap=F.get(N.envMap||at.environment,le),at.envMapRotation=at.environment!==null&&N.envMap===null?q.environmentRotation:N.envMapRotation,Zt===void 0&&(N.addEventListener("dispose",Ve),Zt=new Map,at.programs=Zt,at.programVariants=new Map);let _e=Zt.get(Gt);if(_e!==void 0){if(at.currentProgram===_e&&at.lightsStateVersion===Wt)return Il(N,Lt),_e}else Lt.uniforms=Mt.getUniforms(N),Q!==null&&N.isNodeMaterial&&Q.build(N,ft,Lt),N.onBeforeCompile(Lt,z),_e=Mt.acquireProgram(Lt,Gt),Zt.set(Gt,_e),at.uniforms=Lt.uniforms;const Bt=at.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Bt.clippingPlanes=_t.uniform),Il(N,Lt),at.needsLights=Ln(N),at.lightsStateVersion=Wt,at.needsLights&&(Bt.ambientLightColor.value=st.state.ambient,Bt.lightProbe.value=st.state.probe,Bt.sunLights.value=st.state.sun,Bt.sunLightShadows.value=st.state.sunShadow,Bt.directionalLights.value=st.state.directional,Bt.directionalLightShadows.value=st.state.directionalShadow,Bt.spotLights.value=st.state.spot,Bt.spotLightShadows.value=st.state.spotShadow,Bt.rectAreaLights.value=st.state.rectArea,Bt.ltc_1.value=st.state.rectAreaLTC1,Bt.ltc_2.value=st.state.rectAreaLTC2,Bt.pointLights.value=st.state.point,Bt.pointLightShadows.value=st.state.pointShadow,Bt.hemisphereLights.value=st.state.hemi,Bt.sunShadowMatrix.value=st.state.sunShadowMatrix,Bt.sunShadowCascade.value=st.state.sunShadowCascade,Bt.directionalShadowMatrix.value=st.state.directionalShadowMatrix,Bt.spotLightMatrix.value=st.state.spotLightMatrix,Bt.spotLightMap.value=st.state.spotLightMap,Bt.pointShadowMatrix.value=st.state.pointShadowMatrix),at.numLightProbeGrids=Ol(P.state.lightProbeGridArray),at.currentProgram=_e,at.uniformsList=null,_e}function Pl(N,q,ft,at,st){const Ut=ne.get(N),Wt=Ut.currentProgram.id+","+at+","+st;let Lt=Ut.programVariants.get(Wt);return Lt===void 0?(Lt=Er(N,q,ft),Ut.programVariants.set(Wt,Lt)):(Ut.currentProgram=Lt,Ut.uniformsList=null,Ut.outputColorSpace=at,Ut.toneMapping=st),Lt}function fo(N){if(N.uniformsList===null){const q=N.currentProgram.getUniforms();N.uniformsList=cd.seqWithValue(q.seq,N.uniforms)}return N.uniformsList}function Il(N,q){const ft=ne.get(N);ft.outputColorSpace=q.outputColorSpace,ft.batching=q.batching,ft.batchingColor=q.batchingColor,ft.instancing=q.instancing,ft.instancingColor=q.instancingColor,ft.instancingMorph=q.instancingMorph,ft.skinning=q.skinning,ft.morphTargets=q.morphTargets,ft.morphNormals=q.morphNormals,ft.morphColors=q.morphColors,ft.morphTargetsCount=q.morphTargetsCount,ft.numClippingPlanes=q.numClippingPlanes,ft.numIntersection=q.numClipIntersection,ft.vertexAlphas=q.vertexAlphas,ft.vertexTangents=q.vertexTangents,ft.toneMapping=q.toneMapping}function fc(N,q,ft,at,st){q.isScene!==!0&&(q=de),re.resetTextureUnits();const Ut=q.fog,Wt=at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial?q.environment:null,Lt=lt===null?z.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Oe.workingColorSpace,Gt=at.isMeshStandardMaterial||at.isMeshLambertMaterial&&!at.envMap||at.isMeshPhongMaterial&&!at.envMap,Zt=F.get(at.envMap||Wt,Gt),le=at.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,_e=!!ft.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),Bt=!!ft.morphAttributes.position,Te=!!ft.morphAttributes.normal,hn=!!ft.morphAttributes.color;let je=_r;at.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(je=z.toneMapping);const Le=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,pn=Le!==void 0?Le.length:0,Qt=ne.get(at),zn=P.state.lights;if(He===!0&&(Fe===!0||N!==ct)){const un=N===ct&&at.id===et;_t.setState(at,N,un)}let ze=!1,Ya=!1;at.version===Qt.__version?Qt.needsLights&&Qt.lightsStateVersion!==zn.state.version||st.isBatchedMesh&&Qt.batching===!1||!st.isBatchedMesh&&Qt.batching===!0||st.isBatchedMesh&&Qt.batchingColor===!0&&st._colorsTexture===null||st.isBatchedMesh&&Qt.batchingColor===!1&&st._colorsTexture!==null||st.isInstancedMesh&&Qt.instancing===!1||!st.isInstancedMesh&&Qt.instancing===!0||st.isSkinnedMesh&&Qt.skinning===!1||!st.isSkinnedMesh&&Qt.skinning===!0||st.isInstancedMesh&&Qt.instancingColor===!0&&st.instanceColor===null||st.isInstancedMesh&&Qt.instancingColor===!1&&st.instanceColor!==null||st.isInstancedMesh&&Qt.instancingMorph===!0&&st.morphTexture===null||st.isInstancedMesh&&Qt.instancingMorph===!1&&st.morphTexture!==null||Qt.envMap!==Zt||at.fog===!0&&Qt.fog!==Ut||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==_t.numPlanes||Qt.numIntersection!==_t.numIntersection)||Qt.vertexAlphas!==le||Qt.vertexTangents!==_e||Qt.morphTargets!==Bt||Qt.morphNormals!==Te||Qt.morphColors!==hn||Qt.morphTargetsCount!==pn||Qt.numLightProbeGrids!==Ol(P.state.lightProbeGridArray)?ze=!0:(Qt.outputColorSpace!==Lt||Qt.toneMapping!==je)&&(Ya=!0):(ze=!0,Qt.__version=at.version);let ce=Qt.currentProgram;(ze===!0||Ya===!0)&&(ce=Ya===!0?Pl(at,q,st,Lt,je):Er(at,q,st),Q&&at.isNodeMaterial&&Q.onUpdateProgram(at,ce,Qt));let xs=!1,bi=!1,Xi=!1;const ge=ce.getUniforms(),ke=Qt.uniforms;if(Dt.useProgram(ce.program)&&(xs=!0,bi=!0,Xi=!0),at.id!==et&&(et=at.id,bi=!0),xs||ct!==N){Dt.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),ge.setValue(j,"projectionMatrix",N.projectionMatrix),ge.setValue(j,"viewMatrix",N.matrixWorldInverse);const xn=ge.map.cameraPosition;xn!==void 0&&xn.setValue(j,Ct.setFromMatrixPosition(N.matrixWorld)),Ce.logarithmicDepthBuffer&&ge.setValue(j,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&ge.setValue(j,"isOrthographic",N.isOrthographicCamera===!0),ct!==N&&(ct=N,bi=!0,Xi=!0)}if(Qt.needsLights&&(zn.state.sunShadowMap.length>0&&ge.setValue(j,"sunShadowMap",zn.state.sunShadowMap,re),zn.state.directionalShadowMap.length>0&&ge.setValue(j,"directionalShadowMap",zn.state.directionalShadowMap,re),zn.state.spotShadowMap.length>0&&ge.setValue(j,"spotShadowMap",zn.state.spotShadowMap,re),zn.state.pointShadowMap.length>0&&ge.setValue(j,"pointShadowMap",zn.state.pointShadowMap,re)),st.isSkinnedMesh){ge.setOptional(j,st,"bindMatrix"),ge.setOptional(j,st,"bindMatrixInverse");const un=st.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),ge.setValue(j,"boneTexture",un.boneTexture,re))}st.isBatchedMesh&&(ge.setOptional(j,st,"batchingTexture"),ge.setValue(j,"batchingTexture",st._matricesTexture,re),ge.setOptional(j,st,"batchingIdTexture"),ge.setValue(j,"batchingIdTexture",st._indirectTexture,re),ge.setOptional(j,st,"batchingColorTexture"),st._colorsTexture!==null&&ge.setValue(j,"batchingColorTexture",st._colorsTexture,re));const ci=ft.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&mt.update(st,ft,ce),(bi||Qt.receiveShadow!==st.receiveShadow)&&(Qt.receiveShadow=st.receiveShadow,ge.setValue(j,"receiveShadow",st.receiveShadow)),(at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial)&&at.envMap===null&&q.environment!==null&&(ke.envMapIntensity.value=q.environmentIntensity),ke.dfgLUT!==void 0&&(ke.dfgLUT.value=DN()),bi){if(ge.setValue(j,"toneMappingExposure",z.toneMappingExposure),Qt.needsLights&&la(ke,Xi),Ut&&at.fog===!0&&Ot.refreshFogUniforms(ke,Ut),Ot.refreshMaterialUniforms(ke,at,vt,Et,P.state.transmissionRenderTarget[N.id]),Qt.needsLights&&Qt.numLightProbeGrids>0){const un=D;let xn=0;for(const qi of P.state.lightProbeGridArray)qi.texture!==null&&(un.textures[xn]=qi.texture,un.min[xn]=qi.boundingBox.min,un.max[xn]=qi.boundingBox.max,un.resolution[xn]=qi.resolution,xn++);for(const qi in un)un[qi].length=xn;ke.probesSH.value=un.textures,ke.probesMin.value=un.min,ke.probesMax.value=un.max,ke.probesResolution.value=un.resolution}cd.upload(j,fo(Qt),ke,re)}if(at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(cd.upload(j,fo(Qt),ke,re),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&ge.setValue(j,"center",st.center),ge.setValue(j,"modelViewMatrix",st.modelViewMatrix),ge.setValue(j,"normalMatrix",st.normalMatrix),ge.setValue(j,"modelMatrix",st.matrixWorld),at.uniformsGroups!==void 0){const un=at.uniformsGroups;for(let xn=0,qi=un.length;xn<qi;xn++){const dc=un[xn];te.update(dc,ce),te.bind(dc,ce)}}return ce}function la(N,q){N.ambientLightColor.needsUpdate=q,N.lightProbe.needsUpdate=q,N.sunLights.needsUpdate=q,N.sunLightShadows.needsUpdate=q,N.directionalLights.needsUpdate=q,N.directionalLightShadows.needsUpdate=q,N.pointLights.needsUpdate=q,N.pointLightShadows.needsUpdate=q,N.spotLights.needsUpdate=q,N.spotLightShadows.needsUpdate=q,N.rectAreaLights.needsUpdate=q,N.hemisphereLights.needsUpdate=q}function Ln(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return lt},this.setRenderTargetTextures=function(N,q,ft){const at=ne.get(N);at.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),ne.get(N.texture).__webglTexture=q,ne.get(N.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:ft,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,q){const ft=ne.get(N);ft.__webglFramebuffer=q,ft.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(N,q=0,ft=0){lt=N,k=q,X=ft;let at=null,st=!1,Ut=!1;if(N){const Lt=ne.get(N);if(Lt.__useDefaultFramebuffer!==void 0){Dt.bindFramebuffer(j.FRAMEBUFFER,Lt.__webglFramebuffer),yt.copy(N.viewport),Ht.copy(N.scissor),ee=N.scissorTest,Dt.viewport(yt),Dt.scissor(Ht),Dt.setScissorTest(ee),et=-1;return}else if(Lt.__webglFramebuffer===void 0)re.setupRenderTarget(N);else if(Lt.__hasExternalTextures)re.rebindTextures(N,ne.get(N.texture).__webglTexture,ne.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){const le=N.depthTexture;if(Lt.__boundDepthTexture!==le){if(le!==null&&ne.has(le)&&(N.width!==le.image.width||N.height!==le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(N)}}const Gt=N.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(Ut=!0);const Zt=ne.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(Zt[q])?at=Zt[q][ft]:at=Zt[q],st=!0):N.samples>0&&re.useMultisampledRTT(N)===!1?at=ne.get(N).__webglMultisampledFramebuffer:Array.isArray(Zt)?at=Zt[ft]:at=Zt,yt.copy(N.viewport),Ht.copy(N.scissor),ee=N.scissorTest}else yt.copy(Tt).multiplyScalar(vt).floor(),Ht.copy(kt).multiplyScalar(vt).floor(),ee=Me;if(ft!==0&&(at=rt),Dt.bindFramebuffer(j.FRAMEBUFFER,at)&&Dt.drawBuffers(N,at),Dt.viewport(yt),Dt.scissor(Ht),Dt.setScissorTest(ee),st){const Lt=ne.get(N.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+q,Lt.__webglTexture,ft)}else if(Ut){const Lt=q;for(let Gt=0;Gt<N.textures.length;Gt++){const Zt=ne.get(N.textures[Gt]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+Gt,Zt.__webglTexture,ft,Lt)}}else if(N!==null&&ft!==0){const Lt=ne.get(N.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Lt.__webglTexture,ft)}et=-1};function Xn(N){const q=ne.get(N);return(q.__readFormat!==N.format||q.__readType!==N.type)&&(q.__readFormat=N.format,q.__readType=N.type,q.__formatReadable=Ce.textureFormatReadable(N.format),q.__typeReadable=Ce.textureTypeReadable(N.type)),q}this.readRenderTargetPixels=function(N,q,ft,at,st,Ut,Wt,Lt=0){if(!(N&&N.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Gt=ne.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Wt!==void 0&&(Gt=Gt[Wt],Array.isArray(Gt)&&(Gt=Gt[0])),Gt){Dt.bindFramebuffer(j.FRAMEBUFFER,Gt);try{const Zt=N.textures[Lt],le=Zt.format,_e=Zt.type;N.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Lt);const Bt=Xn(Zt);if(Bt.__formatReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Bt.__typeReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=N.width-at&&ft>=0&&ft<=N.height-st&&j.readPixels(q,ft,at,st,wt.convert(le),wt.convert(_e),Ut)}finally{const Zt=lt!==null?ne.get(lt).__webglFramebuffer:null;Dt.bindFramebuffer(j.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(N,q,ft,at,st,Ut,Wt,Lt=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Gt=ne.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Wt!==void 0&&(Gt=Gt[Wt],Array.isArray(Gt)&&(Gt=Gt[0])),Gt)if(q>=0&&q<=N.width-at&&ft>=0&&ft<=N.height-st){Dt.bindFramebuffer(j.FRAMEBUFFER,Gt);const Zt=N.textures[Lt],le=Zt.format,_e=Zt.type;N.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Lt);const Bt=Xn(Zt);if(Bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Te=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,Te),j.bufferData(j.PIXEL_PACK_BUFFER,Ut.byteLength,j.STREAM_READ),j.readPixels(q,ft,at,st,wt.convert(le),wt.convert(_e),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null);const hn=lt!==null?ne.get(lt).__webglFramebuffer:null;Dt.bindFramebuffer(j.FRAMEBUFFER,hn);const je=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await tR(j,je,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,Te),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,Ut),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer(Te),j.deleteSync(je),Ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,q=null,ft=0){const at=Math.pow(2,-ft),st=Math.floor(N.image.width*at),Ut=Math.floor(N.image.height*at),Wt=q!==null?q.x:0,Lt=q!==null?q.y:0;re.setTexture2D(N,0),j.copyTexSubImage2D(j.TEXTURE_2D,ft,0,0,Wt,Lt,st,Ut),Dt.unbindTexture()},this.copyTextureToTexture=function(N,q,ft=null,at=null,st=0,Ut=0){let Wt,Lt,Gt,Zt,le,_e,Bt,Te,hn;const je=N.isCompressedTexture?N.mipmaps[Ut]:N.image;if(ft!==null)Wt=ft.max.x-ft.min.x,Lt=ft.max.y-ft.min.y,Gt=ft.isBox3?ft.max.z-ft.min.z:1,Zt=ft.min.x,le=ft.min.y,_e=ft.isBox3?ft.min.z:0;else{const ge=Math.pow(2,-st);Wt=Math.floor(je.width*ge),Lt=Math.floor(je.height*ge),N.isDataArrayTexture?Gt=je.depth:N.isData3DTexture?Gt=Math.floor(je.depth*ge):Gt=1,Zt=0,le=0,_e=0}at!==null?(Bt=at.x,Te=at.y,hn=at.z):(Bt=0,Te=0,hn=0);const Le=wt.convert(q.format),pn=wt.convert(q.type);let Qt;q.isData3DTexture?(re.setTexture3D(q,0),Qt=j.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(re.setTexture2DArray(q,0),Qt=j.TEXTURE_2D_ARRAY):(re.setTexture2D(q,0),Qt=j.TEXTURE_2D),Dt.activeTexture(j.TEXTURE0),Dt.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,q.flipY),Dt.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Dt.pixelStorei(j.UNPACK_ALIGNMENT,q.unpackAlignment);const zn=Dt.getParameter(j.UNPACK_ROW_LENGTH),ze=Dt.getParameter(j.UNPACK_IMAGE_HEIGHT),Ya=Dt.getParameter(j.UNPACK_SKIP_PIXELS),ce=Dt.getParameter(j.UNPACK_SKIP_ROWS),xs=Dt.getParameter(j.UNPACK_SKIP_IMAGES);Dt.pixelStorei(j.UNPACK_ROW_LENGTH,je.width),Dt.pixelStorei(j.UNPACK_IMAGE_HEIGHT,je.height),Dt.pixelStorei(j.UNPACK_SKIP_PIXELS,Zt),Dt.pixelStorei(j.UNPACK_SKIP_ROWS,le),Dt.pixelStorei(j.UNPACK_SKIP_IMAGES,_e);const bi=N.isDataArrayTexture||N.isData3DTexture,Xi=q.isDataArrayTexture||q.isData3DTexture;if(N.isDepthTexture){const ge=ne.get(N),ke=ne.get(q),ci=ne.get(ge.__renderTarget),un=ne.get(ke.__renderTarget);Dt.bindFramebuffer(j.READ_FRAMEBUFFER,ci.__webglFramebuffer),Dt.bindFramebuffer(j.DRAW_FRAMEBUFFER,un.__webglFramebuffer);for(let xn=0;xn<Gt;xn++)bi&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,ne.get(N).__webglTexture,st,_e+xn),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,ne.get(q).__webglTexture,Ut,hn+xn)),j.blitFramebuffer(Zt,le,Zt+Wt,le+Lt,Bt,Te,Bt+Wt,Te+Lt,j.DEPTH_BUFFER_BIT,j.NEAREST);Dt.bindFramebuffer(j.READ_FRAMEBUFFER,null),Dt.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(st!==0||N.isRenderTargetTexture||ne.has(N)){const ge=ne.get(N),ke=ne.get(q);Dt.bindFramebuffer(j.READ_FRAMEBUFFER,G),Dt.bindFramebuffer(j.DRAW_FRAMEBUFFER,tt);for(let ci=0;ci<Gt;ci++)bi?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,ge.__webglTexture,st,_e+ci):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,ge.__webglTexture,st),Xi?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,ke.__webglTexture,Ut,hn+ci):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,ke.__webglTexture,Ut),st!==0?j.blitFramebuffer(Zt,le,Zt+Wt,le+Lt,Bt,Te,Bt+Wt,Te+Lt,j.COLOR_BUFFER_BIT,j.NEAREST):Xi?j.copyTexSubImage3D(Qt,Ut,Bt,Te,hn+ci,Zt,le,Wt,Lt):j.copyTexSubImage2D(Qt,Ut,Bt,Te,Zt,le,Wt,Lt);Dt.bindFramebuffer(j.READ_FRAMEBUFFER,null),Dt.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else Xi?N.isDataTexture||N.isData3DTexture?j.texSubImage3D(Qt,Ut,Bt,Te,hn,Wt,Lt,Gt,Le,pn,je.data):q.isCompressedArrayTexture?j.compressedTexSubImage3D(Qt,Ut,Bt,Te,hn,Wt,Lt,Gt,Le,je.data):j.texSubImage3D(Qt,Ut,Bt,Te,hn,Wt,Lt,Gt,Le,pn,je):N.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,Ut,Bt,Te,Wt,Lt,Le,pn,je.data):N.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,Ut,Bt,Te,je.width,je.height,Le,je.data):j.texSubImage2D(j.TEXTURE_2D,Ut,Bt,Te,Wt,Lt,Le,pn,je);Dt.pixelStorei(j.UNPACK_ROW_LENGTH,zn),Dt.pixelStorei(j.UNPACK_IMAGE_HEIGHT,ze),Dt.pixelStorei(j.UNPACK_SKIP_PIXELS,Ya),Dt.pixelStorei(j.UNPACK_SKIP_ROWS,ce),Dt.pixelStorei(j.UNPACK_SKIP_IMAGES,xs),Ut===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&j.generateMipmap(Qt),Dt.unbindTexture()},this.initRenderTarget=function(N){ne.get(N).__webglFramebuffer===void 0&&re.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?re.setTextureCube(N,0):N.isData3DTexture?re.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?re.setTexture2DArray(N,0):re.setTexture2D(N,0),Dt.unbindTexture()},this.resetState=function(){k=0,X=0,lt=null,Dt.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorSpace=Oe._getDrawingBufferColorSpace(t),n.unpackColorSpace=Oe._getUnpackColorSpace()}}function dr(o){if(o===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return o}function uE(o,t){o.prototype=Object.create(t.prototype),o.prototype.constructor=o,o.__proto__=t}var Gi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},ju={duration:.5,overwrite:!1,delay:0},v_,Jn,fn,ra=1e8,en=1/ra,k0=Math.PI*2,LN=k0/4,ON=0,cE=Math.sqrt,PN=Math.cos,IN=Math.sin,kn=function(t){return typeof t=="string"},Mn=function(t){return typeof t=="function"},xr=function(t){return typeof t=="number"},x_=function(t){return typeof t>"u"},qa=function(t){return typeof t=="object"},xi=function(t){return t!==!1},S_=function(){return typeof window<"u"},nd=function(t){return Mn(t)||kn(t)},fE=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},ii=Array.isArray,FN=/random\([^)]+\)/g,zN=/,\s*/g,qy=/(?:-?\.?\d|\.)+/gi,dE=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,hl=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Xm=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,hE=/[+-]=-?[.\d]+/,BN=/[^,'"\[\]\s]+/gi,HN=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,gn,Oa,X0,y_,Vi={},Md={},pE,mE=function(t){return(Md=Tl(t,Vi))&&Ei},M_=function(t,n){return console.warn("Invalid property",t,"set to",n,"Missing plugin? gsap.registerPlugin()")},Zu=function(t,n){return!n&&console.warn(t)},_E=function(t,n){return t&&(Vi[t]=n)&&Md&&(Md[t]=n)||Vi},Ku=function(){return 0},GN={suppressEvents:!0,isStart:!0,kill:!1},fd={suppressEvents:!0,kill:!1},VN={suppressEvents:!0},E_={},ls=[],q0={},gE,Ii={},qm={},Wy=30,dd=[],T_="",b_=function(t){var n=t[0],a,s;if(qa(n)||Mn(n)||(t=[t]),!(a=(n._gsap||{}).harness)){for(s=dd.length;s--&&!dd[s].targetTest(n););a=dd[s]}for(s=t.length;s--;)t[s]&&(t[s]._gsap||(t[s]._gsap=new BE(t[s],a)))||t.splice(s,1);return t},Qs=function(t){return t._gsap||b_(sa(t))[0]._gsap},vE=function(t,n,a){return(a=t[n])&&Mn(a)?t[n]():x_(a)&&t.getAttribute&&t.getAttribute(n)||a},Si=function(t,n){return(t=t.split(",")).forEach(n)||t},Tn=function(t){return Math.round(t*1e5)/1e5||0},_n=function(t){return Math.round(t*1e7)/1e7||0},gl=function(t,n){var a=n.charAt(0),s=parseFloat(n.substr(2));return t=parseFloat(t),a==="+"?t+s:a==="-"?t-s:a==="*"?t*s:t/s},kN=function(t,n){for(var a=n.length,s=0;t.indexOf(n[s])<0&&++s<a;);return s<a},Ed=function(){var t=ls.length,n=ls.slice(0),a,s;for(q0={},ls.length=0,a=0;a<t;a++)s=n[a],s&&s._lazy&&(s.render(s._lazy[0],s._lazy[1],!0)._lazy=0)},A_=function(t){return!!(t._initted||t._startAt||t.add)},xE=function(t,n,a,s){ls.length&&!Jn&&Ed(),t.render(n,a,!!(Jn&&n<0&&A_(t))),ls.length&&!Jn&&Ed()},SE=function(t){var n=parseFloat(t);return(n||n===0)&&(t+"").match(BN).length<2?n:kn(t)?t.trim():t},yE=function(t){return t},ki=function(t,n){for(var a in n)a in t||(t[a]=n[a]);return t},XN=function(t){return function(n,a){for(var s in a)s in n||s==="duration"&&t||s==="ease"||(n[s]=a[s])}},Tl=function(t,n){for(var a in n)t[a]=n[a];return t},Yy=function o(t,n){for(var a in n)a!=="__proto__"&&a!=="constructor"&&a!=="prototype"&&(t[a]=qa(n[a])?o(t[a]||(t[a]={}),n[a]):n[a]);return t},Td=function(t,n){var a={},s;for(s in t)s in n||(a[s]=t[s]);return a},Hu=function(t){var n=t.parent||gn,a=t.keyframes?XN(ii(t.keyframes)):ki;if(xi(t.inherit))for(;n;)a(t,n.vars.defaults),n=n.parent||n._dp;return t},qN=function(t,n){for(var a=t.length,s=a===n.length;s&&a--&&t[a]===n[a];);return a<0},ME=function(t,n,a,s,u){var c=t[s],d;if(u)for(d=n[u];c&&c[u]>d;)c=c._prev;return c?(n._next=c._next,c._next=n):(n._next=t[a],t[a]=n),n._next?n._next._prev=n:t[s]=n,n._prev=c,n.parent=n._dp=t,n},Id=function(t,n,a,s){a===void 0&&(a="_first"),s===void 0&&(s="_last");var u=n._prev,c=n._next;u?u._next=c:t[a]===n&&(t[a]=c),c?c._prev=u:t[s]===n&&(t[s]=u),n._next=n._prev=n.parent=null},ps=function(t,n){t.parent&&(!n||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},Js=function(t,n){if(t&&(!n||n._end>t._dur||n._start<0))for(var a=t;a;)a._dirty=1,a=a.parent;return t},WN=function(t){for(var n=t.parent;n&&n.parent;)n._dirty=1,n.totalDuration(),n=n.parent;return t},W0=function(t,n,a,s){return t._startAt&&(Jn?t._startAt.revert(fd):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(n,!0,s))},YN=function o(t){return!t||t._ts&&o(t.parent)},jy=function(t){return t._repeat?bl(t._tTime,t=t.duration()+t._rDelay)*t:0},bl=function(t,n){var a=Math.floor(t=_n(t/n));return t&&a===t?a-1:a},bd=function(t,n){return(t-n._start)*n._ts+(n._ts>=0?0:n._dirty?n.totalDuration():n._tDur)},Fd=function(t){return t._end=_n(t._start+(t._tDur/Math.abs(t._ts||t._rts||en)||0))},zd=function(t,n){var a=t._dp;return a&&a.smoothChildTiming&&t._ts&&(t._start=_n(a._time-(t._ts>0?n/t._ts:((t._dirty?t.totalDuration():t._tDur)-n)/-t._ts)),Fd(t),a._dirty||Js(a,t)),t},EE=function(t,n){var a;if((n._time||!n._dur&&n._initted||n._start<t._time&&(n._dur||!n.add))&&(a=bd(t.rawTime(),n),(!n._dur||uc(0,n.totalDuration(),a)-n._tTime>en)&&n.render(a,!0)),Js(t,n)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(a=t;a._dp;)a.rawTime()>=0&&a.totalTime(a._tTime),a=a._dp;t._zTime=-en}},za=function(t,n,a,s){return n.parent&&ps(n),n._start=_n((xr(a)?a:!a&&Ad(n)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:a||t!==gn?na(t,a,n):t._time)+n._delay),n._end=_n(n._start+(n.totalDuration()/Math.abs(n.timeScale())||0)),ME(t,n,"_first","_last",t._sort?"_start":0),Ad(n)||(t._recent=n),s||EE(t,n),t._ts<0&&zd(t,t._tTime),t},TE=function(t,n){return(Vi.ScrollTrigger||M_("scrollTrigger",n))&&Vi.ScrollTrigger.create(n,t)},bE=function(t,n,a,s,u){if(C_(t,n,u),!t._initted)return 1;if(!a&&t._pt&&!Jn&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&gE!==Fi.frame)return ls.push(t),t._lazy=[u,s],1},jN=function o(t){var n=t.parent;return n&&n._ts&&n._initted&&!n._lock&&(n.rawTime()<0||o(n))},Ad=function(t){var n=t.data;return n==="isFromStart"||n==="isStart"},ZN=function(t,n,a,s){var u=t.ratio,c=n<0||!n&&(!t._start&&jN(t)&&!(!t._initted&&Ad(t))||(t._ts<0||t._dp._ts<0)&&!Ad(t))?0:1,d=t._rDelay,p=0,m,_,g;if(d&&t._repeat&&(p=uc(0,t._tDur,n),_=bl(p,d),t._yoyo&&_&1&&(c=1-c),_!==bl(t._tTime,d)&&(u=1-c,t.vars.repeatRefresh&&t._initted&&t.invalidate())),c!==u||Jn||s||t._zTime===en||!n&&t._zTime){if(!t._initted&&bE(t,n,s,a,p))return;for(g=t._zTime,t._zTime=n||(a?en:0),a||(a=n&&!g),t.ratio=c,t._from&&(c=1-c),t._time=0,t._tTime=p,m=t._pt;m;)m.r(c,m.d),m=m._next;n<0&&W0(t,n,a,!0),t._onUpdate&&!a&&zi(t,"onUpdate"),p&&t._repeat&&!a&&t.parent&&zi(t,"onRepeat"),(n>=t._tDur||n<0)&&t.ratio===c&&(c&&ps(t,1),!a&&!Jn&&(zi(t,c?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=n)},KN=function(t,n,a){var s;if(a>n)for(s=t._first;s&&s._start<=a;){if(s.data==="isPause"&&s._start>n)return s;s=s._next}else for(s=t._last;s&&s._start>=a;){if(s.data==="isPause"&&s._start<n)return s;s=s._prev}},Al=function(t,n,a,s){var u=t._repeat,c=_n(n)||0,d=t._tTime/t._tDur;return d&&!s&&(t._time*=c/t._dur),t._dur=c,t._tDur=u?u<0?1e10:_n(c*(u+1)+t._rDelay*u):c,d>0&&!s&&zd(t,t._tTime=t._tDur*d),t.parent&&Fd(t),a||Js(t.parent,t),t},Zy=function(t){return t instanceof _i?Js(t):Al(t,t._dur)},QN={_start:0,endTime:Ku,totalDuration:Ku},na=function o(t,n,a){var s=t.labels,u=t._recent||QN,c=t.duration()>=ra?u.endTime(!1):t._dur,d,p,m;return kn(n)&&(isNaN(n)||n in s)?(p=n.charAt(0),m=n.substr(-1)==="%",d=n.indexOf("="),p==="<"||p===">"?(d>=0&&(n=n.replace(/=/,"")),(p==="<"?u._start:u.endTime(u._repeat>=0))+(parseFloat(n.substr(1))||0)*(m?(d<0?u:a).totalDuration()/100:1)):d<0?(n in s||(s[n]=c),s[n]):(p=parseFloat(n.charAt(d-1)+n.substr(d+1)),m&&a&&(p=p/100*(ii(a)?a[0]:a).totalDuration()),d>1?o(t,n.substr(0,d-1),a)+p:c+p)):n==null?c:+n},Gu=function(t,n,a){var s=xr(n[1]),u=(s?2:1)+(t<2?0:1),c=n[u],d,p;if(s&&(c.duration=n[1]),c.parent=a,t){for(d=c,p=a;p&&!("immediateRender"in d);)d=p.vars.defaults||{},p=xi(p.vars.inherit)&&p.parent;c.immediateRender=xi(d.immediateRender),t<2?c.runBackwards=1:c.startAt=n[u-1]}return new Dn(n[0],c,n[u+1])},gs=function(t,n){return t||t===0?n(t):n},uc=function(t,n,a){return a<t?t:a>n?n:a},ni=function(t,n){return!kn(t)||!(n=HN.exec(t))?"":n[1]},JN=function(t,n,a){return gs(a,function(s){return uc(t,n,s)})},Y0=[].slice,AE=function(t,n){return t&&qa(t)&&"length"in t&&(!n&&!t.length||t.length-1 in t&&qa(t[0]))&&!t.nodeType&&t!==Oa},$N=function(t,n,a){return a===void 0&&(a=[]),t.forEach(function(s){var u;return kn(s)&&!n||AE(s,1)?(u=a).push.apply(u,sa(s)):a.push(s)})||a},sa=function(t,n,a){return fn&&!n&&fn.selector?fn.selector(t):kn(t)&&!a&&(X0||!Rl())?Y0.call((n||y_).querySelectorAll(t),0):ii(t)?$N(t,a):AE(t)?Y0.call(t,0):t?[t]:[]},j0=function(t){return t=sa(t)[0]||Zu("Invalid scope")||{},function(n){var a=t.current||t.nativeElement||t;return sa(n,a.querySelectorAll?a:a===t?Zu("Invalid scope")||y_.createElement("div"):t)}},RE=function(t){return t.sort(function(){return .5-Math.random()})},CE=function(t){if(Mn(t))return t;var n=qa(t)?t:{each:t},a=$s(n.ease),s=n.from||0,u=parseFloat(n.base)||0,c={},d=s>0&&s<1,p=isNaN(s)||d,m=n.axis,_=s,g=s;return kn(s)?_=g={center:.5,edges:.5,end:1}[s]||0:!d&&p&&(_=s[0],g=s[1]),function(v,x,T){var y=(T||n).length,S=c[y],E,A,O,D,L,P,b,C,H;if(!S){if(H=n.grid==="auto"?0:(n.grid||[1,ra])[1],!H){for(b=-ra;b<(b=T[H++].getBoundingClientRect().left)&&H<y;);H<y&&H--}for(S=c[y]=[],E=p?Math.min(H,y)*_-.5:s%H,A=H===ra?0:p?y*g/H-.5:s/H|0,b=0,C=ra,P=0;P<y;P++)O=P%H-E,D=A-(P/H|0),S[P]=L=m?Math.abs(m==="y"?D:O):cE(O*O+D*D),L>b&&(b=L),L<C&&(C=L);s==="random"&&RE(S),S.max=b-C,S.min=C,S.v=y=(parseFloat(n.amount)||parseFloat(n.each)*(H>y?y-1:m?m==="y"?y/H:H:Math.max(H,y/H))||0)*(s==="edges"?-1:1),S.b=y<0?u-y:u,S.u=ni(n.amount||n.each)||0,a=a&&y<0?dD(a):a}return y=(S[v]-S.min)/S.max||0,_n(S.b+(a?a(y):y)*S.v)+S.u}},Z0=function(t){var n=Math.pow(10,((t+"").split(".")[1]||"").length);return function(a){var s=_n(Math.round(parseFloat(a)/t)*t*n);return(s-s%1)/n+(xr(a)?0:ni(a))}},wE=function(t,n){var a=ii(t),s,u;return!a&&qa(t)&&(s=a=t.radius||ra,t.values?(t=sa(t.values),(u=!xr(t[0]))&&(s*=s)):t=Z0(t.increment)),gs(n,a?Mn(t)?function(c){return u=t(c),Math.abs(u-c)<=s?u:c}:function(c){for(var d=parseFloat(u?c.x:c),p=parseFloat(u?c.y:0),m=ra,_=0,g=t.length,v,x;g--;)u?(v=t[g].x-d,x=t[g].y-p,v=v*v+x*x):v=Math.abs(t[g]-d),v<m&&(m=v,_=g);return _=!s||m<=s?t[_]:c,u||_===c||xr(c)?_:_+ni(c)}:Z0(t))},NE=function(t,n,a,s){return gs(ii(t)?!n:a===!0?!!(a=0):!s,function(){return ii(t)?t[~~(Math.random()*t.length)]:(a=a||1e-5)&&(s=a<1?Math.pow(10,(a+"").length-2):1)&&Math.floor(Math.round((t-a/2+Math.random()*(n-t+a*.99))/a)*a*s)/s})},tD=function(){for(var t=arguments.length,n=new Array(t),a=0;a<t;a++)n[a]=arguments[a];return function(s){return n.reduce(function(u,c){return c(u)},s)}},eD=function(t,n){return function(a){return t(parseFloat(a))+(n||ni(a))}},nD=function(t,n,a){return UE(t,n,0,1,a)},DE=function(t,n,a){return gs(a,function(s){return t[~~n(s)]})},iD=function o(t,n,a){var s=n-t;return ii(t)?DE(t,o(0,t.length),n):gs(a,function(u){return(s+(u-t)%s)%s+t})},aD=function o(t,n,a){var s=n-t,u=s*2;return ii(t)?DE(t,o(0,t.length-1),n):gs(a,function(c){return c=(u+(c-t)%u)%u||0,t+(c>s?u-c:c)})},Qu=function(t){return t.replace(FN,function(n){var a=n.indexOf("[")+1,s=n.substring(a||7,a?n.indexOf("]"):n.length-1).split(zN);return NE(a?s:+s[0],a?0:+s[1],+s[2]||1e-5)})},UE=function(t,n,a,s,u){var c=n-t,d=s-a;return gs(u,function(p){return a+((p-t)/c*d||0)})},rD=function o(t,n,a,s){var u=isNaN(t+n)?0:function(x){return(1-x)*t+x*n};if(!u){var c=kn(t),d={},p,m,_,g,v;if(a===!0&&(s=1)&&(a=null),c)t={p:t},n={p:n};else if(ii(t)&&!ii(n)){for(_=[],g=t.length,v=g-2,m=1;m<g;m++)_.push(o(t[m-1],t[m]));g--,u=function(T){T*=g;var y=Math.min(v,~~T);return _[y](T-y)},a=n}else s||(t=Tl(ii(t)?[]:{},t));if(!_){for(p in n)R_.call(d,t,p,"get",n[p]);u=function(T){return D_(T,d)||(c?t.p:t)}}}return gs(a,u)},Ky=function(t,n,a){var s=t.labels,u=ra,c,d,p;for(c in s)d=s[c]-n,d<0==!!a&&d&&u>(d=Math.abs(d))&&(p=c,u=d);return p},zi=function(t,n,a){var s=t.vars,u=s[n],c=fn,d=t._ctx,p,m,_;if(u)return p=s[n+"Params"],m=s.callbackScope||t,a&&ls.length&&Ed(),d&&(fn=d),_=p?u.apply(m,p):u.call(m),fn=c,_},Pu=function(t){return ps(t),t.scrollTrigger&&t.scrollTrigger.kill(!!Jn),t.progress()<1&&zi(t,"onInterrupt"),t},pl,LE=[],OE=function(t){if(t)if(t=!t.name&&t.default||t,S_()||t.headless){var n=t.name,a=Mn(t),s=n&&!a&&t.init?function(){this._props=[]}:t,u={init:Ku,render:D_,add:R_,kill:MD,modifier:yD,rawVars:0},c={targetTest:0,get:0,getSetter:N_,aliases:{},register:0};if(Rl(),t!==s){if(Ii[n])return;ki(s,ki(Td(t,u),c)),Tl(s.prototype,Tl(u,Td(t,c))),Ii[s.prop=n]=s,t.targetTest&&(dd.push(s),E_[n]=1),n=(n==="css"?"CSS":n.charAt(0).toUpperCase()+n.substr(1))+"Plugin"}_E(n,s),t.register&&t.register(Ei,s,yi)}else LE.push(t)},rn=255,Iu={aqua:[0,rn,rn],lime:[0,rn,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,rn],navy:[0,0,128],white:[rn,rn,rn],olive:[128,128,0],yellow:[rn,rn,0],orange:[rn,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[rn,0,0],pink:[rn,192,203],cyan:[0,rn,rn],transparent:[rn,rn,rn,0]},Wm=function(t,n,a){return t+=t<0?1:t>1?-1:0,(t*6<1?n+(a-n)*t*6:t<.5?a:t*3<2?n+(a-n)*(2/3-t)*6:n)*rn+.5|0},PE=function(t,n,a){var s=t?xr(t)?[t>>16,t>>8&rn,t&rn]:0:Iu.black,u,c,d,p,m,_,g,v,x,T;if(!s){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),Iu[t])s=Iu[t];else if(t.charAt(0)==="#"){if(t.length<6&&(u=t.charAt(1),c=t.charAt(2),d=t.charAt(3),t="#"+u+u+c+c+d+d+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return s=parseInt(t.substr(1,6),16),[s>>16,s>>8&rn,s&rn,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),s=[t>>16,t>>8&rn,t&rn]}else if(t.substr(0,3)==="hsl"){if(s=T=t.match(qy),!n)p=+s[0]%360/360,m=+s[1]/100,_=+s[2]/100,c=_<=.5?_*(m+1):_+m-_*m,u=_*2-c,s.length>3&&(s[3]*=1),s[0]=Wm(p+1/3,u,c),s[1]=Wm(p,u,c),s[2]=Wm(p-1/3,u,c);else if(~t.indexOf("="))return s=t.match(dE),a&&s.length<4&&(s[3]=1),s}else s=t.match(qy)||Iu.transparent;s=s.map(Number)}return n&&!T&&(u=s[0]/rn,c=s[1]/rn,d=s[2]/rn,g=Math.max(u,c,d),v=Math.min(u,c,d),_=(g+v)/2,g===v?p=m=0:(x=g-v,m=_>.5?x/(2-g-v):x/(g+v),p=g===u?(c-d)/x+(c<d?6:0):g===c?(d-u)/x+2:(u-c)/x+4,p*=60),s[0]=~~(p+.5),s[1]=~~(m*100+.5),s[2]=~~(_*100+.5)),a&&s.length<4&&(s[3]=1),s},IE=function(t){var n=[],a=[],s=-1;return t.split(us).forEach(function(u){var c=u.match(hl)||[];n.push.apply(n,c),a.push(s+=c.length+1)}),n.c=a,n},Qy=function(t,n,a){var s="",u=(t+s).match(us),c=n?"hsla(":"rgba(",d=0,p,m,_,g;if(!u)return t;if(u=u.map(function(v){return(v=PE(v,n,1))&&c+(n?v[0]+","+v[1]+"%,"+v[2]+"%,"+v[3]:v.join(","))+")"}),a&&(_=IE(t),p=a.c,p.join(s)!==_.c.join(s)))for(m=t.replace(us,"1").split(hl),g=m.length-1;d<g;d++)s+=m[d]+(~p.indexOf(d)?u.shift()||c+"0,0,0,0)":(_.length?_:u.length?u:a).shift());if(!m)for(m=t.split(us),g=m.length-1;d<g;d++)s+=m[d]+u[d];return s+m[g]},us=(function(){var o="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in Iu)o+="|"+t+"\\b";return new RegExp(o+")","gi")})(),sD=/hsl[a]?\(/,FE=function(t){var n=t.join(" "),a;if(us.lastIndex=0,us.test(n))return a=sD.test(n),t[1]=Qy(t[1],a),t[0]=Qy(t[0],a,IE(t[1])),!0},Ju,Fi=(function(){var o=Date.now,t=500,n=33,a=o(),s=a,u=1e3/240,c=u,d=[],p,m,_,g,v,x,T=function y(S){var E=o()-s,A=S===!0,O,D,L,P;if((E>t||E<0)&&(a+=E-n),s+=E,L=s-a,O=L-c,(O>0||A)&&(P=++g.frame,v=L-g.time*1e3,g.time=L=L/1e3,c+=O+(O>=u?0:u-O),D=1),A||(p=m(y)),D)for(x=0;x<d.length;x++)d[x](L,v,P,S)};return g={time:0,frame:0,tick:function(){T(!0)},deltaRatio:function(S){return v/(1e3/(S||60))},wake:function(){pE&&(!X0&&S_()&&(Oa=X0=window,y_=Oa.document||{},Vi.gsap=Ei,(Oa.gsapVersions||(Oa.gsapVersions=[])).push(Ei.version),mE(Md||Oa.GreenSockGlobals||!Oa.gsap&&Oa||{}),LE.forEach(OE)),_=typeof requestAnimationFrame<"u"&&requestAnimationFrame,p&&g.sleep(),m=_||function(S){return setTimeout(S,c-g.time*1e3+1|0)},Ju=1,T(2))},sleep:function(){(_?cancelAnimationFrame:clearTimeout)(p),Ju=0,m=Ku},lagSmoothing:function(S,E){t=S||1/0,n=Math.min(E||33,t)},fps:function(S){u=1e3/(S||240),c=g.time*1e3+u},add:function(S,E,A){var O=E?function(D,L,P,b){S(D,L,P,b),g.remove(O)}:S;return g.remove(S),d[A?"unshift":"push"](O),Rl(),O},remove:function(S,E){~(E=d.indexOf(S))&&d.splice(E,1)&&x>=E&&x--},_listeners:d},g})(),Rl=function(){return!Ju&&Fi.wake()},Ie={},oD=/^[\d.\-M][\d.\-,\s]/,lD=/["']/g,uD=function(t){for(var n={},a=t.substr(1,t.length-3).split(":"),s=a[0],u=1,c=a.length,d,p,m;u<c;u++)p=a[u],d=u!==c-1?p.lastIndexOf(","):p.length,m=p.substr(0,d),n[s]=isNaN(m)?m.replace(lD,"").trim():+m,s=p.substr(d+1).trim();return n},cD=function(t){var n=t.indexOf("(")+1,a=t.indexOf(")"),s=t.indexOf("(",n);return t.substring(n,~s&&s<a?t.indexOf(")",a+1):a)},fD=function(t){var n=(t+"").split("("),a=Ie[n[0]];return a&&n.length>1&&a.config?a.config.apply(null,~t.indexOf("{")?[uD(n[1])]:cD(t).split(",").map(SE)):Ie._CE&&oD.test(t)?Ie._CE("",t):a},dD=function(t){return function(n){return 1-t(1-n)}},$s=function(t,n){return t&&(Mn(t)?t:Ie[t]||fD(t))||n},so=function(t,n,a,s){a===void 0&&(a=function(p){return 1-n(1-p)}),s===void 0&&(s=function(p){return p<.5?n(p*2)/2:1-n((1-p)*2)/2});var u={easeIn:n,easeOut:a,easeInOut:s},c;return Si(t,function(d){Ie[d]=Vi[d]=u,Ie[c=d.toLowerCase()]=a;for(var p in u)Ie[c+(p==="easeIn"?".in":p==="easeOut"?".out":".inOut")]=Ie[d+"."+p]=u[p]}),u},zE=function(t){return function(n){return n<.5?(1-t(1-n*2))/2:.5+t((n-.5)*2)/2}},Ym=function o(t,n,a){var s=n>=1?n:1,u=(a||(t?.3:.45))/(n<1?n:1),c=u/k0*(Math.asin(1/s)||0),d=function(_){return _===1?1:s*Math.pow(2,-10*_)*IN((_-c)*u)+1},p=t==="out"?d:t==="in"?function(m){return 1-d(1-m)}:zE(d);return u=k0/u,p.config=function(m,_){return o(t,m,_)},p},jm=function o(t,n){n===void 0&&(n=1.70158);var a=function(c){return c?--c*c*((n+1)*c+n)+1:0},s=t==="out"?a:t==="in"?function(u){return 1-a(1-u)}:zE(a);return s.config=function(u){return o(t,u)},s};Si("Linear,Quad,Cubic,Quart,Quint,Strong",function(o,t){var n=t<5?t+1:t;so(o+",Power"+(n-1),t?function(a){return Math.pow(a,n)}:function(a){return a},function(a){return 1-Math.pow(1-a,n)},function(a){return a<.5?Math.pow(a*2,n)/2:1-Math.pow((1-a)*2,n)/2})});Ie.Linear.easeNone=Ie.none=Ie.Linear.easeIn;so("Elastic",Ym("in"),Ym("out"),Ym());(function(o,t){var n=1/t,a=2*n,s=2.5*n,u=function(d){return d<n?o*d*d:d<a?o*Math.pow(d-1.5/t,2)+.75:d<s?o*(d-=2.25/t)*d+.9375:o*Math.pow(d-2.625/t,2)+.984375};so("Bounce",function(c){return 1-u(1-c)},u)})(7.5625,2.75);so("Expo",function(o){return Math.pow(2,10*(o-1))*o+o*o*o*o*o*o*(1-o)});so("Circ",function(o){return-(cE(1-o*o)-1)});so("Sine",function(o){return o===1?1:-PN(o*LN)+1});so("Back",jm("in"),jm("out"),jm());Ie.SteppedEase=Ie.steps=Vi.SteppedEase={config:function(t,n){t===void 0&&(t=1);var a=1/t,s=t+(n?0:1),u=n?1:0,c=1-en;return function(d){return((s*uc(0,c,d)|0)+u)*a}}};ju.ease=Ie["quad.out"];Si("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(o){return T_+=o+","+o+"Params,"});var BE=function(t,n){this.id=ON++,t._gsap=this,this.target=t,this.harness=n,this.get=n?n.get:vE,this.set=n?n.getSetter:N_},$u=(function(){function o(n){this.vars=n,this._delay=+n.delay||0,(this._repeat=n.repeat===1/0?-2:n.repeat||0)&&(this._rDelay=n.repeatDelay||0,this._yoyo=!!n.yoyo||!!n.yoyoEase),this._ts=1,Al(this,+n.duration,1,1),this.data=n.data,fn&&(this._ctx=fn,fn.data.push(this)),Ju||Fi.wake()}var t=o.prototype;return t.delay=function(a){return a||a===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+a-this._delay),this._delay=a,this):this._delay},t.duration=function(a){return arguments.length?this.totalDuration(this._repeat>0?a+(a+this._rDelay)*this._repeat:a):this.totalDuration()&&this._dur},t.totalDuration=function(a){return arguments.length?(this._dirty=0,Al(this,this._repeat<0?a:(a-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(a,s){if(Rl(),!arguments.length)return this._tTime;var u=this._dp;if(u&&u.smoothChildTiming&&this._ts){for(zd(this,a),!u._dp||u.parent||EE(u,this);u&&u.parent;)u.parent._time!==u._start+(u._ts>=0?u._tTime/u._ts:(u.totalDuration()-u._tTime)/-u._ts)&&u.totalTime(u._tTime,!0),u=u.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&a<this._tDur||this._ts<0&&a>0||!this._tDur&&!a)&&za(this._dp,this,this._start-this._delay)}return(this._tTime!==a||!this._dur&&!s||this._initted&&Math.abs(this._zTime)===en||!this._initted&&this._dur&&a||!a&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=a),xE(this,a,s)),this},t.time=function(a,s){return arguments.length?this.totalTime(Math.min(this.totalDuration(),a+jy(this))%(this._dur+this._rDelay)||(a?this._dur:0),s):this._time},t.totalProgress=function(a,s){return arguments.length?this.totalTime(this.totalDuration()*a,s):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(a,s){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-a:a)+jy(this),s):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(a,s){var u=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(a-1)*u,s):this._repeat?bl(this._tTime,u)+1:1},t.timeScale=function(a,s){if(!arguments.length)return this._rts===-en?0:this._rts;if(this._rts===a)return this;var u=this.parent&&this._ts?bd(this.parent._time,this):this._tTime,c=this._rts<0;this._rts=+a||0,this._ts=this._ps||a===-en?0:this._rts;var d=this.totalDuration();return(c!==this._rts<0||u>0&&u<d)&&this.totalTime(uc(-Math.abs(this._delay),d,u),s!==!1),Fd(this),WN(this)},t.paused=function(a){if(!arguments.length)return this._ps;if(this._ps!==a)if(this._ps=a,a)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Rl(),this._ts=this._rts;var s=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,u=this.progress()===1&&Math.abs(this._zTime)!==en,c;if(u)for(this._tTime-=en,c=this._first;c;){if(!c._dur&&c._zTime<0&&c._ts&&c._start<=s+en){u=!1;break}c=c._next}this.totalTime(s,u)}return this},t.startTime=function(a){if(arguments.length){this._start=_n(a);var s=this.parent||this._dp;return s&&(s._sort||!this.parent)&&za(s,this,this._start-this._delay),this}return this._start},t.endTime=function(a){return this._start+(xi(a)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(a){var s=this.parent||this._dp;return s?a&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?bd(s.rawTime(a),this):this._tTime:this._tTime},t.revert=function(a){a===void 0&&(a=VN);var s=Jn;return Jn=a,A_(this)&&(this.timeline&&this.timeline.revert(a),this.totalTime(-.01,a.suppressEvents)),this.data!=="nested"&&a.kill!==!1&&this.kill(),Jn=s,this},t.globalTime=function(a){for(var s=this,u=arguments.length?a:s.rawTime();s;)u=s._start+u/(Math.abs(s._ts)||1),s=s._dp;return!this.parent&&this._sat?this._sat.globalTime(a):u},t.repeat=function(a){return arguments.length?(this._repeat=a===1/0?-2:a,Zy(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(a){if(arguments.length){var s=this._time;return this._rDelay=a,Zy(this),s?this.time(s):this}return this._rDelay},t.yoyo=function(a){return arguments.length?(this._yoyo=a,this):this._yoyo},t.seek=function(a,s){return this.totalTime(na(this,a),xi(s))},t.restart=function(a,s){return this.play().totalTime(a?-this._delay:0,xi(s)),this._dur||(this._zTime=-en),this},t.play=function(a,s){return a!=null&&this.seek(a,s),this.reversed(!1).paused(!1)},t.reverse=function(a,s){return a!=null&&this.seek(a||this.totalDuration(),s),this.reversed(!0).paused(!1)},t.pause=function(a,s){return a!=null&&this.seek(a,s),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(a){return arguments.length?(!!a!==this.reversed()&&this.timeScale(-this._rts||(a?-en:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-en,this},t.isActive=function(){var a=this.parent||this._dp,s=this._start,u;return!!(!a||this._ts&&this._initted&&a.isActive()&&(u=a.rawTime(!0))>=s&&u<this.endTime(!0)-en)},t.eventCallback=function(a,s,u){var c=this.vars;return arguments.length>1?(s?(c[a]=s,u&&(c[a+"Params"]=u),a==="onUpdate"&&(this._onUpdate=s)):delete c[a],this):c[a]},t.then=function(a){var s=this,u=s._prom;return new Promise(function(c){var d=Mn(a)?a:yE,p=function(){var _=s.then;s.then=null,u&&u(),Mn(d)&&(d=d(s))&&(d.then||d===s)&&(s.then=_),c(d),s.then=_};s._initted&&s.totalProgress()===1&&s._ts>=0||!s._tTime&&s._ts<0?p():s._prom=p})},t.kill=function(){Pu(this)},o})();ki($u.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-en,_prom:0,_ps:!1,_rts:1});var _i=(function(o){uE(t,o);function t(a,s){var u;return a===void 0&&(a={}),u=o.call(this,a)||this,u.labels={},u.smoothChildTiming=!!a.smoothChildTiming,u.autoRemoveChildren=!!a.autoRemoveChildren,u._sort=xi(a.sortChildren),gn&&za(a.parent||gn,dr(u),s),a.reversed&&u.reverse(),a.paused&&u.paused(!0),a.scrollTrigger&&TE(dr(u),a.scrollTrigger),u}var n=t.prototype;return n.to=function(s,u,c){return Gu(0,arguments,this),this},n.from=function(s,u,c){return Gu(1,arguments,this),this},n.fromTo=function(s,u,c,d){return Gu(2,arguments,this),this},n.set=function(s,u,c){return u.duration=0,u.parent=this,Hu(u).repeatDelay||(u.repeat=0),u.immediateRender=!!u.immediateRender,new Dn(s,u,na(this,c),1),this},n.call=function(s,u,c){return za(this,Dn.delayedCall(0,s,u),c)},n.staggerTo=function(s,u,c,d,p,m,_){return c.duration=u,c.stagger=c.stagger||d,c.onComplete=m,c.onCompleteParams=_,c.parent=this,new Dn(s,c,na(this,p)),this},n.staggerFrom=function(s,u,c,d,p,m,_){return c.runBackwards=1,Hu(c).immediateRender=xi(c.immediateRender),this.staggerTo(s,u,c,d,p,m,_)},n.staggerFromTo=function(s,u,c,d,p,m,_,g){return d.startAt=c,Hu(d).immediateRender=xi(d.immediateRender),this.staggerTo(s,u,d,p,m,_,g)},n.render=function(s,u,c){var d=this._time,p=this._dirty?this.totalDuration():this._tDur,m=this._dur,_=s<=0?0:_n(s),g=this._zTime<0!=s<0&&(this._initted||!m),v,x,T,y,S,E,A,O,D,L,P,b;if(this!==gn&&_>p&&s>=0&&(_=p),_!==this._tTime||c||g){if(d!==this._time&&m&&(_+=this._time-d,s+=this._time-d),v=_,D=this._start,O=this._ts,E=!O,g&&(m||(d=this._zTime),(s||!u)&&(this._zTime=s)),this._repeat){if(P=this._yoyo,S=m+this._rDelay,this._repeat<-1&&s<0)return this.totalTime(S*100+s,u,c);if(v=_n(_%S),_===p?(y=this._repeat,v=m):(L=_n(_/S),y=~~L,y&&y===L&&(v=m,y--),v>m&&(v=m)),L=bl(this._tTime,S),!d&&this._tTime&&L!==y&&this._tTime-L*S-this._dur<=0&&(L=y),P&&y&1&&(v=m-v,b=1),y!==L&&!this._lock){var C=P&&L&1,H=C===(P&&y&1);if(y<L&&(C=!C),d=C?0:_%m?m:_,this._lock=1,this.render(d||(b?0:_n(y*S)),u,!m)._lock=0,this._tTime=_,!u&&this.parent&&zi(this,"onRepeat"),this.vars.repeatRefresh&&!b&&(this.invalidate()._lock=1,L=y),d&&d!==this._time||E!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(m=this._dur,p=this._tDur,H&&(this._lock=2,d=C?m:-1e-4,this.render(d,!0),this.vars.repeatRefresh&&!b&&this.invalidate()),this._lock=0,!this._ts&&!E)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(A=KN(this,_n(d),_n(v)),A&&(_-=v-(v=A._start))),this._tTime=_,this._time=v,this._act=!!O,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=s,d=0),!d&&_&&m&&!u&&!L&&(zi(this,"onStart"),this._tTime!==_))return this;if(v>=d&&s>=0)for(x=this._first;x;){if(T=x._next,(x._act||v>=x._start)&&x._ts&&A!==x){if(x.parent!==this)return this.render(s,u,c);if(x.render(x._ts>0?(v-x._start)*x._ts:(x._dirty?x.totalDuration():x._tDur)+(v-x._start)*x._ts,u,c),v!==this._time||!this._ts&&!E){A=0,T&&(_+=this._zTime=-en);break}}x=T}else{x=this._last;for(var z=s<0?s:v;x;){if(T=x._prev,(x._act||z<=x._end)&&x._ts&&A!==x){if(x.parent!==this)return this.render(s,u,c);if(x.render(x._ts>0?(z-x._start)*x._ts:(x._dirty?x.totalDuration():x._tDur)+(z-x._start)*x._ts,u,c||Jn&&A_(x)),v!==this._time||!this._ts&&!E){A=0,T&&(_+=this._zTime=z?-en:en);break}}x=T}}if(A&&!u&&(this.pause(),A.render(v>=d?0:-en)._zTime=v>=d?1:-1,this._ts))return this._start=D,Fd(this),this.render(s,u,c);this._onUpdate&&!u&&zi(this,"onUpdate",!0),(_===p&&this._tTime>=this.totalDuration()||!_&&d)&&(D===this._start||Math.abs(O)!==Math.abs(this._ts))&&(this._lock||((s||!m)&&(_===p&&this._ts>0||!_&&this._ts<0)&&ps(this,1),!u&&!(s<0&&!d)&&(_||d||!p)&&(zi(this,_===p&&s>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(_<p&&this.timeScale()>0)&&this._prom())))}return this},n.add=function(s,u){var c=this;if(xr(u)||(u=na(this,u,s)),!(s instanceof $u)){if(ii(s))return s.forEach(function(d){return c.add(d,u)}),this;if(kn(s))return this.addLabel(s,u);if(Mn(s))s=Dn.delayedCall(0,s);else return this}return this!==s?za(this,s,u):this},n.getChildren=function(s,u,c,d){s===void 0&&(s=!0),u===void 0&&(u=!0),c===void 0&&(c=!0),d===void 0&&(d=-ra);for(var p=[],m=this._first;m;)m._start>=d&&(m instanceof Dn?u&&p.push(m):(c&&p.push(m),s&&p.push.apply(p,m.getChildren(!0,u,c)))),m=m._next;return p},n.getById=function(s){for(var u=this.getChildren(1,1,1),c=u.length;c--;)if(u[c].vars.id===s)return u[c]},n.remove=function(s){return kn(s)?this.removeLabel(s):Mn(s)?this.killTweensOf(s):(s.parent===this&&Id(this,s),s===this._recent&&(this._recent=this._last),Js(this))},n.totalTime=function(s,u){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=_n(Fi.time-(this._ts>0?s/this._ts:(this.totalDuration()-s)/-this._ts))),o.prototype.totalTime.call(this,s,u),this._forcing=0,this):this._tTime},n.addLabel=function(s,u){return this.labels[s]=na(this,u),this},n.removeLabel=function(s){return delete this.labels[s],this},n.addPause=function(s,u,c){var d=Dn.delayedCall(0,u||Ku,c);return d.data="isPause",this._hasPause=1,za(this,d,na(this,s))},n.removePause=function(s){var u=this._first;for(s=na(this,s);u;)u._start===s&&u.data==="isPause"&&ps(u),u=u._next},n.killTweensOf=function(s,u,c){for(var d=this.getTweensOf(s,c),p=d.length;p--;)rs!==d[p]&&d[p].kill(s,u);return this},n.getTweensOf=function(s,u){for(var c=[],d=sa(s),p=this._first,m=xr(u),_;p;)p instanceof Dn?kN(p._targets,d)&&(m?(!rs||p._initted&&p._ts)&&p.globalTime(0)<=u&&p.globalTime(p.totalDuration())>u:!u||p.isActive())&&c.push(p):(_=p.getTweensOf(d,u)).length&&c.push.apply(c,_),p=p._next;return c},n.tweenTo=function(s,u){u=u||{};var c=this,d=na(c,s),p=u,m=p.startAt,_=p.onStart,g=p.onStartParams,v=p.immediateRender,x,T=Dn.to(c,ki({ease:u.ease||"none",lazy:!1,immediateRender:!1,time:d,overwrite:"auto",duration:u.duration||Math.abs((d-(m&&"time"in m?m.time:c._time))/c.timeScale())||en,onStart:function(){if(c.pause(),!x){var S=u.duration||Math.abs((d-(m&&"time"in m?m.time:c._time))/c.timeScale());T._dur!==S&&Al(T,S,0,1).render(T._time,!0,!0),x=1}_&&_.apply(T,g||[])}},u));return v?T.render(0):T},n.tweenFromTo=function(s,u,c){return this.tweenTo(u,ki({startAt:{time:na(this,s)}},c))},n.recent=function(){return this._recent},n.nextLabel=function(s){return s===void 0&&(s=this._time),Ky(this,na(this,s))},n.previousLabel=function(s){return s===void 0&&(s=this._time),Ky(this,na(this,s),1)},n.currentLabel=function(s){return arguments.length?this.seek(s,!0):this.previousLabel(this._time+en)},n.shiftChildren=function(s,u,c){c===void 0&&(c=0);var d=this._first,p=this.labels,m;for(s=_n(s);d;)d._start>=c&&(d._start+=s,d._end+=s),d=d._next;if(u)for(m in p)p[m]>=c&&(p[m]+=s);return Js(this)},n.invalidate=function(s){var u=this._first;for(this._lock=0;u;)u.invalidate(s),u=u._next;return o.prototype.invalidate.call(this,s)},n.clear=function(s){s===void 0&&(s=!0);for(var u=this._first,c;u;)c=u._next,this.remove(u),u=c;return this._dp&&(this._time=this._tTime=this._pTime=0),s&&(this.labels={}),Js(this)},n.totalDuration=function(s){var u=0,c=this,d=c._last,p=ra,m,_,g;if(arguments.length)return c.timeScale((c._repeat<0?c.duration():c.totalDuration())/(c.reversed()?-s:s));if(c._dirty){for(g=c.parent;d;)m=d._prev,d._dirty&&d.totalDuration(),_=d._start,_>p&&c._sort&&d._ts&&!c._lock?(c._lock=1,za(c,d,_-d._delay,1)._lock=0):p=_,_<0&&d._ts&&(u-=_,(!g&&!c._dp||g&&g.smoothChildTiming)&&(c._start+=_n(_/c._ts),c._time-=_,c._tTime-=_),c.shiftChildren(-_,!1,-1/0),p=0),d._end>u&&d._ts&&(u=d._end),d=m;Al(c,c===gn&&c._time>u?c._time:u,1,1),c._dirty=0}return c._tDur},t.updateRoot=function(s){if(gn._ts&&(xE(gn,bd(s,gn)),gE=Fi.frame),Fi.frame>=Wy){Wy+=Gi.autoSleep||120;var u=gn._first;if((!u||!u._ts)&&Gi.autoSleep&&Fi._listeners.length<2){for(;u&&!u._ts;)u=u._next;u||Fi.sleep()}}},t})($u);ki(_i.prototype,{_lock:0,_hasPause:0,_forcing:0});var hD=function(t,n,a,s,u,c,d){var p=new yi(this._pt,t,n,0,1,XE,null,u),m=0,_=0,g,v,x,T,y,S,E,A;for(p.b=a,p.e=s,a+="",s+="",(E=~s.indexOf("random("))&&(s=Qu(s)),c&&(A=[a,s],c(A,t,n),a=A[0],s=A[1]),v=a.match(Xm)||[];g=Xm.exec(s);)T=g[0],y=s.substring(m,g.index),x?x=(x+1)%5:y.substr(-5)==="rgba("&&(x=1),T!==v[_++]&&(S=parseFloat(v[_-1])||0,p._pt={_next:p._pt,p:y||_===1?y:",",s:S,c:T.charAt(1)==="="?gl(S,T)-S:parseFloat(T)-S,m:x&&x<4?Math.round:0},m=Xm.lastIndex);return p.c=m<s.length?s.substring(m,s.length):"",p.fp=d,(hE.test(s)||E)&&(p.e=0),this._pt=p,p},R_=function(t,n,a,s,u,c,d,p,m,_){Mn(s)&&(s=s(u||0,t,c));var g=t[n],v=a!=="get"?a:Mn(g)?m?t[n.indexOf("set")||!Mn(t["get"+n.substr(3)])?n:"get"+n.substr(3)](m):t[n]():g,x=Mn(g)?m?vD:VE:w_,T;if(kn(s)&&(~s.indexOf("random(")&&(s=Qu(s)),s.charAt(1)==="="&&(T=gl(v,s)+(ni(v)||0),(T||T===0)&&(s=T))),!_||v!==s||K0)return!isNaN(v*s)&&s!==""?(T=new yi(this._pt,t,n,+v||0,s-(v||0),typeof g=="boolean"?SD:kE,0,x),m&&(T.fp=m),d&&T.modifier(d,this,t),this._pt=T):(!g&&!(n in t)&&M_(n,s),hD.call(this,t,n,v,s,x,p||Gi.stringFilter,m))},pD=function(t,n,a,s,u){if(Mn(t)&&(t=Vu(t,u,n,a,s)),!qa(t)||t.style&&t.nodeType||ii(t)||fE(t))return kn(t)?Vu(t,u,n,a,s):t;var c={},d;for(d in t)c[d]=Vu(t[d],u,n,a,s);return c},HE=function(t,n,a,s,u,c){var d,p,m,_;if(Ii[t]&&(d=new Ii[t]).init(u,d.rawVars?n[t]:pD(n[t],s,u,c,a),a,s,c)!==!1&&(a._pt=p=new yi(a._pt,u,t,0,1,d.render,d,0,d.priority),a!==pl))for(m=a._ptLookup[a._targets.indexOf(u)],_=d._props.length;_--;)m[d._props[_]]=p;return d},rs,K0,C_=function o(t,n,a){var s=t.vars,u=s.ease,c=s.startAt,d=s.immediateRender,p=s.lazy,m=s.onUpdate,_=s.runBackwards,g=s.yoyoEase,v=s.keyframes,x=s.autoRevert,T=t._dur,y=t._startAt,S=t._targets,E=t.parent,A=E&&E.data==="nested"?E.vars.targets:S,O=t._overwrite==="auto"&&!v_,D=t.timeline,L=s.easeReverse||g,P,b,C,H,z,Y,Q,rt,G,tt,k,X,lt;if(D&&(!v||!u)&&(u="none"),t._ease=$s(u,ju.ease),t._rEase=L&&($s(L)||t._ease),t._from=!D&&!!s.runBackwards,t._from&&(t.ratio=1),!D||v&&!s.stagger){if(rt=S[0]?Qs(S[0]).harness:0,X=rt&&s[rt.prop],P=Td(s,E_),y&&(y._zTime<0&&y.progress(1),n<0&&_&&d&&!x?y.render(-1,!0):y.revert(_&&T?fd:GN),y._lazy=0),c){if(ps(t._startAt=Dn.set(S,ki({data:"isStart",overwrite:!1,parent:E,immediateRender:!0,lazy:!y&&xi(p),startAt:null,delay:0,onUpdate:m&&function(){return zi(t,"onUpdate")},stagger:0},c))),t._startAt._dp=0,t._startAt._sat=t,n<0&&(Jn||!d&&!x)&&t._startAt.revert(fd),d&&T&&n<=0&&a<=0){n&&(t._zTime=n);return}}else if(_&&T&&!y){if(n&&(d=!1),C=ki({overwrite:!1,data:"isFromStart",lazy:d&&!y&&xi(p),immediateRender:d,stagger:0,parent:E},P),X&&(C[rt.prop]=X),ps(t._startAt=Dn.set(S,C)),t._startAt._dp=0,t._startAt._sat=t,n<0&&(Jn?t._startAt.revert(fd):t._startAt.render(-1,!0)),t._zTime=n,!d)o(t._startAt,en,en);else if(!n)return}for(t._pt=t._ptCache=0,p=T&&xi(p)||p&&!T,b=0;b<S.length;b++){if(z=S[b],Q=z._gsap||b_(S)[b]._gsap,t._ptLookup[b]=tt={},q0[Q.id]&&ls.length&&Ed(),k=A===S?b:A.indexOf(z),rt&&(G=new rt).init(z,X||P,t,k,A)!==!1&&(t._pt=H=new yi(t._pt,z,G.name,0,1,G.render,G,0,G.priority),G._props.forEach(function(et){tt[et]=H}),G.priority&&(Y=1)),!rt||X)for(C in P)Ii[C]&&(G=HE(C,P,t,k,z,A))?G.priority&&(Y=1):tt[C]=H=R_.call(t,z,C,"get",P[C],k,A,0,s.stringFilter);t._op&&t._op[b]&&t.kill(z,t._op[b]),O&&t._pt&&(rs=t,gn.killTweensOf(z,tt,t.globalTime(n)),lt=!t.parent,rs=0),t._pt&&p&&(q0[Q.id]=1)}Y&&qE(t),t._onInit&&t._onInit(t)}t._onUpdate=m,t._initted=(!t._op||t._pt)&&!lt,v&&n<=0&&D.render(ra,!0,!0)},mD=function(t,n,a,s,u,c,d,p){var m=(t._pt&&t._ptCache||(t._ptCache={}))[n],_,g,v,x;if(!m)for(m=t._ptCache[n]=[],v=t._ptLookup,x=t._targets.length;x--;){if(_=v[x][n],_&&_.d&&_.d._pt)for(_=_.d._pt;_&&_.p!==n&&_.fp!==n;)_=_._next;if(!_)return K0=1,t.vars[n]="+=0",C_(t,d),K0=0,p?Zu(n+" not eligible for reset. Try splitting into individual properties"):1;m.push(_)}for(x=m.length;x--;)g=m[x],_=g._pt||g,_.s=(s||s===0)&&!u?s:_.s+(s||0)+c*_.c,_.c=a-_.s,g.e&&(g.e=Tn(a)+ni(g.e)),g.b&&(g.b=_.s+ni(g.b))},_D=function(t,n){var a=t[0]?Qs(t[0]).harness:0,s=a&&a.aliases,u,c,d,p;if(!s)return n;u=Tl({},n);for(c in s)if(c in u)for(p=s[c].split(","),d=p.length;d--;)u[p[d]]=u[c];return u},gD=function(t,n,a,s){var u=n.ease||s||"power1.inOut",c,d;if(ii(n))d=a[t]||(a[t]=[]),n.forEach(function(p,m){return d.push({t:m/(n.length-1)*100,v:p,e:u})});else for(c in n)d=a[c]||(a[c]=[]),c==="ease"||d.push({t:parseFloat(t),v:n[c],e:u})},Vu=function(t,n,a,s,u){return Mn(t)?t.call(n,a,s,u):kn(t)&&~t.indexOf("random(")?Qu(t):t},Rd=T_+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",GE={};Si(Rd+",id,stagger,delay,duration,paused,scrollTrigger",function(o){return GE[o]=1});Rd=Rd.split(",");var Dn=(function(o){uE(t,o);function t(a,s,u,c){var d;typeof s=="number"&&(u.duration=s,s=u,u=null),d=o.call(this,c?s:Hu(s))||this;var p=d.vars,m=p.duration,_=p.delay,g=p.immediateRender,v=p.stagger,x=p.overwrite,T=p.keyframes,y=p.defaults,S=p.scrollTrigger,E=s.parent||gn,A=(ii(a)||fE(a)?xr(a[0]):"length"in s)?[a]:sa(a),O,D,L,P,b,C,H,z;if(d._targets=A.length?b_(A):Zu("GSAP target "+a+" not found. https://gsap.com",!Gi.nullTargetWarn)||[],d._ptLookup=[],d._overwrite=x,T||v||nd(m)||nd(_)){s=d.vars;var Y=s.easeReverse||s.yoyoEase;if(O=d.timeline=new _i({data:"nested",defaults:y||{},targets:E&&E.data==="nested"?E.vars.targets:A}),O.kill(),O.parent=O._dp=dr(d),O._start=0,v||nd(m)||nd(_)){if(P=A.length,H=v&&CE(v),qa(v))for(b in v)~Rd.indexOf(b)&&(z||(z={}),z[b]=v[b]);for(D=0;D<P;D++)L=Td(s,GE),L.stagger=0,Y&&(L.easeReverse=Y),z&&Tl(L,z),C=A[D],L.duration=+Vu(m,dr(d),D,C,A),L.delay=(+Vu(_,dr(d),D,C,A)||0)-d._delay,!v&&P===1&&L.delay&&(d._delay=_=L.delay,d._start+=_,L.delay=0),O.to(C,L,H?H(D,C,A):0),O._ease=Ie.none;O.duration()?m=_=0:d.timeline=0}else if(T){Hu(ki(O.vars.defaults,{ease:"none"})),O._ease=$s(T.ease||s.ease||"none");var Q=0,rt,G,tt;if(ii(T))T.forEach(function(k){return O.to(A,k,">")}),O.duration();else{L={};for(b in T)b==="ease"||b==="easeEach"||gD(b,T[b],L,T.easeEach);for(b in L)for(rt=L[b].sort(function(k,X){return k.t-X.t}),Q=0,D=0;D<rt.length;D++)G=rt[D],tt={ease:G.e,duration:(G.t-(D?rt[D-1].t:0))/100*m},tt[b]=G.v,O.to(A,tt,Q),Q+=tt.duration;O.duration()<m&&O.to({},{duration:m-O.duration()})}}m||d.duration(m=O.duration())}else d.timeline=0;return x===!0&&!v_&&(rs=dr(d),gn.killTweensOf(A),rs=0),za(E,dr(d),u),s.reversed&&d.reverse(),s.paused&&d.paused(!0),(g||!m&&!T&&d._start===_n(E._time)&&xi(g)&&YN(dr(d))&&E.data!=="nested")&&(d._tTime=-en,d.render(Math.max(0,-_)||0)),S&&TE(dr(d),S),d}var n=t.prototype;return n.render=function(s,u,c){var d=this._time,p=this._tDur,m=this._dur,_=s<0,g=s>p-en&&!_?p:s<en?0:s,v,x,T,y,S,E,A,O;if(!m)ZN(this,s,u,c);else if(g!==this._tTime||!s||c||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==_||this._lazy){if(v=g,O=this.timeline,this._repeat){if(y=m+this._rDelay,this._repeat<-1&&_)return this.totalTime(y*100+s,u,c);if(v=_n(g%y),g===p?(T=this._repeat,v=m):(S=_n(g/y),T=~~S,T&&T===S?(v=m,T--):v>m&&(v=m)),E=this._yoyo&&T&1,E&&(v=m-v),S=bl(this._tTime,y),v===d&&!c&&this._initted&&T===S)return this._tTime=g,this;T!==S&&this.vars.repeatRefresh&&!E&&!this._lock&&v!==y&&this._initted&&(this._lock=c=1,this.render(_n(y*T),!0).invalidate()._lock=0)}if(!this._initted){if(bE(this,_?s:v,c,u,g))return this._tTime=0,this;if(d!==this._time&&!(c&&this.vars.repeatRefresh&&T!==S))return this;if(m!==this._dur)return this.render(s,u,c)}if(this._rEase){var D=v<d;if(D!==this._inv){var L=D?d:m-d;this._inv=D,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=d,this._invRecip=L?(D?-1:1)/L:0,this._invScale=D?-this.ratio:1-this.ratio,this._invEase=D?this._rEase:this._ease}this.ratio=A=this._invRatio+this._invScale*this._invEase((v-this._invTime)*this._invRecip)}else this.ratio=A=this._ease(v/m);if(this._from&&(this.ratio=A=1-A),this._tTime=g,this._time=v,!this._act&&this._ts&&(this._act=1,this._lazy=0),!d&&g&&!u&&!S&&(zi(this,"onStart"),this._tTime!==g))return this;for(x=this._pt;x;)x.r(A,x.d),x=x._next;O&&O.render(s<0?s:O._dur*O._ease(v/this._dur),u,c)||this._startAt&&(this._zTime=s),this._onUpdate&&!u&&(_&&W0(this,s,u,c),zi(this,"onUpdate")),this._repeat&&T!==S&&this.vars.onRepeat&&!u&&this.parent&&zi(this,"onRepeat"),(g===this._tDur||!g)&&this._tTime===g&&(_&&!this._onUpdate&&W0(this,s,!0,!0),(s||!m)&&(g===this._tDur&&this._ts>0||!g&&this._ts<0)&&ps(this,1),!u&&!(_&&!d)&&(g||d||E)&&(zi(this,g===p?"onComplete":"onReverseComplete",!0),this._prom&&!(g<p&&this.timeScale()>0)&&this._prom()))}return this},n.targets=function(){return this._targets},n.invalidate=function(s){return(!s||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(s),o.prototype.invalidate.call(this,s)},n.resetTo=function(s,u,c,d,p){Ju||Fi.wake(),this._ts||this.play();var m=Math.min(this._dur,(this._dp._time-this._start)*this._ts),_;return this._initted||C_(this,m),_=this._ease(m/this._dur),mD(this,s,u,c,d,_,m,p)?this.resetTo(s,u,c,d,1):(zd(this,0),this.parent||ME(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},n.kill=function(s,u){if(u===void 0&&(u="all"),!s&&(!u||u==="all"))return this._lazy=this._pt=0,this.parent?Pu(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Jn),this;if(this.timeline){var c=this.timeline.totalDuration();return this.timeline.killTweensOf(s,u,rs&&rs.vars.overwrite!==!0)._first||Pu(this),this.parent&&c!==this.timeline.totalDuration()&&Al(this,this._dur*this.timeline._tDur/c,0,1),this}var d=this._targets,p=s?sa(s):d,m=this._ptLookup,_=this._pt,g,v,x,T,y,S,E;if((!u||u==="all")&&qN(d,p))return u==="all"&&(this._pt=0),Pu(this);for(g=this._op=this._op||[],u!=="all"&&(kn(u)&&(y={},Si(u,function(A){return y[A]=1}),u=y),u=_D(d,u)),E=d.length;E--;)if(~p.indexOf(d[E])){v=m[E],u==="all"?(g[E]=u,T=v,x={}):(x=g[E]=g[E]||{},T=u);for(y in T)S=v&&v[y],S&&((!("kill"in S.d)||S.d.kill(y)===!0)&&Id(this,S,"_pt"),delete v[y]),x!=="all"&&(x[y]=1)}return this._initted&&!this._pt&&_&&Pu(this),this},t.to=function(s,u){return new t(s,u,arguments[2])},t.from=function(s,u){return Gu(1,arguments)},t.delayedCall=function(s,u,c,d){return new t(u,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:s,onComplete:u,onReverseComplete:u,onCompleteParams:c,onReverseCompleteParams:c,callbackScope:d})},t.fromTo=function(s,u,c){return Gu(2,arguments)},t.set=function(s,u){return u.duration=0,u.repeatDelay||(u.repeat=0),new t(s,u)},t.killTweensOf=function(s,u,c){return gn.killTweensOf(s,u,c)},t})($u);ki(Dn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Si("staggerTo,staggerFrom,staggerFromTo",function(o){Dn[o]=function(){var t=new _i,n=Y0.call(arguments,0);return n.splice(o==="staggerFromTo"?5:4,0,0),t[o].apply(t,n)}});var w_=function(t,n,a){return t[n]=a},VE=function(t,n,a){return t[n](a)},vD=function(t,n,a,s){return t[n](s.fp,a)},xD=function(t,n,a){return t.setAttribute(n,a)},N_=function(t,n){return Mn(t[n])?VE:x_(t[n])&&t.setAttribute?xD:w_},kE=function(t,n){return n.set(n.t,n.p,Math.round((n.s+n.c*t)*1e6)/1e6,n)},SD=function(t,n){return n.set(n.t,n.p,!!(n.s+n.c*t),n)},XE=function(t,n){var a=n._pt,s="";if(!t&&n.b)s=n.b;else if(t===1&&n.e)s=n.e;else{for(;a;)s=a.p+(a.m?a.m(a.s+a.c*t):Math.round((a.s+a.c*t)*1e4)/1e4)+s,a=a._next;s+=n.c}n.set(n.t,n.p,s,n)},D_=function(t,n){for(var a=n._pt;a;)a.r(t,a.d),a=a._next},yD=function(t,n,a,s){for(var u=this._pt,c;u;)c=u._next,u.p===s&&u.modifier(t,n,a),u=c},MD=function(t){for(var n=this._pt,a,s;n;)s=n._next,n.p===t&&!n.op||n.op===t?Id(this,n,"_pt"):n.dep||(a=1),n=s;return!a},ED=function(t,n,a,s){s.mSet(t,n,s.m.call(s.tween,a,s.mt),s)},qE=function(t){for(var n=t._pt,a,s,u,c;n;){for(a=n._next,s=u;s&&s.pr>n.pr;)s=s._next;(n._prev=s?s._prev:c)?n._prev._next=n:u=n,(n._next=s)?s._prev=n:c=n,n=a}t._pt=u},yi=(function(){function o(n,a,s,u,c,d,p,m,_){this.t=a,this.s=u,this.c=c,this.p=s,this.r=d||kE,this.d=p||this,this.set=m||w_,this.pr=_||0,this._next=n,n&&(n._prev=this)}var t=o.prototype;return t.modifier=function(a,s,u){this.mSet=this.mSet||this.set,this.set=ED,this.m=a,this.mt=u,this.tween=s},o})();Si(T_+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(o){return E_[o]=1});Vi.TweenMax=Vi.TweenLite=Dn;Vi.TimelineLite=Vi.TimelineMax=_i;gn=new _i({sortChildren:!1,defaults:ju,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Gi.stringFilter=FE;var to=[],hd={},TD=[],Jy=0,bD=0,Zm=function(t){return(hd[t]||TD).map(function(n){return n()})},tc=function(){var t=Date.now(),n=[];t-Jy>2&&(Zm("matchMediaInit"),to.forEach(function(a){var s=a.queries,u=a.conditions,c,d,p,m;for(d in s)c=Oa.matchMedia(s[d]).matches,c&&(p=1),c!==u[d]&&(u[d]=c,m=1);m&&(a.revert(),p&&n.push(a))}),Zm("matchMediaRevert"),n.forEach(function(a){return a.onMatch(a,function(s){return a.add(null,s)})}),Jy=t,Zm("matchMedia"))},WE=(function(){function o(n,a){this.selector=a&&j0(a),this.data=[],this._r=[],this.isReverted=!1,this.id=bD++,n&&this.add(n)}var t=o.prototype;return t.add=function(a,s,u){Mn(a)&&(u=s,s=a,a=Mn);var c=this,d=function(){var m=fn,_=c.selector,g;return m&&m!==c&&m.data.push(c),u&&(c.selector=j0(u)),fn=c,g=s.apply(c,arguments),Mn(g)&&c._r.push(g),fn=m,c.selector=_,c.isReverted=!1,g};return c.last=d,a===Mn?d(c,function(p){return c.add(null,p)}):a?c[a]=d:d},t.ignore=function(a){var s=fn;fn=null,a(this),fn=s},t.getTweens=function(){var a=[];return this.data.forEach(function(s){return s instanceof o?a.push.apply(a,s.getTweens()):s instanceof Dn&&!(s.parent&&s.parent.data==="nested")&&a.push(s)}),a},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(a,s){var u=this;if(a?(function(){for(var d=u.getTweens(),p=u.data.length,m;p--;)m=u.data[p],m.data==="isFlip"&&(m.revert(),m.getChildren(!0,!0,!1).forEach(function(_){return d.splice(d.indexOf(_),1)}));for(d.map(function(_){return{g:_._dur||_._delay||_._sat&&!_._sat.vars.immediateRender?_.globalTime(0):-1/0,t:_}}).sort(function(_,g){return g.g-_.g||-1/0}).forEach(function(_){return _.t.revert(a)}),p=u.data.length;p--;)m=u.data[p],m instanceof _i?m.data!=="nested"&&(m.scrollTrigger&&m.scrollTrigger.revert(),m.kill()):!(m instanceof Dn)&&m.revert&&m.revert(a);u._r.forEach(function(_){return _(a,u)}),u.isReverted=!0})():this.data.forEach(function(d){return d.kill&&d.kill()}),this.clear(),s){for(var c=to.length;c--;)to[c].id===this.id&&to.splice(c,1);this._mqs&&this._mqs.forEach(function(d){return d.removeListener?d.removeListener(tc):d.removeEventListener("change",tc)}),this._mqs=null}},t.revert=function(a){this.kill(a||{})},o})(),AD=(function(){function o(n){this.contexts=[],this.scope=n,fn&&fn.data.push(this)}var t=o.prototype;return t.add=function(a,s,u){qa(a)||(a={matches:a});var c=new WE(0,u||this.scope),d=c.conditions={},p,m,_;fn&&!c.selector&&(c.selector=fn.selector),this.contexts.push(c),s=c.add("onMatch",s),c.queries=a;for(m in a)m==="all"?_=1:(p=Oa.matchMedia(a[m]),p&&(to.indexOf(c)<0&&to.push(c),(d[m]=p.matches)&&(_=1),p.addListener?p.addListener(tc):p.addEventListener("change",tc),(c._mqs||(c._mqs=[])).push(p)));return _&&s(c,function(g){return c.add(null,g)}),this},t.revert=function(a){this.kill(a||{})},t.kill=function(a){this.contexts.forEach(function(s){return s.kill(a,!0)})},o})(),Cd={registerPlugin:function(){for(var t=arguments.length,n=new Array(t),a=0;a<t;a++)n[a]=arguments[a];n.forEach(function(s){return OE(s)})},timeline:function(t){return new _i(t)},getTweensOf:function(t,n){return gn.getTweensOf(t,n)},getProperty:function(t,n,a,s){kn(t)&&(t=sa(t)[0]);var u=Qs(t||{}).get,c=a?yE:SE;return a==="native"&&(a=""),t&&(n?c((Ii[n]&&Ii[n].get||u)(t,n,a,s)):function(d,p,m){return c((Ii[d]&&Ii[d].get||u)(t,d,p,m))})},quickSetter:function(t,n,a){if(t=sa(t),t.length>1){var s=t.map(function(_){return Ei.quickSetter(_,n,a)}),u=s.length;return function(_){for(var g=u;g--;)s[g](_)}}t=t[0]||{};var c=Ii[n],d=Qs(t),p=d.harness&&(d.harness.aliases||{})[n]||n,m=c?function(_){var g=new c;pl._pt=0,g.init(t,a?_+a:_,pl,0,[t]),g.render(1,g),pl._pt&&D_(1,pl)}:d.set(t,p);return c?m:function(_){return m(t,p,a?_+a:_,d,1)}},quickTo:function(t,n,a){var s,u=Ei.to(t,ki((s={},s[n]="+=0.1",s.paused=!0,s.stagger=0,s),a||{})),c=function(p,m,_){return u.resetTo(n,p,m,_)};return c.tween=u,c},isTweening:function(t){return gn.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=$s(t.ease,ju.ease)),Yy(ju,t||{})},config:function(t){return Yy(Gi,t||{})},registerEffect:function(t){var n=t.name,a=t.effect,s=t.plugins,u=t.defaults,c=t.extendTimeline;(s||"").split(",").forEach(function(d){return d&&!Ii[d]&&!Vi[d]&&Zu(n+" effect requires "+d+" plugin.")}),qm[n]=function(d,p,m){return a(sa(d),ki(p||{},u),m)},c&&(_i.prototype[n]=function(d,p,m){return this.add(qm[n](d,qa(p)?p:(m=p)&&{},this),m)})},registerEase:function(t,n){Ie[t]=$s(n)},parseEase:function(t,n){return arguments.length?$s(t,n):Ie},getById:function(t){return gn.getById(t)},exportRoot:function(t,n){t===void 0&&(t={});var a=new _i(t),s,u;for(a.smoothChildTiming=xi(t.smoothChildTiming),gn.remove(a),a._dp=0,a._time=a._tTime=gn._time,s=gn._first;s;)u=s._next,(n||!(!s._dur&&s instanceof Dn&&s.vars.onComplete===s._targets[0]))&&za(a,s,s._start-s._delay),s=u;return za(gn,a,0),a},context:function(t,n){return t?new WE(t,n):fn},matchMedia:function(t){return new AD(t)},matchMediaRefresh:function(){return to.forEach(function(t){var n=t.conditions,a,s;for(s in n)n[s]&&(n[s]=!1,a=1);a&&t.revert()})||tc()},addEventListener:function(t,n){var a=hd[t]||(hd[t]=[]);~a.indexOf(n)||a.push(n)},removeEventListener:function(t,n){var a=hd[t],s=a&&a.indexOf(n);s>=0&&a.splice(s,1)},utils:{wrap:iD,wrapYoyo:aD,distribute:CE,random:NE,snap:wE,normalize:nD,getUnit:ni,clamp:JN,splitColor:PE,toArray:sa,selector:j0,mapRange:UE,pipe:tD,unitize:eD,interpolate:rD,shuffle:RE},install:mE,effects:qm,ticker:Fi,updateRoot:_i.updateRoot,plugins:Ii,globalTimeline:gn,core:{PropTween:yi,globals:_E,Tween:Dn,Timeline:_i,Animation:$u,getCache:Qs,_removeLinkedListItem:Id,reverting:function(){return Jn},context:function(t){return t&&fn&&(fn.data.push(t),t._ctx=fn),fn},suppressOverwrites:function(t){return v_=t}}};Si("to,from,fromTo,delayedCall,set,killTweensOf",function(o){return Cd[o]=Dn[o]});Fi.add(_i.updateRoot);pl=Cd.to({},{duration:0});var RD=function(t,n){for(var a=t._pt;a&&a.p!==n&&a.op!==n&&a.fp!==n;)a=a._next;return a},CD=function(t,n){var a=t._targets,s,u,c;for(s in n)for(u=a.length;u--;)c=t._ptLookup[u][s],c&&(c=c.d)&&(c._pt&&(c=RD(c,s)),c&&c.modifier&&c.modifier(n[s],t,a[u],s))},Km=function(t,n){return{name:t,headless:1,rawVars:1,init:function(s,u,c){c._onInit=function(d){var p,m;if(kn(u)&&(p={},Si(u,function(_){return p[_]=1}),u=p),n){p={};for(m in u)p[m]=n(u[m]);u=p}CD(d,u)}}}},Ei=Cd.registerPlugin({name:"attr",init:function(t,n,a,s,u){var c,d,p;this.tween=a;for(c in n)p=t.getAttribute(c)||"",d=this.add(t,"setAttribute",(p||0)+"",n[c],s,u,0,0,c),d.op=c,d.b=p,this._props.push(c)},render:function(t,n){for(var a=n._pt;a;)Jn?a.set(a.t,a.p,a.b,a):a.r(t,a.d),a=a._next}},{name:"endArray",headless:1,init:function(t,n){for(var a=n.length;a--;)this.add(t,a,t[a]||0,n[a],0,0,0,0,0,1)}},Km("roundProps",Z0),Km("modifiers"),Km("snap",wE))||Cd;Dn.version=_i.version=Ei.version="3.15.1";pE=1;S_()&&Rl();Ie.Power0;Ie.Power1;Ie.Power2;Ie.Power3;Ie.Power4;Ie.Linear;Ie.Quad;Ie.Cubic;Ie.Quart;Ie.Quint;Ie.Strong;Ie.Elastic;Ie.Back;Ie.SteppedEase;Ie.Bounce;Ie.Sine;Ie.Expo;Ie.Circ;var $y,ss,vl,U_,js,tM,L_,wD=function(){return typeof window<"u"},Sr={},Ws=180/Math.PI,xl=Math.PI/180,cl=Math.atan2,eM=1e8,O_=/([A-Z])/g,ND=/(left|right|width|margin|padding|x)/i,DD=/[\s,\(]\S/,Ga={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Q0=function(t,n){return n.set(n.t,n.p,Math.round((n.s+n.c*t)*1e4)/1e4+n.u,n)},UD=function(t,n){return n.set(n.t,n.p,t===1?n.e:Math.round((n.s+n.c*t)*1e4)/1e4+n.u,n)},LD=function(t,n){return n.set(n.t,n.p,t?Math.round((n.s+n.c*t)*1e4)/1e4+n.u:n.b,n)},OD=function(t,n){return n.set(n.t,n.p,t===1?n.e:t?Math.round((n.s+n.c*t)*1e4)/1e4+n.u:n.b,n)},PD=function(t,n){var a=n.s+n.c*t;n.set(n.t,n.p,~~(a+(a<0?-.5:.5))+n.u,n)},YE=function(t,n){return n.set(n.t,n.p,t?n.e:n.b,n)},jE=function(t,n){return n.set(n.t,n.p,t!==1?n.b:n.e,n)},ID=function(t,n,a){return t.style[n]=a},FD=function(t,n,a){return t.style.setProperty(n,a)},zD=function(t,n,a){return t._gsap[n]=a},BD=function(t,n,a){return t._gsap.scaleX=t._gsap.scaleY=a},HD=function(t,n,a,s,u){var c=t._gsap;c.scaleX=c.scaleY=a,c.renderTransform(u,c)},GD=function(t,n,a,s,u){var c=t._gsap;c[n]=a,c.renderTransform(u,c)},vn="transform",Mi=vn+"Origin",VD=function o(t,n){var a=this,s=this.target,u=s.style,c=s._gsap;if(t in Sr&&u){if(this.tfm=this.tfm||{},t!=="transform")t=Ga[t]||t,~t.indexOf(",")?t.split(",").forEach(function(d){return a.tfm[d]=hr(s,d)}):this.tfm[t]=c.x?c[t]:hr(s,t),t===Mi&&(this.tfm.zOrigin=c.zOrigin);else return Ga.transform.split(",").forEach(function(d){return o.call(a,d,n)});if(this.props.indexOf(vn)>=0)return;c.svg&&(this.svgo=s.getAttribute("data-svg-origin"),this.props.push(Mi,n,"")),t=vn}(u||n)&&this.props.push(t,n,u[t])},ZE=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},kD=function(){var t=this.props,n=this.target,a=n.style,s=n._gsap,u,c;for(u=0;u<t.length;u+=3)t[u+1]?t[u+1]===2?n[t[u]](t[u+2]):n[t[u]]=t[u+2]:t[u+2]?a[t[u]]=t[u+2]:a.removeProperty(t[u].substr(0,2)==="--"?t[u]:t[u].replace(O_,"-$1").toLowerCase());if(this.tfm){for(c in this.tfm)s[c]=this.tfm[c];s.svg&&(s.renderTransform(),n.setAttribute("data-svg-origin",this.svgo||"")),u=L_(),(!u||!u.isStart)&&!a[vn]&&(ZE(a),s.zOrigin&&a[Mi]&&(a[Mi]+=" "+s.zOrigin+"px",s.zOrigin=0,s.renderTransform()),s.uncache=1)}},KE=function(t,n){var a={target:t,props:[],revert:kD,save:VD};return t._gsap||Ei.core.getCache(t),n&&t.style&&t.nodeType&&n.split(",").forEach(function(s){return a.save(s)}),a},QE,J0=function(t,n){var a=ss.createElementNS?ss.createElementNS((n||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):ss.createElement(t);return a&&a.style?a:ss.createElement(t)},Bi=function o(t,n,a){var s=getComputedStyle(t);return s[n]||s.getPropertyValue(n.replace(O_,"-$1").toLowerCase())||s.getPropertyValue(n)||!a&&o(t,Cl(n)||n,1)||""},nM="O,Moz,ms,Ms,Webkit".split(","),Cl=function(t,n,a){var s=n||js,u=s.style,c=5;if(t in u&&!a)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);c--&&!(nM[c]+t in u););return c<0?null:(c===3?"ms":c>=0?nM[c]:"")+t},$0=function(){wD()&&window.document&&($y=window,ss=$y.document,vl=ss.documentElement,js=J0("div")||{style:{}},J0("div"),vn=Cl(vn),Mi=vn+"Origin",js.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",QE=!!Cl("perspective"),L_=Ei.core.reverting,U_=1)},iM=function(t){var n=t.ownerSVGElement,a=J0("svg",n&&n.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),s=t.cloneNode(!0),u;s.style.display="block",a.appendChild(s),vl.appendChild(a);try{u=s.getBBox()}catch{}return a.removeChild(s),vl.removeChild(a),u},aM=function(t,n){for(var a=n.length;a--;)if(t.hasAttribute(n[a]))return t.getAttribute(n[a])},JE=function(t){var n,a;try{n=t.getBBox()}catch{n=iM(t),a=1}return n&&(n.width||n.height)||a||(n=iM(t)),n&&!n.width&&!n.x&&!n.y?{x:+aM(t,["x","cx","x1"])||0,y:+aM(t,["y","cy","y1"])||0,width:0,height:0}:n},$E=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&JE(t))},ms=function(t,n){if(n){var a=t.style,s;n in Sr&&n!==Mi&&(n=vn),a.removeProperty?(s=n.substr(0,2),(s==="ms"||n.substr(0,6)==="webkit")&&(n="-"+n),a.removeProperty(s==="--"?n:n.replace(O_,"-$1").toLowerCase())):a.removeAttribute(n)}},os=function(t,n,a,s,u,c){var d=new yi(t._pt,n,a,0,1,c?jE:YE);return t._pt=d,d.b=s,d.e=u,t._props.push(a),d},rM={deg:1,rad:1,turn:1},XD={grid:1,flex:1},_s=function o(t,n,a,s){var u=parseFloat(a)||0,c=(a+"").trim().substr((u+"").length)||"px",d=js.style,p=ND.test(n),m=t.tagName.toLowerCase()==="svg",_=(m?"client":"offset")+(p?"Width":"Height"),g=100,v=s==="px",x=s==="%",T,y,S,E;if(s===c||!u||rM[s]||rM[c])return u;if(c!=="px"&&!v&&(u=o(t,n,a,"px")),E=t.getCTM&&$E(t),(x||c==="%")&&(Sr[n]||~n.indexOf("adius")))return T=E?t.getBBox()[p?"width":"height"]:t[_],Tn(x?u/T*g:u/100*T);if(d[p?"width":"height"]=g+(v?c:s),y=s!=="rem"&&~n.indexOf("adius")||s==="em"&&t.appendChild&&!m?t:t.parentNode,E&&(y=(t.ownerSVGElement||{}).parentNode),(!y||y===ss||!y.appendChild)&&(y=ss.body),S=y._gsap,S&&x&&S.width&&p&&S.time===Fi.time&&!S.uncache)return Tn(u/S.width*g);if(x&&(n==="height"||n==="width")){var A=t.style[n];t.style[n]=g+s,T=t[_],A?t.style[n]=A:ms(t,n)}else(x||c==="%")&&!XD[Bi(y,"display")]&&(d.position=Bi(t,"position")),y===t&&(d.position="static"),y.appendChild(js),T=js[_],y.removeChild(js),d.position="absolute";return p&&x&&(S=Qs(y),S.time=Fi.time,S.width=y[_]),Tn(v?T*u/g:T&&u?g/T*u:0)},hr=function(t,n,a,s){var u;return U_||$0(),n in Ga&&n!=="transform"&&(n=Ga[n],~n.indexOf(",")&&(n=n.split(",")[0])),Sr[n]&&n!=="transform"?(u=nc(t,s),u=n!=="transformOrigin"?u[n]:u.svg?u.origin:Nd(Bi(t,Mi))+" "+u.zOrigin+"px"):(u=t.style[n],(!u||u==="auto"||s||~(u+"").indexOf("calc("))&&(u=wd[n]&&wd[n](t,n,a)||Bi(t,n)||vE(t,n)||(n==="opacity"?1:0))),a&&!~(u+"").trim().indexOf(" ")?_s(t,n,u,a)+a:u},qD=function(t,n,a,s){if(!a||a==="none"){var u=Cl(n,t,1),c=u&&Bi(t,u,1);c&&c!==a?(n=u,a=c):n==="borderColor"&&(a=Bi(t,"borderTopColor"))}var d=new yi(this._pt,t.style,n,0,1,XE),p=0,m=0,_,g,v,x,T,y,S,E,A,O,D,L;if(d.b=a,d.e=s,a+="",s+="",s.substring(0,6)==="var(--"&&(s=Bi(t,s.substring(4,s.indexOf(")")))),s==="auto"&&(y=t.style[n],t.style[n]=s,s=Bi(t,n)||s,y?t.style[n]=y:ms(t,n)),_=[a,s],FE(_),a=_[0],s=_[1],v=a.match(hl)||[],L=s.match(hl)||[],L.length){for(;g=hl.exec(s);)S=g[0],A=s.substring(p,g.index),T?T=(T+1)%5:(A.substr(-5)==="rgba("||A.substr(-5)==="hsla(")&&(T=1),S!==(y=v[m++]||"")&&(x=parseFloat(y)||0,D=y.substr((x+"").length),S.charAt(1)==="="&&(S=gl(x,S)+D),E=parseFloat(S),O=S.substr((E+"").length),p=hl.lastIndex-O.length,O||(O=O||Gi.units[n]||D,p===s.length&&(s+=O,d.e+=O)),D!==O&&(x=_s(t,n,y,O)||0),d._pt={_next:d._pt,p:A||m===1?A:",",s:x,c:E-x,m:T&&T<4||n==="zIndex"?Math.round:0});d.c=p<s.length?s.substring(p,s.length):""}else d.r=n==="display"&&s==="none"?jE:YE;return hE.test(s)&&(d.e=0),this._pt=d,d},sM={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},WD=function(t){var n=t.split(" "),a=n[0],s=n[1]||"50%";return(a==="top"||a==="bottom"||s==="left"||s==="right")&&(t=a,a=s,s=t),n[0]=sM[a]||a,n[1]=sM[s]||s,n.join(" ")},YD=function(t,n){if(n.tween&&n.tween._time===n.tween._dur){var a=n.t,s=a.style,u=n.u,c=a._gsap,d,p,m;if(u==="all"||u===!0)s.cssText="",p=1;else for(u=u.split(","),m=u.length;--m>-1;)d=u[m],Sr[d]&&(p=1,d=d==="transformOrigin"?Mi:vn),ms(a,d);p&&(ms(a,vn),c&&(c.svg&&a.removeAttribute("transform"),s.scale=s.rotate=s.translate="none",nc(a,1),c.uncache=1,ZE(s)))}},wd={clearProps:function(t,n,a,s,u){if(u.data!=="isFromStart"){var c=t._pt=new yi(t._pt,n,a,0,0,YD);return c.u=s,c.pr=-10,c.tween=u,t._props.push(a),1}}},ec=[1,0,0,1,0,0],tT={},eT=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},oM=function(t){var n=Bi(t,vn);return eT(n)?ec:n.substr(7).match(dE).map(Tn)},P_=function(t,n){var a=t._gsap||Qs(t),s=t.style,u=oM(t),c,d,p,m;return a.svg&&t.getAttribute("transform")?(p=t.transform.baseVal.consolidate().matrix,u=[p.a,p.b,p.c,p.d,p.e,p.f],u.join(",")==="1,0,0,1,0,0"?ec:u):(u===ec&&!t.offsetParent&&t!==vl&&!a.svg&&(p=s.display,s.display="block",c=t.parentNode,(!c||!t.offsetParent&&!t.getBoundingClientRect().width)&&(m=1,d=t.nextElementSibling,vl.appendChild(t)),u=oM(t),p?s.display=p:ms(t,"display"),m&&(d?c.insertBefore(t,d):c?c.appendChild(t):vl.removeChild(t))),n&&u.length>6?[u[0],u[1],u[4],u[5],u[12],u[13]]:u)},t_=function(t,n,a,s,u,c){var d=t._gsap,p=u||P_(t,!0),m=d.xOrigin||0,_=d.yOrigin||0,g=d.xOffset||0,v=d.yOffset||0,x=p[0],T=p[1],y=p[2],S=p[3],E=p[4],A=p[5],O=n.split(" "),D=parseFloat(O[0])||0,L=parseFloat(O[1])||0,P,b,C,H;a?p!==ec&&(b=x*S-T*y)&&(C=D*(S/b)+L*(-y/b)+(y*A-S*E)/b,H=D*(-T/b)+L*(x/b)-(x*A-T*E)/b,D=C,L=H):(P=JE(t),D=P.x+(~O[0].indexOf("%")?D/100*P.width:D),L=P.y+(~(O[1]||O[0]).indexOf("%")?L/100*P.height:L)),s||s!==!1&&d.smooth?(E=D-m,A=L-_,d.xOffset=g+(E*x+A*y)-E,d.yOffset=v+(E*T+A*S)-A):d.xOffset=d.yOffset=0,d.xOrigin=D,d.yOrigin=L,d.smooth=!!s,d.origin=n,d.originIsAbsolute=!!a,t.style[Mi]="0px 0px",c&&(os(c,d,"xOrigin",m,D),os(c,d,"yOrigin",_,L),os(c,d,"xOffset",g,d.xOffset),os(c,d,"yOffset",v,d.yOffset)),t.setAttribute("data-svg-origin",D+" "+L)},nc=function(t,n){var a=t._gsap||new BE(t);if("x"in a&&!n&&!a.uncache)return a;var s=t.style,u=a.scaleX<0,c="px",d="deg",p=getComputedStyle(t),m=Bi(t,Mi)||"0",_,g,v,x,T,y,S,E,A,O,D,L,P,b,C,H,z,Y,Q,rt,G,tt,k,X,lt,et,ct,yt,Ht,ee,U,K;return _=g=v=y=S=E=A=O=D=0,x=T=1,a.svg=!!(t.getCTM&&$E(t)),p.translate&&((p.translate!=="none"||p.scale!=="none"||p.rotate!=="none")&&(s[vn]=(p.translate!=="none"?"translate3d("+(p.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(p.rotate!=="none"?"rotate("+p.rotate+") ":"")+(p.scale!=="none"?"scale("+p.scale.split(" ").join(",")+") ":"")+(p[vn]!=="none"?p[vn]:"")),s.scale=s.rotate=s.translate="none"),b=P_(t,a.svg),a.svg&&(a.uncache?(lt=t.getBBox(),m=a.xOrigin-lt.x+"px "+(a.yOrigin-lt.y)+"px",X=""):X=!n&&t.getAttribute("data-svg-origin"),t_(t,X||m,!!X||a.originIsAbsolute,a.smooth!==!1,b)),L=a.xOrigin||0,P=a.yOrigin||0,b!==ec&&(Y=b[0],Q=b[1],rt=b[2],G=b[3],_=tt=b[4],g=k=b[5],b.length===6?(x=Math.sqrt(Y*Y+Q*Q),T=Math.sqrt(G*G+rt*rt),y=Y||Q?cl(Q,Y)*Ws:0,A=rt||G?cl(rt,G)*Ws+y:0,A&&(T*=Math.abs(Math.cos(A*xl))),a.svg&&(_-=L-(L*Y+P*rt),g-=P-(L*Q+P*G))):(K=b[6],ee=b[7],ct=b[8],yt=b[9],Ht=b[10],U=b[11],_=b[12],g=b[13],v=b[14],C=cl(K,Ht),S=C*Ws,C&&(H=Math.cos(-C),z=Math.sin(-C),X=tt*H+ct*z,lt=k*H+yt*z,et=K*H+Ht*z,ct=tt*-z+ct*H,yt=k*-z+yt*H,Ht=K*-z+Ht*H,U=ee*-z+U*H,tt=X,k=lt,K=et),C=cl(-rt,Ht),E=C*Ws,C&&(H=Math.cos(-C),z=Math.sin(-C),X=Y*H-ct*z,lt=Q*H-yt*z,et=rt*H-Ht*z,U=G*z+U*H,Y=X,Q=lt,rt=et),C=cl(Q,Y),y=C*Ws,C&&(H=Math.cos(C),z=Math.sin(C),X=Y*H+Q*z,lt=tt*H+k*z,Q=Q*H-Y*z,k=k*H-tt*z,Y=X,tt=lt),S&&Math.abs(S)+Math.abs(y)>359.9&&(S=y=0,E=180-E),x=Tn(Math.sqrt(Y*Y+Q*Q+rt*rt)),T=Tn(Math.sqrt(k*k+K*K)),C=cl(tt,k),A=Math.abs(C)>2e-4?C*Ws:0,D=U?1/(U<0?-U:U):0),a.svg&&(X=t.getAttribute("transform"),a.forceCSS=t.setAttribute("transform","")||!eT(Bi(t,vn)),X&&t.setAttribute("transform",X))),Math.abs(A)>90&&Math.abs(A)<270&&(u?(x*=-1,A+=y<=0?180:-180,y+=y<=0?180:-180):(T*=-1,A+=A<=0?180:-180)),n=n||a.uncache,a.x=_-((a.xPercent=_&&(!n&&a.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-_)?-50:0)))?t.offsetWidth*a.xPercent/100:0)+c,a.y=g-((a.yPercent=g&&(!n&&a.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-g)?-50:0)))?t.offsetHeight*a.yPercent/100:0)+c,a.z=v+c,a.scaleX=Tn(x),a.scaleY=Tn(T),a.rotation=Tn(y)+d,a.rotationX=Tn(S)+d,a.rotationY=Tn(E)+d,a.skewX=A+d,a.skewY=O+d,a.transformPerspective=D+c,(a.zOrigin=parseFloat(m.split(" ")[2])||!n&&a.zOrigin||0)&&(s[Mi]=Nd(m)),a.xOffset=a.yOffset=0,a.force3D=Gi.force3D,a.renderTransform=a.svg?ZD:QE?nT:jD,a.uncache=0,a},Nd=function(t){return(t=t.split(" "))[0]+" "+t[1]},Qm=function(t,n,a){var s=ni(n);return Tn(parseFloat(n)+parseFloat(_s(t,"x",a+"px",s)))+s},jD=function(t,n){n.z="0px",n.rotationY=n.rotationX="0deg",n.force3D=0,nT(t,n)},Xs="0deg",Uu="0px",qs=") ",nT=function(t,n){var a=n||this,s=a.xPercent,u=a.yPercent,c=a.x,d=a.y,p=a.z,m=a.rotation,_=a.rotationY,g=a.rotationX,v=a.skewX,x=a.skewY,T=a.scaleX,y=a.scaleY,S=a.transformPerspective,E=a.force3D,A=a.target,O=a.zOrigin,D="",L=E==="auto"&&t&&t!==1||E===!0;if(O&&(g!==Xs||_!==Xs)){var P=parseFloat(_)*xl,b=Math.sin(P),C=Math.cos(P),H;P=parseFloat(g)*xl,H=Math.cos(P),c=Qm(A,c,b*H*-O),d=Qm(A,d,-Math.sin(P)*-O),p=Qm(A,p,C*H*-O+O)}S!==Uu&&(D+="perspective("+S+qs),(s||u)&&(D+="translate("+s+"%, "+u+"%) "),(L||c!==Uu||d!==Uu||p!==Uu)&&(D+=p!==Uu||L?"translate3d("+c+", "+d+", "+p+") ":"translate("+c+", "+d+qs),m!==Xs&&(D+="rotate("+m+qs),_!==Xs&&(D+="rotateY("+_+qs),g!==Xs&&(D+="rotateX("+g+qs),(v!==Xs||x!==Xs)&&(D+="skew("+v+", "+x+qs),(T!==1||y!==1)&&(D+="scale("+T+", "+y+qs),A.style[vn]=D||"translate(0, 0)"},ZD=function(t,n){var a=n||this,s=a.xPercent,u=a.yPercent,c=a.x,d=a.y,p=a.rotation,m=a.skewX,_=a.skewY,g=a.scaleX,v=a.scaleY,x=a.target,T=a.xOrigin,y=a.yOrigin,S=a.xOffset,E=a.yOffset,A=a.forceCSS,O=parseFloat(c),D=parseFloat(d),L,P,b,C,H;p=parseFloat(p),m=parseFloat(m),_=parseFloat(_),_&&(_=parseFloat(_),m+=_,p+=_),p||m?(p*=xl,m*=xl,L=Math.cos(p)*g,P=Math.sin(p)*g,b=Math.sin(p-m)*-v,C=Math.cos(p-m)*v,m&&(_*=xl,H=Math.tan(m-_),H=Math.sqrt(1+H*H),b*=H,C*=H,_&&(H=Math.tan(_),H=Math.sqrt(1+H*H),L*=H,P*=H)),L=Tn(L),P=Tn(P),b=Tn(b),C=Tn(C)):(L=g,C=v,P=b=0),(O&&!~(c+"").indexOf("px")||D&&!~(d+"").indexOf("px"))&&(O=_s(x,"x",c,"px"),D=_s(x,"y",d,"px")),(T||y||S||E)&&(O=Tn(O+T-(T*L+y*b)+S),D=Tn(D+y-(T*P+y*C)+E)),(s||u)&&(H=x.getBBox(),O=Tn(O+s/100*H.width),D=Tn(D+u/100*H.height)),H="matrix("+L+","+P+","+b+","+C+","+O+","+D+")",x.setAttribute("transform",H),A&&(x.style[vn]=H)},KD=function(t,n,a,s,u){var c=360,d=kn(u),p=parseFloat(u)*(d&&~u.indexOf("rad")?Ws:1),m=p-s,_=s+m+"deg",g,v;return d&&(g=u.split("_")[1],g==="short"&&(m%=c,m!==m%(c/2)&&(m+=m<0?c:-c)),g==="cw"&&m<0?m=(m+c*eM)%c-~~(m/c)*c:g==="ccw"&&m>0&&(m=(m-c*eM)%c-~~(m/c)*c)),t._pt=v=new yi(t._pt,n,a,s,m,UD),v.e=_,v.u="deg",t._props.push(a),v},lM=function(t,n){for(var a in n)t[a]=n[a];return t},QD=function(t,n,a){var s=lM({},a._gsap),u="perspective,force3D,transformOrigin,svgOrigin",c=a.style,d,p,m,_,g,v,x,T;s.svg?(m=a.getAttribute("transform"),a.setAttribute("transform",""),c[vn]=n,d=nc(a,1),ms(a,vn),a.setAttribute("transform",m)):(m=getComputedStyle(a)[vn],c[vn]=n,d=nc(a,1),c[vn]=m);for(p in Sr)m=s[p],_=d[p],m!==_&&u.indexOf(p)<0&&(x=ni(m),T=ni(_),g=x!==T?_s(a,p,m,T):parseFloat(m),v=parseFloat(_),t._pt=new yi(t._pt,d,p,g,v-g,Q0),t._pt.u=T||0,t._props.push(p));lM(d,s)};Si("padding,margin,Width,Radius",function(o,t){var n="Top",a="Right",s="Bottom",u="Left",c=(t<3?[n,a,s,u]:[n+u,n+a,s+a,s+u]).map(function(d){return t<2?o+d:"border"+d+o});wd[t>1?"border"+o:o]=function(d,p,m,_,g){var v,x;if(arguments.length<4)return v=c.map(function(T){return hr(d,T,m)}),x=v.join(" "),x.split(v[0]).length===5?v[0]:x;v=(_+"").split(" "),x={},c.forEach(function(T,y){return x[T]=v[y]=v[y]||v[(y-1)/2|0]}),d.init(p,x,g)}});var iT={name:"css",register:$0,targetTest:function(t){return t.style&&t.nodeType},init:function(t,n,a,s,u){var c=this._props,d=t.style,p=a.vars.startAt,m,_,g,v,x,T,y,S,E,A,O,D,L,P,b,C,H;U_||$0(),this.styles=this.styles||KE(t),C=this.styles.props,this.tween=a;for(y in n)if(y!=="autoRound"&&(_=n[y],!(Ii[y]&&HE(y,n,a,s,t,u)))){if(x=typeof _,T=wd[y],x==="function"&&(_=_.call(a,s,t,u),x=typeof _),x==="string"&&~_.indexOf("random(")&&(_=Qu(_)),T)T(this,t,y,_,a)&&(b=1);else if(y.substr(0,2)==="--")m=(getComputedStyle(t).getPropertyValue(y)+"").trim(),_+="",us.lastIndex=0,us.test(m)||(S=ni(m),E=ni(_),E?S!==E&&(m=_s(t,y,m,E)+E):S&&(_+=S)),this.add(d,"setProperty",m,_,s,u,0,0,y),c.push(y),C.push(y,0,d[y]);else if(x!=="undefined"){if(p&&y in p?(m=typeof p[y]=="function"?p[y].call(a,s,t,u):p[y],kn(m)&&~m.indexOf("random(")&&(m=Qu(m)),ni(m+"")||m==="auto"||(m+=Gi.units[y]||ni(hr(t,y))||""),(m+"").charAt(1)==="="&&(m=hr(t,y))):m=hr(t,y),v=parseFloat(m),A=x==="string"&&_.charAt(1)==="="&&_.substr(0,2),A&&(_=_.substr(2)),g=parseFloat(_),y in Ga&&(y==="autoAlpha"&&(v===1&&hr(t,"visibility")==="hidden"&&g&&(v=0),C.push("visibility",0,d.visibility),os(this,d,"visibility",v?"inherit":"hidden",g?"inherit":"hidden",!g)),y!=="scale"&&y!=="transform"&&(y=Ga[y],~y.indexOf(",")&&(y=y.split(",")[0]))),O=y in Sr,O){if(this.styles.save(y),H=_,x==="string"&&_.substring(0,6)==="var(--"){if(_=Bi(t,_.substring(4,_.indexOf(")"))),_.substring(0,5)==="calc("){var z=t.style.perspective;t.style.perspective=_,_=Bi(t,"perspective"),z?t.style.perspective=z:ms(t,"perspective")}g=parseFloat(_)}if(D||(L=t._gsap,L.renderTransform&&!n.parseTransform||nc(t,n.parseTransform),P=n.smoothOrigin!==!1&&L.smooth,D=this._pt=new yi(this._pt,d,vn,0,1,L.renderTransform,L,0,-1),D.dep=1),y==="scale")this._pt=new yi(this._pt,L,"scaleY",L.scaleY,(A?gl(L.scaleY,A+g):g)-L.scaleY||0,Q0),this._pt.u=0,c.push("scaleY",y),y+="X";else if(y==="transformOrigin"){C.push(Mi,0,d[Mi]),_=WD(_),L.svg?t_(t,_,0,P,0,this):(E=parseFloat(_.split(" ")[2])||0,E!==L.zOrigin&&os(this,L,"zOrigin",L.zOrigin,E),os(this,d,y,Nd(m),Nd(_)));continue}else if(y==="svgOrigin"){t_(t,_,1,P,0,this);continue}else if(y in tT){KD(this,L,y,v,A?gl(v,A+_):_);continue}else if(y==="smoothOrigin"){os(this,L,"smooth",L.smooth,_);continue}else if(y==="force3D"){L[y]=_;continue}else if(y==="transform"){QD(this,_,t);continue}}else y in d||(y=Cl(y)||y);if(O||(g||g===0)&&(v||v===0)&&!DD.test(_)&&y in d)S=(m+"").substr((v+"").length),g||(g=0),E=ni(_)||(y in Gi.units?Gi.units[y]:S),S!==E&&(v=_s(t,y,m,E)),this._pt=new yi(this._pt,O?L:d,y,v,(A?gl(v,A+g):g)-v,!O&&(E==="px"||y==="zIndex")&&n.autoRound!==!1?PD:Q0),this._pt.u=E||0,O&&H!==_?(this._pt.b=m,this._pt.e=H,this._pt.r=OD):S!==E&&E!=="%"&&(this._pt.b=m,this._pt.r=LD);else if(y in d)qD.call(this,t,y,m,A?A+_:_);else if(y in t)this.add(t,y,m||t[y],A?A+_:_,s,u);else if(y!=="parseTransform"){M_(y,_);continue}O||(y in d?C.push(y,0,d[y]):typeof t[y]=="function"?C.push(y,2,t[y]()):C.push(y,1,m||t[y])),c.push(y)}}b&&qE(this)},render:function(t,n){if(n.tween._time||!L_())for(var a=n._pt;a;)a.r(t,a.d),a=a._next;else n.styles.revert()},get:hr,aliases:Ga,getSetter:function(t,n,a){var s=Ga[n];return s&&s.indexOf(",")<0&&(n=s),n in Sr&&n!==Mi&&(t._gsap.x||hr(t,"x"))?a&&tM===a?n==="scale"?BD:zD:(tM=a||{})&&(n==="scale"?HD:GD):t.style&&!x_(t.style[n])?ID:~n.indexOf("-")?FD:N_(t,n)},core:{_removeProperty:ms,_getMatrix:P_}};Ei.utils.checkPrefix=Cl;Ei.core.getStyleSaver=KE;(function(o,t,n,a){var s=Si(o+","+t+","+n,function(u){Sr[u]=1});Si(t,function(u){Gi.units[u]="deg",tT[u]=1}),Ga[s[13]]=o+","+t,Si(a,function(u){var c=u.split(":");Ga[c[1]]=s[c[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Si("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(o){Gi.units[o]="px"});Ei.registerPlugin(iT);var Fu=Ei.registerPlugin(iT)||Ei;Fu.core.Tween;const JD=`
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,$D=`
  precision highp float;

  varying vec2 vUv;

  uniform float uTime;
  uniform float uResolution;

  // Color tokens
  uniform vec3 uBorderColor;
  uniform vec3 uLikedColor;

  // Animation state uniforms (driven by GSAP)
  uniform float uHover;
  uniform float uRedFill;
  uniform float uSparkFlash;
  uniform float uShockwave;
  uniform float uFireRise;
  uniform float uFireTail;
  uniform float uFireIntensity;

  uniform float uIceFlash;
  uniform float uIceProgress;
  uniform float uIceOpacity;
  uniform float uMeltFront;
  uniform float uMeltActive;

  float dot2(vec2 v) {
    return dot(v, v);
  }

  // Exact Heart Signed Distance Field (Inigo Quilez)
  // Bottom tip: (0.0, 0.0), top lobes: y ≈ 1.1035, width ≈ 1.207
  float sdHeart(vec2 p) {
    p.x = abs(p.x);
    if (p.y + p.x > 1.0) {
      return sqrt(dot2(p - vec2(0.25, 0.75))) - 0.35355339;
    }
    return sqrt(min(
      dot2(p - vec2(0.00, 1.00)),
      dot2(p - 0.5 * max(p.x + p.y, 0.0))
    )) * sign(p.x - p.y);
  }

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  vec2 hash22(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.xx + p3.yz) * p3.zy);
  }

  float valueNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);

    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));

    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  // Fast 3-octave fBM with rotation to break grid alignment
  float fbm3(vec2 p) {
    float v = 0.0;
    float a = 0.54;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 3; i++) {
      v += a * valueNoise(p);
      p = rot * p * 2.08 + vec2(11.3, 23.7);
      a *= 0.48;
    }
    return v;
  }

  // Single-pass Voronoi cellular crystal returning:
  // x = F2 - F1 (clean fracture edge distance)
  // y = cell ID hash (per-facet brightness)
  // z = F1 (distance to crystal core)
  vec3 voronoiFast(vec2 x) {
    vec2 n = floor(x);
    vec2 f = fract(x);

    float d1 = 8.0;
    float d2 = 8.0;
    float cellId = 0.0;

    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec2 g = vec2(float(i), float(j));
        vec2 o = hash22(n + g);
        vec2 r = g + o - f;
        float d = dot(r, r);
        if (d < d1) {
          d2 = d1;
          d1 = d;
          cellId = hash21(n + g);
        } else if (d < d2) {
          d2 = d;
        }
      }
    }

    float f1 = sqrt(d1);
    float f2 = sqrt(d2);
    return vec3(f2 - f1, cellId, f1);
  }

  // Physical blackbody-inspired fire color ramp
  vec3 firePalette(float t) {
    t = clamp(t, 0.0, 1.0);
    vec3 darkRed  = vec3(0.60, 0.02, 0.04);
    vec3 crimson  = vec3(0.95, 0.16, 0.04);
    vec3 orange   = vec3(1.00, 0.48, 0.02);
    vec3 gold     = vec3(1.00, 0.86, 0.22);
    vec3 whiteHot = vec3(1.00, 0.99, 0.92);

    vec3 col = mix(darkRed, crimson, smoothstep(0.00, 0.26, t));
    col = mix(col, orange, smoothstep(0.22, 0.54, t));
    col = mix(col, gold, smoothstep(0.50, 0.78, t));
    col = mix(col, whiteHot, smoothstep(0.75, 1.00, t));
    return col;
  }

  vec4 over(vec4 top, vec4 bottom) {
    float outA = top.a + bottom.a * (1.0 - top.a);
    vec3 outRgb = (top.rgb * top.a + bottom.rgb * bottom.a * (1.0 - top.a)) / max(outA, 0.0001);
    return vec4(outRgb, outA);
  }

  void main() {
    // Map canvas UV (0..1) into Heart SDF space (canvas is 2.4x button size)
    vec2 centered = (vUv - 0.5) * 3.04;
    vec2 hp = vec2(centered.x, centered.y + 0.552);

    float d = sdHeart(hp);

    // Fast O(1) early-out for empty outer canvas pixels when no shockwave is active
    if (d > 0.65 && uShockwave < 0.001) {
      gl_FragColor = vec4(0.0);
      return;
    }

    float aa = max(3.04 / max(uResolution, 64.0) * 1.35, 0.006);
    float insideMask = 1.0 - smoothstep(-aa, aa, d);
    float strokeHalf = 0.036;
    float borderMask = 1.0 - smoothstep(strokeHalf - aa, strokeHalf + aa, abs(d));

    // Normalized vertical axis along heart (0 = bottom tip, 1 = top lobes)
    float hy = clamp(hp.y / 1.12, -0.35, 1.55);

    // -------------------------------------------------------------------------
    // 1. MELT MASK (branch-gated: only runs during thaw)
    // -------------------------------------------------------------------------
    float meltMask = 1.0;
    float meltEdge = 1.35;
    bool isMelting = (uMeltActive > 0.001 || uMeltFront < 1.28);
    if (isMelting && d < 0.22) {
      float meltNoise = (fbm3(vec2(hp.x * 4.4, hp.y * 2.4 - uTime * 0.55)) - 0.5) * 0.19;
      float dripCurve = (1.0 - abs(hp.x) * 0.58) * 0.07;
      meltEdge = uMeltFront + meltNoise - dripCurve;
      float remainingFactor = 1.0 - smoothstep(meltEdge - 0.065, meltEdge + 0.045, hy);
      meltMask = mix(1.0, remainingFactor, smoothstep(0.0, 0.05, uMeltActive + step(uMeltFront, 1.28)));
    }

    // -------------------------------------------------------------------------
    // 2. BASE HEART FILL (Transparent when unliked; sculptural crimson when liked)
    // -------------------------------------------------------------------------
    vec4 color = vec4(0.0);

    float activeRed = uRedFill * meltMask;
    if (activeRed > 0.001 && uFireIntensity > 0.01 && d < 0.08) {
      float redRevealNoise = (valueNoise(vec2(hp.x * 4.2, hp.y * 4.2 - uTime * 1.6)) - 0.5) * 0.16;
      float fireRedGate = smoothstep(hy - 0.14, hy + 0.14, uFireRise + redRevealNoise);
      activeRed *= fireRedGate;
    }

    if (activeRed > 0.001 && insideMask > 0.001) {
      float depth = clamp(-d / 0.42, 0.0, 1.0);
      vec3 deepCrimson = uLikedColor * vec3(0.68, 0.50, 0.56);
      vec3 coreCrimson = uLikedColor;
      vec3 highlightCrimson = mix(uLikedColor, vec3(1.0, 0.64, 0.70), 0.36);

      float lobeSpec = smoothstep(0.32, 0.0, length(hp - vec2(-0.24, 0.84))) * 0.34;
      float rightSpec = smoothstep(0.28, 0.0, length(hp - vec2(0.25, 0.85))) * 0.16;
      float innerRim = smoothstep(0.14, 0.0, abs(d + 0.05)) * 0.18 * smoothstep(0.15, 0.95, hy);

      vec3 redRgb = mix(deepCrimson, coreCrimson, smoothstep(0.0, 0.55, depth));
      redRgb = mix(redRgb, highlightCrimson, lobeSpec + rightSpec + innerRim);
      redRgb += vec3(0.06, 0.01, 0.02) * uHover;

      color = over(vec4(redRgb, insideMask * activeRed), color);
    }

    // -------------------------------------------------------------------------
    // 3. CRISP BORDER LAYER (Neutral gray in initial state; melts back cleanly)
    // -------------------------------------------------------------------------
    if (borderMask > 0.001) {
      vec3 borderRgb = uBorderColor;
      borderRgb = mix(borderRgb, uBorderColor * 0.78 + vec3(0.14, 0.05, 0.05), uHover * (1.0 - activeRed) * 0.5);
      vec3 likedBorder = uLikedColor * vec3(0.76, 0.54, 0.60);
      borderRgb = mix(borderRgb, likedBorder, activeRed * 0.92);

      if (uFireIntensity > 0.001) {
        float borderFireBand = smoothstep(uFireTail - 0.18, uFireTail + 0.12, hy)
                             * (1.0 - smoothstep(uFireRise - 0.14, uFireRise + 0.14, hy));
        borderRgb = mix(borderRgb, vec3(1.0, 0.68, 0.16), clamp(borderFireBand * uFireIntensity * 1.5, 0.0, 1.0));
      }

      if (uIceOpacity > 0.001) {
        float frostBorder = uIceOpacity * meltMask;
        borderRgb = mix(borderRgb, vec3(0.78, 0.95, 1.0), frostBorder * 0.92);
      }

      color = over(vec4(borderRgb, borderMask), color);
    }

    // -------------------------------------------------------------------------
    // 4. VOLUMETRIC FIRE LAYER (Bottom-to-Top Engulfment + Licking Top Plumes)
    // -------------------------------------------------------------------------
    if (uFireIntensity > 0.001 && d < 0.62) {
      vec2 fireUv = vec2(hp.x * 2.9, hp.y * 1.85 - uTime * 4.1);
      float warp = fbm3(fireUv + vec2(3.1, 1.7)) - 0.5;
      float flameNoise = fbm3(fireUv * 1.65 + vec2(warp * 1.45, -uTime * 1.5));

      // Tall, expressive licking flame tongues leaping above the top lobes
      float tongueNoise = fbm3(vec2(hp.x * 4.4 + warp * 0.9, hp.y * 1.5 - uTime * 5.2));
      float upwardReach = smoothstep(0.05, 1.08, hy) * 0.48 * uFireIntensity;
      float plumeTaper = smoothstep(1.72, 0.72, hy) * smoothstep(0.92, 0.02, abs(hp.x));
      float flameDist = d - upwardReach * (0.24 + 0.76 * tongueNoise) * plumeTaper;

      float silhouetteMask = 1.0 - smoothstep(-0.04, 0.13 + 0.18 * flameNoise, flameDist);

      // Rising front (bottom -> top) & trailing extinguish wave (bottom -> top)
      float frontPerturb = (flameNoise - 0.5) * 0.40;
      float belowFront = 1.0 - smoothstep(uFireRise - 0.18, uFireRise + 0.14, hy + frontPerturb);
      float aboveTail  = smoothstep(uFireTail - 0.24, uFireTail + 0.18, hy + frontPerturb * 0.75);
      float fireBand = belowFront * aboveTail;

      // Bold, luminous licking flames with distinct darker crimson-orange outer tips
      float flameDensity = clamp(flameNoise * 0.84 + tongueNoise * 0.34 + insideMask * 0.34 - max(d, 0.0) * 1.42, 0.0, 1.4);
      float fireMask = smoothstep(0.22, 0.72, flameDensity) * silhouetteMask * fireBand * uFireIntensity;

      // Hottest near inner core & advancing flame tip
      float frontBoost = exp(-pow((hy - (uFireRise - 0.16)) * 3.0, 2.0)) * 0.32;
      float temperature = clamp(smoothstep(0.20, 0.95, flameDensity) * (0.64 + 0.36 * insideMask) + frontBoost - max(d, 0.0) * 0.75, 0.0, 1.0);
      vec3 flameRgb = firePalette(temperature);

      // Warm ambient radiant fire glow around the heart
      float halo = exp(-max(d, 0.0) * 4.2) * fireBand * uFireIntensity * 0.44;
      color = over(vec4(vec3(1.0, 0.38, 0.04), halo), color);

      color = over(vec4(flameRgb * 1.12, clamp(fireMask * 1.22, 0.0, 1.0)), color);
    }

    // -------------------------------------------------------------------------
    // 5. IGNITION SPARK & HYPE SHOCKWAVE RING
    // -------------------------------------------------------------------------
    if (uSparkFlash > 0.001 && d < 0.45) {
      float sparkDist = length(hp - vec2(0.0, 0.04));
      float sparkCore = exp(-sparkDist * 10.5) * uSparkFlash;
      float sparkHalo = exp(-sparkDist * 4.0) * uSparkFlash * 0.6;
      vec3 sparkCol = mix(vec3(1.0, 0.54, 0.08), vec3(1.0, 0.98, 0.90), clamp(sparkCore * 1.4, 0.0, 1.0));
      color = over(vec4(sparkCol, clamp(sparkCore + sparkHalo, 0.0, 1.0)), color);
    }

    if (uShockwave > 0.001 && uShockwave < 0.999) {
      float ringDist = length(hp - vec2(0.0, 0.48));
      float targetRadius = mix(0.14, 1.15, uShockwave);
      float ringWidth = mix(0.06, 0.014, uShockwave);
      float ring = 1.0 - smoothstep(0.0, ringWidth, abs(ringDist - targetRadius));
      float fade = (1.0 - uShockwave) * smoothstep(0.0, 0.12, uShockwave);
      vec3 ringCol = mix(vec3(1.0, 0.86, 0.34), vec3(1.0, 0.24, 0.32), uShockwave);
      color = over(vec4(ringCol, ring * fade * 0.78), color);
    }

    // -------------------------------------------------------------------------
    // 6. CRYOGENIC FREEZE LAYER (Single-pass Voronoi Ice Crystals + Frost Rim)
    // -------------------------------------------------------------------------
    if (uIceOpacity > 0.001 && d < 0.24) {
      float frostNoise = fbm3(hp * 4.4 + vec2(4.2, -1.9));
      float radialGrow = clamp((-d) / 0.55, 0.0, 1.0);
      float freezeThreshold = uIceProgress * 1.52 - (radialGrow * 0.54 + frostNoise * 0.42);
      float crystalMask = smoothstep(-0.08, 0.14, freezeThreshold);

      vec3 vor = voronoiFast(hp * 5.6 + vec2(1.7, 2.3));
      float cracks = 1.0 - smoothstep(0.025, 0.095, vor.x);
      float facetLight = 0.52 + 0.48 * vor.y;
      float bevel = clamp(-d / 0.36, 0.0, 1.0);

      float glintAngle = sin(vor.y * 19.0 + uTime * 2.4 + hp.x * 4.5);
      float glint = smoothstep(0.84, 1.0, glintAngle) * (0.45 + 0.55 * cracks);

      vec3 deepIce    = vec3(0.05, 0.46, 0.78);
      vec3 midIce     = vec3(0.36, 0.80, 0.99);
      vec3 frostWhite = vec3(0.92, 0.98, 1.00);

      vec3 iceRgb = mix(deepIce, midIce, facetLight * (0.44 + 0.56 * bevel));
      iceRgb = mix(iceRgb, vec3(0.56, 0.66, 0.84), (1.0 - uIceProgress) * 0.24);
      float rimFrost = smoothstep(0.14, 0.0, abs(d + 0.03));
      iceRgb = mix(iceRgb, frostWhite, clamp(cracks * 0.74 + rimFrost * 0.56 + glint * 0.88, 0.0, 1.0));

      // Delicate crystalline frost rime clinging just outside the heart silhouette
      float rimeJagged = smoothstep(0.28, 0.82, frostNoise * 0.72 + (1.0 - vor.z) * 0.48);
      float outerRime = (1.0 - smoothstep(0.0, 0.105 * rimeJagged, max(d, 0.0)))
                      * smoothstep(0.0, 0.02, d + 0.02)
                      * crystalMask;

      float iceAlphaInside = insideMask * crystalMask * uIceOpacity * meltMask;
      float iceAlphaRime = outerRime * uIceOpacity * meltMask * 0.82;

      float coldAura = exp(-max(d, 0.0) * 6.0) * crystalMask * uIceOpacity * meltMask * 0.30;
      color = over(vec4(vec3(0.45, 0.86, 1.0), coldAura), color);
      color = over(vec4(iceRgb, clamp(iceAlphaInside * 0.95 + iceAlphaRime, 0.0, 1.0)), color);
    }

    // -------------------------------------------------------------------------
    // 7. CRYOGENIC SNAP FLASH & LIQUID MELT MENISCUS
    // -------------------------------------------------------------------------
    if (uIceFlash > 0.001 && d < 0.22) {
      float flashEdge = exp(-abs(d) * 8.5) * uIceFlash;
      float flashFill = insideMask * uIceFlash * 0.38;
      color = over(vec4(vec3(0.86, 0.98, 1.0), clamp(flashEdge + flashFill, 0.0, 0.92)), color);
    }

    if (uMeltActive > 0.001 && insideMask > 0.001) {
      float distToMelt = abs(hy - meltEdge);
      float meniscus = exp(-pow(distToMelt / 0.06, 2.0)) * insideMask * uMeltActive;
      float wetSheen = smoothstep(0.22, 0.88, valueNoise(vec2(hp.x * 8.5, hp.y * 6.5 + uTime * 2.8)));
      vec3 waterCol = mix(vec3(0.60, 0.90, 1.0), vec3(0.98, 1.0, 1.0), wetSheen * 0.78);
      color = over(vec4(waterCol, meniscus * 0.88), color);

      float wetTrail = smoothstep(meltEdge + 0.16, meltEdge, hy)
                     * smoothstep(meltEdge - 0.01, meltEdge + 0.03, hy)
                     * insideMask * uMeltActive * 0.24;
      color = over(vec4(vec3(0.76, 0.95, 1.0), wetTrail), color);
    }

    gl_FragColor = vec4(color.rgb, clamp(color.a, 0.0, 1.0));
  }
`;class tU{particles=[];get activeCount(){return this.particles.length}clear(){this.particles.length=0}spawnIgnitionBurst(t,n,a){const s=n+a*.44;for(let u=0;u<16;u++){const c=-Math.PI*.5+(Math.random()-.5)*Math.PI*1.15,d=a*(1.1+Math.random()*1.6);this.particles.push({kind:"spark",x:t+(Math.random()-.5)*a*.16,y:s+(Math.random()-.5)*a*.08,vx:Math.cos(c)*d,vy:Math.sin(c)*d-a*.25,size:Math.max(1.5,a*(.022+Math.random()*.022)),life:0,maxLife:.34+Math.random()*.26,phase:Math.random()*Math.PI*2,wobble:(Math.random()-.5)*18,rotation:0,vRot:0})}}spawnEmber(t,n,a,s){const u=.18+Math.sin(Math.min(1,Math.max(0,s))*Math.PI*.85)*.42,c=t+(Math.random()-.5)*a*u*2,d=n+a*(.45-s*.92);this.particles.push({kind:"ember",x:c,y:d,vx:(Math.random()-.5)*a*.42,vy:-a*(.85+Math.random()*.95),size:Math.max(1.4,a*(.018+Math.random()*.028)),life:0,maxLife:.45+Math.random()*.45,phase:Math.random()*Math.PI*2,wobble:a*(.35+Math.random()*.45),rotation:0,vRot:0})}spawnFrostBurst(t,n,a){for(let s=0;s<14;s++){const u=Math.random()*Math.PI*2,c=a*(.38+Math.random()*.22),d=a*(.18+Math.random()*.32);this.particles.push({kind:"frost",x:t+Math.cos(u)*c,y:n+Math.sin(u)*c*.92,vx:Math.cos(u)*d,vy:Math.sin(u)*d+a*.14,size:Math.max(2.2,a*(.032+Math.random()*.034)),life:0,maxLife:.55+Math.random()*.42,phase:Math.random()*Math.PI*2,wobble:0,rotation:Math.random()*Math.PI,vRot:(Math.random()-.5)*2.2})}}spawnMeltDrop(t,n,a){const s=(Math.random()-.5)*a*.34,u=Math.abs(s)*.45;this.particles.push({kind:"drop",x:t+s,y:n+a*.44-u,vx:s*.12,vy:a*(.28+Math.random()*.25),size:Math.max(3,a*(.052+Math.random()*.032)),life:0,maxLife:.48+Math.random()*.26,phase:0,wobble:0,rotation:0,vRot:0})}update(t,n){for(let a=this.particles.length-1;a>=0;a--){const s=this.particles[a];if(s!==void 0){if(s.life+=t,s.life>=s.maxLife){this.particles.splice(a,1);continue}s.kind==="spark"?(s.vx*=Math.pow(.18,t),s.vy*=Math.pow(.28,t),s.vy-=n*.45*t,s.x+=s.vx*t,s.y+=s.vy*t):s.kind==="ember"?(s.phase+=t*7.5,s.x+=(s.vx+Math.sin(s.phase)*s.wobble)*t,s.y+=s.vy*t,s.vy*=Math.pow(.62,t)):s.kind==="frost"?(s.vx*=Math.pow(.24,t),s.vy+=n*.22*t,s.x+=s.vx*t,s.y+=s.vy*t,s.rotation+=s.vRot*t):s.kind==="drop"&&(s.vy+=n*4.4*t,s.x+=s.vx*t,s.y+=s.vy*t)}}}render(t,n,a){if(t.clearRect(0,0,n,a),this.particles.length!==0)for(const s of this.particles){const u=s.life/s.maxLife,c=Math.min(1,u/.14),d=1-Math.pow(u,1.7),p=Math.max(0,Math.min(1,c*d));if(t.save(),s.kind==="spark"||s.kind==="ember"){t.globalCompositeOperation="lighter";const m=s.size*(1-u*.45),_=t.createRadialGradient(s.x,s.y,0,s.x,s.y,m*2.6);s.kind==="spark"?(_.addColorStop(0,`rgba(255, 252, 232, ${p})`),_.addColorStop(.38,`rgba(255, 200, 62, ${p*.88})`),_.addColorStop(1,"rgba(255, 92, 0, 0)")):(_.addColorStop(0,`rgba(255, 240, 175, ${p})`),_.addColorStop(.42,`rgba(255, 132, 28, ${p*.8})`),_.addColorStop(1,"rgba(255, 45, 10, 0)")),t.fillStyle=_,t.beginPath(),t.arc(s.x,s.y,m*2.6,0,Math.PI*2),t.fill()}else if(s.kind==="frost"){const m=s.size*(.55+Math.sin(u*Math.PI)*.65);t.translate(s.x,s.y),t.rotate(s.rotation),t.fillStyle=`rgba(224, 244, 255, ${p*.95})`,t.shadowColor=`rgba(56, 189, 248, ${p*.85})`,t.shadowBlur=m*1.4,t.beginPath();for(let _=0;_<4;_++){const g=_*Math.PI/2,v=g+Math.PI/4,x=Math.cos(g)*m,T=Math.sin(g)*m,y=Math.cos(v)*m*.26,S=Math.sin(v)*m*.26;_===0?t.moveTo(x,T):t.lineTo(x,T),t.lineTo(y,S)}t.closePath(),t.fill()}else if(s.kind==="drop"){const m=1+Math.min(.85,u*1.1),_=s.size*(1-u*.22);t.translate(s.x,s.y),t.beginPath(),t.moveTo(0,-_*1.55*m),t.bezierCurveTo(_*.95,-_*.2,_*1.05,_*.75,0,_*1.05),t.bezierCurveTo(-_*1.05,_*.75,-_*.95,-_*.2,0,-_*1.55*m),t.closePath();const g=t.createRadialGradient(-_*.25,_*.15,_*.1,0,0,_*1.4);g.addColorStop(0,`rgba(245, 252, 255, ${p*.92})`),g.addColorStop(.55,`rgba(125, 211, 252, ${p*.72})`),g.addColorStop(1,`rgba(14, 165, 233, ${p*.38})`),t.fillStyle=g,t.fill(),t.strokeStyle=`rgba(255, 255, 255, ${p*.55})`,t.lineWidth=Math.max(.75,_*.16),t.stroke()}t.restore()}}}const aT=12,cs=new Set,e_=new Map;function rT(o,t){return cs.has(o)?!0:cs.size<aT?(cs.add(o),!0):(t!==void 0&&e_.set(o,t),!1)}function sT(o){cs.delete(o);for(const[t,n]of e_){if(cs.size>=aT)return;cs.add(t),e_.delete(t),n();return}}function eU(o){if(cs.has(o))return;const t=cs.values().next();!t.done&&t.value!==void 0&&sT(t.value),rT(o)}const nU=2.4;function Pi(o,t,n){const a=o.uniforms[t];a!==void 0&&(a.value=n)}function id(o,t){const n=new We;try{n.set(o)}catch{n.set(t)}return new ht(n.r,n.g,n.b)}const iU=({liked:o,defaultLiked:t=!1,onChange:n,onPhaseChange:a,size:s=64,borderColor:u="#9CA3AF",likedColor:c="#E11D48",timeScale:d=1,reducedMotion:p,disabled:m=!1,ariaLabel:_,className:g=""})=>{const v=o!==void 0,[x,T]=bt.useState(t),y=v?o:x,[S,E]=bt.useState(!0),[A,O]=bt.useState(!1),D=bt.useMemo(()=>`heart-${Math.random().toString(36).slice(2,10)}`,[]),[L,P]=bt.useState(!1),b=p??A,C=bt.useRef(null),H=bt.useRef(null),z=bt.useRef(null),Y=bt.useRef(null),Q=bt.useRef(null),rt=bt.useRef(null),G=bt.useRef(null),tt=bt.useRef(new tU),k=bt.useRef(null),X=bt.useRef(null),lt=bt.useRef(0),et=bt.useRef(0),ct=bt.useRef(!1),yt=bt.useRef(!1),Ht=bt.useRef(y),ee=bt.useRef(0),U=bt.useRef(0),K=bt.useRef(d),St=bt.useRef(a),Et=bt.useRef({hover:0,redFill:y?1:0,sparkFlash:0,shockwave:0,fireRise:y?1.45:-.25,fireTail:y?1.65:-.35,fireIntensity:0,iceFlash:0,iceProgress:0,iceOpacity:0,meltFront:1.35,meltActive:0});bt.useEffect(()=>{K.current=Math.max(.1,d),k.current&&k.current.timeScale(K.current)},[d]),bt.useEffect(()=>{St.current=a},[a]),bt.useEffect(()=>{if(typeof window>"u"||!window.matchMedia)return;const Ct=window.matchMedia("(prefers-reduced-motion: reduce)");O(Ct.matches);const Kt=de=>O(de.matches);return Ct.addEventListener("change",Kt),()=>Ct.removeEventListener("change",Kt)},[]);const vt=bt.useMemo(()=>Math.round(s*nU),[s]),Nt=bt.useCallback(Ct=>{St.current?.(Ct)},[]),$t=bt.useCallback(Ct=>{const Kt=Y.current,de=Q.current,Ae=rt.current,fe=G.current,j=z.current,oe=Et.current;if(!Kt||!de||!Ae||!fe)return;const Re=Ct*K.current;if(et.current+=Re,Pi(fe,"uTime",et.current),Pi(fe,"uHover",oe.hover),Pi(fe,"uRedFill",oe.redFill),Pi(fe,"uSparkFlash",oe.sparkFlash),Pi(fe,"uShockwave",oe.shockwave),Pi(fe,"uFireRise",oe.fireRise),Pi(fe,"uFireTail",oe.fireTail),Pi(fe,"uFireIntensity",oe.fireIntensity),Pi(fe,"uIceFlash",oe.iceFlash),Pi(fe,"uIceProgress",oe.iceProgress),Pi(fe,"uIceOpacity",oe.iceOpacity),Pi(fe,"uMeltFront",oe.meltFront),Pi(fe,"uMeltActive",oe.meltActive),Kt.render(de,Ae),j){const Ce=j.getContext("2d");if(Ce){const Dt=Math.min(window.devicePixelRatio||1,2),Ge=j.width/Dt*.5,ne=j.height/Dt*.5;if(oe.fireIntensity>.18&&oe.fireRise>-.05&&oe.fireTail<1.25)for(ee.current+=Re*34*oe.fireIntensity;ee.current>=1;){ee.current-=1;const re=Math.max(0,oe.fireTail),F=Math.min(1.05,Math.max(re+.05,oe.fireRise)),R=re+Math.random()*(F-re);tt.current.spawnEmber(Ge,ne,s,R)}else ee.current=0;if(oe.meltActive>.3&&oe.meltFront<.85&&oe.meltFront>-.1)for(U.current+=Re*12.5*oe.meltActive;U.current>=1;)U.current-=1,tt.current.spawnMeltDrop(Ge,ne,s);else U.current=0;tt.current.update(Re,s),Ce.save(),Ce.setTransform(Dt,0,0,Dt,0,0),tt.current.render(Ce,vt,vt),Ce.restore()}}},[s,vt]),Tt=bt.useCallback(()=>{if(X.current!==null)return;lt.current=performance.now();const Ct=Kt=>{const de=Math.min((Kt-lt.current)/1e3,.05);lt.current=Kt,$t(de),ct.current||tt.current.activeCount>0||Et.current.fireIntensity>.002||Et.current.iceOpacity>.002||Et.current.meltActive>.002||Et.current.shockwave>.002?X.current=requestAnimationFrame(Ct):X.current=null};X.current=requestAnimationFrame(Ct)},[$t]);bt.useEffect(()=>{if(b)return;let Ct=!1;const Kt=rT(D,()=>{Ct||P(!0)});return P(Kt),()=>{Ct=!0,sT(D)}},[D,b]),bt.useEffect(()=>{if(b||!L)return;const Ct=H.current,Kt=z.current;if(!Ct)return;let de;try{de=new UN({canvas:Ct,alpha:!0,antialias:!0,premultipliedAlpha:!1,powerPreference:"high-performance"})}catch{E(!1);return}const Ae=Math.min(window.devicePixelRatio||1,2);de.setPixelRatio(Ae),de.setSize(vt,vt,!1),de.setClearColor(0,0),Kt&&(Kt.width=Math.round(vt*Ae),Kt.height=Math.round(vt*Ae),Kt.style.width=`${vt}px`,Kt.style.height=`${vt}px`);const fe=new xR,j=new QM(-1,1,1,-1,0,1),oe=Et.current,Re=new hs({vertexShader:JD,fragmentShader:$D,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uTime:{value:et.current},uResolution:{value:vt*Ae},uBorderColor:{value:id(u,"#9CA3AF")},uLikedColor:{value:id(c,"#E11D48")},uHover:{value:oe.hover},uRedFill:{value:oe.redFill},uSparkFlash:{value:oe.sparkFlash},uShockwave:{value:oe.shockwave},uFireRise:{value:oe.fireRise},uFireTail:{value:oe.fireTail},uFireIntensity:{value:oe.fireIntensity},uIceFlash:{value:oe.iceFlash},uIceProgress:{value:oe.iceProgress},uIceOpacity:{value:oe.iceOpacity},uMeltFront:{value:oe.meltFront},uMeltActive:{value:oe.meltActive}}}),Ce=new oc(2,2),Dt=new ds(Ce,Re);return fe.add(Dt),Y.current=de,Q.current=fe,rt.current=j,G.current=Re,E(!0),$t(0),()=>{X.current!==null&&(cancelAnimationFrame(X.current),X.current=null),k.current?.kill(),k.current=null,Ce.dispose(),Re.dispose(),de.dispose(),de.forceContextLoss(),Y.current=null,Q.current=null,rt.current=null,G.current=null}},[b,vt,$t]),bt.useEffect(()=>{const Ct=G.current;if(!Ct)return;const Kt=Ct.uniforms.uBorderColor,de=Ct.uniforms.uLikedColor;Kt!==void 0&&(Kt.value=id(u,"#9CA3AF")),de!==void 0&&(de.value=id(c,"#E11D48")),$t(0)},[u,c,$t]);const kt=bt.useCallback(()=>{const Ct=Et.current,Kt=C.current,de=z.current;k.current?.kill(),ct.current=!0;const Ae=Ct.iceOpacity>.05;if(de){const j=Math.min(window.devicePixelRatio||1,2);tt.current.spawnIgnitionBurst(de.width/j*.5,de.height/j*.5,s)}const fe=Fu.timeline({onComplete:()=>{ct.current=!1,Nt("idle-liked")}});fe.timeScale(K.current),k.current=fe,Nt("igniting"),Ct.fireRise=-.22,Ct.fireTail=-.35,Ct.meltFront=1.35,Ct.meltActive=0,Ct.shockwave=0,Ct.sparkFlash=0,Ae?fe.to(Ct,{iceOpacity:0,iceProgress:0,iceFlash:0,duration:.14,ease:"power2.out"},0):(Ct.iceOpacity=0,Ct.iceProgress=0,Ct.iceFlash=0),Kt&&(fe.killTweensOf(Kt),fe.fromTo(Kt,{scale:.85,x:0,rotation:0},{scale:1.15,rotation:-3.5,duration:.16,ease:"back.out(2.6)"},0).to(Kt,{scale:1.03,rotation:1.2,duration:.24,ease:"power2.out"},.16).to(Kt,{scale:1,rotation:0,duration:.32,ease:"power3.out"},.4)),fe.to(Ct,{sparkFlash:1,duration:.08,ease:"power2.out"},0).to(Ct,{sparkFlash:0,duration:.26,ease:"power2.in"},.08).to(Ct,{shockwave:1,duration:.44,ease:"expo.out"},.02).set(Ct,{shockwave:0},.48),fe.to(Ct,{fireIntensity:1,duration:.16,ease:"power2.out"},.04).call(()=>Nt("burning"),void 0,.14).to(Ct,{fireRise:1.46,duration:.62,ease:"power2.inOut"},.06).to(Ct,{redFill:1,duration:.22,ease:"power2.out"},.14),fe.call(()=>Nt("extinguishing"),void 0,.72).to(Ct,{fireTail:1.65,duration:.56,ease:"power2.out"},.64).to(Ct,{fireIntensity:0,duration:.42,ease:"power2.in"},.84),Kt&&fe.to(Kt,{scale:1.055,duration:.12,ease:"power2.out"},1.06).to(Kt,{scale:1,duration:.24,ease:"power3.out"},1.18),Tt()},[Nt,s,Tt]),Me=bt.useCallback(()=>{const Ct=Et.current,Kt=C.current,de=z.current;k.current?.kill(),ct.current=!0;const Ae=Fu.timeline({onComplete:()=>{Ct.redFill=0,Ct.iceOpacity=0,Ct.iceProgress=0,Ct.meltActive=0,Ct.meltFront=1.35,ct.current=!1,Nt("idle-unliked")}});Ae.timeScale(K.current),k.current=Ae,Nt("freezing"),Ct.fireIntensity>.05?Ae.to(Ct,{fireIntensity:0,sparkFlash:0,shockwave:0,duration:.14,ease:"power2.out"},0):(Ct.fireIntensity=0,Ct.sparkFlash=0,Ct.shockwave=0),Ct.redFill=Math.max(Ct.redFill,.85),Ct.iceProgress=0,Ct.iceOpacity=0,Ct.iceFlash=0,Ct.meltFront=1.35,Ct.meltActive=0,Kt&&(Ae.killTweensOf(Kt),Ae.to(Kt,{scale:.93,rotation:0,duration:.1,ease:"power3.out"},0).to(Kt,{x:-2.6,duration:.04,ease:"power1.inOut"},.07).to(Kt,{x:2.4,duration:.045,ease:"power1.inOut"},.11).to(Kt,{x:-1.4,duration:.045,ease:"power1.inOut"},.155).to(Kt,{x:.6,duration:.04,ease:"power1.inOut"},.2).to(Kt,{x:0,scale:1,duration:.16,ease:"power2.out"},.24)),Ae.to(Ct,{iceFlash:.95,duration:.09,ease:"power2.out"},0).to(Ct,{iceFlash:0,duration:.28,ease:"power2.out"},.09).call(()=>{if(de){const fe=Math.min(window.devicePixelRatio||1,2);tt.current.spawnFrostBurst(de.width/fe*.5,de.height/fe*.5,s)}},void 0,.1),Ae.to(Ct,{iceOpacity:1,duration:.16,ease:"power2.out"},.03).to(Ct,{iceProgress:1,duration:.44,ease:"power2.out"},.04).call(()=>Nt("frozen"),void 0,.48),Ae.call(()=>Nt("melting"),void 0,.62).to(Ct,{meltActive:1,duration:.14,ease:"power2.out"},.6).to(Ct,{meltFront:-.28,duration:.66,ease:"power2.inOut"},.62).to(Ct,{meltActive:0,duration:.18,ease:"power2.out"},1.16).to(Ct,{iceOpacity:0,redFill:0,duration:.12,ease:"none"},1.24),Kt&&Ae.to(Kt,{y:1.5,scale:.985,duration:.34,ease:"power1.inOut"},.72).to(Kt,{y:0,scale:1,duration:.26,ease:"power3.out"},1.06),Tt()},[Nt,s,Tt]);bt.useEffect(()=>{if(Ht.current!==y){if(Ht.current=y,b||!S){Nt(y?"idle-liked":"idle-unliked");return}y?kt():Me()}},[y,b,S,kt,Me,Nt]);const xe=bt.useCallback(Ct=>{m||Ct.pointerType!=="mouse"||b||!S||(yt.current=!0,Fu.to(Et.current,{hover:1,duration:.18,ease:"power2.out",onUpdate:()=>$t(0)}))},[m,b,S,$t]),sn=bt.useCallback(()=>{yt.current&&(yt.current=!1,Fu.to(Et.current,{hover:0,duration:.2,ease:"power2.out",onUpdate:()=>$t(0)}))},[$t]),He=bt.useCallback(()=>{if(m)return;!b&&!L&&(eU(D),P(!0));const Ct=!y;v||T(Ct),n?.(Ct)},[m,v,y,n,b,L,D]),Fe=_??(y?"Remover curtida":"Curtir"),se=b||!S||!L;return I.jsx("button",{type:"button",className:`elemental-heart-button ${g}`.trim(),style:{width:s,height:s},"aria-pressed":y,"aria-label":Fe,disabled:m,onClick:He,onPointerEnter:xe,onPointerLeave:sn,children:I.jsx("span",{className:"elemental-heart-hover-shell","aria-hidden":"true",children:I.jsx("span",{ref:C,className:"elemental-heart-stage",children:se?I.jsx("svg",{viewBox:"0 0 32 30",className:"elemental-heart-fallback-svg",fill:"none",children:I.jsx("path",{className:"elemental-heart-fallback-path",d:"M16 27.6C15.5 27.6 15.1 27.4 14.7 27.1C9.5 22.8 3.2 17.5 3.2 10.6C3.2 6.1 6.7 2.8 10.9 2.8C13.2 2.8 15 3.9 16 5.4C17 3.9 18.8 2.8 21.1 2.8C25.3 2.8 28.8 6.1 28.8 10.6C28.8 17.5 22.5 22.8 17.3 27.1C16.9 27.4 16.5 27.6 16 27.6Z",fill:y?c:"transparent",stroke:y?c:u,strokeWidth:"2.1",strokeLinejoin:"round"})}):I.jsxs(I.Fragment,{children:[I.jsx("canvas",{ref:H,className:"elemental-heart-canvas",style:{width:vt,height:vt}}),I.jsx("canvas",{ref:z,className:"elemental-heart-particles",style:{width:vt,height:vt}})]})})})})},uM={count:0,mine:!1};function cM(o){if(typeof o!="object"||o===null)return!1;const t=o;return typeof t.count=="number"&&typeof t.mine=="boolean"}function aU(o){const t=!o.mine;return{count:Math.max(0,o.count+(t?1:-1)),mine:t}}function rU(o,t){const[n,a]=bt.useState(uM),[s,u]=bt.useState(!1),[c,d]=bt.useState(null),p=bt.useRef(!0),m=bt.useRef(!1);bt.useEffect(()=>(p.current=!0,()=>{p.current=!1}),[]),bt.useEffect(()=>{const g=new AbortController;return a(uM),d(null),va.community(o,t,Zs(),g.signal).then(v=>{if(!p.current||g.signal.aborted||!v.ok)return;const x=v.value;if(typeof x!="object"||x===null)return;const T=x.hearts;cM(T)&&a(T)}),()=>g.abort()},[o,t]);const _=bt.useCallback(()=>{if(m.current)return;m.current=!0,u(!0),d(null);const g=n,v=aU(g);a(v),va.setHeart({scope:o,target:t,on:v.mine,visitorId:Zs()}).then(x=>{if(p.current){if(x.ok){const T=x.value,y=typeof T=="object"&&T!==null?T.hearts:void 0;if(cM(y)){a(y);return}}if(!x.ok){a(g),d(x.error.message);return}d("nao foi possivel confirmar a curtida")}}).finally(()=>{m.current=!1,p.current&&u(!1)})},[n,o,t]);return{hearts:n,pending:s,error:c,toggle:_}}function wl({scope:o,target:t,label:n,size:a=44,hideCount:s=!1,className:u}){const{hearts:c,toggle:d,error:p}=rU(o,t),m=c.mine?"Remover curtida de":"Curtir",_=c.count===1?"1 curtida":`${c.count} curtidas`;return I.jsxs("span",{className:`heart-like${u===void 0?"":` ${u}`}`,"data-heart-scope":o,"data-heart-target":t,children:[I.jsx(iU,{liked:c.mine,onChange:d,size:a,ariaLabel:`${m} ${n} (${_})`,className:"heart-like__button"}),s?null:I.jsx("span",{className:"heart-like__count","aria-hidden":"true",children:c.count}),p===null?null:I.jsx("span",{className:"heart-like__error",role:"status",children:"não foi possível curtir agora"})]})}const sU={favoriteId:null,votes:{}};function oU(o){if(!KS(o))return!1;const t=o.favoriteId,n=o.votes;return t!==null&&typeof t!="string"||!KS(n)?!1:Object.values(n).every(a=>typeof a=="number")}function lU(){return dA(Xu.favorites,oU,sU)}function Jm(o){hA(Xu.favorites,o)}function uU(o,t){const n={...o.votes};return o.favoriteId===t?(n[t]=Math.max(0,(n[t]??0)-1),{favoriteId:null,votes:n}):(o.favoriteId!==null&&(n[o.favoriteId]=Math.max(0,(n[o.favoriteId]??0)-1)),n[t]=(n[t]??0)+1,{favoriteId:t,votes:n})}function fM(o){if(typeof o!="object"||o===null)return!1;const t=o,n=t.favoriteId,a=t.votes;return!(n!==null&&typeof n!="string"||typeof a!="object"||a===null)}function oT(){const[o,t]=bt.useState(()=>lU()),[n,a]=bt.useState(!1),[s,u]=bt.useState(null),c=bt.useRef(!0),d=bt.useRef(!1);bt.useEffect(()=>(c.current=!0,()=>{c.current=!1}),[]),bt.useEffect(()=>{const g=new AbortController;return va.favorite(Zs(),g.signal).then(v=>{if(!(!c.current||g.signal.aborted)&&v.ok&&fM(v.value)){const x={favoriteId:v.value.favoriteId,votes:v.value.votes};t(x),Jm(x)}}),()=>g.abort()},[]);const p=bt.useCallback(g=>{if(d.current)return;d.current=!0,a(!0),u(null);const x=o.favoriteId!==g;t(T=>{const y=uU(T,g);return Jm(y),y}),va.setFavorite({coverId:g,visitorId:Zs(),on:x}).then(T=>{if(!c.current)return;if(!T.ok){u(T.error.message);return}const y=T.value;if(fM(y)){const S={favoriteId:y.favoriteId,votes:y.votes};t(S),Jm(S)}}).finally(()=>{d.current=!1,c.current&&a(!1)})},[o.favoriteId]),m=bt.useCallback(g=>o.favoriteId===g,[o.favoriteId]),_=bt.useCallback(g=>o.votes[g]??0,[o.votes]);return{state:o,isFavorite:m,votesFor:_,toggle:p,pending:n,error:s}}const cU=4;function fU({catalog:o}){const{isFavorite:t,votesFor:n,toggle:a}=oT(),[s,u]=bt.useState(0),[c,d]=bt.useState(!1),p=bt.useRef(null),m=bt.useRef({x:0,scroll:0,ativo:!1,capturado:!1}),_=o.songs,g=_.length,v=_[s],x=bt.useCallback(T=>{if(g===0)return;const y=(T%g+g)%g;u(y);const S=p.current,E=S?.children[y];S!==null&&E instanceof HTMLElement&&S.scrollTo({left:E.offsetLeft-S.clientWidth/2+E.clientWidth/2,behavior:"smooth"})},[g]);return bt.useEffect(()=>{const T=window.requestAnimationFrame(()=>d(!0));return()=>window.cancelAnimationFrame(T)},[]),bt.useEffect(()=>{const T=y=>{y.key==="ArrowRight"&&x(s+1),y.key==="ArrowLeft"&&x(s-1)};return document.addEventListener("keydown",T),()=>document.removeEventListener("keydown",T)},[s,x]),v===void 0?I.jsx("section",{className:"carousel",children:I.jsx("p",{className:"carousel__hint",children:"Nenhum cover no catálogo."})}):I.jsxs("section",{className:c?"carousel is-ready":"carousel","aria-roledescription":"carrossel","aria-label":"Covers da MAPHRA",children:[I.jsx("div",{className:"carousel__scrim","aria-hidden":"true"}),I.jsxs("div",{className:"candle candle--scene","aria-hidden":"true",children:[I.jsx("span",{className:"candle__glow"}),I.jsx("span",{className:"candle__stick"}),I.jsx("span",{className:"candle__flame"})]}),I.jsx("button",{type:"button",className:"carousel__arrow carousel__arrow--prev","aria-label":"Cover anterior",onClick:()=>x(s-1),children:I.jsx("svg",{viewBox:"0 0 24 24",width:"22",height:"22",fill:"none",stroke:"currentColor",strokeWidth:"2",children:I.jsx("path",{d:"M15 5l-7 7 7 7"})})}),I.jsx("button",{type:"button",className:"carousel__arrow carousel__arrow--next","aria-label":"Próximo cover",onClick:()=>x(s+1),children:I.jsx("svg",{viewBox:"0 0 24 24",width:"22",height:"22",fill:"none",stroke:"currentColor",strokeWidth:"2",children:I.jsx("path",{d:"M9 5l7 7-7 7"})})}),I.jsx("div",{className:"carousel__strip",ref:p,onPointerDown:T=>{const y=p.current;y!==null&&(m.current={x:T.clientX,scroll:y.scrollLeft,ativo:!0,capturado:!1})},onPointerMove:T=>{const y=p.current;if(y===null||!m.current.ativo)return;const S=T.clientX-m.current.x;if(!m.current.capturado){if(Math.abs(S)<cU)return;m.current.capturado=!0,y.setPointerCapture(T.pointerId)}y.scrollLeft=m.current.scroll-S},onPointerUp:T=>{const y=p.current,S=m.current.capturado;if(m.current.ativo=!1,m.current.capturado=!1,y===null)return;S&&y.hasPointerCapture(T.pointerId)&&y.releasePointerCapture(T.pointerId);const E=y.scrollLeft+y.clientWidth/2;let A=0,O=Number.POSITIVE_INFINITY;Array.from(y.children).forEach((D,L)=>{if(!(D instanceof HTMLElement))return;const P=D.offsetLeft+D.clientWidth/2,b=Math.abs(P-E);b<O&&(O=b,A=L)}),u(A)},children:_.map((T,y)=>{const S=y===s,E=t(T.key);return I.jsxs("article",{className:S?"carousel__card is-active":"carousel__card","data-cover-card":T.key,onClick:()=>x(y),children:[I.jsx("img",{src:T.thumb,alt:T.title,loading:y<3?"eager":"lazy",width:480,height:270}),I.jsxs("div",{className:"card__actions",children:[I.jsxs("button",{type:"button",className:E?"fav-react__btn fav-react__btn--small is-active":"fav-react__btn fav-react__btn--small","aria-pressed":E,"data-fav-key":T.key,onClick:A=>{A.stopPropagation(),a(T.key)},children:[I.jsx("span",{"aria-hidden":"true",children:E?"★":"☆"}),I.jsx("span",{className:"fav-react__label",children:"Favorita"}),I.jsx("span",{className:"fav-react__count","aria-hidden":"true",children:n(T.key)})]}),I.jsx(wl,{scope:"song",target:T.key,label:T.title,size:36})]})]},T.key)})}),I.jsxs("div",{className:"carousel__meta",children:[I.jsxs("span",{className:"carousel__index",children:[String(s+1).padStart(2,"0")," / ",String(g).padStart(2,"0")]}),I.jsx("span",{className:"carousel__title",children:v.title}),I.jsxs("p",{className:"carousel__stats",children:[Ud(v.views)," views · ",v.totalReactions," reações · ",r_(v.lengthSeconds)," ·"," ",vM(v.publish)]}),I.jsx("a",{className:"carousel__cta",href:`/covers/${v.key}/`,children:"Abrir cover"})]}),I.jsx("div",{className:"carousel__dots",children:_.map((T,y)=>I.jsx("button",{type:"button",className:y===s?"carousel__dot is-active":"carousel__dot","aria-label":T.title,"aria-pressed":y===s,"data-i":y,onClick:()=>x(y)},T.key))}),I.jsx("p",{className:"carousel__hint",children:"Arraste, use as setas ou ← → para navegar"})]})}function dU(o){let t=o;const n=new Set,a=s=>{for(const u of[...n])u()};return{get:()=>t,set(s){Object.is(s,t)||(t=s,a())},update(s){this.set(s(t))},subscribe(s,u){let c=s(t);const d=()=>{const p=s(t);if(Object.is(p,c))return;const m=c;c=p,u(p,m)};return n.add(d),()=>{n.delete(d)}}}}const hU={hearts:{},ratings:{},pending:{}};function pU(){return dU(hU)}function lT(o,t){return o.hearts[t]??{count:0,mine:!1}}function uT(o,t){return o.ratings[t]??{avg:0,count:0,mine:0}}function mU(o,t){const n=o.mine,a=n>0?Math.max(1,o.count):o.count+1,s=(o.avg||0)*o.count,u=n>0?s-n+t:s+t;return{avg:Math.round(u/a*100)/100,count:a,mine:t}}function _U(o){const t=!o.mine;return{count:Math.max(0,o.count+(t?1:-1)),mine:t}}class gU{store;constructor(t=pU()){this.store=t}get state(){return this.store.get()}subscribe(t){return this.store.subscribe(n=>n,t)}async hydrate(t,n){if(t.length===0)return;const a=await va.gallery(t,n);a.ok&&this.store.update(s=>({...s,hearts:{...s.hearts,...a.value.hearts},ratings:{...s.ratings,...a.value.ratings}}))}async hydrateOne(t,n,a){const s=await va.community(t,n,a);if(!s.ok)return;const u=s.value;this.store.update(c=>({...c,hearts:u.hearts===void 0?c.hearts:{...c.hearts,[n]:u.hearts},ratings:u.ratings===void 0?c.ratings:{...c.ratings,[n]:u.ratings}}))}async toggleHeart(t){const n=lT(this.state,t.id),a=_U(n);this.store.update(u=>({...u,hearts:{...u.hearts,[t.id]:a},pending:{...u.pending,[t.id]:!0}}));const s=await va.setHeart({scope:t.scope,target:t.id,on:a.mine,visitorId:t.visitorId});this.store.update(u=>{const c={...u.pending};return delete c[t.id],s.ok?{...u,hearts:{...u.hearts,[t.id]:s.value.hearts},pending:c}:{...u,hearts:{...u.hearts,[t.id]:n},pending:c}})}async rate(t){const n=uT(this.state,t.id),a=mU(n,t.rating);this.store.update(u=>({...u,ratings:{...u.ratings,[t.id]:a}}));const s=await va.setRating({scope:t.scope,target:t.id,rating:t.rating,visitorId:t.visitorId});this.store.update(u=>s.ok?{...u,ratings:{...u.ratings,[t.id]:s.value.rating}}:{...u,ratings:{...u.ratings,[t.id]:n}})}async comment(t,n,a,s){const u=a.trim();return u.length===0?!1:(await va.comment({scope:t,target:n,body:u,visitorId:s})).ok}}const dM=new Map;function vU(o){let t=dM.get(o);return t===void 0&&(t=new gU,dM.set(o,t)),t}function xU(o,t){const n=bt.useMemo(()=>vU(o),[o]),a=bt.useSyncExternalStore(d=>n.subscribe(()=>d()),()=>n.state,()=>n.state),s=t.join(",");bt.useEffect(()=>{t.length!==0&&n.hydrate(t,Zs())},[n,s,t]);const u=bt.useCallback(d=>{n.toggleHeart({id:d,scope:o,visitorId:Zs()})},[n,o]),c=bt.useCallback((d,p)=>{p<1||p>5||n.rate({id:d,rating:p,scope:o,visitorId:Zs()})},[n,o]);return{hearts:d=>lT(a,d),ratings:d=>uT(a,d),toggleHeart:u,rate:c}}function ku({html:o}){return I.jsx("span",{dangerouslySetInnerHTML:{__html:o}})}function cc({message:o}){return I.jsx("p",{className:"empty",children:o})}function cT({content:o}){const t=o.biography;return t===null?I.jsx(cc,{message:"Biografia indisponível — rode `npm run content`."}):I.jsxs("article",{className:"bio",children:[I.jsxs("header",{className:"bio__hero",children:[I.jsx("p",{className:"bio__eyebrow fade-up",children:t.eyebrow}),I.jsx("h1",{className:"bio__title fade-up",children:t.title}),I.jsx("p",{className:"hero__rule fade-up"}),I.jsx("p",{className:"bio__lead fade-up",children:I.jsx(ku,{html:t.lead})}),I.jsx("ul",{className:"bio__stats fade-up",children:t.stats.map(n=>I.jsxs("li",{className:"stat",children:[I.jsx("b",{children:n.value})," ",I.jsx("span",{children:n.label})]},n.value))})]}),I.jsxs("div",{className:"bio__body",children:[t.timeline.map(n=>I.jsxs("section",{id:n.id,className:"bio__card bio__card--milestone reveal",children:[I.jsx("h2",{children:n.title}),n.paragraphs.map((a,s)=>I.jsx("p",{children:I.jsx(ku,{html:a})},s)),n.href!==null&&n.href!==void 0?I.jsx("a",{href:n.href,rel:"noopener",children:"Ver fonte"}):null]},n.id)),I.jsxs("section",{className:"bio__card bio__wiki reveal",children:[I.jsxs("div",{className:"bio__wiki-head",children:[I.jsx("h2",{className:"bio__h2",children:t.wiki.title}),I.jsx("span",{className:"bio__tag",children:"Wikipédia"})]}),t.wiki.paragraphs.map((n,a)=>I.jsx("p",{children:I.jsx(ku,{html:n})},a)),t.wiki.discography.length>0?I.jsxs(I.Fragment,{children:[I.jsx("h3",{children:"Discografia"}),I.jsx("ul",{children:t.wiki.discography.map((n,a)=>I.jsx("li",{children:n},a))})]}):null,t.wiki.externalLinks.length>0?I.jsxs(I.Fragment,{children:[I.jsx("h3",{children:"Links externos"}),I.jsx("ul",{children:t.wiki.externalLinks.map((n,a)=>I.jsx("li",{children:I.jsx("a",{href:n.href??"#",rel:"noopener",children:n.label})},a))})]}):null]}),t.references.length>0?I.jsxs("section",{className:"bio__card reveal",id:"referencias",children:[I.jsx("h2",{className:"bio__h2",children:"Referências"}),I.jsx("ol",{children:t.references.map((n,a)=>I.jsx("li",{children:n.href!==null?I.jsx("a",{href:n.href,rel:"noopener",children:n.text}):n.text},a))})]}):null]})]})}function fT({content:o}){const t=o.vision;return t===null?I.jsx(cc,{message:"Manifesto indisponível — rode `npm run content`."}):I.jsxs("article",{className:"vision",children:[I.jsx("h1",{className:"vision__title fade-up",children:t.title}),t.blocks.map((n,a)=>I.jsxs("section",{className:"vision__block reveal",children:[n.title.length>0?I.jsx("h2",{className:"vision__h2",children:n.title}):null,n.paragraphs.map((s,u)=>I.jsx("p",{children:I.jsx(ku,{html:s})},u))]},a)),t.quotes.map((n,a)=>I.jsx("blockquote",{children:I.jsx(ku,{html:n})},a))]})}function dT({catalog:o}){return I.jsxs(I.Fragment,{children:[I.jsxs("section",{className:"hero hero--compact",children:[I.jsx("h1",{className:"hero__title fade-up",children:"Covers vocais da MAPHRA"}),I.jsx("div",{className:"hero__rule fade-up"}),I.jsxs("div",{className:"hero__stats fade-up",children:[I.jsxs("div",{className:"stat",children:[I.jsx("b",{children:o.songs.length})," ",I.jsx("span",{children:"covers"})]}),I.jsxs("div",{className:"stat",children:[I.jsx("b",{children:o.songs.reduce((t,n)=>t+n.totalReactions,0)})," ",I.jsx("span",{children:"reações"})]})]})]}),I.jsx(fU,{catalog:o})]})}function hM({value:o,media:t,count:n,onRate:a}){return I.jsxs("div",{className:"photo__rating","data-rating":!0,children:[[1,2,3,4,5].map(s=>I.jsx("button",{type:"button",className:"photo__star","aria-pressed":o===s,"aria-label":`Dar nota ${s} de 5`,"data-rate":s,onClick:()=>a(s),children:o>=s?"★":"☆"},s)),I.jsx("span",{className:"photo__avg","aria-hidden":"true",children:n>0?`${t.toFixed(1)} (${n})`:""})]})}function SU({content:o}){const t=o.gallery,[n,a]=bt.useState(null),[s,u]=bt.useState(null),c=bt.useMemo(()=>t===null?[]:t.photos,[t]),d=bt.useMemo(()=>c.map(y=>y.id),[c]),{ratings:p,rate:m}=xU("gallery",d),_=bt.useMemo(()=>t===null?[]:n===null?t.photos:t.albums.find(y=>y.id===n)?.photos??[],[t,n]),g=s===null?-1:_.findIndex(y=>y.id===s),v=g>=0?_[g]:void 0,x=bt.useCallback(y=>{if(g<0||_.length===0)return;const S=(g+y+_.length)%_.length,E=_[S];E!==void 0&&u(E.id)},[g,_]);if(bt.useEffect(()=>{if(v===void 0)return;const y=S=>{S.key==="Escape"&&u(null),S.key==="ArrowLeft"&&x(-1),S.key==="ArrowRight"&&x(1)};return document.addEventListener("keydown",y),()=>document.removeEventListener("keydown",y)},[v,x]),t===null)return I.jsx(cc,{message:"Galeria indisponível — rode `npm run content`."});const T=n===null?t.albums:t.albums.filter(y=>y.id===n);return I.jsxs("article",{children:[I.jsx("h1",{className:"analysis__title fade-up",children:t.title}),I.jsxs("p",{className:"analysis__lead fade-up",children:[t.photos.length," fotos em ",t.albums.length," álbuns."]}),I.jsxs("nav",{className:"gal-albums album-tabs","aria-label":"Álbuns",children:[I.jsx("button",{type:"button",onClick:()=>a(null),"aria-pressed":n===null,children:"Todos"}),t.albums.map(y=>I.jsx("button",{type:"button",onClick:()=>a(y.id),"aria-pressed":n===y.id,children:y.id},y.id))]}),T.map(y=>I.jsxs("section",{children:[I.jsx("h2",{children:y.id}),y.description!==null?I.jsx("p",{className:"meta",children:y.description}):null,I.jsx("div",{className:"gal-grid",children:y.photos.map(S=>I.jsxs("figure",{className:"card photo-card","data-photo":S.id,children:[I.jsx("button",{type:"button",className:"photo",onClick:()=>u(S.id),"aria-label":`Ampliar ${S.alt}`,children:I.jsx("img",{src:S.src,alt:S.alt,loading:"lazy"})}),I.jsxs("div",{className:"photo-card__bar",children:[I.jsx(wl,{scope:"gallery",target:S.id,label:S.alt,size:34}),I.jsx(hM,{value:p(S.id).mine,media:p(S.id).avg,count:p(S.id).count,onRate:E=>m(S.id,E)})]})]},S.id))})]},y.id)),v!==void 0?I.jsxs("div",{className:"gal-lightbox lightbox",role:"dialog","aria-modal":"true",onClick:()=>u(null),children:[I.jsx("button",{type:"button",className:"gal-lb__close lightbox__close",onClick:()=>u(null),"aria-label":"Fechar",children:"×"}),I.jsx("button",{type:"button",className:"gal-lb__nav gal-lb__nav--prev lightbox__nav lightbox__nav--prev","aria-label":"Foto anterior","data-prev":!0,onClick:y=>{y.stopPropagation(),x(-1)},children:"‹"}),I.jsx("button",{type:"button",className:"gal-lb__nav gal-lb__nav--next lightbox__nav lightbox__nav--next","aria-label":"Próxima foto","data-next":!0,onClick:y=>{y.stopPropagation(),x(1)},children:"›"}),I.jsx("img",{src:v.src,alt:v.alt,onClick:y=>y.stopPropagation()}),I.jsxs("p",{className:"lightbox__count","aria-live":"polite",children:[g+1," de ",_.length]}),I.jsxs("div",{className:"lightbox__bar",onClick:y=>y.stopPropagation(),children:[I.jsx(wl,{scope:"gallery",target:v.id,label:v.alt,size:38}),I.jsx(hM,{value:p(v.id).mine,media:p(v.id).avg,count:p(v.id).count,onRate:y=>m(v.id,y)})]})]}):null]})}function yU({content:o}){const t=o.analysis;return t.length===0?I.jsx(cc,{message:"Nenhuma análise encontrada."}):I.jsxs("article",{className:"analysis",children:[I.jsx("h1",{className:"analysis__title fade-up",children:"Análises vocais"}),I.jsxs("p",{className:"analysis__lead fade-up",children:[t.reduce((n,a)=>n+a.entries.length,0)," vídeos de análise da voz da MAPHRA."]}),t.map(n=>I.jsxs("section",{className:"analysis-group reveal",children:[I.jsx("h2",{className:"analysis-group__title",children:n.entries[0]?.songKey??n.songKey}),I.jsx("ul",{children:n.entries.map(a=>I.jsxs("li",{children:[I.jsx("a",{href:`/analises/${a.id}/`,children:a.title})," ",I.jsxs("span",{className:"meta",children:["— ",a.channel,", ",Ud(a.views)," views"]})]},a.id))})]},n.songKey))]})}function MU({content:o}){const t=o.suggestions;return t.length===0?I.jsx(cc,{message:"Nenhuma sugestão encontrada."}):I.jsxs("article",{className:"suggestions",children:[I.jsx("h1",{className:"analysis__title fade-up",children:"Músicas para a MAPHRA cover"}),I.jsxs("p",{className:"analysis__lead fade-up",children:[t.length," músicas que combinam com a voz da MAPHRA."]}),I.jsx("div",{className:"grid",children:t.map(n=>I.jsxs("article",{className:"sug reveal",children:[I.jsx("h3",{children:I.jsx("a",{href:`/sugestoes/${n.id}/`,children:n.title})}),I.jsxs("p",{className:"meta",children:[n.artist," · ",n.year]}),I.jsx("p",{children:vA(n.why)})]},n.id))})]})}const I_=Object.freeze(Object.defineProperty({__proto__:null,AnalysesPage:yU,BiographyPage:cT,CoversPage:dT,GalleryPage:SU,SuggestionsPage:MU,VisionPage:fT},Symbol.toStringTag,{value:"Module"}));function EU({songKey:o}){const{isFavorite:t,votesFor:n,toggle:a,error:s}=oT(),u=t(o);return I.jsxs("div",{className:"fav-react",children:[I.jsxs("button",{type:"button",className:`fav-react__btn${u?" is-active":""}`,"aria-pressed":u,"data-fav-key":o,onClick:()=>a(o),children:[I.jsx("span",{"aria-hidden":"true",children:u?"★":"☆"}),I.jsx("span",{className:"fav-react__label",children:"Minha favorita"}),I.jsx("span",{className:"fav-react__count","aria-hidden":"true",children:n(o)})]}),I.jsx("p",{className:"fav-react__hint","data-fav-hint":!0,children:u?"Esta é a sua favorita. Salvar outra troca o voto.":"Só dá para ter uma favorita por vez."}),s===null?null:I.jsx("p",{className:"fav-react__error",role:"status",children:"não foi possível salvar a favorita agora"})]})}function TU({reactions:o,songKey:t,onSelect:n,selectedId:a}){return o.length===0?I.jsx("p",{className:"empty",children:"Sem reações registradas para este cover."}):I.jsx("ul",{className:"reaction-list","data-reactions":!0,children:o.map(s=>I.jsxs("li",{className:`reaction-list__item${a===s.id?" is-active":""}`,children:[I.jsx("button",{type:"button",className:"reaction-list__play","aria-pressed":a===s.id,"data-play":s.id,onClick:()=>n(s.id),children:"▶"}),I.jsx("a",{href:`/reacoes/${t}/${s.id}/`,children:s.title}),I.jsxs("span",{className:"meta",children:[" ","— ",s.channel," · ",Ud(s.views)," views · ",r_(s.lengthSeconds)]}),I.jsx(wl,{scope:"reaction",target:s.id,label:s.title,size:32})]},s.id))})}function bU({catalog:o,songKey:t}){const n=o.songs.find(d=>d.key===t),[a,s]=bt.useState(null);if(bt.useEffect(()=>{s(null)},[t]),n===void 0)return I.jsxs("article",{children:[I.jsx("h1",{children:"Cover não encontrado"}),I.jsxs("p",{className:"lead",children:["Não existe cover ",I.jsx("code",{children:t})," no catálogo."]}),I.jsx("p",{children:I.jsx("a",{href:"/covers/",children:"Ver todos os covers"})})]});const u=n.reactions??[],c=a===null?u[0]:u.find(d=>d.id===a);return I.jsxs("article",{className:"watch","data-cover":n.key,children:[I.jsxs("nav",{className:"breadcrumbs","aria-label":"Trilha",children:[I.jsx("a",{href:"/",children:"Início"})," / ",I.jsx("a",{href:"/covers/",children:"Covers"})," / ",I.jsx("span",{children:n.title})]}),I.jsxs("header",{className:"watch__aside fade-up",children:[I.jsx("img",{src:n.thumb,alt:n.title,width:480,height:270}),I.jsxs("div",{children:[I.jsx("h1",{children:n.title}),I.jsxs("p",{className:"meta",children:[n.artist," · ",Ud(n.views)," views · ",n.totalReactions," reações · ",r_(n.lengthSeconds)]}),I.jsxs("p",{className:"meta",children:["Publicado em ",vM(n.publish)]}),I.jsxs("div",{className:"cover-page__actions",children:[I.jsx(EU,{songKey:n.key}),I.jsx(wl,{scope:"song",target:n.key,label:n.title,size:52,className:"heart-like--cover"})]})]})]}),c===void 0?null:I.jsx("div",{className:"player","data-player":!0,children:I.jsx("iframe",{src:c.embed,title:c.title,loading:"lazy",allowFullScreen:!0})}),I.jsxs("section",{className:"watch__stats",children:[I.jsxs("h2",{children:["Reações (",u.length,")"]}),I.jsx(TU,{reactions:u,songKey:n.key,selectedId:c?.id??null,onSelect:s})]}),I.jsx("p",{children:I.jsx("a",{href:`/covers/${n.key}.html`,children:"Abrir a página estática completa"})})]})}function AU({favorite:o,nick:t}){if(o==null)return null;const n=t==null||t.length===0?"":` de @${t}`,a=o.votes===1?"1 pessoa":`${o.votes} pessoas`;return I.jsxs("section",{className:"profile-favorite","data-profile-favorite":o.id,children:[I.jsxs("h2",{children:["Favorita",n]}),I.jsxs("div",{className:"profile-favorite__row",children:[I.jsx("img",{src:o.image,alt:o.title,width:160,height:90,loading:"lazy"}),I.jsxs("p",{children:[I.jsx("strong",{children:o.title}),I.jsxs("span",{className:"meta",children:[" ","· ",o.artist," · ",a]})]})]}),I.jsxs("p",{children:[I.jsx("a",{href:`/covers/${encodeURIComponent(o.id)}/`,children:"Ouvir no app"})," ·"," ",I.jsx("a",{href:o.page,children:"Ver no site"})," ·"," ",I.jsx("a",{href:o.youtubeUrl,target:"_blank",rel:"noopener noreferrer",children:"YouTube"})]})]})}function RU(o){if(typeof o!="object"||o===null)return null;const t=o,n=t.profile;if(typeof n!="object"||n===null)return null;const a=n;if(typeof a.nick!="string")return null;const s=t.favorite,u={nick:typeof a.nick=="string"?a.nick:null,displayName:typeof a.displayName=="string"?a.displayName:null,bio:typeof a.bio=="string"?a.bio:null,country:typeof a.country=="string"?a.country:null,isPrivate:a.isPrivate===!0},c=Array.isArray(t.arts)?t.arts:[],d=Array.isArray(t.songs)?t.songs:[];return{profile:u,favorite:typeof s=="object"&&s!==null?s:null,arts:c,songs:d}}function CU({nick:o}){const[t,n]=bt.useState({kind:"loading"});if(bt.useEffect(()=>{const d=new AbortController;return n({kind:"loading"}),va.publicProfile(o,d.signal).then(p=>{if(d.signal.aborted)return;if(!p.ok){n({kind:"erro",mensagem:p.error.status===404?"Perfil indisponível (pode não existir ou ser privado).":"Não foi possível carregar o perfil agora."});return}const m=RU(p.value);if(m===null){n({kind:"erro",mensagem:"Resposta de perfil inesperada."});return}n({kind:"ok",dados:m})}),()=>d.abort()},[o]),t.kind==="loading")return I.jsx("p",{className:"empty",children:"Carregando perfil…"});if(t.kind==="erro")return I.jsxs("article",{children:[I.jsx("h1",{children:"Perfil"}),I.jsx("p",{className:"empty","data-profile-error":!0,children:t.mensagem})]});const{profile:a,favorite:s,arts:u,songs:c}=t.dados;return I.jsxs("article",{className:"profile","data-profile":a.nick??o,children:[I.jsxs("header",{children:[I.jsx("h1",{children:a.displayName??a.nick}),a.nick===null?null:I.jsxs("p",{className:"meta",children:["@",a.nick]}),a.bio===null||a.bio.length===0?null:I.jsx("p",{className:"lead",children:a.bio})]}),I.jsx(AU,{favorite:s,nick:a.nick}),c===void 0||c.length===0?null:I.jsxs("section",{children:[I.jsx("h2",{children:"Músicas deste perfil"}),I.jsx("ul",{children:c.map(d=>I.jsxs("li",{children:[I.jsx("a",{href:`/covers/${d.key}/`,children:d.title}),d.artist===void 0?null:I.jsxs("span",{className:"meta",children:[" — ",d.artist]})]},d.key))})]}),u===void 0||u.length===0?null:I.jsxs("section",{children:[I.jsxs("h2",{children:["Artes (",u.length,")"]}),I.jsx("div",{className:"grid",children:u.map(d=>I.jsxs("figure",{className:"card",children:[I.jsx("img",{src:`/api/profiles/${encodeURIComponent(a.nick??o)}/arts/${encodeURIComponent(d.id)}/img`,alt:d.title??"arte",loading:"lazy"}),d.title===null||d.title===void 0?null:I.jsx("figcaption",{children:d.title}),I.jsx(wl,{scope:"gallery",target:d.id,label:d.title??"arte do perfil",size:34})]},d.id))})]})]})}const wU="/assets/search-index.json",NU=40;function DU(o,t,n){const a=(o.tags??[]).map(t0),s=t0([o.title,o.description,o.content??""].join(" "));return t.startsWith("#")?a.some(u=>u===n||u.startsWith(n)):s.includes(n)||a.some(u=>u.includes(n))}function UU(){return Array.from(document.querySelectorAll("[data-searchable]")).map(o=>{const t=o.dataset.searchable??o.textContent??"",n=(t.match(/#[A-Za-z0-9_-]+/g)??[]).map(c=>c.slice(1)),a=o.closest("article"),s=a?.id!==void 0&&a.id.length>0?`#${a.id}`:location.pathname;return{type:"Nesta página",title:o.querySelector("h1,h2,h3")?.textContent??"Conteúdo",description:t.slice(0,140),content:t,tags:n,url:s}})}function LU(o){const t=new Set,n=[];for(const a of o){const s=`${a.url}|${a.title}`;if(!t.has(s)&&(t.add(s),n.push(a),n.length>=NU))break}return n}function OU(o){const[t,n]=o.split("?"),a=(t??"").replace(/^\.?\//,"").split("#")[0]??"";if(a===""||a==="index.html")return"/app/";if(a==="blog.html"){const s=new URLSearchParams(n??"").get("article");return s===null?"/blog.html":`/blog/${encodeURIComponent(s)}/`}if(a==="galeria.html")return"/app/galeria/";if(a==="perfil.html")return"/app/timeline/";if(["biografia.html","visao.html","rankings.html","convidados.html","conta.html"].includes(a)){const s=a.replace(".html","");return s==="convidados"||s==="rankings"||s==="conta"?"/app/":`/app/${s}/`}return`/app/covers/${encodeURIComponent(a.replace(/\.html$/,""))}/`}function PU({onPick:o}){const[t,n]=bt.useState(""),[a,s]=bt.useState([]),[u,c]=bt.useState([]),[d,p]=bt.useState(!1),m=bt.useRef(null),_=bt.useRef(0);bt.useEffect(()=>{let x=!0;return zu(wU,[]).then(T=>{x&&s(T)}),()=>{x=!1}},[]),bt.useEffect(()=>{const x=t.trim();if(x.length<2){c([]);return}const T=++_.current;va.searchPosts(x).then(y=>{if(T!==_.current||!y.ok)return;const S=y.value.posts;c(S.map(E=>({type:"Post da comunidade",title:E.title,description:E.body.slice(0,160),content:E.body,tags:E.tags,url:E.nick!==null?`/perfil/${encodeURIComponent(E.nick)}/`:"/timeline/"})))})},[t]);const g=bt.useMemo(()=>{const x=t.trim();if(x.length===0)return[];const T=t0(x.replace(/^#/,"")),y=a.filter(S=>DU(S,x,T));return LU([...y,...UU(),...u])},[t,a,u]);bt.useEffect(()=>{if(!d)return;const x=T=>{const y=T.target;y instanceof Node&&m.current?.contains(y)===!0||p(!1)};return document.addEventListener("click",x),()=>document.removeEventListener("click",x)},[d]);const v=bt.useCallback(x=>{if(p(!1),o!==void 0){o(x);return}window.history.pushState({},"",OU(x.url)),window.dispatchEvent(new PopStateEvent("popstate"))},[o]);return I.jsxs("div",{className:"search",ref:m,children:[I.jsx("input",{id:"q",type:"search",className:"search__input",placeholder:"Buscar covers, reações, análises, posts…","aria-label":"Busca universal",value:t,onChange:x=>{n(x.target.value),p(!0)},onKeyDown:x=>{if(x.key==="Escape"&&(n(""),p(!1)),x.key==="Enter"){const T=g[0];T!==void 0&&v(T)}},onFocus:()=>p(!0)}),d&&t.trim().length>0?I.jsx("div",{className:"search__results",role:"region","aria-live":"polite","data-search-results":!0,children:g.length===0?I.jsxs("p",{className:"search__empty",children:["Nada encontrado para “",t.trim(),"”."]}):I.jsx("ul",{children:g.map((x,T)=>I.jsx("li",{children:I.jsxs("button",{type:"button",onClick:()=>v(x),children:[I.jsx("span",{className:"search__type",children:x.type}),I.jsx("span",{className:"search__title",children:x.title}),I.jsx("span",{className:"search__desc",children:x.description})]})},`${x.url}|${x.title}|${T}`))})}):null]})}function IU(){const{path:o}=Dd();bt.useEffect(()=>{let t=null,n=!1;const a=()=>{if(n||t!==null)return;const c=Array.from(document.querySelectorAll(".reveal, .fade-up"));if(c.length===0)return;if(!("IntersectionObserver"in window)){for(const p of c)p.classList.add("in");return}const d=new IntersectionObserver(p=>{for(const m of p)m.isIntersecting&&(m.target.classList.add("in"),d.unobserve(m.target))},{threshold:.03,rootMargin:"0px 0px 10% 0px"});t=d,c.forEach((p,m)=>{const _=p;if(_.style.getPropertyValue("--d")===""){const g=Math.min(m%8,7)*.07;_.style.setProperty("--d",`${g.toFixed(2)}s`)}d.observe(_)})};a();const s=window.setTimeout(a,60),u=window.setTimeout(a,400);return()=>{n=!0,window.clearTimeout(s),window.clearTimeout(u),t?.disconnect()}},[o])}const FU=bt.lazy(()=>ic(()=>Promise.resolve().then(()=>I_),void 0,import.meta.url).then(o=>({default:o.GalleryPage}))),zU=bt.lazy(()=>ic(()=>Promise.resolve().then(()=>I_),void 0,import.meta.url).then(o=>({default:o.AnalysesPage}))),BU=bt.lazy(()=>ic(()=>import("./mcp-CdIl2O_5.js"),[],import.meta.url).then(o=>({default:o.McpPanel}))),HU=bt.lazy(()=>ic(()=>Promise.resolve().then(()=>I_),void 0,import.meta.url).then(o=>({default:o.SuggestionsPage}))),GU=bt.lazy(()=>ic(()=>import("./timeline-BpKS9mZ9.js"),[],import.meta.url).then(o=>({default:o.TimelinePage})));function VU(){const[o,t]=bt.useState({catalog:oA,content:$m});return bt.useEffect(()=>{let n=!0;return Promise.all([lA(),cA()]).then(([a,s])=>{n&&t({catalog:a,content:s})}),()=>{n=!1}},[]),o}function kU(o){return{generatedAt:o.generatedAt,channel:{name:"MAPHRA",channelId:"",avatar:null},totals:{songs:o.songs.length,reactions:0,views:0},songs:o.songs}}function XU(){const{path:o}=Dd(),t=[{href:"/",label:"Início"},{href:"/covers/",label:"Covers"},{href:"/biografia/",label:"Biografia"},{href:"/visao/",label:"Minha visão"},{href:"/galeria/",label:"Galeria"},{href:"/analises/",label:"Análises"},{href:"/sugestoes/",label:"Sugestões"},{href:"/timeline/",label:"Posts"},{href:"/mcp/",label:"MCP"}];return I.jsxs("header",{className:"site-header",children:[I.jsx("a",{className:"brand",href:"/",children:I.jsx("span",{className:"brand__wordmark",children:"maphrasquad"})}),I.jsx("nav",{className:"nav","aria-label":"Principal",children:t.map(n=>I.jsx("a",{href:n.href,className:o===n.href?"is-active":void 0,"aria-current":o===n.href?"page":void 0,children:n.label},n.href))}),I.jsx("div",{className:"header-right",children:I.jsx(PU,{})})]})}function qU({path:o}){return I.jsxs("article",{children:[I.jsx("h1",{children:"Página não encontrada"}),I.jsxs("p",{className:"lead",children:["A rota ",I.jsx("code",{children:o})," não existe neste app. Os links do menu levam ao conteúdo disponível."]}),I.jsxs("ul",{children:[I.jsx("li",{children:I.jsx("a",{href:"/covers/",children:"Covers"})}),I.jsx("li",{children:I.jsx("a",{href:"/biografia/",children:"Biografia"})}),I.jsx("li",{children:I.jsx("a",{href:"/galeria/",children:"Galeria"})})]})]})}function WU(){const{path:o}=Dd(),{catalog:t,content:n}=VU(),a=kU(t);if(o==="/"||o==="/covers/")return I.jsx(dT,{catalog:a});if(o==="/biografia/")return I.jsx(cT,{content:n});if(o==="/visao/")return I.jsx(fT,{content:n});if(o==="/galeria/")return I.jsx(bt.Suspense,{fallback:I.jsx("p",{children:"Carregando galeria…"}),children:I.jsx(FU,{content:n})});if(o==="/analises/")return I.jsx(bt.Suspense,{fallback:I.jsx("p",{children:"Carregando análises…"}),children:I.jsx(zU,{content:n})});if(o==="/mcp/")return I.jsx(bt.Suspense,{fallback:I.jsx("p",{children:"Carregando MCP…"}),children:I.jsx(BU,{})});if(o==="/sugestoes/")return I.jsx(bt.Suspense,{fallback:I.jsx("p",{children:"Carregando sugestões…"}),children:I.jsx(HU,{content:n})});const s=o.match(/^\/covers\/([^/]+)\/$/);if(s!==null&&s[1]!==void 0)return I.jsx(bU,{catalog:a,songKey:s[1]});const u=o.match(/^\/perfil\/([a-z0-9_-]{2,32})\/$/);if(u!==null&&u[1]!==void 0)return I.jsx(CU,{nick:u[1]});if(o==="/timeline/")return I.jsx(bt.Suspense,{fallback:I.jsx("p",{children:"Carregando posts…"}),children:I.jsx(GU,{catalog:t})});const c=o.match(/^\/(covers|reacoes|analises|sugestoes|blog)\/([^/]+)\/$/);return c!==null?I.jsxs("article",{children:[I.jsx("h1",{children:"Conteúdo gerado"}),I.jsx("p",{className:"lead",children:"Esta rota é servida pelo HTML estático gerado. Abra o arquivo correspondente para ver a página completa com reações e player."}),I.jsx("p",{children:I.jsx("a",{href:`/${c[1]}/${c[2]}.html`,children:"Abrir versão estática"})})]}):I.jsx(qU,{path:o})}function YU(o){return o==="/"||o==="/covers/"?{body:"page-fixed",main:"index"}:{body:"",main:""}}function jU(){const{path:o}=Dd(),t=YU(o);return IU(),bt.useEffect(()=>{const n=document.body;return n.className=t.body,document.documentElement.classList.toggle("no-scroll",t.body==="page-fixed"),()=>{n.className="",document.documentElement.classList.remove("no-scroll")}},[t.body]),I.jsxs(I.Fragment,{children:[I.jsx(XU,{}),I.jsx("main",{className:t.main===""?void 0:t.main,children:I.jsx(WU,{})}),I.jsxs("footer",{className:"site-footer",children:[I.jsxs("svg",{className:"crest",viewBox:"0 0 40 40",fill:"none",stroke:"currentColor",strokeWidth:"1","aria-hidden":"true",children:[I.jsx("path",{d:"M20 3l14 7v12c0 8-6 12-14 15C12 34 6 30 6 22V10z"}),I.jsx("path",{d:"M14 27V13l6 8 6-8v14"})]}),I.jsxs("nav",{className:"footer__nav",children:[I.jsx("a",{href:"/galeria/",children:"Galeria"}),I.jsx("span",{className:"footer__sep",children:"·"}),I.jsx("a",{href:"/biografia/",children:"Biografia"}),I.jsx("span",{className:"footer__sep",children:"·"}),I.jsx("a",{href:"/covers/",children:"Covers"})]}),I.jsxs("p",{className:"footer__legal",children:["© ",new Date().getFullYear()," maphrasquad — arquivo não oficial de fãs."]})]})]})}function ZU(){return I.jsx(iA,{children:I.jsx(jU,{})})}const pM=document.getElementById("root");pM!==null&&nA.createRoot(pM).render(I.jsx(ZU,{}));export{wl as H,va as a,Ud as c,r_ as d,I as j,bt as r};
//# sourceMappingURL=app-ClEFFGjk.js.map
