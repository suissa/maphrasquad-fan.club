(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))a(s);new MutationObserver(s=>{for(const u of s)if(u.type==="childList")for(const c of u.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&a(c)}).observe(document,{childList:!0,subtree:!0});function n(s){const u={};return s.integrity&&(u.integrity=s.integrity),s.referrerPolicy&&(u.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?u.credentials="include":s.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function a(s){if(s.ep)return;s.ep=!0;const u=n(s);fetch(s.href,u)}})();const j1="modulepreload",Z1=function(o,e){return new URL(o,e).href},VS={},ic=function(e,n,a){let s=Promise.resolve();if(n&&n.length>0){let m=function(_){return Promise.all(_.map(g=>Promise.resolve(g).then(v=>({status:"fulfilled",value:v}),v=>({status:"rejected",reason:v}))))};const c=document.getElementsByTagName("link"),d=document.querySelector("meta[property=csp-nonce]"),p=d?.nonce||d?.getAttribute("nonce");s=m(n.map(_=>{if(_=Z1(_,a),_ in VS)return;VS[_]=!0;const g=_.endsWith(".css"),v=g?'[rel="stylesheet"]':"";if(a)for(let T=c.length-1;T>=0;T--){const y=c[T];if(y.href===_&&(!g||y.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${_}"]${v}`))return;const x=document.createElement("link");if(x.rel=g?"stylesheet":j1,g||(x.as="script"),x.crossOrigin="",x.href=_,p&&x.setAttribute("nonce",p),document.head.appendChild(x),g)return new Promise((T,y)=>{x.addEventListener("load",T),x.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${_}`)))})}))}function u(c){const d=new Event("vite:preloadError",{cancelable:!0});if(d.payload=c,window.dispatchEvent(d),!d.defaultPrevented)throw c}return s.then(c=>{for(const d of c||[])d.status==="rejected"&&u(d.reason);return e().catch(u)})};var lm={exports:{}},Au={};var kS;function K1(){if(kS)return Au;kS=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function n(a,s,u){var c=null;if(u!==void 0&&(c=""+u),s.key!==void 0&&(c=""+s.key),"key"in s){u={};for(var d in s)d!=="key"&&(u[d]=s[d])}else u=s;return s=u.ref,{$$typeof:o,type:a,key:c,ref:s!==void 0?s:null,props:u}}return Au.Fragment=e,Au.jsx=n,Au.jsxs=n,Au}var XS;function Q1(){return XS||(XS=1,lm.exports=K1()),lm.exports}var O=Q1(),um={exports:{}},ht={};var qS;function J1(){if(qS)return ht;qS=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),a=Symbol.for("react.strict_mode"),s=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),c=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),v=Symbol.for("react.view_transition"),x=Symbol.iterator;function T(L){return L===null||typeof L!="object"?null:(L=x&&L[x]||L["@@iterator"],typeof L=="function"?L:null)}var y={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,E={};function A(L,K,Se){this.props=L,this.context=K,this.refs=E,this.updater=Se||y}A.prototype.isReactComponent={},A.prototype.setState=function(L,K){if(typeof L!="object"&&typeof L!="function"&&L!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,L,K,"setState")},A.prototype.forceUpdate=function(L){this.updater.enqueueForceUpdate(this,L,"forceUpdate")};function P(){}P.prototype=A.prototype;function D(L,K,Se){this.props=L,this.context=K,this.refs=E,this.updater=Se||y}var U=D.prototype=new P;U.constructor=D,S(U,A.prototype),U.isPureReactComponent=!0;var I=Array.isArray;function b(){}var C={H:null,A:null,T:null,S:null},H=Object.prototype.hasOwnProperty;function z(L,K,Se){var Ee=Se.ref;return{$$typeof:o,type:L,key:K,ref:Ee!==void 0?Ee:null,props:Se}}function Y(L,K){return z(L.type,K,L.props)}function Q(L){return typeof L=="object"&&L!==null&&L.$$typeof===o}function re(L){var K={"=":"=0",":":"=2"};return"$"+L.replace(/[=:]/g,function(Se){return K[Se]})}var G=/\/+/g;function ee(L,K){return typeof L=="object"&&L!==null&&L.key!=null?re(""+L.key):K.toString(36)}function k(L){switch(L.status){case"fulfilled":return L.value;case"rejected":throw L.reason;default:switch(typeof L.status=="string"?L.then(b,b):(L.status="pending",L.then(function(K){L.status==="pending"&&(L.status="fulfilled",L.value=K)},function(K){L.status==="pending"&&(L.status="rejected",L.reason=K)})),L.status){case"fulfilled":return L.value;case"rejected":throw L.reason}}throw L}function X(L,K,Se,Ee,ve){var Ne=typeof L;(Ne==="undefined"||Ne==="boolean")&&(L=null);var $e=!1;if(L===null)$e=!0;else switch(Ne){case"bigint":case"string":case"number":$e=!0;break;case"object":switch(L.$$typeof){case o:case e:$e=!0;break;case _:return $e=L._init,X($e(L._payload),K,Se,Ee,ve)}}if($e)return ve=ve(L),$e=Ee===""?"."+ee(L,0):Ee,I(ve)?(Se="",$e!=null&&(Se=$e.replace(G,"$&/")+"/"),X(ve,K,Se,"",function(Mt){return Mt})):ve!=null&&(Q(ve)&&(ve=Y(ve,Se+(ve.key==null||L&&L.key===ve.key?"":(""+ve.key).replace(G,"$&/")+"/")+$e)),K.push(ve)),1;$e=0;var be=Ee===""?".":Ee+":";if(I(L))for(var ke=0;ke<L.length;ke++)Ee=L[ke],Ne=be+ee(Ee,ke),$e+=X(Ee,K,Se,Ne,ve);else if(ke=T(L),typeof ke=="function")for(L=ke.call(L),ke=0;!(Ee=L.next()).done;)Ee=Ee.value,Ne=be+ee(Ee,ke++),$e+=X(Ee,K,Se,Ne,ve);else if(Ne==="object"){if(typeof L.then=="function")return X(k(L),K,Se,Ee,ve);throw K=String(L),Error("Objects are not valid as a React child (found: "+(K==="[object Object]"?"object with keys {"+Object.keys(L).join(", ")+"}":K)+"). If you meant to render a collection of children, use an array instead.")}return $e}function le(L,K,Se){if(L==null)return L;var Ee=[],ve=0;return X(L,Ee,"","",function(Ne){return K.call(Se,Ne,ve++)}),Ee}function te(L){if(L._status===-1){var K=L._result,Se=K();Se.then(function(Ee){(L._status===0||L._status===-1)&&(L._status=1,L._result=Ee,Se.status===void 0&&(Se.status="fulfilled",Se.value=Ee))},function(Ee){(L._status===0||L._status===-1)&&(L._status=2,L._result=Ee,Se.status===void 0&&(Se.status="rejected",Se.reason=Ee))}),L._status===-1&&(L._status=0,L._result=Se)}if(L._status===1)return L._result.default;throw L._result}var ce=typeof reportError=="function"?reportError:function(L){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var K=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof L=="object"&&L!==null&&typeof L.message=="string"?String(L.message):String(L),error:L});if(!window.dispatchEvent(K))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",L);return}console.error(L)};function ye(L){var K=C.T,Se={};Se.types=K!==null?K.types:null,C.T=Se;try{var Ee=L(),ve=C.S;ve!==null&&ve(Se,Ee),typeof Ee=="object"&&Ee!==null&&typeof Ee.then=="function"&&Ee.then(b,ce)}catch(Ne){ce(Ne)}finally{K!==null&&Se.types!==null&&(K.types=Se.types),C.T=K}}function He(L){var K=C.T;if(K!==null){var Se=K.types;Se===null?K.types=[L]:Se.indexOf(L)===-1&&Se.push(L)}else ye(He.bind(null,L))}var tt={map:le,forEach:function(L,K,Se){le(L,function(){K.apply(this,arguments)},Se)},count:function(L){var K=0;return le(L,function(){K++}),K},toArray:function(L){return le(L,function(K){return K})||[]},only:function(L){if(!Q(L))throw Error("React.Children.only expected to receive a single React element child.");return L}};return ht.Activity=g,ht.Children=tt,ht.Component=A,ht.Fragment=n,ht.Profiler=s,ht.PureComponent=D,ht.StrictMode=a,ht.Suspense=p,ht.ViewTransition=v,ht.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=C,ht.__COMPILER_RUNTIME={__proto__:null,c:function(L){return C.H.useMemoCache(L)}},ht.addTransitionType=He,ht.cache=function(L){return function(){return L.apply(null,arguments)}},ht.cacheSignal=function(){return null},ht.cloneElement=function(L,K,Se){if(L==null)throw Error("The argument must be a React element, but you passed "+L+".");var Ee=S({},L.props),ve=L.key;if(K!=null)for(Ne in K.key!==void 0&&(ve=""+K.key),K)!H.call(K,Ne)||Ne==="key"||Ne==="__self"||Ne==="__source"||Ne==="ref"&&K.ref===void 0||(Ee[Ne]=K[Ne]);var Ne=arguments.length-2;if(Ne===1)Ee.children=Se;else if(1<Ne){for(var $e=Array(Ne),be=0;be<Ne;be++)$e[be]=arguments[be+2];Ee.children=$e}return z(L.type,ve,Ee)},ht.createContext=function(L){return L={$$typeof:c,_currentValue:L,_currentValue2:L,_threadCount:0,Provider:null,Consumer:null},L.Provider=L,L.Consumer={$$typeof:u,_context:L},L},ht.createElement=function(L,K,Se){var Ee,ve={},Ne=null;if(K!=null)for(Ee in K.key!==void 0&&(Ne=""+K.key),K)H.call(K,Ee)&&Ee!=="key"&&Ee!=="__self"&&Ee!=="__source"&&(ve[Ee]=K[Ee]);var $e=arguments.length-2;if($e===1)ve.children=Se;else if(1<$e){for(var be=Array($e),ke=0;ke<$e;ke++)be[ke]=arguments[ke+2];ve.children=be}if(L&&L.defaultProps)for(Ee in $e=L.defaultProps,$e)ve[Ee]===void 0&&(ve[Ee]=$e[Ee]);return z(L,Ne,ve)},ht.createRef=function(){return{current:null}},ht.forwardRef=function(L){return{$$typeof:d,render:L}},ht.isValidElement=Q,ht.lazy=function(L){return{$$typeof:_,_payload:{_status:-1,_result:L},_init:te}},ht.memo=function(L,K){return{$$typeof:m,type:L,compare:K===void 0?null:K}},ht.startTransition=ye,ht.unstable_useCacheRefresh=function(){return C.H.useCacheRefresh()},ht.use=function(L){return C.H.use(L)},ht.useActionState=function(L,K,Se){return C.H.useActionState(L,K,Se)},ht.useCallback=function(L,K){return C.H.useCallback(L,K)},ht.useContext=function(L){return C.H.useContext(L)},ht.useDebugValue=function(){},ht.useDeferredValue=function(L,K){return C.H.useDeferredValue(L,K)},ht.useEffect=function(L,K){return C.H.useEffect(L,K)},ht.useEffectEvent=function(L){return C.H.useEffectEvent(L)},ht.useId=function(){return C.H.useId()},ht.useImperativeHandle=function(L,K,Se){return C.H.useImperativeHandle(L,K,Se)},ht.useInsertionEffect=function(L,K){return C.H.useInsertionEffect(L,K)},ht.useLayoutEffect=function(L,K){return C.H.useLayoutEffect(L,K)},ht.useMemo=function(L,K){return C.H.useMemo(L,K)},ht.useOptimistic=function(L,K){return C.H.useOptimistic(L,K)},ht.useReducer=function(L,K,Se){return C.H.useReducer(L,K,Se)},ht.useRef=function(L){return C.H.useRef(L)},ht.useState=function(L){return C.H.useState(L)},ht.useSyncExternalStore=function(L,K,Se){return C.H.useSyncExternalStore(L,K,Se)},ht.useTransition=function(){return C.H.useTransition()},ht.version="19.3.1",ht}var WS;function i_(){return WS||(WS=1,um.exports=J1()),um.exports}var Te=i_(),cm={exports:{}},Ru={},fm={exports:{}},dm={};var YS;function $1(){return YS||(YS=1,(function(o){function e(k,X){var le=k.length;k.push(X);e:for(;0<le;){var te=le-1>>>1,ce=k[te];if(0<s(ce,X))k[te]=X,k[le]=ce,le=te;else break e}}function n(k){return k.length===0?null:k[0]}function a(k){if(k.length===0)return null;var X=k[0],le=k.pop();if(le!==X){k[0]=le;e:for(var te=0,ce=k.length,ye=ce>>>1;te<ye;){var He=2*(te+1)-1,tt=k[He],L=He+1,K=k[L];if(0>s(tt,le))L<ce&&0>s(K,tt)?(k[te]=K,k[L]=le,te=L):(k[te]=tt,k[He]=le,te=He);else if(L<ce&&0>s(K,le))k[te]=K,k[L]=le,te=L;else break e}}return X}function s(k,X){var le=k.sortIndex-X.sortIndex;return le!==0?le:k.id-X.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;o.unstable_now=function(){return u.now()}}else{var c=Date,d=c.now();o.unstable_now=function(){return c.now()-d}}var p=[],m=[],_=1,g=null,v=3,x=!1,T=!1,y=!1,S=!1,E=typeof setTimeout=="function"?setTimeout:null,A=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;function D(k){for(var X=n(m);X!==null;){if(X.callback===null)a(m);else if(X.startTime<=k)a(m),X.sortIndex=X.expirationTime,e(p,X);else break;X=n(m)}}function U(k){if(y=!1,D(k),!T)if(n(p)!==null)T=!0,I||(I=!0,Q());else{var X=n(m);X!==null&&ee(U,X.startTime-k)}}var I=!1,b=-1,C=5,H=-1;function z(){return S?!0:!(o.unstable_now()-H<C)}function Y(){if(S=!1,I){var k=o.unstable_now();H=k;var X=!0;try{e:{T=!1,y&&(y=!1,A(b),b=-1),x=!0;var le=v;try{t:{for(D(k),g=n(p);g!==null&&!(g.expirationTime>k&&z());){var te=g.callback;if(typeof te=="function"){g.callback=null,v=g.priorityLevel;var ce=te(g.expirationTime<=k);if(k=o.unstable_now(),typeof ce=="function"){g.callback=ce,D(k),X=!0;break t}g===n(p)&&a(p),D(k)}else a(p);g=n(p)}if(g!==null)X=!0;else{var ye=n(m);ye!==null&&ee(U,ye.startTime-k),X=!1}}break e}finally{g=null,v=le,x=!1}X=void 0}}finally{X?Q():I=!1}}}var Q;if(typeof P=="function")Q=function(){P(Y)};else if(typeof MessageChannel<"u"){var re=new MessageChannel,G=re.port2;re.port1.onmessage=Y,Q=function(){G.postMessage(null)}}else Q=function(){E(Y,0)};function ee(k,X){b=E(function(){k(o.unstable_now())},X)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(k){k.callback=null},o.unstable_forceFrameRate=function(k){0>k||125<k?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):C=0<k?Math.floor(1e3/k):5},o.unstable_getCurrentPriorityLevel=function(){return v},o.unstable_next=function(k){switch(v){case 1:case 2:case 3:var X=3;break;default:X=v}var le=v;v=X;try{return k()}finally{v=le}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(k,X){switch(k){case 1:case 2:case 3:case 4:case 5:break;default:k=3}var le=v;v=k;try{return X()}finally{v=le}},o.unstable_scheduleCallback=function(k,X,le){var te=o.unstable_now();switch(typeof le=="object"&&le!==null?(le=le.delay,le=typeof le=="number"&&0<le?te+le:te):le=te,k){case 1:var ce=-1;break;case 2:ce=250;break;case 5:ce=1073741823;break;case 4:ce=1e4;break;default:ce=5e3}return ce=le+ce,k={id:_++,callback:X,priorityLevel:k,startTime:le,expirationTime:ce,sortIndex:-1},le>te?(k.sortIndex=le,e(m,k),n(p)===null&&k===n(m)&&(y?(A(b),b=-1):y=!0,ee(U,le-te))):(k.sortIndex=ce,e(p,k),T||x||(T=!0,I||(I=!0,Q()))),k},o.unstable_shouldYield=z,o.unstable_wrapCallback=function(k){var X=v;return function(){var le=v;v=X;try{return k.apply(this,arguments)}finally{v=le}}}})(dm)),dm}var jS;function eA(){return jS||(jS=1,fm.exports=$1()),fm.exports}var hm={exports:{}},Kn={};var ZS;function tA(){if(ZS)return Kn;ZS=1;var o=i_();function e(_){var g="https://react.dev/errors/"+_;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)g+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+_+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function n(){}var a={d:{f:n,r:function(){throw Error(e(522))},D:n,C:n,L:n,m:n,X:n,S:n,M:n},p:0,findDOMNode:null},s=Symbol.for("react.portal"),u=Symbol.for("react.recoverable"),c=Symbol.for("react.optimistic_key");function d(_,g,v){var x=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:s,key:x==null?null:x===c?c:""+x,children:_,containerInfo:g,implementation:v}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(_,g){if(_==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return Kn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,Kn.browser=function(_){return{$$typeof:u,_reason:_}},Kn.createPortal=function(_,g){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(e(299));return d(_,g,null,v)},Kn.flushSync=function(_){var g=p.T,v=a.p;try{if(p.T=null,a.p=2,_)return _()}finally{p.T=g,a.p=v,a.d.f()}},Kn.preconnect=function(_,g){typeof _=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,a.d.C(_,g))},Kn.prefetchDNS=function(_){typeof _=="string"&&a.d.D(_)},Kn.preinit=function(_,g){if(typeof _=="string"&&g&&typeof g.as=="string"){var v=g.as,x=m(v,g.crossOrigin),T=typeof g.integrity=="string"?g.integrity:void 0,y=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;v==="style"?a.d.S(_,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:x,integrity:T,fetchPriority:y}):v==="script"&&a.d.X(_,{crossOrigin:x,integrity:T,fetchPriority:y,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},Kn.preinitModule=function(_,g){if(typeof _=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var v=m(g.as,g.crossOrigin);a.d.M(_,{crossOrigin:v,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&a.d.M(_)},Kn.preload=function(_,g){if(typeof _=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var v=g.as,x=m(v,g.crossOrigin);a.d.L(_,v,{crossOrigin:x,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},Kn.preloadModule=function(_,g){if(typeof _=="string")if(g){var v=m(g.as,g.crossOrigin);a.d.m(_,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:v,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else a.d.m(_)},Kn.requestFormReset=function(_){a.d.r(_)},Kn.unstable_batchedUpdates=function(_,g){return _(g)},Kn.useFormState=function(_,g,v){return p.H.useFormState(_,g,v)},Kn.useFormStatus=function(){return p.H.useHostTransitionStatus()},Kn.version="19.3.1",Kn}var KS;function nA(){if(KS)return hm.exports;KS=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),hm.exports=tA(),hm.exports}var QS;function iA(){if(QS)return Ru;QS=1;var o=eA(),e=i_(),n=nA();function a(t){var i="https://react.dev/errors/"+t;if(1<arguments.length){i+="?args[]="+encodeURIComponent(arguments[1]);for(var r=2;r<arguments.length;r++)i+="&args[]="+encodeURIComponent(arguments[r])}return"Minified React error #"+t+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function s(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function u(t){for(var i=t,r=i;r&&!r.alternate;)i=r,(i.flags&4098)!==0&&(t=i.return),r=i.return;for(;i.return;)i=i.return;return i.tag===3?t:null}function c(t){if(t.tag===13){var i=t.memoizedState;if(i===null&&(t=t.alternate,t!==null&&(i=t.memoizedState)),i!==null)return i.dehydrated}return null}function d(t){if(t.tag===31){var i=t.memoizedState;if(i===null&&(t=t.alternate,t!==null&&(i=t.memoizedState)),i!==null)return i.dehydrated}return null}function p(t){if(u(t)!==t)throw Error(a(188))}function m(t){var i=t.alternate;if(!i){if(i=u(t),i===null)throw Error(a(188));return i!==t?null:t}for(var r=t,l=i;;){var f=r.return;if(f===null)break;var h=f.alternate;if(h===null){if(l=f.return,l!==null){r=l;continue}break}if(f.child===h.child){for(h=f.child;h;){if(h===r)return p(f),t;if(h===l)return p(f),i;h=h.sibling}throw Error(a(188))}if(r.return!==l.return)r=f,l=h;else{for(var M=!1,w=f.child;w;){if(w===r){M=!0,r=f,l=h;break}if(w===l){M=!0,l=f,r=h;break}w=w.sibling}if(!M){for(w=h.child;w;){if(w===r){M=!0,r=h,l=f;break}if(w===l){M=!0,l=h,r=f;break}w=w.sibling}if(!M)throw Error(a(189))}}if(r.alternate!==l)throw Error(a(190))}if(r.tag!==3)throw Error(a(188));return r.stateNode.current===r?t:i}function _(t){var i=t.tag;if(i===5||i===26||i===27||i===6)return t;for(t=t.child;t!==null;){if(i=_(t),i!==null)return i;t=t.sibling}return null}function g(t,i,r,l,f,h){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&r(t,l,f,h)||(t.tag!==22||t.memoizedState===null)&&(i||t.tag!==5&&t.tag!==27)&&g(t.child,i,r,l,f,h))return!0;t=t.sibling}return!1}function v(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function x(t){var i=!1;for(t=t.return;t!==null&&(t.tag===4&&(i=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return i}function T(t){var i=[null,null],r=v(t);return r===null||y(i,t,r.child,{foundSelf:!1}),i}function y(t,i,r,l){for(;r!==null;){if(r===i)l.foundSelf=!0;else if(r.tag===5||r.tag===27||r.tag===6){if(l.foundSelf)return t[1]=r,!0;t[0]=r}else if((r.tag!==22||r.memoizedState===null)&&y(t,i,r.child,l))return!0;r=r.sibling}return!1}function S(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(a(559))}}var E=null,A=null;function P(t,i,r){return t===r?!0:t===i?(E=t,!0):!1}function D(t,i,r){return t===r?(A=t,!1):t===i?(A!==null&&(E=t),!0):!1}function U(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function I(t,i,r){for(var l=0,f=t;f;f=r(f))l++;f=0;for(var h=i;h;h=r(h))f++;for(;0<l-f;)t=r(t),l--;for(;0<f-l;)i=r(i),f--;for(;l--;){if(t===i||i!==null&&t===i.alternate)return t;t=r(t),i=r(i)}return null}var b=Object.assign,C=Symbol.for("react.element"),H=Symbol.for("react.transitional.element"),z=Symbol.for("react.portal"),Y=Symbol.for("react.fragment"),Q=Symbol.for("react.strict_mode"),re=Symbol.for("react.profiler"),G=Symbol.for("react.consumer"),ee=Symbol.for("react.context"),k=Symbol.for("react.forward_ref"),X=Symbol.for("react.suspense"),le=Symbol.for("react.suspense_list"),te=Symbol.for("react.memo"),ce=Symbol.for("react.lazy"),ye=Symbol.for("react.activity"),He=Symbol.for("react.legacy_hidden"),tt=Symbol.for("react.memo_cache_sentinel"),L=Symbol.for("react.view_transition"),K=Symbol.for("react.recoverable"),Se=Symbol.iterator;function Ee(t){return t===null||typeof t!="object"?null:(t=Se&&t[Se]||t["@@iterator"],typeof t=="function"?t:null)}var ve=Symbol.for("react.client.reference");function Ne(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===ve?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Y:return"Fragment";case re:return"Profiler";case Q:return"StrictMode";case X:return"Suspense";case le:return"SuspenseList";case ye:return"Activity";case L:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case z:return"Portal";case ee:return t.displayName||"Context";case G:return(t._context.displayName||"Context")+".Consumer";case k:var i=t.render;return t=t.displayName,t||(t=i.displayName||i.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case te:return i=t.displayName||null,i!==null?i:Ne(t.type)||"Memo";case ce:i=t._payload,t=t._init;try{return Ne(t(i))}catch{}}return null}var $e=Array.isArray,be=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ke=n.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Mt={pending:!1,data:null,method:null,action:null},xt=[],sn=-1;function Ht(t){return{current:t}}function Ft(t){0>sn||(t.current=xt[sn],xt[sn]=null,sn--)}function st(t,i){sn++,xt[sn]=t.current,t.current=i}var Ce=Ht(null),Ke=Ht(null),dt=Ht(null),At=Ht(null);function ft(t,i){switch(st(dt,i),st(Ke,t),st(Ce,null),i.nodeType){case 9:case 11:t=(t=i.documentElement)&&(t=t.namespaceURI)?Qx(t):0;break;default:if(t=i.tagName,i=i.namespaceURI)i=Qx(i),t=Jx(i,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Ft(Ce),st(Ce,t)}function j(){Ft(Ce),Ft(Ke),Ft(dt)}function ot(t){var i=t.memoizedState;i!==null&&(Zo._currentValue=i.memoizedState,st(At,t)),i=Ce.current;var r=Jx(i,t.type);i!==r&&(st(Ke,t),st(Ce,r))}function Rt(t){Ke.current===t&&(Ft(Ce),Ft(Ke)),At.current===t&&(Ft(At),Zo._currentValue=Mt)}var Ct,De;function Gt(t){if(Ct===void 0)try{throw Error()}catch(r){var i=r.stack.trim().match(/\n( *(at )?)/);Ct=i&&i[1]||"",De=-1<r.stack.indexOf(`
    at`)?" (<anonymous>)":-1<r.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Ct+t+De}var nt=!1;function rt(t,i){if(!t||nt)return"";nt=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(i){var xe=function(){throw Error()};if(Object.defineProperty(xe.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(xe,[])}catch(Ve){var Z=Ve}Reflect.construct(t,[],xe)}else{try{xe.call()}catch(Ve){Z=Ve}xe=!1;try{var oe=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),xe=!0,new t}finally{xe&&(oe!==void 0?Object.defineProperty(t.prototype,"props",oe):delete t.prototype.props)}}}else{try{throw Error()}catch(Ve){Z=Ve}(xe=t())&&typeof xe.catch=="function"&&xe.catch(function(){})}}catch(Ve){if(Ve&&Z&&typeof Ve.stack=="string")return[Ve.stack,Z.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var f=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");f&&f.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var h=l.DetermineComponentFrameRoot(),M=h[0],w=h[1];if(M&&w){var B=M.split(`
`),$=w.split(`
`);for(f=l=0;l<B.length&&!B[l].includes("DetermineComponentFrameRoot");)l++;for(;f<$.length&&!$[f].includes("DetermineComponentFrameRoot");)f++;if(l===B.length||f===$.length)for(l=B.length-1,f=$.length-1;1<=l&&0<=f&&B[l]!==$[f];)f--;for(;1<=l&&0<=f;l--,f--)if(B[l]!==$[f]){if(l!==1||f!==1)do if(l--,f--,0>f||B[l]!==$[f]){var ue=`
`+B[l].replace(" at new "," at ");return t.displayName&&ue.includes("<anonymous>")&&(ue=ue.replace("<anonymous>",t.displayName)),ue}while(1<=l&&0<=f);break}}}finally{nt=!1,Error.prepareStackTrace=r}return(r=t?t.displayName||t.name:"")?Gt(r):""}function F(t,i){switch(t.tag){case 26:case 27:case 5:return Gt(t.type);case 16:return Gt("Lazy");case 13:return t.child!==i&&i!==null?Gt("Suspense Fallback"):Gt("Suspense");case 19:return Gt("SuspenseList");case 0:case 15:return rt(t.type,!1);case 11:return rt(t.type.render,!1);case 1:return rt(t.type,!0);case 31:return Gt("Activity");case 30:return Gt("ViewTransition");default:return""}}function R(t){try{var i="",r=null;do i+=F(t,r),r=t,t=t.return;while(t);return i}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var ie=Object.prototype.hasOwnProperty,Re=o.unstable_scheduleCallback,Me=o.unstable_cancelCallback,Oe=o.unstable_shouldYield,ze=o.unstable_requestPaint,de=o.unstable_now,_e=o.unstable_getCurrentPriorityLevel,Pe=o.unstable_ImmediatePriority,V=o.unstable_UserBlockingPriority,me=o.unstable_NormalPriority,pe=o.unstable_LowPriority,Ie=o.unstable_IdlePriority,we=o.log,Fe=o.unstable_setDisableYieldValue,et=null,at=null;function Ae(t){if(typeof we=="function"&&Fe(t),at&&typeof at.setStrictMode=="function")try{at.setStrictMode(et,t)}catch{}}var Ye=Math.clz32?Math.clz32:Vt,mt=Math.log,Xe=Math.LN2;function Vt(t){return t>>>=0,t===0?32:31-(mt(t)/Xe|0)|0}var dn=256,Ti=262144,vs=4194304;function oa(t){var i=t&42;if(i!==0)return i;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function oo(t,i,r){var l=t.pendingLanes;if(l===0)return 0;var f=0,h=t.suspendedLanes,M=t.pingedLanes;t=t.warmLanes;var w=l&134217727;return w!==0?(l=w&~h,l!==0?f=oa(l):(M&=w,M!==0?f=oa(M):r||(r=w&~t,r!==0&&(f=oa(r))))):(w=l&~h,w!==0?f=oa(w):M!==0?f=oa(M):r||(r=l&~t,r!==0&&(f=oa(r)))),f===0?0:i!==0&&i!==f&&(i&h)===0&&(h=f&-f,r=i&-i,h>=r||h===32&&(r&4194048)!==0)?i:f}function yr(t,i){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&i)===0}function Ul(t,i){(i&8)!==0&&(i|=i&32);var r=t.entangledLanes;if(r!==0)for(t=t.entanglements,r&=i;0<r;){var l=31-Ye(r),f=1<<l;i|=t[l],r&=~f}return i}function Wa(t,i){switch(t){case 1:case 2:case 4:case 8:case 64:return i+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function lo(){var t=vs;return vs<<=1,(vs&62914560)===0&&(vs=4194304),t}function uo(t){for(var i=[],r=0;31>r;r++)i.push(t);return i}function Mr(t,i){t.pendingLanes|=i,i!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function co(t,i,r,l,f,h){var M=t.pendingLanes;t.pendingLanes=r,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=r,t.entangledLanes&=r,t.errorRecoveryDisabledLanes&=r,t.shellSuspendCounter=0;var w=t.entanglements,B=t.expirationTimes,$=t.hiddenUpdates;for(r=M&~r;0<r;){var ue=31-Ye(r),xe=1<<ue;w[ue]=0,B[ue]=-1;var Z=$[ue];if(Z!==null)for($[ue]=null,ue=0;ue<Z.length;ue++){var oe=Z[ue];oe!==null&&(oe.lane&=-536870913)}r&=~xe}l!==0&&Ol(t,l,0),h!==0&&f===0&&t.tag!==0&&(t.suspendedLanes|=h&~(M&~i))}function Ol(t,i,r){t.pendingLanes|=i,t.suspendedLanes&=~i;var l=31-Ye(i);t.entangledLanes|=i,t.entanglements[l]=t.entanglements[l]|1073741824|r&261930}function Pl(t,i){var r=t.entangledLanes|=i;for(t=t.entanglements;r;){var l=31-Ye(r),f=1<<l;f&i|t[l]&i&&(t[l]|=i),r&=~f}}function Er(t,i){var r=i&-i;return r=(r&42)!==0?1:Il(r),(r&(t.suspendedLanes|i))!==0?0:r}function Il(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function fo(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Fl(){var t=ke.p;return t!==0?t:(t=window.event,t===void 0?32:PS(t.type))}function fc(t,i){var r=ke.p;try{return ke.p=t,i()}finally{ke.p=r}}var la=Math.random().toString(36).slice(2),Un="__reactFiber$"+la,Xn="__reactProps$"+la,N="__reactContainer$"+la,q="__reactEvents$"+la,fe="__reactListeners$"+la,ae="__reactHandles$"+la,se="__reactResources$"+la,Le="__reactMarker$"+la,We="__reactLoad$"+la;function Ue(t){delete t[Un],delete t[Xn],delete t[fe],delete t[ae]}function Ge(t){var i;if(i=t[Un])return i;for(var r=t.parentNode;r;){if(i=r[N]||r[Un]){if(r=i.alternate,i.child!==null||r!==null&&r.child!==null)for(t=mS(t);t!==null;){if(r=t[Un])return r;t=mS(t)}return i}t=r,r=t.parentNode}return null}function Ze(t){if(t=t[Un]||t[N]){var i=t.tag;if(i===5||i===6||i===13||i===31||i===26||i===27||i===3)return t}return null}function lt(t){var i=t.tag;if(i===5||i===26||i===27||i===6)return t.stateNode;throw Error(a(33))}function _t(t){var i=t[se];return i||(i=t[se]={hoistableStyles:new Map,hoistableScripts:new Map}),i}function Be(t){t[Le]=!0}function Tt(t){t[We]=void 0}var hn=new Set,jt={};function Ut(t,i){pn(t,i),pn(t+"Capture",i)}function pn(t,i){for(jt[t]=i,t=0;t<i.length;t++)hn.add(i[t])}var Qe=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),zn={},zt={};function Ya(t){return ie.call(zt,t)?!0:ie.call(zn,t)?!1:Qe.test(t)?zt[t]=!0:(zn[t]=!0,!1)}var ct=!1;function xs(){var t=ct;return ct=!1,t}function bi(t,i,r){if(Ya(i))if(r===null)t.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":t.removeAttribute(i);return;case"boolean":var l=i.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){t.removeAttribute(i);return}}t.setAttribute(i,r)}}function Xi(t,i,r){if(r===null)t.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(i);return}t.setAttribute(i,r)}}function gt(t,i,r,l){if(l===null)t.removeAttribute(r);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(r);return}t.setAttributeNS(i,r,l)}}function kt(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function ci(t){var i=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function un(t,i,r){var l=Object.getOwnPropertyDescriptor(t.constructor.prototype,i);if(!t.hasOwnProperty(i)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var f=l.get,h=l.set;return Object.defineProperty(t,i,{configurable:!0,get:function(){return f.call(this)},set:function(M){r=""+M,h.call(this,M)}}),Object.defineProperty(t,i,{enumerable:l.enumerable}),{getValue:function(){return r},setValue:function(M){r=""+M},stopTracking:function(){t._valueTracker=null,delete t[i]}}}}function xn(t){if(!t._valueTracker){var i=ci(t)?"checked":"value";t._valueTracker=un(t,i,""+t[i])}}function qi(t){if(!t)return!1;var i=t._valueTracker;if(!i)return!0;var r=i.getValue(),l="";return t&&(l=ci(t)?t.checked?"true":"false":t.value),t=l,t!==r?(i.setValue(t),!0):!1}var dc=/[\n"\\]/g;function Wi(t){return t.replace(dc,function(i){return"\\"+i.charCodeAt(0).toString(16)+" "})}function Bd(t,i,r,l,f,h,M,w){t.name="",M!=null&&typeof M!="function"&&typeof M!="symbol"&&typeof M!="boolean"?t.type=M:t.removeAttribute("type"),i!=null?M==="number"?(i===0&&t.value===""||t.value!=i)&&(t.value=""+kt(i)):t.value!==""+kt(i)&&(t.value=""+kt(i)):M!=="submit"&&M!=="reset"||t.removeAttribute("value"),i!=null?M==="number"&&t.value==i?Hd(t,kt(t.value)):Hd(t,kt(i)):r!=null?Hd(t,kt(r)):l!=null&&t.removeAttribute("value"),f==null&&h!=null&&(t.defaultChecked=!!h),f!=null&&(t.checked=f&&typeof f!="function"&&typeof f!="symbol"),w!=null&&typeof w!="function"&&typeof w!="symbol"&&typeof w!="boolean"?t.name=""+kt(w):t.removeAttribute("name")}function H_(t,i,r,l,f,h,M,w){if(h!=null&&typeof h!="function"&&typeof h!="symbol"&&typeof h!="boolean"&&(t.type=h),i!=null||r!=null){if(!(h!=="submit"&&h!=="reset"||i!=null)){xn(t);return}r=r!=null?""+kt(r):"",i=i!=null?""+kt(i):r,w||i===t.value||(t.value=i),t.defaultValue=i}l=l??f,l=typeof l!="function"&&typeof l!="symbol"&&!!l,t.checked=w?t.checked:!!l,t.defaultChecked=!!l,M!=null&&typeof M!="function"&&typeof M!="symbol"&&typeof M!="boolean"&&(t.name=M),xn(t)}function Hd(t,i){t.defaultValue!==""+i&&(t.defaultValue=""+i)}function ho(t,i,r,l){if(t=t.options,i){i={};for(var f=0;f<r.length;f++)i["$"+r[f]]=!0;for(r=0;r<t.length;r++)f=i.hasOwnProperty("$"+t[r].value),t[r].selected!==f&&(t[r].selected=f),f&&l&&(t[r].defaultSelected=!0)}else{for(r=""+kt(r),i=null,f=0;f<t.length;f++){if(t[f].value===r){t[f].selected=!0,l&&(t[f].defaultSelected=!0);return}i!==null||t[f].disabled||(i=t[f])}i!==null&&(i.selected=!0)}}function G_(t,i,r){if(i!=null&&(i=""+kt(i),i!==t.value&&(t.value=i),r==null)){t.defaultValue!==i&&(t.defaultValue=i);return}t.defaultValue=r!=null?""+kt(r):""}function V_(t,i,r,l){if(i==null){if(l!=null){if(r!=null)throw Error(a(92));if($e(l)){if(1<l.length)throw Error(a(93));l=l[0]}r=l}r==null&&(r=""),i=r}r=kt(i),t.defaultValue=r,l=t.textContent,l===r&&l!==""&&l!==null&&(t.value=l),xn(t)}function po(t,i){if(i){var r=t.firstChild;if(r&&r===t.lastChild&&r.nodeType===3){r.nodeValue=i;return}}t.textContent=i}var _T=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function k_(t,i,r){var l=i.indexOf("--")===0;r==null||typeof r=="boolean"||r===""?l?t.setProperty(i,""):i==="float"?t.cssFloat="":t[i]="":l?t.setProperty(i,r):typeof r!="number"||r===0||_T.has(i)?i==="float"?t.cssFloat=r:t[i]=(""+r).trim():t[i]=r+"px"}function X_(t,i,r){if(i!=null&&typeof i!="object")throw Error(a(62));if(t=t.style,r!=null){for(var l in r)!r.hasOwnProperty(l)||i!=null&&i.hasOwnProperty(l)||(l.indexOf("--")===0?t.setProperty(l,""):l==="float"?t.cssFloat="":t[l]="",ct=!0);for(var f in i)l=i[f],i.hasOwnProperty(f)&&r[f]!==l&&(k_(t,f,l),ct=!0)}else for(var h in i)i.hasOwnProperty(h)&&k_(t,h,i[h])}function Gd(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var gT=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),vT=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function hc(t){return vT.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function ya(){}var Vd=null;function kd(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var mo=null,_o=null;function q_(t){var i=Ze(t);if(i&&(t=i.stateNode)){var r=t[Xn]||null;e:switch(t=i.stateNode,i.type){case"input":if(Bd(t,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name),i=r.name,r.type==="radio"&&i!=null){for(r=t;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll('input[name="'+Wi(""+i)+'"][type="radio"]'),i=0;i<r.length;i++){var l=r[i];if(l!==t&&l.form===t.form){var f=l[Xn]||null;if(!f)throw Error(a(90));Bd(l,f.value,f.defaultValue,f.defaultValue,f.checked,f.defaultChecked,f.type,f.name)}}for(i=0;i<r.length;i++)l=r[i],l.form===t.form&&qi(l)}break e;case"textarea":G_(t,r.value,r.defaultValue);break e;case"select":i=r.value,i!=null&&ho(t,!!r.multiple,i,!1)}}}var Xd=!1;function W_(t,i,r){if(Xd)return t(i,r);Xd=!0;try{var l=t(i);return l}finally{if(Xd=!1,(mo!==null||_o!==null)&&(pf(),mo&&(i=mo,t=_o,_o=mo=null,q_(i),t)))for(i=0;i<t.length;i++)q_(t[i])}}function zl(t,i){var r=t.stateNode;if(r===null)return null;var l=r[Xn]||null;if(l===null)return null;r=l[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(t=t.type,l=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!l;break e;default:t=!1}if(t)return null;if(r&&typeof r!="function")throw Error(a(231,i,typeof r));return r}var ja=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),qd=!1;if(ja)try{var Bl={};Object.defineProperty(Bl,"passive",{get:function(){qd=!0}}),window.addEventListener("test",Bl,Bl),window.removeEventListener("test",Bl,Bl)}catch{qd=!1}var Tr=null,Wd=null,pc=null;function Y_(){if(pc)return pc;var t,i=Wd,r=i.length,l,f="value"in Tr?Tr.value:Tr.textContent,h=f.length;for(t=0;t<r&&i[t]===f[t];t++);var M=r-t;for(l=1;l<=M&&i[r-l]===f[h-l];l++);return pc=f.slice(t,1<l?1-l:void 0)}function mc(t){var i=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&i===13&&(t=13)):t=i,t===10&&(t=13),32<=t||t===13?t:0}function _c(){return!0}function j_(){return!1}function ai(t){function i(r,l,f,h,M){this._reactName=r,this._targetInst=f,this.type=l,this.nativeEvent=h,this.target=M,this.currentTarget=null;for(var w in t)t.hasOwnProperty(w)&&(r=t[w],this[w]=r?r(h):h[w]);return this.isDefaultPrevented=(h.defaultPrevented!=null?h.defaultPrevented:h.returnValue===!1)?_c:j_,this.isPropagationStopped=j_,this}return b(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=_c)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=_c)},persist:function(){},isPersistent:_c}),i}var br={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},gc=ai(br),Hl=b({},br,{view:0,detail:0}),xT=ai(Hl),Yd,jd,Gl,vc=b({},Hl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Kd,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Gl&&(Gl&&t.type==="mousemove"?(Yd=t.screenX-Gl.screenX,jd=t.screenY-Gl.screenY):jd=Yd=0,Gl=t),Yd)},movementY:function(t){return"movementY"in t?t.movementY:jd}}),Z_=ai(vc),ST=b({},vc,{dataTransfer:0}),yT=ai(ST),MT=b({},Hl,{relatedTarget:0}),Zd=ai(MT),ET=b({},br,{animationName:0,elapsedTime:0,pseudoElement:0}),TT=ai(ET),bT=b({},br,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),AT=ai(bT),RT=b({},br,{data:0}),K_=ai(RT),CT={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},wT={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},NT={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function DT(t){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(t):(t=NT[t])?!!i[t]:!1}function Kd(){return DT}var LT=b({},Hl,{key:function(t){if(t.key){var i=CT[t.key]||t.key;if(i!=="Unidentified")return i}return t.type==="keypress"?(t=mc(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?wT[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Kd,charCode:function(t){return t.type==="keypress"?mc(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?mc(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),UT=ai(LT),OT=b({},vc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Q_=ai(OT),PT=b({},br,{submitter:0}),IT=ai(PT),FT=b({},Hl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Kd}),zT=ai(FT),BT=b({},br,{propertyName:0,elapsedTime:0,pseudoElement:0}),HT=ai(BT),GT=b({},vc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),VT=ai(GT),kT=b({},br,{newState:0,oldState:0,source:0}),XT=ai(kT),qT=[9,13,27,32],Qd=ja&&"CompositionEvent"in window,Vl=null;ja&&"documentMode"in document&&(Vl=document.documentMode);var WT=ja&&"TextEvent"in window&&!Vl,J_=ja&&(!Qd||Vl&&8<Vl&&11>=Vl),$_=" ",eg=!1;function tg(t,i){switch(t){case"keyup":return qT.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ng(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var go=!1;function YT(t,i){switch(t){case"compositionend":return ng(i);case"keypress":return i.which!==32?null:(eg=!0,$_);case"textInput":return t=i.data,t===$_&&eg?null:t;default:return null}}function jT(t,i){if(go)return t==="compositionend"||!Qd&&tg(t,i)?(t=Y_(),pc=Wd=Tr=null,go=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return J_&&i.locale!=="ko"?null:i.data;default:return null}}var ZT={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ig(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i==="input"?!!ZT[t.type]:i==="textarea"}function ag(t,i,r,l){mo?_o?_o.push(l):_o=[l]:mo=l,i=Sf(i,"onChange"),0<i.length&&(r=new gc("onChange","change",null,r,l),t.push({event:r,listeners:i}))}var kl=null,Xl=null;function KT(t){qx(t,0)}function xc(t){var i=lt(t);if(qi(i))return t}function rg(t,i){if(t==="change")return i}var sg=!1;if(ja){var Jd;if(ja){var $d="oninput"in document;if(!$d){var og=document.createElement("div");og.setAttribute("oninput","return;"),$d=typeof og.oninput=="function"}Jd=$d}else Jd=!1;sg=Jd&&(!document.documentMode||9<document.documentMode)}function lg(){kl&&(kl.detachEvent("onpropertychange",ug),Xl=kl=null)}function ug(t){if(t.propertyName==="value"&&xc(Xl)){var i=[];ag(i,Xl,t,kd(t)),W_(KT,i)}}function QT(t,i,r){t==="focusin"?(lg(),kl=i,Xl=r,kl.attachEvent("onpropertychange",ug)):t==="focusout"&&lg()}function JT(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return xc(Xl)}function $T(t,i){if(t==="click")return xc(i)}function eb(t,i){if(t==="input"||t==="change")return xc(i)}function tb(t,i){return t===i&&(t!==0||1/t===1/i)||t!==t&&i!==i}var Ai=typeof Object.is=="function"?Object.is:tb;function ql(t,i){if(Ai(t,i))return!0;if(typeof t!="object"||t===null||typeof i!="object"||i===null)return!1;var r=Object.keys(t),l=Object.keys(i);if(r.length!==l.length)return!1;for(l=0;l<r.length;l++){var f=r[l];if(!ie.call(i,f)||!Ai(t[f],i[f]))return!1}return!0}function eh(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function cg(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function fg(t,i){var r=cg(t);t=0;for(var l;r;){if(r.nodeType===3){if(l=t+r.textContent.length,t<=i&&l>=i)return{node:r,offset:i-t};t=l}e:{for(;r;){if(r.nextSibling){r=r.nextSibling;break e}r=r.parentNode}r=void 0}r=cg(r)}}function dg(t,i){return t&&i?t===i?!0:t&&t.nodeType===3?!1:i&&i.nodeType===3?dg(t,i.parentNode):"contains"in t?t.contains(i):t.compareDocumentPosition?!!(t.compareDocumentPosition(i)&16):!1:!1}function hg(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var i=eh(t.document);i instanceof t.HTMLIFrameElement;){try{var r=typeof i.contentWindow.location.href=="string"}catch{r=!1}if(r)t=i.contentWindow;else break;i=eh(t.document)}return i}function th(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i&&(i==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||i==="textarea"||t.contentEditable==="true")}var nb=ja&&"documentMode"in document&&11>=document.documentMode,vo=null,nh=null,Wl=null,ih=!1;function pg(t,i,r){var l=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;ih||vo==null||vo!==eh(l)||(l=vo,"selectionStart"in l&&th(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),Wl&&ql(Wl,l)||(Wl=l,l=Sf(nh,"onSelect"),0<l.length&&(i=new gc("onSelect","select",null,i,r),t.push({event:i,listeners:l}),i.target=vo)))}function Ss(t,i){var r={};return r[t.toLowerCase()]=i.toLowerCase(),r["Webkit"+t]="webkit"+i,r["Moz"+t]="moz"+i,r}var xo={animationend:Ss("Animation","AnimationEnd"),animationiteration:Ss("Animation","AnimationIteration"),animationstart:Ss("Animation","AnimationStart"),transitionrun:Ss("Transition","TransitionRun"),transitionstart:Ss("Transition","TransitionStart"),transitioncancel:Ss("Transition","TransitionCancel"),transitionend:Ss("Transition","TransitionEnd")},ah={},mg={};ja&&(mg=document.createElement("div").style,"AnimationEvent"in window||(delete xo.animationend.animation,delete xo.animationiteration.animation,delete xo.animationstart.animation),"TransitionEvent"in window||delete xo.transitionend.transition);function ys(t){if(ah[t])return ah[t];if(!xo[t])return t;var i=xo[t],r;for(r in i)if(i.hasOwnProperty(r)&&r in mg)return ah[t]=i[r];return t}var _g=ys("animationend"),gg=ys("animationiteration"),vg=ys("animationstart"),ib=ys("transitionrun"),ab=ys("transitionstart"),rb=ys("transitioncancel"),xg=ys("transitionend"),Sg=new Map,rh="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");rh.push("scrollEnd");function ua(t,i){Sg.set(t,i),Ut(i,[t])}var sb=0;function Za(t,i){if(t.name!=null&&t.name!=="auto")return t.name;if(i.autoName!==null)return i.autoName;t=ha.identifierPrefix;var r=sb++;return t="_"+t+"t_"+r.toString(32)+"_",i.autoName=t}function yg(t){if(t==null||typeof t=="string")return t;var i=null,r=Bo;if(r!==null)for(var l=0;l<r.length;l++){var f=t[r[l]];if(f!=null){if(f==="none")return"none";i=i==null?f:i+(" "+f)}}return i??t.default}function Ka(t,i){return t=yg(t),i=yg(i),i==null?t==="auto"?null:t:i==="auto"?null:i}var Sc=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var i=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(i))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Yi=[],So=0,sh=0;function yc(){for(var t=So,i=sh=So=0;i<t;){var r=Yi[i];Yi[i++]=null;var l=Yi[i];Yi[i++]=null;var f=Yi[i];Yi[i++]=null;var h=Yi[i];if(Yi[i++]=null,l!==null&&f!==null){var M=l.pending;M===null?f.next=f:(f.next=M.next,M.next=f),l.pending=f}h!==0&&Mg(r,f,h)}}function Mc(t,i,r,l){Yi[So++]=t,Yi[So++]=i,Yi[So++]=r,Yi[So++]=l,sh|=l,t.lanes|=l,t=t.alternate,t!==null&&(t.lanes|=l)}function oh(t,i,r,l){return Mc(t,i,r,l),Ec(t)}function Ms(t,i){return Mc(t,null,null,i),Ec(t)}function Mg(t,i,r){t.lanes|=r;var l=t.alternate;l!==null&&(l.lanes|=r);for(var f=!1,h=t.return;h!==null;)h.childLanes|=r,l=h.alternate,l!==null&&(l.childLanes|=r),h.tag===22&&(t=h.stateNode,t===null||t._visibility&1||(f=!0)),t=h,h=h.return;return t.tag===3?(h=t.stateNode,f&&i!==null&&(f=31-Ye(r),t=h.hiddenUpdates,l=t[f],l===null?t[f]=[i]:l.push(i),i.lane=r|536870912),h):null}function Ec(t){if(50<pu)throw pu=0,hf=null,Error(a(185));for(var i=t.return;i!==null;)t=i,i=t.return;return t.tag===3?t.stateNode:null}var yo={};function ob(t,i,r,l){this.tag=t,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function fi(t,i,r,l){return new ob(t,i,r,l)}function lh(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Qa(t,i){var r=t.alternate;return r===null?(r=fi(t.tag,i,t.key,t.mode),r.elementType=t.elementType,r.type=t.type,r.stateNode=t.stateNode,r.alternate=t,t.alternate=r):(r.pendingProps=i,r.type=t.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=t.flags&1206910976,r.childLanes=t.childLanes,r.lanes=t.lanes,r.child=t.child,r.memoizedProps=t.memoizedProps,r.memoizedState=t.memoizedState,r.updateQueue=t.updateQueue,i=t.dependencies,r.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},r.sibling=t.sibling,r.index=t.index,r.ref=t.ref,r.refCleanup=t.refCleanup,r}function Eg(t,i){t.flags&=1206910978;var r=t.alternate;return r===null?(t.childLanes=0,t.lanes=i,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=r.childLanes,t.lanes=r.lanes,t.child=r.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=r.memoizedProps,t.memoizedState=r.memoizedState,t.updateQueue=r.updateQueue,t.type=r.type,i=r.dependencies,t.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),t}function Tc(t,i,r,l,f,h){var M=0;if(l=t,typeof l=="function")lh(l)&&(M=1);else if(typeof l=="string")M=P1(t,r,Ce.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(l){case ye:return t=fi(31,r,i,f),t.elementType=ye,t.lanes=h,t;case Y:return Es(r.children,f,h,i);case Q:M=8,f|=24;break;case re:return t=fi(12,r,i,f|2),t.elementType=re,t.lanes=h,t;case X:return t=fi(13,r,i,f),t.elementType=X,t.lanes=h,t;case le:return t=fi(19,r,i,f),t.elementType=le,t.lanes=h,t;case He:case L:return t=f|32,t=fi(30,r,i,t),t.elementType=L,t.lanes=h,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof l=="object"&&l!==null)switch(l.$$typeof){case ee:M=10;break e;case G:M=9;break e;case k:M=11;break e;case te:M=14;break e;case ce:M=16,l=null;break e}M=29,r=Error(a(130,t===null?"null":typeof t,"")),l=null}return i=fi(M,r,i,f),i.elementType=t,i.type=l,i.lanes=h,i}function Es(t,i,r,l){return t=fi(7,t,l,i),t.lanes=r,t}function uh(t,i,r){return t=fi(6,t,null,i),t.lanes=r,t}function Tg(t){var i=fi(18,null,null,0);return i.stateNode=t,i}function ch(t,i,r){return i=fi(4,t.children!==null?t.children:[],t.key,i),i.lanes=r,i.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},i}var bg=new WeakMap;function ji(t,i){if(typeof t=="object"&&t!==null){var r=bg.get(t);return r!==void 0?r:(i={value:t,source:i,stack:R(i)},bg.set(t,i),i)}return{value:t,source:i,stack:R(i)}}var Mo=[],Eo=0,bc=null,Yl=0,Zi=[],Ki=0,Ar=null,Ma=1,Ea="";function Ja(t,i){Mo[Eo++]=Yl,Mo[Eo++]=bc,bc=t,Yl=i}function Ag(t,i,r){Zi[Ki++]=Ma,Zi[Ki++]=Ea,Zi[Ki++]=Ar,Ar=t;var l=Ma;t=Ea;var f=32-Ye(l)-1;l&=~(1<<f),r+=1;var h=32-Ye(i)+f;if(30<h){var M=f-f%5;h=(l&(1<<M)-1).toString(32),l>>=M,f-=M,Ma=1<<32-Ye(i)+f|r<<f|l,Ea=h+t}else Ma=1<<h|r<<f|l,Ea=t}function Ac(t){t.return!==null&&(Ja(t,1),Ag(t,1,0))}function fh(t){for(;t===bc;)bc=Mo[--Eo],Mo[Eo]=null,Yl=Mo[--Eo],Mo[Eo]=null;for(;t===Ar;)Ar=Zi[--Ki],Zi[Ki]=null,Ea=Zi[--Ki],Zi[Ki]=null,Ma=Zi[--Ki],Zi[Ki]=null}function Rg(t,i){Zi[Ki++]=Ma,Zi[Ki++]=Ea,Zi[Ki++]=Ar,Ma=i.id,Ea=i.overflow,Ar=t}var Bn=null,on=null,bt=!1,Rr=null,Qi=!1,dh=Error(a(519));function Cr(t){var i=Error(a(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw jl(ji(i,t)),dh}function Cg(t){var i=t.stateNode,r=t.type,l=t.memoizedProps;switch(i[Un]=t,i[Xn]=l,r){case"dialog":Nt("cancel",i),Nt("close",i);break;case"iframe":case"object":case"embed":Nt("load",i);break;case"video":case"audio":for(r=0;r<_u.length;r++)Nt(_u[r],i);break;case"source":Nt("error",i);break;case"img":case"image":case"link":Nt("error",i),Nt("load",i);break;case"details":Nt("toggle",i);break;case"input":Nt("invalid",i),H_(i,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":Nt("invalid",i);break;case"textarea":Nt("invalid",i),V_(i,l.value,l.defaultValue,l.children)}r=l.children,typeof r!="string"&&typeof r!="number"&&typeof r!="bigint"||i.textContent===""+r||l.suppressHydrationWarning===!0||Zx(i.textContent,r)?(l.popover!=null&&(Nt("beforetoggle",i),Nt("toggle",i)),l.onScroll!=null&&Nt("scroll",i),l.onScrollEnd!=null&&Nt("scrollend",i),l.onClick!=null&&(i.onclick=ya),i=!0):i=!1,i||Cr(t,!0)}function Rc(t){for(Bn=t.return;Bn;)switch(Bn.tag){case 5:case 31:case 13:Qi=!1;return;case 27:case 3:Qi=!0;return;default:Bn=Bn.return}}function To(t){if(t!==Bn)return!1;if(!bt)return Rc(t),bt=!0,!1;var i=t.tag,r;if((r=i!==3&&i!==27)&&((r=i===5)&&(r=t.type,r=!(r!=="form"&&r!=="button")||Vp(t.type,t.memoizedProps)),r=!r),r&&on&&Cr(t),Rc(t),i===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(a(317));on=pS(t)}else if(i===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(a(317));on=pS(t)}else i===27?(i=on,Xr(t.type)?(t=Qp,Qp=null,on=t):on=i):on=Bn?$i(t.stateNode.nextSibling):null;return!0}function Ts(){on=Bn=null,bt=!1}function hh(){var t=Rr;return t!==null&&(pi===null?pi=t:pi.push.apply(pi,t),Rr=null),t}function jl(t){Rr===null?Rr=[t]:Rr.push(t)}var ph=Ht(null),bs=null,$a=null;function wr(t,i,r){st(ph,i._currentValue),i._currentValue=r}function er(t){t._currentValue=ph.current,Ft(ph)}function Cc(t,i,r){for(;t!==null;){var l=t.alternate;if((t.childLanes&i)!==i?(t.childLanes|=i,l!==null&&(l.childLanes|=i)):l!==null&&(l.childLanes&i)!==i&&(l.childLanes|=i),t===r)break;t=t.return}}function mh(t,i,r,l){var f=t.child;for(f!==null&&(f.return=t);f!==null;){var h=f.dependencies;if(h!==null){var M=f.child;h=h.firstContext;e:for(;h!==null;){var w=h;h=f;for(var B=0;B<i.length;B++)if(w.context===i[B]){h.lanes|=r,w=h.alternate,w!==null&&(w.lanes|=r),Cc(h.return,r,t),l||(M=null);break e}h=w.next}}else if(f.tag===18){if(M=f.return,M===null)throw Error(a(341));M.lanes|=r,h=M.alternate,h!==null&&(h.lanes|=r),Cc(M,r,t),M=null}else f.tag===13&&f.memoizedState!==null&&f.memoizedState.dehydrated===null?(f.lanes|=r,M=f.alternate,M!==null&&(M.lanes|=r),Cc(f.return,r,t),M=f.child,M=M!==null?M.sibling:null):M=f.child;if(M!==null)M.return=f;else for(M=f;M!==null;){if(M===t){M=null;break}if(f=M.sibling,f!==null){f.return=M.return,M=f;break}M=M.return}f=M}}function As(t,i,r,l){t=null;for(var f=i,h=!1;f!==null;){if(!h){if((f.flags&524288)!==0)h=!0;else if((f.flags&262144)!==0)break}if(f.tag===10){var M=f.alternate;if(M===null)throw Error(a(387));if(M=M.memoizedProps,M!==null){var w=f.type;Ai(f.pendingProps.value,M.value)||(t!==null?t.push(w):t=[w])}}else if(f===At.current){if(M=f.alternate,M===null)throw Error(a(387));M.memoizedState.memoizedState!==f.memoizedState.memoizedState&&(t!==null?t.push(Zo):t=[Zo])}f=f.return}return t!==null&&mh(i,t,r,l),i.flags|=262144,t!==null}function wc(t){for(t=t.firstContext;t!==null;){if(!Ai(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Rs(t){bs=t,$a=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function qn(t){return wg(bs,t)}function Nc(t,i){return bs===null&&Rs(t),wg(t,i)}function wg(t,i){var r=i._currentValue;if(i={context:i,memoizedValue:r,next:null},$a===null){if(t===null)throw Error(a(308));$a=i,t.dependencies={lanes:0,firstContext:i},t.flags|=524288}else $a=$a.next=i;return r}var lb=typeof AbortController<"u"?AbortController:function(){var t=[],i=this.signal={aborted:!1,addEventListener:function(r,l){t.push(l)}};this.abort=function(){i.aborted=!0,t.forEach(function(r){return r()})}},ub=o.unstable_scheduleCallback,cb=o.unstable_NormalPriority,An={$$typeof:ee,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function _h(){return{controller:new lb,data:new Map,refCount:0}}function Zl(t){t.refCount--,t.refCount===0&&ub(cb,function(){t.controller.abort()})}function Ng(t,i){if((t.pendingLanes&4194048)!==0){var r=t.transitionTypes;for(r===null&&(r=t.transitionTypes=[]),t=0;t<i.length;t++){var l=i[t];r.indexOf(l)===-1&&r.push(l)}}}var Kl=null;function fb(t){var i=t.transitionTypes;return t.transitionTypes=null,i}var Ql=null,gh=0,Cs=0,bo=null;function db(t,i){if(Ql===null){var r=Ql=[];gh=0,Cs=Up(),bo={status:"pending",value:void 0,then:function(l){r.push(l)}}}return gh++,i.then(Dg,Dg),i}function Dg(){if(--gh===0&&(Kl=null,Ql!==null)){bo!==null&&(bo.status="fulfilled");var t=Ql;Ql=null,Cs=0,bo=null;for(var i=0;i<t.length;i++)(0,t[i])()}}function hb(t,i){var r=[],l={status:"pending",value:null,reason:null,then:function(f){r.push(f)}};return t.then(function(){l.status="fulfilled",l.value=i;for(var f=0;f<r.length;f++)(0,r[f])(i)},function(f){for(l.status="rejected",l.reason=f,f=0;f<r.length;f++)(0,r[f])(void 0)}),l}var Lg=be.S;be.S=function(t,i){if(Tx=de(),typeof i=="object"&&i!==null&&typeof i.then=="function"&&db(t,i),Kl!==null)for(var r=ko;r!==null;)Ng(r,Kl),r=r.next;if(r=t.types,r!==null){for(var l=ko;l!==null;)Ng(l,r),l=l.next;if(Cs!==0){l=Kl,l===null&&(l=Kl=[]);for(var f=0;f<r.length;f++){var h=r[f];l.indexOf(h)===-1&&l.push(h)}}}Lg!==null&&Lg(t,i)};var ws=Ht(null);function vh(){var t=ws.current;return t!==null?t:nn.pooledCache}function Dc(t,i){i===null?st(ws,ws.current):st(ws,i.pool)}function Ug(){var t=vh();return t===null?null:{parent:An._currentValue,pool:t}}var Ao=Error(a(460)),xh=Error(a(474)),Lc=Error(a(542)),Uc={then:function(){}};function Og(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Pg(t,i,r){switch(r=t[r],r===void 0?t.push(i):r!==i&&(i.then(ya,ya),i=r),i.status){case"fulfilled":return i.value;case"rejected":throw t=i.reason,Fg(t),t===void 0&&!("reason"in i)?Error(a(600)):t;default:if(typeof i.status=="string")i.then(ya,ya);else{if(t=nn,t!==null&&100<t.shellSuspendCounter)throw Error(a(482));t=i,t.status="pending",t.then(function(l){if(i.status==="pending"){var f=i;f.status="fulfilled",f.value=l}},function(l){if(i.status==="pending"){var f=i;f.status="rejected",f.reason=l}})}switch(i.status){case"fulfilled":return i.value;case"rejected":throw t=i.reason,Fg(t),t}throw Ds=i,Ao}}function Ns(t){try{var i=t._init;return i(t._payload)}catch(r){throw r!==null&&typeof r=="object"&&typeof r.then=="function"?(Ds=r,Ao):r}}var Ds=null;function Ig(){if(Ds===null)throw Error(a(459));var t=Ds;return Ds=null,t}function Fg(t){if(t===Ao||t===Lc)throw Error(a(483))}var Ro=null,Jl=0;function Oc(t){var i=Jl;return Jl+=1,Ro===null&&(Ro=[]),Pg(Ro,t,i)}function Nr(t,i){i=i.props.ref,t.ref=i!==void 0?i:null}function Pc(t,i){throw i.$$typeof===C?Error(a(525)):(t=Object.prototype.toString.call(i),Error(a(31,t==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":t)))}function zg(t){function i(J,W){if(t){var ne=J.deletions;ne===null?(J.deletions=[W],J.flags|=16):ne.push(W)}}function r(J,W){if(!t)return null;for(;W!==null;)i(J,W),W=W.sibling;return null}function l(J){for(var W=new Map;J!==null;)J.key===null?W.set(J.index,J):W.set(J.key,J),J=J.sibling;return W}function f(J,W){return J=Qa(J,W),J.index=0,J.sibling=null,J}function h(J,W,ne){return J.index=ne,t?(ne=J.alternate,ne!==null?(ne=ne.index,ne<W?(J.flags|=2,W):ne):(J.flags|=134217730,W)):(J.flags|=1048576,W)}function M(J){return t&&J.alternate===null&&(J.flags|=134217730),J}function w(J,W,ne,ge){return W===null||W.tag!==6?(W=uh(ne,J.mode,ge),W.return=J,W):(W=f(W,ne),W.return=J,W)}function B(J,W,ne,ge){var je=ne.type;return je===Y?(J=ue(J,W,ne.props.children,ge,ne.key),Nr(J,ne),J):W!==null&&(W.elementType===je||typeof je=="object"&&je!==null&&je.$$typeof===ce&&Ns(je)===W.type)?(W=f(W,ne.props),Nr(W,ne),W.return=J,W):(W=Tc(ne.type,ne.key,ne.props,null,J.mode,ge),Nr(W,ne),W.return=J,W)}function $(J,W,ne,ge){return W===null||W.tag!==4||W.stateNode.containerInfo!==ne.containerInfo||W.stateNode.implementation!==ne.implementation?(W=ch(ne,J.mode,ge),W.return=J,W):(W=f(W,ne.children||[]),W.return=J,W)}function ue(J,W,ne,ge,je){return W===null||W.tag!==7?(W=Es(ne,J.mode,ge,je),W.return=J,W):(W=f(W,ne),W.return=J,W)}function xe(J,W,ne){if(typeof W=="string"&&W!==""||typeof W=="number"||typeof W=="bigint")return W=uh(""+W,J.mode,ne),W.return=J,W;if(typeof W=="object"&&W!==null){switch(W.$$typeof){case H:return ne=Tc(W.type,W.key,W.props,null,J.mode,ne),Nr(ne,W),ne.return=J,ne;case z:return W=ch(W,J.mode,ne),W.return=J,W;case ce:return W=Ns(W),xe(J,W,ne)}if($e(W)||Ee(W))return W=Es(W,J.mode,ne,null),W.return=J,W;if(typeof W.then=="function")return xe(J,Oc(W),ne);if(W.$$typeof===ee)return xe(J,Nc(J,W),ne);Pc(J,W)}return null}function Z(J,W,ne,ge){var je=W!==null?W.key:null;if(typeof ne=="string"&&ne!==""||typeof ne=="number"||typeof ne=="bigint")return je!==null?null:w(J,W,""+ne,ge);if(typeof ne=="object"&&ne!==null){switch(ne.$$typeof){case H:return ne.key===je?B(J,W,ne,ge):null;case z:return ne.key===je?$(J,W,ne,ge):null;case ce:return ne=Ns(ne),Z(J,W,ne,ge)}if($e(ne)||Ee(ne))return je!==null?null:ue(J,W,ne,ge,null);if(typeof ne.then=="function")return Z(J,W,Oc(ne),ge);if(ne.$$typeof===ee)return Z(J,W,Nc(J,ne),ge);Pc(J,ne)}return null}function oe(J,W,ne,ge,je){if(typeof ge=="string"&&ge!==""||typeof ge=="number"||typeof ge=="bigint")return J=J.get(ne)||null,w(W,J,""+ge,je);if(typeof ge=="object"&&ge!==null){switch(ge.$$typeof){case H:return J=J.get(ge.key===null?ne:ge.key)||null,B(W,J,ge,je);case z:return J=J.get(ge.key===null?ne:ge.key)||null,$(W,J,ge,je);case ce:return ge=Ns(ge),oe(J,W,ne,ge,je)}if($e(ge)||Ee(ge))return J=J.get(ne)||null,ue(W,J,ge,je,null);if(typeof ge.then=="function")return oe(J,W,ne,Oc(ge),je);if(ge.$$typeof===ee)return oe(J,W,ne,Nc(W,ge),je);Pc(W,ge)}return null}function Ve(J,W,ne,ge){for(var je=null,Lt=null,it=W,ut=W=0,wn=null;it!==null&&ut<ne.length;ut++){it.index>ut?(wn=it,it=null):wn=it.sibling;var Bt=Z(J,it,ne[ut],ge);if(Bt===null){it===null&&(it=wn);break}t&&it&&Bt.alternate===null&&i(J,it),W=h(Bt,W,ut),Lt===null?je=Bt:Lt.sibling=Bt,Lt=Bt,it=wn}if(ut===ne.length)return r(J,it),bt&&Ja(J,ut),je;if(it===null){for(;ut<ne.length;ut++)it=xe(J,ne[ut],ge),it!==null&&(W=h(it,W,ut),Lt===null?je=it:Lt.sibling=it,Lt=it);return bt&&Ja(J,ut),je}for(it=l(it);ut<ne.length;ut++)wn=oe(it,J,ut,ne[ut],ge),wn!==null&&(t&&(Bt=wn.alternate,Bt!==null&&it.delete(Bt.key===null?ut:Bt.key)),W=h(wn,W,ut),Lt===null?je=wn:Lt.sibling=wn,Lt=wn);return t&&it.forEach(function(Zr){return i(J,Zr)}),bt&&Ja(J,ut),je}function Je(J,W,ne,ge){if(ne==null)throw Error(a(151));for(var je=null,Lt=null,it=W,ut=W=0,wn=null,Bt=ne.next();it!==null&&!Bt.done;ut++,Bt=ne.next()){it.index>ut?(wn=it,it=null):wn=it.sibling;var Zr=Z(J,it,Bt.value,ge);if(Zr===null){it===null&&(it=wn);break}t&&it&&Zr.alternate===null&&i(J,it),W=h(Zr,W,ut),Lt===null?je=Zr:Lt.sibling=Zr,Lt=Zr,it=wn}if(Bt.done)return r(J,it),bt&&Ja(J,ut),je;if(it===null){for(;!Bt.done;ut++,Bt=ne.next())Bt=xe(J,Bt.value,ge),Bt!==null&&(W=h(Bt,W,ut),Lt===null?je=Bt:Lt.sibling=Bt,Lt=Bt);return bt&&Ja(J,ut),je}for(it=l(it);!Bt.done;ut++,Bt=ne.next())Bt=oe(it,J,ut,Bt.value,ge),Bt!==null&&(t&&(wn=Bt.alternate,wn!==null&&it.delete(wn.key===null?ut:wn.key)),W=h(Bt,W,ut),Lt===null?je=Bt:Lt.sibling=Bt,Lt=Bt);return t&&it.forEach(function(Y1){return i(J,Y1)}),bt&&Ja(J,ut),je}function yt(J,W,ne,ge){if(typeof ne=="object"&&ne!==null&&ne.type===Y&&ne.key===null&&ne.props.ref===void 0&&(ne=ne.props.children),typeof ne=="object"&&ne!==null){switch(ne.$$typeof){case H:e:{for(var je=ne.key;W!==null;){if(W.key===je){if(je=ne.type,je===Y){if(W.tag===7){r(J,W.sibling),ge=f(W,ne.props.children),Nr(ge,ne),ge.return=J,J=ge;break e}}else if(W.elementType===je||typeof je=="object"&&je!==null&&je.$$typeof===ce&&Ns(je)===W.type){r(J,W.sibling),ge=f(W,ne.props),Nr(ge,ne),ge.return=J,J=ge;break e}r(J,W);break}else i(J,W);W=W.sibling}ne.type===Y?(ge=Es(ne.props.children,J.mode,ge,ne.key),Nr(ge,ne),ge.return=J,J=ge):(ge=Tc(ne.type,ne.key,ne.props,null,J.mode,ge),Nr(ge,ne),ge.return=J,J=ge)}return M(J);case z:e:{for(je=ne.key;W!==null;){if(W.key===je)if(W.tag===4&&W.stateNode.containerInfo===ne.containerInfo&&W.stateNode.implementation===ne.implementation){r(J,W.sibling),ge=f(W,ne.children||[]),ge.return=J,J=ge;break e}else{r(J,W);break}else i(J,W);W=W.sibling}ge=ch(ne,J.mode,ge),ge.return=J,J=ge}return M(J);case ce:return ne=Ns(ne),yt(J,W,ne,ge)}if($e(ne))return Ve(J,W,ne,ge);if(Ee(ne)){if(je=Ee(ne),typeof je!="function")throw Error(a(150));return ne=je.call(ne),Je(J,W,ne,ge)}if(typeof ne.then=="function")return yt(J,W,Oc(ne),ge);if(ne.$$typeof===ee)return yt(J,W,Nc(J,ne),ge);Pc(J,ne)}return typeof ne=="string"&&ne!==""||typeof ne=="number"||typeof ne=="bigint"?(ne=""+ne,W!==null&&W.tag===6?(r(J,W.sibling),ge=f(W,ne),ge.return=J,J=ge):(r(J,W),ge=uh(ne,J.mode,ge),ge.return=J,J=ge),M(J)):r(J,W)}return function(J,W,ne,ge){try{Jl=0;var je=yt(J,W,ne,ge);return Ro=null,je}catch(it){if(it===Ao||it===Lc)throw it;var Lt=fi(29,it,null,J.mode);return Lt.lanes=ge,Lt.return=J,Lt}}}var Ls=zg(!0),Bg=zg(!1),Dr=!1;function Sh(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function yh(t,i){t=t.updateQueue,i.updateQueue===t&&(i.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Lr(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ur(t,i,r){var l=t.updateQueue;if(l===null)return null;if(l=l.shared,(Xt&2)!==0){var f=l.pending;return f===null?i.next=i:(i.next=f.next,f.next=i),l.pending=i,i=Ec(t),Mg(t,null,r),i}return Mc(t,l,i,r),Ec(t)}function $l(t,i,r){if(i=i.updateQueue,i!==null&&(i=i.shared,(r&4194048)!==0)){var l=i.lanes;l&=t.pendingLanes,r|=l,i.lanes=r,Pl(t,r)}}function Mh(t,i){var r=t.updateQueue,l=t.alternate;if(l!==null&&(l=l.updateQueue,r===l)){var f=null,h=null;if(r=r.firstBaseUpdate,r!==null){do{var M={lane:r.lane,tag:r.tag,payload:r.payload,callback:null,next:null};h===null?f=h=M:h=h.next=M,r=r.next}while(r!==null);h===null?f=h=i:h=h.next=i}else f=h=i;r={baseState:l.baseState,firstBaseUpdate:f,lastBaseUpdate:h,shared:l.shared,callbacks:l.callbacks},t.updateQueue=r;return}t=r.lastBaseUpdate,t===null?r.firstBaseUpdate=i:t.next=i,r.lastBaseUpdate=i}var Eh=!1;function eu(){if(Eh){var t=bo;if(t!==null)throw t}}function tu(t,i,r,l){Eh=!1;var f=t.updateQueue;Dr=!1;var h=f.firstBaseUpdate,M=f.lastBaseUpdate,w=f.shared.pending;if(w!==null){f.shared.pending=null;var B=w,$=B.next;B.next=null,M===null?h=$:M.next=$,M=B;var ue=t.alternate;ue!==null&&(ue=ue.updateQueue,w=ue.lastBaseUpdate,w!==M&&(w===null?ue.firstBaseUpdate=$:w.next=$,ue.lastBaseUpdate=B))}if(h!==null){var xe=f.baseState;M=0,ue=$=B=null,w=h;do{var Z=w.lane&-536870913,oe=Z!==w.lane;if(oe?(Dt&Z)===Z:(l&Z)===Z){Z!==0&&Z===Cs&&(Eh=!0),ue!==null&&(ue=ue.next={lane:0,tag:w.tag,payload:w.payload,callback:null,next:null});e:{var Ve=t,Je=w;Z=i;var yt=r;switch(Je.tag){case 1:if(Ve=Je.payload,typeof Ve=="function"){xe=Ve.call(yt,xe,Z);break e}xe=Ve;break e;case 3:Ve.flags=Ve.flags&-65537|128;case 0:if(Ve=Je.payload,Z=typeof Ve=="function"?Ve.call(yt,xe,Z):Ve,Z==null)break e;xe=b({},xe,Z);break e;case 2:Dr=!0}}Z=w.callback,Z!==null&&(t.flags|=64,oe&&(t.flags|=8192),oe=f.callbacks,oe===null?f.callbacks=[Z]:oe.push(Z))}else oe={lane:Z,tag:w.tag,payload:w.payload,callback:w.callback,next:null},ue===null?($=ue=oe,B=xe):ue=ue.next=oe,M|=Z;if(w=w.next,w===null){if(w=f.shared.pending,w===null)break;oe=w,w=oe.next,oe.next=null,f.lastBaseUpdate=oe,f.shared.pending=null}}while(!0);ue===null&&(B=xe),f.baseState=B,f.firstBaseUpdate=$,f.lastBaseUpdate=ue,h===null&&(f.shared.lanes=0),Hr|=M,t.lanes=M,t.memoizedState=xe}}function Hg(t,i){if(typeof t!="function")throw Error(a(191,t));t.call(i)}function Gg(t,i){var r=t.callbacks;if(r!==null)for(t.callbacks=null,t=0;t<r.length;t++)Hg(r[t],i)}var Or=Ht(null),Ic=Ht(0);function Vg(t,i){t=rr,st(Ic,t),st(Or,i),rr=t|i.baseLanes}function Th(){st(Ic,rr),st(Or,Or.current)}function bh(){rr=Ic.current,Ft(Or),Ft(Ic)}var Wn=Ht(null),$n=null;function Pr(t){var i=t.alternate;st(Yn,Yn.current&1),st(Wn,t),$n===null&&(i===null||Or.current!==null||i.memoizedState!==null)&&($n=t)}function Ah(t){st(Yn,Yn.current),st(Wn,t),$n===null&&($n=t)}function kg(t){t.tag===22?(st(Yn,Yn.current),st(Wn,t),$n===null&&($n=t)):Ir()}function Ir(){st(Yn,Yn.current),st(Wn,Wn.current)}function Ri(t){Ft(Wn),$n===t&&($n=null),Ft(Yn)}var Yn=Ht(0);function nu(t,i){st(Wn,Wn.current),st(Yn,i)}function Rh(t){Ft(Yn),Ft(Wn),$n===t&&($n=null)}function Fc(t){for(var i=t;i!==null;){if(i.tag===13){var r=i.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||Zp(r)||Kp(r)))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!=="independent"){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var tr=0,St=null,en=null,Rn=null,zc=!1,Co=!1,Us=!1,Bc=0,iu=0,wo=null,pb=0;function Sn(){throw Error(a(321))}function Ch(t,i){if(i===null)return!1;for(var r=0;r<i.length&&r<t.length;r++)if(!Ai(t[r],i[r]))return!1;return!0}function wh(t,i,r,l,f,h){return tr=h,St=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,be.H=t===null||t.memoizedState===null?Av:Rv,Us=!1,h=r(l,f),Us=!1,Co&&(h=qg(i,r,l,f)),Xg(t),h}function Xg(t){be.H=Wc;var i=en!==null&&en.next!==null;if(tr=0,Rn=en=St=null,zc=!1,iu=0,wo=null,i)throw Error(a(300));t===null||Cn||(t=t.dependencies,t!==null&&wc(t)&&(Cn=!0))}function qg(t,i,r,l){St=t;var f=0;do{if(Co&&(wo=null),iu=0,Co=!1,25<=f)throw Error(a(301));if(f+=1,Rn=en=null,t.updateQueue!=null){var h=t.updateQueue;h.lastEffect=null,h.events=null,h.stores=null,h.memoCache!=null&&(h.memoCache.index=0)}be.H=Mb,h=i(r,l)}while(Co);return h}function mb(){var t=be.H,i=t.useState()[0];return i=typeof i.then=="function"?au(i):i,t=t.useState()[0],(en!==null?en.memoizedState:null)!==t&&(St.flags|=1024),i}function Nh(){var t=Bc!==0;return Bc=0,t}function Dh(t,i,r){i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~r}function Lh(t){if(zc){for(t=t.memoizedState;t!==null;){var i=t.queue;i!==null&&(i.pending=null),t=t.next}zc=!1}tr=0,Rn=en=St=null,Co=!1,iu=Bc=0,wo=null}function ri(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Rn===null?St.memoizedState=Rn=t:Rn=Rn.next=t,Rn}function En(){if(en===null){var t=St.alternate;t=t!==null?t.memoizedState:null}else t=en.next;var i=Rn===null?St.memoizedState:Rn.next;if(i!==null)Rn=i,en=t;else{if(t===null)throw St.alternate===null?Error(a(467)):Error(a(310));en=t,t={memoizedState:en.memoizedState,baseState:en.baseState,baseQueue:en.baseQueue,queue:en.queue,next:null},Rn===null?St.memoizedState=Rn=t:Rn=Rn.next=t}return Rn}function Hc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function au(t){var i=iu;return iu+=1,wo===null&&(wo=[]),t=Pg(wo,t,i),i=St,(Rn===null?i.memoizedState:Rn.next)===null&&(i=i.alternate,be.H=i===null||i.memoizedState===null?Av:Rv),t}function Gc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return au(t);if(t.$$typeof===K)return;if(t.$$typeof===ee)return qn(t)}throw Error(a(438,String(t)))}function Uh(t){var i=null,r=St.updateQueue;if(r!==null&&(i=r.memoCache),i==null){var l=St.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(i={data:l.data.map(function(f){return f.slice()}),index:0})))}if(i==null&&(i={data:[],index:0}),r===null&&(r=Hc(),St.updateQueue=r),r.memoCache=i,r=i.data[i.index],r===void 0)for(r=i.data[i.index]=Array(t),l=0;l<t;l++)r[l]=tt;return i.index++,r}function nr(t,i){return typeof i=="function"?i(t):i}function Vc(t){var i=En();return Oh(i,en,t)}function Oh(t,i,r){var l=t.queue;if(l===null)throw Error(a(311));l.lastRenderedReducer=r;var f=t.baseQueue,h=l.pending;if(h!==null){if(f!==null){var M=f.next;f.next=h.next,h.next=M}i.baseQueue=f=h,l.pending=null}if(h=t.baseState,f===null)t.memoizedState=h;else{i=f.next;var w=M=null,B=null,$=i,ue=!1;do{var xe=$.lane&-536870913;if(xe!==$.lane?(Dt&xe)===xe:(tr&xe)===xe){var Z=$.revertLane;if(Z===0)B!==null&&(B=B.next={lane:0,revertLane:0,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null}),xe===Cs&&(ue=!0);else if((tr&Z)===Z){$=$.next,Z===Cs&&(ue=!0);continue}else xe={lane:0,revertLane:$.revertLane,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},B===null?(w=B=xe,M=h):B=B.next=xe,St.lanes|=Z,Hr|=Z;xe=$.action,Us&&r(h,xe),h=$.hasEagerState?$.eagerState:r(h,xe)}else Z={lane:xe,revertLane:$.revertLane,gesture:$.gesture,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},B===null?(w=B=Z,M=h):B=B.next=Z,St.lanes|=xe,Hr|=xe;$=$.next}while($!==null&&$!==i);if(B===null?M=h:B.next=w,!Ai(h,t.memoizedState)&&(Cn=!0,ue&&(r=bo,r!==null)))throw r;t.memoizedState=h,t.baseState=M,t.baseQueue=B,l.lastRenderedState=h}return f===null&&(l.lanes=0),[t.memoizedState,l.dispatch]}function Ph(t){var i=En(),r=i.queue;if(r===null)throw Error(a(311));r.lastRenderedReducer=t;var l=r.dispatch,f=r.pending,h=i.memoizedState;if(f!==null){r.pending=null;var M=f=f.next;do h=t(h,M.action),M=M.next;while(M!==f);Ai(h,i.memoizedState)||(Cn=!0),i.memoizedState=h,i.baseQueue===null&&(i.baseState=h),r.lastRenderedState=h}return[h,l]}function Wg(t,i,r){var l=St,f=En(),h=bt;if(h){if(r===void 0)throw Error(a(407));r=r()}else r=i();var M=!Ai((en||f).memoizedState,r);if(M&&(f.memoizedState=r,Cn=!0),f=f.queue,zh(Zg.bind(null,l,f,t),[t]),t=f.getSnapshot!==i||M||Rn!==null&&(Rn.memoizedState.tag&1)!==0,No(t?9:8,{destroy:void 0},jg.bind(null,l,f,r,i),null),t){if(l.flags|=2048,nn===null)throw Error(a(349));h||(tr&127)!==0||Yg(l,i,r)}return r}function Yg(t,i,r){t.flags|=16384,t={getSnapshot:i,value:r},i=St.updateQueue,i===null?(i=Hc(),St.updateQueue=i,i.stores=[t]):(r=i.stores,r===null?i.stores=[t]:r.push(t))}function jg(t,i,r,l){i.value=r,i.getSnapshot=l,Kg(i)&&Qg(t)}function Zg(t,i,r){return r(function(){Kg(i)&&Qg(t)})}function Kg(t){var i=t.getSnapshot;t=t.value;try{var r=i();return!Ai(t,r)}catch{return!0}}function Qg(t){var i=Ms(t,2);i!==null&&mi(i,t,2)}function Ih(t){var i=ri();if(typeof t=="function"){var r=t;if(t=r(),Us){Ae(!0);try{r()}finally{Ae(!1)}}}return i.memoizedState=i.baseState=t,i.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:nr,lastRenderedState:t},i}function Jg(t,i,r,l){return t.baseState=r,Oh(t,en,typeof l=="function"?l:nr)}function _b(t,i,r,l,f){if(qc(t))throw Error(a(485));if(t=i.action,t!==null){var h={payload:f,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(M){h.listeners.push(M)}};be.T!==null?r(!0):h.isTransition=!1,l(h),r=i.pending,r===null?(h.next=i.pending=h,$g(i,h)):(h.next=r.next,i.pending=r.next=h)}}function $g(t,i){var r=i.action,l=i.payload,f=t.state;if(i.isTransition){var h=be.T,M={};M.types=h!==null?h.types:null,be.T=M;try{var w=r(f,l),B=be.S;B!==null&&B(M,w),ev(t,i,w)}catch($){Fh(t,i,$)}finally{h!==null&&M.types!==null&&(h.types=M.types),be.T=h}}else try{h=r(f,l),ev(t,i,h)}catch($){Fh(t,i,$)}}function ev(t,i,r){r!==null&&typeof r=="object"&&typeof r.then=="function"?r.then(function(l){tv(t,i,l)},function(l){return Fh(t,i,l)}):tv(t,i,r)}function tv(t,i,r){i.status="fulfilled",i.value=r,nv(i),t.state=r,i=t.pending,i!==null&&(r=i.next,r===i?t.pending=null:(r=r.next,i.next=r,$g(t,r)))}function Fh(t,i,r){var l=t.pending;if(t.pending=null,l!==null){l=l.next;do i.status="rejected",i.reason=r,nv(i),i=i.next;while(i!==l)}t.action=null}function nv(t){t=t.listeners;for(var i=0;i<t.length;i++)(0,t[i])()}function iv(t,i){return i}function av(t,i){if(bt){var r=nn.formState;if(r!==null){e:{var l=St;if(bt){if(on){t:{for(var f=on,h=Qi;f.nodeType!==8;){if(!h){f=null;break t}if(f=$i(f.nextSibling),f===null){f=null;break t}}h=f.data,f=h==="F!"||h==="F"?f:null}if(f){on=$i(f.nextSibling),l=f.data==="F!";break e}}Cr(l)}l=!1}l&&(i=r[0])}}return r=ri(),r.memoizedState=r.baseState=i,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:iv,lastRenderedState:i},r.queue=l,r=Ev.bind(null,St,l),l.dispatch=r,l=Ih(!1),h=kh.bind(null,St,!1,l.queue),l=ri(),f={state:i,dispatch:null,action:t,pending:null},l.queue=f,r=_b.bind(null,St,f,h,r),f.dispatch=r,l.memoizedState=t,[i,r,!1]}function rv(t){var i=En();return sv(i,en,t)}function sv(t,i,r){if(i=Oh(t,i,iv)[0],t=Vc(nr)[0],typeof i=="object"&&i!==null&&typeof i.then=="function")try{var l=au(i)}catch(M){throw M===Ao?Lc:M}else l=i;i=En();var f=i.queue,h=f.dispatch;return r!==i.memoizedState&&(St.flags|=2048,No(9,{destroy:void 0},gb.bind(null,f,r),null)),[l,h,t]}function gb(t,i){t.action=i}function ov(t){var i=En(),r=en;if(r!==null)return sv(i,r,t);En(),i=i.memoizedState,r=En();var l=r.queue.dispatch;return r.memoizedState=t,[i,l,!1]}function No(t,i,r,l){return t={tag:t,create:r,deps:l,inst:i,next:null},i=St.updateQueue,i===null&&(i=Hc(),St.updateQueue=i),r=i.lastEffect,r===null?i.lastEffect=t.next=t:(l=r.next,r.next=t,t.next=l,i.lastEffect=t),t}function lv(){return En().memoizedState}function kc(t,i,r,l){var f=ri();St.flags|=t,f.memoizedState=No(1|i,{destroy:void 0},r,l===void 0?null:l)}function Xc(t,i,r,l){var f=En();l=l===void 0?null:l;var h=f.memoizedState.inst;en!==null&&l!==null&&Ch(l,en.memoizedState.deps)?f.memoizedState=No(i,h,r,l):(St.flags|=t,f.memoizedState=No(1|i,h,r,l))}function uv(t,i){kc(8390656,8,t,i)}function zh(t,i){Xc(2048,8,t,i)}function vb(t){St.flags|=4;var i=St.updateQueue;if(i===null)i=Hc(),St.updateQueue=i,i.events=[t];else{var r=i.events;r===null?i.events=[t]:r.push(t)}}function cv(t){var i=En().memoizedState;return vb({ref:i,nextImpl:t}),function(){if((Xt&2)!==0)throw Error(a(440));return i.impl.apply(void 0,arguments)}}function fv(t,i){return Xc(4,2,t,i)}function dv(t,i){return Xc(4,4,t,i)}function hv(t,i){if(typeof i=="function"){t=t();var r=i(t);return function(){typeof r=="function"?r():i(null)}}if(i!=null)return t=t(),i.current=t,function(){i.current=null}}function pv(t,i,r){r=r!=null?r.concat([t]):null,Xc(4,4,hv.bind(null,i,t),r)}function Bh(){}function mv(t,i){var r=En();i=i===void 0?null:i;var l=r.memoizedState;return i!==null&&Ch(i,l[1])?l[0]:(r.memoizedState=[t,i],t)}function _v(t,i){var r=En();i=i===void 0?null:i;var l=r.memoizedState;if(i!==null&&Ch(i,l[1]))return l[0];if(l=t(),Us){Ae(!0);try{t()}finally{Ae(!1)}}return r.memoizedState=[l,i],l}function Hh(t,i,r){return r===void 0||(tr&1073741824)!==0&&(Dt&261930)===0?t.memoizedState=i:(t.memoizedState=r,t=Ax(),St.lanes|=t,Hr|=t,r)}function gv(t,i,r,l){return Ai(r,i)?r:Or.current!==null?(t=Hh(t,r,l),Ai(t,i)||(Cn=!0),t):(tr&106)===0||(tr&1073741824)!==0&&(Dt&261930)===0?(Cn=!0,t.memoizedState=r):(t=Ax(),St.lanes|=t,Hr|=t,i)}function vv(t,i,r,l,f){var h=ke.p;ke.p=h!==0&&8>h?h:8;var M=be.T,w={};w.types=M!==null?M.types:null,be.T=w,kh(t,!1,i,r);try{var B=f(),$=be.S;if($!==null&&$(w,B),B!==null&&typeof B=="object"&&typeof B.then=="function"){var ue=hb(B,l);ru(t,i,ue,Di(t))}else ru(t,i,l,Di(t))}catch(xe){ru(t,i,{then:function(){},status:"rejected",reason:xe},Di())}finally{ke.p=h,M!==null&&w.types!==null&&(M.types=w.types),be.T=M}}function xb(){}function Gh(t,i,r,l){if(t.tag!==5)throw Error(a(476));var f=xv(t).queue;vv(t,f,i,Mt,r===null?xb:function(){return Sv(t),r(l)})}function xv(t){var i=t.memoizedState;if(i!==null)return i;i={memoizedState:Mt,baseState:Mt,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:nr,lastRenderedState:Mt},next:null};var r={};return i.next={memoizedState:r,baseState:r,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:nr,lastRenderedState:r},next:null},t.memoizedState=i,t=t.alternate,t!==null&&(t.memoizedState=i),i}function Sv(t){var i=xv(t);i.next===null&&(i=t.alternate.memoizedState),ru(t,i.next.queue,{},Di())}function Vh(){return qn(Zo)}function yv(){return En().memoizedState}function Mv(){return En().memoizedState}function Sb(t){for(var i=t.return;i!==null;){switch(i.tag){case 24:case 3:var r=Di();t=Lr(r);var l=Ur(i,t,r);l!==null&&(mi(l,i,r),$l(l,i,r)),i={cache:_h()},t.payload=i;return}i=i.return}}function yb(t,i,r){var l=Di();r={lane:l,revertLane:0,gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},qc(t)?Tv(i,r):(r=oh(t,i,r,l),r!==null&&(mi(r,t,l),bv(r,i,l)))}function Ev(t,i,r){var l=Di();ru(t,i,r,l)}function ru(t,i,r,l){var f={lane:l,revertLane:0,gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null};if(qc(t))Tv(i,f);else{var h=t.alternate;if(t.lanes===0&&(h===null||h.lanes===0)&&(h=i.lastRenderedReducer,h!==null))try{var M=i.lastRenderedState,w=h(M,r);if(f.hasEagerState=!0,f.eagerState=w,Ai(w,M))return Mc(t,i,f,0),nn===null&&yc(),!1}catch{}if(r=oh(t,i,f,l),r!==null)return mi(r,t,l),bv(r,i,l),!0}return!1}function kh(t,i,r,l){if(l={lane:2,revertLane:Up(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},qc(t)){if(i)throw Error(a(479))}else i=oh(t,r,l,2),i!==null&&mi(i,t,2)}function qc(t){var i=t.alternate;return t===St||i!==null&&i===St}function Tv(t,i){Co=zc=!0;var r=t.pending;r===null?i.next=i:(i.next=r.next,r.next=i),t.pending=i}function bv(t,i,r){if((r&4194048)!==0){var l=i.lanes;l&=t.pendingLanes,r|=l,i.lanes=r,Pl(t,r)}}var Wc={readContext:qn,use:Gc,useCallback:Sn,useContext:Sn,useEffect:Sn,useImperativeHandle:Sn,useLayoutEffect:Sn,useInsertionEffect:Sn,useMemo:Sn,useReducer:Sn,useRef:Sn,useState:Sn,useDebugValue:Sn,useDeferredValue:Sn,useTransition:Sn,useSyncExternalStore:Sn,useId:Sn,useHostTransitionStatus:Sn,useFormState:Sn,useActionState:Sn,useOptimistic:Sn,useMemoCache:Sn,useCacheRefresh:Sn,useEffectEvent:Sn},Av={readContext:qn,use:Gc,useCallback:function(t,i){return ri().memoizedState=[t,i===void 0?null:i],t},useContext:qn,useEffect:uv,useImperativeHandle:function(t,i,r){r=r!=null?r.concat([t]):null,kc(4194308,4,hv.bind(null,i,t),r)},useLayoutEffect:function(t,i){return kc(4194308,4,t,i)},useInsertionEffect:function(t,i){kc(4,2,t,i)},useMemo:function(t,i){var r=ri();i=i===void 0?null:i;var l=t();if(Us){Ae(!0);try{t()}finally{Ae(!1)}}return r.memoizedState=[l,i],l},useReducer:function(t,i,r){var l=ri();if(r!==void 0){var f=r(i);if(Us){Ae(!0);try{r(i)}finally{Ae(!1)}}}else f=i;return l.memoizedState=l.baseState=f,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:f},l.queue=t,t=t.dispatch=yb.bind(null,St,t),[l.memoizedState,t]},useRef:function(t){var i=ri();return t={current:t},i.memoizedState=t},useState:function(t){t=Ih(t);var i=t.queue,r=Ev.bind(null,St,i);return i.dispatch=r,[t.memoizedState,r]},useDebugValue:Bh,useDeferredValue:function(t,i){var r=ri();return Hh(r,t,i)},useTransition:function(){var t=Ih(!1);return t=vv.bind(null,St,t.queue,!0,!1),ri().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,i,r){var l=St,f=ri();if(bt){if(r===void 0)throw Error(a(407));r=r()}else{if(r=i(),nn===null)throw Error(a(349));(Dt&127)!==0||Yg(l,i,r)}f.memoizedState=r;var h={value:r,getSnapshot:i};return f.queue=h,uv(Zg.bind(null,l,h,t),[t]),l.flags|=2048,No(9,{destroy:void 0},jg.bind(null,l,h,r,i),null),r},useId:function(){var t=ri(),i=nn.identifierPrefix;if(bt){var r=Ea,l=Ma;r=(l&~(1<<32-Ye(l)-1)).toString(32)+r,i="_"+i+"R_"+r,r=Bc++,0<r&&(i+="H"+r.toString(32)),i+="_"}else r=pb++,i="_"+i+"r_"+r.toString(32)+"_";return t.memoizedState=i},useHostTransitionStatus:Vh,useFormState:av,useActionState:av,useOptimistic:function(t){var i=ri();i.memoizedState=i.baseState=t;var r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return i.queue=r,i=kh.bind(null,St,!0,r),r.dispatch=i,[t,i]},useMemoCache:Uh,useCacheRefresh:function(){return ri().memoizedState=Sb.bind(null,St)},useEffectEvent:function(t){var i=ri(),r={impl:t};return i.memoizedState=r,function(){if((Xt&2)!==0)throw Error(a(440));return r.impl.apply(void 0,arguments)}}},Rv={readContext:qn,use:Gc,useCallback:mv,useContext:qn,useEffect:zh,useImperativeHandle:pv,useInsertionEffect:fv,useLayoutEffect:dv,useMemo:_v,useReducer:Vc,useRef:lv,useState:function(){return Vc(nr)},useDebugValue:Bh,useDeferredValue:function(t,i){var r=En();return gv(r,en.memoizedState,t,i)},useTransition:function(){var t=Vc(nr)[0],i=En().memoizedState;return[typeof t=="boolean"?t:au(t),i]},useSyncExternalStore:Wg,useId:yv,useHostTransitionStatus:Vh,useFormState:rv,useActionState:rv,useOptimistic:function(t,i){var r=En();return Jg(r,en,t,i)},useMemoCache:Uh,useCacheRefresh:Mv,useEffectEvent:cv},Mb={readContext:qn,use:Gc,useCallback:mv,useContext:qn,useEffect:zh,useImperativeHandle:pv,useInsertionEffect:fv,useLayoutEffect:dv,useMemo:_v,useReducer:Ph,useRef:lv,useState:function(){return Ph(nr)},useDebugValue:Bh,useDeferredValue:function(t,i){var r=En();return en===null?Hh(r,t,i):gv(r,en.memoizedState,t,i)},useTransition:function(){var t=Ph(nr)[0],i=En().memoizedState;return[typeof t=="boolean"?t:au(t),i]},useSyncExternalStore:Wg,useId:yv,useHostTransitionStatus:Vh,useFormState:ov,useActionState:ov,useOptimistic:function(t,i){var r=En();return en!==null?Jg(r,en,t,i):(r.baseState=t,[t,r.queue.dispatch])},useMemoCache:Uh,useCacheRefresh:Mv,useEffectEvent:cv};function Xh(t,i,r,l){i=t.memoizedState,r=r(l,i),r=r==null?i:b({},i,r),t.memoizedState=r,t.lanes===0&&(t.updateQueue.baseState=r)}var qh={enqueueSetState:function(t,i,r){t=t._reactInternals;var l=Di(),f=Lr(l);f.payload=i,r!=null&&(f.callback=r),i=Ur(t,f,l),i!==null&&(mi(i,t,l),$l(i,t,l))},enqueueReplaceState:function(t,i,r){t=t._reactInternals;var l=Di(),f=Lr(l);f.tag=1,f.payload=i,r!=null&&(f.callback=r),i=Ur(t,f,l),i!==null&&(mi(i,t,l),$l(i,t,l))},enqueueForceUpdate:function(t,i){t=t._reactInternals;var r=Di(),l=Lr(r);l.tag=2,i!=null&&(l.callback=i),i=Ur(t,l,r),i!==null&&(mi(i,t,r),$l(i,t,r))}};function Cv(t,i,r,l,f,h,M){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(l,h,M):i.prototype&&i.prototype.isPureReactComponent?!ql(r,l)||!ql(f,h):!0}function wv(t,i,r,l){t=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(r,l),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(r,l),i.state!==t&&qh.enqueueReplaceState(i,i.state,null)}function Os(t,i){var r=i;if("ref"in i){r={};for(var l in i)l!=="ref"&&(r[l]=i[l])}if(t=t.defaultProps){r===i&&(r=b({},r));for(var f in t)r[f]===void 0&&(r[f]=t[f])}return r}function Nv(t){Sc(t)}function Dv(t){console.error(t)}function Lv(t){Sc(t)}function Yc(t,i){try{var r=t.onUncaughtError;r(i.value,{componentStack:i.stack})}catch(l){setTimeout(function(){throw l})}}function Uv(t,i,r){try{var l=t.onCaughtError;l(r.value,{componentStack:r.stack,errorBoundary:i.tag===1?i.stateNode:null})}catch(f){setTimeout(function(){throw f})}}function Wh(t,i,r){return r=Lr(r),r.tag=3,r.payload={element:null},r.callback=function(){Yc(t,i)},r}function Ov(t){return t=Lr(t),t.tag=3,t}function Pv(t,i,r,l){var f=r.type.getDerivedStateFromError;if(typeof f=="function"){var h=l.value;t.payload=function(){return f(h)},t.callback=function(){Uv(i,r,l)}}var M=r.stateNode;M!==null&&typeof M.componentDidCatch=="function"&&(t.callback=function(){Uv(i,r,l),typeof f!="function"&&(Gr===null?Gr=new Set([this]):Gr.add(this));var w=l.stack;this.componentDidCatch(l.value,{componentStack:w!==null?w:""})})}function Eb(t,i,r,l,f){if(r.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(i=r.alternate,i!==null&&As(i,r,f,!0),r=Wn.current,r!==null){switch(r.tag){case 31:case 13:case 19:return $n===null?mf():r.alternate===null&&yn===0&&(yn=3),r.flags&=-257,r.flags|=65536,r.lanes=f,l===Uc?r.flags|=16384:(i=r.updateQueue,i===null?r.updateQueue=new Set([l]):i.add(l),Np(t,l,f)),!1;case 22:return r.flags|=65536,l===Uc?r.flags|=16384:(i=r.updateQueue,i===null?(i={transitions:null,markerInstances:null,retryQueue:new Set([l])},r.updateQueue=i):(r=i.retryQueue,r===null?i.retryQueue=new Set([l]):r.add(l)),Np(t,l,f)),!1}throw Error(a(435,r.tag))}return Np(t,l,f),mf(),!1}if(bt)return i=Wn.current,i!==null?((i.flags&65536)===0&&(i.flags|=256),i.flags|=65536,i.lanes=f,l!==dh&&(t=Error(a(422),{cause:l}),jl(ji(t,r)))):(l!==dh&&(i=Error(a(423),{cause:l}),jl(ji(i,r))),t=t.current.alternate,t.flags|=65536,f&=-f,t.lanes|=f,l=ji(l,r),f=Wh(t.stateNode,l,f),Mh(t,f),yn!==4&&(yn=2)),!1;var h=Error(a(520),{cause:l});if(h=ji(h,r),hu===null?hu=[h]:hu.push(h),yn!==4&&(yn=2),i===null)return!0;l=ji(l,r),r=i;do{switch(r.tag){case 3:return r.flags|=65536,t=f&-f,r.lanes|=t,t=Wh(r.stateNode,l,t),Mh(r,t),!1;case 1:if(i=r.type,h=r.stateNode,(r.flags&128)===0&&(typeof i.getDerivedStateFromError=="function"||h!==null&&typeof h.componentDidCatch=="function"&&(Gr===null||!Gr.has(h))))return r.flags|=65536,f&=-f,r.lanes|=f,f=Ov(f),Pv(f,t,r,l),Mh(r,f),!1;break;case 22:if(r.memoizedState!==null)return r.flags|=65536,!1}r=r.return}while(r!==null);return!1}var Yh=Error(a(461)),Cn=!1;function On(t,i,r,l){i.child=t===null?Bg(i,null,r,l):Ls(i,t.child,r,l)}function Iv(t,i,r,l,f){r=r.render;var h=i.ref;if("ref"in l){var M={};for(var w in l)w!=="ref"&&(M[w]=l[w])}else M=l;return Rs(i),l=wh(t,i,r,M,h,f),w=Nh(),t!==null&&!Cn?(Dh(t,i,f),ir(t,i,f)):(bt&&w&&Ac(i),i.flags|=1,On(t,i,l,f),i.child)}function Fv(t,i,r,l,f){if(t===null){var h=r.type;return typeof h=="function"&&!lh(h)&&h.defaultProps===void 0&&r.compare===null?(i.tag=15,i.type=h,zv(t,i,h,l,f)):(t=Tc(r.type,null,l,i,i.mode,f),t.ref=i.ref,t.return=i,i.child=t)}if(h=t.child,!tp(t,f)){var M=h.memoizedProps;if(r=r.compare,r=r!==null?r:ql,r(M,l)&&t.ref===i.ref)return ir(t,i,f)}return i.flags|=1,t=Qa(h,l),t.ref=i.ref,t.return=i,i.child=t}function zv(t,i,r,l,f){if(t!==null){var h=t.memoizedProps;if(ql(h,l)&&t.ref===i.ref)if(Cn=!1,i.pendingProps=l=h,tp(t,f))(t.flags&131072)!==0&&(Cn=!0);else return i.lanes=t.lanes,ir(t,i,f)}return jh(t,i,r,l,f)}function Bv(t,i,r,l){var f=l.children,h=t!==null?t.memoizedState:null;if(t===null&&i.stateNode===null&&(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((i.flags&128)!==0){if(h=h!==null?h.baseLanes|r:r,t!==null){for(l=i.child=t.child,f=0;l!==null;)f=f|l.lanes|l.childLanes,l=l.sibling;l=f&~h}else l=0,i.child=null;return Hv(t,i,h,r,l)}if((r&536870912)!==0)i.memoizedState={baseLanes:0,cachePool:null},t!==null&&Dc(i,h!==null?h.cachePool:null),h!==null?Vg(i,h):Th(),kg(i);else return l=i.lanes=536870912,Hv(t,i,h!==null?h.baseLanes|r:r,r,l)}else h!==null?(Dc(i,h.cachePool),Vg(i,h),Ir(),i.memoizedState=null):(t!==null&&Dc(i,null),Th(),Ir());return On(t,i,f,r),i.child}function su(t,i){return t!==null&&t.tag===22||i.stateNode!==null||(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.sibling}function Hv(t,i,r,l,f){var h=vh();return h=h===null?null:{parent:An._currentValue,pool:h},i.memoizedState={baseLanes:r,cachePool:h},t!==null&&Dc(i,null),Th(),kg(i),t!==null&&As(t,i,l,!0),i.childLanes=f,null}function jc(t,i){return i=Zc({mode:i.mode,children:i.children},t.mode),i.ref=t.ref,t.child=i,i.return=t,i}function Gv(t,i,r){return Ls(i,t.child,null,r),t=jc(i,i.pendingProps),t.flags|=2,Ri(i),i.memoizedState=null,t}function Tb(t,i,r){var l=i.pendingProps,f=(i.flags&128)!==0;if(i.flags&=-129,t===null){if(bt){if(l.mode==="hidden")return t=jc(i,l),i.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},su(null,t);if(Ah(i),(t=on)?(t=hS(t,Qi),t=t!==null&&t.data==="&"?t:null,t!==null&&(i.memoizedState={dehydrated:t,treeContext:Ar!==null?{id:Ma,overflow:Ea}:null,retryLane:536870912,hydrationErrors:null},r=Tg(t),r.return=i,i.child=r,Bn=i,on=null)):t=null,t===null)throw Cr(i);return i.lanes=536870912,null}return jc(i,l)}var h=t.memoizedState;if(h!==null){var M=h.dehydrated;if(Ah(i),f)if(i.flags&256)i.flags&=-257,i=Gv(t,i,r);else if(i.memoizedState!==null)i.child=t.child,i.flags|=128,i=null;else throw Error(a(558));else if(Cn||As(t,i,r,!1),f=(r&t.childLanes)!==0,Cn||f){if(Or.current===null){if(l=nn,l!==null&&(M=Er(l,r),M!==0&&M!==h.retryLane))throw h.retryLane=M,Ms(t,M),mi(l,t,M),Yh;mf()}i=Gv(t,i,r)}else t=h.treeContext,on=$i(M.nextSibling),Bn=i,bt=!0,Rr=null,Qi=!1,t!==null&&Rg(i,t),i=jc(i,l),i.flags|=134221824;return i}return t=Qa(t.child,{mode:l.mode,children:l.children}),t.ref=i.ref,i.child=t,t.return=i,t}function Do(t,i){var r=i.ref;if(r===null)t!==null&&t.ref!==null&&(i.flags|=4194816);else{if(typeof r!="function"&&typeof r!="object")throw Error(a(284));(t===null||t.ref!==r)&&(i.flags|=4194816)}}function jh(t,i,r,l,f){return Rs(i),r=wh(t,i,r,l,void 0,f),l=Nh(),t!==null&&!Cn?(Dh(t,i,f),ir(t,i,f)):(bt&&l&&Ac(i),i.flags|=1,On(t,i,r,f),i.child)}function Vv(t,i,r,l,f,h){return Rs(i),i.updateQueue=null,r=qg(i,l,r,f),Xg(t),l=Nh(),t!==null&&!Cn?(Dh(t,i,h),ir(t,i,h)):(bt&&l&&Ac(i),i.flags|=1,On(t,i,r,h),i.child)}function kv(t,i,r,l,f){if(Rs(i),i.stateNode===null){var h=yo,M=r.contextType;typeof M=="object"&&M!==null&&(h=qn(M)),h=new r(l,h),i.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,h.updater=qh,i.stateNode=h,h._reactInternals=i,h=i.stateNode,h.props=l,h.state=i.memoizedState,h.refs={},Sh(i),M=r.contextType,h.context=typeof M=="object"&&M!==null?qn(M):yo,h.state=i.memoizedState,M=r.getDerivedStateFromProps,typeof M=="function"&&(Xh(i,r,M,l),h.state=i.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(M=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),M!==h.state&&qh.enqueueReplaceState(h,h.state,null),tu(i,l,h,f),eu(),h.state=i.memoizedState),typeof h.componentDidMount=="function"&&(i.flags|=4194308),l=!0}else if(t===null){h=i.stateNode;var w=i.memoizedProps,B=Os(r,w);h.props=B;var $=h.context,ue=r.contextType;M=yo,typeof ue=="object"&&ue!==null&&(M=qn(ue));var xe=r.getDerivedStateFromProps;ue=typeof xe=="function"||typeof h.getSnapshotBeforeUpdate=="function",w=i.pendingProps!==w,ue||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(w||$!==M)&&wv(i,h,l,M),Dr=!1;var Z=i.memoizedState;h.state=Z,tu(i,l,h,f),eu(),$=i.memoizedState,w||Z!==$||Dr?(typeof xe=="function"&&(Xh(i,r,xe,l),$=i.memoizedState),(B=Dr||Cv(i,r,B,l,Z,$,M))?(ue||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount()),typeof h.componentDidMount=="function"&&(i.flags|=4194308)):(typeof h.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=l,i.memoizedState=$),h.props=l,h.state=$,h.context=M,l=B):(typeof h.componentDidMount=="function"&&(i.flags|=4194308),l=!1)}else{h=i.stateNode,yh(t,i),M=i.memoizedProps,ue=Os(r,M),h.props=ue,xe=i.pendingProps,Z=h.context,$=r.contextType,B=yo,typeof $=="object"&&$!==null&&(B=qn($)),w=r.getDerivedStateFromProps,($=typeof w=="function"||typeof h.getSnapshotBeforeUpdate=="function")||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(M!==xe||Z!==B)&&wv(i,h,l,B),Dr=!1,Z=i.memoizedState,h.state=Z,tu(i,l,h,f),eu();var oe=i.memoizedState;M!==xe||Z!==oe||Dr||t!==null&&t.dependencies!==null&&wc(t.dependencies)?(typeof w=="function"&&(Xh(i,r,w,l),oe=i.memoizedState),(ue=Dr||Cv(i,r,ue,l,Z,oe,B)||t!==null&&t.dependencies!==null&&wc(t.dependencies))?($||typeof h.UNSAFE_componentWillUpdate!="function"&&typeof h.componentWillUpdate!="function"||(typeof h.componentWillUpdate=="function"&&h.componentWillUpdate(l,oe,B),typeof h.UNSAFE_componentWillUpdate=="function"&&h.UNSAFE_componentWillUpdate(l,oe,B)),typeof h.componentDidUpdate=="function"&&(i.flags|=4),typeof h.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof h.componentDidUpdate!="function"||M===t.memoizedProps&&Z===t.memoizedState||(i.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||M===t.memoizedProps&&Z===t.memoizedState||(i.flags|=1024),i.memoizedProps=l,i.memoizedState=oe),h.props=l,h.state=oe,h.context=B,l=ue):(typeof h.componentDidUpdate!="function"||M===t.memoizedProps&&Z===t.memoizedState||(i.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||M===t.memoizedProps&&Z===t.memoizedState||(i.flags|=1024),l=!1)}return h=l,Do(t,i),l=(i.flags&128)!==0,h||l?(h=i.stateNode,r=l&&typeof r.getDerivedStateFromError!="function"?null:h.render(),i.flags|=1,t!==null&&l?(i.child=Ls(i,t.child,null,f),i.child=Ls(i,null,r,f)):On(t,i,r,f),i.memoizedState=h.state,t=i.child):t=ir(t,i,f),t}function Xv(t,i,r,l){return Ts(),i.flags|=256,On(t,i,r,l),i.child}var Zh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Kh(t){return{baseLanes:t,cachePool:Ug()}}function Qh(t,i,r){return t=t!==null?t.childLanes&~r:0,i&&(t|=Ni),t}function qv(t,i,r){var l=i.pendingProps,f=!1,h=(i.flags&128)!==0,M;if((M=h)||(M=t!==null&&t.memoizedState===null?!1:(Yn.current&2)!==0),M&&(f=!0,i.flags&=-129),M=(i.flags&32)!==0,i.flags&=-33,t===null){if(bt){if(f?Pr(i):Ir(),(t=on)?(t=hS(t,Qi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(i.memoizedState={dehydrated:t,treeContext:Ar!==null?{id:Ma,overflow:Ea}:null,retryLane:536870912,hydrationErrors:null},r=Tg(t),r.return=i,i.child=r,Bn=i,on=null)):t=null,t===null)throw Cr(i);return Kp(t)?i.lanes=32:i.lanes=536870912,null}return h=l.children,l=l.fallback,f?(Ir(),f=i.mode,h=Zc({mode:"hidden",children:h},f),l=Es(l,f,r,null),h.return=i,l.return=i,h.sibling=l,i.child=h,l=i.child,l.memoizedState=Kh(r),l.childLanes=Qh(t,M,r),i.memoizedState=Zh,su(null,l)):(Pr(i),Jh(i,h))}var w=t.memoizedState;if(w!==null){var B=w.dehydrated;if(B!==null)return bb(t,i,h,M,l,B,w,r)}return f?(Ir(),f=l.fallback,h=i.mode,w=t.child,B=w.sibling,l=Qa(w,{mode:"hidden",children:l.children}),l.subtreeFlags=w.subtreeFlags&1206910976,B!==null?f=Qa(B,f):(f=Es(f,h,r,null),f.flags|=2),f.return=i,l.return=i,l.sibling=f,i.child=l,su(null,l),l=i.child,f=t.child.memoizedState,f===null?f=Kh(r):(h=f.cachePool,h!==null?(w=An._currentValue,h=h.parent!==w?{parent:w,pool:w}:h):h=Ug(),f={baseLanes:f.baseLanes|r,cachePool:h}),l.memoizedState=f,l.childLanes=Qh(t,M,r),i.memoizedState=Zh,su(t.child,l)):(Pr(i),r=t.child,t=r.sibling,r=Qa(r,{mode:"visible",children:l.children}),r.return=i,r.sibling=null,t!==null&&(M=i.deletions,M===null?(i.deletions=[t],i.flags|=16):M.push(t)),i.child=r,i.memoizedState=null,r)}function Jh(t,i){return i=Zc({mode:"visible",children:i},t.mode),i.return=t,t.child=i}function Zc(t,i){return t=fi(22,t,null,i),t.lanes=0,t}function Kc(t,i,r){return Ls(i,t.child,null,r),t=Jh(i,i.pendingProps.children),t.flags|=2,i.memoizedState=null,t}function bb(t,i,r,l,f,h,M,w){if(r)return i.flags&256?(Pr(i),i.flags&=-257,Kc(t,i,w)):i.memoizedState!==null?(Ir(),i.child=t.child,i.flags|=128,null):(Ir(),h=f.fallback,M=i.mode,f=Zc({mode:"visible",children:f.children},M),h=Es(h,M,w,null),h.flags|=2,f.return=i,h.return=i,f.sibling=h,i.child=f,Ls(i,t.child,null,w),f=i.child,f.memoizedState=Kh(w),f.childLanes=Qh(t,l,w),i.memoizedState=Zh,su(null,f));if(Pr(i),Kp(h)){if(l=h.nextSibling&&h.nextSibling.dataset,l)var B=l.dgst;return l=B,l!==""&&(f=Error(a(419)),f.stack="",f.digest=l,jl({value:f,source:null,stack:null})),Kc(t,i,w)}if(Cn||As(t,i,w,!1),l=(w&t.childLanes)!==0,Cn||l){if(Or.current!==null)return Kc(t,i,w);if(l=nn,l!==null&&(f=Er(l,w),f!==0&&f!==M.retryLane))throw M.retryLane=f,Ms(t,f),mi(l,t,f),Yh;return Zp(h)||mf(),Kc(t,i,w)}return Zp(h)?(i.flags|=192,i.child=t.child,null):(t=M.treeContext,on=$i(h.nextSibling),Bn=i,bt=!0,Rr=null,Qi=!1,t!==null&&Rg(i,t),i=Jh(i,f.children),i.flags|=134221824,i)}function Wv(t,i,r){t.lanes|=i;var l=t.alternate;l!==null&&(l.lanes|=i),Cc(t.return,i,r)}function Yv(t){for(var i=null;t!==null;){var r=t.alternate;r!==null&&Fc(r)===null&&(i=t),t=t.sibling}return i}function Qc(t,i,r,l,f,h){var M=t.memoizedState;M===null?t.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:l,tail:r,tailMode:f,treeForkCount:h}:(M.isBackwards=i,M.rendering=null,M.renderingStartTime=0,M.last=l,M.tail=r,M.tailMode=f,M.treeForkCount=h)}function $h(t){var i=t.child;for(t.child=null;i!==null;){var r=i.sibling;i.sibling=t.child,t.child=i,i=r}}function ep(t,i,r){var l=i.pendingProps,f=l.revealOrder,h=l.tail;l=l.children;var M=Yn.current;if(i.flags&128)return nu(i,M),null;var w=(M&2)!==0;if(w?(M=M&1|2,i.flags|=128):M&=1,nu(i,M),f==="backwards"&&t!==null?($h(t),On(t,i,l,r),$h(t)):On(t,i,l,r),l=bt?Yl:0,!w&&t!==null&&(t.flags&128)!==0)e:for(t=i.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Wv(t,r,i);else if(t.tag===19)Wv(t,r,i);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===i)break e;for(;t.sibling===null;){if(t.return===null||t.return===i)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(f){case"backwards":r=Yv(i.child),r===null?(f=i.child,i.child=null):(f=r.sibling,r.sibling=null,$h(i)),Qc(i,!0,f,null,h,l);break;case"unstable_legacy-backwards":for(r=null,f=i.child,i.child=null;f!==null;){if(t=f.alternate,t!==null&&Fc(t)===null){i.child=f;break}t=f.sibling,f.sibling=r,r=f,f=t}Qc(i,!0,r,null,h,l);break;case"together":Qc(i,!1,null,null,void 0,l);break;case"independent":i.memoizedState=null;break;default:r=Yv(i.child),r===null?(f=i.child,i.child=null):(f=r.sibling,r.sibling=null),Qc(i,!1,f,r,h,l)}return i.child}function jv(t,i,r){var l=i.pendingProps;return wr(i,i.type,l.value),On(t,i,l.children,r),i.child}function ir(t,i,r){if(t!==null&&(i.dependencies=t.dependencies),Hr|=i.lanes,(r&i.childLanes)===0)if(t!==null){if(As(t,i,r,!1),(r&i.childLanes)===0)return null}else return null;if(t!==null&&i.child!==t.child)throw Error(a(153));if(i.child!==null){for(t=i.child,r=Qa(t,t.pendingProps),i.child=r,r.return=i;t.sibling!==null;)t=t.sibling,r=r.sibling=Qa(t,t.pendingProps),r.return=i;r.sibling=null}return i.child}function tp(t,i){return(t.lanes&i)!==0?!0:(t=t.dependencies,!!(t!==null&&wc(t)))}function Ab(t,i,r){switch(i.tag){case 3:ft(i,i.stateNode.containerInfo),wr(i,An,t.memoizedState.cache),Ts();break;case 27:case 5:ot(i);break;case 4:ft(i,i.stateNode.containerInfo);break;case 10:wr(i,i.type,i.memoizedProps.value);break;case 31:if(i.memoizedState!==null)return i.flags|=128,Ah(i),null;break;case 13:var l=i.memoizedState;if(l!==null){if(l.dehydrated!==null)return Pr(i),i.flags|=128,null;l=As(t,i,r,!1);var f=i.child.childLanes;return l||(r&f)!==0?qv(t,i,r):(Pr(i),t=ir(t,i,r),t!==null?t.sibling:null)}Pr(i);break;case 19:if(i.flags&128)return ep(t,i,r);if(f=(t.flags&128)!==0,l=(r&i.childLanes)!==0,l||(As(t,i,r,!1),l=(r&i.childLanes)!==0),f){if(l)return ep(t,i,r);i.flags|=128}if(f=i.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),nu(i,Yn.current),l)break;return null;case 22:return i.lanes=0,Bv(t,i,r,i.pendingProps);case 24:wr(i,An,t.memoizedState.cache)}return ir(t,i,r)}function Zv(t,i,r){if(t!==null)if(t.memoizedProps!==i.pendingProps)Cn=!0;else{if(!tp(t,r)&&(i.flags&128)===0)return Cn=!1,Ab(t,i,r);Cn=(t.flags&131072)!==0}else Cn=!1,bt&&(i.flags&1048576)!==0&&Ag(i,Yl,i.index);switch(i.lanes=0,i.tag){case 16:e:{var l=i.pendingProps;if(t=Ns(i.elementType),i.type=t,typeof t=="function")lh(t)?(l=Os(t,l),i.tag=1,i=kv(null,i,t,l,r)):(i.tag=0,i=jh(null,i,t,l,r));else{if(t!=null){var f=t.$$typeof;if(f===k){i.tag=11,i=Iv(null,i,t,l,r);break e}else if(f===te){i.tag=14,i=Fv(null,i,t,l,r);break e}else if(f===ee){i.tag=10,i.type=t,i=jv(null,i,r);break e}}throw i=Ne(t)||t,Error(a(306,i,""))}}return i;case 0:return jh(t,i,i.type,i.pendingProps,r);case 1:return l=i.type,f=Os(l,i.pendingProps),kv(t,i,l,f,r);case 3:e:{if(ft(i,i.stateNode.containerInfo),t===null)throw Error(a(387));l=i.pendingProps;var h=i.memoizedState;f=h.element,yh(t,i),tu(i,l,null,r);var M=i.memoizedState;if(l=M.cache,wr(i,An,l),l!==h.cache&&mh(i,[An],r,!0),eu(),l=M.element,h.isDehydrated)if(h={element:l,isDehydrated:!1,cache:M.cache},i.updateQueue.baseState=h,i.memoizedState=h,i.flags&256){i=Xv(t,i,l,r);break e}else if(l!==f){f=ji(Error(a(424)),i),jl(f),i=Xv(t,i,l,r);break e}else for(t=i.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,on=$i(t.firstChild),Bn=i,bt=!0,Rr=null,Qi=!0,r=Bg(i,null,l,r),i.child=r;r;)r.flags=r.flags&-3|134221824,r=r.sibling;else{if(Ts(),l===f){i=ir(t,i,r);break e}On(t,i,l,r)}i=i.child}return i;case 26:return Do(t,i),t===null?(r=SS(i.type,null,i.pendingProps,null))?i.memoizedState=r:bt||(i.stateNode=$x(i.type,i.pendingProps,dt.current,i)):i.memoizedState=SS(i.type,t.memoizedProps,i.pendingProps,t.memoizedState),null;case 27:return ot(i),t===null&&bt&&(l=i.stateNode=_S(i.type,i.pendingProps,dt.current),Bn=i,Qi=!0,f=on,Xr(i.type)?(Qp=f,on=$i(l.firstChild)):on=f),On(t,i,i.pendingProps.children,r),Do(t,i),t===null&&(i.flags|=4194304),i.child;case 5:return t===null&&bt&&((f=l=on)&&(l=S1(l,i.type,i.pendingProps,Qi),l!==null?(i.stateNode=l,Bn=i,on=$i(l.firstChild),Qi=!1,f=!0):f=!1),f||Cr(i)),ot(i),f=i.type,h=i.pendingProps,M=t!==null?t.memoizedProps:null,l=h.children,Vp(f,h)?l=null:M!==null&&Vp(f,M)&&(i.flags|=32),i.memoizedState!==null&&(f=wh(t,i,mb,null,null,r),Zo._currentValue=f),Do(t,i),On(t,i,l,r),i.child;case 6:return t===null&&bt&&((t=r=on)&&(r=y1(r,i.pendingProps,Qi),r!==null?(i.stateNode=r,Bn=i,on=null,t=!0):t=!1),t||Cr(i)),null;case 13:return qv(t,i,r);case 4:return ft(i,i.stateNode.containerInfo),l=i.pendingProps,t===null?i.child=Ls(i,null,l,r):On(t,i,l,r),i.child;case 11:return Iv(t,i,i.type,i.pendingProps,r);case 7:return l=i.pendingProps,Do(t,i),On(t,i,l,r),i.child;case 8:return On(t,i,i.pendingProps.children,r),i.child;case 12:return On(t,i,i.pendingProps.children,r),i.child;case 10:return jv(t,i,r);case 9:return f=i.type._context,l=i.pendingProps.children,Rs(i),f=qn(f),l=l(f),i.flags|=1,On(t,i,l,r),i.child;case 14:return Fv(t,i,i.type,i.pendingProps,r);case 15:return zv(t,i,i.type,i.pendingProps,r);case 19:return ep(t,i,r);case 31:return Tb(t,i,r);case 22:return Bv(t,i,r,i.pendingProps);case 24:return Rs(i),l=qn(An),t===null?(f=vh(),f===null&&(f=nn,h=_h(),f.pooledCache=h,h.refCount++,h!==null&&(f.pooledCacheLanes|=r),f=h),i.memoizedState={parent:l,cache:f},Sh(i),wr(i,An,f)):((t.lanes&r)!==0&&(yh(t,i),tu(i,null,null,r),eu()),f=t.memoizedState,h=i.memoizedState,f.parent!==l?(f={parent:l,cache:l},i.memoizedState=f,i.lanes===0&&(i.memoizedState=i.updateQueue.baseState=f),wr(i,An,l)):(l=h.cache,wr(i,An,l),l!==f.cache&&mh(i,[An],r,!0))),On(t,i,i.pendingProps.children,r),i.child;case 30:return i.stateNode===null&&(i.stateNode={autoName:null,paired:null,clones:null,ref:null}),l=i.pendingProps,l.name!=null&&l.name!=="auto"?i.flags|=t===null?18882560:18874368:bt&&Ac(i),t!==null&&t.memoizedProps.name!==l.name?i.flags|=4194816:Do(t,i),On(t,i,l.children,r),i.child;case 29:throw i.pendingProps}throw Error(a(156,i.tag))}function ar(t){t.flags|=4}function np(t,i,r,l,f){var h;if((h=(t.mode&32)!==0)&&(h=r===null?TS(i,l):TS(i,l)&&(l.src!==r.src||l.srcSet!==r.srcSet)),h){if(t.flags|=16777216,(f&335544128)===f)if(t.stateNode.complete)t.flags|=8192;else if(Nx())t.flags|=8192;else throw Ds=Uc,xh}else t.flags&=-16777217}function Kv(t,i){if(i.type!=="stylesheet"||(i.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!bS(i))if(Nx())t.flags|=8192;else throw Ds=Uc,xh}function Jc(t,i){i!==null&&(t.flags|=4),t.flags&16384&&(i=t.tag!==22?lo():536870912,t.lanes|=i,Io|=i)}function ou(t,i){if(!bt)switch(t.tailMode){case"visible":break;case"collapsed":for(var r=t.tail,l=null;r!==null;)r.alternate!==null&&(l=r),r=r.sibling;l===null?i||t.tail===null?t.tail=null:t.tail.sibling=null:l.sibling=null;break;default:for(i=t.tail,r=null;i!==null;)i.alternate!==null&&(r=i),i=i.sibling;r===null?t.tail=null:r.sibling=null}}function ln(t){var i=t.alternate!==null&&t.alternate.child===t.child,r=0,l=0;if(i)for(var f=t.child;f!==null;)r|=f.lanes|f.childLanes,l|=f.subtreeFlags&1206910976,l|=f.flags&1206910976,f.return=t,f=f.sibling;else for(f=t.child;f!==null;)r|=f.lanes|f.childLanes,l|=f.subtreeFlags,l|=f.flags,f.return=t,f=f.sibling;return t.subtreeFlags|=l,t.childLanes=r,i}function Rb(t,i,r){var l=i.pendingProps;switch(fh(i),i.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ln(i),null;case 1:return ln(i),null;case 3:return r=i.stateNode,l=null,t!==null&&(l=t.memoizedState.cache),i.memoizedState.cache!==l&&(i.flags|=2048),er(An),j(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(t===null||t.child===null)&&(To(i)?ar(i):t===null||t.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,hh())),ln(i),null;case 26:var f=i.type,h=i.memoizedState;return t===null?(ar(i),h!==null?(ln(i),Kv(i,h)):(ln(i),np(i,f,null,l,r))):h?h!==t.memoizedState?(ar(i),ln(i),Kv(i,h)):(ln(i),i.flags&=-16777217):(t=t.memoizedProps,t!==l&&ar(i),ln(i),np(i,f,t,l,r)),null;case 27:if(Rt(i),r=dt.current,f=i.type,t!==null&&i.stateNode!=null)t.memoizedProps!==l&&ar(i);else{if(!l){if(i.stateNode===null)throw Error(a(166));return ln(i),i.subtreeFlags&=-33554433,null}t=Ce.current,To(i)?Cg(i):(t=_S(f,l,r),i.stateNode=t,ar(i))}return ln(i),i.subtreeFlags&=-33554433,null;case 5:if(Rt(i),f=i.type,t!==null&&i.stateNode!=null)t.memoizedProps!==l&&ar(i);else{if(!l){if(i.stateNode===null)throw Error(a(166));return ln(i),i.subtreeFlags&=-33554433,null}if(h=Ce.current,To(i))Cg(i);else{var M=vu(dt.current);switch(h){case 1:h=M.createElementNS("http://www.w3.org/2000/svg",f);break;case 2:h=M.createElementNS("http://www.w3.org/1998/Math/MathML",f);break;default:switch(f){case"svg":h=M.createElementNS("http://www.w3.org/2000/svg",f);break;case"math":h=M.createElementNS("http://www.w3.org/1998/Math/MathML",f);break;case"script":h=M.createElement("div"),h.innerHTML="<script><\/script>",h=h.removeChild(h.firstChild);break;case"select":h=typeof l.is=="string"?M.createElement("select",{is:l.is}):M.createElement("select"),l.multiple?h.multiple=!0:l.size&&(h.size=l.size);break;default:h=typeof l.is=="string"?M.createElement(f,{is:l.is}):M.createElement(f)}}h[Un]=i,h[Xn]=l;e:for(M=i.child;M!==null;){if(M.tag===5||M.tag===6)h.appendChild(M.stateNode);else if(M.tag!==4&&M.tag!==27&&M.child!==null){M.child.return=M,M=M.child;continue}if(M===i)break e;for(;M.sibling===null;){if(M.return===null||M.return===i)break e;M=M.return}M.sibling.return=M.return,M=M.sibling}i.stateNode=h;e:switch(Zn(h,f,l),f){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}l&&ar(i)}}return ln(i),i.subtreeFlags&=-33554433,np(i,i.type,t===null?null:t.memoizedProps,i.pendingProps,r),null;case 6:if(t&&i.stateNode!=null)t.memoizedProps!==l&&ar(i);else{if(typeof l!="string"&&i.stateNode===null)throw Error(a(166));if(t=dt.current,To(i)){if(t=i.stateNode,r=i.memoizedProps,l=null,f=Bn,f!==null)switch(f.tag){case 27:case 5:l=f.memoizedProps}t[Un]=i,t=!!(t.nodeValue===r||l!==null&&l.suppressHydrationWarning===!0||Zx(t.nodeValue,r)),t||Cr(i,!0)}else t=vu(t).createTextNode(l),t[Un]=i,i.stateNode=t}return ln(i),null;case 31:if(r=i.memoizedState,t===null||t.memoizedState!==null){if(l=To(i),r!==null){if(t===null){if(!l)throw Error(a(318));if(t=i.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(a(557));t[Un]=i}else Ts(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;ln(i),t=!1}else r=hh(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=r),t=!0;if(!t)return i.flags&256?(Ri(i),i):(Ri(i),null);if((i.flags&128)!==0)throw Error(a(558))}return ln(i),null;case 13:if(l=i.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(f=To(i),l!==null&&l.dehydrated!==null){if(t===null){if(!f)throw Error(a(318));if(f=i.memoizedState,f=f!==null?f.dehydrated:null,!f)throw Error(a(317));f[Un]=i}else Ts(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;ln(i),f=!1}else f=hh(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=f),f=!0;if(!f)return i.flags&256?(Ri(i),i):(Ri(i),null)}return Ri(i),(i.flags&128)!==0?(i.lanes=r,i):(r=l!==null,t=t!==null&&t.memoizedState!==null,r&&(l=i.child,f=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(f=l.alternate.memoizedState.cachePool.pool),h=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(h=l.memoizedState.cachePool.pool),h!==f&&(l.flags|=2048)),r!==t&&r&&(i.child.flags|=8192),Jc(i,i.updateQueue),ln(i),null);case 4:return j(),t===null&&Fp(i.stateNode.containerInfo),i.flags|=67108864,ln(i),null;case 10:return er(i.type),ln(i),null;case 19:if(Rh(i),l=i.memoizedState,l===null)return ln(i),null;if(f=(i.flags&128)!==0,h=l.rendering,h===null)if(f)ou(l,!1);else{if(yn!==0||t!==null&&(t.flags&128)!==0)for(t=i.child;t!==null;){if(h=Fc(t),h!==null){for(i.flags|=128,ou(l,!1),t=h.updateQueue,i.updateQueue=t,Jc(i,t),i.subtreeFlags=0,t=r,r=i.child;r!==null;)Eg(r,t),r=r.sibling;return nu(i,Yn.current&1|2),bt&&Ja(i,l.treeForkCount),i.child}t=t.sibling}l.tail!==null&&de()>ff&&(i.flags|=128,f=!0,ou(l,!1),i.lanes=4194304)}else{if(!f)if(t=Fc(h),t!==null){if(i.flags|=128,f=!0,t=t.updateQueue,i.updateQueue=t,Jc(i,t),ou(l,!0),l.tail===null&&l.tailMode!=="collapsed"&&l.tailMode!=="visible"&&!h.alternate&&!bt)return ln(i),null}else 2*de()-l.renderingStartTime>ff&&r!==536870912&&(i.flags|=128,f=!0,ou(l,!1),i.lanes=4194304);l.isBackwards?(h.sibling=i.child,i.child=h):(t=l.last,t!==null?t.sibling=h:i.child=h,l.last=h)}if(l.tail!==null){t=l.tail;e:{for(r=t;r!==null;){if(r.alternate!==null){r=!1;break e}r=r.sibling}r=!0}return l.rendering=t,l.tail=t.sibling,l.renderingStartTime=de(),t.sibling=null,h=Yn.current,h=f?h&1|2:h&1,l.tailMode==="visible"||l.tailMode==="collapsed"||!r||bt?nu(i,h):(r=h,st(Wn,i),st(Yn,r),$n===null&&($n=i)),bt&&Ja(i,l.treeForkCount),t}return ln(i),null;case 22:case 23:return Ri(i),bh(),l=i.memoizedState!==null,t!==null?t.memoizedState!==null!==l&&(i.flags|=8192):l&&(i.flags|=8192),l?(r&536870912)!==0&&(i.flags&128)===0&&(ln(i),i.subtreeFlags&6&&(i.flags|=8192)):ln(i),r=i.updateQueue,r!==null&&Jc(i,r.retryQueue),r=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),l=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(l=i.memoizedState.cachePool.pool),l!==r&&(i.flags|=2048),t!==null&&Ft(ws),null;case 24:return r=null,t!==null&&(r=t.memoizedState.cache),i.memoizedState.cache!==r&&(i.flags|=2048),er(An),ln(i),null;case 25:return null;case 30:return i.flags|=33554432,ln(i),null}throw Error(a(156,i.tag))}function Cb(t,i){switch(fh(i),i.tag){case 1:return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 3:return er(An),j(),t=i.flags,(t&65536)!==0&&(t&128)===0?(i.flags=t&-65537|128,i):null;case 26:case 27:case 5:return Rt(i),null;case 31:if(i.memoizedState!==null){if(Ri(i),i.alternate===null)throw Error(a(340));Ts()}return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 13:if(Ri(i),t=i.memoizedState,t!==null&&t.dehydrated!==null){if(i.alternate===null)throw Error(a(340));Ts()}return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 19:return Rh(i),t=i.flags,t&65536?(i.flags=t&-65537|128,t=i.memoizedState,t!==null&&(t.rendering=null,t.tail=null),i.flags|=4,i):null;case 4:return j(),null;case 10:return er(i.type),null;case 22:case 23:return Ri(i),bh(),t!==null&&Ft(ws),t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 24:return er(An),null;case 25:return null;default:return null}}function Qv(t,i){switch(fh(i),i.tag){case 3:er(An),j();break;case 26:case 27:case 5:Rt(i);break;case 4:j();break;case 31:i.memoizedState!==null&&Ri(i);break;case 13:Ri(i);break;case 19:Rh(i);break;case 10:er(i.type);break;case 22:case 23:Ri(i),bh(),t!==null&&Ft(ws);break;case 24:er(An)}}function lu(t,i){try{var r=i.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var f=l.next;r=f;do{if((r.tag&t)===t){l=void 0;var h=r.create,M=r.inst;l=h(),M.destroy=l}r=r.next}while(r!==f)}}catch(w){Kt(i,i.return,w)}}function Fr(t,i,r){try{var l=i.updateQueue,f=l!==null?l.lastEffect:null;if(f!==null){var h=f.next;l=h;do{if((l.tag&t)===t){var M=l.inst,w=M.destroy;if(w!==void 0){M.destroy=void 0,f=i;var B=r,$=w;try{$()}catch(ue){Kt(f,B,ue)}}}l=l.next}while(l!==h)}}catch(ue){Kt(i,i.return,ue)}}function Jv(t){var i=t.updateQueue;if(i!==null){var r=t.stateNode;try{Gg(i,r)}catch(l){Kt(t,t.return,l)}}}function $v(t,i,r){r.props=Os(t.type,t.memoizedProps),r.state=t.memoizedState;try{r.componentWillUnmount()}catch(l){Kt(t,i,l)}}function Ta(t,i){try{var r=t.ref;if(r!==null){switch(t.tag){case 26:case 27:case 5:var l=t.stateNode;break;case 30:var f=t.stateNode,h=Za(t.memoizedProps,f);(f.ref===null||f.ref.name!==h)&&(f.ref=sS(h)),l=f.ref;break;case 7:if(t.stateNode===null){var M=new Li(t);g(t.child,!1,v1,M,void 0,void 0),t.stateNode=M}l=t.stateNode;break;default:l=t.stateNode}typeof r=="function"?t.refCleanup=r(l):r.current=l}}catch(w){Kt(t,i,w)}}function jn(t,i){var r=t.ref,l=t.refCleanup;if(r!==null)if(typeof l=="function")try{l()}catch(f){Kt(t,i,f)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof r=="function")try{r(null)}catch(f){Kt(t,i,f)}else r.current=null}function $c(t,i){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&i!==null)for(var r=0;r<i.length;r++)dS(t.stateNode,i[r])}function ex(t){for(var i=t.return;i!==null&&(ap(i)&&dS(t.stateNode,i.stateNode),!ip(i));)i=i.return}function uu(t){for(var i=t.return;i!==null&&(ap(i)&&x1(t.stateNode,i.stateNode),!ip(i));)i=i.return}function ip(t){return t.tag===5||t.tag===3||t.tag===27}function ap(t){return t&&t.tag===7&&t.stateNode!==null}function rp(t){var i=t.type,r=t.memoizedProps,l=t.stateNode;try{e:switch(i){case"button":case"input":case"select":case"textarea":r.autoFocus&&l.focus();break e;case"img":r.src?l.src=r.src:r.srcSet&&(l.srcset=r.srcSet)}}catch(f){Kt(t,t.return,f)}}function sp(t,i,r){try{var l=t.stateNode;e1(l,t.type,r,i),l[Xn]=i}catch(f){Kt(t,t.return,f)}}function tx(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Xr(t.type)||t.tag===4}function op(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||tx(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Xr(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function lp(t,i,r,l){var f=t.tag;if(f===5||f===6)f=t.stateNode,i?(r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r).insertBefore(f,i):(i=r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r,i.appendChild(f),r=r._reactRootContainer,r!=null||i.onclick!==null||(i.onclick=ya)),$c(t,l),ct=!0;else if(f!==4&&(f===27&&($c(t,l),l=null,Xr(t.type)&&(r=t.stateNode,i=null)),t=t.child,t!==null))for(lp(t,i,r,l),t=t.sibling;t!==null;)lp(t,i,r,l),t=t.sibling}function ef(t,i,r,l){var f=t.tag;if(f===5||f===6)f=t.stateNode,i?r.insertBefore(f,i):r.appendChild(f),$c(t,l),ct=!0;else if(f!==4&&(f===27&&($c(t,l),l=null,Xr(t.type)&&(r=t.stateNode)),t=t.child,t!==null))for(ef(t,i,r,l),t=t.sibling;t!==null;)ef(t,i,r,l),t=t.sibling}function nx(t){var i=t.stateNode,r=t.memoizedProps;try{for(var l=t.type,f=i.attributes;f.length;)i.removeAttributeNode(f[0]);Zn(i,l,r),i[Un]=t,i[Xn]=r}catch(h){Kt(t,t.return,h)}}var tf=!1,Ci=null;function ix(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(tf=!0)}var ba=null;function ax(){var t=ba;return ba=null,t}var di=0;function Lo(t,i,r,l,f){return di=0,rx(t.child,i,r,l,f)}function rx(t,i,r,l,f){for(var h=!1;t!==null;){if(t.tag===5){var M=t.stateNode;if(l!==null){var w=qp(M);l.push(w),w.view&&(h=!0)}else h||qp(M).view&&(h=!0);tf=!0,aS(M,di===0?i:i+"_"+di,r),di++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&f||rx(t.child,i,r,l,f)&&(h=!0));t=t.sibling}return h}function Aa(t,i){for(;t!==null;)t.tag===5?rS(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&i||Aa(t.child,i)),t=t.sibling}function nf(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(nf(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var i=t.memoizedProps;if(i.name==null||i.name==="auto")throw Error(a(544));var r=i.name;i=Ka(i.default,i.share),i!=="none"&&(Lo(t,r,i,null,!1)||Aa(t.child,!1))}t=t.sibling}}function up(t,i){if(t.tag===30){var r=t.stateNode,l=t.memoizedProps,f=Za(l,r),h=Ka(l.default,r.paired?l.share:l.enter);h!=="none"?Lo(t,f,h,null,!1)?(nf(t),r.paired||i||Ho(t,l.onEnter)):Aa(t.child,!1):nf(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)up(t,i),t=t.sibling;else nf(t)}function cp(t){if(Ci!==null&&Ci.size!==0){var i=Ci;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var r=t.memoizedProps,l=r.name;if(l!=null&&l!=="auto"){var f=i.get(l);if(f!==void 0){var h=Ka(r.default,r.share);if(h!=="none"&&(Lo(t,l,h,null,!1)?(h=t.stateNode,f.paired=h,h.paired=f,Ho(t,r.onShare)):Aa(t.child,!1)),i.delete(l),i.size===0)break}}}cp(t)}t=t.sibling}}}function fp(t){if(t.tag===30){var i=t.memoizedProps,r=Za(i,t.stateNode),l=Ci!==null?Ci.get(r):void 0,f=Ka(i.default,l!==void 0?i.share:i.exit);f!=="none"&&(Lo(t,r,f,null,!1)?l!==void 0?(f=t.stateNode,l.paired=f,f.paired=l,Ci.delete(r),Ho(t,i.onShare)):Ho(t,i.onExit):Aa(t.child,!1)),Ci!==null&&cp(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)fp(t),t=t.sibling;else Ci!==null&&cp(t)}function sx(t){for(t=t.child;t!==null;){if(t.tag===30){var i=t.memoizedProps,r=Za(i,t.stateNode);i=Ka(i.default,i.update),t.flags&=-5,i!=="none"&&Lo(t,r,i,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&sx(t);t=t.sibling}}function dp(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var i=t.stateNode;i.paired!==null&&(i.paired=null,Aa(t.child,!1))}dp(t)}t=t.sibling}}function af(t){if(t.tag===30)t.stateNode.paired=null,Aa(t.child,!1),dp(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)af(t),t=t.sibling;else dp(t)}function ox(t){for(t=t.child;t!==null;)t.tag===30?Aa(t.child,!1):(t.subtreeFlags&33554432)!==0&&ox(t),t=t.sibling}function hp(t,i,r,l,f,h,M){for(var w=!1;i!==null;){if(i.tag===5){var B=i.stateNode;if(h!==null&&di<h.length){var $=h[di],ue=qp(B);($.view||ue.view)&&(w=!0);var xe;if(xe=(t.flags&4)===0)if(ue.clip)xe=!0;else{xe=$.rect;var Z=ue.rect;xe=xe.y!==Z.y||xe.x!==Z.x||xe.height!==Z.height||xe.width!==Z.width}xe&&(t.flags|=4),ue.abs?ue=!$.abs:($=$.rect,ue=ue.rect,ue=$.height!==ue.height||$.width!==ue.width),ue&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&aS(B,di===0?r:r+"_"+di,f),w&&(t.flags&4)!==0||(ba===null&&(ba=[]),ba.push(B,di===0?l:l+"_"+di,i.memoizedProps)),di++}else(i.tag!==22||i.memoizedState===null)&&(i.tag===30&&M?t.flags|=i.flags&32:hp(t,i.child,r,l,f,h,M)&&(w=!0));i=i.sibling}return w}function lx(t,i){for(t=t.child;t!==null;){if(t.tag===30){var r=t.memoizedProps,l=t.stateNode,f=Za(r,l),h=Ka(r.default,r.update),M;M=t.memoizedState,t.memoizedState=null,l=t;var w=t.child;di=0,f=hp(l,w,f,f,h,M,!1),(t.flags&4)!==0&&f&&Ho(t,r.onUpdate)}else(t.subtreeFlags&33554432)!==0&&lx(t);t=t.sibling}}var Hn=!1,Yt=!1,Ra=!1,pp=!1,ux=typeof WeakSet=="function"?WeakSet:Set,Gn=null,Ca=!1,cu=!1,rf=!1,mp=!1;function wb(t,i,r){if(t=t.containerInfo,Hp=Ko,t=hg(t),th(t)){if("selectionStart"in t)var l={start:t.selectionStart,end:t.selectionEnd};else e:{l=(l=t.ownerDocument)&&l.defaultView||window;var f=l.getSelection&&l.getSelection();if(f&&f.rangeCount!==0){l=f.anchorNode;var h=f.anchorOffset,M=f.focusNode;f=f.focusOffset;try{l.nodeType,M.nodeType}catch{l=null;break e}var w=0,B=-1,$=-1,ue=0,xe=0,Z=t,oe=null;t:for(;;){for(var Ve;Z!==l||h!==0&&Z.nodeType!==3||(B=w+h),Z!==M||f!==0&&Z.nodeType!==3||($=w+f),Z.nodeType===3&&(w+=Z.nodeValue.length),(Ve=Z.firstChild)!==null;)oe=Z,Z=Ve;for(;;){if(Z===t)break t;if(oe===l&&++ue===h&&(B=w),oe===M&&++xe===f&&($=w),(Ve=Z.nextSibling)!==null)break;Z=oe,oe=Z.parentNode}Z=Ve}l=B===-1||$===-1?null:{start:B,end:$}}else l=null}l=l||{start:0,end:0}}else l=null;for(Gp={focusedElem:t,selectionRange:l},Ko=!1,r=(r&335544064)===r,Gn=i,i=r?9270:1024;Gn!==null;){if(t=Gn,r&&(l=t.deletions,l!==null))for(h=0;h<l.length;h++)r&&fp(l[h]);if(t.alternate===null&&(t.flags&2)!==0)r&&ix(t),sf(r);else{if(t.tag===22){if(l=t.alternate,t.memoizedState!==null){l!==null&&l.memoizedState===null&&r&&fp(l),sf(r);continue}else if(l!==null&&l.memoizedState!==null){r&&ix(t),sf(r);continue}}l=t.child,(t.subtreeFlags&i)!==0&&l!==null?(l.return=t,Gn=l):(r&&sx(t),sf(r))}}Ci=null}function sf(t){for(;Gn!==null;){var i=Gn,r=t,l=i.alternate,f=i.flags;switch(i.tag){case 0:case 11:case 15:break;case 1:if((f&1024)!==0&&l!==null){r=void 0,f=l.memoizedProps,l=l.memoizedState;var h=i.stateNode;try{var M=Os(i.type,f);r=h.getSnapshotBeforeUpdate(M,l),h.__reactInternalSnapshotBeforeUpdate=r}catch(w){Kt(i,i.return,w)}}break;case 3:if((f&1024)!==0){if(l=i.stateNode.containerInfo,r=l.nodeType,r===9)jp(l);else if(r===1)switch(l.nodeName){case"HEAD":case"HTML":case"BODY":jp(l);break;default:l.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:r&&l!==null&&(r=Za(l.memoizedProps,l.stateNode),f=i.memoizedProps,f=Ka(f.default,f.update),f!=="none"&&Lo(l,r,f,l.memoizedState=[],!0));break;default:if((f&1024)!==0)throw Error(a(163))}if(l=i.sibling,l!==null){l.return=i.return,Gn=l;break}Gn=i.return}}function cx(t,i,r){var l=r.flags;switch(r.tag){case 0:case 11:case 15:wa(t,r),l&4&&lu(5,r);break;case 1:if(wa(t,r),l&4)if(t=r.stateNode,i===null)try{t.componentDidMount()}catch(M){Kt(r,r.return,M)}else{var f=Os(r.type,i.memoizedProps);i=i.memoizedState;try{t.componentDidUpdate(f,i,t.__reactInternalSnapshotBeforeUpdate)}catch(M){Kt(r,r.return,M)}}l&64&&Jv(r),l&512&&Ta(r,r.return);break;case 3:if(wa(t,r),l&64&&(t=r.updateQueue,t!==null)){if(i=null,r.child!==null)switch(r.child.tag){case 27:case 5:i=r.child.stateNode;break;case 1:i=r.child.stateNode}try{Gg(t,i)}catch(M){Kt(r,r.return,M)}}break;case 27:i===null&&l&4&&nx(r);case 26:case 5:wa(t,r),i===null&&l&4&&rp(r),l&512&&Ta(r,r.return);break;case 12:wa(t,r);break;case 31:wa(t,r),l&4&&px(t,r);break;case 13:wa(t,r),l&4&&mx(t,r),l&64&&(t=r.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(r=Gb.bind(null,r),M1(t,r))));break;case 22:if(l=r.memoizedState!==null||Hn,!l){var h=i!==null&&i.memoizedState!==null||Yt;i=Hn,f=Yt,Hn=l,(Yt=h)&&!f?(l=2,(r.subtreeFlags&8772)!==0&&(l|=1),da(t,r,l)):wa(t,r),Hn=i,Yt=f}break;case 30:wa(t,r),l&512&&Ta(r,r.return);break;case 7:l&512&&Ta(r,r.return);default:wa(t,r)}}function _p(t,i){for(t=t.child;t!==null;)fx(t,i),t=t.sibling}function fx(t,i){switch(t.tag){case 5:case 26:try{var r=t.stateNode;if(i){var l=r.style;typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"}else{var f=t.stateNode,h=t.memoizedProps.style,M=h!=null&&h.hasOwnProperty("display")?h.display:null;f.style.display=M==null||typeof M=="boolean"?"":(""+M).trim()}}catch(B){Kt(t,t.return,B)}gp(t,i);break;case 6:try{t.stateNode.nodeValue=i?"":t.memoizedProps,ct=!0}catch(B){Kt(t,t.return,B)}break;case 18:try{var w=t.stateNode;i?iS(w,!0):iS(t.stateNode,!1)}catch(B){Kt(t,t.return,B)}break;case 22:case 23:t.memoizedState===null&&_p(t,i);break;default:_p(t,i)}}function gp(t,i){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){e:{var r=t,l=i;switch(r.tag){case 4:fx(r,l);break e;case 22:r.memoizedState===null&&gp(r,l);break e;default:gp(r,l)}}t=t.sibling}}function dx(t){var i=t.alternate;i!==null&&(t.alternate=null,dx(i)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(i=t.stateNode,i!==null&&Ue(i)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var cn=null,hi=!1;function ca(t,i,r){for(r=r.child;r!==null;)hx(t,i,r),r=r.sibling}function hx(t,i,r){if(at&&typeof at.onCommitFiberUnmount=="function")try{at.onCommitFiberUnmount(et,r)}catch{}switch(r.tag){case 26:Yt||jn(r,i),ca(t,i,r),r.memoizedState?r.memoizedState.count--:r.stateNode&&!Yt&&(r=r.stateNode,r.parentNode.removeChild(r));break;case 27:Yt||jn(r,i),uu(r);var l=cn,f=hi;Xr(r.type)&&(cn=r.stateNode,hi=!1),ca(t,i,r),gS(r.stateNode,r.type,r.memoizedProps),cn=l,hi=f;break;case 5:Yt||jn(r,i),uu(r);case 6:if(r.tag===6&&uu(r),l=cn,f=hi,cn=null,ca(t,i,r),cn=l,hi=f,cn!==null)if(hi)try{(cn.nodeType===9?cn.body:cn.nodeName==="HTML"?cn.ownerDocument.body:cn).removeChild(r.stateNode),ct=!0}catch(h){Kt(r,i,h)}else try{cn.removeChild(r.stateNode),ct=!0}catch(h){Kt(r,i,h)}break;case 18:cn!==null&&(hi?(t=cn,nS(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,r.stateNode),Qo(t)):nS(cn,r.stateNode));break;case 4:l=cn,f=hi,cn=r.stateNode.containerInfo,hi=!0,ca(t,i,r),cn=l,hi=f;break;case 0:case 11:case 14:case 15:Fr(2,r,i),Yt||Fr(4,r,i),ca(t,i,r);break;case 1:Yt||(jn(r,i),l=r.stateNode,typeof l.componentWillUnmount=="function"&&$v(r,i,l)),ca(t,i,r);break;case 21:ca(t,i,r);break;case 22:Yt=(l=Yt)||r.memoizedState!==null,ca(t,i,r),Yt=l;break;case 30:jn(r,i),ca(t,i,r);break;case 7:Yt||jn(r,i),ca(t,i,r);break;default:ca(t,i,r)}}function px(t,i){if(i.memoizedState===null&&(t=i.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Qo(t)}catch(r){Kt(i,i.return,r)}}}function mx(t,i){if(i.memoizedState===null&&(t=i.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Qo(t)}catch(r){Kt(i,i.return,r)}}function Nb(t){switch(t.tag){case 31:case 13:case 19:var i=t.stateNode;return i===null&&(i=t.stateNode=new ux),i;case 22:return t=t.stateNode,i=t._retryCache,i===null&&(i=t._retryCache=new ux),i;default:throw Error(a(435,t.tag))}}function of(t,i){var r=Nb(t);i.forEach(function(l){if(!r.has(l)){r.add(l);var f=Vb.bind(null,t,l);l.then(f,f)}})}function si(t,i,r){var l=i.deletions;if(l!==null)for(var f=0;f<l.length;f++){var h=l[f],M=t,w=i,B=w;e:for(;B!==null;){switch(B.tag){case 27:if(Xr(B.type)){cn=B.stateNode,hi=!1;break e}break;case 5:cn=B.stateNode,hi=!1;break e;case 3:case 4:cn=B.stateNode.containerInfo,hi=!0;break e}B=B.return}if(cn===null)throw Error(a(160));hx(M,w,h),cn=null,hi=!1,M=h.alternate,M!==null&&(M.return=null),h.return=null}if(i.subtreeFlags&13886)for(i=i.child;i!==null;)_x(i,t,r),i=i.sibling}var fa=null;function _x(t,i,r){var l=t.alternate,f=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(f&4&&(l=t.updateQueue,l=l!==null?l.events:null,l!==null))for(var h=0;h<l.length;h++){var M=l[h];M.ref.impl=M.nextImpl}si(i,t,r),oi(t),f&4&&(Fr(3,t,t.return),lu(3,t),Fr(5,t,t.return));break;case 1:si(i,t,r),oi(t),f&512&&(Yt||l===null||jn(l,l.return)),f&64&&Hn&&(t=t.updateQueue,t!==null&&(i=t.callbacks,i!==null&&(r=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=r===null?i:r.concat(i))));break;case 26:if(h=fa,si(i,t,r),oi(t),f&512&&(Yt||l===null||jn(l,l.return)),f&4)if(f=l!==null?l.memoizedState:null,r=t.memoizedState,l===null)if(r===null)if(t.stateNode===null)if(Hn)t.stateNode=$x(t.type,t.memoizedProps,i.containerInfo,t);else{e:{i=t.type,r=t.memoizedProps,f=h.ownerDocument||h;t:switch(i){case"title":l=f.getElementsByTagName("title")[0],(!l||l[Le]||l[Un]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=f.createElement(i),f.head.insertBefore(l,f.querySelector("head > title"))),Zn(l,i,r),l[Un]=t,Be(l),i=l;break e;case"link":if(h=ES("link","href",f).get(i+(r.href||""))){for(M=0;M<h.length;M++)if(l=h[M],l.getAttribute("href")===(r.href==null||r.href===""?null:r.href)&&l.getAttribute("rel")===(r.rel==null?null:r.rel)&&l.getAttribute("title")===(r.title==null?null:r.title)&&l.getAttribute("crossorigin")===(r.crossOrigin==null?null:r.crossOrigin)){h.splice(M,1);break t}}l=f.createElement(i),Zn(l,i,r),f.head.appendChild(l);break;case"meta":if(h=ES("meta","content",f).get(i+(r.content||""))){for(M=0;M<h.length;M++)if(l=h[M],l.getAttribute("content")===(r.content==null?null:""+r.content)&&l.getAttribute("name")===(r.name==null?null:r.name)&&l.getAttribute("property")===(r.property==null?null:r.property)&&l.getAttribute("http-equiv")===(r.httpEquiv==null?null:r.httpEquiv)&&l.getAttribute("charset")===(r.charSet==null?null:r.charSet)){h.splice(M,1);break t}}l=f.createElement(i),Zn(l,i,r),f.head.appendChild(l);break;default:throw Error(a(468,i))}l[Un]=t,Be(l),i=l}t.stateNode=i}else Hn||tm(h,t.type,t.stateNode);else t.stateNode=MS(h,r,t.memoizedProps);else f!==r?(f===null?(i=l.stateNode,i===null||Yt||i.parentNode.removeChild(i)):f.count--,r===null?Hn||tm(h,t.type,t.stateNode):MS(h,r,t.memoizedProps)):r===null&&t.stateNode!==null&&sp(t,t.memoizedProps,l.memoizedProps);break;case 27:si(i,t,r),oi(t),f&512&&(Yt||l===null||jn(l,l.return)),l!==null&&f&4&&sp(t,t.memoizedProps,l.memoizedProps);break;case 5:if(h=Ra,Ra=!1,si(i,t,r),Ra=h,oi(t),f&512&&(Yt||l===null||jn(l,l.return)),t.flags&32){i=t.stateNode;try{po(i,""),ct=!0}catch(ue){Kt(t,t.return,ue)}}f&4&&t.stateNode!=null&&(i=t.memoizedProps,sp(t,i,l!==null?l.memoizedProps:i)),f&1024&&(pp=!0);break;case 6:if(si(i,t,r),oi(t),f&4){if(t.stateNode===null)throw Error(a(162));i=t.memoizedProps,r=t.stateNode;try{r.nodeValue=i,ct=!0}catch(ue){Kt(t,t.return,ue)}}break;case 3:if(ct=!1,Mf=null,h=fa,fa=xu(i.containerInfo),si(i,t,r),fa=h,oi(t),f&4&&l!==null&&l.memoizedState.isDehydrated)try{Qo(i.containerInfo)}catch(ue){Kt(t,t.return,ue)}pp&&(pp=!1,gx(t)),ct=!1;break;case 4:f=Ra,Ra=Hn,l=xs(),h=fa,fa=xu(t.stateNode.containerInfo),si(i,t,r),oi(t),fa=h,ct&&cu&&(rf=!0),ct=l,Ra=f;break;case 12:si(i,t,r),oi(t);break;case 31:si(i,t,r),oi(t),f&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,of(t,i)));break;case 13:si(i,t,r),oi(t),t.child.flags&8192&&t.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(cf=de()),f&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,of(t,i)));break;case 22:h=t.memoizedState!==null,M=l!==null&&l.memoizedState!==null;var w=Hn,B=Yt,$=Ra;Hn=w||h,Ra=$||h,Yt=B||M,si(i,t,r),Yt=B,Ra=$,Hn=w,oi(t),f&8192&&(i=t.stateNode,i._visibility=h?i._visibility&-2:i._visibility|1,!h||l===null||M||Hn||Yt||(i=M||Yt,r=Hn,l=Yt,Hn=h||Hn,Yt=i,zr(t,2),Hn=r,Yt=l),!h&&Ra||_p(t,h)),f&4&&(i=t.updateQueue,i!==null&&(r=i.retryQueue,r!==null&&(i.retryQueue=null,of(t,r))));break;case 19:si(i,t,r),oi(t),f&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,of(t,i)));break;case 30:f&512&&(Yt||l===null||jn(l,l.return)),f=xs(),h=cu,M=(r&335544064)===r,w=t.memoizedProps,cu=M&&Ka(w.default,w.update)!=="none",si(i,t,r),oi(t),M&&l!==null&&ct&&(t.flags|=4),cu=h,ct=f;break;case 21:break;case 7:f&512&&(Yt||l===null||jn(l,l.return)),l&&l.stateNode!==null&&(l.stateNode._fragmentFiber=t);default:si(i,t,r),oi(t)}}function oi(t){var i=t.flags;if(i&2){try{for(var r,l=t.return;l!==null;){if(tx(l)){r=l;break}l=l.return}l=null;for(var f=t.return;f!==null;){if(ap(f)){var h=f.stateNode;l===null?l=[h]:l.push(h)}if(ip(f))break;f=f.return}var M=l;if(r==null)throw Error(a(160));switch(r.tag){case 27:var w=r.stateNode,B=op(t);ef(t,B,w,M);break;case 5:var $=r.stateNode;r.flags&32&&(po($,""),r.flags&=-33);var ue=op(t);ef(t,ue,$,M);break;case 3:case 4:var xe=r.stateNode.containerInfo,Z=op(t);lp(t,Z,xe,M);break;default:throw Error(a(161))}}catch(oe){Kt(t,t.return,oe)}t.flags&=-3}i&4096&&(t.flags&=-4097)}function gx(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var i=t;gx(i),i.tag===5&&i.flags&1024&&(i=i.stateNode,Ko=!0,i.reset(),Ko=!1),t=t.sibling}}function Uo(t,i){if(i.subtreeFlags&9270)for(i=i.child;i!==null;)vx(i,t),i=i.sibling;else lx(i)}function vx(t,i){var r=t.alternate;if(r===null)up(t,!1);else switch(t.tag){case 3:if(mp=Ca=!1,ax(),Uo(i,t),!Ca&&!rf){if(t=ba,t!==null)for(var l=0;l<t.length;l+=3){r=t[l];var f=t[l+1];rS(r,t[l+2]),r=r.ownerDocument.documentElement,r!==null&&r.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+f+")"})}t=i.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),mp=!0}ba=null;break;case 5:Uo(i,t);break;case 4:l=Ca,Ca=!1,Uo(i,t),Ca&&(rf=!0),Ca=l;break;case 22:t.memoizedState===null&&(r.memoizedState!==null?up(t,!1):Uo(i,t));break;case 30:l=Ca,f=ax(),Ca=!1,Uo(i,t),Ca&&(t.flags|=4);var h=t.memoizedProps,M=t.stateNode;i=Za(h,M),M=Za(r.memoizedProps,M);var w=Ka(h.default,h.update);w==="none"?i=!1:(h=r.memoizedState,r.memoizedState=null,r=t.child,di=0,i=hp(t,r,i,M,w,h,!0),di!==(h===null?0:h.length)&&(t.flags|=32)),(t.flags&4)!==0&&i?(Ho(t,t.memoizedProps.onUpdate),ba=f):f!==null&&(f.push.apply(f,ba),ba=f),Ca=(t.flags&32)!==0?!0:l;break;default:Uo(i,t)}}function wa(t,i){if(i.subtreeFlags&8772)for(i=i.child;i!==null;)cx(t,i.alternate,i),i=i.sibling}function zr(t,i){for(t=t.child;t!==null;){var r=t,l=i;switch(r.tag){case 0:case 11:case 14:case 15:Fr(4,r,r.return),zr(r,l);break;case 1:jn(r,r.return);var f=r.stateNode;typeof f.componentWillUnmount=="function"&&$v(r,r.return,f),zr(r,l);break;case 27:(l&2)!==0&&gS(r.stateNode,r.type,r.memoizedProps);case 5:jn(r,r.return),r.tag!==5&&r.tag!==27||uu(r),zr(r,l);break;case 6:uu(r);break;case 26:jn(r,r.return),f=r.stateNode,r.memoizedState!==null||f===null||Yt||f.parentNode.removeChild(f),zr(r,l);break;case 22:r.memoizedState===null&&zr(r,l);break;case 30:jn(r,r.return),zr(r,l);break;case 7:jn(r,r.return);default:zr(r,l)}t=t.sibling}}function da(t,i,r){for(r=(i.subtreeFlags&8772)!==0?r:r&-2,i=i.child;i!==null;){var l=i.alternate,f=t,h=i,M=h.flags,w=(r&1)!==0;switch(h.tag){case 0:case 11:case 15:da(f,h,r),lu(4,h);break;case 1:if(da(f,h,r),l=h,f=l.stateNode,typeof f.componentDidMount=="function")try{f.componentDidMount()}catch(ue){Kt(l,l.return,ue)}if(l=h,f=l.updateQueue,f!==null){var B=l.stateNode;try{var $=f.shared.hiddenCallbacks;if($!==null)for(f.shared.hiddenCallbacks=null,f=0;f<$.length;f++)Hg($[f],B)}catch(ue){Kt(l,l.return,ue)}}w&&M&64&&Jv(h),Ta(h,h.return);break;case 27:(r&2)!==0&&nx(h);case 5:h.tag!==5&&h.tag!==27||ex(h),da(f,h,r),w&&l===null&&M&4&&rp(h),Ta(h,h.return);break;case 6:ex(h);break;case 26:B=h.stateNode,h.memoizedState!==null||B===null||Hn||tm(xu(B.ownerDocument),h.type,B),da(f,h,r),w&&l===null&&M&4&&rp(h),Ta(h,h.return);break;case 12:da(f,h,r);break;case 31:da(f,h,r),w&&M&4&&px(f,h);break;case 13:da(f,h,r),w&&M&4&&mx(f,h);break;case 22:h.memoizedState===null&&da(f,h,r),Ta(h,h.return);break;case 30:da(f,h,r),Ta(h,h.return);break;case 7:Ta(h,h.return);default:da(f,h,r)}i=i.sibling}}function vp(t,i){var r=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),t=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(t=i.memoizedState.cachePool.pool),t!==r&&(t!=null&&t.refCount++,r!=null&&Zl(r))}function xp(t,i){t=null,i.alternate!==null&&(t=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==t&&(i.refCount++,t!=null&&Zl(t))}function Ji(t,i,r,l){var f=(r&335544064)===r;if(i.subtreeFlags&(f?10262:10256))for(i=i.child;i!==null;)xx(t,i,r,l),i=i.sibling;else f&&ox(i)}function xx(t,i,r,l){var f=(r&335544064)===r;f&&i.alternate===null&&i.return!==null&&i.return.alternate!==null&&af(i);var h=i.flags;switch(i.tag){case 0:case 11:case 15:Ji(t,i,r,l),h&2048&&lu(9,i);break;case 1:Ji(t,i,r,l);break;case 3:Ji(t,i,r,l),f&&mp&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),h&2048&&(h=null,i.alternate!==null&&(h=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==h&&(i.refCount++,h!=null&&Zl(h)));break;case 12:if(h&2048){Ji(t,i,r,l),h=i.stateNode;try{var M=i.memoizedProps,w=M.id,B=M.onPostCommit;typeof B=="function"&&B(w,i.alternate===null?"mount":"update",h.passiveEffectDuration,-0)}catch($){Kt(i,i.return,$)}}else Ji(t,i,r,l);break;case 31:Ji(t,i,r,l);break;case 13:Ji(t,i,r,l);break;case 23:break;case 22:M=i.stateNode,w=i.alternate,i.memoizedState!==null?(f&&w!==null&&w.memoizedState===null&&af(w),M._visibility&2?Ji(t,i,r,l):fu(t,i)):(f&&w!==null&&w.memoizedState!==null&&af(i),M._visibility&2?Ji(t,i,r,l):(M._visibility|=2,Oo(t,i,r,l,(i.subtreeFlags&10256)!==0||!1))),h&2048&&vp(w,i);break;case 24:Ji(t,i,r,l),h&2048&&xp(i.alternate,i);break;case 30:f&&(h=i.alternate,h!==null&&(Aa(h.child,!0),Aa(i.child,!0))),Ji(t,i,r,l);break;default:Ji(t,i,r,l)}}function Oo(t,i,r,l,f){for(f=f&&((i.subtreeFlags&10256)!==0||!1),i=i.child;i!==null;){var h=t,M=i,w=r,B=l,$=M.flags;switch(M.tag){case 0:case 11:case 15:Oo(h,M,w,B,f),lu(8,M);break;case 23:break;case 22:var ue=M.stateNode;M.memoizedState!==null?ue._visibility&2?Oo(h,M,w,B,f):fu(h,M):(ue._visibility|=2,Oo(h,M,w,B,f)),f&&$&2048&&vp(M.alternate,M);break;case 24:Oo(h,M,w,B,f),f&&$&2048&&xp(M.alternate,M);break;default:Oo(h,M,w,B,f)}i=i.sibling}}function fu(t,i){if(i.subtreeFlags&10256)for(i=i.child;i!==null;){var r=t,l=i,f=l.flags;switch(l.tag){case 22:fu(r,l),f&2048&&vp(l.alternate,l);break;case 24:fu(r,l),f&2048&&xp(l.alternate,l);break;default:fu(r,l)}i=i.sibling}}var Ps=8192;function Is(t,i,r){if(t.subtreeFlags&Ps)for(t=t.child;t!==null;)Sx(t,i,r),t=t.sibling}function Sx(t,i,r){switch(t.tag){case 26:Is(t,i,r),t.flags&Ps&&(t.memoizedState!==null?I1(r,fa,t.memoizedState,t.memoizedProps):(t=t.stateNode,(i&335544128)===i&&RS(r,t)));break;case 5:Is(t,i,r),t.flags&Ps&&(t=t.stateNode,(i&335544128)===i&&RS(r,t));break;case 3:case 4:var l=fa;fa=xu(t.stateNode.containerInfo),Is(t,i,r),fa=l;break;case 22:t.memoizedState===null&&(l=t.alternate,l!==null&&l.memoizedState!==null?(l=Ps,Ps=16777216,Is(t,i,r),Ps=l):Is(t,i,r));break;case 30:if((t.flags&Ps)!==0&&(l=t.memoizedProps.name,l!=null&&l!=="auto")){var f=t.stateNode;f.paired=null,Ci===null&&(Ci=new Map),Ci.set(l,f)}Is(t,i,r);break;default:Is(t,i,r)}}function yx(t){var i=t.alternate;if(i!==null&&(t=i.child,t!==null)){i.child=null;do i=t.sibling,t.sibling=null,t=i;while(t!==null)}}function du(t){var i=t.deletions;if((t.flags&16)!==0){if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];Gn=l,Ex(l,t)}yx(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Mx(t),t=t.sibling}function Mx(t){switch(t.tag){case 0:case 11:case 15:du(t),t.flags&2048&&Fr(9,t,t.return);break;case 3:du(t);break;case 12:du(t);break;case 22:var i=t.stateNode;t.memoizedState!==null&&i._visibility&2&&(t.return===null||t.return.tag!==13)?(i._visibility&=-3,lf(t)):du(t);break;default:du(t)}}function lf(t){var i=t.deletions;if((t.flags&16)!==0){if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];Gn=l,Ex(l,t)}yx(t)}for(t=t.child;t!==null;){switch(i=t,i.tag){case 0:case 11:case 15:Fr(8,i,i.return),lf(i);break;case 22:r=i.stateNode,r._visibility&2&&(r._visibility&=-3,lf(i));break;default:lf(i)}t=t.sibling}}function Ex(t,i){for(;Gn!==null;){var r=Gn;switch(r.tag){case 0:case 11:case 15:Fr(8,r,i);break;case 23:case 22:if(r.memoizedState!==null&&r.memoizedState.cachePool!==null){var l=r.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:Zl(r.memoizedState.cache)}if(l=r.child,l!==null)l.return=r,Gn=l;else e:for(r=t;Gn!==null;){l=Gn;var f=l.sibling,h=l.return;if(dx(l),l===r){Gn=null;break e}if(f!==null){f.return=h,Gn=f;break e}Gn=h}}}var Db={getCacheForType:function(t){var i=qn(An),r=i.data.get(t);return r===void 0&&(r=t(),i.data.set(t,r)),r},cacheSignal:function(){return qn(An).controller.signal}},Lb=typeof WeakMap=="function"?WeakMap:Map,Xt=0,nn=null,wt=null,Dt=0,Zt=0,wi=null,Br=!1,Po=!1,Sp=!1,rr=0,yn=0,Hr=0,Fs=0,uf=0,Ni=0,Io=0,hu=null,pi=null,yp=!1,cf=0,Tx=0,ff=1/0,df=null,Gr=null,mn=0,ha=null,zs=null,Na=0,Mp=0,Ep=null,bx=null,Fo=null,zo=null,Bo=null,pu=0,hf=null;function Di(){return(Xt&2)!==0&&Dt!==0?Dt&-Dt:be.T!==null?Up():Fl()}function Ax(){if(Ni===0)if((Dt&536870912)===0||bt){var t=Ti;Ti<<=1,(Ti&3932160)===0&&(Ti=262144),Ni=t}else Ni=536870912;return t=Wn.current,t!==null&&(t.flags|=32),Ni}function Ho(t,i){if(i!=null){var r=t.stateNode,l=r.ref;l===null&&(l=r.ref=sS(Za(t.memoizedProps,r))),zo===null&&(zo=[]),zo.push(i.bind(null,l))}}function mi(t,i,r){(t===nn&&(Zt===2||Zt===9)||t.cancelPendingCommit!==null)&&(Go(t,0),Vr(t,Dt,Ni,!1)),Mr(t,r),((Xt&2)===0||t!==nn)&&(t===nn&&((Xt&2)===0&&(Fs|=r),yn===4&&Vr(t,Dt,Ni,!1)),Da(t))}function Rx(t,i,r){if((Xt&6)!==0)throw Error(a(327));var l=!r&&(i&127)===0&&(i&t.expiredLanes)===0||yr(t,i),f=l?Pb(t,i):bp(t,i,!0),h=l;do{if(f===0){Po&&!l&&Vr(t,i,0,!1);break}else{if(r=t.current.alternate,h&&!Ub(r)){f=bp(t,i,!1),h=!1;continue}if(f===2){if(h=i,t.errorRecoveryDisabledLanes&h)var M=0;else M=t.pendingLanes&-536870913,M=M!==0?M:M&536870912?536870912:0;if(M!==0){i=M;e:{var w=t;f=hu;var B=w.current.memoizedState.isDehydrated;if(B&&(Go(w,M).flags|=256),M=bp(w,M,!1),M!==2&&M!==6){if(Sp&&!B){w.errorRecoveryDisabledLanes|=h,Fs|=h,f=4;break e}h=pi,pi=f,h!==null&&(pi===null?pi=h:pi.push.apply(pi,h))}f=M}if(h=!1,f!==2)continue}}if(f===1){Go(t,0),Vr(t,i,0,!0);break}e:{switch(l=t,h=f,h){case 0:case 1:throw Error(a(345));case 4:if((i&4194048)!==i&&(i&62914560)!==i)break;case 6:Vr(l,i,Ni,!Br);break e;case 2:pi=null;break;case 3:case 5:break;default:throw Error(a(329))}if((i&62914560)===i&&(f=cf+300-de(),10<f)){if(Vr(l,i,Ni,!Br),oo(l,0,!0)!==0)break e;Na=i,l.timeoutHandle=Xp(Cx.bind(null,l,r,pi,df,yp,i,Ni,Fs,Io,Br,h,"Throttled",-0,0),f);break e}Cx(l,r,pi,df,yp,i,Ni,Fs,Io,Br,h,null,-0,0)}}break}while(!0);Da(t)}function Cx(t,i,r,l,f,h,M,w,B,$,ue,xe,Z,oe){t.timeoutHandle=-1;var Ve=i.subtreeFlags,Je=(h&335544064)===h;if(xe=null,(Je||Ve&8192||(Ve&16785408)===16785408)&&(xe={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ya},Ci=null,Sx(i,h,xe),Je&&(Ve=xe,Je=t.containerInfo,Je=(Je.nodeType===9?Je:Je.ownerDocument).__reactViewTransition,Je!=null&&(Ve.count++,Ve.waitingForViewTransition=!0,Ve=Mu.bind(Ve),Je.finished.then(Ve,Ve))),Ve=(h&62914560)===h?cf-de():(h&4194048)===h?Tx-de():0,Ve=F1(xe,Ve),Ve!==null)){Na=h,t.cancelPendingCommit=Ve(Ix.bind(null,t,i,h,r,l,f,M,w,B,$,ue,xe,null,Z,oe)),Vr(t,h,M,!$);return}Ix(t,i,h,r,l,f,M,w,B,$,ue,xe)}function Ub(t){for(var i=t;;){var r=i.tag;if((r===0||r===11||r===15)&&i.flags&16384&&(r=i.updateQueue,r!==null&&(r=r.stores,r!==null)))for(var l=0;l<r.length;l++){var f=r[l],h=f.getSnapshot;f=f.value;try{if(!Ai(h(),f))return!1}catch{return!1}}if(r=i.child,i.subtreeFlags&16384&&r!==null)r.return=i,i=r;else{if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Vr(t,i,r,l){i=Ul(t,i),i&=~uf,i&=~Fs,t.suspendedLanes|=i,t.pingedLanes&=~i,l&&(t.warmLanes|=i),l=t.expirationTimes;for(var f=i;0<f;){var h=31-Ye(f),M=1<<h;l[h]=-1,f&=~M}r!==0&&Ol(t,r,i)}function pf(){return(Xt&6)===0?(mu(0),!1):!0}function Tp(){if(wt!==null){if(Zt===0)var t=wt.return;else t=wt,$a=bs=null,Lh(t),Ro=null,Jl=0,t=wt;for(;t!==null;)Qv(t.alternate,t),t=t.return;wt=null}}function Go(t,i){var r=t.timeoutHandle;return r!==-1&&(t.timeoutHandle=-1,i1(r)),r=t.cancelPendingCommit,r!==null&&(t.cancelPendingCommit=null,r()),Na=0,Tp(),nn=t,wt=r=Qa(t.current,null),Dt=i,Zt=0,wi=null,Br=!1,Po=yr(t,i),Sp=!1,Io=Ni=uf=Fs=Hr=yn=0,pi=hu=null,yp=!1,rr=Ul(t,i),yc(),r}function wx(t,i){St=null,be.H=Wc,i===Ao||i===Lc?(i=Ig(),Zt=3):i===xh?(i=Ig(),Zt=4):Zt=i===Yh?8:i!==null&&typeof i=="object"&&typeof i.then=="function"?6:1,wi=i,wt===null&&(yn=1,Yc(t,ji(i,t.current)))}function Nx(){var t=Wn.current;return t===null?!0:(Dt&4194048)===Dt?$n===null:(Dt&62914560)===Dt||(Dt&536870912)!==0?t===$n:!1}function Dx(){var t=be.H;return be.H=Wc,t===null?Wc:t}function Lx(){var t=be.A;return be.A=Db,t}function mf(){yn=4,Br||(Dt&4194048)!==Dt&&Wn.current!==null||(Po=!0),(Hr&134217727)===0&&(Fs&134217727)===0||nn===null||Vr(nn,Dt,Ni,!1)}function bp(t,i,r){var l=Xt;Xt|=2;var f=Dx(),h=Lx();(nn!==t||Dt!==i)&&(df=null,Go(t,i)),i=!1;var M=yn;e:do try{if(Zt!==0&&wt!==null){var w=wt,B=wi;switch(Zt){case 8:Tp(),M=6;break e;case 3:case 2:case 9:case 6:Wn.current===null&&(i=!0);var $=Zt;if(Zt=0,wi=null,Vo(t,w,B,$),r&&Po){M=0;break e}break;default:$=Zt,Zt=0,wi=null,Vo(t,w,B,$)}}Ob(),M=yn;break}catch(ue){wx(t,ue)}while(!0);return i&&t.shellSuspendCounter++,$a=bs=null,Xt=l,be.H=f,be.A=h,wt===null&&(nn=null,Dt=0,yc()),M}function Ob(){for(;wt!==null;)Ux(wt)}function Pb(t,i){var r=Xt;Xt|=2;var l=Dx(),f=Lx();nn!==t||Dt!==i?(df=null,ff=de()+500,Go(t,i)):Po=yr(t,i);e:do try{if(Zt!==0&&wt!==null){i=wt;var h=wi;t:switch(Zt){case 1:Zt=0,wi=null,Vo(t,i,h,1);break;case 2:case 9:if(Og(h)){Zt=0,wi=null,Ox(i);break}i=function(){Zt!==2&&Zt!==9||nn!==t||(Zt=7),Da(t)},h.then(i,i);break e;case 3:Zt=7;break e;case 4:Zt=5;break e;case 7:Og(h)?(Zt=0,wi=null,Ox(i)):(Zt=0,wi=null,Vo(t,i,h,7));break;case 5:var M=null;switch(wt.tag){case 26:M=wt.memoizedState;case 5:case 27:var w=wt;if(M?bS(M):w.stateNode.complete){Zt=0,wi=null;var B=w.sibling;if(B!==null)wt=B;else{var $=w.return;$!==null?(wt=$,_f($)):wt=null}break t}}Zt=0,wi=null,Vo(t,i,h,5);break;case 6:Zt=0,wi=null,Vo(t,i,h,6);break;case 8:Tp(),yn=6;break e;default:throw Error(a(462))}}Ib();break}catch(ue){wx(t,ue)}while(!0);return $a=bs=null,be.H=l,be.A=f,Xt=r,wt!==null?0:(nn=null,Dt=0,yc(),yn)}function Ib(){for(;wt!==null&&!Oe();)Ux(wt)}function Ux(t){var i=Zv(t.alternate,t,rr);t.memoizedProps=t.pendingProps,i===null?_f(t):wt=i}function Ox(t){var i=t,r=i.alternate;switch(i.tag){case 15:case 0:i=Vv(r,i,i.pendingProps,i.type,void 0,Dt);break;case 11:i=Vv(r,i,i.pendingProps,i.type.render,i.ref,Dt);break;case 5:Lh(i);var l=i;l===Bn&&(bt?(Rc(l),l.tag===5&&l.stateNode!=null&&(on=l.stateNode)):(Rc(l),bt=!0));default:Qv(r,i),i=wt=Eg(i,rr),i=Zv(r,i,rr)}t.memoizedProps=t.pendingProps,i===null?_f(t):wt=i}function Vo(t,i,r,l){$a=bs=null,Lh(i),Ro=null,Jl=0;var f=i.return;try{if(Eb(t,f,i,r,Dt)){yn=1,Yc(t,ji(r,t.current)),wt=null;return}}catch(h){if(f!==null)throw wt=f,h;yn=1,Yc(t,ji(r,t.current)),wt=null;return}i.flags&32768?(bt||l===1?t=!0:Po||(Dt&536870912)!==0?t=!1:(Br=t=!0,(l===2||l===9||l===3||l===6)&&(l=Wn.current,l!==null&&l.tag===13&&(l.flags|=16384))),Px(i,t)):_f(i)}function _f(t){var i=t;do{if((i.flags&32768)!==0){Px(i,Br);return}t=i.return;var r=Rb(i.alternate,i,rr);if(r!==null){wt=r;return}if(i=i.sibling,i!==null){wt=i;return}wt=i=t}while(i!==null);yn===0&&(yn=5)}function Px(t,i){do{var r=Cb(t.alternate,t);if(r!==null){r.flags&=32767,wt=r;return}if(r=t.return,r!==null&&(r.flags|=32768,r.subtreeFlags=0,r.deletions=null),!i&&(t=t.sibling,t!==null)){wt=t;return}wt=t=r}while(t!==null);yn=6,wt=null}function Ix(t,i,r,l,f,h,M,w,B,$,ue,xe){t.cancelPendingCommit=null;do gf();while(mn!==0);if((Xt&6)!==0)throw Error(a(327));if(i!==null){if(i===t.current)throw Error(a(177));t===nn&&(wt=nn=null,Dt=0),zs=i,ha=t,Na=r,Ep=f,bx=l,Fb(t,i,r,M,w,B,xe)}}function Fb(t,i,r,l,f,h,M){var w=i.lanes|i.childLanes;if(Mp=w,w|=sh,co(t,r,w,l,f,h),zo=null,(r&335544064)===r?(Bo=fb(t),l=10262):(Bo=null,l=10256),(i.subtreeFlags&l)!==0||(i.flags&l)!==0?(t.callbackNode=null,t.callbackPriority=0,kb(me,function(){return wp(),null})):(t.callbackNode=null,t.callbackPriority=0),tf=!1,l=(i.flags&13878)!==0,(i.subtreeFlags&13878)!==0||l){l=be.T,be.T=null,f=ke.p,ke.p=2,h=Xt,Xt|=4;try{wb(t,i,r)}finally{Xt=h,ke.p=f,be.T=l}}mn=1,tf?Fo=u1(M,t.containerInfo,Bo,Ap,Rp,Bb,Cp,wp,zb):(Ap(),Rp(),Cp())}function zb(t){if(mn!==0){var i=ha.onRecoverableError;i(t,{componentStack:null})}}function Bb(){mn===3&&(mn=0,vx(zs,ha),mn=4)}function Ap(){if(mn===1){mn=0;var t=ha,i=zs,r=Na,l=(i.flags&13878)!==0;if((i.subtreeFlags&13878)!==0||l){l=be.T,be.T=null;var f=ke.p;ke.p=2;var h=Xt;Xt|=4;try{cu=rf=!1,_x(i,t,r),r=Gp;var M=hg(t.containerInfo),w=r.focusedElem,B=r.selectionRange;if(M!==w&&w&&w.ownerDocument&&dg(w.ownerDocument.documentElement,w)){if(B!==null&&th(w)){var $=B.start,ue=B.end;if(ue===void 0&&(ue=$),"selectionStart"in w)w.selectionStart=$,w.selectionEnd=Math.min(ue,w.value.length);else{var xe=w.ownerDocument||document,Z=xe&&xe.defaultView||window;if(Z.getSelection){var oe=Z.getSelection(),Ve=w.textContent.length,Je=Math.min(B.start,Ve),yt=B.end===void 0?Je:Math.min(B.end,Ve);!oe.extend&&Je>yt&&(M=yt,yt=Je,Je=M);var J=fg(w,Je),W=fg(w,yt);if(J&&W&&(oe.rangeCount!==1||oe.anchorNode!==J.node||oe.anchorOffset!==J.offset||oe.focusNode!==W.node||oe.focusOffset!==W.offset)){var ne=xe.createRange();ne.setStart(J.node,J.offset),oe.removeAllRanges(),Je>yt?(oe.addRange(ne),oe.extend(W.node,W.offset)):(ne.setEnd(W.node,W.offset),oe.addRange(ne))}}}}for(xe=[],oe=w;oe=oe.parentNode;)oe.nodeType===1&&xe.push({element:oe,left:oe.scrollLeft,top:oe.scrollTop});for(typeof w.focus=="function"&&w.focus(),w=0;w<xe.length;w++){var ge=xe[w];ge.element.scrollLeft=ge.left,ge.element.scrollTop=ge.top}}Ko=!!Hp,Gp=Hp=null}finally{Xt=h,ke.p=f,be.T=l}}t.current=i,mn=2}}function Rp(){if(mn===2){mn=0;var t=ha,i=zs,r=(i.flags&8772)!==0;if((i.subtreeFlags&8772)!==0||r){r=be.T,be.T=null;var l=ke.p;ke.p=2;var f=Xt;Xt|=4;try{cx(t,i.alternate,i)}finally{Xt=f,ke.p=l,be.T=r}}mn=3}}function Cp(){if(mn===4||mn===3){mn=0;var t=Fo;Fo=null,ze();var i=ha,r=zs,l=Na,f=bx,h=(l&335544064)===l?10262:10256;if((r.subtreeFlags&h)!==0||(r.flags&h)!==0?mn=5:(mn=0,zs=ha=null,Fx(i,i.pendingLanes)),h=i.pendingLanes,h===0&&(Gr=null),fo(l),r=r.stateNode,at&&typeof at.onCommitFiberRoot=="function")try{at.onCommitFiberRoot(et,r,void 0,(r.current.flags&128)===128)}catch{}if(f!==null){r=be.T,h=ke.p,ke.p=2,be.T=null;try{for(var M=i.onRecoverableError,w=0;w<f.length;w++){var B=f[w];M(B.value,{componentStack:B.stack})}}finally{be.T=r,ke.p=h}}if(f=zo,M=Bo,Bo=null,f!==null&&(zo=null,M===null&&(M=[]),t!==null))for(B=0;B<f.length;B++)r=(0,f[B])(M),r!==void 0&&t.finished.finally(r);(Na&3)!==0&&gf(),Da(i),h=i.pendingLanes,(l&261930)!==0&&(h&42)!==0?i===hf?pu++:(pu=0,hf=i):(pu=0,hf=null),mu(0)}}function Fx(t,i){(t.pooledCacheLanes&=i)===0&&(i=t.pooledCache,i!=null&&(t.pooledCache=null,Zl(i)))}function gf(){return Fo!==null&&(Fo.skipTransition(),Fo=null),Ap(),Rp(),Cp(),wp()}function wp(){if(mn!==5)return!1;var t=ha,i=Mp;Mp=0;var r=fo(Na),l=be.T,f=ke.p;try{ke.p=32>r?32:r,be.T=null,r=Ep,Ep=null;var h=ha,M=Na;if(mn=0,zs=ha=null,Na=0,(Xt&6)!==0)throw Error(a(331));var w=Xt;if(Xt|=4,Mx(h.current),xx(h,h.current,M,r),Xt=w,mu(0,!1),at&&typeof at.onPostCommitFiberRoot=="function")try{at.onPostCommitFiberRoot(et,h)}catch{}return!0}finally{ke.p=f,be.T=l,Fx(t,i)}}function zx(t,i,r){i=ji(r,i),i=Wh(t.stateNode,i,2),t=Ur(t,i,2),t!==null&&(Mr(t,2),Da(t))}function Kt(t,i,r){if(t.tag===3)zx(t,t,r);else for(;i!==null;){if(i.tag===3){zx(i,t,r);break}else if(i.tag===1){var l=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(Gr===null||!Gr.has(l))){t=ji(r,t),r=Ov(2),l=Ur(i,r,2),l!==null&&(Pv(r,l,i,t),Mr(l,2),Da(l));break}}i=i.return}}function Np(t,i,r){var l=t.pingCache;if(l===null){l=t.pingCache=new Lb;var f=new Set;l.set(i,f)}else f=l.get(i),f===void 0&&(f=new Set,l.set(i,f));f.has(r)||(Sp=!0,f.add(r),t=Hb.bind(null,t,i,r),i.then(t,t))}function Hb(t,i,r){var l=t.pingCache;l!==null&&l.delete(i),t.pingedLanes|=t.suspendedLanes&r,t.warmLanes&=~r,nn===t&&(Dt&r)===r&&((yn===4||yn===3&&(Dt&62914560)===Dt&&300>de()-cf)&&(Xt&2)===0?Go(t,0):uf|=r,Io===Dt&&(Io=0)),Da(t)}function Bx(t,i){i===0&&(i=lo()),t=Ms(t,i),t!==null&&(Mr(t,i),Da(t))}function Gb(t){var i=t.memoizedState,r=0;i!==null&&(r=i.retryLane),Bx(t,r)}function Vb(t,i){var r=0;switch(t.tag){case 31:case 13:var l=t.stateNode,f=t.memoizedState;f!==null&&(r=f.retryLane);break;case 19:l=t.stateNode;break;case 22:l=t.stateNode._retryCache;break;default:throw Error(a(314))}l!==null&&l.delete(i),Bx(t,r)}function kb(t,i){return Re(t,i)}var ko=null,Xo=null,Dp=!1,vf=!1,Lp=!1,kr=0;function Da(t){t!==Xo&&t.next===null&&(Xo===null?ko=Xo=t:Xo=Xo.next=t),vf=!0,Dp||(Dp=!0,qb())}function mu(t,i){if(!Lp&&vf){Lp=!0;do for(var r=!1,l=ko;l!==null;){if(t!==0){var f=l.pendingLanes;if(f===0)var h=0;else{var M=l.suspendedLanes,w=l.pingedLanes;h=(1<<31-Ye(42|t)+1)-1,h&=f&~(M&~w),h=h&201326741?h&201326741|1:h?h|2:0}h!==0&&(r=!0,kx(l,h))}else h=Dt,h=oo(l,l===nn?h:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(h&3)===0||yr(l,h)||(r=!0,kx(l,h));l=l.next}while(r);Lp=!1}}function Xb(){Hx()}function Hx(){vf=Dp=!1;var t=0;kr!==0&&n1()&&(t=kr);for(var i=de(),r=null,l=ko;l!==null;){var f=l.next,h=Gx(l,i);h===0?(l.next=null,r===null?ko=f:r.next=f,f===null&&(Xo=r)):(r=l,(t!==0||(h&3)!==0)&&(vf=!0)),l=f}mn!==0&&mn!==5||mu(t),kr!==0&&(kr=0)}function Gx(t,i){for(var r=t.suspendedLanes,l=t.pingedLanes,f=t.expirationTimes,h=t.pendingLanes&-62914561;0<h;){var M=31-Ye(h),w=1<<M,B=f[M];B===-1?((w&r)===0||(w&l)!==0)&&(f[M]=Wa(w,i)):B<=i&&(t.expiredLanes|=w),h&=~w}if(i=nn,r=Dt,r=oo(t,t===i?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),l=t.callbackNode,r===0||t===i&&(Zt===2||Zt===9)||t.cancelPendingCommit!==null)return l!==null&&l!==null&&Me(l),t.callbackNode=null,t.callbackPriority=0;if((r&3)===0||yr(t,r)){if(i=r&-r,i===t.callbackPriority)return i;switch(l!==null&&Me(l),fo(r)){case 2:case 8:r=V;break;case 32:r=me;break;case 268435456:r=Ie;break;default:r=me}return l=Vx.bind(null,t),r=Re(r,l),t.callbackPriority=i,t.callbackNode=r,i}return l!==null&&l!==null&&Me(l),t.callbackPriority=2,t.callbackNode=null,2}function Vx(t,i){if(mn!==0&&mn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var r=t.callbackNode;if(gf()&&t.callbackNode!==r)return null;var l=Dt;return l=oo(t,t===nn?l:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),l===0?null:(Rx(t,l,i),Gx(t,de()),t.callbackNode!=null&&t.callbackNode===r?Vx.bind(null,t):null)}function kx(t,i){if(gf())return null;Rx(t,i,!0)}function qb(){a1(function(){(Xt&6)!==0?Re(Pe,Xb):Hx()})}function Up(){if(kr===0){var t=Cs;t===0&&(t=dn,dn<<=1,(dn&261888)===0&&(dn=256)),kr=t}return kr}function Xx(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:hc(t)}function Wb(t,i,r,l,f){if(i==="submit"&&r&&r.stateNode===f){var h=Xx((f[Xn]||null).action),M=l.submitter;M&&(i=(i=M[Xn]||null)?Xx(i.formAction):M.getAttribute("formAction"),i!==null&&(h=i,M=null));var w=new gc("action","action",null,l,f);t.push({event:w,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(kr!==0){var B=new FormData(f,M);Gh(r,{pending:!0,data:B,method:f.method,action:h},null,B)}}else typeof h=="function"&&(w.preventDefault(),B=new FormData(f,M),Gh(r,{pending:!0,data:B,method:f.method,action:h},h,B))},currentTarget:f}]})}}for(var Op=0;Op<rh.length;Op++){var Pp=rh[Op],Yb=Pp.toLowerCase(),jb=Pp[0].toUpperCase()+Pp.slice(1);ua(Yb,"on"+jb)}ua(_g,"onAnimationEnd"),ua(gg,"onAnimationIteration"),ua(vg,"onAnimationStart"),ua("dblclick","onDoubleClick"),ua("focusin","onFocus"),ua("focusout","onBlur"),ua(ib,"onTransitionRun"),ua(ab,"onTransitionStart"),ua(rb,"onTransitionCancel"),ua(xg,"onTransitionEnd"),pn("onMouseEnter",["mouseout","mouseover"]),pn("onMouseLeave",["mouseout","mouseover"]),pn("onPointerEnter",["pointerout","pointerover"]),pn("onPointerLeave",["pointerout","pointerover"]),Ut("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ut("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ut("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ut("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ut("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ut("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var _u="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Zb=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(_u));function qx(t,i){i=(i&4)!==0;for(var r=0;r<t.length;r++){var l=t[r],f=l.event;l=l.listeners;e:{var h=void 0;if(i)for(var M=l.length-1;0<=M;M--){var w=l[M],B=w.instance,$=w.currentTarget;if(w=w.listener,B!==h&&f.isPropagationStopped())break e;h=w,f.currentTarget=$;try{h(f)}catch(ue){Sc(ue)}f.currentTarget=null,h=B}else for(M=0;M<l.length;M++){if(w=l[M],B=w.instance,$=w.currentTarget,w=w.listener,B!==h&&f.isPropagationStopped())break e;h=w,f.currentTarget=$;try{h(f)}catch(ue){Sc(ue)}f.currentTarget=null,h=B}}}}function Nt(t,i){var r=i[q];r===void 0&&(r=i[q]=new Set);var l=t+"__bubble";r.has(l)||(Wx(i,t,2,!1),r.add(l))}function Ip(t,i,r){var l=0;i&&(l|=4),Wx(r,t,l,i)}var xf="_reactListening"+Math.random().toString(36).slice(2);function Fp(t){if(!t[xf]){t[xf]=!0,hn.forEach(function(r){r!=="selectionchange"&&(Zb.has(r)||Ip(r,!1,t),Ip(r,!0,t))});var i=t.nodeType===9?t:t.ownerDocument;i===null||i[xf]||(i[xf]=!0,Ip("selectionchange",!1,i))}}function Wx(t,i,r,l){switch(PS(i)){case 2:var f=G1;break;case 8:f=V1;break;default:f=im}r=f.bind(null,i,r,t),f=void 0,!qd||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(f=!0),l?f!==void 0?t.addEventListener(i,r,{capture:!0,passive:f}):t.addEventListener(i,r,!0):f!==void 0?t.addEventListener(i,r,{passive:f}):t.addEventListener(i,r,!1)}function zp(t,i,r,l,f){var h=l;if((i&1)===0&&(i&2)===0&&l!==null)e:for(;;){if(l===null)return;var M=l.tag;if(M===3||M===4){var w=l.stateNode.containerInfo;if(w===f)break;if(M===4)for(M=l.return;M!==null;){var B=M.tag;if((B===3||B===4)&&M.stateNode.containerInfo===f)return;M=M.return}for(;w!==null;){if(M=Ge(w),M===null)return;if(B=M.tag,B===5||B===6||B===26||B===27){l=h=M;continue e}w=w.parentNode}}l=l.return}W_(function(){var $=h,ue=kd(r),xe=[];e:{var Z=Sg.get(t);if(Z!==void 0){var oe=gc,Ve=t;switch(t){case"keypress":if(mc(r)===0)break e;case"keydown":case"keyup":oe=UT;break;case"focusin":Ve="focus",oe=Zd;break;case"focusout":Ve="blur",oe=Zd;break;case"beforeblur":case"afterblur":oe=Zd;break;case"click":if(r.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":oe=Z_;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":oe=yT;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":oe=zT;break;case _g:case gg:case vg:oe=TT;break;case xg:oe=HT;break;case"scroll":case"scrollend":oe=xT;break;case"wheel":oe=VT;break;case"copy":case"cut":case"paste":oe=AT;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":oe=Q_;break;case"submit":oe=IT;break;case"toggle":case"beforetoggle":oe=XT}var Je=(i&4)!==0,yt=!Je&&(t==="scroll"||t==="scrollend"),J=Je?Z!==null?Z+"Capture":null:Z;Je=[];for(var W=$,ne;W!==null;){var ge=W;if(ne=ge.stateNode,ge=ge.tag,ge!==5&&ge!==26&&ge!==27||ne===null||J===null||(ge=zl(W,J),ge!=null&&Je.push(gu(W,ge,ne))),yt)break;W=W.return}0<Je.length&&(Z=new oe(Z,Ve,null,r,ue),xe.push({event:Z,listeners:Je}))}}if((i&7)===0){e:{if(oe=t==="mouseover"||t==="pointerover",Z=t==="mouseout"||t==="pointerout",oe&&r!==Vd&&(Ve=r.relatedTarget||r.fromElement)&&(Ge(Ve)||Ve[N]))break e;(Z||oe)&&(Ve=ue.window===ue?ue:(oe=ue.ownerDocument)?oe.defaultView||oe.parentWindow:window,Z?(oe=r.relatedTarget||r.toElement,Z=$,oe=oe?Ge(oe):null,oe!==null&&(yt=u(oe),Je=oe.tag,oe!==yt||Je!==5&&Je!==27&&Je!==6)&&(oe=null)):(Z=null,oe=$),Z!==oe&&(Je=Z_,ge="onMouseLeave",J="onMouseEnter",W="mouse",(t==="pointerout"||t==="pointerover")&&(Je=Q_,ge="onPointerLeave",J="onPointerEnter",W="pointer"),yt=Z==null?Ve:lt(Z),ne=oe==null?Ve:lt(oe),Ve=new Je(ge,W+"leave",Z,r,ue),Ve.target=yt,Ve.relatedTarget=ne,ge=null,Ge(ue)===$&&(Je=new Je(J,W+"enter",oe,r,ue),Je.target=ne,Je.relatedTarget=yt,ge=Je),yt=ge,Je=Z&&oe?I(Z,oe,Kb):null,Z!==null&&Yx(xe,Ve,Z,Je,!1),oe!==null&&yt!==null&&Yx(xe,yt,oe,Je,!0)))}e:{if(Z=$?lt($):window,oe=Z.nodeName&&Z.nodeName.toLowerCase(),oe==="select"||oe==="input"&&Z.type==="file")var je=rg;else if(ig(Z))if(sg)je=eb;else{je=JT;var Lt=QT}else oe=Z.nodeName,!oe||oe.toLowerCase()!=="input"||Z.type!=="checkbox"&&Z.type!=="radio"?$&&Gd($.elementType)&&(je=rg):je=$T;if(je&&(je=je(t,$))){ag(xe,je,r,ue);break e}Lt&&Lt(t,Z,$)}switch(Lt=$?lt($):window,t){case"focusin":(ig(Lt)||Lt.contentEditable==="true")&&(vo=Lt,nh=$,Wl=null);break;case"focusout":Wl=nh=vo=null;break;case"mousedown":ih=!0;break;case"contextmenu":case"mouseup":case"dragend":ih=!1,pg(xe,r,ue);break;case"selectionchange":if(nb)break;case"keydown":case"keyup":pg(xe,r,ue)}var it;if(Qd)e:{switch(t){case"compositionstart":var ut="onCompositionStart";break e;case"compositionend":ut="onCompositionEnd";break e;case"compositionupdate":ut="onCompositionUpdate";break e}ut=void 0}else go?tg(t,r)&&(ut="onCompositionEnd"):t==="keydown"&&r.keyCode===229&&(ut="onCompositionStart");ut&&(J_&&r.locale!=="ko"&&(go||ut!=="onCompositionStart"?ut==="onCompositionEnd"&&go&&(it=Y_()):(Tr=ue,Wd="value"in Tr?Tr.value:Tr.textContent,go=!0)),Lt=Sf($,ut),0<Lt.length&&(ut=new K_(ut,t,null,r,ue),xe.push({event:ut,listeners:Lt}),it?ut.data=it:(it=ng(r),it!==null&&(ut.data=it)))),(it=WT?YT(t,r):jT(t,r))&&(ut=Sf($,"onBeforeInput"),0<ut.length&&(Lt=new K_("onBeforeInput","beforeinput",null,r,ue),xe.push({event:Lt,listeners:ut}),Lt.data=it)),Wb(xe,t,$,r,ue)}qx(xe,i)})}function gu(t,i,r){return{instance:t,listener:i,currentTarget:r}}function Sf(t,i){for(var r=i+"Capture",l=[];t!==null;){var f=t,h=f.stateNode;if(f=f.tag,f!==5&&f!==26&&f!==27||h===null||(f=zl(t,r),f!=null&&l.unshift(gu(t,f,h)),f=zl(t,i),f!=null&&l.push(gu(t,f,h))),t.tag===3)return l;t=t.return}return[]}function Kb(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Yx(t,i,r,l,f){for(var h=i._reactName,M=[];r!==null&&r!==l;){var w=r,B=w.alternate,$=w.stateNode;if(w=w.tag,B!==null&&B===l)break;w!==5&&w!==26&&w!==27||$===null||(B=$,f?($=zl(r,h),$!=null&&M.unshift(gu(r,$,B))):f||($=zl(r,h),$!=null&&M.push(gu(r,$,B)))),r=r.return}M.length!==0&&t.push({event:i,listeners:M})}var Qb=/\r\n?/g,Jb=/\u0000|\uFFFD/g;function jx(t){return(typeof t=="string"?t:""+t).replace(Qb,`
`).replace(Jb,"")}function Zx(t,i){return i=jx(i),jx(t)===i}function Qt(t,i,r,l,f,h){switch(r){case"children":if(typeof l=="string")i==="body"||i==="textarea"&&l===""||po(t,l);else if(typeof l=="number"||typeof l=="bigint")i!=="body"&&po(t,""+l);else return;break;case"className":Xi(t,"class",l);break;case"tabIndex":Xi(t,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":Xi(t,r,l);break;case"style":X_(t,l,h);return;case"data":if(i!=="object"){Xi(t,"data",l);break}case"src":case"href":if(l===""&&(i!=="a"||r!=="href")){t.removeAttribute(r);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){t.removeAttribute(r);break}l=hc(l),t.setAttribute(r,l);break;case"action":case"formAction":if(typeof l=="function"){t.setAttribute(r,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof h=="function"&&(r==="formAction"?(i!=="input"&&Qt(t,i,"name",f.name,f,null),Qt(t,i,"formEncType",f.formEncType,f,null),Qt(t,i,"formMethod",f.formMethod,f,null),Qt(t,i,"formTarget",f.formTarget,f,null)):(Qt(t,i,"encType",f.encType,f,null),Qt(t,i,"method",f.method,f,null),Qt(t,i,"target",f.target,f,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){t.removeAttribute(r);break}l=hc(l),t.setAttribute(r,l);break;case"onClick":l!=null&&(t.onclick=ya);return;case"onScroll":l!=null&&Nt("scroll",t);return;case"onScrollEnd":l!=null&&Nt("scrollend",t);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(a(61));if(r=l.__html,r!=null){if(f.children!=null)throw Error(a(60));h?.__html!==r&&(t.innerHTML=r)}}break;case"multiple":t.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":t.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){t.removeAttribute("xlink:href");break}r=hc(l),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",r);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(r,l):t.removeAttribute(r);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(r,""):t.removeAttribute(r);break;case"capture":case"download":l===!0?t.setAttribute(r,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(r,l):t.removeAttribute(r);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?t.setAttribute(r,l):t.removeAttribute(r);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?t.removeAttribute(r):t.setAttribute(r,l);break;case"popover":Nt("beforetoggle",t),Nt("toggle",t),bi(t,"popover",l);break;case"xlinkActuate":gt(t,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":gt(t,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":gt(t,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":gt(t,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":gt(t,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":gt(t,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":gt(t,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":gt(t,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":gt(t,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":bi(t,"is",l);break;case"innerText":case"textContent":return;default:if(!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")r=gT.get(r)||r,bi(t,r,l);else return}ct=!0}function Bp(t,i,r,l,f,h){switch(r){case"style":X_(t,l,h);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(a(61));if(r=l.__html,r!=null){if(f.children!=null)throw Error(a(60));h?.__html!==r&&(t.innerHTML=r)}}break;case"children":if(typeof l=="string")po(t,l);else if(typeof l=="number"||typeof l=="bigint")po(t,""+l);else return;break;case"onScroll":l!=null&&Nt("scroll",t);return;case"onScrollEnd":l!=null&&Nt("scrollend",t);return;case"onClick":l!=null&&(t.onclick=ya);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!jt.hasOwnProperty(r))e:{if(r[0]==="o"&&r[1]==="n"&&(f=r.endsWith("Capture"),h=r.slice(2,f?r.length-7:void 0),i=t[Xn]||null,i=i!=null?i[r]:null,typeof i=="function"&&t.removeEventListener(h,i,f),typeof l=="function")){typeof i!="function"&&i!==null&&(r in t?t[r]=null:t.hasAttribute(r)&&t.removeAttribute(r)),t.addEventListener(h,l,f);break e}ct=!0,r in t?t[r]=l:l===!0?t.setAttribute(r,""):bi(t,r,l)}return}ct=!0}function Zn(t,i,r){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Nt("error",t),Nt("load",t);var l=!1,f=!1,h;for(h in r)if(r.hasOwnProperty(h)){var M=r[h];if(M!=null)switch(h){case"src":l=!0;break;case"srcSet":f=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:Qt(t,i,h,M,r,null)}}f&&Qt(t,i,"srcSet",r.srcSet,r,null),l&&Qt(t,i,"src",r.src,r,null);return;case"input":Nt("invalid",t);var w=h=M=f=null,B=null,$=null;for(l in r)if(r.hasOwnProperty(l)){var ue=r[l];if(ue!=null)switch(l){case"name":f=ue;break;case"type":M=ue;break;case"checked":B=ue;break;case"defaultChecked":$=ue;break;case"value":h=ue;break;case"defaultValue":w=ue;break;case"children":case"dangerouslySetInnerHTML":if(ue!=null)throw Error(a(137,i));break;default:Qt(t,i,l,ue,r,null)}}H_(t,h,w,B,$,M,f,!1);return;case"select":Nt("invalid",t),l=M=h=null;for(f in r)if(r.hasOwnProperty(f)&&(w=r[f],w!=null))switch(f){case"value":h=w;break;case"defaultValue":M=w;break;case"multiple":l=w;default:Qt(t,i,f,w,r,null)}i=h,r=M,t.multiple=!!l,i!=null?ho(t,!!l,i,!1):r!=null&&ho(t,!!l,r,!0);return;case"textarea":Nt("invalid",t),h=f=l=null;for(M in r)if(r.hasOwnProperty(M)&&(w=r[M],w!=null))switch(M){case"value":l=w;break;case"defaultValue":f=w;break;case"children":h=w;break;case"dangerouslySetInnerHTML":if(w!=null)throw Error(a(91));break;default:Qt(t,i,M,w,r,null)}V_(t,l,f,h);return;case"option":for(B in r)r.hasOwnProperty(B)&&(l=r[B],l!=null)&&(B==="selected"?t.selected=l&&typeof l!="function"&&typeof l!="symbol":Qt(t,i,B,l,r,null));return;case"dialog":Nt("beforetoggle",t),Nt("toggle",t),Nt("cancel",t),Nt("close",t);break;case"iframe":case"object":Nt("load",t);break;case"video":case"audio":for(l=0;l<_u.length;l++)Nt(_u[l],t);break;case"image":Nt("error",t),Nt("load",t);break;case"details":Nt("toggle",t);break;case"embed":case"source":case"link":Nt("error",t),Nt("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for($ in r)if(r.hasOwnProperty($)&&(l=r[$],l!=null))switch($){case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:Qt(t,i,$,l,r,null)}return;default:if(Gd(i)){for(ue in r)r.hasOwnProperty(ue)&&(l=r[ue],l!==void 0&&Bp(t,i,ue,l,r,void 0));return}}for(w in r)r.hasOwnProperty(w)&&(l=r[w],l!=null&&Qt(t,i,w,l,r,null))}var $b={};function e1(t,i,r,l){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var f=null,h=null,M=null,w=null,B=null,$=null,ue=null;for(oe in r){var xe=r[oe];if(r.hasOwnProperty(oe)&&xe!=null)switch(oe){case"checked":break;case"value":break;case"defaultValue":B=xe;default:l.hasOwnProperty(oe)||Qt(t,i,oe,null,l,xe)}}for(var Z in l){var oe=l[Z];if(xe=r[Z],l.hasOwnProperty(Z)&&(oe!=null||xe!=null))switch(Z){case"type":oe!==xe&&(ct=!0),h=oe;break;case"name":oe!==xe&&(ct=!0),f=oe;break;case"checked":oe!==xe&&(ct=!0),$=oe;break;case"defaultChecked":oe!==xe&&(ct=!0),ue=oe;break;case"value":oe!==xe&&(ct=!0),M=oe;break;case"defaultValue":oe!==xe&&(ct=!0),w=oe;break;case"children":case"dangerouslySetInnerHTML":if(oe!=null)throw Error(a(137,i));break;default:oe!==xe&&Qt(t,i,Z,oe,l,xe)}}Bd(t,M,w,B,$,ue,h,f);return;case"select":oe=M=w=Z=null;for(h in r)if(B=r[h],r.hasOwnProperty(h)&&B!=null)switch(h){case"value":break;case"multiple":oe=B;default:l.hasOwnProperty(h)||Qt(t,i,h,null,l,B)}for(f in l)if(h=l[f],B=r[f],l.hasOwnProperty(f)&&(h!=null||B!=null))switch(f){case"value":h!==B&&(ct=!0),Z=h;break;case"defaultValue":h!==B&&(ct=!0),w=h;break;case"multiple":h!==B&&(ct=!0),M=h;default:h!==B&&Qt(t,i,f,h,l,B)}i=w,r=M,l=oe,Z!=null?ho(t,!!r,Z,!1):!!l!=!!r&&(i!=null?ho(t,!!r,i,!0):ho(t,!!r,r?[]:"",!1));return;case"textarea":oe=Z=null;for(w in r)if(f=r[w],r.hasOwnProperty(w)&&f!=null&&!l.hasOwnProperty(w))switch(w){case"value":break;case"children":break;default:Qt(t,i,w,null,l,f)}for(M in l)if(f=l[M],h=r[M],l.hasOwnProperty(M)&&(f!=null||h!=null))switch(M){case"value":f!==h&&(ct=!0),Z=f;break;case"defaultValue":f!==h&&(ct=!0),oe=f;break;case"children":break;case"dangerouslySetInnerHTML":if(f!=null)throw Error(a(91));break;default:f!==h&&Qt(t,i,M,f,l,h)}G_(t,Z,oe);return;case"option":for(var Ve in r)Z=r[Ve],r.hasOwnProperty(Ve)&&Z!=null&&!l.hasOwnProperty(Ve)&&(Ve==="selected"?t.selected=!1:Qt(t,i,Ve,null,l,Z));for(B in l)Z=l[B],oe=r[B],l.hasOwnProperty(B)&&Z!==oe&&(Z!=null||oe!=null)&&(B==="selected"?(Z!==oe&&(ct=!0),t.selected=Z&&typeof Z!="function"&&typeof Z!="symbol"):Qt(t,i,B,Z,l,oe));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Je in r)Z=r[Je],r.hasOwnProperty(Je)&&Z!=null&&!l.hasOwnProperty(Je)&&Qt(t,i,Je,null,l,Z);for($ in l)if(Z=l[$],oe=r[$],l.hasOwnProperty($)&&Z!==oe&&(Z!=null||oe!=null))switch($){case"children":case"dangerouslySetInnerHTML":if(Z!=null)throw Error(a(137,i));break;default:Qt(t,i,$,Z,l,oe)}return;default:if(Gd(i)){for(var yt in r)Z=r[yt],r.hasOwnProperty(yt)&&Z!==void 0&&!l.hasOwnProperty(yt)&&Bp(t,i,yt,void 0,l,Z);for(ue in l)Z=l[ue],oe=r[ue],!l.hasOwnProperty(ue)||Z===oe||Z===void 0&&oe===void 0||Bp(t,i,ue,Z,l,oe);return}}for(var J in r)Z=r[J],r.hasOwnProperty(J)&&Z!=null&&!l.hasOwnProperty(J)&&Qt(t,i,J,null,l,Z);for(xe in l)Z=l[xe],oe=r[xe],!l.hasOwnProperty(xe)||Z===oe||Z==null&&oe==null||Qt(t,i,xe,Z,l,oe)}function Kx(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function t1(){if(typeof performance.getEntriesByType=="function"){for(var t=0,i=0,r=performance.getEntriesByType("resource"),l=0;l<r.length;l++){var f=r[l],h=f.transferSize,M=f.initiatorType,w=f.duration;if(h&&w&&Kx(M)){for(M=0,w=f.responseEnd,l+=1;l<r.length;l++){var B=r[l],$=B.startTime;if($>w)break;var ue=B.transferSize,xe=B.initiatorType;ue&&Kx(xe)&&(B=B.responseEnd,M+=ue*(B<w?1:(w-$)/(B-$)))}if(--l,i+=8*(h+M)/(f.duration/1e3),t++,10<t)break}}if(0<t)return i/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Hp=null,Gp=null;function vu(t){return t.nodeType===9?t:t.ownerDocument}function Qx(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Jx(t,i){if(t===0)switch(i){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&i==="foreignObject"?0:t}function $x(t,i,r,l){return r=vu(r).createElement(t),r[Un]=l,r[Xn]=i,Zn(r,t,i),Be(r),r}function Vp(t,i){return t==="textarea"||t==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.children=="bigint"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var kp=null;function n1(){var t=window.event;return t&&t.type==="popstate"?t===kp?!1:(kp=t,!0):(kp=null,!1)}var Xp=typeof setTimeout=="function"?setTimeout:void 0,i1=typeof clearTimeout=="function"?clearTimeout:void 0,eS=typeof Promise=="function"?Promise:void 0,tS=typeof requestAnimationFrame=="function"?requestAnimationFrame:Xp,a1=typeof queueMicrotask=="function"?queueMicrotask:typeof eS<"u"?function(t){return eS.resolve(null).then(t).catch(r1)}:Xp;function r1(t){setTimeout(function(){throw t})}function Xr(t){return t==="head"}function nS(t,i){var r=i,l=0;do{var f=r.nextSibling;if(t.removeChild(r),f&&f.nodeType===8)if(r=f.data,r==="/$"||r==="/&"){if(l===0){t.removeChild(f),Qo(i);return}l--}else if(r==="$"||r==="$?"||r==="$~"||r==="$!"||r==="&")l++;else if(r==="html")Jp(t.ownerDocument.documentElement);else if(r==="head"){r=t.ownerDocument.head,Jp(r);for(var h=r.firstChild;h;){var M=h.nextSibling,w=h.nodeName;h[Le]||w==="SCRIPT"||w==="STYLE"||w==="LINK"&&h.rel.toLowerCase()==="stylesheet"||r.removeChild(h),h=M}}else r==="body"&&Jp(t.ownerDocument.body);r=f}while(r);Qo(i)}function iS(t,i){var r=t;t=0;do{var l=r.nextSibling;if(r.nodeType===1?i?(r._stashedDisplay=r.style.display,r.style.display="none"):(r.style.display=r._stashedDisplay||"",r.getAttribute("style")===""&&r.removeAttribute("style")):r.nodeType===3&&(i?(r._stashedText=r.nodeValue,r.nodeValue=""):r.nodeValue=r._stashedText||""),l&&l.nodeType===8)if(r=l.data,r==="/$"){if(t===0)break;t--}else r!=="$"&&r!=="$?"&&r!=="$~"&&r!=="$!"||t++;r=l}while(r)}function aS(t,i,r){if(i=CSS.escape(i)!==i?"r-"+btoa(i).replace(/=/g,""):i,t.style.viewTransitionName=i,r!=null&&(t.style.viewTransitionClass=r),r=getComputedStyle(t),r.display==="inline"){if(i=t.getClientRects(),i.length===1)var l=1;else for(var f=l=0;f<i.length;f++){var h=i[f];0<h.width&&0<h.height&&l++}l===1&&(t=t.style,t.display=i.length===1?"inline-block":"block",t.marginTop="-"+r.paddingTop,t.marginBottom="-"+r.paddingBottom)}}function rS(t,i){t=t.style,i=i.style;var r=i!=null?i.hasOwnProperty("viewTransitionName")?i.viewTransitionName:i.hasOwnProperty("view-transition-name")?i["view-transition-name"]:null:null;t.viewTransitionName=r==null||typeof r=="boolean"?"":(""+r).trim(),r=i!=null?i.hasOwnProperty("viewTransitionClass")?i.viewTransitionClass:i.hasOwnProperty("view-transition-class")?i["view-transition-class"]:null:null,t.viewTransitionClass=r==null||typeof r=="boolean"?"":(""+r).trim(),t.display==="inline-block"&&(i==null?t.display=t.margin="":(r=i.display,t.display=r==null||typeof r=="boolean"?"":r,r=i.margin,r!=null?t.margin=r:(r=i.hasOwnProperty("marginTop")?i.marginTop:i["margin-top"],t.marginTop=r==null||typeof r=="boolean"?"":r,i=i.hasOwnProperty("marginBottom")?i.marginBottom:i["margin-bottom"],t.marginBottom=i==null||typeof i=="boolean"?"":i)))}function s1(t,i,r){return r=r.ownerDocument.defaultView,{rect:t,abs:i.position==="absolute"||i.position==="fixed",clip:i.clipPath!=="none"||i.overflow!=="visible"||i.filter!=="none"||i.mask!=="none"||i.mask!=="none"||i.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=r.innerHeight&&t.left<=r.innerWidth}}function qp(t){var i=t.getBoundingClientRect(),r=getComputedStyle(t);return s1(i,r,t)}function o1(t){return t.documentElement.clientHeight}function l1(t){this.addEventListener("load",t),this.addEventListener("error",t)}function u1(t,i,r,l,f,h,M,w,B){var $=i.nodeType===9?i:i.ownerDocument;try{var ue=$.startViewTransition({update:function(){var Z=$.defaultView,oe=Z.navigation&&Z.navigation.transition,Ve=$.fonts.status;l();var Je=[];if(Ve==="loaded"&&(o1($),$.fonts.status==="loading"&&Je.push($.fonts.ready)),Ve=Je.length,t!==null)for(var yt=t.suspenseyImages,J=0,W=0;W<yt.length;W++){var ne=yt[W];if(!ne.complete){var ge=ne.getBoundingClientRect();if(0<ge.bottom&&0<ge.right&&ge.top<Z.innerHeight&&ge.left<Z.innerWidth){if(J+=AS(ne),J>Ef){Je.length=Ve;break}ne=new Promise(l1.bind(ne)),Je.push(ne)}}}if(0<Je.length)return Z=Promise.race([Promise.all(Je),new Promise(function(je){return setTimeout(je,500)})]).then(f,f),(oe?Promise.allSettled([oe.finished,Z]):Z).then(h,h);if(f(),oe)return oe.finished.then(h,h);h()},types:r});$.__reactViewTransition=ue;var xe=[];return ue.ready.then(function(){for(var Z=$.documentElement.getAnimations({subtree:!0}),oe=0;oe<Z.length;oe++){var Ve=Z[oe],Je=Ve.effect,yt=Je.pseudoElement;if(yt!=null&&yt.startsWith("::view-transition")){xe.push(Ve),Ve=Je.getKeyframes();for(var J=yt=void 0,W=!0,ne=0;ne<Ve.length;ne++){var ge=Ve[ne],je=ge.width;if(yt===void 0)yt=je;else if(yt!==je){W=!1;break}if(je=ge.height,J===void 0)J=je;else if(J!==je){W=!1;break}delete ge.width,delete ge.height,ge.transform==="none"&&delete ge.transform}W&&yt!==void 0&&J!==void 0&&(Je.setKeyframes(Ve),W=getComputedStyle(Je.target,Je.pseudoElement),W.width!==yt||W.height!==J)&&(W=Ve[0],W.width=yt,W.height=J,W=Ve[Ve.length-1],W.width=yt,W.height=J,Je.setKeyframes(Ve))}}M()},function(Z){$.__reactViewTransition===ue&&($.__reactViewTransition=null);try{typeof Z=="object"&&Z!==null&&Z.name==="InvalidStateError"&&(Z.message==="View transition was skipped because document visibility state is hidden."||Z.message==="Skipping view transition because document visibility state has become hidden."||Z.message==="Skipping view transition because viewport size changed."||Z.message==="Transition was aborted because of invalid state")&&(Z=null),Z!==null&&B(Z)}finally{l(),f(),M()}}),ue.finished.finally(function(){for(var Z=0;Z<xe.length;Z++)xe[Z].cancel();$.__reactViewTransition===ue&&($.__reactViewTransition=null),w()}),ue}catch{return l(),f(),M(),null}}function Bs(t,i){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+i+")"}Bs.prototype.animate=function(t,i){return i=typeof i=="number"?{duration:i}:b({},i),i.pseudoElement=this._selector,this._scope.animate(t,i)},Bs.prototype.getAnimations=function(){for(var t=this._scope,i=this._selector,r=t.getAnimations({subtree:!0}),l=[],f=0;f<r.length;f++){var h=r[f].effect;h!==null&&h.target===t&&h.pseudoElement===i&&l.push(r[f])}return l},Bs.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function sS(t){return{name:t,group:new Bs("group",t),imagePair:new Bs("image-pair",t),old:new Bs("old",t),new:new Bs("new",t)}}function Li(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}Li.prototype.addEventListener=function(t,i,r){var l=null,f=null;if(!(r!=null&&typeof r!="boolean"&&(l=r.signal||null,l!==null&&l.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var h=this._eventListeners;if(lS(h,t,i,r)===-1){var M=this,w=i;r!=null&&typeof r!="boolean"&&r.once===!0&&(w=function(B){M.removeEventListener(t,i,r),typeof i=="function"?i.call(this,B):i.handleEvent(B)}),l!==null&&(f=M.removeEventListener.bind(M,t,i,r),l.addEventListener("abort",f,{once:!0}),f=l.removeEventListener.bind(l,"abort",f)),l=qo(r),h.push({type:t,listener:i,optionsOrUseCapture:r,attachedListener:w,cleanup:f}),g(this._fragmentFiber.child,!1,c1,t,w,l)}this._eventListeners=h}};function c1(t,i,r,l){return S(t).addEventListener(i,r,l),!1}Li.prototype.removeEventListener=function(t,i,r){var l=this._eventListeners;if(l!==null&&(i=lS(l,t,i,r),i!==-1)){var f=l[i];r=f.attachedListener;var h=f.cleanup;f=qo(f.optionsOrUseCapture),g(this._fragmentFiber.child,!1,f1,t,r,f),l.splice(i,1),h!==null&&h()}};function f1(t,i,r,l){return S(t).removeEventListener(i,r,l),!1}function qo(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function oS(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function lS(t,i,r,l){if(t.length===0)return-1;l=oS(l);for(var f=0;f<t.length;f++){var h=t[f];if(h.type===i&&h.listener===r&&oS(h.optionsOrUseCapture)===l)return f}return-1}Li.prototype.dispatchEvent=function(t){var i=v(this._fragmentFiber);if(i===null)return!0;i=S(i);var r=this._eventListeners;if(r!==null&&0<r.length||!t.bubbles){var l=i.nodeType===9?i.createComment(""):document.createTextNode("");if(r)for(var f=0;f<r.length;f++){var h=r[f];l.addEventListener(h.type,h.attachedListener,qo(h.optionsOrUseCapture))}if(i.appendChild(l),t=l.dispatchEvent(t),r)for(f=0;f<r.length;f++)h=r[f],l.removeEventListener(h.type,h.attachedListener,qo(h.optionsOrUseCapture));return i.removeChild(l),t}return i.dispatchEvent(t)},Li.prototype.focus=function(t){g(this._fragmentFiber.child,!0,uS,t,void 0,void 0)};function uS(t,i){return t.tag===6?!1:(t=S(t),E1(t,i))}Li.prototype.focusLast=function(t){var i=[];g(this._fragmentFiber.child,!0,Wp,i,void 0,void 0);for(var r=i.length-1;0<=r&&!uS(i[r],t);r--);};function Wp(t,i){return i.push(t),!1}Li.prototype.blur=function(){var t=v(this._fragmentFiber);t!==null&&(t=S(t),t=vu(t).activeElement,t!==null&&g(this._fragmentFiber.child,!1,d1,t,void 0,void 0))};function d1(t,i){return t.tag===6?!1:(t=S(t),t===i||t.contains(i)?(i.blur(),!0):!1)}Li.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),g(this._fragmentFiber.child,!1,h1,t,void 0,void 0)};function h1(t,i){return t.tag===6||(t=S(t),i.observe(t)),!1}Li.prototype.unobserveUsing=function(t){var i=this._observers;if(i!==null&&i.has(t)){i.delete(t),g(this._fragmentFiber.child,!1,p1,t,void 0,void 0);for(var r=i=0;r<pa.length;r++){var l=pa[r];l.fragmentInstance===this&&l.observer===t?t.unobserve(l.instance):pa[i++]=l}pa.length=i}};function p1(t,i){return t.tag===6||(t=S(t),i.unobserve(t)),!1}var pa=[],Yp=!1;function m1(t,i,r){pa.push({fragmentInstance:t,observer:i,instance:r}),Yp||(Yp=!0,T1(function(){Yp=!1;var l=pa;pa=[];for(var f=0;f<l.length;f++){var h=l[f];h.observer.unobserve(h.instance)}}))}Li.prototype.getClientRects=function(){var t=[];return g(this._fragmentFiber.child,!1,_1,t,void 0,void 0),t};function _1(t,i){if(t.tag===6){t=t.stateNode;var r=t.ownerDocument.createRange();r.selectNodeContents(t),i.push.apply(i,r.getClientRects())}else t=S(t),i.push.apply(i,t.getClientRects());return!1}Li.prototype.getRootNode=function(t){var i=v(this._fragmentFiber);return i===null?this:S(i).getRootNode(t)},Li.prototype.compareDocumentPosition=function(t){var i=v(this._fragmentFiber);if(i===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var r=[];g(this._fragmentFiber.child,!1,Wp,r,void 0,void 0);var l=S(i);if(r.length===0){if(r=l,x(this._fragmentFiber)){e:{for(i=this._fragmentFiber.return;i!==null;){if(i.tag===4){i=i.stateNode.containerInfo;break e}if(i.tag===3||i.tag===5||i.tag===27)break;i=i.return}i=null}i!=null&&(r=i)}i=this._fragmentFiber;var f=l=r.compareDocumentPosition(t);return r===t?f=Node.DOCUMENT_POSITION_CONTAINS:l&Node.DOCUMENT_POSITION_CONTAINED_BY&&(r=T(i)[1],r===null?f=Node.DOCUMENT_POSITION_PRECEDING:(t=S(r).compareDocumentPosition(t),f=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),f|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}i=S(r[0]),f=S(r[r.length-1]);var h=x(this._fragmentFiber)?i.parentElement:l;if(h==null)return Node.DOCUMENT_POSITION_DISCONNECTED;l=h.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY,h=h.compareDocumentPosition(f)&Node.DOCUMENT_POSITION_CONTAINED_BY;var M=i.compareDocumentPosition(t),w=f.compareDocumentPosition(t),B=M&Node.DOCUMENT_POSITION_CONTAINED_BY||w&Node.DOCUMENT_POSITION_CONTAINED_BY;return w=l&&h&&M&Node.DOCUMENT_POSITION_FOLLOWING&&w&Node.DOCUMENT_POSITION_PRECEDING,i=l&&i===t||h&&f===t||B||w?Node.DOCUMENT_POSITION_CONTAINED_BY:!l&&i===t||!h&&f===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:M,i&Node.DOCUMENT_POSITION_DISCONNECTED||i&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||g1(i,this._fragmentFiber,r[0],r[r.length-1],t)?i:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function g1(t,i,r,l,f){var h=Ge(f);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(r=!!h)e:{for(;h!==null;){if(h.tag===7&&(h===i||h.alternate===i)){r=!0;break e}h=h.return}r=!1}return r}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(h===null)return h=f.ownerDocument,f===h||f===h.documentElement||f===h.body;e:{for(h=i,i=v(i);h!==null;){if(!(h.tag!==5&&h.tag!==3&&h.tag!==27||h!==i&&h.alternate!==i)){h=!0;break e}h=h.return}h=!1}return h}return t&Node.DOCUMENT_POSITION_PRECEDING?((i=!!h)&&!(i=h===r)&&(i=I(r,h,U),i===null?i=!1:(g(i,!0,P,h,r),h=E,E=null,i=h!==null)),i):t&Node.DOCUMENT_POSITION_FOLLOWING?((i=!!h)&&!(i=h===l)&&(i=I(l,h,U),i===null?i=!1:(g(i,!0,D,h,l),h=E,A=E=null,i=h!==null)),i):!1}function cS(t,i){var r=t.ownerDocument.createRange();r.selectNodeContents(t),t=r.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,i?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}Li.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(a(566));var i=[];g(this._fragmentFiber.child,!1,Wp,i,void 0,void 0);var r=t!==!1;if(i.length===0){var l=T(this._fragmentFiber);if(l=r?l[1]||l[0]||v(this._fragmentFiber):l[0]||l[1],l===null)return;if(l.tag===6){t=S(l),cS(t,r);return}if(l=S(l),l.nodeType!==9){if(l.nodeType===11){r="host"in l?l.host:null,r!==null&&r.scrollIntoView(t);return}l.scrollIntoView(t)}}for(l=r?i.length-1:0;l!==(r?-1:i.length);){var f=i[l];f.tag===6?(f=S(f),cS(f,r)):S(f).scrollIntoView(t),l+=r?-1:1}};function v1(t,i){return t=S(t),fS(t,i),!1}function fS(t,i){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(i)}function dS(t,i){var r=i._eventListeners;if(r!==null)for(var l=0;l<r.length;l++){var f=r[l];t.addEventListener(f.type,f.attachedListener,qo(f.optionsOrUseCapture))}t.nodeType!==3&&(r=i._observers,r!==null&&r.forEach(function(h){for(var M=0,w=0;w<pa.length;w++){var B=pa[w];(B.fragmentInstance!==i||B.observer!==h||B.instance!==t)&&(pa[M++]=B)}pa.length=M,h.observe(t)}),fS(t,i))}function x1(t,i){var r=i._eventListeners;if(r!==null)for(var l=0;l<r.length;l++){var f=r[l];t.removeEventListener(f.type,f.attachedListener,qo(f.optionsOrUseCapture))}t.nodeType!==3&&(r=i._observers,r!==null&&r.forEach(function(h){typeof h.rootMargin=="string"?m1(i,h,t):h.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(i))}function jp(t){var i=t.firstChild;for(i&&i.nodeType===10&&(i=i.nextSibling);i;){var r=i;switch(i=i.nextSibling,r.nodeName){case"HTML":case"HEAD":case"BODY":jp(r),Ue(r);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(r.rel.toLowerCase()==="stylesheet")continue}t.removeChild(r)}}function S1(t,i,r,l){for(;t.nodeType===1;){var f=r;if(t.nodeName.toLowerCase()!==i.toLowerCase()){if(!l&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(l){if(!t[Le])switch(i){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(h=t.getAttribute("rel"),h==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(h!==f.rel||t.getAttribute("href")!==(f.href==null||f.href===""?null:f.href)||t.getAttribute("crossorigin")!==(f.crossOrigin==null?null:f.crossOrigin)||t.getAttribute("title")!==(f.title==null?null:f.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(h=t.getAttribute("src"),(h!==(f.src==null?null:f.src)||t.getAttribute("type")!==(f.type==null?null:f.type)||t.getAttribute("crossorigin")!==(f.crossOrigin==null?null:f.crossOrigin))&&h&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(i==="input"&&t.type==="hidden"){var h=f.name==null?null:""+f.name;if(f.type==="hidden"&&t.getAttribute("name")===h)return t}else return t;if(t=$i(t.nextSibling),t===null)break}return null}function y1(t,i,r){if(i==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!r||(t=$i(t.nextSibling),t===null))return null;return t}function hS(t,i){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!i||(t=$i(t.nextSibling),t===null))return null;return t}function Zp(t){return t.data==="$?"||t.data==="$~"}function Kp(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function M1(t,i){var r=t.ownerDocument;if(t.data==="$~")t._reactRetry=i;else if(t.data!=="$?"||r.readyState!=="loading")i();else{var l=function(){i(),r.removeEventListener("DOMContentLoaded",l)};r.addEventListener("DOMContentLoaded",l),t._reactRetry=l}}function $i(t){for(;t!=null;t=t.nextSibling){var i=t.nodeType;if(i===1||i===3)break;if(i===8){if(i=t.data,i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"||i==="F!"||i==="F")break;if(i==="/$"||i==="/&")return null}}return t}var Qp=null;function pS(t){t=t.nextSibling;for(var i=0;t;){if(t.nodeType===8){var r=t.data;if(r==="/$"||r==="/&"){if(i===0)return $i(t.nextSibling);i--}else r!=="$"&&r!=="$!"&&r!=="$?"&&r!=="$~"&&r!=="&"||i++}t=t.nextSibling}return null}function mS(t){t=t.previousSibling;for(var i=0;t;){if(t.nodeType===8){var r=t.data;if(r==="$"||r==="$!"||r==="$?"||r==="$~"||r==="&"){if(i===0)return t;i--}else r!=="/$"&&r!=="/&"||i++}t=t.previousSibling}return null}function E1(t,i){function r(){l=!0}if(t.ownerDocument.activeElement===t)return!0;var l=!1;try{t.ownerDocument.addEventListener("focus",r,!0),(t.focus||HTMLElement.prototype.focus).call(t,i)}finally{t.ownerDocument.removeEventListener("focus",r,!0)}return l}function T1(t){tS(function(){tS(function(i){return t(i)})})}function _S(t,i,r){switch(i=vu(r),t){case"html":if(t=i.documentElement,!t)throw Error(a(452));return t;case"head":if(t=i.head,!t)throw Error(a(453));return t;case"body":if(t=i.body,!t)throw Error(a(454));return t;default:throw Error(a(451))}}function gS(t,i,r){for(var l in r){var f=r[l];r.hasOwnProperty(l)&&f!=null&&Qt(t,i,l,null,$b,f)}r.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===ya&&(t.onclick=null),Ue(t)}function Jp(t){for(var i=t.attributes;i.length;)t.removeAttributeNode(i[0]);Ue(t)}var ea=new Map,vS=new Set;function xu(t){if(typeof t.getRootNode=="function"){var i=t.getRootNode();if(i.nodeType===9||i.nodeType===11)return i}return t.nodeType===9?t:t.ownerDocument}var sr=ke.d;ke.d={f:b1,r:A1,D:R1,C:C1,L:w1,m:N1,X:L1,S:D1,M:U1};function b1(){var t=sr.f(),i=pf();return t||i}function A1(t){var i=Ze(t);i!==null&&i.tag===5&&i.type==="form"?Sv(i):sr.r(t)}var Wo=typeof document>"u"?null:document;function xS(t,i,r){var l=Wo;if(l&&typeof i=="string"&&i){var f=Wi(i);f='link[rel="'+t+'"][href="'+f+'"]',typeof r=="string"&&(f+='[crossorigin="'+r+'"]'),vS.has(f)||(vS.add(f),t={rel:t,crossOrigin:r,href:i},l.querySelector(f)===null&&(i=l.createElement("link"),Zn(i,"link",t),Be(i),l.head.appendChild(i)))}}function R1(t){sr.D(t),xS("dns-prefetch",t,null)}function C1(t,i){sr.C(t,i),xS("preconnect",t,i)}function w1(t,i,r){sr.L(t,i,r);var l=Wo;if(l&&t&&i){var f='link[rel="preload"][as="'+Wi(i)+'"]';i==="image"&&r&&r.imageSrcSet?(f+='[imagesrcset="'+Wi(r.imageSrcSet)+'"]',typeof r.imageSizes=="string"&&(f+='[imagesizes="'+Wi(r.imageSizes)+'"]')):f+='[href="'+Wi(t)+'"]';var h=f;switch(i){case"style":h=Yo(t);break;case"script":h=jo(t)}if(!(ea.has(h)||(t=b({rel:"preload",href:i==="image"&&r&&r.imageSrcSet?void 0:t,as:i},r),ea.set(h,t),l.querySelector(f)!==null||i==="style"&&l.querySelector(Su(h))||i==="script"&&l.querySelector(yu(h))))){var M=l.createElement("link");Zn(M,"link",t),i==="style"&&(M[We]=!0,M.onload=M.onerror=function(){Tt(M)}),Be(M),l.head.appendChild(M)}}}function N1(t,i){sr.m(t,i);var r=Wo;if(r&&t){var l=i&&typeof i.as=="string"?i.as:"script",f='link[rel="modulepreload"][as="'+Wi(l)+'"][href="'+Wi(t)+'"]',h=f;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":h=jo(t)}if(!ea.has(h)&&(t=b({rel:"modulepreload",href:t},i),ea.set(h,t),r.querySelector(f)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(r.querySelector(yu(h)))return}l=r.createElement("link"),Zn(l,"link",t),Be(l),r.head.appendChild(l)}}}function D1(t,i,r){sr.S(t,i,r);var l=Wo;if(l&&t){var f=_t(l).hoistableStyles,h=Yo(t);i=i||"default";var M=f.get(h);if(!M){var w={loading:0,preload:null};if(M=l.querySelector(Su(h)))w.loading=5;else{t=b({rel:"stylesheet",href:t,"data-precedence":i},r),(r=ea.get(h))&&$p(t,r);var B=M=l.createElement("link");Be(B),Zn(B,"link",t),B._p=new Promise(function($,ue){B.onload=$,B.onerror=ue}),B.addEventListener("load",function(){w.loading|=1}),B.addEventListener("error",function(){w.loading|=2}),w.loading|=4,yf(M,i,l)}M={type:"stylesheet",instance:M,count:1,state:w},f.set(h,M)}}}function L1(t,i){sr.X(t,i);var r=Wo;if(r&&t){var l=_t(r).hoistableScripts,f=jo(t),h=l.get(f);h||(h=r.querySelector(yu(f)),h||(t=b({src:t,async:!0},i),(i=ea.get(f))&&em(t,i),h=r.createElement("script"),Be(h),Zn(h,"link",t),r.head.appendChild(h)),h={type:"script",instance:h,count:1,state:null},l.set(f,h))}}function U1(t,i){sr.M(t,i);var r=Wo;if(r&&t){var l=_t(r).hoistableScripts,f=jo(t),h=l.get(f);h||(h=r.querySelector(yu(f)),h||(t=b({src:t,async:!0,type:"module"},i),(i=ea.get(f))&&em(t,i),h=r.createElement("script"),Be(h),Zn(h,"link",t),r.head.appendChild(h)),h={type:"script",instance:h,count:1,state:null},l.set(f,h))}}function SS(t,i,r,l){var f=(f=dt.current)?xu(f):null;if(!f)throw Error(a(446));switch(t){case"meta":case"title":return null;case"style":return typeof r.precedence=="string"&&typeof r.href=="string"?(r=Yo(r.href),i=_t(f).hoistableStyles,l=i.get(r),l||(l={type:"style",instance:null,count:0,state:null},i.set(r,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(r.rel==="stylesheet"&&typeof r.href=="string"&&typeof r.precedence=="string"){t=Yo(r.href);var h=_t(f).hoistableStyles,M=h.get(t);if(M||(f=f.ownerDocument||f,M={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},h.set(t,M),(h=f.querySelector(Su(t)))?h._p||(M.instance=h,M.state.loading=5):(h=ea.get(t),h||(h={rel:"preload",as:"style",href:r.href,crossOrigin:r.crossOrigin,integrity:r.integrity,media:r.media,hrefLang:r.hrefLang,referrerPolicy:r.referrerPolicy},ea.set(t,h)),O1(f,t,h,M.state))),i&&l===null)throw Error(a(528,""));return M}if(i&&l!==null)throw Error(a(529,""));return null;case"script":return i=r.async,r=r.src,typeof r=="string"&&i&&typeof i!="function"&&typeof i!="symbol"?(r=jo(r),i=_t(f).hoistableScripts,l=i.get(r),l||(l={type:"script",instance:null,count:0,state:null},i.set(r,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(a(444,t))}}function Yo(t){return'href="'+Wi(t)+'"'}function Su(t){return'link[rel="stylesheet"]['+t+"]"}function yS(t){return b({},t,{"data-precedence":t.precedence,precedence:null})}function O1(t,i,r,l){if(i=t.querySelector('link[rel="preload"][as="style"]['+i+"]")){if(i[We]!==!0){l.loading=1;return}}else i=t.createElement("link"),i[We]=!0,i.onload=i.onerror=Tt.bind(null,i),Zn(i,"link",r),Be(i),t.head.appendChild(i);l.preload=i,i.addEventListener("load",function(){return l.loading|=1}),i.addEventListener("error",function(){return l.loading|=2})}function jo(t){return'[src="'+Wi(t)+'"]'}function yu(t){return"script[async]"+t}function MS(t,i,r){if(i.count++,i.instance===null)switch(i.type){case"style":var l=t.querySelector('style[data-href~="'+Wi(r.href)+'"]');if(l)return i.instance=l,Be(l),l;var f=b({},r,{"data-href":r.href,"data-precedence":r.precedence,href:null,precedence:null});return l=(t.ownerDocument||t).createElement("style"),Be(l),Zn(l,"style",f),yf(l,r.precedence,t),i.instance=l;case"stylesheet":f=Yo(r.href);var h=t.querySelector(Su(f));if(h)return i.state.loading|=4,i.instance=h,Be(h),h;l=yS(r),(f=ea.get(f))&&$p(l,f),h=(t.ownerDocument||t).createElement("link"),Be(h);var M=h;return M._p=new Promise(function(w,B){M.onload=w,M.onerror=B}),Zn(h,"link",l),i.state.loading|=4,yf(h,r.precedence,t),i.instance=h;case"script":return h=jo(r.src),(f=t.querySelector(yu(h)))?(i.instance=f,Be(f),f):(l=r,(f=ea.get(h))&&(l=b({},r),em(l,f)),t=t.ownerDocument||t,f=t.createElement("script"),Be(f),Zn(f,"link",l),t.head.appendChild(f),i.instance=f);case"void":return null;default:throw Error(a(443,i.type))}else i.type==="stylesheet"&&(i.state.loading&4)===0&&(l=i.instance,i.state.loading|=4,yf(l,r.precedence,t));return i.instance}function yf(t,i,r){for(var l=r.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),f=l.length?l[l.length-1]:null,h=f,M=0;M<l.length;M++){var w=l[M];if(w.dataset.precedence===i)h=w;else if(h!==f)break}h?h.parentNode.insertBefore(t,h.nextSibling):(i=r.nodeType===9?r.head:r,i.insertBefore(t,i.firstChild))}function $p(t,i){t.crossOrigin==null&&(t.crossOrigin=i.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=i.referrerPolicy),t.title==null&&(t.title=i.title)}function em(t,i){t.crossOrigin==null&&(t.crossOrigin=i.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=i.referrerPolicy),t.integrity==null&&(t.integrity=i.integrity)}var Mf=null;function ES(t,i,r){if(Mf===null){var l=new Map,f=Mf=new Map;f.set(r,l)}else f=Mf,l=f.get(r),l||(l=new Map,f.set(r,l));if(l.has(t))return l;for(l.set(t,null),r=r.getElementsByTagName(t),f=0;f<r.length;f++){var h=r[f];if(!(h[Le]||h[Un]||t==="link"&&h.getAttribute("rel")==="stylesheet")&&h.namespaceURI!=="http://www.w3.org/2000/svg"){var M=h.getAttribute(i)||"";M=t+M;var w=l.get(M);w?w.push(h):l.set(M,[h])}}return l}function tm(t,i,r){t=t.ownerDocument||t,t.head.insertBefore(r,i==="title"?t.querySelector("head > title"):null)}function P1(t,i,r){if(r===1||i.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof i.precedence!="string"||typeof i.href!="string"||i.href==="")break;return!0;case"link":if(typeof i.rel!="string"||typeof i.href!="string"||i.href===""||i.onLoad||i.onError)break;return i.rel==="stylesheet"?(t=i.disabled,typeof i.precedence=="string"&&t==null):!0;case"script":if(i.async&&typeof i.async!="function"&&typeof i.async!="symbol"&&!i.onLoad&&!i.onError&&i.src&&typeof i.src=="string")return!0}return!1}function TS(t,i){return t==="img"&&i.src!=null&&i.src!==""&&i.onLoad==null&&i.loading!=="lazy"}function bS(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function AS(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function RS(t,i){typeof i.decode=="function"&&(t.imgCount++,i.complete||(t.imgBytes+=AS(i),t.suspenseyImages.push(i)),t=z1.bind(t),i.decode().then(t,t))}function I1(t,i,r,l){if(r.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(r.state.loading&4)===0){if(r.instance===null){var f=Yo(l.href),h=i.querySelector(Su(f));if(h){i=h._p,i!==null&&typeof i=="object"&&typeof i.then=="function"&&(t.count++,t=Mu.bind(t),i.then(t,t)),r.state.loading|=4,r.instance=h,Be(h);return}h=i.ownerDocument||i,l=yS(l),(f=ea.get(f))&&$p(l,f),h=h.createElement("link"),Be(h);var M=h;M._p=new Promise(function(w,B){M.onload=w,M.onerror=B}),Zn(h,"link",l),r.instance=h}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(r,i),(i=r.state.preload)&&(r.state.loading&3)===0&&(t.count++,r=Mu.bind(t),i.addEventListener("load",r),i.addEventListener("error",r))}}var Ef=0;function F1(t,i){return t.stylesheets&&t.count===0&&bf(t,t.stylesheets),0<t.count||0<t.imgCount?function(r){var l=setTimeout(function(){if(t.stylesheets&&bf(t,t.stylesheets),t.unsuspend){var h=t.unsuspend;t.unsuspend=null,h()}},6e4+i);0<t.imgBytes&&Ef===0&&(Ef=62500*t1());var f=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&bf(t,t.stylesheets),t.unsuspend)){var h=t.unsuspend;t.unsuspend=null,h()}},(t.imgBytes>Ef?50:800)+i);return t.unsuspend=r,function(){t.unsuspend=null,clearTimeout(l),clearTimeout(f)}}:null}function CS(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)bf(t,t.stylesheets);else if(t.unsuspend){var i=t.unsuspend;t.unsuspend=null,i()}}}function Mu(){this.count--,CS(this)}function z1(){this.imgCount--,CS(this)}var Tf=null;function bf(t,i){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Tf=new Map,i.forEach(B1,t),Tf=null,Mu.call(t))}function B1(t,i){if(!(i.state.loading&4)){var r=Tf.get(t);if(r)var l=r.get(null);else{r=new Map,Tf.set(t,r);for(var f=t.querySelectorAll("link[data-precedence],style[data-precedence]"),h=0;h<f.length;h++){var M=f[h];(M.nodeName==="LINK"||M.getAttribute("media")!=="not all")&&(r.set(M.dataset.precedence,M),l=M)}l&&r.set(null,l)}f=i.instance,M=f.getAttribute("data-precedence"),h=r.get(M)||l,h===l&&r.set(null,f),r.set(M,f),this.count++,l=Mu.bind(this),f.addEventListener("load",l),f.addEventListener("error",l),h?h.parentNode.insertBefore(f,h.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(f,t.firstChild)),i.state.loading|=4}}var Zo={$$typeof:ee,Provider:null,Consumer:null,_currentValue:Mt,_currentValue2:Mt,_threadCount:0};function H1(t,i,r,l,f,h,M,w,B){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=uo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=uo(0),this.hiddenUpdates=uo(null),this.identifierPrefix=l,this.onUncaughtError=f,this.onCaughtError=h,this.onRecoverableError=M,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=B,this.transitionTypes=null,this.incompleteTransitions=new Map}function wS(t,i,r,l,f,h,M,w,B,$,ue,xe){return t=new H1(t,i,r,M,B,$,ue,xe,w),i=1,h===!0&&(i|=24),h=fi(3,null,null,i),t.current=h,h.stateNode=t,i=_h(),i.refCount++,t.pooledCache=i,i.refCount++,h.memoizedState={element:l,isDehydrated:r,cache:i},Sh(h),t}function NS(t){return t?(t=yo,t):yo}function DS(t,i,r,l,f,h){f=NS(f),l.context===null?l.context=f:l.pendingContext=f,l=Lr(i),l.payload={element:r},h=h===void 0?null:h,h!==null&&(l.callback=h),r=Ur(t,l,i),r!==null&&(mi(r,t,i),$l(r,t,i))}function LS(t,i){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var r=t.retryLane;t.retryLane=r!==0&&r<i?r:i}}function nm(t,i){LS(t,i),(t=t.alternate)&&LS(t,i)}function US(t){if(t.tag===13||t.tag===31){var i=Ms(t,67108864);i!==null&&mi(i,t,67108864),nm(t,67108864)}}function OS(t){if(t.tag===13||t.tag===31){var i=Di();i=Il(i);var r=Ms(t,i);r!==null&&mi(r,t,i),nm(t,i)}}var Ko=!0;function G1(t,i,r,l){var f=be.T;be.T=null;var h=ke.p;try{ke.p=2,im(t,i,r,l)}finally{ke.p=h,be.T=f}}function V1(t,i,r,l){var f=be.T;be.T=null;var h=ke.p;try{ke.p=8,im(t,i,r,l)}finally{ke.p=h,be.T=f}}function im(t,i,r,l){if(Ko){var f=am(l);if(f===null)zp(t,i,l,Af,r),IS(t,l);else if(X1(f,t,i,r,l))l.stopPropagation();else if(IS(t,l),i&4&&-1<k1.indexOf(t)){for(;f!==null;){var h=Ze(f);if(h!==null)switch(h.tag){case 3:if(h=h.stateNode,h.current.memoizedState.isDehydrated){var M=oa(h.pendingLanes);if(M!==0){var w=h;for(w.pendingLanes|=2,w.entangledLanes|=2;M;){var B=1<<31-Ye(M);w.entanglements[1]|=B,M&=~B}Da(h),(Xt&6)===0&&(ff=de()+500,mu(0))}}break;case 31:case 13:w=Ms(h,2),w!==null&&mi(w,h,2),pf(),nm(h,2)}if(h=am(l),h===null&&zp(t,i,l,Af,r),h===f)break;f=h}f!==null&&l.stopPropagation()}else zp(t,i,l,null,r)}}function am(t){return t=kd(t),rm(t)}var Af=null;function rm(t){if(Af=null,t=Ge(t),t!==null){var i=u(t);if(i===null)t=null;else{var r=i.tag;if(r===13){if(t=c(i),t!==null)return t;t=null}else if(r===31){if(t=d(i),t!==null)return t;t=null}else if(r===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;t=null}else i!==t&&(t=null)}}return Af=t,null}function PS(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(_e()){case Pe:return 2;case V:return 8;case me:case pe:return 32;case Ie:return 268435456;default:return 32}default:return 32}}var sm=!1,qr=null,Wr=null,Yr=null,Eu=new Map,Tu=new Map,jr=[],k1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function IS(t,i){switch(t){case"focusin":case"focusout":qr=null;break;case"dragenter":case"dragleave":Wr=null;break;case"mouseover":case"mouseout":Yr=null;break;case"pointerover":case"pointerout":Eu.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":Tu.delete(i.pointerId)}}function bu(t,i,r,l,f,h){return t===null||t.nativeEvent!==h?(t={blockedOn:i,domEventName:r,eventSystemFlags:l,nativeEvent:h,targetContainers:[f]},i!==null&&(i=Ze(i),i!==null&&US(i)),t):(t.eventSystemFlags|=l,i=t.targetContainers,f!==null&&i.indexOf(f)===-1&&i.push(f),t)}function X1(t,i,r,l,f){switch(i){case"focusin":return qr=bu(qr,t,i,r,l,f),!0;case"dragenter":return Wr=bu(Wr,t,i,r,l,f),!0;case"mouseover":return Yr=bu(Yr,t,i,r,l,f),!0;case"pointerover":var h=f.pointerId;return Eu.set(h,bu(Eu.get(h)||null,t,i,r,l,f)),!0;case"gotpointercapture":return h=f.pointerId,Tu.set(h,bu(Tu.get(h)||null,t,i,r,l,f)),!0}return!1}function FS(t){var i=Ge(t.target);if(i!==null){var r=u(i);if(r!==null){if(i=r.tag,i===13){if(i=c(r),i!==null){t.blockedOn=i,fc(t.priority,function(){OS(r)});return}}else if(i===31){if(i=d(r),i!==null){t.blockedOn=i,fc(t.priority,function(){OS(r)});return}}else if(i===3&&r.stateNode.current.memoizedState.isDehydrated){t.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Rf(t){if(t.blockedOn!==null)return!1;for(var i=t.targetContainers;0<i.length;){var r=am(t.nativeEvent);if(r===null){r=t.nativeEvent;var l=new r.constructor(r.type,r);Vd=l,r.target.dispatchEvent(l),Vd=null}else return i=Ze(r),i!==null&&US(i),t.blockedOn=r,!1;i.shift()}return!0}function zS(t,i,r){Rf(t)&&r.delete(i)}function q1(){sm=!1,qr!==null&&Rf(qr)&&(qr=null),Wr!==null&&Rf(Wr)&&(Wr=null),Yr!==null&&Rf(Yr)&&(Yr=null),Eu.forEach(zS),Tu.forEach(zS)}function Cf(t,i){t.blockedOn===i&&(t.blockedOn=null,sm||(sm=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,q1)))}var wf=null;function BS(t){wf!==t&&(wf=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){wf===t&&(wf=null);for(var i=0;i<t.length;i+=3){var r=t[i],l=t[i+1],f=t[i+2];if(typeof l!="function"){if(rm(l||r)===null)continue;break}var h=Ze(r);h!==null&&(t.splice(i,3),i-=3,Gh(h,{pending:!0,data:f,method:r.method,action:l},l,f))}}))}function Qo(t){function i(B){return Cf(B,t)}qr!==null&&Cf(qr,t),Wr!==null&&Cf(Wr,t),Yr!==null&&Cf(Yr,t),Eu.forEach(i),Tu.forEach(i);for(var r=0;r<jr.length;r++){var l=jr[r];l.blockedOn===t&&(l.blockedOn=null)}for(;0<jr.length&&(r=jr[0],r.blockedOn===null);)FS(r),r.blockedOn===null&&jr.shift();if(r=(t.ownerDocument||t).$$reactFormReplay,r!=null)for(l=0;l<r.length;l+=3){var f=r[l],h=r[l+1],M=f[Xn]||null;if(typeof h=="function")M||BS(r);else if(M){var w=null;if(h&&h.hasAttribute("formAction")){if(f=h,M=h[Xn]||null)w=M.formAction;else if(rm(f)!==null)continue}else w=M.action;typeof w=="function"?r[l+1]=w:(r.splice(l,3),l-=3),BS(r)}}}function HS(){function t(h){h.canIntercept&&h.info==="react-transition"&&h.intercept({handler:function(){return new Promise(function(M){return f=M})},focusReset:"manual",scroll:"manual"})}function i(){f!==null&&(f(),f=null),l||setTimeout(r,20)}function r(){if(!l&&!navigation.transition){var h=navigation.currentEntry;h&&h.url!=null&&navigation.navigate(h.url,{state:h.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,f=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",i),navigation.addEventListener("navigateerror",i),setTimeout(r,100),function(){l=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",i),navigation.removeEventListener("navigateerror",i),f!==null&&(f(),f=null)}}}function om(t){this._internalRoot=t}Nf.prototype.render=om.prototype.render=function(t){var i=this._internalRoot;if(i===null)throw Error(a(409));var r=i.current,l=Di();DS(r,l,t,i,null,null)},Nf.prototype.unmount=om.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var i=t.containerInfo;DS(t.current,2,null,t,null,null),pf(),i[N]=null}};function Nf(t){this._internalRoot=t}Nf.prototype.unstable_scheduleHydration=function(t){if(t){var i=Fl();t={blockedOn:null,target:t,priority:i};for(var r=0;r<jr.length&&i!==0&&i<jr[r].priority;r++);jr.splice(r,0,t),r===0&&FS(t)}};var GS=e.version;if(GS!=="19.3.1")throw Error(a(527,GS,"19.3.1"));ke.findDOMNode=function(t){var i=t._reactInternals;if(i===void 0)throw typeof t.render=="function"?Error(a(188)):(t=Object.keys(t).join(","),Error(a(268,t)));return t=m(i),t=t!==null?_(t):null,t=t===null?null:t.stateNode,t};var W1={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:be,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Df=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Df.isDisabled&&Df.supportsFiber)try{et=Df.inject(W1),at=Df}catch{}}return Ru.createRoot=function(t,i){if(!s(t))throw Error(a(299));var r=!1,l="",f=Nv,h=Dv,M=Lv;return i!=null&&(i.unstable_strictMode===!0&&(r=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(f=i.onUncaughtError),i.onCaughtError!==void 0&&(h=i.onCaughtError),i.onRecoverableError!==void 0&&(M=i.onRecoverableError)),i=wS(t,1,!1,null,null,r,l,null,f,h,M,HS),t[N]=i.current,Fp(t),new om(i)},Ru.hydrateRoot=function(t,i,r){if(!s(t))throw Error(a(299));var l=!1,f="",h=Nv,M=Dv,w=Lv,B=null;return r!=null&&(r.unstable_strictMode===!0&&(l=!0),r.identifierPrefix!==void 0&&(f=r.identifierPrefix),r.onUncaughtError!==void 0&&(h=r.onUncaughtError),r.onCaughtError!==void 0&&(M=r.onCaughtError),r.onRecoverableError!==void 0&&(w=r.onRecoverableError),r.formState!==void 0&&(B=r.formState)),i=wS(t,1,!0,i,r??null,l,f,B,h,M,w,HS),i.context=NS(null),r=i.current,l=Di(),l=Il(l),f=Lr(l),f.callback=null,Ur(r,f,l),r=l,i.current.lanes=r,Mr(i,r),Da(i),t[N]=i.current,Fp(t),new Nf(i)},Ru.version="19.3.1",Ru}var JS;function aA(){if(JS)return cm.exports;JS=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),cm.exports=iA(),cm.exports}var rA=aA();const vM=Te.createContext({path:"/",navigate:()=>{}});function Dd(){return Te.useContext(vM)}const dl="/app";function Lf(o){const e=o.split("?")[0]?.split("#")[0]??"/",n=e===dl||e===`${dl}/`?"/":e.startsWith(`${dl}/`)?e.slice(dl.length):e;return n==="/"||n===""?"/":n.endsWith("/")?n:`${n}/`}function sA({children:o}){const[e,n]=Te.useState(()=>Lf(window.location.pathname));Te.useEffect(()=>{const s=()=>n(Lf(window.location.pathname));window.addEventListener("popstate",s);const u=c=>{if(c.defaultPrevented||c.metaKey||c.ctrlKey||c.shiftKey||c.button!==0)return;const d=c.target;if(!(d instanceof Element))return;const p=d.closest("a[href]");if(p===null)return;const m=p.getAttribute("href");m===null||!m.startsWith("/")||m.startsWith("//")||m.endsWith(".html")||m.endsWith(".xml")||m.endsWith(".txt")||m.startsWith("/data/")||(c.preventDefault(),window.history.pushState({},"",`${dl}${m}`),n(Lf(m)),window.scrollTo({top:0}))};return document.addEventListener("click",u),()=>{window.removeEventListener("popstate",s),document.removeEventListener("click",u)}},[]);const a=s=>{window.history.pushState({},"",`${dl}${s}`),n(Lf(s)),window.scrollTo({top:0})};return O.jsx(vM.Provider,{value:{path:e,navigate:a},children:o})}function a_(o){return{ok:!0,value:o}}function Fa(o){return{ok:!1,error:o}}function Ys(o,e,n=0,a){return a===void 0?{kind:o,status:n,message:e}:{kind:o,status:n,message:e,details:a}}function oA(o){return typeof o=="object"&&o!==null&&"error"in o}function lA(o,e){return oA(o)&&typeof o.error=="string"&&o.error.length>0?o.error:`HTTP ${e}`}async function an(o,e={}){const n=e.method??"GET",a={Accept:"application/json"};let s;e.body!==void 0&&(a["Content-Type"]="application/json",s=JSON.stringify(e.body));const u={method:n,headers:a,credentials:"same-origin"};s!==void 0&&(u.body=s),e.signal!==void 0&&(u.signal=e.signal);let c;try{c=await fetch(o,u)}catch(m){return m instanceof DOMException&&m.name==="AbortError"?Fa(Ys("aborted","requisicao cancelada")):Fa(Ys("network","sem conexao com a API"))}const d=await c.text().catch(()=>"");let p=null;if(d.length>0)try{p=JSON.parse(d)}catch{return c.ok?Fa(Ys("parse","resposta invalida da API",c.status)):Fa(Ys("http",`HTTP ${c.status}`,c.status))}return c.ok?a_(p):Fa(Ys("http",lA(p,c.status),c.status,p))}const va={login(o){return an("/api/auth/login",{method:"POST",body:o})},authMe(o){return an("/api/auth/me",Pn(o))},logout(){return an("/api/auth/logout",{method:"POST",body:{}})},profile(o){return an("/api/profile",Pn(o))},publicProfile(o,e){return an(`/api/profiles/${encodeURIComponent(o)}`,Pn(e))},countries(o){return an("/api/countries",Pn(o))},checkAlias(o,e){return an(`/api/alias/check?alias=${encodeURIComponent(o)}`,Pn(e))},community(o,e,n,a){const s=new URLSearchParams({scope:o,target:e,visitorId:n});return an(`/api/community?${s.toString()}`,Pn(a))},setHeart(o){return an("/api/hearts",{method:"POST",body:o})},setRating(o){return an("/api/ratings",{method:"POST",body:o})},favorite(o,e){const n=new URLSearchParams({visitorId:o});return an(`/api/favorites?${n.toString()}`,Pn(e))},setFavorite(o){const e={coverId:o.coverId,visitorId:o.visitorId};return o.on!==void 0&&(e.on=o.on),an("/api/favorites",{method:"POST",body:e})},comment(o){return an("/api/comments",{method:"POST",body:o})},gallery(o,e,n){const a=new URLSearchParams({targets:o.join(","),visitorId:e});return an(`/api/gallery?${a.toString()}`,Pn(n))},reactionViews(o,e){const n=new URLSearchParams({ids:o.join(",")});return an(`/api/reaction-views?${n.toString()}`,Pn(e))},timeline(o){return an("/api/timeline",Pn(o))},timelineFeed(o){return an("/api/timeline/feed",Pn(o))},postTimeline(o){return an("/api/timeline",{method:"POST",body:o})},searchPosts(o,e){return an(`/api/search/posts?q=${encodeURIComponent(o)}`,Pn(e))},forumCategories(o){return an("/api/forum/categories",Pn(o))},forumTopics(o,e){const n=new URLSearchParams;o.category!==void 0&&n.set("category",o.category),o.page!==void 0&&n.set("page",String(o.page));const a=n.size>0?`?${n.toString()}`:"";return an(`/api/forum/topics${a}`,Pn(e))},forumTopic(o,e){return an(`/api/forum/topics/${encodeURIComponent(o)}`,Pn(e))},forumReplies(o,e){return an(`/api/forum/topics/${encodeURIComponent(o)}/replies`,Pn(e))},officialUpdates(o=60,e){return an(`/api/official-updates?limit=${o}`,Pn(e))},profileTimeline(o,e){return an(`/api/profiles/${encodeURIComponent(o)}/timeline`,Pn(e))},shareTimeline(o,e){return an(`/api/timeline/${encodeURIComponent(o)}/share`,Pn(e))},blogShare(o){return an("/api/blog/share",{method:"POST",body:o})}};function Pn(o){return o===void 0?{}:{signal:o}}async function uA(o,e){const n={headers:{Accept:"application/json","Cache-Control":"no-cache"}};try{const a=await fetch(o,n);if(!a.ok)return Fa(Ys("http",`HTTP ${a.status} em ${o}`,a.status));const s=await a.json();return a_(s)}catch{return Fa(Ys("network",`nao foi possivel carregar ${o}`))}}async function Bu(o,e,n){const a=await uA(o);return a.ok?a.value:e}const cA={generatedAt:"",songs:[],byKey:new Map,analysis:[],suggestions:[]},pm={site:"/data/site.json",analysis:"/data/analysis.json",suggestions:"/data/suggestions.json"};async function fA(o){const[e,n,a]=await Promise.all([Bu(pm.site,{generatedAt:"",channel:{name:"MAPHRA",channelId:"",avatar:null},totals:{songs:0,reactions:0,views:0},songs:[]}),Bu(pm.analysis,[]),Bu(pm.suggestions,[])]),s=new Map;for(const u of e.songs)s.set(u.key,u);return{generatedAt:e.generatedAt,songs:e.songs,byKey:s,analysis:n,suggestions:a}}const $m={generatedAt:"",source:"",biography:null,vision:null,gallery:null,i18n:null,analysis:[],suggestions:[]},dA="/data/content.json";async function hA(o){const e=await Bu(dA,$m);return typeof e!="object"||e===null?$m:e}const Sl={visitor:"maphra-visitor",lang:"maphra-lang",favorites:"maphra-favorites"};function xM(){try{return window.localStorage}catch{return null}}function r_(o){const e=xM();if(e===null)return null;try{return e.getItem(o)}catch{return null}}function s_(o,e){const n=xM();if(n===null)return!1;try{return n.setItem(o,e),!0}catch{return!1}}function pA(o,e){const n=r_(o);if(n===null)return Fa({kind:"missing"});let a;try{a=JSON.parse(n)}catch{return Fa({kind:"parse"})}return e(a)?a_(a):Fa({kind:"shape"})}function mA(o,e,n){const a=pA(o,e);return a.ok?a.value:n}function _A(o,e){try{return s_(o,JSON.stringify(e))}catch{return!1}}function $S(o){return typeof o=="object"&&o!==null&&!Array.isArray(o)}function gA(){try{if(typeof window.crypto.randomUUID=="function")return window.crypto.randomUUID()}catch{}return`v-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`}function Zs(){const o=r_(Sl.visitor);if(o!==null&&o.length>0)return o;const e=gA();return s_(Sl.visitor,e),e}const vA={"nav.gallery":"Galeria","nav.bio":"Biografia","nav.reactions":"Reações","nav.analysis":"Análise","nav.blog":"Blog","nav.forum":"Fórum","nav.rankings":"Rankings","nav.compilations":"Compilações","nav.news":"Novidades / Updates","nav.account":"Conta","search.placeholder":"Buscar tudo ou #hashtag...","search.empty":"Nenhum conteúdo encontrado.","fav.on":"favorita agora","fav.off":"cliques","fav.toastOn":"Agora esta e a sua favorita.","fav.toastOff":"Voto transferido.","community.commentPlaceholder":"Escreva um comentário...","community.commentSend":"Comentar","community.ratingLabel":"Sua nota","community.loading":"Carregando...","community.offline":"Sem conexão com o servidor — votos salvos neste navegador.","common.retry":"Tentar de novo","common.error":"Algo deu errado."},xA={"nav.gallery":"Gallery","nav.bio":"Biography","nav.reactions":"Reactions","nav.analysis":"Analysis","nav.blog":"Blog","nav.forum":"Forum","nav.rankings":"Rankings","nav.compilations":"Compilations","nav.news":"Updates","nav.account":"Account","search.placeholder":"Search everything or #hashtag...","search.empty":"Nothing found.","fav.on":"your favorite now","fav.off":"clicks","fav.toastOn":"This is now your favorite.","fav.toastOff":"Vote moved.","community.commentPlaceholder":"Write a comment...","community.commentSend":"Comment","community.ratingLabel":"Your rating","community.loading":"Loading...","community.offline":"No server connection — votes saved in this browser.","common.retry":"Try again","common.error":"Something went wrong."},SA={pt:vA,en:xA};let o_=yA();function yA(){const o=r_(Sl.lang);return o==="pt"||o==="en"?o:document.documentElement.lang.startsWith("en")?"en":"pt"}function MA(){return o_}function e0(o){const n=SA[o_][o];return n===void 0?o:n}function EA(o){o_=o,s_(Sl.lang,o),document.documentElement.lang=o==="en"?"en":"pt-BR",SM()}function SM(o=document){for(const e of o.querySelectorAll("[data-i18n]")){const n=e.dataset.i18n;n!==void 0&&(e.textContent=e0(n))}for(const e of o.querySelectorAll("[data-i18n-placeholder]")){const n=e.dataset.i18nPlaceholder;n!==void 0&&e.setAttribute("placeholder",e0(n))}}const TA=["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];function mm(o){return o<10?`0${o}`:String(o)}function Ld(o){const e=Number.isFinite(o)?o:0,n=a=>a.toFixed(1).replace(".0","").replace(".",",");return e>=1e9?`${n(e/1e9)} bi`:e>=1e6?`${n(e/1e6)} mi`:e>=1e3?`${n(e/1e3)} mil`:String(e)}function l_(o){const e=Math.max(0,Math.floor(o));if(e===0)return"";const n=Math.floor(e/3600),a=Math.floor(e%3600/60),s=e%60;return n>0?`${n}:${mm(a)}:${mm(s)}`:`${a}:${mm(s)}`}function yM(o){if(o==null||o.length===0)return"—";const e=new Date(o);if(Number.isNaN(e.getTime()))return"—";const n=TA[e.getMonth()]??"";return`${e.getDate()} de ${n} de ${e.getFullYear()}`}const bA={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function AA(o){return o==null?"":String(o).replace(/[&<>"']/g,e=>bA[e]??e)}function t0(o){return o.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}const u_="187",RA=0,ey=1,CA=2,ad=1,wA=2,Ou=3,to=0,vi=1,pr=2,ml=0,Hu=1,ty=2,ny=3,iy=4,NA=5,fl=100,DA=101,LA=102,UA=103,OA=104,PA=200,IA=201,FA=202,zA=203,MM=204,EM=205,BA=206,HA=207,GA=208,VA=209,kA=210,XA=211,qA=212,WA=213,YA=214,n0=0,i0=1,a0=2,qu=3,r0=4,s0=5,o0=6,l0=7,TM=0,jA=1,ZA=2,_r=0,bM=1,AM=2,RM=3,CM=4,wM=5,NM=6,DM=7,LM=300,yl=301,Wu=302,_m=303,gm=304,u0=1e3,mr=1001,c0=1002,Qn=1003,KA=1004,Uf=1005,gi=1006,vm=1007,is=1008,aa=1009,UM=1010,OM=1011,Yu=1012,c_=1013,ka=1014,Ba=1015,Xa=1016,f_=1017,d_=1018,Ml=1020,PM=35902,IM=35899,FM=1021,zM=1022,Ha=1023,fs=1026,as=1027,BM=1028,h_=1029,no=1030,p_=1031,m_=1033,rd=33776,sd=33777,od=33778,ld=33779,f0=35840,d0=35841,h0=35842,p0=35843,m0=36196,_0=37492,g0=37496,v0=37488,x0=37489,pd=37490,S0=37491,y0=37808,M0=37809,E0=37810,T0=37811,b0=37812,A0=37813,R0=37814,C0=37815,w0=37816,N0=37817,D0=37818,L0=37819,U0=37820,O0=37821,P0=36492,I0=36494,F0=36495,z0=36283,B0=36284,md=36285,H0=36286,QA=3200,ay=0,JA=1,ns="",ia="srgb",_d="srgb-linear",gd="linear",Jt="srgb",xm=7680,$A=519,eR=512,tR=513,nR=514,HM=515,iR=516,aR=517,GM=518,VM=519,rR=35044,ry="300 es",Sa=2e3,vd=2001;function sR(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function xd(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function oR(){const o=xd("canvas");return o.style.display="block",o}const sy={};function oy(...o){const e="THREE."+o.shift();console.log(e,...o)}function kM(o){const e=o[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=o[1];n&&n.isStackTrace?o[0]+=" "+n.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function pt(...o){o=kM(o);const e="THREE."+o.shift();{const n=o[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...o)}}function qt(...o){o=kM(o);const e="THREE."+o.shift();{const n=o[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...o)}}function ud(...o){const e=o.join(" ");e in sy||(sy[e]=!0,pt(...o))}function lR(o,e,n){return new Promise(function(a,s){function u(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:s();break;case o.TIMEOUT_EXPIRED:setTimeout(u,n);break;default:a()}}setTimeout(u,n)})}const uR={[n0]:n0,[a0]:o0,[r0]:r0,[qu]:s0,[i0]:i0,[o0]:a0,[l0]:l0,[s0]:qu};class ao{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const a=this._listeners;a[e]===void 0&&(a[e]=[]),a[e].indexOf(n)===-1&&a[e].push(n)}hasEventListener(e,n){const a=this._listeners;return a===void 0?!1:a[e]!==void 0&&a[e].indexOf(n)!==-1}removeEventListener(e,n){const a=this._listeners;if(a===void 0)return;const s=a[e];if(s!==void 0){const u=s.indexOf(n);u!==-1&&s.splice(u,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const a=n[e.type];if(a!==void 0){e.target=this;const s=a.slice(0);for(let u=0,c=s.length;u<c;u++)s[u].call(this,e);e.target=null}}}const ei=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sm=Math.PI/180,G0=180/Math.PI;function ac(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(ei[o&255]+ei[o>>8&255]+ei[o>>16&255]+ei[o>>24&255]+"-"+ei[e&255]+ei[e>>8&255]+"-"+ei[e>>16&15|64]+ei[e>>24&255]+"-"+ei[n&63|128]+ei[n>>8&255]+"-"+ei[n>>16&255]+ei[n>>24&255]+ei[a&255]+ei[a>>8&255]+ei[a>>16&255]+ei[a>>24&255]).toLowerCase()}function Pt(o,e,n){return Math.max(e,Math.min(n,o))}function cR(o,e){return(o%e+e)%e}function ym(o,e,n){return(1-n)*o+n*e}function fR(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function __(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function dR(o,e){if(e.constructor===Float32Array)return o;const n=__(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/n,-1)}function hR(o,e){if(e.constructor===Float32Array)return o;const n=__(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*n)}class $t{static{this.prototype.isVector2=!0}constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,a=this.y,s=e.elements;return this.x=s[0]*n+s[3]*a+s[6],this.y=s[1]*n+s[4]*a+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Pt(this.x,e.x,n.x),this.y=Pt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=Pt(this.x,e,n),this.y=Pt(this.y,e,n),this}clampLength(e,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Pt(a,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const a=this.dot(e)/n;return Math.acos(Pt(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,a=this.y-e.y;return n*n+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,a){return this.x=e.x+(n.x-e.x)*a,this.y=e.y+(n.y-e.y)*a,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const a=Math.cos(n),s=Math.sin(n),u=this.x-e.x,c=this.y-e.y;return this.x=u*a-c*s+e.x,this.y=u*s+c*a+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Dl{constructor(e=0,n=0,a=0,s=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=a,this._w=s}static slerpFlat(e,n,a,s,u,c,d){let p=a[s+0],m=a[s+1],_=a[s+2],g=a[s+3],v=u[c+0],x=u[c+1],T=u[c+2],y=u[c+3];if(g!==y||p!==v||m!==x||_!==T){let S=p*v+m*x+_*T+g*y;S<0&&(v=-v,x=-x,T=-T,y=-y,S=-S);let E=1-d;if(S<.9995){const A=Math.acos(S),P=Math.sin(A);E=Math.sin(E*A)/P,d=Math.sin(d*A)/P,p=p*E+v*d,m=m*E+x*d,_=_*E+T*d,g=g*E+y*d}else{p=p*E+v*d,m=m*E+x*d,_=_*E+T*d,g=g*E+y*d;const A=1/Math.sqrt(p*p+m*m+_*_+g*g);p*=A,m*=A,_*=A,g*=A}}e[n]=p,e[n+1]=m,e[n+2]=_,e[n+3]=g}static multiplyQuaternionsFlat(e,n,a,s,u,c){const d=a[s],p=a[s+1],m=a[s+2],_=a[s+3],g=u[c],v=u[c+1],x=u[c+2],T=u[c+3];return e[n]=d*T+_*g+p*x-m*v,e[n+1]=p*T+_*v+m*g-d*x,e[n+2]=m*T+_*x+d*v-p*g,e[n+3]=_*T-d*g-p*v-m*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,a,s){return this._x=e,this._y=n,this._z=a,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const a=e._x,s=e._y,u=e._z,c=e._order,d=Math.cos,p=Math.sin,m=d(a/2),_=d(s/2),g=d(u/2),v=p(a/2),x=p(s/2),T=p(u/2);switch(c){case"XYZ":this._x=v*_*g+m*x*T,this._y=m*x*g-v*_*T,this._z=m*_*T+v*x*g,this._w=m*_*g-v*x*T;break;case"YXZ":this._x=v*_*g+m*x*T,this._y=m*x*g-v*_*T,this._z=m*_*T-v*x*g,this._w=m*_*g+v*x*T;break;case"ZXY":this._x=v*_*g-m*x*T,this._y=m*x*g+v*_*T,this._z=m*_*T+v*x*g,this._w=m*_*g-v*x*T;break;case"ZYX":this._x=v*_*g-m*x*T,this._y=m*x*g+v*_*T,this._z=m*_*T-v*x*g,this._w=m*_*g+v*x*T;break;case"YZX":this._x=v*_*g+m*x*T,this._y=m*x*g+v*_*T,this._z=m*_*T-v*x*g,this._w=m*_*g-v*x*T;break;case"XZY":this._x=v*_*g-m*x*T,this._y=m*x*g-v*_*T,this._z=m*_*T+v*x*g,this._w=m*_*g+v*x*T;break;default:pt("Quaternion: .setFromEuler() encountered an unknown order: "+c)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const a=n/2,s=Math.sin(a);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(a),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,a=n[0],s=n[4],u=n[8],c=n[1],d=n[5],p=n[9],m=n[2],_=n[6],g=n[10],v=a+d+g;if(v>0){const x=.5/Math.sqrt(v+1);this._w=.25/x,this._x=(_-p)*x,this._y=(u-m)*x,this._z=(c-s)*x}else if(a>d&&a>g){const x=2*Math.sqrt(1+a-d-g);this._w=(_-p)/x,this._x=.25*x,this._y=(s+c)/x,this._z=(u+m)/x}else if(d>g){const x=2*Math.sqrt(1+d-a-g);this._w=(u-m)/x,this._x=(s+c)/x,this._y=.25*x,this._z=(p+_)/x}else{const x=2*Math.sqrt(1+g-a-d);this._w=(c-s)/x,this._x=(u+m)/x,this._y=(p+_)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let a=e.dot(n)+1;return a<1e-8?(a=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=a):(this._x=0,this._y=-e.z,this._z=e.y,this._w=a)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=a),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,n){const a=this.angleTo(e);if(a===0)return this;const s=Math.min(1,n/a);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const a=e._x,s=e._y,u=e._z,c=e._w,d=n._x,p=n._y,m=n._z,_=n._w;return this._x=a*_+c*d+s*m-u*p,this._y=s*_+c*p+u*d-a*m,this._z=u*_+c*m+a*p-s*d,this._w=c*_-a*d-s*p-u*m,this._onChangeCallback(),this}slerp(e,n){let a=e._x,s=e._y,u=e._z,c=e._w,d=this.dot(e);d<0&&(a=-a,s=-s,u=-u,c=-c,d=-d);let p=1-n;if(d<.9995){const m=Math.acos(d),_=Math.sin(m);p=Math.sin(p*m)/_,n=Math.sin(n*m)/_,this._x=this._x*p+a*n,this._y=this._y*p+s*n,this._z=this._z*p+u*n,this._w=this._w*p+c*n,this._onChangeCallback()}else this._x=this._x*p+a*n,this._y=this._y*p+s*n,this._z=this._z*p+u*n,this._w=this._w*p+c*n,this.normalize();return this}slerpQuaternions(e,n,a){return this.copy(e).slerp(n,a)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),a=Math.random(),s=Math.sqrt(1-a),u=Math.sqrt(a);return this.set(s*Math.sin(e),s*Math.cos(e),u*Math.sin(n),u*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class he{static{this.prototype.isVector3=!0}constructor(e=0,n=0,a=0){this.x=e,this.y=n,this.z=a}set(e,n,a){return a===void 0&&(a=this.z),this.x=e,this.y=n,this.z=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(ly.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(ly.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,a=this.y,s=this.z,u=e.elements;return this.x=u[0]*n+u[3]*a+u[6]*s,this.y=u[1]*n+u[4]*a+u[7]*s,this.z=u[2]*n+u[5]*a+u[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,a=this.y,s=this.z,u=e.elements,c=1/(u[3]*n+u[7]*a+u[11]*s+u[15]);return this.x=(u[0]*n+u[4]*a+u[8]*s+u[12])*c,this.y=(u[1]*n+u[5]*a+u[9]*s+u[13])*c,this.z=(u[2]*n+u[6]*a+u[10]*s+u[14])*c,this}applyQuaternion(e){const n=this.x,a=this.y,s=this.z,u=e.x,c=e.y,d=e.z,p=e.w,m=2*(c*s-d*a),_=2*(d*n-u*s),g=2*(u*a-c*n);return this.x=n+p*m+c*g-d*_,this.y=a+p*_+d*m-u*g,this.z=s+p*g+u*_-c*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,a=this.y,s=this.z,u=e.elements;return this.x=u[0]*n+u[4]*a+u[8]*s,this.y=u[1]*n+u[5]*a+u[9]*s,this.z=u[2]*n+u[6]*a+u[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Pt(this.x,e.x,n.x),this.y=Pt(this.y,e.y,n.y),this.z=Pt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=Pt(this.x,e,n),this.y=Pt(this.y,e,n),this.z=Pt(this.z,e,n),this}clampLength(e,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Pt(a,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,a){return this.x=e.x+(n.x-e.x)*a,this.y=e.y+(n.y-e.y)*a,this.z=e.z+(n.z-e.z)*a,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const a=e.x,s=e.y,u=e.z,c=n.x,d=n.y,p=n.z;return this.x=s*p-u*d,this.y=u*c-a*p,this.z=a*d-s*c,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const a=e.dot(this)/n;return this.copy(e).multiplyScalar(a)}projectOnPlane(e){return Mm.copy(this).projectOnVector(e),this.sub(Mm)}reflect(e){return this.sub(Mm.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const a=this.dot(e)/n;return Math.acos(Pt(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,a=this.y-e.y,s=this.z-e.z;return n*n+a*a+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,a){const s=Math.sin(n)*e;return this.x=s*Math.sin(a),this.y=Math.cos(n)*e,this.z=s*Math.cos(a),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,a){return this.x=e*Math.sin(n),this.y=a,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),a=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=a,this.z=s,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,a=Math.sqrt(1-n*n);return this.x=a*Math.cos(e),this.y=n,this.z=a*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Mm=new he,ly=new Dl;class vt{static{this.prototype.isMatrix3=!0}constructor(e,n,a,s,u,c,d,p,m){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,a,s,u,c,d,p,m)}set(e,n,a,s,u,c,d,p,m){const _=this.elements;return _[0]=e,_[1]=s,_[2]=d,_[3]=n,_[4]=u,_[5]=p,_[6]=a,_[7]=c,_[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,a=e.elements;return n[0]=a[0],n[1]=a[1],n[2]=a[2],n[3]=a[3],n[4]=a[4],n[5]=a[5],n[6]=a[6],n[7]=a[7],n[8]=a[8],this}extractBasis(e,n,a){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const a=e.elements,s=n.elements,u=this.elements,c=a[0],d=a[3],p=a[6],m=a[1],_=a[4],g=a[7],v=a[2],x=a[5],T=a[8],y=s[0],S=s[3],E=s[6],A=s[1],P=s[4],D=s[7],U=s[2],I=s[5],b=s[8];return u[0]=c*y+d*A+p*U,u[3]=c*S+d*P+p*I,u[6]=c*E+d*D+p*b,u[1]=m*y+_*A+g*U,u[4]=m*S+_*P+g*I,u[7]=m*E+_*D+g*b,u[2]=v*y+x*A+T*U,u[5]=v*S+x*P+T*I,u[8]=v*E+x*D+T*b,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],a=e[1],s=e[2],u=e[3],c=e[4],d=e[5],p=e[6],m=e[7],_=e[8];return n*c*_-n*d*m-a*u*_+a*d*p+s*u*m-s*c*p}invert(){const e=this.elements,n=e[0],a=e[1],s=e[2],u=e[3],c=e[4],d=e[5],p=e[6],m=e[7],_=e[8],g=_*c-d*m,v=d*p-_*u,x=m*u-c*p,T=n*g+a*v+s*x;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/T;return e[0]=g*y,e[1]=(s*m-_*a)*y,e[2]=(d*a-s*c)*y,e[3]=v*y,e[4]=(_*n-s*p)*y,e[5]=(s*u-d*n)*y,e[6]=x*y,e[7]=(a*p-m*n)*y,e[8]=(c*n-a*u)*y,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,a,s,u,c,d){const p=Math.cos(u),m=Math.sin(u);return this.set(a*p,a*m,-a*(p*c+m*d)+c+e,-s*m,s*p,-s*(-m*c+p*d)+d+n,0,0,1),this}scale(e,n){return ud("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Em.makeScale(e,n)),this}rotate(e){return ud("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Em.makeRotation(-e)),this}translate(e,n){return ud("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Em.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),a=Math.sin(e);return this.set(n,-a,0,a,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,a=e.elements;for(let s=0;s<9;s++)if(n[s]!==a[s])return!1;return!0}fromArray(e,n=0){for(let a=0;a<9;a++)this.elements[a]=e[a+n];return this}toArray(e=[],n=0){const a=this.elements;return e[n]=a[0],e[n+1]=a[1],e[n+2]=a[2],e[n+3]=a[3],e[n+4]=a[4],e[n+5]=a[5],e[n+6]=a[6],e[n+7]=a[7],e[n+8]=a[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Em=new vt,uy=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cy=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pR(){const o={enabled:!0,workingColorSpace:_d,spaces:{},convert:function(s,u,c){return this.enabled===!1||u===c||!u||!c||(this.spaces[u].transfer===Jt&&(s.r=gr(s.r),s.g=gr(s.g),s.b=gr(s.b)),this.spaces[u].primaries!==this.spaces[c].primaries&&(s.applyMatrix3(this.spaces[u].toXYZ),s.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===Jt&&(s.r=_l(s.r),s.g=_l(s.g),s.b=_l(s.b))),s},workingToColorSpace:function(s,u){return this.convert(s,this.workingColorSpace,u)},colorSpaceToWorking:function(s,u){return this.convert(s,u,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ns?gd:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,u=this.workingColorSpace){return s.fromArray(this.spaces[u].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,u,c){return s.copy(this.spaces[c].fromXYZ).multiply(this.spaces[u].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],a=[.3127,.329];return o.define({[_d]:{primaries:e,whitePoint:a,transfer:gd,toXYZ:uy,fromXYZ:cy,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ia},outputColorSpaceConfig:{drawingBufferColorSpace:ia}},[ia]:{primaries:e,whitePoint:a,transfer:Jt,toXYZ:uy,fromXYZ:cy,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ia}}}),o}const Ot=pR();function gr(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function _l(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Jo;class mR{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let a;if(e instanceof HTMLCanvasElement)a=e;else{Jo===void 0&&(Jo=xd("canvas")),Jo.width=e.width,Jo.height=e.height;const s=Jo.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),a=Jo}return a.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=xd("canvas");n.width=e.width,n.height=e.height;const a=n.getContext("2d");a.drawImage(e,0,0,e.width,e.height);const s=a.getImageData(0,0,e.width,e.height),u=s.data;for(let c=0;c<u.length;c++)u[c]=gr(u[c]/255)*255;return a.putImageData(s,0,0),n}else if(e.data){const n=e.data.slice(0);for(let a=0;a<n.length;a++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[a]=Math.floor(gr(n[a]/255)*255):n[a]=gr(n[a]);return{data:n,width:e.width,height:e.height}}else return pt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let _R=0;class g_{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_R++}),this.uuid=ac(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const a={uuid:this.uuid,url:""},s=this.data;if(s!==null){let u;if(Array.isArray(s)){u=[];for(let c=0,d=s.length;c<d;c++)s[c].isDataTexture?u.push(Tm(s[c].image)):u.push(Tm(s[c]))}else u=Tm(s);a.url=u}return n||(e.images[this.uuid]=a),a}}function Tm(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?mR.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(pt("Texture: Unable to serialize Texture."),{})}let gR=0;const bm=new he;class ui extends ao{constructor(e=ui.DEFAULT_IMAGE,n=ui.DEFAULT_MAPPING,a=mr,s=mr,u=gi,c=is,d=Ha,p=aa,m=ui.DEFAULT_ANISOTROPY,_=ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gR++}),this.uuid=ac(),this.name="",this.source=new g_(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=a,this.wrapT=s,this.magFilter=u,this.minFilter=c,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=p,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bm).x}get height(){return this.source.getSize(bm).y}get depth(){return this.source.getSize(bm).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const a=e[n];if(a===void 0){pt(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){pt(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&a&&s.isVector2&&a.isVector2||s&&a&&s.isVector3&&a.isVector3||s&&a&&s.isMatrix3&&a.isMatrix3?s.copy(a):this[n]=a}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const a={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),n||(e.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==LM)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case u0:e.x=e.x-Math.floor(e.x);break;case mr:e.x=e.x<0?0:1;break;case c0:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case u0:e.y=e.y-Math.floor(e.y);break;case mr:e.y=e.y<0?0:1;break;case c0:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}ui.DEFAULT_IMAGE=null;ui.DEFAULT_MAPPING=LM;ui.DEFAULT_ANISOTROPY=1;class Ln{static{this.prototype.isVector4=!0}constructor(e=0,n=0,a=0,s=1){this.x=e,this.y=n,this.z=a,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,a,s){return this.x=e,this.y=n,this.z=a,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,a=this.y,s=this.z,u=this.w,c=e.elements;return this.x=c[0]*n+c[4]*a+c[8]*s+c[12]*u,this.y=c[1]*n+c[5]*a+c[9]*s+c[13]*u,this.z=c[2]*n+c[6]*a+c[10]*s+c[14]*u,this.w=c[3]*n+c[7]*a+c[11]*s+c[15]*u,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,a,s,u;const p=e.elements,m=p[0],_=p[4],g=p[8],v=p[1],x=p[5],T=p[9],y=p[2],S=p[6],E=p[10];if(Math.abs(_-v)<.01&&Math.abs(g-y)<.01&&Math.abs(T-S)<.01){if(Math.abs(_+v)<.1&&Math.abs(g+y)<.1&&Math.abs(T+S)<.1&&Math.abs(m+x+E-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const P=(m+1)/2,D=(x+1)/2,U=(E+1)/2,I=(_+v)/4,b=(g+y)/4,C=(T+S)/4;return P>D&&P>U?P<.01?(a=0,s=.707106781,u=.707106781):(a=Math.sqrt(P),s=I/a,u=b/a):D>U?D<.01?(a=.707106781,s=0,u=.707106781):(s=Math.sqrt(D),a=I/s,u=C/s):U<.01?(a=.707106781,s=.707106781,u=0):(u=Math.sqrt(U),a=b/u,s=C/u),this.set(a,s,u,n),this}let A=Math.sqrt((S-T)*(S-T)+(g-y)*(g-y)+(v-_)*(v-_));return Math.abs(A)<.001&&(A=1),this.x=(S-T)/A,this.y=(g-y)/A,this.z=(v-_)/A,this.w=Math.acos((m+x+E-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Pt(this.x,e.x,n.x),this.y=Pt(this.y,e.y,n.y),this.z=Pt(this.z,e.z,n.z),this.w=Pt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=Pt(this.x,e,n),this.y=Pt(this.y,e,n),this.z=Pt(this.z,e,n),this.w=Pt(this.w,e,n),this}clampLength(e,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Pt(a,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,a){return this.x=e.x+(n.x-e.x)*a,this.y=e.y+(n.y-e.y)*a,this.z=e.z+(n.z-e.z)*a,this.w=e.w+(n.w-e.w)*a,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class vR extends ao{constructor(e=1,n=1,a={}){super(),a=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},a),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=a.depth,this.scissor=new Ln(0,0,e,n),this.scissorTest=!1,this.viewport=new Ln(0,0,e,n),this.textures=[];const s=a.count;for(let u=0;u<s;u++)this.textures[u]=new ui({width:e,height:n,depth:a.depth}),this.textures[u].isRenderTargetTexture=!0,this.textures[u].renderTarget=this;this._setTextureOptions(a),this.depthBuffer=a.depthBuffer,this.stencilBuffer=a.stencilBuffer,this.resolveColorBuffer=a.resolveColorBuffer,this.resolveDepthBuffer=a.resolveDepthBuffer,this.resolveStencilBuffer=a.resolveStencilBuffer,this.storeMultisampledColorBuffer=a.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=a.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=a.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=a.depthTexture,this.samples=a.samples,this.multiview=a.multiview,this.useArrayDepthTexture=a.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:gi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let a=0;a<this.textures.length;a++)this.textures[a].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,a=1){if(this.width!==e||this.height!==n||this.depth!==a){this.width=e,this.height=n,this.depth=a;for(let s=0,u=this.textures.length;s<u;s++)this.textures[s].image.width=e,this.textures[s].image.height=n,this.textures[s].image.depth=a,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,a=e.textures.length;n<a;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const s=Object.assign({},e.textures[n].image);this.textures[n].source=new g_(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Va extends vR{constructor(e=1,n=1,a={}){super(e,n,a),this.isWebGLRenderTarget=!0}}class XM extends ui{constructor(e=null,n=1,a=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:a,depth:s},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class xR extends ui{constructor(e=null,n=1,a=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:a,depth:s},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class bn{static{this.prototype.isMatrix4=!0}constructor(e,n,a,s,u,c,d,p,m,_,g,v,x,T,y,S){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,a,s,u,c,d,p,m,_,g,v,x,T,y,S)}set(e,n,a,s,u,c,d,p,m,_,g,v,x,T,y,S){const E=this.elements;return E[0]=e,E[4]=n,E[8]=a,E[12]=s,E[1]=u,E[5]=c,E[9]=d,E[13]=p,E[2]=m,E[6]=_,E[10]=g,E[14]=v,E[3]=x,E[7]=T,E[11]=y,E[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new bn().fromArray(this.elements)}copy(e){const n=this.elements,a=e.elements;return n[0]=a[0],n[1]=a[1],n[2]=a[2],n[3]=a[3],n[4]=a[4],n[5]=a[5],n[6]=a[6],n[7]=a[7],n[8]=a[8],n[9]=a[9],n[10]=a[10],n[11]=a[11],n[12]=a[12],n[13]=a[13],n[14]=a[14],n[15]=a[15],this}copyPosition(e){const n=this.elements,a=e.elements;return n[12]=a[12],n[13]=a[13],n[14]=a[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,a){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),a.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this)}makeBasis(e,n,a){return this.set(e.x,n.x,a.x,0,e.y,n.y,a.y,0,e.z,n.z,a.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,a=e.elements,s=1/$o.setFromMatrixColumn(e,0).length(),u=1/$o.setFromMatrixColumn(e,1).length(),c=1/$o.setFromMatrixColumn(e,2).length();return n[0]=a[0]*s,n[1]=a[1]*s,n[2]=a[2]*s,n[3]=0,n[4]=a[4]*u,n[5]=a[5]*u,n[6]=a[6]*u,n[7]=0,n[8]=a[8]*c,n[9]=a[9]*c,n[10]=a[10]*c,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,a=e.x,s=e.y,u=e.z,c=Math.cos(a),d=Math.sin(a),p=Math.cos(s),m=Math.sin(s),_=Math.cos(u),g=Math.sin(u);if(e.order==="XYZ"){const v=c*_,x=c*g,T=d*_,y=d*g;n[0]=p*_,n[4]=-p*g,n[8]=m,n[1]=x+T*m,n[5]=v-y*m,n[9]=-d*p,n[2]=y-v*m,n[6]=T+x*m,n[10]=c*p}else if(e.order==="YXZ"){const v=p*_,x=p*g,T=m*_,y=m*g;n[0]=v+y*d,n[4]=T*d-x,n[8]=c*m,n[1]=c*g,n[5]=c*_,n[9]=-d,n[2]=x*d-T,n[6]=y+v*d,n[10]=c*p}else if(e.order==="ZXY"){const v=p*_,x=p*g,T=m*_,y=m*g;n[0]=v-y*d,n[4]=-c*g,n[8]=T+x*d,n[1]=x+T*d,n[5]=c*_,n[9]=y-v*d,n[2]=-c*m,n[6]=d,n[10]=c*p}else if(e.order==="ZYX"){const v=c*_,x=c*g,T=d*_,y=d*g;n[0]=p*_,n[4]=T*m-x,n[8]=v*m+y,n[1]=p*g,n[5]=y*m+v,n[9]=x*m-T,n[2]=-m,n[6]=d*p,n[10]=c*p}else if(e.order==="YZX"){const v=c*p,x=c*m,T=d*p,y=d*m;n[0]=p*_,n[4]=y-v*g,n[8]=T*g+x,n[1]=g,n[5]=c*_,n[9]=-d*_,n[2]=-m*_,n[6]=x*g+T,n[10]=v-y*g}else if(e.order==="XZY"){const v=c*p,x=c*m,T=d*p,y=d*m;n[0]=p*_,n[4]=-g,n[8]=m*_,n[1]=v*g+y,n[5]=c*_,n[9]=x*g-T,n[2]=T*g-x,n[6]=d*_,n[10]=y*g+v}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(SR,e,yR)}lookAt(e,n,a){const s=this.elements;return Ui.subVectors(e,n),Ui.lengthSq()===0&&(Ui.z=1),Ui.normalize(),Kr.crossVectors(a,Ui),Kr.lengthSq()===0&&(Math.abs(a.z)===1?Ui.x+=1e-4:Ui.z+=1e-4,Ui.normalize(),Kr.crossVectors(a,Ui)),Kr.normalize(),Of.crossVectors(Ui,Kr),s[0]=Kr.x,s[4]=Of.x,s[8]=Ui.x,s[1]=Kr.y,s[5]=Of.y,s[9]=Ui.y,s[2]=Kr.z,s[6]=Of.z,s[10]=Ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const a=e.elements,s=n.elements,u=this.elements,c=a[0],d=a[4],p=a[8],m=a[12],_=a[1],g=a[5],v=a[9],x=a[13],T=a[2],y=a[6],S=a[10],E=a[14],A=a[3],P=a[7],D=a[11],U=a[15],I=s[0],b=s[4],C=s[8],H=s[12],z=s[1],Y=s[5],Q=s[9],re=s[13],G=s[2],ee=s[6],k=s[10],X=s[14],le=s[3],te=s[7],ce=s[11],ye=s[15];return u[0]=c*I+d*z+p*G+m*le,u[4]=c*b+d*Y+p*ee+m*te,u[8]=c*C+d*Q+p*k+m*ce,u[12]=c*H+d*re+p*X+m*ye,u[1]=_*I+g*z+v*G+x*le,u[5]=_*b+g*Y+v*ee+x*te,u[9]=_*C+g*Q+v*k+x*ce,u[13]=_*H+g*re+v*X+x*ye,u[2]=T*I+y*z+S*G+E*le,u[6]=T*b+y*Y+S*ee+E*te,u[10]=T*C+y*Q+S*k+E*ce,u[14]=T*H+y*re+S*X+E*ye,u[3]=A*I+P*z+D*G+U*le,u[7]=A*b+P*Y+D*ee+U*te,u[11]=A*C+P*Q+D*k+U*ce,u[15]=A*H+P*re+D*X+U*ye,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],a=e[4],s=e[8],u=e[12],c=e[1],d=e[5],p=e[9],m=e[13],_=e[2],g=e[6],v=e[10],x=e[14],T=e[3],y=e[7],S=e[11],E=e[15],A=p*x-m*v,P=d*x-m*g,D=d*v-p*g,U=c*x-m*_,I=c*v-p*_,b=c*g-d*_;return n*(y*A-S*P+E*D)-a*(T*A-S*U+E*I)+s*(T*P-y*U+E*b)-u*(T*D-y*I+S*b)}determinantAffine(){const e=this.elements,n=e[0],a=e[4],s=e[8],u=e[1],c=e[5],d=e[9],p=e[2],m=e[6],_=e[10];return n*(c*_-d*m)-a*(u*_-d*p)+s*(u*m-c*p)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,a){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=n,s[14]=a),this}invert(){const e=this.elements,n=e[0],a=e[1],s=e[2],u=e[3],c=e[4],d=e[5],p=e[6],m=e[7],_=e[8],g=e[9],v=e[10],x=e[11],T=e[12],y=e[13],S=e[14],E=e[15],A=n*d-a*c,P=n*p-s*c,D=n*m-u*c,U=a*p-s*d,I=a*m-u*d,b=s*m-u*p,C=_*y-g*T,H=_*S-v*T,z=_*E-x*T,Y=g*S-v*y,Q=g*E-x*y,re=v*E-x*S,G=A*re-P*Q+D*Y+U*z-I*H+b*C;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const ee=1/G;return e[0]=(d*re-p*Q+m*Y)*ee,e[1]=(s*Q-a*re-u*Y)*ee,e[2]=(y*b-S*I+E*U)*ee,e[3]=(v*I-g*b-x*U)*ee,e[4]=(p*z-c*re-m*H)*ee,e[5]=(n*re-s*z+u*H)*ee,e[6]=(S*D-T*b-E*P)*ee,e[7]=(_*b-v*D+x*P)*ee,e[8]=(c*Q-d*z+m*C)*ee,e[9]=(a*z-n*Q-u*C)*ee,e[10]=(T*I-y*D+E*A)*ee,e[11]=(g*D-_*I-x*A)*ee,e[12]=(d*H-c*Y-p*C)*ee,e[13]=(n*Y-a*H+s*C)*ee,e[14]=(y*P-T*U-S*A)*ee,e[15]=(_*U-g*P+v*A)*ee,this}scale(e){const n=this.elements,a=e.x,s=e.y,u=e.z;return n[0]*=a,n[4]*=s,n[8]*=u,n[1]*=a,n[5]*=s,n[9]*=u,n[2]*=a,n[6]*=s,n[10]*=u,n[3]*=a,n[7]*=s,n[11]*=u,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],a=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,a,s))}makeTranslation(e,n,a){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,a,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),a=Math.sin(e);return this.set(1,0,0,0,0,n,-a,0,0,a,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),a=Math.sin(e);return this.set(n,0,a,0,0,1,0,0,-a,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),a=Math.sin(e);return this.set(n,-a,0,0,a,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const a=Math.cos(n),s=Math.sin(n),u=1-a,c=e.x,d=e.y,p=e.z,m=u*c,_=u*d;return this.set(m*c+a,m*d-s*p,m*p+s*d,0,m*d+s*p,_*d+a,_*p-s*c,0,m*p-s*d,_*p+s*c,u*p*p+a,0,0,0,0,1),this}makeScale(e,n,a){return this.set(e,0,0,0,0,n,0,0,0,0,a,0,0,0,0,1),this}makeShear(e,n,a,s,u,c){return this.set(1,a,u,0,e,1,c,0,n,s,1,0,0,0,0,1),this}compose(e,n,a){const s=this.elements,u=n._x,c=n._y,d=n._z,p=n._w,m=u+u,_=c+c,g=d+d,v=u*m,x=u*_,T=u*g,y=c*_,S=c*g,E=d*g,A=p*m,P=p*_,D=p*g,U=a.x,I=a.y,b=a.z;return s[0]=(1-(y+E))*U,s[1]=(x+D)*U,s[2]=(T-P)*U,s[3]=0,s[4]=(x-D)*I,s[5]=(1-(v+E))*I,s[6]=(S+A)*I,s[7]=0,s[8]=(T+P)*b,s[9]=(S-A)*b,s[10]=(1-(v+y))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,n,a){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const u=this.determinantAffine();if(u===0)return a.set(1,1,1),n.identity(),this;let c=$o.set(s[0],s[1],s[2]).length();const d=$o.set(s[4],s[5],s[6]).length(),p=$o.set(s[8],s[9],s[10]).length();u<0&&(c=-c),ma.copy(this);const m=1/c,_=1/d,g=1/p;return ma.elements[0]*=m,ma.elements[1]*=m,ma.elements[2]*=m,ma.elements[4]*=_,ma.elements[5]*=_,ma.elements[6]*=_,ma.elements[8]*=g,ma.elements[9]*=g,ma.elements[10]*=g,n.setFromRotationMatrix(ma),a.x=c,a.y=d,a.z=p,this}makePerspective(e,n,a,s,u,c,d=Sa,p=!1){const m=this.elements,_=2*u/(n-e),g=2*u/(a-s),v=(n+e)/(n-e),x=(a+s)/(a-s);let T,y;if(p)T=u/(c-u),y=c*u/(c-u);else if(d===Sa)T=-(c+u)/(c-u),y=-2*c*u/(c-u);else if(d===vd)T=-c/(c-u),y=-c*u/(c-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=_,m[4]=0,m[8]=v,m[12]=0,m[1]=0,m[5]=g,m[9]=x,m[13]=0,m[2]=0,m[6]=0,m[10]=T,m[14]=y,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,n,a,s,u,c,d=Sa,p=!1){const m=this.elements,_=2/(n-e),g=2/(a-s),v=-(n+e)/(n-e),x=-(a+s)/(a-s);let T,y;if(p)T=1/(c-u),y=c/(c-u);else if(d===Sa)T=-2/(c-u),y=-(c+u)/(c-u);else if(d===vd)T=-1/(c-u),y=-u/(c-u);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=_,m[4]=0,m[8]=0,m[12]=v,m[1]=0,m[5]=g,m[9]=0,m[13]=x,m[2]=0,m[6]=0,m[10]=T,m[14]=y,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const n=this.elements,a=e.elements;for(let s=0;s<16;s++)if(n[s]!==a[s])return!1;return!0}fromArray(e,n=0){for(let a=0;a<16;a++)this.elements[a]=e[a+n];return this}toArray(e=[],n=0){const a=this.elements;return e[n]=a[0],e[n+1]=a[1],e[n+2]=a[2],e[n+3]=a[3],e[n+4]=a[4],e[n+5]=a[5],e[n+6]=a[6],e[n+7]=a[7],e[n+8]=a[8],e[n+9]=a[9],e[n+10]=a[10],e[n+11]=a[11],e[n+12]=a[12],e[n+13]=a[13],e[n+14]=a[14],e[n+15]=a[15],e}}const $o=new he,ma=new bn,SR=new he(0,0,0),yR=new he(1,1,1),Kr=new he,Of=new he,Ui=new he,fy=new bn,dy=new Dl;class io{constructor(e=0,n=0,a=0,s=io.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=a,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,a,s=this._order){return this._x=e,this._y=n,this._z=a,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,a=!0){const s=e.elements,u=s[0],c=s[4],d=s[8],p=s[1],m=s[5],_=s[9],g=s[2],v=s[6],x=s[10];switch(n){case"XYZ":this._y=Math.asin(Pt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-_,x),this._z=Math.atan2(-c,u)):(this._x=Math.atan2(v,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(d,x),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-g,u),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-c,m)):(this._y=0,this._z=Math.atan2(p,u));break;case"ZYX":this._y=Math.asin(-Pt(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(v,x),this._z=Math.atan2(p,u)):(this._x=0,this._z=Math.atan2(-c,m));break;case"YZX":this._z=Math.asin(Pt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-_,m),this._y=Math.atan2(-g,u)):(this._x=0,this._y=Math.atan2(d,x));break;case"XZY":this._z=Math.asin(-Pt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(v,m),this._y=Math.atan2(d,u)):(this._x=Math.atan2(-_,x),this._y=0);break;default:pt("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,a===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,a){return fy.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fy,n,a)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return dy.setFromEuler(this),this.setFromQuaternion(dy,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}io.DEFAULT_ORDER="XYZ";class qM{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let MR=0;const hy=new he,el=new Dl,or=new bn,Pf=new he,Cu=new he,ER=new he,TR=new Dl,py=new he(1,0,0),my=new he(0,1,0),_y=new he(0,0,1),gy={type:"added"},bR={type:"removed"},tl={type:"childadded",child:null},Am={type:"childremoved",child:null};class Hi extends ao{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:MR++}),this.uuid=ac(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Hi.DEFAULT_UP.clone();const e=new he,n=new io,a=new Dl,s=new he(1,1,1);function u(){a.setFromEuler(n,!1)}function c(){n.setFromQuaternion(a,void 0,!1)}n._onChange(u),a._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bn},normalMatrix:{value:new vt}}),this.matrix=new bn,this.matrixWorld=new bn,this.matrixAutoUpdate=Hi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Hi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qM,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return el.setFromAxisAngle(e,n),this.quaternion.multiply(el),this}rotateOnWorldAxis(e,n){return el.setFromAxisAngle(e,n),this.quaternion.premultiply(el),this}rotateX(e){return this.rotateOnAxis(py,e)}rotateY(e){return this.rotateOnAxis(my,e)}rotateZ(e){return this.rotateOnAxis(_y,e)}translateOnAxis(e,n){return hy.copy(e).applyQuaternion(this.quaternion),this.position.add(hy.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(py,e)}translateY(e){return this.translateOnAxis(my,e)}translateZ(e){return this.translateOnAxis(_y,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(or.copy(this.matrixWorld).invert())}lookAt(e,n,a){e.isVector3?Pf.copy(e):Pf.set(e,n,a);const s=this.parent;this.updateWorldMatrix(!0,!1),Cu.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?or.lookAt(Cu,Pf,this.up):or.lookAt(Pf,Cu,this.up),this.quaternion.setFromRotationMatrix(or),s&&(or.extractRotation(s.matrixWorld),el.setFromRotationMatrix(or),this.quaternion.premultiply(el.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(qt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gy),tl.child=e,this.dispatchEvent(tl),tl.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(bR),Am.child=e,this.dispatchEvent(Am),Am.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),or.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),or.multiply(e.parent.matrixWorld)),e.applyMatrix4(or),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gy),tl.child=e,this.dispatchEvent(tl),tl.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let a=0,s=this.children.length;a<s;a++){const c=this.children[a].getObjectByProperty(e,n);if(c!==void 0)return c}}getObjectsByProperty(e,n,a=[]){this[e]===n&&a.push(this);const s=this.children;for(let u=0,c=s.length;u<c;u++)s[u].getObjectsByProperty(e,n,a);return a}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cu,e,ER),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cu,TR,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let a=0,s=n.length;a<s;a++)n[a].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let a=0,s=n.length;a<s;a++)n[a].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,a=e.y,s=e.z,u=this.matrix.elements;u[12]+=n-u[0]*n-u[4]*a-u[8]*s,u[13]+=a-u[1]*n-u[5]*a-u[9]*s,u[14]+=s-u[2]*n-u[6]*a-u[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let a=0,s=n.length;a<s;a++)n[a].updateMatrixWorld(e)}updateWorldMatrix(e,n,a=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||a)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,a=!0),n===!0){const u=this.children;for(let c=0,d=u.length;c<d;c++)u[c].updateWorldMatrix(!1,!0,a)}}toJSON(e){const n=e===void 0||typeof e=="string",a={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(d=>({...d})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function u(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=u(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let m=0,_=p.length;m<_;m++){const g=p[m];u(e.shapes,g)}else u(e.shapes,p)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,m=this.material.length;p<m;p++)d.push(u(e.materials,this.material[p]));s.material=d}else s.material=u(e.materials,this.material);if(this.children.length>0){s.children=[];for(let d=0;d<this.children.length;d++)s.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];s.animations.push(u(e.animations,p))}}if(n){const d=c(e.geometries),p=c(e.materials),m=c(e.textures),_=c(e.images),g=c(e.shapes),v=c(e.skeletons),x=c(e.animations),T=c(e.nodes);d.length>0&&(a.geometries=d),p.length>0&&(a.materials=p),m.length>0&&(a.textures=m),_.length>0&&(a.images=_),g.length>0&&(a.shapes=g),v.length>0&&(a.skeletons=v),x.length>0&&(a.animations=x),T.length>0&&(a.nodes=T)}return a.object=s,a;function c(d){const p=[];for(const m in d){const _=d[m];delete _.metadata,p.push(_)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let a=0;a<e.children.length;a++){const s=e.children[a];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Hi.DEFAULT_UP=new he(0,1,0);Hi.DEFAULT_MATRIX_AUTO_UPDATE=!0;Hi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class If extends Hi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const AR={type:"move"};class Rm{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new If,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new If,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new he,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new he),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new If,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new he,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new he,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const a of e.hand.values())this._getHandJoint(n,a)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,a){let s=null,u=null,c=null;const d=this._targetRay,p=this._grip,m=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(m&&e.hand){c=!0;for(const y of e.hand.values()){const S=n.getJointPose(y,a),E=this._getHandJoint(m,y);S!==null&&(E.matrix.fromArray(S.transform.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale),E.matrixWorldNeedsUpdate=!0,E.jointRadius=S.radius),E.visible=S!==null}const _=m.joints["index-finger-tip"],g=m.joints["thumb-tip"],v=_.position.distanceTo(g.position),x=.02,T=.005;m.inputState.pinching&&v>x+T?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&v<=x-T&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(u=n.getPose(e.gripSpace,a),u!==null&&(p.matrix.fromArray(u.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,u.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(u.linearVelocity)):p.hasLinearVelocity=!1,u.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(u.angularVelocity)):p.hasAngularVelocity=!1,p.eventsEnabled&&p.dispatchEvent({type:"gripUpdated",data:e,target:this})));d!==null&&(s=n.getPose(e.targetRaySpace,a),s===null&&u!==null&&(s=u),s!==null&&(d.matrix.fromArray(s.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,s.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(s.linearVelocity)):d.hasLinearVelocity=!1,s.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(s.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(AR)))}return d!==null&&(d.visible=s!==null),p!==null&&(p.visible=u!==null),m!==null&&(m.visible=c!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const a=new If;a.matrixAutoUpdate=!1,a.visible=!1,e.joints[n.jointName]=a,e.add(a)}return e.joints[n.jointName]}}const WM={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qr={h:0,s:0,l:0},Ff={h:0,s:0,l:0};function Cm(o,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?o+(e-o)*6*n:n<1/2?e:n<2/3?o+(e-o)*6*(2/3-n):o}class Wt{constructor(e,n,a){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,a)}set(e,n,a){if(n===void 0&&a===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,n,a);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=ia){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ot.colorSpaceToWorking(this,n),this}setRGB(e,n,a,s=Ot.workingColorSpace){return this.r=e,this.g=n,this.b=a,Ot.colorSpaceToWorking(this,s),this}setHSL(e,n,a,s=Ot.workingColorSpace){if(e=cR(e,1),n=Pt(n,0,1),a=Pt(a,0,1),n===0)this.r=this.g=this.b=a;else{const u=a<=.5?a*(1+n):a+n-a*n,c=2*a-u;this.r=Cm(c,u,e+1/3),this.g=Cm(c,u,e),this.b=Cm(c,u,e-1/3)}return Ot.colorSpaceToWorking(this,s),this}setStyle(e,n=ia){function a(u){u!==void 0&&parseFloat(u)<1&&pt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let u;const c=s[1],d=s[2];switch(c){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return a(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,n);if(u=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return a(u[4]),this.setRGB(Math.min(100,parseFloat(u[1]))/100,Math.min(100,parseFloat(u[2]))/100,Math.min(100,parseFloat(u[3]))/100,n);break;case"hsl":case"hsla":if(u=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return a(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,n);break;default:pt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const u=s[1],c=u.length;if(c===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,n);if(c===6)return this.setHex(parseInt(u,16),n);pt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=ia){const a=WM[e.toLowerCase()];return a!==void 0?this.setHex(a,n):pt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gr(e.r),this.g=gr(e.g),this.b=gr(e.b),this}copyLinearToSRGB(e){return this.r=_l(e.r),this.g=_l(e.g),this.b=_l(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ia){return Ot.workingToColorSpace(ti.copy(this),e),Math.round(Pt(ti.r*255,0,255))*65536+Math.round(Pt(ti.g*255,0,255))*256+Math.round(Pt(ti.b*255,0,255))}getHexString(e=ia){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Ot.workingColorSpace){Ot.workingToColorSpace(ti.copy(this),n);const a=ti.r,s=ti.g,u=ti.b,c=Math.max(a,s,u),d=Math.min(a,s,u);let p,m;const _=(d+c)/2;if(d===c)p=0,m=0;else{const g=c-d;switch(m=_<=.5?g/(c+d):g/(2-c-d),c){case a:p=(s-u)/g+(s<u?6:0);break;case s:p=(u-a)/g+2;break;case u:p=(a-s)/g+4;break}p/=6}return e.h=p,e.s=m,e.l=_,e}getRGB(e,n=Ot.workingColorSpace){return Ot.workingToColorSpace(ti.copy(this),n),e.r=ti.r,e.g=ti.g,e.b=ti.b,e}getStyle(e=ia){Ot.workingToColorSpace(ti.copy(this),e);const n=ti.r,a=ti.g,s=ti.b;return e!==ia?`color(${e} ${n.toFixed(3)} ${a.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(a*255)},${Math.round(s*255)})`}offsetHSL(e,n,a){return this.getHSL(Qr),this.setHSL(Qr.h+e,Qr.s+n,Qr.l+a)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,a){return this.r=e.r+(n.r-e.r)*a,this.g=e.g+(n.g-e.g)*a,this.b=e.b+(n.b-e.b)*a,this}lerpHSL(e,n){this.getHSL(Qr),e.getHSL(Ff);const a=ym(Qr.h,Ff.h,n),s=ym(Qr.s,Ff.s,n),u=ym(Qr.l,Ff.l,n);return this.setHSL(a,s,u),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,a=this.g,s=this.b,u=e.elements;return this.r=u[0]*n+u[3]*a+u[6]*s,this.g=u[1]*n+u[4]*a+u[7]*s,this.b=u[2]*n+u[5]*a+u[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ti=new Wt;Wt.NAMES=WM;class RR extends Hi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new io,this.environmentIntensity=1,this.environmentRotation=new io,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const _a=new he,lr=new he,wm=new he,ur=new he,nl=new he,il=new he,vy=new he,Nm=new he,Dm=new he,Lm=new he,Um=new Ln,Om=new Ln,Pm=new Ln;class xa{constructor(e=new he,n=new he,a=new he){this.a=e,this.b=n,this.c=a}static getNormal(e,n,a,s){s.subVectors(a,n),_a.subVectors(e,n),s.cross(_a);const u=s.lengthSq();return u>0?s.multiplyScalar(1/Math.sqrt(u)):s.set(0,0,0)}static getBarycoord(e,n,a,s,u){_a.subVectors(s,n),lr.subVectors(a,n),wm.subVectors(e,n);const c=_a.dot(_a),d=_a.dot(lr),p=_a.dot(wm),m=lr.dot(lr),_=lr.dot(wm),g=c*m-d*d;if(g===0)return u.set(0,0,0),null;const v=1/g,x=(m*p-d*_)*v,T=(c*_-d*p)*v;return u.set(1-x-T,T,x)}static containsPoint(e,n,a,s){return this.getBarycoord(e,n,a,s,ur)===null?!1:ur.x>=0&&ur.y>=0&&ur.x+ur.y<=1}static getInterpolation(e,n,a,s,u,c,d,p){return this.getBarycoord(e,n,a,s,ur)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(u,ur.x),p.addScaledVector(c,ur.y),p.addScaledVector(d,ur.z),p)}static getInterpolatedAttribute(e,n,a,s,u,c){return Um.setScalar(0),Om.setScalar(0),Pm.setScalar(0),Um.fromBufferAttribute(e,n),Om.fromBufferAttribute(e,a),Pm.fromBufferAttribute(e,s),c.setScalar(0),c.addScaledVector(Um,u.x),c.addScaledVector(Om,u.y),c.addScaledVector(Pm,u.z),c}static isFrontFacing(e,n,a,s){return _a.subVectors(a,n),lr.subVectors(e,n),_a.cross(lr).dot(s)<0}set(e,n,a){return this.a.copy(e),this.b.copy(n),this.c.copy(a),this}setFromPointsAndIndices(e,n,a,s){return this.a.copy(e[n]),this.b.copy(e[a]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,n,a,s){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,a),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _a.subVectors(this.c,this.b),lr.subVectors(this.a,this.b),_a.cross(lr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return xa.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return xa.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,a,s,u){return xa.getInterpolation(e,this.a,this.b,this.c,n,a,s,u)}containsPoint(e){return xa.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return xa.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const a=this.a,s=this.b,u=this.c;let c,d;nl.subVectors(s,a),il.subVectors(u,a),Nm.subVectors(e,a);const p=nl.dot(Nm),m=il.dot(Nm);if(p<=0&&m<=0)return n.copy(a);Dm.subVectors(e,s);const _=nl.dot(Dm),g=il.dot(Dm);if(_>=0&&g<=_)return n.copy(s);const v=p*g-_*m;if(v<=0&&p>=0&&_<=0&&p-_>0)return c=p/(p-_),n.copy(a).addScaledVector(nl,c);Lm.subVectors(e,u);const x=nl.dot(Lm),T=il.dot(Lm);if(T>=0&&x<=T)return n.copy(u);const y=x*m-p*T;if(y<=0&&m>=0&&T<=0)return d=m/(m-T),n.copy(a).addScaledVector(il,d);const S=_*T-x*g;if(S<=0&&g-_>=0&&x-T>=0)return vy.subVectors(u,s),d=(g-_)/(g-_+(x-T)),n.copy(s).addScaledVector(vy,d);const E=1/(S+y+v);return c=y*E,d=v*E,n.copy(a).addScaledVector(nl,c).addScaledVector(il,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class rc{constructor(e=new he(1/0,1/0,1/0),n=new he(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,a=e.length;n<a;n+=3)this.expandByPoint(ga.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,a=e.count;n<a;n++)this.expandByPoint(ga.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,a=e.length;n<a;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const a=ga.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(a),this.max.copy(e).add(a),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const a=e.geometry;if(a!==void 0){const u=a.getAttribute("position");if(n===!0&&u!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let c=0,d=u.count;c<d;c++)e.isMesh===!0?e.getVertexPosition(c,ga):ga.fromBufferAttribute(u,c),ga.applyMatrix4(e.matrixWorld),this.expandByPoint(ga);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zf.copy(e.boundingBox)):(a.boundingBox===null&&a.computeBoundingBox(),zf.copy(a.boundingBox)),zf.applyMatrix4(e.matrixWorld),this.union(zf)}const s=e.children;for(let u=0,c=s.length;u<c;u++)this.expandByObject(s[u],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ga),ga.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,a;return e.normal.x>0?(n=e.normal.x*this.min.x,a=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,a=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,a+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,a+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,a+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,a+=e.normal.z*this.min.z),n<=-e.constant&&a>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wu),Bf.subVectors(this.max,wu),al.subVectors(e.a,wu),rl.subVectors(e.b,wu),sl.subVectors(e.c,wu),Jr.subVectors(rl,al),$r.subVectors(sl,rl),Hs.subVectors(al,sl);let n=[0,-Jr.z,Jr.y,0,-$r.z,$r.y,0,-Hs.z,Hs.y,Jr.z,0,-Jr.x,$r.z,0,-$r.x,Hs.z,0,-Hs.x,-Jr.y,Jr.x,0,-$r.y,$r.x,0,-Hs.y,Hs.x,0];return!Im(n,al,rl,sl,Bf)||(n=[1,0,0,0,1,0,0,0,1],!Im(n,al,rl,sl,Bf))?!1:(Hf.crossVectors(Jr,$r),n=[Hf.x,Hf.y,Hf.z],Im(n,al,rl,sl,Bf))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ga).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ga).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(cr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),cr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),cr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),cr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),cr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),cr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),cr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),cr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(cr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const cr=[new he,new he,new he,new he,new he,new he,new he,new he],ga=new he,zf=new rc,al=new he,rl=new he,sl=new he,Jr=new he,$r=new he,Hs=new he,wu=new he,Bf=new he,Hf=new he,Gs=new he;function Im(o,e,n,a,s){for(let u=0,c=o.length-3;u<=c;u+=3){Gs.fromArray(o,u);const d=s.x*Math.abs(Gs.x)+s.y*Math.abs(Gs.y)+s.z*Math.abs(Gs.z),p=e.dot(Gs),m=n.dot(Gs),_=a.dot(Gs);if(Math.max(-Math.max(p,m,_),Math.min(p,m,_))>d)return!1}return!0}const Nn=new he,Gf=new $t;let CR=0;class Ks extends ao{constructor(e,n,a=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:CR++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=a,this.usage=rR,this.updateRanges=[],this.gpuType=Ba,this.version=0,this._normalizationScale=e!==void 0?__(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,a){e*=this.itemSize,a*=n.itemSize;for(let s=0,u=this.itemSize;s<u;s++)this.array[e+s]=n.array[a+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,a=this.count;n<a;n++)Gf.fromBufferAttribute(this,n),Gf.applyMatrix3(e),this.setXY(n,Gf.x,Gf.y);else if(this.itemSize===3)for(let n=0,a=this.count;n<a;n++)Nn.fromBufferAttribute(this,n),Nn.applyMatrix3(e),this.setXYZ(n,Nn.x,Nn.y,Nn.z);return this}applyMatrix4(e){for(let n=0,a=this.count;n<a;n++)Nn.fromBufferAttribute(this,n),Nn.applyMatrix4(e),this.setXYZ(n,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(e){for(let n=0,a=this.count;n<a;n++)Nn.fromBufferAttribute(this,n),Nn.applyNormalMatrix(e),this.setXYZ(n,Nn.x,Nn.y,Nn.z);return this}transformDirection(e){for(let n=0,a=this.count;n<a;n++)Nn.fromBufferAttribute(this,n),Nn.transformDirection(e),this.setXYZ(n,Nn.x,Nn.y,Nn.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let a=this.array[e*this.itemSize+n];return this.normalized&&(a=this._denormalize(a)),a}setComponent(e,n,a){return this.normalized&&(a=this._normalize(a)),this.array[e*this.itemSize+n]=a,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,a){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),a=this._normalize(a)),this.array[e+0]=n,this.array[e+1]=a,this}setXYZ(e,n,a,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),a=this._normalize(a),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=a,this.array[e+2]=s,this}setXYZW(e,n,a,s,u){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),a=this._normalize(a),s=this._normalize(s),u=this._normalize(u)),this.array[e+0]=n,this.array[e+1]=a,this.array[e+2]=s,this.array[e+3]=u,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):dR(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):hR(e,this.array)}}class YM extends Ks{constructor(e,n,a){super(new Uint16Array(e),n,a)}}class jM extends Ks{constructor(e,n,a){super(new Uint32Array(e),n,a)}}class vr extends Ks{constructor(e,n,a){super(new Float32Array(e),n,a)}}const wR=new rc,Nu=new he,Fm=new he;class v_{constructor(e=new he,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const a=this.center;n!==void 0?a.copy(n):wR.setFromPoints(e).getCenter(a);let s=0;for(let u=0,c=e.length;u<c;u++)s=Math.max(s,a.distanceToSquared(e[u]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const a=this.center.distanceToSquared(e);return n.copy(e),a>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Nu.subVectors(e,this.center);const n=Nu.lengthSq();if(n>this.radius*this.radius){const a=Math.sqrt(n),s=(a-this.radius)*.5;this.center.addScaledVector(Nu,s/a),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fm.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Nu.copy(e.center).add(Fm)),this.expandByPoint(Nu.copy(e.center).sub(Fm))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let NR=0;const ta=new bn,zm=new Hi,ol=new he,Oi=new rc,Du=new rc,Vn=new he;class ro extends ao{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:NR++}),this.uuid=ac(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sR(e)?jM:YM)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,a=0){this.groups.push({start:e,count:n,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const a=this.attributes.normal;if(a!==void 0){const u=new vt().getNormalMatrix(e);a.applyNormalMatrix(u),a.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ta.makeRotationFromQuaternion(e),this.applyMatrix4(ta),this}rotateX(e){return ta.makeRotationX(e),this.applyMatrix4(ta),this}rotateY(e){return ta.makeRotationY(e),this.applyMatrix4(ta),this}rotateZ(e){return ta.makeRotationZ(e),this.applyMatrix4(ta),this}translate(e,n,a){return ta.makeTranslation(e,n,a),this.applyMatrix4(ta),this}scale(e,n,a){return ta.makeScale(e,n,a),this.applyMatrix4(ta),this}lookAt(e){return zm.lookAt(e),zm.updateMatrix(),this.applyMatrix4(zm.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ol).negate(),this.translate(ol.x,ol.y,ol.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const a=[];for(let s=0,u=e.length;s<u;s++){const c=e[s];a.push(c.x,c.y,c.z||0)}this.setAttribute("position",new vr(a,3))}else{const a=Math.min(e.length,n.count);for(let s=0;s<a;s++){const u=e[s];n.setXYZ(s,u.x,u.y,u.z||0)}e.length>n.count&&pt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rc);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new he(-1/0,-1/0,-1/0),new he(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let a=0,s=n.length;a<s;a++){const u=n[a];Oi.setFromBufferAttribute(u),this.morphTargetsRelative?(Vn.addVectors(this.boundingBox.min,Oi.min),this.boundingBox.expandByPoint(Vn),Vn.addVectors(this.boundingBox.max,Oi.max),this.boundingBox.expandByPoint(Vn)):(this.boundingBox.expandByPoint(Oi.min),this.boundingBox.expandByPoint(Oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new v_);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new he,1/0);return}if(e){const a=this.boundingSphere.center;if(Oi.setFromBufferAttribute(e),n)for(let u=0,c=n.length;u<c;u++){const d=n[u];Du.setFromBufferAttribute(d),this.morphTargetsRelative?(Vn.addVectors(Oi.min,Du.min),Oi.expandByPoint(Vn),Vn.addVectors(Oi.max,Du.max),Oi.expandByPoint(Vn)):(Oi.expandByPoint(Du.min),Oi.expandByPoint(Du.max))}Oi.getCenter(a);let s=0;for(let u=0,c=e.count;u<c;u++)Vn.fromBufferAttribute(e,u),s=Math.max(s,a.distanceToSquared(Vn));if(n)for(let u=0,c=n.length;u<c;u++){const d=n[u],p=this.morphTargetsRelative;for(let m=0,_=d.count;m<_;m++)Vn.fromBufferAttribute(d,m),p&&(ol.fromBufferAttribute(e,m),Vn.add(ol)),s=Math.max(s,a.distanceToSquared(Vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const a=n.position,s=n.normal,u=n.uv;let c=this.getAttribute("tangent");(c===void 0||c.count!==a.count)&&(c=new Ks(new Float32Array(4*a.count),4),this.setAttribute("tangent",c));const d=[],p=[],m=new Uint8Array(a.count);for(let H=0;H<a.count;H++)d[H]=new he,p[H]=new he;const _=new he,g=new he,v=new he,x=new $t,T=new $t,y=new $t,S=new he,E=new he;function A(H,z,Y){m[H]=m[z]=m[Y]=1,_.fromBufferAttribute(a,H),g.fromBufferAttribute(a,z),v.fromBufferAttribute(a,Y),x.fromBufferAttribute(u,H),T.fromBufferAttribute(u,z),y.fromBufferAttribute(u,Y),g.sub(_),v.sub(_),T.sub(x),y.sub(x);const Q=1/(T.x*y.y-y.x*T.y);isFinite(Q)&&(S.copy(g).multiplyScalar(y.y).addScaledVector(v,-T.y).multiplyScalar(Q),E.copy(v).multiplyScalar(T.x).addScaledVector(g,-y.x).multiplyScalar(Q),d[H].add(S),d[z].add(S),d[Y].add(S),p[H].add(E),p[z].add(E),p[Y].add(E))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let H=0,z=P.length;H<z;++H){const Y=P[H],Q=Y.start,re=Y.count;for(let G=Q,ee=Q+re;G<ee;G+=3)A(e.getX(G+0),e.getX(G+1),e.getX(G+2))}const D=new he,U=new he,I=new he,b=new he;function C(H){I.fromBufferAttribute(s,H),b.copy(I);const z=d[H];D.copy(z),D.sub(I.multiplyScalar(I.dot(z))).normalize(),U.crossVectors(b,z);const Q=U.dot(p[H])<0?-1:1;c.setXYZW(H,D.x,D.y,D.z,Q)}for(let H=0,z=a.count;H<z;++H)m[H]&&C(H);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let a=this.getAttribute("normal");if(a===void 0||a.count!==n.count)a=new Ks(new Float32Array(n.count*3),3),this.setAttribute("normal",a);else for(let v=0,x=a.count;v<x;v++)a.setXYZ(v,0,0,0);const s=new he,u=new he,c=new he,d=new he,p=new he,m=new he,_=new he,g=new he;if(e)for(let v=0,x=e.count;v<x;v+=3){const T=e.getX(v+0),y=e.getX(v+1),S=e.getX(v+2);s.fromBufferAttribute(n,T),u.fromBufferAttribute(n,y),c.fromBufferAttribute(n,S),_.subVectors(c,u),g.subVectors(s,u),_.cross(g),d.fromBufferAttribute(a,T),p.fromBufferAttribute(a,y),m.fromBufferAttribute(a,S),d.add(_),p.add(_),m.add(_),a.setXYZ(T,d.x,d.y,d.z),a.setXYZ(y,p.x,p.y,p.z),a.setXYZ(S,m.x,m.y,m.z)}else for(let v=0,x=n.count;v<x;v+=3)s.fromBufferAttribute(n,v+0),u.fromBufferAttribute(n,v+1),c.fromBufferAttribute(n,v+2),_.subVectors(c,u),g.subVectors(s,u),_.cross(g),a.setXYZ(v+0,_.x,_.y,_.z),a.setXYZ(v+1,_.x,_.y,_.z),a.setXYZ(v+2,_.x,_.y,_.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,a=e.count;n<a;n++)Vn.fromBufferAttribute(e,n),Vn.normalize(),e.setXYZ(n,Vn.x,Vn.y,Vn.z)}toNonIndexed(){function e(d,p){const m=d.array,_=d.itemSize,g=d.normalized,v=new m.constructor(p.length*_);let x=0,T=0;for(let y=0,S=p.length;y<S;y++){d.isInterleavedBufferAttribute?x=p[y]*d.data.stride+d.offset:x=p[y]*_;for(let E=0;E<_;E++)v[T++]=m[x++]}return new Ks(v,_,g)}if(this.index===null)return pt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new ro,a=this.index.array,s=this.attributes;for(const d in s){const p=s[d],m=e(p,a);n.setAttribute(d,m)}const u=this.morphAttributes;for(const d in u){const p=[],m=u[d];for(let _=0,g=m.length;_<g;_++){const v=m[_],x=e(v,a);p.push(x)}n.morphAttributes[d]=p}n.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let d=0,p=c.length;d<p;d++){const m=c[d];n.addGroup(m.start,m.count,m.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(e[m]=p[m]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const a=this.attributes;for(const p in a){const m=a[p];e.data.attributes[p]=m.toJSON(e.data)}const s={};let u=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],_=[];for(let g=0,v=m.length;g<v;g++){const x=m[g];_.push(x.toJSON(e.data))}_.length>0&&(s[p]=_,u=!0)}u&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const a=e.index;a!==null&&this.setIndex(a.clone());const s=e.attributes;for(const m in s){const _=s[m];this.setAttribute(m,_.clone(n))}const u=e.morphAttributes;for(const m in u){const _=[],g=u[m];for(let v=0,x=g.length;v<x;v++)_.push(g[v].clone(n));this.morphAttributes[m]=_}this.morphTargetsRelative=e.morphTargetsRelative;const c=e.groups;for(let m=0,_=c.length;m<_;m++){const g=c[m];this.addGroup(g.start,g.count,g.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Bm=new he,DR=new he,LR=new vt;class ts{constructor(e=new he(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,a,s){return this.normal.set(e,n,a),this.constant=s,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,a){const s=Bm.subVectors(a,n).cross(DR.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,a=!0){const s=e.delta(Bm),u=this.normal.dot(s);if(u===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/u;return a===!0&&(c<0||c>1)?null:n.copy(e.start).addScaledVector(s,c)}intersectsLine(e){const n=this.distanceToPoint(e.start),a=this.distanceToPoint(e.end);return n<0&&a>0||a<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const a=n||LR.getNormalMatrix(e),s=this.coplanarPoint(Bm).applyMatrix4(e),u=this.normal.applyMatrix3(a).normalize();return this.constant=-s.dot(u),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let UR=0;class Ud extends ao{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:UR++}),this.uuid=ac(),this.name="",this.type="Material",this.blending=Hu,this.side=to,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=MM,this.blendDst=EM,this.blendEquation=fl,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=qu,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$A,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xm,this.stencilZFail=xm,this.stencilZPass=xm,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const a=e[n];if(a===void 0){pt(`Material: parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){pt(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(a):s&&s.isVector2&&a&&a.isVector2||s&&s.isEuler&&a&&a.isEuler||s&&s.isVector3&&a&&a.isVector3?s.copy(a):this[n]=a}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const a={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};a.uuid=this.uuid,a.type=this.type,a.blending=this.blending,a.side=this.side,a.shadowSide=this.shadowSide,a.vertexColors=this.vertexColors,a.opacity=this.opacity,a.transparent=this.transparent,a.blendSrc=this.blendSrc,a.blendDst=this.blendDst,a.blendEquation=this.blendEquation,a.blendSrcAlpha=this.blendSrcAlpha,a.blendDstAlpha=this.blendDstAlpha,a.blendEquationAlpha=this.blendEquationAlpha,a.blendColor=this.blendColor.getHex(),a.blendAlpha=this.blendAlpha,a.depthFunc=this.depthFunc,a.depthTest=this.depthTest,a.depthWrite=this.depthWrite,a.colorWrite=this.colorWrite,a.clipIntersection=this.clipIntersection,a.clipShadows=this.clipShadows,a.stencilWriteMask=this.stencilWriteMask,a.stencilFunc=this.stencilFunc,a.stencilRef=this.stencilRef,a.stencilFuncMask=this.stencilFuncMask,a.stencilFail=this.stencilFail,a.stencilZFail=this.stencilZFail,a.stencilZPass=this.stencilZPass,a.stencilWrite=this.stencilWrite,a.polygonOffset=this.polygonOffset,a.polygonOffsetFactor=this.polygonOffsetFactor,a.polygonOffsetUnits=this.polygonOffsetUnits,a.dithering=this.dithering,a.alphaTest=this.alphaTest,a.alphaHash=this.alphaHash,a.alphaToCoverage=this.alphaToCoverage,a.premultipliedAlpha=this.premultipliedAlpha,a.forceSinglePass=this.forceSinglePass,a.allowOverride=this.allowOverride,a.visible=this.visible,a.toneMapped=this.toneMapped,a.name=this.name,this.color&&this.color.isColor&&(a.color=this.color.getHex()),this.roughness!==void 0&&(a.roughness=this.roughness),this.metalness!==void 0&&(a.metalness=this.metalness),this.sheen!==void 0&&(a.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(a.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(a.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(a.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(a.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(a.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(a.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(a.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(a.shininess=this.shininess),this.clearcoat!==void 0&&(a.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(a.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(a.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(a.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(a.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(a.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(a.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,a.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(a.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(a.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(a.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(a.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(a.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(a.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(a.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(a.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(a.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(a.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(a.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(a.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(a.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(a.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(a.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(a.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(a.lightMap=this.lightMap.toJSON(e).uuid,a.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(a.aoMap=this.aoMap.toJSON(e).uuid,a.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(a.bumpMap=this.bumpMap.toJSON(e).uuid,a.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(a.normalMap=this.normalMap.toJSON(e).uuid,a.normalMapType=this.normalMapType,a.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(a.displacementMap=this.displacementMap.toJSON(e).uuid,a.displacementScale=this.displacementScale,a.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(a.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(a.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(a.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(a.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(a.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(a.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(a.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(a.combine=this.combine)),this.envMapRotation!==void 0&&(a.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(a.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(a.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(a.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(a.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(a.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(a.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(a.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(a.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(a.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(a.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(a.size=this.size),this.sizeAttenuation!==void 0&&(a.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(a.clippingPlanes=this.clippingPlanes.map(u=>u.toJSON())),this.rotation!==void 0&&(a.rotation=this.rotation),this.depthPacking!==void 0&&(a.depthPacking=this.depthPacking),this.linewidth!==void 0&&(a.linewidth=this.linewidth),this.linecap!==void 0&&(a.linecap=this.linecap),this.linejoin!==void 0&&(a.linejoin=this.linejoin),this.dashSize!==void 0&&(a.dashSize=this.dashSize),this.gapSize!==void 0&&(a.gapSize=this.gapSize),this.scale!==void 0&&(a.scale=this.scale),this.wireframe!==void 0&&(a.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(a.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(a.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(a.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(a.flatShading=this.flatShading),this.fog!==void 0&&(a.fog=this.fog),Object.keys(this.userData).length>0&&(a.userData=this.userData);function s(u){const c=[];for(const d in u){const p=u[d];delete p.metadata,c.push(p)}return c}if(n){const u=s(e.textures),c=s(e.images);u.length>0&&(a.textures=u),c.length>0&&(a.images=c)}return a}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Wt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(a=>new ts().fromJSON(a))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let a=e.normalScale;Array.isArray(a)===!1&&(a=[a,a]),this.normalScale=new $t().fromArray(a)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $t().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let a=null;if(n!==null){const s=n.length;a=new Array(s);for(let u=0;u!==s;++u)a[u]=n[u].clone()}return this.clippingPlanes=a,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const fr=new he,Hm=new he,Vf=new he,kf=new he;class OR{constructor(e=new he,n=new he(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fr)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const a=n.dot(this.direction);return a<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,a)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=fr.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(fr.copy(this.origin).addScaledVector(this.direction,n),fr.distanceToSquared(e))}distanceSqToSegment(e,n,a,s){Hm.copy(e).add(n).multiplyScalar(.5),Vf.copy(n).sub(e).normalize(),kf.copy(this.origin).sub(Hm);const u=e.distanceTo(n)*.5,c=-this.direction.dot(Vf),d=kf.dot(this.direction),p=-kf.dot(Vf),m=kf.lengthSq(),_=Math.abs(1-c*c);let g,v,x,T;if(_>0)if(g=c*p-d,v=c*d-p,T=u*_,g>=0)if(v>=-T)if(v<=T){const y=1/_;g*=y,v*=y,x=g*(g+c*v+2*d)+v*(c*g+v+2*p)+m}else v=u,g=Math.max(0,-(c*v+d)),x=-g*g+v*(v+2*p)+m;else v=-u,g=Math.max(0,-(c*v+d)),x=-g*g+v*(v+2*p)+m;else v<=-T?(g=Math.max(0,-(-c*u+d)),v=g>0?-u:Math.min(Math.max(-u,-p),u),x=-g*g+v*(v+2*p)+m):v<=T?(g=0,v=Math.min(Math.max(-u,-p),u),x=v*(v+2*p)+m):(g=Math.max(0,-(c*u+d)),v=g>0?u:Math.min(Math.max(-u,-p),u),x=-g*g+v*(v+2*p)+m);else v=c>0?-u:u,g=Math.max(0,-(c*v+d)),x=-g*g+v*(v+2*p)+m;return a&&a.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(Hm).addScaledVector(Vf,v),x}intersectSphere(e,n){if(e.radius<0)return null;fr.subVectors(e.center,this.origin);const a=fr.dot(this.direction),s=fr.dot(fr)-a*a,u=e.radius*e.radius;if(s>u)return null;const c=Math.sqrt(u-s),d=a-c,p=a+c;return p<0?null:d<0?this.at(p,n):this.at(d,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const a=-(this.origin.dot(e.normal)+e.constant)/n;return a>=0?a:null}intersectPlane(e,n){const a=this.distanceToPlane(e);return a===null?null:this.at(a,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let a,s,u,c,d,p;const m=1/this.direction.x,_=1/this.direction.y,g=1/this.direction.z,v=this.origin;return m>=0?(a=(e.min.x-v.x)*m,s=(e.max.x-v.x)*m):(a=(e.max.x-v.x)*m,s=(e.min.x-v.x)*m),_>=0?(u=(e.min.y-v.y)*_,c=(e.max.y-v.y)*_):(u=(e.max.y-v.y)*_,c=(e.min.y-v.y)*_),a>c||u>s||((u>a||isNaN(a))&&(a=u),(c<s||isNaN(s))&&(s=c),g>=0?(d=(e.min.z-v.z)*g,p=(e.max.z-v.z)*g):(d=(e.max.z-v.z)*g,p=(e.min.z-v.z)*g),a>p||d>s)||((d>a||a!==a)&&(a=d),(p<s||s!==s)&&(s=p),s<0)?null:this.at(a>=0?a:s,n)}intersectsBox(e){return this.intersectBox(e,fr)!==null}intersectTriangle(e,n,a,s,u){const c=this.origin,d=this.direction,p=d.x,m=d.y,_=d.z,g=e.x-c.x,v=e.y-c.y,x=e.z-c.z,T=n.x-c.x,y=n.y-c.y,S=n.z-c.z,E=a.x-c.x,A=a.y-c.y,P=a.z-c.z,D=Math.abs(p),U=Math.abs(m),I=Math.abs(_);let b,C,H,z,Y,Q,re,G,ee,k,X,le;if(D>=U&&D>=I?(H=p,Q=g,ee=T,le=E,p>=0?(b=m,C=_,z=v,Y=x,re=y,G=S,k=A,X=P):(b=_,C=m,z=x,Y=v,re=S,G=y,k=P,X=A)):U>=I?(H=m,Q=v,ee=y,le=A,m>=0?(b=_,C=p,z=x,Y=g,re=S,G=T,k=P,X=E):(b=p,C=_,z=g,Y=x,re=T,G=S,k=E,X=P)):(H=_,Q=x,ee=S,le=P,_>=0?(b=p,C=m,z=g,Y=v,re=T,G=y,k=E,X=A):(b=m,C=p,z=v,Y=g,re=y,G=T,k=A,X=E)),H===0)return null;const te=b/H,ce=C/H,ye=1/H,He=z-te*Q,tt=Y-ce*Q,L=re-te*ee,K=G-ce*ee,Se=k-te*le,Ee=X-ce*le,ve=Se*K-Ee*L,Ne=He*Ee-tt*Se,$e=L*tt-K*He;if(s){if(ve<0||Ne<0||$e<0)return null}else if((ve<0||Ne<0||$e<0)&&(ve>0||Ne>0||$e>0))return null;const be=ve+Ne+$e;if(be===0)return null;const ke=ye*(ve*Q+Ne*ee+$e*le);return(be>0?ke<0:ke>0)?null:this.at(ke/be,u)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class PR extends Ud{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new io,this.combine=TM,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const xy=new bn,Vs=new OR,Xf=new v_,Sy=new he,qf=new he,Wf=new he,Yf=new he,Gm=new he,jf=new he,yy=new he,Zf=new he;class ds extends Hi{constructor(e=new ro,n=new PR){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,a=Object.keys(n);if(a.length>0){const s=n[a[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,c=s.length;u<c;u++){const d=s[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}getVertexPosition(e,n){const a=this.geometry,s=a.attributes.position,u=a.morphAttributes.position,c=a.morphTargetsRelative;n.fromBufferAttribute(s,e);const d=this.morphTargetInfluences;if(u&&d){jf.set(0,0,0);for(let p=0,m=u.length;p<m;p++){const _=d[p],g=u[p];_!==0&&(Gm.fromBufferAttribute(g,e),c?jf.addScaledVector(Gm,_):jf.addScaledVector(Gm.sub(n),_))}n.add(jf)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const a=this.geometry,s=this.material,u=this.matrixWorld;s!==void 0&&(a.boundingSphere===null&&a.computeBoundingSphere(),Xf.copy(a.boundingSphere),Xf.applyMatrix4(u),Vs.copy(e.ray).recast(e.near),!(Xf.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere(Xf,Sy)===null||Vs.origin.distanceToSquared(Sy)>(e.far-e.near)**2))&&(xy.copy(u).invert(),Vs.copy(e.ray).applyMatrix4(xy),!(a.boundingBox!==null&&Vs.intersectsBox(a.boundingBox)===!1)&&this._computeIntersections(e,n,Vs)))}_computeIntersections(e,n,a){let s;const u=this.geometry,c=this.material,d=u.index,p=u.attributes.position,m=u.attributes.uv,_=u.attributes.uv1,g=u.attributes.normal,v=u.groups,x=u.drawRange;if(d!==null)if(Array.isArray(c))for(let T=0,y=v.length;T<y;T++){const S=v[T],E=c[S.materialIndex],A=Math.max(S.start,x.start),P=Math.min(d.count,Math.min(S.start+S.count,x.start+x.count));for(let D=A,U=P;D<U;D+=3){const I=d.getX(D),b=d.getX(D+1),C=d.getX(D+2);s=Kf(this,E,e,a,m,_,g,I,b,C),s&&(s.faceIndex=Math.floor(D/3),s.face.materialIndex=S.materialIndex,n.push(s))}}else{const T=Math.max(0,x.start),y=Math.min(d.count,x.start+x.count);for(let S=T,E=y;S<E;S+=3){const A=d.getX(S),P=d.getX(S+1),D=d.getX(S+2);s=Kf(this,c,e,a,m,_,g,A,P,D),s&&(s.faceIndex=Math.floor(S/3),n.push(s))}}else if(p!==void 0)if(Array.isArray(c))for(let T=0,y=v.length;T<y;T++){const S=v[T],E=c[S.materialIndex],A=Math.max(S.start,x.start),P=Math.min(p.count,Math.min(S.start+S.count,x.start+x.count));for(let D=A,U=P;D<U;D+=3){const I=D,b=D+1,C=D+2;s=Kf(this,E,e,a,m,_,g,I,b,C),s&&(s.faceIndex=Math.floor(D/3),s.face.materialIndex=S.materialIndex,n.push(s))}}else{const T=Math.max(0,x.start),y=Math.min(p.count,x.start+x.count);for(let S=T,E=y;S<E;S+=3){const A=S,P=S+1,D=S+2;s=Kf(this,c,e,a,m,_,g,A,P,D),s&&(s.faceIndex=Math.floor(S/3),n.push(s))}}}}function IR(o,e,n,a,s,u,c,d){let p;if(e.side===vi?p=a.intersectTriangle(c,u,s,!0,d):p=a.intersectTriangle(s,u,c,e.side===to,d),p===null)return null;Zf.copy(d),Zf.applyMatrix4(o.matrixWorld);const m=n.ray.origin.distanceTo(Zf);return m<n.near||m>n.far?null:{distance:m,point:Zf.clone(),object:o}}function Kf(o,e,n,a,s,u,c,d,p,m){o.getVertexPosition(d,qf),o.getVertexPosition(p,Wf),o.getVertexPosition(m,Yf);const _=IR(o,e,n,a,qf,Wf,Yf,yy);if(_){const g=new he;xa.getBarycoord(yy,qf,Wf,Yf,g),s&&(_.uv=xa.getInterpolatedAttribute(s,d,p,m,g,new $t)),u&&(_.uv1=xa.getInterpolatedAttribute(u,d,p,m,g,new $t)),c&&(_.normal=xa.getInterpolatedAttribute(c,d,p,m,g,new he),_.normal.dot(a.direction)>0&&_.normal.multiplyScalar(-1));const v={a:d,b:p,c:m,normal:new he,materialIndex:0};xa.getNormal(qf,Wf,Yf,v.normal),_.face=v,_.barycoord=g}return _}class FR extends ui{constructor(e=null,n=1,a=1,s,u,c,d,p,m=Qn,_=Qn,g,v){super(null,c,d,p,m,_,s,u,g,v),this.isDataTexture=!0,this.image={data:e,width:n,height:a},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ks=new v_,zR=new $t(.5,.5),Qf=new he;class Sd{constructor(e=new ts,n=new ts,a=new ts,s=new ts,u=new ts,c=new ts){this.planes=[e,n,a,s,u,c]}set(e,n,a,s,u,c){const d=this.planes;return d[0].copy(e),d[1].copy(n),d[2].copy(a),d[3].copy(s),d[4].copy(u),d[5].copy(c),this}copy(e){const n=this.planes;for(let a=0;a<6;a++)n[a].copy(e.planes[a]);return this}setFromProjectionMatrix(e,n=Sa,a=!1){const s=this.planes,u=e.elements,c=u[0],d=u[1],p=u[2],m=u[3],_=u[4],g=u[5],v=u[6],x=u[7],T=u[8],y=u[9],S=u[10],E=u[11],A=u[12],P=u[13],D=u[14],U=u[15];if(s[0].setComponents(m-c,x-_,E-T,U-A).normalize(),s[1].setComponents(m+c,x+_,E+T,U+A).normalize(),s[2].setComponents(m+d,x+g,E+y,U+P).normalize(),s[3].setComponents(m-d,x-g,E-y,U-P).normalize(),a)s[4].setComponents(p,v,S,D).normalize(),s[5].setComponents(m-p,x-v,E-S,U-D).normalize();else if(s[4].setComponents(m-p,x-v,E-S,U-D).normalize(),n===Sa)s[5].setComponents(m+p,x+v,E+S,U+D).normalize();else if(n===vd)s[5].setComponents(p,v,S,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),ks.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(e){ks.center.set(0,0,0);const n=zR.distanceTo(e.center);return ks.radius=.7071067811865476+n,ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(e){const n=this.planes,a=e.center,s=-e.radius;for(let u=0;u<6;u++)if(n[u].distanceToPoint(a)<s)return!1;return!0}intersectsBox(e){const n=this.planes;for(let a=0;a<6;a++){const s=n[a];if(Qf.x=s.normal.x>0?e.max.x:e.min.x,Qf.y=s.normal.y>0?e.max.y:e.min.y,Qf.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Qf)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let a=0;a<6;a++)if(n[a].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const My=new bn;class x_{constructor(){this.coordinateSystem=Sa,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,a=this._frustums;for(let s=0;s<n.length;s++){const u=n[s];My.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),a[s]===void 0&&(a[s]=new Sd),a[s].setFromProjectionMatrix(My,u.coordinateSystem,u.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let a=0;a<this._count;a++)if(n[a].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let a=0;a<this._count;a++)if(n[a].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let a=0;a<this._count;a++)if(n[a].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let a=0;a<this._count;a++)if(n[a].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let a=0;a<this._count;a++)if(n[a].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,a=e._frustums;for(let s=0;s<e._count;s++)n[s]===void 0&&(n[s]=new Sd),n[s].copy(a[s]);return this._count=e._count,this}clone(){return new x_().copy(this)}}class ZM extends ui{constructor(e=[],n=yl,a,s,u,c,d,p,m,_){super(e,n,a,s,u,c,d,p,m,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class El extends ui{constructor(e,n,a=ka,s,u,c,d=Qn,p=Qn,m,_=fs,g=1){if(_!==fs&&_!==as)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const v={width:e,height:n,depth:g};super(v,s,u,c,d,p,_,a,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new g_(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class KM extends El{constructor(e,n=ka,a=yl,s,u,c=Qn,d=Qn,p,m=fs){const _={width:e,height:e,depth:1},g=[_,_,_,_,_,_];super(e,e,n,a,s,u,c,d,p,m),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class QM extends ui{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class sc extends ro{constructor(e=1,n=1,a=1,s=1,u=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:a,widthSegments:s,heightSegments:u,depthSegments:c};const d=this;s=Math.floor(s),u=Math.floor(u),c=Math.floor(c);const p=[],m=[],_=[],g=[];let v=0,x=0;T("z","y","x",-1,-1,a,n,e,c,u,0),T("z","y","x",1,-1,a,n,-e,c,u,1),T("x","z","y",1,1,e,a,n,s,c,2),T("x","z","y",1,-1,e,a,-n,s,c,3),T("x","y","z",1,-1,e,n,a,s,u,4),T("x","y","z",-1,-1,e,n,-a,s,u,5),this.setIndex(p),this.setAttribute("position",new vr(m,3)),this.setAttribute("normal",new vr(_,3)),this.setAttribute("uv",new vr(g,2));function T(y,S,E,A,P,D,U,I,b,C,H){const z=D/b,Y=U/C,Q=D/2,re=U/2,G=I/2,ee=b+1,k=C+1;let X=0,le=0;const te=new he;for(let ce=0;ce<k;ce++){const ye=ce*Y-re;for(let He=0;He<ee;He++){const tt=He*z-Q;te[y]=tt*A,te[S]=ye*P,te[E]=G,m.push(te.x,te.y,te.z),te[y]=0,te[S]=0,te[E]=I>0?1:-1,_.push(te.x,te.y,te.z),g.push(He/b),g.push(1-ce/C),X+=1}}for(let ce=0;ce<C;ce++)for(let ye=0;ye<b;ye++){const He=v+ye+ee*ce,tt=v+ye+ee*(ce+1),L=v+(ye+1)+ee*(ce+1),K=v+(ye+1)+ee*ce;p.push(He,tt,K),p.push(tt,L,K),le+=6}d.addGroup(x,le,H),x+=le,v+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sc(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class oc extends ro{constructor(e=1,n=1,a=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:a,heightSegments:s};const u=e/2,c=n/2,d=Math.floor(a),p=Math.floor(s),m=d+1,_=p+1,g=e/d,v=n/p,x=[],T=[],y=[],S=[];for(let E=0;E<_;E++){const A=E*v-c;for(let P=0;P<m;P++){const D=P*g-u;T.push(D,-A,0),y.push(0,0,1),S.push(P/d),S.push(1-E/p)}}for(let E=0;E<p;E++)for(let A=0;A<d;A++){const P=A+m*E,D=A+m*(E+1),U=A+1+m*(E+1),I=A+1+m*E;x.push(P,D,I),x.push(D,U,I)}this.setIndex(x),this.setAttribute("position",new vr(T,3)),this.setAttribute("normal",new vr(y,3)),this.setAttribute("uv",new vr(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oc(e.width,e.height,e.widthSegments,e.heightSegments)}}function Tl(o){const e={};for(const n in o){e[n]={};for(const a in o[n]){const s=o[n][a];if(Ey(s))s.isRenderTargetTexture?(pt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][a]=null):e[n][a]=s.clone();else if(Array.isArray(s))if(Ey(s[0])){const u=[];for(let c=0,d=s.length;c<d;c++)u[c]=s[c].clone();e[n][a]=u}else e[n][a]=s.slice();else e[n][a]=s}}return e}function li(o){const e={};for(let n=0;n<o.length;n++){const a=Tl(o[n]);for(const s in a)e[s]=a[s]}return e}function Ey(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function BR(o){const e=[];for(let n=0;n<o.length;n++)e.push(o[n].clone());return e}function JM(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ot.workingColorSpace}const HR={clone:Tl,merge:li};var GR=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,VR=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class hs extends Ud{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=GR,this.fragmentShader=VR,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Tl(e.uniforms),this.uniformsGroups=BR(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const s in this.uniforms){const c=this.uniforms[s].value;c&&c.isTexture?n.uniforms[s]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?n.uniforms[s]={type:"c",value:c.getHex()}:c&&c.isVector2?n.uniforms[s]={type:"v2",value:c.toArray()}:c&&c.isVector3?n.uniforms[s]={type:"v3",value:c.toArray()}:c&&c.isVector4?n.uniforms[s]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?n.uniforms[s]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?n.uniforms[s]={type:"m4",value:c.toArray()}:n.uniforms[s]={value:c}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const a={};for(const s in this.extensions)this.extensions[s]===!0&&(a[s]=!0);return Object.keys(a).length>0&&(n.extensions=a),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const a in e.uniforms){const s=e.uniforms[a];switch(this.uniforms[a]={},s.type){case"t":this.uniforms[a].value=n[s.value]||null;break;case"c":this.uniforms[a].value=new Wt().setHex(s.value);break;case"v2":this.uniforms[a].value=new $t().fromArray(s.value);break;case"v3":this.uniforms[a].value=new he().fromArray(s.value);break;case"v4":this.uniforms[a].value=new Ln().fromArray(s.value);break;case"m3":this.uniforms[a].value=new vt().fromArray(s.value);break;case"m4":this.uniforms[a].value=new bn().fromArray(s.value);break;default:this.uniforms[a].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const a in e.extensions)this.extensions[a]=e.extensions[a];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class kR extends hs{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class XR extends Ud{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=QA,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class qR extends Ud{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Jf=new he,$f=new Dl,La=new he;class $M extends Hi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bn,this.projectionMatrix=new bn,this.projectionMatrixInverse=new bn,this.coordinateSystem=Sa,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Jf,$f,La),La.x===1&&La.y===1&&La.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jf,$f,La.set(1,1,1)).invert()}updateWorldMatrix(e,n,a=!1){super.updateWorldMatrix(e,n,a),this.matrixWorld.decompose(Jf,$f,La),La.x===1&&La.y===1&&La.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jf,$f,La.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const es=new he,Ty=new $t,by=new $t;class Pa extends $M{constructor(e=50,n=1,a=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=a,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=G0*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Sm*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return G0*2*Math.atan(Math.tan(Sm*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,a){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(es.x,es.y).multiplyScalar(-e/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(es.x,es.y).multiplyScalar(-e/es.z)}getViewSize(e,n){return this.getViewBounds(e,Ty,by),n.subVectors(by,Ty)}setViewOffset(e,n,a,s,u,c){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=a,this.view.offsetY=s,this.view.width=u,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Sm*.5*this.fov)/this.zoom,a=2*n,s=this.aspect*a,u=-.5*s;const c=this.view;if(this.view!==null&&this.view.enabled){const p=c.fullWidth,m=c.fullHeight;u+=c.offsetX*s/p,n-=c.offsetY*a/m,s*=c.width/p,a*=c.height/m}const d=this.filmOffset;d!==0&&(u+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+s,n,n-a,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class eE extends $M{constructor(e=-1,n=1,a=1,s=-1,u=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=a,this.bottom=s,this.near=u,this.far=c,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,a,s,u,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=a,this.view.offsetY=s,this.view.width=u,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),a=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let u=a-e,c=a+e,d=s+n,p=s-n;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=m*this.view.offsetX,c=u+m*this.view.width,d-=_*this.view.offsetY,p=d-_*this.view.height}this.projectionMatrix.makeOrthographic(u,c,d,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const ll=-90,ul=1;class V0 extends Hi{constructor(e,n,a){super(),this.type="CubeCamera",this.renderTarget=a,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Pa(ll,ul,e,n);s.layers=this.layers,this.add(s);const u=new Pa(ll,ul,e,n);u.layers=this.layers,this.add(u);const c=new Pa(ll,ul,e,n);c.layers=this.layers,this.add(c);const d=new Pa(ll,ul,e,n);d.layers=this.layers,this.add(d);const p=new Pa(ll,ul,e,n);p.layers=this.layers,this.add(p);const m=new Pa(ll,ul,e,n);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[a,s,u,c,d,p]=n;for(const m of n)this.remove(m);if(e===Sa)a.up.set(0,1,0),a.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===vd)a.up.set(0,-1,0),a.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of n)this.add(m),m.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:a,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[u,c,d,p,m,_]=this.children,g=e.getRenderTarget(),v=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const y=a.texture.mipmapsAutoUpdate;a.texture.mipmapsAutoUpdate=!1;let S=!1;e.isWebGLRenderer===!0?S=e.state.buffers.depth.getReversed():S=e.reversedDepthBuffer,e.setRenderTarget(a,0,s),S&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),e.setRenderTarget(a,1,s),S&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),e.setRenderTarget(a,2,s),S&&e.autoClear===!1&&e.clearDepth(),e.render(n,d),e.setRenderTarget(a,3,s),S&&e.autoClear===!1&&e.clearDepth(),e.render(n,p),e.setRenderTarget(a,4,s),S&&e.autoClear===!1&&e.clearDepth(),e.render(n,m),a.texture.mipmapsAutoUpdate=y,e.setRenderTarget(a,5,s),S&&e.autoClear===!1&&e.clearDepth(),e.render(n,_),e.setRenderTarget(g,v,x),e.xr.enabled=T,a.texture.needsPMREMUpdate=!0}}class WR extends Pa{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function Ay(o,e,n,a){const s=YR(a);switch(n){case FM:return o*e;case BM:return o*e/s.components*s.byteLength;case h_:return o*e/s.components*s.byteLength;case no:return o*e*2/s.components*s.byteLength;case p_:return o*e*2/s.components*s.byteLength;case zM:return o*e*3/s.components*s.byteLength;case Ha:return o*e*4/s.components*s.byteLength;case m_:return o*e*4/s.components*s.byteLength;case rd:case sd:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case od:case ld:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case d0:case p0:return Math.max(o,16)*Math.max(e,8)/4;case f0:case h0:return Math.max(o,8)*Math.max(e,8)/2;case m0:case _0:case v0:case x0:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case g0:case pd:case S0:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case y0:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case M0:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case E0:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case T0:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case b0:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case A0:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case R0:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case C0:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case w0:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case N0:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case D0:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case L0:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case U0:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case O0:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case P0:case I0:case F0:return Math.ceil(o/4)*Math.ceil(e/4)*16;case z0:case B0:return Math.ceil(o/4)*Math.ceil(e/4)*8;case md:case H0:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function YR(o){switch(o){case aa:case UM:return{byteLength:1,components:1};case Yu:case OM:case Xa:return{byteLength:2,components:1};case f_:case d_:return{byteLength:2,components:4};case ka:case c_:case Ba:return{byteLength:4,components:1};case PM:case IM:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:u_}}));typeof window<"u"&&(window.__THREE__?pt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=u_);function tE(){let o=null,e=!1,n=null,a=null;function s(u,c){a=o.requestAnimationFrame(s),n(u,c)}return{start:function(){e!==!0&&n!==null&&o!==null&&(a=o.requestAnimationFrame(s),e=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(a),e=!1},setAnimationLoop:function(u){n=u},setContext:function(u){o=u}}}function jR(o){const e=new WeakMap;function n(d,p){const m=d.array,_=d.usage,g=m.byteLength,v=o.createBuffer();o.bindBuffer(p,v),o.bufferData(p,m,_),d.onUploadCallback();let x;if(m instanceof Float32Array)x=o.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)x=o.HALF_FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?x=o.HALF_FLOAT:x=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)x=o.SHORT;else if(m instanceof Uint32Array)x=o.UNSIGNED_INT;else if(m instanceof Int32Array)x=o.INT;else if(m instanceof Int8Array)x=o.BYTE;else if(m instanceof Uint8Array)x=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)x=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:v,type:x,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:g}}function a(d,p,m){const _=p.array,g=p.updateRanges;if(o.bindBuffer(m,d),g.length===0)o.bufferSubData(m,0,_);else{g.sort((x,T)=>x.start-T.start);let v=0;for(let x=1;x<g.length;x++){const T=g[v],y=g[x];y.start<=T.start+T.count+1?T.count=Math.max(T.count,y.start+y.count-T.start):(++v,g[v]=y)}g.length=v+1;for(let x=0,T=g.length;x<T;x++){const y=g[x];o.bufferSubData(m,y.start*_.BYTES_PER_ELEMENT,_,y.start,y.count)}p.clearUpdateRanges()}p.onUploadCallback()}function s(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function u(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(o.deleteBuffer(p.buffer),e.delete(d))}function c(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const _=e.get(d);(!_||_.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=e.get(d);if(m===void 0)e.set(d,n(d,p));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(m.buffer,d,p),m.version=d.version}}return{get:s,remove:u,update:c}}var ZR=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,KR=`#ifdef USE_ALPHAHASH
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
#endif`,QR=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,JR=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$R=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,eC=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tC=`#ifdef USE_AOMAP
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
#endif`,nC=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,iC=`#ifdef USE_BATCHING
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
#endif`,aC=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rC=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sC=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,oC=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lC=`#ifdef USE_IRIDESCENCE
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
#endif`,uC=`#ifdef USE_BUMPMAP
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
#endif`,cC=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hC=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_C=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,vC=`#define PI 3.141592653589793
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
} // validated`,xC=`vec3 transformedNormal = objectNormal;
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
#endif`,SC=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yC=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,MC=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,EC=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,TC="gl_FragColor = linearToOutputTexel( gl_FragColor );",bC=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,AC=`#ifdef USE_ENVMAP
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
#endif`,RC=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,CC=`#ifdef USE_ENVMAP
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
#endif`,wC=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,NC=`#ifdef USE_ENVMAP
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
#endif`,DC=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,LC=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,UC=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,OC=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,PC=`#ifdef USE_GRADIENTMAP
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
}`,IC=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,FC=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zC=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,BC=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,HC=`#ifdef USE_ENVMAP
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
#endif`,GC=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,VC=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kC=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,XC=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qC=`PhysicalMaterial material;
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
#endif`,WC=`uniform sampler2D dfgLUT;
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
}`,YC=`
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
#endif`,jC=`#if defined( RE_IndirectDiffuse )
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
#endif`,ZC=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,KC=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,QC=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,JC=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$C=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,t3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,n3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,i3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,a3=`#if defined( USE_POINTS_UV )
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
#endif`,r3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,s3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,o3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,l3=`#if defined( USE_MORPHCOLORS )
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
#endif`,u3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c3=`#ifdef USE_MORPHTARGETS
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
#endif`,f3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,h3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,p3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,g3=`#ifdef USE_NORMALMAP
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
#endif`,v3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,x3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,S3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,y3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,M3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,E3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,T3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,b3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,R3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,C3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,w3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,N3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,U3=`float getShadowMask() {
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
}`,O3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,P3=`#ifdef USE_SKINNING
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
#endif`,I3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,F3=`#ifdef USE_SKINNING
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
#endif`,z3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,H3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,V3=`#ifdef USE_TRANSMISSION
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
#endif`,k3=`#ifdef USE_TRANSMISSION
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
#endif`,X3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const j3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Z3=`uniform sampler2D t2D;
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
}`,K3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q3=`uniform float backgroundBlurriness;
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
}`,J3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ew=`#include <common>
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
}`,tw=`#if DEPTH_PACKING == 3200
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
}`,nw=`#define DISTANCE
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
}`,iw=`#define DISTANCE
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
}`,aw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sw=`uniform float scale;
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
}`,ow=`uniform vec3 diffuse;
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
}`,lw=`#include <common>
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
}`,uw=`uniform vec3 diffuse;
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
}`,cw=`#define LAMBERT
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
}`,fw=`#define LAMBERT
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
}`,dw=`#define MATCAP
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
}`,hw=`#define MATCAP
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
}`,pw=`#define NORMAL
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
}`,mw=`#define NORMAL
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
}`,_w=`#define PHONG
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
}`,gw=`#define PHONG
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
}`,vw=`#define STANDARD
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
}`,xw=`#define STANDARD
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
}`,Sw=`#define TOON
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
}`,yw=`#define TOON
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
}`,Mw=`uniform float size;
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
}`,Ew=`uniform vec3 diffuse;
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
}`,Tw=`#include <common>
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
}`,bw=`uniform vec3 color;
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
}`,Aw=`uniform float rotation;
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
}`,Rw=`uniform vec3 diffuse;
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
}`,Et={alphahash_fragment:ZR,alphahash_pars_fragment:KR,alphamap_fragment:QR,alphamap_pars_fragment:JR,alphatest_fragment:$R,alphatest_pars_fragment:eC,aomap_fragment:tC,aomap_pars_fragment:nC,batching_pars_vertex:iC,batching_vertex:aC,begin_vertex:rC,beginnormal_vertex:sC,bsdfs:oC,iridescence_fragment:lC,bumpmap_pars_fragment:uC,clipping_planes_fragment:cC,clipping_planes_pars_fragment:fC,clipping_planes_pars_vertex:dC,clipping_planes_vertex:hC,color_fragment:pC,color_pars_fragment:mC,color_pars_vertex:_C,color_vertex:gC,common:vC,defaultnormal_vertex:xC,displacementmap_pars_vertex:SC,displacementmap_vertex:yC,emissivemap_fragment:MC,emissivemap_pars_fragment:EC,colorspace_fragment:TC,colorspace_pars_fragment:bC,envmap_fragment:AC,envmap_common_pars_fragment:RC,envmap_pars_fragment:CC,envmap_pars_vertex:wC,envmap_physical_pars_fragment:HC,envmap_vertex:NC,fog_vertex:DC,fog_pars_vertex:LC,fog_fragment:UC,fog_pars_fragment:OC,gradientmap_pars_fragment:PC,lightmap_pars_fragment:IC,lights_lambert_fragment:FC,lights_lambert_pars_fragment:zC,lights_pars_begin:BC,lights_toon_fragment:GC,lights_toon_pars_fragment:VC,lights_phong_fragment:kC,lights_phong_pars_fragment:XC,lights_physical_fragment:qC,lights_physical_pars_fragment:WC,lights_fragment_begin:YC,lights_fragment_maps:jC,lights_fragment_end:ZC,lightprobes_pars_fragment:KC,logdepthbuf_fragment:QC,logdepthbuf_pars_fragment:JC,logdepthbuf_pars_vertex:$C,logdepthbuf_vertex:e3,map_fragment:t3,map_pars_fragment:n3,map_particle_fragment:i3,map_particle_pars_fragment:a3,metalnessmap_fragment:r3,metalnessmap_pars_fragment:s3,morphinstance_vertex:o3,morphcolor_vertex:l3,morphnormal_vertex:u3,morphtarget_pars_vertex:c3,morphtarget_vertex:f3,normal_fragment_begin:d3,normal_fragment_maps:h3,normal_pars_fragment:p3,normal_pars_vertex:m3,normal_vertex:_3,normalmap_pars_fragment:g3,clearcoat_normal_fragment_begin:v3,clearcoat_normal_fragment_maps:x3,clearcoat_pars_fragment:S3,iridescence_pars_fragment:y3,opaque_fragment:M3,packing:E3,premultiplied_alpha_fragment:T3,project_vertex:b3,dithering_fragment:A3,dithering_pars_fragment:R3,roughnessmap_fragment:C3,roughnessmap_pars_fragment:w3,shadowmap_pars_fragment:N3,shadowmap_pars_vertex:D3,shadowmap_vertex:L3,shadowmask_pars_fragment:U3,skinbase_vertex:O3,skinning_pars_vertex:P3,skinning_vertex:I3,skinnormal_vertex:F3,specularmap_fragment:z3,specularmap_pars_fragment:B3,tonemapping_fragment:H3,tonemapping_pars_fragment:G3,transmission_fragment:V3,transmission_pars_fragment:k3,uv_pars_fragment:X3,uv_pars_vertex:q3,uv_vertex:W3,worldpos_vertex:Y3,background_vert:j3,background_frag:Z3,backgroundCube_vert:K3,backgroundCube_frag:Q3,cube_vert:J3,cube_frag:$3,depth_vert:ew,depth_frag:tw,distance_vert:nw,distance_frag:iw,equirect_vert:aw,equirect_frag:rw,linedashed_vert:sw,linedashed_frag:ow,meshbasic_vert:lw,meshbasic_frag:uw,meshlambert_vert:cw,meshlambert_frag:fw,meshmatcap_vert:dw,meshmatcap_frag:hw,meshnormal_vert:pw,meshnormal_frag:mw,meshphong_vert:_w,meshphong_frag:gw,meshphysical_vert:vw,meshphysical_frag:xw,meshtoon_vert:Sw,meshtoon_frag:yw,points_vert:Mw,points_frag:Ew,shadow_vert:Tw,shadow_frag:bw,sprite_vert:Aw,sprite_frag:Rw},qe={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},Ia={basic:{uniforms:li([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:Et.meshbasic_vert,fragmentShader:Et.meshbasic_frag},lambert:{uniforms:li([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Wt(0)},envMapIntensity:{value:1}}]),vertexShader:Et.meshlambert_vert,fragmentShader:Et.meshlambert_frag},phong:{uniforms:li([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Et.meshphong_vert,fragmentShader:Et.meshphong_frag},standard:{uniforms:li([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag},toon:{uniforms:li([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Et.meshtoon_vert,fragmentShader:Et.meshtoon_frag},matcap:{uniforms:li([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:Et.meshmatcap_vert,fragmentShader:Et.meshmatcap_frag},points:{uniforms:li([qe.points,qe.fog]),vertexShader:Et.points_vert,fragmentShader:Et.points_frag},dashed:{uniforms:li([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Et.linedashed_vert,fragmentShader:Et.linedashed_frag},depth:{uniforms:li([qe.common,qe.displacementmap]),vertexShader:Et.depth_vert,fragmentShader:Et.depth_frag},normal:{uniforms:li([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:Et.meshnormal_vert,fragmentShader:Et.meshnormal_frag},sprite:{uniforms:li([qe.sprite,qe.fog]),vertexShader:Et.sprite_vert,fragmentShader:Et.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Et.background_vert,fragmentShader:Et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:Et.backgroundCube_vert,fragmentShader:Et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Et.cube_vert,fragmentShader:Et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Et.equirect_vert,fragmentShader:Et.equirect_frag},distance:{uniforms:li([qe.common,qe.displacementmap,{referencePosition:{value:new he},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Et.distance_vert,fragmentShader:Et.distance_frag},shadow:{uniforms:li([qe.lights,qe.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:Et.shadow_vert,fragmentShader:Et.shadow_frag}};Ia.physical={uniforms:li([Ia.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag};const ed={r:0,b:0,g:0},Cw=new bn,nE=new vt;nE.set(-1,0,0,0,1,0,0,0,1);function ww(o,e,n,a,s,u){const c=new Wt(0);let d=s===!0?0:1,p,m,_=null,g=0,v=null;function x(A){let P=A.isScene===!0?A.background:null;if(P&&P.isTexture){const D=A.backgroundBlurriness>0;P=e.get(P,D)}return P}function T(A){let P=!1;const D=x(A);D===null?S(c,d):D&&D.isColor&&(S(D,1),P=!0);const U=o.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,u):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,u),(o.autoClear||P)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function y(A,P){const D=x(P);D&&D.isCubeTexture?(m===void 0&&(m=new ds(new sc(1,1,1),new hs({name:"BackgroundCubeMaterial",uniforms:Tl(Ia.backgroundCube.uniforms),vertexShader:Ia.backgroundCube.vertexShader,fragmentShader:Ia.backgroundCube.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(U,I,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(m)),m.material.uniforms.envMap.value=D,m.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(Cw.makeRotationFromEuler(P.backgroundRotation)).transpose(),D.isRenderTargetTexture===!1&&m.material.uniforms.backgroundRotation.value.premultiply(nE),m.material.toneMapped=Ot.getTransfer(D.colorSpace)!==Jt,(_!==D||g!==D.version||v!==o.toneMapping)&&(m.material.needsUpdate=!0,_=D,g=D.version,v=o.toneMapping),m.layers.enableAll(),A.unshift(m,m.geometry,m.material,0,0,null)):D&&D.isTexture&&(p===void 0&&(p=new ds(new oc(2,2),new hs({name:"BackgroundMaterial",uniforms:Tl(Ia.background.uniforms),vertexShader:Ia.background.vertexShader,fragmentShader:Ia.background.fragmentShader,side:to,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(p)),p.material.uniforms.t2D.value=D,p.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,p.material.toneMapped=Ot.getTransfer(D.colorSpace)!==Jt,D.matrixAutoUpdate===!0&&D.updateMatrix(),p.material.uniforms.uvTransform.value.copy(D.matrix),(_!==D||g!==D.version||v!==o.toneMapping)&&(p.material.needsUpdate=!0,_=D,g=D.version,v=o.toneMapping),p.layers.enableAll(),A.unshift(p,p.geometry,p.material,0,0,null))}function S(A,P){A.getRGB(ed,JM(o)),n.buffers.color.setClear(ed.r,ed.g,ed.b,P,u)}function E(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return c},setClearColor:function(A,P=1){c.set(A),d=P,S(c,d)},getClearAlpha:function(){return d},setClearAlpha:function(A){d=A,S(c,d)},render:T,addToRenderList:y,dispose:E}}function Nw(o,e){const n=o.getParameter(o.MAX_VERTEX_ATTRIBS),a={},s=v(null);let u=s,c=!1;function d(Y,Q,re,G,ee){let k=!1;const X=g(Y,G,re,Q);u!==X&&(u=X,m(u.object)),k=x(Y,G,re,ee),k&&T(Y,G,re,ee),ee!==null&&e.update(ee,o.ELEMENT_ARRAY_BUFFER),(k||c)&&(c=!1,D(Y,Q,re,G),ee!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(ee).buffer))}function p(){return o.createVertexArray()}function m(Y){return o.bindVertexArray(Y)}function _(Y){return o.deleteVertexArray(Y)}function g(Y,Q,re,G){const ee=G.wireframe===!0;let k=a[Q.id];k===void 0&&(k={},a[Q.id]=k);const X=Y.isInstancedMesh===!0?Y.id:0;let le=k[X];le===void 0&&(le={},k[X]=le);let te=le[re.id];te===void 0&&(te={},le[re.id]=te);let ce=te[ee];return ce===void 0&&(ce=v(p()),te[ee]=ce),ce}function v(Y){const Q=[],re=[],G=[];for(let ee=0;ee<n;ee++)Q[ee]=0,re[ee]=0,G[ee]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Q,enabledAttributes:re,attributeDivisors:G,object:Y,attributes:{},index:null}}function x(Y,Q,re,G){const ee=u.attributes,k=Q.attributes;let X=0;const le=re.getAttributes();for(const te in le)if(le[te].location>=0){const ye=ee[te];let He=k[te];if(He===void 0&&(te==="instanceMatrix"&&Y.instanceMatrix&&(He=Y.instanceMatrix),te==="instanceColor"&&Y.instanceColor&&(He=Y.instanceColor)),ye===void 0||ye.attribute!==He||He&&ye.data!==He.data)return!0;X++}return u.attributesNum!==X||u.index!==G}function T(Y,Q,re,G){const ee={},k=Q.attributes;let X=0;const le=re.getAttributes();for(const te in le)if(le[te].location>=0){let ye=k[te];ye===void 0&&(te==="instanceMatrix"&&Y.instanceMatrix&&(ye=Y.instanceMatrix),te==="instanceColor"&&Y.instanceColor&&(ye=Y.instanceColor));const He={};He.attribute=ye,ye&&ye.data&&(He.data=ye.data),ee[te]=He,X++}u.attributes=ee,u.attributesNum=X,u.index=G}function y(){const Y=u.newAttributes;for(let Q=0,re=Y.length;Q<re;Q++)Y[Q]=0}function S(Y){E(Y,0)}function E(Y,Q){const re=u.newAttributes,G=u.enabledAttributes,ee=u.attributeDivisors;re[Y]=1,G[Y]===0&&(o.enableVertexAttribArray(Y),G[Y]=1),ee[Y]!==Q&&(o.vertexAttribDivisor(Y,Q),ee[Y]=Q)}function A(){const Y=u.newAttributes,Q=u.enabledAttributes;for(let re=0,G=Q.length;re<G;re++)Q[re]!==Y[re]&&(o.disableVertexAttribArray(re),Q[re]=0)}function P(Y,Q,re,G,ee,k,X){X===!0?o.vertexAttribIPointer(Y,Q,re,ee,k):o.vertexAttribPointer(Y,Q,re,G,ee,k)}function D(Y,Q,re,G){y();const ee=G.attributes,k=re.getAttributes(),X=Q.defaultAttributeValues;for(const le in k){const te=k[le];if(te.location>=0){let ce=ee[le];if(ce===void 0&&(le==="instanceMatrix"&&Y.instanceMatrix&&(ce=Y.instanceMatrix),le==="instanceColor"&&Y.instanceColor&&(ce=Y.instanceColor)),ce!==void 0){const ye=ce.normalized,He=ce.itemSize,tt=e.get(ce);if(tt===void 0)continue;const L=tt.buffer,K=tt.type,Se=tt.bytesPerElement,Ee=K===o.INT||K===o.UNSIGNED_INT||ce.gpuType===c_;if(ce.isInterleavedBufferAttribute){const ve=ce.data,Ne=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,$e=ce.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let be=0;be<te.locationSize;be++)E(te.location+be,ve.meshPerAttribute);Y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let be=0;be<te.locationSize;be++)S(te.location+be);o.bindBuffer(o.ARRAY_BUFFER,L);for(let be=0;be<te.locationSize;be++)P(te.location+be,He/te.locationSize,K,ye,Ne*Se,($e+He/te.locationSize*be)*Se,Ee)}else{if(ce.isInstancedBufferAttribute){for(let ve=0;ve<te.locationSize;ve++)E(te.location+ve,ce.meshPerAttribute);Y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let ve=0;ve<te.locationSize;ve++)S(te.location+ve);o.bindBuffer(o.ARRAY_BUFFER,L);for(let ve=0;ve<te.locationSize;ve++)P(te.location+ve,He/te.locationSize,K,ye,He*Se,He/te.locationSize*ve*Se,Ee)}}else if(X!==void 0){const ye=X[le];if(ye!==void 0)switch(ye.length){case 2:o.vertexAttrib2fv(te.location,ye);break;case 3:o.vertexAttrib3fv(te.location,ye);break;case 4:o.vertexAttrib4fv(te.location,ye);break;default:o.vertexAttrib1fv(te.location,ye)}}}}A()}function U(){H();for(const Y in a){const Q=a[Y];for(const re in Q){const G=Q[re];for(const ee in G){const k=G[ee];for(const X in k)_(k[X].object),delete k[X];delete G[ee]}}delete a[Y]}}function I(Y){if(a[Y.id]===void 0)return;const Q=a[Y.id];for(const re in Q){const G=Q[re];for(const ee in G){const k=G[ee];for(const X in k)_(k[X].object),delete k[X];delete G[ee]}}delete a[Y.id]}function b(Y){for(const Q in a){const re=a[Q];for(const G in re){const ee=re[G];if(ee[Y.id]===void 0)continue;const k=ee[Y.id];for(const X in k)_(k[X].object),delete k[X];delete ee[Y.id]}}}function C(Y){for(const Q in a){const re=a[Q],G=Y.isInstancedMesh===!0?Y.id:0,ee=re[G];if(ee!==void 0){for(const k in ee){const X=ee[k];for(const le in X)_(X[le].object),delete X[le];delete ee[k]}delete re[G],Object.keys(re).length===0&&delete a[Q]}}}function H(){z(),c=!0,u!==s&&(u=s,m(u.object))}function z(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:d,reset:H,resetDefaultState:z,dispose:U,releaseStatesOfGeometry:I,releaseStatesOfObject:C,releaseStatesOfProgram:b,initAttributes:y,enableAttribute:S,disableUnusedAttributes:A}}function Dw(o,e,n){let a;function s(p){a=p}function u(p,m){o.drawArrays(a,p,m),n.update(m,a,1)}function c(p,m,_){_!==0&&(o.drawArraysInstanced(a,p,m,_),n.update(m,a,_))}function d(p,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,p,0,m,0,_);let v=0;for(let x=0;x<_;x++)v+=m[x];n.update(v,a,1)}this.setMode=s,this.render=u,this.renderInstances=c,this.renderMultiDraw=d}function Lw(o,e,n,a){let s;function u(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const b=e.get("EXT_texture_filter_anisotropic");s=o.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function c(b){return!(b!==Ha&&a.convert(b)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(b){const C=b===Xa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==aa&&b!==Ba&&!C&&a.convert(b)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function p(b){if(b==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=n.precision!==void 0?n.precision:"highp";const _=p(m);_!==m&&(pt("WebGLRenderer:",m,"not supported, using",_,"instead."),m=_);const g=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),v=n.logarithmicDepthBuffer===!0&&g===!1;n.reversedDepthBuffer===!0&&g===!1&&pt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&g===!0&&pt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const x=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),E=o.getParameter(o.MAX_VERTEX_ATTRIBS),A=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),P=o.getParameter(o.MAX_VARYING_VECTORS),D=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),U=o.getParameter(o.MAX_SAMPLES),I=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:p,textureFormatReadable:c,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:v,reversedDepthBuffer:g,maxTextures:x,maxVertexTextures:T,maxTextureSize:y,maxCubemapSize:S,maxAttributes:E,maxVertexUniforms:A,maxVaryings:P,maxFragmentUniforms:D,maxSamples:U,samples:I}}function Uw(o){const e=this;let n=null,a=0,s=!1,u=!1;const c=new ts,d=new vt,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(g,v){const x=g.length!==0||v||a!==0||s;return s=v,a=g.length,x},this.beginShadows=function(){u=!0,_(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(g,v){n=_(g,v,0)},this.setState=function(g,v,x){const T=g.clippingPlanes,y=g.clipIntersection,S=g.clipShadows,E=o.get(g);if(!s||T===null||T.length===0||u&&!S)u?_(null):m();else{const A=u?0:a,P=A*4;let D=E.clippingState||null;p.value=D,D=_(T,v,P,x);for(let U=0;U!==P;++U)D[U]=n[U];E.clippingState=D,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=A}};function m(){p.value!==n&&(p.value=n,p.needsUpdate=a>0),e.numPlanes=a,e.numIntersection=0}function _(g,v,x,T){const y=g!==null?g.length:0;let S=null;if(y!==0){if(S=p.value,T!==!0||S===null){const E=x+y*4,A=v.matrixWorldInverse;d.getNormalMatrix(A),(S===null||S.length<E)&&(S=new Float32Array(E));for(let P=0,D=x;P!==y;++P,D+=4)c.copy(g[P]).applyMatrix4(A,d),c.normal.toArray(S,D),S[D+3]=c.constant}p.value=S,p.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,S}}class S_ extends Va{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const a={width:e,height:e,depth:1},s=[a,a,a,a,a,a];this.texture=new ZM(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const a={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new sc(5,5,5),u=new hs({name:"CubemapFromEquirect",uniforms:Tl(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:vi,blending:ml});u.uniforms.tEquirect.value=n;const c=new ds(s,u),d=n.minFilter;return n.minFilter===is&&(n.minFilter=gi),new V0(1,10,this).update(e,c),n.minFilter=d,c.geometry.dispose(),c.material.dispose(),this}clear(e,n=!0,a=!0,s=!0){const u=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(n,a,s);e.setRenderTarget(u)}}const Ry=256,Ow=3,Pw=20,iE=256,aE=16,Iw=3,Fw=new he,zw=new Wt;class yd{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new V0(1,10,null),this._boxMesh=new ds(new sc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,a=.1,s=100,u={}){const{size:c=256,position:d=Fw}=u,p=this._renderer;this._setSize(c);const m=this._allocateTarget(),_=this._getSourceTarget(!0);n>0&&(_.texture.mipmapsAutoUpdate=!1);const g=p.autoClear,v=p.autoClearColor,x=p.autoClearDepth,T=p.autoClearStencil,y=e.background;p.autoClear=!0,p.autoClearColor=!0,p.autoClearDepth=!0,p.autoClearStencil=!0,y===null&&(e.background=p.getClearColor(zw));const S=new V0(a,s,_);return S.position.copy(d),S.update(p,e),p.autoClear=g,p.autoClearColor=v,p.autoClearDepth=x,p.autoClearStencil=T,e.background=y,n>0&&(_.texture.mipmapsAutoUpdate=!0,this._blur(m,n)),this._applyPMREM(m),m}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ny(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wy(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(Ry,fR(e))}_fromTexture(e,n){e.mapping===yl||e.mapping===Wu?this._setSize(e.image.length===0?Ry:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const a=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(a),a}_allocateTarget(){const e=this._cubeSize,n=Cy(e,!1,!1),a=Math.log2(e)-Ow;for(let s=0;s<=a;s++)n.texture.mipmaps.push({width:e>>s,height:e>>s});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,a=this._sourceTarget;return(a===null||a.width!==n||e&&a.depthBuffer===!1)&&(a!==null&&a.dispose(),this._sourceTarget=Cy(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,a){const s=this._boxMesh,u=this._cubeCamera;s.material=a,u.renderTarget=e,u.activeMipmapLevel=n;const c=e.width>>n;e.viewport.set(0,0,c,c),u.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===yl||e.mapping===Wu?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ny()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wy()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Bw(),this._integrationMaterial=Hw());const n=this._cubeSize,a=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const u=this._integrationMaterial.uniforms;u.envMap.value=this._sourceTarget.texture,u.sourceLod.value=Math.log2(n/aE);for(let c=0;c<=a;c++){const d=yd.lodToRoughness(c,a);if(c>a-Iw)u.roughness.value=d,this._renderCube(e,c,this._integrationMaterial);else{const p=d>0?Math.log2(n)+.5*Math.log2(6/(iE*Math.pow(d,4)))+.5:0;s.roughness.value=d,s.lodBias.value=p,this._renderCube(e,c,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=Gw());const a=this._blurMaterial,s=a.uniforms,u=this._sourceTarget;s.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,s.envMap.value=u.texture,this._renderCube(e,0,a),s.envMap.value=e.texture,this._renderCube(u,0,a)}}function Cy(o,e,n){return new S_(o,{minFilter:is,generateMipmaps:e,type:Xa,colorSpace:_d,depthBuffer:n})}function lc(o,e,n){return new hs({name:o,uniforms:e,vertexShader:Et.cube_vert,fragmentShader:n,side:vi,blending:ml,depthTest:!1,depthWrite:!1})}function Bw(){return lc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${iE}u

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
	`)}function Hw(){return lc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:aE}},`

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
	`)}function Gw(){return lc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Pw}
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
	`)}function wy(){return lc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ny(){return lc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Vw(o){let e=new WeakMap,n=new WeakMap,a=null;function s(v,x=!1){return v==null?null:x?c(v):u(v)}function u(v){if(v&&v.isTexture){const x=v.mapping;if(x===_m||x===gm)if(e.has(v)){const T=e.get(v).texture;return d(T,v.mapping)}else{const T=v.image;if(T&&T.height>0){const y=new S_(T.height);return y.fromEquirectangularTexture(o,v),e.set(v,y),v.addEventListener("dispose",m),d(y.texture,v.mapping)}else return null}}return v}function c(v){if(v&&v.isTexture&&v.isPMREMTexture!==!0){const x=v.mapping,T=x===_m||x===gm,y=x===yl||x===Wu;if(T||y){let S=n.get(v);const E=S!==void 0?S.texture.pmremVersion:0;if(v.isRenderTargetTexture&&v.pmremVersion!==E)return a===null&&(a=new yd(o)),S=T?a.fromEquirectangular(v,S):a.fromCubemap(v,S),S.texture.pmremVersion=v.pmremVersion,n.set(v,S),S.texture;if(S!==void 0)return S.texture;{const A=v.image;return T&&A&&A.height>0||y&&A&&p(A)?(a===null&&(a=new yd(o)),S=T?a.fromEquirectangular(v):a.fromCubemap(v),S.texture.pmremVersion=v.pmremVersion,n.set(v,S),v.addEventListener("dispose",_),S.texture):null}}}return v}function d(v,x){return x===_m?v.mapping=yl:x===gm&&(v.mapping=Wu),v}function p(v){let x=0;const T=6;for(let y=0;y<T;y++)v[y]!==void 0&&x++;return x===T}function m(v){const x=v.target;x.removeEventListener("dispose",m);const T=e.get(x);T!==void 0&&(e.delete(x),T.dispose())}function _(v){const x=v.target;x.removeEventListener("dispose",_);const T=n.get(x);T!==void 0&&(n.delete(x),T.dispose())}function g(){e=new WeakMap,n=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:s,dispose:g}}function kw(o){const e={};function n(a){if(e[a]!==void 0)return e[a];const s=o.getExtension(a);return e[a]=s,s}return{has:function(a){return n(a)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(a){const s=n(a);return s===null&&ud("WebGLRenderer: "+a+" extension not supported."),s}}}function Xw(o,e,n,a){const s={},u=new WeakMap,c=new FinalizationRegistry(T=>delete s[T]);function d(T){p(T.target)}function p(T){T.index!==null&&e.remove(T.index);for(const S in T.attributes)e.remove(T.attributes[S]);T.removeEventListener("dispose",d),delete s[T.id],c.unregister(T);const y=u.get(T);y&&(e.remove(y),u.delete(T)),a.releaseStatesOfGeometry(T),T.isInstancedBufferGeometry===!0&&delete T._maxInstanceCount,n.memory.geometries--}function m(T,y){return s[y.id]!==void 0||(y.addEventListener("dispose",d),s[y.id]=new WeakRef(y),c.register(y,y.id,y),n.memory.geometries++),y}function _(T){const y=T.attributes;for(const S in y)e.update(y[S],o.ARRAY_BUFFER)}function g(T){const y=T.index,S=T.attributes.position;let E=0;if(S===void 0)return;const A=y!==null?y.array.length:S.array.length/3-1,P=S.count>=65535?jM:YM,D=new P(Math.ceil(A/3)*6,1),U=D.array;if(y!==null){const b=y.array;E=y.version;for(let C=0,H=0;C<A;C+=3){const z=b[C+0],Y=b[C+1],Q=b[C+2];U[H++]=z,U[H++]=Y,U[H++]=Y,U[H++]=Q,U[H++]=Q,U[H++]=z}}else{E=S.version;for(let b=0,C=0;b<A;b+=3){const H=b+0,z=b+1,Y=b+2;U[C++]=H,U[C++]=z,U[C++]=z,U[C++]=Y,U[C++]=Y,U[C++]=H}}D.version=E;const I=u.get(T);I&&e.remove(I),u.set(T,D)}function v(T){const y=u.get(T);if(y){const S=T.index;S!==null&&y.version<S.version&&g(T)}else g(T);return u.get(T)}function x(){for(const T in s){const y=s[T].deref();y!==void 0&&p(y)}}return{get:m,update:_,getWireframeAttribute:v,dispose:x}}function qw(o,e,n){let a;function s(g){a=g}let u,c;function d(g){u=g.type,c=g.bytesPerElement}function p(g,v){o.drawElements(a,v,u,g*c),n.update(v,a,1)}function m(g,v,x){x!==0&&(o.drawElementsInstanced(a,v,u,g*c,x),n.update(v,a,x))}function _(g,v,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,v,0,u,g,0,x);let y=0;for(let S=0;S<x;S++)y+=v[S];n.update(y,a,1)}this.setMode=s,this.setIndex=d,this.render=p,this.renderInstances=m,this.renderMultiDraw=_}function Ww(o){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function a(u,c,d){switch(n.calls++,c){case o.TRIANGLES:n.triangles+=d*(u/3);break;case o.LINES:n.lines+=d*(u/2);break;case o.LINE_STRIP:n.lines+=d*(u-1);break;case o.LINE_LOOP:n.lines+=d*u;break;case o.POINTS:n.points+=d*u;break;default:qt("WebGLInfo: Unknown draw mode:",c);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:a}}function Yw(o,e,n){const a=new WeakMap,s=new Ln;function u(c,d,p){const m=c.morphTargetInfluences,_=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=_!==void 0?_.length:0;let v=a.get(d);if(v===void 0||v.count!==g){let H=function(){b.dispose(),a.delete(d),d.removeEventListener("dispose",H)};v!==void 0&&v.texture.dispose();const x=d.morphAttributes.position!==void 0,T=d.morphAttributes.normal!==void 0,y=d.morphAttributes.color!==void 0,S=d.morphAttributes.position||[],E=d.morphAttributes.normal||[],A=d.morphAttributes.color||[];let P=0;x===!0&&(P=1),T===!0&&(P=2),y===!0&&(P=3);let D=d.attributes.position.count*P,U=1;D>e.maxTextureSize&&(U=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);const I=new Float32Array(D*U*4*g),b=new XM(I,D,U,g);b.type=Ba,b.needsUpdate=!0;const C=P*4;for(let z=0;z<g;z++){const Y=S[z],Q=E[z],re=A[z],G=D*U*4*z;for(let ee=0;ee<Y.count;ee++){const k=ee*C;x===!0&&(s.fromBufferAttribute(Y,ee),I[G+k+0]=s.x,I[G+k+1]=s.y,I[G+k+2]=s.z,I[G+k+3]=0),T===!0&&(s.fromBufferAttribute(Q,ee),I[G+k+4]=s.x,I[G+k+5]=s.y,I[G+k+6]=s.z,I[G+k+7]=0),y===!0&&(s.fromBufferAttribute(re,ee),I[G+k+8]=s.x,I[G+k+9]=s.y,I[G+k+10]=s.z,I[G+k+11]=re.itemSize===4?s.w:1)}}v={count:g,texture:b,size:new $t(D,U)},a.set(d,v),d.addEventListener("dispose",H)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",c.morphTexture,n);else{let x=0;for(let y=0;y<m.length;y++)x+=m[y];const T=d.morphTargetsRelative?1:1-x;p.getUniforms().setValue(o,"morphTargetBaseInfluence",T),p.getUniforms().setValue(o,"morphTargetInfluences",m)}p.getUniforms().setValue(o,"morphTargetsTexture",v.texture,n),p.getUniforms().setValue(o,"morphTargetsTextureSize",v.size)}return{update:u}}function jw(o,e,n,a,s){let u=new WeakMap;function c(m){const _=s.render.frame,g=m.geometry,v=e.get(m,g);if(u.get(v)!==_&&(e.update(v),u.set(v,_)),m.isInstancedMesh&&(m.hasEventListener("dispose",p)===!1&&m.addEventListener("dispose",p),u.get(m)!==_&&(n.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&n.update(m.instanceColor,o.ARRAY_BUFFER),u.set(m,_))),m.isSkinnedMesh){const x=m.skeleton;u.get(x)!==_&&(x.update(),u.set(x,_))}return v}function d(){u=new WeakMap}function p(m){const _=m.target;_.removeEventListener("dispose",p),a.releaseStatesOfObject(_),n.remove(_.instanceMatrix),_.instanceColor!==null&&n.remove(_.instanceColor)}return{update:c,dispose:d}}const Zw={[bM]:"LINEAR_TONE_MAPPING",[AM]:"REINHARD_TONE_MAPPING",[RM]:"CINEON_TONE_MAPPING",[CM]:"ACES_FILMIC_TONE_MAPPING",[NM]:"AGX_TONE_MAPPING",[DM]:"NEUTRAL_TONE_MAPPING",[wM]:"CUSTOM_TONE_MAPPING"};function Kw(o,e,n,a,s,u){const c=new Va(e,n,{type:o,depthBuffer:s,stencilBuffer:u,samples:a?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let d=null,p=null,m=null;const _=new ro;_.setAttribute("position",new vr([-1,3,0,-1,-1,0,3,-1,0],3)),_.setAttribute("uv",new vr([0,2,0,0,2,0],2));const g=new kR({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),v=new ds(_,g),x=new eE(-1,1,1,-1,0,1);let T=null,y=null,S=!1,E,A=null,P=[],D=!1;this.setSize=function(U,I){c.setSize(U,I),d!==null&&d.setSize(U,I),p!==null&&p.setSize(U,I);for(let b=0;b<P.length;b++){const C=P[b];C.setSize&&C.setSize(U,I)}},this.setEffects=function(U){P=U,D=P.length>0&&P[0].isRenderPass===!0;const I=c.width,b=c.height;P.length>0&&d===null&&(d=new Va(I,b,{type:Xa,depthBuffer:!1,stencilBuffer:!1}),p=new Va(I,b,{type:Xa,depthBuffer:!1,stencilBuffer:!1}));const C=s===!0&&P.some(H=>H.needsDepthTexture===!0);C!==(c.depthTexture!==null)&&(C===!0&&m===null&&(m=new El(I,b),u===!0&&(m.format=as,m.type=Ml)),c.dispose(),c.depthTexture=C?m:null,c.resolveDepthBuffer=C,c.storeMultisampledDepthBuffer=C);for(let H=0;H<P.length;H++){const z=P[H];z.setSize&&z.setSize(I,b),C&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(m)}},this.begin=function(U,I){if(S||U.toneMapping===_r&&P.length===0)return!1;if(A=I,I!==null){const b=I.width,C=I.height;(c.width!==b||c.height!==C)&&this.setSize(b,C)}return D===!1&&U.setRenderTarget(c),E=U.toneMapping,U.toneMapping=_r,!0},this.hasRenderPass=function(){return D},this.end=function(U,I){U.toneMapping=E,S=!0;let b=c,C=d;for(let H=0;H<P.length;H++){const z=P[H];z.enabled!==!1&&(z.render(U,C,b,I),z.needsSwap!==!1&&(b=C,C=C===d?p:d))}if(T!==U.outputColorSpace||y!==U.toneMapping){T=U.outputColorSpace,y=U.toneMapping,g.defines={},Ot.getTransfer(T)===Jt&&(g.defines.SRGB_TRANSFER="");const H=Zw[y];H&&(g.defines[H]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=b.texture,U.setRenderTarget(A),U.render(v,x),A=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){c.dispose(),d!==null&&d.dispose(),p!==null&&p.dispose(),_.dispose(),g.dispose()}}const rE=new ui,sE=new El(1,1),oE=new KM(1),lE=new XM,uE=new xR,cE=new ZM,Dy=[],Ly=[],Uy=new Float32Array(16),Oy=new Float32Array(9),Py=new Float32Array(4);function Ll(o,e,n){const a=o[0];if(a<=0||a>0)return o;const s=e*n;let u=Dy[s];if(u===void 0&&(u=new Float32Array(s),Dy[s]=u),e!==0){a.toArray(u,0);for(let c=1,d=0;c!==e;++c)d+=n,o[c].toArray(u,d)}return u}function In(o,e){if(o.length!==e.length)return!1;for(let n=0,a=o.length;n<a;n++)if(o[n]!==e[n])return!1;return!0}function Fn(o,e){for(let n=0,a=e.length;n<a;n++)o[n]=e[n]}function Od(o,e){let n=Ly[e];n===void 0&&(n=new Int32Array(e),Ly[e]=n);for(let a=0;a!==e;++a)n[a]=o.allocateTextureUnit();return n}function Qw(o,e){const n=this.cache;n[0]!==e&&(o.uniform1f(this.addr,e),n[0]=e)}function Jw(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(In(n,e))return;o.uniform2fv(this.addr,e),Fn(n,e)}}function $w(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(In(n,e))return;o.uniform3fv(this.addr,e),Fn(n,e)}}function e2(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(In(n,e))return;o.uniform4fv(this.addr,e),Fn(n,e)}}function t2(o,e){const n=this.cache,a=e.elements;if(a===void 0){if(In(n,e))return;o.uniformMatrix2fv(this.addr,!1,e),Fn(n,e)}else{if(In(n,a))return;Py.set(a),o.uniformMatrix2fv(this.addr,!1,Py),Fn(n,a)}}function n2(o,e){const n=this.cache,a=e.elements;if(a===void 0){if(In(n,e))return;o.uniformMatrix3fv(this.addr,!1,e),Fn(n,e)}else{if(In(n,a))return;Oy.set(a),o.uniformMatrix3fv(this.addr,!1,Oy),Fn(n,a)}}function i2(o,e){const n=this.cache,a=e.elements;if(a===void 0){if(In(n,e))return;o.uniformMatrix4fv(this.addr,!1,e),Fn(n,e)}else{if(In(n,a))return;Uy.set(a),o.uniformMatrix4fv(this.addr,!1,Uy),Fn(n,a)}}function a2(o,e){const n=this.cache;n[0]!==e&&(o.uniform1i(this.addr,e),n[0]=e)}function r2(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(In(n,e))return;o.uniform2iv(this.addr,e),Fn(n,e)}}function s2(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(In(n,e))return;o.uniform3iv(this.addr,e),Fn(n,e)}}function o2(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(In(n,e))return;o.uniform4iv(this.addr,e),Fn(n,e)}}function l2(o,e){const n=this.cache;n[0]!==e&&(o.uniform1ui(this.addr,e),n[0]=e)}function u2(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(In(n,e))return;o.uniform2uiv(this.addr,e),Fn(n,e)}}function c2(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(In(n,e))return;o.uniform3uiv(this.addr,e),Fn(n,e)}}function f2(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(In(n,e))return;o.uniform4uiv(this.addr,e),Fn(n,e)}}function Pd(o){return o.version===0&&(o.compareFunction=VM,o.needsUpdate=!0),o}function d2(o,e,n){const a=this.cache,s=n.allocateTextureUnit();a[0]!==s&&(o.uniform1i(this.addr,s),a[0]=s);let u;this.type===o.SAMPLER_2D_SHADOW?u=Pd(sE):u=rE,n.setTexture2D(e||u,s)}function h2(o,e,n){const a=this.cache,s=n.allocateTextureUnit();a[0]!==s&&(o.uniform1i(this.addr,s),a[0]=s),n.setTexture3D(e||uE,s)}function p2(o,e,n){const a=this.cache,s=n.allocateTextureUnit();a[0]!==s&&(o.uniform1i(this.addr,s),a[0]=s);let u;this.type===o.SAMPLER_CUBE_SHADOW?u=Pd(oE):u=cE,n.setTextureCube(e||u,s)}function m2(o,e,n){const a=this.cache,s=n.allocateTextureUnit();a[0]!==s&&(o.uniform1i(this.addr,s),a[0]=s),n.setTexture2DArray(e||lE,s)}function _2(o){switch(o){case 5126:return Qw;case 35664:return Jw;case 35665:return $w;case 35666:return e2;case 35674:return t2;case 35675:return n2;case 35676:return i2;case 5124:case 35670:return a2;case 35667:case 35671:return r2;case 35668:case 35672:return s2;case 35669:case 35673:return o2;case 5125:return l2;case 36294:return u2;case 36295:return c2;case 36296:return f2;case 35678:case 36198:case 36298:case 36306:case 35682:return d2;case 35679:case 36299:case 36307:return h2;case 35680:case 36300:case 36308:case 36293:return p2;case 36289:case 36303:case 36311:case 36292:return m2}}function g2(o,e){o.uniform1fv(this.addr,e)}function v2(o,e){const n=Ll(e,this.size,2);o.uniform2fv(this.addr,n)}function x2(o,e){const n=Ll(e,this.size,3);o.uniform3fv(this.addr,n)}function S2(o,e){const n=Ll(e,this.size,4);o.uniform4fv(this.addr,n)}function y2(o,e){const n=Ll(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,n)}function M2(o,e){const n=Ll(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,n)}function E2(o,e){const n=Ll(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,n)}function T2(o,e){o.uniform1iv(this.addr,e)}function b2(o,e){o.uniform2iv(this.addr,e)}function A2(o,e){o.uniform3iv(this.addr,e)}function R2(o,e){o.uniform4iv(this.addr,e)}function C2(o,e){o.uniform1uiv(this.addr,e)}function w2(o,e){o.uniform2uiv(this.addr,e)}function N2(o,e){o.uniform3uiv(this.addr,e)}function D2(o,e){o.uniform4uiv(this.addr,e)}function L2(o,e,n){const a=this.cache,s=e.length,u=Od(n,s);In(a,u)||(o.uniform1iv(this.addr,u),Fn(a,u));let c;this.type===o.SAMPLER_2D_SHADOW?c=Pd(sE):c=rE;for(let d=0;d!==s;++d)n.setTexture2D(e[d]||c,u[d])}function U2(o,e,n){const a=this.cache,s=e.length,u=Od(n,s);In(a,u)||(o.uniform1iv(this.addr,u),Fn(a,u));for(let c=0;c!==s;++c)n.setTexture3D(e[c]||uE,u[c])}function O2(o,e,n){const a=this.cache,s=e.length,u=Od(n,s);In(a,u)||(o.uniform1iv(this.addr,u),Fn(a,u));let c;this.type===o.SAMPLER_CUBE_SHADOW?c=Pd(oE):c=cE;for(let d=0;d!==s;++d)n.setTextureCube(e[d]||c,u[d])}function P2(o,e,n){const a=this.cache,s=e.length,u=Od(n,s);In(a,u)||(o.uniform1iv(this.addr,u),Fn(a,u));for(let c=0;c!==s;++c)n.setTexture2DArray(e[c]||lE,u[c])}function I2(o){switch(o){case 5126:return g2;case 35664:return v2;case 35665:return x2;case 35666:return S2;case 35674:return y2;case 35675:return M2;case 35676:return E2;case 5124:case 35670:return T2;case 35667:case 35671:return b2;case 35668:case 35672:return A2;case 35669:case 35673:return R2;case 5125:return C2;case 36294:return w2;case 36295:return N2;case 36296:return D2;case 35678:case 36198:case 36298:case 36306:case 35682:return L2;case 35679:case 36299:case 36307:return U2;case 35680:case 36300:case 36308:case 36293:return O2;case 36289:case 36303:case 36311:case 36292:return P2}}class F2{constructor(e,n,a){this.id=e,this.addr=a,this.cache=[],this.type=n.type,this.setValue=_2(n.type)}}class z2{constructor(e,n,a){this.id=e,this.addr=a,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=I2(n.type)}}class B2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,a){const s=this.seq;for(let u=0,c=s.length;u!==c;++u){const d=s[u];d.setValue(e,n[d.id],a)}}}const Vm=/(\w+)(\])?(\[|\.)?/g;function Iy(o,e){o.seq.push(e),o.map[e.id]=e}function H2(o,e,n){const a=o.name,s=a.length;for(Vm.lastIndex=0;;){const u=Vm.exec(a),c=Vm.lastIndex;let d=u[1];const p=u[2]==="]",m=u[3];if(p&&(d=d|0),m===void 0||m==="["&&c+2===s){Iy(n,m===void 0?new F2(d,o,e):new z2(d,o,e));break}else{let g=n.map[d];g===void 0&&(g=new B2(d),Iy(n,g)),n=g}}}class cd{constructor(e,n){this.seq=[],this.map={};const a=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let c=0;c<a;++c){const d=e.getActiveUniform(n,c),p=e.getUniformLocation(n,d.name);H2(d,p,this)}const s=[],u=[];for(const c of this.seq)c.type===e.SAMPLER_2D_SHADOW||c.type===e.SAMPLER_CUBE_SHADOW||c.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(c):u.push(c);s.length>0&&(this.seq=s.concat(u))}setValue(e,n,a,s){const u=this.map[n];u!==void 0&&u.setValue(e,a,s)}setOptional(e,n,a){const s=n[a];s!==void 0&&this.setValue(e,a,s)}static upload(e,n,a,s){for(let u=0,c=n.length;u!==c;++u){const d=n[u],p=a[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,s)}}static seqWithValue(e,n){const a=[];for(let s=0,u=e.length;s!==u;++s){const c=e[s];c.id in n&&a.push(c)}return a}}function Fy(o,e,n){const a=o.createShader(e);return o.shaderSource(a,n),o.compileShader(a),a}const G2=37297;let V2=0;function k2(o,e){const n=o.split(`
`),a=[],s=Math.max(e-6,0),u=Math.min(e+6,n.length);for(let c=s;c<u;c++){const d=c+1;a.push(`${d===e?">":" "} ${d}: ${n[c]}`)}return a.join(`
`)}const zy=new vt;function X2(o){Ot._getMatrix(zy,Ot.workingColorSpace,o);const e=`mat3( ${zy.elements.map(n=>n.toFixed(4))} )`;switch(Ot.getTransfer(o)){case gd:return[e,"LinearTransferOETF"];case Jt:return[e,"sRGBTransferOETF"];default:return pt("WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function By(o,e,n){const a=o.getShaderParameter(e,o.COMPILE_STATUS),u=(o.getShaderInfoLog(e)||"").trim();if(a&&u==="")return"";const c=/ERROR: 0:(\d+)/.exec(u);if(c){const d=parseInt(c[1]);return n.toUpperCase()+`

`+u+`

`+k2(o.getShaderSource(e),d)}else return u}function q2(o,e){const n=X2(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const W2={[bM]:"Linear",[AM]:"Reinhard",[RM]:"Cineon",[CM]:"ACESFilmic",[NM]:"AgX",[DM]:"Neutral",[wM]:"Custom"};function Y2(o,e){const n=W2[e];return n===void 0?(pt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const td=new he;function j2(){Ot.getLuminanceCoefficients(td);const o=td.x.toFixed(4),e=td.y.toFixed(4),n=td.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Z2(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pu).join(`
`)}function K2(o){const e=[];for(const n in o){const a=o[n];a!==!1&&e.push("#define "+n+" "+a)}return e.join(`
`)}function Q2(o,e){const n={},a=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let s=0;s<a;s++){const u=o.getActiveAttrib(e,s),c=u.name;let d=1;u.type===o.FLOAT_MAT2&&(d=2),u.type===o.FLOAT_MAT3&&(d=3),u.type===o.FLOAT_MAT4&&(d=4),n[c]={type:u.type,location:o.getAttribLocation(e,c),locationSize:d}}return n}function Pu(o){return o!==""}function Hy(o,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Gy(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const J2=/^[ \t]*#include +<([\w\d./]+)>/gm;function k0(o){return o.replace(J2,$2)}function $2(o,e){const n=Et[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return k0(n)}const eN=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vy(o){return o.replace(eN,tN)}function tN(o,e,n,a){let s="";for(let u=parseInt(e);u<parseInt(n);u++)s+=a.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return s}function ky(o){let e=`precision ${o.precision} float;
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
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const nN={[ad]:"SHADOWMAP_TYPE_PCF",[Ou]:"SHADOWMAP_TYPE_VSM"};function iN(o){return nN[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const aN={[Wu]:"ENVMAP_MODE_REFRACTION"};function rN(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":aN[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const sN={[TM]:"ENVMAP_BLENDING_MULTIPLY",[jA]:"ENVMAP_BLENDING_MIX",[ZA]:"ENVMAP_BLENDING_ADD"};function oN(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":sN[o.combine]||"ENVMAP_BLENDING_NONE"}function lN(o,e,n,a){const s=o.getContext(),u=n.defines;let c=n.vertexShader,d=n.fragmentShader;const p=iN(n),m=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",_=rN(n),g=oN(n),v=Z2(n),x=K2(u),T=s.createProgram();let y,S,E=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x].filter(Pu).join(`
`),y.length>0&&(y+=`
`),S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x].filter(Pu).join(`
`),S.length>0&&(S+=`
`)):(y=[ky(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+_:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pu).join(`
`),S=[ky(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+m:"",n.envMap?"#define "+_:"",n.envMap?"#define "+g:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==_r?"#define TONE_MAPPING":"",n.toneMapping!==_r?Et.tonemapping_pars_fragment:"",n.toneMapping!==_r?Y2("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Et.colorspace_pars_fragment,q2("linearToOutputTexel",n.outputColorSpace),j2(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Pu).join(`
`)),c=k0(c),c=Hy(c,n),c=Gy(c,n),d=k0(d),d=Hy(d,n),d=Gy(d,n),c=Vy(c),d=Vy(d),n.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,y=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,S=["#define varying in",n.glslVersion===ry?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===ry?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const A=E+y+c,P=E+S+d,D=Fy(s,s.VERTEX_SHADER,A),U=Fy(s,s.FRAGMENT_SHADER,P);s.attachShader(T,D),s.attachShader(T,U),n.index0AttributeName!==void 0?s.bindAttribLocation(T,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(T,0,"position"),s.linkProgram(T);function I(z){if(o.debug.checkShaderErrors){const Y=s.getProgramInfoLog(T)||"",Q=s.getShaderInfoLog(D)||"",re=s.getShaderInfoLog(U)||"",G=Y.trim(),ee=Q.trim(),k=re.trim();let X=!0,le=!0;if(s.getProgramParameter(T,s.LINK_STATUS)===!1)if(X=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(s,T,D,U);else{const te=By(s,D,"vertex"),ce=By(s,U,"fragment");qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(T,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+G+`
`+te+`
`+ce)}else G!==""?pt("WebGLProgram: Program Info Log:",G):(ee===""||k==="")&&(le=!1);le&&(z.diagnostics={runnable:X,programLog:G,vertexShader:{log:ee,prefix:y},fragmentShader:{log:k,prefix:S}})}s.deleteShader(D),s.deleteShader(U),b=new cd(s,T),C=Q2(s,T)}let b;this.getUniforms=function(){return b===void 0&&I(this),b};let C;this.getAttributes=function(){return C===void 0&&I(this),C};let H=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=s.getProgramParameter(T,G2)),H},this.destroy=function(){a.releaseStatesOfProgram(this),s.deleteProgram(T),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=V2++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=D,this.fragmentShader=U,this}let uN=0;class cN{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,a){const s=this._getShaderCacheForMaterial(e);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const a of n)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let a=n.get(e);return a===void 0&&(a=new Set,n.set(e,a)),a}_getShaderStage(e){const n=this.shaderCache;let a=n.get(e);return a===void 0&&(a=new fN(e),n.set(e,a)),a}}class fN{constructor(e){this.id=uN++,this.code=e,this.usedTimes=0}}function dN(o){return o===no||o===pd||o===md}function hN(o,e,n,a,s,u){const c=new qM,d=new cN,p=new Set,m=[],_=new Map,g=a.logarithmicDepthBuffer,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return p.add(b),b===0?"uv":`uv${b}`}function T(b,C,H,z,Y,Q){const re=z.fog,G=Y.geometry,ee=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?z.environment:null,k=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,X=e.get(b.envMap||ee,k),le=v[b.type];let te=a.precision;b.precision!==null&&(te=a.getMaxPrecision(b.precision),te!==b.precision&&pt("WebGLProgram.getParameters:",b.precision,"not supported, using",te,"instead."));const ce=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ye=ce!==void 0?ce.length:0;let He=0;G.morphAttributes.position!==void 0&&(He=1),G.morphAttributes.normal!==void 0&&(He=2),G.morphAttributes.color!==void 0&&(He=3);let tt,L,K,Se;if(le){const Xe=Ia[le];tt=Xe.vertexShader,L=Xe.fragmentShader}else{tt=b.vertexShader,L=b.fragmentShader;const Xe=d.getVertexShaderStage(b),Vt=d.getFragmentShaderStage(b);d.update(b,Xe,Vt),K=Xe.id,Se=Vt.id}const Ee=o.getRenderTarget(),ve=o.state.buffers.depth.getReversed(),Ne=Y.isInstancedMesh===!0,$e=Y.isBatchedMesh===!0,be=!!b.map,ke=!!b.matcap,Mt=!!X,xt=Mt&&X.isPMREMTexture===!0,sn=!!b.aoMap,Ht=!!b.lightMap,Ft=!!b.bumpMap&&b.wireframe===!1,st=!!b.normalMap,Ce=!!b.displacementMap,Ke=!!b.emissiveMap,dt=!!b.metalnessMap,At=!!b.roughnessMap,ft=b.anisotropy>0,j=b.clearcoat>0,ot=b.diffuseRoughness>0,Rt=b.dispersion>0,Ct=b.retroreflectivity>0,De=b.iridescence>0,Gt=b.sheen>0,nt=b.transmission>0,rt=ft&&!!b.anisotropyMap,F=j&&!!b.clearcoatMap,R=j&&!!b.clearcoatNormalMap,ie=j&&!!b.clearcoatRoughnessMap,Re=ot&&!!b.diffuseRoughnessMap,Me=De&&!!b.iridescenceMap,Oe=De&&!!b.iridescenceThicknessMap,ze=Gt&&!!b.sheenColorMap,de=Gt&&!!b.sheenRoughnessMap,_e=!!b.specularMap,Pe=!!b.specularColorMap,V=!!b.specularIntensityMap,me=nt&&!!b.transmissionMap,pe=nt&&!!b.thicknessMap,Ie=!!b.gradientMap,we=!!b.alphaMap,Fe=b.alphaTest>0,et=!!b.alphaHash,at=!!b.extensions;let Ae=_r;b.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(Ae=o.toneMapping);const Ye=xt?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,mt={shaderID:le,shaderType:b.type,shaderName:b.name,vertexShader:tt,fragmentShader:L,defines:b.defines,customVertexShaderID:K,customFragmentShaderID:Se,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:te,batching:$e,batchingColor:$e&&Y._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&Y.instanceColor!==null,instancingMorph:Ne&&Y.morphTexture!==null,outputColorSpace:Ee===null?o.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:Ot.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:be,matcap:ke,envMap:Mt,envMapMode:Mt&&X.mapping,envMapPMREM:xt,envMapMaxLod:xt?Ye.length-1:null,envMapSize:xt?Ye[0].width:null,aoMap:sn,lightMap:Ht,bumpMap:Ft,normalMap:st,displacementMap:Ce,emissiveMap:Ke,normalMapObjectSpace:st&&b.normalMapType===JA,normalMapTangentSpace:st&&b.normalMapType===ay,packedNormalMap:st&&b.normalMapType===ay&&dN(b.normalMap.format),metalnessMap:dt,roughnessMap:At,anisotropy:ft,anisotropyMap:rt,clearcoat:j,clearcoatMap:F,clearcoatNormalMap:R,clearcoatRoughnessMap:ie,diffuseRoughness:ot,diffuseRoughnessMap:Re,dispersion:Rt,retroreflection:Ct,iridescence:De,iridescenceMap:Me,iridescenceThicknessMap:Oe,sheen:Gt,sheenColorMap:ze,sheenRoughnessMap:de,specularMap:_e,specularColorMap:Pe,specularIntensityMap:V,transmission:nt,transmissionMap:me,thicknessMap:pe,gradientMap:Ie,opaque:b.transparent===!1&&b.blending===Hu&&b.alphaToCoverage===!1,alphaMap:we,alphaTest:Fe,alphaHash:et,combine:b.combine,mapUv:be&&x(b.map.channel),aoMapUv:sn&&x(b.aoMap.channel),lightMapUv:Ht&&x(b.lightMap.channel),bumpMapUv:Ft&&x(b.bumpMap.channel),normalMapUv:st&&x(b.normalMap.channel),displacementMapUv:Ce&&x(b.displacementMap.channel),emissiveMapUv:Ke&&x(b.emissiveMap.channel),metalnessMapUv:dt&&x(b.metalnessMap.channel),roughnessMapUv:At&&x(b.roughnessMap.channel),anisotropyMapUv:rt&&x(b.anisotropyMap.channel),clearcoatMapUv:F&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:R&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&x(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Re&&x(b.diffuseRoughnessMap.channel),iridescenceMapUv:Me&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:de&&x(b.sheenRoughnessMap.channel),specularMapUv:_e&&x(b.specularMap.channel),specularColorMapUv:Pe&&x(b.specularColorMap.channel),specularIntensityMapUv:V&&x(b.specularIntensityMap.channel),transmissionMapUv:me&&x(b.transmissionMap.channel),thicknessMapUv:pe&&x(b.thicknessMap.channel),alphaMapUv:we&&x(b.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(st||ft),vertexNormals:!!G.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!G.attributes.uv&&(be||we),fog:!!re,useFog:b.fog===!0,fogExp2:!!re&&re.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||G.attributes.normal===void 0&&st===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:ve,skinning:Y.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:He,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:Q.filter(Xe=>Xe.texture!==null).length,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:b.dithering,shadowMapEnabled:o.shadowMap.enabled&&H.length>0,shadowMapType:o.shadowMap.type,toneMapping:Ae,decodeVideoTexture:be&&b.map.isVideoTexture===!0&&Ot.getTransfer(b.map.colorSpace)===Jt,decodeVideoTextureEmissive:Ke&&b.emissiveMap.isVideoTexture===!0&&Ot.getTransfer(b.emissiveMap.colorSpace)===Jt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===pr,flipSided:b.side===vi,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:at&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&b.extensions.multiDraw===!0||$e)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return mt.vertexUv1s=p.has(1),mt.vertexUv2s=p.has(2),mt.vertexUv3s=p.has(3),p.clear(),mt}function y(b){const C=[];if(b.shaderID?C.push(b.shaderID):(C.push(b.customVertexShaderID),C.push(b.customFragmentShaderID)),b.defines!==void 0)for(const H in b.defines)C.push(H),C.push(b.defines[H]);return b.isRawShaderMaterial===!1&&(S(C,b),E(C,b),C.push(o.outputColorSpace)),C.push(b.customProgramCacheKey),C.join()}function S(b,C){b.push(C.precision),b.push(C.outputColorSpace),b.push(C.envMapMode),b.push(C.envMapPMREM),b.push(C.envMapMaxLod),b.push(C.envMapSize),b.push(C.mapUv),b.push(C.alphaMapUv),b.push(C.lightMapUv),b.push(C.aoMapUv),b.push(C.bumpMapUv),b.push(C.normalMapUv),b.push(C.displacementMapUv),b.push(C.emissiveMapUv),b.push(C.metalnessMapUv),b.push(C.roughnessMapUv),b.push(C.anisotropyMapUv),b.push(C.clearcoatMapUv),b.push(C.clearcoatNormalMapUv),b.push(C.clearcoatRoughnessMapUv),b.push(C.diffuseRoughnessMapUv),b.push(C.iridescenceMapUv),b.push(C.iridescenceThicknessMapUv),b.push(C.sheenColorMapUv),b.push(C.sheenRoughnessMapUv),b.push(C.specularMapUv),b.push(C.specularColorMapUv),b.push(C.specularIntensityMapUv),b.push(C.transmissionMapUv),b.push(C.thicknessMapUv),b.push(C.combine),b.push(C.fogExp2),b.push(C.sizeAttenuation),b.push(C.morphTargetsCount),b.push(C.numSunLights),b.push(C.numDirLights),b.push(C.numPointLights),b.push(C.numSpotLights),b.push(C.numSpotLightMaps),b.push(C.numHemiLights),b.push(C.numRectAreaLights),b.push(C.numSunLightShadows),b.push(C.numDirLightShadows),b.push(C.numPointLightShadows),b.push(C.numSpotLightShadows),b.push(C.numSpotLightShadowsWithMaps),b.push(C.numLightProbes),b.push(C.numLightProbeGrids),b.push(C.shadowMapType),b.push(C.toneMapping),b.push(C.numClippingPlanes),b.push(C.numClipIntersection),b.push(C.depthPacking)}function E(b,C){c.disableAll(),C.instancing&&c.enable(0),C.instancingColor&&c.enable(1),C.instancingMorph&&c.enable(2),C.matcap&&c.enable(3),C.envMap&&c.enable(4),C.normalMapObjectSpace&&c.enable(5),C.normalMapTangentSpace&&c.enable(6),C.clearcoat&&c.enable(7),C.iridescence&&c.enable(8),C.alphaTest&&c.enable(9),C.vertexColors&&c.enable(10),C.vertexAlphas&&c.enable(11),C.vertexUv1s&&c.enable(12),C.vertexUv2s&&c.enable(13),C.vertexUv3s&&c.enable(14),C.vertexTangents&&c.enable(15),C.anisotropy&&c.enable(16),C.alphaHash&&c.enable(17),C.batching&&c.enable(18),C.dispersion&&c.enable(19),C.retroreflection&&c.enable(24),C.diffuseRoughness&&c.enable(25),C.batchingColor&&c.enable(20),C.gradientMap&&c.enable(21),C.packedNormalMap&&c.enable(22),C.vertexNormals&&c.enable(23),b.push(c.mask),c.disableAll(),C.fog&&c.enable(0),C.useFog&&c.enable(1),C.flatShading&&c.enable(2),C.logarithmicDepthBuffer&&c.enable(3),C.reversedDepthBuffer&&c.enable(4),C.skinning&&c.enable(5),C.morphTargets&&c.enable(6),C.morphNormals&&c.enable(7),C.morphColors&&c.enable(8),C.premultipliedAlpha&&c.enable(9),C.shadowMapEnabled&&c.enable(10),C.doubleSided&&c.enable(11),C.flipSided&&c.enable(12),C.useDepthPacking&&c.enable(13),C.dithering&&c.enable(14),C.transmission&&c.enable(15),C.sheen&&c.enable(16),C.opaque&&c.enable(17),C.pointsUvs&&c.enable(18),C.decodeVideoTexture&&c.enable(19),C.decodeVideoTextureEmissive&&c.enable(20),C.alphaToCoverage&&c.enable(21),C.numLightProbeGrids>0&&c.enable(22),C.hasPositionAttribute&&c.enable(23),b.push(c.mask)}function A(b){const C=v[b.type];let H;if(C){const z=Ia[C];H=HR.clone(z.uniforms)}else H=b.uniforms;return H}function P(b,C){let H=_.get(C);return H!==void 0?++H.usedTimes:(H=new lN(o,C,b,s),m.push(H),_.set(C,H)),H}function D(b){if(--b.usedTimes===0){const C=m.indexOf(b);m[C]=m[m.length-1],m.pop(),_.delete(b.cacheKey),b.destroy()}}function U(b){d.remove(b)}function I(){d.dispose()}return{getParameters:T,getProgramCacheKey:y,getUniforms:A,acquireProgram:P,releaseProgram:D,releaseShaderCache:U,programs:m,dispose:I}}function pN(){let o=new WeakMap;function e(c){return o.has(c)}function n(c){let d=o.get(c);return d===void 0&&(d={},o.set(c,d)),d}function a(c){o.delete(c)}function s(c,d,p){o.get(c)[d]=p}function u(){o=new WeakMap}return{has:e,get:n,remove:a,update:s,dispose:u}}function mN(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.materialVariant!==e.materialVariant?o.materialVariant-e.materialVariant:o.z!==e.z?o.z-e.z:o.id-e.id}function Xy(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function qy(){const o=[];let e=0;const n=[],a=[],s=[];function u(){e=0,n.length=0,a.length=0,s.length=0}function c(v){let x=0;return v.isInstancedMesh&&(x+=2),v.isSkinnedMesh&&(x+=1),x}function d(v,x,T,y,S,E){let A=o[e];return A===void 0?(A={id:v.id,object:v,geometry:x,material:T,materialVariant:c(v),groupOrder:y,renderOrder:v.renderOrder,z:S,group:E},o[e]=A):(A.id=v.id,A.object=v,A.geometry=x,A.material=T,A.materialVariant=c(v),A.groupOrder=y,A.renderOrder=v.renderOrder,A.z=S,A.group=E),e++,A}function p(v,x,T,y,S,E,A){A.reversedDepth===!0&&(S=-S);const P=d(v,x,T,y,S,E);T.transmission>0?a.push(P):T.transparent===!0?s.push(P):n.push(P)}function m(v,x,T,y,S,E){const A=d(v,x,T,y,S,E);T.transmission>0?a.unshift(A):T.transparent===!0?s.unshift(A):n.unshift(A)}function _(v,x){n.length>1&&n.sort(v||mN),a.length>1&&a.sort(x||Xy),s.length>1&&s.sort(x||Xy)}function g(){for(let v=e,x=o.length;v<x;v++){const T=o[v];if(T.id===null)break;T.id=null,T.object=null,T.geometry=null,T.material=null,T.group=null}}return{opaque:n,transmissive:a,transparent:s,init:u,push:p,unshift:m,finish:g,sort:_}}function _N(){let o=new WeakMap;function e(a,s){const u=o.get(a);let c;return u===void 0?(c=new qy,o.set(a,[c])):s>=u.length?(c=new qy,u.push(c)):c=u[s],c}function n(){o=new WeakMap}return{get:e,dispose:n}}function gN(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new he,color:new Wt};break;case"SpotLight":n={position:new he,direction:new he,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new he,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new he,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":n={color:new Wt,position:new he,halfWidth:new he,halfHeight:new he};break}return o[e.id]=n,n}}}function vN(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=n,n}}}let xN=0;function SN(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function yN(o){const e=new gN,n=vN(),a={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)a.probe.push(new he);const s=new he,u=new bn,c=new bn;function d(m){let _=0,g=0,v=0;for(let Q=0;Q<9;Q++)a.probe[Q].set(0,0,0);let x=0,T=0,y=0,S=0,E=0,A=0,P=0,D=0,U=0,I=0,b=0,C=0,H=0,z=0;m.sort(SN);for(let Q=0,re=m.length;Q<re;Q++){const G=m[Q],ee=G.color,k=G.intensity,X=G.distance;let le=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===no?le=G.shadow.map.texture:le=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)_+=ee.r*k,g+=ee.g*k,v+=ee.b*k;else if(G.isLightProbe){for(let te=0;te<9;te++)a.probe[te].addScaledVector(G.sh.coefficients[te],k);z++}else if(G.isSunLight){const te=e.get(G);if(te.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const ce=G.shadow,ye=n.get(G);ye.shadowIntensity=ce.intensity,ye.shadowBias=ce.bias,ye.shadowNormalBias=ce.normalBias,ye.shadowRadius=ce.radius,ye.shadowMapSize.copy(ce.mapSize).multiply(ce.getFrameExtents()),a.sunShadow[T]=ye,a.sunShadowMap[T]=le;const He=ce.getViewportCount();for(let tt=0;tt<He;tt++)a.sunShadowMatrix[y+tt]=ce.getMatrix(tt),a.sunShadowCascade[y+tt]=ce._cascadeData[tt];y+=He,T++}a.sun[x]=te,x++}else if(G.isDirectionalLight){const te=e.get(G);if(te.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const ce=G.shadow,ye=n.get(G);ye.shadowIntensity=ce.intensity,ye.shadowBias=ce.bias,ye.shadowNormalBias=ce.normalBias,ye.shadowRadius=ce.radius,ye.shadowMapSize=ce.mapSize,a.directionalShadow[S]=ye,a.directionalShadowMap[S]=le,a.directionalShadowMatrix[S]=G.shadow.matrix,U++}a.directional[S]=te,S++}else if(G.isSpotLight){const te=e.get(G);te.position.setFromMatrixPosition(G.matrixWorld),te.color.copy(ee).multiplyScalar(k),te.distance=X,te.coneCos=Math.cos(G.angle),te.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),te.decay=G.decay,a.spot[A]=te;const ce=G.shadow;if(G.map&&(a.spotLightMap[C]=G.map,C++,ce.updateMatrices(G),G.castShadow&&H++),a.spotLightMatrix[A]=ce.matrix,G.castShadow){const ye=n.get(G);ye.shadowIntensity=ce.intensity,ye.shadowBias=ce.bias,ye.shadowNormalBias=ce.normalBias,ye.shadowRadius=ce.radius,ye.shadowMapSize=ce.mapSize,a.spotShadow[A]=ye,a.spotShadowMap[A]=le,b++}A++}else if(G.isRectAreaLight){const te=e.get(G);te.color.copy(ee).multiplyScalar(k),te.halfWidth.set(G.width*.5,0,0),te.halfHeight.set(0,G.height*.5,0),a.rectArea[P]=te,P++}else if(G.isPointLight){const te=e.get(G);if(te.color.copy(G.color).multiplyScalar(G.intensity),te.distance=G.distance,te.decay=G.decay,G.castShadow){const ce=G.shadow,ye=n.get(G);ye.shadowIntensity=ce.intensity,ye.shadowBias=ce.bias,ye.shadowNormalBias=ce.normalBias,ye.shadowRadius=ce.radius,ye.shadowMapSize=ce.mapSize,ye.shadowCameraNear=ce.camera.near,ye.shadowCameraFar=ce.camera.far,a.pointShadow[E]=ye,a.pointShadowMap[E]=le,a.pointShadowMatrix[E]=G.shadow.matrix,I++}a.point[E]=te,E++}else if(G.isHemisphereLight){const te=e.get(G);te.skyColor.copy(G.color).multiplyScalar(k),te.groundColor.copy(G.groundColor).multiplyScalar(k),a.hemi[D]=te,D++}}P>0&&(o.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=qe.LTC_FLOAT_1,a.rectAreaLTC2=qe.LTC_FLOAT_2):(a.rectAreaLTC1=qe.LTC_HALF_1,a.rectAreaLTC2=qe.LTC_HALF_2)),a.ambient[0]=_,a.ambient[1]=g,a.ambient[2]=v;const Y=a.hash;(Y.sunLength!==x||Y.directionalLength!==S||Y.pointLength!==E||Y.spotLength!==A||Y.rectAreaLength!==P||Y.hemiLength!==D||Y.numSunShadows!==T||Y.numDirectionalShadows!==U||Y.numPointShadows!==I||Y.numSpotShadows!==b||Y.numSpotMaps!==C||Y.numLightProbes!==z)&&(a.sun.length=x,a.directional.length=S,a.spot.length=A,a.rectArea.length=P,a.point.length=E,a.hemi.length=D,a.sunShadow.length=T,a.sunShadowMap.length=T,a.sunShadowMatrix.length=y,a.sunShadowCascade.length=y,a.directionalShadow.length=U,a.directionalShadowMap.length=U,a.directionalShadowMatrix.length=U,a.pointShadow.length=I,a.pointShadowMap.length=I,a.pointShadowMatrix.length=I,a.spotShadow.length=b,a.spotShadowMap.length=b,a.spotLightMatrix.length=b+C-H,a.spotLightMap.length=C,a.numSpotLightShadowsWithMaps=H,a.numLightProbes=z,Y.sunLength=x,Y.directionalLength=S,Y.pointLength=E,Y.spotLength=A,Y.rectAreaLength=P,Y.hemiLength=D,Y.numSunShadows=T,Y.numDirectionalShadows=U,Y.numPointShadows=I,Y.numSpotShadows=b,Y.numSpotMaps=C,Y.numLightProbes=z,a.version=xN++)}function p(m,_){let g=0,v=0,x=0,T=0,y=0,S=0;const E=_.matrixWorldInverse;for(let A=0,P=m.length;A<P;A++){const D=m[A];if(D.isSunLight){const U=a.sun[g];U.direction.setFromMatrixPosition(D.matrixWorld),U.direction.transformDirection(E),g++}else if(D.isDirectionalLight){const U=a.directional[v];U.direction.setFromMatrixPosition(D.matrixWorld),s.setFromMatrixPosition(D.target.matrixWorld),U.direction.sub(s),U.direction.transformDirection(E),v++}else if(D.isSpotLight){const U=a.spot[T];U.position.setFromMatrixPosition(D.matrixWorld),U.position.applyMatrix4(E),U.direction.setFromMatrixPosition(D.matrixWorld),s.setFromMatrixPosition(D.target.matrixWorld),U.direction.sub(s),U.direction.transformDirection(E),T++}else if(D.isRectAreaLight){const U=a.rectArea[y];U.position.setFromMatrixPosition(D.matrixWorld),U.position.applyMatrix4(E),c.identity(),u.copy(D.matrixWorld),u.premultiply(E),c.extractRotation(u),U.halfWidth.set(D.width*.5,0,0),U.halfHeight.set(0,D.height*.5,0),U.halfWidth.applyMatrix4(c),U.halfHeight.applyMatrix4(c),y++}else if(D.isPointLight){const U=a.point[x];U.position.setFromMatrixPosition(D.matrixWorld),U.position.applyMatrix4(E),x++}else if(D.isHemisphereLight){const U=a.hemi[S];U.direction.setFromMatrixPosition(D.matrixWorld),U.direction.transformDirection(E),S++}}}return{setup:d,setupView:p,state:a}}function Wy(o){const e=new yN(o),n=[],a=[],s=[];function u(g){_.camera=g,n.length=0,a.length=0,s.length=0}function c(g){g.isLightProbeGrid?s.push(g):n.push(g)}function d(g){a.push(g)}function p(){e.setup(n),s.sort((g,v)=>g.priority-v.priority||g.id-v.id)}function m(g){e.setupView(n,g)}const _={lightsArray:n,shadowsArray:a,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:u,state:_,setupLights:p,setupLightsView:m,pushLight:c,pushShadow:d}}function MN(o){let e=new WeakMap;function n(s,u=0){const c=e.get(s);let d;return c===void 0?(d=new Wy(o),e.set(s,[d])):u>=c.length?(d=new Wy(o),c.push(d)):d=c[u],d}function a(){e=new WeakMap}return{get:n,dispose:a}}const EN=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,TN=`uniform sampler2D shadow_pass;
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
}`,bN=[new he(1,0,0),new he(-1,0,0),new he(0,1,0),new he(0,-1,0),new he(0,0,1),new he(0,0,-1)],AN=[new he(0,-1,0),new he(0,-1,0),new he(0,0,1),new he(0,0,-1),new he(0,-1,0),new he(0,-1,0)],Yy=new bn,Lu=new he,km=new he;function RN(o,e,n){let a=new Sd;const s=new $t,u=new $t,c=new Ln,d=new XR,p=new qR,m={},_=n.maxTextureSize,g={[to]:vi,[vi]:to,[pr]:pr},v=new hs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:EN,fragmentShader:TN}),x=v.clone();x.defines.HORIZONTAL_PASS=1;const T=new ro;T.setAttribute("position",new Ks(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new ds(T,v),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ad;let E=this.type;this.render=function(I,b,C){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||I.length===0)return;this.type===wA&&(pt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ad);const H=o.getRenderTarget(),z=o.getActiveCubeFace(),Y=o.getActiveMipmapLevel(),Q=o.state;Q.setBlending(ml),Q.buffers.depth.getReversed()===!0?Q.buffers.color.setClear(0,0,0,0):Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);const re=E!==this.type;re&&b.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(ee=>ee.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,ee=I.length;G<ee;G++){const k=I[G],X=k.shadow;if(X===void 0){pt("WebGLShadowMap:",k,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const le=X.getFrameExtents();s.multiply(le),u.copy(X.mapSize),(s.x>_||s.y>_)&&(s.x>_&&(u.x=Math.floor(_/le.x),s.x=u.x*le.x,X.mapSize.x=u.x),s.y>_&&(u.y=Math.floor(_/le.y),s.y=u.y*le.y,X.mapSize.y=u.y));const te=o.state.buffers.depth.getReversed();if(X.camera._reversedDepth=te,X.map===null||re===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Ou){if(k.isPointLight){pt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Va(s.x,s.y,{format:no,type:Xa,minFilter:gi,magFilter:gi,generateMipmaps:!1}),X.map.texture.name=k.name+".shadowMap",X.map.depthTexture=new El(s.x,s.y,Ba),X.map.depthTexture.name=k.name+".shadowMapDepth",X.map.depthTexture.format=fs,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Qn,X.map.depthTexture.magFilter=Qn}else k.isPointLight?(X.map=new S_(s.x),X.map.depthTexture=new KM(s.x,ka)):(X.map=new Va(s.x,s.y),X.map.depthTexture=new El(s.x,s.y,ka)),X.map.depthTexture.name=k.name+".shadowMap",X.map.depthTexture.format=fs,this.type===ad?(X.map.depthTexture.compareFunction=te?GM:HM,X.map.depthTexture.minFilter=gi,X.map.depthTexture.magFilter=gi):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Qn,X.map.depthTexture.magFilter=Qn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);const ce=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();k.isPointLight!==!0&&X.updateMatrices(k,C);const ye=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:C.layers;for(let He=0;He<ce;He++){const tt=X.getCamera(He);if(k.isPointLight){const L=X.camera,K=X.matrix,Se=k.distance||L.far;Se!==L.far&&(L.far=Se,L.updateProjectionMatrix()),Lu.setFromMatrixPosition(k.matrixWorld),L.position.copy(Lu),km.copy(L.position),km.add(bN[He]),L.up.copy(AN[He]),L.lookAt(km),L.updateMatrixWorld(),K.makeTranslation(-Lu.x,-Lu.y,-Lu.z),Yy.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Yy,L.coordinateSystem,L.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)o.setRenderTarget(X.map,He),o.clear();else{He===0&&(o.setRenderTarget(X.map),o.clear());const L=X.getViewport(He);c.set(u.x*L.x,u.y*L.y,u.x*L.z,u.y*L.w),Q.viewport(c)}a=X.getFrustum(He),D(b,C,tt,k,ye,this.type)}X.isPointLightShadow!==!0&&this.type===Ou&&A(X,C),X.needsUpdate=!1}E=this.type,S.needsUpdate=!1,o.setRenderTarget(H,z,Y)};function A(I,b){const C=e.update(y);v.defines.VSM_SAMPLES!==I.blurSamples&&(v.defines.VSM_SAMPLES=I.blurSamples,x.defines.VSM_SAMPLES=I.blurSamples,v.needsUpdate=!0,x.needsUpdate=!0),I.mapPass===null?I.mapPass=new Va(s.x,s.y,{format:no,type:Xa}):(I.mapPass.width!==I.map.width||I.mapPass.height!==I.map.height)&&I.mapPass.setSize(I.map.width,I.map.height),v.uniforms.shadow_pass.value=I.map.depthTexture,v.uniforms.resolution.value.set(I.map.width,I.map.height),v.uniforms.radius.value=I.radius,o.setRenderTarget(I.mapPass),o.clear(),o.renderBufferDirect(b,null,C,v,y,null),x.uniforms.shadow_pass.value=I.mapPass.texture,x.uniforms.resolution.value.set(I.map.width,I.map.height),x.uniforms.radius.value=I.radius,o.setRenderTarget(I.map),o.clear(),o.renderBufferDirect(b,null,C,x,y,null)}function P(I,b,C,H){let z=null;const Y=C.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(Y!==void 0)z=Y;else if(z=C.isPointLight===!0?p:d,o.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){const Q=z.uuid,re=b.uuid;let G=m[Q];G===void 0&&(G={},m[Q]=G);let ee=G[re];ee===void 0&&(ee=z.clone(),G[re]=ee,b.addEventListener("dispose",U)),z=ee}if(z.visible=b.visible,z.wireframe=b.wireframe,H===Ou?z.side=b.shadowSide!==null?b.shadowSide:b.side:z.side=b.shadowSide!==null?b.shadowSide:g[b.side],z.alphaMap=b.alphaMap,z.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,z.map=b.map,z.clipShadows=b.clipShadows,z.clippingPlanes=b.clippingPlanes,z.clipIntersection=b.clipIntersection,z.displacementMap=b.displacementMap,z.displacementScale=b.displacementScale,z.displacementBias=b.displacementBias,z.wireframeLinewidth=b.wireframeLinewidth,z.linewidth=b.linewidth,C.isPointLight===!0&&z.isMeshDistanceMaterial===!0){const Q=o.properties.get(z);Q.light=C}return z}function D(I,b,C,H,z,Y){if(I.visible===!1)return;if(I.layers.test(z)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&Y===Ou)&&(!I.frustumCulled||I.intersectsFrustum(a))){I.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,I.matrixWorld);const G=e.update(I),ee=I.material;if(Array.isArray(ee)){const k=G.groups;for(let X=0,le=k.length;X<le;X++){const te=k[X],ce=ee[te.materialIndex];if(ce&&ce.visible){const ye=P(I,ce,H,Y);I.onBeforeShadow(o,I,b,C,G,ye,te),o.renderBufferDirect(C,null,G,ye,I,te),I.onAfterShadow(o,I,b,C,G,ye,te)}}}else if(ee.visible){const k=P(I,ee,H,Y);I.onBeforeShadow(o,I,b,C,G,k,null),o.renderBufferDirect(C,null,G,k,I,null),I.onAfterShadow(o,I,b,C,G,k,null)}}const re=I.children;for(let G=0,ee=re.length;G<ee;G++)D(re[G],b,C,H,z,Y)}function U(I){I.target.removeEventListener("dispose",U);for(const C in m){const H=m[C],z=I.target.uuid;z in H&&(H[z].dispose(),delete H[z])}}}function CN(o,e){function n(){let V=!1;const me=new Ln;let pe=null;const Ie=new Ln(0,0,0,0);return{setMask:function(we){pe!==we&&!V&&(o.colorMask(we,we,we,we),pe=we)},setLocked:function(we){V=we},setClear:function(we,Fe,et,at,Ae){Ae===!0&&(we*=at,Fe*=at,et*=at),me.set(we,Fe,et,at),Ie.equals(me)===!1&&(o.clearColor(we,Fe,et,at),Ie.copy(me))},reset:function(){V=!1,pe=null,Ie.set(-1,0,0,0)}}}function a(){let V=!1,me=!1,pe=null,Ie=null,we=null;return{setReversed:function(Fe){if(me!==Fe){const et=e.get("EXT_clip_control");Fe?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT),me=Fe;const at=we;we=null,this.setClear(at)}},getReversed:function(){return me},setTest:function(Fe){Fe?ve(o.DEPTH_TEST):Ne(o.DEPTH_TEST)},setMask:function(Fe){pe!==Fe&&!V&&(o.depthMask(Fe),pe=Fe)},setFunc:function(Fe){if(me&&(Fe=uR[Fe]),Ie!==Fe){switch(Fe){case n0:o.depthFunc(o.NEVER);break;case i0:o.depthFunc(o.ALWAYS);break;case a0:o.depthFunc(o.LESS);break;case qu:o.depthFunc(o.LEQUAL);break;case r0:o.depthFunc(o.EQUAL);break;case s0:o.depthFunc(o.GEQUAL);break;case o0:o.depthFunc(o.GREATER);break;case l0:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Ie=Fe}},setLocked:function(Fe){V=Fe},setClear:function(Fe){we!==Fe&&(we=Fe,me&&(Fe=1-Fe),o.clearDepth(Fe))},reset:function(){V=!1,pe=null,Ie=null,we=null,me=!1}}}function s(){let V=!1,me=null,pe=null,Ie=null,we=null,Fe=null,et=null,at=null,Ae=null;return{setTest:function(Ye){V||(Ye?ve(o.STENCIL_TEST):Ne(o.STENCIL_TEST))},setMask:function(Ye){me!==Ye&&!V&&(o.stencilMask(Ye),me=Ye)},setFunc:function(Ye,mt,Xe){(pe!==Ye||Ie!==mt||we!==Xe)&&(o.stencilFunc(Ye,mt,Xe),pe=Ye,Ie=mt,we=Xe)},setOp:function(Ye,mt,Xe){(Fe!==Ye||et!==mt||at!==Xe)&&(o.stencilOp(Ye,mt,Xe),Fe=Ye,et=mt,at=Xe)},setLocked:function(Ye){V=Ye},setClear:function(Ye){Ae!==Ye&&(o.clearStencil(Ye),Ae=Ye)},reset:function(){V=!1,me=null,pe=null,Ie=null,we=null,Fe=null,et=null,at=null,Ae=null}}}const u=new n,c=new a,d=new s;let p={};const m=new WeakMap;let _={},g={},v={},x=new WeakMap,T=[],y=null,S=!1,E=null,A=null,P=null,D=null,U=null,I=null,b=null,C=new Wt(0,0,0),H=0,z=!1,Y=null,Q=null,re=null,G=null,ee=null;const k=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,le=0;const te=o.getParameter(o.VERSION);te.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(te)[1]),X=le>=1):te.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),X=le>=2);let ce=null,ye={};const He=o.getParameter(o.SCISSOR_BOX),tt=o.getParameter(o.VIEWPORT),L=new Ln().fromArray(He),K=new Ln().fromArray(tt);function Se(V,me,pe,Ie){const we=new Uint8Array(4),Fe=o.createTexture();o.bindTexture(V,Fe),o.texParameteri(V,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(V,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let et=0;et<pe;et++)V===o.TEXTURE_3D||V===o.TEXTURE_2D_ARRAY?o.texImage3D(me,0,o.RGBA,1,1,Ie,0,o.RGBA,o.UNSIGNED_BYTE,we):o.texImage2D(me+et,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,we);return Fe}const Ee={};Ee[o.TEXTURE_2D]=Se(o.TEXTURE_2D,o.TEXTURE_2D,1),Ee[o.TEXTURE_CUBE_MAP]=Se(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[o.TEXTURE_2D_ARRAY]=Se(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Ee[o.TEXTURE_3D]=Se(o.TEXTURE_3D,o.TEXTURE_3D,1,1),u.setClear(0,0,0,1),c.setClear(1),d.setClear(0),ve(o.DEPTH_TEST),c.setFunc(qu),Ft(!1),st(ey),ve(o.CULL_FACE),sn(ml);function ve(V){_[V]!==!0&&(o.enable(V),_[V]=!0)}function Ne(V){_[V]!==!1&&(o.disable(V),_[V]=!1)}function $e(V,me){return v[V]!==me?(o.bindFramebuffer(V,me),v[V]=me,V===o.DRAW_FRAMEBUFFER&&(v[o.FRAMEBUFFER]=me),V===o.FRAMEBUFFER&&(v[o.DRAW_FRAMEBUFFER]=me),!0):!1}function be(V,me){let pe=T,Ie=!1;if(V){pe=x.get(me),pe===void 0&&(pe=[],x.set(me,pe));const we=V.textures;if(pe.length!==we.length||pe[0]!==o.COLOR_ATTACHMENT0){for(let Fe=0,et=we.length;Fe<et;Fe++)pe[Fe]=o.COLOR_ATTACHMENT0+Fe;pe.length=we.length,Ie=!0}}else pe[0]!==o.BACK&&(pe[0]=o.BACK,Ie=!0);Ie&&o.drawBuffers(pe)}function ke(V){return y!==V?(o.useProgram(V),y=V,!0):!1}const Mt={[fl]:o.FUNC_ADD,[DA]:o.FUNC_SUBTRACT,[LA]:o.FUNC_REVERSE_SUBTRACT};Mt[UA]=o.MIN,Mt[OA]=o.MAX;const xt={[PA]:o.ZERO,[IA]:o.ONE,[FA]:o.SRC_COLOR,[MM]:o.SRC_ALPHA,[kA]:o.SRC_ALPHA_SATURATE,[GA]:o.DST_COLOR,[BA]:o.DST_ALPHA,[zA]:o.ONE_MINUS_SRC_COLOR,[EM]:o.ONE_MINUS_SRC_ALPHA,[VA]:o.ONE_MINUS_DST_COLOR,[HA]:o.ONE_MINUS_DST_ALPHA,[XA]:o.CONSTANT_COLOR,[qA]:o.ONE_MINUS_CONSTANT_COLOR,[WA]:o.CONSTANT_ALPHA,[YA]:o.ONE_MINUS_CONSTANT_ALPHA};function sn(V,me,pe,Ie,we,Fe,et,at,Ae,Ye){if(V===ml){S===!0&&(Ne(o.BLEND),S=!1);return}if(S===!1&&(ve(o.BLEND),S=!0),V!==NA){if(V!==E||Ye!==z){if((A!==fl||U!==fl)&&(o.blendEquation(o.FUNC_ADD),A=fl,U=fl),Ye)switch(V){case Hu:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case ty:o.blendFunc(o.ONE,o.ONE);break;case ny:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case iy:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:qt("WebGLState: Invalid blending: ",V);break}else switch(V){case Hu:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case ty:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case ny:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case iy:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",V);break}P=null,D=null,I=null,b=null,C.set(0,0,0),H=0,E=V,z=Ye}return}we=we||me,Fe=Fe||pe,et=et||Ie,(me!==A||we!==U)&&(o.blendEquationSeparate(Mt[me],Mt[we]),A=me,U=we),(pe!==P||Ie!==D||Fe!==I||et!==b)&&(o.blendFuncSeparate(xt[pe],xt[Ie],xt[Fe],xt[et]),P=pe,D=Ie,I=Fe,b=et),(at.equals(C)===!1||Ae!==H)&&(o.blendColor(at.r,at.g,at.b,Ae),C.copy(at),H=Ae),E=V,z=!1}function Ht(V,me){V.side===pr?Ne(o.CULL_FACE):ve(o.CULL_FACE);let pe=V.side===vi;me&&(pe=!pe),Ft(pe),V.blending===Hu&&V.transparent===!1?sn(ml):sn(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),c.setFunc(V.depthFunc),c.setTest(V.depthTest),c.setMask(V.depthWrite),u.setMask(V.colorWrite);const Ie=V.stencilWrite;d.setTest(Ie),Ie&&(d.setMask(V.stencilWriteMask),d.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),d.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Ke(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ve(o.SAMPLE_ALPHA_TO_COVERAGE):Ne(o.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(V){Y!==V&&(V?o.frontFace(o.CW):o.frontFace(o.CCW),Y=V)}function st(V){V!==RA?(ve(o.CULL_FACE),V!==Q&&(V===ey?o.cullFace(o.BACK):V===CA?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Ne(o.CULL_FACE),Q=V}function Ce(V){V!==re&&(X&&o.lineWidth(V),re=V)}function Ke(V,me,pe){V?(ve(o.POLYGON_OFFSET_FILL),(G!==me||ee!==pe)&&(G=me,ee=pe,c.getReversed()&&(me=-me,pe=-pe),o.polygonOffset(me,pe))):Ne(o.POLYGON_OFFSET_FILL)}function dt(V){V?ve(o.SCISSOR_TEST):Ne(o.SCISSOR_TEST)}function At(V){V===void 0&&(V=o.TEXTURE0+k-1),ce!==V&&(o.activeTexture(V),ce=V)}function ft(V,me,pe){pe===void 0&&(ce===null?pe=o.TEXTURE0+k-1:pe=ce);let Ie=ye[pe];Ie===void 0&&(Ie={type:void 0,texture:void 0},ye[pe]=Ie),(Ie.type!==V||Ie.texture!==me)&&(ce!==pe&&(o.activeTexture(pe),ce=pe),o.bindTexture(V,me||Ee[V]),Ie.type=V,Ie.texture=me)}function j(){const V=ye[ce];V!==void 0&&V.type!==void 0&&(o.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function ot(){try{o.compressedTexImage2D(...arguments)}catch(V){qt("WebGLState:",V)}}function Rt(){try{o.compressedTexImage3D(...arguments)}catch(V){qt("WebGLState:",V)}}function Ct(){try{o.texSubImage2D(...arguments)}catch(V){qt("WebGLState:",V)}}function De(){try{o.texSubImage3D(...arguments)}catch(V){qt("WebGLState:",V)}}function Gt(){try{o.compressedTexSubImage2D(...arguments)}catch(V){qt("WebGLState:",V)}}function nt(){try{o.compressedTexSubImage3D(...arguments)}catch(V){qt("WebGLState:",V)}}function rt(){try{o.texStorage2D(...arguments)}catch(V){qt("WebGLState:",V)}}function F(){try{o.texStorage3D(...arguments)}catch(V){qt("WebGLState:",V)}}function R(){try{o.texImage2D(...arguments)}catch(V){qt("WebGLState:",V)}}function ie(){try{o.texImage3D(...arguments)}catch(V){qt("WebGLState:",V)}}function Re(V){return g[V]!==void 0?g[V]:o.getParameter(V)}function Me(V,me){g[V]!==me&&(o.pixelStorei(V,me),g[V]=me)}function Oe(V){L.equals(V)===!1&&(o.scissor(V.x,V.y,V.z,V.w),L.copy(V))}function ze(V){K.equals(V)===!1&&(o.viewport(V.x,V.y,V.z,V.w),K.copy(V))}function de(V,me){let pe=m.get(me);pe===void 0&&(pe=new WeakMap,m.set(me,pe));let Ie=pe.get(V);Ie===void 0&&(Ie=o.getUniformBlockIndex(me,V.name),o.uniformBlockBinding(me,Ie,Ie),pe.set(V,Ie))}function _e(V,me,pe){const we=m.get(me).get(V);p[we]!==pe&&(o.bindBufferBase(o.UNIFORM_BUFFER,we,pe),p[we]=pe)}function Pe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),c.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),_={},g={},ce=null,ye={},v={},p={},x=new WeakMap,T=[],y=null,S=!1,E=null,A=null,P=null,D=null,U=null,I=null,b=null,C=new Wt(0,0,0),H=0,z=!1,Y=null,Q=null,re=null,G=null,ee=null,L.set(0,0,o.canvas.width,o.canvas.height),K.set(0,0,o.canvas.width,o.canvas.height),u.reset(),c.reset(),d.reset()}return{buffers:{color:u,depth:c,stencil:d},enable:ve,disable:Ne,bindFramebuffer:$e,drawBuffers:be,useProgram:ke,setBlending:sn,setMaterial:Ht,setFlipSided:Ft,setCullFace:st,setLineWidth:Ce,setPolygonOffset:Ke,setScissorTest:dt,activeTexture:At,bindTexture:ft,unbindTexture:j,compressedTexImage2D:ot,compressedTexImage3D:Rt,texImage2D:R,texImage3D:ie,pixelStorei:Me,getParameter:Re,updateUBOMapping:de,uniformBlockBinding:_e,texStorage2D:rt,texStorage3D:F,texSubImage2D:Ct,texSubImage3D:De,compressedTexSubImage2D:Gt,compressedTexSubImage3D:nt,scissor:Oe,viewport:ze,reset:Pe}}function wN(o,e,n,a,s,u,c){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new $t,_=new WeakMap,g=new Set;let v;const x=new WeakMap,T=new Set,y=new FinalizationRegistry(F=>T.delete(F));let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(F,R){return S?new OffscreenCanvas(F,R):xd("canvas")}function A(F,R,ie){let Re=1;const Me=rt(F);if((Me.width>ie||Me.height>ie)&&(Re=ie/Math.max(Me.width,Me.height)),Re<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const Oe=Math.floor(Re*Me.width),ze=Math.floor(Re*Me.height);v===void 0&&(v=E(Oe,ze));const de=R?E(Oe,ze):v;return de.width=Oe,de.height=ze,de.getContext("2d").drawImage(F,0,0,Oe,ze),pt("WebGLRenderer: Texture has been resized from ("+Me.width+"x"+Me.height+") to ("+Oe+"x"+ze+")."),de}else return"data"in F&&pt("WebGLRenderer: Image in DataTexture is too big ("+Me.width+"x"+Me.height+")."),F;return F}function P(F){return F.generateMipmaps}function D(F){o.generateMipmap(F)}function U(F){return F.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?o.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function I(F,R,ie,Re,Me,Oe=!1){if(F!==null){if(o[F]!==void 0)return o[F];pt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let ze;Re&&(ze=e.get("EXT_texture_norm16"),ze||pt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let de=R;if(R===o.RED&&(ie===o.FLOAT&&(de=o.R32F),ie===o.HALF_FLOAT&&(de=o.R16F),ie===o.UNSIGNED_BYTE&&(de=o.R8),ie===o.UNSIGNED_SHORT&&ze&&(de=ze.R16_EXT),ie===o.SHORT&&ze&&(de=ze.R16_SNORM_EXT)),R===o.RED_INTEGER&&(ie===o.UNSIGNED_BYTE&&(de=o.R8UI),ie===o.UNSIGNED_SHORT&&(de=o.R16UI),ie===o.UNSIGNED_INT&&(de=o.R32UI),ie===o.BYTE&&(de=o.R8I),ie===o.SHORT&&(de=o.R16I),ie===o.INT&&(de=o.R32I)),R===o.RG&&(ie===o.FLOAT&&(de=o.RG32F),ie===o.HALF_FLOAT&&(de=o.RG16F),ie===o.UNSIGNED_BYTE&&(de=o.RG8),ie===o.UNSIGNED_SHORT&&ze&&(de=ze.RG16_EXT),ie===o.SHORT&&ze&&(de=ze.RG16_SNORM_EXT)),R===o.RG_INTEGER&&(ie===o.UNSIGNED_BYTE&&(de=o.RG8UI),ie===o.UNSIGNED_SHORT&&(de=o.RG16UI),ie===o.UNSIGNED_INT&&(de=o.RG32UI),ie===o.BYTE&&(de=o.RG8I),ie===o.SHORT&&(de=o.RG16I),ie===o.INT&&(de=o.RG32I)),R===o.RGB_INTEGER&&(ie===o.UNSIGNED_BYTE&&(de=o.RGB8UI),ie===o.UNSIGNED_SHORT&&(de=o.RGB16UI),ie===o.UNSIGNED_INT&&(de=o.RGB32UI),ie===o.BYTE&&(de=o.RGB8I),ie===o.SHORT&&(de=o.RGB16I),ie===o.INT&&(de=o.RGB32I)),R===o.RGBA_INTEGER&&(ie===o.UNSIGNED_BYTE&&(de=o.RGBA8UI),ie===o.UNSIGNED_SHORT&&(de=o.RGBA16UI),ie===o.UNSIGNED_INT&&(de=o.RGBA32UI),ie===o.BYTE&&(de=o.RGBA8I),ie===o.SHORT&&(de=o.RGBA16I),ie===o.INT&&(de=o.RGBA32I)),R===o.RGB&&(ie===o.UNSIGNED_SHORT&&ze&&(de=ze.RGB16_EXT),ie===o.SHORT&&ze&&(de=ze.RGB16_SNORM_EXT),ie===o.UNSIGNED_INT_5_9_9_9_REV&&(de=o.RGB9_E5),ie===o.UNSIGNED_INT_10F_11F_11F_REV&&(de=o.R11F_G11F_B10F)),R===o.RGBA){const _e=Oe?gd:Ot.getTransfer(Me);ie===o.FLOAT&&(de=o.RGBA32F),ie===o.HALF_FLOAT&&(de=o.RGBA16F),ie===o.UNSIGNED_BYTE&&(de=_e===Jt?o.SRGB8_ALPHA8:o.RGBA8),ie===o.UNSIGNED_SHORT&&ze&&(de=ze.RGBA16_EXT),ie===o.SHORT&&ze&&(de=ze.RGBA16_SNORM_EXT),ie===o.UNSIGNED_SHORT_4_4_4_4&&(de=o.RGBA4),ie===o.UNSIGNED_SHORT_5_5_5_1&&(de=o.RGB5_A1)}return(de===o.R16F||de===o.R32F||de===o.RG16F||de===o.RG32F||de===o.RGBA16F||de===o.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function b(F,R){let ie;return F?R===null||R===ka||R===Ml?ie=o.DEPTH24_STENCIL8:R===Ba?ie=o.DEPTH32F_STENCIL8:R===Yu&&(ie=o.DEPTH24_STENCIL8,pt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ka||R===Ml?ie=o.DEPTH_COMPONENT24:R===Ba?ie=o.DEPTH_COMPONENT32F:R===Yu&&(ie=o.DEPTH_COMPONENT16),ie}function C(F,R){return P(F)===!0||F.isFramebufferTexture&&F.minFilter!==Qn&&F.minFilter!==gi?Math.log2(Math.max(R.width,R.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?R.mipmaps.length:1}function H(F){const R=new WeakRef(F);a.get(F).__ref=R,T.add(R),y.register(F,R,R)}function z(F){const R=a.get(F).__ref;R!==void 0&&(T.delete(R),y.unregister(R))}function Y(F){re(F.target)}function Q(F){G(F.target)}function re(F){F.removeEventListener("dispose",Y),z(F),k(F),F.isVideoTexture&&_.delete(F),F.isHTMLTexture&&g.delete(F)}function G(F){F.removeEventListener("dispose",Q),z(F),le(F)}function ee(){for(const F of T){const R=F.deref();R!==void 0&&(R.isRenderTarget===!0?G(R):re(R))}T.clear(),g.clear()}function k(F){const R=a.get(F);if(R.__webglInit===void 0)return;const ie=F.source,Re=x.get(ie);if(Re){const Me=Re[R.__cacheKey];Me.usedTimes--,Me.usedTimes===0&&X(F),Object.keys(Re).length===0&&x.delete(ie)}a.remove(F)}function X(F){const R=a.get(F);o.deleteTexture(R.__webglTexture);const ie=F.source,Re=x.get(ie);delete Re[R.__cacheKey],c.memory.textures--}function le(F){const R=a.get(F);R.__depthDisposeCallback&&R.__depthDisposeCallback();const ie=F.depthTexture;if(ie&&ie.renderTarget===F&&re(ie),F.isWebGLCubeRenderTarget)for(let Me=0;Me<6;Me++){if(Array.isArray(R.__webglFramebuffer[Me]))for(let Oe=0;Oe<R.__webglFramebuffer[Me].length;Oe++)o.deleteFramebuffer(R.__webglFramebuffer[Me][Oe]);else o.deleteFramebuffer(R.__webglFramebuffer[Me]);R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer[Me])}else{if(Array.isArray(R.__webglFramebuffer))for(let Me=0;Me<R.__webglFramebuffer.length;Me++)o.deleteFramebuffer(R.__webglFramebuffer[Me]);else o.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&o.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let Me=0;Me<R.__webglColorRenderbuffer.length;Me++)R.__webglColorRenderbuffer[Me]&&o.deleteRenderbuffer(R.__webglColorRenderbuffer[Me]);R.__webglDepthRenderbuffer&&o.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const Re=F.textures;for(let Me=0,Oe=Re.length;Me<Oe;Me++){const ze=a.get(Re[Me]);ze.__webglTexture&&(o.deleteTexture(ze.__webglTexture),c.memory.textures--),a.remove(Re[Me])}a.remove(F)}let te=0;function ce(){te=0}function ye(){return te}function He(F){te=F}function tt(){const F=te;return F>=s.maxTextures&&pt("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),te+=1,F}function L(F){const R=[];return R.push(F.wrapS),R.push(F.wrapT),R.push(F.wrapR||0),R.push(F.magFilter),R.push(F.minFilter),R.push(F.anisotropy),R.push(F.internalFormat),R.push(F.format),R.push(F.type),R.push(F.generateMipmaps),R.push(F.mipmapsAutoUpdate),R.push(F.premultiplyAlpha),R.push(F.flipY),R.push(F.unpackAlignment),R.push(F.colorSpace),R.join()}function K(F,R){const ie=a.get(F);if(F.isVideoTexture&&Gt(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&ie.__version!==F.version){const Re=F.image;if(Re===null)pt("WebGLRenderer: Texture marked for update but no image data found.");else if(Re.complete===!1)pt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ht(ie,F,R);return}}else F.isExternalTexture&&(ie.__webglTexture=F.sourceTexture?F.sourceTexture:null);n.bindTexture(o.TEXTURE_2D,ie.__webglTexture,o.TEXTURE0+R)}function Se(F,R){const ie=a.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ie.__version!==F.version){Ht(ie,F,R);return}else F.isExternalTexture&&(ie.__webglTexture=F.sourceTexture?F.sourceTexture:null);n.bindTexture(o.TEXTURE_2D_ARRAY,ie.__webglTexture,o.TEXTURE0+R)}function Ee(F,R){const ie=a.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ie.__version!==F.version){Ht(ie,F,R);return}n.bindTexture(o.TEXTURE_3D,ie.__webglTexture,o.TEXTURE0+R)}function ve(F,R){const ie=a.get(F);if(F.version>0&&ie.__version!==F.version){Ft(ie,F,R);return}n.bindTexture(o.TEXTURE_CUBE_MAP,ie.__webglTexture,o.TEXTURE0+R)}const Ne={[u0]:o.REPEAT,[mr]:o.CLAMP_TO_EDGE,[c0]:o.MIRRORED_REPEAT},$e={[Qn]:o.NEAREST,[KA]:o.NEAREST_MIPMAP_NEAREST,[Uf]:o.NEAREST_MIPMAP_LINEAR,[gi]:o.LINEAR,[vm]:o.LINEAR_MIPMAP_NEAREST,[is]:o.LINEAR_MIPMAP_LINEAR},be={[eR]:o.NEVER,[VM]:o.ALWAYS,[tR]:o.LESS,[HM]:o.LEQUAL,[nR]:o.EQUAL,[GM]:o.GEQUAL,[iR]:o.GREATER,[aR]:o.NOTEQUAL};function ke(F,R){if(R.type===Ba&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===gi||R.magFilter===vm||R.magFilter===Uf||R.magFilter===is||R.minFilter===gi||R.minFilter===vm||R.minFilter===Uf||R.minFilter===is)&&pt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(F,o.TEXTURE_WRAP_S,Ne[R.wrapS]),o.texParameteri(F,o.TEXTURE_WRAP_T,Ne[R.wrapT]),(F===o.TEXTURE_3D||F===o.TEXTURE_2D_ARRAY)&&o.texParameteri(F,o.TEXTURE_WRAP_R,Ne[R.wrapR]),o.texParameteri(F,o.TEXTURE_MAG_FILTER,$e[R.magFilter]),o.texParameteri(F,o.TEXTURE_MIN_FILTER,$e[R.minFilter]),R.compareFunction&&(o.texParameteri(F,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(F,o.TEXTURE_COMPARE_FUNC,be[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Qn||R.minFilter!==Uf&&R.minFilter!==is||R.type===Ba&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||a.get(R).__currentAnisotropy){const ie=e.get("EXT_texture_filter_anisotropic");o.texParameterf(F,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),a.get(R).__currentAnisotropy=R.anisotropy}}}function Mt(F,R){let ie=!1;F.__webglInit===void 0&&(F.__webglInit=!0,R.addEventListener("dispose",Y),H(R));const Re=R.source;let Me=x.get(Re);Me===void 0&&(Me={},x.set(Re,Me));const Oe=L(R);if(Oe!==F.__cacheKey){Me[Oe]===void 0&&(Me[Oe]={texture:o.createTexture(),usedTimes:0},c.memory.textures++,ie=!0),Me[Oe].usedTimes++;const ze=Me[F.__cacheKey];ze!==void 0&&(Me[F.__cacheKey].usedTimes--,ze.usedTimes===0&&X(R)),F.__cacheKey=Oe,F.__webglTexture=Me[Oe].texture}return ie}function xt(F,R,ie){return Math.floor(Math.floor(F/ie)/R)}function sn(F,R,ie,Re){const Oe=F.updateRanges;if(Oe.length===0)n.texSubImage2D(o.TEXTURE_2D,0,0,0,R.width,R.height,ie,Re,R.data);else{Oe.sort((V,me)=>V.start-me.start);let ze=0;for(let V=1;V<Oe.length;V++){const me=Oe[ze],pe=Oe[V],Ie=me.start+me.count,we=xt(pe.start,R.width,4),Fe=xt(me.start,R.width,4);pe.start<=Ie+1&&we===Fe&&xt(pe.start+pe.count-1,R.width,4)===we?me.count=Math.max(me.count,pe.start+pe.count-me.start):(++ze,Oe[ze]=pe)}Oe.length=ze+1;const de=n.getParameter(o.UNPACK_ROW_LENGTH),_e=n.getParameter(o.UNPACK_SKIP_PIXELS),Pe=n.getParameter(o.UNPACK_SKIP_ROWS);n.pixelStorei(o.UNPACK_ROW_LENGTH,R.width);for(let V=0,me=Oe.length;V<me;V++){const pe=Oe[V],Ie=Math.floor(pe.start/4),we=Math.ceil(pe.count/4),Fe=Ie%R.width,et=Math.floor(Ie/R.width),at=we,Ae=1;n.pixelStorei(o.UNPACK_SKIP_PIXELS,Fe),n.pixelStorei(o.UNPACK_SKIP_ROWS,et),n.texSubImage2D(o.TEXTURE_2D,0,Fe,et,at,Ae,ie,Re,R.data)}F.clearUpdateRanges(),n.pixelStorei(o.UNPACK_ROW_LENGTH,de),n.pixelStorei(o.UNPACK_SKIP_PIXELS,_e),n.pixelStorei(o.UNPACK_SKIP_ROWS,Pe)}}function Ht(F,R,ie){let Re=o.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Re=o.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Re=o.TEXTURE_3D);const Me=Mt(F,R),Oe=R.source;n.bindTexture(Re,F.__webglTexture,o.TEXTURE0+ie);const ze=a.get(Oe);if(Oe.version!==ze.__version||Me===!0){if(n.activeTexture(o.TEXTURE0+ie),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){const Ae=Ot.getPrimaries(Ot.workingColorSpace),Ye=R.colorSpace===ns?null:Ot.getPrimaries(R.colorSpace),mt=R.colorSpace===ns||Ae===Ye?o.NONE:o.BROWSER_DEFAULT_WEBGL;n.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt)}n.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment);let _e=A(R.image,!1,s.maxTextureSize);_e=nt(R,_e);const Pe=u.convert(R.format,R.colorSpace),V=u.convert(R.type);let me=I(R.internalFormat,Pe,V,R.normalized,R.colorSpace,R.isVideoTexture);ke(Re,R);let pe;const Ie=R.mipmaps,we=R.isVideoTexture!==!0,Fe=ze.__version===void 0||Me===!0,et=Oe.dataReady,at=C(R,_e);if(R.isDepthTexture)me=b(R.format===as,R.type),Fe&&(we?n.texStorage2D(o.TEXTURE_2D,1,me,_e.width,_e.height):n.texImage2D(o.TEXTURE_2D,0,me,_e.width,_e.height,0,Pe,V,null));else if(R.isDataTexture)if(Ie.length>0){we&&Fe&&n.texStorage2D(o.TEXTURE_2D,at,me,Ie[0].width,Ie[0].height);for(let Ae=0,Ye=Ie.length;Ae<Ye;Ae++)pe=Ie[Ae],we?et&&n.texSubImage2D(o.TEXTURE_2D,Ae,0,0,pe.width,pe.height,Pe,V,pe.data):n.texImage2D(o.TEXTURE_2D,Ae,me,pe.width,pe.height,0,Pe,V,pe.data);R.generateMipmaps=!1}else we?(Fe&&n.texStorage2D(o.TEXTURE_2D,at,me,_e.width,_e.height),et&&sn(R,_e,Pe,V)):n.texImage2D(o.TEXTURE_2D,0,me,_e.width,_e.height,0,Pe,V,_e.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){we&&Fe&&n.texStorage3D(o.TEXTURE_2D_ARRAY,at,me,Ie[0].width,Ie[0].height,_e.depth);for(let Ae=0,Ye=Ie.length;Ae<Ye;Ae++)if(pe=Ie[Ae],R.format!==Ha)if(Pe!==null)if(we){if(et)if(R.layerUpdates.size>0){const mt=Ay(pe.width,pe.height,R.format,R.type);for(const Xe of R.layerUpdates){const Vt=pe.data.subarray(Xe*mt/pe.data.BYTES_PER_ELEMENT,(Xe+1)*mt/pe.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Ae,0,0,Xe,pe.width,pe.height,1,Pe,Vt)}}else n.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Ae,0,0,0,pe.width,pe.height,_e.depth,Pe,pe.data)}else n.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Ae,me,pe.width,pe.height,_e.depth,0,pe.data,0,0);else pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?et&&n.texSubImage3D(o.TEXTURE_2D_ARRAY,Ae,0,0,0,pe.width,pe.height,_e.depth,Pe,V,pe.data):n.texImage3D(o.TEXTURE_2D_ARRAY,Ae,me,pe.width,pe.height,_e.depth,0,Pe,V,pe.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{we&&Fe&&n.texStorage2D(o.TEXTURE_2D,at,me,Ie[0].width,Ie[0].height);for(let Ae=0,Ye=Ie.length;Ae<Ye;Ae++)pe=Ie[Ae],R.format!==Ha?Pe!==null?we?et&&n.compressedTexSubImage2D(o.TEXTURE_2D,Ae,0,0,pe.width,pe.height,Pe,pe.data):n.compressedTexImage2D(o.TEXTURE_2D,Ae,me,pe.width,pe.height,0,pe.data):pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?et&&n.texSubImage2D(o.TEXTURE_2D,Ae,0,0,pe.width,pe.height,Pe,V,pe.data):n.texImage2D(o.TEXTURE_2D,Ae,me,pe.width,pe.height,0,Pe,V,pe.data)}else if(R.isDataArrayTexture)if(we){if(Fe&&n.texStorage3D(o.TEXTURE_2D_ARRAY,at,me,_e.width,_e.height,_e.depth),et)if(R.layerUpdates.size>0){const Ae=Ay(_e.width,_e.height,R.format,R.type);for(const Ye of R.layerUpdates){const mt=_e.data.subarray(Ye*Ae/_e.data.BYTES_PER_ELEMENT,(Ye+1)*Ae/_e.data.BYTES_PER_ELEMENT);n.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Ye,_e.width,_e.height,1,Pe,V,mt)}R.clearLayerUpdates()}else n.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Pe,V,_e.data)}else n.texImage3D(o.TEXTURE_2D_ARRAY,0,me,_e.width,_e.height,_e.depth,0,Pe,V,_e.data);else if(R.isData3DTexture)we?(Fe&&n.texStorage3D(o.TEXTURE_3D,at,me,_e.width,_e.height,_e.depth),et&&n.texSubImage3D(o.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Pe,V,_e.data)):n.texImage3D(o.TEXTURE_3D,0,me,_e.width,_e.height,_e.depth,0,Pe,V,_e.data);else if(R.isFramebufferTexture){if(Fe)if(we)n.texStorage2D(o.TEXTURE_2D,at,me,_e.width,_e.height);else{let Ae=_e.width,Ye=_e.height;for(let mt=0;mt<at;mt++)n.texImage2D(o.TEXTURE_2D,mt,me,Ae,Ye,0,Pe,V,null),Ae>>=1,Ye>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in o){const Ae=o.canvas;if(Ae.hasAttribute("layoutsubtree")||Ae.setAttribute("layoutsubtree","true"),_e.parentNode!==Ae){Ae.appendChild(_e),g.add(R),Ae.onpaint=Ye=>{const mt=Ye.changedElements;for(const Xe of g)mt.includes(Xe.image)&&(Xe.needsUpdate=!0)},Ae.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,_e);else{const mt=o.RGBA,Xe=o.RGBA,Vt=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,0,mt,Xe,Vt,_e)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(Ie.length>0){if(we&&Fe){const Ae=rt(Ie[0]);n.texStorage2D(o.TEXTURE_2D,at,me,Ae.width,Ae.height)}for(let Ae=0,Ye=Ie.length;Ae<Ye;Ae++)pe=Ie[Ae],we?et&&n.texSubImage2D(o.TEXTURE_2D,Ae,0,0,Pe,V,pe):n.texImage2D(o.TEXTURE_2D,Ae,me,Pe,V,pe);R.generateMipmaps=!1}else if(we){if(Fe){const Ae=rt(_e);n.texStorage2D(o.TEXTURE_2D,at,me,Ae.width,Ae.height)}et&&n.texSubImage2D(o.TEXTURE_2D,0,0,0,Pe,V,_e)}else n.texImage2D(o.TEXTURE_2D,0,me,Pe,V,_e);P(R)&&R.mipmapsAutoUpdate===!0&&D(Re),ze.__version=Oe.version,R.onUpdate&&R.onUpdate(R)}F.__version=R.version}function Ft(F,R,ie){if(R.image.length!==6)return;const Re=Mt(F,R),Me=R.source;n.bindTexture(o.TEXTURE_CUBE_MAP,F.__webglTexture,o.TEXTURE0+ie);const Oe=a.get(Me);if(Me.version!==Oe.__version||Re===!0){n.activeTexture(o.TEXTURE0+ie);const ze=Ot.getPrimaries(Ot.workingColorSpace),de=R.colorSpace===ns?null:Ot.getPrimaries(R.colorSpace),_e=R.colorSpace===ns||ze===de?o.NONE:o.BROWSER_DEFAULT_WEBGL;n.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);const Pe=R.isCompressedTexture||R.image[0].isCompressedTexture,V=R.image[0]&&R.image[0].isDataTexture,me=[];for(let Xe=0;Xe<6;Xe++)!Pe&&!V?me[Xe]=A(R.image[Xe],!0,s.maxCubemapSize):me[Xe]=V?R.image[Xe].image:R.image[Xe],me[Xe]=nt(R,me[Xe]);const pe=me[0],Ie=u.convert(R.format,R.colorSpace),we=u.convert(R.type);let Fe=I(R.internalFormat,Ie,we,R.normalized,R.colorSpace);const et=R.isVideoTexture!==!0,at=Oe.__version===void 0||Re===!0,Ae=Me.dataReady;let Ye=C(R,pe);ke(o.TEXTURE_CUBE_MAP,R);let mt;if(R.isDepthTexture){if(Fe=b(R.format===as,R.type),at)if(et)n.texStorage2D(o.TEXTURE_CUBE_MAP,1,Fe,pe.width,pe.height);else for(let Xe=0;Xe<6;Xe++)n.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,Fe,pe.width,pe.height,0,Ie,we,null)}else if(Pe){et&&at&&n.texStorage2D(o.TEXTURE_CUBE_MAP,Ye,Fe,pe.width,pe.height);for(let Xe=0;Xe<6;Xe++){mt=me[Xe].mipmaps;for(let Vt=0;Vt<mt.length;Vt++){const dn=mt[Vt];R.format!==Ha?Ie!==null?et?Ae&&n.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Vt,0,0,dn.width,dn.height,Ie,dn.data):n.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Vt,Fe,dn.width,dn.height,0,dn.data):pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?Ae&&n.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Vt,0,0,dn.width,dn.height,Ie,we,dn.data):n.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Vt,Fe,dn.width,dn.height,0,Ie,we,dn.data)}}}else{if(mt=R.mipmaps,et&&at){mt.length>0&&Ye++;const Xe=rt(me[0]);n.texStorage2D(o.TEXTURE_CUBE_MAP,Ye,Fe,Xe.width,Xe.height)}for(let Xe=0;Xe<6;Xe++)if(V){et?Ae&&n.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,0,0,me[Xe].width,me[Xe].height,Ie,we,me[Xe].data):n.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,Fe,me[Xe].width,me[Xe].height,0,Ie,we,me[Xe].data);for(let Vt=0;Vt<mt.length;Vt++){const Ti=mt[Vt].image[Xe].image;et?Ae&&n.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Vt+1,0,0,Ti.width,Ti.height,Ie,we,Ti.data):n.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Vt+1,Fe,Ti.width,Ti.height,0,Ie,we,Ti.data)}}else{et?Ae&&n.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,0,0,Ie,we,me[Xe]):n.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,Fe,Ie,we,me[Xe]);for(let Vt=0;Vt<mt.length;Vt++){const dn=mt[Vt];et?Ae&&n.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Vt+1,0,0,Ie,we,dn.image[Xe]):n.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Vt+1,Fe,Ie,we,dn.image[Xe])}}}P(R)&&R.mipmapsAutoUpdate===!0&&D(o.TEXTURE_CUBE_MAP),Oe.__version=Me.version,R.onUpdate&&R.onUpdate(R)}F.__version=R.version}function st(F,R,ie,Re,Me,Oe){const ze=u.convert(ie.format,ie.colorSpace),de=u.convert(ie.type),_e=I(ie.internalFormat,ze,de,ie.normalized,ie.colorSpace),Pe=a.get(R),V=a.get(ie);if(V.__renderTarget=R,!Pe.__hasExternalTextures){const me=Math.max(1,R.width>>Oe),pe=Math.max(1,R.height>>Oe);Me===o.TEXTURE_3D||Me===o.TEXTURE_2D_ARRAY?n.texImage3D(Me,Oe,_e,me,pe,R.depth,0,ze,de,null):n.texImage2D(Me,Oe,_e,me,pe,0,ze,de,null)}n.bindFramebuffer(o.FRAMEBUFFER,F),De(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Re,Me,V.__webglTexture,0,Ct(R)):(Me===o.TEXTURE_2D||Me>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Me<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,Re,Me,V.__webglTexture,Oe),n.bindFramebuffer(o.FRAMEBUFFER,null)}function Ce(F,R,ie){if(o.bindRenderbuffer(o.RENDERBUFFER,F),R.depthBuffer){const Re=R.depthTexture,Me=Re&&Re.isDepthTexture?Re.type:null,Oe=b(R.stencilBuffer,Me),ze=R.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;De(R)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ct(R),Oe,R.width,R.height):ie?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ct(R),Oe,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,Oe,R.width,R.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,ze,o.RENDERBUFFER,F)}else{const Re=R.textures;for(let Me=0;Me<Re.length;Me++){const Oe=Re[Me],ze=u.convert(Oe.format,Oe.colorSpace),de=u.convert(Oe.type),_e=I(Oe.internalFormat,ze,de,Oe.normalized,Oe.colorSpace);De(R)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ct(R),_e,R.width,R.height):ie?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ct(R),_e,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,_e,R.width,R.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Ke(F,R,ie){const Re=R.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(o.FRAMEBUFFER,F),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Me=a.get(R.depthTexture);Me.__renderTarget=R;const Oe=Re?R.depthTexture.image[0]:R.depthTexture.image;(!Me.__webglTexture||Oe.width!==R.width||Oe.height!==R.height)&&(Oe.width=R.width,Oe.height=R.height,R.depthTexture.needsUpdate=!0),Re?ve(R.depthTexture,0):K(R.depthTexture,0);const ze=Me.__webglTexture,de=Ct(R),_e=Re?o.TEXTURE_CUBE_MAP_POSITIVE_X+ie:o.TEXTURE_2D,Pe=R.depthTexture.format===as?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(R.depthTexture.format===fs)De(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Pe,_e,ze,0,de):o.framebufferTexture2D(o.FRAMEBUFFER,Pe,_e,ze,0);else if(R.depthTexture.format===as)De(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Pe,_e,ze,0,de):o.framebufferTexture2D(o.FRAMEBUFFER,Pe,_e,ze,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dt(F){const R=a.get(F),ie=F.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==F.depthTexture){const Re=F.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Re){const Me=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Re.removeEventListener("dispose",Me)};Re.addEventListener("dispose",Me),R.__depthDisposeCallback=Me}R.__boundDepthTexture=Re}if(F.depthTexture&&!R.__autoAllocateDepthBuffer)if(ie)for(let Re=0;Re<6;Re++)Ke(R.__webglFramebuffer[Re],F,Re);else F.texture.mipmaps.length>0?Ke(R.__webglFramebuffer[0],F,0):Ke(R.__webglFramebuffer,F,0);else if(ie){R.__webglDepthbuffer=[];for(let Re=0;Re<6;Re++)if(n.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer[Re]),R.__webglDepthbuffer[Re]===void 0)R.__webglDepthbuffer[Re]=o.createRenderbuffer(),Ce(R.__webglDepthbuffer[Re],F,!1);else{const Me=F.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Oe=R.__webglDepthbuffer[Re];o.bindRenderbuffer(o.RENDERBUFFER,Oe),o.framebufferRenderbuffer(o.FRAMEBUFFER,Me,o.RENDERBUFFER,Oe)}}else if(F.texture.mipmaps.length>0?n.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer[0]):n.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=o.createRenderbuffer(),Ce(R.__webglDepthbuffer,F,!1);else{const Me=F.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Oe=R.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Oe),o.framebufferRenderbuffer(o.FRAMEBUFFER,Me,o.RENDERBUFFER,Oe)}n.bindFramebuffer(o.FRAMEBUFFER,null)}function At(F,R,ie){const Re=a.get(F);R!==void 0&&st(Re.__webglFramebuffer,F,F.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),ie!==void 0&&dt(F)}function ft(F){const R=F.texture,ie=a.get(F),Re=a.get(R);F.addEventListener("dispose",Q),H(F);const Me=F.textures,Oe=F.isWebGLCubeRenderTarget===!0,ze=Me.length>1;if(ze||(Re.__webglTexture===void 0&&(Re.__webglTexture=o.createTexture()),Re.__version=R.version,c.memory.textures++),Oe){ie.__webglFramebuffer=[];for(let de=0;de<6;de++)if(R.mipmaps.length>0){ie.__webglFramebuffer[de]=[];for(let _e=0;_e<R.mipmaps.length;_e++)ie.__webglFramebuffer[de][_e]=o.createFramebuffer()}else ie.__webglFramebuffer[de]=o.createFramebuffer()}else{if(R.mipmaps.length>0){ie.__webglFramebuffer=[];for(let de=0;de<R.mipmaps.length;de++)ie.__webglFramebuffer[de]=o.createFramebuffer()}else ie.__webglFramebuffer=o.createFramebuffer();if(ze)for(let de=0,_e=Me.length;de<_e;de++){const Pe=a.get(Me[de]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=o.createTexture(),c.memory.textures++)}if(F.samples>0&&De(F)===!1){ie.__webglMultisampledFramebuffer=o.createFramebuffer(),ie.__webglColorRenderbuffer=[],n.bindFramebuffer(o.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let de=0;de<Me.length;de++){const _e=Me[de];ie.__webglColorRenderbuffer[de]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,ie.__webglColorRenderbuffer[de]);const Pe=u.convert(_e.format,_e.colorSpace),V=u.convert(_e.type),me=I(_e.internalFormat,Pe,V,_e.normalized,_e.colorSpace,F.isXRRenderTarget===!0),pe=Ct(F);o.renderbufferStorageMultisample(o.RENDERBUFFER,pe,me,F.width,F.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+de,o.RENDERBUFFER,ie.__webglColorRenderbuffer[de])}o.bindRenderbuffer(o.RENDERBUFFER,null),F.depthBuffer&&(ie.__webglDepthRenderbuffer=o.createRenderbuffer(),Ce(ie.__webglDepthRenderbuffer,F,!0)),n.bindFramebuffer(o.FRAMEBUFFER,null)}}if(Oe){n.bindTexture(o.TEXTURE_CUBE_MAP,Re.__webglTexture),ke(o.TEXTURE_CUBE_MAP,R);for(let de=0;de<6;de++)if(R.mipmaps.length>0)for(let _e=0;_e<R.mipmaps.length;_e++)st(ie.__webglFramebuffer[de][_e],F,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+de,_e);else st(ie.__webglFramebuffer[de],F,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);P(R)?D(o.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),n.unbindTexture()}else if(ze){for(let de=0,_e=Me.length;de<_e;de++){const Pe=Me[de],V=a.get(Pe);let me=o.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(me=F.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),n.bindTexture(me,V.__webglTexture),ke(me,Pe),st(ie.__webglFramebuffer,F,Pe,o.COLOR_ATTACHMENT0+de,me,0),P(Pe)&&D(me)}n.unbindTexture()}else{let de=o.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(de=F.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),n.bindTexture(de,Re.__webglTexture),ke(de,R),R.mipmaps.length>0)for(let _e=0;_e<R.mipmaps.length;_e++)st(ie.__webglFramebuffer[_e],F,R,o.COLOR_ATTACHMENT0,de,_e);else st(ie.__webglFramebuffer,F,R,o.COLOR_ATTACHMENT0,de,0);P(R)?D(de):R.mipmaps.length>0&&o.texParameteri(de,o.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),n.unbindTexture()}F.depthBuffer&&dt(F)}function j(F){const R=F.textures;for(let ie=0,Re=R.length;ie<Re;ie++){const Me=R[ie];if(P(Me)&&Me.mipmapsAutoUpdate===!0){const Oe=U(F),ze=a.get(Me).__webglTexture;n.bindTexture(Oe,ze),D(Oe),n.unbindTexture()}}}const ot=[];function Rt(F){if(F.samples>0){if(De(F)===!1){const R=F.textures,ie=F.width,Re=F.height;let Me=o.COLOR_BUFFER_BIT;const Oe=F.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ze=a.get(F),de=R.length>1;if(de)for(let Pe=0;Pe<R.length;Pe++)n.bindFramebuffer(o.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pe,o.RENDERBUFFER,null),n.bindFramebuffer(o.FRAMEBUFFER,ze.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pe,o.TEXTURE_2D,null,0);n.bindFramebuffer(o.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?n.bindFramebuffer(o.DRAW_FRAMEBUFFER,ze.__webglFramebuffer[0]):n.bindFramebuffer(o.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let Pe=0;Pe<R.length;Pe++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(Me|=o.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(Me|=o.STENCIL_BUFFER_BIT)),de){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,ze.__webglColorRenderbuffer[Pe]);const V=a.get(R[Pe]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,V,0)}o.blitFramebuffer(0,0,ie,Re,0,0,ie,Re,Me,o.NEAREST),p===!0&&(ot.length=0,ot.push(o.COLOR_ATTACHMENT0+Pe),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&ot.push(Oe),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,ot))}if(n.bindFramebuffer(o.READ_FRAMEBUFFER,null),n.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),de)for(let Pe=0;Pe<R.length;Pe++){n.bindFramebuffer(o.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pe,o.RENDERBUFFER,ze.__webglColorRenderbuffer[Pe]);const V=a.get(R[Pe]).__webglTexture;n.bindFramebuffer(o.FRAMEBUFFER,ze.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pe,o.TEXTURE_2D,V,0)}n.bindFramebuffer(o.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&p){const R=F.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[R])}}}function Ct(F){return Math.min(s.maxSamples,F.samples)}function De(F){const R=a.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Gt(F){const R=c.render.frame;_.get(F)!==R&&(_.set(F,R),F.update())}function nt(F,R){const ie=F.colorSpace,Re=F.format,Me=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||ie!==_d&&ie!==ns&&(Ot.getTransfer(ie)===Jt?(Re!==Ha||Me!==aa)&&pt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",ie)),R}function rt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(m.width=F.naturalWidth||F.width,m.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(m.width=F.displayWidth,m.height=F.displayHeight):(m.width=F.width,m.height=F.height),m}this.allocateTextureUnit=tt,this.resetTextureUnits=ce,this.getTextureUnits=ye,this.setTextureUnits=He,this.setTexture2D=K,this.setTexture2DArray=Se,this.setTexture3D=Ee,this.setTextureCube=ve,this.rebindTextures=At,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=st,this.useMultisampledRTT=De,this.dispose=ee}function NN(o,e){function n(a,s=ns){let u;const c=Ot.getTransfer(s);if(a===aa)return o.UNSIGNED_BYTE;if(a===f_)return o.UNSIGNED_SHORT_4_4_4_4;if(a===d_)return o.UNSIGNED_SHORT_5_5_5_1;if(a===PM)return o.UNSIGNED_INT_5_9_9_9_REV;if(a===IM)return o.UNSIGNED_INT_10F_11F_11F_REV;if(a===UM)return o.BYTE;if(a===OM)return o.SHORT;if(a===Yu)return o.UNSIGNED_SHORT;if(a===c_)return o.INT;if(a===ka)return o.UNSIGNED_INT;if(a===Ba)return o.FLOAT;if(a===Xa)return o.HALF_FLOAT;if(a===FM)return o.ALPHA;if(a===zM)return o.RGB;if(a===Ha)return o.RGBA;if(a===fs)return o.DEPTH_COMPONENT;if(a===as)return o.DEPTH_STENCIL;if(a===BM)return o.RED;if(a===h_)return o.RED_INTEGER;if(a===no)return o.RG;if(a===p_)return o.RG_INTEGER;if(a===m_)return o.RGBA_INTEGER;if(a===rd||a===sd||a===od||a===ld)if(c===Jt)if(u=e.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(a===rd)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===sd)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===od)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===ld)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=e.get("WEBGL_compressed_texture_s3tc"),u!==null){if(a===rd)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===sd)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===od)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===ld)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===f0||a===d0||a===h0||a===p0)if(u=e.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(a===f0)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===d0)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===h0)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===p0)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===m0||a===_0||a===g0||a===v0||a===x0||a===pd||a===S0)if(u=e.get("WEBGL_compressed_texture_etc"),u!==null){if(a===m0||a===_0)return c===Jt?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(a===g0)return c===Jt?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC;if(a===v0)return u.COMPRESSED_R11_EAC;if(a===x0)return u.COMPRESSED_SIGNED_R11_EAC;if(a===pd)return u.COMPRESSED_RG11_EAC;if(a===S0)return u.COMPRESSED_SIGNED_RG11_EAC}else return null;if(a===y0||a===M0||a===E0||a===T0||a===b0||a===A0||a===R0||a===C0||a===w0||a===N0||a===D0||a===L0||a===U0||a===O0)if(u=e.get("WEBGL_compressed_texture_astc"),u!==null){if(a===y0)return c===Jt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===M0)return c===Jt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===E0)return c===Jt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===T0)return c===Jt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===b0)return c===Jt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===A0)return c===Jt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===R0)return c===Jt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===C0)return c===Jt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===w0)return c===Jt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===N0)return c===Jt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===D0)return c===Jt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===L0)return c===Jt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===U0)return c===Jt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===O0)return c===Jt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===P0||a===I0||a===F0)if(u=e.get("EXT_texture_compression_bptc"),u!==null){if(a===P0)return c===Jt?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===I0)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===F0)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===z0||a===B0||a===md||a===H0)if(u=e.get("EXT_texture_compression_rgtc"),u!==null){if(a===z0)return u.COMPRESSED_RED_RGTC1_EXT;if(a===B0)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===md)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===H0)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===Ml?o.UNSIGNED_INT_24_8:o[a]!==void 0?o[a]:null}return{convert:n}}const DN=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,LN=`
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

}`;class UN{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const a=new QM(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,a=new hs({vertexShader:DN,fragmentShader:LN,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new ds(new oc(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ON extends ao{constructor(e,n){super();const a=this;let s=null,u=1,c=null,d="local-floor",p=1,m=null,_=null,g=null,v=null,x=null,T=null;const y=typeof XRWebGLBinding<"u",S=new UN,E={},A=n.getContextAttributes();let P=null,D=null;const U=[],I=[],b=new $t;let C=null,H=null;const z=new Pa;z.viewport=new Ln;const Y=new Pa;Y.viewport=new Ln;const Q=[z,Y],re=new WR;let G=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let K=U[L];return K===void 0&&(K=new Rm,U[L]=K),K.getTargetRaySpace()},this.getControllerGrip=function(L){let K=U[L];return K===void 0&&(K=new Rm,U[L]=K),K.getGripSpace()},this.getHand=function(L){let K=U[L];return K===void 0&&(K=new Rm,U[L]=K),K.getHandSpace()};function k(L){const K=I.indexOf(L.inputSource);if(K===-1)return;const Se=U[K];Se!==void 0&&(Se.update(L.inputSource,L.frame,m||c),Se.dispatchEvent({type:L.type,data:L.inputSource}))}function X(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",le);for(let L=0;L<U.length;L++){const K=I[L];K!==null&&(I[L]=null,U[L].disconnect(K))}G=null,ee=null,S.reset();for(const L in E)delete E[L];if(e.setRenderTarget(P),x=null,v=null,g=null,s=null,D=null,tt.stop(),a.isPresenting=!1,e.setPixelRatio(C),e.setSize(b.width,b.height,!1),H!==null){const L=H.camera;L.fov=H.fov,L.zoom=H.zoom,L.updateProjectionMatrix(),H=null}a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){u=L,a.isPresenting===!0&&pt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){d=L,a.isPresenting===!0&&pt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||c},this.setReferenceSpace=function(L){m=L},this.getBaseLayer=function(){return v!==null?v:x},this.getBinding=function(){return g===null&&y&&(g=new XRWebGLBinding(s,n)),g},this.getFrame=function(){return T},this.getSession=function(){return s},this.setSession=async function(L){if(s=L,s!==null){if(P=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",X),s.addEventListener("inputsourceschange",le),A.xrCompatible!==!0&&await n.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(b),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Ee=null,ve=null;A.depth&&(ve=A.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Se=A.stencil?as:fs,Ee=A.stencil?Ml:ka);const Ne={colorFormat:n.RGBA8,depthFormat:ve,scaleFactor:u};g=this.getBinding(),v=g.createProjectionLayer(Ne),s.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),D=new Va(v.textureWidth,v.textureHeight,{format:Ha,type:aa,depthTexture:new El(v.textureWidth,v.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}else{const Se={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:u};x=new XRWebGLLayer(s,n,Se),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),D=new Va(x.framebufferWidth,x.framebufferHeight,{format:Ha,type:aa,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(p),m=null,c=await s.requestReferenceSpace(d),tt.setContext(s),tt.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function le(L){for(let K=0;K<L.removed.length;K++){const Se=L.removed[K],Ee=I.indexOf(Se);Ee>=0&&(I[Ee]=null,U[Ee].disconnect(Se))}for(let K=0;K<L.added.length;K++){const Se=L.added[K];let Ee=I.indexOf(Se);if(Ee===-1){for(let Ne=0;Ne<U.length;Ne++)if(Ne>=I.length){I.push(Se),Ee=Ne;break}else if(I[Ne]===null){I[Ne]=Se,Ee=Ne;break}if(Ee===-1)break}const ve=U[Ee];ve&&ve.connect(Se)}}function te(L,K){K===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(K.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(s===null)return;let K=L.near,Se=L.far;S.texture!==null&&(S.depthNear>0&&(K=S.depthNear),S.depthFar>0&&(Se=S.depthFar)),re.near=Y.near=z.near=K,re.far=Y.far=z.far=Se,(G!==re.near||ee!==re.far)&&(s.updateRenderState({depthNear:re.near,depthFar:re.far}),G=re.near,ee=re.far),re.layers.mask=L.layers.mask|6,z.layers.mask=re.layers.mask&-5,Y.layers.mask=re.layers.mask&-3;const Ee=L.parent,ve=re.cameras;te(re,Ee);for(let Ne=0;Ne<ve.length;Ne++)te(ve[Ne],Ee);re.projectionMatrix.copy(z.projectionMatrix),re.projectionMatrixInverse.copy(z.projectionMatrixInverse),H===null&&L.isPerspectiveCamera&&(H={camera:L,fov:L.fov,zoom:L.zoom}),ce(L,re,Ee)};function ce(L,K,Se){Se===null?L.matrix.copy(K.matrixWorld):(L.matrix.copy(Se.matrixWorld),L.matrix.invert(),L.matrix.multiply(K.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(K.projectionMatrix),L.projectionMatrixInverse.copy(K.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=G0*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return re},this.getFoveation=function(){if(!(v===null&&x===null))return p},this.setFoveation=function(L){p=L,v!==null&&(v.fixedFoveation=L),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=L)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(re)},this.getCameraTexture=function(L){return E[L]};let ye=null;function He(L,K){if(_=K.getViewerPose(m||c),T=K,_!==null){const Se=_.views;x!==null&&(e.setRenderTargetFramebuffer(D,x.framebuffer),e.setRenderTarget(D));let Ee=!1;Se.length!==re.cameras.length&&(re.cameras.length=0,Ee=!0);for(let be=0;be<Se.length;be++){const ke=Se[be];let Mt=null;if(x!==null)Mt=x.getViewport(ke);else{const sn=g.getViewSubImage(v,ke);Mt=sn.viewport,be===0&&(e.setRenderTargetTextures(D,sn.colorTexture,sn.depthStencilTexture),e.setRenderTarget(D))}let xt=Q[be];xt===void 0&&(xt=new Pa,xt.layers.enable(be),xt.viewport=new Ln,Q[be]=xt),xt.matrix.fromArray(ke.transform.matrix),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.projectionMatrix.fromArray(ke.projectionMatrix),xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert(),xt.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),be===0&&(re.matrix.copy(xt.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale)),Ee===!0&&re.cameras.push(xt)}const ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){g=a.getBinding();const be=g.getDepthInformation(Se[0]);be&&be.isValid&&be.texture&&S.init(be,s.renderState)}if(ve&&ve.includes("camera-access")&&y){e.state.unbindTexture(),g=a.getBinding();for(let be=0;be<Se.length;be++){const ke=Se[be].camera;if(ke){let Mt=E[ke];Mt||(Mt=new QM,E[ke]=Mt);const xt=g.getCameraImage(ke);Mt.sourceTexture=xt}}}}for(let Se=0;Se<U.length;Se++){const Ee=I[Se],ve=U[Se];Ee!==null&&ve!==void 0&&ve.update(Ee,K,m||c)}ye&&ye(L,K),K.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:K}),T=null}const tt=new tE;tt.setAnimationLoop(He),this.setAnimationLoop=function(L){ye=L},this.dispose=function(){}}}const PN=new bn,fE=new vt;fE.set(-1,0,0,0,1,0,0,0,1);function IN(o,e){function n(S,E){S.matrixAutoUpdate===!0&&S.updateMatrix(),E.value.copy(S.matrix)}function a(S,E){E.color.getRGB(S.fogColor.value,JM(o)),E.isFog?(S.fogNear.value=E.near,S.fogFar.value=E.far):E.isFogExp2&&(S.fogDensity.value=E.density)}function s(S,E,A,P,D){E.isNodeMaterial?E.uniformsNeedUpdate=!1:E.isMeshBasicMaterial?u(S,E):E.isMeshLambertMaterial?(u(S,E),E.envMap&&(S.envMapIntensity.value=E.envMapIntensity)):E.isMeshToonMaterial?(u(S,E),g(S,E)):E.isMeshPhongMaterial?(u(S,E),_(S,E),E.envMap&&(S.envMapIntensity.value=E.envMapIntensity)):E.isMeshStandardMaterial?(u(S,E),v(S,E),E.isMeshPhysicalMaterial&&x(S,E,D)):E.isMeshMatcapMaterial?(u(S,E),T(S,E)):E.isMeshDepthMaterial?u(S,E):E.isMeshDistanceMaterial?(u(S,E),y(S,E)):E.isMeshNormalMaterial?u(S,E):E.isLineBasicMaterial?(c(S,E),E.isLineDashedMaterial&&d(S,E)):E.isPointsMaterial?p(S,E,A,P):E.isSpriteMaterial?m(S,E):E.isShadowMaterial?(S.color.value.copy(E.color),S.opacity.value=E.opacity):E.isShaderMaterial&&(E.uniformsNeedUpdate=!1)}function u(S,E){S.opacity.value=E.opacity,E.color&&S.diffuse.value.copy(E.color),E.emissive&&S.emissive.value.copy(E.emissive).multiplyScalar(E.emissiveIntensity),E.map&&(S.map.value=E.map,n(E.map,S.mapTransform)),E.alphaMap&&(S.alphaMap.value=E.alphaMap,n(E.alphaMap,S.alphaMapTransform)),E.bumpMap&&(S.bumpMap.value=E.bumpMap,n(E.bumpMap,S.bumpMapTransform),S.bumpScale.value=E.bumpScale,E.side===vi&&(S.bumpScale.value*=-1)),E.normalMap&&(S.normalMap.value=E.normalMap,n(E.normalMap,S.normalMapTransform),S.normalScale.value.copy(E.normalScale),E.side===vi&&S.normalScale.value.negate()),E.displacementMap&&(S.displacementMap.value=E.displacementMap,n(E.displacementMap,S.displacementMapTransform),S.displacementScale.value=E.displacementScale,S.displacementBias.value=E.displacementBias),E.emissiveMap&&(S.emissiveMap.value=E.emissiveMap,n(E.emissiveMap,S.emissiveMapTransform)),E.specularMap&&(S.specularMap.value=E.specularMap,n(E.specularMap,S.specularMapTransform)),E.alphaTest>0&&(S.alphaTest.value=E.alphaTest);const A=e.get(E),P=A.envMap,D=A.envMapRotation;P&&(S.envMap.value=P,S.envMapRotation.value.setFromMatrix4(PN.makeRotationFromEuler(D)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&S.envMapRotation.value.premultiply(fE),S.reflectivity.value=E.reflectivity,S.ior.value=E.ior,S.refractionRatio.value=E.refractionRatio),E.lightMap&&(S.lightMap.value=E.lightMap,S.lightMapIntensity.value=E.lightMapIntensity,n(E.lightMap,S.lightMapTransform)),E.aoMap&&(S.aoMap.value=E.aoMap,S.aoMapIntensity.value=E.aoMapIntensity,n(E.aoMap,S.aoMapTransform))}function c(S,E){S.diffuse.value.copy(E.color),S.opacity.value=E.opacity,E.map&&(S.map.value=E.map,n(E.map,S.mapTransform))}function d(S,E){S.dashSize.value=E.dashSize,S.totalSize.value=E.dashSize+E.gapSize,S.scale.value=E.scale}function p(S,E,A,P){S.diffuse.value.copy(E.color),S.opacity.value=E.opacity,S.size.value=E.size*A,S.scale.value=P*.5,E.map&&(S.map.value=E.map,n(E.map,S.uvTransform)),E.alphaMap&&(S.alphaMap.value=E.alphaMap,n(E.alphaMap,S.alphaMapTransform)),E.alphaTest>0&&(S.alphaTest.value=E.alphaTest)}function m(S,E){S.diffuse.value.copy(E.color),S.opacity.value=E.opacity,S.rotation.value=E.rotation,E.map&&(S.map.value=E.map,n(E.map,S.mapTransform)),E.alphaMap&&(S.alphaMap.value=E.alphaMap,n(E.alphaMap,S.alphaMapTransform)),E.alphaTest>0&&(S.alphaTest.value=E.alphaTest)}function _(S,E){S.specular.value.copy(E.specular),S.shininess.value=Math.max(E.shininess,1e-4)}function g(S,E){E.gradientMap&&(S.gradientMap.value=E.gradientMap)}function v(S,E){S.metalness.value=E.metalness,E.metalnessMap&&(S.metalnessMap.value=E.metalnessMap,n(E.metalnessMap,S.metalnessMapTransform)),S.roughness.value=E.roughness,E.roughnessMap&&(S.roughnessMap.value=E.roughnessMap,n(E.roughnessMap,S.roughnessMapTransform)),E.envMap&&(S.envMapIntensity.value=E.envMapIntensity)}function x(S,E,A){S.ior.value=E.ior,E.diffuseRoughness>0&&(S.diffuseRoughness.value=E.diffuseRoughness,E.diffuseRoughnessMap&&(S.diffuseRoughnessMap.value=E.diffuseRoughnessMap,n(E.diffuseRoughnessMap,S.diffuseRoughnessMapTransform))),E.sheen>0&&(S.sheenColor.value.copy(E.sheenColor).multiplyScalar(E.sheen),S.sheenRoughness.value=E.sheenRoughness,E.sheenColorMap&&(S.sheenColorMap.value=E.sheenColorMap,n(E.sheenColorMap,S.sheenColorMapTransform)),E.sheenRoughnessMap&&(S.sheenRoughnessMap.value=E.sheenRoughnessMap,n(E.sheenRoughnessMap,S.sheenRoughnessMapTransform))),E.clearcoat>0&&(S.clearcoat.value=E.clearcoat,S.clearcoatRoughness.value=E.clearcoatRoughness,E.clearcoatMap&&(S.clearcoatMap.value=E.clearcoatMap,n(E.clearcoatMap,S.clearcoatMapTransform)),E.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=E.clearcoatRoughnessMap,n(E.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),E.clearcoatNormalMap&&(S.clearcoatNormalMap.value=E.clearcoatNormalMap,n(E.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(E.clearcoatNormalScale),E.side===vi&&S.clearcoatNormalScale.value.negate())),E.dispersion>0&&(S.dispersion.value=E.dispersion),E.retroreflectivity>0&&(S.retroreflectivity.value=E.retroreflectivity),E.iridescence>0&&(S.iridescence.value=E.iridescence,S.iridescenceIOR.value=E.iridescenceIOR,S.iridescenceThicknessMinimum.value=E.iridescenceThicknessMinimum,S.iridescenceThicknessMaximum.value=E.iridescenceThicknessMaximum,E.iridescenceMap&&(S.iridescenceMap.value=E.iridescenceMap,n(E.iridescenceMap,S.iridescenceMapTransform)),E.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=E.iridescenceThicknessMap,n(E.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),E.transmission>0&&(S.transmission.value=E.transmission,S.transmissionSamplerMap.value=A.texture,S.transmissionSamplerSize.value.set(A.width,A.height),E.transmissionMap&&(S.transmissionMap.value=E.transmissionMap,n(E.transmissionMap,S.transmissionMapTransform)),S.thickness.value=E.thickness,E.thicknessMap&&(S.thicknessMap.value=E.thicknessMap,n(E.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=E.attenuationDistance,S.attenuationColor.value.copy(E.attenuationColor)),E.anisotropy>0&&(S.anisotropyVector.value.set(E.anisotropy*Math.cos(E.anisotropyRotation),E.anisotropy*Math.sin(E.anisotropyRotation)),E.anisotropyMap&&(S.anisotropyMap.value=E.anisotropyMap,n(E.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=E.specularIntensity,S.specularColor.value.copy(E.specularColor),E.specularColorMap&&(S.specularColorMap.value=E.specularColorMap,n(E.specularColorMap,S.specularColorMapTransform)),E.specularIntensityMap&&(S.specularIntensityMap.value=E.specularIntensityMap,n(E.specularIntensityMap,S.specularIntensityMapTransform))}function T(S,E){E.matcap&&(S.matcap.value=E.matcap)}function y(S,E){const A=e.get(E).light;S.referencePosition.value.setFromMatrixPosition(A.matrixWorld),S.nearDistance.value=A.shadow.camera.near,S.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:s}}function FN(o,e,n,a){let s={},u={};function c(A,P){const D=P.program;a.uniformBlockBinding(A,D,s[A.id])}function d(A,P){let D=s[A.id];D===void 0&&(T(A),D=p(A),s[A.id]=D,A.addEventListener("dispose",S));const U=P.program;a.updateUBOMapping(A,U);const I=e.render.frame;u[A.id]!==I&&(m(A),u[A.id]=I)}function p(A){const P=o.createBuffer(),D=A.__size,U=A.usage;return o.bindBuffer(o.UNIFORM_BUFFER,P),o.bufferData(o.UNIFORM_BUFFER,D,U),o.bindBuffer(o.UNIFORM_BUFFER,null),P}function m(A){const P=s[A.id],D=A.uniforms,U=A.__cache;o.bindBuffer(o.UNIFORM_BUFFER,P);for(let I=0,b=D.length;I<b;I++){const C=D[I];if(Array.isArray(C))for(let H=0,z=C.length;H<z;H++)_(C[H],I,H,U);else _(C,I,0,U)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function _(A,P,D,U){if(v(A,P,D,U)===!0){const I=A.__offset,b=A.value;if(Array.isArray(b)){let C=0;for(let H=0;H<b.length;H++){const z=b[H],Y=y(z,!0);g(z,A.__data,C),C+=Y.storage/Float32Array.BYTES_PER_ELEMENT}}else g(b,A.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,I,A.__data)}}function g(A,P,D){typeof A=="number"||typeof A=="boolean"?P[D]=A:A.isMatrix3?(P[D]=A.elements[0],P[D+1]=A.elements[1],P[D+2]=A.elements[2],P[D+3]=0,P[D+4]=A.elements[3],P[D+5]=A.elements[4],P[D+6]=A.elements[5],P[D+7]=0,P[D+8]=A.elements[6],P[D+9]=A.elements[7],P[D+10]=A.elements[8],P[D+11]=0):ArrayBuffer.isView(A)?P.set(A.subarray(0,P.length-D),D):A.toArray(P,D)}function v(A,P,D,U){const I=A.value,b=P+"_"+D;if(Array.isArray(I)){U[b]===void 0&&(U[b]=[]);const C=U[b];let H=!1;for(let z=0;z<I.length;z++)x(I[z],C,z)===!0&&(H=!0);return H}return x(I,U,b)}function x(A,P,D){if(P[D]===void 0)return typeof A=="number"||typeof A=="boolean"?P[D]=A:ArrayBuffer.isView(A)?P[D]=A.slice():P[D]=A.clone(),!0;{const U=P[D];if(typeof A=="number"||typeof A=="boolean"){if(U!==A)return P[D]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(U.equals(A)===!1)return U.copy(A),!0}}return!1}function T(A){const P=A.uniforms;let D=0;const U=16;for(let b=0,C=P.length;b<C;b++){const H=Array.isArray(P[b])?P[b]:[P[b]];for(let z=0,Y=H.length;z<Y;z++){const Q=H[z],re=Array.isArray(Q.value)?Q.value:[Q.value],G=Array.isArray(P[b])||Array.isArray(Q.value);let ee=D;for(let X=0,le=re.length;X<le;X++){const te=re[X],ce=y(te,G),ye=D%U,He=ye%ce.boundary,tt=ye+He;D+=He,tt!==0&&U-tt<ce.storage&&(D+=U-tt),X===0&&(ee=D),D+=ce.storage}const k=Q.type==="int"?Int32Array:Q.type==="uint"?Uint32Array:Float32Array;Q.__data=new k((D-ee)/Float32Array.BYTES_PER_ELEMENT),Q.__offset=ee}}const I=D%U;return I>0&&(D+=U-I),A.__size=D,A.__cache={},this}function y(A,P){const D={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(D.boundary=4,D.storage=4):A.isVector2?(D.boundary=8,D.storage=8):A.isVector3||A.isColor?(D.boundary=16,D.storage=12):A.isVector4?(D.boundary=16,D.storage=16):A.isMatrix3?(D.boundary=16,D.storage=48):A.isMatrix4?(D.boundary=16,D.storage=64):A.isTexture?pt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(D.boundary=16,D.storage=A.byteLength):pt("WebGLRenderer: Unsupported uniform value type.",A),P===!0&&(D.boundary=16,D.storage=Math.ceil(D.storage/16)*16),D}function S(A){const P=A.target;P.removeEventListener("dispose",S),o.deleteBuffer(s[P.id]),delete s[P.id],delete u[P.id]}function E(){for(const A in s)o.deleteBuffer(s[A]);s={},u={}}return{bind:c,update:d,dispose:E}}const zN=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ua=null;function BN(){return Ua===null&&(Ua=new FR(zN,16,16,no,Xa),Ua.name="DFG_LUT",Ua.minFilter=gi,Ua.magFilter=gi,Ua.wrapS=mr,Ua.wrapT=mr,Ua.generateMipmaps=!1,Ua.needsUpdate=!0),Ua}class HN{constructor(e={}){const{canvas:n=oR(),context:a=null,depth:s=!0,stencil:u=!1,alpha:c=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:v=!1,outputBufferType:x=aa}=e;this.isWebGLRenderer=!0;let T;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");T=a.getContextAttributes().alpha}else T=c;const y=x,S=new Set([m_,p_,h_]),E=new Set([aa,ka,Yu,Ml,f_,d_]),A=new Uint32Array(4),P=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]};let U=null,I=null;const b=[],C=[];let H=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_r,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const z=this;let Y=!1,Q=null,re=null,G=null,ee=null;this._outputColorSpace=ia;let k=0,X=0,le=null,te=-1,ce=null;const ye=new Ln,He=new Ln;let tt=null;const L=new Wt(0);let K=0,Se=n.width,Ee=n.height,ve=1,Ne=null,$e=null;const be=new Ln(0,0,Se,Ee),ke=new Ln(0,0,Se,Ee);let Mt=!1;const xt=new Sd,sn=new x_;let Ht=!1,Ft=!1;const st=new bn,Ce=new he,Ke=new Ln,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let At=!1;function ft(){return le===null?ve:1}let j=a;function ot(N,q){return n.getContext(N,q)}let Rt,Ct,De,Gt,nt,rt,F,R,ie,Re,Me,Oe,ze,de,_e,Pe,V,me,pe,Ie,we,Fe,et;try{const N={alpha:!0,depth:s,stencil:u,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:_,failIfMajorPerformanceCaveat:g};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${u_}`),n.addEventListener("webglcontextlost",Ye,!1),n.addEventListener("webglcontextrestored",mt,!1),n.addEventListener("webglcontextcreationerror",Xe,!1),j===null){const q="webgl2";if(j=ot(q,N),j===null)throw ot(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}at()}catch(N){throw n.removeEventListener("webglcontextlost",Ye,!1),n.removeEventListener("webglcontextrestored",mt,!1),n.removeEventListener("webglcontextcreationerror",Xe,!1),qt("WebGLRenderer: "+N.message),N}function at(){Rt=new kw(j),Rt.init(),we=new NN(j,Rt),Ct=new Lw(j,Rt,e,we),De=new CN(j,Rt),Ct.reversedDepthBuffer&&v&&De.buffers.depth.setReversed(!0),re=j.createFramebuffer(),G=j.createFramebuffer(),ee=j.createFramebuffer(),Gt=new Ww(j),nt=new pN,rt=new wN(j,Rt,De,nt,Ct,we,Gt),F=new Vw(z),R=new jR(j),Fe=new Nw(j,R),ie=new Xw(j,R,Gt,Fe),Re=new jw(j,ie,R,Fe,Gt),me=new Yw(j,Ct,rt),_e=new Uw(nt),Me=new hN(z,F,Rt,Ct,Fe,_e),Oe=new IN(z,nt),ze=new _N,de=new MN(Rt),V=new ww(z,F,De,Re,T,p),Pe=new RN(z,Re,Ct),et=new FN(j,Gt,Ct,De),pe=new Dw(j,Rt,Gt),Ie=new qw(j,Rt,Gt),Gt.programs=Me.programs,z.capabilities=Ct,z.extensions=Rt,z.properties=nt,z.renderLists=ze,z.shadowMap=Pe,z.state=De,z.info=Gt}y!==aa&&(H=new Kw(y,n.width,n.height,d,s,u));const Ae=new ON(z,j);this.xr=Ae,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){const N=Rt.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){const N=Rt.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(N){N!==void 0&&(ve=N,this.setSize(Se,Ee,!1))},this.getSize=function(N){return N.set(Se,Ee)},this.setSize=function(N,q,fe=!0){if(Ae.isPresenting){pt("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=N,Ee=q,n.width=Math.floor(N*ve),n.height=Math.floor(q*ve),fe===!0&&(n.style.width=N+"px",n.style.height=q+"px"),H!==null&&H.setSize(n.width,n.height),this.setViewport(0,0,N,q)},this.getDrawingBufferSize=function(N){return N.set(Se*ve,Ee*ve).floor()},this.setDrawingBufferSize=function(N,q,fe){Se=N,Ee=q,ve=fe,n.width=Math.floor(N*fe),n.height=Math.floor(q*fe),this.setViewport(0,0,N,q)},this.setEffects=function(N){if(y===aa){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let q=0;q<N.length;q++)if(N[q].isOutputPass===!0){pt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}H.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(ye)},this.getViewport=function(N){return N.copy(be)},this.setViewport=function(N,q,fe,ae){N.isVector4?be.set(N.x,N.y,N.z,N.w):be.set(N,q,fe,ae),De.viewport(ye.copy(be).multiplyScalar(ft()).round())},this.getScissor=function(N){return N.copy(ke)},this.setScissor=function(N,q,fe,ae){N.isVector4?ke.set(N.x,N.y,N.z,N.w):ke.set(N,q,fe,ae),De.scissor(He.copy(ke).multiplyScalar(ft()).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(N){De.setScissorTest(Mt=N)},this.setOpaqueSort=function(N){Ne=N},this.setTransparentSort=function(N){$e=N},this.getClearColor=function(N){return N.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor(...arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha(...arguments)},this.clear=function(N=!0,q=!0,fe=!0){let ae=0;if(N){let se=!1;if(le!==null){const Le=le.texture.format;se=S.has(Le)}if(se){const Le=le.texture.type,We=E.has(Le),Ue=V.getClearColor(),Ge=V.getClearAlpha(),Ze=Ue.r,lt=Ue.g,_t=Ue.b;We?(A[0]=Ze,A[1]=lt,A[2]=_t,A[3]=Ge,j.clearBufferuiv(j.COLOR,0,A)):(P[0]=Ze,P[1]=lt,P[2]=_t,P[3]=Ge,j.clearBufferiv(j.COLOR,0,P))}else ae|=j.COLOR_BUFFER_BIT}q&&(ae|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),fe&&(ae|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ae!==0&&j.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),Q=N},this.dispose=function(){n.removeEventListener("webglcontextlost",Ye,!1),n.removeEventListener("webglcontextrestored",mt,!1),n.removeEventListener("webglcontextcreationerror",Xe,!1),V.dispose(),ze.dispose(),de.dispose(),rt.dispose(),nt.dispose(),F.dispose(),Re.dispose(),ie.dispose(),Fe.dispose(),et.dispose(),Me.dispose(),Ae.dispose(),Ae.removeEventListener("sessionstart",yr),Ae.removeEventListener("sessionend",Ul),Wa.stop()};function Ye(N){N.preventDefault(),oy("WebGLRenderer: Context Lost."),Y=!0}function mt(){oy("WebGLRenderer: Context Restored."),Y=!1;const N=Gt.autoReset,q=Pe.enabled,fe=Pe.autoUpdate,ae=Pe.needsUpdate,se=Pe.type;at(),Gt.autoReset=N,Pe.enabled=q,Pe.autoUpdate=fe,Pe.needsUpdate=ae,Pe.type=se}function Xe(N){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function Vt(N){const q=N.target;q.removeEventListener("dispose",Vt),dn(q)}function dn(N){Ti(N),nt.remove(N)}function Ti(N){const q=nt.get(N).programs;q!==void 0&&(q.forEach(function(fe){Me.releaseProgram(fe)}),N.isShaderMaterial&&Me.releaseShaderCache(N))}this.renderBufferDirect=function(N,q,fe,ae,se,Le){q===null&&(q=dt);const We=se.isMesh&&se.matrixWorld.determinantAffine()<0,Ue=fc(N,q,fe,ae,se);De.setMaterial(ae,We);let Ge=fe.index,Ze=1;if(ae.wireframe===!0){if(Ge=ie.getWireframeAttribute(fe),Ge===void 0)return;Ze=2}const lt=fe.drawRange,_t=fe.attributes.position;let Be=lt.start*Ze,Tt=(lt.start+lt.count)*Ze;Le!==null&&(Be=Math.max(Be,Le.start*Ze),Tt=Math.min(Tt,(Le.start+Le.count)*Ze)),Ge!==null?(Be=Math.max(Be,0),Tt=Math.min(Tt,Ge.count)):_t!=null&&(Be=Math.max(Be,0),Tt=Math.min(Tt,_t.count));const hn=Tt-Be;if(hn<0||hn===1/0)return;Fe.setup(se,ae,Ue,fe,Ge);let jt,Ut=pe;if(Ge!==null&&(jt=R.get(Ge),Ut=Ie,Ut.setIndex(jt)),se.isMesh)ae.wireframe===!0?(De.setLineWidth(ae.wireframeLinewidth*ft()),Ut.setMode(j.LINES)):Ut.setMode(j.TRIANGLES);else if(se.isLine){let pn=ae.linewidth;pn===void 0&&(pn=1),De.setLineWidth(pn*ft()),se.isLineSegments?Ut.setMode(j.LINES):se.isLineLoop?Ut.setMode(j.LINE_LOOP):Ut.setMode(j.LINE_STRIP)}else se.isPoints?Ut.setMode(j.POINTS):se.isSprite&&Ut.setMode(j.TRIANGLES);if(se.isBatchedMesh)if(Rt.get("WEBGL_multi_draw"))Ut.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{const pn=se._multiDrawStarts,Qe=se._multiDrawCounts,zn=se._multiDrawCount,zt=Ge?R.get(Ge).bytesPerElement:1,Ya=nt.get(ae).currentProgram.getUniforms();for(let ct=0;ct<zn;ct++)Ya.setValue(j,"_gl_DrawID",ct),Ut.render(pn[ct]/zt,Qe[ct])}else if(se.isInstancedMesh)Ut.renderInstances(Be,hn,se.count);else if(fe.isInstancedBufferGeometry){const pn=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,Qe=Math.min(fe.instanceCount,pn);Ut.renderInstances(Be,hn,Qe)}else Ut.render(Be,hn)};function vs(N,q,fe,ae){Q!==null&&N.isNodeMaterial&&Q.setObject(ae,N),Ht===!0&&_e.setState(N,fe,!1),N.transparent===!0&&N.side===pr&&N.forceSinglePass===!1?(N.side=vi,N.needsUpdate=!0,Er(N,q,ae),N.side=to,N.needsUpdate=!0,Er(N,q,ae),N.side=pr):Er(N,q,ae)}this.compile=function(N,q,fe=null){fe===null&&(fe=N),Q!==null&&Q.renderStart(N,q,fe),I=de.get(fe),I.init(q),C.push(I),fe.traverseVisible(function(se){se.isLight&&se.layers.test(q.layers)&&(I.pushLight(se),se.castShadow&&I.pushShadow(se))}),N!==fe&&N.traverseVisible(function(se){se.isLight&&se.layers.test(q.layers)&&(I.pushLight(se),se.castShadow&&I.pushShadow(se))}),I.setupLights(),Q!==null&&Q.updateLights(I.state.lightsArray),Ft=this.localClippingEnabled,Ht=_e.init(this.clippingPlanes,Ft),Ht===!0&&_e.setGlobalState(this.clippingPlanes,q),Q!==null&&Pe.render(I.state.shadowsArray,fe,q);const ae=new Set;return N.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;const Le=se.material;if(Le)if(Array.isArray(Le))for(let We=0;We<Le.length;We++){const Ue=Le[We];vs(Ue,fe,q,se),ae.add(Ue)}else vs(Le,fe,q,se),ae.add(Le)}),I=C.pop(),Q!==null&&Q.renderEnd(),ae},this.compileAsync=function(N,q,fe=null){const ae=this.compile(N,q,fe);return new Promise(se=>{function Le(){if(ae.forEach(function(We){const Ge=nt.get(We).currentProgram;(Ge===void 0||Ge.isReady())&&ae.delete(We)}),ae.size===0){se(N);return}setTimeout(Le,10)}Rt.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let oa=null;function oo(N){oa&&oa(N)}function yr(){Wa.stop()}function Ul(){Wa.start()}const Wa=new tE;Wa.setAnimationLoop(oo),typeof self<"u"&&Wa.setContext(self),this.setAnimationLoop=function(N){oa=N,Ae.setAnimationLoop(N),N===null?Wa.stop():Wa.start()},Ae.addEventListener("sessionstart",yr),Ae.addEventListener("sessionend",Ul),this.render=function(N,q){if(q!==void 0&&q.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Y===!0)return;Q!==null&&Q.renderStart(N,q);const fe=Ae.enabled===!0&&Ae.isPresenting===!0,ae=H!==null&&(le===null||fe)&&H.begin(z,le);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Ae.enabled===!0&&Ae.isPresenting===!0&&(H===null||H.isCompositing()===!1)&&(Ae.cameraAutoUpdate===!0&&Ae.updateCamera(q),q=Ae.getCamera()),N.isScene===!0&&N.onBeforeRender(z,N,q,le),I=de.get(N,C.length),I.init(q),I.state.textureUnits=rt.getTextureUnits(),C.push(I),st.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?sn.setFromArrayCamera(q):xt.setFromProjectionMatrix(st,Sa,q.reversedDepth),Ft=this.localClippingEnabled,Ht=_e.init(this.clippingPlanes,Ft),U=ze.get(N,b.length),U.init(),b.push(U),this.info.render.frame++,Ae.enabled===!0&&Ae.isPresenting===!0){const We=z.xr.getDepthSensingMesh();We!==null&&lo(We,q,-1/0,z.sortObjects)}lo(N,q,0,z.sortObjects),U.finish(),Q!==null&&Q.updateLights(I.state.lightsArray),z.sortObjects===!0&&U.sort(Ne,$e),At=Ae.enabled===!1||Ae.isPresenting===!1||Ae.hasDepthSensing()===!1,At&&V.addToRenderList(U,N),this.info.autoReset===!0&&this.info.reset(),Ht===!0&&_e.beginShadows();const se=I.state.shadowsArray;if(Pe.render(se,N,q),Ht===!0&&_e.endShadows(),(ae&&H.hasRenderPass())===!1){const We=U.opaque,Ue=U.transmissive;if(I.setupLights(),q.isArrayCamera){const Ge=q.cameras;if(Ue.length>0)for(let Ze=0,lt=Ge.length;Ze<lt;Ze++){const _t=Ge[Ze];Mr(We,Ue,N,_t)}At&&V.render(N);for(let Ze=0,lt=Ge.length;Ze<lt;Ze++){const _t=Ge[Ze];uo(U,N,_t,_t.viewport)}}else Ue.length>0&&Mr(We,Ue,N,q),At&&V.render(N),uo(U,N,q)}le!==null&&X===0&&(rt.updateMultisampleRenderTarget(le),rt.updateRenderTargetMipmap(le)),ae&&H.end(z),N.isScene===!0&&N.onAfterRender(z,N,q),Fe.resetDefaultState(),te=-1,ce=null,C.pop(),C.length>0?(I=C[C.length-1],rt.setTextureUnits(I.state.textureUnits),Ht===!0&&_e.setGlobalState(z.clippingPlanes,I.state.camera)):I=null,b.pop(),b.length>0?U=b[b.length-1]:U=null,Q!==null&&Q.renderEnd()};function lo(N,q,fe,ae){if(N.visible===!1)return;if(N.layers.test(q.layers)){if(N.isGroup)fe=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(q);else if(N.isLight)I.pushLight(N),N.castShadow&&I.pushShadow(N);else if(N.isSprite){const We=q.isArrayCamera?sn:xt;if(!N.frustumCulled||N.intersectsFrustum(We)){ae&&Ke.setFromMatrixPosition(N.matrixWorld).applyMatrix4(st);const Ue=Re.update(N),Ge=N.material;Ge.visible&&U.push(N,Ue,Ge,fe,Ke.z,null,q)}}else if(N.isMesh||N.isLine||N.isPoints){const We=q.isArrayCamera?sn:xt;if(!N.frustumCulled||N.intersectsFrustum(We)){const Ue=Re.update(N),Ge=N.material;if(ae&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),Ke.copy(N.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),Ke.copy(Ue.boundingSphere.center)),Ke.applyMatrix4(N.matrixWorld).applyMatrix4(st)),Array.isArray(Ge)){const Ze=Ue.groups;for(let lt=0,_t=Ze.length;lt<_t;lt++){const Be=Ze[lt],Tt=Ge[Be.materialIndex];Tt&&Tt.visible&&U.push(N,Ue,Tt,fe,Ke.z,Be,q)}}else Ge.visible&&U.push(N,Ue,Ge,fe,Ke.z,null,q)}}}const Le=N.children;for(let We=0,Ue=Le.length;We<Ue;We++)lo(Le[We],q,fe,ae)}function uo(N,q,fe,ae){const{opaque:se,transmissive:Le,transparent:We}=N;I.setupLightsView(fe),Ht===!0&&_e.setGlobalState(z.clippingPlanes,fe),ae&&De.viewport(ye.copy(ae)),se.length>0&&co(se,q,fe),Le.length>0&&co(Le,q,fe),We.length>0&&co(We,q,fe),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function Mr(N,q,fe,ae){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;if(I.state.transmissionRenderTarget[ae.id]===void 0){const Be=Rt.has("EXT_color_buffer_half_float")||Rt.has("EXT_color_buffer_float");I.state.transmissionRenderTarget[ae.id]=new Va(1,1,{generateMipmaps:!0,type:Be?Xa:aa,minFilter:is,samples:Math.max(4,Ct.samples),stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ot.workingColorSpace})}const Le=I.state.transmissionRenderTarget[ae.id],We=ae.viewport||ye;Le.setSize(We.z*z.transmissionResolutionScale,We.w*z.transmissionResolutionScale);const Ue=z.getRenderTarget(),Ge=z.getActiveCubeFace(),Ze=z.getActiveMipmapLevel();z.setRenderTarget(Le),z.getClearColor(L),K=z.getClearAlpha(),K<1&&z.setClearColor(16777215,.5),z.clear(),At&&V.render(fe);const lt=z.toneMapping;z.toneMapping=_r;const _t=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),I.setupLightsView(ae),Ht===!0&&_e.setGlobalState(z.clippingPlanes,ae),co(N,fe,ae),rt.updateMultisampleRenderTarget(Le),rt.updateRenderTargetMipmap(Le),Rt.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let Tt=0,hn=q.length;Tt<hn;Tt++){const jt=q[Tt],{object:Ut,geometry:pn,material:Qe,group:zn}=jt;if(Qe.side===pr&&Ut.layers.test(ae.layers)){const zt=Qe.side;Qe.side=vi,Qe.needsUpdate=!0,Ol(Ut,fe,ae,pn,Qe,zn),Qe.side=zt,Qe.needsUpdate=!0,Be=!0}}Be===!0&&(rt.updateMultisampleRenderTarget(Le),rt.updateRenderTargetMipmap(Le))}z.setRenderTarget(Ue,Ge,Ze),z.setClearColor(L,K),_t!==void 0&&(ae.viewport=_t),z.toneMapping=lt}function co(N,q,fe){const ae=q.isScene===!0?q.overrideMaterial:null;for(let se=0,Le=N.length;se<Le;se++){const We=N[se],{object:Ue,geometry:Ge,group:Ze}=We;let lt=We.material;lt.allowOverride===!0&&ae!==null&&(lt=ae),Ue.layers.test(fe.layers)&&Ol(Ue,q,fe,Ge,lt,Ze)}}function Ol(N,q,fe,ae,se,Le){Q!==null&&se.isNodeMaterial&&Q.setObject(N,se),N.onBeforeRender(z,q,fe,ae,se,Le),N.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),se.onBeforeRender(z,q,fe,ae,N,Le),se.transparent===!0&&se.side===pr&&se.forceSinglePass===!1?(se.side=vi,se.needsUpdate=!0,z.renderBufferDirect(fe,q,ae,se,N,Le),se.side=to,se.needsUpdate=!0,z.renderBufferDirect(fe,q,ae,se,N,Le),se.side=pr):z.renderBufferDirect(fe,q,ae,se,N,Le),N.onAfterRender(z,q,fe,ae,se,Le)}function Pl(N){let q=0;for(const fe of N)fe.texture!==null&&q++;return q}function Er(N,q,fe){q.isScene!==!0&&(q=dt);const ae=nt.get(N),se=I.state.lights,Le=I.state.shadowsArray,We=se.state.version,Ue=Me.getParameters(N,se.state,Le,q,fe,I.state.lightProbeGridArray),Ge=Me.getProgramCacheKey(Ue);let Ze=ae.programs;ae.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?q.environment:null,ae.fog=q.fog;const lt=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;ae.envMap=F.get(N.envMap||ae.environment,lt),ae.envMapRotation=ae.environment!==null&&N.envMap===null?q.environmentRotation:N.envMapRotation,Ze===void 0&&(N.addEventListener("dispose",Vt),Ze=new Map,ae.programs=Ze,ae.programVariants=new Map);let _t=Ze.get(Ge);if(_t!==void 0){if(ae.currentProgram===_t&&ae.lightsStateVersion===We)return Fl(N,Ue),_t}else Ue.uniforms=Me.getUniforms(N),Q!==null&&N.isNodeMaterial&&Q.build(N,fe,Ue),N.onBeforeCompile(Ue,z),_t=Me.acquireProgram(Ue,Ge),Ze.set(Ge,_t),ae.uniforms=Ue.uniforms;const Be=ae.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Be.clippingPlanes=_e.uniform),Fl(N,Ue),ae.needsLights=Un(N),ae.lightsStateVersion=We,ae.needsLights&&(Be.ambientLightColor.value=se.state.ambient,Be.lightProbe.value=se.state.probe,Be.sunLights.value=se.state.sun,Be.sunLightShadows.value=se.state.sunShadow,Be.directionalLights.value=se.state.directional,Be.directionalLightShadows.value=se.state.directionalShadow,Be.spotLights.value=se.state.spot,Be.spotLightShadows.value=se.state.spotShadow,Be.rectAreaLights.value=se.state.rectArea,Be.ltc_1.value=se.state.rectAreaLTC1,Be.ltc_2.value=se.state.rectAreaLTC2,Be.pointLights.value=se.state.point,Be.pointLightShadows.value=se.state.pointShadow,Be.hemisphereLights.value=se.state.hemi,Be.sunShadowMatrix.value=se.state.sunShadowMatrix,Be.sunShadowCascade.value=se.state.sunShadowCascade,Be.directionalShadowMatrix.value=se.state.directionalShadowMatrix,Be.spotLightMatrix.value=se.state.spotLightMatrix,Be.spotLightMap.value=se.state.spotLightMap,Be.pointShadowMatrix.value=se.state.pointShadowMatrix),ae.numLightProbeGrids=Pl(I.state.lightProbeGridArray),ae.currentProgram=_t,ae.uniformsList=null,_t}function Il(N,q,fe,ae,se){const Le=nt.get(N),We=Le.currentProgram.id+","+ae+","+se;let Ue=Le.programVariants.get(We);return Ue===void 0?(Ue=Er(N,q,fe),Le.programVariants.set(We,Ue)):(Le.currentProgram=Ue,Le.uniformsList=null,Le.outputColorSpace=ae,Le.toneMapping=se),Ue}function fo(N){if(N.uniformsList===null){const q=N.currentProgram.getUniforms();N.uniformsList=cd.seqWithValue(q.seq,N.uniforms)}return N.uniformsList}function Fl(N,q){const fe=nt.get(N);fe.outputColorSpace=q.outputColorSpace,fe.batching=q.batching,fe.batchingColor=q.batchingColor,fe.instancing=q.instancing,fe.instancingColor=q.instancingColor,fe.instancingMorph=q.instancingMorph,fe.skinning=q.skinning,fe.morphTargets=q.morphTargets,fe.morphNormals=q.morphNormals,fe.morphColors=q.morphColors,fe.morphTargetsCount=q.morphTargetsCount,fe.numClippingPlanes=q.numClippingPlanes,fe.numIntersection=q.numClipIntersection,fe.vertexAlphas=q.vertexAlphas,fe.vertexTangents=q.vertexTangents,fe.toneMapping=q.toneMapping}function fc(N,q,fe,ae,se){q.isScene!==!0&&(q=dt),rt.resetTextureUnits();const Le=q.fog,We=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial?q.environment:null,Ue=le===null?z.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Ot.workingColorSpace,Ge=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial&&!ae.envMap||ae.isMeshPhongMaterial&&!ae.envMap,Ze=F.get(ae.envMap||We,Ge),lt=ae.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,_t=!!fe.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),Be=!!fe.morphAttributes.position,Tt=!!fe.morphAttributes.normal,hn=!!fe.morphAttributes.color;let jt=_r;ae.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(jt=z.toneMapping);const Ut=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,pn=Ut!==void 0?Ut.length:0,Qe=nt.get(ae),zn=I.state.lights;if(Ht===!0&&(Ft===!0||N!==ce)){const un=N===ce&&ae.id===te;_e.setState(ae,N,un)}let zt=!1,Ya=!1;ae.version===Qe.__version?Qe.needsLights&&Qe.lightsStateVersion!==zn.state.version||se.isBatchedMesh&&Qe.batching===!1||!se.isBatchedMesh&&Qe.batching===!0||se.isBatchedMesh&&Qe.batchingColor===!0&&se._colorsTexture===null||se.isBatchedMesh&&Qe.batchingColor===!1&&se._colorsTexture!==null||se.isInstancedMesh&&Qe.instancing===!1||!se.isInstancedMesh&&Qe.instancing===!0||se.isSkinnedMesh&&Qe.skinning===!1||!se.isSkinnedMesh&&Qe.skinning===!0||se.isInstancedMesh&&Qe.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&Qe.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&Qe.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&Qe.instancingMorph===!1&&se.morphTexture!==null||Qe.envMap!==Ze||ae.fog===!0&&Qe.fog!==Le||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==_e.numPlanes||Qe.numIntersection!==_e.numIntersection)||Qe.vertexAlphas!==lt||Qe.vertexTangents!==_t||Qe.morphTargets!==Be||Qe.morphNormals!==Tt||Qe.morphColors!==hn||Qe.morphTargetsCount!==pn||Qe.numLightProbeGrids!==Pl(I.state.lightProbeGridArray)?zt=!0:(Qe.outputColorSpace!==Ue||Qe.toneMapping!==jt)&&(Ya=!0):(zt=!0,Qe.__version=ae.version);let ct=Qe.currentProgram;(zt===!0||Ya===!0)&&(ct=Ya===!0?Il(ae,q,se,Ue,jt):Er(ae,q,se),Q&&ae.isNodeMaterial&&Q.onUpdateProgram(ae,ct,Qe));let xs=!1,bi=!1,Xi=!1;const gt=ct.getUniforms(),kt=Qe.uniforms;if(De.useProgram(ct.program)&&(xs=!0,bi=!0,Xi=!0),ae.id!==te&&(te=ae.id,bi=!0),xs||ce!==N){De.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),gt.setValue(j,"projectionMatrix",N.projectionMatrix),gt.setValue(j,"viewMatrix",N.matrixWorldInverse);const xn=gt.map.cameraPosition;xn!==void 0&&xn.setValue(j,Ce.setFromMatrixPosition(N.matrixWorld)),Ct.logarithmicDepthBuffer&&gt.setValue(j,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&gt.setValue(j,"isOrthographic",N.isOrthographicCamera===!0),ce!==N&&(ce=N,bi=!0,Xi=!0)}if(Qe.needsLights&&(zn.state.sunShadowMap.length>0&&gt.setValue(j,"sunShadowMap",zn.state.sunShadowMap,rt),zn.state.directionalShadowMap.length>0&&gt.setValue(j,"directionalShadowMap",zn.state.directionalShadowMap,rt),zn.state.spotShadowMap.length>0&&gt.setValue(j,"spotShadowMap",zn.state.spotShadowMap,rt),zn.state.pointShadowMap.length>0&&gt.setValue(j,"pointShadowMap",zn.state.pointShadowMap,rt)),se.isSkinnedMesh){gt.setOptional(j,se,"bindMatrix"),gt.setOptional(j,se,"bindMatrixInverse");const un=se.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),gt.setValue(j,"boneTexture",un.boneTexture,rt))}se.isBatchedMesh&&(gt.setOptional(j,se,"batchingTexture"),gt.setValue(j,"batchingTexture",se._matricesTexture,rt),gt.setOptional(j,se,"batchingIdTexture"),gt.setValue(j,"batchingIdTexture",se._indirectTexture,rt),gt.setOptional(j,se,"batchingColorTexture"),se._colorsTexture!==null&&gt.setValue(j,"batchingColorTexture",se._colorsTexture,rt));const ci=fe.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&me.update(se,fe,ct),(bi||Qe.receiveShadow!==se.receiveShadow)&&(Qe.receiveShadow=se.receiveShadow,gt.setValue(j,"receiveShadow",se.receiveShadow)),(ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial)&&ae.envMap===null&&q.environment!==null&&(kt.envMapIntensity.value=q.environmentIntensity),kt.dfgLUT!==void 0&&(kt.dfgLUT.value=BN()),bi){if(gt.setValue(j,"toneMappingExposure",z.toneMappingExposure),Qe.needsLights&&la(kt,Xi),Le&&ae.fog===!0&&Oe.refreshFogUniforms(kt,Le),Oe.refreshMaterialUniforms(kt,ae,ve,Ee,I.state.transmissionRenderTarget[N.id]),Qe.needsLights&&Qe.numLightProbeGrids>0){const un=D;let xn=0;for(const qi of I.state.lightProbeGridArray)qi.texture!==null&&(un.textures[xn]=qi.texture,un.min[xn]=qi.boundingBox.min,un.max[xn]=qi.boundingBox.max,un.resolution[xn]=qi.resolution,xn++);for(const qi in un)un[qi].length=xn;kt.probesSH.value=un.textures,kt.probesMin.value=un.min,kt.probesMax.value=un.max,kt.probesResolution.value=un.resolution}cd.upload(j,fo(Qe),kt,rt)}if(ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(cd.upload(j,fo(Qe),kt,rt),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&gt.setValue(j,"center",se.center),gt.setValue(j,"modelViewMatrix",se.modelViewMatrix),gt.setValue(j,"normalMatrix",se.normalMatrix),gt.setValue(j,"modelMatrix",se.matrixWorld),ae.uniformsGroups!==void 0){const un=ae.uniformsGroups;for(let xn=0,qi=un.length;xn<qi;xn++){const dc=un[xn];et.update(dc,ct),et.bind(dc,ct)}}return ct}function la(N,q){N.ambientLightColor.needsUpdate=q,N.lightProbe.needsUpdate=q,N.sunLights.needsUpdate=q,N.sunLightShadows.needsUpdate=q,N.directionalLights.needsUpdate=q,N.directionalLightShadows.needsUpdate=q,N.pointLights.needsUpdate=q,N.pointLightShadows.needsUpdate=q,N.spotLights.needsUpdate=q,N.spotLightShadows.needsUpdate=q,N.rectAreaLights.needsUpdate=q,N.hemisphereLights.needsUpdate=q}function Un(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(N,q,fe){const ae=nt.get(N);ae.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),nt.get(N.texture).__webglTexture=q,nt.get(N.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:fe,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,q){const fe=nt.get(N);fe.__webglFramebuffer=q,fe.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(N,q=0,fe=0){le=N,k=q,X=fe;let ae=null,se=!1,Le=!1;if(N){const Ue=nt.get(N);if(Ue.__useDefaultFramebuffer!==void 0){De.bindFramebuffer(j.FRAMEBUFFER,Ue.__webglFramebuffer),ye.copy(N.viewport),He.copy(N.scissor),tt=N.scissorTest,De.viewport(ye),De.scissor(He),De.setScissorTest(tt),te=-1;return}else if(Ue.__webglFramebuffer===void 0)rt.setupRenderTarget(N);else if(Ue.__hasExternalTextures)rt.rebindTextures(N,nt.get(N.texture).__webglTexture,nt.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){const lt=N.depthTexture;if(Ue.__boundDepthTexture!==lt){if(lt!==null&&nt.has(lt)&&(N.width!==lt.image.width||N.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");rt.setupDepthRenderbuffer(N)}}const Ge=N.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Le=!0);const Ze=nt.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(Ze[q])?ae=Ze[q][fe]:ae=Ze[q],se=!0):N.samples>0&&rt.useMultisampledRTT(N)===!1?ae=nt.get(N).__webglMultisampledFramebuffer:Array.isArray(Ze)?ae=Ze[fe]:ae=Ze,ye.copy(N.viewport),He.copy(N.scissor),tt=N.scissorTest}else ye.copy(be).multiplyScalar(ve).floor(),He.copy(ke).multiplyScalar(ve).floor(),tt=Mt;if(fe!==0&&(ae=re),De.bindFramebuffer(j.FRAMEBUFFER,ae)&&De.drawBuffers(N,ae),De.viewport(ye),De.scissor(He),De.setScissorTest(tt),se){const Ue=nt.get(N.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ue.__webglTexture,fe)}else if(Le){const Ue=q;for(let Ge=0;Ge<N.textures.length;Ge++){const Ze=nt.get(N.textures[Ge]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+Ge,Ze.__webglTexture,fe,Ue)}}else if(N!==null&&fe!==0){const Ue=nt.get(N.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Ue.__webglTexture,fe)}te=-1};function Xn(N){const q=nt.get(N);return(q.__readFormat!==N.format||q.__readType!==N.type)&&(q.__readFormat=N.format,q.__readType=N.type,q.__formatReadable=Ct.textureFormatReadable(N.format),q.__typeReadable=Ct.textureTypeReadable(N.type)),q}this.readRenderTargetPixels=function(N,q,fe,ae,se,Le,We,Ue=0){if(!(N&&N.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=nt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&We!==void 0&&(Ge=Ge[We],Array.isArray(Ge)&&(Ge=Ge[0])),Ge){De.bindFramebuffer(j.FRAMEBUFFER,Ge);try{const Ze=N.textures[Ue],lt=Ze.format,_t=Ze.type;N.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Ue);const Be=Xn(Ze);if(Be.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Be.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=N.width-ae&&fe>=0&&fe<=N.height-se&&j.readPixels(q,fe,ae,se,we.convert(lt),we.convert(_t),Le)}finally{const Ze=le!==null?nt.get(le).__webglFramebuffer:null;De.bindFramebuffer(j.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(N,q,fe,ae,se,Le,We,Ue=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=nt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&We!==void 0&&(Ge=Ge[We],Array.isArray(Ge)&&(Ge=Ge[0])),Ge)if(q>=0&&q<=N.width-ae&&fe>=0&&fe<=N.height-se){De.bindFramebuffer(j.FRAMEBUFFER,Ge);const Ze=N.textures[Ue],lt=Ze.format,_t=Ze.type;N.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Ue);const Be=Xn(Ze);if(Be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Tt=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,Tt),j.bufferData(j.PIXEL_PACK_BUFFER,Le.byteLength,j.STREAM_READ),j.readPixels(q,fe,ae,se,we.convert(lt),we.convert(_t),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null);const hn=le!==null?nt.get(le).__webglFramebuffer:null;De.bindFramebuffer(j.FRAMEBUFFER,hn);const jt=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await lR(j,jt,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,Tt),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,Le),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer(Tt),j.deleteSync(jt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,q=null,fe=0){const ae=Math.pow(2,-fe),se=Math.floor(N.image.width*ae),Le=Math.floor(N.image.height*ae),We=q!==null?q.x:0,Ue=q!==null?q.y:0;rt.setTexture2D(N,0),j.copyTexSubImage2D(j.TEXTURE_2D,fe,0,0,We,Ue,se,Le),De.unbindTexture()},this.copyTextureToTexture=function(N,q,fe=null,ae=null,se=0,Le=0){let We,Ue,Ge,Ze,lt,_t,Be,Tt,hn;const jt=N.isCompressedTexture?N.mipmaps[Le]:N.image;if(fe!==null)We=fe.max.x-fe.min.x,Ue=fe.max.y-fe.min.y,Ge=fe.isBox3?fe.max.z-fe.min.z:1,Ze=fe.min.x,lt=fe.min.y,_t=fe.isBox3?fe.min.z:0;else{const gt=Math.pow(2,-se);We=Math.floor(jt.width*gt),Ue=Math.floor(jt.height*gt),N.isDataArrayTexture?Ge=jt.depth:N.isData3DTexture?Ge=Math.floor(jt.depth*gt):Ge=1,Ze=0,lt=0,_t=0}ae!==null?(Be=ae.x,Tt=ae.y,hn=ae.z):(Be=0,Tt=0,hn=0);const Ut=we.convert(q.format),pn=we.convert(q.type);let Qe;q.isData3DTexture?(rt.setTexture3D(q,0),Qe=j.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(rt.setTexture2DArray(q,0),Qe=j.TEXTURE_2D_ARRAY):(rt.setTexture2D(q,0),Qe=j.TEXTURE_2D),De.activeTexture(j.TEXTURE0),De.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,q.flipY),De.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),De.pixelStorei(j.UNPACK_ALIGNMENT,q.unpackAlignment);const zn=De.getParameter(j.UNPACK_ROW_LENGTH),zt=De.getParameter(j.UNPACK_IMAGE_HEIGHT),Ya=De.getParameter(j.UNPACK_SKIP_PIXELS),ct=De.getParameter(j.UNPACK_SKIP_ROWS),xs=De.getParameter(j.UNPACK_SKIP_IMAGES);De.pixelStorei(j.UNPACK_ROW_LENGTH,jt.width),De.pixelStorei(j.UNPACK_IMAGE_HEIGHT,jt.height),De.pixelStorei(j.UNPACK_SKIP_PIXELS,Ze),De.pixelStorei(j.UNPACK_SKIP_ROWS,lt),De.pixelStorei(j.UNPACK_SKIP_IMAGES,_t);const bi=N.isDataArrayTexture||N.isData3DTexture,Xi=q.isDataArrayTexture||q.isData3DTexture;if(N.isDepthTexture){const gt=nt.get(N),kt=nt.get(q),ci=nt.get(gt.__renderTarget),un=nt.get(kt.__renderTarget);De.bindFramebuffer(j.READ_FRAMEBUFFER,ci.__webglFramebuffer),De.bindFramebuffer(j.DRAW_FRAMEBUFFER,un.__webglFramebuffer);for(let xn=0;xn<Ge;xn++)bi&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,nt.get(N).__webglTexture,se,_t+xn),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,nt.get(q).__webglTexture,Le,hn+xn)),j.blitFramebuffer(Ze,lt,Ze+We,lt+Ue,Be,Tt,Be+We,Tt+Ue,j.DEPTH_BUFFER_BIT,j.NEAREST);De.bindFramebuffer(j.READ_FRAMEBUFFER,null),De.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(se!==0||N.isRenderTargetTexture||nt.has(N)){const gt=nt.get(N),kt=nt.get(q);De.bindFramebuffer(j.READ_FRAMEBUFFER,G),De.bindFramebuffer(j.DRAW_FRAMEBUFFER,ee);for(let ci=0;ci<Ge;ci++)bi?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,gt.__webglTexture,se,_t+ci):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,gt.__webglTexture,se),Xi?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,kt.__webglTexture,Le,hn+ci):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,kt.__webglTexture,Le),se!==0?j.blitFramebuffer(Ze,lt,Ze+We,lt+Ue,Be,Tt,Be+We,Tt+Ue,j.COLOR_BUFFER_BIT,j.NEAREST):Xi?j.copyTexSubImage3D(Qe,Le,Be,Tt,hn+ci,Ze,lt,We,Ue):j.copyTexSubImage2D(Qe,Le,Be,Tt,Ze,lt,We,Ue);De.bindFramebuffer(j.READ_FRAMEBUFFER,null),De.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else Xi?N.isDataTexture||N.isData3DTexture?j.texSubImage3D(Qe,Le,Be,Tt,hn,We,Ue,Ge,Ut,pn,jt.data):q.isCompressedArrayTexture?j.compressedTexSubImage3D(Qe,Le,Be,Tt,hn,We,Ue,Ge,Ut,jt.data):j.texSubImage3D(Qe,Le,Be,Tt,hn,We,Ue,Ge,Ut,pn,jt):N.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,Le,Be,Tt,We,Ue,Ut,pn,jt.data):N.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,Le,Be,Tt,jt.width,jt.height,Ut,jt.data):j.texSubImage2D(j.TEXTURE_2D,Le,Be,Tt,We,Ue,Ut,pn,jt);De.pixelStorei(j.UNPACK_ROW_LENGTH,zn),De.pixelStorei(j.UNPACK_IMAGE_HEIGHT,zt),De.pixelStorei(j.UNPACK_SKIP_PIXELS,Ya),De.pixelStorei(j.UNPACK_SKIP_ROWS,ct),De.pixelStorei(j.UNPACK_SKIP_IMAGES,xs),Le===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&j.generateMipmap(Qe),De.unbindTexture()},this.initRenderTarget=function(N){nt.get(N).__webglFramebuffer===void 0&&rt.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?rt.setTextureCube(N,0):N.isData3DTexture?rt.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?rt.setTexture2DArray(N,0):rt.setTexture2D(N,0),De.unbindTexture()},this.resetState=function(){k=0,X=0,le=null,De.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=Ot._getDrawingBufferColorSpace(e),n.unpackColorSpace=Ot._getUnpackColorSpace()}}function dr(o){if(o===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return o}function dE(o,e){o.prototype=Object.create(e.prototype),o.prototype.constructor=o,o.__proto__=e}var Gi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},ju={duration:.5,overwrite:!1,delay:0},y_,Jn,fn,ra=1e8,tn=1/ra,X0=Math.PI*2,GN=X0/4,VN=0,hE=Math.sqrt,kN=Math.cos,XN=Math.sin,kn=function(e){return typeof e=="string"},Mn=function(e){return typeof e=="function"},xr=function(e){return typeof e=="number"},M_=function(e){return typeof e>"u"},qa=function(e){return typeof e=="object"},xi=function(e){return e!==!1},E_=function(){return typeof window<"u"},nd=function(e){return Mn(e)||kn(e)},pE=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},ii=Array.isArray,qN=/random\([^)]+\)/g,WN=/,\s*/g,jy=/(?:-?\.?\d|\.)+/gi,mE=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,hl=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Xm=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,_E=/[+-]=-?[.\d]+/,YN=/[^,'"\[\]\s]+/gi,jN=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,gn,Oa,q0,T_,Vi={},Md={},gE,vE=function(e){return(Md=bl(e,Vi))&&Ei},b_=function(e,n){return console.warn("Invalid property",e,"set to",n,"Missing plugin? gsap.registerPlugin()")},Zu=function(e,n){return!n&&console.warn(e)},xE=function(e,n){return e&&(Vi[e]=n)&&Md&&(Md[e]=n)||Vi},Ku=function(){return 0},ZN={suppressEvents:!0,isStart:!0,kill:!1},fd={suppressEvents:!0,kill:!1},KN={suppressEvents:!0},A_={},ls=[],W0={},SE,Ii={},qm={},Zy=30,dd=[],R_="",C_=function(e){var n=e[0],a,s;if(qa(n)||Mn(n)||(e=[e]),!(a=(n._gsap||{}).harness)){for(s=dd.length;s--&&!dd[s].targetTest(n););a=dd[s]}for(s=e.length;s--;)e[s]&&(e[s]._gsap||(e[s]._gsap=new VE(e[s],a)))||e.splice(s,1);return e},Qs=function(e){return e._gsap||C_(sa(e))[0]._gsap},yE=function(e,n,a){return(a=e[n])&&Mn(a)?e[n]():M_(a)&&e.getAttribute&&e.getAttribute(n)||a},Si=function(e,n){return(e=e.split(",")).forEach(n)||e},Tn=function(e){return Math.round(e*1e5)/1e5||0},_n=function(e){return Math.round(e*1e7)/1e7||0},gl=function(e,n){var a=n.charAt(0),s=parseFloat(n.substr(2));return e=parseFloat(e),a==="+"?e+s:a==="-"?e-s:a==="*"?e*s:e/s},QN=function(e,n){for(var a=n.length,s=0;e.indexOf(n[s])<0&&++s<a;);return s<a},Ed=function(){var e=ls.length,n=ls.slice(0),a,s;for(W0={},ls.length=0,a=0;a<e;a++)s=n[a],s&&s._lazy&&(s.render(s._lazy[0],s._lazy[1],!0)._lazy=0)},w_=function(e){return!!(e._initted||e._startAt||e.add)},ME=function(e,n,a,s){ls.length&&!Jn&&Ed(),e.render(n,a,!!(Jn&&n<0&&w_(e))),ls.length&&!Jn&&Ed()},EE=function(e){var n=parseFloat(e);return(n||n===0)&&(e+"").match(YN).length<2?n:kn(e)?e.trim():e},TE=function(e){return e},ki=function(e,n){for(var a in n)a in e||(e[a]=n[a]);return e},JN=function(e){return function(n,a){for(var s in a)s in n||s==="duration"&&e||s==="ease"||(n[s]=a[s])}},bl=function(e,n){for(var a in n)e[a]=n[a];return e},Ky=function o(e,n){for(var a in n)a!=="__proto__"&&a!=="constructor"&&a!=="prototype"&&(e[a]=qa(n[a])?o(e[a]||(e[a]={}),n[a]):n[a]);return e},Td=function(e,n){var a={},s;for(s in e)s in n||(a[s]=e[s]);return a},Gu=function(e){var n=e.parent||gn,a=e.keyframes?JN(ii(e.keyframes)):ki;if(xi(e.inherit))for(;n;)a(e,n.vars.defaults),n=n.parent||n._dp;return e},$N=function(e,n){for(var a=e.length,s=a===n.length;s&&a--&&e[a]===n[a];);return a<0},bE=function(e,n,a,s,u){var c=e[s],d;if(u)for(d=n[u];c&&c[u]>d;)c=c._prev;return c?(n._next=c._next,c._next=n):(n._next=e[a],e[a]=n),n._next?n._next._prev=n:e[s]=n,n._prev=c,n.parent=n._dp=e,n},Id=function(e,n,a,s){a===void 0&&(a="_first"),s===void 0&&(s="_last");var u=n._prev,c=n._next;u?u._next=c:e[a]===n&&(e[a]=c),c?c._prev=u:e[s]===n&&(e[s]=u),n._next=n._prev=n.parent=null},ps=function(e,n){e.parent&&(!n||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Js=function(e,n){if(e&&(!n||n._end>e._dur||n._start<0))for(var a=e;a;)a._dirty=1,a=a.parent;return e},eD=function(e){for(var n=e.parent;n&&n.parent;)n._dirty=1,n.totalDuration(),n=n.parent;return e},Y0=function(e,n,a,s){return e._startAt&&(Jn?e._startAt.revert(fd):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(n,!0,s))},tD=function o(e){return!e||e._ts&&o(e.parent)},Qy=function(e){return e._repeat?Al(e._tTime,e=e.duration()+e._rDelay)*e:0},Al=function(e,n){var a=Math.floor(e=_n(e/n));return e&&a===e?a-1:a},bd=function(e,n){return(e-n._start)*n._ts+(n._ts>=0?0:n._dirty?n.totalDuration():n._tDur)},Fd=function(e){return e._end=_n(e._start+(e._tDur/Math.abs(e._ts||e._rts||tn)||0))},zd=function(e,n){var a=e._dp;return a&&a.smoothChildTiming&&e._ts&&(e._start=_n(a._time-(e._ts>0?n/e._ts:((e._dirty?e.totalDuration():e._tDur)-n)/-e._ts)),Fd(e),a._dirty||Js(a,e)),e},AE=function(e,n){var a;if((n._time||!n._dur&&n._initted||n._start<e._time&&(n._dur||!n.add))&&(a=bd(e.rawTime(),n),(!n._dur||uc(0,n.totalDuration(),a)-n._tTime>tn)&&n.render(a,!0)),Js(e,n)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(a=e;a._dp;)a.rawTime()>=0&&a.totalTime(a._tTime),a=a._dp;e._zTime=-tn}},za=function(e,n,a,s){return n.parent&&ps(n),n._start=_n((xr(a)?a:!a&&Ad(n)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:a||e!==gn?na(e,a,n):e._time)+n._delay),n._end=_n(n._start+(n.totalDuration()/Math.abs(n.timeScale())||0)),bE(e,n,"_first","_last",e._sort?"_start":0),Ad(n)||(e._recent=n),s||AE(e,n),e._ts<0&&zd(e,e._tTime),e},RE=function(e,n){return(Vi.ScrollTrigger||b_("scrollTrigger",n))&&Vi.ScrollTrigger.create(n,e)},CE=function(e,n,a,s,u){if(D_(e,n,u),!e._initted)return 1;if(!a&&e._pt&&!Jn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&SE!==Fi.frame)return ls.push(e),e._lazy=[u,s],1},nD=function o(e){var n=e.parent;return n&&n._ts&&n._initted&&!n._lock&&(n.rawTime()<0||o(n))},Ad=function(e){var n=e.data;return n==="isFromStart"||n==="isStart"},iD=function(e,n,a,s){var u=e.ratio,c=n<0||!n&&(!e._start&&nD(e)&&!(!e._initted&&Ad(e))||(e._ts<0||e._dp._ts<0)&&!Ad(e))?0:1,d=e._rDelay,p=0,m,_,g;if(d&&e._repeat&&(p=uc(0,e._tDur,n),_=Al(p,d),e._yoyo&&_&1&&(c=1-c),_!==Al(e._tTime,d)&&(u=1-c,e.vars.repeatRefresh&&e._initted&&e.invalidate())),c!==u||Jn||s||e._zTime===tn||!n&&e._zTime){if(!e._initted&&CE(e,n,s,a,p))return;for(g=e._zTime,e._zTime=n||(a?tn:0),a||(a=n&&!g),e.ratio=c,e._from&&(c=1-c),e._time=0,e._tTime=p,m=e._pt;m;)m.r(c,m.d),m=m._next;n<0&&Y0(e,n,a,!0),e._onUpdate&&!a&&zi(e,"onUpdate"),p&&e._repeat&&!a&&e.parent&&zi(e,"onRepeat"),(n>=e._tDur||n<0)&&e.ratio===c&&(c&&ps(e,1),!a&&!Jn&&(zi(e,c?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=n)},aD=function(e,n,a){var s;if(a>n)for(s=e._first;s&&s._start<=a;){if(s.data==="isPause"&&s._start>n)return s;s=s._next}else for(s=e._last;s&&s._start>=a;){if(s.data==="isPause"&&s._start<n)return s;s=s._prev}},Rl=function(e,n,a,s){var u=e._repeat,c=_n(n)||0,d=e._tTime/e._tDur;return d&&!s&&(e._time*=c/e._dur),e._dur=c,e._tDur=u?u<0?1e10:_n(c*(u+1)+e._rDelay*u):c,d>0&&!s&&zd(e,e._tTime=e._tDur*d),e.parent&&Fd(e),a||Js(e.parent,e),e},Jy=function(e){return e instanceof _i?Js(e):Rl(e,e._dur)},rD={_start:0,endTime:Ku,totalDuration:Ku},na=function o(e,n,a){var s=e.labels,u=e._recent||rD,c=e.duration()>=ra?u.endTime(!1):e._dur,d,p,m;return kn(n)&&(isNaN(n)||n in s)?(p=n.charAt(0),m=n.substr(-1)==="%",d=n.indexOf("="),p==="<"||p===">"?(d>=0&&(n=n.replace(/=/,"")),(p==="<"?u._start:u.endTime(u._repeat>=0))+(parseFloat(n.substr(1))||0)*(m?(d<0?u:a).totalDuration()/100:1)):d<0?(n in s||(s[n]=c),s[n]):(p=parseFloat(n.charAt(d-1)+n.substr(d+1)),m&&a&&(p=p/100*(ii(a)?a[0]:a).totalDuration()),d>1?o(e,n.substr(0,d-1),a)+p:c+p)):n==null?c:+n},Vu=function(e,n,a){var s=xr(n[1]),u=(s?2:1)+(e<2?0:1),c=n[u],d,p;if(s&&(c.duration=n[1]),c.parent=a,e){for(d=c,p=a;p&&!("immediateRender"in d);)d=p.vars.defaults||{},p=xi(p.vars.inherit)&&p.parent;c.immediateRender=xi(d.immediateRender),e<2?c.runBackwards=1:c.startAt=n[u-1]}return new Dn(n[0],c,n[u+1])},gs=function(e,n){return e||e===0?n(e):n},uc=function(e,n,a){return a<e?e:a>n?n:a},ni=function(e,n){return!kn(e)||!(n=jN.exec(e))?"":n[1]},sD=function(e,n,a){return gs(a,function(s){return uc(e,n,s)})},j0=[].slice,wE=function(e,n){return e&&qa(e)&&"length"in e&&(!n&&!e.length||e.length-1 in e&&qa(e[0]))&&!e.nodeType&&e!==Oa},oD=function(e,n,a){return a===void 0&&(a=[]),e.forEach(function(s){var u;return kn(s)&&!n||wE(s,1)?(u=a).push.apply(u,sa(s)):a.push(s)})||a},sa=function(e,n,a){return fn&&!n&&fn.selector?fn.selector(e):kn(e)&&!a&&(q0||!Cl())?j0.call((n||T_).querySelectorAll(e),0):ii(e)?oD(e,a):wE(e)?j0.call(e,0):e?[e]:[]},Z0=function(e){return e=sa(e)[0]||Zu("Invalid scope")||{},function(n){var a=e.current||e.nativeElement||e;return sa(n,a.querySelectorAll?a:a===e?Zu("Invalid scope")||T_.createElement("div"):e)}},NE=function(e){return e.sort(function(){return .5-Math.random()})},DE=function(e){if(Mn(e))return e;var n=qa(e)?e:{each:e},a=$s(n.ease),s=n.from||0,u=parseFloat(n.base)||0,c={},d=s>0&&s<1,p=isNaN(s)||d,m=n.axis,_=s,g=s;return kn(s)?_=g={center:.5,edges:.5,end:1}[s]||0:!d&&p&&(_=s[0],g=s[1]),function(v,x,T){var y=(T||n).length,S=c[y],E,A,P,D,U,I,b,C,H;if(!S){if(H=n.grid==="auto"?0:(n.grid||[1,ra])[1],!H){for(b=-ra;b<(b=T[H++].getBoundingClientRect().left)&&H<y;);H<y&&H--}for(S=c[y]=[],E=p?Math.min(H,y)*_-.5:s%H,A=H===ra?0:p?y*g/H-.5:s/H|0,b=0,C=ra,I=0;I<y;I++)P=I%H-E,D=A-(I/H|0),S[I]=U=m?Math.abs(m==="y"?D:P):hE(P*P+D*D),U>b&&(b=U),U<C&&(C=U);s==="random"&&NE(S),S.max=b-C,S.min=C,S.v=y=(parseFloat(n.amount)||parseFloat(n.each)*(H>y?y-1:m?m==="y"?y/H:H:Math.max(H,y/H))||0)*(s==="edges"?-1:1),S.b=y<0?u-y:u,S.u=ni(n.amount||n.each)||0,a=a&&y<0?SD(a):a}return y=(S[v]-S.min)/S.max||0,_n(S.b+(a?a(y):y)*S.v)+S.u}},K0=function(e){var n=Math.pow(10,((e+"").split(".")[1]||"").length);return function(a){var s=_n(Math.round(parseFloat(a)/e)*e*n);return(s-s%1)/n+(xr(a)?0:ni(a))}},LE=function(e,n){var a=ii(e),s,u;return!a&&qa(e)&&(s=a=e.radius||ra,e.values?(e=sa(e.values),(u=!xr(e[0]))&&(s*=s)):e=K0(e.increment)),gs(n,a?Mn(e)?function(c){return u=e(c),Math.abs(u-c)<=s?u:c}:function(c){for(var d=parseFloat(u?c.x:c),p=parseFloat(u?c.y:0),m=ra,_=0,g=e.length,v,x;g--;)u?(v=e[g].x-d,x=e[g].y-p,v=v*v+x*x):v=Math.abs(e[g]-d),v<m&&(m=v,_=g);return _=!s||m<=s?e[_]:c,u||_===c||xr(c)?_:_+ni(c)}:K0(e))},UE=function(e,n,a,s){return gs(ii(e)?!n:a===!0?!!(a=0):!s,function(){return ii(e)?e[~~(Math.random()*e.length)]:(a=a||1e-5)&&(s=a<1?Math.pow(10,(a+"").length-2):1)&&Math.floor(Math.round((e-a/2+Math.random()*(n-e+a*.99))/a)*a*s)/s})},lD=function(){for(var e=arguments.length,n=new Array(e),a=0;a<e;a++)n[a]=arguments[a];return function(s){return n.reduce(function(u,c){return c(u)},s)}},uD=function(e,n){return function(a){return e(parseFloat(a))+(n||ni(a))}},cD=function(e,n,a){return PE(e,n,0,1,a)},OE=function(e,n,a){return gs(a,function(s){return e[~~n(s)]})},fD=function o(e,n,a){var s=n-e;return ii(e)?OE(e,o(0,e.length),n):gs(a,function(u){return(s+(u-e)%s)%s+e})},dD=function o(e,n,a){var s=n-e,u=s*2;return ii(e)?OE(e,o(0,e.length-1),n):gs(a,function(c){return c=(u+(c-e)%u)%u||0,e+(c>s?u-c:c)})},Qu=function(e){return e.replace(qN,function(n){var a=n.indexOf("[")+1,s=n.substring(a||7,a?n.indexOf("]"):n.length-1).split(WN);return UE(a?s:+s[0],a?0:+s[1],+s[2]||1e-5)})},PE=function(e,n,a,s,u){var c=n-e,d=s-a;return gs(u,function(p){return a+((p-e)/c*d||0)})},hD=function o(e,n,a,s){var u=isNaN(e+n)?0:function(x){return(1-x)*e+x*n};if(!u){var c=kn(e),d={},p,m,_,g,v;if(a===!0&&(s=1)&&(a=null),c)e={p:e},n={p:n};else if(ii(e)&&!ii(n)){for(_=[],g=e.length,v=g-2,m=1;m<g;m++)_.push(o(e[m-1],e[m]));g--,u=function(T){T*=g;var y=Math.min(v,~~T);return _[y](T-y)},a=n}else s||(e=bl(ii(e)?[]:{},e));if(!_){for(p in n)N_.call(d,e,p,"get",n[p]);u=function(T){return O_(T,d)||(c?e.p:e)}}}return gs(a,u)},$y=function(e,n,a){var s=e.labels,u=ra,c,d,p;for(c in s)d=s[c]-n,d<0==!!a&&d&&u>(d=Math.abs(d))&&(p=c,u=d);return p},zi=function(e,n,a){var s=e.vars,u=s[n],c=fn,d=e._ctx,p,m,_;if(u)return p=s[n+"Params"],m=s.callbackScope||e,a&&ls.length&&Ed(),d&&(fn=d),_=p?u.apply(m,p):u.call(m),fn=c,_},Iu=function(e){return ps(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Jn),e.progress()<1&&zi(e,"onInterrupt"),e},pl,IE=[],FE=function(e){if(e)if(e=!e.name&&e.default||e,E_()||e.headless){var n=e.name,a=Mn(e),s=n&&!a&&e.init?function(){this._props=[]}:e,u={init:Ku,render:O_,add:N_,kill:ND,modifier:wD,rawVars:0},c={targetTest:0,get:0,getSetter:U_,aliases:{},register:0};if(Cl(),e!==s){if(Ii[n])return;ki(s,ki(Td(e,u),c)),bl(s.prototype,bl(u,Td(e,c))),Ii[s.prop=n]=s,e.targetTest&&(dd.push(s),A_[n]=1),n=(n==="css"?"CSS":n.charAt(0).toUpperCase()+n.substr(1))+"Plugin"}xE(n,s),e.register&&e.register(Ei,s,yi)}else IE.push(e)},rn=255,Fu={aqua:[0,rn,rn],lime:[0,rn,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,rn],navy:[0,0,128],white:[rn,rn,rn],olive:[128,128,0],yellow:[rn,rn,0],orange:[rn,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[rn,0,0],pink:[rn,192,203],cyan:[0,rn,rn],transparent:[rn,rn,rn,0]},Wm=function(e,n,a){return e+=e<0?1:e>1?-1:0,(e*6<1?n+(a-n)*e*6:e<.5?a:e*3<2?n+(a-n)*(2/3-e)*6:n)*rn+.5|0},zE=function(e,n,a){var s=e?xr(e)?[e>>16,e>>8&rn,e&rn]:0:Fu.black,u,c,d,p,m,_,g,v,x,T;if(!s){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Fu[e])s=Fu[e];else if(e.charAt(0)==="#"){if(e.length<6&&(u=e.charAt(1),c=e.charAt(2),d=e.charAt(3),e="#"+u+u+c+c+d+d+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return s=parseInt(e.substr(1,6),16),[s>>16,s>>8&rn,s&rn,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),s=[e>>16,e>>8&rn,e&rn]}else if(e.substr(0,3)==="hsl"){if(s=T=e.match(jy),!n)p=+s[0]%360/360,m=+s[1]/100,_=+s[2]/100,c=_<=.5?_*(m+1):_+m-_*m,u=_*2-c,s.length>3&&(s[3]*=1),s[0]=Wm(p+1/3,u,c),s[1]=Wm(p,u,c),s[2]=Wm(p-1/3,u,c);else if(~e.indexOf("="))return s=e.match(mE),a&&s.length<4&&(s[3]=1),s}else s=e.match(jy)||Fu.transparent;s=s.map(Number)}return n&&!T&&(u=s[0]/rn,c=s[1]/rn,d=s[2]/rn,g=Math.max(u,c,d),v=Math.min(u,c,d),_=(g+v)/2,g===v?p=m=0:(x=g-v,m=_>.5?x/(2-g-v):x/(g+v),p=g===u?(c-d)/x+(c<d?6:0):g===c?(d-u)/x+2:(u-c)/x+4,p*=60),s[0]=~~(p+.5),s[1]=~~(m*100+.5),s[2]=~~(_*100+.5)),a&&s.length<4&&(s[3]=1),s},BE=function(e){var n=[],a=[],s=-1;return e.split(us).forEach(function(u){var c=u.match(hl)||[];n.push.apply(n,c),a.push(s+=c.length+1)}),n.c=a,n},eM=function(e,n,a){var s="",u=(e+s).match(us),c=n?"hsla(":"rgba(",d=0,p,m,_,g;if(!u)return e;if(u=u.map(function(v){return(v=zE(v,n,1))&&c+(n?v[0]+","+v[1]+"%,"+v[2]+"%,"+v[3]:v.join(","))+")"}),a&&(_=BE(e),p=a.c,p.join(s)!==_.c.join(s)))for(m=e.replace(us,"1").split(hl),g=m.length-1;d<g;d++)s+=m[d]+(~p.indexOf(d)?u.shift()||c+"0,0,0,0)":(_.length?_:u.length?u:a).shift());if(!m)for(m=e.split(us),g=m.length-1;d<g;d++)s+=m[d]+u[d];return s+m[g]},us=(function(){var o="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Fu)o+="|"+e+"\\b";return new RegExp(o+")","gi")})(),pD=/hsl[a]?\(/,HE=function(e){var n=e.join(" "),a;if(us.lastIndex=0,us.test(n))return a=pD.test(n),e[1]=eM(e[1],a),e[0]=eM(e[0],a,BE(e[1])),!0},Ju,Fi=(function(){var o=Date.now,e=500,n=33,a=o(),s=a,u=1e3/240,c=u,d=[],p,m,_,g,v,x,T=function y(S){var E=o()-s,A=S===!0,P,D,U,I;if((E>e||E<0)&&(a+=E-n),s+=E,U=s-a,P=U-c,(P>0||A)&&(I=++g.frame,v=U-g.time*1e3,g.time=U=U/1e3,c+=P+(P>=u?0:u-P),D=1),A||(p=m(y)),D)for(x=0;x<d.length;x++)d[x](U,v,I,S)};return g={time:0,frame:0,tick:function(){T(!0)},deltaRatio:function(S){return v/(1e3/(S||60))},wake:function(){gE&&(!q0&&E_()&&(Oa=q0=window,T_=Oa.document||{},Vi.gsap=Ei,(Oa.gsapVersions||(Oa.gsapVersions=[])).push(Ei.version),vE(Md||Oa.GreenSockGlobals||!Oa.gsap&&Oa||{}),IE.forEach(FE)),_=typeof requestAnimationFrame<"u"&&requestAnimationFrame,p&&g.sleep(),m=_||function(S){return setTimeout(S,c-g.time*1e3+1|0)},Ju=1,T(2))},sleep:function(){(_?cancelAnimationFrame:clearTimeout)(p),Ju=0,m=Ku},lagSmoothing:function(S,E){e=S||1/0,n=Math.min(E||33,e)},fps:function(S){u=1e3/(S||240),c=g.time*1e3+u},add:function(S,E,A){var P=E?function(D,U,I,b){S(D,U,I,b),g.remove(P)}:S;return g.remove(S),d[A?"unshift":"push"](P),Cl(),P},remove:function(S,E){~(E=d.indexOf(S))&&d.splice(E,1)&&x>=E&&x--},_listeners:d},g})(),Cl=function(){return!Ju&&Fi.wake()},It={},mD=/^[\d.\-M][\d.\-,\s]/,_D=/["']/g,gD=function(e){for(var n={},a=e.substr(1,e.length-3).split(":"),s=a[0],u=1,c=a.length,d,p,m;u<c;u++)p=a[u],d=u!==c-1?p.lastIndexOf(","):p.length,m=p.substr(0,d),n[s]=isNaN(m)?m.replace(_D,"").trim():+m,s=p.substr(d+1).trim();return n},vD=function(e){var n=e.indexOf("(")+1,a=e.indexOf(")"),s=e.indexOf("(",n);return e.substring(n,~s&&s<a?e.indexOf(")",a+1):a)},xD=function(e){var n=(e+"").split("("),a=It[n[0]];return a&&n.length>1&&a.config?a.config.apply(null,~e.indexOf("{")?[gD(n[1])]:vD(e).split(",").map(EE)):It._CE&&mD.test(e)?It._CE("",e):a},SD=function(e){return function(n){return 1-e(1-n)}},$s=function(e,n){return e&&(Mn(e)?e:It[e]||xD(e))||n},so=function(e,n,a,s){a===void 0&&(a=function(p){return 1-n(1-p)}),s===void 0&&(s=function(p){return p<.5?n(p*2)/2:1-n((1-p)*2)/2});var u={easeIn:n,easeOut:a,easeInOut:s},c;return Si(e,function(d){It[d]=Vi[d]=u,It[c=d.toLowerCase()]=a;for(var p in u)It[c+(p==="easeIn"?".in":p==="easeOut"?".out":".inOut")]=It[d+"."+p]=u[p]}),u},GE=function(e){return function(n){return n<.5?(1-e(1-n*2))/2:.5+e((n-.5)*2)/2}},Ym=function o(e,n,a){var s=n>=1?n:1,u=(a||(e?.3:.45))/(n<1?n:1),c=u/X0*(Math.asin(1/s)||0),d=function(_){return _===1?1:s*Math.pow(2,-10*_)*XN((_-c)*u)+1},p=e==="out"?d:e==="in"?function(m){return 1-d(1-m)}:GE(d);return u=X0/u,p.config=function(m,_){return o(e,m,_)},p},jm=function o(e,n){n===void 0&&(n=1.70158);var a=function(c){return c?--c*c*((n+1)*c+n)+1:0},s=e==="out"?a:e==="in"?function(u){return 1-a(1-u)}:GE(a);return s.config=function(u){return o(e,u)},s};Si("Linear,Quad,Cubic,Quart,Quint,Strong",function(o,e){var n=e<5?e+1:e;so(o+",Power"+(n-1),e?function(a){return Math.pow(a,n)}:function(a){return a},function(a){return 1-Math.pow(1-a,n)},function(a){return a<.5?Math.pow(a*2,n)/2:1-Math.pow((1-a)*2,n)/2})});It.Linear.easeNone=It.none=It.Linear.easeIn;so("Elastic",Ym("in"),Ym("out"),Ym());(function(o,e){var n=1/e,a=2*n,s=2.5*n,u=function(d){return d<n?o*d*d:d<a?o*Math.pow(d-1.5/e,2)+.75:d<s?o*(d-=2.25/e)*d+.9375:o*Math.pow(d-2.625/e,2)+.984375};so("Bounce",function(c){return 1-u(1-c)},u)})(7.5625,2.75);so("Expo",function(o){return Math.pow(2,10*(o-1))*o+o*o*o*o*o*o*(1-o)});so("Circ",function(o){return-(hE(1-o*o)-1)});so("Sine",function(o){return o===1?1:-kN(o*GN)+1});so("Back",jm("in"),jm("out"),jm());It.SteppedEase=It.steps=Vi.SteppedEase={config:function(e,n){e===void 0&&(e=1);var a=1/e,s=e+(n?0:1),u=n?1:0,c=1-tn;return function(d){return((s*uc(0,c,d)|0)+u)*a}}};ju.ease=It["quad.out"];Si("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(o){return R_+=o+","+o+"Params,"});var VE=function(e,n){this.id=VN++,e._gsap=this,this.target=e,this.harness=n,this.get=n?n.get:yE,this.set=n?n.getSetter:U_},$u=(function(){function o(n){this.vars=n,this._delay=+n.delay||0,(this._repeat=n.repeat===1/0?-2:n.repeat||0)&&(this._rDelay=n.repeatDelay||0,this._yoyo=!!n.yoyo||!!n.yoyoEase),this._ts=1,Rl(this,+n.duration,1,1),this.data=n.data,fn&&(this._ctx=fn,fn.data.push(this)),Ju||Fi.wake()}var e=o.prototype;return e.delay=function(a){return a||a===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+a-this._delay),this._delay=a,this):this._delay},e.duration=function(a){return arguments.length?this.totalDuration(this._repeat>0?a+(a+this._rDelay)*this._repeat:a):this.totalDuration()&&this._dur},e.totalDuration=function(a){return arguments.length?(this._dirty=0,Rl(this,this._repeat<0?a:(a-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(a,s){if(Cl(),!arguments.length)return this._tTime;var u=this._dp;if(u&&u.smoothChildTiming&&this._ts){for(zd(this,a),!u._dp||u.parent||AE(u,this);u&&u.parent;)u.parent._time!==u._start+(u._ts>=0?u._tTime/u._ts:(u.totalDuration()-u._tTime)/-u._ts)&&u.totalTime(u._tTime,!0),u=u.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&a<this._tDur||this._ts<0&&a>0||!this._tDur&&!a)&&za(this._dp,this,this._start-this._delay)}return(this._tTime!==a||!this._dur&&!s||this._initted&&Math.abs(this._zTime)===tn||!this._initted&&this._dur&&a||!a&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=a),ME(this,a,s)),this},e.time=function(a,s){return arguments.length?this.totalTime(Math.min(this.totalDuration(),a+Qy(this))%(this._dur+this._rDelay)||(a?this._dur:0),s):this._time},e.totalProgress=function(a,s){return arguments.length?this.totalTime(this.totalDuration()*a,s):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(a,s){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-a:a)+Qy(this),s):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(a,s){var u=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(a-1)*u,s):this._repeat?Al(this._tTime,u)+1:1},e.timeScale=function(a,s){if(!arguments.length)return this._rts===-tn?0:this._rts;if(this._rts===a)return this;var u=this.parent&&this._ts?bd(this.parent._time,this):this._tTime,c=this._rts<0;this._rts=+a||0,this._ts=this._ps||a===-tn?0:this._rts;var d=this.totalDuration();return(c!==this._rts<0||u>0&&u<d)&&this.totalTime(uc(-Math.abs(this._delay),d,u),s!==!1),Fd(this),eD(this)},e.paused=function(a){if(!arguments.length)return this._ps;if(this._ps!==a)if(this._ps=a,a)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Cl(),this._ts=this._rts;var s=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,u=this.progress()===1&&Math.abs(this._zTime)!==tn,c;if(u)for(this._tTime-=tn,c=this._first;c;){if(!c._dur&&c._zTime<0&&c._ts&&c._start<=s+tn){u=!1;break}c=c._next}this.totalTime(s,u)}return this},e.startTime=function(a){if(arguments.length){this._start=_n(a);var s=this.parent||this._dp;return s&&(s._sort||!this.parent)&&za(s,this,this._start-this._delay),this}return this._start},e.endTime=function(a){return this._start+(xi(a)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(a){var s=this.parent||this._dp;return s?a&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?bd(s.rawTime(a),this):this._tTime:this._tTime},e.revert=function(a){a===void 0&&(a=KN);var s=Jn;return Jn=a,w_(this)&&(this.timeline&&this.timeline.revert(a),this.totalTime(-.01,a.suppressEvents)),this.data!=="nested"&&a.kill!==!1&&this.kill(),Jn=s,this},e.globalTime=function(a){for(var s=this,u=arguments.length?a:s.rawTime();s;)u=s._start+u/(Math.abs(s._ts)||1),s=s._dp;return!this.parent&&this._sat?this._sat.globalTime(a):u},e.repeat=function(a){return arguments.length?(this._repeat=a===1/0?-2:a,Jy(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(a){if(arguments.length){var s=this._time;return this._rDelay=a,Jy(this),s?this.time(s):this}return this._rDelay},e.yoyo=function(a){return arguments.length?(this._yoyo=a,this):this._yoyo},e.seek=function(a,s){return this.totalTime(na(this,a),xi(s))},e.restart=function(a,s){return this.play().totalTime(a?-this._delay:0,xi(s)),this._dur||(this._zTime=-tn),this},e.play=function(a,s){return a!=null&&this.seek(a,s),this.reversed(!1).paused(!1)},e.reverse=function(a,s){return a!=null&&this.seek(a||this.totalDuration(),s),this.reversed(!0).paused(!1)},e.pause=function(a,s){return a!=null&&this.seek(a,s),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(a){return arguments.length?(!!a!==this.reversed()&&this.timeScale(-this._rts||(a?-tn:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-tn,this},e.isActive=function(){var a=this.parent||this._dp,s=this._start,u;return!!(!a||this._ts&&this._initted&&a.isActive()&&(u=a.rawTime(!0))>=s&&u<this.endTime(!0)-tn)},e.eventCallback=function(a,s,u){var c=this.vars;return arguments.length>1?(s?(c[a]=s,u&&(c[a+"Params"]=u),a==="onUpdate"&&(this._onUpdate=s)):delete c[a],this):c[a]},e.then=function(a){var s=this,u=s._prom;return new Promise(function(c){var d=Mn(a)?a:TE,p=function(){var _=s.then;s.then=null,u&&u(),Mn(d)&&(d=d(s))&&(d.then||d===s)&&(s.then=_),c(d),s.then=_};s._initted&&s.totalProgress()===1&&s._ts>=0||!s._tTime&&s._ts<0?p():s._prom=p})},e.kill=function(){Iu(this)},o})();ki($u.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-tn,_prom:0,_ps:!1,_rts:1});var _i=(function(o){dE(e,o);function e(a,s){var u;return a===void 0&&(a={}),u=o.call(this,a)||this,u.labels={},u.smoothChildTiming=!!a.smoothChildTiming,u.autoRemoveChildren=!!a.autoRemoveChildren,u._sort=xi(a.sortChildren),gn&&za(a.parent||gn,dr(u),s),a.reversed&&u.reverse(),a.paused&&u.paused(!0),a.scrollTrigger&&RE(dr(u),a.scrollTrigger),u}var n=e.prototype;return n.to=function(s,u,c){return Vu(0,arguments,this),this},n.from=function(s,u,c){return Vu(1,arguments,this),this},n.fromTo=function(s,u,c,d){return Vu(2,arguments,this),this},n.set=function(s,u,c){return u.duration=0,u.parent=this,Gu(u).repeatDelay||(u.repeat=0),u.immediateRender=!!u.immediateRender,new Dn(s,u,na(this,c),1),this},n.call=function(s,u,c){return za(this,Dn.delayedCall(0,s,u),c)},n.staggerTo=function(s,u,c,d,p,m,_){return c.duration=u,c.stagger=c.stagger||d,c.onComplete=m,c.onCompleteParams=_,c.parent=this,new Dn(s,c,na(this,p)),this},n.staggerFrom=function(s,u,c,d,p,m,_){return c.runBackwards=1,Gu(c).immediateRender=xi(c.immediateRender),this.staggerTo(s,u,c,d,p,m,_)},n.staggerFromTo=function(s,u,c,d,p,m,_,g){return d.startAt=c,Gu(d).immediateRender=xi(d.immediateRender),this.staggerTo(s,u,d,p,m,_,g)},n.render=function(s,u,c){var d=this._time,p=this._dirty?this.totalDuration():this._tDur,m=this._dur,_=s<=0?0:_n(s),g=this._zTime<0!=s<0&&(this._initted||!m),v,x,T,y,S,E,A,P,D,U,I,b;if(this!==gn&&_>p&&s>=0&&(_=p),_!==this._tTime||c||g){if(d!==this._time&&m&&(_+=this._time-d,s+=this._time-d),v=_,D=this._start,P=this._ts,E=!P,g&&(m||(d=this._zTime),(s||!u)&&(this._zTime=s)),this._repeat){if(I=this._yoyo,S=m+this._rDelay,this._repeat<-1&&s<0)return this.totalTime(S*100+s,u,c);if(v=_n(_%S),_===p?(y=this._repeat,v=m):(U=_n(_/S),y=~~U,y&&y===U&&(v=m,y--),v>m&&(v=m)),U=Al(this._tTime,S),!d&&this._tTime&&U!==y&&this._tTime-U*S-this._dur<=0&&(U=y),I&&y&1&&(v=m-v,b=1),y!==U&&!this._lock){var C=I&&U&1,H=C===(I&&y&1);if(y<U&&(C=!C),d=C?0:_%m?m:_,this._lock=1,this.render(d||(b?0:_n(y*S)),u,!m)._lock=0,this._tTime=_,!u&&this.parent&&zi(this,"onRepeat"),this.vars.repeatRefresh&&!b&&(this.invalidate()._lock=1,U=y),d&&d!==this._time||E!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(m=this._dur,p=this._tDur,H&&(this._lock=2,d=C?m:-1e-4,this.render(d,!0),this.vars.repeatRefresh&&!b&&this.invalidate()),this._lock=0,!this._ts&&!E)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(A=aD(this,_n(d),_n(v)),A&&(_-=v-(v=A._start))),this._tTime=_,this._time=v,this._act=!!P,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=s,d=0),!d&&_&&m&&!u&&!U&&(zi(this,"onStart"),this._tTime!==_))return this;if(v>=d&&s>=0)for(x=this._first;x;){if(T=x._next,(x._act||v>=x._start)&&x._ts&&A!==x){if(x.parent!==this)return this.render(s,u,c);if(x.render(x._ts>0?(v-x._start)*x._ts:(x._dirty?x.totalDuration():x._tDur)+(v-x._start)*x._ts,u,c),v!==this._time||!this._ts&&!E){A=0,T&&(_+=this._zTime=-tn);break}}x=T}else{x=this._last;for(var z=s<0?s:v;x;){if(T=x._prev,(x._act||z<=x._end)&&x._ts&&A!==x){if(x.parent!==this)return this.render(s,u,c);if(x.render(x._ts>0?(z-x._start)*x._ts:(x._dirty?x.totalDuration():x._tDur)+(z-x._start)*x._ts,u,c||Jn&&w_(x)),v!==this._time||!this._ts&&!E){A=0,T&&(_+=this._zTime=z?-tn:tn);break}}x=T}}if(A&&!u&&(this.pause(),A.render(v>=d?0:-tn)._zTime=v>=d?1:-1,this._ts))return this._start=D,Fd(this),this.render(s,u,c);this._onUpdate&&!u&&zi(this,"onUpdate",!0),(_===p&&this._tTime>=this.totalDuration()||!_&&d)&&(D===this._start||Math.abs(P)!==Math.abs(this._ts))&&(this._lock||((s||!m)&&(_===p&&this._ts>0||!_&&this._ts<0)&&ps(this,1),!u&&!(s<0&&!d)&&(_||d||!p)&&(zi(this,_===p&&s>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(_<p&&this.timeScale()>0)&&this._prom())))}return this},n.add=function(s,u){var c=this;if(xr(u)||(u=na(this,u,s)),!(s instanceof $u)){if(ii(s))return s.forEach(function(d){return c.add(d,u)}),this;if(kn(s))return this.addLabel(s,u);if(Mn(s))s=Dn.delayedCall(0,s);else return this}return this!==s?za(this,s,u):this},n.getChildren=function(s,u,c,d){s===void 0&&(s=!0),u===void 0&&(u=!0),c===void 0&&(c=!0),d===void 0&&(d=-ra);for(var p=[],m=this._first;m;)m._start>=d&&(m instanceof Dn?u&&p.push(m):(c&&p.push(m),s&&p.push.apply(p,m.getChildren(!0,u,c)))),m=m._next;return p},n.getById=function(s){for(var u=this.getChildren(1,1,1),c=u.length;c--;)if(u[c].vars.id===s)return u[c]},n.remove=function(s){return kn(s)?this.removeLabel(s):Mn(s)?this.killTweensOf(s):(s.parent===this&&Id(this,s),s===this._recent&&(this._recent=this._last),Js(this))},n.totalTime=function(s,u){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=_n(Fi.time-(this._ts>0?s/this._ts:(this.totalDuration()-s)/-this._ts))),o.prototype.totalTime.call(this,s,u),this._forcing=0,this):this._tTime},n.addLabel=function(s,u){return this.labels[s]=na(this,u),this},n.removeLabel=function(s){return delete this.labels[s],this},n.addPause=function(s,u,c){var d=Dn.delayedCall(0,u||Ku,c);return d.data="isPause",this._hasPause=1,za(this,d,na(this,s))},n.removePause=function(s){var u=this._first;for(s=na(this,s);u;)u._start===s&&u.data==="isPause"&&ps(u),u=u._next},n.killTweensOf=function(s,u,c){for(var d=this.getTweensOf(s,c),p=d.length;p--;)rs!==d[p]&&d[p].kill(s,u);return this},n.getTweensOf=function(s,u){for(var c=[],d=sa(s),p=this._first,m=xr(u),_;p;)p instanceof Dn?QN(p._targets,d)&&(m?(!rs||p._initted&&p._ts)&&p.globalTime(0)<=u&&p.globalTime(p.totalDuration())>u:!u||p.isActive())&&c.push(p):(_=p.getTweensOf(d,u)).length&&c.push.apply(c,_),p=p._next;return c},n.tweenTo=function(s,u){u=u||{};var c=this,d=na(c,s),p=u,m=p.startAt,_=p.onStart,g=p.onStartParams,v=p.immediateRender,x,T=Dn.to(c,ki({ease:u.ease||"none",lazy:!1,immediateRender:!1,time:d,overwrite:"auto",duration:u.duration||Math.abs((d-(m&&"time"in m?m.time:c._time))/c.timeScale())||tn,onStart:function(){if(c.pause(),!x){var S=u.duration||Math.abs((d-(m&&"time"in m?m.time:c._time))/c.timeScale());T._dur!==S&&Rl(T,S,0,1).render(T._time,!0,!0),x=1}_&&_.apply(T,g||[])}},u));return v?T.render(0):T},n.tweenFromTo=function(s,u,c){return this.tweenTo(u,ki({startAt:{time:na(this,s)}},c))},n.recent=function(){return this._recent},n.nextLabel=function(s){return s===void 0&&(s=this._time),$y(this,na(this,s))},n.previousLabel=function(s){return s===void 0&&(s=this._time),$y(this,na(this,s),1)},n.currentLabel=function(s){return arguments.length?this.seek(s,!0):this.previousLabel(this._time+tn)},n.shiftChildren=function(s,u,c){c===void 0&&(c=0);var d=this._first,p=this.labels,m;for(s=_n(s);d;)d._start>=c&&(d._start+=s,d._end+=s),d=d._next;if(u)for(m in p)p[m]>=c&&(p[m]+=s);return Js(this)},n.invalidate=function(s){var u=this._first;for(this._lock=0;u;)u.invalidate(s),u=u._next;return o.prototype.invalidate.call(this,s)},n.clear=function(s){s===void 0&&(s=!0);for(var u=this._first,c;u;)c=u._next,this.remove(u),u=c;return this._dp&&(this._time=this._tTime=this._pTime=0),s&&(this.labels={}),Js(this)},n.totalDuration=function(s){var u=0,c=this,d=c._last,p=ra,m,_,g;if(arguments.length)return c.timeScale((c._repeat<0?c.duration():c.totalDuration())/(c.reversed()?-s:s));if(c._dirty){for(g=c.parent;d;)m=d._prev,d._dirty&&d.totalDuration(),_=d._start,_>p&&c._sort&&d._ts&&!c._lock?(c._lock=1,za(c,d,_-d._delay,1)._lock=0):p=_,_<0&&d._ts&&(u-=_,(!g&&!c._dp||g&&g.smoothChildTiming)&&(c._start+=_n(_/c._ts),c._time-=_,c._tTime-=_),c.shiftChildren(-_,!1,-1/0),p=0),d._end>u&&d._ts&&(u=d._end),d=m;Rl(c,c===gn&&c._time>u?c._time:u,1,1),c._dirty=0}return c._tDur},e.updateRoot=function(s){if(gn._ts&&(ME(gn,bd(s,gn)),SE=Fi.frame),Fi.frame>=Zy){Zy+=Gi.autoSleep||120;var u=gn._first;if((!u||!u._ts)&&Gi.autoSleep&&Fi._listeners.length<2){for(;u&&!u._ts;)u=u._next;u||Fi.sleep()}}},e})($u);ki(_i.prototype,{_lock:0,_hasPause:0,_forcing:0});var yD=function(e,n,a,s,u,c,d){var p=new yi(this._pt,e,n,0,1,YE,null,u),m=0,_=0,g,v,x,T,y,S,E,A;for(p.b=a,p.e=s,a+="",s+="",(E=~s.indexOf("random("))&&(s=Qu(s)),c&&(A=[a,s],c(A,e,n),a=A[0],s=A[1]),v=a.match(Xm)||[];g=Xm.exec(s);)T=g[0],y=s.substring(m,g.index),x?x=(x+1)%5:y.substr(-5)==="rgba("&&(x=1),T!==v[_++]&&(S=parseFloat(v[_-1])||0,p._pt={_next:p._pt,p:y||_===1?y:",",s:S,c:T.charAt(1)==="="?gl(S,T)-S:parseFloat(T)-S,m:x&&x<4?Math.round:0},m=Xm.lastIndex);return p.c=m<s.length?s.substring(m,s.length):"",p.fp=d,(_E.test(s)||E)&&(p.e=0),this._pt=p,p},N_=function(e,n,a,s,u,c,d,p,m,_){Mn(s)&&(s=s(u||0,e,c));var g=e[n],v=a!=="get"?a:Mn(g)?m?e[n.indexOf("set")||!Mn(e["get"+n.substr(3)])?n:"get"+n.substr(3)](m):e[n]():g,x=Mn(g)?m?AD:qE:L_,T;if(kn(s)&&(~s.indexOf("random(")&&(s=Qu(s)),s.charAt(1)==="="&&(T=gl(v,s)+(ni(v)||0),(T||T===0)&&(s=T))),!_||v!==s||Q0)return!isNaN(v*s)&&s!==""?(T=new yi(this._pt,e,n,+v||0,s-(v||0),typeof g=="boolean"?CD:WE,0,x),m&&(T.fp=m),d&&T.modifier(d,this,e),this._pt=T):(!g&&!(n in e)&&b_(n,s),yD.call(this,e,n,v,s,x,p||Gi.stringFilter,m))},MD=function(e,n,a,s,u){if(Mn(e)&&(e=ku(e,u,n,a,s)),!qa(e)||e.style&&e.nodeType||ii(e)||pE(e))return kn(e)?ku(e,u,n,a,s):e;var c={},d;for(d in e)c[d]=ku(e[d],u,n,a,s);return c},kE=function(e,n,a,s,u,c){var d,p,m,_;if(Ii[e]&&(d=new Ii[e]).init(u,d.rawVars?n[e]:MD(n[e],s,u,c,a),a,s,c)!==!1&&(a._pt=p=new yi(a._pt,u,e,0,1,d.render,d,0,d.priority),a!==pl))for(m=a._ptLookup[a._targets.indexOf(u)],_=d._props.length;_--;)m[d._props[_]]=p;return d},rs,Q0,D_=function o(e,n,a){var s=e.vars,u=s.ease,c=s.startAt,d=s.immediateRender,p=s.lazy,m=s.onUpdate,_=s.runBackwards,g=s.yoyoEase,v=s.keyframes,x=s.autoRevert,T=e._dur,y=e._startAt,S=e._targets,E=e.parent,A=E&&E.data==="nested"?E.vars.targets:S,P=e._overwrite==="auto"&&!y_,D=e.timeline,U=s.easeReverse||g,I,b,C,H,z,Y,Q,re,G,ee,k,X,le;if(D&&(!v||!u)&&(u="none"),e._ease=$s(u,ju.ease),e._rEase=U&&($s(U)||e._ease),e._from=!D&&!!s.runBackwards,e._from&&(e.ratio=1),!D||v&&!s.stagger){if(re=S[0]?Qs(S[0]).harness:0,X=re&&s[re.prop],I=Td(s,A_),y&&(y._zTime<0&&y.progress(1),n<0&&_&&d&&!x?y.render(-1,!0):y.revert(_&&T?fd:ZN),y._lazy=0),c){if(ps(e._startAt=Dn.set(S,ki({data:"isStart",overwrite:!1,parent:E,immediateRender:!0,lazy:!y&&xi(p),startAt:null,delay:0,onUpdate:m&&function(){return zi(e,"onUpdate")},stagger:0},c))),e._startAt._dp=0,e._startAt._sat=e,n<0&&(Jn||!d&&!x)&&e._startAt.revert(fd),d&&T&&n<=0&&a<=0){n&&(e._zTime=n);return}}else if(_&&T&&!y){if(n&&(d=!1),C=ki({overwrite:!1,data:"isFromStart",lazy:d&&!y&&xi(p),immediateRender:d,stagger:0,parent:E},I),X&&(C[re.prop]=X),ps(e._startAt=Dn.set(S,C)),e._startAt._dp=0,e._startAt._sat=e,n<0&&(Jn?e._startAt.revert(fd):e._startAt.render(-1,!0)),e._zTime=n,!d)o(e._startAt,tn,tn);else if(!n)return}for(e._pt=e._ptCache=0,p=T&&xi(p)||p&&!T,b=0;b<S.length;b++){if(z=S[b],Q=z._gsap||C_(S)[b]._gsap,e._ptLookup[b]=ee={},W0[Q.id]&&ls.length&&Ed(),k=A===S?b:A.indexOf(z),re&&(G=new re).init(z,X||I,e,k,A)!==!1&&(e._pt=H=new yi(e._pt,z,G.name,0,1,G.render,G,0,G.priority),G._props.forEach(function(te){ee[te]=H}),G.priority&&(Y=1)),!re||X)for(C in I)Ii[C]&&(G=kE(C,I,e,k,z,A))?G.priority&&(Y=1):ee[C]=H=N_.call(e,z,C,"get",I[C],k,A,0,s.stringFilter);e._op&&e._op[b]&&e.kill(z,e._op[b]),P&&e._pt&&(rs=e,gn.killTweensOf(z,ee,e.globalTime(n)),le=!e.parent,rs=0),e._pt&&p&&(W0[Q.id]=1)}Y&&jE(e),e._onInit&&e._onInit(e)}e._onUpdate=m,e._initted=(!e._op||e._pt)&&!le,v&&n<=0&&D.render(ra,!0,!0)},ED=function(e,n,a,s,u,c,d,p){var m=(e._pt&&e._ptCache||(e._ptCache={}))[n],_,g,v,x;if(!m)for(m=e._ptCache[n]=[],v=e._ptLookup,x=e._targets.length;x--;){if(_=v[x][n],_&&_.d&&_.d._pt)for(_=_.d._pt;_&&_.p!==n&&_.fp!==n;)_=_._next;if(!_)return Q0=1,e.vars[n]="+=0",D_(e,d),Q0=0,p?Zu(n+" not eligible for reset. Try splitting into individual properties"):1;m.push(_)}for(x=m.length;x--;)g=m[x],_=g._pt||g,_.s=(s||s===0)&&!u?s:_.s+(s||0)+c*_.c,_.c=a-_.s,g.e&&(g.e=Tn(a)+ni(g.e)),g.b&&(g.b=_.s+ni(g.b))},TD=function(e,n){var a=e[0]?Qs(e[0]).harness:0,s=a&&a.aliases,u,c,d,p;if(!s)return n;u=bl({},n);for(c in s)if(c in u)for(p=s[c].split(","),d=p.length;d--;)u[p[d]]=u[c];return u},bD=function(e,n,a,s){var u=n.ease||s||"power1.inOut",c,d;if(ii(n))d=a[e]||(a[e]=[]),n.forEach(function(p,m){return d.push({t:m/(n.length-1)*100,v:p,e:u})});else for(c in n)d=a[c]||(a[c]=[]),c==="ease"||d.push({t:parseFloat(e),v:n[c],e:u})},ku=function(e,n,a,s,u){return Mn(e)?e.call(n,a,s,u):kn(e)&&~e.indexOf("random(")?Qu(e):e},Rd=R_+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",XE={};Si(Rd+",id,stagger,delay,duration,paused,scrollTrigger",function(o){return XE[o]=1});Rd=Rd.split(",");var Dn=(function(o){dE(e,o);function e(a,s,u,c){var d;typeof s=="number"&&(u.duration=s,s=u,u=null),d=o.call(this,c?s:Gu(s))||this;var p=d.vars,m=p.duration,_=p.delay,g=p.immediateRender,v=p.stagger,x=p.overwrite,T=p.keyframes,y=p.defaults,S=p.scrollTrigger,E=s.parent||gn,A=(ii(a)||pE(a)?xr(a[0]):"length"in s)?[a]:sa(a),P,D,U,I,b,C,H,z;if(d._targets=A.length?C_(A):Zu("GSAP target "+a+" not found. https://gsap.com",!Gi.nullTargetWarn)||[],d._ptLookup=[],d._overwrite=x,T||v||nd(m)||nd(_)){s=d.vars;var Y=s.easeReverse||s.yoyoEase;if(P=d.timeline=new _i({data:"nested",defaults:y||{},targets:E&&E.data==="nested"?E.vars.targets:A}),P.kill(),P.parent=P._dp=dr(d),P._start=0,v||nd(m)||nd(_)){if(I=A.length,H=v&&DE(v),qa(v))for(b in v)~Rd.indexOf(b)&&(z||(z={}),z[b]=v[b]);for(D=0;D<I;D++)U=Td(s,XE),U.stagger=0,Y&&(U.easeReverse=Y),z&&bl(U,z),C=A[D],U.duration=+ku(m,dr(d),D,C,A),U.delay=(+ku(_,dr(d),D,C,A)||0)-d._delay,!v&&I===1&&U.delay&&(d._delay=_=U.delay,d._start+=_,U.delay=0),P.to(C,U,H?H(D,C,A):0),P._ease=It.none;P.duration()?m=_=0:d.timeline=0}else if(T){Gu(ki(P.vars.defaults,{ease:"none"})),P._ease=$s(T.ease||s.ease||"none");var Q=0,re,G,ee;if(ii(T))T.forEach(function(k){return P.to(A,k,">")}),P.duration();else{U={};for(b in T)b==="ease"||b==="easeEach"||bD(b,T[b],U,T.easeEach);for(b in U)for(re=U[b].sort(function(k,X){return k.t-X.t}),Q=0,D=0;D<re.length;D++)G=re[D],ee={ease:G.e,duration:(G.t-(D?re[D-1].t:0))/100*m},ee[b]=G.v,P.to(A,ee,Q),Q+=ee.duration;P.duration()<m&&P.to({},{duration:m-P.duration()})}}m||d.duration(m=P.duration())}else d.timeline=0;return x===!0&&!y_&&(rs=dr(d),gn.killTweensOf(A),rs=0),za(E,dr(d),u),s.reversed&&d.reverse(),s.paused&&d.paused(!0),(g||!m&&!T&&d._start===_n(E._time)&&xi(g)&&tD(dr(d))&&E.data!=="nested")&&(d._tTime=-tn,d.render(Math.max(0,-_)||0)),S&&RE(dr(d),S),d}var n=e.prototype;return n.render=function(s,u,c){var d=this._time,p=this._tDur,m=this._dur,_=s<0,g=s>p-tn&&!_?p:s<tn?0:s,v,x,T,y,S,E,A,P;if(!m)iD(this,s,u,c);else if(g!==this._tTime||!s||c||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==_||this._lazy){if(v=g,P=this.timeline,this._repeat){if(y=m+this._rDelay,this._repeat<-1&&_)return this.totalTime(y*100+s,u,c);if(v=_n(g%y),g===p?(T=this._repeat,v=m):(S=_n(g/y),T=~~S,T&&T===S?(v=m,T--):v>m&&(v=m)),E=this._yoyo&&T&1,E&&(v=m-v),S=Al(this._tTime,y),v===d&&!c&&this._initted&&T===S)return this._tTime=g,this;T!==S&&this.vars.repeatRefresh&&!E&&!this._lock&&v!==y&&this._initted&&(this._lock=c=1,this.render(_n(y*T),!0).invalidate()._lock=0)}if(!this._initted){if(CE(this,_?s:v,c,u,g))return this._tTime=0,this;if(d!==this._time&&!(c&&this.vars.repeatRefresh&&T!==S))return this;if(m!==this._dur)return this.render(s,u,c)}if(this._rEase){var D=v<d;if(D!==this._inv){var U=D?d:m-d;this._inv=D,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=d,this._invRecip=U?(D?-1:1)/U:0,this._invScale=D?-this.ratio:1-this.ratio,this._invEase=D?this._rEase:this._ease}this.ratio=A=this._invRatio+this._invScale*this._invEase((v-this._invTime)*this._invRecip)}else this.ratio=A=this._ease(v/m);if(this._from&&(this.ratio=A=1-A),this._tTime=g,this._time=v,!this._act&&this._ts&&(this._act=1,this._lazy=0),!d&&g&&!u&&!S&&(zi(this,"onStart"),this._tTime!==g))return this;for(x=this._pt;x;)x.r(A,x.d),x=x._next;P&&P.render(s<0?s:P._dur*P._ease(v/this._dur),u,c)||this._startAt&&(this._zTime=s),this._onUpdate&&!u&&(_&&Y0(this,s,u,c),zi(this,"onUpdate")),this._repeat&&T!==S&&this.vars.onRepeat&&!u&&this.parent&&zi(this,"onRepeat"),(g===this._tDur||!g)&&this._tTime===g&&(_&&!this._onUpdate&&Y0(this,s,!0,!0),(s||!m)&&(g===this._tDur&&this._ts>0||!g&&this._ts<0)&&ps(this,1),!u&&!(_&&!d)&&(g||d||E)&&(zi(this,g===p?"onComplete":"onReverseComplete",!0),this._prom&&!(g<p&&this.timeScale()>0)&&this._prom()))}return this},n.targets=function(){return this._targets},n.invalidate=function(s){return(!s||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(s),o.prototype.invalidate.call(this,s)},n.resetTo=function(s,u,c,d,p){Ju||Fi.wake(),this._ts||this.play();var m=Math.min(this._dur,(this._dp._time-this._start)*this._ts),_;return this._initted||D_(this,m),_=this._ease(m/this._dur),ED(this,s,u,c,d,_,m,p)?this.resetTo(s,u,c,d,1):(zd(this,0),this.parent||bE(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},n.kill=function(s,u){if(u===void 0&&(u="all"),!s&&(!u||u==="all"))return this._lazy=this._pt=0,this.parent?Iu(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Jn),this;if(this.timeline){var c=this.timeline.totalDuration();return this.timeline.killTweensOf(s,u,rs&&rs.vars.overwrite!==!0)._first||Iu(this),this.parent&&c!==this.timeline.totalDuration()&&Rl(this,this._dur*this.timeline._tDur/c,0,1),this}var d=this._targets,p=s?sa(s):d,m=this._ptLookup,_=this._pt,g,v,x,T,y,S,E;if((!u||u==="all")&&$N(d,p))return u==="all"&&(this._pt=0),Iu(this);for(g=this._op=this._op||[],u!=="all"&&(kn(u)&&(y={},Si(u,function(A){return y[A]=1}),u=y),u=TD(d,u)),E=d.length;E--;)if(~p.indexOf(d[E])){v=m[E],u==="all"?(g[E]=u,T=v,x={}):(x=g[E]=g[E]||{},T=u);for(y in T)S=v&&v[y],S&&((!("kill"in S.d)||S.d.kill(y)===!0)&&Id(this,S,"_pt"),delete v[y]),x!=="all"&&(x[y]=1)}return this._initted&&!this._pt&&_&&Iu(this),this},e.to=function(s,u){return new e(s,u,arguments[2])},e.from=function(s,u){return Vu(1,arguments)},e.delayedCall=function(s,u,c,d){return new e(u,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:s,onComplete:u,onReverseComplete:u,onCompleteParams:c,onReverseCompleteParams:c,callbackScope:d})},e.fromTo=function(s,u,c){return Vu(2,arguments)},e.set=function(s,u){return u.duration=0,u.repeatDelay||(u.repeat=0),new e(s,u)},e.killTweensOf=function(s,u,c){return gn.killTweensOf(s,u,c)},e})($u);ki(Dn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Si("staggerTo,staggerFrom,staggerFromTo",function(o){Dn[o]=function(){var e=new _i,n=j0.call(arguments,0);return n.splice(o==="staggerFromTo"?5:4,0,0),e[o].apply(e,n)}});var L_=function(e,n,a){return e[n]=a},qE=function(e,n,a){return e[n](a)},AD=function(e,n,a,s){return e[n](s.fp,a)},RD=function(e,n,a){return e.setAttribute(n,a)},U_=function(e,n){return Mn(e[n])?qE:M_(e[n])&&e.setAttribute?RD:L_},WE=function(e,n){return n.set(n.t,n.p,Math.round((n.s+n.c*e)*1e6)/1e6,n)},CD=function(e,n){return n.set(n.t,n.p,!!(n.s+n.c*e),n)},YE=function(e,n){var a=n._pt,s="";if(!e&&n.b)s=n.b;else if(e===1&&n.e)s=n.e;else{for(;a;)s=a.p+(a.m?a.m(a.s+a.c*e):Math.round((a.s+a.c*e)*1e4)/1e4)+s,a=a._next;s+=n.c}n.set(n.t,n.p,s,n)},O_=function(e,n){for(var a=n._pt;a;)a.r(e,a.d),a=a._next},wD=function(e,n,a,s){for(var u=this._pt,c;u;)c=u._next,u.p===s&&u.modifier(e,n,a),u=c},ND=function(e){for(var n=this._pt,a,s;n;)s=n._next,n.p===e&&!n.op||n.op===e?Id(this,n,"_pt"):n.dep||(a=1),n=s;return!a},DD=function(e,n,a,s){s.mSet(e,n,s.m.call(s.tween,a,s.mt),s)},jE=function(e){for(var n=e._pt,a,s,u,c;n;){for(a=n._next,s=u;s&&s.pr>n.pr;)s=s._next;(n._prev=s?s._prev:c)?n._prev._next=n:u=n,(n._next=s)?s._prev=n:c=n,n=a}e._pt=u},yi=(function(){function o(n,a,s,u,c,d,p,m,_){this.t=a,this.s=u,this.c=c,this.p=s,this.r=d||WE,this.d=p||this,this.set=m||L_,this.pr=_||0,this._next=n,n&&(n._prev=this)}var e=o.prototype;return e.modifier=function(a,s,u){this.mSet=this.mSet||this.set,this.set=DD,this.m=a,this.mt=u,this.tween=s},o})();Si(R_+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(o){return A_[o]=1});Vi.TweenMax=Vi.TweenLite=Dn;Vi.TimelineLite=Vi.TimelineMax=_i;gn=new _i({sortChildren:!1,defaults:ju,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Gi.stringFilter=HE;var eo=[],hd={},LD=[],tM=0,UD=0,Zm=function(e){return(hd[e]||LD).map(function(n){return n()})},ec=function(){var e=Date.now(),n=[];e-tM>2&&(Zm("matchMediaInit"),eo.forEach(function(a){var s=a.queries,u=a.conditions,c,d,p,m;for(d in s)c=Oa.matchMedia(s[d]).matches,c&&(p=1),c!==u[d]&&(u[d]=c,m=1);m&&(a.revert(),p&&n.push(a))}),Zm("matchMediaRevert"),n.forEach(function(a){return a.onMatch(a,function(s){return a.add(null,s)})}),tM=e,Zm("matchMedia"))},ZE=(function(){function o(n,a){this.selector=a&&Z0(a),this.data=[],this._r=[],this.isReverted=!1,this.id=UD++,n&&this.add(n)}var e=o.prototype;return e.add=function(a,s,u){Mn(a)&&(u=s,s=a,a=Mn);var c=this,d=function(){var m=fn,_=c.selector,g;return m&&m!==c&&m.data.push(c),u&&(c.selector=Z0(u)),fn=c,g=s.apply(c,arguments),Mn(g)&&c._r.push(g),fn=m,c.selector=_,c.isReverted=!1,g};return c.last=d,a===Mn?d(c,function(p){return c.add(null,p)}):a?c[a]=d:d},e.ignore=function(a){var s=fn;fn=null,a(this),fn=s},e.getTweens=function(){var a=[];return this.data.forEach(function(s){return s instanceof o?a.push.apply(a,s.getTweens()):s instanceof Dn&&!(s.parent&&s.parent.data==="nested")&&a.push(s)}),a},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(a,s){var u=this;if(a?(function(){for(var d=u.getTweens(),p=u.data.length,m;p--;)m=u.data[p],m.data==="isFlip"&&(m.revert(),m.getChildren(!0,!0,!1).forEach(function(_){return d.splice(d.indexOf(_),1)}));for(d.map(function(_){return{g:_._dur||_._delay||_._sat&&!_._sat.vars.immediateRender?_.globalTime(0):-1/0,t:_}}).sort(function(_,g){return g.g-_.g||-1/0}).forEach(function(_){return _.t.revert(a)}),p=u.data.length;p--;)m=u.data[p],m instanceof _i?m.data!=="nested"&&(m.scrollTrigger&&m.scrollTrigger.revert(),m.kill()):!(m instanceof Dn)&&m.revert&&m.revert(a);u._r.forEach(function(_){return _(a,u)}),u.isReverted=!0})():this.data.forEach(function(d){return d.kill&&d.kill()}),this.clear(),s){for(var c=eo.length;c--;)eo[c].id===this.id&&eo.splice(c,1);this._mqs&&this._mqs.forEach(function(d){return d.removeListener?d.removeListener(ec):d.removeEventListener("change",ec)}),this._mqs=null}},e.revert=function(a){this.kill(a||{})},o})(),OD=(function(){function o(n){this.contexts=[],this.scope=n,fn&&fn.data.push(this)}var e=o.prototype;return e.add=function(a,s,u){qa(a)||(a={matches:a});var c=new ZE(0,u||this.scope),d=c.conditions={},p,m,_;fn&&!c.selector&&(c.selector=fn.selector),this.contexts.push(c),s=c.add("onMatch",s),c.queries=a;for(m in a)m==="all"?_=1:(p=Oa.matchMedia(a[m]),p&&(eo.indexOf(c)<0&&eo.push(c),(d[m]=p.matches)&&(_=1),p.addListener?p.addListener(ec):p.addEventListener("change",ec),(c._mqs||(c._mqs=[])).push(p)));return _&&s(c,function(g){return c.add(null,g)}),this},e.revert=function(a){this.kill(a||{})},e.kill=function(a){this.contexts.forEach(function(s){return s.kill(a,!0)})},o})(),Cd={registerPlugin:function(){for(var e=arguments.length,n=new Array(e),a=0;a<e;a++)n[a]=arguments[a];n.forEach(function(s){return FE(s)})},timeline:function(e){return new _i(e)},getTweensOf:function(e,n){return gn.getTweensOf(e,n)},getProperty:function(e,n,a,s){kn(e)&&(e=sa(e)[0]);var u=Qs(e||{}).get,c=a?TE:EE;return a==="native"&&(a=""),e&&(n?c((Ii[n]&&Ii[n].get||u)(e,n,a,s)):function(d,p,m){return c((Ii[d]&&Ii[d].get||u)(e,d,p,m))})},quickSetter:function(e,n,a){if(e=sa(e),e.length>1){var s=e.map(function(_){return Ei.quickSetter(_,n,a)}),u=s.length;return function(_){for(var g=u;g--;)s[g](_)}}e=e[0]||{};var c=Ii[n],d=Qs(e),p=d.harness&&(d.harness.aliases||{})[n]||n,m=c?function(_){var g=new c;pl._pt=0,g.init(e,a?_+a:_,pl,0,[e]),g.render(1,g),pl._pt&&O_(1,pl)}:d.set(e,p);return c?m:function(_){return m(e,p,a?_+a:_,d,1)}},quickTo:function(e,n,a){var s,u=Ei.to(e,ki((s={},s[n]="+=0.1",s.paused=!0,s.stagger=0,s),a||{})),c=function(p,m,_){return u.resetTo(n,p,m,_)};return c.tween=u,c},isTweening:function(e){return gn.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=$s(e.ease,ju.ease)),Ky(ju,e||{})},config:function(e){return Ky(Gi,e||{})},registerEffect:function(e){var n=e.name,a=e.effect,s=e.plugins,u=e.defaults,c=e.extendTimeline;(s||"").split(",").forEach(function(d){return d&&!Ii[d]&&!Vi[d]&&Zu(n+" effect requires "+d+" plugin.")}),qm[n]=function(d,p,m){return a(sa(d),ki(p||{},u),m)},c&&(_i.prototype[n]=function(d,p,m){return this.add(qm[n](d,qa(p)?p:(m=p)&&{},this),m)})},registerEase:function(e,n){It[e]=$s(n)},parseEase:function(e,n){return arguments.length?$s(e,n):It},getById:function(e){return gn.getById(e)},exportRoot:function(e,n){e===void 0&&(e={});var a=new _i(e),s,u;for(a.smoothChildTiming=xi(e.smoothChildTiming),gn.remove(a),a._dp=0,a._time=a._tTime=gn._time,s=gn._first;s;)u=s._next,(n||!(!s._dur&&s instanceof Dn&&s.vars.onComplete===s._targets[0]))&&za(a,s,s._start-s._delay),s=u;return za(gn,a,0),a},context:function(e,n){return e?new ZE(e,n):fn},matchMedia:function(e){return new OD(e)},matchMediaRefresh:function(){return eo.forEach(function(e){var n=e.conditions,a,s;for(s in n)n[s]&&(n[s]=!1,a=1);a&&e.revert()})||ec()},addEventListener:function(e,n){var a=hd[e]||(hd[e]=[]);~a.indexOf(n)||a.push(n)},removeEventListener:function(e,n){var a=hd[e],s=a&&a.indexOf(n);s>=0&&a.splice(s,1)},utils:{wrap:fD,wrapYoyo:dD,distribute:DE,random:UE,snap:LE,normalize:cD,getUnit:ni,clamp:sD,splitColor:zE,toArray:sa,selector:Z0,mapRange:PE,pipe:lD,unitize:uD,interpolate:hD,shuffle:NE},install:vE,effects:qm,ticker:Fi,updateRoot:_i.updateRoot,plugins:Ii,globalTimeline:gn,core:{PropTween:yi,globals:xE,Tween:Dn,Timeline:_i,Animation:$u,getCache:Qs,_removeLinkedListItem:Id,reverting:function(){return Jn},context:function(e){return e&&fn&&(fn.data.push(e),e._ctx=fn),fn},suppressOverwrites:function(e){return y_=e}}};Si("to,from,fromTo,delayedCall,set,killTweensOf",function(o){return Cd[o]=Dn[o]});Fi.add(_i.updateRoot);pl=Cd.to({},{duration:0});var PD=function(e,n){for(var a=e._pt;a&&a.p!==n&&a.op!==n&&a.fp!==n;)a=a._next;return a},ID=function(e,n){var a=e._targets,s,u,c;for(s in n)for(u=a.length;u--;)c=e._ptLookup[u][s],c&&(c=c.d)&&(c._pt&&(c=PD(c,s)),c&&c.modifier&&c.modifier(n[s],e,a[u],s))},Km=function(e,n){return{name:e,headless:1,rawVars:1,init:function(s,u,c){c._onInit=function(d){var p,m;if(kn(u)&&(p={},Si(u,function(_){return p[_]=1}),u=p),n){p={};for(m in u)p[m]=n(u[m]);u=p}ID(d,u)}}}},Ei=Cd.registerPlugin({name:"attr",init:function(e,n,a,s,u){var c,d,p;this.tween=a;for(c in n)p=e.getAttribute(c)||"",d=this.add(e,"setAttribute",(p||0)+"",n[c],s,u,0,0,c),d.op=c,d.b=p,this._props.push(c)},render:function(e,n){for(var a=n._pt;a;)Jn?a.set(a.t,a.p,a.b,a):a.r(e,a.d),a=a._next}},{name:"endArray",headless:1,init:function(e,n){for(var a=n.length;a--;)this.add(e,a,e[a]||0,n[a],0,0,0,0,0,1)}},Km("roundProps",K0),Km("modifiers"),Km("snap",LE))||Cd;Dn.version=_i.version=Ei.version="3.15.1";gE=1;E_()&&Cl();It.Power0;It.Power1;It.Power2;It.Power3;It.Power4;It.Linear;It.Quad;It.Cubic;It.Quart;It.Quint;It.Strong;It.Elastic;It.Back;It.SteppedEase;It.Bounce;It.Sine;It.Expo;It.Circ;var nM,ss,vl,P_,js,iM,I_,FD=function(){return typeof window<"u"},Sr={},Ws=180/Math.PI,xl=Math.PI/180,cl=Math.atan2,aM=1e8,F_=/([A-Z])/g,zD=/(left|right|width|margin|padding|x)/i,BD=/[\s,\(]\S/,Ga={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},J0=function(e,n){return n.set(n.t,n.p,Math.round((n.s+n.c*e)*1e4)/1e4+n.u,n)},HD=function(e,n){return n.set(n.t,n.p,e===1?n.e:Math.round((n.s+n.c*e)*1e4)/1e4+n.u,n)},GD=function(e,n){return n.set(n.t,n.p,e?Math.round((n.s+n.c*e)*1e4)/1e4+n.u:n.b,n)},VD=function(e,n){return n.set(n.t,n.p,e===1?n.e:e?Math.round((n.s+n.c*e)*1e4)/1e4+n.u:n.b,n)},kD=function(e,n){var a=n.s+n.c*e;n.set(n.t,n.p,~~(a+(a<0?-.5:.5))+n.u,n)},KE=function(e,n){return n.set(n.t,n.p,e?n.e:n.b,n)},QE=function(e,n){return n.set(n.t,n.p,e!==1?n.b:n.e,n)},XD=function(e,n,a){return e.style[n]=a},qD=function(e,n,a){return e.style.setProperty(n,a)},WD=function(e,n,a){return e._gsap[n]=a},YD=function(e,n,a){return e._gsap.scaleX=e._gsap.scaleY=a},jD=function(e,n,a,s,u){var c=e._gsap;c.scaleX=c.scaleY=a,c.renderTransform(u,c)},ZD=function(e,n,a,s,u){var c=e._gsap;c[n]=a,c.renderTransform(u,c)},vn="transform",Mi=vn+"Origin",KD=function o(e,n){var a=this,s=this.target,u=s.style,c=s._gsap;if(e in Sr&&u){if(this.tfm=this.tfm||{},e!=="transform")e=Ga[e]||e,~e.indexOf(",")?e.split(",").forEach(function(d){return a.tfm[d]=hr(s,d)}):this.tfm[e]=c.x?c[e]:hr(s,e),e===Mi&&(this.tfm.zOrigin=c.zOrigin);else return Ga.transform.split(",").forEach(function(d){return o.call(a,d,n)});if(this.props.indexOf(vn)>=0)return;c.svg&&(this.svgo=s.getAttribute("data-svg-origin"),this.props.push(Mi,n,"")),e=vn}(u||n)&&this.props.push(e,n,u[e])},JE=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},QD=function(){var e=this.props,n=this.target,a=n.style,s=n._gsap,u,c;for(u=0;u<e.length;u+=3)e[u+1]?e[u+1]===2?n[e[u]](e[u+2]):n[e[u]]=e[u+2]:e[u+2]?a[e[u]]=e[u+2]:a.removeProperty(e[u].substr(0,2)==="--"?e[u]:e[u].replace(F_,"-$1").toLowerCase());if(this.tfm){for(c in this.tfm)s[c]=this.tfm[c];s.svg&&(s.renderTransform(),n.setAttribute("data-svg-origin",this.svgo||"")),u=I_(),(!u||!u.isStart)&&!a[vn]&&(JE(a),s.zOrigin&&a[Mi]&&(a[Mi]+=" "+s.zOrigin+"px",s.zOrigin=0,s.renderTransform()),s.uncache=1)}},$E=function(e,n){var a={target:e,props:[],revert:QD,save:KD};return e._gsap||Ei.core.getCache(e),n&&e.style&&e.nodeType&&n.split(",").forEach(function(s){return a.save(s)}),a},eT,$0=function(e,n){var a=ss.createElementNS?ss.createElementNS((n||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):ss.createElement(e);return a&&a.style?a:ss.createElement(e)},Bi=function o(e,n,a){var s=getComputedStyle(e);return s[n]||s.getPropertyValue(n.replace(F_,"-$1").toLowerCase())||s.getPropertyValue(n)||!a&&o(e,wl(n)||n,1)||""},rM="O,Moz,ms,Ms,Webkit".split(","),wl=function(e,n,a){var s=n||js,u=s.style,c=5;if(e in u&&!a)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);c--&&!(rM[c]+e in u););return c<0?null:(c===3?"ms":c>=0?rM[c]:"")+e},e_=function(){FD()&&window.document&&(nM=window,ss=nM.document,vl=ss.documentElement,js=$0("div")||{style:{}},$0("div"),vn=wl(vn),Mi=vn+"Origin",js.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",eT=!!wl("perspective"),I_=Ei.core.reverting,P_=1)},sM=function(e){var n=e.ownerSVGElement,a=$0("svg",n&&n.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),s=e.cloneNode(!0),u;s.style.display="block",a.appendChild(s),vl.appendChild(a);try{u=s.getBBox()}catch{}return a.removeChild(s),vl.removeChild(a),u},oM=function(e,n){for(var a=n.length;a--;)if(e.hasAttribute(n[a]))return e.getAttribute(n[a])},tT=function(e){var n,a;try{n=e.getBBox()}catch{n=sM(e),a=1}return n&&(n.width||n.height)||a||(n=sM(e)),n&&!n.width&&!n.x&&!n.y?{x:+oM(e,["x","cx","x1"])||0,y:+oM(e,["y","cy","y1"])||0,width:0,height:0}:n},nT=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&tT(e))},ms=function(e,n){if(n){var a=e.style,s;n in Sr&&n!==Mi&&(n=vn),a.removeProperty?(s=n.substr(0,2),(s==="ms"||n.substr(0,6)==="webkit")&&(n="-"+n),a.removeProperty(s==="--"?n:n.replace(F_,"-$1").toLowerCase())):a.removeAttribute(n)}},os=function(e,n,a,s,u,c){var d=new yi(e._pt,n,a,0,1,c?QE:KE);return e._pt=d,d.b=s,d.e=u,e._props.push(a),d},lM={deg:1,rad:1,turn:1},JD={grid:1,flex:1},_s=function o(e,n,a,s){var u=parseFloat(a)||0,c=(a+"").trim().substr((u+"").length)||"px",d=js.style,p=zD.test(n),m=e.tagName.toLowerCase()==="svg",_=(m?"client":"offset")+(p?"Width":"Height"),g=100,v=s==="px",x=s==="%",T,y,S,E;if(s===c||!u||lM[s]||lM[c])return u;if(c!=="px"&&!v&&(u=o(e,n,a,"px")),E=e.getCTM&&nT(e),(x||c==="%")&&(Sr[n]||~n.indexOf("adius")))return T=E?e.getBBox()[p?"width":"height"]:e[_],Tn(x?u/T*g:u/100*T);if(d[p?"width":"height"]=g+(v?c:s),y=s!=="rem"&&~n.indexOf("adius")||s==="em"&&e.appendChild&&!m?e:e.parentNode,E&&(y=(e.ownerSVGElement||{}).parentNode),(!y||y===ss||!y.appendChild)&&(y=ss.body),S=y._gsap,S&&x&&S.width&&p&&S.time===Fi.time&&!S.uncache)return Tn(u/S.width*g);if(x&&(n==="height"||n==="width")){var A=e.style[n];e.style[n]=g+s,T=e[_],A?e.style[n]=A:ms(e,n)}else(x||c==="%")&&!JD[Bi(y,"display")]&&(d.position=Bi(e,"position")),y===e&&(d.position="static"),y.appendChild(js),T=js[_],y.removeChild(js),d.position="absolute";return p&&x&&(S=Qs(y),S.time=Fi.time,S.width=y[_]),Tn(v?T*u/g:T&&u?g/T*u:0)},hr=function(e,n,a,s){var u;return P_||e_(),n in Ga&&n!=="transform"&&(n=Ga[n],~n.indexOf(",")&&(n=n.split(",")[0])),Sr[n]&&n!=="transform"?(u=nc(e,s),u=n!=="transformOrigin"?u[n]:u.svg?u.origin:Nd(Bi(e,Mi))+" "+u.zOrigin+"px"):(u=e.style[n],(!u||u==="auto"||s||~(u+"").indexOf("calc("))&&(u=wd[n]&&wd[n](e,n,a)||Bi(e,n)||yE(e,n)||(n==="opacity"?1:0))),a&&!~(u+"").trim().indexOf(" ")?_s(e,n,u,a)+a:u},$D=function(e,n,a,s){if(!a||a==="none"){var u=wl(n,e,1),c=u&&Bi(e,u,1);c&&c!==a?(n=u,a=c):n==="borderColor"&&(a=Bi(e,"borderTopColor"))}var d=new yi(this._pt,e.style,n,0,1,YE),p=0,m=0,_,g,v,x,T,y,S,E,A,P,D,U;if(d.b=a,d.e=s,a+="",s+="",s.substring(0,6)==="var(--"&&(s=Bi(e,s.substring(4,s.indexOf(")")))),s==="auto"&&(y=e.style[n],e.style[n]=s,s=Bi(e,n)||s,y?e.style[n]=y:ms(e,n)),_=[a,s],HE(_),a=_[0],s=_[1],v=a.match(hl)||[],U=s.match(hl)||[],U.length){for(;g=hl.exec(s);)S=g[0],A=s.substring(p,g.index),T?T=(T+1)%5:(A.substr(-5)==="rgba("||A.substr(-5)==="hsla(")&&(T=1),S!==(y=v[m++]||"")&&(x=parseFloat(y)||0,D=y.substr((x+"").length),S.charAt(1)==="="&&(S=gl(x,S)+D),E=parseFloat(S),P=S.substr((E+"").length),p=hl.lastIndex-P.length,P||(P=P||Gi.units[n]||D,p===s.length&&(s+=P,d.e+=P)),D!==P&&(x=_s(e,n,y,P)||0),d._pt={_next:d._pt,p:A||m===1?A:",",s:x,c:E-x,m:T&&T<4||n==="zIndex"?Math.round:0});d.c=p<s.length?s.substring(p,s.length):""}else d.r=n==="display"&&s==="none"?QE:KE;return _E.test(s)&&(d.e=0),this._pt=d,d},uM={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},eL=function(e){var n=e.split(" "),a=n[0],s=n[1]||"50%";return(a==="top"||a==="bottom"||s==="left"||s==="right")&&(e=a,a=s,s=e),n[0]=uM[a]||a,n[1]=uM[s]||s,n.join(" ")},tL=function(e,n){if(n.tween&&n.tween._time===n.tween._dur){var a=n.t,s=a.style,u=n.u,c=a._gsap,d,p,m;if(u==="all"||u===!0)s.cssText="",p=1;else for(u=u.split(","),m=u.length;--m>-1;)d=u[m],Sr[d]&&(p=1,d=d==="transformOrigin"?Mi:vn),ms(a,d);p&&(ms(a,vn),c&&(c.svg&&a.removeAttribute("transform"),s.scale=s.rotate=s.translate="none",nc(a,1),c.uncache=1,JE(s)))}},wd={clearProps:function(e,n,a,s,u){if(u.data!=="isFromStart"){var c=e._pt=new yi(e._pt,n,a,0,0,tL);return c.u=s,c.pr=-10,c.tween=u,e._props.push(a),1}}},tc=[1,0,0,1,0,0],iT={},aT=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},cM=function(e){var n=Bi(e,vn);return aT(n)?tc:n.substr(7).match(mE).map(Tn)},z_=function(e,n){var a=e._gsap||Qs(e),s=e.style,u=cM(e),c,d,p,m;return a.svg&&e.getAttribute("transform")?(p=e.transform.baseVal.consolidate().matrix,u=[p.a,p.b,p.c,p.d,p.e,p.f],u.join(",")==="1,0,0,1,0,0"?tc:u):(u===tc&&!e.offsetParent&&e!==vl&&!a.svg&&(p=s.display,s.display="block",c=e.parentNode,(!c||!e.offsetParent&&!e.getBoundingClientRect().width)&&(m=1,d=e.nextElementSibling,vl.appendChild(e)),u=cM(e),p?s.display=p:ms(e,"display"),m&&(d?c.insertBefore(e,d):c?c.appendChild(e):vl.removeChild(e))),n&&u.length>6?[u[0],u[1],u[4],u[5],u[12],u[13]]:u)},t_=function(e,n,a,s,u,c){var d=e._gsap,p=u||z_(e,!0),m=d.xOrigin||0,_=d.yOrigin||0,g=d.xOffset||0,v=d.yOffset||0,x=p[0],T=p[1],y=p[2],S=p[3],E=p[4],A=p[5],P=n.split(" "),D=parseFloat(P[0])||0,U=parseFloat(P[1])||0,I,b,C,H;a?p!==tc&&(b=x*S-T*y)&&(C=D*(S/b)+U*(-y/b)+(y*A-S*E)/b,H=D*(-T/b)+U*(x/b)-(x*A-T*E)/b,D=C,U=H):(I=tT(e),D=I.x+(~P[0].indexOf("%")?D/100*I.width:D),U=I.y+(~(P[1]||P[0]).indexOf("%")?U/100*I.height:U)),s||s!==!1&&d.smooth?(E=D-m,A=U-_,d.xOffset=g+(E*x+A*y)-E,d.yOffset=v+(E*T+A*S)-A):d.xOffset=d.yOffset=0,d.xOrigin=D,d.yOrigin=U,d.smooth=!!s,d.origin=n,d.originIsAbsolute=!!a,e.style[Mi]="0px 0px",c&&(os(c,d,"xOrigin",m,D),os(c,d,"yOrigin",_,U),os(c,d,"xOffset",g,d.xOffset),os(c,d,"yOffset",v,d.yOffset)),e.setAttribute("data-svg-origin",D+" "+U)},nc=function(e,n){var a=e._gsap||new VE(e);if("x"in a&&!n&&!a.uncache)return a;var s=e.style,u=a.scaleX<0,c="px",d="deg",p=getComputedStyle(e),m=Bi(e,Mi)||"0",_,g,v,x,T,y,S,E,A,P,D,U,I,b,C,H,z,Y,Q,re,G,ee,k,X,le,te,ce,ye,He,tt,L,K;return _=g=v=y=S=E=A=P=D=0,x=T=1,a.svg=!!(e.getCTM&&nT(e)),p.translate&&((p.translate!=="none"||p.scale!=="none"||p.rotate!=="none")&&(s[vn]=(p.translate!=="none"?"translate3d("+(p.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(p.rotate!=="none"?"rotate("+p.rotate+") ":"")+(p.scale!=="none"?"scale("+p.scale.split(" ").join(",")+") ":"")+(p[vn]!=="none"?p[vn]:"")),s.scale=s.rotate=s.translate="none"),b=z_(e,a.svg),a.svg&&(a.uncache?(le=e.getBBox(),m=a.xOrigin-le.x+"px "+(a.yOrigin-le.y)+"px",X=""):X=!n&&e.getAttribute("data-svg-origin"),t_(e,X||m,!!X||a.originIsAbsolute,a.smooth!==!1,b)),U=a.xOrigin||0,I=a.yOrigin||0,b!==tc&&(Y=b[0],Q=b[1],re=b[2],G=b[3],_=ee=b[4],g=k=b[5],b.length===6?(x=Math.sqrt(Y*Y+Q*Q),T=Math.sqrt(G*G+re*re),y=Y||Q?cl(Q,Y)*Ws:0,A=re||G?cl(re,G)*Ws+y:0,A&&(T*=Math.abs(Math.cos(A*xl))),a.svg&&(_-=U-(U*Y+I*re),g-=I-(U*Q+I*G))):(K=b[6],tt=b[7],ce=b[8],ye=b[9],He=b[10],L=b[11],_=b[12],g=b[13],v=b[14],C=cl(K,He),S=C*Ws,C&&(H=Math.cos(-C),z=Math.sin(-C),X=ee*H+ce*z,le=k*H+ye*z,te=K*H+He*z,ce=ee*-z+ce*H,ye=k*-z+ye*H,He=K*-z+He*H,L=tt*-z+L*H,ee=X,k=le,K=te),C=cl(-re,He),E=C*Ws,C&&(H=Math.cos(-C),z=Math.sin(-C),X=Y*H-ce*z,le=Q*H-ye*z,te=re*H-He*z,L=G*z+L*H,Y=X,Q=le,re=te),C=cl(Q,Y),y=C*Ws,C&&(H=Math.cos(C),z=Math.sin(C),X=Y*H+Q*z,le=ee*H+k*z,Q=Q*H-Y*z,k=k*H-ee*z,Y=X,ee=le),S&&Math.abs(S)+Math.abs(y)>359.9&&(S=y=0,E=180-E),x=Tn(Math.sqrt(Y*Y+Q*Q+re*re)),T=Tn(Math.sqrt(k*k+K*K)),C=cl(ee,k),A=Math.abs(C)>2e-4?C*Ws:0,D=L?1/(L<0?-L:L):0),a.svg&&(X=e.getAttribute("transform"),a.forceCSS=e.setAttribute("transform","")||!aT(Bi(e,vn)),X&&e.setAttribute("transform",X))),Math.abs(A)>90&&Math.abs(A)<270&&(u?(x*=-1,A+=y<=0?180:-180,y+=y<=0?180:-180):(T*=-1,A+=A<=0?180:-180)),n=n||a.uncache,a.x=_-((a.xPercent=_&&(!n&&a.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-_)?-50:0)))?e.offsetWidth*a.xPercent/100:0)+c,a.y=g-((a.yPercent=g&&(!n&&a.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-g)?-50:0)))?e.offsetHeight*a.yPercent/100:0)+c,a.z=v+c,a.scaleX=Tn(x),a.scaleY=Tn(T),a.rotation=Tn(y)+d,a.rotationX=Tn(S)+d,a.rotationY=Tn(E)+d,a.skewX=A+d,a.skewY=P+d,a.transformPerspective=D+c,(a.zOrigin=parseFloat(m.split(" ")[2])||!n&&a.zOrigin||0)&&(s[Mi]=Nd(m)),a.xOffset=a.yOffset=0,a.force3D=Gi.force3D,a.renderTransform=a.svg?iL:eT?rT:nL,a.uncache=0,a},Nd=function(e){return(e=e.split(" "))[0]+" "+e[1]},Qm=function(e,n,a){var s=ni(n);return Tn(parseFloat(n)+parseFloat(_s(e,"x",a+"px",s)))+s},nL=function(e,n){n.z="0px",n.rotationY=n.rotationX="0deg",n.force3D=0,rT(e,n)},Xs="0deg",Uu="0px",qs=") ",rT=function(e,n){var a=n||this,s=a.xPercent,u=a.yPercent,c=a.x,d=a.y,p=a.z,m=a.rotation,_=a.rotationY,g=a.rotationX,v=a.skewX,x=a.skewY,T=a.scaleX,y=a.scaleY,S=a.transformPerspective,E=a.force3D,A=a.target,P=a.zOrigin,D="",U=E==="auto"&&e&&e!==1||E===!0;if(P&&(g!==Xs||_!==Xs)){var I=parseFloat(_)*xl,b=Math.sin(I),C=Math.cos(I),H;I=parseFloat(g)*xl,H=Math.cos(I),c=Qm(A,c,b*H*-P),d=Qm(A,d,-Math.sin(I)*-P),p=Qm(A,p,C*H*-P+P)}S!==Uu&&(D+="perspective("+S+qs),(s||u)&&(D+="translate("+s+"%, "+u+"%) "),(U||c!==Uu||d!==Uu||p!==Uu)&&(D+=p!==Uu||U?"translate3d("+c+", "+d+", "+p+") ":"translate("+c+", "+d+qs),m!==Xs&&(D+="rotate("+m+qs),_!==Xs&&(D+="rotateY("+_+qs),g!==Xs&&(D+="rotateX("+g+qs),(v!==Xs||x!==Xs)&&(D+="skew("+v+", "+x+qs),(T!==1||y!==1)&&(D+="scale("+T+", "+y+qs),A.style[vn]=D||"translate(0, 0)"},iL=function(e,n){var a=n||this,s=a.xPercent,u=a.yPercent,c=a.x,d=a.y,p=a.rotation,m=a.skewX,_=a.skewY,g=a.scaleX,v=a.scaleY,x=a.target,T=a.xOrigin,y=a.yOrigin,S=a.xOffset,E=a.yOffset,A=a.forceCSS,P=parseFloat(c),D=parseFloat(d),U,I,b,C,H;p=parseFloat(p),m=parseFloat(m),_=parseFloat(_),_&&(_=parseFloat(_),m+=_,p+=_),p||m?(p*=xl,m*=xl,U=Math.cos(p)*g,I=Math.sin(p)*g,b=Math.sin(p-m)*-v,C=Math.cos(p-m)*v,m&&(_*=xl,H=Math.tan(m-_),H=Math.sqrt(1+H*H),b*=H,C*=H,_&&(H=Math.tan(_),H=Math.sqrt(1+H*H),U*=H,I*=H)),U=Tn(U),I=Tn(I),b=Tn(b),C=Tn(C)):(U=g,C=v,I=b=0),(P&&!~(c+"").indexOf("px")||D&&!~(d+"").indexOf("px"))&&(P=_s(x,"x",c,"px"),D=_s(x,"y",d,"px")),(T||y||S||E)&&(P=Tn(P+T-(T*U+y*b)+S),D=Tn(D+y-(T*I+y*C)+E)),(s||u)&&(H=x.getBBox(),P=Tn(P+s/100*H.width),D=Tn(D+u/100*H.height)),H="matrix("+U+","+I+","+b+","+C+","+P+","+D+")",x.setAttribute("transform",H),A&&(x.style[vn]=H)},aL=function(e,n,a,s,u){var c=360,d=kn(u),p=parseFloat(u)*(d&&~u.indexOf("rad")?Ws:1),m=p-s,_=s+m+"deg",g,v;return d&&(g=u.split("_")[1],g==="short"&&(m%=c,m!==m%(c/2)&&(m+=m<0?c:-c)),g==="cw"&&m<0?m=(m+c*aM)%c-~~(m/c)*c:g==="ccw"&&m>0&&(m=(m-c*aM)%c-~~(m/c)*c)),e._pt=v=new yi(e._pt,n,a,s,m,HD),v.e=_,v.u="deg",e._props.push(a),v},fM=function(e,n){for(var a in n)e[a]=n[a];return e},rL=function(e,n,a){var s=fM({},a._gsap),u="perspective,force3D,transformOrigin,svgOrigin",c=a.style,d,p,m,_,g,v,x,T;s.svg?(m=a.getAttribute("transform"),a.setAttribute("transform",""),c[vn]=n,d=nc(a,1),ms(a,vn),a.setAttribute("transform",m)):(m=getComputedStyle(a)[vn],c[vn]=n,d=nc(a,1),c[vn]=m);for(p in Sr)m=s[p],_=d[p],m!==_&&u.indexOf(p)<0&&(x=ni(m),T=ni(_),g=x!==T?_s(a,p,m,T):parseFloat(m),v=parseFloat(_),e._pt=new yi(e._pt,d,p,g,v-g,J0),e._pt.u=T||0,e._props.push(p));fM(d,s)};Si("padding,margin,Width,Radius",function(o,e){var n="Top",a="Right",s="Bottom",u="Left",c=(e<3?[n,a,s,u]:[n+u,n+a,s+a,s+u]).map(function(d){return e<2?o+d:"border"+d+o});wd[e>1?"border"+o:o]=function(d,p,m,_,g){var v,x;if(arguments.length<4)return v=c.map(function(T){return hr(d,T,m)}),x=v.join(" "),x.split(v[0]).length===5?v[0]:x;v=(_+"").split(" "),x={},c.forEach(function(T,y){return x[T]=v[y]=v[y]||v[(y-1)/2|0]}),d.init(p,x,g)}});var sT={name:"css",register:e_,targetTest:function(e){return e.style&&e.nodeType},init:function(e,n,a,s,u){var c=this._props,d=e.style,p=a.vars.startAt,m,_,g,v,x,T,y,S,E,A,P,D,U,I,b,C,H;P_||e_(),this.styles=this.styles||$E(e),C=this.styles.props,this.tween=a;for(y in n)if(y!=="autoRound"&&(_=n[y],!(Ii[y]&&kE(y,n,a,s,e,u)))){if(x=typeof _,T=wd[y],x==="function"&&(_=_.call(a,s,e,u),x=typeof _),x==="string"&&~_.indexOf("random(")&&(_=Qu(_)),T)T(this,e,y,_,a)&&(b=1);else if(y.substr(0,2)==="--")m=(getComputedStyle(e).getPropertyValue(y)+"").trim(),_+="",us.lastIndex=0,us.test(m)||(S=ni(m),E=ni(_),E?S!==E&&(m=_s(e,y,m,E)+E):S&&(_+=S)),this.add(d,"setProperty",m,_,s,u,0,0,y),c.push(y),C.push(y,0,d[y]);else if(x!=="undefined"){if(p&&y in p?(m=typeof p[y]=="function"?p[y].call(a,s,e,u):p[y],kn(m)&&~m.indexOf("random(")&&(m=Qu(m)),ni(m+"")||m==="auto"||(m+=Gi.units[y]||ni(hr(e,y))||""),(m+"").charAt(1)==="="&&(m=hr(e,y))):m=hr(e,y),v=parseFloat(m),A=x==="string"&&_.charAt(1)==="="&&_.substr(0,2),A&&(_=_.substr(2)),g=parseFloat(_),y in Ga&&(y==="autoAlpha"&&(v===1&&hr(e,"visibility")==="hidden"&&g&&(v=0),C.push("visibility",0,d.visibility),os(this,d,"visibility",v?"inherit":"hidden",g?"inherit":"hidden",!g)),y!=="scale"&&y!=="transform"&&(y=Ga[y],~y.indexOf(",")&&(y=y.split(",")[0]))),P=y in Sr,P){if(this.styles.save(y),H=_,x==="string"&&_.substring(0,6)==="var(--"){if(_=Bi(e,_.substring(4,_.indexOf(")"))),_.substring(0,5)==="calc("){var z=e.style.perspective;e.style.perspective=_,_=Bi(e,"perspective"),z?e.style.perspective=z:ms(e,"perspective")}g=parseFloat(_)}if(D||(U=e._gsap,U.renderTransform&&!n.parseTransform||nc(e,n.parseTransform),I=n.smoothOrigin!==!1&&U.smooth,D=this._pt=new yi(this._pt,d,vn,0,1,U.renderTransform,U,0,-1),D.dep=1),y==="scale")this._pt=new yi(this._pt,U,"scaleY",U.scaleY,(A?gl(U.scaleY,A+g):g)-U.scaleY||0,J0),this._pt.u=0,c.push("scaleY",y),y+="X";else if(y==="transformOrigin"){C.push(Mi,0,d[Mi]),_=eL(_),U.svg?t_(e,_,0,I,0,this):(E=parseFloat(_.split(" ")[2])||0,E!==U.zOrigin&&os(this,U,"zOrigin",U.zOrigin,E),os(this,d,y,Nd(m),Nd(_)));continue}else if(y==="svgOrigin"){t_(e,_,1,I,0,this);continue}else if(y in iT){aL(this,U,y,v,A?gl(v,A+_):_);continue}else if(y==="smoothOrigin"){os(this,U,"smooth",U.smooth,_);continue}else if(y==="force3D"){U[y]=_;continue}else if(y==="transform"){rL(this,_,e);continue}}else y in d||(y=wl(y)||y);if(P||(g||g===0)&&(v||v===0)&&!BD.test(_)&&y in d)S=(m+"").substr((v+"").length),g||(g=0),E=ni(_)||(y in Gi.units?Gi.units[y]:S),S!==E&&(v=_s(e,y,m,E)),this._pt=new yi(this._pt,P?U:d,y,v,(A?gl(v,A+g):g)-v,!P&&(E==="px"||y==="zIndex")&&n.autoRound!==!1?kD:J0),this._pt.u=E||0,P&&H!==_?(this._pt.b=m,this._pt.e=H,this._pt.r=VD):S!==E&&E!=="%"&&(this._pt.b=m,this._pt.r=GD);else if(y in d)$D.call(this,e,y,m,A?A+_:_);else if(y in e)this.add(e,y,m||e[y],A?A+_:_,s,u);else if(y!=="parseTransform"){b_(y,_);continue}P||(y in d?C.push(y,0,d[y]):typeof e[y]=="function"?C.push(y,2,e[y]()):C.push(y,1,m||e[y])),c.push(y)}}b&&jE(this)},render:function(e,n){if(n.tween._time||!I_())for(var a=n._pt;a;)a.r(e,a.d),a=a._next;else n.styles.revert()},get:hr,aliases:Ga,getSetter:function(e,n,a){var s=Ga[n];return s&&s.indexOf(",")<0&&(n=s),n in Sr&&n!==Mi&&(e._gsap.x||hr(e,"x"))?a&&iM===a?n==="scale"?YD:WD:(iM=a||{})&&(n==="scale"?jD:ZD):e.style&&!M_(e.style[n])?XD:~n.indexOf("-")?qD:U_(e,n)},core:{_removeProperty:ms,_getMatrix:z_}};Ei.utils.checkPrefix=wl;Ei.core.getStyleSaver=$E;(function(o,e,n,a){var s=Si(o+","+e+","+n,function(u){Sr[u]=1});Si(e,function(u){Gi.units[u]="deg",iT[u]=1}),Ga[s[13]]=o+","+e,Si(a,function(u){var c=u.split(":");Ga[c[1]]=s[c[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Si("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(o){Gi.units[o]="px"});Ei.registerPlugin(sT);var zu=Ei.registerPlugin(sT)||Ei;zu.core.Tween;const sL=`
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,oL=`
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
`;class lL{particles=[];get activeCount(){return this.particles.length}clear(){this.particles.length=0}spawnIgnitionBurst(e,n,a){const s=n+a*.44;for(let u=0;u<16;u++){const c=-Math.PI*.5+(Math.random()-.5)*Math.PI*1.15,d=a*(1.1+Math.random()*1.6);this.particles.push({kind:"spark",x:e+(Math.random()-.5)*a*.16,y:s+(Math.random()-.5)*a*.08,vx:Math.cos(c)*d,vy:Math.sin(c)*d-a*.25,size:Math.max(1.5,a*(.022+Math.random()*.022)),life:0,maxLife:.34+Math.random()*.26,phase:Math.random()*Math.PI*2,wobble:(Math.random()-.5)*18,rotation:0,vRot:0})}}spawnEmber(e,n,a,s){const u=.18+Math.sin(Math.min(1,Math.max(0,s))*Math.PI*.85)*.42,c=e+(Math.random()-.5)*a*u*2,d=n+a*(.45-s*.92);this.particles.push({kind:"ember",x:c,y:d,vx:(Math.random()-.5)*a*.42,vy:-a*(.85+Math.random()*.95),size:Math.max(1.4,a*(.018+Math.random()*.028)),life:0,maxLife:.45+Math.random()*.45,phase:Math.random()*Math.PI*2,wobble:a*(.35+Math.random()*.45),rotation:0,vRot:0})}spawnFrostBurst(e,n,a){for(let s=0;s<14;s++){const u=Math.random()*Math.PI*2,c=a*(.38+Math.random()*.22),d=a*(.18+Math.random()*.32);this.particles.push({kind:"frost",x:e+Math.cos(u)*c,y:n+Math.sin(u)*c*.92,vx:Math.cos(u)*d,vy:Math.sin(u)*d+a*.14,size:Math.max(2.2,a*(.032+Math.random()*.034)),life:0,maxLife:.55+Math.random()*.42,phase:Math.random()*Math.PI*2,wobble:0,rotation:Math.random()*Math.PI,vRot:(Math.random()-.5)*2.2})}}spawnMeltDrop(e,n,a){const s=(Math.random()-.5)*a*.34,u=Math.abs(s)*.45;this.particles.push({kind:"drop",x:e+s,y:n+a*.44-u,vx:s*.12,vy:a*(.28+Math.random()*.25),size:Math.max(3,a*(.052+Math.random()*.032)),life:0,maxLife:.48+Math.random()*.26,phase:0,wobble:0,rotation:0,vRot:0})}update(e,n){for(let a=this.particles.length-1;a>=0;a--){const s=this.particles[a];if(s!==void 0){if(s.life+=e,s.life>=s.maxLife){this.particles.splice(a,1);continue}s.kind==="spark"?(s.vx*=Math.pow(.18,e),s.vy*=Math.pow(.28,e),s.vy-=n*.45*e,s.x+=s.vx*e,s.y+=s.vy*e):s.kind==="ember"?(s.phase+=e*7.5,s.x+=(s.vx+Math.sin(s.phase)*s.wobble)*e,s.y+=s.vy*e,s.vy*=Math.pow(.62,e)):s.kind==="frost"?(s.vx*=Math.pow(.24,e),s.vy+=n*.22*e,s.x+=s.vx*e,s.y+=s.vy*e,s.rotation+=s.vRot*e):s.kind==="drop"&&(s.vy+=n*4.4*e,s.x+=s.vx*e,s.y+=s.vy*e)}}}render(e,n,a){if(e.clearRect(0,0,n,a),this.particles.length!==0)for(const s of this.particles){const u=s.life/s.maxLife,c=Math.min(1,u/.14),d=1-Math.pow(u,1.7),p=Math.max(0,Math.min(1,c*d));if(e.save(),s.kind==="spark"||s.kind==="ember"){e.globalCompositeOperation="lighter";const m=s.size*(1-u*.45),_=e.createRadialGradient(s.x,s.y,0,s.x,s.y,m*2.6);s.kind==="spark"?(_.addColorStop(0,`rgba(255, 252, 232, ${p})`),_.addColorStop(.38,`rgba(255, 200, 62, ${p*.88})`),_.addColorStop(1,"rgba(255, 92, 0, 0)")):(_.addColorStop(0,`rgba(255, 240, 175, ${p})`),_.addColorStop(.42,`rgba(255, 132, 28, ${p*.8})`),_.addColorStop(1,"rgba(255, 45, 10, 0)")),e.fillStyle=_,e.beginPath(),e.arc(s.x,s.y,m*2.6,0,Math.PI*2),e.fill()}else if(s.kind==="frost"){const m=s.size*(.55+Math.sin(u*Math.PI)*.65);e.translate(s.x,s.y),e.rotate(s.rotation),e.fillStyle=`rgba(224, 244, 255, ${p*.95})`,e.shadowColor=`rgba(56, 189, 248, ${p*.85})`,e.shadowBlur=m*1.4,e.beginPath();for(let _=0;_<4;_++){const g=_*Math.PI/2,v=g+Math.PI/4,x=Math.cos(g)*m,T=Math.sin(g)*m,y=Math.cos(v)*m*.26,S=Math.sin(v)*m*.26;_===0?e.moveTo(x,T):e.lineTo(x,T),e.lineTo(y,S)}e.closePath(),e.fill()}else if(s.kind==="drop"){const m=1+Math.min(.85,u*1.1),_=s.size*(1-u*.22);e.translate(s.x,s.y),e.beginPath(),e.moveTo(0,-_*1.55*m),e.bezierCurveTo(_*.95,-_*.2,_*1.05,_*.75,0,_*1.05),e.bezierCurveTo(-_*1.05,_*.75,-_*.95,-_*.2,0,-_*1.55*m),e.closePath();const g=e.createRadialGradient(-_*.25,_*.15,_*.1,0,0,_*1.4);g.addColorStop(0,`rgba(245, 252, 255, ${p*.92})`),g.addColorStop(.55,`rgba(125, 211, 252, ${p*.72})`),g.addColorStop(1,`rgba(14, 165, 233, ${p*.38})`),e.fillStyle=g,e.fill(),e.strokeStyle=`rgba(255, 255, 255, ${p*.55})`,e.lineWidth=Math.max(.75,_*.16),e.stroke()}e.restore()}}}const oT=12,cs=new Set,n_=new Map;function lT(o,e){return cs.has(o)?!0:cs.size<oT?(cs.add(o),!0):(e!==void 0&&n_.set(o,e),!1)}function uT(o){cs.delete(o);for(const[e,n]of n_){if(cs.size>=oT)return;cs.add(e),n_.delete(e),n();return}}function uL(o){if(cs.has(o))return;const e=cs.values().next();!e.done&&e.value!==void 0&&uT(e.value),lT(o)}const cL=2.4;function Pi(o,e,n){const a=o.uniforms[e];a!==void 0&&(a.value=n)}function id(o,e){const n=new Wt;try{n.set(o)}catch{n.set(e)}return new he(n.r,n.g,n.b)}const fL=({liked:o,defaultLiked:e=!1,onChange:n,onPhaseChange:a,size:s=64,borderColor:u="#9CA3AF",likedColor:c="#E11D48",timeScale:d=1,reducedMotion:p,disabled:m=!1,ariaLabel:_,className:g=""})=>{const v=o!==void 0,[x,T]=Te.useState(e),y=v?o:x,[S,E]=Te.useState(!0),[A,P]=Te.useState(!1),D=Te.useMemo(()=>`heart-${Math.random().toString(36).slice(2,10)}`,[]),[U,I]=Te.useState(!1),b=p??A,C=Te.useRef(null),H=Te.useRef(null),z=Te.useRef(null),Y=Te.useRef(null),Q=Te.useRef(null),re=Te.useRef(null),G=Te.useRef(null),ee=Te.useRef(new lL),k=Te.useRef(null),X=Te.useRef(null),le=Te.useRef(0),te=Te.useRef(0),ce=Te.useRef(!1),ye=Te.useRef(!1),He=Te.useRef(y),tt=Te.useRef(0),L=Te.useRef(0),K=Te.useRef(d),Se=Te.useRef(a),Ee=Te.useRef({hover:0,redFill:y?1:0,sparkFlash:0,shockwave:0,fireRise:y?1.45:-.25,fireTail:y?1.65:-.35,fireIntensity:0,iceFlash:0,iceProgress:0,iceOpacity:0,meltFront:1.35,meltActive:0});Te.useEffect(()=>{K.current=Math.max(.1,d),k.current&&k.current.timeScale(K.current)},[d]),Te.useEffect(()=>{Se.current=a},[a]),Te.useEffect(()=>{if(typeof window>"u"||!window.matchMedia)return;const Ce=window.matchMedia("(prefers-reduced-motion: reduce)");P(Ce.matches);const Ke=dt=>P(dt.matches);return Ce.addEventListener("change",Ke),()=>Ce.removeEventListener("change",Ke)},[]);const ve=Te.useMemo(()=>Math.round(s*cL),[s]),Ne=Te.useCallback(Ce=>{Se.current?.(Ce)},[]),$e=Te.useCallback(Ce=>{const Ke=Y.current,dt=Q.current,At=re.current,ft=G.current,j=z.current,ot=Ee.current;if(!Ke||!dt||!At||!ft)return;const Rt=Ce*K.current;if(te.current+=Rt,Pi(ft,"uTime",te.current),Pi(ft,"uHover",ot.hover),Pi(ft,"uRedFill",ot.redFill),Pi(ft,"uSparkFlash",ot.sparkFlash),Pi(ft,"uShockwave",ot.shockwave),Pi(ft,"uFireRise",ot.fireRise),Pi(ft,"uFireTail",ot.fireTail),Pi(ft,"uFireIntensity",ot.fireIntensity),Pi(ft,"uIceFlash",ot.iceFlash),Pi(ft,"uIceProgress",ot.iceProgress),Pi(ft,"uIceOpacity",ot.iceOpacity),Pi(ft,"uMeltFront",ot.meltFront),Pi(ft,"uMeltActive",ot.meltActive),Ke.render(dt,At),j){const Ct=j.getContext("2d");if(Ct){const De=Math.min(window.devicePixelRatio||1,2),Gt=j.width/De*.5,nt=j.height/De*.5;if(ot.fireIntensity>.18&&ot.fireRise>-.05&&ot.fireTail<1.25)for(tt.current+=Rt*34*ot.fireIntensity;tt.current>=1;){tt.current-=1;const rt=Math.max(0,ot.fireTail),F=Math.min(1.05,Math.max(rt+.05,ot.fireRise)),R=rt+Math.random()*(F-rt);ee.current.spawnEmber(Gt,nt,s,R)}else tt.current=0;if(ot.meltActive>.3&&ot.meltFront<.85&&ot.meltFront>-.1)for(L.current+=Rt*12.5*ot.meltActive;L.current>=1;)L.current-=1,ee.current.spawnMeltDrop(Gt,nt,s);else L.current=0;ee.current.update(Rt,s),Ct.save(),Ct.setTransform(De,0,0,De,0,0),ee.current.render(Ct,ve,ve),Ct.restore()}}},[s,ve]),be=Te.useCallback(()=>{if(X.current!==null)return;le.current=performance.now();const Ce=Ke=>{const dt=Math.min((Ke-le.current)/1e3,.05);le.current=Ke,$e(dt),ce.current||ee.current.activeCount>0||Ee.current.fireIntensity>.002||Ee.current.iceOpacity>.002||Ee.current.meltActive>.002||Ee.current.shockwave>.002?X.current=requestAnimationFrame(Ce):X.current=null};X.current=requestAnimationFrame(Ce)},[$e]);Te.useEffect(()=>{if(b)return;let Ce=!1;const Ke=lT(D,()=>{Ce||I(!0)});return I(Ke),()=>{Ce=!0,uT(D)}},[D,b]),Te.useEffect(()=>{if(b||!U)return;const Ce=H.current,Ke=z.current;if(!Ce)return;let dt;try{dt=new HN({canvas:Ce,alpha:!0,antialias:!0,premultipliedAlpha:!1,powerPreference:"high-performance"})}catch{E(!1);return}const At=Math.min(window.devicePixelRatio||1,2);dt.setPixelRatio(At),dt.setSize(ve,ve,!1),dt.setClearColor(0,0),Ke&&(Ke.width=Math.round(ve*At),Ke.height=Math.round(ve*At),Ke.style.width=`${ve}px`,Ke.style.height=`${ve}px`);const ft=new RR,j=new eE(-1,1,1,-1,0,1),ot=Ee.current,Rt=new hs({vertexShader:sL,fragmentShader:oL,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uTime:{value:te.current},uResolution:{value:ve*At},uBorderColor:{value:id(u,"#9CA3AF")},uLikedColor:{value:id(c,"#E11D48")},uHover:{value:ot.hover},uRedFill:{value:ot.redFill},uSparkFlash:{value:ot.sparkFlash},uShockwave:{value:ot.shockwave},uFireRise:{value:ot.fireRise},uFireTail:{value:ot.fireTail},uFireIntensity:{value:ot.fireIntensity},uIceFlash:{value:ot.iceFlash},uIceProgress:{value:ot.iceProgress},uIceOpacity:{value:ot.iceOpacity},uMeltFront:{value:ot.meltFront},uMeltActive:{value:ot.meltActive}}}),Ct=new oc(2,2),De=new ds(Ct,Rt);return ft.add(De),Y.current=dt,Q.current=ft,re.current=j,G.current=Rt,E(!0),$e(0),()=>{X.current!==null&&(cancelAnimationFrame(X.current),X.current=null),k.current?.kill(),k.current=null,Ct.dispose(),Rt.dispose(),dt.dispose(),dt.forceContextLoss(),Y.current=null,Q.current=null,re.current=null,G.current=null}},[b,ve,$e]),Te.useEffect(()=>{const Ce=G.current;if(!Ce)return;const Ke=Ce.uniforms.uBorderColor,dt=Ce.uniforms.uLikedColor;Ke!==void 0&&(Ke.value=id(u,"#9CA3AF")),dt!==void 0&&(dt.value=id(c,"#E11D48")),$e(0)},[u,c,$e]);const ke=Te.useCallback(()=>{const Ce=Ee.current,Ke=C.current,dt=z.current;k.current?.kill(),ce.current=!0;const At=Ce.iceOpacity>.05;if(dt){const j=Math.min(window.devicePixelRatio||1,2);ee.current.spawnIgnitionBurst(dt.width/j*.5,dt.height/j*.5,s)}const ft=zu.timeline({onComplete:()=>{ce.current=!1,Ne("idle-liked")}});ft.timeScale(K.current),k.current=ft,Ne("igniting"),Ce.fireRise=-.22,Ce.fireTail=-.35,Ce.meltFront=1.35,Ce.meltActive=0,Ce.shockwave=0,Ce.sparkFlash=0,At?ft.to(Ce,{iceOpacity:0,iceProgress:0,iceFlash:0,duration:.14,ease:"power2.out"},0):(Ce.iceOpacity=0,Ce.iceProgress=0,Ce.iceFlash=0),Ke&&(ft.killTweensOf(Ke),ft.fromTo(Ke,{scale:.85,x:0,rotation:0},{scale:1.15,rotation:-3.5,duration:.16,ease:"back.out(2.6)"},0).to(Ke,{scale:1.03,rotation:1.2,duration:.24,ease:"power2.out"},.16).to(Ke,{scale:1,rotation:0,duration:.32,ease:"power3.out"},.4)),ft.to(Ce,{sparkFlash:1,duration:.08,ease:"power2.out"},0).to(Ce,{sparkFlash:0,duration:.26,ease:"power2.in"},.08).to(Ce,{shockwave:1,duration:.44,ease:"expo.out"},.02).set(Ce,{shockwave:0},.48),ft.to(Ce,{fireIntensity:1,duration:.16,ease:"power2.out"},.04).call(()=>Ne("burning"),void 0,.14).to(Ce,{fireRise:1.46,duration:.62,ease:"power2.inOut"},.06).to(Ce,{redFill:1,duration:.22,ease:"power2.out"},.14),ft.call(()=>Ne("extinguishing"),void 0,.72).to(Ce,{fireTail:1.65,duration:.56,ease:"power2.out"},.64).to(Ce,{fireIntensity:0,duration:.42,ease:"power2.in"},.84),Ke&&ft.to(Ke,{scale:1.055,duration:.12,ease:"power2.out"},1.06).to(Ke,{scale:1,duration:.24,ease:"power3.out"},1.18),be()},[Ne,s,be]),Mt=Te.useCallback(()=>{const Ce=Ee.current,Ke=C.current,dt=z.current;k.current?.kill(),ce.current=!0;const At=zu.timeline({onComplete:()=>{Ce.redFill=0,Ce.iceOpacity=0,Ce.iceProgress=0,Ce.meltActive=0,Ce.meltFront=1.35,ce.current=!1,Ne("idle-unliked")}});At.timeScale(K.current),k.current=At,Ne("freezing"),Ce.fireIntensity>.05?At.to(Ce,{fireIntensity:0,sparkFlash:0,shockwave:0,duration:.14,ease:"power2.out"},0):(Ce.fireIntensity=0,Ce.sparkFlash=0,Ce.shockwave=0),Ce.redFill=Math.max(Ce.redFill,.85),Ce.iceProgress=0,Ce.iceOpacity=0,Ce.iceFlash=0,Ce.meltFront=1.35,Ce.meltActive=0,Ke&&(At.killTweensOf(Ke),At.to(Ke,{scale:.93,rotation:0,duration:.1,ease:"power3.out"},0).to(Ke,{x:-2.6,duration:.04,ease:"power1.inOut"},.07).to(Ke,{x:2.4,duration:.045,ease:"power1.inOut"},.11).to(Ke,{x:-1.4,duration:.045,ease:"power1.inOut"},.155).to(Ke,{x:.6,duration:.04,ease:"power1.inOut"},.2).to(Ke,{x:0,scale:1,duration:.16,ease:"power2.out"},.24)),At.to(Ce,{iceFlash:.95,duration:.09,ease:"power2.out"},0).to(Ce,{iceFlash:0,duration:.28,ease:"power2.out"},.09).call(()=>{if(dt){const ft=Math.min(window.devicePixelRatio||1,2);ee.current.spawnFrostBurst(dt.width/ft*.5,dt.height/ft*.5,s)}},void 0,.1),At.to(Ce,{iceOpacity:1,duration:.16,ease:"power2.out"},.03).to(Ce,{iceProgress:1,duration:.44,ease:"power2.out"},.04).call(()=>Ne("frozen"),void 0,.48),At.call(()=>Ne("melting"),void 0,.62).to(Ce,{meltActive:1,duration:.14,ease:"power2.out"},.6).to(Ce,{meltFront:-.28,duration:.66,ease:"power2.inOut"},.62).to(Ce,{meltActive:0,duration:.18,ease:"power2.out"},1.16).to(Ce,{iceOpacity:0,redFill:0,duration:.12,ease:"none"},1.24),Ke&&At.to(Ke,{y:1.5,scale:.985,duration:.34,ease:"power1.inOut"},.72).to(Ke,{y:0,scale:1,duration:.26,ease:"power3.out"},1.06),be()},[Ne,s,be]);Te.useEffect(()=>{if(He.current!==y){if(He.current=y,b||!S){Ne(y?"idle-liked":"idle-unliked");return}y?ke():Mt()}},[y,b,S,ke,Mt,Ne]);const xt=Te.useCallback(Ce=>{m||Ce.pointerType!=="mouse"||b||!S||(ye.current=!0,zu.to(Ee.current,{hover:1,duration:.18,ease:"power2.out",onUpdate:()=>$e(0)}))},[m,b,S,$e]),sn=Te.useCallback(()=>{ye.current&&(ye.current=!1,zu.to(Ee.current,{hover:0,duration:.2,ease:"power2.out",onUpdate:()=>$e(0)}))},[$e]),Ht=Te.useCallback(()=>{if(m)return;!b&&!U&&(uL(D),I(!0));const Ce=!y;v||T(Ce),n?.(Ce)},[m,v,y,n,b,U,D]),Ft=_??(y?"Remover curtida":"Curtir"),st=b||!S||!U;return O.jsx("button",{type:"button",className:`elemental-heart-button ${g}`.trim(),style:{width:s,height:s},"aria-pressed":y,"aria-label":Ft,disabled:m,onClick:Ht,onPointerEnter:xt,onPointerLeave:sn,children:O.jsx("span",{className:"elemental-heart-hover-shell","aria-hidden":"true",children:O.jsx("span",{ref:C,className:"elemental-heart-stage",children:st?O.jsx("svg",{viewBox:"0 0 32 30",className:"elemental-heart-fallback-svg",fill:"none",children:O.jsx("path",{className:"elemental-heart-fallback-path",d:"M16 27.6C15.5 27.6 15.1 27.4 14.7 27.1C9.5 22.8 3.2 17.5 3.2 10.6C3.2 6.1 6.7 2.8 10.9 2.8C13.2 2.8 15 3.9 16 5.4C17 3.9 18.8 2.8 21.1 2.8C25.3 2.8 28.8 6.1 28.8 10.6C28.8 17.5 22.5 22.8 17.3 27.1C16.9 27.4 16.5 27.6 16 27.6Z",fill:y?c:"transparent",stroke:y?c:u,strokeWidth:"2.1",strokeLinejoin:"round"})}):O.jsxs(O.Fragment,{children:[O.jsx("canvas",{ref:H,className:"elemental-heart-canvas",style:{width:ve,height:ve}}),O.jsx("canvas",{ref:z,className:"elemental-heart-particles",style:{width:ve,height:ve}})]})})})})},dM={count:0,mine:!1};function hM(o){if(typeof o!="object"||o===null)return!1;const e=o;return typeof e.count=="number"&&typeof e.mine=="boolean"}function dL(o){const e=!o.mine;return{count:Math.max(0,o.count+(e?1:-1)),mine:e}}function hL(o,e){const[n,a]=Te.useState(dM),[s,u]=Te.useState(!1),[c,d]=Te.useState(null),p=Te.useRef(!0),m=Te.useRef(!1);Te.useEffect(()=>(p.current=!0,()=>{p.current=!1}),[]),Te.useEffect(()=>{const g=new AbortController;return a(dM),d(null),va.community(o,e,Zs(),g.signal).then(v=>{if(!p.current||g.signal.aborted||!v.ok)return;const x=v.value;if(typeof x!="object"||x===null)return;const T=x.hearts;hM(T)&&a(T)}),()=>g.abort()},[o,e]);const _=Te.useCallback(()=>{if(m.current)return;m.current=!0,u(!0),d(null);const g=n,v=dL(g);a(v),va.setHeart({scope:o,target:e,on:v.mine,visitorId:Zs()}).then(x=>{if(p.current){if(x.ok){const T=x.value,y=typeof T=="object"&&T!==null?T.hearts:void 0;if(hM(y)){a(y);return}}if(!x.ok){a(g),d(x.error.message);return}d("nao foi possivel confirmar a curtida")}}).finally(()=>{m.current=!1,p.current&&u(!1)})},[n,o,e]);return{hearts:n,pending:s,error:c,toggle:_}}function Nl({scope:o,target:e,label:n,size:a=44,hideCount:s=!1,className:u}){const{hearts:c,toggle:d,error:p}=hL(o,e),m=c.mine?"Remover curtida de":"Curtir",_=c.count===1?"1 curtida":`${c.count} curtidas`;return O.jsxs("span",{className:`heart-like${u===void 0?"":` ${u}`}`,"data-heart-scope":o,"data-heart-target":e,children:[O.jsx(fL,{liked:c.mine,onChange:d,size:a,ariaLabel:`${m} ${n} (${_})`,className:"heart-like__button"}),s?null:O.jsx("span",{className:"heart-like__count","aria-hidden":"true",children:c.count}),p===null?null:O.jsx("span",{className:"heart-like__error",role:"status",children:"não foi possível curtir agora"})]})}const pL={favoriteId:null,votes:{}};function mL(o){if(!$S(o))return!1;const e=o.favoriteId,n=o.votes;return e!==null&&typeof e!="string"||!$S(n)?!1:Object.values(n).every(a=>typeof a=="number")}function _L(){return mA(Sl.favorites,mL,pL)}function Jm(o){_A(Sl.favorites,o)}function gL(o,e){const n={...o.votes};return o.favoriteId===e?(n[e]=Math.max(0,(n[e]??0)-1),{favoriteId:null,votes:n}):(o.favoriteId!==null&&(n[o.favoriteId]=Math.max(0,(n[o.favoriteId]??0)-1)),n[e]=(n[e]??0)+1,{favoriteId:e,votes:n})}function pM(o){if(typeof o!="object"||o===null)return!1;const e=o,n=e.favoriteId,a=e.votes;return!(n!==null&&typeof n!="string"||typeof a!="object"||a===null)}function cT(){const[o,e]=Te.useState(()=>_L()),[n,a]=Te.useState(!1),[s,u]=Te.useState(null),c=Te.useRef(!0),d=Te.useRef(!1);Te.useEffect(()=>(c.current=!0,()=>{c.current=!1}),[]),Te.useEffect(()=>{const g=new AbortController;return va.favorite(Zs(),g.signal).then(v=>{if(!(!c.current||g.signal.aborted)&&v.ok&&pM(v.value)){const x={favoriteId:v.value.favoriteId,votes:v.value.votes};e(x),Jm(x)}}),()=>g.abort()},[]);const p=Te.useCallback(g=>{if(d.current)return;d.current=!0,a(!0),u(null);const x=o.favoriteId!==g;e(T=>{const y=gL(T,g);return Jm(y),y}),va.setFavorite({coverId:g,visitorId:Zs(),on:x}).then(T=>{if(!c.current)return;if(!T.ok){u(T.error.message);return}const y=T.value;if(pM(y)){const S={favoriteId:y.favoriteId,votes:y.votes};e(S),Jm(S)}}).finally(()=>{d.current=!1,c.current&&a(!1)})},[o.favoriteId]),m=Te.useCallback(g=>o.favoriteId===g,[o.favoriteId]),_=Te.useCallback(g=>o.votes[g]??0,[o.votes]);return{state:o,isFavorite:m,votesFor:_,toggle:p,pending:n,error:s}}const vL=4;function xL({catalog:o}){const{isFavorite:e,votesFor:n,toggle:a}=cT(),[s,u]=Te.useState(0),[c,d]=Te.useState(!1),p=Te.useRef(null),m=Te.useRef({x:0,scroll:0,ativo:!1,capturado:!1}),_=o.songs,g=_.length,v=_[s],x=Te.useCallback(T=>{if(g===0)return;const y=(T%g+g)%g;u(y);const S=p.current,E=S?.children[y];S!==null&&E instanceof HTMLElement&&S.scrollTo({left:E.offsetLeft-S.clientWidth/2+E.clientWidth/2,behavior:"smooth"})},[g]);return Te.useEffect(()=>{const T=window.requestAnimationFrame(()=>d(!0));return()=>window.cancelAnimationFrame(T)},[]),Te.useEffect(()=>{const T=y=>{y.key==="ArrowRight"&&x(s+1),y.key==="ArrowLeft"&&x(s-1)};return document.addEventListener("keydown",T),()=>document.removeEventListener("keydown",T)},[s,x]),v===void 0?O.jsx("section",{className:"carousel",children:O.jsx("p",{className:"carousel__hint",children:"Nenhum cover no catálogo."})}):O.jsxs("section",{className:c?"carousel is-ready":"carousel","aria-roledescription":"carrossel","aria-label":"Covers da MAPHRA",children:[O.jsx("div",{className:"carousel__scrim","aria-hidden":"true"}),O.jsxs("div",{className:"candle candle--scene","aria-hidden":"true",children:[O.jsx("span",{className:"candle__glow"}),O.jsx("span",{className:"candle__stick"}),O.jsx("span",{className:"candle__flame"})]}),O.jsx("button",{type:"button",className:"carousel__arrow carousel__arrow--prev","aria-label":"Cover anterior",onClick:()=>x(s-1),children:O.jsx("svg",{viewBox:"0 0 24 24",width:"22",height:"22",fill:"none",stroke:"currentColor",strokeWidth:"2",children:O.jsx("path",{d:"M15 5l-7 7 7 7"})})}),O.jsx("button",{type:"button",className:"carousel__arrow carousel__arrow--next","aria-label":"Próximo cover",onClick:()=>x(s+1),children:O.jsx("svg",{viewBox:"0 0 24 24",width:"22",height:"22",fill:"none",stroke:"currentColor",strokeWidth:"2",children:O.jsx("path",{d:"M9 5l7 7-7 7"})})}),O.jsx("div",{className:"carousel__strip",ref:p,onPointerDown:T=>{const y=p.current;y!==null&&(m.current={x:T.clientX,scroll:y.scrollLeft,ativo:!0,capturado:!1})},onPointerMove:T=>{const y=p.current;if(y===null||!m.current.ativo)return;const S=T.clientX-m.current.x;if(!m.current.capturado){if(Math.abs(S)<vL)return;m.current.capturado=!0,y.setPointerCapture(T.pointerId)}y.scrollLeft=m.current.scroll-S},onPointerUp:T=>{const y=p.current,S=m.current.capturado;if(m.current.ativo=!1,m.current.capturado=!1,y===null)return;S&&y.hasPointerCapture(T.pointerId)&&y.releasePointerCapture(T.pointerId);const E=y.scrollLeft+y.clientWidth/2;let A=0,P=Number.POSITIVE_INFINITY;Array.from(y.children).forEach((D,U)=>{if(!(D instanceof HTMLElement))return;const I=D.offsetLeft+D.clientWidth/2,b=Math.abs(I-E);b<P&&(P=b,A=U)}),u(A)},children:_.map((T,y)=>{const S=y===s,E=e(T.key);return O.jsxs("article",{className:S?"carousel__card is-active":"carousel__card","data-cover-card":T.key,onClick:()=>x(y),children:[O.jsx("img",{src:T.thumb,alt:T.title,loading:y<3?"eager":"lazy",width:480,height:270}),O.jsxs("div",{className:"card__actions",children:[O.jsxs("button",{type:"button",className:E?"fav-react__btn fav-react__btn--small is-active":"fav-react__btn fav-react__btn--small","aria-pressed":E,"data-fav-key":T.key,onClick:A=>{A.stopPropagation(),a(T.key)},children:[O.jsx("span",{"aria-hidden":"true",children:E?"★":"☆"}),O.jsx("span",{className:"fav-react__label",children:"Favorita"}),O.jsx("span",{className:"fav-react__count","aria-hidden":"true",children:n(T.key)})]}),O.jsx(Nl,{scope:"song",target:T.key,label:T.title,size:36})]})]},T.key)})}),O.jsxs("div",{className:"carousel__meta",children:[O.jsxs("span",{className:"carousel__index",children:[String(s+1).padStart(2,"0")," / ",String(g).padStart(2,"0")]}),O.jsx("span",{className:"carousel__title",children:v.title}),O.jsxs("p",{className:"carousel__stats",children:[Ld(v.views)," views · ",v.totalReactions," reações · ",l_(v.lengthSeconds)," ·"," ",yM(v.publish)]}),O.jsx("a",{className:"carousel__cta",href:`/covers/${v.key}/`,children:"Abrir cover"})]}),O.jsx("div",{className:"carousel__dots",children:_.map((T,y)=>O.jsx("button",{type:"button",className:y===s?"carousel__dot is-active":"carousel__dot","aria-label":T.title,"aria-pressed":y===s,"data-i":y,onClick:()=>x(y)},T.key))}),O.jsx("p",{className:"carousel__hint",children:"Arraste, use as setas ou ← → para navegar"})]})}function SL(o){let e=o;const n=new Set,a=s=>{for(const u of[...n])u()};return{get:()=>e,set(s){Object.is(s,e)||(e=s,a())},update(s){this.set(s(e))},subscribe(s,u){let c=s(e);const d=()=>{const p=s(e);if(Object.is(p,c))return;const m=c;c=p,u(p,m)};return n.add(d),()=>{n.delete(d)}}}}const yL={hearts:{},ratings:{},pending:{}};function ML(){return SL(yL)}function fT(o,e){return o.hearts[e]??{count:0,mine:!1}}function dT(o,e){return o.ratings[e]??{avg:0,count:0,mine:0}}function EL(o,e){const n=o.mine,a=n>0?Math.max(1,o.count):o.count+1,s=(o.avg||0)*o.count,u=n>0?s-n+e:s+e;return{avg:Math.round(u/a*100)/100,count:a,mine:e}}function TL(o){const e=!o.mine;return{count:Math.max(0,o.count+(e?1:-1)),mine:e}}class bL{store;constructor(e=ML()){this.store=e}get state(){return this.store.get()}subscribe(e){return this.store.subscribe(n=>n,e)}async hydrate(e,n){if(e.length===0)return;const a=await va.gallery(e,n);a.ok&&this.store.update(s=>({...s,hearts:{...s.hearts,...a.value.hearts},ratings:{...s.ratings,...a.value.ratings}}))}async hydrateOne(e,n,a){const s=await va.community(e,n,a);if(!s.ok)return;const u=s.value;this.store.update(c=>({...c,hearts:u.hearts===void 0?c.hearts:{...c.hearts,[n]:u.hearts},ratings:u.ratings===void 0?c.ratings:{...c.ratings,[n]:u.ratings}}))}async toggleHeart(e){const n=fT(this.state,e.id),a=TL(n);this.store.update(u=>({...u,hearts:{...u.hearts,[e.id]:a},pending:{...u.pending,[e.id]:!0}}));const s=await va.setHeart({scope:e.scope,target:e.id,on:a.mine,visitorId:e.visitorId});this.store.update(u=>{const c={...u.pending};return delete c[e.id],s.ok?{...u,hearts:{...u.hearts,[e.id]:s.value.hearts},pending:c}:{...u,hearts:{...u.hearts,[e.id]:n},pending:c}})}async rate(e){const n=dT(this.state,e.id),a=EL(n,e.rating);this.store.update(u=>({...u,ratings:{...u.ratings,[e.id]:a}}));const s=await va.setRating({scope:e.scope,target:e.id,rating:e.rating,visitorId:e.visitorId});this.store.update(u=>s.ok?{...u,ratings:{...u.ratings,[e.id]:s.value.rating}}:{...u,ratings:{...u.ratings,[e.id]:n}})}async comment(e,n,a,s){const u=a.trim();return u.length===0?!1:(await va.comment({scope:e,target:n,body:u,visitorId:s})).ok}}const mM=new Map;function AL(o){let e=mM.get(o);return e===void 0&&(e=new bL,mM.set(o,e)),e}function RL(o,e){const n=Te.useMemo(()=>AL(o),[o]),a=Te.useSyncExternalStore(d=>n.subscribe(()=>d()),()=>n.state,()=>n.state),s=e.join(",");Te.useEffect(()=>{e.length!==0&&n.hydrate(e,Zs())},[n,s,e]);const u=Te.useCallback(d=>{n.toggleHeart({id:d,scope:o,visitorId:Zs()})},[n,o]),c=Te.useCallback((d,p)=>{p<1||p>5||n.rate({id:d,rating:p,scope:o,visitorId:Zs()})},[n,o]);return{hearts:d=>fT(a,d),ratings:d=>dT(a,d),toggleHeart:u,rate:c}}function Xu({html:o}){return O.jsx("span",{dangerouslySetInnerHTML:{__html:o}})}function cc({message:o}){return O.jsx("p",{className:"empty",children:o})}function hT({content:o}){const e=o.biography;return e===null?O.jsx(cc,{message:"Biografia indisponível — rode `npm run content`."}):O.jsxs("article",{className:"bio",children:[O.jsxs("header",{className:"bio__hero",children:[O.jsx("p",{className:"bio__eyebrow fade-up",children:e.eyebrow}),O.jsx("h1",{className:"bio__title fade-up",children:e.title}),O.jsx("p",{className:"hero__rule fade-up"}),O.jsx("p",{className:"bio__lead fade-up",children:O.jsx(Xu,{html:e.lead})}),O.jsx("ul",{className:"bio__stats fade-up",children:e.stats.map(n=>O.jsxs("li",{className:"stat",children:[O.jsx("b",{children:n.value})," ",O.jsx("span",{children:n.label})]},n.value))})]}),O.jsxs("div",{className:"bio__body",children:[e.timeline.map(n=>O.jsxs("section",{id:n.id,className:"bio__card bio__card--milestone reveal",children:[O.jsx("h2",{children:n.title}),n.paragraphs.map((a,s)=>O.jsx("p",{children:O.jsx(Xu,{html:a})},s)),n.href!==null&&n.href!==void 0?O.jsx("a",{href:n.href,rel:"noopener",children:"Ver fonte"}):null]},n.id)),O.jsxs("section",{className:"bio__card bio__wiki reveal",children:[O.jsxs("div",{className:"bio__wiki-head",children:[O.jsx("h2",{className:"bio__h2",children:e.wiki.title}),O.jsx("span",{className:"bio__tag",children:"Wikipédia"})]}),e.wiki.paragraphs.map((n,a)=>O.jsx("p",{children:O.jsx(Xu,{html:n})},a)),e.wiki.discography.length>0?O.jsxs(O.Fragment,{children:[O.jsx("h3",{children:"Discografia"}),O.jsx("ul",{children:e.wiki.discography.map((n,a)=>O.jsx("li",{children:n},a))})]}):null,e.wiki.externalLinks.length>0?O.jsxs(O.Fragment,{children:[O.jsx("h3",{children:"Links externos"}),O.jsx("ul",{children:e.wiki.externalLinks.map((n,a)=>O.jsx("li",{children:O.jsx("a",{href:n.href??"#",rel:"noopener",children:n.label})},a))})]}):null]}),e.references.length>0?O.jsxs("section",{className:"bio__card reveal",id:"referencias",children:[O.jsx("h2",{className:"bio__h2",children:"Referências"}),O.jsx("ol",{children:e.references.map((n,a)=>O.jsx("li",{children:n.href!==null?O.jsx("a",{href:n.href,rel:"noopener",children:n.text}):n.text},a))})]}):null]})]})}function pT({content:o}){const e=o.vision;return e===null?O.jsx(cc,{message:"Manifesto indisponível — rode `npm run content`."}):O.jsxs("article",{className:"vision",children:[O.jsx("h1",{className:"vision__title fade-up",children:e.title}),e.blocks.map((n,a)=>O.jsxs("section",{className:"vision__block reveal",children:[n.title.length>0?O.jsx("h2",{className:"vision__h2",children:n.title}):null,n.paragraphs.map((s,u)=>O.jsx("p",{children:O.jsx(Xu,{html:s})},u))]},a)),e.quotes.map((n,a)=>O.jsx("blockquote",{children:O.jsx(Xu,{html:n})},a))]})}function mT({catalog:o}){return O.jsxs(O.Fragment,{children:[O.jsxs("section",{className:"hero hero--compact",children:[O.jsx("h1",{className:"hero__title fade-up",children:"Covers vocais da MAPHRA"}),O.jsx("div",{className:"hero__rule fade-up"}),O.jsxs("div",{className:"hero__stats fade-up",children:[O.jsxs("div",{className:"stat",children:[O.jsx("b",{children:o.songs.length})," ",O.jsx("span",{children:"covers"})]}),O.jsxs("div",{className:"stat",children:[O.jsx("b",{children:o.songs.reduce((e,n)=>e+n.totalReactions,0)})," ",O.jsx("span",{children:"reações"})]})]})]}),O.jsx(xL,{catalog:o})]})}function _M({value:o,media:e,count:n,onRate:a}){return O.jsxs("div",{className:"photo__rating","data-rating":!0,children:[[1,2,3,4,5].map(s=>O.jsx("button",{type:"button",className:"photo__star","aria-pressed":o===s,"aria-label":`Dar nota ${s} de 5`,"data-rate":s,onClick:()=>a(s),children:o>=s?"★":"☆"},s)),O.jsx("span",{className:"photo__avg","aria-hidden":"true",children:n>0?`${e.toFixed(1)} (${n})`:""})]})}function CL({content:o}){const e=o.gallery,[n,a]=Te.useState(null),[s,u]=Te.useState(null),c=Te.useMemo(()=>e===null?[]:e.photos,[e]),d=Te.useMemo(()=>c.map(y=>y.id),[c]),{ratings:p,rate:m}=RL("gallery",d),_=Te.useMemo(()=>e===null?[]:n===null?e.photos:e.albums.find(y=>y.id===n)?.photos??[],[e,n]),g=s===null?-1:_.findIndex(y=>y.id===s),v=g>=0?_[g]:void 0,x=Te.useCallback(y=>{if(g<0||_.length===0)return;const S=(g+y+_.length)%_.length,E=_[S];E!==void 0&&u(E.id)},[g,_]);if(Te.useEffect(()=>{if(v===void 0)return;const y=S=>{S.key==="Escape"&&u(null),S.key==="ArrowLeft"&&x(-1),S.key==="ArrowRight"&&x(1)};return document.addEventListener("keydown",y),()=>document.removeEventListener("keydown",y)},[v,x]),e===null)return O.jsx(cc,{message:"Galeria indisponível — rode `npm run content`."});const T=n===null?e.albums:e.albums.filter(y=>y.id===n);return O.jsxs("article",{children:[O.jsx("h1",{className:"analysis__title fade-up",children:e.title}),O.jsxs("p",{className:"analysis__lead fade-up",children:[e.photos.length," fotos em ",e.albums.length," álbuns."]}),O.jsxs("nav",{className:"gal-albums album-tabs","aria-label":"Álbuns",children:[O.jsx("button",{type:"button",onClick:()=>a(null),"aria-pressed":n===null,children:"Todos"}),e.albums.map(y=>O.jsx("button",{type:"button",onClick:()=>a(y.id),"aria-pressed":n===y.id,children:y.id},y.id))]}),T.map(y=>O.jsxs("section",{children:[O.jsx("h2",{children:y.id}),y.description!==null?O.jsx("p",{className:"meta",children:y.description}):null,O.jsx("div",{className:"gal-grid",children:y.photos.map(S=>O.jsxs("figure",{className:"card photo-card","data-photo":S.id,children:[O.jsx("button",{type:"button",className:"photo",onClick:()=>u(S.id),"aria-label":`Ampliar ${S.alt}`,children:O.jsx("img",{src:S.src,alt:S.alt,loading:"lazy"})}),O.jsxs("div",{className:"photo-card__bar",children:[O.jsx(Nl,{scope:"gallery",target:S.id,label:S.alt,size:34}),O.jsx(_M,{value:p(S.id).mine,media:p(S.id).avg,count:p(S.id).count,onRate:E=>m(S.id,E)})]})]},S.id))})]},y.id)),v!==void 0?O.jsxs("div",{className:"gal-lightbox lightbox",role:"dialog","aria-modal":"true",onClick:()=>u(null),children:[O.jsx("button",{type:"button",className:"gal-lb__close lightbox__close",onClick:()=>u(null),"aria-label":"Fechar",children:"×"}),O.jsx("button",{type:"button",className:"gal-lb__nav gal-lb__nav--prev lightbox__nav lightbox__nav--prev","aria-label":"Foto anterior","data-prev":!0,onClick:y=>{y.stopPropagation(),x(-1)},children:"‹"}),O.jsx("button",{type:"button",className:"gal-lb__nav gal-lb__nav--next lightbox__nav lightbox__nav--next","aria-label":"Próxima foto","data-next":!0,onClick:y=>{y.stopPropagation(),x(1)},children:"›"}),O.jsx("img",{src:v.src,alt:v.alt,onClick:y=>y.stopPropagation()}),O.jsxs("p",{className:"lightbox__count","aria-live":"polite",children:[g+1," de ",_.length]}),O.jsxs("div",{className:"lightbox__bar",onClick:y=>y.stopPropagation(),children:[O.jsx(Nl,{scope:"gallery",target:v.id,label:v.alt,size:38}),O.jsx(_M,{value:p(v.id).mine,media:p(v.id).avg,count:p(v.id).count,onRate:y=>m(v.id,y)})]})]}):null]})}function wL({content:o}){const e=o.analysis;return e.length===0?O.jsx(cc,{message:"Nenhuma análise encontrada."}):O.jsxs("article",{className:"analysis",children:[O.jsx("h1",{className:"analysis__title fade-up",children:"Análises vocais"}),O.jsxs("p",{className:"analysis__lead fade-up",children:[e.reduce((n,a)=>n+a.entries.length,0)," vídeos de análise da voz da MAPHRA."]}),e.map(n=>O.jsxs("section",{className:"analysis-group reveal",children:[O.jsx("h2",{className:"analysis-group__title",children:n.entries[0]?.songKey??n.songKey}),O.jsx("ul",{children:n.entries.map(a=>O.jsxs("li",{children:[O.jsx("a",{href:`/analises/${a.id}/`,children:a.title})," ",O.jsxs("span",{className:"meta",children:["— ",a.channel,", ",Ld(a.views)," views"]})]},a.id))})]},n.songKey))]})}function NL({content:o}){const e=o.suggestions;return e.length===0?O.jsx(cc,{message:"Nenhuma sugestão encontrada."}):O.jsxs("article",{className:"suggestions",children:[O.jsx("h1",{className:"analysis__title fade-up",children:"Músicas para a MAPHRA cover"}),O.jsxs("p",{className:"analysis__lead fade-up",children:[e.length," músicas que combinam com a voz da MAPHRA."]}),O.jsx("div",{className:"grid",children:e.map(n=>O.jsxs("article",{className:"sug reveal",children:[O.jsx("h3",{children:O.jsx("a",{href:`/sugestoes/${n.id}/`,children:n.title})}),O.jsxs("p",{className:"meta",children:[n.artist," · ",n.year]}),O.jsx("p",{children:AA(n.why)})]},n.id))})]})}const B_=Object.freeze(Object.defineProperty({__proto__:null,AnalysesPage:wL,BiographyPage:hT,CoversPage:mT,GalleryPage:CL,SuggestionsPage:NL,VisionPage:pT},Symbol.toStringTag,{value:"Module"}));function DL({songKey:o}){const{isFavorite:e,votesFor:n,toggle:a,error:s}=cT(),u=e(o);return O.jsxs("div",{className:"fav-react",children:[O.jsxs("button",{type:"button",className:`fav-react__btn${u?" is-active":""}`,"aria-pressed":u,"data-fav-key":o,onClick:()=>a(o),children:[O.jsx("span",{"aria-hidden":"true",children:u?"★":"☆"}),O.jsx("span",{className:"fav-react__label",children:"Minha favorita"}),O.jsx("span",{className:"fav-react__count","aria-hidden":"true",children:n(o)})]}),O.jsx("p",{className:"fav-react__hint","data-fav-hint":!0,children:u?"Esta é a sua favorita. Salvar outra troca o voto.":"Só dá para ter uma favorita por vez."}),s===null?null:O.jsx("p",{className:"fav-react__error",role:"status",children:"não foi possível salvar a favorita agora"})]})}function LL({reactions:o,songKey:e,onSelect:n,selectedId:a}){return o.length===0?O.jsx("p",{className:"empty",children:"Sem reações registradas para este cover."}):O.jsx("ul",{className:"reaction-list","data-reactions":!0,children:o.map(s=>O.jsxs("li",{className:`reaction-list__item${a===s.id?" is-active":""}`,children:[O.jsx("button",{type:"button",className:"reaction-list__play","aria-pressed":a===s.id,"data-play":s.id,onClick:()=>n(s.id),children:"▶"}),O.jsx("a",{href:`/reacoes/${e}/${s.id}/`,children:s.title}),O.jsxs("span",{className:"meta",children:[" ","— ",s.channel," · ",Ld(s.views)," views · ",l_(s.lengthSeconds)]}),O.jsx(Nl,{scope:"reaction",target:s.id,label:s.title,size:32})]},s.id))})}function UL({catalog:o,songKey:e}){const n=o.songs.find(d=>d.key===e),[a,s]=Te.useState(null);if(Te.useEffect(()=>{s(null)},[e]),n===void 0)return O.jsxs("article",{children:[O.jsx("h1",{children:"Cover não encontrado"}),O.jsxs("p",{className:"lead",children:["Não existe cover ",O.jsx("code",{children:e})," no catálogo."]}),O.jsx("p",{children:O.jsx("a",{href:"/covers/",children:"Ver todos os covers"})})]});const u=n.reactions??[],c=a===null?u[0]:u.find(d=>d.id===a);return O.jsxs("article",{className:"watch","data-cover":n.key,children:[O.jsxs("nav",{className:"breadcrumbs","aria-label":"Trilha",children:[O.jsx("a",{href:"/",children:"Início"})," / ",O.jsx("a",{href:"/covers/",children:"Covers"})," / ",O.jsx("span",{children:n.title})]}),O.jsxs("header",{className:"watch__aside fade-up",children:[O.jsx("img",{src:n.thumb,alt:n.title,width:480,height:270}),O.jsxs("div",{children:[O.jsx("h1",{children:n.title}),O.jsxs("p",{className:"meta",children:[n.artist," · ",Ld(n.views)," views · ",n.totalReactions," reações · ",l_(n.lengthSeconds)]}),O.jsxs("p",{className:"meta",children:["Publicado em ",yM(n.publish)]}),O.jsxs("div",{className:"cover-page__actions",children:[O.jsx(DL,{songKey:n.key}),O.jsx(Nl,{scope:"song",target:n.key,label:n.title,size:52,className:"heart-like--cover"})]})]})]}),c===void 0?null:O.jsx("div",{className:"player","data-player":!0,children:O.jsx("iframe",{src:c.embed,title:c.title,loading:"lazy",allowFullScreen:!0})}),O.jsxs("section",{className:"watch__stats",children:[O.jsxs("h2",{children:["Reações (",u.length,")"]}),O.jsx(LL,{reactions:u,songKey:n.key,selectedId:c?.id??null,onSelect:s})]}),O.jsx("p",{children:O.jsx("a",{href:`/covers/${n.key}.html`,children:"Abrir a página estática completa"})})]})}function OL({favorite:o,nick:e}){if(o==null)return null;const n=e==null||e.length===0?"":` de @${e}`,a=o.votes===1?"1 pessoa":`${o.votes} pessoas`;return O.jsxs("section",{className:"profile-favorite","data-profile-favorite":o.id,children:[O.jsxs("h2",{children:["Favorita",n]}),O.jsxs("div",{className:"profile-favorite__row",children:[O.jsx("img",{src:o.image,alt:o.title,width:160,height:90,loading:"lazy"}),O.jsxs("p",{children:[O.jsx("strong",{children:o.title}),O.jsxs("span",{className:"meta",children:[" ","· ",o.artist," · ",a]})]})]}),O.jsxs("p",{children:[O.jsx("a",{href:`/covers/${encodeURIComponent(o.id)}/`,children:"Ouvir no app"})," ·"," ",O.jsx("a",{href:o.page,children:"Ver no site"})," ·"," ",O.jsx("a",{href:o.youtubeUrl,target:"_blank",rel:"noopener noreferrer",children:"YouTube"})]})]})}function PL(o){if(typeof o!="object"||o===null)return null;const e=o,n=e.profile;if(typeof n!="object"||n===null)return null;const a=n;if(typeof a.nick!="string")return null;const s=e.favorite,u={nick:typeof a.nick=="string"?a.nick:null,displayName:typeof a.displayName=="string"?a.displayName:null,bio:typeof a.bio=="string"?a.bio:null,country:typeof a.country=="string"?a.country:null,isPrivate:a.isPrivate===!0},c=Array.isArray(e.arts)?e.arts:[],d=Array.isArray(e.songs)?e.songs:[];return{profile:u,favorite:typeof s=="object"&&s!==null?s:null,arts:c,songs:d}}function IL({nick:o}){const[e,n]=Te.useState({kind:"loading"});if(Te.useEffect(()=>{const d=new AbortController;return n({kind:"loading"}),va.publicProfile(o,d.signal).then(p=>{if(d.signal.aborted)return;if(!p.ok){n({kind:"erro",mensagem:p.error.status===404?"Perfil indisponível (pode não existir ou ser privado).":"Não foi possível carregar o perfil agora."});return}const m=PL(p.value);if(m===null){n({kind:"erro",mensagem:"Resposta de perfil inesperada."});return}n({kind:"ok",dados:m})}),()=>d.abort()},[o]),e.kind==="loading")return O.jsx("p",{className:"empty",children:"Carregando perfil…"});if(e.kind==="erro")return O.jsxs("article",{children:[O.jsx("h1",{children:"Perfil"}),O.jsx("p",{className:"empty","data-profile-error":!0,children:e.mensagem})]});const{profile:a,favorite:s,arts:u,songs:c}=e.dados;return O.jsxs("article",{className:"profile","data-profile":a.nick??o,children:[O.jsxs("header",{children:[O.jsx("h1",{children:a.displayName??a.nick}),a.nick===null?null:O.jsxs("p",{className:"meta",children:["@",a.nick]}),a.bio===null||a.bio.length===0?null:O.jsx("p",{className:"lead",children:a.bio})]}),O.jsx(OL,{favorite:s,nick:a.nick}),c===void 0||c.length===0?null:O.jsxs("section",{children:[O.jsx("h2",{children:"Músicas deste perfil"}),O.jsx("ul",{children:c.map(d=>O.jsxs("li",{children:[O.jsx("a",{href:`/covers/${d.key}/`,children:d.title}),d.artist===void 0?null:O.jsxs("span",{className:"meta",children:[" — ",d.artist]})]},d.key))})]}),u===void 0||u.length===0?null:O.jsxs("section",{children:[O.jsxs("h2",{children:["Artes (",u.length,")"]}),O.jsx("div",{className:"grid",children:u.map(d=>O.jsxs("figure",{className:"card",children:[O.jsx("img",{src:`/api/profiles/${encodeURIComponent(a.nick??o)}/arts/${encodeURIComponent(d.id)}/img`,alt:d.title??"arte",loading:"lazy"}),d.title===null||d.title===void 0?null:O.jsx("figcaption",{children:d.title}),O.jsx(Nl,{scope:"gallery",target:d.id,label:d.title??"arte do perfil",size:34})]},d.id))})]})]})}const FL="/assets/search-index.json",zL=40;function BL(o,e,n){const a=(o.tags??[]).map(t0),s=t0([o.title,o.description,o.content??""].join(" "));return e.startsWith("#")?a.some(u=>u===n||u.startsWith(n)):s.includes(n)||a.some(u=>u.includes(n))}function HL(){return Array.from(document.querySelectorAll("[data-searchable]")).map(o=>{const e=o.dataset.searchable??o.textContent??"",n=(e.match(/#[A-Za-z0-9_-]+/g)??[]).map(c=>c.slice(1)),a=o.closest("article"),s=a?.id!==void 0&&a.id.length>0?`#${a.id}`:location.pathname;return{type:"Nesta página",title:o.querySelector("h1,h2,h3")?.textContent??"Conteúdo",description:e.slice(0,140),content:e,tags:n,url:s}})}function GL(o){const e=new Set,n=[];for(const a of o){const s=`${a.url}|${a.title}`;if(!e.has(s)&&(e.add(s),n.push(a),n.length>=zL))break}return n}function VL(o){const[e,n]=o.split("?"),a=(e??"").replace(/^\.?\//,"").split("#")[0]??"";if(a===""||a==="index.html")return"/app/";if(a==="blog.html"){const s=new URLSearchParams(n??"").get("article");return s===null?"/blog.html":`/blog/${encodeURIComponent(s)}/`}if(a==="galeria.html")return"/app/galeria/";if(a==="perfil.html")return"/app/timeline/";if(["biografia.html","visao.html","rankings.html","convidados.html","conta.html"].includes(a)){const s=a.replace(".html","");return s==="convidados"||s==="rankings"||s==="conta"?"/app/":`/app/${s}/`}return`/app/covers/${encodeURIComponent(a.replace(/\.html$/,""))}/`}function kL({onPick:o}){const[e,n]=Te.useState(""),[a,s]=Te.useState([]),[u,c]=Te.useState([]),[d,p]=Te.useState(!1),m=Te.useRef(null),_=Te.useRef(0);Te.useEffect(()=>{let x=!0;return Bu(FL,[]).then(T=>{x&&s(T)}),()=>{x=!1}},[]),Te.useEffect(()=>{const x=e.trim();if(x.length<2){c([]);return}const T=++_.current;va.searchPosts(x).then(y=>{if(T!==_.current||!y.ok)return;const S=y.value.posts;c(S.map(E=>({type:"Post da comunidade",title:E.title,description:E.body.slice(0,160),content:E.body,tags:E.tags,url:E.nick!==null?`/perfil/${encodeURIComponent(E.nick)}/`:"/timeline/"})))})},[e]);const g=Te.useMemo(()=>{const x=e.trim();if(x.length===0)return[];const T=t0(x.replace(/^#/,"")),y=a.filter(S=>BL(S,x,T));return GL([...y,...HL(),...u])},[e,a,u]);Te.useEffect(()=>{if(!d)return;const x=T=>{const y=T.target;y instanceof Node&&m.current?.contains(y)===!0||p(!1)};return document.addEventListener("click",x),()=>document.removeEventListener("click",x)},[d]);const v=Te.useCallback(x=>{if(p(!1),o!==void 0){o(x);return}window.history.pushState({},"",VL(x.url)),window.dispatchEvent(new PopStateEvent("popstate"))},[o]);return O.jsxs("div",{className:"search",ref:m,children:[O.jsx("input",{id:"q",type:"search",className:"search__input",placeholder:"Buscar covers, reações, análises, posts…","aria-label":"Busca universal",value:e,onChange:x=>{n(x.target.value),p(!0)},onKeyDown:x=>{if(x.key==="Escape"&&(n(""),p(!1)),x.key==="Enter"){const T=g[0];T!==void 0&&v(T)}},onFocus:()=>p(!0)}),d&&e.trim().length>0?O.jsx("div",{className:"search__results",role:"region","aria-live":"polite","data-search-results":!0,children:g.length===0?O.jsxs("p",{className:"search__empty",children:["Nada encontrado para “",e.trim(),"”."]}):O.jsx("ul",{children:g.map((x,T)=>O.jsx("li",{children:O.jsxs("button",{type:"button",onClick:()=>v(x),children:[O.jsx("span",{className:"search__type",children:x.type}),O.jsx("span",{className:"search__title",children:x.title}),O.jsx("span",{className:"search__desc",children:x.description})]})},`${x.url}|${x.title}|${T}`))})}):null]})}function XL(){const[o,e]=Te.useState(()=>MA()),n=Te.useCallback(()=>{const a=o==="pt"?"en":"pt";EA(a),e(a),SM()},[o]);return O.jsxs("button",{type:"button",className:"lang-switch",onClick:n,"aria-label":e0("nav.account"),children:[O.jsx("span",{className:o==="pt"?"is-active":void 0,children:"PT"}),O.jsx("span",{className:"lang-switch__sep","aria-hidden":"true",children:"/"}),O.jsx("span",{className:o==="en"?"is-active":void 0,children:"EN"})]})}function qL({links:o,path:e}){const[n,a]=Te.useState(!1),s=Te.useRef(null);return Te.useEffect(()=>{a(!1)},[e]),Te.useEffect(()=>{if(!n)return;const u=c=>{c.key==="Escape"&&a(!1)};return document.addEventListener("keydown",u),()=>document.removeEventListener("keydown",u)},[n]),O.jsxs(O.Fragment,{children:[O.jsxs("button",{type:"button",className:"menu-toggle","aria-expanded":n,"aria-controls":"menu-mobile","aria-label":n?"Fechar menu":"Abrir menu",onClick:()=>a(u=>!u),children:[O.jsx("span",{"aria-hidden":"true"}),O.jsx("span",{"aria-hidden":"true"}),O.jsx("span",{"aria-hidden":"true"})]}),O.jsx("div",{id:"menu-mobile",ref:s,className:n?"menu-drawer is-open":"menu-drawer",hidden:!n,children:O.jsx("nav",{className:"nav","aria-label":"Principal (mobile)",children:o.map(u=>O.jsx("a",{href:u.href,className:e===u.href?"is-active":void 0,"aria-current":e===u.href?"page":void 0,children:u.label},u.href))})})]})}function WL(){const{path:o}=Dd();Te.useEffect(()=>{let e=null,n=!1;const a=()=>{if(n||e!==null)return;const c=Array.from(document.querySelectorAll(".reveal, .fade-up"));if(c.length===0)return;if(!("IntersectionObserver"in window)){for(const p of c)p.classList.add("in");return}const d=new IntersectionObserver(p=>{for(const m of p)m.isIntersecting&&(m.target.classList.add("in"),d.unobserve(m.target))},{threshold:.03,rootMargin:"0px 0px 10% 0px"});e=d,c.forEach((p,m)=>{const _=p;if(_.style.getPropertyValue("--d")===""){const g=Math.min(m%8,7)*.07;_.style.setProperty("--d",`${g.toFixed(2)}s`)}d.observe(_)})};a();const s=window.setTimeout(a,60),u=window.setTimeout(a,400);return()=>{n=!0,window.clearTimeout(s),window.clearTimeout(u),e?.disconnect()}},[o])}const YL=Te.lazy(()=>ic(()=>Promise.resolve().then(()=>B_),void 0,import.meta.url).then(o=>({default:o.GalleryPage}))),jL=Te.lazy(()=>ic(()=>Promise.resolve().then(()=>B_),void 0,import.meta.url).then(o=>({default:o.AnalysesPage}))),ZL=Te.lazy(()=>ic(()=>import("./mcp-62lfEppx.js"),[],import.meta.url).then(o=>({default:o.McpPanel}))),KL=Te.lazy(()=>ic(()=>Promise.resolve().then(()=>B_),void 0,import.meta.url).then(o=>({default:o.SuggestionsPage}))),QL=Te.lazy(()=>ic(()=>import("./timeline-CUNqY3xR.js"),[],import.meta.url).then(o=>({default:o.TimelinePage})));function JL(){const[o,e]=Te.useState({catalog:cA,content:$m});return Te.useEffect(()=>{let n=!0;return Promise.all([fA(),hA()]).then(([a,s])=>{n&&e({catalog:a,content:s})}),()=>{n=!1}},[]),o}function $L(o){return{generatedAt:o.generatedAt,channel:{name:"MAPHRA",channelId:"",avatar:null},totals:{songs:o.songs.length,reactions:0,views:0},songs:o.songs}}const eU=[{href:"/",label:"Início"},{href:"/covers/",label:"Covers"},{href:"/biografia/",label:"Biografia"},{href:"/visao/",label:"Minha visão"},{href:"/galeria/",label:"Galeria"},{href:"/analises/",label:"Análises"},{href:"/sugestoes/",label:"Sugestões"},{href:"/timeline/",label:"Posts"},{href:"/mcp/",label:"MCP"}];function tU(){const{path:o}=Dd(),e=eU;return O.jsxs("header",{className:"site-header",children:[O.jsx("a",{className:"brand",href:"/",children:O.jsx("span",{className:"brand__wordmark",children:"maphrasquad"})}),O.jsx("nav",{className:"nav","aria-label":"Principal",children:e.map(n=>O.jsx("a",{href:n.href,className:o===n.href?"is-active":void 0,"aria-current":o===n.href?"page":void 0,children:n.label},n.href))}),O.jsxs("div",{className:"header-right",children:[O.jsx(kL,{}),O.jsx(XL,{}),O.jsx(qL,{links:e,path:o})]})]})}function nU({path:o}){return O.jsxs("article",{children:[O.jsx("h1",{children:"Página não encontrada"}),O.jsxs("p",{className:"lead",children:["A rota ",O.jsx("code",{children:o})," não existe neste app. Os links do menu levam ao conteúdo disponível."]}),O.jsxs("ul",{children:[O.jsx("li",{children:O.jsx("a",{href:"/covers/",children:"Covers"})}),O.jsx("li",{children:O.jsx("a",{href:"/biografia/",children:"Biografia"})}),O.jsx("li",{children:O.jsx("a",{href:"/galeria/",children:"Galeria"})})]})]})}function iU(){const{path:o}=Dd(),{catalog:e,content:n}=JL(),a=$L(e);if(o==="/"||o==="/covers/")return O.jsx(mT,{catalog:a});if(o==="/biografia/")return O.jsx(hT,{content:n});if(o==="/visao/")return O.jsx(pT,{content:n});if(o==="/galeria/")return O.jsx(Te.Suspense,{fallback:O.jsx("p",{children:"Carregando galeria…"}),children:O.jsx(YL,{content:n})});if(o==="/analises/")return O.jsx(Te.Suspense,{fallback:O.jsx("p",{children:"Carregando análises…"}),children:O.jsx(jL,{content:n})});if(o==="/mcp/")return O.jsx(Te.Suspense,{fallback:O.jsx("p",{children:"Carregando MCP…"}),children:O.jsx(ZL,{})});if(o==="/sugestoes/")return O.jsx(Te.Suspense,{fallback:O.jsx("p",{children:"Carregando sugestões…"}),children:O.jsx(KL,{content:n})});const s=o.match(/^\/covers\/([^/]+)\/$/);if(s!==null&&s[1]!==void 0)return O.jsx(UL,{catalog:a,songKey:s[1]});const u=o.match(/^\/perfil\/([a-z0-9_-]{2,32})\/$/);if(u!==null&&u[1]!==void 0)return O.jsx(IL,{nick:u[1]});if(o==="/timeline/")return O.jsx(Te.Suspense,{fallback:O.jsx("p",{children:"Carregando posts…"}),children:O.jsx(QL,{catalog:e})});const c=o.match(/^\/(covers|reacoes|analises|sugestoes|blog)\/([^/]+)\/$/);return c!==null?O.jsxs("article",{children:[O.jsx("h1",{children:"Conteúdo gerado"}),O.jsx("p",{className:"lead",children:"Esta rota é servida pelo HTML estático gerado. Abra o arquivo correspondente para ver a página completa com reações e player."}),O.jsx("p",{children:O.jsx("a",{href:`/${c[1]}/${c[2]}.html`,children:"Abrir versão estática"})})]}):O.jsx(nU,{path:o})}function aU(o){return o==="/"||o==="/covers/"?{body:"page-fixed",main:"index"}:{body:"",main:""}}function rU(){const{path:o}=Dd(),e=aU(o);return WL(),Te.useEffect(()=>{const n=document.body;return n.className=e.body,document.documentElement.classList.toggle("no-scroll",e.body==="page-fixed"),()=>{n.className="",document.documentElement.classList.remove("no-scroll")}},[e.body]),O.jsxs(O.Fragment,{children:[O.jsx(tU,{}),O.jsx("main",{className:e.main===""?void 0:e.main,children:O.jsx(iU,{})}),O.jsxs("footer",{className:"site-footer",children:[O.jsxs("svg",{className:"crest",viewBox:"0 0 40 40",fill:"none",stroke:"currentColor",strokeWidth:"1","aria-hidden":"true",children:[O.jsx("path",{d:"M20 3l14 7v12c0 8-6 12-14 15C12 34 6 30 6 22V10z"}),O.jsx("path",{d:"M14 27V13l6 8 6-8v14"})]}),O.jsxs("nav",{className:"footer__nav",children:[O.jsx("a",{href:"/galeria/",children:"Galeria"}),O.jsx("span",{className:"footer__sep",children:"·"}),O.jsx("a",{href:"/biografia/",children:"Biografia"}),O.jsx("span",{className:"footer__sep",children:"·"}),O.jsx("a",{href:"/covers/",children:"Covers"})]}),O.jsxs("p",{className:"footer__legal",children:["© ",new Date().getFullYear()," maphrasquad — arquivo não oficial de fãs."]})]})]})}function sU(){return O.jsx(sA,{children:O.jsx(rU,{})})}const gM=document.getElementById("root");gM!==null&&rA.createRoot(gM).render(O.jsx(sU,{}));export{Nl as H,va as a,Ld as c,l_ as d,O as j,Te as r};
//# sourceMappingURL=app-DgpgAc-A.js.map
