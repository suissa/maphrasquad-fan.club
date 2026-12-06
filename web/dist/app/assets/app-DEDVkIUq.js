(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))a(s);new MutationObserver(s=>{for(const u of s)if(u.type==="childList")for(const c of u.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&a(c)}).observe(document,{childList:!0,subtree:!0});function n(s){const u={};return s.integrity&&(u.integrity=s.integrity),s.referrerPolicy&&(u.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?u.credentials="include":s.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function a(s){if(s.ep)return;s.ep=!0;const u=n(s);fetch(s.href,u)}})();const xA="modulepreload",SA=function(o,e){return new URL(o,e).href},ry={},dc=function(e,n,a){let s=Promise.resolve();if(n&&n.length>0){let m=function(g){return Promise.all(g.map(_=>Promise.resolve(_).then(v=>({status:"fulfilled",value:v}),v=>({status:"rejected",reason:v}))))};const c=document.getElementsByTagName("link"),d=document.querySelector("meta[property=csp-nonce]"),p=d?.nonce||d?.getAttribute("nonce");s=m(n.map(g=>{if(g=SA(g,a),g in ry)return;ry[g]=!0;const _=g.endsWith(".css"),v=_?'[rel="stylesheet"]':"";if(a)for(let E=c.length-1;E>=0;E--){const M=c[E];if(M.href===g&&(!_||M.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${g}"]${v}`))return;const x=document.createElement("link");if(x.rel=_?"stylesheet":xA,_||(x.as="script"),x.crossOrigin="",x.href=g,p&&x.setAttribute("nonce",p),document.head.appendChild(x),_)return new Promise((E,M)=>{x.addEventListener("load",E),x.addEventListener("error",()=>M(new Error(`Unable to preload CSS for ${g}`)))})}))}function u(c){const d=new Event("vite:preloadError",{cancelable:!0});if(d.payload=c,window.dispatchEvent(d),!d.defaultPrevented)throw c}return s.then(c=>{for(const d of c||[])d.status==="rejected"&&u(d.reason);return e().catch(u)})};var vm={exports:{}},Uu={};var sy;function yA(){if(sy)return Uu;sy=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function n(a,s,u){var c=null;if(u!==void 0&&(c=""+u),s.key!==void 0&&(c=""+s.key),"key"in s){u={};for(var d in s)d!=="key"&&(u[d]=s[d])}else u=s;return s=u.ref,{$$typeof:o,type:a,key:c,ref:s!==void 0?s:null,props:u}}return Uu.Fragment=e,Uu.jsx=n,Uu.jsxs=n,Uu}var oy;function MA(){return oy||(oy=1,vm.exports=yA()),vm.exports}var I=MA(),xm={exports:{}},pt={};var ly;function EA(){if(ly)return pt;ly=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),a=Symbol.for("react.strict_mode"),s=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),c=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),v=Symbol.for("react.view_transition"),x=Symbol.iterator;function E(L){return L===null||typeof L!="object"?null:(L=x&&L[x]||L["@@iterator"],typeof L=="function"?L:null)}var M={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,T={};function A(L,J,Me){this.props=L,this.context=J,this.refs=T,this.updater=Me||M}A.prototype.isReactComponent={},A.prototype.setState=function(L,J){if(typeof L!="object"&&typeof L!="function"&&L!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,L,J,"setState")},A.prototype.forceUpdate=function(L){this.updater.enqueueForceUpdate(this,L,"forceUpdate")};function U(){}U.prototype=A.prototype;function C(L,J,Me){this.props=L,this.context=J,this.refs=T,this.updater=Me||M}var P=C.prototype=new U;P.constructor=C,S(P,A.prototype),P.isPureReactComponent=!0;var F=Array.isArray;function b(){}var w={H:null,A:null,T:null,S:null},z=Object.prototype.hasOwnProperty;function B(L,J,Me){var Ae=Me.ref;return{$$typeof:o,type:L,key:J,ref:Ae!==void 0?Ae:null,props:Me}}function q(L,J){return B(L.type,J,L.props)}function Q(L){return typeof L=="object"&&L!==null&&L.$$typeof===o}function ae(L){var J={"=":"=0",":":"=2"};return"$"+L.replace(/[=:]/g,function(Me){return J[Me]})}var G=/\/+/g;function $(L,J){return typeof L=="object"&&L!==null&&L.key!=null?ae(""+L.key):J.toString(36)}function V(L){switch(L.status){case"fulfilled":return L.value;case"rejected":throw L.reason;default:switch(typeof L.status=="string"?L.then(b,b):(L.status="pending",L.then(function(J){L.status==="pending"&&(L.status="fulfilled",L.value=J)},function(J){L.status==="pending"&&(L.status="rejected",L.reason=J)})),L.status){case"fulfilled":return L.value;case"rejected":throw L.reason}}throw L}function k(L,J,Me,Ae,Se){var De=typeof L;(De==="undefined"||De==="boolean")&&(L=null);var Ze=!1;if(L===null)Ze=!0;else switch(De){case"bigint":case"string":case"number":Ze=!0;break;case"object":switch(L.$$typeof){case o:case e:Ze=!0;break;case g:return Ze=L._init,k(Ze(L._payload),J,Me,Ae,Se)}}if(Ze)return Se=Se(L),Ze=Ae===""?"."+$(L,0):Ae,F(Se)?(Me="",Ze!=null&&(Me=Ze.replace(G,"$&/")+"/"),k(Se,J,Me,"",function(gt){return gt})):Se!=null&&(Q(Se)&&(Se=q(Se,Me+(Se.key==null||L&&L.key===Se.key?"":(""+Se.key).replace(G,"$&/")+"/")+Ze)),J.push(Se)),1;Ze=0;var Re=Ae===""?".":Ae+":";if(F(L))for(var Ve=0;Ve<L.length;Ve++)Ae=L[Ve],De=Re+$(Ae,Ve),Ze+=k(Ae,J,Me,De,Se);else if(Ve=E(L),typeof Ve=="function")for(L=Ve.call(L),Ve=0;!(Ae=L.next()).done;)Ae=Ae.value,De=Re+$(Ae,Ve++),Ze+=k(Ae,J,Me,De,Se);else if(De==="object"){if(typeof L.then=="function")return k(V(L),J,Me,Ae,Se);throw J=String(L),Error("Objects are not valid as a React child (found: "+(J==="[object Object]"?"object with keys {"+Object.keys(L).join(", ")+"}":J)+"). If you meant to render a collection of children, use an array instead.")}return Ze}function se(L,J,Me){if(L==null)return L;var Ae=[],Se=0;return k(L,Ae,"","",function(De){return J.call(Me,De,Se++)}),Ae}function ne(L){if(L._status===-1){var J=L._result,Me=J();Me.then(function(Ae){(L._status===0||L._status===-1)&&(L._status=1,L._result=Ae,Me.status===void 0&&(Me.status="fulfilled",Me.value=Ae))},function(Ae){(L._status===0||L._status===-1)&&(L._status=2,L._result=Ae,Me.status===void 0&&(Me.status="rejected",Me.reason=Ae))}),L._status===-1&&(L._status=0,L._result=Me)}if(L._status===1)return L._result.default;throw L._result}var ue=typeof reportError=="function"?reportError:function(L){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var J=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof L=="object"&&L!==null&&typeof L.message=="string"?String(L.message):String(L),error:L});if(!window.dispatchEvent(J))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",L);return}console.error(L)};function ye(L){var J=w.T,Me={};Me.types=J!==null?J.types:null,w.T=Me;try{var Ae=L(),Se=w.S;Se!==null&&Se(Me,Ae),typeof Ae=="object"&&Ae!==null&&typeof Ae.then=="function"&&Ae.then(b,ue)}catch(De){ue(De)}finally{J!==null&&Me.types!==null&&(J.types=Me.types),w.T=J}}function He(L){var J=w.T;if(J!==null){var Me=J.types;Me===null?J.types=[L]:Me.indexOf(L)===-1&&Me.push(L)}else ye(He.bind(null,L))}var et={map:se,forEach:function(L,J,Me){se(L,function(){J.apply(this,arguments)},Me)},count:function(L){var J=0;return se(L,function(){J++}),J},toArray:function(L){return se(L,function(J){return J})||[]},only:function(L){if(!Q(L))throw Error("React.Children.only expected to receive a single React element child.");return L}};return pt.Activity=_,pt.Children=et,pt.Component=A,pt.Fragment=n,pt.Profiler=s,pt.PureComponent=C,pt.StrictMode=a,pt.Suspense=p,pt.ViewTransition=v,pt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=w,pt.__COMPILER_RUNTIME={__proto__:null,c:function(L){return w.H.useMemoCache(L)}},pt.addTransitionType=He,pt.cache=function(L){return function(){return L.apply(null,arguments)}},pt.cacheSignal=function(){return null},pt.cloneElement=function(L,J,Me){if(L==null)throw Error("The argument must be a React element, but you passed "+L+".");var Ae=S({},L.props),Se=L.key;if(J!=null)for(De in J.key!==void 0&&(Se=""+J.key),J)!z.call(J,De)||De==="key"||De==="__self"||De==="__source"||De==="ref"&&J.ref===void 0||(Ae[De]=J[De]);var De=arguments.length-2;if(De===1)Ae.children=Me;else if(1<De){for(var Ze=Array(De),Re=0;Re<De;Re++)Ze[Re]=arguments[Re+2];Ae.children=Ze}return B(L.type,Se,Ae)},pt.createContext=function(L){return L={$$typeof:c,_currentValue:L,_currentValue2:L,_threadCount:0,Provider:null,Consumer:null},L.Provider=L,L.Consumer={$$typeof:u,_context:L},L},pt.createElement=function(L,J,Me){var Ae,Se={},De=null;if(J!=null)for(Ae in J.key!==void 0&&(De=""+J.key),J)z.call(J,Ae)&&Ae!=="key"&&Ae!=="__self"&&Ae!=="__source"&&(Se[Ae]=J[Ae]);var Ze=arguments.length-2;if(Ze===1)Se.children=Me;else if(1<Ze){for(var Re=Array(Ze),Ve=0;Ve<Ze;Ve++)Re[Ve]=arguments[Ve+2];Se.children=Re}if(L&&L.defaultProps)for(Ae in Ze=L.defaultProps,Ze)Se[Ae]===void 0&&(Se[Ae]=Ze[Ae]);return B(L,De,Se)},pt.createRef=function(){return{current:null}},pt.forwardRef=function(L){return{$$typeof:d,render:L}},pt.isValidElement=Q,pt.lazy=function(L){return{$$typeof:g,_payload:{_status:-1,_result:L},_init:ne}},pt.memo=function(L,J){return{$$typeof:m,type:L,compare:J===void 0?null:J}},pt.startTransition=ye,pt.unstable_useCacheRefresh=function(){return w.H.useCacheRefresh()},pt.use=function(L){return w.H.use(L)},pt.useActionState=function(L,J,Me){return w.H.useActionState(L,J,Me)},pt.useCallback=function(L,J){return w.H.useCallback(L,J)},pt.useContext=function(L){return w.H.useContext(L)},pt.useDebugValue=function(){},pt.useDeferredValue=function(L,J){return w.H.useDeferredValue(L,J)},pt.useEffect=function(L,J){return w.H.useEffect(L,J)},pt.useEffectEvent=function(L){return w.H.useEffectEvent(L)},pt.useId=function(){return w.H.useId()},pt.useImperativeHandle=function(L,J,Me){return w.H.useImperativeHandle(L,J,Me)},pt.useInsertionEffect=function(L,J){return w.H.useInsertionEffect(L,J)},pt.useLayoutEffect=function(L,J){return w.H.useLayoutEffect(L,J)},pt.useMemo=function(L,J){return w.H.useMemo(L,J)},pt.useOptimistic=function(L,J){return w.H.useOptimistic(L,J)},pt.useReducer=function(L,J,Me){return w.H.useReducer(L,J,Me)},pt.useRef=function(L){return w.H.useRef(L)},pt.useState=function(L){return w.H.useState(L)},pt.useSyncExternalStore=function(L,J,Me){return w.H.useSyncExternalStore(L,J,Me)},pt.useTransition=function(){return w.H.useTransition()},pt.version="19.3.1",pt}var uy;function _g(){return uy||(uy=1,xm.exports=EA()),xm.exports}var be=_g(),Sm={exports:{}},Ou={},ym={exports:{}},Mm={};var cy;function TA(){return cy||(cy=1,(function(o){function e(V,k){var se=V.length;V.push(k);e:for(;0<se;){var ne=se-1>>>1,ue=V[ne];if(0<s(ue,k))V[ne]=k,V[se]=ue,se=ne;else break e}}function n(V){return V.length===0?null:V[0]}function a(V){if(V.length===0)return null;var k=V[0],se=V.pop();if(se!==k){V[0]=se;e:for(var ne=0,ue=V.length,ye=ue>>>1;ne<ye;){var He=2*(ne+1)-1,et=V[He],L=He+1,J=V[L];if(0>s(et,se))L<ue&&0>s(J,et)?(V[ne]=J,V[L]=se,ne=L):(V[ne]=et,V[He]=se,ne=He);else if(L<ue&&0>s(J,se))V[ne]=J,V[L]=se,ne=L;else break e}}return k}function s(V,k){var se=V.sortIndex-k.sortIndex;return se!==0?se:V.id-k.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;o.unstable_now=function(){return u.now()}}else{var c=Date,d=c.now();o.unstable_now=function(){return c.now()-d}}var p=[],m=[],g=1,_=null,v=3,x=!1,E=!1,M=!1,S=!1,T=typeof setTimeout=="function"?setTimeout:null,A=typeof clearTimeout=="function"?clearTimeout:null,U=typeof setImmediate<"u"?setImmediate:null;function C(V){for(var k=n(m);k!==null;){if(k.callback===null)a(m);else if(k.startTime<=V)a(m),k.sortIndex=k.expirationTime,e(p,k);else break;k=n(m)}}function P(V){if(M=!1,C(V),!E)if(n(p)!==null)E=!0,F||(F=!0,Q());else{var k=n(m);k!==null&&$(P,k.startTime-V)}}var F=!1,b=-1,w=5,z=-1;function B(){return S?!0:!(o.unstable_now()-z<w)}function q(){if(S=!1,F){var V=o.unstable_now();z=V;var k=!0;try{e:{E=!1,M&&(M=!1,A(b),b=-1),x=!0;var se=v;try{t:{for(C(V),_=n(p);_!==null&&!(_.expirationTime>V&&B());){var ne=_.callback;if(typeof ne=="function"){_.callback=null,v=_.priorityLevel;var ue=ne(_.expirationTime<=V);if(V=o.unstable_now(),typeof ue=="function"){_.callback=ue,C(V),k=!0;break t}_===n(p)&&a(p),C(V)}else a(p);_=n(p)}if(_!==null)k=!0;else{var ye=n(m);ye!==null&&$(P,ye.startTime-V),k=!1}}break e}finally{_=null,v=se,x=!1}k=void 0}}finally{k?Q():F=!1}}}var Q;if(typeof U=="function")Q=function(){U(q)};else if(typeof MessageChannel<"u"){var ae=new MessageChannel,G=ae.port2;ae.port1.onmessage=q,Q=function(){G.postMessage(null)}}else Q=function(){T(q,0)};function $(V,k){b=T(function(){V(o.unstable_now())},k)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(V){V.callback=null},o.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):w=0<V?Math.floor(1e3/V):5},o.unstable_getCurrentPriorityLevel=function(){return v},o.unstable_next=function(V){switch(v){case 1:case 2:case 3:var k=3;break;default:k=v}var se=v;v=k;try{return V()}finally{v=se}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(V,k){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var se=v;v=V;try{return k()}finally{v=se}},o.unstable_scheduleCallback=function(V,k,se){var ne=o.unstable_now();switch(typeof se=="object"&&se!==null?(se=se.delay,se=typeof se=="number"&&0<se?ne+se:ne):se=ne,V){case 1:var ue=-1;break;case 2:ue=250;break;case 5:ue=1073741823;break;case 4:ue=1e4;break;default:ue=5e3}return ue=se+ue,V={id:g++,callback:k,priorityLevel:V,startTime:se,expirationTime:ue,sortIndex:-1},se>ne?(V.sortIndex=se,e(m,V),n(p)===null&&V===n(m)&&(M?(A(b),b=-1):M=!0,$(P,se-ne))):(V.sortIndex=ue,e(p,V),E||x||(E=!0,F||(F=!0,Q()))),V},o.unstable_shouldYield=B,o.unstable_wrapCallback=function(V){var k=v;return function(){var se=v;v=k;try{return V.apply(this,arguments)}finally{v=se}}}})(Mm)),Mm}var fy;function bA(){return fy||(fy=1,ym.exports=TA()),ym.exports}var Em={exports:{}},Qn={};var dy;function AA(){if(dy)return Qn;dy=1;var o=_g();function e(g){var _="https://react.dev/errors/"+g;if(1<arguments.length){_+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)_+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+g+"; visit "+_+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function n(){}var a={d:{f:n,r:function(){throw Error(e(522))},D:n,C:n,L:n,m:n,X:n,S:n,M:n},p:0,findDOMNode:null},s=Symbol.for("react.portal"),u=Symbol.for("react.recoverable"),c=Symbol.for("react.optimistic_key");function d(g,_,v){var x=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:s,key:x==null?null:x===c?c:""+x,children:g,containerInfo:_,implementation:v}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(g,_){if(g==="font")return"";if(typeof _=="string")return _==="use-credentials"?_:""}return Qn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,Qn.browser=function(g){return{$$typeof:u,_reason:g}},Qn.createPortal=function(g,_){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!_||_.nodeType!==1&&_.nodeType!==9&&_.nodeType!==11)throw Error(e(299));return d(g,_,null,v)},Qn.flushSync=function(g){var _=p.T,v=a.p;try{if(p.T=null,a.p=2,g)return g()}finally{p.T=_,a.p=v,a.d.f()}},Qn.preconnect=function(g,_){typeof g=="string"&&(_?(_=_.crossOrigin,_=typeof _=="string"?_==="use-credentials"?_:"":void 0):_=null,a.d.C(g,_))},Qn.prefetchDNS=function(g){typeof g=="string"&&a.d.D(g)},Qn.preinit=function(g,_){if(typeof g=="string"&&_&&typeof _.as=="string"){var v=_.as,x=m(v,_.crossOrigin),E=typeof _.integrity=="string"?_.integrity:void 0,M=typeof _.fetchPriority=="string"?_.fetchPriority:void 0;v==="style"?a.d.S(g,typeof _.precedence=="string"?_.precedence:void 0,{crossOrigin:x,integrity:E,fetchPriority:M}):v==="script"&&a.d.X(g,{crossOrigin:x,integrity:E,fetchPriority:M,nonce:typeof _.nonce=="string"?_.nonce:void 0})}},Qn.preinitModule=function(g,_){if(typeof g=="string")if(typeof _=="object"&&_!==null){if(_.as==null||_.as==="script"){var v=m(_.as,_.crossOrigin);a.d.M(g,{crossOrigin:v,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}}else _==null&&a.d.M(g)},Qn.preload=function(g,_){if(typeof g=="string"&&typeof _=="object"&&_!==null&&typeof _.as=="string"){var v=_.as,x=m(v,_.crossOrigin);a.d.L(g,v,{crossOrigin:x,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,type:typeof _.type=="string"?_.type:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0,referrerPolicy:typeof _.referrerPolicy=="string"?_.referrerPolicy:void 0,imageSrcSet:typeof _.imageSrcSet=="string"?_.imageSrcSet:void 0,imageSizes:typeof _.imageSizes=="string"?_.imageSizes:void 0,media:typeof _.media=="string"?_.media:void 0})}},Qn.preloadModule=function(g,_){if(typeof g=="string")if(_){var v=m(_.as,_.crossOrigin);a.d.m(g,{as:typeof _.as=="string"&&_.as!=="script"?_.as:void 0,crossOrigin:v,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}else a.d.m(g)},Qn.requestFormReset=function(g){a.d.r(g)},Qn.unstable_batchedUpdates=function(g,_){return g(_)},Qn.useFormState=function(g,_,v){return p.H.useFormState(g,_,v)},Qn.useFormStatus=function(){return p.H.useHostTransitionStatus()},Qn.version="19.3.1",Qn}var hy;function RA(){if(hy)return Em.exports;hy=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Em.exports=AA(),Em.exports}var py;function CA(){if(py)return Ou;py=1;var o=bA(),e=_g(),n=RA();function a(t){var i="https://react.dev/errors/"+t;if(1<arguments.length){i+="?args[]="+encodeURIComponent(arguments[1]);for(var r=2;r<arguments.length;r++)i+="&args[]="+encodeURIComponent(arguments[r])}return"Minified React error #"+t+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function s(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function u(t){for(var i=t,r=i;r&&!r.alternate;)i=r,(i.flags&4098)!==0&&(t=i.return),r=i.return;for(;i.return;)i=i.return;return i.tag===3?t:null}function c(t){if(t.tag===13){var i=t.memoizedState;if(i===null&&(t=t.alternate,t!==null&&(i=t.memoizedState)),i!==null)return i.dehydrated}return null}function d(t){if(t.tag===31){var i=t.memoizedState;if(i===null&&(t=t.alternate,t!==null&&(i=t.memoizedState)),i!==null)return i.dehydrated}return null}function p(t){if(u(t)!==t)throw Error(a(188))}function m(t){var i=t.alternate;if(!i){if(i=u(t),i===null)throw Error(a(188));return i!==t?null:t}for(var r=t,l=i;;){var f=r.return;if(f===null)break;var h=f.alternate;if(h===null){if(l=f.return,l!==null){r=l;continue}break}if(f.child===h.child){for(h=f.child;h;){if(h===r)return p(f),t;if(h===l)return p(f),i;h=h.sibling}throw Error(a(188))}if(r.return!==l.return)r=f,l=h;else{for(var y=!1,N=f.child;N;){if(N===r){y=!0,r=f,l=h;break}if(N===l){y=!0,l=f,r=h;break}N=N.sibling}if(!y){for(N=h.child;N;){if(N===r){y=!0,r=h,l=f;break}if(N===l){y=!0,l=h,r=f;break}N=N.sibling}if(!y)throw Error(a(189))}}if(r.alternate!==l)throw Error(a(190))}if(r.tag!==3)throw Error(a(188));return r.stateNode.current===r?t:i}function g(t){var i=t.tag;if(i===5||i===26||i===27||i===6)return t;for(t=t.child;t!==null;){if(i=g(t),i!==null)return i;t=t.sibling}return null}function _(t,i,r,l,f,h){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&r(t,l,f,h)||(t.tag!==22||t.memoizedState===null)&&(i||t.tag!==5&&t.tag!==27)&&_(t.child,i,r,l,f,h))return!0;t=t.sibling}return!1}function v(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function x(t){var i=!1;for(t=t.return;t!==null&&(t.tag===4&&(i=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return i}function E(t){var i=[null,null],r=v(t);return r===null||M(i,t,r.child,{foundSelf:!1}),i}function M(t,i,r,l){for(;r!==null;){if(r===i)l.foundSelf=!0;else if(r.tag===5||r.tag===27||r.tag===6){if(l.foundSelf)return t[1]=r,!0;t[0]=r}else if((r.tag!==22||r.memoizedState===null)&&M(t,i,r.child,l))return!0;r=r.sibling}return!1}function S(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(a(559))}}var T=null,A=null;function U(t,i,r){return t===r?!0:t===i?(T=t,!0):!1}function C(t,i,r){return t===r?(A=t,!1):t===i?(A!==null&&(T=t),!0):!1}function P(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function F(t,i,r){for(var l=0,f=t;f;f=r(f))l++;f=0;for(var h=i;h;h=r(h))f++;for(;0<l-f;)t=r(t),l--;for(;0<f-l;)i=r(i),f--;for(;l--;){if(t===i||i!==null&&t===i.alternate)return t;t=r(t),i=r(i)}return null}var b=Object.assign,w=Symbol.for("react.element"),z=Symbol.for("react.transitional.element"),B=Symbol.for("react.portal"),q=Symbol.for("react.fragment"),Q=Symbol.for("react.strict_mode"),ae=Symbol.for("react.profiler"),G=Symbol.for("react.consumer"),$=Symbol.for("react.context"),V=Symbol.for("react.forward_ref"),k=Symbol.for("react.suspense"),se=Symbol.for("react.suspense_list"),ne=Symbol.for("react.memo"),ue=Symbol.for("react.lazy"),ye=Symbol.for("react.activity"),He=Symbol.for("react.legacy_hidden"),et=Symbol.for("react.memo_cache_sentinel"),L=Symbol.for("react.view_transition"),J=Symbol.for("react.recoverable"),Me=Symbol.iterator;function Ae(t){return t===null||typeof t!="object"?null:(t=Me&&t[Me]||t["@@iterator"],typeof t=="function"?t:null)}var Se=Symbol.for("react.client.reference");function De(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Se?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case q:return"Fragment";case ae:return"Profiler";case Q:return"StrictMode";case k:return"Suspense";case se:return"SuspenseList";case ye:return"Activity";case L:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case B:return"Portal";case $:return t.displayName||"Context";case G:return(t._context.displayName||"Context")+".Consumer";case V:var i=t.render;return t=t.displayName,t||(t=i.displayName||i.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case ne:return i=t.displayName||null,i!==null?i:De(t.type)||"Memo";case ue:i=t._payload,t=t._init;try{return De(t(i))}catch{}}return null}var Ze=Array.isArray,Re=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ve=n.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,gt={pending:!1,data:null,method:null,action:null},mt=[],Kt=-1;function Pt(t){return{current:t}}function wt(t){0>Kt||(t.current=mt[Kt],mt[Kt]=null,Kt--)}function rt(t,i){Kt++,mt[Kt]=t.current,t.current=i}var Ne=Pt(null),Ye=Pt(null),ut=Pt(null),Et=Pt(null);function lt(t,i){switch(rt(ut,i),rt(Ye,t),rt(Ne,null),i.nodeType){case 9:case 11:t=(t=i.documentElement)&&(t=t.namespaceURI)?pS(t):0;break;default:if(t=i.tagName,i=i.namespaceURI)i=pS(i),t=mS(i,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}wt(Ne),rt(Ne,t)}function j(){wt(Ne),wt(Ye),wt(ut)}function st(t){var i=t.memoizedState;i!==null&&(Jo._currentValue=i.memoizedState,rt(Et,t)),i=Ne.current;var r=mS(i,t.type);i!==r&&(rt(Ye,t),rt(Ne,r))}function Tt(t){Ye.current===t&&(wt(Ne),wt(Ye)),Et.current===t&&(wt(Et),Jo._currentValue=gt)}var bt,Le;function Lt(t){if(bt===void 0)try{throw Error()}catch(r){var i=r.stack.trim().match(/\n( *(at )?)/);bt=i&&i[1]||"",Le=-1<r.stack.indexOf(`
    at`)?" (<anonymous>)":-1<r.stack.indexOf("@")?"@unknown:0:0":""}return`
`+bt+t+Le}var it=!1;function he(t,i){if(!t||it)return"";it=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(i){var Te=function(){throw Error()};if(Object.defineProperty(Te.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Te,[])}catch(Xe){var K=Xe}Reflect.construct(t,[],Te)}else{try{Te.call()}catch(Xe){K=Xe}Te=!1;try{var le=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),Te=!0,new t}finally{Te&&(le!==void 0?Object.defineProperty(t.prototype,"props",le):delete t.prototype.props)}}}else{try{throw Error()}catch(Xe){K=Xe}(Te=t())&&typeof Te.catch=="function"&&Te.catch(function(){})}}catch(Xe){if(Xe&&K&&typeof Xe.stack=="string")return[Xe.stack,K.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var f=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");f&&f.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var h=l.DetermineComponentFrameRoot(),y=h[0],N=h[1];if(y&&N){var H=y.split(`
`),te=N.split(`
`);for(f=l=0;l<H.length&&!H[l].includes("DetermineComponentFrameRoot");)l++;for(;f<te.length&&!te[f].includes("DetermineComponentFrameRoot");)f++;if(l===H.length||f===te.length)for(l=H.length-1,f=te.length-1;1<=l&&0<=f&&H[l]!==te[f];)f--;for(;1<=l&&0<=f;l--,f--)if(H[l]!==te[f]){if(l!==1||f!==1)do if(l--,f--,0>f||H[l]!==te[f]){var ce=`
`+H[l].replace(" at new "," at ");return t.displayName&&ce.includes("<anonymous>")&&(ce=ce.replace("<anonymous>",t.displayName)),ce}while(1<=l&&0<=f);break}}}finally{it=!1,Error.prepareStackTrace=r}return(r=t?t.displayName||t.name:"")?Lt(r):""}function O(t,i){switch(t.tag){case 26:case 27:case 5:return Lt(t.type);case 16:return Lt("Lazy");case 13:return t.child!==i&&i!==null?Lt("Suspense Fallback"):Lt("Suspense");case 19:return Lt("SuspenseList");case 0:case 15:return he(t.type,!1);case 11:return he(t.type.render,!1);case 1:return he(t.type,!0);case 31:return Lt("Activity");case 30:return Lt("ViewTransition");default:return""}}function R(t){try{var i="",r=null;do i+=O(t,r),r=t,t=t.return;while(t);return i}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var Z=Object.prototype.hasOwnProperty,xe=o.unstable_scheduleCallback,ge=o.unstable_cancelCallback,Ce=o.unstable_shouldYield,Pe=o.unstable_requestPaint,de=o.unstable_now,_e=o.unstable_getCurrentPriorityLevel,Oe=o.unstable_ImmediatePriority,X=o.unstable_UserBlockingPriority,ve=o.unstable_NormalPriority,me=o.unstable_LowPriority,ze=o.unstable_IdlePriority,Ue=o.log,Be=o.unstable_setDisableYieldValue,nt=null,ot=null;function we(t){if(typeof Ue=="function"&&Be(t),ot&&typeof ot.setStrictMode=="function")try{ot.setStrictMode(nt,t)}catch{}}var Ke=Math.clz32?Math.clz32:qt,_t=Math.log,qe=Math.LN2;function qt(t){return t>>>=0,t===0?32:31-(_t(t)/qe|0)|0}var hn=256,Ri=262144,Es=4194304;function la(t){var i=t&42;if(i!==0)return i;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function co(t,i,r){var l=t.pendingLanes;if(l===0)return 0;var f=0,h=t.suspendedLanes,y=t.pingedLanes;t=t.warmLanes;var N=l&134217727;return N!==0?(l=N&~h,l!==0?f=la(l):(y&=N,y!==0?f=la(y):r||(r=N&~t,r!==0&&(f=la(r))))):(N=l&~h,N!==0?f=la(N):y!==0?f=la(y):r||(r=l&~t,r!==0&&(f=la(r)))),f===0?0:i!==0&&i!==f&&(i&h)===0&&(h=f&-f,r=i&-i,h>=r||h===32&&(r&4194048)!==0)?i:f}function wr(t,i){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&i)===0}function Hl(t,i){(i&8)!==0&&(i|=i&32);var r=t.entangledLanes;if(r!==0)for(t=t.entanglements,r&=i;0<r;){var l=31-Ke(r),f=1<<l;i|=t[l],r&=~f}return i}function Ya(t,i){switch(t){case 1:case 2:case 4:case 8:case 64:return i+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function fo(){var t=Es;return Es<<=1,(Es&62914560)===0&&(Es=4194304),t}function ho(t){for(var i=[],r=0;31>r;r++)i.push(t);return i}function Nr(t,i){t.pendingLanes|=i,i!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function po(t,i,r,l,f,h){var y=t.pendingLanes;t.pendingLanes=r,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=r,t.entangledLanes&=r,t.errorRecoveryDisabledLanes&=r,t.shellSuspendCounter=0;var N=t.entanglements,H=t.expirationTimes,te=t.hiddenUpdates;for(r=y&~r;0<r;){var ce=31-Ke(r),Te=1<<ce;N[ce]=0,H[ce]=-1;var K=te[ce];if(K!==null)for(te[ce]=null,ce=0;ce<K.length;ce++){var le=K[ce];le!==null&&(le.lane&=-536870913)}r&=~Te}l!==0&&Gl(t,l,0),h!==0&&f===0&&t.tag!==0&&(t.suspendedLanes|=h&~(y&~i))}function Gl(t,i,r){t.pendingLanes|=i,t.suspendedLanes&=~i;var l=31-Ke(i);t.entangledLanes|=i,t.entanglements[l]=t.entanglements[l]|1073741824|r&261930}function Vl(t,i){var r=t.entangledLanes|=i;for(t=t.entanglements;r;){var l=31-Ke(r),f=1<<l;f&i|t[l]&i&&(t[l]|=i),r&=~f}}function Dr(t,i){var r=i&-i;return r=(r&42)!==0?1:kl(r),(r&(t.suspendedLanes|i))!==0?0:r}function kl(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function mo(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Xl(){var t=Ve.p;return t!==0?t:(t=window.event,t===void 0?32:JS(t.type))}function yc(t,i){var r=Ve.p;try{return Ve.p=t,i()}finally{Ve.p=r}}var ua=Math.random().toString(36).slice(2),On="__reactFiber$"+ua,qn="__reactProps$"+ua,D="__reactContainer$"+ua,W="__reactEvents$"+ua,fe="__reactListeners$"+ua,re="__reactHandles$"+ua,oe="__reactResources$"+ua,Ie="__reactMarker$"+ua,je="__reactLoad$"+ua;function Fe(t){delete t[On],delete t[qn],delete t[fe],delete t[re]}function ke(t){var i;if(i=t[On])return i;for(var r=t.parentNode;r;){if(i=r[D]||r[On]){if(r=i.alternate,i.child!==null||r!==null&&r.child!==null)for(t=LS(t);t!==null;){if(r=t[On])return r;t=LS(t)}return i}t=r,r=t.parentNode}return null}function Je(t){if(t=t[On]||t[D]){var i=t.tag;if(i===5||i===6||i===13||i===31||i===26||i===27||i===3)return t}return null}function ct(t){var i=t.tag;if(i===5||i===26||i===27||i===6)return t.stateNode;throw Error(a(33))}function vt(t){var i=t[oe];return i||(i=t[oe]={hoistableStyles:new Map,hoistableScripts:new Map}),i}function Ge(t){t[Ie]=!0}function Rt(t){t[je]=void 0}var pn=new Set,Qt={};function It(t,i){mn(t,i),mn(t+"Capture",i)}function mn(t,i){for(Qt[t]=i,t=0;t<i.length;t++)pn.add(i[t])}var $e=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Bn={},Gt={};function ja(t){return Z.call(Gt,t)?!0:Z.call(Bn,t)?!1:$e.test(t)?Gt[t]=!0:(Bn[t]=!0,!1)}var dt=!1;function Ts(){var t=dt;return dt=!1,t}function Ci(t,i,r){if(ja(i))if(r===null)t.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":t.removeAttribute(i);return;case"boolean":var l=i.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){t.removeAttribute(i);return}}t.setAttribute(i,r)}}function Wi(t,i,r){if(r===null)t.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(i);return}t.setAttribute(i,r)}}function xt(t,i,r,l){if(l===null)t.removeAttribute(r);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(r);return}t.setAttributeNS(i,r,l)}}function Wt(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function fi(t){var i=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function cn(t,i,r){var l=Object.getOwnPropertyDescriptor(t.constructor.prototype,i);if(!t.hasOwnProperty(i)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var f=l.get,h=l.set;return Object.defineProperty(t,i,{configurable:!0,get:function(){return f.call(this)},set:function(y){r=""+y,h.call(this,y)}}),Object.defineProperty(t,i,{enumerable:l.enumerable}),{getValue:function(){return r},setValue:function(y){r=""+y},stopTracking:function(){t._valueTracker=null,delete t[i]}}}}function yn(t){if(!t._valueTracker){var i=fi(t)?"checked":"value";t._valueTracker=cn(t,i,""+t[i])}}function Yi(t){if(!t)return!1;var i=t._valueTracker;if(!i)return!0;var r=i.getValue(),l="";return t&&(l=fi(t)?t.checked?"true":"false":t.value),t=l,t!==r?(i.setValue(t),!0):!1}var Mc=/[\n"\\]/g;function ji(t){return t.replace(Mc,function(i){return"\\"+i.charCodeAt(0).toString(16)+" "})}function Zd(t,i,r,l,f,h,y,N){t.name="",y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"?t.type=y:t.removeAttribute("type"),i!=null?y==="number"?(i===0&&t.value===""||t.value!=i)&&(t.value=""+Wt(i)):t.value!==""+Wt(i)&&(t.value=""+Wt(i)):y!=="submit"&&y!=="reset"||t.removeAttribute("value"),i!=null?y==="number"&&t.value==i?Kd(t,Wt(t.value)):Kd(t,Wt(i)):r!=null?Kd(t,Wt(r)):l!=null&&t.removeAttribute("value"),f==null&&h!=null&&(t.defaultChecked=!!h),f!=null&&(t.checked=f&&typeof f!="function"&&typeof f!="symbol"),N!=null&&typeof N!="function"&&typeof N!="symbol"&&typeof N!="boolean"?t.name=""+Wt(N):t.removeAttribute("name")}function i_(t,i,r,l,f,h,y,N){if(h!=null&&typeof h!="function"&&typeof h!="symbol"&&typeof h!="boolean"&&(t.type=h),i!=null||r!=null){if(!(h!=="submit"&&h!=="reset"||i!=null)){yn(t);return}r=r!=null?""+Wt(r):"",i=i!=null?""+Wt(i):r,N||i===t.value||(t.value=i),t.defaultValue=i}l=l??f,l=typeof l!="function"&&typeof l!="symbol"&&!!l,t.checked=N?t.checked:!!l,t.defaultChecked=!!l,y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"&&(t.name=y),yn(t)}function Kd(t,i){t.defaultValue!==""+i&&(t.defaultValue=""+i)}function go(t,i,r,l){if(t=t.options,i){i={};for(var f=0;f<r.length;f++)i["$"+r[f]]=!0;for(r=0;r<t.length;r++)f=i.hasOwnProperty("$"+t[r].value),t[r].selected!==f&&(t[r].selected=f),f&&l&&(t[r].defaultSelected=!0)}else{for(r=""+Wt(r),i=null,f=0;f<t.length;f++){if(t[f].value===r){t[f].selected=!0,l&&(t[f].defaultSelected=!0);return}i!==null||t[f].disabled||(i=t[f])}i!==null&&(i.selected=!0)}}function a_(t,i,r){if(i!=null&&(i=""+Wt(i),i!==t.value&&(t.value=i),r==null)){t.defaultValue!==i&&(t.defaultValue=i);return}t.defaultValue=r!=null?""+Wt(r):""}function r_(t,i,r,l){if(i==null){if(l!=null){if(r!=null)throw Error(a(92));if(Ze(l)){if(1<l.length)throw Error(a(93));l=l[0]}r=l}r==null&&(r=""),i=r}r=Wt(i),t.defaultValue=r,l=t.textContent,l===r&&l!==""&&l!==null&&(t.value=l),yn(t)}function _o(t,i){if(i){var r=t.firstChild;if(r&&r===t.lastChild&&r.nodeType===3){r.nodeValue=i;return}}t.textContent=i}var G1=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function s_(t,i,r){var l=i.indexOf("--")===0;r==null||typeof r=="boolean"||r===""?l?t.setProperty(i,""):i==="float"?t.cssFloat="":t[i]="":l?t.setProperty(i,r):typeof r!="number"||r===0||G1.has(i)?i==="float"?t.cssFloat=r:t[i]=(""+r).trim():t[i]=r+"px"}function o_(t,i,r){if(i!=null&&typeof i!="object")throw Error(a(62));if(t=t.style,r!=null){for(var l in r)!r.hasOwnProperty(l)||i!=null&&i.hasOwnProperty(l)||(l.indexOf("--")===0?t.setProperty(l,""):l==="float"?t.cssFloat="":t[l]="",dt=!0);for(var f in i)l=i[f],i.hasOwnProperty(f)&&r[f]!==l&&(s_(t,f,l),dt=!0)}else for(var h in i)i.hasOwnProperty(h)&&s_(t,h,i[h])}function Qd(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var V1=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),k1=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ec(t){return k1.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Ea(){}var Jd=null;function $d(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var vo=null,xo=null;function l_(t){var i=Je(t);if(i&&(t=i.stateNode)){var r=t[qn]||null;e:switch(t=i.stateNode,i.type){case"input":if(Zd(t,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name),i=r.name,r.type==="radio"&&i!=null){for(r=t;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll('input[name="'+ji(""+i)+'"][type="radio"]'),i=0;i<r.length;i++){var l=r[i];if(l!==t&&l.form===t.form){var f=l[qn]||null;if(!f)throw Error(a(90));Zd(l,f.value,f.defaultValue,f.defaultValue,f.checked,f.defaultChecked,f.type,f.name)}}for(i=0;i<r.length;i++)l=r[i],l.form===t.form&&Yi(l)}break e;case"textarea":a_(t,r.value,r.defaultValue);break e;case"select":i=r.value,i!=null&&go(t,!!r.multiple,i,!1)}}}var eh=!1;function u_(t,i,r){if(eh)return t(i,r);eh=!0;try{var l=t(i);return l}finally{if(eh=!1,(vo!==null||xo!==null)&&(Tf(),vo&&(i=vo,t=xo,xo=vo=null,l_(i),t)))for(i=0;i<t.length;i++)l_(t[i])}}function ql(t,i){var r=t.stateNode;if(r===null)return null;var l=r[qn]||null;if(l===null)return null;r=l[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(t=t.type,l=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!l;break e;default:t=!1}if(t)return null;if(r&&typeof r!="function")throw Error(a(231,i,typeof r));return r}var Za=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),th=!1;if(Za)try{var Wl={};Object.defineProperty(Wl,"passive",{get:function(){th=!0}}),window.addEventListener("test",Wl,Wl),window.removeEventListener("test",Wl,Wl)}catch{th=!1}var Lr=null,nh=null,Tc=null;function c_(){if(Tc)return Tc;var t,i=nh,r=i.length,l,f="value"in Lr?Lr.value:Lr.textContent,h=f.length;for(t=0;t<r&&i[t]===f[t];t++);var y=r-t;for(l=1;l<=y&&i[r-l]===f[h-l];l++);return Tc=f.slice(t,1<l?1-l:void 0)}function bc(t){var i=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&i===13&&(t=13)):t=i,t===10&&(t=13),32<=t||t===13?t:0}function Ac(){return!0}function f_(){return!1}function si(t){function i(r,l,f,h,y){this._reactName=r,this._targetInst=f,this.type=l,this.nativeEvent=h,this.target=y,this.currentTarget=null;for(var N in t)t.hasOwnProperty(N)&&(r=t[N],this[N]=r?r(h):h[N]);return this.isDefaultPrevented=(h.defaultPrevented!=null?h.defaultPrevented:h.returnValue===!1)?Ac:f_,this.isPropagationStopped=f_,this}return b(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=Ac)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=Ac)},persist:function(){},isPersistent:Ac}),i}var Ur={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Rc=si(Ur),Yl=b({},Ur,{view:0,detail:0}),X1=si(Yl),ih,ah,jl,Cc=b({},Yl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:sh,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==jl&&(jl&&t.type==="mousemove"?(ih=t.screenX-jl.screenX,ah=t.screenY-jl.screenY):ah=ih=0,jl=t),ih)},movementY:function(t){return"movementY"in t?t.movementY:ah}}),d_=si(Cc),q1=b({},Cc,{dataTransfer:0}),W1=si(q1),Y1=b({},Yl,{relatedTarget:0}),rh=si(Y1),j1=b({},Ur,{animationName:0,elapsedTime:0,pseudoElement:0}),Z1=si(j1),K1=b({},Ur,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Q1=si(K1),J1=b({},Ur,{data:0}),h_=si(J1),$1={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},eT={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},tT={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function nT(t){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(t):(t=tT[t])?!!i[t]:!1}function sh(){return nT}var iT=b({},Yl,{key:function(t){if(t.key){var i=$1[t.key]||t.key;if(i!=="Unidentified")return i}return t.type==="keypress"?(t=bc(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?eT[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:sh,charCode:function(t){return t.type==="keypress"?bc(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?bc(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),aT=si(iT),rT=b({},Cc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),p_=si(rT),sT=b({},Ur,{submitter:0}),oT=si(sT),lT=b({},Yl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:sh}),uT=si(lT),cT=b({},Ur,{propertyName:0,elapsedTime:0,pseudoElement:0}),fT=si(cT),dT=b({},Cc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),hT=si(dT),pT=b({},Ur,{newState:0,oldState:0,source:0}),mT=si(pT),gT=[9,13,27,32],oh=Za&&"CompositionEvent"in window,Zl=null;Za&&"documentMode"in document&&(Zl=document.documentMode);var _T=Za&&"TextEvent"in window&&!Zl,m_=Za&&(!oh||Zl&&8<Zl&&11>=Zl),g_=" ",__=!1;function v_(t,i){switch(t){case"keyup":return gT.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function x_(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var So=!1;function vT(t,i){switch(t){case"compositionend":return x_(i);case"keypress":return i.which!==32?null:(__=!0,g_);case"textInput":return t=i.data,t===g_&&__?null:t;default:return null}}function xT(t,i){if(So)return t==="compositionend"||!oh&&v_(t,i)?(t=c_(),Tc=nh=Lr=null,So=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return m_&&i.locale!=="ko"?null:i.data;default:return null}}var ST={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function S_(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i==="input"?!!ST[t.type]:i==="textarea"}function y_(t,i,r,l){vo?xo?xo.push(l):xo=[l]:vo=l,i=Nf(i,"onChange"),0<i.length&&(r=new Rc("onChange","change",null,r,l),t.push({event:r,listeners:i}))}var Kl=null,Ql=null;function yT(t){lS(t,0)}function wc(t){var i=ct(t);if(Yi(i))return t}function M_(t,i){if(t==="change")return i}var E_=!1;if(Za){var lh;if(Za){var uh="oninput"in document;if(!uh){var T_=document.createElement("div");T_.setAttribute("oninput","return;"),uh=typeof T_.oninput=="function"}lh=uh}else lh=!1;E_=lh&&(!document.documentMode||9<document.documentMode)}function b_(){Kl&&(Kl.detachEvent("onpropertychange",A_),Ql=Kl=null)}function A_(t){if(t.propertyName==="value"&&wc(Ql)){var i=[];y_(i,Ql,t,$d(t)),u_(yT,i)}}function MT(t,i,r){t==="focusin"?(b_(),Kl=i,Ql=r,Kl.attachEvent("onpropertychange",A_)):t==="focusout"&&b_()}function ET(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return wc(Ql)}function TT(t,i){if(t==="click")return wc(i)}function bT(t,i){if(t==="input"||t==="change")return wc(i)}function AT(t,i){return t===i&&(t!==0||1/t===1/i)||t!==t&&i!==i}var wi=typeof Object.is=="function"?Object.is:AT;function Jl(t,i){if(wi(t,i))return!0;if(typeof t!="object"||t===null||typeof i!="object"||i===null)return!1;var r=Object.keys(t),l=Object.keys(i);if(r.length!==l.length)return!1;for(l=0;l<r.length;l++){var f=r[l];if(!Z.call(i,f)||!wi(t[f],i[f]))return!1}return!0}function ch(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function R_(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function C_(t,i){var r=R_(t);t=0;for(var l;r;){if(r.nodeType===3){if(l=t+r.textContent.length,t<=i&&l>=i)return{node:r,offset:i-t};t=l}e:{for(;r;){if(r.nextSibling){r=r.nextSibling;break e}r=r.parentNode}r=void 0}r=R_(r)}}function w_(t,i){return t&&i?t===i?!0:t&&t.nodeType===3?!1:i&&i.nodeType===3?w_(t,i.parentNode):"contains"in t?t.contains(i):t.compareDocumentPosition?!!(t.compareDocumentPosition(i)&16):!1:!1}function N_(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var i=ch(t.document);i instanceof t.HTMLIFrameElement;){try{var r=typeof i.contentWindow.location.href=="string"}catch{r=!1}if(r)t=i.contentWindow;else break;i=ch(t.document)}return i}function fh(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i&&(i==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||i==="textarea"||t.contentEditable==="true")}var RT=Za&&"documentMode"in document&&11>=document.documentMode,yo=null,dh=null,$l=null,hh=!1;function D_(t,i,r){var l=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;hh||yo==null||yo!==ch(l)||(l=yo,"selectionStart"in l&&fh(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),$l&&Jl($l,l)||($l=l,l=Nf(dh,"onSelect"),0<l.length&&(i=new Rc("onSelect","select",null,i,r),t.push({event:i,listeners:l}),i.target=yo)))}function bs(t,i){var r={};return r[t.toLowerCase()]=i.toLowerCase(),r["Webkit"+t]="webkit"+i,r["Moz"+t]="moz"+i,r}var Mo={animationend:bs("Animation","AnimationEnd"),animationiteration:bs("Animation","AnimationIteration"),animationstart:bs("Animation","AnimationStart"),transitionrun:bs("Transition","TransitionRun"),transitionstart:bs("Transition","TransitionStart"),transitioncancel:bs("Transition","TransitionCancel"),transitionend:bs("Transition","TransitionEnd")},ph={},L_={};Za&&(L_=document.createElement("div").style,"AnimationEvent"in window||(delete Mo.animationend.animation,delete Mo.animationiteration.animation,delete Mo.animationstart.animation),"TransitionEvent"in window||delete Mo.transitionend.transition);function As(t){if(ph[t])return ph[t];if(!Mo[t])return t;var i=Mo[t],r;for(r in i)if(i.hasOwnProperty(r)&&r in L_)return ph[t]=i[r];return t}var U_=As("animationend"),O_=As("animationiteration"),P_=As("animationstart"),CT=As("transitionrun"),wT=As("transitionstart"),NT=As("transitioncancel"),I_=As("transitionend"),F_=new Map,mh="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");mh.push("scrollEnd");function ca(t,i){F_.set(t,i),It(i,[t])}var DT=0;function Ka(t,i){if(t.name!=null&&t.name!=="auto")return t.name;if(i.autoName!==null)return i.autoName;t=pa.identifierPrefix;var r=DT++;return t="_"+t+"t_"+r.toString(32)+"_",i.autoName=t}function z_(t){if(t==null||typeof t=="string")return t;var i=null,r=Vo;if(r!==null)for(var l=0;l<r.length;l++){var f=t[r[l]];if(f!=null){if(f==="none")return"none";i=i==null?f:i+(" "+f)}}return i??t.default}function Qa(t,i){return t=z_(t),i=z_(i),i==null?t==="auto"?null:t:i==="auto"?null:i}var Nc=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var i=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(i))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Zi=[],Eo=0,gh=0;function Dc(){for(var t=Eo,i=gh=Eo=0;i<t;){var r=Zi[i];Zi[i++]=null;var l=Zi[i];Zi[i++]=null;var f=Zi[i];Zi[i++]=null;var h=Zi[i];if(Zi[i++]=null,l!==null&&f!==null){var y=l.pending;y===null?f.next=f:(f.next=y.next,y.next=f),l.pending=f}h!==0&&B_(r,f,h)}}function Lc(t,i,r,l){Zi[Eo++]=t,Zi[Eo++]=i,Zi[Eo++]=r,Zi[Eo++]=l,gh|=l,t.lanes|=l,t=t.alternate,t!==null&&(t.lanes|=l)}function _h(t,i,r,l){return Lc(t,i,r,l),Uc(t)}function Rs(t,i){return Lc(t,null,null,i),Uc(t)}function B_(t,i,r){t.lanes|=r;var l=t.alternate;l!==null&&(l.lanes|=r);for(var f=!1,h=t.return;h!==null;)h.childLanes|=r,l=h.alternate,l!==null&&(l.childLanes|=r),h.tag===22&&(t=h.stateNode,t===null||t._visibility&1||(f=!0)),t=h,h=h.return;return t.tag===3?(h=t.stateNode,f&&i!==null&&(f=31-Ke(r),t=h.hiddenUpdates,l=t[f],l===null?t[f]=[i]:l.push(i),i.lane=r|536870912),h):null}function Uc(t){if(50<yu)throw yu=0,Ef=null,Error(a(185));for(var i=t.return;i!==null;)t=i,i=t.return;return t.tag===3?t.stateNode:null}var To={};function LT(t,i,r,l){this.tag=t,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function di(t,i,r,l){return new LT(t,i,r,l)}function vh(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Ja(t,i){var r=t.alternate;return r===null?(r=di(t.tag,i,t.key,t.mode),r.elementType=t.elementType,r.type=t.type,r.stateNode=t.stateNode,r.alternate=t,t.alternate=r):(r.pendingProps=i,r.type=t.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=t.flags&1206910976,r.childLanes=t.childLanes,r.lanes=t.lanes,r.child=t.child,r.memoizedProps=t.memoizedProps,r.memoizedState=t.memoizedState,r.updateQueue=t.updateQueue,i=t.dependencies,r.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},r.sibling=t.sibling,r.index=t.index,r.ref=t.ref,r.refCleanup=t.refCleanup,r}function H_(t,i){t.flags&=1206910978;var r=t.alternate;return r===null?(t.childLanes=0,t.lanes=i,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=r.childLanes,t.lanes=r.lanes,t.child=r.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=r.memoizedProps,t.memoizedState=r.memoizedState,t.updateQueue=r.updateQueue,t.type=r.type,i=r.dependencies,t.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),t}function Oc(t,i,r,l,f,h){var y=0;if(l=t,typeof l=="function")vh(l)&&(y=1);else if(typeof l=="string")y=sA(t,r,Ne.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(l){case ye:return t=di(31,r,i,f),t.elementType=ye,t.lanes=h,t;case q:return Cs(r.children,f,h,i);case Q:y=8,f|=24;break;case ae:return t=di(12,r,i,f|2),t.elementType=ae,t.lanes=h,t;case k:return t=di(13,r,i,f),t.elementType=k,t.lanes=h,t;case se:return t=di(19,r,i,f),t.elementType=se,t.lanes=h,t;case He:case L:return t=f|32,t=di(30,r,i,t),t.elementType=L,t.lanes=h,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof l=="object"&&l!==null)switch(l.$$typeof){case $:y=10;break e;case G:y=9;break e;case V:y=11;break e;case ne:y=14;break e;case ue:y=16,l=null;break e}y=29,r=Error(a(130,t===null?"null":typeof t,"")),l=null}return i=di(y,r,i,f),i.elementType=t,i.type=l,i.lanes=h,i}function Cs(t,i,r,l){return t=di(7,t,l,i),t.lanes=r,t}function xh(t,i,r){return t=di(6,t,null,i),t.lanes=r,t}function G_(t){var i=di(18,null,null,0);return i.stateNode=t,i}function Sh(t,i,r){return i=di(4,t.children!==null?t.children:[],t.key,i),i.lanes=r,i.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},i}var V_=new WeakMap;function Ki(t,i){if(typeof t=="object"&&t!==null){var r=V_.get(t);return r!==void 0?r:(i={value:t,source:i,stack:R(i)},V_.set(t,i),i)}return{value:t,source:i,stack:R(i)}}var bo=[],Ao=0,Pc=null,eu=0,Qi=[],Ji=0,Or=null,Ta=1,ba="";function $a(t,i){bo[Ao++]=eu,bo[Ao++]=Pc,Pc=t,eu=i}function k_(t,i,r){Qi[Ji++]=Ta,Qi[Ji++]=ba,Qi[Ji++]=Or,Or=t;var l=Ta;t=ba;var f=32-Ke(l)-1;l&=~(1<<f),r+=1;var h=32-Ke(i)+f;if(30<h){var y=f-f%5;h=(l&(1<<y)-1).toString(32),l>>=y,f-=y,Ta=1<<32-Ke(i)+f|r<<f|l,ba=h+t}else Ta=1<<h|r<<f|l,ba=t}function Ic(t){t.return!==null&&($a(t,1),k_(t,1,0))}function yh(t){for(;t===Pc;)Pc=bo[--Ao],bo[Ao]=null,eu=bo[--Ao],bo[Ao]=null;for(;t===Or;)Or=Qi[--Ji],Qi[Ji]=null,ba=Qi[--Ji],Qi[Ji]=null,Ta=Qi[--Ji],Qi[Ji]=null}function X_(t,i){Qi[Ji++]=Ta,Qi[Ji++]=ba,Qi[Ji++]=Or,Ta=i.id,ba=i.overflow,Or=t}var Hn=null,ln=null,Ct=!1,Pr=null,$i=!1,Mh=Error(a(519));function Ir(t){var i=Error(a(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw tu(Ki(i,t)),Mh}function q_(t){var i=t.stateNode,r=t.type,l=t.memoizedProps;switch(i[On]=t,i[qn]=l,r){case"dialog":Dt("cancel",i),Dt("close",i);break;case"iframe":case"object":case"embed":Dt("load",i);break;case"video":case"audio":for(r=0;r<Eu.length;r++)Dt(Eu[r],i);break;case"source":Dt("error",i);break;case"img":case"image":case"link":Dt("error",i),Dt("load",i);break;case"details":Dt("toggle",i);break;case"input":Dt("invalid",i),i_(i,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":Dt("invalid",i);break;case"textarea":Dt("invalid",i),r_(i,l.value,l.defaultValue,l.children)}r=l.children,typeof r!="string"&&typeof r!="number"&&typeof r!="bigint"||i.textContent===""+r||l.suppressHydrationWarning===!0||dS(i.textContent,r)?(l.popover!=null&&(Dt("beforetoggle",i),Dt("toggle",i)),l.onScroll!=null&&Dt("scroll",i),l.onScrollEnd!=null&&Dt("scrollend",i),l.onClick!=null&&(i.onclick=Ea),i=!0):i=!1,i||Ir(t,!0)}function Fc(t){for(Hn=t.return;Hn;)switch(Hn.tag){case 5:case 31:case 13:$i=!1;return;case 27:case 3:$i=!0;return;default:Hn=Hn.return}}function Ro(t){if(t!==Hn)return!1;if(!Ct)return Fc(t),Ct=!0,!1;var i=t.tag,r;if((r=i!==3&&i!==27)&&((r=i===5)&&(r=t.type,r=!(r!=="form"&&r!=="button")||Jp(t.type,t.memoizedProps)),r=!r),r&&ln&&Ir(t),Fc(t),i===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(a(317));ln=DS(t)}else if(i===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(a(317));ln=DS(t)}else i===27?(i=ln,Jr(t.type)?(t=om,om=null,ln=t):ln=i):ln=Hn?ta(t.stateNode.nextSibling):null;return!0}function ws(){ln=Hn=null,Ct=!1}function Eh(){var t=Pr;return t!==null&&(mi===null?mi=t:mi.push.apply(mi,t),Pr=null),t}function tu(t){Pr===null?Pr=[t]:Pr.push(t)}var Th=Pt(null),Ns=null,er=null;function Fr(t,i,r){rt(Th,i._currentValue),i._currentValue=r}function tr(t){t._currentValue=Th.current,wt(Th)}function zc(t,i,r){for(;t!==null;){var l=t.alternate;if((t.childLanes&i)!==i?(t.childLanes|=i,l!==null&&(l.childLanes|=i)):l!==null&&(l.childLanes&i)!==i&&(l.childLanes|=i),t===r)break;t=t.return}}function bh(t,i,r,l){var f=t.child;for(f!==null&&(f.return=t);f!==null;){var h=f.dependencies;if(h!==null){var y=f.child;h=h.firstContext;e:for(;h!==null;){var N=h;h=f;for(var H=0;H<i.length;H++)if(N.context===i[H]){h.lanes|=r,N=h.alternate,N!==null&&(N.lanes|=r),zc(h.return,r,t),l||(y=null);break e}h=N.next}}else if(f.tag===18){if(y=f.return,y===null)throw Error(a(341));y.lanes|=r,h=y.alternate,h!==null&&(h.lanes|=r),zc(y,r,t),y=null}else f.tag===13&&f.memoizedState!==null&&f.memoizedState.dehydrated===null?(f.lanes|=r,y=f.alternate,y!==null&&(y.lanes|=r),zc(f.return,r,t),y=f.child,y=y!==null?y.sibling:null):y=f.child;if(y!==null)y.return=f;else for(y=f;y!==null;){if(y===t){y=null;break}if(f=y.sibling,f!==null){f.return=y.return,y=f;break}y=y.return}f=y}}function Ds(t,i,r,l){t=null;for(var f=i,h=!1;f!==null;){if(!h){if((f.flags&524288)!==0)h=!0;else if((f.flags&262144)!==0)break}if(f.tag===10){var y=f.alternate;if(y===null)throw Error(a(387));if(y=y.memoizedProps,y!==null){var N=f.type;wi(f.pendingProps.value,y.value)||(t!==null?t.push(N):t=[N])}}else if(f===Et.current){if(y=f.alternate,y===null)throw Error(a(387));y.memoizedState.memoizedState!==f.memoizedState.memoizedState&&(t!==null?t.push(Jo):t=[Jo])}f=f.return}return t!==null&&bh(i,t,r,l),i.flags|=262144,t!==null}function Bc(t){for(t=t.firstContext;t!==null;){if(!wi(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Ls(t){Ns=t,er=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Wn(t){return W_(Ns,t)}function Hc(t,i){return Ns===null&&Ls(t),W_(t,i)}function W_(t,i){var r=i._currentValue;if(i={context:i,memoizedValue:r,next:null},er===null){if(t===null)throw Error(a(308));er=i,t.dependencies={lanes:0,firstContext:i},t.flags|=524288}else er=er.next=i;return r}var UT=typeof AbortController<"u"?AbortController:function(){var t=[],i=this.signal={aborted:!1,addEventListener:function(r,l){t.push(l)}};this.abort=function(){i.aborted=!0,t.forEach(function(r){return r()})}},OT=o.unstable_scheduleCallback,PT=o.unstable_NormalPriority,Rn={$$typeof:$,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ah(){return{controller:new UT,data:new Map,refCount:0}}function nu(t){t.refCount--,t.refCount===0&&OT(PT,function(){t.controller.abort()})}function Y_(t,i){if((t.pendingLanes&4194048)!==0){var r=t.transitionTypes;for(r===null&&(r=t.transitionTypes=[]),t=0;t<i.length;t++){var l=i[t];r.indexOf(l)===-1&&r.push(l)}}}var iu=null;function IT(t){var i=t.transitionTypes;return t.transitionTypes=null,i}var au=null,Rh=0,Us=0,Co=null;function FT(t,i){if(au===null){var r=au=[];Rh=0,Us=kp(),Co={status:"pending",value:void 0,then:function(l){r.push(l)}}}return Rh++,i.then(j_,j_),i}function j_(){if(--Rh===0&&(iu=null,au!==null)){Co!==null&&(Co.status="fulfilled");var t=au;au=null,Us=0,Co=null;for(var i=0;i<t.length;i++)(0,t[i])()}}function zT(t,i){var r=[],l={status:"pending",value:null,reason:null,then:function(f){r.push(f)}};return t.then(function(){l.status="fulfilled",l.value=i;for(var f=0;f<r.length;f++)(0,r[f])(i)},function(f){for(l.status="rejected",l.reason=f,f=0;f<r.length;f++)(0,r[f])(void 0)}),l}var Z_=Re.S;Re.S=function(t,i){if(Gx=de(),typeof i=="object"&&i!==null&&typeof i.then=="function"&&FT(t,i),iu!==null)for(var r=Wo;r!==null;)Y_(r,iu),r=r.next;if(r=t.types,r!==null){for(var l=Wo;l!==null;)Y_(l,r),l=l.next;if(Us!==0){l=iu,l===null&&(l=iu=[]);for(var f=0;f<r.length;f++){var h=r[f];l.indexOf(h)===-1&&l.push(h)}}}Z_!==null&&Z_(t,i)};var Os=Pt(null);function Ch(){var t=Os.current;return t!==null?t:rn.pooledCache}function Gc(t,i){i===null?rt(Os,Os.current):rt(Os,i.pool)}function K_(){var t=Ch();return t===null?null:{parent:Rn._currentValue,pool:t}}var wo=Error(a(460)),wh=Error(a(474)),Vc=Error(a(542)),kc={then:function(){}};function Q_(t){return t=t.status,t==="fulfilled"||t==="rejected"}function J_(t,i,r){switch(r=t[r],r===void 0?t.push(i):r!==i&&(i.then(Ea,Ea),i=r),i.status){case"fulfilled":return i.value;case"rejected":throw t=i.reason,ev(t),t===void 0&&!("reason"in i)?Error(a(600)):t;default:if(typeof i.status=="string")i.then(Ea,Ea);else{if(t=rn,t!==null&&100<t.shellSuspendCounter)throw Error(a(482));t=i,t.status="pending",t.then(function(l){if(i.status==="pending"){var f=i;f.status="fulfilled",f.value=l}},function(l){if(i.status==="pending"){var f=i;f.status="rejected",f.reason=l}})}switch(i.status){case"fulfilled":return i.value;case"rejected":throw t=i.reason,ev(t),t}throw Is=i,wo}}function Ps(t){try{var i=t._init;return i(t._payload)}catch(r){throw r!==null&&typeof r=="object"&&typeof r.then=="function"?(Is=r,wo):r}}var Is=null;function $_(){if(Is===null)throw Error(a(459));var t=Is;return Is=null,t}function ev(t){if(t===wo||t===Vc)throw Error(a(483))}var No=null,ru=0;function Xc(t){var i=ru;return ru+=1,No===null&&(No=[]),J_(No,t,i)}function zr(t,i){i=i.props.ref,t.ref=i!==void 0?i:null}function qc(t,i){throw i.$$typeof===w?Error(a(525)):(t=Object.prototype.toString.call(i),Error(a(31,t==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":t)))}function tv(t){function i(ee,Y){if(t){var ie=ee.deletions;ie===null?(ee.deletions=[Y],ee.flags|=16):ie.push(Y)}}function r(ee,Y){if(!t)return null;for(;Y!==null;)i(ee,Y),Y=Y.sibling;return null}function l(ee){for(var Y=new Map;ee!==null;)ee.key===null?Y.set(ee.index,ee):Y.set(ee.key,ee),ee=ee.sibling;return Y}function f(ee,Y){return ee=Ja(ee,Y),ee.index=0,ee.sibling=null,ee}function h(ee,Y,ie){return ee.index=ie,t?(ie=ee.alternate,ie!==null?(ie=ie.index,ie<Y?(ee.flags|=2,Y):ie):(ee.flags|=134217730,Y)):(ee.flags|=1048576,Y)}function y(ee){return t&&ee.alternate===null&&(ee.flags|=134217730),ee}function N(ee,Y,ie,Ee){return Y===null||Y.tag!==6?(Y=xh(ie,ee.mode,Ee),Y.return=ee,Y):(Y=f(Y,ie),Y.return=ee,Y)}function H(ee,Y,ie,Ee){var Qe=ie.type;return Qe===q?(ee=ce(ee,Y,ie.props.children,Ee,ie.key),zr(ee,ie),ee):Y!==null&&(Y.elementType===Qe||typeof Qe=="object"&&Qe!==null&&Qe.$$typeof===ue&&Ps(Qe)===Y.type)?(Y=f(Y,ie.props),zr(Y,ie),Y.return=ee,Y):(Y=Oc(ie.type,ie.key,ie.props,null,ee.mode,Ee),zr(Y,ie),Y.return=ee,Y)}function te(ee,Y,ie,Ee){return Y===null||Y.tag!==4||Y.stateNode.containerInfo!==ie.containerInfo||Y.stateNode.implementation!==ie.implementation?(Y=Sh(ie,ee.mode,Ee),Y.return=ee,Y):(Y=f(Y,ie.children||[]),Y.return=ee,Y)}function ce(ee,Y,ie,Ee,Qe){return Y===null||Y.tag!==7?(Y=Cs(ie,ee.mode,Ee,Qe),Y.return=ee,Y):(Y=f(Y,ie),Y.return=ee,Y)}function Te(ee,Y,ie){if(typeof Y=="string"&&Y!==""||typeof Y=="number"||typeof Y=="bigint")return Y=xh(""+Y,ee.mode,ie),Y.return=ee,Y;if(typeof Y=="object"&&Y!==null){switch(Y.$$typeof){case z:return ie=Oc(Y.type,Y.key,Y.props,null,ee.mode,ie),zr(ie,Y),ie.return=ee,ie;case B:return Y=Sh(Y,ee.mode,ie),Y.return=ee,Y;case ue:return Y=Ps(Y),Te(ee,Y,ie)}if(Ze(Y)||Ae(Y))return Y=Cs(Y,ee.mode,ie,null),Y.return=ee,Y;if(typeof Y.then=="function")return Te(ee,Xc(Y),ie);if(Y.$$typeof===$)return Te(ee,Hc(ee,Y),ie);qc(ee,Y)}return null}function K(ee,Y,ie,Ee){var Qe=Y!==null?Y.key:null;if(typeof ie=="string"&&ie!==""||typeof ie=="number"||typeof ie=="bigint")return Qe!==null?null:N(ee,Y,""+ie,Ee);if(typeof ie=="object"&&ie!==null){switch(ie.$$typeof){case z:return ie.key===Qe?H(ee,Y,ie,Ee):null;case B:return ie.key===Qe?te(ee,Y,ie,Ee):null;case ue:return ie=Ps(ie),K(ee,Y,ie,Ee)}if(Ze(ie)||Ae(ie))return Qe!==null?null:ce(ee,Y,ie,Ee,null);if(typeof ie.then=="function")return K(ee,Y,Xc(ie),Ee);if(ie.$$typeof===$)return K(ee,Y,Hc(ee,ie),Ee);qc(ee,ie)}return null}function le(ee,Y,ie,Ee,Qe){if(typeof Ee=="string"&&Ee!==""||typeof Ee=="number"||typeof Ee=="bigint")return ee=ee.get(ie)||null,N(Y,ee,""+Ee,Qe);if(typeof Ee=="object"&&Ee!==null){switch(Ee.$$typeof){case z:return ee=ee.get(Ee.key===null?ie:Ee.key)||null,H(Y,ee,Ee,Qe);case B:return ee=ee.get(Ee.key===null?ie:Ee.key)||null,te(Y,ee,Ee,Qe);case ue:return Ee=Ps(Ee),le(ee,Y,ie,Ee,Qe)}if(Ze(Ee)||Ae(Ee))return ee=ee.get(ie)||null,ce(Y,ee,Ee,Qe,null);if(typeof Ee.then=="function")return le(ee,Y,ie,Xc(Ee),Qe);if(Ee.$$typeof===$)return le(ee,Y,ie,Hc(Y,Ee),Qe);qc(Y,Ee)}return null}function Xe(ee,Y,ie,Ee){for(var Qe=null,Ot=null,at=Y,ft=Y=0,Nn=null;at!==null&&ft<ie.length;ft++){at.index>ft?(Nn=at,at=null):Nn=at.sibling;var Vt=K(ee,at,ie[ft],Ee);if(Vt===null){at===null&&(at=Nn);break}t&&at&&Vt.alternate===null&&i(ee,at),Y=h(Vt,Y,ft),Ot===null?Qe=Vt:Ot.sibling=Vt,Ot=Vt,at=Nn}if(ft===ie.length)return r(ee,at),Ct&&$a(ee,ft),Qe;if(at===null){for(;ft<ie.length;ft++)at=Te(ee,ie[ft],Ee),at!==null&&(Y=h(at,Y,ft),Ot===null?Qe=at:Ot.sibling=at,Ot=at);return Ct&&$a(ee,ft),Qe}for(at=l(at);ft<ie.length;ft++)Nn=le(at,ee,ft,ie[ft],Ee),Nn!==null&&(t&&(Vt=Nn.alternate,Vt!==null&&at.delete(Vt.key===null?ft:Vt.key)),Y=h(Nn,Y,ft),Ot===null?Qe=Nn:Ot.sibling=Nn,Ot=Nn);return t&&at.forEach(function(is){return i(ee,is)}),Ct&&$a(ee,ft),Qe}function tt(ee,Y,ie,Ee){if(ie==null)throw Error(a(151));for(var Qe=null,Ot=null,at=Y,ft=Y=0,Nn=null,Vt=ie.next();at!==null&&!Vt.done;ft++,Vt=ie.next()){at.index>ft?(Nn=at,at=null):Nn=at.sibling;var is=K(ee,at,Vt.value,Ee);if(is===null){at===null&&(at=Nn);break}t&&at&&is.alternate===null&&i(ee,at),Y=h(is,Y,ft),Ot===null?Qe=is:Ot.sibling=is,Ot=is,at=Nn}if(Vt.done)return r(ee,at),Ct&&$a(ee,ft),Qe;if(at===null){for(;!Vt.done;ft++,Vt=ie.next())Vt=Te(ee,Vt.value,Ee),Vt!==null&&(Y=h(Vt,Y,ft),Ot===null?Qe=Vt:Ot.sibling=Vt,Ot=Vt);return Ct&&$a(ee,ft),Qe}for(at=l(at);!Vt.done;ft++,Vt=ie.next())Vt=le(at,ee,ft,Vt.value,Ee),Vt!==null&&(t&&(Nn=Vt.alternate,Nn!==null&&at.delete(Nn.key===null?ft:Nn.key)),Y=h(Vt,Y,ft),Ot===null?Qe=Vt:Ot.sibling=Vt,Ot=Vt);return t&&at.forEach(function(vA){return i(ee,vA)}),Ct&&$a(ee,ft),Qe}function Mt(ee,Y,ie,Ee){if(typeof ie=="object"&&ie!==null&&ie.type===q&&ie.key===null&&ie.props.ref===void 0&&(ie=ie.props.children),typeof ie=="object"&&ie!==null){switch(ie.$$typeof){case z:e:{for(var Qe=ie.key;Y!==null;){if(Y.key===Qe){if(Qe=ie.type,Qe===q){if(Y.tag===7){r(ee,Y.sibling),Ee=f(Y,ie.props.children),zr(Ee,ie),Ee.return=ee,ee=Ee;break e}}else if(Y.elementType===Qe||typeof Qe=="object"&&Qe!==null&&Qe.$$typeof===ue&&Ps(Qe)===Y.type){r(ee,Y.sibling),Ee=f(Y,ie.props),zr(Ee,ie),Ee.return=ee,ee=Ee;break e}r(ee,Y);break}else i(ee,Y);Y=Y.sibling}ie.type===q?(Ee=Cs(ie.props.children,ee.mode,Ee,ie.key),zr(Ee,ie),Ee.return=ee,ee=Ee):(Ee=Oc(ie.type,ie.key,ie.props,null,ee.mode,Ee),zr(Ee,ie),Ee.return=ee,ee=Ee)}return y(ee);case B:e:{for(Qe=ie.key;Y!==null;){if(Y.key===Qe)if(Y.tag===4&&Y.stateNode.containerInfo===ie.containerInfo&&Y.stateNode.implementation===ie.implementation){r(ee,Y.sibling),Ee=f(Y,ie.children||[]),Ee.return=ee,ee=Ee;break e}else{r(ee,Y);break}else i(ee,Y);Y=Y.sibling}Ee=Sh(ie,ee.mode,Ee),Ee.return=ee,ee=Ee}return y(ee);case ue:return ie=Ps(ie),Mt(ee,Y,ie,Ee)}if(Ze(ie))return Xe(ee,Y,ie,Ee);if(Ae(ie)){if(Qe=Ae(ie),typeof Qe!="function")throw Error(a(150));return ie=Qe.call(ie),tt(ee,Y,ie,Ee)}if(typeof ie.then=="function")return Mt(ee,Y,Xc(ie),Ee);if(ie.$$typeof===$)return Mt(ee,Y,Hc(ee,ie),Ee);qc(ee,ie)}return typeof ie=="string"&&ie!==""||typeof ie=="number"||typeof ie=="bigint"?(ie=""+ie,Y!==null&&Y.tag===6?(r(ee,Y.sibling),Ee=f(Y,ie),Ee.return=ee,ee=Ee):(r(ee,Y),Ee=xh(ie,ee.mode,Ee),Ee.return=ee,ee=Ee),y(ee)):r(ee,Y)}return function(ee,Y,ie,Ee){try{ru=0;var Qe=Mt(ee,Y,ie,Ee);return No=null,Qe}catch(at){if(at===wo||at===Vc)throw at;var Ot=di(29,at,null,ee.mode);return Ot.lanes=Ee,Ot.return=ee,Ot}}}var Fs=tv(!0),nv=tv(!1),Br=!1;function Nh(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Dh(t,i){t=t.updateQueue,i.updateQueue===t&&(i.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Hr(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Gr(t,i,r){var l=t.updateQueue;if(l===null)return null;if(l=l.shared,(Yt&2)!==0){var f=l.pending;return f===null?i.next=i:(i.next=f.next,f.next=i),l.pending=i,i=Uc(t),B_(t,null,r),i}return Lc(t,l,i,r),Uc(t)}function su(t,i,r){if(i=i.updateQueue,i!==null&&(i=i.shared,(r&4194048)!==0)){var l=i.lanes;l&=t.pendingLanes,r|=l,i.lanes=r,Vl(t,r)}}function Lh(t,i){var r=t.updateQueue,l=t.alternate;if(l!==null&&(l=l.updateQueue,r===l)){var f=null,h=null;if(r=r.firstBaseUpdate,r!==null){do{var y={lane:r.lane,tag:r.tag,payload:r.payload,callback:null,next:null};h===null?f=h=y:h=h.next=y,r=r.next}while(r!==null);h===null?f=h=i:h=h.next=i}else f=h=i;r={baseState:l.baseState,firstBaseUpdate:f,lastBaseUpdate:h,shared:l.shared,callbacks:l.callbacks},t.updateQueue=r;return}t=r.lastBaseUpdate,t===null?r.firstBaseUpdate=i:t.next=i,r.lastBaseUpdate=i}var Uh=!1;function ou(){if(Uh){var t=Co;if(t!==null)throw t}}function lu(t,i,r,l){Uh=!1;var f=t.updateQueue;Br=!1;var h=f.firstBaseUpdate,y=f.lastBaseUpdate,N=f.shared.pending;if(N!==null){f.shared.pending=null;var H=N,te=H.next;H.next=null,y===null?h=te:y.next=te,y=H;var ce=t.alternate;ce!==null&&(ce=ce.updateQueue,N=ce.lastBaseUpdate,N!==y&&(N===null?ce.firstBaseUpdate=te:N.next=te,ce.lastBaseUpdate=H))}if(h!==null){var Te=f.baseState;y=0,ce=te=H=null,N=h;do{var K=N.lane&-536870913,le=K!==N.lane;if(le?(Ut&K)===K:(l&K)===K){K!==0&&K===Us&&(Uh=!0),ce!==null&&(ce=ce.next={lane:0,tag:N.tag,payload:N.payload,callback:null,next:null});e:{var Xe=t,tt=N;K=i;var Mt=r;switch(tt.tag){case 1:if(Xe=tt.payload,typeof Xe=="function"){Te=Xe.call(Mt,Te,K);break e}Te=Xe;break e;case 3:Xe.flags=Xe.flags&-65537|128;case 0:if(Xe=tt.payload,K=typeof Xe=="function"?Xe.call(Mt,Te,K):Xe,K==null)break e;Te=b({},Te,K);break e;case 2:Br=!0}}K=N.callback,K!==null&&(t.flags|=64,le&&(t.flags|=8192),le=f.callbacks,le===null?f.callbacks=[K]:le.push(K))}else le={lane:K,tag:N.tag,payload:N.payload,callback:N.callback,next:null},ce===null?(te=ce=le,H=Te):ce=ce.next=le,y|=K;if(N=N.next,N===null){if(N=f.shared.pending,N===null)break;le=N,N=le.next,le.next=null,f.lastBaseUpdate=le,f.shared.pending=null}}while(!0);ce===null&&(H=Te),f.baseState=H,f.firstBaseUpdate=te,f.lastBaseUpdate=ce,h===null&&(f.shared.lanes=0),jr|=y,t.lanes=y,t.memoizedState=Te}}function iv(t,i){if(typeof t!="function")throw Error(a(191,t));t.call(i)}function av(t,i){var r=t.callbacks;if(r!==null)for(t.callbacks=null,t=0;t<r.length;t++)iv(r[t],i)}var Vr=Pt(null),Wc=Pt(0);function rv(t,i){t=sr,rt(Wc,t),rt(Vr,i),sr=t|i.baseLanes}function Oh(){rt(Wc,sr),rt(Vr,Vr.current)}function Ph(){sr=Wc.current,wt(Vr),wt(Wc)}var Yn=Pt(null),ti=null;function kr(t){var i=t.alternate;rt(jn,jn.current&1),rt(Yn,t),ti===null&&(i===null||Vr.current!==null||i.memoizedState!==null)&&(ti=t)}function Ih(t){rt(jn,jn.current),rt(Yn,t),ti===null&&(ti=t)}function sv(t){t.tag===22?(rt(jn,jn.current),rt(Yn,t),ti===null&&(ti=t)):Xr()}function Xr(){rt(jn,jn.current),rt(Yn,Yn.current)}function Ni(t){wt(Yn),ti===t&&(ti=null),wt(jn)}var jn=Pt(0);function uu(t,i){rt(Yn,Yn.current),rt(jn,i)}function Fh(t){wt(jn),wt(Yn),ti===t&&(ti=null)}function Yc(t){for(var i=t;i!==null;){if(i.tag===13){var r=i.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||rm(r)||sm(r)))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!=="independent"){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var nr=0,yt=null,nn=null,Cn=null,jc=!1,Do=!1,zs=!1,Zc=0,cu=0,Lo=null,BT=0;function Mn(){throw Error(a(321))}function zh(t,i){if(i===null)return!1;for(var r=0;r<i.length&&r<t.length;r++)if(!wi(t[r],i[r]))return!1;return!0}function Bh(t,i,r,l,f,h){return nr=h,yt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Re.H=t===null||t.memoizedState===null?kv:Xv,zs=!1,h=r(l,f),zs=!1,Do&&(h=lv(i,r,l,f)),ov(t),h}function ov(t){Re.H=nf;var i=nn!==null&&nn.next!==null;if(nr=0,Cn=nn=yt=null,jc=!1,cu=0,Lo=null,i)throw Error(a(300));t===null||wn||(t=t.dependencies,t!==null&&Bc(t)&&(wn=!0))}function lv(t,i,r,l){yt=t;var f=0;do{if(Do&&(Lo=null),cu=0,Do=!1,25<=f)throw Error(a(301));if(f+=1,Cn=nn=null,t.updateQueue!=null){var h=t.updateQueue;h.lastEffect=null,h.events=null,h.stores=null,h.memoCache!=null&&(h.memoCache.index=0)}Re.H=YT,h=i(r,l)}while(Do);return h}function HT(){var t=Re.H,i=t.useState()[0];return i=typeof i.then=="function"?fu(i):i,t=t.useState()[0],(nn!==null?nn.memoizedState:null)!==t&&(yt.flags|=1024),i}function Hh(){var t=Zc!==0;return Zc=0,t}function Gh(t,i,r){i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~r}function Vh(t){if(jc){for(t=t.memoizedState;t!==null;){var i=t.queue;i!==null&&(i.pending=null),t=t.next}jc=!1}nr=0,Cn=nn=yt=null,Do=!1,cu=Zc=0,Lo=null}function oi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Cn===null?yt.memoizedState=Cn=t:Cn=Cn.next=t,Cn}function bn(){if(nn===null){var t=yt.alternate;t=t!==null?t.memoizedState:null}else t=nn.next;var i=Cn===null?yt.memoizedState:Cn.next;if(i!==null)Cn=i,nn=t;else{if(t===null)throw yt.alternate===null?Error(a(467)):Error(a(310));nn=t,t={memoizedState:nn.memoizedState,baseState:nn.baseState,baseQueue:nn.baseQueue,queue:nn.queue,next:null},Cn===null?yt.memoizedState=Cn=t:Cn=Cn.next=t}return Cn}function Kc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function fu(t){var i=cu;return cu+=1,Lo===null&&(Lo=[]),t=J_(Lo,t,i),i=yt,(Cn===null?i.memoizedState:Cn.next)===null&&(i=i.alternate,Re.H=i===null||i.memoizedState===null?kv:Xv),t}function Qc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return fu(t);if(t.$$typeof===J)return;if(t.$$typeof===$)return Wn(t)}throw Error(a(438,String(t)))}function kh(t){var i=null,r=yt.updateQueue;if(r!==null&&(i=r.memoCache),i==null){var l=yt.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(i={data:l.data.map(function(f){return f.slice()}),index:0})))}if(i==null&&(i={data:[],index:0}),r===null&&(r=Kc(),yt.updateQueue=r),r.memoCache=i,r=i.data[i.index],r===void 0)for(r=i.data[i.index]=Array(t),l=0;l<t;l++)r[l]=et;return i.index++,r}function ir(t,i){return typeof i=="function"?i(t):i}function Jc(t){var i=bn();return Xh(i,nn,t)}function Xh(t,i,r){var l=t.queue;if(l===null)throw Error(a(311));l.lastRenderedReducer=r;var f=t.baseQueue,h=l.pending;if(h!==null){if(f!==null){var y=f.next;f.next=h.next,h.next=y}i.baseQueue=f=h,l.pending=null}if(h=t.baseState,f===null)t.memoizedState=h;else{i=f.next;var N=y=null,H=null,te=i,ce=!1;do{var Te=te.lane&-536870913;if(Te!==te.lane?(Ut&Te)===Te:(nr&Te)===Te){var K=te.revertLane;if(K===0)H!==null&&(H=H.next={lane:0,revertLane:0,gesture:null,action:te.action,hasEagerState:te.hasEagerState,eagerState:te.eagerState,next:null}),Te===Us&&(ce=!0);else if((nr&K)===K){te=te.next,K===Us&&(ce=!0);continue}else Te={lane:0,revertLane:te.revertLane,gesture:null,action:te.action,hasEagerState:te.hasEagerState,eagerState:te.eagerState,next:null},H===null?(N=H=Te,y=h):H=H.next=Te,yt.lanes|=K,jr|=K;Te=te.action,zs&&r(h,Te),h=te.hasEagerState?te.eagerState:r(h,Te)}else K={lane:Te,revertLane:te.revertLane,gesture:te.gesture,action:te.action,hasEagerState:te.hasEagerState,eagerState:te.eagerState,next:null},H===null?(N=H=K,y=h):H=H.next=K,yt.lanes|=Te,jr|=Te;te=te.next}while(te!==null&&te!==i);if(H===null?y=h:H.next=N,!wi(h,t.memoizedState)&&(wn=!0,ce&&(r=Co,r!==null)))throw r;t.memoizedState=h,t.baseState=y,t.baseQueue=H,l.lastRenderedState=h}return f===null&&(l.lanes=0),[t.memoizedState,l.dispatch]}function qh(t){var i=bn(),r=i.queue;if(r===null)throw Error(a(311));r.lastRenderedReducer=t;var l=r.dispatch,f=r.pending,h=i.memoizedState;if(f!==null){r.pending=null;var y=f=f.next;do h=t(h,y.action),y=y.next;while(y!==f);wi(h,i.memoizedState)||(wn=!0),i.memoizedState=h,i.baseQueue===null&&(i.baseState=h),r.lastRenderedState=h}return[h,l]}function uv(t,i,r){var l=yt,f=bn(),h=Ct;if(h){if(r===void 0)throw Error(a(407));r=r()}else r=i();var y=!wi((nn||f).memoizedState,r);if(y&&(f.memoizedState=r,wn=!0),f=f.queue,jh(dv.bind(null,l,f,t),[t]),t=f.getSnapshot!==i||y||Cn!==null&&(Cn.memoizedState.tag&1)!==0,Uo(t?9:8,{destroy:void 0},fv.bind(null,l,f,r,i),null),t){if(l.flags|=2048,rn===null)throw Error(a(349));h||(nr&127)!==0||cv(l,i,r)}return r}function cv(t,i,r){t.flags|=16384,t={getSnapshot:i,value:r},i=yt.updateQueue,i===null?(i=Kc(),yt.updateQueue=i,i.stores=[t]):(r=i.stores,r===null?i.stores=[t]:r.push(t))}function fv(t,i,r,l){i.value=r,i.getSnapshot=l,hv(i)&&pv(t)}function dv(t,i,r){return r(function(){hv(i)&&pv(t)})}function hv(t){var i=t.getSnapshot;t=t.value;try{var r=i();return!wi(t,r)}catch{return!0}}function pv(t){var i=Rs(t,2);i!==null&&gi(i,t,2)}function Wh(t){var i=oi();if(typeof t=="function"){var r=t;if(t=r(),zs){we(!0);try{r()}finally{we(!1)}}}return i.memoizedState=i.baseState=t,i.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ir,lastRenderedState:t},i}function mv(t,i,r,l){return t.baseState=r,Xh(t,nn,typeof l=="function"?l:ir)}function GT(t,i,r,l,f){if(tf(t))throw Error(a(485));if(t=i.action,t!==null){var h={payload:f,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(y){h.listeners.push(y)}};Re.T!==null?r(!0):h.isTransition=!1,l(h),r=i.pending,r===null?(h.next=i.pending=h,gv(i,h)):(h.next=r.next,i.pending=r.next=h)}}function gv(t,i){var r=i.action,l=i.payload,f=t.state;if(i.isTransition){var h=Re.T,y={};y.types=h!==null?h.types:null,Re.T=y;try{var N=r(f,l),H=Re.S;H!==null&&H(y,N),_v(t,i,N)}catch(te){Yh(t,i,te)}finally{h!==null&&y.types!==null&&(h.types=y.types),Re.T=h}}else try{h=r(f,l),_v(t,i,h)}catch(te){Yh(t,i,te)}}function _v(t,i,r){r!==null&&typeof r=="object"&&typeof r.then=="function"?r.then(function(l){vv(t,i,l)},function(l){return Yh(t,i,l)}):vv(t,i,r)}function vv(t,i,r){i.status="fulfilled",i.value=r,xv(i),t.state=r,i=t.pending,i!==null&&(r=i.next,r===i?t.pending=null:(r=r.next,i.next=r,gv(t,r)))}function Yh(t,i,r){var l=t.pending;if(t.pending=null,l!==null){l=l.next;do i.status="rejected",i.reason=r,xv(i),i=i.next;while(i!==l)}t.action=null}function xv(t){t=t.listeners;for(var i=0;i<t.length;i++)(0,t[i])()}function Sv(t,i){return i}function yv(t,i){if(Ct){var r=rn.formState;if(r!==null){e:{var l=yt;if(Ct){if(ln){t:{for(var f=ln,h=$i;f.nodeType!==8;){if(!h){f=null;break t}if(f=ta(f.nextSibling),f===null){f=null;break t}}h=f.data,f=h==="F!"||h==="F"?f:null}if(f){ln=ta(f.nextSibling),l=f.data==="F!";break e}}Ir(l)}l=!1}l&&(i=r[0])}}return r=oi(),r.memoizedState=r.baseState=i,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Sv,lastRenderedState:i},r.queue=l,r=Hv.bind(null,yt,l),l.dispatch=r,l=Wh(!1),h=$h.bind(null,yt,!1,l.queue),l=oi(),f={state:i,dispatch:null,action:t,pending:null},l.queue=f,r=GT.bind(null,yt,f,h,r),f.dispatch=r,l.memoizedState=t,[i,r,!1]}function Mv(t){var i=bn();return Ev(i,nn,t)}function Ev(t,i,r){if(i=Xh(t,i,Sv)[0],t=Jc(ir)[0],typeof i=="object"&&i!==null&&typeof i.then=="function")try{var l=fu(i)}catch(y){throw y===wo?Vc:y}else l=i;i=bn();var f=i.queue,h=f.dispatch;return r!==i.memoizedState&&(yt.flags|=2048,Uo(9,{destroy:void 0},VT.bind(null,f,r),null)),[l,h,t]}function VT(t,i){t.action=i}function Tv(t){var i=bn(),r=nn;if(r!==null)return Ev(i,r,t);bn(),i=i.memoizedState,r=bn();var l=r.queue.dispatch;return r.memoizedState=t,[i,l,!1]}function Uo(t,i,r,l){return t={tag:t,create:r,deps:l,inst:i,next:null},i=yt.updateQueue,i===null&&(i=Kc(),yt.updateQueue=i),r=i.lastEffect,r===null?i.lastEffect=t.next=t:(l=r.next,r.next=t,t.next=l,i.lastEffect=t),t}function bv(){return bn().memoizedState}function $c(t,i,r,l){var f=oi();yt.flags|=t,f.memoizedState=Uo(1|i,{destroy:void 0},r,l===void 0?null:l)}function ef(t,i,r,l){var f=bn();l=l===void 0?null:l;var h=f.memoizedState.inst;nn!==null&&l!==null&&zh(l,nn.memoizedState.deps)?f.memoizedState=Uo(i,h,r,l):(yt.flags|=t,f.memoizedState=Uo(1|i,h,r,l))}function Av(t,i){$c(8390656,8,t,i)}function jh(t,i){ef(2048,8,t,i)}function kT(t){yt.flags|=4;var i=yt.updateQueue;if(i===null)i=Kc(),yt.updateQueue=i,i.events=[t];else{var r=i.events;r===null?i.events=[t]:r.push(t)}}function Rv(t){var i=bn().memoizedState;return kT({ref:i,nextImpl:t}),function(){if((Yt&2)!==0)throw Error(a(440));return i.impl.apply(void 0,arguments)}}function Cv(t,i){return ef(4,2,t,i)}function wv(t,i){return ef(4,4,t,i)}function Nv(t,i){if(typeof i=="function"){t=t();var r=i(t);return function(){typeof r=="function"?r():i(null)}}if(i!=null)return t=t(),i.current=t,function(){i.current=null}}function Dv(t,i,r){r=r!=null?r.concat([t]):null,ef(4,4,Nv.bind(null,i,t),r)}function Zh(){}function Lv(t,i){var r=bn();i=i===void 0?null:i;var l=r.memoizedState;return i!==null&&zh(i,l[1])?l[0]:(r.memoizedState=[t,i],t)}function Uv(t,i){var r=bn();i=i===void 0?null:i;var l=r.memoizedState;if(i!==null&&zh(i,l[1]))return l[0];if(l=t(),zs){we(!0);try{t()}finally{we(!1)}}return r.memoizedState=[l,i],l}function Kh(t,i,r){return r===void 0||(nr&1073741824)!==0&&(Ut&261930)===0?t.memoizedState=i:(t.memoizedState=r,t=kx(),yt.lanes|=t,jr|=t,r)}function Ov(t,i,r,l){return wi(r,i)?r:Vr.current!==null?(t=Kh(t,r,l),wi(t,i)||(wn=!0),t):(nr&106)===0||(nr&1073741824)!==0&&(Ut&261930)===0?(wn=!0,t.memoizedState=r):(t=kx(),yt.lanes|=t,jr|=t,i)}function Pv(t,i,r,l,f){var h=Ve.p;Ve.p=h!==0&&8>h?h:8;var y=Re.T,N={};N.types=y!==null?y.types:null,Re.T=N,$h(t,!1,i,r);try{var H=f(),te=Re.S;if(te!==null&&te(N,H),H!==null&&typeof H=="object"&&typeof H.then=="function"){var ce=zT(H,l);du(t,i,ce,Oi(t))}else du(t,i,l,Oi(t))}catch(Te){du(t,i,{then:function(){},status:"rejected",reason:Te},Oi())}finally{Ve.p=h,y!==null&&N.types!==null&&(y.types=N.types),Re.T=y}}function XT(){}function Qh(t,i,r,l){if(t.tag!==5)throw Error(a(476));var f=Iv(t).queue;Pv(t,f,i,gt,r===null?XT:function(){return Fv(t),r(l)})}function Iv(t){var i=t.memoizedState;if(i!==null)return i;i={memoizedState:gt,baseState:gt,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ir,lastRenderedState:gt},next:null};var r={};return i.next={memoizedState:r,baseState:r,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ir,lastRenderedState:r},next:null},t.memoizedState=i,t=t.alternate,t!==null&&(t.memoizedState=i),i}function Fv(t){var i=Iv(t);i.next===null&&(i=t.alternate.memoizedState),du(t,i.next.queue,{},Oi())}function Jh(){return Wn(Jo)}function zv(){return bn().memoizedState}function Bv(){return bn().memoizedState}function qT(t){for(var i=t.return;i!==null;){switch(i.tag){case 24:case 3:var r=Oi();t=Hr(r);var l=Gr(i,t,r);l!==null&&(gi(l,i,r),su(l,i,r)),i={cache:Ah()},t.payload=i;return}i=i.return}}function WT(t,i,r){var l=Oi();r={lane:l,revertLane:0,gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},tf(t)?Gv(i,r):(r=_h(t,i,r,l),r!==null&&(gi(r,t,l),Vv(r,i,l)))}function Hv(t,i,r){var l=Oi();du(t,i,r,l)}function du(t,i,r,l){var f={lane:l,revertLane:0,gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null};if(tf(t))Gv(i,f);else{var h=t.alternate;if(t.lanes===0&&(h===null||h.lanes===0)&&(h=i.lastRenderedReducer,h!==null))try{var y=i.lastRenderedState,N=h(y,r);if(f.hasEagerState=!0,f.eagerState=N,wi(N,y))return Lc(t,i,f,0),rn===null&&Dc(),!1}catch{}if(r=_h(t,i,f,l),r!==null)return gi(r,t,l),Vv(r,i,l),!0}return!1}function $h(t,i,r,l){if(l={lane:2,revertLane:kp(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},tf(t)){if(i)throw Error(a(479))}else i=_h(t,r,l,2),i!==null&&gi(i,t,2)}function tf(t){var i=t.alternate;return t===yt||i!==null&&i===yt}function Gv(t,i){Do=jc=!0;var r=t.pending;r===null?i.next=i:(i.next=r.next,r.next=i),t.pending=i}function Vv(t,i,r){if((r&4194048)!==0){var l=i.lanes;l&=t.pendingLanes,r|=l,i.lanes=r,Vl(t,r)}}var nf={readContext:Wn,use:Qc,useCallback:Mn,useContext:Mn,useEffect:Mn,useImperativeHandle:Mn,useLayoutEffect:Mn,useInsertionEffect:Mn,useMemo:Mn,useReducer:Mn,useRef:Mn,useState:Mn,useDebugValue:Mn,useDeferredValue:Mn,useTransition:Mn,useSyncExternalStore:Mn,useId:Mn,useHostTransitionStatus:Mn,useFormState:Mn,useActionState:Mn,useOptimistic:Mn,useMemoCache:Mn,useCacheRefresh:Mn,useEffectEvent:Mn},kv={readContext:Wn,use:Qc,useCallback:function(t,i){return oi().memoizedState=[t,i===void 0?null:i],t},useContext:Wn,useEffect:Av,useImperativeHandle:function(t,i,r){r=r!=null?r.concat([t]):null,$c(4194308,4,Nv.bind(null,i,t),r)},useLayoutEffect:function(t,i){return $c(4194308,4,t,i)},useInsertionEffect:function(t,i){$c(4,2,t,i)},useMemo:function(t,i){var r=oi();i=i===void 0?null:i;var l=t();if(zs){we(!0);try{t()}finally{we(!1)}}return r.memoizedState=[l,i],l},useReducer:function(t,i,r){var l=oi();if(r!==void 0){var f=r(i);if(zs){we(!0);try{r(i)}finally{we(!1)}}}else f=i;return l.memoizedState=l.baseState=f,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:f},l.queue=t,t=t.dispatch=WT.bind(null,yt,t),[l.memoizedState,t]},useRef:function(t){var i=oi();return t={current:t},i.memoizedState=t},useState:function(t){t=Wh(t);var i=t.queue,r=Hv.bind(null,yt,i);return i.dispatch=r,[t.memoizedState,r]},useDebugValue:Zh,useDeferredValue:function(t,i){var r=oi();return Kh(r,t,i)},useTransition:function(){var t=Wh(!1);return t=Pv.bind(null,yt,t.queue,!0,!1),oi().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,i,r){var l=yt,f=oi();if(Ct){if(r===void 0)throw Error(a(407));r=r()}else{if(r=i(),rn===null)throw Error(a(349));(Ut&127)!==0||cv(l,i,r)}f.memoizedState=r;var h={value:r,getSnapshot:i};return f.queue=h,Av(dv.bind(null,l,h,t),[t]),l.flags|=2048,Uo(9,{destroy:void 0},fv.bind(null,l,h,r,i),null),r},useId:function(){var t=oi(),i=rn.identifierPrefix;if(Ct){var r=ba,l=Ta;r=(l&~(1<<32-Ke(l)-1)).toString(32)+r,i="_"+i+"R_"+r,r=Zc++,0<r&&(i+="H"+r.toString(32)),i+="_"}else r=BT++,i="_"+i+"r_"+r.toString(32)+"_";return t.memoizedState=i},useHostTransitionStatus:Jh,useFormState:yv,useActionState:yv,useOptimistic:function(t){var i=oi();i.memoizedState=i.baseState=t;var r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return i.queue=r,i=$h.bind(null,yt,!0,r),r.dispatch=i,[t,i]},useMemoCache:kh,useCacheRefresh:function(){return oi().memoizedState=qT.bind(null,yt)},useEffectEvent:function(t){var i=oi(),r={impl:t};return i.memoizedState=r,function(){if((Yt&2)!==0)throw Error(a(440));return r.impl.apply(void 0,arguments)}}},Xv={readContext:Wn,use:Qc,useCallback:Lv,useContext:Wn,useEffect:jh,useImperativeHandle:Dv,useInsertionEffect:Cv,useLayoutEffect:wv,useMemo:Uv,useReducer:Jc,useRef:bv,useState:function(){return Jc(ir)},useDebugValue:Zh,useDeferredValue:function(t,i){var r=bn();return Ov(r,nn.memoizedState,t,i)},useTransition:function(){var t=Jc(ir)[0],i=bn().memoizedState;return[typeof t=="boolean"?t:fu(t),i]},useSyncExternalStore:uv,useId:zv,useHostTransitionStatus:Jh,useFormState:Mv,useActionState:Mv,useOptimistic:function(t,i){var r=bn();return mv(r,nn,t,i)},useMemoCache:kh,useCacheRefresh:Bv,useEffectEvent:Rv},YT={readContext:Wn,use:Qc,useCallback:Lv,useContext:Wn,useEffect:jh,useImperativeHandle:Dv,useInsertionEffect:Cv,useLayoutEffect:wv,useMemo:Uv,useReducer:qh,useRef:bv,useState:function(){return qh(ir)},useDebugValue:Zh,useDeferredValue:function(t,i){var r=bn();return nn===null?Kh(r,t,i):Ov(r,nn.memoizedState,t,i)},useTransition:function(){var t=qh(ir)[0],i=bn().memoizedState;return[typeof t=="boolean"?t:fu(t),i]},useSyncExternalStore:uv,useId:zv,useHostTransitionStatus:Jh,useFormState:Tv,useActionState:Tv,useOptimistic:function(t,i){var r=bn();return nn!==null?mv(r,nn,t,i):(r.baseState=t,[t,r.queue.dispatch])},useMemoCache:kh,useCacheRefresh:Bv,useEffectEvent:Rv};function ep(t,i,r,l){i=t.memoizedState,r=r(l,i),r=r==null?i:b({},i,r),t.memoizedState=r,t.lanes===0&&(t.updateQueue.baseState=r)}var tp={enqueueSetState:function(t,i,r){t=t._reactInternals;var l=Oi(),f=Hr(l);f.payload=i,r!=null&&(f.callback=r),i=Gr(t,f,l),i!==null&&(gi(i,t,l),su(i,t,l))},enqueueReplaceState:function(t,i,r){t=t._reactInternals;var l=Oi(),f=Hr(l);f.tag=1,f.payload=i,r!=null&&(f.callback=r),i=Gr(t,f,l),i!==null&&(gi(i,t,l),su(i,t,l))},enqueueForceUpdate:function(t,i){t=t._reactInternals;var r=Oi(),l=Hr(r);l.tag=2,i!=null&&(l.callback=i),i=Gr(t,l,r),i!==null&&(gi(i,t,r),su(i,t,r))}};function qv(t,i,r,l,f,h,y){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(l,h,y):i.prototype&&i.prototype.isPureReactComponent?!Jl(r,l)||!Jl(f,h):!0}function Wv(t,i,r,l){t=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(r,l),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(r,l),i.state!==t&&tp.enqueueReplaceState(i,i.state,null)}function Bs(t,i){var r=i;if("ref"in i){r={};for(var l in i)l!=="ref"&&(r[l]=i[l])}if(t=t.defaultProps){r===i&&(r=b({},r));for(var f in t)r[f]===void 0&&(r[f]=t[f])}return r}function Yv(t){Nc(t)}function jv(t){console.error(t)}function Zv(t){Nc(t)}function af(t,i){try{var r=t.onUncaughtError;r(i.value,{componentStack:i.stack})}catch(l){setTimeout(function(){throw l})}}function Kv(t,i,r){try{var l=t.onCaughtError;l(r.value,{componentStack:r.stack,errorBoundary:i.tag===1?i.stateNode:null})}catch(f){setTimeout(function(){throw f})}}function np(t,i,r){return r=Hr(r),r.tag=3,r.payload={element:null},r.callback=function(){af(t,i)},r}function Qv(t){return t=Hr(t),t.tag=3,t}function Jv(t,i,r,l){var f=r.type.getDerivedStateFromError;if(typeof f=="function"){var h=l.value;t.payload=function(){return f(h)},t.callback=function(){Kv(i,r,l)}}var y=r.stateNode;y!==null&&typeof y.componentDidCatch=="function"&&(t.callback=function(){Kv(i,r,l),typeof f!="function"&&(Zr===null?Zr=new Set([this]):Zr.add(this));var N=l.stack;this.componentDidCatch(l.value,{componentStack:N!==null?N:""})})}function jT(t,i,r,l,f){if(r.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(i=r.alternate,i!==null&&Ds(i,r,f,!0),r=Yn.current,r!==null){switch(r.tag){case 31:case 13:case 19:return ti===null?bf():r.alternate===null&&En===0&&(En=3),r.flags&=-257,r.flags|=65536,r.lanes=f,l===kc?r.flags|=16384:(i=r.updateQueue,i===null?r.updateQueue=new Set([l]):i.add(l),Hp(t,l,f)),!1;case 22:return r.flags|=65536,l===kc?r.flags|=16384:(i=r.updateQueue,i===null?(i={transitions:null,markerInstances:null,retryQueue:new Set([l])},r.updateQueue=i):(r=i.retryQueue,r===null?i.retryQueue=new Set([l]):r.add(l)),Hp(t,l,f)),!1}throw Error(a(435,r.tag))}return Hp(t,l,f),bf(),!1}if(Ct)return i=Yn.current,i!==null?((i.flags&65536)===0&&(i.flags|=256),i.flags|=65536,i.lanes=f,l!==Mh&&(t=Error(a(422),{cause:l}),tu(Ki(t,r)))):(l!==Mh&&(i=Error(a(423),{cause:l}),tu(Ki(i,r))),t=t.current.alternate,t.flags|=65536,f&=-f,t.lanes|=f,l=Ki(l,r),f=np(t.stateNode,l,f),Lh(t,f),En!==4&&(En=2)),!1;var h=Error(a(520),{cause:l});if(h=Ki(h,r),Su===null?Su=[h]:Su.push(h),En!==4&&(En=2),i===null)return!0;l=Ki(l,r),r=i;do{switch(r.tag){case 3:return r.flags|=65536,t=f&-f,r.lanes|=t,t=np(r.stateNode,l,t),Lh(r,t),!1;case 1:if(i=r.type,h=r.stateNode,(r.flags&128)===0&&(typeof i.getDerivedStateFromError=="function"||h!==null&&typeof h.componentDidCatch=="function"&&(Zr===null||!Zr.has(h))))return r.flags|=65536,f&=-f,r.lanes|=f,f=Qv(f),Jv(f,t,r,l),Lh(r,f),!1;break;case 22:if(r.memoizedState!==null)return r.flags|=65536,!1}r=r.return}while(r!==null);return!1}var ip=Error(a(461)),wn=!1;function Pn(t,i,r,l){i.child=t===null?nv(i,null,r,l):Fs(i,t.child,r,l)}function $v(t,i,r,l,f){r=r.render;var h=i.ref;if("ref"in l){var y={};for(var N in l)N!=="ref"&&(y[N]=l[N])}else y=l;return Ls(i),l=Bh(t,i,r,y,h,f),N=Hh(),t!==null&&!wn?(Gh(t,i,f),ar(t,i,f)):(Ct&&N&&Ic(i),i.flags|=1,Pn(t,i,l,f),i.child)}function ex(t,i,r,l,f){if(t===null){var h=r.type;return typeof h=="function"&&!vh(h)&&h.defaultProps===void 0&&r.compare===null?(i.tag=15,i.type=h,tx(t,i,h,l,f)):(t=Oc(r.type,null,l,i,i.mode,f),t.ref=i.ref,t.return=i,i.child=t)}if(h=t.child,!fp(t,f)){var y=h.memoizedProps;if(r=r.compare,r=r!==null?r:Jl,r(y,l)&&t.ref===i.ref)return ar(t,i,f)}return i.flags|=1,t=Ja(h,l),t.ref=i.ref,t.return=i,i.child=t}function tx(t,i,r,l,f){if(t!==null){var h=t.memoizedProps;if(Jl(h,l)&&t.ref===i.ref)if(wn=!1,i.pendingProps=l=h,fp(t,f))(t.flags&131072)!==0&&(wn=!0);else return i.lanes=t.lanes,ar(t,i,f)}return ap(t,i,r,l,f)}function nx(t,i,r,l){var f=l.children,h=t!==null?t.memoizedState:null;if(t===null&&i.stateNode===null&&(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((i.flags&128)!==0){if(h=h!==null?h.baseLanes|r:r,t!==null){for(l=i.child=t.child,f=0;l!==null;)f=f|l.lanes|l.childLanes,l=l.sibling;l=f&~h}else l=0,i.child=null;return ix(t,i,h,r,l)}if((r&536870912)!==0)i.memoizedState={baseLanes:0,cachePool:null},t!==null&&Gc(i,h!==null?h.cachePool:null),h!==null?rv(i,h):Oh(),sv(i);else return l=i.lanes=536870912,ix(t,i,h!==null?h.baseLanes|r:r,r,l)}else h!==null?(Gc(i,h.cachePool),rv(i,h),Xr(),i.memoizedState=null):(t!==null&&Gc(i,null),Oh(),Xr());return Pn(t,i,f,r),i.child}function hu(t,i){return t!==null&&t.tag===22||i.stateNode!==null||(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.sibling}function ix(t,i,r,l,f){var h=Ch();return h=h===null?null:{parent:Rn._currentValue,pool:h},i.memoizedState={baseLanes:r,cachePool:h},t!==null&&Gc(i,null),Oh(),sv(i),t!==null&&Ds(t,i,l,!0),i.childLanes=f,null}function rf(t,i){return i=sf({mode:i.mode,children:i.children},t.mode),i.ref=t.ref,t.child=i,i.return=t,i}function ax(t,i,r){return Fs(i,t.child,null,r),t=rf(i,i.pendingProps),t.flags|=2,Ni(i),i.memoizedState=null,t}function ZT(t,i,r){var l=i.pendingProps,f=(i.flags&128)!==0;if(i.flags&=-129,t===null){if(Ct){if(l.mode==="hidden")return t=rf(i,l),i.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},hu(null,t);if(Ih(i),(t=ln)?(t=NS(t,$i),t=t!==null&&t.data==="&"?t:null,t!==null&&(i.memoizedState={dehydrated:t,treeContext:Or!==null?{id:Ta,overflow:ba}:null,retryLane:536870912,hydrationErrors:null},r=G_(t),r.return=i,i.child=r,Hn=i,ln=null)):t=null,t===null)throw Ir(i);return i.lanes=536870912,null}return rf(i,l)}var h=t.memoizedState;if(h!==null){var y=h.dehydrated;if(Ih(i),f)if(i.flags&256)i.flags&=-257,i=ax(t,i,r);else if(i.memoizedState!==null)i.child=t.child,i.flags|=128,i=null;else throw Error(a(558));else if(wn||Ds(t,i,r,!1),f=(r&t.childLanes)!==0,wn||f){if(Vr.current===null){if(l=rn,l!==null&&(y=Dr(l,r),y!==0&&y!==h.retryLane))throw h.retryLane=y,Rs(t,y),gi(l,t,y),ip;bf()}i=ax(t,i,r)}else t=h.treeContext,ln=ta(y.nextSibling),Hn=i,Ct=!0,Pr=null,$i=!1,t!==null&&X_(i,t),i=rf(i,l),i.flags|=134221824;return i}return t=Ja(t.child,{mode:l.mode,children:l.children}),t.ref=i.ref,i.child=t,t.return=i,t}function Oo(t,i){var r=i.ref;if(r===null)t!==null&&t.ref!==null&&(i.flags|=4194816);else{if(typeof r!="function"&&typeof r!="object")throw Error(a(284));(t===null||t.ref!==r)&&(i.flags|=4194816)}}function ap(t,i,r,l,f){return Ls(i),r=Bh(t,i,r,l,void 0,f),l=Hh(),t!==null&&!wn?(Gh(t,i,f),ar(t,i,f)):(Ct&&l&&Ic(i),i.flags|=1,Pn(t,i,r,f),i.child)}function rx(t,i,r,l,f,h){return Ls(i),i.updateQueue=null,r=lv(i,l,r,f),ov(t),l=Hh(),t!==null&&!wn?(Gh(t,i,h),ar(t,i,h)):(Ct&&l&&Ic(i),i.flags|=1,Pn(t,i,r,h),i.child)}function sx(t,i,r,l,f){if(Ls(i),i.stateNode===null){var h=To,y=r.contextType;typeof y=="object"&&y!==null&&(h=Wn(y)),h=new r(l,h),i.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,h.updater=tp,i.stateNode=h,h._reactInternals=i,h=i.stateNode,h.props=l,h.state=i.memoizedState,h.refs={},Nh(i),y=r.contextType,h.context=typeof y=="object"&&y!==null?Wn(y):To,h.state=i.memoizedState,y=r.getDerivedStateFromProps,typeof y=="function"&&(ep(i,r,y,l),h.state=i.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(y=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),y!==h.state&&tp.enqueueReplaceState(h,h.state,null),lu(i,l,h,f),ou(),h.state=i.memoizedState),typeof h.componentDidMount=="function"&&(i.flags|=4194308),l=!0}else if(t===null){h=i.stateNode;var N=i.memoizedProps,H=Bs(r,N);h.props=H;var te=h.context,ce=r.contextType;y=To,typeof ce=="object"&&ce!==null&&(y=Wn(ce));var Te=r.getDerivedStateFromProps;ce=typeof Te=="function"||typeof h.getSnapshotBeforeUpdate=="function",N=i.pendingProps!==N,ce||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(N||te!==y)&&Wv(i,h,l,y),Br=!1;var K=i.memoizedState;h.state=K,lu(i,l,h,f),ou(),te=i.memoizedState,N||K!==te||Br?(typeof Te=="function"&&(ep(i,r,Te,l),te=i.memoizedState),(H=Br||qv(i,r,H,l,K,te,y))?(ce||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount()),typeof h.componentDidMount=="function"&&(i.flags|=4194308)):(typeof h.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=l,i.memoizedState=te),h.props=l,h.state=te,h.context=y,l=H):(typeof h.componentDidMount=="function"&&(i.flags|=4194308),l=!1)}else{h=i.stateNode,Dh(t,i),y=i.memoizedProps,ce=Bs(r,y),h.props=ce,Te=i.pendingProps,K=h.context,te=r.contextType,H=To,typeof te=="object"&&te!==null&&(H=Wn(te)),N=r.getDerivedStateFromProps,(te=typeof N=="function"||typeof h.getSnapshotBeforeUpdate=="function")||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(y!==Te||K!==H)&&Wv(i,h,l,H),Br=!1,K=i.memoizedState,h.state=K,lu(i,l,h,f),ou();var le=i.memoizedState;y!==Te||K!==le||Br||t!==null&&t.dependencies!==null&&Bc(t.dependencies)?(typeof N=="function"&&(ep(i,r,N,l),le=i.memoizedState),(ce=Br||qv(i,r,ce,l,K,le,H)||t!==null&&t.dependencies!==null&&Bc(t.dependencies))?(te||typeof h.UNSAFE_componentWillUpdate!="function"&&typeof h.componentWillUpdate!="function"||(typeof h.componentWillUpdate=="function"&&h.componentWillUpdate(l,le,H),typeof h.UNSAFE_componentWillUpdate=="function"&&h.UNSAFE_componentWillUpdate(l,le,H)),typeof h.componentDidUpdate=="function"&&(i.flags|=4),typeof h.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof h.componentDidUpdate!="function"||y===t.memoizedProps&&K===t.memoizedState||(i.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||y===t.memoizedProps&&K===t.memoizedState||(i.flags|=1024),i.memoizedProps=l,i.memoizedState=le),h.props=l,h.state=le,h.context=H,l=ce):(typeof h.componentDidUpdate!="function"||y===t.memoizedProps&&K===t.memoizedState||(i.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||y===t.memoizedProps&&K===t.memoizedState||(i.flags|=1024),l=!1)}return h=l,Oo(t,i),l=(i.flags&128)!==0,h||l?(h=i.stateNode,r=l&&typeof r.getDerivedStateFromError!="function"?null:h.render(),i.flags|=1,t!==null&&l?(i.child=Fs(i,t.child,null,f),i.child=Fs(i,null,r,f)):Pn(t,i,r,f),i.memoizedState=h.state,t=i.child):t=ar(t,i,f),t}function ox(t,i,r,l){return ws(),i.flags|=256,Pn(t,i,r,l),i.child}var rp={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function sp(t){return{baseLanes:t,cachePool:K_()}}function op(t,i,r){return t=t!==null?t.childLanes&~r:0,i&&(t|=Ui),t}function lx(t,i,r){var l=i.pendingProps,f=!1,h=(i.flags&128)!==0,y;if((y=h)||(y=t!==null&&t.memoizedState===null?!1:(jn.current&2)!==0),y&&(f=!0,i.flags&=-129),y=(i.flags&32)!==0,i.flags&=-33,t===null){if(Ct){if(f?kr(i):Xr(),(t=ln)?(t=NS(t,$i),t=t!==null&&t.data!=="&"?t:null,t!==null&&(i.memoizedState={dehydrated:t,treeContext:Or!==null?{id:Ta,overflow:ba}:null,retryLane:536870912,hydrationErrors:null},r=G_(t),r.return=i,i.child=r,Hn=i,ln=null)):t=null,t===null)throw Ir(i);return sm(t)?i.lanes=32:i.lanes=536870912,null}return h=l.children,l=l.fallback,f?(Xr(),f=i.mode,h=sf({mode:"hidden",children:h},f),l=Cs(l,f,r,null),h.return=i,l.return=i,h.sibling=l,i.child=h,l=i.child,l.memoizedState=sp(r),l.childLanes=op(t,y,r),i.memoizedState=rp,hu(null,l)):(kr(i),lp(i,h))}var N=t.memoizedState;if(N!==null){var H=N.dehydrated;if(H!==null)return KT(t,i,h,y,l,H,N,r)}return f?(Xr(),f=l.fallback,h=i.mode,N=t.child,H=N.sibling,l=Ja(N,{mode:"hidden",children:l.children}),l.subtreeFlags=N.subtreeFlags&1206910976,H!==null?f=Ja(H,f):(f=Cs(f,h,r,null),f.flags|=2),f.return=i,l.return=i,l.sibling=f,i.child=l,hu(null,l),l=i.child,f=t.child.memoizedState,f===null?f=sp(r):(h=f.cachePool,h!==null?(N=Rn._currentValue,h=h.parent!==N?{parent:N,pool:N}:h):h=K_(),f={baseLanes:f.baseLanes|r,cachePool:h}),l.memoizedState=f,l.childLanes=op(t,y,r),i.memoizedState=rp,hu(t.child,l)):(kr(i),r=t.child,t=r.sibling,r=Ja(r,{mode:"visible",children:l.children}),r.return=i,r.sibling=null,t!==null&&(y=i.deletions,y===null?(i.deletions=[t],i.flags|=16):y.push(t)),i.child=r,i.memoizedState=null,r)}function lp(t,i){return i=sf({mode:"visible",children:i},t.mode),i.return=t,t.child=i}function sf(t,i){return t=di(22,t,null,i),t.lanes=0,t}function of(t,i,r){return Fs(i,t.child,null,r),t=lp(i,i.pendingProps.children),t.flags|=2,i.memoizedState=null,t}function KT(t,i,r,l,f,h,y,N){if(r)return i.flags&256?(kr(i),i.flags&=-257,of(t,i,N)):i.memoizedState!==null?(Xr(),i.child=t.child,i.flags|=128,null):(Xr(),h=f.fallback,y=i.mode,f=sf({mode:"visible",children:f.children},y),h=Cs(h,y,N,null),h.flags|=2,f.return=i,h.return=i,f.sibling=h,i.child=f,Fs(i,t.child,null,N),f=i.child,f.memoizedState=sp(N),f.childLanes=op(t,l,N),i.memoizedState=rp,hu(null,f));if(kr(i),sm(h)){if(l=h.nextSibling&&h.nextSibling.dataset,l)var H=l.dgst;return l=H,l!==""&&(f=Error(a(419)),f.stack="",f.digest=l,tu({value:f,source:null,stack:null})),of(t,i,N)}if(wn||Ds(t,i,N,!1),l=(N&t.childLanes)!==0,wn||l){if(Vr.current!==null)return of(t,i,N);if(l=rn,l!==null&&(f=Dr(l,N),f!==0&&f!==y.retryLane))throw y.retryLane=f,Rs(t,f),gi(l,t,f),ip;return rm(h)||bf(),of(t,i,N)}return rm(h)?(i.flags|=192,i.child=t.child,null):(t=y.treeContext,ln=ta(h.nextSibling),Hn=i,Ct=!0,Pr=null,$i=!1,t!==null&&X_(i,t),i=lp(i,f.children),i.flags|=134221824,i)}function ux(t,i,r){t.lanes|=i;var l=t.alternate;l!==null&&(l.lanes|=i),zc(t.return,i,r)}function cx(t){for(var i=null;t!==null;){var r=t.alternate;r!==null&&Yc(r)===null&&(i=t),t=t.sibling}return i}function lf(t,i,r,l,f,h){var y=t.memoizedState;y===null?t.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:l,tail:r,tailMode:f,treeForkCount:h}:(y.isBackwards=i,y.rendering=null,y.renderingStartTime=0,y.last=l,y.tail=r,y.tailMode=f,y.treeForkCount=h)}function up(t){var i=t.child;for(t.child=null;i!==null;){var r=i.sibling;i.sibling=t.child,t.child=i,i=r}}function cp(t,i,r){var l=i.pendingProps,f=l.revealOrder,h=l.tail;l=l.children;var y=jn.current;if(i.flags&128)return uu(i,y),null;var N=(y&2)!==0;if(N?(y=y&1|2,i.flags|=128):y&=1,uu(i,y),f==="backwards"&&t!==null?(up(t),Pn(t,i,l,r),up(t)):Pn(t,i,l,r),l=Ct?eu:0,!N&&t!==null&&(t.flags&128)!==0)e:for(t=i.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&ux(t,r,i);else if(t.tag===19)ux(t,r,i);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===i)break e;for(;t.sibling===null;){if(t.return===null||t.return===i)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(f){case"backwards":r=cx(i.child),r===null?(f=i.child,i.child=null):(f=r.sibling,r.sibling=null,up(i)),lf(i,!0,f,null,h,l);break;case"unstable_legacy-backwards":for(r=null,f=i.child,i.child=null;f!==null;){if(t=f.alternate,t!==null&&Yc(t)===null){i.child=f;break}t=f.sibling,f.sibling=r,r=f,f=t}lf(i,!0,r,null,h,l);break;case"together":lf(i,!1,null,null,void 0,l);break;case"independent":i.memoizedState=null;break;default:r=cx(i.child),r===null?(f=i.child,i.child=null):(f=r.sibling,r.sibling=null),lf(i,!1,f,r,h,l)}return i.child}function fx(t,i,r){var l=i.pendingProps;return Fr(i,i.type,l.value),Pn(t,i,l.children,r),i.child}function ar(t,i,r){if(t!==null&&(i.dependencies=t.dependencies),jr|=i.lanes,(r&i.childLanes)===0)if(t!==null){if(Ds(t,i,r,!1),(r&i.childLanes)===0)return null}else return null;if(t!==null&&i.child!==t.child)throw Error(a(153));if(i.child!==null){for(t=i.child,r=Ja(t,t.pendingProps),i.child=r,r.return=i;t.sibling!==null;)t=t.sibling,r=r.sibling=Ja(t,t.pendingProps),r.return=i;r.sibling=null}return i.child}function fp(t,i){return(t.lanes&i)!==0?!0:(t=t.dependencies,!!(t!==null&&Bc(t)))}function QT(t,i,r){switch(i.tag){case 3:lt(i,i.stateNode.containerInfo),Fr(i,Rn,t.memoizedState.cache),ws();break;case 27:case 5:st(i);break;case 4:lt(i,i.stateNode.containerInfo);break;case 10:Fr(i,i.type,i.memoizedProps.value);break;case 31:if(i.memoizedState!==null)return i.flags|=128,Ih(i),null;break;case 13:var l=i.memoizedState;if(l!==null){if(l.dehydrated!==null)return kr(i),i.flags|=128,null;l=Ds(t,i,r,!1);var f=i.child.childLanes;return l||(r&f)!==0?lx(t,i,r):(kr(i),t=ar(t,i,r),t!==null?t.sibling:null)}kr(i);break;case 19:if(i.flags&128)return cp(t,i,r);if(f=(t.flags&128)!==0,l=(r&i.childLanes)!==0,l||(Ds(t,i,r,!1),l=(r&i.childLanes)!==0),f){if(l)return cp(t,i,r);i.flags|=128}if(f=i.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),uu(i,jn.current),l)break;return null;case 22:return i.lanes=0,nx(t,i,r,i.pendingProps);case 24:Fr(i,Rn,t.memoizedState.cache)}return ar(t,i,r)}function dx(t,i,r){if(t!==null)if(t.memoizedProps!==i.pendingProps)wn=!0;else{if(!fp(t,r)&&(i.flags&128)===0)return wn=!1,QT(t,i,r);wn=(t.flags&131072)!==0}else wn=!1,Ct&&(i.flags&1048576)!==0&&k_(i,eu,i.index);switch(i.lanes=0,i.tag){case 16:e:{var l=i.pendingProps;if(t=Ps(i.elementType),i.type=t,typeof t=="function")vh(t)?(l=Bs(t,l),i.tag=1,i=sx(null,i,t,l,r)):(i.tag=0,i=ap(null,i,t,l,r));else{if(t!=null){var f=t.$$typeof;if(f===V){i.tag=11,i=$v(null,i,t,l,r);break e}else if(f===ne){i.tag=14,i=ex(null,i,t,l,r);break e}else if(f===$){i.tag=10,i.type=t,i=fx(null,i,r);break e}}throw i=De(t)||t,Error(a(306,i,""))}}return i;case 0:return ap(t,i,i.type,i.pendingProps,r);case 1:return l=i.type,f=Bs(l,i.pendingProps),sx(t,i,l,f,r);case 3:e:{if(lt(i,i.stateNode.containerInfo),t===null)throw Error(a(387));l=i.pendingProps;var h=i.memoizedState;f=h.element,Dh(t,i),lu(i,l,null,r);var y=i.memoizedState;if(l=y.cache,Fr(i,Rn,l),l!==h.cache&&bh(i,[Rn],r,!0),ou(),l=y.element,h.isDehydrated)if(h={element:l,isDehydrated:!1,cache:y.cache},i.updateQueue.baseState=h,i.memoizedState=h,i.flags&256){i=ox(t,i,l,r);break e}else if(l!==f){f=Ki(Error(a(424)),i),tu(f),i=ox(t,i,l,r);break e}else for(t=i.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,ln=ta(t.firstChild),Hn=i,Ct=!0,Pr=null,$i=!0,r=nv(i,null,l,r),i.child=r;r;)r.flags=r.flags&-3|134221824,r=r.sibling;else{if(ws(),l===f){i=ar(t,i,r);break e}Pn(t,i,l,r)}i=i.child}return i;case 26:return Oo(t,i),t===null?(r=FS(i.type,null,i.pendingProps,null))?i.memoizedState=r:Ct||(i.stateNode=gS(i.type,i.pendingProps,ut.current,i)):i.memoizedState=FS(i.type,t.memoizedProps,i.pendingProps,t.memoizedState),null;case 27:return st(i),t===null&&Ct&&(l=i.stateNode=US(i.type,i.pendingProps,ut.current),Hn=i,$i=!0,f=ln,Jr(i.type)?(om=f,ln=ta(l.firstChild)):ln=f),Pn(t,i,i.pendingProps.children,r),Oo(t,i),t===null&&(i.flags|=4194304),i.child;case 5:return t===null&&Ct&&((f=l=ln)&&(l=qb(l,i.type,i.pendingProps,$i),l!==null?(i.stateNode=l,Hn=i,ln=ta(l.firstChild),$i=!1,f=!0):f=!1),f||Ir(i)),st(i),f=i.type,h=i.pendingProps,y=t!==null?t.memoizedProps:null,l=h.children,Jp(f,h)?l=null:y!==null&&Jp(f,y)&&(i.flags|=32),i.memoizedState!==null&&(f=Bh(t,i,HT,null,null,r),Jo._currentValue=f),Oo(t,i),Pn(t,i,l,r),i.child;case 6:return t===null&&Ct&&((t=r=ln)&&(r=Wb(r,i.pendingProps,$i),r!==null?(i.stateNode=r,Hn=i,ln=null,t=!0):t=!1),t||Ir(i)),null;case 13:return lx(t,i,r);case 4:return lt(i,i.stateNode.containerInfo),l=i.pendingProps,t===null?i.child=Fs(i,null,l,r):Pn(t,i,l,r),i.child;case 11:return $v(t,i,i.type,i.pendingProps,r);case 7:return l=i.pendingProps,Oo(t,i),Pn(t,i,l,r),i.child;case 8:return Pn(t,i,i.pendingProps.children,r),i.child;case 12:return Pn(t,i,i.pendingProps.children,r),i.child;case 10:return fx(t,i,r);case 9:return f=i.type._context,l=i.pendingProps.children,Ls(i),f=Wn(f),l=l(f),i.flags|=1,Pn(t,i,l,r),i.child;case 14:return ex(t,i,i.type,i.pendingProps,r);case 15:return tx(t,i,i.type,i.pendingProps,r);case 19:return cp(t,i,r);case 31:return ZT(t,i,r);case 22:return nx(t,i,r,i.pendingProps);case 24:return Ls(i),l=Wn(Rn),t===null?(f=Ch(),f===null&&(f=rn,h=Ah(),f.pooledCache=h,h.refCount++,h!==null&&(f.pooledCacheLanes|=r),f=h),i.memoizedState={parent:l,cache:f},Nh(i),Fr(i,Rn,f)):((t.lanes&r)!==0&&(Dh(t,i),lu(i,null,null,r),ou()),f=t.memoizedState,h=i.memoizedState,f.parent!==l?(f={parent:l,cache:l},i.memoizedState=f,i.lanes===0&&(i.memoizedState=i.updateQueue.baseState=f),Fr(i,Rn,l)):(l=h.cache,Fr(i,Rn,l),l!==f.cache&&bh(i,[Rn],r,!0))),Pn(t,i,i.pendingProps.children,r),i.child;case 30:return i.stateNode===null&&(i.stateNode={autoName:null,paired:null,clones:null,ref:null}),l=i.pendingProps,l.name!=null&&l.name!=="auto"?i.flags|=t===null?18882560:18874368:Ct&&Ic(i),t!==null&&t.memoizedProps.name!==l.name?i.flags|=4194816:Oo(t,i),Pn(t,i,l.children,r),i.child;case 29:throw i.pendingProps}throw Error(a(156,i.tag))}function rr(t){t.flags|=4}function dp(t,i,r,l,f){var h;if((h=(t.mode&32)!==0)&&(h=r===null?GS(i,l):GS(i,l)&&(l.src!==r.src||l.srcSet!==r.srcSet)),h){if(t.flags|=16777216,(f&335544128)===f)if(t.stateNode.complete)t.flags|=8192;else if(Yx())t.flags|=8192;else throw Is=kc,wh}else t.flags&=-16777217}function hx(t,i){if(i.type!=="stylesheet"||(i.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!VS(i))if(Yx())t.flags|=8192;else throw Is=kc,wh}function uf(t,i){i!==null&&(t.flags|=4),t.flags&16384&&(i=t.tag!==22?fo():536870912,t.lanes|=i,Bo|=i)}function pu(t,i){if(!Ct)switch(t.tailMode){case"visible":break;case"collapsed":for(var r=t.tail,l=null;r!==null;)r.alternate!==null&&(l=r),r=r.sibling;l===null?i||t.tail===null?t.tail=null:t.tail.sibling=null:l.sibling=null;break;default:for(i=t.tail,r=null;i!==null;)i.alternate!==null&&(r=i),i=i.sibling;r===null?t.tail=null:r.sibling=null}}function un(t){var i=t.alternate!==null&&t.alternate.child===t.child,r=0,l=0;if(i)for(var f=t.child;f!==null;)r|=f.lanes|f.childLanes,l|=f.subtreeFlags&1206910976,l|=f.flags&1206910976,f.return=t,f=f.sibling;else for(f=t.child;f!==null;)r|=f.lanes|f.childLanes,l|=f.subtreeFlags,l|=f.flags,f.return=t,f=f.sibling;return t.subtreeFlags|=l,t.childLanes=r,i}function JT(t,i,r){var l=i.pendingProps;switch(yh(i),i.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return un(i),null;case 1:return un(i),null;case 3:return r=i.stateNode,l=null,t!==null&&(l=t.memoizedState.cache),i.memoizedState.cache!==l&&(i.flags|=2048),tr(Rn),j(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(t===null||t.child===null)&&(Ro(i)?rr(i):t===null||t.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,Eh())),un(i),null;case 26:var f=i.type,h=i.memoizedState;return t===null?(rr(i),h!==null?(un(i),hx(i,h)):(un(i),dp(i,f,null,l,r))):h?h!==t.memoizedState?(rr(i),un(i),hx(i,h)):(un(i),i.flags&=-16777217):(t=t.memoizedProps,t!==l&&rr(i),un(i),dp(i,f,t,l,r)),null;case 27:if(Tt(i),r=ut.current,f=i.type,t!==null&&i.stateNode!=null)t.memoizedProps!==l&&rr(i);else{if(!l){if(i.stateNode===null)throw Error(a(166));return un(i),i.subtreeFlags&=-33554433,null}t=Ne.current,Ro(i)?q_(i):(t=US(f,l,r),i.stateNode=t,rr(i))}return un(i),i.subtreeFlags&=-33554433,null;case 5:if(Tt(i),f=i.type,t!==null&&i.stateNode!=null)t.memoizedProps!==l&&rr(i);else{if(!l){if(i.stateNode===null)throw Error(a(166));return un(i),i.subtreeFlags&=-33554433,null}if(h=Ne.current,Ro(i))q_(i);else{var y=bu(ut.current);switch(h){case 1:h=y.createElementNS("http://www.w3.org/2000/svg",f);break;case 2:h=y.createElementNS("http://www.w3.org/1998/Math/MathML",f);break;default:switch(f){case"svg":h=y.createElementNS("http://www.w3.org/2000/svg",f);break;case"math":h=y.createElementNS("http://www.w3.org/1998/Math/MathML",f);break;case"script":h=y.createElement("div"),h.innerHTML="<script><\/script>",h=h.removeChild(h.firstChild);break;case"select":h=typeof l.is=="string"?y.createElement("select",{is:l.is}):y.createElement("select"),l.multiple?h.multiple=!0:l.size&&(h.size=l.size);break;default:h=typeof l.is=="string"?y.createElement(f,{is:l.is}):y.createElement(f)}}h[On]=i,h[qn]=l;e:for(y=i.child;y!==null;){if(y.tag===5||y.tag===6)h.appendChild(y.stateNode);else if(y.tag!==4&&y.tag!==27&&y.child!==null){y.child.return=y,y=y.child;continue}if(y===i)break e;for(;y.sibling===null;){if(y.return===null||y.return===i)break e;y=y.return}y.sibling.return=y.return,y=y.sibling}i.stateNode=h;e:switch(Kn(h,f,l),f){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}l&&rr(i)}}return un(i),i.subtreeFlags&=-33554433,dp(i,i.type,t===null?null:t.memoizedProps,i.pendingProps,r),null;case 6:if(t&&i.stateNode!=null)t.memoizedProps!==l&&rr(i);else{if(typeof l!="string"&&i.stateNode===null)throw Error(a(166));if(t=ut.current,Ro(i)){if(t=i.stateNode,r=i.memoizedProps,l=null,f=Hn,f!==null)switch(f.tag){case 27:case 5:l=f.memoizedProps}t[On]=i,t=!!(t.nodeValue===r||l!==null&&l.suppressHydrationWarning===!0||dS(t.nodeValue,r)),t||Ir(i,!0)}else t=bu(t).createTextNode(l),t[On]=i,i.stateNode=t}return un(i),null;case 31:if(r=i.memoizedState,t===null||t.memoizedState!==null){if(l=Ro(i),r!==null){if(t===null){if(!l)throw Error(a(318));if(t=i.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(a(557));t[On]=i}else ws(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;un(i),t=!1}else r=Eh(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=r),t=!0;if(!t)return i.flags&256?(Ni(i),i):(Ni(i),null);if((i.flags&128)!==0)throw Error(a(558))}return un(i),null;case 13:if(l=i.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(f=Ro(i),l!==null&&l.dehydrated!==null){if(t===null){if(!f)throw Error(a(318));if(f=i.memoizedState,f=f!==null?f.dehydrated:null,!f)throw Error(a(317));f[On]=i}else ws(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;un(i),f=!1}else f=Eh(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=f),f=!0;if(!f)return i.flags&256?(Ni(i),i):(Ni(i),null)}return Ni(i),(i.flags&128)!==0?(i.lanes=r,i):(r=l!==null,t=t!==null&&t.memoizedState!==null,r&&(l=i.child,f=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(f=l.alternate.memoizedState.cachePool.pool),h=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(h=l.memoizedState.cachePool.pool),h!==f&&(l.flags|=2048)),r!==t&&r&&(i.child.flags|=8192),uf(i,i.updateQueue),un(i),null);case 4:return j(),t===null&&Yp(i.stateNode.containerInfo),i.flags|=67108864,un(i),null;case 10:return tr(i.type),un(i),null;case 19:if(Fh(i),l=i.memoizedState,l===null)return un(i),null;if(f=(i.flags&128)!==0,h=l.rendering,h===null)if(f)pu(l,!1);else{if(En!==0||t!==null&&(t.flags&128)!==0)for(t=i.child;t!==null;){if(h=Yc(t),h!==null){for(i.flags|=128,pu(l,!1),t=h.updateQueue,i.updateQueue=t,uf(i,t),i.subtreeFlags=0,t=r,r=i.child;r!==null;)H_(r,t),r=r.sibling;return uu(i,jn.current&1|2),Ct&&$a(i,l.treeForkCount),i.child}t=t.sibling}l.tail!==null&&de()>yf&&(i.flags|=128,f=!0,pu(l,!1),i.lanes=4194304)}else{if(!f)if(t=Yc(h),t!==null){if(i.flags|=128,f=!0,t=t.updateQueue,i.updateQueue=t,uf(i,t),pu(l,!0),l.tail===null&&l.tailMode!=="collapsed"&&l.tailMode!=="visible"&&!h.alternate&&!Ct)return un(i),null}else 2*de()-l.renderingStartTime>yf&&r!==536870912&&(i.flags|=128,f=!0,pu(l,!1),i.lanes=4194304);l.isBackwards?(h.sibling=i.child,i.child=h):(t=l.last,t!==null?t.sibling=h:i.child=h,l.last=h)}if(l.tail!==null){t=l.tail;e:{for(r=t;r!==null;){if(r.alternate!==null){r=!1;break e}r=r.sibling}r=!0}return l.rendering=t,l.tail=t.sibling,l.renderingStartTime=de(),t.sibling=null,h=jn.current,h=f?h&1|2:h&1,l.tailMode==="visible"||l.tailMode==="collapsed"||!r||Ct?uu(i,h):(r=h,rt(Yn,i),rt(jn,r),ti===null&&(ti=i)),Ct&&$a(i,l.treeForkCount),t}return un(i),null;case 22:case 23:return Ni(i),Ph(),l=i.memoizedState!==null,t!==null?t.memoizedState!==null!==l&&(i.flags|=8192):l&&(i.flags|=8192),l?(r&536870912)!==0&&(i.flags&128)===0&&(un(i),i.subtreeFlags&6&&(i.flags|=8192)):un(i),r=i.updateQueue,r!==null&&uf(i,r.retryQueue),r=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),l=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(l=i.memoizedState.cachePool.pool),l!==r&&(i.flags|=2048),t!==null&&wt(Os),null;case 24:return r=null,t!==null&&(r=t.memoizedState.cache),i.memoizedState.cache!==r&&(i.flags|=2048),tr(Rn),un(i),null;case 25:return null;case 30:return i.flags|=33554432,un(i),null}throw Error(a(156,i.tag))}function $T(t,i){switch(yh(i),i.tag){case 1:return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 3:return tr(Rn),j(),t=i.flags,(t&65536)!==0&&(t&128)===0?(i.flags=t&-65537|128,i):null;case 26:case 27:case 5:return Tt(i),null;case 31:if(i.memoizedState!==null){if(Ni(i),i.alternate===null)throw Error(a(340));ws()}return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 13:if(Ni(i),t=i.memoizedState,t!==null&&t.dehydrated!==null){if(i.alternate===null)throw Error(a(340));ws()}return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 19:return Fh(i),t=i.flags,t&65536?(i.flags=t&-65537|128,t=i.memoizedState,t!==null&&(t.rendering=null,t.tail=null),i.flags|=4,i):null;case 4:return j(),null;case 10:return tr(i.type),null;case 22:case 23:return Ni(i),Ph(),t!==null&&wt(Os),t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 24:return tr(Rn),null;case 25:return null;default:return null}}function px(t,i){switch(yh(i),i.tag){case 3:tr(Rn),j();break;case 26:case 27:case 5:Tt(i);break;case 4:j();break;case 31:i.memoizedState!==null&&Ni(i);break;case 13:Ni(i);break;case 19:Fh(i);break;case 10:tr(i.type);break;case 22:case 23:Ni(i),Ph(),t!==null&&wt(Os);break;case 24:tr(Rn)}}function mu(t,i){try{var r=i.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var f=l.next;r=f;do{if((r.tag&t)===t){l=void 0;var h=r.create,y=r.inst;l=h(),y.destroy=l}r=r.next}while(r!==f)}}catch(N){$t(i,i.return,N)}}function qr(t,i,r){try{var l=i.updateQueue,f=l!==null?l.lastEffect:null;if(f!==null){var h=f.next;l=h;do{if((l.tag&t)===t){var y=l.inst,N=y.destroy;if(N!==void 0){y.destroy=void 0,f=i;var H=r,te=N;try{te()}catch(ce){$t(f,H,ce)}}}l=l.next}while(l!==h)}}catch(ce){$t(i,i.return,ce)}}function mx(t){var i=t.updateQueue;if(i!==null){var r=t.stateNode;try{av(i,r)}catch(l){$t(t,t.return,l)}}}function gx(t,i,r){r.props=Bs(t.type,t.memoizedProps),r.state=t.memoizedState;try{r.componentWillUnmount()}catch(l){$t(t,i,l)}}function Aa(t,i){try{var r=t.ref;if(r!==null){switch(t.tag){case 26:case 27:case 5:var l=t.stateNode;break;case 30:var f=t.stateNode,h=Ka(t.memoizedProps,f);(f.ref===null||f.ref.name!==h)&&(f.ref=ES(h)),l=f.ref;break;case 7:if(t.stateNode===null){var y=new Pi(t);_(t.child,!1,kb,y,void 0,void 0),t.stateNode=y}l=t.stateNode;break;default:l=t.stateNode}typeof r=="function"?t.refCleanup=r(l):r.current=l}}catch(N){$t(t,i,N)}}function Zn(t,i){var r=t.ref,l=t.refCleanup;if(r!==null)if(typeof l=="function")try{l()}catch(f){$t(t,i,f)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof r=="function")try{r(null)}catch(f){$t(t,i,f)}else r.current=null}function cf(t,i){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&i!==null)for(var r=0;r<i.length;r++)wS(t.stateNode,i[r])}function _x(t){for(var i=t.return;i!==null&&(pp(i)&&wS(t.stateNode,i.stateNode),!hp(i));)i=i.return}function gu(t){for(var i=t.return;i!==null&&(pp(i)&&Xb(t.stateNode,i.stateNode),!hp(i));)i=i.return}function hp(t){return t.tag===5||t.tag===3||t.tag===27}function pp(t){return t&&t.tag===7&&t.stateNode!==null}function mp(t){var i=t.type,r=t.memoizedProps,l=t.stateNode;try{e:switch(i){case"button":case"input":case"select":case"textarea":r.autoFocus&&l.focus();break e;case"img":r.src?l.src=r.src:r.srcSet&&(l.srcset=r.srcSet)}}catch(f){$t(t,t.return,f)}}function gp(t,i,r){try{var l=t.stateNode;bb(l,t.type,r,i),l[qn]=i}catch(f){$t(t,t.return,f)}}function vx(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Jr(t.type)||t.tag===4}function _p(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||vx(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Jr(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function vp(t,i,r,l){var f=t.tag;if(f===5||f===6)f=t.stateNode,i?(r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r).insertBefore(f,i):(i=r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r,i.appendChild(f),r=r._reactRootContainer,r!=null||i.onclick!==null||(i.onclick=Ea)),cf(t,l),dt=!0;else if(f!==4&&(f===27&&(cf(t,l),l=null,Jr(t.type)&&(r=t.stateNode,i=null)),t=t.child,t!==null))for(vp(t,i,r,l),t=t.sibling;t!==null;)vp(t,i,r,l),t=t.sibling}function ff(t,i,r,l){var f=t.tag;if(f===5||f===6)f=t.stateNode,i?r.insertBefore(f,i):r.appendChild(f),cf(t,l),dt=!0;else if(f!==4&&(f===27&&(cf(t,l),l=null,Jr(t.type)&&(r=t.stateNode)),t=t.child,t!==null))for(ff(t,i,r,l),t=t.sibling;t!==null;)ff(t,i,r,l),t=t.sibling}function xx(t){var i=t.stateNode,r=t.memoizedProps;try{for(var l=t.type,f=i.attributes;f.length;)i.removeAttributeNode(f[0]);Kn(i,l,r),i[On]=t,i[qn]=r}catch(h){$t(t,t.return,h)}}var df=!1,Di=null;function Sx(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(df=!0)}var Ra=null;function yx(){var t=Ra;return Ra=null,t}var hi=0;function Po(t,i,r,l,f){return hi=0,Mx(t.child,i,r,l,f)}function Mx(t,i,r,l,f){for(var h=!1;t!==null;){if(t.tag===5){var y=t.stateNode;if(l!==null){var N=tm(y);l.push(N),N.view&&(h=!0)}else h||tm(y).view&&(h=!0);df=!0,yS(y,hi===0?i:i+"_"+hi,r),hi++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&f||Mx(t.child,i,r,l,f)&&(h=!0));t=t.sibling}return h}function Ca(t,i){for(;t!==null;)t.tag===5?MS(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&i||Ca(t.child,i)),t=t.sibling}function hf(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(hf(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var i=t.memoizedProps;if(i.name==null||i.name==="auto")throw Error(a(544));var r=i.name;i=Qa(i.default,i.share),i!=="none"&&(Po(t,r,i,null,!1)||Ca(t.child,!1))}t=t.sibling}}function xp(t,i){if(t.tag===30){var r=t.stateNode,l=t.memoizedProps,f=Ka(l,r),h=Qa(l.default,r.paired?l.share:l.enter);h!=="none"?Po(t,f,h,null,!1)?(hf(t),r.paired||i||ko(t,l.onEnter)):Ca(t.child,!1):hf(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)xp(t,i),t=t.sibling;else hf(t)}function Sp(t){if(Di!==null&&Di.size!==0){var i=Di;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var r=t.memoizedProps,l=r.name;if(l!=null&&l!=="auto"){var f=i.get(l);if(f!==void 0){var h=Qa(r.default,r.share);if(h!=="none"&&(Po(t,l,h,null,!1)?(h=t.stateNode,f.paired=h,h.paired=f,ko(t,r.onShare)):Ca(t.child,!1)),i.delete(l),i.size===0)break}}}Sp(t)}t=t.sibling}}}function yp(t){if(t.tag===30){var i=t.memoizedProps,r=Ka(i,t.stateNode),l=Di!==null?Di.get(r):void 0,f=Qa(i.default,l!==void 0?i.share:i.exit);f!=="none"&&(Po(t,r,f,null,!1)?l!==void 0?(f=t.stateNode,l.paired=f,f.paired=l,Di.delete(r),ko(t,i.onShare)):ko(t,i.onExit):Ca(t.child,!1)),Di!==null&&Sp(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)yp(t),t=t.sibling;else Di!==null&&Sp(t)}function Ex(t){for(t=t.child;t!==null;){if(t.tag===30){var i=t.memoizedProps,r=Ka(i,t.stateNode);i=Qa(i.default,i.update),t.flags&=-5,i!=="none"&&Po(t,r,i,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Ex(t);t=t.sibling}}function Mp(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var i=t.stateNode;i.paired!==null&&(i.paired=null,Ca(t.child,!1))}Mp(t)}t=t.sibling}}function pf(t){if(t.tag===30)t.stateNode.paired=null,Ca(t.child,!1),Mp(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)pf(t),t=t.sibling;else Mp(t)}function Tx(t){for(t=t.child;t!==null;)t.tag===30?Ca(t.child,!1):(t.subtreeFlags&33554432)!==0&&Tx(t),t=t.sibling}function Ep(t,i,r,l,f,h,y){for(var N=!1;i!==null;){if(i.tag===5){var H=i.stateNode;if(h!==null&&hi<h.length){var te=h[hi],ce=tm(H);(te.view||ce.view)&&(N=!0);var Te;if(Te=(t.flags&4)===0)if(ce.clip)Te=!0;else{Te=te.rect;var K=ce.rect;Te=Te.y!==K.y||Te.x!==K.x||Te.height!==K.height||Te.width!==K.width}Te&&(t.flags|=4),ce.abs?ce=!te.abs:(te=te.rect,ce=ce.rect,ce=te.height!==ce.height||te.width!==ce.width),ce&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&yS(H,hi===0?r:r+"_"+hi,f),N&&(t.flags&4)!==0||(Ra===null&&(Ra=[]),Ra.push(H,hi===0?l:l+"_"+hi,i.memoizedProps)),hi++}else(i.tag!==22||i.memoizedState===null)&&(i.tag===30&&y?t.flags|=i.flags&32:Ep(t,i.child,r,l,f,h,y)&&(N=!0));i=i.sibling}return N}function bx(t,i){for(t=t.child;t!==null;){if(t.tag===30){var r=t.memoizedProps,l=t.stateNode,f=Ka(r,l),h=Qa(r.default,r.update),y;y=t.memoizedState,t.memoizedState=null,l=t;var N=t.child;hi=0,f=Ep(l,N,f,f,h,y,!1),(t.flags&4)!==0&&f&&ko(t,r.onUpdate)}else(t.subtreeFlags&33554432)!==0&&bx(t);t=t.sibling}}var Gn=!1,Zt=!1,wa=!1,Tp=!1,Ax=typeof WeakSet=="function"?WeakSet:Set,Vn=null,Na=!1,_u=!1,mf=!1,bp=!1;function eb(t,i,r){if(t=t.containerInfo,Kp=$o,t=N_(t),fh(t)){if("selectionStart"in t)var l={start:t.selectionStart,end:t.selectionEnd};else e:{l=(l=t.ownerDocument)&&l.defaultView||window;var f=l.getSelection&&l.getSelection();if(f&&f.rangeCount!==0){l=f.anchorNode;var h=f.anchorOffset,y=f.focusNode;f=f.focusOffset;try{l.nodeType,y.nodeType}catch{l=null;break e}var N=0,H=-1,te=-1,ce=0,Te=0,K=t,le=null;t:for(;;){for(var Xe;K!==l||h!==0&&K.nodeType!==3||(H=N+h),K!==y||f!==0&&K.nodeType!==3||(te=N+f),K.nodeType===3&&(N+=K.nodeValue.length),(Xe=K.firstChild)!==null;)le=K,K=Xe;for(;;){if(K===t)break t;if(le===l&&++ce===h&&(H=N),le===y&&++Te===f&&(te=N),(Xe=K.nextSibling)!==null)break;K=le,le=K.parentNode}K=Xe}l=H===-1||te===-1?null:{start:H,end:te}}else l=null}l=l||{start:0,end:0}}else l=null;for(Qp={focusedElem:t,selectionRange:l},$o=!1,r=(r&335544064)===r,Vn=i,i=r?9270:1024;Vn!==null;){if(t=Vn,r&&(l=t.deletions,l!==null))for(h=0;h<l.length;h++)r&&yp(l[h]);if(t.alternate===null&&(t.flags&2)!==0)r&&Sx(t),gf(r);else{if(t.tag===22){if(l=t.alternate,t.memoizedState!==null){l!==null&&l.memoizedState===null&&r&&yp(l),gf(r);continue}else if(l!==null&&l.memoizedState!==null){r&&Sx(t),gf(r);continue}}l=t.child,(t.subtreeFlags&i)!==0&&l!==null?(l.return=t,Vn=l):(r&&Ex(t),gf(r))}}Di=null}function gf(t){for(;Vn!==null;){var i=Vn,r=t,l=i.alternate,f=i.flags;switch(i.tag){case 0:case 11:case 15:break;case 1:if((f&1024)!==0&&l!==null){r=void 0,f=l.memoizedProps,l=l.memoizedState;var h=i.stateNode;try{var y=Bs(i.type,f);r=h.getSnapshotBeforeUpdate(y,l),h.__reactInternalSnapshotBeforeUpdate=r}catch(N){$t(i,i.return,N)}}break;case 3:if((f&1024)!==0){if(l=i.stateNode.containerInfo,r=l.nodeType,r===9)am(l);else if(r===1)switch(l.nodeName){case"HEAD":case"HTML":case"BODY":am(l);break;default:l.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:r&&l!==null&&(r=Ka(l.memoizedProps,l.stateNode),f=i.memoizedProps,f=Qa(f.default,f.update),f!=="none"&&Po(l,r,f,l.memoizedState=[],!0));break;default:if((f&1024)!==0)throw Error(a(163))}if(l=i.sibling,l!==null){l.return=i.return,Vn=l;break}Vn=i.return}}function Rx(t,i,r){var l=r.flags;switch(r.tag){case 0:case 11:case 15:Da(t,r),l&4&&mu(5,r);break;case 1:if(Da(t,r),l&4)if(t=r.stateNode,i===null)try{t.componentDidMount()}catch(y){$t(r,r.return,y)}else{var f=Bs(r.type,i.memoizedProps);i=i.memoizedState;try{t.componentDidUpdate(f,i,t.__reactInternalSnapshotBeforeUpdate)}catch(y){$t(r,r.return,y)}}l&64&&mx(r),l&512&&Aa(r,r.return);break;case 3:if(Da(t,r),l&64&&(t=r.updateQueue,t!==null)){if(i=null,r.child!==null)switch(r.child.tag){case 27:case 5:i=r.child.stateNode;break;case 1:i=r.child.stateNode}try{av(t,i)}catch(y){$t(r,r.return,y)}}break;case 27:i===null&&l&4&&xx(r);case 26:case 5:Da(t,r),i===null&&l&4&&mp(r),l&512&&Aa(r,r.return);break;case 12:Da(t,r);break;case 31:Da(t,r),l&4&&Dx(t,r);break;case 13:Da(t,r),l&4&&Lx(t,r),l&64&&(t=r.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(r=db.bind(null,r),Yb(t,r))));break;case 22:if(l=r.memoizedState!==null||Gn,!l){var h=i!==null&&i.memoizedState!==null||Zt;i=Gn,f=Zt,Gn=l,(Zt=h)&&!f?(l=2,(r.subtreeFlags&8772)!==0&&(l|=1),ha(t,r,l)):Da(t,r),Gn=i,Zt=f}break;case 30:Da(t,r),l&512&&Aa(r,r.return);break;case 7:l&512&&Aa(r,r.return);default:Da(t,r)}}function Ap(t,i){for(t=t.child;t!==null;)Cx(t,i),t=t.sibling}function Cx(t,i){switch(t.tag){case 5:case 26:try{var r=t.stateNode;if(i){var l=r.style;typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"}else{var f=t.stateNode,h=t.memoizedProps.style,y=h!=null&&h.hasOwnProperty("display")?h.display:null;f.style.display=y==null||typeof y=="boolean"?"":(""+y).trim()}}catch(H){$t(t,t.return,H)}Rp(t,i);break;case 6:try{t.stateNode.nodeValue=i?"":t.memoizedProps,dt=!0}catch(H){$t(t,t.return,H)}break;case 18:try{var N=t.stateNode;i?SS(N,!0):SS(t.stateNode,!1)}catch(H){$t(t,t.return,H)}break;case 22:case 23:t.memoizedState===null&&Ap(t,i);break;default:Ap(t,i)}}function Rp(t,i){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){e:{var r=t,l=i;switch(r.tag){case 4:Cx(r,l);break e;case 22:r.memoizedState===null&&Rp(r,l);break e;default:Rp(r,l)}}t=t.sibling}}function wx(t){var i=t.alternate;i!==null&&(t.alternate=null,wx(i)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(i=t.stateNode,i!==null&&Fe(i)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var fn=null,pi=!1;function fa(t,i,r){for(r=r.child;r!==null;)Nx(t,i,r),r=r.sibling}function Nx(t,i,r){if(ot&&typeof ot.onCommitFiberUnmount=="function")try{ot.onCommitFiberUnmount(nt,r)}catch{}switch(r.tag){case 26:Zt||Zn(r,i),fa(t,i,r),r.memoizedState?r.memoizedState.count--:r.stateNode&&!Zt&&(r=r.stateNode,r.parentNode.removeChild(r));break;case 27:Zt||Zn(r,i),gu(r);var l=fn,f=pi;Jr(r.type)&&(fn=r.stateNode,pi=!1),fa(t,i,r),OS(r.stateNode,r.type,r.memoizedProps),fn=l,pi=f;break;case 5:Zt||Zn(r,i),gu(r);case 6:if(r.tag===6&&gu(r),l=fn,f=pi,fn=null,fa(t,i,r),fn=l,pi=f,fn!==null)if(pi)try{(fn.nodeType===9?fn.body:fn.nodeName==="HTML"?fn.ownerDocument.body:fn).removeChild(r.stateNode),dt=!0}catch(h){$t(r,i,h)}else try{fn.removeChild(r.stateNode),dt=!0}catch(h){$t(r,i,h)}break;case 18:fn!==null&&(pi?(t=fn,xS(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,r.stateNode),el(t)):xS(fn,r.stateNode));break;case 4:l=fn,f=pi,fn=r.stateNode.containerInfo,pi=!0,fa(t,i,r),fn=l,pi=f;break;case 0:case 11:case 14:case 15:qr(2,r,i),Zt||qr(4,r,i),fa(t,i,r);break;case 1:Zt||(Zn(r,i),l=r.stateNode,typeof l.componentWillUnmount=="function"&&gx(r,i,l)),fa(t,i,r);break;case 21:fa(t,i,r);break;case 22:Zt=(l=Zt)||r.memoizedState!==null,fa(t,i,r),Zt=l;break;case 30:Zn(r,i),fa(t,i,r);break;case 7:Zt||Zn(r,i),fa(t,i,r);break;default:fa(t,i,r)}}function Dx(t,i){if(i.memoizedState===null&&(t=i.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{el(t)}catch(r){$t(i,i.return,r)}}}function Lx(t,i){if(i.memoizedState===null&&(t=i.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{el(t)}catch(r){$t(i,i.return,r)}}function tb(t){switch(t.tag){case 31:case 13:case 19:var i=t.stateNode;return i===null&&(i=t.stateNode=new Ax),i;case 22:return t=t.stateNode,i=t._retryCache,i===null&&(i=t._retryCache=new Ax),i;default:throw Error(a(435,t.tag))}}function _f(t,i){var r=tb(t);i.forEach(function(l){if(!r.has(l)){r.add(l);var f=hb.bind(null,t,l);l.then(f,f)}})}function li(t,i,r){var l=i.deletions;if(l!==null)for(var f=0;f<l.length;f++){var h=l[f],y=t,N=i,H=N;e:for(;H!==null;){switch(H.tag){case 27:if(Jr(H.type)){fn=H.stateNode,pi=!1;break e}break;case 5:fn=H.stateNode,pi=!1;break e;case 3:case 4:fn=H.stateNode.containerInfo,pi=!0;break e}H=H.return}if(fn===null)throw Error(a(160));Nx(y,N,h),fn=null,pi=!1,y=h.alternate,y!==null&&(y.return=null),h.return=null}if(i.subtreeFlags&13886)for(i=i.child;i!==null;)Ux(i,t,r),i=i.sibling}var da=null;function Ux(t,i,r){var l=t.alternate,f=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(f&4&&(l=t.updateQueue,l=l!==null?l.events:null,l!==null))for(var h=0;h<l.length;h++){var y=l[h];y.ref.impl=y.nextImpl}li(i,t,r),ui(t),f&4&&(qr(3,t,t.return),mu(3,t),qr(5,t,t.return));break;case 1:li(i,t,r),ui(t),f&512&&(Zt||l===null||Zn(l,l.return)),f&64&&Gn&&(t=t.updateQueue,t!==null&&(i=t.callbacks,i!==null&&(r=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=r===null?i:r.concat(i))));break;case 26:if(h=da,li(i,t,r),ui(t),f&512&&(Zt||l===null||Zn(l,l.return)),f&4)if(f=l!==null?l.memoizedState:null,r=t.memoizedState,l===null)if(r===null)if(t.stateNode===null)if(Gn)t.stateNode=gS(t.type,t.memoizedProps,i.containerInfo,t);else{e:{i=t.type,r=t.memoizedProps,f=h.ownerDocument||h;t:switch(i){case"title":l=f.getElementsByTagName("title")[0],(!l||l[Ie]||l[On]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=f.createElement(i),f.head.insertBefore(l,f.querySelector("head > title"))),Kn(l,i,r),l[On]=t,Ge(l),i=l;break e;case"link":if(h=HS("link","href",f).get(i+(r.href||""))){for(y=0;y<h.length;y++)if(l=h[y],l.getAttribute("href")===(r.href==null||r.href===""?null:r.href)&&l.getAttribute("rel")===(r.rel==null?null:r.rel)&&l.getAttribute("title")===(r.title==null?null:r.title)&&l.getAttribute("crossorigin")===(r.crossOrigin==null?null:r.crossOrigin)){h.splice(y,1);break t}}l=f.createElement(i),Kn(l,i,r),f.head.appendChild(l);break;case"meta":if(h=HS("meta","content",f).get(i+(r.content||""))){for(y=0;y<h.length;y++)if(l=h[y],l.getAttribute("content")===(r.content==null?null:""+r.content)&&l.getAttribute("name")===(r.name==null?null:r.name)&&l.getAttribute("property")===(r.property==null?null:r.property)&&l.getAttribute("http-equiv")===(r.httpEquiv==null?null:r.httpEquiv)&&l.getAttribute("charset")===(r.charSet==null?null:r.charSet)){h.splice(y,1);break t}}l=f.createElement(i),Kn(l,i,r),f.head.appendChild(l);break;default:throw Error(a(468,i))}l[On]=t,Ge(l),i=l}t.stateNode=i}else Gn||fm(h,t.type,t.stateNode);else t.stateNode=BS(h,r,t.memoizedProps);else f!==r?(f===null?(i=l.stateNode,i===null||Zt||i.parentNode.removeChild(i)):f.count--,r===null?Gn||fm(h,t.type,t.stateNode):BS(h,r,t.memoizedProps)):r===null&&t.stateNode!==null&&gp(t,t.memoizedProps,l.memoizedProps);break;case 27:li(i,t,r),ui(t),f&512&&(Zt||l===null||Zn(l,l.return)),l!==null&&f&4&&gp(t,t.memoizedProps,l.memoizedProps);break;case 5:if(h=wa,wa=!1,li(i,t,r),wa=h,ui(t),f&512&&(Zt||l===null||Zn(l,l.return)),t.flags&32){i=t.stateNode;try{_o(i,""),dt=!0}catch(ce){$t(t,t.return,ce)}}f&4&&t.stateNode!=null&&(i=t.memoizedProps,gp(t,i,l!==null?l.memoizedProps:i)),f&1024&&(Tp=!0);break;case 6:if(li(i,t,r),ui(t),f&4){if(t.stateNode===null)throw Error(a(162));i=t.memoizedProps,r=t.stateNode;try{r.nodeValue=i,dt=!0}catch(ce){$t(t,t.return,ce)}}break;case 3:if(dt=!1,Lf=null,h=da,da=Au(i.containerInfo),li(i,t,r),da=h,ui(t),f&4&&l!==null&&l.memoizedState.isDehydrated)try{el(i.containerInfo)}catch(ce){$t(t,t.return,ce)}Tp&&(Tp=!1,Ox(t)),dt=!1;break;case 4:f=wa,wa=Gn,l=Ts(),h=da,da=Au(t.stateNode.containerInfo),li(i,t,r),ui(t),da=h,dt&&_u&&(mf=!0),dt=l,wa=f;break;case 12:li(i,t,r),ui(t);break;case 31:li(i,t,r),ui(t),f&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,_f(t,i)));break;case 13:li(i,t,r),ui(t),t.child.flags&8192&&t.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(Sf=de()),f&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,_f(t,i)));break;case 22:h=t.memoizedState!==null,y=l!==null&&l.memoizedState!==null;var N=Gn,H=Zt,te=wa;Gn=N||h,wa=te||h,Zt=H||y,li(i,t,r),Zt=H,wa=te,Gn=N,ui(t),f&8192&&(i=t.stateNode,i._visibility=h?i._visibility&-2:i._visibility|1,!h||l===null||y||Gn||Zt||(i=y||Zt,r=Gn,l=Zt,Gn=h||Gn,Zt=i,Wr(t,2),Gn=r,Zt=l),!h&&wa||Ap(t,h)),f&4&&(i=t.updateQueue,i!==null&&(r=i.retryQueue,r!==null&&(i.retryQueue=null,_f(t,r))));break;case 19:li(i,t,r),ui(t),f&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,_f(t,i)));break;case 30:f&512&&(Zt||l===null||Zn(l,l.return)),f=Ts(),h=_u,y=(r&335544064)===r,N=t.memoizedProps,_u=y&&Qa(N.default,N.update)!=="none",li(i,t,r),ui(t),y&&l!==null&&dt&&(t.flags|=4),_u=h,dt=f;break;case 21:break;case 7:f&512&&(Zt||l===null||Zn(l,l.return)),l&&l.stateNode!==null&&(l.stateNode._fragmentFiber=t);default:li(i,t,r),ui(t)}}function ui(t){var i=t.flags;if(i&2){try{for(var r,l=t.return;l!==null;){if(vx(l)){r=l;break}l=l.return}l=null;for(var f=t.return;f!==null;){if(pp(f)){var h=f.stateNode;l===null?l=[h]:l.push(h)}if(hp(f))break;f=f.return}var y=l;if(r==null)throw Error(a(160));switch(r.tag){case 27:var N=r.stateNode,H=_p(t);ff(t,H,N,y);break;case 5:var te=r.stateNode;r.flags&32&&(_o(te,""),r.flags&=-33);var ce=_p(t);ff(t,ce,te,y);break;case 3:case 4:var Te=r.stateNode.containerInfo,K=_p(t);vp(t,K,Te,y);break;default:throw Error(a(161))}}catch(le){$t(t,t.return,le)}t.flags&=-3}i&4096&&(t.flags&=-4097)}function Ox(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var i=t;Ox(i),i.tag===5&&i.flags&1024&&(i=i.stateNode,$o=!0,i.reset(),$o=!1),t=t.sibling}}function Io(t,i){if(i.subtreeFlags&9270)for(i=i.child;i!==null;)Px(i,t),i=i.sibling;else bx(i)}function Px(t,i){var r=t.alternate;if(r===null)xp(t,!1);else switch(t.tag){case 3:if(bp=Na=!1,yx(),Io(i,t),!Na&&!mf){if(t=Ra,t!==null)for(var l=0;l<t.length;l+=3){r=t[l];var f=t[l+1];MS(r,t[l+2]),r=r.ownerDocument.documentElement,r!==null&&r.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+f+")"})}t=i.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),bp=!0}Ra=null;break;case 5:Io(i,t);break;case 4:l=Na,Na=!1,Io(i,t),Na&&(mf=!0),Na=l;break;case 22:t.memoizedState===null&&(r.memoizedState!==null?xp(t,!1):Io(i,t));break;case 30:l=Na,f=yx(),Na=!1,Io(i,t),Na&&(t.flags|=4);var h=t.memoizedProps,y=t.stateNode;i=Ka(h,y),y=Ka(r.memoizedProps,y);var N=Qa(h.default,h.update);N==="none"?i=!1:(h=r.memoizedState,r.memoizedState=null,r=t.child,hi=0,i=Ep(t,r,i,y,N,h,!0),hi!==(h===null?0:h.length)&&(t.flags|=32)),(t.flags&4)!==0&&i?(ko(t,t.memoizedProps.onUpdate),Ra=f):f!==null&&(f.push.apply(f,Ra),Ra=f),Na=(t.flags&32)!==0?!0:l;break;default:Io(i,t)}}function Da(t,i){if(i.subtreeFlags&8772)for(i=i.child;i!==null;)Rx(t,i.alternate,i),i=i.sibling}function Wr(t,i){for(t=t.child;t!==null;){var r=t,l=i;switch(r.tag){case 0:case 11:case 14:case 15:qr(4,r,r.return),Wr(r,l);break;case 1:Zn(r,r.return);var f=r.stateNode;typeof f.componentWillUnmount=="function"&&gx(r,r.return,f),Wr(r,l);break;case 27:(l&2)!==0&&OS(r.stateNode,r.type,r.memoizedProps);case 5:Zn(r,r.return),r.tag!==5&&r.tag!==27||gu(r),Wr(r,l);break;case 6:gu(r);break;case 26:Zn(r,r.return),f=r.stateNode,r.memoizedState!==null||f===null||Zt||f.parentNode.removeChild(f),Wr(r,l);break;case 22:r.memoizedState===null&&Wr(r,l);break;case 30:Zn(r,r.return),Wr(r,l);break;case 7:Zn(r,r.return);default:Wr(r,l)}t=t.sibling}}function ha(t,i,r){for(r=(i.subtreeFlags&8772)!==0?r:r&-2,i=i.child;i!==null;){var l=i.alternate,f=t,h=i,y=h.flags,N=(r&1)!==0;switch(h.tag){case 0:case 11:case 15:ha(f,h,r),mu(4,h);break;case 1:if(ha(f,h,r),l=h,f=l.stateNode,typeof f.componentDidMount=="function")try{f.componentDidMount()}catch(ce){$t(l,l.return,ce)}if(l=h,f=l.updateQueue,f!==null){var H=l.stateNode;try{var te=f.shared.hiddenCallbacks;if(te!==null)for(f.shared.hiddenCallbacks=null,f=0;f<te.length;f++)iv(te[f],H)}catch(ce){$t(l,l.return,ce)}}N&&y&64&&mx(h),Aa(h,h.return);break;case 27:(r&2)!==0&&xx(h);case 5:h.tag!==5&&h.tag!==27||_x(h),ha(f,h,r),N&&l===null&&y&4&&mp(h),Aa(h,h.return);break;case 6:_x(h);break;case 26:H=h.stateNode,h.memoizedState!==null||H===null||Gn||fm(Au(H.ownerDocument),h.type,H),ha(f,h,r),N&&l===null&&y&4&&mp(h),Aa(h,h.return);break;case 12:ha(f,h,r);break;case 31:ha(f,h,r),N&&y&4&&Dx(f,h);break;case 13:ha(f,h,r),N&&y&4&&Lx(f,h);break;case 22:h.memoizedState===null&&ha(f,h,r),Aa(h,h.return);break;case 30:ha(f,h,r),Aa(h,h.return);break;case 7:Aa(h,h.return);default:ha(f,h,r)}i=i.sibling}}function Cp(t,i){var r=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),t=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(t=i.memoizedState.cachePool.pool),t!==r&&(t!=null&&t.refCount++,r!=null&&nu(r))}function wp(t,i){t=null,i.alternate!==null&&(t=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==t&&(i.refCount++,t!=null&&nu(t))}function ea(t,i,r,l){var f=(r&335544064)===r;if(i.subtreeFlags&(f?10262:10256))for(i=i.child;i!==null;)Ix(t,i,r,l),i=i.sibling;else f&&Tx(i)}function Ix(t,i,r,l){var f=(r&335544064)===r;f&&i.alternate===null&&i.return!==null&&i.return.alternate!==null&&pf(i);var h=i.flags;switch(i.tag){case 0:case 11:case 15:ea(t,i,r,l),h&2048&&mu(9,i);break;case 1:ea(t,i,r,l);break;case 3:ea(t,i,r,l),f&&bp&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),h&2048&&(h=null,i.alternate!==null&&(h=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==h&&(i.refCount++,h!=null&&nu(h)));break;case 12:if(h&2048){ea(t,i,r,l),h=i.stateNode;try{var y=i.memoizedProps,N=y.id,H=y.onPostCommit;typeof H=="function"&&H(N,i.alternate===null?"mount":"update",h.passiveEffectDuration,-0)}catch(te){$t(i,i.return,te)}}else ea(t,i,r,l);break;case 31:ea(t,i,r,l);break;case 13:ea(t,i,r,l);break;case 23:break;case 22:y=i.stateNode,N=i.alternate,i.memoizedState!==null?(f&&N!==null&&N.memoizedState===null&&pf(N),y._visibility&2?ea(t,i,r,l):vu(t,i)):(f&&N!==null&&N.memoizedState!==null&&pf(i),y._visibility&2?ea(t,i,r,l):(y._visibility|=2,Fo(t,i,r,l,(i.subtreeFlags&10256)!==0||!1))),h&2048&&Cp(N,i);break;case 24:ea(t,i,r,l),h&2048&&wp(i.alternate,i);break;case 30:f&&(h=i.alternate,h!==null&&(Ca(h.child,!0),Ca(i.child,!0))),ea(t,i,r,l);break;default:ea(t,i,r,l)}}function Fo(t,i,r,l,f){for(f=f&&((i.subtreeFlags&10256)!==0||!1),i=i.child;i!==null;){var h=t,y=i,N=r,H=l,te=y.flags;switch(y.tag){case 0:case 11:case 15:Fo(h,y,N,H,f),mu(8,y);break;case 23:break;case 22:var ce=y.stateNode;y.memoizedState!==null?ce._visibility&2?Fo(h,y,N,H,f):vu(h,y):(ce._visibility|=2,Fo(h,y,N,H,f)),f&&te&2048&&Cp(y.alternate,y);break;case 24:Fo(h,y,N,H,f),f&&te&2048&&wp(y.alternate,y);break;default:Fo(h,y,N,H,f)}i=i.sibling}}function vu(t,i){if(i.subtreeFlags&10256)for(i=i.child;i!==null;){var r=t,l=i,f=l.flags;switch(l.tag){case 22:vu(r,l),f&2048&&Cp(l.alternate,l);break;case 24:vu(r,l),f&2048&&wp(l.alternate,l);break;default:vu(r,l)}i=i.sibling}}var Hs=8192;function Gs(t,i,r){if(t.subtreeFlags&Hs)for(t=t.child;t!==null;)Fx(t,i,r),t=t.sibling}function Fx(t,i,r){switch(t.tag){case 26:Gs(t,i,r),t.flags&Hs&&(t.memoizedState!==null?oA(r,da,t.memoizedState,t.memoizedProps):(t=t.stateNode,(i&335544128)===i&&XS(r,t)));break;case 5:Gs(t,i,r),t.flags&Hs&&(t=t.stateNode,(i&335544128)===i&&XS(r,t));break;case 3:case 4:var l=da;da=Au(t.stateNode.containerInfo),Gs(t,i,r),da=l;break;case 22:t.memoizedState===null&&(l=t.alternate,l!==null&&l.memoizedState!==null?(l=Hs,Hs=16777216,Gs(t,i,r),Hs=l):Gs(t,i,r));break;case 30:if((t.flags&Hs)!==0&&(l=t.memoizedProps.name,l!=null&&l!=="auto")){var f=t.stateNode;f.paired=null,Di===null&&(Di=new Map),Di.set(l,f)}Gs(t,i,r);break;default:Gs(t,i,r)}}function zx(t){var i=t.alternate;if(i!==null&&(t=i.child,t!==null)){i.child=null;do i=t.sibling,t.sibling=null,t=i;while(t!==null)}}function xu(t){var i=t.deletions;if((t.flags&16)!==0){if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];Vn=l,Hx(l,t)}zx(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Bx(t),t=t.sibling}function Bx(t){switch(t.tag){case 0:case 11:case 15:xu(t),t.flags&2048&&qr(9,t,t.return);break;case 3:xu(t);break;case 12:xu(t);break;case 22:var i=t.stateNode;t.memoizedState!==null&&i._visibility&2&&(t.return===null||t.return.tag!==13)?(i._visibility&=-3,vf(t)):xu(t);break;default:xu(t)}}function vf(t){var i=t.deletions;if((t.flags&16)!==0){if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];Vn=l,Hx(l,t)}zx(t)}for(t=t.child;t!==null;){switch(i=t,i.tag){case 0:case 11:case 15:qr(8,i,i.return),vf(i);break;case 22:r=i.stateNode,r._visibility&2&&(r._visibility&=-3,vf(i));break;default:vf(i)}t=t.sibling}}function Hx(t,i){for(;Vn!==null;){var r=Vn;switch(r.tag){case 0:case 11:case 15:qr(8,r,i);break;case 23:case 22:if(r.memoizedState!==null&&r.memoizedState.cachePool!==null){var l=r.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:nu(r.memoizedState.cache)}if(l=r.child,l!==null)l.return=r,Vn=l;else e:for(r=t;Vn!==null;){l=Vn;var f=l.sibling,h=l.return;if(wx(l),l===r){Vn=null;break e}if(f!==null){f.return=h,Vn=f;break e}Vn=h}}}var nb={getCacheForType:function(t){var i=Wn(Rn),r=i.data.get(t);return r===void 0&&(r=t(),i.data.set(t,r)),r},cacheSignal:function(){return Wn(Rn).controller.signal}},ib=typeof WeakMap=="function"?WeakMap:Map,Yt=0,rn=null,Nt=null,Ut=0,Jt=0,Li=null,Yr=!1,zo=!1,Np=!1,sr=0,En=0,jr=0,Vs=0,xf=0,Ui=0,Bo=0,Su=null,mi=null,Dp=!1,Sf=0,Gx=0,yf=1/0,Mf=null,Zr=null,gn=0,pa=null,ks=null,La=0,Lp=0,Up=null,Vx=null,Ho=null,Go=null,Vo=null,yu=0,Ef=null;function Oi(){return(Yt&2)!==0&&Ut!==0?Ut&-Ut:Re.T!==null?kp():Xl()}function kx(){if(Ui===0)if((Ut&536870912)===0||Ct){var t=Ri;Ri<<=1,(Ri&3932160)===0&&(Ri=262144),Ui=t}else Ui=536870912;return t=Yn.current,t!==null&&(t.flags|=32),Ui}function ko(t,i){if(i!=null){var r=t.stateNode,l=r.ref;l===null&&(l=r.ref=ES(Ka(t.memoizedProps,r))),Go===null&&(Go=[]),Go.push(i.bind(null,l))}}function gi(t,i,r){(t===rn&&(Jt===2||Jt===9)||t.cancelPendingCommit!==null)&&(Xo(t,0),Kr(t,Ut,Ui,!1)),Nr(t,r),((Yt&2)===0||t!==rn)&&(t===rn&&((Yt&2)===0&&(Vs|=r),En===4&&Kr(t,Ut,Ui,!1)),Ua(t))}function Xx(t,i,r){if((Yt&6)!==0)throw Error(a(327));var l=!r&&(i&127)===0&&(i&t.expiredLanes)===0||wr(t,i),f=l?sb(t,i):Pp(t,i,!0),h=l;do{if(f===0){zo&&!l&&Kr(t,i,0,!1);break}else{if(r=t.current.alternate,h&&!ab(r)){f=Pp(t,i,!1),h=!1;continue}if(f===2){if(h=i,t.errorRecoveryDisabledLanes&h)var y=0;else y=t.pendingLanes&-536870913,y=y!==0?y:y&536870912?536870912:0;if(y!==0){i=y;e:{var N=t;f=Su;var H=N.current.memoizedState.isDehydrated;if(H&&(Xo(N,y).flags|=256),y=Pp(N,y,!1),y!==2&&y!==6){if(Np&&!H){N.errorRecoveryDisabledLanes|=h,Vs|=h,f=4;break e}h=mi,mi=f,h!==null&&(mi===null?mi=h:mi.push.apply(mi,h))}f=y}if(h=!1,f!==2)continue}}if(f===1){Xo(t,0),Kr(t,i,0,!0);break}e:{switch(l=t,h=f,h){case 0:case 1:throw Error(a(345));case 4:if((i&4194048)!==i&&(i&62914560)!==i)break;case 6:Kr(l,i,Ui,!Yr);break e;case 2:mi=null;break;case 3:case 5:break;default:throw Error(a(329))}if((i&62914560)===i&&(f=Sf+300-de(),10<f)){if(Kr(l,i,Ui,!Yr),co(l,0,!0)!==0)break e;La=i,l.timeoutHandle=em(qx.bind(null,l,r,mi,Mf,Dp,i,Ui,Vs,Bo,Yr,h,"Throttled",-0,0),f);break e}qx(l,r,mi,Mf,Dp,i,Ui,Vs,Bo,Yr,h,null,-0,0)}}break}while(!0);Ua(t)}function qx(t,i,r,l,f,h,y,N,H,te,ce,Te,K,le){t.timeoutHandle=-1;var Xe=i.subtreeFlags,tt=(h&335544064)===h;if(Te=null,(tt||Xe&8192||(Xe&16785408)===16785408)&&(Te={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ea},Di=null,Fx(i,h,Te),tt&&(Xe=Te,tt=t.containerInfo,tt=(tt.nodeType===9?tt:tt.ownerDocument).__reactViewTransition,tt!=null&&(Xe.count++,Xe.waitingForViewTransition=!0,Xe=wu.bind(Xe),tt.finished.then(Xe,Xe))),Xe=(h&62914560)===h?Sf-de():(h&4194048)===h?Gx-de():0,Xe=lA(Te,Xe),Xe!==null)){La=h,t.cancelPendingCommit=Xe($x.bind(null,t,i,h,r,l,f,y,N,H,te,ce,Te,null,K,le)),Kr(t,h,y,!te);return}$x(t,i,h,r,l,f,y,N,H,te,ce,Te)}function ab(t){for(var i=t;;){var r=i.tag;if((r===0||r===11||r===15)&&i.flags&16384&&(r=i.updateQueue,r!==null&&(r=r.stores,r!==null)))for(var l=0;l<r.length;l++){var f=r[l],h=f.getSnapshot;f=f.value;try{if(!wi(h(),f))return!1}catch{return!1}}if(r=i.child,i.subtreeFlags&16384&&r!==null)r.return=i,i=r;else{if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Kr(t,i,r,l){i=Hl(t,i),i&=~xf,i&=~Vs,t.suspendedLanes|=i,t.pingedLanes&=~i,l&&(t.warmLanes|=i),l=t.expirationTimes;for(var f=i;0<f;){var h=31-Ke(f),y=1<<h;l[h]=-1,f&=~y}r!==0&&Gl(t,r,i)}function Tf(){return(Yt&6)===0?(Mu(0),!1):!0}function Op(){if(Nt!==null){if(Jt===0)var t=Nt.return;else t=Nt,er=Ns=null,Vh(t),No=null,ru=0,t=Nt;for(;t!==null;)px(t.alternate,t),t=t.return;Nt=null}}function Xo(t,i){var r=t.timeoutHandle;return r!==-1&&(t.timeoutHandle=-1,Cb(r)),r=t.cancelPendingCommit,r!==null&&(t.cancelPendingCommit=null,r()),La=0,Op(),rn=t,Nt=r=Ja(t.current,null),Ut=i,Jt=0,Li=null,Yr=!1,zo=wr(t,i),Np=!1,Bo=Ui=xf=Vs=jr=En=0,mi=Su=null,Dp=!1,sr=Hl(t,i),Dc(),r}function Wx(t,i){yt=null,Re.H=nf,i===wo||i===Vc?(i=$_(),Jt=3):i===wh?(i=$_(),Jt=4):Jt=i===ip?8:i!==null&&typeof i=="object"&&typeof i.then=="function"?6:1,Li=i,Nt===null&&(En=1,af(t,Ki(i,t.current)))}function Yx(){var t=Yn.current;return t===null?!0:(Ut&4194048)===Ut?ti===null:(Ut&62914560)===Ut||(Ut&536870912)!==0?t===ti:!1}function jx(){var t=Re.H;return Re.H=nf,t===null?nf:t}function Zx(){var t=Re.A;return Re.A=nb,t}function bf(){En=4,Yr||(Ut&4194048)!==Ut&&Yn.current!==null||(zo=!0),(jr&134217727)===0&&(Vs&134217727)===0||rn===null||Kr(rn,Ut,Ui,!1)}function Pp(t,i,r){var l=Yt;Yt|=2;var f=jx(),h=Zx();(rn!==t||Ut!==i)&&(Mf=null,Xo(t,i)),i=!1;var y=En;e:do try{if(Jt!==0&&Nt!==null){var N=Nt,H=Li;switch(Jt){case 8:Op(),y=6;break e;case 3:case 2:case 9:case 6:Yn.current===null&&(i=!0);var te=Jt;if(Jt=0,Li=null,qo(t,N,H,te),r&&zo){y=0;break e}break;default:te=Jt,Jt=0,Li=null,qo(t,N,H,te)}}rb(),y=En;break}catch(ce){Wx(t,ce)}while(!0);return i&&t.shellSuspendCounter++,er=Ns=null,Yt=l,Re.H=f,Re.A=h,Nt===null&&(rn=null,Ut=0,Dc()),y}function rb(){for(;Nt!==null;)Kx(Nt)}function sb(t,i){var r=Yt;Yt|=2;var l=jx(),f=Zx();rn!==t||Ut!==i?(Mf=null,yf=de()+500,Xo(t,i)):zo=wr(t,i);e:do try{if(Jt!==0&&Nt!==null){i=Nt;var h=Li;t:switch(Jt){case 1:Jt=0,Li=null,qo(t,i,h,1);break;case 2:case 9:if(Q_(h)){Jt=0,Li=null,Qx(i);break}i=function(){Jt!==2&&Jt!==9||rn!==t||(Jt=7),Ua(t)},h.then(i,i);break e;case 3:Jt=7;break e;case 4:Jt=5;break e;case 7:Q_(h)?(Jt=0,Li=null,Qx(i)):(Jt=0,Li=null,qo(t,i,h,7));break;case 5:var y=null;switch(Nt.tag){case 26:y=Nt.memoizedState;case 5:case 27:var N=Nt;if(y?VS(y):N.stateNode.complete){Jt=0,Li=null;var H=N.sibling;if(H!==null)Nt=H;else{var te=N.return;te!==null?(Nt=te,Af(te)):Nt=null}break t}}Jt=0,Li=null,qo(t,i,h,5);break;case 6:Jt=0,Li=null,qo(t,i,h,6);break;case 8:Op(),En=6;break e;default:throw Error(a(462))}}ob();break}catch(ce){Wx(t,ce)}while(!0);return er=Ns=null,Re.H=l,Re.A=f,Yt=r,Nt!==null?0:(rn=null,Ut=0,Dc(),En)}function ob(){for(;Nt!==null&&!Ce();)Kx(Nt)}function Kx(t){var i=dx(t.alternate,t,sr);t.memoizedProps=t.pendingProps,i===null?Af(t):Nt=i}function Qx(t){var i=t,r=i.alternate;switch(i.tag){case 15:case 0:i=rx(r,i,i.pendingProps,i.type,void 0,Ut);break;case 11:i=rx(r,i,i.pendingProps,i.type.render,i.ref,Ut);break;case 5:Vh(i);var l=i;l===Hn&&(Ct?(Fc(l),l.tag===5&&l.stateNode!=null&&(ln=l.stateNode)):(Fc(l),Ct=!0));default:px(r,i),i=Nt=H_(i,sr),i=dx(r,i,sr)}t.memoizedProps=t.pendingProps,i===null?Af(t):Nt=i}function qo(t,i,r,l){er=Ns=null,Vh(i),No=null,ru=0;var f=i.return;try{if(jT(t,f,i,r,Ut)){En=1,af(t,Ki(r,t.current)),Nt=null;return}}catch(h){if(f!==null)throw Nt=f,h;En=1,af(t,Ki(r,t.current)),Nt=null;return}i.flags&32768?(Ct||l===1?t=!0:zo||(Ut&536870912)!==0?t=!1:(Yr=t=!0,(l===2||l===9||l===3||l===6)&&(l=Yn.current,l!==null&&l.tag===13&&(l.flags|=16384))),Jx(i,t)):Af(i)}function Af(t){var i=t;do{if((i.flags&32768)!==0){Jx(i,Yr);return}t=i.return;var r=JT(i.alternate,i,sr);if(r!==null){Nt=r;return}if(i=i.sibling,i!==null){Nt=i;return}Nt=i=t}while(i!==null);En===0&&(En=5)}function Jx(t,i){do{var r=$T(t.alternate,t);if(r!==null){r.flags&=32767,Nt=r;return}if(r=t.return,r!==null&&(r.flags|=32768,r.subtreeFlags=0,r.deletions=null),!i&&(t=t.sibling,t!==null)){Nt=t;return}Nt=t=r}while(t!==null);En=6,Nt=null}function $x(t,i,r,l,f,h,y,N,H,te,ce,Te){t.cancelPendingCommit=null;do Rf();while(gn!==0);if((Yt&6)!==0)throw Error(a(327));if(i!==null){if(i===t.current)throw Error(a(177));t===rn&&(Nt=rn=null,Ut=0),ks=i,pa=t,La=r,Up=f,Vx=l,lb(t,i,r,y,N,H,Te)}}function lb(t,i,r,l,f,h,y){var N=i.lanes|i.childLanes;if(Lp=N,N|=gh,po(t,r,N,l,f,h),Go=null,(r&335544064)===r?(Vo=IT(t),l=10262):(Vo=null,l=10256),(i.subtreeFlags&l)!==0||(i.flags&l)!==0?(t.callbackNode=null,t.callbackPriority=0,pb(ve,function(){return Bp(),null})):(t.callbackNode=null,t.callbackPriority=0),df=!1,l=(i.flags&13878)!==0,(i.subtreeFlags&13878)!==0||l){l=Re.T,Re.T=null,f=Ve.p,Ve.p=2,h=Yt,Yt|=4;try{eb(t,i,r)}finally{Yt=h,Ve.p=f,Re.T=l}}gn=1,df?Ho=Ob(y,t.containerInfo,Vo,Ip,Fp,cb,zp,Bp,ub):(Ip(),Fp(),zp())}function ub(t){if(gn!==0){var i=pa.onRecoverableError;i(t,{componentStack:null})}}function cb(){gn===3&&(gn=0,Px(ks,pa),gn=4)}function Ip(){if(gn===1){gn=0;var t=pa,i=ks,r=La,l=(i.flags&13878)!==0;if((i.subtreeFlags&13878)!==0||l){l=Re.T,Re.T=null;var f=Ve.p;Ve.p=2;var h=Yt;Yt|=4;try{_u=mf=!1,Ux(i,t,r),r=Qp;var y=N_(t.containerInfo),N=r.focusedElem,H=r.selectionRange;if(y!==N&&N&&N.ownerDocument&&w_(N.ownerDocument.documentElement,N)){if(H!==null&&fh(N)){var te=H.start,ce=H.end;if(ce===void 0&&(ce=te),"selectionStart"in N)N.selectionStart=te,N.selectionEnd=Math.min(ce,N.value.length);else{var Te=N.ownerDocument||document,K=Te&&Te.defaultView||window;if(K.getSelection){var le=K.getSelection(),Xe=N.textContent.length,tt=Math.min(H.start,Xe),Mt=H.end===void 0?tt:Math.min(H.end,Xe);!le.extend&&tt>Mt&&(y=Mt,Mt=tt,tt=y);var ee=C_(N,tt),Y=C_(N,Mt);if(ee&&Y&&(le.rangeCount!==1||le.anchorNode!==ee.node||le.anchorOffset!==ee.offset||le.focusNode!==Y.node||le.focusOffset!==Y.offset)){var ie=Te.createRange();ie.setStart(ee.node,ee.offset),le.removeAllRanges(),tt>Mt?(le.addRange(ie),le.extend(Y.node,Y.offset)):(ie.setEnd(Y.node,Y.offset),le.addRange(ie))}}}}for(Te=[],le=N;le=le.parentNode;)le.nodeType===1&&Te.push({element:le,left:le.scrollLeft,top:le.scrollTop});for(typeof N.focus=="function"&&N.focus(),N=0;N<Te.length;N++){var Ee=Te[N];Ee.element.scrollLeft=Ee.left,Ee.element.scrollTop=Ee.top}}$o=!!Kp,Qp=Kp=null}finally{Yt=h,Ve.p=f,Re.T=l}}t.current=i,gn=2}}function Fp(){if(gn===2){gn=0;var t=pa,i=ks,r=(i.flags&8772)!==0;if((i.subtreeFlags&8772)!==0||r){r=Re.T,Re.T=null;var l=Ve.p;Ve.p=2;var f=Yt;Yt|=4;try{Rx(t,i.alternate,i)}finally{Yt=f,Ve.p=l,Re.T=r}}gn=3}}function zp(){if(gn===4||gn===3){gn=0;var t=Ho;Ho=null,Pe();var i=pa,r=ks,l=La,f=Vx,h=(l&335544064)===l?10262:10256;if((r.subtreeFlags&h)!==0||(r.flags&h)!==0?gn=5:(gn=0,ks=pa=null,eS(i,i.pendingLanes)),h=i.pendingLanes,h===0&&(Zr=null),mo(l),r=r.stateNode,ot&&typeof ot.onCommitFiberRoot=="function")try{ot.onCommitFiberRoot(nt,r,void 0,(r.current.flags&128)===128)}catch{}if(f!==null){r=Re.T,h=Ve.p,Ve.p=2,Re.T=null;try{for(var y=i.onRecoverableError,N=0;N<f.length;N++){var H=f[N];y(H.value,{componentStack:H.stack})}}finally{Re.T=r,Ve.p=h}}if(f=Go,y=Vo,Vo=null,f!==null&&(Go=null,y===null&&(y=[]),t!==null))for(H=0;H<f.length;H++)r=(0,f[H])(y),r!==void 0&&t.finished.finally(r);(La&3)!==0&&Rf(),Ua(i),h=i.pendingLanes,(l&261930)!==0&&(h&42)!==0?i===Ef?yu++:(yu=0,Ef=i):(yu=0,Ef=null),Mu(0)}}function eS(t,i){(t.pooledCacheLanes&=i)===0&&(i=t.pooledCache,i!=null&&(t.pooledCache=null,nu(i)))}function Rf(){return Ho!==null&&(Ho.skipTransition(),Ho=null),Ip(),Fp(),zp(),Bp()}function Bp(){if(gn!==5)return!1;var t=pa,i=Lp;Lp=0;var r=mo(La),l=Re.T,f=Ve.p;try{Ve.p=32>r?32:r,Re.T=null,r=Up,Up=null;var h=pa,y=La;if(gn=0,ks=pa=null,La=0,(Yt&6)!==0)throw Error(a(331));var N=Yt;if(Yt|=4,Bx(h.current),Ix(h,h.current,y,r),Yt=N,Mu(0,!1),ot&&typeof ot.onPostCommitFiberRoot=="function")try{ot.onPostCommitFiberRoot(nt,h)}catch{}return!0}finally{Ve.p=f,Re.T=l,eS(t,i)}}function tS(t,i,r){i=Ki(r,i),i=np(t.stateNode,i,2),t=Gr(t,i,2),t!==null&&(Nr(t,2),Ua(t))}function $t(t,i,r){if(t.tag===3)tS(t,t,r);else for(;i!==null;){if(i.tag===3){tS(i,t,r);break}else if(i.tag===1){var l=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(Zr===null||!Zr.has(l))){t=Ki(r,t),r=Qv(2),l=Gr(i,r,2),l!==null&&(Jv(r,l,i,t),Nr(l,2),Ua(l));break}}i=i.return}}function Hp(t,i,r){var l=t.pingCache;if(l===null){l=t.pingCache=new ib;var f=new Set;l.set(i,f)}else f=l.get(i),f===void 0&&(f=new Set,l.set(i,f));f.has(r)||(Np=!0,f.add(r),t=fb.bind(null,t,i,r),i.then(t,t))}function fb(t,i,r){var l=t.pingCache;l!==null&&l.delete(i),t.pingedLanes|=t.suspendedLanes&r,t.warmLanes&=~r,rn===t&&(Ut&r)===r&&((En===4||En===3&&(Ut&62914560)===Ut&&300>de()-Sf)&&(Yt&2)===0?Xo(t,0):xf|=r,Bo===Ut&&(Bo=0)),Ua(t)}function nS(t,i){i===0&&(i=fo()),t=Rs(t,i),t!==null&&(Nr(t,i),Ua(t))}function db(t){var i=t.memoizedState,r=0;i!==null&&(r=i.retryLane),nS(t,r)}function hb(t,i){var r=0;switch(t.tag){case 31:case 13:var l=t.stateNode,f=t.memoizedState;f!==null&&(r=f.retryLane);break;case 19:l=t.stateNode;break;case 22:l=t.stateNode._retryCache;break;default:throw Error(a(314))}l!==null&&l.delete(i),nS(t,r)}function pb(t,i){return xe(t,i)}var Wo=null,Yo=null,Gp=!1,Cf=!1,Vp=!1,Qr=0;function Ua(t){t!==Yo&&t.next===null&&(Yo===null?Wo=Yo=t:Yo=Yo.next=t),Cf=!0,Gp||(Gp=!0,gb())}function Mu(t,i){if(!Vp&&Cf){Vp=!0;do for(var r=!1,l=Wo;l!==null;){if(t!==0){var f=l.pendingLanes;if(f===0)var h=0;else{var y=l.suspendedLanes,N=l.pingedLanes;h=(1<<31-Ke(42|t)+1)-1,h&=f&~(y&~N),h=h&201326741?h&201326741|1:h?h|2:0}h!==0&&(r=!0,sS(l,h))}else h=Ut,h=co(l,l===rn?h:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(h&3)===0||wr(l,h)||(r=!0,sS(l,h));l=l.next}while(r);Vp=!1}}function mb(){iS()}function iS(){Cf=Gp=!1;var t=0;Qr!==0&&Rb()&&(t=Qr);for(var i=de(),r=null,l=Wo;l!==null;){var f=l.next,h=aS(l,i);h===0?(l.next=null,r===null?Wo=f:r.next=f,f===null&&(Yo=r)):(r=l,(t!==0||(h&3)!==0)&&(Cf=!0)),l=f}gn!==0&&gn!==5||Mu(t),Qr!==0&&(Qr=0)}function aS(t,i){for(var r=t.suspendedLanes,l=t.pingedLanes,f=t.expirationTimes,h=t.pendingLanes&-62914561;0<h;){var y=31-Ke(h),N=1<<y,H=f[y];H===-1?((N&r)===0||(N&l)!==0)&&(f[y]=Ya(N,i)):H<=i&&(t.expiredLanes|=N),h&=~N}if(i=rn,r=Ut,r=co(t,t===i?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),l=t.callbackNode,r===0||t===i&&(Jt===2||Jt===9)||t.cancelPendingCommit!==null)return l!==null&&l!==null&&ge(l),t.callbackNode=null,t.callbackPriority=0;if((r&3)===0||wr(t,r)){if(i=r&-r,i===t.callbackPriority)return i;switch(l!==null&&ge(l),mo(r)){case 2:case 8:r=X;break;case 32:r=ve;break;case 268435456:r=ze;break;default:r=ve}return l=rS.bind(null,t),r=xe(r,l),t.callbackPriority=i,t.callbackNode=r,i}return l!==null&&l!==null&&ge(l),t.callbackPriority=2,t.callbackNode=null,2}function rS(t,i){if(gn!==0&&gn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var r=t.callbackNode;if(Rf()&&t.callbackNode!==r)return null;var l=Ut;return l=co(t,t===rn?l:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),l===0?null:(Xx(t,l,i),aS(t,de()),t.callbackNode!=null&&t.callbackNode===r?rS.bind(null,t):null)}function sS(t,i){if(Rf())return null;Xx(t,i,!0)}function gb(){wb(function(){(Yt&6)!==0?xe(Oe,mb):iS()})}function kp(){if(Qr===0){var t=Us;t===0&&(t=hn,hn<<=1,(hn&261888)===0&&(hn=256)),Qr=t}return Qr}function oS(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Ec(t)}function _b(t,i,r,l,f){if(i==="submit"&&r&&r.stateNode===f){var h=oS((f[qn]||null).action),y=l.submitter;y&&(i=(i=y[qn]||null)?oS(i.formAction):y.getAttribute("formAction"),i!==null&&(h=i,y=null));var N=new Rc("action","action",null,l,f);t.push({event:N,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(Qr!==0){var H=new FormData(f,y);Qh(r,{pending:!0,data:H,method:f.method,action:h},null,H)}}else typeof h=="function"&&(N.preventDefault(),H=new FormData(f,y),Qh(r,{pending:!0,data:H,method:f.method,action:h},h,H))},currentTarget:f}]})}}for(var Xp=0;Xp<mh.length;Xp++){var qp=mh[Xp],vb=qp.toLowerCase(),xb=qp[0].toUpperCase()+qp.slice(1);ca(vb,"on"+xb)}ca(U_,"onAnimationEnd"),ca(O_,"onAnimationIteration"),ca(P_,"onAnimationStart"),ca("dblclick","onDoubleClick"),ca("focusin","onFocus"),ca("focusout","onBlur"),ca(CT,"onTransitionRun"),ca(wT,"onTransitionStart"),ca(NT,"onTransitionCancel"),ca(I_,"onTransitionEnd"),mn("onMouseEnter",["mouseout","mouseover"]),mn("onMouseLeave",["mouseout","mouseover"]),mn("onPointerEnter",["pointerout","pointerover"]),mn("onPointerLeave",["pointerout","pointerover"]),It("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),It("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),It("onBeforeInput",["compositionend","keypress","textInput","paste"]),It("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),It("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),It("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Eu="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Sb=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Eu));function lS(t,i){i=(i&4)!==0;for(var r=0;r<t.length;r++){var l=t[r],f=l.event;l=l.listeners;e:{var h=void 0;if(i)for(var y=l.length-1;0<=y;y--){var N=l[y],H=N.instance,te=N.currentTarget;if(N=N.listener,H!==h&&f.isPropagationStopped())break e;h=N,f.currentTarget=te;try{h(f)}catch(ce){Nc(ce)}f.currentTarget=null,h=H}else for(y=0;y<l.length;y++){if(N=l[y],H=N.instance,te=N.currentTarget,N=N.listener,H!==h&&f.isPropagationStopped())break e;h=N,f.currentTarget=te;try{h(f)}catch(ce){Nc(ce)}f.currentTarget=null,h=H}}}}function Dt(t,i){var r=i[W];r===void 0&&(r=i[W]=new Set);var l=t+"__bubble";r.has(l)||(uS(i,t,2,!1),r.add(l))}function Wp(t,i,r){var l=0;i&&(l|=4),uS(r,t,l,i)}var wf="_reactListening"+Math.random().toString(36).slice(2);function Yp(t){if(!t[wf]){t[wf]=!0,pn.forEach(function(r){r!=="selectionchange"&&(Sb.has(r)||Wp(r,!1,t),Wp(r,!0,t))});var i=t.nodeType===9?t:t.ownerDocument;i===null||i[wf]||(i[wf]=!0,Wp("selectionchange",!1,i))}}function uS(t,i,r,l){switch(JS(i)){case 2:var f=dA;break;case 8:f=hA;break;default:f=hm}r=f.bind(null,i,r,t),f=void 0,!th||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(f=!0),l?f!==void 0?t.addEventListener(i,r,{capture:!0,passive:f}):t.addEventListener(i,r,!0):f!==void 0?t.addEventListener(i,r,{passive:f}):t.addEventListener(i,r,!1)}function jp(t,i,r,l,f){var h=l;if((i&1)===0&&(i&2)===0&&l!==null)e:for(;;){if(l===null)return;var y=l.tag;if(y===3||y===4){var N=l.stateNode.containerInfo;if(N===f)break;if(y===4)for(y=l.return;y!==null;){var H=y.tag;if((H===3||H===4)&&y.stateNode.containerInfo===f)return;y=y.return}for(;N!==null;){if(y=ke(N),y===null)return;if(H=y.tag,H===5||H===6||H===26||H===27){l=h=y;continue e}N=N.parentNode}}l=l.return}u_(function(){var te=h,ce=$d(r),Te=[];e:{var K=F_.get(t);if(K!==void 0){var le=Rc,Xe=t;switch(t){case"keypress":if(bc(r)===0)break e;case"keydown":case"keyup":le=aT;break;case"focusin":Xe="focus",le=rh;break;case"focusout":Xe="blur",le=rh;break;case"beforeblur":case"afterblur":le=rh;break;case"click":if(r.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":le=d_;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":le=W1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":le=uT;break;case U_:case O_:case P_:le=Z1;break;case I_:le=fT;break;case"scroll":case"scrollend":le=X1;break;case"wheel":le=hT;break;case"copy":case"cut":case"paste":le=Q1;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":le=p_;break;case"submit":le=oT;break;case"toggle":case"beforetoggle":le=mT}var tt=(i&4)!==0,Mt=!tt&&(t==="scroll"||t==="scrollend"),ee=tt?K!==null?K+"Capture":null:K;tt=[];for(var Y=te,ie;Y!==null;){var Ee=Y;if(ie=Ee.stateNode,Ee=Ee.tag,Ee!==5&&Ee!==26&&Ee!==27||ie===null||ee===null||(Ee=ql(Y,ee),Ee!=null&&tt.push(Tu(Y,Ee,ie))),Mt)break;Y=Y.return}0<tt.length&&(K=new le(K,Xe,null,r,ce),Te.push({event:K,listeners:tt}))}}if((i&7)===0){e:{if(le=t==="mouseover"||t==="pointerover",K=t==="mouseout"||t==="pointerout",le&&r!==Jd&&(Xe=r.relatedTarget||r.fromElement)&&(ke(Xe)||Xe[D]))break e;(K||le)&&(Xe=ce.window===ce?ce:(le=ce.ownerDocument)?le.defaultView||le.parentWindow:window,K?(le=r.relatedTarget||r.toElement,K=te,le=le?ke(le):null,le!==null&&(Mt=u(le),tt=le.tag,le!==Mt||tt!==5&&tt!==27&&tt!==6)&&(le=null)):(K=null,le=te),K!==le&&(tt=d_,Ee="onMouseLeave",ee="onMouseEnter",Y="mouse",(t==="pointerout"||t==="pointerover")&&(tt=p_,Ee="onPointerLeave",ee="onPointerEnter",Y="pointer"),Mt=K==null?Xe:ct(K),ie=le==null?Xe:ct(le),Xe=new tt(Ee,Y+"leave",K,r,ce),Xe.target=Mt,Xe.relatedTarget=ie,Ee=null,ke(ce)===te&&(tt=new tt(ee,Y+"enter",le,r,ce),tt.target=ie,tt.relatedTarget=Mt,Ee=tt),Mt=Ee,tt=K&&le?F(K,le,yb):null,K!==null&&cS(Te,Xe,K,tt,!1),le!==null&&Mt!==null&&cS(Te,Mt,le,tt,!0)))}e:{if(K=te?ct(te):window,le=K.nodeName&&K.nodeName.toLowerCase(),le==="select"||le==="input"&&K.type==="file")var Qe=M_;else if(S_(K))if(E_)Qe=bT;else{Qe=ET;var Ot=MT}else le=K.nodeName,!le||le.toLowerCase()!=="input"||K.type!=="checkbox"&&K.type!=="radio"?te&&Qd(te.elementType)&&(Qe=M_):Qe=TT;if(Qe&&(Qe=Qe(t,te))){y_(Te,Qe,r,ce);break e}Ot&&Ot(t,K,te)}switch(Ot=te?ct(te):window,t){case"focusin":(S_(Ot)||Ot.contentEditable==="true")&&(yo=Ot,dh=te,$l=null);break;case"focusout":$l=dh=yo=null;break;case"mousedown":hh=!0;break;case"contextmenu":case"mouseup":case"dragend":hh=!1,D_(Te,r,ce);break;case"selectionchange":if(RT)break;case"keydown":case"keyup":D_(Te,r,ce)}var at;if(oh)e:{switch(t){case"compositionstart":var ft="onCompositionStart";break e;case"compositionend":ft="onCompositionEnd";break e;case"compositionupdate":ft="onCompositionUpdate";break e}ft=void 0}else So?v_(t,r)&&(ft="onCompositionEnd"):t==="keydown"&&r.keyCode===229&&(ft="onCompositionStart");ft&&(m_&&r.locale!=="ko"&&(So||ft!=="onCompositionStart"?ft==="onCompositionEnd"&&So&&(at=c_()):(Lr=ce,nh="value"in Lr?Lr.value:Lr.textContent,So=!0)),Ot=Nf(te,ft),0<Ot.length&&(ft=new h_(ft,t,null,r,ce),Te.push({event:ft,listeners:Ot}),at?ft.data=at:(at=x_(r),at!==null&&(ft.data=at)))),(at=_T?vT(t,r):xT(t,r))&&(ft=Nf(te,"onBeforeInput"),0<ft.length&&(Ot=new h_("onBeforeInput","beforeinput",null,r,ce),Te.push({event:Ot,listeners:ft}),Ot.data=at)),_b(Te,t,te,r,ce)}lS(Te,i)})}function Tu(t,i,r){return{instance:t,listener:i,currentTarget:r}}function Nf(t,i){for(var r=i+"Capture",l=[];t!==null;){var f=t,h=f.stateNode;if(f=f.tag,f!==5&&f!==26&&f!==27||h===null||(f=ql(t,r),f!=null&&l.unshift(Tu(t,f,h)),f=ql(t,i),f!=null&&l.push(Tu(t,f,h))),t.tag===3)return l;t=t.return}return[]}function yb(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function cS(t,i,r,l,f){for(var h=i._reactName,y=[];r!==null&&r!==l;){var N=r,H=N.alternate,te=N.stateNode;if(N=N.tag,H!==null&&H===l)break;N!==5&&N!==26&&N!==27||te===null||(H=te,f?(te=ql(r,h),te!=null&&y.unshift(Tu(r,te,H))):f||(te=ql(r,h),te!=null&&y.push(Tu(r,te,H)))),r=r.return}y.length!==0&&t.push({event:i,listeners:y})}var Mb=/\r\n?/g,Eb=/\u0000|\uFFFD/g;function fS(t){return(typeof t=="string"?t:""+t).replace(Mb,`
`).replace(Eb,"")}function dS(t,i){return i=fS(i),fS(t)===i}function en(t,i,r,l,f,h){switch(r){case"children":if(typeof l=="string")i==="body"||i==="textarea"&&l===""||_o(t,l);else if(typeof l=="number"||typeof l=="bigint")i!=="body"&&_o(t,""+l);else return;break;case"className":Wi(t,"class",l);break;case"tabIndex":Wi(t,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":Wi(t,r,l);break;case"style":o_(t,l,h);return;case"data":if(i!=="object"){Wi(t,"data",l);break}case"src":case"href":if(l===""&&(i!=="a"||r!=="href")){t.removeAttribute(r);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){t.removeAttribute(r);break}l=Ec(l),t.setAttribute(r,l);break;case"action":case"formAction":if(typeof l=="function"){t.setAttribute(r,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof h=="function"&&(r==="formAction"?(i!=="input"&&en(t,i,"name",f.name,f,null),en(t,i,"formEncType",f.formEncType,f,null),en(t,i,"formMethod",f.formMethod,f,null),en(t,i,"formTarget",f.formTarget,f,null)):(en(t,i,"encType",f.encType,f,null),en(t,i,"method",f.method,f,null),en(t,i,"target",f.target,f,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){t.removeAttribute(r);break}l=Ec(l),t.setAttribute(r,l);break;case"onClick":l!=null&&(t.onclick=Ea);return;case"onScroll":l!=null&&Dt("scroll",t);return;case"onScrollEnd":l!=null&&Dt("scrollend",t);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(a(61));if(r=l.__html,r!=null){if(f.children!=null)throw Error(a(60));h?.__html!==r&&(t.innerHTML=r)}}break;case"multiple":t.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":t.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){t.removeAttribute("xlink:href");break}r=Ec(l),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",r);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(r,l):t.removeAttribute(r);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(r,""):t.removeAttribute(r);break;case"capture":case"download":l===!0?t.setAttribute(r,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(r,l):t.removeAttribute(r);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?t.setAttribute(r,l):t.removeAttribute(r);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?t.removeAttribute(r):t.setAttribute(r,l);break;case"popover":Dt("beforetoggle",t),Dt("toggle",t),Ci(t,"popover",l);break;case"xlinkActuate":xt(t,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":xt(t,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":xt(t,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":xt(t,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":xt(t,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":xt(t,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":xt(t,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":xt(t,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":xt(t,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":Ci(t,"is",l);break;case"innerText":case"textContent":return;default:if(!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")r=V1.get(r)||r,Ci(t,r,l);else return}dt=!0}function Zp(t,i,r,l,f,h){switch(r){case"style":o_(t,l,h);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(a(61));if(r=l.__html,r!=null){if(f.children!=null)throw Error(a(60));h?.__html!==r&&(t.innerHTML=r)}}break;case"children":if(typeof l=="string")_o(t,l);else if(typeof l=="number"||typeof l=="bigint")_o(t,""+l);else return;break;case"onScroll":l!=null&&Dt("scroll",t);return;case"onScrollEnd":l!=null&&Dt("scrollend",t);return;case"onClick":l!=null&&(t.onclick=Ea);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Qt.hasOwnProperty(r))e:{if(r[0]==="o"&&r[1]==="n"&&(f=r.endsWith("Capture"),h=r.slice(2,f?r.length-7:void 0),i=t[qn]||null,i=i!=null?i[r]:null,typeof i=="function"&&t.removeEventListener(h,i,f),typeof l=="function")){typeof i!="function"&&i!==null&&(r in t?t[r]=null:t.hasAttribute(r)&&t.removeAttribute(r)),t.addEventListener(h,l,f);break e}dt=!0,r in t?t[r]=l:l===!0?t.setAttribute(r,""):Ci(t,r,l)}return}dt=!0}function Kn(t,i,r){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Dt("error",t),Dt("load",t);var l=!1,f=!1,h;for(h in r)if(r.hasOwnProperty(h)){var y=r[h];if(y!=null)switch(h){case"src":l=!0;break;case"srcSet":f=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:en(t,i,h,y,r,null)}}f&&en(t,i,"srcSet",r.srcSet,r,null),l&&en(t,i,"src",r.src,r,null);return;case"input":Dt("invalid",t);var N=h=y=f=null,H=null,te=null;for(l in r)if(r.hasOwnProperty(l)){var ce=r[l];if(ce!=null)switch(l){case"name":f=ce;break;case"type":y=ce;break;case"checked":H=ce;break;case"defaultChecked":te=ce;break;case"value":h=ce;break;case"defaultValue":N=ce;break;case"children":case"dangerouslySetInnerHTML":if(ce!=null)throw Error(a(137,i));break;default:en(t,i,l,ce,r,null)}}i_(t,h,N,H,te,y,f,!1);return;case"select":Dt("invalid",t),l=y=h=null;for(f in r)if(r.hasOwnProperty(f)&&(N=r[f],N!=null))switch(f){case"value":h=N;break;case"defaultValue":y=N;break;case"multiple":l=N;default:en(t,i,f,N,r,null)}i=h,r=y,t.multiple=!!l,i!=null?go(t,!!l,i,!1):r!=null&&go(t,!!l,r,!0);return;case"textarea":Dt("invalid",t),h=f=l=null;for(y in r)if(r.hasOwnProperty(y)&&(N=r[y],N!=null))switch(y){case"value":l=N;break;case"defaultValue":f=N;break;case"children":h=N;break;case"dangerouslySetInnerHTML":if(N!=null)throw Error(a(91));break;default:en(t,i,y,N,r,null)}r_(t,l,f,h);return;case"option":for(H in r)r.hasOwnProperty(H)&&(l=r[H],l!=null)&&(H==="selected"?t.selected=l&&typeof l!="function"&&typeof l!="symbol":en(t,i,H,l,r,null));return;case"dialog":Dt("beforetoggle",t),Dt("toggle",t),Dt("cancel",t),Dt("close",t);break;case"iframe":case"object":Dt("load",t);break;case"video":case"audio":for(l=0;l<Eu.length;l++)Dt(Eu[l],t);break;case"image":Dt("error",t),Dt("load",t);break;case"details":Dt("toggle",t);break;case"embed":case"source":case"link":Dt("error",t),Dt("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(te in r)if(r.hasOwnProperty(te)&&(l=r[te],l!=null))switch(te){case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:en(t,i,te,l,r,null)}return;default:if(Qd(i)){for(ce in r)r.hasOwnProperty(ce)&&(l=r[ce],l!==void 0&&Zp(t,i,ce,l,r,void 0));return}}for(N in r)r.hasOwnProperty(N)&&(l=r[N],l!=null&&en(t,i,N,l,r,null))}var Tb={};function bb(t,i,r,l){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var f=null,h=null,y=null,N=null,H=null,te=null,ce=null;for(le in r){var Te=r[le];if(r.hasOwnProperty(le)&&Te!=null)switch(le){case"checked":break;case"value":break;case"defaultValue":H=Te;default:l.hasOwnProperty(le)||en(t,i,le,null,l,Te)}}for(var K in l){var le=l[K];if(Te=r[K],l.hasOwnProperty(K)&&(le!=null||Te!=null))switch(K){case"type":le!==Te&&(dt=!0),h=le;break;case"name":le!==Te&&(dt=!0),f=le;break;case"checked":le!==Te&&(dt=!0),te=le;break;case"defaultChecked":le!==Te&&(dt=!0),ce=le;break;case"value":le!==Te&&(dt=!0),y=le;break;case"defaultValue":le!==Te&&(dt=!0),N=le;break;case"children":case"dangerouslySetInnerHTML":if(le!=null)throw Error(a(137,i));break;default:le!==Te&&en(t,i,K,le,l,Te)}}Zd(t,y,N,H,te,ce,h,f);return;case"select":le=y=N=K=null;for(h in r)if(H=r[h],r.hasOwnProperty(h)&&H!=null)switch(h){case"value":break;case"multiple":le=H;default:l.hasOwnProperty(h)||en(t,i,h,null,l,H)}for(f in l)if(h=l[f],H=r[f],l.hasOwnProperty(f)&&(h!=null||H!=null))switch(f){case"value":h!==H&&(dt=!0),K=h;break;case"defaultValue":h!==H&&(dt=!0),N=h;break;case"multiple":h!==H&&(dt=!0),y=h;default:h!==H&&en(t,i,f,h,l,H)}i=N,r=y,l=le,K!=null?go(t,!!r,K,!1):!!l!=!!r&&(i!=null?go(t,!!r,i,!0):go(t,!!r,r?[]:"",!1));return;case"textarea":le=K=null;for(N in r)if(f=r[N],r.hasOwnProperty(N)&&f!=null&&!l.hasOwnProperty(N))switch(N){case"value":break;case"children":break;default:en(t,i,N,null,l,f)}for(y in l)if(f=l[y],h=r[y],l.hasOwnProperty(y)&&(f!=null||h!=null))switch(y){case"value":f!==h&&(dt=!0),K=f;break;case"defaultValue":f!==h&&(dt=!0),le=f;break;case"children":break;case"dangerouslySetInnerHTML":if(f!=null)throw Error(a(91));break;default:f!==h&&en(t,i,y,f,l,h)}a_(t,K,le);return;case"option":for(var Xe in r)K=r[Xe],r.hasOwnProperty(Xe)&&K!=null&&!l.hasOwnProperty(Xe)&&(Xe==="selected"?t.selected=!1:en(t,i,Xe,null,l,K));for(H in l)K=l[H],le=r[H],l.hasOwnProperty(H)&&K!==le&&(K!=null||le!=null)&&(H==="selected"?(K!==le&&(dt=!0),t.selected=K&&typeof K!="function"&&typeof K!="symbol"):en(t,i,H,K,l,le));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var tt in r)K=r[tt],r.hasOwnProperty(tt)&&K!=null&&!l.hasOwnProperty(tt)&&en(t,i,tt,null,l,K);for(te in l)if(K=l[te],le=r[te],l.hasOwnProperty(te)&&K!==le&&(K!=null||le!=null))switch(te){case"children":case"dangerouslySetInnerHTML":if(K!=null)throw Error(a(137,i));break;default:en(t,i,te,K,l,le)}return;default:if(Qd(i)){for(var Mt in r)K=r[Mt],r.hasOwnProperty(Mt)&&K!==void 0&&!l.hasOwnProperty(Mt)&&Zp(t,i,Mt,void 0,l,K);for(ce in l)K=l[ce],le=r[ce],!l.hasOwnProperty(ce)||K===le||K===void 0&&le===void 0||Zp(t,i,ce,K,l,le);return}}for(var ee in r)K=r[ee],r.hasOwnProperty(ee)&&K!=null&&!l.hasOwnProperty(ee)&&en(t,i,ee,null,l,K);for(Te in l)K=l[Te],le=r[Te],!l.hasOwnProperty(Te)||K===le||K==null&&le==null||en(t,i,Te,K,l,le)}function hS(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Ab(){if(typeof performance.getEntriesByType=="function"){for(var t=0,i=0,r=performance.getEntriesByType("resource"),l=0;l<r.length;l++){var f=r[l],h=f.transferSize,y=f.initiatorType,N=f.duration;if(h&&N&&hS(y)){for(y=0,N=f.responseEnd,l+=1;l<r.length;l++){var H=r[l],te=H.startTime;if(te>N)break;var ce=H.transferSize,Te=H.initiatorType;ce&&hS(Te)&&(H=H.responseEnd,y+=ce*(H<N?1:(N-te)/(H-te)))}if(--l,i+=8*(h+y)/(f.duration/1e3),t++,10<t)break}}if(0<t)return i/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Kp=null,Qp=null;function bu(t){return t.nodeType===9?t:t.ownerDocument}function pS(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function mS(t,i){if(t===0)switch(i){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&i==="foreignObject"?0:t}function gS(t,i,r,l){return r=bu(r).createElement(t),r[On]=l,r[qn]=i,Kn(r,t,i),Ge(r),r}function Jp(t,i){return t==="textarea"||t==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.children=="bigint"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var $p=null;function Rb(){var t=window.event;return t&&t.type==="popstate"?t===$p?!1:($p=t,!0):($p=null,!1)}var em=typeof setTimeout=="function"?setTimeout:void 0,Cb=typeof clearTimeout=="function"?clearTimeout:void 0,_S=typeof Promise=="function"?Promise:void 0,vS=typeof requestAnimationFrame=="function"?requestAnimationFrame:em,wb=typeof queueMicrotask=="function"?queueMicrotask:typeof _S<"u"?function(t){return _S.resolve(null).then(t).catch(Nb)}:em;function Nb(t){setTimeout(function(){throw t})}function Jr(t){return t==="head"}function xS(t,i){var r=i,l=0;do{var f=r.nextSibling;if(t.removeChild(r),f&&f.nodeType===8)if(r=f.data,r==="/$"||r==="/&"){if(l===0){t.removeChild(f),el(i);return}l--}else if(r==="$"||r==="$?"||r==="$~"||r==="$!"||r==="&")l++;else if(r==="html")lm(t.ownerDocument.documentElement);else if(r==="head"){r=t.ownerDocument.head,lm(r);for(var h=r.firstChild;h;){var y=h.nextSibling,N=h.nodeName;h[Ie]||N==="SCRIPT"||N==="STYLE"||N==="LINK"&&h.rel.toLowerCase()==="stylesheet"||r.removeChild(h),h=y}}else r==="body"&&lm(t.ownerDocument.body);r=f}while(r);el(i)}function SS(t,i){var r=t;t=0;do{var l=r.nextSibling;if(r.nodeType===1?i?(r._stashedDisplay=r.style.display,r.style.display="none"):(r.style.display=r._stashedDisplay||"",r.getAttribute("style")===""&&r.removeAttribute("style")):r.nodeType===3&&(i?(r._stashedText=r.nodeValue,r.nodeValue=""):r.nodeValue=r._stashedText||""),l&&l.nodeType===8)if(r=l.data,r==="/$"){if(t===0)break;t--}else r!=="$"&&r!=="$?"&&r!=="$~"&&r!=="$!"||t++;r=l}while(r)}function yS(t,i,r){if(i=CSS.escape(i)!==i?"r-"+btoa(i).replace(/=/g,""):i,t.style.viewTransitionName=i,r!=null&&(t.style.viewTransitionClass=r),r=getComputedStyle(t),r.display==="inline"){if(i=t.getClientRects(),i.length===1)var l=1;else for(var f=l=0;f<i.length;f++){var h=i[f];0<h.width&&0<h.height&&l++}l===1&&(t=t.style,t.display=i.length===1?"inline-block":"block",t.marginTop="-"+r.paddingTop,t.marginBottom="-"+r.paddingBottom)}}function MS(t,i){t=t.style,i=i.style;var r=i!=null?i.hasOwnProperty("viewTransitionName")?i.viewTransitionName:i.hasOwnProperty("view-transition-name")?i["view-transition-name"]:null:null;t.viewTransitionName=r==null||typeof r=="boolean"?"":(""+r).trim(),r=i!=null?i.hasOwnProperty("viewTransitionClass")?i.viewTransitionClass:i.hasOwnProperty("view-transition-class")?i["view-transition-class"]:null:null,t.viewTransitionClass=r==null||typeof r=="boolean"?"":(""+r).trim(),t.display==="inline-block"&&(i==null?t.display=t.margin="":(r=i.display,t.display=r==null||typeof r=="boolean"?"":r,r=i.margin,r!=null?t.margin=r:(r=i.hasOwnProperty("marginTop")?i.marginTop:i["margin-top"],t.marginTop=r==null||typeof r=="boolean"?"":r,i=i.hasOwnProperty("marginBottom")?i.marginBottom:i["margin-bottom"],t.marginBottom=i==null||typeof i=="boolean"?"":i)))}function Db(t,i,r){return r=r.ownerDocument.defaultView,{rect:t,abs:i.position==="absolute"||i.position==="fixed",clip:i.clipPath!=="none"||i.overflow!=="visible"||i.filter!=="none"||i.mask!=="none"||i.mask!=="none"||i.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=r.innerHeight&&t.left<=r.innerWidth}}function tm(t){var i=t.getBoundingClientRect(),r=getComputedStyle(t);return Db(i,r,t)}function Lb(t){return t.documentElement.clientHeight}function Ub(t){this.addEventListener("load",t),this.addEventListener("error",t)}function Ob(t,i,r,l,f,h,y,N,H){var te=i.nodeType===9?i:i.ownerDocument;try{var ce=te.startViewTransition({update:function(){var K=te.defaultView,le=K.navigation&&K.navigation.transition,Xe=te.fonts.status;l();var tt=[];if(Xe==="loaded"&&(Lb(te),te.fonts.status==="loading"&&tt.push(te.fonts.ready)),Xe=tt.length,t!==null)for(var Mt=t.suspenseyImages,ee=0,Y=0;Y<Mt.length;Y++){var ie=Mt[Y];if(!ie.complete){var Ee=ie.getBoundingClientRect();if(0<Ee.bottom&&0<Ee.right&&Ee.top<K.innerHeight&&Ee.left<K.innerWidth){if(ee+=kS(ie),ee>Uf){tt.length=Xe;break}ie=new Promise(Ub.bind(ie)),tt.push(ie)}}}if(0<tt.length)return K=Promise.race([Promise.all(tt),new Promise(function(Qe){return setTimeout(Qe,500)})]).then(f,f),(le?Promise.allSettled([le.finished,K]):K).then(h,h);if(f(),le)return le.finished.then(h,h);h()},types:r});te.__reactViewTransition=ce;var Te=[];return ce.ready.then(function(){for(var K=te.documentElement.getAnimations({subtree:!0}),le=0;le<K.length;le++){var Xe=K[le],tt=Xe.effect,Mt=tt.pseudoElement;if(Mt!=null&&Mt.startsWith("::view-transition")){Te.push(Xe),Xe=tt.getKeyframes();for(var ee=Mt=void 0,Y=!0,ie=0;ie<Xe.length;ie++){var Ee=Xe[ie],Qe=Ee.width;if(Mt===void 0)Mt=Qe;else if(Mt!==Qe){Y=!1;break}if(Qe=Ee.height,ee===void 0)ee=Qe;else if(ee!==Qe){Y=!1;break}delete Ee.width,delete Ee.height,Ee.transform==="none"&&delete Ee.transform}Y&&Mt!==void 0&&ee!==void 0&&(tt.setKeyframes(Xe),Y=getComputedStyle(tt.target,tt.pseudoElement),Y.width!==Mt||Y.height!==ee)&&(Y=Xe[0],Y.width=Mt,Y.height=ee,Y=Xe[Xe.length-1],Y.width=Mt,Y.height=ee,tt.setKeyframes(Xe))}}y()},function(K){te.__reactViewTransition===ce&&(te.__reactViewTransition=null);try{typeof K=="object"&&K!==null&&K.name==="InvalidStateError"&&(K.message==="View transition was skipped because document visibility state is hidden."||K.message==="Skipping view transition because document visibility state has become hidden."||K.message==="Skipping view transition because viewport size changed."||K.message==="Transition was aborted because of invalid state")&&(K=null),K!==null&&H(K)}finally{l(),f(),y()}}),ce.finished.finally(function(){for(var K=0;K<Te.length;K++)Te[K].cancel();te.__reactViewTransition===ce&&(te.__reactViewTransition=null),N()}),ce}catch{return l(),f(),y(),null}}function Xs(t,i){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+i+")"}Xs.prototype.animate=function(t,i){return i=typeof i=="number"?{duration:i}:b({},i),i.pseudoElement=this._selector,this._scope.animate(t,i)},Xs.prototype.getAnimations=function(){for(var t=this._scope,i=this._selector,r=t.getAnimations({subtree:!0}),l=[],f=0;f<r.length;f++){var h=r[f].effect;h!==null&&h.target===t&&h.pseudoElement===i&&l.push(r[f])}return l},Xs.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function ES(t){return{name:t,group:new Xs("group",t),imagePair:new Xs("image-pair",t),old:new Xs("old",t),new:new Xs("new",t)}}function Pi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}Pi.prototype.addEventListener=function(t,i,r){var l=null,f=null;if(!(r!=null&&typeof r!="boolean"&&(l=r.signal||null,l!==null&&l.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var h=this._eventListeners;if(bS(h,t,i,r)===-1){var y=this,N=i;r!=null&&typeof r!="boolean"&&r.once===!0&&(N=function(H){y.removeEventListener(t,i,r),typeof i=="function"?i.call(this,H):i.handleEvent(H)}),l!==null&&(f=y.removeEventListener.bind(y,t,i,r),l.addEventListener("abort",f,{once:!0}),f=l.removeEventListener.bind(l,"abort",f)),l=jo(r),h.push({type:t,listener:i,optionsOrUseCapture:r,attachedListener:N,cleanup:f}),_(this._fragmentFiber.child,!1,Pb,t,N,l)}this._eventListeners=h}};function Pb(t,i,r,l){return S(t).addEventListener(i,r,l),!1}Pi.prototype.removeEventListener=function(t,i,r){var l=this._eventListeners;if(l!==null&&(i=bS(l,t,i,r),i!==-1)){var f=l[i];r=f.attachedListener;var h=f.cleanup;f=jo(f.optionsOrUseCapture),_(this._fragmentFiber.child,!1,Ib,t,r,f),l.splice(i,1),h!==null&&h()}};function Ib(t,i,r,l){return S(t).removeEventListener(i,r,l),!1}function jo(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function TS(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function bS(t,i,r,l){if(t.length===0)return-1;l=TS(l);for(var f=0;f<t.length;f++){var h=t[f];if(h.type===i&&h.listener===r&&TS(h.optionsOrUseCapture)===l)return f}return-1}Pi.prototype.dispatchEvent=function(t){var i=v(this._fragmentFiber);if(i===null)return!0;i=S(i);var r=this._eventListeners;if(r!==null&&0<r.length||!t.bubbles){var l=i.nodeType===9?i.createComment(""):document.createTextNode("");if(r)for(var f=0;f<r.length;f++){var h=r[f];l.addEventListener(h.type,h.attachedListener,jo(h.optionsOrUseCapture))}if(i.appendChild(l),t=l.dispatchEvent(t),r)for(f=0;f<r.length;f++)h=r[f],l.removeEventListener(h.type,h.attachedListener,jo(h.optionsOrUseCapture));return i.removeChild(l),t}return i.dispatchEvent(t)},Pi.prototype.focus=function(t){_(this._fragmentFiber.child,!0,AS,t,void 0,void 0)};function AS(t,i){return t.tag===6?!1:(t=S(t),jb(t,i))}Pi.prototype.focusLast=function(t){var i=[];_(this._fragmentFiber.child,!0,nm,i,void 0,void 0);for(var r=i.length-1;0<=r&&!AS(i[r],t);r--);};function nm(t,i){return i.push(t),!1}Pi.prototype.blur=function(){var t=v(this._fragmentFiber);t!==null&&(t=S(t),t=bu(t).activeElement,t!==null&&_(this._fragmentFiber.child,!1,Fb,t,void 0,void 0))};function Fb(t,i){return t.tag===6?!1:(t=S(t),t===i||t.contains(i)?(i.blur(),!0):!1)}Pi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),_(this._fragmentFiber.child,!1,zb,t,void 0,void 0)};function zb(t,i){return t.tag===6||(t=S(t),i.observe(t)),!1}Pi.prototype.unobserveUsing=function(t){var i=this._observers;if(i!==null&&i.has(t)){i.delete(t),_(this._fragmentFiber.child,!1,Bb,t,void 0,void 0);for(var r=i=0;r<ma.length;r++){var l=ma[r];l.fragmentInstance===this&&l.observer===t?t.unobserve(l.instance):ma[i++]=l}ma.length=i}};function Bb(t,i){return t.tag===6||(t=S(t),i.unobserve(t)),!1}var ma=[],im=!1;function Hb(t,i,r){ma.push({fragmentInstance:t,observer:i,instance:r}),im||(im=!0,Zb(function(){im=!1;var l=ma;ma=[];for(var f=0;f<l.length;f++){var h=l[f];h.observer.unobserve(h.instance)}}))}Pi.prototype.getClientRects=function(){var t=[];return _(this._fragmentFiber.child,!1,Gb,t,void 0,void 0),t};function Gb(t,i){if(t.tag===6){t=t.stateNode;var r=t.ownerDocument.createRange();r.selectNodeContents(t),i.push.apply(i,r.getClientRects())}else t=S(t),i.push.apply(i,t.getClientRects());return!1}Pi.prototype.getRootNode=function(t){var i=v(this._fragmentFiber);return i===null?this:S(i).getRootNode(t)},Pi.prototype.compareDocumentPosition=function(t){var i=v(this._fragmentFiber);if(i===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var r=[];_(this._fragmentFiber.child,!1,nm,r,void 0,void 0);var l=S(i);if(r.length===0){if(r=l,x(this._fragmentFiber)){e:{for(i=this._fragmentFiber.return;i!==null;){if(i.tag===4){i=i.stateNode.containerInfo;break e}if(i.tag===3||i.tag===5||i.tag===27)break;i=i.return}i=null}i!=null&&(r=i)}i=this._fragmentFiber;var f=l=r.compareDocumentPosition(t);return r===t?f=Node.DOCUMENT_POSITION_CONTAINS:l&Node.DOCUMENT_POSITION_CONTAINED_BY&&(r=E(i)[1],r===null?f=Node.DOCUMENT_POSITION_PRECEDING:(t=S(r).compareDocumentPosition(t),f=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),f|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}i=S(r[0]),f=S(r[r.length-1]);var h=x(this._fragmentFiber)?i.parentElement:l;if(h==null)return Node.DOCUMENT_POSITION_DISCONNECTED;l=h.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY,h=h.compareDocumentPosition(f)&Node.DOCUMENT_POSITION_CONTAINED_BY;var y=i.compareDocumentPosition(t),N=f.compareDocumentPosition(t),H=y&Node.DOCUMENT_POSITION_CONTAINED_BY||N&Node.DOCUMENT_POSITION_CONTAINED_BY;return N=l&&h&&y&Node.DOCUMENT_POSITION_FOLLOWING&&N&Node.DOCUMENT_POSITION_PRECEDING,i=l&&i===t||h&&f===t||H||N?Node.DOCUMENT_POSITION_CONTAINED_BY:!l&&i===t||!h&&f===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:y,i&Node.DOCUMENT_POSITION_DISCONNECTED||i&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Vb(i,this._fragmentFiber,r[0],r[r.length-1],t)?i:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Vb(t,i,r,l,f){var h=ke(f);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(r=!!h)e:{for(;h!==null;){if(h.tag===7&&(h===i||h.alternate===i)){r=!0;break e}h=h.return}r=!1}return r}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(h===null)return h=f.ownerDocument,f===h||f===h.documentElement||f===h.body;e:{for(h=i,i=v(i);h!==null;){if(!(h.tag!==5&&h.tag!==3&&h.tag!==27||h!==i&&h.alternate!==i)){h=!0;break e}h=h.return}h=!1}return h}return t&Node.DOCUMENT_POSITION_PRECEDING?((i=!!h)&&!(i=h===r)&&(i=F(r,h,P),i===null?i=!1:(_(i,!0,U,h,r),h=T,T=null,i=h!==null)),i):t&Node.DOCUMENT_POSITION_FOLLOWING?((i=!!h)&&!(i=h===l)&&(i=F(l,h,P),i===null?i=!1:(_(i,!0,C,h,l),h=T,A=T=null,i=h!==null)),i):!1}function RS(t,i){var r=t.ownerDocument.createRange();r.selectNodeContents(t),t=r.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,i?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}Pi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(a(566));var i=[];_(this._fragmentFiber.child,!1,nm,i,void 0,void 0);var r=t!==!1;if(i.length===0){var l=E(this._fragmentFiber);if(l=r?l[1]||l[0]||v(this._fragmentFiber):l[0]||l[1],l===null)return;if(l.tag===6){t=S(l),RS(t,r);return}if(l=S(l),l.nodeType!==9){if(l.nodeType===11){r="host"in l?l.host:null,r!==null&&r.scrollIntoView(t);return}l.scrollIntoView(t)}}for(l=r?i.length-1:0;l!==(r?-1:i.length);){var f=i[l];f.tag===6?(f=S(f),RS(f,r)):S(f).scrollIntoView(t),l+=r?-1:1}};function kb(t,i){return t=S(t),CS(t,i),!1}function CS(t,i){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(i)}function wS(t,i){var r=i._eventListeners;if(r!==null)for(var l=0;l<r.length;l++){var f=r[l];t.addEventListener(f.type,f.attachedListener,jo(f.optionsOrUseCapture))}t.nodeType!==3&&(r=i._observers,r!==null&&r.forEach(function(h){for(var y=0,N=0;N<ma.length;N++){var H=ma[N];(H.fragmentInstance!==i||H.observer!==h||H.instance!==t)&&(ma[y++]=H)}ma.length=y,h.observe(t)}),CS(t,i))}function Xb(t,i){var r=i._eventListeners;if(r!==null)for(var l=0;l<r.length;l++){var f=r[l];t.removeEventListener(f.type,f.attachedListener,jo(f.optionsOrUseCapture))}t.nodeType!==3&&(r=i._observers,r!==null&&r.forEach(function(h){typeof h.rootMargin=="string"?Hb(i,h,t):h.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(i))}function am(t){var i=t.firstChild;for(i&&i.nodeType===10&&(i=i.nextSibling);i;){var r=i;switch(i=i.nextSibling,r.nodeName){case"HTML":case"HEAD":case"BODY":am(r),Fe(r);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(r.rel.toLowerCase()==="stylesheet")continue}t.removeChild(r)}}function qb(t,i,r,l){for(;t.nodeType===1;){var f=r;if(t.nodeName.toLowerCase()!==i.toLowerCase()){if(!l&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(l){if(!t[Ie])switch(i){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(h=t.getAttribute("rel"),h==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(h!==f.rel||t.getAttribute("href")!==(f.href==null||f.href===""?null:f.href)||t.getAttribute("crossorigin")!==(f.crossOrigin==null?null:f.crossOrigin)||t.getAttribute("title")!==(f.title==null?null:f.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(h=t.getAttribute("src"),(h!==(f.src==null?null:f.src)||t.getAttribute("type")!==(f.type==null?null:f.type)||t.getAttribute("crossorigin")!==(f.crossOrigin==null?null:f.crossOrigin))&&h&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(i==="input"&&t.type==="hidden"){var h=f.name==null?null:""+f.name;if(f.type==="hidden"&&t.getAttribute("name")===h)return t}else return t;if(t=ta(t.nextSibling),t===null)break}return null}function Wb(t,i,r){if(i==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!r||(t=ta(t.nextSibling),t===null))return null;return t}function NS(t,i){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!i||(t=ta(t.nextSibling),t===null))return null;return t}function rm(t){return t.data==="$?"||t.data==="$~"}function sm(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function Yb(t,i){var r=t.ownerDocument;if(t.data==="$~")t._reactRetry=i;else if(t.data!=="$?"||r.readyState!=="loading")i();else{var l=function(){i(),r.removeEventListener("DOMContentLoaded",l)};r.addEventListener("DOMContentLoaded",l),t._reactRetry=l}}function ta(t){for(;t!=null;t=t.nextSibling){var i=t.nodeType;if(i===1||i===3)break;if(i===8){if(i=t.data,i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"||i==="F!"||i==="F")break;if(i==="/$"||i==="/&")return null}}return t}var om=null;function DS(t){t=t.nextSibling;for(var i=0;t;){if(t.nodeType===8){var r=t.data;if(r==="/$"||r==="/&"){if(i===0)return ta(t.nextSibling);i--}else r!=="$"&&r!=="$!"&&r!=="$?"&&r!=="$~"&&r!=="&"||i++}t=t.nextSibling}return null}function LS(t){t=t.previousSibling;for(var i=0;t;){if(t.nodeType===8){var r=t.data;if(r==="$"||r==="$!"||r==="$?"||r==="$~"||r==="&"){if(i===0)return t;i--}else r!=="/$"&&r!=="/&"||i++}t=t.previousSibling}return null}function jb(t,i){function r(){l=!0}if(t.ownerDocument.activeElement===t)return!0;var l=!1;try{t.ownerDocument.addEventListener("focus",r,!0),(t.focus||HTMLElement.prototype.focus).call(t,i)}finally{t.ownerDocument.removeEventListener("focus",r,!0)}return l}function Zb(t){vS(function(){vS(function(i){return t(i)})})}function US(t,i,r){switch(i=bu(r),t){case"html":if(t=i.documentElement,!t)throw Error(a(452));return t;case"head":if(t=i.head,!t)throw Error(a(453));return t;case"body":if(t=i.body,!t)throw Error(a(454));return t;default:throw Error(a(451))}}function OS(t,i,r){for(var l in r){var f=r[l];r.hasOwnProperty(l)&&f!=null&&en(t,i,l,null,Tb,f)}r.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Ea&&(t.onclick=null),Fe(t)}function lm(t){for(var i=t.attributes;i.length;)t.removeAttributeNode(i[0]);Fe(t)}var na=new Map,PS=new Set;function Au(t){if(typeof t.getRootNode=="function"){var i=t.getRootNode();if(i.nodeType===9||i.nodeType===11)return i}return t.nodeType===9?t:t.ownerDocument}var or=Ve.d;Ve.d={f:Kb,r:Qb,D:Jb,C:$b,L:eA,m:tA,X:iA,S:nA,M:aA};function Kb(){var t=or.f(),i=Tf();return t||i}function Qb(t){var i=Je(t);i!==null&&i.tag===5&&i.type==="form"?Fv(i):or.r(t)}var Zo=typeof document>"u"?null:document;function IS(t,i,r){var l=Zo;if(l&&typeof i=="string"&&i){var f=ji(i);f='link[rel="'+t+'"][href="'+f+'"]',typeof r=="string"&&(f+='[crossorigin="'+r+'"]'),PS.has(f)||(PS.add(f),t={rel:t,crossOrigin:r,href:i},l.querySelector(f)===null&&(i=l.createElement("link"),Kn(i,"link",t),Ge(i),l.head.appendChild(i)))}}function Jb(t){or.D(t),IS("dns-prefetch",t,null)}function $b(t,i){or.C(t,i),IS("preconnect",t,i)}function eA(t,i,r){or.L(t,i,r);var l=Zo;if(l&&t&&i){var f='link[rel="preload"][as="'+ji(i)+'"]';i==="image"&&r&&r.imageSrcSet?(f+='[imagesrcset="'+ji(r.imageSrcSet)+'"]',typeof r.imageSizes=="string"&&(f+='[imagesizes="'+ji(r.imageSizes)+'"]')):f+='[href="'+ji(t)+'"]';var h=f;switch(i){case"style":h=Ko(t);break;case"script":h=Qo(t)}if(!(na.has(h)||(t=b({rel:"preload",href:i==="image"&&r&&r.imageSrcSet?void 0:t,as:i},r),na.set(h,t),l.querySelector(f)!==null||i==="style"&&l.querySelector(Ru(h))||i==="script"&&l.querySelector(Cu(h))))){var y=l.createElement("link");Kn(y,"link",t),i==="style"&&(y[je]=!0,y.onload=y.onerror=function(){Rt(y)}),Ge(y),l.head.appendChild(y)}}}function tA(t,i){or.m(t,i);var r=Zo;if(r&&t){var l=i&&typeof i.as=="string"?i.as:"script",f='link[rel="modulepreload"][as="'+ji(l)+'"][href="'+ji(t)+'"]',h=f;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":h=Qo(t)}if(!na.has(h)&&(t=b({rel:"modulepreload",href:t},i),na.set(h,t),r.querySelector(f)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(r.querySelector(Cu(h)))return}l=r.createElement("link"),Kn(l,"link",t),Ge(l),r.head.appendChild(l)}}}function nA(t,i,r){or.S(t,i,r);var l=Zo;if(l&&t){var f=vt(l).hoistableStyles,h=Ko(t);i=i||"default";var y=f.get(h);if(!y){var N={loading:0,preload:null};if(y=l.querySelector(Ru(h)))N.loading=5;else{t=b({rel:"stylesheet",href:t,"data-precedence":i},r),(r=na.get(h))&&um(t,r);var H=y=l.createElement("link");Ge(H),Kn(H,"link",t),H._p=new Promise(function(te,ce){H.onload=te,H.onerror=ce}),H.addEventListener("load",function(){N.loading|=1}),H.addEventListener("error",function(){N.loading|=2}),N.loading|=4,Df(y,i,l)}y={type:"stylesheet",instance:y,count:1,state:N},f.set(h,y)}}}function iA(t,i){or.X(t,i);var r=Zo;if(r&&t){var l=vt(r).hoistableScripts,f=Qo(t),h=l.get(f);h||(h=r.querySelector(Cu(f)),h||(t=b({src:t,async:!0},i),(i=na.get(f))&&cm(t,i),h=r.createElement("script"),Ge(h),Kn(h,"link",t),r.head.appendChild(h)),h={type:"script",instance:h,count:1,state:null},l.set(f,h))}}function aA(t,i){or.M(t,i);var r=Zo;if(r&&t){var l=vt(r).hoistableScripts,f=Qo(t),h=l.get(f);h||(h=r.querySelector(Cu(f)),h||(t=b({src:t,async:!0,type:"module"},i),(i=na.get(f))&&cm(t,i),h=r.createElement("script"),Ge(h),Kn(h,"link",t),r.head.appendChild(h)),h={type:"script",instance:h,count:1,state:null},l.set(f,h))}}function FS(t,i,r,l){var f=(f=ut.current)?Au(f):null;if(!f)throw Error(a(446));switch(t){case"meta":case"title":return null;case"style":return typeof r.precedence=="string"&&typeof r.href=="string"?(r=Ko(r.href),i=vt(f).hoistableStyles,l=i.get(r),l||(l={type:"style",instance:null,count:0,state:null},i.set(r,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(r.rel==="stylesheet"&&typeof r.href=="string"&&typeof r.precedence=="string"){t=Ko(r.href);var h=vt(f).hoistableStyles,y=h.get(t);if(y||(f=f.ownerDocument||f,y={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},h.set(t,y),(h=f.querySelector(Ru(t)))?h._p||(y.instance=h,y.state.loading=5):(h=na.get(t),h||(h={rel:"preload",as:"style",href:r.href,crossOrigin:r.crossOrigin,integrity:r.integrity,media:r.media,hrefLang:r.hrefLang,referrerPolicy:r.referrerPolicy},na.set(t,h)),rA(f,t,h,y.state))),i&&l===null)throw Error(a(528,""));return y}if(i&&l!==null)throw Error(a(529,""));return null;case"script":return i=r.async,r=r.src,typeof r=="string"&&i&&typeof i!="function"&&typeof i!="symbol"?(r=Qo(r),i=vt(f).hoistableScripts,l=i.get(r),l||(l={type:"script",instance:null,count:0,state:null},i.set(r,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(a(444,t))}}function Ko(t){return'href="'+ji(t)+'"'}function Ru(t){return'link[rel="stylesheet"]['+t+"]"}function zS(t){return b({},t,{"data-precedence":t.precedence,precedence:null})}function rA(t,i,r,l){if(i=t.querySelector('link[rel="preload"][as="style"]['+i+"]")){if(i[je]!==!0){l.loading=1;return}}else i=t.createElement("link"),i[je]=!0,i.onload=i.onerror=Rt.bind(null,i),Kn(i,"link",r),Ge(i),t.head.appendChild(i);l.preload=i,i.addEventListener("load",function(){return l.loading|=1}),i.addEventListener("error",function(){return l.loading|=2})}function Qo(t){return'[src="'+ji(t)+'"]'}function Cu(t){return"script[async]"+t}function BS(t,i,r){if(i.count++,i.instance===null)switch(i.type){case"style":var l=t.querySelector('style[data-href~="'+ji(r.href)+'"]');if(l)return i.instance=l,Ge(l),l;var f=b({},r,{"data-href":r.href,"data-precedence":r.precedence,href:null,precedence:null});return l=(t.ownerDocument||t).createElement("style"),Ge(l),Kn(l,"style",f),Df(l,r.precedence,t),i.instance=l;case"stylesheet":f=Ko(r.href);var h=t.querySelector(Ru(f));if(h)return i.state.loading|=4,i.instance=h,Ge(h),h;l=zS(r),(f=na.get(f))&&um(l,f),h=(t.ownerDocument||t).createElement("link"),Ge(h);var y=h;return y._p=new Promise(function(N,H){y.onload=N,y.onerror=H}),Kn(h,"link",l),i.state.loading|=4,Df(h,r.precedence,t),i.instance=h;case"script":return h=Qo(r.src),(f=t.querySelector(Cu(h)))?(i.instance=f,Ge(f),f):(l=r,(f=na.get(h))&&(l=b({},r),cm(l,f)),t=t.ownerDocument||t,f=t.createElement("script"),Ge(f),Kn(f,"link",l),t.head.appendChild(f),i.instance=f);case"void":return null;default:throw Error(a(443,i.type))}else i.type==="stylesheet"&&(i.state.loading&4)===0&&(l=i.instance,i.state.loading|=4,Df(l,r.precedence,t));return i.instance}function Df(t,i,r){for(var l=r.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),f=l.length?l[l.length-1]:null,h=f,y=0;y<l.length;y++){var N=l[y];if(N.dataset.precedence===i)h=N;else if(h!==f)break}h?h.parentNode.insertBefore(t,h.nextSibling):(i=r.nodeType===9?r.head:r,i.insertBefore(t,i.firstChild))}function um(t,i){t.crossOrigin==null&&(t.crossOrigin=i.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=i.referrerPolicy),t.title==null&&(t.title=i.title)}function cm(t,i){t.crossOrigin==null&&(t.crossOrigin=i.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=i.referrerPolicy),t.integrity==null&&(t.integrity=i.integrity)}var Lf=null;function HS(t,i,r){if(Lf===null){var l=new Map,f=Lf=new Map;f.set(r,l)}else f=Lf,l=f.get(r),l||(l=new Map,f.set(r,l));if(l.has(t))return l;for(l.set(t,null),r=r.getElementsByTagName(t),f=0;f<r.length;f++){var h=r[f];if(!(h[Ie]||h[On]||t==="link"&&h.getAttribute("rel")==="stylesheet")&&h.namespaceURI!=="http://www.w3.org/2000/svg"){var y=h.getAttribute(i)||"";y=t+y;var N=l.get(y);N?N.push(h):l.set(y,[h])}}return l}function fm(t,i,r){t=t.ownerDocument||t,t.head.insertBefore(r,i==="title"?t.querySelector("head > title"):null)}function sA(t,i,r){if(r===1||i.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof i.precedence!="string"||typeof i.href!="string"||i.href==="")break;return!0;case"link":if(typeof i.rel!="string"||typeof i.href!="string"||i.href===""||i.onLoad||i.onError)break;return i.rel==="stylesheet"?(t=i.disabled,typeof i.precedence=="string"&&t==null):!0;case"script":if(i.async&&typeof i.async!="function"&&typeof i.async!="symbol"&&!i.onLoad&&!i.onError&&i.src&&typeof i.src=="string")return!0}return!1}function GS(t,i){return t==="img"&&i.src!=null&&i.src!==""&&i.onLoad==null&&i.loading!=="lazy"}function VS(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function kS(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function XS(t,i){typeof i.decode=="function"&&(t.imgCount++,i.complete||(t.imgBytes+=kS(i),t.suspenseyImages.push(i)),t=uA.bind(t),i.decode().then(t,t))}function oA(t,i,r,l){if(r.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(r.state.loading&4)===0){if(r.instance===null){var f=Ko(l.href),h=i.querySelector(Ru(f));if(h){i=h._p,i!==null&&typeof i=="object"&&typeof i.then=="function"&&(t.count++,t=wu.bind(t),i.then(t,t)),r.state.loading|=4,r.instance=h,Ge(h);return}h=i.ownerDocument||i,l=zS(l),(f=na.get(f))&&um(l,f),h=h.createElement("link"),Ge(h);var y=h;y._p=new Promise(function(N,H){y.onload=N,y.onerror=H}),Kn(h,"link",l),r.instance=h}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(r,i),(i=r.state.preload)&&(r.state.loading&3)===0&&(t.count++,r=wu.bind(t),i.addEventListener("load",r),i.addEventListener("error",r))}}var Uf=0;function lA(t,i){return t.stylesheets&&t.count===0&&Pf(t,t.stylesheets),0<t.count||0<t.imgCount?function(r){var l=setTimeout(function(){if(t.stylesheets&&Pf(t,t.stylesheets),t.unsuspend){var h=t.unsuspend;t.unsuspend=null,h()}},6e4+i);0<t.imgBytes&&Uf===0&&(Uf=62500*Ab());var f=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Pf(t,t.stylesheets),t.unsuspend)){var h=t.unsuspend;t.unsuspend=null,h()}},(t.imgBytes>Uf?50:800)+i);return t.unsuspend=r,function(){t.unsuspend=null,clearTimeout(l),clearTimeout(f)}}:null}function qS(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Pf(t,t.stylesheets);else if(t.unsuspend){var i=t.unsuspend;t.unsuspend=null,i()}}}function wu(){this.count--,qS(this)}function uA(){this.imgCount--,qS(this)}var Of=null;function Pf(t,i){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Of=new Map,i.forEach(cA,t),Of=null,wu.call(t))}function cA(t,i){if(!(i.state.loading&4)){var r=Of.get(t);if(r)var l=r.get(null);else{r=new Map,Of.set(t,r);for(var f=t.querySelectorAll("link[data-precedence],style[data-precedence]"),h=0;h<f.length;h++){var y=f[h];(y.nodeName==="LINK"||y.getAttribute("media")!=="not all")&&(r.set(y.dataset.precedence,y),l=y)}l&&r.set(null,l)}f=i.instance,y=f.getAttribute("data-precedence"),h=r.get(y)||l,h===l&&r.set(null,f),r.set(y,f),this.count++,l=wu.bind(this),f.addEventListener("load",l),f.addEventListener("error",l),h?h.parentNode.insertBefore(f,h.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(f,t.firstChild)),i.state.loading|=4}}var Jo={$$typeof:$,Provider:null,Consumer:null,_currentValue:gt,_currentValue2:gt,_threadCount:0};function fA(t,i,r,l,f,h,y,N,H){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ho(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ho(0),this.hiddenUpdates=ho(null),this.identifierPrefix=l,this.onUncaughtError=f,this.onCaughtError=h,this.onRecoverableError=y,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=H,this.transitionTypes=null,this.incompleteTransitions=new Map}function WS(t,i,r,l,f,h,y,N,H,te,ce,Te){return t=new fA(t,i,r,y,H,te,ce,Te,N),i=1,h===!0&&(i|=24),h=di(3,null,null,i),t.current=h,h.stateNode=t,i=Ah(),i.refCount++,t.pooledCache=i,i.refCount++,h.memoizedState={element:l,isDehydrated:r,cache:i},Nh(h),t}function YS(t){return t?(t=To,t):To}function jS(t,i,r,l,f,h){f=YS(f),l.context===null?l.context=f:l.pendingContext=f,l=Hr(i),l.payload={element:r},h=h===void 0?null:h,h!==null&&(l.callback=h),r=Gr(t,l,i),r!==null&&(gi(r,t,i),su(r,t,i))}function ZS(t,i){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var r=t.retryLane;t.retryLane=r!==0&&r<i?r:i}}function dm(t,i){ZS(t,i),(t=t.alternate)&&ZS(t,i)}function KS(t){if(t.tag===13||t.tag===31){var i=Rs(t,67108864);i!==null&&gi(i,t,67108864),dm(t,67108864)}}function QS(t){if(t.tag===13||t.tag===31){var i=Oi();i=kl(i);var r=Rs(t,i);r!==null&&gi(r,t,i),dm(t,i)}}var $o=!0;function dA(t,i,r,l){var f=Re.T;Re.T=null;var h=Ve.p;try{Ve.p=2,hm(t,i,r,l)}finally{Ve.p=h,Re.T=f}}function hA(t,i,r,l){var f=Re.T;Re.T=null;var h=Ve.p;try{Ve.p=8,hm(t,i,r,l)}finally{Ve.p=h,Re.T=f}}function hm(t,i,r,l){if($o){var f=pm(l);if(f===null)jp(t,i,l,If,r),$S(t,l);else if(mA(f,t,i,r,l))l.stopPropagation();else if($S(t,l),i&4&&-1<pA.indexOf(t)){for(;f!==null;){var h=Je(f);if(h!==null)switch(h.tag){case 3:if(h=h.stateNode,h.current.memoizedState.isDehydrated){var y=la(h.pendingLanes);if(y!==0){var N=h;for(N.pendingLanes|=2,N.entangledLanes|=2;y;){var H=1<<31-Ke(y);N.entanglements[1]|=H,y&=~H}Ua(h),(Yt&6)===0&&(yf=de()+500,Mu(0))}}break;case 31:case 13:N=Rs(h,2),N!==null&&gi(N,h,2),Tf(),dm(h,2)}if(h=pm(l),h===null&&jp(t,i,l,If,r),h===f)break;f=h}f!==null&&l.stopPropagation()}else jp(t,i,l,null,r)}}function pm(t){return t=$d(t),mm(t)}var If=null;function mm(t){if(If=null,t=ke(t),t!==null){var i=u(t);if(i===null)t=null;else{var r=i.tag;if(r===13){if(t=c(i),t!==null)return t;t=null}else if(r===31){if(t=d(i),t!==null)return t;t=null}else if(r===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;t=null}else i!==t&&(t=null)}}return If=t,null}function JS(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(_e()){case Oe:return 2;case X:return 8;case ve:case me:return 32;case ze:return 268435456;default:return 32}default:return 32}}var gm=!1,$r=null,es=null,ts=null,Nu=new Map,Du=new Map,ns=[],pA="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function $S(t,i){switch(t){case"focusin":case"focusout":$r=null;break;case"dragenter":case"dragleave":es=null;break;case"mouseover":case"mouseout":ts=null;break;case"pointerover":case"pointerout":Nu.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":Du.delete(i.pointerId)}}function Lu(t,i,r,l,f,h){return t===null||t.nativeEvent!==h?(t={blockedOn:i,domEventName:r,eventSystemFlags:l,nativeEvent:h,targetContainers:[f]},i!==null&&(i=Je(i),i!==null&&KS(i)),t):(t.eventSystemFlags|=l,i=t.targetContainers,f!==null&&i.indexOf(f)===-1&&i.push(f),t)}function mA(t,i,r,l,f){switch(i){case"focusin":return $r=Lu($r,t,i,r,l,f),!0;case"dragenter":return es=Lu(es,t,i,r,l,f),!0;case"mouseover":return ts=Lu(ts,t,i,r,l,f),!0;case"pointerover":var h=f.pointerId;return Nu.set(h,Lu(Nu.get(h)||null,t,i,r,l,f)),!0;case"gotpointercapture":return h=f.pointerId,Du.set(h,Lu(Du.get(h)||null,t,i,r,l,f)),!0}return!1}function ey(t){var i=ke(t.target);if(i!==null){var r=u(i);if(r!==null){if(i=r.tag,i===13){if(i=c(r),i!==null){t.blockedOn=i,yc(t.priority,function(){QS(r)});return}}else if(i===31){if(i=d(r),i!==null){t.blockedOn=i,yc(t.priority,function(){QS(r)});return}}else if(i===3&&r.stateNode.current.memoizedState.isDehydrated){t.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Ff(t){if(t.blockedOn!==null)return!1;for(var i=t.targetContainers;0<i.length;){var r=pm(t.nativeEvent);if(r===null){r=t.nativeEvent;var l=new r.constructor(r.type,r);Jd=l,r.target.dispatchEvent(l),Jd=null}else return i=Je(r),i!==null&&KS(i),t.blockedOn=r,!1;i.shift()}return!0}function ty(t,i,r){Ff(t)&&r.delete(i)}function gA(){gm=!1,$r!==null&&Ff($r)&&($r=null),es!==null&&Ff(es)&&(es=null),ts!==null&&Ff(ts)&&(ts=null),Nu.forEach(ty),Du.forEach(ty)}function zf(t,i){t.blockedOn===i&&(t.blockedOn=null,gm||(gm=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,gA)))}var Bf=null;function ny(t){Bf!==t&&(Bf=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Bf===t&&(Bf=null);for(var i=0;i<t.length;i+=3){var r=t[i],l=t[i+1],f=t[i+2];if(typeof l!="function"){if(mm(l||r)===null)continue;break}var h=Je(r);h!==null&&(t.splice(i,3),i-=3,Qh(h,{pending:!0,data:f,method:r.method,action:l},l,f))}}))}function el(t){function i(H){return zf(H,t)}$r!==null&&zf($r,t),es!==null&&zf(es,t),ts!==null&&zf(ts,t),Nu.forEach(i),Du.forEach(i);for(var r=0;r<ns.length;r++){var l=ns[r];l.blockedOn===t&&(l.blockedOn=null)}for(;0<ns.length&&(r=ns[0],r.blockedOn===null);)ey(r),r.blockedOn===null&&ns.shift();if(r=(t.ownerDocument||t).$$reactFormReplay,r!=null)for(l=0;l<r.length;l+=3){var f=r[l],h=r[l+1],y=f[qn]||null;if(typeof h=="function")y||ny(r);else if(y){var N=null;if(h&&h.hasAttribute("formAction")){if(f=h,y=h[qn]||null)N=y.formAction;else if(mm(f)!==null)continue}else N=y.action;typeof N=="function"?r[l+1]=N:(r.splice(l,3),l-=3),ny(r)}}}function iy(){function t(h){h.canIntercept&&h.info==="react-transition"&&h.intercept({handler:function(){return new Promise(function(y){return f=y})},focusReset:"manual",scroll:"manual"})}function i(){f!==null&&(f(),f=null),l||setTimeout(r,20)}function r(){if(!l&&!navigation.transition){var h=navigation.currentEntry;h&&h.url!=null&&navigation.navigate(h.url,{state:h.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,f=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",i),navigation.addEventListener("navigateerror",i),setTimeout(r,100),function(){l=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",i),navigation.removeEventListener("navigateerror",i),f!==null&&(f(),f=null)}}}function _m(t){this._internalRoot=t}Hf.prototype.render=_m.prototype.render=function(t){var i=this._internalRoot;if(i===null)throw Error(a(409));var r=i.current,l=Oi();jS(r,l,t,i,null,null)},Hf.prototype.unmount=_m.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var i=t.containerInfo;jS(t.current,2,null,t,null,null),Tf(),i[D]=null}};function Hf(t){this._internalRoot=t}Hf.prototype.unstable_scheduleHydration=function(t){if(t){var i=Xl();t={blockedOn:null,target:t,priority:i};for(var r=0;r<ns.length&&i!==0&&i<ns[r].priority;r++);ns.splice(r,0,t),r===0&&ey(t)}};var ay=e.version;if(ay!=="19.3.1")throw Error(a(527,ay,"19.3.1"));Ve.findDOMNode=function(t){var i=t._reactInternals;if(i===void 0)throw typeof t.render=="function"?Error(a(188)):(t=Object.keys(t).join(","),Error(a(268,t)));return t=m(i),t=t!==null?g(t):null,t=t===null?null:t.stateNode,t};var _A={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Re,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Gf=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Gf.isDisabled&&Gf.supportsFiber)try{nt=Gf.inject(_A),ot=Gf}catch{}}return Ou.createRoot=function(t,i){if(!s(t))throw Error(a(299));var r=!1,l="",f=Yv,h=jv,y=Zv;return i!=null&&(i.unstable_strictMode===!0&&(r=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(f=i.onUncaughtError),i.onCaughtError!==void 0&&(h=i.onCaughtError),i.onRecoverableError!==void 0&&(y=i.onRecoverableError)),i=WS(t,1,!1,null,null,r,l,null,f,h,y,iy),t[D]=i.current,Yp(t),new _m(i)},Ou.hydrateRoot=function(t,i,r){if(!s(t))throw Error(a(299));var l=!1,f="",h=Yv,y=jv,N=Zv,H=null;return r!=null&&(r.unstable_strictMode===!0&&(l=!0),r.identifierPrefix!==void 0&&(f=r.identifierPrefix),r.onUncaughtError!==void 0&&(h=r.onUncaughtError),r.onCaughtError!==void 0&&(y=r.onCaughtError),r.onRecoverableError!==void 0&&(N=r.onRecoverableError),r.formState!==void 0&&(H=r.formState)),i=WS(t,1,!0,i,r??null,l,f,H,h,y,N,iy),i.context=YS(null),r=i.current,l=Oi(),l=kl(l),f=Hr(l),f.callback=null,Gr(r,f,l),r=l,i.current.lanes=r,Nr(i,r),Ua(i),t[D]=i.current,Yp(t),new Hf(i)},Ou.version="19.3.1",Ou}var my;function wA(){if(my)return Sm.exports;my=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Sm.exports=CA(),Sm.exports}var NA=wA();const VM=be.createContext({path:"/",navigate:()=>{}});function hc(){return be.useContext(VM)}const _l="/app";function Vf(o){const e=o.split("?")[0]?.split("#")[0]??"/",n=e===_l||e===`${_l}/`?"/":e.startsWith(`${_l}/`)?e.slice(_l.length):e;return n==="/"||n===""?"/":n.endsWith("/")?n:`${n}/`}function DA({children:o}){const[e,n]=be.useState(()=>Vf(window.location.pathname));be.useEffect(()=>{const s=()=>n(Vf(window.location.pathname));window.addEventListener("popstate",s);const u=c=>{if(c.defaultPrevented||c.metaKey||c.ctrlKey||c.shiftKey||c.button!==0)return;const d=c.target;if(!(d instanceof Element))return;const p=d.closest("a[href]");if(p===null)return;const m=p.getAttribute("href");m===null||!m.startsWith("/")||m.startsWith("//")||m.endsWith(".html")||m.endsWith(".xml")||m.endsWith(".txt")||m.startsWith("/data/")||(c.preventDefault(),window.history.pushState({},"",`${_l}${m}`),n(Vf(m)),window.scrollTo({top:0}))};return document.addEventListener("click",u),()=>{window.removeEventListener("popstate",s),document.removeEventListener("click",u)}},[]);const a=s=>{window.history.pushState({},"",`${_l}${s}`),n(Vf(s)),window.scrollTo({top:0})};return I.jsx(VM.Provider,{value:{path:e,navigate:a},children:o})}function vg(o){return{ok:!0,value:o}}function za(o){return{ok:!1,error:o}}function Js(o,e,n=0,a){return a===void 0?{kind:o,status:n,message:e}:{kind:o,status:n,message:e,details:a}}function LA(o){return typeof o=="object"&&o!==null&&"error"in o}function UA(o,e){return LA(o)&&typeof o.error=="string"&&o.error.length>0?o.error:`HTTP ${e}`}async function sn(o,e={}){const n=e.method??"GET",a={Accept:"application/json"};let s;e.body!==void 0&&(a["Content-Type"]="application/json",s=JSON.stringify(e.body));const u={method:n,headers:a,credentials:"same-origin"};s!==void 0&&(u.body=s),e.signal!==void 0&&(u.signal=e.signal);let c;try{c=await fetch(o,u)}catch(m){return m instanceof DOMException&&m.name==="AbortError"?za(Js("aborted","requisicao cancelada")):za(Js("network","sem conexao com a API"))}const d=await c.text().catch(()=>"");let p=null;if(d.length>0)try{p=JSON.parse(d)}catch{return c.ok?za(Js("parse","resposta invalida da API",c.status)):za(Js("http",`HTTP ${c.status}`,c.status))}return c.ok?vg(p):za(Js("http",UA(p,c.status),c.status,p))}const Sa={login(o){return sn("/api/auth/login",{method:"POST",body:o})},authMe(o){return sn("/api/auth/me",In(o))},logout(){return sn("/api/auth/logout",{method:"POST",body:{}})},profile(o){return sn("/api/profile",In(o))},publicProfile(o,e){return sn(`/api/profiles/${encodeURIComponent(o)}`,In(e))},countries(o){return sn("/api/countries",In(o))},checkAlias(o,e){return sn(`/api/alias/check?alias=${encodeURIComponent(o)}`,In(e))},community(o,e,n,a){const s=new URLSearchParams({scope:o,target:e,visitorId:n});return sn(`/api/community?${s.toString()}`,In(a))},setHeart(o){return sn("/api/hearts",{method:"POST",body:o})},setRating(o){return sn("/api/ratings",{method:"POST",body:o})},favorite(o,e){const n=new URLSearchParams({visitorId:o});return sn(`/api/favorites?${n.toString()}`,In(e))},setFavorite(o){const e={coverId:o.coverId,visitorId:o.visitorId};return o.on!==void 0&&(e.on=o.on),sn("/api/favorites",{method:"POST",body:e})},comment(o){return sn("/api/comments",{method:"POST",body:o})},gallery(o,e,n){const a=new URLSearchParams({targets:o.join(","),visitorId:e});return sn(`/api/gallery?${a.toString()}`,In(n))},reactionViews(o,e){const n=new URLSearchParams({ids:o.join(",")});return sn(`/api/reaction-views?${n.toString()}`,In(e))},timeline(o){return sn("/api/timeline",In(o))},timelineFeed(o){return sn("/api/timeline/feed",In(o))},postTimeline(o){return sn("/api/timeline",{method:"POST",body:o})},searchPosts(o,e){return sn(`/api/search/posts?q=${encodeURIComponent(o)}`,In(e))},forumCategories(o){return sn("/api/forum/categories",In(o))},forumTopics(o,e){const n=new URLSearchParams;o.category!==void 0&&n.set("category",o.category),o.page!==void 0&&n.set("page",String(o.page));const a=n.size>0?`?${n.toString()}`:"";return sn(`/api/forum/topics${a}`,In(e))},forumTopic(o,e){return sn(`/api/forum/topics/${encodeURIComponent(o)}`,In(e))},forumReplies(o,e){return sn(`/api/forum/topics/${encodeURIComponent(o)}/replies`,In(e))},officialUpdates(o=60,e){return sn(`/api/official-updates?limit=${o}`,In(e))},profileTimeline(o,e){return sn(`/api/profiles/${encodeURIComponent(o)}/timeline`,In(e))},shareTimeline(o,e){return sn(`/api/timeline/${encodeURIComponent(o)}/share`,In(e))},blogShare(o){return sn("/api/blog/share",{method:"POST",body:o})}};function In(o){return o===void 0?{}:{signal:o}}async function OA(o,e){const n={headers:{Accept:"application/json","Cache-Control":"no-cache"}};try{const a=await fetch(o,n);if(!a.ok)return za(Js("http",`HTTP ${a.status} em ${o}`,a.status));const s=await a.json();return vg(s)}catch{return za(Js("network",`nao foi possivel carregar ${o}`))}}async function Wu(o,e,n){const a=await OA(o);return a.ok?a.value:e}const PA={generatedAt:"",songs:[],byKey:new Map,analysis:[],suggestions:[]},Tm={site:"/data/site.json",analysis:"/data/analysis.json",suggestions:"/data/suggestions.json"};async function IA(o){const[e,n,a]=await Promise.all([Wu(Tm.site,{generatedAt:"",channel:{name:"MAPHRA",channelId:"",avatar:null},totals:{songs:0,reactions:0,views:0},songs:[]}),Wu(Tm.analysis,[]),Wu(Tm.suggestions,[])]),s=new Map;for(const u of e.songs)s.set(u.key,u);return{generatedAt:e.generatedAt,songs:e.songs,byKey:s,analysis:n,suggestions:a}}const c0={generatedAt:"",source:"",biography:null,vision:null,gallery:null,i18n:null,analysis:[],suggestions:[]},FA="/data/content.json";async function zA(o){const e=await Wu(FA,c0);return typeof e!="object"||e===null?c0:e}const Al={visitor:"maphra-visitor",lang:"maphra-lang",favorites:"maphra-favorites"};function kM(){try{return window.localStorage}catch{return null}}function xg(o){const e=kM();if(e===null)return null;try{return e.getItem(o)}catch{return null}}function Sg(o,e){const n=kM();if(n===null)return!1;try{return n.setItem(o,e),!0}catch{return!1}}function BA(o,e){const n=xg(o);if(n===null)return za({kind:"missing"});let a;try{a=JSON.parse(n)}catch{return za({kind:"parse"})}return e(a)?vg(a):za({kind:"shape"})}function HA(o,e,n){const a=BA(o,e);return a.ok?a.value:n}function GA(o,e){try{return Sg(o,JSON.stringify(e))}catch{return!1}}function gy(o){return typeof o=="object"&&o!==null&&!Array.isArray(o)}function VA(){try{if(typeof window.crypto.randomUUID=="function")return window.crypto.randomUUID()}catch{}return`v-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`}function eo(){const o=xg(Al.visitor);if(o!==null&&o.length>0)return o;const e=VA();return Sg(Al.visitor,e),e}const kA={"nav.home":"Início","nav.covers":"Covers","nav.gallery":"Galeria","nav.bio":"Biografia","nav.vision":"Minha visão","nav.reactions":"Reações","nav.analysis":"Análises","nav.suggestions":"Sugestões","nav.posts":"Posts","nav.mcp":"MCP","nav.blog":"Blog","nav.forum":"Fórum","nav.rankings":"Rankings","nav.compilations":"Compilações","nav.news":"Novidades / Updates","nav.account":"Conta","lang.label":"Alternar idioma","menu.open":"Abrir menu","menu.close":"Fechar menu","stats.covers":"Covers","stats.views":"Visualizações","stats.reactions":"Reações","carousel.prev":"Anterior","carousel.next":"Próximo","carousel.ctaFallback":"Ver as reações →","carousel.hint":"Role o mouse ou deslize para o lado","search.label":"Busca universal","search.placeholder":"Buscar covers, reações, análises, posts…","search.empty":"Nada encontrado para","cover.notFound":"Cover não encontrado","cover.allCovers":"Ver todos os covers","cover.favorite":"Minha favorita","cover.favHintActive":"Esta é a sua favorita. Salvar outra troca o voto.","cover.favHintInactive":"Só dá para ter uma favorita por vez.","cover.favError":"não foi possível salvar a favorita agora","cover.published":"Publicado em","cover.views":"views","cover.reactions":"reações","cover.reactionsHeading":"Reações","cover.noReactions":"Sem reações registradas para este cover.","cover.staticPage":"Abrir a página estática completa","footer.legal":"arquivo não oficial de fãs.","fav.on":"favorita agora","fav.off":"cliques","fav.toastOn":"Agora esta e a sua favorita.","fav.toastOff":"Voto transferido.","community.commentPlaceholder":"Escreva um comentário...","community.commentSend":"Comentar","community.ratingLabel":"Sua nota","community.loading":"Carregando...","community.offline":"Sem conexão com o servidor — votos salvos neste navegador.","common.retry":"Tentar de novo","common.error":"Algo deu errado."},XA={"nav.home":"Home","nav.covers":"Covers","nav.gallery":"Gallery","nav.bio":"Biography","nav.vision":"My Vision","nav.reactions":"Reactions","nav.analysis":"Analyses","nav.suggestions":"Suggestions","nav.posts":"Posts","nav.mcp":"MCP","nav.blog":"Blog","nav.forum":"Forum","nav.rankings":"Rankings","nav.compilations":"Compilations","nav.news":"Updates","nav.account":"Account","lang.label":"Switch language","menu.open":"Open menu","menu.close":"Close menu","stats.covers":"Covers","stats.views":"Views","stats.reactions":"Reactions","carousel.prev":"Previous","carousel.next":"Next","carousel.ctaFallback":"See reactions →","carousel.hint":"Scroll or swipe sideways","search.label":"Universal search","search.placeholder":"Search covers, reactions, analyses, posts…","search.empty":"Nothing found for","cover.notFound":"Cover not found","cover.allCovers":"See all covers","cover.favorite":"My favorite","cover.favHintActive":"This is your favorite. Saving another moves your vote.","cover.favHintInactive":"You can only have one favorite at a time.","cover.favError":"could not save your favorite right now","cover.published":"Published on","cover.views":"views","cover.reactions":"reactions","cover.reactionsHeading":"Reactions","cover.noReactions":"No reactions recorded for this cover.","cover.staticPage":"Open full static page","footer.legal":"unofficial fan archive.","fav.on":"your favorite now","fav.off":"clicks","fav.toastOn":"This is now your favorite.","fav.toastOff":"Vote moved.","community.commentPlaceholder":"Write a comment...","community.commentSend":"Comment","community.ratingLabel":"Your rating","community.loading":"Loading...","community.offline":"No server connection — votes saved in this browser.","common.retry":"Try again","common.error":"Something went wrong."},qA={pt:kA,en:XA},f0=new Set;function WA(){const o=xg(Al.lang);return o==="pt"||o==="en"?o:(typeof document<"u"?document.documentElement.lang:"pt-BR").startsWith("en")?"en":"pt"}let Rl=WA();typeof document<"u"&&(document.documentElement.lang=Rl==="en"?"en":"pt-BR");function YA(){return Rl}function jA(o){return f0.add(o),()=>{f0.delete(o)}}function Rr(){return be.useSyncExternalStore(jA,YA,()=>"pt")}function kt(o,e=Rl){const a=qA[e][o];return a===void 0?o:a}function ZA(o){if(o===Rl){typeof document<"u"&&(document.documentElement.lang=o==="en"?"en":"pt-BR");return}Rl=o,Sg(Al.lang,o),typeof document<"u"&&(document.documentElement.lang=o==="en"?"en":"pt-BR",KA(),document.dispatchEvent(new CustomEvent("langchange",{detail:{lang:o}})));for(const e of f0)e()}function KA(o=document){for(const e of o.querySelectorAll("[data-i18n]")){const n=e.dataset.i18n;n!==void 0&&(e.textContent=kt(n))}for(const e of o.querySelectorAll("[data-i18n-placeholder]")){const n=e.dataset.i18nPlaceholder;n!==void 0&&e.setAttribute("placeholder",kt(n))}}function _y(o,e=Rl){return o.toLocaleString(e==="en"?"en-US":"pt-BR")}const QA=["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];function bm(o){return o<10?`0${o}`:String(o)}function yg(o){const e=Number.isFinite(o)?o:0,n=a=>a.toFixed(1).replace(".0","").replace(".",",");return e>=1e9?`${n(e/1e9)} bi`:e>=1e6?`${n(e/1e6)} mi`:e>=1e3?`${n(e/1e3)} mil`:String(e)}function XM(o){const e=Math.max(0,Math.floor(o));if(e===0)return"";const n=Math.floor(e/3600),a=Math.floor(e%3600/60),s=e%60;return n>0?`${n}:${bm(a)}:${bm(s)}`:`${a}:${bm(s)}`}function JA(o){if(o==null||o.length===0)return"—";const e=new Date(o);if(Number.isNaN(e.getTime()))return"—";const n=QA[e.getMonth()]??"";return`${e.getDate()} de ${n} de ${e.getFullYear()}`}const $A={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function eR(o){return o==null?"":String(o).replace(/[&<>"']/g,e=>$A[e]??e)}function d0(o){return o.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}function vy(o){return o.trim().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-zA-Z0-9\s]+/g,"").trim().replace(/\s+/g,"_").toLowerCase()}function qM(o,e){return`${vy(o)}-${vy(e)}`}function WM(o){return`/cover/${qM(o.artist,o.song)}/`}function tR(o,e){let n=e;try{n=decodeURIComponent(e)}catch{n=e}const a=n.trim().toLowerCase();return o.find(s=>qM(s.artist,s.song)===a||s.key.toLowerCase()===a)}const Mg="187",nR=0,xy=1,iR=2,gd=1,aR=2,Gu=3,ro=0,Si=1,gr=2,yl=0,Yu=1,h0=2,Sy=3,yy=4,rR=5,gl=100,sR=101,oR=102,lR=103,uR=104,cR=200,fR=201,dR=202,hR=203,YM=204,jM=205,pR=206,mR=207,gR=208,_R=209,vR=210,xR=211,SR=212,yR=213,MR=214,p0=0,m0=1,g0=2,Ju=3,_0=4,v0=5,x0=6,S0=7,ZM=0,ER=1,TR=2,xr=0,KM=1,QM=2,JM=3,Eg=4,$M=5,eE=6,tE=7,nE=300,Cl=301,$u=302,Am=303,Rm=304,y0=1e3,vr=1001,M0=1002,Jn=1003,bR=1004,kf=1005,xi=1006,Cm=1007,cs=1008,ra=1009,iE=1010,aE=1011,ec=1012,Tg=1013,Xa=1014,Ha=1015,qa=1016,bg=1017,Ag=1018,wl=1020,rE=35902,sE=35899,oE=1021,lE=1022,Ga=1023,vs=1026,fs=1027,uE=1028,Rg=1029,so=1030,Cg=1031,wg=1033,_d=33776,vd=33777,xd=33778,Sd=33779,E0=35840,T0=35841,b0=35842,A0=35843,R0=36196,C0=37492,w0=37496,N0=37488,D0=37489,Rd=37490,L0=37491,U0=37808,O0=37809,P0=37810,I0=37811,F0=37812,z0=37813,B0=37814,H0=37815,G0=37816,V0=37817,k0=37818,X0=37819,q0=37820,W0=37821,Y0=36492,j0=36494,Z0=36495,K0=36283,Q0=36284,Cd=36285,J0=36286,AR=3200,My=0,RR=1,_r="",_i="srgb",wd="srgb-linear",Nd="linear",tn="srgb",wm=7680,CR=519,wR=512,NR=513,DR=514,cE=515,LR=516,UR=517,fE=518,dE=519,OR=35044,Ey="300 es",Ma=2e3,Dd=2001;function PR(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function tc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function IR(){const o=tc("canvas");return o.style.display="block",o}const Ty={};function by(...o){const e="THREE."+o.shift();console.log(e,...o)}function hE(o){const e=o[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=o[1];n&&n.isStackTrace?o[0]+=" "+n.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function ht(...o){o=hE(o);const e="THREE."+o.shift();{const n=o[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...o)}}function Xt(...o){o=hE(o);const e="THREE."+o.shift();{const n=o[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...o)}}function yd(...o){const e=o.join(" ");e in Ty||(Ty[e]=!0,ht(...o))}function FR(o,e,n){return new Promise(function(a,s){function u(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:s();break;case o.TIMEOUT_EXPIRED:setTimeout(u,n);break;default:a()}}setTimeout(u,n)})}const zR={[p0]:p0,[g0]:x0,[_0]:_0,[Ju]:v0,[m0]:m0,[x0]:g0,[S0]:S0,[v0]:Ju};class lo{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const a=this._listeners;a[e]===void 0&&(a[e]=[]),a[e].indexOf(n)===-1&&a[e].push(n)}hasEventListener(e,n){const a=this._listeners;return a===void 0?!1:a[e]!==void 0&&a[e].indexOf(n)!==-1}removeEventListener(e,n){const a=this._listeners;if(a===void 0)return;const s=a[e];if(s!==void 0){const u=s.indexOf(n);u!==-1&&s.splice(u,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const a=n[e.type];if(a!==void 0){e.target=this;const s=a.slice(0);for(let u=0,c=s.length;u<c;u++)s[u].call(this,e);e.target=null}}}const ni=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nm=Math.PI/180,$0=180/Math.PI;function pc(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(ni[o&255]+ni[o>>8&255]+ni[o>>16&255]+ni[o>>24&255]+"-"+ni[e&255]+ni[e>>8&255]+"-"+ni[e>>16&15|64]+ni[e>>24&255]+"-"+ni[n&63|128]+ni[n>>8&255]+"-"+ni[n>>16&255]+ni[n>>24&255]+ni[a&255]+ni[a>>8&255]+ni[a>>16&255]+ni[a>>24&255]).toLowerCase()}function zt(o,e,n){return Math.max(e,Math.min(n,o))}function BR(o,e){return(o%e+e)%e}function Dm(o,e,n){return(1-n)*o+n*e}function HR(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function Ng(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function GR(o,e){if(e.constructor===Float32Array)return o;const n=Ng(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/n,-1)}function VR(o,e){if(e.constructor===Float32Array)return o;const n=Ng(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*n)}class jt{static{this.prototype.isVector2=!0}constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,a=this.y,s=e.elements;return this.x=s[0]*n+s[3]*a+s[6],this.y=s[1]*n+s[4]*a+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=zt(this.x,e.x,n.x),this.y=zt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=zt(this.x,e,n),this.y=zt(this.y,e,n),this}clampLength(e,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(zt(a,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const a=this.dot(e)/n;return Math.acos(zt(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,a=this.y-e.y;return n*n+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,a){return this.x=e.x+(n.x-e.x)*a,this.y=e.y+(n.y-e.y)*a,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const a=Math.cos(n),s=Math.sin(n),u=this.x-e.x,c=this.y-e.y;return this.x=u*a-c*s+e.x,this.y=u*s+c*a+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Fl{constructor(e=0,n=0,a=0,s=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=a,this._w=s}static slerpFlat(e,n,a,s,u,c,d){let p=a[s+0],m=a[s+1],g=a[s+2],_=a[s+3],v=u[c+0],x=u[c+1],E=u[c+2],M=u[c+3];if(_!==M||p!==v||m!==x||g!==E){let S=p*v+m*x+g*E+_*M;S<0&&(v=-v,x=-x,E=-E,M=-M,S=-S);let T=1-d;if(S<.9995){const A=Math.acos(S),U=Math.sin(A);T=Math.sin(T*A)/U,d=Math.sin(d*A)/U,p=p*T+v*d,m=m*T+x*d,g=g*T+E*d,_=_*T+M*d}else{p=p*T+v*d,m=m*T+x*d,g=g*T+E*d,_=_*T+M*d;const A=1/Math.sqrt(p*p+m*m+g*g+_*_);p*=A,m*=A,g*=A,_*=A}}e[n]=p,e[n+1]=m,e[n+2]=g,e[n+3]=_}static multiplyQuaternionsFlat(e,n,a,s,u,c){const d=a[s],p=a[s+1],m=a[s+2],g=a[s+3],_=u[c],v=u[c+1],x=u[c+2],E=u[c+3];return e[n]=d*E+g*_+p*x-m*v,e[n+1]=p*E+g*v+m*_-d*x,e[n+2]=m*E+g*x+d*v-p*_,e[n+3]=g*E-d*_-p*v-m*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,a,s){return this._x=e,this._y=n,this._z=a,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const a=e._x,s=e._y,u=e._z,c=e._order,d=Math.cos,p=Math.sin,m=d(a/2),g=d(s/2),_=d(u/2),v=p(a/2),x=p(s/2),E=p(u/2);switch(c){case"XYZ":this._x=v*g*_+m*x*E,this._y=m*x*_-v*g*E,this._z=m*g*E+v*x*_,this._w=m*g*_-v*x*E;break;case"YXZ":this._x=v*g*_+m*x*E,this._y=m*x*_-v*g*E,this._z=m*g*E-v*x*_,this._w=m*g*_+v*x*E;break;case"ZXY":this._x=v*g*_-m*x*E,this._y=m*x*_+v*g*E,this._z=m*g*E+v*x*_,this._w=m*g*_-v*x*E;break;case"ZYX":this._x=v*g*_-m*x*E,this._y=m*x*_+v*g*E,this._z=m*g*E-v*x*_,this._w=m*g*_+v*x*E;break;case"YZX":this._x=v*g*_+m*x*E,this._y=m*x*_+v*g*E,this._z=m*g*E-v*x*_,this._w=m*g*_-v*x*E;break;case"XZY":this._x=v*g*_-m*x*E,this._y=m*x*_-v*g*E,this._z=m*g*E+v*x*_,this._w=m*g*_+v*x*E;break;default:ht("Quaternion: .setFromEuler() encountered an unknown order: "+c)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const a=n/2,s=Math.sin(a);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(a),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,a=n[0],s=n[4],u=n[8],c=n[1],d=n[5],p=n[9],m=n[2],g=n[6],_=n[10],v=a+d+_;if(v>0){const x=.5/Math.sqrt(v+1);this._w=.25/x,this._x=(g-p)*x,this._y=(u-m)*x,this._z=(c-s)*x}else if(a>d&&a>_){const x=2*Math.sqrt(1+a-d-_);this._w=(g-p)/x,this._x=.25*x,this._y=(s+c)/x,this._z=(u+m)/x}else if(d>_){const x=2*Math.sqrt(1+d-a-_);this._w=(u-m)/x,this._x=(s+c)/x,this._y=.25*x,this._z=(p+g)/x}else{const x=2*Math.sqrt(1+_-a-d);this._w=(c-s)/x,this._x=(u+m)/x,this._y=(p+g)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let a=e.dot(n)+1;return a<1e-8?(a=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=a):(this._x=0,this._y=-e.z,this._z=e.y,this._w=a)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=a),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(zt(this.dot(e),-1,1)))}rotateTowards(e,n){const a=this.angleTo(e);if(a===0)return this;const s=Math.min(1,n/a);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const a=e._x,s=e._y,u=e._z,c=e._w,d=n._x,p=n._y,m=n._z,g=n._w;return this._x=a*g+c*d+s*m-u*p,this._y=s*g+c*p+u*d-a*m,this._z=u*g+c*m+a*p-s*d,this._w=c*g-a*d-s*p-u*m,this._onChangeCallback(),this}slerp(e,n){let a=e._x,s=e._y,u=e._z,c=e._w,d=this.dot(e);d<0&&(a=-a,s=-s,u=-u,c=-c,d=-d);let p=1-n;if(d<.9995){const m=Math.acos(d),g=Math.sin(m);p=Math.sin(p*m)/g,n=Math.sin(n*m)/g,this._x=this._x*p+a*n,this._y=this._y*p+s*n,this._z=this._z*p+u*n,this._w=this._w*p+c*n,this._onChangeCallback()}else this._x=this._x*p+a*n,this._y=this._y*p+s*n,this._z=this._z*p+u*n,this._w=this._w*p+c*n,this.normalize();return this}slerpQuaternions(e,n,a){return this.copy(e).slerp(n,a)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),a=Math.random(),s=Math.sqrt(1-a),u=Math.sqrt(a);return this.set(s*Math.sin(e),s*Math.cos(e),u*Math.sin(n),u*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class pe{static{this.prototype.isVector3=!0}constructor(e=0,n=0,a=0){this.x=e,this.y=n,this.z=a}set(e,n,a){return a===void 0&&(a=this.z),this.x=e,this.y=n,this.z=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Ay.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Ay.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,a=this.y,s=this.z,u=e.elements;return this.x=u[0]*n+u[3]*a+u[6]*s,this.y=u[1]*n+u[4]*a+u[7]*s,this.z=u[2]*n+u[5]*a+u[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,a=this.y,s=this.z,u=e.elements,c=1/(u[3]*n+u[7]*a+u[11]*s+u[15]);return this.x=(u[0]*n+u[4]*a+u[8]*s+u[12])*c,this.y=(u[1]*n+u[5]*a+u[9]*s+u[13])*c,this.z=(u[2]*n+u[6]*a+u[10]*s+u[14])*c,this}applyQuaternion(e){const n=this.x,a=this.y,s=this.z,u=e.x,c=e.y,d=e.z,p=e.w,m=2*(c*s-d*a),g=2*(d*n-u*s),_=2*(u*a-c*n);return this.x=n+p*m+c*_-d*g,this.y=a+p*g+d*m-u*_,this.z=s+p*_+u*g-c*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,a=this.y,s=this.z,u=e.elements;return this.x=u[0]*n+u[4]*a+u[8]*s,this.y=u[1]*n+u[5]*a+u[9]*s,this.z=u[2]*n+u[6]*a+u[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=zt(this.x,e.x,n.x),this.y=zt(this.y,e.y,n.y),this.z=zt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=zt(this.x,e,n),this.y=zt(this.y,e,n),this.z=zt(this.z,e,n),this}clampLength(e,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(zt(a,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,a){return this.x=e.x+(n.x-e.x)*a,this.y=e.y+(n.y-e.y)*a,this.z=e.z+(n.z-e.z)*a,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const a=e.x,s=e.y,u=e.z,c=n.x,d=n.y,p=n.z;return this.x=s*p-u*d,this.y=u*c-a*p,this.z=a*d-s*c,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const a=e.dot(this)/n;return this.copy(e).multiplyScalar(a)}projectOnPlane(e){return Lm.copy(this).projectOnVector(e),this.sub(Lm)}reflect(e){return this.sub(Lm.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const a=this.dot(e)/n;return Math.acos(zt(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,a=this.y-e.y,s=this.z-e.z;return n*n+a*a+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,a){const s=Math.sin(n)*e;return this.x=s*Math.sin(a),this.y=Math.cos(n)*e,this.z=s*Math.cos(a),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,a){return this.x=e*Math.sin(n),this.y=a,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),a=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=a,this.z=s,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,a=Math.sqrt(1-n*n);return this.x=a*Math.cos(e),this.y=n,this.z=a*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Lm=new pe,Ay=new Fl;class St{static{this.prototype.isMatrix3=!0}constructor(e,n,a,s,u,c,d,p,m){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,a,s,u,c,d,p,m)}set(e,n,a,s,u,c,d,p,m){const g=this.elements;return g[0]=e,g[1]=s,g[2]=d,g[3]=n,g[4]=u,g[5]=p,g[6]=a,g[7]=c,g[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,a=e.elements;return n[0]=a[0],n[1]=a[1],n[2]=a[2],n[3]=a[3],n[4]=a[4],n[5]=a[5],n[6]=a[6],n[7]=a[7],n[8]=a[8],this}extractBasis(e,n,a){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const a=e.elements,s=n.elements,u=this.elements,c=a[0],d=a[3],p=a[6],m=a[1],g=a[4],_=a[7],v=a[2],x=a[5],E=a[8],M=s[0],S=s[3],T=s[6],A=s[1],U=s[4],C=s[7],P=s[2],F=s[5],b=s[8];return u[0]=c*M+d*A+p*P,u[3]=c*S+d*U+p*F,u[6]=c*T+d*C+p*b,u[1]=m*M+g*A+_*P,u[4]=m*S+g*U+_*F,u[7]=m*T+g*C+_*b,u[2]=v*M+x*A+E*P,u[5]=v*S+x*U+E*F,u[8]=v*T+x*C+E*b,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],a=e[1],s=e[2],u=e[3],c=e[4],d=e[5],p=e[6],m=e[7],g=e[8];return n*c*g-n*d*m-a*u*g+a*d*p+s*u*m-s*c*p}invert(){const e=this.elements,n=e[0],a=e[1],s=e[2],u=e[3],c=e[4],d=e[5],p=e[6],m=e[7],g=e[8],_=g*c-d*m,v=d*p-g*u,x=m*u-c*p,E=n*_+a*v+s*x;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/E;return e[0]=_*M,e[1]=(s*m-g*a)*M,e[2]=(d*a-s*c)*M,e[3]=v*M,e[4]=(g*n-s*p)*M,e[5]=(s*u-d*n)*M,e[6]=x*M,e[7]=(a*p-m*n)*M,e[8]=(c*n-a*u)*M,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,a,s,u,c,d){const p=Math.cos(u),m=Math.sin(u);return this.set(a*p,a*m,-a*(p*c+m*d)+c+e,-s*m,s*p,-s*(-m*c+p*d)+d+n,0,0,1),this}scale(e,n){return yd("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Um.makeScale(e,n)),this}rotate(e){return yd("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Um.makeRotation(-e)),this}translate(e,n){return yd("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Um.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),a=Math.sin(e);return this.set(n,-a,0,a,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,a=e.elements;for(let s=0;s<9;s++)if(n[s]!==a[s])return!1;return!0}fromArray(e,n=0){for(let a=0;a<9;a++)this.elements[a]=e[a+n];return this}toArray(e=[],n=0){const a=this.elements;return e[n]=a[0],e[n+1]=a[1],e[n+2]=a[2],e[n+3]=a[3],e[n+4]=a[4],e[n+5]=a[5],e[n+6]=a[6],e[n+7]=a[7],e[n+8]=a[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Um=new St,Ry=new St().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cy=new St().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kR(){const o={enabled:!0,workingColorSpace:wd,spaces:{},convert:function(s,u,c){return this.enabled===!1||u===c||!u||!c||(this.spaces[u].transfer===tn&&(s.r=Sr(s.r),s.g=Sr(s.g),s.b=Sr(s.b)),this.spaces[u].primaries!==this.spaces[c].primaries&&(s.applyMatrix3(this.spaces[u].toXYZ),s.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===tn&&(s.r=Ml(s.r),s.g=Ml(s.g),s.b=Ml(s.b))),s},workingToColorSpace:function(s,u){return this.convert(s,this.workingColorSpace,u)},colorSpaceToWorking:function(s,u){return this.convert(s,u,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_r?Nd:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,u=this.workingColorSpace){return s.fromArray(this.spaces[u].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,u,c){return s.copy(this.spaces[c].fromXYZ).multiply(this.spaces[u].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],a=[.3127,.329];return o.define({[wd]:{primaries:e,whitePoint:a,transfer:Nd,toXYZ:Ry,fromXYZ:Cy,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:_i},outputColorSpaceConfig:{drawingBufferColorSpace:_i}},[_i]:{primaries:e,whitePoint:a,transfer:tn,toXYZ:Ry,fromXYZ:Cy,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:_i}}}),o}const Ft=kR();function Sr(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Ml(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let tl;class XR{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let a;if(e instanceof HTMLCanvasElement)a=e;else{tl===void 0&&(tl=tc("canvas")),tl.width=e.width,tl.height=e.height;const s=tl.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),a=tl}return a.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=tc("canvas");n.width=e.width,n.height=e.height;const a=n.getContext("2d");a.drawImage(e,0,0,e.width,e.height);const s=a.getImageData(0,0,e.width,e.height),u=s.data;for(let c=0;c<u.length;c++)u[c]=Sr(u[c]/255)*255;return a.putImageData(s,0,0),n}else if(e.data){const n=e.data.slice(0);for(let a=0;a<n.length;a++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[a]=Math.floor(Sr(n[a]/255)*255):n[a]=Sr(n[a]);return{data:n,width:e.width,height:e.height}}else return ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let qR=0;class Dg{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qR++}),this.uuid=pc(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const a={uuid:this.uuid,url:""},s=this.data;if(s!==null){let u;if(Array.isArray(s)){u=[];for(let c=0,d=s.length;c<d;c++)s[c].isDataTexture?u.push(Om(s[c].image)):u.push(Om(s[c]))}else u=Om(s);a.url=u}return n||(e.images[this.uuid]=a),a}}function Om(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?XR.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(ht("Texture: Unable to serialize Texture."),{})}let WR=0;const Pm=new pe;class $n extends lo{constructor(e=$n.DEFAULT_IMAGE,n=$n.DEFAULT_MAPPING,a=vr,s=vr,u=xi,c=cs,d=Ga,p=ra,m=$n.DEFAULT_ANISOTROPY,g=_r){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:WR++}),this.uuid=pc(),this.name="",this.source=new Dg(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=a,this.wrapT=s,this.magFilter=u,this.minFilter=c,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=p,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new St,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Pm).x}get height(){return this.source.getSize(Pm).y}get depth(){return this.source.getSize(Pm).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const a=e[n];if(a===void 0){ht(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){ht(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&a&&s.isVector2&&a.isVector2||s&&a&&s.isVector3&&a.isVector3||s&&a&&s.isMatrix3&&a.isMatrix3?s.copy(a):this[n]=a}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const a={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),n||(e.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nE)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case y0:e.x=e.x-Math.floor(e.x);break;case vr:e.x=e.x<0?0:1;break;case M0:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case y0:e.y=e.y-Math.floor(e.y);break;case vr:e.y=e.y<0?0:1;break;case M0:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=nE;$n.DEFAULT_ANISOTROPY=1;class Un{static{this.prototype.isVector4=!0}constructor(e=0,n=0,a=0,s=1){this.x=e,this.y=n,this.z=a,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,a,s){return this.x=e,this.y=n,this.z=a,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,a=this.y,s=this.z,u=this.w,c=e.elements;return this.x=c[0]*n+c[4]*a+c[8]*s+c[12]*u,this.y=c[1]*n+c[5]*a+c[9]*s+c[13]*u,this.z=c[2]*n+c[6]*a+c[10]*s+c[14]*u,this.w=c[3]*n+c[7]*a+c[11]*s+c[15]*u,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,a,s,u;const p=e.elements,m=p[0],g=p[4],_=p[8],v=p[1],x=p[5],E=p[9],M=p[2],S=p[6],T=p[10];if(Math.abs(g-v)<.01&&Math.abs(_-M)<.01&&Math.abs(E-S)<.01){if(Math.abs(g+v)<.1&&Math.abs(_+M)<.1&&Math.abs(E+S)<.1&&Math.abs(m+x+T-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const U=(m+1)/2,C=(x+1)/2,P=(T+1)/2,F=(g+v)/4,b=(_+M)/4,w=(E+S)/4;return U>C&&U>P?U<.01?(a=0,s=.707106781,u=.707106781):(a=Math.sqrt(U),s=F/a,u=b/a):C>P?C<.01?(a=.707106781,s=0,u=.707106781):(s=Math.sqrt(C),a=F/s,u=w/s):P<.01?(a=.707106781,s=.707106781,u=0):(u=Math.sqrt(P),a=b/u,s=w/u),this.set(a,s,u,n),this}let A=Math.sqrt((S-E)*(S-E)+(_-M)*(_-M)+(v-g)*(v-g));return Math.abs(A)<.001&&(A=1),this.x=(S-E)/A,this.y=(_-M)/A,this.z=(v-g)/A,this.w=Math.acos((m+x+T-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=zt(this.x,e.x,n.x),this.y=zt(this.y,e.y,n.y),this.z=zt(this.z,e.z,n.z),this.w=zt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=zt(this.x,e,n),this.y=zt(this.y,e,n),this.z=zt(this.z,e,n),this.w=zt(this.w,e,n),this}clampLength(e,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(zt(a,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,a){return this.x=e.x+(n.x-e.x)*a,this.y=e.y+(n.y-e.y)*a,this.z=e.z+(n.z-e.z)*a,this.w=e.w+(n.w-e.w)*a,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class YR extends lo{constructor(e=1,n=1,a={}){super(),a=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},a),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=a.depth,this.scissor=new Un(0,0,e,n),this.scissorTest=!1,this.viewport=new Un(0,0,e,n),this.textures=[];const s=a.count;for(let u=0;u<s;u++)this.textures[u]=new $n({width:e,height:n,depth:a.depth}),this.textures[u].isRenderTargetTexture=!0,this.textures[u].renderTarget=this;this._setTextureOptions(a),this.depthBuffer=a.depthBuffer,this.stencilBuffer=a.stencilBuffer,this.resolveColorBuffer=a.resolveColorBuffer,this.resolveDepthBuffer=a.resolveDepthBuffer,this.resolveStencilBuffer=a.resolveStencilBuffer,this.storeMultisampledColorBuffer=a.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=a.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=a.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=a.depthTexture,this.samples=a.samples,this.multiview=a.multiview,this.useArrayDepthTexture=a.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:xi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let a=0;a<this.textures.length;a++)this.textures[a].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,a=1){if(this.width!==e||this.height!==n||this.depth!==a){this.width=e,this.height=n,this.depth=a;for(let s=0,u=this.textures.length;s<u;s++)this.textures[s].image.width=e,this.textures[s].image.height=n,this.textures[s].image.depth=a,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,a=e.textures.length;n<a;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const s=Object.assign({},e.textures[n].image);this.textures[n].source=new Dg(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ka extends YR{constructor(e=1,n=1,a={}){super(e,n,a),this.isWebGLRenderTarget=!0}}class pE extends $n{constructor(e=null,n=1,a=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:a,depth:s},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class jR extends $n{constructor(e=null,n=1,a=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:a,depth:s},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Sn{static{this.prototype.isMatrix4=!0}constructor(e,n,a,s,u,c,d,p,m,g,_,v,x,E,M,S){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,a,s,u,c,d,p,m,g,_,v,x,E,M,S)}set(e,n,a,s,u,c,d,p,m,g,_,v,x,E,M,S){const T=this.elements;return T[0]=e,T[4]=n,T[8]=a,T[12]=s,T[1]=u,T[5]=c,T[9]=d,T[13]=p,T[2]=m,T[6]=g,T[10]=_,T[14]=v,T[3]=x,T[7]=E,T[11]=M,T[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Sn().fromArray(this.elements)}copy(e){const n=this.elements,a=e.elements;return n[0]=a[0],n[1]=a[1],n[2]=a[2],n[3]=a[3],n[4]=a[4],n[5]=a[5],n[6]=a[6],n[7]=a[7],n[8]=a[8],n[9]=a[9],n[10]=a[10],n[11]=a[11],n[12]=a[12],n[13]=a[13],n[14]=a[14],n[15]=a[15],this}copyPosition(e){const n=this.elements,a=e.elements;return n[12]=a[12],n[13]=a[13],n[14]=a[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,a){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),a.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this)}makeBasis(e,n,a){return this.set(e.x,n.x,a.x,0,e.y,n.y,a.y,0,e.z,n.z,a.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,a=e.elements,s=1/nl.setFromMatrixColumn(e,0).length(),u=1/nl.setFromMatrixColumn(e,1).length(),c=1/nl.setFromMatrixColumn(e,2).length();return n[0]=a[0]*s,n[1]=a[1]*s,n[2]=a[2]*s,n[3]=0,n[4]=a[4]*u,n[5]=a[5]*u,n[6]=a[6]*u,n[7]=0,n[8]=a[8]*c,n[9]=a[9]*c,n[10]=a[10]*c,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,a=e.x,s=e.y,u=e.z,c=Math.cos(a),d=Math.sin(a),p=Math.cos(s),m=Math.sin(s),g=Math.cos(u),_=Math.sin(u);if(e.order==="XYZ"){const v=c*g,x=c*_,E=d*g,M=d*_;n[0]=p*g,n[4]=-p*_,n[8]=m,n[1]=x+E*m,n[5]=v-M*m,n[9]=-d*p,n[2]=M-v*m,n[6]=E+x*m,n[10]=c*p}else if(e.order==="YXZ"){const v=p*g,x=p*_,E=m*g,M=m*_;n[0]=v+M*d,n[4]=E*d-x,n[8]=c*m,n[1]=c*_,n[5]=c*g,n[9]=-d,n[2]=x*d-E,n[6]=M+v*d,n[10]=c*p}else if(e.order==="ZXY"){const v=p*g,x=p*_,E=m*g,M=m*_;n[0]=v-M*d,n[4]=-c*_,n[8]=E+x*d,n[1]=x+E*d,n[5]=c*g,n[9]=M-v*d,n[2]=-c*m,n[6]=d,n[10]=c*p}else if(e.order==="ZYX"){const v=c*g,x=c*_,E=d*g,M=d*_;n[0]=p*g,n[4]=E*m-x,n[8]=v*m+M,n[1]=p*_,n[5]=M*m+v,n[9]=x*m-E,n[2]=-m,n[6]=d*p,n[10]=c*p}else if(e.order==="YZX"){const v=c*p,x=c*m,E=d*p,M=d*m;n[0]=p*g,n[4]=M-v*_,n[8]=E*_+x,n[1]=_,n[5]=c*g,n[9]=-d*g,n[2]=-m*g,n[6]=x*_+E,n[10]=v-M*_}else if(e.order==="XZY"){const v=c*p,x=c*m,E=d*p,M=d*m;n[0]=p*g,n[4]=-_,n[8]=m*g,n[1]=v*_+M,n[5]=c*g,n[9]=x*_-E,n[2]=E*_-x,n[6]=d*g,n[10]=M*_+v}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ZR,e,KR)}lookAt(e,n,a){const s=this.elements;return Ii.subVectors(e,n),Ii.lengthSq()===0&&(Ii.z=1),Ii.normalize(),as.crossVectors(a,Ii),as.lengthSq()===0&&(Math.abs(a.z)===1?Ii.x+=1e-4:Ii.z+=1e-4,Ii.normalize(),as.crossVectors(a,Ii)),as.normalize(),Xf.crossVectors(Ii,as),s[0]=as.x,s[4]=Xf.x,s[8]=Ii.x,s[1]=as.y,s[5]=Xf.y,s[9]=Ii.y,s[2]=as.z,s[6]=Xf.z,s[10]=Ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const a=e.elements,s=n.elements,u=this.elements,c=a[0],d=a[4],p=a[8],m=a[12],g=a[1],_=a[5],v=a[9],x=a[13],E=a[2],M=a[6],S=a[10],T=a[14],A=a[3],U=a[7],C=a[11],P=a[15],F=s[0],b=s[4],w=s[8],z=s[12],B=s[1],q=s[5],Q=s[9],ae=s[13],G=s[2],$=s[6],V=s[10],k=s[14],se=s[3],ne=s[7],ue=s[11],ye=s[15];return u[0]=c*F+d*B+p*G+m*se,u[4]=c*b+d*q+p*$+m*ne,u[8]=c*w+d*Q+p*V+m*ue,u[12]=c*z+d*ae+p*k+m*ye,u[1]=g*F+_*B+v*G+x*se,u[5]=g*b+_*q+v*$+x*ne,u[9]=g*w+_*Q+v*V+x*ue,u[13]=g*z+_*ae+v*k+x*ye,u[2]=E*F+M*B+S*G+T*se,u[6]=E*b+M*q+S*$+T*ne,u[10]=E*w+M*Q+S*V+T*ue,u[14]=E*z+M*ae+S*k+T*ye,u[3]=A*F+U*B+C*G+P*se,u[7]=A*b+U*q+C*$+P*ne,u[11]=A*w+U*Q+C*V+P*ue,u[15]=A*z+U*ae+C*k+P*ye,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],a=e[4],s=e[8],u=e[12],c=e[1],d=e[5],p=e[9],m=e[13],g=e[2],_=e[6],v=e[10],x=e[14],E=e[3],M=e[7],S=e[11],T=e[15],A=p*x-m*v,U=d*x-m*_,C=d*v-p*_,P=c*x-m*g,F=c*v-p*g,b=c*_-d*g;return n*(M*A-S*U+T*C)-a*(E*A-S*P+T*F)+s*(E*U-M*P+T*b)-u*(E*C-M*F+S*b)}determinantAffine(){const e=this.elements,n=e[0],a=e[4],s=e[8],u=e[1],c=e[5],d=e[9],p=e[2],m=e[6],g=e[10];return n*(c*g-d*m)-a*(u*g-d*p)+s*(u*m-c*p)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,a){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=n,s[14]=a),this}invert(){const e=this.elements,n=e[0],a=e[1],s=e[2],u=e[3],c=e[4],d=e[5],p=e[6],m=e[7],g=e[8],_=e[9],v=e[10],x=e[11],E=e[12],M=e[13],S=e[14],T=e[15],A=n*d-a*c,U=n*p-s*c,C=n*m-u*c,P=a*p-s*d,F=a*m-u*d,b=s*m-u*p,w=g*M-_*E,z=g*S-v*E,B=g*T-x*E,q=_*S-v*M,Q=_*T-x*M,ae=v*T-x*S,G=A*ae-U*Q+C*q+P*B-F*z+b*w;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const $=1/G;return e[0]=(d*ae-p*Q+m*q)*$,e[1]=(s*Q-a*ae-u*q)*$,e[2]=(M*b-S*F+T*P)*$,e[3]=(v*F-_*b-x*P)*$,e[4]=(p*B-c*ae-m*z)*$,e[5]=(n*ae-s*B+u*z)*$,e[6]=(S*C-E*b-T*U)*$,e[7]=(g*b-v*C+x*U)*$,e[8]=(c*Q-d*B+m*w)*$,e[9]=(a*B-n*Q-u*w)*$,e[10]=(E*F-M*C+T*A)*$,e[11]=(_*C-g*F-x*A)*$,e[12]=(d*z-c*q-p*w)*$,e[13]=(n*q-a*z+s*w)*$,e[14]=(M*U-E*P-S*A)*$,e[15]=(g*P-_*U+v*A)*$,this}scale(e){const n=this.elements,a=e.x,s=e.y,u=e.z;return n[0]*=a,n[4]*=s,n[8]*=u,n[1]*=a,n[5]*=s,n[9]*=u,n[2]*=a,n[6]*=s,n[10]*=u,n[3]*=a,n[7]*=s,n[11]*=u,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],a=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,a,s))}makeTranslation(e,n,a){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,a,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),a=Math.sin(e);return this.set(1,0,0,0,0,n,-a,0,0,a,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),a=Math.sin(e);return this.set(n,0,a,0,0,1,0,0,-a,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),a=Math.sin(e);return this.set(n,-a,0,0,a,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const a=Math.cos(n),s=Math.sin(n),u=1-a,c=e.x,d=e.y,p=e.z,m=u*c,g=u*d;return this.set(m*c+a,m*d-s*p,m*p+s*d,0,m*d+s*p,g*d+a,g*p-s*c,0,m*p-s*d,g*p+s*c,u*p*p+a,0,0,0,0,1),this}makeScale(e,n,a){return this.set(e,0,0,0,0,n,0,0,0,0,a,0,0,0,0,1),this}makeShear(e,n,a,s,u,c){return this.set(1,a,u,0,e,1,c,0,n,s,1,0,0,0,0,1),this}compose(e,n,a){const s=this.elements,u=n._x,c=n._y,d=n._z,p=n._w,m=u+u,g=c+c,_=d+d,v=u*m,x=u*g,E=u*_,M=c*g,S=c*_,T=d*_,A=p*m,U=p*g,C=p*_,P=a.x,F=a.y,b=a.z;return s[0]=(1-(M+T))*P,s[1]=(x+C)*P,s[2]=(E-U)*P,s[3]=0,s[4]=(x-C)*F,s[5]=(1-(v+T))*F,s[6]=(S+A)*F,s[7]=0,s[8]=(E+U)*b,s[9]=(S-A)*b,s[10]=(1-(v+M))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,n,a){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const u=this.determinantAffine();if(u===0)return a.set(1,1,1),n.identity(),this;let c=nl.set(s[0],s[1],s[2]).length();const d=nl.set(s[4],s[5],s[6]).length(),p=nl.set(s[8],s[9],s[10]).length();u<0&&(c=-c),ga.copy(this);const m=1/c,g=1/d,_=1/p;return ga.elements[0]*=m,ga.elements[1]*=m,ga.elements[2]*=m,ga.elements[4]*=g,ga.elements[5]*=g,ga.elements[6]*=g,ga.elements[8]*=_,ga.elements[9]*=_,ga.elements[10]*=_,n.setFromRotationMatrix(ga),a.x=c,a.y=d,a.z=p,this}makePerspective(e,n,a,s,u,c,d=Ma,p=!1){const m=this.elements,g=2*u/(n-e),_=2*u/(a-s),v=(n+e)/(n-e),x=(a+s)/(a-s);let E,M;if(p)E=u/(c-u),M=c*u/(c-u);else if(d===Ma)E=-(c+u)/(c-u),M=-2*c*u/(c-u);else if(d===Dd)E=-c/(c-u),M=-c*u/(c-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=g,m[4]=0,m[8]=v,m[12]=0,m[1]=0,m[5]=_,m[9]=x,m[13]=0,m[2]=0,m[6]=0,m[10]=E,m[14]=M,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,n,a,s,u,c,d=Ma,p=!1){const m=this.elements,g=2/(n-e),_=2/(a-s),v=-(n+e)/(n-e),x=-(a+s)/(a-s);let E,M;if(p)E=1/(c-u),M=c/(c-u);else if(d===Ma)E=-2/(c-u),M=-(c+u)/(c-u);else if(d===Dd)E=-1/(c-u),M=-u/(c-u);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=g,m[4]=0,m[8]=0,m[12]=v,m[1]=0,m[5]=_,m[9]=0,m[13]=x,m[2]=0,m[6]=0,m[10]=E,m[14]=M,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const n=this.elements,a=e.elements;for(let s=0;s<16;s++)if(n[s]!==a[s])return!1;return!0}fromArray(e,n=0){for(let a=0;a<16;a++)this.elements[a]=e[a+n];return this}toArray(e=[],n=0){const a=this.elements;return e[n]=a[0],e[n+1]=a[1],e[n+2]=a[2],e[n+3]=a[3],e[n+4]=a[4],e[n+5]=a[5],e[n+6]=a[6],e[n+7]=a[7],e[n+8]=a[8],e[n+9]=a[9],e[n+10]=a[10],e[n+11]=a[11],e[n+12]=a[12],e[n+13]=a[13],e[n+14]=a[14],e[n+15]=a[15],e}}const nl=new pe,ga=new Sn,ZR=new pe(0,0,0),KR=new pe(1,1,1),as=new pe,Xf=new pe,Ii=new pe,wy=new Sn,Ny=new Fl;class oo{constructor(e=0,n=0,a=0,s=oo.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=a,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,a,s=this._order){return this._x=e,this._y=n,this._z=a,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,a=!0){const s=e.elements,u=s[0],c=s[4],d=s[8],p=s[1],m=s[5],g=s[9],_=s[2],v=s[6],x=s[10];switch(n){case"XYZ":this._y=Math.asin(zt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-g,x),this._z=Math.atan2(-c,u)):(this._x=Math.atan2(v,m),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(d,x),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-_,u),this._z=0);break;case"ZXY":this._x=Math.asin(zt(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-_,x),this._z=Math.atan2(-c,m)):(this._y=0,this._z=Math.atan2(p,u));break;case"ZYX":this._y=Math.asin(-zt(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(v,x),this._z=Math.atan2(p,u)):(this._x=0,this._z=Math.atan2(-c,m));break;case"YZX":this._z=Math.asin(zt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-g,m),this._y=Math.atan2(-_,u)):(this._x=0,this._y=Math.atan2(d,x));break;case"XZY":this._z=Math.asin(-zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(v,m),this._y=Math.atan2(d,u)):(this._x=Math.atan2(-g,x),this._y=0);break;default:ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,a===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,a){return wy.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wy,n,a)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Ny.setFromEuler(this),this.setFromQuaternion(Ny,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}oo.DEFAULT_ORDER="XYZ";class Lg{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let QR=0;const Dy=new pe,il=new Fl,lr=new Sn,qf=new pe,Pu=new pe,JR=new pe,$R=new Fl,Ly=new pe(1,0,0),Uy=new pe(0,1,0),Oy=new pe(0,0,1),Py={type:"added"},eC={type:"removed"},al={type:"childadded",child:null},Im={type:"childremoved",child:null};class yi extends lo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:QR++}),this.uuid=pc(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yi.DEFAULT_UP.clone();const e=new pe,n=new oo,a=new Fl,s=new pe(1,1,1);function u(){a.setFromEuler(n,!1)}function c(){n.setFromQuaternion(a,void 0,!1)}n._onChange(u),a._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Sn},normalMatrix:{value:new St}}),this.matrix=new Sn,this.matrixWorld=new Sn,this.matrixAutoUpdate=yi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=yi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lg,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return il.setFromAxisAngle(e,n),this.quaternion.multiply(il),this}rotateOnWorldAxis(e,n){return il.setFromAxisAngle(e,n),this.quaternion.premultiply(il),this}rotateX(e){return this.rotateOnAxis(Ly,e)}rotateY(e){return this.rotateOnAxis(Uy,e)}rotateZ(e){return this.rotateOnAxis(Oy,e)}translateOnAxis(e,n){return Dy.copy(e).applyQuaternion(this.quaternion),this.position.add(Dy.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Ly,e)}translateY(e){return this.translateOnAxis(Uy,e)}translateZ(e){return this.translateOnAxis(Oy,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(lr.copy(this.matrixWorld).invert())}lookAt(e,n,a){e.isVector3?qf.copy(e):qf.set(e,n,a);const s=this.parent;this.updateWorldMatrix(!0,!1),Pu.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?lr.lookAt(Pu,qf,this.up):lr.lookAt(qf,Pu,this.up),this.quaternion.setFromRotationMatrix(lr),s&&(lr.extractRotation(s.matrixWorld),il.setFromRotationMatrix(lr),this.quaternion.premultiply(il.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(Xt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Py),al.child=e,this.dispatchEvent(al),al.child=null):Xt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(eC),Im.child=e,this.dispatchEvent(Im),Im.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),lr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),lr.multiply(e.parent.matrixWorld)),e.applyMatrix4(lr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Py),al.child=e,this.dispatchEvent(al),al.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let a=0,s=this.children.length;a<s;a++){const c=this.children[a].getObjectByProperty(e,n);if(c!==void 0)return c}}getObjectsByProperty(e,n,a=[]){this[e]===n&&a.push(this);const s=this.children;for(let u=0,c=s.length;u<c;u++)s[u].getObjectsByProperty(e,n,a);return a}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pu,e,JR),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pu,$R,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let a=0,s=n.length;a<s;a++)n[a].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let a=0,s=n.length;a<s;a++)n[a].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,a=e.y,s=e.z,u=this.matrix.elements;u[12]+=n-u[0]*n-u[4]*a-u[8]*s,u[13]+=a-u[1]*n-u[5]*a-u[9]*s,u[14]+=s-u[2]*n-u[6]*a-u[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let a=0,s=n.length;a<s;a++)n[a].updateMatrixWorld(e)}updateWorldMatrix(e,n,a=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||a)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,a=!0),n===!0){const u=this.children;for(let c=0,d=u.length;c<d;c++)u[c].updateWorldMatrix(!1,!0,a)}}toJSON(e){const n=e===void 0||typeof e=="string",a={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(d=>({...d})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function u(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=u(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let m=0,g=p.length;m<g;m++){const _=p[m];u(e.shapes,_)}else u(e.shapes,p)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,m=this.material.length;p<m;p++)d.push(u(e.materials,this.material[p]));s.material=d}else s.material=u(e.materials,this.material);if(this.children.length>0){s.children=[];for(let d=0;d<this.children.length;d++)s.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];s.animations.push(u(e.animations,p))}}if(n){const d=c(e.geometries),p=c(e.materials),m=c(e.textures),g=c(e.images),_=c(e.shapes),v=c(e.skeletons),x=c(e.animations),E=c(e.nodes);d.length>0&&(a.geometries=d),p.length>0&&(a.materials=p),m.length>0&&(a.textures=m),g.length>0&&(a.images=g),_.length>0&&(a.shapes=_),v.length>0&&(a.skeletons=v),x.length>0&&(a.animations=x),E.length>0&&(a.nodes=E)}return a.object=s,a;function c(d){const p=[];for(const m in d){const g=d[m];delete g.metadata,p.push(g)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let a=0;a<e.children.length;a++){const s=e.children[a];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}yi.DEFAULT_UP=new pe(0,1,0);yi.DEFAULT_MATRIX_AUTO_UPDATE=!0;yi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class vl extends yi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const tC={type:"move"};class Fm{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new pe,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new pe),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new pe,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new pe,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const a of e.hand.values())this._getHandJoint(n,a)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,a){let s=null,u=null,c=null;const d=this._targetRay,p=this._grip,m=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(m&&e.hand){c=!0;for(const M of e.hand.values()){const S=n.getJointPose(M,a),T=this._getHandJoint(m,M);S!==null&&(T.matrix.fromArray(S.transform.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale),T.matrixWorldNeedsUpdate=!0,T.jointRadius=S.radius),T.visible=S!==null}const g=m.joints["index-finger-tip"],_=m.joints["thumb-tip"],v=g.position.distanceTo(_.position),x=.02,E=.005;m.inputState.pinching&&v>x+E?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&v<=x-E&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(u=n.getPose(e.gripSpace,a),u!==null&&(p.matrix.fromArray(u.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,u.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(u.linearVelocity)):p.hasLinearVelocity=!1,u.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(u.angularVelocity)):p.hasAngularVelocity=!1,p.eventsEnabled&&p.dispatchEvent({type:"gripUpdated",data:e,target:this})));d!==null&&(s=n.getPose(e.targetRaySpace,a),s===null&&u!==null&&(s=u),s!==null&&(d.matrix.fromArray(s.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,s.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(s.linearVelocity)):d.hasLinearVelocity=!1,s.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(s.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(tC)))}return d!==null&&(d.visible=s!==null),p!==null&&(p.visible=u!==null),m!==null&&(m.visible=c!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const a=new vl;a.matrixAutoUpdate=!1,a.visible=!1,e.joints[n.jointName]=a,e.add(a)}return e.joints[n.jointName]}}const mE={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},Wf={h:0,s:0,l:0};function zm(o,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?o+(e-o)*6*n:n<1/2?e:n<2/3?o+(e-o)*6*(2/3-n):o}class Bt{constructor(e,n,a){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,a)}set(e,n,a){if(n===void 0&&a===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,n,a);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=_i){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ft.colorSpaceToWorking(this,n),this}setRGB(e,n,a,s=Ft.workingColorSpace){return this.r=e,this.g=n,this.b=a,Ft.colorSpaceToWorking(this,s),this}setHSL(e,n,a,s=Ft.workingColorSpace){if(e=BR(e,1),n=zt(n,0,1),a=zt(a,0,1),n===0)this.r=this.g=this.b=a;else{const u=a<=.5?a*(1+n):a+n-a*n,c=2*a-u;this.r=zm(c,u,e+1/3),this.g=zm(c,u,e),this.b=zm(c,u,e-1/3)}return Ft.colorSpaceToWorking(this,s),this}setStyle(e,n=_i){function a(u){u!==void 0&&parseFloat(u)<1&&ht("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let u;const c=s[1],d=s[2];switch(c){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return a(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,n);if(u=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return a(u[4]),this.setRGB(Math.min(100,parseFloat(u[1]))/100,Math.min(100,parseFloat(u[2]))/100,Math.min(100,parseFloat(u[3]))/100,n);break;case"hsl":case"hsla":if(u=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return a(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,n);break;default:ht("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const u=s[1],c=u.length;if(c===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,n);if(c===6)return this.setHex(parseInt(u,16),n);ht("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=_i){const a=mE[e.toLowerCase()];return a!==void 0?this.setHex(a,n):ht("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}copyLinearToSRGB(e){return this.r=Ml(e.r),this.g=Ml(e.g),this.b=Ml(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_i){return Ft.workingToColorSpace(ii.copy(this),e),Math.round(zt(ii.r*255,0,255))*65536+Math.round(zt(ii.g*255,0,255))*256+Math.round(zt(ii.b*255,0,255))}getHexString(e=_i){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Ft.workingColorSpace){Ft.workingToColorSpace(ii.copy(this),n);const a=ii.r,s=ii.g,u=ii.b,c=Math.max(a,s,u),d=Math.min(a,s,u);let p,m;const g=(d+c)/2;if(d===c)p=0,m=0;else{const _=c-d;switch(m=g<=.5?_/(c+d):_/(2-c-d),c){case a:p=(s-u)/_+(s<u?6:0);break;case s:p=(u-a)/_+2;break;case u:p=(a-s)/_+4;break}p/=6}return e.h=p,e.s=m,e.l=g,e}getRGB(e,n=Ft.workingColorSpace){return Ft.workingToColorSpace(ii.copy(this),n),e.r=ii.r,e.g=ii.g,e.b=ii.b,e}getStyle(e=_i){Ft.workingToColorSpace(ii.copy(this),e);const n=ii.r,a=ii.g,s=ii.b;return e!==_i?`color(${e} ${n.toFixed(3)} ${a.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(a*255)},${Math.round(s*255)})`}offsetHSL(e,n,a){return this.getHSL(rs),this.setHSL(rs.h+e,rs.s+n,rs.l+a)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,a){return this.r=e.r+(n.r-e.r)*a,this.g=e.g+(n.g-e.g)*a,this.b=e.b+(n.b-e.b)*a,this}lerpHSL(e,n){this.getHSL(rs),e.getHSL(Wf);const a=Dm(rs.h,Wf.h,n),s=Dm(rs.s,Wf.s,n),u=Dm(rs.l,Wf.l,n);return this.setHSL(a,s,u),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,a=this.g,s=this.b,u=e.elements;return this.r=u[0]*n+u[3]*a+u[6]*s,this.g=u[1]*n+u[4]*a+u[7]*s,this.b=u[2]*n+u[5]*a+u[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ii=new Bt;Bt.NAMES=mE;class Ug{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new Bt(e),this.density=n}clone(){return new Ug(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class gE extends yi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oo,this.environmentIntensity=1,this.environmentRotation=new oo,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const _a=new pe,ur=new pe,Bm=new pe,cr=new pe,rl=new pe,sl=new pe,Iy=new pe,Hm=new pe,Gm=new pe,Vm=new pe,km=new Un,Xm=new Un,qm=new Un;class ya{constructor(e=new pe,n=new pe,a=new pe){this.a=e,this.b=n,this.c=a}static getNormal(e,n,a,s){s.subVectors(a,n),_a.subVectors(e,n),s.cross(_a);const u=s.lengthSq();return u>0?s.multiplyScalar(1/Math.sqrt(u)):s.set(0,0,0)}static getBarycoord(e,n,a,s,u){_a.subVectors(s,n),ur.subVectors(a,n),Bm.subVectors(e,n);const c=_a.dot(_a),d=_a.dot(ur),p=_a.dot(Bm),m=ur.dot(ur),g=ur.dot(Bm),_=c*m-d*d;if(_===0)return u.set(0,0,0),null;const v=1/_,x=(m*p-d*g)*v,E=(c*g-d*p)*v;return u.set(1-x-E,E,x)}static containsPoint(e,n,a,s){return this.getBarycoord(e,n,a,s,cr)===null?!1:cr.x>=0&&cr.y>=0&&cr.x+cr.y<=1}static getInterpolation(e,n,a,s,u,c,d,p){return this.getBarycoord(e,n,a,s,cr)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(u,cr.x),p.addScaledVector(c,cr.y),p.addScaledVector(d,cr.z),p)}static getInterpolatedAttribute(e,n,a,s,u,c){return km.setScalar(0),Xm.setScalar(0),qm.setScalar(0),km.fromBufferAttribute(e,n),Xm.fromBufferAttribute(e,a),qm.fromBufferAttribute(e,s),c.setScalar(0),c.addScaledVector(km,u.x),c.addScaledVector(Xm,u.y),c.addScaledVector(qm,u.z),c}static isFrontFacing(e,n,a,s){return _a.subVectors(a,n),ur.subVectors(e,n),_a.cross(ur).dot(s)<0}set(e,n,a){return this.a.copy(e),this.b.copy(n),this.c.copy(a),this}setFromPointsAndIndices(e,n,a,s){return this.a.copy(e[n]),this.b.copy(e[a]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,n,a,s){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,a),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _a.subVectors(this.c,this.b),ur.subVectors(this.a,this.b),_a.cross(ur).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ya.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return ya.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,a,s,u){return ya.getInterpolation(e,this.a,this.b,this.c,n,a,s,u)}containsPoint(e){return ya.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ya.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const a=this.a,s=this.b,u=this.c;let c,d;rl.subVectors(s,a),sl.subVectors(u,a),Hm.subVectors(e,a);const p=rl.dot(Hm),m=sl.dot(Hm);if(p<=0&&m<=0)return n.copy(a);Gm.subVectors(e,s);const g=rl.dot(Gm),_=sl.dot(Gm);if(g>=0&&_<=g)return n.copy(s);const v=p*_-g*m;if(v<=0&&p>=0&&g<=0&&p-g>0)return c=p/(p-g),n.copy(a).addScaledVector(rl,c);Vm.subVectors(e,u);const x=rl.dot(Vm),E=sl.dot(Vm);if(E>=0&&x<=E)return n.copy(u);const M=x*m-p*E;if(M<=0&&m>=0&&E<=0)return d=m/(m-E),n.copy(a).addScaledVector(sl,d);const S=g*E-x*_;if(S<=0&&_-g>=0&&x-E>=0)return Iy.subVectors(u,s),d=(_-g)/(_-g+(x-E)),n.copy(s).addScaledVector(Iy,d);const T=1/(S+M+v);return c=M*T,d=v*T,n.copy(a).addScaledVector(rl,c).addScaledVector(sl,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class mc{constructor(e=new pe(1/0,1/0,1/0),n=new pe(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,a=e.length;n<a;n+=3)this.expandByPoint(va.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,a=e.count;n<a;n++)this.expandByPoint(va.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,a=e.length;n<a;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const a=va.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(a),this.max.copy(e).add(a),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const a=e.geometry;if(a!==void 0){const u=a.getAttribute("position");if(n===!0&&u!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let c=0,d=u.count;c<d;c++)e.isMesh===!0?e.getVertexPosition(c,va):va.fromBufferAttribute(u,c),va.applyMatrix4(e.matrixWorld),this.expandByPoint(va);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Yf.copy(e.boundingBox)):(a.boundingBox===null&&a.computeBoundingBox(),Yf.copy(a.boundingBox)),Yf.applyMatrix4(e.matrixWorld),this.union(Yf)}const s=e.children;for(let u=0,c=s.length;u<c;u++)this.expandByObject(s[u],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,va),va.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,a;return e.normal.x>0?(n=e.normal.x*this.min.x,a=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,a=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,a+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,a+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,a+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,a+=e.normal.z*this.min.z),n<=-e.constant&&a>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Iu),jf.subVectors(this.max,Iu),ol.subVectors(e.a,Iu),ll.subVectors(e.b,Iu),ul.subVectors(e.c,Iu),ss.subVectors(ll,ol),os.subVectors(ul,ll),qs.subVectors(ol,ul);let n=[0,-ss.z,ss.y,0,-os.z,os.y,0,-qs.z,qs.y,ss.z,0,-ss.x,os.z,0,-os.x,qs.z,0,-qs.x,-ss.y,ss.x,0,-os.y,os.x,0,-qs.y,qs.x,0];return!Wm(n,ol,ll,ul,jf)||(n=[1,0,0,0,1,0,0,0,1],!Wm(n,ol,ll,ul,jf))?!1:(Zf.crossVectors(ss,os),n=[Zf.x,Zf.y,Zf.z],Wm(n,ol,ll,ul,jf))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,va).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(va).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const fr=[new pe,new pe,new pe,new pe,new pe,new pe,new pe,new pe],va=new pe,Yf=new mc,ol=new pe,ll=new pe,ul=new pe,ss=new pe,os=new pe,qs=new pe,Iu=new pe,jf=new pe,Zf=new pe,Ws=new pe;function Wm(o,e,n,a,s){for(let u=0,c=o.length-3;u<=c;u+=3){Ws.fromArray(o,u);const d=s.x*Math.abs(Ws.x)+s.y*Math.abs(Ws.y)+s.z*Math.abs(Ws.z),p=e.dot(Ws),m=n.dot(Ws),g=a.dot(Ws);if(Math.max(-Math.max(p,m,g),Math.min(p,m,g))>d)return!1}return!0}const Dn=new pe,Kf=new jt;let nC=0;class yr extends lo{constructor(e,n,a=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nC++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=a,this.usage=OR,this.updateRanges=[],this.gpuType=Ha,this.version=0,this._normalizationScale=e!==void 0?Ng(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,a){e*=this.itemSize,a*=n.itemSize;for(let s=0,u=this.itemSize;s<u;s++)this.array[e+s]=n.array[a+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,a=this.count;n<a;n++)Kf.fromBufferAttribute(this,n),Kf.applyMatrix3(e),this.setXY(n,Kf.x,Kf.y);else if(this.itemSize===3)for(let n=0,a=this.count;n<a;n++)Dn.fromBufferAttribute(this,n),Dn.applyMatrix3(e),this.setXYZ(n,Dn.x,Dn.y,Dn.z);return this}applyMatrix4(e){for(let n=0,a=this.count;n<a;n++)Dn.fromBufferAttribute(this,n),Dn.applyMatrix4(e),this.setXYZ(n,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(e){for(let n=0,a=this.count;n<a;n++)Dn.fromBufferAttribute(this,n),Dn.applyNormalMatrix(e),this.setXYZ(n,Dn.x,Dn.y,Dn.z);return this}transformDirection(e){for(let n=0,a=this.count;n<a;n++)Dn.fromBufferAttribute(this,n),Dn.transformDirection(e),this.setXYZ(n,Dn.x,Dn.y,Dn.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let a=this.array[e*this.itemSize+n];return this.normalized&&(a=this._denormalize(a)),a}setComponent(e,n,a){return this.normalized&&(a=this._normalize(a)),this.array[e*this.itemSize+n]=a,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,a){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),a=this._normalize(a)),this.array[e+0]=n,this.array[e+1]=a,this}setXYZ(e,n,a,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),a=this._normalize(a),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=a,this.array[e+2]=s,this}setXYZW(e,n,a,s,u){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),a=this._normalize(a),s=this._normalize(s),u=this._normalize(u)),this.array[e+0]=n,this.array[e+1]=a,this.array[e+2]=s,this.array[e+3]=u,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):GR(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):VR(e,this.array)}}class _E extends yr{constructor(e,n,a){super(new Uint16Array(e),n,a)}}class vE extends yr{constructor(e,n,a){super(new Uint32Array(e),n,a)}}class Mr extends yr{constructor(e,n,a){super(new Float32Array(e),n,a)}}const iC=new mc,Fu=new pe,Ym=new pe;class kd{constructor(e=new pe,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const a=this.center;n!==void 0?a.copy(n):iC.setFromPoints(e).getCenter(a);let s=0;for(let u=0,c=e.length;u<c;u++)s=Math.max(s,a.distanceToSquared(e[u]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const a=this.center.distanceToSquared(e);return n.copy(e),a>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fu.subVectors(e,this.center);const n=Fu.lengthSq();if(n>this.radius*this.radius){const a=Math.sqrt(n),s=(a-this.radius)*.5;this.center.addScaledVector(Fu,s/a),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ym.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fu.copy(e.center).add(Ym)),this.expandByPoint(Fu.copy(e.center).sub(Ym))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let aC=0;const ia=new Sn,jm=new yi,cl=new pe,Fi=new mc,zu=new mc,kn=new pe;class Cr extends lo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:aC++}),this.uuid=pc(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(PR(e)?vE:_E)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,a=0){this.groups.push({start:e,count:n,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const a=this.attributes.normal;if(a!==void 0){const u=new St().getNormalMatrix(e);a.applyNormalMatrix(u),a.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ia.makeRotationFromQuaternion(e),this.applyMatrix4(ia),this}rotateX(e){return ia.makeRotationX(e),this.applyMatrix4(ia),this}rotateY(e){return ia.makeRotationY(e),this.applyMatrix4(ia),this}rotateZ(e){return ia.makeRotationZ(e),this.applyMatrix4(ia),this}translate(e,n,a){return ia.makeTranslation(e,n,a),this.applyMatrix4(ia),this}scale(e,n,a){return ia.makeScale(e,n,a),this.applyMatrix4(ia),this}lookAt(e){return jm.lookAt(e),jm.updateMatrix(),this.applyMatrix4(jm.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cl).negate(),this.translate(cl.x,cl.y,cl.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const a=[];for(let s=0,u=e.length;s<u;s++){const c=e[s];a.push(c.x,c.y,c.z||0)}this.setAttribute("position",new Mr(a,3))}else{const a=Math.min(e.length,n.count);for(let s=0;s<a;s++){const u=e[s];n.setXYZ(s,u.x,u.y,u.z||0)}e.length>n.count&&ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mc);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new pe(-1/0,-1/0,-1/0),new pe(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let a=0,s=n.length;a<s;a++){const u=n[a];Fi.setFromBufferAttribute(u),this.morphTargetsRelative?(kn.addVectors(this.boundingBox.min,Fi.min),this.boundingBox.expandByPoint(kn),kn.addVectors(this.boundingBox.max,Fi.max),this.boundingBox.expandByPoint(kn)):(this.boundingBox.expandByPoint(Fi.min),this.boundingBox.expandByPoint(Fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kd);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new pe,1/0);return}if(e){const a=this.boundingSphere.center;if(Fi.setFromBufferAttribute(e),n)for(let u=0,c=n.length;u<c;u++){const d=n[u];zu.setFromBufferAttribute(d),this.morphTargetsRelative?(kn.addVectors(Fi.min,zu.min),Fi.expandByPoint(kn),kn.addVectors(Fi.max,zu.max),Fi.expandByPoint(kn)):(Fi.expandByPoint(zu.min),Fi.expandByPoint(zu.max))}Fi.getCenter(a);let s=0;for(let u=0,c=e.count;u<c;u++)kn.fromBufferAttribute(e,u),s=Math.max(s,a.distanceToSquared(kn));if(n)for(let u=0,c=n.length;u<c;u++){const d=n[u],p=this.morphTargetsRelative;for(let m=0,g=d.count;m<g;m++)kn.fromBufferAttribute(d,m),p&&(cl.fromBufferAttribute(e,m),kn.add(cl)),s=Math.max(s,a.distanceToSquared(kn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const a=n.position,s=n.normal,u=n.uv;let c=this.getAttribute("tangent");(c===void 0||c.count!==a.count)&&(c=new yr(new Float32Array(4*a.count),4),this.setAttribute("tangent",c));const d=[],p=[],m=new Uint8Array(a.count);for(let z=0;z<a.count;z++)d[z]=new pe,p[z]=new pe;const g=new pe,_=new pe,v=new pe,x=new jt,E=new jt,M=new jt,S=new pe,T=new pe;function A(z,B,q){m[z]=m[B]=m[q]=1,g.fromBufferAttribute(a,z),_.fromBufferAttribute(a,B),v.fromBufferAttribute(a,q),x.fromBufferAttribute(u,z),E.fromBufferAttribute(u,B),M.fromBufferAttribute(u,q),_.sub(g),v.sub(g),E.sub(x),M.sub(x);const Q=1/(E.x*M.y-M.x*E.y);isFinite(Q)&&(S.copy(_).multiplyScalar(M.y).addScaledVector(v,-E.y).multiplyScalar(Q),T.copy(v).multiplyScalar(E.x).addScaledVector(_,-M.x).multiplyScalar(Q),d[z].add(S),d[B].add(S),d[q].add(S),p[z].add(T),p[B].add(T),p[q].add(T))}let U=this.groups;U.length===0&&(U=[{start:0,count:e.count}]);for(let z=0,B=U.length;z<B;++z){const q=U[z],Q=q.start,ae=q.count;for(let G=Q,$=Q+ae;G<$;G+=3)A(e.getX(G+0),e.getX(G+1),e.getX(G+2))}const C=new pe,P=new pe,F=new pe,b=new pe;function w(z){F.fromBufferAttribute(s,z),b.copy(F);const B=d[z];C.copy(B),C.sub(F.multiplyScalar(F.dot(B))).normalize(),P.crossVectors(b,B);const Q=P.dot(p[z])<0?-1:1;c.setXYZW(z,C.x,C.y,C.z,Q)}for(let z=0,B=a.count;z<B;++z)m[z]&&w(z);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let a=this.getAttribute("normal");if(a===void 0||a.count!==n.count)a=new yr(new Float32Array(n.count*3),3),this.setAttribute("normal",a);else for(let v=0,x=a.count;v<x;v++)a.setXYZ(v,0,0,0);const s=new pe,u=new pe,c=new pe,d=new pe,p=new pe,m=new pe,g=new pe,_=new pe;if(e)for(let v=0,x=e.count;v<x;v+=3){const E=e.getX(v+0),M=e.getX(v+1),S=e.getX(v+2);s.fromBufferAttribute(n,E),u.fromBufferAttribute(n,M),c.fromBufferAttribute(n,S),g.subVectors(c,u),_.subVectors(s,u),g.cross(_),d.fromBufferAttribute(a,E),p.fromBufferAttribute(a,M),m.fromBufferAttribute(a,S),d.add(g),p.add(g),m.add(g),a.setXYZ(E,d.x,d.y,d.z),a.setXYZ(M,p.x,p.y,p.z),a.setXYZ(S,m.x,m.y,m.z)}else for(let v=0,x=n.count;v<x;v+=3)s.fromBufferAttribute(n,v+0),u.fromBufferAttribute(n,v+1),c.fromBufferAttribute(n,v+2),g.subVectors(c,u),_.subVectors(s,u),g.cross(_),a.setXYZ(v+0,g.x,g.y,g.z),a.setXYZ(v+1,g.x,g.y,g.z),a.setXYZ(v+2,g.x,g.y,g.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,a=e.count;n<a;n++)kn.fromBufferAttribute(e,n),kn.normalize(),e.setXYZ(n,kn.x,kn.y,kn.z)}toNonIndexed(){function e(d,p){const m=d.array,g=d.itemSize,_=d.normalized,v=new m.constructor(p.length*g);let x=0,E=0;for(let M=0,S=p.length;M<S;M++){d.isInterleavedBufferAttribute?x=p[M]*d.data.stride+d.offset:x=p[M]*g;for(let T=0;T<g;T++)v[E++]=m[x++]}return new yr(v,g,_)}if(this.index===null)return ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Cr,a=this.index.array,s=this.attributes;for(const d in s){const p=s[d],m=e(p,a);n.setAttribute(d,m)}const u=this.morphAttributes;for(const d in u){const p=[],m=u[d];for(let g=0,_=m.length;g<_;g++){const v=m[g],x=e(v,a);p.push(x)}n.morphAttributes[d]=p}n.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let d=0,p=c.length;d<p;d++){const m=c[d];n.addGroup(m.start,m.count,m.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(e[m]=p[m]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const a=this.attributes;for(const p in a){const m=a[p];e.data.attributes[p]=m.toJSON(e.data)}const s={};let u=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],g=[];for(let _=0,v=m.length;_<v;_++){const x=m[_];g.push(x.toJSON(e.data))}g.length>0&&(s[p]=g,u=!0)}u&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const a=e.index;a!==null&&this.setIndex(a.clone());const s=e.attributes;for(const m in s){const g=s[m];this.setAttribute(m,g.clone(n))}const u=e.morphAttributes;for(const m in u){const g=[],_=u[m];for(let v=0,x=_.length;v<x;v++)g.push(_[v].clone(n));this.morphAttributes[m]=g}this.morphTargetsRelative=e.morphTargetsRelative;const c=e.groups;for(let m=0,g=c.length;m<g;m++){const _=c[m];this.addGroup(_.start,_.count,_.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Zm=new pe,rC=new pe,sC=new St;class us{constructor(e=new pe(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,a,s){return this.normal.set(e,n,a),this.constant=s,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,a){const s=Zm.subVectors(a,n).cross(rC.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,a=!0){const s=e.delta(Zm),u=this.normal.dot(s);if(u===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/u;return a===!0&&(c<0||c>1)?null:n.copy(e.start).addScaledVector(s,c)}intersectsLine(e){const n=this.distanceToPoint(e.start),a=this.distanceToPoint(e.end);return n<0&&a>0||a<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const a=n||sC.getNormalMatrix(e),s=this.coplanarPoint(Zm).applyMatrix4(e),u=this.normal.applyMatrix3(a).normalize();return this.constant=-s.dot(u),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let oC=0;class gc extends lo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:oC++}),this.uuid=pc(),this.name="",this.type="Material",this.blending=Yu,this.side=ro,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=YM,this.blendDst=jM,this.blendEquation=gl,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Ju,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=CR,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wm,this.stencilZFail=wm,this.stencilZPass=wm,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const a=e[n];if(a===void 0){ht(`Material: parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){ht(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(a):s&&s.isVector2&&a&&a.isVector2||s&&s.isEuler&&a&&a.isEuler||s&&s.isVector3&&a&&a.isVector3?s.copy(a):this[n]=a}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const a={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};a.uuid=this.uuid,a.type=this.type,a.blending=this.blending,a.side=this.side,a.shadowSide=this.shadowSide,a.vertexColors=this.vertexColors,a.opacity=this.opacity,a.transparent=this.transparent,a.blendSrc=this.blendSrc,a.blendDst=this.blendDst,a.blendEquation=this.blendEquation,a.blendSrcAlpha=this.blendSrcAlpha,a.blendDstAlpha=this.blendDstAlpha,a.blendEquationAlpha=this.blendEquationAlpha,a.blendColor=this.blendColor.getHex(),a.blendAlpha=this.blendAlpha,a.depthFunc=this.depthFunc,a.depthTest=this.depthTest,a.depthWrite=this.depthWrite,a.colorWrite=this.colorWrite,a.clipIntersection=this.clipIntersection,a.clipShadows=this.clipShadows,a.stencilWriteMask=this.stencilWriteMask,a.stencilFunc=this.stencilFunc,a.stencilRef=this.stencilRef,a.stencilFuncMask=this.stencilFuncMask,a.stencilFail=this.stencilFail,a.stencilZFail=this.stencilZFail,a.stencilZPass=this.stencilZPass,a.stencilWrite=this.stencilWrite,a.polygonOffset=this.polygonOffset,a.polygonOffsetFactor=this.polygonOffsetFactor,a.polygonOffsetUnits=this.polygonOffsetUnits,a.dithering=this.dithering,a.alphaTest=this.alphaTest,a.alphaHash=this.alphaHash,a.alphaToCoverage=this.alphaToCoverage,a.premultipliedAlpha=this.premultipliedAlpha,a.forceSinglePass=this.forceSinglePass,a.allowOverride=this.allowOverride,a.visible=this.visible,a.toneMapped=this.toneMapped,a.name=this.name,this.color&&this.color.isColor&&(a.color=this.color.getHex()),this.roughness!==void 0&&(a.roughness=this.roughness),this.metalness!==void 0&&(a.metalness=this.metalness),this.sheen!==void 0&&(a.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(a.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(a.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(a.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(a.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(a.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(a.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(a.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(a.shininess=this.shininess),this.clearcoat!==void 0&&(a.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(a.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(a.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(a.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(a.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(a.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(a.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,a.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(a.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(a.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(a.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(a.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(a.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(a.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(a.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(a.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(a.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(a.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(a.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(a.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(a.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(a.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(a.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(a.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(a.lightMap=this.lightMap.toJSON(e).uuid,a.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(a.aoMap=this.aoMap.toJSON(e).uuid,a.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(a.bumpMap=this.bumpMap.toJSON(e).uuid,a.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(a.normalMap=this.normalMap.toJSON(e).uuid,a.normalMapType=this.normalMapType,a.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(a.displacementMap=this.displacementMap.toJSON(e).uuid,a.displacementScale=this.displacementScale,a.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(a.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(a.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(a.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(a.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(a.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(a.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(a.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(a.combine=this.combine)),this.envMapRotation!==void 0&&(a.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(a.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(a.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(a.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(a.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(a.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(a.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(a.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(a.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(a.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(a.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(a.size=this.size),this.sizeAttenuation!==void 0&&(a.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(a.clippingPlanes=this.clippingPlanes.map(u=>u.toJSON())),this.rotation!==void 0&&(a.rotation=this.rotation),this.depthPacking!==void 0&&(a.depthPacking=this.depthPacking),this.linewidth!==void 0&&(a.linewidth=this.linewidth),this.linecap!==void 0&&(a.linecap=this.linecap),this.linejoin!==void 0&&(a.linejoin=this.linejoin),this.dashSize!==void 0&&(a.dashSize=this.dashSize),this.gapSize!==void 0&&(a.gapSize=this.gapSize),this.scale!==void 0&&(a.scale=this.scale),this.wireframe!==void 0&&(a.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(a.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(a.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(a.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(a.flatShading=this.flatShading),this.fog!==void 0&&(a.fog=this.fog),Object.keys(this.userData).length>0&&(a.userData=this.userData);function s(u){const c=[];for(const d in u){const p=u[d];delete p.metadata,c.push(p)}return c}if(n){const u=s(e.textures),c=s(e.images);u.length>0&&(a.textures=u),c.length>0&&(a.images=c)}return a}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Bt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(a=>new us().fromJSON(a))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let a=e.normalScale;Array.isArray(a)===!1&&(a=[a,a]),this.normalScale=new jt().fromArray(a)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new jt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let a=null;if(n!==null){const s=n.length;a=new Array(s);for(let u=0;u!==s;++u)a[u]=n[u].clone()}return this.clippingPlanes=a,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const dr=new pe,Km=new pe,Qf=new pe,Jf=new pe;class Og{constructor(e=new pe,n=new pe(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,dr)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const a=n.dot(this.direction);return a<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,a)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=dr.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(dr.copy(this.origin).addScaledVector(this.direction,n),dr.distanceToSquared(e))}distanceSqToSegment(e,n,a,s){Km.copy(e).add(n).multiplyScalar(.5),Qf.copy(n).sub(e).normalize(),Jf.copy(this.origin).sub(Km);const u=e.distanceTo(n)*.5,c=-this.direction.dot(Qf),d=Jf.dot(this.direction),p=-Jf.dot(Qf),m=Jf.lengthSq(),g=Math.abs(1-c*c);let _,v,x,E;if(g>0)if(_=c*p-d,v=c*d-p,E=u*g,_>=0)if(v>=-E)if(v<=E){const M=1/g;_*=M,v*=M,x=_*(_+c*v+2*d)+v*(c*_+v+2*p)+m}else v=u,_=Math.max(0,-(c*v+d)),x=-_*_+v*(v+2*p)+m;else v=-u,_=Math.max(0,-(c*v+d)),x=-_*_+v*(v+2*p)+m;else v<=-E?(_=Math.max(0,-(-c*u+d)),v=_>0?-u:Math.min(Math.max(-u,-p),u),x=-_*_+v*(v+2*p)+m):v<=E?(_=0,v=Math.min(Math.max(-u,-p),u),x=v*(v+2*p)+m):(_=Math.max(0,-(c*u+d)),v=_>0?u:Math.min(Math.max(-u,-p),u),x=-_*_+v*(v+2*p)+m);else v=c>0?-u:u,_=Math.max(0,-(c*v+d)),x=-_*_+v*(v+2*p)+m;return a&&a.copy(this.origin).addScaledVector(this.direction,_),s&&s.copy(Km).addScaledVector(Qf,v),x}intersectSphere(e,n){if(e.radius<0)return null;dr.subVectors(e.center,this.origin);const a=dr.dot(this.direction),s=dr.dot(dr)-a*a,u=e.radius*e.radius;if(s>u)return null;const c=Math.sqrt(u-s),d=a-c,p=a+c;return p<0?null:d<0?this.at(p,n):this.at(d,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const a=-(this.origin.dot(e.normal)+e.constant)/n;return a>=0?a:null}intersectPlane(e,n){const a=this.distanceToPlane(e);return a===null?null:this.at(a,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let a,s,u,c,d,p;const m=1/this.direction.x,g=1/this.direction.y,_=1/this.direction.z,v=this.origin;return m>=0?(a=(e.min.x-v.x)*m,s=(e.max.x-v.x)*m):(a=(e.max.x-v.x)*m,s=(e.min.x-v.x)*m),g>=0?(u=(e.min.y-v.y)*g,c=(e.max.y-v.y)*g):(u=(e.max.y-v.y)*g,c=(e.min.y-v.y)*g),a>c||u>s||((u>a||isNaN(a))&&(a=u),(c<s||isNaN(s))&&(s=c),_>=0?(d=(e.min.z-v.z)*_,p=(e.max.z-v.z)*_):(d=(e.max.z-v.z)*_,p=(e.min.z-v.z)*_),a>p||d>s)||((d>a||a!==a)&&(a=d),(p<s||s!==s)&&(s=p),s<0)?null:this.at(a>=0?a:s,n)}intersectsBox(e){return this.intersectBox(e,dr)!==null}intersectTriangle(e,n,a,s,u){const c=this.origin,d=this.direction,p=d.x,m=d.y,g=d.z,_=e.x-c.x,v=e.y-c.y,x=e.z-c.z,E=n.x-c.x,M=n.y-c.y,S=n.z-c.z,T=a.x-c.x,A=a.y-c.y,U=a.z-c.z,C=Math.abs(p),P=Math.abs(m),F=Math.abs(g);let b,w,z,B,q,Q,ae,G,$,V,k,se;if(C>=P&&C>=F?(z=p,Q=_,$=E,se=T,p>=0?(b=m,w=g,B=v,q=x,ae=M,G=S,V=A,k=U):(b=g,w=m,B=x,q=v,ae=S,G=M,V=U,k=A)):P>=F?(z=m,Q=v,$=M,se=A,m>=0?(b=g,w=p,B=x,q=_,ae=S,G=E,V=U,k=T):(b=p,w=g,B=_,q=x,ae=E,G=S,V=T,k=U)):(z=g,Q=x,$=S,se=U,g>=0?(b=p,w=m,B=_,q=v,ae=E,G=M,V=T,k=A):(b=m,w=p,B=v,q=_,ae=M,G=E,V=A,k=T)),z===0)return null;const ne=b/z,ue=w/z,ye=1/z,He=B-ne*Q,et=q-ue*Q,L=ae-ne*$,J=G-ue*$,Me=V-ne*se,Ae=k-ue*se,Se=Me*J-Ae*L,De=He*Ae-et*Me,Ze=L*et-J*He;if(s){if(Se<0||De<0||Ze<0)return null}else if((Se<0||De<0||Ze<0)&&(Se>0||De>0||Ze>0))return null;const Re=Se+De+Ze;if(Re===0)return null;const Ve=ye*(Se*Q+De*$+Ze*se);return(Re>0?Ve<0:Ve>0)?null:this.at(Ve/Re,u)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class lC extends gc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oo,this.combine=ZM,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Fy=new Sn,Ys=new Og,$f=new kd,zy=new pe,ed=new pe,td=new pe,nd=new pe,Qm=new pe,id=new pe,By=new pe,ad=new pe;class Er extends yi{constructor(e=new Cr,n=new lC){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,a=Object.keys(n);if(a.length>0){const s=n[a[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,c=s.length;u<c;u++){const d=s[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}getVertexPosition(e,n){const a=this.geometry,s=a.attributes.position,u=a.morphAttributes.position,c=a.morphTargetsRelative;n.fromBufferAttribute(s,e);const d=this.morphTargetInfluences;if(u&&d){id.set(0,0,0);for(let p=0,m=u.length;p<m;p++){const g=d[p],_=u[p];g!==0&&(Qm.fromBufferAttribute(_,e),c?id.addScaledVector(Qm,g):id.addScaledVector(Qm.sub(n),g))}n.add(id)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const a=this.geometry,s=this.material,u=this.matrixWorld;s!==void 0&&(a.boundingSphere===null&&a.computeBoundingSphere(),$f.copy(a.boundingSphere),$f.applyMatrix4(u),Ys.copy(e.ray).recast(e.near),!($f.containsPoint(Ys.origin)===!1&&(Ys.intersectSphere($f,zy)===null||Ys.origin.distanceToSquared(zy)>(e.far-e.near)**2))&&(Fy.copy(u).invert(),Ys.copy(e.ray).applyMatrix4(Fy),!(a.boundingBox!==null&&Ys.intersectsBox(a.boundingBox)===!1)&&this._computeIntersections(e,n,Ys)))}_computeIntersections(e,n,a){let s;const u=this.geometry,c=this.material,d=u.index,p=u.attributes.position,m=u.attributes.uv,g=u.attributes.uv1,_=u.attributes.normal,v=u.groups,x=u.drawRange;if(d!==null)if(Array.isArray(c))for(let E=0,M=v.length;E<M;E++){const S=v[E],T=c[S.materialIndex],A=Math.max(S.start,x.start),U=Math.min(d.count,Math.min(S.start+S.count,x.start+x.count));for(let C=A,P=U;C<P;C+=3){const F=d.getX(C),b=d.getX(C+1),w=d.getX(C+2);s=rd(this,T,e,a,m,g,_,F,b,w),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=S.materialIndex,n.push(s))}}else{const E=Math.max(0,x.start),M=Math.min(d.count,x.start+x.count);for(let S=E,T=M;S<T;S+=3){const A=d.getX(S),U=d.getX(S+1),C=d.getX(S+2);s=rd(this,c,e,a,m,g,_,A,U,C),s&&(s.faceIndex=Math.floor(S/3),n.push(s))}}else if(p!==void 0)if(Array.isArray(c))for(let E=0,M=v.length;E<M;E++){const S=v[E],T=c[S.materialIndex],A=Math.max(S.start,x.start),U=Math.min(p.count,Math.min(S.start+S.count,x.start+x.count));for(let C=A,P=U;C<P;C+=3){const F=C,b=C+1,w=C+2;s=rd(this,T,e,a,m,g,_,F,b,w),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=S.materialIndex,n.push(s))}}else{const E=Math.max(0,x.start),M=Math.min(p.count,x.start+x.count);for(let S=E,T=M;S<T;S+=3){const A=S,U=S+1,C=S+2;s=rd(this,c,e,a,m,g,_,A,U,C),s&&(s.faceIndex=Math.floor(S/3),n.push(s))}}}}function uC(o,e,n,a,s,u,c,d){let p;if(e.side===Si?p=a.intersectTriangle(c,u,s,!0,d):p=a.intersectTriangle(s,u,c,e.side===ro,d),p===null)return null;ad.copy(d),ad.applyMatrix4(o.matrixWorld);const m=n.ray.origin.distanceTo(ad);return m<n.near||m>n.far?null:{distance:m,point:ad.clone(),object:o}}function rd(o,e,n,a,s,u,c,d,p,m){o.getVertexPosition(d,ed),o.getVertexPosition(p,td),o.getVertexPosition(m,nd);const g=uC(o,e,n,a,ed,td,nd,By);if(g){const _=new pe;ya.getBarycoord(By,ed,td,nd,_),s&&(g.uv=ya.getInterpolatedAttribute(s,d,p,m,_,new jt)),u&&(g.uv1=ya.getInterpolatedAttribute(u,d,p,m,_,new jt)),c&&(g.normal=ya.getInterpolatedAttribute(c,d,p,m,_,new pe),g.normal.dot(a.direction)>0&&g.normal.multiplyScalar(-1));const v={a:d,b:p,c:m,normal:new pe,materialIndex:0};ya.getNormal(ed,td,nd,v.normal),g.face=v,g.barycoord=_}return g}class cC extends $n{constructor(e=null,n=1,a=1,s,u,c,d,p,m=Jn,g=Jn,_,v){super(null,c,d,p,m,g,s,u,_,v),this.isDataTexture=!0,this.image={data:e,width:n,height:a},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const js=new kd,fC=new jt(.5,.5),sd=new pe;class Ld{constructor(e=new us,n=new us,a=new us,s=new us,u=new us,c=new us){this.planes=[e,n,a,s,u,c]}set(e,n,a,s,u,c){const d=this.planes;return d[0].copy(e),d[1].copy(n),d[2].copy(a),d[3].copy(s),d[4].copy(u),d[5].copy(c),this}copy(e){const n=this.planes;for(let a=0;a<6;a++)n[a].copy(e.planes[a]);return this}setFromProjectionMatrix(e,n=Ma,a=!1){const s=this.planes,u=e.elements,c=u[0],d=u[1],p=u[2],m=u[3],g=u[4],_=u[5],v=u[6],x=u[7],E=u[8],M=u[9],S=u[10],T=u[11],A=u[12],U=u[13],C=u[14],P=u[15];if(s[0].setComponents(m-c,x-g,T-E,P-A).normalize(),s[1].setComponents(m+c,x+g,T+E,P+A).normalize(),s[2].setComponents(m+d,x+_,T+M,P+U).normalize(),s[3].setComponents(m-d,x-_,T-M,P-U).normalize(),a)s[4].setComponents(p,v,S,C).normalize(),s[5].setComponents(m-p,x-v,T-S,P-C).normalize();else if(s[4].setComponents(m-p,x-v,T-S,P-C).normalize(),n===Ma)s[5].setComponents(m+p,x+v,T+S,P+C).normalize();else if(n===Dd)s[5].setComponents(p,v,S,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),js.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),js.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(js)}intersectsSprite(e){js.center.set(0,0,0);const n=fC.distanceTo(e.center);return js.radius=.7071067811865476+n,js.applyMatrix4(e.matrixWorld),this.intersectsSphere(js)}intersectsSphere(e){const n=this.planes,a=e.center,s=-e.radius;for(let u=0;u<6;u++)if(n[u].distanceToPoint(a)<s)return!1;return!0}intersectsBox(e){const n=this.planes;for(let a=0;a<6;a++){const s=n[a];if(sd.x=s.normal.x>0?e.max.x:e.min.x,sd.y=s.normal.y>0?e.max.y:e.min.y,sd.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(sd)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let a=0;a<6;a++)if(n[a].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Hy=new Sn;class Pg{constructor(){this.coordinateSystem=Ma,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,a=this._frustums;for(let s=0;s<n.length;s++){const u=n[s];Hy.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),a[s]===void 0&&(a[s]=new Ld),a[s].setFromProjectionMatrix(Hy,u.coordinateSystem,u.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let a=0;a<this._count;a++)if(n[a].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let a=0;a<this._count;a++)if(n[a].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let a=0;a<this._count;a++)if(n[a].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let a=0;a<this._count;a++)if(n[a].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let a=0;a<this._count;a++)if(n[a].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,a=e._frustums;for(let s=0;s<e._count;s++)n[s]===void 0&&(n[s]=new Ld),n[s].copy(a[s]);return this._count=e._count,this}clone(){return new Pg().copy(this)}}class xE extends gc{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Gy=new Sn,eg=new Og,od=new kd,ld=new pe;class dC extends yi{constructor(e=new Cr,n=new xE){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const a=this.geometry,s=this.matrixWorld,u=e.params.Points.threshold,c=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),od.copy(a.boundingSphere),od.applyMatrix4(s),od.radius+=u,e.ray.intersectsSphere(od)===!1)return;Gy.copy(s).invert(),eg.copy(e.ray).applyMatrix4(Gy);const d=u/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,m=a.index,_=a.attributes.position;if(m!==null){const v=Math.max(0,c.start),x=Math.min(m.count,c.start+c.count);for(let E=v,M=x;E<M;E++){const S=m.getX(E);ld.fromBufferAttribute(_,S),Vy(ld,S,p,s,e,n,this)}}else{const v=Math.max(0,c.start),x=Math.min(_.count,c.start+c.count);for(let E=v,M=x;E<M;E++)ld.fromBufferAttribute(_,E),Vy(ld,E,p,s,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,a=Object.keys(n);if(a.length>0){const s=n[a[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,c=s.length;u<c;u++){const d=s[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}}function Vy(o,e,n,a,s,u,c){const d=eg.distanceSqToPoint(o);if(d<n){const p=new pe;eg.closestPointToPoint(o,p),p.applyMatrix4(a);const m=s.ray.origin.distanceTo(p);if(m<s.near||m>s.far)return;u.push({distance:m,distanceToRay:Math.sqrt(d),point:p,index:e,face:null,faceIndex:null,barycoord:null,object:c})}}class SE extends $n{constructor(e=[],n=Cl,a,s,u,c,d,p,m,g){super(e,n,a,s,u,c,d,p,m,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class hC extends $n{constructor(e,n,a,s,u,c,d,p,m){super(e,n,a,s,u,c,d,p,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Nl extends $n{constructor(e,n,a=Xa,s,u,c,d=Jn,p=Jn,m,g=vs,_=1){if(g!==vs&&g!==fs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const v={width:e,height:n,depth:_};super(v,s,u,c,d,p,g,a,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Dg(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class yE extends Nl{constructor(e,n=Xa,a=Cl,s,u,c=Jn,d=Jn,p,m=vs){const g={width:e,height:e,depth:1},_=[g,g,g,g,g,g];super(e,e,n,a,s,u,c,d,p,m),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ME extends $n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class _c extends Cr{constructor(e=1,n=1,a=1,s=1,u=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:a,widthSegments:s,heightSegments:u,depthSegments:c};const d=this;s=Math.floor(s),u=Math.floor(u),c=Math.floor(c);const p=[],m=[],g=[],_=[];let v=0,x=0;E("z","y","x",-1,-1,a,n,e,c,u,0),E("z","y","x",1,-1,a,n,-e,c,u,1),E("x","z","y",1,1,e,a,n,s,c,2),E("x","z","y",1,-1,e,a,-n,s,c,3),E("x","y","z",1,-1,e,n,a,s,u,4),E("x","y","z",-1,-1,e,n,-a,s,u,5),this.setIndex(p),this.setAttribute("position",new Mr(m,3)),this.setAttribute("normal",new Mr(g,3)),this.setAttribute("uv",new Mr(_,2));function E(M,S,T,A,U,C,P,F,b,w,z){const B=C/b,q=P/w,Q=C/2,ae=P/2,G=F/2,$=b+1,V=w+1;let k=0,se=0;const ne=new pe;for(let ue=0;ue<V;ue++){const ye=ue*q-ae;for(let He=0;He<$;He++){const et=He*B-Q;ne[M]=et*A,ne[S]=ye*U,ne[T]=G,m.push(ne.x,ne.y,ne.z),ne[M]=0,ne[S]=0,ne[T]=F>0?1:-1,g.push(ne.x,ne.y,ne.z),_.push(He/b),_.push(1-ue/w),k+=1}}for(let ue=0;ue<w;ue++)for(let ye=0;ye<b;ye++){const He=v+ye+$*ue,et=v+ye+$*(ue+1),L=v+(ye+1)+$*(ue+1),J=v+(ye+1)+$*ue;p.push(He,et,J),p.push(et,L,J),se+=6}d.addGroup(x,se,z),x+=se,v+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _c(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class zl extends Cr{constructor(e=1,n=1,a=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:a,heightSegments:s};const u=e/2,c=n/2,d=Math.floor(a),p=Math.floor(s),m=d+1,g=p+1,_=e/d,v=n/p,x=[],E=[],M=[],S=[];for(let T=0;T<g;T++){const A=T*v-c;for(let U=0;U<m;U++){const C=U*_-u;E.push(C,-A,0),M.push(0,0,1),S.push(U/d),S.push(1-T/p)}}for(let T=0;T<p;T++)for(let A=0;A<d;A++){const U=A+m*T,C=A+m*(T+1),P=A+1+m*(T+1),F=A+1+m*T;x.push(U,C,F),x.push(C,P,F)}this.setIndex(x),this.setAttribute("position",new Mr(E,3)),this.setAttribute("normal",new Mr(M,3)),this.setAttribute("uv",new Mr(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zl(e.width,e.height,e.widthSegments,e.heightSegments)}}function Dl(o){const e={};for(const n in o){e[n]={};for(const a in o[n]){const s=o[n][a];if(ky(s))s.isRenderTargetTexture?(ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][a]=null):e[n][a]=s.clone();else if(Array.isArray(s))if(ky(s[0])){const u=[];for(let c=0,d=s.length;c<d;c++)u[c]=s[c].clone();e[n][a]=u}else e[n][a]=s.slice();else e[n][a]=s}}return e}function ci(o){const e={};for(let n=0;n<o.length;n++){const a=Dl(o[n]);for(const s in a)e[s]=a[s]}return e}function ky(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function pC(o){const e=[];for(let n=0;n<o.length;n++)e.push(o[n].clone());return e}function EE(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ft.workingColorSpace}const mC={clone:Dl,merge:ci};var gC=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_C=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Tr extends gc{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gC,this.fragmentShader=_C,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Dl(e.uniforms),this.uniformsGroups=pC(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const s in this.uniforms){const c=this.uniforms[s].value;c&&c.isTexture?n.uniforms[s]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?n.uniforms[s]={type:"c",value:c.getHex()}:c&&c.isVector2?n.uniforms[s]={type:"v2",value:c.toArray()}:c&&c.isVector3?n.uniforms[s]={type:"v3",value:c.toArray()}:c&&c.isVector4?n.uniforms[s]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?n.uniforms[s]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?n.uniforms[s]={type:"m4",value:c.toArray()}:n.uniforms[s]={value:c}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const a={};for(const s in this.extensions)this.extensions[s]===!0&&(a[s]=!0);return Object.keys(a).length>0&&(n.extensions=a),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const a in e.uniforms){const s=e.uniforms[a];switch(this.uniforms[a]={},s.type){case"t":this.uniforms[a].value=n[s.value]||null;break;case"c":this.uniforms[a].value=new Bt().setHex(s.value);break;case"v2":this.uniforms[a].value=new jt().fromArray(s.value);break;case"v3":this.uniforms[a].value=new pe().fromArray(s.value);break;case"v4":this.uniforms[a].value=new Un().fromArray(s.value);break;case"m3":this.uniforms[a].value=new St().fromArray(s.value);break;case"m4":this.uniforms[a].value=new Sn().fromArray(s.value);break;default:this.uniforms[a].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const a in e.extensions)this.extensions[a]=e.extensions[a];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class vC extends Tr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class xC extends gc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=AR,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class SC extends gc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Jm={enabled:!1,files:{},add:function(o,e){this.enabled!==!1&&(Xy(o)||(this.files[o]=e))},get:function(o){if(this.enabled!==!1&&!Xy(o))return this.files[o]},remove:function(o){delete this.files[o]},clear:function(){this.files={}}};function Xy(o){try{const e=o.slice(o.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class yC{constructor(e,n,a){const s=this;let u=!1,c=0,d=0,p;const m=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=a,this._abortController=null,this.itemStart=function(g){d++,u===!1&&s.onStart!==void 0&&s.onStart(g,c,d),u=!0},this.itemEnd=function(g){c++,s.onProgress!==void 0&&s.onProgress(g,c,d),c===d&&(u=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(g){s.onError!==void 0&&s.onError(g)},this.resolveURL=function(g){return g=g.normalize("NFC"),p?p(g):g},this.setURLModifier=function(g){return p=g,this},this.addHandler=function(g,_){return m.push(g,_),this},this.removeHandler=function(g){const _=m.indexOf(g);return _!==-1&&m.splice(_,2),this},this.getHandler=function(g){for(let _=0,v=m.length;_<v;_+=2){const x=m[_],E=m[_+1];if(x.global&&(x.lastIndex=0),x.test(g))return E}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const MC=new yC;class Ig{constructor(e){this.manager=e!==void 0?e:MC,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,n){const a=this;return new Promise(function(s,u){a.load(e,s,n,u)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Ig.DEFAULT_MATERIAL_NAME="__DEFAULT";const fl=new WeakMap;class EC extends Ig{constructor(e){super(e)}load(e,n,a,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const u=this,c=Jm.get(`image:${e}`);if(c!==void 0){if(c.complete===!0)u.manager.itemStart(e),setTimeout(function(){n&&n(c),u.manager.itemEnd(e)},0);else{let _=fl.get(c);_===void 0&&(_=[],fl.set(c,_)),_.push({onLoad:n,onError:s})}return c}const d=tc("img");function p(){g(),n&&n(this);const _=fl.get(this)||[];for(let v=0;v<_.length;v++){const x=_[v];x.onLoad&&x.onLoad(this)}fl.delete(this),u.manager.itemEnd(e)}function m(_){g(),s&&s(_),Jm.remove(`image:${e}`);const v=fl.get(this)||[];for(let x=0;x<v.length;x++){const E=v[x];E.onError&&E.onError(_)}fl.delete(this),u.manager.itemError(e),u.manager.itemEnd(e)}function g(){d.removeEventListener("load",p,!1),d.removeEventListener("error",m,!1)}return d.addEventListener("load",p,!1),d.addEventListener("error",m,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(d.crossOrigin=this.crossOrigin),Jm.add(`image:${e}`,d),u.manager.itemStart(e),d.fetchPriority=this.priority,d.src=e,d}}class TC extends Ig{constructor(e){super(e)}load(e,n,a,s){const u=new $n,c=new EC(this.manager);return c.setPriority(this.priority),c.setCache(this.cache),c.setCrossOrigin(this.crossOrigin),c.setPath(this.path),c.load(e,function(d){u.image=d,u.needsUpdate=!0,n!==void 0&&n(u)},a,s),u}}const ud=new pe,cd=new Fl,Oa=new pe;class TE extends yi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Sn,this.projectionMatrix=new Sn,this.projectionMatrixInverse=new Sn,this.coordinateSystem=Ma,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ud,cd,Oa),Oa.x===1&&Oa.y===1&&Oa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ud,cd,Oa.set(1,1,1)).invert()}updateWorldMatrix(e,n,a=!1){super.updateWorldMatrix(e,n,a),this.matrixWorld.decompose(ud,cd,Oa),Oa.x===1&&Oa.y===1&&Oa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ud,cd,Oa.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ls=new pe,qy=new jt,Wy=new jt;class xa extends TE{constructor(e=50,n=1,a=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=a,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=$0*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Nm*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $0*2*Math.atan(Math.tan(Nm*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,a){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ls.x,ls.y).multiplyScalar(-e/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(ls.x,ls.y).multiplyScalar(-e/ls.z)}getViewSize(e,n){return this.getViewBounds(e,qy,Wy),n.subVectors(Wy,qy)}setViewOffset(e,n,a,s,u,c){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=a,this.view.offsetY=s,this.view.width=u,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Nm*.5*this.fov)/this.zoom,a=2*n,s=this.aspect*a,u=-.5*s;const c=this.view;if(this.view!==null&&this.view.enabled){const p=c.fullWidth,m=c.fullHeight;u+=c.offsetX*s/p,n-=c.offsetY*a/m,s*=c.width/p,a*=c.height/m}const d=this.filmOffset;d!==0&&(u+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+s,n,n-a,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class bE extends TE{constructor(e=-1,n=1,a=1,s=-1,u=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=a,this.bottom=s,this.near=u,this.far=c,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,a,s,u,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=a,this.view.offsetY=s,this.view.width=u,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),a=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let u=a-e,c=a+e,d=s+n,p=s-n;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=m*this.view.offsetX,c=u+m*this.view.width,d-=g*this.view.offsetY,p=d-g*this.view.height}this.projectionMatrix.makeOrthographic(u,c,d,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const dl=-90,hl=1;class tg extends yi{constructor(e,n,a){super(),this.type="CubeCamera",this.renderTarget=a,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new xa(dl,hl,e,n);s.layers=this.layers,this.add(s);const u=new xa(dl,hl,e,n);u.layers=this.layers,this.add(u);const c=new xa(dl,hl,e,n);c.layers=this.layers,this.add(c);const d=new xa(dl,hl,e,n);d.layers=this.layers,this.add(d);const p=new xa(dl,hl,e,n);p.layers=this.layers,this.add(p);const m=new xa(dl,hl,e,n);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[a,s,u,c,d,p]=n;for(const m of n)this.remove(m);if(e===Ma)a.up.set(0,1,0),a.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Dd)a.up.set(0,-1,0),a.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of n)this.add(m),m.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:a,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[u,c,d,p,m,g]=this.children,_=e.getRenderTarget(),v=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const M=a.texture.mipmapsAutoUpdate;a.texture.mipmapsAutoUpdate=!1;let S=!1;e.isWebGLRenderer===!0?S=e.state.buffers.depth.getReversed():S=e.reversedDepthBuffer,e.setRenderTarget(a,0,s),S&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),e.setRenderTarget(a,1,s),S&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),e.setRenderTarget(a,2,s),S&&e.autoClear===!1&&e.clearDepth(),e.render(n,d),e.setRenderTarget(a,3,s),S&&e.autoClear===!1&&e.clearDepth(),e.render(n,p),e.setRenderTarget(a,4,s),S&&e.autoClear===!1&&e.clearDepth(),e.render(n,m),a.texture.mipmapsAutoUpdate=M,e.setRenderTarget(a,5,s),S&&e.autoClear===!1&&e.clearDepth(),e.render(n,g),e.setRenderTarget(_,v,x),e.xr.enabled=E,a.texture.needsPMREMUpdate=!0}}class bC extends xa{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Yy=new Sn;class AC{constructor(e,n,a=0,s=1/0){this.ray=new Og(e,n),this.near=a,this.far=s,this.camera=null,this.layers=new Lg,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,n.projectionMatrix.elements[14]).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):Xt("Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return Yy.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yy),this}intersectObject(e,n=!0,a=[]){return ng(e,this,a,n),a.sort(jy),a}intersectObjects(e,n=!0,a=[]){for(let s=0,u=e.length;s<u;s++)ng(e[s],this,a,n);return a.sort(jy),a}}function jy(o,e){return o.distance-e.distance}function ng(o,e,n,a){let s=!0;if(o.layers.test(e.layers)&&o.raycast(e,n)===!1&&(s=!1),s===!0&&a===!0){const u=o.children;for(let c=0,d=u.length;c<d;c++)ng(u[c],e,n,!0)}}class RC{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,ht("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=performance.now();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}}function Zy(o,e,n,a){const s=CC(a);switch(n){case oE:return o*e;case uE:return o*e/s.components*s.byteLength;case Rg:return o*e/s.components*s.byteLength;case so:return o*e*2/s.components*s.byteLength;case Cg:return o*e*2/s.components*s.byteLength;case lE:return o*e*3/s.components*s.byteLength;case Ga:return o*e*4/s.components*s.byteLength;case wg:return o*e*4/s.components*s.byteLength;case _d:case vd:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case xd:case Sd:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case T0:case A0:return Math.max(o,16)*Math.max(e,8)/4;case E0:case b0:return Math.max(o,8)*Math.max(e,8)/2;case R0:case C0:case N0:case D0:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case w0:case Rd:case L0:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case U0:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case O0:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case P0:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case I0:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case F0:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case z0:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case B0:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case H0:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case G0:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case V0:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case k0:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case X0:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case q0:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case W0:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Y0:case j0:case Z0:return Math.ceil(o/4)*Math.ceil(e/4)*16;case K0:case Q0:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Cd:case J0:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function CC(o){switch(o){case ra:case iE:return{byteLength:1,components:1};case ec:case aE:case qa:return{byteLength:2,components:1};case bg:case Ag:return{byteLength:2,components:4};case Xa:case Tg:case Ha:return{byteLength:4,components:1};case rE:case sE:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Mg}}));typeof window<"u"&&(window.__THREE__?ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Mg);function AE(){let o=null,e=!1,n=null,a=null;function s(u,c){a=o.requestAnimationFrame(s),n(u,c)}return{start:function(){e!==!0&&n!==null&&o!==null&&(a=o.requestAnimationFrame(s),e=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(a),e=!1},setAnimationLoop:function(u){n=u},setContext:function(u){o=u}}}function wC(o){const e=new WeakMap;function n(d,p){const m=d.array,g=d.usage,_=m.byteLength,v=o.createBuffer();o.bindBuffer(p,v),o.bufferData(p,m,g),d.onUploadCallback();let x;if(m instanceof Float32Array)x=o.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)x=o.HALF_FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?x=o.HALF_FLOAT:x=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)x=o.SHORT;else if(m instanceof Uint32Array)x=o.UNSIGNED_INT;else if(m instanceof Int32Array)x=o.INT;else if(m instanceof Int8Array)x=o.BYTE;else if(m instanceof Uint8Array)x=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)x=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:v,type:x,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:_}}function a(d,p,m){const g=p.array,_=p.updateRanges;if(o.bindBuffer(m,d),_.length===0)o.bufferSubData(m,0,g);else{_.sort((x,E)=>x.start-E.start);let v=0;for(let x=1;x<_.length;x++){const E=_[v],M=_[x];M.start<=E.start+E.count+1?E.count=Math.max(E.count,M.start+M.count-E.start):(++v,_[v]=M)}_.length=v+1;for(let x=0,E=_.length;x<E;x++){const M=_[x];o.bufferSubData(m,M.start*g.BYTES_PER_ELEMENT,g,M.start,M.count)}p.clearUpdateRanges()}p.onUploadCallback()}function s(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function u(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(o.deleteBuffer(p.buffer),e.delete(d))}function c(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const g=e.get(d);(!g||g.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=e.get(d);if(m===void 0)e.set(d,n(d,p));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(m.buffer,d,p),m.version=d.version}}return{get:s,remove:u,update:c}}var NC=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,DC=`#ifdef USE_ALPHAHASH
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
#endif`,LC=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,UC=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,OC=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,PC=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,IC=`#ifdef USE_AOMAP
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
#endif`,FC=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zC=`#ifdef USE_BATCHING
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
#endif`,BC=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,HC=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,GC=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,VC=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kC=`#ifdef USE_IRIDESCENCE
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
#endif`,XC=`#ifdef USE_BUMPMAP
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
#endif`,qC=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,WC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,YC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jC=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ZC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,KC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,QC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,JC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$C=`#define PI 3.141592653589793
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
} // validated`,e2=`vec3 transformedNormal = objectNormal;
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
#endif`,t2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,n2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,i2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,r2="gl_FragColor = linearToOutputTexel( gl_FragColor );",s2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,o2=`#ifdef USE_ENVMAP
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
#endif`,l2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,u2=`#ifdef USE_ENVMAP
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
#endif`,c2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,f2=`#ifdef USE_ENVMAP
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
#endif`,d2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,h2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,p2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,m2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,g2=`#ifdef USE_GRADIENTMAP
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
}`,_2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,v2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,x2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,S2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,y2=`#ifdef USE_ENVMAP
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
#endif`,M2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,E2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,T2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,b2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,A2=`PhysicalMaterial material;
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
#endif`,R2=`uniform sampler2D dfgLUT;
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
}`,C2=`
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
#endif`,w2=`#if defined( RE_IndirectDiffuse )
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
#endif`,N2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,D2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,L2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,U2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,I2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,F2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,z2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,B2=`#if defined( USE_POINTS_UV )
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
#endif`,H2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,G2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,V2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,k2=`#if defined( USE_MORPHCOLORS )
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
#endif`,X2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q2=`#ifdef USE_MORPHTARGETS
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
#endif`,W2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,j2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Z2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,J2=`#ifdef USE_NORMALMAP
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
#endif`,$2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,s3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,c3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p3=`float getShadowMask() {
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
}`,m3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g3=`#ifdef USE_SKINNING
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
#endif`,_3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v3=`#ifdef USE_SKINNING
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
#endif`,x3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,y3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,E3=`#ifdef USE_TRANSMISSION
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
#endif`,T3=`#ifdef USE_TRANSMISSION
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
#endif`,b3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const w3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,N3=`uniform sampler2D t2D;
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
}`,D3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L3=`uniform float backgroundBlurriness;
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
}`,U3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P3=`#include <common>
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
}`,I3=`#if DEPTH_PACKING == 3200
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
}`,F3=`#define DISTANCE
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
}`,z3=`#define DISTANCE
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
}`,B3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,H3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G3=`uniform float scale;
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
}`,V3=`uniform vec3 diffuse;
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
}`,k3=`#include <common>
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
}`,X3=`uniform vec3 diffuse;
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
}`,q3=`#define LAMBERT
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
}`,W3=`#define LAMBERT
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
}`,Y3=`#define MATCAP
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
}`,j3=`#define MATCAP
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
}`,Z3=`#define NORMAL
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
}`,K3=`#define NORMAL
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
}`,Q3=`#define PHONG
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
}`,J3=`#define PHONG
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
}`,$3=`#define STANDARD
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
}`,ew=`#define STANDARD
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
}`,tw=`#define TOON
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
}`,nw=`#define TOON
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
}`,iw=`uniform float size;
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
}`,aw=`uniform vec3 diffuse;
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
}`,rw=`#include <common>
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
}`,sw=`uniform vec3 color;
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
}`,ow=`uniform float rotation;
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
}`,lw=`uniform vec3 diffuse;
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
}`,At={alphahash_fragment:NC,alphahash_pars_fragment:DC,alphamap_fragment:LC,alphamap_pars_fragment:UC,alphatest_fragment:OC,alphatest_pars_fragment:PC,aomap_fragment:IC,aomap_pars_fragment:FC,batching_pars_vertex:zC,batching_vertex:BC,begin_vertex:HC,beginnormal_vertex:GC,bsdfs:VC,iridescence_fragment:kC,bumpmap_pars_fragment:XC,clipping_planes_fragment:qC,clipping_planes_pars_fragment:WC,clipping_planes_pars_vertex:YC,clipping_planes_vertex:jC,color_fragment:ZC,color_pars_fragment:KC,color_pars_vertex:QC,color_vertex:JC,common:$C,defaultnormal_vertex:e2,displacementmap_pars_vertex:t2,displacementmap_vertex:n2,emissivemap_fragment:i2,emissivemap_pars_fragment:a2,colorspace_fragment:r2,colorspace_pars_fragment:s2,envmap_fragment:o2,envmap_common_pars_fragment:l2,envmap_pars_fragment:u2,envmap_pars_vertex:c2,envmap_physical_pars_fragment:y2,envmap_vertex:f2,fog_vertex:d2,fog_pars_vertex:h2,fog_fragment:p2,fog_pars_fragment:m2,gradientmap_pars_fragment:g2,lightmap_pars_fragment:_2,lights_lambert_fragment:v2,lights_lambert_pars_fragment:x2,lights_pars_begin:S2,lights_toon_fragment:M2,lights_toon_pars_fragment:E2,lights_phong_fragment:T2,lights_phong_pars_fragment:b2,lights_physical_fragment:A2,lights_physical_pars_fragment:R2,lights_fragment_begin:C2,lights_fragment_maps:w2,lights_fragment_end:N2,lightprobes_pars_fragment:D2,logdepthbuf_fragment:L2,logdepthbuf_pars_fragment:U2,logdepthbuf_pars_vertex:O2,logdepthbuf_vertex:P2,map_fragment:I2,map_pars_fragment:F2,map_particle_fragment:z2,map_particle_pars_fragment:B2,metalnessmap_fragment:H2,metalnessmap_pars_fragment:G2,morphinstance_vertex:V2,morphcolor_vertex:k2,morphnormal_vertex:X2,morphtarget_pars_vertex:q2,morphtarget_vertex:W2,normal_fragment_begin:Y2,normal_fragment_maps:j2,normal_pars_fragment:Z2,normal_pars_vertex:K2,normal_vertex:Q2,normalmap_pars_fragment:J2,clearcoat_normal_fragment_begin:$2,clearcoat_normal_fragment_maps:e3,clearcoat_pars_fragment:t3,iridescence_pars_fragment:n3,opaque_fragment:i3,packing:a3,premultiplied_alpha_fragment:r3,project_vertex:s3,dithering_fragment:o3,dithering_pars_fragment:l3,roughnessmap_fragment:u3,roughnessmap_pars_fragment:c3,shadowmap_pars_fragment:f3,shadowmap_pars_vertex:d3,shadowmap_vertex:h3,shadowmask_pars_fragment:p3,skinbase_vertex:m3,skinning_pars_vertex:g3,skinning_vertex:_3,skinnormal_vertex:v3,specularmap_fragment:x3,specularmap_pars_fragment:S3,tonemapping_fragment:y3,tonemapping_pars_fragment:M3,transmission_fragment:E3,transmission_pars_fragment:T3,uv_pars_fragment:b3,uv_pars_vertex:A3,uv_vertex:R3,worldpos_vertex:C3,background_vert:w3,background_frag:N3,backgroundCube_vert:D3,backgroundCube_frag:L3,cube_vert:U3,cube_frag:O3,depth_vert:P3,depth_frag:I3,distance_vert:F3,distance_frag:z3,equirect_vert:B3,equirect_frag:H3,linedashed_vert:G3,linedashed_frag:V3,meshbasic_vert:k3,meshbasic_frag:X3,meshlambert_vert:q3,meshlambert_frag:W3,meshmatcap_vert:Y3,meshmatcap_frag:j3,meshnormal_vert:Z3,meshnormal_frag:K3,meshphong_vert:Q3,meshphong_frag:J3,meshphysical_vert:$3,meshphysical_frag:ew,meshtoon_vert:tw,meshtoon_frag:nw,points_vert:iw,points_frag:aw,shadow_vert:rw,shadow_frag:sw,sprite_vert:ow,sprite_frag:lw},We={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new St}},envmap:{envMap:{value:null},envMapRotation:{value:new St},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new St}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new St}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new St},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new St},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new St},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new St}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new St}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new St}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0},uvTransform:{value:new St}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}}},Fa={basic:{uniforms:ci([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:At.meshbasic_vert,fragmentShader:At.meshbasic_frag},lambert:{uniforms:ci([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new Bt(0)},envMapIntensity:{value:1}}]),vertexShader:At.meshlambert_vert,fragmentShader:At.meshlambert_frag},phong:{uniforms:ci([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:At.meshphong_vert,fragmentShader:At.meshphong_frag},standard:{uniforms:ci([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag},toon:{uniforms:ci([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new Bt(0)}}]),vertexShader:At.meshtoon_vert,fragmentShader:At.meshtoon_frag},matcap:{uniforms:ci([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:At.meshmatcap_vert,fragmentShader:At.meshmatcap_frag},points:{uniforms:ci([We.points,We.fog]),vertexShader:At.points_vert,fragmentShader:At.points_frag},dashed:{uniforms:ci([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:At.linedashed_vert,fragmentShader:At.linedashed_frag},depth:{uniforms:ci([We.common,We.displacementmap]),vertexShader:At.depth_vert,fragmentShader:At.depth_frag},normal:{uniforms:ci([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:At.meshnormal_vert,fragmentShader:At.meshnormal_frag},sprite:{uniforms:ci([We.sprite,We.fog]),vertexShader:At.sprite_vert,fragmentShader:At.sprite_frag},background:{uniforms:{uvTransform:{value:new St},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:At.background_vert,fragmentShader:At.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new St}},vertexShader:At.backgroundCube_vert,fragmentShader:At.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:At.cube_vert,fragmentShader:At.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:At.equirect_vert,fragmentShader:At.equirect_frag},distance:{uniforms:ci([We.common,We.displacementmap,{referencePosition:{value:new pe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:At.distance_vert,fragmentShader:At.distance_frag},shadow:{uniforms:ci([We.lights,We.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:At.shadow_vert,fragmentShader:At.shadow_frag}};Fa.physical={uniforms:ci([Fa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new St},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new St},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new St},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new St},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new St},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new St},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new St},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new St},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new St},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new St},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new St},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new St},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new St}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag};const fd={r:0,b:0,g:0},uw=new Sn,RE=new St;RE.set(-1,0,0,0,1,0,0,0,1);function cw(o,e,n,a,s,u){const c=new Bt(0);let d=s===!0?0:1,p,m,g=null,_=0,v=null;function x(A){let U=A.isScene===!0?A.background:null;if(U&&U.isTexture){const C=A.backgroundBlurriness>0;U=e.get(U,C)}return U}function E(A){let U=!1;const C=x(A);C===null?S(c,d):C&&C.isColor&&(S(C,1),U=!0);const P=o.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,u):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,u),(o.autoClear||U)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function M(A,U){const C=x(U);C&&C.isCubeTexture?(m===void 0&&(m=new Er(new _c(1,1,1),new Tr({name:"BackgroundCubeMaterial",uniforms:Dl(Fa.backgroundCube.uniforms),vertexShader:Fa.backgroundCube.vertexShader,fragmentShader:Fa.backgroundCube.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(P,F,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(m)),m.material.uniforms.envMap.value=C,m.material.uniforms.backgroundBlurriness.value=U.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(uw.makeRotationFromEuler(U.backgroundRotation)).transpose(),C.isRenderTargetTexture===!1&&m.material.uniforms.backgroundRotation.value.premultiply(RE),m.material.toneMapped=Ft.getTransfer(C.colorSpace)!==tn,(g!==C||_!==C.version||v!==o.toneMapping)&&(m.material.needsUpdate=!0,g=C,_=C.version,v=o.toneMapping),m.layers.enableAll(),A.unshift(m,m.geometry,m.material,0,0,null)):C&&C.isTexture&&(p===void 0&&(p=new Er(new zl(2,2),new Tr({name:"BackgroundMaterial",uniforms:Dl(Fa.background.uniforms),vertexShader:Fa.background.vertexShader,fragmentShader:Fa.background.fragmentShader,side:ro,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(p)),p.material.uniforms.t2D.value=C,p.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,p.material.toneMapped=Ft.getTransfer(C.colorSpace)!==tn,C.matrixAutoUpdate===!0&&C.updateMatrix(),p.material.uniforms.uvTransform.value.copy(C.matrix),(g!==C||_!==C.version||v!==o.toneMapping)&&(p.material.needsUpdate=!0,g=C,_=C.version,v=o.toneMapping),p.layers.enableAll(),A.unshift(p,p.geometry,p.material,0,0,null))}function S(A,U){A.getRGB(fd,EE(o)),n.buffers.color.setClear(fd.r,fd.g,fd.b,U,u)}function T(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return c},setClearColor:function(A,U=1){c.set(A),d=U,S(c,d)},getClearAlpha:function(){return d},setClearAlpha:function(A){d=A,S(c,d)},render:E,addToRenderList:M,dispose:T}}function fw(o,e){const n=o.getParameter(o.MAX_VERTEX_ATTRIBS),a={},s=v(null);let u=s,c=!1;function d(q,Q,ae,G,$){let V=!1;const k=_(q,G,ae,Q);u!==k&&(u=k,m(u.object)),V=x(q,G,ae,$),V&&E(q,G,ae,$),$!==null&&e.update($,o.ELEMENT_ARRAY_BUFFER),(V||c)&&(c=!1,C(q,Q,ae,G),$!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function p(){return o.createVertexArray()}function m(q){return o.bindVertexArray(q)}function g(q){return o.deleteVertexArray(q)}function _(q,Q,ae,G){const $=G.wireframe===!0;let V=a[Q.id];V===void 0&&(V={},a[Q.id]=V);const k=q.isInstancedMesh===!0?q.id:0;let se=V[k];se===void 0&&(se={},V[k]=se);let ne=se[ae.id];ne===void 0&&(ne={},se[ae.id]=ne);let ue=ne[$];return ue===void 0&&(ue=v(p()),ne[$]=ue),ue}function v(q){const Q=[],ae=[],G=[];for(let $=0;$<n;$++)Q[$]=0,ae[$]=0,G[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Q,enabledAttributes:ae,attributeDivisors:G,object:q,attributes:{},index:null}}function x(q,Q,ae,G){const $=u.attributes,V=Q.attributes;let k=0;const se=ae.getAttributes();for(const ne in se)if(se[ne].location>=0){const ye=$[ne];let He=V[ne];if(He===void 0&&(ne==="instanceMatrix"&&q.instanceMatrix&&(He=q.instanceMatrix),ne==="instanceColor"&&q.instanceColor&&(He=q.instanceColor)),ye===void 0||ye.attribute!==He||He&&ye.data!==He.data)return!0;k++}return u.attributesNum!==k||u.index!==G}function E(q,Q,ae,G){const $={},V=Q.attributes;let k=0;const se=ae.getAttributes();for(const ne in se)if(se[ne].location>=0){let ye=V[ne];ye===void 0&&(ne==="instanceMatrix"&&q.instanceMatrix&&(ye=q.instanceMatrix),ne==="instanceColor"&&q.instanceColor&&(ye=q.instanceColor));const He={};He.attribute=ye,ye&&ye.data&&(He.data=ye.data),$[ne]=He,k++}u.attributes=$,u.attributesNum=k,u.index=G}function M(){const q=u.newAttributes;for(let Q=0,ae=q.length;Q<ae;Q++)q[Q]=0}function S(q){T(q,0)}function T(q,Q){const ae=u.newAttributes,G=u.enabledAttributes,$=u.attributeDivisors;ae[q]=1,G[q]===0&&(o.enableVertexAttribArray(q),G[q]=1),$[q]!==Q&&(o.vertexAttribDivisor(q,Q),$[q]=Q)}function A(){const q=u.newAttributes,Q=u.enabledAttributes;for(let ae=0,G=Q.length;ae<G;ae++)Q[ae]!==q[ae]&&(o.disableVertexAttribArray(ae),Q[ae]=0)}function U(q,Q,ae,G,$,V,k){k===!0?o.vertexAttribIPointer(q,Q,ae,$,V):o.vertexAttribPointer(q,Q,ae,G,$,V)}function C(q,Q,ae,G){M();const $=G.attributes,V=ae.getAttributes(),k=Q.defaultAttributeValues;for(const se in V){const ne=V[se];if(ne.location>=0){let ue=$[se];if(ue===void 0&&(se==="instanceMatrix"&&q.instanceMatrix&&(ue=q.instanceMatrix),se==="instanceColor"&&q.instanceColor&&(ue=q.instanceColor)),ue!==void 0){const ye=ue.normalized,He=ue.itemSize,et=e.get(ue);if(et===void 0)continue;const L=et.buffer,J=et.type,Me=et.bytesPerElement,Ae=J===o.INT||J===o.UNSIGNED_INT||ue.gpuType===Tg;if(ue.isInterleavedBufferAttribute){const Se=ue.data,De=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,Ze=ue.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let Re=0;Re<ne.locationSize;Re++)T(ne.location+Re,Se.meshPerAttribute);q.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let Re=0;Re<ne.locationSize;Re++)S(ne.location+Re);o.bindBuffer(o.ARRAY_BUFFER,L);for(let Re=0;Re<ne.locationSize;Re++)U(ne.location+Re,He/ne.locationSize,J,ye,De*Me,(Ze+He/ne.locationSize*Re)*Me,Ae)}else{if(ue.isInstancedBufferAttribute){for(let Se=0;Se<ne.locationSize;Se++)T(ne.location+Se,ue.meshPerAttribute);q.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Se=0;Se<ne.locationSize;Se++)S(ne.location+Se);o.bindBuffer(o.ARRAY_BUFFER,L);for(let Se=0;Se<ne.locationSize;Se++)U(ne.location+Se,He/ne.locationSize,J,ye,He*Me,He/ne.locationSize*Se*Me,Ae)}}else if(k!==void 0){const ye=k[se];if(ye!==void 0)switch(ye.length){case 2:o.vertexAttrib2fv(ne.location,ye);break;case 3:o.vertexAttrib3fv(ne.location,ye);break;case 4:o.vertexAttrib4fv(ne.location,ye);break;default:o.vertexAttrib1fv(ne.location,ye)}}}}A()}function P(){z();for(const q in a){const Q=a[q];for(const ae in Q){const G=Q[ae];for(const $ in G){const V=G[$];for(const k in V)g(V[k].object),delete V[k];delete G[$]}}delete a[q]}}function F(q){if(a[q.id]===void 0)return;const Q=a[q.id];for(const ae in Q){const G=Q[ae];for(const $ in G){const V=G[$];for(const k in V)g(V[k].object),delete V[k];delete G[$]}}delete a[q.id]}function b(q){for(const Q in a){const ae=a[Q];for(const G in ae){const $=ae[G];if($[q.id]===void 0)continue;const V=$[q.id];for(const k in V)g(V[k].object),delete V[k];delete $[q.id]}}}function w(q){for(const Q in a){const ae=a[Q],G=q.isInstancedMesh===!0?q.id:0,$=ae[G];if($!==void 0){for(const V in $){const k=$[V];for(const se in k)g(k[se].object),delete k[se];delete $[V]}delete ae[G],Object.keys(ae).length===0&&delete a[Q]}}}function z(){B(),c=!0,u!==s&&(u=s,m(u.object))}function B(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:d,reset:z,resetDefaultState:B,dispose:P,releaseStatesOfGeometry:F,releaseStatesOfObject:w,releaseStatesOfProgram:b,initAttributes:M,enableAttribute:S,disableUnusedAttributes:A}}function dw(o,e,n){let a;function s(p){a=p}function u(p,m){o.drawArrays(a,p,m),n.update(m,a,1)}function c(p,m,g){g!==0&&(o.drawArraysInstanced(a,p,m,g),n.update(m,a,g))}function d(p,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,p,0,m,0,g);let v=0;for(let x=0;x<g;x++)v+=m[x];n.update(v,a,1)}this.setMode=s,this.render=u,this.renderInstances=c,this.renderMultiDraw=d}function hw(o,e,n,a){let s;function u(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const b=e.get("EXT_texture_filter_anisotropic");s=o.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function c(b){return!(b!==Ga&&a.convert(b)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(b){const w=b===qa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==ra&&b!==Ha&&!w&&a.convert(b)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function p(b){if(b==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=n.precision!==void 0?n.precision:"highp";const g=p(m);g!==m&&(ht("WebGLRenderer:",m,"not supported, using",g,"instead."),m=g);const _=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),v=n.logarithmicDepthBuffer===!0&&_===!1;n.reversedDepthBuffer===!0&&_===!1&&ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&_===!0&&ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const x=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),T=o.getParameter(o.MAX_VERTEX_ATTRIBS),A=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),U=o.getParameter(o.MAX_VARYING_VECTORS),C=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),P=o.getParameter(o.MAX_SAMPLES),F=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:p,textureFormatReadable:c,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:v,reversedDepthBuffer:_,maxTextures:x,maxVertexTextures:E,maxTextureSize:M,maxCubemapSize:S,maxAttributes:T,maxVertexUniforms:A,maxVaryings:U,maxFragmentUniforms:C,maxSamples:P,samples:F}}function pw(o){const e=this;let n=null,a=0,s=!1,u=!1;const c=new us,d=new St,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(_,v){const x=_.length!==0||v||a!==0||s;return s=v,a=_.length,x},this.beginShadows=function(){u=!0,g(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(_,v){n=g(_,v,0)},this.setState=function(_,v,x){const E=_.clippingPlanes,M=_.clipIntersection,S=_.clipShadows,T=o.get(_);if(!s||E===null||E.length===0||u&&!S)u?g(null):m();else{const A=u?0:a,U=A*4;let C=T.clippingState||null;p.value=C,C=g(E,v,U,x);for(let P=0;P!==U;++P)C[P]=n[P];T.clippingState=C,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=A}};function m(){p.value!==n&&(p.value=n,p.needsUpdate=a>0),e.numPlanes=a,e.numIntersection=0}function g(_,v,x,E){const M=_!==null?_.length:0;let S=null;if(M!==0){if(S=p.value,E!==!0||S===null){const T=x+M*4,A=v.matrixWorldInverse;d.getNormalMatrix(A),(S===null||S.length<T)&&(S=new Float32Array(T));for(let U=0,C=x;U!==M;++U,C+=4)c.copy(_[U]).applyMatrix4(A,d),c.normal.toArray(S,C),S[C+3]=c.constant}p.value=S,p.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,S}}class Fg extends ka{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const a={width:e,height:e,depth:1},s=[a,a,a,a,a,a];this.texture=new SE(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const a={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _c(5,5,5),u=new Tr({name:"CubemapFromEquirect",uniforms:Dl(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:Si,blending:yl});u.uniforms.tEquirect.value=n;const c=new Er(s,u),d=n.minFilter;return n.minFilter===cs&&(n.minFilter=xi),new tg(1,10,this).update(e,c),n.minFilter=d,c.geometry.dispose(),c.material.dispose(),this}clear(e,n=!0,a=!0,s=!0){const u=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(n,a,s);e.setRenderTarget(u)}}const Ky=256,mw=3,gw=20,CE=256,wE=16,_w=3,vw=new pe,xw=new Bt;class Ud{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new tg(1,10,null),this._boxMesh=new Er(new _c(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,a=.1,s=100,u={}){const{size:c=256,position:d=vw}=u,p=this._renderer;this._setSize(c);const m=this._allocateTarget(),g=this._getSourceTarget(!0);n>0&&(g.texture.mipmapsAutoUpdate=!1);const _=p.autoClear,v=p.autoClearColor,x=p.autoClearDepth,E=p.autoClearStencil,M=e.background;p.autoClear=!0,p.autoClearColor=!0,p.autoClearDepth=!0,p.autoClearStencil=!0,M===null&&(e.background=p.getClearColor(xw));const S=new tg(a,s,g);return S.position.copy(d),S.update(p,e),p.autoClear=_,p.autoClearColor=v,p.autoClearDepth=x,p.autoClearStencil=E,e.background=M,n>0&&(g.texture.mipmapsAutoUpdate=!0,this._blur(m,n)),this._applyPMREM(m),m}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$y(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jy(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(Ky,HR(e))}_fromTexture(e,n){e.mapping===Cl||e.mapping===$u?this._setSize(e.image.length===0?Ky:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const a=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(a),a}_allocateTarget(){const e=this._cubeSize,n=Qy(e,!1,!1),a=Math.log2(e)-mw;for(let s=0;s<=a;s++)n.texture.mipmaps.push({width:e>>s,height:e>>s});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,a=this._sourceTarget;return(a===null||a.width!==n||e&&a.depthBuffer===!1)&&(a!==null&&a.dispose(),this._sourceTarget=Qy(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,a){const s=this._boxMesh,u=this._cubeCamera;s.material=a,u.renderTarget=e,u.activeMipmapLevel=n;const c=e.width>>n;e.viewport.set(0,0,c,c),u.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===Cl||e.mapping===$u?(this._cubemapMaterial===null&&(this._cubemapMaterial=$y()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jy()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Sw(),this._integrationMaterial=yw());const n=this._cubeSize,a=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const u=this._integrationMaterial.uniforms;u.envMap.value=this._sourceTarget.texture,u.sourceLod.value=Math.log2(n/wE);for(let c=0;c<=a;c++){const d=Ud.lodToRoughness(c,a);if(c>a-_w)u.roughness.value=d,this._renderCube(e,c,this._integrationMaterial);else{const p=d>0?Math.log2(n)+.5*Math.log2(6/(CE*Math.pow(d,4)))+.5:0;s.roughness.value=d,s.lodBias.value=p,this._renderCube(e,c,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=Mw());const a=this._blurMaterial,s=a.uniforms,u=this._sourceTarget;s.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,s.envMap.value=u.texture,this._renderCube(e,0,a),s.envMap.value=e.texture,this._renderCube(u,0,a)}}function Qy(o,e,n){return new Fg(o,{minFilter:cs,generateMipmaps:e,type:qa,colorSpace:wd,depthBuffer:n})}function vc(o,e,n){return new Tr({name:o,uniforms:e,vertexShader:At.cube_vert,fragmentShader:n,side:Si,blending:yl,depthTest:!1,depthWrite:!1})}function Sw(){return vc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${CE}u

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
	`)}function yw(){return vc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wE}},`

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
	`)}function Mw(){return vc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gw}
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
	`)}function Jy(){return vc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function $y(){return vc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ew(o){let e=new WeakMap,n=new WeakMap,a=null;function s(v,x=!1){return v==null?null:x?c(v):u(v)}function u(v){if(v&&v.isTexture){const x=v.mapping;if(x===Am||x===Rm)if(e.has(v)){const E=e.get(v).texture;return d(E,v.mapping)}else{const E=v.image;if(E&&E.height>0){const M=new Fg(E.height);return M.fromEquirectangularTexture(o,v),e.set(v,M),v.addEventListener("dispose",m),d(M.texture,v.mapping)}else return null}}return v}function c(v){if(v&&v.isTexture&&v.isPMREMTexture!==!0){const x=v.mapping,E=x===Am||x===Rm,M=x===Cl||x===$u;if(E||M){let S=n.get(v);const T=S!==void 0?S.texture.pmremVersion:0;if(v.isRenderTargetTexture&&v.pmremVersion!==T)return a===null&&(a=new Ud(o)),S=E?a.fromEquirectangular(v,S):a.fromCubemap(v,S),S.texture.pmremVersion=v.pmremVersion,n.set(v,S),S.texture;if(S!==void 0)return S.texture;{const A=v.image;return E&&A&&A.height>0||M&&A&&p(A)?(a===null&&(a=new Ud(o)),S=E?a.fromEquirectangular(v):a.fromCubemap(v),S.texture.pmremVersion=v.pmremVersion,n.set(v,S),v.addEventListener("dispose",g),S.texture):null}}}return v}function d(v,x){return x===Am?v.mapping=Cl:x===Rm&&(v.mapping=$u),v}function p(v){let x=0;const E=6;for(let M=0;M<E;M++)v[M]!==void 0&&x++;return x===E}function m(v){const x=v.target;x.removeEventListener("dispose",m);const E=e.get(x);E!==void 0&&(e.delete(x),E.dispose())}function g(v){const x=v.target;x.removeEventListener("dispose",g);const E=n.get(x);E!==void 0&&(n.delete(x),E.dispose())}function _(){e=new WeakMap,n=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:s,dispose:_}}function Tw(o){const e={};function n(a){if(e[a]!==void 0)return e[a];const s=o.getExtension(a);return e[a]=s,s}return{has:function(a){return n(a)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(a){const s=n(a);return s===null&&yd("WebGLRenderer: "+a+" extension not supported."),s}}}function bw(o,e,n,a){const s={},u=new WeakMap,c=new FinalizationRegistry(E=>delete s[E]);function d(E){p(E.target)}function p(E){E.index!==null&&e.remove(E.index);for(const S in E.attributes)e.remove(E.attributes[S]);E.removeEventListener("dispose",d),delete s[E.id],c.unregister(E);const M=u.get(E);M&&(e.remove(M),u.delete(E)),a.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0&&delete E._maxInstanceCount,n.memory.geometries--}function m(E,M){return s[M.id]!==void 0||(M.addEventListener("dispose",d),s[M.id]=new WeakRef(M),c.register(M,M.id,M),n.memory.geometries++),M}function g(E){const M=E.attributes;for(const S in M)e.update(M[S],o.ARRAY_BUFFER)}function _(E){const M=E.index,S=E.attributes.position;let T=0;if(S===void 0)return;const A=M!==null?M.array.length:S.array.length/3-1,U=S.count>=65535?vE:_E,C=new U(Math.ceil(A/3)*6,1),P=C.array;if(M!==null){const b=M.array;T=M.version;for(let w=0,z=0;w<A;w+=3){const B=b[w+0],q=b[w+1],Q=b[w+2];P[z++]=B,P[z++]=q,P[z++]=q,P[z++]=Q,P[z++]=Q,P[z++]=B}}else{T=S.version;for(let b=0,w=0;b<A;b+=3){const z=b+0,B=b+1,q=b+2;P[w++]=z,P[w++]=B,P[w++]=B,P[w++]=q,P[w++]=q,P[w++]=z}}C.version=T;const F=u.get(E);F&&e.remove(F),u.set(E,C)}function v(E){const M=u.get(E);if(M){const S=E.index;S!==null&&M.version<S.version&&_(E)}else _(E);return u.get(E)}function x(){for(const E in s){const M=s[E].deref();M!==void 0&&p(M)}}return{get:m,update:g,getWireframeAttribute:v,dispose:x}}function Aw(o,e,n){let a;function s(_){a=_}let u,c;function d(_){u=_.type,c=_.bytesPerElement}function p(_,v){o.drawElements(a,v,u,_*c),n.update(v,a,1)}function m(_,v,x){x!==0&&(o.drawElementsInstanced(a,v,u,_*c,x),n.update(v,a,x))}function g(_,v,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,v,0,u,_,0,x);let M=0;for(let S=0;S<x;S++)M+=v[S];n.update(M,a,1)}this.setMode=s,this.setIndex=d,this.render=p,this.renderInstances=m,this.renderMultiDraw=g}function Rw(o){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function a(u,c,d){switch(n.calls++,c){case o.TRIANGLES:n.triangles+=d*(u/3);break;case o.LINES:n.lines+=d*(u/2);break;case o.LINE_STRIP:n.lines+=d*(u-1);break;case o.LINE_LOOP:n.lines+=d*u;break;case o.POINTS:n.points+=d*u;break;default:Xt("WebGLInfo: Unknown draw mode:",c);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:a}}function Cw(o,e,n){const a=new WeakMap,s=new Un;function u(c,d,p){const m=c.morphTargetInfluences,g=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,_=g!==void 0?g.length:0;let v=a.get(d);if(v===void 0||v.count!==_){let z=function(){b.dispose(),a.delete(d),d.removeEventListener("dispose",z)};v!==void 0&&v.texture.dispose();const x=d.morphAttributes.position!==void 0,E=d.morphAttributes.normal!==void 0,M=d.morphAttributes.color!==void 0,S=d.morphAttributes.position||[],T=d.morphAttributes.normal||[],A=d.morphAttributes.color||[];let U=0;x===!0&&(U=1),E===!0&&(U=2),M===!0&&(U=3);let C=d.attributes.position.count*U,P=1;C>e.maxTextureSize&&(P=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const F=new Float32Array(C*P*4*_),b=new pE(F,C,P,_);b.type=Ha,b.needsUpdate=!0;const w=U*4;for(let B=0;B<_;B++){const q=S[B],Q=T[B],ae=A[B],G=C*P*4*B;for(let $=0;$<q.count;$++){const V=$*w;x===!0&&(s.fromBufferAttribute(q,$),F[G+V+0]=s.x,F[G+V+1]=s.y,F[G+V+2]=s.z,F[G+V+3]=0),E===!0&&(s.fromBufferAttribute(Q,$),F[G+V+4]=s.x,F[G+V+5]=s.y,F[G+V+6]=s.z,F[G+V+7]=0),M===!0&&(s.fromBufferAttribute(ae,$),F[G+V+8]=s.x,F[G+V+9]=s.y,F[G+V+10]=s.z,F[G+V+11]=ae.itemSize===4?s.w:1)}}v={count:_,texture:b,size:new jt(C,P)},a.set(d,v),d.addEventListener("dispose",z)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",c.morphTexture,n);else{let x=0;for(let M=0;M<m.length;M++)x+=m[M];const E=d.morphTargetsRelative?1:1-x;p.getUniforms().setValue(o,"morphTargetBaseInfluence",E),p.getUniforms().setValue(o,"morphTargetInfluences",m)}p.getUniforms().setValue(o,"morphTargetsTexture",v.texture,n),p.getUniforms().setValue(o,"morphTargetsTextureSize",v.size)}return{update:u}}function ww(o,e,n,a,s){let u=new WeakMap;function c(m){const g=s.render.frame,_=m.geometry,v=e.get(m,_);if(u.get(v)!==g&&(e.update(v),u.set(v,g)),m.isInstancedMesh&&(m.hasEventListener("dispose",p)===!1&&m.addEventListener("dispose",p),u.get(m)!==g&&(n.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&n.update(m.instanceColor,o.ARRAY_BUFFER),u.set(m,g))),m.isSkinnedMesh){const x=m.skeleton;u.get(x)!==g&&(x.update(),u.set(x,g))}return v}function d(){u=new WeakMap}function p(m){const g=m.target;g.removeEventListener("dispose",p),a.releaseStatesOfObject(g),n.remove(g.instanceMatrix),g.instanceColor!==null&&n.remove(g.instanceColor)}return{update:c,dispose:d}}const Nw={[KM]:"LINEAR_TONE_MAPPING",[QM]:"REINHARD_TONE_MAPPING",[JM]:"CINEON_TONE_MAPPING",[Eg]:"ACES_FILMIC_TONE_MAPPING",[eE]:"AGX_TONE_MAPPING",[tE]:"NEUTRAL_TONE_MAPPING",[$M]:"CUSTOM_TONE_MAPPING"};function Dw(o,e,n,a,s,u){const c=new ka(e,n,{type:o,depthBuffer:s,stencilBuffer:u,samples:a?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let d=null,p=null,m=null;const g=new Cr;g.setAttribute("position",new Mr([-1,3,0,-1,-1,0,3,-1,0],3)),g.setAttribute("uv",new Mr([0,2,0,0,2,0],2));const _=new vC({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),v=new Er(g,_),x=new bE(-1,1,1,-1,0,1);let E=null,M=null,S=!1,T,A=null,U=[],C=!1;this.setSize=function(P,F){c.setSize(P,F),d!==null&&d.setSize(P,F),p!==null&&p.setSize(P,F);for(let b=0;b<U.length;b++){const w=U[b];w.setSize&&w.setSize(P,F)}},this.setEffects=function(P){U=P,C=U.length>0&&U[0].isRenderPass===!0;const F=c.width,b=c.height;U.length>0&&d===null&&(d=new ka(F,b,{type:qa,depthBuffer:!1,stencilBuffer:!1}),p=new ka(F,b,{type:qa,depthBuffer:!1,stencilBuffer:!1}));const w=s===!0&&U.some(z=>z.needsDepthTexture===!0);w!==(c.depthTexture!==null)&&(w===!0&&m===null&&(m=new Nl(F,b),u===!0&&(m.format=fs,m.type=wl)),c.dispose(),c.depthTexture=w?m:null,c.resolveDepthBuffer=w,c.storeMultisampledDepthBuffer=w);for(let z=0;z<U.length;z++){const B=U[z];B.setSize&&B.setSize(F,b),w&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(m)}},this.begin=function(P,F){if(S||P.toneMapping===xr&&U.length===0)return!1;if(A=F,F!==null){const b=F.width,w=F.height;(c.width!==b||c.height!==w)&&this.setSize(b,w)}return C===!1&&P.setRenderTarget(c),T=P.toneMapping,P.toneMapping=xr,!0},this.hasRenderPass=function(){return C},this.end=function(P,F){P.toneMapping=T,S=!0;let b=c,w=d;for(let z=0;z<U.length;z++){const B=U[z];B.enabled!==!1&&(B.render(P,w,b,F),B.needsSwap!==!1&&(b=w,w=w===d?p:d))}if(E!==P.outputColorSpace||M!==P.toneMapping){E=P.outputColorSpace,M=P.toneMapping,_.defines={},Ft.getTransfer(E)===tn&&(_.defines.SRGB_TRANSFER="");const z=Nw[M];z&&(_.defines[z]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=b.texture,P.setRenderTarget(A),P.render(v,x),A=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){c.dispose(),d!==null&&d.dispose(),p!==null&&p.dispose(),g.dispose(),_.dispose()}}const NE=new $n,DE=new Nl(1,1),LE=new yE(1),UE=new pE,OE=new jR,PE=new SE,eM=[],tM=[],nM=new Float32Array(16),iM=new Float32Array(9),aM=new Float32Array(4);function Bl(o,e,n){const a=o[0];if(a<=0||a>0)return o;const s=e*n;let u=eM[s];if(u===void 0&&(u=new Float32Array(s),eM[s]=u),e!==0){a.toArray(u,0);for(let c=1,d=0;c!==e;++c)d+=n,o[c].toArray(u,d)}return u}function Fn(o,e){if(o.length!==e.length)return!1;for(let n=0,a=o.length;n<a;n++)if(o[n]!==e[n])return!1;return!0}function zn(o,e){for(let n=0,a=e.length;n<a;n++)o[n]=e[n]}function Xd(o,e){let n=tM[e];n===void 0&&(n=new Int32Array(e),tM[e]=n);for(let a=0;a!==e;++a)n[a]=o.allocateTextureUnit();return n}function Lw(o,e){const n=this.cache;n[0]!==e&&(o.uniform1f(this.addr,e),n[0]=e)}function Uw(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Fn(n,e))return;o.uniform2fv(this.addr,e),zn(n,e)}}function Ow(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Fn(n,e))return;o.uniform3fv(this.addr,e),zn(n,e)}}function Pw(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Fn(n,e))return;o.uniform4fv(this.addr,e),zn(n,e)}}function Iw(o,e){const n=this.cache,a=e.elements;if(a===void 0){if(Fn(n,e))return;o.uniformMatrix2fv(this.addr,!1,e),zn(n,e)}else{if(Fn(n,a))return;aM.set(a),o.uniformMatrix2fv(this.addr,!1,aM),zn(n,a)}}function Fw(o,e){const n=this.cache,a=e.elements;if(a===void 0){if(Fn(n,e))return;o.uniformMatrix3fv(this.addr,!1,e),zn(n,e)}else{if(Fn(n,a))return;iM.set(a),o.uniformMatrix3fv(this.addr,!1,iM),zn(n,a)}}function zw(o,e){const n=this.cache,a=e.elements;if(a===void 0){if(Fn(n,e))return;o.uniformMatrix4fv(this.addr,!1,e),zn(n,e)}else{if(Fn(n,a))return;nM.set(a),o.uniformMatrix4fv(this.addr,!1,nM),zn(n,a)}}function Bw(o,e){const n=this.cache;n[0]!==e&&(o.uniform1i(this.addr,e),n[0]=e)}function Hw(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Fn(n,e))return;o.uniform2iv(this.addr,e),zn(n,e)}}function Gw(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Fn(n,e))return;o.uniform3iv(this.addr,e),zn(n,e)}}function Vw(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Fn(n,e))return;o.uniform4iv(this.addr,e),zn(n,e)}}function kw(o,e){const n=this.cache;n[0]!==e&&(o.uniform1ui(this.addr,e),n[0]=e)}function Xw(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Fn(n,e))return;o.uniform2uiv(this.addr,e),zn(n,e)}}function qw(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Fn(n,e))return;o.uniform3uiv(this.addr,e),zn(n,e)}}function Ww(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Fn(n,e))return;o.uniform4uiv(this.addr,e),zn(n,e)}}function qd(o){return o.version===0&&(o.compareFunction=dE,o.needsUpdate=!0),o}function Yw(o,e,n){const a=this.cache,s=n.allocateTextureUnit();a[0]!==s&&(o.uniform1i(this.addr,s),a[0]=s);let u;this.type===o.SAMPLER_2D_SHADOW?u=qd(DE):u=NE,n.setTexture2D(e||u,s)}function jw(o,e,n){const a=this.cache,s=n.allocateTextureUnit();a[0]!==s&&(o.uniform1i(this.addr,s),a[0]=s),n.setTexture3D(e||OE,s)}function Zw(o,e,n){const a=this.cache,s=n.allocateTextureUnit();a[0]!==s&&(o.uniform1i(this.addr,s),a[0]=s);let u;this.type===o.SAMPLER_CUBE_SHADOW?u=qd(LE):u=PE,n.setTextureCube(e||u,s)}function Kw(o,e,n){const a=this.cache,s=n.allocateTextureUnit();a[0]!==s&&(o.uniform1i(this.addr,s),a[0]=s),n.setTexture2DArray(e||UE,s)}function Qw(o){switch(o){case 5126:return Lw;case 35664:return Uw;case 35665:return Ow;case 35666:return Pw;case 35674:return Iw;case 35675:return Fw;case 35676:return zw;case 5124:case 35670:return Bw;case 35667:case 35671:return Hw;case 35668:case 35672:return Gw;case 35669:case 35673:return Vw;case 5125:return kw;case 36294:return Xw;case 36295:return qw;case 36296:return Ww;case 35678:case 36198:case 36298:case 36306:case 35682:return Yw;case 35679:case 36299:case 36307:return jw;case 35680:case 36300:case 36308:case 36293:return Zw;case 36289:case 36303:case 36311:case 36292:return Kw}}function Jw(o,e){o.uniform1fv(this.addr,e)}function $w(o,e){const n=Bl(e,this.size,2);o.uniform2fv(this.addr,n)}function eN(o,e){const n=Bl(e,this.size,3);o.uniform3fv(this.addr,n)}function tN(o,e){const n=Bl(e,this.size,4);o.uniform4fv(this.addr,n)}function nN(o,e){const n=Bl(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,n)}function iN(o,e){const n=Bl(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,n)}function aN(o,e){const n=Bl(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,n)}function rN(o,e){o.uniform1iv(this.addr,e)}function sN(o,e){o.uniform2iv(this.addr,e)}function oN(o,e){o.uniform3iv(this.addr,e)}function lN(o,e){o.uniform4iv(this.addr,e)}function uN(o,e){o.uniform1uiv(this.addr,e)}function cN(o,e){o.uniform2uiv(this.addr,e)}function fN(o,e){o.uniform3uiv(this.addr,e)}function dN(o,e){o.uniform4uiv(this.addr,e)}function hN(o,e,n){const a=this.cache,s=e.length,u=Xd(n,s);Fn(a,u)||(o.uniform1iv(this.addr,u),zn(a,u));let c;this.type===o.SAMPLER_2D_SHADOW?c=qd(DE):c=NE;for(let d=0;d!==s;++d)n.setTexture2D(e[d]||c,u[d])}function pN(o,e,n){const a=this.cache,s=e.length,u=Xd(n,s);Fn(a,u)||(o.uniform1iv(this.addr,u),zn(a,u));for(let c=0;c!==s;++c)n.setTexture3D(e[c]||OE,u[c])}function mN(o,e,n){const a=this.cache,s=e.length,u=Xd(n,s);Fn(a,u)||(o.uniform1iv(this.addr,u),zn(a,u));let c;this.type===o.SAMPLER_CUBE_SHADOW?c=qd(LE):c=PE;for(let d=0;d!==s;++d)n.setTextureCube(e[d]||c,u[d])}function gN(o,e,n){const a=this.cache,s=e.length,u=Xd(n,s);Fn(a,u)||(o.uniform1iv(this.addr,u),zn(a,u));for(let c=0;c!==s;++c)n.setTexture2DArray(e[c]||UE,u[c])}function _N(o){switch(o){case 5126:return Jw;case 35664:return $w;case 35665:return eN;case 35666:return tN;case 35674:return nN;case 35675:return iN;case 35676:return aN;case 5124:case 35670:return rN;case 35667:case 35671:return sN;case 35668:case 35672:return oN;case 35669:case 35673:return lN;case 5125:return uN;case 36294:return cN;case 36295:return fN;case 36296:return dN;case 35678:case 36198:case 36298:case 36306:case 35682:return hN;case 35679:case 36299:case 36307:return pN;case 35680:case 36300:case 36308:case 36293:return mN;case 36289:case 36303:case 36311:case 36292:return gN}}class vN{constructor(e,n,a){this.id=e,this.addr=a,this.cache=[],this.type=n.type,this.setValue=Qw(n.type)}}class xN{constructor(e,n,a){this.id=e,this.addr=a,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=_N(n.type)}}class SN{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,a){const s=this.seq;for(let u=0,c=s.length;u!==c;++u){const d=s[u];d.setValue(e,n[d.id],a)}}}const $m=/(\w+)(\])?(\[|\.)?/g;function rM(o,e){o.seq.push(e),o.map[e.id]=e}function yN(o,e,n){const a=o.name,s=a.length;for($m.lastIndex=0;;){const u=$m.exec(a),c=$m.lastIndex;let d=u[1];const p=u[2]==="]",m=u[3];if(p&&(d=d|0),m===void 0||m==="["&&c+2===s){rM(n,m===void 0?new vN(d,o,e):new xN(d,o,e));break}else{let _=n.map[d];_===void 0&&(_=new SN(d),rM(n,_)),n=_}}}class Md{constructor(e,n){this.seq=[],this.map={};const a=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let c=0;c<a;++c){const d=e.getActiveUniform(n,c),p=e.getUniformLocation(n,d.name);yN(d,p,this)}const s=[],u=[];for(const c of this.seq)c.type===e.SAMPLER_2D_SHADOW||c.type===e.SAMPLER_CUBE_SHADOW||c.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(c):u.push(c);s.length>0&&(this.seq=s.concat(u))}setValue(e,n,a,s){const u=this.map[n];u!==void 0&&u.setValue(e,a,s)}setOptional(e,n,a){const s=n[a];s!==void 0&&this.setValue(e,a,s)}static upload(e,n,a,s){for(let u=0,c=n.length;u!==c;++u){const d=n[u],p=a[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,s)}}static seqWithValue(e,n){const a=[];for(let s=0,u=e.length;s!==u;++s){const c=e[s];c.id in n&&a.push(c)}return a}}function sM(o,e,n){const a=o.createShader(e);return o.shaderSource(a,n),o.compileShader(a),a}const MN=37297;let EN=0;function TN(o,e){const n=o.split(`
`),a=[],s=Math.max(e-6,0),u=Math.min(e+6,n.length);for(let c=s;c<u;c++){const d=c+1;a.push(`${d===e?">":" "} ${d}: ${n[c]}`)}return a.join(`
`)}const oM=new St;function bN(o){Ft._getMatrix(oM,Ft.workingColorSpace,o);const e=`mat3( ${oM.elements.map(n=>n.toFixed(4))} )`;switch(Ft.getTransfer(o)){case Nd:return[e,"LinearTransferOETF"];case tn:return[e,"sRGBTransferOETF"];default:return ht("WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function lM(o,e,n){const a=o.getShaderParameter(e,o.COMPILE_STATUS),u=(o.getShaderInfoLog(e)||"").trim();if(a&&u==="")return"";const c=/ERROR: 0:(\d+)/.exec(u);if(c){const d=parseInt(c[1]);return n.toUpperCase()+`

`+u+`

`+TN(o.getShaderSource(e),d)}else return u}function AN(o,e){const n=bN(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const RN={[KM]:"Linear",[QM]:"Reinhard",[JM]:"Cineon",[Eg]:"ACESFilmic",[eE]:"AgX",[tE]:"Neutral",[$M]:"Custom"};function CN(o,e){const n=RN[e];return n===void 0?(ht("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const dd=new pe;function wN(){Ft.getLuminanceCoefficients(dd);const o=dd.x.toFixed(4),e=dd.y.toFixed(4),n=dd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function NN(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vu).join(`
`)}function DN(o){const e=[];for(const n in o){const a=o[n];a!==!1&&e.push("#define "+n+" "+a)}return e.join(`
`)}function LN(o,e){const n={},a=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let s=0;s<a;s++){const u=o.getActiveAttrib(e,s),c=u.name;let d=1;u.type===o.FLOAT_MAT2&&(d=2),u.type===o.FLOAT_MAT3&&(d=3),u.type===o.FLOAT_MAT4&&(d=4),n[c]={type:u.type,location:o.getAttribLocation(e,c),locationSize:d}}return n}function Vu(o){return o!==""}function uM(o,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function cM(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const UN=/^[ \t]*#include +<([\w\d./]+)>/gm;function ig(o){return o.replace(UN,ON)}function ON(o,e){const n=At[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ig(n)}const PN=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fM(o){return o.replace(PN,IN)}function IN(o,e,n,a){let s="";for(let u=parseInt(e);u<parseInt(n);u++)s+=a.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return s}function dM(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}const FN={[gd]:"SHADOWMAP_TYPE_PCF",[Gu]:"SHADOWMAP_TYPE_VSM"};function zN(o){return FN[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const BN={[$u]:"ENVMAP_MODE_REFRACTION"};function HN(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":BN[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const GN={[ZM]:"ENVMAP_BLENDING_MULTIPLY",[ER]:"ENVMAP_BLENDING_MIX",[TR]:"ENVMAP_BLENDING_ADD"};function VN(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":GN[o.combine]||"ENVMAP_BLENDING_NONE"}function kN(o,e,n,a){const s=o.getContext(),u=n.defines;let c=n.vertexShader,d=n.fragmentShader;const p=zN(n),m=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",g=HN(n),_=VN(n),v=NN(n),x=DN(u),E=s.createProgram();let M,S,T=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(M=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x].filter(Vu).join(`
`),M.length>0&&(M+=`
`),S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x].filter(Vu).join(`
`),S.length>0&&(S+=`
`)):(M=[dM(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+g:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vu).join(`
`),S=[dM(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+m:"",n.envMap?"#define "+g:"",n.envMap?"#define "+_:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==xr?"#define TONE_MAPPING":"",n.toneMapping!==xr?At.tonemapping_pars_fragment:"",n.toneMapping!==xr?CN("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",At.colorspace_pars_fragment,AN("linearToOutputTexel",n.outputColorSpace),wN(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Vu).join(`
`)),c=ig(c),c=uM(c,n),c=cM(c,n),d=ig(d),d=uM(d,n),d=cM(d,n),c=fM(c),d=fM(d),n.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,M=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,S=["#define varying in",n.glslVersion===Ey?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Ey?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const A=T+M+c,U=T+S+d,C=sM(s,s.VERTEX_SHADER,A),P=sM(s,s.FRAGMENT_SHADER,U);s.attachShader(E,C),s.attachShader(E,P),n.index0AttributeName!==void 0?s.bindAttribLocation(E,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(E,0,"position"),s.linkProgram(E);function F(B){if(o.debug.checkShaderErrors){const q=s.getProgramInfoLog(E)||"",Q=s.getShaderInfoLog(C)||"",ae=s.getShaderInfoLog(P)||"",G=q.trim(),$=Q.trim(),V=ae.trim();let k=!0,se=!0;if(s.getProgramParameter(E,s.LINK_STATUS)===!1)if(k=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(s,E,C,P);else{const ne=lM(s,C,"vertex"),ue=lM(s,P,"fragment");Xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(E,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+G+`
`+ne+`
`+ue)}else G!==""?ht("WebGLProgram: Program Info Log:",G):($===""||V==="")&&(se=!1);se&&(B.diagnostics={runnable:k,programLog:G,vertexShader:{log:$,prefix:M},fragmentShader:{log:V,prefix:S}})}s.deleteShader(C),s.deleteShader(P),b=new Md(s,E),w=LN(s,E)}let b;this.getUniforms=function(){return b===void 0&&F(this),b};let w;this.getAttributes=function(){return w===void 0&&F(this),w};let z=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(E,MN)),z},this.destroy=function(){a.releaseStatesOfProgram(this),s.deleteProgram(E),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=EN++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=C,this.fragmentShader=P,this}let XN=0;class qN{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,a){const s=this._getShaderCacheForMaterial(e);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const a of n)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let a=n.get(e);return a===void 0&&(a=new Set,n.set(e,a)),a}_getShaderStage(e){const n=this.shaderCache;let a=n.get(e);return a===void 0&&(a=new WN(e),n.set(e,a)),a}}class WN{constructor(e){this.id=XN++,this.code=e,this.usedTimes=0}}function YN(o){return o===so||o===Rd||o===Cd}function jN(o,e,n,a,s,u){const c=new Lg,d=new qN,p=new Set,m=[],g=new Map,_=a.logarithmicDepthBuffer,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return p.add(b),b===0?"uv":`uv${b}`}function E(b,w,z,B,q,Q){const ae=B.fog,G=q.geometry,$=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?B.environment:null,V=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,k=e.get(b.envMap||$,V),se=v[b.type];let ne=a.precision;b.precision!==null&&(ne=a.getMaxPrecision(b.precision),ne!==b.precision&&ht("WebGLProgram.getParameters:",b.precision,"not supported, using",ne,"instead."));const ue=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ye=ue!==void 0?ue.length:0;let He=0;G.morphAttributes.position!==void 0&&(He=1),G.morphAttributes.normal!==void 0&&(He=2),G.morphAttributes.color!==void 0&&(He=3);let et,L,J,Me;if(se){const qe=Fa[se];et=qe.vertexShader,L=qe.fragmentShader}else{et=b.vertexShader,L=b.fragmentShader;const qe=d.getVertexShaderStage(b),qt=d.getFragmentShaderStage(b);d.update(b,qe,qt),J=qe.id,Me=qt.id}const Ae=o.getRenderTarget(),Se=o.state.buffers.depth.getReversed(),De=q.isInstancedMesh===!0,Ze=q.isBatchedMesh===!0,Re=!!b.map,Ve=!!b.matcap,gt=!!k,mt=gt&&k.isPMREMTexture===!0,Kt=!!b.aoMap,Pt=!!b.lightMap,wt=!!b.bumpMap&&b.wireframe===!1,rt=!!b.normalMap,Ne=!!b.displacementMap,Ye=!!b.emissiveMap,ut=!!b.metalnessMap,Et=!!b.roughnessMap,lt=b.anisotropy>0,j=b.clearcoat>0,st=b.diffuseRoughness>0,Tt=b.dispersion>0,bt=b.retroreflectivity>0,Le=b.iridescence>0,Lt=b.sheen>0,it=b.transmission>0,he=lt&&!!b.anisotropyMap,O=j&&!!b.clearcoatMap,R=j&&!!b.clearcoatNormalMap,Z=j&&!!b.clearcoatRoughnessMap,xe=st&&!!b.diffuseRoughnessMap,ge=Le&&!!b.iridescenceMap,Ce=Le&&!!b.iridescenceThicknessMap,Pe=Lt&&!!b.sheenColorMap,de=Lt&&!!b.sheenRoughnessMap,_e=!!b.specularMap,Oe=!!b.specularColorMap,X=!!b.specularIntensityMap,ve=it&&!!b.transmissionMap,me=it&&!!b.thicknessMap,ze=!!b.gradientMap,Ue=!!b.alphaMap,Be=b.alphaTest>0,nt=!!b.alphaHash,ot=!!b.extensions;let we=xr;b.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(we=o.toneMapping);const Ke=mt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,_t={shaderID:se,shaderType:b.type,shaderName:b.name,vertexShader:et,fragmentShader:L,defines:b.defines,customVertexShaderID:J,customFragmentShaderID:Me,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:ne,batching:Ze,batchingColor:Ze&&q._colorsTexture!==null,instancing:De,instancingColor:De&&q.instanceColor!==null,instancingMorph:De&&q.morphTexture!==null,outputColorSpace:Ae===null?o.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:Ft.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Re,matcap:Ve,envMap:gt,envMapMode:gt&&k.mapping,envMapPMREM:mt,envMapMaxLod:mt?Ke.length-1:null,envMapSize:mt?Ke[0].width:null,aoMap:Kt,lightMap:Pt,bumpMap:wt,normalMap:rt,displacementMap:Ne,emissiveMap:Ye,normalMapObjectSpace:rt&&b.normalMapType===RR,normalMapTangentSpace:rt&&b.normalMapType===My,packedNormalMap:rt&&b.normalMapType===My&&YN(b.normalMap.format),metalnessMap:ut,roughnessMap:Et,anisotropy:lt,anisotropyMap:he,clearcoat:j,clearcoatMap:O,clearcoatNormalMap:R,clearcoatRoughnessMap:Z,diffuseRoughness:st,diffuseRoughnessMap:xe,dispersion:Tt,retroreflection:bt,iridescence:Le,iridescenceMap:ge,iridescenceThicknessMap:Ce,sheen:Lt,sheenColorMap:Pe,sheenRoughnessMap:de,specularMap:_e,specularColorMap:Oe,specularIntensityMap:X,transmission:it,transmissionMap:ve,thicknessMap:me,gradientMap:ze,opaque:b.transparent===!1&&b.blending===Yu&&b.alphaToCoverage===!1,alphaMap:Ue,alphaTest:Be,alphaHash:nt,combine:b.combine,mapUv:Re&&x(b.map.channel),aoMapUv:Kt&&x(b.aoMap.channel),lightMapUv:Pt&&x(b.lightMap.channel),bumpMapUv:wt&&x(b.bumpMap.channel),normalMapUv:rt&&x(b.normalMap.channel),displacementMapUv:Ne&&x(b.displacementMap.channel),emissiveMapUv:Ye&&x(b.emissiveMap.channel),metalnessMapUv:ut&&x(b.metalnessMap.channel),roughnessMapUv:Et&&x(b.roughnessMap.channel),anisotropyMapUv:he&&x(b.anisotropyMap.channel),clearcoatMapUv:O&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:R&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&x(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&x(b.diffuseRoughnessMap.channel),iridescenceMapUv:ge&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:de&&x(b.sheenRoughnessMap.channel),specularMapUv:_e&&x(b.specularMap.channel),specularColorMapUv:Oe&&x(b.specularColorMap.channel),specularIntensityMapUv:X&&x(b.specularIntensityMap.channel),transmissionMapUv:ve&&x(b.transmissionMap.channel),thicknessMapUv:me&&x(b.thicknessMap.channel),alphaMapUv:Ue&&x(b.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(rt||lt),vertexNormals:!!G.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!G.attributes.uv&&(Re||Ue),fog:!!ae,useFog:b.fog===!0,fogExp2:!!ae&&ae.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||G.attributes.normal===void 0&&rt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:Se,skinning:q.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:He,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:Q.filter(qe=>qe.texture!==null).length,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:b.dithering,shadowMapEnabled:o.shadowMap.enabled&&z.length>0,shadowMapType:o.shadowMap.type,toneMapping:we,decodeVideoTexture:Re&&b.map.isVideoTexture===!0&&Ft.getTransfer(b.map.colorSpace)===tn,decodeVideoTextureEmissive:Ye&&b.emissiveMap.isVideoTexture===!0&&Ft.getTransfer(b.emissiveMap.colorSpace)===tn,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===gr,flipSided:b.side===Si,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ot&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&b.extensions.multiDraw===!0||Ze)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return _t.vertexUv1s=p.has(1),_t.vertexUv2s=p.has(2),_t.vertexUv3s=p.has(3),p.clear(),_t}function M(b){const w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(const z in b.defines)w.push(z),w.push(b.defines[z]);return b.isRawShaderMaterial===!1&&(S(w,b),T(w,b),w.push(o.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function S(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapPMREM),b.push(w.envMapMaxLod),b.push(w.envMapSize),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.diffuseRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.numSunLights),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numSunLightShadows),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.numLightProbeGrids),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function T(b,w){c.disableAll(),w.instancing&&c.enable(0),w.instancingColor&&c.enable(1),w.instancingMorph&&c.enable(2),w.matcap&&c.enable(3),w.envMap&&c.enable(4),w.normalMapObjectSpace&&c.enable(5),w.normalMapTangentSpace&&c.enable(6),w.clearcoat&&c.enable(7),w.iridescence&&c.enable(8),w.alphaTest&&c.enable(9),w.vertexColors&&c.enable(10),w.vertexAlphas&&c.enable(11),w.vertexUv1s&&c.enable(12),w.vertexUv2s&&c.enable(13),w.vertexUv3s&&c.enable(14),w.vertexTangents&&c.enable(15),w.anisotropy&&c.enable(16),w.alphaHash&&c.enable(17),w.batching&&c.enable(18),w.dispersion&&c.enable(19),w.retroreflection&&c.enable(24),w.diffuseRoughness&&c.enable(25),w.batchingColor&&c.enable(20),w.gradientMap&&c.enable(21),w.packedNormalMap&&c.enable(22),w.vertexNormals&&c.enable(23),b.push(c.mask),c.disableAll(),w.fog&&c.enable(0),w.useFog&&c.enable(1),w.flatShading&&c.enable(2),w.logarithmicDepthBuffer&&c.enable(3),w.reversedDepthBuffer&&c.enable(4),w.skinning&&c.enable(5),w.morphTargets&&c.enable(6),w.morphNormals&&c.enable(7),w.morphColors&&c.enable(8),w.premultipliedAlpha&&c.enable(9),w.shadowMapEnabled&&c.enable(10),w.doubleSided&&c.enable(11),w.flipSided&&c.enable(12),w.useDepthPacking&&c.enable(13),w.dithering&&c.enable(14),w.transmission&&c.enable(15),w.sheen&&c.enable(16),w.opaque&&c.enable(17),w.pointsUvs&&c.enable(18),w.decodeVideoTexture&&c.enable(19),w.decodeVideoTextureEmissive&&c.enable(20),w.alphaToCoverage&&c.enable(21),w.numLightProbeGrids>0&&c.enable(22),w.hasPositionAttribute&&c.enable(23),b.push(c.mask)}function A(b){const w=v[b.type];let z;if(w){const B=Fa[w];z=mC.clone(B.uniforms)}else z=b.uniforms;return z}function U(b,w){let z=g.get(w);return z!==void 0?++z.usedTimes:(z=new kN(o,w,b,s),m.push(z),g.set(w,z)),z}function C(b){if(--b.usedTimes===0){const w=m.indexOf(b);m[w]=m[m.length-1],m.pop(),g.delete(b.cacheKey),b.destroy()}}function P(b){d.remove(b)}function F(){d.dispose()}return{getParameters:E,getProgramCacheKey:M,getUniforms:A,acquireProgram:U,releaseProgram:C,releaseShaderCache:P,programs:m,dispose:F}}function ZN(){let o=new WeakMap;function e(c){return o.has(c)}function n(c){let d=o.get(c);return d===void 0&&(d={},o.set(c,d)),d}function a(c){o.delete(c)}function s(c,d,p){o.get(c)[d]=p}function u(){o=new WeakMap}return{has:e,get:n,remove:a,update:s,dispose:u}}function KN(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.materialVariant!==e.materialVariant?o.materialVariant-e.materialVariant:o.z!==e.z?o.z-e.z:o.id-e.id}function hM(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function pM(){const o=[];let e=0;const n=[],a=[],s=[];function u(){e=0,n.length=0,a.length=0,s.length=0}function c(v){let x=0;return v.isInstancedMesh&&(x+=2),v.isSkinnedMesh&&(x+=1),x}function d(v,x,E,M,S,T){let A=o[e];return A===void 0?(A={id:v.id,object:v,geometry:x,material:E,materialVariant:c(v),groupOrder:M,renderOrder:v.renderOrder,z:S,group:T},o[e]=A):(A.id=v.id,A.object=v,A.geometry=x,A.material=E,A.materialVariant=c(v),A.groupOrder=M,A.renderOrder=v.renderOrder,A.z=S,A.group=T),e++,A}function p(v,x,E,M,S,T,A){A.reversedDepth===!0&&(S=-S);const U=d(v,x,E,M,S,T);E.transmission>0?a.push(U):E.transparent===!0?s.push(U):n.push(U)}function m(v,x,E,M,S,T){const A=d(v,x,E,M,S,T);E.transmission>0?a.unshift(A):E.transparent===!0?s.unshift(A):n.unshift(A)}function g(v,x){n.length>1&&n.sort(v||KN),a.length>1&&a.sort(x||hM),s.length>1&&s.sort(x||hM)}function _(){for(let v=e,x=o.length;v<x;v++){const E=o[v];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:n,transmissive:a,transparent:s,init:u,push:p,unshift:m,finish:_,sort:g}}function QN(){let o=new WeakMap;function e(a,s){const u=o.get(a);let c;return u===void 0?(c=new pM,o.set(a,[c])):s>=u.length?(c=new pM,u.push(c)):c=u[s],c}function n(){o=new WeakMap}return{get:e,dispose:n}}function JN(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new pe,color:new Bt};break;case"SpotLight":n={position:new pe,direction:new pe,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new pe,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new pe,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":n={color:new Bt,position:new pe,halfWidth:new pe,halfHeight:new pe};break}return o[e.id]=n,n}}}function $N(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=n,n}}}let eD=0;function tD(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function nD(o){const e=new JN,n=$N(),a={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)a.probe.push(new pe);const s=new pe,u=new Sn,c=new Sn;function d(m){let g=0,_=0,v=0;for(let Q=0;Q<9;Q++)a.probe[Q].set(0,0,0);let x=0,E=0,M=0,S=0,T=0,A=0,U=0,C=0,P=0,F=0,b=0,w=0,z=0,B=0;m.sort(tD);for(let Q=0,ae=m.length;Q<ae;Q++){const G=m[Q],$=G.color,V=G.intensity,k=G.distance;let se=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===so?se=G.shadow.map.texture:se=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)g+=$.r*V,_+=$.g*V,v+=$.b*V;else if(G.isLightProbe){for(let ne=0;ne<9;ne++)a.probe[ne].addScaledVector(G.sh.coefficients[ne],V);B++}else if(G.isSunLight){const ne=e.get(G);if(ne.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const ue=G.shadow,ye=n.get(G);ye.shadowIntensity=ue.intensity,ye.shadowBias=ue.bias,ye.shadowNormalBias=ue.normalBias,ye.shadowRadius=ue.radius,ye.shadowMapSize.copy(ue.mapSize).multiply(ue.getFrameExtents()),a.sunShadow[E]=ye,a.sunShadowMap[E]=se;const He=ue.getViewportCount();for(let et=0;et<He;et++)a.sunShadowMatrix[M+et]=ue.getMatrix(et),a.sunShadowCascade[M+et]=ue._cascadeData[et];M+=He,E++}a.sun[x]=ne,x++}else if(G.isDirectionalLight){const ne=e.get(G);if(ne.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const ue=G.shadow,ye=n.get(G);ye.shadowIntensity=ue.intensity,ye.shadowBias=ue.bias,ye.shadowNormalBias=ue.normalBias,ye.shadowRadius=ue.radius,ye.shadowMapSize=ue.mapSize,a.directionalShadow[S]=ye,a.directionalShadowMap[S]=se,a.directionalShadowMatrix[S]=G.shadow.matrix,P++}a.directional[S]=ne,S++}else if(G.isSpotLight){const ne=e.get(G);ne.position.setFromMatrixPosition(G.matrixWorld),ne.color.copy($).multiplyScalar(V),ne.distance=k,ne.coneCos=Math.cos(G.angle),ne.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),ne.decay=G.decay,a.spot[A]=ne;const ue=G.shadow;if(G.map&&(a.spotLightMap[w]=G.map,w++,ue.updateMatrices(G),G.castShadow&&z++),a.spotLightMatrix[A]=ue.matrix,G.castShadow){const ye=n.get(G);ye.shadowIntensity=ue.intensity,ye.shadowBias=ue.bias,ye.shadowNormalBias=ue.normalBias,ye.shadowRadius=ue.radius,ye.shadowMapSize=ue.mapSize,a.spotShadow[A]=ye,a.spotShadowMap[A]=se,b++}A++}else if(G.isRectAreaLight){const ne=e.get(G);ne.color.copy($).multiplyScalar(V),ne.halfWidth.set(G.width*.5,0,0),ne.halfHeight.set(0,G.height*.5,0),a.rectArea[U]=ne,U++}else if(G.isPointLight){const ne=e.get(G);if(ne.color.copy(G.color).multiplyScalar(G.intensity),ne.distance=G.distance,ne.decay=G.decay,G.castShadow){const ue=G.shadow,ye=n.get(G);ye.shadowIntensity=ue.intensity,ye.shadowBias=ue.bias,ye.shadowNormalBias=ue.normalBias,ye.shadowRadius=ue.radius,ye.shadowMapSize=ue.mapSize,ye.shadowCameraNear=ue.camera.near,ye.shadowCameraFar=ue.camera.far,a.pointShadow[T]=ye,a.pointShadowMap[T]=se,a.pointShadowMatrix[T]=G.shadow.matrix,F++}a.point[T]=ne,T++}else if(G.isHemisphereLight){const ne=e.get(G);ne.skyColor.copy(G.color).multiplyScalar(V),ne.groundColor.copy(G.groundColor).multiplyScalar(V),a.hemi[C]=ne,C++}}U>0&&(o.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=We.LTC_FLOAT_1,a.rectAreaLTC2=We.LTC_FLOAT_2):(a.rectAreaLTC1=We.LTC_HALF_1,a.rectAreaLTC2=We.LTC_HALF_2)),a.ambient[0]=g,a.ambient[1]=_,a.ambient[2]=v;const q=a.hash;(q.sunLength!==x||q.directionalLength!==S||q.pointLength!==T||q.spotLength!==A||q.rectAreaLength!==U||q.hemiLength!==C||q.numSunShadows!==E||q.numDirectionalShadows!==P||q.numPointShadows!==F||q.numSpotShadows!==b||q.numSpotMaps!==w||q.numLightProbes!==B)&&(a.sun.length=x,a.directional.length=S,a.spot.length=A,a.rectArea.length=U,a.point.length=T,a.hemi.length=C,a.sunShadow.length=E,a.sunShadowMap.length=E,a.sunShadowMatrix.length=M,a.sunShadowCascade.length=M,a.directionalShadow.length=P,a.directionalShadowMap.length=P,a.directionalShadowMatrix.length=P,a.pointShadow.length=F,a.pointShadowMap.length=F,a.pointShadowMatrix.length=F,a.spotShadow.length=b,a.spotShadowMap.length=b,a.spotLightMatrix.length=b+w-z,a.spotLightMap.length=w,a.numSpotLightShadowsWithMaps=z,a.numLightProbes=B,q.sunLength=x,q.directionalLength=S,q.pointLength=T,q.spotLength=A,q.rectAreaLength=U,q.hemiLength=C,q.numSunShadows=E,q.numDirectionalShadows=P,q.numPointShadows=F,q.numSpotShadows=b,q.numSpotMaps=w,q.numLightProbes=B,a.version=eD++)}function p(m,g){let _=0,v=0,x=0,E=0,M=0,S=0;const T=g.matrixWorldInverse;for(let A=0,U=m.length;A<U;A++){const C=m[A];if(C.isSunLight){const P=a.sun[_];P.direction.setFromMatrixPosition(C.matrixWorld),P.direction.transformDirection(T),_++}else if(C.isDirectionalLight){const P=a.directional[v];P.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(T),v++}else if(C.isSpotLight){const P=a.spot[E];P.position.setFromMatrixPosition(C.matrixWorld),P.position.applyMatrix4(T),P.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(T),E++}else if(C.isRectAreaLight){const P=a.rectArea[M];P.position.setFromMatrixPosition(C.matrixWorld),P.position.applyMatrix4(T),c.identity(),u.copy(C.matrixWorld),u.premultiply(T),c.extractRotation(u),P.halfWidth.set(C.width*.5,0,0),P.halfHeight.set(0,C.height*.5,0),P.halfWidth.applyMatrix4(c),P.halfHeight.applyMatrix4(c),M++}else if(C.isPointLight){const P=a.point[x];P.position.setFromMatrixPosition(C.matrixWorld),P.position.applyMatrix4(T),x++}else if(C.isHemisphereLight){const P=a.hemi[S];P.direction.setFromMatrixPosition(C.matrixWorld),P.direction.transformDirection(T),S++}}}return{setup:d,setupView:p,state:a}}function mM(o){const e=new nD(o),n=[],a=[],s=[];function u(_){g.camera=_,n.length=0,a.length=0,s.length=0}function c(_){_.isLightProbeGrid?s.push(_):n.push(_)}function d(_){a.push(_)}function p(){e.setup(n),s.sort((_,v)=>_.priority-v.priority||_.id-v.id)}function m(_){e.setupView(n,_)}const g={lightsArray:n,shadowsArray:a,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:u,state:g,setupLights:p,setupLightsView:m,pushLight:c,pushShadow:d}}function iD(o){let e=new WeakMap;function n(s,u=0){const c=e.get(s);let d;return c===void 0?(d=new mM(o),e.set(s,[d])):u>=c.length?(d=new mM(o),c.push(d)):d=c[u],d}function a(){e=new WeakMap}return{get:n,dispose:a}}const aD=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rD=`uniform sampler2D shadow_pass;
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
}`,sD=[new pe(1,0,0),new pe(-1,0,0),new pe(0,1,0),new pe(0,-1,0),new pe(0,0,1),new pe(0,0,-1)],oD=[new pe(0,-1,0),new pe(0,-1,0),new pe(0,0,1),new pe(0,0,-1),new pe(0,-1,0),new pe(0,-1,0)],gM=new Sn,Bu=new pe,e0=new pe;function lD(o,e,n){let a=new Ld;const s=new jt,u=new jt,c=new Un,d=new xC,p=new SC,m={},g=n.maxTextureSize,_={[ro]:Si,[Si]:ro,[gr]:gr},v=new Tr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:aD,fragmentShader:rD}),x=v.clone();x.defines.HORIZONTAL_PASS=1;const E=new Cr;E.setAttribute("position",new yr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Er(E,v),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gd;let T=this.type;this.render=function(F,b,w){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||F.length===0)return;this.type===aR&&(ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=gd);const z=o.getRenderTarget(),B=o.getActiveCubeFace(),q=o.getActiveMipmapLevel(),Q=o.state;Q.setBlending(yl),Q.buffers.depth.getReversed()===!0?Q.buffers.color.setClear(0,0,0,0):Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);const ae=T!==this.type;ae&&b.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach($=>$.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,$=F.length;G<$;G++){const V=F[G],k=V.shadow;if(k===void 0){ht("WebGLShadowMap:",V,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const se=k.getFrameExtents();s.multiply(se),u.copy(k.mapSize),(s.x>g||s.y>g)&&(s.x>g&&(u.x=Math.floor(g/se.x),s.x=u.x*se.x,k.mapSize.x=u.x),s.y>g&&(u.y=Math.floor(g/se.y),s.y=u.y*se.y,k.mapSize.y=u.y));const ne=o.state.buffers.depth.getReversed();if(k.camera._reversedDepth=ne,k.map===null||ae===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Gu){if(V.isPointLight){ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new ka(s.x,s.y,{format:so,type:qa,minFilter:xi,magFilter:xi,generateMipmaps:!1}),k.map.texture.name=V.name+".shadowMap",k.map.depthTexture=new Nl(s.x,s.y,Ha),k.map.depthTexture.name=V.name+".shadowMapDepth",k.map.depthTexture.format=vs,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Jn,k.map.depthTexture.magFilter=Jn}else V.isPointLight?(k.map=new Fg(s.x),k.map.depthTexture=new yE(s.x,Xa)):(k.map=new ka(s.x,s.y),k.map.depthTexture=new Nl(s.x,s.y,Xa)),k.map.depthTexture.name=V.name+".shadowMap",k.map.depthTexture.format=vs,this.type===gd?(k.map.depthTexture.compareFunction=ne?fE:cE,k.map.depthTexture.minFilter=xi,k.map.depthTexture.magFilter=xi):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Jn,k.map.depthTexture.magFilter=Jn);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);const ue=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();V.isPointLight!==!0&&k.updateMatrices(V,w);const ye=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:w.layers;for(let He=0;He<ue;He++){const et=k.getCamera(He);if(V.isPointLight){const L=k.camera,J=k.matrix,Me=V.distance||L.far;Me!==L.far&&(L.far=Me,L.updateProjectionMatrix()),Bu.setFromMatrixPosition(V.matrixWorld),L.position.copy(Bu),e0.copy(L.position),e0.add(sD[He]),L.up.copy(oD[He]),L.lookAt(e0),L.updateMatrixWorld(),J.makeTranslation(-Bu.x,-Bu.y,-Bu.z),gM.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),k._frustum.setFromProjectionMatrix(gM,L.coordinateSystem,L.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)o.setRenderTarget(k.map,He),o.clear();else{He===0&&(o.setRenderTarget(k.map),o.clear());const L=k.getViewport(He);c.set(u.x*L.x,u.y*L.y,u.x*L.z,u.y*L.w),Q.viewport(c)}a=k.getFrustum(He),C(b,w,et,V,ye,this.type)}k.isPointLightShadow!==!0&&this.type===Gu&&A(k,w),k.needsUpdate=!1}T=this.type,S.needsUpdate=!1,o.setRenderTarget(z,B,q)};function A(F,b){const w=e.update(M);v.defines.VSM_SAMPLES!==F.blurSamples&&(v.defines.VSM_SAMPLES=F.blurSamples,x.defines.VSM_SAMPLES=F.blurSamples,v.needsUpdate=!0,x.needsUpdate=!0),F.mapPass===null?F.mapPass=new ka(s.x,s.y,{format:so,type:qa}):(F.mapPass.width!==F.map.width||F.mapPass.height!==F.map.height)&&F.mapPass.setSize(F.map.width,F.map.height),v.uniforms.shadow_pass.value=F.map.depthTexture,v.uniforms.resolution.value.set(F.map.width,F.map.height),v.uniforms.radius.value=F.radius,o.setRenderTarget(F.mapPass),o.clear(),o.renderBufferDirect(b,null,w,v,M,null),x.uniforms.shadow_pass.value=F.mapPass.texture,x.uniforms.resolution.value.set(F.map.width,F.map.height),x.uniforms.radius.value=F.radius,o.setRenderTarget(F.map),o.clear(),o.renderBufferDirect(b,null,w,x,M,null)}function U(F,b,w,z){let B=null;const q=w.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(q!==void 0)B=q;else if(B=w.isPointLight===!0?p:d,o.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){const Q=B.uuid,ae=b.uuid;let G=m[Q];G===void 0&&(G={},m[Q]=G);let $=G[ae];$===void 0&&($=B.clone(),G[ae]=$,b.addEventListener("dispose",P)),B=$}if(B.visible=b.visible,B.wireframe=b.wireframe,z===Gu?B.side=b.shadowSide!==null?b.shadowSide:b.side:B.side=b.shadowSide!==null?b.shadowSide:_[b.side],B.alphaMap=b.alphaMap,B.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,B.map=b.map,B.clipShadows=b.clipShadows,B.clippingPlanes=b.clippingPlanes,B.clipIntersection=b.clipIntersection,B.displacementMap=b.displacementMap,B.displacementScale=b.displacementScale,B.displacementBias=b.displacementBias,B.wireframeLinewidth=b.wireframeLinewidth,B.linewidth=b.linewidth,w.isPointLight===!0&&B.isMeshDistanceMaterial===!0){const Q=o.properties.get(B);Q.light=w}return B}function C(F,b,w,z,B,q){if(F.visible===!1)return;if(F.layers.test(B)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&q===Gu)&&(!F.frustumCulled||F.intersectsFrustum(a))){F.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,F.matrixWorld);const G=e.update(F),$=F.material;if(Array.isArray($)){const V=G.groups;for(let k=0,se=V.length;k<se;k++){const ne=V[k],ue=$[ne.materialIndex];if(ue&&ue.visible){const ye=U(F,ue,z,q);F.onBeforeShadow(o,F,b,w,G,ye,ne),o.renderBufferDirect(w,null,G,ye,F,ne),F.onAfterShadow(o,F,b,w,G,ye,ne)}}}else if($.visible){const V=U(F,$,z,q);F.onBeforeShadow(o,F,b,w,G,V,null),o.renderBufferDirect(w,null,G,V,F,null),F.onAfterShadow(o,F,b,w,G,V,null)}}const ae=F.children;for(let G=0,$=ae.length;G<$;G++)C(ae[G],b,w,z,B,q)}function P(F){F.target.removeEventListener("dispose",P);for(const w in m){const z=m[w],B=F.target.uuid;B in z&&(z[B].dispose(),delete z[B])}}}function uD(o,e){function n(){let X=!1;const ve=new Un;let me=null;const ze=new Un(0,0,0,0);return{setMask:function(Ue){me!==Ue&&!X&&(o.colorMask(Ue,Ue,Ue,Ue),me=Ue)},setLocked:function(Ue){X=Ue},setClear:function(Ue,Be,nt,ot,we){we===!0&&(Ue*=ot,Be*=ot,nt*=ot),ve.set(Ue,Be,nt,ot),ze.equals(ve)===!1&&(o.clearColor(Ue,Be,nt,ot),ze.copy(ve))},reset:function(){X=!1,me=null,ze.set(-1,0,0,0)}}}function a(){let X=!1,ve=!1,me=null,ze=null,Ue=null;return{setReversed:function(Be){if(ve!==Be){const nt=e.get("EXT_clip_control");Be?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT),ve=Be;const ot=Ue;Ue=null,this.setClear(ot)}},getReversed:function(){return ve},setTest:function(Be){Be?Se(o.DEPTH_TEST):De(o.DEPTH_TEST)},setMask:function(Be){me!==Be&&!X&&(o.depthMask(Be),me=Be)},setFunc:function(Be){if(ve&&(Be=zR[Be]),ze!==Be){switch(Be){case p0:o.depthFunc(o.NEVER);break;case m0:o.depthFunc(o.ALWAYS);break;case g0:o.depthFunc(o.LESS);break;case Ju:o.depthFunc(o.LEQUAL);break;case _0:o.depthFunc(o.EQUAL);break;case v0:o.depthFunc(o.GEQUAL);break;case x0:o.depthFunc(o.GREATER);break;case S0:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}ze=Be}},setLocked:function(Be){X=Be},setClear:function(Be){Ue!==Be&&(Ue=Be,ve&&(Be=1-Be),o.clearDepth(Be))},reset:function(){X=!1,me=null,ze=null,Ue=null,ve=!1}}}function s(){let X=!1,ve=null,me=null,ze=null,Ue=null,Be=null,nt=null,ot=null,we=null;return{setTest:function(Ke){X||(Ke?Se(o.STENCIL_TEST):De(o.STENCIL_TEST))},setMask:function(Ke){ve!==Ke&&!X&&(o.stencilMask(Ke),ve=Ke)},setFunc:function(Ke,_t,qe){(me!==Ke||ze!==_t||Ue!==qe)&&(o.stencilFunc(Ke,_t,qe),me=Ke,ze=_t,Ue=qe)},setOp:function(Ke,_t,qe){(Be!==Ke||nt!==_t||ot!==qe)&&(o.stencilOp(Ke,_t,qe),Be=Ke,nt=_t,ot=qe)},setLocked:function(Ke){X=Ke},setClear:function(Ke){we!==Ke&&(o.clearStencil(Ke),we=Ke)},reset:function(){X=!1,ve=null,me=null,ze=null,Ue=null,Be=null,nt=null,ot=null,we=null}}}const u=new n,c=new a,d=new s;let p={};const m=new WeakMap;let g={},_={},v={},x=new WeakMap,E=[],M=null,S=!1,T=null,A=null,U=null,C=null,P=null,F=null,b=null,w=new Bt(0,0,0),z=0,B=!1,q=null,Q=null,ae=null,G=null,$=null;const V=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,se=0;const ne=o.getParameter(o.VERSION);ne.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(ne)[1]),k=se>=1):ne.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),k=se>=2);let ue=null,ye={};const He=o.getParameter(o.SCISSOR_BOX),et=o.getParameter(o.VIEWPORT),L=new Un().fromArray(He),J=new Un().fromArray(et);function Me(X,ve,me,ze){const Ue=new Uint8Array(4),Be=o.createTexture();o.bindTexture(X,Be),o.texParameteri(X,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(X,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let nt=0;nt<me;nt++)X===o.TEXTURE_3D||X===o.TEXTURE_2D_ARRAY?o.texImage3D(ve,0,o.RGBA,1,1,ze,0,o.RGBA,o.UNSIGNED_BYTE,Ue):o.texImage2D(ve+nt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ue);return Be}const Ae={};Ae[o.TEXTURE_2D]=Me(o.TEXTURE_2D,o.TEXTURE_2D,1),Ae[o.TEXTURE_CUBE_MAP]=Me(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[o.TEXTURE_2D_ARRAY]=Me(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Ae[o.TEXTURE_3D]=Me(o.TEXTURE_3D,o.TEXTURE_3D,1,1),u.setClear(0,0,0,1),c.setClear(1),d.setClear(0),Se(o.DEPTH_TEST),c.setFunc(Ju),wt(!1),rt(xy),Se(o.CULL_FACE),Kt(yl);function Se(X){g[X]!==!0&&(o.enable(X),g[X]=!0)}function De(X){g[X]!==!1&&(o.disable(X),g[X]=!1)}function Ze(X,ve){return v[X]!==ve?(o.bindFramebuffer(X,ve),v[X]=ve,X===o.DRAW_FRAMEBUFFER&&(v[o.FRAMEBUFFER]=ve),X===o.FRAMEBUFFER&&(v[o.DRAW_FRAMEBUFFER]=ve),!0):!1}function Re(X,ve){let me=E,ze=!1;if(X){me=x.get(ve),me===void 0&&(me=[],x.set(ve,me));const Ue=X.textures;if(me.length!==Ue.length||me[0]!==o.COLOR_ATTACHMENT0){for(let Be=0,nt=Ue.length;Be<nt;Be++)me[Be]=o.COLOR_ATTACHMENT0+Be;me.length=Ue.length,ze=!0}}else me[0]!==o.BACK&&(me[0]=o.BACK,ze=!0);ze&&o.drawBuffers(me)}function Ve(X){return M!==X?(o.useProgram(X),M=X,!0):!1}const gt={[gl]:o.FUNC_ADD,[sR]:o.FUNC_SUBTRACT,[oR]:o.FUNC_REVERSE_SUBTRACT};gt[lR]=o.MIN,gt[uR]=o.MAX;const mt={[cR]:o.ZERO,[fR]:o.ONE,[dR]:o.SRC_COLOR,[YM]:o.SRC_ALPHA,[vR]:o.SRC_ALPHA_SATURATE,[gR]:o.DST_COLOR,[pR]:o.DST_ALPHA,[hR]:o.ONE_MINUS_SRC_COLOR,[jM]:o.ONE_MINUS_SRC_ALPHA,[_R]:o.ONE_MINUS_DST_COLOR,[mR]:o.ONE_MINUS_DST_ALPHA,[xR]:o.CONSTANT_COLOR,[SR]:o.ONE_MINUS_CONSTANT_COLOR,[yR]:o.CONSTANT_ALPHA,[MR]:o.ONE_MINUS_CONSTANT_ALPHA};function Kt(X,ve,me,ze,Ue,Be,nt,ot,we,Ke){if(X===yl){S===!0&&(De(o.BLEND),S=!1);return}if(S===!1&&(Se(o.BLEND),S=!0),X!==rR){if(X!==T||Ke!==B){if((A!==gl||P!==gl)&&(o.blendEquation(o.FUNC_ADD),A=gl,P=gl),Ke)switch(X){case Yu:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case h0:o.blendFunc(o.ONE,o.ONE);break;case Sy:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case yy:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:Xt("WebGLState: Invalid blending: ",X);break}else switch(X){case Yu:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case h0:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case Sy:Xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yy:Xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xt("WebGLState: Invalid blending: ",X);break}U=null,C=null,F=null,b=null,w.set(0,0,0),z=0,T=X,B=Ke}return}Ue=Ue||ve,Be=Be||me,nt=nt||ze,(ve!==A||Ue!==P)&&(o.blendEquationSeparate(gt[ve],gt[Ue]),A=ve,P=Ue),(me!==U||ze!==C||Be!==F||nt!==b)&&(o.blendFuncSeparate(mt[me],mt[ze],mt[Be],mt[nt]),U=me,C=ze,F=Be,b=nt),(ot.equals(w)===!1||we!==z)&&(o.blendColor(ot.r,ot.g,ot.b,we),w.copy(ot),z=we),T=X,B=!1}function Pt(X,ve){X.side===gr?De(o.CULL_FACE):Se(o.CULL_FACE);let me=X.side===Si;ve&&(me=!me),wt(me),X.blending===Yu&&X.transparent===!1?Kt(yl):Kt(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),c.setFunc(X.depthFunc),c.setTest(X.depthTest),c.setMask(X.depthWrite),u.setMask(X.colorWrite);const ze=X.stencilWrite;d.setTest(ze),ze&&(d.setMask(X.stencilWriteMask),d.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),d.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Ye(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?Se(o.SAMPLE_ALPHA_TO_COVERAGE):De(o.SAMPLE_ALPHA_TO_COVERAGE)}function wt(X){q!==X&&(X?o.frontFace(o.CW):o.frontFace(o.CCW),q=X)}function rt(X){X!==nR?(Se(o.CULL_FACE),X!==Q&&(X===xy?o.cullFace(o.BACK):X===iR?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):De(o.CULL_FACE),Q=X}function Ne(X){X!==ae&&(k&&o.lineWidth(X),ae=X)}function Ye(X,ve,me){X?(Se(o.POLYGON_OFFSET_FILL),(G!==ve||$!==me)&&(G=ve,$=me,c.getReversed()&&(ve=-ve,me=-me),o.polygonOffset(ve,me))):De(o.POLYGON_OFFSET_FILL)}function ut(X){X?Se(o.SCISSOR_TEST):De(o.SCISSOR_TEST)}function Et(X){X===void 0&&(X=o.TEXTURE0+V-1),ue!==X&&(o.activeTexture(X),ue=X)}function lt(X,ve,me){me===void 0&&(ue===null?me=o.TEXTURE0+V-1:me=ue);let ze=ye[me];ze===void 0&&(ze={type:void 0,texture:void 0},ye[me]=ze),(ze.type!==X||ze.texture!==ve)&&(ue!==me&&(o.activeTexture(me),ue=me),o.bindTexture(X,ve||Ae[X]),ze.type=X,ze.texture=ve)}function j(){const X=ye[ue];X!==void 0&&X.type!==void 0&&(o.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function st(){try{o.compressedTexImage2D(...arguments)}catch(X){Xt("WebGLState:",X)}}function Tt(){try{o.compressedTexImage3D(...arguments)}catch(X){Xt("WebGLState:",X)}}function bt(){try{o.texSubImage2D(...arguments)}catch(X){Xt("WebGLState:",X)}}function Le(){try{o.texSubImage3D(...arguments)}catch(X){Xt("WebGLState:",X)}}function Lt(){try{o.compressedTexSubImage2D(...arguments)}catch(X){Xt("WebGLState:",X)}}function it(){try{o.compressedTexSubImage3D(...arguments)}catch(X){Xt("WebGLState:",X)}}function he(){try{o.texStorage2D(...arguments)}catch(X){Xt("WebGLState:",X)}}function O(){try{o.texStorage3D(...arguments)}catch(X){Xt("WebGLState:",X)}}function R(){try{o.texImage2D(...arguments)}catch(X){Xt("WebGLState:",X)}}function Z(){try{o.texImage3D(...arguments)}catch(X){Xt("WebGLState:",X)}}function xe(X){return _[X]!==void 0?_[X]:o.getParameter(X)}function ge(X,ve){_[X]!==ve&&(o.pixelStorei(X,ve),_[X]=ve)}function Ce(X){L.equals(X)===!1&&(o.scissor(X.x,X.y,X.z,X.w),L.copy(X))}function Pe(X){J.equals(X)===!1&&(o.viewport(X.x,X.y,X.z,X.w),J.copy(X))}function de(X,ve){let me=m.get(ve);me===void 0&&(me=new WeakMap,m.set(ve,me));let ze=me.get(X);ze===void 0&&(ze=o.getUniformBlockIndex(ve,X.name),o.uniformBlockBinding(ve,ze,ze),me.set(X,ze))}function _e(X,ve,me){const Ue=m.get(ve).get(X);p[Ue]!==me&&(o.bindBufferBase(o.UNIFORM_BUFFER,Ue,me),p[Ue]=me)}function Oe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),c.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),g={},_={},ue=null,ye={},v={},p={},x=new WeakMap,E=[],M=null,S=!1,T=null,A=null,U=null,C=null,P=null,F=null,b=null,w=new Bt(0,0,0),z=0,B=!1,q=null,Q=null,ae=null,G=null,$=null,L.set(0,0,o.canvas.width,o.canvas.height),J.set(0,0,o.canvas.width,o.canvas.height),u.reset(),c.reset(),d.reset()}return{buffers:{color:u,depth:c,stencil:d},enable:Se,disable:De,bindFramebuffer:Ze,drawBuffers:Re,useProgram:Ve,setBlending:Kt,setMaterial:Pt,setFlipSided:wt,setCullFace:rt,setLineWidth:Ne,setPolygonOffset:Ye,setScissorTest:ut,activeTexture:Et,bindTexture:lt,unbindTexture:j,compressedTexImage2D:st,compressedTexImage3D:Tt,texImage2D:R,texImage3D:Z,pixelStorei:ge,getParameter:xe,updateUBOMapping:de,uniformBlockBinding:_e,texStorage2D:he,texStorage3D:O,texSubImage2D:bt,texSubImage3D:Le,compressedTexSubImage2D:Lt,compressedTexSubImage3D:it,scissor:Ce,viewport:Pe,reset:Oe}}function cD(o,e,n,a,s,u,c){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new jt,g=new WeakMap,_=new Set;let v;const x=new WeakMap,E=new Set,M=new FinalizationRegistry(O=>E.delete(O));let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(O,R){return S?new OffscreenCanvas(O,R):tc("canvas")}function A(O,R,Z){let xe=1;const ge=he(O);if((ge.width>Z||ge.height>Z)&&(xe=Z/Math.max(ge.width,ge.height)),xe<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const Ce=Math.floor(xe*ge.width),Pe=Math.floor(xe*ge.height);v===void 0&&(v=T(Ce,Pe));const de=R?T(Ce,Pe):v;return de.width=Ce,de.height=Pe,de.getContext("2d").drawImage(O,0,0,Ce,Pe),ht("WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+Ce+"x"+Pe+")."),de}else return"data"in O&&ht("WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),O;return O}function U(O){return O.generateMipmaps}function C(O){o.generateMipmap(O)}function P(O){return O.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?o.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function F(O,R,Z,xe,ge,Ce=!1){if(O!==null){if(o[O]!==void 0)return o[O];ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let Pe;xe&&(Pe=e.get("EXT_texture_norm16"),Pe||ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let de=R;if(R===o.RED&&(Z===o.FLOAT&&(de=o.R32F),Z===o.HALF_FLOAT&&(de=o.R16F),Z===o.UNSIGNED_BYTE&&(de=o.R8),Z===o.UNSIGNED_SHORT&&Pe&&(de=Pe.R16_EXT),Z===o.SHORT&&Pe&&(de=Pe.R16_SNORM_EXT)),R===o.RED_INTEGER&&(Z===o.UNSIGNED_BYTE&&(de=o.R8UI),Z===o.UNSIGNED_SHORT&&(de=o.R16UI),Z===o.UNSIGNED_INT&&(de=o.R32UI),Z===o.BYTE&&(de=o.R8I),Z===o.SHORT&&(de=o.R16I),Z===o.INT&&(de=o.R32I)),R===o.RG&&(Z===o.FLOAT&&(de=o.RG32F),Z===o.HALF_FLOAT&&(de=o.RG16F),Z===o.UNSIGNED_BYTE&&(de=o.RG8),Z===o.UNSIGNED_SHORT&&Pe&&(de=Pe.RG16_EXT),Z===o.SHORT&&Pe&&(de=Pe.RG16_SNORM_EXT)),R===o.RG_INTEGER&&(Z===o.UNSIGNED_BYTE&&(de=o.RG8UI),Z===o.UNSIGNED_SHORT&&(de=o.RG16UI),Z===o.UNSIGNED_INT&&(de=o.RG32UI),Z===o.BYTE&&(de=o.RG8I),Z===o.SHORT&&(de=o.RG16I),Z===o.INT&&(de=o.RG32I)),R===o.RGB_INTEGER&&(Z===o.UNSIGNED_BYTE&&(de=o.RGB8UI),Z===o.UNSIGNED_SHORT&&(de=o.RGB16UI),Z===o.UNSIGNED_INT&&(de=o.RGB32UI),Z===o.BYTE&&(de=o.RGB8I),Z===o.SHORT&&(de=o.RGB16I),Z===o.INT&&(de=o.RGB32I)),R===o.RGBA_INTEGER&&(Z===o.UNSIGNED_BYTE&&(de=o.RGBA8UI),Z===o.UNSIGNED_SHORT&&(de=o.RGBA16UI),Z===o.UNSIGNED_INT&&(de=o.RGBA32UI),Z===o.BYTE&&(de=o.RGBA8I),Z===o.SHORT&&(de=o.RGBA16I),Z===o.INT&&(de=o.RGBA32I)),R===o.RGB&&(Z===o.UNSIGNED_SHORT&&Pe&&(de=Pe.RGB16_EXT),Z===o.SHORT&&Pe&&(de=Pe.RGB16_SNORM_EXT),Z===o.UNSIGNED_INT_5_9_9_9_REV&&(de=o.RGB9_E5),Z===o.UNSIGNED_INT_10F_11F_11F_REV&&(de=o.R11F_G11F_B10F)),R===o.RGBA){const _e=Ce?Nd:Ft.getTransfer(ge);Z===o.FLOAT&&(de=o.RGBA32F),Z===o.HALF_FLOAT&&(de=o.RGBA16F),Z===o.UNSIGNED_BYTE&&(de=_e===tn?o.SRGB8_ALPHA8:o.RGBA8),Z===o.UNSIGNED_SHORT&&Pe&&(de=Pe.RGBA16_EXT),Z===o.SHORT&&Pe&&(de=Pe.RGBA16_SNORM_EXT),Z===o.UNSIGNED_SHORT_4_4_4_4&&(de=o.RGBA4),Z===o.UNSIGNED_SHORT_5_5_5_1&&(de=o.RGB5_A1)}return(de===o.R16F||de===o.R32F||de===o.RG16F||de===o.RG32F||de===o.RGBA16F||de===o.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function b(O,R){let Z;return O?R===null||R===Xa||R===wl?Z=o.DEPTH24_STENCIL8:R===Ha?Z=o.DEPTH32F_STENCIL8:R===ec&&(Z=o.DEPTH24_STENCIL8,ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Xa||R===wl?Z=o.DEPTH_COMPONENT24:R===Ha?Z=o.DEPTH_COMPONENT32F:R===ec&&(Z=o.DEPTH_COMPONENT16),Z}function w(O,R){return U(O)===!0||O.isFramebufferTexture&&O.minFilter!==Jn&&O.minFilter!==xi?Math.log2(Math.max(R.width,R.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?R.mipmaps.length:1}function z(O){const R=new WeakRef(O);a.get(O).__ref=R,E.add(R),M.register(O,R,R)}function B(O){const R=a.get(O).__ref;R!==void 0&&(E.delete(R),M.unregister(R))}function q(O){ae(O.target)}function Q(O){G(O.target)}function ae(O){O.removeEventListener("dispose",q),B(O),V(O),O.isVideoTexture&&g.delete(O),O.isHTMLTexture&&_.delete(O)}function G(O){O.removeEventListener("dispose",Q),B(O),se(O)}function $(){for(const O of E){const R=O.deref();R!==void 0&&(R.isRenderTarget===!0?G(R):ae(R))}E.clear(),_.clear()}function V(O){const R=a.get(O);if(R.__webglInit===void 0)return;const Z=O.source,xe=x.get(Z);if(xe){const ge=xe[R.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&k(O),Object.keys(xe).length===0&&x.delete(Z)}a.remove(O)}function k(O){const R=a.get(O);o.deleteTexture(R.__webglTexture);const Z=O.source,xe=x.get(Z);delete xe[R.__cacheKey],c.memory.textures--}function se(O){const R=a.get(O);R.__depthDisposeCallback&&R.__depthDisposeCallback();const Z=O.depthTexture;if(Z&&Z.renderTarget===O&&ae(Z),O.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(R.__webglFramebuffer[ge]))for(let Ce=0;Ce<R.__webglFramebuffer[ge].length;Ce++)o.deleteFramebuffer(R.__webglFramebuffer[ge][Ce]);else o.deleteFramebuffer(R.__webglFramebuffer[ge]);R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer[ge])}else{if(Array.isArray(R.__webglFramebuffer))for(let ge=0;ge<R.__webglFramebuffer.length;ge++)o.deleteFramebuffer(R.__webglFramebuffer[ge]);else o.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&o.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ge=0;ge<R.__webglColorRenderbuffer.length;ge++)R.__webglColorRenderbuffer[ge]&&o.deleteRenderbuffer(R.__webglColorRenderbuffer[ge]);R.__webglDepthRenderbuffer&&o.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const xe=O.textures;for(let ge=0,Ce=xe.length;ge<Ce;ge++){const Pe=a.get(xe[ge]);Pe.__webglTexture&&(o.deleteTexture(Pe.__webglTexture),c.memory.textures--),a.remove(xe[ge])}a.remove(O)}let ne=0;function ue(){ne=0}function ye(){return ne}function He(O){ne=O}function et(){const O=ne;return O>=s.maxTextures&&ht("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+s.maxTextures),ne+=1,O}function L(O){const R=[];return R.push(O.wrapS),R.push(O.wrapT),R.push(O.wrapR||0),R.push(O.magFilter),R.push(O.minFilter),R.push(O.anisotropy),R.push(O.internalFormat),R.push(O.format),R.push(O.type),R.push(O.generateMipmaps),R.push(O.mipmapsAutoUpdate),R.push(O.premultiplyAlpha),R.push(O.flipY),R.push(O.unpackAlignment),R.push(O.colorSpace),R.join()}function J(O,R){const Z=a.get(O);if(O.isVideoTexture&&Lt(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&Z.__version!==O.version){const xe=O.image;if(xe===null)ht("WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)ht("WebGLRenderer: Texture marked for update but image is incomplete");else{Pt(Z,O,R);return}}else O.isExternalTexture&&(Z.__webglTexture=O.sourceTexture?O.sourceTexture:null);n.bindTexture(o.TEXTURE_2D,Z.__webglTexture,o.TEXTURE0+R)}function Me(O,R){const Z=a.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&Z.__version!==O.version){Pt(Z,O,R);return}else O.isExternalTexture&&(Z.__webglTexture=O.sourceTexture?O.sourceTexture:null);n.bindTexture(o.TEXTURE_2D_ARRAY,Z.__webglTexture,o.TEXTURE0+R)}function Ae(O,R){const Z=a.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&Z.__version!==O.version){Pt(Z,O,R);return}n.bindTexture(o.TEXTURE_3D,Z.__webglTexture,o.TEXTURE0+R)}function Se(O,R){const Z=a.get(O);if(O.version>0&&Z.__version!==O.version){wt(Z,O,R);return}n.bindTexture(o.TEXTURE_CUBE_MAP,Z.__webglTexture,o.TEXTURE0+R)}const De={[y0]:o.REPEAT,[vr]:o.CLAMP_TO_EDGE,[M0]:o.MIRRORED_REPEAT},Ze={[Jn]:o.NEAREST,[bR]:o.NEAREST_MIPMAP_NEAREST,[kf]:o.NEAREST_MIPMAP_LINEAR,[xi]:o.LINEAR,[Cm]:o.LINEAR_MIPMAP_NEAREST,[cs]:o.LINEAR_MIPMAP_LINEAR},Re={[wR]:o.NEVER,[dE]:o.ALWAYS,[NR]:o.LESS,[cE]:o.LEQUAL,[DR]:o.EQUAL,[fE]:o.GEQUAL,[LR]:o.GREATER,[UR]:o.NOTEQUAL};function Ve(O,R){if(R.type===Ha&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===xi||R.magFilter===Cm||R.magFilter===kf||R.magFilter===cs||R.minFilter===xi||R.minFilter===Cm||R.minFilter===kf||R.minFilter===cs)&&ht("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(O,o.TEXTURE_WRAP_S,De[R.wrapS]),o.texParameteri(O,o.TEXTURE_WRAP_T,De[R.wrapT]),(O===o.TEXTURE_3D||O===o.TEXTURE_2D_ARRAY)&&o.texParameteri(O,o.TEXTURE_WRAP_R,De[R.wrapR]),o.texParameteri(O,o.TEXTURE_MAG_FILTER,Ze[R.magFilter]),o.texParameteri(O,o.TEXTURE_MIN_FILTER,Ze[R.minFilter]),R.compareFunction&&(o.texParameteri(O,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(O,o.TEXTURE_COMPARE_FUNC,Re[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Jn||R.minFilter!==kf&&R.minFilter!==cs||R.type===Ha&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||a.get(R).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");o.texParameterf(O,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),a.get(R).__currentAnisotropy=R.anisotropy}}}function gt(O,R){let Z=!1;O.__webglInit===void 0&&(O.__webglInit=!0,R.addEventListener("dispose",q),z(R));const xe=R.source;let ge=x.get(xe);ge===void 0&&(ge={},x.set(xe,ge));const Ce=L(R);if(Ce!==O.__cacheKey){ge[Ce]===void 0&&(ge[Ce]={texture:o.createTexture(),usedTimes:0},c.memory.textures++,Z=!0),ge[Ce].usedTimes++;const Pe=ge[O.__cacheKey];Pe!==void 0&&(ge[O.__cacheKey].usedTimes--,Pe.usedTimes===0&&k(R)),O.__cacheKey=Ce,O.__webglTexture=ge[Ce].texture}return Z}function mt(O,R,Z){return Math.floor(Math.floor(O/Z)/R)}function Kt(O,R,Z,xe){const Ce=O.updateRanges;if(Ce.length===0)n.texSubImage2D(o.TEXTURE_2D,0,0,0,R.width,R.height,Z,xe,R.data);else{Ce.sort((X,ve)=>X.start-ve.start);let Pe=0;for(let X=1;X<Ce.length;X++){const ve=Ce[Pe],me=Ce[X],ze=ve.start+ve.count,Ue=mt(me.start,R.width,4),Be=mt(ve.start,R.width,4);me.start<=ze+1&&Ue===Be&&mt(me.start+me.count-1,R.width,4)===Ue?ve.count=Math.max(ve.count,me.start+me.count-ve.start):(++Pe,Ce[Pe]=me)}Ce.length=Pe+1;const de=n.getParameter(o.UNPACK_ROW_LENGTH),_e=n.getParameter(o.UNPACK_SKIP_PIXELS),Oe=n.getParameter(o.UNPACK_SKIP_ROWS);n.pixelStorei(o.UNPACK_ROW_LENGTH,R.width);for(let X=0,ve=Ce.length;X<ve;X++){const me=Ce[X],ze=Math.floor(me.start/4),Ue=Math.ceil(me.count/4),Be=ze%R.width,nt=Math.floor(ze/R.width),ot=Ue,we=1;n.pixelStorei(o.UNPACK_SKIP_PIXELS,Be),n.pixelStorei(o.UNPACK_SKIP_ROWS,nt),n.texSubImage2D(o.TEXTURE_2D,0,Be,nt,ot,we,Z,xe,R.data)}O.clearUpdateRanges(),n.pixelStorei(o.UNPACK_ROW_LENGTH,de),n.pixelStorei(o.UNPACK_SKIP_PIXELS,_e),n.pixelStorei(o.UNPACK_SKIP_ROWS,Oe)}}function Pt(O,R,Z){let xe=o.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(xe=o.TEXTURE_2D_ARRAY),R.isData3DTexture&&(xe=o.TEXTURE_3D);const ge=gt(O,R),Ce=R.source;n.bindTexture(xe,O.__webglTexture,o.TEXTURE0+Z);const Pe=a.get(Ce);if(Ce.version!==Pe.__version||ge===!0){if(n.activeTexture(o.TEXTURE0+Z),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){const we=Ft.getPrimaries(Ft.workingColorSpace),Ke=R.colorSpace===_r?null:Ft.getPrimaries(R.colorSpace),_t=R.colorSpace===_r||we===Ke?o.NONE:o.BROWSER_DEFAULT_WEBGL;n.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t)}n.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment);let _e=A(R.image,!1,s.maxTextureSize);_e=it(R,_e);const Oe=u.convert(R.format,R.colorSpace),X=u.convert(R.type);let ve=F(R.internalFormat,Oe,X,R.normalized,R.colorSpace,R.isVideoTexture);Ve(xe,R);let me;const ze=R.mipmaps,Ue=R.isVideoTexture!==!0,Be=Pe.__version===void 0||ge===!0,nt=Ce.dataReady,ot=w(R,_e);if(R.isDepthTexture)ve=b(R.format===fs,R.type),Be&&(Ue?n.texStorage2D(o.TEXTURE_2D,1,ve,_e.width,_e.height):n.texImage2D(o.TEXTURE_2D,0,ve,_e.width,_e.height,0,Oe,X,null));else if(R.isDataTexture)if(ze.length>0){Ue&&Be&&n.texStorage2D(o.TEXTURE_2D,ot,ve,ze[0].width,ze[0].height);for(let we=0,Ke=ze.length;we<Ke;we++)me=ze[we],Ue?nt&&n.texSubImage2D(o.TEXTURE_2D,we,0,0,me.width,me.height,Oe,X,me.data):n.texImage2D(o.TEXTURE_2D,we,ve,me.width,me.height,0,Oe,X,me.data);R.generateMipmaps=!1}else Ue?(Be&&n.texStorage2D(o.TEXTURE_2D,ot,ve,_e.width,_e.height),nt&&Kt(R,_e,Oe,X)):n.texImage2D(o.TEXTURE_2D,0,ve,_e.width,_e.height,0,Oe,X,_e.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Ue&&Be&&n.texStorage3D(o.TEXTURE_2D_ARRAY,ot,ve,ze[0].width,ze[0].height,_e.depth);for(let we=0,Ke=ze.length;we<Ke;we++)if(me=ze[we],R.format!==Ga)if(Oe!==null)if(Ue){if(nt)if(R.layerUpdates.size>0){const _t=Zy(me.width,me.height,R.format,R.type);for(const qe of R.layerUpdates){const qt=me.data.subarray(qe*_t/me.data.BYTES_PER_ELEMENT,(qe+1)*_t/me.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,we,0,0,qe,me.width,me.height,1,Oe,qt)}}else n.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,we,0,0,0,me.width,me.height,_e.depth,Oe,me.data)}else n.compressedTexImage3D(o.TEXTURE_2D_ARRAY,we,ve,me.width,me.height,_e.depth,0,me.data,0,0);else ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ue?nt&&n.texSubImage3D(o.TEXTURE_2D_ARRAY,we,0,0,0,me.width,me.height,_e.depth,Oe,X,me.data):n.texImage3D(o.TEXTURE_2D_ARRAY,we,ve,me.width,me.height,_e.depth,0,Oe,X,me.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Ue&&Be&&n.texStorage2D(o.TEXTURE_2D,ot,ve,ze[0].width,ze[0].height);for(let we=0,Ke=ze.length;we<Ke;we++)me=ze[we],R.format!==Ga?Oe!==null?Ue?nt&&n.compressedTexSubImage2D(o.TEXTURE_2D,we,0,0,me.width,me.height,Oe,me.data):n.compressedTexImage2D(o.TEXTURE_2D,we,ve,me.width,me.height,0,me.data):ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ue?nt&&n.texSubImage2D(o.TEXTURE_2D,we,0,0,me.width,me.height,Oe,X,me.data):n.texImage2D(o.TEXTURE_2D,we,ve,me.width,me.height,0,Oe,X,me.data)}else if(R.isDataArrayTexture)if(Ue){if(Be&&n.texStorage3D(o.TEXTURE_2D_ARRAY,ot,ve,_e.width,_e.height,_e.depth),nt)if(R.layerUpdates.size>0){const we=Zy(_e.width,_e.height,R.format,R.type);for(const Ke of R.layerUpdates){const _t=_e.data.subarray(Ke*we/_e.data.BYTES_PER_ELEMENT,(Ke+1)*we/_e.data.BYTES_PER_ELEMENT);n.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Ke,_e.width,_e.height,1,Oe,X,_t)}R.clearLayerUpdates()}else n.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Oe,X,_e.data)}else n.texImage3D(o.TEXTURE_2D_ARRAY,0,ve,_e.width,_e.height,_e.depth,0,Oe,X,_e.data);else if(R.isData3DTexture)Ue?(Be&&n.texStorage3D(o.TEXTURE_3D,ot,ve,_e.width,_e.height,_e.depth),nt&&n.texSubImage3D(o.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Oe,X,_e.data)):n.texImage3D(o.TEXTURE_3D,0,ve,_e.width,_e.height,_e.depth,0,Oe,X,_e.data);else if(R.isFramebufferTexture){if(Be)if(Ue)n.texStorage2D(o.TEXTURE_2D,ot,ve,_e.width,_e.height);else{let we=_e.width,Ke=_e.height;for(let _t=0;_t<ot;_t++)n.texImage2D(o.TEXTURE_2D,_t,ve,we,Ke,0,Oe,X,null),we>>=1,Ke>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in o){const we=o.canvas;if(we.hasAttribute("layoutsubtree")||we.setAttribute("layoutsubtree","true"),_e.parentNode!==we){we.appendChild(_e),_.add(R),we.onpaint=Ke=>{const _t=Ke.changedElements;for(const qe of _)_t.includes(qe.image)&&(qe.needsUpdate=!0)},we.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,_e);else{const _t=o.RGBA,qe=o.RGBA,qt=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,0,_t,qe,qt,_e)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(ze.length>0){if(Ue&&Be){const we=he(ze[0]);n.texStorage2D(o.TEXTURE_2D,ot,ve,we.width,we.height)}for(let we=0,Ke=ze.length;we<Ke;we++)me=ze[we],Ue?nt&&n.texSubImage2D(o.TEXTURE_2D,we,0,0,Oe,X,me):n.texImage2D(o.TEXTURE_2D,we,ve,Oe,X,me);R.generateMipmaps=!1}else if(Ue){if(Be){const we=he(_e);n.texStorage2D(o.TEXTURE_2D,ot,ve,we.width,we.height)}nt&&n.texSubImage2D(o.TEXTURE_2D,0,0,0,Oe,X,_e)}else n.texImage2D(o.TEXTURE_2D,0,ve,Oe,X,_e);U(R)&&R.mipmapsAutoUpdate===!0&&C(xe),Pe.__version=Ce.version,R.onUpdate&&R.onUpdate(R)}O.__version=R.version}function wt(O,R,Z){if(R.image.length!==6)return;const xe=gt(O,R),ge=R.source;n.bindTexture(o.TEXTURE_CUBE_MAP,O.__webglTexture,o.TEXTURE0+Z);const Ce=a.get(ge);if(ge.version!==Ce.__version||xe===!0){n.activeTexture(o.TEXTURE0+Z);const Pe=Ft.getPrimaries(Ft.workingColorSpace),de=R.colorSpace===_r?null:Ft.getPrimaries(R.colorSpace),_e=R.colorSpace===_r||Pe===de?o.NONE:o.BROWSER_DEFAULT_WEBGL;n.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);const Oe=R.isCompressedTexture||R.image[0].isCompressedTexture,X=R.image[0]&&R.image[0].isDataTexture,ve=[];for(let qe=0;qe<6;qe++)!Oe&&!X?ve[qe]=A(R.image[qe],!0,s.maxCubemapSize):ve[qe]=X?R.image[qe].image:R.image[qe],ve[qe]=it(R,ve[qe]);const me=ve[0],ze=u.convert(R.format,R.colorSpace),Ue=u.convert(R.type);let Be=F(R.internalFormat,ze,Ue,R.normalized,R.colorSpace);const nt=R.isVideoTexture!==!0,ot=Ce.__version===void 0||xe===!0,we=ge.dataReady;let Ke=w(R,me);Ve(o.TEXTURE_CUBE_MAP,R);let _t;if(R.isDepthTexture){if(Be=b(R.format===fs,R.type),ot)if(nt)n.texStorage2D(o.TEXTURE_CUBE_MAP,1,Be,me.width,me.height);else for(let qe=0;qe<6;qe++)n.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,Be,me.width,me.height,0,ze,Ue,null)}else if(Oe){nt&&ot&&n.texStorage2D(o.TEXTURE_CUBE_MAP,Ke,Be,me.width,me.height);for(let qe=0;qe<6;qe++){_t=ve[qe].mipmaps;for(let qt=0;qt<_t.length;qt++){const hn=_t[qt];R.format!==Ga?ze!==null?nt?we&&n.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qe,qt,0,0,hn.width,hn.height,ze,hn.data):n.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qe,qt,Be,hn.width,hn.height,0,hn.data):ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):nt?we&&n.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qe,qt,0,0,hn.width,hn.height,ze,Ue,hn.data):n.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qe,qt,Be,hn.width,hn.height,0,ze,Ue,hn.data)}}}else{if(_t=R.mipmaps,nt&&ot){_t.length>0&&Ke++;const qe=he(ve[0]);n.texStorage2D(o.TEXTURE_CUBE_MAP,Ke,Be,qe.width,qe.height)}for(let qe=0;qe<6;qe++)if(X){nt?we&&n.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,0,0,ve[qe].width,ve[qe].height,ze,Ue,ve[qe].data):n.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,Be,ve[qe].width,ve[qe].height,0,ze,Ue,ve[qe].data);for(let qt=0;qt<_t.length;qt++){const Ri=_t[qt].image[qe].image;nt?we&&n.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qe,qt+1,0,0,Ri.width,Ri.height,ze,Ue,Ri.data):n.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qe,qt+1,Be,Ri.width,Ri.height,0,ze,Ue,Ri.data)}}else{nt?we&&n.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,0,0,ze,Ue,ve[qe]):n.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,Be,ze,Ue,ve[qe]);for(let qt=0;qt<_t.length;qt++){const hn=_t[qt];nt?we&&n.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qe,qt+1,0,0,ze,Ue,hn.image[qe]):n.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qe,qt+1,Be,ze,Ue,hn.image[qe])}}}U(R)&&R.mipmapsAutoUpdate===!0&&C(o.TEXTURE_CUBE_MAP),Ce.__version=ge.version,R.onUpdate&&R.onUpdate(R)}O.__version=R.version}function rt(O,R,Z,xe,ge,Ce){const Pe=u.convert(Z.format,Z.colorSpace),de=u.convert(Z.type),_e=F(Z.internalFormat,Pe,de,Z.normalized,Z.colorSpace),Oe=a.get(R),X=a.get(Z);if(X.__renderTarget=R,!Oe.__hasExternalTextures){const ve=Math.max(1,R.width>>Ce),me=Math.max(1,R.height>>Ce);ge===o.TEXTURE_3D||ge===o.TEXTURE_2D_ARRAY?n.texImage3D(ge,Ce,_e,ve,me,R.depth,0,Pe,de,null):n.texImage2D(ge,Ce,_e,ve,me,0,Pe,de,null)}n.bindFramebuffer(o.FRAMEBUFFER,O),Le(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,xe,ge,X.__webglTexture,0,bt(R)):(ge===o.TEXTURE_2D||ge>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,xe,ge,X.__webglTexture,Ce),n.bindFramebuffer(o.FRAMEBUFFER,null)}function Ne(O,R,Z){if(o.bindRenderbuffer(o.RENDERBUFFER,O),R.depthBuffer){const xe=R.depthTexture,ge=xe&&xe.isDepthTexture?xe.type:null,Ce=b(R.stencilBuffer,ge),Pe=R.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;Le(R)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,bt(R),Ce,R.width,R.height):Z?o.renderbufferStorageMultisample(o.RENDERBUFFER,bt(R),Ce,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,Ce,R.width,R.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Pe,o.RENDERBUFFER,O)}else{const xe=R.textures;for(let ge=0;ge<xe.length;ge++){const Ce=xe[ge],Pe=u.convert(Ce.format,Ce.colorSpace),de=u.convert(Ce.type),_e=F(Ce.internalFormat,Pe,de,Ce.normalized,Ce.colorSpace);Le(R)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,bt(R),_e,R.width,R.height):Z?o.renderbufferStorageMultisample(o.RENDERBUFFER,bt(R),_e,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,_e,R.width,R.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Ye(O,R,Z){const xe=R.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(o.FRAMEBUFFER,O),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ge=a.get(R.depthTexture);ge.__renderTarget=R;const Ce=xe?R.depthTexture.image[0]:R.depthTexture.image;(!ge.__webglTexture||Ce.width!==R.width||Ce.height!==R.height)&&(Ce.width=R.width,Ce.height=R.height,R.depthTexture.needsUpdate=!0),xe?Se(R.depthTexture,0):J(R.depthTexture,0);const Pe=ge.__webglTexture,de=bt(R),_e=xe?o.TEXTURE_CUBE_MAP_POSITIVE_X+Z:o.TEXTURE_2D,Oe=R.depthTexture.format===fs?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(R.depthTexture.format===vs)Le(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Oe,_e,Pe,0,de):o.framebufferTexture2D(o.FRAMEBUFFER,Oe,_e,Pe,0);else if(R.depthTexture.format===fs)Le(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Oe,_e,Pe,0,de):o.framebufferTexture2D(o.FRAMEBUFFER,Oe,_e,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ut(O){const R=a.get(O),Z=O.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==O.depthTexture){const xe=O.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),xe){const ge=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,xe.removeEventListener("dispose",ge)};xe.addEventListener("dispose",ge),R.__depthDisposeCallback=ge}R.__boundDepthTexture=xe}if(O.depthTexture&&!R.__autoAllocateDepthBuffer)if(Z)for(let xe=0;xe<6;xe++)Ye(R.__webglFramebuffer[xe],O,xe);else O.texture.mipmaps.length>0?Ye(R.__webglFramebuffer[0],O,0):Ye(R.__webglFramebuffer,O,0);else if(Z){R.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(n.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer[xe]),R.__webglDepthbuffer[xe]===void 0)R.__webglDepthbuffer[xe]=o.createRenderbuffer(),Ne(R.__webglDepthbuffer[xe],O,!1);else{const ge=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ce=R.__webglDepthbuffer[xe];o.bindRenderbuffer(o.RENDERBUFFER,Ce),o.framebufferRenderbuffer(o.FRAMEBUFFER,ge,o.RENDERBUFFER,Ce)}}else if(O.texture.mipmaps.length>0?n.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer[0]):n.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=o.createRenderbuffer(),Ne(R.__webglDepthbuffer,O,!1);else{const ge=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ce=R.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Ce),o.framebufferRenderbuffer(o.FRAMEBUFFER,ge,o.RENDERBUFFER,Ce)}n.bindFramebuffer(o.FRAMEBUFFER,null)}function Et(O,R,Z){const xe=a.get(O);R!==void 0&&rt(xe.__webglFramebuffer,O,O.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),Z!==void 0&&ut(O)}function lt(O){const R=O.texture,Z=a.get(O),xe=a.get(R);O.addEventListener("dispose",Q),z(O);const ge=O.textures,Ce=O.isWebGLCubeRenderTarget===!0,Pe=ge.length>1;if(Pe||(xe.__webglTexture===void 0&&(xe.__webglTexture=o.createTexture()),xe.__version=R.version,c.memory.textures++),Ce){Z.__webglFramebuffer=[];for(let de=0;de<6;de++)if(R.mipmaps.length>0){Z.__webglFramebuffer[de]=[];for(let _e=0;_e<R.mipmaps.length;_e++)Z.__webglFramebuffer[de][_e]=o.createFramebuffer()}else Z.__webglFramebuffer[de]=o.createFramebuffer()}else{if(R.mipmaps.length>0){Z.__webglFramebuffer=[];for(let de=0;de<R.mipmaps.length;de++)Z.__webglFramebuffer[de]=o.createFramebuffer()}else Z.__webglFramebuffer=o.createFramebuffer();if(Pe)for(let de=0,_e=ge.length;de<_e;de++){const Oe=a.get(ge[de]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=o.createTexture(),c.memory.textures++)}if(O.samples>0&&Le(O)===!1){Z.__webglMultisampledFramebuffer=o.createFramebuffer(),Z.__webglColorRenderbuffer=[],n.bindFramebuffer(o.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let de=0;de<ge.length;de++){const _e=ge[de];Z.__webglColorRenderbuffer[de]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,Z.__webglColorRenderbuffer[de]);const Oe=u.convert(_e.format,_e.colorSpace),X=u.convert(_e.type),ve=F(_e.internalFormat,Oe,X,_e.normalized,_e.colorSpace,O.isXRRenderTarget===!0),me=bt(O);o.renderbufferStorageMultisample(o.RENDERBUFFER,me,ve,O.width,O.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+de,o.RENDERBUFFER,Z.__webglColorRenderbuffer[de])}o.bindRenderbuffer(o.RENDERBUFFER,null),O.depthBuffer&&(Z.__webglDepthRenderbuffer=o.createRenderbuffer(),Ne(Z.__webglDepthRenderbuffer,O,!0)),n.bindFramebuffer(o.FRAMEBUFFER,null)}}if(Ce){n.bindTexture(o.TEXTURE_CUBE_MAP,xe.__webglTexture),Ve(o.TEXTURE_CUBE_MAP,R);for(let de=0;de<6;de++)if(R.mipmaps.length>0)for(let _e=0;_e<R.mipmaps.length;_e++)rt(Z.__webglFramebuffer[de][_e],O,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+de,_e);else rt(Z.__webglFramebuffer[de],O,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);U(R)?C(o.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),n.unbindTexture()}else if(Pe){for(let de=0,_e=ge.length;de<_e;de++){const Oe=ge[de],X=a.get(Oe);let ve=o.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(ve=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),n.bindTexture(ve,X.__webglTexture),Ve(ve,Oe),rt(Z.__webglFramebuffer,O,Oe,o.COLOR_ATTACHMENT0+de,ve,0),U(Oe)&&C(ve)}n.unbindTexture()}else{let de=o.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(de=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),n.bindTexture(de,xe.__webglTexture),Ve(de,R),R.mipmaps.length>0)for(let _e=0;_e<R.mipmaps.length;_e++)rt(Z.__webglFramebuffer[_e],O,R,o.COLOR_ATTACHMENT0,de,_e);else rt(Z.__webglFramebuffer,O,R,o.COLOR_ATTACHMENT0,de,0);U(R)?C(de):R.mipmaps.length>0&&o.texParameteri(de,o.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),n.unbindTexture()}O.depthBuffer&&ut(O)}function j(O){const R=O.textures;for(let Z=0,xe=R.length;Z<xe;Z++){const ge=R[Z];if(U(ge)&&ge.mipmapsAutoUpdate===!0){const Ce=P(O),Pe=a.get(ge).__webglTexture;n.bindTexture(Ce,Pe),C(Ce),n.unbindTexture()}}}const st=[];function Tt(O){if(O.samples>0){if(Le(O)===!1){const R=O.textures,Z=O.width,xe=O.height;let ge=o.COLOR_BUFFER_BIT;const Ce=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Pe=a.get(O),de=R.length>1;if(de)for(let Oe=0;Oe<R.length;Oe++)n.bindFramebuffer(o.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Oe,o.RENDERBUFFER,null),n.bindFramebuffer(o.FRAMEBUFFER,Pe.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Oe,o.TEXTURE_2D,null,0);n.bindFramebuffer(o.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?n.bindFramebuffer(o.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):n.bindFramebuffer(o.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Oe=0;Oe<R.length;Oe++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(ge|=o.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(ge|=o.STENCIL_BUFFER_BIT)),de){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Pe.__webglColorRenderbuffer[Oe]);const X=a.get(R[Oe]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,X,0)}o.blitFramebuffer(0,0,Z,xe,0,0,Z,xe,ge,o.NEAREST),p===!0&&(st.length=0,st.push(o.COLOR_ATTACHMENT0+Oe),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&st.push(Ce),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,st))}if(n.bindFramebuffer(o.READ_FRAMEBUFFER,null),n.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),de)for(let Oe=0;Oe<R.length;Oe++){n.bindFramebuffer(o.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Oe,o.RENDERBUFFER,Pe.__webglColorRenderbuffer[Oe]);const X=a.get(R[Oe]).__webglTexture;n.bindFramebuffer(o.FRAMEBUFFER,Pe.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Oe,o.TEXTURE_2D,X,0)}n.bindFramebuffer(o.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&p){const R=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[R])}}}function bt(O){return Math.min(s.maxSamples,O.samples)}function Le(O){const R=a.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Lt(O){const R=c.render.frame;g.get(O)!==R&&(g.set(O,R),O.update())}function it(O,R){const Z=O.colorSpace,xe=O.format,ge=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||Z!==wd&&Z!==_r&&(Ft.getTransfer(Z)===tn?(xe!==Ga||ge!==ra)&&ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xt("WebGLTextures: Unsupported texture color space:",Z)),R}function he(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(m.width=O.naturalWidth||O.width,m.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(m.width=O.displayWidth,m.height=O.displayHeight):(m.width=O.width,m.height=O.height),m}this.allocateTextureUnit=et,this.resetTextureUnits=ue,this.getTextureUnits=ye,this.setTextureUnits=He,this.setTexture2D=J,this.setTexture2DArray=Me,this.setTexture3D=Ae,this.setTextureCube=Se,this.rebindTextures=Et,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=ut,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=Le,this.dispose=$}function fD(o,e){function n(a,s=_r){let u;const c=Ft.getTransfer(s);if(a===ra)return o.UNSIGNED_BYTE;if(a===bg)return o.UNSIGNED_SHORT_4_4_4_4;if(a===Ag)return o.UNSIGNED_SHORT_5_5_5_1;if(a===rE)return o.UNSIGNED_INT_5_9_9_9_REV;if(a===sE)return o.UNSIGNED_INT_10F_11F_11F_REV;if(a===iE)return o.BYTE;if(a===aE)return o.SHORT;if(a===ec)return o.UNSIGNED_SHORT;if(a===Tg)return o.INT;if(a===Xa)return o.UNSIGNED_INT;if(a===Ha)return o.FLOAT;if(a===qa)return o.HALF_FLOAT;if(a===oE)return o.ALPHA;if(a===lE)return o.RGB;if(a===Ga)return o.RGBA;if(a===vs)return o.DEPTH_COMPONENT;if(a===fs)return o.DEPTH_STENCIL;if(a===uE)return o.RED;if(a===Rg)return o.RED_INTEGER;if(a===so)return o.RG;if(a===Cg)return o.RG_INTEGER;if(a===wg)return o.RGBA_INTEGER;if(a===_d||a===vd||a===xd||a===Sd)if(c===tn)if(u=e.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(a===_d)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===vd)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===xd)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===Sd)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=e.get("WEBGL_compressed_texture_s3tc"),u!==null){if(a===_d)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===vd)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===xd)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===Sd)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===E0||a===T0||a===b0||a===A0)if(u=e.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(a===E0)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===T0)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===b0)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===A0)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===R0||a===C0||a===w0||a===N0||a===D0||a===Rd||a===L0)if(u=e.get("WEBGL_compressed_texture_etc"),u!==null){if(a===R0||a===C0)return c===tn?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(a===w0)return c===tn?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC;if(a===N0)return u.COMPRESSED_R11_EAC;if(a===D0)return u.COMPRESSED_SIGNED_R11_EAC;if(a===Rd)return u.COMPRESSED_RG11_EAC;if(a===L0)return u.COMPRESSED_SIGNED_RG11_EAC}else return null;if(a===U0||a===O0||a===P0||a===I0||a===F0||a===z0||a===B0||a===H0||a===G0||a===V0||a===k0||a===X0||a===q0||a===W0)if(u=e.get("WEBGL_compressed_texture_astc"),u!==null){if(a===U0)return c===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===O0)return c===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===P0)return c===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===I0)return c===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===F0)return c===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===z0)return c===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===B0)return c===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===H0)return c===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===G0)return c===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===V0)return c===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===k0)return c===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===X0)return c===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===q0)return c===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===W0)return c===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===Y0||a===j0||a===Z0)if(u=e.get("EXT_texture_compression_bptc"),u!==null){if(a===Y0)return c===tn?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===j0)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===Z0)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===K0||a===Q0||a===Cd||a===J0)if(u=e.get("EXT_texture_compression_rgtc"),u!==null){if(a===K0)return u.COMPRESSED_RED_RGTC1_EXT;if(a===Q0)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===Cd)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===J0)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===wl?o.UNSIGNED_INT_24_8:o[a]!==void 0?o[a]:null}return{convert:n}}const dD=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hD=`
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

}`;class pD{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const a=new ME(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,a=new Tr({vertexShader:dD,fragmentShader:hD,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Er(new zl(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class mD extends lo{constructor(e,n){super();const a=this;let s=null,u=1,c=null,d="local-floor",p=1,m=null,g=null,_=null,v=null,x=null,E=null;const M=typeof XRWebGLBinding<"u",S=new pD,T={},A=n.getContextAttributes();let U=null,C=null;const P=[],F=[],b=new jt;let w=null,z=null;const B=new xa;B.viewport=new Un;const q=new xa;q.viewport=new Un;const Q=[B,q],ae=new bC;let G=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let J=P[L];return J===void 0&&(J=new Fm,P[L]=J),J.getTargetRaySpace()},this.getControllerGrip=function(L){let J=P[L];return J===void 0&&(J=new Fm,P[L]=J),J.getGripSpace()},this.getHand=function(L){let J=P[L];return J===void 0&&(J=new Fm,P[L]=J),J.getHandSpace()};function V(L){const J=F.indexOf(L.inputSource);if(J===-1)return;const Me=P[J];Me!==void 0&&(Me.update(L.inputSource,L.frame,m||c),Me.dispatchEvent({type:L.type,data:L.inputSource}))}function k(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",se);for(let L=0;L<P.length;L++){const J=F[L];J!==null&&(F[L]=null,P[L].disconnect(J))}G=null,$=null,S.reset();for(const L in T)delete T[L];if(e.setRenderTarget(U),x=null,v=null,_=null,s=null,C=null,et.stop(),a.isPresenting=!1,e.setPixelRatio(w),e.setSize(b.width,b.height,!1),z!==null){const L=z.camera;L.fov=z.fov,L.zoom=z.zoom,L.updateProjectionMatrix(),z=null}a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){u=L,a.isPresenting===!0&&ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){d=L,a.isPresenting===!0&&ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||c},this.setReferenceSpace=function(L){m=L},this.getBaseLayer=function(){return v!==null?v:x},this.getBinding=function(){return _===null&&M&&(_=new XRWebGLBinding(s,n)),_},this.getFrame=function(){return E},this.getSession=function(){return s},this.setSession=async function(L){if(s=L,s!==null){if(U=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",k),s.addEventListener("inputsourceschange",se),A.xrCompatible!==!0&&await n.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(b),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Ae=null,Se=null;A.depth&&(Se=A.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Me=A.stencil?fs:vs,Ae=A.stencil?wl:Xa);const De={colorFormat:n.RGBA8,depthFormat:Se,scaleFactor:u};_=this.getBinding(),v=_.createProjectionLayer(De),s.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),C=new ka(v.textureWidth,v.textureHeight,{format:Ga,type:ra,depthTexture:new Nl(v.textureWidth,v.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}else{const Me={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:u};x=new XRWebGLLayer(s,n,Me),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),C=new ka(x.framebufferWidth,x.framebufferHeight,{format:Ga,type:ra,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(p),m=null,c=await s.requestReferenceSpace(d),et.setContext(s),et.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function se(L){for(let J=0;J<L.removed.length;J++){const Me=L.removed[J],Ae=F.indexOf(Me);Ae>=0&&(F[Ae]=null,P[Ae].disconnect(Me))}for(let J=0;J<L.added.length;J++){const Me=L.added[J];let Ae=F.indexOf(Me);if(Ae===-1){for(let De=0;De<P.length;De++)if(De>=F.length){F.push(Me),Ae=De;break}else if(F[De]===null){F[De]=Me,Ae=De;break}if(Ae===-1)break}const Se=P[Ae];Se&&Se.connect(Me)}}function ne(L,J){J===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(J.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(s===null)return;let J=L.near,Me=L.far;S.texture!==null&&(S.depthNear>0&&(J=S.depthNear),S.depthFar>0&&(Me=S.depthFar)),ae.near=q.near=B.near=J,ae.far=q.far=B.far=Me,(G!==ae.near||$!==ae.far)&&(s.updateRenderState({depthNear:ae.near,depthFar:ae.far}),G=ae.near,$=ae.far),ae.layers.mask=L.layers.mask|6,B.layers.mask=ae.layers.mask&-5,q.layers.mask=ae.layers.mask&-3;const Ae=L.parent,Se=ae.cameras;ne(ae,Ae);for(let De=0;De<Se.length;De++)ne(Se[De],Ae);ae.projectionMatrix.copy(B.projectionMatrix),ae.projectionMatrixInverse.copy(B.projectionMatrixInverse),z===null&&L.isPerspectiveCamera&&(z={camera:L,fov:L.fov,zoom:L.zoom}),ue(L,ae,Ae)};function ue(L,J,Me){Me===null?L.matrix.copy(J.matrixWorld):(L.matrix.copy(Me.matrixWorld),L.matrix.invert(),L.matrix.multiply(J.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(J.projectionMatrix),L.projectionMatrixInverse.copy(J.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=$0*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return ae},this.getFoveation=function(){if(!(v===null&&x===null))return p},this.setFoveation=function(L){p=L,v!==null&&(v.fixedFoveation=L),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=L)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(ae)},this.getCameraTexture=function(L){return T[L]};let ye=null;function He(L,J){if(g=J.getViewerPose(m||c),E=J,g!==null){const Me=g.views;x!==null&&(e.setRenderTargetFramebuffer(C,x.framebuffer),e.setRenderTarget(C));let Ae=!1;Me.length!==ae.cameras.length&&(ae.cameras.length=0,Ae=!0);for(let Re=0;Re<Me.length;Re++){const Ve=Me[Re];let gt=null;if(x!==null)gt=x.getViewport(Ve);else{const Kt=_.getViewSubImage(v,Ve);gt=Kt.viewport,Re===0&&(e.setRenderTargetTextures(C,Kt.colorTexture,Kt.depthStencilTexture),e.setRenderTarget(C))}let mt=Q[Re];mt===void 0&&(mt=new xa,mt.layers.enable(Re),mt.viewport=new Un,Q[Re]=mt),mt.matrix.fromArray(Ve.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(Ve.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(gt.x,gt.y,gt.width,gt.height),Re===0&&(ae.matrix.copy(mt.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale)),Ae===!0&&ae.cameras.push(mt)}const Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){_=a.getBinding();const Re=_.getDepthInformation(Me[0]);Re&&Re.isValid&&Re.texture&&S.init(Re,s.renderState)}if(Se&&Se.includes("camera-access")&&M){e.state.unbindTexture(),_=a.getBinding();for(let Re=0;Re<Me.length;Re++){const Ve=Me[Re].camera;if(Ve){let gt=T[Ve];gt||(gt=new ME,T[Ve]=gt);const mt=_.getCameraImage(Ve);gt.sourceTexture=mt}}}}for(let Me=0;Me<P.length;Me++){const Ae=F[Me],Se=P[Me];Ae!==null&&Se!==void 0&&Se.update(Ae,J,m||c)}ye&&ye(L,J),J.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:J}),E=null}const et=new AE;et.setAnimationLoop(He),this.setAnimationLoop=function(L){ye=L},this.dispose=function(){}}}const gD=new Sn,IE=new St;IE.set(-1,0,0,0,1,0,0,0,1);function _D(o,e){function n(S,T){S.matrixAutoUpdate===!0&&S.updateMatrix(),T.value.copy(S.matrix)}function a(S,T){T.color.getRGB(S.fogColor.value,EE(o)),T.isFog?(S.fogNear.value=T.near,S.fogFar.value=T.far):T.isFogExp2&&(S.fogDensity.value=T.density)}function s(S,T,A,U,C){T.isNodeMaterial?T.uniformsNeedUpdate=!1:T.isMeshBasicMaterial?u(S,T):T.isMeshLambertMaterial?(u(S,T),T.envMap&&(S.envMapIntensity.value=T.envMapIntensity)):T.isMeshToonMaterial?(u(S,T),_(S,T)):T.isMeshPhongMaterial?(u(S,T),g(S,T),T.envMap&&(S.envMapIntensity.value=T.envMapIntensity)):T.isMeshStandardMaterial?(u(S,T),v(S,T),T.isMeshPhysicalMaterial&&x(S,T,C)):T.isMeshMatcapMaterial?(u(S,T),E(S,T)):T.isMeshDepthMaterial?u(S,T):T.isMeshDistanceMaterial?(u(S,T),M(S,T)):T.isMeshNormalMaterial?u(S,T):T.isLineBasicMaterial?(c(S,T),T.isLineDashedMaterial&&d(S,T)):T.isPointsMaterial?p(S,T,A,U):T.isSpriteMaterial?m(S,T):T.isShadowMaterial?(S.color.value.copy(T.color),S.opacity.value=T.opacity):T.isShaderMaterial&&(T.uniformsNeedUpdate=!1)}function u(S,T){S.opacity.value=T.opacity,T.color&&S.diffuse.value.copy(T.color),T.emissive&&S.emissive.value.copy(T.emissive).multiplyScalar(T.emissiveIntensity),T.map&&(S.map.value=T.map,n(T.map,S.mapTransform)),T.alphaMap&&(S.alphaMap.value=T.alphaMap,n(T.alphaMap,S.alphaMapTransform)),T.bumpMap&&(S.bumpMap.value=T.bumpMap,n(T.bumpMap,S.bumpMapTransform),S.bumpScale.value=T.bumpScale,T.side===Si&&(S.bumpScale.value*=-1)),T.normalMap&&(S.normalMap.value=T.normalMap,n(T.normalMap,S.normalMapTransform),S.normalScale.value.copy(T.normalScale),T.side===Si&&S.normalScale.value.negate()),T.displacementMap&&(S.displacementMap.value=T.displacementMap,n(T.displacementMap,S.displacementMapTransform),S.displacementScale.value=T.displacementScale,S.displacementBias.value=T.displacementBias),T.emissiveMap&&(S.emissiveMap.value=T.emissiveMap,n(T.emissiveMap,S.emissiveMapTransform)),T.specularMap&&(S.specularMap.value=T.specularMap,n(T.specularMap,S.specularMapTransform)),T.alphaTest>0&&(S.alphaTest.value=T.alphaTest);const A=e.get(T),U=A.envMap,C=A.envMapRotation;U&&(S.envMap.value=U,S.envMapRotation.value.setFromMatrix4(gD.makeRotationFromEuler(C)).transpose(),U.isCubeTexture&&U.isRenderTargetTexture===!1&&S.envMapRotation.value.premultiply(IE),S.reflectivity.value=T.reflectivity,S.ior.value=T.ior,S.refractionRatio.value=T.refractionRatio),T.lightMap&&(S.lightMap.value=T.lightMap,S.lightMapIntensity.value=T.lightMapIntensity,n(T.lightMap,S.lightMapTransform)),T.aoMap&&(S.aoMap.value=T.aoMap,S.aoMapIntensity.value=T.aoMapIntensity,n(T.aoMap,S.aoMapTransform))}function c(S,T){S.diffuse.value.copy(T.color),S.opacity.value=T.opacity,T.map&&(S.map.value=T.map,n(T.map,S.mapTransform))}function d(S,T){S.dashSize.value=T.dashSize,S.totalSize.value=T.dashSize+T.gapSize,S.scale.value=T.scale}function p(S,T,A,U){S.diffuse.value.copy(T.color),S.opacity.value=T.opacity,S.size.value=T.size*A,S.scale.value=U*.5,T.map&&(S.map.value=T.map,n(T.map,S.uvTransform)),T.alphaMap&&(S.alphaMap.value=T.alphaMap,n(T.alphaMap,S.alphaMapTransform)),T.alphaTest>0&&(S.alphaTest.value=T.alphaTest)}function m(S,T){S.diffuse.value.copy(T.color),S.opacity.value=T.opacity,S.rotation.value=T.rotation,T.map&&(S.map.value=T.map,n(T.map,S.mapTransform)),T.alphaMap&&(S.alphaMap.value=T.alphaMap,n(T.alphaMap,S.alphaMapTransform)),T.alphaTest>0&&(S.alphaTest.value=T.alphaTest)}function g(S,T){S.specular.value.copy(T.specular),S.shininess.value=Math.max(T.shininess,1e-4)}function _(S,T){T.gradientMap&&(S.gradientMap.value=T.gradientMap)}function v(S,T){S.metalness.value=T.metalness,T.metalnessMap&&(S.metalnessMap.value=T.metalnessMap,n(T.metalnessMap,S.metalnessMapTransform)),S.roughness.value=T.roughness,T.roughnessMap&&(S.roughnessMap.value=T.roughnessMap,n(T.roughnessMap,S.roughnessMapTransform)),T.envMap&&(S.envMapIntensity.value=T.envMapIntensity)}function x(S,T,A){S.ior.value=T.ior,T.diffuseRoughness>0&&(S.diffuseRoughness.value=T.diffuseRoughness,T.diffuseRoughnessMap&&(S.diffuseRoughnessMap.value=T.diffuseRoughnessMap,n(T.diffuseRoughnessMap,S.diffuseRoughnessMapTransform))),T.sheen>0&&(S.sheenColor.value.copy(T.sheenColor).multiplyScalar(T.sheen),S.sheenRoughness.value=T.sheenRoughness,T.sheenColorMap&&(S.sheenColorMap.value=T.sheenColorMap,n(T.sheenColorMap,S.sheenColorMapTransform)),T.sheenRoughnessMap&&(S.sheenRoughnessMap.value=T.sheenRoughnessMap,n(T.sheenRoughnessMap,S.sheenRoughnessMapTransform))),T.clearcoat>0&&(S.clearcoat.value=T.clearcoat,S.clearcoatRoughness.value=T.clearcoatRoughness,T.clearcoatMap&&(S.clearcoatMap.value=T.clearcoatMap,n(T.clearcoatMap,S.clearcoatMapTransform)),T.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=T.clearcoatRoughnessMap,n(T.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),T.clearcoatNormalMap&&(S.clearcoatNormalMap.value=T.clearcoatNormalMap,n(T.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(T.clearcoatNormalScale),T.side===Si&&S.clearcoatNormalScale.value.negate())),T.dispersion>0&&(S.dispersion.value=T.dispersion),T.retroreflectivity>0&&(S.retroreflectivity.value=T.retroreflectivity),T.iridescence>0&&(S.iridescence.value=T.iridescence,S.iridescenceIOR.value=T.iridescenceIOR,S.iridescenceThicknessMinimum.value=T.iridescenceThicknessMinimum,S.iridescenceThicknessMaximum.value=T.iridescenceThicknessMaximum,T.iridescenceMap&&(S.iridescenceMap.value=T.iridescenceMap,n(T.iridescenceMap,S.iridescenceMapTransform)),T.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=T.iridescenceThicknessMap,n(T.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),T.transmission>0&&(S.transmission.value=T.transmission,S.transmissionSamplerMap.value=A.texture,S.transmissionSamplerSize.value.set(A.width,A.height),T.transmissionMap&&(S.transmissionMap.value=T.transmissionMap,n(T.transmissionMap,S.transmissionMapTransform)),S.thickness.value=T.thickness,T.thicknessMap&&(S.thicknessMap.value=T.thicknessMap,n(T.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=T.attenuationDistance,S.attenuationColor.value.copy(T.attenuationColor)),T.anisotropy>0&&(S.anisotropyVector.value.set(T.anisotropy*Math.cos(T.anisotropyRotation),T.anisotropy*Math.sin(T.anisotropyRotation)),T.anisotropyMap&&(S.anisotropyMap.value=T.anisotropyMap,n(T.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=T.specularIntensity,S.specularColor.value.copy(T.specularColor),T.specularColorMap&&(S.specularColorMap.value=T.specularColorMap,n(T.specularColorMap,S.specularColorMapTransform)),T.specularIntensityMap&&(S.specularIntensityMap.value=T.specularIntensityMap,n(T.specularIntensityMap,S.specularIntensityMapTransform))}function E(S,T){T.matcap&&(S.matcap.value=T.matcap)}function M(S,T){const A=e.get(T).light;S.referencePosition.value.setFromMatrixPosition(A.matrixWorld),S.nearDistance.value=A.shadow.camera.near,S.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:s}}function vD(o,e,n,a){let s={},u={};function c(A,U){const C=U.program;a.uniformBlockBinding(A,C,s[A.id])}function d(A,U){let C=s[A.id];C===void 0&&(E(A),C=p(A),s[A.id]=C,A.addEventListener("dispose",S));const P=U.program;a.updateUBOMapping(A,P);const F=e.render.frame;u[A.id]!==F&&(m(A),u[A.id]=F)}function p(A){const U=o.createBuffer(),C=A.__size,P=A.usage;return o.bindBuffer(o.UNIFORM_BUFFER,U),o.bufferData(o.UNIFORM_BUFFER,C,P),o.bindBuffer(o.UNIFORM_BUFFER,null),U}function m(A){const U=s[A.id],C=A.uniforms,P=A.__cache;o.bindBuffer(o.UNIFORM_BUFFER,U);for(let F=0,b=C.length;F<b;F++){const w=C[F];if(Array.isArray(w))for(let z=0,B=w.length;z<B;z++)g(w[z],F,z,P);else g(w,F,0,P)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function g(A,U,C,P){if(v(A,U,C,P)===!0){const F=A.__offset,b=A.value;if(Array.isArray(b)){let w=0;for(let z=0;z<b.length;z++){const B=b[z],q=M(B,!0);_(B,A.__data,w),w+=q.storage/Float32Array.BYTES_PER_ELEMENT}}else _(b,A.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,F,A.__data)}}function _(A,U,C){typeof A=="number"||typeof A=="boolean"?U[C]=A:A.isMatrix3?(U[C]=A.elements[0],U[C+1]=A.elements[1],U[C+2]=A.elements[2],U[C+3]=0,U[C+4]=A.elements[3],U[C+5]=A.elements[4],U[C+6]=A.elements[5],U[C+7]=0,U[C+8]=A.elements[6],U[C+9]=A.elements[7],U[C+10]=A.elements[8],U[C+11]=0):ArrayBuffer.isView(A)?U.set(A.subarray(0,U.length-C),C):A.toArray(U,C)}function v(A,U,C,P){const F=A.value,b=U+"_"+C;if(Array.isArray(F)){P[b]===void 0&&(P[b]=[]);const w=P[b];let z=!1;for(let B=0;B<F.length;B++)x(F[B],w,B)===!0&&(z=!0);return z}return x(F,P,b)}function x(A,U,C){if(U[C]===void 0)return typeof A=="number"||typeof A=="boolean"?U[C]=A:ArrayBuffer.isView(A)?U[C]=A.slice():U[C]=A.clone(),!0;{const P=U[C];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return U[C]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(P.equals(A)===!1)return P.copy(A),!0}}return!1}function E(A){const U=A.uniforms;let C=0;const P=16;for(let b=0,w=U.length;b<w;b++){const z=Array.isArray(U[b])?U[b]:[U[b]];for(let B=0,q=z.length;B<q;B++){const Q=z[B],ae=Array.isArray(Q.value)?Q.value:[Q.value],G=Array.isArray(U[b])||Array.isArray(Q.value);let $=C;for(let k=0,se=ae.length;k<se;k++){const ne=ae[k],ue=M(ne,G),ye=C%P,He=ye%ue.boundary,et=ye+He;C+=He,et!==0&&P-et<ue.storage&&(C+=P-et),k===0&&($=C),C+=ue.storage}const V=Q.type==="int"?Int32Array:Q.type==="uint"?Uint32Array:Float32Array;Q.__data=new V((C-$)/Float32Array.BYTES_PER_ELEMENT),Q.__offset=$}}const F=C%P;return F>0&&(C+=P-F),A.__size=C,A.__cache={},this}function M(A,U){const C={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(C.boundary=4,C.storage=4):A.isVector2?(C.boundary=8,C.storage=8):A.isVector3||A.isColor?(C.boundary=16,C.storage=12):A.isVector4?(C.boundary=16,C.storage=16):A.isMatrix3?(C.boundary=16,C.storage=48):A.isMatrix4?(C.boundary=16,C.storage=64):A.isTexture?ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(C.boundary=16,C.storage=A.byteLength):ht("WebGLRenderer: Unsupported uniform value type.",A),U===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function S(A){const U=A.target;U.removeEventListener("dispose",S),o.deleteBuffer(s[U.id]),delete s[U.id],delete u[U.id]}function T(){for(const A in s)o.deleteBuffer(s[A]);s={},u={}}return{bind:c,update:d,dispose:T}}const xD=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Pa=null;function SD(){return Pa===null&&(Pa=new cC(xD,16,16,so,qa),Pa.name="DFG_LUT",Pa.minFilter=xi,Pa.magFilter=xi,Pa.wrapS=vr,Pa.wrapT=vr,Pa.generateMipmaps=!1,Pa.needsUpdate=!0),Pa}class FE{constructor(e={}){const{canvas:n=IR(),context:a=null,depth:s=!0,stencil:u=!1,alpha:c=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:v=!1,outputBufferType:x=ra}=e;this.isWebGLRenderer=!0;let E;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=a.getContextAttributes().alpha}else E=c;const M=x,S=new Set([wg,Cg,Rg]),T=new Set([ra,Xa,ec,wl,bg,Ag]),A=new Uint32Array(4),U=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[]};let P=null,F=null;const b=[],w=[];let z=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const B=this;let q=!1,Q=null,ae=null,G=null,$=null;this._outputColorSpace=_i;let V=0,k=0,se=null,ne=-1,ue=null;const ye=new Un,He=new Un;let et=null;const L=new Bt(0);let J=0,Me=n.width,Ae=n.height,Se=1,De=null,Ze=null;const Re=new Un(0,0,Me,Ae),Ve=new Un(0,0,Me,Ae);let gt=!1;const mt=new Ld,Kt=new Pg;let Pt=!1,wt=!1;const rt=new Sn,Ne=new pe,Ye=new Un,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Et=!1;function lt(){return se===null?Se:1}let j=a;function st(D,W){return n.getContext(D,W)}let Tt,bt,Le,Lt,it,he,O,R,Z,xe,ge,Ce,Pe,de,_e,Oe,X,ve,me,ze,Ue,Be,nt;try{const D={alpha:!0,depth:s,stencil:u,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:g,failIfMajorPerformanceCaveat:_};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Mg}`),n.addEventListener("webglcontextlost",Ke,!1),n.addEventListener("webglcontextrestored",_t,!1),n.addEventListener("webglcontextcreationerror",qe,!1),j===null){const W="webgl2";if(j=st(W,D),j===null)throw st(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ot()}catch(D){throw n.removeEventListener("webglcontextlost",Ke,!1),n.removeEventListener("webglcontextrestored",_t,!1),n.removeEventListener("webglcontextcreationerror",qe,!1),Xt("WebGLRenderer: "+D.message),D}function ot(){Tt=new Tw(j),Tt.init(),Ue=new fD(j,Tt),bt=new hw(j,Tt,e,Ue),Le=new uD(j,Tt),bt.reversedDepthBuffer&&v&&Le.buffers.depth.setReversed(!0),ae=j.createFramebuffer(),G=j.createFramebuffer(),$=j.createFramebuffer(),Lt=new Rw(j),it=new ZN,he=new cD(j,Tt,Le,it,bt,Ue,Lt),O=new Ew(B),R=new wC(j),Be=new fw(j,R),Z=new bw(j,R,Lt,Be),xe=new ww(j,Z,R,Be,Lt),ve=new Cw(j,bt,he),_e=new pw(it),ge=new jN(B,O,Tt,bt,Be,_e),Ce=new _D(B,it),Pe=new QN,de=new iD(Tt),X=new cw(B,O,Le,xe,E,p),Oe=new lD(B,xe,bt),nt=new vD(j,Lt,bt,Le),me=new dw(j,Tt,Lt),ze=new Aw(j,Tt,Lt),Lt.programs=ge.programs,B.capabilities=bt,B.extensions=Tt,B.properties=it,B.renderLists=Pe,B.shadowMap=Oe,B.state=Le,B.info=Lt}M!==ra&&(z=new Dw(M,n.width,n.height,d,s,u));const we=new mD(B,j);this.xr=we,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){const D=Tt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=Tt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(D){D!==void 0&&(Se=D,this.setSize(Me,Ae,!1))},this.getSize=function(D){return D.set(Me,Ae)},this.setSize=function(D,W,fe=!0){if(we.isPresenting){ht("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=D,Ae=W,n.width=Math.floor(D*Se),n.height=Math.floor(W*Se),fe===!0&&(n.style.width=D+"px",n.style.height=W+"px"),z!==null&&z.setSize(n.width,n.height),this.setViewport(0,0,D,W)},this.getDrawingBufferSize=function(D){return D.set(Me*Se,Ae*Se).floor()},this.setDrawingBufferSize=function(D,W,fe){Me=D,Ae=W,Se=fe,n.width=Math.floor(D*fe),n.height=Math.floor(W*fe),this.setViewport(0,0,D,W)},this.setEffects=function(D){if(M===ra){Xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let W=0;W<D.length;W++)if(D[W].isOutputPass===!0){ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(ye)},this.getViewport=function(D){return D.copy(Re)},this.setViewport=function(D,W,fe,re){D.isVector4?Re.set(D.x,D.y,D.z,D.w):Re.set(D,W,fe,re),Le.viewport(ye.copy(Re).multiplyScalar(lt()).round())},this.getScissor=function(D){return D.copy(Ve)},this.setScissor=function(D,W,fe,re){D.isVector4?Ve.set(D.x,D.y,D.z,D.w):Ve.set(D,W,fe,re),Le.scissor(He.copy(Ve).multiplyScalar(lt()).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(D){Le.setScissorTest(gt=D)},this.setOpaqueSort=function(D){De=D},this.setTransparentSort=function(D){Ze=D},this.getClearColor=function(D){return D.copy(X.getClearColor())},this.setClearColor=function(){X.setClearColor(...arguments)},this.getClearAlpha=function(){return X.getClearAlpha()},this.setClearAlpha=function(){X.setClearAlpha(...arguments)},this.clear=function(D=!0,W=!0,fe=!0){let re=0;if(D){let oe=!1;if(se!==null){const Ie=se.texture.format;oe=S.has(Ie)}if(oe){const Ie=se.texture.type,je=T.has(Ie),Fe=X.getClearColor(),ke=X.getClearAlpha(),Je=Fe.r,ct=Fe.g,vt=Fe.b;je?(A[0]=Je,A[1]=ct,A[2]=vt,A[3]=ke,j.clearBufferuiv(j.COLOR,0,A)):(U[0]=Je,U[1]=ct,U[2]=vt,U[3]=ke,j.clearBufferiv(j.COLOR,0,U))}else re|=j.COLOR_BUFFER_BIT}W&&(re|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),fe&&(re|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),re!==0&&j.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),Q=D},this.dispose=function(){n.removeEventListener("webglcontextlost",Ke,!1),n.removeEventListener("webglcontextrestored",_t,!1),n.removeEventListener("webglcontextcreationerror",qe,!1),X.dispose(),Pe.dispose(),de.dispose(),he.dispose(),it.dispose(),O.dispose(),xe.dispose(),Z.dispose(),Be.dispose(),nt.dispose(),ge.dispose(),we.dispose(),we.removeEventListener("sessionstart",wr),we.removeEventListener("sessionend",Hl),Ya.stop()};function Ke(D){D.preventDefault(),by("WebGLRenderer: Context Lost."),q=!0}function _t(){by("WebGLRenderer: Context Restored."),q=!1;const D=Lt.autoReset,W=Oe.enabled,fe=Oe.autoUpdate,re=Oe.needsUpdate,oe=Oe.type;ot(),Lt.autoReset=D,Oe.enabled=W,Oe.autoUpdate=fe,Oe.needsUpdate=re,Oe.type=oe}function qe(D){Xt("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function qt(D){const W=D.target;W.removeEventListener("dispose",qt),hn(W)}function hn(D){Ri(D),it.remove(D)}function Ri(D){const W=it.get(D).programs;W!==void 0&&(W.forEach(function(fe){ge.releaseProgram(fe)}),D.isShaderMaterial&&ge.releaseShaderCache(D))}this.renderBufferDirect=function(D,W,fe,re,oe,Ie){W===null&&(W=ut);const je=oe.isMesh&&oe.matrixWorld.determinantAffine()<0,Fe=yc(D,W,fe,re,oe);Le.setMaterial(re,je);let ke=fe.index,Je=1;if(re.wireframe===!0){if(ke=Z.getWireframeAttribute(fe),ke===void 0)return;Je=2}const ct=fe.drawRange,vt=fe.attributes.position;let Ge=ct.start*Je,Rt=(ct.start+ct.count)*Je;Ie!==null&&(Ge=Math.max(Ge,Ie.start*Je),Rt=Math.min(Rt,(Ie.start+Ie.count)*Je)),ke!==null?(Ge=Math.max(Ge,0),Rt=Math.min(Rt,ke.count)):vt!=null&&(Ge=Math.max(Ge,0),Rt=Math.min(Rt,vt.count));const pn=Rt-Ge;if(pn<0||pn===1/0)return;Be.setup(oe,re,Fe,fe,ke);let Qt,It=me;if(ke!==null&&(Qt=R.get(ke),It=ze,It.setIndex(Qt)),oe.isMesh)re.wireframe===!0?(Le.setLineWidth(re.wireframeLinewidth*lt()),It.setMode(j.LINES)):It.setMode(j.TRIANGLES);else if(oe.isLine){let mn=re.linewidth;mn===void 0&&(mn=1),Le.setLineWidth(mn*lt()),oe.isLineSegments?It.setMode(j.LINES):oe.isLineLoop?It.setMode(j.LINE_LOOP):It.setMode(j.LINE_STRIP)}else oe.isPoints?It.setMode(j.POINTS):oe.isSprite&&It.setMode(j.TRIANGLES);if(oe.isBatchedMesh)if(Tt.get("WEBGL_multi_draw"))It.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{const mn=oe._multiDrawStarts,$e=oe._multiDrawCounts,Bn=oe._multiDrawCount,Gt=ke?R.get(ke).bytesPerElement:1,ja=it.get(re).currentProgram.getUniforms();for(let dt=0;dt<Bn;dt++)ja.setValue(j,"_gl_DrawID",dt),It.render(mn[dt]/Gt,$e[dt])}else if(oe.isInstancedMesh)It.renderInstances(Ge,pn,oe.count);else if(fe.isInstancedBufferGeometry){const mn=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,$e=Math.min(fe.instanceCount,mn);It.renderInstances(Ge,pn,$e)}else It.render(Ge,pn)};function Es(D,W,fe,re){Q!==null&&D.isNodeMaterial&&Q.setObject(re,D),Pt===!0&&_e.setState(D,fe,!1),D.transparent===!0&&D.side===gr&&D.forceSinglePass===!1?(D.side=Si,D.needsUpdate=!0,Dr(D,W,re),D.side=ro,D.needsUpdate=!0,Dr(D,W,re),D.side=gr):Dr(D,W,re)}this.compile=function(D,W,fe=null){fe===null&&(fe=D),Q!==null&&Q.renderStart(D,W,fe),F=de.get(fe),F.init(W),w.push(F),fe.traverseVisible(function(oe){oe.isLight&&oe.layers.test(W.layers)&&(F.pushLight(oe),oe.castShadow&&F.pushShadow(oe))}),D!==fe&&D.traverseVisible(function(oe){oe.isLight&&oe.layers.test(W.layers)&&(F.pushLight(oe),oe.castShadow&&F.pushShadow(oe))}),F.setupLights(),Q!==null&&Q.updateLights(F.state.lightsArray),wt=this.localClippingEnabled,Pt=_e.init(this.clippingPlanes,wt),Pt===!0&&_e.setGlobalState(this.clippingPlanes,W),Q!==null&&Oe.render(F.state.shadowsArray,fe,W);const re=new Set;return D.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;const Ie=oe.material;if(Ie)if(Array.isArray(Ie))for(let je=0;je<Ie.length;je++){const Fe=Ie[je];Es(Fe,fe,W,oe),re.add(Fe)}else Es(Ie,fe,W,oe),re.add(Ie)}),F=w.pop(),Q!==null&&Q.renderEnd(),re},this.compileAsync=function(D,W,fe=null){const re=this.compile(D,W,fe);return new Promise(oe=>{function Ie(){if(re.forEach(function(je){const ke=it.get(je).currentProgram;(ke===void 0||ke.isReady())&&re.delete(je)}),re.size===0){oe(D);return}setTimeout(Ie,10)}Tt.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let la=null;function co(D){la&&la(D)}function wr(){Ya.stop()}function Hl(){Ya.start()}const Ya=new AE;Ya.setAnimationLoop(co),typeof self<"u"&&Ya.setContext(self),this.setAnimationLoop=function(D){la=D,we.setAnimationLoop(D),D===null?Ya.stop():Ya.start()},we.addEventListener("sessionstart",wr),we.addEventListener("sessionend",Hl),this.render=function(D,W){if(W!==void 0&&W.isCamera!==!0){Xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(q===!0)return;Q!==null&&Q.renderStart(D,W);const fe=we.enabled===!0&&we.isPresenting===!0,re=z!==null&&(se===null||fe)&&z.begin(B,se);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(we.cameraAutoUpdate===!0&&we.updateCamera(W),W=we.getCamera()),D.isScene===!0&&D.onBeforeRender(B,D,W,se),F=de.get(D,w.length),F.init(W),F.state.textureUnits=he.getTextureUnits(),w.push(F),rt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?Kt.setFromArrayCamera(W):mt.setFromProjectionMatrix(rt,Ma,W.reversedDepth),wt=this.localClippingEnabled,Pt=_e.init(this.clippingPlanes,wt),P=Pe.get(D,b.length),P.init(),b.push(P),this.info.render.frame++,we.enabled===!0&&we.isPresenting===!0){const je=B.xr.getDepthSensingMesh();je!==null&&fo(je,W,-1/0,B.sortObjects)}fo(D,W,0,B.sortObjects),P.finish(),Q!==null&&Q.updateLights(F.state.lightsArray),B.sortObjects===!0&&P.sort(De,Ze),Et=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,Et&&X.addToRenderList(P,D),this.info.autoReset===!0&&this.info.reset(),Pt===!0&&_e.beginShadows();const oe=F.state.shadowsArray;if(Oe.render(oe,D,W),Pt===!0&&_e.endShadows(),(re&&z.hasRenderPass())===!1){const je=P.opaque,Fe=P.transmissive;if(F.setupLights(),W.isArrayCamera){const ke=W.cameras;if(Fe.length>0)for(let Je=0,ct=ke.length;Je<ct;Je++){const vt=ke[Je];Nr(je,Fe,D,vt)}Et&&X.render(D);for(let Je=0,ct=ke.length;Je<ct;Je++){const vt=ke[Je];ho(P,D,vt,vt.viewport)}}else Fe.length>0&&Nr(je,Fe,D,W),Et&&X.render(D),ho(P,D,W)}se!==null&&k===0&&(he.updateMultisampleRenderTarget(se),he.updateRenderTargetMipmap(se)),re&&z.end(B),D.isScene===!0&&D.onAfterRender(B,D,W),Be.resetDefaultState(),ne=-1,ue=null,w.pop(),w.length>0?(F=w[w.length-1],he.setTextureUnits(F.state.textureUnits),Pt===!0&&_e.setGlobalState(B.clippingPlanes,F.state.camera)):F=null,b.pop(),b.length>0?P=b[b.length-1]:P=null,Q!==null&&Q.renderEnd()};function fo(D,W,fe,re){if(D.visible===!1)return;if(D.layers.test(W.layers)){if(D.isGroup)fe=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(W);else if(D.isLight)F.pushLight(D),D.castShadow&&F.pushShadow(D);else if(D.isSprite){const je=W.isArrayCamera?Kt:mt;if(!D.frustumCulled||D.intersectsFrustum(je)){re&&Ye.setFromMatrixPosition(D.matrixWorld).applyMatrix4(rt);const Fe=xe.update(D),ke=D.material;ke.visible&&P.push(D,Fe,ke,fe,Ye.z,null,W)}}else if(D.isMesh||D.isLine||D.isPoints){const je=W.isArrayCamera?Kt:mt;if(!D.frustumCulled||D.intersectsFrustum(je)){const Fe=xe.update(D),ke=D.material;if(re&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Ye.copy(D.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),Ye.copy(Fe.boundingSphere.center)),Ye.applyMatrix4(D.matrixWorld).applyMatrix4(rt)),Array.isArray(ke)){const Je=Fe.groups;for(let ct=0,vt=Je.length;ct<vt;ct++){const Ge=Je[ct],Rt=ke[Ge.materialIndex];Rt&&Rt.visible&&P.push(D,Fe,Rt,fe,Ye.z,Ge,W)}}else ke.visible&&P.push(D,Fe,ke,fe,Ye.z,null,W)}}}const Ie=D.children;for(let je=0,Fe=Ie.length;je<Fe;je++)fo(Ie[je],W,fe,re)}function ho(D,W,fe,re){const{opaque:oe,transmissive:Ie,transparent:je}=D;F.setupLightsView(fe),Pt===!0&&_e.setGlobalState(B.clippingPlanes,fe),re&&Le.viewport(ye.copy(re)),oe.length>0&&po(oe,W,fe),Ie.length>0&&po(Ie,W,fe),je.length>0&&po(je,W,fe),Le.buffers.depth.setTest(!0),Le.buffers.depth.setMask(!0),Le.buffers.color.setMask(!0),Le.setPolygonOffset(!1)}function Nr(D,W,fe,re){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;if(F.state.transmissionRenderTarget[re.id]===void 0){const Ge=Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float");F.state.transmissionRenderTarget[re.id]=new ka(1,1,{generateMipmaps:!0,type:Ge?qa:ra,minFilter:cs,samples:Math.max(4,bt.samples),stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ft.workingColorSpace})}const Ie=F.state.transmissionRenderTarget[re.id],je=re.viewport||ye;Ie.setSize(je.z*B.transmissionResolutionScale,je.w*B.transmissionResolutionScale);const Fe=B.getRenderTarget(),ke=B.getActiveCubeFace(),Je=B.getActiveMipmapLevel();B.setRenderTarget(Ie),B.getClearColor(L),J=B.getClearAlpha(),J<1&&B.setClearColor(16777215,.5),B.clear(),Et&&X.render(fe);const ct=B.toneMapping;B.toneMapping=xr;const vt=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),F.setupLightsView(re),Pt===!0&&_e.setGlobalState(B.clippingPlanes,re),po(D,fe,re),he.updateMultisampleRenderTarget(Ie),he.updateRenderTargetMipmap(Ie),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let Rt=0,pn=W.length;Rt<pn;Rt++){const Qt=W[Rt],{object:It,geometry:mn,material:$e,group:Bn}=Qt;if($e.side===gr&&It.layers.test(re.layers)){const Gt=$e.side;$e.side=Si,$e.needsUpdate=!0,Gl(It,fe,re,mn,$e,Bn),$e.side=Gt,$e.needsUpdate=!0,Ge=!0}}Ge===!0&&(he.updateMultisampleRenderTarget(Ie),he.updateRenderTargetMipmap(Ie))}B.setRenderTarget(Fe,ke,Je),B.setClearColor(L,J),vt!==void 0&&(re.viewport=vt),B.toneMapping=ct}function po(D,W,fe){const re=W.isScene===!0?W.overrideMaterial:null;for(let oe=0,Ie=D.length;oe<Ie;oe++){const je=D[oe],{object:Fe,geometry:ke,group:Je}=je;let ct=je.material;ct.allowOverride===!0&&re!==null&&(ct=re),Fe.layers.test(fe.layers)&&Gl(Fe,W,fe,ke,ct,Je)}}function Gl(D,W,fe,re,oe,Ie){Q!==null&&oe.isNodeMaterial&&Q.setObject(D,oe),D.onBeforeRender(B,W,fe,re,oe,Ie),D.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),oe.onBeforeRender(B,W,fe,re,D,Ie),oe.transparent===!0&&oe.side===gr&&oe.forceSinglePass===!1?(oe.side=Si,oe.needsUpdate=!0,B.renderBufferDirect(fe,W,re,oe,D,Ie),oe.side=ro,oe.needsUpdate=!0,B.renderBufferDirect(fe,W,re,oe,D,Ie),oe.side=gr):B.renderBufferDirect(fe,W,re,oe,D,Ie),D.onAfterRender(B,W,fe,re,oe,Ie)}function Vl(D){let W=0;for(const fe of D)fe.texture!==null&&W++;return W}function Dr(D,W,fe){W.isScene!==!0&&(W=ut);const re=it.get(D),oe=F.state.lights,Ie=F.state.shadowsArray,je=oe.state.version,Fe=ge.getParameters(D,oe.state,Ie,W,fe,F.state.lightProbeGridArray),ke=ge.getProgramCacheKey(Fe);let Je=re.programs;re.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?W.environment:null,re.fog=W.fog;const ct=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;re.envMap=O.get(D.envMap||re.environment,ct),re.envMapRotation=re.environment!==null&&D.envMap===null?W.environmentRotation:D.envMapRotation,Je===void 0&&(D.addEventListener("dispose",qt),Je=new Map,re.programs=Je,re.programVariants=new Map);let vt=Je.get(ke);if(vt!==void 0){if(re.currentProgram===vt&&re.lightsStateVersion===je)return Xl(D,Fe),vt}else Fe.uniforms=ge.getUniforms(D),Q!==null&&D.isNodeMaterial&&Q.build(D,fe,Fe),D.onBeforeCompile(Fe,B),vt=ge.acquireProgram(Fe,ke),Je.set(ke,vt),re.uniforms=Fe.uniforms;const Ge=re.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Ge.clippingPlanes=_e.uniform),Xl(D,Fe),re.needsLights=On(D),re.lightsStateVersion=je,re.needsLights&&(Ge.ambientLightColor.value=oe.state.ambient,Ge.lightProbe.value=oe.state.probe,Ge.sunLights.value=oe.state.sun,Ge.sunLightShadows.value=oe.state.sunShadow,Ge.directionalLights.value=oe.state.directional,Ge.directionalLightShadows.value=oe.state.directionalShadow,Ge.spotLights.value=oe.state.spot,Ge.spotLightShadows.value=oe.state.spotShadow,Ge.rectAreaLights.value=oe.state.rectArea,Ge.ltc_1.value=oe.state.rectAreaLTC1,Ge.ltc_2.value=oe.state.rectAreaLTC2,Ge.pointLights.value=oe.state.point,Ge.pointLightShadows.value=oe.state.pointShadow,Ge.hemisphereLights.value=oe.state.hemi,Ge.sunShadowMatrix.value=oe.state.sunShadowMatrix,Ge.sunShadowCascade.value=oe.state.sunShadowCascade,Ge.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,Ge.spotLightMatrix.value=oe.state.spotLightMatrix,Ge.spotLightMap.value=oe.state.spotLightMap,Ge.pointShadowMatrix.value=oe.state.pointShadowMatrix),re.numLightProbeGrids=Vl(F.state.lightProbeGridArray),re.currentProgram=vt,re.uniformsList=null,vt}function kl(D,W,fe,re,oe){const Ie=it.get(D),je=Ie.currentProgram.id+","+re+","+oe;let Fe=Ie.programVariants.get(je);return Fe===void 0?(Fe=Dr(D,W,fe),Ie.programVariants.set(je,Fe)):(Ie.currentProgram=Fe,Ie.uniformsList=null,Ie.outputColorSpace=re,Ie.toneMapping=oe),Fe}function mo(D){if(D.uniformsList===null){const W=D.currentProgram.getUniforms();D.uniformsList=Md.seqWithValue(W.seq,D.uniforms)}return D.uniformsList}function Xl(D,W){const fe=it.get(D);fe.outputColorSpace=W.outputColorSpace,fe.batching=W.batching,fe.batchingColor=W.batchingColor,fe.instancing=W.instancing,fe.instancingColor=W.instancingColor,fe.instancingMorph=W.instancingMorph,fe.skinning=W.skinning,fe.morphTargets=W.morphTargets,fe.morphNormals=W.morphNormals,fe.morphColors=W.morphColors,fe.morphTargetsCount=W.morphTargetsCount,fe.numClippingPlanes=W.numClippingPlanes,fe.numIntersection=W.numClipIntersection,fe.vertexAlphas=W.vertexAlphas,fe.vertexTangents=W.vertexTangents,fe.toneMapping=W.toneMapping}function yc(D,W,fe,re,oe){W.isScene!==!0&&(W=ut),he.resetTextureUnits();const Ie=W.fog,je=re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial?W.environment:null,Fe=se===null?B.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Ft.workingColorSpace,ke=re.isMeshStandardMaterial||re.isMeshLambertMaterial&&!re.envMap||re.isMeshPhongMaterial&&!re.envMap,Je=O.get(re.envMap||je,ke),ct=re.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,vt=!!fe.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),Ge=!!fe.morphAttributes.position,Rt=!!fe.morphAttributes.normal,pn=!!fe.morphAttributes.color;let Qt=xr;re.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Qt=B.toneMapping);const It=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,mn=It!==void 0?It.length:0,$e=it.get(re),Bn=F.state.lights;if(Pt===!0&&(wt===!0||D!==ue)){const cn=D===ue&&re.id===ne;_e.setState(re,D,cn)}let Gt=!1,ja=!1;re.version===$e.__version?$e.needsLights&&$e.lightsStateVersion!==Bn.state.version||oe.isBatchedMesh&&$e.batching===!1||!oe.isBatchedMesh&&$e.batching===!0||oe.isBatchedMesh&&$e.batchingColor===!0&&oe._colorsTexture===null||oe.isBatchedMesh&&$e.batchingColor===!1&&oe._colorsTexture!==null||oe.isInstancedMesh&&$e.instancing===!1||!oe.isInstancedMesh&&$e.instancing===!0||oe.isSkinnedMesh&&$e.skinning===!1||!oe.isSkinnedMesh&&$e.skinning===!0||oe.isInstancedMesh&&$e.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&$e.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&$e.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&$e.instancingMorph===!1&&oe.morphTexture!==null||$e.envMap!==Je||re.fog===!0&&$e.fog!==Ie||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==_e.numPlanes||$e.numIntersection!==_e.numIntersection)||$e.vertexAlphas!==ct||$e.vertexTangents!==vt||$e.morphTargets!==Ge||$e.morphNormals!==Rt||$e.morphColors!==pn||$e.morphTargetsCount!==mn||$e.numLightProbeGrids!==Vl(F.state.lightProbeGridArray)?Gt=!0:($e.outputColorSpace!==Fe||$e.toneMapping!==Qt)&&(ja=!0):(Gt=!0,$e.__version=re.version);let dt=$e.currentProgram;(Gt===!0||ja===!0)&&(dt=ja===!0?kl(re,W,oe,Fe,Qt):Dr(re,W,oe),Q&&re.isNodeMaterial&&Q.onUpdateProgram(re,dt,$e));let Ts=!1,Ci=!1,Wi=!1;const xt=dt.getUniforms(),Wt=$e.uniforms;if(Le.useProgram(dt.program)&&(Ts=!0,Ci=!0,Wi=!0),re.id!==ne&&(ne=re.id,Ci=!0),Ts||ue!==D){Le.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),xt.setValue(j,"projectionMatrix",D.projectionMatrix),xt.setValue(j,"viewMatrix",D.matrixWorldInverse);const yn=xt.map.cameraPosition;yn!==void 0&&yn.setValue(j,Ne.setFromMatrixPosition(D.matrixWorld)),bt.logarithmicDepthBuffer&&xt.setValue(j,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&xt.setValue(j,"isOrthographic",D.isOrthographicCamera===!0),ue!==D&&(ue=D,Ci=!0,Wi=!0)}if($e.needsLights&&(Bn.state.sunShadowMap.length>0&&xt.setValue(j,"sunShadowMap",Bn.state.sunShadowMap,he),Bn.state.directionalShadowMap.length>0&&xt.setValue(j,"directionalShadowMap",Bn.state.directionalShadowMap,he),Bn.state.spotShadowMap.length>0&&xt.setValue(j,"spotShadowMap",Bn.state.spotShadowMap,he),Bn.state.pointShadowMap.length>0&&xt.setValue(j,"pointShadowMap",Bn.state.pointShadowMap,he)),oe.isSkinnedMesh){xt.setOptional(j,oe,"bindMatrix"),xt.setOptional(j,oe,"bindMatrixInverse");const cn=oe.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),xt.setValue(j,"boneTexture",cn.boneTexture,he))}oe.isBatchedMesh&&(xt.setOptional(j,oe,"batchingTexture"),xt.setValue(j,"batchingTexture",oe._matricesTexture,he),xt.setOptional(j,oe,"batchingIdTexture"),xt.setValue(j,"batchingIdTexture",oe._indirectTexture,he),xt.setOptional(j,oe,"batchingColorTexture"),oe._colorsTexture!==null&&xt.setValue(j,"batchingColorTexture",oe._colorsTexture,he));const fi=fe.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&ve.update(oe,fe,dt),(Ci||$e.receiveShadow!==oe.receiveShadow)&&($e.receiveShadow=oe.receiveShadow,xt.setValue(j,"receiveShadow",oe.receiveShadow)),(re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial)&&re.envMap===null&&W.environment!==null&&(Wt.envMapIntensity.value=W.environmentIntensity),Wt.dfgLUT!==void 0&&(Wt.dfgLUT.value=SD()),Ci){if(xt.setValue(j,"toneMappingExposure",B.toneMappingExposure),$e.needsLights&&ua(Wt,Wi),Ie&&re.fog===!0&&Ce.refreshFogUniforms(Wt,Ie),Ce.refreshMaterialUniforms(Wt,re,Se,Ae,F.state.transmissionRenderTarget[D.id]),$e.needsLights&&$e.numLightProbeGrids>0){const cn=C;let yn=0;for(const Yi of F.state.lightProbeGridArray)Yi.texture!==null&&(cn.textures[yn]=Yi.texture,cn.min[yn]=Yi.boundingBox.min,cn.max[yn]=Yi.boundingBox.max,cn.resolution[yn]=Yi.resolution,yn++);for(const Yi in cn)cn[Yi].length=yn;Wt.probesSH.value=cn.textures,Wt.probesMin.value=cn.min,Wt.probesMax.value=cn.max,Wt.probesResolution.value=cn.resolution}Md.upload(j,mo($e),Wt,he)}if(re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(Md.upload(j,mo($e),Wt,he),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&xt.setValue(j,"center",oe.center),xt.setValue(j,"modelViewMatrix",oe.modelViewMatrix),xt.setValue(j,"normalMatrix",oe.normalMatrix),xt.setValue(j,"modelMatrix",oe.matrixWorld),re.uniformsGroups!==void 0){const cn=re.uniformsGroups;for(let yn=0,Yi=cn.length;yn<Yi;yn++){const Mc=cn[yn];nt.update(Mc,dt),nt.bind(Mc,dt)}}return dt}function ua(D,W){D.ambientLightColor.needsUpdate=W,D.lightProbe.needsUpdate=W,D.sunLights.needsUpdate=W,D.sunLightShadows.needsUpdate=W,D.directionalLights.needsUpdate=W,D.directionalLightShadows.needsUpdate=W,D.pointLights.needsUpdate=W,D.pointLightShadows.needsUpdate=W,D.spotLights.needsUpdate=W,D.spotLightShadows.needsUpdate=W,D.rectAreaLights.needsUpdate=W,D.hemisphereLights.needsUpdate=W}function On(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(D,W,fe){const re=it.get(D);re.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),it.get(D.texture).__webglTexture=W,it.get(D.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:fe,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,W){const fe=it.get(D);fe.__webglFramebuffer=W,fe.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(D,W=0,fe=0){se=D,V=W,k=fe;let re=null,oe=!1,Ie=!1;if(D){const Fe=it.get(D);if(Fe.__useDefaultFramebuffer!==void 0){Le.bindFramebuffer(j.FRAMEBUFFER,Fe.__webglFramebuffer),ye.copy(D.viewport),He.copy(D.scissor),et=D.scissorTest,Le.viewport(ye),Le.scissor(He),Le.setScissorTest(et),ne=-1;return}else if(Fe.__webglFramebuffer===void 0)he.setupRenderTarget(D);else if(Fe.__hasExternalTextures)he.rebindTextures(D,it.get(D.texture).__webglTexture,it.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const ct=D.depthTexture;if(Fe.__boundDepthTexture!==ct){if(ct!==null&&it.has(ct)&&(D.width!==ct.image.width||D.height!==ct.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(D)}}const ke=D.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Ie=!0);const Je=it.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Je[W])?re=Je[W][fe]:re=Je[W],oe=!0):D.samples>0&&he.useMultisampledRTT(D)===!1?re=it.get(D).__webglMultisampledFramebuffer:Array.isArray(Je)?re=Je[fe]:re=Je,ye.copy(D.viewport),He.copy(D.scissor),et=D.scissorTest}else ye.copy(Re).multiplyScalar(Se).floor(),He.copy(Ve).multiplyScalar(Se).floor(),et=gt;if(fe!==0&&(re=ae),Le.bindFramebuffer(j.FRAMEBUFFER,re)&&Le.drawBuffers(D,re),Le.viewport(ye),Le.scissor(He),Le.setScissorTest(et),oe){const Fe=it.get(D.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+W,Fe.__webglTexture,fe)}else if(Ie){const Fe=W;for(let ke=0;ke<D.textures.length;ke++){const Je=it.get(D.textures[ke]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+ke,Je.__webglTexture,fe,Fe)}}else if(D!==null&&fe!==0){const Fe=it.get(D.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Fe.__webglTexture,fe)}ne=-1};function qn(D){const W=it.get(D);return(W.__readFormat!==D.format||W.__readType!==D.type)&&(W.__readFormat=D.format,W.__readType=D.type,W.__formatReadable=bt.textureFormatReadable(D.format),W.__typeReadable=bt.textureTypeReadable(D.type)),W}this.readRenderTargetPixels=function(D,W,fe,re,oe,Ie,je,Fe=0){if(!(D&&D.isWebGLRenderTarget)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=it.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&je!==void 0&&(ke=ke[je],Array.isArray(ke)&&(ke=ke[0])),ke){Le.bindFramebuffer(j.FRAMEBUFFER,ke);try{const Je=D.textures[Fe],ct=Je.format,vt=Je.type;D.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Fe);const Ge=qn(Je);if(Ge.__formatReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ge.__typeReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=D.width-re&&fe>=0&&fe<=D.height-oe&&j.readPixels(W,fe,re,oe,Ue.convert(ct),Ue.convert(vt),Ie)}finally{const Je=se!==null?it.get(se).__webglFramebuffer:null;Le.bindFramebuffer(j.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(D,W,fe,re,oe,Ie,je,Fe=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=it.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&je!==void 0&&(ke=ke[je],Array.isArray(ke)&&(ke=ke[0])),ke)if(W>=0&&W<=D.width-re&&fe>=0&&fe<=D.height-oe){Le.bindFramebuffer(j.FRAMEBUFFER,ke);const Je=D.textures[Fe],ct=Je.format,vt=Je.type;D.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Fe);const Ge=qn(Je);if(Ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Rt=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,Rt),j.bufferData(j.PIXEL_PACK_BUFFER,Ie.byteLength,j.STREAM_READ),j.readPixels(W,fe,re,oe,Ue.convert(ct),Ue.convert(vt),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null);const pn=se!==null?it.get(se).__webglFramebuffer:null;Le.bindFramebuffer(j.FRAMEBUFFER,pn);const Qt=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await FR(j,Qt,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,Rt),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,Ie),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer(Rt),j.deleteSync(Qt),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,W=null,fe=0){const re=Math.pow(2,-fe),oe=Math.floor(D.image.width*re),Ie=Math.floor(D.image.height*re),je=W!==null?W.x:0,Fe=W!==null?W.y:0;he.setTexture2D(D,0),j.copyTexSubImage2D(j.TEXTURE_2D,fe,0,0,je,Fe,oe,Ie),Le.unbindTexture()},this.copyTextureToTexture=function(D,W,fe=null,re=null,oe=0,Ie=0){let je,Fe,ke,Je,ct,vt,Ge,Rt,pn;const Qt=D.isCompressedTexture?D.mipmaps[Ie]:D.image;if(fe!==null)je=fe.max.x-fe.min.x,Fe=fe.max.y-fe.min.y,ke=fe.isBox3?fe.max.z-fe.min.z:1,Je=fe.min.x,ct=fe.min.y,vt=fe.isBox3?fe.min.z:0;else{const xt=Math.pow(2,-oe);je=Math.floor(Qt.width*xt),Fe=Math.floor(Qt.height*xt),D.isDataArrayTexture?ke=Qt.depth:D.isData3DTexture?ke=Math.floor(Qt.depth*xt):ke=1,Je=0,ct=0,vt=0}re!==null?(Ge=re.x,Rt=re.y,pn=re.z):(Ge=0,Rt=0,pn=0);const It=Ue.convert(W.format),mn=Ue.convert(W.type);let $e;W.isData3DTexture?(he.setTexture3D(W,0),$e=j.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(he.setTexture2DArray(W,0),$e=j.TEXTURE_2D_ARRAY):(he.setTexture2D(W,0),$e=j.TEXTURE_2D),Le.activeTexture(j.TEXTURE0),Le.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,W.flipY),Le.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Le.pixelStorei(j.UNPACK_ALIGNMENT,W.unpackAlignment);const Bn=Le.getParameter(j.UNPACK_ROW_LENGTH),Gt=Le.getParameter(j.UNPACK_IMAGE_HEIGHT),ja=Le.getParameter(j.UNPACK_SKIP_PIXELS),dt=Le.getParameter(j.UNPACK_SKIP_ROWS),Ts=Le.getParameter(j.UNPACK_SKIP_IMAGES);Le.pixelStorei(j.UNPACK_ROW_LENGTH,Qt.width),Le.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Qt.height),Le.pixelStorei(j.UNPACK_SKIP_PIXELS,Je),Le.pixelStorei(j.UNPACK_SKIP_ROWS,ct),Le.pixelStorei(j.UNPACK_SKIP_IMAGES,vt);const Ci=D.isDataArrayTexture||D.isData3DTexture,Wi=W.isDataArrayTexture||W.isData3DTexture;if(D.isDepthTexture){const xt=it.get(D),Wt=it.get(W),fi=it.get(xt.__renderTarget),cn=it.get(Wt.__renderTarget);Le.bindFramebuffer(j.READ_FRAMEBUFFER,fi.__webglFramebuffer),Le.bindFramebuffer(j.DRAW_FRAMEBUFFER,cn.__webglFramebuffer);for(let yn=0;yn<ke;yn++)Ci&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,it.get(D).__webglTexture,oe,vt+yn),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,it.get(W).__webglTexture,Ie,pn+yn)),j.blitFramebuffer(Je,ct,Je+je,ct+Fe,Ge,Rt,Ge+je,Rt+Fe,j.DEPTH_BUFFER_BIT,j.NEAREST);Le.bindFramebuffer(j.READ_FRAMEBUFFER,null),Le.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(oe!==0||D.isRenderTargetTexture||it.has(D)){const xt=it.get(D),Wt=it.get(W);Le.bindFramebuffer(j.READ_FRAMEBUFFER,G),Le.bindFramebuffer(j.DRAW_FRAMEBUFFER,$);for(let fi=0;fi<ke;fi++)Ci?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,xt.__webglTexture,oe,vt+fi):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,xt.__webglTexture,oe),Wi?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Wt.__webglTexture,Ie,pn+fi):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Wt.__webglTexture,Ie),oe!==0?j.blitFramebuffer(Je,ct,Je+je,ct+Fe,Ge,Rt,Ge+je,Rt+Fe,j.COLOR_BUFFER_BIT,j.NEAREST):Wi?j.copyTexSubImage3D($e,Ie,Ge,Rt,pn+fi,Je,ct,je,Fe):j.copyTexSubImage2D($e,Ie,Ge,Rt,Je,ct,je,Fe);Le.bindFramebuffer(j.READ_FRAMEBUFFER,null),Le.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else Wi?D.isDataTexture||D.isData3DTexture?j.texSubImage3D($e,Ie,Ge,Rt,pn,je,Fe,ke,It,mn,Qt.data):W.isCompressedArrayTexture?j.compressedTexSubImage3D($e,Ie,Ge,Rt,pn,je,Fe,ke,It,Qt.data):j.texSubImage3D($e,Ie,Ge,Rt,pn,je,Fe,ke,It,mn,Qt):D.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,Ie,Ge,Rt,je,Fe,It,mn,Qt.data):D.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,Ie,Ge,Rt,Qt.width,Qt.height,It,Qt.data):j.texSubImage2D(j.TEXTURE_2D,Ie,Ge,Rt,je,Fe,It,mn,Qt);Le.pixelStorei(j.UNPACK_ROW_LENGTH,Bn),Le.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Gt),Le.pixelStorei(j.UNPACK_SKIP_PIXELS,ja),Le.pixelStorei(j.UNPACK_SKIP_ROWS,dt),Le.pixelStorei(j.UNPACK_SKIP_IMAGES,Ts),Ie===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&j.generateMipmap($e),Le.unbindTexture()},this.initRenderTarget=function(D){it.get(D).__webglFramebuffer===void 0&&he.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?he.setTextureCube(D,0):D.isData3DTexture?he.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?he.setTexture2DArray(D,0):he.setTexture2D(D,0),Le.unbindTexture()},this.resetState=function(){V=0,k=0,se=null,Le.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ma}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=Ft._getDrawingBufferColorSpace(e),n.unpackColorSpace=Ft._getUnpackColorSpace()}}function pr(o){if(o===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return o}function zE(o,e){o.prototype=Object.create(e.prototype),o.prototype.constructor=o,o.__proto__=e}var ki={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},nc={duration:.5,overwrite:!1,delay:0},zg,ei,dn,sa=1e8,an=1/sa,ag=Math.PI*2,yD=ag/4,MD=0,BE=Math.sqrt,ED=Math.cos,TD=Math.sin,Xn=function(e){return typeof e=="string"},Tn=function(e){return typeof e=="function"},br=function(e){return typeof e=="number"},Bg=function(e){return typeof e>"u"},Wa=function(e){return typeof e=="object"},Mi=function(e){return e!==!1},Hg=function(){return typeof window<"u"},hd=function(e){return Tn(e)||Xn(e)},HE=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},ri=Array.isArray,bD=/random\([^)]+\)/g,AD=/,\s*/g,_M=/(?:-?\.?\d|\.)+/gi,GE=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,xl=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,t0=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,VE=/[+-]=-?[.\d]+/,RD=/[^,'"\[\]\s]+/gi,CD=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,vn,Ia,rg,Gg,Xi={},Od={},kE,XE=function(e){return(Od=Ll(e,Xi))&&Ai},Vg=function(e,n){return console.warn("Invalid property",e,"set to",n,"Missing plugin? gsap.registerPlugin()")},ic=function(e,n){return!n&&console.warn(e)},qE=function(e,n){return e&&(Xi[e]=n)&&Od&&(Od[e]=n)||Xi},ac=function(){return 0},wD={suppressEvents:!0,isStart:!0,kill:!1},Ed={suppressEvents:!0,kill:!1},ND={suppressEvents:!0},kg={},ms=[],sg={},WE,Bi={},n0={},vM=30,Td=[],Xg="",qg=function(e){var n=e[0],a,s;if(Wa(n)||Tn(n)||(e=[e]),!(a=(n._gsap||{}).harness)){for(s=Td.length;s--&&!Td[s].targetTest(n););a=Td[s]}for(s=e.length;s--;)e[s]&&(e[s]._gsap||(e[s]._gsap=new p1(e[s],a)))||e.splice(s,1);return e},to=function(e){return e._gsap||qg(oa(e))[0]._gsap},YE=function(e,n,a){return(a=e[n])&&Tn(a)?e[n]():Bg(a)&&e.getAttribute&&e.getAttribute(n)||a},Ei=function(e,n){return(e=e.split(",")).forEach(n)||e},An=function(e){return Math.round(e*1e5)/1e5||0},_n=function(e){return Math.round(e*1e7)/1e7||0},El=function(e,n){var a=n.charAt(0),s=parseFloat(n.substr(2));return e=parseFloat(e),a==="+"?e+s:a==="-"?e-s:a==="*"?e*s:e/s},DD=function(e,n){for(var a=n.length,s=0;e.indexOf(n[s])<0&&++s<a;);return s<a},Pd=function(){var e=ms.length,n=ms.slice(0),a,s;for(sg={},ms.length=0,a=0;a<e;a++)s=n[a],s&&s._lazy&&(s.render(s._lazy[0],s._lazy[1],!0)._lazy=0)},Wg=function(e){return!!(e._initted||e._startAt||e.add)},jE=function(e,n,a,s){ms.length&&!ei&&Pd(),e.render(n,a,!!(ei&&n<0&&Wg(e))),ms.length&&!ei&&Pd()},ZE=function(e){var n=parseFloat(e);return(n||n===0)&&(e+"").match(RD).length<2?n:Xn(e)?e.trim():e},KE=function(e){return e},qi=function(e,n){for(var a in n)a in e||(e[a]=n[a]);return e},LD=function(e){return function(n,a){for(var s in a)s in n||s==="duration"&&e||s==="ease"||(n[s]=a[s])}},Ll=function(e,n){for(var a in n)e[a]=n[a];return e},xM=function o(e,n){for(var a in n)a!=="__proto__"&&a!=="constructor"&&a!=="prototype"&&(e[a]=Wa(n[a])?o(e[a]||(e[a]={}),n[a]):n[a]);return e},Id=function(e,n){var a={},s;for(s in e)s in n||(a[s]=e[s]);return a},ju=function(e){var n=e.parent||vn,a=e.keyframes?LD(ri(e.keyframes)):qi;if(Mi(e.inherit))for(;n;)a(e,n.vars.defaults),n=n.parent||n._dp;return e},UD=function(e,n){for(var a=e.length,s=a===n.length;s&&a--&&e[a]===n[a];);return a<0},QE=function(e,n,a,s,u){var c=e[s],d;if(u)for(d=n[u];c&&c[u]>d;)c=c._prev;return c?(n._next=c._next,c._next=n):(n._next=e[a],e[a]=n),n._next?n._next._prev=n:e[s]=n,n._prev=c,n.parent=n._dp=e,n},Wd=function(e,n,a,s){a===void 0&&(a="_first"),s===void 0&&(s="_last");var u=n._prev,c=n._next;u?u._next=c:e[a]===n&&(e[a]=c),c?c._prev=u:e[s]===n&&(e[s]=u),n._next=n._prev=n.parent=null},xs=function(e,n){e.parent&&(!n||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},no=function(e,n){if(e&&(!n||n._end>e._dur||n._start<0))for(var a=e;a;)a._dirty=1,a=a.parent;return e},OD=function(e){for(var n=e.parent;n&&n.parent;)n._dirty=1,n.totalDuration(),n=n.parent;return e},og=function(e,n,a,s){return e._startAt&&(ei?e._startAt.revert(Ed):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(n,!0,s))},PD=function o(e){return!e||e._ts&&o(e.parent)},SM=function(e){return e._repeat?Ul(e._tTime,e=e.duration()+e._rDelay)*e:0},Ul=function(e,n){var a=Math.floor(e=_n(e/n));return e&&a===e?a-1:a},Fd=function(e,n){return(e-n._start)*n._ts+(n._ts>=0?0:n._dirty?n.totalDuration():n._tDur)},Yd=function(e){return e._end=_n(e._start+(e._tDur/Math.abs(e._ts||e._rts||an)||0))},jd=function(e,n){var a=e._dp;return a&&a.smoothChildTiming&&e._ts&&(e._start=_n(a._time-(e._ts>0?n/e._ts:((e._dirty?e.totalDuration():e._tDur)-n)/-e._ts)),Yd(e),a._dirty||no(a,e)),e},JE=function(e,n){var a;if((n._time||!n._dur&&n._initted||n._start<e._time&&(n._dur||!n.add))&&(a=Fd(e.rawTime(),n),(!n._dur||xc(0,n.totalDuration(),a)-n._tTime>an)&&n.render(a,!0)),no(e,n)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(a=e;a._dp;)a.rawTime()>=0&&a.totalTime(a._tTime),a=a._dp;e._zTime=-an}},Ba=function(e,n,a,s){return n.parent&&xs(n),n._start=_n((br(a)?a:!a&&zd(n)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:a||e!==vn?aa(e,a,n):e._time)+n._delay),n._end=_n(n._start+(n.totalDuration()/Math.abs(n.timeScale())||0)),QE(e,n,"_first","_last",e._sort?"_start":0),zd(n)||(e._recent=n),s||JE(e,n),e._ts<0&&jd(e,e._tTime),e},$E=function(e,n){return(Xi.ScrollTrigger||Vg("scrollTrigger",n))&&Xi.ScrollTrigger.create(n,e)},e1=function(e,n,a,s,u){if(jg(e,n,u),!e._initted)return 1;if(!a&&e._pt&&!ei&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&WE!==Hi.frame)return ms.push(e),e._lazy=[u,s],1},ID=function o(e){var n=e.parent;return n&&n._ts&&n._initted&&!n._lock&&(n.rawTime()<0||o(n))},zd=function(e){var n=e.data;return n==="isFromStart"||n==="isStart"},FD=function(e,n,a,s){var u=e.ratio,c=n<0||!n&&(!e._start&&ID(e)&&!(!e._initted&&zd(e))||(e._ts<0||e._dp._ts<0)&&!zd(e))?0:1,d=e._rDelay,p=0,m,g,_;if(d&&e._repeat&&(p=xc(0,e._tDur,n),g=Ul(p,d),e._yoyo&&g&1&&(c=1-c),g!==Ul(e._tTime,d)&&(u=1-c,e.vars.repeatRefresh&&e._initted&&e.invalidate())),c!==u||ei||s||e._zTime===an||!n&&e._zTime){if(!e._initted&&e1(e,n,s,a,p))return;for(_=e._zTime,e._zTime=n||(a?an:0),a||(a=n&&!_),e.ratio=c,e._from&&(c=1-c),e._time=0,e._tTime=p,m=e._pt;m;)m.r(c,m.d),m=m._next;n<0&&og(e,n,a,!0),e._onUpdate&&!a&&Gi(e,"onUpdate"),p&&e._repeat&&!a&&e.parent&&Gi(e,"onRepeat"),(n>=e._tDur||n<0)&&e.ratio===c&&(c&&xs(e,1),!a&&!ei&&(Gi(e,c?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=n)},zD=function(e,n,a){var s;if(a>n)for(s=e._first;s&&s._start<=a;){if(s.data==="isPause"&&s._start>n)return s;s=s._next}else for(s=e._last;s&&s._start>=a;){if(s.data==="isPause"&&s._start<n)return s;s=s._prev}},Ol=function(e,n,a,s){var u=e._repeat,c=_n(n)||0,d=e._tTime/e._tDur;return d&&!s&&(e._time*=c/e._dur),e._dur=c,e._tDur=u?u<0?1e10:_n(c*(u+1)+e._rDelay*u):c,d>0&&!s&&jd(e,e._tTime=e._tDur*d),e.parent&&Yd(e),a||no(e.parent,e),e},yM=function(e){return e instanceof vi?no(e):Ol(e,e._dur)},BD={_start:0,endTime:ac,totalDuration:ac},aa=function o(e,n,a){var s=e.labels,u=e._recent||BD,c=e.duration()>=sa?u.endTime(!1):e._dur,d,p,m;return Xn(n)&&(isNaN(n)||n in s)?(p=n.charAt(0),m=n.substr(-1)==="%",d=n.indexOf("="),p==="<"||p===">"?(d>=0&&(n=n.replace(/=/,"")),(p==="<"?u._start:u.endTime(u._repeat>=0))+(parseFloat(n.substr(1))||0)*(m?(d<0?u:a).totalDuration()/100:1)):d<0?(n in s||(s[n]=c),s[n]):(p=parseFloat(n.charAt(d-1)+n.substr(d+1)),m&&a&&(p=p/100*(ri(a)?a[0]:a).totalDuration()),d>1?o(e,n.substr(0,d-1),a)+p:c+p)):n==null?c:+n},Zu=function(e,n,a){var s=br(n[1]),u=(s?2:1)+(e<2?0:1),c=n[u],d,p;if(s&&(c.duration=n[1]),c.parent=a,e){for(d=c,p=a;p&&!("immediateRender"in d);)d=p.vars.defaults||{},p=Mi(p.vars.inherit)&&p.parent;c.immediateRender=Mi(d.immediateRender),e<2?c.runBackwards=1:c.startAt=n[u-1]}return new Ln(n[0],c,n[u+1])},Ms=function(e,n){return e||e===0?n(e):n},xc=function(e,n,a){return a<e?e:a>n?n:a},ai=function(e,n){return!Xn(e)||!(n=CD.exec(e))?"":n[1]},HD=function(e,n,a){return Ms(a,function(s){return xc(e,n,s)})},lg=[].slice,t1=function(e,n){return e&&Wa(e)&&"length"in e&&(!n&&!e.length||e.length-1 in e&&Wa(e[0]))&&!e.nodeType&&e!==Ia},GD=function(e,n,a){return a===void 0&&(a=[]),e.forEach(function(s){var u;return Xn(s)&&!n||t1(s,1)?(u=a).push.apply(u,oa(s)):a.push(s)})||a},oa=function(e,n,a){return dn&&!n&&dn.selector?dn.selector(e):Xn(e)&&!a&&(rg||!Pl())?lg.call((n||Gg).querySelectorAll(e),0):ri(e)?GD(e,a):t1(e)?lg.call(e,0):e?[e]:[]},ug=function(e){return e=oa(e)[0]||ic("Invalid scope")||{},function(n){var a=e.current||e.nativeElement||e;return oa(n,a.querySelectorAll?a:a===e?ic("Invalid scope")||Gg.createElement("div"):e)}},n1=function(e){return e.sort(function(){return .5-Math.random()})},i1=function(e){if(Tn(e))return e;var n=Wa(e)?e:{each:e},a=io(n.ease),s=n.from||0,u=parseFloat(n.base)||0,c={},d=s>0&&s<1,p=isNaN(s)||d,m=n.axis,g=s,_=s;return Xn(s)?g=_={center:.5,edges:.5,end:1}[s]||0:!d&&p&&(g=s[0],_=s[1]),function(v,x,E){var M=(E||n).length,S=c[M],T,A,U,C,P,F,b,w,z;if(!S){if(z=n.grid==="auto"?0:(n.grid||[1,sa])[1],!z){for(b=-sa;b<(b=E[z++].getBoundingClientRect().left)&&z<M;);z<M&&z--}for(S=c[M]=[],T=p?Math.min(z,M)*g-.5:s%z,A=z===sa?0:p?M*_/z-.5:s/z|0,b=0,w=sa,F=0;F<M;F++)U=F%z-T,C=A-(F/z|0),S[F]=P=m?Math.abs(m==="y"?C:U):BE(U*U+C*C),P>b&&(b=P),P<w&&(w=P);s==="random"&&n1(S),S.max=b-w,S.min=w,S.v=M=(parseFloat(n.amount)||parseFloat(n.each)*(z>M?M-1:m?m==="y"?M/z:z:Math.max(z,M/z))||0)*(s==="edges"?-1:1),S.b=M<0?u-M:u,S.u=ai(n.amount||n.each)||0,a=a&&M<0?eL(a):a}return M=(S[v]-S.min)/S.max||0,_n(S.b+(a?a(M):M)*S.v)+S.u}},cg=function(e){var n=Math.pow(10,((e+"").split(".")[1]||"").length);return function(a){var s=_n(Math.round(parseFloat(a)/e)*e*n);return(s-s%1)/n+(br(a)?0:ai(a))}},a1=function(e,n){var a=ri(e),s,u;return!a&&Wa(e)&&(s=a=e.radius||sa,e.values?(e=oa(e.values),(u=!br(e[0]))&&(s*=s)):e=cg(e.increment)),Ms(n,a?Tn(e)?function(c){return u=e(c),Math.abs(u-c)<=s?u:c}:function(c){for(var d=parseFloat(u?c.x:c),p=parseFloat(u?c.y:0),m=sa,g=0,_=e.length,v,x;_--;)u?(v=e[_].x-d,x=e[_].y-p,v=v*v+x*x):v=Math.abs(e[_]-d),v<m&&(m=v,g=_);return g=!s||m<=s?e[g]:c,u||g===c||br(c)?g:g+ai(c)}:cg(e))},r1=function(e,n,a,s){return Ms(ri(e)?!n:a===!0?!!(a=0):!s,function(){return ri(e)?e[~~(Math.random()*e.length)]:(a=a||1e-5)&&(s=a<1?Math.pow(10,(a+"").length-2):1)&&Math.floor(Math.round((e-a/2+Math.random()*(n-e+a*.99))/a)*a*s)/s})},VD=function(){for(var e=arguments.length,n=new Array(e),a=0;a<e;a++)n[a]=arguments[a];return function(s){return n.reduce(function(u,c){return c(u)},s)}},kD=function(e,n){return function(a){return e(parseFloat(a))+(n||ai(a))}},XD=function(e,n,a){return o1(e,n,0,1,a)},s1=function(e,n,a){return Ms(a,function(s){return e[~~n(s)]})},qD=function o(e,n,a){var s=n-e;return ri(e)?s1(e,o(0,e.length),n):Ms(a,function(u){return(s+(u-e)%s)%s+e})},WD=function o(e,n,a){var s=n-e,u=s*2;return ri(e)?s1(e,o(0,e.length-1),n):Ms(a,function(c){return c=(u+(c-e)%u)%u||0,e+(c>s?u-c:c)})},rc=function(e){return e.replace(bD,function(n){var a=n.indexOf("[")+1,s=n.substring(a||7,a?n.indexOf("]"):n.length-1).split(AD);return r1(a?s:+s[0],a?0:+s[1],+s[2]||1e-5)})},o1=function(e,n,a,s,u){var c=n-e,d=s-a;return Ms(u,function(p){return a+((p-e)/c*d||0)})},YD=function o(e,n,a,s){var u=isNaN(e+n)?0:function(x){return(1-x)*e+x*n};if(!u){var c=Xn(e),d={},p,m,g,_,v;if(a===!0&&(s=1)&&(a=null),c)e={p:e},n={p:n};else if(ri(e)&&!ri(n)){for(g=[],_=e.length,v=_-2,m=1;m<_;m++)g.push(o(e[m-1],e[m]));_--,u=function(E){E*=_;var M=Math.min(v,~~E);return g[M](E-M)},a=n}else s||(e=Ll(ri(e)?[]:{},e));if(!g){for(p in n)Yg.call(d,e,p,"get",n[p]);u=function(E){return Qg(E,d)||(c?e.p:e)}}}return Ms(a,u)},MM=function(e,n,a){var s=e.labels,u=sa,c,d,p;for(c in s)d=s[c]-n,d<0==!!a&&d&&u>(d=Math.abs(d))&&(p=c,u=d);return p},Gi=function(e,n,a){var s=e.vars,u=s[n],c=dn,d=e._ctx,p,m,g;if(u)return p=s[n+"Params"],m=s.callbackScope||e,a&&ms.length&&Pd(),d&&(dn=d),g=p?u.apply(m,p):u.call(m),dn=c,g},ku=function(e){return xs(e),e.scrollTrigger&&e.scrollTrigger.kill(!!ei),e.progress()<1&&Gi(e,"onInterrupt"),e},Sl,l1=[],u1=function(e){if(e)if(e=!e.name&&e.default||e,Hg()||e.headless){var n=e.name,a=Tn(e),s=n&&!a&&e.init?function(){this._props=[]}:e,u={init:ac,render:Qg,add:Yg,kill:cL,modifier:uL,rawVars:0},c={targetTest:0,get:0,getSetter:Kg,aliases:{},register:0};if(Pl(),e!==s){if(Bi[n])return;qi(s,qi(Id(e,u),c)),Ll(s.prototype,Ll(u,Id(e,c))),Bi[s.prop=n]=s,e.targetTest&&(Td.push(s),kg[n]=1),n=(n==="css"?"CSS":n.charAt(0).toUpperCase()+n.substr(1))+"Plugin"}qE(n,s),e.register&&e.register(Ai,s,Ti)}else l1.push(e)},on=255,Xu={aqua:[0,on,on],lime:[0,on,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,on],navy:[0,0,128],white:[on,on,on],olive:[128,128,0],yellow:[on,on,0],orange:[on,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[on,0,0],pink:[on,192,203],cyan:[0,on,on],transparent:[on,on,on,0]},i0=function(e,n,a){return e+=e<0?1:e>1?-1:0,(e*6<1?n+(a-n)*e*6:e<.5?a:e*3<2?n+(a-n)*(2/3-e)*6:n)*on+.5|0},c1=function(e,n,a){var s=e?br(e)?[e>>16,e>>8&on,e&on]:0:Xu.black,u,c,d,p,m,g,_,v,x,E;if(!s){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Xu[e])s=Xu[e];else if(e.charAt(0)==="#"){if(e.length<6&&(u=e.charAt(1),c=e.charAt(2),d=e.charAt(3),e="#"+u+u+c+c+d+d+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return s=parseInt(e.substr(1,6),16),[s>>16,s>>8&on,s&on,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),s=[e>>16,e>>8&on,e&on]}else if(e.substr(0,3)==="hsl"){if(s=E=e.match(_M),!n)p=+s[0]%360/360,m=+s[1]/100,g=+s[2]/100,c=g<=.5?g*(m+1):g+m-g*m,u=g*2-c,s.length>3&&(s[3]*=1),s[0]=i0(p+1/3,u,c),s[1]=i0(p,u,c),s[2]=i0(p-1/3,u,c);else if(~e.indexOf("="))return s=e.match(GE),a&&s.length<4&&(s[3]=1),s}else s=e.match(_M)||Xu.transparent;s=s.map(Number)}return n&&!E&&(u=s[0]/on,c=s[1]/on,d=s[2]/on,_=Math.max(u,c,d),v=Math.min(u,c,d),g=(_+v)/2,_===v?p=m=0:(x=_-v,m=g>.5?x/(2-_-v):x/(_+v),p=_===u?(c-d)/x+(c<d?6:0):_===c?(d-u)/x+2:(u-c)/x+4,p*=60),s[0]=~~(p+.5),s[1]=~~(m*100+.5),s[2]=~~(g*100+.5)),a&&s.length<4&&(s[3]=1),s},f1=function(e){var n=[],a=[],s=-1;return e.split(gs).forEach(function(u){var c=u.match(xl)||[];n.push.apply(n,c),a.push(s+=c.length+1)}),n.c=a,n},EM=function(e,n,a){var s="",u=(e+s).match(gs),c=n?"hsla(":"rgba(",d=0,p,m,g,_;if(!u)return e;if(u=u.map(function(v){return(v=c1(v,n,1))&&c+(n?v[0]+","+v[1]+"%,"+v[2]+"%,"+v[3]:v.join(","))+")"}),a&&(g=f1(e),p=a.c,p.join(s)!==g.c.join(s)))for(m=e.replace(gs,"1").split(xl),_=m.length-1;d<_;d++)s+=m[d]+(~p.indexOf(d)?u.shift()||c+"0,0,0,0)":(g.length?g:u.length?u:a).shift());if(!m)for(m=e.split(gs),_=m.length-1;d<_;d++)s+=m[d]+u[d];return s+m[_]},gs=(function(){var o="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Xu)o+="|"+e+"\\b";return new RegExp(o+")","gi")})(),jD=/hsl[a]?\(/,d1=function(e){var n=e.join(" "),a;if(gs.lastIndex=0,gs.test(n))return a=jD.test(n),e[1]=EM(e[1],a),e[0]=EM(e[0],a,f1(e[1])),!0},sc,Hi=(function(){var o=Date.now,e=500,n=33,a=o(),s=a,u=1e3/240,c=u,d=[],p,m,g,_,v,x,E=function M(S){var T=o()-s,A=S===!0,U,C,P,F;if((T>e||T<0)&&(a+=T-n),s+=T,P=s-a,U=P-c,(U>0||A)&&(F=++_.frame,v=P-_.time*1e3,_.time=P=P/1e3,c+=U+(U>=u?0:u-U),C=1),A||(p=m(M)),C)for(x=0;x<d.length;x++)d[x](P,v,F,S)};return _={time:0,frame:0,tick:function(){E(!0)},deltaRatio:function(S){return v/(1e3/(S||60))},wake:function(){kE&&(!rg&&Hg()&&(Ia=rg=window,Gg=Ia.document||{},Xi.gsap=Ai,(Ia.gsapVersions||(Ia.gsapVersions=[])).push(Ai.version),XE(Od||Ia.GreenSockGlobals||!Ia.gsap&&Ia||{}),l1.forEach(u1)),g=typeof requestAnimationFrame<"u"&&requestAnimationFrame,p&&_.sleep(),m=g||function(S){return setTimeout(S,c-_.time*1e3+1|0)},sc=1,E(2))},sleep:function(){(g?cancelAnimationFrame:clearTimeout)(p),sc=0,m=ac},lagSmoothing:function(S,T){e=S||1/0,n=Math.min(T||33,e)},fps:function(S){u=1e3/(S||240),c=_.time*1e3+u},add:function(S,T,A){var U=T?function(C,P,F,b){S(C,P,F,b),_.remove(U)}:S;return _.remove(S),d[A?"unshift":"push"](U),Pl(),U},remove:function(S,T){~(T=d.indexOf(S))&&d.splice(T,1)&&x>=T&&x--},_listeners:d},_})(),Pl=function(){return!sc&&Hi.wake()},Ht={},ZD=/^[\d.\-M][\d.\-,\s]/,KD=/["']/g,QD=function(e){for(var n={},a=e.substr(1,e.length-3).split(":"),s=a[0],u=1,c=a.length,d,p,m;u<c;u++)p=a[u],d=u!==c-1?p.lastIndexOf(","):p.length,m=p.substr(0,d),n[s]=isNaN(m)?m.replace(KD,"").trim():+m,s=p.substr(d+1).trim();return n},JD=function(e){var n=e.indexOf("(")+1,a=e.indexOf(")"),s=e.indexOf("(",n);return e.substring(n,~s&&s<a?e.indexOf(")",a+1):a)},$D=function(e){var n=(e+"").split("("),a=Ht[n[0]];return a&&n.length>1&&a.config?a.config.apply(null,~e.indexOf("{")?[QD(n[1])]:JD(e).split(",").map(ZE)):Ht._CE&&ZD.test(e)?Ht._CE("",e):a},eL=function(e){return function(n){return 1-e(1-n)}},io=function(e,n){return e&&(Tn(e)?e:Ht[e]||$D(e))||n},uo=function(e,n,a,s){a===void 0&&(a=function(p){return 1-n(1-p)}),s===void 0&&(s=function(p){return p<.5?n(p*2)/2:1-n((1-p)*2)/2});var u={easeIn:n,easeOut:a,easeInOut:s},c;return Ei(e,function(d){Ht[d]=Xi[d]=u,Ht[c=d.toLowerCase()]=a;for(var p in u)Ht[c+(p==="easeIn"?".in":p==="easeOut"?".out":".inOut")]=Ht[d+"."+p]=u[p]}),u},h1=function(e){return function(n){return n<.5?(1-e(1-n*2))/2:.5+e((n-.5)*2)/2}},a0=function o(e,n,a){var s=n>=1?n:1,u=(a||(e?.3:.45))/(n<1?n:1),c=u/ag*(Math.asin(1/s)||0),d=function(g){return g===1?1:s*Math.pow(2,-10*g)*TD((g-c)*u)+1},p=e==="out"?d:e==="in"?function(m){return 1-d(1-m)}:h1(d);return u=ag/u,p.config=function(m,g){return o(e,m,g)},p},r0=function o(e,n){n===void 0&&(n=1.70158);var a=function(c){return c?--c*c*((n+1)*c+n)+1:0},s=e==="out"?a:e==="in"?function(u){return 1-a(1-u)}:h1(a);return s.config=function(u){return o(e,u)},s};Ei("Linear,Quad,Cubic,Quart,Quint,Strong",function(o,e){var n=e<5?e+1:e;uo(o+",Power"+(n-1),e?function(a){return Math.pow(a,n)}:function(a){return a},function(a){return 1-Math.pow(1-a,n)},function(a){return a<.5?Math.pow(a*2,n)/2:1-Math.pow((1-a)*2,n)/2})});Ht.Linear.easeNone=Ht.none=Ht.Linear.easeIn;uo("Elastic",a0("in"),a0("out"),a0());(function(o,e){var n=1/e,a=2*n,s=2.5*n,u=function(d){return d<n?o*d*d:d<a?o*Math.pow(d-1.5/e,2)+.75:d<s?o*(d-=2.25/e)*d+.9375:o*Math.pow(d-2.625/e,2)+.984375};uo("Bounce",function(c){return 1-u(1-c)},u)})(7.5625,2.75);uo("Expo",function(o){return Math.pow(2,10*(o-1))*o+o*o*o*o*o*o*(1-o)});uo("Circ",function(o){return-(BE(1-o*o)-1)});uo("Sine",function(o){return o===1?1:-ED(o*yD)+1});uo("Back",r0("in"),r0("out"),r0());Ht.SteppedEase=Ht.steps=Xi.SteppedEase={config:function(e,n){e===void 0&&(e=1);var a=1/e,s=e+(n?0:1),u=n?1:0,c=1-an;return function(d){return((s*xc(0,c,d)|0)+u)*a}}};nc.ease=Ht["quad.out"];Ei("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(o){return Xg+=o+","+o+"Params,"});var p1=function(e,n){this.id=MD++,e._gsap=this,this.target=e,this.harness=n,this.get=n?n.get:YE,this.set=n?n.getSetter:Kg},oc=(function(){function o(n){this.vars=n,this._delay=+n.delay||0,(this._repeat=n.repeat===1/0?-2:n.repeat||0)&&(this._rDelay=n.repeatDelay||0,this._yoyo=!!n.yoyo||!!n.yoyoEase),this._ts=1,Ol(this,+n.duration,1,1),this.data=n.data,dn&&(this._ctx=dn,dn.data.push(this)),sc||Hi.wake()}var e=o.prototype;return e.delay=function(a){return a||a===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+a-this._delay),this._delay=a,this):this._delay},e.duration=function(a){return arguments.length?this.totalDuration(this._repeat>0?a+(a+this._rDelay)*this._repeat:a):this.totalDuration()&&this._dur},e.totalDuration=function(a){return arguments.length?(this._dirty=0,Ol(this,this._repeat<0?a:(a-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(a,s){if(Pl(),!arguments.length)return this._tTime;var u=this._dp;if(u&&u.smoothChildTiming&&this._ts){for(jd(this,a),!u._dp||u.parent||JE(u,this);u&&u.parent;)u.parent._time!==u._start+(u._ts>=0?u._tTime/u._ts:(u.totalDuration()-u._tTime)/-u._ts)&&u.totalTime(u._tTime,!0),u=u.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&a<this._tDur||this._ts<0&&a>0||!this._tDur&&!a)&&Ba(this._dp,this,this._start-this._delay)}return(this._tTime!==a||!this._dur&&!s||this._initted&&Math.abs(this._zTime)===an||!this._initted&&this._dur&&a||!a&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=a),jE(this,a,s)),this},e.time=function(a,s){return arguments.length?this.totalTime(Math.min(this.totalDuration(),a+SM(this))%(this._dur+this._rDelay)||(a?this._dur:0),s):this._time},e.totalProgress=function(a,s){return arguments.length?this.totalTime(this.totalDuration()*a,s):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(a,s){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-a:a)+SM(this),s):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(a,s){var u=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(a-1)*u,s):this._repeat?Ul(this._tTime,u)+1:1},e.timeScale=function(a,s){if(!arguments.length)return this._rts===-an?0:this._rts;if(this._rts===a)return this;var u=this.parent&&this._ts?Fd(this.parent._time,this):this._tTime,c=this._rts<0;this._rts=+a||0,this._ts=this._ps||a===-an?0:this._rts;var d=this.totalDuration();return(c!==this._rts<0||u>0&&u<d)&&this.totalTime(xc(-Math.abs(this._delay),d,u),s!==!1),Yd(this),OD(this)},e.paused=function(a){if(!arguments.length)return this._ps;if(this._ps!==a)if(this._ps=a,a)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Pl(),this._ts=this._rts;var s=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,u=this.progress()===1&&Math.abs(this._zTime)!==an,c;if(u)for(this._tTime-=an,c=this._first;c;){if(!c._dur&&c._zTime<0&&c._ts&&c._start<=s+an){u=!1;break}c=c._next}this.totalTime(s,u)}return this},e.startTime=function(a){if(arguments.length){this._start=_n(a);var s=this.parent||this._dp;return s&&(s._sort||!this.parent)&&Ba(s,this,this._start-this._delay),this}return this._start},e.endTime=function(a){return this._start+(Mi(a)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(a){var s=this.parent||this._dp;return s?a&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Fd(s.rawTime(a),this):this._tTime:this._tTime},e.revert=function(a){a===void 0&&(a=ND);var s=ei;return ei=a,Wg(this)&&(this.timeline&&this.timeline.revert(a),this.totalTime(-.01,a.suppressEvents)),this.data!=="nested"&&a.kill!==!1&&this.kill(),ei=s,this},e.globalTime=function(a){for(var s=this,u=arguments.length?a:s.rawTime();s;)u=s._start+u/(Math.abs(s._ts)||1),s=s._dp;return!this.parent&&this._sat?this._sat.globalTime(a):u},e.repeat=function(a){return arguments.length?(this._repeat=a===1/0?-2:a,yM(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(a){if(arguments.length){var s=this._time;return this._rDelay=a,yM(this),s?this.time(s):this}return this._rDelay},e.yoyo=function(a){return arguments.length?(this._yoyo=a,this):this._yoyo},e.seek=function(a,s){return this.totalTime(aa(this,a),Mi(s))},e.restart=function(a,s){return this.play().totalTime(a?-this._delay:0,Mi(s)),this._dur||(this._zTime=-an),this},e.play=function(a,s){return a!=null&&this.seek(a,s),this.reversed(!1).paused(!1)},e.reverse=function(a,s){return a!=null&&this.seek(a||this.totalDuration(),s),this.reversed(!0).paused(!1)},e.pause=function(a,s){return a!=null&&this.seek(a,s),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(a){return arguments.length?(!!a!==this.reversed()&&this.timeScale(-this._rts||(a?-an:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-an,this},e.isActive=function(){var a=this.parent||this._dp,s=this._start,u;return!!(!a||this._ts&&this._initted&&a.isActive()&&(u=a.rawTime(!0))>=s&&u<this.endTime(!0)-an)},e.eventCallback=function(a,s,u){var c=this.vars;return arguments.length>1?(s?(c[a]=s,u&&(c[a+"Params"]=u),a==="onUpdate"&&(this._onUpdate=s)):delete c[a],this):c[a]},e.then=function(a){var s=this,u=s._prom;return new Promise(function(c){var d=Tn(a)?a:KE,p=function(){var g=s.then;s.then=null,u&&u(),Tn(d)&&(d=d(s))&&(d.then||d===s)&&(s.then=g),c(d),s.then=g};s._initted&&s.totalProgress()===1&&s._ts>=0||!s._tTime&&s._ts<0?p():s._prom=p})},e.kill=function(){ku(this)},o})();qi(oc.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-an,_prom:0,_ps:!1,_rts:1});var vi=(function(o){zE(e,o);function e(a,s){var u;return a===void 0&&(a={}),u=o.call(this,a)||this,u.labels={},u.smoothChildTiming=!!a.smoothChildTiming,u.autoRemoveChildren=!!a.autoRemoveChildren,u._sort=Mi(a.sortChildren),vn&&Ba(a.parent||vn,pr(u),s),a.reversed&&u.reverse(),a.paused&&u.paused(!0),a.scrollTrigger&&$E(pr(u),a.scrollTrigger),u}var n=e.prototype;return n.to=function(s,u,c){return Zu(0,arguments,this),this},n.from=function(s,u,c){return Zu(1,arguments,this),this},n.fromTo=function(s,u,c,d){return Zu(2,arguments,this),this},n.set=function(s,u,c){return u.duration=0,u.parent=this,ju(u).repeatDelay||(u.repeat=0),u.immediateRender=!!u.immediateRender,new Ln(s,u,aa(this,c),1),this},n.call=function(s,u,c){return Ba(this,Ln.delayedCall(0,s,u),c)},n.staggerTo=function(s,u,c,d,p,m,g){return c.duration=u,c.stagger=c.stagger||d,c.onComplete=m,c.onCompleteParams=g,c.parent=this,new Ln(s,c,aa(this,p)),this},n.staggerFrom=function(s,u,c,d,p,m,g){return c.runBackwards=1,ju(c).immediateRender=Mi(c.immediateRender),this.staggerTo(s,u,c,d,p,m,g)},n.staggerFromTo=function(s,u,c,d,p,m,g,_){return d.startAt=c,ju(d).immediateRender=Mi(d.immediateRender),this.staggerTo(s,u,d,p,m,g,_)},n.render=function(s,u,c){var d=this._time,p=this._dirty?this.totalDuration():this._tDur,m=this._dur,g=s<=0?0:_n(s),_=this._zTime<0!=s<0&&(this._initted||!m),v,x,E,M,S,T,A,U,C,P,F,b;if(this!==vn&&g>p&&s>=0&&(g=p),g!==this._tTime||c||_){if(d!==this._time&&m&&(g+=this._time-d,s+=this._time-d),v=g,C=this._start,U=this._ts,T=!U,_&&(m||(d=this._zTime),(s||!u)&&(this._zTime=s)),this._repeat){if(F=this._yoyo,S=m+this._rDelay,this._repeat<-1&&s<0)return this.totalTime(S*100+s,u,c);if(v=_n(g%S),g===p?(M=this._repeat,v=m):(P=_n(g/S),M=~~P,M&&M===P&&(v=m,M--),v>m&&(v=m)),P=Ul(this._tTime,S),!d&&this._tTime&&P!==M&&this._tTime-P*S-this._dur<=0&&(P=M),F&&M&1&&(v=m-v,b=1),M!==P&&!this._lock){var w=F&&P&1,z=w===(F&&M&1);if(M<P&&(w=!w),d=w?0:g%m?m:g,this._lock=1,this.render(d||(b?0:_n(M*S)),u,!m)._lock=0,this._tTime=g,!u&&this.parent&&Gi(this,"onRepeat"),this.vars.repeatRefresh&&!b&&(this.invalidate()._lock=1,P=M),d&&d!==this._time||T!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(m=this._dur,p=this._tDur,z&&(this._lock=2,d=w?m:-1e-4,this.render(d,!0),this.vars.repeatRefresh&&!b&&this.invalidate()),this._lock=0,!this._ts&&!T)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(A=zD(this,_n(d),_n(v)),A&&(g-=v-(v=A._start))),this._tTime=g,this._time=v,this._act=!!U,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=s,d=0),!d&&g&&m&&!u&&!P&&(Gi(this,"onStart"),this._tTime!==g))return this;if(v>=d&&s>=0)for(x=this._first;x;){if(E=x._next,(x._act||v>=x._start)&&x._ts&&A!==x){if(x.parent!==this)return this.render(s,u,c);if(x.render(x._ts>0?(v-x._start)*x._ts:(x._dirty?x.totalDuration():x._tDur)+(v-x._start)*x._ts,u,c),v!==this._time||!this._ts&&!T){A=0,E&&(g+=this._zTime=-an);break}}x=E}else{x=this._last;for(var B=s<0?s:v;x;){if(E=x._prev,(x._act||B<=x._end)&&x._ts&&A!==x){if(x.parent!==this)return this.render(s,u,c);if(x.render(x._ts>0?(B-x._start)*x._ts:(x._dirty?x.totalDuration():x._tDur)+(B-x._start)*x._ts,u,c||ei&&Wg(x)),v!==this._time||!this._ts&&!T){A=0,E&&(g+=this._zTime=B?-an:an);break}}x=E}}if(A&&!u&&(this.pause(),A.render(v>=d?0:-an)._zTime=v>=d?1:-1,this._ts))return this._start=C,Yd(this),this.render(s,u,c);this._onUpdate&&!u&&Gi(this,"onUpdate",!0),(g===p&&this._tTime>=this.totalDuration()||!g&&d)&&(C===this._start||Math.abs(U)!==Math.abs(this._ts))&&(this._lock||((s||!m)&&(g===p&&this._ts>0||!g&&this._ts<0)&&xs(this,1),!u&&!(s<0&&!d)&&(g||d||!p)&&(Gi(this,g===p&&s>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(g<p&&this.timeScale()>0)&&this._prom())))}return this},n.add=function(s,u){var c=this;if(br(u)||(u=aa(this,u,s)),!(s instanceof oc)){if(ri(s))return s.forEach(function(d){return c.add(d,u)}),this;if(Xn(s))return this.addLabel(s,u);if(Tn(s))s=Ln.delayedCall(0,s);else return this}return this!==s?Ba(this,s,u):this},n.getChildren=function(s,u,c,d){s===void 0&&(s=!0),u===void 0&&(u=!0),c===void 0&&(c=!0),d===void 0&&(d=-sa);for(var p=[],m=this._first;m;)m._start>=d&&(m instanceof Ln?u&&p.push(m):(c&&p.push(m),s&&p.push.apply(p,m.getChildren(!0,u,c)))),m=m._next;return p},n.getById=function(s){for(var u=this.getChildren(1,1,1),c=u.length;c--;)if(u[c].vars.id===s)return u[c]},n.remove=function(s){return Xn(s)?this.removeLabel(s):Tn(s)?this.killTweensOf(s):(s.parent===this&&Wd(this,s),s===this._recent&&(this._recent=this._last),no(this))},n.totalTime=function(s,u){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=_n(Hi.time-(this._ts>0?s/this._ts:(this.totalDuration()-s)/-this._ts))),o.prototype.totalTime.call(this,s,u),this._forcing=0,this):this._tTime},n.addLabel=function(s,u){return this.labels[s]=aa(this,u),this},n.removeLabel=function(s){return delete this.labels[s],this},n.addPause=function(s,u,c){var d=Ln.delayedCall(0,u||ac,c);return d.data="isPause",this._hasPause=1,Ba(this,d,aa(this,s))},n.removePause=function(s){var u=this._first;for(s=aa(this,s);u;)u._start===s&&u.data==="isPause"&&xs(u),u=u._next},n.killTweensOf=function(s,u,c){for(var d=this.getTweensOf(s,c),p=d.length;p--;)ds!==d[p]&&d[p].kill(s,u);return this},n.getTweensOf=function(s,u){for(var c=[],d=oa(s),p=this._first,m=br(u),g;p;)p instanceof Ln?DD(p._targets,d)&&(m?(!ds||p._initted&&p._ts)&&p.globalTime(0)<=u&&p.globalTime(p.totalDuration())>u:!u||p.isActive())&&c.push(p):(g=p.getTweensOf(d,u)).length&&c.push.apply(c,g),p=p._next;return c},n.tweenTo=function(s,u){u=u||{};var c=this,d=aa(c,s),p=u,m=p.startAt,g=p.onStart,_=p.onStartParams,v=p.immediateRender,x,E=Ln.to(c,qi({ease:u.ease||"none",lazy:!1,immediateRender:!1,time:d,overwrite:"auto",duration:u.duration||Math.abs((d-(m&&"time"in m?m.time:c._time))/c.timeScale())||an,onStart:function(){if(c.pause(),!x){var S=u.duration||Math.abs((d-(m&&"time"in m?m.time:c._time))/c.timeScale());E._dur!==S&&Ol(E,S,0,1).render(E._time,!0,!0),x=1}g&&g.apply(E,_||[])}},u));return v?E.render(0):E},n.tweenFromTo=function(s,u,c){return this.tweenTo(u,qi({startAt:{time:aa(this,s)}},c))},n.recent=function(){return this._recent},n.nextLabel=function(s){return s===void 0&&(s=this._time),MM(this,aa(this,s))},n.previousLabel=function(s){return s===void 0&&(s=this._time),MM(this,aa(this,s),1)},n.currentLabel=function(s){return arguments.length?this.seek(s,!0):this.previousLabel(this._time+an)},n.shiftChildren=function(s,u,c){c===void 0&&(c=0);var d=this._first,p=this.labels,m;for(s=_n(s);d;)d._start>=c&&(d._start+=s,d._end+=s),d=d._next;if(u)for(m in p)p[m]>=c&&(p[m]+=s);return no(this)},n.invalidate=function(s){var u=this._first;for(this._lock=0;u;)u.invalidate(s),u=u._next;return o.prototype.invalidate.call(this,s)},n.clear=function(s){s===void 0&&(s=!0);for(var u=this._first,c;u;)c=u._next,this.remove(u),u=c;return this._dp&&(this._time=this._tTime=this._pTime=0),s&&(this.labels={}),no(this)},n.totalDuration=function(s){var u=0,c=this,d=c._last,p=sa,m,g,_;if(arguments.length)return c.timeScale((c._repeat<0?c.duration():c.totalDuration())/(c.reversed()?-s:s));if(c._dirty){for(_=c.parent;d;)m=d._prev,d._dirty&&d.totalDuration(),g=d._start,g>p&&c._sort&&d._ts&&!c._lock?(c._lock=1,Ba(c,d,g-d._delay,1)._lock=0):p=g,g<0&&d._ts&&(u-=g,(!_&&!c._dp||_&&_.smoothChildTiming)&&(c._start+=_n(g/c._ts),c._time-=g,c._tTime-=g),c.shiftChildren(-g,!1,-1/0),p=0),d._end>u&&d._ts&&(u=d._end),d=m;Ol(c,c===vn&&c._time>u?c._time:u,1,1),c._dirty=0}return c._tDur},e.updateRoot=function(s){if(vn._ts&&(jE(vn,Fd(s,vn)),WE=Hi.frame),Hi.frame>=vM){vM+=ki.autoSleep||120;var u=vn._first;if((!u||!u._ts)&&ki.autoSleep&&Hi._listeners.length<2){for(;u&&!u._ts;)u=u._next;u||Hi.sleep()}}},e})(oc);qi(vi.prototype,{_lock:0,_hasPause:0,_forcing:0});var tL=function(e,n,a,s,u,c,d){var p=new Ti(this._pt,e,n,0,1,x1,null,u),m=0,g=0,_,v,x,E,M,S,T,A;for(p.b=a,p.e=s,a+="",s+="",(T=~s.indexOf("random("))&&(s=rc(s)),c&&(A=[a,s],c(A,e,n),a=A[0],s=A[1]),v=a.match(t0)||[];_=t0.exec(s);)E=_[0],M=s.substring(m,_.index),x?x=(x+1)%5:M.substr(-5)==="rgba("&&(x=1),E!==v[g++]&&(S=parseFloat(v[g-1])||0,p._pt={_next:p._pt,p:M||g===1?M:",",s:S,c:E.charAt(1)==="="?El(S,E)-S:parseFloat(E)-S,m:x&&x<4?Math.round:0},m=t0.lastIndex);return p.c=m<s.length?s.substring(m,s.length):"",p.fp=d,(VE.test(s)||T)&&(p.e=0),this._pt=p,p},Yg=function(e,n,a,s,u,c,d,p,m,g){Tn(s)&&(s=s(u||0,e,c));var _=e[n],v=a!=="get"?a:Tn(_)?m?e[n.indexOf("set")||!Tn(e["get"+n.substr(3)])?n:"get"+n.substr(3)](m):e[n]():_,x=Tn(_)?m?sL:_1:Zg,E;if(Xn(s)&&(~s.indexOf("random(")&&(s=rc(s)),s.charAt(1)==="="&&(E=El(v,s)+(ai(v)||0),(E||E===0)&&(s=E))),!g||v!==s||fg)return!isNaN(v*s)&&s!==""?(E=new Ti(this._pt,e,n,+v||0,s-(v||0),typeof _=="boolean"?lL:v1,0,x),m&&(E.fp=m),d&&E.modifier(d,this,e),this._pt=E):(!_&&!(n in e)&&Vg(n,s),tL.call(this,e,n,v,s,x,p||ki.stringFilter,m))},nL=function(e,n,a,s,u){if(Tn(e)&&(e=Ku(e,u,n,a,s)),!Wa(e)||e.style&&e.nodeType||ri(e)||HE(e))return Xn(e)?Ku(e,u,n,a,s):e;var c={},d;for(d in e)c[d]=Ku(e[d],u,n,a,s);return c},m1=function(e,n,a,s,u,c){var d,p,m,g;if(Bi[e]&&(d=new Bi[e]).init(u,d.rawVars?n[e]:nL(n[e],s,u,c,a),a,s,c)!==!1&&(a._pt=p=new Ti(a._pt,u,e,0,1,d.render,d,0,d.priority),a!==Sl))for(m=a._ptLookup[a._targets.indexOf(u)],g=d._props.length;g--;)m[d._props[g]]=p;return d},ds,fg,jg=function o(e,n,a){var s=e.vars,u=s.ease,c=s.startAt,d=s.immediateRender,p=s.lazy,m=s.onUpdate,g=s.runBackwards,_=s.yoyoEase,v=s.keyframes,x=s.autoRevert,E=e._dur,M=e._startAt,S=e._targets,T=e.parent,A=T&&T.data==="nested"?T.vars.targets:S,U=e._overwrite==="auto"&&!zg,C=e.timeline,P=s.easeReverse||_,F,b,w,z,B,q,Q,ae,G,$,V,k,se;if(C&&(!v||!u)&&(u="none"),e._ease=io(u,nc.ease),e._rEase=P&&(io(P)||e._ease),e._from=!C&&!!s.runBackwards,e._from&&(e.ratio=1),!C||v&&!s.stagger){if(ae=S[0]?to(S[0]).harness:0,k=ae&&s[ae.prop],F=Id(s,kg),M&&(M._zTime<0&&M.progress(1),n<0&&g&&d&&!x?M.render(-1,!0):M.revert(g&&E?Ed:wD),M._lazy=0),c){if(xs(e._startAt=Ln.set(S,qi({data:"isStart",overwrite:!1,parent:T,immediateRender:!0,lazy:!M&&Mi(p),startAt:null,delay:0,onUpdate:m&&function(){return Gi(e,"onUpdate")},stagger:0},c))),e._startAt._dp=0,e._startAt._sat=e,n<0&&(ei||!d&&!x)&&e._startAt.revert(Ed),d&&E&&n<=0&&a<=0){n&&(e._zTime=n);return}}else if(g&&E&&!M){if(n&&(d=!1),w=qi({overwrite:!1,data:"isFromStart",lazy:d&&!M&&Mi(p),immediateRender:d,stagger:0,parent:T},F),k&&(w[ae.prop]=k),xs(e._startAt=Ln.set(S,w)),e._startAt._dp=0,e._startAt._sat=e,n<0&&(ei?e._startAt.revert(Ed):e._startAt.render(-1,!0)),e._zTime=n,!d)o(e._startAt,an,an);else if(!n)return}for(e._pt=e._ptCache=0,p=E&&Mi(p)||p&&!E,b=0;b<S.length;b++){if(B=S[b],Q=B._gsap||qg(S)[b]._gsap,e._ptLookup[b]=$={},sg[Q.id]&&ms.length&&Pd(),V=A===S?b:A.indexOf(B),ae&&(G=new ae).init(B,k||F,e,V,A)!==!1&&(e._pt=z=new Ti(e._pt,B,G.name,0,1,G.render,G,0,G.priority),G._props.forEach(function(ne){$[ne]=z}),G.priority&&(q=1)),!ae||k)for(w in F)Bi[w]&&(G=m1(w,F,e,V,B,A))?G.priority&&(q=1):$[w]=z=Yg.call(e,B,w,"get",F[w],V,A,0,s.stringFilter);e._op&&e._op[b]&&e.kill(B,e._op[b]),U&&e._pt&&(ds=e,vn.killTweensOf(B,$,e.globalTime(n)),se=!e.parent,ds=0),e._pt&&p&&(sg[Q.id]=1)}q&&S1(e),e._onInit&&e._onInit(e)}e._onUpdate=m,e._initted=(!e._op||e._pt)&&!se,v&&n<=0&&C.render(sa,!0,!0)},iL=function(e,n,a,s,u,c,d,p){var m=(e._pt&&e._ptCache||(e._ptCache={}))[n],g,_,v,x;if(!m)for(m=e._ptCache[n]=[],v=e._ptLookup,x=e._targets.length;x--;){if(g=v[x][n],g&&g.d&&g.d._pt)for(g=g.d._pt;g&&g.p!==n&&g.fp!==n;)g=g._next;if(!g)return fg=1,e.vars[n]="+=0",jg(e,d),fg=0,p?ic(n+" not eligible for reset. Try splitting into individual properties"):1;m.push(g)}for(x=m.length;x--;)_=m[x],g=_._pt||_,g.s=(s||s===0)&&!u?s:g.s+(s||0)+c*g.c,g.c=a-g.s,_.e&&(_.e=An(a)+ai(_.e)),_.b&&(_.b=g.s+ai(_.b))},aL=function(e,n){var a=e[0]?to(e[0]).harness:0,s=a&&a.aliases,u,c,d,p;if(!s)return n;u=Ll({},n);for(c in s)if(c in u)for(p=s[c].split(","),d=p.length;d--;)u[p[d]]=u[c];return u},rL=function(e,n,a,s){var u=n.ease||s||"power1.inOut",c,d;if(ri(n))d=a[e]||(a[e]=[]),n.forEach(function(p,m){return d.push({t:m/(n.length-1)*100,v:p,e:u})});else for(c in n)d=a[c]||(a[c]=[]),c==="ease"||d.push({t:parseFloat(e),v:n[c],e:u})},Ku=function(e,n,a,s,u){return Tn(e)?e.call(n,a,s,u):Xn(e)&&~e.indexOf("random(")?rc(e):e},Bd=Xg+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",g1={};Ei(Bd+",id,stagger,delay,duration,paused,scrollTrigger",function(o){return g1[o]=1});Bd=Bd.split(",");var Ln=(function(o){zE(e,o);function e(a,s,u,c){var d;typeof s=="number"&&(u.duration=s,s=u,u=null),d=o.call(this,c?s:ju(s))||this;var p=d.vars,m=p.duration,g=p.delay,_=p.immediateRender,v=p.stagger,x=p.overwrite,E=p.keyframes,M=p.defaults,S=p.scrollTrigger,T=s.parent||vn,A=(ri(a)||HE(a)?br(a[0]):"length"in s)?[a]:oa(a),U,C,P,F,b,w,z,B;if(d._targets=A.length?qg(A):ic("GSAP target "+a+" not found. https://gsap.com",!ki.nullTargetWarn)||[],d._ptLookup=[],d._overwrite=x,E||v||hd(m)||hd(g)){s=d.vars;var q=s.easeReverse||s.yoyoEase;if(U=d.timeline=new vi({data:"nested",defaults:M||{},targets:T&&T.data==="nested"?T.vars.targets:A}),U.kill(),U.parent=U._dp=pr(d),U._start=0,v||hd(m)||hd(g)){if(F=A.length,z=v&&i1(v),Wa(v))for(b in v)~Bd.indexOf(b)&&(B||(B={}),B[b]=v[b]);for(C=0;C<F;C++)P=Id(s,g1),P.stagger=0,q&&(P.easeReverse=q),B&&Ll(P,B),w=A[C],P.duration=+Ku(m,pr(d),C,w,A),P.delay=(+Ku(g,pr(d),C,w,A)||0)-d._delay,!v&&F===1&&P.delay&&(d._delay=g=P.delay,d._start+=g,P.delay=0),U.to(w,P,z?z(C,w,A):0),U._ease=Ht.none;U.duration()?m=g=0:d.timeline=0}else if(E){ju(qi(U.vars.defaults,{ease:"none"})),U._ease=io(E.ease||s.ease||"none");var Q=0,ae,G,$;if(ri(E))E.forEach(function(V){return U.to(A,V,">")}),U.duration();else{P={};for(b in E)b==="ease"||b==="easeEach"||rL(b,E[b],P,E.easeEach);for(b in P)for(ae=P[b].sort(function(V,k){return V.t-k.t}),Q=0,C=0;C<ae.length;C++)G=ae[C],$={ease:G.e,duration:(G.t-(C?ae[C-1].t:0))/100*m},$[b]=G.v,U.to(A,$,Q),Q+=$.duration;U.duration()<m&&U.to({},{duration:m-U.duration()})}}m||d.duration(m=U.duration())}else d.timeline=0;return x===!0&&!zg&&(ds=pr(d),vn.killTweensOf(A),ds=0),Ba(T,pr(d),u),s.reversed&&d.reverse(),s.paused&&d.paused(!0),(_||!m&&!E&&d._start===_n(T._time)&&Mi(_)&&PD(pr(d))&&T.data!=="nested")&&(d._tTime=-an,d.render(Math.max(0,-g)||0)),S&&$E(pr(d),S),d}var n=e.prototype;return n.render=function(s,u,c){var d=this._time,p=this._tDur,m=this._dur,g=s<0,_=s>p-an&&!g?p:s<an?0:s,v,x,E,M,S,T,A,U;if(!m)FD(this,s,u,c);else if(_!==this._tTime||!s||c||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==g||this._lazy){if(v=_,U=this.timeline,this._repeat){if(M=m+this._rDelay,this._repeat<-1&&g)return this.totalTime(M*100+s,u,c);if(v=_n(_%M),_===p?(E=this._repeat,v=m):(S=_n(_/M),E=~~S,E&&E===S?(v=m,E--):v>m&&(v=m)),T=this._yoyo&&E&1,T&&(v=m-v),S=Ul(this._tTime,M),v===d&&!c&&this._initted&&E===S)return this._tTime=_,this;E!==S&&this.vars.repeatRefresh&&!T&&!this._lock&&v!==M&&this._initted&&(this._lock=c=1,this.render(_n(M*E),!0).invalidate()._lock=0)}if(!this._initted){if(e1(this,g?s:v,c,u,_))return this._tTime=0,this;if(d!==this._time&&!(c&&this.vars.repeatRefresh&&E!==S))return this;if(m!==this._dur)return this.render(s,u,c)}if(this._rEase){var C=v<d;if(C!==this._inv){var P=C?d:m-d;this._inv=C,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=d,this._invRecip=P?(C?-1:1)/P:0,this._invScale=C?-this.ratio:1-this.ratio,this._invEase=C?this._rEase:this._ease}this.ratio=A=this._invRatio+this._invScale*this._invEase((v-this._invTime)*this._invRecip)}else this.ratio=A=this._ease(v/m);if(this._from&&(this.ratio=A=1-A),this._tTime=_,this._time=v,!this._act&&this._ts&&(this._act=1,this._lazy=0),!d&&_&&!u&&!S&&(Gi(this,"onStart"),this._tTime!==_))return this;for(x=this._pt;x;)x.r(A,x.d),x=x._next;U&&U.render(s<0?s:U._dur*U._ease(v/this._dur),u,c)||this._startAt&&(this._zTime=s),this._onUpdate&&!u&&(g&&og(this,s,u,c),Gi(this,"onUpdate")),this._repeat&&E!==S&&this.vars.onRepeat&&!u&&this.parent&&Gi(this,"onRepeat"),(_===this._tDur||!_)&&this._tTime===_&&(g&&!this._onUpdate&&og(this,s,!0,!0),(s||!m)&&(_===this._tDur&&this._ts>0||!_&&this._ts<0)&&xs(this,1),!u&&!(g&&!d)&&(_||d||T)&&(Gi(this,_===p?"onComplete":"onReverseComplete",!0),this._prom&&!(_<p&&this.timeScale()>0)&&this._prom()))}return this},n.targets=function(){return this._targets},n.invalidate=function(s){return(!s||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(s),o.prototype.invalidate.call(this,s)},n.resetTo=function(s,u,c,d,p){sc||Hi.wake(),this._ts||this.play();var m=Math.min(this._dur,(this._dp._time-this._start)*this._ts),g;return this._initted||jg(this,m),g=this._ease(m/this._dur),iL(this,s,u,c,d,g,m,p)?this.resetTo(s,u,c,d,1):(jd(this,0),this.parent||QE(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},n.kill=function(s,u){if(u===void 0&&(u="all"),!s&&(!u||u==="all"))return this._lazy=this._pt=0,this.parent?ku(this):this.scrollTrigger&&this.scrollTrigger.kill(!!ei),this;if(this.timeline){var c=this.timeline.totalDuration();return this.timeline.killTweensOf(s,u,ds&&ds.vars.overwrite!==!0)._first||ku(this),this.parent&&c!==this.timeline.totalDuration()&&Ol(this,this._dur*this.timeline._tDur/c,0,1),this}var d=this._targets,p=s?oa(s):d,m=this._ptLookup,g=this._pt,_,v,x,E,M,S,T;if((!u||u==="all")&&UD(d,p))return u==="all"&&(this._pt=0),ku(this);for(_=this._op=this._op||[],u!=="all"&&(Xn(u)&&(M={},Ei(u,function(A){return M[A]=1}),u=M),u=aL(d,u)),T=d.length;T--;)if(~p.indexOf(d[T])){v=m[T],u==="all"?(_[T]=u,E=v,x={}):(x=_[T]=_[T]||{},E=u);for(M in E)S=v&&v[M],S&&((!("kill"in S.d)||S.d.kill(M)===!0)&&Wd(this,S,"_pt"),delete v[M]),x!=="all"&&(x[M]=1)}return this._initted&&!this._pt&&g&&ku(this),this},e.to=function(s,u){return new e(s,u,arguments[2])},e.from=function(s,u){return Zu(1,arguments)},e.delayedCall=function(s,u,c,d){return new e(u,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:s,onComplete:u,onReverseComplete:u,onCompleteParams:c,onReverseCompleteParams:c,callbackScope:d})},e.fromTo=function(s,u,c){return Zu(2,arguments)},e.set=function(s,u){return u.duration=0,u.repeatDelay||(u.repeat=0),new e(s,u)},e.killTweensOf=function(s,u,c){return vn.killTweensOf(s,u,c)},e})(oc);qi(Ln.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Ei("staggerTo,staggerFrom,staggerFromTo",function(o){Ln[o]=function(){var e=new vi,n=lg.call(arguments,0);return n.splice(o==="staggerFromTo"?5:4,0,0),e[o].apply(e,n)}});var Zg=function(e,n,a){return e[n]=a},_1=function(e,n,a){return e[n](a)},sL=function(e,n,a,s){return e[n](s.fp,a)},oL=function(e,n,a){return e.setAttribute(n,a)},Kg=function(e,n){return Tn(e[n])?_1:Bg(e[n])&&e.setAttribute?oL:Zg},v1=function(e,n){return n.set(n.t,n.p,Math.round((n.s+n.c*e)*1e6)/1e6,n)},lL=function(e,n){return n.set(n.t,n.p,!!(n.s+n.c*e),n)},x1=function(e,n){var a=n._pt,s="";if(!e&&n.b)s=n.b;else if(e===1&&n.e)s=n.e;else{for(;a;)s=a.p+(a.m?a.m(a.s+a.c*e):Math.round((a.s+a.c*e)*1e4)/1e4)+s,a=a._next;s+=n.c}n.set(n.t,n.p,s,n)},Qg=function(e,n){for(var a=n._pt;a;)a.r(e,a.d),a=a._next},uL=function(e,n,a,s){for(var u=this._pt,c;u;)c=u._next,u.p===s&&u.modifier(e,n,a),u=c},cL=function(e){for(var n=this._pt,a,s;n;)s=n._next,n.p===e&&!n.op||n.op===e?Wd(this,n,"_pt"):n.dep||(a=1),n=s;return!a},fL=function(e,n,a,s){s.mSet(e,n,s.m.call(s.tween,a,s.mt),s)},S1=function(e){for(var n=e._pt,a,s,u,c;n;){for(a=n._next,s=u;s&&s.pr>n.pr;)s=s._next;(n._prev=s?s._prev:c)?n._prev._next=n:u=n,(n._next=s)?s._prev=n:c=n,n=a}e._pt=u},Ti=(function(){function o(n,a,s,u,c,d,p,m,g){this.t=a,this.s=u,this.c=c,this.p=s,this.r=d||v1,this.d=p||this,this.set=m||Zg,this.pr=g||0,this._next=n,n&&(n._prev=this)}var e=o.prototype;return e.modifier=function(a,s,u){this.mSet=this.mSet||this.set,this.set=fL,this.m=a,this.mt=u,this.tween=s},o})();Ei(Xg+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(o){return kg[o]=1});Xi.TweenMax=Xi.TweenLite=Ln;Xi.TimelineLite=Xi.TimelineMax=vi;vn=new vi({sortChildren:!1,defaults:nc,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});ki.stringFilter=d1;var ao=[],bd={},dL=[],TM=0,hL=0,s0=function(e){return(bd[e]||dL).map(function(n){return n()})},lc=function(){var e=Date.now(),n=[];e-TM>2&&(s0("matchMediaInit"),ao.forEach(function(a){var s=a.queries,u=a.conditions,c,d,p,m;for(d in s)c=Ia.matchMedia(s[d]).matches,c&&(p=1),c!==u[d]&&(u[d]=c,m=1);m&&(a.revert(),p&&n.push(a))}),s0("matchMediaRevert"),n.forEach(function(a){return a.onMatch(a,function(s){return a.add(null,s)})}),TM=e,s0("matchMedia"))},y1=(function(){function o(n,a){this.selector=a&&ug(a),this.data=[],this._r=[],this.isReverted=!1,this.id=hL++,n&&this.add(n)}var e=o.prototype;return e.add=function(a,s,u){Tn(a)&&(u=s,s=a,a=Tn);var c=this,d=function(){var m=dn,g=c.selector,_;return m&&m!==c&&m.data.push(c),u&&(c.selector=ug(u)),dn=c,_=s.apply(c,arguments),Tn(_)&&c._r.push(_),dn=m,c.selector=g,c.isReverted=!1,_};return c.last=d,a===Tn?d(c,function(p){return c.add(null,p)}):a?c[a]=d:d},e.ignore=function(a){var s=dn;dn=null,a(this),dn=s},e.getTweens=function(){var a=[];return this.data.forEach(function(s){return s instanceof o?a.push.apply(a,s.getTweens()):s instanceof Ln&&!(s.parent&&s.parent.data==="nested")&&a.push(s)}),a},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(a,s){var u=this;if(a?(function(){for(var d=u.getTweens(),p=u.data.length,m;p--;)m=u.data[p],m.data==="isFlip"&&(m.revert(),m.getChildren(!0,!0,!1).forEach(function(g){return d.splice(d.indexOf(g),1)}));for(d.map(function(g){return{g:g._dur||g._delay||g._sat&&!g._sat.vars.immediateRender?g.globalTime(0):-1/0,t:g}}).sort(function(g,_){return _.g-g.g||-1/0}).forEach(function(g){return g.t.revert(a)}),p=u.data.length;p--;)m=u.data[p],m instanceof vi?m.data!=="nested"&&(m.scrollTrigger&&m.scrollTrigger.revert(),m.kill()):!(m instanceof Ln)&&m.revert&&m.revert(a);u._r.forEach(function(g){return g(a,u)}),u.isReverted=!0})():this.data.forEach(function(d){return d.kill&&d.kill()}),this.clear(),s){for(var c=ao.length;c--;)ao[c].id===this.id&&ao.splice(c,1);this._mqs&&this._mqs.forEach(function(d){return d.removeListener?d.removeListener(lc):d.removeEventListener("change",lc)}),this._mqs=null}},e.revert=function(a){this.kill(a||{})},o})(),pL=(function(){function o(n){this.contexts=[],this.scope=n,dn&&dn.data.push(this)}var e=o.prototype;return e.add=function(a,s,u){Wa(a)||(a={matches:a});var c=new y1(0,u||this.scope),d=c.conditions={},p,m,g;dn&&!c.selector&&(c.selector=dn.selector),this.contexts.push(c),s=c.add("onMatch",s),c.queries=a;for(m in a)m==="all"?g=1:(p=Ia.matchMedia(a[m]),p&&(ao.indexOf(c)<0&&ao.push(c),(d[m]=p.matches)&&(g=1),p.addListener?p.addListener(lc):p.addEventListener("change",lc),(c._mqs||(c._mqs=[])).push(p)));return g&&s(c,function(_){return c.add(null,_)}),this},e.revert=function(a){this.kill(a||{})},e.kill=function(a){this.contexts.forEach(function(s){return s.kill(a,!0)})},o})(),Hd={registerPlugin:function(){for(var e=arguments.length,n=new Array(e),a=0;a<e;a++)n[a]=arguments[a];n.forEach(function(s){return u1(s)})},timeline:function(e){return new vi(e)},getTweensOf:function(e,n){return vn.getTweensOf(e,n)},getProperty:function(e,n,a,s){Xn(e)&&(e=oa(e)[0]);var u=to(e||{}).get,c=a?KE:ZE;return a==="native"&&(a=""),e&&(n?c((Bi[n]&&Bi[n].get||u)(e,n,a,s)):function(d,p,m){return c((Bi[d]&&Bi[d].get||u)(e,d,p,m))})},quickSetter:function(e,n,a){if(e=oa(e),e.length>1){var s=e.map(function(g){return Ai.quickSetter(g,n,a)}),u=s.length;return function(g){for(var _=u;_--;)s[_](g)}}e=e[0]||{};var c=Bi[n],d=to(e),p=d.harness&&(d.harness.aliases||{})[n]||n,m=c?function(g){var _=new c;Sl._pt=0,_.init(e,a?g+a:g,Sl,0,[e]),_.render(1,_),Sl._pt&&Qg(1,Sl)}:d.set(e,p);return c?m:function(g){return m(e,p,a?g+a:g,d,1)}},quickTo:function(e,n,a){var s,u=Ai.to(e,qi((s={},s[n]="+=0.1",s.paused=!0,s.stagger=0,s),a||{})),c=function(p,m,g){return u.resetTo(n,p,m,g)};return c.tween=u,c},isTweening:function(e){return vn.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=io(e.ease,nc.ease)),xM(nc,e||{})},config:function(e){return xM(ki,e||{})},registerEffect:function(e){var n=e.name,a=e.effect,s=e.plugins,u=e.defaults,c=e.extendTimeline;(s||"").split(",").forEach(function(d){return d&&!Bi[d]&&!Xi[d]&&ic(n+" effect requires "+d+" plugin.")}),n0[n]=function(d,p,m){return a(oa(d),qi(p||{},u),m)},c&&(vi.prototype[n]=function(d,p,m){return this.add(n0[n](d,Wa(p)?p:(m=p)&&{},this),m)})},registerEase:function(e,n){Ht[e]=io(n)},parseEase:function(e,n){return arguments.length?io(e,n):Ht},getById:function(e){return vn.getById(e)},exportRoot:function(e,n){e===void 0&&(e={});var a=new vi(e),s,u;for(a.smoothChildTiming=Mi(e.smoothChildTiming),vn.remove(a),a._dp=0,a._time=a._tTime=vn._time,s=vn._first;s;)u=s._next,(n||!(!s._dur&&s instanceof Ln&&s.vars.onComplete===s._targets[0]))&&Ba(a,s,s._start-s._delay),s=u;return Ba(vn,a,0),a},context:function(e,n){return e?new y1(e,n):dn},matchMedia:function(e){return new pL(e)},matchMediaRefresh:function(){return ao.forEach(function(e){var n=e.conditions,a,s;for(s in n)n[s]&&(n[s]=!1,a=1);a&&e.revert()})||lc()},addEventListener:function(e,n){var a=bd[e]||(bd[e]=[]);~a.indexOf(n)||a.push(n)},removeEventListener:function(e,n){var a=bd[e],s=a&&a.indexOf(n);s>=0&&a.splice(s,1)},utils:{wrap:qD,wrapYoyo:WD,distribute:i1,random:r1,snap:a1,normalize:XD,getUnit:ai,clamp:HD,splitColor:c1,toArray:oa,selector:ug,mapRange:o1,pipe:VD,unitize:kD,interpolate:YD,shuffle:n1},install:XE,effects:n0,ticker:Hi,updateRoot:vi.updateRoot,plugins:Bi,globalTimeline:vn,core:{PropTween:Ti,globals:qE,Tween:Ln,Timeline:vi,Animation:oc,getCache:to,_removeLinkedListItem:Wd,reverting:function(){return ei},context:function(e){return e&&dn&&(dn.data.push(e),e._ctx=dn),dn},suppressOverwrites:function(e){return zg=e}}};Ei("to,from,fromTo,delayedCall,set,killTweensOf",function(o){return Hd[o]=Ln[o]});Hi.add(vi.updateRoot);Sl=Hd.to({},{duration:0});var mL=function(e,n){for(var a=e._pt;a&&a.p!==n&&a.op!==n&&a.fp!==n;)a=a._next;return a},gL=function(e,n){var a=e._targets,s,u,c;for(s in n)for(u=a.length;u--;)c=e._ptLookup[u][s],c&&(c=c.d)&&(c._pt&&(c=mL(c,s)),c&&c.modifier&&c.modifier(n[s],e,a[u],s))},o0=function(e,n){return{name:e,headless:1,rawVars:1,init:function(s,u,c){c._onInit=function(d){var p,m;if(Xn(u)&&(p={},Ei(u,function(g){return p[g]=1}),u=p),n){p={};for(m in u)p[m]=n(u[m]);u=p}gL(d,u)}}}},Ai=Hd.registerPlugin({name:"attr",init:function(e,n,a,s,u){var c,d,p;this.tween=a;for(c in n)p=e.getAttribute(c)||"",d=this.add(e,"setAttribute",(p||0)+"",n[c],s,u,0,0,c),d.op=c,d.b=p,this._props.push(c)},render:function(e,n){for(var a=n._pt;a;)ei?a.set(a.t,a.p,a.b,a):a.r(e,a.d),a=a._next}},{name:"endArray",headless:1,init:function(e,n){for(var a=n.length;a--;)this.add(e,a,e[a]||0,n[a],0,0,0,0,0,1)}},o0("roundProps",cg),o0("modifiers"),o0("snap",a1))||Hd;Ln.version=vi.version=Ai.version="3.15.1";kE=1;Hg()&&Pl();Ht.Power0;Ht.Power1;Ht.Power2;Ht.Power3;Ht.Power4;Ht.Linear;Ht.Quad;Ht.Cubic;Ht.Quart;Ht.Quint;Ht.Strong;Ht.Elastic;Ht.Back;Ht.SteppedEase;Ht.Bounce;Ht.Sine;Ht.Expo;Ht.Circ;var bM,hs,Tl,Jg,$s,AM,$g,_L=function(){return typeof window<"u"},Ar={},Qs=180/Math.PI,bl=Math.PI/180,pl=Math.atan2,RM=1e8,e_=/([A-Z])/g,vL=/(left|right|width|margin|padding|x)/i,xL=/[\s,\(]\S/,Va={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},dg=function(e,n){return n.set(n.t,n.p,Math.round((n.s+n.c*e)*1e4)/1e4+n.u,n)},SL=function(e,n){return n.set(n.t,n.p,e===1?n.e:Math.round((n.s+n.c*e)*1e4)/1e4+n.u,n)},yL=function(e,n){return n.set(n.t,n.p,e?Math.round((n.s+n.c*e)*1e4)/1e4+n.u:n.b,n)},ML=function(e,n){return n.set(n.t,n.p,e===1?n.e:e?Math.round((n.s+n.c*e)*1e4)/1e4+n.u:n.b,n)},EL=function(e,n){var a=n.s+n.c*e;n.set(n.t,n.p,~~(a+(a<0?-.5:.5))+n.u,n)},M1=function(e,n){return n.set(n.t,n.p,e?n.e:n.b,n)},E1=function(e,n){return n.set(n.t,n.p,e!==1?n.b:n.e,n)},TL=function(e,n,a){return e.style[n]=a},bL=function(e,n,a){return e.style.setProperty(n,a)},AL=function(e,n,a){return e._gsap[n]=a},RL=function(e,n,a){return e._gsap.scaleX=e._gsap.scaleY=a},CL=function(e,n,a,s,u){var c=e._gsap;c.scaleX=c.scaleY=a,c.renderTransform(u,c)},wL=function(e,n,a,s,u){var c=e._gsap;c[n]=a,c.renderTransform(u,c)},xn="transform",bi=xn+"Origin",NL=function o(e,n){var a=this,s=this.target,u=s.style,c=s._gsap;if(e in Ar&&u){if(this.tfm=this.tfm||{},e!=="transform")e=Va[e]||e,~e.indexOf(",")?e.split(",").forEach(function(d){return a.tfm[d]=mr(s,d)}):this.tfm[e]=c.x?c[e]:mr(s,e),e===bi&&(this.tfm.zOrigin=c.zOrigin);else return Va.transform.split(",").forEach(function(d){return o.call(a,d,n)});if(this.props.indexOf(xn)>=0)return;c.svg&&(this.svgo=s.getAttribute("data-svg-origin"),this.props.push(bi,n,"")),e=xn}(u||n)&&this.props.push(e,n,u[e])},T1=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},DL=function(){var e=this.props,n=this.target,a=n.style,s=n._gsap,u,c;for(u=0;u<e.length;u+=3)e[u+1]?e[u+1]===2?n[e[u]](e[u+2]):n[e[u]]=e[u+2]:e[u+2]?a[e[u]]=e[u+2]:a.removeProperty(e[u].substr(0,2)==="--"?e[u]:e[u].replace(e_,"-$1").toLowerCase());if(this.tfm){for(c in this.tfm)s[c]=this.tfm[c];s.svg&&(s.renderTransform(),n.setAttribute("data-svg-origin",this.svgo||"")),u=$g(),(!u||!u.isStart)&&!a[xn]&&(T1(a),s.zOrigin&&a[bi]&&(a[bi]+=" "+s.zOrigin+"px",s.zOrigin=0,s.renderTransform()),s.uncache=1)}},b1=function(e,n){var a={target:e,props:[],revert:DL,save:NL};return e._gsap||Ai.core.getCache(e),n&&e.style&&e.nodeType&&n.split(",").forEach(function(s){return a.save(s)}),a},A1,hg=function(e,n){var a=hs.createElementNS?hs.createElementNS((n||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):hs.createElement(e);return a&&a.style?a:hs.createElement(e)},Vi=function o(e,n,a){var s=getComputedStyle(e);return s[n]||s.getPropertyValue(n.replace(e_,"-$1").toLowerCase())||s.getPropertyValue(n)||!a&&o(e,Il(n)||n,1)||""},CM="O,Moz,ms,Ms,Webkit".split(","),Il=function(e,n,a){var s=n||$s,u=s.style,c=5;if(e in u&&!a)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);c--&&!(CM[c]+e in u););return c<0?null:(c===3?"ms":c>=0?CM[c]:"")+e},pg=function(){_L()&&window.document&&(bM=window,hs=bM.document,Tl=hs.documentElement,$s=hg("div")||{style:{}},hg("div"),xn=Il(xn),bi=xn+"Origin",$s.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",A1=!!Il("perspective"),$g=Ai.core.reverting,Jg=1)},wM=function(e){var n=e.ownerSVGElement,a=hg("svg",n&&n.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),s=e.cloneNode(!0),u;s.style.display="block",a.appendChild(s),Tl.appendChild(a);try{u=s.getBBox()}catch{}return a.removeChild(s),Tl.removeChild(a),u},NM=function(e,n){for(var a=n.length;a--;)if(e.hasAttribute(n[a]))return e.getAttribute(n[a])},R1=function(e){var n,a;try{n=e.getBBox()}catch{n=wM(e),a=1}return n&&(n.width||n.height)||a||(n=wM(e)),n&&!n.width&&!n.x&&!n.y?{x:+NM(e,["x","cx","x1"])||0,y:+NM(e,["y","cy","y1"])||0,width:0,height:0}:n},C1=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&R1(e))},Ss=function(e,n){if(n){var a=e.style,s;n in Ar&&n!==bi&&(n=xn),a.removeProperty?(s=n.substr(0,2),(s==="ms"||n.substr(0,6)==="webkit")&&(n="-"+n),a.removeProperty(s==="--"?n:n.replace(e_,"-$1").toLowerCase())):a.removeAttribute(n)}},ps=function(e,n,a,s,u,c){var d=new Ti(e._pt,n,a,0,1,c?E1:M1);return e._pt=d,d.b=s,d.e=u,e._props.push(a),d},DM={deg:1,rad:1,turn:1},LL={grid:1,flex:1},ys=function o(e,n,a,s){var u=parseFloat(a)||0,c=(a+"").trim().substr((u+"").length)||"px",d=$s.style,p=vL.test(n),m=e.tagName.toLowerCase()==="svg",g=(m?"client":"offset")+(p?"Width":"Height"),_=100,v=s==="px",x=s==="%",E,M,S,T;if(s===c||!u||DM[s]||DM[c])return u;if(c!=="px"&&!v&&(u=o(e,n,a,"px")),T=e.getCTM&&C1(e),(x||c==="%")&&(Ar[n]||~n.indexOf("adius")))return E=T?e.getBBox()[p?"width":"height"]:e[g],An(x?u/E*_:u/100*E);if(d[p?"width":"height"]=_+(v?c:s),M=s!=="rem"&&~n.indexOf("adius")||s==="em"&&e.appendChild&&!m?e:e.parentNode,T&&(M=(e.ownerSVGElement||{}).parentNode),(!M||M===hs||!M.appendChild)&&(M=hs.body),S=M._gsap,S&&x&&S.width&&p&&S.time===Hi.time&&!S.uncache)return An(u/S.width*_);if(x&&(n==="height"||n==="width")){var A=e.style[n];e.style[n]=_+s,E=e[g],A?e.style[n]=A:Ss(e,n)}else(x||c==="%")&&!LL[Vi(M,"display")]&&(d.position=Vi(e,"position")),M===e&&(d.position="static"),M.appendChild($s),E=$s[g],M.removeChild($s),d.position="absolute";return p&&x&&(S=to(M),S.time=Hi.time,S.width=M[g]),An(v?E*u/_:E&&u?_/E*u:0)},mr=function(e,n,a,s){var u;return Jg||pg(),n in Va&&n!=="transform"&&(n=Va[n],~n.indexOf(",")&&(n=n.split(",")[0])),Ar[n]&&n!=="transform"?(u=cc(e,s),u=n!=="transformOrigin"?u[n]:u.svg?u.origin:Vd(Vi(e,bi))+" "+u.zOrigin+"px"):(u=e.style[n],(!u||u==="auto"||s||~(u+"").indexOf("calc("))&&(u=Gd[n]&&Gd[n](e,n,a)||Vi(e,n)||YE(e,n)||(n==="opacity"?1:0))),a&&!~(u+"").trim().indexOf(" ")?ys(e,n,u,a)+a:u},UL=function(e,n,a,s){if(!a||a==="none"){var u=Il(n,e,1),c=u&&Vi(e,u,1);c&&c!==a?(n=u,a=c):n==="borderColor"&&(a=Vi(e,"borderTopColor"))}var d=new Ti(this._pt,e.style,n,0,1,x1),p=0,m=0,g,_,v,x,E,M,S,T,A,U,C,P;if(d.b=a,d.e=s,a+="",s+="",s.substring(0,6)==="var(--"&&(s=Vi(e,s.substring(4,s.indexOf(")")))),s==="auto"&&(M=e.style[n],e.style[n]=s,s=Vi(e,n)||s,M?e.style[n]=M:Ss(e,n)),g=[a,s],d1(g),a=g[0],s=g[1],v=a.match(xl)||[],P=s.match(xl)||[],P.length){for(;_=xl.exec(s);)S=_[0],A=s.substring(p,_.index),E?E=(E+1)%5:(A.substr(-5)==="rgba("||A.substr(-5)==="hsla(")&&(E=1),S!==(M=v[m++]||"")&&(x=parseFloat(M)||0,C=M.substr((x+"").length),S.charAt(1)==="="&&(S=El(x,S)+C),T=parseFloat(S),U=S.substr((T+"").length),p=xl.lastIndex-U.length,U||(U=U||ki.units[n]||C,p===s.length&&(s+=U,d.e+=U)),C!==U&&(x=ys(e,n,M,U)||0),d._pt={_next:d._pt,p:A||m===1?A:",",s:x,c:T-x,m:E&&E<4||n==="zIndex"?Math.round:0});d.c=p<s.length?s.substring(p,s.length):""}else d.r=n==="display"&&s==="none"?E1:M1;return VE.test(s)&&(d.e=0),this._pt=d,d},LM={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},OL=function(e){var n=e.split(" "),a=n[0],s=n[1]||"50%";return(a==="top"||a==="bottom"||s==="left"||s==="right")&&(e=a,a=s,s=e),n[0]=LM[a]||a,n[1]=LM[s]||s,n.join(" ")},PL=function(e,n){if(n.tween&&n.tween._time===n.tween._dur){var a=n.t,s=a.style,u=n.u,c=a._gsap,d,p,m;if(u==="all"||u===!0)s.cssText="",p=1;else for(u=u.split(","),m=u.length;--m>-1;)d=u[m],Ar[d]&&(p=1,d=d==="transformOrigin"?bi:xn),Ss(a,d);p&&(Ss(a,xn),c&&(c.svg&&a.removeAttribute("transform"),s.scale=s.rotate=s.translate="none",cc(a,1),c.uncache=1,T1(s)))}},Gd={clearProps:function(e,n,a,s,u){if(u.data!=="isFromStart"){var c=e._pt=new Ti(e._pt,n,a,0,0,PL);return c.u=s,c.pr=-10,c.tween=u,e._props.push(a),1}}},uc=[1,0,0,1,0,0],w1={},N1=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},UM=function(e){var n=Vi(e,xn);return N1(n)?uc:n.substr(7).match(GE).map(An)},t_=function(e,n){var a=e._gsap||to(e),s=e.style,u=UM(e),c,d,p,m;return a.svg&&e.getAttribute("transform")?(p=e.transform.baseVal.consolidate().matrix,u=[p.a,p.b,p.c,p.d,p.e,p.f],u.join(",")==="1,0,0,1,0,0"?uc:u):(u===uc&&!e.offsetParent&&e!==Tl&&!a.svg&&(p=s.display,s.display="block",c=e.parentNode,(!c||!e.offsetParent&&!e.getBoundingClientRect().width)&&(m=1,d=e.nextElementSibling,Tl.appendChild(e)),u=UM(e),p?s.display=p:Ss(e,"display"),m&&(d?c.insertBefore(e,d):c?c.appendChild(e):Tl.removeChild(e))),n&&u.length>6?[u[0],u[1],u[4],u[5],u[12],u[13]]:u)},mg=function(e,n,a,s,u,c){var d=e._gsap,p=u||t_(e,!0),m=d.xOrigin||0,g=d.yOrigin||0,_=d.xOffset||0,v=d.yOffset||0,x=p[0],E=p[1],M=p[2],S=p[3],T=p[4],A=p[5],U=n.split(" "),C=parseFloat(U[0])||0,P=parseFloat(U[1])||0,F,b,w,z;a?p!==uc&&(b=x*S-E*M)&&(w=C*(S/b)+P*(-M/b)+(M*A-S*T)/b,z=C*(-E/b)+P*(x/b)-(x*A-E*T)/b,C=w,P=z):(F=R1(e),C=F.x+(~U[0].indexOf("%")?C/100*F.width:C),P=F.y+(~(U[1]||U[0]).indexOf("%")?P/100*F.height:P)),s||s!==!1&&d.smooth?(T=C-m,A=P-g,d.xOffset=_+(T*x+A*M)-T,d.yOffset=v+(T*E+A*S)-A):d.xOffset=d.yOffset=0,d.xOrigin=C,d.yOrigin=P,d.smooth=!!s,d.origin=n,d.originIsAbsolute=!!a,e.style[bi]="0px 0px",c&&(ps(c,d,"xOrigin",m,C),ps(c,d,"yOrigin",g,P),ps(c,d,"xOffset",_,d.xOffset),ps(c,d,"yOffset",v,d.yOffset)),e.setAttribute("data-svg-origin",C+" "+P)},cc=function(e,n){var a=e._gsap||new p1(e);if("x"in a&&!n&&!a.uncache)return a;var s=e.style,u=a.scaleX<0,c="px",d="deg",p=getComputedStyle(e),m=Vi(e,bi)||"0",g,_,v,x,E,M,S,T,A,U,C,P,F,b,w,z,B,q,Q,ae,G,$,V,k,se,ne,ue,ye,He,et,L,J;return g=_=v=M=S=T=A=U=C=0,x=E=1,a.svg=!!(e.getCTM&&C1(e)),p.translate&&((p.translate!=="none"||p.scale!=="none"||p.rotate!=="none")&&(s[xn]=(p.translate!=="none"?"translate3d("+(p.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(p.rotate!=="none"?"rotate("+p.rotate+") ":"")+(p.scale!=="none"?"scale("+p.scale.split(" ").join(",")+") ":"")+(p[xn]!=="none"?p[xn]:"")),s.scale=s.rotate=s.translate="none"),b=t_(e,a.svg),a.svg&&(a.uncache?(se=e.getBBox(),m=a.xOrigin-se.x+"px "+(a.yOrigin-se.y)+"px",k=""):k=!n&&e.getAttribute("data-svg-origin"),mg(e,k||m,!!k||a.originIsAbsolute,a.smooth!==!1,b)),P=a.xOrigin||0,F=a.yOrigin||0,b!==uc&&(q=b[0],Q=b[1],ae=b[2],G=b[3],g=$=b[4],_=V=b[5],b.length===6?(x=Math.sqrt(q*q+Q*Q),E=Math.sqrt(G*G+ae*ae),M=q||Q?pl(Q,q)*Qs:0,A=ae||G?pl(ae,G)*Qs+M:0,A&&(E*=Math.abs(Math.cos(A*bl))),a.svg&&(g-=P-(P*q+F*ae),_-=F-(P*Q+F*G))):(J=b[6],et=b[7],ue=b[8],ye=b[9],He=b[10],L=b[11],g=b[12],_=b[13],v=b[14],w=pl(J,He),S=w*Qs,w&&(z=Math.cos(-w),B=Math.sin(-w),k=$*z+ue*B,se=V*z+ye*B,ne=J*z+He*B,ue=$*-B+ue*z,ye=V*-B+ye*z,He=J*-B+He*z,L=et*-B+L*z,$=k,V=se,J=ne),w=pl(-ae,He),T=w*Qs,w&&(z=Math.cos(-w),B=Math.sin(-w),k=q*z-ue*B,se=Q*z-ye*B,ne=ae*z-He*B,L=G*B+L*z,q=k,Q=se,ae=ne),w=pl(Q,q),M=w*Qs,w&&(z=Math.cos(w),B=Math.sin(w),k=q*z+Q*B,se=$*z+V*B,Q=Q*z-q*B,V=V*z-$*B,q=k,$=se),S&&Math.abs(S)+Math.abs(M)>359.9&&(S=M=0,T=180-T),x=An(Math.sqrt(q*q+Q*Q+ae*ae)),E=An(Math.sqrt(V*V+J*J)),w=pl($,V),A=Math.abs(w)>2e-4?w*Qs:0,C=L?1/(L<0?-L:L):0),a.svg&&(k=e.getAttribute("transform"),a.forceCSS=e.setAttribute("transform","")||!N1(Vi(e,xn)),k&&e.setAttribute("transform",k))),Math.abs(A)>90&&Math.abs(A)<270&&(u?(x*=-1,A+=M<=0?180:-180,M+=M<=0?180:-180):(E*=-1,A+=A<=0?180:-180)),n=n||a.uncache,a.x=g-((a.xPercent=g&&(!n&&a.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-g)?-50:0)))?e.offsetWidth*a.xPercent/100:0)+c,a.y=_-((a.yPercent=_&&(!n&&a.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-_)?-50:0)))?e.offsetHeight*a.yPercent/100:0)+c,a.z=v+c,a.scaleX=An(x),a.scaleY=An(E),a.rotation=An(M)+d,a.rotationX=An(S)+d,a.rotationY=An(T)+d,a.skewX=A+d,a.skewY=U+d,a.transformPerspective=C+c,(a.zOrigin=parseFloat(m.split(" ")[2])||!n&&a.zOrigin||0)&&(s[bi]=Vd(m)),a.xOffset=a.yOffset=0,a.force3D=ki.force3D,a.renderTransform=a.svg?FL:A1?D1:IL,a.uncache=0,a},Vd=function(e){return(e=e.split(" "))[0]+" "+e[1]},l0=function(e,n,a){var s=ai(n);return An(parseFloat(n)+parseFloat(ys(e,"x",a+"px",s)))+s},IL=function(e,n){n.z="0px",n.rotationY=n.rotationX="0deg",n.force3D=0,D1(e,n)},Zs="0deg",Hu="0px",Ks=") ",D1=function(e,n){var a=n||this,s=a.xPercent,u=a.yPercent,c=a.x,d=a.y,p=a.z,m=a.rotation,g=a.rotationY,_=a.rotationX,v=a.skewX,x=a.skewY,E=a.scaleX,M=a.scaleY,S=a.transformPerspective,T=a.force3D,A=a.target,U=a.zOrigin,C="",P=T==="auto"&&e&&e!==1||T===!0;if(U&&(_!==Zs||g!==Zs)){var F=parseFloat(g)*bl,b=Math.sin(F),w=Math.cos(F),z;F=parseFloat(_)*bl,z=Math.cos(F),c=l0(A,c,b*z*-U),d=l0(A,d,-Math.sin(F)*-U),p=l0(A,p,w*z*-U+U)}S!==Hu&&(C+="perspective("+S+Ks),(s||u)&&(C+="translate("+s+"%, "+u+"%) "),(P||c!==Hu||d!==Hu||p!==Hu)&&(C+=p!==Hu||P?"translate3d("+c+", "+d+", "+p+") ":"translate("+c+", "+d+Ks),m!==Zs&&(C+="rotate("+m+Ks),g!==Zs&&(C+="rotateY("+g+Ks),_!==Zs&&(C+="rotateX("+_+Ks),(v!==Zs||x!==Zs)&&(C+="skew("+v+", "+x+Ks),(E!==1||M!==1)&&(C+="scale("+E+", "+M+Ks),A.style[xn]=C||"translate(0, 0)"},FL=function(e,n){var a=n||this,s=a.xPercent,u=a.yPercent,c=a.x,d=a.y,p=a.rotation,m=a.skewX,g=a.skewY,_=a.scaleX,v=a.scaleY,x=a.target,E=a.xOrigin,M=a.yOrigin,S=a.xOffset,T=a.yOffset,A=a.forceCSS,U=parseFloat(c),C=parseFloat(d),P,F,b,w,z;p=parseFloat(p),m=parseFloat(m),g=parseFloat(g),g&&(g=parseFloat(g),m+=g,p+=g),p||m?(p*=bl,m*=bl,P=Math.cos(p)*_,F=Math.sin(p)*_,b=Math.sin(p-m)*-v,w=Math.cos(p-m)*v,m&&(g*=bl,z=Math.tan(m-g),z=Math.sqrt(1+z*z),b*=z,w*=z,g&&(z=Math.tan(g),z=Math.sqrt(1+z*z),P*=z,F*=z)),P=An(P),F=An(F),b=An(b),w=An(w)):(P=_,w=v,F=b=0),(U&&!~(c+"").indexOf("px")||C&&!~(d+"").indexOf("px"))&&(U=ys(x,"x",c,"px"),C=ys(x,"y",d,"px")),(E||M||S||T)&&(U=An(U+E-(E*P+M*b)+S),C=An(C+M-(E*F+M*w)+T)),(s||u)&&(z=x.getBBox(),U=An(U+s/100*z.width),C=An(C+u/100*z.height)),z="matrix("+P+","+F+","+b+","+w+","+U+","+C+")",x.setAttribute("transform",z),A&&(x.style[xn]=z)},zL=function(e,n,a,s,u){var c=360,d=Xn(u),p=parseFloat(u)*(d&&~u.indexOf("rad")?Qs:1),m=p-s,g=s+m+"deg",_,v;return d&&(_=u.split("_")[1],_==="short"&&(m%=c,m!==m%(c/2)&&(m+=m<0?c:-c)),_==="cw"&&m<0?m=(m+c*RM)%c-~~(m/c)*c:_==="ccw"&&m>0&&(m=(m-c*RM)%c-~~(m/c)*c)),e._pt=v=new Ti(e._pt,n,a,s,m,SL),v.e=g,v.u="deg",e._props.push(a),v},OM=function(e,n){for(var a in n)e[a]=n[a];return e},BL=function(e,n,a){var s=OM({},a._gsap),u="perspective,force3D,transformOrigin,svgOrigin",c=a.style,d,p,m,g,_,v,x,E;s.svg?(m=a.getAttribute("transform"),a.setAttribute("transform",""),c[xn]=n,d=cc(a,1),Ss(a,xn),a.setAttribute("transform",m)):(m=getComputedStyle(a)[xn],c[xn]=n,d=cc(a,1),c[xn]=m);for(p in Ar)m=s[p],g=d[p],m!==g&&u.indexOf(p)<0&&(x=ai(m),E=ai(g),_=x!==E?ys(a,p,m,E):parseFloat(m),v=parseFloat(g),e._pt=new Ti(e._pt,d,p,_,v-_,dg),e._pt.u=E||0,e._props.push(p));OM(d,s)};Ei("padding,margin,Width,Radius",function(o,e){var n="Top",a="Right",s="Bottom",u="Left",c=(e<3?[n,a,s,u]:[n+u,n+a,s+a,s+u]).map(function(d){return e<2?o+d:"border"+d+o});Gd[e>1?"border"+o:o]=function(d,p,m,g,_){var v,x;if(arguments.length<4)return v=c.map(function(E){return mr(d,E,m)}),x=v.join(" "),x.split(v[0]).length===5?v[0]:x;v=(g+"").split(" "),x={},c.forEach(function(E,M){return x[E]=v[M]=v[M]||v[(M-1)/2|0]}),d.init(p,x,_)}});var L1={name:"css",register:pg,targetTest:function(e){return e.style&&e.nodeType},init:function(e,n,a,s,u){var c=this._props,d=e.style,p=a.vars.startAt,m,g,_,v,x,E,M,S,T,A,U,C,P,F,b,w,z;Jg||pg(),this.styles=this.styles||b1(e),w=this.styles.props,this.tween=a;for(M in n)if(M!=="autoRound"&&(g=n[M],!(Bi[M]&&m1(M,n,a,s,e,u)))){if(x=typeof g,E=Gd[M],x==="function"&&(g=g.call(a,s,e,u),x=typeof g),x==="string"&&~g.indexOf("random(")&&(g=rc(g)),E)E(this,e,M,g,a)&&(b=1);else if(M.substr(0,2)==="--")m=(getComputedStyle(e).getPropertyValue(M)+"").trim(),g+="",gs.lastIndex=0,gs.test(m)||(S=ai(m),T=ai(g),T?S!==T&&(m=ys(e,M,m,T)+T):S&&(g+=S)),this.add(d,"setProperty",m,g,s,u,0,0,M),c.push(M),w.push(M,0,d[M]);else if(x!=="undefined"){if(p&&M in p?(m=typeof p[M]=="function"?p[M].call(a,s,e,u):p[M],Xn(m)&&~m.indexOf("random(")&&(m=rc(m)),ai(m+"")||m==="auto"||(m+=ki.units[M]||ai(mr(e,M))||""),(m+"").charAt(1)==="="&&(m=mr(e,M))):m=mr(e,M),v=parseFloat(m),A=x==="string"&&g.charAt(1)==="="&&g.substr(0,2),A&&(g=g.substr(2)),_=parseFloat(g),M in Va&&(M==="autoAlpha"&&(v===1&&mr(e,"visibility")==="hidden"&&_&&(v=0),w.push("visibility",0,d.visibility),ps(this,d,"visibility",v?"inherit":"hidden",_?"inherit":"hidden",!_)),M!=="scale"&&M!=="transform"&&(M=Va[M],~M.indexOf(",")&&(M=M.split(",")[0]))),U=M in Ar,U){if(this.styles.save(M),z=g,x==="string"&&g.substring(0,6)==="var(--"){if(g=Vi(e,g.substring(4,g.indexOf(")"))),g.substring(0,5)==="calc("){var B=e.style.perspective;e.style.perspective=g,g=Vi(e,"perspective"),B?e.style.perspective=B:Ss(e,"perspective")}_=parseFloat(g)}if(C||(P=e._gsap,P.renderTransform&&!n.parseTransform||cc(e,n.parseTransform),F=n.smoothOrigin!==!1&&P.smooth,C=this._pt=new Ti(this._pt,d,xn,0,1,P.renderTransform,P,0,-1),C.dep=1),M==="scale")this._pt=new Ti(this._pt,P,"scaleY",P.scaleY,(A?El(P.scaleY,A+_):_)-P.scaleY||0,dg),this._pt.u=0,c.push("scaleY",M),M+="X";else if(M==="transformOrigin"){w.push(bi,0,d[bi]),g=OL(g),P.svg?mg(e,g,0,F,0,this):(T=parseFloat(g.split(" ")[2])||0,T!==P.zOrigin&&ps(this,P,"zOrigin",P.zOrigin,T),ps(this,d,M,Vd(m),Vd(g)));continue}else if(M==="svgOrigin"){mg(e,g,1,F,0,this);continue}else if(M in w1){zL(this,P,M,v,A?El(v,A+g):g);continue}else if(M==="smoothOrigin"){ps(this,P,"smooth",P.smooth,g);continue}else if(M==="force3D"){P[M]=g;continue}else if(M==="transform"){BL(this,g,e);continue}}else M in d||(M=Il(M)||M);if(U||(_||_===0)&&(v||v===0)&&!xL.test(g)&&M in d)S=(m+"").substr((v+"").length),_||(_=0),T=ai(g)||(M in ki.units?ki.units[M]:S),S!==T&&(v=ys(e,M,m,T)),this._pt=new Ti(this._pt,U?P:d,M,v,(A?El(v,A+_):_)-v,!U&&(T==="px"||M==="zIndex")&&n.autoRound!==!1?EL:dg),this._pt.u=T||0,U&&z!==g?(this._pt.b=m,this._pt.e=z,this._pt.r=ML):S!==T&&T!=="%"&&(this._pt.b=m,this._pt.r=yL);else if(M in d)UL.call(this,e,M,m,A?A+g:g);else if(M in e)this.add(e,M,m||e[M],A?A+g:g,s,u);else if(M!=="parseTransform"){Vg(M,g);continue}U||(M in d?w.push(M,0,d[M]):typeof e[M]=="function"?w.push(M,2,e[M]()):w.push(M,1,m||e[M])),c.push(M)}}b&&S1(this)},render:function(e,n){if(n.tween._time||!$g())for(var a=n._pt;a;)a.r(e,a.d),a=a._next;else n.styles.revert()},get:mr,aliases:Va,getSetter:function(e,n,a){var s=Va[n];return s&&s.indexOf(",")<0&&(n=s),n in Ar&&n!==bi&&(e._gsap.x||mr(e,"x"))?a&&AM===a?n==="scale"?RL:AL:(AM=a||{})&&(n==="scale"?CL:wL):e.style&&!Bg(e.style[n])?TL:~n.indexOf("-")?bL:Kg(e,n)},core:{_removeProperty:Ss,_getMatrix:t_}};Ai.utils.checkPrefix=Il;Ai.core.getStyleSaver=b1;(function(o,e,n,a){var s=Ei(o+","+e+","+n,function(u){Ar[u]=1});Ei(e,function(u){ki.units[u]="deg",w1[u]=1}),Va[s[13]]=o+","+e,Ei(a,function(u){var c=u.split(":");Va[c[1]]=s[c[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Ei("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(o){ki.units[o]="px"});Ai.registerPlugin(L1);var qu=Ai.registerPlugin(L1)||Ai;qu.core.Tween;const HL=`
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,GL=`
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
`;class VL{particles=[];get activeCount(){return this.particles.length}clear(){this.particles.length=0}spawnIgnitionBurst(e,n,a){const s=n+a*.44;for(let u=0;u<16;u++){const c=-Math.PI*.5+(Math.random()-.5)*Math.PI*1.15,d=a*(1.1+Math.random()*1.6);this.particles.push({kind:"spark",x:e+(Math.random()-.5)*a*.16,y:s+(Math.random()-.5)*a*.08,vx:Math.cos(c)*d,vy:Math.sin(c)*d-a*.25,size:Math.max(1.5,a*(.022+Math.random()*.022)),life:0,maxLife:.34+Math.random()*.26,phase:Math.random()*Math.PI*2,wobble:(Math.random()-.5)*18,rotation:0,vRot:0})}}spawnEmber(e,n,a,s){const u=.18+Math.sin(Math.min(1,Math.max(0,s))*Math.PI*.85)*.42,c=e+(Math.random()-.5)*a*u*2,d=n+a*(.45-s*.92);this.particles.push({kind:"ember",x:c,y:d,vx:(Math.random()-.5)*a*.42,vy:-a*(.85+Math.random()*.95),size:Math.max(1.4,a*(.018+Math.random()*.028)),life:0,maxLife:.45+Math.random()*.45,phase:Math.random()*Math.PI*2,wobble:a*(.35+Math.random()*.45),rotation:0,vRot:0})}spawnFrostBurst(e,n,a){for(let s=0;s<14;s++){const u=Math.random()*Math.PI*2,c=a*(.38+Math.random()*.22),d=a*(.18+Math.random()*.32);this.particles.push({kind:"frost",x:e+Math.cos(u)*c,y:n+Math.sin(u)*c*.92,vx:Math.cos(u)*d,vy:Math.sin(u)*d+a*.14,size:Math.max(2.2,a*(.032+Math.random()*.034)),life:0,maxLife:.55+Math.random()*.42,phase:Math.random()*Math.PI*2,wobble:0,rotation:Math.random()*Math.PI,vRot:(Math.random()-.5)*2.2})}}spawnMeltDrop(e,n,a){const s=(Math.random()-.5)*a*.34,u=Math.abs(s)*.45;this.particles.push({kind:"drop",x:e+s,y:n+a*.44-u,vx:s*.12,vy:a*(.28+Math.random()*.25),size:Math.max(3,a*(.052+Math.random()*.032)),life:0,maxLife:.48+Math.random()*.26,phase:0,wobble:0,rotation:0,vRot:0})}update(e,n){for(let a=this.particles.length-1;a>=0;a--){const s=this.particles[a];if(s!==void 0){if(s.life+=e,s.life>=s.maxLife){this.particles.splice(a,1);continue}s.kind==="spark"?(s.vx*=Math.pow(.18,e),s.vy*=Math.pow(.28,e),s.vy-=n*.45*e,s.x+=s.vx*e,s.y+=s.vy*e):s.kind==="ember"?(s.phase+=e*7.5,s.x+=(s.vx+Math.sin(s.phase)*s.wobble)*e,s.y+=s.vy*e,s.vy*=Math.pow(.62,e)):s.kind==="frost"?(s.vx*=Math.pow(.24,e),s.vy+=n*.22*e,s.x+=s.vx*e,s.y+=s.vy*e,s.rotation+=s.vRot*e):s.kind==="drop"&&(s.vy+=n*4.4*e,s.x+=s.vx*e,s.y+=s.vy*e)}}}render(e,n,a){if(e.clearRect(0,0,n,a),this.particles.length!==0)for(const s of this.particles){const u=s.life/s.maxLife,c=Math.min(1,u/.14),d=1-Math.pow(u,1.7),p=Math.max(0,Math.min(1,c*d));if(e.save(),s.kind==="spark"||s.kind==="ember"){e.globalCompositeOperation="lighter";const m=s.size*(1-u*.45),g=e.createRadialGradient(s.x,s.y,0,s.x,s.y,m*2.6);s.kind==="spark"?(g.addColorStop(0,`rgba(255, 252, 232, ${p})`),g.addColorStop(.38,`rgba(255, 200, 62, ${p*.88})`),g.addColorStop(1,"rgba(255, 92, 0, 0)")):(g.addColorStop(0,`rgba(255, 240, 175, ${p})`),g.addColorStop(.42,`rgba(255, 132, 28, ${p*.8})`),g.addColorStop(1,"rgba(255, 45, 10, 0)")),e.fillStyle=g,e.beginPath(),e.arc(s.x,s.y,m*2.6,0,Math.PI*2),e.fill()}else if(s.kind==="frost"){const m=s.size*(.55+Math.sin(u*Math.PI)*.65);e.translate(s.x,s.y),e.rotate(s.rotation),e.fillStyle=`rgba(224, 244, 255, ${p*.95})`,e.shadowColor=`rgba(56, 189, 248, ${p*.85})`,e.shadowBlur=m*1.4,e.beginPath();for(let g=0;g<4;g++){const _=g*Math.PI/2,v=_+Math.PI/4,x=Math.cos(_)*m,E=Math.sin(_)*m,M=Math.cos(v)*m*.26,S=Math.sin(v)*m*.26;g===0?e.moveTo(x,E):e.lineTo(x,E),e.lineTo(M,S)}e.closePath(),e.fill()}else if(s.kind==="drop"){const m=1+Math.min(.85,u*1.1),g=s.size*(1-u*.22);e.translate(s.x,s.y),e.beginPath(),e.moveTo(0,-g*1.55*m),e.bezierCurveTo(g*.95,-g*.2,g*1.05,g*.75,0,g*1.05),e.bezierCurveTo(-g*1.05,g*.75,-g*.95,-g*.2,0,-g*1.55*m),e.closePath();const _=e.createRadialGradient(-g*.25,g*.15,g*.1,0,0,g*1.4);_.addColorStop(0,`rgba(245, 252, 255, ${p*.92})`),_.addColorStop(.55,`rgba(125, 211, 252, ${p*.72})`),_.addColorStop(1,`rgba(14, 165, 233, ${p*.38})`),e.fillStyle=_,e.fill(),e.strokeStyle=`rgba(255, 255, 255, ${p*.55})`,e.lineWidth=Math.max(.75,g*.16),e.stroke()}e.restore()}}}const U1=12,_s=new Set,gg=new Map;function O1(o,e){return _s.has(o)?!0:_s.size<U1?(_s.add(o),!0):(e!==void 0&&gg.set(o,e),!1)}function P1(o){_s.delete(o);for(const[e,n]of gg){if(_s.size>=U1)return;_s.add(e),gg.delete(e),n();return}}function kL(o){if(_s.has(o))return;const e=_s.values().next();!e.done&&e.value!==void 0&&P1(e.value),O1(o)}const XL=2.4;function zi(o,e,n){const a=o.uniforms[e];a!==void 0&&(a.value=n)}function pd(o,e){const n=new Bt;try{n.set(o)}catch{n.set(e)}return new pe(n.r,n.g,n.b)}const qL=({liked:o,defaultLiked:e=!1,onChange:n,onPhaseChange:a,size:s=64,borderColor:u="#9CA3AF",likedColor:c="#E11D48",timeScale:d=1,reducedMotion:p,disabled:m=!1,ariaLabel:g,className:_=""})=>{const v=o!==void 0,[x,E]=be.useState(e),M=v?o:x,[S,T]=be.useState(!0),[A,U]=be.useState(!1),C=be.useMemo(()=>`heart-${Math.random().toString(36).slice(2,10)}`,[]),[P,F]=be.useState(!1),b=p??A,w=be.useRef(null),z=be.useRef(null),B=be.useRef(null),q=be.useRef(null),Q=be.useRef(null),ae=be.useRef(null),G=be.useRef(null),$=be.useRef(new VL),V=be.useRef(null),k=be.useRef(null),se=be.useRef(0),ne=be.useRef(0),ue=be.useRef(!1),ye=be.useRef(!1),He=be.useRef(M),et=be.useRef(0),L=be.useRef(0),J=be.useRef(d),Me=be.useRef(a),Ae=be.useRef({hover:0,redFill:M?1:0,sparkFlash:0,shockwave:0,fireRise:M?1.45:-.25,fireTail:M?1.65:-.35,fireIntensity:0,iceFlash:0,iceProgress:0,iceOpacity:0,meltFront:1.35,meltActive:0});be.useEffect(()=>{J.current=Math.max(.1,d),V.current&&V.current.timeScale(J.current)},[d]),be.useEffect(()=>{Me.current=a},[a]),be.useEffect(()=>{if(typeof window>"u"||!window.matchMedia)return;const Ne=window.matchMedia("(prefers-reduced-motion: reduce)");U(Ne.matches);const Ye=ut=>U(ut.matches);return Ne.addEventListener("change",Ye),()=>Ne.removeEventListener("change",Ye)},[]);const Se=be.useMemo(()=>Math.round(s*XL),[s]),De=be.useCallback(Ne=>{Me.current?.(Ne)},[]),Ze=be.useCallback(Ne=>{const Ye=q.current,ut=Q.current,Et=ae.current,lt=G.current,j=B.current,st=Ae.current;if(!Ye||!ut||!Et||!lt)return;const Tt=Ne*J.current;if(ne.current+=Tt,zi(lt,"uTime",ne.current),zi(lt,"uHover",st.hover),zi(lt,"uRedFill",st.redFill),zi(lt,"uSparkFlash",st.sparkFlash),zi(lt,"uShockwave",st.shockwave),zi(lt,"uFireRise",st.fireRise),zi(lt,"uFireTail",st.fireTail),zi(lt,"uFireIntensity",st.fireIntensity),zi(lt,"uIceFlash",st.iceFlash),zi(lt,"uIceProgress",st.iceProgress),zi(lt,"uIceOpacity",st.iceOpacity),zi(lt,"uMeltFront",st.meltFront),zi(lt,"uMeltActive",st.meltActive),Ye.render(ut,Et),j){const bt=j.getContext("2d");if(bt){const Le=Math.min(window.devicePixelRatio||1,2),Lt=j.width/Le*.5,it=j.height/Le*.5;if(st.fireIntensity>.18&&st.fireRise>-.05&&st.fireTail<1.25)for(et.current+=Tt*34*st.fireIntensity;et.current>=1;){et.current-=1;const he=Math.max(0,st.fireTail),O=Math.min(1.05,Math.max(he+.05,st.fireRise)),R=he+Math.random()*(O-he);$.current.spawnEmber(Lt,it,s,R)}else et.current=0;if(st.meltActive>.3&&st.meltFront<.85&&st.meltFront>-.1)for(L.current+=Tt*12.5*st.meltActive;L.current>=1;)L.current-=1,$.current.spawnMeltDrop(Lt,it,s);else L.current=0;$.current.update(Tt,s),bt.save(),bt.setTransform(Le,0,0,Le,0,0),$.current.render(bt,Se,Se),bt.restore()}}},[s,Se]),Re=be.useCallback(()=>{if(k.current!==null)return;se.current=performance.now();const Ne=Ye=>{const ut=Math.min((Ye-se.current)/1e3,.05);se.current=Ye,Ze(ut),ue.current||$.current.activeCount>0||Ae.current.fireIntensity>.002||Ae.current.iceOpacity>.002||Ae.current.meltActive>.002||Ae.current.shockwave>.002?k.current=requestAnimationFrame(Ne):k.current=null};k.current=requestAnimationFrame(Ne)},[Ze]);be.useEffect(()=>{if(b)return;let Ne=!1;const Ye=O1(C,()=>{Ne||F(!0)});return F(Ye),()=>{Ne=!0,P1(C)}},[C,b]),be.useEffect(()=>{if(b||!P)return;const Ne=z.current,Ye=B.current;if(!Ne)return;let ut;try{ut=new FE({canvas:Ne,alpha:!0,antialias:!0,premultipliedAlpha:!1,powerPreference:"high-performance"})}catch{T(!1);return}const Et=Math.min(window.devicePixelRatio||1,2);ut.setPixelRatio(Et),ut.setSize(Se,Se,!1),ut.setClearColor(0,0),Ye&&(Ye.width=Math.round(Se*Et),Ye.height=Math.round(Se*Et),Ye.style.width=`${Se}px`,Ye.style.height=`${Se}px`);const lt=new gE,j=new bE(-1,1,1,-1,0,1),st=Ae.current,Tt=new Tr({vertexShader:HL,fragmentShader:GL,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uTime:{value:ne.current},uResolution:{value:Se*Et},uBorderColor:{value:pd(u,"#9CA3AF")},uLikedColor:{value:pd(c,"#E11D48")},uHover:{value:st.hover},uRedFill:{value:st.redFill},uSparkFlash:{value:st.sparkFlash},uShockwave:{value:st.shockwave},uFireRise:{value:st.fireRise},uFireTail:{value:st.fireTail},uFireIntensity:{value:st.fireIntensity},uIceFlash:{value:st.iceFlash},uIceProgress:{value:st.iceProgress},uIceOpacity:{value:st.iceOpacity},uMeltFront:{value:st.meltFront},uMeltActive:{value:st.meltActive}}}),bt=new zl(2,2),Le=new Er(bt,Tt);return lt.add(Le),q.current=ut,Q.current=lt,ae.current=j,G.current=Tt,T(!0),Ze(0),()=>{k.current!==null&&(cancelAnimationFrame(k.current),k.current=null),V.current?.kill(),V.current=null,bt.dispose(),Tt.dispose(),ut.dispose(),ut.forceContextLoss(),q.current=null,Q.current=null,ae.current=null,G.current=null}},[b,Se,Ze]),be.useEffect(()=>{const Ne=G.current;if(!Ne)return;const Ye=Ne.uniforms.uBorderColor,ut=Ne.uniforms.uLikedColor;Ye!==void 0&&(Ye.value=pd(u,"#9CA3AF")),ut!==void 0&&(ut.value=pd(c,"#E11D48")),Ze(0)},[u,c,Ze]);const Ve=be.useCallback(()=>{const Ne=Ae.current,Ye=w.current,ut=B.current;V.current?.kill(),ue.current=!0;const Et=Ne.iceOpacity>.05;if(ut){const j=Math.min(window.devicePixelRatio||1,2);$.current.spawnIgnitionBurst(ut.width/j*.5,ut.height/j*.5,s)}const lt=qu.timeline({onComplete:()=>{ue.current=!1,De("idle-liked")}});lt.timeScale(J.current),V.current=lt,De("igniting"),Ne.fireRise=-.22,Ne.fireTail=-.35,Ne.meltFront=1.35,Ne.meltActive=0,Ne.shockwave=0,Ne.sparkFlash=0,Et?lt.to(Ne,{iceOpacity:0,iceProgress:0,iceFlash:0,duration:.14,ease:"power2.out"},0):(Ne.iceOpacity=0,Ne.iceProgress=0,Ne.iceFlash=0),Ye&&(lt.killTweensOf(Ye),lt.fromTo(Ye,{scale:.85,x:0,rotation:0},{scale:1.15,rotation:-3.5,duration:.16,ease:"back.out(2.6)"},0).to(Ye,{scale:1.03,rotation:1.2,duration:.24,ease:"power2.out"},.16).to(Ye,{scale:1,rotation:0,duration:.32,ease:"power3.out"},.4)),lt.to(Ne,{sparkFlash:1,duration:.08,ease:"power2.out"},0).to(Ne,{sparkFlash:0,duration:.26,ease:"power2.in"},.08).to(Ne,{shockwave:1,duration:.44,ease:"expo.out"},.02).set(Ne,{shockwave:0},.48),lt.to(Ne,{fireIntensity:1,duration:.16,ease:"power2.out"},.04).call(()=>De("burning"),void 0,.14).to(Ne,{fireRise:1.46,duration:.62,ease:"power2.inOut"},.06).to(Ne,{redFill:1,duration:.22,ease:"power2.out"},.14),lt.call(()=>De("extinguishing"),void 0,.72).to(Ne,{fireTail:1.65,duration:.56,ease:"power2.out"},.64).to(Ne,{fireIntensity:0,duration:.42,ease:"power2.in"},.84),Ye&&lt.to(Ye,{scale:1.055,duration:.12,ease:"power2.out"},1.06).to(Ye,{scale:1,duration:.24,ease:"power3.out"},1.18),Re()},[De,s,Re]),gt=be.useCallback(()=>{const Ne=Ae.current,Ye=w.current,ut=B.current;V.current?.kill(),ue.current=!0;const Et=qu.timeline({onComplete:()=>{Ne.redFill=0,Ne.iceOpacity=0,Ne.iceProgress=0,Ne.meltActive=0,Ne.meltFront=1.35,ue.current=!1,De("idle-unliked")}});Et.timeScale(J.current),V.current=Et,De("freezing"),Ne.fireIntensity>.05?Et.to(Ne,{fireIntensity:0,sparkFlash:0,shockwave:0,duration:.14,ease:"power2.out"},0):(Ne.fireIntensity=0,Ne.sparkFlash=0,Ne.shockwave=0),Ne.redFill=Math.max(Ne.redFill,.85),Ne.iceProgress=0,Ne.iceOpacity=0,Ne.iceFlash=0,Ne.meltFront=1.35,Ne.meltActive=0,Ye&&(Et.killTweensOf(Ye),Et.to(Ye,{scale:.93,rotation:0,duration:.1,ease:"power3.out"},0).to(Ye,{x:-2.6,duration:.04,ease:"power1.inOut"},.07).to(Ye,{x:2.4,duration:.045,ease:"power1.inOut"},.11).to(Ye,{x:-1.4,duration:.045,ease:"power1.inOut"},.155).to(Ye,{x:.6,duration:.04,ease:"power1.inOut"},.2).to(Ye,{x:0,scale:1,duration:.16,ease:"power2.out"},.24)),Et.to(Ne,{iceFlash:.95,duration:.09,ease:"power2.out"},0).to(Ne,{iceFlash:0,duration:.28,ease:"power2.out"},.09).call(()=>{if(ut){const lt=Math.min(window.devicePixelRatio||1,2);$.current.spawnFrostBurst(ut.width/lt*.5,ut.height/lt*.5,s)}},void 0,.1),Et.to(Ne,{iceOpacity:1,duration:.16,ease:"power2.out"},.03).to(Ne,{iceProgress:1,duration:.44,ease:"power2.out"},.04).call(()=>De("frozen"),void 0,.48),Et.call(()=>De("melting"),void 0,.62).to(Ne,{meltActive:1,duration:.14,ease:"power2.out"},.6).to(Ne,{meltFront:-.28,duration:.66,ease:"power2.inOut"},.62).to(Ne,{meltActive:0,duration:.18,ease:"power2.out"},1.16).to(Ne,{iceOpacity:0,redFill:0,duration:.12,ease:"none"},1.24),Ye&&Et.to(Ye,{y:1.5,scale:.985,duration:.34,ease:"power1.inOut"},.72).to(Ye,{y:0,scale:1,duration:.26,ease:"power3.out"},1.06),Re()},[De,s,Re]);be.useEffect(()=>{if(He.current!==M){if(He.current=M,b||!S){De(M?"idle-liked":"idle-unliked");return}M?Ve():gt()}},[M,b,S,Ve,gt,De]);const mt=be.useCallback(Ne=>{m||Ne.pointerType!=="mouse"||b||!S||(ye.current=!0,qu.to(Ae.current,{hover:1,duration:.18,ease:"power2.out",onUpdate:()=>Ze(0)}))},[m,b,S,Ze]),Kt=be.useCallback(()=>{ye.current&&(ye.current=!1,qu.to(Ae.current,{hover:0,duration:.2,ease:"power2.out",onUpdate:()=>Ze(0)}))},[Ze]),Pt=be.useCallback(()=>{if(m)return;!b&&!P&&(kL(C),F(!0));const Ne=!M;v||E(Ne),n?.(Ne)},[m,v,M,n,b,P,C]),wt=g??(M?"Remover curtida":"Curtir"),rt=b||!S||!P;return I.jsx("button",{type:"button",className:`elemental-heart-button ${_}`.trim(),style:{width:s,height:s},"aria-pressed":M,"aria-label":wt,disabled:m,onClick:Pt,onPointerEnter:mt,onPointerLeave:Kt,children:I.jsx("span",{className:"elemental-heart-hover-shell","aria-hidden":"true",children:I.jsx("span",{ref:w,className:"elemental-heart-stage",children:rt?I.jsx("svg",{viewBox:"0 0 32 30",className:"elemental-heart-fallback-svg",fill:"none",children:I.jsx("path",{className:"elemental-heart-fallback-path",d:"M16 27.6C15.5 27.6 15.1 27.4 14.7 27.1C9.5 22.8 3.2 17.5 3.2 10.6C3.2 6.1 6.7 2.8 10.9 2.8C13.2 2.8 15 3.9 16 5.4C17 3.9 18.8 2.8 21.1 2.8C25.3 2.8 28.8 6.1 28.8 10.6C28.8 17.5 22.5 22.8 17.3 27.1C16.9 27.4 16.5 27.6 16 27.6Z",fill:M?c:"transparent",stroke:M?c:u,strokeWidth:"2.1",strokeLinejoin:"round"})}):I.jsxs(I.Fragment,{children:[I.jsx("canvas",{ref:z,className:"elemental-heart-canvas",style:{width:Se,height:Se}}),I.jsx("canvas",{ref:B,className:"elemental-heart-particles",style:{width:Se,height:Se}})]})})})})},PM={count:0,mine:!1};function IM(o){if(typeof o!="object"||o===null)return!1;const e=o;return typeof e.count=="number"&&typeof e.mine=="boolean"}function WL(o){const e=!o.mine;return{count:Math.max(0,o.count+(e?1:-1)),mine:e}}function YL(o,e){const[n,a]=be.useState(PM),[s,u]=be.useState(!1),[c,d]=be.useState(null),p=be.useRef(!0),m=be.useRef(!1);be.useEffect(()=>(p.current=!0,()=>{p.current=!1}),[]),be.useEffect(()=>{const _=new AbortController;return a(PM),d(null),Sa.community(o,e,eo(),_.signal).then(v=>{if(!p.current||_.signal.aborted||!v.ok)return;const x=v.value;if(typeof x!="object"||x===null)return;const E=x.hearts;IM(E)&&a(E)}),()=>_.abort()},[o,e]);const g=be.useCallback(()=>{if(m.current)return;m.current=!0,u(!0),d(null);const _=n,v=WL(_);a(v),Sa.setHeart({scope:o,target:e,on:v.mine,visitorId:eo()}).then(x=>{if(p.current){if(x.ok){const E=x.value,M=typeof E=="object"&&E!==null?E.hearts:void 0;if(IM(M)){a(M);return}}if(!x.ok){a(_),d(x.error.message);return}d("nao foi possivel confirmar a curtida")}}).finally(()=>{m.current=!1,p.current&&u(!1)})},[n,o,e]);return{hearts:n,pending:s,error:c,toggle:g}}function fc({scope:o,target:e,label:n,size:a=44,hideCount:s=!1,className:u}){const{hearts:c,toggle:d,error:p}=YL(o,e),m=c.mine?"Remover curtida de":"Curtir",g=c.count===1?"1 curtida":`${c.count} curtidas`;return I.jsxs("span",{className:`heart-like${u===void 0?"":` ${u}`}`,"data-heart-scope":o,"data-heart-target":e,children:[I.jsx(qL,{liked:c.mine,onChange:d,size:a,ariaLabel:`${m} ${n} (${g})`,className:"heart-like__button"}),s?null:I.jsx("span",{className:"heart-like__count","aria-hidden":"true",children:c.count}),p===null?null:I.jsx("span",{className:"heart-like__error",role:"status",children:"não foi possível curtir agora"})]})}const Ad=4.25,FM=Ad*9/16,ml=170;function jL({covers:o,refs:e,onOpen:n}){const a=e.container.current,s=e.canvas.current;if(a===null||s===null||o.length===0)return()=>{};const u=a,c=o.map(he=>({...he})),d=c.length,p=[];let m=!1,g=0,_;try{_=new FE({canvas:s,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return u.classList.add("carousel--fallback"),()=>u.classList.remove("carousel--fallback")}_.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),_.outputColorSpace=_i,_.toneMapping=Eg,_.toneMappingExposure=1.05;const v=new gE;v.fog=new Ug(460551,.075);const x=new xa(40,1,.1,100);x.position.set(0,.15,6.2);const E=new pe(-1.25,0,0),M=new Bt(16777215),S=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,T=`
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
}`,A=document.createElement("canvas");A.width=A.height=64;const U=A.getContext("2d");if(U!==null){const he=U.createRadialGradient(32,32,0,32,32,32);he.addColorStop(0,"rgba(255,255,255,1)"),he.addColorStop(.22,"rgba(224,224,224,0.85)"),he.addColorStop(1,"rgba(150,150,150,0)"),U.fillStyle=he,U.fillRect(0,0,64,64)}const C=new hC(A);C.colorSpace=_i;const P=new Float32Array(ml*3),F=[];for(let he=0;he<ml;he++)P[he*3]=(Math.random()-.5)*26,P[he*3+1]=Math.random()*11-2,P[he*3+2]=-Math.random()*12+2,F.push(Math.random()<.16?14211288:16777215);const b=new Cr;b.setAttribute("position",new yr(P,3));const w=new Float32Array(ml*3),z=new Bt;for(let he=0;he<ml;he++)z.set(F[he]??16777215),w[he*3]=z.r,w[he*3+1]=z.g,w[he*3+2]=z.b;b.setAttribute("color",new yr(w,3));const B=new xE({map:C,size:.34,sizeAttenuation:!0,transparent:!0,opacity:.85,depthWrite:!1,blending:h0,vertexColors:!0}),q=new dC(b,B);v.add(q);const Q=new vl;Q.position.y=.72,v.add(Q);const ae=new zl(Ad,FM),G=new TC,$=[];let V=0,k=0,se=!1,ne=0,ue=0,ye=!1,He=0,et=-1;const L=he=>(he%d+d)%d;function J(){for(const he of $){let O=he.index-V;O>d/2&&(O-=d),O<-d/2&&(O+=d);const R=Math.abs(O),Z=Math.sign(O)||1,ge=Z*R*2.75,Ce=-R*1.62,Pe=Z*Math.min(R,3)*.52,de=1-Math.min(R,4)*.052;he.holder.position.set(ge,-R*.06,Ce),he.holder.rotation.y=Pe,he.holder.rotation.x=Math.min(R,3)*.015,he.holder.scale.setScalar(de);const _e=he.material.uniforms,Oe=_e.uFocus,X=_e.uOpacity,ve=_e.uLight;Oe!==void 0&&(Oe.value=Math.max(.24,1-R*.42)),X!==void 0&&(X.value=Math.max(.16,1-R*.17)),ve!==void 0&&(ve.value.x=Math.max(-.7,Math.min(1.7,(E.x-he.holder.position.x)/Ad+.5)))}}function Me(){const he=u.clientWidth,O=u.clientHeight;if(he===0||O===0)return;_.setSize(he,O,!1),x.aspect=he/O;const R=x.fov*Math.PI/180,Z=2*Math.tan(R/2),xe=FM*1.85/Z,Ce=Ad*(x.aspect<1?1.5:2.7)/(Z*x.aspect);x.position.z=Math.max(3.4,Math.min(22,Math.max(xe,Ce))),x.updateProjectionMatrix()}const Ae=new ResizeObserver(Me);Ae.observe(u),p.push(()=>Ae.disconnect());const Se=e.title.current,De=e.cta.current,Ze=e.dots.current,Re=e.index.current,Ve=he=>{const O=document.documentElement.lang.startsWith("en");return he>=1e6?(he/1e6).toFixed(1).replace(".0","").replace(".",O?".":",")+(O?"M":" mi"):he>=1e3?(he/1e3).toFixed(1).replace(".0","").replace(".",O?".":",")+(O?"K":" mil"):String(he)};function gt(){const he=L(Math.round(V));if(he===et)return;et=he;const O=c[he];if(O===void 0)return;const R=document.documentElement.lang.startsWith("en");Se!==null&&(Se.textContent=O.title),e.stats.current!==null&&(e.stats.current.textContent=`${Ve(O.views)} ${R?"views":"visualizações"} · ${O.reactions} ${R?"reactions":"reações"}`),De!==null&&(De.textContent=`${R?"See all ":"Ver as "}${O.reactions}${R?" reactions":" reações"} →`,De.setAttribute("href",O.href)),Re!==null&&(Re.textContent=`${String(he+1).padStart(2,"0")} / ${String(d).padStart(2,"0")}`),Ze!==null&&Array.from(Ze.children).forEach((Z,xe)=>Z.classList.toggle("is-active",xe===he)),u.dataset.currentKey=O.key,De!==null&&(De.dataset.currentKey=O.key)}const mt=he=>{if(!u.contains(he.target)&&he.target!==document.body)return;he.preventDefault();const O=performance.now();if(O-He<260)return;He=O;const R=Math.abs(he.deltaX)>Math.abs(he.deltaY)?he.deltaX:he.deltaY;Math.abs(R)<8||(k=L(k+(R>0?1:-1)))};window.addEventListener("wheel",mt,{passive:!1}),p.push(()=>window.removeEventListener("wheel",mt));const Kt=he=>{he.target.closest("button, a")===null&&(se=!0,ye=!1,ne=he.clientX,ue=V,u.setPointerCapture?.(he.pointerId),u.classList.add("is-dragging"))},Pt=he=>{if(!se)return;const O=he.clientX-ne;Math.abs(O)>8&&(ye=!0);const R=u.clientWidth||1;V=ue-O/(R*.42)},wt=new AC,rt=new jt,Ne=he=>{const O=s.getBoundingClientRect();rt.x=(he.clientX-O.left)/O.width*2-1,rt.y=-((he.clientY-O.top)/O.height)*2+1,wt.setFromCamera(rt,x);const Z=wt.intersectObjects($.map(Ce=>Ce.mesh),!1)[0];if(Z===void 0)return;const xe=$.find(Ce=>Ce.mesh===Z.object);if(xe===void 0)return;const ge=L(Math.round(V));if(xe.index===ge){const Ce=c[xe.index];Ce!==void 0&&n(Ce)}else k=xe.index},Ye=he=>{se&&(se=!1,u.classList.remove("is-dragging"),u.releasePointerCapture?.(he.pointerId),ye?k=Math.round(V):Ne(he))};u.addEventListener("pointerdown",Kt),u.addEventListener("pointermove",Pt),u.addEventListener("pointerup",Ye),u.addEventListener("pointercancel",Ye),p.push(()=>{u.removeEventListener("pointerdown",Kt),u.removeEventListener("pointermove",Pt),u.removeEventListener("pointerup",Ye),u.removeEventListener("pointercancel",Ye)});const ut=he=>{const O=he.target;O!==null&&(O.tagName==="INPUT"||O.tagName==="TEXTAREA")||(he.key==="ArrowRight"&&(k=L(k+1),he.preventDefault()),he.key==="ArrowLeft"&&(k=L(k-1),he.preventDefault()))};window.addEventListener("keydown",ut),p.push(()=>window.removeEventListener("keydown",ut));const Et=()=>{et=-1,gt()};document.addEventListener("langchange",Et),p.push(()=>document.removeEventListener("langchange",Et));const lt=()=>{k=L(k-1)},j=()=>{k=L(k+1)},st=he=>{const O=he.target.closest(".carousel__dot");if(O===null)return;const R=Number(O.dataset.i??"0");k=L(R)};e.prev.current?.addEventListener("click",lt),e.next.current?.addEventListener("click",j),Ze?.addEventListener("click",st),p.push(()=>{e.prev.current?.removeEventListener("click",lt),e.next.current?.removeEventListener("click",j),Ze?.removeEventListener("click",st)});const Tt={thrash:{rim:15132394,embers:[13158608,8158342]},goth:{rim:16777215,embers:[16777215,14211288]},cyberpunk:{rim:2289919,embers:[16723349,2289919]}},bt=he=>{const O=Tt[he]??{rim:15132394,embers:[13158608,8158342]};M.set(O.rim);for(let R=0;R<ml;R++){const Z=O.embers[R%O.embers.length]??16777215;z.set(Z),w[R*3]=z.r,w[R*3+1]=z.g,w[R*3+2]=z.b}b.attributes.color.needsUpdate=!0},Le=he=>{const O=he.detail;bt(O?.theme??"thrash")};document.addEventListener("themechange",Le),p.push(()=>document.removeEventListener("themechange",Le)),bt(document.documentElement.getAttribute("data-theme")??"thrash");const Lt=new RC;function it(){if(m)return;const he=Math.min(Lt.getDelta(),.05);if(!se){const xe=k-V;V+=xe*Math.min(1,he*7.5),Math.abs(xe)<5e-4&&(V=k)}J();const O=$[L(Math.round(V))],R=Lt.elapsedTime;if(O!==void 0){const xe=O.holder.position.x-1.25+Math.sin(R*.33)*.22;E.x+=(xe-E.x)*Math.min(1,he*2.6);const ge=1+.06*Math.sin(R*7.3)*Math.sin(R*3.1);for(const Pe of $){const de=Pe.material.uniforms.uRadius;de!==void 0&&(de.value=1.7*ge)}const Ce=1+.035*(.5+.5*Math.sin(R*.62));O.holder.scale.multiplyScalar(Ce)}const Z=b.attributes.position.array;for(let xe=0;xe<ml;xe++)Z[xe*3+1]=(Z[xe*3+1]??0)+he*(.12+xe%7*.012),Z[xe*3]=(Z[xe*3]??0)+Math.sin(Lt.elapsedTime*.4+xe)*he*.035,(Z[xe*3+1]??0)>9&&(Z[xe*3+1]=-2);b.attributes.position.needsUpdate=!0,Q.rotation.y=Math.sin(Lt.elapsedTime*.25)*.035,_.render(v,x),gt(),g=requestAnimationFrame(it)}return Promise.all(c.map((he,O)=>new Promise(R=>{G.load(he.texture,Z=>{Z.colorSpace=_r,Z.anisotropy=_.capabilities.getMaxAnisotropy();const xe=new Tr({vertexShader:S,fragmentShader:T,uniforms:{uMap:{value:Z},uLight:{value:new jt(.2,.5)},uRadius:{value:1.7},uDark:{value:.16},uAmbient:{value:.16},uFocus:{value:0},uOpacity:{value:0},uRim:{value:M}},transparent:!0}),ge=new Er(ae,xe),Ce=new vl;Ce.add(ge),Q.add(Ce),$.push({holder:Ce,mesh:ge,material:xe,cover:he,index:O}),R()},void 0,()=>R())}))).then(()=>{if(!m){if($.length===0){u.classList.add("carousel--fallback");return}Me(),gt(),u.classList.add("is-ready"),it()}}),()=>{m=!0,cancelAnimationFrame(g);for(const he of p)he();for(const he of $){he.mesh.material.dispose();const O=he.mesh.material.uniforms.uMap;O!==void 0&&O.value?.dispose()}ae.dispose(),b.dispose(),B.dispose(),C.dispose(),_.dispose(),u.classList.remove("is-ready","is-dragging")}}function ZL({covers:o}){const{navigate:e}=hc(),n=Rr(),a=be.useRef(null),s=be.useRef(null),u=be.useRef(null),c=be.useRef(null),d=be.useRef(null),p=be.useRef(null),m=be.useRef(null),g=be.useRef(null),_=be.useRef(null),v=be.useCallback(x=>{e(x.href)},[e]);return be.useEffect(()=>jL({covers:o,refs:{container:a,canvas:s,title:u,stats:c,cta:d,index:p,dots:m,prev:g,next:_},onOpen:v}),[o,v]),I.jsxs("section",{className:"carousel",id:"carousel",ref:a,children:[I.jsx("canvas",{id:"carousel-canvas",ref:s}),I.jsx("div",{className:"carousel__scrim","aria-hidden":"true"}),I.jsxs("div",{className:"candle candle--scene","aria-hidden":"true",children:[I.jsx("span",{className:"candle__glow"}),I.jsx("span",{className:"candle__stick"}),I.jsx("span",{className:"candle__flame"})]}),I.jsx("button",{className:"carousel__arrow carousel__arrow--prev",type:"button","aria-label":kt("carousel.prev",n),ref:g,children:I.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.6",children:I.jsx("path",{d:"M15 5l-7 7 7 7"})})}),I.jsx("button",{className:"carousel__arrow carousel__arrow--next",type:"button","aria-label":kt("carousel.next",n),ref:_,children:I.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.6",children:I.jsx("path",{d:"M9 5l7 7-7 7"})})}),I.jsxs("div",{className:"carousel__meta",children:[I.jsxs("span",{className:"carousel__index",id:"carousel-index",ref:p,children:["01 / ",String(o.length).padStart(2,"0")]}),I.jsx("h2",{className:"carousel__title",id:"carousel-title",ref:u}),I.jsx("p",{className:"carousel__stats",id:"carousel-stats",ref:c}),I.jsx("a",{className:"carousel__cta",id:"carousel-cta",href:o[0]?.href??"/covers/",ref:d,children:kt("carousel.ctaFallback",n)})]}),I.jsx("div",{className:"carousel__dots",id:"carousel-dots",ref:m,children:o.map((x,E)=>I.jsx("button",{type:"button",className:E===0?"carousel__dot is-active":"carousel__dot","data-i":E,"aria-label":x.title},x.key))}),I.jsx("p",{className:"carousel__hint",children:kt("carousel.hint",n)}),I.jsx("script",{type:"application/json",id:"covers-data",suppressHydrationWarning:!0,children:JSON.stringify(o)})]})}function KL(o){let e=o;const n=new Set,a=s=>{for(const u of[...n])u()};return{get:()=>e,set(s){Object.is(s,e)||(e=s,a())},update(s){this.set(s(e))},subscribe(s,u){let c=s(e);const d=()=>{const p=s(e);if(Object.is(p,c))return;const m=c;c=p,u(p,m)};return n.add(d),()=>{n.delete(d)}}}}const QL={hearts:{},ratings:{},pending:{}};function JL(){return KL(QL)}function I1(o,e){return o.hearts[e]??{count:0,mine:!1}}function F1(o,e){return o.ratings[e]??{avg:0,count:0,mine:0}}function $L(o,e){const n=o.mine,a=n>0?Math.max(1,o.count):o.count+1,s=(o.avg||0)*o.count,u=n>0?s-n+e:s+e;return{avg:Math.round(u/a*100)/100,count:a,mine:e}}function eU(o){const e=!o.mine;return{count:Math.max(0,o.count+(e?1:-1)),mine:e}}class tU{store;constructor(e=JL()){this.store=e}get state(){return this.store.get()}subscribe(e){return this.store.subscribe(n=>n,e)}async hydrate(e,n){if(e.length===0)return;const a=await Sa.gallery(e,n);a.ok&&this.store.update(s=>({...s,hearts:{...s.hearts,...a.value.hearts},ratings:{...s.ratings,...a.value.ratings}}))}async hydrateOne(e,n,a){const s=await Sa.community(e,n,a);if(!s.ok)return;const u=s.value;this.store.update(c=>({...c,hearts:u.hearts===void 0?c.hearts:{...c.hearts,[n]:u.hearts},ratings:u.ratings===void 0?c.ratings:{...c.ratings,[n]:u.ratings}}))}async toggleHeart(e){const n=I1(this.state,e.id),a=eU(n);this.store.update(u=>({...u,hearts:{...u.hearts,[e.id]:a},pending:{...u.pending,[e.id]:!0}}));const s=await Sa.setHeart({scope:e.scope,target:e.id,on:a.mine,visitorId:e.visitorId});this.store.update(u=>{const c={...u.pending};return delete c[e.id],s.ok?{...u,hearts:{...u.hearts,[e.id]:s.value.hearts},pending:c}:{...u,hearts:{...u.hearts,[e.id]:n},pending:c}})}async rate(e){const n=F1(this.state,e.id),a=$L(n,e.rating);this.store.update(u=>({...u,ratings:{...u.ratings,[e.id]:a}}));const s=await Sa.setRating({scope:e.scope,target:e.id,rating:e.rating,visitorId:e.visitorId});this.store.update(u=>s.ok?{...u,ratings:{...u.ratings,[e.id]:s.value.rating}}:{...u,ratings:{...u.ratings,[e.id]:n}})}async comment(e,n,a,s){const u=a.trim();return u.length===0?!1:(await Sa.comment({scope:e,target:n,body:u,visitorId:s})).ok}}const zM=new Map;function nU(o){let e=zM.get(o);return e===void 0&&(e=new tU,zM.set(o,e)),e}function iU(o,e){const n=be.useMemo(()=>nU(o),[o]),a=be.useSyncExternalStore(d=>n.subscribe(()=>d()),()=>n.state,()=>n.state),s=e.join(",");be.useEffect(()=>{e.length!==0&&n.hydrate(e,eo())},[n,s,e]);const u=be.useCallback(d=>{n.toggleHeart({id:d,scope:o,visitorId:eo()})},[n,o]),c=be.useCallback((d,p)=>{p<1||p>5||n.rate({id:d,rating:p,scope:o,visitorId:eo()})},[n,o]);return{hearts:d=>I1(a,d),ratings:d=>F1(a,d),toggleHeart:u,rate:c}}function Qu({html:o}){return I.jsx("span",{dangerouslySetInnerHTML:{__html:o}})}function Sc({message:o}){return I.jsx("p",{className:"empty",children:o})}function z1({content:o}){const e=o.biography;return e===null?I.jsx(Sc,{message:"Biografia indisponível — rode `npm run content`."}):I.jsxs("article",{className:"bio",children:[I.jsxs("header",{className:"bio__hero",children:[I.jsx("p",{className:"bio__eyebrow fade-up",children:e.eyebrow}),I.jsx("h1",{className:"bio__title fade-up",children:e.title}),I.jsx("p",{className:"hero__rule fade-up"}),I.jsx("p",{className:"bio__lead fade-up",children:I.jsx(Qu,{html:e.lead})}),I.jsx("ul",{className:"bio__stats fade-up",children:e.stats.map(n=>I.jsxs("li",{className:"stat",children:[I.jsx("b",{children:n.value})," ",I.jsx("span",{children:n.label})]},n.value))})]}),I.jsxs("div",{className:"bio__body",children:[e.timeline.map(n=>I.jsxs("section",{id:n.id,className:"bio__card bio__card--milestone reveal",children:[I.jsx("h2",{children:n.title}),n.paragraphs.map((a,s)=>I.jsx("p",{children:I.jsx(Qu,{html:a})},s)),n.href!==null&&n.href!==void 0?I.jsx("a",{href:n.href,rel:"noopener",children:"Ver fonte"}):null]},n.id)),I.jsxs("section",{className:"bio__card bio__wiki reveal",children:[I.jsxs("div",{className:"bio__wiki-head",children:[I.jsx("h2",{className:"bio__h2",children:e.wiki.title}),I.jsx("span",{className:"bio__tag",children:"Wikipédia"})]}),e.wiki.paragraphs.map((n,a)=>I.jsx("p",{children:I.jsx(Qu,{html:n})},a)),e.wiki.discography.length>0?I.jsxs(I.Fragment,{children:[I.jsx("h3",{children:"Discografia"}),I.jsx("ul",{children:e.wiki.discography.map((n,a)=>I.jsx("li",{children:n},a))})]}):null,e.wiki.externalLinks.length>0?I.jsxs(I.Fragment,{children:[I.jsx("h3",{children:"Links externos"}),I.jsx("ul",{children:e.wiki.externalLinks.map((n,a)=>I.jsx("li",{children:I.jsx("a",{href:n.href??"#",rel:"noopener",children:n.label})},a))})]}):null]}),e.references.length>0?I.jsxs("section",{className:"bio__card reveal",id:"referencias",children:[I.jsx("h2",{className:"bio__h2",children:"Referências"}),I.jsx("ol",{children:e.references.map((n,a)=>I.jsx("li",{children:n.href!==null?I.jsx("a",{href:n.href,rel:"noopener",children:n.text}):n.text},a))})]}):null]})]})}function B1({content:o}){const e=o.vision;return e===null?I.jsx(Sc,{message:"Manifesto indisponível — rode `npm run content`."}):I.jsxs("article",{className:"vision",children:[I.jsx("h1",{className:"vision__title fade-up",children:e.title}),e.blocks.map((n,a)=>I.jsxs("section",{className:"vision__block reveal",children:[n.title.length>0?I.jsx("h2",{className:"vision__h2",children:n.title}):null,n.paragraphs.map((s,u)=>I.jsx("p",{children:I.jsx(Qu,{html:s})},u))]},a)),e.quotes.map((n,a)=>I.jsx("blockquote",{children:I.jsx(Qu,{html:n})},a))]})}function H1({catalog:o}){const e=Rr(),n=be.useMemo(()=>o.songs.map(u=>({id:u.id,key:u.key,href:WM(u),title:u.title,artist:u.artist,song:u.song,views:u.views,reactions:u.totalReactions,texture:`/assets/covers/${u.id}.jpg`})),[o.songs]),a=o.songs.reduce((u,c)=>u+c.views,0),s=o.songs.reduce((u,c)=>u+c.totalReactions,0);return I.jsxs(I.Fragment,{children:[I.jsxs("section",{className:"hero hero--compact",children:[I.jsxs("h1",{className:"hero__title fade-up",children:[I.jsxs("picture",{className:"hero__logo",children:[I.jsx("source",{media:"(max-width: 1200px)",srcSet:"/assets/logo-mark-thrash-flat.png"}),I.jsx("img",{src:"/assets/logo-desktop-thrash-flat.png",alt:"maphrasquad",width:1952,height:806})]}),I.jsxs("span",{className:"hero__wordmark",children:["maphra",I.jsx("em",{children:"squad"}),"-br"]})]}),I.jsx("div",{className:"hero__rule fade-up",style:{"--d":".16s"},children:I.jsxs("svg",{viewBox:"0 0 60 24",fill:"none",stroke:"currentColor",strokeWidth:"1.2",children:[I.jsx("path",{d:"M2 12h16M42 12h16"}),I.jsx("path",{d:"M30 3l4 9-4 9-4-9z"}),I.jsx("path",{d:"M22 12l4-3M38 12l-4-3M22 12l4 3M38 12l-4 3"})]})}),I.jsxs("div",{className:"hero__stats fade-up",style:{"--d":".18s"},children:[I.jsxs("div",{className:"stat",children:[I.jsx("b",{"data-count-to":o.songs.length,children:o.songs.length}),I.jsx("span",{children:kt("stats.covers",e)})]}),I.jsxs("div",{className:"stat",children:[I.jsx("b",{children:_y(a,e)}),I.jsx("span",{children:kt("stats.views",e)})]}),I.jsxs("div",{className:"stat",children:[I.jsx("b",{"data-count-to":s,children:_y(s,e)}),I.jsx("span",{children:kt("stats.reactions",e)})]})]})]}),I.jsx(ZL,{covers:n})]})}function BM({value:o,media:e,count:n,onRate:a}){return I.jsxs("div",{className:"photo__rating","data-rating":!0,children:[[1,2,3,4,5].map(s=>I.jsx("button",{type:"button",className:"photo__star","aria-pressed":o===s,"aria-label":`Dar nota ${s} de 5`,"data-rate":s,onClick:()=>a(s),children:o>=s?"★":"☆"},s)),I.jsx("span",{className:"photo__avg","aria-hidden":"true",children:n>0?`${e.toFixed(1)} (${n})`:""})]})}function aU({content:o}){const e=o.gallery,[n,a]=be.useState(null),[s,u]=be.useState(null),c=be.useMemo(()=>e===null?[]:e.photos,[e]),d=be.useMemo(()=>c.map(M=>M.id),[c]),{ratings:p,rate:m}=iU("gallery",d),g=be.useMemo(()=>e===null?[]:n===null?e.photos:e.albums.find(M=>M.id===n)?.photos??[],[e,n]),_=s===null?-1:g.findIndex(M=>M.id===s),v=_>=0?g[_]:void 0,x=be.useCallback(M=>{if(_<0||g.length===0)return;const S=(_+M+g.length)%g.length,T=g[S];T!==void 0&&u(T.id)},[_,g]);if(be.useEffect(()=>{if(v===void 0)return;const M=S=>{S.key==="Escape"&&u(null),S.key==="ArrowLeft"&&x(-1),S.key==="ArrowRight"&&x(1)};return document.addEventListener("keydown",M),()=>document.removeEventListener("keydown",M)},[v,x]),e===null)return I.jsx(Sc,{message:"Galeria indisponível — rode `npm run content`."});const E=n===null?e.albums:e.albums.filter(M=>M.id===n);return I.jsxs("article",{children:[I.jsx("h1",{className:"analysis__title fade-up",children:e.title}),I.jsxs("p",{className:"analysis__lead fade-up",children:[e.photos.length," fotos em ",e.albums.length," álbuns."]}),I.jsxs("nav",{className:"gal-albums album-tabs","aria-label":"Álbuns",children:[I.jsx("button",{type:"button",onClick:()=>a(null),"aria-pressed":n===null,children:"Todos"}),e.albums.map(M=>I.jsx("button",{type:"button",onClick:()=>a(M.id),"aria-pressed":n===M.id,children:M.id},M.id))]}),E.map(M=>I.jsxs("section",{children:[I.jsx("h2",{children:M.id}),M.description!==null?I.jsx("p",{className:"meta",children:M.description}):null,I.jsx("div",{className:"gal-grid",children:M.photos.map(S=>I.jsxs("figure",{className:"card photo-card","data-photo":S.id,children:[I.jsx("button",{type:"button",className:"photo",onClick:()=>u(S.id),"aria-label":`Ampliar ${S.alt}`,children:I.jsx("img",{src:S.src,alt:S.alt,loading:"lazy"})}),I.jsxs("div",{className:"photo-card__bar",children:[I.jsx(fc,{scope:"gallery",target:S.id,label:S.alt,size:34}),I.jsx(BM,{value:p(S.id).mine,media:p(S.id).avg,count:p(S.id).count,onRate:T=>m(S.id,T)})]})]},S.id))})]},M.id)),v!==void 0?I.jsxs("div",{className:"gal-lightbox lightbox",role:"dialog","aria-modal":"true",onClick:()=>u(null),children:[I.jsx("button",{type:"button",className:"gal-lb__close lightbox__close",onClick:()=>u(null),"aria-label":"Fechar",children:"×"}),I.jsx("button",{type:"button",className:"gal-lb__nav gal-lb__nav--prev lightbox__nav lightbox__nav--prev","aria-label":"Foto anterior","data-prev":!0,onClick:M=>{M.stopPropagation(),x(-1)},children:"‹"}),I.jsx("button",{type:"button",className:"gal-lb__nav gal-lb__nav--next lightbox__nav lightbox__nav--next","aria-label":"Próxima foto","data-next":!0,onClick:M=>{M.stopPropagation(),x(1)},children:"›"}),I.jsx("img",{src:v.src,alt:v.alt,onClick:M=>M.stopPropagation()}),I.jsxs("p",{className:"lightbox__count","aria-live":"polite",children:[_+1," de ",g.length]}),I.jsxs("div",{className:"lightbox__bar",onClick:M=>M.stopPropagation(),children:[I.jsx(fc,{scope:"gallery",target:v.id,label:v.alt,size:38}),I.jsx(BM,{value:p(v.id).mine,media:p(v.id).avg,count:p(v.id).count,onRate:M=>m(v.id,M)})]})]}):null]})}function rU({content:o}){const e=o.analysis;return e.length===0?I.jsx(Sc,{message:"Nenhuma análise encontrada."}):I.jsxs("article",{className:"analysis",children:[I.jsx("h1",{className:"analysis__title fade-up",children:"Análises vocais"}),I.jsxs("p",{className:"analysis__lead fade-up",children:[e.reduce((n,a)=>n+a.entries.length,0)," vídeos de análise da voz da MAPHRA."]}),e.map(n=>I.jsxs("section",{className:"analysis-group reveal",children:[I.jsx("h2",{className:"analysis-group__title",children:n.entries[0]?.songKey??n.songKey}),I.jsx("ul",{children:n.entries.map(a=>I.jsxs("li",{children:[I.jsx("a",{href:`/analises/${a.id}/`,children:a.title})," ",I.jsxs("span",{className:"meta",children:["— ",a.channel,", ",yg(a.views)," views"]})]},a.id))})]},n.songKey))]})}function sU({content:o}){const e=o.suggestions;return e.length===0?I.jsx(Sc,{message:"Nenhuma sugestão encontrada."}):I.jsxs("article",{className:"suggestions",children:[I.jsx("h1",{className:"analysis__title fade-up",children:"Músicas para a MAPHRA cover"}),I.jsxs("p",{className:"analysis__lead fade-up",children:[e.length," músicas que combinam com a voz da MAPHRA."]}),I.jsx("div",{className:"grid",children:e.map(n=>I.jsxs("article",{className:"sug reveal",children:[I.jsx("h3",{children:I.jsx("a",{href:`/sugestoes/${n.id}/`,children:n.title})}),I.jsxs("p",{className:"meta",children:[n.artist," · ",n.year]}),I.jsx("p",{children:eR(n.why)})]},n.id))})]})}const n_=Object.freeze(Object.defineProperty({__proto__:null,AnalysesPage:rU,BiographyPage:z1,CoversPage:H1,GalleryPage:aU,SuggestionsPage:sU,VisionPage:B1},Symbol.toStringTag,{value:"Module"})),oU={favoriteId:null,votes:{}};function lU(o){if(!gy(o))return!1;const e=o.favoriteId,n=o.votes;return e!==null&&typeof e!="string"||!gy(n)?!1:Object.values(n).every(a=>typeof a=="number")}function uU(){return HA(Al.favorites,lU,oU)}function u0(o){GA(Al.favorites,o)}function cU(o,e){const n={...o.votes};return o.favoriteId===e?(n[e]=Math.max(0,(n[e]??0)-1),{favoriteId:null,votes:n}):(o.favoriteId!==null&&(n[o.favoriteId]=Math.max(0,(n[o.favoriteId]??0)-1)),n[e]=(n[e]??0)+1,{favoriteId:e,votes:n})}function HM(o){if(typeof o!="object"||o===null)return!1;const e=o,n=e.favoriteId,a=e.votes;return!(n!==null&&typeof n!="string"||typeof a!="object"||a===null)}function fU(){const[o,e]=be.useState(()=>uU()),[n,a]=be.useState(!1),[s,u]=be.useState(null),c=be.useRef(!0),d=be.useRef(!1);be.useEffect(()=>(c.current=!0,()=>{c.current=!1}),[]),be.useEffect(()=>{const _=new AbortController;return Sa.favorite(eo(),_.signal).then(v=>{if(!(!c.current||_.signal.aborted)&&v.ok&&HM(v.value)){const x={favoriteId:v.value.favoriteId,votes:v.value.votes};e(x),u0(x)}}),()=>_.abort()},[]);const p=be.useCallback(_=>{if(d.current)return;d.current=!0,a(!0),u(null);const x=o.favoriteId!==_;e(E=>{const M=cU(E,_);return u0(M),M}),Sa.setFavorite({coverId:_,visitorId:eo(),on:x}).then(E=>{if(!c.current)return;if(!E.ok){u(E.error.message);return}const M=E.value;if(HM(M)){const S={favoriteId:M.favoriteId,votes:M.votes};e(S),u0(S)}}).finally(()=>{d.current=!1,c.current&&a(!1)})},[o.favoriteId]),m=be.useCallback(_=>o.favoriteId===_,[o.favoriteId]),g=be.useCallback(_=>o.votes[_]??0,[o.votes]);return{state:o,isFavorite:m,votesFor:g,toggle:p,pending:n,error:s}}function dU({songKey:o}){const e=Rr(),{isFavorite:n,votesFor:a,toggle:s,error:u}=fU(),c=n(o);return I.jsxs("div",{className:"fav-react",children:[I.jsxs("button",{type:"button",className:`fav-react__btn${c?" is-active":""}`,"aria-pressed":c,"data-fav-key":o,onClick:()=>s(o),children:[I.jsx("span",{"aria-hidden":"true",children:c?"★":"☆"}),I.jsx("span",{className:"fav-react__label",children:kt("cover.favorite",e)}),I.jsx("span",{className:"fav-react__count","aria-hidden":"true",children:a(o)})]}),I.jsx("p",{className:"fav-react__hint","data-fav-hint":!0,children:kt(c?"cover.favHintActive":"cover.favHintInactive",e)}),u===null?null:I.jsx("p",{className:"fav-react__error",role:"status",children:kt("cover.favError",e)})]})}function hU({reactions:o,songKey:e,onSelect:n,selectedId:a}){return o.length===0?I.jsx("p",{className:"empty",children:"Sem reações registradas para este cover."}):I.jsx("ul",{className:"reaction-list","data-reactions":!0,children:o.map(s=>I.jsxs("li",{className:`reaction-list__item${a===s.id?" is-active":""}`,children:[I.jsx("button",{type:"button",className:"reaction-list__play","aria-pressed":a===s.id,"data-play":s.id,onClick:()=>n(s.id),children:"▶"}),I.jsx("a",{href:`/reacoes/${e}/${s.id}/`,children:s.title}),I.jsxs("span",{className:"meta",children:[" ","— ",s.channel," · ",yg(s.views)," views · ",XM(s.lengthSeconds)]}),I.jsx(fc,{scope:"reaction",target:s.id,label:s.title,size:32})]},s.id))})}function pU({catalog:o,songKey:e}){const n=Rr(),a=tR(o.songs,e),[s,u]=be.useState(null);if(be.useEffect(()=>{u(null)},[e]),a===void 0)return I.jsxs("article",{children:[I.jsx("h1",{children:kt("cover.notFound",n)}),I.jsx("p",{className:"lead",children:I.jsx("code",{children:e})}),I.jsx("p",{children:I.jsx("a",{href:"/covers/",children:kt("cover.allCovers",n)})})]});const c=a.reactions??[],d=s===null?c[0]:c.find(m=>m.id===s),p=WM(a).replace(/\/$/,".html");return I.jsxs("article",{className:"watch","data-cover":a.key,children:[I.jsxs("nav",{className:"breadcrumbs","aria-label":"Trilha",children:[I.jsx("a",{href:"/",children:kt("nav.home",n)})," / ",I.jsx("a",{href:"/covers/",children:kt("nav.covers",n)})," / ",I.jsx("span",{children:a.title})]}),I.jsxs("header",{className:"watch__aside fade-up",children:[I.jsx("img",{src:a.thumb,alt:a.title,width:480,height:270}),I.jsxs("div",{children:[I.jsx("h1",{children:a.title}),I.jsxs("p",{className:"meta",children:[a.artist," · ",yg(a.views)," ",kt("cover.views",n)," · ",a.totalReactions," ",kt("cover.reactions",n)," · ",XM(a.lengthSeconds)]}),I.jsxs("p",{className:"meta",children:[kt("cover.published",n)," ",JA(a.publish)]}),I.jsxs("div",{className:"cover-page__actions",children:[I.jsx(dU,{songKey:a.key}),I.jsx(fc,{scope:"song",target:a.key,label:a.title,size:52,className:"heart-like--cover"})]})]})]}),d===void 0?null:I.jsx("div",{className:"player","data-player":!0,children:I.jsx("iframe",{src:d.embed,title:d.title,loading:"lazy",allowFullScreen:!0})}),I.jsxs("section",{className:"watch__stats",children:[I.jsxs("h2",{children:[kt("cover.reactionsHeading",n)," (",c.length,")"]}),I.jsx(hU,{reactions:c,songKey:a.key,selectedId:d?.id??null,onSelect:u})]}),I.jsx("p",{children:I.jsx("a",{href:p,children:kt("cover.staticPage",n)})})]})}function mU({favorite:o,nick:e}){if(o==null)return null;const n=e==null||e.length===0?"":` de @${e}`,a=o.votes===1?"1 pessoa":`${o.votes} pessoas`;return I.jsxs("section",{className:"profile-favorite","data-profile-favorite":o.id,children:[I.jsxs("h2",{children:["Favorita",n]}),I.jsxs("div",{className:"profile-favorite__row",children:[I.jsx("img",{src:o.image,alt:o.title,width:160,height:90,loading:"lazy"}),I.jsxs("p",{children:[I.jsx("strong",{children:o.title}),I.jsxs("span",{className:"meta",children:[" ","· ",o.artist," · ",a]})]})]}),I.jsxs("p",{children:[I.jsx("a",{href:`/covers/${encodeURIComponent(o.id)}/`,children:"Ouvir no app"})," ·"," ",I.jsx("a",{href:o.page,children:"Ver no site"})," ·"," ",I.jsx("a",{href:o.youtubeUrl,target:"_blank",rel:"noopener noreferrer",children:"YouTube"})]})]})}function gU(o){if(typeof o!="object"||o===null)return null;const e=o,n=e.profile;if(typeof n!="object"||n===null)return null;const a=n;if(typeof a.nick!="string")return null;const s=e.favorite,u={nick:typeof a.nick=="string"?a.nick:null,displayName:typeof a.displayName=="string"?a.displayName:null,bio:typeof a.bio=="string"?a.bio:null,country:typeof a.country=="string"?a.country:null,isPrivate:a.isPrivate===!0},c=Array.isArray(e.arts)?e.arts:[],d=Array.isArray(e.songs)?e.songs:[];return{profile:u,favorite:typeof s=="object"&&s!==null?s:null,arts:c,songs:d}}function _U({nick:o}){const[e,n]=be.useState({kind:"loading"});if(be.useEffect(()=>{const d=new AbortController;return n({kind:"loading"}),Sa.publicProfile(o,d.signal).then(p=>{if(d.signal.aborted)return;if(!p.ok){n({kind:"erro",mensagem:p.error.status===404?"Perfil indisponível (pode não existir ou ser privado).":"Não foi possível carregar o perfil agora."});return}const m=gU(p.value);if(m===null){n({kind:"erro",mensagem:"Resposta de perfil inesperada."});return}n({kind:"ok",dados:m})}),()=>d.abort()},[o]),e.kind==="loading")return I.jsx("p",{className:"empty",children:"Carregando perfil…"});if(e.kind==="erro")return I.jsxs("article",{children:[I.jsx("h1",{children:"Perfil"}),I.jsx("p",{className:"empty","data-profile-error":!0,children:e.mensagem})]});const{profile:a,favorite:s,arts:u,songs:c}=e.dados;return I.jsxs("article",{className:"profile","data-profile":a.nick??o,children:[I.jsxs("header",{children:[I.jsx("h1",{children:a.displayName??a.nick}),a.nick===null?null:I.jsxs("p",{className:"meta",children:["@",a.nick]}),a.bio===null||a.bio.length===0?null:I.jsx("p",{className:"lead",children:a.bio})]}),I.jsx(mU,{favorite:s,nick:a.nick}),c===void 0||c.length===0?null:I.jsxs("section",{children:[I.jsx("h2",{children:"Músicas deste perfil"}),I.jsx("ul",{children:c.map(d=>I.jsxs("li",{children:[I.jsx("a",{href:`/covers/${d.key}/`,children:d.title}),d.artist===void 0?null:I.jsxs("span",{className:"meta",children:[" — ",d.artist]})]},d.key))})]}),u===void 0||u.length===0?null:I.jsxs("section",{children:[I.jsxs("h2",{children:["Artes (",u.length,")"]}),I.jsx("div",{className:"grid",children:u.map(d=>I.jsxs("figure",{className:"card",children:[I.jsx("img",{src:`/api/profiles/${encodeURIComponent(a.nick??o)}/arts/${encodeURIComponent(d.id)}/img`,alt:d.title??"arte",loading:"lazy"}),d.title===null||d.title===void 0?null:I.jsx("figcaption",{children:d.title}),I.jsx(fc,{scope:"gallery",target:d.id,label:d.title??"arte do perfil",size:34})]},d.id))})]})]})}const vU="/assets/search-index.json",xU=40;function SU(o,e,n){const a=(o.tags??[]).map(d0),s=d0([o.title,o.description,o.content??""].join(" "));return e.startsWith("#")?a.some(u=>u===n||u.startsWith(n)):s.includes(n)||a.some(u=>u.includes(n))}function yU(){return Array.from(document.querySelectorAll("[data-searchable]")).map(o=>{const e=o.dataset.searchable??o.textContent??"",n=(e.match(/#[A-Za-z0-9_-]+/g)??[]).map(c=>c.slice(1)),a=o.closest("article"),s=a?.id!==void 0&&a.id.length>0?`#${a.id}`:location.pathname;return{type:"Nesta página",title:o.querySelector("h1,h2,h3")?.textContent??"Conteúdo",description:e.slice(0,140),content:e,tags:n,url:s}})}function MU(o){const e=new Set,n=[];for(const a of o){const s=`${a.url}|${a.title}`;if(!e.has(s)&&(e.add(s),n.push(a),n.length>=xU))break}return n}function EU(o){const[e,n]=o.split("?"),a=(e??"").replace(/^\.?\//,"").split("#")[0]??"";if(a===""||a==="index.html")return"/app/";if(a==="blog.html"){const s=new URLSearchParams(n??"").get("article");return s===null?"/blog.html":`/blog/${encodeURIComponent(s)}/`}if(a==="galeria.html")return"/app/galeria/";if(a==="perfil.html")return"/app/timeline/";if(["biografia.html","visao.html","rankings.html","convidados.html","conta.html"].includes(a)){const s=a.replace(".html","");return s==="convidados"||s==="rankings"||s==="conta"?"/app/":`/app/${s}/`}return a.startsWith("cover/")?`/app/${a.replace(/\/?$/,"/")}`:`/app/covers/${encodeURIComponent(a.replace(/\.html$/,""))}/`}function TU({onPick:o}){const e=Rr(),[n,a]=be.useState(""),[s,u]=be.useState([]),[c,d]=be.useState([]),[p,m]=be.useState(!1),g=be.useRef(null),_=be.useRef(0);be.useEffect(()=>{let E=!0;return Wu(vU,[]).then(M=>{E&&u(M)}),()=>{E=!1}},[]),be.useEffect(()=>{const E=n.trim();if(E.length<2){d([]);return}const M=++_.current;Sa.searchPosts(E).then(S=>{if(M!==_.current||!S.ok)return;const T=S.value.posts;d(T.map(A=>({type:"Post da comunidade",title:A.title,description:A.body.slice(0,160),content:A.body,tags:A.tags,url:A.nick!==null?`/perfil/${encodeURIComponent(A.nick)}/`:"/timeline/"})))})},[n]);const v=be.useMemo(()=>{const E=n.trim();if(E.length===0)return[];const M=d0(E.replace(/^#/,"")),S=s.filter(T=>SU(T,E,M));return MU([...S,...yU(),...c])},[n,s,c]);be.useEffect(()=>{if(!p)return;const E=M=>{const S=M.target;S instanceof Node&&g.current?.contains(S)===!0||m(!1)};return document.addEventListener("click",E),()=>document.removeEventListener("click",E)},[p]);const x=be.useCallback(E=>{if(m(!1),o!==void 0){o(E);return}window.history.pushState({},"",EU(E.url)),window.dispatchEvent(new PopStateEvent("popstate"))},[o]);return I.jsxs("div",{className:"search",ref:g,children:[I.jsx("input",{id:"q",type:"search",className:"search__input",placeholder:kt("search.placeholder",e),"aria-label":kt("search.label",e),value:n,onChange:E=>{a(E.target.value),m(!0)},onKeyDown:E=>{if(E.key==="Escape"&&(a(""),m(!1)),E.key==="Enter"){const M=v[0];M!==void 0&&x(M)}},onFocus:()=>m(!0)}),p&&n.trim().length>0?I.jsx("div",{className:"search__results",role:"region","aria-live":"polite","data-search-results":!0,children:v.length===0?I.jsxs("p",{className:"search__empty",children:[kt("search.empty",e)," “",n.trim(),"”."]}):I.jsx("ul",{children:v.map((E,M)=>I.jsx("li",{children:I.jsxs("button",{type:"button",onClick:()=>x(E),children:[I.jsx("span",{className:"search__type",children:E.type}),I.jsx("span",{className:"search__title",children:E.title}),I.jsx("span",{className:"search__desc",children:E.description})]})},`${E.url}|${E.title}|${M}`))})}):null]})}function bU(){const o=Rr(),e=n=>{ZA(n)};return I.jsxs("div",{className:"lang-toggle",role:"group","aria-label":kt("lang.label",o),children:[I.jsx("button",{type:"button","data-lang":"pt",className:o==="pt"?"is-active":void 0,"aria-pressed":o==="pt","aria-label":"Português",title:"Português",onClick:()=>e("pt"),children:I.jsx("img",{src:"/assets/brazil-flag.png",alt:"PT",width:24,height:24})}),I.jsx("button",{type:"button","data-lang":"en",className:o==="en"?"is-active":void 0,"aria-pressed":o==="en","aria-label":"English",title:"English",onClick:()=>e("en"),children:I.jsx("img",{src:"/assets/eua-flag.png",alt:"EN",width:24,height:24})})]})}function AU({links:o,path:e}){const n=Rr(),[a,s]=be.useState(!1),u=be.useRef(null);return be.useEffect(()=>{s(!1)},[e]),be.useEffect(()=>{if(!a)return;const c=d=>{d.key==="Escape"&&s(!1)};return document.addEventListener("keydown",c),()=>document.removeEventListener("keydown",c)},[a]),I.jsxs(I.Fragment,{children:[I.jsxs("button",{type:"button",className:"menu-toggle","aria-expanded":a,"aria-controls":"menu-mobile","aria-label":kt(a?"menu.close":"menu.open",n),onClick:()=>s(c=>!c),children:[I.jsx("span",{"aria-hidden":"true"}),I.jsx("span",{"aria-hidden":"true"}),I.jsx("span",{"aria-hidden":"true"})]}),I.jsx("div",{id:"menu-mobile",ref:u,className:a?"menu-drawer is-open":"menu-drawer",hidden:!a,children:I.jsx("nav",{className:"nav","aria-label":"Principal (mobile)",children:o.map(c=>I.jsx("a",{href:c.href,className:e===c.href?"is-active":void 0,"aria-current":e===c.href?"page":void 0,children:c.label},c.href))})})]})}function RU(){const{path:o}=hc();be.useEffect(()=>{let e=null,n=!1;const a=()=>{if(n||e!==null)return;const c=Array.from(document.querySelectorAll(".reveal, .fade-up"));if(c.length===0)return;if(!("IntersectionObserver"in window)){for(const p of c)p.classList.add("in");return}const d=new IntersectionObserver(p=>{for(const m of p)m.isIntersecting&&(m.target.classList.add("in"),d.unobserve(m.target))},{threshold:.03,rootMargin:"0px 0px 10% 0px"});e=d,c.forEach((p,m)=>{const g=p;if(g.style.getPropertyValue("--d")===""){const _=Math.min(m%8,7)*.07;g.style.setProperty("--d",`${_.toFixed(2)}s`)}d.observe(g)})};a();const s=window.setTimeout(a,60),u=window.setTimeout(a,400);return()=>{n=!0,window.clearTimeout(s),window.clearTimeout(u),e?.disconnect()}},[o])}const md={thrash:{v:["205, 205, 212","150, 150, 160","230, 230, 235"],t:["120, 120, 130","165, 165, 175"],pool:["42, 42, 48","24, 24, 28","14, 14, 18"]},goth:{v:["255, 255, 255","232, 232, 232","255, 255, 255"],t:["210, 210, 210","170, 170, 170"],pool:["255, 255, 255","72, 72, 72","24, 24, 24"]},cyberpunk:{v:["255, 79, 216","255, 45, 149","34, 240, 255"],t:["0, 229, 255","120, 240, 255"],pool:["255, 45, 149","122, 32, 255","0, 229, 255"]}},hr=(o,e)=>o+Math.random()*(e-o);function CU(){const o=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,e=document.createElement("canvas");e.className="embers",e.setAttribute("aria-hidden","true"),document.body.insertBefore(e,document.body.firstChild);const n=e.getContext("2d");if(n===null)return e.remove(),()=>{};const a=Math.min(window.devicePixelRatio||1,2);let s=0,u=0,c=[],d=[],p=md[document.documentElement.getAttribute("data-theme")??"thrash"]??md.thrash;function m(){const A=Math.round(Math.min(70,Math.max(30,s*u/3e4)));c=[];for(let U=0;U<A;U++){const P=Math.random()<.18?p.t:p.v;c.push({x:hr(0,s),y:hr(0,u),r:hr(1.2,5.6),c:P[Math.floor(Math.random()*P.length)]??"255, 255, 255",a:hr(.14,.52),vx:hr(-.05,.05),vy:hr(-.16,-.03),ph:hr(0,Math.PI*2),sp:hr(.004,.014),blur:Math.random()<.45})}d=[{x:s*.08,y:u*.86,r:Math.max(s,u)*.42,a:.16,ph:0},{x:s*.93,y:u*.22,r:Math.max(s,u)*.34,a:.09,ph:2.1},{x:s*.55,y:u*1.02,r:Math.max(s,u)*.5,a:.1,ph:4.4}]}function g(){s=window.innerWidth,u=window.innerHeight,e.width=Math.floor(s*a),e.height=Math.floor(u*a),e.style.width=`${s}px`,e.style.height=`${u}px`,n.setTransform(a,0,0,a,0,0),m()}function _(A){const U=n,C=U.createRadialGradient(A.x,A.y,0,A.x,A.y,A.r*3.4);C.addColorStop(0,`rgba(${A.c},${A.a})`),C.addColorStop(.35,`rgba(${A.c},${A.a*.45})`),C.addColorStop(1,`rgba(${A.c},0)`),U.fillStyle=C,U.beginPath(),U.arc(A.x,A.y,A.r*3.4,0,Math.PI*2),U.fill(),A.blur&&(U.globalAlpha=.5,U.beginPath(),U.arc(A.x,A.y,A.r*.55,0,Math.PI*2),U.fillStyle=`rgba(${A.c},${A.a*.9})`,U.fill(),U.globalAlpha=1)}function v(A){const U=n;U.clearRect(0,0,s,u),U.globalCompositeOperation="lighter";for(const C of d){const P=.82+.18*Math.sin(A*.0016+C.ph)*Math.sin(A*.0041+C.ph*1.7),F=U.createRadialGradient(C.x,C.y,0,C.x,C.y,C.r);F.addColorStop(0,`rgba(${p.pool[0]},${C.a*P})`),F.addColorStop(.45,`rgba(${p.pool[1]},${C.a*P*.4})`),F.addColorStop(1,`rgba(${p.pool[2]},0)`),U.fillStyle=F,U.fillRect(0,0,s,u)}for(const C of c){C.x+=C.vx,C.y+=C.vy,C.y<-30&&(C.y=u+20,C.x=hr(0,s)),C.x<-30&&(C.x=s+20),C.x>s+30&&(C.x=-20);const P=.72+.28*Math.sin(A*C.sp*9+C.ph)*Math.sin(A*C.sp*4+C.ph*2.3);C.a=Math.max(.06,Math.min(.9,C.a*(.985+.015*P))),_(C)}U.globalCompositeOperation="source-over"}let x=null;const E=A=>{v(A),x=requestAnimationFrame(E)},M=()=>g();window.addEventListener("resize",M);const S=A=>{const U=A.detail?.theme;U!==void 0&&md[U]!==void 0&&(p=md[U]),m(),v(performance.now())};document.addEventListener("themechange",S);const T=()=>{document.hidden?(x!==null&&cancelAnimationFrame(x),x=null):x===null&&(x=requestAnimationFrame(E))};return document.addEventListener("visibilitychange",T),g(),o?v(2400):x=requestAnimationFrame(E),()=>{x!==null&&cancelAnimationFrame(x),window.removeEventListener("resize",M),document.removeEventListener("themechange",S),document.removeEventListener("visibilitychange",T),e.remove()}}function wU(){be.useEffect(()=>CU(),[])}const NU=be.lazy(()=>dc(()=>Promise.resolve().then(()=>n_),void 0,import.meta.url).then(o=>({default:o.GalleryPage}))),DU=be.lazy(()=>dc(()=>Promise.resolve().then(()=>n_),void 0,import.meta.url).then(o=>({default:o.AnalysesPage}))),LU=be.lazy(()=>dc(()=>import("./mcp-njRK_Y-C.js"),[],import.meta.url).then(o=>({default:o.McpPanel}))),UU=be.lazy(()=>dc(()=>Promise.resolve().then(()=>n_),void 0,import.meta.url).then(o=>({default:o.SuggestionsPage}))),OU=be.lazy(()=>dc(()=>import("./timeline-CyKA7lKl.js"),[],import.meta.url).then(o=>({default:o.TimelinePage})));function PU(){const[o,e]=be.useState({catalog:PA,content:c0});return be.useEffect(()=>{let n=!0;return Promise.all([IA(),zA()]).then(([a,s])=>{n&&e({catalog:a,content:s})}),()=>{n=!1}},[]),o}function IU(o){return{generatedAt:o.generatedAt,channel:{name:"MAPHRA",channelId:"",avatar:null},totals:{songs:o.songs.length,reactions:0,views:0},songs:o.songs}}const FU=[{href:"/",key:"nav.home"},{href:"/covers/",key:"nav.covers"},{href:"/biografia/",key:"nav.bio"},{href:"/visao/",key:"nav.vision"},{href:"/galeria/",key:"nav.gallery"},{href:"/analises/",key:"nav.analysis"},{href:"/sugestoes/",key:"nav.suggestions"},{href:"/timeline/",key:"nav.posts"},{href:"/mcp/",key:"nav.mcp"}];function zU(){const{path:o}=hc(),e=Rr(),n=FU.map(a=>({href:a.href,label:kt(a.key,e)}));return I.jsxs("header",{className:"site-header",children:[I.jsxs("a",{className:"brand",href:"/","aria-label":"maphrasquad",children:[I.jsx("picture",{className:"brand__logo",children:I.jsx("img",{src:"/assets/logo-mark-thrash-flat.png",alt:"maphrasquad",width:1919,height:488})}),I.jsx("span",{className:"brand__wordmark","aria-hidden":"true",children:"maphrasquad"})]}),I.jsx("nav",{className:"nav","aria-label":"Principal",children:n.map(a=>I.jsx("a",{href:a.href,className:o===a.href?"is-active":void 0,"aria-current":o===a.href?"page":void 0,children:a.label},a.href))}),I.jsxs("div",{className:"header-right",children:[I.jsx(TU,{}),I.jsx(bU,{}),I.jsx(AU,{links:n,path:o})]})]})}function BU({path:o}){return I.jsxs("article",{children:[I.jsx("h1",{children:"Página não encontrada"}),I.jsxs("p",{className:"lead",children:["A rota ",I.jsx("code",{children:o})," não existe neste app. Os links do menu levam ao conteúdo disponível."]}),I.jsxs("ul",{children:[I.jsx("li",{children:I.jsx("a",{href:"/covers/",children:"Covers"})}),I.jsx("li",{children:I.jsx("a",{href:"/biografia/",children:"Biografia"})}),I.jsx("li",{children:I.jsx("a",{href:"/galeria/",children:"Galeria"})})]})]})}function HU(){const{path:o}=hc(),{catalog:e,content:n}=PU(),a=IU(e);if(o==="/"||o==="/covers/")return I.jsx(H1,{catalog:a});if(o==="/biografia/")return I.jsx(z1,{content:n});if(o==="/visao/")return I.jsx(B1,{content:n});if(o==="/galeria/")return I.jsx(be.Suspense,{fallback:I.jsx("p",{children:"Carregando galeria…"}),children:I.jsx(NU,{content:n})});if(o==="/analises/")return I.jsx(be.Suspense,{fallback:I.jsx("p",{children:"Carregando análises…"}),children:I.jsx(DU,{content:n})});if(o==="/mcp/")return I.jsx(be.Suspense,{fallback:I.jsx("p",{children:"Carregando MCP…"}),children:I.jsx(LU,{})});if(o==="/sugestoes/")return I.jsx(be.Suspense,{fallback:I.jsx("p",{children:"Carregando sugestões…"}),children:I.jsx(UU,{content:n})});const s=o.match(/^\/covers?\/([^/]+)\/$/);if(s!==null&&s[1]!==void 0)return I.jsx(pU,{catalog:a,songKey:s[1]});const u=o.match(/^\/perfil\/([a-z0-9_-]{2,32})\/$/);if(u!==null&&u[1]!==void 0)return I.jsx(_U,{nick:u[1]});if(o==="/timeline/")return I.jsx(be.Suspense,{fallback:I.jsx("p",{children:"Carregando posts…"}),children:I.jsx(OU,{catalog:e})});const c=o.match(/^\/(covers|reacoes|analises|sugestoes|blog)\/([^/]+)\/$/);return c!==null?I.jsxs("article",{children:[I.jsx("h1",{children:"Conteúdo gerado"}),I.jsx("p",{className:"lead",children:"Esta rota é servida pelo HTML estático gerado. Abra o arquivo correspondente para ver a página completa com reações e player."}),I.jsx("p",{children:I.jsx("a",{href:`/${c[1]}/${c[2]}.html`,children:"Abrir versão estática"})})]}):I.jsx(BU,{path:o})}function GU(o){return o==="/"||o==="/covers/"?{body:"page-fixed",main:"index"}:{body:"",main:""}}function VU(){const{path:o}=hc(),e=Rr(),n=GU(o);return RU(),wU(),be.useEffect(()=>{const a=document.documentElement;if(a.getAttribute("data-theme")===null){const s=localStorage.getItem("maphra-theme");a.setAttribute("data-theme",s==="goth"||s==="cyber"?s==="cyber"?"cyberpunk":"goth":"thrash")}},[]),be.useEffect(()=>{const a=document.body;return a.className=n.body,document.documentElement.classList.toggle("no-scroll",n.body==="page-fixed"),()=>{a.className="",document.documentElement.classList.remove("no-scroll")}},[n.body]),I.jsxs(I.Fragment,{children:[I.jsx(zU,{}),I.jsx("main",{className:n.main===""?void 0:n.main,children:I.jsx(HU,{})}),I.jsxs("footer",{className:"site-footer",children:[I.jsxs("svg",{className:"crest",viewBox:"0 0 40 40",fill:"none",stroke:"currentColor",strokeWidth:"1","aria-hidden":"true",children:[I.jsx("path",{d:"M20 3l14 7v12c0 8-6 12-14 15C12 34 6 30 6 22V10z"}),I.jsx("path",{d:"M14 27V13l6 8 6-8v14"})]}),I.jsxs("nav",{className:"footer__nav",children:[I.jsx("a",{href:"/galeria/",children:kt("nav.gallery",e)}),I.jsx("span",{className:"footer__sep",children:"·"}),I.jsx("a",{href:"/biografia/",children:kt("nav.bio",e)}),I.jsx("span",{className:"footer__sep",children:"·"}),I.jsx("a",{href:"/covers/",children:kt("nav.covers",e)})]}),I.jsxs("p",{className:"footer__legal",children:["© ",new Date().getFullYear()," maphrasquad — ",kt("footer.legal",e)]})]})]})}function kU(){return I.jsx(DA,{children:I.jsx(VU,{})})}const GM=document.getElementById("root");GM!==null&&NA.createRoot(GM).render(I.jsx(kU,{}));export{fc as H,Sa as a,yg as c,XM as d,I as j,be as r};
//# sourceMappingURL=app-DEDVkIUq.js.map
