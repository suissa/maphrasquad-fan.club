(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))a(s);new MutationObserver(s=>{for(const u of s)if(u.type==="childList")for(const c of u.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&a(c)}).observe(document,{childList:!0,subtree:!0});function n(s){const u={};return s.integrity&&(u.integrity=s.integrity),s.referrerPolicy&&(u.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?u.credentials="include":s.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function a(s){if(s.ep)return;s.ep=!0;const u=n(s);fetch(s.href,u)}})();const pA="modulepreload",mA=function(o,t){return new URL(o,t).href},iy={},uc=function(t,n,a){let s=Promise.resolve();if(n&&n.length>0){let m=function(g){return Promise.all(g.map(_=>Promise.resolve(_).then(v=>({status:"fulfilled",value:v}),v=>({status:"rejected",reason:v}))))};const c=document.getElementsByTagName("link"),d=document.querySelector("meta[property=csp-nonce]"),p=d?.nonce||d?.getAttribute("nonce");s=m(n.map(g=>{if(g=mA(g,a),g in iy)return;iy[g]=!0;const _=g.endsWith(".css"),v=_?'[rel="stylesheet"]':"";if(a)for(let b=c.length-1;b>=0;b--){const M=c[b];if(M.href===g&&(!_||M.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${g}"]${v}`))return;const x=document.createElement("link");if(x.rel=_?"stylesheet":pA,_||(x.as="script"),x.crossOrigin="",x.href=g,p&&x.setAttribute("nonce",p),document.head.appendChild(x),_)return new Promise((b,M)=>{x.addEventListener("load",b),x.addEventListener("error",()=>M(new Error(`Unable to preload CSS for ${g}`)))})}))}function u(c){const d=new Event("vite:preloadError",{cancelable:!0});if(d.payload=c,window.dispatchEvent(d),!d.defaultPrevented)throw c}return s.then(c=>{for(const d of c||[])d.status==="rejected"&&u(d.reason);return t().catch(u)})};var mm={exports:{}},Nu={};var ay;function gA(){if(ay)return Nu;ay=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function n(a,s,u){var c=null;if(u!==void 0&&(c=""+u),s.key!==void 0&&(c=""+s.key),"key"in s){u={};for(var d in s)d!=="key"&&(u[d]=s[d])}else u=s;return s=u.ref,{$$typeof:o,type:a,key:c,ref:s!==void 0?s:null,props:u}}return Nu.Fragment=t,Nu.jsx=n,Nu.jsxs=n,Nu}var ry;function _A(){return ry||(ry=1,mm.exports=gA()),mm.exports}var I=_A(),gm={exports:{}},pe={};var sy;function vA(){if(sy)return pe;sy=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),a=Symbol.for("react.strict_mode"),s=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),c=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),v=Symbol.for("react.view_transition"),x=Symbol.iterator;function b(L){return L===null||typeof L!="object"?null:(L=x&&L[x]||L["@@iterator"],typeof L=="function"?L:null)}var M={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,E={};function R(L,J,Mt){this.props=L,this.context=J,this.refs=E,this.updater=Mt||M}R.prototype.isReactComponent={},R.prototype.setState=function(L,J){if(typeof L!="object"&&typeof L!="function"&&L!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,L,J,"setState")},R.prototype.forceUpdate=function(L){this.updater.enqueueForceUpdate(this,L,"forceUpdate")};function U(){}U.prototype=R.prototype;function C(L,J,Mt){this.props=L,this.context=J,this.refs=E,this.updater=Mt||M}var P=C.prototype=new U;P.constructor=C,S(P,R.prototype),P.isPureReactComponent=!0;var F=Array.isArray;function T(){}var w={H:null,A:null,T:null,S:null},z=Object.prototype.hasOwnProperty;function B(L,J,Mt){var At=Mt.ref;return{$$typeof:o,type:L,key:J,ref:At!==void 0?At:null,props:Mt}}function q(L,J){return B(L.type,J,L.props)}function Q(L){return typeof L=="object"&&L!==null&&L.$$typeof===o}function at(L){var J={"=":"=0",":":"=2"};return"$"+L.replace(/[=:]/g,function(Mt){return J[Mt]})}var G=/\/+/g;function $(L,J){return typeof L=="object"&&L!==null&&L.key!=null?at(""+L.key):J.toString(36)}function V(L){switch(L.status){case"fulfilled":return L.value;case"rejected":throw L.reason;default:switch(typeof L.status=="string"?L.then(T,T):(L.status="pending",L.then(function(J){L.status==="pending"&&(L.status="fulfilled",L.value=J)},function(J){L.status==="pending"&&(L.status="rejected",L.reason=J)})),L.status){case"fulfilled":return L.value;case"rejected":throw L.reason}}throw L}function k(L,J,Mt,At,St){var Dt=typeof L;(Dt==="undefined"||Dt==="boolean")&&(L=null);var Zt=!1;if(L===null)Zt=!0;else switch(Dt){case"bigint":case"string":case"number":Zt=!0;break;case"object":switch(L.$$typeof){case o:case t:Zt=!0;break;case g:return Zt=L._init,k(Zt(L._payload),J,Mt,At,St)}}if(Zt)return St=St(L),Zt=At===""?"."+$(L,0):At,F(St)?(Mt="",Zt!=null&&(Mt=Zt.replace(G,"$&/")+"/"),k(St,J,Mt,"",function(ge){return ge})):St!=null&&(Q(St)&&(St=q(St,Mt+(St.key==null||L&&L.key===St.key?"":(""+St.key).replace(G,"$&/")+"/")+Zt)),J.push(St)),1;Zt=0;var Rt=At===""?".":At+":";if(F(L))for(var Vt=0;Vt<L.length;Vt++)At=L[Vt],Dt=Rt+$(At,Vt),Zt+=k(At,J,Mt,Dt,St);else if(Vt=b(L),typeof Vt=="function")for(L=Vt.call(L),Vt=0;!(At=L.next()).done;)At=At.value,Dt=Rt+$(At,Vt++),Zt+=k(At,J,Mt,Dt,St);else if(Dt==="object"){if(typeof L.then=="function")return k(V(L),J,Mt,At,St);throw J=String(L),Error("Objects are not valid as a React child (found: "+(J==="[object Object]"?"object with keys {"+Object.keys(L).join(", ")+"}":J)+"). If you meant to render a collection of children, use an array instead.")}return Zt}function st(L,J,Mt){if(L==null)return L;var At=[],St=0;return k(L,At,"","",function(Dt){return J.call(Mt,Dt,St++)}),At}function nt(L){if(L._status===-1){var J=L._result,Mt=J();Mt.then(function(At){(L._status===0||L._status===-1)&&(L._status=1,L._result=At,Mt.status===void 0&&(Mt.status="fulfilled",Mt.value=At))},function(At){(L._status===0||L._status===-1)&&(L._status=2,L._result=At,Mt.status===void 0&&(Mt.status="rejected",Mt.reason=At))}),L._status===-1&&(L._status=0,L._result=Mt)}if(L._status===1)return L._result.default;throw L._result}var ut=typeof reportError=="function"?reportError:function(L){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var J=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof L=="object"&&L!==null&&typeof L.message=="string"?String(L.message):String(L),error:L});if(!window.dispatchEvent(J))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",L);return}console.error(L)};function yt(L){var J=w.T,Mt={};Mt.types=J!==null?J.types:null,w.T=Mt;try{var At=L(),St=w.S;St!==null&&St(Mt,At),typeof At=="object"&&At!==null&&typeof At.then=="function"&&At.then(T,ut)}catch(Dt){ut(Dt)}finally{J!==null&&Mt.types!==null&&(J.types=Mt.types),w.T=J}}function Ht(L){var J=w.T;if(J!==null){var Mt=J.types;Mt===null?J.types=[L]:Mt.indexOf(L)===-1&&Mt.push(L)}else yt(Ht.bind(null,L))}var te={map:st,forEach:function(L,J,Mt){st(L,function(){J.apply(this,arguments)},Mt)},count:function(L){var J=0;return st(L,function(){J++}),J},toArray:function(L){return st(L,function(J){return J})||[]},only:function(L){if(!Q(L))throw Error("React.Children.only expected to receive a single React element child.");return L}};return pe.Activity=_,pe.Children=te,pe.Component=R,pe.Fragment=n,pe.Profiler=s,pe.PureComponent=C,pe.StrictMode=a,pe.Suspense=p,pe.ViewTransition=v,pe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=w,pe.__COMPILER_RUNTIME={__proto__:null,c:function(L){return w.H.useMemoCache(L)}},pe.addTransitionType=Ht,pe.cache=function(L){return function(){return L.apply(null,arguments)}},pe.cacheSignal=function(){return null},pe.cloneElement=function(L,J,Mt){if(L==null)throw Error("The argument must be a React element, but you passed "+L+".");var At=S({},L.props),St=L.key;if(J!=null)for(Dt in J.key!==void 0&&(St=""+J.key),J)!z.call(J,Dt)||Dt==="key"||Dt==="__self"||Dt==="__source"||Dt==="ref"&&J.ref===void 0||(At[Dt]=J[Dt]);var Dt=arguments.length-2;if(Dt===1)At.children=Mt;else if(1<Dt){for(var Zt=Array(Dt),Rt=0;Rt<Dt;Rt++)Zt[Rt]=arguments[Rt+2];At.children=Zt}return B(L.type,St,At)},pe.createContext=function(L){return L={$$typeof:c,_currentValue:L,_currentValue2:L,_threadCount:0,Provider:null,Consumer:null},L.Provider=L,L.Consumer={$$typeof:u,_context:L},L},pe.createElement=function(L,J,Mt){var At,St={},Dt=null;if(J!=null)for(At in J.key!==void 0&&(Dt=""+J.key),J)z.call(J,At)&&At!=="key"&&At!=="__self"&&At!=="__source"&&(St[At]=J[At]);var Zt=arguments.length-2;if(Zt===1)St.children=Mt;else if(1<Zt){for(var Rt=Array(Zt),Vt=0;Vt<Zt;Vt++)Rt[Vt]=arguments[Vt+2];St.children=Rt}if(L&&L.defaultProps)for(At in Zt=L.defaultProps,Zt)St[At]===void 0&&(St[At]=Zt[At]);return B(L,Dt,St)},pe.createRef=function(){return{current:null}},pe.forwardRef=function(L){return{$$typeof:d,render:L}},pe.isValidElement=Q,pe.lazy=function(L){return{$$typeof:g,_payload:{_status:-1,_result:L},_init:nt}},pe.memo=function(L,J){return{$$typeof:m,type:L,compare:J===void 0?null:J}},pe.startTransition=yt,pe.unstable_useCacheRefresh=function(){return w.H.useCacheRefresh()},pe.use=function(L){return w.H.use(L)},pe.useActionState=function(L,J,Mt){return w.H.useActionState(L,J,Mt)},pe.useCallback=function(L,J){return w.H.useCallback(L,J)},pe.useContext=function(L){return w.H.useContext(L)},pe.useDebugValue=function(){},pe.useDeferredValue=function(L,J){return w.H.useDeferredValue(L,J)},pe.useEffect=function(L,J){return w.H.useEffect(L,J)},pe.useEffectEvent=function(L){return w.H.useEffectEvent(L)},pe.useId=function(){return w.H.useId()},pe.useImperativeHandle=function(L,J,Mt){return w.H.useImperativeHandle(L,J,Mt)},pe.useInsertionEffect=function(L,J){return w.H.useInsertionEffect(L,J)},pe.useLayoutEffect=function(L,J){return w.H.useLayoutEffect(L,J)},pe.useMemo=function(L,J){return w.H.useMemo(L,J)},pe.useOptimistic=function(L,J){return w.H.useOptimistic(L,J)},pe.useReducer=function(L,J,Mt){return w.H.useReducer(L,J,Mt)},pe.useRef=function(L){return w.H.useRef(L)},pe.useState=function(L){return w.H.useState(L)},pe.useSyncExternalStore=function(L,J,Mt){return w.H.useSyncExternalStore(L,J,Mt)},pe.useTransition=function(){return w.H.useTransition()},pe.version="19.3.1",pe}var oy;function pg(){return oy||(oy=1,gm.exports=vA()),gm.exports}var bt=pg(),_m={exports:{}},Du={},vm={exports:{}},xm={};var ly;function xA(){return ly||(ly=1,(function(o){function t(V,k){var st=V.length;V.push(k);t:for(;0<st;){var nt=st-1>>>1,ut=V[nt];if(0<s(ut,k))V[nt]=k,V[st]=ut,st=nt;else break t}}function n(V){return V.length===0?null:V[0]}function a(V){if(V.length===0)return null;var k=V[0],st=V.pop();if(st!==k){V[0]=st;t:for(var nt=0,ut=V.length,yt=ut>>>1;nt<yt;){var Ht=2*(nt+1)-1,te=V[Ht],L=Ht+1,J=V[L];if(0>s(te,st))L<ut&&0>s(J,te)?(V[nt]=J,V[L]=st,nt=L):(V[nt]=te,V[Ht]=st,nt=Ht);else if(L<ut&&0>s(J,st))V[nt]=J,V[L]=st,nt=L;else break t}}return k}function s(V,k){var st=V.sortIndex-k.sortIndex;return st!==0?st:V.id-k.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;o.unstable_now=function(){return u.now()}}else{var c=Date,d=c.now();o.unstable_now=function(){return c.now()-d}}var p=[],m=[],g=1,_=null,v=3,x=!1,b=!1,M=!1,S=!1,E=typeof setTimeout=="function"?setTimeout:null,R=typeof clearTimeout=="function"?clearTimeout:null,U=typeof setImmediate<"u"?setImmediate:null;function C(V){for(var k=n(m);k!==null;){if(k.callback===null)a(m);else if(k.startTime<=V)a(m),k.sortIndex=k.expirationTime,t(p,k);else break;k=n(m)}}function P(V){if(M=!1,C(V),!b)if(n(p)!==null)b=!0,F||(F=!0,Q());else{var k=n(m);k!==null&&$(P,k.startTime-V)}}var F=!1,T=-1,w=5,z=-1;function B(){return S?!0:!(o.unstable_now()-z<w)}function q(){if(S=!1,F){var V=o.unstable_now();z=V;var k=!0;try{t:{b=!1,M&&(M=!1,R(T),T=-1),x=!0;var st=v;try{e:{for(C(V),_=n(p);_!==null&&!(_.expirationTime>V&&B());){var nt=_.callback;if(typeof nt=="function"){_.callback=null,v=_.priorityLevel;var ut=nt(_.expirationTime<=V);if(V=o.unstable_now(),typeof ut=="function"){_.callback=ut,C(V),k=!0;break e}_===n(p)&&a(p),C(V)}else a(p);_=n(p)}if(_!==null)k=!0;else{var yt=n(m);yt!==null&&$(P,yt.startTime-V),k=!1}}break t}finally{_=null,v=st,x=!1}k=void 0}}finally{k?Q():F=!1}}}var Q;if(typeof U=="function")Q=function(){U(q)};else if(typeof MessageChannel<"u"){var at=new MessageChannel,G=at.port2;at.port1.onmessage=q,Q=function(){G.postMessage(null)}}else Q=function(){E(q,0)};function $(V,k){T=E(function(){V(o.unstable_now())},k)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(V){V.callback=null},o.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):w=0<V?Math.floor(1e3/V):5},o.unstable_getCurrentPriorityLevel=function(){return v},o.unstable_next=function(V){switch(v){case 1:case 2:case 3:var k=3;break;default:k=v}var st=v;v=k;try{return V()}finally{v=st}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(V,k){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var st=v;v=V;try{return k()}finally{v=st}},o.unstable_scheduleCallback=function(V,k,st){var nt=o.unstable_now();switch(typeof st=="object"&&st!==null?(st=st.delay,st=typeof st=="number"&&0<st?nt+st:nt):st=nt,V){case 1:var ut=-1;break;case 2:ut=250;break;case 5:ut=1073741823;break;case 4:ut=1e4;break;default:ut=5e3}return ut=st+ut,V={id:g++,callback:k,priorityLevel:V,startTime:st,expirationTime:ut,sortIndex:-1},st>nt?(V.sortIndex=st,t(m,V),n(p)===null&&V===n(m)&&(M?(R(T),T=-1):M=!0,$(P,st-nt))):(V.sortIndex=ut,t(p,V),b||x||(b=!0,F||(F=!0,Q()))),V},o.unstable_shouldYield=B,o.unstable_wrapCallback=function(V){var k=v;return function(){var st=v;v=k;try{return V.apply(this,arguments)}finally{v=st}}}})(xm)),xm}var uy;function SA(){return uy||(uy=1,vm.exports=xA()),vm.exports}var Sm={exports:{}},Kn={};var cy;function yA(){if(cy)return Kn;cy=1;var o=pg();function t(g){var _="https://react.dev/errors/"+g;if(1<arguments.length){_+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)_+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+g+"; visit "+_+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function n(){}var a={d:{f:n,r:function(){throw Error(t(522))},D:n,C:n,L:n,m:n,X:n,S:n,M:n},p:0,findDOMNode:null},s=Symbol.for("react.portal"),u=Symbol.for("react.recoverable"),c=Symbol.for("react.optimistic_key");function d(g,_,v){var x=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:s,key:x==null?null:x===c?c:""+x,children:g,containerInfo:_,implementation:v}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(g,_){if(g==="font")return"";if(typeof _=="string")return _==="use-credentials"?_:""}return Kn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,Kn.browser=function(g){return{$$typeof:u,_reason:g}},Kn.createPortal=function(g,_){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!_||_.nodeType!==1&&_.nodeType!==9&&_.nodeType!==11)throw Error(t(299));return d(g,_,null,v)},Kn.flushSync=function(g){var _=p.T,v=a.p;try{if(p.T=null,a.p=2,g)return g()}finally{p.T=_,a.p=v,a.d.f()}},Kn.preconnect=function(g,_){typeof g=="string"&&(_?(_=_.crossOrigin,_=typeof _=="string"?_==="use-credentials"?_:"":void 0):_=null,a.d.C(g,_))},Kn.prefetchDNS=function(g){typeof g=="string"&&a.d.D(g)},Kn.preinit=function(g,_){if(typeof g=="string"&&_&&typeof _.as=="string"){var v=_.as,x=m(v,_.crossOrigin),b=typeof _.integrity=="string"?_.integrity:void 0,M=typeof _.fetchPriority=="string"?_.fetchPriority:void 0;v==="style"?a.d.S(g,typeof _.precedence=="string"?_.precedence:void 0,{crossOrigin:x,integrity:b,fetchPriority:M}):v==="script"&&a.d.X(g,{crossOrigin:x,integrity:b,fetchPriority:M,nonce:typeof _.nonce=="string"?_.nonce:void 0})}},Kn.preinitModule=function(g,_){if(typeof g=="string")if(typeof _=="object"&&_!==null){if(_.as==null||_.as==="script"){var v=m(_.as,_.crossOrigin);a.d.M(g,{crossOrigin:v,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}}else _==null&&a.d.M(g)},Kn.preload=function(g,_){if(typeof g=="string"&&typeof _=="object"&&_!==null&&typeof _.as=="string"){var v=_.as,x=m(v,_.crossOrigin);a.d.L(g,v,{crossOrigin:x,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,type:typeof _.type=="string"?_.type:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0,referrerPolicy:typeof _.referrerPolicy=="string"?_.referrerPolicy:void 0,imageSrcSet:typeof _.imageSrcSet=="string"?_.imageSrcSet:void 0,imageSizes:typeof _.imageSizes=="string"?_.imageSizes:void 0,media:typeof _.media=="string"?_.media:void 0})}},Kn.preloadModule=function(g,_){if(typeof g=="string")if(_){var v=m(_.as,_.crossOrigin);a.d.m(g,{as:typeof _.as=="string"&&_.as!=="script"?_.as:void 0,crossOrigin:v,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}else a.d.m(g)},Kn.requestFormReset=function(g){a.d.r(g)},Kn.unstable_batchedUpdates=function(g,_){return g(_)},Kn.useFormState=function(g,_,v){return p.H.useFormState(g,_,v)},Kn.useFormStatus=function(){return p.H.useHostTransitionStatus()},Kn.version="19.3.1",Kn}var fy;function MA(){if(fy)return Sm.exports;fy=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),Sm.exports=yA(),Sm.exports}var dy;function EA(){if(dy)return Du;dy=1;var o=SA(),t=pg(),n=MA();function a(e){var i="https://react.dev/errors/"+e;if(1<arguments.length){i+="?args[]="+encodeURIComponent(arguments[1]);for(var r=2;r<arguments.length;r++)i+="&args[]="+encodeURIComponent(arguments[r])}return"Minified React error #"+e+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function s(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function u(e){for(var i=e,r=i;r&&!r.alternate;)i=r,(i.flags&4098)!==0&&(e=i.return),r=i.return;for(;i.return;)i=i.return;return i.tag===3?e:null}function c(e){if(e.tag===13){var i=e.memoizedState;if(i===null&&(e=e.alternate,e!==null&&(i=e.memoizedState)),i!==null)return i.dehydrated}return null}function d(e){if(e.tag===31){var i=e.memoizedState;if(i===null&&(e=e.alternate,e!==null&&(i=e.memoizedState)),i!==null)return i.dehydrated}return null}function p(e){if(u(e)!==e)throw Error(a(188))}function m(e){var i=e.alternate;if(!i){if(i=u(e),i===null)throw Error(a(188));return i!==e?null:e}for(var r=e,l=i;;){var f=r.return;if(f===null)break;var h=f.alternate;if(h===null){if(l=f.return,l!==null){r=l;continue}break}if(f.child===h.child){for(h=f.child;h;){if(h===r)return p(f),e;if(h===l)return p(f),i;h=h.sibling}throw Error(a(188))}if(r.return!==l.return)r=f,l=h;else{for(var y=!1,N=f.child;N;){if(N===r){y=!0,r=f,l=h;break}if(N===l){y=!0,l=f,r=h;break}N=N.sibling}if(!y){for(N=h.child;N;){if(N===r){y=!0,r=h,l=f;break}if(N===l){y=!0,l=h,r=f;break}N=N.sibling}if(!y)throw Error(a(189))}}if(r.alternate!==l)throw Error(a(190))}if(r.tag!==3)throw Error(a(188));return r.stateNode.current===r?e:i}function g(e){var i=e.tag;if(i===5||i===26||i===27||i===6)return e;for(e=e.child;e!==null;){if(i=g(e),i!==null)return i;e=e.sibling}return null}function _(e,i,r,l,f,h){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&r(e,l,f,h)||(e.tag!==22||e.memoizedState===null)&&(i||e.tag!==5&&e.tag!==27)&&_(e.child,i,r,l,f,h))return!0;e=e.sibling}return!1}function v(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function x(e){var i=!1;for(e=e.return;e!==null&&(e.tag===4&&(i=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return i}function b(e){var i=[null,null],r=v(e);return r===null||M(i,e,r.child,{foundSelf:!1}),i}function M(e,i,r,l){for(;r!==null;){if(r===i)l.foundSelf=!0;else if(r.tag===5||r.tag===27||r.tag===6){if(l.foundSelf)return e[1]=r,!0;e[0]=r}else if((r.tag!==22||r.memoizedState===null)&&M(e,i,r.child,l))return!0;r=r.sibling}return!1}function S(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(a(559))}}var E=null,R=null;function U(e,i,r){return e===r?!0:e===i?(E=e,!0):!1}function C(e,i,r){return e===r?(R=e,!1):e===i?(R!==null&&(E=e),!0):!1}function P(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function F(e,i,r){for(var l=0,f=e;f;f=r(f))l++;f=0;for(var h=i;h;h=r(h))f++;for(;0<l-f;)e=r(e),l--;for(;0<f-l;)i=r(i),f--;for(;l--;){if(e===i||i!==null&&e===i.alternate)return e;e=r(e),i=r(i)}return null}var T=Object.assign,w=Symbol.for("react.element"),z=Symbol.for("react.transitional.element"),B=Symbol.for("react.portal"),q=Symbol.for("react.fragment"),Q=Symbol.for("react.strict_mode"),at=Symbol.for("react.profiler"),G=Symbol.for("react.consumer"),$=Symbol.for("react.context"),V=Symbol.for("react.forward_ref"),k=Symbol.for("react.suspense"),st=Symbol.for("react.suspense_list"),nt=Symbol.for("react.memo"),ut=Symbol.for("react.lazy"),yt=Symbol.for("react.activity"),Ht=Symbol.for("react.legacy_hidden"),te=Symbol.for("react.memo_cache_sentinel"),L=Symbol.for("react.view_transition"),J=Symbol.for("react.recoverable"),Mt=Symbol.iterator;function At(e){return e===null||typeof e!="object"?null:(e=Mt&&e[Mt]||e["@@iterator"],typeof e=="function"?e:null)}var St=Symbol.for("react.client.reference");function Dt(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===St?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case q:return"Fragment";case at:return"Profiler";case Q:return"StrictMode";case k:return"Suspense";case st:return"SuspenseList";case yt:return"Activity";case L:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case B:return"Portal";case $:return e.displayName||"Context";case G:return(e._context.displayName||"Context")+".Consumer";case V:var i=e.render;return e=e.displayName,e||(e=i.displayName||i.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case nt:return i=e.displayName||null,i!==null?i:Dt(e.type)||"Memo";case ut:i=e._payload,e=e._init;try{return Dt(e(i))}catch{}}return null}var Zt=Array.isArray,Rt=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Vt=n.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ge={pending:!1,data:null,method:null,action:null},me=[],Ze=-1;function Pe(e){return{current:e}}function we(e){0>Ze||(e.current=me[Ze],me[Ze]=null,Ze--)}function re(e,i){Ze++,me[Ze]=e.current,e.current=i}var Nt=Pe(null),Yt=Pe(null),ue=Pe(null),Ee=Pe(null);function le(e,i){switch(re(ue,i),re(Yt,e),re(Nt,null),i.nodeType){case 9:case 11:e=(e=i.documentElement)&&(e=e.namespaceURI)?dS(e):0;break;default:if(e=i.tagName,i=i.namespaceURI)i=dS(i),e=hS(i,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}we(Nt),re(Nt,e)}function j(){we(Nt),we(Yt),we(ue)}function se(e){var i=e.memoizedState;i!==null&&(Ko._currentValue=i.memoizedState,re(Ee,e)),i=Nt.current;var r=hS(i,e.type);i!==r&&(re(Yt,e),re(Nt,r))}function Te(e){Yt.current===e&&(we(Nt),we(Yt)),Ee.current===e&&(we(Ee),Ko._currentValue=ge)}var be,Lt;function Le(e){if(be===void 0)try{throw Error()}catch(r){var i=r.stack.trim().match(/\n( *(at )?)/);be=i&&i[1]||"",Lt=-1<r.stack.indexOf(`
    at`)?" (<anonymous>)":-1<r.stack.indexOf("@")?"@unknown:0:0":""}return`
`+be+e+Lt}var ie=!1;function ht(e,i){if(!e||ie)return"";ie=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(i){var Tt=function(){throw Error()};if(Object.defineProperty(Tt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Tt,[])}catch(Xt){var K=Xt}Reflect.construct(e,[],Tt)}else{try{Tt.call()}catch(Xt){K=Xt}Tt=!1;try{var lt=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),Tt=!0,new e}finally{Tt&&(lt!==void 0?Object.defineProperty(e.prototype,"props",lt):delete e.prototype.props)}}}else{try{throw Error()}catch(Xt){K=Xt}(Tt=e())&&typeof Tt.catch=="function"&&Tt.catch(function(){})}}catch(Xt){if(Xt&&K&&typeof Xt.stack=="string")return[Xt.stack,K.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var f=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");f&&f.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var h=l.DetermineComponentFrameRoot(),y=h[0],N=h[1];if(y&&N){var H=y.split(`
`),et=N.split(`
`);for(f=l=0;l<H.length&&!H[l].includes("DetermineComponentFrameRoot");)l++;for(;f<et.length&&!et[f].includes("DetermineComponentFrameRoot");)f++;if(l===H.length||f===et.length)for(l=H.length-1,f=et.length-1;1<=l&&0<=f&&H[l]!==et[f];)f--;for(;1<=l&&0<=f;l--,f--)if(H[l]!==et[f]){if(l!==1||f!==1)do if(l--,f--,0>f||H[l]!==et[f]){var ct=`
`+H[l].replace(" at new "," at ");return e.displayName&&ct.includes("<anonymous>")&&(ct=ct.replace("<anonymous>",e.displayName)),ct}while(1<=l&&0<=f);break}}}finally{ie=!1,Error.prepareStackTrace=r}return(r=e?e.displayName||e.name:"")?Le(r):""}function O(e,i){switch(e.tag){case 26:case 27:case 5:return Le(e.type);case 16:return Le("Lazy");case 13:return e.child!==i&&i!==null?Le("Suspense Fallback"):Le("Suspense");case 19:return Le("SuspenseList");case 0:case 15:return ht(e.type,!1);case 11:return ht(e.type.render,!1);case 1:return ht(e.type,!0);case 31:return Le("Activity");case 30:return Le("ViewTransition");default:return""}}function A(e){try{var i="",r=null;do i+=O(e,r),r=e,e=e.return;while(e);return i}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var Z=Object.prototype.hasOwnProperty,xt=o.unstable_scheduleCallback,gt=o.unstable_cancelCallback,Ct=o.unstable_shouldYield,Pt=o.unstable_requestPaint,dt=o.unstable_now,_t=o.unstable_getCurrentPriorityLevel,Ot=o.unstable_ImmediatePriority,X=o.unstable_UserBlockingPriority,vt=o.unstable_NormalPriority,mt=o.unstable_LowPriority,zt=o.unstable_IdlePriority,Ut=o.log,Bt=o.unstable_setDisableYieldValue,ne=null,oe=null;function wt(e){if(typeof Ut=="function"&&Bt(e),oe&&typeof oe.setStrictMode=="function")try{oe.setStrictMode(ne,e)}catch{}}var Kt=Math.clz32?Math.clz32:Xe,_e=Math.log,qt=Math.LN2;function Xe(e){return e>>>=0,e===0?32:31-(_e(e)/qt|0)|0}var dn=256,Ai=262144,ys=4194304;function oa(e){var i=e&42;if(i!==0)return i;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function lo(e,i,r){var l=e.pendingLanes;if(l===0)return 0;var f=0,h=e.suspendedLanes,y=e.pingedLanes;e=e.warmLanes;var N=l&134217727;return N!==0?(l=N&~h,l!==0?f=oa(l):(y&=N,y!==0?f=oa(y):r||(r=N&~e,r!==0&&(f=oa(r))))):(N=l&~h,N!==0?f=oa(N):y!==0?f=oa(y):r||(r=l&~e,r!==0&&(f=oa(r)))),f===0?0:i!==0&&i!==f&&(i&h)===0&&(h=f&-f,r=i&-i,h>=r||h===32&&(r&4194048)!==0)?i:f}function Rr(e,i){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&i)===0}function Fl(e,i){(i&8)!==0&&(i|=i&32);var r=e.entangledLanes;if(r!==0)for(e=e.entanglements,r&=i;0<r;){var l=31-Kt(r),f=1<<l;i|=e[l],r&=~f}return i}function Wa(e,i){switch(e){case 1:case 2:case 4:case 8:case 64:return i+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function uo(){var e=ys;return ys<<=1,(ys&62914560)===0&&(ys=4194304),e}function co(e){for(var i=[],r=0;31>r;r++)i.push(e);return i}function Cr(e,i){e.pendingLanes|=i,i!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function fo(e,i,r,l,f,h){var y=e.pendingLanes;e.pendingLanes=r,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=r,e.entangledLanes&=r,e.errorRecoveryDisabledLanes&=r,e.shellSuspendCounter=0;var N=e.entanglements,H=e.expirationTimes,et=e.hiddenUpdates;for(r=y&~r;0<r;){var ct=31-Kt(r),Tt=1<<ct;N[ct]=0,H[ct]=-1;var K=et[ct];if(K!==null)for(et[ct]=null,ct=0;ct<K.length;ct++){var lt=K[ct];lt!==null&&(lt.lane&=-536870913)}r&=~Tt}l!==0&&zl(e,l,0),h!==0&&f===0&&e.tag!==0&&(e.suspendedLanes|=h&~(y&~i))}function zl(e,i,r){e.pendingLanes|=i,e.suspendedLanes&=~i;var l=31-Kt(i);e.entangledLanes|=i,e.entanglements[l]=e.entanglements[l]|1073741824|r&261930}function Bl(e,i){var r=e.entangledLanes|=i;for(e=e.entanglements;r;){var l=31-Kt(r),f=1<<l;f&i|e[l]&i&&(e[l]|=i),r&=~f}}function wr(e,i){var r=i&-i;return r=(r&42)!==0?1:Hl(r),(r&(e.suspendedLanes|i))!==0?0:r}function Hl(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function ho(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Gl(){var e=Vt.p;return e!==0?e:(e=window.event,e===void 0?32:KS(e.type))}function vc(e,i){var r=Vt.p;try{return Vt.p=e,i()}finally{Vt.p=r}}var la=Math.random().toString(36).slice(2),Un="__reactFiber$"+la,Xn="__reactProps$"+la,D="__reactContainer$"+la,W="__reactEvents$"+la,ft="__reactListeners$"+la,rt="__reactHandles$"+la,ot="__reactResources$"+la,It="__reactMarker$"+la,jt="__reactLoad$"+la;function Ft(e){delete e[Un],delete e[Xn],delete e[ft],delete e[rt]}function kt(e){var i;if(i=e[Un])return i;for(var r=e.parentNode;r;){if(i=r[D]||r[Un]){if(r=i.alternate,i.child!==null||r!==null&&r.child!==null)for(e=NS(e);e!==null;){if(r=e[Un])return r;e=NS(e)}return i}e=r,r=e.parentNode}return null}function Jt(e){if(e=e[Un]||e[D]){var i=e.tag;if(i===5||i===6||i===13||i===31||i===26||i===27||i===3)return e}return null}function ce(e){var i=e.tag;if(i===5||i===26||i===27||i===6)return e.stateNode;throw Error(a(33))}function ve(e){var i=e[ot];return i||(i=e[ot]={hoistableStyles:new Map,hoistableScripts:new Map}),i}function Gt(e){e[It]=!0}function Re(e){e[jt]=void 0}var hn=new Set,Ke={};function Ie(e,i){pn(e,i),pn(e+"Capture",i)}function pn(e,i){for(Ke[e]=i,e=0;e<i.length;e++)hn.add(i[e])}var $t=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),zn={},Ge={};function Ya(e){return Z.call(Ge,e)?!0:Z.call(zn,e)?!1:$t.test(e)?Ge[e]=!0:(zn[e]=!0,!1)}var de=!1;function Ms(){var e=de;return de=!1,e}function Ri(e,i,r){if(Ya(i))if(r===null)e.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":e.removeAttribute(i);return;case"boolean":var l=i.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){e.removeAttribute(i);return}}e.setAttribute(i,r)}}function qi(e,i,r){if(r===null)e.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(i);return}e.setAttribute(i,r)}}function xe(e,i,r,l){if(l===null)e.removeAttribute(r);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(r);return}e.setAttributeNS(i,r,l)}}function qe(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ci(e){var i=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function un(e,i,r){var l=Object.getOwnPropertyDescriptor(e.constructor.prototype,i);if(!e.hasOwnProperty(i)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var f=l.get,h=l.set;return Object.defineProperty(e,i,{configurable:!0,get:function(){return f.call(this)},set:function(y){r=""+y,h.call(this,y)}}),Object.defineProperty(e,i,{enumerable:l.enumerable}),{getValue:function(){return r},setValue:function(y){r=""+y},stopTracking:function(){e._valueTracker=null,delete e[i]}}}}function Sn(e){if(!e._valueTracker){var i=ci(e)?"checked":"value";e._valueTracker=un(e,i,""+e[i])}}function Wi(e){if(!e)return!1;var i=e._valueTracker;if(!i)return!0;var r=i.getValue(),l="";return e&&(l=ci(e)?e.checked?"true":"false":e.value),e=l,e!==r?(i.setValue(e),!0):!1}var xc=/[\n"\\]/g;function Yi(e){return e.replace(xc,function(i){return"\\"+i.charCodeAt(0).toString(16)+" "})}function Wd(e,i,r,l,f,h,y,N){e.name="",y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"?e.type=y:e.removeAttribute("type"),i!=null?y==="number"?(i===0&&e.value===""||e.value!=i)&&(e.value=""+qe(i)):e.value!==""+qe(i)&&(e.value=""+qe(i)):y!=="submit"&&y!=="reset"||e.removeAttribute("value"),i!=null?y==="number"&&e.value==i?Yd(e,qe(e.value)):Yd(e,qe(i)):r!=null?Yd(e,qe(r)):l!=null&&e.removeAttribute("value"),f==null&&h!=null&&(e.defaultChecked=!!h),f!=null&&(e.checked=f&&typeof f!="function"&&typeof f!="symbol"),N!=null&&typeof N!="function"&&typeof N!="symbol"&&typeof N!="boolean"?e.name=""+qe(N):e.removeAttribute("name")}function e_(e,i,r,l,f,h,y,N){if(h!=null&&typeof h!="function"&&typeof h!="symbol"&&typeof h!="boolean"&&(e.type=h),i!=null||r!=null){if(!(h!=="submit"&&h!=="reset"||i!=null)){Sn(e);return}r=r!=null?""+qe(r):"",i=i!=null?""+qe(i):r,N||i===e.value||(e.value=i),e.defaultValue=i}l=l??f,l=typeof l!="function"&&typeof l!="symbol"&&!!l,e.checked=N?e.checked:!!l,e.defaultChecked=!!l,y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"&&(e.name=y),Sn(e)}function Yd(e,i){e.defaultValue!==""+i&&(e.defaultValue=""+i)}function po(e,i,r,l){if(e=e.options,i){i={};for(var f=0;f<r.length;f++)i["$"+r[f]]=!0;for(r=0;r<e.length;r++)f=i.hasOwnProperty("$"+e[r].value),e[r].selected!==f&&(e[r].selected=f),f&&l&&(e[r].defaultSelected=!0)}else{for(r=""+qe(r),i=null,f=0;f<e.length;f++){if(e[f].value===r){e[f].selected=!0,l&&(e[f].defaultSelected=!0);return}i!==null||e[f].disabled||(i=e[f])}i!==null&&(i.selected=!0)}}function n_(e,i,r){if(i!=null&&(i=""+qe(i),i!==e.value&&(e.value=i),r==null)){e.defaultValue!==i&&(e.defaultValue=i);return}e.defaultValue=r!=null?""+qe(r):""}function i_(e,i,r,l){if(i==null){if(l!=null){if(r!=null)throw Error(a(92));if(Zt(l)){if(1<l.length)throw Error(a(93));l=l[0]}r=l}r==null&&(r=""),i=r}r=qe(i),e.defaultValue=r,l=e.textContent,l===r&&l!==""&&l!==null&&(e.value=l),Sn(e)}function mo(e,i){if(i){var r=e.firstChild;if(r&&r===e.lastChild&&r.nodeType===3){r.nodeValue=i;return}}e.textContent=i}var I1=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function a_(e,i,r){var l=i.indexOf("--")===0;r==null||typeof r=="boolean"||r===""?l?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="":l?e.setProperty(i,r):typeof r!="number"||r===0||I1.has(i)?i==="float"?e.cssFloat=r:e[i]=(""+r).trim():e[i]=r+"px"}function r_(e,i,r){if(i!=null&&typeof i!="object")throw Error(a(62));if(e=e.style,r!=null){for(var l in r)!r.hasOwnProperty(l)||i!=null&&i.hasOwnProperty(l)||(l.indexOf("--")===0?e.setProperty(l,""):l==="float"?e.cssFloat="":e[l]="",de=!0);for(var f in i)l=i[f],i.hasOwnProperty(f)&&r[f]!==l&&(a_(e,f,l),de=!0)}else for(var h in i)i.hasOwnProperty(h)&&a_(e,h,i[h])}function jd(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var F1=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),z1=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Sc(e){return z1.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Ma(){}var Zd=null;function Kd(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var go=null,_o=null;function s_(e){var i=Jt(e);if(i&&(e=i.stateNode)){var r=e[Xn]||null;t:switch(e=i.stateNode,i.type){case"input":if(Wd(e,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name),i=r.name,r.type==="radio"&&i!=null){for(r=e;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll('input[name="'+Yi(""+i)+'"][type="radio"]'),i=0;i<r.length;i++){var l=r[i];if(l!==e&&l.form===e.form){var f=l[Xn]||null;if(!f)throw Error(a(90));Wd(l,f.value,f.defaultValue,f.defaultValue,f.checked,f.defaultChecked,f.type,f.name)}}for(i=0;i<r.length;i++)l=r[i],l.form===e.form&&Wi(l)}break t;case"textarea":n_(e,r.value,r.defaultValue);break t;case"select":i=r.value,i!=null&&po(e,!!r.multiple,i,!1)}}}var Qd=!1;function o_(e,i,r){if(Qd)return e(i,r);Qd=!0;try{var l=e(i);return l}finally{if(Qd=!1,(go!==null||_o!==null)&&(yf(),go&&(i=go,e=_o,_o=go=null,s_(i),e)))for(i=0;i<e.length;i++)s_(e[i])}}function Vl(e,i){var r=e.stateNode;if(r===null)return null;var l=r[Xn]||null;if(l===null)return null;r=l[i];t:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(e=e.type,l=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!l;break t;default:e=!1}if(e)return null;if(r&&typeof r!="function")throw Error(a(231,i,typeof r));return r}var ja=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Jd=!1;if(ja)try{var kl={};Object.defineProperty(kl,"passive",{get:function(){Jd=!0}}),window.addEventListener("test",kl,kl),window.removeEventListener("test",kl,kl)}catch{Jd=!1}var Nr=null,$d=null,yc=null;function l_(){if(yc)return yc;var e,i=$d,r=i.length,l,f="value"in Nr?Nr.value:Nr.textContent,h=f.length;for(e=0;e<r&&i[e]===f[e];e++);var y=r-e;for(l=1;l<=y&&i[r-l]===f[h-l];l++);return yc=f.slice(e,1<l?1-l:void 0)}function Mc(e){var i=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&i===13&&(e=13)):e=i,e===10&&(e=13),32<=e||e===13?e:0}function Ec(){return!0}function u_(){return!1}function ri(e){function i(r,l,f,h,y){this._reactName=r,this._targetInst=f,this.type=l,this.nativeEvent=h,this.target=y,this.currentTarget=null;for(var N in e)e.hasOwnProperty(N)&&(r=e[N],this[N]=r?r(h):h[N]);return this.isDefaultPrevented=(h.defaultPrevented!=null?h.defaultPrevented:h.returnValue===!1)?Ec:u_,this.isPropagationStopped=u_,this}return T(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=Ec)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=Ec)},persist:function(){},isPersistent:Ec}),i}var Dr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Tc=ri(Dr),Xl=T({},Dr,{view:0,detail:0}),B1=ri(Xl),th,eh,ql,bc=T({},Xl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ih,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==ql&&(ql&&e.type==="mousemove"?(th=e.screenX-ql.screenX,eh=e.screenY-ql.screenY):eh=th=0,ql=e),th)},movementY:function(e){return"movementY"in e?e.movementY:eh}}),c_=ri(bc),H1=T({},bc,{dataTransfer:0}),G1=ri(H1),V1=T({},Xl,{relatedTarget:0}),nh=ri(V1),k1=T({},Dr,{animationName:0,elapsedTime:0,pseudoElement:0}),X1=ri(k1),q1=T({},Dr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),W1=ri(q1),Y1=T({},Dr,{data:0}),f_=ri(Y1),j1={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Z1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},K1={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Q1(e){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(e):(e=K1[e])?!!i[e]:!1}function ih(){return Q1}var J1=T({},Xl,{key:function(e){if(e.key){var i=j1[e.key]||e.key;if(i!=="Unidentified")return i}return e.type==="keypress"?(e=Mc(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Z1[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ih,charCode:function(e){return e.type==="keypress"?Mc(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Mc(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),$1=ri(J1),tT=T({},bc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),d_=ri(tT),eT=T({},Dr,{submitter:0}),nT=ri(eT),iT=T({},Xl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ih}),aT=ri(iT),rT=T({},Dr,{propertyName:0,elapsedTime:0,pseudoElement:0}),sT=ri(rT),oT=T({},bc,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),lT=ri(oT),uT=T({},Dr,{newState:0,oldState:0,source:0}),cT=ri(uT),fT=[9,13,27,32],ah=ja&&"CompositionEvent"in window,Wl=null;ja&&"documentMode"in document&&(Wl=document.documentMode);var dT=ja&&"TextEvent"in window&&!Wl,h_=ja&&(!ah||Wl&&8<Wl&&11>=Wl),p_=" ",m_=!1;function g_(e,i){switch(e){case"keyup":return fT.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function __(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var vo=!1;function hT(e,i){switch(e){case"compositionend":return __(i);case"keypress":return i.which!==32?null:(m_=!0,p_);case"textInput":return e=i.data,e===p_&&m_?null:e;default:return null}}function pT(e,i){if(vo)return e==="compositionend"||!ah&&g_(e,i)?(e=l_(),yc=$d=Nr=null,vo=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return h_&&i.locale!=="ko"?null:i.data;default:return null}}var mT={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function v_(e){var i=e&&e.nodeName&&e.nodeName.toLowerCase();return i==="input"?!!mT[e.type]:i==="textarea"}function x_(e,i,r,l){go?_o?_o.push(l):_o=[l]:go=l,i=Rf(i,"onChange"),0<i.length&&(r=new Tc("onChange","change",null,r,l),e.push({event:r,listeners:i}))}var Yl=null,jl=null;function gT(e){sS(e,0)}function Ac(e){var i=ce(e);if(Wi(i))return e}function S_(e,i){if(e==="change")return i}var y_=!1;if(ja){var rh;if(ja){var sh="oninput"in document;if(!sh){var M_=document.createElement("div");M_.setAttribute("oninput","return;"),sh=typeof M_.oninput=="function"}rh=sh}else rh=!1;y_=rh&&(!document.documentMode||9<document.documentMode)}function E_(){Yl&&(Yl.detachEvent("onpropertychange",T_),jl=Yl=null)}function T_(e){if(e.propertyName==="value"&&Ac(jl)){var i=[];x_(i,jl,e,Kd(e)),o_(gT,i)}}function _T(e,i,r){e==="focusin"?(E_(),Yl=i,jl=r,Yl.attachEvent("onpropertychange",T_)):e==="focusout"&&E_()}function vT(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ac(jl)}function xT(e,i){if(e==="click")return Ac(i)}function ST(e,i){if(e==="input"||e==="change")return Ac(i)}function yT(e,i){return e===i&&(e!==0||1/e===1/i)||e!==e&&i!==i}var Ci=typeof Object.is=="function"?Object.is:yT;function Zl(e,i){if(Ci(e,i))return!0;if(typeof e!="object"||e===null||typeof i!="object"||i===null)return!1;var r=Object.keys(e),l=Object.keys(i);if(r.length!==l.length)return!1;for(l=0;l<r.length;l++){var f=r[l];if(!Z.call(i,f)||!Ci(e[f],i[f]))return!1}return!0}function oh(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function b_(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function A_(e,i){var r=b_(e);e=0;for(var l;r;){if(r.nodeType===3){if(l=e+r.textContent.length,e<=i&&l>=i)return{node:r,offset:i-e};e=l}t:{for(;r;){if(r.nextSibling){r=r.nextSibling;break t}r=r.parentNode}r=void 0}r=b_(r)}}function R_(e,i){return e&&i?e===i?!0:e&&e.nodeType===3?!1:i&&i.nodeType===3?R_(e,i.parentNode):"contains"in e?e.contains(i):e.compareDocumentPosition?!!(e.compareDocumentPosition(i)&16):!1:!1}function C_(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var i=oh(e.document);i instanceof e.HTMLIFrameElement;){try{var r=typeof i.contentWindow.location.href=="string"}catch{r=!1}if(r)e=i.contentWindow;else break;i=oh(e.document)}return i}function lh(e){var i=e&&e.nodeName&&e.nodeName.toLowerCase();return i&&(i==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||i==="textarea"||e.contentEditable==="true")}var MT=ja&&"documentMode"in document&&11>=document.documentMode,xo=null,uh=null,Kl=null,ch=!1;function w_(e,i,r){var l=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;ch||xo==null||xo!==oh(l)||(l=xo,"selectionStart"in l&&lh(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),Kl&&Zl(Kl,l)||(Kl=l,l=Rf(uh,"onSelect"),0<l.length&&(i=new Tc("onSelect","select",null,i,r),e.push({event:i,listeners:l}),i.target=xo)))}function Es(e,i){var r={};return r[e.toLowerCase()]=i.toLowerCase(),r["Webkit"+e]="webkit"+i,r["Moz"+e]="moz"+i,r}var So={animationend:Es("Animation","AnimationEnd"),animationiteration:Es("Animation","AnimationIteration"),animationstart:Es("Animation","AnimationStart"),transitionrun:Es("Transition","TransitionRun"),transitionstart:Es("Transition","TransitionStart"),transitioncancel:Es("Transition","TransitionCancel"),transitionend:Es("Transition","TransitionEnd")},fh={},N_={};ja&&(N_=document.createElement("div").style,"AnimationEvent"in window||(delete So.animationend.animation,delete So.animationiteration.animation,delete So.animationstart.animation),"TransitionEvent"in window||delete So.transitionend.transition);function Ts(e){if(fh[e])return fh[e];if(!So[e])return e;var i=So[e],r;for(r in i)if(i.hasOwnProperty(r)&&r in N_)return fh[e]=i[r];return e}var D_=Ts("animationend"),L_=Ts("animationiteration"),U_=Ts("animationstart"),ET=Ts("transitionrun"),TT=Ts("transitionstart"),bT=Ts("transitioncancel"),O_=Ts("transitionend"),P_=new Map,dh="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");dh.push("scrollEnd");function ua(e,i){P_.set(e,i),Ie(i,[e])}var AT=0;function Za(e,i){if(e.name!=null&&e.name!=="auto")return e.name;if(i.autoName!==null)return i.autoName;e=ha.identifierPrefix;var r=AT++;return e="_"+e+"t_"+r.toString(32)+"_",i.autoName=e}function I_(e){if(e==null||typeof e=="string")return e;var i=null,r=Ho;if(r!==null)for(var l=0;l<r.length;l++){var f=e[r[l]];if(f!=null){if(f==="none")return"none";i=i==null?f:i+(" "+f)}}return i??e.default}function Ka(e,i){return e=I_(e),i=I_(i),i==null?e==="auto"?null:e:i==="auto"?null:i}var Rc=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var i=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(i))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},ji=[],yo=0,hh=0;function Cc(){for(var e=yo,i=hh=yo=0;i<e;){var r=ji[i];ji[i++]=null;var l=ji[i];ji[i++]=null;var f=ji[i];ji[i++]=null;var h=ji[i];if(ji[i++]=null,l!==null&&f!==null){var y=l.pending;y===null?f.next=f:(f.next=y.next,y.next=f),l.pending=f}h!==0&&F_(r,f,h)}}function wc(e,i,r,l){ji[yo++]=e,ji[yo++]=i,ji[yo++]=r,ji[yo++]=l,hh|=l,e.lanes|=l,e=e.alternate,e!==null&&(e.lanes|=l)}function ph(e,i,r,l){return wc(e,i,r,l),Nc(e)}function bs(e,i){return wc(e,null,null,i),Nc(e)}function F_(e,i,r){e.lanes|=r;var l=e.alternate;l!==null&&(l.lanes|=r);for(var f=!1,h=e.return;h!==null;)h.childLanes|=r,l=h.alternate,l!==null&&(l.childLanes|=r),h.tag===22&&(e=h.stateNode,e===null||e._visibility&1||(f=!0)),e=h,h=h.return;return e.tag===3?(h=e.stateNode,f&&i!==null&&(f=31-Kt(r),e=h.hiddenUpdates,l=e[f],l===null?e[f]=[i]:l.push(i),i.lane=r|536870912),h):null}function Nc(e){if(50<vu)throw vu=0,Sf=null,Error(a(185));for(var i=e.return;i!==null;)e=i,i=e.return;return e.tag===3?e.stateNode:null}var Mo={};function RT(e,i,r,l){this.tag=e,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function fi(e,i,r,l){return new RT(e,i,r,l)}function mh(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Qa(e,i){var r=e.alternate;return r===null?(r=fi(e.tag,i,e.key,e.mode),r.elementType=e.elementType,r.type=e.type,r.stateNode=e.stateNode,r.alternate=e,e.alternate=r):(r.pendingProps=i,r.type=e.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=e.flags&1206910976,r.childLanes=e.childLanes,r.lanes=e.lanes,r.child=e.child,r.memoizedProps=e.memoizedProps,r.memoizedState=e.memoizedState,r.updateQueue=e.updateQueue,i=e.dependencies,r.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},r.sibling=e.sibling,r.index=e.index,r.ref=e.ref,r.refCleanup=e.refCleanup,r}function z_(e,i){e.flags&=1206910978;var r=e.alternate;return r===null?(e.childLanes=0,e.lanes=i,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=r.childLanes,e.lanes=r.lanes,e.child=r.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=r.memoizedProps,e.memoizedState=r.memoizedState,e.updateQueue=r.updateQueue,e.type=r.type,i=r.dependencies,e.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),e}function Dc(e,i,r,l,f,h){var y=0;if(l=e,typeof l=="function")mh(l)&&(y=1);else if(typeof l=="string")y=eA(e,r,Nt.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(l){case yt:return e=fi(31,r,i,f),e.elementType=yt,e.lanes=h,e;case q:return As(r.children,f,h,i);case Q:y=8,f|=24;break;case at:return e=fi(12,r,i,f|2),e.elementType=at,e.lanes=h,e;case k:return e=fi(13,r,i,f),e.elementType=k,e.lanes=h,e;case st:return e=fi(19,r,i,f),e.elementType=st,e.lanes=h,e;case Ht:case L:return e=f|32,e=fi(30,r,i,e),e.elementType=L,e.lanes=h,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof l=="object"&&l!==null)switch(l.$$typeof){case $:y=10;break t;case G:y=9;break t;case V:y=11;break t;case nt:y=14;break t;case ut:y=16,l=null;break t}y=29,r=Error(a(130,e===null?"null":typeof e,"")),l=null}return i=fi(y,r,i,f),i.elementType=e,i.type=l,i.lanes=h,i}function As(e,i,r,l){return e=fi(7,e,l,i),e.lanes=r,e}function gh(e,i,r){return e=fi(6,e,null,i),e.lanes=r,e}function B_(e){var i=fi(18,null,null,0);return i.stateNode=e,i}function _h(e,i,r){return i=fi(4,e.children!==null?e.children:[],e.key,i),i.lanes=r,i.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},i}var H_=new WeakMap;function Zi(e,i){if(typeof e=="object"&&e!==null){var r=H_.get(e);return r!==void 0?r:(i={value:e,source:i,stack:A(i)},H_.set(e,i),i)}return{value:e,source:i,stack:A(i)}}var Eo=[],To=0,Lc=null,Ql=0,Ki=[],Qi=0,Lr=null,Ea=1,Ta="";function Ja(e,i){Eo[To++]=Ql,Eo[To++]=Lc,Lc=e,Ql=i}function G_(e,i,r){Ki[Qi++]=Ea,Ki[Qi++]=Ta,Ki[Qi++]=Lr,Lr=e;var l=Ea;e=Ta;var f=32-Kt(l)-1;l&=~(1<<f),r+=1;var h=32-Kt(i)+f;if(30<h){var y=f-f%5;h=(l&(1<<y)-1).toString(32),l>>=y,f-=y,Ea=1<<32-Kt(i)+f|r<<f|l,Ta=h+e}else Ea=1<<h|r<<f|l,Ta=e}function Uc(e){e.return!==null&&(Ja(e,1),G_(e,1,0))}function vh(e){for(;e===Lc;)Lc=Eo[--To],Eo[To]=null,Ql=Eo[--To],Eo[To]=null;for(;e===Lr;)Lr=Ki[--Qi],Ki[Qi]=null,Ta=Ki[--Qi],Ki[Qi]=null,Ea=Ki[--Qi],Ki[Qi]=null}function V_(e,i){Ki[Qi++]=Ea,Ki[Qi++]=Ta,Ki[Qi++]=Lr,Ea=i.id,Ta=i.overflow,Lr=e}var Bn=null,on=null,Ce=!1,Ur=null,Ji=!1,xh=Error(a(519));function Or(e){var i=Error(a(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Jl(Zi(i,e)),xh}function k_(e){var i=e.stateNode,r=e.type,l=e.memoizedProps;switch(i[Un]=e,i[Xn]=l,r){case"dialog":De("cancel",i),De("close",i);break;case"iframe":case"object":case"embed":De("load",i);break;case"video":case"audio":for(r=0;r<Su.length;r++)De(Su[r],i);break;case"source":De("error",i);break;case"img":case"image":case"link":De("error",i),De("load",i);break;case"details":De("toggle",i);break;case"input":De("invalid",i),e_(i,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":De("invalid",i);break;case"textarea":De("invalid",i),i_(i,l.value,l.defaultValue,l.children)}r=l.children,typeof r!="string"&&typeof r!="number"&&typeof r!="bigint"||i.textContent===""+r||l.suppressHydrationWarning===!0||cS(i.textContent,r)?(l.popover!=null&&(De("beforetoggle",i),De("toggle",i)),l.onScroll!=null&&De("scroll",i),l.onScrollEnd!=null&&De("scrollend",i),l.onClick!=null&&(i.onclick=Ma),i=!0):i=!1,i||Or(e,!0)}function Oc(e){for(Bn=e.return;Bn;)switch(Bn.tag){case 5:case 31:case 13:Ji=!1;return;case 27:case 3:Ji=!0;return;default:Bn=Bn.return}}function bo(e){if(e!==Bn)return!1;if(!Ce)return Oc(e),Ce=!0,!1;var i=e.tag,r;if((r=i!==3&&i!==27)&&((r=i===5)&&(r=e.type,r=!(r!=="form"&&r!=="button")||Zp(e.type,e.memoizedProps)),r=!r),r&&on&&Or(e),Oc(e),i===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(a(317));on=wS(e)}else if(i===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(a(317));on=wS(e)}else i===27?(i=on,Kr(e.type)?(e=am,am=null,on=e):on=i):on=Bn?ta(e.stateNode.nextSibling):null;return!0}function Rs(){on=Bn=null,Ce=!1}function Sh(){var e=Ur;return e!==null&&(pi===null?pi=e:pi.push.apply(pi,e),Ur=null),e}function Jl(e){Ur===null?Ur=[e]:Ur.push(e)}var yh=Pe(null),Cs=null,$a=null;function Pr(e,i,r){re(yh,i._currentValue),i._currentValue=r}function tr(e){e._currentValue=yh.current,we(yh)}function Pc(e,i,r){for(;e!==null;){var l=e.alternate;if((e.childLanes&i)!==i?(e.childLanes|=i,l!==null&&(l.childLanes|=i)):l!==null&&(l.childLanes&i)!==i&&(l.childLanes|=i),e===r)break;e=e.return}}function Mh(e,i,r,l){var f=e.child;for(f!==null&&(f.return=e);f!==null;){var h=f.dependencies;if(h!==null){var y=f.child;h=h.firstContext;t:for(;h!==null;){var N=h;h=f;for(var H=0;H<i.length;H++)if(N.context===i[H]){h.lanes|=r,N=h.alternate,N!==null&&(N.lanes|=r),Pc(h.return,r,e),l||(y=null);break t}h=N.next}}else if(f.tag===18){if(y=f.return,y===null)throw Error(a(341));y.lanes|=r,h=y.alternate,h!==null&&(h.lanes|=r),Pc(y,r,e),y=null}else f.tag===13&&f.memoizedState!==null&&f.memoizedState.dehydrated===null?(f.lanes|=r,y=f.alternate,y!==null&&(y.lanes|=r),Pc(f.return,r,e),y=f.child,y=y!==null?y.sibling:null):y=f.child;if(y!==null)y.return=f;else for(y=f;y!==null;){if(y===e){y=null;break}if(f=y.sibling,f!==null){f.return=y.return,y=f;break}y=y.return}f=y}}function ws(e,i,r,l){e=null;for(var f=i,h=!1;f!==null;){if(!h){if((f.flags&524288)!==0)h=!0;else if((f.flags&262144)!==0)break}if(f.tag===10){var y=f.alternate;if(y===null)throw Error(a(387));if(y=y.memoizedProps,y!==null){var N=f.type;Ci(f.pendingProps.value,y.value)||(e!==null?e.push(N):e=[N])}}else if(f===Ee.current){if(y=f.alternate,y===null)throw Error(a(387));y.memoizedState.memoizedState!==f.memoizedState.memoizedState&&(e!==null?e.push(Ko):e=[Ko])}f=f.return}return e!==null&&Mh(i,e,r,l),i.flags|=262144,e!==null}function Ic(e){for(e=e.firstContext;e!==null;){if(!Ci(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ns(e){Cs=e,$a=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function qn(e){return X_(Cs,e)}function Fc(e,i){return Cs===null&&Ns(e),X_(e,i)}function X_(e,i){var r=i._currentValue;if(i={context:i,memoizedValue:r,next:null},$a===null){if(e===null)throw Error(a(308));$a=i,e.dependencies={lanes:0,firstContext:i},e.flags|=524288}else $a=$a.next=i;return r}var CT=typeof AbortController<"u"?AbortController:function(){var e=[],i=this.signal={aborted:!1,addEventListener:function(r,l){e.push(l)}};this.abort=function(){i.aborted=!0,e.forEach(function(r){return r()})}},wT=o.unstable_scheduleCallback,NT=o.unstable_NormalPriority,An={$$typeof:$,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Eh(){return{controller:new CT,data:new Map,refCount:0}}function $l(e){e.refCount--,e.refCount===0&&wT(NT,function(){e.controller.abort()})}function q_(e,i){if((e.pendingLanes&4194048)!==0){var r=e.transitionTypes;for(r===null&&(r=e.transitionTypes=[]),e=0;e<i.length;e++){var l=i[e];r.indexOf(l)===-1&&r.push(l)}}}var tu=null;function DT(e){var i=e.transitionTypes;return e.transitionTypes=null,i}var eu=null,Th=0,Ds=0,Ao=null;function LT(e,i){if(eu===null){var r=eu=[];Th=0,Ds=Hp(),Ao={status:"pending",value:void 0,then:function(l){r.push(l)}}}return Th++,i.then(W_,W_),i}function W_(){if(--Th===0&&(tu=null,eu!==null)){Ao!==null&&(Ao.status="fulfilled");var e=eu;eu=null,Ds=0,Ao=null;for(var i=0;i<e.length;i++)(0,e[i])()}}function UT(e,i){var r=[],l={status:"pending",value:null,reason:null,then:function(f){r.push(f)}};return e.then(function(){l.status="fulfilled",l.value=i;for(var f=0;f<r.length;f++)(0,r[f])(i)},function(f){for(l.status="rejected",l.reason=f,f=0;f<r.length;f++)(0,r[f])(void 0)}),l}var Y_=Rt.S;Rt.S=function(e,i){if(Bx=dt(),typeof i=="object"&&i!==null&&typeof i.then=="function"&&LT(e,i),tu!==null)for(var r=Xo;r!==null;)q_(r,tu),r=r.next;if(r=e.types,r!==null){for(var l=Xo;l!==null;)q_(l,r),l=l.next;if(Ds!==0){l=tu,l===null&&(l=tu=[]);for(var f=0;f<r.length;f++){var h=r[f];l.indexOf(h)===-1&&l.push(h)}}}Y_!==null&&Y_(e,i)};var Ls=Pe(null);function bh(){var e=Ls.current;return e!==null?e:an.pooledCache}function zc(e,i){i===null?re(Ls,Ls.current):re(Ls,i.pool)}function j_(){var e=bh();return e===null?null:{parent:An._currentValue,pool:e}}var Ro=Error(a(460)),Ah=Error(a(474)),Bc=Error(a(542)),Hc={then:function(){}};function Z_(e){return e=e.status,e==="fulfilled"||e==="rejected"}function K_(e,i,r){switch(r=e[r],r===void 0?e.push(i):r!==i&&(i.then(Ma,Ma),i=r),i.status){case"fulfilled":return i.value;case"rejected":throw e=i.reason,J_(e),e===void 0&&!("reason"in i)?Error(a(600)):e;default:if(typeof i.status=="string")i.then(Ma,Ma);else{if(e=an,e!==null&&100<e.shellSuspendCounter)throw Error(a(482));e=i,e.status="pending",e.then(function(l){if(i.status==="pending"){var f=i;f.status="fulfilled",f.value=l}},function(l){if(i.status==="pending"){var f=i;f.status="rejected",f.reason=l}})}switch(i.status){case"fulfilled":return i.value;case"rejected":throw e=i.reason,J_(e),e}throw Os=i,Ro}}function Us(e){try{var i=e._init;return i(e._payload)}catch(r){throw r!==null&&typeof r=="object"&&typeof r.then=="function"?(Os=r,Ro):r}}var Os=null;function Q_(){if(Os===null)throw Error(a(459));var e=Os;return Os=null,e}function J_(e){if(e===Ro||e===Bc)throw Error(a(483))}var Co=null,nu=0;function Gc(e){var i=nu;return nu+=1,Co===null&&(Co=[]),K_(Co,e,i)}function Ir(e,i){i=i.props.ref,e.ref=i!==void 0?i:null}function Vc(e,i){throw i.$$typeof===w?Error(a(525)):(e=Object.prototype.toString.call(i),Error(a(31,e==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":e)))}function $_(e){function i(tt,Y){if(e){var it=tt.deletions;it===null?(tt.deletions=[Y],tt.flags|=16):it.push(Y)}}function r(tt,Y){if(!e)return null;for(;Y!==null;)i(tt,Y),Y=Y.sibling;return null}function l(tt){for(var Y=new Map;tt!==null;)tt.key===null?Y.set(tt.index,tt):Y.set(tt.key,tt),tt=tt.sibling;return Y}function f(tt,Y){return tt=Qa(tt,Y),tt.index=0,tt.sibling=null,tt}function h(tt,Y,it){return tt.index=it,e?(it=tt.alternate,it!==null?(it=it.index,it<Y?(tt.flags|=2,Y):it):(tt.flags|=134217730,Y)):(tt.flags|=1048576,Y)}function y(tt){return e&&tt.alternate===null&&(tt.flags|=134217730),tt}function N(tt,Y,it,Et){return Y===null||Y.tag!==6?(Y=gh(it,tt.mode,Et),Y.return=tt,Y):(Y=f(Y,it),Y.return=tt,Y)}function H(tt,Y,it,Et){var Qt=it.type;return Qt===q?(tt=ct(tt,Y,it.props.children,Et,it.key),Ir(tt,it),tt):Y!==null&&(Y.elementType===Qt||typeof Qt=="object"&&Qt!==null&&Qt.$$typeof===ut&&Us(Qt)===Y.type)?(Y=f(Y,it.props),Ir(Y,it),Y.return=tt,Y):(Y=Dc(it.type,it.key,it.props,null,tt.mode,Et),Ir(Y,it),Y.return=tt,Y)}function et(tt,Y,it,Et){return Y===null||Y.tag!==4||Y.stateNode.containerInfo!==it.containerInfo||Y.stateNode.implementation!==it.implementation?(Y=_h(it,tt.mode,Et),Y.return=tt,Y):(Y=f(Y,it.children||[]),Y.return=tt,Y)}function ct(tt,Y,it,Et,Qt){return Y===null||Y.tag!==7?(Y=As(it,tt.mode,Et,Qt),Y.return=tt,Y):(Y=f(Y,it),Y.return=tt,Y)}function Tt(tt,Y,it){if(typeof Y=="string"&&Y!==""||typeof Y=="number"||typeof Y=="bigint")return Y=gh(""+Y,tt.mode,it),Y.return=tt,Y;if(typeof Y=="object"&&Y!==null){switch(Y.$$typeof){case z:return it=Dc(Y.type,Y.key,Y.props,null,tt.mode,it),Ir(it,Y),it.return=tt,it;case B:return Y=_h(Y,tt.mode,it),Y.return=tt,Y;case ut:return Y=Us(Y),Tt(tt,Y,it)}if(Zt(Y)||At(Y))return Y=As(Y,tt.mode,it,null),Y.return=tt,Y;if(typeof Y.then=="function")return Tt(tt,Gc(Y),it);if(Y.$$typeof===$)return Tt(tt,Fc(tt,Y),it);Vc(tt,Y)}return null}function K(tt,Y,it,Et){var Qt=Y!==null?Y.key:null;if(typeof it=="string"&&it!==""||typeof it=="number"||typeof it=="bigint")return Qt!==null?null:N(tt,Y,""+it,Et);if(typeof it=="object"&&it!==null){switch(it.$$typeof){case z:return it.key===Qt?H(tt,Y,it,Et):null;case B:return it.key===Qt?et(tt,Y,it,Et):null;case ut:return it=Us(it),K(tt,Y,it,Et)}if(Zt(it)||At(it))return Qt!==null?null:ct(tt,Y,it,Et,null);if(typeof it.then=="function")return K(tt,Y,Gc(it),Et);if(it.$$typeof===$)return K(tt,Y,Fc(tt,it),Et);Vc(tt,it)}return null}function lt(tt,Y,it,Et,Qt){if(typeof Et=="string"&&Et!==""||typeof Et=="number"||typeof Et=="bigint")return tt=tt.get(it)||null,N(Y,tt,""+Et,Qt);if(typeof Et=="object"&&Et!==null){switch(Et.$$typeof){case z:return tt=tt.get(Et.key===null?it:Et.key)||null,H(Y,tt,Et,Qt);case B:return tt=tt.get(Et.key===null?it:Et.key)||null,et(Y,tt,Et,Qt);case ut:return Et=Us(Et),lt(tt,Y,it,Et,Qt)}if(Zt(Et)||At(Et))return tt=tt.get(it)||null,ct(Y,tt,Et,Qt,null);if(typeof Et.then=="function")return lt(tt,Y,it,Gc(Et),Qt);if(Et.$$typeof===$)return lt(tt,Y,it,Fc(Y,Et),Qt);Vc(Y,Et)}return null}function Xt(tt,Y,it,Et){for(var Qt=null,Oe=null,ae=Y,fe=Y=0,wn=null;ae!==null&&fe<it.length;fe++){ae.index>fe?(wn=ae,ae=null):wn=ae.sibling;var Ve=K(tt,ae,it[fe],Et);if(Ve===null){ae===null&&(ae=wn);break}e&&ae&&Ve.alternate===null&&i(tt,ae),Y=h(Ve,Y,fe),Oe===null?Qt=Ve:Oe.sibling=Ve,Oe=Ve,ae=wn}if(fe===it.length)return r(tt,ae),Ce&&Ja(tt,fe),Qt;if(ae===null){for(;fe<it.length;fe++)ae=Tt(tt,it[fe],Et),ae!==null&&(Y=h(ae,Y,fe),Oe===null?Qt=ae:Oe.sibling=ae,Oe=ae);return Ce&&Ja(tt,fe),Qt}for(ae=l(ae);fe<it.length;fe++)wn=lt(ae,tt,fe,it[fe],Et),wn!==null&&(e&&(Ve=wn.alternate,Ve!==null&&ae.delete(Ve.key===null?fe:Ve.key)),Y=h(wn,Y,fe),Oe===null?Qt=wn:Oe.sibling=wn,Oe=wn);return e&&ae.forEach(function(es){return i(tt,es)}),Ce&&Ja(tt,fe),Qt}function ee(tt,Y,it,Et){if(it==null)throw Error(a(151));for(var Qt=null,Oe=null,ae=Y,fe=Y=0,wn=null,Ve=it.next();ae!==null&&!Ve.done;fe++,Ve=it.next()){ae.index>fe?(wn=ae,ae=null):wn=ae.sibling;var es=K(tt,ae,Ve.value,Et);if(es===null){ae===null&&(ae=wn);break}e&&ae&&es.alternate===null&&i(tt,ae),Y=h(es,Y,fe),Oe===null?Qt=es:Oe.sibling=es,Oe=es,ae=wn}if(Ve.done)return r(tt,ae),Ce&&Ja(tt,fe),Qt;if(ae===null){for(;!Ve.done;fe++,Ve=it.next())Ve=Tt(tt,Ve.value,Et),Ve!==null&&(Y=h(Ve,Y,fe),Oe===null?Qt=Ve:Oe.sibling=Ve,Oe=Ve);return Ce&&Ja(tt,fe),Qt}for(ae=l(ae);!Ve.done;fe++,Ve=it.next())Ve=lt(ae,tt,fe,Ve.value,Et),Ve!==null&&(e&&(wn=Ve.alternate,wn!==null&&ae.delete(wn.key===null?fe:wn.key)),Y=h(Ve,Y,fe),Oe===null?Qt=Ve:Oe.sibling=Ve,Oe=Ve);return e&&ae.forEach(function(hA){return i(tt,hA)}),Ce&&Ja(tt,fe),Qt}function Me(tt,Y,it,Et){if(typeof it=="object"&&it!==null&&it.type===q&&it.key===null&&it.props.ref===void 0&&(it=it.props.children),typeof it=="object"&&it!==null){switch(it.$$typeof){case z:t:{for(var Qt=it.key;Y!==null;){if(Y.key===Qt){if(Qt=it.type,Qt===q){if(Y.tag===7){r(tt,Y.sibling),Et=f(Y,it.props.children),Ir(Et,it),Et.return=tt,tt=Et;break t}}else if(Y.elementType===Qt||typeof Qt=="object"&&Qt!==null&&Qt.$$typeof===ut&&Us(Qt)===Y.type){r(tt,Y.sibling),Et=f(Y,it.props),Ir(Et,it),Et.return=tt,tt=Et;break t}r(tt,Y);break}else i(tt,Y);Y=Y.sibling}it.type===q?(Et=As(it.props.children,tt.mode,Et,it.key),Ir(Et,it),Et.return=tt,tt=Et):(Et=Dc(it.type,it.key,it.props,null,tt.mode,Et),Ir(Et,it),Et.return=tt,tt=Et)}return y(tt);case B:t:{for(Qt=it.key;Y!==null;){if(Y.key===Qt)if(Y.tag===4&&Y.stateNode.containerInfo===it.containerInfo&&Y.stateNode.implementation===it.implementation){r(tt,Y.sibling),Et=f(Y,it.children||[]),Et.return=tt,tt=Et;break t}else{r(tt,Y);break}else i(tt,Y);Y=Y.sibling}Et=_h(it,tt.mode,Et),Et.return=tt,tt=Et}return y(tt);case ut:return it=Us(it),Me(tt,Y,it,Et)}if(Zt(it))return Xt(tt,Y,it,Et);if(At(it)){if(Qt=At(it),typeof Qt!="function")throw Error(a(150));return it=Qt.call(it),ee(tt,Y,it,Et)}if(typeof it.then=="function")return Me(tt,Y,Gc(it),Et);if(it.$$typeof===$)return Me(tt,Y,Fc(tt,it),Et);Vc(tt,it)}return typeof it=="string"&&it!==""||typeof it=="number"||typeof it=="bigint"?(it=""+it,Y!==null&&Y.tag===6?(r(tt,Y.sibling),Et=f(Y,it),Et.return=tt,tt=Et):(r(tt,Y),Et=gh(it,tt.mode,Et),Et.return=tt,tt=Et),y(tt)):r(tt,Y)}return function(tt,Y,it,Et){try{nu=0;var Qt=Me(tt,Y,it,Et);return Co=null,Qt}catch(ae){if(ae===Ro||ae===Bc)throw ae;var Oe=fi(29,ae,null,tt.mode);return Oe.lanes=Et,Oe.return=tt,Oe}}}var Ps=$_(!0),tv=$_(!1),Fr=!1;function Rh(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ch(e,i){e=e.updateQueue,i.updateQueue===e&&(i.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function zr(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Br(e,i,r){var l=e.updateQueue;if(l===null)return null;if(l=l.shared,(We&2)!==0){var f=l.pending;return f===null?i.next=i:(i.next=f.next,f.next=i),l.pending=i,i=Nc(e),F_(e,null,r),i}return wc(e,l,i,r),Nc(e)}function iu(e,i,r){if(i=i.updateQueue,i!==null&&(i=i.shared,(r&4194048)!==0)){var l=i.lanes;l&=e.pendingLanes,r|=l,i.lanes=r,Bl(e,r)}}function wh(e,i){var r=e.updateQueue,l=e.alternate;if(l!==null&&(l=l.updateQueue,r===l)){var f=null,h=null;if(r=r.firstBaseUpdate,r!==null){do{var y={lane:r.lane,tag:r.tag,payload:r.payload,callback:null,next:null};h===null?f=h=y:h=h.next=y,r=r.next}while(r!==null);h===null?f=h=i:h=h.next=i}else f=h=i;r={baseState:l.baseState,firstBaseUpdate:f,lastBaseUpdate:h,shared:l.shared,callbacks:l.callbacks},e.updateQueue=r;return}e=r.lastBaseUpdate,e===null?r.firstBaseUpdate=i:e.next=i,r.lastBaseUpdate=i}var Nh=!1;function au(){if(Nh){var e=Ao;if(e!==null)throw e}}function ru(e,i,r,l){Nh=!1;var f=e.updateQueue;Fr=!1;var h=f.firstBaseUpdate,y=f.lastBaseUpdate,N=f.shared.pending;if(N!==null){f.shared.pending=null;var H=N,et=H.next;H.next=null,y===null?h=et:y.next=et,y=H;var ct=e.alternate;ct!==null&&(ct=ct.updateQueue,N=ct.lastBaseUpdate,N!==y&&(N===null?ct.firstBaseUpdate=et:N.next=et,ct.lastBaseUpdate=H))}if(h!==null){var Tt=f.baseState;y=0,ct=et=H=null,N=h;do{var K=N.lane&-536870913,lt=K!==N.lane;if(lt?(Ue&K)===K:(l&K)===K){K!==0&&K===Ds&&(Nh=!0),ct!==null&&(ct=ct.next={lane:0,tag:N.tag,payload:N.payload,callback:null,next:null});t:{var Xt=e,ee=N;K=i;var Me=r;switch(ee.tag){case 1:if(Xt=ee.payload,typeof Xt=="function"){Tt=Xt.call(Me,Tt,K);break t}Tt=Xt;break t;case 3:Xt.flags=Xt.flags&-65537|128;case 0:if(Xt=ee.payload,K=typeof Xt=="function"?Xt.call(Me,Tt,K):Xt,K==null)break t;Tt=T({},Tt,K);break t;case 2:Fr=!0}}K=N.callback,K!==null&&(e.flags|=64,lt&&(e.flags|=8192),lt=f.callbacks,lt===null?f.callbacks=[K]:lt.push(K))}else lt={lane:K,tag:N.tag,payload:N.payload,callback:N.callback,next:null},ct===null?(et=ct=lt,H=Tt):ct=ct.next=lt,y|=K;if(N=N.next,N===null){if(N=f.shared.pending,N===null)break;lt=N,N=lt.next,lt.next=null,f.lastBaseUpdate=lt,f.shared.pending=null}}while(!0);ct===null&&(H=Tt),f.baseState=H,f.firstBaseUpdate=et,f.lastBaseUpdate=ct,h===null&&(f.shared.lanes=0),Wr|=y,e.lanes=y,e.memoizedState=Tt}}function ev(e,i){if(typeof e!="function")throw Error(a(191,e));e.call(i)}function nv(e,i){var r=e.callbacks;if(r!==null)for(e.callbacks=null,e=0;e<r.length;e++)ev(r[e],i)}var Hr=Pe(null),kc=Pe(0);function iv(e,i){e=rr,re(kc,e),re(Hr,i),rr=e|i.baseLanes}function Dh(){re(kc,rr),re(Hr,Hr.current)}function Lh(){rr=kc.current,we(Hr),we(kc)}var Wn=Pe(null),ti=null;function Gr(e){var i=e.alternate;re(Yn,Yn.current&1),re(Wn,e),ti===null&&(i===null||Hr.current!==null||i.memoizedState!==null)&&(ti=e)}function Uh(e){re(Yn,Yn.current),re(Wn,e),ti===null&&(ti=e)}function av(e){e.tag===22?(re(Yn,Yn.current),re(Wn,e),ti===null&&(ti=e)):Vr()}function Vr(){re(Yn,Yn.current),re(Wn,Wn.current)}function wi(e){we(Wn),ti===e&&(ti=null),we(Yn)}var Yn=Pe(0);function su(e,i){re(Wn,Wn.current),re(Yn,i)}function Oh(e){we(Yn),we(Wn),ti===e&&(ti=null)}function Xc(e){for(var i=e;i!==null;){if(i.tag===13){var r=i.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||nm(r)||im(r)))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!=="independent"){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===e)break;for(;i.sibling===null;){if(i.return===null||i.return===e)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var er=0,ye=null,en=null,Rn=null,qc=!1,wo=!1,Is=!1,Wc=0,ou=0,No=null,OT=0;function yn(){throw Error(a(321))}function Ph(e,i){if(i===null)return!1;for(var r=0;r<i.length&&r<e.length;r++)if(!Ci(e[r],i[r]))return!1;return!0}function Ih(e,i,r,l,f,h){return er=h,ye=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Rt.H=e===null||e.memoizedState===null?Gv:Vv,Is=!1,h=r(l,f),Is=!1,wo&&(h=sv(i,r,l,f)),rv(e),h}function rv(e){Rt.H=$c;var i=en!==null&&en.next!==null;if(er=0,Rn=en=ye=null,qc=!1,ou=0,No=null,i)throw Error(a(300));e===null||Cn||(e=e.dependencies,e!==null&&Ic(e)&&(Cn=!0))}function sv(e,i,r,l){ye=e;var f=0;do{if(wo&&(No=null),ou=0,wo=!1,25<=f)throw Error(a(301));if(f+=1,Rn=en=null,e.updateQueue!=null){var h=e.updateQueue;h.lastEffect=null,h.events=null,h.stores=null,h.memoCache!=null&&(h.memoCache.index=0)}Rt.H=VT,h=i(r,l)}while(wo);return h}function PT(){var e=Rt.H,i=e.useState()[0];return i=typeof i.then=="function"?lu(i):i,e=e.useState()[0],(en!==null?en.memoizedState:null)!==e&&(ye.flags|=1024),i}function Fh(){var e=Wc!==0;return Wc=0,e}function zh(e,i,r){i.updateQueue=e.updateQueue,i.flags&=-2053,e.lanes&=~r}function Bh(e){if(qc){for(e=e.memoizedState;e!==null;){var i=e.queue;i!==null&&(i.pending=null),e=e.next}qc=!1}er=0,Rn=en=ye=null,wo=!1,ou=Wc=0,No=null}function si(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Rn===null?ye.memoizedState=Rn=e:Rn=Rn.next=e,Rn}function Tn(){if(en===null){var e=ye.alternate;e=e!==null?e.memoizedState:null}else e=en.next;var i=Rn===null?ye.memoizedState:Rn.next;if(i!==null)Rn=i,en=e;else{if(e===null)throw ye.alternate===null?Error(a(467)):Error(a(310));en=e,e={memoizedState:en.memoizedState,baseState:en.baseState,baseQueue:en.baseQueue,queue:en.queue,next:null},Rn===null?ye.memoizedState=Rn=e:Rn=Rn.next=e}return Rn}function Yc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function lu(e){var i=ou;return ou+=1,No===null&&(No=[]),e=K_(No,e,i),i=ye,(Rn===null?i.memoizedState:Rn.next)===null&&(i=i.alternate,Rt.H=i===null||i.memoizedState===null?Gv:Vv),e}function jc(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return lu(e);if(e.$$typeof===J)return;if(e.$$typeof===$)return qn(e)}throw Error(a(438,String(e)))}function Hh(e){var i=null,r=ye.updateQueue;if(r!==null&&(i=r.memoCache),i==null){var l=ye.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(i={data:l.data.map(function(f){return f.slice()}),index:0})))}if(i==null&&(i={data:[],index:0}),r===null&&(r=Yc(),ye.updateQueue=r),r.memoCache=i,r=i.data[i.index],r===void 0)for(r=i.data[i.index]=Array(e),l=0;l<e;l++)r[l]=te;return i.index++,r}function nr(e,i){return typeof i=="function"?i(e):i}function Zc(e){var i=Tn();return Gh(i,en,e)}function Gh(e,i,r){var l=e.queue;if(l===null)throw Error(a(311));l.lastRenderedReducer=r;var f=e.baseQueue,h=l.pending;if(h!==null){if(f!==null){var y=f.next;f.next=h.next,h.next=y}i.baseQueue=f=h,l.pending=null}if(h=e.baseState,f===null)e.memoizedState=h;else{i=f.next;var N=y=null,H=null,et=i,ct=!1;do{var Tt=et.lane&-536870913;if(Tt!==et.lane?(Ue&Tt)===Tt:(er&Tt)===Tt){var K=et.revertLane;if(K===0)H!==null&&(H=H.next={lane:0,revertLane:0,gesture:null,action:et.action,hasEagerState:et.hasEagerState,eagerState:et.eagerState,next:null}),Tt===Ds&&(ct=!0);else if((er&K)===K){et=et.next,K===Ds&&(ct=!0);continue}else Tt={lane:0,revertLane:et.revertLane,gesture:null,action:et.action,hasEagerState:et.hasEagerState,eagerState:et.eagerState,next:null},H===null?(N=H=Tt,y=h):H=H.next=Tt,ye.lanes|=K,Wr|=K;Tt=et.action,Is&&r(h,Tt),h=et.hasEagerState?et.eagerState:r(h,Tt)}else K={lane:Tt,revertLane:et.revertLane,gesture:et.gesture,action:et.action,hasEagerState:et.hasEagerState,eagerState:et.eagerState,next:null},H===null?(N=H=K,y=h):H=H.next=K,ye.lanes|=Tt,Wr|=Tt;et=et.next}while(et!==null&&et!==i);if(H===null?y=h:H.next=N,!Ci(h,e.memoizedState)&&(Cn=!0,ct&&(r=Ao,r!==null)))throw r;e.memoizedState=h,e.baseState=y,e.baseQueue=H,l.lastRenderedState=h}return f===null&&(l.lanes=0),[e.memoizedState,l.dispatch]}function Vh(e){var i=Tn(),r=i.queue;if(r===null)throw Error(a(311));r.lastRenderedReducer=e;var l=r.dispatch,f=r.pending,h=i.memoizedState;if(f!==null){r.pending=null;var y=f=f.next;do h=e(h,y.action),y=y.next;while(y!==f);Ci(h,i.memoizedState)||(Cn=!0),i.memoizedState=h,i.baseQueue===null&&(i.baseState=h),r.lastRenderedState=h}return[h,l]}function ov(e,i,r){var l=ye,f=Tn(),h=Ce;if(h){if(r===void 0)throw Error(a(407));r=r()}else r=i();var y=!Ci((en||f).memoizedState,r);if(y&&(f.memoizedState=r,Cn=!0),f=f.queue,qh(cv.bind(null,l,f,e),[e]),e=f.getSnapshot!==i||y||Rn!==null&&(Rn.memoizedState.tag&1)!==0,Do(e?9:8,{destroy:void 0},uv.bind(null,l,f,r,i),null),e){if(l.flags|=2048,an===null)throw Error(a(349));h||(er&127)!==0||lv(l,i,r)}return r}function lv(e,i,r){e.flags|=16384,e={getSnapshot:i,value:r},i=ye.updateQueue,i===null?(i=Yc(),ye.updateQueue=i,i.stores=[e]):(r=i.stores,r===null?i.stores=[e]:r.push(e))}function uv(e,i,r,l){i.value=r,i.getSnapshot=l,fv(i)&&dv(e)}function cv(e,i,r){return r(function(){fv(i)&&dv(e)})}function fv(e){var i=e.getSnapshot;e=e.value;try{var r=i();return!Ci(e,r)}catch{return!0}}function dv(e){var i=bs(e,2);i!==null&&mi(i,e,2)}function kh(e){var i=si();if(typeof e=="function"){var r=e;if(e=r(),Is){wt(!0);try{r()}finally{wt(!1)}}}return i.memoizedState=i.baseState=e,i.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:nr,lastRenderedState:e},i}function hv(e,i,r,l){return e.baseState=r,Gh(e,en,typeof l=="function"?l:nr)}function IT(e,i,r,l,f){if(Jc(e))throw Error(a(485));if(e=i.action,e!==null){var h={payload:f,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(y){h.listeners.push(y)}};Rt.T!==null?r(!0):h.isTransition=!1,l(h),r=i.pending,r===null?(h.next=i.pending=h,pv(i,h)):(h.next=r.next,i.pending=r.next=h)}}function pv(e,i){var r=i.action,l=i.payload,f=e.state;if(i.isTransition){var h=Rt.T,y={};y.types=h!==null?h.types:null,Rt.T=y;try{var N=r(f,l),H=Rt.S;H!==null&&H(y,N),mv(e,i,N)}catch(et){Xh(e,i,et)}finally{h!==null&&y.types!==null&&(h.types=y.types),Rt.T=h}}else try{h=r(f,l),mv(e,i,h)}catch(et){Xh(e,i,et)}}function mv(e,i,r){r!==null&&typeof r=="object"&&typeof r.then=="function"?r.then(function(l){gv(e,i,l)},function(l){return Xh(e,i,l)}):gv(e,i,r)}function gv(e,i,r){i.status="fulfilled",i.value=r,_v(i),e.state=r,i=e.pending,i!==null&&(r=i.next,r===i?e.pending=null:(r=r.next,i.next=r,pv(e,r)))}function Xh(e,i,r){var l=e.pending;if(e.pending=null,l!==null){l=l.next;do i.status="rejected",i.reason=r,_v(i),i=i.next;while(i!==l)}e.action=null}function _v(e){e=e.listeners;for(var i=0;i<e.length;i++)(0,e[i])()}function vv(e,i){return i}function xv(e,i){if(Ce){var r=an.formState;if(r!==null){t:{var l=ye;if(Ce){if(on){e:{for(var f=on,h=Ji;f.nodeType!==8;){if(!h){f=null;break e}if(f=ta(f.nextSibling),f===null){f=null;break e}}h=f.data,f=h==="F!"||h==="F"?f:null}if(f){on=ta(f.nextSibling),l=f.data==="F!";break t}}Or(l)}l=!1}l&&(i=r[0])}}return r=si(),r.memoizedState=r.baseState=i,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:vv,lastRenderedState:i},r.queue=l,r=zv.bind(null,ye,l),l.dispatch=r,l=kh(!1),h=Kh.bind(null,ye,!1,l.queue),l=si(),f={state:i,dispatch:null,action:e,pending:null},l.queue=f,r=IT.bind(null,ye,f,h,r),f.dispatch=r,l.memoizedState=e,[i,r,!1]}function Sv(e){var i=Tn();return yv(i,en,e)}function yv(e,i,r){if(i=Gh(e,i,vv)[0],e=Zc(nr)[0],typeof i=="object"&&i!==null&&typeof i.then=="function")try{var l=lu(i)}catch(y){throw y===Ro?Bc:y}else l=i;i=Tn();var f=i.queue,h=f.dispatch;return r!==i.memoizedState&&(ye.flags|=2048,Do(9,{destroy:void 0},FT.bind(null,f,r),null)),[l,h,e]}function FT(e,i){e.action=i}function Mv(e){var i=Tn(),r=en;if(r!==null)return yv(i,r,e);Tn(),i=i.memoizedState,r=Tn();var l=r.queue.dispatch;return r.memoizedState=e,[i,l,!1]}function Do(e,i,r,l){return e={tag:e,create:r,deps:l,inst:i,next:null},i=ye.updateQueue,i===null&&(i=Yc(),ye.updateQueue=i),r=i.lastEffect,r===null?i.lastEffect=e.next=e:(l=r.next,r.next=e,e.next=l,i.lastEffect=e),e}function Ev(){return Tn().memoizedState}function Kc(e,i,r,l){var f=si();ye.flags|=e,f.memoizedState=Do(1|i,{destroy:void 0},r,l===void 0?null:l)}function Qc(e,i,r,l){var f=Tn();l=l===void 0?null:l;var h=f.memoizedState.inst;en!==null&&l!==null&&Ph(l,en.memoizedState.deps)?f.memoizedState=Do(i,h,r,l):(ye.flags|=e,f.memoizedState=Do(1|i,h,r,l))}function Tv(e,i){Kc(8390656,8,e,i)}function qh(e,i){Qc(2048,8,e,i)}function zT(e){ye.flags|=4;var i=ye.updateQueue;if(i===null)i=Yc(),ye.updateQueue=i,i.events=[e];else{var r=i.events;r===null?i.events=[e]:r.push(e)}}function bv(e){var i=Tn().memoizedState;return zT({ref:i,nextImpl:e}),function(){if((We&2)!==0)throw Error(a(440));return i.impl.apply(void 0,arguments)}}function Av(e,i){return Qc(4,2,e,i)}function Rv(e,i){return Qc(4,4,e,i)}function Cv(e,i){if(typeof i=="function"){e=e();var r=i(e);return function(){typeof r=="function"?r():i(null)}}if(i!=null)return e=e(),i.current=e,function(){i.current=null}}function wv(e,i,r){r=r!=null?r.concat([e]):null,Qc(4,4,Cv.bind(null,i,e),r)}function Wh(){}function Nv(e,i){var r=Tn();i=i===void 0?null:i;var l=r.memoizedState;return i!==null&&Ph(i,l[1])?l[0]:(r.memoizedState=[e,i],e)}function Dv(e,i){var r=Tn();i=i===void 0?null:i;var l=r.memoizedState;if(i!==null&&Ph(i,l[1]))return l[0];if(l=e(),Is){wt(!0);try{e()}finally{wt(!1)}}return r.memoizedState=[l,i],l}function Yh(e,i,r){return r===void 0||(er&1073741824)!==0&&(Ue&261930)===0?e.memoizedState=i:(e.memoizedState=r,e=Gx(),ye.lanes|=e,Wr|=e,r)}function Lv(e,i,r,l){return Ci(r,i)?r:Hr.current!==null?(e=Yh(e,r,l),Ci(e,i)||(Cn=!0),e):(er&106)===0||(er&1073741824)!==0&&(Ue&261930)===0?(Cn=!0,e.memoizedState=r):(e=Gx(),ye.lanes|=e,Wr|=e,i)}function Uv(e,i,r,l,f){var h=Vt.p;Vt.p=h!==0&&8>h?h:8;var y=Rt.T,N={};N.types=y!==null?y.types:null,Rt.T=N,Kh(e,!1,i,r);try{var H=f(),et=Rt.S;if(et!==null&&et(N,H),H!==null&&typeof H=="object"&&typeof H.then=="function"){var ct=UT(H,l);uu(e,i,ct,Ui(e))}else uu(e,i,l,Ui(e))}catch(Tt){uu(e,i,{then:function(){},status:"rejected",reason:Tt},Ui())}finally{Vt.p=h,y!==null&&N.types!==null&&(y.types=N.types),Rt.T=y}}function BT(){}function jh(e,i,r,l){if(e.tag!==5)throw Error(a(476));var f=Ov(e).queue;Uv(e,f,i,ge,r===null?BT:function(){return Pv(e),r(l)})}function Ov(e){var i=e.memoizedState;if(i!==null)return i;i={memoizedState:ge,baseState:ge,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:nr,lastRenderedState:ge},next:null};var r={};return i.next={memoizedState:r,baseState:r,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:nr,lastRenderedState:r},next:null},e.memoizedState=i,e=e.alternate,e!==null&&(e.memoizedState=i),i}function Pv(e){var i=Ov(e);i.next===null&&(i=e.alternate.memoizedState),uu(e,i.next.queue,{},Ui())}function Zh(){return qn(Ko)}function Iv(){return Tn().memoizedState}function Fv(){return Tn().memoizedState}function HT(e){for(var i=e.return;i!==null;){switch(i.tag){case 24:case 3:var r=Ui();e=zr(r);var l=Br(i,e,r);l!==null&&(mi(l,i,r),iu(l,i,r)),i={cache:Eh()},e.payload=i;return}i=i.return}}function GT(e,i,r){var l=Ui();r={lane:l,revertLane:0,gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Jc(e)?Bv(i,r):(r=ph(e,i,r,l),r!==null&&(mi(r,e,l),Hv(r,i,l)))}function zv(e,i,r){var l=Ui();uu(e,i,r,l)}function uu(e,i,r,l){var f={lane:l,revertLane:0,gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null};if(Jc(e))Bv(i,f);else{var h=e.alternate;if(e.lanes===0&&(h===null||h.lanes===0)&&(h=i.lastRenderedReducer,h!==null))try{var y=i.lastRenderedState,N=h(y,r);if(f.hasEagerState=!0,f.eagerState=N,Ci(N,y))return wc(e,i,f,0),an===null&&Cc(),!1}catch{}if(r=ph(e,i,f,l),r!==null)return mi(r,e,l),Hv(r,i,l),!0}return!1}function Kh(e,i,r,l){if(l={lane:2,revertLane:Hp(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},Jc(e)){if(i)throw Error(a(479))}else i=ph(e,r,l,2),i!==null&&mi(i,e,2)}function Jc(e){var i=e.alternate;return e===ye||i!==null&&i===ye}function Bv(e,i){wo=qc=!0;var r=e.pending;r===null?i.next=i:(i.next=r.next,r.next=i),e.pending=i}function Hv(e,i,r){if((r&4194048)!==0){var l=i.lanes;l&=e.pendingLanes,r|=l,i.lanes=r,Bl(e,r)}}var $c={readContext:qn,use:jc,useCallback:yn,useContext:yn,useEffect:yn,useImperativeHandle:yn,useLayoutEffect:yn,useInsertionEffect:yn,useMemo:yn,useReducer:yn,useRef:yn,useState:yn,useDebugValue:yn,useDeferredValue:yn,useTransition:yn,useSyncExternalStore:yn,useId:yn,useHostTransitionStatus:yn,useFormState:yn,useActionState:yn,useOptimistic:yn,useMemoCache:yn,useCacheRefresh:yn,useEffectEvent:yn},Gv={readContext:qn,use:jc,useCallback:function(e,i){return si().memoizedState=[e,i===void 0?null:i],e},useContext:qn,useEffect:Tv,useImperativeHandle:function(e,i,r){r=r!=null?r.concat([e]):null,Kc(4194308,4,Cv.bind(null,i,e),r)},useLayoutEffect:function(e,i){return Kc(4194308,4,e,i)},useInsertionEffect:function(e,i){Kc(4,2,e,i)},useMemo:function(e,i){var r=si();i=i===void 0?null:i;var l=e();if(Is){wt(!0);try{e()}finally{wt(!1)}}return r.memoizedState=[l,i],l},useReducer:function(e,i,r){var l=si();if(r!==void 0){var f=r(i);if(Is){wt(!0);try{r(i)}finally{wt(!1)}}}else f=i;return l.memoizedState=l.baseState=f,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:f},l.queue=e,e=e.dispatch=GT.bind(null,ye,e),[l.memoizedState,e]},useRef:function(e){var i=si();return e={current:e},i.memoizedState=e},useState:function(e){e=kh(e);var i=e.queue,r=zv.bind(null,ye,i);return i.dispatch=r,[e.memoizedState,r]},useDebugValue:Wh,useDeferredValue:function(e,i){var r=si();return Yh(r,e,i)},useTransition:function(){var e=kh(!1);return e=Uv.bind(null,ye,e.queue,!0,!1),si().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,i,r){var l=ye,f=si();if(Ce){if(r===void 0)throw Error(a(407));r=r()}else{if(r=i(),an===null)throw Error(a(349));(Ue&127)!==0||lv(l,i,r)}f.memoizedState=r;var h={value:r,getSnapshot:i};return f.queue=h,Tv(cv.bind(null,l,h,e),[e]),l.flags|=2048,Do(9,{destroy:void 0},uv.bind(null,l,h,r,i),null),r},useId:function(){var e=si(),i=an.identifierPrefix;if(Ce){var r=Ta,l=Ea;r=(l&~(1<<32-Kt(l)-1)).toString(32)+r,i="_"+i+"R_"+r,r=Wc++,0<r&&(i+="H"+r.toString(32)),i+="_"}else r=OT++,i="_"+i+"r_"+r.toString(32)+"_";return e.memoizedState=i},useHostTransitionStatus:Zh,useFormState:xv,useActionState:xv,useOptimistic:function(e){var i=si();i.memoizedState=i.baseState=e;var r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return i.queue=r,i=Kh.bind(null,ye,!0,r),r.dispatch=i,[e,i]},useMemoCache:Hh,useCacheRefresh:function(){return si().memoizedState=HT.bind(null,ye)},useEffectEvent:function(e){var i=si(),r={impl:e};return i.memoizedState=r,function(){if((We&2)!==0)throw Error(a(440));return r.impl.apply(void 0,arguments)}}},Vv={readContext:qn,use:jc,useCallback:Nv,useContext:qn,useEffect:qh,useImperativeHandle:wv,useInsertionEffect:Av,useLayoutEffect:Rv,useMemo:Dv,useReducer:Zc,useRef:Ev,useState:function(){return Zc(nr)},useDebugValue:Wh,useDeferredValue:function(e,i){var r=Tn();return Lv(r,en.memoizedState,e,i)},useTransition:function(){var e=Zc(nr)[0],i=Tn().memoizedState;return[typeof e=="boolean"?e:lu(e),i]},useSyncExternalStore:ov,useId:Iv,useHostTransitionStatus:Zh,useFormState:Sv,useActionState:Sv,useOptimistic:function(e,i){var r=Tn();return hv(r,en,e,i)},useMemoCache:Hh,useCacheRefresh:Fv,useEffectEvent:bv},VT={readContext:qn,use:jc,useCallback:Nv,useContext:qn,useEffect:qh,useImperativeHandle:wv,useInsertionEffect:Av,useLayoutEffect:Rv,useMemo:Dv,useReducer:Vh,useRef:Ev,useState:function(){return Vh(nr)},useDebugValue:Wh,useDeferredValue:function(e,i){var r=Tn();return en===null?Yh(r,e,i):Lv(r,en.memoizedState,e,i)},useTransition:function(){var e=Vh(nr)[0],i=Tn().memoizedState;return[typeof e=="boolean"?e:lu(e),i]},useSyncExternalStore:ov,useId:Iv,useHostTransitionStatus:Zh,useFormState:Mv,useActionState:Mv,useOptimistic:function(e,i){var r=Tn();return en!==null?hv(r,en,e,i):(r.baseState=e,[e,r.queue.dispatch])},useMemoCache:Hh,useCacheRefresh:Fv,useEffectEvent:bv};function Qh(e,i,r,l){i=e.memoizedState,r=r(l,i),r=r==null?i:T({},i,r),e.memoizedState=r,e.lanes===0&&(e.updateQueue.baseState=r)}var Jh={enqueueSetState:function(e,i,r){e=e._reactInternals;var l=Ui(),f=zr(l);f.payload=i,r!=null&&(f.callback=r),i=Br(e,f,l),i!==null&&(mi(i,e,l),iu(i,e,l))},enqueueReplaceState:function(e,i,r){e=e._reactInternals;var l=Ui(),f=zr(l);f.tag=1,f.payload=i,r!=null&&(f.callback=r),i=Br(e,f,l),i!==null&&(mi(i,e,l),iu(i,e,l))},enqueueForceUpdate:function(e,i){e=e._reactInternals;var r=Ui(),l=zr(r);l.tag=2,i!=null&&(l.callback=i),i=Br(e,l,r),i!==null&&(mi(i,e,r),iu(i,e,r))}};function kv(e,i,r,l,f,h,y){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(l,h,y):i.prototype&&i.prototype.isPureReactComponent?!Zl(r,l)||!Zl(f,h):!0}function Xv(e,i,r,l){e=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(r,l),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(r,l),i.state!==e&&Jh.enqueueReplaceState(i,i.state,null)}function Fs(e,i){var r=i;if("ref"in i){r={};for(var l in i)l!=="ref"&&(r[l]=i[l])}if(e=e.defaultProps){r===i&&(r=T({},r));for(var f in e)r[f]===void 0&&(r[f]=e[f])}return r}function qv(e){Rc(e)}function Wv(e){console.error(e)}function Yv(e){Rc(e)}function tf(e,i){try{var r=e.onUncaughtError;r(i.value,{componentStack:i.stack})}catch(l){setTimeout(function(){throw l})}}function jv(e,i,r){try{var l=e.onCaughtError;l(r.value,{componentStack:r.stack,errorBoundary:i.tag===1?i.stateNode:null})}catch(f){setTimeout(function(){throw f})}}function $h(e,i,r){return r=zr(r),r.tag=3,r.payload={element:null},r.callback=function(){tf(e,i)},r}function Zv(e){return e=zr(e),e.tag=3,e}function Kv(e,i,r,l){var f=r.type.getDerivedStateFromError;if(typeof f=="function"){var h=l.value;e.payload=function(){return f(h)},e.callback=function(){jv(i,r,l)}}var y=r.stateNode;y!==null&&typeof y.componentDidCatch=="function"&&(e.callback=function(){jv(i,r,l),typeof f!="function"&&(Yr===null?Yr=new Set([this]):Yr.add(this));var N=l.stack;this.componentDidCatch(l.value,{componentStack:N!==null?N:""})})}function kT(e,i,r,l,f){if(r.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(i=r.alternate,i!==null&&ws(i,r,f,!0),r=Wn.current,r!==null){switch(r.tag){case 31:case 13:case 19:return ti===null?Mf():r.alternate===null&&Mn===0&&(Mn=3),r.flags&=-257,r.flags|=65536,r.lanes=f,l===Hc?r.flags|=16384:(i=r.updateQueue,i===null?r.updateQueue=new Set([l]):i.add(l),Fp(e,l,f)),!1;case 22:return r.flags|=65536,l===Hc?r.flags|=16384:(i=r.updateQueue,i===null?(i={transitions:null,markerInstances:null,retryQueue:new Set([l])},r.updateQueue=i):(r=i.retryQueue,r===null?i.retryQueue=new Set([l]):r.add(l)),Fp(e,l,f)),!1}throw Error(a(435,r.tag))}return Fp(e,l,f),Mf(),!1}if(Ce)return i=Wn.current,i!==null?((i.flags&65536)===0&&(i.flags|=256),i.flags|=65536,i.lanes=f,l!==xh&&(e=Error(a(422),{cause:l}),Jl(Zi(e,r)))):(l!==xh&&(i=Error(a(423),{cause:l}),Jl(Zi(i,r))),e=e.current.alternate,e.flags|=65536,f&=-f,e.lanes|=f,l=Zi(l,r),f=$h(e.stateNode,l,f),wh(e,f),Mn!==4&&(Mn=2)),!1;var h=Error(a(520),{cause:l});if(h=Zi(h,r),_u===null?_u=[h]:_u.push(h),Mn!==4&&(Mn=2),i===null)return!0;l=Zi(l,r),r=i;do{switch(r.tag){case 3:return r.flags|=65536,e=f&-f,r.lanes|=e,e=$h(r.stateNode,l,e),wh(r,e),!1;case 1:if(i=r.type,h=r.stateNode,(r.flags&128)===0&&(typeof i.getDerivedStateFromError=="function"||h!==null&&typeof h.componentDidCatch=="function"&&(Yr===null||!Yr.has(h))))return r.flags|=65536,f&=-f,r.lanes|=f,f=Zv(f),Kv(f,e,r,l),wh(r,f),!1;break;case 22:if(r.memoizedState!==null)return r.flags|=65536,!1}r=r.return}while(r!==null);return!1}var tp=Error(a(461)),Cn=!1;function On(e,i,r,l){i.child=e===null?tv(i,null,r,l):Ps(i,e.child,r,l)}function Qv(e,i,r,l,f){r=r.render;var h=i.ref;if("ref"in l){var y={};for(var N in l)N!=="ref"&&(y[N]=l[N])}else y=l;return Ns(i),l=Ih(e,i,r,y,h,f),N=Fh(),e!==null&&!Cn?(zh(e,i,f),ir(e,i,f)):(Ce&&N&&Uc(i),i.flags|=1,On(e,i,l,f),i.child)}function Jv(e,i,r,l,f){if(e===null){var h=r.type;return typeof h=="function"&&!mh(h)&&h.defaultProps===void 0&&r.compare===null?(i.tag=15,i.type=h,$v(e,i,h,l,f)):(e=Dc(r.type,null,l,i,i.mode,f),e.ref=i.ref,e.return=i,i.child=e)}if(h=e.child,!lp(e,f)){var y=h.memoizedProps;if(r=r.compare,r=r!==null?r:Zl,r(y,l)&&e.ref===i.ref)return ir(e,i,f)}return i.flags|=1,e=Qa(h,l),e.ref=i.ref,e.return=i,i.child=e}function $v(e,i,r,l,f){if(e!==null){var h=e.memoizedProps;if(Zl(h,l)&&e.ref===i.ref)if(Cn=!1,i.pendingProps=l=h,lp(e,f))(e.flags&131072)!==0&&(Cn=!0);else return i.lanes=e.lanes,ir(e,i,f)}return ep(e,i,r,l,f)}function tx(e,i,r,l){var f=l.children,h=e!==null?e.memoizedState:null;if(e===null&&i.stateNode===null&&(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((i.flags&128)!==0){if(h=h!==null?h.baseLanes|r:r,e!==null){for(l=i.child=e.child,f=0;l!==null;)f=f|l.lanes|l.childLanes,l=l.sibling;l=f&~h}else l=0,i.child=null;return ex(e,i,h,r,l)}if((r&536870912)!==0)i.memoizedState={baseLanes:0,cachePool:null},e!==null&&zc(i,h!==null?h.cachePool:null),h!==null?iv(i,h):Dh(),av(i);else return l=i.lanes=536870912,ex(e,i,h!==null?h.baseLanes|r:r,r,l)}else h!==null?(zc(i,h.cachePool),iv(i,h),Vr(),i.memoizedState=null):(e!==null&&zc(i,null),Dh(),Vr());return On(e,i,f,r),i.child}function cu(e,i){return e!==null&&e.tag===22||i.stateNode!==null||(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.sibling}function ex(e,i,r,l,f){var h=bh();return h=h===null?null:{parent:An._currentValue,pool:h},i.memoizedState={baseLanes:r,cachePool:h},e!==null&&zc(i,null),Dh(),av(i),e!==null&&ws(e,i,l,!0),i.childLanes=f,null}function ef(e,i){return i=nf({mode:i.mode,children:i.children},e.mode),i.ref=e.ref,e.child=i,i.return=e,i}function nx(e,i,r){return Ps(i,e.child,null,r),e=ef(i,i.pendingProps),e.flags|=2,wi(i),i.memoizedState=null,e}function XT(e,i,r){var l=i.pendingProps,f=(i.flags&128)!==0;if(i.flags&=-129,e===null){if(Ce){if(l.mode==="hidden")return e=ef(i,l),i.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},cu(null,e);if(Uh(i),(e=on)?(e=CS(e,Ji),e=e!==null&&e.data==="&"?e:null,e!==null&&(i.memoizedState={dehydrated:e,treeContext:Lr!==null?{id:Ea,overflow:Ta}:null,retryLane:536870912,hydrationErrors:null},r=B_(e),r.return=i,i.child=r,Bn=i,on=null)):e=null,e===null)throw Or(i);return i.lanes=536870912,null}return ef(i,l)}var h=e.memoizedState;if(h!==null){var y=h.dehydrated;if(Uh(i),f)if(i.flags&256)i.flags&=-257,i=nx(e,i,r);else if(i.memoizedState!==null)i.child=e.child,i.flags|=128,i=null;else throw Error(a(558));else if(Cn||ws(e,i,r,!1),f=(r&e.childLanes)!==0,Cn||f){if(Hr.current===null){if(l=an,l!==null&&(y=wr(l,r),y!==0&&y!==h.retryLane))throw h.retryLane=y,bs(e,y),mi(l,e,y),tp;Mf()}i=nx(e,i,r)}else e=h.treeContext,on=ta(y.nextSibling),Bn=i,Ce=!0,Ur=null,Ji=!1,e!==null&&V_(i,e),i=ef(i,l),i.flags|=134221824;return i}return e=Qa(e.child,{mode:l.mode,children:l.children}),e.ref=i.ref,i.child=e,e.return=i,e}function Lo(e,i){var r=i.ref;if(r===null)e!==null&&e.ref!==null&&(i.flags|=4194816);else{if(typeof r!="function"&&typeof r!="object")throw Error(a(284));(e===null||e.ref!==r)&&(i.flags|=4194816)}}function ep(e,i,r,l,f){return Ns(i),r=Ih(e,i,r,l,void 0,f),l=Fh(),e!==null&&!Cn?(zh(e,i,f),ir(e,i,f)):(Ce&&l&&Uc(i),i.flags|=1,On(e,i,r,f),i.child)}function ix(e,i,r,l,f,h){return Ns(i),i.updateQueue=null,r=sv(i,l,r,f),rv(e),l=Fh(),e!==null&&!Cn?(zh(e,i,h),ir(e,i,h)):(Ce&&l&&Uc(i),i.flags|=1,On(e,i,r,h),i.child)}function ax(e,i,r,l,f){if(Ns(i),i.stateNode===null){var h=Mo,y=r.contextType;typeof y=="object"&&y!==null&&(h=qn(y)),h=new r(l,h),i.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,h.updater=Jh,i.stateNode=h,h._reactInternals=i,h=i.stateNode,h.props=l,h.state=i.memoizedState,h.refs={},Rh(i),y=r.contextType,h.context=typeof y=="object"&&y!==null?qn(y):Mo,h.state=i.memoizedState,y=r.getDerivedStateFromProps,typeof y=="function"&&(Qh(i,r,y,l),h.state=i.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(y=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),y!==h.state&&Jh.enqueueReplaceState(h,h.state,null),ru(i,l,h,f),au(),h.state=i.memoizedState),typeof h.componentDidMount=="function"&&(i.flags|=4194308),l=!0}else if(e===null){h=i.stateNode;var N=i.memoizedProps,H=Fs(r,N);h.props=H;var et=h.context,ct=r.contextType;y=Mo,typeof ct=="object"&&ct!==null&&(y=qn(ct));var Tt=r.getDerivedStateFromProps;ct=typeof Tt=="function"||typeof h.getSnapshotBeforeUpdate=="function",N=i.pendingProps!==N,ct||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(N||et!==y)&&Xv(i,h,l,y),Fr=!1;var K=i.memoizedState;h.state=K,ru(i,l,h,f),au(),et=i.memoizedState,N||K!==et||Fr?(typeof Tt=="function"&&(Qh(i,r,Tt,l),et=i.memoizedState),(H=Fr||kv(i,r,H,l,K,et,y))?(ct||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount()),typeof h.componentDidMount=="function"&&(i.flags|=4194308)):(typeof h.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=l,i.memoizedState=et),h.props=l,h.state=et,h.context=y,l=H):(typeof h.componentDidMount=="function"&&(i.flags|=4194308),l=!1)}else{h=i.stateNode,Ch(e,i),y=i.memoizedProps,ct=Fs(r,y),h.props=ct,Tt=i.pendingProps,K=h.context,et=r.contextType,H=Mo,typeof et=="object"&&et!==null&&(H=qn(et)),N=r.getDerivedStateFromProps,(et=typeof N=="function"||typeof h.getSnapshotBeforeUpdate=="function")||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(y!==Tt||K!==H)&&Xv(i,h,l,H),Fr=!1,K=i.memoizedState,h.state=K,ru(i,l,h,f),au();var lt=i.memoizedState;y!==Tt||K!==lt||Fr||e!==null&&e.dependencies!==null&&Ic(e.dependencies)?(typeof N=="function"&&(Qh(i,r,N,l),lt=i.memoizedState),(ct=Fr||kv(i,r,ct,l,K,lt,H)||e!==null&&e.dependencies!==null&&Ic(e.dependencies))?(et||typeof h.UNSAFE_componentWillUpdate!="function"&&typeof h.componentWillUpdate!="function"||(typeof h.componentWillUpdate=="function"&&h.componentWillUpdate(l,lt,H),typeof h.UNSAFE_componentWillUpdate=="function"&&h.UNSAFE_componentWillUpdate(l,lt,H)),typeof h.componentDidUpdate=="function"&&(i.flags|=4),typeof h.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof h.componentDidUpdate!="function"||y===e.memoizedProps&&K===e.memoizedState||(i.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||y===e.memoizedProps&&K===e.memoizedState||(i.flags|=1024),i.memoizedProps=l,i.memoizedState=lt),h.props=l,h.state=lt,h.context=H,l=ct):(typeof h.componentDidUpdate!="function"||y===e.memoizedProps&&K===e.memoizedState||(i.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||y===e.memoizedProps&&K===e.memoizedState||(i.flags|=1024),l=!1)}return h=l,Lo(e,i),l=(i.flags&128)!==0,h||l?(h=i.stateNode,r=l&&typeof r.getDerivedStateFromError!="function"?null:h.render(),i.flags|=1,e!==null&&l?(i.child=Ps(i,e.child,null,f),i.child=Ps(i,null,r,f)):On(e,i,r,f),i.memoizedState=h.state,e=i.child):e=ir(e,i,f),e}function rx(e,i,r,l){return Rs(),i.flags|=256,On(e,i,r,l),i.child}var np={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function ip(e){return{baseLanes:e,cachePool:j_()}}function ap(e,i,r){return e=e!==null?e.childLanes&~r:0,i&&(e|=Li),e}function sx(e,i,r){var l=i.pendingProps,f=!1,h=(i.flags&128)!==0,y;if((y=h)||(y=e!==null&&e.memoizedState===null?!1:(Yn.current&2)!==0),y&&(f=!0,i.flags&=-129),y=(i.flags&32)!==0,i.flags&=-33,e===null){if(Ce){if(f?Gr(i):Vr(),(e=on)?(e=CS(e,Ji),e=e!==null&&e.data!=="&"?e:null,e!==null&&(i.memoizedState={dehydrated:e,treeContext:Lr!==null?{id:Ea,overflow:Ta}:null,retryLane:536870912,hydrationErrors:null},r=B_(e),r.return=i,i.child=r,Bn=i,on=null)):e=null,e===null)throw Or(i);return im(e)?i.lanes=32:i.lanes=536870912,null}return h=l.children,l=l.fallback,f?(Vr(),f=i.mode,h=nf({mode:"hidden",children:h},f),l=As(l,f,r,null),h.return=i,l.return=i,h.sibling=l,i.child=h,l=i.child,l.memoizedState=ip(r),l.childLanes=ap(e,y,r),i.memoizedState=np,cu(null,l)):(Gr(i),rp(i,h))}var N=e.memoizedState;if(N!==null){var H=N.dehydrated;if(H!==null)return qT(e,i,h,y,l,H,N,r)}return f?(Vr(),f=l.fallback,h=i.mode,N=e.child,H=N.sibling,l=Qa(N,{mode:"hidden",children:l.children}),l.subtreeFlags=N.subtreeFlags&1206910976,H!==null?f=Qa(H,f):(f=As(f,h,r,null),f.flags|=2),f.return=i,l.return=i,l.sibling=f,i.child=l,cu(null,l),l=i.child,f=e.child.memoizedState,f===null?f=ip(r):(h=f.cachePool,h!==null?(N=An._currentValue,h=h.parent!==N?{parent:N,pool:N}:h):h=j_(),f={baseLanes:f.baseLanes|r,cachePool:h}),l.memoizedState=f,l.childLanes=ap(e,y,r),i.memoizedState=np,cu(e.child,l)):(Gr(i),r=e.child,e=r.sibling,r=Qa(r,{mode:"visible",children:l.children}),r.return=i,r.sibling=null,e!==null&&(y=i.deletions,y===null?(i.deletions=[e],i.flags|=16):y.push(e)),i.child=r,i.memoizedState=null,r)}function rp(e,i){return i=nf({mode:"visible",children:i},e.mode),i.return=e,e.child=i}function nf(e,i){return e=fi(22,e,null,i),e.lanes=0,e}function af(e,i,r){return Ps(i,e.child,null,r),e=rp(i,i.pendingProps.children),e.flags|=2,i.memoizedState=null,e}function qT(e,i,r,l,f,h,y,N){if(r)return i.flags&256?(Gr(i),i.flags&=-257,af(e,i,N)):i.memoizedState!==null?(Vr(),i.child=e.child,i.flags|=128,null):(Vr(),h=f.fallback,y=i.mode,f=nf({mode:"visible",children:f.children},y),h=As(h,y,N,null),h.flags|=2,f.return=i,h.return=i,f.sibling=h,i.child=f,Ps(i,e.child,null,N),f=i.child,f.memoizedState=ip(N),f.childLanes=ap(e,l,N),i.memoizedState=np,cu(null,f));if(Gr(i),im(h)){if(l=h.nextSibling&&h.nextSibling.dataset,l)var H=l.dgst;return l=H,l!==""&&(f=Error(a(419)),f.stack="",f.digest=l,Jl({value:f,source:null,stack:null})),af(e,i,N)}if(Cn||ws(e,i,N,!1),l=(N&e.childLanes)!==0,Cn||l){if(Hr.current!==null)return af(e,i,N);if(l=an,l!==null&&(f=wr(l,N),f!==0&&f!==y.retryLane))throw y.retryLane=f,bs(e,f),mi(l,e,f),tp;return nm(h)||Mf(),af(e,i,N)}return nm(h)?(i.flags|=192,i.child=e.child,null):(e=y.treeContext,on=ta(h.nextSibling),Bn=i,Ce=!0,Ur=null,Ji=!1,e!==null&&V_(i,e),i=rp(i,f.children),i.flags|=134221824,i)}function ox(e,i,r){e.lanes|=i;var l=e.alternate;l!==null&&(l.lanes|=i),Pc(e.return,i,r)}function lx(e){for(var i=null;e!==null;){var r=e.alternate;r!==null&&Xc(r)===null&&(i=e),e=e.sibling}return i}function rf(e,i,r,l,f,h){var y=e.memoizedState;y===null?e.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:l,tail:r,tailMode:f,treeForkCount:h}:(y.isBackwards=i,y.rendering=null,y.renderingStartTime=0,y.last=l,y.tail=r,y.tailMode=f,y.treeForkCount=h)}function sp(e){var i=e.child;for(e.child=null;i!==null;){var r=i.sibling;i.sibling=e.child,e.child=i,i=r}}function op(e,i,r){var l=i.pendingProps,f=l.revealOrder,h=l.tail;l=l.children;var y=Yn.current;if(i.flags&128)return su(i,y),null;var N=(y&2)!==0;if(N?(y=y&1|2,i.flags|=128):y&=1,su(i,y),f==="backwards"&&e!==null?(sp(e),On(e,i,l,r),sp(e)):On(e,i,l,r),l=Ce?Ql:0,!N&&e!==null&&(e.flags&128)!==0)t:for(e=i.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&ox(e,r,i);else if(e.tag===19)ox(e,r,i);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===i)break t;for(;e.sibling===null;){if(e.return===null||e.return===i)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(f){case"backwards":r=lx(i.child),r===null?(f=i.child,i.child=null):(f=r.sibling,r.sibling=null,sp(i)),rf(i,!0,f,null,h,l);break;case"unstable_legacy-backwards":for(r=null,f=i.child,i.child=null;f!==null;){if(e=f.alternate,e!==null&&Xc(e)===null){i.child=f;break}e=f.sibling,f.sibling=r,r=f,f=e}rf(i,!0,r,null,h,l);break;case"together":rf(i,!1,null,null,void 0,l);break;case"independent":i.memoizedState=null;break;default:r=lx(i.child),r===null?(f=i.child,i.child=null):(f=r.sibling,r.sibling=null),rf(i,!1,f,r,h,l)}return i.child}function ux(e,i,r){var l=i.pendingProps;return Pr(i,i.type,l.value),On(e,i,l.children,r),i.child}function ir(e,i,r){if(e!==null&&(i.dependencies=e.dependencies),Wr|=i.lanes,(r&i.childLanes)===0)if(e!==null){if(ws(e,i,r,!1),(r&i.childLanes)===0)return null}else return null;if(e!==null&&i.child!==e.child)throw Error(a(153));if(i.child!==null){for(e=i.child,r=Qa(e,e.pendingProps),i.child=r,r.return=i;e.sibling!==null;)e=e.sibling,r=r.sibling=Qa(e,e.pendingProps),r.return=i;r.sibling=null}return i.child}function lp(e,i){return(e.lanes&i)!==0?!0:(e=e.dependencies,!!(e!==null&&Ic(e)))}function WT(e,i,r){switch(i.tag){case 3:le(i,i.stateNode.containerInfo),Pr(i,An,e.memoizedState.cache),Rs();break;case 27:case 5:se(i);break;case 4:le(i,i.stateNode.containerInfo);break;case 10:Pr(i,i.type,i.memoizedProps.value);break;case 31:if(i.memoizedState!==null)return i.flags|=128,Uh(i),null;break;case 13:var l=i.memoizedState;if(l!==null){if(l.dehydrated!==null)return Gr(i),i.flags|=128,null;l=ws(e,i,r,!1);var f=i.child.childLanes;return l||(r&f)!==0?sx(e,i,r):(Gr(i),e=ir(e,i,r),e!==null?e.sibling:null)}Gr(i);break;case 19:if(i.flags&128)return op(e,i,r);if(f=(e.flags&128)!==0,l=(r&i.childLanes)!==0,l||(ws(e,i,r,!1),l=(r&i.childLanes)!==0),f){if(l)return op(e,i,r);i.flags|=128}if(f=i.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),su(i,Yn.current),l)break;return null;case 22:return i.lanes=0,tx(e,i,r,i.pendingProps);case 24:Pr(i,An,e.memoizedState.cache)}return ir(e,i,r)}function cx(e,i,r){if(e!==null)if(e.memoizedProps!==i.pendingProps)Cn=!0;else{if(!lp(e,r)&&(i.flags&128)===0)return Cn=!1,WT(e,i,r);Cn=(e.flags&131072)!==0}else Cn=!1,Ce&&(i.flags&1048576)!==0&&G_(i,Ql,i.index);switch(i.lanes=0,i.tag){case 16:t:{var l=i.pendingProps;if(e=Us(i.elementType),i.type=e,typeof e=="function")mh(e)?(l=Fs(e,l),i.tag=1,i=ax(null,i,e,l,r)):(i.tag=0,i=ep(null,i,e,l,r));else{if(e!=null){var f=e.$$typeof;if(f===V){i.tag=11,i=Qv(null,i,e,l,r);break t}else if(f===nt){i.tag=14,i=Jv(null,i,e,l,r);break t}else if(f===$){i.tag=10,i.type=e,i=ux(null,i,r);break t}}throw i=Dt(e)||e,Error(a(306,i,""))}}return i;case 0:return ep(e,i,i.type,i.pendingProps,r);case 1:return l=i.type,f=Fs(l,i.pendingProps),ax(e,i,l,f,r);case 3:t:{if(le(i,i.stateNode.containerInfo),e===null)throw Error(a(387));l=i.pendingProps;var h=i.memoizedState;f=h.element,Ch(e,i),ru(i,l,null,r);var y=i.memoizedState;if(l=y.cache,Pr(i,An,l),l!==h.cache&&Mh(i,[An],r,!0),au(),l=y.element,h.isDehydrated)if(h={element:l,isDehydrated:!1,cache:y.cache},i.updateQueue.baseState=h,i.memoizedState=h,i.flags&256){i=rx(e,i,l,r);break t}else if(l!==f){f=Zi(Error(a(424)),i),Jl(f),i=rx(e,i,l,r);break t}else for(e=i.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,on=ta(e.firstChild),Bn=i,Ce=!0,Ur=null,Ji=!0,r=tv(i,null,l,r),i.child=r;r;)r.flags=r.flags&-3|134221824,r=r.sibling;else{if(Rs(),l===f){i=ir(e,i,r);break t}On(e,i,l,r)}i=i.child}return i;case 26:return Lo(e,i),e===null?(r=PS(i.type,null,i.pendingProps,null))?i.memoizedState=r:Ce||(i.stateNode=pS(i.type,i.pendingProps,ue.current,i)):i.memoizedState=PS(i.type,e.memoizedProps,i.pendingProps,e.memoizedState),null;case 27:return se(i),e===null&&Ce&&(l=i.stateNode=DS(i.type,i.pendingProps,ue.current),Bn=i,Ji=!0,f=on,Kr(i.type)?(am=f,on=ta(l.firstChild)):on=f),On(e,i,i.pendingProps.children,r),Lo(e,i),e===null&&(i.flags|=4194304),i.child;case 5:return e===null&&Ce&&((f=l=on)&&(l=Hb(l,i.type,i.pendingProps,Ji),l!==null?(i.stateNode=l,Bn=i,on=ta(l.firstChild),Ji=!1,f=!0):f=!1),f||Or(i)),se(i),f=i.type,h=i.pendingProps,y=e!==null?e.memoizedProps:null,l=h.children,Zp(f,h)?l=null:y!==null&&Zp(f,y)&&(i.flags|=32),i.memoizedState!==null&&(f=Ih(e,i,PT,null,null,r),Ko._currentValue=f),Lo(e,i),On(e,i,l,r),i.child;case 6:return e===null&&Ce&&((e=r=on)&&(r=Gb(r,i.pendingProps,Ji),r!==null?(i.stateNode=r,Bn=i,on=null,e=!0):e=!1),e||Or(i)),null;case 13:return sx(e,i,r);case 4:return le(i,i.stateNode.containerInfo),l=i.pendingProps,e===null?i.child=Ps(i,null,l,r):On(e,i,l,r),i.child;case 11:return Qv(e,i,i.type,i.pendingProps,r);case 7:return l=i.pendingProps,Lo(e,i),On(e,i,l,r),i.child;case 8:return On(e,i,i.pendingProps.children,r),i.child;case 12:return On(e,i,i.pendingProps.children,r),i.child;case 10:return ux(e,i,r);case 9:return f=i.type._context,l=i.pendingProps.children,Ns(i),f=qn(f),l=l(f),i.flags|=1,On(e,i,l,r),i.child;case 14:return Jv(e,i,i.type,i.pendingProps,r);case 15:return $v(e,i,i.type,i.pendingProps,r);case 19:return op(e,i,r);case 31:return XT(e,i,r);case 22:return tx(e,i,r,i.pendingProps);case 24:return Ns(i),l=qn(An),e===null?(f=bh(),f===null&&(f=an,h=Eh(),f.pooledCache=h,h.refCount++,h!==null&&(f.pooledCacheLanes|=r),f=h),i.memoizedState={parent:l,cache:f},Rh(i),Pr(i,An,f)):((e.lanes&r)!==0&&(Ch(e,i),ru(i,null,null,r),au()),f=e.memoizedState,h=i.memoizedState,f.parent!==l?(f={parent:l,cache:l},i.memoizedState=f,i.lanes===0&&(i.memoizedState=i.updateQueue.baseState=f),Pr(i,An,l)):(l=h.cache,Pr(i,An,l),l!==f.cache&&Mh(i,[An],r,!0))),On(e,i,i.pendingProps.children,r),i.child;case 30:return i.stateNode===null&&(i.stateNode={autoName:null,paired:null,clones:null,ref:null}),l=i.pendingProps,l.name!=null&&l.name!=="auto"?i.flags|=e===null?18882560:18874368:Ce&&Uc(i),e!==null&&e.memoizedProps.name!==l.name?i.flags|=4194816:Lo(e,i),On(e,i,l.children,r),i.child;case 29:throw i.pendingProps}throw Error(a(156,i.tag))}function ar(e){e.flags|=4}function up(e,i,r,l,f){var h;if((h=(e.mode&32)!==0)&&(h=r===null?BS(i,l):BS(i,l)&&(l.src!==r.src||l.srcSet!==r.srcSet)),h){if(e.flags|=16777216,(f&335544128)===f)if(e.stateNode.complete)e.flags|=8192;else if(qx())e.flags|=8192;else throw Os=Hc,Ah}else e.flags&=-16777217}function fx(e,i){if(i.type!=="stylesheet"||(i.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!HS(i))if(qx())e.flags|=8192;else throw Os=Hc,Ah}function sf(e,i){i!==null&&(e.flags|=4),e.flags&16384&&(i=e.tag!==22?uo():536870912,e.lanes|=i,Fo|=i)}function fu(e,i){if(!Ce)switch(e.tailMode){case"visible":break;case"collapsed":for(var r=e.tail,l=null;r!==null;)r.alternate!==null&&(l=r),r=r.sibling;l===null?i||e.tail===null?e.tail=null:e.tail.sibling=null:l.sibling=null;break;default:for(i=e.tail,r=null;i!==null;)i.alternate!==null&&(r=i),i=i.sibling;r===null?e.tail=null:r.sibling=null}}function ln(e){var i=e.alternate!==null&&e.alternate.child===e.child,r=0,l=0;if(i)for(var f=e.child;f!==null;)r|=f.lanes|f.childLanes,l|=f.subtreeFlags&1206910976,l|=f.flags&1206910976,f.return=e,f=f.sibling;else for(f=e.child;f!==null;)r|=f.lanes|f.childLanes,l|=f.subtreeFlags,l|=f.flags,f.return=e,f=f.sibling;return e.subtreeFlags|=l,e.childLanes=r,i}function YT(e,i,r){var l=i.pendingProps;switch(vh(i),i.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ln(i),null;case 1:return ln(i),null;case 3:return r=i.stateNode,l=null,e!==null&&(l=e.memoizedState.cache),i.memoizedState.cache!==l&&(i.flags|=2048),tr(An),j(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(bo(i)?ar(i):e===null||e.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,Sh())),ln(i),null;case 26:var f=i.type,h=i.memoizedState;return e===null?(ar(i),h!==null?(ln(i),fx(i,h)):(ln(i),up(i,f,null,l,r))):h?h!==e.memoizedState?(ar(i),ln(i),fx(i,h)):(ln(i),i.flags&=-16777217):(e=e.memoizedProps,e!==l&&ar(i),ln(i),up(i,f,e,l,r)),null;case 27:if(Te(i),r=ue.current,f=i.type,e!==null&&i.stateNode!=null)e.memoizedProps!==l&&ar(i);else{if(!l){if(i.stateNode===null)throw Error(a(166));return ln(i),i.subtreeFlags&=-33554433,null}e=Nt.current,bo(i)?k_(i):(e=DS(f,l,r),i.stateNode=e,ar(i))}return ln(i),i.subtreeFlags&=-33554433,null;case 5:if(Te(i),f=i.type,e!==null&&i.stateNode!=null)e.memoizedProps!==l&&ar(i);else{if(!l){if(i.stateNode===null)throw Error(a(166));return ln(i),i.subtreeFlags&=-33554433,null}if(h=Nt.current,bo(i))k_(i);else{var y=Mu(ue.current);switch(h){case 1:h=y.createElementNS("http://www.w3.org/2000/svg",f);break;case 2:h=y.createElementNS("http://www.w3.org/1998/Math/MathML",f);break;default:switch(f){case"svg":h=y.createElementNS("http://www.w3.org/2000/svg",f);break;case"math":h=y.createElementNS("http://www.w3.org/1998/Math/MathML",f);break;case"script":h=y.createElement("div"),h.innerHTML="<script><\/script>",h=h.removeChild(h.firstChild);break;case"select":h=typeof l.is=="string"?y.createElement("select",{is:l.is}):y.createElement("select"),l.multiple?h.multiple=!0:l.size&&(h.size=l.size);break;default:h=typeof l.is=="string"?y.createElement(f,{is:l.is}):y.createElement(f)}}h[Un]=i,h[Xn]=l;t:for(y=i.child;y!==null;){if(y.tag===5||y.tag===6)h.appendChild(y.stateNode);else if(y.tag!==4&&y.tag!==27&&y.child!==null){y.child.return=y,y=y.child;continue}if(y===i)break t;for(;y.sibling===null;){if(y.return===null||y.return===i)break t;y=y.return}y.sibling.return=y.return,y=y.sibling}i.stateNode=h;t:switch(Zn(h,f,l),f){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break t;case"img":l=!0;break t;default:l=!1}l&&ar(i)}}return ln(i),i.subtreeFlags&=-33554433,up(i,i.type,e===null?null:e.memoizedProps,i.pendingProps,r),null;case 6:if(e&&i.stateNode!=null)e.memoizedProps!==l&&ar(i);else{if(typeof l!="string"&&i.stateNode===null)throw Error(a(166));if(e=ue.current,bo(i)){if(e=i.stateNode,r=i.memoizedProps,l=null,f=Bn,f!==null)switch(f.tag){case 27:case 5:l=f.memoizedProps}e[Un]=i,e=!!(e.nodeValue===r||l!==null&&l.suppressHydrationWarning===!0||cS(e.nodeValue,r)),e||Or(i,!0)}else e=Mu(e).createTextNode(l),e[Un]=i,i.stateNode=e}return ln(i),null;case 31:if(r=i.memoizedState,e===null||e.memoizedState!==null){if(l=bo(i),r!==null){if(e===null){if(!l)throw Error(a(318));if(e=i.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(a(557));e[Un]=i}else Rs(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;ln(i),e=!1}else r=Sh(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=r),e=!0;if(!e)return i.flags&256?(wi(i),i):(wi(i),null);if((i.flags&128)!==0)throw Error(a(558))}return ln(i),null;case 13:if(l=i.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(f=bo(i),l!==null&&l.dehydrated!==null){if(e===null){if(!f)throw Error(a(318));if(f=i.memoizedState,f=f!==null?f.dehydrated:null,!f)throw Error(a(317));f[Un]=i}else Rs(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;ln(i),f=!1}else f=Sh(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=f),f=!0;if(!f)return i.flags&256?(wi(i),i):(wi(i),null)}return wi(i),(i.flags&128)!==0?(i.lanes=r,i):(r=l!==null,e=e!==null&&e.memoizedState!==null,r&&(l=i.child,f=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(f=l.alternate.memoizedState.cachePool.pool),h=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(h=l.memoizedState.cachePool.pool),h!==f&&(l.flags|=2048)),r!==e&&r&&(i.child.flags|=8192),sf(i,i.updateQueue),ln(i),null);case 4:return j(),e===null&&Xp(i.stateNode.containerInfo),i.flags|=67108864,ln(i),null;case 10:return tr(i.type),ln(i),null;case 19:if(Oh(i),l=i.memoizedState,l===null)return ln(i),null;if(f=(i.flags&128)!==0,h=l.rendering,h===null)if(f)fu(l,!1);else{if(Mn!==0||e!==null&&(e.flags&128)!==0)for(e=i.child;e!==null;){if(h=Xc(e),h!==null){for(i.flags|=128,fu(l,!1),e=h.updateQueue,i.updateQueue=e,sf(i,e),i.subtreeFlags=0,e=r,r=i.child;r!==null;)z_(r,e),r=r.sibling;return su(i,Yn.current&1|2),Ce&&Ja(i,l.treeForkCount),i.child}e=e.sibling}l.tail!==null&&dt()>vf&&(i.flags|=128,f=!0,fu(l,!1),i.lanes=4194304)}else{if(!f)if(e=Xc(h),e!==null){if(i.flags|=128,f=!0,e=e.updateQueue,i.updateQueue=e,sf(i,e),fu(l,!0),l.tail===null&&l.tailMode!=="collapsed"&&l.tailMode!=="visible"&&!h.alternate&&!Ce)return ln(i),null}else 2*dt()-l.renderingStartTime>vf&&r!==536870912&&(i.flags|=128,f=!0,fu(l,!1),i.lanes=4194304);l.isBackwards?(h.sibling=i.child,i.child=h):(e=l.last,e!==null?e.sibling=h:i.child=h,l.last=h)}if(l.tail!==null){e=l.tail;t:{for(r=e;r!==null;){if(r.alternate!==null){r=!1;break t}r=r.sibling}r=!0}return l.rendering=e,l.tail=e.sibling,l.renderingStartTime=dt(),e.sibling=null,h=Yn.current,h=f?h&1|2:h&1,l.tailMode==="visible"||l.tailMode==="collapsed"||!r||Ce?su(i,h):(r=h,re(Wn,i),re(Yn,r),ti===null&&(ti=i)),Ce&&Ja(i,l.treeForkCount),e}return ln(i),null;case 22:case 23:return wi(i),Lh(),l=i.memoizedState!==null,e!==null?e.memoizedState!==null!==l&&(i.flags|=8192):l&&(i.flags|=8192),l?(r&536870912)!==0&&(i.flags&128)===0&&(ln(i),i.subtreeFlags&6&&(i.flags|=8192)):ln(i),r=i.updateQueue,r!==null&&sf(i,r.retryQueue),r=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),l=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(l=i.memoizedState.cachePool.pool),l!==r&&(i.flags|=2048),e!==null&&we(Ls),null;case 24:return r=null,e!==null&&(r=e.memoizedState.cache),i.memoizedState.cache!==r&&(i.flags|=2048),tr(An),ln(i),null;case 25:return null;case 30:return i.flags|=33554432,ln(i),null}throw Error(a(156,i.tag))}function jT(e,i){switch(vh(i),i.tag){case 1:return e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 3:return tr(An),j(),e=i.flags,(e&65536)!==0&&(e&128)===0?(i.flags=e&-65537|128,i):null;case 26:case 27:case 5:return Te(i),null;case 31:if(i.memoizedState!==null){if(wi(i),i.alternate===null)throw Error(a(340));Rs()}return e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 13:if(wi(i),e=i.memoizedState,e!==null&&e.dehydrated!==null){if(i.alternate===null)throw Error(a(340));Rs()}return e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 19:return Oh(i),e=i.flags,e&65536?(i.flags=e&-65537|128,e=i.memoizedState,e!==null&&(e.rendering=null,e.tail=null),i.flags|=4,i):null;case 4:return j(),null;case 10:return tr(i.type),null;case 22:case 23:return wi(i),Lh(),e!==null&&we(Ls),e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 24:return tr(An),null;case 25:return null;default:return null}}function dx(e,i){switch(vh(i),i.tag){case 3:tr(An),j();break;case 26:case 27:case 5:Te(i);break;case 4:j();break;case 31:i.memoizedState!==null&&wi(i);break;case 13:wi(i);break;case 19:Oh(i);break;case 10:tr(i.type);break;case 22:case 23:wi(i),Lh(),e!==null&&we(Ls);break;case 24:tr(An)}}function du(e,i){try{var r=i.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var f=l.next;r=f;do{if((r.tag&e)===e){l=void 0;var h=r.create,y=r.inst;l=h(),y.destroy=l}r=r.next}while(r!==f)}}catch(N){Je(i,i.return,N)}}function kr(e,i,r){try{var l=i.updateQueue,f=l!==null?l.lastEffect:null;if(f!==null){var h=f.next;l=h;do{if((l.tag&e)===e){var y=l.inst,N=y.destroy;if(N!==void 0){y.destroy=void 0,f=i;var H=r,et=N;try{et()}catch(ct){Je(f,H,ct)}}}l=l.next}while(l!==h)}}catch(ct){Je(i,i.return,ct)}}function hx(e){var i=e.updateQueue;if(i!==null){var r=e.stateNode;try{nv(i,r)}catch(l){Je(e,e.return,l)}}}function px(e,i,r){r.props=Fs(e.type,e.memoizedProps),r.state=e.memoizedState;try{r.componentWillUnmount()}catch(l){Je(e,i,l)}}function ba(e,i){try{var r=e.ref;if(r!==null){switch(e.tag){case 26:case 27:case 5:var l=e.stateNode;break;case 30:var f=e.stateNode,h=Za(e.memoizedProps,f);(f.ref===null||f.ref.name!==h)&&(f.ref=yS(h)),l=f.ref;break;case 7:if(e.stateNode===null){var y=new Oi(e);_(e.child,!1,zb,y,void 0,void 0),e.stateNode=y}l=e.stateNode;break;default:l=e.stateNode}typeof r=="function"?e.refCleanup=r(l):r.current=l}}catch(N){Je(e,i,N)}}function jn(e,i){var r=e.ref,l=e.refCleanup;if(r!==null)if(typeof l=="function")try{l()}catch(f){Je(e,i,f)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof r=="function")try{r(null)}catch(f){Je(e,i,f)}else r.current=null}function of(e,i){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&i!==null)for(var r=0;r<i.length;r++)RS(e.stateNode,i[r])}function mx(e){for(var i=e.return;i!==null&&(fp(i)&&RS(e.stateNode,i.stateNode),!cp(i));)i=i.return}function hu(e){for(var i=e.return;i!==null&&(fp(i)&&Bb(e.stateNode,i.stateNode),!cp(i));)i=i.return}function cp(e){return e.tag===5||e.tag===3||e.tag===27}function fp(e){return e&&e.tag===7&&e.stateNode!==null}function dp(e){var i=e.type,r=e.memoizedProps,l=e.stateNode;try{t:switch(i){case"button":case"input":case"select":case"textarea":r.autoFocus&&l.focus();break t;case"img":r.src?l.src=r.src:r.srcSet&&(l.srcset=r.srcSet)}}catch(f){Je(e,e.return,f)}}function hp(e,i,r){try{var l=e.stateNode;Sb(l,e.type,r,i),l[Xn]=i}catch(f){Je(e,e.return,f)}}function gx(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Kr(e.type)||e.tag===4}function pp(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||gx(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Kr(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function mp(e,i,r,l){var f=e.tag;if(f===5||f===6)f=e.stateNode,i?(r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r).insertBefore(f,i):(i=r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r,i.appendChild(f),r=r._reactRootContainer,r!=null||i.onclick!==null||(i.onclick=Ma)),of(e,l),de=!0;else if(f!==4&&(f===27&&(of(e,l),l=null,Kr(e.type)&&(r=e.stateNode,i=null)),e=e.child,e!==null))for(mp(e,i,r,l),e=e.sibling;e!==null;)mp(e,i,r,l),e=e.sibling}function lf(e,i,r,l){var f=e.tag;if(f===5||f===6)f=e.stateNode,i?r.insertBefore(f,i):r.appendChild(f),of(e,l),de=!0;else if(f!==4&&(f===27&&(of(e,l),l=null,Kr(e.type)&&(r=e.stateNode)),e=e.child,e!==null))for(lf(e,i,r,l),e=e.sibling;e!==null;)lf(e,i,r,l),e=e.sibling}function _x(e){var i=e.stateNode,r=e.memoizedProps;try{for(var l=e.type,f=i.attributes;f.length;)i.removeAttributeNode(f[0]);Zn(i,l,r),i[Un]=e,i[Xn]=r}catch(h){Je(e,e.return,h)}}var uf=!1,Ni=null;function vx(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(uf=!0)}var Aa=null;function xx(){var e=Aa;return Aa=null,e}var di=0;function Uo(e,i,r,l,f){return di=0,Sx(e.child,i,r,l,f)}function Sx(e,i,r,l,f){for(var h=!1;e!==null;){if(e.tag===5){var y=e.stateNode;if(l!==null){var N=Jp(y);l.push(N),N.view&&(h=!0)}else h||Jp(y).view&&(h=!0);uf=!0,xS(y,di===0?i:i+"_"+di,r),di++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&f||Sx(e.child,i,r,l,f)&&(h=!0));e=e.sibling}return h}function Ra(e,i){for(;e!==null;)e.tag===5?SS(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&i||Ra(e.child,i)),e=e.sibling}function cf(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(cf(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var i=e.memoizedProps;if(i.name==null||i.name==="auto")throw Error(a(544));var r=i.name;i=Ka(i.default,i.share),i!=="none"&&(Uo(e,r,i,null,!1)||Ra(e.child,!1))}e=e.sibling}}function gp(e,i){if(e.tag===30){var r=e.stateNode,l=e.memoizedProps,f=Za(l,r),h=Ka(l.default,r.paired?l.share:l.enter);h!=="none"?Uo(e,f,h,null,!1)?(cf(e),r.paired||i||Go(e,l.onEnter)):Ra(e.child,!1):cf(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)gp(e,i),e=e.sibling;else cf(e)}function _p(e){if(Ni!==null&&Ni.size!==0){var i=Ni;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var r=e.memoizedProps,l=r.name;if(l!=null&&l!=="auto"){var f=i.get(l);if(f!==void 0){var h=Ka(r.default,r.share);if(h!=="none"&&(Uo(e,l,h,null,!1)?(h=e.stateNode,f.paired=h,h.paired=f,Go(e,r.onShare)):Ra(e.child,!1)),i.delete(l),i.size===0)break}}}_p(e)}e=e.sibling}}}function vp(e){if(e.tag===30){var i=e.memoizedProps,r=Za(i,e.stateNode),l=Ni!==null?Ni.get(r):void 0,f=Ka(i.default,l!==void 0?i.share:i.exit);f!=="none"&&(Uo(e,r,f,null,!1)?l!==void 0?(f=e.stateNode,l.paired=f,f.paired=l,Ni.delete(r),Go(e,i.onShare)):Go(e,i.onExit):Ra(e.child,!1)),Ni!==null&&_p(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)vp(e),e=e.sibling;else Ni!==null&&_p(e)}function yx(e){for(e=e.child;e!==null;){if(e.tag===30){var i=e.memoizedProps,r=Za(i,e.stateNode);i=Ka(i.default,i.update),e.flags&=-5,i!=="none"&&Uo(e,r,i,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&yx(e);e=e.sibling}}function xp(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var i=e.stateNode;i.paired!==null&&(i.paired=null,Ra(e.child,!1))}xp(e)}e=e.sibling}}function ff(e){if(e.tag===30)e.stateNode.paired=null,Ra(e.child,!1),xp(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)ff(e),e=e.sibling;else xp(e)}function Mx(e){for(e=e.child;e!==null;)e.tag===30?Ra(e.child,!1):(e.subtreeFlags&33554432)!==0&&Mx(e),e=e.sibling}function Sp(e,i,r,l,f,h,y){for(var N=!1;i!==null;){if(i.tag===5){var H=i.stateNode;if(h!==null&&di<h.length){var et=h[di],ct=Jp(H);(et.view||ct.view)&&(N=!0);var Tt;if(Tt=(e.flags&4)===0)if(ct.clip)Tt=!0;else{Tt=et.rect;var K=ct.rect;Tt=Tt.y!==K.y||Tt.x!==K.x||Tt.height!==K.height||Tt.width!==K.width}Tt&&(e.flags|=4),ct.abs?ct=!et.abs:(et=et.rect,ct=ct.rect,ct=et.height!==ct.height||et.width!==ct.width),ct&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&xS(H,di===0?r:r+"_"+di,f),N&&(e.flags&4)!==0||(Aa===null&&(Aa=[]),Aa.push(H,di===0?l:l+"_"+di,i.memoizedProps)),di++}else(i.tag!==22||i.memoizedState===null)&&(i.tag===30&&y?e.flags|=i.flags&32:Sp(e,i.child,r,l,f,h,y)&&(N=!0));i=i.sibling}return N}function Ex(e,i){for(e=e.child;e!==null;){if(e.tag===30){var r=e.memoizedProps,l=e.stateNode,f=Za(r,l),h=Ka(r.default,r.update),y;y=e.memoizedState,e.memoizedState=null,l=e;var N=e.child;di=0,f=Sp(l,N,f,f,h,y,!1),(e.flags&4)!==0&&f&&Go(e,r.onUpdate)}else(e.subtreeFlags&33554432)!==0&&Ex(e);e=e.sibling}}var Hn=!1,je=!1,Ca=!1,yp=!1,Tx=typeof WeakSet=="function"?WeakSet:Set,Gn=null,wa=!1,pu=!1,df=!1,Mp=!1;function ZT(e,i,r){if(e=e.containerInfo,Yp=Qo,e=C_(e),lh(e)){if("selectionStart"in e)var l={start:e.selectionStart,end:e.selectionEnd};else t:{l=(l=e.ownerDocument)&&l.defaultView||window;var f=l.getSelection&&l.getSelection();if(f&&f.rangeCount!==0){l=f.anchorNode;var h=f.anchorOffset,y=f.focusNode;f=f.focusOffset;try{l.nodeType,y.nodeType}catch{l=null;break t}var N=0,H=-1,et=-1,ct=0,Tt=0,K=e,lt=null;e:for(;;){for(var Xt;K!==l||h!==0&&K.nodeType!==3||(H=N+h),K!==y||f!==0&&K.nodeType!==3||(et=N+f),K.nodeType===3&&(N+=K.nodeValue.length),(Xt=K.firstChild)!==null;)lt=K,K=Xt;for(;;){if(K===e)break e;if(lt===l&&++ct===h&&(H=N),lt===y&&++Tt===f&&(et=N),(Xt=K.nextSibling)!==null)break;K=lt,lt=K.parentNode}K=Xt}l=H===-1||et===-1?null:{start:H,end:et}}else l=null}l=l||{start:0,end:0}}else l=null;for(jp={focusedElem:e,selectionRange:l},Qo=!1,r=(r&335544064)===r,Gn=i,i=r?9270:1024;Gn!==null;){if(e=Gn,r&&(l=e.deletions,l!==null))for(h=0;h<l.length;h++)r&&vp(l[h]);if(e.alternate===null&&(e.flags&2)!==0)r&&vx(e),hf(r);else{if(e.tag===22){if(l=e.alternate,e.memoizedState!==null){l!==null&&l.memoizedState===null&&r&&vp(l),hf(r);continue}else if(l!==null&&l.memoizedState!==null){r&&vx(e),hf(r);continue}}l=e.child,(e.subtreeFlags&i)!==0&&l!==null?(l.return=e,Gn=l):(r&&yx(e),hf(r))}}Ni=null}function hf(e){for(;Gn!==null;){var i=Gn,r=e,l=i.alternate,f=i.flags;switch(i.tag){case 0:case 11:case 15:break;case 1:if((f&1024)!==0&&l!==null){r=void 0,f=l.memoizedProps,l=l.memoizedState;var h=i.stateNode;try{var y=Fs(i.type,f);r=h.getSnapshotBeforeUpdate(y,l),h.__reactInternalSnapshotBeforeUpdate=r}catch(N){Je(i,i.return,N)}}break;case 3:if((f&1024)!==0){if(l=i.stateNode.containerInfo,r=l.nodeType,r===9)em(l);else if(r===1)switch(l.nodeName){case"HEAD":case"HTML":case"BODY":em(l);break;default:l.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:r&&l!==null&&(r=Za(l.memoizedProps,l.stateNode),f=i.memoizedProps,f=Ka(f.default,f.update),f!=="none"&&Uo(l,r,f,l.memoizedState=[],!0));break;default:if((f&1024)!==0)throw Error(a(163))}if(l=i.sibling,l!==null){l.return=i.return,Gn=l;break}Gn=i.return}}function bx(e,i,r){var l=r.flags;switch(r.tag){case 0:case 11:case 15:Na(e,r),l&4&&du(5,r);break;case 1:if(Na(e,r),l&4)if(e=r.stateNode,i===null)try{e.componentDidMount()}catch(y){Je(r,r.return,y)}else{var f=Fs(r.type,i.memoizedProps);i=i.memoizedState;try{e.componentDidUpdate(f,i,e.__reactInternalSnapshotBeforeUpdate)}catch(y){Je(r,r.return,y)}}l&64&&hx(r),l&512&&ba(r,r.return);break;case 3:if(Na(e,r),l&64&&(e=r.updateQueue,e!==null)){if(i=null,r.child!==null)switch(r.child.tag){case 27:case 5:i=r.child.stateNode;break;case 1:i=r.child.stateNode}try{nv(e,i)}catch(y){Je(r,r.return,y)}}break;case 27:i===null&&l&4&&_x(r);case 26:case 5:Na(e,r),i===null&&l&4&&dp(r),l&512&&ba(r,r.return);break;case 12:Na(e,r);break;case 31:Na(e,r),l&4&&wx(e,r);break;case 13:Na(e,r),l&4&&Nx(e,r),l&64&&(e=r.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(r=ob.bind(null,r),Vb(e,r))));break;case 22:if(l=r.memoizedState!==null||Hn,!l){var h=i!==null&&i.memoizedState!==null||je;i=Hn,f=je,Hn=l,(je=h)&&!f?(l=2,(r.subtreeFlags&8772)!==0&&(l|=1),da(e,r,l)):Na(e,r),Hn=i,je=f}break;case 30:Na(e,r),l&512&&ba(r,r.return);break;case 7:l&512&&ba(r,r.return);default:Na(e,r)}}function Ep(e,i){for(e=e.child;e!==null;)Ax(e,i),e=e.sibling}function Ax(e,i){switch(e.tag){case 5:case 26:try{var r=e.stateNode;if(i){var l=r.style;typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"}else{var f=e.stateNode,h=e.memoizedProps.style,y=h!=null&&h.hasOwnProperty("display")?h.display:null;f.style.display=y==null||typeof y=="boolean"?"":(""+y).trim()}}catch(H){Je(e,e.return,H)}Tp(e,i);break;case 6:try{e.stateNode.nodeValue=i?"":e.memoizedProps,de=!0}catch(H){Je(e,e.return,H)}break;case 18:try{var N=e.stateNode;i?vS(N,!0):vS(e.stateNode,!1)}catch(H){Je(e,e.return,H)}break;case 22:case 23:e.memoizedState===null&&Ep(e,i);break;default:Ep(e,i)}}function Tp(e,i){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var r=e,l=i;switch(r.tag){case 4:Ax(r,l);break t;case 22:r.memoizedState===null&&Tp(r,l);break t;default:Tp(r,l)}}e=e.sibling}}function Rx(e){var i=e.alternate;i!==null&&(e.alternate=null,Rx(i)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(i=e.stateNode,i!==null&&Ft(i)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var cn=null,hi=!1;function ca(e,i,r){for(r=r.child;r!==null;)Cx(e,i,r),r=r.sibling}function Cx(e,i,r){if(oe&&typeof oe.onCommitFiberUnmount=="function")try{oe.onCommitFiberUnmount(ne,r)}catch{}switch(r.tag){case 26:je||jn(r,i),ca(e,i,r),r.memoizedState?r.memoizedState.count--:r.stateNode&&!je&&(r=r.stateNode,r.parentNode.removeChild(r));break;case 27:je||jn(r,i),hu(r);var l=cn,f=hi;Kr(r.type)&&(cn=r.stateNode,hi=!1),ca(e,i,r),LS(r.stateNode,r.type,r.memoizedProps),cn=l,hi=f;break;case 5:je||jn(r,i),hu(r);case 6:if(r.tag===6&&hu(r),l=cn,f=hi,cn=null,ca(e,i,r),cn=l,hi=f,cn!==null)if(hi)try{(cn.nodeType===9?cn.body:cn.nodeName==="HTML"?cn.ownerDocument.body:cn).removeChild(r.stateNode),de=!0}catch(h){Je(r,i,h)}else try{cn.removeChild(r.stateNode),de=!0}catch(h){Je(r,i,h)}break;case 18:cn!==null&&(hi?(e=cn,_S(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,r.stateNode),Jo(e)):_S(cn,r.stateNode));break;case 4:l=cn,f=hi,cn=r.stateNode.containerInfo,hi=!0,ca(e,i,r),cn=l,hi=f;break;case 0:case 11:case 14:case 15:kr(2,r,i),je||kr(4,r,i),ca(e,i,r);break;case 1:je||(jn(r,i),l=r.stateNode,typeof l.componentWillUnmount=="function"&&px(r,i,l)),ca(e,i,r);break;case 21:ca(e,i,r);break;case 22:je=(l=je)||r.memoizedState!==null,ca(e,i,r),je=l;break;case 30:jn(r,i),ca(e,i,r);break;case 7:je||jn(r,i),ca(e,i,r);break;default:ca(e,i,r)}}function wx(e,i){if(i.memoizedState===null&&(e=i.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Jo(e)}catch(r){Je(i,i.return,r)}}}function Nx(e,i){if(i.memoizedState===null&&(e=i.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Jo(e)}catch(r){Je(i,i.return,r)}}function KT(e){switch(e.tag){case 31:case 13:case 19:var i=e.stateNode;return i===null&&(i=e.stateNode=new Tx),i;case 22:return e=e.stateNode,i=e._retryCache,i===null&&(i=e._retryCache=new Tx),i;default:throw Error(a(435,e.tag))}}function pf(e,i){var r=KT(e);i.forEach(function(l){if(!r.has(l)){r.add(l);var f=lb.bind(null,e,l);l.then(f,f)}})}function oi(e,i,r){var l=i.deletions;if(l!==null)for(var f=0;f<l.length;f++){var h=l[f],y=e,N=i,H=N;t:for(;H!==null;){switch(H.tag){case 27:if(Kr(H.type)){cn=H.stateNode,hi=!1;break t}break;case 5:cn=H.stateNode,hi=!1;break t;case 3:case 4:cn=H.stateNode.containerInfo,hi=!0;break t}H=H.return}if(cn===null)throw Error(a(160));Cx(y,N,h),cn=null,hi=!1,y=h.alternate,y!==null&&(y.return=null),h.return=null}if(i.subtreeFlags&13886)for(i=i.child;i!==null;)Dx(i,e,r),i=i.sibling}var fa=null;function Dx(e,i,r){var l=e.alternate,f=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(f&4&&(l=e.updateQueue,l=l!==null?l.events:null,l!==null))for(var h=0;h<l.length;h++){var y=l[h];y.ref.impl=y.nextImpl}oi(i,e,r),li(e),f&4&&(kr(3,e,e.return),du(3,e),kr(5,e,e.return));break;case 1:oi(i,e,r),li(e),f&512&&(je||l===null||jn(l,l.return)),f&64&&Hn&&(e=e.updateQueue,e!==null&&(i=e.callbacks,i!==null&&(r=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=r===null?i:r.concat(i))));break;case 26:if(h=fa,oi(i,e,r),li(e),f&512&&(je||l===null||jn(l,l.return)),f&4)if(f=l!==null?l.memoizedState:null,r=e.memoizedState,l===null)if(r===null)if(e.stateNode===null)if(Hn)e.stateNode=pS(e.type,e.memoizedProps,i.containerInfo,e);else{t:{i=e.type,r=e.memoizedProps,f=h.ownerDocument||h;e:switch(i){case"title":l=f.getElementsByTagName("title")[0],(!l||l[It]||l[Un]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=f.createElement(i),f.head.insertBefore(l,f.querySelector("head > title"))),Zn(l,i,r),l[Un]=e,Gt(l),i=l;break t;case"link":if(h=zS("link","href",f).get(i+(r.href||""))){for(y=0;y<h.length;y++)if(l=h[y],l.getAttribute("href")===(r.href==null||r.href===""?null:r.href)&&l.getAttribute("rel")===(r.rel==null?null:r.rel)&&l.getAttribute("title")===(r.title==null?null:r.title)&&l.getAttribute("crossorigin")===(r.crossOrigin==null?null:r.crossOrigin)){h.splice(y,1);break e}}l=f.createElement(i),Zn(l,i,r),f.head.appendChild(l);break;case"meta":if(h=zS("meta","content",f).get(i+(r.content||""))){for(y=0;y<h.length;y++)if(l=h[y],l.getAttribute("content")===(r.content==null?null:""+r.content)&&l.getAttribute("name")===(r.name==null?null:r.name)&&l.getAttribute("property")===(r.property==null?null:r.property)&&l.getAttribute("http-equiv")===(r.httpEquiv==null?null:r.httpEquiv)&&l.getAttribute("charset")===(r.charSet==null?null:r.charSet)){h.splice(y,1);break e}}l=f.createElement(i),Zn(l,i,r),f.head.appendChild(l);break;default:throw Error(a(468,i))}l[Un]=e,Gt(l),i=l}e.stateNode=i}else Hn||lm(h,e.type,e.stateNode);else e.stateNode=FS(h,r,e.memoizedProps);else f!==r?(f===null?(i=l.stateNode,i===null||je||i.parentNode.removeChild(i)):f.count--,r===null?Hn||lm(h,e.type,e.stateNode):FS(h,r,e.memoizedProps)):r===null&&e.stateNode!==null&&hp(e,e.memoizedProps,l.memoizedProps);break;case 27:oi(i,e,r),li(e),f&512&&(je||l===null||jn(l,l.return)),l!==null&&f&4&&hp(e,e.memoizedProps,l.memoizedProps);break;case 5:if(h=Ca,Ca=!1,oi(i,e,r),Ca=h,li(e),f&512&&(je||l===null||jn(l,l.return)),e.flags&32){i=e.stateNode;try{mo(i,""),de=!0}catch(ct){Je(e,e.return,ct)}}f&4&&e.stateNode!=null&&(i=e.memoizedProps,hp(e,i,l!==null?l.memoizedProps:i)),f&1024&&(yp=!0);break;case 6:if(oi(i,e,r),li(e),f&4){if(e.stateNode===null)throw Error(a(162));i=e.memoizedProps,r=e.stateNode;try{r.nodeValue=i,de=!0}catch(ct){Je(e,e.return,ct)}}break;case 3:if(de=!1,wf=null,h=fa,fa=Eu(i.containerInfo),oi(i,e,r),fa=h,li(e),f&4&&l!==null&&l.memoizedState.isDehydrated)try{Jo(i.containerInfo)}catch(ct){Je(e,e.return,ct)}yp&&(yp=!1,Lx(e)),de=!1;break;case 4:f=Ca,Ca=Hn,l=Ms(),h=fa,fa=Eu(e.stateNode.containerInfo),oi(i,e,r),li(e),fa=h,de&&pu&&(df=!0),de=l,Ca=f;break;case 12:oi(i,e,r),li(e);break;case 31:oi(i,e,r),li(e),f&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,pf(e,i)));break;case 13:oi(i,e,r),li(e),e.child.flags&8192&&e.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(_f=dt()),f&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,pf(e,i)));break;case 22:h=e.memoizedState!==null,y=l!==null&&l.memoizedState!==null;var N=Hn,H=je,et=Ca;Hn=N||h,Ca=et||h,je=H||y,oi(i,e,r),je=H,Ca=et,Hn=N,li(e),f&8192&&(i=e.stateNode,i._visibility=h?i._visibility&-2:i._visibility|1,!h||l===null||y||Hn||je||(i=y||je,r=Hn,l=je,Hn=h||Hn,je=i,Xr(e,2),Hn=r,je=l),!h&&Ca||Ep(e,h)),f&4&&(i=e.updateQueue,i!==null&&(r=i.retryQueue,r!==null&&(i.retryQueue=null,pf(e,r))));break;case 19:oi(i,e,r),li(e),f&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,pf(e,i)));break;case 30:f&512&&(je||l===null||jn(l,l.return)),f=Ms(),h=pu,y=(r&335544064)===r,N=e.memoizedProps,pu=y&&Ka(N.default,N.update)!=="none",oi(i,e,r),li(e),y&&l!==null&&de&&(e.flags|=4),pu=h,de=f;break;case 21:break;case 7:f&512&&(je||l===null||jn(l,l.return)),l&&l.stateNode!==null&&(l.stateNode._fragmentFiber=e);default:oi(i,e,r),li(e)}}function li(e){var i=e.flags;if(i&2){try{for(var r,l=e.return;l!==null;){if(gx(l)){r=l;break}l=l.return}l=null;for(var f=e.return;f!==null;){if(fp(f)){var h=f.stateNode;l===null?l=[h]:l.push(h)}if(cp(f))break;f=f.return}var y=l;if(r==null)throw Error(a(160));switch(r.tag){case 27:var N=r.stateNode,H=pp(e);lf(e,H,N,y);break;case 5:var et=r.stateNode;r.flags&32&&(mo(et,""),r.flags&=-33);var ct=pp(e);lf(e,ct,et,y);break;case 3:case 4:var Tt=r.stateNode.containerInfo,K=pp(e);mp(e,K,Tt,y);break;default:throw Error(a(161))}}catch(lt){Je(e,e.return,lt)}e.flags&=-3}i&4096&&(e.flags&=-4097)}function Lx(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var i=e;Lx(i),i.tag===5&&i.flags&1024&&(i=i.stateNode,Qo=!0,i.reset(),Qo=!1),e=e.sibling}}function Oo(e,i){if(i.subtreeFlags&9270)for(i=i.child;i!==null;)Ux(i,e),i=i.sibling;else Ex(i)}function Ux(e,i){var r=e.alternate;if(r===null)gp(e,!1);else switch(e.tag){case 3:if(Mp=wa=!1,xx(),Oo(i,e),!wa&&!df){if(e=Aa,e!==null)for(var l=0;l<e.length;l+=3){r=e[l];var f=e[l+1];SS(r,e[l+2]),r=r.ownerDocument.documentElement,r!==null&&r.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+f+")"})}e=i.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Mp=!0}Aa=null;break;case 5:Oo(i,e);break;case 4:l=wa,wa=!1,Oo(i,e),wa&&(df=!0),wa=l;break;case 22:e.memoizedState===null&&(r.memoizedState!==null?gp(e,!1):Oo(i,e));break;case 30:l=wa,f=xx(),wa=!1,Oo(i,e),wa&&(e.flags|=4);var h=e.memoizedProps,y=e.stateNode;i=Za(h,y),y=Za(r.memoizedProps,y);var N=Ka(h.default,h.update);N==="none"?i=!1:(h=r.memoizedState,r.memoizedState=null,r=e.child,di=0,i=Sp(e,r,i,y,N,h,!0),di!==(h===null?0:h.length)&&(e.flags|=32)),(e.flags&4)!==0&&i?(Go(e,e.memoizedProps.onUpdate),Aa=f):f!==null&&(f.push.apply(f,Aa),Aa=f),wa=(e.flags&32)!==0?!0:l;break;default:Oo(i,e)}}function Na(e,i){if(i.subtreeFlags&8772)for(i=i.child;i!==null;)bx(e,i.alternate,i),i=i.sibling}function Xr(e,i){for(e=e.child;e!==null;){var r=e,l=i;switch(r.tag){case 0:case 11:case 14:case 15:kr(4,r,r.return),Xr(r,l);break;case 1:jn(r,r.return);var f=r.stateNode;typeof f.componentWillUnmount=="function"&&px(r,r.return,f),Xr(r,l);break;case 27:(l&2)!==0&&LS(r.stateNode,r.type,r.memoizedProps);case 5:jn(r,r.return),r.tag!==5&&r.tag!==27||hu(r),Xr(r,l);break;case 6:hu(r);break;case 26:jn(r,r.return),f=r.stateNode,r.memoizedState!==null||f===null||je||f.parentNode.removeChild(f),Xr(r,l);break;case 22:r.memoizedState===null&&Xr(r,l);break;case 30:jn(r,r.return),Xr(r,l);break;case 7:jn(r,r.return);default:Xr(r,l)}e=e.sibling}}function da(e,i,r){for(r=(i.subtreeFlags&8772)!==0?r:r&-2,i=i.child;i!==null;){var l=i.alternate,f=e,h=i,y=h.flags,N=(r&1)!==0;switch(h.tag){case 0:case 11:case 15:da(f,h,r),du(4,h);break;case 1:if(da(f,h,r),l=h,f=l.stateNode,typeof f.componentDidMount=="function")try{f.componentDidMount()}catch(ct){Je(l,l.return,ct)}if(l=h,f=l.updateQueue,f!==null){var H=l.stateNode;try{var et=f.shared.hiddenCallbacks;if(et!==null)for(f.shared.hiddenCallbacks=null,f=0;f<et.length;f++)ev(et[f],H)}catch(ct){Je(l,l.return,ct)}}N&&y&64&&hx(h),ba(h,h.return);break;case 27:(r&2)!==0&&_x(h);case 5:h.tag!==5&&h.tag!==27||mx(h),da(f,h,r),N&&l===null&&y&4&&dp(h),ba(h,h.return);break;case 6:mx(h);break;case 26:H=h.stateNode,h.memoizedState!==null||H===null||Hn||lm(Eu(H.ownerDocument),h.type,H),da(f,h,r),N&&l===null&&y&4&&dp(h),ba(h,h.return);break;case 12:da(f,h,r);break;case 31:da(f,h,r),N&&y&4&&wx(f,h);break;case 13:da(f,h,r),N&&y&4&&Nx(f,h);break;case 22:h.memoizedState===null&&da(f,h,r),ba(h,h.return);break;case 30:da(f,h,r),ba(h,h.return);break;case 7:ba(h,h.return);default:da(f,h,r)}i=i.sibling}}function bp(e,i){var r=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),e=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(e=i.memoizedState.cachePool.pool),e!==r&&(e!=null&&e.refCount++,r!=null&&$l(r))}function Ap(e,i){e=null,i.alternate!==null&&(e=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==e&&(i.refCount++,e!=null&&$l(e))}function $i(e,i,r,l){var f=(r&335544064)===r;if(i.subtreeFlags&(f?10262:10256))for(i=i.child;i!==null;)Ox(e,i,r,l),i=i.sibling;else f&&Mx(i)}function Ox(e,i,r,l){var f=(r&335544064)===r;f&&i.alternate===null&&i.return!==null&&i.return.alternate!==null&&ff(i);var h=i.flags;switch(i.tag){case 0:case 11:case 15:$i(e,i,r,l),h&2048&&du(9,i);break;case 1:$i(e,i,r,l);break;case 3:$i(e,i,r,l),f&&Mp&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),h&2048&&(h=null,i.alternate!==null&&(h=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==h&&(i.refCount++,h!=null&&$l(h)));break;case 12:if(h&2048){$i(e,i,r,l),h=i.stateNode;try{var y=i.memoizedProps,N=y.id,H=y.onPostCommit;typeof H=="function"&&H(N,i.alternate===null?"mount":"update",h.passiveEffectDuration,-0)}catch(et){Je(i,i.return,et)}}else $i(e,i,r,l);break;case 31:$i(e,i,r,l);break;case 13:$i(e,i,r,l);break;case 23:break;case 22:y=i.stateNode,N=i.alternate,i.memoizedState!==null?(f&&N!==null&&N.memoizedState===null&&ff(N),y._visibility&2?$i(e,i,r,l):mu(e,i)):(f&&N!==null&&N.memoizedState!==null&&ff(i),y._visibility&2?$i(e,i,r,l):(y._visibility|=2,Po(e,i,r,l,(i.subtreeFlags&10256)!==0||!1))),h&2048&&bp(N,i);break;case 24:$i(e,i,r,l),h&2048&&Ap(i.alternate,i);break;case 30:f&&(h=i.alternate,h!==null&&(Ra(h.child,!0),Ra(i.child,!0))),$i(e,i,r,l);break;default:$i(e,i,r,l)}}function Po(e,i,r,l,f){for(f=f&&((i.subtreeFlags&10256)!==0||!1),i=i.child;i!==null;){var h=e,y=i,N=r,H=l,et=y.flags;switch(y.tag){case 0:case 11:case 15:Po(h,y,N,H,f),du(8,y);break;case 23:break;case 22:var ct=y.stateNode;y.memoizedState!==null?ct._visibility&2?Po(h,y,N,H,f):mu(h,y):(ct._visibility|=2,Po(h,y,N,H,f)),f&&et&2048&&bp(y.alternate,y);break;case 24:Po(h,y,N,H,f),f&&et&2048&&Ap(y.alternate,y);break;default:Po(h,y,N,H,f)}i=i.sibling}}function mu(e,i){if(i.subtreeFlags&10256)for(i=i.child;i!==null;){var r=e,l=i,f=l.flags;switch(l.tag){case 22:mu(r,l),f&2048&&bp(l.alternate,l);break;case 24:mu(r,l),f&2048&&Ap(l.alternate,l);break;default:mu(r,l)}i=i.sibling}}var zs=8192;function Bs(e,i,r){if(e.subtreeFlags&zs)for(e=e.child;e!==null;)Px(e,i,r),e=e.sibling}function Px(e,i,r){switch(e.tag){case 26:Bs(e,i,r),e.flags&zs&&(e.memoizedState!==null?nA(r,fa,e.memoizedState,e.memoizedProps):(e=e.stateNode,(i&335544128)===i&&VS(r,e)));break;case 5:Bs(e,i,r),e.flags&zs&&(e=e.stateNode,(i&335544128)===i&&VS(r,e));break;case 3:case 4:var l=fa;fa=Eu(e.stateNode.containerInfo),Bs(e,i,r),fa=l;break;case 22:e.memoizedState===null&&(l=e.alternate,l!==null&&l.memoizedState!==null?(l=zs,zs=16777216,Bs(e,i,r),zs=l):Bs(e,i,r));break;case 30:if((e.flags&zs)!==0&&(l=e.memoizedProps.name,l!=null&&l!=="auto")){var f=e.stateNode;f.paired=null,Ni===null&&(Ni=new Map),Ni.set(l,f)}Bs(e,i,r);break;default:Bs(e,i,r)}}function Ix(e){var i=e.alternate;if(i!==null&&(e=i.child,e!==null)){i.child=null;do i=e.sibling,e.sibling=null,e=i;while(e!==null)}}function gu(e){var i=e.deletions;if((e.flags&16)!==0){if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];Gn=l,zx(l,e)}Ix(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Fx(e),e=e.sibling}function Fx(e){switch(e.tag){case 0:case 11:case 15:gu(e),e.flags&2048&&kr(9,e,e.return);break;case 3:gu(e);break;case 12:gu(e);break;case 22:var i=e.stateNode;e.memoizedState!==null&&i._visibility&2&&(e.return===null||e.return.tag!==13)?(i._visibility&=-3,mf(e)):gu(e);break;default:gu(e)}}function mf(e){var i=e.deletions;if((e.flags&16)!==0){if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];Gn=l,zx(l,e)}Ix(e)}for(e=e.child;e!==null;){switch(i=e,i.tag){case 0:case 11:case 15:kr(8,i,i.return),mf(i);break;case 22:r=i.stateNode,r._visibility&2&&(r._visibility&=-3,mf(i));break;default:mf(i)}e=e.sibling}}function zx(e,i){for(;Gn!==null;){var r=Gn;switch(r.tag){case 0:case 11:case 15:kr(8,r,i);break;case 23:case 22:if(r.memoizedState!==null&&r.memoizedState.cachePool!==null){var l=r.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:$l(r.memoizedState.cache)}if(l=r.child,l!==null)l.return=r,Gn=l;else t:for(r=e;Gn!==null;){l=Gn;var f=l.sibling,h=l.return;if(Rx(l),l===r){Gn=null;break t}if(f!==null){f.return=h,Gn=f;break t}Gn=h}}}var QT={getCacheForType:function(e){var i=qn(An),r=i.data.get(e);return r===void 0&&(r=e(),i.data.set(e,r)),r},cacheSignal:function(){return qn(An).controller.signal}},JT=typeof WeakMap=="function"?WeakMap:Map,We=0,an=null,Ne=null,Ue=0,Qe=0,Di=null,qr=!1,Io=!1,Rp=!1,rr=0,Mn=0,Wr=0,Hs=0,gf=0,Li=0,Fo=0,_u=null,pi=null,Cp=!1,_f=0,Bx=0,vf=1/0,xf=null,Yr=null,mn=0,ha=null,Gs=null,Da=0,wp=0,Np=null,Hx=null,zo=null,Bo=null,Ho=null,vu=0,Sf=null;function Ui(){return(We&2)!==0&&Ue!==0?Ue&-Ue:Rt.T!==null?Hp():Gl()}function Gx(){if(Li===0)if((Ue&536870912)===0||Ce){var e=Ai;Ai<<=1,(Ai&3932160)===0&&(Ai=262144),Li=e}else Li=536870912;return e=Wn.current,e!==null&&(e.flags|=32),Li}function Go(e,i){if(i!=null){var r=e.stateNode,l=r.ref;l===null&&(l=r.ref=yS(Za(e.memoizedProps,r))),Bo===null&&(Bo=[]),Bo.push(i.bind(null,l))}}function mi(e,i,r){(e===an&&(Qe===2||Qe===9)||e.cancelPendingCommit!==null)&&(Vo(e,0),jr(e,Ue,Li,!1)),Cr(e,r),((We&2)===0||e!==an)&&(e===an&&((We&2)===0&&(Hs|=r),Mn===4&&jr(e,Ue,Li,!1)),La(e))}function Vx(e,i,r){if((We&6)!==0)throw Error(a(327));var l=!r&&(i&127)===0&&(i&e.expiredLanes)===0||Rr(e,i),f=l?eb(e,i):Lp(e,i,!0),h=l;do{if(f===0){Io&&!l&&jr(e,i,0,!1);break}else{if(r=e.current.alternate,h&&!$T(r)){f=Lp(e,i,!1),h=!1;continue}if(f===2){if(h=i,e.errorRecoveryDisabledLanes&h)var y=0;else y=e.pendingLanes&-536870913,y=y!==0?y:y&536870912?536870912:0;if(y!==0){i=y;t:{var N=e;f=_u;var H=N.current.memoizedState.isDehydrated;if(H&&(Vo(N,y).flags|=256),y=Lp(N,y,!1),y!==2&&y!==6){if(Rp&&!H){N.errorRecoveryDisabledLanes|=h,Hs|=h,f=4;break t}h=pi,pi=f,h!==null&&(pi===null?pi=h:pi.push.apply(pi,h))}f=y}if(h=!1,f!==2)continue}}if(f===1){Vo(e,0),jr(e,i,0,!0);break}t:{switch(l=e,h=f,h){case 0:case 1:throw Error(a(345));case 4:if((i&4194048)!==i&&(i&62914560)!==i)break;case 6:jr(l,i,Li,!qr);break t;case 2:pi=null;break;case 3:case 5:break;default:throw Error(a(329))}if((i&62914560)===i&&(f=_f+300-dt(),10<f)){if(jr(l,i,Li,!qr),lo(l,0,!0)!==0)break t;Da=i,l.timeoutHandle=Qp(kx.bind(null,l,r,pi,xf,Cp,i,Li,Hs,Fo,qr,h,"Throttled",-0,0),f);break t}kx(l,r,pi,xf,Cp,i,Li,Hs,Fo,qr,h,null,-0,0)}}break}while(!0);La(e)}function kx(e,i,r,l,f,h,y,N,H,et,ct,Tt,K,lt){e.timeoutHandle=-1;var Xt=i.subtreeFlags,ee=(h&335544064)===h;if(Tt=null,(ee||Xt&8192||(Xt&16785408)===16785408)&&(Tt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ma},Ni=null,Px(i,h,Tt),ee&&(Xt=Tt,ee=e.containerInfo,ee=(ee.nodeType===9?ee:ee.ownerDocument).__reactViewTransition,ee!=null&&(Xt.count++,Xt.waitingForViewTransition=!0,Xt=Au.bind(Xt),ee.finished.then(Xt,Xt))),Xt=(h&62914560)===h?_f-dt():(h&4194048)===h?Bx-dt():0,Xt=iA(Tt,Xt),Xt!==null)){Da=h,e.cancelPendingCommit=Xt(Qx.bind(null,e,i,h,r,l,f,y,N,H,et,ct,Tt,null,K,lt)),jr(e,h,y,!et);return}Qx(e,i,h,r,l,f,y,N,H,et,ct,Tt)}function $T(e){for(var i=e;;){var r=i.tag;if((r===0||r===11||r===15)&&i.flags&16384&&(r=i.updateQueue,r!==null&&(r=r.stores,r!==null)))for(var l=0;l<r.length;l++){var f=r[l],h=f.getSnapshot;f=f.value;try{if(!Ci(h(),f))return!1}catch{return!1}}if(r=i.child,i.subtreeFlags&16384&&r!==null)r.return=i,i=r;else{if(i===e)break;for(;i.sibling===null;){if(i.return===null||i.return===e)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function jr(e,i,r,l){i=Fl(e,i),i&=~gf,i&=~Hs,e.suspendedLanes|=i,e.pingedLanes&=~i,l&&(e.warmLanes|=i),l=e.expirationTimes;for(var f=i;0<f;){var h=31-Kt(f),y=1<<h;l[h]=-1,f&=~y}r!==0&&zl(e,r,i)}function yf(){return(We&6)===0?(xu(0),!1):!0}function Dp(){if(Ne!==null){if(Qe===0)var e=Ne.return;else e=Ne,$a=Cs=null,Bh(e),Co=null,nu=0,e=Ne;for(;e!==null;)dx(e.alternate,e),e=e.return;Ne=null}}function Vo(e,i){var r=e.timeoutHandle;return r!==-1&&(e.timeoutHandle=-1,Eb(r)),r=e.cancelPendingCommit,r!==null&&(e.cancelPendingCommit=null,r()),Da=0,Dp(),an=e,Ne=r=Qa(e.current,null),Ue=i,Qe=0,Di=null,qr=!1,Io=Rr(e,i),Rp=!1,Fo=Li=gf=Hs=Wr=Mn=0,pi=_u=null,Cp=!1,rr=Fl(e,i),Cc(),r}function Xx(e,i){ye=null,Rt.H=$c,i===Ro||i===Bc?(i=Q_(),Qe=3):i===Ah?(i=Q_(),Qe=4):Qe=i===tp?8:i!==null&&typeof i=="object"&&typeof i.then=="function"?6:1,Di=i,Ne===null&&(Mn=1,tf(e,Zi(i,e.current)))}function qx(){var e=Wn.current;return e===null?!0:(Ue&4194048)===Ue?ti===null:(Ue&62914560)===Ue||(Ue&536870912)!==0?e===ti:!1}function Wx(){var e=Rt.H;return Rt.H=$c,e===null?$c:e}function Yx(){var e=Rt.A;return Rt.A=QT,e}function Mf(){Mn=4,qr||(Ue&4194048)!==Ue&&Wn.current!==null||(Io=!0),(Wr&134217727)===0&&(Hs&134217727)===0||an===null||jr(an,Ue,Li,!1)}function Lp(e,i,r){var l=We;We|=2;var f=Wx(),h=Yx();(an!==e||Ue!==i)&&(xf=null,Vo(e,i)),i=!1;var y=Mn;t:do try{if(Qe!==0&&Ne!==null){var N=Ne,H=Di;switch(Qe){case 8:Dp(),y=6;break t;case 3:case 2:case 9:case 6:Wn.current===null&&(i=!0);var et=Qe;if(Qe=0,Di=null,ko(e,N,H,et),r&&Io){y=0;break t}break;default:et=Qe,Qe=0,Di=null,ko(e,N,H,et)}}tb(),y=Mn;break}catch(ct){Xx(e,ct)}while(!0);return i&&e.shellSuspendCounter++,$a=Cs=null,We=l,Rt.H=f,Rt.A=h,Ne===null&&(an=null,Ue=0,Cc()),y}function tb(){for(;Ne!==null;)jx(Ne)}function eb(e,i){var r=We;We|=2;var l=Wx(),f=Yx();an!==e||Ue!==i?(xf=null,vf=dt()+500,Vo(e,i)):Io=Rr(e,i);t:do try{if(Qe!==0&&Ne!==null){i=Ne;var h=Di;e:switch(Qe){case 1:Qe=0,Di=null,ko(e,i,h,1);break;case 2:case 9:if(Z_(h)){Qe=0,Di=null,Zx(i);break}i=function(){Qe!==2&&Qe!==9||an!==e||(Qe=7),La(e)},h.then(i,i);break t;case 3:Qe=7;break t;case 4:Qe=5;break t;case 7:Z_(h)?(Qe=0,Di=null,Zx(i)):(Qe=0,Di=null,ko(e,i,h,7));break;case 5:var y=null;switch(Ne.tag){case 26:y=Ne.memoizedState;case 5:case 27:var N=Ne;if(y?HS(y):N.stateNode.complete){Qe=0,Di=null;var H=N.sibling;if(H!==null)Ne=H;else{var et=N.return;et!==null?(Ne=et,Ef(et)):Ne=null}break e}}Qe=0,Di=null,ko(e,i,h,5);break;case 6:Qe=0,Di=null,ko(e,i,h,6);break;case 8:Dp(),Mn=6;break t;default:throw Error(a(462))}}nb();break}catch(ct){Xx(e,ct)}while(!0);return $a=Cs=null,Rt.H=l,Rt.A=f,We=r,Ne!==null?0:(an=null,Ue=0,Cc(),Mn)}function nb(){for(;Ne!==null&&!Ct();)jx(Ne)}function jx(e){var i=cx(e.alternate,e,rr);e.memoizedProps=e.pendingProps,i===null?Ef(e):Ne=i}function Zx(e){var i=e,r=i.alternate;switch(i.tag){case 15:case 0:i=ix(r,i,i.pendingProps,i.type,void 0,Ue);break;case 11:i=ix(r,i,i.pendingProps,i.type.render,i.ref,Ue);break;case 5:Bh(i);var l=i;l===Bn&&(Ce?(Oc(l),l.tag===5&&l.stateNode!=null&&(on=l.stateNode)):(Oc(l),Ce=!0));default:dx(r,i),i=Ne=z_(i,rr),i=cx(r,i,rr)}e.memoizedProps=e.pendingProps,i===null?Ef(e):Ne=i}function ko(e,i,r,l){$a=Cs=null,Bh(i),Co=null,nu=0;var f=i.return;try{if(kT(e,f,i,r,Ue)){Mn=1,tf(e,Zi(r,e.current)),Ne=null;return}}catch(h){if(f!==null)throw Ne=f,h;Mn=1,tf(e,Zi(r,e.current)),Ne=null;return}i.flags&32768?(Ce||l===1?e=!0:Io||(Ue&536870912)!==0?e=!1:(qr=e=!0,(l===2||l===9||l===3||l===6)&&(l=Wn.current,l!==null&&l.tag===13&&(l.flags|=16384))),Kx(i,e)):Ef(i)}function Ef(e){var i=e;do{if((i.flags&32768)!==0){Kx(i,qr);return}e=i.return;var r=YT(i.alternate,i,rr);if(r!==null){Ne=r;return}if(i=i.sibling,i!==null){Ne=i;return}Ne=i=e}while(i!==null);Mn===0&&(Mn=5)}function Kx(e,i){do{var r=jT(e.alternate,e);if(r!==null){r.flags&=32767,Ne=r;return}if(r=e.return,r!==null&&(r.flags|=32768,r.subtreeFlags=0,r.deletions=null),!i&&(e=e.sibling,e!==null)){Ne=e;return}Ne=e=r}while(e!==null);Mn=6,Ne=null}function Qx(e,i,r,l,f,h,y,N,H,et,ct,Tt){e.cancelPendingCommit=null;do Tf();while(mn!==0);if((We&6)!==0)throw Error(a(327));if(i!==null){if(i===e.current)throw Error(a(177));e===an&&(Ne=an=null,Ue=0),Gs=i,ha=e,Da=r,Np=f,Hx=l,ib(e,i,r,y,N,H,Tt)}}function ib(e,i,r,l,f,h,y){var N=i.lanes|i.childLanes;if(wp=N,N|=hh,fo(e,r,N,l,f,h),Bo=null,(r&335544064)===r?(Ho=DT(e),l=10262):(Ho=null,l=10256),(i.subtreeFlags&l)!==0||(i.flags&l)!==0?(e.callbackNode=null,e.callbackPriority=0,ub(vt,function(){return Ip(),null})):(e.callbackNode=null,e.callbackPriority=0),uf=!1,l=(i.flags&13878)!==0,(i.subtreeFlags&13878)!==0||l){l=Rt.T,Rt.T=null,f=Vt.p,Vt.p=2,h=We,We|=4;try{ZT(e,i,r)}finally{We=h,Vt.p=f,Rt.T=l}}mn=1,uf?zo=wb(y,e.containerInfo,Ho,Up,Op,rb,Pp,Ip,ab):(Up(),Op(),Pp())}function ab(e){if(mn!==0){var i=ha.onRecoverableError;i(e,{componentStack:null})}}function rb(){mn===3&&(mn=0,Ux(Gs,ha),mn=4)}function Up(){if(mn===1){mn=0;var e=ha,i=Gs,r=Da,l=(i.flags&13878)!==0;if((i.subtreeFlags&13878)!==0||l){l=Rt.T,Rt.T=null;var f=Vt.p;Vt.p=2;var h=We;We|=4;try{pu=df=!1,Dx(i,e,r),r=jp;var y=C_(e.containerInfo),N=r.focusedElem,H=r.selectionRange;if(y!==N&&N&&N.ownerDocument&&R_(N.ownerDocument.documentElement,N)){if(H!==null&&lh(N)){var et=H.start,ct=H.end;if(ct===void 0&&(ct=et),"selectionStart"in N)N.selectionStart=et,N.selectionEnd=Math.min(ct,N.value.length);else{var Tt=N.ownerDocument||document,K=Tt&&Tt.defaultView||window;if(K.getSelection){var lt=K.getSelection(),Xt=N.textContent.length,ee=Math.min(H.start,Xt),Me=H.end===void 0?ee:Math.min(H.end,Xt);!lt.extend&&ee>Me&&(y=Me,Me=ee,ee=y);var tt=A_(N,ee),Y=A_(N,Me);if(tt&&Y&&(lt.rangeCount!==1||lt.anchorNode!==tt.node||lt.anchorOffset!==tt.offset||lt.focusNode!==Y.node||lt.focusOffset!==Y.offset)){var it=Tt.createRange();it.setStart(tt.node,tt.offset),lt.removeAllRanges(),ee>Me?(lt.addRange(it),lt.extend(Y.node,Y.offset)):(it.setEnd(Y.node,Y.offset),lt.addRange(it))}}}}for(Tt=[],lt=N;lt=lt.parentNode;)lt.nodeType===1&&Tt.push({element:lt,left:lt.scrollLeft,top:lt.scrollTop});for(typeof N.focus=="function"&&N.focus(),N=0;N<Tt.length;N++){var Et=Tt[N];Et.element.scrollLeft=Et.left,Et.element.scrollTop=Et.top}}Qo=!!Yp,jp=Yp=null}finally{We=h,Vt.p=f,Rt.T=l}}e.current=i,mn=2}}function Op(){if(mn===2){mn=0;var e=ha,i=Gs,r=(i.flags&8772)!==0;if((i.subtreeFlags&8772)!==0||r){r=Rt.T,Rt.T=null;var l=Vt.p;Vt.p=2;var f=We;We|=4;try{bx(e,i.alternate,i)}finally{We=f,Vt.p=l,Rt.T=r}}mn=3}}function Pp(){if(mn===4||mn===3){mn=0;var e=zo;zo=null,Pt();var i=ha,r=Gs,l=Da,f=Hx,h=(l&335544064)===l?10262:10256;if((r.subtreeFlags&h)!==0||(r.flags&h)!==0?mn=5:(mn=0,Gs=ha=null,Jx(i,i.pendingLanes)),h=i.pendingLanes,h===0&&(Yr=null),ho(l),r=r.stateNode,oe&&typeof oe.onCommitFiberRoot=="function")try{oe.onCommitFiberRoot(ne,r,void 0,(r.current.flags&128)===128)}catch{}if(f!==null){r=Rt.T,h=Vt.p,Vt.p=2,Rt.T=null;try{for(var y=i.onRecoverableError,N=0;N<f.length;N++){var H=f[N];y(H.value,{componentStack:H.stack})}}finally{Rt.T=r,Vt.p=h}}if(f=Bo,y=Ho,Ho=null,f!==null&&(Bo=null,y===null&&(y=[]),e!==null))for(H=0;H<f.length;H++)r=(0,f[H])(y),r!==void 0&&e.finished.finally(r);(Da&3)!==0&&Tf(),La(i),h=i.pendingLanes,(l&261930)!==0&&(h&42)!==0?i===Sf?vu++:(vu=0,Sf=i):(vu=0,Sf=null),xu(0)}}function Jx(e,i){(e.pooledCacheLanes&=i)===0&&(i=e.pooledCache,i!=null&&(e.pooledCache=null,$l(i)))}function Tf(){return zo!==null&&(zo.skipTransition(),zo=null),Up(),Op(),Pp(),Ip()}function Ip(){if(mn!==5)return!1;var e=ha,i=wp;wp=0;var r=ho(Da),l=Rt.T,f=Vt.p;try{Vt.p=32>r?32:r,Rt.T=null,r=Np,Np=null;var h=ha,y=Da;if(mn=0,Gs=ha=null,Da=0,(We&6)!==0)throw Error(a(331));var N=We;if(We|=4,Fx(h.current),Ox(h,h.current,y,r),We=N,xu(0,!1),oe&&typeof oe.onPostCommitFiberRoot=="function")try{oe.onPostCommitFiberRoot(ne,h)}catch{}return!0}finally{Vt.p=f,Rt.T=l,Jx(e,i)}}function $x(e,i,r){i=Zi(r,i),i=$h(e.stateNode,i,2),e=Br(e,i,2),e!==null&&(Cr(e,2),La(e))}function Je(e,i,r){if(e.tag===3)$x(e,e,r);else for(;i!==null;){if(i.tag===3){$x(i,e,r);break}else if(i.tag===1){var l=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(Yr===null||!Yr.has(l))){e=Zi(r,e),r=Zv(2),l=Br(i,r,2),l!==null&&(Kv(r,l,i,e),Cr(l,2),La(l));break}}i=i.return}}function Fp(e,i,r){var l=e.pingCache;if(l===null){l=e.pingCache=new JT;var f=new Set;l.set(i,f)}else f=l.get(i),f===void 0&&(f=new Set,l.set(i,f));f.has(r)||(Rp=!0,f.add(r),e=sb.bind(null,e,i,r),i.then(e,e))}function sb(e,i,r){var l=e.pingCache;l!==null&&l.delete(i),e.pingedLanes|=e.suspendedLanes&r,e.warmLanes&=~r,an===e&&(Ue&r)===r&&((Mn===4||Mn===3&&(Ue&62914560)===Ue&&300>dt()-_f)&&(We&2)===0?Vo(e,0):gf|=r,Fo===Ue&&(Fo=0)),La(e)}function tS(e,i){i===0&&(i=uo()),e=bs(e,i),e!==null&&(Cr(e,i),La(e))}function ob(e){var i=e.memoizedState,r=0;i!==null&&(r=i.retryLane),tS(e,r)}function lb(e,i){var r=0;switch(e.tag){case 31:case 13:var l=e.stateNode,f=e.memoizedState;f!==null&&(r=f.retryLane);break;case 19:l=e.stateNode;break;case 22:l=e.stateNode._retryCache;break;default:throw Error(a(314))}l!==null&&l.delete(i),tS(e,r)}function ub(e,i){return xt(e,i)}var Xo=null,qo=null,zp=!1,bf=!1,Bp=!1,Zr=0;function La(e){e!==qo&&e.next===null&&(qo===null?Xo=qo=e:qo=qo.next=e),bf=!0,zp||(zp=!0,fb())}function xu(e,i){if(!Bp&&bf){Bp=!0;do for(var r=!1,l=Xo;l!==null;){if(e!==0){var f=l.pendingLanes;if(f===0)var h=0;else{var y=l.suspendedLanes,N=l.pingedLanes;h=(1<<31-Kt(42|e)+1)-1,h&=f&~(y&~N),h=h&201326741?h&201326741|1:h?h|2:0}h!==0&&(r=!0,aS(l,h))}else h=Ue,h=lo(l,l===an?h:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(h&3)===0||Rr(l,h)||(r=!0,aS(l,h));l=l.next}while(r);Bp=!1}}function cb(){eS()}function eS(){bf=zp=!1;var e=0;Zr!==0&&Mb()&&(e=Zr);for(var i=dt(),r=null,l=Xo;l!==null;){var f=l.next,h=nS(l,i);h===0?(l.next=null,r===null?Xo=f:r.next=f,f===null&&(qo=r)):(r=l,(e!==0||(h&3)!==0)&&(bf=!0)),l=f}mn!==0&&mn!==5||xu(e),Zr!==0&&(Zr=0)}function nS(e,i){for(var r=e.suspendedLanes,l=e.pingedLanes,f=e.expirationTimes,h=e.pendingLanes&-62914561;0<h;){var y=31-Kt(h),N=1<<y,H=f[y];H===-1?((N&r)===0||(N&l)!==0)&&(f[y]=Wa(N,i)):H<=i&&(e.expiredLanes|=N),h&=~N}if(i=an,r=Ue,r=lo(e,e===i?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l=e.callbackNode,r===0||e===i&&(Qe===2||Qe===9)||e.cancelPendingCommit!==null)return l!==null&&l!==null&&gt(l),e.callbackNode=null,e.callbackPriority=0;if((r&3)===0||Rr(e,r)){if(i=r&-r,i===e.callbackPriority)return i;switch(l!==null&&gt(l),ho(r)){case 2:case 8:r=X;break;case 32:r=vt;break;case 268435456:r=zt;break;default:r=vt}return l=iS.bind(null,e),r=xt(r,l),e.callbackPriority=i,e.callbackNode=r,i}return l!==null&&l!==null&&gt(l),e.callbackPriority=2,e.callbackNode=null,2}function iS(e,i){if(mn!==0&&mn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var r=e.callbackNode;if(Tf()&&e.callbackNode!==r)return null;var l=Ue;return l=lo(e,e===an?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l===0?null:(Vx(e,l,i),nS(e,dt()),e.callbackNode!=null&&e.callbackNode===r?iS.bind(null,e):null)}function aS(e,i){if(Tf())return null;Vx(e,i,!0)}function fb(){Tb(function(){(We&6)!==0?xt(Ot,cb):eS()})}function Hp(){if(Zr===0){var e=Ds;e===0&&(e=dn,dn<<=1,(dn&261888)===0&&(dn=256)),Zr=e}return Zr}function rS(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Sc(e)}function db(e,i,r,l,f){if(i==="submit"&&r&&r.stateNode===f){var h=rS((f[Xn]||null).action),y=l.submitter;y&&(i=(i=y[Xn]||null)?rS(i.formAction):y.getAttribute("formAction"),i!==null&&(h=i,y=null));var N=new Tc("action","action",null,l,f);e.push({event:N,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(Zr!==0){var H=new FormData(f,y);jh(r,{pending:!0,data:H,method:f.method,action:h},null,H)}}else typeof h=="function"&&(N.preventDefault(),H=new FormData(f,y),jh(r,{pending:!0,data:H,method:f.method,action:h},h,H))},currentTarget:f}]})}}for(var Gp=0;Gp<dh.length;Gp++){var Vp=dh[Gp],hb=Vp.toLowerCase(),pb=Vp[0].toUpperCase()+Vp.slice(1);ua(hb,"on"+pb)}ua(D_,"onAnimationEnd"),ua(L_,"onAnimationIteration"),ua(U_,"onAnimationStart"),ua("dblclick","onDoubleClick"),ua("focusin","onFocus"),ua("focusout","onBlur"),ua(ET,"onTransitionRun"),ua(TT,"onTransitionStart"),ua(bT,"onTransitionCancel"),ua(O_,"onTransitionEnd"),pn("onMouseEnter",["mouseout","mouseover"]),pn("onMouseLeave",["mouseout","mouseover"]),pn("onPointerEnter",["pointerout","pointerover"]),pn("onPointerLeave",["pointerout","pointerover"]),Ie("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ie("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ie("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ie("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ie("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ie("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Su="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),mb=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Su));function sS(e,i){i=(i&4)!==0;for(var r=0;r<e.length;r++){var l=e[r],f=l.event;l=l.listeners;t:{var h=void 0;if(i)for(var y=l.length-1;0<=y;y--){var N=l[y],H=N.instance,et=N.currentTarget;if(N=N.listener,H!==h&&f.isPropagationStopped())break t;h=N,f.currentTarget=et;try{h(f)}catch(ct){Rc(ct)}f.currentTarget=null,h=H}else for(y=0;y<l.length;y++){if(N=l[y],H=N.instance,et=N.currentTarget,N=N.listener,H!==h&&f.isPropagationStopped())break t;h=N,f.currentTarget=et;try{h(f)}catch(ct){Rc(ct)}f.currentTarget=null,h=H}}}}function De(e,i){var r=i[W];r===void 0&&(r=i[W]=new Set);var l=e+"__bubble";r.has(l)||(oS(i,e,2,!1),r.add(l))}function kp(e,i,r){var l=0;i&&(l|=4),oS(r,e,l,i)}var Af="_reactListening"+Math.random().toString(36).slice(2);function Xp(e){if(!e[Af]){e[Af]=!0,hn.forEach(function(r){r!=="selectionchange"&&(mb.has(r)||kp(r,!1,e),kp(r,!0,e))});var i=e.nodeType===9?e:e.ownerDocument;i===null||i[Af]||(i[Af]=!0,kp("selectionchange",!1,i))}}function oS(e,i,r,l){switch(KS(i)){case 2:var f=oA;break;case 8:f=lA;break;default:f=cm}r=f.bind(null,i,r,e),f=void 0,!Jd||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(f=!0),l?f!==void 0?e.addEventListener(i,r,{capture:!0,passive:f}):e.addEventListener(i,r,!0):f!==void 0?e.addEventListener(i,r,{passive:f}):e.addEventListener(i,r,!1)}function qp(e,i,r,l,f){var h=l;if((i&1)===0&&(i&2)===0&&l!==null)t:for(;;){if(l===null)return;var y=l.tag;if(y===3||y===4){var N=l.stateNode.containerInfo;if(N===f)break;if(y===4)for(y=l.return;y!==null;){var H=y.tag;if((H===3||H===4)&&y.stateNode.containerInfo===f)return;y=y.return}for(;N!==null;){if(y=kt(N),y===null)return;if(H=y.tag,H===5||H===6||H===26||H===27){l=h=y;continue t}N=N.parentNode}}l=l.return}o_(function(){var et=h,ct=Kd(r),Tt=[];t:{var K=P_.get(e);if(K!==void 0){var lt=Tc,Xt=e;switch(e){case"keypress":if(Mc(r)===0)break t;case"keydown":case"keyup":lt=$1;break;case"focusin":Xt="focus",lt=nh;break;case"focusout":Xt="blur",lt=nh;break;case"beforeblur":case"afterblur":lt=nh;break;case"click":if(r.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":lt=c_;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":lt=G1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":lt=aT;break;case D_:case L_:case U_:lt=X1;break;case O_:lt=sT;break;case"scroll":case"scrollend":lt=B1;break;case"wheel":lt=lT;break;case"copy":case"cut":case"paste":lt=W1;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":lt=d_;break;case"submit":lt=nT;break;case"toggle":case"beforetoggle":lt=cT}var ee=(i&4)!==0,Me=!ee&&(e==="scroll"||e==="scrollend"),tt=ee?K!==null?K+"Capture":null:K;ee=[];for(var Y=et,it;Y!==null;){var Et=Y;if(it=Et.stateNode,Et=Et.tag,Et!==5&&Et!==26&&Et!==27||it===null||tt===null||(Et=Vl(Y,tt),Et!=null&&ee.push(yu(Y,Et,it))),Me)break;Y=Y.return}0<ee.length&&(K=new lt(K,Xt,null,r,ct),Tt.push({event:K,listeners:ee}))}}if((i&7)===0){t:{if(lt=e==="mouseover"||e==="pointerover",K=e==="mouseout"||e==="pointerout",lt&&r!==Zd&&(Xt=r.relatedTarget||r.fromElement)&&(kt(Xt)||Xt[D]))break t;(K||lt)&&(Xt=ct.window===ct?ct:(lt=ct.ownerDocument)?lt.defaultView||lt.parentWindow:window,K?(lt=r.relatedTarget||r.toElement,K=et,lt=lt?kt(lt):null,lt!==null&&(Me=u(lt),ee=lt.tag,lt!==Me||ee!==5&&ee!==27&&ee!==6)&&(lt=null)):(K=null,lt=et),K!==lt&&(ee=c_,Et="onMouseLeave",tt="onMouseEnter",Y="mouse",(e==="pointerout"||e==="pointerover")&&(ee=d_,Et="onPointerLeave",tt="onPointerEnter",Y="pointer"),Me=K==null?Xt:ce(K),it=lt==null?Xt:ce(lt),Xt=new ee(Et,Y+"leave",K,r,ct),Xt.target=Me,Xt.relatedTarget=it,Et=null,kt(ct)===et&&(ee=new ee(tt,Y+"enter",lt,r,ct),ee.target=it,ee.relatedTarget=Me,Et=ee),Me=Et,ee=K&&lt?F(K,lt,gb):null,K!==null&&lS(Tt,Xt,K,ee,!1),lt!==null&&Me!==null&&lS(Tt,Me,lt,ee,!0)))}t:{if(K=et?ce(et):window,lt=K.nodeName&&K.nodeName.toLowerCase(),lt==="select"||lt==="input"&&K.type==="file")var Qt=S_;else if(v_(K))if(y_)Qt=ST;else{Qt=vT;var Oe=_T}else lt=K.nodeName,!lt||lt.toLowerCase()!=="input"||K.type!=="checkbox"&&K.type!=="radio"?et&&jd(et.elementType)&&(Qt=S_):Qt=xT;if(Qt&&(Qt=Qt(e,et))){x_(Tt,Qt,r,ct);break t}Oe&&Oe(e,K,et)}switch(Oe=et?ce(et):window,e){case"focusin":(v_(Oe)||Oe.contentEditable==="true")&&(xo=Oe,uh=et,Kl=null);break;case"focusout":Kl=uh=xo=null;break;case"mousedown":ch=!0;break;case"contextmenu":case"mouseup":case"dragend":ch=!1,w_(Tt,r,ct);break;case"selectionchange":if(MT)break;case"keydown":case"keyup":w_(Tt,r,ct)}var ae;if(ah)t:{switch(e){case"compositionstart":var fe="onCompositionStart";break t;case"compositionend":fe="onCompositionEnd";break t;case"compositionupdate":fe="onCompositionUpdate";break t}fe=void 0}else vo?g_(e,r)&&(fe="onCompositionEnd"):e==="keydown"&&r.keyCode===229&&(fe="onCompositionStart");fe&&(h_&&r.locale!=="ko"&&(vo||fe!=="onCompositionStart"?fe==="onCompositionEnd"&&vo&&(ae=l_()):(Nr=ct,$d="value"in Nr?Nr.value:Nr.textContent,vo=!0)),Oe=Rf(et,fe),0<Oe.length&&(fe=new f_(fe,e,null,r,ct),Tt.push({event:fe,listeners:Oe}),ae?fe.data=ae:(ae=__(r),ae!==null&&(fe.data=ae)))),(ae=dT?hT(e,r):pT(e,r))&&(fe=Rf(et,"onBeforeInput"),0<fe.length&&(Oe=new f_("onBeforeInput","beforeinput",null,r,ct),Tt.push({event:Oe,listeners:fe}),Oe.data=ae)),db(Tt,e,et,r,ct)}sS(Tt,i)})}function yu(e,i,r){return{instance:e,listener:i,currentTarget:r}}function Rf(e,i){for(var r=i+"Capture",l=[];e!==null;){var f=e,h=f.stateNode;if(f=f.tag,f!==5&&f!==26&&f!==27||h===null||(f=Vl(e,r),f!=null&&l.unshift(yu(e,f,h)),f=Vl(e,i),f!=null&&l.push(yu(e,f,h))),e.tag===3)return l;e=e.return}return[]}function gb(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function lS(e,i,r,l,f){for(var h=i._reactName,y=[];r!==null&&r!==l;){var N=r,H=N.alternate,et=N.stateNode;if(N=N.tag,H!==null&&H===l)break;N!==5&&N!==26&&N!==27||et===null||(H=et,f?(et=Vl(r,h),et!=null&&y.unshift(yu(r,et,H))):f||(et=Vl(r,h),et!=null&&y.push(yu(r,et,H)))),r=r.return}y.length!==0&&e.push({event:i,listeners:y})}var _b=/\r\n?/g,vb=/\u0000|\uFFFD/g;function uS(e){return(typeof e=="string"?e:""+e).replace(_b,`
`).replace(vb,"")}function cS(e,i){return i=uS(i),uS(e)===i}function $e(e,i,r,l,f,h){switch(r){case"children":if(typeof l=="string")i==="body"||i==="textarea"&&l===""||mo(e,l);else if(typeof l=="number"||typeof l=="bigint")i!=="body"&&mo(e,""+l);else return;break;case"className":qi(e,"class",l);break;case"tabIndex":qi(e,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":qi(e,r,l);break;case"style":r_(e,l,h);return;case"data":if(i!=="object"){qi(e,"data",l);break}case"src":case"href":if(l===""&&(i!=="a"||r!=="href")){e.removeAttribute(r);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(r);break}l=Sc(l),e.setAttribute(r,l);break;case"action":case"formAction":if(typeof l=="function"){e.setAttribute(r,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof h=="function"&&(r==="formAction"?(i!=="input"&&$e(e,i,"name",f.name,f,null),$e(e,i,"formEncType",f.formEncType,f,null),$e(e,i,"formMethod",f.formMethod,f,null),$e(e,i,"formTarget",f.formTarget,f,null)):($e(e,i,"encType",f.encType,f,null),$e(e,i,"method",f.method,f,null),$e(e,i,"target",f.target,f,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(r);break}l=Sc(l),e.setAttribute(r,l);break;case"onClick":l!=null&&(e.onclick=Ma);return;case"onScroll":l!=null&&De("scroll",e);return;case"onScrollEnd":l!=null&&De("scrollend",e);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(a(61));if(r=l.__html,r!=null){if(f.children!=null)throw Error(a(60));h?.__html!==r&&(e.innerHTML=r)}}break;case"multiple":e.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":e.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){e.removeAttribute("xlink:href");break}r=Sc(l),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",r);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(r,l):e.removeAttribute(r);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(r,""):e.removeAttribute(r);break;case"capture":case"download":l===!0?e.setAttribute(r,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(r,l):e.removeAttribute(r);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?e.setAttribute(r,l):e.removeAttribute(r);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?e.removeAttribute(r):e.setAttribute(r,l);break;case"popover":De("beforetoggle",e),De("toggle",e),Ri(e,"popover",l);break;case"xlinkActuate":xe(e,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":xe(e,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":xe(e,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":xe(e,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":xe(e,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":xe(e,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":xe(e,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":xe(e,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":xe(e,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":Ri(e,"is",l);break;case"innerText":case"textContent":return;default:if(!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")r=F1.get(r)||r,Ri(e,r,l);else return}de=!0}function Wp(e,i,r,l,f,h){switch(r){case"style":r_(e,l,h);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(a(61));if(r=l.__html,r!=null){if(f.children!=null)throw Error(a(60));h?.__html!==r&&(e.innerHTML=r)}}break;case"children":if(typeof l=="string")mo(e,l);else if(typeof l=="number"||typeof l=="bigint")mo(e,""+l);else return;break;case"onScroll":l!=null&&De("scroll",e);return;case"onScrollEnd":l!=null&&De("scrollend",e);return;case"onClick":l!=null&&(e.onclick=Ma);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Ke.hasOwnProperty(r))t:{if(r[0]==="o"&&r[1]==="n"&&(f=r.endsWith("Capture"),h=r.slice(2,f?r.length-7:void 0),i=e[Xn]||null,i=i!=null?i[r]:null,typeof i=="function"&&e.removeEventListener(h,i,f),typeof l=="function")){typeof i!="function"&&i!==null&&(r in e?e[r]=null:e.hasAttribute(r)&&e.removeAttribute(r)),e.addEventListener(h,l,f);break t}de=!0,r in e?e[r]=l:l===!0?e.setAttribute(r,""):Ri(e,r,l)}return}de=!0}function Zn(e,i,r){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":De("error",e),De("load",e);var l=!1,f=!1,h;for(h in r)if(r.hasOwnProperty(h)){var y=r[h];if(y!=null)switch(h){case"src":l=!0;break;case"srcSet":f=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:$e(e,i,h,y,r,null)}}f&&$e(e,i,"srcSet",r.srcSet,r,null),l&&$e(e,i,"src",r.src,r,null);return;case"input":De("invalid",e);var N=h=y=f=null,H=null,et=null;for(l in r)if(r.hasOwnProperty(l)){var ct=r[l];if(ct!=null)switch(l){case"name":f=ct;break;case"type":y=ct;break;case"checked":H=ct;break;case"defaultChecked":et=ct;break;case"value":h=ct;break;case"defaultValue":N=ct;break;case"children":case"dangerouslySetInnerHTML":if(ct!=null)throw Error(a(137,i));break;default:$e(e,i,l,ct,r,null)}}e_(e,h,N,H,et,y,f,!1);return;case"select":De("invalid",e),l=y=h=null;for(f in r)if(r.hasOwnProperty(f)&&(N=r[f],N!=null))switch(f){case"value":h=N;break;case"defaultValue":y=N;break;case"multiple":l=N;default:$e(e,i,f,N,r,null)}i=h,r=y,e.multiple=!!l,i!=null?po(e,!!l,i,!1):r!=null&&po(e,!!l,r,!0);return;case"textarea":De("invalid",e),h=f=l=null;for(y in r)if(r.hasOwnProperty(y)&&(N=r[y],N!=null))switch(y){case"value":l=N;break;case"defaultValue":f=N;break;case"children":h=N;break;case"dangerouslySetInnerHTML":if(N!=null)throw Error(a(91));break;default:$e(e,i,y,N,r,null)}i_(e,l,f,h);return;case"option":for(H in r)r.hasOwnProperty(H)&&(l=r[H],l!=null)&&(H==="selected"?e.selected=l&&typeof l!="function"&&typeof l!="symbol":$e(e,i,H,l,r,null));return;case"dialog":De("beforetoggle",e),De("toggle",e),De("cancel",e),De("close",e);break;case"iframe":case"object":De("load",e);break;case"video":case"audio":for(l=0;l<Su.length;l++)De(Su[l],e);break;case"image":De("error",e),De("load",e);break;case"details":De("toggle",e);break;case"embed":case"source":case"link":De("error",e),De("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(et in r)if(r.hasOwnProperty(et)&&(l=r[et],l!=null))switch(et){case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:$e(e,i,et,l,r,null)}return;default:if(jd(i)){for(ct in r)r.hasOwnProperty(ct)&&(l=r[ct],l!==void 0&&Wp(e,i,ct,l,r,void 0));return}}for(N in r)r.hasOwnProperty(N)&&(l=r[N],l!=null&&$e(e,i,N,l,r,null))}var xb={};function Sb(e,i,r,l){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var f=null,h=null,y=null,N=null,H=null,et=null,ct=null;for(lt in r){var Tt=r[lt];if(r.hasOwnProperty(lt)&&Tt!=null)switch(lt){case"checked":break;case"value":break;case"defaultValue":H=Tt;default:l.hasOwnProperty(lt)||$e(e,i,lt,null,l,Tt)}}for(var K in l){var lt=l[K];if(Tt=r[K],l.hasOwnProperty(K)&&(lt!=null||Tt!=null))switch(K){case"type":lt!==Tt&&(de=!0),h=lt;break;case"name":lt!==Tt&&(de=!0),f=lt;break;case"checked":lt!==Tt&&(de=!0),et=lt;break;case"defaultChecked":lt!==Tt&&(de=!0),ct=lt;break;case"value":lt!==Tt&&(de=!0),y=lt;break;case"defaultValue":lt!==Tt&&(de=!0),N=lt;break;case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(a(137,i));break;default:lt!==Tt&&$e(e,i,K,lt,l,Tt)}}Wd(e,y,N,H,et,ct,h,f);return;case"select":lt=y=N=K=null;for(h in r)if(H=r[h],r.hasOwnProperty(h)&&H!=null)switch(h){case"value":break;case"multiple":lt=H;default:l.hasOwnProperty(h)||$e(e,i,h,null,l,H)}for(f in l)if(h=l[f],H=r[f],l.hasOwnProperty(f)&&(h!=null||H!=null))switch(f){case"value":h!==H&&(de=!0),K=h;break;case"defaultValue":h!==H&&(de=!0),N=h;break;case"multiple":h!==H&&(de=!0),y=h;default:h!==H&&$e(e,i,f,h,l,H)}i=N,r=y,l=lt,K!=null?po(e,!!r,K,!1):!!l!=!!r&&(i!=null?po(e,!!r,i,!0):po(e,!!r,r?[]:"",!1));return;case"textarea":lt=K=null;for(N in r)if(f=r[N],r.hasOwnProperty(N)&&f!=null&&!l.hasOwnProperty(N))switch(N){case"value":break;case"children":break;default:$e(e,i,N,null,l,f)}for(y in l)if(f=l[y],h=r[y],l.hasOwnProperty(y)&&(f!=null||h!=null))switch(y){case"value":f!==h&&(de=!0),K=f;break;case"defaultValue":f!==h&&(de=!0),lt=f;break;case"children":break;case"dangerouslySetInnerHTML":if(f!=null)throw Error(a(91));break;default:f!==h&&$e(e,i,y,f,l,h)}n_(e,K,lt);return;case"option":for(var Xt in r)K=r[Xt],r.hasOwnProperty(Xt)&&K!=null&&!l.hasOwnProperty(Xt)&&(Xt==="selected"?e.selected=!1:$e(e,i,Xt,null,l,K));for(H in l)K=l[H],lt=r[H],l.hasOwnProperty(H)&&K!==lt&&(K!=null||lt!=null)&&(H==="selected"?(K!==lt&&(de=!0),e.selected=K&&typeof K!="function"&&typeof K!="symbol"):$e(e,i,H,K,l,lt));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ee in r)K=r[ee],r.hasOwnProperty(ee)&&K!=null&&!l.hasOwnProperty(ee)&&$e(e,i,ee,null,l,K);for(et in l)if(K=l[et],lt=r[et],l.hasOwnProperty(et)&&K!==lt&&(K!=null||lt!=null))switch(et){case"children":case"dangerouslySetInnerHTML":if(K!=null)throw Error(a(137,i));break;default:$e(e,i,et,K,l,lt)}return;default:if(jd(i)){for(var Me in r)K=r[Me],r.hasOwnProperty(Me)&&K!==void 0&&!l.hasOwnProperty(Me)&&Wp(e,i,Me,void 0,l,K);for(ct in l)K=l[ct],lt=r[ct],!l.hasOwnProperty(ct)||K===lt||K===void 0&&lt===void 0||Wp(e,i,ct,K,l,lt);return}}for(var tt in r)K=r[tt],r.hasOwnProperty(tt)&&K!=null&&!l.hasOwnProperty(tt)&&$e(e,i,tt,null,l,K);for(Tt in l)K=l[Tt],lt=r[Tt],!l.hasOwnProperty(Tt)||K===lt||K==null&&lt==null||$e(e,i,Tt,K,l,lt)}function fS(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function yb(){if(typeof performance.getEntriesByType=="function"){for(var e=0,i=0,r=performance.getEntriesByType("resource"),l=0;l<r.length;l++){var f=r[l],h=f.transferSize,y=f.initiatorType,N=f.duration;if(h&&N&&fS(y)){for(y=0,N=f.responseEnd,l+=1;l<r.length;l++){var H=r[l],et=H.startTime;if(et>N)break;var ct=H.transferSize,Tt=H.initiatorType;ct&&fS(Tt)&&(H=H.responseEnd,y+=ct*(H<N?1:(N-et)/(H-et)))}if(--l,i+=8*(h+y)/(f.duration/1e3),e++,10<e)break}}if(0<e)return i/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Yp=null,jp=null;function Mu(e){return e.nodeType===9?e:e.ownerDocument}function dS(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function hS(e,i){if(e===0)switch(i){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&i==="foreignObject"?0:e}function pS(e,i,r,l){return r=Mu(r).createElement(e),r[Un]=l,r[Xn]=i,Zn(r,e,i),Gt(r),r}function Zp(e,i){return e==="textarea"||e==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.children=="bigint"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Kp=null;function Mb(){var e=window.event;return e&&e.type==="popstate"?e===Kp?!1:(Kp=e,!0):(Kp=null,!1)}var Qp=typeof setTimeout=="function"?setTimeout:void 0,Eb=typeof clearTimeout=="function"?clearTimeout:void 0,mS=typeof Promise=="function"?Promise:void 0,gS=typeof requestAnimationFrame=="function"?requestAnimationFrame:Qp,Tb=typeof queueMicrotask=="function"?queueMicrotask:typeof mS<"u"?function(e){return mS.resolve(null).then(e).catch(bb)}:Qp;function bb(e){setTimeout(function(){throw e})}function Kr(e){return e==="head"}function _S(e,i){var r=i,l=0;do{var f=r.nextSibling;if(e.removeChild(r),f&&f.nodeType===8)if(r=f.data,r==="/$"||r==="/&"){if(l===0){e.removeChild(f),Jo(i);return}l--}else if(r==="$"||r==="$?"||r==="$~"||r==="$!"||r==="&")l++;else if(r==="html")rm(e.ownerDocument.documentElement);else if(r==="head"){r=e.ownerDocument.head,rm(r);for(var h=r.firstChild;h;){var y=h.nextSibling,N=h.nodeName;h[It]||N==="SCRIPT"||N==="STYLE"||N==="LINK"&&h.rel.toLowerCase()==="stylesheet"||r.removeChild(h),h=y}}else r==="body"&&rm(e.ownerDocument.body);r=f}while(r);Jo(i)}function vS(e,i){var r=e;e=0;do{var l=r.nextSibling;if(r.nodeType===1?i?(r._stashedDisplay=r.style.display,r.style.display="none"):(r.style.display=r._stashedDisplay||"",r.getAttribute("style")===""&&r.removeAttribute("style")):r.nodeType===3&&(i?(r._stashedText=r.nodeValue,r.nodeValue=""):r.nodeValue=r._stashedText||""),l&&l.nodeType===8)if(r=l.data,r==="/$"){if(e===0)break;e--}else r!=="$"&&r!=="$?"&&r!=="$~"&&r!=="$!"||e++;r=l}while(r)}function xS(e,i,r){if(i=CSS.escape(i)!==i?"r-"+btoa(i).replace(/=/g,""):i,e.style.viewTransitionName=i,r!=null&&(e.style.viewTransitionClass=r),r=getComputedStyle(e),r.display==="inline"){if(i=e.getClientRects(),i.length===1)var l=1;else for(var f=l=0;f<i.length;f++){var h=i[f];0<h.width&&0<h.height&&l++}l===1&&(e=e.style,e.display=i.length===1?"inline-block":"block",e.marginTop="-"+r.paddingTop,e.marginBottom="-"+r.paddingBottom)}}function SS(e,i){e=e.style,i=i.style;var r=i!=null?i.hasOwnProperty("viewTransitionName")?i.viewTransitionName:i.hasOwnProperty("view-transition-name")?i["view-transition-name"]:null:null;e.viewTransitionName=r==null||typeof r=="boolean"?"":(""+r).trim(),r=i!=null?i.hasOwnProperty("viewTransitionClass")?i.viewTransitionClass:i.hasOwnProperty("view-transition-class")?i["view-transition-class"]:null:null,e.viewTransitionClass=r==null||typeof r=="boolean"?"":(""+r).trim(),e.display==="inline-block"&&(i==null?e.display=e.margin="":(r=i.display,e.display=r==null||typeof r=="boolean"?"":r,r=i.margin,r!=null?e.margin=r:(r=i.hasOwnProperty("marginTop")?i.marginTop:i["margin-top"],e.marginTop=r==null||typeof r=="boolean"?"":r,i=i.hasOwnProperty("marginBottom")?i.marginBottom:i["margin-bottom"],e.marginBottom=i==null||typeof i=="boolean"?"":i)))}function Ab(e,i,r){return r=r.ownerDocument.defaultView,{rect:e,abs:i.position==="absolute"||i.position==="fixed",clip:i.clipPath!=="none"||i.overflow!=="visible"||i.filter!=="none"||i.mask!=="none"||i.mask!=="none"||i.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=r.innerHeight&&e.left<=r.innerWidth}}function Jp(e){var i=e.getBoundingClientRect(),r=getComputedStyle(e);return Ab(i,r,e)}function Rb(e){return e.documentElement.clientHeight}function Cb(e){this.addEventListener("load",e),this.addEventListener("error",e)}function wb(e,i,r,l,f,h,y,N,H){var et=i.nodeType===9?i:i.ownerDocument;try{var ct=et.startViewTransition({update:function(){var K=et.defaultView,lt=K.navigation&&K.navigation.transition,Xt=et.fonts.status;l();var ee=[];if(Xt==="loaded"&&(Rb(et),et.fonts.status==="loading"&&ee.push(et.fonts.ready)),Xt=ee.length,e!==null)for(var Me=e.suspenseyImages,tt=0,Y=0;Y<Me.length;Y++){var it=Me[Y];if(!it.complete){var Et=it.getBoundingClientRect();if(0<Et.bottom&&0<Et.right&&Et.top<K.innerHeight&&Et.left<K.innerWidth){if(tt+=GS(it),tt>Nf){ee.length=Xt;break}it=new Promise(Cb.bind(it)),ee.push(it)}}}if(0<ee.length)return K=Promise.race([Promise.all(ee),new Promise(function(Qt){return setTimeout(Qt,500)})]).then(f,f),(lt?Promise.allSettled([lt.finished,K]):K).then(h,h);if(f(),lt)return lt.finished.then(h,h);h()},types:r});et.__reactViewTransition=ct;var Tt=[];return ct.ready.then(function(){for(var K=et.documentElement.getAnimations({subtree:!0}),lt=0;lt<K.length;lt++){var Xt=K[lt],ee=Xt.effect,Me=ee.pseudoElement;if(Me!=null&&Me.startsWith("::view-transition")){Tt.push(Xt),Xt=ee.getKeyframes();for(var tt=Me=void 0,Y=!0,it=0;it<Xt.length;it++){var Et=Xt[it],Qt=Et.width;if(Me===void 0)Me=Qt;else if(Me!==Qt){Y=!1;break}if(Qt=Et.height,tt===void 0)tt=Qt;else if(tt!==Qt){Y=!1;break}delete Et.width,delete Et.height,Et.transform==="none"&&delete Et.transform}Y&&Me!==void 0&&tt!==void 0&&(ee.setKeyframes(Xt),Y=getComputedStyle(ee.target,ee.pseudoElement),Y.width!==Me||Y.height!==tt)&&(Y=Xt[0],Y.width=Me,Y.height=tt,Y=Xt[Xt.length-1],Y.width=Me,Y.height=tt,ee.setKeyframes(Xt))}}y()},function(K){et.__reactViewTransition===ct&&(et.__reactViewTransition=null);try{typeof K=="object"&&K!==null&&K.name==="InvalidStateError"&&(K.message==="View transition was skipped because document visibility state is hidden."||K.message==="Skipping view transition because document visibility state has become hidden."||K.message==="Skipping view transition because viewport size changed."||K.message==="Transition was aborted because of invalid state")&&(K=null),K!==null&&H(K)}finally{l(),f(),y()}}),ct.finished.finally(function(){for(var K=0;K<Tt.length;K++)Tt[K].cancel();et.__reactViewTransition===ct&&(et.__reactViewTransition=null),N()}),ct}catch{return l(),f(),y(),null}}function Vs(e,i){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+i+")"}Vs.prototype.animate=function(e,i){return i=typeof i=="number"?{duration:i}:T({},i),i.pseudoElement=this._selector,this._scope.animate(e,i)},Vs.prototype.getAnimations=function(){for(var e=this._scope,i=this._selector,r=e.getAnimations({subtree:!0}),l=[],f=0;f<r.length;f++){var h=r[f].effect;h!==null&&h.target===e&&h.pseudoElement===i&&l.push(r[f])}return l},Vs.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function yS(e){return{name:e,group:new Vs("group",e),imagePair:new Vs("image-pair",e),old:new Vs("old",e),new:new Vs("new",e)}}function Oi(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Oi.prototype.addEventListener=function(e,i,r){var l=null,f=null;if(!(r!=null&&typeof r!="boolean"&&(l=r.signal||null,l!==null&&l.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var h=this._eventListeners;if(ES(h,e,i,r)===-1){var y=this,N=i;r!=null&&typeof r!="boolean"&&r.once===!0&&(N=function(H){y.removeEventListener(e,i,r),typeof i=="function"?i.call(this,H):i.handleEvent(H)}),l!==null&&(f=y.removeEventListener.bind(y,e,i,r),l.addEventListener("abort",f,{once:!0}),f=l.removeEventListener.bind(l,"abort",f)),l=Wo(r),h.push({type:e,listener:i,optionsOrUseCapture:r,attachedListener:N,cleanup:f}),_(this._fragmentFiber.child,!1,Nb,e,N,l)}this._eventListeners=h}};function Nb(e,i,r,l){return S(e).addEventListener(i,r,l),!1}Oi.prototype.removeEventListener=function(e,i,r){var l=this._eventListeners;if(l!==null&&(i=ES(l,e,i,r),i!==-1)){var f=l[i];r=f.attachedListener;var h=f.cleanup;f=Wo(f.optionsOrUseCapture),_(this._fragmentFiber.child,!1,Db,e,r,f),l.splice(i,1),h!==null&&h()}};function Db(e,i,r,l){return S(e).removeEventListener(i,r,l),!1}function Wo(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function MS(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function ES(e,i,r,l){if(e.length===0)return-1;l=MS(l);for(var f=0;f<e.length;f++){var h=e[f];if(h.type===i&&h.listener===r&&MS(h.optionsOrUseCapture)===l)return f}return-1}Oi.prototype.dispatchEvent=function(e){var i=v(this._fragmentFiber);if(i===null)return!0;i=S(i);var r=this._eventListeners;if(r!==null&&0<r.length||!e.bubbles){var l=i.nodeType===9?i.createComment(""):document.createTextNode("");if(r)for(var f=0;f<r.length;f++){var h=r[f];l.addEventListener(h.type,h.attachedListener,Wo(h.optionsOrUseCapture))}if(i.appendChild(l),e=l.dispatchEvent(e),r)for(f=0;f<r.length;f++)h=r[f],l.removeEventListener(h.type,h.attachedListener,Wo(h.optionsOrUseCapture));return i.removeChild(l),e}return i.dispatchEvent(e)},Oi.prototype.focus=function(e){_(this._fragmentFiber.child,!0,TS,e,void 0,void 0)};function TS(e,i){return e.tag===6?!1:(e=S(e),kb(e,i))}Oi.prototype.focusLast=function(e){var i=[];_(this._fragmentFiber.child,!0,$p,i,void 0,void 0);for(var r=i.length-1;0<=r&&!TS(i[r],e);r--);};function $p(e,i){return i.push(e),!1}Oi.prototype.blur=function(){var e=v(this._fragmentFiber);e!==null&&(e=S(e),e=Mu(e).activeElement,e!==null&&_(this._fragmentFiber.child,!1,Lb,e,void 0,void 0))};function Lb(e,i){return e.tag===6?!1:(e=S(e),e===i||e.contains(i)?(i.blur(),!0):!1)}Oi.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),_(this._fragmentFiber.child,!1,Ub,e,void 0,void 0)};function Ub(e,i){return e.tag===6||(e=S(e),i.observe(e)),!1}Oi.prototype.unobserveUsing=function(e){var i=this._observers;if(i!==null&&i.has(e)){i.delete(e),_(this._fragmentFiber.child,!1,Ob,e,void 0,void 0);for(var r=i=0;r<pa.length;r++){var l=pa[r];l.fragmentInstance===this&&l.observer===e?e.unobserve(l.instance):pa[i++]=l}pa.length=i}};function Ob(e,i){return e.tag===6||(e=S(e),i.unobserve(e)),!1}var pa=[],tm=!1;function Pb(e,i,r){pa.push({fragmentInstance:e,observer:i,instance:r}),tm||(tm=!0,Xb(function(){tm=!1;var l=pa;pa=[];for(var f=0;f<l.length;f++){var h=l[f];h.observer.unobserve(h.instance)}}))}Oi.prototype.getClientRects=function(){var e=[];return _(this._fragmentFiber.child,!1,Ib,e,void 0,void 0),e};function Ib(e,i){if(e.tag===6){e=e.stateNode;var r=e.ownerDocument.createRange();r.selectNodeContents(e),i.push.apply(i,r.getClientRects())}else e=S(e),i.push.apply(i,e.getClientRects());return!1}Oi.prototype.getRootNode=function(e){var i=v(this._fragmentFiber);return i===null?this:S(i).getRootNode(e)},Oi.prototype.compareDocumentPosition=function(e){var i=v(this._fragmentFiber);if(i===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var r=[];_(this._fragmentFiber.child,!1,$p,r,void 0,void 0);var l=S(i);if(r.length===0){if(r=l,x(this._fragmentFiber)){t:{for(i=this._fragmentFiber.return;i!==null;){if(i.tag===4){i=i.stateNode.containerInfo;break t}if(i.tag===3||i.tag===5||i.tag===27)break;i=i.return}i=null}i!=null&&(r=i)}i=this._fragmentFiber;var f=l=r.compareDocumentPosition(e);return r===e?f=Node.DOCUMENT_POSITION_CONTAINS:l&Node.DOCUMENT_POSITION_CONTAINED_BY&&(r=b(i)[1],r===null?f=Node.DOCUMENT_POSITION_PRECEDING:(e=S(r).compareDocumentPosition(e),f=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),f|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}i=S(r[0]),f=S(r[r.length-1]);var h=x(this._fragmentFiber)?i.parentElement:l;if(h==null)return Node.DOCUMENT_POSITION_DISCONNECTED;l=h.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY,h=h.compareDocumentPosition(f)&Node.DOCUMENT_POSITION_CONTAINED_BY;var y=i.compareDocumentPosition(e),N=f.compareDocumentPosition(e),H=y&Node.DOCUMENT_POSITION_CONTAINED_BY||N&Node.DOCUMENT_POSITION_CONTAINED_BY;return N=l&&h&&y&Node.DOCUMENT_POSITION_FOLLOWING&&N&Node.DOCUMENT_POSITION_PRECEDING,i=l&&i===e||h&&f===e||H||N?Node.DOCUMENT_POSITION_CONTAINED_BY:!l&&i===e||!h&&f===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:y,i&Node.DOCUMENT_POSITION_DISCONNECTED||i&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Fb(i,this._fragmentFiber,r[0],r[r.length-1],e)?i:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Fb(e,i,r,l,f){var h=kt(f);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(r=!!h)t:{for(;h!==null;){if(h.tag===7&&(h===i||h.alternate===i)){r=!0;break t}h=h.return}r=!1}return r}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(h===null)return h=f.ownerDocument,f===h||f===h.documentElement||f===h.body;t:{for(h=i,i=v(i);h!==null;){if(!(h.tag!==5&&h.tag!==3&&h.tag!==27||h!==i&&h.alternate!==i)){h=!0;break t}h=h.return}h=!1}return h}return e&Node.DOCUMENT_POSITION_PRECEDING?((i=!!h)&&!(i=h===r)&&(i=F(r,h,P),i===null?i=!1:(_(i,!0,U,h,r),h=E,E=null,i=h!==null)),i):e&Node.DOCUMENT_POSITION_FOLLOWING?((i=!!h)&&!(i=h===l)&&(i=F(l,h,P),i===null?i=!1:(_(i,!0,C,h,l),h=E,R=E=null,i=h!==null)),i):!1}function bS(e,i){var r=e.ownerDocument.createRange();r.selectNodeContents(e),e=r.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,i?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Oi.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(a(566));var i=[];_(this._fragmentFiber.child,!1,$p,i,void 0,void 0);var r=e!==!1;if(i.length===0){var l=b(this._fragmentFiber);if(l=r?l[1]||l[0]||v(this._fragmentFiber):l[0]||l[1],l===null)return;if(l.tag===6){e=S(l),bS(e,r);return}if(l=S(l),l.nodeType!==9){if(l.nodeType===11){r="host"in l?l.host:null,r!==null&&r.scrollIntoView(e);return}l.scrollIntoView(e)}}for(l=r?i.length-1:0;l!==(r?-1:i.length);){var f=i[l];f.tag===6?(f=S(f),bS(f,r)):S(f).scrollIntoView(e),l+=r?-1:1}};function zb(e,i){return e=S(e),AS(e,i),!1}function AS(e,i){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(i)}function RS(e,i){var r=i._eventListeners;if(r!==null)for(var l=0;l<r.length;l++){var f=r[l];e.addEventListener(f.type,f.attachedListener,Wo(f.optionsOrUseCapture))}e.nodeType!==3&&(r=i._observers,r!==null&&r.forEach(function(h){for(var y=0,N=0;N<pa.length;N++){var H=pa[N];(H.fragmentInstance!==i||H.observer!==h||H.instance!==e)&&(pa[y++]=H)}pa.length=y,h.observe(e)}),AS(e,i))}function Bb(e,i){var r=i._eventListeners;if(r!==null)for(var l=0;l<r.length;l++){var f=r[l];e.removeEventListener(f.type,f.attachedListener,Wo(f.optionsOrUseCapture))}e.nodeType!==3&&(r=i._observers,r!==null&&r.forEach(function(h){typeof h.rootMargin=="string"?Pb(i,h,e):h.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(i))}function em(e){var i=e.firstChild;for(i&&i.nodeType===10&&(i=i.nextSibling);i;){var r=i;switch(i=i.nextSibling,r.nodeName){case"HTML":case"HEAD":case"BODY":em(r),Ft(r);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(r.rel.toLowerCase()==="stylesheet")continue}e.removeChild(r)}}function Hb(e,i,r,l){for(;e.nodeType===1;){var f=r;if(e.nodeName.toLowerCase()!==i.toLowerCase()){if(!l&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(l){if(!e[It])switch(i){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(h=e.getAttribute("rel"),h==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(h!==f.rel||e.getAttribute("href")!==(f.href==null||f.href===""?null:f.href)||e.getAttribute("crossorigin")!==(f.crossOrigin==null?null:f.crossOrigin)||e.getAttribute("title")!==(f.title==null?null:f.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(h=e.getAttribute("src"),(h!==(f.src==null?null:f.src)||e.getAttribute("type")!==(f.type==null?null:f.type)||e.getAttribute("crossorigin")!==(f.crossOrigin==null?null:f.crossOrigin))&&h&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(i==="input"&&e.type==="hidden"){var h=f.name==null?null:""+f.name;if(f.type==="hidden"&&e.getAttribute("name")===h)return e}else return e;if(e=ta(e.nextSibling),e===null)break}return null}function Gb(e,i,r){if(i==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!r||(e=ta(e.nextSibling),e===null))return null;return e}function CS(e,i){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!i||(e=ta(e.nextSibling),e===null))return null;return e}function nm(e){return e.data==="$?"||e.data==="$~"}function im(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Vb(e,i){var r=e.ownerDocument;if(e.data==="$~")e._reactRetry=i;else if(e.data!=="$?"||r.readyState!=="loading")i();else{var l=function(){i(),r.removeEventListener("DOMContentLoaded",l)};r.addEventListener("DOMContentLoaded",l),e._reactRetry=l}}function ta(e){for(;e!=null;e=e.nextSibling){var i=e.nodeType;if(i===1||i===3)break;if(i===8){if(i=e.data,i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"||i==="F!"||i==="F")break;if(i==="/$"||i==="/&")return null}}return e}var am=null;function wS(e){e=e.nextSibling;for(var i=0;e;){if(e.nodeType===8){var r=e.data;if(r==="/$"||r==="/&"){if(i===0)return ta(e.nextSibling);i--}else r!=="$"&&r!=="$!"&&r!=="$?"&&r!=="$~"&&r!=="&"||i++}e=e.nextSibling}return null}function NS(e){e=e.previousSibling;for(var i=0;e;){if(e.nodeType===8){var r=e.data;if(r==="$"||r==="$!"||r==="$?"||r==="$~"||r==="&"){if(i===0)return e;i--}else r!=="/$"&&r!=="/&"||i++}e=e.previousSibling}return null}function kb(e,i){function r(){l=!0}if(e.ownerDocument.activeElement===e)return!0;var l=!1;try{e.ownerDocument.addEventListener("focus",r,!0),(e.focus||HTMLElement.prototype.focus).call(e,i)}finally{e.ownerDocument.removeEventListener("focus",r,!0)}return l}function Xb(e){gS(function(){gS(function(i){return e(i)})})}function DS(e,i,r){switch(i=Mu(r),e){case"html":if(e=i.documentElement,!e)throw Error(a(452));return e;case"head":if(e=i.head,!e)throw Error(a(453));return e;case"body":if(e=i.body,!e)throw Error(a(454));return e;default:throw Error(a(451))}}function LS(e,i,r){for(var l in r){var f=r[l];r.hasOwnProperty(l)&&f!=null&&$e(e,i,l,null,xb,f)}r.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Ma&&(e.onclick=null),Ft(e)}function rm(e){for(var i=e.attributes;i.length;)e.removeAttributeNode(i[0]);Ft(e)}var ea=new Map,US=new Set;function Eu(e){if(typeof e.getRootNode=="function"){var i=e.getRootNode();if(i.nodeType===9||i.nodeType===11)return i}return e.nodeType===9?e:e.ownerDocument}var sr=Vt.d;Vt.d={f:qb,r:Wb,D:Yb,C:jb,L:Zb,m:Kb,X:Jb,S:Qb,M:$b};function qb(){var e=sr.f(),i=yf();return e||i}function Wb(e){var i=Jt(e);i!==null&&i.tag===5&&i.type==="form"?Pv(i):sr.r(e)}var Yo=typeof document>"u"?null:document;function OS(e,i,r){var l=Yo;if(l&&typeof i=="string"&&i){var f=Yi(i);f='link[rel="'+e+'"][href="'+f+'"]',typeof r=="string"&&(f+='[crossorigin="'+r+'"]'),US.has(f)||(US.add(f),e={rel:e,crossOrigin:r,href:i},l.querySelector(f)===null&&(i=l.createElement("link"),Zn(i,"link",e),Gt(i),l.head.appendChild(i)))}}function Yb(e){sr.D(e),OS("dns-prefetch",e,null)}function jb(e,i){sr.C(e,i),OS("preconnect",e,i)}function Zb(e,i,r){sr.L(e,i,r);var l=Yo;if(l&&e&&i){var f='link[rel="preload"][as="'+Yi(i)+'"]';i==="image"&&r&&r.imageSrcSet?(f+='[imagesrcset="'+Yi(r.imageSrcSet)+'"]',typeof r.imageSizes=="string"&&(f+='[imagesizes="'+Yi(r.imageSizes)+'"]')):f+='[href="'+Yi(e)+'"]';var h=f;switch(i){case"style":h=jo(e);break;case"script":h=Zo(e)}if(!(ea.has(h)||(e=T({rel:"preload",href:i==="image"&&r&&r.imageSrcSet?void 0:e,as:i},r),ea.set(h,e),l.querySelector(f)!==null||i==="style"&&l.querySelector(Tu(h))||i==="script"&&l.querySelector(bu(h))))){var y=l.createElement("link");Zn(y,"link",e),i==="style"&&(y[jt]=!0,y.onload=y.onerror=function(){Re(y)}),Gt(y),l.head.appendChild(y)}}}function Kb(e,i){sr.m(e,i);var r=Yo;if(r&&e){var l=i&&typeof i.as=="string"?i.as:"script",f='link[rel="modulepreload"][as="'+Yi(l)+'"][href="'+Yi(e)+'"]',h=f;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":h=Zo(e)}if(!ea.has(h)&&(e=T({rel:"modulepreload",href:e},i),ea.set(h,e),r.querySelector(f)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(r.querySelector(bu(h)))return}l=r.createElement("link"),Zn(l,"link",e),Gt(l),r.head.appendChild(l)}}}function Qb(e,i,r){sr.S(e,i,r);var l=Yo;if(l&&e){var f=ve(l).hoistableStyles,h=jo(e);i=i||"default";var y=f.get(h);if(!y){var N={loading:0,preload:null};if(y=l.querySelector(Tu(h)))N.loading=5;else{e=T({rel:"stylesheet",href:e,"data-precedence":i},r),(r=ea.get(h))&&sm(e,r);var H=y=l.createElement("link");Gt(H),Zn(H,"link",e),H._p=new Promise(function(et,ct){H.onload=et,H.onerror=ct}),H.addEventListener("load",function(){N.loading|=1}),H.addEventListener("error",function(){N.loading|=2}),N.loading|=4,Cf(y,i,l)}y={type:"stylesheet",instance:y,count:1,state:N},f.set(h,y)}}}function Jb(e,i){sr.X(e,i);var r=Yo;if(r&&e){var l=ve(r).hoistableScripts,f=Zo(e),h=l.get(f);h||(h=r.querySelector(bu(f)),h||(e=T({src:e,async:!0},i),(i=ea.get(f))&&om(e,i),h=r.createElement("script"),Gt(h),Zn(h,"link",e),r.head.appendChild(h)),h={type:"script",instance:h,count:1,state:null},l.set(f,h))}}function $b(e,i){sr.M(e,i);var r=Yo;if(r&&e){var l=ve(r).hoistableScripts,f=Zo(e),h=l.get(f);h||(h=r.querySelector(bu(f)),h||(e=T({src:e,async:!0,type:"module"},i),(i=ea.get(f))&&om(e,i),h=r.createElement("script"),Gt(h),Zn(h,"link",e),r.head.appendChild(h)),h={type:"script",instance:h,count:1,state:null},l.set(f,h))}}function PS(e,i,r,l){var f=(f=ue.current)?Eu(f):null;if(!f)throw Error(a(446));switch(e){case"meta":case"title":return null;case"style":return typeof r.precedence=="string"&&typeof r.href=="string"?(r=jo(r.href),i=ve(f).hoistableStyles,l=i.get(r),l||(l={type:"style",instance:null,count:0,state:null},i.set(r,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(r.rel==="stylesheet"&&typeof r.href=="string"&&typeof r.precedence=="string"){e=jo(r.href);var h=ve(f).hoistableStyles,y=h.get(e);if(y||(f=f.ownerDocument||f,y={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},h.set(e,y),(h=f.querySelector(Tu(e)))?h._p||(y.instance=h,y.state.loading=5):(h=ea.get(e),h||(h={rel:"preload",as:"style",href:r.href,crossOrigin:r.crossOrigin,integrity:r.integrity,media:r.media,hrefLang:r.hrefLang,referrerPolicy:r.referrerPolicy},ea.set(e,h)),tA(f,e,h,y.state))),i&&l===null)throw Error(a(528,""));return y}if(i&&l!==null)throw Error(a(529,""));return null;case"script":return i=r.async,r=r.src,typeof r=="string"&&i&&typeof i!="function"&&typeof i!="symbol"?(r=Zo(r),i=ve(f).hoistableScripts,l=i.get(r),l||(l={type:"script",instance:null,count:0,state:null},i.set(r,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(a(444,e))}}function jo(e){return'href="'+Yi(e)+'"'}function Tu(e){return'link[rel="stylesheet"]['+e+"]"}function IS(e){return T({},e,{"data-precedence":e.precedence,precedence:null})}function tA(e,i,r,l){if(i=e.querySelector('link[rel="preload"][as="style"]['+i+"]")){if(i[jt]!==!0){l.loading=1;return}}else i=e.createElement("link"),i[jt]=!0,i.onload=i.onerror=Re.bind(null,i),Zn(i,"link",r),Gt(i),e.head.appendChild(i);l.preload=i,i.addEventListener("load",function(){return l.loading|=1}),i.addEventListener("error",function(){return l.loading|=2})}function Zo(e){return'[src="'+Yi(e)+'"]'}function bu(e){return"script[async]"+e}function FS(e,i,r){if(i.count++,i.instance===null)switch(i.type){case"style":var l=e.querySelector('style[data-href~="'+Yi(r.href)+'"]');if(l)return i.instance=l,Gt(l),l;var f=T({},r,{"data-href":r.href,"data-precedence":r.precedence,href:null,precedence:null});return l=(e.ownerDocument||e).createElement("style"),Gt(l),Zn(l,"style",f),Cf(l,r.precedence,e),i.instance=l;case"stylesheet":f=jo(r.href);var h=e.querySelector(Tu(f));if(h)return i.state.loading|=4,i.instance=h,Gt(h),h;l=IS(r),(f=ea.get(f))&&sm(l,f),h=(e.ownerDocument||e).createElement("link"),Gt(h);var y=h;return y._p=new Promise(function(N,H){y.onload=N,y.onerror=H}),Zn(h,"link",l),i.state.loading|=4,Cf(h,r.precedence,e),i.instance=h;case"script":return h=Zo(r.src),(f=e.querySelector(bu(h)))?(i.instance=f,Gt(f),f):(l=r,(f=ea.get(h))&&(l=T({},r),om(l,f)),e=e.ownerDocument||e,f=e.createElement("script"),Gt(f),Zn(f,"link",l),e.head.appendChild(f),i.instance=f);case"void":return null;default:throw Error(a(443,i.type))}else i.type==="stylesheet"&&(i.state.loading&4)===0&&(l=i.instance,i.state.loading|=4,Cf(l,r.precedence,e));return i.instance}function Cf(e,i,r){for(var l=r.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),f=l.length?l[l.length-1]:null,h=f,y=0;y<l.length;y++){var N=l[y];if(N.dataset.precedence===i)h=N;else if(h!==f)break}h?h.parentNode.insertBefore(e,h.nextSibling):(i=r.nodeType===9?r.head:r,i.insertBefore(e,i.firstChild))}function sm(e,i){e.crossOrigin==null&&(e.crossOrigin=i.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=i.referrerPolicy),e.title==null&&(e.title=i.title)}function om(e,i){e.crossOrigin==null&&(e.crossOrigin=i.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=i.referrerPolicy),e.integrity==null&&(e.integrity=i.integrity)}var wf=null;function zS(e,i,r){if(wf===null){var l=new Map,f=wf=new Map;f.set(r,l)}else f=wf,l=f.get(r),l||(l=new Map,f.set(r,l));if(l.has(e))return l;for(l.set(e,null),r=r.getElementsByTagName(e),f=0;f<r.length;f++){var h=r[f];if(!(h[It]||h[Un]||e==="link"&&h.getAttribute("rel")==="stylesheet")&&h.namespaceURI!=="http://www.w3.org/2000/svg"){var y=h.getAttribute(i)||"";y=e+y;var N=l.get(y);N?N.push(h):l.set(y,[h])}}return l}function lm(e,i,r){e=e.ownerDocument||e,e.head.insertBefore(r,i==="title"?e.querySelector("head > title"):null)}function eA(e,i,r){if(r===1||i.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof i.precedence!="string"||typeof i.href!="string"||i.href==="")break;return!0;case"link":if(typeof i.rel!="string"||typeof i.href!="string"||i.href===""||i.onLoad||i.onError)break;return i.rel==="stylesheet"?(e=i.disabled,typeof i.precedence=="string"&&e==null):!0;case"script":if(i.async&&typeof i.async!="function"&&typeof i.async!="symbol"&&!i.onLoad&&!i.onError&&i.src&&typeof i.src=="string")return!0}return!1}function BS(e,i){return e==="img"&&i.src!=null&&i.src!==""&&i.onLoad==null&&i.loading!=="lazy"}function HS(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function GS(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function VS(e,i){typeof i.decode=="function"&&(e.imgCount++,i.complete||(e.imgBytes+=GS(i),e.suspenseyImages.push(i)),e=aA.bind(e),i.decode().then(e,e))}function nA(e,i,r,l){if(r.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(r.state.loading&4)===0){if(r.instance===null){var f=jo(l.href),h=i.querySelector(Tu(f));if(h){i=h._p,i!==null&&typeof i=="object"&&typeof i.then=="function"&&(e.count++,e=Au.bind(e),i.then(e,e)),r.state.loading|=4,r.instance=h,Gt(h);return}h=i.ownerDocument||i,l=IS(l),(f=ea.get(f))&&sm(l,f),h=h.createElement("link"),Gt(h);var y=h;y._p=new Promise(function(N,H){y.onload=N,y.onerror=H}),Zn(h,"link",l),r.instance=h}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(r,i),(i=r.state.preload)&&(r.state.loading&3)===0&&(e.count++,r=Au.bind(e),i.addEventListener("load",r),i.addEventListener("error",r))}}var Nf=0;function iA(e,i){return e.stylesheets&&e.count===0&&Lf(e,e.stylesheets),0<e.count||0<e.imgCount?function(r){var l=setTimeout(function(){if(e.stylesheets&&Lf(e,e.stylesheets),e.unsuspend){var h=e.unsuspend;e.unsuspend=null,h()}},6e4+i);0<e.imgBytes&&Nf===0&&(Nf=62500*yb());var f=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Lf(e,e.stylesheets),e.unsuspend)){var h=e.unsuspend;e.unsuspend=null,h()}},(e.imgBytes>Nf?50:800)+i);return e.unsuspend=r,function(){e.unsuspend=null,clearTimeout(l),clearTimeout(f)}}:null}function kS(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Lf(e,e.stylesheets);else if(e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}}}function Au(){this.count--,kS(this)}function aA(){this.imgCount--,kS(this)}var Df=null;function Lf(e,i){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Df=new Map,i.forEach(rA,e),Df=null,Au.call(e))}function rA(e,i){if(!(i.state.loading&4)){var r=Df.get(e);if(r)var l=r.get(null);else{r=new Map,Df.set(e,r);for(var f=e.querySelectorAll("link[data-precedence],style[data-precedence]"),h=0;h<f.length;h++){var y=f[h];(y.nodeName==="LINK"||y.getAttribute("media")!=="not all")&&(r.set(y.dataset.precedence,y),l=y)}l&&r.set(null,l)}f=i.instance,y=f.getAttribute("data-precedence"),h=r.get(y)||l,h===l&&r.set(null,f),r.set(y,f),this.count++,l=Au.bind(this),f.addEventListener("load",l),f.addEventListener("error",l),h?h.parentNode.insertBefore(f,h.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(f,e.firstChild)),i.state.loading|=4}}var Ko={$$typeof:$,Provider:null,Consumer:null,_currentValue:ge,_currentValue2:ge,_threadCount:0};function sA(e,i,r,l,f,h,y,N,H){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=co(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=co(0),this.hiddenUpdates=co(null),this.identifierPrefix=l,this.onUncaughtError=f,this.onCaughtError=h,this.onRecoverableError=y,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=H,this.transitionTypes=null,this.incompleteTransitions=new Map}function XS(e,i,r,l,f,h,y,N,H,et,ct,Tt){return e=new sA(e,i,r,y,H,et,ct,Tt,N),i=1,h===!0&&(i|=24),h=fi(3,null,null,i),e.current=h,h.stateNode=e,i=Eh(),i.refCount++,e.pooledCache=i,i.refCount++,h.memoizedState={element:l,isDehydrated:r,cache:i},Rh(h),e}function qS(e){return e?(e=Mo,e):Mo}function WS(e,i,r,l,f,h){f=qS(f),l.context===null?l.context=f:l.pendingContext=f,l=zr(i),l.payload={element:r},h=h===void 0?null:h,h!==null&&(l.callback=h),r=Br(e,l,i),r!==null&&(mi(r,e,i),iu(r,e,i))}function YS(e,i){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var r=e.retryLane;e.retryLane=r!==0&&r<i?r:i}}function um(e,i){YS(e,i),(e=e.alternate)&&YS(e,i)}function jS(e){if(e.tag===13||e.tag===31){var i=bs(e,67108864);i!==null&&mi(i,e,67108864),um(e,67108864)}}function ZS(e){if(e.tag===13||e.tag===31){var i=Ui();i=Hl(i);var r=bs(e,i);r!==null&&mi(r,e,i),um(e,i)}}var Qo=!0;function oA(e,i,r,l){var f=Rt.T;Rt.T=null;var h=Vt.p;try{Vt.p=2,cm(e,i,r,l)}finally{Vt.p=h,Rt.T=f}}function lA(e,i,r,l){var f=Rt.T;Rt.T=null;var h=Vt.p;try{Vt.p=8,cm(e,i,r,l)}finally{Vt.p=h,Rt.T=f}}function cm(e,i,r,l){if(Qo){var f=fm(l);if(f===null)qp(e,i,l,Uf,r),QS(e,l);else if(cA(f,e,i,r,l))l.stopPropagation();else if(QS(e,l),i&4&&-1<uA.indexOf(e)){for(;f!==null;){var h=Jt(f);if(h!==null)switch(h.tag){case 3:if(h=h.stateNode,h.current.memoizedState.isDehydrated){var y=oa(h.pendingLanes);if(y!==0){var N=h;for(N.pendingLanes|=2,N.entangledLanes|=2;y;){var H=1<<31-Kt(y);N.entanglements[1]|=H,y&=~H}La(h),(We&6)===0&&(vf=dt()+500,xu(0))}}break;case 31:case 13:N=bs(h,2),N!==null&&mi(N,h,2),yf(),um(h,2)}if(h=fm(l),h===null&&qp(e,i,l,Uf,r),h===f)break;f=h}f!==null&&l.stopPropagation()}else qp(e,i,l,null,r)}}function fm(e){return e=Kd(e),dm(e)}var Uf=null;function dm(e){if(Uf=null,e=kt(e),e!==null){var i=u(e);if(i===null)e=null;else{var r=i.tag;if(r===13){if(e=c(i),e!==null)return e;e=null}else if(r===31){if(e=d(i),e!==null)return e;e=null}else if(r===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;e=null}else i!==e&&(e=null)}}return Uf=e,null}function KS(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(_t()){case Ot:return 2;case X:return 8;case vt:case mt:return 32;case zt:return 268435456;default:return 32}default:return 32}}var hm=!1,Qr=null,Jr=null,$r=null,Ru=new Map,Cu=new Map,ts=[],uA="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function QS(e,i){switch(e){case"focusin":case"focusout":Qr=null;break;case"dragenter":case"dragleave":Jr=null;break;case"mouseover":case"mouseout":$r=null;break;case"pointerover":case"pointerout":Ru.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":Cu.delete(i.pointerId)}}function wu(e,i,r,l,f,h){return e===null||e.nativeEvent!==h?(e={blockedOn:i,domEventName:r,eventSystemFlags:l,nativeEvent:h,targetContainers:[f]},i!==null&&(i=Jt(i),i!==null&&jS(i)),e):(e.eventSystemFlags|=l,i=e.targetContainers,f!==null&&i.indexOf(f)===-1&&i.push(f),e)}function cA(e,i,r,l,f){switch(i){case"focusin":return Qr=wu(Qr,e,i,r,l,f),!0;case"dragenter":return Jr=wu(Jr,e,i,r,l,f),!0;case"mouseover":return $r=wu($r,e,i,r,l,f),!0;case"pointerover":var h=f.pointerId;return Ru.set(h,wu(Ru.get(h)||null,e,i,r,l,f)),!0;case"gotpointercapture":return h=f.pointerId,Cu.set(h,wu(Cu.get(h)||null,e,i,r,l,f)),!0}return!1}function JS(e){var i=kt(e.target);if(i!==null){var r=u(i);if(r!==null){if(i=r.tag,i===13){if(i=c(r),i!==null){e.blockedOn=i,vc(e.priority,function(){ZS(r)});return}}else if(i===31){if(i=d(r),i!==null){e.blockedOn=i,vc(e.priority,function(){ZS(r)});return}}else if(i===3&&r.stateNode.current.memoizedState.isDehydrated){e.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Of(e){if(e.blockedOn!==null)return!1;for(var i=e.targetContainers;0<i.length;){var r=fm(e.nativeEvent);if(r===null){r=e.nativeEvent;var l=new r.constructor(r.type,r);Zd=l,r.target.dispatchEvent(l),Zd=null}else return i=Jt(r),i!==null&&jS(i),e.blockedOn=r,!1;i.shift()}return!0}function $S(e,i,r){Of(e)&&r.delete(i)}function fA(){hm=!1,Qr!==null&&Of(Qr)&&(Qr=null),Jr!==null&&Of(Jr)&&(Jr=null),$r!==null&&Of($r)&&($r=null),Ru.forEach($S),Cu.forEach($S)}function Pf(e,i){e.blockedOn===i&&(e.blockedOn=null,hm||(hm=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,fA)))}var If=null;function ty(e){If!==e&&(If=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){If===e&&(If=null);for(var i=0;i<e.length;i+=3){var r=e[i],l=e[i+1],f=e[i+2];if(typeof l!="function"){if(dm(l||r)===null)continue;break}var h=Jt(r);h!==null&&(e.splice(i,3),i-=3,jh(h,{pending:!0,data:f,method:r.method,action:l},l,f))}}))}function Jo(e){function i(H){return Pf(H,e)}Qr!==null&&Pf(Qr,e),Jr!==null&&Pf(Jr,e),$r!==null&&Pf($r,e),Ru.forEach(i),Cu.forEach(i);for(var r=0;r<ts.length;r++){var l=ts[r];l.blockedOn===e&&(l.blockedOn=null)}for(;0<ts.length&&(r=ts[0],r.blockedOn===null);)JS(r),r.blockedOn===null&&ts.shift();if(r=(e.ownerDocument||e).$$reactFormReplay,r!=null)for(l=0;l<r.length;l+=3){var f=r[l],h=r[l+1],y=f[Xn]||null;if(typeof h=="function")y||ty(r);else if(y){var N=null;if(h&&h.hasAttribute("formAction")){if(f=h,y=h[Xn]||null)N=y.formAction;else if(dm(f)!==null)continue}else N=y.action;typeof N=="function"?r[l+1]=N:(r.splice(l,3),l-=3),ty(r)}}}function ey(){function e(h){h.canIntercept&&h.info==="react-transition"&&h.intercept({handler:function(){return new Promise(function(y){return f=y})},focusReset:"manual",scroll:"manual"})}function i(){f!==null&&(f(),f=null),l||setTimeout(r,20)}function r(){if(!l&&!navigation.transition){var h=navigation.currentEntry;h&&h.url!=null&&navigation.navigate(h.url,{state:h.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,f=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",i),navigation.addEventListener("navigateerror",i),setTimeout(r,100),function(){l=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",i),navigation.removeEventListener("navigateerror",i),f!==null&&(f(),f=null)}}}function pm(e){this._internalRoot=e}Ff.prototype.render=pm.prototype.render=function(e){var i=this._internalRoot;if(i===null)throw Error(a(409));var r=i.current,l=Ui();WS(r,l,e,i,null,null)},Ff.prototype.unmount=pm.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var i=e.containerInfo;WS(e.current,2,null,e,null,null),yf(),i[D]=null}};function Ff(e){this._internalRoot=e}Ff.prototype.unstable_scheduleHydration=function(e){if(e){var i=Gl();e={blockedOn:null,target:e,priority:i};for(var r=0;r<ts.length&&i!==0&&i<ts[r].priority;r++);ts.splice(r,0,e),r===0&&JS(e)}};var ny=t.version;if(ny!=="19.3.1")throw Error(a(527,ny,"19.3.1"));Vt.findDOMNode=function(e){var i=e._reactInternals;if(i===void 0)throw typeof e.render=="function"?Error(a(188)):(e=Object.keys(e).join(","),Error(a(268,e)));return e=m(i),e=e!==null?g(e):null,e=e===null?null:e.stateNode,e};var dA={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Rt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var zf=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!zf.isDisabled&&zf.supportsFiber)try{ne=zf.inject(dA),oe=zf}catch{}}return Du.createRoot=function(e,i){if(!s(e))throw Error(a(299));var r=!1,l="",f=qv,h=Wv,y=Yv;return i!=null&&(i.unstable_strictMode===!0&&(r=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(f=i.onUncaughtError),i.onCaughtError!==void 0&&(h=i.onCaughtError),i.onRecoverableError!==void 0&&(y=i.onRecoverableError)),i=XS(e,1,!1,null,null,r,l,null,f,h,y,ey),e[D]=i.current,Xp(e),new pm(i)},Du.hydrateRoot=function(e,i,r){if(!s(e))throw Error(a(299));var l=!1,f="",h=qv,y=Wv,N=Yv,H=null;return r!=null&&(r.unstable_strictMode===!0&&(l=!0),r.identifierPrefix!==void 0&&(f=r.identifierPrefix),r.onUncaughtError!==void 0&&(h=r.onUncaughtError),r.onCaughtError!==void 0&&(y=r.onCaughtError),r.onRecoverableError!==void 0&&(N=r.onRecoverableError),r.formState!==void 0&&(H=r.formState)),i=XS(e,1,!0,i,r??null,l,f,H,h,y,N,ey),i.context=qS(null),r=i.current,l=Ui(),l=Hl(l),f=zr(l),f.callback=null,Br(r,f,l),r=l,i.current.lanes=r,Cr(i,r),La(i),e[D]=i.current,Xp(e),new Ff(i)},Du.version="19.3.1",Du}var hy;function TA(){if(hy)return _m.exports;hy=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),_m.exports=EA(),_m.exports}var bA=TA();const zM=bt.createContext({path:"/",navigate:()=>{}});function cc(){return bt.useContext(zM)}const ml="/app";function Bf(o){const t=o.split("?")[0]?.split("#")[0]??"/",n=t===ml||t===`${ml}/`?"/":t.startsWith(`${ml}/`)?t.slice(ml.length):t;return n==="/"||n===""?"/":n.endsWith("/")?n:`${n}/`}function AA({children:o}){const[t,n]=bt.useState(()=>Bf(window.location.pathname));bt.useEffect(()=>{const s=()=>n(Bf(window.location.pathname));window.addEventListener("popstate",s);const u=c=>{if(c.defaultPrevented||c.metaKey||c.ctrlKey||c.shiftKey||c.button!==0)return;const d=c.target;if(!(d instanceof Element))return;const p=d.closest("a[href]");if(p===null)return;const m=p.getAttribute("href");m===null||!m.startsWith("/")||m.startsWith("//")||m.endsWith(".html")||m.endsWith(".xml")||m.endsWith(".txt")||m.startsWith("/data/")||(c.preventDefault(),window.history.pushState({},"",`${ml}${m}`),n(Bf(m)),window.scrollTo({top:0}))};return document.addEventListener("click",u),()=>{window.removeEventListener("popstate",s),document.removeEventListener("click",u)}},[]);const a=s=>{window.history.pushState({},"",`${ml}${s}`),n(Bf(s)),window.scrollTo({top:0})};return I.jsx(zM.Provider,{value:{path:t,navigate:a},children:o})}function mg(o){return{ok:!0,value:o}}function Fa(o){return{ok:!1,error:o}}function Ks(o,t,n=0,a){return a===void 0?{kind:o,status:n,message:t}:{kind:o,status:n,message:t,details:a}}function RA(o){return typeof o=="object"&&o!==null&&"error"in o}function CA(o,t){return RA(o)&&typeof o.error=="string"&&o.error.length>0?o.error:`HTTP ${t}`}async function rn(o,t={}){const n=t.method??"GET",a={Accept:"application/json"};let s;t.body!==void 0&&(a["Content-Type"]="application/json",s=JSON.stringify(t.body));const u={method:n,headers:a,credentials:"same-origin"};s!==void 0&&(u.body=s),t.signal!==void 0&&(u.signal=t.signal);let c;try{c=await fetch(o,u)}catch(m){return m instanceof DOMException&&m.name==="AbortError"?Fa(Ks("aborted","requisicao cancelada")):Fa(Ks("network","sem conexao com a API"))}const d=await c.text().catch(()=>"");let p=null;if(d.length>0)try{p=JSON.parse(d)}catch{return c.ok?Fa(Ks("parse","resposta invalida da API",c.status)):Fa(Ks("http",`HTTP ${c.status}`,c.status))}return c.ok?mg(p):Fa(Ks("http",CA(p,c.status),c.status,p))}const xa={login(o){return rn("/api/auth/login",{method:"POST",body:o})},authMe(o){return rn("/api/auth/me",Pn(o))},logout(){return rn("/api/auth/logout",{method:"POST",body:{}})},profile(o){return rn("/api/profile",Pn(o))},publicProfile(o,t){return rn(`/api/profiles/${encodeURIComponent(o)}`,Pn(t))},countries(o){return rn("/api/countries",Pn(o))},checkAlias(o,t){return rn(`/api/alias/check?alias=${encodeURIComponent(o)}`,Pn(t))},community(o,t,n,a){const s=new URLSearchParams({scope:o,target:t,visitorId:n});return rn(`/api/community?${s.toString()}`,Pn(a))},setHeart(o){return rn("/api/hearts",{method:"POST",body:o})},setRating(o){return rn("/api/ratings",{method:"POST",body:o})},favorite(o,t){const n=new URLSearchParams({visitorId:o});return rn(`/api/favorites?${n.toString()}`,Pn(t))},setFavorite(o){const t={coverId:o.coverId,visitorId:o.visitorId};return o.on!==void 0&&(t.on=o.on),rn("/api/favorites",{method:"POST",body:t})},comment(o){return rn("/api/comments",{method:"POST",body:o})},gallery(o,t,n){const a=new URLSearchParams({targets:o.join(","),visitorId:t});return rn(`/api/gallery?${a.toString()}`,Pn(n))},reactionViews(o,t){const n=new URLSearchParams({ids:o.join(",")});return rn(`/api/reaction-views?${n.toString()}`,Pn(t))},timeline(o){return rn("/api/timeline",Pn(o))},timelineFeed(o){return rn("/api/timeline/feed",Pn(o))},postTimeline(o){return rn("/api/timeline",{method:"POST",body:o})},searchPosts(o,t){return rn(`/api/search/posts?q=${encodeURIComponent(o)}`,Pn(t))},forumCategories(o){return rn("/api/forum/categories",Pn(o))},forumTopics(o,t){const n=new URLSearchParams;o.category!==void 0&&n.set("category",o.category),o.page!==void 0&&n.set("page",String(o.page));const a=n.size>0?`?${n.toString()}`:"";return rn(`/api/forum/topics${a}`,Pn(t))},forumTopic(o,t){return rn(`/api/forum/topics/${encodeURIComponent(o)}`,Pn(t))},forumReplies(o,t){return rn(`/api/forum/topics/${encodeURIComponent(o)}/replies`,Pn(t))},officialUpdates(o=60,t){return rn(`/api/official-updates?limit=${o}`,Pn(t))},profileTimeline(o,t){return rn(`/api/profiles/${encodeURIComponent(o)}/timeline`,Pn(t))},shareTimeline(o,t){return rn(`/api/timeline/${encodeURIComponent(o)}/share`,Pn(t))},blogShare(o){return rn("/api/blog/share",{method:"POST",body:o})}};function Pn(o){return o===void 0?{}:{signal:o}}async function wA(o,t){const n={headers:{Accept:"application/json","Cache-Control":"no-cache"}};try{const a=await fetch(o,n);if(!a.ok)return Fa(Ks("http",`HTTP ${a.status} em ${o}`,a.status));const s=await a.json();return mg(s)}catch{return Fa(Ks("network",`nao foi possivel carregar ${o}`))}}async function ku(o,t,n){const a=await wA(o);return a.ok?a.value:t}const NA={generatedAt:"",songs:[],byKey:new Map,analysis:[],suggestions:[]},ym={site:"/data/site.json",analysis:"/data/analysis.json",suggestions:"/data/suggestions.json"};async function DA(o){const[t,n,a]=await Promise.all([ku(ym.site,{generatedAt:"",channel:{name:"MAPHRA",channelId:"",avatar:null},totals:{songs:0,reactions:0,views:0},songs:[]}),ku(ym.analysis,[]),ku(ym.suggestions,[])]),s=new Map;for(const u of t.songs)s.set(u.key,u);return{generatedAt:t.generatedAt,songs:t.songs,byKey:s,analysis:n,suggestions:a}}const o0={generatedAt:"",source:"",biography:null,vision:null,gallery:null,i18n:null,analysis:[],suggestions:[]},LA="/data/content.json";async function UA(o){const t=await ku(LA,o0);return typeof t!="object"||t===null?o0:t}const Tl={visitor:"maphra-visitor",lang:"maphra-lang",favorites:"maphra-favorites"};function BM(){try{return window.localStorage}catch{return null}}function gg(o){const t=BM();if(t===null)return null;try{return t.getItem(o)}catch{return null}}function _g(o,t){const n=BM();if(n===null)return!1;try{return n.setItem(o,t),!0}catch{return!1}}function OA(o,t){const n=gg(o);if(n===null)return Fa({kind:"missing"});let a;try{a=JSON.parse(n)}catch{return Fa({kind:"parse"})}return t(a)?mg(a):Fa({kind:"shape"})}function PA(o,t,n){const a=OA(o,t);return a.ok?a.value:n}function IA(o,t){try{return _g(o,JSON.stringify(t))}catch{return!1}}function py(o){return typeof o=="object"&&o!==null&&!Array.isArray(o)}function FA(){try{if(typeof window.crypto.randomUUID=="function")return window.crypto.randomUUID()}catch{}return`v-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`}function Js(){const o=gg(Tl.visitor);if(o!==null&&o.length>0)return o;const t=FA();return _g(Tl.visitor,t),t}const zA={"nav.gallery":"Galeria","nav.bio":"Biografia","nav.reactions":"Reações","nav.analysis":"Análise","nav.blog":"Blog","nav.forum":"Fórum","nav.rankings":"Rankings","nav.compilations":"Compilações","nav.news":"Novidades / Updates","nav.account":"Conta","search.placeholder":"Buscar tudo ou #hashtag...","search.empty":"Nenhum conteúdo encontrado.","fav.on":"favorita agora","fav.off":"cliques","fav.toastOn":"Agora esta e a sua favorita.","fav.toastOff":"Voto transferido.","community.commentPlaceholder":"Escreva um comentário...","community.commentSend":"Comentar","community.ratingLabel":"Sua nota","community.loading":"Carregando...","community.offline":"Sem conexão com o servidor — votos salvos neste navegador.","common.retry":"Tentar de novo","common.error":"Algo deu errado."},BA={"nav.gallery":"Gallery","nav.bio":"Biography","nav.reactions":"Reactions","nav.analysis":"Analysis","nav.blog":"Blog","nav.forum":"Forum","nav.rankings":"Rankings","nav.compilations":"Compilations","nav.news":"Updates","nav.account":"Account","search.placeholder":"Search everything or #hashtag...","search.empty":"Nothing found.","fav.on":"your favorite now","fav.off":"clicks","fav.toastOn":"This is now your favorite.","fav.toastOff":"Vote moved.","community.commentPlaceholder":"Write a comment...","community.commentSend":"Comment","community.ratingLabel":"Your rating","community.loading":"Loading...","community.offline":"No server connection — votes saved in this browser.","common.retry":"Try again","common.error":"Something went wrong."},HA={pt:zA,en:BA};let vg=GA();function GA(){const o=gg(Tl.lang);return o==="pt"||o==="en"?o:document.documentElement.lang.startsWith("en")?"en":"pt"}function VA(){return vg}function l0(o){const n=HA[vg][o];return n===void 0?o:n}function kA(o){vg=o,_g(Tl.lang,o),document.documentElement.lang=o==="en"?"en":"pt-BR",HM()}function HM(o=document){for(const t of o.querySelectorAll("[data-i18n]")){const n=t.dataset.i18n;n!==void 0&&(t.textContent=l0(n))}for(const t of o.querySelectorAll("[data-i18n-placeholder]")){const n=t.dataset.i18nPlaceholder;n!==void 0&&t.setAttribute("placeholder",l0(n))}}const XA=["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];function Mm(o){return o<10?`0${o}`:String(o)}function xg(o){const t=Number.isFinite(o)?o:0,n=a=>a.toFixed(1).replace(".0","").replace(".",",");return t>=1e9?`${n(t/1e9)} bi`:t>=1e6?`${n(t/1e6)} mi`:t>=1e3?`${n(t/1e3)} mil`:String(t)}function GM(o){const t=Math.max(0,Math.floor(o));if(t===0)return"";const n=Math.floor(t/3600),a=Math.floor(t%3600/60),s=t%60;return n>0?`${n}:${Mm(a)}:${Mm(s)}`:`${a}:${Mm(s)}`}function qA(o){if(o==null||o.length===0)return"—";const t=new Date(o);if(Number.isNaN(t.getTime()))return"—";const n=XA[t.getMonth()]??"";return`${t.getDate()} de ${n} de ${t.getFullYear()}`}const WA={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function YA(o){return o==null?"":String(o).replace(/[&<>"']/g,t=>WA[t]??t)}function u0(o){return o.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}const Sg="187",jA=0,my=1,ZA=2,hd=1,KA=2,zu=3,io=0,xi=1,mr=2,xl=0,Xu=1,c0=2,gy=3,_y=4,QA=5,pl=100,JA=101,$A=102,tR=103,eR=104,nR=200,iR=201,aR=202,rR=203,VM=204,kM=205,sR=206,oR=207,lR=208,uR=209,cR=210,fR=211,dR=212,hR=213,pR=214,f0=0,d0=1,h0=2,Zu=3,p0=4,m0=5,g0=6,_0=7,XM=0,mR=1,gR=2,vr=0,qM=1,WM=2,YM=3,yg=4,jM=5,ZM=6,KM=7,QM=300,bl=301,Ku=302,Em=303,Tm=304,v0=1e3,_r=1001,x0=1002,Qn=1003,_R=1004,Hf=1005,vi=1006,bm=1007,ls=1008,aa=1009,JM=1010,$M=1011,Qu=1012,Mg=1013,ka=1014,Ba=1015,Xa=1016,Eg=1017,Tg=1018,Al=1020,tE=35902,eE=35899,nE=1021,iE=1022,Ha=1023,gs=1026,us=1027,aE=1028,bg=1029,ao=1030,Ag=1031,Rg=1033,pd=33776,md=33777,gd=33778,_d=33779,S0=35840,y0=35841,M0=35842,E0=35843,T0=36196,b0=37492,A0=37496,R0=37488,C0=37489,Td=37490,w0=37491,N0=37808,D0=37809,L0=37810,U0=37811,O0=37812,P0=37813,I0=37814,F0=37815,z0=37816,B0=37817,H0=37818,G0=37819,V0=37820,k0=37821,X0=36492,q0=36494,W0=36495,Y0=36283,j0=36284,bd=36285,Z0=36286,vR=3200,vy=0,xR=1,gr="",gi="srgb",Ad="srgb-linear",Rd="linear",tn="srgb",Am=7680,SR=519,yR=512,MR=513,ER=514,rE=515,TR=516,bR=517,sE=518,oE=519,AR=35044,xy="300 es",ya=2e3,Cd=2001;function RR(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Ju(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function CR(){const o=Ju("canvas");return o.style.display="block",o}const Sy={};function yy(...o){const t="THREE."+o.shift();console.log(t,...o)}function lE(o){const t=o[0];if(typeof t=="string"&&t.startsWith("TSL:")){const n=o[1];n&&n.isStackTrace?o[0]+=" "+n.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function he(...o){o=lE(o);const t="THREE."+o.shift();{const n=o[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...o)}}function ke(...o){o=lE(o);const t="THREE."+o.shift();{const n=o[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...o)}}function vd(...o){const t=o.join(" ");t in Sy||(Sy[t]=!0,he(...o))}function wR(o,t,n){return new Promise(function(a,s){function u(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:s();break;case o.TIMEOUT_EXPIRED:setTimeout(u,n);break;default:a()}}setTimeout(u,n)})}const NR={[f0]:f0,[h0]:g0,[p0]:p0,[Zu]:m0,[d0]:d0,[g0]:h0,[_0]:_0,[m0]:Zu};class so{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});const a=this._listeners;a[t]===void 0&&(a[t]=[]),a[t].indexOf(n)===-1&&a[t].push(n)}hasEventListener(t,n){const a=this._listeners;return a===void 0?!1:a[t]!==void 0&&a[t].indexOf(n)!==-1}removeEventListener(t,n){const a=this._listeners;if(a===void 0)return;const s=a[t];if(s!==void 0){const u=s.indexOf(n);u!==-1&&s.splice(u,1)}}dispatchEvent(t){const n=this._listeners;if(n===void 0)return;const a=n[t.type];if(a!==void 0){t.target=this;const s=a.slice(0);for(let u=0,c=s.length;u<c;u++)s[u].call(this,t);t.target=null}}}const ei=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Rm=Math.PI/180,K0=180/Math.PI;function fc(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(ei[o&255]+ei[o>>8&255]+ei[o>>16&255]+ei[o>>24&255]+"-"+ei[t&255]+ei[t>>8&255]+"-"+ei[t>>16&15|64]+ei[t>>24&255]+"-"+ei[n&63|128]+ei[n>>8&255]+"-"+ei[n>>16&255]+ei[n>>24&255]+ei[a&255]+ei[a>>8&255]+ei[a>>16&255]+ei[a>>24&255]).toLowerCase()}function ze(o,t,n){return Math.max(t,Math.min(n,o))}function DR(o,t){return(o%t+t)%t}function Cm(o,t,n){return(1-n)*o+n*t}function LR(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function Cg(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function UR(o,t){if(t.constructor===Float32Array)return o;const n=Cg(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/n,-1)}function OR(o,t){if(t.constructor===Float32Array)return o;const n=Cg(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*n)}class Ye{static{this.prototype.isVector2=!0}constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const n=this.x,a=this.y,s=t.elements;return this.x=s[0]*n+s[3]*a+s[6],this.y=s[1]*n+s[4]*a+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=ze(this.x,t.x,n.x),this.y=ze(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=ze(this.x,t,n),this.y=ze(this.y,t,n),this}clampLength(t,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(ze(a,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const a=this.dot(t)/n;return Math.acos(ze(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,a=this.y-t.y;return n*n+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,a){return this.x=t.x+(n.x-t.x)*a,this.y=t.y+(n.y-t.y)*a,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){const a=Math.cos(n),s=Math.sin(n),u=this.x-t.x,c=this.y-t.y;return this.x=u*a-c*s+t.x,this.y=u*s+c*a+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ol{constructor(t=0,n=0,a=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=a,this._w=s}static slerpFlat(t,n,a,s,u,c,d){let p=a[s+0],m=a[s+1],g=a[s+2],_=a[s+3],v=u[c+0],x=u[c+1],b=u[c+2],M=u[c+3];if(_!==M||p!==v||m!==x||g!==b){let S=p*v+m*x+g*b+_*M;S<0&&(v=-v,x=-x,b=-b,M=-M,S=-S);let E=1-d;if(S<.9995){const R=Math.acos(S),U=Math.sin(R);E=Math.sin(E*R)/U,d=Math.sin(d*R)/U,p=p*E+v*d,m=m*E+x*d,g=g*E+b*d,_=_*E+M*d}else{p=p*E+v*d,m=m*E+x*d,g=g*E+b*d,_=_*E+M*d;const R=1/Math.sqrt(p*p+m*m+g*g+_*_);p*=R,m*=R,g*=R,_*=R}}t[n]=p,t[n+1]=m,t[n+2]=g,t[n+3]=_}static multiplyQuaternionsFlat(t,n,a,s,u,c){const d=a[s],p=a[s+1],m=a[s+2],g=a[s+3],_=u[c],v=u[c+1],x=u[c+2],b=u[c+3];return t[n]=d*b+g*_+p*x-m*v,t[n+1]=p*b+g*v+m*_-d*x,t[n+2]=m*b+g*x+d*v-p*_,t[n+3]=g*b-d*_-p*v-m*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,a,s){return this._x=t,this._y=n,this._z=a,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){const a=t._x,s=t._y,u=t._z,c=t._order,d=Math.cos,p=Math.sin,m=d(a/2),g=d(s/2),_=d(u/2),v=p(a/2),x=p(s/2),b=p(u/2);switch(c){case"XYZ":this._x=v*g*_+m*x*b,this._y=m*x*_-v*g*b,this._z=m*g*b+v*x*_,this._w=m*g*_-v*x*b;break;case"YXZ":this._x=v*g*_+m*x*b,this._y=m*x*_-v*g*b,this._z=m*g*b-v*x*_,this._w=m*g*_+v*x*b;break;case"ZXY":this._x=v*g*_-m*x*b,this._y=m*x*_+v*g*b,this._z=m*g*b+v*x*_,this._w=m*g*_-v*x*b;break;case"ZYX":this._x=v*g*_-m*x*b,this._y=m*x*_+v*g*b,this._z=m*g*b-v*x*_,this._w=m*g*_+v*x*b;break;case"YZX":this._x=v*g*_+m*x*b,this._y=m*x*_+v*g*b,this._z=m*g*b-v*x*_,this._w=m*g*_-v*x*b;break;case"XZY":this._x=v*g*_-m*x*b,this._y=m*x*_-v*g*b,this._z=m*g*b+v*x*_,this._w=m*g*_+v*x*b;break;default:he("Quaternion: .setFromEuler() encountered an unknown order: "+c)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){const a=n/2,s=Math.sin(a);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(a),this._onChangeCallback(),this}setFromRotationMatrix(t){const n=t.elements,a=n[0],s=n[4],u=n[8],c=n[1],d=n[5],p=n[9],m=n[2],g=n[6],_=n[10],v=a+d+_;if(v>0){const x=.5/Math.sqrt(v+1);this._w=.25/x,this._x=(g-p)*x,this._y=(u-m)*x,this._z=(c-s)*x}else if(a>d&&a>_){const x=2*Math.sqrt(1+a-d-_);this._w=(g-p)/x,this._x=.25*x,this._y=(s+c)/x,this._z=(u+m)/x}else if(d>_){const x=2*Math.sqrt(1+d-a-_);this._w=(u-m)/x,this._x=(s+c)/x,this._y=.25*x,this._z=(p+g)/x}else{const x=2*Math.sqrt(1+_-a-d);this._w=(c-s)/x,this._x=(u+m)/x,this._y=(p+g)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let a=t.dot(n)+1;return a<1e-8?(a=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=a):(this._x=0,this._y=-t.z,this._z=t.y,this._w=a)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=a),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ze(this.dot(t),-1,1)))}rotateTowards(t,n){const a=this.angleTo(t);if(a===0)return this;const s=Math.min(1,n/a);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){const a=t._x,s=t._y,u=t._z,c=t._w,d=n._x,p=n._y,m=n._z,g=n._w;return this._x=a*g+c*d+s*m-u*p,this._y=s*g+c*p+u*d-a*m,this._z=u*g+c*m+a*p-s*d,this._w=c*g-a*d-s*p-u*m,this._onChangeCallback(),this}slerp(t,n){let a=t._x,s=t._y,u=t._z,c=t._w,d=this.dot(t);d<0&&(a=-a,s=-s,u=-u,c=-c,d=-d);let p=1-n;if(d<.9995){const m=Math.acos(d),g=Math.sin(m);p=Math.sin(p*m)/g,n=Math.sin(n*m)/g,this._x=this._x*p+a*n,this._y=this._y*p+s*n,this._z=this._z*p+u*n,this._w=this._w*p+c*n,this._onChangeCallback()}else this._x=this._x*p+a*n,this._y=this._y*p+s*n,this._z=this._z*p+u*n,this._w=this._w*p+c*n,this.normalize();return this}slerpQuaternions(t,n,a){return this.copy(t).slerp(n,a)}random(){const t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),a=Math.random(),s=Math.sqrt(1-a),u=Math.sqrt(a);return this.set(s*Math.sin(t),s*Math.cos(t),u*Math.sin(n),u*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class pt{static{this.prototype.isVector3=!0}constructor(t=0,n=0,a=0){this.x=t,this.y=n,this.z=a}set(t,n,a){return a===void 0&&(a=this.z),this.x=t,this.y=n,this.z=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(My.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(My.setFromAxisAngle(t,n))}applyMatrix3(t){const n=this.x,a=this.y,s=this.z,u=t.elements;return this.x=u[0]*n+u[3]*a+u[6]*s,this.y=u[1]*n+u[4]*a+u[7]*s,this.z=u[2]*n+u[5]*a+u[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const n=this.x,a=this.y,s=this.z,u=t.elements,c=1/(u[3]*n+u[7]*a+u[11]*s+u[15]);return this.x=(u[0]*n+u[4]*a+u[8]*s+u[12])*c,this.y=(u[1]*n+u[5]*a+u[9]*s+u[13])*c,this.z=(u[2]*n+u[6]*a+u[10]*s+u[14])*c,this}applyQuaternion(t){const n=this.x,a=this.y,s=this.z,u=t.x,c=t.y,d=t.z,p=t.w,m=2*(c*s-d*a),g=2*(d*n-u*s),_=2*(u*a-c*n);return this.x=n+p*m+c*_-d*g,this.y=a+p*g+d*m-u*_,this.z=s+p*_+u*g-c*m,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const n=this.x,a=this.y,s=this.z,u=t.elements;return this.x=u[0]*n+u[4]*a+u[8]*s,this.y=u[1]*n+u[5]*a+u[9]*s,this.z=u[2]*n+u[6]*a+u[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=ze(this.x,t.x,n.x),this.y=ze(this.y,t.y,n.y),this.z=ze(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=ze(this.x,t,n),this.y=ze(this.y,t,n),this.z=ze(this.z,t,n),this}clampLength(t,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(ze(a,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,a){return this.x=t.x+(n.x-t.x)*a,this.y=t.y+(n.y-t.y)*a,this.z=t.z+(n.z-t.z)*a,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){const a=t.x,s=t.y,u=t.z,c=n.x,d=n.y,p=n.z;return this.x=s*p-u*d,this.y=u*c-a*p,this.z=a*d-s*c,this}projectOnVector(t){const n=t.lengthSq();if(n===0)return this.set(0,0,0);const a=t.dot(this)/n;return this.copy(t).multiplyScalar(a)}projectOnPlane(t){return wm.copy(this).projectOnVector(t),this.sub(wm)}reflect(t){return this.sub(wm.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const a=this.dot(t)/n;return Math.acos(ze(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,a=this.y-t.y,s=this.z-t.z;return n*n+a*a+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,a){const s=Math.sin(n)*t;return this.x=s*Math.sin(a),this.y=Math.cos(n)*t,this.z=s*Math.cos(a),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,a){return this.x=t*Math.sin(n),this.y=a,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){const n=this.setFromMatrixColumn(t,0).length(),a=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=a,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,n=Math.random()*2-1,a=Math.sqrt(1-n*n);return this.x=a*Math.cos(t),this.y=n,this.z=a*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const wm=new pt,My=new Ol;class Se{static{this.prototype.isMatrix3=!0}constructor(t,n,a,s,u,c,d,p,m){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,a,s,u,c,d,p,m)}set(t,n,a,s,u,c,d,p,m){const g=this.elements;return g[0]=t,g[1]=s,g[2]=d,g[3]=n,g[4]=u,g[5]=p,g[6]=a,g[7]=c,g[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const n=this.elements,a=t.elements;return n[0]=a[0],n[1]=a[1],n[2]=a[2],n[3]=a[3],n[4]=a[4],n[5]=a[5],n[6]=a[6],n[7]=a[7],n[8]=a[8],this}extractBasis(t,n,a){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const a=t.elements,s=n.elements,u=this.elements,c=a[0],d=a[3],p=a[6],m=a[1],g=a[4],_=a[7],v=a[2],x=a[5],b=a[8],M=s[0],S=s[3],E=s[6],R=s[1],U=s[4],C=s[7],P=s[2],F=s[5],T=s[8];return u[0]=c*M+d*R+p*P,u[3]=c*S+d*U+p*F,u[6]=c*E+d*C+p*T,u[1]=m*M+g*R+_*P,u[4]=m*S+g*U+_*F,u[7]=m*E+g*C+_*T,u[2]=v*M+x*R+b*P,u[5]=v*S+x*U+b*F,u[8]=v*E+x*C+b*T,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){const t=this.elements,n=t[0],a=t[1],s=t[2],u=t[3],c=t[4],d=t[5],p=t[6],m=t[7],g=t[8];return n*c*g-n*d*m-a*u*g+a*d*p+s*u*m-s*c*p}invert(){const t=this.elements,n=t[0],a=t[1],s=t[2],u=t[3],c=t[4],d=t[5],p=t[6],m=t[7],g=t[8],_=g*c-d*m,v=d*p-g*u,x=m*u-c*p,b=n*_+a*v+s*x;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/b;return t[0]=_*M,t[1]=(s*m-g*a)*M,t[2]=(d*a-s*c)*M,t[3]=v*M,t[4]=(g*n-s*p)*M,t[5]=(s*u-d*n)*M,t[6]=x*M,t[7]=(a*p-m*n)*M,t[8]=(c*n-a*u)*M,this}transpose(){let t;const n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,a,s,u,c,d){const p=Math.cos(u),m=Math.sin(u);return this.set(a*p,a*m,-a*(p*c+m*d)+c+t,-s*m,s*p,-s*(-m*c+p*d)+d+n,0,0,1),this}scale(t,n){return vd("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nm.makeScale(t,n)),this}rotate(t){return vd("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nm.makeRotation(-t)),this}translate(t,n){return vd("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nm.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){const n=Math.cos(t),a=Math.sin(t);return this.set(n,-a,0,a,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){const n=this.elements,a=t.elements;for(let s=0;s<9;s++)if(n[s]!==a[s])return!1;return!0}fromArray(t,n=0){for(let a=0;a<9;a++)this.elements[a]=t[a+n];return this}toArray(t=[],n=0){const a=this.elements;return t[n]=a[0],t[n+1]=a[1],t[n+2]=a[2],t[n+3]=a[3],t[n+4]=a[4],t[n+5]=a[5],t[n+6]=a[6],t[n+7]=a[7],t[n+8]=a[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Nm=new Se,Ey=new Se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ty=new Se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function PR(){const o={enabled:!0,workingColorSpace:Ad,spaces:{},convert:function(s,u,c){return this.enabled===!1||u===c||!u||!c||(this.spaces[u].transfer===tn&&(s.r=xr(s.r),s.g=xr(s.g),s.b=xr(s.b)),this.spaces[u].primaries!==this.spaces[c].primaries&&(s.applyMatrix3(this.spaces[u].toXYZ),s.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===tn&&(s.r=Sl(s.r),s.g=Sl(s.g),s.b=Sl(s.b))),s},workingToColorSpace:function(s,u){return this.convert(s,this.workingColorSpace,u)},colorSpaceToWorking:function(s,u){return this.convert(s,u,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gr?Rd:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,u=this.workingColorSpace){return s.fromArray(this.spaces[u].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,u,c){return s.copy(this.spaces[c].fromXYZ).multiply(this.spaces[u].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],a=[.3127,.329];return o.define({[Ad]:{primaries:t,whitePoint:a,transfer:Rd,toXYZ:Ey,fromXYZ:Ty,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:gi},outputColorSpaceConfig:{drawingBufferColorSpace:gi}},[gi]:{primaries:t,whitePoint:a,transfer:tn,toXYZ:Ey,fromXYZ:Ty,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:gi}}}),o}const Fe=PR();function xr(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Sl(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let $o;class IR{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let a;if(t instanceof HTMLCanvasElement)a=t;else{$o===void 0&&($o=Ju("canvas")),$o.width=t.width,$o.height=t.height;const s=$o.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),a=$o}return a.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const n=Ju("canvas");n.width=t.width,n.height=t.height;const a=n.getContext("2d");a.drawImage(t,0,0,t.width,t.height);const s=a.getImageData(0,0,t.width,t.height),u=s.data;for(let c=0;c<u.length;c++)u[c]=xr(u[c]/255)*255;return a.putImageData(s,0,0),n}else if(t.data){const n=t.data.slice(0);for(let a=0;a<n.length;a++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[a]=Math.floor(xr(n[a]/255)*255):n[a]=xr(n[a]);return{data:n,width:t.width,height:t.height}}else return he("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let FR=0;class wg{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:FR++}),this.uuid=fc(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width||0,n.height||0,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const a={uuid:this.uuid,url:""},s=this.data;if(s!==null){let u;if(Array.isArray(s)){u=[];for(let c=0,d=s.length;c<d;c++)s[c].isDataTexture?u.push(Dm(s[c].image)):u.push(Dm(s[c]))}else u=Dm(s);a.url=u}return n||(t.images[this.uuid]=a),a}}function Dm(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?IR.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(he("Texture: Unable to serialize Texture."),{})}let zR=0;const Lm=new pt;class Jn extends so{constructor(t=Jn.DEFAULT_IMAGE,n=Jn.DEFAULT_MAPPING,a=_r,s=_r,u=vi,c=ls,d=Ha,p=aa,m=Jn.DEFAULT_ANISOTROPY,g=gr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zR++}),this.uuid=fc(),this.name="",this.source=new wg(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=a,this.wrapT=s,this.magFilter=u,this.minFilter=c,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=p,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lm).x}get height(){return this.source.getSize(Lm).y}get depth(){return this.source.getSize(Lm).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const n in t){const a=t[n];if(a===void 0){he(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){he(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&a&&s.isVector2&&a.isVector2||s&&a&&s.isVector3&&a.isVector3||s&&a&&s.isMatrix3&&a.isMatrix3?s.copy(a):this[n]=a}}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const a={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),n||(t.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==QM)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case v0:t.x=t.x-Math.floor(t.x);break;case _r:t.x=t.x<0?0:1;break;case x0:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case v0:t.y=t.y-Math.floor(t.y);break;case _r:t.y=t.y<0?0:1;break;case x0:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Jn.DEFAULT_IMAGE=null;Jn.DEFAULT_MAPPING=QM;Jn.DEFAULT_ANISOTROPY=1;class Ln{static{this.prototype.isVector4=!0}constructor(t=0,n=0,a=0,s=1){this.x=t,this.y=n,this.z=a,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,a,s){return this.x=t,this.y=n,this.z=a,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const n=this.x,a=this.y,s=this.z,u=this.w,c=t.elements;return this.x=c[0]*n+c[4]*a+c[8]*s+c[12]*u,this.y=c[1]*n+c[5]*a+c[9]*s+c[13]*u,this.z=c[2]*n+c[6]*a+c[10]*s+c[14]*u,this.w=c[3]*n+c[7]*a+c[11]*s+c[15]*u,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,a,s,u;const p=t.elements,m=p[0],g=p[4],_=p[8],v=p[1],x=p[5],b=p[9],M=p[2],S=p[6],E=p[10];if(Math.abs(g-v)<.01&&Math.abs(_-M)<.01&&Math.abs(b-S)<.01){if(Math.abs(g+v)<.1&&Math.abs(_+M)<.1&&Math.abs(b+S)<.1&&Math.abs(m+x+E-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const U=(m+1)/2,C=(x+1)/2,P=(E+1)/2,F=(g+v)/4,T=(_+M)/4,w=(b+S)/4;return U>C&&U>P?U<.01?(a=0,s=.707106781,u=.707106781):(a=Math.sqrt(U),s=F/a,u=T/a):C>P?C<.01?(a=.707106781,s=0,u=.707106781):(s=Math.sqrt(C),a=F/s,u=w/s):P<.01?(a=.707106781,s=.707106781,u=0):(u=Math.sqrt(P),a=T/u,s=w/u),this.set(a,s,u,n),this}let R=Math.sqrt((S-b)*(S-b)+(_-M)*(_-M)+(v-g)*(v-g));return Math.abs(R)<.001&&(R=1),this.x=(S-b)/R,this.y=(_-M)/R,this.z=(v-g)/R,this.w=Math.acos((m+x+E-1)/2),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=ze(this.x,t.x,n.x),this.y=ze(this.y,t.y,n.y),this.z=ze(this.z,t.z,n.z),this.w=ze(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=ze(this.x,t,n),this.y=ze(this.y,t,n),this.z=ze(this.z,t,n),this.w=ze(this.w,t,n),this}clampLength(t,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(ze(a,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,a){return this.x=t.x+(n.x-t.x)*a,this.y=t.y+(n.y-t.y)*a,this.z=t.z+(n.z-t.z)*a,this.w=t.w+(n.w-t.w)*a,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class BR extends so{constructor(t=1,n=1,a={}){super(),a=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},a),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=a.depth,this.scissor=new Ln(0,0,t,n),this.scissorTest=!1,this.viewport=new Ln(0,0,t,n),this.textures=[];const s=a.count;for(let u=0;u<s;u++)this.textures[u]=new Jn({width:t,height:n,depth:a.depth}),this.textures[u].isRenderTargetTexture=!0,this.textures[u].renderTarget=this;this._setTextureOptions(a),this.depthBuffer=a.depthBuffer,this.stencilBuffer=a.stencilBuffer,this.resolveColorBuffer=a.resolveColorBuffer,this.resolveDepthBuffer=a.resolveDepthBuffer,this.resolveStencilBuffer=a.resolveStencilBuffer,this.storeMultisampledColorBuffer=a.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=a.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=a.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=a.depthTexture,this.samples=a.samples,this.multiview=a.multiview,this.useArrayDepthTexture=a.useArrayDepthTexture}_setTextureOptions(t={}){const n={minFilter:vi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let a=0;a<this.textures.length;a++)this.textures[a].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,a=1){if(this.width!==t||this.height!==n||this.depth!==a){this.width=t,this.height=n,this.depth=a;for(let s=0,u=this.textures.length;s<u;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=a,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,a=t.textures.length;n<a;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const s=Object.assign({},t.textures[n].image);this.textures[n].source=new wg(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const n=t.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Va extends BR{constructor(t=1,n=1,a={}){super(t,n,a),this.isWebGLRenderTarget=!0}}class uE extends Jn{constructor(t=null,n=1,a=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:a,depth:s},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=_r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class HR extends Jn{constructor(t=null,n=1,a=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:a,depth:s},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=_r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class xn{static{this.prototype.isMatrix4=!0}constructor(t,n,a,s,u,c,d,p,m,g,_,v,x,b,M,S){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,a,s,u,c,d,p,m,g,_,v,x,b,M,S)}set(t,n,a,s,u,c,d,p,m,g,_,v,x,b,M,S){const E=this.elements;return E[0]=t,E[4]=n,E[8]=a,E[12]=s,E[1]=u,E[5]=c,E[9]=d,E[13]=p,E[2]=m,E[6]=g,E[10]=_,E[14]=v,E[3]=x,E[7]=b,E[11]=M,E[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xn().fromArray(this.elements)}copy(t){const n=this.elements,a=t.elements;return n[0]=a[0],n[1]=a[1],n[2]=a[2],n[3]=a[3],n[4]=a[4],n[5]=a[5],n[6]=a[6],n[7]=a[7],n[8]=a[8],n[9]=a[9],n[10]=a[10],n[11]=a[11],n[12]=a[12],n[13]=a[13],n[14]=a[14],n[15]=a[15],this}copyPosition(t){const n=this.elements,a=t.elements;return n[12]=a[12],n[13]=a[13],n[14]=a[14],this}setFromMatrix3(t){const n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,a){return this.determinantAffine()===0?(t.set(1,0,0),n.set(0,1,0),a.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this)}makeBasis(t,n,a){return this.set(t.x,n.x,a.x,0,t.y,n.y,a.y,0,t.z,n.z,a.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const n=this.elements,a=t.elements,s=1/tl.setFromMatrixColumn(t,0).length(),u=1/tl.setFromMatrixColumn(t,1).length(),c=1/tl.setFromMatrixColumn(t,2).length();return n[0]=a[0]*s,n[1]=a[1]*s,n[2]=a[2]*s,n[3]=0,n[4]=a[4]*u,n[5]=a[5]*u,n[6]=a[6]*u,n[7]=0,n[8]=a[8]*c,n[9]=a[9]*c,n[10]=a[10]*c,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){const n=this.elements,a=t.x,s=t.y,u=t.z,c=Math.cos(a),d=Math.sin(a),p=Math.cos(s),m=Math.sin(s),g=Math.cos(u),_=Math.sin(u);if(t.order==="XYZ"){const v=c*g,x=c*_,b=d*g,M=d*_;n[0]=p*g,n[4]=-p*_,n[8]=m,n[1]=x+b*m,n[5]=v-M*m,n[9]=-d*p,n[2]=M-v*m,n[6]=b+x*m,n[10]=c*p}else if(t.order==="YXZ"){const v=p*g,x=p*_,b=m*g,M=m*_;n[0]=v+M*d,n[4]=b*d-x,n[8]=c*m,n[1]=c*_,n[5]=c*g,n[9]=-d,n[2]=x*d-b,n[6]=M+v*d,n[10]=c*p}else if(t.order==="ZXY"){const v=p*g,x=p*_,b=m*g,M=m*_;n[0]=v-M*d,n[4]=-c*_,n[8]=b+x*d,n[1]=x+b*d,n[5]=c*g,n[9]=M-v*d,n[2]=-c*m,n[6]=d,n[10]=c*p}else if(t.order==="ZYX"){const v=c*g,x=c*_,b=d*g,M=d*_;n[0]=p*g,n[4]=b*m-x,n[8]=v*m+M,n[1]=p*_,n[5]=M*m+v,n[9]=x*m-b,n[2]=-m,n[6]=d*p,n[10]=c*p}else if(t.order==="YZX"){const v=c*p,x=c*m,b=d*p,M=d*m;n[0]=p*g,n[4]=M-v*_,n[8]=b*_+x,n[1]=_,n[5]=c*g,n[9]=-d*g,n[2]=-m*g,n[6]=x*_+b,n[10]=v-M*_}else if(t.order==="XZY"){const v=c*p,x=c*m,b=d*p,M=d*m;n[0]=p*g,n[4]=-_,n[8]=m*g,n[1]=v*_+M,n[5]=c*g,n[9]=x*_-b,n[2]=b*_-x,n[6]=d*g,n[10]=M*_+v}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(GR,t,VR)}lookAt(t,n,a){const s=this.elements;return Pi.subVectors(t,n),Pi.lengthSq()===0&&(Pi.z=1),Pi.normalize(),ns.crossVectors(a,Pi),ns.lengthSq()===0&&(Math.abs(a.z)===1?Pi.x+=1e-4:Pi.z+=1e-4,Pi.normalize(),ns.crossVectors(a,Pi)),ns.normalize(),Gf.crossVectors(Pi,ns),s[0]=ns.x,s[4]=Gf.x,s[8]=Pi.x,s[1]=ns.y,s[5]=Gf.y,s[9]=Pi.y,s[2]=ns.z,s[6]=Gf.z,s[10]=Pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const a=t.elements,s=n.elements,u=this.elements,c=a[0],d=a[4],p=a[8],m=a[12],g=a[1],_=a[5],v=a[9],x=a[13],b=a[2],M=a[6],S=a[10],E=a[14],R=a[3],U=a[7],C=a[11],P=a[15],F=s[0],T=s[4],w=s[8],z=s[12],B=s[1],q=s[5],Q=s[9],at=s[13],G=s[2],$=s[6],V=s[10],k=s[14],st=s[3],nt=s[7],ut=s[11],yt=s[15];return u[0]=c*F+d*B+p*G+m*st,u[4]=c*T+d*q+p*$+m*nt,u[8]=c*w+d*Q+p*V+m*ut,u[12]=c*z+d*at+p*k+m*yt,u[1]=g*F+_*B+v*G+x*st,u[5]=g*T+_*q+v*$+x*nt,u[9]=g*w+_*Q+v*V+x*ut,u[13]=g*z+_*at+v*k+x*yt,u[2]=b*F+M*B+S*G+E*st,u[6]=b*T+M*q+S*$+E*nt,u[10]=b*w+M*Q+S*V+E*ut,u[14]=b*z+M*at+S*k+E*yt,u[3]=R*F+U*B+C*G+P*st,u[7]=R*T+U*q+C*$+P*nt,u[11]=R*w+U*Q+C*V+P*ut,u[15]=R*z+U*at+C*k+P*yt,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){const t=this.elements,n=t[0],a=t[4],s=t[8],u=t[12],c=t[1],d=t[5],p=t[9],m=t[13],g=t[2],_=t[6],v=t[10],x=t[14],b=t[3],M=t[7],S=t[11],E=t[15],R=p*x-m*v,U=d*x-m*_,C=d*v-p*_,P=c*x-m*g,F=c*v-p*g,T=c*_-d*g;return n*(M*R-S*U+E*C)-a*(b*R-S*P+E*F)+s*(b*U-M*P+E*T)-u*(b*C-M*F+S*T)}determinantAffine(){const t=this.elements,n=t[0],a=t[4],s=t[8],u=t[1],c=t[5],d=t[9],p=t[2],m=t[6],g=t[10];return n*(c*g-d*m)-a*(u*g-d*p)+s*(u*m-c*p)}transpose(){const t=this.elements;let n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,a){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=a),this}invert(){const t=this.elements,n=t[0],a=t[1],s=t[2],u=t[3],c=t[4],d=t[5],p=t[6],m=t[7],g=t[8],_=t[9],v=t[10],x=t[11],b=t[12],M=t[13],S=t[14],E=t[15],R=n*d-a*c,U=n*p-s*c,C=n*m-u*c,P=a*p-s*d,F=a*m-u*d,T=s*m-u*p,w=g*M-_*b,z=g*S-v*b,B=g*E-x*b,q=_*S-v*M,Q=_*E-x*M,at=v*E-x*S,G=R*at-U*Q+C*q+P*B-F*z+T*w;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const $=1/G;return t[0]=(d*at-p*Q+m*q)*$,t[1]=(s*Q-a*at-u*q)*$,t[2]=(M*T-S*F+E*P)*$,t[3]=(v*F-_*T-x*P)*$,t[4]=(p*B-c*at-m*z)*$,t[5]=(n*at-s*B+u*z)*$,t[6]=(S*C-b*T-E*U)*$,t[7]=(g*T-v*C+x*U)*$,t[8]=(c*Q-d*B+m*w)*$,t[9]=(a*B-n*Q-u*w)*$,t[10]=(b*F-M*C+E*R)*$,t[11]=(_*C-g*F-x*R)*$,t[12]=(d*z-c*q-p*w)*$,t[13]=(n*q-a*z+s*w)*$,t[14]=(M*U-b*P-S*R)*$,t[15]=(g*P-_*U+v*R)*$,this}scale(t){const n=this.elements,a=t.x,s=t.y,u=t.z;return n[0]*=a,n[4]*=s,n[8]*=u,n[1]*=a,n[5]*=s,n[9]*=u,n[2]*=a,n[6]*=s,n[10]*=u,n[3]*=a,n[7]*=s,n[11]*=u,this}getMaxScaleOnAxis(){const t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],a=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,a,s))}makeTranslation(t,n,a){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,a,0,0,0,1),this}makeRotationX(t){const n=Math.cos(t),a=Math.sin(t);return this.set(1,0,0,0,0,n,-a,0,0,a,n,0,0,0,0,1),this}makeRotationY(t){const n=Math.cos(t),a=Math.sin(t);return this.set(n,0,a,0,0,1,0,0,-a,0,n,0,0,0,0,1),this}makeRotationZ(t){const n=Math.cos(t),a=Math.sin(t);return this.set(n,-a,0,0,a,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){const a=Math.cos(n),s=Math.sin(n),u=1-a,c=t.x,d=t.y,p=t.z,m=u*c,g=u*d;return this.set(m*c+a,m*d-s*p,m*p+s*d,0,m*d+s*p,g*d+a,g*p-s*c,0,m*p-s*d,g*p+s*c,u*p*p+a,0,0,0,0,1),this}makeScale(t,n,a){return this.set(t,0,0,0,0,n,0,0,0,0,a,0,0,0,0,1),this}makeShear(t,n,a,s,u,c){return this.set(1,a,u,0,t,1,c,0,n,s,1,0,0,0,0,1),this}compose(t,n,a){const s=this.elements,u=n._x,c=n._y,d=n._z,p=n._w,m=u+u,g=c+c,_=d+d,v=u*m,x=u*g,b=u*_,M=c*g,S=c*_,E=d*_,R=p*m,U=p*g,C=p*_,P=a.x,F=a.y,T=a.z;return s[0]=(1-(M+E))*P,s[1]=(x+C)*P,s[2]=(b-U)*P,s[3]=0,s[4]=(x-C)*F,s[5]=(1-(v+E))*F,s[6]=(S+R)*F,s[7]=0,s[8]=(b+U)*T,s[9]=(S-R)*T,s[10]=(1-(v+M))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,a){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const u=this.determinantAffine();if(u===0)return a.set(1,1,1),n.identity(),this;let c=tl.set(s[0],s[1],s[2]).length();const d=tl.set(s[4],s[5],s[6]).length(),p=tl.set(s[8],s[9],s[10]).length();u<0&&(c=-c),ma.copy(this);const m=1/c,g=1/d,_=1/p;return ma.elements[0]*=m,ma.elements[1]*=m,ma.elements[2]*=m,ma.elements[4]*=g,ma.elements[5]*=g,ma.elements[6]*=g,ma.elements[8]*=_,ma.elements[9]*=_,ma.elements[10]*=_,n.setFromRotationMatrix(ma),a.x=c,a.y=d,a.z=p,this}makePerspective(t,n,a,s,u,c,d=ya,p=!1){const m=this.elements,g=2*u/(n-t),_=2*u/(a-s),v=(n+t)/(n-t),x=(a+s)/(a-s);let b,M;if(p)b=u/(c-u),M=c*u/(c-u);else if(d===ya)b=-(c+u)/(c-u),M=-2*c*u/(c-u);else if(d===Cd)b=-c/(c-u),M=-c*u/(c-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=g,m[4]=0,m[8]=v,m[12]=0,m[1]=0,m[5]=_,m[9]=x,m[13]=0,m[2]=0,m[6]=0,m[10]=b,m[14]=M,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(t,n,a,s,u,c,d=ya,p=!1){const m=this.elements,g=2/(n-t),_=2/(a-s),v=-(n+t)/(n-t),x=-(a+s)/(a-s);let b,M;if(p)b=1/(c-u),M=c/(c-u);else if(d===ya)b=-2/(c-u),M=-(c+u)/(c-u);else if(d===Cd)b=-1/(c-u),M=-u/(c-u);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=g,m[4]=0,m[8]=0,m[12]=v,m[1]=0,m[5]=_,m[9]=0,m[13]=x,m[2]=0,m[6]=0,m[10]=b,m[14]=M,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(t){const n=this.elements,a=t.elements;for(let s=0;s<16;s++)if(n[s]!==a[s])return!1;return!0}fromArray(t,n=0){for(let a=0;a<16;a++)this.elements[a]=t[a+n];return this}toArray(t=[],n=0){const a=this.elements;return t[n]=a[0],t[n+1]=a[1],t[n+2]=a[2],t[n+3]=a[3],t[n+4]=a[4],t[n+5]=a[5],t[n+6]=a[6],t[n+7]=a[7],t[n+8]=a[8],t[n+9]=a[9],t[n+10]=a[10],t[n+11]=a[11],t[n+12]=a[12],t[n+13]=a[13],t[n+14]=a[14],t[n+15]=a[15],t}}const tl=new pt,ma=new xn,GR=new pt(0,0,0),VR=new pt(1,1,1),ns=new pt,Gf=new pt,Pi=new pt,by=new xn,Ay=new Ol;class ro{constructor(t=0,n=0,a=0,s=ro.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=a,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,a,s=this._order){return this._x=t,this._y=n,this._z=a,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,a=!0){const s=t.elements,u=s[0],c=s[4],d=s[8],p=s[1],m=s[5],g=s[9],_=s[2],v=s[6],x=s[10];switch(n){case"XYZ":this._y=Math.asin(ze(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-g,x),this._z=Math.atan2(-c,u)):(this._x=Math.atan2(v,m),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(d,x),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-_,u),this._z=0);break;case"ZXY":this._x=Math.asin(ze(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-_,x),this._z=Math.atan2(-c,m)):(this._y=0,this._z=Math.atan2(p,u));break;case"ZYX":this._y=Math.asin(-ze(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(v,x),this._z=Math.atan2(p,u)):(this._x=0,this._z=Math.atan2(-c,m));break;case"YZX":this._z=Math.asin(ze(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-g,m),this._y=Math.atan2(-_,u)):(this._x=0,this._y=Math.atan2(d,x));break;case"XZY":this._z=Math.asin(-ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(v,m),this._y=Math.atan2(d,u)):(this._x=Math.atan2(-g,x),this._y=0);break;default:he("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,a===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,a){return by.makeRotationFromQuaternion(t),this.setFromRotationMatrix(by,n,a)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Ay.setFromEuler(this),this.setFromQuaternion(Ay,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ro.DEFAULT_ORDER="XYZ";class Ng{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let kR=0;const Ry=new pt,el=new Ol,or=new xn,Vf=new pt,Lu=new pt,XR=new pt,qR=new Ol,Cy=new pt(1,0,0),wy=new pt(0,1,0),Ny=new pt(0,0,1),Dy={type:"added"},WR={type:"removed"},nl={type:"childadded",child:null},Um={type:"childremoved",child:null};class Si extends so{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kR++}),this.uuid=fc(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Si.DEFAULT_UP.clone();const t=new pt,n=new ro,a=new Ol,s=new pt(1,1,1);function u(){a.setFromEuler(n,!1)}function c(){n.setFromQuaternion(a,void 0,!1)}n._onChange(u),a._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xn},normalMatrix:{value:new Se}}),this.matrix=new xn,this.matrixWorld=new xn,this.matrixAutoUpdate=Si.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Si.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ng,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return el.setFromAxisAngle(t,n),this.quaternion.multiply(el),this}rotateOnWorldAxis(t,n){return el.setFromAxisAngle(t,n),this.quaternion.premultiply(el),this}rotateX(t){return this.rotateOnAxis(Cy,t)}rotateY(t){return this.rotateOnAxis(wy,t)}rotateZ(t){return this.rotateOnAxis(Ny,t)}translateOnAxis(t,n){return Ry.copy(t).applyQuaternion(this.quaternion),this.position.add(Ry.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(Cy,t)}translateY(t){return this.translateOnAxis(wy,t)}translateZ(t){return this.translateOnAxis(Ny,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(or.copy(this.matrixWorld).invert())}lookAt(t,n,a){t.isVector3?Vf.copy(t):Vf.set(t,n,a);const s=this.parent;this.updateWorldMatrix(!0,!1),Lu.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?or.lookAt(Lu,Vf,this.up):or.lookAt(Vf,Lu,this.up),this.quaternion.setFromRotationMatrix(or),s&&(or.extractRotation(s.matrixWorld),el.setFromRotationMatrix(or),this.quaternion.premultiply(el.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(ke("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Dy),nl.child=t,this.dispatchEvent(nl),nl.child=null):ke("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}const n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(WR),Um.child=t,this.dispatchEvent(Um),Um.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),or.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),or.multiply(t.parent.matrixWorld)),t.applyMatrix4(or),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Dy),nl.child=t,this.dispatchEvent(nl),nl.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let a=0,s=this.children.length;a<s;a++){const c=this.children[a].getObjectByProperty(t,n);if(c!==void 0)return c}}getObjectsByProperty(t,n,a=[]){this[t]===n&&a.push(this);const s=this.children;for(let u=0,c=s.length;u<c;u++)s[u].getObjectsByProperty(t,n,a);return a}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lu,t,XR),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lu,qR,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const n=this.children;for(let a=0,s=n.length;a<s;a++)n[a].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const n=this.children;for(let a=0,s=n.length;a<s;a++)n[a].traverseVisible(t)}traverseAncestors(t){const n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const n=t.x,a=t.y,s=t.z,u=this.matrix.elements;u[12]+=n-u[0]*n-u[4]*a-u[8]*s,u[13]+=a-u[1]*n-u[5]*a-u[9]*s,u[14]+=s-u[2]*n-u[6]*a-u[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const n=this.children;for(let a=0,s=n.length;a<s;a++)n[a].updateMatrixWorld(t)}updateWorldMatrix(t,n,a=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||a)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,a=!0),n===!0){const u=this.children;for(let c=0,d=u.length;c<d;c++)u[c].updateWorldMatrix(!1,!0,a)}}toJSON(t){const n=t===void 0||typeof t=="string",a={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(d=>({...d})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function u(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(t)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=u(t.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let m=0,g=p.length;m<g;m++){const _=p[m];u(t.shapes,_)}else u(t.shapes,p)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,m=this.material.length;p<m;p++)d.push(u(t.materials,this.material[p]));s.material=d}else s.material=u(t.materials,this.material);if(this.children.length>0){s.children=[];for(let d=0;d<this.children.length;d++)s.children.push(this.children[d].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];s.animations.push(u(t.animations,p))}}if(n){const d=c(t.geometries),p=c(t.materials),m=c(t.textures),g=c(t.images),_=c(t.shapes),v=c(t.skeletons),x=c(t.animations),b=c(t.nodes);d.length>0&&(a.geometries=d),p.length>0&&(a.materials=p),m.length>0&&(a.textures=m),g.length>0&&(a.images=g),_.length>0&&(a.shapes=_),v.length>0&&(a.skeletons=v),x.length>0&&(a.animations=x),b.length>0&&(a.nodes=b)}return a.object=s,a;function c(d){const p=[];for(const m in d){const g=d[m];delete g.metadata,p.push(g)}return p}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let a=0;a<t.children.length;a++){const s=t.children[a];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Si.DEFAULT_UP=new pt(0,1,0);Si.DEFAULT_MATRIX_AUTO_UPDATE=!0;Si.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class gl extends Si{constructor(){super(),this.isGroup=!0,this.type="Group"}}const YR={type:"move"};class Om{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new pt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new pt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new pt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new pt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const n=this._hand;if(n)for(const a of t.hand.values())this._getHandJoint(n,a)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,a){let s=null,u=null,c=null;const d=this._targetRay,p=this._grip,m=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(m&&t.hand){c=!0;for(const M of t.hand.values()){const S=n.getJointPose(M,a),E=this._getHandJoint(m,M);S!==null&&(E.matrix.fromArray(S.transform.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale),E.matrixWorldNeedsUpdate=!0,E.jointRadius=S.radius),E.visible=S!==null}const g=m.joints["index-finger-tip"],_=m.joints["thumb-tip"],v=g.position.distanceTo(_.position),x=.02,b=.005;m.inputState.pinching&&v>x+b?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!m.inputState.pinching&&v<=x-b&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else p!==null&&t.gripSpace&&(u=n.getPose(t.gripSpace,a),u!==null&&(p.matrix.fromArray(u.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,u.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(u.linearVelocity)):p.hasLinearVelocity=!1,u.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(u.angularVelocity)):p.hasAngularVelocity=!1,p.eventsEnabled&&p.dispatchEvent({type:"gripUpdated",data:t,target:this})));d!==null&&(s=n.getPose(t.targetRaySpace,a),s===null&&u!==null&&(s=u),s!==null&&(d.matrix.fromArray(s.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,s.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(s.linearVelocity)):d.hasLinearVelocity=!1,s.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(s.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(YR)))}return d!==null&&(d.visible=s!==null),p!==null&&(p.visible=u!==null),m!==null&&(m.visible=c!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){const a=new gl;a.matrixAutoUpdate=!1,a.visible=!1,t.joints[n.jointName]=a,t.add(a)}return t.joints[n.jointName]}}const cE={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},kf={h:0,s:0,l:0};function Pm(o,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?o+(t-o)*6*n:n<1/2?t:n<2/3?o+(t-o)*6*(2/3-n):o}class Be{constructor(t,n,a){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,a)}set(t,n,a){if(n===void 0&&a===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,a);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=gi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Fe.colorSpaceToWorking(this,n),this}setRGB(t,n,a,s=Fe.workingColorSpace){return this.r=t,this.g=n,this.b=a,Fe.colorSpaceToWorking(this,s),this}setHSL(t,n,a,s=Fe.workingColorSpace){if(t=DR(t,1),n=ze(n,0,1),a=ze(a,0,1),n===0)this.r=this.g=this.b=a;else{const u=a<=.5?a*(1+n):a+n-a*n,c=2*a-u;this.r=Pm(c,u,t+1/3),this.g=Pm(c,u,t),this.b=Pm(c,u,t-1/3)}return Fe.colorSpaceToWorking(this,s),this}setStyle(t,n=gi){function a(u){u!==void 0&&parseFloat(u)<1&&he("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let u;const c=s[1],d=s[2];switch(c){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return a(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,n);if(u=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return a(u[4]),this.setRGB(Math.min(100,parseFloat(u[1]))/100,Math.min(100,parseFloat(u[2]))/100,Math.min(100,parseFloat(u[3]))/100,n);break;case"hsl":case"hsla":if(u=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return a(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,n);break;default:he("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const u=s[1],c=u.length;if(c===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,n);if(c===6)return this.setHex(parseInt(u,16),n);he("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=gi){const a=cE[t.toLowerCase()];return a!==void 0?this.setHex(a,n):he("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xr(t.r),this.g=xr(t.g),this.b=xr(t.b),this}copyLinearToSRGB(t){return this.r=Sl(t.r),this.g=Sl(t.g),this.b=Sl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=gi){return Fe.workingToColorSpace(ni.copy(this),t),Math.round(ze(ni.r*255,0,255))*65536+Math.round(ze(ni.g*255,0,255))*256+Math.round(ze(ni.b*255,0,255))}getHexString(t=gi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=Fe.workingColorSpace){Fe.workingToColorSpace(ni.copy(this),n);const a=ni.r,s=ni.g,u=ni.b,c=Math.max(a,s,u),d=Math.min(a,s,u);let p,m;const g=(d+c)/2;if(d===c)p=0,m=0;else{const _=c-d;switch(m=g<=.5?_/(c+d):_/(2-c-d),c){case a:p=(s-u)/_+(s<u?6:0);break;case s:p=(u-a)/_+2;break;case u:p=(a-s)/_+4;break}p/=6}return t.h=p,t.s=m,t.l=g,t}getRGB(t,n=Fe.workingColorSpace){return Fe.workingToColorSpace(ni.copy(this),n),t.r=ni.r,t.g=ni.g,t.b=ni.b,t}getStyle(t=gi){Fe.workingToColorSpace(ni.copy(this),t);const n=ni.r,a=ni.g,s=ni.b;return t!==gi?`color(${t} ${n.toFixed(3)} ${a.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(a*255)},${Math.round(s*255)})`}offsetHSL(t,n,a){return this.getHSL(is),this.setHSL(is.h+t,is.s+n,is.l+a)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,a){return this.r=t.r+(n.r-t.r)*a,this.g=t.g+(n.g-t.g)*a,this.b=t.b+(n.b-t.b)*a,this}lerpHSL(t,n){this.getHSL(is),t.getHSL(kf);const a=Cm(is.h,kf.h,n),s=Cm(is.s,kf.s,n),u=Cm(is.l,kf.l,n);return this.setHSL(a,s,u),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const n=this.r,a=this.g,s=this.b,u=t.elements;return this.r=u[0]*n+u[3]*a+u[6]*s,this.g=u[1]*n+u[4]*a+u[7]*s,this.b=u[2]*n+u[5]*a+u[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ni=new Be;Be.NAMES=cE;class Dg{constructor(t,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new Be(t),this.density=n}clone(){return new Dg(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class fE extends Si{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ro,this.environmentIntensity=1,this.environmentRotation=new ro,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const ga=new pt,lr=new pt,Im=new pt,ur=new pt,il=new pt,al=new pt,Ly=new pt,Fm=new pt,zm=new pt,Bm=new pt,Hm=new Ln,Gm=new Ln,Vm=new Ln;class Sa{constructor(t=new pt,n=new pt,a=new pt){this.a=t,this.b=n,this.c=a}static getNormal(t,n,a,s){s.subVectors(a,n),ga.subVectors(t,n),s.cross(ga);const u=s.lengthSq();return u>0?s.multiplyScalar(1/Math.sqrt(u)):s.set(0,0,0)}static getBarycoord(t,n,a,s,u){ga.subVectors(s,n),lr.subVectors(a,n),Im.subVectors(t,n);const c=ga.dot(ga),d=ga.dot(lr),p=ga.dot(Im),m=lr.dot(lr),g=lr.dot(Im),_=c*m-d*d;if(_===0)return u.set(0,0,0),null;const v=1/_,x=(m*p-d*g)*v,b=(c*g-d*p)*v;return u.set(1-x-b,b,x)}static containsPoint(t,n,a,s){return this.getBarycoord(t,n,a,s,ur)===null?!1:ur.x>=0&&ur.y>=0&&ur.x+ur.y<=1}static getInterpolation(t,n,a,s,u,c,d,p){return this.getBarycoord(t,n,a,s,ur)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(u,ur.x),p.addScaledVector(c,ur.y),p.addScaledVector(d,ur.z),p)}static getInterpolatedAttribute(t,n,a,s,u,c){return Hm.setScalar(0),Gm.setScalar(0),Vm.setScalar(0),Hm.fromBufferAttribute(t,n),Gm.fromBufferAttribute(t,a),Vm.fromBufferAttribute(t,s),c.setScalar(0),c.addScaledVector(Hm,u.x),c.addScaledVector(Gm,u.y),c.addScaledVector(Vm,u.z),c}static isFrontFacing(t,n,a,s){return ga.subVectors(a,n),lr.subVectors(t,n),ga.cross(lr).dot(s)<0}set(t,n,a){return this.a.copy(t),this.b.copy(n),this.c.copy(a),this}setFromPointsAndIndices(t,n,a,s){return this.a.copy(t[n]),this.b.copy(t[a]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,a,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,a),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ga.subVectors(this.c,this.b),lr.subVectors(this.a,this.b),ga.cross(lr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Sa.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return Sa.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,a,s,u){return Sa.getInterpolation(t,this.a,this.b,this.c,n,a,s,u)}containsPoint(t){return Sa.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Sa.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){const a=this.a,s=this.b,u=this.c;let c,d;il.subVectors(s,a),al.subVectors(u,a),Fm.subVectors(t,a);const p=il.dot(Fm),m=al.dot(Fm);if(p<=0&&m<=0)return n.copy(a);zm.subVectors(t,s);const g=il.dot(zm),_=al.dot(zm);if(g>=0&&_<=g)return n.copy(s);const v=p*_-g*m;if(v<=0&&p>=0&&g<=0&&p-g>0)return c=p/(p-g),n.copy(a).addScaledVector(il,c);Bm.subVectors(t,u);const x=il.dot(Bm),b=al.dot(Bm);if(b>=0&&x<=b)return n.copy(u);const M=x*m-p*b;if(M<=0&&m>=0&&b<=0)return d=m/(m-b),n.copy(a).addScaledVector(al,d);const S=g*b-x*_;if(S<=0&&_-g>=0&&x-b>=0)return Ly.subVectors(u,s),d=(_-g)/(_-g+(x-b)),n.copy(s).addScaledVector(Ly,d);const E=1/(S+M+v);return c=M*E,d=v*E,n.copy(a).addScaledVector(il,c).addScaledVector(al,d)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class dc{constructor(t=new pt(1/0,1/0,1/0),n=new pt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,a=t.length;n<a;n+=3)this.expandByPoint(_a.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,a=t.count;n<a;n++)this.expandByPoint(_a.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,a=t.length;n<a;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){const a=_a.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(a),this.max.copy(t).add(a),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);const a=t.geometry;if(a!==void 0){const u=a.getAttribute("position");if(n===!0&&u!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let c=0,d=u.count;c<d;c++)t.isMesh===!0?t.getVertexPosition(c,_a):_a.fromBufferAttribute(u,c),_a.applyMatrix4(t.matrixWorld),this.expandByPoint(_a);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xf.copy(t.boundingBox)):(a.boundingBox===null&&a.computeBoundingBox(),Xf.copy(a.boundingBox)),Xf.applyMatrix4(t.matrixWorld),this.union(Xf)}const s=t.children;for(let u=0,c=s.length;u<c;u++)this.expandByObject(s[u],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_a),_a.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,a;return t.normal.x>0?(n=t.normal.x*this.min.x,a=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,a=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,a+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,a+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,a+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,a+=t.normal.z*this.min.z),n<=-t.constant&&a>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Uu),qf.subVectors(this.max,Uu),rl.subVectors(t.a,Uu),sl.subVectors(t.b,Uu),ol.subVectors(t.c,Uu),as.subVectors(sl,rl),rs.subVectors(ol,sl),ks.subVectors(rl,ol);let n=[0,-as.z,as.y,0,-rs.z,rs.y,0,-ks.z,ks.y,as.z,0,-as.x,rs.z,0,-rs.x,ks.z,0,-ks.x,-as.y,as.x,0,-rs.y,rs.x,0,-ks.y,ks.x,0];return!km(n,rl,sl,ol,qf)||(n=[1,0,0,0,1,0,0,0,1],!km(n,rl,sl,ol,qf))?!1:(Wf.crossVectors(as,rs),n=[Wf.x,Wf.y,Wf.z],km(n,rl,sl,ol,qf))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_a).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_a).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(cr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),cr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),cr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),cr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),cr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),cr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),cr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),cr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(cr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const cr=[new pt,new pt,new pt,new pt,new pt,new pt,new pt,new pt],_a=new pt,Xf=new dc,rl=new pt,sl=new pt,ol=new pt,as=new pt,rs=new pt,ks=new pt,Uu=new pt,qf=new pt,Wf=new pt,Xs=new pt;function km(o,t,n,a,s){for(let u=0,c=o.length-3;u<=c;u+=3){Xs.fromArray(o,u);const d=s.x*Math.abs(Xs.x)+s.y*Math.abs(Xs.y)+s.z*Math.abs(Xs.z),p=t.dot(Xs),m=n.dot(Xs),g=a.dot(Xs);if(Math.max(-Math.max(p,m,g),Math.min(p,m,g))>d)return!1}return!0}const Nn=new pt,Yf=new Ye;let jR=0;class Sr extends so{constructor(t,n,a=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jR++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=a,this.usage=AR,this.updateRanges=[],this.gpuType=Ba,this.version=0,this._normalizationScale=t!==void 0?Cg(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,n,a){t*=this.itemSize,a*=n.itemSize;for(let s=0,u=this.itemSize;s<u;s++)this.array[t+s]=n.array[a+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,a=this.count;n<a;n++)Yf.fromBufferAttribute(this,n),Yf.applyMatrix3(t),this.setXY(n,Yf.x,Yf.y);else if(this.itemSize===3)for(let n=0,a=this.count;n<a;n++)Nn.fromBufferAttribute(this,n),Nn.applyMatrix3(t),this.setXYZ(n,Nn.x,Nn.y,Nn.z);return this}applyMatrix4(t){for(let n=0,a=this.count;n<a;n++)Nn.fromBufferAttribute(this,n),Nn.applyMatrix4(t),this.setXYZ(n,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(t){for(let n=0,a=this.count;n<a;n++)Nn.fromBufferAttribute(this,n),Nn.applyNormalMatrix(t),this.setXYZ(n,Nn.x,Nn.y,Nn.z);return this}transformDirection(t){for(let n=0,a=this.count;n<a;n++)Nn.fromBufferAttribute(this,n),Nn.transformDirection(t),this.setXYZ(n,Nn.x,Nn.y,Nn.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let a=this.array[t*this.itemSize+n];return this.normalized&&(a=this._denormalize(a)),a}setComponent(t,n,a){return this.normalized&&(a=this._normalize(a)),this.array[t*this.itemSize+n]=a,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,a){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),a=this._normalize(a)),this.array[t+0]=n,this.array[t+1]=a,this}setXYZ(t,n,a,s){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),a=this._normalize(a),s=this._normalize(s)),this.array[t+0]=n,this.array[t+1]=a,this.array[t+2]=s,this}setXYZW(t,n,a,s,u){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),a=this._normalize(a),s=this._normalize(s),u=this._normalize(u)),this.array[t+0]=n,this.array[t+1]=a,this.array[t+2]=s,this.array[t+3]=u,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const n=this._normalizationScale;return n!==void 0?Math.max(t/n,-1):UR(t,this.array)}_normalize(t){const n=this._normalizationScale;return n!==void 0?Math.round(t*n):OR(t,this.array)}}class dE extends Sr{constructor(t,n,a){super(new Uint16Array(t),n,a)}}class hE extends Sr{constructor(t,n,a){super(new Uint32Array(t),n,a)}}class yr extends Sr{constructor(t,n,a){super(new Float32Array(t),n,a)}}const ZR=new dc,Ou=new pt,Xm=new pt;class Hd{constructor(t=new pt,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){const a=this.center;n!==void 0?a.copy(n):ZR.setFromPoints(t).getCenter(a);let s=0;for(let u=0,c=t.length;u<c;u++)s=Math.max(s,a.distanceToSquared(t[u]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){const a=this.center.distanceToSquared(t);return n.copy(t),a>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ou.subVectors(t,this.center);const n=Ou.lengthSq();if(n>this.radius*this.radius){const a=Math.sqrt(n),s=(a-this.radius)*.5;this.center.addScaledVector(Ou,s/a),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xm.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ou.copy(t.center).add(Xm)),this.expandByPoint(Ou.copy(t.center).sub(Xm))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let KR=0;const na=new xn,qm=new Si,ll=new pt,Ii=new dc,Pu=new dc,Vn=new pt;class Ar extends so{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:KR++}),this.uuid=fc(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(RR(t)?hE:dE)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,a=0){this.groups.push({start:t,count:n,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);const a=this.attributes.normal;if(a!==void 0){const u=new Se().getNormalMatrix(t);a.applyNormalMatrix(u),a.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return na.makeRotationFromQuaternion(t),this.applyMatrix4(na),this}rotateX(t){return na.makeRotationX(t),this.applyMatrix4(na),this}rotateY(t){return na.makeRotationY(t),this.applyMatrix4(na),this}rotateZ(t){return na.makeRotationZ(t),this.applyMatrix4(na),this}translate(t,n,a){return na.makeTranslation(t,n,a),this.applyMatrix4(na),this}scale(t,n,a){return na.makeScale(t,n,a),this.applyMatrix4(na),this}lookAt(t){return qm.lookAt(t),qm.updateMatrix(),this.applyMatrix4(qm.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ll).negate(),this.translate(ll.x,ll.y,ll.z),this}setFromPoints(t){const n=this.getAttribute("position");if(n===void 0){const a=[];for(let s=0,u=t.length;s<u;s++){const c=t[s];a.push(c.x,c.y,c.z||0)}this.setAttribute("position",new yr(a,3))}else{const a=Math.min(t.length,n.count);for(let s=0;s<a;s++){const u=t[s];n.setXYZ(s,u.x,u.y,u.z||0)}t.length>n.count&&he("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dc);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new pt(-1/0,-1/0,-1/0),new pt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let a=0,s=n.length;a<s;a++){const u=n[a];Ii.setFromBufferAttribute(u),this.morphTargetsRelative?(Vn.addVectors(this.boundingBox.min,Ii.min),this.boundingBox.expandByPoint(Vn),Vn.addVectors(this.boundingBox.max,Ii.max),this.boundingBox.expandByPoint(Vn)):(this.boundingBox.expandByPoint(Ii.min),this.boundingBox.expandByPoint(Ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hd);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new pt,1/0);return}if(t){const a=this.boundingSphere.center;if(Ii.setFromBufferAttribute(t),n)for(let u=0,c=n.length;u<c;u++){const d=n[u];Pu.setFromBufferAttribute(d),this.morphTargetsRelative?(Vn.addVectors(Ii.min,Pu.min),Ii.expandByPoint(Vn),Vn.addVectors(Ii.max,Pu.max),Ii.expandByPoint(Vn)):(Ii.expandByPoint(Pu.min),Ii.expandByPoint(Pu.max))}Ii.getCenter(a);let s=0;for(let u=0,c=t.count;u<c;u++)Vn.fromBufferAttribute(t,u),s=Math.max(s,a.distanceToSquared(Vn));if(n)for(let u=0,c=n.length;u<c;u++){const d=n[u],p=this.morphTargetsRelative;for(let m=0,g=d.count;m<g;m++)Vn.fromBufferAttribute(d,m),p&&(ll.fromBufferAttribute(t,m),Vn.add(ll)),s=Math.max(s,a.distanceToSquared(Vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const a=n.position,s=n.normal,u=n.uv;let c=this.getAttribute("tangent");(c===void 0||c.count!==a.count)&&(c=new Sr(new Float32Array(4*a.count),4),this.setAttribute("tangent",c));const d=[],p=[],m=new Uint8Array(a.count);for(let z=0;z<a.count;z++)d[z]=new pt,p[z]=new pt;const g=new pt,_=new pt,v=new pt,x=new Ye,b=new Ye,M=new Ye,S=new pt,E=new pt;function R(z,B,q){m[z]=m[B]=m[q]=1,g.fromBufferAttribute(a,z),_.fromBufferAttribute(a,B),v.fromBufferAttribute(a,q),x.fromBufferAttribute(u,z),b.fromBufferAttribute(u,B),M.fromBufferAttribute(u,q),_.sub(g),v.sub(g),b.sub(x),M.sub(x);const Q=1/(b.x*M.y-M.x*b.y);isFinite(Q)&&(S.copy(_).multiplyScalar(M.y).addScaledVector(v,-b.y).multiplyScalar(Q),E.copy(v).multiplyScalar(b.x).addScaledVector(_,-M.x).multiplyScalar(Q),d[z].add(S),d[B].add(S),d[q].add(S),p[z].add(E),p[B].add(E),p[q].add(E))}let U=this.groups;U.length===0&&(U=[{start:0,count:t.count}]);for(let z=0,B=U.length;z<B;++z){const q=U[z],Q=q.start,at=q.count;for(let G=Q,$=Q+at;G<$;G+=3)R(t.getX(G+0),t.getX(G+1),t.getX(G+2))}const C=new pt,P=new pt,F=new pt,T=new pt;function w(z){F.fromBufferAttribute(s,z),T.copy(F);const B=d[z];C.copy(B),C.sub(F.multiplyScalar(F.dot(B))).normalize(),P.crossVectors(T,B);const Q=P.dot(p[z])<0?-1:1;c.setXYZW(z,C.x,C.y,C.z,Q)}for(let z=0,B=a.count;z<B;++z)m[z]&&w(z);this._transformed=!0}computeVertexNormals(){const t=this.index,n=this.getAttribute("position");if(n!==void 0){let a=this.getAttribute("normal");if(a===void 0||a.count!==n.count)a=new Sr(new Float32Array(n.count*3),3),this.setAttribute("normal",a);else for(let v=0,x=a.count;v<x;v++)a.setXYZ(v,0,0,0);const s=new pt,u=new pt,c=new pt,d=new pt,p=new pt,m=new pt,g=new pt,_=new pt;if(t)for(let v=0,x=t.count;v<x;v+=3){const b=t.getX(v+0),M=t.getX(v+1),S=t.getX(v+2);s.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),c.fromBufferAttribute(n,S),g.subVectors(c,u),_.subVectors(s,u),g.cross(_),d.fromBufferAttribute(a,b),p.fromBufferAttribute(a,M),m.fromBufferAttribute(a,S),d.add(g),p.add(g),m.add(g),a.setXYZ(b,d.x,d.y,d.z),a.setXYZ(M,p.x,p.y,p.z),a.setXYZ(S,m.x,m.y,m.z)}else for(let v=0,x=n.count;v<x;v+=3)s.fromBufferAttribute(n,v+0),u.fromBufferAttribute(n,v+1),c.fromBufferAttribute(n,v+2),g.subVectors(c,u),_.subVectors(s,u),g.cross(_),a.setXYZ(v+0,g.x,g.y,g.z),a.setXYZ(v+1,g.x,g.y,g.z),a.setXYZ(v+2,g.x,g.y,g.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let n=0,a=t.count;n<a;n++)Vn.fromBufferAttribute(t,n),Vn.normalize(),t.setXYZ(n,Vn.x,Vn.y,Vn.z)}toNonIndexed(){function t(d,p){const m=d.array,g=d.itemSize,_=d.normalized,v=new m.constructor(p.length*g);let x=0,b=0;for(let M=0,S=p.length;M<S;M++){d.isInterleavedBufferAttribute?x=p[M]*d.data.stride+d.offset:x=p[M]*g;for(let E=0;E<g;E++)v[b++]=m[x++]}return new Sr(v,g,_)}if(this.index===null)return he("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Ar,a=this.index.array,s=this.attributes;for(const d in s){const p=s[d],m=t(p,a);n.setAttribute(d,m)}const u=this.morphAttributes;for(const d in u){const p=[],m=u[d];for(let g=0,_=m.length;g<_;g++){const v=m[g],x=t(v,a);p.push(x)}n.morphAttributes[d]=p}n.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let d=0,p=c.length;d<p;d++){const m=c[d];n.addGroup(m.start,m.count,m.materialIndex)}return n}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(t[m]=p[m]);return t}t.data={attributes:{}};const n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const a=this.attributes;for(const p in a){const m=a[p];t.data.attributes[p]=m.toJSON(t.data)}const s={};let u=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],g=[];for(let _=0,v=m.length;_<v;_++){const x=m[_];g.push(x.toJSON(t.data))}g.length>0&&(s[p]=g,u=!0)}u&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(t.data.groups=JSON.parse(JSON.stringify(c)));const d=this.boundingSphere;return d!==null&&(t.data.boundingSphere=d.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=t.name;const a=t.index;a!==null&&this.setIndex(a.clone());const s=t.attributes;for(const m in s){const g=s[m];this.setAttribute(m,g.clone(n))}const u=t.morphAttributes;for(const m in u){const g=[],_=u[m];for(let v=0,x=_.length;v<x;v++)g.push(_[v].clone(n));this.morphAttributes[m]=g}this.morphTargetsRelative=t.morphTargetsRelative;const c=t.groups;for(let m=0,g=c.length;m<g;m++){const _=c[m];this.addGroup(_.start,_.count,_.materialIndex)}const d=t.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=t.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Wm=new pt,QR=new pt,JR=new Se;class os{constructor(t=new pt(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,a,s){return this.normal.set(t,n,a),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,a){const s=Wm.subVectors(a,n).cross(QR.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,a=!0){const s=t.delta(Wm),u=this.normal.dot(s);if(u===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;const c=-(t.start.dot(this.normal)+this.constant)/u;return a===!0&&(c<0||c>1)?null:n.copy(t.start).addScaledVector(s,c)}intersectsLine(t){const n=this.distanceToPoint(t.start),a=this.distanceToPoint(t.end);return n<0&&a>0||a<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){const a=n||JR.getNormalMatrix(t),s=this.coplanarPoint(Wm).applyMatrix4(t),u=this.normal.applyMatrix3(a).normalize();return this.constant=-s.dot(u),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let $R=0;class hc extends so{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$R++}),this.uuid=fc(),this.name="",this.type="Material",this.blending=Xu,this.side=io,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=VM,this.blendDst=kM,this.blendEquation=pl,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=Zu,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=SR,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Am,this.stencilZFail=Am,this.stencilZPass=Am,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const n in t){const a=t[n];if(a===void 0){he(`Material: parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){he(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(a):s&&s.isVector2&&a&&a.isVector2||s&&s.isEuler&&a&&a.isEuler||s&&s.isVector3&&a&&a.isVector3?s.copy(a):this[n]=a}}toJSON(t){const n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});const a={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};a.uuid=this.uuid,a.type=this.type,a.blending=this.blending,a.side=this.side,a.shadowSide=this.shadowSide,a.vertexColors=this.vertexColors,a.opacity=this.opacity,a.transparent=this.transparent,a.blendSrc=this.blendSrc,a.blendDst=this.blendDst,a.blendEquation=this.blendEquation,a.blendSrcAlpha=this.blendSrcAlpha,a.blendDstAlpha=this.blendDstAlpha,a.blendEquationAlpha=this.blendEquationAlpha,a.blendColor=this.blendColor.getHex(),a.blendAlpha=this.blendAlpha,a.depthFunc=this.depthFunc,a.depthTest=this.depthTest,a.depthWrite=this.depthWrite,a.colorWrite=this.colorWrite,a.clipIntersection=this.clipIntersection,a.clipShadows=this.clipShadows,a.stencilWriteMask=this.stencilWriteMask,a.stencilFunc=this.stencilFunc,a.stencilRef=this.stencilRef,a.stencilFuncMask=this.stencilFuncMask,a.stencilFail=this.stencilFail,a.stencilZFail=this.stencilZFail,a.stencilZPass=this.stencilZPass,a.stencilWrite=this.stencilWrite,a.polygonOffset=this.polygonOffset,a.polygonOffsetFactor=this.polygonOffsetFactor,a.polygonOffsetUnits=this.polygonOffsetUnits,a.dithering=this.dithering,a.alphaTest=this.alphaTest,a.alphaHash=this.alphaHash,a.alphaToCoverage=this.alphaToCoverage,a.premultipliedAlpha=this.premultipliedAlpha,a.forceSinglePass=this.forceSinglePass,a.allowOverride=this.allowOverride,a.visible=this.visible,a.toneMapped=this.toneMapped,a.name=this.name,this.color&&this.color.isColor&&(a.color=this.color.getHex()),this.roughness!==void 0&&(a.roughness=this.roughness),this.metalness!==void 0&&(a.metalness=this.metalness),this.sheen!==void 0&&(a.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(a.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(a.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(a.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(a.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(a.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(a.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(a.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(a.shininess=this.shininess),this.clearcoat!==void 0&&(a.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(a.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(a.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(a.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(a.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(a.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(a.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,a.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(a.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(a.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(a.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(a.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(a.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(a.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(a.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(a.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(a.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(a.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(a.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(a.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(a.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(a.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(a.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(a.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(a.lightMap=this.lightMap.toJSON(t).uuid,a.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(a.aoMap=this.aoMap.toJSON(t).uuid,a.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(a.bumpMap=this.bumpMap.toJSON(t).uuid,a.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(a.normalMap=this.normalMap.toJSON(t).uuid,a.normalMapType=this.normalMapType,a.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(a.displacementMap=this.displacementMap.toJSON(t).uuid,a.displacementScale=this.displacementScale,a.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(a.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(a.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(a.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(a.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(a.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(a.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(a.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(a.combine=this.combine)),this.envMapRotation!==void 0&&(a.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(a.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(a.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(a.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(a.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(a.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(a.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(a.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(a.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(a.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(a.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(a.size=this.size),this.sizeAttenuation!==void 0&&(a.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(a.clippingPlanes=this.clippingPlanes.map(u=>u.toJSON())),this.rotation!==void 0&&(a.rotation=this.rotation),this.depthPacking!==void 0&&(a.depthPacking=this.depthPacking),this.linewidth!==void 0&&(a.linewidth=this.linewidth),this.linecap!==void 0&&(a.linecap=this.linecap),this.linejoin!==void 0&&(a.linejoin=this.linejoin),this.dashSize!==void 0&&(a.dashSize=this.dashSize),this.gapSize!==void 0&&(a.gapSize=this.gapSize),this.scale!==void 0&&(a.scale=this.scale),this.wireframe!==void 0&&(a.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(a.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(a.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(a.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(a.flatShading=this.flatShading),this.fog!==void 0&&(a.fog=this.fog),Object.keys(this.userData).length>0&&(a.userData=this.userData);function s(u){const c=[];for(const d in u){const p=u[d];delete p.metadata,c.push(p)}return c}if(n){const u=s(t.textures),c=s(t.images);u.length>0&&(a.textures=u),c.length>0&&(a.images=c)}return a}fromJSON(t,n){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Be().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(a=>new os().fromJSON(a))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=n[t.map]||null),t.matcap!==void 0&&(this.matcap=n[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=n[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=n[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=n[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let a=t.normalScale;Array.isArray(a)===!1&&(a=[a,a]),this.normalScale=new Ye().fromArray(a)}return t.displacementMap!==void 0&&(this.displacementMap=n[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=n[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=n[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=n[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=n[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=n[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=n[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=n[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=n[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=n[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=n[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ye().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=n[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=n[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=n[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=n[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=n[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const n=t.clippingPlanes;let a=null;if(n!==null){const s=n.length;a=new Array(s);for(let u=0;u!==s;++u)a[u]=n[u].clone()}return this.clippingPlanes=a,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const fr=new pt,Ym=new pt,jf=new pt,Zf=new pt;class Lg{constructor(t=new pt,n=new pt(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fr)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);const a=n.dot(this.direction);return a<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,a)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const n=fr.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(fr.copy(this.origin).addScaledVector(this.direction,n),fr.distanceToSquared(t))}distanceSqToSegment(t,n,a,s){Ym.copy(t).add(n).multiplyScalar(.5),jf.copy(n).sub(t).normalize(),Zf.copy(this.origin).sub(Ym);const u=t.distanceTo(n)*.5,c=-this.direction.dot(jf),d=Zf.dot(this.direction),p=-Zf.dot(jf),m=Zf.lengthSq(),g=Math.abs(1-c*c);let _,v,x,b;if(g>0)if(_=c*p-d,v=c*d-p,b=u*g,_>=0)if(v>=-b)if(v<=b){const M=1/g;_*=M,v*=M,x=_*(_+c*v+2*d)+v*(c*_+v+2*p)+m}else v=u,_=Math.max(0,-(c*v+d)),x=-_*_+v*(v+2*p)+m;else v=-u,_=Math.max(0,-(c*v+d)),x=-_*_+v*(v+2*p)+m;else v<=-b?(_=Math.max(0,-(-c*u+d)),v=_>0?-u:Math.min(Math.max(-u,-p),u),x=-_*_+v*(v+2*p)+m):v<=b?(_=0,v=Math.min(Math.max(-u,-p),u),x=v*(v+2*p)+m):(_=Math.max(0,-(c*u+d)),v=_>0?u:Math.min(Math.max(-u,-p),u),x=-_*_+v*(v+2*p)+m);else v=c>0?-u:u,_=Math.max(0,-(c*v+d)),x=-_*_+v*(v+2*p)+m;return a&&a.copy(this.origin).addScaledVector(this.direction,_),s&&s.copy(Ym).addScaledVector(jf,v),x}intersectSphere(t,n){if(t.radius<0)return null;fr.subVectors(t.center,this.origin);const a=fr.dot(this.direction),s=fr.dot(fr)-a*a,u=t.radius*t.radius;if(s>u)return null;const c=Math.sqrt(u-s),d=a-c,p=a+c;return p<0?null:d<0?this.at(p,n):this.at(d,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;const a=-(this.origin.dot(t.normal)+t.constant)/n;return a>=0?a:null}intersectPlane(t,n){const a=this.distanceToPlane(t);return a===null?null:this.at(a,n)}intersectsPlane(t){const n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let a,s,u,c,d,p;const m=1/this.direction.x,g=1/this.direction.y,_=1/this.direction.z,v=this.origin;return m>=0?(a=(t.min.x-v.x)*m,s=(t.max.x-v.x)*m):(a=(t.max.x-v.x)*m,s=(t.min.x-v.x)*m),g>=0?(u=(t.min.y-v.y)*g,c=(t.max.y-v.y)*g):(u=(t.max.y-v.y)*g,c=(t.min.y-v.y)*g),a>c||u>s||((u>a||isNaN(a))&&(a=u),(c<s||isNaN(s))&&(s=c),_>=0?(d=(t.min.z-v.z)*_,p=(t.max.z-v.z)*_):(d=(t.max.z-v.z)*_,p=(t.min.z-v.z)*_),a>p||d>s)||((d>a||a!==a)&&(a=d),(p<s||s!==s)&&(s=p),s<0)?null:this.at(a>=0?a:s,n)}intersectsBox(t){return this.intersectBox(t,fr)!==null}intersectTriangle(t,n,a,s,u){const c=this.origin,d=this.direction,p=d.x,m=d.y,g=d.z,_=t.x-c.x,v=t.y-c.y,x=t.z-c.z,b=n.x-c.x,M=n.y-c.y,S=n.z-c.z,E=a.x-c.x,R=a.y-c.y,U=a.z-c.z,C=Math.abs(p),P=Math.abs(m),F=Math.abs(g);let T,w,z,B,q,Q,at,G,$,V,k,st;if(C>=P&&C>=F?(z=p,Q=_,$=b,st=E,p>=0?(T=m,w=g,B=v,q=x,at=M,G=S,V=R,k=U):(T=g,w=m,B=x,q=v,at=S,G=M,V=U,k=R)):P>=F?(z=m,Q=v,$=M,st=R,m>=0?(T=g,w=p,B=x,q=_,at=S,G=b,V=U,k=E):(T=p,w=g,B=_,q=x,at=b,G=S,V=E,k=U)):(z=g,Q=x,$=S,st=U,g>=0?(T=p,w=m,B=_,q=v,at=b,G=M,V=E,k=R):(T=m,w=p,B=v,q=_,at=M,G=b,V=R,k=E)),z===0)return null;const nt=T/z,ut=w/z,yt=1/z,Ht=B-nt*Q,te=q-ut*Q,L=at-nt*$,J=G-ut*$,Mt=V-nt*st,At=k-ut*st,St=Mt*J-At*L,Dt=Ht*At-te*Mt,Zt=L*te-J*Ht;if(s){if(St<0||Dt<0||Zt<0)return null}else if((St<0||Dt<0||Zt<0)&&(St>0||Dt>0||Zt>0))return null;const Rt=St+Dt+Zt;if(Rt===0)return null;const Vt=yt*(St*Q+Dt*$+Zt*st);return(Rt>0?Vt<0:Vt>0)?null:this.at(Vt/Rt,u)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class tC extends hc{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ro,this.combine=XM,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Uy=new xn,qs=new Lg,Kf=new Hd,Oy=new pt,Qf=new pt,Jf=new pt,$f=new pt,jm=new pt,td=new pt,Py=new pt,ed=new pt;class Mr extends Si{constructor(t=new Ar,n=new tC){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,a=Object.keys(n);if(a.length>0){const s=n[a[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,c=s.length;u<c;u++){const d=s[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}getVertexPosition(t,n){const a=this.geometry,s=a.attributes.position,u=a.morphAttributes.position,c=a.morphTargetsRelative;n.fromBufferAttribute(s,t);const d=this.morphTargetInfluences;if(u&&d){td.set(0,0,0);for(let p=0,m=u.length;p<m;p++){const g=d[p],_=u[p];g!==0&&(jm.fromBufferAttribute(_,t),c?td.addScaledVector(jm,g):td.addScaledVector(jm.sub(n),g))}n.add(td)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){const a=this.geometry,s=this.material,u=this.matrixWorld;s!==void 0&&(a.boundingSphere===null&&a.computeBoundingSphere(),Kf.copy(a.boundingSphere),Kf.applyMatrix4(u),qs.copy(t.ray).recast(t.near),!(Kf.containsPoint(qs.origin)===!1&&(qs.intersectSphere(Kf,Oy)===null||qs.origin.distanceToSquared(Oy)>(t.far-t.near)**2))&&(Uy.copy(u).invert(),qs.copy(t.ray).applyMatrix4(Uy),!(a.boundingBox!==null&&qs.intersectsBox(a.boundingBox)===!1)&&this._computeIntersections(t,n,qs)))}_computeIntersections(t,n,a){let s;const u=this.geometry,c=this.material,d=u.index,p=u.attributes.position,m=u.attributes.uv,g=u.attributes.uv1,_=u.attributes.normal,v=u.groups,x=u.drawRange;if(d!==null)if(Array.isArray(c))for(let b=0,M=v.length;b<M;b++){const S=v[b],E=c[S.materialIndex],R=Math.max(S.start,x.start),U=Math.min(d.count,Math.min(S.start+S.count,x.start+x.count));for(let C=R,P=U;C<P;C+=3){const F=d.getX(C),T=d.getX(C+1),w=d.getX(C+2);s=nd(this,E,t,a,m,g,_,F,T,w),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=S.materialIndex,n.push(s))}}else{const b=Math.max(0,x.start),M=Math.min(d.count,x.start+x.count);for(let S=b,E=M;S<E;S+=3){const R=d.getX(S),U=d.getX(S+1),C=d.getX(S+2);s=nd(this,c,t,a,m,g,_,R,U,C),s&&(s.faceIndex=Math.floor(S/3),n.push(s))}}else if(p!==void 0)if(Array.isArray(c))for(let b=0,M=v.length;b<M;b++){const S=v[b],E=c[S.materialIndex],R=Math.max(S.start,x.start),U=Math.min(p.count,Math.min(S.start+S.count,x.start+x.count));for(let C=R,P=U;C<P;C+=3){const F=C,T=C+1,w=C+2;s=nd(this,E,t,a,m,g,_,F,T,w),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=S.materialIndex,n.push(s))}}else{const b=Math.max(0,x.start),M=Math.min(p.count,x.start+x.count);for(let S=b,E=M;S<E;S+=3){const R=S,U=S+1,C=S+2;s=nd(this,c,t,a,m,g,_,R,U,C),s&&(s.faceIndex=Math.floor(S/3),n.push(s))}}}}function eC(o,t,n,a,s,u,c,d){let p;if(t.side===xi?p=a.intersectTriangle(c,u,s,!0,d):p=a.intersectTriangle(s,u,c,t.side===io,d),p===null)return null;ed.copy(d),ed.applyMatrix4(o.matrixWorld);const m=n.ray.origin.distanceTo(ed);return m<n.near||m>n.far?null:{distance:m,point:ed.clone(),object:o}}function nd(o,t,n,a,s,u,c,d,p,m){o.getVertexPosition(d,Qf),o.getVertexPosition(p,Jf),o.getVertexPosition(m,$f);const g=eC(o,t,n,a,Qf,Jf,$f,Py);if(g){const _=new pt;Sa.getBarycoord(Py,Qf,Jf,$f,_),s&&(g.uv=Sa.getInterpolatedAttribute(s,d,p,m,_,new Ye)),u&&(g.uv1=Sa.getInterpolatedAttribute(u,d,p,m,_,new Ye)),c&&(g.normal=Sa.getInterpolatedAttribute(c,d,p,m,_,new pt),g.normal.dot(a.direction)>0&&g.normal.multiplyScalar(-1));const v={a:d,b:p,c:m,normal:new pt,materialIndex:0};Sa.getNormal(Qf,Jf,$f,v.normal),g.face=v,g.barycoord=_}return g}class nC extends Jn{constructor(t=null,n=1,a=1,s,u,c,d,p,m=Qn,g=Qn,_,v){super(null,c,d,p,m,g,s,u,_,v),this.isDataTexture=!0,this.image={data:t,width:n,height:a},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ws=new Hd,iC=new Ye(.5,.5),id=new pt;class wd{constructor(t=new os,n=new os,a=new os,s=new os,u=new os,c=new os){this.planes=[t,n,a,s,u,c]}set(t,n,a,s,u,c){const d=this.planes;return d[0].copy(t),d[1].copy(n),d[2].copy(a),d[3].copy(s),d[4].copy(u),d[5].copy(c),this}copy(t){const n=this.planes;for(let a=0;a<6;a++)n[a].copy(t.planes[a]);return this}setFromProjectionMatrix(t,n=ya,a=!1){const s=this.planes,u=t.elements,c=u[0],d=u[1],p=u[2],m=u[3],g=u[4],_=u[5],v=u[6],x=u[7],b=u[8],M=u[9],S=u[10],E=u[11],R=u[12],U=u[13],C=u[14],P=u[15];if(s[0].setComponents(m-c,x-g,E-b,P-R).normalize(),s[1].setComponents(m+c,x+g,E+b,P+R).normalize(),s[2].setComponents(m+d,x+_,E+M,P+U).normalize(),s[3].setComponents(m-d,x-_,E-M,P-U).normalize(),a)s[4].setComponents(p,v,S,C).normalize(),s[5].setComponents(m-p,x-v,E-S,P-C).normalize();else if(s[4].setComponents(m-p,x-v,E-S,P-C).normalize(),n===ya)s[5].setComponents(m+p,x+v,E+S,P+C).normalize();else if(n===Cd)s[5].setComponents(p,v,S,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Ws.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ws)}intersectsSprite(t){Ws.center.set(0,0,0);const n=iC.distanceTo(t.center);return Ws.radius=.7071067811865476+n,Ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ws)}intersectsSphere(t){const n=this.planes,a=t.center,s=-t.radius;for(let u=0;u<6;u++)if(n[u].distanceToPoint(a)<s)return!1;return!0}intersectsBox(t){const n=this.planes;for(let a=0;a<6;a++){const s=n[a];if(id.x=s.normal.x>0?t.max.x:t.min.x,id.y=s.normal.y>0?t.max.y:t.min.y,id.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(id)<0)return!1}return!0}containsPoint(t){const n=this.planes;for(let a=0;a<6;a++)if(n[a].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Iy=new xn;class Ug{constructor(){this.coordinateSystem=ya,this._frustums=[],this._count=0}setFromArrayCamera(t){const n=t.cameras,a=this._frustums;for(let s=0;s<n.length;s++){const u=n[s];Iy.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),a[s]===void 0&&(a[s]=new wd),a[s].setFromProjectionMatrix(Iy,u.coordinateSystem,u.reversedDepth)}return this._count=n.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const n=this._frustums;for(let a=0;a<this._count;a++)if(n[a].intersectsObject(t))return!0;return!1}intersectsSprite(t){const n=this._frustums;for(let a=0;a<this._count;a++)if(n[a].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const n=this._frustums;for(let a=0;a<this._count;a++)if(n[a].intersectsSphere(t))return!0;return!1}intersectsBox(t){const n=this._frustums;for(let a=0;a<this._count;a++)if(n[a].intersectsBox(t))return!0;return!1}containsPoint(t){const n=this._frustums;for(let a=0;a<this._count;a++)if(n[a].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const n=this._frustums,a=t._frustums;for(let s=0;s<t._count;s++)n[s]===void 0&&(n[s]=new wd),n[s].copy(a[s]);return this._count=t._count,this}clone(){return new Ug().copy(this)}}class pE extends hc{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Fy=new xn,Q0=new Lg,ad=new Hd,rd=new pt;class aC extends Si{constructor(t=new Ar,n=new pE){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){const a=this.geometry,s=this.matrixWorld,u=t.params.Points.threshold,c=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),ad.copy(a.boundingSphere),ad.applyMatrix4(s),ad.radius+=u,t.ray.intersectsSphere(ad)===!1)return;Fy.copy(s).invert(),Q0.copy(t.ray).applyMatrix4(Fy);const d=u/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,m=a.index,_=a.attributes.position;if(m!==null){const v=Math.max(0,c.start),x=Math.min(m.count,c.start+c.count);for(let b=v,M=x;b<M;b++){const S=m.getX(b);rd.fromBufferAttribute(_,S),zy(rd,S,p,s,t,n,this)}}else{const v=Math.max(0,c.start),x=Math.min(_.count,c.start+c.count);for(let b=v,M=x;b<M;b++)rd.fromBufferAttribute(_,b),zy(rd,b,p,s,t,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,a=Object.keys(n);if(a.length>0){const s=n[a[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,c=s.length;u<c;u++){const d=s[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}}function zy(o,t,n,a,s,u,c){const d=Q0.distanceSqToPoint(o);if(d<n){const p=new pt;Q0.closestPointToPoint(o,p),p.applyMatrix4(a);const m=s.ray.origin.distanceTo(p);if(m<s.near||m>s.far)return;u.push({distance:m,distanceToRay:Math.sqrt(d),point:p,index:t,face:null,faceIndex:null,barycoord:null,object:c})}}class mE extends Jn{constructor(t=[],n=bl,a,s,u,c,d,p,m,g){super(t,n,a,s,u,c,d,p,m,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class rC extends Jn{constructor(t,n,a,s,u,c,d,p,m){super(t,n,a,s,u,c,d,p,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Rl extends Jn{constructor(t,n,a=ka,s,u,c,d=Qn,p=Qn,m,g=gs,_=1){if(g!==gs&&g!==us)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const v={width:t,height:n,depth:_};super(v,s,u,c,d,p,g,a,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new wg(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const n=super.toJSON(t);return n.compareFunction=this.compareFunction,n}}class gE extends Rl{constructor(t,n=ka,a=bl,s,u,c=Qn,d=Qn,p,m=gs){const g={width:t,height:t,depth:1},_=[g,g,g,g,g,g];super(t,t,n,a,s,u,c,d,p,m),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class _E extends Jn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class pc extends Ar{constructor(t=1,n=1,a=1,s=1,u=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:a,widthSegments:s,heightSegments:u,depthSegments:c};const d=this;s=Math.floor(s),u=Math.floor(u),c=Math.floor(c);const p=[],m=[],g=[],_=[];let v=0,x=0;b("z","y","x",-1,-1,a,n,t,c,u,0),b("z","y","x",1,-1,a,n,-t,c,u,1),b("x","z","y",1,1,t,a,n,s,c,2),b("x","z","y",1,-1,t,a,-n,s,c,3),b("x","y","z",1,-1,t,n,a,s,u,4),b("x","y","z",-1,-1,t,n,-a,s,u,5),this.setIndex(p),this.setAttribute("position",new yr(m,3)),this.setAttribute("normal",new yr(g,3)),this.setAttribute("uv",new yr(_,2));function b(M,S,E,R,U,C,P,F,T,w,z){const B=C/T,q=P/w,Q=C/2,at=P/2,G=F/2,$=T+1,V=w+1;let k=0,st=0;const nt=new pt;for(let ut=0;ut<V;ut++){const yt=ut*q-at;for(let Ht=0;Ht<$;Ht++){const te=Ht*B-Q;nt[M]=te*R,nt[S]=yt*U,nt[E]=G,m.push(nt.x,nt.y,nt.z),nt[M]=0,nt[S]=0,nt[E]=F>0?1:-1,g.push(nt.x,nt.y,nt.z),_.push(Ht/T),_.push(1-ut/w),k+=1}}for(let ut=0;ut<w;ut++)for(let yt=0;yt<T;yt++){const Ht=v+yt+$*ut,te=v+yt+$*(ut+1),L=v+(yt+1)+$*(ut+1),J=v+(yt+1)+$*ut;p.push(Ht,te,J),p.push(te,L,J),st+=6}d.addGroup(x,st,z),x+=st,v+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pc(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Pl extends Ar{constructor(t=1,n=1,a=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:a,heightSegments:s};const u=t/2,c=n/2,d=Math.floor(a),p=Math.floor(s),m=d+1,g=p+1,_=t/d,v=n/p,x=[],b=[],M=[],S=[];for(let E=0;E<g;E++){const R=E*v-c;for(let U=0;U<m;U++){const C=U*_-u;b.push(C,-R,0),M.push(0,0,1),S.push(U/d),S.push(1-E/p)}}for(let E=0;E<p;E++)for(let R=0;R<d;R++){const U=R+m*E,C=R+m*(E+1),P=R+1+m*(E+1),F=R+1+m*E;x.push(U,C,F),x.push(C,P,F)}this.setIndex(x),this.setAttribute("position",new yr(b,3)),this.setAttribute("normal",new yr(M,3)),this.setAttribute("uv",new yr(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pl(t.width,t.height,t.widthSegments,t.heightSegments)}}function Cl(o){const t={};for(const n in o){t[n]={};for(const a in o[n]){const s=o[n][a];if(By(s))s.isRenderTargetTexture?(he("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][a]=null):t[n][a]=s.clone();else if(Array.isArray(s))if(By(s[0])){const u=[];for(let c=0,d=s.length;c<d;c++)u[c]=s[c].clone();t[n][a]=u}else t[n][a]=s.slice();else t[n][a]=s}}return t}function ui(o){const t={};for(let n=0;n<o.length;n++){const a=Cl(o[n]);for(const s in a)t[s]=a[s]}return t}function By(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function sC(o){const t=[];for(let n=0;n<o.length;n++)t.push(o[n].clone());return t}function vE(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Fe.workingColorSpace}const oC={clone:Cl,merge:ui};var lC=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uC=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Er extends hc{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lC,this.fragmentShader=uC,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cl(t.uniforms),this.uniformsGroups=sC(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(const s in this.uniforms){const c=this.uniforms[s].value;c&&c.isTexture?n.uniforms[s]={type:"t",value:c.toJSON(t).uuid}:c&&c.isColor?n.uniforms[s]={type:"c",value:c.getHex()}:c&&c.isVector2?n.uniforms[s]={type:"v2",value:c.toArray()}:c&&c.isVector3?n.uniforms[s]={type:"v3",value:c.toArray()}:c&&c.isVector4?n.uniforms[s]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?n.uniforms[s]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?n.uniforms[s]={type:"m4",value:c.toArray()}:n.uniforms[s]={value:c}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const a={};for(const s in this.extensions)this.extensions[s]===!0&&(a[s]=!0);return Object.keys(a).length>0&&(n.extensions=a),n}fromJSON(t,n){if(super.fromJSON(t,n),t.uniforms!==void 0)for(const a in t.uniforms){const s=t.uniforms[a];switch(this.uniforms[a]={},s.type){case"t":this.uniforms[a].value=n[s.value]||null;break;case"c":this.uniforms[a].value=new Be().setHex(s.value);break;case"v2":this.uniforms[a].value=new Ye().fromArray(s.value);break;case"v3":this.uniforms[a].value=new pt().fromArray(s.value);break;case"v4":this.uniforms[a].value=new Ln().fromArray(s.value);break;case"m3":this.uniforms[a].value=new Se().fromArray(s.value);break;case"m4":this.uniforms[a].value=new xn().fromArray(s.value);break;default:this.uniforms[a].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const a in t.extensions)this.extensions[a]=t.extensions[a];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class cC extends Er{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class fC extends hc{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vR,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class dC extends hc{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Zm={enabled:!1,files:{},add:function(o,t){this.enabled!==!1&&(Hy(o)||(this.files[o]=t))},get:function(o){if(this.enabled!==!1&&!Hy(o))return this.files[o]},remove:function(o){delete this.files[o]},clear:function(){this.files={}}};function Hy(o){try{const t=o.slice(o.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class hC{constructor(t,n,a){const s=this;let u=!1,c=0,d=0,p;const m=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=a,this._abortController=null,this.itemStart=function(g){d++,u===!1&&s.onStart!==void 0&&s.onStart(g,c,d),u=!0},this.itemEnd=function(g){c++,s.onProgress!==void 0&&s.onProgress(g,c,d),c===d&&(u=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(g){s.onError!==void 0&&s.onError(g)},this.resolveURL=function(g){return g=g.normalize("NFC"),p?p(g):g},this.setURLModifier=function(g){return p=g,this},this.addHandler=function(g,_){return m.push(g,_),this},this.removeHandler=function(g){const _=m.indexOf(g);return _!==-1&&m.splice(_,2),this},this.getHandler=function(g){for(let _=0,v=m.length;_<v;_+=2){const x=m[_],b=m[_+1];if(x.global&&(x.lastIndex=0),x.test(g))return b}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const pC=new hC;class Og{constructor(t){this.manager=t!==void 0?t:pC,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,n){const a=this;return new Promise(function(s,u){a.load(t,s,n,u)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}Og.DEFAULT_MATERIAL_NAME="__DEFAULT";const ul=new WeakMap;class mC extends Og{constructor(t){super(t)}load(t,n,a,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const u=this,c=Zm.get(`image:${t}`);if(c!==void 0){if(c.complete===!0)u.manager.itemStart(t),setTimeout(function(){n&&n(c),u.manager.itemEnd(t)},0);else{let _=ul.get(c);_===void 0&&(_=[],ul.set(c,_)),_.push({onLoad:n,onError:s})}return c}const d=Ju("img");function p(){g(),n&&n(this);const _=ul.get(this)||[];for(let v=0;v<_.length;v++){const x=_[v];x.onLoad&&x.onLoad(this)}ul.delete(this),u.manager.itemEnd(t)}function m(_){g(),s&&s(_),Zm.remove(`image:${t}`);const v=ul.get(this)||[];for(let x=0;x<v.length;x++){const b=v[x];b.onError&&b.onError(_)}ul.delete(this),u.manager.itemError(t),u.manager.itemEnd(t)}function g(){d.removeEventListener("load",p,!1),d.removeEventListener("error",m,!1)}return d.addEventListener("load",p,!1),d.addEventListener("error",m,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(d.crossOrigin=this.crossOrigin),Zm.add(`image:${t}`,d),u.manager.itemStart(t),d.fetchPriority=this.priority,d.src=t,d}}class gC extends Og{constructor(t){super(t)}load(t,n,a,s){const u=new Jn,c=new mC(this.manager);return c.setPriority(this.priority),c.setCache(this.cache),c.setCrossOrigin(this.crossOrigin),c.setPath(this.path),c.load(t,function(d){u.image=d,u.needsUpdate=!0,n!==void 0&&n(u)},a,s),u}}const sd=new pt,od=new Ol,Ua=new pt;class xE extends Si{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xn,this.projectionMatrix=new xn,this.projectionMatrixInverse=new xn,this.coordinateSystem=ya,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(sd,od,Ua),Ua.x===1&&Ua.y===1&&Ua.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sd,od,Ua.set(1,1,1)).invert()}updateWorldMatrix(t,n,a=!1){super.updateWorldMatrix(t,n,a),this.matrixWorld.decompose(sd,od,Ua),Ua.x===1&&Ua.y===1&&Ua.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sd,od,Ua.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ss=new pt,Gy=new Ye,Vy=new Ye;class va extends xE{constructor(t=50,n=1,a=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=a,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const n=.5*this.getFilmHeight()/t;this.fov=K0*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Rm*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return K0*2*Math.atan(Math.tan(Rm*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,a){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ss.x,ss.y).multiplyScalar(-t/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(ss.x,ss.y).multiplyScalar(-t/ss.z)}getViewSize(t,n){return this.getViewBounds(t,Gy,Vy),n.subVectors(Vy,Gy)}setViewOffset(t,n,a,s,u,c){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=a,this.view.offsetY=s,this.view.width=u,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let n=t*Math.tan(Rm*.5*this.fov)/this.zoom,a=2*n,s=this.aspect*a,u=-.5*s;const c=this.view;if(this.view!==null&&this.view.enabled){const p=c.fullWidth,m=c.fullHeight;u+=c.offsetX*s/p,n-=c.offsetY*a/m,s*=c.width/p,a*=c.height/m}const d=this.filmOffset;d!==0&&(u+=t*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+s,n,n-a,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class SE extends xE{constructor(t=-1,n=1,a=1,s=-1,u=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=a,this.bottom=s,this.near=u,this.far=c,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,a,s,u,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=a,this.view.offsetY=s,this.view.width=u,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),a=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let u=a-t,c=a+t,d=s+n,p=s-n;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=m*this.view.offsetX,c=u+m*this.view.width,d-=g*this.view.offsetY,p=d-g*this.view.height}this.projectionMatrix.makeOrthographic(u,c,d,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const cl=-90,fl=1;class J0 extends Si{constructor(t,n,a){super(),this.type="CubeCamera",this.renderTarget=a,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new va(cl,fl,t,n);s.layers=this.layers,this.add(s);const u=new va(cl,fl,t,n);u.layers=this.layers,this.add(u);const c=new va(cl,fl,t,n);c.layers=this.layers,this.add(c);const d=new va(cl,fl,t,n);d.layers=this.layers,this.add(d);const p=new va(cl,fl,t,n);p.layers=this.layers,this.add(p);const m=new va(cl,fl,t,n);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const t=this.coordinateSystem,n=this.children.concat(),[a,s,u,c,d,p]=n;for(const m of n)this.remove(m);if(t===ya)a.up.set(0,1,0),a.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(t===Cd)a.up.set(0,-1,0),a.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const m of n)this.add(m),m.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:a,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[u,c,d,p,m,g]=this.children,_=t.getRenderTarget(),v=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),b=t.xr.enabled;t.xr.enabled=!1;const M=a.texture.mipmapsAutoUpdate;a.texture.mipmapsAutoUpdate=!1;let S=!1;t.isWebGLRenderer===!0?S=t.state.buffers.depth.getReversed():S=t.reversedDepthBuffer,t.setRenderTarget(a,0,s),S&&t.autoClear===!1&&t.clearDepth(),t.render(n,u),t.setRenderTarget(a,1,s),S&&t.autoClear===!1&&t.clearDepth(),t.render(n,c),t.setRenderTarget(a,2,s),S&&t.autoClear===!1&&t.clearDepth(),t.render(n,d),t.setRenderTarget(a,3,s),S&&t.autoClear===!1&&t.clearDepth(),t.render(n,p),t.setRenderTarget(a,4,s),S&&t.autoClear===!1&&t.clearDepth(),t.render(n,m),a.texture.mipmapsAutoUpdate=M,t.setRenderTarget(a,5,s),S&&t.autoClear===!1&&t.clearDepth(),t.render(n,g),t.setRenderTarget(_,v,x),t.xr.enabled=b,a.texture.needsPMREMUpdate=!0}}class _C extends va{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const ky=new xn;class vC{constructor(t,n,a=0,s=1/0){this.ray=new Lg(t,n),this.near=a,this.far=s,this.camera=null,this.layers=new Ng,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,n){this.ray.set(t,n)}setFromCamera(t,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,n.projectionMatrix.elements[14]).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):ke("Raycaster: Unsupported camera type: "+n.type)}setFromXRController(t){return ky.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ky),this}intersectObject(t,n=!0,a=[]){return $0(t,this,a,n),a.sort(Xy),a}intersectObjects(t,n=!0,a=[]){for(let s=0,u=t.length;s<u;s++)$0(t[s],this,a,n);return a.sort(Xy),a}}function Xy(o,t){return o.distance-t.distance}function $0(o,t,n,a){let s=!0;if(o.layers.test(t.layers)&&o.raycast(t,n)===!1&&(s=!1),s===!0&&a===!0){const u=o.children;for(let c=0,d=u.length;c<d;c++)$0(u[c],t,n,!0)}}class xC{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,he("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=performance.now();t=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=t}return t}}function qy(o,t,n,a){const s=SC(a);switch(n){case nE:return o*t;case aE:return o*t/s.components*s.byteLength;case bg:return o*t/s.components*s.byteLength;case ao:return o*t*2/s.components*s.byteLength;case Ag:return o*t*2/s.components*s.byteLength;case iE:return o*t*3/s.components*s.byteLength;case Ha:return o*t*4/s.components*s.byteLength;case Rg:return o*t*4/s.components*s.byteLength;case pd:case md:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case gd:case _d:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case y0:case E0:return Math.max(o,16)*Math.max(t,8)/4;case S0:case M0:return Math.max(o,8)*Math.max(t,8)/2;case T0:case b0:case R0:case C0:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case A0:case Td:case w0:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case N0:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case D0:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case L0:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case U0:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case O0:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case P0:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case I0:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case F0:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case z0:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case B0:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case H0:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case G0:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case V0:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case k0:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case X0:case q0:case W0:return Math.ceil(o/4)*Math.ceil(t/4)*16;case Y0:case j0:return Math.ceil(o/4)*Math.ceil(t/4)*8;case bd:case Z0:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function SC(o){switch(o){case aa:case JM:return{byteLength:1,components:1};case Qu:case $M:case Xa:return{byteLength:2,components:1};case Eg:case Tg:return{byteLength:2,components:4};case ka:case Mg:case Ba:return{byteLength:4,components:1};case tE:case eE:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Sg}}));typeof window<"u"&&(window.__THREE__?he("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Sg);function yE(){let o=null,t=!1,n=null,a=null;function s(u,c){a=o.requestAnimationFrame(s),n(u,c)}return{start:function(){t!==!0&&n!==null&&o!==null&&(a=o.requestAnimationFrame(s),t=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(a),t=!1},setAnimationLoop:function(u){n=u},setContext:function(u){o=u}}}function yC(o){const t=new WeakMap;function n(d,p){const m=d.array,g=d.usage,_=m.byteLength,v=o.createBuffer();o.bindBuffer(p,v),o.bufferData(p,m,g),d.onUploadCallback();let x;if(m instanceof Float32Array)x=o.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)x=o.HALF_FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?x=o.HALF_FLOAT:x=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)x=o.SHORT;else if(m instanceof Uint32Array)x=o.UNSIGNED_INT;else if(m instanceof Int32Array)x=o.INT;else if(m instanceof Int8Array)x=o.BYTE;else if(m instanceof Uint8Array)x=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)x=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:v,type:x,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:_}}function a(d,p,m){const g=p.array,_=p.updateRanges;if(o.bindBuffer(m,d),_.length===0)o.bufferSubData(m,0,g);else{_.sort((x,b)=>x.start-b.start);let v=0;for(let x=1;x<_.length;x++){const b=_[v],M=_[x];M.start<=b.start+b.count+1?b.count=Math.max(b.count,M.start+M.count-b.start):(++v,_[v]=M)}_.length=v+1;for(let x=0,b=_.length;x<b;x++){const M=_[x];o.bufferSubData(m,M.start*g.BYTES_PER_ELEMENT,g,M.start,M.count)}p.clearUpdateRanges()}p.onUploadCallback()}function s(d){return d.isInterleavedBufferAttribute&&(d=d.data),t.get(d)}function u(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=t.get(d);p&&(o.deleteBuffer(p.buffer),t.delete(d))}function c(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const g=t.get(d);(!g||g.version<d.version)&&t.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=t.get(d);if(m===void 0)t.set(d,n(d,p));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(m.buffer,d,p),m.version=d.version}}return{get:s,remove:u,update:c}}var MC=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,EC=`#ifdef USE_ALPHAHASH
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
#endif`,TC=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bC=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,AC=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,RC=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,CC=`#ifdef USE_AOMAP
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
#endif`,wC=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,NC=`#ifdef USE_BATCHING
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
#endif`,DC=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,LC=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,UC=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,OC=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,PC=`#ifdef USE_IRIDESCENCE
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
#endif`,IC=`#ifdef USE_BUMPMAP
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
#endif`,FC=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,BC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,HC=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,GC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,VC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,XC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qC=`#define PI 3.141592653589793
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
} // validated`,WC=`vec3 transformedNormal = objectNormal;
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
#endif`,YC=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jC=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ZC=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,KC=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,QC="gl_FragColor = linearToOutputTexel( gl_FragColor );",JC=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$C=`#ifdef USE_ENVMAP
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
#endif`,t2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,e2=`#ifdef USE_ENVMAP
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
#endif`,n2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,i2=`#ifdef USE_ENVMAP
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
#endif`,a2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,r2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,s2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,o2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l2=`#ifdef USE_GRADIENTMAP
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
}`,u2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,c2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,f2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,d2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,h2=`#ifdef USE_ENVMAP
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
#endif`,p2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,m2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,g2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v2=`PhysicalMaterial material;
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
#endif`,x2=`uniform sampler2D dfgLUT;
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
}`,S2=`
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
#endif`,y2=`#if defined( RE_IndirectDiffuse )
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
#endif`,M2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,E2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,T2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,b2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,C2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,w2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,N2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,D2=`#if defined( USE_POINTS_UV )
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
#endif`,L2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,U2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,O2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,P2=`#if defined( USE_MORPHCOLORS )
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
#endif`,I2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F2=`#ifdef USE_MORPHTARGETS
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
#endif`,z2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,H2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,G2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,X2=`#ifdef USE_NORMALMAP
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
#endif`,q2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,W2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Y2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,j2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Z2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,K2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Q2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,J2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,t3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,e3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,n3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,i3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,s3=`float getShadowMask() {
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
}`,o3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,l3=`#ifdef USE_SKINNING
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
#endif`,u3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,c3=`#ifdef USE_SKINNING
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
#endif`,f3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,d3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,p3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,m3=`#ifdef USE_TRANSMISSION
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
#endif`,g3=`#ifdef USE_TRANSMISSION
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
#endif`,_3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const y3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,M3=`uniform sampler2D t2D;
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
}`,E3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T3=`uniform float backgroundBlurriness;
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
}`,b3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R3=`#include <common>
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
}`,C3=`#if DEPTH_PACKING == 3200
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
}`,w3=`#define DISTANCE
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
}`,N3=`#define DISTANCE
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
}`,D3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U3=`uniform float scale;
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
}`,O3=`uniform vec3 diffuse;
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
}`,P3=`#include <common>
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
}`,I3=`uniform vec3 diffuse;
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
}`,F3=`#define LAMBERT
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
}`,z3=`#define LAMBERT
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
}`,B3=`#define MATCAP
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
}`,H3=`#define MATCAP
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
}`,G3=`#define NORMAL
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
}`,V3=`#define NORMAL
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
}`,k3=`#define PHONG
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
}`,X3=`#define PHONG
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
}`,q3=`#define STANDARD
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
}`,W3=`#define STANDARD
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
}`,Y3=`#define TOON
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
}`,j3=`#define TOON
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
}`,Z3=`uniform float size;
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
}`,K3=`uniform vec3 diffuse;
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
}`,Q3=`#include <common>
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
}`,J3=`uniform vec3 color;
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
}`,$3=`uniform float rotation;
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
}`,tw=`uniform vec3 diffuse;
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
}`,Ae={alphahash_fragment:MC,alphahash_pars_fragment:EC,alphamap_fragment:TC,alphamap_pars_fragment:bC,alphatest_fragment:AC,alphatest_pars_fragment:RC,aomap_fragment:CC,aomap_pars_fragment:wC,batching_pars_vertex:NC,batching_vertex:DC,begin_vertex:LC,beginnormal_vertex:UC,bsdfs:OC,iridescence_fragment:PC,bumpmap_pars_fragment:IC,clipping_planes_fragment:FC,clipping_planes_pars_fragment:zC,clipping_planes_pars_vertex:BC,clipping_planes_vertex:HC,color_fragment:GC,color_pars_fragment:VC,color_pars_vertex:kC,color_vertex:XC,common:qC,defaultnormal_vertex:WC,displacementmap_pars_vertex:YC,displacementmap_vertex:jC,emissivemap_fragment:ZC,emissivemap_pars_fragment:KC,colorspace_fragment:QC,colorspace_pars_fragment:JC,envmap_fragment:$C,envmap_common_pars_fragment:t2,envmap_pars_fragment:e2,envmap_pars_vertex:n2,envmap_physical_pars_fragment:h2,envmap_vertex:i2,fog_vertex:a2,fog_pars_vertex:r2,fog_fragment:s2,fog_pars_fragment:o2,gradientmap_pars_fragment:l2,lightmap_pars_fragment:u2,lights_lambert_fragment:c2,lights_lambert_pars_fragment:f2,lights_pars_begin:d2,lights_toon_fragment:p2,lights_toon_pars_fragment:m2,lights_phong_fragment:g2,lights_phong_pars_fragment:_2,lights_physical_fragment:v2,lights_physical_pars_fragment:x2,lights_fragment_begin:S2,lights_fragment_maps:y2,lights_fragment_end:M2,lightprobes_pars_fragment:E2,logdepthbuf_fragment:T2,logdepthbuf_pars_fragment:b2,logdepthbuf_pars_vertex:A2,logdepthbuf_vertex:R2,map_fragment:C2,map_pars_fragment:w2,map_particle_fragment:N2,map_particle_pars_fragment:D2,metalnessmap_fragment:L2,metalnessmap_pars_fragment:U2,morphinstance_vertex:O2,morphcolor_vertex:P2,morphnormal_vertex:I2,morphtarget_pars_vertex:F2,morphtarget_vertex:z2,normal_fragment_begin:B2,normal_fragment_maps:H2,normal_pars_fragment:G2,normal_pars_vertex:V2,normal_vertex:k2,normalmap_pars_fragment:X2,clearcoat_normal_fragment_begin:q2,clearcoat_normal_fragment_maps:W2,clearcoat_pars_fragment:Y2,iridescence_pars_fragment:j2,opaque_fragment:Z2,packing:K2,premultiplied_alpha_fragment:Q2,project_vertex:J2,dithering_fragment:$2,dithering_pars_fragment:t3,roughnessmap_fragment:e3,roughnessmap_pars_fragment:n3,shadowmap_pars_fragment:i3,shadowmap_pars_vertex:a3,shadowmap_vertex:r3,shadowmask_pars_fragment:s3,skinbase_vertex:o3,skinning_pars_vertex:l3,skinning_vertex:u3,skinnormal_vertex:c3,specularmap_fragment:f3,specularmap_pars_fragment:d3,tonemapping_fragment:h3,tonemapping_pars_fragment:p3,transmission_fragment:m3,transmission_pars_fragment:g3,uv_pars_fragment:_3,uv_pars_vertex:v3,uv_vertex:x3,worldpos_vertex:S3,background_vert:y3,background_frag:M3,backgroundCube_vert:E3,backgroundCube_frag:T3,cube_vert:b3,cube_frag:A3,depth_vert:R3,depth_frag:C3,distance_vert:w3,distance_frag:N3,equirect_vert:D3,equirect_frag:L3,linedashed_vert:U3,linedashed_frag:O3,meshbasic_vert:P3,meshbasic_frag:I3,meshlambert_vert:F3,meshlambert_frag:z3,meshmatcap_vert:B3,meshmatcap_frag:H3,meshnormal_vert:G3,meshnormal_frag:V3,meshphong_vert:k3,meshphong_frag:X3,meshphysical_vert:q3,meshphysical_frag:W3,meshtoon_vert:Y3,meshtoon_frag:j3,points_vert:Z3,points_frag:K3,shadow_vert:Q3,shadow_frag:J3,sprite_vert:$3,sprite_frag:tw},Wt={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Se}},envmap:{envMap:{value:null},envMapRotation:{value:new Se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Se},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0},uvTransform:{value:new Se}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}}},Ia={basic:{uniforms:ui([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:ui([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new Be(0)},envMapIntensity:{value:1}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:ui([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:ui([Wt.common,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.roughnessmap,Wt.metalnessmap,Wt.fog,Wt.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:ui([Wt.common,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.gradientmap,Wt.fog,Wt.lights,{emissive:{value:new Be(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:ui([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:ui([Wt.points,Wt.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:ui([Wt.common,Wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:ui([Wt.common,Wt.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:ui([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:ui([Wt.sprite,Wt.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new Se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Se}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distance:{uniforms:ui([Wt.common,Wt.displacementmap,{referencePosition:{value:new pt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distance_vert,fragmentShader:Ae.distance_frag},shadow:{uniforms:ui([Wt.lights,Wt.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};Ia.physical={uniforms:ui([Ia.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Se},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Se},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Se},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Se},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Se},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Se}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};const ld={r:0,b:0,g:0},ew=new xn,ME=new Se;ME.set(-1,0,0,0,1,0,0,0,1);function nw(o,t,n,a,s,u){const c=new Be(0);let d=s===!0?0:1,p,m,g=null,_=0,v=null;function x(R){let U=R.isScene===!0?R.background:null;if(U&&U.isTexture){const C=R.backgroundBlurriness>0;U=t.get(U,C)}return U}function b(R){let U=!1;const C=x(R);C===null?S(c,d):C&&C.isColor&&(S(C,1),U=!0);const P=o.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,u):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,u),(o.autoClear||U)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function M(R,U){const C=x(U);C&&C.isCubeTexture?(m===void 0&&(m=new Mr(new pc(1,1,1),new Er({name:"BackgroundCubeMaterial",uniforms:Cl(Ia.backgroundCube.uniforms),vertexShader:Ia.backgroundCube.vertexShader,fragmentShader:Ia.backgroundCube.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(P,F,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(m)),m.material.uniforms.envMap.value=C,m.material.uniforms.backgroundBlurriness.value=U.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(ew.makeRotationFromEuler(U.backgroundRotation)).transpose(),C.isRenderTargetTexture===!1&&m.material.uniforms.backgroundRotation.value.premultiply(ME),m.material.toneMapped=Fe.getTransfer(C.colorSpace)!==tn,(g!==C||_!==C.version||v!==o.toneMapping)&&(m.material.needsUpdate=!0,g=C,_=C.version,v=o.toneMapping),m.layers.enableAll(),R.unshift(m,m.geometry,m.material,0,0,null)):C&&C.isTexture&&(p===void 0&&(p=new Mr(new Pl(2,2),new Er({name:"BackgroundMaterial",uniforms:Cl(Ia.background.uniforms),vertexShader:Ia.background.vertexShader,fragmentShader:Ia.background.fragmentShader,side:io,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(p)),p.material.uniforms.t2D.value=C,p.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,p.material.toneMapped=Fe.getTransfer(C.colorSpace)!==tn,C.matrixAutoUpdate===!0&&C.updateMatrix(),p.material.uniforms.uvTransform.value.copy(C.matrix),(g!==C||_!==C.version||v!==o.toneMapping)&&(p.material.needsUpdate=!0,g=C,_=C.version,v=o.toneMapping),p.layers.enableAll(),R.unshift(p,p.geometry,p.material,0,0,null))}function S(R,U){R.getRGB(ld,vE(o)),n.buffers.color.setClear(ld.r,ld.g,ld.b,U,u)}function E(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return c},setClearColor:function(R,U=1){c.set(R),d=U,S(c,d)},getClearAlpha:function(){return d},setClearAlpha:function(R){d=R,S(c,d)},render:b,addToRenderList:M,dispose:E}}function iw(o,t){const n=o.getParameter(o.MAX_VERTEX_ATTRIBS),a={},s=v(null);let u=s,c=!1;function d(q,Q,at,G,$){let V=!1;const k=_(q,G,at,Q);u!==k&&(u=k,m(u.object)),V=x(q,G,at,$),V&&b(q,G,at,$),$!==null&&t.update($,o.ELEMENT_ARRAY_BUFFER),(V||c)&&(c=!1,C(q,Q,at,G),$!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function p(){return o.createVertexArray()}function m(q){return o.bindVertexArray(q)}function g(q){return o.deleteVertexArray(q)}function _(q,Q,at,G){const $=G.wireframe===!0;let V=a[Q.id];V===void 0&&(V={},a[Q.id]=V);const k=q.isInstancedMesh===!0?q.id:0;let st=V[k];st===void 0&&(st={},V[k]=st);let nt=st[at.id];nt===void 0&&(nt={},st[at.id]=nt);let ut=nt[$];return ut===void 0&&(ut=v(p()),nt[$]=ut),ut}function v(q){const Q=[],at=[],G=[];for(let $=0;$<n;$++)Q[$]=0,at[$]=0,G[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Q,enabledAttributes:at,attributeDivisors:G,object:q,attributes:{},index:null}}function x(q,Q,at,G){const $=u.attributes,V=Q.attributes;let k=0;const st=at.getAttributes();for(const nt in st)if(st[nt].location>=0){const yt=$[nt];let Ht=V[nt];if(Ht===void 0&&(nt==="instanceMatrix"&&q.instanceMatrix&&(Ht=q.instanceMatrix),nt==="instanceColor"&&q.instanceColor&&(Ht=q.instanceColor)),yt===void 0||yt.attribute!==Ht||Ht&&yt.data!==Ht.data)return!0;k++}return u.attributesNum!==k||u.index!==G}function b(q,Q,at,G){const $={},V=Q.attributes;let k=0;const st=at.getAttributes();for(const nt in st)if(st[nt].location>=0){let yt=V[nt];yt===void 0&&(nt==="instanceMatrix"&&q.instanceMatrix&&(yt=q.instanceMatrix),nt==="instanceColor"&&q.instanceColor&&(yt=q.instanceColor));const Ht={};Ht.attribute=yt,yt&&yt.data&&(Ht.data=yt.data),$[nt]=Ht,k++}u.attributes=$,u.attributesNum=k,u.index=G}function M(){const q=u.newAttributes;for(let Q=0,at=q.length;Q<at;Q++)q[Q]=0}function S(q){E(q,0)}function E(q,Q){const at=u.newAttributes,G=u.enabledAttributes,$=u.attributeDivisors;at[q]=1,G[q]===0&&(o.enableVertexAttribArray(q),G[q]=1),$[q]!==Q&&(o.vertexAttribDivisor(q,Q),$[q]=Q)}function R(){const q=u.newAttributes,Q=u.enabledAttributes;for(let at=0,G=Q.length;at<G;at++)Q[at]!==q[at]&&(o.disableVertexAttribArray(at),Q[at]=0)}function U(q,Q,at,G,$,V,k){k===!0?o.vertexAttribIPointer(q,Q,at,$,V):o.vertexAttribPointer(q,Q,at,G,$,V)}function C(q,Q,at,G){M();const $=G.attributes,V=at.getAttributes(),k=Q.defaultAttributeValues;for(const st in V){const nt=V[st];if(nt.location>=0){let ut=$[st];if(ut===void 0&&(st==="instanceMatrix"&&q.instanceMatrix&&(ut=q.instanceMatrix),st==="instanceColor"&&q.instanceColor&&(ut=q.instanceColor)),ut!==void 0){const yt=ut.normalized,Ht=ut.itemSize,te=t.get(ut);if(te===void 0)continue;const L=te.buffer,J=te.type,Mt=te.bytesPerElement,At=J===o.INT||J===o.UNSIGNED_INT||ut.gpuType===Mg;if(ut.isInterleavedBufferAttribute){const St=ut.data,Dt=St.isInterleavedBuffer===!0?St.stride:St.itemSize,Zt=ut.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let Rt=0;Rt<nt.locationSize;Rt++)E(nt.location+Rt,St.meshPerAttribute);q.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Rt=0;Rt<nt.locationSize;Rt++)S(nt.location+Rt);o.bindBuffer(o.ARRAY_BUFFER,L);for(let Rt=0;Rt<nt.locationSize;Rt++)U(nt.location+Rt,Ht/nt.locationSize,J,yt,Dt*Mt,(Zt+Ht/nt.locationSize*Rt)*Mt,At)}else{if(ut.isInstancedBufferAttribute){for(let St=0;St<nt.locationSize;St++)E(nt.location+St,ut.meshPerAttribute);q.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let St=0;St<nt.locationSize;St++)S(nt.location+St);o.bindBuffer(o.ARRAY_BUFFER,L);for(let St=0;St<nt.locationSize;St++)U(nt.location+St,Ht/nt.locationSize,J,yt,Ht*Mt,Ht/nt.locationSize*St*Mt,At)}}else if(k!==void 0){const yt=k[st];if(yt!==void 0)switch(yt.length){case 2:o.vertexAttrib2fv(nt.location,yt);break;case 3:o.vertexAttrib3fv(nt.location,yt);break;case 4:o.vertexAttrib4fv(nt.location,yt);break;default:o.vertexAttrib1fv(nt.location,yt)}}}}R()}function P(){z();for(const q in a){const Q=a[q];for(const at in Q){const G=Q[at];for(const $ in G){const V=G[$];for(const k in V)g(V[k].object),delete V[k];delete G[$]}}delete a[q]}}function F(q){if(a[q.id]===void 0)return;const Q=a[q.id];for(const at in Q){const G=Q[at];for(const $ in G){const V=G[$];for(const k in V)g(V[k].object),delete V[k];delete G[$]}}delete a[q.id]}function T(q){for(const Q in a){const at=a[Q];for(const G in at){const $=at[G];if($[q.id]===void 0)continue;const V=$[q.id];for(const k in V)g(V[k].object),delete V[k];delete $[q.id]}}}function w(q){for(const Q in a){const at=a[Q],G=q.isInstancedMesh===!0?q.id:0,$=at[G];if($!==void 0){for(const V in $){const k=$[V];for(const st in k)g(k[st].object),delete k[st];delete $[V]}delete at[G],Object.keys(at).length===0&&delete a[Q]}}}function z(){B(),c=!0,u!==s&&(u=s,m(u.object))}function B(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:d,reset:z,resetDefaultState:B,dispose:P,releaseStatesOfGeometry:F,releaseStatesOfObject:w,releaseStatesOfProgram:T,initAttributes:M,enableAttribute:S,disableUnusedAttributes:R}}function aw(o,t,n){let a;function s(p){a=p}function u(p,m){o.drawArrays(a,p,m),n.update(m,a,1)}function c(p,m,g){g!==0&&(o.drawArraysInstanced(a,p,m,g),n.update(m,a,g))}function d(p,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,p,0,m,0,g);let v=0;for(let x=0;x<g;x++)v+=m[x];n.update(v,a,1)}this.setMode=s,this.render=u,this.renderInstances=c,this.renderMultiDraw=d}function rw(o,t,n,a){let s;function u(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=o.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function c(T){return!(T!==Ha&&a.convert(T)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(T){const w=T===Xa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==aa&&T!==Ba&&!w&&a.convert(T)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function p(T){if(T==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=n.precision!==void 0?n.precision:"highp";const g=p(m);g!==m&&(he("WebGLRenderer:",m,"not supported, using",g,"instead."),m=g);const _=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),v=n.logarithmicDepthBuffer===!0&&_===!1;n.reversedDepthBuffer===!0&&_===!1&&he("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&_===!0&&he("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const x=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),E=o.getParameter(o.MAX_VERTEX_ATTRIBS),R=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),U=o.getParameter(o.MAX_VARYING_VECTORS),C=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),P=o.getParameter(o.MAX_SAMPLES),F=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:p,textureFormatReadable:c,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:v,reversedDepthBuffer:_,maxTextures:x,maxVertexTextures:b,maxTextureSize:M,maxCubemapSize:S,maxAttributes:E,maxVertexUniforms:R,maxVaryings:U,maxFragmentUniforms:C,maxSamples:P,samples:F}}function sw(o){const t=this;let n=null,a=0,s=!1,u=!1;const c=new os,d=new Se,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(_,v){const x=_.length!==0||v||a!==0||s;return s=v,a=_.length,x},this.beginShadows=function(){u=!0,g(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(_,v){n=g(_,v,0)},this.setState=function(_,v,x){const b=_.clippingPlanes,M=_.clipIntersection,S=_.clipShadows,E=o.get(_);if(!s||b===null||b.length===0||u&&!S)u?g(null):m();else{const R=u?0:a,U=R*4;let C=E.clippingState||null;p.value=C,C=g(b,v,U,x);for(let P=0;P!==U;++P)C[P]=n[P];E.clippingState=C,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=R}};function m(){p.value!==n&&(p.value=n,p.needsUpdate=a>0),t.numPlanes=a,t.numIntersection=0}function g(_,v,x,b){const M=_!==null?_.length:0;let S=null;if(M!==0){if(S=p.value,b!==!0||S===null){const E=x+M*4,R=v.matrixWorldInverse;d.getNormalMatrix(R),(S===null||S.length<E)&&(S=new Float32Array(E));for(let U=0,C=x;U!==M;++U,C+=4)c.copy(_[U]).applyMatrix4(R,d),c.normal.toArray(S,C),S[C+3]=c.constant}p.value=S,p.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,S}}class Pg extends Va{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;const a={width:t,height:t,depth:1},s=[a,a,a,a,a,a];this.texture=new mE(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const a={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pc(5,5,5),u=new Er({name:"CubemapFromEquirect",uniforms:Cl(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:xi,blending:xl});u.uniforms.tEquirect.value=n;const c=new Mr(s,u),d=n.minFilter;return n.minFilter===ls&&(n.minFilter=vi),new J0(1,10,this).update(t,c),n.minFilter=d,c.geometry.dispose(),c.material.dispose(),this}clear(t,n=!0,a=!0,s=!0){const u=t.getRenderTarget();for(let c=0;c<6;c++)t.setRenderTarget(this,c),t.clear(n,a,s);t.setRenderTarget(u)}}const Wy=256,ow=3,lw=20,EE=256,TE=16,uw=3,cw=new pt,fw=new Be;class Nd{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new J0(1,10,null),this._boxMesh=new Mr(new pc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,n=0,a=.1,s=100,u={}){const{size:c=256,position:d=cw}=u,p=this._renderer;this._setSize(c);const m=this._allocateTarget(),g=this._getSourceTarget(!0);n>0&&(g.texture.mipmapsAutoUpdate=!1);const _=p.autoClear,v=p.autoClearColor,x=p.autoClearDepth,b=p.autoClearStencil,M=t.background;p.autoClear=!0,p.autoClearColor=!0,p.autoClearDepth=!0,p.autoClearStencil=!0,M===null&&(t.background=p.getClearColor(fw));const S=new J0(a,s,g);return S.position.copy(d),S.update(p,t),p.autoClear=_,p.autoClearColor=v,p.autoClearDepth=x,p.autoClearStencil=b,t.background=M,n>0&&(g.texture.mipmapsAutoUpdate=!0,this._blur(m,n)),this._applyPMREM(m),m}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zy(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jy(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,n){return n>0?1-Math.sqrt(1-t/n):0}_setSize(t){this._cubeSize=Math.max(Wy,LR(t))}_fromTexture(t,n){t.mapping===bl||t.mapping===Ku?this._setSize(t.image.length===0?Wy:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const a=n||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(a),a}_allocateTarget(){const t=this._cubeSize,n=Yy(t,!1,!1),a=Math.log2(t)-ow;for(let s=0;s<=a;s++)n.texture.mipmaps.push({width:t>>s,height:t>>s});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(t=!1){const n=this._cubeSize,a=this._sourceTarget;return(a===null||a.width!==n||t&&a.depthBuffer===!1)&&(a!==null&&a.dispose(),this._sourceTarget=Yy(n,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,n,a){const s=this._boxMesh,u=this._cubeCamera;s.material=a,u.renderTarget=t,u.activeMipmapLevel=n;const c=t.width>>n;t.viewport.set(0,0,c,c),u.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let n;t.mapping===bl||t.mapping===Ku?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zy()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=jy()),n=this._equirectMaterial),n.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=dw(),this._integrationMaterial=hw());const n=this._cubeSize,a=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const u=this._integrationMaterial.uniforms;u.envMap.value=this._sourceTarget.texture,u.sourceLod.value=Math.log2(n/TE);for(let c=0;c<=a;c++){const d=Nd.lodToRoughness(c,a);if(c>a-uw)u.roughness.value=d,this._renderCube(t,c,this._integrationMaterial);else{const p=d>0?Math.log2(n)+.5*Math.log2(6/(EE*Math.pow(d,4)))+.5:0;s.roughness.value=d,s.lodBias.value=p,this._renderCube(t,c,this._ggxMaterial)}}}_blur(t,n){this._blurMaterial===null&&(this._blurMaterial=pw());const a=this._blurMaterial,s=a.uniforms,u=this._sourceTarget;s.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,s.envMap.value=u.texture,this._renderCube(t,0,a),s.envMap.value=t.texture,this._renderCube(u,0,a)}}function Yy(o,t,n){return new Pg(o,{minFilter:ls,generateMipmaps:t,type:Xa,colorSpace:Ad,depthBuffer:n})}function mc(o,t,n){return new Er({name:o,uniforms:t,vertexShader:Ae.cube_vert,fragmentShader:n,side:xi,blending:xl,depthTest:!1,depthWrite:!1})}function dw(){return mc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${EE}u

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
	`)}function hw(){return mc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:TE}},`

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
	`)}function pw(){return mc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lw}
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
	`)}function jy(){return mc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zy(){return mc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function mw(o){let t=new WeakMap,n=new WeakMap,a=null;function s(v,x=!1){return v==null?null:x?c(v):u(v)}function u(v){if(v&&v.isTexture){const x=v.mapping;if(x===Em||x===Tm)if(t.has(v)){const b=t.get(v).texture;return d(b,v.mapping)}else{const b=v.image;if(b&&b.height>0){const M=new Pg(b.height);return M.fromEquirectangularTexture(o,v),t.set(v,M),v.addEventListener("dispose",m),d(M.texture,v.mapping)}else return null}}return v}function c(v){if(v&&v.isTexture&&v.isPMREMTexture!==!0){const x=v.mapping,b=x===Em||x===Tm,M=x===bl||x===Ku;if(b||M){let S=n.get(v);const E=S!==void 0?S.texture.pmremVersion:0;if(v.isRenderTargetTexture&&v.pmremVersion!==E)return a===null&&(a=new Nd(o)),S=b?a.fromEquirectangular(v,S):a.fromCubemap(v,S),S.texture.pmremVersion=v.pmremVersion,n.set(v,S),S.texture;if(S!==void 0)return S.texture;{const R=v.image;return b&&R&&R.height>0||M&&R&&p(R)?(a===null&&(a=new Nd(o)),S=b?a.fromEquirectangular(v):a.fromCubemap(v),S.texture.pmremVersion=v.pmremVersion,n.set(v,S),v.addEventListener("dispose",g),S.texture):null}}}return v}function d(v,x){return x===Em?v.mapping=bl:x===Tm&&(v.mapping=Ku),v}function p(v){let x=0;const b=6;for(let M=0;M<b;M++)v[M]!==void 0&&x++;return x===b}function m(v){const x=v.target;x.removeEventListener("dispose",m);const b=t.get(x);b!==void 0&&(t.delete(x),b.dispose())}function g(v){const x=v.target;x.removeEventListener("dispose",g);const b=n.get(x);b!==void 0&&(n.delete(x),b.dispose())}function _(){t=new WeakMap,n=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:s,dispose:_}}function gw(o){const t={};function n(a){if(t[a]!==void 0)return t[a];const s=o.getExtension(a);return t[a]=s,s}return{has:function(a){return n(a)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(a){const s=n(a);return s===null&&vd("WebGLRenderer: "+a+" extension not supported."),s}}}function _w(o,t,n,a){const s={},u=new WeakMap,c=new FinalizationRegistry(b=>delete s[b]);function d(b){p(b.target)}function p(b){b.index!==null&&t.remove(b.index);for(const S in b.attributes)t.remove(b.attributes[S]);b.removeEventListener("dispose",d),delete s[b.id],c.unregister(b);const M=u.get(b);M&&(t.remove(M),u.delete(b)),a.releaseStatesOfGeometry(b),b.isInstancedBufferGeometry===!0&&delete b._maxInstanceCount,n.memory.geometries--}function m(b,M){return s[M.id]!==void 0||(M.addEventListener("dispose",d),s[M.id]=new WeakRef(M),c.register(M,M.id,M),n.memory.geometries++),M}function g(b){const M=b.attributes;for(const S in M)t.update(M[S],o.ARRAY_BUFFER)}function _(b){const M=b.index,S=b.attributes.position;let E=0;if(S===void 0)return;const R=M!==null?M.array.length:S.array.length/3-1,U=S.count>=65535?hE:dE,C=new U(Math.ceil(R/3)*6,1),P=C.array;if(M!==null){const T=M.array;E=M.version;for(let w=0,z=0;w<R;w+=3){const B=T[w+0],q=T[w+1],Q=T[w+2];P[z++]=B,P[z++]=q,P[z++]=q,P[z++]=Q,P[z++]=Q,P[z++]=B}}else{E=S.version;for(let T=0,w=0;T<R;T+=3){const z=T+0,B=T+1,q=T+2;P[w++]=z,P[w++]=B,P[w++]=B,P[w++]=q,P[w++]=q,P[w++]=z}}C.version=E;const F=u.get(b);F&&t.remove(F),u.set(b,C)}function v(b){const M=u.get(b);if(M){const S=b.index;S!==null&&M.version<S.version&&_(b)}else _(b);return u.get(b)}function x(){for(const b in s){const M=s[b].deref();M!==void 0&&p(M)}}return{get:m,update:g,getWireframeAttribute:v,dispose:x}}function vw(o,t,n){let a;function s(_){a=_}let u,c;function d(_){u=_.type,c=_.bytesPerElement}function p(_,v){o.drawElements(a,v,u,_*c),n.update(v,a,1)}function m(_,v,x){x!==0&&(o.drawElementsInstanced(a,v,u,_*c,x),n.update(v,a,x))}function g(_,v,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,v,0,u,_,0,x);let M=0;for(let S=0;S<x;S++)M+=v[S];n.update(M,a,1)}this.setMode=s,this.setIndex=d,this.render=p,this.renderInstances=m,this.renderMultiDraw=g}function xw(o){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function a(u,c,d){switch(n.calls++,c){case o.TRIANGLES:n.triangles+=d*(u/3);break;case o.LINES:n.lines+=d*(u/2);break;case o.LINE_STRIP:n.lines+=d*(u-1);break;case o.LINE_LOOP:n.lines+=d*u;break;case o.POINTS:n.points+=d*u;break;default:ke("WebGLInfo: Unknown draw mode:",c);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:a}}function Sw(o,t,n){const a=new WeakMap,s=new Ln;function u(c,d,p){const m=c.morphTargetInfluences,g=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,_=g!==void 0?g.length:0;let v=a.get(d);if(v===void 0||v.count!==_){let z=function(){T.dispose(),a.delete(d),d.removeEventListener("dispose",z)};v!==void 0&&v.texture.dispose();const x=d.morphAttributes.position!==void 0,b=d.morphAttributes.normal!==void 0,M=d.morphAttributes.color!==void 0,S=d.morphAttributes.position||[],E=d.morphAttributes.normal||[],R=d.morphAttributes.color||[];let U=0;x===!0&&(U=1),b===!0&&(U=2),M===!0&&(U=3);let C=d.attributes.position.count*U,P=1;C>t.maxTextureSize&&(P=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const F=new Float32Array(C*P*4*_),T=new uE(F,C,P,_);T.type=Ba,T.needsUpdate=!0;const w=U*4;for(let B=0;B<_;B++){const q=S[B],Q=E[B],at=R[B],G=C*P*4*B;for(let $=0;$<q.count;$++){const V=$*w;x===!0&&(s.fromBufferAttribute(q,$),F[G+V+0]=s.x,F[G+V+1]=s.y,F[G+V+2]=s.z,F[G+V+3]=0),b===!0&&(s.fromBufferAttribute(Q,$),F[G+V+4]=s.x,F[G+V+5]=s.y,F[G+V+6]=s.z,F[G+V+7]=0),M===!0&&(s.fromBufferAttribute(at,$),F[G+V+8]=s.x,F[G+V+9]=s.y,F[G+V+10]=s.z,F[G+V+11]=at.itemSize===4?s.w:1)}}v={count:_,texture:T,size:new Ye(C,P)},a.set(d,v),d.addEventListener("dispose",z)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",c.morphTexture,n);else{let x=0;for(let M=0;M<m.length;M++)x+=m[M];const b=d.morphTargetsRelative?1:1-x;p.getUniforms().setValue(o,"morphTargetBaseInfluence",b),p.getUniforms().setValue(o,"morphTargetInfluences",m)}p.getUniforms().setValue(o,"morphTargetsTexture",v.texture,n),p.getUniforms().setValue(o,"morphTargetsTextureSize",v.size)}return{update:u}}function yw(o,t,n,a,s){let u=new WeakMap;function c(m){const g=s.render.frame,_=m.geometry,v=t.get(m,_);if(u.get(v)!==g&&(t.update(v),u.set(v,g)),m.isInstancedMesh&&(m.hasEventListener("dispose",p)===!1&&m.addEventListener("dispose",p),u.get(m)!==g&&(n.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&n.update(m.instanceColor,o.ARRAY_BUFFER),u.set(m,g))),m.isSkinnedMesh){const x=m.skeleton;u.get(x)!==g&&(x.update(),u.set(x,g))}return v}function d(){u=new WeakMap}function p(m){const g=m.target;g.removeEventListener("dispose",p),a.releaseStatesOfObject(g),n.remove(g.instanceMatrix),g.instanceColor!==null&&n.remove(g.instanceColor)}return{update:c,dispose:d}}const Mw={[qM]:"LINEAR_TONE_MAPPING",[WM]:"REINHARD_TONE_MAPPING",[YM]:"CINEON_TONE_MAPPING",[yg]:"ACES_FILMIC_TONE_MAPPING",[ZM]:"AGX_TONE_MAPPING",[KM]:"NEUTRAL_TONE_MAPPING",[jM]:"CUSTOM_TONE_MAPPING"};function Ew(o,t,n,a,s,u){const c=new Va(t,n,{type:o,depthBuffer:s,stencilBuffer:u,samples:a?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let d=null,p=null,m=null;const g=new Ar;g.setAttribute("position",new yr([-1,3,0,-1,-1,0,3,-1,0],3)),g.setAttribute("uv",new yr([0,2,0,0,2,0],2));const _=new cC({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),v=new Mr(g,_),x=new SE(-1,1,1,-1,0,1);let b=null,M=null,S=!1,E,R=null,U=[],C=!1;this.setSize=function(P,F){c.setSize(P,F),d!==null&&d.setSize(P,F),p!==null&&p.setSize(P,F);for(let T=0;T<U.length;T++){const w=U[T];w.setSize&&w.setSize(P,F)}},this.setEffects=function(P){U=P,C=U.length>0&&U[0].isRenderPass===!0;const F=c.width,T=c.height;U.length>0&&d===null&&(d=new Va(F,T,{type:Xa,depthBuffer:!1,stencilBuffer:!1}),p=new Va(F,T,{type:Xa,depthBuffer:!1,stencilBuffer:!1}));const w=s===!0&&U.some(z=>z.needsDepthTexture===!0);w!==(c.depthTexture!==null)&&(w===!0&&m===null&&(m=new Rl(F,T),u===!0&&(m.format=us,m.type=Al)),c.dispose(),c.depthTexture=w?m:null,c.resolveDepthBuffer=w,c.storeMultisampledDepthBuffer=w);for(let z=0;z<U.length;z++){const B=U[z];B.setSize&&B.setSize(F,T),w&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(m)}},this.begin=function(P,F){if(S||P.toneMapping===vr&&U.length===0)return!1;if(R=F,F!==null){const T=F.width,w=F.height;(c.width!==T||c.height!==w)&&this.setSize(T,w)}return C===!1&&P.setRenderTarget(c),E=P.toneMapping,P.toneMapping=vr,!0},this.hasRenderPass=function(){return C},this.end=function(P,F){P.toneMapping=E,S=!0;let T=c,w=d;for(let z=0;z<U.length;z++){const B=U[z];B.enabled!==!1&&(B.render(P,w,T,F),B.needsSwap!==!1&&(T=w,w=w===d?p:d))}if(b!==P.outputColorSpace||M!==P.toneMapping){b=P.outputColorSpace,M=P.toneMapping,_.defines={},Fe.getTransfer(b)===tn&&(_.defines.SRGB_TRANSFER="");const z=Mw[M];z&&(_.defines[z]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=T.texture,P.setRenderTarget(R),P.render(v,x),R=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){c.dispose(),d!==null&&d.dispose(),p!==null&&p.dispose(),g.dispose(),_.dispose()}}const bE=new Jn,AE=new Rl(1,1),RE=new gE(1),CE=new uE,wE=new HR,NE=new mE,Ky=[],Qy=[],Jy=new Float32Array(16),$y=new Float32Array(9),tM=new Float32Array(4);function Il(o,t,n){const a=o[0];if(a<=0||a>0)return o;const s=t*n;let u=Ky[s];if(u===void 0&&(u=new Float32Array(s),Ky[s]=u),t!==0){a.toArray(u,0);for(let c=1,d=0;c!==t;++c)d+=n,o[c].toArray(u,d)}return u}function In(o,t){if(o.length!==t.length)return!1;for(let n=0,a=o.length;n<a;n++)if(o[n]!==t[n])return!1;return!0}function Fn(o,t){for(let n=0,a=t.length;n<a;n++)o[n]=t[n]}function Gd(o,t){let n=Qy[t];n===void 0&&(n=new Int32Array(t),Qy[t]=n);for(let a=0;a!==t;++a)n[a]=o.allocateTextureUnit();return n}function Tw(o,t){const n=this.cache;n[0]!==t&&(o.uniform1f(this.addr,t),n[0]=t)}function bw(o,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(In(n,t))return;o.uniform2fv(this.addr,t),Fn(n,t)}}function Aw(o,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(In(n,t))return;o.uniform3fv(this.addr,t),Fn(n,t)}}function Rw(o,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(In(n,t))return;o.uniform4fv(this.addr,t),Fn(n,t)}}function Cw(o,t){const n=this.cache,a=t.elements;if(a===void 0){if(In(n,t))return;o.uniformMatrix2fv(this.addr,!1,t),Fn(n,t)}else{if(In(n,a))return;tM.set(a),o.uniformMatrix2fv(this.addr,!1,tM),Fn(n,a)}}function ww(o,t){const n=this.cache,a=t.elements;if(a===void 0){if(In(n,t))return;o.uniformMatrix3fv(this.addr,!1,t),Fn(n,t)}else{if(In(n,a))return;$y.set(a),o.uniformMatrix3fv(this.addr,!1,$y),Fn(n,a)}}function Nw(o,t){const n=this.cache,a=t.elements;if(a===void 0){if(In(n,t))return;o.uniformMatrix4fv(this.addr,!1,t),Fn(n,t)}else{if(In(n,a))return;Jy.set(a),o.uniformMatrix4fv(this.addr,!1,Jy),Fn(n,a)}}function Dw(o,t){const n=this.cache;n[0]!==t&&(o.uniform1i(this.addr,t),n[0]=t)}function Lw(o,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(In(n,t))return;o.uniform2iv(this.addr,t),Fn(n,t)}}function Uw(o,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(In(n,t))return;o.uniform3iv(this.addr,t),Fn(n,t)}}function Ow(o,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(In(n,t))return;o.uniform4iv(this.addr,t),Fn(n,t)}}function Pw(o,t){const n=this.cache;n[0]!==t&&(o.uniform1ui(this.addr,t),n[0]=t)}function Iw(o,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(In(n,t))return;o.uniform2uiv(this.addr,t),Fn(n,t)}}function Fw(o,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(In(n,t))return;o.uniform3uiv(this.addr,t),Fn(n,t)}}function zw(o,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(In(n,t))return;o.uniform4uiv(this.addr,t),Fn(n,t)}}function Vd(o){return o.version===0&&(o.compareFunction=oE,o.needsUpdate=!0),o}function Bw(o,t,n){const a=this.cache,s=n.allocateTextureUnit();a[0]!==s&&(o.uniform1i(this.addr,s),a[0]=s);let u;this.type===o.SAMPLER_2D_SHADOW?u=Vd(AE):u=bE,n.setTexture2D(t||u,s)}function Hw(o,t,n){const a=this.cache,s=n.allocateTextureUnit();a[0]!==s&&(o.uniform1i(this.addr,s),a[0]=s),n.setTexture3D(t||wE,s)}function Gw(o,t,n){const a=this.cache,s=n.allocateTextureUnit();a[0]!==s&&(o.uniform1i(this.addr,s),a[0]=s);let u;this.type===o.SAMPLER_CUBE_SHADOW?u=Vd(RE):u=NE,n.setTextureCube(t||u,s)}function Vw(o,t,n){const a=this.cache,s=n.allocateTextureUnit();a[0]!==s&&(o.uniform1i(this.addr,s),a[0]=s),n.setTexture2DArray(t||CE,s)}function kw(o){switch(o){case 5126:return Tw;case 35664:return bw;case 35665:return Aw;case 35666:return Rw;case 35674:return Cw;case 35675:return ww;case 35676:return Nw;case 5124:case 35670:return Dw;case 35667:case 35671:return Lw;case 35668:case 35672:return Uw;case 35669:case 35673:return Ow;case 5125:return Pw;case 36294:return Iw;case 36295:return Fw;case 36296:return zw;case 35678:case 36198:case 36298:case 36306:case 35682:return Bw;case 35679:case 36299:case 36307:return Hw;case 35680:case 36300:case 36308:case 36293:return Gw;case 36289:case 36303:case 36311:case 36292:return Vw}}function Xw(o,t){o.uniform1fv(this.addr,t)}function qw(o,t){const n=Il(t,this.size,2);o.uniform2fv(this.addr,n)}function Ww(o,t){const n=Il(t,this.size,3);o.uniform3fv(this.addr,n)}function Yw(o,t){const n=Il(t,this.size,4);o.uniform4fv(this.addr,n)}function jw(o,t){const n=Il(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,n)}function Zw(o,t){const n=Il(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,n)}function Kw(o,t){const n=Il(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,n)}function Qw(o,t){o.uniform1iv(this.addr,t)}function Jw(o,t){o.uniform2iv(this.addr,t)}function $w(o,t){o.uniform3iv(this.addr,t)}function tN(o,t){o.uniform4iv(this.addr,t)}function eN(o,t){o.uniform1uiv(this.addr,t)}function nN(o,t){o.uniform2uiv(this.addr,t)}function iN(o,t){o.uniform3uiv(this.addr,t)}function aN(o,t){o.uniform4uiv(this.addr,t)}function rN(o,t,n){const a=this.cache,s=t.length,u=Gd(n,s);In(a,u)||(o.uniform1iv(this.addr,u),Fn(a,u));let c;this.type===o.SAMPLER_2D_SHADOW?c=Vd(AE):c=bE;for(let d=0;d!==s;++d)n.setTexture2D(t[d]||c,u[d])}function sN(o,t,n){const a=this.cache,s=t.length,u=Gd(n,s);In(a,u)||(o.uniform1iv(this.addr,u),Fn(a,u));for(let c=0;c!==s;++c)n.setTexture3D(t[c]||wE,u[c])}function oN(o,t,n){const a=this.cache,s=t.length,u=Gd(n,s);In(a,u)||(o.uniform1iv(this.addr,u),Fn(a,u));let c;this.type===o.SAMPLER_CUBE_SHADOW?c=Vd(RE):c=NE;for(let d=0;d!==s;++d)n.setTextureCube(t[d]||c,u[d])}function lN(o,t,n){const a=this.cache,s=t.length,u=Gd(n,s);In(a,u)||(o.uniform1iv(this.addr,u),Fn(a,u));for(let c=0;c!==s;++c)n.setTexture2DArray(t[c]||CE,u[c])}function uN(o){switch(o){case 5126:return Xw;case 35664:return qw;case 35665:return Ww;case 35666:return Yw;case 35674:return jw;case 35675:return Zw;case 35676:return Kw;case 5124:case 35670:return Qw;case 35667:case 35671:return Jw;case 35668:case 35672:return $w;case 35669:case 35673:return tN;case 5125:return eN;case 36294:return nN;case 36295:return iN;case 36296:return aN;case 35678:case 36198:case 36298:case 36306:case 35682:return rN;case 35679:case 36299:case 36307:return sN;case 35680:case 36300:case 36308:case 36293:return oN;case 36289:case 36303:case 36311:case 36292:return lN}}class cN{constructor(t,n,a){this.id=t,this.addr=a,this.cache=[],this.type=n.type,this.setValue=kw(n.type)}}class fN{constructor(t,n,a){this.id=t,this.addr=a,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=uN(n.type)}}class dN{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,a){const s=this.seq;for(let u=0,c=s.length;u!==c;++u){const d=s[u];d.setValue(t,n[d.id],a)}}}const Km=/(\w+)(\])?(\[|\.)?/g;function eM(o,t){o.seq.push(t),o.map[t.id]=t}function hN(o,t,n){const a=o.name,s=a.length;for(Km.lastIndex=0;;){const u=Km.exec(a),c=Km.lastIndex;let d=u[1];const p=u[2]==="]",m=u[3];if(p&&(d=d|0),m===void 0||m==="["&&c+2===s){eM(n,m===void 0?new cN(d,o,t):new fN(d,o,t));break}else{let _=n.map[d];_===void 0&&(_=new dN(d),eM(n,_)),n=_}}}class xd{constructor(t,n){this.seq=[],this.map={};const a=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let c=0;c<a;++c){const d=t.getActiveUniform(n,c),p=t.getUniformLocation(n,d.name);hN(d,p,this)}const s=[],u=[];for(const c of this.seq)c.type===t.SAMPLER_2D_SHADOW||c.type===t.SAMPLER_CUBE_SHADOW||c.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(c):u.push(c);s.length>0&&(this.seq=s.concat(u))}setValue(t,n,a,s){const u=this.map[n];u!==void 0&&u.setValue(t,a,s)}setOptional(t,n,a){const s=n[a];s!==void 0&&this.setValue(t,a,s)}static upload(t,n,a,s){for(let u=0,c=n.length;u!==c;++u){const d=n[u],p=a[d.id];p.needsUpdate!==!1&&d.setValue(t,p.value,s)}}static seqWithValue(t,n){const a=[];for(let s=0,u=t.length;s!==u;++s){const c=t[s];c.id in n&&a.push(c)}return a}}function nM(o,t,n){const a=o.createShader(t);return o.shaderSource(a,n),o.compileShader(a),a}const pN=37297;let mN=0;function gN(o,t){const n=o.split(`
`),a=[],s=Math.max(t-6,0),u=Math.min(t+6,n.length);for(let c=s;c<u;c++){const d=c+1;a.push(`${d===t?">":" "} ${d}: ${n[c]}`)}return a.join(`
`)}const iM=new Se;function _N(o){Fe._getMatrix(iM,Fe.workingColorSpace,o);const t=`mat3( ${iM.elements.map(n=>n.toFixed(4))} )`;switch(Fe.getTransfer(o)){case Rd:return[t,"LinearTransferOETF"];case tn:return[t,"sRGBTransferOETF"];default:return he("WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function aM(o,t,n){const a=o.getShaderParameter(t,o.COMPILE_STATUS),u=(o.getShaderInfoLog(t)||"").trim();if(a&&u==="")return"";const c=/ERROR: 0:(\d+)/.exec(u);if(c){const d=parseInt(c[1]);return n.toUpperCase()+`

`+u+`

`+gN(o.getShaderSource(t),d)}else return u}function vN(o,t){const n=_N(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const xN={[qM]:"Linear",[WM]:"Reinhard",[YM]:"Cineon",[yg]:"ACESFilmic",[ZM]:"AgX",[KM]:"Neutral",[jM]:"Custom"};function SN(o,t){const n=xN[t];return n===void 0?(he("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const ud=new pt;function yN(){Fe.getLuminanceCoefficients(ud);const o=ud.x.toFixed(4),t=ud.y.toFixed(4),n=ud.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function MN(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bu).join(`
`)}function EN(o){const t=[];for(const n in o){const a=o[n];a!==!1&&t.push("#define "+n+" "+a)}return t.join(`
`)}function TN(o,t){const n={},a=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let s=0;s<a;s++){const u=o.getActiveAttrib(t,s),c=u.name;let d=1;u.type===o.FLOAT_MAT2&&(d=2),u.type===o.FLOAT_MAT3&&(d=3),u.type===o.FLOAT_MAT4&&(d=4),n[c]={type:u.type,location:o.getAttribLocation(t,c),locationSize:d}}return n}function Bu(o){return o!==""}function rM(o,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function sM(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const bN=/^[ \t]*#include +<([\w\d./]+)>/gm;function tg(o){return o.replace(bN,AN)}function AN(o,t){const n=Ae[t];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return tg(n)}const RN=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function oM(o){return o.replace(RN,CN)}function CN(o,t,n,a){let s="";for(let u=parseInt(t);u<parseInt(n);u++)s+=a.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return s}function lM(o){let t=`precision ${o.precision} float;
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
#define LOW_PRECISION`),t}const wN={[hd]:"SHADOWMAP_TYPE_PCF",[zu]:"SHADOWMAP_TYPE_VSM"};function NN(o){return wN[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const DN={[Ku]:"ENVMAP_MODE_REFRACTION"};function LN(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":DN[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const UN={[XM]:"ENVMAP_BLENDING_MULTIPLY",[mR]:"ENVMAP_BLENDING_MIX",[gR]:"ENVMAP_BLENDING_ADD"};function ON(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":UN[o.combine]||"ENVMAP_BLENDING_NONE"}function PN(o,t,n,a){const s=o.getContext(),u=n.defines;let c=n.vertexShader,d=n.fragmentShader;const p=NN(n),m=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",g=LN(n),_=ON(n),v=MN(n),x=EN(u),b=s.createProgram();let M,S,E=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(M=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x].filter(Bu).join(`
`),M.length>0&&(M+=`
`),S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x].filter(Bu).join(`
`),S.length>0&&(S+=`
`)):(M=[lM(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+g:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bu).join(`
`),S=[lM(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+m:"",n.envMap?"#define "+g:"",n.envMap?"#define "+_:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==vr?"#define TONE_MAPPING":"",n.toneMapping!==vr?Ae.tonemapping_pars_fragment:"",n.toneMapping!==vr?SN("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ae.colorspace_pars_fragment,vN("linearToOutputTexel",n.outputColorSpace),yN(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Bu).join(`
`)),c=tg(c),c=rM(c,n),c=sM(c,n),d=tg(d),d=rM(d,n),d=sM(d,n),c=oM(c),d=oM(d),n.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,M=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,S=["#define varying in",n.glslVersion===xy?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===xy?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const R=E+M+c,U=E+S+d,C=nM(s,s.VERTEX_SHADER,R),P=nM(s,s.FRAGMENT_SHADER,U);s.attachShader(b,C),s.attachShader(b,P),n.index0AttributeName!==void 0?s.bindAttribLocation(b,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function F(B){if(o.debug.checkShaderErrors){const q=s.getProgramInfoLog(b)||"",Q=s.getShaderInfoLog(C)||"",at=s.getShaderInfoLog(P)||"",G=q.trim(),$=Q.trim(),V=at.trim();let k=!0,st=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(k=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(s,b,C,P);else{const nt=aM(s,C,"vertex"),ut=aM(s,P,"fragment");ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+G+`
`+nt+`
`+ut)}else G!==""?he("WebGLProgram: Program Info Log:",G):($===""||V==="")&&(st=!1);st&&(B.diagnostics={runnable:k,programLog:G,vertexShader:{log:$,prefix:M},fragmentShader:{log:V,prefix:S}})}s.deleteShader(C),s.deleteShader(P),T=new xd(s,b),w=TN(s,b)}let T;this.getUniforms=function(){return T===void 0&&F(this),T};let w;this.getAttributes=function(){return w===void 0&&F(this),w};let z=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(b,pN)),z},this.destroy=function(){a.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=mN++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=C,this.fragmentShader=P,this}let IN=0;class FN{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,a){const s=this._getShaderCacheForMaterial(t);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const a of n)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let a=n.get(t);return a===void 0&&(a=new Set,n.set(t,a)),a}_getShaderStage(t){const n=this.shaderCache;let a=n.get(t);return a===void 0&&(a=new zN(t),n.set(t,a)),a}}class zN{constructor(t){this.id=IN++,this.code=t,this.usedTimes=0}}function BN(o){return o===ao||o===Td||o===bd}function HN(o,t,n,a,s,u){const c=new Ng,d=new FN,p=new Set,m=[],g=new Map,_=a.logarithmicDepthBuffer,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return p.add(T),T===0?"uv":`uv${T}`}function b(T,w,z,B,q,Q){const at=B.fog,G=q.geometry,$=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?B.environment:null,V=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap,k=t.get(T.envMap||$,V),st=v[T.type];let nt=a.precision;T.precision!==null&&(nt=a.getMaxPrecision(T.precision),nt!==T.precision&&he("WebGLProgram.getParameters:",T.precision,"not supported, using",nt,"instead."));const ut=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,yt=ut!==void 0?ut.length:0;let Ht=0;G.morphAttributes.position!==void 0&&(Ht=1),G.morphAttributes.normal!==void 0&&(Ht=2),G.morphAttributes.color!==void 0&&(Ht=3);let te,L,J,Mt;if(st){const qt=Ia[st];te=qt.vertexShader,L=qt.fragmentShader}else{te=T.vertexShader,L=T.fragmentShader;const qt=d.getVertexShaderStage(T),Xe=d.getFragmentShaderStage(T);d.update(T,qt,Xe),J=qt.id,Mt=Xe.id}const At=o.getRenderTarget(),St=o.state.buffers.depth.getReversed(),Dt=q.isInstancedMesh===!0,Zt=q.isBatchedMesh===!0,Rt=!!T.map,Vt=!!T.matcap,ge=!!k,me=ge&&k.isPMREMTexture===!0,Ze=!!T.aoMap,Pe=!!T.lightMap,we=!!T.bumpMap&&T.wireframe===!1,re=!!T.normalMap,Nt=!!T.displacementMap,Yt=!!T.emissiveMap,ue=!!T.metalnessMap,Ee=!!T.roughnessMap,le=T.anisotropy>0,j=T.clearcoat>0,se=T.diffuseRoughness>0,Te=T.dispersion>0,be=T.retroreflectivity>0,Lt=T.iridescence>0,Le=T.sheen>0,ie=T.transmission>0,ht=le&&!!T.anisotropyMap,O=j&&!!T.clearcoatMap,A=j&&!!T.clearcoatNormalMap,Z=j&&!!T.clearcoatRoughnessMap,xt=se&&!!T.diffuseRoughnessMap,gt=Lt&&!!T.iridescenceMap,Ct=Lt&&!!T.iridescenceThicknessMap,Pt=Le&&!!T.sheenColorMap,dt=Le&&!!T.sheenRoughnessMap,_t=!!T.specularMap,Ot=!!T.specularColorMap,X=!!T.specularIntensityMap,vt=ie&&!!T.transmissionMap,mt=ie&&!!T.thicknessMap,zt=!!T.gradientMap,Ut=!!T.alphaMap,Bt=T.alphaTest>0,ne=!!T.alphaHash,oe=!!T.extensions;let wt=vr;T.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(wt=o.toneMapping);const Kt=me?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,_e={shaderID:st,shaderType:T.type,shaderName:T.name,vertexShader:te,fragmentShader:L,defines:T.defines,customVertexShaderID:J,customFragmentShaderID:Mt,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:nt,batching:Zt,batchingColor:Zt&&q._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&q.instanceColor!==null,instancingMorph:Dt&&q.morphTexture!==null,outputColorSpace:At===null?o.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:Fe.workingColorSpace,alphaToCoverage:!!T.alphaToCoverage,map:Rt,matcap:Vt,envMap:ge,envMapMode:ge&&k.mapping,envMapPMREM:me,envMapMaxLod:me?Kt.length-1:null,envMapSize:me?Kt[0].width:null,aoMap:Ze,lightMap:Pe,bumpMap:we,normalMap:re,displacementMap:Nt,emissiveMap:Yt,normalMapObjectSpace:re&&T.normalMapType===xR,normalMapTangentSpace:re&&T.normalMapType===vy,packedNormalMap:re&&T.normalMapType===vy&&BN(T.normalMap.format),metalnessMap:ue,roughnessMap:Ee,anisotropy:le,anisotropyMap:ht,clearcoat:j,clearcoatMap:O,clearcoatNormalMap:A,clearcoatRoughnessMap:Z,diffuseRoughness:se,diffuseRoughnessMap:xt,dispersion:Te,retroreflection:be,iridescence:Lt,iridescenceMap:gt,iridescenceThicknessMap:Ct,sheen:Le,sheenColorMap:Pt,sheenRoughnessMap:dt,specularMap:_t,specularColorMap:Ot,specularIntensityMap:X,transmission:ie,transmissionMap:vt,thicknessMap:mt,gradientMap:zt,opaque:T.transparent===!1&&T.blending===Xu&&T.alphaToCoverage===!1,alphaMap:Ut,alphaTest:Bt,alphaHash:ne,combine:T.combine,mapUv:Rt&&x(T.map.channel),aoMapUv:Ze&&x(T.aoMap.channel),lightMapUv:Pe&&x(T.lightMap.channel),bumpMapUv:we&&x(T.bumpMap.channel),normalMapUv:re&&x(T.normalMap.channel),displacementMapUv:Nt&&x(T.displacementMap.channel),emissiveMapUv:Yt&&x(T.emissiveMap.channel),metalnessMapUv:ue&&x(T.metalnessMap.channel),roughnessMapUv:Ee&&x(T.roughnessMap.channel),anisotropyMapUv:ht&&x(T.anisotropyMap.channel),clearcoatMapUv:O&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:A&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&x(T.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xt&&x(T.diffuseRoughnessMap.channel),iridescenceMapUv:gt&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:dt&&x(T.sheenRoughnessMap.channel),specularMapUv:_t&&x(T.specularMap.channel),specularColorMapUv:Ot&&x(T.specularColorMap.channel),specularIntensityMapUv:X&&x(T.specularIntensityMap.channel),transmissionMapUv:vt&&x(T.transmissionMap.channel),thicknessMapUv:mt&&x(T.thicknessMap.channel),alphaMapUv:Ut&&x(T.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(re||le),vertexNormals:!!G.attributes.normal,vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!G.attributes.uv&&(Rt||Ut),fog:!!at,useFog:T.fog===!0,fogExp2:!!at&&at.isFogExp2,flatShading:T.wireframe===!1&&(T.flatShading===!0||G.attributes.normal===void 0&&re===!1&&(T.isMeshLambertMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isMeshPhysicalMaterial)),sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:St,skinning:q.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Ht,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:Q.filter(qt=>qt.texture!==null).length,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:T.dithering,shadowMapEnabled:o.shadowMap.enabled&&z.length>0,shadowMapType:o.shadowMap.type,toneMapping:wt,decodeVideoTexture:Rt&&T.map.isVideoTexture===!0&&Fe.getTransfer(T.map.colorSpace)===tn,decodeVideoTextureEmissive:Yt&&T.emissiveMap.isVideoTexture===!0&&Fe.getTransfer(T.emissiveMap.colorSpace)===tn,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===mr,flipSided:T.side===xi,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:oe&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&T.extensions.multiDraw===!0||Zt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return _e.vertexUv1s=p.has(1),_e.vertexUv2s=p.has(2),_e.vertexUv3s=p.has(3),p.clear(),_e}function M(T){const w=[];if(T.shaderID?w.push(T.shaderID):(w.push(T.customVertexShaderID),w.push(T.customFragmentShaderID)),T.defines!==void 0)for(const z in T.defines)w.push(z),w.push(T.defines[z]);return T.isRawShaderMaterial===!1&&(S(w,T),E(w,T),w.push(o.outputColorSpace)),w.push(T.customProgramCacheKey),w.join()}function S(T,w){T.push(w.precision),T.push(w.outputColorSpace),T.push(w.envMapMode),T.push(w.envMapPMREM),T.push(w.envMapMaxLod),T.push(w.envMapSize),T.push(w.mapUv),T.push(w.alphaMapUv),T.push(w.lightMapUv),T.push(w.aoMapUv),T.push(w.bumpMapUv),T.push(w.normalMapUv),T.push(w.displacementMapUv),T.push(w.emissiveMapUv),T.push(w.metalnessMapUv),T.push(w.roughnessMapUv),T.push(w.anisotropyMapUv),T.push(w.clearcoatMapUv),T.push(w.clearcoatNormalMapUv),T.push(w.clearcoatRoughnessMapUv),T.push(w.diffuseRoughnessMapUv),T.push(w.iridescenceMapUv),T.push(w.iridescenceThicknessMapUv),T.push(w.sheenColorMapUv),T.push(w.sheenRoughnessMapUv),T.push(w.specularMapUv),T.push(w.specularColorMapUv),T.push(w.specularIntensityMapUv),T.push(w.transmissionMapUv),T.push(w.thicknessMapUv),T.push(w.combine),T.push(w.fogExp2),T.push(w.sizeAttenuation),T.push(w.morphTargetsCount),T.push(w.numSunLights),T.push(w.numDirLights),T.push(w.numPointLights),T.push(w.numSpotLights),T.push(w.numSpotLightMaps),T.push(w.numHemiLights),T.push(w.numRectAreaLights),T.push(w.numSunLightShadows),T.push(w.numDirLightShadows),T.push(w.numPointLightShadows),T.push(w.numSpotLightShadows),T.push(w.numSpotLightShadowsWithMaps),T.push(w.numLightProbes),T.push(w.numLightProbeGrids),T.push(w.shadowMapType),T.push(w.toneMapping),T.push(w.numClippingPlanes),T.push(w.numClipIntersection),T.push(w.depthPacking)}function E(T,w){c.disableAll(),w.instancing&&c.enable(0),w.instancingColor&&c.enable(1),w.instancingMorph&&c.enable(2),w.matcap&&c.enable(3),w.envMap&&c.enable(4),w.normalMapObjectSpace&&c.enable(5),w.normalMapTangentSpace&&c.enable(6),w.clearcoat&&c.enable(7),w.iridescence&&c.enable(8),w.alphaTest&&c.enable(9),w.vertexColors&&c.enable(10),w.vertexAlphas&&c.enable(11),w.vertexUv1s&&c.enable(12),w.vertexUv2s&&c.enable(13),w.vertexUv3s&&c.enable(14),w.vertexTangents&&c.enable(15),w.anisotropy&&c.enable(16),w.alphaHash&&c.enable(17),w.batching&&c.enable(18),w.dispersion&&c.enable(19),w.retroreflection&&c.enable(24),w.diffuseRoughness&&c.enable(25),w.batchingColor&&c.enable(20),w.gradientMap&&c.enable(21),w.packedNormalMap&&c.enable(22),w.vertexNormals&&c.enable(23),T.push(c.mask),c.disableAll(),w.fog&&c.enable(0),w.useFog&&c.enable(1),w.flatShading&&c.enable(2),w.logarithmicDepthBuffer&&c.enable(3),w.reversedDepthBuffer&&c.enable(4),w.skinning&&c.enable(5),w.morphTargets&&c.enable(6),w.morphNormals&&c.enable(7),w.morphColors&&c.enable(8),w.premultipliedAlpha&&c.enable(9),w.shadowMapEnabled&&c.enable(10),w.doubleSided&&c.enable(11),w.flipSided&&c.enable(12),w.useDepthPacking&&c.enable(13),w.dithering&&c.enable(14),w.transmission&&c.enable(15),w.sheen&&c.enable(16),w.opaque&&c.enable(17),w.pointsUvs&&c.enable(18),w.decodeVideoTexture&&c.enable(19),w.decodeVideoTextureEmissive&&c.enable(20),w.alphaToCoverage&&c.enable(21),w.numLightProbeGrids>0&&c.enable(22),w.hasPositionAttribute&&c.enable(23),T.push(c.mask)}function R(T){const w=v[T.type];let z;if(w){const B=Ia[w];z=oC.clone(B.uniforms)}else z=T.uniforms;return z}function U(T,w){let z=g.get(w);return z!==void 0?++z.usedTimes:(z=new PN(o,w,T,s),m.push(z),g.set(w,z)),z}function C(T){if(--T.usedTimes===0){const w=m.indexOf(T);m[w]=m[m.length-1],m.pop(),g.delete(T.cacheKey),T.destroy()}}function P(T){d.remove(T)}function F(){d.dispose()}return{getParameters:b,getProgramCacheKey:M,getUniforms:R,acquireProgram:U,releaseProgram:C,releaseShaderCache:P,programs:m,dispose:F}}function GN(){let o=new WeakMap;function t(c){return o.has(c)}function n(c){let d=o.get(c);return d===void 0&&(d={},o.set(c,d)),d}function a(c){o.delete(c)}function s(c,d,p){o.get(c)[d]=p}function u(){o=new WeakMap}return{has:t,get:n,remove:a,update:s,dispose:u}}function VN(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.materialVariant!==t.materialVariant?o.materialVariant-t.materialVariant:o.z!==t.z?o.z-t.z:o.id-t.id}function uM(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function cM(){const o=[];let t=0;const n=[],a=[],s=[];function u(){t=0,n.length=0,a.length=0,s.length=0}function c(v){let x=0;return v.isInstancedMesh&&(x+=2),v.isSkinnedMesh&&(x+=1),x}function d(v,x,b,M,S,E){let R=o[t];return R===void 0?(R={id:v.id,object:v,geometry:x,material:b,materialVariant:c(v),groupOrder:M,renderOrder:v.renderOrder,z:S,group:E},o[t]=R):(R.id=v.id,R.object=v,R.geometry=x,R.material=b,R.materialVariant=c(v),R.groupOrder=M,R.renderOrder=v.renderOrder,R.z=S,R.group=E),t++,R}function p(v,x,b,M,S,E,R){R.reversedDepth===!0&&(S=-S);const U=d(v,x,b,M,S,E);b.transmission>0?a.push(U):b.transparent===!0?s.push(U):n.push(U)}function m(v,x,b,M,S,E){const R=d(v,x,b,M,S,E);b.transmission>0?a.unshift(R):b.transparent===!0?s.unshift(R):n.unshift(R)}function g(v,x){n.length>1&&n.sort(v||VN),a.length>1&&a.sort(x||uM),s.length>1&&s.sort(x||uM)}function _(){for(let v=t,x=o.length;v<x;v++){const b=o[v];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:n,transmissive:a,transparent:s,init:u,push:p,unshift:m,finish:_,sort:g}}function kN(){let o=new WeakMap;function t(a,s){const u=o.get(a);let c;return u===void 0?(c=new cM,o.set(a,[c])):s>=u.length?(c=new cM,u.push(c)):c=u[s],c}function n(){o=new WeakMap}return{get:t,dispose:n}}function XN(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new pt,color:new Be};break;case"SpotLight":n={position:new pt,direction:new pt,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new pt,color:new Be,distance:0,decay:0};break;case"HemisphereLight":n={direction:new pt,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":n={color:new Be,position:new pt,halfWidth:new pt,halfHeight:new pt};break}return o[t.id]=n,n}}}function qN(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=n,n}}}let WN=0;function YN(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function jN(o){const t=new XN,n=qN(),a={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)a.probe.push(new pt);const s=new pt,u=new xn,c=new xn;function d(m){let g=0,_=0,v=0;for(let Q=0;Q<9;Q++)a.probe[Q].set(0,0,0);let x=0,b=0,M=0,S=0,E=0,R=0,U=0,C=0,P=0,F=0,T=0,w=0,z=0,B=0;m.sort(YN);for(let Q=0,at=m.length;Q<at;Q++){const G=m[Q],$=G.color,V=G.intensity,k=G.distance;let st=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===ao?st=G.shadow.map.texture:st=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)g+=$.r*V,_+=$.g*V,v+=$.b*V;else if(G.isLightProbe){for(let nt=0;nt<9;nt++)a.probe[nt].addScaledVector(G.sh.coefficients[nt],V);B++}else if(G.isSunLight){const nt=t.get(G);if(nt.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const ut=G.shadow,yt=n.get(G);yt.shadowIntensity=ut.intensity,yt.shadowBias=ut.bias,yt.shadowNormalBias=ut.normalBias,yt.shadowRadius=ut.radius,yt.shadowMapSize.copy(ut.mapSize).multiply(ut.getFrameExtents()),a.sunShadow[b]=yt,a.sunShadowMap[b]=st;const Ht=ut.getViewportCount();for(let te=0;te<Ht;te++)a.sunShadowMatrix[M+te]=ut.getMatrix(te),a.sunShadowCascade[M+te]=ut._cascadeData[te];M+=Ht,b++}a.sun[x]=nt,x++}else if(G.isDirectionalLight){const nt=t.get(G);if(nt.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const ut=G.shadow,yt=n.get(G);yt.shadowIntensity=ut.intensity,yt.shadowBias=ut.bias,yt.shadowNormalBias=ut.normalBias,yt.shadowRadius=ut.radius,yt.shadowMapSize=ut.mapSize,a.directionalShadow[S]=yt,a.directionalShadowMap[S]=st,a.directionalShadowMatrix[S]=G.shadow.matrix,P++}a.directional[S]=nt,S++}else if(G.isSpotLight){const nt=t.get(G);nt.position.setFromMatrixPosition(G.matrixWorld),nt.color.copy($).multiplyScalar(V),nt.distance=k,nt.coneCos=Math.cos(G.angle),nt.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),nt.decay=G.decay,a.spot[R]=nt;const ut=G.shadow;if(G.map&&(a.spotLightMap[w]=G.map,w++,ut.updateMatrices(G),G.castShadow&&z++),a.spotLightMatrix[R]=ut.matrix,G.castShadow){const yt=n.get(G);yt.shadowIntensity=ut.intensity,yt.shadowBias=ut.bias,yt.shadowNormalBias=ut.normalBias,yt.shadowRadius=ut.radius,yt.shadowMapSize=ut.mapSize,a.spotShadow[R]=yt,a.spotShadowMap[R]=st,T++}R++}else if(G.isRectAreaLight){const nt=t.get(G);nt.color.copy($).multiplyScalar(V),nt.halfWidth.set(G.width*.5,0,0),nt.halfHeight.set(0,G.height*.5,0),a.rectArea[U]=nt,U++}else if(G.isPointLight){const nt=t.get(G);if(nt.color.copy(G.color).multiplyScalar(G.intensity),nt.distance=G.distance,nt.decay=G.decay,G.castShadow){const ut=G.shadow,yt=n.get(G);yt.shadowIntensity=ut.intensity,yt.shadowBias=ut.bias,yt.shadowNormalBias=ut.normalBias,yt.shadowRadius=ut.radius,yt.shadowMapSize=ut.mapSize,yt.shadowCameraNear=ut.camera.near,yt.shadowCameraFar=ut.camera.far,a.pointShadow[E]=yt,a.pointShadowMap[E]=st,a.pointShadowMatrix[E]=G.shadow.matrix,F++}a.point[E]=nt,E++}else if(G.isHemisphereLight){const nt=t.get(G);nt.skyColor.copy(G.color).multiplyScalar(V),nt.groundColor.copy(G.groundColor).multiplyScalar(V),a.hemi[C]=nt,C++}}U>0&&(o.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=Wt.LTC_FLOAT_1,a.rectAreaLTC2=Wt.LTC_FLOAT_2):(a.rectAreaLTC1=Wt.LTC_HALF_1,a.rectAreaLTC2=Wt.LTC_HALF_2)),a.ambient[0]=g,a.ambient[1]=_,a.ambient[2]=v;const q=a.hash;(q.sunLength!==x||q.directionalLength!==S||q.pointLength!==E||q.spotLength!==R||q.rectAreaLength!==U||q.hemiLength!==C||q.numSunShadows!==b||q.numDirectionalShadows!==P||q.numPointShadows!==F||q.numSpotShadows!==T||q.numSpotMaps!==w||q.numLightProbes!==B)&&(a.sun.length=x,a.directional.length=S,a.spot.length=R,a.rectArea.length=U,a.point.length=E,a.hemi.length=C,a.sunShadow.length=b,a.sunShadowMap.length=b,a.sunShadowMatrix.length=M,a.sunShadowCascade.length=M,a.directionalShadow.length=P,a.directionalShadowMap.length=P,a.directionalShadowMatrix.length=P,a.pointShadow.length=F,a.pointShadowMap.length=F,a.pointShadowMatrix.length=F,a.spotShadow.length=T,a.spotShadowMap.length=T,a.spotLightMatrix.length=T+w-z,a.spotLightMap.length=w,a.numSpotLightShadowsWithMaps=z,a.numLightProbes=B,q.sunLength=x,q.directionalLength=S,q.pointLength=E,q.spotLength=R,q.rectAreaLength=U,q.hemiLength=C,q.numSunShadows=b,q.numDirectionalShadows=P,q.numPointShadows=F,q.numSpotShadows=T,q.numSpotMaps=w,q.numLightProbes=B,a.version=WN++)}function p(m,g){let _=0,v=0,x=0,b=0,M=0,S=0;const E=g.matrixWorldInverse;for(let R=0,U=m.length;R<U;R++){const C=m[R];if(C.isSunLight){const P=a.sun[_];P.direction.setFromMatrixPosition(C.matrixWorld),P.direction.transformDirection(E),_++}else if(C.isDirectionalLight){const P=a.directional[v];P.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(E),v++}else if(C.isSpotLight){const P=a.spot[b];P.position.setFromMatrixPosition(C.matrixWorld),P.position.applyMatrix4(E),P.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(E),b++}else if(C.isRectAreaLight){const P=a.rectArea[M];P.position.setFromMatrixPosition(C.matrixWorld),P.position.applyMatrix4(E),c.identity(),u.copy(C.matrixWorld),u.premultiply(E),c.extractRotation(u),P.halfWidth.set(C.width*.5,0,0),P.halfHeight.set(0,C.height*.5,0),P.halfWidth.applyMatrix4(c),P.halfHeight.applyMatrix4(c),M++}else if(C.isPointLight){const P=a.point[x];P.position.setFromMatrixPosition(C.matrixWorld),P.position.applyMatrix4(E),x++}else if(C.isHemisphereLight){const P=a.hemi[S];P.direction.setFromMatrixPosition(C.matrixWorld),P.direction.transformDirection(E),S++}}}return{setup:d,setupView:p,state:a}}function fM(o){const t=new jN(o),n=[],a=[],s=[];function u(_){g.camera=_,n.length=0,a.length=0,s.length=0}function c(_){_.isLightProbeGrid?s.push(_):n.push(_)}function d(_){a.push(_)}function p(){t.setup(n),s.sort((_,v)=>_.priority-v.priority||_.id-v.id)}function m(_){t.setupView(n,_)}const g={lightsArray:n,shadowsArray:a,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:u,state:g,setupLights:p,setupLightsView:m,pushLight:c,pushShadow:d}}function ZN(o){let t=new WeakMap;function n(s,u=0){const c=t.get(s);let d;return c===void 0?(d=new fM(o),t.set(s,[d])):u>=c.length?(d=new fM(o),c.push(d)):d=c[u],d}function a(){t=new WeakMap}return{get:n,dispose:a}}const KN=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,QN=`uniform sampler2D shadow_pass;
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
}`,JN=[new pt(1,0,0),new pt(-1,0,0),new pt(0,1,0),new pt(0,-1,0),new pt(0,0,1),new pt(0,0,-1)],$N=[new pt(0,-1,0),new pt(0,-1,0),new pt(0,0,1),new pt(0,0,-1),new pt(0,-1,0),new pt(0,-1,0)],dM=new xn,Iu=new pt,Qm=new pt;function tD(o,t,n){let a=new wd;const s=new Ye,u=new Ye,c=new Ln,d=new fC,p=new dC,m={},g=n.maxTextureSize,_={[io]:xi,[xi]:io,[mr]:mr},v=new Er({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:KN,fragmentShader:QN}),x=v.clone();x.defines.HORIZONTAL_PASS=1;const b=new Ar;b.setAttribute("position",new Sr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Mr(b,v),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hd;let E=this.type;this.render=function(F,T,w){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||F.length===0)return;this.type===KA&&(he("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=hd);const z=o.getRenderTarget(),B=o.getActiveCubeFace(),q=o.getActiveMipmapLevel(),Q=o.state;Q.setBlending(xl),Q.buffers.depth.getReversed()===!0?Q.buffers.color.setClear(0,0,0,0):Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);const at=E!==this.type;at&&T.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach($=>$.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,$=F.length;G<$;G++){const V=F[G],k=V.shadow;if(k===void 0){he("WebGLShadowMap:",V,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const st=k.getFrameExtents();s.multiply(st),u.copy(k.mapSize),(s.x>g||s.y>g)&&(s.x>g&&(u.x=Math.floor(g/st.x),s.x=u.x*st.x,k.mapSize.x=u.x),s.y>g&&(u.y=Math.floor(g/st.y),s.y=u.y*st.y,k.mapSize.y=u.y));const nt=o.state.buffers.depth.getReversed();if(k.camera._reversedDepth=nt,k.map===null||at===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===zu){if(V.isPointLight){he("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Va(s.x,s.y,{format:ao,type:Xa,minFilter:vi,magFilter:vi,generateMipmaps:!1}),k.map.texture.name=V.name+".shadowMap",k.map.depthTexture=new Rl(s.x,s.y,Ba),k.map.depthTexture.name=V.name+".shadowMapDepth",k.map.depthTexture.format=gs,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Qn,k.map.depthTexture.magFilter=Qn}else V.isPointLight?(k.map=new Pg(s.x),k.map.depthTexture=new gE(s.x,ka)):(k.map=new Va(s.x,s.y),k.map.depthTexture=new Rl(s.x,s.y,ka)),k.map.depthTexture.name=V.name+".shadowMap",k.map.depthTexture.format=gs,this.type===hd?(k.map.depthTexture.compareFunction=nt?sE:rE,k.map.depthTexture.minFilter=vi,k.map.depthTexture.magFilter=vi):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Qn,k.map.depthTexture.magFilter=Qn);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);const ut=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();V.isPointLight!==!0&&k.updateMatrices(V,w);const yt=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:w.layers;for(let Ht=0;Ht<ut;Ht++){const te=k.getCamera(Ht);if(V.isPointLight){const L=k.camera,J=k.matrix,Mt=V.distance||L.far;Mt!==L.far&&(L.far=Mt,L.updateProjectionMatrix()),Iu.setFromMatrixPosition(V.matrixWorld),L.position.copy(Iu),Qm.copy(L.position),Qm.add(JN[Ht]),L.up.copy($N[Ht]),L.lookAt(Qm),L.updateMatrixWorld(),J.makeTranslation(-Iu.x,-Iu.y,-Iu.z),dM.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),k._frustum.setFromProjectionMatrix(dM,L.coordinateSystem,L.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)o.setRenderTarget(k.map,Ht),o.clear();else{Ht===0&&(o.setRenderTarget(k.map),o.clear());const L=k.getViewport(Ht);c.set(u.x*L.x,u.y*L.y,u.x*L.z,u.y*L.w),Q.viewport(c)}a=k.getFrustum(Ht),C(T,w,te,V,yt,this.type)}k.isPointLightShadow!==!0&&this.type===zu&&R(k,w),k.needsUpdate=!1}E=this.type,S.needsUpdate=!1,o.setRenderTarget(z,B,q)};function R(F,T){const w=t.update(M);v.defines.VSM_SAMPLES!==F.blurSamples&&(v.defines.VSM_SAMPLES=F.blurSamples,x.defines.VSM_SAMPLES=F.blurSamples,v.needsUpdate=!0,x.needsUpdate=!0),F.mapPass===null?F.mapPass=new Va(s.x,s.y,{format:ao,type:Xa}):(F.mapPass.width!==F.map.width||F.mapPass.height!==F.map.height)&&F.mapPass.setSize(F.map.width,F.map.height),v.uniforms.shadow_pass.value=F.map.depthTexture,v.uniforms.resolution.value.set(F.map.width,F.map.height),v.uniforms.radius.value=F.radius,o.setRenderTarget(F.mapPass),o.clear(),o.renderBufferDirect(T,null,w,v,M,null),x.uniforms.shadow_pass.value=F.mapPass.texture,x.uniforms.resolution.value.set(F.map.width,F.map.height),x.uniforms.radius.value=F.radius,o.setRenderTarget(F.map),o.clear(),o.renderBufferDirect(T,null,w,x,M,null)}function U(F,T,w,z){let B=null;const q=w.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(q!==void 0)B=q;else if(B=w.isPointLight===!0?p:d,o.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const Q=B.uuid,at=T.uuid;let G=m[Q];G===void 0&&(G={},m[Q]=G);let $=G[at];$===void 0&&($=B.clone(),G[at]=$,T.addEventListener("dispose",P)),B=$}if(B.visible=T.visible,B.wireframe=T.wireframe,z===zu?B.side=T.shadowSide!==null?T.shadowSide:T.side:B.side=T.shadowSide!==null?T.shadowSide:_[T.side],B.alphaMap=T.alphaMap,B.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,B.map=T.map,B.clipShadows=T.clipShadows,B.clippingPlanes=T.clippingPlanes,B.clipIntersection=T.clipIntersection,B.displacementMap=T.displacementMap,B.displacementScale=T.displacementScale,B.displacementBias=T.displacementBias,B.wireframeLinewidth=T.wireframeLinewidth,B.linewidth=T.linewidth,w.isPointLight===!0&&B.isMeshDistanceMaterial===!0){const Q=o.properties.get(B);Q.light=w}return B}function C(F,T,w,z,B,q){if(F.visible===!1)return;if(F.layers.test(B)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&q===zu)&&(!F.frustumCulled||F.intersectsFrustum(a))){F.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,F.matrixWorld);const G=t.update(F),$=F.material;if(Array.isArray($)){const V=G.groups;for(let k=0,st=V.length;k<st;k++){const nt=V[k],ut=$[nt.materialIndex];if(ut&&ut.visible){const yt=U(F,ut,z,q);F.onBeforeShadow(o,F,T,w,G,yt,nt),o.renderBufferDirect(w,null,G,yt,F,nt),F.onAfterShadow(o,F,T,w,G,yt,nt)}}}else if($.visible){const V=U(F,$,z,q);F.onBeforeShadow(o,F,T,w,G,V,null),o.renderBufferDirect(w,null,G,V,F,null),F.onAfterShadow(o,F,T,w,G,V,null)}}const at=F.children;for(let G=0,$=at.length;G<$;G++)C(at[G],T,w,z,B,q)}function P(F){F.target.removeEventListener("dispose",P);for(const w in m){const z=m[w],B=F.target.uuid;B in z&&(z[B].dispose(),delete z[B])}}}function eD(o,t){function n(){let X=!1;const vt=new Ln;let mt=null;const zt=new Ln(0,0,0,0);return{setMask:function(Ut){mt!==Ut&&!X&&(o.colorMask(Ut,Ut,Ut,Ut),mt=Ut)},setLocked:function(Ut){X=Ut},setClear:function(Ut,Bt,ne,oe,wt){wt===!0&&(Ut*=oe,Bt*=oe,ne*=oe),vt.set(Ut,Bt,ne,oe),zt.equals(vt)===!1&&(o.clearColor(Ut,Bt,ne,oe),zt.copy(vt))},reset:function(){X=!1,mt=null,zt.set(-1,0,0,0)}}}function a(){let X=!1,vt=!1,mt=null,zt=null,Ut=null;return{setReversed:function(Bt){if(vt!==Bt){const ne=t.get("EXT_clip_control");Bt?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT),vt=Bt;const oe=Ut;Ut=null,this.setClear(oe)}},getReversed:function(){return vt},setTest:function(Bt){Bt?St(o.DEPTH_TEST):Dt(o.DEPTH_TEST)},setMask:function(Bt){mt!==Bt&&!X&&(o.depthMask(Bt),mt=Bt)},setFunc:function(Bt){if(vt&&(Bt=NR[Bt]),zt!==Bt){switch(Bt){case f0:o.depthFunc(o.NEVER);break;case d0:o.depthFunc(o.ALWAYS);break;case h0:o.depthFunc(o.LESS);break;case Zu:o.depthFunc(o.LEQUAL);break;case p0:o.depthFunc(o.EQUAL);break;case m0:o.depthFunc(o.GEQUAL);break;case g0:o.depthFunc(o.GREATER);break;case _0:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}zt=Bt}},setLocked:function(Bt){X=Bt},setClear:function(Bt){Ut!==Bt&&(Ut=Bt,vt&&(Bt=1-Bt),o.clearDepth(Bt))},reset:function(){X=!1,mt=null,zt=null,Ut=null,vt=!1}}}function s(){let X=!1,vt=null,mt=null,zt=null,Ut=null,Bt=null,ne=null,oe=null,wt=null;return{setTest:function(Kt){X||(Kt?St(o.STENCIL_TEST):Dt(o.STENCIL_TEST))},setMask:function(Kt){vt!==Kt&&!X&&(o.stencilMask(Kt),vt=Kt)},setFunc:function(Kt,_e,qt){(mt!==Kt||zt!==_e||Ut!==qt)&&(o.stencilFunc(Kt,_e,qt),mt=Kt,zt=_e,Ut=qt)},setOp:function(Kt,_e,qt){(Bt!==Kt||ne!==_e||oe!==qt)&&(o.stencilOp(Kt,_e,qt),Bt=Kt,ne=_e,oe=qt)},setLocked:function(Kt){X=Kt},setClear:function(Kt){wt!==Kt&&(o.clearStencil(Kt),wt=Kt)},reset:function(){X=!1,vt=null,mt=null,zt=null,Ut=null,Bt=null,ne=null,oe=null,wt=null}}}const u=new n,c=new a,d=new s;let p={};const m=new WeakMap;let g={},_={},v={},x=new WeakMap,b=[],M=null,S=!1,E=null,R=null,U=null,C=null,P=null,F=null,T=null,w=new Be(0,0,0),z=0,B=!1,q=null,Q=null,at=null,G=null,$=null;const V=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,st=0;const nt=o.getParameter(o.VERSION);nt.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(nt)[1]),k=st>=1):nt.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),k=st>=2);let ut=null,yt={};const Ht=o.getParameter(o.SCISSOR_BOX),te=o.getParameter(o.VIEWPORT),L=new Ln().fromArray(Ht),J=new Ln().fromArray(te);function Mt(X,vt,mt,zt){const Ut=new Uint8Array(4),Bt=o.createTexture();o.bindTexture(X,Bt),o.texParameteri(X,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(X,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let ne=0;ne<mt;ne++)X===o.TEXTURE_3D||X===o.TEXTURE_2D_ARRAY?o.texImage3D(vt,0,o.RGBA,1,1,zt,0,o.RGBA,o.UNSIGNED_BYTE,Ut):o.texImage2D(vt+ne,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ut);return Bt}const At={};At[o.TEXTURE_2D]=Mt(o.TEXTURE_2D,o.TEXTURE_2D,1),At[o.TEXTURE_CUBE_MAP]=Mt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[o.TEXTURE_2D_ARRAY]=Mt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),At[o.TEXTURE_3D]=Mt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),u.setClear(0,0,0,1),c.setClear(1),d.setClear(0),St(o.DEPTH_TEST),c.setFunc(Zu),we(!1),re(my),St(o.CULL_FACE),Ze(xl);function St(X){g[X]!==!0&&(o.enable(X),g[X]=!0)}function Dt(X){g[X]!==!1&&(o.disable(X),g[X]=!1)}function Zt(X,vt){return v[X]!==vt?(o.bindFramebuffer(X,vt),v[X]=vt,X===o.DRAW_FRAMEBUFFER&&(v[o.FRAMEBUFFER]=vt),X===o.FRAMEBUFFER&&(v[o.DRAW_FRAMEBUFFER]=vt),!0):!1}function Rt(X,vt){let mt=b,zt=!1;if(X){mt=x.get(vt),mt===void 0&&(mt=[],x.set(vt,mt));const Ut=X.textures;if(mt.length!==Ut.length||mt[0]!==o.COLOR_ATTACHMENT0){for(let Bt=0,ne=Ut.length;Bt<ne;Bt++)mt[Bt]=o.COLOR_ATTACHMENT0+Bt;mt.length=Ut.length,zt=!0}}else mt[0]!==o.BACK&&(mt[0]=o.BACK,zt=!0);zt&&o.drawBuffers(mt)}function Vt(X){return M!==X?(o.useProgram(X),M=X,!0):!1}const ge={[pl]:o.FUNC_ADD,[JA]:o.FUNC_SUBTRACT,[$A]:o.FUNC_REVERSE_SUBTRACT};ge[tR]=o.MIN,ge[eR]=o.MAX;const me={[nR]:o.ZERO,[iR]:o.ONE,[aR]:o.SRC_COLOR,[VM]:o.SRC_ALPHA,[cR]:o.SRC_ALPHA_SATURATE,[lR]:o.DST_COLOR,[sR]:o.DST_ALPHA,[rR]:o.ONE_MINUS_SRC_COLOR,[kM]:o.ONE_MINUS_SRC_ALPHA,[uR]:o.ONE_MINUS_DST_COLOR,[oR]:o.ONE_MINUS_DST_ALPHA,[fR]:o.CONSTANT_COLOR,[dR]:o.ONE_MINUS_CONSTANT_COLOR,[hR]:o.CONSTANT_ALPHA,[pR]:o.ONE_MINUS_CONSTANT_ALPHA};function Ze(X,vt,mt,zt,Ut,Bt,ne,oe,wt,Kt){if(X===xl){S===!0&&(Dt(o.BLEND),S=!1);return}if(S===!1&&(St(o.BLEND),S=!0),X!==QA){if(X!==E||Kt!==B){if((R!==pl||P!==pl)&&(o.blendEquation(o.FUNC_ADD),R=pl,P=pl),Kt)switch(X){case Xu:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case c0:o.blendFunc(o.ONE,o.ONE);break;case gy:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case _y:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:ke("WebGLState: Invalid blending: ",X);break}else switch(X){case Xu:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case c0:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case gy:ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _y:ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ke("WebGLState: Invalid blending: ",X);break}U=null,C=null,F=null,T=null,w.set(0,0,0),z=0,E=X,B=Kt}return}Ut=Ut||vt,Bt=Bt||mt,ne=ne||zt,(vt!==R||Ut!==P)&&(o.blendEquationSeparate(ge[vt],ge[Ut]),R=vt,P=Ut),(mt!==U||zt!==C||Bt!==F||ne!==T)&&(o.blendFuncSeparate(me[mt],me[zt],me[Bt],me[ne]),U=mt,C=zt,F=Bt,T=ne),(oe.equals(w)===!1||wt!==z)&&(o.blendColor(oe.r,oe.g,oe.b,wt),w.copy(oe),z=wt),E=X,B=!1}function Pe(X,vt){X.side===mr?Dt(o.CULL_FACE):St(o.CULL_FACE);let mt=X.side===xi;vt&&(mt=!mt),we(mt),X.blending===Xu&&X.transparent===!1?Ze(xl):Ze(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),c.setFunc(X.depthFunc),c.setTest(X.depthTest),c.setMask(X.depthWrite),u.setMask(X.colorWrite);const zt=X.stencilWrite;d.setTest(zt),zt&&(d.setMask(X.stencilWriteMask),d.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),d.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Yt(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?St(o.SAMPLE_ALPHA_TO_COVERAGE):Dt(o.SAMPLE_ALPHA_TO_COVERAGE)}function we(X){q!==X&&(X?o.frontFace(o.CW):o.frontFace(o.CCW),q=X)}function re(X){X!==jA?(St(o.CULL_FACE),X!==Q&&(X===my?o.cullFace(o.BACK):X===ZA?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Dt(o.CULL_FACE),Q=X}function Nt(X){X!==at&&(k&&o.lineWidth(X),at=X)}function Yt(X,vt,mt){X?(St(o.POLYGON_OFFSET_FILL),(G!==vt||$!==mt)&&(G=vt,$=mt,c.getReversed()&&(vt=-vt,mt=-mt),o.polygonOffset(vt,mt))):Dt(o.POLYGON_OFFSET_FILL)}function ue(X){X?St(o.SCISSOR_TEST):Dt(o.SCISSOR_TEST)}function Ee(X){X===void 0&&(X=o.TEXTURE0+V-1),ut!==X&&(o.activeTexture(X),ut=X)}function le(X,vt,mt){mt===void 0&&(ut===null?mt=o.TEXTURE0+V-1:mt=ut);let zt=yt[mt];zt===void 0&&(zt={type:void 0,texture:void 0},yt[mt]=zt),(zt.type!==X||zt.texture!==vt)&&(ut!==mt&&(o.activeTexture(mt),ut=mt),o.bindTexture(X,vt||At[X]),zt.type=X,zt.texture=vt)}function j(){const X=yt[ut];X!==void 0&&X.type!==void 0&&(o.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function se(){try{o.compressedTexImage2D(...arguments)}catch(X){ke("WebGLState:",X)}}function Te(){try{o.compressedTexImage3D(...arguments)}catch(X){ke("WebGLState:",X)}}function be(){try{o.texSubImage2D(...arguments)}catch(X){ke("WebGLState:",X)}}function Lt(){try{o.texSubImage3D(...arguments)}catch(X){ke("WebGLState:",X)}}function Le(){try{o.compressedTexSubImage2D(...arguments)}catch(X){ke("WebGLState:",X)}}function ie(){try{o.compressedTexSubImage3D(...arguments)}catch(X){ke("WebGLState:",X)}}function ht(){try{o.texStorage2D(...arguments)}catch(X){ke("WebGLState:",X)}}function O(){try{o.texStorage3D(...arguments)}catch(X){ke("WebGLState:",X)}}function A(){try{o.texImage2D(...arguments)}catch(X){ke("WebGLState:",X)}}function Z(){try{o.texImage3D(...arguments)}catch(X){ke("WebGLState:",X)}}function xt(X){return _[X]!==void 0?_[X]:o.getParameter(X)}function gt(X,vt){_[X]!==vt&&(o.pixelStorei(X,vt),_[X]=vt)}function Ct(X){L.equals(X)===!1&&(o.scissor(X.x,X.y,X.z,X.w),L.copy(X))}function Pt(X){J.equals(X)===!1&&(o.viewport(X.x,X.y,X.z,X.w),J.copy(X))}function dt(X,vt){let mt=m.get(vt);mt===void 0&&(mt=new WeakMap,m.set(vt,mt));let zt=mt.get(X);zt===void 0&&(zt=o.getUniformBlockIndex(vt,X.name),o.uniformBlockBinding(vt,zt,zt),mt.set(X,zt))}function _t(X,vt,mt){const Ut=m.get(vt).get(X);p[Ut]!==mt&&(o.bindBufferBase(o.UNIFORM_BUFFER,Ut,mt),p[Ut]=mt)}function Ot(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),c.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),g={},_={},ut=null,yt={},v={},p={},x=new WeakMap,b=[],M=null,S=!1,E=null,R=null,U=null,C=null,P=null,F=null,T=null,w=new Be(0,0,0),z=0,B=!1,q=null,Q=null,at=null,G=null,$=null,L.set(0,0,o.canvas.width,o.canvas.height),J.set(0,0,o.canvas.width,o.canvas.height),u.reset(),c.reset(),d.reset()}return{buffers:{color:u,depth:c,stencil:d},enable:St,disable:Dt,bindFramebuffer:Zt,drawBuffers:Rt,useProgram:Vt,setBlending:Ze,setMaterial:Pe,setFlipSided:we,setCullFace:re,setLineWidth:Nt,setPolygonOffset:Yt,setScissorTest:ue,activeTexture:Ee,bindTexture:le,unbindTexture:j,compressedTexImage2D:se,compressedTexImage3D:Te,texImage2D:A,texImage3D:Z,pixelStorei:gt,getParameter:xt,updateUBOMapping:dt,uniformBlockBinding:_t,texStorage2D:ht,texStorage3D:O,texSubImage2D:be,texSubImage3D:Lt,compressedTexSubImage2D:Le,compressedTexSubImage3D:ie,scissor:Ct,viewport:Pt,reset:Ot}}function nD(o,t,n,a,s,u,c){const d=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Ye,g=new WeakMap,_=new Set;let v;const x=new WeakMap,b=new Set,M=new FinalizationRegistry(O=>b.delete(O));let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(O,A){return S?new OffscreenCanvas(O,A):Ju("canvas")}function R(O,A,Z){let xt=1;const gt=ht(O);if((gt.width>Z||gt.height>Z)&&(xt=Z/Math.max(gt.width,gt.height)),xt<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const Ct=Math.floor(xt*gt.width),Pt=Math.floor(xt*gt.height);v===void 0&&(v=E(Ct,Pt));const dt=A?E(Ct,Pt):v;return dt.width=Ct,dt.height=Pt,dt.getContext("2d").drawImage(O,0,0,Ct,Pt),he("WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+Ct+"x"+Pt+")."),dt}else return"data"in O&&he("WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),O;return O}function U(O){return O.generateMipmaps}function C(O){o.generateMipmap(O)}function P(O){return O.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?o.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function F(O,A,Z,xt,gt,Ct=!1){if(O!==null){if(o[O]!==void 0)return o[O];he("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let Pt;xt&&(Pt=t.get("EXT_texture_norm16"),Pt||he("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let dt=A;if(A===o.RED&&(Z===o.FLOAT&&(dt=o.R32F),Z===o.HALF_FLOAT&&(dt=o.R16F),Z===o.UNSIGNED_BYTE&&(dt=o.R8),Z===o.UNSIGNED_SHORT&&Pt&&(dt=Pt.R16_EXT),Z===o.SHORT&&Pt&&(dt=Pt.R16_SNORM_EXT)),A===o.RED_INTEGER&&(Z===o.UNSIGNED_BYTE&&(dt=o.R8UI),Z===o.UNSIGNED_SHORT&&(dt=o.R16UI),Z===o.UNSIGNED_INT&&(dt=o.R32UI),Z===o.BYTE&&(dt=o.R8I),Z===o.SHORT&&(dt=o.R16I),Z===o.INT&&(dt=o.R32I)),A===o.RG&&(Z===o.FLOAT&&(dt=o.RG32F),Z===o.HALF_FLOAT&&(dt=o.RG16F),Z===o.UNSIGNED_BYTE&&(dt=o.RG8),Z===o.UNSIGNED_SHORT&&Pt&&(dt=Pt.RG16_EXT),Z===o.SHORT&&Pt&&(dt=Pt.RG16_SNORM_EXT)),A===o.RG_INTEGER&&(Z===o.UNSIGNED_BYTE&&(dt=o.RG8UI),Z===o.UNSIGNED_SHORT&&(dt=o.RG16UI),Z===o.UNSIGNED_INT&&(dt=o.RG32UI),Z===o.BYTE&&(dt=o.RG8I),Z===o.SHORT&&(dt=o.RG16I),Z===o.INT&&(dt=o.RG32I)),A===o.RGB_INTEGER&&(Z===o.UNSIGNED_BYTE&&(dt=o.RGB8UI),Z===o.UNSIGNED_SHORT&&(dt=o.RGB16UI),Z===o.UNSIGNED_INT&&(dt=o.RGB32UI),Z===o.BYTE&&(dt=o.RGB8I),Z===o.SHORT&&(dt=o.RGB16I),Z===o.INT&&(dt=o.RGB32I)),A===o.RGBA_INTEGER&&(Z===o.UNSIGNED_BYTE&&(dt=o.RGBA8UI),Z===o.UNSIGNED_SHORT&&(dt=o.RGBA16UI),Z===o.UNSIGNED_INT&&(dt=o.RGBA32UI),Z===o.BYTE&&(dt=o.RGBA8I),Z===o.SHORT&&(dt=o.RGBA16I),Z===o.INT&&(dt=o.RGBA32I)),A===o.RGB&&(Z===o.UNSIGNED_SHORT&&Pt&&(dt=Pt.RGB16_EXT),Z===o.SHORT&&Pt&&(dt=Pt.RGB16_SNORM_EXT),Z===o.UNSIGNED_INT_5_9_9_9_REV&&(dt=o.RGB9_E5),Z===o.UNSIGNED_INT_10F_11F_11F_REV&&(dt=o.R11F_G11F_B10F)),A===o.RGBA){const _t=Ct?Rd:Fe.getTransfer(gt);Z===o.FLOAT&&(dt=o.RGBA32F),Z===o.HALF_FLOAT&&(dt=o.RGBA16F),Z===o.UNSIGNED_BYTE&&(dt=_t===tn?o.SRGB8_ALPHA8:o.RGBA8),Z===o.UNSIGNED_SHORT&&Pt&&(dt=Pt.RGBA16_EXT),Z===o.SHORT&&Pt&&(dt=Pt.RGBA16_SNORM_EXT),Z===o.UNSIGNED_SHORT_4_4_4_4&&(dt=o.RGBA4),Z===o.UNSIGNED_SHORT_5_5_5_1&&(dt=o.RGB5_A1)}return(dt===o.R16F||dt===o.R32F||dt===o.RG16F||dt===o.RG32F||dt===o.RGBA16F||dt===o.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function T(O,A){let Z;return O?A===null||A===ka||A===Al?Z=o.DEPTH24_STENCIL8:A===Ba?Z=o.DEPTH32F_STENCIL8:A===Qu&&(Z=o.DEPTH24_STENCIL8,he("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ka||A===Al?Z=o.DEPTH_COMPONENT24:A===Ba?Z=o.DEPTH_COMPONENT32F:A===Qu&&(Z=o.DEPTH_COMPONENT16),Z}function w(O,A){return U(O)===!0||O.isFramebufferTexture&&O.minFilter!==Qn&&O.minFilter!==vi?Math.log2(Math.max(A.width,A.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?A.mipmaps.length:1}function z(O){const A=new WeakRef(O);a.get(O).__ref=A,b.add(A),M.register(O,A,A)}function B(O){const A=a.get(O).__ref;A!==void 0&&(b.delete(A),M.unregister(A))}function q(O){at(O.target)}function Q(O){G(O.target)}function at(O){O.removeEventListener("dispose",q),B(O),V(O),O.isVideoTexture&&g.delete(O),O.isHTMLTexture&&_.delete(O)}function G(O){O.removeEventListener("dispose",Q),B(O),st(O)}function $(){for(const O of b){const A=O.deref();A!==void 0&&(A.isRenderTarget===!0?G(A):at(A))}b.clear(),_.clear()}function V(O){const A=a.get(O);if(A.__webglInit===void 0)return;const Z=O.source,xt=x.get(Z);if(xt){const gt=xt[A.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&k(O),Object.keys(xt).length===0&&x.delete(Z)}a.remove(O)}function k(O){const A=a.get(O);o.deleteTexture(A.__webglTexture);const Z=O.source,xt=x.get(Z);delete xt[A.__cacheKey],c.memory.textures--}function st(O){const A=a.get(O);A.__depthDisposeCallback&&A.__depthDisposeCallback();const Z=O.depthTexture;if(Z&&Z.renderTarget===O&&at(Z),O.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(A.__webglFramebuffer[gt]))for(let Ct=0;Ct<A.__webglFramebuffer[gt].length;Ct++)o.deleteFramebuffer(A.__webglFramebuffer[gt][Ct]);else o.deleteFramebuffer(A.__webglFramebuffer[gt]);A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer[gt])}else{if(Array.isArray(A.__webglFramebuffer))for(let gt=0;gt<A.__webglFramebuffer.length;gt++)o.deleteFramebuffer(A.__webglFramebuffer[gt]);else o.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&o.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let gt=0;gt<A.__webglColorRenderbuffer.length;gt++)A.__webglColorRenderbuffer[gt]&&o.deleteRenderbuffer(A.__webglColorRenderbuffer[gt]);A.__webglDepthRenderbuffer&&o.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const xt=O.textures;for(let gt=0,Ct=xt.length;gt<Ct;gt++){const Pt=a.get(xt[gt]);Pt.__webglTexture&&(o.deleteTexture(Pt.__webglTexture),c.memory.textures--),a.remove(xt[gt])}a.remove(O)}let nt=0;function ut(){nt=0}function yt(){return nt}function Ht(O){nt=O}function te(){const O=nt;return O>=s.maxTextures&&he("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+s.maxTextures),nt+=1,O}function L(O){const A=[];return A.push(O.wrapS),A.push(O.wrapT),A.push(O.wrapR||0),A.push(O.magFilter),A.push(O.minFilter),A.push(O.anisotropy),A.push(O.internalFormat),A.push(O.format),A.push(O.type),A.push(O.generateMipmaps),A.push(O.mipmapsAutoUpdate),A.push(O.premultiplyAlpha),A.push(O.flipY),A.push(O.unpackAlignment),A.push(O.colorSpace),A.join()}function J(O,A){const Z=a.get(O);if(O.isVideoTexture&&Le(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&Z.__version!==O.version){const xt=O.image;if(xt===null)he("WebGLRenderer: Texture marked for update but no image data found.");else if(xt.complete===!1)he("WebGLRenderer: Texture marked for update but image is incomplete");else{Pe(Z,O,A);return}}else O.isExternalTexture&&(Z.__webglTexture=O.sourceTexture?O.sourceTexture:null);n.bindTexture(o.TEXTURE_2D,Z.__webglTexture,o.TEXTURE0+A)}function Mt(O,A){const Z=a.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&Z.__version!==O.version){Pe(Z,O,A);return}else O.isExternalTexture&&(Z.__webglTexture=O.sourceTexture?O.sourceTexture:null);n.bindTexture(o.TEXTURE_2D_ARRAY,Z.__webglTexture,o.TEXTURE0+A)}function At(O,A){const Z=a.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&Z.__version!==O.version){Pe(Z,O,A);return}n.bindTexture(o.TEXTURE_3D,Z.__webglTexture,o.TEXTURE0+A)}function St(O,A){const Z=a.get(O);if(O.version>0&&Z.__version!==O.version){we(Z,O,A);return}n.bindTexture(o.TEXTURE_CUBE_MAP,Z.__webglTexture,o.TEXTURE0+A)}const Dt={[v0]:o.REPEAT,[_r]:o.CLAMP_TO_EDGE,[x0]:o.MIRRORED_REPEAT},Zt={[Qn]:o.NEAREST,[_R]:o.NEAREST_MIPMAP_NEAREST,[Hf]:o.NEAREST_MIPMAP_LINEAR,[vi]:o.LINEAR,[bm]:o.LINEAR_MIPMAP_NEAREST,[ls]:o.LINEAR_MIPMAP_LINEAR},Rt={[yR]:o.NEVER,[oE]:o.ALWAYS,[MR]:o.LESS,[rE]:o.LEQUAL,[ER]:o.EQUAL,[sE]:o.GEQUAL,[TR]:o.GREATER,[bR]:o.NOTEQUAL};function Vt(O,A){if(A.type===Ba&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===vi||A.magFilter===bm||A.magFilter===Hf||A.magFilter===ls||A.minFilter===vi||A.minFilter===bm||A.minFilter===Hf||A.minFilter===ls)&&he("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(O,o.TEXTURE_WRAP_S,Dt[A.wrapS]),o.texParameteri(O,o.TEXTURE_WRAP_T,Dt[A.wrapT]),(O===o.TEXTURE_3D||O===o.TEXTURE_2D_ARRAY)&&o.texParameteri(O,o.TEXTURE_WRAP_R,Dt[A.wrapR]),o.texParameteri(O,o.TEXTURE_MAG_FILTER,Zt[A.magFilter]),o.texParameteri(O,o.TEXTURE_MIN_FILTER,Zt[A.minFilter]),A.compareFunction&&(o.texParameteri(O,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(O,o.TEXTURE_COMPARE_FUNC,Rt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Qn||A.minFilter!==Hf&&A.minFilter!==ls||A.type===Ba&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||a.get(A).__currentAnisotropy){const Z=t.get("EXT_texture_filter_anisotropic");o.texParameterf(O,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),a.get(A).__currentAnisotropy=A.anisotropy}}}function ge(O,A){let Z=!1;O.__webglInit===void 0&&(O.__webglInit=!0,A.addEventListener("dispose",q),z(A));const xt=A.source;let gt=x.get(xt);gt===void 0&&(gt={},x.set(xt,gt));const Ct=L(A);if(Ct!==O.__cacheKey){gt[Ct]===void 0&&(gt[Ct]={texture:o.createTexture(),usedTimes:0},c.memory.textures++,Z=!0),gt[Ct].usedTimes++;const Pt=gt[O.__cacheKey];Pt!==void 0&&(gt[O.__cacheKey].usedTimes--,Pt.usedTimes===0&&k(A)),O.__cacheKey=Ct,O.__webglTexture=gt[Ct].texture}return Z}function me(O,A,Z){return Math.floor(Math.floor(O/Z)/A)}function Ze(O,A,Z,xt){const Ct=O.updateRanges;if(Ct.length===0)n.texSubImage2D(o.TEXTURE_2D,0,0,0,A.width,A.height,Z,xt,A.data);else{Ct.sort((X,vt)=>X.start-vt.start);let Pt=0;for(let X=1;X<Ct.length;X++){const vt=Ct[Pt],mt=Ct[X],zt=vt.start+vt.count,Ut=me(mt.start,A.width,4),Bt=me(vt.start,A.width,4);mt.start<=zt+1&&Ut===Bt&&me(mt.start+mt.count-1,A.width,4)===Ut?vt.count=Math.max(vt.count,mt.start+mt.count-vt.start):(++Pt,Ct[Pt]=mt)}Ct.length=Pt+1;const dt=n.getParameter(o.UNPACK_ROW_LENGTH),_t=n.getParameter(o.UNPACK_SKIP_PIXELS),Ot=n.getParameter(o.UNPACK_SKIP_ROWS);n.pixelStorei(o.UNPACK_ROW_LENGTH,A.width);for(let X=0,vt=Ct.length;X<vt;X++){const mt=Ct[X],zt=Math.floor(mt.start/4),Ut=Math.ceil(mt.count/4),Bt=zt%A.width,ne=Math.floor(zt/A.width),oe=Ut,wt=1;n.pixelStorei(o.UNPACK_SKIP_PIXELS,Bt),n.pixelStorei(o.UNPACK_SKIP_ROWS,ne),n.texSubImage2D(o.TEXTURE_2D,0,Bt,ne,oe,wt,Z,xt,A.data)}O.clearUpdateRanges(),n.pixelStorei(o.UNPACK_ROW_LENGTH,dt),n.pixelStorei(o.UNPACK_SKIP_PIXELS,_t),n.pixelStorei(o.UNPACK_SKIP_ROWS,Ot)}}function Pe(O,A,Z){let xt=o.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(xt=o.TEXTURE_2D_ARRAY),A.isData3DTexture&&(xt=o.TEXTURE_3D);const gt=ge(O,A),Ct=A.source;n.bindTexture(xt,O.__webglTexture,o.TEXTURE0+Z);const Pt=a.get(Ct);if(Ct.version!==Pt.__version||gt===!0){if(n.activeTexture(o.TEXTURE0+Z),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const wt=Fe.getPrimaries(Fe.workingColorSpace),Kt=A.colorSpace===gr?null:Fe.getPrimaries(A.colorSpace),_e=A.colorSpace===gr||wt===Kt?o.NONE:o.BROWSER_DEFAULT_WEBGL;n.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e)}n.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment);let _t=R(A.image,!1,s.maxTextureSize);_t=ie(A,_t);const Ot=u.convert(A.format,A.colorSpace),X=u.convert(A.type);let vt=F(A.internalFormat,Ot,X,A.normalized,A.colorSpace,A.isVideoTexture);Vt(xt,A);let mt;const zt=A.mipmaps,Ut=A.isVideoTexture!==!0,Bt=Pt.__version===void 0||gt===!0,ne=Ct.dataReady,oe=w(A,_t);if(A.isDepthTexture)vt=T(A.format===us,A.type),Bt&&(Ut?n.texStorage2D(o.TEXTURE_2D,1,vt,_t.width,_t.height):n.texImage2D(o.TEXTURE_2D,0,vt,_t.width,_t.height,0,Ot,X,null));else if(A.isDataTexture)if(zt.length>0){Ut&&Bt&&n.texStorage2D(o.TEXTURE_2D,oe,vt,zt[0].width,zt[0].height);for(let wt=0,Kt=zt.length;wt<Kt;wt++)mt=zt[wt],Ut?ne&&n.texSubImage2D(o.TEXTURE_2D,wt,0,0,mt.width,mt.height,Ot,X,mt.data):n.texImage2D(o.TEXTURE_2D,wt,vt,mt.width,mt.height,0,Ot,X,mt.data);A.generateMipmaps=!1}else Ut?(Bt&&n.texStorage2D(o.TEXTURE_2D,oe,vt,_t.width,_t.height),ne&&Ze(A,_t,Ot,X)):n.texImage2D(o.TEXTURE_2D,0,vt,_t.width,_t.height,0,Ot,X,_t.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Ut&&Bt&&n.texStorage3D(o.TEXTURE_2D_ARRAY,oe,vt,zt[0].width,zt[0].height,_t.depth);for(let wt=0,Kt=zt.length;wt<Kt;wt++)if(mt=zt[wt],A.format!==Ha)if(Ot!==null)if(Ut){if(ne)if(A.layerUpdates.size>0){const _e=qy(mt.width,mt.height,A.format,A.type);for(const qt of A.layerUpdates){const Xe=mt.data.subarray(qt*_e/mt.data.BYTES_PER_ELEMENT,(qt+1)*_e/mt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,wt,0,0,qt,mt.width,mt.height,1,Ot,Xe)}}else n.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,wt,0,0,0,mt.width,mt.height,_t.depth,Ot,mt.data)}else n.compressedTexImage3D(o.TEXTURE_2D_ARRAY,wt,vt,mt.width,mt.height,_t.depth,0,mt.data,0,0);else he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ut?ne&&n.texSubImage3D(o.TEXTURE_2D_ARRAY,wt,0,0,0,mt.width,mt.height,_t.depth,Ot,X,mt.data):n.texImage3D(o.TEXTURE_2D_ARRAY,wt,vt,mt.width,mt.height,_t.depth,0,Ot,X,mt.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Ut&&Bt&&n.texStorage2D(o.TEXTURE_2D,oe,vt,zt[0].width,zt[0].height);for(let wt=0,Kt=zt.length;wt<Kt;wt++)mt=zt[wt],A.format!==Ha?Ot!==null?Ut?ne&&n.compressedTexSubImage2D(o.TEXTURE_2D,wt,0,0,mt.width,mt.height,Ot,mt.data):n.compressedTexImage2D(o.TEXTURE_2D,wt,vt,mt.width,mt.height,0,mt.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?ne&&n.texSubImage2D(o.TEXTURE_2D,wt,0,0,mt.width,mt.height,Ot,X,mt.data):n.texImage2D(o.TEXTURE_2D,wt,vt,mt.width,mt.height,0,Ot,X,mt.data)}else if(A.isDataArrayTexture)if(Ut){if(Bt&&n.texStorage3D(o.TEXTURE_2D_ARRAY,oe,vt,_t.width,_t.height,_t.depth),ne)if(A.layerUpdates.size>0){const wt=qy(_t.width,_t.height,A.format,A.type);for(const Kt of A.layerUpdates){const _e=_t.data.subarray(Kt*wt/_t.data.BYTES_PER_ELEMENT,(Kt+1)*wt/_t.data.BYTES_PER_ELEMENT);n.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Kt,_t.width,_t.height,1,Ot,X,_e)}A.clearLayerUpdates()}else n.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,Ot,X,_t.data)}else n.texImage3D(o.TEXTURE_2D_ARRAY,0,vt,_t.width,_t.height,_t.depth,0,Ot,X,_t.data);else if(A.isData3DTexture)Ut?(Bt&&n.texStorage3D(o.TEXTURE_3D,oe,vt,_t.width,_t.height,_t.depth),ne&&n.texSubImage3D(o.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,Ot,X,_t.data)):n.texImage3D(o.TEXTURE_3D,0,vt,_t.width,_t.height,_t.depth,0,Ot,X,_t.data);else if(A.isFramebufferTexture){if(Bt)if(Ut)n.texStorage2D(o.TEXTURE_2D,oe,vt,_t.width,_t.height);else{let wt=_t.width,Kt=_t.height;for(let _e=0;_e<oe;_e++)n.texImage2D(o.TEXTURE_2D,_e,vt,wt,Kt,0,Ot,X,null),wt>>=1,Kt>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in o){const wt=o.canvas;if(wt.hasAttribute("layoutsubtree")||wt.setAttribute("layoutsubtree","true"),_t.parentNode!==wt){wt.appendChild(_t),_.add(A),wt.onpaint=Kt=>{const _e=Kt.changedElements;for(const qt of _)_e.includes(qt.image)&&(qt.needsUpdate=!0)},wt.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,_t);else{const _e=o.RGBA,qt=o.RGBA,Xe=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,0,_e,qt,Xe,_t)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(zt.length>0){if(Ut&&Bt){const wt=ht(zt[0]);n.texStorage2D(o.TEXTURE_2D,oe,vt,wt.width,wt.height)}for(let wt=0,Kt=zt.length;wt<Kt;wt++)mt=zt[wt],Ut?ne&&n.texSubImage2D(o.TEXTURE_2D,wt,0,0,Ot,X,mt):n.texImage2D(o.TEXTURE_2D,wt,vt,Ot,X,mt);A.generateMipmaps=!1}else if(Ut){if(Bt){const wt=ht(_t);n.texStorage2D(o.TEXTURE_2D,oe,vt,wt.width,wt.height)}ne&&n.texSubImage2D(o.TEXTURE_2D,0,0,0,Ot,X,_t)}else n.texImage2D(o.TEXTURE_2D,0,vt,Ot,X,_t);U(A)&&A.mipmapsAutoUpdate===!0&&C(xt),Pt.__version=Ct.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function we(O,A,Z){if(A.image.length!==6)return;const xt=ge(O,A),gt=A.source;n.bindTexture(o.TEXTURE_CUBE_MAP,O.__webglTexture,o.TEXTURE0+Z);const Ct=a.get(gt);if(gt.version!==Ct.__version||xt===!0){n.activeTexture(o.TEXTURE0+Z);const Pt=Fe.getPrimaries(Fe.workingColorSpace),dt=A.colorSpace===gr?null:Fe.getPrimaries(A.colorSpace),_t=A.colorSpace===gr||Pt===dt?o.NONE:o.BROWSER_DEFAULT_WEBGL;n.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);const Ot=A.isCompressedTexture||A.image[0].isCompressedTexture,X=A.image[0]&&A.image[0].isDataTexture,vt=[];for(let qt=0;qt<6;qt++)!Ot&&!X?vt[qt]=R(A.image[qt],!0,s.maxCubemapSize):vt[qt]=X?A.image[qt].image:A.image[qt],vt[qt]=ie(A,vt[qt]);const mt=vt[0],zt=u.convert(A.format,A.colorSpace),Ut=u.convert(A.type);let Bt=F(A.internalFormat,zt,Ut,A.normalized,A.colorSpace);const ne=A.isVideoTexture!==!0,oe=Ct.__version===void 0||xt===!0,wt=gt.dataReady;let Kt=w(A,mt);Vt(o.TEXTURE_CUBE_MAP,A);let _e;if(A.isDepthTexture){if(Bt=T(A.format===us,A.type),oe)if(ne)n.texStorage2D(o.TEXTURE_CUBE_MAP,1,Bt,mt.width,mt.height);else for(let qt=0;qt<6;qt++)n.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,Bt,mt.width,mt.height,0,zt,Ut,null)}else if(Ot){ne&&oe&&n.texStorage2D(o.TEXTURE_CUBE_MAP,Kt,Bt,mt.width,mt.height);for(let qt=0;qt<6;qt++){_e=vt[qt].mipmaps;for(let Xe=0;Xe<_e.length;Xe++){const dn=_e[Xe];A.format!==Ha?zt!==null?ne?wt&&n.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Xe,0,0,dn.width,dn.height,zt,dn.data):n.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Xe,Bt,dn.width,dn.height,0,dn.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ne?wt&&n.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Xe,0,0,dn.width,dn.height,zt,Ut,dn.data):n.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Xe,Bt,dn.width,dn.height,0,zt,Ut,dn.data)}}}else{if(_e=A.mipmaps,ne&&oe){_e.length>0&&Kt++;const qt=ht(vt[0]);n.texStorage2D(o.TEXTURE_CUBE_MAP,Kt,Bt,qt.width,qt.height)}for(let qt=0;qt<6;qt++)if(X){ne?wt&&n.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,0,0,vt[qt].width,vt[qt].height,zt,Ut,vt[qt].data):n.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,Bt,vt[qt].width,vt[qt].height,0,zt,Ut,vt[qt].data);for(let Xe=0;Xe<_e.length;Xe++){const Ai=_e[Xe].image[qt].image;ne?wt&&n.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Xe+1,0,0,Ai.width,Ai.height,zt,Ut,Ai.data):n.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Xe+1,Bt,Ai.width,Ai.height,0,zt,Ut,Ai.data)}}else{ne?wt&&n.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,0,0,zt,Ut,vt[qt]):n.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,Bt,zt,Ut,vt[qt]);for(let Xe=0;Xe<_e.length;Xe++){const dn=_e[Xe];ne?wt&&n.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Xe+1,0,0,zt,Ut,dn.image[qt]):n.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Xe+1,Bt,zt,Ut,dn.image[qt])}}}U(A)&&A.mipmapsAutoUpdate===!0&&C(o.TEXTURE_CUBE_MAP),Ct.__version=gt.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function re(O,A,Z,xt,gt,Ct){const Pt=u.convert(Z.format,Z.colorSpace),dt=u.convert(Z.type),_t=F(Z.internalFormat,Pt,dt,Z.normalized,Z.colorSpace),Ot=a.get(A),X=a.get(Z);if(X.__renderTarget=A,!Ot.__hasExternalTextures){const vt=Math.max(1,A.width>>Ct),mt=Math.max(1,A.height>>Ct);gt===o.TEXTURE_3D||gt===o.TEXTURE_2D_ARRAY?n.texImage3D(gt,Ct,_t,vt,mt,A.depth,0,Pt,dt,null):n.texImage2D(gt,Ct,_t,vt,mt,0,Pt,dt,null)}n.bindFramebuffer(o.FRAMEBUFFER,O),Lt(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,xt,gt,X.__webglTexture,0,be(A)):(gt===o.TEXTURE_2D||gt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,xt,gt,X.__webglTexture,Ct),n.bindFramebuffer(o.FRAMEBUFFER,null)}function Nt(O,A,Z){if(o.bindRenderbuffer(o.RENDERBUFFER,O),A.depthBuffer){const xt=A.depthTexture,gt=xt&&xt.isDepthTexture?xt.type:null,Ct=T(A.stencilBuffer,gt),Pt=A.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;Lt(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,be(A),Ct,A.width,A.height):Z?o.renderbufferStorageMultisample(o.RENDERBUFFER,be(A),Ct,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,Ct,A.width,A.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Pt,o.RENDERBUFFER,O)}else{const xt=A.textures;for(let gt=0;gt<xt.length;gt++){const Ct=xt[gt],Pt=u.convert(Ct.format,Ct.colorSpace),dt=u.convert(Ct.type),_t=F(Ct.internalFormat,Pt,dt,Ct.normalized,Ct.colorSpace);Lt(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,be(A),_t,A.width,A.height):Z?o.renderbufferStorageMultisample(o.RENDERBUFFER,be(A),_t,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,_t,A.width,A.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Yt(O,A,Z){const xt=A.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(o.FRAMEBUFFER,O),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const gt=a.get(A.depthTexture);gt.__renderTarget=A;const Ct=xt?A.depthTexture.image[0]:A.depthTexture.image;(!gt.__webglTexture||Ct.width!==A.width||Ct.height!==A.height)&&(Ct.width=A.width,Ct.height=A.height,A.depthTexture.needsUpdate=!0),xt?St(A.depthTexture,0):J(A.depthTexture,0);const Pt=gt.__webglTexture,dt=be(A),_t=xt?o.TEXTURE_CUBE_MAP_POSITIVE_X+Z:o.TEXTURE_2D,Ot=A.depthTexture.format===us?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(A.depthTexture.format===gs)Lt(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Ot,_t,Pt,0,dt):o.framebufferTexture2D(o.FRAMEBUFFER,Ot,_t,Pt,0);else if(A.depthTexture.format===us)Lt(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Ot,_t,Pt,0,dt):o.framebufferTexture2D(o.FRAMEBUFFER,Ot,_t,Pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ue(O){const A=a.get(O),Z=O.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==O.depthTexture){const xt=O.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),xt){const gt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,xt.removeEventListener("dispose",gt)};xt.addEventListener("dispose",gt),A.__depthDisposeCallback=gt}A.__boundDepthTexture=xt}if(O.depthTexture&&!A.__autoAllocateDepthBuffer)if(Z)for(let xt=0;xt<6;xt++)Yt(A.__webglFramebuffer[xt],O,xt);else O.texture.mipmaps.length>0?Yt(A.__webglFramebuffer[0],O,0):Yt(A.__webglFramebuffer,O,0);else if(Z){A.__webglDepthbuffer=[];for(let xt=0;xt<6;xt++)if(n.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[xt]),A.__webglDepthbuffer[xt]===void 0)A.__webglDepthbuffer[xt]=o.createRenderbuffer(),Nt(A.__webglDepthbuffer[xt],O,!1);else{const gt=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ct=A.__webglDepthbuffer[xt];o.bindRenderbuffer(o.RENDERBUFFER,Ct),o.framebufferRenderbuffer(o.FRAMEBUFFER,gt,o.RENDERBUFFER,Ct)}}else if(O.texture.mipmaps.length>0?n.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[0]):n.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=o.createRenderbuffer(),Nt(A.__webglDepthbuffer,O,!1);else{const gt=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ct=A.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Ct),o.framebufferRenderbuffer(o.FRAMEBUFFER,gt,o.RENDERBUFFER,Ct)}n.bindFramebuffer(o.FRAMEBUFFER,null)}function Ee(O,A,Z){const xt=a.get(O);A!==void 0&&re(xt.__webglFramebuffer,O,O.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),Z!==void 0&&ue(O)}function le(O){const A=O.texture,Z=a.get(O),xt=a.get(A);O.addEventListener("dispose",Q),z(O);const gt=O.textures,Ct=O.isWebGLCubeRenderTarget===!0,Pt=gt.length>1;if(Pt||(xt.__webglTexture===void 0&&(xt.__webglTexture=o.createTexture()),xt.__version=A.version,c.memory.textures++),Ct){Z.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(A.mipmaps.length>0){Z.__webglFramebuffer[dt]=[];for(let _t=0;_t<A.mipmaps.length;_t++)Z.__webglFramebuffer[dt][_t]=o.createFramebuffer()}else Z.__webglFramebuffer[dt]=o.createFramebuffer()}else{if(A.mipmaps.length>0){Z.__webglFramebuffer=[];for(let dt=0;dt<A.mipmaps.length;dt++)Z.__webglFramebuffer[dt]=o.createFramebuffer()}else Z.__webglFramebuffer=o.createFramebuffer();if(Pt)for(let dt=0,_t=gt.length;dt<_t;dt++){const Ot=a.get(gt[dt]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=o.createTexture(),c.memory.textures++)}if(O.samples>0&&Lt(O)===!1){Z.__webglMultisampledFramebuffer=o.createFramebuffer(),Z.__webglColorRenderbuffer=[],n.bindFramebuffer(o.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let dt=0;dt<gt.length;dt++){const _t=gt[dt];Z.__webglColorRenderbuffer[dt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,Z.__webglColorRenderbuffer[dt]);const Ot=u.convert(_t.format,_t.colorSpace),X=u.convert(_t.type),vt=F(_t.internalFormat,Ot,X,_t.normalized,_t.colorSpace,O.isXRRenderTarget===!0),mt=be(O);o.renderbufferStorageMultisample(o.RENDERBUFFER,mt,vt,O.width,O.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+dt,o.RENDERBUFFER,Z.__webglColorRenderbuffer[dt])}o.bindRenderbuffer(o.RENDERBUFFER,null),O.depthBuffer&&(Z.__webglDepthRenderbuffer=o.createRenderbuffer(),Nt(Z.__webglDepthRenderbuffer,O,!0)),n.bindFramebuffer(o.FRAMEBUFFER,null)}}if(Ct){n.bindTexture(o.TEXTURE_CUBE_MAP,xt.__webglTexture),Vt(o.TEXTURE_CUBE_MAP,A);for(let dt=0;dt<6;dt++)if(A.mipmaps.length>0)for(let _t=0;_t<A.mipmaps.length;_t++)re(Z.__webglFramebuffer[dt][_t],O,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,_t);else re(Z.__webglFramebuffer[dt],O,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);U(A)?C(o.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),n.unbindTexture()}else if(Pt){for(let dt=0,_t=gt.length;dt<_t;dt++){const Ot=gt[dt],X=a.get(Ot);let vt=o.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(vt=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),n.bindTexture(vt,X.__webglTexture),Vt(vt,Ot),re(Z.__webglFramebuffer,O,Ot,o.COLOR_ATTACHMENT0+dt,vt,0),U(Ot)&&C(vt)}n.unbindTexture()}else{let dt=o.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(dt=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),n.bindTexture(dt,xt.__webglTexture),Vt(dt,A),A.mipmaps.length>0)for(let _t=0;_t<A.mipmaps.length;_t++)re(Z.__webglFramebuffer[_t],O,A,o.COLOR_ATTACHMENT0,dt,_t);else re(Z.__webglFramebuffer,O,A,o.COLOR_ATTACHMENT0,dt,0);U(A)?C(dt):A.mipmaps.length>0&&o.texParameteri(dt,o.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),n.unbindTexture()}O.depthBuffer&&ue(O)}function j(O){const A=O.textures;for(let Z=0,xt=A.length;Z<xt;Z++){const gt=A[Z];if(U(gt)&&gt.mipmapsAutoUpdate===!0){const Ct=P(O),Pt=a.get(gt).__webglTexture;n.bindTexture(Ct,Pt),C(Ct),n.unbindTexture()}}}const se=[];function Te(O){if(O.samples>0){if(Lt(O)===!1){const A=O.textures,Z=O.width,xt=O.height;let gt=o.COLOR_BUFFER_BIT;const Ct=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Pt=a.get(O),dt=A.length>1;if(dt)for(let Ot=0;Ot<A.length;Ot++)n.bindFramebuffer(o.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ot,o.RENDERBUFFER,null),n.bindFramebuffer(o.FRAMEBUFFER,Pt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ot,o.TEXTURE_2D,null,0);n.bindFramebuffer(o.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?n.bindFramebuffer(o.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):n.bindFramebuffer(o.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Ot=0;Ot<A.length;Ot++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(gt|=o.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(gt|=o.STENCIL_BUFFER_BIT)),dt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Pt.__webglColorRenderbuffer[Ot]);const X=a.get(A[Ot]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,X,0)}o.blitFramebuffer(0,0,Z,xt,0,0,Z,xt,gt,o.NEAREST),p===!0&&(se.length=0,se.push(o.COLOR_ATTACHMENT0+Ot),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&se.push(Ct),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,se))}if(n.bindFramebuffer(o.READ_FRAMEBUFFER,null),n.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),dt)for(let Ot=0;Ot<A.length;Ot++){n.bindFramebuffer(o.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ot,o.RENDERBUFFER,Pt.__webglColorRenderbuffer[Ot]);const X=a.get(A[Ot]).__webglTexture;n.bindFramebuffer(o.FRAMEBUFFER,Pt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ot,o.TEXTURE_2D,X,0)}n.bindFramebuffer(o.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&p){const A=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[A])}}}function be(O){return Math.min(s.maxSamples,O.samples)}function Lt(O){const A=a.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Le(O){const A=c.render.frame;g.get(O)!==A&&(g.set(O,A),O.update())}function ie(O,A){const Z=O.colorSpace,xt=O.format,gt=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||Z!==Ad&&Z!==gr&&(Fe.getTransfer(Z)===tn?(xt!==Ha||gt!==aa)&&he("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ke("WebGLTextures: Unsupported texture color space:",Z)),A}function ht(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(m.width=O.naturalWidth||O.width,m.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(m.width=O.displayWidth,m.height=O.displayHeight):(m.width=O.width,m.height=O.height),m}this.allocateTextureUnit=te,this.resetTextureUnits=ut,this.getTextureUnits=yt,this.setTextureUnits=Ht,this.setTexture2D=J,this.setTexture2DArray=Mt,this.setTexture3D=At,this.setTextureCube=St,this.rebindTextures=Ee,this.setupRenderTarget=le,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=re,this.useMultisampledRTT=Lt,this.dispose=$}function iD(o,t){function n(a,s=gr){let u;const c=Fe.getTransfer(s);if(a===aa)return o.UNSIGNED_BYTE;if(a===Eg)return o.UNSIGNED_SHORT_4_4_4_4;if(a===Tg)return o.UNSIGNED_SHORT_5_5_5_1;if(a===tE)return o.UNSIGNED_INT_5_9_9_9_REV;if(a===eE)return o.UNSIGNED_INT_10F_11F_11F_REV;if(a===JM)return o.BYTE;if(a===$M)return o.SHORT;if(a===Qu)return o.UNSIGNED_SHORT;if(a===Mg)return o.INT;if(a===ka)return o.UNSIGNED_INT;if(a===Ba)return o.FLOAT;if(a===Xa)return o.HALF_FLOAT;if(a===nE)return o.ALPHA;if(a===iE)return o.RGB;if(a===Ha)return o.RGBA;if(a===gs)return o.DEPTH_COMPONENT;if(a===us)return o.DEPTH_STENCIL;if(a===aE)return o.RED;if(a===bg)return o.RED_INTEGER;if(a===ao)return o.RG;if(a===Ag)return o.RG_INTEGER;if(a===Rg)return o.RGBA_INTEGER;if(a===pd||a===md||a===gd||a===_d)if(c===tn)if(u=t.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(a===pd)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===md)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===gd)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===_d)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=t.get("WEBGL_compressed_texture_s3tc"),u!==null){if(a===pd)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===md)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===gd)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===_d)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===S0||a===y0||a===M0||a===E0)if(u=t.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(a===S0)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===y0)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===M0)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===E0)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===T0||a===b0||a===A0||a===R0||a===C0||a===Td||a===w0)if(u=t.get("WEBGL_compressed_texture_etc"),u!==null){if(a===T0||a===b0)return c===tn?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(a===A0)return c===tn?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC;if(a===R0)return u.COMPRESSED_R11_EAC;if(a===C0)return u.COMPRESSED_SIGNED_R11_EAC;if(a===Td)return u.COMPRESSED_RG11_EAC;if(a===w0)return u.COMPRESSED_SIGNED_RG11_EAC}else return null;if(a===N0||a===D0||a===L0||a===U0||a===O0||a===P0||a===I0||a===F0||a===z0||a===B0||a===H0||a===G0||a===V0||a===k0)if(u=t.get("WEBGL_compressed_texture_astc"),u!==null){if(a===N0)return c===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===D0)return c===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===L0)return c===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===U0)return c===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===O0)return c===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===P0)return c===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===I0)return c===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===F0)return c===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===z0)return c===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===B0)return c===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===H0)return c===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===G0)return c===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===V0)return c===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===k0)return c===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===X0||a===q0||a===W0)if(u=t.get("EXT_texture_compression_bptc"),u!==null){if(a===X0)return c===tn?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===q0)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===W0)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===Y0||a===j0||a===bd||a===Z0)if(u=t.get("EXT_texture_compression_rgtc"),u!==null){if(a===Y0)return u.COMPRESSED_RED_RGTC1_EXT;if(a===j0)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===bd)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===Z0)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===Al?o.UNSIGNED_INT_24_8:o[a]!==void 0?o[a]:null}return{convert:n}}const aD=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rD=`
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

}`;class sD{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){const a=new _E(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=a}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,a=new Er({vertexShader:aD,fragmentShader:rD,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Mr(new Pl(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class oD extends so{constructor(t,n){super();const a=this;let s=null,u=1,c=null,d="local-floor",p=1,m=null,g=null,_=null,v=null,x=null,b=null;const M=typeof XRWebGLBinding<"u",S=new sD,E={},R=n.getContextAttributes();let U=null,C=null;const P=[],F=[],T=new Ye;let w=null,z=null;const B=new va;B.viewport=new Ln;const q=new va;q.viewport=new Ln;const Q=[B,q],at=new _C;let G=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let J=P[L];return J===void 0&&(J=new Om,P[L]=J),J.getTargetRaySpace()},this.getControllerGrip=function(L){let J=P[L];return J===void 0&&(J=new Om,P[L]=J),J.getGripSpace()},this.getHand=function(L){let J=P[L];return J===void 0&&(J=new Om,P[L]=J),J.getHandSpace()};function V(L){const J=F.indexOf(L.inputSource);if(J===-1)return;const Mt=P[J];Mt!==void 0&&(Mt.update(L.inputSource,L.frame,m||c),Mt.dispatchEvent({type:L.type,data:L.inputSource}))}function k(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",st);for(let L=0;L<P.length;L++){const J=F[L];J!==null&&(F[L]=null,P[L].disconnect(J))}G=null,$=null,S.reset();for(const L in E)delete E[L];if(t.setRenderTarget(U),x=null,v=null,_=null,s=null,C=null,te.stop(),a.isPresenting=!1,t.setPixelRatio(w),t.setSize(T.width,T.height,!1),z!==null){const L=z.camera;L.fov=z.fov,L.zoom=z.zoom,L.updateProjectionMatrix(),z=null}a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){u=L,a.isPresenting===!0&&he("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){d=L,a.isPresenting===!0&&he("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||c},this.setReferenceSpace=function(L){m=L},this.getBaseLayer=function(){return v!==null?v:x},this.getBinding=function(){return _===null&&M&&(_=new XRWebGLBinding(s,n)),_},this.getFrame=function(){return b},this.getSession=function(){return s},this.setSession=async function(L){if(s=L,s!==null){if(U=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",k),s.addEventListener("inputsourceschange",st),R.xrCompatible!==!0&&await n.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(T),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,At=null,St=null;R.depth&&(St=R.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Mt=R.stencil?us:gs,At=R.stencil?Al:ka);const Dt={colorFormat:n.RGBA8,depthFormat:St,scaleFactor:u};_=this.getBinding(),v=_.createProjectionLayer(Dt),s.updateRenderState({layers:[v]}),t.setPixelRatio(1),t.setSize(v.textureWidth,v.textureHeight,!1),C=new Va(v.textureWidth,v.textureHeight,{format:Ha,type:aa,depthTexture:new Rl(v.textureWidth,v.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:R.stencil,colorSpace:t.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}else{const Mt={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:u};x=new XRWebGLLayer(s,n,Mt),s.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),C=new Va(x.framebufferWidth,x.framebufferHeight,{format:Ha,type:aa,colorSpace:t.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(p),m=null,c=await s.requestReferenceSpace(d),te.setContext(s),te.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function st(L){for(let J=0;J<L.removed.length;J++){const Mt=L.removed[J],At=F.indexOf(Mt);At>=0&&(F[At]=null,P[At].disconnect(Mt))}for(let J=0;J<L.added.length;J++){const Mt=L.added[J];let At=F.indexOf(Mt);if(At===-1){for(let Dt=0;Dt<P.length;Dt++)if(Dt>=F.length){F.push(Mt),At=Dt;break}else if(F[Dt]===null){F[Dt]=Mt,At=Dt;break}if(At===-1)break}const St=P[At];St&&St.connect(Mt)}}function nt(L,J){J===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(J.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(s===null)return;let J=L.near,Mt=L.far;S.texture!==null&&(S.depthNear>0&&(J=S.depthNear),S.depthFar>0&&(Mt=S.depthFar)),at.near=q.near=B.near=J,at.far=q.far=B.far=Mt,(G!==at.near||$!==at.far)&&(s.updateRenderState({depthNear:at.near,depthFar:at.far}),G=at.near,$=at.far),at.layers.mask=L.layers.mask|6,B.layers.mask=at.layers.mask&-5,q.layers.mask=at.layers.mask&-3;const At=L.parent,St=at.cameras;nt(at,At);for(let Dt=0;Dt<St.length;Dt++)nt(St[Dt],At);at.projectionMatrix.copy(B.projectionMatrix),at.projectionMatrixInverse.copy(B.projectionMatrixInverse),z===null&&L.isPerspectiveCamera&&(z={camera:L,fov:L.fov,zoom:L.zoom}),ut(L,at,At)};function ut(L,J,Mt){Mt===null?L.matrix.copy(J.matrixWorld):(L.matrix.copy(Mt.matrixWorld),L.matrix.invert(),L.matrix.multiply(J.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(J.projectionMatrix),L.projectionMatrixInverse.copy(J.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=K0*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return at},this.getFoveation=function(){if(!(v===null&&x===null))return p},this.setFoveation=function(L){p=L,v!==null&&(v.fixedFoveation=L),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=L)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(at)},this.getCameraTexture=function(L){return E[L]};let yt=null;function Ht(L,J){if(g=J.getViewerPose(m||c),b=J,g!==null){const Mt=g.views;x!==null&&(t.setRenderTargetFramebuffer(C,x.framebuffer),t.setRenderTarget(C));let At=!1;Mt.length!==at.cameras.length&&(at.cameras.length=0,At=!0);for(let Rt=0;Rt<Mt.length;Rt++){const Vt=Mt[Rt];let ge=null;if(x!==null)ge=x.getViewport(Vt);else{const Ze=_.getViewSubImage(v,Vt);ge=Ze.viewport,Rt===0&&(t.setRenderTargetTextures(C,Ze.colorTexture,Ze.depthStencilTexture),t.setRenderTarget(C))}let me=Q[Rt];me===void 0&&(me=new va,me.layers.enable(Rt),me.viewport=new Ln,Q[Rt]=me),me.matrix.fromArray(Vt.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(Vt.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(ge.x,ge.y,ge.width,ge.height),Rt===0&&(at.matrix.copy(me.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale)),At===!0&&at.cameras.push(me)}const St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){_=a.getBinding();const Rt=_.getDepthInformation(Mt[0]);Rt&&Rt.isValid&&Rt.texture&&S.init(Rt,s.renderState)}if(St&&St.includes("camera-access")&&M){t.state.unbindTexture(),_=a.getBinding();for(let Rt=0;Rt<Mt.length;Rt++){const Vt=Mt[Rt].camera;if(Vt){let ge=E[Vt];ge||(ge=new _E,E[Vt]=ge);const me=_.getCameraImage(Vt);ge.sourceTexture=me}}}}for(let Mt=0;Mt<P.length;Mt++){const At=F[Mt],St=P[Mt];At!==null&&St!==void 0&&St.update(At,J,m||c)}yt&&yt(L,J),J.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:J}),b=null}const te=new yE;te.setAnimationLoop(Ht),this.setAnimationLoop=function(L){yt=L},this.dispose=function(){}}}const lD=new xn,DE=new Se;DE.set(-1,0,0,0,1,0,0,0,1);function uD(o,t){function n(S,E){S.matrixAutoUpdate===!0&&S.updateMatrix(),E.value.copy(S.matrix)}function a(S,E){E.color.getRGB(S.fogColor.value,vE(o)),E.isFog?(S.fogNear.value=E.near,S.fogFar.value=E.far):E.isFogExp2&&(S.fogDensity.value=E.density)}function s(S,E,R,U,C){E.isNodeMaterial?E.uniformsNeedUpdate=!1:E.isMeshBasicMaterial?u(S,E):E.isMeshLambertMaterial?(u(S,E),E.envMap&&(S.envMapIntensity.value=E.envMapIntensity)):E.isMeshToonMaterial?(u(S,E),_(S,E)):E.isMeshPhongMaterial?(u(S,E),g(S,E),E.envMap&&(S.envMapIntensity.value=E.envMapIntensity)):E.isMeshStandardMaterial?(u(S,E),v(S,E),E.isMeshPhysicalMaterial&&x(S,E,C)):E.isMeshMatcapMaterial?(u(S,E),b(S,E)):E.isMeshDepthMaterial?u(S,E):E.isMeshDistanceMaterial?(u(S,E),M(S,E)):E.isMeshNormalMaterial?u(S,E):E.isLineBasicMaterial?(c(S,E),E.isLineDashedMaterial&&d(S,E)):E.isPointsMaterial?p(S,E,R,U):E.isSpriteMaterial?m(S,E):E.isShadowMaterial?(S.color.value.copy(E.color),S.opacity.value=E.opacity):E.isShaderMaterial&&(E.uniformsNeedUpdate=!1)}function u(S,E){S.opacity.value=E.opacity,E.color&&S.diffuse.value.copy(E.color),E.emissive&&S.emissive.value.copy(E.emissive).multiplyScalar(E.emissiveIntensity),E.map&&(S.map.value=E.map,n(E.map,S.mapTransform)),E.alphaMap&&(S.alphaMap.value=E.alphaMap,n(E.alphaMap,S.alphaMapTransform)),E.bumpMap&&(S.bumpMap.value=E.bumpMap,n(E.bumpMap,S.bumpMapTransform),S.bumpScale.value=E.bumpScale,E.side===xi&&(S.bumpScale.value*=-1)),E.normalMap&&(S.normalMap.value=E.normalMap,n(E.normalMap,S.normalMapTransform),S.normalScale.value.copy(E.normalScale),E.side===xi&&S.normalScale.value.negate()),E.displacementMap&&(S.displacementMap.value=E.displacementMap,n(E.displacementMap,S.displacementMapTransform),S.displacementScale.value=E.displacementScale,S.displacementBias.value=E.displacementBias),E.emissiveMap&&(S.emissiveMap.value=E.emissiveMap,n(E.emissiveMap,S.emissiveMapTransform)),E.specularMap&&(S.specularMap.value=E.specularMap,n(E.specularMap,S.specularMapTransform)),E.alphaTest>0&&(S.alphaTest.value=E.alphaTest);const R=t.get(E),U=R.envMap,C=R.envMapRotation;U&&(S.envMap.value=U,S.envMapRotation.value.setFromMatrix4(lD.makeRotationFromEuler(C)).transpose(),U.isCubeTexture&&U.isRenderTargetTexture===!1&&S.envMapRotation.value.premultiply(DE),S.reflectivity.value=E.reflectivity,S.ior.value=E.ior,S.refractionRatio.value=E.refractionRatio),E.lightMap&&(S.lightMap.value=E.lightMap,S.lightMapIntensity.value=E.lightMapIntensity,n(E.lightMap,S.lightMapTransform)),E.aoMap&&(S.aoMap.value=E.aoMap,S.aoMapIntensity.value=E.aoMapIntensity,n(E.aoMap,S.aoMapTransform))}function c(S,E){S.diffuse.value.copy(E.color),S.opacity.value=E.opacity,E.map&&(S.map.value=E.map,n(E.map,S.mapTransform))}function d(S,E){S.dashSize.value=E.dashSize,S.totalSize.value=E.dashSize+E.gapSize,S.scale.value=E.scale}function p(S,E,R,U){S.diffuse.value.copy(E.color),S.opacity.value=E.opacity,S.size.value=E.size*R,S.scale.value=U*.5,E.map&&(S.map.value=E.map,n(E.map,S.uvTransform)),E.alphaMap&&(S.alphaMap.value=E.alphaMap,n(E.alphaMap,S.alphaMapTransform)),E.alphaTest>0&&(S.alphaTest.value=E.alphaTest)}function m(S,E){S.diffuse.value.copy(E.color),S.opacity.value=E.opacity,S.rotation.value=E.rotation,E.map&&(S.map.value=E.map,n(E.map,S.mapTransform)),E.alphaMap&&(S.alphaMap.value=E.alphaMap,n(E.alphaMap,S.alphaMapTransform)),E.alphaTest>0&&(S.alphaTest.value=E.alphaTest)}function g(S,E){S.specular.value.copy(E.specular),S.shininess.value=Math.max(E.shininess,1e-4)}function _(S,E){E.gradientMap&&(S.gradientMap.value=E.gradientMap)}function v(S,E){S.metalness.value=E.metalness,E.metalnessMap&&(S.metalnessMap.value=E.metalnessMap,n(E.metalnessMap,S.metalnessMapTransform)),S.roughness.value=E.roughness,E.roughnessMap&&(S.roughnessMap.value=E.roughnessMap,n(E.roughnessMap,S.roughnessMapTransform)),E.envMap&&(S.envMapIntensity.value=E.envMapIntensity)}function x(S,E,R){S.ior.value=E.ior,E.diffuseRoughness>0&&(S.diffuseRoughness.value=E.diffuseRoughness,E.diffuseRoughnessMap&&(S.diffuseRoughnessMap.value=E.diffuseRoughnessMap,n(E.diffuseRoughnessMap,S.diffuseRoughnessMapTransform))),E.sheen>0&&(S.sheenColor.value.copy(E.sheenColor).multiplyScalar(E.sheen),S.sheenRoughness.value=E.sheenRoughness,E.sheenColorMap&&(S.sheenColorMap.value=E.sheenColorMap,n(E.sheenColorMap,S.sheenColorMapTransform)),E.sheenRoughnessMap&&(S.sheenRoughnessMap.value=E.sheenRoughnessMap,n(E.sheenRoughnessMap,S.sheenRoughnessMapTransform))),E.clearcoat>0&&(S.clearcoat.value=E.clearcoat,S.clearcoatRoughness.value=E.clearcoatRoughness,E.clearcoatMap&&(S.clearcoatMap.value=E.clearcoatMap,n(E.clearcoatMap,S.clearcoatMapTransform)),E.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=E.clearcoatRoughnessMap,n(E.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),E.clearcoatNormalMap&&(S.clearcoatNormalMap.value=E.clearcoatNormalMap,n(E.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(E.clearcoatNormalScale),E.side===xi&&S.clearcoatNormalScale.value.negate())),E.dispersion>0&&(S.dispersion.value=E.dispersion),E.retroreflectivity>0&&(S.retroreflectivity.value=E.retroreflectivity),E.iridescence>0&&(S.iridescence.value=E.iridescence,S.iridescenceIOR.value=E.iridescenceIOR,S.iridescenceThicknessMinimum.value=E.iridescenceThicknessMinimum,S.iridescenceThicknessMaximum.value=E.iridescenceThicknessMaximum,E.iridescenceMap&&(S.iridescenceMap.value=E.iridescenceMap,n(E.iridescenceMap,S.iridescenceMapTransform)),E.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=E.iridescenceThicknessMap,n(E.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),E.transmission>0&&(S.transmission.value=E.transmission,S.transmissionSamplerMap.value=R.texture,S.transmissionSamplerSize.value.set(R.width,R.height),E.transmissionMap&&(S.transmissionMap.value=E.transmissionMap,n(E.transmissionMap,S.transmissionMapTransform)),S.thickness.value=E.thickness,E.thicknessMap&&(S.thicknessMap.value=E.thicknessMap,n(E.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=E.attenuationDistance,S.attenuationColor.value.copy(E.attenuationColor)),E.anisotropy>0&&(S.anisotropyVector.value.set(E.anisotropy*Math.cos(E.anisotropyRotation),E.anisotropy*Math.sin(E.anisotropyRotation)),E.anisotropyMap&&(S.anisotropyMap.value=E.anisotropyMap,n(E.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=E.specularIntensity,S.specularColor.value.copy(E.specularColor),E.specularColorMap&&(S.specularColorMap.value=E.specularColorMap,n(E.specularColorMap,S.specularColorMapTransform)),E.specularIntensityMap&&(S.specularIntensityMap.value=E.specularIntensityMap,n(E.specularIntensityMap,S.specularIntensityMapTransform))}function b(S,E){E.matcap&&(S.matcap.value=E.matcap)}function M(S,E){const R=t.get(E).light;S.referencePosition.value.setFromMatrixPosition(R.matrixWorld),S.nearDistance.value=R.shadow.camera.near,S.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:s}}function cD(o,t,n,a){let s={},u={};function c(R,U){const C=U.program;a.uniformBlockBinding(R,C,s[R.id])}function d(R,U){let C=s[R.id];C===void 0&&(b(R),C=p(R),s[R.id]=C,R.addEventListener("dispose",S));const P=U.program;a.updateUBOMapping(R,P);const F=t.render.frame;u[R.id]!==F&&(m(R),u[R.id]=F)}function p(R){const U=o.createBuffer(),C=R.__size,P=R.usage;return o.bindBuffer(o.UNIFORM_BUFFER,U),o.bufferData(o.UNIFORM_BUFFER,C,P),o.bindBuffer(o.UNIFORM_BUFFER,null),U}function m(R){const U=s[R.id],C=R.uniforms,P=R.__cache;o.bindBuffer(o.UNIFORM_BUFFER,U);for(let F=0,T=C.length;F<T;F++){const w=C[F];if(Array.isArray(w))for(let z=0,B=w.length;z<B;z++)g(w[z],F,z,P);else g(w,F,0,P)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function g(R,U,C,P){if(v(R,U,C,P)===!0){const F=R.__offset,T=R.value;if(Array.isArray(T)){let w=0;for(let z=0;z<T.length;z++){const B=T[z],q=M(B,!0);_(B,R.__data,w),w+=q.storage/Float32Array.BYTES_PER_ELEMENT}}else _(T,R.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,F,R.__data)}}function _(R,U,C){typeof R=="number"||typeof R=="boolean"?U[C]=R:R.isMatrix3?(U[C]=R.elements[0],U[C+1]=R.elements[1],U[C+2]=R.elements[2],U[C+3]=0,U[C+4]=R.elements[3],U[C+5]=R.elements[4],U[C+6]=R.elements[5],U[C+7]=0,U[C+8]=R.elements[6],U[C+9]=R.elements[7],U[C+10]=R.elements[8],U[C+11]=0):ArrayBuffer.isView(R)?U.set(R.subarray(0,U.length-C),C):R.toArray(U,C)}function v(R,U,C,P){const F=R.value,T=U+"_"+C;if(Array.isArray(F)){P[T]===void 0&&(P[T]=[]);const w=P[T];let z=!1;for(let B=0;B<F.length;B++)x(F[B],w,B)===!0&&(z=!0);return z}return x(F,P,T)}function x(R,U,C){if(U[C]===void 0)return typeof R=="number"||typeof R=="boolean"?U[C]=R:ArrayBuffer.isView(R)?U[C]=R.slice():U[C]=R.clone(),!0;{const P=U[C];if(typeof R=="number"||typeof R=="boolean"){if(P!==R)return U[C]=R,!0}else{if(ArrayBuffer.isView(R))return!0;if(P.equals(R)===!1)return P.copy(R),!0}}return!1}function b(R){const U=R.uniforms;let C=0;const P=16;for(let T=0,w=U.length;T<w;T++){const z=Array.isArray(U[T])?U[T]:[U[T]];for(let B=0,q=z.length;B<q;B++){const Q=z[B],at=Array.isArray(Q.value)?Q.value:[Q.value],G=Array.isArray(U[T])||Array.isArray(Q.value);let $=C;for(let k=0,st=at.length;k<st;k++){const nt=at[k],ut=M(nt,G),yt=C%P,Ht=yt%ut.boundary,te=yt+Ht;C+=Ht,te!==0&&P-te<ut.storage&&(C+=P-te),k===0&&($=C),C+=ut.storage}const V=Q.type==="int"?Int32Array:Q.type==="uint"?Uint32Array:Float32Array;Q.__data=new V((C-$)/Float32Array.BYTES_PER_ELEMENT),Q.__offset=$}}const F=C%P;return F>0&&(C+=P-F),R.__size=C,R.__cache={},this}function M(R,U){const C={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(C.boundary=4,C.storage=4):R.isVector2?(C.boundary=8,C.storage=8):R.isVector3||R.isColor?(C.boundary=16,C.storage=12):R.isVector4?(C.boundary=16,C.storage=16):R.isMatrix3?(C.boundary=16,C.storage=48):R.isMatrix4?(C.boundary=16,C.storage=64):R.isTexture?he("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(R)?(C.boundary=16,C.storage=R.byteLength):he("WebGLRenderer: Unsupported uniform value type.",R),U===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function S(R){const U=R.target;U.removeEventListener("dispose",S),o.deleteBuffer(s[U.id]),delete s[U.id],delete u[U.id]}function E(){for(const R in s)o.deleteBuffer(s[R]);s={},u={}}return{bind:c,update:d,dispose:E}}const fD=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Oa=null;function dD(){return Oa===null&&(Oa=new nC(fD,16,16,ao,Xa),Oa.name="DFG_LUT",Oa.minFilter=vi,Oa.magFilter=vi,Oa.wrapS=_r,Oa.wrapT=_r,Oa.generateMipmaps=!1,Oa.needsUpdate=!0),Oa}class LE{constructor(t={}){const{canvas:n=CR(),context:a=null,depth:s=!0,stencil:u=!1,alpha:c=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:v=!1,outputBufferType:x=aa}=t;this.isWebGLRenderer=!0;let b;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=a.getContextAttributes().alpha}else b=c;const M=x,S=new Set([Rg,Ag,bg]),E=new Set([aa,ka,Qu,Al,Eg,Tg]),R=new Uint32Array(4),U=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[]};let P=null,F=null;const T=[],w=[];let z=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const B=this;let q=!1,Q=null,at=null,G=null,$=null;this._outputColorSpace=gi;let V=0,k=0,st=null,nt=-1,ut=null;const yt=new Ln,Ht=new Ln;let te=null;const L=new Be(0);let J=0,Mt=n.width,At=n.height,St=1,Dt=null,Zt=null;const Rt=new Ln(0,0,Mt,At),Vt=new Ln(0,0,Mt,At);let ge=!1;const me=new wd,Ze=new Ug;let Pe=!1,we=!1;const re=new xn,Nt=new pt,Yt=new Ln,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ee=!1;function le(){return st===null?St:1}let j=a;function se(D,W){return n.getContext(D,W)}let Te,be,Lt,Le,ie,ht,O,A,Z,xt,gt,Ct,Pt,dt,_t,Ot,X,vt,mt,zt,Ut,Bt,ne;try{const D={alpha:!0,depth:s,stencil:u,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:g,failIfMajorPerformanceCaveat:_};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Sg}`),n.addEventListener("webglcontextlost",Kt,!1),n.addEventListener("webglcontextrestored",_e,!1),n.addEventListener("webglcontextcreationerror",qt,!1),j===null){const W="webgl2";if(j=se(W,D),j===null)throw se(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}oe()}catch(D){throw n.removeEventListener("webglcontextlost",Kt,!1),n.removeEventListener("webglcontextrestored",_e,!1),n.removeEventListener("webglcontextcreationerror",qt,!1),ke("WebGLRenderer: "+D.message),D}function oe(){Te=new gw(j),Te.init(),Ut=new iD(j,Te),be=new rw(j,Te,t,Ut),Lt=new eD(j,Te),be.reversedDepthBuffer&&v&&Lt.buffers.depth.setReversed(!0),at=j.createFramebuffer(),G=j.createFramebuffer(),$=j.createFramebuffer(),Le=new xw(j),ie=new GN,ht=new nD(j,Te,Lt,ie,be,Ut,Le),O=new mw(B),A=new yC(j),Bt=new iw(j,A),Z=new _w(j,A,Le,Bt),xt=new yw(j,Z,A,Bt,Le),vt=new Sw(j,be,ht),_t=new sw(ie),gt=new HN(B,O,Te,be,Bt,_t),Ct=new uD(B,ie),Pt=new kN,dt=new ZN(Te),X=new nw(B,O,Lt,xt,b,p),Ot=new tD(B,xt,be),ne=new cD(j,Le,be,Lt),mt=new aw(j,Te,Le),zt=new vw(j,Te,Le),Le.programs=gt.programs,B.capabilities=be,B.extensions=Te,B.properties=ie,B.renderLists=Pt,B.shadowMap=Ot,B.state=Lt,B.info=Le}M!==aa&&(z=new Ew(M,n.width,n.height,d,s,u));const wt=new oD(B,j);this.xr=wt,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){const D=Te.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=Te.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(D){D!==void 0&&(St=D,this.setSize(Mt,At,!1))},this.getSize=function(D){return D.set(Mt,At)},this.setSize=function(D,W,ft=!0){if(wt.isPresenting){he("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=D,At=W,n.width=Math.floor(D*St),n.height=Math.floor(W*St),ft===!0&&(n.style.width=D+"px",n.style.height=W+"px"),z!==null&&z.setSize(n.width,n.height),this.setViewport(0,0,D,W)},this.getDrawingBufferSize=function(D){return D.set(Mt*St,At*St).floor()},this.setDrawingBufferSize=function(D,W,ft){Mt=D,At=W,St=ft,n.width=Math.floor(D*ft),n.height=Math.floor(W*ft),this.setViewport(0,0,D,W)},this.setEffects=function(D){if(M===aa){ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let W=0;W<D.length;W++)if(D[W].isOutputPass===!0){he("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(yt)},this.getViewport=function(D){return D.copy(Rt)},this.setViewport=function(D,W,ft,rt){D.isVector4?Rt.set(D.x,D.y,D.z,D.w):Rt.set(D,W,ft,rt),Lt.viewport(yt.copy(Rt).multiplyScalar(le()).round())},this.getScissor=function(D){return D.copy(Vt)},this.setScissor=function(D,W,ft,rt){D.isVector4?Vt.set(D.x,D.y,D.z,D.w):Vt.set(D,W,ft,rt),Lt.scissor(Ht.copy(Vt).multiplyScalar(le()).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(D){Lt.setScissorTest(ge=D)},this.setOpaqueSort=function(D){Dt=D},this.setTransparentSort=function(D){Zt=D},this.getClearColor=function(D){return D.copy(X.getClearColor())},this.setClearColor=function(){X.setClearColor(...arguments)},this.getClearAlpha=function(){return X.getClearAlpha()},this.setClearAlpha=function(){X.setClearAlpha(...arguments)},this.clear=function(D=!0,W=!0,ft=!0){let rt=0;if(D){let ot=!1;if(st!==null){const It=st.texture.format;ot=S.has(It)}if(ot){const It=st.texture.type,jt=E.has(It),Ft=X.getClearColor(),kt=X.getClearAlpha(),Jt=Ft.r,ce=Ft.g,ve=Ft.b;jt?(R[0]=Jt,R[1]=ce,R[2]=ve,R[3]=kt,j.clearBufferuiv(j.COLOR,0,R)):(U[0]=Jt,U[1]=ce,U[2]=ve,U[3]=kt,j.clearBufferiv(j.COLOR,0,U))}else rt|=j.COLOR_BUFFER_BIT}W&&(rt|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ft&&(rt|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),rt!==0&&j.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),Q=D},this.dispose=function(){n.removeEventListener("webglcontextlost",Kt,!1),n.removeEventListener("webglcontextrestored",_e,!1),n.removeEventListener("webglcontextcreationerror",qt,!1),X.dispose(),Pt.dispose(),dt.dispose(),ht.dispose(),ie.dispose(),O.dispose(),xt.dispose(),Z.dispose(),Bt.dispose(),ne.dispose(),gt.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",Rr),wt.removeEventListener("sessionend",Fl),Wa.stop()};function Kt(D){D.preventDefault(),yy("WebGLRenderer: Context Lost."),q=!0}function _e(){yy("WebGLRenderer: Context Restored."),q=!1;const D=Le.autoReset,W=Ot.enabled,ft=Ot.autoUpdate,rt=Ot.needsUpdate,ot=Ot.type;oe(),Le.autoReset=D,Ot.enabled=W,Ot.autoUpdate=ft,Ot.needsUpdate=rt,Ot.type=ot}function qt(D){ke("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Xe(D){const W=D.target;W.removeEventListener("dispose",Xe),dn(W)}function dn(D){Ai(D),ie.remove(D)}function Ai(D){const W=ie.get(D).programs;W!==void 0&&(W.forEach(function(ft){gt.releaseProgram(ft)}),D.isShaderMaterial&&gt.releaseShaderCache(D))}this.renderBufferDirect=function(D,W,ft,rt,ot,It){W===null&&(W=ue);const jt=ot.isMesh&&ot.matrixWorld.determinantAffine()<0,Ft=vc(D,W,ft,rt,ot);Lt.setMaterial(rt,jt);let kt=ft.index,Jt=1;if(rt.wireframe===!0){if(kt=Z.getWireframeAttribute(ft),kt===void 0)return;Jt=2}const ce=ft.drawRange,ve=ft.attributes.position;let Gt=ce.start*Jt,Re=(ce.start+ce.count)*Jt;It!==null&&(Gt=Math.max(Gt,It.start*Jt),Re=Math.min(Re,(It.start+It.count)*Jt)),kt!==null?(Gt=Math.max(Gt,0),Re=Math.min(Re,kt.count)):ve!=null&&(Gt=Math.max(Gt,0),Re=Math.min(Re,ve.count));const hn=Re-Gt;if(hn<0||hn===1/0)return;Bt.setup(ot,rt,Ft,ft,kt);let Ke,Ie=mt;if(kt!==null&&(Ke=A.get(kt),Ie=zt,Ie.setIndex(Ke)),ot.isMesh)rt.wireframe===!0?(Lt.setLineWidth(rt.wireframeLinewidth*le()),Ie.setMode(j.LINES)):Ie.setMode(j.TRIANGLES);else if(ot.isLine){let pn=rt.linewidth;pn===void 0&&(pn=1),Lt.setLineWidth(pn*le()),ot.isLineSegments?Ie.setMode(j.LINES):ot.isLineLoop?Ie.setMode(j.LINE_LOOP):Ie.setMode(j.LINE_STRIP)}else ot.isPoints?Ie.setMode(j.POINTS):ot.isSprite&&Ie.setMode(j.TRIANGLES);if(ot.isBatchedMesh)if(Te.get("WEBGL_multi_draw"))Ie.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else{const pn=ot._multiDrawStarts,$t=ot._multiDrawCounts,zn=ot._multiDrawCount,Ge=kt?A.get(kt).bytesPerElement:1,Ya=ie.get(rt).currentProgram.getUniforms();for(let de=0;de<zn;de++)Ya.setValue(j,"_gl_DrawID",de),Ie.render(pn[de]/Ge,$t[de])}else if(ot.isInstancedMesh)Ie.renderInstances(Gt,hn,ot.count);else if(ft.isInstancedBufferGeometry){const pn=ft._maxInstanceCount!==void 0?ft._maxInstanceCount:1/0,$t=Math.min(ft.instanceCount,pn);Ie.renderInstances(Gt,hn,$t)}else Ie.render(Gt,hn)};function ys(D,W,ft,rt){Q!==null&&D.isNodeMaterial&&Q.setObject(rt,D),Pe===!0&&_t.setState(D,ft,!1),D.transparent===!0&&D.side===mr&&D.forceSinglePass===!1?(D.side=xi,D.needsUpdate=!0,wr(D,W,rt),D.side=io,D.needsUpdate=!0,wr(D,W,rt),D.side=mr):wr(D,W,rt)}this.compile=function(D,W,ft=null){ft===null&&(ft=D),Q!==null&&Q.renderStart(D,W,ft),F=dt.get(ft),F.init(W),w.push(F),ft.traverseVisible(function(ot){ot.isLight&&ot.layers.test(W.layers)&&(F.pushLight(ot),ot.castShadow&&F.pushShadow(ot))}),D!==ft&&D.traverseVisible(function(ot){ot.isLight&&ot.layers.test(W.layers)&&(F.pushLight(ot),ot.castShadow&&F.pushShadow(ot))}),F.setupLights(),Q!==null&&Q.updateLights(F.state.lightsArray),we=this.localClippingEnabled,Pe=_t.init(this.clippingPlanes,we),Pe===!0&&_t.setGlobalState(this.clippingPlanes,W),Q!==null&&Ot.render(F.state.shadowsArray,ft,W);const rt=new Set;return D.traverse(function(ot){if(!(ot.isMesh||ot.isPoints||ot.isLine||ot.isSprite))return;const It=ot.material;if(It)if(Array.isArray(It))for(let jt=0;jt<It.length;jt++){const Ft=It[jt];ys(Ft,ft,W,ot),rt.add(Ft)}else ys(It,ft,W,ot),rt.add(It)}),F=w.pop(),Q!==null&&Q.renderEnd(),rt},this.compileAsync=function(D,W,ft=null){const rt=this.compile(D,W,ft);return new Promise(ot=>{function It(){if(rt.forEach(function(jt){const kt=ie.get(jt).currentProgram;(kt===void 0||kt.isReady())&&rt.delete(jt)}),rt.size===0){ot(D);return}setTimeout(It,10)}Te.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let oa=null;function lo(D){oa&&oa(D)}function Rr(){Wa.stop()}function Fl(){Wa.start()}const Wa=new yE;Wa.setAnimationLoop(lo),typeof self<"u"&&Wa.setContext(self),this.setAnimationLoop=function(D){oa=D,wt.setAnimationLoop(D),D===null?Wa.stop():Wa.start()},wt.addEventListener("sessionstart",Rr),wt.addEventListener("sessionend",Fl),this.render=function(D,W){if(W!==void 0&&W.isCamera!==!0){ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(q===!0)return;Q!==null&&Q.renderStart(D,W);const ft=wt.enabled===!0&&wt.isPresenting===!0,rt=z!==null&&(st===null||ft)&&z.begin(B,st);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(W),W=wt.getCamera()),D.isScene===!0&&D.onBeforeRender(B,D,W,st),F=dt.get(D,w.length),F.init(W),F.state.textureUnits=ht.getTextureUnits(),w.push(F),re.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?Ze.setFromArrayCamera(W):me.setFromProjectionMatrix(re,ya,W.reversedDepth),we=this.localClippingEnabled,Pe=_t.init(this.clippingPlanes,we),P=Pt.get(D,T.length),P.init(),T.push(P),this.info.render.frame++,wt.enabled===!0&&wt.isPresenting===!0){const jt=B.xr.getDepthSensingMesh();jt!==null&&uo(jt,W,-1/0,B.sortObjects)}uo(D,W,0,B.sortObjects),P.finish(),Q!==null&&Q.updateLights(F.state.lightsArray),B.sortObjects===!0&&P.sort(Dt,Zt),Ee=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,Ee&&X.addToRenderList(P,D),this.info.autoReset===!0&&this.info.reset(),Pe===!0&&_t.beginShadows();const ot=F.state.shadowsArray;if(Ot.render(ot,D,W),Pe===!0&&_t.endShadows(),(rt&&z.hasRenderPass())===!1){const jt=P.opaque,Ft=P.transmissive;if(F.setupLights(),W.isArrayCamera){const kt=W.cameras;if(Ft.length>0)for(let Jt=0,ce=kt.length;Jt<ce;Jt++){const ve=kt[Jt];Cr(jt,Ft,D,ve)}Ee&&X.render(D);for(let Jt=0,ce=kt.length;Jt<ce;Jt++){const ve=kt[Jt];co(P,D,ve,ve.viewport)}}else Ft.length>0&&Cr(jt,Ft,D,W),Ee&&X.render(D),co(P,D,W)}st!==null&&k===0&&(ht.updateMultisampleRenderTarget(st),ht.updateRenderTargetMipmap(st)),rt&&z.end(B),D.isScene===!0&&D.onAfterRender(B,D,W),Bt.resetDefaultState(),nt=-1,ut=null,w.pop(),w.length>0?(F=w[w.length-1],ht.setTextureUnits(F.state.textureUnits),Pe===!0&&_t.setGlobalState(B.clippingPlanes,F.state.camera)):F=null,T.pop(),T.length>0?P=T[T.length-1]:P=null,Q!==null&&Q.renderEnd()};function uo(D,W,ft,rt){if(D.visible===!1)return;if(D.layers.test(W.layers)){if(D.isGroup)ft=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(W);else if(D.isLight)F.pushLight(D),D.castShadow&&F.pushShadow(D);else if(D.isSprite){const jt=W.isArrayCamera?Ze:me;if(!D.frustumCulled||D.intersectsFrustum(jt)){rt&&Yt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(re);const Ft=xt.update(D),kt=D.material;kt.visible&&P.push(D,Ft,kt,ft,Yt.z,null,W)}}else if(D.isMesh||D.isLine||D.isPoints){const jt=W.isArrayCamera?Ze:me;if(!D.frustumCulled||D.intersectsFrustum(jt)){const Ft=xt.update(D),kt=D.material;if(rt&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Yt.copy(D.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),Yt.copy(Ft.boundingSphere.center)),Yt.applyMatrix4(D.matrixWorld).applyMatrix4(re)),Array.isArray(kt)){const Jt=Ft.groups;for(let ce=0,ve=Jt.length;ce<ve;ce++){const Gt=Jt[ce],Re=kt[Gt.materialIndex];Re&&Re.visible&&P.push(D,Ft,Re,ft,Yt.z,Gt,W)}}else kt.visible&&P.push(D,Ft,kt,ft,Yt.z,null,W)}}}const It=D.children;for(let jt=0,Ft=It.length;jt<Ft;jt++)uo(It[jt],W,ft,rt)}function co(D,W,ft,rt){const{opaque:ot,transmissive:It,transparent:jt}=D;F.setupLightsView(ft),Pe===!0&&_t.setGlobalState(B.clippingPlanes,ft),rt&&Lt.viewport(yt.copy(rt)),ot.length>0&&fo(ot,W,ft),It.length>0&&fo(It,W,ft),jt.length>0&&fo(jt,W,ft),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function Cr(D,W,ft,rt){if((ft.isScene===!0?ft.overrideMaterial:null)!==null)return;if(F.state.transmissionRenderTarget[rt.id]===void 0){const Gt=Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float");F.state.transmissionRenderTarget[rt.id]=new Va(1,1,{generateMipmaps:!0,type:Gt?Xa:aa,minFilter:ls,samples:Math.max(4,be.samples),stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Fe.workingColorSpace})}const It=F.state.transmissionRenderTarget[rt.id],jt=rt.viewport||yt;It.setSize(jt.z*B.transmissionResolutionScale,jt.w*B.transmissionResolutionScale);const Ft=B.getRenderTarget(),kt=B.getActiveCubeFace(),Jt=B.getActiveMipmapLevel();B.setRenderTarget(It),B.getClearColor(L),J=B.getClearAlpha(),J<1&&B.setClearColor(16777215,.5),B.clear(),Ee&&X.render(ft);const ce=B.toneMapping;B.toneMapping=vr;const ve=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),F.setupLightsView(rt),Pe===!0&&_t.setGlobalState(B.clippingPlanes,rt),fo(D,ft,rt),ht.updateMultisampleRenderTarget(It),ht.updateRenderTargetMipmap(It),Te.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let Re=0,hn=W.length;Re<hn;Re++){const Ke=W[Re],{object:Ie,geometry:pn,material:$t,group:zn}=Ke;if($t.side===mr&&Ie.layers.test(rt.layers)){const Ge=$t.side;$t.side=xi,$t.needsUpdate=!0,zl(Ie,ft,rt,pn,$t,zn),$t.side=Ge,$t.needsUpdate=!0,Gt=!0}}Gt===!0&&(ht.updateMultisampleRenderTarget(It),ht.updateRenderTargetMipmap(It))}B.setRenderTarget(Ft,kt,Jt),B.setClearColor(L,J),ve!==void 0&&(rt.viewport=ve),B.toneMapping=ce}function fo(D,W,ft){const rt=W.isScene===!0?W.overrideMaterial:null;for(let ot=0,It=D.length;ot<It;ot++){const jt=D[ot],{object:Ft,geometry:kt,group:Jt}=jt;let ce=jt.material;ce.allowOverride===!0&&rt!==null&&(ce=rt),Ft.layers.test(ft.layers)&&zl(Ft,W,ft,kt,ce,Jt)}}function zl(D,W,ft,rt,ot,It){Q!==null&&ot.isNodeMaterial&&Q.setObject(D,ot),D.onBeforeRender(B,W,ft,rt,ot,It),D.modelViewMatrix.multiplyMatrices(ft.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),ot.onBeforeRender(B,W,ft,rt,D,It),ot.transparent===!0&&ot.side===mr&&ot.forceSinglePass===!1?(ot.side=xi,ot.needsUpdate=!0,B.renderBufferDirect(ft,W,rt,ot,D,It),ot.side=io,ot.needsUpdate=!0,B.renderBufferDirect(ft,W,rt,ot,D,It),ot.side=mr):B.renderBufferDirect(ft,W,rt,ot,D,It),D.onAfterRender(B,W,ft,rt,ot,It)}function Bl(D){let W=0;for(const ft of D)ft.texture!==null&&W++;return W}function wr(D,W,ft){W.isScene!==!0&&(W=ue);const rt=ie.get(D),ot=F.state.lights,It=F.state.shadowsArray,jt=ot.state.version,Ft=gt.getParameters(D,ot.state,It,W,ft,F.state.lightProbeGridArray),kt=gt.getProgramCacheKey(Ft);let Jt=rt.programs;rt.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?W.environment:null,rt.fog=W.fog;const ce=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;rt.envMap=O.get(D.envMap||rt.environment,ce),rt.envMapRotation=rt.environment!==null&&D.envMap===null?W.environmentRotation:D.envMapRotation,Jt===void 0&&(D.addEventListener("dispose",Xe),Jt=new Map,rt.programs=Jt,rt.programVariants=new Map);let ve=Jt.get(kt);if(ve!==void 0){if(rt.currentProgram===ve&&rt.lightsStateVersion===jt)return Gl(D,Ft),ve}else Ft.uniforms=gt.getUniforms(D),Q!==null&&D.isNodeMaterial&&Q.build(D,ft,Ft),D.onBeforeCompile(Ft,B),ve=gt.acquireProgram(Ft,kt),Jt.set(kt,ve),rt.uniforms=Ft.uniforms;const Gt=rt.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Gt.clippingPlanes=_t.uniform),Gl(D,Ft),rt.needsLights=Un(D),rt.lightsStateVersion=jt,rt.needsLights&&(Gt.ambientLightColor.value=ot.state.ambient,Gt.lightProbe.value=ot.state.probe,Gt.sunLights.value=ot.state.sun,Gt.sunLightShadows.value=ot.state.sunShadow,Gt.directionalLights.value=ot.state.directional,Gt.directionalLightShadows.value=ot.state.directionalShadow,Gt.spotLights.value=ot.state.spot,Gt.spotLightShadows.value=ot.state.spotShadow,Gt.rectAreaLights.value=ot.state.rectArea,Gt.ltc_1.value=ot.state.rectAreaLTC1,Gt.ltc_2.value=ot.state.rectAreaLTC2,Gt.pointLights.value=ot.state.point,Gt.pointLightShadows.value=ot.state.pointShadow,Gt.hemisphereLights.value=ot.state.hemi,Gt.sunShadowMatrix.value=ot.state.sunShadowMatrix,Gt.sunShadowCascade.value=ot.state.sunShadowCascade,Gt.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,Gt.spotLightMatrix.value=ot.state.spotLightMatrix,Gt.spotLightMap.value=ot.state.spotLightMap,Gt.pointShadowMatrix.value=ot.state.pointShadowMatrix),rt.numLightProbeGrids=Bl(F.state.lightProbeGridArray),rt.currentProgram=ve,rt.uniformsList=null,ve}function Hl(D,W,ft,rt,ot){const It=ie.get(D),jt=It.currentProgram.id+","+rt+","+ot;let Ft=It.programVariants.get(jt);return Ft===void 0?(Ft=wr(D,W,ft),It.programVariants.set(jt,Ft)):(It.currentProgram=Ft,It.uniformsList=null,It.outputColorSpace=rt,It.toneMapping=ot),Ft}function ho(D){if(D.uniformsList===null){const W=D.currentProgram.getUniforms();D.uniformsList=xd.seqWithValue(W.seq,D.uniforms)}return D.uniformsList}function Gl(D,W){const ft=ie.get(D);ft.outputColorSpace=W.outputColorSpace,ft.batching=W.batching,ft.batchingColor=W.batchingColor,ft.instancing=W.instancing,ft.instancingColor=W.instancingColor,ft.instancingMorph=W.instancingMorph,ft.skinning=W.skinning,ft.morphTargets=W.morphTargets,ft.morphNormals=W.morphNormals,ft.morphColors=W.morphColors,ft.morphTargetsCount=W.morphTargetsCount,ft.numClippingPlanes=W.numClippingPlanes,ft.numIntersection=W.numClipIntersection,ft.vertexAlphas=W.vertexAlphas,ft.vertexTangents=W.vertexTangents,ft.toneMapping=W.toneMapping}function vc(D,W,ft,rt,ot){W.isScene!==!0&&(W=ue),ht.resetTextureUnits();const It=W.fog,jt=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial?W.environment:null,Ft=st===null?B.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Fe.workingColorSpace,kt=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial&&!rt.envMap||rt.isMeshPhongMaterial&&!rt.envMap,Jt=O.get(rt.envMap||jt,kt),ce=rt.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,ve=!!ft.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),Gt=!!ft.morphAttributes.position,Re=!!ft.morphAttributes.normal,hn=!!ft.morphAttributes.color;let Ke=vr;rt.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Ke=B.toneMapping);const Ie=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,pn=Ie!==void 0?Ie.length:0,$t=ie.get(rt),zn=F.state.lights;if(Pe===!0&&(we===!0||D!==ut)){const un=D===ut&&rt.id===nt;_t.setState(rt,D,un)}let Ge=!1,Ya=!1;rt.version===$t.__version?$t.needsLights&&$t.lightsStateVersion!==zn.state.version||ot.isBatchedMesh&&$t.batching===!1||!ot.isBatchedMesh&&$t.batching===!0||ot.isBatchedMesh&&$t.batchingColor===!0&&ot._colorsTexture===null||ot.isBatchedMesh&&$t.batchingColor===!1&&ot._colorsTexture!==null||ot.isInstancedMesh&&$t.instancing===!1||!ot.isInstancedMesh&&$t.instancing===!0||ot.isSkinnedMesh&&$t.skinning===!1||!ot.isSkinnedMesh&&$t.skinning===!0||ot.isInstancedMesh&&$t.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&$t.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&$t.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&$t.instancingMorph===!1&&ot.morphTexture!==null||$t.envMap!==Jt||rt.fog===!0&&$t.fog!==It||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==_t.numPlanes||$t.numIntersection!==_t.numIntersection)||$t.vertexAlphas!==ce||$t.vertexTangents!==ve||$t.morphTargets!==Gt||$t.morphNormals!==Re||$t.morphColors!==hn||$t.morphTargetsCount!==pn||$t.numLightProbeGrids!==Bl(F.state.lightProbeGridArray)?Ge=!0:($t.outputColorSpace!==Ft||$t.toneMapping!==Ke)&&(Ya=!0):(Ge=!0,$t.__version=rt.version);let de=$t.currentProgram;(Ge===!0||Ya===!0)&&(de=Ya===!0?Hl(rt,W,ot,Ft,Ke):wr(rt,W,ot),Q&&rt.isNodeMaterial&&Q.onUpdateProgram(rt,de,$t));let Ms=!1,Ri=!1,qi=!1;const xe=de.getUniforms(),qe=$t.uniforms;if(Lt.useProgram(de.program)&&(Ms=!0,Ri=!0,qi=!0),rt.id!==nt&&(nt=rt.id,Ri=!0),Ms||ut!==D){Lt.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),xe.setValue(j,"projectionMatrix",D.projectionMatrix),xe.setValue(j,"viewMatrix",D.matrixWorldInverse);const Sn=xe.map.cameraPosition;Sn!==void 0&&Sn.setValue(j,Nt.setFromMatrixPosition(D.matrixWorld)),be.logarithmicDepthBuffer&&xe.setValue(j,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&xe.setValue(j,"isOrthographic",D.isOrthographicCamera===!0),ut!==D&&(ut=D,Ri=!0,qi=!0)}if($t.needsLights&&(zn.state.sunShadowMap.length>0&&xe.setValue(j,"sunShadowMap",zn.state.sunShadowMap,ht),zn.state.directionalShadowMap.length>0&&xe.setValue(j,"directionalShadowMap",zn.state.directionalShadowMap,ht),zn.state.spotShadowMap.length>0&&xe.setValue(j,"spotShadowMap",zn.state.spotShadowMap,ht),zn.state.pointShadowMap.length>0&&xe.setValue(j,"pointShadowMap",zn.state.pointShadowMap,ht)),ot.isSkinnedMesh){xe.setOptional(j,ot,"bindMatrix"),xe.setOptional(j,ot,"bindMatrixInverse");const un=ot.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),xe.setValue(j,"boneTexture",un.boneTexture,ht))}ot.isBatchedMesh&&(xe.setOptional(j,ot,"batchingTexture"),xe.setValue(j,"batchingTexture",ot._matricesTexture,ht),xe.setOptional(j,ot,"batchingIdTexture"),xe.setValue(j,"batchingIdTexture",ot._indirectTexture,ht),xe.setOptional(j,ot,"batchingColorTexture"),ot._colorsTexture!==null&&xe.setValue(j,"batchingColorTexture",ot._colorsTexture,ht));const ci=ft.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&vt.update(ot,ft,de),(Ri||$t.receiveShadow!==ot.receiveShadow)&&($t.receiveShadow=ot.receiveShadow,xe.setValue(j,"receiveShadow",ot.receiveShadow)),(rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial)&&rt.envMap===null&&W.environment!==null&&(qe.envMapIntensity.value=W.environmentIntensity),qe.dfgLUT!==void 0&&(qe.dfgLUT.value=dD()),Ri){if(xe.setValue(j,"toneMappingExposure",B.toneMappingExposure),$t.needsLights&&la(qe,qi),It&&rt.fog===!0&&Ct.refreshFogUniforms(qe,It),Ct.refreshMaterialUniforms(qe,rt,St,At,F.state.transmissionRenderTarget[D.id]),$t.needsLights&&$t.numLightProbeGrids>0){const un=C;let Sn=0;for(const Wi of F.state.lightProbeGridArray)Wi.texture!==null&&(un.textures[Sn]=Wi.texture,un.min[Sn]=Wi.boundingBox.min,un.max[Sn]=Wi.boundingBox.max,un.resolution[Sn]=Wi.resolution,Sn++);for(const Wi in un)un[Wi].length=Sn;qe.probesSH.value=un.textures,qe.probesMin.value=un.min,qe.probesMax.value=un.max,qe.probesResolution.value=un.resolution}xd.upload(j,ho($t),qe,ht)}if(rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(xd.upload(j,ho($t),qe,ht),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&xe.setValue(j,"center",ot.center),xe.setValue(j,"modelViewMatrix",ot.modelViewMatrix),xe.setValue(j,"normalMatrix",ot.normalMatrix),xe.setValue(j,"modelMatrix",ot.matrixWorld),rt.uniformsGroups!==void 0){const un=rt.uniformsGroups;for(let Sn=0,Wi=un.length;Sn<Wi;Sn++){const xc=un[Sn];ne.update(xc,de),ne.bind(xc,de)}}return de}function la(D,W){D.ambientLightColor.needsUpdate=W,D.lightProbe.needsUpdate=W,D.sunLights.needsUpdate=W,D.sunLightShadows.needsUpdate=W,D.directionalLights.needsUpdate=W,D.directionalLightShadows.needsUpdate=W,D.pointLights.needsUpdate=W,D.pointLightShadows.needsUpdate=W,D.spotLights.needsUpdate=W,D.spotLightShadows.needsUpdate=W,D.rectAreaLights.needsUpdate=W,D.hemisphereLights.needsUpdate=W}function Un(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return st},this.setRenderTargetTextures=function(D,W,ft){const rt=ie.get(D);rt.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),ie.get(D.texture).__webglTexture=W,ie.get(D.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:ft,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,W){const ft=ie.get(D);ft.__webglFramebuffer=W,ft.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(D,W=0,ft=0){st=D,V=W,k=ft;let rt=null,ot=!1,It=!1;if(D){const Ft=ie.get(D);if(Ft.__useDefaultFramebuffer!==void 0){Lt.bindFramebuffer(j.FRAMEBUFFER,Ft.__webglFramebuffer),yt.copy(D.viewport),Ht.copy(D.scissor),te=D.scissorTest,Lt.viewport(yt),Lt.scissor(Ht),Lt.setScissorTest(te),nt=-1;return}else if(Ft.__webglFramebuffer===void 0)ht.setupRenderTarget(D);else if(Ft.__hasExternalTextures)ht.rebindTextures(D,ie.get(D.texture).__webglTexture,ie.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const ce=D.depthTexture;if(Ft.__boundDepthTexture!==ce){if(ce!==null&&ie.has(ce)&&(D.width!==ce.image.width||D.height!==ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ht.setupDepthRenderbuffer(D)}}const kt=D.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(It=!0);const Jt=ie.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Jt[W])?rt=Jt[W][ft]:rt=Jt[W],ot=!0):D.samples>0&&ht.useMultisampledRTT(D)===!1?rt=ie.get(D).__webglMultisampledFramebuffer:Array.isArray(Jt)?rt=Jt[ft]:rt=Jt,yt.copy(D.viewport),Ht.copy(D.scissor),te=D.scissorTest}else yt.copy(Rt).multiplyScalar(St).floor(),Ht.copy(Vt).multiplyScalar(St).floor(),te=ge;if(ft!==0&&(rt=at),Lt.bindFramebuffer(j.FRAMEBUFFER,rt)&&Lt.drawBuffers(D,rt),Lt.viewport(yt),Lt.scissor(Ht),Lt.setScissorTest(te),ot){const Ft=ie.get(D.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ft.__webglTexture,ft)}else if(It){const Ft=W;for(let kt=0;kt<D.textures.length;kt++){const Jt=ie.get(D.textures[kt]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+kt,Jt.__webglTexture,ft,Ft)}}else if(D!==null&&ft!==0){const Ft=ie.get(D.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Ft.__webglTexture,ft)}nt=-1};function Xn(D){const W=ie.get(D);return(W.__readFormat!==D.format||W.__readType!==D.type)&&(W.__readFormat=D.format,W.__readType=D.type,W.__formatReadable=be.textureFormatReadable(D.format),W.__typeReadable=be.textureTypeReadable(D.type)),W}this.readRenderTargetPixels=function(D,W,ft,rt,ot,It,jt,Ft=0){if(!(D&&D.isWebGLRenderTarget)){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=ie.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&jt!==void 0&&(kt=kt[jt],Array.isArray(kt)&&(kt=kt[0])),kt){Lt.bindFramebuffer(j.FRAMEBUFFER,kt);try{const Jt=D.textures[Ft],ce=Jt.format,ve=Jt.type;D.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Ft);const Gt=Xn(Jt);if(Gt.__formatReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Gt.__typeReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=D.width-rt&&ft>=0&&ft<=D.height-ot&&j.readPixels(W,ft,rt,ot,Ut.convert(ce),Ut.convert(ve),It)}finally{const Jt=st!==null?ie.get(st).__webglFramebuffer:null;Lt.bindFramebuffer(j.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(D,W,ft,rt,ot,It,jt,Ft=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=ie.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&jt!==void 0&&(kt=kt[jt],Array.isArray(kt)&&(kt=kt[0])),kt)if(W>=0&&W<=D.width-rt&&ft>=0&&ft<=D.height-ot){Lt.bindFramebuffer(j.FRAMEBUFFER,kt);const Jt=D.textures[Ft],ce=Jt.format,ve=Jt.type;D.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Ft);const Gt=Xn(Jt);if(Gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Re=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,Re),j.bufferData(j.PIXEL_PACK_BUFFER,It.byteLength,j.STREAM_READ),j.readPixels(W,ft,rt,ot,Ut.convert(ce),Ut.convert(ve),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null);const hn=st!==null?ie.get(st).__webglFramebuffer:null;Lt.bindFramebuffer(j.FRAMEBUFFER,hn);const Ke=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await wR(j,Ke,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,Re),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,It),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer(Re),j.deleteSync(Ke),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,W=null,ft=0){const rt=Math.pow(2,-ft),ot=Math.floor(D.image.width*rt),It=Math.floor(D.image.height*rt),jt=W!==null?W.x:0,Ft=W!==null?W.y:0;ht.setTexture2D(D,0),j.copyTexSubImage2D(j.TEXTURE_2D,ft,0,0,jt,Ft,ot,It),Lt.unbindTexture()},this.copyTextureToTexture=function(D,W,ft=null,rt=null,ot=0,It=0){let jt,Ft,kt,Jt,ce,ve,Gt,Re,hn;const Ke=D.isCompressedTexture?D.mipmaps[It]:D.image;if(ft!==null)jt=ft.max.x-ft.min.x,Ft=ft.max.y-ft.min.y,kt=ft.isBox3?ft.max.z-ft.min.z:1,Jt=ft.min.x,ce=ft.min.y,ve=ft.isBox3?ft.min.z:0;else{const xe=Math.pow(2,-ot);jt=Math.floor(Ke.width*xe),Ft=Math.floor(Ke.height*xe),D.isDataArrayTexture?kt=Ke.depth:D.isData3DTexture?kt=Math.floor(Ke.depth*xe):kt=1,Jt=0,ce=0,ve=0}rt!==null?(Gt=rt.x,Re=rt.y,hn=rt.z):(Gt=0,Re=0,hn=0);const Ie=Ut.convert(W.format),pn=Ut.convert(W.type);let $t;W.isData3DTexture?(ht.setTexture3D(W,0),$t=j.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(ht.setTexture2DArray(W,0),$t=j.TEXTURE_2D_ARRAY):(ht.setTexture2D(W,0),$t=j.TEXTURE_2D),Lt.activeTexture(j.TEXTURE0),Lt.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,W.flipY),Lt.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Lt.pixelStorei(j.UNPACK_ALIGNMENT,W.unpackAlignment);const zn=Lt.getParameter(j.UNPACK_ROW_LENGTH),Ge=Lt.getParameter(j.UNPACK_IMAGE_HEIGHT),Ya=Lt.getParameter(j.UNPACK_SKIP_PIXELS),de=Lt.getParameter(j.UNPACK_SKIP_ROWS),Ms=Lt.getParameter(j.UNPACK_SKIP_IMAGES);Lt.pixelStorei(j.UNPACK_ROW_LENGTH,Ke.width),Lt.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Ke.height),Lt.pixelStorei(j.UNPACK_SKIP_PIXELS,Jt),Lt.pixelStorei(j.UNPACK_SKIP_ROWS,ce),Lt.pixelStorei(j.UNPACK_SKIP_IMAGES,ve);const Ri=D.isDataArrayTexture||D.isData3DTexture,qi=W.isDataArrayTexture||W.isData3DTexture;if(D.isDepthTexture){const xe=ie.get(D),qe=ie.get(W),ci=ie.get(xe.__renderTarget),un=ie.get(qe.__renderTarget);Lt.bindFramebuffer(j.READ_FRAMEBUFFER,ci.__webglFramebuffer),Lt.bindFramebuffer(j.DRAW_FRAMEBUFFER,un.__webglFramebuffer);for(let Sn=0;Sn<kt;Sn++)Ri&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,ie.get(D).__webglTexture,ot,ve+Sn),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,ie.get(W).__webglTexture,It,hn+Sn)),j.blitFramebuffer(Jt,ce,Jt+jt,ce+Ft,Gt,Re,Gt+jt,Re+Ft,j.DEPTH_BUFFER_BIT,j.NEAREST);Lt.bindFramebuffer(j.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(ot!==0||D.isRenderTargetTexture||ie.has(D)){const xe=ie.get(D),qe=ie.get(W);Lt.bindFramebuffer(j.READ_FRAMEBUFFER,G),Lt.bindFramebuffer(j.DRAW_FRAMEBUFFER,$);for(let ci=0;ci<kt;ci++)Ri?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,xe.__webglTexture,ot,ve+ci):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,xe.__webglTexture,ot),qi?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,qe.__webglTexture,It,hn+ci):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,qe.__webglTexture,It),ot!==0?j.blitFramebuffer(Jt,ce,Jt+jt,ce+Ft,Gt,Re,Gt+jt,Re+Ft,j.COLOR_BUFFER_BIT,j.NEAREST):qi?j.copyTexSubImage3D($t,It,Gt,Re,hn+ci,Jt,ce,jt,Ft):j.copyTexSubImage2D($t,It,Gt,Re,Jt,ce,jt,Ft);Lt.bindFramebuffer(j.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else qi?D.isDataTexture||D.isData3DTexture?j.texSubImage3D($t,It,Gt,Re,hn,jt,Ft,kt,Ie,pn,Ke.data):W.isCompressedArrayTexture?j.compressedTexSubImage3D($t,It,Gt,Re,hn,jt,Ft,kt,Ie,Ke.data):j.texSubImage3D($t,It,Gt,Re,hn,jt,Ft,kt,Ie,pn,Ke):D.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,It,Gt,Re,jt,Ft,Ie,pn,Ke.data):D.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,It,Gt,Re,Ke.width,Ke.height,Ie,Ke.data):j.texSubImage2D(j.TEXTURE_2D,It,Gt,Re,jt,Ft,Ie,pn,Ke);Lt.pixelStorei(j.UNPACK_ROW_LENGTH,zn),Lt.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Ge),Lt.pixelStorei(j.UNPACK_SKIP_PIXELS,Ya),Lt.pixelStorei(j.UNPACK_SKIP_ROWS,de),Lt.pixelStorei(j.UNPACK_SKIP_IMAGES,Ms),It===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&j.generateMipmap($t),Lt.unbindTexture()},this.initRenderTarget=function(D){ie.get(D).__webglFramebuffer===void 0&&ht.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?ht.setTextureCube(D,0):D.isData3DTexture?ht.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?ht.setTexture2DArray(D,0):ht.setTexture2D(D,0),Lt.unbindTexture()},this.resetState=function(){V=0,k=0,st=null,Lt.reset(),Bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ya}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorSpace=Fe._getDrawingBufferColorSpace(t),n.unpackColorSpace=Fe._getUnpackColorSpace()}}function hr(o){if(o===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return o}function UE(o,t){o.prototype=Object.create(t.prototype),o.prototype.constructor=o,o.__proto__=t}var Vi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},$u={duration:.5,overwrite:!1,delay:0},Ig,$n,fn,ra=1e8,nn=1/ra,eg=Math.PI*2,hD=eg/4,pD=0,OE=Math.sqrt,mD=Math.cos,gD=Math.sin,kn=function(t){return typeof t=="string"},En=function(t){return typeof t=="function"},Tr=function(t){return typeof t=="number"},Fg=function(t){return typeof t>"u"},qa=function(t){return typeof t=="object"},yi=function(t){return t!==!1},zg=function(){return typeof window<"u"},cd=function(t){return En(t)||kn(t)},PE=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},ai=Array.isArray,_D=/random\([^)]+\)/g,vD=/,\s*/g,hM=/(?:-?\.?\d|\.)+/gi,IE=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,_l=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Jm=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,FE=/[+-]=-?[.\d]+/,xD=/[^,'"\[\]\s]+/gi,SD=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,_n,Pa,ng,Bg,ki={},Dd={},zE,BE=function(t){return(Dd=wl(t,ki))&&bi},Hg=function(t,n){return console.warn("Invalid property",t,"set to",n,"Missing plugin? gsap.registerPlugin()")},tc=function(t,n){return!n&&console.warn(t)},HE=function(t,n){return t&&(ki[t]=n)&&Dd&&(Dd[t]=n)||ki},ec=function(){return 0},yD={suppressEvents:!0,isStart:!0,kill:!1},Sd={suppressEvents:!0,kill:!1},MD={suppressEvents:!0},Gg={},hs=[],ig={},GE,zi={},$m={},pM=30,yd=[],Vg="",kg=function(t){var n=t[0],a,s;if(qa(n)||En(n)||(t=[t]),!(a=(n._gsap||{}).harness)){for(s=yd.length;s--&&!yd[s].targetTest(n););a=yd[s]}for(s=t.length;s--;)t[s]&&(t[s]._gsap||(t[s]._gsap=new u1(t[s],a)))||t.splice(s,1);return t},$s=function(t){return t._gsap||kg(sa(t))[0]._gsap},VE=function(t,n,a){return(a=t[n])&&En(a)?t[n]():Fg(a)&&t.getAttribute&&t.getAttribute(n)||a},Mi=function(t,n){return(t=t.split(",")).forEach(n)||t},bn=function(t){return Math.round(t*1e5)/1e5||0},gn=function(t){return Math.round(t*1e7)/1e7||0},yl=function(t,n){var a=n.charAt(0),s=parseFloat(n.substr(2));return t=parseFloat(t),a==="+"?t+s:a==="-"?t-s:a==="*"?t*s:t/s},ED=function(t,n){for(var a=n.length,s=0;t.indexOf(n[s])<0&&++s<a;);return s<a},Ld=function(){var t=hs.length,n=hs.slice(0),a,s;for(ig={},hs.length=0,a=0;a<t;a++)s=n[a],s&&s._lazy&&(s.render(s._lazy[0],s._lazy[1],!0)._lazy=0)},Xg=function(t){return!!(t._initted||t._startAt||t.add)},kE=function(t,n,a,s){hs.length&&!$n&&Ld(),t.render(n,a,!!($n&&n<0&&Xg(t))),hs.length&&!$n&&Ld()},XE=function(t){var n=parseFloat(t);return(n||n===0)&&(t+"").match(xD).length<2?n:kn(t)?t.trim():t},qE=function(t){return t},Xi=function(t,n){for(var a in n)a in t||(t[a]=n[a]);return t},TD=function(t){return function(n,a){for(var s in a)s in n||s==="duration"&&t||s==="ease"||(n[s]=a[s])}},wl=function(t,n){for(var a in n)t[a]=n[a];return t},mM=function o(t,n){for(var a in n)a!=="__proto__"&&a!=="constructor"&&a!=="prototype"&&(t[a]=qa(n[a])?o(t[a]||(t[a]={}),n[a]):n[a]);return t},Ud=function(t,n){var a={},s;for(s in t)s in n||(a[s]=t[s]);return a},qu=function(t){var n=t.parent||_n,a=t.keyframes?TD(ai(t.keyframes)):Xi;if(yi(t.inherit))for(;n;)a(t,n.vars.defaults),n=n.parent||n._dp;return t},bD=function(t,n){for(var a=t.length,s=a===n.length;s&&a--&&t[a]===n[a];);return a<0},WE=function(t,n,a,s,u){var c=t[s],d;if(u)for(d=n[u];c&&c[u]>d;)c=c._prev;return c?(n._next=c._next,c._next=n):(n._next=t[a],t[a]=n),n._next?n._next._prev=n:t[s]=n,n._prev=c,n.parent=n._dp=t,n},kd=function(t,n,a,s){a===void 0&&(a="_first"),s===void 0&&(s="_last");var u=n._prev,c=n._next;u?u._next=c:t[a]===n&&(t[a]=c),c?c._prev=u:t[s]===n&&(t[s]=u),n._next=n._prev=n.parent=null},_s=function(t,n){t.parent&&(!n||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},to=function(t,n){if(t&&(!n||n._end>t._dur||n._start<0))for(var a=t;a;)a._dirty=1,a=a.parent;return t},AD=function(t){for(var n=t.parent;n&&n.parent;)n._dirty=1,n.totalDuration(),n=n.parent;return t},ag=function(t,n,a,s){return t._startAt&&($n?t._startAt.revert(Sd):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(n,!0,s))},RD=function o(t){return!t||t._ts&&o(t.parent)},gM=function(t){return t._repeat?Nl(t._tTime,t=t.duration()+t._rDelay)*t:0},Nl=function(t,n){var a=Math.floor(t=gn(t/n));return t&&a===t?a-1:a},Od=function(t,n){return(t-n._start)*n._ts+(n._ts>=0?0:n._dirty?n.totalDuration():n._tDur)},Xd=function(t){return t._end=gn(t._start+(t._tDur/Math.abs(t._ts||t._rts||nn)||0))},qd=function(t,n){var a=t._dp;return a&&a.smoothChildTiming&&t._ts&&(t._start=gn(a._time-(t._ts>0?n/t._ts:((t._dirty?t.totalDuration():t._tDur)-n)/-t._ts)),Xd(t),a._dirty||to(a,t)),t},YE=function(t,n){var a;if((n._time||!n._dur&&n._initted||n._start<t._time&&(n._dur||!n.add))&&(a=Od(t.rawTime(),n),(!n._dur||gc(0,n.totalDuration(),a)-n._tTime>nn)&&n.render(a,!0)),to(t,n)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(a=t;a._dp;)a.rawTime()>=0&&a.totalTime(a._tTime),a=a._dp;t._zTime=-nn}},za=function(t,n,a,s){return n.parent&&_s(n),n._start=gn((Tr(a)?a:!a&&Pd(n)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:a||t!==_n?ia(t,a,n):t._time)+n._delay),n._end=gn(n._start+(n.totalDuration()/Math.abs(n.timeScale())||0)),WE(t,n,"_first","_last",t._sort?"_start":0),Pd(n)||(t._recent=n),s||YE(t,n),t._ts<0&&qd(t,t._tTime),t},jE=function(t,n){return(ki.ScrollTrigger||Hg("scrollTrigger",n))&&ki.ScrollTrigger.create(n,t)},ZE=function(t,n,a,s,u){if(Wg(t,n,u),!t._initted)return 1;if(!a&&t._pt&&!$n&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&GE!==Bi.frame)return hs.push(t),t._lazy=[u,s],1},CD=function o(t){var n=t.parent;return n&&n._ts&&n._initted&&!n._lock&&(n.rawTime()<0||o(n))},Pd=function(t){var n=t.data;return n==="isFromStart"||n==="isStart"},wD=function(t,n,a,s){var u=t.ratio,c=n<0||!n&&(!t._start&&CD(t)&&!(!t._initted&&Pd(t))||(t._ts<0||t._dp._ts<0)&&!Pd(t))?0:1,d=t._rDelay,p=0,m,g,_;if(d&&t._repeat&&(p=gc(0,t._tDur,n),g=Nl(p,d),t._yoyo&&g&1&&(c=1-c),g!==Nl(t._tTime,d)&&(u=1-c,t.vars.repeatRefresh&&t._initted&&t.invalidate())),c!==u||$n||s||t._zTime===nn||!n&&t._zTime){if(!t._initted&&ZE(t,n,s,a,p))return;for(_=t._zTime,t._zTime=n||(a?nn:0),a||(a=n&&!_),t.ratio=c,t._from&&(c=1-c),t._time=0,t._tTime=p,m=t._pt;m;)m.r(c,m.d),m=m._next;n<0&&ag(t,n,a,!0),t._onUpdate&&!a&&Hi(t,"onUpdate"),p&&t._repeat&&!a&&t.parent&&Hi(t,"onRepeat"),(n>=t._tDur||n<0)&&t.ratio===c&&(c&&_s(t,1),!a&&!$n&&(Hi(t,c?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=n)},ND=function(t,n,a){var s;if(a>n)for(s=t._first;s&&s._start<=a;){if(s.data==="isPause"&&s._start>n)return s;s=s._next}else for(s=t._last;s&&s._start>=a;){if(s.data==="isPause"&&s._start<n)return s;s=s._prev}},Dl=function(t,n,a,s){var u=t._repeat,c=gn(n)||0,d=t._tTime/t._tDur;return d&&!s&&(t._time*=c/t._dur),t._dur=c,t._tDur=u?u<0?1e10:gn(c*(u+1)+t._rDelay*u):c,d>0&&!s&&qd(t,t._tTime=t._tDur*d),t.parent&&Xd(t),a||to(t.parent,t),t},_M=function(t){return t instanceof _i?to(t):Dl(t,t._dur)},DD={_start:0,endTime:ec,totalDuration:ec},ia=function o(t,n,a){var s=t.labels,u=t._recent||DD,c=t.duration()>=ra?u.endTime(!1):t._dur,d,p,m;return kn(n)&&(isNaN(n)||n in s)?(p=n.charAt(0),m=n.substr(-1)==="%",d=n.indexOf("="),p==="<"||p===">"?(d>=0&&(n=n.replace(/=/,"")),(p==="<"?u._start:u.endTime(u._repeat>=0))+(parseFloat(n.substr(1))||0)*(m?(d<0?u:a).totalDuration()/100:1)):d<0?(n in s||(s[n]=c),s[n]):(p=parseFloat(n.charAt(d-1)+n.substr(d+1)),m&&a&&(p=p/100*(ai(a)?a[0]:a).totalDuration()),d>1?o(t,n.substr(0,d-1),a)+p:c+p)):n==null?c:+n},Wu=function(t,n,a){var s=Tr(n[1]),u=(s?2:1)+(t<2?0:1),c=n[u],d,p;if(s&&(c.duration=n[1]),c.parent=a,t){for(d=c,p=a;p&&!("immediateRender"in d);)d=p.vars.defaults||{},p=yi(p.vars.inherit)&&p.parent;c.immediateRender=yi(d.immediateRender),t<2?c.runBackwards=1:c.startAt=n[u-1]}return new Dn(n[0],c,n[u+1])},Ss=function(t,n){return t||t===0?n(t):n},gc=function(t,n,a){return a<t?t:a>n?n:a},ii=function(t,n){return!kn(t)||!(n=SD.exec(t))?"":n[1]},LD=function(t,n,a){return Ss(a,function(s){return gc(t,n,s)})},rg=[].slice,KE=function(t,n){return t&&qa(t)&&"length"in t&&(!n&&!t.length||t.length-1 in t&&qa(t[0]))&&!t.nodeType&&t!==Pa},UD=function(t,n,a){return a===void 0&&(a=[]),t.forEach(function(s){var u;return kn(s)&&!n||KE(s,1)?(u=a).push.apply(u,sa(s)):a.push(s)})||a},sa=function(t,n,a){return fn&&!n&&fn.selector?fn.selector(t):kn(t)&&!a&&(ng||!Ll())?rg.call((n||Bg).querySelectorAll(t),0):ai(t)?UD(t,a):KE(t)?rg.call(t,0):t?[t]:[]},sg=function(t){return t=sa(t)[0]||tc("Invalid scope")||{},function(n){var a=t.current||t.nativeElement||t;return sa(n,a.querySelectorAll?a:a===t?tc("Invalid scope")||Bg.createElement("div"):t)}},QE=function(t){return t.sort(function(){return .5-Math.random()})},JE=function(t){if(En(t))return t;var n=qa(t)?t:{each:t},a=eo(n.ease),s=n.from||0,u=parseFloat(n.base)||0,c={},d=s>0&&s<1,p=isNaN(s)||d,m=n.axis,g=s,_=s;return kn(s)?g=_={center:.5,edges:.5,end:1}[s]||0:!d&&p&&(g=s[0],_=s[1]),function(v,x,b){var M=(b||n).length,S=c[M],E,R,U,C,P,F,T,w,z;if(!S){if(z=n.grid==="auto"?0:(n.grid||[1,ra])[1],!z){for(T=-ra;T<(T=b[z++].getBoundingClientRect().left)&&z<M;);z<M&&z--}for(S=c[M]=[],E=p?Math.min(z,M)*g-.5:s%z,R=z===ra?0:p?M*_/z-.5:s/z|0,T=0,w=ra,F=0;F<M;F++)U=F%z-E,C=R-(F/z|0),S[F]=P=m?Math.abs(m==="y"?C:U):OE(U*U+C*C),P>T&&(T=P),P<w&&(w=P);s==="random"&&QE(S),S.max=T-w,S.min=w,S.v=M=(parseFloat(n.amount)||parseFloat(n.each)*(z>M?M-1:m?m==="y"?M/z:z:Math.max(z,M/z))||0)*(s==="edges"?-1:1),S.b=M<0?u-M:u,S.u=ii(n.amount||n.each)||0,a=a&&M<0?WD(a):a}return M=(S[v]-S.min)/S.max||0,gn(S.b+(a?a(M):M)*S.v)+S.u}},og=function(t){var n=Math.pow(10,((t+"").split(".")[1]||"").length);return function(a){var s=gn(Math.round(parseFloat(a)/t)*t*n);return(s-s%1)/n+(Tr(a)?0:ii(a))}},$E=function(t,n){var a=ai(t),s,u;return!a&&qa(t)&&(s=a=t.radius||ra,t.values?(t=sa(t.values),(u=!Tr(t[0]))&&(s*=s)):t=og(t.increment)),Ss(n,a?En(t)?function(c){return u=t(c),Math.abs(u-c)<=s?u:c}:function(c){for(var d=parseFloat(u?c.x:c),p=parseFloat(u?c.y:0),m=ra,g=0,_=t.length,v,x;_--;)u?(v=t[_].x-d,x=t[_].y-p,v=v*v+x*x):v=Math.abs(t[_]-d),v<m&&(m=v,g=_);return g=!s||m<=s?t[g]:c,u||g===c||Tr(c)?g:g+ii(c)}:og(t))},t1=function(t,n,a,s){return Ss(ai(t)?!n:a===!0?!!(a=0):!s,function(){return ai(t)?t[~~(Math.random()*t.length)]:(a=a||1e-5)&&(s=a<1?Math.pow(10,(a+"").length-2):1)&&Math.floor(Math.round((t-a/2+Math.random()*(n-t+a*.99))/a)*a*s)/s})},OD=function(){for(var t=arguments.length,n=new Array(t),a=0;a<t;a++)n[a]=arguments[a];return function(s){return n.reduce(function(u,c){return c(u)},s)}},PD=function(t,n){return function(a){return t(parseFloat(a))+(n||ii(a))}},ID=function(t,n,a){return n1(t,n,0,1,a)},e1=function(t,n,a){return Ss(a,function(s){return t[~~n(s)]})},FD=function o(t,n,a){var s=n-t;return ai(t)?e1(t,o(0,t.length),n):Ss(a,function(u){return(s+(u-t)%s)%s+t})},zD=function o(t,n,a){var s=n-t,u=s*2;return ai(t)?e1(t,o(0,t.length-1),n):Ss(a,function(c){return c=(u+(c-t)%u)%u||0,t+(c>s?u-c:c)})},nc=function(t){return t.replace(_D,function(n){var a=n.indexOf("[")+1,s=n.substring(a||7,a?n.indexOf("]"):n.length-1).split(vD);return t1(a?s:+s[0],a?0:+s[1],+s[2]||1e-5)})},n1=function(t,n,a,s,u){var c=n-t,d=s-a;return Ss(u,function(p){return a+((p-t)/c*d||0)})},BD=function o(t,n,a,s){var u=isNaN(t+n)?0:function(x){return(1-x)*t+x*n};if(!u){var c=kn(t),d={},p,m,g,_,v;if(a===!0&&(s=1)&&(a=null),c)t={p:t},n={p:n};else if(ai(t)&&!ai(n)){for(g=[],_=t.length,v=_-2,m=1;m<_;m++)g.push(o(t[m-1],t[m]));_--,u=function(b){b*=_;var M=Math.min(v,~~b);return g[M](b-M)},a=n}else s||(t=wl(ai(t)?[]:{},t));if(!g){for(p in n)qg.call(d,t,p,"get",n[p]);u=function(b){return Zg(b,d)||(c?t.p:t)}}}return Ss(a,u)},vM=function(t,n,a){var s=t.labels,u=ra,c,d,p;for(c in s)d=s[c]-n,d<0==!!a&&d&&u>(d=Math.abs(d))&&(p=c,u=d);return p},Hi=function(t,n,a){var s=t.vars,u=s[n],c=fn,d=t._ctx,p,m,g;if(u)return p=s[n+"Params"],m=s.callbackScope||t,a&&hs.length&&Ld(),d&&(fn=d),g=p?u.apply(m,p):u.call(m),fn=c,g},Hu=function(t){return _s(t),t.scrollTrigger&&t.scrollTrigger.kill(!!$n),t.progress()<1&&Hi(t,"onInterrupt"),t},vl,i1=[],a1=function(t){if(t)if(t=!t.name&&t.default||t,zg()||t.headless){var n=t.name,a=En(t),s=n&&!a&&t.init?function(){this._props=[]}:t,u={init:ec,render:Zg,add:qg,kill:nL,modifier:eL,rawVars:0},c={targetTest:0,get:0,getSetter:jg,aliases:{},register:0};if(Ll(),t!==s){if(zi[n])return;Xi(s,Xi(Ud(t,u),c)),wl(s.prototype,wl(u,Ud(t,c))),zi[s.prop=n]=s,t.targetTest&&(yd.push(s),Gg[n]=1),n=(n==="css"?"CSS":n.charAt(0).toUpperCase()+n.substr(1))+"Plugin"}HE(n,s),t.register&&t.register(bi,s,Ei)}else i1.push(t)},sn=255,Gu={aqua:[0,sn,sn],lime:[0,sn,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,sn],navy:[0,0,128],white:[sn,sn,sn],olive:[128,128,0],yellow:[sn,sn,0],orange:[sn,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[sn,0,0],pink:[sn,192,203],cyan:[0,sn,sn],transparent:[sn,sn,sn,0]},t0=function(t,n,a){return t+=t<0?1:t>1?-1:0,(t*6<1?n+(a-n)*t*6:t<.5?a:t*3<2?n+(a-n)*(2/3-t)*6:n)*sn+.5|0},r1=function(t,n,a){var s=t?Tr(t)?[t>>16,t>>8&sn,t&sn]:0:Gu.black,u,c,d,p,m,g,_,v,x,b;if(!s){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),Gu[t])s=Gu[t];else if(t.charAt(0)==="#"){if(t.length<6&&(u=t.charAt(1),c=t.charAt(2),d=t.charAt(3),t="#"+u+u+c+c+d+d+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return s=parseInt(t.substr(1,6),16),[s>>16,s>>8&sn,s&sn,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),s=[t>>16,t>>8&sn,t&sn]}else if(t.substr(0,3)==="hsl"){if(s=b=t.match(hM),!n)p=+s[0]%360/360,m=+s[1]/100,g=+s[2]/100,c=g<=.5?g*(m+1):g+m-g*m,u=g*2-c,s.length>3&&(s[3]*=1),s[0]=t0(p+1/3,u,c),s[1]=t0(p,u,c),s[2]=t0(p-1/3,u,c);else if(~t.indexOf("="))return s=t.match(IE),a&&s.length<4&&(s[3]=1),s}else s=t.match(hM)||Gu.transparent;s=s.map(Number)}return n&&!b&&(u=s[0]/sn,c=s[1]/sn,d=s[2]/sn,_=Math.max(u,c,d),v=Math.min(u,c,d),g=(_+v)/2,_===v?p=m=0:(x=_-v,m=g>.5?x/(2-_-v):x/(_+v),p=_===u?(c-d)/x+(c<d?6:0):_===c?(d-u)/x+2:(u-c)/x+4,p*=60),s[0]=~~(p+.5),s[1]=~~(m*100+.5),s[2]=~~(g*100+.5)),a&&s.length<4&&(s[3]=1),s},s1=function(t){var n=[],a=[],s=-1;return t.split(ps).forEach(function(u){var c=u.match(_l)||[];n.push.apply(n,c),a.push(s+=c.length+1)}),n.c=a,n},xM=function(t,n,a){var s="",u=(t+s).match(ps),c=n?"hsla(":"rgba(",d=0,p,m,g,_;if(!u)return t;if(u=u.map(function(v){return(v=r1(v,n,1))&&c+(n?v[0]+","+v[1]+"%,"+v[2]+"%,"+v[3]:v.join(","))+")"}),a&&(g=s1(t),p=a.c,p.join(s)!==g.c.join(s)))for(m=t.replace(ps,"1").split(_l),_=m.length-1;d<_;d++)s+=m[d]+(~p.indexOf(d)?u.shift()||c+"0,0,0,0)":(g.length?g:u.length?u:a).shift());if(!m)for(m=t.split(ps),_=m.length-1;d<_;d++)s+=m[d]+u[d];return s+m[_]},ps=(function(){var o="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in Gu)o+="|"+t+"\\b";return new RegExp(o+")","gi")})(),HD=/hsl[a]?\(/,o1=function(t){var n=t.join(" "),a;if(ps.lastIndex=0,ps.test(n))return a=HD.test(n),t[1]=xM(t[1],a),t[0]=xM(t[0],a,s1(t[1])),!0},ic,Bi=(function(){var o=Date.now,t=500,n=33,a=o(),s=a,u=1e3/240,c=u,d=[],p,m,g,_,v,x,b=function M(S){var E=o()-s,R=S===!0,U,C,P,F;if((E>t||E<0)&&(a+=E-n),s+=E,P=s-a,U=P-c,(U>0||R)&&(F=++_.frame,v=P-_.time*1e3,_.time=P=P/1e3,c+=U+(U>=u?0:u-U),C=1),R||(p=m(M)),C)for(x=0;x<d.length;x++)d[x](P,v,F,S)};return _={time:0,frame:0,tick:function(){b(!0)},deltaRatio:function(S){return v/(1e3/(S||60))},wake:function(){zE&&(!ng&&zg()&&(Pa=ng=window,Bg=Pa.document||{},ki.gsap=bi,(Pa.gsapVersions||(Pa.gsapVersions=[])).push(bi.version),BE(Dd||Pa.GreenSockGlobals||!Pa.gsap&&Pa||{}),i1.forEach(a1)),g=typeof requestAnimationFrame<"u"&&requestAnimationFrame,p&&_.sleep(),m=g||function(S){return setTimeout(S,c-_.time*1e3+1|0)},ic=1,b(2))},sleep:function(){(g?cancelAnimationFrame:clearTimeout)(p),ic=0,m=ec},lagSmoothing:function(S,E){t=S||1/0,n=Math.min(E||33,t)},fps:function(S){u=1e3/(S||240),c=_.time*1e3+u},add:function(S,E,R){var U=E?function(C,P,F,T){S(C,P,F,T),_.remove(U)}:S;return _.remove(S),d[R?"unshift":"push"](U),Ll(),U},remove:function(S,E){~(E=d.indexOf(S))&&d.splice(E,1)&&x>=E&&x--},_listeners:d},_})(),Ll=function(){return!ic&&Bi.wake()},He={},GD=/^[\d.\-M][\d.\-,\s]/,VD=/["']/g,kD=function(t){for(var n={},a=t.substr(1,t.length-3).split(":"),s=a[0],u=1,c=a.length,d,p,m;u<c;u++)p=a[u],d=u!==c-1?p.lastIndexOf(","):p.length,m=p.substr(0,d),n[s]=isNaN(m)?m.replace(VD,"").trim():+m,s=p.substr(d+1).trim();return n},XD=function(t){var n=t.indexOf("(")+1,a=t.indexOf(")"),s=t.indexOf("(",n);return t.substring(n,~s&&s<a?t.indexOf(")",a+1):a)},qD=function(t){var n=(t+"").split("("),a=He[n[0]];return a&&n.length>1&&a.config?a.config.apply(null,~t.indexOf("{")?[kD(n[1])]:XD(t).split(",").map(XE)):He._CE&&GD.test(t)?He._CE("",t):a},WD=function(t){return function(n){return 1-t(1-n)}},eo=function(t,n){return t&&(En(t)?t:He[t]||qD(t))||n},oo=function(t,n,a,s){a===void 0&&(a=function(p){return 1-n(1-p)}),s===void 0&&(s=function(p){return p<.5?n(p*2)/2:1-n((1-p)*2)/2});var u={easeIn:n,easeOut:a,easeInOut:s},c;return Mi(t,function(d){He[d]=ki[d]=u,He[c=d.toLowerCase()]=a;for(var p in u)He[c+(p==="easeIn"?".in":p==="easeOut"?".out":".inOut")]=He[d+"."+p]=u[p]}),u},l1=function(t){return function(n){return n<.5?(1-t(1-n*2))/2:.5+t((n-.5)*2)/2}},e0=function o(t,n,a){var s=n>=1?n:1,u=(a||(t?.3:.45))/(n<1?n:1),c=u/eg*(Math.asin(1/s)||0),d=function(g){return g===1?1:s*Math.pow(2,-10*g)*gD((g-c)*u)+1},p=t==="out"?d:t==="in"?function(m){return 1-d(1-m)}:l1(d);return u=eg/u,p.config=function(m,g){return o(t,m,g)},p},n0=function o(t,n){n===void 0&&(n=1.70158);var a=function(c){return c?--c*c*((n+1)*c+n)+1:0},s=t==="out"?a:t==="in"?function(u){return 1-a(1-u)}:l1(a);return s.config=function(u){return o(t,u)},s};Mi("Linear,Quad,Cubic,Quart,Quint,Strong",function(o,t){var n=t<5?t+1:t;oo(o+",Power"+(n-1),t?function(a){return Math.pow(a,n)}:function(a){return a},function(a){return 1-Math.pow(1-a,n)},function(a){return a<.5?Math.pow(a*2,n)/2:1-Math.pow((1-a)*2,n)/2})});He.Linear.easeNone=He.none=He.Linear.easeIn;oo("Elastic",e0("in"),e0("out"),e0());(function(o,t){var n=1/t,a=2*n,s=2.5*n,u=function(d){return d<n?o*d*d:d<a?o*Math.pow(d-1.5/t,2)+.75:d<s?o*(d-=2.25/t)*d+.9375:o*Math.pow(d-2.625/t,2)+.984375};oo("Bounce",function(c){return 1-u(1-c)},u)})(7.5625,2.75);oo("Expo",function(o){return Math.pow(2,10*(o-1))*o+o*o*o*o*o*o*(1-o)});oo("Circ",function(o){return-(OE(1-o*o)-1)});oo("Sine",function(o){return o===1?1:-mD(o*hD)+1});oo("Back",n0("in"),n0("out"),n0());He.SteppedEase=He.steps=ki.SteppedEase={config:function(t,n){t===void 0&&(t=1);var a=1/t,s=t+(n?0:1),u=n?1:0,c=1-nn;return function(d){return((s*gc(0,c,d)|0)+u)*a}}};$u.ease=He["quad.out"];Mi("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(o){return Vg+=o+","+o+"Params,"});var u1=function(t,n){this.id=pD++,t._gsap=this,this.target=t,this.harness=n,this.get=n?n.get:VE,this.set=n?n.getSetter:jg},ac=(function(){function o(n){this.vars=n,this._delay=+n.delay||0,(this._repeat=n.repeat===1/0?-2:n.repeat||0)&&(this._rDelay=n.repeatDelay||0,this._yoyo=!!n.yoyo||!!n.yoyoEase),this._ts=1,Dl(this,+n.duration,1,1),this.data=n.data,fn&&(this._ctx=fn,fn.data.push(this)),ic||Bi.wake()}var t=o.prototype;return t.delay=function(a){return a||a===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+a-this._delay),this._delay=a,this):this._delay},t.duration=function(a){return arguments.length?this.totalDuration(this._repeat>0?a+(a+this._rDelay)*this._repeat:a):this.totalDuration()&&this._dur},t.totalDuration=function(a){return arguments.length?(this._dirty=0,Dl(this,this._repeat<0?a:(a-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(a,s){if(Ll(),!arguments.length)return this._tTime;var u=this._dp;if(u&&u.smoothChildTiming&&this._ts){for(qd(this,a),!u._dp||u.parent||YE(u,this);u&&u.parent;)u.parent._time!==u._start+(u._ts>=0?u._tTime/u._ts:(u.totalDuration()-u._tTime)/-u._ts)&&u.totalTime(u._tTime,!0),u=u.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&a<this._tDur||this._ts<0&&a>0||!this._tDur&&!a)&&za(this._dp,this,this._start-this._delay)}return(this._tTime!==a||!this._dur&&!s||this._initted&&Math.abs(this._zTime)===nn||!this._initted&&this._dur&&a||!a&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=a),kE(this,a,s)),this},t.time=function(a,s){return arguments.length?this.totalTime(Math.min(this.totalDuration(),a+gM(this))%(this._dur+this._rDelay)||(a?this._dur:0),s):this._time},t.totalProgress=function(a,s){return arguments.length?this.totalTime(this.totalDuration()*a,s):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(a,s){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-a:a)+gM(this),s):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(a,s){var u=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(a-1)*u,s):this._repeat?Nl(this._tTime,u)+1:1},t.timeScale=function(a,s){if(!arguments.length)return this._rts===-nn?0:this._rts;if(this._rts===a)return this;var u=this.parent&&this._ts?Od(this.parent._time,this):this._tTime,c=this._rts<0;this._rts=+a||0,this._ts=this._ps||a===-nn?0:this._rts;var d=this.totalDuration();return(c!==this._rts<0||u>0&&u<d)&&this.totalTime(gc(-Math.abs(this._delay),d,u),s!==!1),Xd(this),AD(this)},t.paused=function(a){if(!arguments.length)return this._ps;if(this._ps!==a)if(this._ps=a,a)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Ll(),this._ts=this._rts;var s=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,u=this.progress()===1&&Math.abs(this._zTime)!==nn,c;if(u)for(this._tTime-=nn,c=this._first;c;){if(!c._dur&&c._zTime<0&&c._ts&&c._start<=s+nn){u=!1;break}c=c._next}this.totalTime(s,u)}return this},t.startTime=function(a){if(arguments.length){this._start=gn(a);var s=this.parent||this._dp;return s&&(s._sort||!this.parent)&&za(s,this,this._start-this._delay),this}return this._start},t.endTime=function(a){return this._start+(yi(a)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(a){var s=this.parent||this._dp;return s?a&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Od(s.rawTime(a),this):this._tTime:this._tTime},t.revert=function(a){a===void 0&&(a=MD);var s=$n;return $n=a,Xg(this)&&(this.timeline&&this.timeline.revert(a),this.totalTime(-.01,a.suppressEvents)),this.data!=="nested"&&a.kill!==!1&&this.kill(),$n=s,this},t.globalTime=function(a){for(var s=this,u=arguments.length?a:s.rawTime();s;)u=s._start+u/(Math.abs(s._ts)||1),s=s._dp;return!this.parent&&this._sat?this._sat.globalTime(a):u},t.repeat=function(a){return arguments.length?(this._repeat=a===1/0?-2:a,_M(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(a){if(arguments.length){var s=this._time;return this._rDelay=a,_M(this),s?this.time(s):this}return this._rDelay},t.yoyo=function(a){return arguments.length?(this._yoyo=a,this):this._yoyo},t.seek=function(a,s){return this.totalTime(ia(this,a),yi(s))},t.restart=function(a,s){return this.play().totalTime(a?-this._delay:0,yi(s)),this._dur||(this._zTime=-nn),this},t.play=function(a,s){return a!=null&&this.seek(a,s),this.reversed(!1).paused(!1)},t.reverse=function(a,s){return a!=null&&this.seek(a||this.totalDuration(),s),this.reversed(!0).paused(!1)},t.pause=function(a,s){return a!=null&&this.seek(a,s),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(a){return arguments.length?(!!a!==this.reversed()&&this.timeScale(-this._rts||(a?-nn:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-nn,this},t.isActive=function(){var a=this.parent||this._dp,s=this._start,u;return!!(!a||this._ts&&this._initted&&a.isActive()&&(u=a.rawTime(!0))>=s&&u<this.endTime(!0)-nn)},t.eventCallback=function(a,s,u){var c=this.vars;return arguments.length>1?(s?(c[a]=s,u&&(c[a+"Params"]=u),a==="onUpdate"&&(this._onUpdate=s)):delete c[a],this):c[a]},t.then=function(a){var s=this,u=s._prom;return new Promise(function(c){var d=En(a)?a:qE,p=function(){var g=s.then;s.then=null,u&&u(),En(d)&&(d=d(s))&&(d.then||d===s)&&(s.then=g),c(d),s.then=g};s._initted&&s.totalProgress()===1&&s._ts>=0||!s._tTime&&s._ts<0?p():s._prom=p})},t.kill=function(){Hu(this)},o})();Xi(ac.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-nn,_prom:0,_ps:!1,_rts:1});var _i=(function(o){UE(t,o);function t(a,s){var u;return a===void 0&&(a={}),u=o.call(this,a)||this,u.labels={},u.smoothChildTiming=!!a.smoothChildTiming,u.autoRemoveChildren=!!a.autoRemoveChildren,u._sort=yi(a.sortChildren),_n&&za(a.parent||_n,hr(u),s),a.reversed&&u.reverse(),a.paused&&u.paused(!0),a.scrollTrigger&&jE(hr(u),a.scrollTrigger),u}var n=t.prototype;return n.to=function(s,u,c){return Wu(0,arguments,this),this},n.from=function(s,u,c){return Wu(1,arguments,this),this},n.fromTo=function(s,u,c,d){return Wu(2,arguments,this),this},n.set=function(s,u,c){return u.duration=0,u.parent=this,qu(u).repeatDelay||(u.repeat=0),u.immediateRender=!!u.immediateRender,new Dn(s,u,ia(this,c),1),this},n.call=function(s,u,c){return za(this,Dn.delayedCall(0,s,u),c)},n.staggerTo=function(s,u,c,d,p,m,g){return c.duration=u,c.stagger=c.stagger||d,c.onComplete=m,c.onCompleteParams=g,c.parent=this,new Dn(s,c,ia(this,p)),this},n.staggerFrom=function(s,u,c,d,p,m,g){return c.runBackwards=1,qu(c).immediateRender=yi(c.immediateRender),this.staggerTo(s,u,c,d,p,m,g)},n.staggerFromTo=function(s,u,c,d,p,m,g,_){return d.startAt=c,qu(d).immediateRender=yi(d.immediateRender),this.staggerTo(s,u,d,p,m,g,_)},n.render=function(s,u,c){var d=this._time,p=this._dirty?this.totalDuration():this._tDur,m=this._dur,g=s<=0?0:gn(s),_=this._zTime<0!=s<0&&(this._initted||!m),v,x,b,M,S,E,R,U,C,P,F,T;if(this!==_n&&g>p&&s>=0&&(g=p),g!==this._tTime||c||_){if(d!==this._time&&m&&(g+=this._time-d,s+=this._time-d),v=g,C=this._start,U=this._ts,E=!U,_&&(m||(d=this._zTime),(s||!u)&&(this._zTime=s)),this._repeat){if(F=this._yoyo,S=m+this._rDelay,this._repeat<-1&&s<0)return this.totalTime(S*100+s,u,c);if(v=gn(g%S),g===p?(M=this._repeat,v=m):(P=gn(g/S),M=~~P,M&&M===P&&(v=m,M--),v>m&&(v=m)),P=Nl(this._tTime,S),!d&&this._tTime&&P!==M&&this._tTime-P*S-this._dur<=0&&(P=M),F&&M&1&&(v=m-v,T=1),M!==P&&!this._lock){var w=F&&P&1,z=w===(F&&M&1);if(M<P&&(w=!w),d=w?0:g%m?m:g,this._lock=1,this.render(d||(T?0:gn(M*S)),u,!m)._lock=0,this._tTime=g,!u&&this.parent&&Hi(this,"onRepeat"),this.vars.repeatRefresh&&!T&&(this.invalidate()._lock=1,P=M),d&&d!==this._time||E!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(m=this._dur,p=this._tDur,z&&(this._lock=2,d=w?m:-1e-4,this.render(d,!0),this.vars.repeatRefresh&&!T&&this.invalidate()),this._lock=0,!this._ts&&!E)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(R=ND(this,gn(d),gn(v)),R&&(g-=v-(v=R._start))),this._tTime=g,this._time=v,this._act=!!U,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=s,d=0),!d&&g&&m&&!u&&!P&&(Hi(this,"onStart"),this._tTime!==g))return this;if(v>=d&&s>=0)for(x=this._first;x;){if(b=x._next,(x._act||v>=x._start)&&x._ts&&R!==x){if(x.parent!==this)return this.render(s,u,c);if(x.render(x._ts>0?(v-x._start)*x._ts:(x._dirty?x.totalDuration():x._tDur)+(v-x._start)*x._ts,u,c),v!==this._time||!this._ts&&!E){R=0,b&&(g+=this._zTime=-nn);break}}x=b}else{x=this._last;for(var B=s<0?s:v;x;){if(b=x._prev,(x._act||B<=x._end)&&x._ts&&R!==x){if(x.parent!==this)return this.render(s,u,c);if(x.render(x._ts>0?(B-x._start)*x._ts:(x._dirty?x.totalDuration():x._tDur)+(B-x._start)*x._ts,u,c||$n&&Xg(x)),v!==this._time||!this._ts&&!E){R=0,b&&(g+=this._zTime=B?-nn:nn);break}}x=b}}if(R&&!u&&(this.pause(),R.render(v>=d?0:-nn)._zTime=v>=d?1:-1,this._ts))return this._start=C,Xd(this),this.render(s,u,c);this._onUpdate&&!u&&Hi(this,"onUpdate",!0),(g===p&&this._tTime>=this.totalDuration()||!g&&d)&&(C===this._start||Math.abs(U)!==Math.abs(this._ts))&&(this._lock||((s||!m)&&(g===p&&this._ts>0||!g&&this._ts<0)&&_s(this,1),!u&&!(s<0&&!d)&&(g||d||!p)&&(Hi(this,g===p&&s>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(g<p&&this.timeScale()>0)&&this._prom())))}return this},n.add=function(s,u){var c=this;if(Tr(u)||(u=ia(this,u,s)),!(s instanceof ac)){if(ai(s))return s.forEach(function(d){return c.add(d,u)}),this;if(kn(s))return this.addLabel(s,u);if(En(s))s=Dn.delayedCall(0,s);else return this}return this!==s?za(this,s,u):this},n.getChildren=function(s,u,c,d){s===void 0&&(s=!0),u===void 0&&(u=!0),c===void 0&&(c=!0),d===void 0&&(d=-ra);for(var p=[],m=this._first;m;)m._start>=d&&(m instanceof Dn?u&&p.push(m):(c&&p.push(m),s&&p.push.apply(p,m.getChildren(!0,u,c)))),m=m._next;return p},n.getById=function(s){for(var u=this.getChildren(1,1,1),c=u.length;c--;)if(u[c].vars.id===s)return u[c]},n.remove=function(s){return kn(s)?this.removeLabel(s):En(s)?this.killTweensOf(s):(s.parent===this&&kd(this,s),s===this._recent&&(this._recent=this._last),to(this))},n.totalTime=function(s,u){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=gn(Bi.time-(this._ts>0?s/this._ts:(this.totalDuration()-s)/-this._ts))),o.prototype.totalTime.call(this,s,u),this._forcing=0,this):this._tTime},n.addLabel=function(s,u){return this.labels[s]=ia(this,u),this},n.removeLabel=function(s){return delete this.labels[s],this},n.addPause=function(s,u,c){var d=Dn.delayedCall(0,u||ec,c);return d.data="isPause",this._hasPause=1,za(this,d,ia(this,s))},n.removePause=function(s){var u=this._first;for(s=ia(this,s);u;)u._start===s&&u.data==="isPause"&&_s(u),u=u._next},n.killTweensOf=function(s,u,c){for(var d=this.getTweensOf(s,c),p=d.length;p--;)cs!==d[p]&&d[p].kill(s,u);return this},n.getTweensOf=function(s,u){for(var c=[],d=sa(s),p=this._first,m=Tr(u),g;p;)p instanceof Dn?ED(p._targets,d)&&(m?(!cs||p._initted&&p._ts)&&p.globalTime(0)<=u&&p.globalTime(p.totalDuration())>u:!u||p.isActive())&&c.push(p):(g=p.getTweensOf(d,u)).length&&c.push.apply(c,g),p=p._next;return c},n.tweenTo=function(s,u){u=u||{};var c=this,d=ia(c,s),p=u,m=p.startAt,g=p.onStart,_=p.onStartParams,v=p.immediateRender,x,b=Dn.to(c,Xi({ease:u.ease||"none",lazy:!1,immediateRender:!1,time:d,overwrite:"auto",duration:u.duration||Math.abs((d-(m&&"time"in m?m.time:c._time))/c.timeScale())||nn,onStart:function(){if(c.pause(),!x){var S=u.duration||Math.abs((d-(m&&"time"in m?m.time:c._time))/c.timeScale());b._dur!==S&&Dl(b,S,0,1).render(b._time,!0,!0),x=1}g&&g.apply(b,_||[])}},u));return v?b.render(0):b},n.tweenFromTo=function(s,u,c){return this.tweenTo(u,Xi({startAt:{time:ia(this,s)}},c))},n.recent=function(){return this._recent},n.nextLabel=function(s){return s===void 0&&(s=this._time),vM(this,ia(this,s))},n.previousLabel=function(s){return s===void 0&&(s=this._time),vM(this,ia(this,s),1)},n.currentLabel=function(s){return arguments.length?this.seek(s,!0):this.previousLabel(this._time+nn)},n.shiftChildren=function(s,u,c){c===void 0&&(c=0);var d=this._first,p=this.labels,m;for(s=gn(s);d;)d._start>=c&&(d._start+=s,d._end+=s),d=d._next;if(u)for(m in p)p[m]>=c&&(p[m]+=s);return to(this)},n.invalidate=function(s){var u=this._first;for(this._lock=0;u;)u.invalidate(s),u=u._next;return o.prototype.invalidate.call(this,s)},n.clear=function(s){s===void 0&&(s=!0);for(var u=this._first,c;u;)c=u._next,this.remove(u),u=c;return this._dp&&(this._time=this._tTime=this._pTime=0),s&&(this.labels={}),to(this)},n.totalDuration=function(s){var u=0,c=this,d=c._last,p=ra,m,g,_;if(arguments.length)return c.timeScale((c._repeat<0?c.duration():c.totalDuration())/(c.reversed()?-s:s));if(c._dirty){for(_=c.parent;d;)m=d._prev,d._dirty&&d.totalDuration(),g=d._start,g>p&&c._sort&&d._ts&&!c._lock?(c._lock=1,za(c,d,g-d._delay,1)._lock=0):p=g,g<0&&d._ts&&(u-=g,(!_&&!c._dp||_&&_.smoothChildTiming)&&(c._start+=gn(g/c._ts),c._time-=g,c._tTime-=g),c.shiftChildren(-g,!1,-1/0),p=0),d._end>u&&d._ts&&(u=d._end),d=m;Dl(c,c===_n&&c._time>u?c._time:u,1,1),c._dirty=0}return c._tDur},t.updateRoot=function(s){if(_n._ts&&(kE(_n,Od(s,_n)),GE=Bi.frame),Bi.frame>=pM){pM+=Vi.autoSleep||120;var u=_n._first;if((!u||!u._ts)&&Vi.autoSleep&&Bi._listeners.length<2){for(;u&&!u._ts;)u=u._next;u||Bi.sleep()}}},t})(ac);Xi(_i.prototype,{_lock:0,_hasPause:0,_forcing:0});var YD=function(t,n,a,s,u,c,d){var p=new Ei(this._pt,t,n,0,1,p1,null,u),m=0,g=0,_,v,x,b,M,S,E,R;for(p.b=a,p.e=s,a+="",s+="",(E=~s.indexOf("random("))&&(s=nc(s)),c&&(R=[a,s],c(R,t,n),a=R[0],s=R[1]),v=a.match(Jm)||[];_=Jm.exec(s);)b=_[0],M=s.substring(m,_.index),x?x=(x+1)%5:M.substr(-5)==="rgba("&&(x=1),b!==v[g++]&&(S=parseFloat(v[g-1])||0,p._pt={_next:p._pt,p:M||g===1?M:",",s:S,c:b.charAt(1)==="="?yl(S,b)-S:parseFloat(b)-S,m:x&&x<4?Math.round:0},m=Jm.lastIndex);return p.c=m<s.length?s.substring(m,s.length):"",p.fp=d,(FE.test(s)||E)&&(p.e=0),this._pt=p,p},qg=function(t,n,a,s,u,c,d,p,m,g){En(s)&&(s=s(u||0,t,c));var _=t[n],v=a!=="get"?a:En(_)?m?t[n.indexOf("set")||!En(t["get"+n.substr(3)])?n:"get"+n.substr(3)](m):t[n]():_,x=En(_)?m?JD:d1:Yg,b;if(kn(s)&&(~s.indexOf("random(")&&(s=nc(s)),s.charAt(1)==="="&&(b=yl(v,s)+(ii(v)||0),(b||b===0)&&(s=b))),!g||v!==s||lg)return!isNaN(v*s)&&s!==""?(b=new Ei(this._pt,t,n,+v||0,s-(v||0),typeof _=="boolean"?tL:h1,0,x),m&&(b.fp=m),d&&b.modifier(d,this,t),this._pt=b):(!_&&!(n in t)&&Hg(n,s),YD.call(this,t,n,v,s,x,p||Vi.stringFilter,m))},jD=function(t,n,a,s,u){if(En(t)&&(t=Yu(t,u,n,a,s)),!qa(t)||t.style&&t.nodeType||ai(t)||PE(t))return kn(t)?Yu(t,u,n,a,s):t;var c={},d;for(d in t)c[d]=Yu(t[d],u,n,a,s);return c},c1=function(t,n,a,s,u,c){var d,p,m,g;if(zi[t]&&(d=new zi[t]).init(u,d.rawVars?n[t]:jD(n[t],s,u,c,a),a,s,c)!==!1&&(a._pt=p=new Ei(a._pt,u,t,0,1,d.render,d,0,d.priority),a!==vl))for(m=a._ptLookup[a._targets.indexOf(u)],g=d._props.length;g--;)m[d._props[g]]=p;return d},cs,lg,Wg=function o(t,n,a){var s=t.vars,u=s.ease,c=s.startAt,d=s.immediateRender,p=s.lazy,m=s.onUpdate,g=s.runBackwards,_=s.yoyoEase,v=s.keyframes,x=s.autoRevert,b=t._dur,M=t._startAt,S=t._targets,E=t.parent,R=E&&E.data==="nested"?E.vars.targets:S,U=t._overwrite==="auto"&&!Ig,C=t.timeline,P=s.easeReverse||_,F,T,w,z,B,q,Q,at,G,$,V,k,st;if(C&&(!v||!u)&&(u="none"),t._ease=eo(u,$u.ease),t._rEase=P&&(eo(P)||t._ease),t._from=!C&&!!s.runBackwards,t._from&&(t.ratio=1),!C||v&&!s.stagger){if(at=S[0]?$s(S[0]).harness:0,k=at&&s[at.prop],F=Ud(s,Gg),M&&(M._zTime<0&&M.progress(1),n<0&&g&&d&&!x?M.render(-1,!0):M.revert(g&&b?Sd:yD),M._lazy=0),c){if(_s(t._startAt=Dn.set(S,Xi({data:"isStart",overwrite:!1,parent:E,immediateRender:!0,lazy:!M&&yi(p),startAt:null,delay:0,onUpdate:m&&function(){return Hi(t,"onUpdate")},stagger:0},c))),t._startAt._dp=0,t._startAt._sat=t,n<0&&($n||!d&&!x)&&t._startAt.revert(Sd),d&&b&&n<=0&&a<=0){n&&(t._zTime=n);return}}else if(g&&b&&!M){if(n&&(d=!1),w=Xi({overwrite:!1,data:"isFromStart",lazy:d&&!M&&yi(p),immediateRender:d,stagger:0,parent:E},F),k&&(w[at.prop]=k),_s(t._startAt=Dn.set(S,w)),t._startAt._dp=0,t._startAt._sat=t,n<0&&($n?t._startAt.revert(Sd):t._startAt.render(-1,!0)),t._zTime=n,!d)o(t._startAt,nn,nn);else if(!n)return}for(t._pt=t._ptCache=0,p=b&&yi(p)||p&&!b,T=0;T<S.length;T++){if(B=S[T],Q=B._gsap||kg(S)[T]._gsap,t._ptLookup[T]=$={},ig[Q.id]&&hs.length&&Ld(),V=R===S?T:R.indexOf(B),at&&(G=new at).init(B,k||F,t,V,R)!==!1&&(t._pt=z=new Ei(t._pt,B,G.name,0,1,G.render,G,0,G.priority),G._props.forEach(function(nt){$[nt]=z}),G.priority&&(q=1)),!at||k)for(w in F)zi[w]&&(G=c1(w,F,t,V,B,R))?G.priority&&(q=1):$[w]=z=qg.call(t,B,w,"get",F[w],V,R,0,s.stringFilter);t._op&&t._op[T]&&t.kill(B,t._op[T]),U&&t._pt&&(cs=t,_n.killTweensOf(B,$,t.globalTime(n)),st=!t.parent,cs=0),t._pt&&p&&(ig[Q.id]=1)}q&&m1(t),t._onInit&&t._onInit(t)}t._onUpdate=m,t._initted=(!t._op||t._pt)&&!st,v&&n<=0&&C.render(ra,!0,!0)},ZD=function(t,n,a,s,u,c,d,p){var m=(t._pt&&t._ptCache||(t._ptCache={}))[n],g,_,v,x;if(!m)for(m=t._ptCache[n]=[],v=t._ptLookup,x=t._targets.length;x--;){if(g=v[x][n],g&&g.d&&g.d._pt)for(g=g.d._pt;g&&g.p!==n&&g.fp!==n;)g=g._next;if(!g)return lg=1,t.vars[n]="+=0",Wg(t,d),lg=0,p?tc(n+" not eligible for reset. Try splitting into individual properties"):1;m.push(g)}for(x=m.length;x--;)_=m[x],g=_._pt||_,g.s=(s||s===0)&&!u?s:g.s+(s||0)+c*g.c,g.c=a-g.s,_.e&&(_.e=bn(a)+ii(_.e)),_.b&&(_.b=g.s+ii(_.b))},KD=function(t,n){var a=t[0]?$s(t[0]).harness:0,s=a&&a.aliases,u,c,d,p;if(!s)return n;u=wl({},n);for(c in s)if(c in u)for(p=s[c].split(","),d=p.length;d--;)u[p[d]]=u[c];return u},QD=function(t,n,a,s){var u=n.ease||s||"power1.inOut",c,d;if(ai(n))d=a[t]||(a[t]=[]),n.forEach(function(p,m){return d.push({t:m/(n.length-1)*100,v:p,e:u})});else for(c in n)d=a[c]||(a[c]=[]),c==="ease"||d.push({t:parseFloat(t),v:n[c],e:u})},Yu=function(t,n,a,s,u){return En(t)?t.call(n,a,s,u):kn(t)&&~t.indexOf("random(")?nc(t):t},Id=Vg+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",f1={};Mi(Id+",id,stagger,delay,duration,paused,scrollTrigger",function(o){return f1[o]=1});Id=Id.split(",");var Dn=(function(o){UE(t,o);function t(a,s,u,c){var d;typeof s=="number"&&(u.duration=s,s=u,u=null),d=o.call(this,c?s:qu(s))||this;var p=d.vars,m=p.duration,g=p.delay,_=p.immediateRender,v=p.stagger,x=p.overwrite,b=p.keyframes,M=p.defaults,S=p.scrollTrigger,E=s.parent||_n,R=(ai(a)||PE(a)?Tr(a[0]):"length"in s)?[a]:sa(a),U,C,P,F,T,w,z,B;if(d._targets=R.length?kg(R):tc("GSAP target "+a+" not found. https://gsap.com",!Vi.nullTargetWarn)||[],d._ptLookup=[],d._overwrite=x,b||v||cd(m)||cd(g)){s=d.vars;var q=s.easeReverse||s.yoyoEase;if(U=d.timeline=new _i({data:"nested",defaults:M||{},targets:E&&E.data==="nested"?E.vars.targets:R}),U.kill(),U.parent=U._dp=hr(d),U._start=0,v||cd(m)||cd(g)){if(F=R.length,z=v&&JE(v),qa(v))for(T in v)~Id.indexOf(T)&&(B||(B={}),B[T]=v[T]);for(C=0;C<F;C++)P=Ud(s,f1),P.stagger=0,q&&(P.easeReverse=q),B&&wl(P,B),w=R[C],P.duration=+Yu(m,hr(d),C,w,R),P.delay=(+Yu(g,hr(d),C,w,R)||0)-d._delay,!v&&F===1&&P.delay&&(d._delay=g=P.delay,d._start+=g,P.delay=0),U.to(w,P,z?z(C,w,R):0),U._ease=He.none;U.duration()?m=g=0:d.timeline=0}else if(b){qu(Xi(U.vars.defaults,{ease:"none"})),U._ease=eo(b.ease||s.ease||"none");var Q=0,at,G,$;if(ai(b))b.forEach(function(V){return U.to(R,V,">")}),U.duration();else{P={};for(T in b)T==="ease"||T==="easeEach"||QD(T,b[T],P,b.easeEach);for(T in P)for(at=P[T].sort(function(V,k){return V.t-k.t}),Q=0,C=0;C<at.length;C++)G=at[C],$={ease:G.e,duration:(G.t-(C?at[C-1].t:0))/100*m},$[T]=G.v,U.to(R,$,Q),Q+=$.duration;U.duration()<m&&U.to({},{duration:m-U.duration()})}}m||d.duration(m=U.duration())}else d.timeline=0;return x===!0&&!Ig&&(cs=hr(d),_n.killTweensOf(R),cs=0),za(E,hr(d),u),s.reversed&&d.reverse(),s.paused&&d.paused(!0),(_||!m&&!b&&d._start===gn(E._time)&&yi(_)&&RD(hr(d))&&E.data!=="nested")&&(d._tTime=-nn,d.render(Math.max(0,-g)||0)),S&&jE(hr(d),S),d}var n=t.prototype;return n.render=function(s,u,c){var d=this._time,p=this._tDur,m=this._dur,g=s<0,_=s>p-nn&&!g?p:s<nn?0:s,v,x,b,M,S,E,R,U;if(!m)wD(this,s,u,c);else if(_!==this._tTime||!s||c||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==g||this._lazy){if(v=_,U=this.timeline,this._repeat){if(M=m+this._rDelay,this._repeat<-1&&g)return this.totalTime(M*100+s,u,c);if(v=gn(_%M),_===p?(b=this._repeat,v=m):(S=gn(_/M),b=~~S,b&&b===S?(v=m,b--):v>m&&(v=m)),E=this._yoyo&&b&1,E&&(v=m-v),S=Nl(this._tTime,M),v===d&&!c&&this._initted&&b===S)return this._tTime=_,this;b!==S&&this.vars.repeatRefresh&&!E&&!this._lock&&v!==M&&this._initted&&(this._lock=c=1,this.render(gn(M*b),!0).invalidate()._lock=0)}if(!this._initted){if(ZE(this,g?s:v,c,u,_))return this._tTime=0,this;if(d!==this._time&&!(c&&this.vars.repeatRefresh&&b!==S))return this;if(m!==this._dur)return this.render(s,u,c)}if(this._rEase){var C=v<d;if(C!==this._inv){var P=C?d:m-d;this._inv=C,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=d,this._invRecip=P?(C?-1:1)/P:0,this._invScale=C?-this.ratio:1-this.ratio,this._invEase=C?this._rEase:this._ease}this.ratio=R=this._invRatio+this._invScale*this._invEase((v-this._invTime)*this._invRecip)}else this.ratio=R=this._ease(v/m);if(this._from&&(this.ratio=R=1-R),this._tTime=_,this._time=v,!this._act&&this._ts&&(this._act=1,this._lazy=0),!d&&_&&!u&&!S&&(Hi(this,"onStart"),this._tTime!==_))return this;for(x=this._pt;x;)x.r(R,x.d),x=x._next;U&&U.render(s<0?s:U._dur*U._ease(v/this._dur),u,c)||this._startAt&&(this._zTime=s),this._onUpdate&&!u&&(g&&ag(this,s,u,c),Hi(this,"onUpdate")),this._repeat&&b!==S&&this.vars.onRepeat&&!u&&this.parent&&Hi(this,"onRepeat"),(_===this._tDur||!_)&&this._tTime===_&&(g&&!this._onUpdate&&ag(this,s,!0,!0),(s||!m)&&(_===this._tDur&&this._ts>0||!_&&this._ts<0)&&_s(this,1),!u&&!(g&&!d)&&(_||d||E)&&(Hi(this,_===p?"onComplete":"onReverseComplete",!0),this._prom&&!(_<p&&this.timeScale()>0)&&this._prom()))}return this},n.targets=function(){return this._targets},n.invalidate=function(s){return(!s||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(s),o.prototype.invalidate.call(this,s)},n.resetTo=function(s,u,c,d,p){ic||Bi.wake(),this._ts||this.play();var m=Math.min(this._dur,(this._dp._time-this._start)*this._ts),g;return this._initted||Wg(this,m),g=this._ease(m/this._dur),ZD(this,s,u,c,d,g,m,p)?this.resetTo(s,u,c,d,1):(qd(this,0),this.parent||WE(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},n.kill=function(s,u){if(u===void 0&&(u="all"),!s&&(!u||u==="all"))return this._lazy=this._pt=0,this.parent?Hu(this):this.scrollTrigger&&this.scrollTrigger.kill(!!$n),this;if(this.timeline){var c=this.timeline.totalDuration();return this.timeline.killTweensOf(s,u,cs&&cs.vars.overwrite!==!0)._first||Hu(this),this.parent&&c!==this.timeline.totalDuration()&&Dl(this,this._dur*this.timeline._tDur/c,0,1),this}var d=this._targets,p=s?sa(s):d,m=this._ptLookup,g=this._pt,_,v,x,b,M,S,E;if((!u||u==="all")&&bD(d,p))return u==="all"&&(this._pt=0),Hu(this);for(_=this._op=this._op||[],u!=="all"&&(kn(u)&&(M={},Mi(u,function(R){return M[R]=1}),u=M),u=KD(d,u)),E=d.length;E--;)if(~p.indexOf(d[E])){v=m[E],u==="all"?(_[E]=u,b=v,x={}):(x=_[E]=_[E]||{},b=u);for(M in b)S=v&&v[M],S&&((!("kill"in S.d)||S.d.kill(M)===!0)&&kd(this,S,"_pt"),delete v[M]),x!=="all"&&(x[M]=1)}return this._initted&&!this._pt&&g&&Hu(this),this},t.to=function(s,u){return new t(s,u,arguments[2])},t.from=function(s,u){return Wu(1,arguments)},t.delayedCall=function(s,u,c,d){return new t(u,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:s,onComplete:u,onReverseComplete:u,onCompleteParams:c,onReverseCompleteParams:c,callbackScope:d})},t.fromTo=function(s,u,c){return Wu(2,arguments)},t.set=function(s,u){return u.duration=0,u.repeatDelay||(u.repeat=0),new t(s,u)},t.killTweensOf=function(s,u,c){return _n.killTweensOf(s,u,c)},t})(ac);Xi(Dn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Mi("staggerTo,staggerFrom,staggerFromTo",function(o){Dn[o]=function(){var t=new _i,n=rg.call(arguments,0);return n.splice(o==="staggerFromTo"?5:4,0,0),t[o].apply(t,n)}});var Yg=function(t,n,a){return t[n]=a},d1=function(t,n,a){return t[n](a)},JD=function(t,n,a,s){return t[n](s.fp,a)},$D=function(t,n,a){return t.setAttribute(n,a)},jg=function(t,n){return En(t[n])?d1:Fg(t[n])&&t.setAttribute?$D:Yg},h1=function(t,n){return n.set(n.t,n.p,Math.round((n.s+n.c*t)*1e6)/1e6,n)},tL=function(t,n){return n.set(n.t,n.p,!!(n.s+n.c*t),n)},p1=function(t,n){var a=n._pt,s="";if(!t&&n.b)s=n.b;else if(t===1&&n.e)s=n.e;else{for(;a;)s=a.p+(a.m?a.m(a.s+a.c*t):Math.round((a.s+a.c*t)*1e4)/1e4)+s,a=a._next;s+=n.c}n.set(n.t,n.p,s,n)},Zg=function(t,n){for(var a=n._pt;a;)a.r(t,a.d),a=a._next},eL=function(t,n,a,s){for(var u=this._pt,c;u;)c=u._next,u.p===s&&u.modifier(t,n,a),u=c},nL=function(t){for(var n=this._pt,a,s;n;)s=n._next,n.p===t&&!n.op||n.op===t?kd(this,n,"_pt"):n.dep||(a=1),n=s;return!a},iL=function(t,n,a,s){s.mSet(t,n,s.m.call(s.tween,a,s.mt),s)},m1=function(t){for(var n=t._pt,a,s,u,c;n;){for(a=n._next,s=u;s&&s.pr>n.pr;)s=s._next;(n._prev=s?s._prev:c)?n._prev._next=n:u=n,(n._next=s)?s._prev=n:c=n,n=a}t._pt=u},Ei=(function(){function o(n,a,s,u,c,d,p,m,g){this.t=a,this.s=u,this.c=c,this.p=s,this.r=d||h1,this.d=p||this,this.set=m||Yg,this.pr=g||0,this._next=n,n&&(n._prev=this)}var t=o.prototype;return t.modifier=function(a,s,u){this.mSet=this.mSet||this.set,this.set=iL,this.m=a,this.mt=u,this.tween=s},o})();Mi(Vg+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(o){return Gg[o]=1});ki.TweenMax=ki.TweenLite=Dn;ki.TimelineLite=ki.TimelineMax=_i;_n=new _i({sortChildren:!1,defaults:$u,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Vi.stringFilter=o1;var no=[],Md={},aL=[],SM=0,rL=0,i0=function(t){return(Md[t]||aL).map(function(n){return n()})},rc=function(){var t=Date.now(),n=[];t-SM>2&&(i0("matchMediaInit"),no.forEach(function(a){var s=a.queries,u=a.conditions,c,d,p,m;for(d in s)c=Pa.matchMedia(s[d]).matches,c&&(p=1),c!==u[d]&&(u[d]=c,m=1);m&&(a.revert(),p&&n.push(a))}),i0("matchMediaRevert"),n.forEach(function(a){return a.onMatch(a,function(s){return a.add(null,s)})}),SM=t,i0("matchMedia"))},g1=(function(){function o(n,a){this.selector=a&&sg(a),this.data=[],this._r=[],this.isReverted=!1,this.id=rL++,n&&this.add(n)}var t=o.prototype;return t.add=function(a,s,u){En(a)&&(u=s,s=a,a=En);var c=this,d=function(){var m=fn,g=c.selector,_;return m&&m!==c&&m.data.push(c),u&&(c.selector=sg(u)),fn=c,_=s.apply(c,arguments),En(_)&&c._r.push(_),fn=m,c.selector=g,c.isReverted=!1,_};return c.last=d,a===En?d(c,function(p){return c.add(null,p)}):a?c[a]=d:d},t.ignore=function(a){var s=fn;fn=null,a(this),fn=s},t.getTweens=function(){var a=[];return this.data.forEach(function(s){return s instanceof o?a.push.apply(a,s.getTweens()):s instanceof Dn&&!(s.parent&&s.parent.data==="nested")&&a.push(s)}),a},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(a,s){var u=this;if(a?(function(){for(var d=u.getTweens(),p=u.data.length,m;p--;)m=u.data[p],m.data==="isFlip"&&(m.revert(),m.getChildren(!0,!0,!1).forEach(function(g){return d.splice(d.indexOf(g),1)}));for(d.map(function(g){return{g:g._dur||g._delay||g._sat&&!g._sat.vars.immediateRender?g.globalTime(0):-1/0,t:g}}).sort(function(g,_){return _.g-g.g||-1/0}).forEach(function(g){return g.t.revert(a)}),p=u.data.length;p--;)m=u.data[p],m instanceof _i?m.data!=="nested"&&(m.scrollTrigger&&m.scrollTrigger.revert(),m.kill()):!(m instanceof Dn)&&m.revert&&m.revert(a);u._r.forEach(function(g){return g(a,u)}),u.isReverted=!0})():this.data.forEach(function(d){return d.kill&&d.kill()}),this.clear(),s){for(var c=no.length;c--;)no[c].id===this.id&&no.splice(c,1);this._mqs&&this._mqs.forEach(function(d){return d.removeListener?d.removeListener(rc):d.removeEventListener("change",rc)}),this._mqs=null}},t.revert=function(a){this.kill(a||{})},o})(),sL=(function(){function o(n){this.contexts=[],this.scope=n,fn&&fn.data.push(this)}var t=o.prototype;return t.add=function(a,s,u){qa(a)||(a={matches:a});var c=new g1(0,u||this.scope),d=c.conditions={},p,m,g;fn&&!c.selector&&(c.selector=fn.selector),this.contexts.push(c),s=c.add("onMatch",s),c.queries=a;for(m in a)m==="all"?g=1:(p=Pa.matchMedia(a[m]),p&&(no.indexOf(c)<0&&no.push(c),(d[m]=p.matches)&&(g=1),p.addListener?p.addListener(rc):p.addEventListener("change",rc),(c._mqs||(c._mqs=[])).push(p)));return g&&s(c,function(_){return c.add(null,_)}),this},t.revert=function(a){this.kill(a||{})},t.kill=function(a){this.contexts.forEach(function(s){return s.kill(a,!0)})},o})(),Fd={registerPlugin:function(){for(var t=arguments.length,n=new Array(t),a=0;a<t;a++)n[a]=arguments[a];n.forEach(function(s){return a1(s)})},timeline:function(t){return new _i(t)},getTweensOf:function(t,n){return _n.getTweensOf(t,n)},getProperty:function(t,n,a,s){kn(t)&&(t=sa(t)[0]);var u=$s(t||{}).get,c=a?qE:XE;return a==="native"&&(a=""),t&&(n?c((zi[n]&&zi[n].get||u)(t,n,a,s)):function(d,p,m){return c((zi[d]&&zi[d].get||u)(t,d,p,m))})},quickSetter:function(t,n,a){if(t=sa(t),t.length>1){var s=t.map(function(g){return bi.quickSetter(g,n,a)}),u=s.length;return function(g){for(var _=u;_--;)s[_](g)}}t=t[0]||{};var c=zi[n],d=$s(t),p=d.harness&&(d.harness.aliases||{})[n]||n,m=c?function(g){var _=new c;vl._pt=0,_.init(t,a?g+a:g,vl,0,[t]),_.render(1,_),vl._pt&&Zg(1,vl)}:d.set(t,p);return c?m:function(g){return m(t,p,a?g+a:g,d,1)}},quickTo:function(t,n,a){var s,u=bi.to(t,Xi((s={},s[n]="+=0.1",s.paused=!0,s.stagger=0,s),a||{})),c=function(p,m,g){return u.resetTo(n,p,m,g)};return c.tween=u,c},isTweening:function(t){return _n.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=eo(t.ease,$u.ease)),mM($u,t||{})},config:function(t){return mM(Vi,t||{})},registerEffect:function(t){var n=t.name,a=t.effect,s=t.plugins,u=t.defaults,c=t.extendTimeline;(s||"").split(",").forEach(function(d){return d&&!zi[d]&&!ki[d]&&tc(n+" effect requires "+d+" plugin.")}),$m[n]=function(d,p,m){return a(sa(d),Xi(p||{},u),m)},c&&(_i.prototype[n]=function(d,p,m){return this.add($m[n](d,qa(p)?p:(m=p)&&{},this),m)})},registerEase:function(t,n){He[t]=eo(n)},parseEase:function(t,n){return arguments.length?eo(t,n):He},getById:function(t){return _n.getById(t)},exportRoot:function(t,n){t===void 0&&(t={});var a=new _i(t),s,u;for(a.smoothChildTiming=yi(t.smoothChildTiming),_n.remove(a),a._dp=0,a._time=a._tTime=_n._time,s=_n._first;s;)u=s._next,(n||!(!s._dur&&s instanceof Dn&&s.vars.onComplete===s._targets[0]))&&za(a,s,s._start-s._delay),s=u;return za(_n,a,0),a},context:function(t,n){return t?new g1(t,n):fn},matchMedia:function(t){return new sL(t)},matchMediaRefresh:function(){return no.forEach(function(t){var n=t.conditions,a,s;for(s in n)n[s]&&(n[s]=!1,a=1);a&&t.revert()})||rc()},addEventListener:function(t,n){var a=Md[t]||(Md[t]=[]);~a.indexOf(n)||a.push(n)},removeEventListener:function(t,n){var a=Md[t],s=a&&a.indexOf(n);s>=0&&a.splice(s,1)},utils:{wrap:FD,wrapYoyo:zD,distribute:JE,random:t1,snap:$E,normalize:ID,getUnit:ii,clamp:LD,splitColor:r1,toArray:sa,selector:sg,mapRange:n1,pipe:OD,unitize:PD,interpolate:BD,shuffle:QE},install:BE,effects:$m,ticker:Bi,updateRoot:_i.updateRoot,plugins:zi,globalTimeline:_n,core:{PropTween:Ei,globals:HE,Tween:Dn,Timeline:_i,Animation:ac,getCache:$s,_removeLinkedListItem:kd,reverting:function(){return $n},context:function(t){return t&&fn&&(fn.data.push(t),t._ctx=fn),fn},suppressOverwrites:function(t){return Ig=t}}};Mi("to,from,fromTo,delayedCall,set,killTweensOf",function(o){return Fd[o]=Dn[o]});Bi.add(_i.updateRoot);vl=Fd.to({},{duration:0});var oL=function(t,n){for(var a=t._pt;a&&a.p!==n&&a.op!==n&&a.fp!==n;)a=a._next;return a},lL=function(t,n){var a=t._targets,s,u,c;for(s in n)for(u=a.length;u--;)c=t._ptLookup[u][s],c&&(c=c.d)&&(c._pt&&(c=oL(c,s)),c&&c.modifier&&c.modifier(n[s],t,a[u],s))},a0=function(t,n){return{name:t,headless:1,rawVars:1,init:function(s,u,c){c._onInit=function(d){var p,m;if(kn(u)&&(p={},Mi(u,function(g){return p[g]=1}),u=p),n){p={};for(m in u)p[m]=n(u[m]);u=p}lL(d,u)}}}},bi=Fd.registerPlugin({name:"attr",init:function(t,n,a,s,u){var c,d,p;this.tween=a;for(c in n)p=t.getAttribute(c)||"",d=this.add(t,"setAttribute",(p||0)+"",n[c],s,u,0,0,c),d.op=c,d.b=p,this._props.push(c)},render:function(t,n){for(var a=n._pt;a;)$n?a.set(a.t,a.p,a.b,a):a.r(t,a.d),a=a._next}},{name:"endArray",headless:1,init:function(t,n){for(var a=n.length;a--;)this.add(t,a,t[a]||0,n[a],0,0,0,0,0,1)}},a0("roundProps",og),a0("modifiers"),a0("snap",$E))||Fd;Dn.version=_i.version=bi.version="3.15.1";zE=1;zg()&&Ll();He.Power0;He.Power1;He.Power2;He.Power3;He.Power4;He.Linear;He.Quad;He.Cubic;He.Quart;He.Quint;He.Strong;He.Elastic;He.Back;He.SteppedEase;He.Bounce;He.Sine;He.Expo;He.Circ;var yM,fs,Ml,Kg,Qs,MM,Qg,uL=function(){return typeof window<"u"},br={},Zs=180/Math.PI,El=Math.PI/180,dl=Math.atan2,EM=1e8,Jg=/([A-Z])/g,cL=/(left|right|width|margin|padding|x)/i,fL=/[\s,\(]\S/,Ga={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},ug=function(t,n){return n.set(n.t,n.p,Math.round((n.s+n.c*t)*1e4)/1e4+n.u,n)},dL=function(t,n){return n.set(n.t,n.p,t===1?n.e:Math.round((n.s+n.c*t)*1e4)/1e4+n.u,n)},hL=function(t,n){return n.set(n.t,n.p,t?Math.round((n.s+n.c*t)*1e4)/1e4+n.u:n.b,n)},pL=function(t,n){return n.set(n.t,n.p,t===1?n.e:t?Math.round((n.s+n.c*t)*1e4)/1e4+n.u:n.b,n)},mL=function(t,n){var a=n.s+n.c*t;n.set(n.t,n.p,~~(a+(a<0?-.5:.5))+n.u,n)},_1=function(t,n){return n.set(n.t,n.p,t?n.e:n.b,n)},v1=function(t,n){return n.set(n.t,n.p,t!==1?n.b:n.e,n)},gL=function(t,n,a){return t.style[n]=a},_L=function(t,n,a){return t.style.setProperty(n,a)},vL=function(t,n,a){return t._gsap[n]=a},xL=function(t,n,a){return t._gsap.scaleX=t._gsap.scaleY=a},SL=function(t,n,a,s,u){var c=t._gsap;c.scaleX=c.scaleY=a,c.renderTransform(u,c)},yL=function(t,n,a,s,u){var c=t._gsap;c[n]=a,c.renderTransform(u,c)},vn="transform",Ti=vn+"Origin",ML=function o(t,n){var a=this,s=this.target,u=s.style,c=s._gsap;if(t in br&&u){if(this.tfm=this.tfm||{},t!=="transform")t=Ga[t]||t,~t.indexOf(",")?t.split(",").forEach(function(d){return a.tfm[d]=pr(s,d)}):this.tfm[t]=c.x?c[t]:pr(s,t),t===Ti&&(this.tfm.zOrigin=c.zOrigin);else return Ga.transform.split(",").forEach(function(d){return o.call(a,d,n)});if(this.props.indexOf(vn)>=0)return;c.svg&&(this.svgo=s.getAttribute("data-svg-origin"),this.props.push(Ti,n,"")),t=vn}(u||n)&&this.props.push(t,n,u[t])},x1=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},EL=function(){var t=this.props,n=this.target,a=n.style,s=n._gsap,u,c;for(u=0;u<t.length;u+=3)t[u+1]?t[u+1]===2?n[t[u]](t[u+2]):n[t[u]]=t[u+2]:t[u+2]?a[t[u]]=t[u+2]:a.removeProperty(t[u].substr(0,2)==="--"?t[u]:t[u].replace(Jg,"-$1").toLowerCase());if(this.tfm){for(c in this.tfm)s[c]=this.tfm[c];s.svg&&(s.renderTransform(),n.setAttribute("data-svg-origin",this.svgo||"")),u=Qg(),(!u||!u.isStart)&&!a[vn]&&(x1(a),s.zOrigin&&a[Ti]&&(a[Ti]+=" "+s.zOrigin+"px",s.zOrigin=0,s.renderTransform()),s.uncache=1)}},S1=function(t,n){var a={target:t,props:[],revert:EL,save:ML};return t._gsap||bi.core.getCache(t),n&&t.style&&t.nodeType&&n.split(",").forEach(function(s){return a.save(s)}),a},y1,cg=function(t,n){var a=fs.createElementNS?fs.createElementNS((n||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):fs.createElement(t);return a&&a.style?a:fs.createElement(t)},Gi=function o(t,n,a){var s=getComputedStyle(t);return s[n]||s.getPropertyValue(n.replace(Jg,"-$1").toLowerCase())||s.getPropertyValue(n)||!a&&o(t,Ul(n)||n,1)||""},TM="O,Moz,ms,Ms,Webkit".split(","),Ul=function(t,n,a){var s=n||Qs,u=s.style,c=5;if(t in u&&!a)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);c--&&!(TM[c]+t in u););return c<0?null:(c===3?"ms":c>=0?TM[c]:"")+t},fg=function(){uL()&&window.document&&(yM=window,fs=yM.document,Ml=fs.documentElement,Qs=cg("div")||{style:{}},cg("div"),vn=Ul(vn),Ti=vn+"Origin",Qs.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",y1=!!Ul("perspective"),Qg=bi.core.reverting,Kg=1)},bM=function(t){var n=t.ownerSVGElement,a=cg("svg",n&&n.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),s=t.cloneNode(!0),u;s.style.display="block",a.appendChild(s),Ml.appendChild(a);try{u=s.getBBox()}catch{}return a.removeChild(s),Ml.removeChild(a),u},AM=function(t,n){for(var a=n.length;a--;)if(t.hasAttribute(n[a]))return t.getAttribute(n[a])},M1=function(t){var n,a;try{n=t.getBBox()}catch{n=bM(t),a=1}return n&&(n.width||n.height)||a||(n=bM(t)),n&&!n.width&&!n.x&&!n.y?{x:+AM(t,["x","cx","x1"])||0,y:+AM(t,["y","cy","y1"])||0,width:0,height:0}:n},E1=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&M1(t))},vs=function(t,n){if(n){var a=t.style,s;n in br&&n!==Ti&&(n=vn),a.removeProperty?(s=n.substr(0,2),(s==="ms"||n.substr(0,6)==="webkit")&&(n="-"+n),a.removeProperty(s==="--"?n:n.replace(Jg,"-$1").toLowerCase())):a.removeAttribute(n)}},ds=function(t,n,a,s,u,c){var d=new Ei(t._pt,n,a,0,1,c?v1:_1);return t._pt=d,d.b=s,d.e=u,t._props.push(a),d},RM={deg:1,rad:1,turn:1},TL={grid:1,flex:1},xs=function o(t,n,a,s){var u=parseFloat(a)||0,c=(a+"").trim().substr((u+"").length)||"px",d=Qs.style,p=cL.test(n),m=t.tagName.toLowerCase()==="svg",g=(m?"client":"offset")+(p?"Width":"Height"),_=100,v=s==="px",x=s==="%",b,M,S,E;if(s===c||!u||RM[s]||RM[c])return u;if(c!=="px"&&!v&&(u=o(t,n,a,"px")),E=t.getCTM&&E1(t),(x||c==="%")&&(br[n]||~n.indexOf("adius")))return b=E?t.getBBox()[p?"width":"height"]:t[g],bn(x?u/b*_:u/100*b);if(d[p?"width":"height"]=_+(v?c:s),M=s!=="rem"&&~n.indexOf("adius")||s==="em"&&t.appendChild&&!m?t:t.parentNode,E&&(M=(t.ownerSVGElement||{}).parentNode),(!M||M===fs||!M.appendChild)&&(M=fs.body),S=M._gsap,S&&x&&S.width&&p&&S.time===Bi.time&&!S.uncache)return bn(u/S.width*_);if(x&&(n==="height"||n==="width")){var R=t.style[n];t.style[n]=_+s,b=t[g],R?t.style[n]=R:vs(t,n)}else(x||c==="%")&&!TL[Gi(M,"display")]&&(d.position=Gi(t,"position")),M===t&&(d.position="static"),M.appendChild(Qs),b=Qs[g],M.removeChild(Qs),d.position="absolute";return p&&x&&(S=$s(M),S.time=Bi.time,S.width=M[g]),bn(v?b*u/_:b&&u?_/b*u:0)},pr=function(t,n,a,s){var u;return Kg||fg(),n in Ga&&n!=="transform"&&(n=Ga[n],~n.indexOf(",")&&(n=n.split(",")[0])),br[n]&&n!=="transform"?(u=oc(t,s),u=n!=="transformOrigin"?u[n]:u.svg?u.origin:Bd(Gi(t,Ti))+" "+u.zOrigin+"px"):(u=t.style[n],(!u||u==="auto"||s||~(u+"").indexOf("calc("))&&(u=zd[n]&&zd[n](t,n,a)||Gi(t,n)||VE(t,n)||(n==="opacity"?1:0))),a&&!~(u+"").trim().indexOf(" ")?xs(t,n,u,a)+a:u},bL=function(t,n,a,s){if(!a||a==="none"){var u=Ul(n,t,1),c=u&&Gi(t,u,1);c&&c!==a?(n=u,a=c):n==="borderColor"&&(a=Gi(t,"borderTopColor"))}var d=new Ei(this._pt,t.style,n,0,1,p1),p=0,m=0,g,_,v,x,b,M,S,E,R,U,C,P;if(d.b=a,d.e=s,a+="",s+="",s.substring(0,6)==="var(--"&&(s=Gi(t,s.substring(4,s.indexOf(")")))),s==="auto"&&(M=t.style[n],t.style[n]=s,s=Gi(t,n)||s,M?t.style[n]=M:vs(t,n)),g=[a,s],o1(g),a=g[0],s=g[1],v=a.match(_l)||[],P=s.match(_l)||[],P.length){for(;_=_l.exec(s);)S=_[0],R=s.substring(p,_.index),b?b=(b+1)%5:(R.substr(-5)==="rgba("||R.substr(-5)==="hsla(")&&(b=1),S!==(M=v[m++]||"")&&(x=parseFloat(M)||0,C=M.substr((x+"").length),S.charAt(1)==="="&&(S=yl(x,S)+C),E=parseFloat(S),U=S.substr((E+"").length),p=_l.lastIndex-U.length,U||(U=U||Vi.units[n]||C,p===s.length&&(s+=U,d.e+=U)),C!==U&&(x=xs(t,n,M,U)||0),d._pt={_next:d._pt,p:R||m===1?R:",",s:x,c:E-x,m:b&&b<4||n==="zIndex"?Math.round:0});d.c=p<s.length?s.substring(p,s.length):""}else d.r=n==="display"&&s==="none"?v1:_1;return FE.test(s)&&(d.e=0),this._pt=d,d},CM={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},AL=function(t){var n=t.split(" "),a=n[0],s=n[1]||"50%";return(a==="top"||a==="bottom"||s==="left"||s==="right")&&(t=a,a=s,s=t),n[0]=CM[a]||a,n[1]=CM[s]||s,n.join(" ")},RL=function(t,n){if(n.tween&&n.tween._time===n.tween._dur){var a=n.t,s=a.style,u=n.u,c=a._gsap,d,p,m;if(u==="all"||u===!0)s.cssText="",p=1;else for(u=u.split(","),m=u.length;--m>-1;)d=u[m],br[d]&&(p=1,d=d==="transformOrigin"?Ti:vn),vs(a,d);p&&(vs(a,vn),c&&(c.svg&&a.removeAttribute("transform"),s.scale=s.rotate=s.translate="none",oc(a,1),c.uncache=1,x1(s)))}},zd={clearProps:function(t,n,a,s,u){if(u.data!=="isFromStart"){var c=t._pt=new Ei(t._pt,n,a,0,0,RL);return c.u=s,c.pr=-10,c.tween=u,t._props.push(a),1}}},sc=[1,0,0,1,0,0],T1={},b1=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},wM=function(t){var n=Gi(t,vn);return b1(n)?sc:n.substr(7).match(IE).map(bn)},$g=function(t,n){var a=t._gsap||$s(t),s=t.style,u=wM(t),c,d,p,m;return a.svg&&t.getAttribute("transform")?(p=t.transform.baseVal.consolidate().matrix,u=[p.a,p.b,p.c,p.d,p.e,p.f],u.join(",")==="1,0,0,1,0,0"?sc:u):(u===sc&&!t.offsetParent&&t!==Ml&&!a.svg&&(p=s.display,s.display="block",c=t.parentNode,(!c||!t.offsetParent&&!t.getBoundingClientRect().width)&&(m=1,d=t.nextElementSibling,Ml.appendChild(t)),u=wM(t),p?s.display=p:vs(t,"display"),m&&(d?c.insertBefore(t,d):c?c.appendChild(t):Ml.removeChild(t))),n&&u.length>6?[u[0],u[1],u[4],u[5],u[12],u[13]]:u)},dg=function(t,n,a,s,u,c){var d=t._gsap,p=u||$g(t,!0),m=d.xOrigin||0,g=d.yOrigin||0,_=d.xOffset||0,v=d.yOffset||0,x=p[0],b=p[1],M=p[2],S=p[3],E=p[4],R=p[5],U=n.split(" "),C=parseFloat(U[0])||0,P=parseFloat(U[1])||0,F,T,w,z;a?p!==sc&&(T=x*S-b*M)&&(w=C*(S/T)+P*(-M/T)+(M*R-S*E)/T,z=C*(-b/T)+P*(x/T)-(x*R-b*E)/T,C=w,P=z):(F=M1(t),C=F.x+(~U[0].indexOf("%")?C/100*F.width:C),P=F.y+(~(U[1]||U[0]).indexOf("%")?P/100*F.height:P)),s||s!==!1&&d.smooth?(E=C-m,R=P-g,d.xOffset=_+(E*x+R*M)-E,d.yOffset=v+(E*b+R*S)-R):d.xOffset=d.yOffset=0,d.xOrigin=C,d.yOrigin=P,d.smooth=!!s,d.origin=n,d.originIsAbsolute=!!a,t.style[Ti]="0px 0px",c&&(ds(c,d,"xOrigin",m,C),ds(c,d,"yOrigin",g,P),ds(c,d,"xOffset",_,d.xOffset),ds(c,d,"yOffset",v,d.yOffset)),t.setAttribute("data-svg-origin",C+" "+P)},oc=function(t,n){var a=t._gsap||new u1(t);if("x"in a&&!n&&!a.uncache)return a;var s=t.style,u=a.scaleX<0,c="px",d="deg",p=getComputedStyle(t),m=Gi(t,Ti)||"0",g,_,v,x,b,M,S,E,R,U,C,P,F,T,w,z,B,q,Q,at,G,$,V,k,st,nt,ut,yt,Ht,te,L,J;return g=_=v=M=S=E=R=U=C=0,x=b=1,a.svg=!!(t.getCTM&&E1(t)),p.translate&&((p.translate!=="none"||p.scale!=="none"||p.rotate!=="none")&&(s[vn]=(p.translate!=="none"?"translate3d("+(p.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(p.rotate!=="none"?"rotate("+p.rotate+") ":"")+(p.scale!=="none"?"scale("+p.scale.split(" ").join(",")+") ":"")+(p[vn]!=="none"?p[vn]:"")),s.scale=s.rotate=s.translate="none"),T=$g(t,a.svg),a.svg&&(a.uncache?(st=t.getBBox(),m=a.xOrigin-st.x+"px "+(a.yOrigin-st.y)+"px",k=""):k=!n&&t.getAttribute("data-svg-origin"),dg(t,k||m,!!k||a.originIsAbsolute,a.smooth!==!1,T)),P=a.xOrigin||0,F=a.yOrigin||0,T!==sc&&(q=T[0],Q=T[1],at=T[2],G=T[3],g=$=T[4],_=V=T[5],T.length===6?(x=Math.sqrt(q*q+Q*Q),b=Math.sqrt(G*G+at*at),M=q||Q?dl(Q,q)*Zs:0,R=at||G?dl(at,G)*Zs+M:0,R&&(b*=Math.abs(Math.cos(R*El))),a.svg&&(g-=P-(P*q+F*at),_-=F-(P*Q+F*G))):(J=T[6],te=T[7],ut=T[8],yt=T[9],Ht=T[10],L=T[11],g=T[12],_=T[13],v=T[14],w=dl(J,Ht),S=w*Zs,w&&(z=Math.cos(-w),B=Math.sin(-w),k=$*z+ut*B,st=V*z+yt*B,nt=J*z+Ht*B,ut=$*-B+ut*z,yt=V*-B+yt*z,Ht=J*-B+Ht*z,L=te*-B+L*z,$=k,V=st,J=nt),w=dl(-at,Ht),E=w*Zs,w&&(z=Math.cos(-w),B=Math.sin(-w),k=q*z-ut*B,st=Q*z-yt*B,nt=at*z-Ht*B,L=G*B+L*z,q=k,Q=st,at=nt),w=dl(Q,q),M=w*Zs,w&&(z=Math.cos(w),B=Math.sin(w),k=q*z+Q*B,st=$*z+V*B,Q=Q*z-q*B,V=V*z-$*B,q=k,$=st),S&&Math.abs(S)+Math.abs(M)>359.9&&(S=M=0,E=180-E),x=bn(Math.sqrt(q*q+Q*Q+at*at)),b=bn(Math.sqrt(V*V+J*J)),w=dl($,V),R=Math.abs(w)>2e-4?w*Zs:0,C=L?1/(L<0?-L:L):0),a.svg&&(k=t.getAttribute("transform"),a.forceCSS=t.setAttribute("transform","")||!b1(Gi(t,vn)),k&&t.setAttribute("transform",k))),Math.abs(R)>90&&Math.abs(R)<270&&(u?(x*=-1,R+=M<=0?180:-180,M+=M<=0?180:-180):(b*=-1,R+=R<=0?180:-180)),n=n||a.uncache,a.x=g-((a.xPercent=g&&(!n&&a.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-g)?-50:0)))?t.offsetWidth*a.xPercent/100:0)+c,a.y=_-((a.yPercent=_&&(!n&&a.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-_)?-50:0)))?t.offsetHeight*a.yPercent/100:0)+c,a.z=v+c,a.scaleX=bn(x),a.scaleY=bn(b),a.rotation=bn(M)+d,a.rotationX=bn(S)+d,a.rotationY=bn(E)+d,a.skewX=R+d,a.skewY=U+d,a.transformPerspective=C+c,(a.zOrigin=parseFloat(m.split(" ")[2])||!n&&a.zOrigin||0)&&(s[Ti]=Bd(m)),a.xOffset=a.yOffset=0,a.force3D=Vi.force3D,a.renderTransform=a.svg?wL:y1?A1:CL,a.uncache=0,a},Bd=function(t){return(t=t.split(" "))[0]+" "+t[1]},r0=function(t,n,a){var s=ii(n);return bn(parseFloat(n)+parseFloat(xs(t,"x",a+"px",s)))+s},CL=function(t,n){n.z="0px",n.rotationY=n.rotationX="0deg",n.force3D=0,A1(t,n)},Ys="0deg",Fu="0px",js=") ",A1=function(t,n){var a=n||this,s=a.xPercent,u=a.yPercent,c=a.x,d=a.y,p=a.z,m=a.rotation,g=a.rotationY,_=a.rotationX,v=a.skewX,x=a.skewY,b=a.scaleX,M=a.scaleY,S=a.transformPerspective,E=a.force3D,R=a.target,U=a.zOrigin,C="",P=E==="auto"&&t&&t!==1||E===!0;if(U&&(_!==Ys||g!==Ys)){var F=parseFloat(g)*El,T=Math.sin(F),w=Math.cos(F),z;F=parseFloat(_)*El,z=Math.cos(F),c=r0(R,c,T*z*-U),d=r0(R,d,-Math.sin(F)*-U),p=r0(R,p,w*z*-U+U)}S!==Fu&&(C+="perspective("+S+js),(s||u)&&(C+="translate("+s+"%, "+u+"%) "),(P||c!==Fu||d!==Fu||p!==Fu)&&(C+=p!==Fu||P?"translate3d("+c+", "+d+", "+p+") ":"translate("+c+", "+d+js),m!==Ys&&(C+="rotate("+m+js),g!==Ys&&(C+="rotateY("+g+js),_!==Ys&&(C+="rotateX("+_+js),(v!==Ys||x!==Ys)&&(C+="skew("+v+", "+x+js),(b!==1||M!==1)&&(C+="scale("+b+", "+M+js),R.style[vn]=C||"translate(0, 0)"},wL=function(t,n){var a=n||this,s=a.xPercent,u=a.yPercent,c=a.x,d=a.y,p=a.rotation,m=a.skewX,g=a.skewY,_=a.scaleX,v=a.scaleY,x=a.target,b=a.xOrigin,M=a.yOrigin,S=a.xOffset,E=a.yOffset,R=a.forceCSS,U=parseFloat(c),C=parseFloat(d),P,F,T,w,z;p=parseFloat(p),m=parseFloat(m),g=parseFloat(g),g&&(g=parseFloat(g),m+=g,p+=g),p||m?(p*=El,m*=El,P=Math.cos(p)*_,F=Math.sin(p)*_,T=Math.sin(p-m)*-v,w=Math.cos(p-m)*v,m&&(g*=El,z=Math.tan(m-g),z=Math.sqrt(1+z*z),T*=z,w*=z,g&&(z=Math.tan(g),z=Math.sqrt(1+z*z),P*=z,F*=z)),P=bn(P),F=bn(F),T=bn(T),w=bn(w)):(P=_,w=v,F=T=0),(U&&!~(c+"").indexOf("px")||C&&!~(d+"").indexOf("px"))&&(U=xs(x,"x",c,"px"),C=xs(x,"y",d,"px")),(b||M||S||E)&&(U=bn(U+b-(b*P+M*T)+S),C=bn(C+M-(b*F+M*w)+E)),(s||u)&&(z=x.getBBox(),U=bn(U+s/100*z.width),C=bn(C+u/100*z.height)),z="matrix("+P+","+F+","+T+","+w+","+U+","+C+")",x.setAttribute("transform",z),R&&(x.style[vn]=z)},NL=function(t,n,a,s,u){var c=360,d=kn(u),p=parseFloat(u)*(d&&~u.indexOf("rad")?Zs:1),m=p-s,g=s+m+"deg",_,v;return d&&(_=u.split("_")[1],_==="short"&&(m%=c,m!==m%(c/2)&&(m+=m<0?c:-c)),_==="cw"&&m<0?m=(m+c*EM)%c-~~(m/c)*c:_==="ccw"&&m>0&&(m=(m-c*EM)%c-~~(m/c)*c)),t._pt=v=new Ei(t._pt,n,a,s,m,dL),v.e=g,v.u="deg",t._props.push(a),v},NM=function(t,n){for(var a in n)t[a]=n[a];return t},DL=function(t,n,a){var s=NM({},a._gsap),u="perspective,force3D,transformOrigin,svgOrigin",c=a.style,d,p,m,g,_,v,x,b;s.svg?(m=a.getAttribute("transform"),a.setAttribute("transform",""),c[vn]=n,d=oc(a,1),vs(a,vn),a.setAttribute("transform",m)):(m=getComputedStyle(a)[vn],c[vn]=n,d=oc(a,1),c[vn]=m);for(p in br)m=s[p],g=d[p],m!==g&&u.indexOf(p)<0&&(x=ii(m),b=ii(g),_=x!==b?xs(a,p,m,b):parseFloat(m),v=parseFloat(g),t._pt=new Ei(t._pt,d,p,_,v-_,ug),t._pt.u=b||0,t._props.push(p));NM(d,s)};Mi("padding,margin,Width,Radius",function(o,t){var n="Top",a="Right",s="Bottom",u="Left",c=(t<3?[n,a,s,u]:[n+u,n+a,s+a,s+u]).map(function(d){return t<2?o+d:"border"+d+o});zd[t>1?"border"+o:o]=function(d,p,m,g,_){var v,x;if(arguments.length<4)return v=c.map(function(b){return pr(d,b,m)}),x=v.join(" "),x.split(v[0]).length===5?v[0]:x;v=(g+"").split(" "),x={},c.forEach(function(b,M){return x[b]=v[M]=v[M]||v[(M-1)/2|0]}),d.init(p,x,_)}});var R1={name:"css",register:fg,targetTest:function(t){return t.style&&t.nodeType},init:function(t,n,a,s,u){var c=this._props,d=t.style,p=a.vars.startAt,m,g,_,v,x,b,M,S,E,R,U,C,P,F,T,w,z;Kg||fg(),this.styles=this.styles||S1(t),w=this.styles.props,this.tween=a;for(M in n)if(M!=="autoRound"&&(g=n[M],!(zi[M]&&c1(M,n,a,s,t,u)))){if(x=typeof g,b=zd[M],x==="function"&&(g=g.call(a,s,t,u),x=typeof g),x==="string"&&~g.indexOf("random(")&&(g=nc(g)),b)b(this,t,M,g,a)&&(T=1);else if(M.substr(0,2)==="--")m=(getComputedStyle(t).getPropertyValue(M)+"").trim(),g+="",ps.lastIndex=0,ps.test(m)||(S=ii(m),E=ii(g),E?S!==E&&(m=xs(t,M,m,E)+E):S&&(g+=S)),this.add(d,"setProperty",m,g,s,u,0,0,M),c.push(M),w.push(M,0,d[M]);else if(x!=="undefined"){if(p&&M in p?(m=typeof p[M]=="function"?p[M].call(a,s,t,u):p[M],kn(m)&&~m.indexOf("random(")&&(m=nc(m)),ii(m+"")||m==="auto"||(m+=Vi.units[M]||ii(pr(t,M))||""),(m+"").charAt(1)==="="&&(m=pr(t,M))):m=pr(t,M),v=parseFloat(m),R=x==="string"&&g.charAt(1)==="="&&g.substr(0,2),R&&(g=g.substr(2)),_=parseFloat(g),M in Ga&&(M==="autoAlpha"&&(v===1&&pr(t,"visibility")==="hidden"&&_&&(v=0),w.push("visibility",0,d.visibility),ds(this,d,"visibility",v?"inherit":"hidden",_?"inherit":"hidden",!_)),M!=="scale"&&M!=="transform"&&(M=Ga[M],~M.indexOf(",")&&(M=M.split(",")[0]))),U=M in br,U){if(this.styles.save(M),z=g,x==="string"&&g.substring(0,6)==="var(--"){if(g=Gi(t,g.substring(4,g.indexOf(")"))),g.substring(0,5)==="calc("){var B=t.style.perspective;t.style.perspective=g,g=Gi(t,"perspective"),B?t.style.perspective=B:vs(t,"perspective")}_=parseFloat(g)}if(C||(P=t._gsap,P.renderTransform&&!n.parseTransform||oc(t,n.parseTransform),F=n.smoothOrigin!==!1&&P.smooth,C=this._pt=new Ei(this._pt,d,vn,0,1,P.renderTransform,P,0,-1),C.dep=1),M==="scale")this._pt=new Ei(this._pt,P,"scaleY",P.scaleY,(R?yl(P.scaleY,R+_):_)-P.scaleY||0,ug),this._pt.u=0,c.push("scaleY",M),M+="X";else if(M==="transformOrigin"){w.push(Ti,0,d[Ti]),g=AL(g),P.svg?dg(t,g,0,F,0,this):(E=parseFloat(g.split(" ")[2])||0,E!==P.zOrigin&&ds(this,P,"zOrigin",P.zOrigin,E),ds(this,d,M,Bd(m),Bd(g)));continue}else if(M==="svgOrigin"){dg(t,g,1,F,0,this);continue}else if(M in T1){NL(this,P,M,v,R?yl(v,R+g):g);continue}else if(M==="smoothOrigin"){ds(this,P,"smooth",P.smooth,g);continue}else if(M==="force3D"){P[M]=g;continue}else if(M==="transform"){DL(this,g,t);continue}}else M in d||(M=Ul(M)||M);if(U||(_||_===0)&&(v||v===0)&&!fL.test(g)&&M in d)S=(m+"").substr((v+"").length),_||(_=0),E=ii(g)||(M in Vi.units?Vi.units[M]:S),S!==E&&(v=xs(t,M,m,E)),this._pt=new Ei(this._pt,U?P:d,M,v,(R?yl(v,R+_):_)-v,!U&&(E==="px"||M==="zIndex")&&n.autoRound!==!1?mL:ug),this._pt.u=E||0,U&&z!==g?(this._pt.b=m,this._pt.e=z,this._pt.r=pL):S!==E&&E!=="%"&&(this._pt.b=m,this._pt.r=hL);else if(M in d)bL.call(this,t,M,m,R?R+g:g);else if(M in t)this.add(t,M,m||t[M],R?R+g:g,s,u);else if(M!=="parseTransform"){Hg(M,g);continue}U||(M in d?w.push(M,0,d[M]):typeof t[M]=="function"?w.push(M,2,t[M]()):w.push(M,1,m||t[M])),c.push(M)}}T&&m1(this)},render:function(t,n){if(n.tween._time||!Qg())for(var a=n._pt;a;)a.r(t,a.d),a=a._next;else n.styles.revert()},get:pr,aliases:Ga,getSetter:function(t,n,a){var s=Ga[n];return s&&s.indexOf(",")<0&&(n=s),n in br&&n!==Ti&&(t._gsap.x||pr(t,"x"))?a&&MM===a?n==="scale"?xL:vL:(MM=a||{})&&(n==="scale"?SL:yL):t.style&&!Fg(t.style[n])?gL:~n.indexOf("-")?_L:jg(t,n)},core:{_removeProperty:vs,_getMatrix:$g}};bi.utils.checkPrefix=Ul;bi.core.getStyleSaver=S1;(function(o,t,n,a){var s=Mi(o+","+t+","+n,function(u){br[u]=1});Mi(t,function(u){Vi.units[u]="deg",T1[u]=1}),Ga[s[13]]=o+","+t,Mi(a,function(u){var c=u.split(":");Ga[c[1]]=s[c[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Mi("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(o){Vi.units[o]="px"});bi.registerPlugin(R1);var Vu=bi.registerPlugin(R1)||bi;Vu.core.Tween;const LL=`
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,UL=`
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
`;class OL{particles=[];get activeCount(){return this.particles.length}clear(){this.particles.length=0}spawnIgnitionBurst(t,n,a){const s=n+a*.44;for(let u=0;u<16;u++){const c=-Math.PI*.5+(Math.random()-.5)*Math.PI*1.15,d=a*(1.1+Math.random()*1.6);this.particles.push({kind:"spark",x:t+(Math.random()-.5)*a*.16,y:s+(Math.random()-.5)*a*.08,vx:Math.cos(c)*d,vy:Math.sin(c)*d-a*.25,size:Math.max(1.5,a*(.022+Math.random()*.022)),life:0,maxLife:.34+Math.random()*.26,phase:Math.random()*Math.PI*2,wobble:(Math.random()-.5)*18,rotation:0,vRot:0})}}spawnEmber(t,n,a,s){const u=.18+Math.sin(Math.min(1,Math.max(0,s))*Math.PI*.85)*.42,c=t+(Math.random()-.5)*a*u*2,d=n+a*(.45-s*.92);this.particles.push({kind:"ember",x:c,y:d,vx:(Math.random()-.5)*a*.42,vy:-a*(.85+Math.random()*.95),size:Math.max(1.4,a*(.018+Math.random()*.028)),life:0,maxLife:.45+Math.random()*.45,phase:Math.random()*Math.PI*2,wobble:a*(.35+Math.random()*.45),rotation:0,vRot:0})}spawnFrostBurst(t,n,a){for(let s=0;s<14;s++){const u=Math.random()*Math.PI*2,c=a*(.38+Math.random()*.22),d=a*(.18+Math.random()*.32);this.particles.push({kind:"frost",x:t+Math.cos(u)*c,y:n+Math.sin(u)*c*.92,vx:Math.cos(u)*d,vy:Math.sin(u)*d+a*.14,size:Math.max(2.2,a*(.032+Math.random()*.034)),life:0,maxLife:.55+Math.random()*.42,phase:Math.random()*Math.PI*2,wobble:0,rotation:Math.random()*Math.PI,vRot:(Math.random()-.5)*2.2})}}spawnMeltDrop(t,n,a){const s=(Math.random()-.5)*a*.34,u=Math.abs(s)*.45;this.particles.push({kind:"drop",x:t+s,y:n+a*.44-u,vx:s*.12,vy:a*(.28+Math.random()*.25),size:Math.max(3,a*(.052+Math.random()*.032)),life:0,maxLife:.48+Math.random()*.26,phase:0,wobble:0,rotation:0,vRot:0})}update(t,n){for(let a=this.particles.length-1;a>=0;a--){const s=this.particles[a];if(s!==void 0){if(s.life+=t,s.life>=s.maxLife){this.particles.splice(a,1);continue}s.kind==="spark"?(s.vx*=Math.pow(.18,t),s.vy*=Math.pow(.28,t),s.vy-=n*.45*t,s.x+=s.vx*t,s.y+=s.vy*t):s.kind==="ember"?(s.phase+=t*7.5,s.x+=(s.vx+Math.sin(s.phase)*s.wobble)*t,s.y+=s.vy*t,s.vy*=Math.pow(.62,t)):s.kind==="frost"?(s.vx*=Math.pow(.24,t),s.vy+=n*.22*t,s.x+=s.vx*t,s.y+=s.vy*t,s.rotation+=s.vRot*t):s.kind==="drop"&&(s.vy+=n*4.4*t,s.x+=s.vx*t,s.y+=s.vy*t)}}}render(t,n,a){if(t.clearRect(0,0,n,a),this.particles.length!==0)for(const s of this.particles){const u=s.life/s.maxLife,c=Math.min(1,u/.14),d=1-Math.pow(u,1.7),p=Math.max(0,Math.min(1,c*d));if(t.save(),s.kind==="spark"||s.kind==="ember"){t.globalCompositeOperation="lighter";const m=s.size*(1-u*.45),g=t.createRadialGradient(s.x,s.y,0,s.x,s.y,m*2.6);s.kind==="spark"?(g.addColorStop(0,`rgba(255, 252, 232, ${p})`),g.addColorStop(.38,`rgba(255, 200, 62, ${p*.88})`),g.addColorStop(1,"rgba(255, 92, 0, 0)")):(g.addColorStop(0,`rgba(255, 240, 175, ${p})`),g.addColorStop(.42,`rgba(255, 132, 28, ${p*.8})`),g.addColorStop(1,"rgba(255, 45, 10, 0)")),t.fillStyle=g,t.beginPath(),t.arc(s.x,s.y,m*2.6,0,Math.PI*2),t.fill()}else if(s.kind==="frost"){const m=s.size*(.55+Math.sin(u*Math.PI)*.65);t.translate(s.x,s.y),t.rotate(s.rotation),t.fillStyle=`rgba(224, 244, 255, ${p*.95})`,t.shadowColor=`rgba(56, 189, 248, ${p*.85})`,t.shadowBlur=m*1.4,t.beginPath();for(let g=0;g<4;g++){const _=g*Math.PI/2,v=_+Math.PI/4,x=Math.cos(_)*m,b=Math.sin(_)*m,M=Math.cos(v)*m*.26,S=Math.sin(v)*m*.26;g===0?t.moveTo(x,b):t.lineTo(x,b),t.lineTo(M,S)}t.closePath(),t.fill()}else if(s.kind==="drop"){const m=1+Math.min(.85,u*1.1),g=s.size*(1-u*.22);t.translate(s.x,s.y),t.beginPath(),t.moveTo(0,-g*1.55*m),t.bezierCurveTo(g*.95,-g*.2,g*1.05,g*.75,0,g*1.05),t.bezierCurveTo(-g*1.05,g*.75,-g*.95,-g*.2,0,-g*1.55*m),t.closePath();const _=t.createRadialGradient(-g*.25,g*.15,g*.1,0,0,g*1.4);_.addColorStop(0,`rgba(245, 252, 255, ${p*.92})`),_.addColorStop(.55,`rgba(125, 211, 252, ${p*.72})`),_.addColorStop(1,`rgba(14, 165, 233, ${p*.38})`),t.fillStyle=_,t.fill(),t.strokeStyle=`rgba(255, 255, 255, ${p*.55})`,t.lineWidth=Math.max(.75,g*.16),t.stroke()}t.restore()}}}const C1=12,ms=new Set,hg=new Map;function w1(o,t){return ms.has(o)?!0:ms.size<C1?(ms.add(o),!0):(t!==void 0&&hg.set(o,t),!1)}function N1(o){ms.delete(o);for(const[t,n]of hg){if(ms.size>=C1)return;ms.add(t),hg.delete(t),n();return}}function PL(o){if(ms.has(o))return;const t=ms.values().next();!t.done&&t.value!==void 0&&N1(t.value),w1(o)}const IL=2.4;function Fi(o,t,n){const a=o.uniforms[t];a!==void 0&&(a.value=n)}function fd(o,t){const n=new Be;try{n.set(o)}catch{n.set(t)}return new pt(n.r,n.g,n.b)}const FL=({liked:o,defaultLiked:t=!1,onChange:n,onPhaseChange:a,size:s=64,borderColor:u="#9CA3AF",likedColor:c="#E11D48",timeScale:d=1,reducedMotion:p,disabled:m=!1,ariaLabel:g,className:_=""})=>{const v=o!==void 0,[x,b]=bt.useState(t),M=v?o:x,[S,E]=bt.useState(!0),[R,U]=bt.useState(!1),C=bt.useMemo(()=>`heart-${Math.random().toString(36).slice(2,10)}`,[]),[P,F]=bt.useState(!1),T=p??R,w=bt.useRef(null),z=bt.useRef(null),B=bt.useRef(null),q=bt.useRef(null),Q=bt.useRef(null),at=bt.useRef(null),G=bt.useRef(null),$=bt.useRef(new OL),V=bt.useRef(null),k=bt.useRef(null),st=bt.useRef(0),nt=bt.useRef(0),ut=bt.useRef(!1),yt=bt.useRef(!1),Ht=bt.useRef(M),te=bt.useRef(0),L=bt.useRef(0),J=bt.useRef(d),Mt=bt.useRef(a),At=bt.useRef({hover:0,redFill:M?1:0,sparkFlash:0,shockwave:0,fireRise:M?1.45:-.25,fireTail:M?1.65:-.35,fireIntensity:0,iceFlash:0,iceProgress:0,iceOpacity:0,meltFront:1.35,meltActive:0});bt.useEffect(()=>{J.current=Math.max(.1,d),V.current&&V.current.timeScale(J.current)},[d]),bt.useEffect(()=>{Mt.current=a},[a]),bt.useEffect(()=>{if(typeof window>"u"||!window.matchMedia)return;const Nt=window.matchMedia("(prefers-reduced-motion: reduce)");U(Nt.matches);const Yt=ue=>U(ue.matches);return Nt.addEventListener("change",Yt),()=>Nt.removeEventListener("change",Yt)},[]);const St=bt.useMemo(()=>Math.round(s*IL),[s]),Dt=bt.useCallback(Nt=>{Mt.current?.(Nt)},[]),Zt=bt.useCallback(Nt=>{const Yt=q.current,ue=Q.current,Ee=at.current,le=G.current,j=B.current,se=At.current;if(!Yt||!ue||!Ee||!le)return;const Te=Nt*J.current;if(nt.current+=Te,Fi(le,"uTime",nt.current),Fi(le,"uHover",se.hover),Fi(le,"uRedFill",se.redFill),Fi(le,"uSparkFlash",se.sparkFlash),Fi(le,"uShockwave",se.shockwave),Fi(le,"uFireRise",se.fireRise),Fi(le,"uFireTail",se.fireTail),Fi(le,"uFireIntensity",se.fireIntensity),Fi(le,"uIceFlash",se.iceFlash),Fi(le,"uIceProgress",se.iceProgress),Fi(le,"uIceOpacity",se.iceOpacity),Fi(le,"uMeltFront",se.meltFront),Fi(le,"uMeltActive",se.meltActive),Yt.render(ue,Ee),j){const be=j.getContext("2d");if(be){const Lt=Math.min(window.devicePixelRatio||1,2),Le=j.width/Lt*.5,ie=j.height/Lt*.5;if(se.fireIntensity>.18&&se.fireRise>-.05&&se.fireTail<1.25)for(te.current+=Te*34*se.fireIntensity;te.current>=1;){te.current-=1;const ht=Math.max(0,se.fireTail),O=Math.min(1.05,Math.max(ht+.05,se.fireRise)),A=ht+Math.random()*(O-ht);$.current.spawnEmber(Le,ie,s,A)}else te.current=0;if(se.meltActive>.3&&se.meltFront<.85&&se.meltFront>-.1)for(L.current+=Te*12.5*se.meltActive;L.current>=1;)L.current-=1,$.current.spawnMeltDrop(Le,ie,s);else L.current=0;$.current.update(Te,s),be.save(),be.setTransform(Lt,0,0,Lt,0,0),$.current.render(be,St,St),be.restore()}}},[s,St]),Rt=bt.useCallback(()=>{if(k.current!==null)return;st.current=performance.now();const Nt=Yt=>{const ue=Math.min((Yt-st.current)/1e3,.05);st.current=Yt,Zt(ue),ut.current||$.current.activeCount>0||At.current.fireIntensity>.002||At.current.iceOpacity>.002||At.current.meltActive>.002||At.current.shockwave>.002?k.current=requestAnimationFrame(Nt):k.current=null};k.current=requestAnimationFrame(Nt)},[Zt]);bt.useEffect(()=>{if(T)return;let Nt=!1;const Yt=w1(C,()=>{Nt||F(!0)});return F(Yt),()=>{Nt=!0,N1(C)}},[C,T]),bt.useEffect(()=>{if(T||!P)return;const Nt=z.current,Yt=B.current;if(!Nt)return;let ue;try{ue=new LE({canvas:Nt,alpha:!0,antialias:!0,premultipliedAlpha:!1,powerPreference:"high-performance"})}catch{E(!1);return}const Ee=Math.min(window.devicePixelRatio||1,2);ue.setPixelRatio(Ee),ue.setSize(St,St,!1),ue.setClearColor(0,0),Yt&&(Yt.width=Math.round(St*Ee),Yt.height=Math.round(St*Ee),Yt.style.width=`${St}px`,Yt.style.height=`${St}px`);const le=new fE,j=new SE(-1,1,1,-1,0,1),se=At.current,Te=new Er({vertexShader:LL,fragmentShader:UL,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uTime:{value:nt.current},uResolution:{value:St*Ee},uBorderColor:{value:fd(u,"#9CA3AF")},uLikedColor:{value:fd(c,"#E11D48")},uHover:{value:se.hover},uRedFill:{value:se.redFill},uSparkFlash:{value:se.sparkFlash},uShockwave:{value:se.shockwave},uFireRise:{value:se.fireRise},uFireTail:{value:se.fireTail},uFireIntensity:{value:se.fireIntensity},uIceFlash:{value:se.iceFlash},uIceProgress:{value:se.iceProgress},uIceOpacity:{value:se.iceOpacity},uMeltFront:{value:se.meltFront},uMeltActive:{value:se.meltActive}}}),be=new Pl(2,2),Lt=new Mr(be,Te);return le.add(Lt),q.current=ue,Q.current=le,at.current=j,G.current=Te,E(!0),Zt(0),()=>{k.current!==null&&(cancelAnimationFrame(k.current),k.current=null),V.current?.kill(),V.current=null,be.dispose(),Te.dispose(),ue.dispose(),ue.forceContextLoss(),q.current=null,Q.current=null,at.current=null,G.current=null}},[T,St,Zt]),bt.useEffect(()=>{const Nt=G.current;if(!Nt)return;const Yt=Nt.uniforms.uBorderColor,ue=Nt.uniforms.uLikedColor;Yt!==void 0&&(Yt.value=fd(u,"#9CA3AF")),ue!==void 0&&(ue.value=fd(c,"#E11D48")),Zt(0)},[u,c,Zt]);const Vt=bt.useCallback(()=>{const Nt=At.current,Yt=w.current,ue=B.current;V.current?.kill(),ut.current=!0;const Ee=Nt.iceOpacity>.05;if(ue){const j=Math.min(window.devicePixelRatio||1,2);$.current.spawnIgnitionBurst(ue.width/j*.5,ue.height/j*.5,s)}const le=Vu.timeline({onComplete:()=>{ut.current=!1,Dt("idle-liked")}});le.timeScale(J.current),V.current=le,Dt("igniting"),Nt.fireRise=-.22,Nt.fireTail=-.35,Nt.meltFront=1.35,Nt.meltActive=0,Nt.shockwave=0,Nt.sparkFlash=0,Ee?le.to(Nt,{iceOpacity:0,iceProgress:0,iceFlash:0,duration:.14,ease:"power2.out"},0):(Nt.iceOpacity=0,Nt.iceProgress=0,Nt.iceFlash=0),Yt&&(le.killTweensOf(Yt),le.fromTo(Yt,{scale:.85,x:0,rotation:0},{scale:1.15,rotation:-3.5,duration:.16,ease:"back.out(2.6)"},0).to(Yt,{scale:1.03,rotation:1.2,duration:.24,ease:"power2.out"},.16).to(Yt,{scale:1,rotation:0,duration:.32,ease:"power3.out"},.4)),le.to(Nt,{sparkFlash:1,duration:.08,ease:"power2.out"},0).to(Nt,{sparkFlash:0,duration:.26,ease:"power2.in"},.08).to(Nt,{shockwave:1,duration:.44,ease:"expo.out"},.02).set(Nt,{shockwave:0},.48),le.to(Nt,{fireIntensity:1,duration:.16,ease:"power2.out"},.04).call(()=>Dt("burning"),void 0,.14).to(Nt,{fireRise:1.46,duration:.62,ease:"power2.inOut"},.06).to(Nt,{redFill:1,duration:.22,ease:"power2.out"},.14),le.call(()=>Dt("extinguishing"),void 0,.72).to(Nt,{fireTail:1.65,duration:.56,ease:"power2.out"},.64).to(Nt,{fireIntensity:0,duration:.42,ease:"power2.in"},.84),Yt&&le.to(Yt,{scale:1.055,duration:.12,ease:"power2.out"},1.06).to(Yt,{scale:1,duration:.24,ease:"power3.out"},1.18),Rt()},[Dt,s,Rt]),ge=bt.useCallback(()=>{const Nt=At.current,Yt=w.current,ue=B.current;V.current?.kill(),ut.current=!0;const Ee=Vu.timeline({onComplete:()=>{Nt.redFill=0,Nt.iceOpacity=0,Nt.iceProgress=0,Nt.meltActive=0,Nt.meltFront=1.35,ut.current=!1,Dt("idle-unliked")}});Ee.timeScale(J.current),V.current=Ee,Dt("freezing"),Nt.fireIntensity>.05?Ee.to(Nt,{fireIntensity:0,sparkFlash:0,shockwave:0,duration:.14,ease:"power2.out"},0):(Nt.fireIntensity=0,Nt.sparkFlash=0,Nt.shockwave=0),Nt.redFill=Math.max(Nt.redFill,.85),Nt.iceProgress=0,Nt.iceOpacity=0,Nt.iceFlash=0,Nt.meltFront=1.35,Nt.meltActive=0,Yt&&(Ee.killTweensOf(Yt),Ee.to(Yt,{scale:.93,rotation:0,duration:.1,ease:"power3.out"},0).to(Yt,{x:-2.6,duration:.04,ease:"power1.inOut"},.07).to(Yt,{x:2.4,duration:.045,ease:"power1.inOut"},.11).to(Yt,{x:-1.4,duration:.045,ease:"power1.inOut"},.155).to(Yt,{x:.6,duration:.04,ease:"power1.inOut"},.2).to(Yt,{x:0,scale:1,duration:.16,ease:"power2.out"},.24)),Ee.to(Nt,{iceFlash:.95,duration:.09,ease:"power2.out"},0).to(Nt,{iceFlash:0,duration:.28,ease:"power2.out"},.09).call(()=>{if(ue){const le=Math.min(window.devicePixelRatio||1,2);$.current.spawnFrostBurst(ue.width/le*.5,ue.height/le*.5,s)}},void 0,.1),Ee.to(Nt,{iceOpacity:1,duration:.16,ease:"power2.out"},.03).to(Nt,{iceProgress:1,duration:.44,ease:"power2.out"},.04).call(()=>Dt("frozen"),void 0,.48),Ee.call(()=>Dt("melting"),void 0,.62).to(Nt,{meltActive:1,duration:.14,ease:"power2.out"},.6).to(Nt,{meltFront:-.28,duration:.66,ease:"power2.inOut"},.62).to(Nt,{meltActive:0,duration:.18,ease:"power2.out"},1.16).to(Nt,{iceOpacity:0,redFill:0,duration:.12,ease:"none"},1.24),Yt&&Ee.to(Yt,{y:1.5,scale:.985,duration:.34,ease:"power1.inOut"},.72).to(Yt,{y:0,scale:1,duration:.26,ease:"power3.out"},1.06),Rt()},[Dt,s,Rt]);bt.useEffect(()=>{if(Ht.current!==M){if(Ht.current=M,T||!S){Dt(M?"idle-liked":"idle-unliked");return}M?Vt():ge()}},[M,T,S,Vt,ge,Dt]);const me=bt.useCallback(Nt=>{m||Nt.pointerType!=="mouse"||T||!S||(yt.current=!0,Vu.to(At.current,{hover:1,duration:.18,ease:"power2.out",onUpdate:()=>Zt(0)}))},[m,T,S,Zt]),Ze=bt.useCallback(()=>{yt.current&&(yt.current=!1,Vu.to(At.current,{hover:0,duration:.2,ease:"power2.out",onUpdate:()=>Zt(0)}))},[Zt]),Pe=bt.useCallback(()=>{if(m)return;!T&&!P&&(PL(C),F(!0));const Nt=!M;v||b(Nt),n?.(Nt)},[m,v,M,n,T,P,C]),we=g??(M?"Remover curtida":"Curtir"),re=T||!S||!P;return I.jsx("button",{type:"button",className:`elemental-heart-button ${_}`.trim(),style:{width:s,height:s},"aria-pressed":M,"aria-label":we,disabled:m,onClick:Pe,onPointerEnter:me,onPointerLeave:Ze,children:I.jsx("span",{className:"elemental-heart-hover-shell","aria-hidden":"true",children:I.jsx("span",{ref:w,className:"elemental-heart-stage",children:re?I.jsx("svg",{viewBox:"0 0 32 30",className:"elemental-heart-fallback-svg",fill:"none",children:I.jsx("path",{className:"elemental-heart-fallback-path",d:"M16 27.6C15.5 27.6 15.1 27.4 14.7 27.1C9.5 22.8 3.2 17.5 3.2 10.6C3.2 6.1 6.7 2.8 10.9 2.8C13.2 2.8 15 3.9 16 5.4C17 3.9 18.8 2.8 21.1 2.8C25.3 2.8 28.8 6.1 28.8 10.6C28.8 17.5 22.5 22.8 17.3 27.1C16.9 27.4 16.5 27.6 16 27.6Z",fill:M?c:"transparent",stroke:M?c:u,strokeWidth:"2.1",strokeLinejoin:"round"})}):I.jsxs(I.Fragment,{children:[I.jsx("canvas",{ref:z,className:"elemental-heart-canvas",style:{width:St,height:St}}),I.jsx("canvas",{ref:B,className:"elemental-heart-particles",style:{width:St,height:St}})]})})})})},DM={count:0,mine:!1};function LM(o){if(typeof o!="object"||o===null)return!1;const t=o;return typeof t.count=="number"&&typeof t.mine=="boolean"}function zL(o){const t=!o.mine;return{count:Math.max(0,o.count+(t?1:-1)),mine:t}}function BL(o,t){const[n,a]=bt.useState(DM),[s,u]=bt.useState(!1),[c,d]=bt.useState(null),p=bt.useRef(!0),m=bt.useRef(!1);bt.useEffect(()=>(p.current=!0,()=>{p.current=!1}),[]),bt.useEffect(()=>{const _=new AbortController;return a(DM),d(null),xa.community(o,t,Js(),_.signal).then(v=>{if(!p.current||_.signal.aborted||!v.ok)return;const x=v.value;if(typeof x!="object"||x===null)return;const b=x.hearts;LM(b)&&a(b)}),()=>_.abort()},[o,t]);const g=bt.useCallback(()=>{if(m.current)return;m.current=!0,u(!0),d(null);const _=n,v=zL(_);a(v),xa.setHeart({scope:o,target:t,on:v.mine,visitorId:Js()}).then(x=>{if(p.current){if(x.ok){const b=x.value,M=typeof b=="object"&&b!==null?b.hearts:void 0;if(LM(M)){a(M);return}}if(!x.ok){a(_),d(x.error.message);return}d("nao foi possivel confirmar a curtida")}}).finally(()=>{m.current=!1,p.current&&u(!1)})},[n,o,t]);return{hearts:n,pending:s,error:c,toggle:g}}function lc({scope:o,target:t,label:n,size:a=44,hideCount:s=!1,className:u}){const{hearts:c,toggle:d,error:p}=BL(o,t),m=c.mine?"Remover curtida de":"Curtir",g=c.count===1?"1 curtida":`${c.count} curtidas`;return I.jsxs("span",{className:`heart-like${u===void 0?"":` ${u}`}`,"data-heart-scope":o,"data-heart-target":t,children:[I.jsx(FL,{liked:c.mine,onChange:d,size:a,ariaLabel:`${m} ${n} (${g})`,className:"heart-like__button"}),s?null:I.jsx("span",{className:"heart-like__count","aria-hidden":"true",children:c.count}),p===null?null:I.jsx("span",{className:"heart-like__error",role:"status",children:"não foi possível curtir agora"})]})}const Ed=4.25,UM=Ed*9/16,hl=170;function HL({covers:o,refs:t,onOpen:n}){const a=t.container.current,s=t.canvas.current;if(a===null||s===null||o.length===0)return()=>{};const u=a,c=o.map(ht=>({...ht})),d=c.length,p=[];let m=!1,g=0,_;try{_=new LE({canvas:s,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return u.classList.add("carousel--fallback"),()=>u.classList.remove("carousel--fallback")}_.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),_.outputColorSpace=gi,_.toneMapping=yg,_.toneMappingExposure=1.05;const v=new fE;v.fog=new Dg(460551,.075);const x=new va(40,1,.1,100);x.position.set(0,.15,6.2);const b=new pt(-1.25,0,0),M=new Be(16777215),S=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,E=`
uniform sampler2D uMap;
uniform vec2  uLight;
uniform float uRadius;
uniform float uDark;
uniform float uFocus;
uniform float uOpacity;
uniform float uAmbient;
uniform vec3  uRim;
varying vec2 vUv;
void main() {
  vec4 t = texture2D(uMap, vUv);
  vec2 d = (vUv - uLight) * vec2(1.12, 1.0);
  float len = length(d);
  float core = 1.0 - smoothstep(uRadius * 0.05, uRadius * 0.60, len);
  float halo = 1.0 - smoothstep(uRadius * 0.20, uRadius * 1.35, len);
  float key = smoothstep(0.62, 0.02, vUv.x) * 0.16;
  float rim = smoothstep(0.58, 1.0, vUv.x);
  float lit = clamp(uAmbient + halo * 0.46 + core * 0.46 + key, 0.0, 1.0);
  vec3 col = t.rgb * mix(uDark, 1.0, lit * uFocus);
  col *= mix(vec3(1.0), uRim, rim * 0.22 * uFocus);
  float vig = 1.0 - smoothstep(0.46, 1.05, length((vUv - 0.5) * vec2(1.22, 1.0)));
  col *= mix(0.78, 1.0, vig);
  gl_FragColor = vec4(col, t.a * uOpacity);
}`,R=document.createElement("canvas");R.width=R.height=64;const U=R.getContext("2d");if(U!==null){const ht=U.createRadialGradient(32,32,0,32,32,32);ht.addColorStop(0,"rgba(255,255,255,1)"),ht.addColorStop(.22,"rgba(224,224,224,0.85)"),ht.addColorStop(1,"rgba(150,150,150,0)"),U.fillStyle=ht,U.fillRect(0,0,64,64)}const C=new rC(R);C.colorSpace=gi;const P=new Float32Array(hl*3),F=[];for(let ht=0;ht<hl;ht++)P[ht*3]=(Math.random()-.5)*26,P[ht*3+1]=Math.random()*11-2,P[ht*3+2]=-Math.random()*12+2,F.push(Math.random()<.16?14211288:16777215);const T=new Ar;T.setAttribute("position",new Sr(P,3));const w=new Float32Array(hl*3),z=new Be;for(let ht=0;ht<hl;ht++)z.set(F[ht]??16777215),w[ht*3]=z.r,w[ht*3+1]=z.g,w[ht*3+2]=z.b;T.setAttribute("color",new Sr(w,3));const B=new pE({map:C,size:.34,sizeAttenuation:!0,transparent:!0,opacity:.85,depthWrite:!1,blending:c0,vertexColors:!0}),q=new aC(T,B);v.add(q);const Q=new gl;Q.position.y=.72,v.add(Q);const at=new Pl(Ed,UM),G=new gC,$=[];let V=0,k=0,st=!1,nt=0,ut=0,yt=!1,Ht=0,te=-1;const L=ht=>(ht%d+d)%d;function J(){for(const ht of $){let O=ht.index-V;O>d/2&&(O-=d),O<-d/2&&(O+=d);const A=Math.abs(O),Z=Math.sign(O)||1,gt=Z*A*2.75,Ct=-A*1.62,Pt=Z*Math.min(A,3)*.52,dt=1-Math.min(A,4)*.052;ht.holder.position.set(gt,-A*.06,Ct),ht.holder.rotation.y=Pt,ht.holder.rotation.x=Math.min(A,3)*.015,ht.holder.scale.setScalar(dt);const _t=ht.material.uniforms,Ot=_t.uFocus,X=_t.uOpacity,vt=_t.uLight;Ot!==void 0&&(Ot.value=Math.max(.24,1-A*.42)),X!==void 0&&(X.value=Math.max(.16,1-A*.17)),vt!==void 0&&(vt.value.x=Math.max(-.7,Math.min(1.7,(b.x-ht.holder.position.x)/Ed+.5)))}}function Mt(){const ht=u.clientWidth,O=u.clientHeight;if(ht===0||O===0)return;_.setSize(ht,O,!1),x.aspect=ht/O;const A=x.fov*Math.PI/180,Z=2*Math.tan(A/2),xt=UM*1.85/Z,Ct=Ed*(x.aspect<1?1.5:2.7)/(Z*x.aspect);x.position.z=Math.max(3.4,Math.min(22,Math.max(xt,Ct))),x.updateProjectionMatrix()}const At=new ResizeObserver(Mt);At.observe(u),p.push(()=>At.disconnect());const St=t.title.current,Dt=t.cta.current,Zt=t.dots.current,Rt=t.index.current,Vt=ht=>{const O=document.documentElement.lang.startsWith("en");return ht>=1e6?(ht/1e6).toFixed(1).replace(".0","").replace(".",O?".":",")+(O?"M":" mi"):ht>=1e3?(ht/1e3).toFixed(1).replace(".0","").replace(".",O?".":",")+(O?"K":" mil"):String(ht)};function ge(){const ht=L(Math.round(V));if(ht===te)return;te=ht;const O=c[ht];if(O===void 0)return;const A=document.documentElement.lang.startsWith("en");St!==null&&(St.textContent=O.title),t.stats.current!==null&&(t.stats.current.textContent=`${Vt(O.views)} ${A?"views":"visualizações"} · ${O.reactions} ${A?"reactions":"reações"}`),Dt!==null&&(Dt.textContent=`${A?"See all ":"Ver as "}${O.reactions}${A?" reactions":" reações"} →`),Rt!==null&&(Rt.textContent=`${String(ht+1).padStart(2,"0")} / ${String(d).padStart(2,"0")}`),Zt!==null&&Array.from(Zt.children).forEach((Z,xt)=>Z.classList.toggle("is-active",xt===ht)),u.dataset.currentKey=O.key,Dt!==null&&(Dt.dataset.currentKey=O.key)}const me=ht=>{if(!u.contains(ht.target)&&ht.target!==document.body)return;ht.preventDefault();const O=performance.now();if(O-Ht<260)return;Ht=O;const A=Math.abs(ht.deltaX)>Math.abs(ht.deltaY)?ht.deltaX:ht.deltaY;Math.abs(A)<8||(k=L(k+(A>0?1:-1)))};window.addEventListener("wheel",me,{passive:!1}),p.push(()=>window.removeEventListener("wheel",me));const Ze=ht=>{ht.target.closest("button, a")===null&&(st=!0,yt=!1,nt=ht.clientX,ut=V,u.setPointerCapture?.(ht.pointerId),u.classList.add("is-dragging"))},Pe=ht=>{if(!st)return;const O=ht.clientX-nt;Math.abs(O)>8&&(yt=!0);const A=u.clientWidth||1;V=ut-O/(A*.42)},we=new vC,re=new Ye,Nt=ht=>{const O=s.getBoundingClientRect();re.x=(ht.clientX-O.left)/O.width*2-1,re.y=-((ht.clientY-O.top)/O.height)*2+1,we.setFromCamera(re,x);const Z=we.intersectObjects($.map(Ct=>Ct.mesh),!1)[0];if(Z===void 0)return;const xt=$.find(Ct=>Ct.mesh===Z.object);if(xt===void 0)return;const gt=L(Math.round(V));if(xt.index===gt){const Ct=c[xt.index];Ct!==void 0&&n(Ct)}else k=xt.index},Yt=ht=>{st&&(st=!1,u.classList.remove("is-dragging"),u.releasePointerCapture?.(ht.pointerId),yt?k=Math.round(V):Nt(ht))};u.addEventListener("pointerdown",Ze),u.addEventListener("pointermove",Pe),u.addEventListener("pointerup",Yt),u.addEventListener("pointercancel",Yt),p.push(()=>{u.removeEventListener("pointerdown",Ze),u.removeEventListener("pointermove",Pe),u.removeEventListener("pointerup",Yt),u.removeEventListener("pointercancel",Yt)});const ue=ht=>{const O=ht.target;O!==null&&(O.tagName==="INPUT"||O.tagName==="TEXTAREA")||(ht.key==="ArrowRight"&&(k=L(k+1),ht.preventDefault()),ht.key==="ArrowLeft"&&(k=L(k-1),ht.preventDefault()))};window.addEventListener("keydown",ue),p.push(()=>window.removeEventListener("keydown",ue));const Ee=()=>{te=-1,ge()};document.addEventListener("langchange",Ee),p.push(()=>document.removeEventListener("langchange",Ee));const le=()=>{k=L(k-1)},j=()=>{k=L(k+1)},se=ht=>{const O=ht.target.closest(".carousel__dot");if(O===null)return;const A=Number(O.dataset.i??"0");k=L(A)};t.prev.current?.addEventListener("click",le),t.next.current?.addEventListener("click",j),Zt?.addEventListener("click",se),p.push(()=>{t.prev.current?.removeEventListener("click",le),t.next.current?.removeEventListener("click",j),Zt?.removeEventListener("click",se)});const Te={thrash:{rim:15132394,embers:[13158608,8158342]},goth:{rim:16777215,embers:[16777215,14211288]},cyberpunk:{rim:2289919,embers:[16723349,2289919]}},be=ht=>{const O=Te[ht]??{rim:15132394,embers:[13158608,8158342]};M.set(O.rim);for(let A=0;A<hl;A++){const Z=O.embers[A%O.embers.length]??16777215;z.set(Z),w[A*3]=z.r,w[A*3+1]=z.g,w[A*3+2]=z.b}T.attributes.color.needsUpdate=!0},Lt=ht=>{const O=ht.detail;be(O?.theme??"thrash")};document.addEventListener("themechange",Lt),p.push(()=>document.removeEventListener("themechange",Lt)),be(document.documentElement.getAttribute("data-theme")??"thrash");const Le=new xC;function ie(){if(m)return;const ht=Math.min(Le.getDelta(),.05);if(!st){const xt=k-V;V+=xt*Math.min(1,ht*7.5),Math.abs(xt)<5e-4&&(V=k)}J();const O=$[L(Math.round(V))],A=Le.elapsedTime;if(O!==void 0){const xt=O.holder.position.x-1.25+Math.sin(A*.33)*.22;b.x+=(xt-b.x)*Math.min(1,ht*2.6);const gt=1+.06*Math.sin(A*7.3)*Math.sin(A*3.1);for(const Pt of $){const dt=Pt.material.uniforms.uRadius;dt!==void 0&&(dt.value=1.7*gt)}const Ct=1+.035*(.5+.5*Math.sin(A*.62));O.holder.scale.multiplyScalar(Ct)}const Z=T.attributes.position.array;for(let xt=0;xt<hl;xt++)Z[xt*3+1]=(Z[xt*3+1]??0)+ht*(.12+xt%7*.012),Z[xt*3]=(Z[xt*3]??0)+Math.sin(Le.elapsedTime*.4+xt)*ht*.035,(Z[xt*3+1]??0)>9&&(Z[xt*3+1]=-2);T.attributes.position.needsUpdate=!0,Q.rotation.y=Math.sin(Le.elapsedTime*.25)*.035,_.render(v,x),ge(),g=requestAnimationFrame(ie)}return Promise.all(c.map((ht,O)=>new Promise(A=>{G.load(ht.texture,Z=>{Z.colorSpace=gr,Z.anisotropy=_.capabilities.getMaxAnisotropy();const xt=new Er({vertexShader:S,fragmentShader:E,uniforms:{uMap:{value:Z},uLight:{value:new Ye(.2,.5)},uRadius:{value:1.7},uDark:{value:.16},uAmbient:{value:.16},uFocus:{value:0},uOpacity:{value:0},uRim:{value:M}},transparent:!0}),gt=new Mr(at,xt),Ct=new gl;Ct.add(gt),Q.add(Ct),$.push({holder:Ct,mesh:gt,material:xt,cover:ht,index:O}),A()},void 0,()=>A())}))).then(()=>{if(!m){if($.length===0){u.classList.add("carousel--fallback");return}Mt(),ge(),u.classList.add("is-ready"),ie()}}),()=>{m=!0,cancelAnimationFrame(g);for(const ht of p)ht();for(const ht of $){ht.mesh.material.dispose();const O=ht.mesh.material.uniforms.uMap;O!==void 0&&O.value?.dispose()}at.dispose(),T.dispose(),B.dispose(),C.dispose(),_.dispose(),u.classList.remove("is-ready","is-dragging")}}function GL({covers:o}){const{navigate:t}=cc(),n=bt.useRef(null),a=bt.useRef(null),s=bt.useRef(null),u=bt.useRef(null),c=bt.useRef(null),d=bt.useRef(null),p=bt.useRef(null),m=bt.useRef(null),g=bt.useRef(null),_=bt.useCallback(v=>{t(`/covers/${v.key}/`)},[t]);return bt.useEffect(()=>HL({covers:o,refs:{container:n,canvas:a,title:s,stats:u,cta:c,index:d,dots:p,prev:m,next:g},onOpen:_}),[o,_]),I.jsxs("section",{className:"carousel",id:"carousel",ref:n,children:[I.jsx("canvas",{id:"carousel-canvas",ref:a}),I.jsx("div",{className:"carousel__scrim","aria-hidden":"true"}),I.jsxs("div",{className:"candle candle--scene","aria-hidden":"true",children:[I.jsx("span",{className:"candle__glow"}),I.jsx("span",{className:"candle__stick"}),I.jsx("span",{className:"candle__flame"})]}),I.jsx("button",{className:"carousel__arrow carousel__arrow--prev",type:"button","aria-label":"Anterior",ref:m,children:I.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.6",children:I.jsx("path",{d:"M15 5l-7 7 7 7"})})}),I.jsx("button",{className:"carousel__arrow carousel__arrow--next",type:"button","aria-label":"Próximo",ref:g,children:I.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.6",children:I.jsx("path",{d:"M9 5l7 7-7 7"})})}),I.jsxs("div",{className:"carousel__meta",children:[I.jsxs("span",{className:"carousel__index",id:"carousel-index",ref:d,children:["01 / ",String(o.length).padStart(2,"0")]}),I.jsx("h2",{className:"carousel__title",id:"carousel-title",ref:s}),I.jsx("p",{className:"carousel__stats",id:"carousel-stats",ref:u}),I.jsx("a",{className:"carousel__cta",id:"carousel-cta",href:"/covers/",ref:c,children:"Ver as reações →"})]}),I.jsx("div",{className:"carousel__dots",id:"carousel-dots",ref:p,children:o.map((v,x)=>I.jsx("button",{type:"button",className:x===0?"carousel__dot is-active":"carousel__dot","data-i":x,"aria-label":v.title},v.key))}),I.jsx("p",{className:"carousel__hint",children:"Role o mouse ou deslize para o lado"}),I.jsx("script",{type:"application/json",id:"covers-data",suppressHydrationWarning:!0,children:JSON.stringify(o)})]})}function VL(o){let t=o;const n=new Set,a=s=>{for(const u of[...n])u()};return{get:()=>t,set(s){Object.is(s,t)||(t=s,a())},update(s){this.set(s(t))},subscribe(s,u){let c=s(t);const d=()=>{const p=s(t);if(Object.is(p,c))return;const m=c;c=p,u(p,m)};return n.add(d),()=>{n.delete(d)}}}}const kL={hearts:{},ratings:{},pending:{}};function XL(){return VL(kL)}function D1(o,t){return o.hearts[t]??{count:0,mine:!1}}function L1(o,t){return o.ratings[t]??{avg:0,count:0,mine:0}}function qL(o,t){const n=o.mine,a=n>0?Math.max(1,o.count):o.count+1,s=(o.avg||0)*o.count,u=n>0?s-n+t:s+t;return{avg:Math.round(u/a*100)/100,count:a,mine:t}}function WL(o){const t=!o.mine;return{count:Math.max(0,o.count+(t?1:-1)),mine:t}}class YL{store;constructor(t=XL()){this.store=t}get state(){return this.store.get()}subscribe(t){return this.store.subscribe(n=>n,t)}async hydrate(t,n){if(t.length===0)return;const a=await xa.gallery(t,n);a.ok&&this.store.update(s=>({...s,hearts:{...s.hearts,...a.value.hearts},ratings:{...s.ratings,...a.value.ratings}}))}async hydrateOne(t,n,a){const s=await xa.community(t,n,a);if(!s.ok)return;const u=s.value;this.store.update(c=>({...c,hearts:u.hearts===void 0?c.hearts:{...c.hearts,[n]:u.hearts},ratings:u.ratings===void 0?c.ratings:{...c.ratings,[n]:u.ratings}}))}async toggleHeart(t){const n=D1(this.state,t.id),a=WL(n);this.store.update(u=>({...u,hearts:{...u.hearts,[t.id]:a},pending:{...u.pending,[t.id]:!0}}));const s=await xa.setHeart({scope:t.scope,target:t.id,on:a.mine,visitorId:t.visitorId});this.store.update(u=>{const c={...u.pending};return delete c[t.id],s.ok?{...u,hearts:{...u.hearts,[t.id]:s.value.hearts},pending:c}:{...u,hearts:{...u.hearts,[t.id]:n},pending:c}})}async rate(t){const n=L1(this.state,t.id),a=qL(n,t.rating);this.store.update(u=>({...u,ratings:{...u.ratings,[t.id]:a}}));const s=await xa.setRating({scope:t.scope,target:t.id,rating:t.rating,visitorId:t.visitorId});this.store.update(u=>s.ok?{...u,ratings:{...u.ratings,[t.id]:s.value.rating}}:{...u,ratings:{...u.ratings,[t.id]:n}})}async comment(t,n,a,s){const u=a.trim();return u.length===0?!1:(await xa.comment({scope:t,target:n,body:u,visitorId:s})).ok}}const OM=new Map;function jL(o){let t=OM.get(o);return t===void 0&&(t=new YL,OM.set(o,t)),t}function ZL(o,t){const n=bt.useMemo(()=>jL(o),[o]),a=bt.useSyncExternalStore(d=>n.subscribe(()=>d()),()=>n.state,()=>n.state),s=t.join(",");bt.useEffect(()=>{t.length!==0&&n.hydrate(t,Js())},[n,s,t]);const u=bt.useCallback(d=>{n.toggleHeart({id:d,scope:o,visitorId:Js()})},[n,o]),c=bt.useCallback((d,p)=>{p<1||p>5||n.rate({id:d,rating:p,scope:o,visitorId:Js()})},[n,o]);return{hearts:d=>D1(a,d),ratings:d=>L1(a,d),toggleHeart:u,rate:c}}function ju({html:o}){return I.jsx("span",{dangerouslySetInnerHTML:{__html:o}})}function _c({message:o}){return I.jsx("p",{className:"empty",children:o})}function U1({content:o}){const t=o.biography;return t===null?I.jsx(_c,{message:"Biografia indisponível — rode `npm run content`."}):I.jsxs("article",{className:"bio",children:[I.jsxs("header",{className:"bio__hero",children:[I.jsx("p",{className:"bio__eyebrow fade-up",children:t.eyebrow}),I.jsx("h1",{className:"bio__title fade-up",children:t.title}),I.jsx("p",{className:"hero__rule fade-up"}),I.jsx("p",{className:"bio__lead fade-up",children:I.jsx(ju,{html:t.lead})}),I.jsx("ul",{className:"bio__stats fade-up",children:t.stats.map(n=>I.jsxs("li",{className:"stat",children:[I.jsx("b",{children:n.value})," ",I.jsx("span",{children:n.label})]},n.value))})]}),I.jsxs("div",{className:"bio__body",children:[t.timeline.map(n=>I.jsxs("section",{id:n.id,className:"bio__card bio__card--milestone reveal",children:[I.jsx("h2",{children:n.title}),n.paragraphs.map((a,s)=>I.jsx("p",{children:I.jsx(ju,{html:a})},s)),n.href!==null&&n.href!==void 0?I.jsx("a",{href:n.href,rel:"noopener",children:"Ver fonte"}):null]},n.id)),I.jsxs("section",{className:"bio__card bio__wiki reveal",children:[I.jsxs("div",{className:"bio__wiki-head",children:[I.jsx("h2",{className:"bio__h2",children:t.wiki.title}),I.jsx("span",{className:"bio__tag",children:"Wikipédia"})]}),t.wiki.paragraphs.map((n,a)=>I.jsx("p",{children:I.jsx(ju,{html:n})},a)),t.wiki.discography.length>0?I.jsxs(I.Fragment,{children:[I.jsx("h3",{children:"Discografia"}),I.jsx("ul",{children:t.wiki.discography.map((n,a)=>I.jsx("li",{children:n},a))})]}):null,t.wiki.externalLinks.length>0?I.jsxs(I.Fragment,{children:[I.jsx("h3",{children:"Links externos"}),I.jsx("ul",{children:t.wiki.externalLinks.map((n,a)=>I.jsx("li",{children:I.jsx("a",{href:n.href??"#",rel:"noopener",children:n.label})},a))})]}):null]}),t.references.length>0?I.jsxs("section",{className:"bio__card reveal",id:"referencias",children:[I.jsx("h2",{className:"bio__h2",children:"Referências"}),I.jsx("ol",{children:t.references.map((n,a)=>I.jsx("li",{children:n.href!==null?I.jsx("a",{href:n.href,rel:"noopener",children:n.text}):n.text},a))})]}):null]})]})}function O1({content:o}){const t=o.vision;return t===null?I.jsx(_c,{message:"Manifesto indisponível — rode `npm run content`."}):I.jsxs("article",{className:"vision",children:[I.jsx("h1",{className:"vision__title fade-up",children:t.title}),t.blocks.map((n,a)=>I.jsxs("section",{className:"vision__block reveal",children:[n.title.length>0?I.jsx("h2",{className:"vision__h2",children:n.title}):null,n.paragraphs.map((s,u)=>I.jsx("p",{children:I.jsx(ju,{html:s})},u))]},a)),t.quotes.map((n,a)=>I.jsx("blockquote",{children:I.jsx(ju,{html:n})},a))]})}function P1({catalog:o}){const t=o.songs.map(s=>({id:s.id,key:s.key,title:s.title,artist:s.artist,song:s.song,views:s.views,reactions:s.totalReactions,texture:`/assets/covers/${s.id}.jpg`})),n=o.songs.reduce((s,u)=>s+u.views,0),a=o.songs.reduce((s,u)=>s+u.totalReactions,0);return I.jsxs(I.Fragment,{children:[I.jsxs("section",{className:"hero hero--compact",children:[I.jsxs("h1",{className:"hero__title fade-up",children:[I.jsxs("picture",{className:"hero__logo",children:[I.jsx("source",{media:"(max-width: 1200px)",srcSet:"/assets/logo-mark-thrash-flat.png"}),I.jsx("img",{src:"/assets/logo-desktop-thrash-flat.png",alt:"maphrasquad",width:1952,height:806})]}),I.jsxs("span",{className:"hero__wordmark",children:["maphra",I.jsx("em",{children:"squad"}),"-br"]})]}),I.jsx("div",{className:"hero__rule fade-up",style:{"--d":".16s"},children:I.jsxs("svg",{viewBox:"0 0 60 24",fill:"none",stroke:"currentColor",strokeWidth:"1.2",children:[I.jsx("path",{d:"M2 12h16M42 12h16"}),I.jsx("path",{d:"M30 3l4 9-4 9-4-9z"}),I.jsx("path",{d:"M22 12l4-3M38 12l-4-3M22 12l4 3M38 12l-4 3"})]})}),I.jsxs("div",{className:"hero__stats fade-up",style:{"--d":".18s"},children:[I.jsxs("div",{className:"stat",children:[I.jsx("b",{"data-count-to":o.songs.length,children:o.songs.length}),I.jsx("span",{children:"Covers"})]}),I.jsxs("div",{className:"stat",children:[I.jsx("b",{children:n.toLocaleString("pt-BR")}),I.jsx("span",{children:"Visualizações"})]}),I.jsxs("div",{className:"stat",children:[I.jsx("b",{"data-count-to":a,children:a.toLocaleString("pt-BR")}),I.jsx("span",{children:"Reações"})]})]})]}),I.jsx(GL,{covers:t})]})}function PM({value:o,media:t,count:n,onRate:a}){return I.jsxs("div",{className:"photo__rating","data-rating":!0,children:[[1,2,3,4,5].map(s=>I.jsx("button",{type:"button",className:"photo__star","aria-pressed":o===s,"aria-label":`Dar nota ${s} de 5`,"data-rate":s,onClick:()=>a(s),children:o>=s?"★":"☆"},s)),I.jsx("span",{className:"photo__avg","aria-hidden":"true",children:n>0?`${t.toFixed(1)} (${n})`:""})]})}function KL({content:o}){const t=o.gallery,[n,a]=bt.useState(null),[s,u]=bt.useState(null),c=bt.useMemo(()=>t===null?[]:t.photos,[t]),d=bt.useMemo(()=>c.map(M=>M.id),[c]),{ratings:p,rate:m}=ZL("gallery",d),g=bt.useMemo(()=>t===null?[]:n===null?t.photos:t.albums.find(M=>M.id===n)?.photos??[],[t,n]),_=s===null?-1:g.findIndex(M=>M.id===s),v=_>=0?g[_]:void 0,x=bt.useCallback(M=>{if(_<0||g.length===0)return;const S=(_+M+g.length)%g.length,E=g[S];E!==void 0&&u(E.id)},[_,g]);if(bt.useEffect(()=>{if(v===void 0)return;const M=S=>{S.key==="Escape"&&u(null),S.key==="ArrowLeft"&&x(-1),S.key==="ArrowRight"&&x(1)};return document.addEventListener("keydown",M),()=>document.removeEventListener("keydown",M)},[v,x]),t===null)return I.jsx(_c,{message:"Galeria indisponível — rode `npm run content`."});const b=n===null?t.albums:t.albums.filter(M=>M.id===n);return I.jsxs("article",{children:[I.jsx("h1",{className:"analysis__title fade-up",children:t.title}),I.jsxs("p",{className:"analysis__lead fade-up",children:[t.photos.length," fotos em ",t.albums.length," álbuns."]}),I.jsxs("nav",{className:"gal-albums album-tabs","aria-label":"Álbuns",children:[I.jsx("button",{type:"button",onClick:()=>a(null),"aria-pressed":n===null,children:"Todos"}),t.albums.map(M=>I.jsx("button",{type:"button",onClick:()=>a(M.id),"aria-pressed":n===M.id,children:M.id},M.id))]}),b.map(M=>I.jsxs("section",{children:[I.jsx("h2",{children:M.id}),M.description!==null?I.jsx("p",{className:"meta",children:M.description}):null,I.jsx("div",{className:"gal-grid",children:M.photos.map(S=>I.jsxs("figure",{className:"card photo-card","data-photo":S.id,children:[I.jsx("button",{type:"button",className:"photo",onClick:()=>u(S.id),"aria-label":`Ampliar ${S.alt}`,children:I.jsx("img",{src:S.src,alt:S.alt,loading:"lazy"})}),I.jsxs("div",{className:"photo-card__bar",children:[I.jsx(lc,{scope:"gallery",target:S.id,label:S.alt,size:34}),I.jsx(PM,{value:p(S.id).mine,media:p(S.id).avg,count:p(S.id).count,onRate:E=>m(S.id,E)})]})]},S.id))})]},M.id)),v!==void 0?I.jsxs("div",{className:"gal-lightbox lightbox",role:"dialog","aria-modal":"true",onClick:()=>u(null),children:[I.jsx("button",{type:"button",className:"gal-lb__close lightbox__close",onClick:()=>u(null),"aria-label":"Fechar",children:"×"}),I.jsx("button",{type:"button",className:"gal-lb__nav gal-lb__nav--prev lightbox__nav lightbox__nav--prev","aria-label":"Foto anterior","data-prev":!0,onClick:M=>{M.stopPropagation(),x(-1)},children:"‹"}),I.jsx("button",{type:"button",className:"gal-lb__nav gal-lb__nav--next lightbox__nav lightbox__nav--next","aria-label":"Próxima foto","data-next":!0,onClick:M=>{M.stopPropagation(),x(1)},children:"›"}),I.jsx("img",{src:v.src,alt:v.alt,onClick:M=>M.stopPropagation()}),I.jsxs("p",{className:"lightbox__count","aria-live":"polite",children:[_+1," de ",g.length]}),I.jsxs("div",{className:"lightbox__bar",onClick:M=>M.stopPropagation(),children:[I.jsx(lc,{scope:"gallery",target:v.id,label:v.alt,size:38}),I.jsx(PM,{value:p(v.id).mine,media:p(v.id).avg,count:p(v.id).count,onRate:M=>m(v.id,M)})]})]}):null]})}function QL({content:o}){const t=o.analysis;return t.length===0?I.jsx(_c,{message:"Nenhuma análise encontrada."}):I.jsxs("article",{className:"analysis",children:[I.jsx("h1",{className:"analysis__title fade-up",children:"Análises vocais"}),I.jsxs("p",{className:"analysis__lead fade-up",children:[t.reduce((n,a)=>n+a.entries.length,0)," vídeos de análise da voz da MAPHRA."]}),t.map(n=>I.jsxs("section",{className:"analysis-group reveal",children:[I.jsx("h2",{className:"analysis-group__title",children:n.entries[0]?.songKey??n.songKey}),I.jsx("ul",{children:n.entries.map(a=>I.jsxs("li",{children:[I.jsx("a",{href:`/analises/${a.id}/`,children:a.title})," ",I.jsxs("span",{className:"meta",children:["— ",a.channel,", ",xg(a.views)," views"]})]},a.id))})]},n.songKey))]})}function JL({content:o}){const t=o.suggestions;return t.length===0?I.jsx(_c,{message:"Nenhuma sugestão encontrada."}):I.jsxs("article",{className:"suggestions",children:[I.jsx("h1",{className:"analysis__title fade-up",children:"Músicas para a MAPHRA cover"}),I.jsxs("p",{className:"analysis__lead fade-up",children:[t.length," músicas que combinam com a voz da MAPHRA."]}),I.jsx("div",{className:"grid",children:t.map(n=>I.jsxs("article",{className:"sug reveal",children:[I.jsx("h3",{children:I.jsx("a",{href:`/sugestoes/${n.id}/`,children:n.title})}),I.jsxs("p",{className:"meta",children:[n.artist," · ",n.year]}),I.jsx("p",{children:YA(n.why)})]},n.id))})]})}const t_=Object.freeze(Object.defineProperty({__proto__:null,AnalysesPage:QL,BiographyPage:U1,CoversPage:P1,GalleryPage:KL,SuggestionsPage:JL,VisionPage:O1},Symbol.toStringTag,{value:"Module"})),$L={favoriteId:null,votes:{}};function tU(o){if(!py(o))return!1;const t=o.favoriteId,n=o.votes;return t!==null&&typeof t!="string"||!py(n)?!1:Object.values(n).every(a=>typeof a=="number")}function eU(){return PA(Tl.favorites,tU,$L)}function s0(o){IA(Tl.favorites,o)}function nU(o,t){const n={...o.votes};return o.favoriteId===t?(n[t]=Math.max(0,(n[t]??0)-1),{favoriteId:null,votes:n}):(o.favoriteId!==null&&(n[o.favoriteId]=Math.max(0,(n[o.favoriteId]??0)-1)),n[t]=(n[t]??0)+1,{favoriteId:t,votes:n})}function IM(o){if(typeof o!="object"||o===null)return!1;const t=o,n=t.favoriteId,a=t.votes;return!(n!==null&&typeof n!="string"||typeof a!="object"||a===null)}function iU(){const[o,t]=bt.useState(()=>eU()),[n,a]=bt.useState(!1),[s,u]=bt.useState(null),c=bt.useRef(!0),d=bt.useRef(!1);bt.useEffect(()=>(c.current=!0,()=>{c.current=!1}),[]),bt.useEffect(()=>{const _=new AbortController;return xa.favorite(Js(),_.signal).then(v=>{if(!(!c.current||_.signal.aborted)&&v.ok&&IM(v.value)){const x={favoriteId:v.value.favoriteId,votes:v.value.votes};t(x),s0(x)}}),()=>_.abort()},[]);const p=bt.useCallback(_=>{if(d.current)return;d.current=!0,a(!0),u(null);const x=o.favoriteId!==_;t(b=>{const M=nU(b,_);return s0(M),M}),xa.setFavorite({coverId:_,visitorId:Js(),on:x}).then(b=>{if(!c.current)return;if(!b.ok){u(b.error.message);return}const M=b.value;if(IM(M)){const S={favoriteId:M.favoriteId,votes:M.votes};t(S),s0(S)}}).finally(()=>{d.current=!1,c.current&&a(!1)})},[o.favoriteId]),m=bt.useCallback(_=>o.favoriteId===_,[o.favoriteId]),g=bt.useCallback(_=>o.votes[_]??0,[o.votes]);return{state:o,isFavorite:m,votesFor:g,toggle:p,pending:n,error:s}}function aU({songKey:o}){const{isFavorite:t,votesFor:n,toggle:a,error:s}=iU(),u=t(o);return I.jsxs("div",{className:"fav-react",children:[I.jsxs("button",{type:"button",className:`fav-react__btn${u?" is-active":""}`,"aria-pressed":u,"data-fav-key":o,onClick:()=>a(o),children:[I.jsx("span",{"aria-hidden":"true",children:u?"★":"☆"}),I.jsx("span",{className:"fav-react__label",children:"Minha favorita"}),I.jsx("span",{className:"fav-react__count","aria-hidden":"true",children:n(o)})]}),I.jsx("p",{className:"fav-react__hint","data-fav-hint":!0,children:u?"Esta é a sua favorita. Salvar outra troca o voto.":"Só dá para ter uma favorita por vez."}),s===null?null:I.jsx("p",{className:"fav-react__error",role:"status",children:"não foi possível salvar a favorita agora"})]})}function rU({reactions:o,songKey:t,onSelect:n,selectedId:a}){return o.length===0?I.jsx("p",{className:"empty",children:"Sem reações registradas para este cover."}):I.jsx("ul",{className:"reaction-list","data-reactions":!0,children:o.map(s=>I.jsxs("li",{className:`reaction-list__item${a===s.id?" is-active":""}`,children:[I.jsx("button",{type:"button",className:"reaction-list__play","aria-pressed":a===s.id,"data-play":s.id,onClick:()=>n(s.id),children:"▶"}),I.jsx("a",{href:`/reacoes/${t}/${s.id}/`,children:s.title}),I.jsxs("span",{className:"meta",children:[" ","— ",s.channel," · ",xg(s.views)," views · ",GM(s.lengthSeconds)]}),I.jsx(lc,{scope:"reaction",target:s.id,label:s.title,size:32})]},s.id))})}function sU({catalog:o,songKey:t}){const n=o.songs.find(d=>d.key===t),[a,s]=bt.useState(null);if(bt.useEffect(()=>{s(null)},[t]),n===void 0)return I.jsxs("article",{children:[I.jsx("h1",{children:"Cover não encontrado"}),I.jsxs("p",{className:"lead",children:["Não existe cover ",I.jsx("code",{children:t})," no catálogo."]}),I.jsx("p",{children:I.jsx("a",{href:"/covers/",children:"Ver todos os covers"})})]});const u=n.reactions??[],c=a===null?u[0]:u.find(d=>d.id===a);return I.jsxs("article",{className:"watch","data-cover":n.key,children:[I.jsxs("nav",{className:"breadcrumbs","aria-label":"Trilha",children:[I.jsx("a",{href:"/",children:"Início"})," / ",I.jsx("a",{href:"/covers/",children:"Covers"})," / ",I.jsx("span",{children:n.title})]}),I.jsxs("header",{className:"watch__aside fade-up",children:[I.jsx("img",{src:n.thumb,alt:n.title,width:480,height:270}),I.jsxs("div",{children:[I.jsx("h1",{children:n.title}),I.jsxs("p",{className:"meta",children:[n.artist," · ",xg(n.views)," views · ",n.totalReactions," reações · ",GM(n.lengthSeconds)]}),I.jsxs("p",{className:"meta",children:["Publicado em ",qA(n.publish)]}),I.jsxs("div",{className:"cover-page__actions",children:[I.jsx(aU,{songKey:n.key}),I.jsx(lc,{scope:"song",target:n.key,label:n.title,size:52,className:"heart-like--cover"})]})]})]}),c===void 0?null:I.jsx("div",{className:"player","data-player":!0,children:I.jsx("iframe",{src:c.embed,title:c.title,loading:"lazy",allowFullScreen:!0})}),I.jsxs("section",{className:"watch__stats",children:[I.jsxs("h2",{children:["Reações (",u.length,")"]}),I.jsx(rU,{reactions:u,songKey:n.key,selectedId:c?.id??null,onSelect:s})]}),I.jsx("p",{children:I.jsx("a",{href:`/covers/${n.key}.html`,children:"Abrir a página estática completa"})})]})}function oU({favorite:o,nick:t}){if(o==null)return null;const n=t==null||t.length===0?"":` de @${t}`,a=o.votes===1?"1 pessoa":`${o.votes} pessoas`;return I.jsxs("section",{className:"profile-favorite","data-profile-favorite":o.id,children:[I.jsxs("h2",{children:["Favorita",n]}),I.jsxs("div",{className:"profile-favorite__row",children:[I.jsx("img",{src:o.image,alt:o.title,width:160,height:90,loading:"lazy"}),I.jsxs("p",{children:[I.jsx("strong",{children:o.title}),I.jsxs("span",{className:"meta",children:[" ","· ",o.artist," · ",a]})]})]}),I.jsxs("p",{children:[I.jsx("a",{href:`/covers/${encodeURIComponent(o.id)}/`,children:"Ouvir no app"})," ·"," ",I.jsx("a",{href:o.page,children:"Ver no site"})," ·"," ",I.jsx("a",{href:o.youtubeUrl,target:"_blank",rel:"noopener noreferrer",children:"YouTube"})]})]})}function lU(o){if(typeof o!="object"||o===null)return null;const t=o,n=t.profile;if(typeof n!="object"||n===null)return null;const a=n;if(typeof a.nick!="string")return null;const s=t.favorite,u={nick:typeof a.nick=="string"?a.nick:null,displayName:typeof a.displayName=="string"?a.displayName:null,bio:typeof a.bio=="string"?a.bio:null,country:typeof a.country=="string"?a.country:null,isPrivate:a.isPrivate===!0},c=Array.isArray(t.arts)?t.arts:[],d=Array.isArray(t.songs)?t.songs:[];return{profile:u,favorite:typeof s=="object"&&s!==null?s:null,arts:c,songs:d}}function uU({nick:o}){const[t,n]=bt.useState({kind:"loading"});if(bt.useEffect(()=>{const d=new AbortController;return n({kind:"loading"}),xa.publicProfile(o,d.signal).then(p=>{if(d.signal.aborted)return;if(!p.ok){n({kind:"erro",mensagem:p.error.status===404?"Perfil indisponível (pode não existir ou ser privado).":"Não foi possível carregar o perfil agora."});return}const m=lU(p.value);if(m===null){n({kind:"erro",mensagem:"Resposta de perfil inesperada."});return}n({kind:"ok",dados:m})}),()=>d.abort()},[o]),t.kind==="loading")return I.jsx("p",{className:"empty",children:"Carregando perfil…"});if(t.kind==="erro")return I.jsxs("article",{children:[I.jsx("h1",{children:"Perfil"}),I.jsx("p",{className:"empty","data-profile-error":!0,children:t.mensagem})]});const{profile:a,favorite:s,arts:u,songs:c}=t.dados;return I.jsxs("article",{className:"profile","data-profile":a.nick??o,children:[I.jsxs("header",{children:[I.jsx("h1",{children:a.displayName??a.nick}),a.nick===null?null:I.jsxs("p",{className:"meta",children:["@",a.nick]}),a.bio===null||a.bio.length===0?null:I.jsx("p",{className:"lead",children:a.bio})]}),I.jsx(oU,{favorite:s,nick:a.nick}),c===void 0||c.length===0?null:I.jsxs("section",{children:[I.jsx("h2",{children:"Músicas deste perfil"}),I.jsx("ul",{children:c.map(d=>I.jsxs("li",{children:[I.jsx("a",{href:`/covers/${d.key}/`,children:d.title}),d.artist===void 0?null:I.jsxs("span",{className:"meta",children:[" — ",d.artist]})]},d.key))})]}),u===void 0||u.length===0?null:I.jsxs("section",{children:[I.jsxs("h2",{children:["Artes (",u.length,")"]}),I.jsx("div",{className:"grid",children:u.map(d=>I.jsxs("figure",{className:"card",children:[I.jsx("img",{src:`/api/profiles/${encodeURIComponent(a.nick??o)}/arts/${encodeURIComponent(d.id)}/img`,alt:d.title??"arte",loading:"lazy"}),d.title===null||d.title===void 0?null:I.jsx("figcaption",{children:d.title}),I.jsx(lc,{scope:"gallery",target:d.id,label:d.title??"arte do perfil",size:34})]},d.id))})]})]})}const cU="/assets/search-index.json",fU=40;function dU(o,t,n){const a=(o.tags??[]).map(u0),s=u0([o.title,o.description,o.content??""].join(" "));return t.startsWith("#")?a.some(u=>u===n||u.startsWith(n)):s.includes(n)||a.some(u=>u.includes(n))}function hU(){return Array.from(document.querySelectorAll("[data-searchable]")).map(o=>{const t=o.dataset.searchable??o.textContent??"",n=(t.match(/#[A-Za-z0-9_-]+/g)??[]).map(c=>c.slice(1)),a=o.closest("article"),s=a?.id!==void 0&&a.id.length>0?`#${a.id}`:location.pathname;return{type:"Nesta página",title:o.querySelector("h1,h2,h3")?.textContent??"Conteúdo",description:t.slice(0,140),content:t,tags:n,url:s}})}function pU(o){const t=new Set,n=[];for(const a of o){const s=`${a.url}|${a.title}`;if(!t.has(s)&&(t.add(s),n.push(a),n.length>=fU))break}return n}function mU(o){const[t,n]=o.split("?"),a=(t??"").replace(/^\.?\//,"").split("#")[0]??"";if(a===""||a==="index.html")return"/app/";if(a==="blog.html"){const s=new URLSearchParams(n??"").get("article");return s===null?"/blog.html":`/blog/${encodeURIComponent(s)}/`}if(a==="galeria.html")return"/app/galeria/";if(a==="perfil.html")return"/app/timeline/";if(["biografia.html","visao.html","rankings.html","convidados.html","conta.html"].includes(a)){const s=a.replace(".html","");return s==="convidados"||s==="rankings"||s==="conta"?"/app/":`/app/${s}/`}return`/app/covers/${encodeURIComponent(a.replace(/\.html$/,""))}/`}function gU({onPick:o}){const[t,n]=bt.useState(""),[a,s]=bt.useState([]),[u,c]=bt.useState([]),[d,p]=bt.useState(!1),m=bt.useRef(null),g=bt.useRef(0);bt.useEffect(()=>{let x=!0;return ku(cU,[]).then(b=>{x&&s(b)}),()=>{x=!1}},[]),bt.useEffect(()=>{const x=t.trim();if(x.length<2){c([]);return}const b=++g.current;xa.searchPosts(x).then(M=>{if(b!==g.current||!M.ok)return;const S=M.value.posts;c(S.map(E=>({type:"Post da comunidade",title:E.title,description:E.body.slice(0,160),content:E.body,tags:E.tags,url:E.nick!==null?`/perfil/${encodeURIComponent(E.nick)}/`:"/timeline/"})))})},[t]);const _=bt.useMemo(()=>{const x=t.trim();if(x.length===0)return[];const b=u0(x.replace(/^#/,"")),M=a.filter(S=>dU(S,x,b));return pU([...M,...hU(),...u])},[t,a,u]);bt.useEffect(()=>{if(!d)return;const x=b=>{const M=b.target;M instanceof Node&&m.current?.contains(M)===!0||p(!1)};return document.addEventListener("click",x),()=>document.removeEventListener("click",x)},[d]);const v=bt.useCallback(x=>{if(p(!1),o!==void 0){o(x);return}window.history.pushState({},"",mU(x.url)),window.dispatchEvent(new PopStateEvent("popstate"))},[o]);return I.jsxs("div",{className:"search",ref:m,children:[I.jsx("input",{id:"q",type:"search",className:"search__input",placeholder:"Buscar covers, reações, análises, posts…","aria-label":"Busca universal",value:t,onChange:x=>{n(x.target.value),p(!0)},onKeyDown:x=>{if(x.key==="Escape"&&(n(""),p(!1)),x.key==="Enter"){const b=_[0];b!==void 0&&v(b)}},onFocus:()=>p(!0)}),d&&t.trim().length>0?I.jsx("div",{className:"search__results",role:"region","aria-live":"polite","data-search-results":!0,children:_.length===0?I.jsxs("p",{className:"search__empty",children:["Nada encontrado para “",t.trim(),"”."]}):I.jsx("ul",{children:_.map((x,b)=>I.jsx("li",{children:I.jsxs("button",{type:"button",onClick:()=>v(x),children:[I.jsx("span",{className:"search__type",children:x.type}),I.jsx("span",{className:"search__title",children:x.title}),I.jsx("span",{className:"search__desc",children:x.description})]})},`${x.url}|${x.title}|${b}`))})}):null]})}function _U(){const[o,t]=bt.useState(()=>VA()),n=bt.useCallback(()=>{const a=o==="pt"?"en":"pt";kA(a),t(a),HM()},[o]);return I.jsxs("button",{type:"button",className:"lang-switch",onClick:n,"aria-label":l0("nav.account"),children:[I.jsx("span",{className:o==="pt"?"is-active":void 0,children:"PT"}),I.jsx("span",{className:"lang-switch__sep","aria-hidden":"true",children:"/"}),I.jsx("span",{className:o==="en"?"is-active":void 0,children:"EN"})]})}function vU({links:o,path:t}){const[n,a]=bt.useState(!1),s=bt.useRef(null);return bt.useEffect(()=>{a(!1)},[t]),bt.useEffect(()=>{if(!n)return;const u=c=>{c.key==="Escape"&&a(!1)};return document.addEventListener("keydown",u),()=>document.removeEventListener("keydown",u)},[n]),I.jsxs(I.Fragment,{children:[I.jsxs("button",{type:"button",className:"menu-toggle","aria-expanded":n,"aria-controls":"menu-mobile","aria-label":n?"Fechar menu":"Abrir menu",onClick:()=>a(u=>!u),children:[I.jsx("span",{"aria-hidden":"true"}),I.jsx("span",{"aria-hidden":"true"}),I.jsx("span",{"aria-hidden":"true"})]}),I.jsx("div",{id:"menu-mobile",ref:s,className:n?"menu-drawer is-open":"menu-drawer",hidden:!n,children:I.jsx("nav",{className:"nav","aria-label":"Principal (mobile)",children:o.map(u=>I.jsx("a",{href:u.href,className:t===u.href?"is-active":void 0,"aria-current":t===u.href?"page":void 0,children:u.label},u.href))})})]})}function xU(){const{path:o}=cc();bt.useEffect(()=>{let t=null,n=!1;const a=()=>{if(n||t!==null)return;const c=Array.from(document.querySelectorAll(".reveal, .fade-up"));if(c.length===0)return;if(!("IntersectionObserver"in window)){for(const p of c)p.classList.add("in");return}const d=new IntersectionObserver(p=>{for(const m of p)m.isIntersecting&&(m.target.classList.add("in"),d.unobserve(m.target))},{threshold:.03,rootMargin:"0px 0px 10% 0px"});t=d,c.forEach((p,m)=>{const g=p;if(g.style.getPropertyValue("--d")===""){const _=Math.min(m%8,7)*.07;g.style.setProperty("--d",`${_.toFixed(2)}s`)}d.observe(g)})};a();const s=window.setTimeout(a,60),u=window.setTimeout(a,400);return()=>{n=!0,window.clearTimeout(s),window.clearTimeout(u),t?.disconnect()}},[o])}const dd={thrash:{v:["205, 205, 212","150, 150, 160","230, 230, 235"],t:["120, 120, 130","165, 165, 175"],pool:["42, 42, 48","24, 24, 28","14, 14, 18"]},goth:{v:["255, 255, 255","232, 232, 232","255, 255, 255"],t:["210, 210, 210","170, 170, 170"],pool:["255, 255, 255","72, 72, 72","24, 24, 24"]},cyberpunk:{v:["255, 79, 216","255, 45, 149","34, 240, 255"],t:["0, 229, 255","120, 240, 255"],pool:["255, 45, 149","122, 32, 255","0, 229, 255"]}},dr=(o,t)=>o+Math.random()*(t-o);function SU(){const o=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,t=document.createElement("canvas");t.className="embers",t.setAttribute("aria-hidden","true"),document.body.insertBefore(t,document.body.firstChild);const n=t.getContext("2d");if(n===null)return t.remove(),()=>{};const a=Math.min(window.devicePixelRatio||1,2);let s=0,u=0,c=[],d=[],p=dd[document.documentElement.getAttribute("data-theme")??"thrash"]??dd.thrash;function m(){const R=Math.round(Math.min(70,Math.max(30,s*u/3e4)));c=[];for(let U=0;U<R;U++){const P=Math.random()<.18?p.t:p.v;c.push({x:dr(0,s),y:dr(0,u),r:dr(1.2,5.6),c:P[Math.floor(Math.random()*P.length)]??"255, 255, 255",a:dr(.14,.52),vx:dr(-.05,.05),vy:dr(-.16,-.03),ph:dr(0,Math.PI*2),sp:dr(.004,.014),blur:Math.random()<.45})}d=[{x:s*.08,y:u*.86,r:Math.max(s,u)*.42,a:.16,ph:0},{x:s*.93,y:u*.22,r:Math.max(s,u)*.34,a:.09,ph:2.1},{x:s*.55,y:u*1.02,r:Math.max(s,u)*.5,a:.1,ph:4.4}]}function g(){s=window.innerWidth,u=window.innerHeight,t.width=Math.floor(s*a),t.height=Math.floor(u*a),t.style.width=`${s}px`,t.style.height=`${u}px`,n.setTransform(a,0,0,a,0,0),m()}function _(R){const U=n,C=U.createRadialGradient(R.x,R.y,0,R.x,R.y,R.r*3.4);C.addColorStop(0,`rgba(${R.c},${R.a})`),C.addColorStop(.35,`rgba(${R.c},${R.a*.45})`),C.addColorStop(1,`rgba(${R.c},0)`),U.fillStyle=C,U.beginPath(),U.arc(R.x,R.y,R.r*3.4,0,Math.PI*2),U.fill(),R.blur&&(U.globalAlpha=.5,U.beginPath(),U.arc(R.x,R.y,R.r*.55,0,Math.PI*2),U.fillStyle=`rgba(${R.c},${R.a*.9})`,U.fill(),U.globalAlpha=1)}function v(R){const U=n;U.clearRect(0,0,s,u),U.globalCompositeOperation="lighter";for(const C of d){const P=.82+.18*Math.sin(R*.0016+C.ph)*Math.sin(R*.0041+C.ph*1.7),F=U.createRadialGradient(C.x,C.y,0,C.x,C.y,C.r);F.addColorStop(0,`rgba(${p.pool[0]},${C.a*P})`),F.addColorStop(.45,`rgba(${p.pool[1]},${C.a*P*.4})`),F.addColorStop(1,`rgba(${p.pool[2]},0)`),U.fillStyle=F,U.fillRect(0,0,s,u)}for(const C of c){C.x+=C.vx,C.y+=C.vy,C.y<-30&&(C.y=u+20,C.x=dr(0,s)),C.x<-30&&(C.x=s+20),C.x>s+30&&(C.x=-20);const P=.72+.28*Math.sin(R*C.sp*9+C.ph)*Math.sin(R*C.sp*4+C.ph*2.3);C.a=Math.max(.06,Math.min(.9,C.a*(.985+.015*P))),_(C)}U.globalCompositeOperation="source-over"}let x=null;const b=R=>{v(R),x=requestAnimationFrame(b)},M=()=>g();window.addEventListener("resize",M);const S=R=>{const U=R.detail?.theme;U!==void 0&&dd[U]!==void 0&&(p=dd[U]),m(),v(performance.now())};document.addEventListener("themechange",S);const E=()=>{document.hidden?(x!==null&&cancelAnimationFrame(x),x=null):x===null&&(x=requestAnimationFrame(b))};return document.addEventListener("visibilitychange",E),g(),o?v(2400):x=requestAnimationFrame(b),()=>{x!==null&&cancelAnimationFrame(x),window.removeEventListener("resize",M),document.removeEventListener("themechange",S),document.removeEventListener("visibilitychange",E),t.remove()}}function yU(){bt.useEffect(()=>SU(),[])}const MU=bt.lazy(()=>uc(()=>Promise.resolve().then(()=>t_),void 0,import.meta.url).then(o=>({default:o.GalleryPage}))),EU=bt.lazy(()=>uc(()=>Promise.resolve().then(()=>t_),void 0,import.meta.url).then(o=>({default:o.AnalysesPage}))),TU=bt.lazy(()=>uc(()=>import("./mcp-DGGWnSSr.js"),[],import.meta.url).then(o=>({default:o.McpPanel}))),bU=bt.lazy(()=>uc(()=>Promise.resolve().then(()=>t_),void 0,import.meta.url).then(o=>({default:o.SuggestionsPage}))),AU=bt.lazy(()=>uc(()=>import("./timeline-BWGfcEQk.js"),[],import.meta.url).then(o=>({default:o.TimelinePage})));function RU(){const[o,t]=bt.useState({catalog:NA,content:o0});return bt.useEffect(()=>{let n=!0;return Promise.all([DA(),UA()]).then(([a,s])=>{n&&t({catalog:a,content:s})}),()=>{n=!1}},[]),o}function CU(o){return{generatedAt:o.generatedAt,channel:{name:"MAPHRA",channelId:"",avatar:null},totals:{songs:o.songs.length,reactions:0,views:0},songs:o.songs}}const wU=[{href:"/",label:"Início"},{href:"/covers/",label:"Covers"},{href:"/biografia/",label:"Biografia"},{href:"/visao/",label:"Minha visão"},{href:"/galeria/",label:"Galeria"},{href:"/analises/",label:"Análises"},{href:"/sugestoes/",label:"Sugestões"},{href:"/timeline/",label:"Posts"},{href:"/mcp/",label:"MCP"}];function NU(){const{path:o}=cc(),t=wU;return I.jsxs("header",{className:"site-header",children:[I.jsxs("a",{className:"brand",href:"/","aria-label":"maphrasquad",children:[I.jsx("picture",{className:"brand__logo",children:I.jsx("img",{src:"/assets/logo-mark-thrash-flat.png",alt:"maphrasquad",width:1919,height:488})}),I.jsx("span",{className:"brand__wordmark","aria-hidden":"true",children:"maphrasquad"})]}),I.jsx("nav",{className:"nav","aria-label":"Principal",children:t.map(n=>I.jsx("a",{href:n.href,className:o===n.href?"is-active":void 0,"aria-current":o===n.href?"page":void 0,children:n.label},n.href))}),I.jsxs("div",{className:"header-right",children:[I.jsx(gU,{}),I.jsx(_U,{}),I.jsx(vU,{links:t,path:o})]})]})}function DU({path:o}){return I.jsxs("article",{children:[I.jsx("h1",{children:"Página não encontrada"}),I.jsxs("p",{className:"lead",children:["A rota ",I.jsx("code",{children:o})," não existe neste app. Os links do menu levam ao conteúdo disponível."]}),I.jsxs("ul",{children:[I.jsx("li",{children:I.jsx("a",{href:"/covers/",children:"Covers"})}),I.jsx("li",{children:I.jsx("a",{href:"/biografia/",children:"Biografia"})}),I.jsx("li",{children:I.jsx("a",{href:"/galeria/",children:"Galeria"})})]})]})}function LU(){const{path:o}=cc(),{catalog:t,content:n}=RU(),a=CU(t);if(o==="/"||o==="/covers/")return I.jsx(P1,{catalog:a});if(o==="/biografia/")return I.jsx(U1,{content:n});if(o==="/visao/")return I.jsx(O1,{content:n});if(o==="/galeria/")return I.jsx(bt.Suspense,{fallback:I.jsx("p",{children:"Carregando galeria…"}),children:I.jsx(MU,{content:n})});if(o==="/analises/")return I.jsx(bt.Suspense,{fallback:I.jsx("p",{children:"Carregando análises…"}),children:I.jsx(EU,{content:n})});if(o==="/mcp/")return I.jsx(bt.Suspense,{fallback:I.jsx("p",{children:"Carregando MCP…"}),children:I.jsx(TU,{})});if(o==="/sugestoes/")return I.jsx(bt.Suspense,{fallback:I.jsx("p",{children:"Carregando sugestões…"}),children:I.jsx(bU,{content:n})});const s=o.match(/^\/covers\/([^/]+)\/$/);if(s!==null&&s[1]!==void 0)return I.jsx(sU,{catalog:a,songKey:s[1]});const u=o.match(/^\/perfil\/([a-z0-9_-]{2,32})\/$/);if(u!==null&&u[1]!==void 0)return I.jsx(uU,{nick:u[1]});if(o==="/timeline/")return I.jsx(bt.Suspense,{fallback:I.jsx("p",{children:"Carregando posts…"}),children:I.jsx(AU,{catalog:t})});const c=o.match(/^\/(covers|reacoes|analises|sugestoes|blog)\/([^/]+)\/$/);return c!==null?I.jsxs("article",{children:[I.jsx("h1",{children:"Conteúdo gerado"}),I.jsx("p",{className:"lead",children:"Esta rota é servida pelo HTML estático gerado. Abra o arquivo correspondente para ver a página completa com reações e player."}),I.jsx("p",{children:I.jsx("a",{href:`/${c[1]}/${c[2]}.html`,children:"Abrir versão estática"})})]}):I.jsx(DU,{path:o})}function UU(o){return o==="/"||o==="/covers/"?{body:"page-fixed",main:"index"}:{body:"",main:""}}function OU(){const{path:o}=cc(),t=UU(o);return xU(),yU(),bt.useEffect(()=>{const n=document.documentElement;if(n.getAttribute("data-theme")===null){const a=localStorage.getItem("maphra-theme");n.setAttribute("data-theme",a==="goth"||a==="cyber"?a==="cyber"?"cyberpunk":"goth":"thrash")}},[]),bt.useEffect(()=>{const n=document.body;return n.className=t.body,document.documentElement.classList.toggle("no-scroll",t.body==="page-fixed"),()=>{n.className="",document.documentElement.classList.remove("no-scroll")}},[t.body]),I.jsxs(I.Fragment,{children:[I.jsx(NU,{}),I.jsx("main",{className:t.main===""?void 0:t.main,children:I.jsx(LU,{})}),I.jsxs("footer",{className:"site-footer",children:[I.jsxs("svg",{className:"crest",viewBox:"0 0 40 40",fill:"none",stroke:"currentColor",strokeWidth:"1","aria-hidden":"true",children:[I.jsx("path",{d:"M20 3l14 7v12c0 8-6 12-14 15C12 34 6 30 6 22V10z"}),I.jsx("path",{d:"M14 27V13l6 8 6-8v14"})]}),I.jsxs("nav",{className:"footer__nav",children:[I.jsx("a",{href:"/galeria/",children:"Galeria"}),I.jsx("span",{className:"footer__sep",children:"·"}),I.jsx("a",{href:"/biografia/",children:"Biografia"}),I.jsx("span",{className:"footer__sep",children:"·"}),I.jsx("a",{href:"/covers/",children:"Covers"})]}),I.jsxs("p",{className:"footer__legal",children:["© ",new Date().getFullYear()," maphrasquad — arquivo não oficial de fãs."]})]})]})}function PU(){return I.jsx(AA,{children:I.jsx(OU,{})})}const FM=document.getElementById("root");FM!==null&&bA.createRoot(FM).render(I.jsx(PU,{}));export{lc as H,xa as a,xg as c,GM as d,I as j,bt as r};
//# sourceMappingURL=app-CvhKS_eb.js.map
