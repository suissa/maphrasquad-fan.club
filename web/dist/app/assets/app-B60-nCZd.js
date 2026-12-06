(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))a(o);new MutationObserver(o=>{for(const u of o)if(u.type==="childList")for(const c of u.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&a(c)}).observe(document,{childList:!0,subtree:!0});function n(o){const u={};return o.integrity&&(u.integrity=o.integrity),o.referrerPolicy&&(u.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?u.credentials="include":o.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function a(o){if(o.ep)return;o.ep=!0;const u=n(o);fetch(o.href,u)}})();const yA="modulepreload",MA=function(s,e){return new URL(s,e).href},ry={},dc=function(e,n,a){let o=Promise.resolve();if(n&&n.length>0){let m=function(g){return Promise.all(g.map(_=>Promise.resolve(_).then(v=>({status:"fulfilled",value:v}),v=>({status:"rejected",reason:v}))))};const c=document.getElementsByTagName("link"),d=document.querySelector("meta[property=csp-nonce]"),p=d?.nonce||d?.getAttribute("nonce");o=m(n.map(g=>{if(g=MA(g,a),g in ry)return;ry[g]=!0;const _=g.endsWith(".css"),v=_?'[rel="stylesheet"]':"";if(a)for(let E=c.length-1;E>=0;E--){const M=c[E];if(M.href===g&&(!_||M.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${g}"]${v}`))return;const x=document.createElement("link");if(x.rel=_?"stylesheet":yA,_||(x.as="script"),x.crossOrigin="",x.href=g,p&&x.setAttribute("nonce",p),document.head.appendChild(x),_)return new Promise((E,M)=>{x.addEventListener("load",E),x.addEventListener("error",()=>M(new Error(`Unable to preload CSS for ${g}`)))})}))}function u(c){const d=new Event("vite:preloadError",{cancelable:!0});if(d.payload=c,window.dispatchEvent(d),!d.defaultPrevented)throw c}return o.then(c=>{for(const d of c||[])d.status==="rejected"&&u(d.reason);return e().catch(u)})};var vm={exports:{}},Uu={};var sy;function EA(){if(sy)return Uu;sy=1;var s=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function n(a,o,u){var c=null;if(u!==void 0&&(c=""+u),o.key!==void 0&&(c=""+o.key),"key"in o){u={};for(var d in o)d!=="key"&&(u[d]=o[d])}else u=o;return o=u.ref,{$$typeof:s,type:a,key:c,ref:o!==void 0?o:null,props:u}}return Uu.Fragment=e,Uu.jsx=n,Uu.jsxs=n,Uu}var oy;function bA(){return oy||(oy=1,vm.exports=EA()),vm.exports}var C=bA(),xm={exports:{}},pt={};var ly;function TA(){if(ly)return pt;ly=1;var s=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),a=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),c=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),v=Symbol.for("react.view_transition"),x=Symbol.iterator;function E(U){return U===null||typeof U!="object"?null:(U=x&&U[x]||U["@@iterator"],typeof U=="function"?U:null)}var M={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,b={};function A(U,J,Ee){this.props=U,this.context=J,this.refs=b,this.updater=Ee||M}A.prototype.isReactComponent={},A.prototype.setState=function(U,J){if(typeof U!="object"&&typeof U!="function"&&U!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,U,J,"setState")},A.prototype.forceUpdate=function(U){this.updater.enqueueForceUpdate(this,U,"forceUpdate")};function O(){}O.prototype=A.prototype;function w(U,J,Ee){this.props=U,this.context=J,this.refs=b,this.updater=Ee||M}var I=w.prototype=new O;I.constructor=w,S(I,A.prototype),I.isPureReactComponent=!0;var F=Array.isArray;function T(){}var N={H:null,A:null,T:null,S:null},z=Object.prototype.hasOwnProperty;function B(U,J,Ee){var Ae=Ee.ref;return{$$typeof:s,type:U,key:J,ref:Ae!==void 0?Ae:null,props:Ee}}function q(U,J){return B(U.type,J,U.props)}function Q(U){return typeof U=="object"&&U!==null&&U.$$typeof===s}function ae(U){var J={"=":"=0",":":"=2"};return"$"+U.replace(/[=:]/g,function(Ee){return J[Ee]})}var G=/\/+/g;function $(U,J){return typeof U=="object"&&U!==null&&U.key!=null?ae(""+U.key):J.toString(36)}function V(U){switch(U.status){case"fulfilled":return U.value;case"rejected":throw U.reason;default:switch(typeof U.status=="string"?U.then(T,T):(U.status="pending",U.then(function(J){U.status==="pending"&&(U.status="fulfilled",U.value=J)},function(J){U.status==="pending"&&(U.status="rejected",U.reason=J)})),U.status){case"fulfilled":return U.value;case"rejected":throw U.reason}}throw U}function k(U,J,Ee,Ae,ye){var De=typeof U;(De==="undefined"||De==="boolean")&&(U=null);var Ze=!1;if(U===null)Ze=!0;else switch(De){case"bigint":case"string":case"number":Ze=!0;break;case"object":switch(U.$$typeof){case s:case e:Ze=!0;break;case g:return Ze=U._init,k(Ze(U._payload),J,Ee,Ae,ye)}}if(Ze)return ye=ye(U),Ze=Ae===""?"."+$(U,0):Ae,F(ye)?(Ee="",Ze!=null&&(Ee=Ze.replace(G,"$&/")+"/"),k(ye,J,Ee,"",function(gt){return gt})):ye!=null&&(Q(ye)&&(ye=q(ye,Ee+(ye.key==null||U&&U.key===ye.key?"":(""+ye.key).replace(G,"$&/")+"/")+Ze)),J.push(ye)),1;Ze=0;var Re=Ae===""?".":Ae+":";if(F(U))for(var Ve=0;Ve<U.length;Ve++)Ae=U[Ve],De=Re+$(Ae,Ve),Ze+=k(Ae,J,Ee,De,ye);else if(Ve=E(U),typeof Ve=="function")for(U=Ve.call(U),Ve=0;!(Ae=U.next()).done;)Ae=Ae.value,De=Re+$(Ae,Ve++),Ze+=k(Ae,J,Ee,De,ye);else if(De==="object"){if(typeof U.then=="function")return k(V(U),J,Ee,Ae,ye);throw J=String(U),Error("Objects are not valid as a React child (found: "+(J==="[object Object]"?"object with keys {"+Object.keys(U).join(", ")+"}":J)+"). If you meant to render a collection of children, use an array instead.")}return Ze}function se(U,J,Ee){if(U==null)return U;var Ae=[],ye=0;return k(U,Ae,"","",function(De){return J.call(Ee,De,ye++)}),Ae}function ne(U){if(U._status===-1){var J=U._result,Ee=J();Ee.then(function(Ae){(U._status===0||U._status===-1)&&(U._status=1,U._result=Ae,Ee.status===void 0&&(Ee.status="fulfilled",Ee.value=Ae))},function(Ae){(U._status===0||U._status===-1)&&(U._status=2,U._result=Ae,Ee.status===void 0&&(Ee.status="rejected",Ee.reason=Ae))}),U._status===-1&&(U._status=0,U._result=Ee)}if(U._status===1)return U._result.default;throw U._result}var ue=typeof reportError=="function"?reportError:function(U){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var J=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof U=="object"&&U!==null&&typeof U.message=="string"?String(U.message):String(U),error:U});if(!window.dispatchEvent(J))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",U);return}console.error(U)};function Me(U){var J=N.T,Ee={};Ee.types=J!==null?J.types:null,N.T=Ee;try{var Ae=U(),ye=N.S;ye!==null&&ye(Ee,Ae),typeof Ae=="object"&&Ae!==null&&typeof Ae.then=="function"&&Ae.then(T,ue)}catch(De){ue(De)}finally{J!==null&&Ee.types!==null&&(J.types=Ee.types),N.T=J}}function He(U){var J=N.T;if(J!==null){var Ee=J.types;Ee===null?J.types=[U]:Ee.indexOf(U)===-1&&Ee.push(U)}else Me(He.bind(null,U))}var et={map:se,forEach:function(U,J,Ee){se(U,function(){J.apply(this,arguments)},Ee)},count:function(U){var J=0;return se(U,function(){J++}),J},toArray:function(U){return se(U,function(J){return J})||[]},only:function(U){if(!Q(U))throw Error("React.Children.only expected to receive a single React element child.");return U}};return pt.Activity=_,pt.Children=et,pt.Component=A,pt.Fragment=n,pt.Profiler=o,pt.PureComponent=w,pt.StrictMode=a,pt.Suspense=p,pt.ViewTransition=v,pt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=N,pt.__COMPILER_RUNTIME={__proto__:null,c:function(U){return N.H.useMemoCache(U)}},pt.addTransitionType=He,pt.cache=function(U){return function(){return U.apply(null,arguments)}},pt.cacheSignal=function(){return null},pt.cloneElement=function(U,J,Ee){if(U==null)throw Error("The argument must be a React element, but you passed "+U+".");var Ae=S({},U.props),ye=U.key;if(J!=null)for(De in J.key!==void 0&&(ye=""+J.key),J)!z.call(J,De)||De==="key"||De==="__self"||De==="__source"||De==="ref"&&J.ref===void 0||(Ae[De]=J[De]);var De=arguments.length-2;if(De===1)Ae.children=Ee;else if(1<De){for(var Ze=Array(De),Re=0;Re<De;Re++)Ze[Re]=arguments[Re+2];Ae.children=Ze}return B(U.type,ye,Ae)},pt.createContext=function(U){return U={$$typeof:c,_currentValue:U,_currentValue2:U,_threadCount:0,Provider:null,Consumer:null},U.Provider=U,U.Consumer={$$typeof:u,_context:U},U},pt.createElement=function(U,J,Ee){var Ae,ye={},De=null;if(J!=null)for(Ae in J.key!==void 0&&(De=""+J.key),J)z.call(J,Ae)&&Ae!=="key"&&Ae!=="__self"&&Ae!=="__source"&&(ye[Ae]=J[Ae]);var Ze=arguments.length-2;if(Ze===1)ye.children=Ee;else if(1<Ze){for(var Re=Array(Ze),Ve=0;Ve<Ze;Ve++)Re[Ve]=arguments[Ve+2];ye.children=Re}if(U&&U.defaultProps)for(Ae in Ze=U.defaultProps,Ze)ye[Ae]===void 0&&(ye[Ae]=Ze[Ae]);return B(U,De,ye)},pt.createRef=function(){return{current:null}},pt.forwardRef=function(U){return{$$typeof:d,render:U}},pt.isValidElement=Q,pt.lazy=function(U){return{$$typeof:g,_payload:{_status:-1,_result:U},_init:ne}},pt.memo=function(U,J){return{$$typeof:m,type:U,compare:J===void 0?null:J}},pt.startTransition=Me,pt.unstable_useCacheRefresh=function(){return N.H.useCacheRefresh()},pt.use=function(U){return N.H.use(U)},pt.useActionState=function(U,J,Ee){return N.H.useActionState(U,J,Ee)},pt.useCallback=function(U,J){return N.H.useCallback(U,J)},pt.useContext=function(U){return N.H.useContext(U)},pt.useDebugValue=function(){},pt.useDeferredValue=function(U,J){return N.H.useDeferredValue(U,J)},pt.useEffect=function(U,J){return N.H.useEffect(U,J)},pt.useEffectEvent=function(U){return N.H.useEffectEvent(U)},pt.useId=function(){return N.H.useId()},pt.useImperativeHandle=function(U,J,Ee){return N.H.useImperativeHandle(U,J,Ee)},pt.useInsertionEffect=function(U,J){return N.H.useInsertionEffect(U,J)},pt.useLayoutEffect=function(U,J){return N.H.useLayoutEffect(U,J)},pt.useMemo=function(U,J){return N.H.useMemo(U,J)},pt.useOptimistic=function(U,J){return N.H.useOptimistic(U,J)},pt.useReducer=function(U,J,Ee){return N.H.useReducer(U,J,Ee)},pt.useRef=function(U){return N.H.useRef(U)},pt.useState=function(U){return N.H.useState(U)},pt.useSyncExternalStore=function(U,J,Ee){return N.H.useSyncExternalStore(U,J,Ee)},pt.useTransition=function(){return N.H.useTransition()},pt.version="19.3.1",pt}var uy;function vg(){return uy||(uy=1,xm.exports=TA()),xm.exports}var xe=vg(),Sm={exports:{}},Ou={},ym={exports:{}},Mm={};var cy;function AA(){return cy||(cy=1,(function(s){function e(V,k){var se=V.length;V.push(k);e:for(;0<se;){var ne=se-1>>>1,ue=V[ne];if(0<o(ue,k))V[ne]=k,V[se]=ue,se=ne;else break e}}function n(V){return V.length===0?null:V[0]}function a(V){if(V.length===0)return null;var k=V[0],se=V.pop();if(se!==k){V[0]=se;e:for(var ne=0,ue=V.length,Me=ue>>>1;ne<Me;){var He=2*(ne+1)-1,et=V[He],U=He+1,J=V[U];if(0>o(et,se))U<ue&&0>o(J,et)?(V[ne]=J,V[U]=se,ne=U):(V[ne]=et,V[He]=se,ne=He);else if(U<ue&&0>o(J,se))V[ne]=J,V[U]=se,ne=U;else break e}}return k}function o(V,k){var se=V.sortIndex-k.sortIndex;return se!==0?se:V.id-k.id}if(s.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;s.unstable_now=function(){return u.now()}}else{var c=Date,d=c.now();s.unstable_now=function(){return c.now()-d}}var p=[],m=[],g=1,_=null,v=3,x=!1,E=!1,M=!1,S=!1,b=typeof setTimeout=="function"?setTimeout:null,A=typeof clearTimeout=="function"?clearTimeout:null,O=typeof setImmediate<"u"?setImmediate:null;function w(V){for(var k=n(m);k!==null;){if(k.callback===null)a(m);else if(k.startTime<=V)a(m),k.sortIndex=k.expirationTime,e(p,k);else break;k=n(m)}}function I(V){if(M=!1,w(V),!E)if(n(p)!==null)E=!0,F||(F=!0,Q());else{var k=n(m);k!==null&&$(I,k.startTime-V)}}var F=!1,T=-1,N=5,z=-1;function B(){return S?!0:!(s.unstable_now()-z<N)}function q(){if(S=!1,F){var V=s.unstable_now();z=V;var k=!0;try{e:{E=!1,M&&(M=!1,A(T),T=-1),x=!0;var se=v;try{t:{for(w(V),_=n(p);_!==null&&!(_.expirationTime>V&&B());){var ne=_.callback;if(typeof ne=="function"){_.callback=null,v=_.priorityLevel;var ue=ne(_.expirationTime<=V);if(V=s.unstable_now(),typeof ue=="function"){_.callback=ue,w(V),k=!0;break t}_===n(p)&&a(p),w(V)}else a(p);_=n(p)}if(_!==null)k=!0;else{var Me=n(m);Me!==null&&$(I,Me.startTime-V),k=!1}}break e}finally{_=null,v=se,x=!1}k=void 0}}finally{k?Q():F=!1}}}var Q;if(typeof O=="function")Q=function(){O(q)};else if(typeof MessageChannel<"u"){var ae=new MessageChannel,G=ae.port2;ae.port1.onmessage=q,Q=function(){G.postMessage(null)}}else Q=function(){b(q,0)};function $(V,k){T=b(function(){V(s.unstable_now())},k)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(V){V.callback=null},s.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):N=0<V?Math.floor(1e3/V):5},s.unstable_getCurrentPriorityLevel=function(){return v},s.unstable_next=function(V){switch(v){case 1:case 2:case 3:var k=3;break;default:k=v}var se=v;v=k;try{return V()}finally{v=se}},s.unstable_requestPaint=function(){S=!0},s.unstable_runWithPriority=function(V,k){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var se=v;v=V;try{return k()}finally{v=se}},s.unstable_scheduleCallback=function(V,k,se){var ne=s.unstable_now();switch(typeof se=="object"&&se!==null?(se=se.delay,se=typeof se=="number"&&0<se?ne+se:ne):se=ne,V){case 1:var ue=-1;break;case 2:ue=250;break;case 5:ue=1073741823;break;case 4:ue=1e4;break;default:ue=5e3}return ue=se+ue,V={id:g++,callback:k,priorityLevel:V,startTime:se,expirationTime:ue,sortIndex:-1},se>ne?(V.sortIndex=se,e(m,V),n(p)===null&&V===n(m)&&(M?(A(T),T=-1):M=!0,$(I,se-ne))):(V.sortIndex=ue,e(p,V),E||x||(E=!0,F||(F=!0,Q()))),V},s.unstable_shouldYield=B,s.unstable_wrapCallback=function(V){var k=v;return function(){var se=v;v=k;try{return V.apply(this,arguments)}finally{v=se}}}})(Mm)),Mm}var fy;function RA(){return fy||(fy=1,ym.exports=AA()),ym.exports}var Em={exports:{}},Qn={};var dy;function CA(){if(dy)return Qn;dy=1;var s=vg();function e(g){var _="https://react.dev/errors/"+g;if(1<arguments.length){_+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)_+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+g+"; visit "+_+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function n(){}var a={d:{f:n,r:function(){throw Error(e(522))},D:n,C:n,L:n,m:n,X:n,S:n,M:n},p:0,findDOMNode:null},o=Symbol.for("react.portal"),u=Symbol.for("react.recoverable"),c=Symbol.for("react.optimistic_key");function d(g,_,v){var x=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:x==null?null:x===c?c:""+x,children:g,containerInfo:_,implementation:v}}var p=s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(g,_){if(g==="font")return"";if(typeof _=="string")return _==="use-credentials"?_:""}return Qn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,Qn.browser=function(g){return{$$typeof:u,_reason:g}},Qn.createPortal=function(g,_){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!_||_.nodeType!==1&&_.nodeType!==9&&_.nodeType!==11)throw Error(e(299));return d(g,_,null,v)},Qn.flushSync=function(g){var _=p.T,v=a.p;try{if(p.T=null,a.p=2,g)return g()}finally{p.T=_,a.p=v,a.d.f()}},Qn.preconnect=function(g,_){typeof g=="string"&&(_?(_=_.crossOrigin,_=typeof _=="string"?_==="use-credentials"?_:"":void 0):_=null,a.d.C(g,_))},Qn.prefetchDNS=function(g){typeof g=="string"&&a.d.D(g)},Qn.preinit=function(g,_){if(typeof g=="string"&&_&&typeof _.as=="string"){var v=_.as,x=m(v,_.crossOrigin),E=typeof _.integrity=="string"?_.integrity:void 0,M=typeof _.fetchPriority=="string"?_.fetchPriority:void 0;v==="style"?a.d.S(g,typeof _.precedence=="string"?_.precedence:void 0,{crossOrigin:x,integrity:E,fetchPriority:M}):v==="script"&&a.d.X(g,{crossOrigin:x,integrity:E,fetchPriority:M,nonce:typeof _.nonce=="string"?_.nonce:void 0})}},Qn.preinitModule=function(g,_){if(typeof g=="string")if(typeof _=="object"&&_!==null){if(_.as==null||_.as==="script"){var v=m(_.as,_.crossOrigin);a.d.M(g,{crossOrigin:v,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}}else _==null&&a.d.M(g)},Qn.preload=function(g,_){if(typeof g=="string"&&typeof _=="object"&&_!==null&&typeof _.as=="string"){var v=_.as,x=m(v,_.crossOrigin);a.d.L(g,v,{crossOrigin:x,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,type:typeof _.type=="string"?_.type:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0,referrerPolicy:typeof _.referrerPolicy=="string"?_.referrerPolicy:void 0,imageSrcSet:typeof _.imageSrcSet=="string"?_.imageSrcSet:void 0,imageSizes:typeof _.imageSizes=="string"?_.imageSizes:void 0,media:typeof _.media=="string"?_.media:void 0})}},Qn.preloadModule=function(g,_){if(typeof g=="string")if(_){var v=m(_.as,_.crossOrigin);a.d.m(g,{as:typeof _.as=="string"&&_.as!=="script"?_.as:void 0,crossOrigin:v,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}else a.d.m(g)},Qn.requestFormReset=function(g){a.d.r(g)},Qn.unstable_batchedUpdates=function(g,_){return g(_)},Qn.useFormState=function(g,_,v){return p.H.useFormState(g,_,v)},Qn.useFormStatus=function(){return p.H.useHostTransitionStatus()},Qn.version="19.3.1",Qn}var hy;function wA(){if(hy)return Em.exports;hy=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Em.exports=CA(),Em.exports}var py;function NA(){if(py)return Ou;py=1;var s=RA(),e=vg(),n=wA();function a(t){var i="https://react.dev/errors/"+t;if(1<arguments.length){i+="?args[]="+encodeURIComponent(arguments[1]);for(var r=2;r<arguments.length;r++)i+="&args[]="+encodeURIComponent(arguments[r])}return"Minified React error #"+t+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function o(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function u(t){for(var i=t,r=i;r&&!r.alternate;)i=r,(i.flags&4098)!==0&&(t=i.return),r=i.return;for(;i.return;)i=i.return;return i.tag===3?t:null}function c(t){if(t.tag===13){var i=t.memoizedState;if(i===null&&(t=t.alternate,t!==null&&(i=t.memoizedState)),i!==null)return i.dehydrated}return null}function d(t){if(t.tag===31){var i=t.memoizedState;if(i===null&&(t=t.alternate,t!==null&&(i=t.memoizedState)),i!==null)return i.dehydrated}return null}function p(t){if(u(t)!==t)throw Error(a(188))}function m(t){var i=t.alternate;if(!i){if(i=u(t),i===null)throw Error(a(188));return i!==t?null:t}for(var r=t,l=i;;){var f=r.return;if(f===null)break;var h=f.alternate;if(h===null){if(l=f.return,l!==null){r=l;continue}break}if(f.child===h.child){for(h=f.child;h;){if(h===r)return p(f),t;if(h===l)return p(f),i;h=h.sibling}throw Error(a(188))}if(r.return!==l.return)r=f,l=h;else{for(var y=!1,D=f.child;D;){if(D===r){y=!0,r=f,l=h;break}if(D===l){y=!0,l=f,r=h;break}D=D.sibling}if(!y){for(D=h.child;D;){if(D===r){y=!0,r=h,l=f;break}if(D===l){y=!0,l=h,r=f;break}D=D.sibling}if(!y)throw Error(a(189))}}if(r.alternate!==l)throw Error(a(190))}if(r.tag!==3)throw Error(a(188));return r.stateNode.current===r?t:i}function g(t){var i=t.tag;if(i===5||i===26||i===27||i===6)return t;for(t=t.child;t!==null;){if(i=g(t),i!==null)return i;t=t.sibling}return null}function _(t,i,r,l,f,h){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&r(t,l,f,h)||(t.tag!==22||t.memoizedState===null)&&(i||t.tag!==5&&t.tag!==27)&&_(t.child,i,r,l,f,h))return!0;t=t.sibling}return!1}function v(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function x(t){var i=!1;for(t=t.return;t!==null&&(t.tag===4&&(i=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return i}function E(t){var i=[null,null],r=v(t);return r===null||M(i,t,r.child,{foundSelf:!1}),i}function M(t,i,r,l){for(;r!==null;){if(r===i)l.foundSelf=!0;else if(r.tag===5||r.tag===27||r.tag===6){if(l.foundSelf)return t[1]=r,!0;t[0]=r}else if((r.tag!==22||r.memoizedState===null)&&M(t,i,r.child,l))return!0;r=r.sibling}return!1}function S(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(a(559))}}var b=null,A=null;function O(t,i,r){return t===r?!0:t===i?(b=t,!0):!1}function w(t,i,r){return t===r?(A=t,!1):t===i?(A!==null&&(b=t),!0):!1}function I(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function F(t,i,r){for(var l=0,f=t;f;f=r(f))l++;f=0;for(var h=i;h;h=r(h))f++;for(;0<l-f;)t=r(t),l--;for(;0<f-l;)i=r(i),f--;for(;l--;){if(t===i||i!==null&&t===i.alternate)return t;t=r(t),i=r(i)}return null}var T=Object.assign,N=Symbol.for("react.element"),z=Symbol.for("react.transitional.element"),B=Symbol.for("react.portal"),q=Symbol.for("react.fragment"),Q=Symbol.for("react.strict_mode"),ae=Symbol.for("react.profiler"),G=Symbol.for("react.consumer"),$=Symbol.for("react.context"),V=Symbol.for("react.forward_ref"),k=Symbol.for("react.suspense"),se=Symbol.for("react.suspense_list"),ne=Symbol.for("react.memo"),ue=Symbol.for("react.lazy"),Me=Symbol.for("react.activity"),He=Symbol.for("react.legacy_hidden"),et=Symbol.for("react.memo_cache_sentinel"),U=Symbol.for("react.view_transition"),J=Symbol.for("react.recoverable"),Ee=Symbol.iterator;function Ae(t){return t===null||typeof t!="object"?null:(t=Ee&&t[Ee]||t["@@iterator"],typeof t=="function"?t:null)}var ye=Symbol.for("react.client.reference");function De(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===ye?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case q:return"Fragment";case ae:return"Profiler";case Q:return"StrictMode";case k:return"Suspense";case se:return"SuspenseList";case Me:return"Activity";case U:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case B:return"Portal";case $:return t.displayName||"Context";case G:return(t._context.displayName||"Context")+".Consumer";case V:var i=t.render;return t=t.displayName,t||(t=i.displayName||i.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case ne:return i=t.displayName||null,i!==null?i:De(t.type)||"Memo";case ue:i=t._payload,t=t._init;try{return De(t(i))}catch{}}return null}var Ze=Array.isArray,Re=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ve=n.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,gt={pending:!1,data:null,method:null,action:null},mt=[],Kt=-1;function Pt(t){return{current:t}}function wt(t){0>Kt||(t.current=mt[Kt],mt[Kt]=null,Kt--)}function rt(t,i){Kt++,mt[Kt]=t.current,t.current=i}var Ne=Pt(null),Ye=Pt(null),ut=Pt(null),Et=Pt(null);function lt(t,i){switch(rt(ut,i),rt(Ye,t),rt(Ne,null),i.nodeType){case 9:case 11:t=(t=i.documentElement)&&(t=t.namespaceURI)?pS(t):0;break;default:if(t=i.tagName,i=i.namespaceURI)i=pS(i),t=mS(i,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}wt(Ne),rt(Ne,t)}function j(){wt(Ne),wt(Ye),wt(ut)}function st(t){var i=t.memoizedState;i!==null&&(Jo._currentValue=i.memoizedState,rt(Et,t)),i=Ne.current;var r=mS(i,t.type);i!==r&&(rt(Ye,t),rt(Ne,r))}function bt(t){Ye.current===t&&(wt(Ne),wt(Ye)),Et.current===t&&(wt(Et),Jo._currentValue=gt)}var Tt,Le;function Lt(t){if(Tt===void 0)try{throw Error()}catch(r){var i=r.stack.trim().match(/\n( *(at )?)/);Tt=i&&i[1]||"",Le=-1<r.stack.indexOf(`
    at`)?" (<anonymous>)":-1<r.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Tt+t+Le}var it=!1;function he(t,i){if(!t||it)return"";it=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(i){var Te=function(){throw Error()};if(Object.defineProperty(Te.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Te,[])}catch(Xe){var K=Xe}Reflect.construct(t,[],Te)}else{try{Te.call()}catch(Xe){K=Xe}Te=!1;try{var le=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),Te=!0,new t}finally{Te&&(le!==void 0?Object.defineProperty(t.prototype,"props",le):delete t.prototype.props)}}}else{try{throw Error()}catch(Xe){K=Xe}(Te=t())&&typeof Te.catch=="function"&&Te.catch(function(){})}}catch(Xe){if(Xe&&K&&typeof Xe.stack=="string")return[Xe.stack,K.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var f=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");f&&f.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var h=l.DetermineComponentFrameRoot(),y=h[0],D=h[1];if(y&&D){var H=y.split(`
`),te=D.split(`
`);for(f=l=0;l<H.length&&!H[l].includes("DetermineComponentFrameRoot");)l++;for(;f<te.length&&!te[f].includes("DetermineComponentFrameRoot");)f++;if(l===H.length||f===te.length)for(l=H.length-1,f=te.length-1;1<=l&&0<=f&&H[l]!==te[f];)f--;for(;1<=l&&0<=f;l--,f--)if(H[l]!==te[f]){if(l!==1||f!==1)do if(l--,f--,0>f||H[l]!==te[f]){var ce=`
`+H[l].replace(" at new "," at ");return t.displayName&&ce.includes("<anonymous>")&&(ce=ce.replace("<anonymous>",t.displayName)),ce}while(1<=l&&0<=f);break}}}finally{it=!1,Error.prepareStackTrace=r}return(r=t?t.displayName||t.name:"")?Lt(r):""}function P(t,i){switch(t.tag){case 26:case 27:case 5:return Lt(t.type);case 16:return Lt("Lazy");case 13:return t.child!==i&&i!==null?Lt("Suspense Fallback"):Lt("Suspense");case 19:return Lt("SuspenseList");case 0:case 15:return he(t.type,!1);case 11:return he(t.type.render,!1);case 1:return he(t.type,!0);case 31:return Lt("Activity");case 30:return Lt("ViewTransition");default:return""}}function R(t){try{var i="",r=null;do i+=P(t,r),r=t,t=t.return;while(t);return i}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var Z=Object.prototype.hasOwnProperty,Se=s.unstable_scheduleCallback,ge=s.unstable_cancelCallback,Ce=s.unstable_shouldYield,Pe=s.unstable_requestPaint,de=s.unstable_now,_e=s.unstable_getCurrentPriorityLevel,Oe=s.unstable_ImmediatePriority,X=s.unstable_UserBlockingPriority,ve=s.unstable_NormalPriority,me=s.unstable_LowPriority,ze=s.unstable_IdlePriority,Ue=s.log,Be=s.unstable_setDisableYieldValue,nt=null,ot=null;function we(t){if(typeof Ue=="function"&&Be(t),ot&&typeof ot.setStrictMode=="function")try{ot.setStrictMode(nt,t)}catch{}}var Ke=Math.clz32?Math.clz32:Xt,_t=Math.log,qe=Math.LN2;function Xt(t){return t>>>=0,t===0?32:31-(_t(t)/qe|0)|0}var hn=256,Ri=262144,bs=4194304;function ua(t){var i=t&42;if(i!==0)return i;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function co(t,i,r){var l=t.pendingLanes;if(l===0)return 0;var f=0,h=t.suspendedLanes,y=t.pingedLanes;t=t.warmLanes;var D=l&134217727;return D!==0?(l=D&~h,l!==0?f=ua(l):(y&=D,y!==0?f=ua(y):r||(r=D&~t,r!==0&&(f=ua(r))))):(D=l&~h,D!==0?f=ua(D):y!==0?f=ua(y):r||(r=l&~t,r!==0&&(f=ua(r)))),f===0?0:i!==0&&i!==f&&(i&h)===0&&(h=f&-f,r=i&-i,h>=r||h===32&&(r&4194048)!==0)?i:f}function wr(t,i){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&i)===0}function Hl(t,i){(i&8)!==0&&(i|=i&32);var r=t.entangledLanes;if(r!==0)for(t=t.entanglements,r&=i;0<r;){var l=31-Ke(r),f=1<<l;i|=t[l],r&=~f}return i}function Ya(t,i){switch(t){case 1:case 2:case 4:case 8:case 64:return i+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function fo(){var t=bs;return bs<<=1,(bs&62914560)===0&&(bs=4194304),t}function ho(t){for(var i=[],r=0;31>r;r++)i.push(t);return i}function Nr(t,i){t.pendingLanes|=i,i!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function po(t,i,r,l,f,h){var y=t.pendingLanes;t.pendingLanes=r,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=r,t.entangledLanes&=r,t.errorRecoveryDisabledLanes&=r,t.shellSuspendCounter=0;var D=t.entanglements,H=t.expirationTimes,te=t.hiddenUpdates;for(r=y&~r;0<r;){var ce=31-Ke(r),Te=1<<ce;D[ce]=0,H[ce]=-1;var K=te[ce];if(K!==null)for(te[ce]=null,ce=0;ce<K.length;ce++){var le=K[ce];le!==null&&(le.lane&=-536870913)}r&=~Te}l!==0&&Gl(t,l,0),h!==0&&f===0&&t.tag!==0&&(t.suspendedLanes|=h&~(y&~i))}function Gl(t,i,r){t.pendingLanes|=i,t.suspendedLanes&=~i;var l=31-Ke(i);t.entangledLanes|=i,t.entanglements[l]=t.entanglements[l]|1073741824|r&261930}function Vl(t,i){var r=t.entangledLanes|=i;for(t=t.entanglements;r;){var l=31-Ke(r),f=1<<l;f&i|t[l]&i&&(t[l]|=i),r&=~f}}function Dr(t,i){var r=i&-i;return r=(r&42)!==0?1:kl(r),(r&(t.suspendedLanes|i))!==0?0:r}function kl(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function mo(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Xl(){var t=Ve.p;return t!==0?t:(t=window.event,t===void 0?32:JS(t.type))}function yc(t,i){var r=Ve.p;try{return Ve.p=t,i()}finally{Ve.p=r}}var ca=Math.random().toString(36).slice(2),On="__reactFiber$"+ca,qn="__reactProps$"+ca,L="__reactContainer$"+ca,W="__reactEvents$"+ca,fe="__reactListeners$"+ca,re="__reactHandles$"+ca,oe="__reactResources$"+ca,Ie="__reactMarker$"+ca,je="__reactLoad$"+ca;function Fe(t){delete t[On],delete t[qn],delete t[fe],delete t[re]}function ke(t){var i;if(i=t[On])return i;for(var r=t.parentNode;r;){if(i=r[L]||r[On]){if(r=i.alternate,i.child!==null||r!==null&&r.child!==null)for(t=LS(t);t!==null;){if(r=t[On])return r;t=LS(t)}return i}t=r,r=t.parentNode}return null}function Je(t){if(t=t[On]||t[L]){var i=t.tag;if(i===5||i===6||i===13||i===31||i===26||i===27||i===3)return t}return null}function ct(t){var i=t.tag;if(i===5||i===26||i===27||i===6)return t.stateNode;throw Error(a(33))}function vt(t){var i=t[oe];return i||(i=t[oe]={hoistableStyles:new Map,hoistableScripts:new Map}),i}function Ge(t){t[Ie]=!0}function Rt(t){t[je]=void 0}var pn=new Set,Qt={};function It(t,i){mn(t,i),mn(t+"Capture",i)}function mn(t,i){for(Qt[t]=i,t=0;t<i.length;t++)pn.add(i[t])}var $e=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Bn={},Gt={};function ja(t){return Z.call(Gt,t)?!0:Z.call(Bn,t)?!1:$e.test(t)?Gt[t]=!0:(Bn[t]=!0,!1)}var dt=!1;function Ts(){var t=dt;return dt=!1,t}function Ci(t,i,r){if(ja(i))if(r===null)t.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":t.removeAttribute(i);return;case"boolean":var l=i.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){t.removeAttribute(i);return}}t.setAttribute(i,r)}}function Yi(t,i,r){if(r===null)t.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(i);return}t.setAttribute(i,r)}}function xt(t,i,r,l){if(l===null)t.removeAttribute(r);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(r);return}t.setAttributeNS(i,r,l)}}function qt(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function fi(t){var i=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function cn(t,i,r){var l=Object.getOwnPropertyDescriptor(t.constructor.prototype,i);if(!t.hasOwnProperty(i)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var f=l.get,h=l.set;return Object.defineProperty(t,i,{configurable:!0,get:function(){return f.call(this)},set:function(y){r=""+y,h.call(this,y)}}),Object.defineProperty(t,i,{enumerable:l.enumerable}),{getValue:function(){return r},setValue:function(y){r=""+y},stopTracking:function(){t._valueTracker=null,delete t[i]}}}}function yn(t){if(!t._valueTracker){var i=fi(t)?"checked":"value";t._valueTracker=cn(t,i,""+t[i])}}function ji(t){if(!t)return!1;var i=t._valueTracker;if(!i)return!0;var r=i.getValue(),l="";return t&&(l=fi(t)?t.checked?"true":"false":t.value),t=l,t!==r?(i.setValue(t),!0):!1}var Mc=/[\n"\\]/g;function Zi(t){return t.replace(Mc,function(i){return"\\"+i.charCodeAt(0).toString(16)+" "})}function Zd(t,i,r,l,f,h,y,D){t.name="",y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"?t.type=y:t.removeAttribute("type"),i!=null?y==="number"?(i===0&&t.value===""||t.value!=i)&&(t.value=""+qt(i)):t.value!==""+qt(i)&&(t.value=""+qt(i)):y!=="submit"&&y!=="reset"||t.removeAttribute("value"),i!=null?y==="number"&&t.value==i?Kd(t,qt(t.value)):Kd(t,qt(i)):r!=null?Kd(t,qt(r)):l!=null&&t.removeAttribute("value"),f==null&&h!=null&&(t.defaultChecked=!!h),f!=null&&(t.checked=f&&typeof f!="function"&&typeof f!="symbol"),D!=null&&typeof D!="function"&&typeof D!="symbol"&&typeof D!="boolean"?t.name=""+qt(D):t.removeAttribute("name")}function i_(t,i,r,l,f,h,y,D){if(h!=null&&typeof h!="function"&&typeof h!="symbol"&&typeof h!="boolean"&&(t.type=h),i!=null||r!=null){if(!(h!=="submit"&&h!=="reset"||i!=null)){yn(t);return}r=r!=null?""+qt(r):"",i=i!=null?""+qt(i):r,D||i===t.value||(t.value=i),t.defaultValue=i}l=l??f,l=typeof l!="function"&&typeof l!="symbol"&&!!l,t.checked=D?t.checked:!!l,t.defaultChecked=!!l,y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"&&(t.name=y),yn(t)}function Kd(t,i){t.defaultValue!==""+i&&(t.defaultValue=""+i)}function go(t,i,r,l){if(t=t.options,i){i={};for(var f=0;f<r.length;f++)i["$"+r[f]]=!0;for(r=0;r<t.length;r++)f=i.hasOwnProperty("$"+t[r].value),t[r].selected!==f&&(t[r].selected=f),f&&l&&(t[r].defaultSelected=!0)}else{for(r=""+qt(r),i=null,f=0;f<t.length;f++){if(t[f].value===r){t[f].selected=!0,l&&(t[f].defaultSelected=!0);return}i!==null||t[f].disabled||(i=t[f])}i!==null&&(i.selected=!0)}}function a_(t,i,r){if(i!=null&&(i=""+qt(i),i!==t.value&&(t.value=i),r==null)){t.defaultValue!==i&&(t.defaultValue=i);return}t.defaultValue=r!=null?""+qt(r):""}function r_(t,i,r,l){if(i==null){if(l!=null){if(r!=null)throw Error(a(92));if(Ze(l)){if(1<l.length)throw Error(a(93));l=l[0]}r=l}r==null&&(r=""),i=r}r=qt(i),t.defaultValue=r,l=t.textContent,l===r&&l!==""&&l!==null&&(t.value=l),yn(t)}function _o(t,i){if(i){var r=t.firstChild;if(r&&r===t.lastChild&&r.nodeType===3){r.nodeValue=i;return}}t.textContent=i}var k1=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function s_(t,i,r){var l=i.indexOf("--")===0;r==null||typeof r=="boolean"||r===""?l?t.setProperty(i,""):i==="float"?t.cssFloat="":t[i]="":l?t.setProperty(i,r):typeof r!="number"||r===0||k1.has(i)?i==="float"?t.cssFloat=r:t[i]=(""+r).trim():t[i]=r+"px"}function o_(t,i,r){if(i!=null&&typeof i!="object")throw Error(a(62));if(t=t.style,r!=null){for(var l in r)!r.hasOwnProperty(l)||i!=null&&i.hasOwnProperty(l)||(l.indexOf("--")===0?t.setProperty(l,""):l==="float"?t.cssFloat="":t[l]="",dt=!0);for(var f in i)l=i[f],i.hasOwnProperty(f)&&r[f]!==l&&(s_(t,f,l),dt=!0)}else for(var h in i)i.hasOwnProperty(h)&&s_(t,h,i[h])}function Qd(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var X1=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),q1=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ec(t){return q1.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Ea(){}var Jd=null;function $d(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var vo=null,xo=null;function l_(t){var i=Je(t);if(i&&(t=i.stateNode)){var r=t[qn]||null;e:switch(t=i.stateNode,i.type){case"input":if(Zd(t,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name),i=r.name,r.type==="radio"&&i!=null){for(r=t;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll('input[name="'+Zi(""+i)+'"][type="radio"]'),i=0;i<r.length;i++){var l=r[i];if(l!==t&&l.form===t.form){var f=l[qn]||null;if(!f)throw Error(a(90));Zd(l,f.value,f.defaultValue,f.defaultValue,f.checked,f.defaultChecked,f.type,f.name)}}for(i=0;i<r.length;i++)l=r[i],l.form===t.form&&ji(l)}break e;case"textarea":a_(t,r.value,r.defaultValue);break e;case"select":i=r.value,i!=null&&go(t,!!r.multiple,i,!1)}}}var eh=!1;function u_(t,i,r){if(eh)return t(i,r);eh=!0;try{var l=t(i);return l}finally{if(eh=!1,(vo!==null||xo!==null)&&(bf(),vo&&(i=vo,t=xo,xo=vo=null,l_(i),t)))for(i=0;i<t.length;i++)l_(t[i])}}function ql(t,i){var r=t.stateNode;if(r===null)return null;var l=r[qn]||null;if(l===null)return null;r=l[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(t=t.type,l=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!l;break e;default:t=!1}if(t)return null;if(r&&typeof r!="function")throw Error(a(231,i,typeof r));return r}var Za=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),th=!1;if(Za)try{var Wl={};Object.defineProperty(Wl,"passive",{get:function(){th=!0}}),window.addEventListener("test",Wl,Wl),window.removeEventListener("test",Wl,Wl)}catch{th=!1}var Lr=null,nh=null,bc=null;function c_(){if(bc)return bc;var t,i=nh,r=i.length,l,f="value"in Lr?Lr.value:Lr.textContent,h=f.length;for(t=0;t<r&&i[t]===f[t];t++);var y=r-t;for(l=1;l<=y&&i[r-l]===f[h-l];l++);return bc=f.slice(t,1<l?1-l:void 0)}function Tc(t){var i=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&i===13&&(t=13)):t=i,t===10&&(t=13),32<=t||t===13?t:0}function Ac(){return!0}function f_(){return!1}function si(t){function i(r,l,f,h,y){this._reactName=r,this._targetInst=f,this.type=l,this.nativeEvent=h,this.target=y,this.currentTarget=null;for(var D in t)t.hasOwnProperty(D)&&(r=t[D],this[D]=r?r(h):h[D]);return this.isDefaultPrevented=(h.defaultPrevented!=null?h.defaultPrevented:h.returnValue===!1)?Ac:f_,this.isPropagationStopped=f_,this}return T(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=Ac)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=Ac)},persist:function(){},isPersistent:Ac}),i}var Ur={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Rc=si(Ur),Yl=T({},Ur,{view:0,detail:0}),W1=si(Yl),ih,ah,jl,Cc=T({},Yl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:sh,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==jl&&(jl&&t.type==="mousemove"?(ih=t.screenX-jl.screenX,ah=t.screenY-jl.screenY):ah=ih=0,jl=t),ih)},movementY:function(t){return"movementY"in t?t.movementY:ah}}),d_=si(Cc),Y1=T({},Cc,{dataTransfer:0}),j1=si(Y1),Z1=T({},Yl,{relatedTarget:0}),rh=si(Z1),K1=T({},Ur,{animationName:0,elapsedTime:0,pseudoElement:0}),Q1=si(K1),J1=T({},Ur,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),$1=si(J1),eb=T({},Ur,{data:0}),h_=si(eb),tb={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},nb={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ib={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ab(t){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(t):(t=ib[t])?!!i[t]:!1}function sh(){return ab}var rb=T({},Yl,{key:function(t){if(t.key){var i=tb[t.key]||t.key;if(i!=="Unidentified")return i}return t.type==="keypress"?(t=Tc(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?nb[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:sh,charCode:function(t){return t.type==="keypress"?Tc(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Tc(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),sb=si(rb),ob=T({},Cc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),p_=si(ob),lb=T({},Ur,{submitter:0}),ub=si(lb),cb=T({},Yl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:sh}),fb=si(cb),db=T({},Ur,{propertyName:0,elapsedTime:0,pseudoElement:0}),hb=si(db),pb=T({},Cc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),mb=si(pb),gb=T({},Ur,{newState:0,oldState:0,source:0}),_b=si(gb),vb=[9,13,27,32],oh=Za&&"CompositionEvent"in window,Zl=null;Za&&"documentMode"in document&&(Zl=document.documentMode);var xb=Za&&"TextEvent"in window&&!Zl,m_=Za&&(!oh||Zl&&8<Zl&&11>=Zl),g_=" ",__=!1;function v_(t,i){switch(t){case"keyup":return vb.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function x_(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var So=!1;function Sb(t,i){switch(t){case"compositionend":return x_(i);case"keypress":return i.which!==32?null:(__=!0,g_);case"textInput":return t=i.data,t===g_&&__?null:t;default:return null}}function yb(t,i){if(So)return t==="compositionend"||!oh&&v_(t,i)?(t=c_(),bc=nh=Lr=null,So=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return m_&&i.locale!=="ko"?null:i.data;default:return null}}var Mb={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function S_(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i==="input"?!!Mb[t.type]:i==="textarea"}function y_(t,i,r,l){vo?xo?xo.push(l):xo=[l]:vo=l,i=Nf(i,"onChange"),0<i.length&&(r=new Rc("onChange","change",null,r,l),t.push({event:r,listeners:i}))}var Kl=null,Ql=null;function Eb(t){lS(t,0)}function wc(t){var i=ct(t);if(ji(i))return t}function M_(t,i){if(t==="change")return i}var E_=!1;if(Za){var lh;if(Za){var uh="oninput"in document;if(!uh){var b_=document.createElement("div");b_.setAttribute("oninput","return;"),uh=typeof b_.oninput=="function"}lh=uh}else lh=!1;E_=lh&&(!document.documentMode||9<document.documentMode)}function T_(){Kl&&(Kl.detachEvent("onpropertychange",A_),Ql=Kl=null)}function A_(t){if(t.propertyName==="value"&&wc(Ql)){var i=[];y_(i,Ql,t,$d(t)),u_(Eb,i)}}function bb(t,i,r){t==="focusin"?(T_(),Kl=i,Ql=r,Kl.attachEvent("onpropertychange",A_)):t==="focusout"&&T_()}function Tb(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return wc(Ql)}function Ab(t,i){if(t==="click")return wc(i)}function Rb(t,i){if(t==="input"||t==="change")return wc(i)}function Cb(t,i){return t===i&&(t!==0||1/t===1/i)||t!==t&&i!==i}var wi=typeof Object.is=="function"?Object.is:Cb;function Jl(t,i){if(wi(t,i))return!0;if(typeof t!="object"||t===null||typeof i!="object"||i===null)return!1;var r=Object.keys(t),l=Object.keys(i);if(r.length!==l.length)return!1;for(l=0;l<r.length;l++){var f=r[l];if(!Z.call(i,f)||!wi(t[f],i[f]))return!1}return!0}function ch(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function R_(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function C_(t,i){var r=R_(t);t=0;for(var l;r;){if(r.nodeType===3){if(l=t+r.textContent.length,t<=i&&l>=i)return{node:r,offset:i-t};t=l}e:{for(;r;){if(r.nextSibling){r=r.nextSibling;break e}r=r.parentNode}r=void 0}r=R_(r)}}function w_(t,i){return t&&i?t===i?!0:t&&t.nodeType===3?!1:i&&i.nodeType===3?w_(t,i.parentNode):"contains"in t?t.contains(i):t.compareDocumentPosition?!!(t.compareDocumentPosition(i)&16):!1:!1}function N_(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var i=ch(t.document);i instanceof t.HTMLIFrameElement;){try{var r=typeof i.contentWindow.location.href=="string"}catch{r=!1}if(r)t=i.contentWindow;else break;i=ch(t.document)}return i}function fh(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i&&(i==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||i==="textarea"||t.contentEditable==="true")}var wb=Za&&"documentMode"in document&&11>=document.documentMode,yo=null,dh=null,$l=null,hh=!1;function D_(t,i,r){var l=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;hh||yo==null||yo!==ch(l)||(l=yo,"selectionStart"in l&&fh(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),$l&&Jl($l,l)||($l=l,l=Nf(dh,"onSelect"),0<l.length&&(i=new Rc("onSelect","select",null,i,r),t.push({event:i,listeners:l}),i.target=yo)))}function As(t,i){var r={};return r[t.toLowerCase()]=i.toLowerCase(),r["Webkit"+t]="webkit"+i,r["Moz"+t]="moz"+i,r}var Mo={animationend:As("Animation","AnimationEnd"),animationiteration:As("Animation","AnimationIteration"),animationstart:As("Animation","AnimationStart"),transitionrun:As("Transition","TransitionRun"),transitionstart:As("Transition","TransitionStart"),transitioncancel:As("Transition","TransitionCancel"),transitionend:As("Transition","TransitionEnd")},ph={},L_={};Za&&(L_=document.createElement("div").style,"AnimationEvent"in window||(delete Mo.animationend.animation,delete Mo.animationiteration.animation,delete Mo.animationstart.animation),"TransitionEvent"in window||delete Mo.transitionend.transition);function Rs(t){if(ph[t])return ph[t];if(!Mo[t])return t;var i=Mo[t],r;for(r in i)if(i.hasOwnProperty(r)&&r in L_)return ph[t]=i[r];return t}var U_=Rs("animationend"),O_=Rs("animationiteration"),P_=Rs("animationstart"),Nb=Rs("transitionrun"),Db=Rs("transitionstart"),Lb=Rs("transitioncancel"),I_=Rs("transitionend"),F_=new Map,mh="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");mh.push("scrollEnd");function fa(t,i){F_.set(t,i),It(i,[t])}var Ub=0;function Ka(t,i){if(t.name!=null&&t.name!=="auto")return t.name;if(i.autoName!==null)return i.autoName;t=ma.identifierPrefix;var r=Ub++;return t="_"+t+"t_"+r.toString(32)+"_",i.autoName=t}function z_(t){if(t==null||typeof t=="string")return t;var i=null,r=Vo;if(r!==null)for(var l=0;l<r.length;l++){var f=t[r[l]];if(f!=null){if(f==="none")return"none";i=i==null?f:i+(" "+f)}}return i??t.default}function Qa(t,i){return t=z_(t),i=z_(i),i==null?t==="auto"?null:t:i==="auto"?null:i}var Nc=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var i=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(i))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Ki=[],Eo=0,gh=0;function Dc(){for(var t=Eo,i=gh=Eo=0;i<t;){var r=Ki[i];Ki[i++]=null;var l=Ki[i];Ki[i++]=null;var f=Ki[i];Ki[i++]=null;var h=Ki[i];if(Ki[i++]=null,l!==null&&f!==null){var y=l.pending;y===null?f.next=f:(f.next=y.next,y.next=f),l.pending=f}h!==0&&B_(r,f,h)}}function Lc(t,i,r,l){Ki[Eo++]=t,Ki[Eo++]=i,Ki[Eo++]=r,Ki[Eo++]=l,gh|=l,t.lanes|=l,t=t.alternate,t!==null&&(t.lanes|=l)}function _h(t,i,r,l){return Lc(t,i,r,l),Uc(t)}function Cs(t,i){return Lc(t,null,null,i),Uc(t)}function B_(t,i,r){t.lanes|=r;var l=t.alternate;l!==null&&(l.lanes|=r);for(var f=!1,h=t.return;h!==null;)h.childLanes|=r,l=h.alternate,l!==null&&(l.childLanes|=r),h.tag===22&&(t=h.stateNode,t===null||t._visibility&1||(f=!0)),t=h,h=h.return;return t.tag===3?(h=t.stateNode,f&&i!==null&&(f=31-Ke(r),t=h.hiddenUpdates,l=t[f],l===null?t[f]=[i]:l.push(i),i.lane=r|536870912),h):null}function Uc(t){if(50<yu)throw yu=0,Ef=null,Error(a(185));for(var i=t.return;i!==null;)t=i,i=t.return;return t.tag===3?t.stateNode:null}var bo={};function Ob(t,i,r,l){this.tag=t,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function di(t,i,r,l){return new Ob(t,i,r,l)}function vh(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Ja(t,i){var r=t.alternate;return r===null?(r=di(t.tag,i,t.key,t.mode),r.elementType=t.elementType,r.type=t.type,r.stateNode=t.stateNode,r.alternate=t,t.alternate=r):(r.pendingProps=i,r.type=t.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=t.flags&1206910976,r.childLanes=t.childLanes,r.lanes=t.lanes,r.child=t.child,r.memoizedProps=t.memoizedProps,r.memoizedState=t.memoizedState,r.updateQueue=t.updateQueue,i=t.dependencies,r.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},r.sibling=t.sibling,r.index=t.index,r.ref=t.ref,r.refCleanup=t.refCleanup,r}function H_(t,i){t.flags&=1206910978;var r=t.alternate;return r===null?(t.childLanes=0,t.lanes=i,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=r.childLanes,t.lanes=r.lanes,t.child=r.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=r.memoizedProps,t.memoizedState=r.memoizedState,t.updateQueue=r.updateQueue,t.type=r.type,i=r.dependencies,t.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),t}function Oc(t,i,r,l,f,h){var y=0;if(l=t,typeof l=="function")vh(l)&&(y=1);else if(typeof l=="string")y=lA(t,r,Ne.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(l){case Me:return t=di(31,r,i,f),t.elementType=Me,t.lanes=h,t;case q:return ws(r.children,f,h,i);case Q:y=8,f|=24;break;case ae:return t=di(12,r,i,f|2),t.elementType=ae,t.lanes=h,t;case k:return t=di(13,r,i,f),t.elementType=k,t.lanes=h,t;case se:return t=di(19,r,i,f),t.elementType=se,t.lanes=h,t;case He:case U:return t=f|32,t=di(30,r,i,t),t.elementType=U,t.lanes=h,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof l=="object"&&l!==null)switch(l.$$typeof){case $:y=10;break e;case G:y=9;break e;case V:y=11;break e;case ne:y=14;break e;case ue:y=16,l=null;break e}y=29,r=Error(a(130,t===null?"null":typeof t,"")),l=null}return i=di(y,r,i,f),i.elementType=t,i.type=l,i.lanes=h,i}function ws(t,i,r,l){return t=di(7,t,l,i),t.lanes=r,t}function xh(t,i,r){return t=di(6,t,null,i),t.lanes=r,t}function G_(t){var i=di(18,null,null,0);return i.stateNode=t,i}function Sh(t,i,r){return i=di(4,t.children!==null?t.children:[],t.key,i),i.lanes=r,i.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},i}var V_=new WeakMap;function Qi(t,i){if(typeof t=="object"&&t!==null){var r=V_.get(t);return r!==void 0?r:(i={value:t,source:i,stack:R(i)},V_.set(t,i),i)}return{value:t,source:i,stack:R(i)}}var To=[],Ao=0,Pc=null,eu=0,Ji=[],$i=0,Or=null,ba=1,Ta="";function $a(t,i){To[Ao++]=eu,To[Ao++]=Pc,Pc=t,eu=i}function k_(t,i,r){Ji[$i++]=ba,Ji[$i++]=Ta,Ji[$i++]=Or,Or=t;var l=ba;t=Ta;var f=32-Ke(l)-1;l&=~(1<<f),r+=1;var h=32-Ke(i)+f;if(30<h){var y=f-f%5;h=(l&(1<<y)-1).toString(32),l>>=y,f-=y,ba=1<<32-Ke(i)+f|r<<f|l,Ta=h+t}else ba=1<<h|r<<f|l,Ta=t}function Ic(t){t.return!==null&&($a(t,1),k_(t,1,0))}function yh(t){for(;t===Pc;)Pc=To[--Ao],To[Ao]=null,eu=To[--Ao],To[Ao]=null;for(;t===Or;)Or=Ji[--$i],Ji[$i]=null,Ta=Ji[--$i],Ji[$i]=null,ba=Ji[--$i],Ji[$i]=null}function X_(t,i){Ji[$i++]=ba,Ji[$i++]=Ta,Ji[$i++]=Or,ba=i.id,Ta=i.overflow,Or=t}var Hn=null,ln=null,Ct=!1,Pr=null,ea=!1,Mh=Error(a(519));function Ir(t){var i=Error(a(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw tu(Qi(i,t)),Mh}function q_(t){var i=t.stateNode,r=t.type,l=t.memoizedProps;switch(i[On]=t,i[qn]=l,r){case"dialog":Dt("cancel",i),Dt("close",i);break;case"iframe":case"object":case"embed":Dt("load",i);break;case"video":case"audio":for(r=0;r<Eu.length;r++)Dt(Eu[r],i);break;case"source":Dt("error",i);break;case"img":case"image":case"link":Dt("error",i),Dt("load",i);break;case"details":Dt("toggle",i);break;case"input":Dt("invalid",i),i_(i,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":Dt("invalid",i);break;case"textarea":Dt("invalid",i),r_(i,l.value,l.defaultValue,l.children)}r=l.children,typeof r!="string"&&typeof r!="number"&&typeof r!="bigint"||i.textContent===""+r||l.suppressHydrationWarning===!0||dS(i.textContent,r)?(l.popover!=null&&(Dt("beforetoggle",i),Dt("toggle",i)),l.onScroll!=null&&Dt("scroll",i),l.onScrollEnd!=null&&Dt("scrollend",i),l.onClick!=null&&(i.onclick=Ea),i=!0):i=!1,i||Ir(t,!0)}function Fc(t){for(Hn=t.return;Hn;)switch(Hn.tag){case 5:case 31:case 13:ea=!1;return;case 27:case 3:ea=!0;return;default:Hn=Hn.return}}function Ro(t){if(t!==Hn)return!1;if(!Ct)return Fc(t),Ct=!0,!1;var i=t.tag,r;if((r=i!==3&&i!==27)&&((r=i===5)&&(r=t.type,r=!(r!=="form"&&r!=="button")||Jp(t.type,t.memoizedProps)),r=!r),r&&ln&&Ir(t),Fc(t),i===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(a(317));ln=DS(t)}else if(i===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(a(317));ln=DS(t)}else i===27?(i=ln,Jr(t.type)?(t=om,om=null,ln=t):ln=i):ln=Hn?na(t.stateNode.nextSibling):null;return!0}function Ns(){ln=Hn=null,Ct=!1}function Eh(){var t=Pr;return t!==null&&(mi===null?mi=t:mi.push.apply(mi,t),Pr=null),t}function tu(t){Pr===null?Pr=[t]:Pr.push(t)}var bh=Pt(null),Ds=null,er=null;function Fr(t,i,r){rt(bh,i._currentValue),i._currentValue=r}function tr(t){t._currentValue=bh.current,wt(bh)}function zc(t,i,r){for(;t!==null;){var l=t.alternate;if((t.childLanes&i)!==i?(t.childLanes|=i,l!==null&&(l.childLanes|=i)):l!==null&&(l.childLanes&i)!==i&&(l.childLanes|=i),t===r)break;t=t.return}}function Th(t,i,r,l){var f=t.child;for(f!==null&&(f.return=t);f!==null;){var h=f.dependencies;if(h!==null){var y=f.child;h=h.firstContext;e:for(;h!==null;){var D=h;h=f;for(var H=0;H<i.length;H++)if(D.context===i[H]){h.lanes|=r,D=h.alternate,D!==null&&(D.lanes|=r),zc(h.return,r,t),l||(y=null);break e}h=D.next}}else if(f.tag===18){if(y=f.return,y===null)throw Error(a(341));y.lanes|=r,h=y.alternate,h!==null&&(h.lanes|=r),zc(y,r,t),y=null}else f.tag===13&&f.memoizedState!==null&&f.memoizedState.dehydrated===null?(f.lanes|=r,y=f.alternate,y!==null&&(y.lanes|=r),zc(f.return,r,t),y=f.child,y=y!==null?y.sibling:null):y=f.child;if(y!==null)y.return=f;else for(y=f;y!==null;){if(y===t){y=null;break}if(f=y.sibling,f!==null){f.return=y.return,y=f;break}y=y.return}f=y}}function Ls(t,i,r,l){t=null;for(var f=i,h=!1;f!==null;){if(!h){if((f.flags&524288)!==0)h=!0;else if((f.flags&262144)!==0)break}if(f.tag===10){var y=f.alternate;if(y===null)throw Error(a(387));if(y=y.memoizedProps,y!==null){var D=f.type;wi(f.pendingProps.value,y.value)||(t!==null?t.push(D):t=[D])}}else if(f===Et.current){if(y=f.alternate,y===null)throw Error(a(387));y.memoizedState.memoizedState!==f.memoizedState.memoizedState&&(t!==null?t.push(Jo):t=[Jo])}f=f.return}return t!==null&&Th(i,t,r,l),i.flags|=262144,t!==null}function Bc(t){for(t=t.firstContext;t!==null;){if(!wi(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Us(t){Ds=t,er=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Wn(t){return W_(Ds,t)}function Hc(t,i){return Ds===null&&Us(t),W_(t,i)}function W_(t,i){var r=i._currentValue;if(i={context:i,memoizedValue:r,next:null},er===null){if(t===null)throw Error(a(308));er=i,t.dependencies={lanes:0,firstContext:i},t.flags|=524288}else er=er.next=i;return r}var Pb=typeof AbortController<"u"?AbortController:function(){var t=[],i=this.signal={aborted:!1,addEventListener:function(r,l){t.push(l)}};this.abort=function(){i.aborted=!0,t.forEach(function(r){return r()})}},Ib=s.unstable_scheduleCallback,Fb=s.unstable_NormalPriority,Rn={$$typeof:$,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ah(){return{controller:new Pb,data:new Map,refCount:0}}function nu(t){t.refCount--,t.refCount===0&&Ib(Fb,function(){t.controller.abort()})}function Y_(t,i){if((t.pendingLanes&4194048)!==0){var r=t.transitionTypes;for(r===null&&(r=t.transitionTypes=[]),t=0;t<i.length;t++){var l=i[t];r.indexOf(l)===-1&&r.push(l)}}}var iu=null;function zb(t){var i=t.transitionTypes;return t.transitionTypes=null,i}var au=null,Rh=0,Os=0,Co=null;function Bb(t,i){if(au===null){var r=au=[];Rh=0,Os=kp(),Co={status:"pending",value:void 0,then:function(l){r.push(l)}}}return Rh++,i.then(j_,j_),i}function j_(){if(--Rh===0&&(iu=null,au!==null)){Co!==null&&(Co.status="fulfilled");var t=au;au=null,Os=0,Co=null;for(var i=0;i<t.length;i++)(0,t[i])()}}function Hb(t,i){var r=[],l={status:"pending",value:null,reason:null,then:function(f){r.push(f)}};return t.then(function(){l.status="fulfilled",l.value=i;for(var f=0;f<r.length;f++)(0,r[f])(i)},function(f){for(l.status="rejected",l.reason=f,f=0;f<r.length;f++)(0,r[f])(void 0)}),l}var Z_=Re.S;Re.S=function(t,i){if(Gx=de(),typeof i=="object"&&i!==null&&typeof i.then=="function"&&Bb(t,i),iu!==null)for(var r=Wo;r!==null;)Y_(r,iu),r=r.next;if(r=t.types,r!==null){for(var l=Wo;l!==null;)Y_(l,r),l=l.next;if(Os!==0){l=iu,l===null&&(l=iu=[]);for(var f=0;f<r.length;f++){var h=r[f];l.indexOf(h)===-1&&l.push(h)}}}Z_!==null&&Z_(t,i)};var Ps=Pt(null);function Ch(){var t=Ps.current;return t!==null?t:rn.pooledCache}function Gc(t,i){i===null?rt(Ps,Ps.current):rt(Ps,i.pool)}function K_(){var t=Ch();return t===null?null:{parent:Rn._currentValue,pool:t}}var wo=Error(a(460)),wh=Error(a(474)),Vc=Error(a(542)),kc={then:function(){}};function Q_(t){return t=t.status,t==="fulfilled"||t==="rejected"}function J_(t,i,r){switch(r=t[r],r===void 0?t.push(i):r!==i&&(i.then(Ea,Ea),i=r),i.status){case"fulfilled":return i.value;case"rejected":throw t=i.reason,ev(t),t===void 0&&!("reason"in i)?Error(a(600)):t;default:if(typeof i.status=="string")i.then(Ea,Ea);else{if(t=rn,t!==null&&100<t.shellSuspendCounter)throw Error(a(482));t=i,t.status="pending",t.then(function(l){if(i.status==="pending"){var f=i;f.status="fulfilled",f.value=l}},function(l){if(i.status==="pending"){var f=i;f.status="rejected",f.reason=l}})}switch(i.status){case"fulfilled":return i.value;case"rejected":throw t=i.reason,ev(t),t}throw Fs=i,wo}}function Is(t){try{var i=t._init;return i(t._payload)}catch(r){throw r!==null&&typeof r=="object"&&typeof r.then=="function"?(Fs=r,wo):r}}var Fs=null;function $_(){if(Fs===null)throw Error(a(459));var t=Fs;return Fs=null,t}function ev(t){if(t===wo||t===Vc)throw Error(a(483))}var No=null,ru=0;function Xc(t){var i=ru;return ru+=1,No===null&&(No=[]),J_(No,t,i)}function zr(t,i){i=i.props.ref,t.ref=i!==void 0?i:null}function qc(t,i){throw i.$$typeof===N?Error(a(525)):(t=Object.prototype.toString.call(i),Error(a(31,t==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":t)))}function tv(t){function i(ee,Y){if(t){var ie=ee.deletions;ie===null?(ee.deletions=[Y],ee.flags|=16):ie.push(Y)}}function r(ee,Y){if(!t)return null;for(;Y!==null;)i(ee,Y),Y=Y.sibling;return null}function l(ee){for(var Y=new Map;ee!==null;)ee.key===null?Y.set(ee.index,ee):Y.set(ee.key,ee),ee=ee.sibling;return Y}function f(ee,Y){return ee=Ja(ee,Y),ee.index=0,ee.sibling=null,ee}function h(ee,Y,ie){return ee.index=ie,t?(ie=ee.alternate,ie!==null?(ie=ie.index,ie<Y?(ee.flags|=2,Y):ie):(ee.flags|=134217730,Y)):(ee.flags|=1048576,Y)}function y(ee){return t&&ee.alternate===null&&(ee.flags|=134217730),ee}function D(ee,Y,ie,be){return Y===null||Y.tag!==6?(Y=xh(ie,ee.mode,be),Y.return=ee,Y):(Y=f(Y,ie),Y.return=ee,Y)}function H(ee,Y,ie,be){var Qe=ie.type;return Qe===q?(ee=ce(ee,Y,ie.props.children,be,ie.key),zr(ee,ie),ee):Y!==null&&(Y.elementType===Qe||typeof Qe=="object"&&Qe!==null&&Qe.$$typeof===ue&&Is(Qe)===Y.type)?(Y=f(Y,ie.props),zr(Y,ie),Y.return=ee,Y):(Y=Oc(ie.type,ie.key,ie.props,null,ee.mode,be),zr(Y,ie),Y.return=ee,Y)}function te(ee,Y,ie,be){return Y===null||Y.tag!==4||Y.stateNode.containerInfo!==ie.containerInfo||Y.stateNode.implementation!==ie.implementation?(Y=Sh(ie,ee.mode,be),Y.return=ee,Y):(Y=f(Y,ie.children||[]),Y.return=ee,Y)}function ce(ee,Y,ie,be,Qe){return Y===null||Y.tag!==7?(Y=ws(ie,ee.mode,be,Qe),Y.return=ee,Y):(Y=f(Y,ie),Y.return=ee,Y)}function Te(ee,Y,ie){if(typeof Y=="string"&&Y!==""||typeof Y=="number"||typeof Y=="bigint")return Y=xh(""+Y,ee.mode,ie),Y.return=ee,Y;if(typeof Y=="object"&&Y!==null){switch(Y.$$typeof){case z:return ie=Oc(Y.type,Y.key,Y.props,null,ee.mode,ie),zr(ie,Y),ie.return=ee,ie;case B:return Y=Sh(Y,ee.mode,ie),Y.return=ee,Y;case ue:return Y=Is(Y),Te(ee,Y,ie)}if(Ze(Y)||Ae(Y))return Y=ws(Y,ee.mode,ie,null),Y.return=ee,Y;if(typeof Y.then=="function")return Te(ee,Xc(Y),ie);if(Y.$$typeof===$)return Te(ee,Hc(ee,Y),ie);qc(ee,Y)}return null}function K(ee,Y,ie,be){var Qe=Y!==null?Y.key:null;if(typeof ie=="string"&&ie!==""||typeof ie=="number"||typeof ie=="bigint")return Qe!==null?null:D(ee,Y,""+ie,be);if(typeof ie=="object"&&ie!==null){switch(ie.$$typeof){case z:return ie.key===Qe?H(ee,Y,ie,be):null;case B:return ie.key===Qe?te(ee,Y,ie,be):null;case ue:return ie=Is(ie),K(ee,Y,ie,be)}if(Ze(ie)||Ae(ie))return Qe!==null?null:ce(ee,Y,ie,be,null);if(typeof ie.then=="function")return K(ee,Y,Xc(ie),be);if(ie.$$typeof===$)return K(ee,Y,Hc(ee,ie),be);qc(ee,ie)}return null}function le(ee,Y,ie,be,Qe){if(typeof be=="string"&&be!==""||typeof be=="number"||typeof be=="bigint")return ee=ee.get(ie)||null,D(Y,ee,""+be,Qe);if(typeof be=="object"&&be!==null){switch(be.$$typeof){case z:return ee=ee.get(be.key===null?ie:be.key)||null,H(Y,ee,be,Qe);case B:return ee=ee.get(be.key===null?ie:be.key)||null,te(Y,ee,be,Qe);case ue:return be=Is(be),le(ee,Y,ie,be,Qe)}if(Ze(be)||Ae(be))return ee=ee.get(ie)||null,ce(Y,ee,be,Qe,null);if(typeof be.then=="function")return le(ee,Y,ie,Xc(be),Qe);if(be.$$typeof===$)return le(ee,Y,ie,Hc(Y,be),Qe);qc(Y,be)}return null}function Xe(ee,Y,ie,be){for(var Qe=null,Ot=null,at=Y,ft=Y=0,Nn=null;at!==null&&ft<ie.length;ft++){at.index>ft?(Nn=at,at=null):Nn=at.sibling;var Vt=K(ee,at,ie[ft],be);if(Vt===null){at===null&&(at=Nn);break}t&&at&&Vt.alternate===null&&i(ee,at),Y=h(Vt,Y,ft),Ot===null?Qe=Vt:Ot.sibling=Vt,Ot=Vt,at=Nn}if(ft===ie.length)return r(ee,at),Ct&&$a(ee,ft),Qe;if(at===null){for(;ft<ie.length;ft++)at=Te(ee,ie[ft],be),at!==null&&(Y=h(at,Y,ft),Ot===null?Qe=at:Ot.sibling=at,Ot=at);return Ct&&$a(ee,ft),Qe}for(at=l(at);ft<ie.length;ft++)Nn=le(at,ee,ft,ie[ft],be),Nn!==null&&(t&&(Vt=Nn.alternate,Vt!==null&&at.delete(Vt.key===null?ft:Vt.key)),Y=h(Nn,Y,ft),Ot===null?Qe=Nn:Ot.sibling=Nn,Ot=Nn);return t&&at.forEach(function(is){return i(ee,is)}),Ct&&$a(ee,ft),Qe}function tt(ee,Y,ie,be){if(ie==null)throw Error(a(151));for(var Qe=null,Ot=null,at=Y,ft=Y=0,Nn=null,Vt=ie.next();at!==null&&!Vt.done;ft++,Vt=ie.next()){at.index>ft?(Nn=at,at=null):Nn=at.sibling;var is=K(ee,at,Vt.value,be);if(is===null){at===null&&(at=Nn);break}t&&at&&is.alternate===null&&i(ee,at),Y=h(is,Y,ft),Ot===null?Qe=is:Ot.sibling=is,Ot=is,at=Nn}if(Vt.done)return r(ee,at),Ct&&$a(ee,ft),Qe;if(at===null){for(;!Vt.done;ft++,Vt=ie.next())Vt=Te(ee,Vt.value,be),Vt!==null&&(Y=h(Vt,Y,ft),Ot===null?Qe=Vt:Ot.sibling=Vt,Ot=Vt);return Ct&&$a(ee,ft),Qe}for(at=l(at);!Vt.done;ft++,Vt=ie.next())Vt=le(at,ee,ft,Vt.value,be),Vt!==null&&(t&&(Nn=Vt.alternate,Nn!==null&&at.delete(Nn.key===null?ft:Nn.key)),Y=h(Vt,Y,ft),Ot===null?Qe=Vt:Ot.sibling=Vt,Ot=Vt);return t&&at.forEach(function(SA){return i(ee,SA)}),Ct&&$a(ee,ft),Qe}function Mt(ee,Y,ie,be){if(typeof ie=="object"&&ie!==null&&ie.type===q&&ie.key===null&&ie.props.ref===void 0&&(ie=ie.props.children),typeof ie=="object"&&ie!==null){switch(ie.$$typeof){case z:e:{for(var Qe=ie.key;Y!==null;){if(Y.key===Qe){if(Qe=ie.type,Qe===q){if(Y.tag===7){r(ee,Y.sibling),be=f(Y,ie.props.children),zr(be,ie),be.return=ee,ee=be;break e}}else if(Y.elementType===Qe||typeof Qe=="object"&&Qe!==null&&Qe.$$typeof===ue&&Is(Qe)===Y.type){r(ee,Y.sibling),be=f(Y,ie.props),zr(be,ie),be.return=ee,ee=be;break e}r(ee,Y);break}else i(ee,Y);Y=Y.sibling}ie.type===q?(be=ws(ie.props.children,ee.mode,be,ie.key),zr(be,ie),be.return=ee,ee=be):(be=Oc(ie.type,ie.key,ie.props,null,ee.mode,be),zr(be,ie),be.return=ee,ee=be)}return y(ee);case B:e:{for(Qe=ie.key;Y!==null;){if(Y.key===Qe)if(Y.tag===4&&Y.stateNode.containerInfo===ie.containerInfo&&Y.stateNode.implementation===ie.implementation){r(ee,Y.sibling),be=f(Y,ie.children||[]),be.return=ee,ee=be;break e}else{r(ee,Y);break}else i(ee,Y);Y=Y.sibling}be=Sh(ie,ee.mode,be),be.return=ee,ee=be}return y(ee);case ue:return ie=Is(ie),Mt(ee,Y,ie,be)}if(Ze(ie))return Xe(ee,Y,ie,be);if(Ae(ie)){if(Qe=Ae(ie),typeof Qe!="function")throw Error(a(150));return ie=Qe.call(ie),tt(ee,Y,ie,be)}if(typeof ie.then=="function")return Mt(ee,Y,Xc(ie),be);if(ie.$$typeof===$)return Mt(ee,Y,Hc(ee,ie),be);qc(ee,ie)}return typeof ie=="string"&&ie!==""||typeof ie=="number"||typeof ie=="bigint"?(ie=""+ie,Y!==null&&Y.tag===6?(r(ee,Y.sibling),be=f(Y,ie),be.return=ee,ee=be):(r(ee,Y),be=xh(ie,ee.mode,be),be.return=ee,ee=be),y(ee)):r(ee,Y)}return function(ee,Y,ie,be){try{ru=0;var Qe=Mt(ee,Y,ie,be);return No=null,Qe}catch(at){if(at===wo||at===Vc)throw at;var Ot=di(29,at,null,ee.mode);return Ot.lanes=be,Ot.return=ee,Ot}}}var zs=tv(!0),nv=tv(!1),Br=!1;function Nh(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Dh(t,i){t=t.updateQueue,i.updateQueue===t&&(i.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Hr(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Gr(t,i,r){var l=t.updateQueue;if(l===null)return null;if(l=l.shared,(Wt&2)!==0){var f=l.pending;return f===null?i.next=i:(i.next=f.next,f.next=i),l.pending=i,i=Uc(t),B_(t,null,r),i}return Lc(t,l,i,r),Uc(t)}function su(t,i,r){if(i=i.updateQueue,i!==null&&(i=i.shared,(r&4194048)!==0)){var l=i.lanes;l&=t.pendingLanes,r|=l,i.lanes=r,Vl(t,r)}}function Lh(t,i){var r=t.updateQueue,l=t.alternate;if(l!==null&&(l=l.updateQueue,r===l)){var f=null,h=null;if(r=r.firstBaseUpdate,r!==null){do{var y={lane:r.lane,tag:r.tag,payload:r.payload,callback:null,next:null};h===null?f=h=y:h=h.next=y,r=r.next}while(r!==null);h===null?f=h=i:h=h.next=i}else f=h=i;r={baseState:l.baseState,firstBaseUpdate:f,lastBaseUpdate:h,shared:l.shared,callbacks:l.callbacks},t.updateQueue=r;return}t=r.lastBaseUpdate,t===null?r.firstBaseUpdate=i:t.next=i,r.lastBaseUpdate=i}var Uh=!1;function ou(){if(Uh){var t=Co;if(t!==null)throw t}}function lu(t,i,r,l){Uh=!1;var f=t.updateQueue;Br=!1;var h=f.firstBaseUpdate,y=f.lastBaseUpdate,D=f.shared.pending;if(D!==null){f.shared.pending=null;var H=D,te=H.next;H.next=null,y===null?h=te:y.next=te,y=H;var ce=t.alternate;ce!==null&&(ce=ce.updateQueue,D=ce.lastBaseUpdate,D!==y&&(D===null?ce.firstBaseUpdate=te:D.next=te,ce.lastBaseUpdate=H))}if(h!==null){var Te=f.baseState;y=0,ce=te=H=null,D=h;do{var K=D.lane&-536870913,le=K!==D.lane;if(le?(Ut&K)===K:(l&K)===K){K!==0&&K===Os&&(Uh=!0),ce!==null&&(ce=ce.next={lane:0,tag:D.tag,payload:D.payload,callback:null,next:null});e:{var Xe=t,tt=D;K=i;var Mt=r;switch(tt.tag){case 1:if(Xe=tt.payload,typeof Xe=="function"){Te=Xe.call(Mt,Te,K);break e}Te=Xe;break e;case 3:Xe.flags=Xe.flags&-65537|128;case 0:if(Xe=tt.payload,K=typeof Xe=="function"?Xe.call(Mt,Te,K):Xe,K==null)break e;Te=T({},Te,K);break e;case 2:Br=!0}}K=D.callback,K!==null&&(t.flags|=64,le&&(t.flags|=8192),le=f.callbacks,le===null?f.callbacks=[K]:le.push(K))}else le={lane:K,tag:D.tag,payload:D.payload,callback:D.callback,next:null},ce===null?(te=ce=le,H=Te):ce=ce.next=le,y|=K;if(D=D.next,D===null){if(D=f.shared.pending,D===null)break;le=D,D=le.next,le.next=null,f.lastBaseUpdate=le,f.shared.pending=null}}while(!0);ce===null&&(H=Te),f.baseState=H,f.firstBaseUpdate=te,f.lastBaseUpdate=ce,h===null&&(f.shared.lanes=0),jr|=y,t.lanes=y,t.memoizedState=Te}}function iv(t,i){if(typeof t!="function")throw Error(a(191,t));t.call(i)}function av(t,i){var r=t.callbacks;if(r!==null)for(t.callbacks=null,t=0;t<r.length;t++)iv(r[t],i)}var Vr=Pt(null),Wc=Pt(0);function rv(t,i){t=sr,rt(Wc,t),rt(Vr,i),sr=t|i.baseLanes}function Oh(){rt(Wc,sr),rt(Vr,Vr.current)}function Ph(){sr=Wc.current,wt(Vr),wt(Wc)}var Yn=Pt(null),ti=null;function kr(t){var i=t.alternate;rt(jn,jn.current&1),rt(Yn,t),ti===null&&(i===null||Vr.current!==null||i.memoizedState!==null)&&(ti=t)}function Ih(t){rt(jn,jn.current),rt(Yn,t),ti===null&&(ti=t)}function sv(t){t.tag===22?(rt(jn,jn.current),rt(Yn,t),ti===null&&(ti=t)):Xr()}function Xr(){rt(jn,jn.current),rt(Yn,Yn.current)}function Ni(t){wt(Yn),ti===t&&(ti=null),wt(jn)}var jn=Pt(0);function uu(t,i){rt(Yn,Yn.current),rt(jn,i)}function Fh(t){wt(jn),wt(Yn),ti===t&&(ti=null)}function Yc(t){for(var i=t;i!==null;){if(i.tag===13){var r=i.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||rm(r)||sm(r)))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!=="independent"){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var nr=0,yt=null,nn=null,Cn=null,jc=!1,Do=!1,Bs=!1,Zc=0,cu=0,Lo=null,Gb=0;function Mn(){throw Error(a(321))}function zh(t,i){if(i===null)return!1;for(var r=0;r<i.length&&r<t.length;r++)if(!wi(t[r],i[r]))return!1;return!0}function Bh(t,i,r,l,f,h){return nr=h,yt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Re.H=t===null||t.memoizedState===null?kv:Xv,Bs=!1,h=r(l,f),Bs=!1,Do&&(h=lv(i,r,l,f)),ov(t),h}function ov(t){Re.H=nf;var i=nn!==null&&nn.next!==null;if(nr=0,Cn=nn=yt=null,jc=!1,cu=0,Lo=null,i)throw Error(a(300));t===null||wn||(t=t.dependencies,t!==null&&Bc(t)&&(wn=!0))}function lv(t,i,r,l){yt=t;var f=0;do{if(Do&&(Lo=null),cu=0,Do=!1,25<=f)throw Error(a(301));if(f+=1,Cn=nn=null,t.updateQueue!=null){var h=t.updateQueue;h.lastEffect=null,h.events=null,h.stores=null,h.memoCache!=null&&(h.memoCache.index=0)}Re.H=Zb,h=i(r,l)}while(Do);return h}function Vb(){var t=Re.H,i=t.useState()[0];return i=typeof i.then=="function"?fu(i):i,t=t.useState()[0],(nn!==null?nn.memoizedState:null)!==t&&(yt.flags|=1024),i}function Hh(){var t=Zc!==0;return Zc=0,t}function Gh(t,i,r){i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~r}function Vh(t){if(jc){for(t=t.memoizedState;t!==null;){var i=t.queue;i!==null&&(i.pending=null),t=t.next}jc=!1}nr=0,Cn=nn=yt=null,Do=!1,cu=Zc=0,Lo=null}function oi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Cn===null?yt.memoizedState=Cn=t:Cn=Cn.next=t,Cn}function Tn(){if(nn===null){var t=yt.alternate;t=t!==null?t.memoizedState:null}else t=nn.next;var i=Cn===null?yt.memoizedState:Cn.next;if(i!==null)Cn=i,nn=t;else{if(t===null)throw yt.alternate===null?Error(a(467)):Error(a(310));nn=t,t={memoizedState:nn.memoizedState,baseState:nn.baseState,baseQueue:nn.baseQueue,queue:nn.queue,next:null},Cn===null?yt.memoizedState=Cn=t:Cn=Cn.next=t}return Cn}function Kc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function fu(t){var i=cu;return cu+=1,Lo===null&&(Lo=[]),t=J_(Lo,t,i),i=yt,(Cn===null?i.memoizedState:Cn.next)===null&&(i=i.alternate,Re.H=i===null||i.memoizedState===null?kv:Xv),t}function Qc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return fu(t);if(t.$$typeof===J)return;if(t.$$typeof===$)return Wn(t)}throw Error(a(438,String(t)))}function kh(t){var i=null,r=yt.updateQueue;if(r!==null&&(i=r.memoCache),i==null){var l=yt.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(i={data:l.data.map(function(f){return f.slice()}),index:0})))}if(i==null&&(i={data:[],index:0}),r===null&&(r=Kc(),yt.updateQueue=r),r.memoCache=i,r=i.data[i.index],r===void 0)for(r=i.data[i.index]=Array(t),l=0;l<t;l++)r[l]=et;return i.index++,r}function ir(t,i){return typeof i=="function"?i(t):i}function Jc(t){var i=Tn();return Xh(i,nn,t)}function Xh(t,i,r){var l=t.queue;if(l===null)throw Error(a(311));l.lastRenderedReducer=r;var f=t.baseQueue,h=l.pending;if(h!==null){if(f!==null){var y=f.next;f.next=h.next,h.next=y}i.baseQueue=f=h,l.pending=null}if(h=t.baseState,f===null)t.memoizedState=h;else{i=f.next;var D=y=null,H=null,te=i,ce=!1;do{var Te=te.lane&-536870913;if(Te!==te.lane?(Ut&Te)===Te:(nr&Te)===Te){var K=te.revertLane;if(K===0)H!==null&&(H=H.next={lane:0,revertLane:0,gesture:null,action:te.action,hasEagerState:te.hasEagerState,eagerState:te.eagerState,next:null}),Te===Os&&(ce=!0);else if((nr&K)===K){te=te.next,K===Os&&(ce=!0);continue}else Te={lane:0,revertLane:te.revertLane,gesture:null,action:te.action,hasEagerState:te.hasEagerState,eagerState:te.eagerState,next:null},H===null?(D=H=Te,y=h):H=H.next=Te,yt.lanes|=K,jr|=K;Te=te.action,Bs&&r(h,Te),h=te.hasEagerState?te.eagerState:r(h,Te)}else K={lane:Te,revertLane:te.revertLane,gesture:te.gesture,action:te.action,hasEagerState:te.hasEagerState,eagerState:te.eagerState,next:null},H===null?(D=H=K,y=h):H=H.next=K,yt.lanes|=Te,jr|=Te;te=te.next}while(te!==null&&te!==i);if(H===null?y=h:H.next=D,!wi(h,t.memoizedState)&&(wn=!0,ce&&(r=Co,r!==null)))throw r;t.memoizedState=h,t.baseState=y,t.baseQueue=H,l.lastRenderedState=h}return f===null&&(l.lanes=0),[t.memoizedState,l.dispatch]}function qh(t){var i=Tn(),r=i.queue;if(r===null)throw Error(a(311));r.lastRenderedReducer=t;var l=r.dispatch,f=r.pending,h=i.memoizedState;if(f!==null){r.pending=null;var y=f=f.next;do h=t(h,y.action),y=y.next;while(y!==f);wi(h,i.memoizedState)||(wn=!0),i.memoizedState=h,i.baseQueue===null&&(i.baseState=h),r.lastRenderedState=h}return[h,l]}function uv(t,i,r){var l=yt,f=Tn(),h=Ct;if(h){if(r===void 0)throw Error(a(407));r=r()}else r=i();var y=!wi((nn||f).memoizedState,r);if(y&&(f.memoizedState=r,wn=!0),f=f.queue,jh(dv.bind(null,l,f,t),[t]),t=f.getSnapshot!==i||y||Cn!==null&&(Cn.memoizedState.tag&1)!==0,Uo(t?9:8,{destroy:void 0},fv.bind(null,l,f,r,i),null),t){if(l.flags|=2048,rn===null)throw Error(a(349));h||(nr&127)!==0||cv(l,i,r)}return r}function cv(t,i,r){t.flags|=16384,t={getSnapshot:i,value:r},i=yt.updateQueue,i===null?(i=Kc(),yt.updateQueue=i,i.stores=[t]):(r=i.stores,r===null?i.stores=[t]:r.push(t))}function fv(t,i,r,l){i.value=r,i.getSnapshot=l,hv(i)&&pv(t)}function dv(t,i,r){return r(function(){hv(i)&&pv(t)})}function hv(t){var i=t.getSnapshot;t=t.value;try{var r=i();return!wi(t,r)}catch{return!0}}function pv(t){var i=Cs(t,2);i!==null&&gi(i,t,2)}function Wh(t){var i=oi();if(typeof t=="function"){var r=t;if(t=r(),Bs){we(!0);try{r()}finally{we(!1)}}}return i.memoizedState=i.baseState=t,i.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ir,lastRenderedState:t},i}function mv(t,i,r,l){return t.baseState=r,Xh(t,nn,typeof l=="function"?l:ir)}function kb(t,i,r,l,f){if(tf(t))throw Error(a(485));if(t=i.action,t!==null){var h={payload:f,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(y){h.listeners.push(y)}};Re.T!==null?r(!0):h.isTransition=!1,l(h),r=i.pending,r===null?(h.next=i.pending=h,gv(i,h)):(h.next=r.next,i.pending=r.next=h)}}function gv(t,i){var r=i.action,l=i.payload,f=t.state;if(i.isTransition){var h=Re.T,y={};y.types=h!==null?h.types:null,Re.T=y;try{var D=r(f,l),H=Re.S;H!==null&&H(y,D),_v(t,i,D)}catch(te){Yh(t,i,te)}finally{h!==null&&y.types!==null&&(h.types=y.types),Re.T=h}}else try{h=r(f,l),_v(t,i,h)}catch(te){Yh(t,i,te)}}function _v(t,i,r){r!==null&&typeof r=="object"&&typeof r.then=="function"?r.then(function(l){vv(t,i,l)},function(l){return Yh(t,i,l)}):vv(t,i,r)}function vv(t,i,r){i.status="fulfilled",i.value=r,xv(i),t.state=r,i=t.pending,i!==null&&(r=i.next,r===i?t.pending=null:(r=r.next,i.next=r,gv(t,r)))}function Yh(t,i,r){var l=t.pending;if(t.pending=null,l!==null){l=l.next;do i.status="rejected",i.reason=r,xv(i),i=i.next;while(i!==l)}t.action=null}function xv(t){t=t.listeners;for(var i=0;i<t.length;i++)(0,t[i])()}function Sv(t,i){return i}function yv(t,i){if(Ct){var r=rn.formState;if(r!==null){e:{var l=yt;if(Ct){if(ln){t:{for(var f=ln,h=ea;f.nodeType!==8;){if(!h){f=null;break t}if(f=na(f.nextSibling),f===null){f=null;break t}}h=f.data,f=h==="F!"||h==="F"?f:null}if(f){ln=na(f.nextSibling),l=f.data==="F!";break e}}Ir(l)}l=!1}l&&(i=r[0])}}return r=oi(),r.memoizedState=r.baseState=i,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Sv,lastRenderedState:i},r.queue=l,r=Hv.bind(null,yt,l),l.dispatch=r,l=Wh(!1),h=$h.bind(null,yt,!1,l.queue),l=oi(),f={state:i,dispatch:null,action:t,pending:null},l.queue=f,r=kb.bind(null,yt,f,h,r),f.dispatch=r,l.memoizedState=t,[i,r,!1]}function Mv(t){var i=Tn();return Ev(i,nn,t)}function Ev(t,i,r){if(i=Xh(t,i,Sv)[0],t=Jc(ir)[0],typeof i=="object"&&i!==null&&typeof i.then=="function")try{var l=fu(i)}catch(y){throw y===wo?Vc:y}else l=i;i=Tn();var f=i.queue,h=f.dispatch;return r!==i.memoizedState&&(yt.flags|=2048,Uo(9,{destroy:void 0},Xb.bind(null,f,r),null)),[l,h,t]}function Xb(t,i){t.action=i}function bv(t){var i=Tn(),r=nn;if(r!==null)return Ev(i,r,t);Tn(),i=i.memoizedState,r=Tn();var l=r.queue.dispatch;return r.memoizedState=t,[i,l,!1]}function Uo(t,i,r,l){return t={tag:t,create:r,deps:l,inst:i,next:null},i=yt.updateQueue,i===null&&(i=Kc(),yt.updateQueue=i),r=i.lastEffect,r===null?i.lastEffect=t.next=t:(l=r.next,r.next=t,t.next=l,i.lastEffect=t),t}function Tv(){return Tn().memoizedState}function $c(t,i,r,l){var f=oi();yt.flags|=t,f.memoizedState=Uo(1|i,{destroy:void 0},r,l===void 0?null:l)}function ef(t,i,r,l){var f=Tn();l=l===void 0?null:l;var h=f.memoizedState.inst;nn!==null&&l!==null&&zh(l,nn.memoizedState.deps)?f.memoizedState=Uo(i,h,r,l):(yt.flags|=t,f.memoizedState=Uo(1|i,h,r,l))}function Av(t,i){$c(8390656,8,t,i)}function jh(t,i){ef(2048,8,t,i)}function qb(t){yt.flags|=4;var i=yt.updateQueue;if(i===null)i=Kc(),yt.updateQueue=i,i.events=[t];else{var r=i.events;r===null?i.events=[t]:r.push(t)}}function Rv(t){var i=Tn().memoizedState;return qb({ref:i,nextImpl:t}),function(){if((Wt&2)!==0)throw Error(a(440));return i.impl.apply(void 0,arguments)}}function Cv(t,i){return ef(4,2,t,i)}function wv(t,i){return ef(4,4,t,i)}function Nv(t,i){if(typeof i=="function"){t=t();var r=i(t);return function(){typeof r=="function"?r():i(null)}}if(i!=null)return t=t(),i.current=t,function(){i.current=null}}function Dv(t,i,r){r=r!=null?r.concat([t]):null,ef(4,4,Nv.bind(null,i,t),r)}function Zh(){}function Lv(t,i){var r=Tn();i=i===void 0?null:i;var l=r.memoizedState;return i!==null&&zh(i,l[1])?l[0]:(r.memoizedState=[t,i],t)}function Uv(t,i){var r=Tn();i=i===void 0?null:i;var l=r.memoizedState;if(i!==null&&zh(i,l[1]))return l[0];if(l=t(),Bs){we(!0);try{t()}finally{we(!1)}}return r.memoizedState=[l,i],l}function Kh(t,i,r){return r===void 0||(nr&1073741824)!==0&&(Ut&261930)===0?t.memoizedState=i:(t.memoizedState=r,t=kx(),yt.lanes|=t,jr|=t,r)}function Ov(t,i,r,l){return wi(r,i)?r:Vr.current!==null?(t=Kh(t,r,l),wi(t,i)||(wn=!0),t):(nr&106)===0||(nr&1073741824)!==0&&(Ut&261930)===0?(wn=!0,t.memoizedState=r):(t=kx(),yt.lanes|=t,jr|=t,i)}function Pv(t,i,r,l,f){var h=Ve.p;Ve.p=h!==0&&8>h?h:8;var y=Re.T,D={};D.types=y!==null?y.types:null,Re.T=D,$h(t,!1,i,r);try{var H=f(),te=Re.S;if(te!==null&&te(D,H),H!==null&&typeof H=="object"&&typeof H.then=="function"){var ce=Hb(H,l);du(t,i,ce,Oi(t))}else du(t,i,l,Oi(t))}catch(Te){du(t,i,{then:function(){},status:"rejected",reason:Te},Oi())}finally{Ve.p=h,y!==null&&D.types!==null&&(y.types=D.types),Re.T=y}}function Wb(){}function Qh(t,i,r,l){if(t.tag!==5)throw Error(a(476));var f=Iv(t).queue;Pv(t,f,i,gt,r===null?Wb:function(){return Fv(t),r(l)})}function Iv(t){var i=t.memoizedState;if(i!==null)return i;i={memoizedState:gt,baseState:gt,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ir,lastRenderedState:gt},next:null};var r={};return i.next={memoizedState:r,baseState:r,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ir,lastRenderedState:r},next:null},t.memoizedState=i,t=t.alternate,t!==null&&(t.memoizedState=i),i}function Fv(t){var i=Iv(t);i.next===null&&(i=t.alternate.memoizedState),du(t,i.next.queue,{},Oi())}function Jh(){return Wn(Jo)}function zv(){return Tn().memoizedState}function Bv(){return Tn().memoizedState}function Yb(t){for(var i=t.return;i!==null;){switch(i.tag){case 24:case 3:var r=Oi();t=Hr(r);var l=Gr(i,t,r);l!==null&&(gi(l,i,r),su(l,i,r)),i={cache:Ah()},t.payload=i;return}i=i.return}}function jb(t,i,r){var l=Oi();r={lane:l,revertLane:0,gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},tf(t)?Gv(i,r):(r=_h(t,i,r,l),r!==null&&(gi(r,t,l),Vv(r,i,l)))}function Hv(t,i,r){var l=Oi();du(t,i,r,l)}function du(t,i,r,l){var f={lane:l,revertLane:0,gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null};if(tf(t))Gv(i,f);else{var h=t.alternate;if(t.lanes===0&&(h===null||h.lanes===0)&&(h=i.lastRenderedReducer,h!==null))try{var y=i.lastRenderedState,D=h(y,r);if(f.hasEagerState=!0,f.eagerState=D,wi(D,y))return Lc(t,i,f,0),rn===null&&Dc(),!1}catch{}if(r=_h(t,i,f,l),r!==null)return gi(r,t,l),Vv(r,i,l),!0}return!1}function $h(t,i,r,l){if(l={lane:2,revertLane:kp(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},tf(t)){if(i)throw Error(a(479))}else i=_h(t,r,l,2),i!==null&&gi(i,t,2)}function tf(t){var i=t.alternate;return t===yt||i!==null&&i===yt}function Gv(t,i){Do=jc=!0;var r=t.pending;r===null?i.next=i:(i.next=r.next,r.next=i),t.pending=i}function Vv(t,i,r){if((r&4194048)!==0){var l=i.lanes;l&=t.pendingLanes,r|=l,i.lanes=r,Vl(t,r)}}var nf={readContext:Wn,use:Qc,useCallback:Mn,useContext:Mn,useEffect:Mn,useImperativeHandle:Mn,useLayoutEffect:Mn,useInsertionEffect:Mn,useMemo:Mn,useReducer:Mn,useRef:Mn,useState:Mn,useDebugValue:Mn,useDeferredValue:Mn,useTransition:Mn,useSyncExternalStore:Mn,useId:Mn,useHostTransitionStatus:Mn,useFormState:Mn,useActionState:Mn,useOptimistic:Mn,useMemoCache:Mn,useCacheRefresh:Mn,useEffectEvent:Mn},kv={readContext:Wn,use:Qc,useCallback:function(t,i){return oi().memoizedState=[t,i===void 0?null:i],t},useContext:Wn,useEffect:Av,useImperativeHandle:function(t,i,r){r=r!=null?r.concat([t]):null,$c(4194308,4,Nv.bind(null,i,t),r)},useLayoutEffect:function(t,i){return $c(4194308,4,t,i)},useInsertionEffect:function(t,i){$c(4,2,t,i)},useMemo:function(t,i){var r=oi();i=i===void 0?null:i;var l=t();if(Bs){we(!0);try{t()}finally{we(!1)}}return r.memoizedState=[l,i],l},useReducer:function(t,i,r){var l=oi();if(r!==void 0){var f=r(i);if(Bs){we(!0);try{r(i)}finally{we(!1)}}}else f=i;return l.memoizedState=l.baseState=f,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:f},l.queue=t,t=t.dispatch=jb.bind(null,yt,t),[l.memoizedState,t]},useRef:function(t){var i=oi();return t={current:t},i.memoizedState=t},useState:function(t){t=Wh(t);var i=t.queue,r=Hv.bind(null,yt,i);return i.dispatch=r,[t.memoizedState,r]},useDebugValue:Zh,useDeferredValue:function(t,i){var r=oi();return Kh(r,t,i)},useTransition:function(){var t=Wh(!1);return t=Pv.bind(null,yt,t.queue,!0,!1),oi().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,i,r){var l=yt,f=oi();if(Ct){if(r===void 0)throw Error(a(407));r=r()}else{if(r=i(),rn===null)throw Error(a(349));(Ut&127)!==0||cv(l,i,r)}f.memoizedState=r;var h={value:r,getSnapshot:i};return f.queue=h,Av(dv.bind(null,l,h,t),[t]),l.flags|=2048,Uo(9,{destroy:void 0},fv.bind(null,l,h,r,i),null),r},useId:function(){var t=oi(),i=rn.identifierPrefix;if(Ct){var r=Ta,l=ba;r=(l&~(1<<32-Ke(l)-1)).toString(32)+r,i="_"+i+"R_"+r,r=Zc++,0<r&&(i+="H"+r.toString(32)),i+="_"}else r=Gb++,i="_"+i+"r_"+r.toString(32)+"_";return t.memoizedState=i},useHostTransitionStatus:Jh,useFormState:yv,useActionState:yv,useOptimistic:function(t){var i=oi();i.memoizedState=i.baseState=t;var r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return i.queue=r,i=$h.bind(null,yt,!0,r),r.dispatch=i,[t,i]},useMemoCache:kh,useCacheRefresh:function(){return oi().memoizedState=Yb.bind(null,yt)},useEffectEvent:function(t){var i=oi(),r={impl:t};return i.memoizedState=r,function(){if((Wt&2)!==0)throw Error(a(440));return r.impl.apply(void 0,arguments)}}},Xv={readContext:Wn,use:Qc,useCallback:Lv,useContext:Wn,useEffect:jh,useImperativeHandle:Dv,useInsertionEffect:Cv,useLayoutEffect:wv,useMemo:Uv,useReducer:Jc,useRef:Tv,useState:function(){return Jc(ir)},useDebugValue:Zh,useDeferredValue:function(t,i){var r=Tn();return Ov(r,nn.memoizedState,t,i)},useTransition:function(){var t=Jc(ir)[0],i=Tn().memoizedState;return[typeof t=="boolean"?t:fu(t),i]},useSyncExternalStore:uv,useId:zv,useHostTransitionStatus:Jh,useFormState:Mv,useActionState:Mv,useOptimistic:function(t,i){var r=Tn();return mv(r,nn,t,i)},useMemoCache:kh,useCacheRefresh:Bv,useEffectEvent:Rv},Zb={readContext:Wn,use:Qc,useCallback:Lv,useContext:Wn,useEffect:jh,useImperativeHandle:Dv,useInsertionEffect:Cv,useLayoutEffect:wv,useMemo:Uv,useReducer:qh,useRef:Tv,useState:function(){return qh(ir)},useDebugValue:Zh,useDeferredValue:function(t,i){var r=Tn();return nn===null?Kh(r,t,i):Ov(r,nn.memoizedState,t,i)},useTransition:function(){var t=qh(ir)[0],i=Tn().memoizedState;return[typeof t=="boolean"?t:fu(t),i]},useSyncExternalStore:uv,useId:zv,useHostTransitionStatus:Jh,useFormState:bv,useActionState:bv,useOptimistic:function(t,i){var r=Tn();return nn!==null?mv(r,nn,t,i):(r.baseState=t,[t,r.queue.dispatch])},useMemoCache:kh,useCacheRefresh:Bv,useEffectEvent:Rv};function ep(t,i,r,l){i=t.memoizedState,r=r(l,i),r=r==null?i:T({},i,r),t.memoizedState=r,t.lanes===0&&(t.updateQueue.baseState=r)}var tp={enqueueSetState:function(t,i,r){t=t._reactInternals;var l=Oi(),f=Hr(l);f.payload=i,r!=null&&(f.callback=r),i=Gr(t,f,l),i!==null&&(gi(i,t,l),su(i,t,l))},enqueueReplaceState:function(t,i,r){t=t._reactInternals;var l=Oi(),f=Hr(l);f.tag=1,f.payload=i,r!=null&&(f.callback=r),i=Gr(t,f,l),i!==null&&(gi(i,t,l),su(i,t,l))},enqueueForceUpdate:function(t,i){t=t._reactInternals;var r=Oi(),l=Hr(r);l.tag=2,i!=null&&(l.callback=i),i=Gr(t,l,r),i!==null&&(gi(i,t,r),su(i,t,r))}};function qv(t,i,r,l,f,h,y){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(l,h,y):i.prototype&&i.prototype.isPureReactComponent?!Jl(r,l)||!Jl(f,h):!0}function Wv(t,i,r,l){t=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(r,l),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(r,l),i.state!==t&&tp.enqueueReplaceState(i,i.state,null)}function Hs(t,i){var r=i;if("ref"in i){r={};for(var l in i)l!=="ref"&&(r[l]=i[l])}if(t=t.defaultProps){r===i&&(r=T({},r));for(var f in t)r[f]===void 0&&(r[f]=t[f])}return r}function Yv(t){Nc(t)}function jv(t){console.error(t)}function Zv(t){Nc(t)}function af(t,i){try{var r=t.onUncaughtError;r(i.value,{componentStack:i.stack})}catch(l){setTimeout(function(){throw l})}}function Kv(t,i,r){try{var l=t.onCaughtError;l(r.value,{componentStack:r.stack,errorBoundary:i.tag===1?i.stateNode:null})}catch(f){setTimeout(function(){throw f})}}function np(t,i,r){return r=Hr(r),r.tag=3,r.payload={element:null},r.callback=function(){af(t,i)},r}function Qv(t){return t=Hr(t),t.tag=3,t}function Jv(t,i,r,l){var f=r.type.getDerivedStateFromError;if(typeof f=="function"){var h=l.value;t.payload=function(){return f(h)},t.callback=function(){Kv(i,r,l)}}var y=r.stateNode;y!==null&&typeof y.componentDidCatch=="function"&&(t.callback=function(){Kv(i,r,l),typeof f!="function"&&(Zr===null?Zr=new Set([this]):Zr.add(this));var D=l.stack;this.componentDidCatch(l.value,{componentStack:D!==null?D:""})})}function Kb(t,i,r,l,f){if(r.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(i=r.alternate,i!==null&&Ls(i,r,f,!0),r=Yn.current,r!==null){switch(r.tag){case 31:case 13:case 19:return ti===null?Tf():r.alternate===null&&En===0&&(En=3),r.flags&=-257,r.flags|=65536,r.lanes=f,l===kc?r.flags|=16384:(i=r.updateQueue,i===null?r.updateQueue=new Set([l]):i.add(l),Hp(t,l,f)),!1;case 22:return r.flags|=65536,l===kc?r.flags|=16384:(i=r.updateQueue,i===null?(i={transitions:null,markerInstances:null,retryQueue:new Set([l])},r.updateQueue=i):(r=i.retryQueue,r===null?i.retryQueue=new Set([l]):r.add(l)),Hp(t,l,f)),!1}throw Error(a(435,r.tag))}return Hp(t,l,f),Tf(),!1}if(Ct)return i=Yn.current,i!==null?((i.flags&65536)===0&&(i.flags|=256),i.flags|=65536,i.lanes=f,l!==Mh&&(t=Error(a(422),{cause:l}),tu(Qi(t,r)))):(l!==Mh&&(i=Error(a(423),{cause:l}),tu(Qi(i,r))),t=t.current.alternate,t.flags|=65536,f&=-f,t.lanes|=f,l=Qi(l,r),f=np(t.stateNode,l,f),Lh(t,f),En!==4&&(En=2)),!1;var h=Error(a(520),{cause:l});if(h=Qi(h,r),Su===null?Su=[h]:Su.push(h),En!==4&&(En=2),i===null)return!0;l=Qi(l,r),r=i;do{switch(r.tag){case 3:return r.flags|=65536,t=f&-f,r.lanes|=t,t=np(r.stateNode,l,t),Lh(r,t),!1;case 1:if(i=r.type,h=r.stateNode,(r.flags&128)===0&&(typeof i.getDerivedStateFromError=="function"||h!==null&&typeof h.componentDidCatch=="function"&&(Zr===null||!Zr.has(h))))return r.flags|=65536,f&=-f,r.lanes|=f,f=Qv(f),Jv(f,t,r,l),Lh(r,f),!1;break;case 22:if(r.memoizedState!==null)return r.flags|=65536,!1}r=r.return}while(r!==null);return!1}var ip=Error(a(461)),wn=!1;function Pn(t,i,r,l){i.child=t===null?nv(i,null,r,l):zs(i,t.child,r,l)}function $v(t,i,r,l,f){r=r.render;var h=i.ref;if("ref"in l){var y={};for(var D in l)D!=="ref"&&(y[D]=l[D])}else y=l;return Us(i),l=Bh(t,i,r,y,h,f),D=Hh(),t!==null&&!wn?(Gh(t,i,f),ar(t,i,f)):(Ct&&D&&Ic(i),i.flags|=1,Pn(t,i,l,f),i.child)}function ex(t,i,r,l,f){if(t===null){var h=r.type;return typeof h=="function"&&!vh(h)&&h.defaultProps===void 0&&r.compare===null?(i.tag=15,i.type=h,tx(t,i,h,l,f)):(t=Oc(r.type,null,l,i,i.mode,f),t.ref=i.ref,t.return=i,i.child=t)}if(h=t.child,!fp(t,f)){var y=h.memoizedProps;if(r=r.compare,r=r!==null?r:Jl,r(y,l)&&t.ref===i.ref)return ar(t,i,f)}return i.flags|=1,t=Ja(h,l),t.ref=i.ref,t.return=i,i.child=t}function tx(t,i,r,l,f){if(t!==null){var h=t.memoizedProps;if(Jl(h,l)&&t.ref===i.ref)if(wn=!1,i.pendingProps=l=h,fp(t,f))(t.flags&131072)!==0&&(wn=!0);else return i.lanes=t.lanes,ar(t,i,f)}return ap(t,i,r,l,f)}function nx(t,i,r,l){var f=l.children,h=t!==null?t.memoizedState:null;if(t===null&&i.stateNode===null&&(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((i.flags&128)!==0){if(h=h!==null?h.baseLanes|r:r,t!==null){for(l=i.child=t.child,f=0;l!==null;)f=f|l.lanes|l.childLanes,l=l.sibling;l=f&~h}else l=0,i.child=null;return ix(t,i,h,r,l)}if((r&536870912)!==0)i.memoizedState={baseLanes:0,cachePool:null},t!==null&&Gc(i,h!==null?h.cachePool:null),h!==null?rv(i,h):Oh(),sv(i);else return l=i.lanes=536870912,ix(t,i,h!==null?h.baseLanes|r:r,r,l)}else h!==null?(Gc(i,h.cachePool),rv(i,h),Xr(),i.memoizedState=null):(t!==null&&Gc(i,null),Oh(),Xr());return Pn(t,i,f,r),i.child}function hu(t,i){return t!==null&&t.tag===22||i.stateNode!==null||(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.sibling}function ix(t,i,r,l,f){var h=Ch();return h=h===null?null:{parent:Rn._currentValue,pool:h},i.memoizedState={baseLanes:r,cachePool:h},t!==null&&Gc(i,null),Oh(),sv(i),t!==null&&Ls(t,i,l,!0),i.childLanes=f,null}function rf(t,i){return i=sf({mode:i.mode,children:i.children},t.mode),i.ref=t.ref,t.child=i,i.return=t,i}function ax(t,i,r){return zs(i,t.child,null,r),t=rf(i,i.pendingProps),t.flags|=2,Ni(i),i.memoizedState=null,t}function Qb(t,i,r){var l=i.pendingProps,f=(i.flags&128)!==0;if(i.flags&=-129,t===null){if(Ct){if(l.mode==="hidden")return t=rf(i,l),i.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},hu(null,t);if(Ih(i),(t=ln)?(t=NS(t,ea),t=t!==null&&t.data==="&"?t:null,t!==null&&(i.memoizedState={dehydrated:t,treeContext:Or!==null?{id:ba,overflow:Ta}:null,retryLane:536870912,hydrationErrors:null},r=G_(t),r.return=i,i.child=r,Hn=i,ln=null)):t=null,t===null)throw Ir(i);return i.lanes=536870912,null}return rf(i,l)}var h=t.memoizedState;if(h!==null){var y=h.dehydrated;if(Ih(i),f)if(i.flags&256)i.flags&=-257,i=ax(t,i,r);else if(i.memoizedState!==null)i.child=t.child,i.flags|=128,i=null;else throw Error(a(558));else if(wn||Ls(t,i,r,!1),f=(r&t.childLanes)!==0,wn||f){if(Vr.current===null){if(l=rn,l!==null&&(y=Dr(l,r),y!==0&&y!==h.retryLane))throw h.retryLane=y,Cs(t,y),gi(l,t,y),ip;Tf()}i=ax(t,i,r)}else t=h.treeContext,ln=na(y.nextSibling),Hn=i,Ct=!0,Pr=null,ea=!1,t!==null&&X_(i,t),i=rf(i,l),i.flags|=134221824;return i}return t=Ja(t.child,{mode:l.mode,children:l.children}),t.ref=i.ref,i.child=t,t.return=i,t}function Oo(t,i){var r=i.ref;if(r===null)t!==null&&t.ref!==null&&(i.flags|=4194816);else{if(typeof r!="function"&&typeof r!="object")throw Error(a(284));(t===null||t.ref!==r)&&(i.flags|=4194816)}}function ap(t,i,r,l,f){return Us(i),r=Bh(t,i,r,l,void 0,f),l=Hh(),t!==null&&!wn?(Gh(t,i,f),ar(t,i,f)):(Ct&&l&&Ic(i),i.flags|=1,Pn(t,i,r,f),i.child)}function rx(t,i,r,l,f,h){return Us(i),i.updateQueue=null,r=lv(i,l,r,f),ov(t),l=Hh(),t!==null&&!wn?(Gh(t,i,h),ar(t,i,h)):(Ct&&l&&Ic(i),i.flags|=1,Pn(t,i,r,h),i.child)}function sx(t,i,r,l,f){if(Us(i),i.stateNode===null){var h=bo,y=r.contextType;typeof y=="object"&&y!==null&&(h=Wn(y)),h=new r(l,h),i.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,h.updater=tp,i.stateNode=h,h._reactInternals=i,h=i.stateNode,h.props=l,h.state=i.memoizedState,h.refs={},Nh(i),y=r.contextType,h.context=typeof y=="object"&&y!==null?Wn(y):bo,h.state=i.memoizedState,y=r.getDerivedStateFromProps,typeof y=="function"&&(ep(i,r,y,l),h.state=i.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(y=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),y!==h.state&&tp.enqueueReplaceState(h,h.state,null),lu(i,l,h,f),ou(),h.state=i.memoizedState),typeof h.componentDidMount=="function"&&(i.flags|=4194308),l=!0}else if(t===null){h=i.stateNode;var D=i.memoizedProps,H=Hs(r,D);h.props=H;var te=h.context,ce=r.contextType;y=bo,typeof ce=="object"&&ce!==null&&(y=Wn(ce));var Te=r.getDerivedStateFromProps;ce=typeof Te=="function"||typeof h.getSnapshotBeforeUpdate=="function",D=i.pendingProps!==D,ce||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(D||te!==y)&&Wv(i,h,l,y),Br=!1;var K=i.memoizedState;h.state=K,lu(i,l,h,f),ou(),te=i.memoizedState,D||K!==te||Br?(typeof Te=="function"&&(ep(i,r,Te,l),te=i.memoizedState),(H=Br||qv(i,r,H,l,K,te,y))?(ce||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount()),typeof h.componentDidMount=="function"&&(i.flags|=4194308)):(typeof h.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=l,i.memoizedState=te),h.props=l,h.state=te,h.context=y,l=H):(typeof h.componentDidMount=="function"&&(i.flags|=4194308),l=!1)}else{h=i.stateNode,Dh(t,i),y=i.memoizedProps,ce=Hs(r,y),h.props=ce,Te=i.pendingProps,K=h.context,te=r.contextType,H=bo,typeof te=="object"&&te!==null&&(H=Wn(te)),D=r.getDerivedStateFromProps,(te=typeof D=="function"||typeof h.getSnapshotBeforeUpdate=="function")||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(y!==Te||K!==H)&&Wv(i,h,l,H),Br=!1,K=i.memoizedState,h.state=K,lu(i,l,h,f),ou();var le=i.memoizedState;y!==Te||K!==le||Br||t!==null&&t.dependencies!==null&&Bc(t.dependencies)?(typeof D=="function"&&(ep(i,r,D,l),le=i.memoizedState),(ce=Br||qv(i,r,ce,l,K,le,H)||t!==null&&t.dependencies!==null&&Bc(t.dependencies))?(te||typeof h.UNSAFE_componentWillUpdate!="function"&&typeof h.componentWillUpdate!="function"||(typeof h.componentWillUpdate=="function"&&h.componentWillUpdate(l,le,H),typeof h.UNSAFE_componentWillUpdate=="function"&&h.UNSAFE_componentWillUpdate(l,le,H)),typeof h.componentDidUpdate=="function"&&(i.flags|=4),typeof h.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof h.componentDidUpdate!="function"||y===t.memoizedProps&&K===t.memoizedState||(i.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||y===t.memoizedProps&&K===t.memoizedState||(i.flags|=1024),i.memoizedProps=l,i.memoizedState=le),h.props=l,h.state=le,h.context=H,l=ce):(typeof h.componentDidUpdate!="function"||y===t.memoizedProps&&K===t.memoizedState||(i.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||y===t.memoizedProps&&K===t.memoizedState||(i.flags|=1024),l=!1)}return h=l,Oo(t,i),l=(i.flags&128)!==0,h||l?(h=i.stateNode,r=l&&typeof r.getDerivedStateFromError!="function"?null:h.render(),i.flags|=1,t!==null&&l?(i.child=zs(i,t.child,null,f),i.child=zs(i,null,r,f)):Pn(t,i,r,f),i.memoizedState=h.state,t=i.child):t=ar(t,i,f),t}function ox(t,i,r,l){return Ns(),i.flags|=256,Pn(t,i,r,l),i.child}var rp={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function sp(t){return{baseLanes:t,cachePool:K_()}}function op(t,i,r){return t=t!==null?t.childLanes&~r:0,i&&(t|=Ui),t}function lx(t,i,r){var l=i.pendingProps,f=!1,h=(i.flags&128)!==0,y;if((y=h)||(y=t!==null&&t.memoizedState===null?!1:(jn.current&2)!==0),y&&(f=!0,i.flags&=-129),y=(i.flags&32)!==0,i.flags&=-33,t===null){if(Ct){if(f?kr(i):Xr(),(t=ln)?(t=NS(t,ea),t=t!==null&&t.data!=="&"?t:null,t!==null&&(i.memoizedState={dehydrated:t,treeContext:Or!==null?{id:ba,overflow:Ta}:null,retryLane:536870912,hydrationErrors:null},r=G_(t),r.return=i,i.child=r,Hn=i,ln=null)):t=null,t===null)throw Ir(i);return sm(t)?i.lanes=32:i.lanes=536870912,null}return h=l.children,l=l.fallback,f?(Xr(),f=i.mode,h=sf({mode:"hidden",children:h},f),l=ws(l,f,r,null),h.return=i,l.return=i,h.sibling=l,i.child=h,l=i.child,l.memoizedState=sp(r),l.childLanes=op(t,y,r),i.memoizedState=rp,hu(null,l)):(kr(i),lp(i,h))}var D=t.memoizedState;if(D!==null){var H=D.dehydrated;if(H!==null)return Jb(t,i,h,y,l,H,D,r)}return f?(Xr(),f=l.fallback,h=i.mode,D=t.child,H=D.sibling,l=Ja(D,{mode:"hidden",children:l.children}),l.subtreeFlags=D.subtreeFlags&1206910976,H!==null?f=Ja(H,f):(f=ws(f,h,r,null),f.flags|=2),f.return=i,l.return=i,l.sibling=f,i.child=l,hu(null,l),l=i.child,f=t.child.memoizedState,f===null?f=sp(r):(h=f.cachePool,h!==null?(D=Rn._currentValue,h=h.parent!==D?{parent:D,pool:D}:h):h=K_(),f={baseLanes:f.baseLanes|r,cachePool:h}),l.memoizedState=f,l.childLanes=op(t,y,r),i.memoizedState=rp,hu(t.child,l)):(kr(i),r=t.child,t=r.sibling,r=Ja(r,{mode:"visible",children:l.children}),r.return=i,r.sibling=null,t!==null&&(y=i.deletions,y===null?(i.deletions=[t],i.flags|=16):y.push(t)),i.child=r,i.memoizedState=null,r)}function lp(t,i){return i=sf({mode:"visible",children:i},t.mode),i.return=t,t.child=i}function sf(t,i){return t=di(22,t,null,i),t.lanes=0,t}function of(t,i,r){return zs(i,t.child,null,r),t=lp(i,i.pendingProps.children),t.flags|=2,i.memoizedState=null,t}function Jb(t,i,r,l,f,h,y,D){if(r)return i.flags&256?(kr(i),i.flags&=-257,of(t,i,D)):i.memoizedState!==null?(Xr(),i.child=t.child,i.flags|=128,null):(Xr(),h=f.fallback,y=i.mode,f=sf({mode:"visible",children:f.children},y),h=ws(h,y,D,null),h.flags|=2,f.return=i,h.return=i,f.sibling=h,i.child=f,zs(i,t.child,null,D),f=i.child,f.memoizedState=sp(D),f.childLanes=op(t,l,D),i.memoizedState=rp,hu(null,f));if(kr(i),sm(h)){if(l=h.nextSibling&&h.nextSibling.dataset,l)var H=l.dgst;return l=H,l!==""&&(f=Error(a(419)),f.stack="",f.digest=l,tu({value:f,source:null,stack:null})),of(t,i,D)}if(wn||Ls(t,i,D,!1),l=(D&t.childLanes)!==0,wn||l){if(Vr.current!==null)return of(t,i,D);if(l=rn,l!==null&&(f=Dr(l,D),f!==0&&f!==y.retryLane))throw y.retryLane=f,Cs(t,f),gi(l,t,f),ip;return rm(h)||Tf(),of(t,i,D)}return rm(h)?(i.flags|=192,i.child=t.child,null):(t=y.treeContext,ln=na(h.nextSibling),Hn=i,Ct=!0,Pr=null,ea=!1,t!==null&&X_(i,t),i=lp(i,f.children),i.flags|=134221824,i)}function ux(t,i,r){t.lanes|=i;var l=t.alternate;l!==null&&(l.lanes|=i),zc(t.return,i,r)}function cx(t){for(var i=null;t!==null;){var r=t.alternate;r!==null&&Yc(r)===null&&(i=t),t=t.sibling}return i}function lf(t,i,r,l,f,h){var y=t.memoizedState;y===null?t.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:l,tail:r,tailMode:f,treeForkCount:h}:(y.isBackwards=i,y.rendering=null,y.renderingStartTime=0,y.last=l,y.tail=r,y.tailMode=f,y.treeForkCount=h)}function up(t){var i=t.child;for(t.child=null;i!==null;){var r=i.sibling;i.sibling=t.child,t.child=i,i=r}}function cp(t,i,r){var l=i.pendingProps,f=l.revealOrder,h=l.tail;l=l.children;var y=jn.current;if(i.flags&128)return uu(i,y),null;var D=(y&2)!==0;if(D?(y=y&1|2,i.flags|=128):y&=1,uu(i,y),f==="backwards"&&t!==null?(up(t),Pn(t,i,l,r),up(t)):Pn(t,i,l,r),l=Ct?eu:0,!D&&t!==null&&(t.flags&128)!==0)e:for(t=i.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&ux(t,r,i);else if(t.tag===19)ux(t,r,i);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===i)break e;for(;t.sibling===null;){if(t.return===null||t.return===i)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(f){case"backwards":r=cx(i.child),r===null?(f=i.child,i.child=null):(f=r.sibling,r.sibling=null,up(i)),lf(i,!0,f,null,h,l);break;case"unstable_legacy-backwards":for(r=null,f=i.child,i.child=null;f!==null;){if(t=f.alternate,t!==null&&Yc(t)===null){i.child=f;break}t=f.sibling,f.sibling=r,r=f,f=t}lf(i,!0,r,null,h,l);break;case"together":lf(i,!1,null,null,void 0,l);break;case"independent":i.memoizedState=null;break;default:r=cx(i.child),r===null?(f=i.child,i.child=null):(f=r.sibling,r.sibling=null),lf(i,!1,f,r,h,l)}return i.child}function fx(t,i,r){var l=i.pendingProps;return Fr(i,i.type,l.value),Pn(t,i,l.children,r),i.child}function ar(t,i,r){if(t!==null&&(i.dependencies=t.dependencies),jr|=i.lanes,(r&i.childLanes)===0)if(t!==null){if(Ls(t,i,r,!1),(r&i.childLanes)===0)return null}else return null;if(t!==null&&i.child!==t.child)throw Error(a(153));if(i.child!==null){for(t=i.child,r=Ja(t,t.pendingProps),i.child=r,r.return=i;t.sibling!==null;)t=t.sibling,r=r.sibling=Ja(t,t.pendingProps),r.return=i;r.sibling=null}return i.child}function fp(t,i){return(t.lanes&i)!==0?!0:(t=t.dependencies,!!(t!==null&&Bc(t)))}function $b(t,i,r){switch(i.tag){case 3:lt(i,i.stateNode.containerInfo),Fr(i,Rn,t.memoizedState.cache),Ns();break;case 27:case 5:st(i);break;case 4:lt(i,i.stateNode.containerInfo);break;case 10:Fr(i,i.type,i.memoizedProps.value);break;case 31:if(i.memoizedState!==null)return i.flags|=128,Ih(i),null;break;case 13:var l=i.memoizedState;if(l!==null){if(l.dehydrated!==null)return kr(i),i.flags|=128,null;l=Ls(t,i,r,!1);var f=i.child.childLanes;return l||(r&f)!==0?lx(t,i,r):(kr(i),t=ar(t,i,r),t!==null?t.sibling:null)}kr(i);break;case 19:if(i.flags&128)return cp(t,i,r);if(f=(t.flags&128)!==0,l=(r&i.childLanes)!==0,l||(Ls(t,i,r,!1),l=(r&i.childLanes)!==0),f){if(l)return cp(t,i,r);i.flags|=128}if(f=i.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),uu(i,jn.current),l)break;return null;case 22:return i.lanes=0,nx(t,i,r,i.pendingProps);case 24:Fr(i,Rn,t.memoizedState.cache)}return ar(t,i,r)}function dx(t,i,r){if(t!==null)if(t.memoizedProps!==i.pendingProps)wn=!0;else{if(!fp(t,r)&&(i.flags&128)===0)return wn=!1,$b(t,i,r);wn=(t.flags&131072)!==0}else wn=!1,Ct&&(i.flags&1048576)!==0&&k_(i,eu,i.index);switch(i.lanes=0,i.tag){case 16:e:{var l=i.pendingProps;if(t=Is(i.elementType),i.type=t,typeof t=="function")vh(t)?(l=Hs(t,l),i.tag=1,i=sx(null,i,t,l,r)):(i.tag=0,i=ap(null,i,t,l,r));else{if(t!=null){var f=t.$$typeof;if(f===V){i.tag=11,i=$v(null,i,t,l,r);break e}else if(f===ne){i.tag=14,i=ex(null,i,t,l,r);break e}else if(f===$){i.tag=10,i.type=t,i=fx(null,i,r);break e}}throw i=De(t)||t,Error(a(306,i,""))}}return i;case 0:return ap(t,i,i.type,i.pendingProps,r);case 1:return l=i.type,f=Hs(l,i.pendingProps),sx(t,i,l,f,r);case 3:e:{if(lt(i,i.stateNode.containerInfo),t===null)throw Error(a(387));l=i.pendingProps;var h=i.memoizedState;f=h.element,Dh(t,i),lu(i,l,null,r);var y=i.memoizedState;if(l=y.cache,Fr(i,Rn,l),l!==h.cache&&Th(i,[Rn],r,!0),ou(),l=y.element,h.isDehydrated)if(h={element:l,isDehydrated:!1,cache:y.cache},i.updateQueue.baseState=h,i.memoizedState=h,i.flags&256){i=ox(t,i,l,r);break e}else if(l!==f){f=Qi(Error(a(424)),i),tu(f),i=ox(t,i,l,r);break e}else for(t=i.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,ln=na(t.firstChild),Hn=i,Ct=!0,Pr=null,ea=!0,r=nv(i,null,l,r),i.child=r;r;)r.flags=r.flags&-3|134221824,r=r.sibling;else{if(Ns(),l===f){i=ar(t,i,r);break e}Pn(t,i,l,r)}i=i.child}return i;case 26:return Oo(t,i),t===null?(r=FS(i.type,null,i.pendingProps,null))?i.memoizedState=r:Ct||(i.stateNode=gS(i.type,i.pendingProps,ut.current,i)):i.memoizedState=FS(i.type,t.memoizedProps,i.pendingProps,t.memoizedState),null;case 27:return st(i),t===null&&Ct&&(l=i.stateNode=US(i.type,i.pendingProps,ut.current),Hn=i,ea=!0,f=ln,Jr(i.type)?(om=f,ln=na(l.firstChild)):ln=f),Pn(t,i,i.pendingProps.children,r),Oo(t,i),t===null&&(i.flags|=4194304),i.child;case 5:return t===null&&Ct&&((f=l=ln)&&(l=YT(l,i.type,i.pendingProps,ea),l!==null?(i.stateNode=l,Hn=i,ln=na(l.firstChild),ea=!1,f=!0):f=!1),f||Ir(i)),st(i),f=i.type,h=i.pendingProps,y=t!==null?t.memoizedProps:null,l=h.children,Jp(f,h)?l=null:y!==null&&Jp(f,y)&&(i.flags|=32),i.memoizedState!==null&&(f=Bh(t,i,Vb,null,null,r),Jo._currentValue=f),Oo(t,i),Pn(t,i,l,r),i.child;case 6:return t===null&&Ct&&((t=r=ln)&&(r=jT(r,i.pendingProps,ea),r!==null?(i.stateNode=r,Hn=i,ln=null,t=!0):t=!1),t||Ir(i)),null;case 13:return lx(t,i,r);case 4:return lt(i,i.stateNode.containerInfo),l=i.pendingProps,t===null?i.child=zs(i,null,l,r):Pn(t,i,l,r),i.child;case 11:return $v(t,i,i.type,i.pendingProps,r);case 7:return l=i.pendingProps,Oo(t,i),Pn(t,i,l,r),i.child;case 8:return Pn(t,i,i.pendingProps.children,r),i.child;case 12:return Pn(t,i,i.pendingProps.children,r),i.child;case 10:return fx(t,i,r);case 9:return f=i.type._context,l=i.pendingProps.children,Us(i),f=Wn(f),l=l(f),i.flags|=1,Pn(t,i,l,r),i.child;case 14:return ex(t,i,i.type,i.pendingProps,r);case 15:return tx(t,i,i.type,i.pendingProps,r);case 19:return cp(t,i,r);case 31:return Qb(t,i,r);case 22:return nx(t,i,r,i.pendingProps);case 24:return Us(i),l=Wn(Rn),t===null?(f=Ch(),f===null&&(f=rn,h=Ah(),f.pooledCache=h,h.refCount++,h!==null&&(f.pooledCacheLanes|=r),f=h),i.memoizedState={parent:l,cache:f},Nh(i),Fr(i,Rn,f)):((t.lanes&r)!==0&&(Dh(t,i),lu(i,null,null,r),ou()),f=t.memoizedState,h=i.memoizedState,f.parent!==l?(f={parent:l,cache:l},i.memoizedState=f,i.lanes===0&&(i.memoizedState=i.updateQueue.baseState=f),Fr(i,Rn,l)):(l=h.cache,Fr(i,Rn,l),l!==f.cache&&Th(i,[Rn],r,!0))),Pn(t,i,i.pendingProps.children,r),i.child;case 30:return i.stateNode===null&&(i.stateNode={autoName:null,paired:null,clones:null,ref:null}),l=i.pendingProps,l.name!=null&&l.name!=="auto"?i.flags|=t===null?18882560:18874368:Ct&&Ic(i),t!==null&&t.memoizedProps.name!==l.name?i.flags|=4194816:Oo(t,i),Pn(t,i,l.children,r),i.child;case 29:throw i.pendingProps}throw Error(a(156,i.tag))}function rr(t){t.flags|=4}function dp(t,i,r,l,f){var h;if((h=(t.mode&32)!==0)&&(h=r===null?GS(i,l):GS(i,l)&&(l.src!==r.src||l.srcSet!==r.srcSet)),h){if(t.flags|=16777216,(f&335544128)===f)if(t.stateNode.complete)t.flags|=8192;else if(Yx())t.flags|=8192;else throw Fs=kc,wh}else t.flags&=-16777217}function hx(t,i){if(i.type!=="stylesheet"||(i.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!VS(i))if(Yx())t.flags|=8192;else throw Fs=kc,wh}function uf(t,i){i!==null&&(t.flags|=4),t.flags&16384&&(i=t.tag!==22?fo():536870912,t.lanes|=i,Bo|=i)}function pu(t,i){if(!Ct)switch(t.tailMode){case"visible":break;case"collapsed":for(var r=t.tail,l=null;r!==null;)r.alternate!==null&&(l=r),r=r.sibling;l===null?i||t.tail===null?t.tail=null:t.tail.sibling=null:l.sibling=null;break;default:for(i=t.tail,r=null;i!==null;)i.alternate!==null&&(r=i),i=i.sibling;r===null?t.tail=null:r.sibling=null}}function un(t){var i=t.alternate!==null&&t.alternate.child===t.child,r=0,l=0;if(i)for(var f=t.child;f!==null;)r|=f.lanes|f.childLanes,l|=f.subtreeFlags&1206910976,l|=f.flags&1206910976,f.return=t,f=f.sibling;else for(f=t.child;f!==null;)r|=f.lanes|f.childLanes,l|=f.subtreeFlags,l|=f.flags,f.return=t,f=f.sibling;return t.subtreeFlags|=l,t.childLanes=r,i}function eT(t,i,r){var l=i.pendingProps;switch(yh(i),i.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return un(i),null;case 1:return un(i),null;case 3:return r=i.stateNode,l=null,t!==null&&(l=t.memoizedState.cache),i.memoizedState.cache!==l&&(i.flags|=2048),tr(Rn),j(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(t===null||t.child===null)&&(Ro(i)?rr(i):t===null||t.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,Eh())),un(i),null;case 26:var f=i.type,h=i.memoizedState;return t===null?(rr(i),h!==null?(un(i),hx(i,h)):(un(i),dp(i,f,null,l,r))):h?h!==t.memoizedState?(rr(i),un(i),hx(i,h)):(un(i),i.flags&=-16777217):(t=t.memoizedProps,t!==l&&rr(i),un(i),dp(i,f,t,l,r)),null;case 27:if(bt(i),r=ut.current,f=i.type,t!==null&&i.stateNode!=null)t.memoizedProps!==l&&rr(i);else{if(!l){if(i.stateNode===null)throw Error(a(166));return un(i),i.subtreeFlags&=-33554433,null}t=Ne.current,Ro(i)?q_(i):(t=US(f,l,r),i.stateNode=t,rr(i))}return un(i),i.subtreeFlags&=-33554433,null;case 5:if(bt(i),f=i.type,t!==null&&i.stateNode!=null)t.memoizedProps!==l&&rr(i);else{if(!l){if(i.stateNode===null)throw Error(a(166));return un(i),i.subtreeFlags&=-33554433,null}if(h=Ne.current,Ro(i))q_(i);else{var y=Tu(ut.current);switch(h){case 1:h=y.createElementNS("http://www.w3.org/2000/svg",f);break;case 2:h=y.createElementNS("http://www.w3.org/1998/Math/MathML",f);break;default:switch(f){case"svg":h=y.createElementNS("http://www.w3.org/2000/svg",f);break;case"math":h=y.createElementNS("http://www.w3.org/1998/Math/MathML",f);break;case"script":h=y.createElement("div"),h.innerHTML="<script><\/script>",h=h.removeChild(h.firstChild);break;case"select":h=typeof l.is=="string"?y.createElement("select",{is:l.is}):y.createElement("select"),l.multiple?h.multiple=!0:l.size&&(h.size=l.size);break;default:h=typeof l.is=="string"?y.createElement(f,{is:l.is}):y.createElement(f)}}h[On]=i,h[qn]=l;e:for(y=i.child;y!==null;){if(y.tag===5||y.tag===6)h.appendChild(y.stateNode);else if(y.tag!==4&&y.tag!==27&&y.child!==null){y.child.return=y,y=y.child;continue}if(y===i)break e;for(;y.sibling===null;){if(y.return===null||y.return===i)break e;y=y.return}y.sibling.return=y.return,y=y.sibling}i.stateNode=h;e:switch(Kn(h,f,l),f){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}l&&rr(i)}}return un(i),i.subtreeFlags&=-33554433,dp(i,i.type,t===null?null:t.memoizedProps,i.pendingProps,r),null;case 6:if(t&&i.stateNode!=null)t.memoizedProps!==l&&rr(i);else{if(typeof l!="string"&&i.stateNode===null)throw Error(a(166));if(t=ut.current,Ro(i)){if(t=i.stateNode,r=i.memoizedProps,l=null,f=Hn,f!==null)switch(f.tag){case 27:case 5:l=f.memoizedProps}t[On]=i,t=!!(t.nodeValue===r||l!==null&&l.suppressHydrationWarning===!0||dS(t.nodeValue,r)),t||Ir(i,!0)}else t=Tu(t).createTextNode(l),t[On]=i,i.stateNode=t}return un(i),null;case 31:if(r=i.memoizedState,t===null||t.memoizedState!==null){if(l=Ro(i),r!==null){if(t===null){if(!l)throw Error(a(318));if(t=i.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(a(557));t[On]=i}else Ns(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;un(i),t=!1}else r=Eh(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=r),t=!0;if(!t)return i.flags&256?(Ni(i),i):(Ni(i),null);if((i.flags&128)!==0)throw Error(a(558))}return un(i),null;case 13:if(l=i.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(f=Ro(i),l!==null&&l.dehydrated!==null){if(t===null){if(!f)throw Error(a(318));if(f=i.memoizedState,f=f!==null?f.dehydrated:null,!f)throw Error(a(317));f[On]=i}else Ns(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;un(i),f=!1}else f=Eh(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=f),f=!0;if(!f)return i.flags&256?(Ni(i),i):(Ni(i),null)}return Ni(i),(i.flags&128)!==0?(i.lanes=r,i):(r=l!==null,t=t!==null&&t.memoizedState!==null,r&&(l=i.child,f=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(f=l.alternate.memoizedState.cachePool.pool),h=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(h=l.memoizedState.cachePool.pool),h!==f&&(l.flags|=2048)),r!==t&&r&&(i.child.flags|=8192),uf(i,i.updateQueue),un(i),null);case 4:return j(),t===null&&Yp(i.stateNode.containerInfo),i.flags|=67108864,un(i),null;case 10:return tr(i.type),un(i),null;case 19:if(Fh(i),l=i.memoizedState,l===null)return un(i),null;if(f=(i.flags&128)!==0,h=l.rendering,h===null)if(f)pu(l,!1);else{if(En!==0||t!==null&&(t.flags&128)!==0)for(t=i.child;t!==null;){if(h=Yc(t),h!==null){for(i.flags|=128,pu(l,!1),t=h.updateQueue,i.updateQueue=t,uf(i,t),i.subtreeFlags=0,t=r,r=i.child;r!==null;)H_(r,t),r=r.sibling;return uu(i,jn.current&1|2),Ct&&$a(i,l.treeForkCount),i.child}t=t.sibling}l.tail!==null&&de()>yf&&(i.flags|=128,f=!0,pu(l,!1),i.lanes=4194304)}else{if(!f)if(t=Yc(h),t!==null){if(i.flags|=128,f=!0,t=t.updateQueue,i.updateQueue=t,uf(i,t),pu(l,!0),l.tail===null&&l.tailMode!=="collapsed"&&l.tailMode!=="visible"&&!h.alternate&&!Ct)return un(i),null}else 2*de()-l.renderingStartTime>yf&&r!==536870912&&(i.flags|=128,f=!0,pu(l,!1),i.lanes=4194304);l.isBackwards?(h.sibling=i.child,i.child=h):(t=l.last,t!==null?t.sibling=h:i.child=h,l.last=h)}if(l.tail!==null){t=l.tail;e:{for(r=t;r!==null;){if(r.alternate!==null){r=!1;break e}r=r.sibling}r=!0}return l.rendering=t,l.tail=t.sibling,l.renderingStartTime=de(),t.sibling=null,h=jn.current,h=f?h&1|2:h&1,l.tailMode==="visible"||l.tailMode==="collapsed"||!r||Ct?uu(i,h):(r=h,rt(Yn,i),rt(jn,r),ti===null&&(ti=i)),Ct&&$a(i,l.treeForkCount),t}return un(i),null;case 22:case 23:return Ni(i),Ph(),l=i.memoizedState!==null,t!==null?t.memoizedState!==null!==l&&(i.flags|=8192):l&&(i.flags|=8192),l?(r&536870912)!==0&&(i.flags&128)===0&&(un(i),i.subtreeFlags&6&&(i.flags|=8192)):un(i),r=i.updateQueue,r!==null&&uf(i,r.retryQueue),r=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),l=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(l=i.memoizedState.cachePool.pool),l!==r&&(i.flags|=2048),t!==null&&wt(Ps),null;case 24:return r=null,t!==null&&(r=t.memoizedState.cache),i.memoizedState.cache!==r&&(i.flags|=2048),tr(Rn),un(i),null;case 25:return null;case 30:return i.flags|=33554432,un(i),null}throw Error(a(156,i.tag))}function tT(t,i){switch(yh(i),i.tag){case 1:return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 3:return tr(Rn),j(),t=i.flags,(t&65536)!==0&&(t&128)===0?(i.flags=t&-65537|128,i):null;case 26:case 27:case 5:return bt(i),null;case 31:if(i.memoizedState!==null){if(Ni(i),i.alternate===null)throw Error(a(340));Ns()}return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 13:if(Ni(i),t=i.memoizedState,t!==null&&t.dehydrated!==null){if(i.alternate===null)throw Error(a(340));Ns()}return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 19:return Fh(i),t=i.flags,t&65536?(i.flags=t&-65537|128,t=i.memoizedState,t!==null&&(t.rendering=null,t.tail=null),i.flags|=4,i):null;case 4:return j(),null;case 10:return tr(i.type),null;case 22:case 23:return Ni(i),Ph(),t!==null&&wt(Ps),t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 24:return tr(Rn),null;case 25:return null;default:return null}}function px(t,i){switch(yh(i),i.tag){case 3:tr(Rn),j();break;case 26:case 27:case 5:bt(i);break;case 4:j();break;case 31:i.memoizedState!==null&&Ni(i);break;case 13:Ni(i);break;case 19:Fh(i);break;case 10:tr(i.type);break;case 22:case 23:Ni(i),Ph(),t!==null&&wt(Ps);break;case 24:tr(Rn)}}function mu(t,i){try{var r=i.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var f=l.next;r=f;do{if((r.tag&t)===t){l=void 0;var h=r.create,y=r.inst;l=h(),y.destroy=l}r=r.next}while(r!==f)}}catch(D){$t(i,i.return,D)}}function qr(t,i,r){try{var l=i.updateQueue,f=l!==null?l.lastEffect:null;if(f!==null){var h=f.next;l=h;do{if((l.tag&t)===t){var y=l.inst,D=y.destroy;if(D!==void 0){y.destroy=void 0,f=i;var H=r,te=D;try{te()}catch(ce){$t(f,H,ce)}}}l=l.next}while(l!==h)}}catch(ce){$t(i,i.return,ce)}}function mx(t){var i=t.updateQueue;if(i!==null){var r=t.stateNode;try{av(i,r)}catch(l){$t(t,t.return,l)}}}function gx(t,i,r){r.props=Hs(t.type,t.memoizedProps),r.state=t.memoizedState;try{r.componentWillUnmount()}catch(l){$t(t,i,l)}}function Aa(t,i){try{var r=t.ref;if(r!==null){switch(t.tag){case 26:case 27:case 5:var l=t.stateNode;break;case 30:var f=t.stateNode,h=Ka(t.memoizedProps,f);(f.ref===null||f.ref.name!==h)&&(f.ref=ES(h)),l=f.ref;break;case 7:if(t.stateNode===null){var y=new Pi(t);_(t.child,!1,qT,y,void 0,void 0),t.stateNode=y}l=t.stateNode;break;default:l=t.stateNode}typeof r=="function"?t.refCleanup=r(l):r.current=l}}catch(D){$t(t,i,D)}}function Zn(t,i){var r=t.ref,l=t.refCleanup;if(r!==null)if(typeof l=="function")try{l()}catch(f){$t(t,i,f)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof r=="function")try{r(null)}catch(f){$t(t,i,f)}else r.current=null}function cf(t,i){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&i!==null)for(var r=0;r<i.length;r++)wS(t.stateNode,i[r])}function _x(t){for(var i=t.return;i!==null&&(pp(i)&&wS(t.stateNode,i.stateNode),!hp(i));)i=i.return}function gu(t){for(var i=t.return;i!==null&&(pp(i)&&WT(t.stateNode,i.stateNode),!hp(i));)i=i.return}function hp(t){return t.tag===5||t.tag===3||t.tag===27}function pp(t){return t&&t.tag===7&&t.stateNode!==null}function mp(t){var i=t.type,r=t.memoizedProps,l=t.stateNode;try{e:switch(i){case"button":case"input":case"select":case"textarea":r.autoFocus&&l.focus();break e;case"img":r.src?l.src=r.src:r.srcSet&&(l.srcset=r.srcSet)}}catch(f){$t(t,t.return,f)}}function gp(t,i,r){try{var l=t.stateNode;RT(l,t.type,r,i),l[qn]=i}catch(f){$t(t,t.return,f)}}function vx(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Jr(t.type)||t.tag===4}function _p(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||vx(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Jr(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function vp(t,i,r,l){var f=t.tag;if(f===5||f===6)f=t.stateNode,i?(r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r).insertBefore(f,i):(i=r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r,i.appendChild(f),r=r._reactRootContainer,r!=null||i.onclick!==null||(i.onclick=Ea)),cf(t,l),dt=!0;else if(f!==4&&(f===27&&(cf(t,l),l=null,Jr(t.type)&&(r=t.stateNode,i=null)),t=t.child,t!==null))for(vp(t,i,r,l),t=t.sibling;t!==null;)vp(t,i,r,l),t=t.sibling}function ff(t,i,r,l){var f=t.tag;if(f===5||f===6)f=t.stateNode,i?r.insertBefore(f,i):r.appendChild(f),cf(t,l),dt=!0;else if(f!==4&&(f===27&&(cf(t,l),l=null,Jr(t.type)&&(r=t.stateNode)),t=t.child,t!==null))for(ff(t,i,r,l),t=t.sibling;t!==null;)ff(t,i,r,l),t=t.sibling}function xx(t){var i=t.stateNode,r=t.memoizedProps;try{for(var l=t.type,f=i.attributes;f.length;)i.removeAttributeNode(f[0]);Kn(i,l,r),i[On]=t,i[qn]=r}catch(h){$t(t,t.return,h)}}var df=!1,Di=null;function Sx(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(df=!0)}var Ra=null;function yx(){var t=Ra;return Ra=null,t}var hi=0;function Po(t,i,r,l,f){return hi=0,Mx(t.child,i,r,l,f)}function Mx(t,i,r,l,f){for(var h=!1;t!==null;){if(t.tag===5){var y=t.stateNode;if(l!==null){var D=tm(y);l.push(D),D.view&&(h=!0)}else h||tm(y).view&&(h=!0);df=!0,yS(y,hi===0?i:i+"_"+hi,r),hi++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&f||Mx(t.child,i,r,l,f)&&(h=!0));t=t.sibling}return h}function Ca(t,i){for(;t!==null;)t.tag===5?MS(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&i||Ca(t.child,i)),t=t.sibling}function hf(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(hf(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var i=t.memoizedProps;if(i.name==null||i.name==="auto")throw Error(a(544));var r=i.name;i=Qa(i.default,i.share),i!=="none"&&(Po(t,r,i,null,!1)||Ca(t.child,!1))}t=t.sibling}}function xp(t,i){if(t.tag===30){var r=t.stateNode,l=t.memoizedProps,f=Ka(l,r),h=Qa(l.default,r.paired?l.share:l.enter);h!=="none"?Po(t,f,h,null,!1)?(hf(t),r.paired||i||ko(t,l.onEnter)):Ca(t.child,!1):hf(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)xp(t,i),t=t.sibling;else hf(t)}function Sp(t){if(Di!==null&&Di.size!==0){var i=Di;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var r=t.memoizedProps,l=r.name;if(l!=null&&l!=="auto"){var f=i.get(l);if(f!==void 0){var h=Qa(r.default,r.share);if(h!=="none"&&(Po(t,l,h,null,!1)?(h=t.stateNode,f.paired=h,h.paired=f,ko(t,r.onShare)):Ca(t.child,!1)),i.delete(l),i.size===0)break}}}Sp(t)}t=t.sibling}}}function yp(t){if(t.tag===30){var i=t.memoizedProps,r=Ka(i,t.stateNode),l=Di!==null?Di.get(r):void 0,f=Qa(i.default,l!==void 0?i.share:i.exit);f!=="none"&&(Po(t,r,f,null,!1)?l!==void 0?(f=t.stateNode,l.paired=f,f.paired=l,Di.delete(r),ko(t,i.onShare)):ko(t,i.onExit):Ca(t.child,!1)),Di!==null&&Sp(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)yp(t),t=t.sibling;else Di!==null&&Sp(t)}function Ex(t){for(t=t.child;t!==null;){if(t.tag===30){var i=t.memoizedProps,r=Ka(i,t.stateNode);i=Qa(i.default,i.update),t.flags&=-5,i!=="none"&&Po(t,r,i,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Ex(t);t=t.sibling}}function Mp(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var i=t.stateNode;i.paired!==null&&(i.paired=null,Ca(t.child,!1))}Mp(t)}t=t.sibling}}function pf(t){if(t.tag===30)t.stateNode.paired=null,Ca(t.child,!1),Mp(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)pf(t),t=t.sibling;else Mp(t)}function bx(t){for(t=t.child;t!==null;)t.tag===30?Ca(t.child,!1):(t.subtreeFlags&33554432)!==0&&bx(t),t=t.sibling}function Ep(t,i,r,l,f,h,y){for(var D=!1;i!==null;){if(i.tag===5){var H=i.stateNode;if(h!==null&&hi<h.length){var te=h[hi],ce=tm(H);(te.view||ce.view)&&(D=!0);var Te;if(Te=(t.flags&4)===0)if(ce.clip)Te=!0;else{Te=te.rect;var K=ce.rect;Te=Te.y!==K.y||Te.x!==K.x||Te.height!==K.height||Te.width!==K.width}Te&&(t.flags|=4),ce.abs?ce=!te.abs:(te=te.rect,ce=ce.rect,ce=te.height!==ce.height||te.width!==ce.width),ce&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&yS(H,hi===0?r:r+"_"+hi,f),D&&(t.flags&4)!==0||(Ra===null&&(Ra=[]),Ra.push(H,hi===0?l:l+"_"+hi,i.memoizedProps)),hi++}else(i.tag!==22||i.memoizedState===null)&&(i.tag===30&&y?t.flags|=i.flags&32:Ep(t,i.child,r,l,f,h,y)&&(D=!0));i=i.sibling}return D}function Tx(t,i){for(t=t.child;t!==null;){if(t.tag===30){var r=t.memoizedProps,l=t.stateNode,f=Ka(r,l),h=Qa(r.default,r.update),y;y=t.memoizedState,t.memoizedState=null,l=t;var D=t.child;hi=0,f=Ep(l,D,f,f,h,y,!1),(t.flags&4)!==0&&f&&ko(t,r.onUpdate)}else(t.subtreeFlags&33554432)!==0&&Tx(t);t=t.sibling}}var Gn=!1,Zt=!1,wa=!1,bp=!1,Ax=typeof WeakSet=="function"?WeakSet:Set,Vn=null,Na=!1,_u=!1,mf=!1,Tp=!1;function nT(t,i,r){if(t=t.containerInfo,Kp=$o,t=N_(t),fh(t)){if("selectionStart"in t)var l={start:t.selectionStart,end:t.selectionEnd};else e:{l=(l=t.ownerDocument)&&l.defaultView||window;var f=l.getSelection&&l.getSelection();if(f&&f.rangeCount!==0){l=f.anchorNode;var h=f.anchorOffset,y=f.focusNode;f=f.focusOffset;try{l.nodeType,y.nodeType}catch{l=null;break e}var D=0,H=-1,te=-1,ce=0,Te=0,K=t,le=null;t:for(;;){for(var Xe;K!==l||h!==0&&K.nodeType!==3||(H=D+h),K!==y||f!==0&&K.nodeType!==3||(te=D+f),K.nodeType===3&&(D+=K.nodeValue.length),(Xe=K.firstChild)!==null;)le=K,K=Xe;for(;;){if(K===t)break t;if(le===l&&++ce===h&&(H=D),le===y&&++Te===f&&(te=D),(Xe=K.nextSibling)!==null)break;K=le,le=K.parentNode}K=Xe}l=H===-1||te===-1?null:{start:H,end:te}}else l=null}l=l||{start:0,end:0}}else l=null;for(Qp={focusedElem:t,selectionRange:l},$o=!1,r=(r&335544064)===r,Vn=i,i=r?9270:1024;Vn!==null;){if(t=Vn,r&&(l=t.deletions,l!==null))for(h=0;h<l.length;h++)r&&yp(l[h]);if(t.alternate===null&&(t.flags&2)!==0)r&&Sx(t),gf(r);else{if(t.tag===22){if(l=t.alternate,t.memoizedState!==null){l!==null&&l.memoizedState===null&&r&&yp(l),gf(r);continue}else if(l!==null&&l.memoizedState!==null){r&&Sx(t),gf(r);continue}}l=t.child,(t.subtreeFlags&i)!==0&&l!==null?(l.return=t,Vn=l):(r&&Ex(t),gf(r))}}Di=null}function gf(t){for(;Vn!==null;){var i=Vn,r=t,l=i.alternate,f=i.flags;switch(i.tag){case 0:case 11:case 15:break;case 1:if((f&1024)!==0&&l!==null){r=void 0,f=l.memoizedProps,l=l.memoizedState;var h=i.stateNode;try{var y=Hs(i.type,f);r=h.getSnapshotBeforeUpdate(y,l),h.__reactInternalSnapshotBeforeUpdate=r}catch(D){$t(i,i.return,D)}}break;case 3:if((f&1024)!==0){if(l=i.stateNode.containerInfo,r=l.nodeType,r===9)am(l);else if(r===1)switch(l.nodeName){case"HEAD":case"HTML":case"BODY":am(l);break;default:l.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:r&&l!==null&&(r=Ka(l.memoizedProps,l.stateNode),f=i.memoizedProps,f=Qa(f.default,f.update),f!=="none"&&Po(l,r,f,l.memoizedState=[],!0));break;default:if((f&1024)!==0)throw Error(a(163))}if(l=i.sibling,l!==null){l.return=i.return,Vn=l;break}Vn=i.return}}function Rx(t,i,r){var l=r.flags;switch(r.tag){case 0:case 11:case 15:Da(t,r),l&4&&mu(5,r);break;case 1:if(Da(t,r),l&4)if(t=r.stateNode,i===null)try{t.componentDidMount()}catch(y){$t(r,r.return,y)}else{var f=Hs(r.type,i.memoizedProps);i=i.memoizedState;try{t.componentDidUpdate(f,i,t.__reactInternalSnapshotBeforeUpdate)}catch(y){$t(r,r.return,y)}}l&64&&mx(r),l&512&&Aa(r,r.return);break;case 3:if(Da(t,r),l&64&&(t=r.updateQueue,t!==null)){if(i=null,r.child!==null)switch(r.child.tag){case 27:case 5:i=r.child.stateNode;break;case 1:i=r.child.stateNode}try{av(t,i)}catch(y){$t(r,r.return,y)}}break;case 27:i===null&&l&4&&xx(r);case 26:case 5:Da(t,r),i===null&&l&4&&mp(r),l&512&&Aa(r,r.return);break;case 12:Da(t,r);break;case 31:Da(t,r),l&4&&Dx(t,r);break;case 13:Da(t,r),l&4&&Lx(t,r),l&64&&(t=r.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(r=pT.bind(null,r),ZT(t,r))));break;case 22:if(l=r.memoizedState!==null||Gn,!l){var h=i!==null&&i.memoizedState!==null||Zt;i=Gn,f=Zt,Gn=l,(Zt=h)&&!f?(l=2,(r.subtreeFlags&8772)!==0&&(l|=1),pa(t,r,l)):Da(t,r),Gn=i,Zt=f}break;case 30:Da(t,r),l&512&&Aa(r,r.return);break;case 7:l&512&&Aa(r,r.return);default:Da(t,r)}}function Ap(t,i){for(t=t.child;t!==null;)Cx(t,i),t=t.sibling}function Cx(t,i){switch(t.tag){case 5:case 26:try{var r=t.stateNode;if(i){var l=r.style;typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"}else{var f=t.stateNode,h=t.memoizedProps.style,y=h!=null&&h.hasOwnProperty("display")?h.display:null;f.style.display=y==null||typeof y=="boolean"?"":(""+y).trim()}}catch(H){$t(t,t.return,H)}Rp(t,i);break;case 6:try{t.stateNode.nodeValue=i?"":t.memoizedProps,dt=!0}catch(H){$t(t,t.return,H)}break;case 18:try{var D=t.stateNode;i?SS(D,!0):SS(t.stateNode,!1)}catch(H){$t(t,t.return,H)}break;case 22:case 23:t.memoizedState===null&&Ap(t,i);break;default:Ap(t,i)}}function Rp(t,i){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){e:{var r=t,l=i;switch(r.tag){case 4:Cx(r,l);break e;case 22:r.memoizedState===null&&Rp(r,l);break e;default:Rp(r,l)}}t=t.sibling}}function wx(t){var i=t.alternate;i!==null&&(t.alternate=null,wx(i)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(i=t.stateNode,i!==null&&Fe(i)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var fn=null,pi=!1;function da(t,i,r){for(r=r.child;r!==null;)Nx(t,i,r),r=r.sibling}function Nx(t,i,r){if(ot&&typeof ot.onCommitFiberUnmount=="function")try{ot.onCommitFiberUnmount(nt,r)}catch{}switch(r.tag){case 26:Zt||Zn(r,i),da(t,i,r),r.memoizedState?r.memoizedState.count--:r.stateNode&&!Zt&&(r=r.stateNode,r.parentNode.removeChild(r));break;case 27:Zt||Zn(r,i),gu(r);var l=fn,f=pi;Jr(r.type)&&(fn=r.stateNode,pi=!1),da(t,i,r),OS(r.stateNode,r.type,r.memoizedProps),fn=l,pi=f;break;case 5:Zt||Zn(r,i),gu(r);case 6:if(r.tag===6&&gu(r),l=fn,f=pi,fn=null,da(t,i,r),fn=l,pi=f,fn!==null)if(pi)try{(fn.nodeType===9?fn.body:fn.nodeName==="HTML"?fn.ownerDocument.body:fn).removeChild(r.stateNode),dt=!0}catch(h){$t(r,i,h)}else try{fn.removeChild(r.stateNode),dt=!0}catch(h){$t(r,i,h)}break;case 18:fn!==null&&(pi?(t=fn,xS(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,r.stateNode),el(t)):xS(fn,r.stateNode));break;case 4:l=fn,f=pi,fn=r.stateNode.containerInfo,pi=!0,da(t,i,r),fn=l,pi=f;break;case 0:case 11:case 14:case 15:qr(2,r,i),Zt||qr(4,r,i),da(t,i,r);break;case 1:Zt||(Zn(r,i),l=r.stateNode,typeof l.componentWillUnmount=="function"&&gx(r,i,l)),da(t,i,r);break;case 21:da(t,i,r);break;case 22:Zt=(l=Zt)||r.memoizedState!==null,da(t,i,r),Zt=l;break;case 30:Zn(r,i),da(t,i,r);break;case 7:Zt||Zn(r,i),da(t,i,r);break;default:da(t,i,r)}}function Dx(t,i){if(i.memoizedState===null&&(t=i.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{el(t)}catch(r){$t(i,i.return,r)}}}function Lx(t,i){if(i.memoizedState===null&&(t=i.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{el(t)}catch(r){$t(i,i.return,r)}}function iT(t){switch(t.tag){case 31:case 13:case 19:var i=t.stateNode;return i===null&&(i=t.stateNode=new Ax),i;case 22:return t=t.stateNode,i=t._retryCache,i===null&&(i=t._retryCache=new Ax),i;default:throw Error(a(435,t.tag))}}function _f(t,i){var r=iT(t);i.forEach(function(l){if(!r.has(l)){r.add(l);var f=mT.bind(null,t,l);l.then(f,f)}})}function li(t,i,r){var l=i.deletions;if(l!==null)for(var f=0;f<l.length;f++){var h=l[f],y=t,D=i,H=D;e:for(;H!==null;){switch(H.tag){case 27:if(Jr(H.type)){fn=H.stateNode,pi=!1;break e}break;case 5:fn=H.stateNode,pi=!1;break e;case 3:case 4:fn=H.stateNode.containerInfo,pi=!0;break e}H=H.return}if(fn===null)throw Error(a(160));Nx(y,D,h),fn=null,pi=!1,y=h.alternate,y!==null&&(y.return=null),h.return=null}if(i.subtreeFlags&13886)for(i=i.child;i!==null;)Ux(i,t,r),i=i.sibling}var ha=null;function Ux(t,i,r){var l=t.alternate,f=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(f&4&&(l=t.updateQueue,l=l!==null?l.events:null,l!==null))for(var h=0;h<l.length;h++){var y=l[h];y.ref.impl=y.nextImpl}li(i,t,r),ui(t),f&4&&(qr(3,t,t.return),mu(3,t),qr(5,t,t.return));break;case 1:li(i,t,r),ui(t),f&512&&(Zt||l===null||Zn(l,l.return)),f&64&&Gn&&(t=t.updateQueue,t!==null&&(i=t.callbacks,i!==null&&(r=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=r===null?i:r.concat(i))));break;case 26:if(h=ha,li(i,t,r),ui(t),f&512&&(Zt||l===null||Zn(l,l.return)),f&4)if(f=l!==null?l.memoizedState:null,r=t.memoizedState,l===null)if(r===null)if(t.stateNode===null)if(Gn)t.stateNode=gS(t.type,t.memoizedProps,i.containerInfo,t);else{e:{i=t.type,r=t.memoizedProps,f=h.ownerDocument||h;t:switch(i){case"title":l=f.getElementsByTagName("title")[0],(!l||l[Ie]||l[On]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=f.createElement(i),f.head.insertBefore(l,f.querySelector("head > title"))),Kn(l,i,r),l[On]=t,Ge(l),i=l;break e;case"link":if(h=HS("link","href",f).get(i+(r.href||""))){for(y=0;y<h.length;y++)if(l=h[y],l.getAttribute("href")===(r.href==null||r.href===""?null:r.href)&&l.getAttribute("rel")===(r.rel==null?null:r.rel)&&l.getAttribute("title")===(r.title==null?null:r.title)&&l.getAttribute("crossorigin")===(r.crossOrigin==null?null:r.crossOrigin)){h.splice(y,1);break t}}l=f.createElement(i),Kn(l,i,r),f.head.appendChild(l);break;case"meta":if(h=HS("meta","content",f).get(i+(r.content||""))){for(y=0;y<h.length;y++)if(l=h[y],l.getAttribute("content")===(r.content==null?null:""+r.content)&&l.getAttribute("name")===(r.name==null?null:r.name)&&l.getAttribute("property")===(r.property==null?null:r.property)&&l.getAttribute("http-equiv")===(r.httpEquiv==null?null:r.httpEquiv)&&l.getAttribute("charset")===(r.charSet==null?null:r.charSet)){h.splice(y,1);break t}}l=f.createElement(i),Kn(l,i,r),f.head.appendChild(l);break;default:throw Error(a(468,i))}l[On]=t,Ge(l),i=l}t.stateNode=i}else Gn||fm(h,t.type,t.stateNode);else t.stateNode=BS(h,r,t.memoizedProps);else f!==r?(f===null?(i=l.stateNode,i===null||Zt||i.parentNode.removeChild(i)):f.count--,r===null?Gn||fm(h,t.type,t.stateNode):BS(h,r,t.memoizedProps)):r===null&&t.stateNode!==null&&gp(t,t.memoizedProps,l.memoizedProps);break;case 27:li(i,t,r),ui(t),f&512&&(Zt||l===null||Zn(l,l.return)),l!==null&&f&4&&gp(t,t.memoizedProps,l.memoizedProps);break;case 5:if(h=wa,wa=!1,li(i,t,r),wa=h,ui(t),f&512&&(Zt||l===null||Zn(l,l.return)),t.flags&32){i=t.stateNode;try{_o(i,""),dt=!0}catch(ce){$t(t,t.return,ce)}}f&4&&t.stateNode!=null&&(i=t.memoizedProps,gp(t,i,l!==null?l.memoizedProps:i)),f&1024&&(bp=!0);break;case 6:if(li(i,t,r),ui(t),f&4){if(t.stateNode===null)throw Error(a(162));i=t.memoizedProps,r=t.stateNode;try{r.nodeValue=i,dt=!0}catch(ce){$t(t,t.return,ce)}}break;case 3:if(dt=!1,Lf=null,h=ha,ha=Au(i.containerInfo),li(i,t,r),ha=h,ui(t),f&4&&l!==null&&l.memoizedState.isDehydrated)try{el(i.containerInfo)}catch(ce){$t(t,t.return,ce)}bp&&(bp=!1,Ox(t)),dt=!1;break;case 4:f=wa,wa=Gn,l=Ts(),h=ha,ha=Au(t.stateNode.containerInfo),li(i,t,r),ui(t),ha=h,dt&&_u&&(mf=!0),dt=l,wa=f;break;case 12:li(i,t,r),ui(t);break;case 31:li(i,t,r),ui(t),f&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,_f(t,i)));break;case 13:li(i,t,r),ui(t),t.child.flags&8192&&t.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(Sf=de()),f&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,_f(t,i)));break;case 22:h=t.memoizedState!==null,y=l!==null&&l.memoizedState!==null;var D=Gn,H=Zt,te=wa;Gn=D||h,wa=te||h,Zt=H||y,li(i,t,r),Zt=H,wa=te,Gn=D,ui(t),f&8192&&(i=t.stateNode,i._visibility=h?i._visibility&-2:i._visibility|1,!h||l===null||y||Gn||Zt||(i=y||Zt,r=Gn,l=Zt,Gn=h||Gn,Zt=i,Wr(t,2),Gn=r,Zt=l),!h&&wa||Ap(t,h)),f&4&&(i=t.updateQueue,i!==null&&(r=i.retryQueue,r!==null&&(i.retryQueue=null,_f(t,r))));break;case 19:li(i,t,r),ui(t),f&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,_f(t,i)));break;case 30:f&512&&(Zt||l===null||Zn(l,l.return)),f=Ts(),h=_u,y=(r&335544064)===r,D=t.memoizedProps,_u=y&&Qa(D.default,D.update)!=="none",li(i,t,r),ui(t),y&&l!==null&&dt&&(t.flags|=4),_u=h,dt=f;break;case 21:break;case 7:f&512&&(Zt||l===null||Zn(l,l.return)),l&&l.stateNode!==null&&(l.stateNode._fragmentFiber=t);default:li(i,t,r),ui(t)}}function ui(t){var i=t.flags;if(i&2){try{for(var r,l=t.return;l!==null;){if(vx(l)){r=l;break}l=l.return}l=null;for(var f=t.return;f!==null;){if(pp(f)){var h=f.stateNode;l===null?l=[h]:l.push(h)}if(hp(f))break;f=f.return}var y=l;if(r==null)throw Error(a(160));switch(r.tag){case 27:var D=r.stateNode,H=_p(t);ff(t,H,D,y);break;case 5:var te=r.stateNode;r.flags&32&&(_o(te,""),r.flags&=-33);var ce=_p(t);ff(t,ce,te,y);break;case 3:case 4:var Te=r.stateNode.containerInfo,K=_p(t);vp(t,K,Te,y);break;default:throw Error(a(161))}}catch(le){$t(t,t.return,le)}t.flags&=-3}i&4096&&(t.flags&=-4097)}function Ox(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var i=t;Ox(i),i.tag===5&&i.flags&1024&&(i=i.stateNode,$o=!0,i.reset(),$o=!1),t=t.sibling}}function Io(t,i){if(i.subtreeFlags&9270)for(i=i.child;i!==null;)Px(i,t),i=i.sibling;else Tx(i)}function Px(t,i){var r=t.alternate;if(r===null)xp(t,!1);else switch(t.tag){case 3:if(Tp=Na=!1,yx(),Io(i,t),!Na&&!mf){if(t=Ra,t!==null)for(var l=0;l<t.length;l+=3){r=t[l];var f=t[l+1];MS(r,t[l+2]),r=r.ownerDocument.documentElement,r!==null&&r.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+f+")"})}t=i.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Tp=!0}Ra=null;break;case 5:Io(i,t);break;case 4:l=Na,Na=!1,Io(i,t),Na&&(mf=!0),Na=l;break;case 22:t.memoizedState===null&&(r.memoizedState!==null?xp(t,!1):Io(i,t));break;case 30:l=Na,f=yx(),Na=!1,Io(i,t),Na&&(t.flags|=4);var h=t.memoizedProps,y=t.stateNode;i=Ka(h,y),y=Ka(r.memoizedProps,y);var D=Qa(h.default,h.update);D==="none"?i=!1:(h=r.memoizedState,r.memoizedState=null,r=t.child,hi=0,i=Ep(t,r,i,y,D,h,!0),hi!==(h===null?0:h.length)&&(t.flags|=32)),(t.flags&4)!==0&&i?(ko(t,t.memoizedProps.onUpdate),Ra=f):f!==null&&(f.push.apply(f,Ra),Ra=f),Na=(t.flags&32)!==0?!0:l;break;default:Io(i,t)}}function Da(t,i){if(i.subtreeFlags&8772)for(i=i.child;i!==null;)Rx(t,i.alternate,i),i=i.sibling}function Wr(t,i){for(t=t.child;t!==null;){var r=t,l=i;switch(r.tag){case 0:case 11:case 14:case 15:qr(4,r,r.return),Wr(r,l);break;case 1:Zn(r,r.return);var f=r.stateNode;typeof f.componentWillUnmount=="function"&&gx(r,r.return,f),Wr(r,l);break;case 27:(l&2)!==0&&OS(r.stateNode,r.type,r.memoizedProps);case 5:Zn(r,r.return),r.tag!==5&&r.tag!==27||gu(r),Wr(r,l);break;case 6:gu(r);break;case 26:Zn(r,r.return),f=r.stateNode,r.memoizedState!==null||f===null||Zt||f.parentNode.removeChild(f),Wr(r,l);break;case 22:r.memoizedState===null&&Wr(r,l);break;case 30:Zn(r,r.return),Wr(r,l);break;case 7:Zn(r,r.return);default:Wr(r,l)}t=t.sibling}}function pa(t,i,r){for(r=(i.subtreeFlags&8772)!==0?r:r&-2,i=i.child;i!==null;){var l=i.alternate,f=t,h=i,y=h.flags,D=(r&1)!==0;switch(h.tag){case 0:case 11:case 15:pa(f,h,r),mu(4,h);break;case 1:if(pa(f,h,r),l=h,f=l.stateNode,typeof f.componentDidMount=="function")try{f.componentDidMount()}catch(ce){$t(l,l.return,ce)}if(l=h,f=l.updateQueue,f!==null){var H=l.stateNode;try{var te=f.shared.hiddenCallbacks;if(te!==null)for(f.shared.hiddenCallbacks=null,f=0;f<te.length;f++)iv(te[f],H)}catch(ce){$t(l,l.return,ce)}}D&&y&64&&mx(h),Aa(h,h.return);break;case 27:(r&2)!==0&&xx(h);case 5:h.tag!==5&&h.tag!==27||_x(h),pa(f,h,r),D&&l===null&&y&4&&mp(h),Aa(h,h.return);break;case 6:_x(h);break;case 26:H=h.stateNode,h.memoizedState!==null||H===null||Gn||fm(Au(H.ownerDocument),h.type,H),pa(f,h,r),D&&l===null&&y&4&&mp(h),Aa(h,h.return);break;case 12:pa(f,h,r);break;case 31:pa(f,h,r),D&&y&4&&Dx(f,h);break;case 13:pa(f,h,r),D&&y&4&&Lx(f,h);break;case 22:h.memoizedState===null&&pa(f,h,r),Aa(h,h.return);break;case 30:pa(f,h,r),Aa(h,h.return);break;case 7:Aa(h,h.return);default:pa(f,h,r)}i=i.sibling}}function Cp(t,i){var r=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),t=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(t=i.memoizedState.cachePool.pool),t!==r&&(t!=null&&t.refCount++,r!=null&&nu(r))}function wp(t,i){t=null,i.alternate!==null&&(t=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==t&&(i.refCount++,t!=null&&nu(t))}function ta(t,i,r,l){var f=(r&335544064)===r;if(i.subtreeFlags&(f?10262:10256))for(i=i.child;i!==null;)Ix(t,i,r,l),i=i.sibling;else f&&bx(i)}function Ix(t,i,r,l){var f=(r&335544064)===r;f&&i.alternate===null&&i.return!==null&&i.return.alternate!==null&&pf(i);var h=i.flags;switch(i.tag){case 0:case 11:case 15:ta(t,i,r,l),h&2048&&mu(9,i);break;case 1:ta(t,i,r,l);break;case 3:ta(t,i,r,l),f&&Tp&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),h&2048&&(h=null,i.alternate!==null&&(h=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==h&&(i.refCount++,h!=null&&nu(h)));break;case 12:if(h&2048){ta(t,i,r,l),h=i.stateNode;try{var y=i.memoizedProps,D=y.id,H=y.onPostCommit;typeof H=="function"&&H(D,i.alternate===null?"mount":"update",h.passiveEffectDuration,-0)}catch(te){$t(i,i.return,te)}}else ta(t,i,r,l);break;case 31:ta(t,i,r,l);break;case 13:ta(t,i,r,l);break;case 23:break;case 22:y=i.stateNode,D=i.alternate,i.memoizedState!==null?(f&&D!==null&&D.memoizedState===null&&pf(D),y._visibility&2?ta(t,i,r,l):vu(t,i)):(f&&D!==null&&D.memoizedState!==null&&pf(i),y._visibility&2?ta(t,i,r,l):(y._visibility|=2,Fo(t,i,r,l,(i.subtreeFlags&10256)!==0||!1))),h&2048&&Cp(D,i);break;case 24:ta(t,i,r,l),h&2048&&wp(i.alternate,i);break;case 30:f&&(h=i.alternate,h!==null&&(Ca(h.child,!0),Ca(i.child,!0))),ta(t,i,r,l);break;default:ta(t,i,r,l)}}function Fo(t,i,r,l,f){for(f=f&&((i.subtreeFlags&10256)!==0||!1),i=i.child;i!==null;){var h=t,y=i,D=r,H=l,te=y.flags;switch(y.tag){case 0:case 11:case 15:Fo(h,y,D,H,f),mu(8,y);break;case 23:break;case 22:var ce=y.stateNode;y.memoizedState!==null?ce._visibility&2?Fo(h,y,D,H,f):vu(h,y):(ce._visibility|=2,Fo(h,y,D,H,f)),f&&te&2048&&Cp(y.alternate,y);break;case 24:Fo(h,y,D,H,f),f&&te&2048&&wp(y.alternate,y);break;default:Fo(h,y,D,H,f)}i=i.sibling}}function vu(t,i){if(i.subtreeFlags&10256)for(i=i.child;i!==null;){var r=t,l=i,f=l.flags;switch(l.tag){case 22:vu(r,l),f&2048&&Cp(l.alternate,l);break;case 24:vu(r,l),f&2048&&wp(l.alternate,l);break;default:vu(r,l)}i=i.sibling}}var Gs=8192;function Vs(t,i,r){if(t.subtreeFlags&Gs)for(t=t.child;t!==null;)Fx(t,i,r),t=t.sibling}function Fx(t,i,r){switch(t.tag){case 26:Vs(t,i,r),t.flags&Gs&&(t.memoizedState!==null?uA(r,ha,t.memoizedState,t.memoizedProps):(t=t.stateNode,(i&335544128)===i&&XS(r,t)));break;case 5:Vs(t,i,r),t.flags&Gs&&(t=t.stateNode,(i&335544128)===i&&XS(r,t));break;case 3:case 4:var l=ha;ha=Au(t.stateNode.containerInfo),Vs(t,i,r),ha=l;break;case 22:t.memoizedState===null&&(l=t.alternate,l!==null&&l.memoizedState!==null?(l=Gs,Gs=16777216,Vs(t,i,r),Gs=l):Vs(t,i,r));break;case 30:if((t.flags&Gs)!==0&&(l=t.memoizedProps.name,l!=null&&l!=="auto")){var f=t.stateNode;f.paired=null,Di===null&&(Di=new Map),Di.set(l,f)}Vs(t,i,r);break;default:Vs(t,i,r)}}function zx(t){var i=t.alternate;if(i!==null&&(t=i.child,t!==null)){i.child=null;do i=t.sibling,t.sibling=null,t=i;while(t!==null)}}function xu(t){var i=t.deletions;if((t.flags&16)!==0){if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];Vn=l,Hx(l,t)}zx(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Bx(t),t=t.sibling}function Bx(t){switch(t.tag){case 0:case 11:case 15:xu(t),t.flags&2048&&qr(9,t,t.return);break;case 3:xu(t);break;case 12:xu(t);break;case 22:var i=t.stateNode;t.memoizedState!==null&&i._visibility&2&&(t.return===null||t.return.tag!==13)?(i._visibility&=-3,vf(t)):xu(t);break;default:xu(t)}}function vf(t){var i=t.deletions;if((t.flags&16)!==0){if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];Vn=l,Hx(l,t)}zx(t)}for(t=t.child;t!==null;){switch(i=t,i.tag){case 0:case 11:case 15:qr(8,i,i.return),vf(i);break;case 22:r=i.stateNode,r._visibility&2&&(r._visibility&=-3,vf(i));break;default:vf(i)}t=t.sibling}}function Hx(t,i){for(;Vn!==null;){var r=Vn;switch(r.tag){case 0:case 11:case 15:qr(8,r,i);break;case 23:case 22:if(r.memoizedState!==null&&r.memoizedState.cachePool!==null){var l=r.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:nu(r.memoizedState.cache)}if(l=r.child,l!==null)l.return=r,Vn=l;else e:for(r=t;Vn!==null;){l=Vn;var f=l.sibling,h=l.return;if(wx(l),l===r){Vn=null;break e}if(f!==null){f.return=h,Vn=f;break e}Vn=h}}}var aT={getCacheForType:function(t){var i=Wn(Rn),r=i.data.get(t);return r===void 0&&(r=t(),i.data.set(t,r)),r},cacheSignal:function(){return Wn(Rn).controller.signal}},rT=typeof WeakMap=="function"?WeakMap:Map,Wt=0,rn=null,Nt=null,Ut=0,Jt=0,Li=null,Yr=!1,zo=!1,Np=!1,sr=0,En=0,jr=0,ks=0,xf=0,Ui=0,Bo=0,Su=null,mi=null,Dp=!1,Sf=0,Gx=0,yf=1/0,Mf=null,Zr=null,gn=0,ma=null,Xs=null,La=0,Lp=0,Up=null,Vx=null,Ho=null,Go=null,Vo=null,yu=0,Ef=null;function Oi(){return(Wt&2)!==0&&Ut!==0?Ut&-Ut:Re.T!==null?kp():Xl()}function kx(){if(Ui===0)if((Ut&536870912)===0||Ct){var t=Ri;Ri<<=1,(Ri&3932160)===0&&(Ri=262144),Ui=t}else Ui=536870912;return t=Yn.current,t!==null&&(t.flags|=32),Ui}function ko(t,i){if(i!=null){var r=t.stateNode,l=r.ref;l===null&&(l=r.ref=ES(Ka(t.memoizedProps,r))),Go===null&&(Go=[]),Go.push(i.bind(null,l))}}function gi(t,i,r){(t===rn&&(Jt===2||Jt===9)||t.cancelPendingCommit!==null)&&(Xo(t,0),Kr(t,Ut,Ui,!1)),Nr(t,r),((Wt&2)===0||t!==rn)&&(t===rn&&((Wt&2)===0&&(ks|=r),En===4&&Kr(t,Ut,Ui,!1)),Ua(t))}function Xx(t,i,r){if((Wt&6)!==0)throw Error(a(327));var l=!r&&(i&127)===0&&(i&t.expiredLanes)===0||wr(t,i),f=l?lT(t,i):Pp(t,i,!0),h=l;do{if(f===0){zo&&!l&&Kr(t,i,0,!1);break}else{if(r=t.current.alternate,h&&!sT(r)){f=Pp(t,i,!1),h=!1;continue}if(f===2){if(h=i,t.errorRecoveryDisabledLanes&h)var y=0;else y=t.pendingLanes&-536870913,y=y!==0?y:y&536870912?536870912:0;if(y!==0){i=y;e:{var D=t;f=Su;var H=D.current.memoizedState.isDehydrated;if(H&&(Xo(D,y).flags|=256),y=Pp(D,y,!1),y!==2&&y!==6){if(Np&&!H){D.errorRecoveryDisabledLanes|=h,ks|=h,f=4;break e}h=mi,mi=f,h!==null&&(mi===null?mi=h:mi.push.apply(mi,h))}f=y}if(h=!1,f!==2)continue}}if(f===1){Xo(t,0),Kr(t,i,0,!0);break}e:{switch(l=t,h=f,h){case 0:case 1:throw Error(a(345));case 4:if((i&4194048)!==i&&(i&62914560)!==i)break;case 6:Kr(l,i,Ui,!Yr);break e;case 2:mi=null;break;case 3:case 5:break;default:throw Error(a(329))}if((i&62914560)===i&&(f=Sf+300-de(),10<f)){if(Kr(l,i,Ui,!Yr),co(l,0,!0)!==0)break e;La=i,l.timeoutHandle=em(qx.bind(null,l,r,mi,Mf,Dp,i,Ui,ks,Bo,Yr,h,"Throttled",-0,0),f);break e}qx(l,r,mi,Mf,Dp,i,Ui,ks,Bo,Yr,h,null,-0,0)}}break}while(!0);Ua(t)}function qx(t,i,r,l,f,h,y,D,H,te,ce,Te,K,le){t.timeoutHandle=-1;var Xe=i.subtreeFlags,tt=(h&335544064)===h;if(Te=null,(tt||Xe&8192||(Xe&16785408)===16785408)&&(Te={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ea},Di=null,Fx(i,h,Te),tt&&(Xe=Te,tt=t.containerInfo,tt=(tt.nodeType===9?tt:tt.ownerDocument).__reactViewTransition,tt!=null&&(Xe.count++,Xe.waitingForViewTransition=!0,Xe=wu.bind(Xe),tt.finished.then(Xe,Xe))),Xe=(h&62914560)===h?Sf-de():(h&4194048)===h?Gx-de():0,Xe=cA(Te,Xe),Xe!==null)){La=h,t.cancelPendingCommit=Xe($x.bind(null,t,i,h,r,l,f,y,D,H,te,ce,Te,null,K,le)),Kr(t,h,y,!te);return}$x(t,i,h,r,l,f,y,D,H,te,ce,Te)}function sT(t){for(var i=t;;){var r=i.tag;if((r===0||r===11||r===15)&&i.flags&16384&&(r=i.updateQueue,r!==null&&(r=r.stores,r!==null)))for(var l=0;l<r.length;l++){var f=r[l],h=f.getSnapshot;f=f.value;try{if(!wi(h(),f))return!1}catch{return!1}}if(r=i.child,i.subtreeFlags&16384&&r!==null)r.return=i,i=r;else{if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Kr(t,i,r,l){i=Hl(t,i),i&=~xf,i&=~ks,t.suspendedLanes|=i,t.pingedLanes&=~i,l&&(t.warmLanes|=i),l=t.expirationTimes;for(var f=i;0<f;){var h=31-Ke(f),y=1<<h;l[h]=-1,f&=~y}r!==0&&Gl(t,r,i)}function bf(){return(Wt&6)===0?(Mu(0),!1):!0}function Op(){if(Nt!==null){if(Jt===0)var t=Nt.return;else t=Nt,er=Ds=null,Vh(t),No=null,ru=0,t=Nt;for(;t!==null;)px(t.alternate,t),t=t.return;Nt=null}}function Xo(t,i){var r=t.timeoutHandle;return r!==-1&&(t.timeoutHandle=-1,NT(r)),r=t.cancelPendingCommit,r!==null&&(t.cancelPendingCommit=null,r()),La=0,Op(),rn=t,Nt=r=Ja(t.current,null),Ut=i,Jt=0,Li=null,Yr=!1,zo=wr(t,i),Np=!1,Bo=Ui=xf=ks=jr=En=0,mi=Su=null,Dp=!1,sr=Hl(t,i),Dc(),r}function Wx(t,i){yt=null,Re.H=nf,i===wo||i===Vc?(i=$_(),Jt=3):i===wh?(i=$_(),Jt=4):Jt=i===ip?8:i!==null&&typeof i=="object"&&typeof i.then=="function"?6:1,Li=i,Nt===null&&(En=1,af(t,Qi(i,t.current)))}function Yx(){var t=Yn.current;return t===null?!0:(Ut&4194048)===Ut?ti===null:(Ut&62914560)===Ut||(Ut&536870912)!==0?t===ti:!1}function jx(){var t=Re.H;return Re.H=nf,t===null?nf:t}function Zx(){var t=Re.A;return Re.A=aT,t}function Tf(){En=4,Yr||(Ut&4194048)!==Ut&&Yn.current!==null||(zo=!0),(jr&134217727)===0&&(ks&134217727)===0||rn===null||Kr(rn,Ut,Ui,!1)}function Pp(t,i,r){var l=Wt;Wt|=2;var f=jx(),h=Zx();(rn!==t||Ut!==i)&&(Mf=null,Xo(t,i)),i=!1;var y=En;e:do try{if(Jt!==0&&Nt!==null){var D=Nt,H=Li;switch(Jt){case 8:Op(),y=6;break e;case 3:case 2:case 9:case 6:Yn.current===null&&(i=!0);var te=Jt;if(Jt=0,Li=null,qo(t,D,H,te),r&&zo){y=0;break e}break;default:te=Jt,Jt=0,Li=null,qo(t,D,H,te)}}oT(),y=En;break}catch(ce){Wx(t,ce)}while(!0);return i&&t.shellSuspendCounter++,er=Ds=null,Wt=l,Re.H=f,Re.A=h,Nt===null&&(rn=null,Ut=0,Dc()),y}function oT(){for(;Nt!==null;)Kx(Nt)}function lT(t,i){var r=Wt;Wt|=2;var l=jx(),f=Zx();rn!==t||Ut!==i?(Mf=null,yf=de()+500,Xo(t,i)):zo=wr(t,i);e:do try{if(Jt!==0&&Nt!==null){i=Nt;var h=Li;t:switch(Jt){case 1:Jt=0,Li=null,qo(t,i,h,1);break;case 2:case 9:if(Q_(h)){Jt=0,Li=null,Qx(i);break}i=function(){Jt!==2&&Jt!==9||rn!==t||(Jt=7),Ua(t)},h.then(i,i);break e;case 3:Jt=7;break e;case 4:Jt=5;break e;case 7:Q_(h)?(Jt=0,Li=null,Qx(i)):(Jt=0,Li=null,qo(t,i,h,7));break;case 5:var y=null;switch(Nt.tag){case 26:y=Nt.memoizedState;case 5:case 27:var D=Nt;if(y?VS(y):D.stateNode.complete){Jt=0,Li=null;var H=D.sibling;if(H!==null)Nt=H;else{var te=D.return;te!==null?(Nt=te,Af(te)):Nt=null}break t}}Jt=0,Li=null,qo(t,i,h,5);break;case 6:Jt=0,Li=null,qo(t,i,h,6);break;case 8:Op(),En=6;break e;default:throw Error(a(462))}}uT();break}catch(ce){Wx(t,ce)}while(!0);return er=Ds=null,Re.H=l,Re.A=f,Wt=r,Nt!==null?0:(rn=null,Ut=0,Dc(),En)}function uT(){for(;Nt!==null&&!Ce();)Kx(Nt)}function Kx(t){var i=dx(t.alternate,t,sr);t.memoizedProps=t.pendingProps,i===null?Af(t):Nt=i}function Qx(t){var i=t,r=i.alternate;switch(i.tag){case 15:case 0:i=rx(r,i,i.pendingProps,i.type,void 0,Ut);break;case 11:i=rx(r,i,i.pendingProps,i.type.render,i.ref,Ut);break;case 5:Vh(i);var l=i;l===Hn&&(Ct?(Fc(l),l.tag===5&&l.stateNode!=null&&(ln=l.stateNode)):(Fc(l),Ct=!0));default:px(r,i),i=Nt=H_(i,sr),i=dx(r,i,sr)}t.memoizedProps=t.pendingProps,i===null?Af(t):Nt=i}function qo(t,i,r,l){er=Ds=null,Vh(i),No=null,ru=0;var f=i.return;try{if(Kb(t,f,i,r,Ut)){En=1,af(t,Qi(r,t.current)),Nt=null;return}}catch(h){if(f!==null)throw Nt=f,h;En=1,af(t,Qi(r,t.current)),Nt=null;return}i.flags&32768?(Ct||l===1?t=!0:zo||(Ut&536870912)!==0?t=!1:(Yr=t=!0,(l===2||l===9||l===3||l===6)&&(l=Yn.current,l!==null&&l.tag===13&&(l.flags|=16384))),Jx(i,t)):Af(i)}function Af(t){var i=t;do{if((i.flags&32768)!==0){Jx(i,Yr);return}t=i.return;var r=eT(i.alternate,i,sr);if(r!==null){Nt=r;return}if(i=i.sibling,i!==null){Nt=i;return}Nt=i=t}while(i!==null);En===0&&(En=5)}function Jx(t,i){do{var r=tT(t.alternate,t);if(r!==null){r.flags&=32767,Nt=r;return}if(r=t.return,r!==null&&(r.flags|=32768,r.subtreeFlags=0,r.deletions=null),!i&&(t=t.sibling,t!==null)){Nt=t;return}Nt=t=r}while(t!==null);En=6,Nt=null}function $x(t,i,r,l,f,h,y,D,H,te,ce,Te){t.cancelPendingCommit=null;do Rf();while(gn!==0);if((Wt&6)!==0)throw Error(a(327));if(i!==null){if(i===t.current)throw Error(a(177));t===rn&&(Nt=rn=null,Ut=0),Xs=i,ma=t,La=r,Up=f,Vx=l,cT(t,i,r,y,D,H,Te)}}function cT(t,i,r,l,f,h,y){var D=i.lanes|i.childLanes;if(Lp=D,D|=gh,po(t,r,D,l,f,h),Go=null,(r&335544064)===r?(Vo=zb(t),l=10262):(Vo=null,l=10256),(i.subtreeFlags&l)!==0||(i.flags&l)!==0?(t.callbackNode=null,t.callbackPriority=0,gT(ve,function(){return Bp(),null})):(t.callbackNode=null,t.callbackPriority=0),df=!1,l=(i.flags&13878)!==0,(i.subtreeFlags&13878)!==0||l){l=Re.T,Re.T=null,f=Ve.p,Ve.p=2,h=Wt,Wt|=4;try{nT(t,i,r)}finally{Wt=h,Ve.p=f,Re.T=l}}gn=1,df?Ho=IT(y,t.containerInfo,Vo,Ip,Fp,dT,zp,Bp,fT):(Ip(),Fp(),zp())}function fT(t){if(gn!==0){var i=ma.onRecoverableError;i(t,{componentStack:null})}}function dT(){gn===3&&(gn=0,Px(Xs,ma),gn=4)}function Ip(){if(gn===1){gn=0;var t=ma,i=Xs,r=La,l=(i.flags&13878)!==0;if((i.subtreeFlags&13878)!==0||l){l=Re.T,Re.T=null;var f=Ve.p;Ve.p=2;var h=Wt;Wt|=4;try{_u=mf=!1,Ux(i,t,r),r=Qp;var y=N_(t.containerInfo),D=r.focusedElem,H=r.selectionRange;if(y!==D&&D&&D.ownerDocument&&w_(D.ownerDocument.documentElement,D)){if(H!==null&&fh(D)){var te=H.start,ce=H.end;if(ce===void 0&&(ce=te),"selectionStart"in D)D.selectionStart=te,D.selectionEnd=Math.min(ce,D.value.length);else{var Te=D.ownerDocument||document,K=Te&&Te.defaultView||window;if(K.getSelection){var le=K.getSelection(),Xe=D.textContent.length,tt=Math.min(H.start,Xe),Mt=H.end===void 0?tt:Math.min(H.end,Xe);!le.extend&&tt>Mt&&(y=Mt,Mt=tt,tt=y);var ee=C_(D,tt),Y=C_(D,Mt);if(ee&&Y&&(le.rangeCount!==1||le.anchorNode!==ee.node||le.anchorOffset!==ee.offset||le.focusNode!==Y.node||le.focusOffset!==Y.offset)){var ie=Te.createRange();ie.setStart(ee.node,ee.offset),le.removeAllRanges(),tt>Mt?(le.addRange(ie),le.extend(Y.node,Y.offset)):(ie.setEnd(Y.node,Y.offset),le.addRange(ie))}}}}for(Te=[],le=D;le=le.parentNode;)le.nodeType===1&&Te.push({element:le,left:le.scrollLeft,top:le.scrollTop});for(typeof D.focus=="function"&&D.focus(),D=0;D<Te.length;D++){var be=Te[D];be.element.scrollLeft=be.left,be.element.scrollTop=be.top}}$o=!!Kp,Qp=Kp=null}finally{Wt=h,Ve.p=f,Re.T=l}}t.current=i,gn=2}}function Fp(){if(gn===2){gn=0;var t=ma,i=Xs,r=(i.flags&8772)!==0;if((i.subtreeFlags&8772)!==0||r){r=Re.T,Re.T=null;var l=Ve.p;Ve.p=2;var f=Wt;Wt|=4;try{Rx(t,i.alternate,i)}finally{Wt=f,Ve.p=l,Re.T=r}}gn=3}}function zp(){if(gn===4||gn===3){gn=0;var t=Ho;Ho=null,Pe();var i=ma,r=Xs,l=La,f=Vx,h=(l&335544064)===l?10262:10256;if((r.subtreeFlags&h)!==0||(r.flags&h)!==0?gn=5:(gn=0,Xs=ma=null,eS(i,i.pendingLanes)),h=i.pendingLanes,h===0&&(Zr=null),mo(l),r=r.stateNode,ot&&typeof ot.onCommitFiberRoot=="function")try{ot.onCommitFiberRoot(nt,r,void 0,(r.current.flags&128)===128)}catch{}if(f!==null){r=Re.T,h=Ve.p,Ve.p=2,Re.T=null;try{for(var y=i.onRecoverableError,D=0;D<f.length;D++){var H=f[D];y(H.value,{componentStack:H.stack})}}finally{Re.T=r,Ve.p=h}}if(f=Go,y=Vo,Vo=null,f!==null&&(Go=null,y===null&&(y=[]),t!==null))for(H=0;H<f.length;H++)r=(0,f[H])(y),r!==void 0&&t.finished.finally(r);(La&3)!==0&&Rf(),Ua(i),h=i.pendingLanes,(l&261930)!==0&&(h&42)!==0?i===Ef?yu++:(yu=0,Ef=i):(yu=0,Ef=null),Mu(0)}}function eS(t,i){(t.pooledCacheLanes&=i)===0&&(i=t.pooledCache,i!=null&&(t.pooledCache=null,nu(i)))}function Rf(){return Ho!==null&&(Ho.skipTransition(),Ho=null),Ip(),Fp(),zp(),Bp()}function Bp(){if(gn!==5)return!1;var t=ma,i=Lp;Lp=0;var r=mo(La),l=Re.T,f=Ve.p;try{Ve.p=32>r?32:r,Re.T=null,r=Up,Up=null;var h=ma,y=La;if(gn=0,Xs=ma=null,La=0,(Wt&6)!==0)throw Error(a(331));var D=Wt;if(Wt|=4,Bx(h.current),Ix(h,h.current,y,r),Wt=D,Mu(0,!1),ot&&typeof ot.onPostCommitFiberRoot=="function")try{ot.onPostCommitFiberRoot(nt,h)}catch{}return!0}finally{Ve.p=f,Re.T=l,eS(t,i)}}function tS(t,i,r){i=Qi(r,i),i=np(t.stateNode,i,2),t=Gr(t,i,2),t!==null&&(Nr(t,2),Ua(t))}function $t(t,i,r){if(t.tag===3)tS(t,t,r);else for(;i!==null;){if(i.tag===3){tS(i,t,r);break}else if(i.tag===1){var l=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(Zr===null||!Zr.has(l))){t=Qi(r,t),r=Qv(2),l=Gr(i,r,2),l!==null&&(Jv(r,l,i,t),Nr(l,2),Ua(l));break}}i=i.return}}function Hp(t,i,r){var l=t.pingCache;if(l===null){l=t.pingCache=new rT;var f=new Set;l.set(i,f)}else f=l.get(i),f===void 0&&(f=new Set,l.set(i,f));f.has(r)||(Np=!0,f.add(r),t=hT.bind(null,t,i,r),i.then(t,t))}function hT(t,i,r){var l=t.pingCache;l!==null&&l.delete(i),t.pingedLanes|=t.suspendedLanes&r,t.warmLanes&=~r,rn===t&&(Ut&r)===r&&((En===4||En===3&&(Ut&62914560)===Ut&&300>de()-Sf)&&(Wt&2)===0?Xo(t,0):xf|=r,Bo===Ut&&(Bo=0)),Ua(t)}function nS(t,i){i===0&&(i=fo()),t=Cs(t,i),t!==null&&(Nr(t,i),Ua(t))}function pT(t){var i=t.memoizedState,r=0;i!==null&&(r=i.retryLane),nS(t,r)}function mT(t,i){var r=0;switch(t.tag){case 31:case 13:var l=t.stateNode,f=t.memoizedState;f!==null&&(r=f.retryLane);break;case 19:l=t.stateNode;break;case 22:l=t.stateNode._retryCache;break;default:throw Error(a(314))}l!==null&&l.delete(i),nS(t,r)}function gT(t,i){return Se(t,i)}var Wo=null,Yo=null,Gp=!1,Cf=!1,Vp=!1,Qr=0;function Ua(t){t!==Yo&&t.next===null&&(Yo===null?Wo=Yo=t:Yo=Yo.next=t),Cf=!0,Gp||(Gp=!0,vT())}function Mu(t,i){if(!Vp&&Cf){Vp=!0;do for(var r=!1,l=Wo;l!==null;){if(t!==0){var f=l.pendingLanes;if(f===0)var h=0;else{var y=l.suspendedLanes,D=l.pingedLanes;h=(1<<31-Ke(42|t)+1)-1,h&=f&~(y&~D),h=h&201326741?h&201326741|1:h?h|2:0}h!==0&&(r=!0,sS(l,h))}else h=Ut,h=co(l,l===rn?h:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(h&3)===0||wr(l,h)||(r=!0,sS(l,h));l=l.next}while(r);Vp=!1}}function _T(){iS()}function iS(){Cf=Gp=!1;var t=0;Qr!==0&&wT()&&(t=Qr);for(var i=de(),r=null,l=Wo;l!==null;){var f=l.next,h=aS(l,i);h===0?(l.next=null,r===null?Wo=f:r.next=f,f===null&&(Yo=r)):(r=l,(t!==0||(h&3)!==0)&&(Cf=!0)),l=f}gn!==0&&gn!==5||Mu(t),Qr!==0&&(Qr=0)}function aS(t,i){for(var r=t.suspendedLanes,l=t.pingedLanes,f=t.expirationTimes,h=t.pendingLanes&-62914561;0<h;){var y=31-Ke(h),D=1<<y,H=f[y];H===-1?((D&r)===0||(D&l)!==0)&&(f[y]=Ya(D,i)):H<=i&&(t.expiredLanes|=D),h&=~D}if(i=rn,r=Ut,r=co(t,t===i?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),l=t.callbackNode,r===0||t===i&&(Jt===2||Jt===9)||t.cancelPendingCommit!==null)return l!==null&&l!==null&&ge(l),t.callbackNode=null,t.callbackPriority=0;if((r&3)===0||wr(t,r)){if(i=r&-r,i===t.callbackPriority)return i;switch(l!==null&&ge(l),mo(r)){case 2:case 8:r=X;break;case 32:r=ve;break;case 268435456:r=ze;break;default:r=ve}return l=rS.bind(null,t),r=Se(r,l),t.callbackPriority=i,t.callbackNode=r,i}return l!==null&&l!==null&&ge(l),t.callbackPriority=2,t.callbackNode=null,2}function rS(t,i){if(gn!==0&&gn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var r=t.callbackNode;if(Rf()&&t.callbackNode!==r)return null;var l=Ut;return l=co(t,t===rn?l:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),l===0?null:(Xx(t,l,i),aS(t,de()),t.callbackNode!=null&&t.callbackNode===r?rS.bind(null,t):null)}function sS(t,i){if(Rf())return null;Xx(t,i,!0)}function vT(){DT(function(){(Wt&6)!==0?Se(Oe,_T):iS()})}function kp(){if(Qr===0){var t=Os;t===0&&(t=hn,hn<<=1,(hn&261888)===0&&(hn=256)),Qr=t}return Qr}function oS(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Ec(t)}function xT(t,i,r,l,f){if(i==="submit"&&r&&r.stateNode===f){var h=oS((f[qn]||null).action),y=l.submitter;y&&(i=(i=y[qn]||null)?oS(i.formAction):y.getAttribute("formAction"),i!==null&&(h=i,y=null));var D=new Rc("action","action",null,l,f);t.push({event:D,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(Qr!==0){var H=new FormData(f,y);Qh(r,{pending:!0,data:H,method:f.method,action:h},null,H)}}else typeof h=="function"&&(D.preventDefault(),H=new FormData(f,y),Qh(r,{pending:!0,data:H,method:f.method,action:h},h,H))},currentTarget:f}]})}}for(var Xp=0;Xp<mh.length;Xp++){var qp=mh[Xp],ST=qp.toLowerCase(),yT=qp[0].toUpperCase()+qp.slice(1);fa(ST,"on"+yT)}fa(U_,"onAnimationEnd"),fa(O_,"onAnimationIteration"),fa(P_,"onAnimationStart"),fa("dblclick","onDoubleClick"),fa("focusin","onFocus"),fa("focusout","onBlur"),fa(Nb,"onTransitionRun"),fa(Db,"onTransitionStart"),fa(Lb,"onTransitionCancel"),fa(I_,"onTransitionEnd"),mn("onMouseEnter",["mouseout","mouseover"]),mn("onMouseLeave",["mouseout","mouseover"]),mn("onPointerEnter",["pointerout","pointerover"]),mn("onPointerLeave",["pointerout","pointerover"]),It("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),It("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),It("onBeforeInput",["compositionend","keypress","textInput","paste"]),It("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),It("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),It("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Eu="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),MT=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Eu));function lS(t,i){i=(i&4)!==0;for(var r=0;r<t.length;r++){var l=t[r],f=l.event;l=l.listeners;e:{var h=void 0;if(i)for(var y=l.length-1;0<=y;y--){var D=l[y],H=D.instance,te=D.currentTarget;if(D=D.listener,H!==h&&f.isPropagationStopped())break e;h=D,f.currentTarget=te;try{h(f)}catch(ce){Nc(ce)}f.currentTarget=null,h=H}else for(y=0;y<l.length;y++){if(D=l[y],H=D.instance,te=D.currentTarget,D=D.listener,H!==h&&f.isPropagationStopped())break e;h=D,f.currentTarget=te;try{h(f)}catch(ce){Nc(ce)}f.currentTarget=null,h=H}}}}function Dt(t,i){var r=i[W];r===void 0&&(r=i[W]=new Set);var l=t+"__bubble";r.has(l)||(uS(i,t,2,!1),r.add(l))}function Wp(t,i,r){var l=0;i&&(l|=4),uS(r,t,l,i)}var wf="_reactListening"+Math.random().toString(36).slice(2);function Yp(t){if(!t[wf]){t[wf]=!0,pn.forEach(function(r){r!=="selectionchange"&&(MT.has(r)||Wp(r,!1,t),Wp(r,!0,t))});var i=t.nodeType===9?t:t.ownerDocument;i===null||i[wf]||(i[wf]=!0,Wp("selectionchange",!1,i))}}function uS(t,i,r,l){switch(JS(i)){case 2:var f=pA;break;case 8:f=mA;break;default:f=hm}r=f.bind(null,i,r,t),f=void 0,!th||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(f=!0),l?f!==void 0?t.addEventListener(i,r,{capture:!0,passive:f}):t.addEventListener(i,r,!0):f!==void 0?t.addEventListener(i,r,{passive:f}):t.addEventListener(i,r,!1)}function jp(t,i,r,l,f){var h=l;if((i&1)===0&&(i&2)===0&&l!==null)e:for(;;){if(l===null)return;var y=l.tag;if(y===3||y===4){var D=l.stateNode.containerInfo;if(D===f)break;if(y===4)for(y=l.return;y!==null;){var H=y.tag;if((H===3||H===4)&&y.stateNode.containerInfo===f)return;y=y.return}for(;D!==null;){if(y=ke(D),y===null)return;if(H=y.tag,H===5||H===6||H===26||H===27){l=h=y;continue e}D=D.parentNode}}l=l.return}u_(function(){var te=h,ce=$d(r),Te=[];e:{var K=F_.get(t);if(K!==void 0){var le=Rc,Xe=t;switch(t){case"keypress":if(Tc(r)===0)break e;case"keydown":case"keyup":le=sb;break;case"focusin":Xe="focus",le=rh;break;case"focusout":Xe="blur",le=rh;break;case"beforeblur":case"afterblur":le=rh;break;case"click":if(r.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":le=d_;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":le=j1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":le=fb;break;case U_:case O_:case P_:le=Q1;break;case I_:le=hb;break;case"scroll":case"scrollend":le=W1;break;case"wheel":le=mb;break;case"copy":case"cut":case"paste":le=$1;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":le=p_;break;case"submit":le=ub;break;case"toggle":case"beforetoggle":le=_b}var tt=(i&4)!==0,Mt=!tt&&(t==="scroll"||t==="scrollend"),ee=tt?K!==null?K+"Capture":null:K;tt=[];for(var Y=te,ie;Y!==null;){var be=Y;if(ie=be.stateNode,be=be.tag,be!==5&&be!==26&&be!==27||ie===null||ee===null||(be=ql(Y,ee),be!=null&&tt.push(bu(Y,be,ie))),Mt)break;Y=Y.return}0<tt.length&&(K=new le(K,Xe,null,r,ce),Te.push({event:K,listeners:tt}))}}if((i&7)===0){e:{if(le=t==="mouseover"||t==="pointerover",K=t==="mouseout"||t==="pointerout",le&&r!==Jd&&(Xe=r.relatedTarget||r.fromElement)&&(ke(Xe)||Xe[L]))break e;(K||le)&&(Xe=ce.window===ce?ce:(le=ce.ownerDocument)?le.defaultView||le.parentWindow:window,K?(le=r.relatedTarget||r.toElement,K=te,le=le?ke(le):null,le!==null&&(Mt=u(le),tt=le.tag,le!==Mt||tt!==5&&tt!==27&&tt!==6)&&(le=null)):(K=null,le=te),K!==le&&(tt=d_,be="onMouseLeave",ee="onMouseEnter",Y="mouse",(t==="pointerout"||t==="pointerover")&&(tt=p_,be="onPointerLeave",ee="onPointerEnter",Y="pointer"),Mt=K==null?Xe:ct(K),ie=le==null?Xe:ct(le),Xe=new tt(be,Y+"leave",K,r,ce),Xe.target=Mt,Xe.relatedTarget=ie,be=null,ke(ce)===te&&(tt=new tt(ee,Y+"enter",le,r,ce),tt.target=ie,tt.relatedTarget=Mt,be=tt),Mt=be,tt=K&&le?F(K,le,ET):null,K!==null&&cS(Te,Xe,K,tt,!1),le!==null&&Mt!==null&&cS(Te,Mt,le,tt,!0)))}e:{if(K=te?ct(te):window,le=K.nodeName&&K.nodeName.toLowerCase(),le==="select"||le==="input"&&K.type==="file")var Qe=M_;else if(S_(K))if(E_)Qe=Rb;else{Qe=Tb;var Ot=bb}else le=K.nodeName,!le||le.toLowerCase()!=="input"||K.type!=="checkbox"&&K.type!=="radio"?te&&Qd(te.elementType)&&(Qe=M_):Qe=Ab;if(Qe&&(Qe=Qe(t,te))){y_(Te,Qe,r,ce);break e}Ot&&Ot(t,K,te)}switch(Ot=te?ct(te):window,t){case"focusin":(S_(Ot)||Ot.contentEditable==="true")&&(yo=Ot,dh=te,$l=null);break;case"focusout":$l=dh=yo=null;break;case"mousedown":hh=!0;break;case"contextmenu":case"mouseup":case"dragend":hh=!1,D_(Te,r,ce);break;case"selectionchange":if(wb)break;case"keydown":case"keyup":D_(Te,r,ce)}var at;if(oh)e:{switch(t){case"compositionstart":var ft="onCompositionStart";break e;case"compositionend":ft="onCompositionEnd";break e;case"compositionupdate":ft="onCompositionUpdate";break e}ft=void 0}else So?v_(t,r)&&(ft="onCompositionEnd"):t==="keydown"&&r.keyCode===229&&(ft="onCompositionStart");ft&&(m_&&r.locale!=="ko"&&(So||ft!=="onCompositionStart"?ft==="onCompositionEnd"&&So&&(at=c_()):(Lr=ce,nh="value"in Lr?Lr.value:Lr.textContent,So=!0)),Ot=Nf(te,ft),0<Ot.length&&(ft=new h_(ft,t,null,r,ce),Te.push({event:ft,listeners:Ot}),at?ft.data=at:(at=x_(r),at!==null&&(ft.data=at)))),(at=xb?Sb(t,r):yb(t,r))&&(ft=Nf(te,"onBeforeInput"),0<ft.length&&(Ot=new h_("onBeforeInput","beforeinput",null,r,ce),Te.push({event:Ot,listeners:ft}),Ot.data=at)),xT(Te,t,te,r,ce)}lS(Te,i)})}function bu(t,i,r){return{instance:t,listener:i,currentTarget:r}}function Nf(t,i){for(var r=i+"Capture",l=[];t!==null;){var f=t,h=f.stateNode;if(f=f.tag,f!==5&&f!==26&&f!==27||h===null||(f=ql(t,r),f!=null&&l.unshift(bu(t,f,h)),f=ql(t,i),f!=null&&l.push(bu(t,f,h))),t.tag===3)return l;t=t.return}return[]}function ET(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function cS(t,i,r,l,f){for(var h=i._reactName,y=[];r!==null&&r!==l;){var D=r,H=D.alternate,te=D.stateNode;if(D=D.tag,H!==null&&H===l)break;D!==5&&D!==26&&D!==27||te===null||(H=te,f?(te=ql(r,h),te!=null&&y.unshift(bu(r,te,H))):f||(te=ql(r,h),te!=null&&y.push(bu(r,te,H)))),r=r.return}y.length!==0&&t.push({event:i,listeners:y})}var bT=/\r\n?/g,TT=/\u0000|\uFFFD/g;function fS(t){return(typeof t=="string"?t:""+t).replace(bT,`
`).replace(TT,"")}function dS(t,i){return i=fS(i),fS(t)===i}function en(t,i,r,l,f,h){switch(r){case"children":if(typeof l=="string")i==="body"||i==="textarea"&&l===""||_o(t,l);else if(typeof l=="number"||typeof l=="bigint")i!=="body"&&_o(t,""+l);else return;break;case"className":Yi(t,"class",l);break;case"tabIndex":Yi(t,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":Yi(t,r,l);break;case"style":o_(t,l,h);return;case"data":if(i!=="object"){Yi(t,"data",l);break}case"src":case"href":if(l===""&&(i!=="a"||r!=="href")){t.removeAttribute(r);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){t.removeAttribute(r);break}l=Ec(l),t.setAttribute(r,l);break;case"action":case"formAction":if(typeof l=="function"){t.setAttribute(r,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof h=="function"&&(r==="formAction"?(i!=="input"&&en(t,i,"name",f.name,f,null),en(t,i,"formEncType",f.formEncType,f,null),en(t,i,"formMethod",f.formMethod,f,null),en(t,i,"formTarget",f.formTarget,f,null)):(en(t,i,"encType",f.encType,f,null),en(t,i,"method",f.method,f,null),en(t,i,"target",f.target,f,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){t.removeAttribute(r);break}l=Ec(l),t.setAttribute(r,l);break;case"onClick":l!=null&&(t.onclick=Ea);return;case"onScroll":l!=null&&Dt("scroll",t);return;case"onScrollEnd":l!=null&&Dt("scrollend",t);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(a(61));if(r=l.__html,r!=null){if(f.children!=null)throw Error(a(60));h?.__html!==r&&(t.innerHTML=r)}}break;case"multiple":t.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":t.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){t.removeAttribute("xlink:href");break}r=Ec(l),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",r);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(r,l):t.removeAttribute(r);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(r,""):t.removeAttribute(r);break;case"capture":case"download":l===!0?t.setAttribute(r,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(r,l):t.removeAttribute(r);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?t.setAttribute(r,l):t.removeAttribute(r);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?t.removeAttribute(r):t.setAttribute(r,l);break;case"popover":Dt("beforetoggle",t),Dt("toggle",t),Ci(t,"popover",l);break;case"xlinkActuate":xt(t,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":xt(t,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":xt(t,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":xt(t,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":xt(t,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":xt(t,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":xt(t,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":xt(t,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":xt(t,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":Ci(t,"is",l);break;case"innerText":case"textContent":return;default:if(!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")r=X1.get(r)||r,Ci(t,r,l);else return}dt=!0}function Zp(t,i,r,l,f,h){switch(r){case"style":o_(t,l,h);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(a(61));if(r=l.__html,r!=null){if(f.children!=null)throw Error(a(60));h?.__html!==r&&(t.innerHTML=r)}}break;case"children":if(typeof l=="string")_o(t,l);else if(typeof l=="number"||typeof l=="bigint")_o(t,""+l);else return;break;case"onScroll":l!=null&&Dt("scroll",t);return;case"onScrollEnd":l!=null&&Dt("scrollend",t);return;case"onClick":l!=null&&(t.onclick=Ea);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Qt.hasOwnProperty(r))e:{if(r[0]==="o"&&r[1]==="n"&&(f=r.endsWith("Capture"),h=r.slice(2,f?r.length-7:void 0),i=t[qn]||null,i=i!=null?i[r]:null,typeof i=="function"&&t.removeEventListener(h,i,f),typeof l=="function")){typeof i!="function"&&i!==null&&(r in t?t[r]=null:t.hasAttribute(r)&&t.removeAttribute(r)),t.addEventListener(h,l,f);break e}dt=!0,r in t?t[r]=l:l===!0?t.setAttribute(r,""):Ci(t,r,l)}return}dt=!0}function Kn(t,i,r){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Dt("error",t),Dt("load",t);var l=!1,f=!1,h;for(h in r)if(r.hasOwnProperty(h)){var y=r[h];if(y!=null)switch(h){case"src":l=!0;break;case"srcSet":f=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:en(t,i,h,y,r,null)}}f&&en(t,i,"srcSet",r.srcSet,r,null),l&&en(t,i,"src",r.src,r,null);return;case"input":Dt("invalid",t);var D=h=y=f=null,H=null,te=null;for(l in r)if(r.hasOwnProperty(l)){var ce=r[l];if(ce!=null)switch(l){case"name":f=ce;break;case"type":y=ce;break;case"checked":H=ce;break;case"defaultChecked":te=ce;break;case"value":h=ce;break;case"defaultValue":D=ce;break;case"children":case"dangerouslySetInnerHTML":if(ce!=null)throw Error(a(137,i));break;default:en(t,i,l,ce,r,null)}}i_(t,h,D,H,te,y,f,!1);return;case"select":Dt("invalid",t),l=y=h=null;for(f in r)if(r.hasOwnProperty(f)&&(D=r[f],D!=null))switch(f){case"value":h=D;break;case"defaultValue":y=D;break;case"multiple":l=D;default:en(t,i,f,D,r,null)}i=h,r=y,t.multiple=!!l,i!=null?go(t,!!l,i,!1):r!=null&&go(t,!!l,r,!0);return;case"textarea":Dt("invalid",t),h=f=l=null;for(y in r)if(r.hasOwnProperty(y)&&(D=r[y],D!=null))switch(y){case"value":l=D;break;case"defaultValue":f=D;break;case"children":h=D;break;case"dangerouslySetInnerHTML":if(D!=null)throw Error(a(91));break;default:en(t,i,y,D,r,null)}r_(t,l,f,h);return;case"option":for(H in r)r.hasOwnProperty(H)&&(l=r[H],l!=null)&&(H==="selected"?t.selected=l&&typeof l!="function"&&typeof l!="symbol":en(t,i,H,l,r,null));return;case"dialog":Dt("beforetoggle",t),Dt("toggle",t),Dt("cancel",t),Dt("close",t);break;case"iframe":case"object":Dt("load",t);break;case"video":case"audio":for(l=0;l<Eu.length;l++)Dt(Eu[l],t);break;case"image":Dt("error",t),Dt("load",t);break;case"details":Dt("toggle",t);break;case"embed":case"source":case"link":Dt("error",t),Dt("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(te in r)if(r.hasOwnProperty(te)&&(l=r[te],l!=null))switch(te){case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:en(t,i,te,l,r,null)}return;default:if(Qd(i)){for(ce in r)r.hasOwnProperty(ce)&&(l=r[ce],l!==void 0&&Zp(t,i,ce,l,r,void 0));return}}for(D in r)r.hasOwnProperty(D)&&(l=r[D],l!=null&&en(t,i,D,l,r,null))}var AT={};function RT(t,i,r,l){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var f=null,h=null,y=null,D=null,H=null,te=null,ce=null;for(le in r){var Te=r[le];if(r.hasOwnProperty(le)&&Te!=null)switch(le){case"checked":break;case"value":break;case"defaultValue":H=Te;default:l.hasOwnProperty(le)||en(t,i,le,null,l,Te)}}for(var K in l){var le=l[K];if(Te=r[K],l.hasOwnProperty(K)&&(le!=null||Te!=null))switch(K){case"type":le!==Te&&(dt=!0),h=le;break;case"name":le!==Te&&(dt=!0),f=le;break;case"checked":le!==Te&&(dt=!0),te=le;break;case"defaultChecked":le!==Te&&(dt=!0),ce=le;break;case"value":le!==Te&&(dt=!0),y=le;break;case"defaultValue":le!==Te&&(dt=!0),D=le;break;case"children":case"dangerouslySetInnerHTML":if(le!=null)throw Error(a(137,i));break;default:le!==Te&&en(t,i,K,le,l,Te)}}Zd(t,y,D,H,te,ce,h,f);return;case"select":le=y=D=K=null;for(h in r)if(H=r[h],r.hasOwnProperty(h)&&H!=null)switch(h){case"value":break;case"multiple":le=H;default:l.hasOwnProperty(h)||en(t,i,h,null,l,H)}for(f in l)if(h=l[f],H=r[f],l.hasOwnProperty(f)&&(h!=null||H!=null))switch(f){case"value":h!==H&&(dt=!0),K=h;break;case"defaultValue":h!==H&&(dt=!0),D=h;break;case"multiple":h!==H&&(dt=!0),y=h;default:h!==H&&en(t,i,f,h,l,H)}i=D,r=y,l=le,K!=null?go(t,!!r,K,!1):!!l!=!!r&&(i!=null?go(t,!!r,i,!0):go(t,!!r,r?[]:"",!1));return;case"textarea":le=K=null;for(D in r)if(f=r[D],r.hasOwnProperty(D)&&f!=null&&!l.hasOwnProperty(D))switch(D){case"value":break;case"children":break;default:en(t,i,D,null,l,f)}for(y in l)if(f=l[y],h=r[y],l.hasOwnProperty(y)&&(f!=null||h!=null))switch(y){case"value":f!==h&&(dt=!0),K=f;break;case"defaultValue":f!==h&&(dt=!0),le=f;break;case"children":break;case"dangerouslySetInnerHTML":if(f!=null)throw Error(a(91));break;default:f!==h&&en(t,i,y,f,l,h)}a_(t,K,le);return;case"option":for(var Xe in r)K=r[Xe],r.hasOwnProperty(Xe)&&K!=null&&!l.hasOwnProperty(Xe)&&(Xe==="selected"?t.selected=!1:en(t,i,Xe,null,l,K));for(H in l)K=l[H],le=r[H],l.hasOwnProperty(H)&&K!==le&&(K!=null||le!=null)&&(H==="selected"?(K!==le&&(dt=!0),t.selected=K&&typeof K!="function"&&typeof K!="symbol"):en(t,i,H,K,l,le));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var tt in r)K=r[tt],r.hasOwnProperty(tt)&&K!=null&&!l.hasOwnProperty(tt)&&en(t,i,tt,null,l,K);for(te in l)if(K=l[te],le=r[te],l.hasOwnProperty(te)&&K!==le&&(K!=null||le!=null))switch(te){case"children":case"dangerouslySetInnerHTML":if(K!=null)throw Error(a(137,i));break;default:en(t,i,te,K,l,le)}return;default:if(Qd(i)){for(var Mt in r)K=r[Mt],r.hasOwnProperty(Mt)&&K!==void 0&&!l.hasOwnProperty(Mt)&&Zp(t,i,Mt,void 0,l,K);for(ce in l)K=l[ce],le=r[ce],!l.hasOwnProperty(ce)||K===le||K===void 0&&le===void 0||Zp(t,i,ce,K,l,le);return}}for(var ee in r)K=r[ee],r.hasOwnProperty(ee)&&K!=null&&!l.hasOwnProperty(ee)&&en(t,i,ee,null,l,K);for(Te in l)K=l[Te],le=r[Te],!l.hasOwnProperty(Te)||K===le||K==null&&le==null||en(t,i,Te,K,l,le)}function hS(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function CT(){if(typeof performance.getEntriesByType=="function"){for(var t=0,i=0,r=performance.getEntriesByType("resource"),l=0;l<r.length;l++){var f=r[l],h=f.transferSize,y=f.initiatorType,D=f.duration;if(h&&D&&hS(y)){for(y=0,D=f.responseEnd,l+=1;l<r.length;l++){var H=r[l],te=H.startTime;if(te>D)break;var ce=H.transferSize,Te=H.initiatorType;ce&&hS(Te)&&(H=H.responseEnd,y+=ce*(H<D?1:(D-te)/(H-te)))}if(--l,i+=8*(h+y)/(f.duration/1e3),t++,10<t)break}}if(0<t)return i/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Kp=null,Qp=null;function Tu(t){return t.nodeType===9?t:t.ownerDocument}function pS(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function mS(t,i){if(t===0)switch(i){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&i==="foreignObject"?0:t}function gS(t,i,r,l){return r=Tu(r).createElement(t),r[On]=l,r[qn]=i,Kn(r,t,i),Ge(r),r}function Jp(t,i){return t==="textarea"||t==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.children=="bigint"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var $p=null;function wT(){var t=window.event;return t&&t.type==="popstate"?t===$p?!1:($p=t,!0):($p=null,!1)}var em=typeof setTimeout=="function"?setTimeout:void 0,NT=typeof clearTimeout=="function"?clearTimeout:void 0,_S=typeof Promise=="function"?Promise:void 0,vS=typeof requestAnimationFrame=="function"?requestAnimationFrame:em,DT=typeof queueMicrotask=="function"?queueMicrotask:typeof _S<"u"?function(t){return _S.resolve(null).then(t).catch(LT)}:em;function LT(t){setTimeout(function(){throw t})}function Jr(t){return t==="head"}function xS(t,i){var r=i,l=0;do{var f=r.nextSibling;if(t.removeChild(r),f&&f.nodeType===8)if(r=f.data,r==="/$"||r==="/&"){if(l===0){t.removeChild(f),el(i);return}l--}else if(r==="$"||r==="$?"||r==="$~"||r==="$!"||r==="&")l++;else if(r==="html")lm(t.ownerDocument.documentElement);else if(r==="head"){r=t.ownerDocument.head,lm(r);for(var h=r.firstChild;h;){var y=h.nextSibling,D=h.nodeName;h[Ie]||D==="SCRIPT"||D==="STYLE"||D==="LINK"&&h.rel.toLowerCase()==="stylesheet"||r.removeChild(h),h=y}}else r==="body"&&lm(t.ownerDocument.body);r=f}while(r);el(i)}function SS(t,i){var r=t;t=0;do{var l=r.nextSibling;if(r.nodeType===1?i?(r._stashedDisplay=r.style.display,r.style.display="none"):(r.style.display=r._stashedDisplay||"",r.getAttribute("style")===""&&r.removeAttribute("style")):r.nodeType===3&&(i?(r._stashedText=r.nodeValue,r.nodeValue=""):r.nodeValue=r._stashedText||""),l&&l.nodeType===8)if(r=l.data,r==="/$"){if(t===0)break;t--}else r!=="$"&&r!=="$?"&&r!=="$~"&&r!=="$!"||t++;r=l}while(r)}function yS(t,i,r){if(i=CSS.escape(i)!==i?"r-"+btoa(i).replace(/=/g,""):i,t.style.viewTransitionName=i,r!=null&&(t.style.viewTransitionClass=r),r=getComputedStyle(t),r.display==="inline"){if(i=t.getClientRects(),i.length===1)var l=1;else for(var f=l=0;f<i.length;f++){var h=i[f];0<h.width&&0<h.height&&l++}l===1&&(t=t.style,t.display=i.length===1?"inline-block":"block",t.marginTop="-"+r.paddingTop,t.marginBottom="-"+r.paddingBottom)}}function MS(t,i){t=t.style,i=i.style;var r=i!=null?i.hasOwnProperty("viewTransitionName")?i.viewTransitionName:i.hasOwnProperty("view-transition-name")?i["view-transition-name"]:null:null;t.viewTransitionName=r==null||typeof r=="boolean"?"":(""+r).trim(),r=i!=null?i.hasOwnProperty("viewTransitionClass")?i.viewTransitionClass:i.hasOwnProperty("view-transition-class")?i["view-transition-class"]:null:null,t.viewTransitionClass=r==null||typeof r=="boolean"?"":(""+r).trim(),t.display==="inline-block"&&(i==null?t.display=t.margin="":(r=i.display,t.display=r==null||typeof r=="boolean"?"":r,r=i.margin,r!=null?t.margin=r:(r=i.hasOwnProperty("marginTop")?i.marginTop:i["margin-top"],t.marginTop=r==null||typeof r=="boolean"?"":r,i=i.hasOwnProperty("marginBottom")?i.marginBottom:i["margin-bottom"],t.marginBottom=i==null||typeof i=="boolean"?"":i)))}function UT(t,i,r){return r=r.ownerDocument.defaultView,{rect:t,abs:i.position==="absolute"||i.position==="fixed",clip:i.clipPath!=="none"||i.overflow!=="visible"||i.filter!=="none"||i.mask!=="none"||i.mask!=="none"||i.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=r.innerHeight&&t.left<=r.innerWidth}}function tm(t){var i=t.getBoundingClientRect(),r=getComputedStyle(t);return UT(i,r,t)}function OT(t){return t.documentElement.clientHeight}function PT(t){this.addEventListener("load",t),this.addEventListener("error",t)}function IT(t,i,r,l,f,h,y,D,H){var te=i.nodeType===9?i:i.ownerDocument;try{var ce=te.startViewTransition({update:function(){var K=te.defaultView,le=K.navigation&&K.navigation.transition,Xe=te.fonts.status;l();var tt=[];if(Xe==="loaded"&&(OT(te),te.fonts.status==="loading"&&tt.push(te.fonts.ready)),Xe=tt.length,t!==null)for(var Mt=t.suspenseyImages,ee=0,Y=0;Y<Mt.length;Y++){var ie=Mt[Y];if(!ie.complete){var be=ie.getBoundingClientRect();if(0<be.bottom&&0<be.right&&be.top<K.innerHeight&&be.left<K.innerWidth){if(ee+=kS(ie),ee>Uf){tt.length=Xe;break}ie=new Promise(PT.bind(ie)),tt.push(ie)}}}if(0<tt.length)return K=Promise.race([Promise.all(tt),new Promise(function(Qe){return setTimeout(Qe,500)})]).then(f,f),(le?Promise.allSettled([le.finished,K]):K).then(h,h);if(f(),le)return le.finished.then(h,h);h()},types:r});te.__reactViewTransition=ce;var Te=[];return ce.ready.then(function(){for(var K=te.documentElement.getAnimations({subtree:!0}),le=0;le<K.length;le++){var Xe=K[le],tt=Xe.effect,Mt=tt.pseudoElement;if(Mt!=null&&Mt.startsWith("::view-transition")){Te.push(Xe),Xe=tt.getKeyframes();for(var ee=Mt=void 0,Y=!0,ie=0;ie<Xe.length;ie++){var be=Xe[ie],Qe=be.width;if(Mt===void 0)Mt=Qe;else if(Mt!==Qe){Y=!1;break}if(Qe=be.height,ee===void 0)ee=Qe;else if(ee!==Qe){Y=!1;break}delete be.width,delete be.height,be.transform==="none"&&delete be.transform}Y&&Mt!==void 0&&ee!==void 0&&(tt.setKeyframes(Xe),Y=getComputedStyle(tt.target,tt.pseudoElement),Y.width!==Mt||Y.height!==ee)&&(Y=Xe[0],Y.width=Mt,Y.height=ee,Y=Xe[Xe.length-1],Y.width=Mt,Y.height=ee,tt.setKeyframes(Xe))}}y()},function(K){te.__reactViewTransition===ce&&(te.__reactViewTransition=null);try{typeof K=="object"&&K!==null&&K.name==="InvalidStateError"&&(K.message==="View transition was skipped because document visibility state is hidden."||K.message==="Skipping view transition because document visibility state has become hidden."||K.message==="Skipping view transition because viewport size changed."||K.message==="Transition was aborted because of invalid state")&&(K=null),K!==null&&H(K)}finally{l(),f(),y()}}),ce.finished.finally(function(){for(var K=0;K<Te.length;K++)Te[K].cancel();te.__reactViewTransition===ce&&(te.__reactViewTransition=null),D()}),ce}catch{return l(),f(),y(),null}}function qs(t,i){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+i+")"}qs.prototype.animate=function(t,i){return i=typeof i=="number"?{duration:i}:T({},i),i.pseudoElement=this._selector,this._scope.animate(t,i)},qs.prototype.getAnimations=function(){for(var t=this._scope,i=this._selector,r=t.getAnimations({subtree:!0}),l=[],f=0;f<r.length;f++){var h=r[f].effect;h!==null&&h.target===t&&h.pseudoElement===i&&l.push(r[f])}return l},qs.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function ES(t){return{name:t,group:new qs("group",t),imagePair:new qs("image-pair",t),old:new qs("old",t),new:new qs("new",t)}}function Pi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}Pi.prototype.addEventListener=function(t,i,r){var l=null,f=null;if(!(r!=null&&typeof r!="boolean"&&(l=r.signal||null,l!==null&&l.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var h=this._eventListeners;if(TS(h,t,i,r)===-1){var y=this,D=i;r!=null&&typeof r!="boolean"&&r.once===!0&&(D=function(H){y.removeEventListener(t,i,r),typeof i=="function"?i.call(this,H):i.handleEvent(H)}),l!==null&&(f=y.removeEventListener.bind(y,t,i,r),l.addEventListener("abort",f,{once:!0}),f=l.removeEventListener.bind(l,"abort",f)),l=jo(r),h.push({type:t,listener:i,optionsOrUseCapture:r,attachedListener:D,cleanup:f}),_(this._fragmentFiber.child,!1,FT,t,D,l)}this._eventListeners=h}};function FT(t,i,r,l){return S(t).addEventListener(i,r,l),!1}Pi.prototype.removeEventListener=function(t,i,r){var l=this._eventListeners;if(l!==null&&(i=TS(l,t,i,r),i!==-1)){var f=l[i];r=f.attachedListener;var h=f.cleanup;f=jo(f.optionsOrUseCapture),_(this._fragmentFiber.child,!1,zT,t,r,f),l.splice(i,1),h!==null&&h()}};function zT(t,i,r,l){return S(t).removeEventListener(i,r,l),!1}function jo(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function bS(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function TS(t,i,r,l){if(t.length===0)return-1;l=bS(l);for(var f=0;f<t.length;f++){var h=t[f];if(h.type===i&&h.listener===r&&bS(h.optionsOrUseCapture)===l)return f}return-1}Pi.prototype.dispatchEvent=function(t){var i=v(this._fragmentFiber);if(i===null)return!0;i=S(i);var r=this._eventListeners;if(r!==null&&0<r.length||!t.bubbles){var l=i.nodeType===9?i.createComment(""):document.createTextNode("");if(r)for(var f=0;f<r.length;f++){var h=r[f];l.addEventListener(h.type,h.attachedListener,jo(h.optionsOrUseCapture))}if(i.appendChild(l),t=l.dispatchEvent(t),r)for(f=0;f<r.length;f++)h=r[f],l.removeEventListener(h.type,h.attachedListener,jo(h.optionsOrUseCapture));return i.removeChild(l),t}return i.dispatchEvent(t)},Pi.prototype.focus=function(t){_(this._fragmentFiber.child,!0,AS,t,void 0,void 0)};function AS(t,i){return t.tag===6?!1:(t=S(t),KT(t,i))}Pi.prototype.focusLast=function(t){var i=[];_(this._fragmentFiber.child,!0,nm,i,void 0,void 0);for(var r=i.length-1;0<=r&&!AS(i[r],t);r--);};function nm(t,i){return i.push(t),!1}Pi.prototype.blur=function(){var t=v(this._fragmentFiber);t!==null&&(t=S(t),t=Tu(t).activeElement,t!==null&&_(this._fragmentFiber.child,!1,BT,t,void 0,void 0))};function BT(t,i){return t.tag===6?!1:(t=S(t),t===i||t.contains(i)?(i.blur(),!0):!1)}Pi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),_(this._fragmentFiber.child,!1,HT,t,void 0,void 0)};function HT(t,i){return t.tag===6||(t=S(t),i.observe(t)),!1}Pi.prototype.unobserveUsing=function(t){var i=this._observers;if(i!==null&&i.has(t)){i.delete(t),_(this._fragmentFiber.child,!1,GT,t,void 0,void 0);for(var r=i=0;r<ga.length;r++){var l=ga[r];l.fragmentInstance===this&&l.observer===t?t.unobserve(l.instance):ga[i++]=l}ga.length=i}};function GT(t,i){return t.tag===6||(t=S(t),i.unobserve(t)),!1}var ga=[],im=!1;function VT(t,i,r){ga.push({fragmentInstance:t,observer:i,instance:r}),im||(im=!0,QT(function(){im=!1;var l=ga;ga=[];for(var f=0;f<l.length;f++){var h=l[f];h.observer.unobserve(h.instance)}}))}Pi.prototype.getClientRects=function(){var t=[];return _(this._fragmentFiber.child,!1,kT,t,void 0,void 0),t};function kT(t,i){if(t.tag===6){t=t.stateNode;var r=t.ownerDocument.createRange();r.selectNodeContents(t),i.push.apply(i,r.getClientRects())}else t=S(t),i.push.apply(i,t.getClientRects());return!1}Pi.prototype.getRootNode=function(t){var i=v(this._fragmentFiber);return i===null?this:S(i).getRootNode(t)},Pi.prototype.compareDocumentPosition=function(t){var i=v(this._fragmentFiber);if(i===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var r=[];_(this._fragmentFiber.child,!1,nm,r,void 0,void 0);var l=S(i);if(r.length===0){if(r=l,x(this._fragmentFiber)){e:{for(i=this._fragmentFiber.return;i!==null;){if(i.tag===4){i=i.stateNode.containerInfo;break e}if(i.tag===3||i.tag===5||i.tag===27)break;i=i.return}i=null}i!=null&&(r=i)}i=this._fragmentFiber;var f=l=r.compareDocumentPosition(t);return r===t?f=Node.DOCUMENT_POSITION_CONTAINS:l&Node.DOCUMENT_POSITION_CONTAINED_BY&&(r=E(i)[1],r===null?f=Node.DOCUMENT_POSITION_PRECEDING:(t=S(r).compareDocumentPosition(t),f=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),f|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}i=S(r[0]),f=S(r[r.length-1]);var h=x(this._fragmentFiber)?i.parentElement:l;if(h==null)return Node.DOCUMENT_POSITION_DISCONNECTED;l=h.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY,h=h.compareDocumentPosition(f)&Node.DOCUMENT_POSITION_CONTAINED_BY;var y=i.compareDocumentPosition(t),D=f.compareDocumentPosition(t),H=y&Node.DOCUMENT_POSITION_CONTAINED_BY||D&Node.DOCUMENT_POSITION_CONTAINED_BY;return D=l&&h&&y&Node.DOCUMENT_POSITION_FOLLOWING&&D&Node.DOCUMENT_POSITION_PRECEDING,i=l&&i===t||h&&f===t||H||D?Node.DOCUMENT_POSITION_CONTAINED_BY:!l&&i===t||!h&&f===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:y,i&Node.DOCUMENT_POSITION_DISCONNECTED||i&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||XT(i,this._fragmentFiber,r[0],r[r.length-1],t)?i:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function XT(t,i,r,l,f){var h=ke(f);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(r=!!h)e:{for(;h!==null;){if(h.tag===7&&(h===i||h.alternate===i)){r=!0;break e}h=h.return}r=!1}return r}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(h===null)return h=f.ownerDocument,f===h||f===h.documentElement||f===h.body;e:{for(h=i,i=v(i);h!==null;){if(!(h.tag!==5&&h.tag!==3&&h.tag!==27||h!==i&&h.alternate!==i)){h=!0;break e}h=h.return}h=!1}return h}return t&Node.DOCUMENT_POSITION_PRECEDING?((i=!!h)&&!(i=h===r)&&(i=F(r,h,I),i===null?i=!1:(_(i,!0,O,h,r),h=b,b=null,i=h!==null)),i):t&Node.DOCUMENT_POSITION_FOLLOWING?((i=!!h)&&!(i=h===l)&&(i=F(l,h,I),i===null?i=!1:(_(i,!0,w,h,l),h=b,A=b=null,i=h!==null)),i):!1}function RS(t,i){var r=t.ownerDocument.createRange();r.selectNodeContents(t),t=r.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,i?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}Pi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(a(566));var i=[];_(this._fragmentFiber.child,!1,nm,i,void 0,void 0);var r=t!==!1;if(i.length===0){var l=E(this._fragmentFiber);if(l=r?l[1]||l[0]||v(this._fragmentFiber):l[0]||l[1],l===null)return;if(l.tag===6){t=S(l),RS(t,r);return}if(l=S(l),l.nodeType!==9){if(l.nodeType===11){r="host"in l?l.host:null,r!==null&&r.scrollIntoView(t);return}l.scrollIntoView(t)}}for(l=r?i.length-1:0;l!==(r?-1:i.length);){var f=i[l];f.tag===6?(f=S(f),RS(f,r)):S(f).scrollIntoView(t),l+=r?-1:1}};function qT(t,i){return t=S(t),CS(t,i),!1}function CS(t,i){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(i)}function wS(t,i){var r=i._eventListeners;if(r!==null)for(var l=0;l<r.length;l++){var f=r[l];t.addEventListener(f.type,f.attachedListener,jo(f.optionsOrUseCapture))}t.nodeType!==3&&(r=i._observers,r!==null&&r.forEach(function(h){for(var y=0,D=0;D<ga.length;D++){var H=ga[D];(H.fragmentInstance!==i||H.observer!==h||H.instance!==t)&&(ga[y++]=H)}ga.length=y,h.observe(t)}),CS(t,i))}function WT(t,i){var r=i._eventListeners;if(r!==null)for(var l=0;l<r.length;l++){var f=r[l];t.removeEventListener(f.type,f.attachedListener,jo(f.optionsOrUseCapture))}t.nodeType!==3&&(r=i._observers,r!==null&&r.forEach(function(h){typeof h.rootMargin=="string"?VT(i,h,t):h.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(i))}function am(t){var i=t.firstChild;for(i&&i.nodeType===10&&(i=i.nextSibling);i;){var r=i;switch(i=i.nextSibling,r.nodeName){case"HTML":case"HEAD":case"BODY":am(r),Fe(r);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(r.rel.toLowerCase()==="stylesheet")continue}t.removeChild(r)}}function YT(t,i,r,l){for(;t.nodeType===1;){var f=r;if(t.nodeName.toLowerCase()!==i.toLowerCase()){if(!l&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(l){if(!t[Ie])switch(i){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(h=t.getAttribute("rel"),h==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(h!==f.rel||t.getAttribute("href")!==(f.href==null||f.href===""?null:f.href)||t.getAttribute("crossorigin")!==(f.crossOrigin==null?null:f.crossOrigin)||t.getAttribute("title")!==(f.title==null?null:f.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(h=t.getAttribute("src"),(h!==(f.src==null?null:f.src)||t.getAttribute("type")!==(f.type==null?null:f.type)||t.getAttribute("crossorigin")!==(f.crossOrigin==null?null:f.crossOrigin))&&h&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(i==="input"&&t.type==="hidden"){var h=f.name==null?null:""+f.name;if(f.type==="hidden"&&t.getAttribute("name")===h)return t}else return t;if(t=na(t.nextSibling),t===null)break}return null}function jT(t,i,r){if(i==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!r||(t=na(t.nextSibling),t===null))return null;return t}function NS(t,i){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!i||(t=na(t.nextSibling),t===null))return null;return t}function rm(t){return t.data==="$?"||t.data==="$~"}function sm(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function ZT(t,i){var r=t.ownerDocument;if(t.data==="$~")t._reactRetry=i;else if(t.data!=="$?"||r.readyState!=="loading")i();else{var l=function(){i(),r.removeEventListener("DOMContentLoaded",l)};r.addEventListener("DOMContentLoaded",l),t._reactRetry=l}}function na(t){for(;t!=null;t=t.nextSibling){var i=t.nodeType;if(i===1||i===3)break;if(i===8){if(i=t.data,i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"||i==="F!"||i==="F")break;if(i==="/$"||i==="/&")return null}}return t}var om=null;function DS(t){t=t.nextSibling;for(var i=0;t;){if(t.nodeType===8){var r=t.data;if(r==="/$"||r==="/&"){if(i===0)return na(t.nextSibling);i--}else r!=="$"&&r!=="$!"&&r!=="$?"&&r!=="$~"&&r!=="&"||i++}t=t.nextSibling}return null}function LS(t){t=t.previousSibling;for(var i=0;t;){if(t.nodeType===8){var r=t.data;if(r==="$"||r==="$!"||r==="$?"||r==="$~"||r==="&"){if(i===0)return t;i--}else r!=="/$"&&r!=="/&"||i++}t=t.previousSibling}return null}function KT(t,i){function r(){l=!0}if(t.ownerDocument.activeElement===t)return!0;var l=!1;try{t.ownerDocument.addEventListener("focus",r,!0),(t.focus||HTMLElement.prototype.focus).call(t,i)}finally{t.ownerDocument.removeEventListener("focus",r,!0)}return l}function QT(t){vS(function(){vS(function(i){return t(i)})})}function US(t,i,r){switch(i=Tu(r),t){case"html":if(t=i.documentElement,!t)throw Error(a(452));return t;case"head":if(t=i.head,!t)throw Error(a(453));return t;case"body":if(t=i.body,!t)throw Error(a(454));return t;default:throw Error(a(451))}}function OS(t,i,r){for(var l in r){var f=r[l];r.hasOwnProperty(l)&&f!=null&&en(t,i,l,null,AT,f)}r.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Ea&&(t.onclick=null),Fe(t)}function lm(t){for(var i=t.attributes;i.length;)t.removeAttributeNode(i[0]);Fe(t)}var ia=new Map,PS=new Set;function Au(t){if(typeof t.getRootNode=="function"){var i=t.getRootNode();if(i.nodeType===9||i.nodeType===11)return i}return t.nodeType===9?t:t.ownerDocument}var or=Ve.d;Ve.d={f:JT,r:$T,D:eA,C:tA,L:nA,m:iA,X:rA,S:aA,M:sA};function JT(){var t=or.f(),i=bf();return t||i}function $T(t){var i=Je(t);i!==null&&i.tag===5&&i.type==="form"?Fv(i):or.r(t)}var Zo=typeof document>"u"?null:document;function IS(t,i,r){var l=Zo;if(l&&typeof i=="string"&&i){var f=Zi(i);f='link[rel="'+t+'"][href="'+f+'"]',typeof r=="string"&&(f+='[crossorigin="'+r+'"]'),PS.has(f)||(PS.add(f),t={rel:t,crossOrigin:r,href:i},l.querySelector(f)===null&&(i=l.createElement("link"),Kn(i,"link",t),Ge(i),l.head.appendChild(i)))}}function eA(t){or.D(t),IS("dns-prefetch",t,null)}function tA(t,i){or.C(t,i),IS("preconnect",t,i)}function nA(t,i,r){or.L(t,i,r);var l=Zo;if(l&&t&&i){var f='link[rel="preload"][as="'+Zi(i)+'"]';i==="image"&&r&&r.imageSrcSet?(f+='[imagesrcset="'+Zi(r.imageSrcSet)+'"]',typeof r.imageSizes=="string"&&(f+='[imagesizes="'+Zi(r.imageSizes)+'"]')):f+='[href="'+Zi(t)+'"]';var h=f;switch(i){case"style":h=Ko(t);break;case"script":h=Qo(t)}if(!(ia.has(h)||(t=T({rel:"preload",href:i==="image"&&r&&r.imageSrcSet?void 0:t,as:i},r),ia.set(h,t),l.querySelector(f)!==null||i==="style"&&l.querySelector(Ru(h))||i==="script"&&l.querySelector(Cu(h))))){var y=l.createElement("link");Kn(y,"link",t),i==="style"&&(y[je]=!0,y.onload=y.onerror=function(){Rt(y)}),Ge(y),l.head.appendChild(y)}}}function iA(t,i){or.m(t,i);var r=Zo;if(r&&t){var l=i&&typeof i.as=="string"?i.as:"script",f='link[rel="modulepreload"][as="'+Zi(l)+'"][href="'+Zi(t)+'"]',h=f;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":h=Qo(t)}if(!ia.has(h)&&(t=T({rel:"modulepreload",href:t},i),ia.set(h,t),r.querySelector(f)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(r.querySelector(Cu(h)))return}l=r.createElement("link"),Kn(l,"link",t),Ge(l),r.head.appendChild(l)}}}function aA(t,i,r){or.S(t,i,r);var l=Zo;if(l&&t){var f=vt(l).hoistableStyles,h=Ko(t);i=i||"default";var y=f.get(h);if(!y){var D={loading:0,preload:null};if(y=l.querySelector(Ru(h)))D.loading=5;else{t=T({rel:"stylesheet",href:t,"data-precedence":i},r),(r=ia.get(h))&&um(t,r);var H=y=l.createElement("link");Ge(H),Kn(H,"link",t),H._p=new Promise(function(te,ce){H.onload=te,H.onerror=ce}),H.addEventListener("load",function(){D.loading|=1}),H.addEventListener("error",function(){D.loading|=2}),D.loading|=4,Df(y,i,l)}y={type:"stylesheet",instance:y,count:1,state:D},f.set(h,y)}}}function rA(t,i){or.X(t,i);var r=Zo;if(r&&t){var l=vt(r).hoistableScripts,f=Qo(t),h=l.get(f);h||(h=r.querySelector(Cu(f)),h||(t=T({src:t,async:!0},i),(i=ia.get(f))&&cm(t,i),h=r.createElement("script"),Ge(h),Kn(h,"link",t),r.head.appendChild(h)),h={type:"script",instance:h,count:1,state:null},l.set(f,h))}}function sA(t,i){or.M(t,i);var r=Zo;if(r&&t){var l=vt(r).hoistableScripts,f=Qo(t),h=l.get(f);h||(h=r.querySelector(Cu(f)),h||(t=T({src:t,async:!0,type:"module"},i),(i=ia.get(f))&&cm(t,i),h=r.createElement("script"),Ge(h),Kn(h,"link",t),r.head.appendChild(h)),h={type:"script",instance:h,count:1,state:null},l.set(f,h))}}function FS(t,i,r,l){var f=(f=ut.current)?Au(f):null;if(!f)throw Error(a(446));switch(t){case"meta":case"title":return null;case"style":return typeof r.precedence=="string"&&typeof r.href=="string"?(r=Ko(r.href),i=vt(f).hoistableStyles,l=i.get(r),l||(l={type:"style",instance:null,count:0,state:null},i.set(r,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(r.rel==="stylesheet"&&typeof r.href=="string"&&typeof r.precedence=="string"){t=Ko(r.href);var h=vt(f).hoistableStyles,y=h.get(t);if(y||(f=f.ownerDocument||f,y={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},h.set(t,y),(h=f.querySelector(Ru(t)))?h._p||(y.instance=h,y.state.loading=5):(h=ia.get(t),h||(h={rel:"preload",as:"style",href:r.href,crossOrigin:r.crossOrigin,integrity:r.integrity,media:r.media,hrefLang:r.hrefLang,referrerPolicy:r.referrerPolicy},ia.set(t,h)),oA(f,t,h,y.state))),i&&l===null)throw Error(a(528,""));return y}if(i&&l!==null)throw Error(a(529,""));return null;case"script":return i=r.async,r=r.src,typeof r=="string"&&i&&typeof i!="function"&&typeof i!="symbol"?(r=Qo(r),i=vt(f).hoistableScripts,l=i.get(r),l||(l={type:"script",instance:null,count:0,state:null},i.set(r,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(a(444,t))}}function Ko(t){return'href="'+Zi(t)+'"'}function Ru(t){return'link[rel="stylesheet"]['+t+"]"}function zS(t){return T({},t,{"data-precedence":t.precedence,precedence:null})}function oA(t,i,r,l){if(i=t.querySelector('link[rel="preload"][as="style"]['+i+"]")){if(i[je]!==!0){l.loading=1;return}}else i=t.createElement("link"),i[je]=!0,i.onload=i.onerror=Rt.bind(null,i),Kn(i,"link",r),Ge(i),t.head.appendChild(i);l.preload=i,i.addEventListener("load",function(){return l.loading|=1}),i.addEventListener("error",function(){return l.loading|=2})}function Qo(t){return'[src="'+Zi(t)+'"]'}function Cu(t){return"script[async]"+t}function BS(t,i,r){if(i.count++,i.instance===null)switch(i.type){case"style":var l=t.querySelector('style[data-href~="'+Zi(r.href)+'"]');if(l)return i.instance=l,Ge(l),l;var f=T({},r,{"data-href":r.href,"data-precedence":r.precedence,href:null,precedence:null});return l=(t.ownerDocument||t).createElement("style"),Ge(l),Kn(l,"style",f),Df(l,r.precedence,t),i.instance=l;case"stylesheet":f=Ko(r.href);var h=t.querySelector(Ru(f));if(h)return i.state.loading|=4,i.instance=h,Ge(h),h;l=zS(r),(f=ia.get(f))&&um(l,f),h=(t.ownerDocument||t).createElement("link"),Ge(h);var y=h;return y._p=new Promise(function(D,H){y.onload=D,y.onerror=H}),Kn(h,"link",l),i.state.loading|=4,Df(h,r.precedence,t),i.instance=h;case"script":return h=Qo(r.src),(f=t.querySelector(Cu(h)))?(i.instance=f,Ge(f),f):(l=r,(f=ia.get(h))&&(l=T({},r),cm(l,f)),t=t.ownerDocument||t,f=t.createElement("script"),Ge(f),Kn(f,"link",l),t.head.appendChild(f),i.instance=f);case"void":return null;default:throw Error(a(443,i.type))}else i.type==="stylesheet"&&(i.state.loading&4)===0&&(l=i.instance,i.state.loading|=4,Df(l,r.precedence,t));return i.instance}function Df(t,i,r){for(var l=r.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),f=l.length?l[l.length-1]:null,h=f,y=0;y<l.length;y++){var D=l[y];if(D.dataset.precedence===i)h=D;else if(h!==f)break}h?h.parentNode.insertBefore(t,h.nextSibling):(i=r.nodeType===9?r.head:r,i.insertBefore(t,i.firstChild))}function um(t,i){t.crossOrigin==null&&(t.crossOrigin=i.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=i.referrerPolicy),t.title==null&&(t.title=i.title)}function cm(t,i){t.crossOrigin==null&&(t.crossOrigin=i.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=i.referrerPolicy),t.integrity==null&&(t.integrity=i.integrity)}var Lf=null;function HS(t,i,r){if(Lf===null){var l=new Map,f=Lf=new Map;f.set(r,l)}else f=Lf,l=f.get(r),l||(l=new Map,f.set(r,l));if(l.has(t))return l;for(l.set(t,null),r=r.getElementsByTagName(t),f=0;f<r.length;f++){var h=r[f];if(!(h[Ie]||h[On]||t==="link"&&h.getAttribute("rel")==="stylesheet")&&h.namespaceURI!=="http://www.w3.org/2000/svg"){var y=h.getAttribute(i)||"";y=t+y;var D=l.get(y);D?D.push(h):l.set(y,[h])}}return l}function fm(t,i,r){t=t.ownerDocument||t,t.head.insertBefore(r,i==="title"?t.querySelector("head > title"):null)}function lA(t,i,r){if(r===1||i.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof i.precedence!="string"||typeof i.href!="string"||i.href==="")break;return!0;case"link":if(typeof i.rel!="string"||typeof i.href!="string"||i.href===""||i.onLoad||i.onError)break;return i.rel==="stylesheet"?(t=i.disabled,typeof i.precedence=="string"&&t==null):!0;case"script":if(i.async&&typeof i.async!="function"&&typeof i.async!="symbol"&&!i.onLoad&&!i.onError&&i.src&&typeof i.src=="string")return!0}return!1}function GS(t,i){return t==="img"&&i.src!=null&&i.src!==""&&i.onLoad==null&&i.loading!=="lazy"}function VS(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function kS(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function XS(t,i){typeof i.decode=="function"&&(t.imgCount++,i.complete||(t.imgBytes+=kS(i),t.suspenseyImages.push(i)),t=fA.bind(t),i.decode().then(t,t))}function uA(t,i,r,l){if(r.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(r.state.loading&4)===0){if(r.instance===null){var f=Ko(l.href),h=i.querySelector(Ru(f));if(h){i=h._p,i!==null&&typeof i=="object"&&typeof i.then=="function"&&(t.count++,t=wu.bind(t),i.then(t,t)),r.state.loading|=4,r.instance=h,Ge(h);return}h=i.ownerDocument||i,l=zS(l),(f=ia.get(f))&&um(l,f),h=h.createElement("link"),Ge(h);var y=h;y._p=new Promise(function(D,H){y.onload=D,y.onerror=H}),Kn(h,"link",l),r.instance=h}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(r,i),(i=r.state.preload)&&(r.state.loading&3)===0&&(t.count++,r=wu.bind(t),i.addEventListener("load",r),i.addEventListener("error",r))}}var Uf=0;function cA(t,i){return t.stylesheets&&t.count===0&&Pf(t,t.stylesheets),0<t.count||0<t.imgCount?function(r){var l=setTimeout(function(){if(t.stylesheets&&Pf(t,t.stylesheets),t.unsuspend){var h=t.unsuspend;t.unsuspend=null,h()}},6e4+i);0<t.imgBytes&&Uf===0&&(Uf=62500*CT());var f=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Pf(t,t.stylesheets),t.unsuspend)){var h=t.unsuspend;t.unsuspend=null,h()}},(t.imgBytes>Uf?50:800)+i);return t.unsuspend=r,function(){t.unsuspend=null,clearTimeout(l),clearTimeout(f)}}:null}function qS(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Pf(t,t.stylesheets);else if(t.unsuspend){var i=t.unsuspend;t.unsuspend=null,i()}}}function wu(){this.count--,qS(this)}function fA(){this.imgCount--,qS(this)}var Of=null;function Pf(t,i){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Of=new Map,i.forEach(dA,t),Of=null,wu.call(t))}function dA(t,i){if(!(i.state.loading&4)){var r=Of.get(t);if(r)var l=r.get(null);else{r=new Map,Of.set(t,r);for(var f=t.querySelectorAll("link[data-precedence],style[data-precedence]"),h=0;h<f.length;h++){var y=f[h];(y.nodeName==="LINK"||y.getAttribute("media")!=="not all")&&(r.set(y.dataset.precedence,y),l=y)}l&&r.set(null,l)}f=i.instance,y=f.getAttribute("data-precedence"),h=r.get(y)||l,h===l&&r.set(null,f),r.set(y,f),this.count++,l=wu.bind(this),f.addEventListener("load",l),f.addEventListener("error",l),h?h.parentNode.insertBefore(f,h.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(f,t.firstChild)),i.state.loading|=4}}var Jo={$$typeof:$,Provider:null,Consumer:null,_currentValue:gt,_currentValue2:gt,_threadCount:0};function hA(t,i,r,l,f,h,y,D,H){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ho(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ho(0),this.hiddenUpdates=ho(null),this.identifierPrefix=l,this.onUncaughtError=f,this.onCaughtError=h,this.onRecoverableError=y,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=H,this.transitionTypes=null,this.incompleteTransitions=new Map}function WS(t,i,r,l,f,h,y,D,H,te,ce,Te){return t=new hA(t,i,r,y,H,te,ce,Te,D),i=1,h===!0&&(i|=24),h=di(3,null,null,i),t.current=h,h.stateNode=t,i=Ah(),i.refCount++,t.pooledCache=i,i.refCount++,h.memoizedState={element:l,isDehydrated:r,cache:i},Nh(h),t}function YS(t){return t?(t=bo,t):bo}function jS(t,i,r,l,f,h){f=YS(f),l.context===null?l.context=f:l.pendingContext=f,l=Hr(i),l.payload={element:r},h=h===void 0?null:h,h!==null&&(l.callback=h),r=Gr(t,l,i),r!==null&&(gi(r,t,i),su(r,t,i))}function ZS(t,i){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var r=t.retryLane;t.retryLane=r!==0&&r<i?r:i}}function dm(t,i){ZS(t,i),(t=t.alternate)&&ZS(t,i)}function KS(t){if(t.tag===13||t.tag===31){var i=Cs(t,67108864);i!==null&&gi(i,t,67108864),dm(t,67108864)}}function QS(t){if(t.tag===13||t.tag===31){var i=Oi();i=kl(i);var r=Cs(t,i);r!==null&&gi(r,t,i),dm(t,i)}}var $o=!0;function pA(t,i,r,l){var f=Re.T;Re.T=null;var h=Ve.p;try{Ve.p=2,hm(t,i,r,l)}finally{Ve.p=h,Re.T=f}}function mA(t,i,r,l){var f=Re.T;Re.T=null;var h=Ve.p;try{Ve.p=8,hm(t,i,r,l)}finally{Ve.p=h,Re.T=f}}function hm(t,i,r,l){if($o){var f=pm(l);if(f===null)jp(t,i,l,If,r),$S(t,l);else if(_A(f,t,i,r,l))l.stopPropagation();else if($S(t,l),i&4&&-1<gA.indexOf(t)){for(;f!==null;){var h=Je(f);if(h!==null)switch(h.tag){case 3:if(h=h.stateNode,h.current.memoizedState.isDehydrated){var y=ua(h.pendingLanes);if(y!==0){var D=h;for(D.pendingLanes|=2,D.entangledLanes|=2;y;){var H=1<<31-Ke(y);D.entanglements[1]|=H,y&=~H}Ua(h),(Wt&6)===0&&(yf=de()+500,Mu(0))}}break;case 31:case 13:D=Cs(h,2),D!==null&&gi(D,h,2),bf(),dm(h,2)}if(h=pm(l),h===null&&jp(t,i,l,If,r),h===f)break;f=h}f!==null&&l.stopPropagation()}else jp(t,i,l,null,r)}}function pm(t){return t=$d(t),mm(t)}var If=null;function mm(t){if(If=null,t=ke(t),t!==null){var i=u(t);if(i===null)t=null;else{var r=i.tag;if(r===13){if(t=c(i),t!==null)return t;t=null}else if(r===31){if(t=d(i),t!==null)return t;t=null}else if(r===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;t=null}else i!==t&&(t=null)}}return If=t,null}function JS(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(_e()){case Oe:return 2;case X:return 8;case ve:case me:return 32;case ze:return 268435456;default:return 32}default:return 32}}var gm=!1,$r=null,es=null,ts=null,Nu=new Map,Du=new Map,ns=[],gA="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function $S(t,i){switch(t){case"focusin":case"focusout":$r=null;break;case"dragenter":case"dragleave":es=null;break;case"mouseover":case"mouseout":ts=null;break;case"pointerover":case"pointerout":Nu.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":Du.delete(i.pointerId)}}function Lu(t,i,r,l,f,h){return t===null||t.nativeEvent!==h?(t={blockedOn:i,domEventName:r,eventSystemFlags:l,nativeEvent:h,targetContainers:[f]},i!==null&&(i=Je(i),i!==null&&KS(i)),t):(t.eventSystemFlags|=l,i=t.targetContainers,f!==null&&i.indexOf(f)===-1&&i.push(f),t)}function _A(t,i,r,l,f){switch(i){case"focusin":return $r=Lu($r,t,i,r,l,f),!0;case"dragenter":return es=Lu(es,t,i,r,l,f),!0;case"mouseover":return ts=Lu(ts,t,i,r,l,f),!0;case"pointerover":var h=f.pointerId;return Nu.set(h,Lu(Nu.get(h)||null,t,i,r,l,f)),!0;case"gotpointercapture":return h=f.pointerId,Du.set(h,Lu(Du.get(h)||null,t,i,r,l,f)),!0}return!1}function ey(t){var i=ke(t.target);if(i!==null){var r=u(i);if(r!==null){if(i=r.tag,i===13){if(i=c(r),i!==null){t.blockedOn=i,yc(t.priority,function(){QS(r)});return}}else if(i===31){if(i=d(r),i!==null){t.blockedOn=i,yc(t.priority,function(){QS(r)});return}}else if(i===3&&r.stateNode.current.memoizedState.isDehydrated){t.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Ff(t){if(t.blockedOn!==null)return!1;for(var i=t.targetContainers;0<i.length;){var r=pm(t.nativeEvent);if(r===null){r=t.nativeEvent;var l=new r.constructor(r.type,r);Jd=l,r.target.dispatchEvent(l),Jd=null}else return i=Je(r),i!==null&&KS(i),t.blockedOn=r,!1;i.shift()}return!0}function ty(t,i,r){Ff(t)&&r.delete(i)}function vA(){gm=!1,$r!==null&&Ff($r)&&($r=null),es!==null&&Ff(es)&&(es=null),ts!==null&&Ff(ts)&&(ts=null),Nu.forEach(ty),Du.forEach(ty)}function zf(t,i){t.blockedOn===i&&(t.blockedOn=null,gm||(gm=!0,s.unstable_scheduleCallback(s.unstable_NormalPriority,vA)))}var Bf=null;function ny(t){Bf!==t&&(Bf=t,s.unstable_scheduleCallback(s.unstable_NormalPriority,function(){Bf===t&&(Bf=null);for(var i=0;i<t.length;i+=3){var r=t[i],l=t[i+1],f=t[i+2];if(typeof l!="function"){if(mm(l||r)===null)continue;break}var h=Je(r);h!==null&&(t.splice(i,3),i-=3,Qh(h,{pending:!0,data:f,method:r.method,action:l},l,f))}}))}function el(t){function i(H){return zf(H,t)}$r!==null&&zf($r,t),es!==null&&zf(es,t),ts!==null&&zf(ts,t),Nu.forEach(i),Du.forEach(i);for(var r=0;r<ns.length;r++){var l=ns[r];l.blockedOn===t&&(l.blockedOn=null)}for(;0<ns.length&&(r=ns[0],r.blockedOn===null);)ey(r),r.blockedOn===null&&ns.shift();if(r=(t.ownerDocument||t).$$reactFormReplay,r!=null)for(l=0;l<r.length;l+=3){var f=r[l],h=r[l+1],y=f[qn]||null;if(typeof h=="function")y||ny(r);else if(y){var D=null;if(h&&h.hasAttribute("formAction")){if(f=h,y=h[qn]||null)D=y.formAction;else if(mm(f)!==null)continue}else D=y.action;typeof D=="function"?r[l+1]=D:(r.splice(l,3),l-=3),ny(r)}}}function iy(){function t(h){h.canIntercept&&h.info==="react-transition"&&h.intercept({handler:function(){return new Promise(function(y){return f=y})},focusReset:"manual",scroll:"manual"})}function i(){f!==null&&(f(),f=null),l||setTimeout(r,20)}function r(){if(!l&&!navigation.transition){var h=navigation.currentEntry;h&&h.url!=null&&navigation.navigate(h.url,{state:h.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,f=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",i),navigation.addEventListener("navigateerror",i),setTimeout(r,100),function(){l=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",i),navigation.removeEventListener("navigateerror",i),f!==null&&(f(),f=null)}}}function _m(t){this._internalRoot=t}Hf.prototype.render=_m.prototype.render=function(t){var i=this._internalRoot;if(i===null)throw Error(a(409));var r=i.current,l=Oi();jS(r,l,t,i,null,null)},Hf.prototype.unmount=_m.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var i=t.containerInfo;jS(t.current,2,null,t,null,null),bf(),i[L]=null}};function Hf(t){this._internalRoot=t}Hf.prototype.unstable_scheduleHydration=function(t){if(t){var i=Xl();t={blockedOn:null,target:t,priority:i};for(var r=0;r<ns.length&&i!==0&&i<ns[r].priority;r++);ns.splice(r,0,t),r===0&&ey(t)}};var ay=e.version;if(ay!=="19.3.1")throw Error(a(527,ay,"19.3.1"));Ve.findDOMNode=function(t){var i=t._reactInternals;if(i===void 0)throw typeof t.render=="function"?Error(a(188)):(t=Object.keys(t).join(","),Error(a(268,t)));return t=m(i),t=t!==null?g(t):null,t=t===null?null:t.stateNode,t};var xA={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Re,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Gf=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Gf.isDisabled&&Gf.supportsFiber)try{nt=Gf.inject(xA),ot=Gf}catch{}}return Ou.createRoot=function(t,i){if(!o(t))throw Error(a(299));var r=!1,l="",f=Yv,h=jv,y=Zv;return i!=null&&(i.unstable_strictMode===!0&&(r=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(f=i.onUncaughtError),i.onCaughtError!==void 0&&(h=i.onCaughtError),i.onRecoverableError!==void 0&&(y=i.onRecoverableError)),i=WS(t,1,!1,null,null,r,l,null,f,h,y,iy),t[L]=i.current,Yp(t),new _m(i)},Ou.hydrateRoot=function(t,i,r){if(!o(t))throw Error(a(299));var l=!1,f="",h=Yv,y=jv,D=Zv,H=null;return r!=null&&(r.unstable_strictMode===!0&&(l=!0),r.identifierPrefix!==void 0&&(f=r.identifierPrefix),r.onUncaughtError!==void 0&&(h=r.onUncaughtError),r.onCaughtError!==void 0&&(y=r.onCaughtError),r.onRecoverableError!==void 0&&(D=r.onRecoverableError),r.formState!==void 0&&(H=r.formState)),i=WS(t,1,!0,i,r??null,l,f,H,h,y,D,iy),i.context=YS(null),r=i.current,l=Oi(),l=kl(l),f=Hr(l),f.callback=null,Gr(r,f,l),r=l,i.current.lanes=r,Nr(i,r),Ua(i),t[L]=i.current,Yp(t),new Hf(i)},Ou.version="19.3.1",Ou}var my;function DA(){if(my)return Sm.exports;my=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Sm.exports=NA(),Sm.exports}var LA=DA();const kM=xe.createContext({path:"/",navigate:()=>{}});function hc(){return xe.useContext(kM)}const _l="/app";function Vf(s){const e=s.split("?")[0]?.split("#")[0]??"/",n=e===_l||e===`${_l}/`?"/":e.startsWith(`${_l}/`)?e.slice(_l.length):e;return n==="/"||n===""?"/":n.endsWith("/")?n:`${n}/`}function UA({children:s}){const[e,n]=xe.useState(()=>Vf(window.location.pathname));xe.useEffect(()=>{const o=()=>n(Vf(window.location.pathname));window.addEventListener("popstate",o);const u=c=>{if(c.defaultPrevented||c.metaKey||c.ctrlKey||c.shiftKey||c.button!==0)return;const d=c.target;if(!(d instanceof Element))return;const p=d.closest("a[href]");if(p===null)return;const m=p.getAttribute("href");m===null||!m.startsWith("/")||m.startsWith("//")||m.endsWith(".html")||m.endsWith(".xml")||m.endsWith(".txt")||m.startsWith("/data/")||(c.preventDefault(),window.history.pushState({},"",`${_l}${m}`),n(Vf(m)),window.scrollTo({top:0}))};return document.addEventListener("click",u),()=>{window.removeEventListener("popstate",o),document.removeEventListener("click",u)}},[]);const a=o=>{window.history.pushState({},"",`${_l}${o}`),n(Vf(o)),window.scrollTo({top:0})};return C.jsx(kM.Provider,{value:{path:e,navigate:a},children:s})}function xg(s){return{ok:!0,value:s}}function za(s){return{ok:!1,error:s}}function $s(s,e,n=0,a){return a===void 0?{kind:s,status:n,message:e}:{kind:s,status:n,message:e,details:a}}function OA(s){return typeof s=="object"&&s!==null&&"error"in s}function PA(s,e){return OA(s)&&typeof s.error=="string"&&s.error.length>0?s.error:`HTTP ${e}`}async function sn(s,e={}){const n=e.method??"GET",a={Accept:"application/json"};let o;e.body!==void 0&&(a["Content-Type"]="application/json",o=JSON.stringify(e.body));const u={method:n,headers:a,credentials:"same-origin"};o!==void 0&&(u.body=o),e.signal!==void 0&&(u.signal=e.signal);let c;try{c=await fetch(s,u)}catch(m){return m instanceof DOMException&&m.name==="AbortError"?za($s("aborted","requisicao cancelada")):za($s("network","sem conexao com a API"))}const d=await c.text().catch(()=>"");let p=null;if(d.length>0)try{p=JSON.parse(d)}catch{return c.ok?za($s("parse","resposta invalida da API",c.status)):za($s("http",`HTTP ${c.status}`,c.status))}return c.ok?xg(p):za($s("http",PA(p,c.status),c.status,p))}const Hi={login(s){return sn("/api/auth/login",{method:"POST",body:s})},authMe(s){return sn("/api/auth/me",In(s))},logout(){return sn("/api/auth/logout",{method:"POST",body:{}})},profile(s){return sn("/api/profile",In(s))},publicProfile(s,e){return sn(`/api/profiles/${encodeURIComponent(s)}`,In(e))},countries(s){return sn("/api/countries",In(s))},checkAlias(s,e){return sn(`/api/alias/check?alias=${encodeURIComponent(s)}`,In(e))},community(s,e,n,a){const o=new URLSearchParams({scope:s,target:e,visitorId:n});return sn(`/api/community?${o.toString()}`,In(a))},setHeart(s){return sn("/api/hearts",{method:"POST",body:s})},setRating(s){return sn("/api/ratings",{method:"POST",body:s})},favorite(s,e){const n=new URLSearchParams({visitorId:s});return sn(`/api/favorites?${n.toString()}`,In(e))},setFavorite(s){const e={coverId:s.coverId,visitorId:s.visitorId};return s.on!==void 0&&(e.on=s.on),sn("/api/favorites",{method:"POST",body:e})},comment(s){return sn("/api/comments",{method:"POST",body:s})},gallery(s,e,n){const a=new URLSearchParams({targets:s.join(","),visitorId:e});return sn(`/api/gallery?${a.toString()}`,In(n))},reactionViews(s,e){const n=new URLSearchParams({ids:s.join(",")});return sn(`/api/reaction-views?${n.toString()}`,In(e))},timeline(s){return sn("/api/timeline",In(s))},timelineFeed(s){return sn("/api/timeline/feed",In(s))},postTimeline(s){return sn("/api/timeline",{method:"POST",body:s})},searchPosts(s,e){return sn(`/api/search/posts?q=${encodeURIComponent(s)}`,In(e))},forumCategories(s){return sn("/api/forum/categories",In(s))},forumTopics(s,e){const n=new URLSearchParams;s.category!==void 0&&n.set("category",s.category),s.page!==void 0&&n.set("page",String(s.page));const a=n.size>0?`?${n.toString()}`:"";return sn(`/api/forum/topics${a}`,In(e))},forumTopic(s,e){return sn(`/api/forum/topics/${encodeURIComponent(s)}`,In(e))},forumReplies(s,e){return sn(`/api/forum/topics/${encodeURIComponent(s)}/replies`,In(e))},officialUpdates(s=60,e){return sn(`/api/official-updates?limit=${s}`,In(e))},profileTimeline(s,e){return sn(`/api/profiles/${encodeURIComponent(s)}/timeline`,In(e))},shareTimeline(s,e){return sn(`/api/timeline/${encodeURIComponent(s)}/share`,In(e))},blogShare(s){return sn("/api/blog/share",{method:"POST",body:s})}};function In(s){return s===void 0?{}:{signal:s}}async function IA(s,e){const n={headers:{Accept:"application/json","Cache-Control":"no-cache"}};try{const a=await fetch(s,n);if(!a.ok)return za($s("http",`HTTP ${a.status} em ${s}`,a.status));const o=await a.json();return xg(o)}catch{return za($s("network",`nao foi possivel carregar ${s}`))}}async function Wu(s,e,n){const a=await IA(s);return a.ok?a.value:e}const FA={generatedAt:"",songs:[],byKey:new Map,analysis:[],suggestions:[]},bm={site:"/data/site.json",analysis:"/data/analysis.json",suggestions:"/data/suggestions.json"};async function zA(s){const[e,n,a]=await Promise.all([Wu(bm.site,{generatedAt:"",channel:{name:"MAPHRA",channelId:"",avatar:null},totals:{songs:0,reactions:0,views:0},songs:[]}),Wu(bm.analysis,[]),Wu(bm.suggestions,[])]),o=new Map;for(const u of e.songs)o.set(u.key,u);return{generatedAt:e.generatedAt,songs:e.songs,byKey:o,analysis:n,suggestions:a}}const c0={generatedAt:"",source:"",biography:null,vision:null,gallery:null,i18n:null,analysis:[],suggestions:[]},BA="/data/content.json";async function HA(s){const e=await Wu(BA,c0);return typeof e!="object"||e===null?c0:e}const Al={visitor:"maphra-visitor",lang:"maphra-lang",favorites:"maphra-favorites"};function XM(){try{return window.localStorage}catch{return null}}function Sg(s){const e=XM();if(e===null)return null;try{return e.getItem(s)}catch{return null}}function yg(s,e){const n=XM();if(n===null)return!1;try{return n.setItem(s,e),!0}catch{return!1}}function GA(s,e){const n=Sg(s);if(n===null)return za({kind:"missing"});let a;try{a=JSON.parse(n)}catch{return za({kind:"parse"})}return e(a)?xg(a):za({kind:"shape"})}function VA(s,e,n){const a=GA(s,e);return a.ok?a.value:n}function kA(s,e){try{return yg(s,JSON.stringify(e))}catch{return!1}}function gy(s){return typeof s=="object"&&s!==null&&!Array.isArray(s)}function XA(){try{if(typeof window.crypto.randomUUID=="function")return window.crypto.randomUUID()}catch{}return`v-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`}function xr(){const s=Sg(Al.visitor);if(s!==null&&s.length>0)return s;const e=XA();return yg(Al.visitor,e),e}const qA={"nav.home":"Início","nav.covers":"Covers","nav.gallery":"Galeria","nav.bio":"Biografia","nav.vision":"Minha visão","nav.reactions":"Reações","nav.analysis":"Análises","nav.suggestions":"Sugestões","nav.posts":"Posts","nav.mcp":"MCP","nav.blog":"Blog","nav.forum":"Fórum","nav.rankings":"Rankings","nav.compilations":"Compilações","nav.news":"Novidades / Updates","nav.account":"Conta","lang.label":"Alternar idioma","menu.open":"Abrir menu","menu.close":"Fechar menu","stats.covers":"Covers","stats.views":"Visualizações","stats.reactions":"Reações","carousel.prev":"Anterior","carousel.next":"Próximo","carousel.ctaFallback":"Ver as reações →","carousel.hint":"Role o mouse ou deslize para o lado","search.label":"Busca universal","search.placeholder":"Buscar covers, reações, análises, posts…","search.empty":"Nada encontrado para","cover.notFound":"Cover não encontrado","cover.allCovers":"Ver todos os covers","cover.favorite":"Minha favorita","cover.favHintActive":"Esta é a sua favorita. Salvar outra troca o voto.","cover.favHintInactive":"Só dá para ter uma favorita por vez.","cover.favError":"não foi possível salvar a favorita agora","cover.published":"Publicado em","cover.views":"views","cover.reactions":"reações","cover.reactionsHeading":"Reações","cover.noReactions":"Sem reações registradas para este cover.","cover.staticPage":"Abrir a página estática completa","footer.legal":"arquivo não oficial de fãs.","fav.on":"favorita agora","fav.off":"cliques","fav.toastOn":"Agora esta e a sua favorita.","fav.toastOff":"Voto transferido.","community.commentPlaceholder":"Escreva um comentário...","community.commentSend":"Comentar","community.ratingLabel":"Sua nota","community.loading":"Carregando...","community.offline":"Sem conexão com o servidor — votos salvos neste navegador.","common.retry":"Tentar de novo","common.error":"Algo deu errado."},WA={"nav.home":"Home","nav.covers":"Covers","nav.gallery":"Gallery","nav.bio":"Biography","nav.vision":"My Vision","nav.reactions":"Reactions","nav.analysis":"Analyses","nav.suggestions":"Suggestions","nav.posts":"Posts","nav.mcp":"MCP","nav.blog":"Blog","nav.forum":"Forum","nav.rankings":"Rankings","nav.compilations":"Compilations","nav.news":"Updates","nav.account":"Account","lang.label":"Switch language","menu.open":"Open menu","menu.close":"Close menu","stats.covers":"Covers","stats.views":"Views","stats.reactions":"Reactions","carousel.prev":"Previous","carousel.next":"Next","carousel.ctaFallback":"See reactions →","carousel.hint":"Scroll or swipe sideways","search.label":"Universal search","search.placeholder":"Search covers, reactions, analyses, posts…","search.empty":"Nothing found for","cover.notFound":"Cover not found","cover.allCovers":"See all covers","cover.favorite":"My favorite","cover.favHintActive":"This is your favorite. Saving another moves your vote.","cover.favHintInactive":"You can only have one favorite at a time.","cover.favError":"could not save your favorite right now","cover.published":"Published on","cover.views":"views","cover.reactions":"reactions","cover.reactionsHeading":"Reactions","cover.noReactions":"No reactions recorded for this cover.","cover.staticPage":"Open full static page","footer.legal":"unofficial fan archive.","fav.on":"your favorite now","fav.off":"clicks","fav.toastOn":"This is now your favorite.","fav.toastOff":"Vote moved.","community.commentPlaceholder":"Write a comment...","community.commentSend":"Comment","community.ratingLabel":"Your rating","community.loading":"Loading...","community.offline":"No server connection — votes saved in this browser.","common.retry":"Try again","common.error":"Something went wrong."},YA={pt:qA,en:WA},f0=new Set;function jA(){const s=Sg(Al.lang);return s==="pt"||s==="en"?s:(typeof document<"u"?document.documentElement.lang:"pt-BR").startsWith("en")?"en":"pt"}let Rl=jA();typeof document<"u"&&(document.documentElement.lang=Rl==="en"?"en":"pt-BR");function ZA(){return Rl}function KA(s){return f0.add(s),()=>{f0.delete(s)}}function Ms(){return xe.useSyncExternalStore(KA,ZA,()=>"pt")}function Yt(s,e=Rl){const a=YA[e][s];return a===void 0?s:a}function QA(s){if(s===Rl){typeof document<"u"&&(document.documentElement.lang=s==="en"?"en":"pt-BR");return}Rl=s,yg(Al.lang,s),typeof document<"u"&&(document.documentElement.lang=s==="en"?"en":"pt-BR",JA(),document.dispatchEvent(new CustomEvent("langchange",{detail:{lang:s}})));for(const e of f0)e()}function JA(s=document){for(const e of s.querySelectorAll("[data-i18n]")){const n=e.dataset.i18n;n!==void 0&&(e.textContent=Yt(n))}for(const e of s.querySelectorAll("[data-i18n-placeholder]")){const n=e.dataset.i18nPlaceholder;n!==void 0&&e.setAttribute("placeholder",Yt(n))}}function d0(s,e=Rl){return s.toLocaleString(e==="en"?"en-US":"pt-BR")}const $A=["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];function Tm(s){return s<10?`0${s}`:String(s)}function qM(s){const e=Number.isFinite(s)?s:0,n=a=>a.toFixed(1).replace(".0","").replace(".",",");return e>=1e9?`${n(e/1e9)} bi`:e>=1e6?`${n(e/1e6)} mi`:e>=1e3?`${n(e/1e3)} mil`:String(e)}function WM(s){const e=Math.max(0,Math.floor(s));if(e===0)return"";const n=Math.floor(e/3600),a=Math.floor(e%3600/60),o=e%60;return n>0?`${n}:${Tm(a)}:${Tm(o)}`:`${a}:${Tm(o)}`}function YM(s){if(s==null||s.length===0)return"—";const e=new Date(s);if(Number.isNaN(e.getTime()))return"—";const n=$A[e.getMonth()]??"";return`${e.getDate()} de ${n} de ${e.getFullYear()}`}const eR={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function tR(s){return s==null?"":String(s).replace(/[&<>"']/g,e=>eR[e]??e)}function h0(s){return s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}function _y(s){return s.trim().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-zA-Z0-9\s]+/g,"").trim().replace(/\s+/g,"_").toLowerCase()}function jM(s,e){return`${_y(s)}-${_y(e)}`}function nR(s){return`/cover/${jM(s.artist,s.song)}/`}function iR(s,e){let n=e;try{n=decodeURIComponent(e)}catch{n=e}const a=n.trim().toLowerCase();return s.find(o=>jM(o.artist,o.song)===a||o.key.toLowerCase()===a)}const Mg="187",aR=0,vy=1,rR=2,gd=1,sR=2,Gu=3,ro=0,Si=1,gr=2,yl=0,Yu=1,p0=2,xy=3,Sy=4,oR=5,gl=100,lR=101,uR=102,cR=103,fR=104,dR=200,hR=201,pR=202,mR=203,ZM=204,KM=205,gR=206,_R=207,vR=208,xR=209,SR=210,yR=211,MR=212,ER=213,bR=214,m0=0,g0=1,_0=2,Ju=3,v0=4,x0=5,S0=6,y0=7,QM=0,TR=1,AR=2,Sr=0,JM=1,$M=2,eE=3,Eg=4,tE=5,nE=6,iE=7,aE=300,Cl=301,$u=302,Am=303,Rm=304,M0=1e3,vr=1001,E0=1002,Jn=1003,RR=1004,kf=1005,xi=1006,Cm=1007,cs=1008,sa=1009,rE=1010,sE=1011,ec=1012,bg=1013,Xa=1014,Ha=1015,qa=1016,Tg=1017,Ag=1018,wl=1020,oE=35902,lE=35899,uE=1021,cE=1022,Ga=1023,vs=1026,fs=1027,fE=1028,Rg=1029,so=1030,Cg=1031,wg=1033,_d=33776,vd=33777,xd=33778,Sd=33779,b0=35840,T0=35841,A0=35842,R0=35843,C0=36196,w0=37492,N0=37496,D0=37488,L0=37489,Rd=37490,U0=37491,O0=37808,P0=37809,I0=37810,F0=37811,z0=37812,B0=37813,H0=37814,G0=37815,V0=37816,k0=37817,X0=37818,q0=37819,W0=37820,Y0=37821,j0=36492,Z0=36494,K0=36495,Q0=36283,J0=36284,Cd=36285,$0=36286,CR=3200,yy=0,wR=1,_r="",_i="srgb",wd="srgb-linear",Nd="linear",tn="srgb",wm=7680,NR=519,DR=512,LR=513,UR=514,dE=515,OR=516,PR=517,hE=518,pE=519,IR=35044,My="300 es",Ma=2e3,Dd=2001;function FR(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function tc(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function zR(){const s=tc("canvas");return s.style.display="block",s}const Ey={};function by(...s){const e="THREE."+s.shift();console.log(e,...s)}function mE(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=s[1];n&&n.isStackTrace?s[0]+=" "+n.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ht(...s){s=mE(s);const e="THREE."+s.shift();{const n=s[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...s)}}function kt(...s){s=mE(s);const e="THREE."+s.shift();{const n=s[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...s)}}function yd(...s){const e=s.join(" ");e in Ey||(Ey[e]=!0,ht(...s))}function BR(s,e,n){return new Promise(function(a,o){function u(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(u,n);break;default:a()}}setTimeout(u,n)})}const HR={[m0]:m0,[_0]:S0,[v0]:v0,[Ju]:x0,[g0]:g0,[S0]:_0,[y0]:y0,[x0]:Ju};class lo{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const a=this._listeners;a[e]===void 0&&(a[e]=[]),a[e].indexOf(n)===-1&&a[e].push(n)}hasEventListener(e,n){const a=this._listeners;return a===void 0?!1:a[e]!==void 0&&a[e].indexOf(n)!==-1}removeEventListener(e,n){const a=this._listeners;if(a===void 0)return;const o=a[e];if(o!==void 0){const u=o.indexOf(n);u!==-1&&o.splice(u,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const a=n[e.type];if(a!==void 0){e.target=this;const o=a.slice(0);for(let u=0,c=o.length;u<c;u++)o[u].call(this,e);e.target=null}}}const ni=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nm=Math.PI/180,eg=180/Math.PI;function pc(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(ni[s&255]+ni[s>>8&255]+ni[s>>16&255]+ni[s>>24&255]+"-"+ni[e&255]+ni[e>>8&255]+"-"+ni[e>>16&15|64]+ni[e>>24&255]+"-"+ni[n&63|128]+ni[n>>8&255]+"-"+ni[n>>16&255]+ni[n>>24&255]+ni[a&255]+ni[a>>8&255]+ni[a>>16&255]+ni[a>>24&255]).toLowerCase()}function zt(s,e,n){return Math.max(e,Math.min(n,s))}function GR(s,e){return(s%e+e)%e}function Dm(s,e,n){return(1-n)*s+n*e}function VR(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ng(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kR(s,e){if(e.constructor===Float32Array)return s;const n=Ng(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/n,-1)}function XR(s,e){if(e.constructor===Float32Array)return s;const n=Ng(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*n)}class jt{static{this.prototype.isVector2=!0}constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,a=this.y,o=e.elements;return this.x=o[0]*n+o[3]*a+o[6],this.y=o[1]*n+o[4]*a+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=zt(this.x,e.x,n.x),this.y=zt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=zt(this.x,e,n),this.y=zt(this.y,e,n),this}clampLength(e,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(zt(a,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const a=this.dot(e)/n;return Math.acos(zt(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,a=this.y-e.y;return n*n+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,a){return this.x=e.x+(n.x-e.x)*a,this.y=e.y+(n.y-e.y)*a,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const a=Math.cos(n),o=Math.sin(n),u=this.x-e.x,c=this.y-e.y;return this.x=u*a-c*o+e.x,this.y=u*o+c*a+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Fl{constructor(e=0,n=0,a=0,o=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=a,this._w=o}static slerpFlat(e,n,a,o,u,c,d){let p=a[o+0],m=a[o+1],g=a[o+2],_=a[o+3],v=u[c+0],x=u[c+1],E=u[c+2],M=u[c+3];if(_!==M||p!==v||m!==x||g!==E){let S=p*v+m*x+g*E+_*M;S<0&&(v=-v,x=-x,E=-E,M=-M,S=-S);let b=1-d;if(S<.9995){const A=Math.acos(S),O=Math.sin(A);b=Math.sin(b*A)/O,d=Math.sin(d*A)/O,p=p*b+v*d,m=m*b+x*d,g=g*b+E*d,_=_*b+M*d}else{p=p*b+v*d,m=m*b+x*d,g=g*b+E*d,_=_*b+M*d;const A=1/Math.sqrt(p*p+m*m+g*g+_*_);p*=A,m*=A,g*=A,_*=A}}e[n]=p,e[n+1]=m,e[n+2]=g,e[n+3]=_}static multiplyQuaternionsFlat(e,n,a,o,u,c){const d=a[o],p=a[o+1],m=a[o+2],g=a[o+3],_=u[c],v=u[c+1],x=u[c+2],E=u[c+3];return e[n]=d*E+g*_+p*x-m*v,e[n+1]=p*E+g*v+m*_-d*x,e[n+2]=m*E+g*x+d*v-p*_,e[n+3]=g*E-d*_-p*v-m*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,a,o){return this._x=e,this._y=n,this._z=a,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const a=e._x,o=e._y,u=e._z,c=e._order,d=Math.cos,p=Math.sin,m=d(a/2),g=d(o/2),_=d(u/2),v=p(a/2),x=p(o/2),E=p(u/2);switch(c){case"XYZ":this._x=v*g*_+m*x*E,this._y=m*x*_-v*g*E,this._z=m*g*E+v*x*_,this._w=m*g*_-v*x*E;break;case"YXZ":this._x=v*g*_+m*x*E,this._y=m*x*_-v*g*E,this._z=m*g*E-v*x*_,this._w=m*g*_+v*x*E;break;case"ZXY":this._x=v*g*_-m*x*E,this._y=m*x*_+v*g*E,this._z=m*g*E+v*x*_,this._w=m*g*_-v*x*E;break;case"ZYX":this._x=v*g*_-m*x*E,this._y=m*x*_+v*g*E,this._z=m*g*E-v*x*_,this._w=m*g*_+v*x*E;break;case"YZX":this._x=v*g*_+m*x*E,this._y=m*x*_+v*g*E,this._z=m*g*E-v*x*_,this._w=m*g*_-v*x*E;break;case"XZY":this._x=v*g*_-m*x*E,this._y=m*x*_-v*g*E,this._z=m*g*E+v*x*_,this._w=m*g*_+v*x*E;break;default:ht("Quaternion: .setFromEuler() encountered an unknown order: "+c)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const a=n/2,o=Math.sin(a);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(a),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,a=n[0],o=n[4],u=n[8],c=n[1],d=n[5],p=n[9],m=n[2],g=n[6],_=n[10],v=a+d+_;if(v>0){const x=.5/Math.sqrt(v+1);this._w=.25/x,this._x=(g-p)*x,this._y=(u-m)*x,this._z=(c-o)*x}else if(a>d&&a>_){const x=2*Math.sqrt(1+a-d-_);this._w=(g-p)/x,this._x=.25*x,this._y=(o+c)/x,this._z=(u+m)/x}else if(d>_){const x=2*Math.sqrt(1+d-a-_);this._w=(u-m)/x,this._x=(o+c)/x,this._y=.25*x,this._z=(p+g)/x}else{const x=2*Math.sqrt(1+_-a-d);this._w=(c-o)/x,this._x=(u+m)/x,this._y=(p+g)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let a=e.dot(n)+1;return a<1e-8?(a=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=a):(this._x=0,this._y=-e.z,this._z=e.y,this._w=a)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=a),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(zt(this.dot(e),-1,1)))}rotateTowards(e,n){const a=this.angleTo(e);if(a===0)return this;const o=Math.min(1,n/a);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const a=e._x,o=e._y,u=e._z,c=e._w,d=n._x,p=n._y,m=n._z,g=n._w;return this._x=a*g+c*d+o*m-u*p,this._y=o*g+c*p+u*d-a*m,this._z=u*g+c*m+a*p-o*d,this._w=c*g-a*d-o*p-u*m,this._onChangeCallback(),this}slerp(e,n){let a=e._x,o=e._y,u=e._z,c=e._w,d=this.dot(e);d<0&&(a=-a,o=-o,u=-u,c=-c,d=-d);let p=1-n;if(d<.9995){const m=Math.acos(d),g=Math.sin(m);p=Math.sin(p*m)/g,n=Math.sin(n*m)/g,this._x=this._x*p+a*n,this._y=this._y*p+o*n,this._z=this._z*p+u*n,this._w=this._w*p+c*n,this._onChangeCallback()}else this._x=this._x*p+a*n,this._y=this._y*p+o*n,this._z=this._z*p+u*n,this._w=this._w*p+c*n,this.normalize();return this}slerpQuaternions(e,n,a){return this.copy(e).slerp(n,a)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),a=Math.random(),o=Math.sqrt(1-a),u=Math.sqrt(a);return this.set(o*Math.sin(e),o*Math.cos(e),u*Math.sin(n),u*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class pe{static{this.prototype.isVector3=!0}constructor(e=0,n=0,a=0){this.x=e,this.y=n,this.z=a}set(e,n,a){return a===void 0&&(a=this.z),this.x=e,this.y=n,this.z=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Ty.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Ty.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,a=this.y,o=this.z,u=e.elements;return this.x=u[0]*n+u[3]*a+u[6]*o,this.y=u[1]*n+u[4]*a+u[7]*o,this.z=u[2]*n+u[5]*a+u[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,a=this.y,o=this.z,u=e.elements,c=1/(u[3]*n+u[7]*a+u[11]*o+u[15]);return this.x=(u[0]*n+u[4]*a+u[8]*o+u[12])*c,this.y=(u[1]*n+u[5]*a+u[9]*o+u[13])*c,this.z=(u[2]*n+u[6]*a+u[10]*o+u[14])*c,this}applyQuaternion(e){const n=this.x,a=this.y,o=this.z,u=e.x,c=e.y,d=e.z,p=e.w,m=2*(c*o-d*a),g=2*(d*n-u*o),_=2*(u*a-c*n);return this.x=n+p*m+c*_-d*g,this.y=a+p*g+d*m-u*_,this.z=o+p*_+u*g-c*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,a=this.y,o=this.z,u=e.elements;return this.x=u[0]*n+u[4]*a+u[8]*o,this.y=u[1]*n+u[5]*a+u[9]*o,this.z=u[2]*n+u[6]*a+u[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=zt(this.x,e.x,n.x),this.y=zt(this.y,e.y,n.y),this.z=zt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=zt(this.x,e,n),this.y=zt(this.y,e,n),this.z=zt(this.z,e,n),this}clampLength(e,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(zt(a,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,a){return this.x=e.x+(n.x-e.x)*a,this.y=e.y+(n.y-e.y)*a,this.z=e.z+(n.z-e.z)*a,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const a=e.x,o=e.y,u=e.z,c=n.x,d=n.y,p=n.z;return this.x=o*p-u*d,this.y=u*c-a*p,this.z=a*d-o*c,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const a=e.dot(this)/n;return this.copy(e).multiplyScalar(a)}projectOnPlane(e){return Lm.copy(this).projectOnVector(e),this.sub(Lm)}reflect(e){return this.sub(Lm.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const a=this.dot(e)/n;return Math.acos(zt(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,a=this.y-e.y,o=this.z-e.z;return n*n+a*a+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,a){const o=Math.sin(n)*e;return this.x=o*Math.sin(a),this.y=Math.cos(n)*e,this.z=o*Math.cos(a),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,a){return this.x=e*Math.sin(n),this.y=a,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),a=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=a,this.z=o,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,a=Math.sqrt(1-n*n);return this.x=a*Math.cos(e),this.y=n,this.z=a*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Lm=new pe,Ty=new Fl;class St{static{this.prototype.isMatrix3=!0}constructor(e,n,a,o,u,c,d,p,m){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,a,o,u,c,d,p,m)}set(e,n,a,o,u,c,d,p,m){const g=this.elements;return g[0]=e,g[1]=o,g[2]=d,g[3]=n,g[4]=u,g[5]=p,g[6]=a,g[7]=c,g[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,a=e.elements;return n[0]=a[0],n[1]=a[1],n[2]=a[2],n[3]=a[3],n[4]=a[4],n[5]=a[5],n[6]=a[6],n[7]=a[7],n[8]=a[8],this}extractBasis(e,n,a){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const a=e.elements,o=n.elements,u=this.elements,c=a[0],d=a[3],p=a[6],m=a[1],g=a[4],_=a[7],v=a[2],x=a[5],E=a[8],M=o[0],S=o[3],b=o[6],A=o[1],O=o[4],w=o[7],I=o[2],F=o[5],T=o[8];return u[0]=c*M+d*A+p*I,u[3]=c*S+d*O+p*F,u[6]=c*b+d*w+p*T,u[1]=m*M+g*A+_*I,u[4]=m*S+g*O+_*F,u[7]=m*b+g*w+_*T,u[2]=v*M+x*A+E*I,u[5]=v*S+x*O+E*F,u[8]=v*b+x*w+E*T,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],a=e[1],o=e[2],u=e[3],c=e[4],d=e[5],p=e[6],m=e[7],g=e[8];return n*c*g-n*d*m-a*u*g+a*d*p+o*u*m-o*c*p}invert(){const e=this.elements,n=e[0],a=e[1],o=e[2],u=e[3],c=e[4],d=e[5],p=e[6],m=e[7],g=e[8],_=g*c-d*m,v=d*p-g*u,x=m*u-c*p,E=n*_+a*v+o*x;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/E;return e[0]=_*M,e[1]=(o*m-g*a)*M,e[2]=(d*a-o*c)*M,e[3]=v*M,e[4]=(g*n-o*p)*M,e[5]=(o*u-d*n)*M,e[6]=x*M,e[7]=(a*p-m*n)*M,e[8]=(c*n-a*u)*M,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,a,o,u,c,d){const p=Math.cos(u),m=Math.sin(u);return this.set(a*p,a*m,-a*(p*c+m*d)+c+e,-o*m,o*p,-o*(-m*c+p*d)+d+n,0,0,1),this}scale(e,n){return yd("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Um.makeScale(e,n)),this}rotate(e){return yd("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Um.makeRotation(-e)),this}translate(e,n){return yd("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Um.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),a=Math.sin(e);return this.set(n,-a,0,a,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,a=e.elements;for(let o=0;o<9;o++)if(n[o]!==a[o])return!1;return!0}fromArray(e,n=0){for(let a=0;a<9;a++)this.elements[a]=e[a+n];return this}toArray(e=[],n=0){const a=this.elements;return e[n]=a[0],e[n+1]=a[1],e[n+2]=a[2],e[n+3]=a[3],e[n+4]=a[4],e[n+5]=a[5],e[n+6]=a[6],e[n+7]=a[7],e[n+8]=a[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Um=new St,Ay=new St().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ry=new St().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qR(){const s={enabled:!0,workingColorSpace:wd,spaces:{},convert:function(o,u,c){return this.enabled===!1||u===c||!u||!c||(this.spaces[u].transfer===tn&&(o.r=yr(o.r),o.g=yr(o.g),o.b=yr(o.b)),this.spaces[u].primaries!==this.spaces[c].primaries&&(o.applyMatrix3(this.spaces[u].toXYZ),o.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===tn&&(o.r=Ml(o.r),o.g=Ml(o.g),o.b=Ml(o.b))),o},workingToColorSpace:function(o,u){return this.convert(o,this.workingColorSpace,u)},colorSpaceToWorking:function(o,u){return this.convert(o,u,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===_r?Nd:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,u=this.workingColorSpace){return o.fromArray(this.spaces[u].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,u,c){return o.copy(this.spaces[c].fromXYZ).multiply(this.spaces[u].toXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],a=[.3127,.329];return s.define({[wd]:{primaries:e,whitePoint:a,transfer:Nd,toXYZ:Ay,fromXYZ:Ry,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:_i},outputColorSpaceConfig:{drawingBufferColorSpace:_i}},[_i]:{primaries:e,whitePoint:a,transfer:tn,toXYZ:Ay,fromXYZ:Ry,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:_i}}}),s}const Ft=qR();function yr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ml(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let tl;class WR{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let a;if(e instanceof HTMLCanvasElement)a=e;else{tl===void 0&&(tl=tc("canvas")),tl.width=e.width,tl.height=e.height;const o=tl.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),a=tl}return a.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=tc("canvas");n.width=e.width,n.height=e.height;const a=n.getContext("2d");a.drawImage(e,0,0,e.width,e.height);const o=a.getImageData(0,0,e.width,e.height),u=o.data;for(let c=0;c<u.length;c++)u[c]=yr(u[c]/255)*255;return a.putImageData(o,0,0),n}else if(e.data){const n=e.data.slice(0);for(let a=0;a<n.length;a++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[a]=Math.floor(yr(n[a]/255)*255):n[a]=yr(n[a]);return{data:n,width:e.width,height:e.height}}else return ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let YR=0;class Dg{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:YR++}),this.uuid=pc(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const a={uuid:this.uuid,url:""},o=this.data;if(o!==null){let u;if(Array.isArray(o)){u=[];for(let c=0,d=o.length;c<d;c++)o[c].isDataTexture?u.push(Om(o[c].image)):u.push(Om(o[c]))}else u=Om(o);a.url=u}return n||(e.images[this.uuid]=a),a}}function Om(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?WR.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ht("Texture: Unable to serialize Texture."),{})}let jR=0;const Pm=new pe;class $n extends lo{constructor(e=$n.DEFAULT_IMAGE,n=$n.DEFAULT_MAPPING,a=vr,o=vr,u=xi,c=cs,d=Ga,p=sa,m=$n.DEFAULT_ANISOTROPY,g=_r){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jR++}),this.uuid=pc(),this.name="",this.source=new Dg(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=a,this.wrapT=o,this.magFilter=u,this.minFilter=c,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=p,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new St,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Pm).x}get height(){return this.source.getSize(Pm).y}get depth(){return this.source.getSize(Pm).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const a=e[n];if(a===void 0){ht(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const o=this[n];if(o===void 0){ht(`Texture.setValues(): property '${n}' does not exist.`);continue}o&&a&&o.isVector2&&a.isVector2||o&&a&&o.isVector3&&a.isVector3||o&&a&&o.isMatrix3&&a.isMatrix3?o.copy(a):this[n]=a}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const a={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),n||(e.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==aE)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case M0:e.x=e.x-Math.floor(e.x);break;case vr:e.x=e.x<0?0:1;break;case E0:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case M0:e.y=e.y-Math.floor(e.y);break;case vr:e.y=e.y<0?0:1;break;case E0:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=aE;$n.DEFAULT_ANISOTROPY=1;class Un{static{this.prototype.isVector4=!0}constructor(e=0,n=0,a=0,o=1){this.x=e,this.y=n,this.z=a,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,a,o){return this.x=e,this.y=n,this.z=a,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,a=this.y,o=this.z,u=this.w,c=e.elements;return this.x=c[0]*n+c[4]*a+c[8]*o+c[12]*u,this.y=c[1]*n+c[5]*a+c[9]*o+c[13]*u,this.z=c[2]*n+c[6]*a+c[10]*o+c[14]*u,this.w=c[3]*n+c[7]*a+c[11]*o+c[15]*u,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,a,o,u;const p=e.elements,m=p[0],g=p[4],_=p[8],v=p[1],x=p[5],E=p[9],M=p[2],S=p[6],b=p[10];if(Math.abs(g-v)<.01&&Math.abs(_-M)<.01&&Math.abs(E-S)<.01){if(Math.abs(g+v)<.1&&Math.abs(_+M)<.1&&Math.abs(E+S)<.1&&Math.abs(m+x+b-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const O=(m+1)/2,w=(x+1)/2,I=(b+1)/2,F=(g+v)/4,T=(_+M)/4,N=(E+S)/4;return O>w&&O>I?O<.01?(a=0,o=.707106781,u=.707106781):(a=Math.sqrt(O),o=F/a,u=T/a):w>I?w<.01?(a=.707106781,o=0,u=.707106781):(o=Math.sqrt(w),a=F/o,u=N/o):I<.01?(a=.707106781,o=.707106781,u=0):(u=Math.sqrt(I),a=T/u,o=N/u),this.set(a,o,u,n),this}let A=Math.sqrt((S-E)*(S-E)+(_-M)*(_-M)+(v-g)*(v-g));return Math.abs(A)<.001&&(A=1),this.x=(S-E)/A,this.y=(_-M)/A,this.z=(v-g)/A,this.w=Math.acos((m+x+b-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=zt(this.x,e.x,n.x),this.y=zt(this.y,e.y,n.y),this.z=zt(this.z,e.z,n.z),this.w=zt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=zt(this.x,e,n),this.y=zt(this.y,e,n),this.z=zt(this.z,e,n),this.w=zt(this.w,e,n),this}clampLength(e,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(zt(a,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,a){return this.x=e.x+(n.x-e.x)*a,this.y=e.y+(n.y-e.y)*a,this.z=e.z+(n.z-e.z)*a,this.w=e.w+(n.w-e.w)*a,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ZR extends lo{constructor(e=1,n=1,a={}){super(),a=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},a),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=a.depth,this.scissor=new Un(0,0,e,n),this.scissorTest=!1,this.viewport=new Un(0,0,e,n),this.textures=[];const o=a.count;for(let u=0;u<o;u++)this.textures[u]=new $n({width:e,height:n,depth:a.depth}),this.textures[u].isRenderTargetTexture=!0,this.textures[u].renderTarget=this;this._setTextureOptions(a),this.depthBuffer=a.depthBuffer,this.stencilBuffer=a.stencilBuffer,this.resolveColorBuffer=a.resolveColorBuffer,this.resolveDepthBuffer=a.resolveDepthBuffer,this.resolveStencilBuffer=a.resolveStencilBuffer,this.storeMultisampledColorBuffer=a.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=a.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=a.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=a.depthTexture,this.samples=a.samples,this.multiview=a.multiview,this.useArrayDepthTexture=a.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:xi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let a=0;a<this.textures.length;a++)this.textures[a].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,a=1){if(this.width!==e||this.height!==n||this.depth!==a){this.width=e,this.height=n,this.depth=a;for(let o=0,u=this.textures.length;o<u;o++)this.textures[o].image.width=e,this.textures[o].image.height=n,this.textures[o].image.depth=a,this.textures[o].isData3DTexture!==!0&&(this.textures[o].isArrayTexture=this.textures[o].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,a=e.textures.length;n<a;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const o=Object.assign({},e.textures[n].image);this.textures[n].source=new Dg(o)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ka extends ZR{constructor(e=1,n=1,a={}){super(e,n,a),this.isWebGLRenderTarget=!0}}class gE extends $n{constructor(e=null,n=1,a=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:a,depth:o},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class KR extends $n{constructor(e=null,n=1,a=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:a,depth:o},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Sn{static{this.prototype.isMatrix4=!0}constructor(e,n,a,o,u,c,d,p,m,g,_,v,x,E,M,S){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,a,o,u,c,d,p,m,g,_,v,x,E,M,S)}set(e,n,a,o,u,c,d,p,m,g,_,v,x,E,M,S){const b=this.elements;return b[0]=e,b[4]=n,b[8]=a,b[12]=o,b[1]=u,b[5]=c,b[9]=d,b[13]=p,b[2]=m,b[6]=g,b[10]=_,b[14]=v,b[3]=x,b[7]=E,b[11]=M,b[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Sn().fromArray(this.elements)}copy(e){const n=this.elements,a=e.elements;return n[0]=a[0],n[1]=a[1],n[2]=a[2],n[3]=a[3],n[4]=a[4],n[5]=a[5],n[6]=a[6],n[7]=a[7],n[8]=a[8],n[9]=a[9],n[10]=a[10],n[11]=a[11],n[12]=a[12],n[13]=a[13],n[14]=a[14],n[15]=a[15],this}copyPosition(e){const n=this.elements,a=e.elements;return n[12]=a[12],n[13]=a[13],n[14]=a[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,a){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),a.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this)}makeBasis(e,n,a){return this.set(e.x,n.x,a.x,0,e.y,n.y,a.y,0,e.z,n.z,a.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,a=e.elements,o=1/nl.setFromMatrixColumn(e,0).length(),u=1/nl.setFromMatrixColumn(e,1).length(),c=1/nl.setFromMatrixColumn(e,2).length();return n[0]=a[0]*o,n[1]=a[1]*o,n[2]=a[2]*o,n[3]=0,n[4]=a[4]*u,n[5]=a[5]*u,n[6]=a[6]*u,n[7]=0,n[8]=a[8]*c,n[9]=a[9]*c,n[10]=a[10]*c,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,a=e.x,o=e.y,u=e.z,c=Math.cos(a),d=Math.sin(a),p=Math.cos(o),m=Math.sin(o),g=Math.cos(u),_=Math.sin(u);if(e.order==="XYZ"){const v=c*g,x=c*_,E=d*g,M=d*_;n[0]=p*g,n[4]=-p*_,n[8]=m,n[1]=x+E*m,n[5]=v-M*m,n[9]=-d*p,n[2]=M-v*m,n[6]=E+x*m,n[10]=c*p}else if(e.order==="YXZ"){const v=p*g,x=p*_,E=m*g,M=m*_;n[0]=v+M*d,n[4]=E*d-x,n[8]=c*m,n[1]=c*_,n[5]=c*g,n[9]=-d,n[2]=x*d-E,n[6]=M+v*d,n[10]=c*p}else if(e.order==="ZXY"){const v=p*g,x=p*_,E=m*g,M=m*_;n[0]=v-M*d,n[4]=-c*_,n[8]=E+x*d,n[1]=x+E*d,n[5]=c*g,n[9]=M-v*d,n[2]=-c*m,n[6]=d,n[10]=c*p}else if(e.order==="ZYX"){const v=c*g,x=c*_,E=d*g,M=d*_;n[0]=p*g,n[4]=E*m-x,n[8]=v*m+M,n[1]=p*_,n[5]=M*m+v,n[9]=x*m-E,n[2]=-m,n[6]=d*p,n[10]=c*p}else if(e.order==="YZX"){const v=c*p,x=c*m,E=d*p,M=d*m;n[0]=p*g,n[4]=M-v*_,n[8]=E*_+x,n[1]=_,n[5]=c*g,n[9]=-d*g,n[2]=-m*g,n[6]=x*_+E,n[10]=v-M*_}else if(e.order==="XZY"){const v=c*p,x=c*m,E=d*p,M=d*m;n[0]=p*g,n[4]=-_,n[8]=m*g,n[1]=v*_+M,n[5]=c*g,n[9]=x*_-E,n[2]=E*_-x,n[6]=d*g,n[10]=M*_+v}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(QR,e,JR)}lookAt(e,n,a){const o=this.elements;return Ii.subVectors(e,n),Ii.lengthSq()===0&&(Ii.z=1),Ii.normalize(),as.crossVectors(a,Ii),as.lengthSq()===0&&(Math.abs(a.z)===1?Ii.x+=1e-4:Ii.z+=1e-4,Ii.normalize(),as.crossVectors(a,Ii)),as.normalize(),Xf.crossVectors(Ii,as),o[0]=as.x,o[4]=Xf.x,o[8]=Ii.x,o[1]=as.y,o[5]=Xf.y,o[9]=Ii.y,o[2]=as.z,o[6]=Xf.z,o[10]=Ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const a=e.elements,o=n.elements,u=this.elements,c=a[0],d=a[4],p=a[8],m=a[12],g=a[1],_=a[5],v=a[9],x=a[13],E=a[2],M=a[6],S=a[10],b=a[14],A=a[3],O=a[7],w=a[11],I=a[15],F=o[0],T=o[4],N=o[8],z=o[12],B=o[1],q=o[5],Q=o[9],ae=o[13],G=o[2],$=o[6],V=o[10],k=o[14],se=o[3],ne=o[7],ue=o[11],Me=o[15];return u[0]=c*F+d*B+p*G+m*se,u[4]=c*T+d*q+p*$+m*ne,u[8]=c*N+d*Q+p*V+m*ue,u[12]=c*z+d*ae+p*k+m*Me,u[1]=g*F+_*B+v*G+x*se,u[5]=g*T+_*q+v*$+x*ne,u[9]=g*N+_*Q+v*V+x*ue,u[13]=g*z+_*ae+v*k+x*Me,u[2]=E*F+M*B+S*G+b*se,u[6]=E*T+M*q+S*$+b*ne,u[10]=E*N+M*Q+S*V+b*ue,u[14]=E*z+M*ae+S*k+b*Me,u[3]=A*F+O*B+w*G+I*se,u[7]=A*T+O*q+w*$+I*ne,u[11]=A*N+O*Q+w*V+I*ue,u[15]=A*z+O*ae+w*k+I*Me,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],a=e[4],o=e[8],u=e[12],c=e[1],d=e[5],p=e[9],m=e[13],g=e[2],_=e[6],v=e[10],x=e[14],E=e[3],M=e[7],S=e[11],b=e[15],A=p*x-m*v,O=d*x-m*_,w=d*v-p*_,I=c*x-m*g,F=c*v-p*g,T=c*_-d*g;return n*(M*A-S*O+b*w)-a*(E*A-S*I+b*F)+o*(E*O-M*I+b*T)-u*(E*w-M*F+S*T)}determinantAffine(){const e=this.elements,n=e[0],a=e[4],o=e[8],u=e[1],c=e[5],d=e[9],p=e[2],m=e[6],g=e[10];return n*(c*g-d*m)-a*(u*g-d*p)+o*(u*m-c*p)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,a){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=n,o[14]=a),this}invert(){const e=this.elements,n=e[0],a=e[1],o=e[2],u=e[3],c=e[4],d=e[5],p=e[6],m=e[7],g=e[8],_=e[9],v=e[10],x=e[11],E=e[12],M=e[13],S=e[14],b=e[15],A=n*d-a*c,O=n*p-o*c,w=n*m-u*c,I=a*p-o*d,F=a*m-u*d,T=o*m-u*p,N=g*M-_*E,z=g*S-v*E,B=g*b-x*E,q=_*S-v*M,Q=_*b-x*M,ae=v*b-x*S,G=A*ae-O*Q+w*q+I*B-F*z+T*N;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const $=1/G;return e[0]=(d*ae-p*Q+m*q)*$,e[1]=(o*Q-a*ae-u*q)*$,e[2]=(M*T-S*F+b*I)*$,e[3]=(v*F-_*T-x*I)*$,e[4]=(p*B-c*ae-m*z)*$,e[5]=(n*ae-o*B+u*z)*$,e[6]=(S*w-E*T-b*O)*$,e[7]=(g*T-v*w+x*O)*$,e[8]=(c*Q-d*B+m*N)*$,e[9]=(a*B-n*Q-u*N)*$,e[10]=(E*F-M*w+b*A)*$,e[11]=(_*w-g*F-x*A)*$,e[12]=(d*z-c*q-p*N)*$,e[13]=(n*q-a*z+o*N)*$,e[14]=(M*O-E*I-S*A)*$,e[15]=(g*I-_*O+v*A)*$,this}scale(e){const n=this.elements,a=e.x,o=e.y,u=e.z;return n[0]*=a,n[4]*=o,n[8]*=u,n[1]*=a,n[5]*=o,n[9]*=u,n[2]*=a,n[6]*=o,n[10]*=u,n[3]*=a,n[7]*=o,n[11]*=u,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],a=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,a,o))}makeTranslation(e,n,a){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,a,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),a=Math.sin(e);return this.set(1,0,0,0,0,n,-a,0,0,a,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),a=Math.sin(e);return this.set(n,0,a,0,0,1,0,0,-a,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),a=Math.sin(e);return this.set(n,-a,0,0,a,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const a=Math.cos(n),o=Math.sin(n),u=1-a,c=e.x,d=e.y,p=e.z,m=u*c,g=u*d;return this.set(m*c+a,m*d-o*p,m*p+o*d,0,m*d+o*p,g*d+a,g*p-o*c,0,m*p-o*d,g*p+o*c,u*p*p+a,0,0,0,0,1),this}makeScale(e,n,a){return this.set(e,0,0,0,0,n,0,0,0,0,a,0,0,0,0,1),this}makeShear(e,n,a,o,u,c){return this.set(1,a,u,0,e,1,c,0,n,o,1,0,0,0,0,1),this}compose(e,n,a){const o=this.elements,u=n._x,c=n._y,d=n._z,p=n._w,m=u+u,g=c+c,_=d+d,v=u*m,x=u*g,E=u*_,M=c*g,S=c*_,b=d*_,A=p*m,O=p*g,w=p*_,I=a.x,F=a.y,T=a.z;return o[0]=(1-(M+b))*I,o[1]=(x+w)*I,o[2]=(E-O)*I,o[3]=0,o[4]=(x-w)*F,o[5]=(1-(v+b))*F,o[6]=(S+A)*F,o[7]=0,o[8]=(E+O)*T,o[9]=(S-A)*T,o[10]=(1-(v+M))*T,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,n,a){const o=this.elements;e.x=o[12],e.y=o[13],e.z=o[14];const u=this.determinantAffine();if(u===0)return a.set(1,1,1),n.identity(),this;let c=nl.set(o[0],o[1],o[2]).length();const d=nl.set(o[4],o[5],o[6]).length(),p=nl.set(o[8],o[9],o[10]).length();u<0&&(c=-c),_a.copy(this);const m=1/c,g=1/d,_=1/p;return _a.elements[0]*=m,_a.elements[1]*=m,_a.elements[2]*=m,_a.elements[4]*=g,_a.elements[5]*=g,_a.elements[6]*=g,_a.elements[8]*=_,_a.elements[9]*=_,_a.elements[10]*=_,n.setFromRotationMatrix(_a),a.x=c,a.y=d,a.z=p,this}makePerspective(e,n,a,o,u,c,d=Ma,p=!1){const m=this.elements,g=2*u/(n-e),_=2*u/(a-o),v=(n+e)/(n-e),x=(a+o)/(a-o);let E,M;if(p)E=u/(c-u),M=c*u/(c-u);else if(d===Ma)E=-(c+u)/(c-u),M=-2*c*u/(c-u);else if(d===Dd)E=-c/(c-u),M=-c*u/(c-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=g,m[4]=0,m[8]=v,m[12]=0,m[1]=0,m[5]=_,m[9]=x,m[13]=0,m[2]=0,m[6]=0,m[10]=E,m[14]=M,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,n,a,o,u,c,d=Ma,p=!1){const m=this.elements,g=2/(n-e),_=2/(a-o),v=-(n+e)/(n-e),x=-(a+o)/(a-o);let E,M;if(p)E=1/(c-u),M=c/(c-u);else if(d===Ma)E=-2/(c-u),M=-(c+u)/(c-u);else if(d===Dd)E=-1/(c-u),M=-u/(c-u);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=g,m[4]=0,m[8]=0,m[12]=v,m[1]=0,m[5]=_,m[9]=0,m[13]=x,m[2]=0,m[6]=0,m[10]=E,m[14]=M,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const n=this.elements,a=e.elements;for(let o=0;o<16;o++)if(n[o]!==a[o])return!1;return!0}fromArray(e,n=0){for(let a=0;a<16;a++)this.elements[a]=e[a+n];return this}toArray(e=[],n=0){const a=this.elements;return e[n]=a[0],e[n+1]=a[1],e[n+2]=a[2],e[n+3]=a[3],e[n+4]=a[4],e[n+5]=a[5],e[n+6]=a[6],e[n+7]=a[7],e[n+8]=a[8],e[n+9]=a[9],e[n+10]=a[10],e[n+11]=a[11],e[n+12]=a[12],e[n+13]=a[13],e[n+14]=a[14],e[n+15]=a[15],e}}const nl=new pe,_a=new Sn,QR=new pe(0,0,0),JR=new pe(1,1,1),as=new pe,Xf=new pe,Ii=new pe,Cy=new Sn,wy=new Fl;class oo{constructor(e=0,n=0,a=0,o=oo.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=a,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,a,o=this._order){return this._x=e,this._y=n,this._z=a,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,a=!0){const o=e.elements,u=o[0],c=o[4],d=o[8],p=o[1],m=o[5],g=o[9],_=o[2],v=o[6],x=o[10];switch(n){case"XYZ":this._y=Math.asin(zt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-g,x),this._z=Math.atan2(-c,u)):(this._x=Math.atan2(v,m),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(d,x),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-_,u),this._z=0);break;case"ZXY":this._x=Math.asin(zt(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-_,x),this._z=Math.atan2(-c,m)):(this._y=0,this._z=Math.atan2(p,u));break;case"ZYX":this._y=Math.asin(-zt(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(v,x),this._z=Math.atan2(p,u)):(this._x=0,this._z=Math.atan2(-c,m));break;case"YZX":this._z=Math.asin(zt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-g,m),this._y=Math.atan2(-_,u)):(this._x=0,this._y=Math.atan2(d,x));break;case"XZY":this._z=Math.asin(-zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(v,m),this._y=Math.atan2(d,u)):(this._x=Math.atan2(-g,x),this._y=0);break;default:ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,a===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,a){return Cy.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cy,n,a)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return wy.setFromEuler(this),this.setFromQuaternion(wy,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}oo.DEFAULT_ORDER="XYZ";class Lg{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let $R=0;const Ny=new pe,il=new Fl,lr=new Sn,qf=new pe,Pu=new pe,eC=new pe,tC=new Fl,Dy=new pe(1,0,0),Ly=new pe(0,1,0),Uy=new pe(0,0,1),Oy={type:"added"},nC={type:"removed"},al={type:"childadded",child:null},Im={type:"childremoved",child:null};class yi extends lo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$R++}),this.uuid=pc(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yi.DEFAULT_UP.clone();const e=new pe,n=new oo,a=new Fl,o=new pe(1,1,1);function u(){a.setFromEuler(n,!1)}function c(){n.setFromQuaternion(a,void 0,!1)}n._onChange(u),a._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Sn},normalMatrix:{value:new St}}),this.matrix=new Sn,this.matrixWorld=new Sn,this.matrixAutoUpdate=yi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=yi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lg,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return il.setFromAxisAngle(e,n),this.quaternion.multiply(il),this}rotateOnWorldAxis(e,n){return il.setFromAxisAngle(e,n),this.quaternion.premultiply(il),this}rotateX(e){return this.rotateOnAxis(Dy,e)}rotateY(e){return this.rotateOnAxis(Ly,e)}rotateZ(e){return this.rotateOnAxis(Uy,e)}translateOnAxis(e,n){return Ny.copy(e).applyQuaternion(this.quaternion),this.position.add(Ny.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Dy,e)}translateY(e){return this.translateOnAxis(Ly,e)}translateZ(e){return this.translateOnAxis(Uy,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(lr.copy(this.matrixWorld).invert())}lookAt(e,n,a){e.isVector3?qf.copy(e):qf.set(e,n,a);const o=this.parent;this.updateWorldMatrix(!0,!1),Pu.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?lr.lookAt(Pu,qf,this.up):lr.lookAt(qf,Pu,this.up),this.quaternion.setFromRotationMatrix(lr),o&&(lr.extractRotation(o.matrixWorld),il.setFromRotationMatrix(lr),this.quaternion.premultiply(il.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(kt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Oy),al.child=e,this.dispatchEvent(al),al.child=null):kt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(nC),Im.child=e,this.dispatchEvent(Im),Im.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),lr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),lr.multiply(e.parent.matrixWorld)),e.applyMatrix4(lr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Oy),al.child=e,this.dispatchEvent(al),al.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let a=0,o=this.children.length;a<o;a++){const c=this.children[a].getObjectByProperty(e,n);if(c!==void 0)return c}}getObjectsByProperty(e,n,a=[]){this[e]===n&&a.push(this);const o=this.children;for(let u=0,c=o.length;u<c;u++)o[u].getObjectsByProperty(e,n,a);return a}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pu,e,eC),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pu,tC,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let a=0,o=n.length;a<o;a++)n[a].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let a=0,o=n.length;a<o;a++)n[a].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,a=e.y,o=e.z,u=this.matrix.elements;u[12]+=n-u[0]*n-u[4]*a-u[8]*o,u[13]+=a-u[1]*n-u[5]*a-u[9]*o,u[14]+=o-u[2]*n-u[6]*a-u[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let a=0,o=n.length;a<o;a++)n[a].updateMatrixWorld(e)}updateWorldMatrix(e,n,a=!1){const o=this.parent;if(e===!0&&o!==null&&o.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||a)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,a=!0),n===!0){const u=this.children;for(let c=0,d=u.length;c<d;c++)u[c].updateWorldMatrix(!1,!0,a)}}toJSON(e){const n=e===void 0||typeof e=="string",a={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,o.name=this.name,o.castShadow=this.castShadow,o.receiveShadow=this.receiveShadow,o.visible=this.visible,o.frustumCulled=this.frustumCulled,o.renderOrder=this.renderOrder,o.static=this.static,o.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(d=>({...d})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function u(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=u(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let m=0,g=p.length;m<g;m++){const _=p[m];u(e.shapes,_)}else u(e.shapes,p)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,m=this.material.length;p<m;p++)d.push(u(e.materials,this.material[p]));o.material=d}else o.material=u(e.materials,this.material);if(this.children.length>0){o.children=[];for(let d=0;d<this.children.length;d++)o.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];o.animations.push(u(e.animations,p))}}if(n){const d=c(e.geometries),p=c(e.materials),m=c(e.textures),g=c(e.images),_=c(e.shapes),v=c(e.skeletons),x=c(e.animations),E=c(e.nodes);d.length>0&&(a.geometries=d),p.length>0&&(a.materials=p),m.length>0&&(a.textures=m),g.length>0&&(a.images=g),_.length>0&&(a.shapes=_),v.length>0&&(a.skeletons=v),x.length>0&&(a.animations=x),E.length>0&&(a.nodes=E)}return a.object=o,a;function c(d){const p=[];for(const m in d){const g=d[m];delete g.metadata,p.push(g)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let a=0;a<e.children.length;a++){const o=e.children[a];this.add(o.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}yi.DEFAULT_UP=new pe(0,1,0);yi.DEFAULT_MATRIX_AUTO_UPDATE=!0;yi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class vl extends yi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const iC={type:"move"};class Fm{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new pe,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new pe),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new pe,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new pe,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const a of e.hand.values())this._getHandJoint(n,a)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,a){let o=null,u=null,c=null;const d=this._targetRay,p=this._grip,m=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(m&&e.hand){c=!0;for(const M of e.hand.values()){const S=n.getJointPose(M,a),b=this._getHandJoint(m,M);S!==null&&(b.matrix.fromArray(S.transform.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale),b.matrixWorldNeedsUpdate=!0,b.jointRadius=S.radius),b.visible=S!==null}const g=m.joints["index-finger-tip"],_=m.joints["thumb-tip"],v=g.position.distanceTo(_.position),x=.02,E=.005;m.inputState.pinching&&v>x+E?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&v<=x-E&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(u=n.getPose(e.gripSpace,a),u!==null&&(p.matrix.fromArray(u.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,u.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(u.linearVelocity)):p.hasLinearVelocity=!1,u.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(u.angularVelocity)):p.hasAngularVelocity=!1,p.eventsEnabled&&p.dispatchEvent({type:"gripUpdated",data:e,target:this})));d!==null&&(o=n.getPose(e.targetRaySpace,a),o===null&&u!==null&&(o=u),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(iC)))}return d!==null&&(d.visible=o!==null),p!==null&&(p.visible=u!==null),m!==null&&(m.visible=c!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const a=new vl;a.matrixAutoUpdate=!1,a.visible=!1,e.joints[n.jointName]=a,e.add(a)}return e.joints[n.jointName]}}const _E={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},Wf={h:0,s:0,l:0};function zm(s,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?s+(e-s)*6*n:n<1/2?e:n<2/3?s+(e-s)*6*(2/3-n):s}class Bt{constructor(e,n,a){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,a)}set(e,n,a){if(n===void 0&&a===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,n,a);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=_i){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ft.colorSpaceToWorking(this,n),this}setRGB(e,n,a,o=Ft.workingColorSpace){return this.r=e,this.g=n,this.b=a,Ft.colorSpaceToWorking(this,o),this}setHSL(e,n,a,o=Ft.workingColorSpace){if(e=GR(e,1),n=zt(n,0,1),a=zt(a,0,1),n===0)this.r=this.g=this.b=a;else{const u=a<=.5?a*(1+n):a+n-a*n,c=2*a-u;this.r=zm(c,u,e+1/3),this.g=zm(c,u,e),this.b=zm(c,u,e-1/3)}return Ft.colorSpaceToWorking(this,o),this}setStyle(e,n=_i){function a(u){u!==void 0&&parseFloat(u)<1&&ht("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let u;const c=o[1],d=o[2];switch(c){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return a(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,n);if(u=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return a(u[4]),this.setRGB(Math.min(100,parseFloat(u[1]))/100,Math.min(100,parseFloat(u[2]))/100,Math.min(100,parseFloat(u[3]))/100,n);break;case"hsl":case"hsla":if(u=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return a(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,n);break;default:ht("Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const u=o[1],c=u.length;if(c===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,n);if(c===6)return this.setHex(parseInt(u,16),n);ht("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=_i){const a=_E[e.toLowerCase()];return a!==void 0?this.setHex(a,n):ht("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yr(e.r),this.g=yr(e.g),this.b=yr(e.b),this}copyLinearToSRGB(e){return this.r=Ml(e.r),this.g=Ml(e.g),this.b=Ml(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_i){return Ft.workingToColorSpace(ii.copy(this),e),Math.round(zt(ii.r*255,0,255))*65536+Math.round(zt(ii.g*255,0,255))*256+Math.round(zt(ii.b*255,0,255))}getHexString(e=_i){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Ft.workingColorSpace){Ft.workingToColorSpace(ii.copy(this),n);const a=ii.r,o=ii.g,u=ii.b,c=Math.max(a,o,u),d=Math.min(a,o,u);let p,m;const g=(d+c)/2;if(d===c)p=0,m=0;else{const _=c-d;switch(m=g<=.5?_/(c+d):_/(2-c-d),c){case a:p=(o-u)/_+(o<u?6:0);break;case o:p=(u-a)/_+2;break;case u:p=(a-o)/_+4;break}p/=6}return e.h=p,e.s=m,e.l=g,e}getRGB(e,n=Ft.workingColorSpace){return Ft.workingToColorSpace(ii.copy(this),n),e.r=ii.r,e.g=ii.g,e.b=ii.b,e}getStyle(e=_i){Ft.workingToColorSpace(ii.copy(this),e);const n=ii.r,a=ii.g,o=ii.b;return e!==_i?`color(${e} ${n.toFixed(3)} ${a.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(a*255)},${Math.round(o*255)})`}offsetHSL(e,n,a){return this.getHSL(rs),this.setHSL(rs.h+e,rs.s+n,rs.l+a)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,a){return this.r=e.r+(n.r-e.r)*a,this.g=e.g+(n.g-e.g)*a,this.b=e.b+(n.b-e.b)*a,this}lerpHSL(e,n){this.getHSL(rs),e.getHSL(Wf);const a=Dm(rs.h,Wf.h,n),o=Dm(rs.s,Wf.s,n),u=Dm(rs.l,Wf.l,n);return this.setHSL(a,o,u),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,a=this.g,o=this.b,u=e.elements;return this.r=u[0]*n+u[3]*a+u[6]*o,this.g=u[1]*n+u[4]*a+u[7]*o,this.b=u[2]*n+u[5]*a+u[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ii=new Bt;Bt.NAMES=_E;class Ug{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new Bt(e),this.density=n}clone(){return new Ug(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class vE extends yi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oo,this.environmentIntensity=1,this.environmentRotation=new oo,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const va=new pe,ur=new pe,Bm=new pe,cr=new pe,rl=new pe,sl=new pe,Py=new pe,Hm=new pe,Gm=new pe,Vm=new pe,km=new Un,Xm=new Un,qm=new Un;class ya{constructor(e=new pe,n=new pe,a=new pe){this.a=e,this.b=n,this.c=a}static getNormal(e,n,a,o){o.subVectors(a,n),va.subVectors(e,n),o.cross(va);const u=o.lengthSq();return u>0?o.multiplyScalar(1/Math.sqrt(u)):o.set(0,0,0)}static getBarycoord(e,n,a,o,u){va.subVectors(o,n),ur.subVectors(a,n),Bm.subVectors(e,n);const c=va.dot(va),d=va.dot(ur),p=va.dot(Bm),m=ur.dot(ur),g=ur.dot(Bm),_=c*m-d*d;if(_===0)return u.set(0,0,0),null;const v=1/_,x=(m*p-d*g)*v,E=(c*g-d*p)*v;return u.set(1-x-E,E,x)}static containsPoint(e,n,a,o){return this.getBarycoord(e,n,a,o,cr)===null?!1:cr.x>=0&&cr.y>=0&&cr.x+cr.y<=1}static getInterpolation(e,n,a,o,u,c,d,p){return this.getBarycoord(e,n,a,o,cr)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(u,cr.x),p.addScaledVector(c,cr.y),p.addScaledVector(d,cr.z),p)}static getInterpolatedAttribute(e,n,a,o,u,c){return km.setScalar(0),Xm.setScalar(0),qm.setScalar(0),km.fromBufferAttribute(e,n),Xm.fromBufferAttribute(e,a),qm.fromBufferAttribute(e,o),c.setScalar(0),c.addScaledVector(km,u.x),c.addScaledVector(Xm,u.y),c.addScaledVector(qm,u.z),c}static isFrontFacing(e,n,a,o){return va.subVectors(a,n),ur.subVectors(e,n),va.cross(ur).dot(o)<0}set(e,n,a){return this.a.copy(e),this.b.copy(n),this.c.copy(a),this}setFromPointsAndIndices(e,n,a,o){return this.a.copy(e[n]),this.b.copy(e[a]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,n,a,o){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,a),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return va.subVectors(this.c,this.b),ur.subVectors(this.a,this.b),va.cross(ur).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ya.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return ya.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,a,o,u){return ya.getInterpolation(e,this.a,this.b,this.c,n,a,o,u)}containsPoint(e){return ya.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ya.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const a=this.a,o=this.b,u=this.c;let c,d;rl.subVectors(o,a),sl.subVectors(u,a),Hm.subVectors(e,a);const p=rl.dot(Hm),m=sl.dot(Hm);if(p<=0&&m<=0)return n.copy(a);Gm.subVectors(e,o);const g=rl.dot(Gm),_=sl.dot(Gm);if(g>=0&&_<=g)return n.copy(o);const v=p*_-g*m;if(v<=0&&p>=0&&g<=0&&p-g>0)return c=p/(p-g),n.copy(a).addScaledVector(rl,c);Vm.subVectors(e,u);const x=rl.dot(Vm),E=sl.dot(Vm);if(E>=0&&x<=E)return n.copy(u);const M=x*m-p*E;if(M<=0&&m>=0&&E<=0)return d=m/(m-E),n.copy(a).addScaledVector(sl,d);const S=g*E-x*_;if(S<=0&&_-g>=0&&x-E>=0)return Py.subVectors(u,o),d=(_-g)/(_-g+(x-E)),n.copy(o).addScaledVector(Py,d);const b=1/(S+M+v);return c=M*b,d=v*b,n.copy(a).addScaledVector(rl,c).addScaledVector(sl,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class mc{constructor(e=new pe(1/0,1/0,1/0),n=new pe(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,a=e.length;n<a;n+=3)this.expandByPoint(xa.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,a=e.count;n<a;n++)this.expandByPoint(xa.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,a=e.length;n<a;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const a=xa.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(a),this.max.copy(e).add(a),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const a=e.geometry;if(a!==void 0){const u=a.getAttribute("position");if(n===!0&&u!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let c=0,d=u.count;c<d;c++)e.isMesh===!0?e.getVertexPosition(c,xa):xa.fromBufferAttribute(u,c),xa.applyMatrix4(e.matrixWorld),this.expandByPoint(xa);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Yf.copy(e.boundingBox)):(a.boundingBox===null&&a.computeBoundingBox(),Yf.copy(a.boundingBox)),Yf.applyMatrix4(e.matrixWorld),this.union(Yf)}const o=e.children;for(let u=0,c=o.length;u<c;u++)this.expandByObject(o[u],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xa),xa.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,a;return e.normal.x>0?(n=e.normal.x*this.min.x,a=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,a=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,a+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,a+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,a+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,a+=e.normal.z*this.min.z),n<=-e.constant&&a>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Iu),jf.subVectors(this.max,Iu),ol.subVectors(e.a,Iu),ll.subVectors(e.b,Iu),ul.subVectors(e.c,Iu),ss.subVectors(ll,ol),os.subVectors(ul,ll),Ws.subVectors(ol,ul);let n=[0,-ss.z,ss.y,0,-os.z,os.y,0,-Ws.z,Ws.y,ss.z,0,-ss.x,os.z,0,-os.x,Ws.z,0,-Ws.x,-ss.y,ss.x,0,-os.y,os.x,0,-Ws.y,Ws.x,0];return!Wm(n,ol,ll,ul,jf)||(n=[1,0,0,0,1,0,0,0,1],!Wm(n,ol,ll,ul,jf))?!1:(Zf.crossVectors(ss,os),n=[Zf.x,Zf.y,Zf.z],Wm(n,ol,ll,ul,jf))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const fr=[new pe,new pe,new pe,new pe,new pe,new pe,new pe,new pe],xa=new pe,Yf=new mc,ol=new pe,ll=new pe,ul=new pe,ss=new pe,os=new pe,Ws=new pe,Iu=new pe,jf=new pe,Zf=new pe,Ys=new pe;function Wm(s,e,n,a,o){for(let u=0,c=s.length-3;u<=c;u+=3){Ys.fromArray(s,u);const d=o.x*Math.abs(Ys.x)+o.y*Math.abs(Ys.y)+o.z*Math.abs(Ys.z),p=e.dot(Ys),m=n.dot(Ys),g=a.dot(Ys);if(Math.max(-Math.max(p,m,g),Math.min(p,m,g))>d)return!1}return!0}const Dn=new pe,Kf=new jt;let aC=0;class Mr extends lo{constructor(e,n,a=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:aC++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=a,this.usage=IR,this.updateRanges=[],this.gpuType=Ha,this.version=0,this._normalizationScale=e!==void 0?Ng(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,a){e*=this.itemSize,a*=n.itemSize;for(let o=0,u=this.itemSize;o<u;o++)this.array[e+o]=n.array[a+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,a=this.count;n<a;n++)Kf.fromBufferAttribute(this,n),Kf.applyMatrix3(e),this.setXY(n,Kf.x,Kf.y);else if(this.itemSize===3)for(let n=0,a=this.count;n<a;n++)Dn.fromBufferAttribute(this,n),Dn.applyMatrix3(e),this.setXYZ(n,Dn.x,Dn.y,Dn.z);return this}applyMatrix4(e){for(let n=0,a=this.count;n<a;n++)Dn.fromBufferAttribute(this,n),Dn.applyMatrix4(e),this.setXYZ(n,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(e){for(let n=0,a=this.count;n<a;n++)Dn.fromBufferAttribute(this,n),Dn.applyNormalMatrix(e),this.setXYZ(n,Dn.x,Dn.y,Dn.z);return this}transformDirection(e){for(let n=0,a=this.count;n<a;n++)Dn.fromBufferAttribute(this,n),Dn.transformDirection(e),this.setXYZ(n,Dn.x,Dn.y,Dn.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let a=this.array[e*this.itemSize+n];return this.normalized&&(a=this._denormalize(a)),a}setComponent(e,n,a){return this.normalized&&(a=this._normalize(a)),this.array[e*this.itemSize+n]=a,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,a){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),a=this._normalize(a)),this.array[e+0]=n,this.array[e+1]=a,this}setXYZ(e,n,a,o){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),a=this._normalize(a),o=this._normalize(o)),this.array[e+0]=n,this.array[e+1]=a,this.array[e+2]=o,this}setXYZW(e,n,a,o,u){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),a=this._normalize(a),o=this._normalize(o),u=this._normalize(u)),this.array[e+0]=n,this.array[e+1]=a,this.array[e+2]=o,this.array[e+3]=u,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):kR(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):XR(e,this.array)}}class xE extends Mr{constructor(e,n,a){super(new Uint16Array(e),n,a)}}class SE extends Mr{constructor(e,n,a){super(new Uint32Array(e),n,a)}}class Er extends Mr{constructor(e,n,a){super(new Float32Array(e),n,a)}}const rC=new mc,Fu=new pe,Ym=new pe;class kd{constructor(e=new pe,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const a=this.center;n!==void 0?a.copy(n):rC.setFromPoints(e).getCenter(a);let o=0;for(let u=0,c=e.length;u<c;u++)o=Math.max(o,a.distanceToSquared(e[u]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const a=this.center.distanceToSquared(e);return n.copy(e),a>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fu.subVectors(e,this.center);const n=Fu.lengthSq();if(n>this.radius*this.radius){const a=Math.sqrt(n),o=(a-this.radius)*.5;this.center.addScaledVector(Fu,o/a),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ym.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fu.copy(e.center).add(Ym)),this.expandByPoint(Fu.copy(e.center).sub(Ym))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let sC=0;const aa=new Sn,jm=new yi,cl=new pe,Fi=new mc,zu=new mc,kn=new pe;class Cr extends lo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sC++}),this.uuid=pc(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(FR(e)?SE:xE)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,a=0){this.groups.push({start:e,count:n,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const a=this.attributes.normal;if(a!==void 0){const u=new St().getNormalMatrix(e);a.applyNormalMatrix(u),a.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return aa.makeRotationFromQuaternion(e),this.applyMatrix4(aa),this}rotateX(e){return aa.makeRotationX(e),this.applyMatrix4(aa),this}rotateY(e){return aa.makeRotationY(e),this.applyMatrix4(aa),this}rotateZ(e){return aa.makeRotationZ(e),this.applyMatrix4(aa),this}translate(e,n,a){return aa.makeTranslation(e,n,a),this.applyMatrix4(aa),this}scale(e,n,a){return aa.makeScale(e,n,a),this.applyMatrix4(aa),this}lookAt(e){return jm.lookAt(e),jm.updateMatrix(),this.applyMatrix4(jm.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cl).negate(),this.translate(cl.x,cl.y,cl.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const a=[];for(let o=0,u=e.length;o<u;o++){const c=e[o];a.push(c.x,c.y,c.z||0)}this.setAttribute("position",new Er(a,3))}else{const a=Math.min(e.length,n.count);for(let o=0;o<a;o++){const u=e[o];n.setXYZ(o,u.x,u.y,u.z||0)}e.length>n.count&&ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mc);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new pe(-1/0,-1/0,-1/0),new pe(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let a=0,o=n.length;a<o;a++){const u=n[a];Fi.setFromBufferAttribute(u),this.morphTargetsRelative?(kn.addVectors(this.boundingBox.min,Fi.min),this.boundingBox.expandByPoint(kn),kn.addVectors(this.boundingBox.max,Fi.max),this.boundingBox.expandByPoint(kn)):(this.boundingBox.expandByPoint(Fi.min),this.boundingBox.expandByPoint(Fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kd);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new pe,1/0);return}if(e){const a=this.boundingSphere.center;if(Fi.setFromBufferAttribute(e),n)for(let u=0,c=n.length;u<c;u++){const d=n[u];zu.setFromBufferAttribute(d),this.morphTargetsRelative?(kn.addVectors(Fi.min,zu.min),Fi.expandByPoint(kn),kn.addVectors(Fi.max,zu.max),Fi.expandByPoint(kn)):(Fi.expandByPoint(zu.min),Fi.expandByPoint(zu.max))}Fi.getCenter(a);let o=0;for(let u=0,c=e.count;u<c;u++)kn.fromBufferAttribute(e,u),o=Math.max(o,a.distanceToSquared(kn));if(n)for(let u=0,c=n.length;u<c;u++){const d=n[u],p=this.morphTargetsRelative;for(let m=0,g=d.count;m<g;m++)kn.fromBufferAttribute(d,m),p&&(cl.fromBufferAttribute(e,m),kn.add(cl)),o=Math.max(o,a.distanceToSquared(kn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const a=n.position,o=n.normal,u=n.uv;let c=this.getAttribute("tangent");(c===void 0||c.count!==a.count)&&(c=new Mr(new Float32Array(4*a.count),4),this.setAttribute("tangent",c));const d=[],p=[],m=new Uint8Array(a.count);for(let z=0;z<a.count;z++)d[z]=new pe,p[z]=new pe;const g=new pe,_=new pe,v=new pe,x=new jt,E=new jt,M=new jt,S=new pe,b=new pe;function A(z,B,q){m[z]=m[B]=m[q]=1,g.fromBufferAttribute(a,z),_.fromBufferAttribute(a,B),v.fromBufferAttribute(a,q),x.fromBufferAttribute(u,z),E.fromBufferAttribute(u,B),M.fromBufferAttribute(u,q),_.sub(g),v.sub(g),E.sub(x),M.sub(x);const Q=1/(E.x*M.y-M.x*E.y);isFinite(Q)&&(S.copy(_).multiplyScalar(M.y).addScaledVector(v,-E.y).multiplyScalar(Q),b.copy(v).multiplyScalar(E.x).addScaledVector(_,-M.x).multiplyScalar(Q),d[z].add(S),d[B].add(S),d[q].add(S),p[z].add(b),p[B].add(b),p[q].add(b))}let O=this.groups;O.length===0&&(O=[{start:0,count:e.count}]);for(let z=0,B=O.length;z<B;++z){const q=O[z],Q=q.start,ae=q.count;for(let G=Q,$=Q+ae;G<$;G+=3)A(e.getX(G+0),e.getX(G+1),e.getX(G+2))}const w=new pe,I=new pe,F=new pe,T=new pe;function N(z){F.fromBufferAttribute(o,z),T.copy(F);const B=d[z];w.copy(B),w.sub(F.multiplyScalar(F.dot(B))).normalize(),I.crossVectors(T,B);const Q=I.dot(p[z])<0?-1:1;c.setXYZW(z,w.x,w.y,w.z,Q)}for(let z=0,B=a.count;z<B;++z)m[z]&&N(z);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let a=this.getAttribute("normal");if(a===void 0||a.count!==n.count)a=new Mr(new Float32Array(n.count*3),3),this.setAttribute("normal",a);else for(let v=0,x=a.count;v<x;v++)a.setXYZ(v,0,0,0);const o=new pe,u=new pe,c=new pe,d=new pe,p=new pe,m=new pe,g=new pe,_=new pe;if(e)for(let v=0,x=e.count;v<x;v+=3){const E=e.getX(v+0),M=e.getX(v+1),S=e.getX(v+2);o.fromBufferAttribute(n,E),u.fromBufferAttribute(n,M),c.fromBufferAttribute(n,S),g.subVectors(c,u),_.subVectors(o,u),g.cross(_),d.fromBufferAttribute(a,E),p.fromBufferAttribute(a,M),m.fromBufferAttribute(a,S),d.add(g),p.add(g),m.add(g),a.setXYZ(E,d.x,d.y,d.z),a.setXYZ(M,p.x,p.y,p.z),a.setXYZ(S,m.x,m.y,m.z)}else for(let v=0,x=n.count;v<x;v+=3)o.fromBufferAttribute(n,v+0),u.fromBufferAttribute(n,v+1),c.fromBufferAttribute(n,v+2),g.subVectors(c,u),_.subVectors(o,u),g.cross(_),a.setXYZ(v+0,g.x,g.y,g.z),a.setXYZ(v+1,g.x,g.y,g.z),a.setXYZ(v+2,g.x,g.y,g.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,a=e.count;n<a;n++)kn.fromBufferAttribute(e,n),kn.normalize(),e.setXYZ(n,kn.x,kn.y,kn.z)}toNonIndexed(){function e(d,p){const m=d.array,g=d.itemSize,_=d.normalized,v=new m.constructor(p.length*g);let x=0,E=0;for(let M=0,S=p.length;M<S;M++){d.isInterleavedBufferAttribute?x=p[M]*d.data.stride+d.offset:x=p[M]*g;for(let b=0;b<g;b++)v[E++]=m[x++]}return new Mr(v,g,_)}if(this.index===null)return ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Cr,a=this.index.array,o=this.attributes;for(const d in o){const p=o[d],m=e(p,a);n.setAttribute(d,m)}const u=this.morphAttributes;for(const d in u){const p=[],m=u[d];for(let g=0,_=m.length;g<_;g++){const v=m[g],x=e(v,a);p.push(x)}n.morphAttributes[d]=p}n.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let d=0,p=c.length;d<p;d++){const m=c[d];n.addGroup(m.start,m.count,m.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(e[m]=p[m]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const a=this.attributes;for(const p in a){const m=a[p];e.data.attributes[p]=m.toJSON(e.data)}const o={};let u=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],g=[];for(let _=0,v=m.length;_<v;_++){const x=m[_];g.push(x.toJSON(e.data))}g.length>0&&(o[p]=g,u=!0)}u&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const a=e.index;a!==null&&this.setIndex(a.clone());const o=e.attributes;for(const m in o){const g=o[m];this.setAttribute(m,g.clone(n))}const u=e.morphAttributes;for(const m in u){const g=[],_=u[m];for(let v=0,x=_.length;v<x;v++)g.push(_[v].clone(n));this.morphAttributes[m]=g}this.morphTargetsRelative=e.morphTargetsRelative;const c=e.groups;for(let m=0,g=c.length;m<g;m++){const _=c[m];this.addGroup(_.start,_.count,_.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Zm=new pe,oC=new pe,lC=new St;class us{constructor(e=new pe(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,a,o){return this.normal.set(e,n,a),this.constant=o,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,a){const o=Zm.subVectors(a,n).cross(oC.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,a=!0){const o=e.delta(Zm),u=this.normal.dot(o);if(u===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/u;return a===!0&&(c<0||c>1)?null:n.copy(e.start).addScaledVector(o,c)}intersectsLine(e){const n=this.distanceToPoint(e.start),a=this.distanceToPoint(e.end);return n<0&&a>0||a<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const a=n||lC.getNormalMatrix(e),o=this.coplanarPoint(Zm).applyMatrix4(e),u=this.normal.applyMatrix3(a).normalize();return this.constant=-o.dot(u),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let uC=0;class gc extends lo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uC++}),this.uuid=pc(),this.name="",this.type="Material",this.blending=Yu,this.side=ro,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ZM,this.blendDst=KM,this.blendEquation=gl,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Ju,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=NR,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wm,this.stencilZFail=wm,this.stencilZPass=wm,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const a=e[n];if(a===void 0){ht(`Material: parameter '${n}' has value of undefined.`);continue}const o=this[n];if(o===void 0){ht(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(a):o&&o.isVector2&&a&&a.isVector2||o&&o.isEuler&&a&&a.isEuler||o&&o.isVector3&&a&&a.isVector3?o.copy(a):this[n]=a}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const a={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};a.uuid=this.uuid,a.type=this.type,a.blending=this.blending,a.side=this.side,a.shadowSide=this.shadowSide,a.vertexColors=this.vertexColors,a.opacity=this.opacity,a.transparent=this.transparent,a.blendSrc=this.blendSrc,a.blendDst=this.blendDst,a.blendEquation=this.blendEquation,a.blendSrcAlpha=this.blendSrcAlpha,a.blendDstAlpha=this.blendDstAlpha,a.blendEquationAlpha=this.blendEquationAlpha,a.blendColor=this.blendColor.getHex(),a.blendAlpha=this.blendAlpha,a.depthFunc=this.depthFunc,a.depthTest=this.depthTest,a.depthWrite=this.depthWrite,a.colorWrite=this.colorWrite,a.clipIntersection=this.clipIntersection,a.clipShadows=this.clipShadows,a.stencilWriteMask=this.stencilWriteMask,a.stencilFunc=this.stencilFunc,a.stencilRef=this.stencilRef,a.stencilFuncMask=this.stencilFuncMask,a.stencilFail=this.stencilFail,a.stencilZFail=this.stencilZFail,a.stencilZPass=this.stencilZPass,a.stencilWrite=this.stencilWrite,a.polygonOffset=this.polygonOffset,a.polygonOffsetFactor=this.polygonOffsetFactor,a.polygonOffsetUnits=this.polygonOffsetUnits,a.dithering=this.dithering,a.alphaTest=this.alphaTest,a.alphaHash=this.alphaHash,a.alphaToCoverage=this.alphaToCoverage,a.premultipliedAlpha=this.premultipliedAlpha,a.forceSinglePass=this.forceSinglePass,a.allowOverride=this.allowOverride,a.visible=this.visible,a.toneMapped=this.toneMapped,a.name=this.name,this.color&&this.color.isColor&&(a.color=this.color.getHex()),this.roughness!==void 0&&(a.roughness=this.roughness),this.metalness!==void 0&&(a.metalness=this.metalness),this.sheen!==void 0&&(a.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(a.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(a.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(a.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(a.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(a.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(a.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(a.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(a.shininess=this.shininess),this.clearcoat!==void 0&&(a.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(a.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(a.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(a.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(a.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(a.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(a.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,a.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(a.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(a.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(a.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(a.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(a.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(a.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(a.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(a.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(a.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(a.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(a.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(a.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(a.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(a.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(a.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(a.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(a.lightMap=this.lightMap.toJSON(e).uuid,a.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(a.aoMap=this.aoMap.toJSON(e).uuid,a.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(a.bumpMap=this.bumpMap.toJSON(e).uuid,a.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(a.normalMap=this.normalMap.toJSON(e).uuid,a.normalMapType=this.normalMapType,a.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(a.displacementMap=this.displacementMap.toJSON(e).uuid,a.displacementScale=this.displacementScale,a.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(a.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(a.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(a.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(a.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(a.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(a.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(a.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(a.combine=this.combine)),this.envMapRotation!==void 0&&(a.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(a.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(a.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(a.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(a.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(a.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(a.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(a.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(a.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(a.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(a.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(a.size=this.size),this.sizeAttenuation!==void 0&&(a.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(a.clippingPlanes=this.clippingPlanes.map(u=>u.toJSON())),this.rotation!==void 0&&(a.rotation=this.rotation),this.depthPacking!==void 0&&(a.depthPacking=this.depthPacking),this.linewidth!==void 0&&(a.linewidth=this.linewidth),this.linecap!==void 0&&(a.linecap=this.linecap),this.linejoin!==void 0&&(a.linejoin=this.linejoin),this.dashSize!==void 0&&(a.dashSize=this.dashSize),this.gapSize!==void 0&&(a.gapSize=this.gapSize),this.scale!==void 0&&(a.scale=this.scale),this.wireframe!==void 0&&(a.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(a.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(a.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(a.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(a.flatShading=this.flatShading),this.fog!==void 0&&(a.fog=this.fog),Object.keys(this.userData).length>0&&(a.userData=this.userData);function o(u){const c=[];for(const d in u){const p=u[d];delete p.metadata,c.push(p)}return c}if(n){const u=o(e.textures),c=o(e.images);u.length>0&&(a.textures=u),c.length>0&&(a.images=c)}return a}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Bt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(a=>new us().fromJSON(a))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let a=e.normalScale;Array.isArray(a)===!1&&(a=[a,a]),this.normalScale=new jt().fromArray(a)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new jt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let a=null;if(n!==null){const o=n.length;a=new Array(o);for(let u=0;u!==o;++u)a[u]=n[u].clone()}return this.clippingPlanes=a,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const dr=new pe,Km=new pe,Qf=new pe,Jf=new pe;class Og{constructor(e=new pe,n=new pe(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,dr)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const a=n.dot(this.direction);return a<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,a)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=dr.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(dr.copy(this.origin).addScaledVector(this.direction,n),dr.distanceToSquared(e))}distanceSqToSegment(e,n,a,o){Km.copy(e).add(n).multiplyScalar(.5),Qf.copy(n).sub(e).normalize(),Jf.copy(this.origin).sub(Km);const u=e.distanceTo(n)*.5,c=-this.direction.dot(Qf),d=Jf.dot(this.direction),p=-Jf.dot(Qf),m=Jf.lengthSq(),g=Math.abs(1-c*c);let _,v,x,E;if(g>0)if(_=c*p-d,v=c*d-p,E=u*g,_>=0)if(v>=-E)if(v<=E){const M=1/g;_*=M,v*=M,x=_*(_+c*v+2*d)+v*(c*_+v+2*p)+m}else v=u,_=Math.max(0,-(c*v+d)),x=-_*_+v*(v+2*p)+m;else v=-u,_=Math.max(0,-(c*v+d)),x=-_*_+v*(v+2*p)+m;else v<=-E?(_=Math.max(0,-(-c*u+d)),v=_>0?-u:Math.min(Math.max(-u,-p),u),x=-_*_+v*(v+2*p)+m):v<=E?(_=0,v=Math.min(Math.max(-u,-p),u),x=v*(v+2*p)+m):(_=Math.max(0,-(c*u+d)),v=_>0?u:Math.min(Math.max(-u,-p),u),x=-_*_+v*(v+2*p)+m);else v=c>0?-u:u,_=Math.max(0,-(c*v+d)),x=-_*_+v*(v+2*p)+m;return a&&a.copy(this.origin).addScaledVector(this.direction,_),o&&o.copy(Km).addScaledVector(Qf,v),x}intersectSphere(e,n){if(e.radius<0)return null;dr.subVectors(e.center,this.origin);const a=dr.dot(this.direction),o=dr.dot(dr)-a*a,u=e.radius*e.radius;if(o>u)return null;const c=Math.sqrt(u-o),d=a-c,p=a+c;return p<0?null:d<0?this.at(p,n):this.at(d,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const a=-(this.origin.dot(e.normal)+e.constant)/n;return a>=0?a:null}intersectPlane(e,n){const a=this.distanceToPlane(e);return a===null?null:this.at(a,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let a,o,u,c,d,p;const m=1/this.direction.x,g=1/this.direction.y,_=1/this.direction.z,v=this.origin;return m>=0?(a=(e.min.x-v.x)*m,o=(e.max.x-v.x)*m):(a=(e.max.x-v.x)*m,o=(e.min.x-v.x)*m),g>=0?(u=(e.min.y-v.y)*g,c=(e.max.y-v.y)*g):(u=(e.max.y-v.y)*g,c=(e.min.y-v.y)*g),a>c||u>o||((u>a||isNaN(a))&&(a=u),(c<o||isNaN(o))&&(o=c),_>=0?(d=(e.min.z-v.z)*_,p=(e.max.z-v.z)*_):(d=(e.max.z-v.z)*_,p=(e.min.z-v.z)*_),a>p||d>o)||((d>a||a!==a)&&(a=d),(p<o||o!==o)&&(o=p),o<0)?null:this.at(a>=0?a:o,n)}intersectsBox(e){return this.intersectBox(e,dr)!==null}intersectTriangle(e,n,a,o,u){const c=this.origin,d=this.direction,p=d.x,m=d.y,g=d.z,_=e.x-c.x,v=e.y-c.y,x=e.z-c.z,E=n.x-c.x,M=n.y-c.y,S=n.z-c.z,b=a.x-c.x,A=a.y-c.y,O=a.z-c.z,w=Math.abs(p),I=Math.abs(m),F=Math.abs(g);let T,N,z,B,q,Q,ae,G,$,V,k,se;if(w>=I&&w>=F?(z=p,Q=_,$=E,se=b,p>=0?(T=m,N=g,B=v,q=x,ae=M,G=S,V=A,k=O):(T=g,N=m,B=x,q=v,ae=S,G=M,V=O,k=A)):I>=F?(z=m,Q=v,$=M,se=A,m>=0?(T=g,N=p,B=x,q=_,ae=S,G=E,V=O,k=b):(T=p,N=g,B=_,q=x,ae=E,G=S,V=b,k=O)):(z=g,Q=x,$=S,se=O,g>=0?(T=p,N=m,B=_,q=v,ae=E,G=M,V=b,k=A):(T=m,N=p,B=v,q=_,ae=M,G=E,V=A,k=b)),z===0)return null;const ne=T/z,ue=N/z,Me=1/z,He=B-ne*Q,et=q-ue*Q,U=ae-ne*$,J=G-ue*$,Ee=V-ne*se,Ae=k-ue*se,ye=Ee*J-Ae*U,De=He*Ae-et*Ee,Ze=U*et-J*He;if(o){if(ye<0||De<0||Ze<0)return null}else if((ye<0||De<0||Ze<0)&&(ye>0||De>0||Ze>0))return null;const Re=ye+De+Ze;if(Re===0)return null;const Ve=Me*(ye*Q+De*$+Ze*se);return(Re>0?Ve<0:Ve>0)?null:this.at(Ve/Re,u)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class cC extends gc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oo,this.combine=QM,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Iy=new Sn,js=new Og,$f=new kd,Fy=new pe,ed=new pe,td=new pe,nd=new pe,Qm=new pe,id=new pe,zy=new pe,ad=new pe;class br extends yi{constructor(e=new Cr,n=new cC){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,a=Object.keys(n);if(a.length>0){const o=n[a[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,c=o.length;u<c;u++){const d=o[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}getVertexPosition(e,n){const a=this.geometry,o=a.attributes.position,u=a.morphAttributes.position,c=a.morphTargetsRelative;n.fromBufferAttribute(o,e);const d=this.morphTargetInfluences;if(u&&d){id.set(0,0,0);for(let p=0,m=u.length;p<m;p++){const g=d[p],_=u[p];g!==0&&(Qm.fromBufferAttribute(_,e),c?id.addScaledVector(Qm,g):id.addScaledVector(Qm.sub(n),g))}n.add(id)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const a=this.geometry,o=this.material,u=this.matrixWorld;o!==void 0&&(a.boundingSphere===null&&a.computeBoundingSphere(),$f.copy(a.boundingSphere),$f.applyMatrix4(u),js.copy(e.ray).recast(e.near),!($f.containsPoint(js.origin)===!1&&(js.intersectSphere($f,Fy)===null||js.origin.distanceToSquared(Fy)>(e.far-e.near)**2))&&(Iy.copy(u).invert(),js.copy(e.ray).applyMatrix4(Iy),!(a.boundingBox!==null&&js.intersectsBox(a.boundingBox)===!1)&&this._computeIntersections(e,n,js)))}_computeIntersections(e,n,a){let o;const u=this.geometry,c=this.material,d=u.index,p=u.attributes.position,m=u.attributes.uv,g=u.attributes.uv1,_=u.attributes.normal,v=u.groups,x=u.drawRange;if(d!==null)if(Array.isArray(c))for(let E=0,M=v.length;E<M;E++){const S=v[E],b=c[S.materialIndex],A=Math.max(S.start,x.start),O=Math.min(d.count,Math.min(S.start+S.count,x.start+x.count));for(let w=A,I=O;w<I;w+=3){const F=d.getX(w),T=d.getX(w+1),N=d.getX(w+2);o=rd(this,b,e,a,m,g,_,F,T,N),o&&(o.faceIndex=Math.floor(w/3),o.face.materialIndex=S.materialIndex,n.push(o))}}else{const E=Math.max(0,x.start),M=Math.min(d.count,x.start+x.count);for(let S=E,b=M;S<b;S+=3){const A=d.getX(S),O=d.getX(S+1),w=d.getX(S+2);o=rd(this,c,e,a,m,g,_,A,O,w),o&&(o.faceIndex=Math.floor(S/3),n.push(o))}}else if(p!==void 0)if(Array.isArray(c))for(let E=0,M=v.length;E<M;E++){const S=v[E],b=c[S.materialIndex],A=Math.max(S.start,x.start),O=Math.min(p.count,Math.min(S.start+S.count,x.start+x.count));for(let w=A,I=O;w<I;w+=3){const F=w,T=w+1,N=w+2;o=rd(this,b,e,a,m,g,_,F,T,N),o&&(o.faceIndex=Math.floor(w/3),o.face.materialIndex=S.materialIndex,n.push(o))}}else{const E=Math.max(0,x.start),M=Math.min(p.count,x.start+x.count);for(let S=E,b=M;S<b;S+=3){const A=S,O=S+1,w=S+2;o=rd(this,c,e,a,m,g,_,A,O,w),o&&(o.faceIndex=Math.floor(S/3),n.push(o))}}}}function fC(s,e,n,a,o,u,c,d){let p;if(e.side===Si?p=a.intersectTriangle(c,u,o,!0,d):p=a.intersectTriangle(o,u,c,e.side===ro,d),p===null)return null;ad.copy(d),ad.applyMatrix4(s.matrixWorld);const m=n.ray.origin.distanceTo(ad);return m<n.near||m>n.far?null:{distance:m,point:ad.clone(),object:s}}function rd(s,e,n,a,o,u,c,d,p,m){s.getVertexPosition(d,ed),s.getVertexPosition(p,td),s.getVertexPosition(m,nd);const g=fC(s,e,n,a,ed,td,nd,zy);if(g){const _=new pe;ya.getBarycoord(zy,ed,td,nd,_),o&&(g.uv=ya.getInterpolatedAttribute(o,d,p,m,_,new jt)),u&&(g.uv1=ya.getInterpolatedAttribute(u,d,p,m,_,new jt)),c&&(g.normal=ya.getInterpolatedAttribute(c,d,p,m,_,new pe),g.normal.dot(a.direction)>0&&g.normal.multiplyScalar(-1));const v={a:d,b:p,c:m,normal:new pe,materialIndex:0};ya.getNormal(ed,td,nd,v.normal),g.face=v,g.barycoord=_}return g}class dC extends $n{constructor(e=null,n=1,a=1,o,u,c,d,p,m=Jn,g=Jn,_,v){super(null,c,d,p,m,g,o,u,_,v),this.isDataTexture=!0,this.image={data:e,width:n,height:a},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Zs=new kd,hC=new jt(.5,.5),sd=new pe;class Ld{constructor(e=new us,n=new us,a=new us,o=new us,u=new us,c=new us){this.planes=[e,n,a,o,u,c]}set(e,n,a,o,u,c){const d=this.planes;return d[0].copy(e),d[1].copy(n),d[2].copy(a),d[3].copy(o),d[4].copy(u),d[5].copy(c),this}copy(e){const n=this.planes;for(let a=0;a<6;a++)n[a].copy(e.planes[a]);return this}setFromProjectionMatrix(e,n=Ma,a=!1){const o=this.planes,u=e.elements,c=u[0],d=u[1],p=u[2],m=u[3],g=u[4],_=u[5],v=u[6],x=u[7],E=u[8],M=u[9],S=u[10],b=u[11],A=u[12],O=u[13],w=u[14],I=u[15];if(o[0].setComponents(m-c,x-g,b-E,I-A).normalize(),o[1].setComponents(m+c,x+g,b+E,I+A).normalize(),o[2].setComponents(m+d,x+_,b+M,I+O).normalize(),o[3].setComponents(m-d,x-_,b-M,I-O).normalize(),a)o[4].setComponents(p,v,S,w).normalize(),o[5].setComponents(m-p,x-v,b-S,I-w).normalize();else if(o[4].setComponents(m-p,x-v,b-S,I-w).normalize(),n===Ma)o[5].setComponents(m+p,x+v,b+S,I+w).normalize();else if(n===Dd)o[5].setComponents(p,v,S,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Zs.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zs)}intersectsSprite(e){Zs.center.set(0,0,0);const n=hC.distanceTo(e.center);return Zs.radius=.7071067811865476+n,Zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zs)}intersectsSphere(e){const n=this.planes,a=e.center,o=-e.radius;for(let u=0;u<6;u++)if(n[u].distanceToPoint(a)<o)return!1;return!0}intersectsBox(e){const n=this.planes;for(let a=0;a<6;a++){const o=n[a];if(sd.x=o.normal.x>0?e.max.x:e.min.x,sd.y=o.normal.y>0?e.max.y:e.min.y,sd.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(sd)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let a=0;a<6;a++)if(n[a].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const By=new Sn;class Pg{constructor(){this.coordinateSystem=Ma,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,a=this._frustums;for(let o=0;o<n.length;o++){const u=n[o];By.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),a[o]===void 0&&(a[o]=new Ld),a[o].setFromProjectionMatrix(By,u.coordinateSystem,u.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let a=0;a<this._count;a++)if(n[a].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let a=0;a<this._count;a++)if(n[a].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let a=0;a<this._count;a++)if(n[a].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let a=0;a<this._count;a++)if(n[a].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let a=0;a<this._count;a++)if(n[a].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,a=e._frustums;for(let o=0;o<e._count;o++)n[o]===void 0&&(n[o]=new Ld),n[o].copy(a[o]);return this._count=e._count,this}clone(){return new Pg().copy(this)}}class yE extends gc{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Hy=new Sn,tg=new Og,od=new kd,ld=new pe;class pC extends yi{constructor(e=new Cr,n=new yE){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const a=this.geometry,o=this.matrixWorld,u=e.params.Points.threshold,c=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),od.copy(a.boundingSphere),od.applyMatrix4(o),od.radius+=u,e.ray.intersectsSphere(od)===!1)return;Hy.copy(o).invert(),tg.copy(e.ray).applyMatrix4(Hy);const d=u/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,m=a.index,_=a.attributes.position;if(m!==null){const v=Math.max(0,c.start),x=Math.min(m.count,c.start+c.count);for(let E=v,M=x;E<M;E++){const S=m.getX(E);ld.fromBufferAttribute(_,S),Gy(ld,S,p,o,e,n,this)}}else{const v=Math.max(0,c.start),x=Math.min(_.count,c.start+c.count);for(let E=v,M=x;E<M;E++)ld.fromBufferAttribute(_,E),Gy(ld,E,p,o,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,a=Object.keys(n);if(a.length>0){const o=n[a[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,c=o.length;u<c;u++){const d=o[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}}function Gy(s,e,n,a,o,u,c){const d=tg.distanceSqToPoint(s);if(d<n){const p=new pe;tg.closestPointToPoint(s,p),p.applyMatrix4(a);const m=o.ray.origin.distanceTo(p);if(m<o.near||m>o.far)return;u.push({distance:m,distanceToRay:Math.sqrt(d),point:p,index:e,face:null,faceIndex:null,barycoord:null,object:c})}}class ME extends $n{constructor(e=[],n=Cl,a,o,u,c,d,p,m,g){super(e,n,a,o,u,c,d,p,m,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class mC extends $n{constructor(e,n,a,o,u,c,d,p,m){super(e,n,a,o,u,c,d,p,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Nl extends $n{constructor(e,n,a=Xa,o,u,c,d=Jn,p=Jn,m,g=vs,_=1){if(g!==vs&&g!==fs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const v={width:e,height:n,depth:_};super(v,o,u,c,d,p,g,a,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Dg(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class EE extends Nl{constructor(e,n=Xa,a=Cl,o,u,c=Jn,d=Jn,p,m=vs){const g={width:e,height:e,depth:1},_=[g,g,g,g,g,g];super(e,e,n,a,o,u,c,d,p,m),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class bE extends $n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class _c extends Cr{constructor(e=1,n=1,a=1,o=1,u=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:a,widthSegments:o,heightSegments:u,depthSegments:c};const d=this;o=Math.floor(o),u=Math.floor(u),c=Math.floor(c);const p=[],m=[],g=[],_=[];let v=0,x=0;E("z","y","x",-1,-1,a,n,e,c,u,0),E("z","y","x",1,-1,a,n,-e,c,u,1),E("x","z","y",1,1,e,a,n,o,c,2),E("x","z","y",1,-1,e,a,-n,o,c,3),E("x","y","z",1,-1,e,n,a,o,u,4),E("x","y","z",-1,-1,e,n,-a,o,u,5),this.setIndex(p),this.setAttribute("position",new Er(m,3)),this.setAttribute("normal",new Er(g,3)),this.setAttribute("uv",new Er(_,2));function E(M,S,b,A,O,w,I,F,T,N,z){const B=w/T,q=I/N,Q=w/2,ae=I/2,G=F/2,$=T+1,V=N+1;let k=0,se=0;const ne=new pe;for(let ue=0;ue<V;ue++){const Me=ue*q-ae;for(let He=0;He<$;He++){const et=He*B-Q;ne[M]=et*A,ne[S]=Me*O,ne[b]=G,m.push(ne.x,ne.y,ne.z),ne[M]=0,ne[S]=0,ne[b]=F>0?1:-1,g.push(ne.x,ne.y,ne.z),_.push(He/T),_.push(1-ue/N),k+=1}}for(let ue=0;ue<N;ue++)for(let Me=0;Me<T;Me++){const He=v+Me+$*ue,et=v+Me+$*(ue+1),U=v+(Me+1)+$*(ue+1),J=v+(Me+1)+$*ue;p.push(He,et,J),p.push(et,U,J),se+=6}d.addGroup(x,se,z),x+=se,v+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _c(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class zl extends Cr{constructor(e=1,n=1,a=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:a,heightSegments:o};const u=e/2,c=n/2,d=Math.floor(a),p=Math.floor(o),m=d+1,g=p+1,_=e/d,v=n/p,x=[],E=[],M=[],S=[];for(let b=0;b<g;b++){const A=b*v-c;for(let O=0;O<m;O++){const w=O*_-u;E.push(w,-A,0),M.push(0,0,1),S.push(O/d),S.push(1-b/p)}}for(let b=0;b<p;b++)for(let A=0;A<d;A++){const O=A+m*b,w=A+m*(b+1),I=A+1+m*(b+1),F=A+1+m*b;x.push(O,w,F),x.push(w,I,F)}this.setIndex(x),this.setAttribute("position",new Er(E,3)),this.setAttribute("normal",new Er(M,3)),this.setAttribute("uv",new Er(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zl(e.width,e.height,e.widthSegments,e.heightSegments)}}function Dl(s){const e={};for(const n in s){e[n]={};for(const a in s[n]){const o=s[n][a];if(Vy(o))o.isRenderTargetTexture?(ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][a]=null):e[n][a]=o.clone();else if(Array.isArray(o))if(Vy(o[0])){const u=[];for(let c=0,d=o.length;c<d;c++)u[c]=o[c].clone();e[n][a]=u}else e[n][a]=o.slice();else e[n][a]=o}}return e}function ci(s){const e={};for(let n=0;n<s.length;n++){const a=Dl(s[n]);for(const o in a)e[o]=a[o]}return e}function Vy(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function gC(s){const e=[];for(let n=0;n<s.length;n++)e.push(s[n].clone());return e}function TE(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ft.workingColorSpace}const _C={clone:Dl,merge:ci};var vC=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xC=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Tr extends gc{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vC,this.fragmentShader=xC,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Dl(e.uniforms),this.uniformsGroups=gC(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const o in this.uniforms){const c=this.uniforms[o].value;c&&c.isTexture?n.uniforms[o]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?n.uniforms[o]={type:"c",value:c.getHex()}:c&&c.isVector2?n.uniforms[o]={type:"v2",value:c.toArray()}:c&&c.isVector3?n.uniforms[o]={type:"v3",value:c.toArray()}:c&&c.isVector4?n.uniforms[o]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?n.uniforms[o]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?n.uniforms[o]={type:"m4",value:c.toArray()}:n.uniforms[o]={value:c}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const a={};for(const o in this.extensions)this.extensions[o]===!0&&(a[o]=!0);return Object.keys(a).length>0&&(n.extensions=a),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const a in e.uniforms){const o=e.uniforms[a];switch(this.uniforms[a]={},o.type){case"t":this.uniforms[a].value=n[o.value]||null;break;case"c":this.uniforms[a].value=new Bt().setHex(o.value);break;case"v2":this.uniforms[a].value=new jt().fromArray(o.value);break;case"v3":this.uniforms[a].value=new pe().fromArray(o.value);break;case"v4":this.uniforms[a].value=new Un().fromArray(o.value);break;case"m3":this.uniforms[a].value=new St().fromArray(o.value);break;case"m4":this.uniforms[a].value=new Sn().fromArray(o.value);break;default:this.uniforms[a].value=o.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const a in e.extensions)this.extensions[a]=e.extensions[a];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class SC extends Tr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class yC extends gc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=CR,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class MC extends gc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Jm={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(ky(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!ky(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function ky(s){try{const e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class EC{constructor(e,n,a){const o=this;let u=!1,c=0,d=0,p;const m=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=a,this._abortController=null,this.itemStart=function(g){d++,u===!1&&o.onStart!==void 0&&o.onStart(g,c,d),u=!0},this.itemEnd=function(g){c++,o.onProgress!==void 0&&o.onProgress(g,c,d),c===d&&(u=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(g){o.onError!==void 0&&o.onError(g)},this.resolveURL=function(g){return g=g.normalize("NFC"),p?p(g):g},this.setURLModifier=function(g){return p=g,this},this.addHandler=function(g,_){return m.push(g,_),this},this.removeHandler=function(g){const _=m.indexOf(g);return _!==-1&&m.splice(_,2),this},this.getHandler=function(g){for(let _=0,v=m.length;_<v;_+=2){const x=m[_],E=m[_+1];if(x.global&&(x.lastIndex=0),x.test(g))return E}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const bC=new EC;class Ig{constructor(e){this.manager=e!==void 0?e:bC,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,n){const a=this;return new Promise(function(o,u){a.load(e,o,n,u)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Ig.DEFAULT_MATERIAL_NAME="__DEFAULT";const fl=new WeakMap;class TC extends Ig{constructor(e){super(e)}load(e,n,a,o){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const u=this,c=Jm.get(`image:${e}`);if(c!==void 0){if(c.complete===!0)u.manager.itemStart(e),setTimeout(function(){n&&n(c),u.manager.itemEnd(e)},0);else{let _=fl.get(c);_===void 0&&(_=[],fl.set(c,_)),_.push({onLoad:n,onError:o})}return c}const d=tc("img");function p(){g(),n&&n(this);const _=fl.get(this)||[];for(let v=0;v<_.length;v++){const x=_[v];x.onLoad&&x.onLoad(this)}fl.delete(this),u.manager.itemEnd(e)}function m(_){g(),o&&o(_),Jm.remove(`image:${e}`);const v=fl.get(this)||[];for(let x=0;x<v.length;x++){const E=v[x];E.onError&&E.onError(_)}fl.delete(this),u.manager.itemError(e),u.manager.itemEnd(e)}function g(){d.removeEventListener("load",p,!1),d.removeEventListener("error",m,!1)}return d.addEventListener("load",p,!1),d.addEventListener("error",m,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(d.crossOrigin=this.crossOrigin),Jm.add(`image:${e}`,d),u.manager.itemStart(e),d.fetchPriority=this.priority,d.src=e,d}}class AC extends Ig{constructor(e){super(e)}load(e,n,a,o){const u=new $n,c=new TC(this.manager);return c.setPriority(this.priority),c.setCache(this.cache),c.setCrossOrigin(this.crossOrigin),c.setPath(this.path),c.load(e,function(d){u.image=d,u.needsUpdate=!0,n!==void 0&&n(u)},a,o),u}}const ud=new pe,cd=new Fl,Oa=new pe;class AE extends yi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Sn,this.projectionMatrix=new Sn,this.projectionMatrixInverse=new Sn,this.coordinateSystem=Ma,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ud,cd,Oa),Oa.x===1&&Oa.y===1&&Oa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ud,cd,Oa.set(1,1,1)).invert()}updateWorldMatrix(e,n,a=!1){super.updateWorldMatrix(e,n,a),this.matrixWorld.decompose(ud,cd,Oa),Oa.x===1&&Oa.y===1&&Oa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ud,cd,Oa.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ls=new pe,Xy=new jt,qy=new jt;class Sa extends AE{constructor(e=50,n=1,a=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=a,this.far=o,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=eg*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Nm*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return eg*2*Math.atan(Math.tan(Nm*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,a){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ls.x,ls.y).multiplyScalar(-e/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(ls.x,ls.y).multiplyScalar(-e/ls.z)}getViewSize(e,n){return this.getViewBounds(e,Xy,qy),n.subVectors(qy,Xy)}setViewOffset(e,n,a,o,u,c){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=a,this.view.offsetY=o,this.view.width=u,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Nm*.5*this.fov)/this.zoom,a=2*n,o=this.aspect*a,u=-.5*o;const c=this.view;if(this.view!==null&&this.view.enabled){const p=c.fullWidth,m=c.fullHeight;u+=c.offsetX*o/p,n-=c.offsetY*a/m,o*=c.width/p,a*=c.height/m}const d=this.filmOffset;d!==0&&(u+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+o,n,n-a,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class RE extends AE{constructor(e=-1,n=1,a=1,o=-1,u=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=a,this.bottom=o,this.near=u,this.far=c,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,a,o,u,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=a,this.view.offsetY=o,this.view.width=u,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),a=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let u=a-e,c=a+e,d=o+n,p=o-n;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=m*this.view.offsetX,c=u+m*this.view.width,d-=g*this.view.offsetY,p=d-g*this.view.height}this.projectionMatrix.makeOrthographic(u,c,d,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const dl=-90,hl=1;class ng extends yi{constructor(e,n,a){super(),this.type="CubeCamera",this.renderTarget=a,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Sa(dl,hl,e,n);o.layers=this.layers,this.add(o);const u=new Sa(dl,hl,e,n);u.layers=this.layers,this.add(u);const c=new Sa(dl,hl,e,n);c.layers=this.layers,this.add(c);const d=new Sa(dl,hl,e,n);d.layers=this.layers,this.add(d);const p=new Sa(dl,hl,e,n);p.layers=this.layers,this.add(p);const m=new Sa(dl,hl,e,n);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[a,o,u,c,d,p]=n;for(const m of n)this.remove(m);if(e===Ma)a.up.set(0,1,0),a.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Dd)a.up.set(0,-1,0),a.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of n)this.add(m),m.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:a,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[u,c,d,p,m,g]=this.children,_=e.getRenderTarget(),v=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const M=a.texture.mipmapsAutoUpdate;a.texture.mipmapsAutoUpdate=!1;let S=!1;e.isWebGLRenderer===!0?S=e.state.buffers.depth.getReversed():S=e.reversedDepthBuffer,e.setRenderTarget(a,0,o),S&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),e.setRenderTarget(a,1,o),S&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),e.setRenderTarget(a,2,o),S&&e.autoClear===!1&&e.clearDepth(),e.render(n,d),e.setRenderTarget(a,3,o),S&&e.autoClear===!1&&e.clearDepth(),e.render(n,p),e.setRenderTarget(a,4,o),S&&e.autoClear===!1&&e.clearDepth(),e.render(n,m),a.texture.mipmapsAutoUpdate=M,e.setRenderTarget(a,5,o),S&&e.autoClear===!1&&e.clearDepth(),e.render(n,g),e.setRenderTarget(_,v,x),e.xr.enabled=E,a.texture.needsPMREMUpdate=!0}}class RC extends Sa{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Wy=new Sn;class CC{constructor(e,n,a=0,o=1/0){this.ray=new Og(e,n),this.near=a,this.far=o,this.camera=null,this.layers=new Lg,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,n.projectionMatrix.elements[14]).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):kt("Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return Wy.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wy),this}intersectObject(e,n=!0,a=[]){return ig(e,this,a,n),a.sort(Yy),a}intersectObjects(e,n=!0,a=[]){for(let o=0,u=e.length;o<u;o++)ig(e[o],this,a,n);return a.sort(Yy),a}}function Yy(s,e){return s.distance-e.distance}function ig(s,e,n,a){let o=!0;if(s.layers.test(e.layers)&&s.raycast(e,n)===!1&&(o=!1),o===!0&&a===!0){const u=s.children;for(let c=0,d=u.length;c<d;c++)ig(u[c],e,n,!0)}}class wC{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,ht("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=performance.now();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}}function jy(s,e,n,a){const o=NC(a);switch(n){case uE:return s*e;case fE:return s*e/o.components*o.byteLength;case Rg:return s*e/o.components*o.byteLength;case so:return s*e*2/o.components*o.byteLength;case Cg:return s*e*2/o.components*o.byteLength;case cE:return s*e*3/o.components*o.byteLength;case Ga:return s*e*4/o.components*o.byteLength;case wg:return s*e*4/o.components*o.byteLength;case _d:case vd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case xd:case Sd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case T0:case R0:return Math.max(s,16)*Math.max(e,8)/4;case b0:case A0:return Math.max(s,8)*Math.max(e,8)/2;case C0:case w0:case D0:case L0:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case N0:case Rd:case U0:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case O0:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case P0:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case I0:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case F0:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case z0:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case B0:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case H0:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case G0:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case V0:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case k0:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case X0:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case q0:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case W0:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Y0:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case j0:case Z0:case K0:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Q0:case J0:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Cd:case $0:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function NC(s){switch(s){case sa:case rE:return{byteLength:1,components:1};case ec:case sE:case qa:return{byteLength:2,components:1};case Tg:case Ag:return{byteLength:2,components:4};case Xa:case bg:case Ha:return{byteLength:4,components:1};case oE:case lE:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Mg}}));typeof window<"u"&&(window.__THREE__?ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Mg);function CE(){let s=null,e=!1,n=null,a=null;function o(u,c){a=s.requestAnimationFrame(o),n(u,c)}return{start:function(){e!==!0&&n!==null&&s!==null&&(a=s.requestAnimationFrame(o),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(a),e=!1},setAnimationLoop:function(u){n=u},setContext:function(u){s=u}}}function DC(s){const e=new WeakMap;function n(d,p){const m=d.array,g=d.usage,_=m.byteLength,v=s.createBuffer();s.bindBuffer(p,v),s.bufferData(p,m,g),d.onUploadCallback();let x;if(m instanceof Float32Array)x=s.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)x=s.HALF_FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?x=s.HALF_FLOAT:x=s.UNSIGNED_SHORT;else if(m instanceof Int16Array)x=s.SHORT;else if(m instanceof Uint32Array)x=s.UNSIGNED_INT;else if(m instanceof Int32Array)x=s.INT;else if(m instanceof Int8Array)x=s.BYTE;else if(m instanceof Uint8Array)x=s.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)x=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:v,type:x,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:_}}function a(d,p,m){const g=p.array,_=p.updateRanges;if(s.bindBuffer(m,d),_.length===0)s.bufferSubData(m,0,g);else{_.sort((x,E)=>x.start-E.start);let v=0;for(let x=1;x<_.length;x++){const E=_[v],M=_[x];M.start<=E.start+E.count+1?E.count=Math.max(E.count,M.start+M.count-E.start):(++v,_[v]=M)}_.length=v+1;for(let x=0,E=_.length;x<E;x++){const M=_[x];s.bufferSubData(m,M.start*g.BYTES_PER_ELEMENT,g,M.start,M.count)}p.clearUpdateRanges()}p.onUploadCallback()}function o(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function u(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(s.deleteBuffer(p.buffer),e.delete(d))}function c(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const g=e.get(d);(!g||g.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=e.get(d);if(m===void 0)e.set(d,n(d,p));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(m.buffer,d,p),m.version=d.version}}return{get:o,remove:u,update:c}}var LC=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,UC=`#ifdef USE_ALPHAHASH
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
#endif`,OC=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,PC=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,IC=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,FC=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zC=`#ifdef USE_AOMAP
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
#endif`,BC=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,HC=`#ifdef USE_BATCHING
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
#endif`,GC=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,VC=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kC=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,XC=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qC=`#ifdef USE_IRIDESCENCE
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
#endif`,WC=`#ifdef USE_BUMPMAP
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
#endif`,YC=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ZC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,KC=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,QC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,JC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$C=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,e2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,t2=`#define PI 3.141592653589793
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
} // validated`,n2=`vec3 transformedNormal = objectNormal;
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
#endif`,i2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,a2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,r2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,s2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,o2="gl_FragColor = linearToOutputTexel( gl_FragColor );",l2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,u2=`#ifdef USE_ENVMAP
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
#endif`,c2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,f2=`#ifdef USE_ENVMAP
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
#endif`,d2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,h2=`#ifdef USE_ENVMAP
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
#endif`,p2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,m2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,g2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,v2=`#ifdef USE_GRADIENTMAP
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
}`,x2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,S2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,y2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,M2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,E2=`#ifdef USE_ENVMAP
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
#endif`,b2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,T2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,A2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,R2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,C2=`PhysicalMaterial material;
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
#endif`,w2=`uniform sampler2D dfgLUT;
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
}`,N2=`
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
#endif`,D2=`#if defined( RE_IndirectDiffuse )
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
#endif`,L2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,U2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,O2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,P2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,z2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,B2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,H2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,G2=`#if defined( USE_POINTS_UV )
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
#endif`,V2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,k2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,X2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,q2=`#if defined( USE_MORPHCOLORS )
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
#endif`,W2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y2=`#ifdef USE_MORPHTARGETS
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
#endif`,j2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,K2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Q2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ew=`#ifdef USE_NORMALMAP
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
#endif`,tw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,iw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,aw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ow=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,uw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gw=`float getShadowMask() {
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
}`,_w=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vw=`#ifdef USE_SKINNING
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
#endif`,xw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sw=`#ifdef USE_SKINNING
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
#endif`,yw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ew=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tw=`#ifdef USE_TRANSMISSION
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
#endif`,Aw=`#ifdef USE_TRANSMISSION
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
#endif`,Rw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ww=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Dw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lw=`uniform sampler2D t2D;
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
}`,Uw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ow=`uniform float backgroundBlurriness;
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
}`,Pw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Iw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fw=`#include <common>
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
}`,zw=`#if DEPTH_PACKING == 3200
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
}`,Bw=`#define DISTANCE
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
}`,Hw=`#define DISTANCE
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
}`,Gw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kw=`uniform float scale;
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
}`,Xw=`uniform vec3 diffuse;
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
}`,qw=`#include <common>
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
}`,Ww=`uniform vec3 diffuse;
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
}`,Yw=`#define LAMBERT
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
}`,jw=`#define LAMBERT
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
}`,Zw=`#define MATCAP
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
}`,Kw=`#define MATCAP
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
}`,Qw=`#define NORMAL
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
}`,Jw=`#define NORMAL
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
}`,$w=`#define PHONG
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
}`,e3=`#define PHONG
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
}`,t3=`#define STANDARD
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
}`,n3=`#define STANDARD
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
}`,i3=`#define TOON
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
}`,a3=`#define TOON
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
}`,r3=`uniform float size;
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
}`,s3=`uniform vec3 diffuse;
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
}`,o3=`#include <common>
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
}`,l3=`uniform vec3 color;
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
}`,u3=`uniform float rotation;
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
}`,c3=`uniform vec3 diffuse;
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
}`,At={alphahash_fragment:LC,alphahash_pars_fragment:UC,alphamap_fragment:OC,alphamap_pars_fragment:PC,alphatest_fragment:IC,alphatest_pars_fragment:FC,aomap_fragment:zC,aomap_pars_fragment:BC,batching_pars_vertex:HC,batching_vertex:GC,begin_vertex:VC,beginnormal_vertex:kC,bsdfs:XC,iridescence_fragment:qC,bumpmap_pars_fragment:WC,clipping_planes_fragment:YC,clipping_planes_pars_fragment:jC,clipping_planes_pars_vertex:ZC,clipping_planes_vertex:KC,color_fragment:QC,color_pars_fragment:JC,color_pars_vertex:$C,color_vertex:e2,common:t2,defaultnormal_vertex:n2,displacementmap_pars_vertex:i2,displacementmap_vertex:a2,emissivemap_fragment:r2,emissivemap_pars_fragment:s2,colorspace_fragment:o2,colorspace_pars_fragment:l2,envmap_fragment:u2,envmap_common_pars_fragment:c2,envmap_pars_fragment:f2,envmap_pars_vertex:d2,envmap_physical_pars_fragment:E2,envmap_vertex:h2,fog_vertex:p2,fog_pars_vertex:m2,fog_fragment:g2,fog_pars_fragment:_2,gradientmap_pars_fragment:v2,lightmap_pars_fragment:x2,lights_lambert_fragment:S2,lights_lambert_pars_fragment:y2,lights_pars_begin:M2,lights_toon_fragment:b2,lights_toon_pars_fragment:T2,lights_phong_fragment:A2,lights_phong_pars_fragment:R2,lights_physical_fragment:C2,lights_physical_pars_fragment:w2,lights_fragment_begin:N2,lights_fragment_maps:D2,lights_fragment_end:L2,lightprobes_pars_fragment:U2,logdepthbuf_fragment:O2,logdepthbuf_pars_fragment:P2,logdepthbuf_pars_vertex:I2,logdepthbuf_vertex:F2,map_fragment:z2,map_pars_fragment:B2,map_particle_fragment:H2,map_particle_pars_fragment:G2,metalnessmap_fragment:V2,metalnessmap_pars_fragment:k2,morphinstance_vertex:X2,morphcolor_vertex:q2,morphnormal_vertex:W2,morphtarget_pars_vertex:Y2,morphtarget_vertex:j2,normal_fragment_begin:Z2,normal_fragment_maps:K2,normal_pars_fragment:Q2,normal_pars_vertex:J2,normal_vertex:$2,normalmap_pars_fragment:ew,clearcoat_normal_fragment_begin:tw,clearcoat_normal_fragment_maps:nw,clearcoat_pars_fragment:iw,iridescence_pars_fragment:aw,opaque_fragment:rw,packing:sw,premultiplied_alpha_fragment:ow,project_vertex:lw,dithering_fragment:uw,dithering_pars_fragment:cw,roughnessmap_fragment:fw,roughnessmap_pars_fragment:dw,shadowmap_pars_fragment:hw,shadowmap_pars_vertex:pw,shadowmap_vertex:mw,shadowmask_pars_fragment:gw,skinbase_vertex:_w,skinning_pars_vertex:vw,skinning_vertex:xw,skinnormal_vertex:Sw,specularmap_fragment:yw,specularmap_pars_fragment:Mw,tonemapping_fragment:Ew,tonemapping_pars_fragment:bw,transmission_fragment:Tw,transmission_pars_fragment:Aw,uv_pars_fragment:Rw,uv_pars_vertex:Cw,uv_vertex:ww,worldpos_vertex:Nw,background_vert:Dw,background_frag:Lw,backgroundCube_vert:Uw,backgroundCube_frag:Ow,cube_vert:Pw,cube_frag:Iw,depth_vert:Fw,depth_frag:zw,distance_vert:Bw,distance_frag:Hw,equirect_vert:Gw,equirect_frag:Vw,linedashed_vert:kw,linedashed_frag:Xw,meshbasic_vert:qw,meshbasic_frag:Ww,meshlambert_vert:Yw,meshlambert_frag:jw,meshmatcap_vert:Zw,meshmatcap_frag:Kw,meshnormal_vert:Qw,meshnormal_frag:Jw,meshphong_vert:$w,meshphong_frag:e3,meshphysical_vert:t3,meshphysical_frag:n3,meshtoon_vert:i3,meshtoon_frag:a3,points_vert:r3,points_frag:s3,shadow_vert:o3,shadow_frag:l3,sprite_vert:u3,sprite_frag:c3},We={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new St}},envmap:{envMap:{value:null},envMapRotation:{value:new St},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new St}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new St}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new St},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new St},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new St},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new St}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new St}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new St}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0},uvTransform:{value:new St}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}}},Fa={basic:{uniforms:ci([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:At.meshbasic_vert,fragmentShader:At.meshbasic_frag},lambert:{uniforms:ci([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new Bt(0)},envMapIntensity:{value:1}}]),vertexShader:At.meshlambert_vert,fragmentShader:At.meshlambert_frag},phong:{uniforms:ci([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:At.meshphong_vert,fragmentShader:At.meshphong_frag},standard:{uniforms:ci([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag},toon:{uniforms:ci([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new Bt(0)}}]),vertexShader:At.meshtoon_vert,fragmentShader:At.meshtoon_frag},matcap:{uniforms:ci([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:At.meshmatcap_vert,fragmentShader:At.meshmatcap_frag},points:{uniforms:ci([We.points,We.fog]),vertexShader:At.points_vert,fragmentShader:At.points_frag},dashed:{uniforms:ci([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:At.linedashed_vert,fragmentShader:At.linedashed_frag},depth:{uniforms:ci([We.common,We.displacementmap]),vertexShader:At.depth_vert,fragmentShader:At.depth_frag},normal:{uniforms:ci([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:At.meshnormal_vert,fragmentShader:At.meshnormal_frag},sprite:{uniforms:ci([We.sprite,We.fog]),vertexShader:At.sprite_vert,fragmentShader:At.sprite_frag},background:{uniforms:{uvTransform:{value:new St},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:At.background_vert,fragmentShader:At.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new St}},vertexShader:At.backgroundCube_vert,fragmentShader:At.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:At.cube_vert,fragmentShader:At.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:At.equirect_vert,fragmentShader:At.equirect_frag},distance:{uniforms:ci([We.common,We.displacementmap,{referencePosition:{value:new pe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:At.distance_vert,fragmentShader:At.distance_frag},shadow:{uniforms:ci([We.lights,We.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:At.shadow_vert,fragmentShader:At.shadow_frag}};Fa.physical={uniforms:ci([Fa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new St},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new St},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new St},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new St},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new St},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new St},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new St},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new St},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new St},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new St},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new St},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new St},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new St}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag};const fd={r:0,b:0,g:0},f3=new Sn,wE=new St;wE.set(-1,0,0,0,1,0,0,0,1);function d3(s,e,n,a,o,u){const c=new Bt(0);let d=o===!0?0:1,p,m,g=null,_=0,v=null;function x(A){let O=A.isScene===!0?A.background:null;if(O&&O.isTexture){const w=A.backgroundBlurriness>0;O=e.get(O,w)}return O}function E(A){let O=!1;const w=x(A);w===null?S(c,d):w&&w.isColor&&(S(w,1),O=!0);const I=s.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,u):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,u),(s.autoClear||O)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function M(A,O){const w=x(O);w&&w.isCubeTexture?(m===void 0&&(m=new br(new _c(1,1,1),new Tr({name:"BackgroundCubeMaterial",uniforms:Dl(Fa.backgroundCube.uniforms),vertexShader:Fa.backgroundCube.vertexShader,fragmentShader:Fa.backgroundCube.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(I,F,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(m)),m.material.uniforms.envMap.value=w,m.material.uniforms.backgroundBlurriness.value=O.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(f3.makeRotationFromEuler(O.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&m.material.uniforms.backgroundRotation.value.premultiply(wE),m.material.toneMapped=Ft.getTransfer(w.colorSpace)!==tn,(g!==w||_!==w.version||v!==s.toneMapping)&&(m.material.needsUpdate=!0,g=w,_=w.version,v=s.toneMapping),m.layers.enableAll(),A.unshift(m,m.geometry,m.material,0,0,null)):w&&w.isTexture&&(p===void 0&&(p=new br(new zl(2,2),new Tr({name:"BackgroundMaterial",uniforms:Dl(Fa.background.uniforms),vertexShader:Fa.background.vertexShader,fragmentShader:Fa.background.fragmentShader,side:ro,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(p)),p.material.uniforms.t2D.value=w,p.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,p.material.toneMapped=Ft.getTransfer(w.colorSpace)!==tn,w.matrixAutoUpdate===!0&&w.updateMatrix(),p.material.uniforms.uvTransform.value.copy(w.matrix),(g!==w||_!==w.version||v!==s.toneMapping)&&(p.material.needsUpdate=!0,g=w,_=w.version,v=s.toneMapping),p.layers.enableAll(),A.unshift(p,p.geometry,p.material,0,0,null))}function S(A,O){A.getRGB(fd,TE(s)),n.buffers.color.setClear(fd.r,fd.g,fd.b,O,u)}function b(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return c},setClearColor:function(A,O=1){c.set(A),d=O,S(c,d)},getClearAlpha:function(){return d},setClearAlpha:function(A){d=A,S(c,d)},render:E,addToRenderList:M,dispose:b}}function h3(s,e){const n=s.getParameter(s.MAX_VERTEX_ATTRIBS),a={},o=v(null);let u=o,c=!1;function d(q,Q,ae,G,$){let V=!1;const k=_(q,G,ae,Q);u!==k&&(u=k,m(u.object)),V=x(q,G,ae,$),V&&E(q,G,ae,$),$!==null&&e.update($,s.ELEMENT_ARRAY_BUFFER),(V||c)&&(c=!1,w(q,Q,ae,G),$!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function p(){return s.createVertexArray()}function m(q){return s.bindVertexArray(q)}function g(q){return s.deleteVertexArray(q)}function _(q,Q,ae,G){const $=G.wireframe===!0;let V=a[Q.id];V===void 0&&(V={},a[Q.id]=V);const k=q.isInstancedMesh===!0?q.id:0;let se=V[k];se===void 0&&(se={},V[k]=se);let ne=se[ae.id];ne===void 0&&(ne={},se[ae.id]=ne);let ue=ne[$];return ue===void 0&&(ue=v(p()),ne[$]=ue),ue}function v(q){const Q=[],ae=[],G=[];for(let $=0;$<n;$++)Q[$]=0,ae[$]=0,G[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Q,enabledAttributes:ae,attributeDivisors:G,object:q,attributes:{},index:null}}function x(q,Q,ae,G){const $=u.attributes,V=Q.attributes;let k=0;const se=ae.getAttributes();for(const ne in se)if(se[ne].location>=0){const Me=$[ne];let He=V[ne];if(He===void 0&&(ne==="instanceMatrix"&&q.instanceMatrix&&(He=q.instanceMatrix),ne==="instanceColor"&&q.instanceColor&&(He=q.instanceColor)),Me===void 0||Me.attribute!==He||He&&Me.data!==He.data)return!0;k++}return u.attributesNum!==k||u.index!==G}function E(q,Q,ae,G){const $={},V=Q.attributes;let k=0;const se=ae.getAttributes();for(const ne in se)if(se[ne].location>=0){let Me=V[ne];Me===void 0&&(ne==="instanceMatrix"&&q.instanceMatrix&&(Me=q.instanceMatrix),ne==="instanceColor"&&q.instanceColor&&(Me=q.instanceColor));const He={};He.attribute=Me,Me&&Me.data&&(He.data=Me.data),$[ne]=He,k++}u.attributes=$,u.attributesNum=k,u.index=G}function M(){const q=u.newAttributes;for(let Q=0,ae=q.length;Q<ae;Q++)q[Q]=0}function S(q){b(q,0)}function b(q,Q){const ae=u.newAttributes,G=u.enabledAttributes,$=u.attributeDivisors;ae[q]=1,G[q]===0&&(s.enableVertexAttribArray(q),G[q]=1),$[q]!==Q&&(s.vertexAttribDivisor(q,Q),$[q]=Q)}function A(){const q=u.newAttributes,Q=u.enabledAttributes;for(let ae=0,G=Q.length;ae<G;ae++)Q[ae]!==q[ae]&&(s.disableVertexAttribArray(ae),Q[ae]=0)}function O(q,Q,ae,G,$,V,k){k===!0?s.vertexAttribIPointer(q,Q,ae,$,V):s.vertexAttribPointer(q,Q,ae,G,$,V)}function w(q,Q,ae,G){M();const $=G.attributes,V=ae.getAttributes(),k=Q.defaultAttributeValues;for(const se in V){const ne=V[se];if(ne.location>=0){let ue=$[se];if(ue===void 0&&(se==="instanceMatrix"&&q.instanceMatrix&&(ue=q.instanceMatrix),se==="instanceColor"&&q.instanceColor&&(ue=q.instanceColor)),ue!==void 0){const Me=ue.normalized,He=ue.itemSize,et=e.get(ue);if(et===void 0)continue;const U=et.buffer,J=et.type,Ee=et.bytesPerElement,Ae=J===s.INT||J===s.UNSIGNED_INT||ue.gpuType===bg;if(ue.isInterleavedBufferAttribute){const ye=ue.data,De=ye.isInterleavedBuffer===!0?ye.stride:ye.itemSize,Ze=ue.offset;if(ye.isInstancedInterleavedBuffer||ye.isInstancedBufferAttribute){for(let Re=0;Re<ne.locationSize;Re++)b(ne.location+Re,ye.meshPerAttribute);q.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let Re=0;Re<ne.locationSize;Re++)S(ne.location+Re);s.bindBuffer(s.ARRAY_BUFFER,U);for(let Re=0;Re<ne.locationSize;Re++)O(ne.location+Re,He/ne.locationSize,J,Me,De*Ee,(Ze+He/ne.locationSize*Re)*Ee,Ae)}else{if(ue.isInstancedBufferAttribute){for(let ye=0;ye<ne.locationSize;ye++)b(ne.location+ye,ue.meshPerAttribute);q.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let ye=0;ye<ne.locationSize;ye++)S(ne.location+ye);s.bindBuffer(s.ARRAY_BUFFER,U);for(let ye=0;ye<ne.locationSize;ye++)O(ne.location+ye,He/ne.locationSize,J,Me,He*Ee,He/ne.locationSize*ye*Ee,Ae)}}else if(k!==void 0){const Me=k[se];if(Me!==void 0)switch(Me.length){case 2:s.vertexAttrib2fv(ne.location,Me);break;case 3:s.vertexAttrib3fv(ne.location,Me);break;case 4:s.vertexAttrib4fv(ne.location,Me);break;default:s.vertexAttrib1fv(ne.location,Me)}}}}A()}function I(){z();for(const q in a){const Q=a[q];for(const ae in Q){const G=Q[ae];for(const $ in G){const V=G[$];for(const k in V)g(V[k].object),delete V[k];delete G[$]}}delete a[q]}}function F(q){if(a[q.id]===void 0)return;const Q=a[q.id];for(const ae in Q){const G=Q[ae];for(const $ in G){const V=G[$];for(const k in V)g(V[k].object),delete V[k];delete G[$]}}delete a[q.id]}function T(q){for(const Q in a){const ae=a[Q];for(const G in ae){const $=ae[G];if($[q.id]===void 0)continue;const V=$[q.id];for(const k in V)g(V[k].object),delete V[k];delete $[q.id]}}}function N(q){for(const Q in a){const ae=a[Q],G=q.isInstancedMesh===!0?q.id:0,$=ae[G];if($!==void 0){for(const V in $){const k=$[V];for(const se in k)g(k[se].object),delete k[se];delete $[V]}delete ae[G],Object.keys(ae).length===0&&delete a[Q]}}}function z(){B(),c=!0,u!==o&&(u=o,m(u.object))}function B(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:d,reset:z,resetDefaultState:B,dispose:I,releaseStatesOfGeometry:F,releaseStatesOfObject:N,releaseStatesOfProgram:T,initAttributes:M,enableAttribute:S,disableUnusedAttributes:A}}function p3(s,e,n){let a;function o(p){a=p}function u(p,m){s.drawArrays(a,p,m),n.update(m,a,1)}function c(p,m,g){g!==0&&(s.drawArraysInstanced(a,p,m,g),n.update(m,a,g))}function d(p,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,p,0,m,0,g);let v=0;for(let x=0;x<g;x++)v+=m[x];n.update(v,a,1)}this.setMode=o,this.render=u,this.renderInstances=c,this.renderMultiDraw=d}function m3(s,e,n,a){let o;function u(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function c(T){return!(T!==Ga&&a.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(T){const N=T===qa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==sa&&T!==Ha&&!N&&a.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function p(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=n.precision!==void 0?n.precision:"highp";const g=p(m);g!==m&&(ht("WebGLRenderer:",m,"not supported, using",g,"instead."),m=g);const _=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),v=n.logarithmicDepthBuffer===!0&&_===!1;n.reversedDepthBuffer===!0&&_===!1&&ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&_===!0&&ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const x=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_TEXTURE_SIZE),S=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),b=s.getParameter(s.MAX_VERTEX_ATTRIBS),A=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),O=s.getParameter(s.MAX_VARYING_VECTORS),w=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),I=s.getParameter(s.MAX_SAMPLES),F=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:p,textureFormatReadable:c,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:v,reversedDepthBuffer:_,maxTextures:x,maxVertexTextures:E,maxTextureSize:M,maxCubemapSize:S,maxAttributes:b,maxVertexUniforms:A,maxVaryings:O,maxFragmentUniforms:w,maxSamples:I,samples:F}}function g3(s){const e=this;let n=null,a=0,o=!1,u=!1;const c=new us,d=new St,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(_,v){const x=_.length!==0||v||a!==0||o;return o=v,a=_.length,x},this.beginShadows=function(){u=!0,g(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(_,v){n=g(_,v,0)},this.setState=function(_,v,x){const E=_.clippingPlanes,M=_.clipIntersection,S=_.clipShadows,b=s.get(_);if(!o||E===null||E.length===0||u&&!S)u?g(null):m();else{const A=u?0:a,O=A*4;let w=b.clippingState||null;p.value=w,w=g(E,v,O,x);for(let I=0;I!==O;++I)w[I]=n[I];b.clippingState=w,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=A}};function m(){p.value!==n&&(p.value=n,p.needsUpdate=a>0),e.numPlanes=a,e.numIntersection=0}function g(_,v,x,E){const M=_!==null?_.length:0;let S=null;if(M!==0){if(S=p.value,E!==!0||S===null){const b=x+M*4,A=v.matrixWorldInverse;d.getNormalMatrix(A),(S===null||S.length<b)&&(S=new Float32Array(b));for(let O=0,w=x;O!==M;++O,w+=4)c.copy(_[O]).applyMatrix4(A,d),c.normal.toArray(S,w),S[w+3]=c.constant}p.value=S,p.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,S}}class Fg extends ka{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const a={width:e,height:e,depth:1},o=[a,a,a,a,a,a];this.texture=new ME(o),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const a={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new _c(5,5,5),u=new Tr({name:"CubemapFromEquirect",uniforms:Dl(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:Si,blending:yl});u.uniforms.tEquirect.value=n;const c=new br(o,u),d=n.minFilter;return n.minFilter===cs&&(n.minFilter=xi),new ng(1,10,this).update(e,c),n.minFilter=d,c.geometry.dispose(),c.material.dispose(),this}clear(e,n=!0,a=!0,o=!0){const u=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(n,a,o);e.setRenderTarget(u)}}const Zy=256,_3=3,v3=20,NE=256,DE=16,x3=3,S3=new pe,y3=new Bt;class Ud{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ng(1,10,null),this._boxMesh=new br(new _c(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,a=.1,o=100,u={}){const{size:c=256,position:d=S3}=u,p=this._renderer;this._setSize(c);const m=this._allocateTarget(),g=this._getSourceTarget(!0);n>0&&(g.texture.mipmapsAutoUpdate=!1);const _=p.autoClear,v=p.autoClearColor,x=p.autoClearDepth,E=p.autoClearStencil,M=e.background;p.autoClear=!0,p.autoClearColor=!0,p.autoClearDepth=!0,p.autoClearStencil=!0,M===null&&(e.background=p.getClearColor(y3));const S=new ng(a,o,g);return S.position.copy(d),S.update(p,e),p.autoClear=_,p.autoClearColor=v,p.autoClearDepth=x,p.autoClearStencil=E,e.background=M,n>0&&(g.texture.mipmapsAutoUpdate=!0,this._blur(m,n)),this._applyPMREM(m),m}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jy(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qy(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(Zy,VR(e))}_fromTexture(e,n){e.mapping===Cl||e.mapping===$u?this._setSize(e.image.length===0?Zy:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const a=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(a),a}_allocateTarget(){const e=this._cubeSize,n=Ky(e,!1,!1),a=Math.log2(e)-_3;for(let o=0;o<=a;o++)n.texture.mipmaps.push({width:e>>o,height:e>>o});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,a=this._sourceTarget;return(a===null||a.width!==n||e&&a.depthBuffer===!1)&&(a!==null&&a.dispose(),this._sourceTarget=Ky(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,a){const o=this._boxMesh,u=this._cubeCamera;o.material=a,u.renderTarget=e,u.activeMipmapLevel=n;const c=e.width>>n;e.viewport.set(0,0,c,c),u.update(this._renderer,o),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===Cl||e.mapping===$u?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jy()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Qy()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=M3(),this._integrationMaterial=E3());const n=this._cubeSize,a=e.texture.mipmaps.length-1,o=this._ggxMaterial.uniforms;o.envMap.value=this._sourceTarget.texture;const u=this._integrationMaterial.uniforms;u.envMap.value=this._sourceTarget.texture,u.sourceLod.value=Math.log2(n/DE);for(let c=0;c<=a;c++){const d=Ud.lodToRoughness(c,a);if(c>a-x3)u.roughness.value=d,this._renderCube(e,c,this._integrationMaterial);else{const p=d>0?Math.log2(n)+.5*Math.log2(6/(NE*Math.pow(d,4)))+.5:0;o.roughness.value=d,o.lodBias.value=p,this._renderCube(e,c,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=b3());const a=this._blurMaterial,o=a.uniforms,u=this._sourceTarget;o.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,o.envMap.value=u.texture,this._renderCube(e,0,a),o.envMap.value=e.texture,this._renderCube(u,0,a)}}function Ky(s,e,n){return new Fg(s,{minFilter:cs,generateMipmaps:e,type:qa,colorSpace:wd,depthBuffer:n})}function vc(s,e,n){return new Tr({name:s,uniforms:e,vertexShader:At.cube_vert,fragmentShader:n,side:Si,blending:yl,depthTest:!1,depthWrite:!1})}function M3(){return vc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${NE}u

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
	`)}function E3(){return vc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:DE}},`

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
	`)}function b3(){return vc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${v3}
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
	`)}function Qy(){return vc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Jy(){return vc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function T3(s){let e=new WeakMap,n=new WeakMap,a=null;function o(v,x=!1){return v==null?null:x?c(v):u(v)}function u(v){if(v&&v.isTexture){const x=v.mapping;if(x===Am||x===Rm)if(e.has(v)){const E=e.get(v).texture;return d(E,v.mapping)}else{const E=v.image;if(E&&E.height>0){const M=new Fg(E.height);return M.fromEquirectangularTexture(s,v),e.set(v,M),v.addEventListener("dispose",m),d(M.texture,v.mapping)}else return null}}return v}function c(v){if(v&&v.isTexture&&v.isPMREMTexture!==!0){const x=v.mapping,E=x===Am||x===Rm,M=x===Cl||x===$u;if(E||M){let S=n.get(v);const b=S!==void 0?S.texture.pmremVersion:0;if(v.isRenderTargetTexture&&v.pmremVersion!==b)return a===null&&(a=new Ud(s)),S=E?a.fromEquirectangular(v,S):a.fromCubemap(v,S),S.texture.pmremVersion=v.pmremVersion,n.set(v,S),S.texture;if(S!==void 0)return S.texture;{const A=v.image;return E&&A&&A.height>0||M&&A&&p(A)?(a===null&&(a=new Ud(s)),S=E?a.fromEquirectangular(v):a.fromCubemap(v),S.texture.pmremVersion=v.pmremVersion,n.set(v,S),v.addEventListener("dispose",g),S.texture):null}}}return v}function d(v,x){return x===Am?v.mapping=Cl:x===Rm&&(v.mapping=$u),v}function p(v){let x=0;const E=6;for(let M=0;M<E;M++)v[M]!==void 0&&x++;return x===E}function m(v){const x=v.target;x.removeEventListener("dispose",m);const E=e.get(x);E!==void 0&&(e.delete(x),E.dispose())}function g(v){const x=v.target;x.removeEventListener("dispose",g);const E=n.get(x);E!==void 0&&(n.delete(x),E.dispose())}function _(){e=new WeakMap,n=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:o,dispose:_}}function A3(s){const e={};function n(a){if(e[a]!==void 0)return e[a];const o=s.getExtension(a);return e[a]=o,o}return{has:function(a){return n(a)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(a){const o=n(a);return o===null&&yd("WebGLRenderer: "+a+" extension not supported."),o}}}function R3(s,e,n,a){const o={},u=new WeakMap,c=new FinalizationRegistry(E=>delete o[E]);function d(E){p(E.target)}function p(E){E.index!==null&&e.remove(E.index);for(const S in E.attributes)e.remove(E.attributes[S]);E.removeEventListener("dispose",d),delete o[E.id],c.unregister(E);const M=u.get(E);M&&(e.remove(M),u.delete(E)),a.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0&&delete E._maxInstanceCount,n.memory.geometries--}function m(E,M){return o[M.id]!==void 0||(M.addEventListener("dispose",d),o[M.id]=new WeakRef(M),c.register(M,M.id,M),n.memory.geometries++),M}function g(E){const M=E.attributes;for(const S in M)e.update(M[S],s.ARRAY_BUFFER)}function _(E){const M=E.index,S=E.attributes.position;let b=0;if(S===void 0)return;const A=M!==null?M.array.length:S.array.length/3-1,O=S.count>=65535?SE:xE,w=new O(Math.ceil(A/3)*6,1),I=w.array;if(M!==null){const T=M.array;b=M.version;for(let N=0,z=0;N<A;N+=3){const B=T[N+0],q=T[N+1],Q=T[N+2];I[z++]=B,I[z++]=q,I[z++]=q,I[z++]=Q,I[z++]=Q,I[z++]=B}}else{b=S.version;for(let T=0,N=0;T<A;T+=3){const z=T+0,B=T+1,q=T+2;I[N++]=z,I[N++]=B,I[N++]=B,I[N++]=q,I[N++]=q,I[N++]=z}}w.version=b;const F=u.get(E);F&&e.remove(F),u.set(E,w)}function v(E){const M=u.get(E);if(M){const S=E.index;S!==null&&M.version<S.version&&_(E)}else _(E);return u.get(E)}function x(){for(const E in o){const M=o[E].deref();M!==void 0&&p(M)}}return{get:m,update:g,getWireframeAttribute:v,dispose:x}}function C3(s,e,n){let a;function o(_){a=_}let u,c;function d(_){u=_.type,c=_.bytesPerElement}function p(_,v){s.drawElements(a,v,u,_*c),n.update(v,a,1)}function m(_,v,x){x!==0&&(s.drawElementsInstanced(a,v,u,_*c,x),n.update(v,a,x))}function g(_,v,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,v,0,u,_,0,x);let M=0;for(let S=0;S<x;S++)M+=v[S];n.update(M,a,1)}this.setMode=o,this.setIndex=d,this.render=p,this.renderInstances=m,this.renderMultiDraw=g}function w3(s){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function a(u,c,d){switch(n.calls++,c){case s.TRIANGLES:n.triangles+=d*(u/3);break;case s.LINES:n.lines+=d*(u/2);break;case s.LINE_STRIP:n.lines+=d*(u-1);break;case s.LINE_LOOP:n.lines+=d*u;break;case s.POINTS:n.points+=d*u;break;default:kt("WebGLInfo: Unknown draw mode:",c);break}}function o(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:o,update:a}}function N3(s,e,n){const a=new WeakMap,o=new Un;function u(c,d,p){const m=c.morphTargetInfluences,g=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,_=g!==void 0?g.length:0;let v=a.get(d);if(v===void 0||v.count!==_){let z=function(){T.dispose(),a.delete(d),d.removeEventListener("dispose",z)};v!==void 0&&v.texture.dispose();const x=d.morphAttributes.position!==void 0,E=d.morphAttributes.normal!==void 0,M=d.morphAttributes.color!==void 0,S=d.morphAttributes.position||[],b=d.morphAttributes.normal||[],A=d.morphAttributes.color||[];let O=0;x===!0&&(O=1),E===!0&&(O=2),M===!0&&(O=3);let w=d.attributes.position.count*O,I=1;w>e.maxTextureSize&&(I=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const F=new Float32Array(w*I*4*_),T=new gE(F,w,I,_);T.type=Ha,T.needsUpdate=!0;const N=O*4;for(let B=0;B<_;B++){const q=S[B],Q=b[B],ae=A[B],G=w*I*4*B;for(let $=0;$<q.count;$++){const V=$*N;x===!0&&(o.fromBufferAttribute(q,$),F[G+V+0]=o.x,F[G+V+1]=o.y,F[G+V+2]=o.z,F[G+V+3]=0),E===!0&&(o.fromBufferAttribute(Q,$),F[G+V+4]=o.x,F[G+V+5]=o.y,F[G+V+6]=o.z,F[G+V+7]=0),M===!0&&(o.fromBufferAttribute(ae,$),F[G+V+8]=o.x,F[G+V+9]=o.y,F[G+V+10]=o.z,F[G+V+11]=ae.itemSize===4?o.w:1)}}v={count:_,texture:T,size:new jt(w,I)},a.set(d,v),d.addEventListener("dispose",z)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)p.getUniforms().setValue(s,"morphTexture",c.morphTexture,n);else{let x=0;for(let M=0;M<m.length;M++)x+=m[M];const E=d.morphTargetsRelative?1:1-x;p.getUniforms().setValue(s,"morphTargetBaseInfluence",E),p.getUniforms().setValue(s,"morphTargetInfluences",m)}p.getUniforms().setValue(s,"morphTargetsTexture",v.texture,n),p.getUniforms().setValue(s,"morphTargetsTextureSize",v.size)}return{update:u}}function D3(s,e,n,a,o){let u=new WeakMap;function c(m){const g=o.render.frame,_=m.geometry,v=e.get(m,_);if(u.get(v)!==g&&(e.update(v),u.set(v,g)),m.isInstancedMesh&&(m.hasEventListener("dispose",p)===!1&&m.addEventListener("dispose",p),u.get(m)!==g&&(n.update(m.instanceMatrix,s.ARRAY_BUFFER),m.instanceColor!==null&&n.update(m.instanceColor,s.ARRAY_BUFFER),u.set(m,g))),m.isSkinnedMesh){const x=m.skeleton;u.get(x)!==g&&(x.update(),u.set(x,g))}return v}function d(){u=new WeakMap}function p(m){const g=m.target;g.removeEventListener("dispose",p),a.releaseStatesOfObject(g),n.remove(g.instanceMatrix),g.instanceColor!==null&&n.remove(g.instanceColor)}return{update:c,dispose:d}}const L3={[JM]:"LINEAR_TONE_MAPPING",[$M]:"REINHARD_TONE_MAPPING",[eE]:"CINEON_TONE_MAPPING",[Eg]:"ACES_FILMIC_TONE_MAPPING",[nE]:"AGX_TONE_MAPPING",[iE]:"NEUTRAL_TONE_MAPPING",[tE]:"CUSTOM_TONE_MAPPING"};function U3(s,e,n,a,o,u){const c=new ka(e,n,{type:s,depthBuffer:o,stencilBuffer:u,samples:a?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let d=null,p=null,m=null;const g=new Cr;g.setAttribute("position",new Er([-1,3,0,-1,-1,0,3,-1,0],3)),g.setAttribute("uv",new Er([0,2,0,0,2,0],2));const _=new SC({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),v=new br(g,_),x=new RE(-1,1,1,-1,0,1);let E=null,M=null,S=!1,b,A=null,O=[],w=!1;this.setSize=function(I,F){c.setSize(I,F),d!==null&&d.setSize(I,F),p!==null&&p.setSize(I,F);for(let T=0;T<O.length;T++){const N=O[T];N.setSize&&N.setSize(I,F)}},this.setEffects=function(I){O=I,w=O.length>0&&O[0].isRenderPass===!0;const F=c.width,T=c.height;O.length>0&&d===null&&(d=new ka(F,T,{type:qa,depthBuffer:!1,stencilBuffer:!1}),p=new ka(F,T,{type:qa,depthBuffer:!1,stencilBuffer:!1}));const N=o===!0&&O.some(z=>z.needsDepthTexture===!0);N!==(c.depthTexture!==null)&&(N===!0&&m===null&&(m=new Nl(F,T),u===!0&&(m.format=fs,m.type=wl)),c.dispose(),c.depthTexture=N?m:null,c.resolveDepthBuffer=N,c.storeMultisampledDepthBuffer=N);for(let z=0;z<O.length;z++){const B=O[z];B.setSize&&B.setSize(F,T),N&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(m)}},this.begin=function(I,F){if(S||I.toneMapping===Sr&&O.length===0)return!1;if(A=F,F!==null){const T=F.width,N=F.height;(c.width!==T||c.height!==N)&&this.setSize(T,N)}return w===!1&&I.setRenderTarget(c),b=I.toneMapping,I.toneMapping=Sr,!0},this.hasRenderPass=function(){return w},this.end=function(I,F){I.toneMapping=b,S=!0;let T=c,N=d;for(let z=0;z<O.length;z++){const B=O[z];B.enabled!==!1&&(B.render(I,N,T,F),B.needsSwap!==!1&&(T=N,N=N===d?p:d))}if(E!==I.outputColorSpace||M!==I.toneMapping){E=I.outputColorSpace,M=I.toneMapping,_.defines={},Ft.getTransfer(E)===tn&&(_.defines.SRGB_TRANSFER="");const z=L3[M];z&&(_.defines[z]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=T.texture,I.setRenderTarget(A),I.render(v,x),A=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){c.dispose(),d!==null&&d.dispose(),p!==null&&p.dispose(),g.dispose(),_.dispose()}}const LE=new $n,UE=new Nl(1,1),OE=new EE(1),PE=new gE,IE=new KR,FE=new ME,$y=[],eM=[],tM=new Float32Array(16),nM=new Float32Array(9),iM=new Float32Array(4);function Bl(s,e,n){const a=s[0];if(a<=0||a>0)return s;const o=e*n;let u=$y[o];if(u===void 0&&(u=new Float32Array(o),$y[o]=u),e!==0){a.toArray(u,0);for(let c=1,d=0;c!==e;++c)d+=n,s[c].toArray(u,d)}return u}function Fn(s,e){if(s.length!==e.length)return!1;for(let n=0,a=s.length;n<a;n++)if(s[n]!==e[n])return!1;return!0}function zn(s,e){for(let n=0,a=e.length;n<a;n++)s[n]=e[n]}function Xd(s,e){let n=eM[e];n===void 0&&(n=new Int32Array(e),eM[e]=n);for(let a=0;a!==e;++a)n[a]=s.allocateTextureUnit();return n}function O3(s,e){const n=this.cache;n[0]!==e&&(s.uniform1f(this.addr,e),n[0]=e)}function P3(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Fn(n,e))return;s.uniform2fv(this.addr,e),zn(n,e)}}function I3(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Fn(n,e))return;s.uniform3fv(this.addr,e),zn(n,e)}}function F3(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Fn(n,e))return;s.uniform4fv(this.addr,e),zn(n,e)}}function z3(s,e){const n=this.cache,a=e.elements;if(a===void 0){if(Fn(n,e))return;s.uniformMatrix2fv(this.addr,!1,e),zn(n,e)}else{if(Fn(n,a))return;iM.set(a),s.uniformMatrix2fv(this.addr,!1,iM),zn(n,a)}}function B3(s,e){const n=this.cache,a=e.elements;if(a===void 0){if(Fn(n,e))return;s.uniformMatrix3fv(this.addr,!1,e),zn(n,e)}else{if(Fn(n,a))return;nM.set(a),s.uniformMatrix3fv(this.addr,!1,nM),zn(n,a)}}function H3(s,e){const n=this.cache,a=e.elements;if(a===void 0){if(Fn(n,e))return;s.uniformMatrix4fv(this.addr,!1,e),zn(n,e)}else{if(Fn(n,a))return;tM.set(a),s.uniformMatrix4fv(this.addr,!1,tM),zn(n,a)}}function G3(s,e){const n=this.cache;n[0]!==e&&(s.uniform1i(this.addr,e),n[0]=e)}function V3(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Fn(n,e))return;s.uniform2iv(this.addr,e),zn(n,e)}}function k3(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Fn(n,e))return;s.uniform3iv(this.addr,e),zn(n,e)}}function X3(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Fn(n,e))return;s.uniform4iv(this.addr,e),zn(n,e)}}function q3(s,e){const n=this.cache;n[0]!==e&&(s.uniform1ui(this.addr,e),n[0]=e)}function W3(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Fn(n,e))return;s.uniform2uiv(this.addr,e),zn(n,e)}}function Y3(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Fn(n,e))return;s.uniform3uiv(this.addr,e),zn(n,e)}}function j3(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Fn(n,e))return;s.uniform4uiv(this.addr,e),zn(n,e)}}function qd(s){return s.version===0&&(s.compareFunction=pE,s.needsUpdate=!0),s}function Z3(s,e,n){const a=this.cache,o=n.allocateTextureUnit();a[0]!==o&&(s.uniform1i(this.addr,o),a[0]=o);let u;this.type===s.SAMPLER_2D_SHADOW?u=qd(UE):u=LE,n.setTexture2D(e||u,o)}function K3(s,e,n){const a=this.cache,o=n.allocateTextureUnit();a[0]!==o&&(s.uniform1i(this.addr,o),a[0]=o),n.setTexture3D(e||IE,o)}function Q3(s,e,n){const a=this.cache,o=n.allocateTextureUnit();a[0]!==o&&(s.uniform1i(this.addr,o),a[0]=o);let u;this.type===s.SAMPLER_CUBE_SHADOW?u=qd(OE):u=FE,n.setTextureCube(e||u,o)}function J3(s,e,n){const a=this.cache,o=n.allocateTextureUnit();a[0]!==o&&(s.uniform1i(this.addr,o),a[0]=o),n.setTexture2DArray(e||PE,o)}function $3(s){switch(s){case 5126:return O3;case 35664:return P3;case 35665:return I3;case 35666:return F3;case 35674:return z3;case 35675:return B3;case 35676:return H3;case 5124:case 35670:return G3;case 35667:case 35671:return V3;case 35668:case 35672:return k3;case 35669:case 35673:return X3;case 5125:return q3;case 36294:return W3;case 36295:return Y3;case 36296:return j3;case 35678:case 36198:case 36298:case 36306:case 35682:return Z3;case 35679:case 36299:case 36307:return K3;case 35680:case 36300:case 36308:case 36293:return Q3;case 36289:case 36303:case 36311:case 36292:return J3}}function eN(s,e){s.uniform1fv(this.addr,e)}function tN(s,e){const n=Bl(e,this.size,2);s.uniform2fv(this.addr,n)}function nN(s,e){const n=Bl(e,this.size,3);s.uniform3fv(this.addr,n)}function iN(s,e){const n=Bl(e,this.size,4);s.uniform4fv(this.addr,n)}function aN(s,e){const n=Bl(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,n)}function rN(s,e){const n=Bl(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,n)}function sN(s,e){const n=Bl(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,n)}function oN(s,e){s.uniform1iv(this.addr,e)}function lN(s,e){s.uniform2iv(this.addr,e)}function uN(s,e){s.uniform3iv(this.addr,e)}function cN(s,e){s.uniform4iv(this.addr,e)}function fN(s,e){s.uniform1uiv(this.addr,e)}function dN(s,e){s.uniform2uiv(this.addr,e)}function hN(s,e){s.uniform3uiv(this.addr,e)}function pN(s,e){s.uniform4uiv(this.addr,e)}function mN(s,e,n){const a=this.cache,o=e.length,u=Xd(n,o);Fn(a,u)||(s.uniform1iv(this.addr,u),zn(a,u));let c;this.type===s.SAMPLER_2D_SHADOW?c=qd(UE):c=LE;for(let d=0;d!==o;++d)n.setTexture2D(e[d]||c,u[d])}function gN(s,e,n){const a=this.cache,o=e.length,u=Xd(n,o);Fn(a,u)||(s.uniform1iv(this.addr,u),zn(a,u));for(let c=0;c!==o;++c)n.setTexture3D(e[c]||IE,u[c])}function _N(s,e,n){const a=this.cache,o=e.length,u=Xd(n,o);Fn(a,u)||(s.uniform1iv(this.addr,u),zn(a,u));let c;this.type===s.SAMPLER_CUBE_SHADOW?c=qd(OE):c=FE;for(let d=0;d!==o;++d)n.setTextureCube(e[d]||c,u[d])}function vN(s,e,n){const a=this.cache,o=e.length,u=Xd(n,o);Fn(a,u)||(s.uniform1iv(this.addr,u),zn(a,u));for(let c=0;c!==o;++c)n.setTexture2DArray(e[c]||PE,u[c])}function xN(s){switch(s){case 5126:return eN;case 35664:return tN;case 35665:return nN;case 35666:return iN;case 35674:return aN;case 35675:return rN;case 35676:return sN;case 5124:case 35670:return oN;case 35667:case 35671:return lN;case 35668:case 35672:return uN;case 35669:case 35673:return cN;case 5125:return fN;case 36294:return dN;case 36295:return hN;case 36296:return pN;case 35678:case 36198:case 36298:case 36306:case 35682:return mN;case 35679:case 36299:case 36307:return gN;case 35680:case 36300:case 36308:case 36293:return _N;case 36289:case 36303:case 36311:case 36292:return vN}}class SN{constructor(e,n,a){this.id=e,this.addr=a,this.cache=[],this.type=n.type,this.setValue=$3(n.type)}}class yN{constructor(e,n,a){this.id=e,this.addr=a,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=xN(n.type)}}class MN{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,a){const o=this.seq;for(let u=0,c=o.length;u!==c;++u){const d=o[u];d.setValue(e,n[d.id],a)}}}const $m=/(\w+)(\])?(\[|\.)?/g;function aM(s,e){s.seq.push(e),s.map[e.id]=e}function EN(s,e,n){const a=s.name,o=a.length;for($m.lastIndex=0;;){const u=$m.exec(a),c=$m.lastIndex;let d=u[1];const p=u[2]==="]",m=u[3];if(p&&(d=d|0),m===void 0||m==="["&&c+2===o){aM(n,m===void 0?new SN(d,s,e):new yN(d,s,e));break}else{let _=n.map[d];_===void 0&&(_=new MN(d),aM(n,_)),n=_}}}class Md{constructor(e,n){this.seq=[],this.map={};const a=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let c=0;c<a;++c){const d=e.getActiveUniform(n,c),p=e.getUniformLocation(n,d.name);EN(d,p,this)}const o=[],u=[];for(const c of this.seq)c.type===e.SAMPLER_2D_SHADOW||c.type===e.SAMPLER_CUBE_SHADOW||c.type===e.SAMPLER_2D_ARRAY_SHADOW?o.push(c):u.push(c);o.length>0&&(this.seq=o.concat(u))}setValue(e,n,a,o){const u=this.map[n];u!==void 0&&u.setValue(e,a,o)}setOptional(e,n,a){const o=n[a];o!==void 0&&this.setValue(e,a,o)}static upload(e,n,a,o){for(let u=0,c=n.length;u!==c;++u){const d=n[u],p=a[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,o)}}static seqWithValue(e,n){const a=[];for(let o=0,u=e.length;o!==u;++o){const c=e[o];c.id in n&&a.push(c)}return a}}function rM(s,e,n){const a=s.createShader(e);return s.shaderSource(a,n),s.compileShader(a),a}const bN=37297;let TN=0;function AN(s,e){const n=s.split(`
`),a=[],o=Math.max(e-6,0),u=Math.min(e+6,n.length);for(let c=o;c<u;c++){const d=c+1;a.push(`${d===e?">":" "} ${d}: ${n[c]}`)}return a.join(`
`)}const sM=new St;function RN(s){Ft._getMatrix(sM,Ft.workingColorSpace,s);const e=`mat3( ${sM.elements.map(n=>n.toFixed(4))} )`;switch(Ft.getTransfer(s)){case Nd:return[e,"LinearTransferOETF"];case tn:return[e,"sRGBTransferOETF"];default:return ht("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function oM(s,e,n){const a=s.getShaderParameter(e,s.COMPILE_STATUS),u=(s.getShaderInfoLog(e)||"").trim();if(a&&u==="")return"";const c=/ERROR: 0:(\d+)/.exec(u);if(c){const d=parseInt(c[1]);return n.toUpperCase()+`

`+u+`

`+AN(s.getShaderSource(e),d)}else return u}function CN(s,e){const n=RN(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const wN={[JM]:"Linear",[$M]:"Reinhard",[eE]:"Cineon",[Eg]:"ACESFilmic",[nE]:"AgX",[iE]:"Neutral",[tE]:"Custom"};function NN(s,e){const n=wN[e];return n===void 0?(ht("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const dd=new pe;function DN(){Ft.getLuminanceCoefficients(dd);const s=dd.x.toFixed(4),e=dd.y.toFixed(4),n=dd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function LN(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vu).join(`
`)}function UN(s){const e=[];for(const n in s){const a=s[n];a!==!1&&e.push("#define "+n+" "+a)}return e.join(`
`)}function ON(s,e){const n={},a=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<a;o++){const u=s.getActiveAttrib(e,o),c=u.name;let d=1;u.type===s.FLOAT_MAT2&&(d=2),u.type===s.FLOAT_MAT3&&(d=3),u.type===s.FLOAT_MAT4&&(d=4),n[c]={type:u.type,location:s.getAttribLocation(e,c),locationSize:d}}return n}function Vu(s){return s!==""}function lM(s,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function uM(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const PN=/^[ \t]*#include +<([\w\d./]+)>/gm;function ag(s){return s.replace(PN,IN)}function IN(s,e){const n=At[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ag(n)}const FN=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cM(s){return s.replace(FN,zN)}function zN(s,e,n,a){let o="";for(let u=parseInt(e);u<parseInt(n);u++)o+=a.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return o}function fM(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const BN={[gd]:"SHADOWMAP_TYPE_PCF",[Gu]:"SHADOWMAP_TYPE_VSM"};function HN(s){return BN[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const GN={[$u]:"ENVMAP_MODE_REFRACTION"};function VN(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":GN[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const kN={[QM]:"ENVMAP_BLENDING_MULTIPLY",[TR]:"ENVMAP_BLENDING_MIX",[AR]:"ENVMAP_BLENDING_ADD"};function XN(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":kN[s.combine]||"ENVMAP_BLENDING_NONE"}function qN(s,e,n,a){const o=s.getContext(),u=n.defines;let c=n.vertexShader,d=n.fragmentShader;const p=HN(n),m=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",g=VN(n),_=XN(n),v=LN(n),x=UN(u),E=o.createProgram();let M,S,b=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(M=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x].filter(Vu).join(`
`),M.length>0&&(M+=`
`),S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x].filter(Vu).join(`
`),S.length>0&&(S+=`
`)):(M=[fM(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+g:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vu).join(`
`),S=[fM(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+m:"",n.envMap?"#define "+g:"",n.envMap?"#define "+_:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Sr?"#define TONE_MAPPING":"",n.toneMapping!==Sr?At.tonemapping_pars_fragment:"",n.toneMapping!==Sr?NN("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",At.colorspace_pars_fragment,CN("linearToOutputTexel",n.outputColorSpace),DN(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Vu).join(`
`)),c=ag(c),c=lM(c,n),c=uM(c,n),d=ag(d),d=lM(d,n),d=uM(d,n),c=cM(c),d=cM(d),n.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,M=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,S=["#define varying in",n.glslVersion===My?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===My?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const A=b+M+c,O=b+S+d,w=rM(o,o.VERTEX_SHADER,A),I=rM(o,o.FRAGMENT_SHADER,O);o.attachShader(E,w),o.attachShader(E,I),n.index0AttributeName!==void 0?o.bindAttribLocation(E,0,n.index0AttributeName):n.hasPositionAttribute===!0&&o.bindAttribLocation(E,0,"position"),o.linkProgram(E);function F(B){if(s.debug.checkShaderErrors){const q=o.getProgramInfoLog(E)||"",Q=o.getShaderInfoLog(w)||"",ae=o.getShaderInfoLog(I)||"",G=q.trim(),$=Q.trim(),V=ae.trim();let k=!0,se=!0;if(o.getProgramParameter(E,o.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,E,w,I);else{const ne=oM(o,w,"vertex"),ue=oM(o,I,"fragment");kt("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(E,o.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+G+`
`+ne+`
`+ue)}else G!==""?ht("WebGLProgram: Program Info Log:",G):($===""||V==="")&&(se=!1);se&&(B.diagnostics={runnable:k,programLog:G,vertexShader:{log:$,prefix:M},fragmentShader:{log:V,prefix:S}})}o.deleteShader(w),o.deleteShader(I),T=new Md(o,E),N=ON(o,E)}let T;this.getUniforms=function(){return T===void 0&&F(this),T};let N;this.getAttributes=function(){return N===void 0&&F(this),N};let z=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=o.getProgramParameter(E,bN)),z},this.destroy=function(){a.releaseStatesOfProgram(this),o.deleteProgram(E),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=TN++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=w,this.fragmentShader=I,this}let WN=0;class YN{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,a){const o=this._getShaderCacheForMaterial(e);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(a)===!1&&(o.add(a),a.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const a of n)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let a=n.get(e);return a===void 0&&(a=new Set,n.set(e,a)),a}_getShaderStage(e){const n=this.shaderCache;let a=n.get(e);return a===void 0&&(a=new jN(e),n.set(e,a)),a}}class jN{constructor(e){this.id=WN++,this.code=e,this.usedTimes=0}}function ZN(s){return s===so||s===Rd||s===Cd}function KN(s,e,n,a,o,u){const c=new Lg,d=new YN,p=new Set,m=[],g=new Map,_=a.logarithmicDepthBuffer,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return p.add(T),T===0?"uv":`uv${T}`}function E(T,N,z,B,q,Q){const ae=B.fog,G=q.geometry,$=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?B.environment:null,V=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap,k=e.get(T.envMap||$,V),se=v[T.type];let ne=a.precision;T.precision!==null&&(ne=a.getMaxPrecision(T.precision),ne!==T.precision&&ht("WebGLProgram.getParameters:",T.precision,"not supported, using",ne,"instead."));const ue=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Me=ue!==void 0?ue.length:0;let He=0;G.morphAttributes.position!==void 0&&(He=1),G.morphAttributes.normal!==void 0&&(He=2),G.morphAttributes.color!==void 0&&(He=3);let et,U,J,Ee;if(se){const qe=Fa[se];et=qe.vertexShader,U=qe.fragmentShader}else{et=T.vertexShader,U=T.fragmentShader;const qe=d.getVertexShaderStage(T),Xt=d.getFragmentShaderStage(T);d.update(T,qe,Xt),J=qe.id,Ee=Xt.id}const Ae=s.getRenderTarget(),ye=s.state.buffers.depth.getReversed(),De=q.isInstancedMesh===!0,Ze=q.isBatchedMesh===!0,Re=!!T.map,Ve=!!T.matcap,gt=!!k,mt=gt&&k.isPMREMTexture===!0,Kt=!!T.aoMap,Pt=!!T.lightMap,wt=!!T.bumpMap&&T.wireframe===!1,rt=!!T.normalMap,Ne=!!T.displacementMap,Ye=!!T.emissiveMap,ut=!!T.metalnessMap,Et=!!T.roughnessMap,lt=T.anisotropy>0,j=T.clearcoat>0,st=T.diffuseRoughness>0,bt=T.dispersion>0,Tt=T.retroreflectivity>0,Le=T.iridescence>0,Lt=T.sheen>0,it=T.transmission>0,he=lt&&!!T.anisotropyMap,P=j&&!!T.clearcoatMap,R=j&&!!T.clearcoatNormalMap,Z=j&&!!T.clearcoatRoughnessMap,Se=st&&!!T.diffuseRoughnessMap,ge=Le&&!!T.iridescenceMap,Ce=Le&&!!T.iridescenceThicknessMap,Pe=Lt&&!!T.sheenColorMap,de=Lt&&!!T.sheenRoughnessMap,_e=!!T.specularMap,Oe=!!T.specularColorMap,X=!!T.specularIntensityMap,ve=it&&!!T.transmissionMap,me=it&&!!T.thicknessMap,ze=!!T.gradientMap,Ue=!!T.alphaMap,Be=T.alphaTest>0,nt=!!T.alphaHash,ot=!!T.extensions;let we=Sr;T.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(we=s.toneMapping);const Ke=mt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,_t={shaderID:se,shaderType:T.type,shaderName:T.name,vertexShader:et,fragmentShader:U,defines:T.defines,customVertexShaderID:J,customFragmentShaderID:Ee,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:ne,batching:Ze,batchingColor:Ze&&q._colorsTexture!==null,instancing:De,instancingColor:De&&q.instanceColor!==null,instancingMorph:De&&q.morphTexture!==null,outputColorSpace:Ae===null?s.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:Ft.workingColorSpace,alphaToCoverage:!!T.alphaToCoverage,map:Re,matcap:Ve,envMap:gt,envMapMode:gt&&k.mapping,envMapPMREM:mt,envMapMaxLod:mt?Ke.length-1:null,envMapSize:mt?Ke[0].width:null,aoMap:Kt,lightMap:Pt,bumpMap:wt,normalMap:rt,displacementMap:Ne,emissiveMap:Ye,normalMapObjectSpace:rt&&T.normalMapType===wR,normalMapTangentSpace:rt&&T.normalMapType===yy,packedNormalMap:rt&&T.normalMapType===yy&&ZN(T.normalMap.format),metalnessMap:ut,roughnessMap:Et,anisotropy:lt,anisotropyMap:he,clearcoat:j,clearcoatMap:P,clearcoatNormalMap:R,clearcoatRoughnessMap:Z,diffuseRoughness:st,diffuseRoughnessMap:Se,dispersion:bt,retroreflection:Tt,iridescence:Le,iridescenceMap:ge,iridescenceThicknessMap:Ce,sheen:Lt,sheenColorMap:Pe,sheenRoughnessMap:de,specularMap:_e,specularColorMap:Oe,specularIntensityMap:X,transmission:it,transmissionMap:ve,thicknessMap:me,gradientMap:ze,opaque:T.transparent===!1&&T.blending===Yu&&T.alphaToCoverage===!1,alphaMap:Ue,alphaTest:Be,alphaHash:nt,combine:T.combine,mapUv:Re&&x(T.map.channel),aoMapUv:Kt&&x(T.aoMap.channel),lightMapUv:Pt&&x(T.lightMap.channel),bumpMapUv:wt&&x(T.bumpMap.channel),normalMapUv:rt&&x(T.normalMap.channel),displacementMapUv:Ne&&x(T.displacementMap.channel),emissiveMapUv:Ye&&x(T.emissiveMap.channel),metalnessMapUv:ut&&x(T.metalnessMap.channel),roughnessMapUv:Et&&x(T.roughnessMap.channel),anisotropyMapUv:he&&x(T.anisotropyMap.channel),clearcoatMapUv:P&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:R&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&x(T.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&x(T.diffuseRoughnessMap.channel),iridescenceMapUv:ge&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:de&&x(T.sheenRoughnessMap.channel),specularMapUv:_e&&x(T.specularMap.channel),specularColorMapUv:Oe&&x(T.specularColorMap.channel),specularIntensityMapUv:X&&x(T.specularIntensityMap.channel),transmissionMapUv:ve&&x(T.transmissionMap.channel),thicknessMapUv:me&&x(T.thicknessMap.channel),alphaMapUv:Ue&&x(T.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(rt||lt),vertexNormals:!!G.attributes.normal,vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!G.attributes.uv&&(Re||Ue),fog:!!ae,useFog:T.fog===!0,fogExp2:!!ae&&ae.isFogExp2,flatShading:T.wireframe===!1&&(T.flatShading===!0||G.attributes.normal===void 0&&rt===!1&&(T.isMeshLambertMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isMeshPhysicalMaterial)),sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:ye,skinning:q.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:He,numSunLights:N.sun.length,numDirLights:N.directional.length,numPointLights:N.point.length,numSpotLights:N.spot.length,numSpotLightMaps:N.spotLightMap.length,numRectAreaLights:N.rectArea.length,numHemiLights:N.hemi.length,numSunLightShadows:N.sunShadowMap.length,numDirLightShadows:N.directionalShadowMap.length,numPointLightShadows:N.pointShadowMap.length,numSpotLightShadows:N.spotShadowMap.length,numSpotLightShadowsWithMaps:N.numSpotLightShadowsWithMaps,numLightProbes:N.numLightProbes,numLightProbeGrids:Q.filter(qe=>qe.texture!==null).length,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:T.dithering,shadowMapEnabled:s.shadowMap.enabled&&z.length>0,shadowMapType:s.shadowMap.type,toneMapping:we,decodeVideoTexture:Re&&T.map.isVideoTexture===!0&&Ft.getTransfer(T.map.colorSpace)===tn,decodeVideoTextureEmissive:Ye&&T.emissiveMap.isVideoTexture===!0&&Ft.getTransfer(T.emissiveMap.colorSpace)===tn,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===gr,flipSided:T.side===Si,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:ot&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&T.extensions.multiDraw===!0||Ze)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return _t.vertexUv1s=p.has(1),_t.vertexUv2s=p.has(2),_t.vertexUv3s=p.has(3),p.clear(),_t}function M(T){const N=[];if(T.shaderID?N.push(T.shaderID):(N.push(T.customVertexShaderID),N.push(T.customFragmentShaderID)),T.defines!==void 0)for(const z in T.defines)N.push(z),N.push(T.defines[z]);return T.isRawShaderMaterial===!1&&(S(N,T),b(N,T),N.push(s.outputColorSpace)),N.push(T.customProgramCacheKey),N.join()}function S(T,N){T.push(N.precision),T.push(N.outputColorSpace),T.push(N.envMapMode),T.push(N.envMapPMREM),T.push(N.envMapMaxLod),T.push(N.envMapSize),T.push(N.mapUv),T.push(N.alphaMapUv),T.push(N.lightMapUv),T.push(N.aoMapUv),T.push(N.bumpMapUv),T.push(N.normalMapUv),T.push(N.displacementMapUv),T.push(N.emissiveMapUv),T.push(N.metalnessMapUv),T.push(N.roughnessMapUv),T.push(N.anisotropyMapUv),T.push(N.clearcoatMapUv),T.push(N.clearcoatNormalMapUv),T.push(N.clearcoatRoughnessMapUv),T.push(N.diffuseRoughnessMapUv),T.push(N.iridescenceMapUv),T.push(N.iridescenceThicknessMapUv),T.push(N.sheenColorMapUv),T.push(N.sheenRoughnessMapUv),T.push(N.specularMapUv),T.push(N.specularColorMapUv),T.push(N.specularIntensityMapUv),T.push(N.transmissionMapUv),T.push(N.thicknessMapUv),T.push(N.combine),T.push(N.fogExp2),T.push(N.sizeAttenuation),T.push(N.morphTargetsCount),T.push(N.numSunLights),T.push(N.numDirLights),T.push(N.numPointLights),T.push(N.numSpotLights),T.push(N.numSpotLightMaps),T.push(N.numHemiLights),T.push(N.numRectAreaLights),T.push(N.numSunLightShadows),T.push(N.numDirLightShadows),T.push(N.numPointLightShadows),T.push(N.numSpotLightShadows),T.push(N.numSpotLightShadowsWithMaps),T.push(N.numLightProbes),T.push(N.numLightProbeGrids),T.push(N.shadowMapType),T.push(N.toneMapping),T.push(N.numClippingPlanes),T.push(N.numClipIntersection),T.push(N.depthPacking)}function b(T,N){c.disableAll(),N.instancing&&c.enable(0),N.instancingColor&&c.enable(1),N.instancingMorph&&c.enable(2),N.matcap&&c.enable(3),N.envMap&&c.enable(4),N.normalMapObjectSpace&&c.enable(5),N.normalMapTangentSpace&&c.enable(6),N.clearcoat&&c.enable(7),N.iridescence&&c.enable(8),N.alphaTest&&c.enable(9),N.vertexColors&&c.enable(10),N.vertexAlphas&&c.enable(11),N.vertexUv1s&&c.enable(12),N.vertexUv2s&&c.enable(13),N.vertexUv3s&&c.enable(14),N.vertexTangents&&c.enable(15),N.anisotropy&&c.enable(16),N.alphaHash&&c.enable(17),N.batching&&c.enable(18),N.dispersion&&c.enable(19),N.retroreflection&&c.enable(24),N.diffuseRoughness&&c.enable(25),N.batchingColor&&c.enable(20),N.gradientMap&&c.enable(21),N.packedNormalMap&&c.enable(22),N.vertexNormals&&c.enable(23),T.push(c.mask),c.disableAll(),N.fog&&c.enable(0),N.useFog&&c.enable(1),N.flatShading&&c.enable(2),N.logarithmicDepthBuffer&&c.enable(3),N.reversedDepthBuffer&&c.enable(4),N.skinning&&c.enable(5),N.morphTargets&&c.enable(6),N.morphNormals&&c.enable(7),N.morphColors&&c.enable(8),N.premultipliedAlpha&&c.enable(9),N.shadowMapEnabled&&c.enable(10),N.doubleSided&&c.enable(11),N.flipSided&&c.enable(12),N.useDepthPacking&&c.enable(13),N.dithering&&c.enable(14),N.transmission&&c.enable(15),N.sheen&&c.enable(16),N.opaque&&c.enable(17),N.pointsUvs&&c.enable(18),N.decodeVideoTexture&&c.enable(19),N.decodeVideoTextureEmissive&&c.enable(20),N.alphaToCoverage&&c.enable(21),N.numLightProbeGrids>0&&c.enable(22),N.hasPositionAttribute&&c.enable(23),T.push(c.mask)}function A(T){const N=v[T.type];let z;if(N){const B=Fa[N];z=_C.clone(B.uniforms)}else z=T.uniforms;return z}function O(T,N){let z=g.get(N);return z!==void 0?++z.usedTimes:(z=new qN(s,N,T,o),m.push(z),g.set(N,z)),z}function w(T){if(--T.usedTimes===0){const N=m.indexOf(T);m[N]=m[m.length-1],m.pop(),g.delete(T.cacheKey),T.destroy()}}function I(T){d.remove(T)}function F(){d.dispose()}return{getParameters:E,getProgramCacheKey:M,getUniforms:A,acquireProgram:O,releaseProgram:w,releaseShaderCache:I,programs:m,dispose:F}}function QN(){let s=new WeakMap;function e(c){return s.has(c)}function n(c){let d=s.get(c);return d===void 0&&(d={},s.set(c,d)),d}function a(c){s.delete(c)}function o(c,d,p){s.get(c)[d]=p}function u(){s=new WeakMap}return{has:e,get:n,remove:a,update:o,dispose:u}}function JN(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function dM(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function hM(){const s=[];let e=0;const n=[],a=[],o=[];function u(){e=0,n.length=0,a.length=0,o.length=0}function c(v){let x=0;return v.isInstancedMesh&&(x+=2),v.isSkinnedMesh&&(x+=1),x}function d(v,x,E,M,S,b){let A=s[e];return A===void 0?(A={id:v.id,object:v,geometry:x,material:E,materialVariant:c(v),groupOrder:M,renderOrder:v.renderOrder,z:S,group:b},s[e]=A):(A.id=v.id,A.object=v,A.geometry=x,A.material=E,A.materialVariant=c(v),A.groupOrder=M,A.renderOrder=v.renderOrder,A.z=S,A.group=b),e++,A}function p(v,x,E,M,S,b,A){A.reversedDepth===!0&&(S=-S);const O=d(v,x,E,M,S,b);E.transmission>0?a.push(O):E.transparent===!0?o.push(O):n.push(O)}function m(v,x,E,M,S,b){const A=d(v,x,E,M,S,b);E.transmission>0?a.unshift(A):E.transparent===!0?o.unshift(A):n.unshift(A)}function g(v,x){n.length>1&&n.sort(v||JN),a.length>1&&a.sort(x||dM),o.length>1&&o.sort(x||dM)}function _(){for(let v=e,x=s.length;v<x;v++){const E=s[v];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:n,transmissive:a,transparent:o,init:u,push:p,unshift:m,finish:_,sort:g}}function $N(){let s=new WeakMap;function e(a,o){const u=s.get(a);let c;return u===void 0?(c=new hM,s.set(a,[c])):o>=u.length?(c=new hM,u.push(c)):c=u[o],c}function n(){s=new WeakMap}return{get:e,dispose:n}}function eD(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new pe,color:new Bt};break;case"SpotLight":n={position:new pe,direction:new pe,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new pe,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new pe,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":n={color:new Bt,position:new pe,halfWidth:new pe,halfHeight:new pe};break}return s[e.id]=n,n}}}function tD(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=n,n}}}let nD=0;function iD(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function aD(s){const e=new eD,n=tD(),a={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)a.probe.push(new pe);const o=new pe,u=new Sn,c=new Sn;function d(m){let g=0,_=0,v=0;for(let Q=0;Q<9;Q++)a.probe[Q].set(0,0,0);let x=0,E=0,M=0,S=0,b=0,A=0,O=0,w=0,I=0,F=0,T=0,N=0,z=0,B=0;m.sort(iD);for(let Q=0,ae=m.length;Q<ae;Q++){const G=m[Q],$=G.color,V=G.intensity,k=G.distance;let se=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===so?se=G.shadow.map.texture:se=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)g+=$.r*V,_+=$.g*V,v+=$.b*V;else if(G.isLightProbe){for(let ne=0;ne<9;ne++)a.probe[ne].addScaledVector(G.sh.coefficients[ne],V);B++}else if(G.isSunLight){const ne=e.get(G);if(ne.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const ue=G.shadow,Me=n.get(G);Me.shadowIntensity=ue.intensity,Me.shadowBias=ue.bias,Me.shadowNormalBias=ue.normalBias,Me.shadowRadius=ue.radius,Me.shadowMapSize.copy(ue.mapSize).multiply(ue.getFrameExtents()),a.sunShadow[E]=Me,a.sunShadowMap[E]=se;const He=ue.getViewportCount();for(let et=0;et<He;et++)a.sunShadowMatrix[M+et]=ue.getMatrix(et),a.sunShadowCascade[M+et]=ue._cascadeData[et];M+=He,E++}a.sun[x]=ne,x++}else if(G.isDirectionalLight){const ne=e.get(G);if(ne.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const ue=G.shadow,Me=n.get(G);Me.shadowIntensity=ue.intensity,Me.shadowBias=ue.bias,Me.shadowNormalBias=ue.normalBias,Me.shadowRadius=ue.radius,Me.shadowMapSize=ue.mapSize,a.directionalShadow[S]=Me,a.directionalShadowMap[S]=se,a.directionalShadowMatrix[S]=G.shadow.matrix,I++}a.directional[S]=ne,S++}else if(G.isSpotLight){const ne=e.get(G);ne.position.setFromMatrixPosition(G.matrixWorld),ne.color.copy($).multiplyScalar(V),ne.distance=k,ne.coneCos=Math.cos(G.angle),ne.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),ne.decay=G.decay,a.spot[A]=ne;const ue=G.shadow;if(G.map&&(a.spotLightMap[N]=G.map,N++,ue.updateMatrices(G),G.castShadow&&z++),a.spotLightMatrix[A]=ue.matrix,G.castShadow){const Me=n.get(G);Me.shadowIntensity=ue.intensity,Me.shadowBias=ue.bias,Me.shadowNormalBias=ue.normalBias,Me.shadowRadius=ue.radius,Me.shadowMapSize=ue.mapSize,a.spotShadow[A]=Me,a.spotShadowMap[A]=se,T++}A++}else if(G.isRectAreaLight){const ne=e.get(G);ne.color.copy($).multiplyScalar(V),ne.halfWidth.set(G.width*.5,0,0),ne.halfHeight.set(0,G.height*.5,0),a.rectArea[O]=ne,O++}else if(G.isPointLight){const ne=e.get(G);if(ne.color.copy(G.color).multiplyScalar(G.intensity),ne.distance=G.distance,ne.decay=G.decay,G.castShadow){const ue=G.shadow,Me=n.get(G);Me.shadowIntensity=ue.intensity,Me.shadowBias=ue.bias,Me.shadowNormalBias=ue.normalBias,Me.shadowRadius=ue.radius,Me.shadowMapSize=ue.mapSize,Me.shadowCameraNear=ue.camera.near,Me.shadowCameraFar=ue.camera.far,a.pointShadow[b]=Me,a.pointShadowMap[b]=se,a.pointShadowMatrix[b]=G.shadow.matrix,F++}a.point[b]=ne,b++}else if(G.isHemisphereLight){const ne=e.get(G);ne.skyColor.copy(G.color).multiplyScalar(V),ne.groundColor.copy(G.groundColor).multiplyScalar(V),a.hemi[w]=ne,w++}}O>0&&(s.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=We.LTC_FLOAT_1,a.rectAreaLTC2=We.LTC_FLOAT_2):(a.rectAreaLTC1=We.LTC_HALF_1,a.rectAreaLTC2=We.LTC_HALF_2)),a.ambient[0]=g,a.ambient[1]=_,a.ambient[2]=v;const q=a.hash;(q.sunLength!==x||q.directionalLength!==S||q.pointLength!==b||q.spotLength!==A||q.rectAreaLength!==O||q.hemiLength!==w||q.numSunShadows!==E||q.numDirectionalShadows!==I||q.numPointShadows!==F||q.numSpotShadows!==T||q.numSpotMaps!==N||q.numLightProbes!==B)&&(a.sun.length=x,a.directional.length=S,a.spot.length=A,a.rectArea.length=O,a.point.length=b,a.hemi.length=w,a.sunShadow.length=E,a.sunShadowMap.length=E,a.sunShadowMatrix.length=M,a.sunShadowCascade.length=M,a.directionalShadow.length=I,a.directionalShadowMap.length=I,a.directionalShadowMatrix.length=I,a.pointShadow.length=F,a.pointShadowMap.length=F,a.pointShadowMatrix.length=F,a.spotShadow.length=T,a.spotShadowMap.length=T,a.spotLightMatrix.length=T+N-z,a.spotLightMap.length=N,a.numSpotLightShadowsWithMaps=z,a.numLightProbes=B,q.sunLength=x,q.directionalLength=S,q.pointLength=b,q.spotLength=A,q.rectAreaLength=O,q.hemiLength=w,q.numSunShadows=E,q.numDirectionalShadows=I,q.numPointShadows=F,q.numSpotShadows=T,q.numSpotMaps=N,q.numLightProbes=B,a.version=nD++)}function p(m,g){let _=0,v=0,x=0,E=0,M=0,S=0;const b=g.matrixWorldInverse;for(let A=0,O=m.length;A<O;A++){const w=m[A];if(w.isSunLight){const I=a.sun[_];I.direction.setFromMatrixPosition(w.matrixWorld),I.direction.transformDirection(b),_++}else if(w.isDirectionalLight){const I=a.directional[v];I.direction.setFromMatrixPosition(w.matrixWorld),o.setFromMatrixPosition(w.target.matrixWorld),I.direction.sub(o),I.direction.transformDirection(b),v++}else if(w.isSpotLight){const I=a.spot[E];I.position.setFromMatrixPosition(w.matrixWorld),I.position.applyMatrix4(b),I.direction.setFromMatrixPosition(w.matrixWorld),o.setFromMatrixPosition(w.target.matrixWorld),I.direction.sub(o),I.direction.transformDirection(b),E++}else if(w.isRectAreaLight){const I=a.rectArea[M];I.position.setFromMatrixPosition(w.matrixWorld),I.position.applyMatrix4(b),c.identity(),u.copy(w.matrixWorld),u.premultiply(b),c.extractRotation(u),I.halfWidth.set(w.width*.5,0,0),I.halfHeight.set(0,w.height*.5,0),I.halfWidth.applyMatrix4(c),I.halfHeight.applyMatrix4(c),M++}else if(w.isPointLight){const I=a.point[x];I.position.setFromMatrixPosition(w.matrixWorld),I.position.applyMatrix4(b),x++}else if(w.isHemisphereLight){const I=a.hemi[S];I.direction.setFromMatrixPosition(w.matrixWorld),I.direction.transformDirection(b),S++}}}return{setup:d,setupView:p,state:a}}function pM(s){const e=new aD(s),n=[],a=[],o=[];function u(_){g.camera=_,n.length=0,a.length=0,o.length=0}function c(_){_.isLightProbeGrid?o.push(_):n.push(_)}function d(_){a.push(_)}function p(){e.setup(n),o.sort((_,v)=>_.priority-v.priority||_.id-v.id)}function m(_){e.setupView(n,_)}const g={lightsArray:n,shadowsArray:a,lightProbeGridArray:o,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:u,state:g,setupLights:p,setupLightsView:m,pushLight:c,pushShadow:d}}function rD(s){let e=new WeakMap;function n(o,u=0){const c=e.get(o);let d;return c===void 0?(d=new pM(s),e.set(o,[d])):u>=c.length?(d=new pM(s),c.push(d)):d=c[u],d}function a(){e=new WeakMap}return{get:n,dispose:a}}const sD=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oD=`uniform sampler2D shadow_pass;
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
}`,lD=[new pe(1,0,0),new pe(-1,0,0),new pe(0,1,0),new pe(0,-1,0),new pe(0,0,1),new pe(0,0,-1)],uD=[new pe(0,-1,0),new pe(0,-1,0),new pe(0,0,1),new pe(0,0,-1),new pe(0,-1,0),new pe(0,-1,0)],mM=new Sn,Bu=new pe,e0=new pe;function cD(s,e,n){let a=new Ld;const o=new jt,u=new jt,c=new Un,d=new yC,p=new MC,m={},g=n.maxTextureSize,_={[ro]:Si,[Si]:ro,[gr]:gr},v=new Tr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:sD,fragmentShader:oD}),x=v.clone();x.defines.HORIZONTAL_PASS=1;const E=new Cr;E.setAttribute("position",new Mr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new br(E,v),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gd;let b=this.type;this.render=function(F,T,N){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||F.length===0)return;this.type===sR&&(ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=gd);const z=s.getRenderTarget(),B=s.getActiveCubeFace(),q=s.getActiveMipmapLevel(),Q=s.state;Q.setBlending(yl),Q.buffers.depth.getReversed()===!0?Q.buffers.color.setClear(0,0,0,0):Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);const ae=b!==this.type;ae&&T.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach($=>$.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,$=F.length;G<$;G++){const V=F[G],k=V.shadow;if(k===void 0){ht("WebGLShadowMap:",V,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;o.copy(k.mapSize);const se=k.getFrameExtents();o.multiply(se),u.copy(k.mapSize),(o.x>g||o.y>g)&&(o.x>g&&(u.x=Math.floor(g/se.x),o.x=u.x*se.x,k.mapSize.x=u.x),o.y>g&&(u.y=Math.floor(g/se.y),o.y=u.y*se.y,k.mapSize.y=u.y));const ne=s.state.buffers.depth.getReversed();if(k.camera._reversedDepth=ne,k.map===null||ae===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Gu){if(V.isPointLight){ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new ka(o.x,o.y,{format:so,type:qa,minFilter:xi,magFilter:xi,generateMipmaps:!1}),k.map.texture.name=V.name+".shadowMap",k.map.depthTexture=new Nl(o.x,o.y,Ha),k.map.depthTexture.name=V.name+".shadowMapDepth",k.map.depthTexture.format=vs,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Jn,k.map.depthTexture.magFilter=Jn}else V.isPointLight?(k.map=new Fg(o.x),k.map.depthTexture=new EE(o.x,Xa)):(k.map=new ka(o.x,o.y),k.map.depthTexture=new Nl(o.x,o.y,Xa)),k.map.depthTexture.name=V.name+".shadowMap",k.map.depthTexture.format=vs,this.type===gd?(k.map.depthTexture.compareFunction=ne?hE:dE,k.map.depthTexture.minFilter=xi,k.map.depthTexture.magFilter=xi):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Jn,k.map.depthTexture.magFilter=Jn);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==o.x||k.map.height!==o.y)&&k.map.setSize(o.x,o.y);const ue=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();V.isPointLight!==!0&&k.updateMatrices(V,N);const Me=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:N.layers;for(let He=0;He<ue;He++){const et=k.getCamera(He);if(V.isPointLight){const U=k.camera,J=k.matrix,Ee=V.distance||U.far;Ee!==U.far&&(U.far=Ee,U.updateProjectionMatrix()),Bu.setFromMatrixPosition(V.matrixWorld),U.position.copy(Bu),e0.copy(U.position),e0.add(lD[He]),U.up.copy(uD[He]),U.lookAt(e0),U.updateMatrixWorld(),J.makeTranslation(-Bu.x,-Bu.y,-Bu.z),mM.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),k._frustum.setFromProjectionMatrix(mM,U.coordinateSystem,U.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)s.setRenderTarget(k.map,He),s.clear();else{He===0&&(s.setRenderTarget(k.map),s.clear());const U=k.getViewport(He);c.set(u.x*U.x,u.y*U.y,u.x*U.z,u.y*U.w),Q.viewport(c)}a=k.getFrustum(He),w(T,N,et,V,Me,this.type)}k.isPointLightShadow!==!0&&this.type===Gu&&A(k,N),k.needsUpdate=!1}b=this.type,S.needsUpdate=!1,s.setRenderTarget(z,B,q)};function A(F,T){const N=e.update(M);v.defines.VSM_SAMPLES!==F.blurSamples&&(v.defines.VSM_SAMPLES=F.blurSamples,x.defines.VSM_SAMPLES=F.blurSamples,v.needsUpdate=!0,x.needsUpdate=!0),F.mapPass===null?F.mapPass=new ka(o.x,o.y,{format:so,type:qa}):(F.mapPass.width!==F.map.width||F.mapPass.height!==F.map.height)&&F.mapPass.setSize(F.map.width,F.map.height),v.uniforms.shadow_pass.value=F.map.depthTexture,v.uniforms.resolution.value.set(F.map.width,F.map.height),v.uniforms.radius.value=F.radius,s.setRenderTarget(F.mapPass),s.clear(),s.renderBufferDirect(T,null,N,v,M,null),x.uniforms.shadow_pass.value=F.mapPass.texture,x.uniforms.resolution.value.set(F.map.width,F.map.height),x.uniforms.radius.value=F.radius,s.setRenderTarget(F.map),s.clear(),s.renderBufferDirect(T,null,N,x,M,null)}function O(F,T,N,z){let B=null;const q=N.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(q!==void 0)B=q;else if(B=N.isPointLight===!0?p:d,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const Q=B.uuid,ae=T.uuid;let G=m[Q];G===void 0&&(G={},m[Q]=G);let $=G[ae];$===void 0&&($=B.clone(),G[ae]=$,T.addEventListener("dispose",I)),B=$}if(B.visible=T.visible,B.wireframe=T.wireframe,z===Gu?B.side=T.shadowSide!==null?T.shadowSide:T.side:B.side=T.shadowSide!==null?T.shadowSide:_[T.side],B.alphaMap=T.alphaMap,B.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,B.map=T.map,B.clipShadows=T.clipShadows,B.clippingPlanes=T.clippingPlanes,B.clipIntersection=T.clipIntersection,B.displacementMap=T.displacementMap,B.displacementScale=T.displacementScale,B.displacementBias=T.displacementBias,B.wireframeLinewidth=T.wireframeLinewidth,B.linewidth=T.linewidth,N.isPointLight===!0&&B.isMeshDistanceMaterial===!0){const Q=s.properties.get(B);Q.light=N}return B}function w(F,T,N,z,B,q){if(F.visible===!1)return;if(F.layers.test(B)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&q===Gu)&&(!F.frustumCulled||F.intersectsFrustum(a))){F.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,F.matrixWorld);const G=e.update(F),$=F.material;if(Array.isArray($)){const V=G.groups;for(let k=0,se=V.length;k<se;k++){const ne=V[k],ue=$[ne.materialIndex];if(ue&&ue.visible){const Me=O(F,ue,z,q);F.onBeforeShadow(s,F,T,N,G,Me,ne),s.renderBufferDirect(N,null,G,Me,F,ne),F.onAfterShadow(s,F,T,N,G,Me,ne)}}}else if($.visible){const V=O(F,$,z,q);F.onBeforeShadow(s,F,T,N,G,V,null),s.renderBufferDirect(N,null,G,V,F,null),F.onAfterShadow(s,F,T,N,G,V,null)}}const ae=F.children;for(let G=0,$=ae.length;G<$;G++)w(ae[G],T,N,z,B,q)}function I(F){F.target.removeEventListener("dispose",I);for(const N in m){const z=m[N],B=F.target.uuid;B in z&&(z[B].dispose(),delete z[B])}}}function fD(s,e){function n(){let X=!1;const ve=new Un;let me=null;const ze=new Un(0,0,0,0);return{setMask:function(Ue){me!==Ue&&!X&&(s.colorMask(Ue,Ue,Ue,Ue),me=Ue)},setLocked:function(Ue){X=Ue},setClear:function(Ue,Be,nt,ot,we){we===!0&&(Ue*=ot,Be*=ot,nt*=ot),ve.set(Ue,Be,nt,ot),ze.equals(ve)===!1&&(s.clearColor(Ue,Be,nt,ot),ze.copy(ve))},reset:function(){X=!1,me=null,ze.set(-1,0,0,0)}}}function a(){let X=!1,ve=!1,me=null,ze=null,Ue=null;return{setReversed:function(Be){if(ve!==Be){const nt=e.get("EXT_clip_control");Be?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT),ve=Be;const ot=Ue;Ue=null,this.setClear(ot)}},getReversed:function(){return ve},setTest:function(Be){Be?ye(s.DEPTH_TEST):De(s.DEPTH_TEST)},setMask:function(Be){me!==Be&&!X&&(s.depthMask(Be),me=Be)},setFunc:function(Be){if(ve&&(Be=HR[Be]),ze!==Be){switch(Be){case m0:s.depthFunc(s.NEVER);break;case g0:s.depthFunc(s.ALWAYS);break;case _0:s.depthFunc(s.LESS);break;case Ju:s.depthFunc(s.LEQUAL);break;case v0:s.depthFunc(s.EQUAL);break;case x0:s.depthFunc(s.GEQUAL);break;case S0:s.depthFunc(s.GREATER);break;case y0:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ze=Be}},setLocked:function(Be){X=Be},setClear:function(Be){Ue!==Be&&(Ue=Be,ve&&(Be=1-Be),s.clearDepth(Be))},reset:function(){X=!1,me=null,ze=null,Ue=null,ve=!1}}}function o(){let X=!1,ve=null,me=null,ze=null,Ue=null,Be=null,nt=null,ot=null,we=null;return{setTest:function(Ke){X||(Ke?ye(s.STENCIL_TEST):De(s.STENCIL_TEST))},setMask:function(Ke){ve!==Ke&&!X&&(s.stencilMask(Ke),ve=Ke)},setFunc:function(Ke,_t,qe){(me!==Ke||ze!==_t||Ue!==qe)&&(s.stencilFunc(Ke,_t,qe),me=Ke,ze=_t,Ue=qe)},setOp:function(Ke,_t,qe){(Be!==Ke||nt!==_t||ot!==qe)&&(s.stencilOp(Ke,_t,qe),Be=Ke,nt=_t,ot=qe)},setLocked:function(Ke){X=Ke},setClear:function(Ke){we!==Ke&&(s.clearStencil(Ke),we=Ke)},reset:function(){X=!1,ve=null,me=null,ze=null,Ue=null,Be=null,nt=null,ot=null,we=null}}}const u=new n,c=new a,d=new o;let p={};const m=new WeakMap;let g={},_={},v={},x=new WeakMap,E=[],M=null,S=!1,b=null,A=null,O=null,w=null,I=null,F=null,T=null,N=new Bt(0,0,0),z=0,B=!1,q=null,Q=null,ae=null,G=null,$=null;const V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,se=0;const ne=s.getParameter(s.VERSION);ne.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(ne)[1]),k=se>=1):ne.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),k=se>=2);let ue=null,Me={};const He=s.getParameter(s.SCISSOR_BOX),et=s.getParameter(s.VIEWPORT),U=new Un().fromArray(He),J=new Un().fromArray(et);function Ee(X,ve,me,ze){const Ue=new Uint8Array(4),Be=s.createTexture();s.bindTexture(X,Be),s.texParameteri(X,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(X,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let nt=0;nt<me;nt++)X===s.TEXTURE_3D||X===s.TEXTURE_2D_ARRAY?s.texImage3D(ve,0,s.RGBA,1,1,ze,0,s.RGBA,s.UNSIGNED_BYTE,Ue):s.texImage2D(ve+nt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ue);return Be}const Ae={};Ae[s.TEXTURE_2D]=Ee(s.TEXTURE_2D,s.TEXTURE_2D,1),Ae[s.TEXTURE_CUBE_MAP]=Ee(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[s.TEXTURE_2D_ARRAY]=Ee(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ae[s.TEXTURE_3D]=Ee(s.TEXTURE_3D,s.TEXTURE_3D,1,1),u.setClear(0,0,0,1),c.setClear(1),d.setClear(0),ye(s.DEPTH_TEST),c.setFunc(Ju),wt(!1),rt(vy),ye(s.CULL_FACE),Kt(yl);function ye(X){g[X]!==!0&&(s.enable(X),g[X]=!0)}function De(X){g[X]!==!1&&(s.disable(X),g[X]=!1)}function Ze(X,ve){return v[X]!==ve?(s.bindFramebuffer(X,ve),v[X]=ve,X===s.DRAW_FRAMEBUFFER&&(v[s.FRAMEBUFFER]=ve),X===s.FRAMEBUFFER&&(v[s.DRAW_FRAMEBUFFER]=ve),!0):!1}function Re(X,ve){let me=E,ze=!1;if(X){me=x.get(ve),me===void 0&&(me=[],x.set(ve,me));const Ue=X.textures;if(me.length!==Ue.length||me[0]!==s.COLOR_ATTACHMENT0){for(let Be=0,nt=Ue.length;Be<nt;Be++)me[Be]=s.COLOR_ATTACHMENT0+Be;me.length=Ue.length,ze=!0}}else me[0]!==s.BACK&&(me[0]=s.BACK,ze=!0);ze&&s.drawBuffers(me)}function Ve(X){return M!==X?(s.useProgram(X),M=X,!0):!1}const gt={[gl]:s.FUNC_ADD,[lR]:s.FUNC_SUBTRACT,[uR]:s.FUNC_REVERSE_SUBTRACT};gt[cR]=s.MIN,gt[fR]=s.MAX;const mt={[dR]:s.ZERO,[hR]:s.ONE,[pR]:s.SRC_COLOR,[ZM]:s.SRC_ALPHA,[SR]:s.SRC_ALPHA_SATURATE,[vR]:s.DST_COLOR,[gR]:s.DST_ALPHA,[mR]:s.ONE_MINUS_SRC_COLOR,[KM]:s.ONE_MINUS_SRC_ALPHA,[xR]:s.ONE_MINUS_DST_COLOR,[_R]:s.ONE_MINUS_DST_ALPHA,[yR]:s.CONSTANT_COLOR,[MR]:s.ONE_MINUS_CONSTANT_COLOR,[ER]:s.CONSTANT_ALPHA,[bR]:s.ONE_MINUS_CONSTANT_ALPHA};function Kt(X,ve,me,ze,Ue,Be,nt,ot,we,Ke){if(X===yl){S===!0&&(De(s.BLEND),S=!1);return}if(S===!1&&(ye(s.BLEND),S=!0),X!==oR){if(X!==b||Ke!==B){if((A!==gl||I!==gl)&&(s.blendEquation(s.FUNC_ADD),A=gl,I=gl),Ke)switch(X){case Yu:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case p0:s.blendFunc(s.ONE,s.ONE);break;case xy:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Sy:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:kt("WebGLState: Invalid blending: ",X);break}else switch(X){case Yu:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case p0:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case xy:kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sy:kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:kt("WebGLState: Invalid blending: ",X);break}O=null,w=null,F=null,T=null,N.set(0,0,0),z=0,b=X,B=Ke}return}Ue=Ue||ve,Be=Be||me,nt=nt||ze,(ve!==A||Ue!==I)&&(s.blendEquationSeparate(gt[ve],gt[Ue]),A=ve,I=Ue),(me!==O||ze!==w||Be!==F||nt!==T)&&(s.blendFuncSeparate(mt[me],mt[ze],mt[Be],mt[nt]),O=me,w=ze,F=Be,T=nt),(ot.equals(N)===!1||we!==z)&&(s.blendColor(ot.r,ot.g,ot.b,we),N.copy(ot),z=we),b=X,B=!1}function Pt(X,ve){X.side===gr?De(s.CULL_FACE):ye(s.CULL_FACE);let me=X.side===Si;ve&&(me=!me),wt(me),X.blending===Yu&&X.transparent===!1?Kt(yl):Kt(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),c.setFunc(X.depthFunc),c.setTest(X.depthTest),c.setMask(X.depthWrite),u.setMask(X.colorWrite);const ze=X.stencilWrite;d.setTest(ze),ze&&(d.setMask(X.stencilWriteMask),d.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),d.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Ye(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?ye(s.SAMPLE_ALPHA_TO_COVERAGE):De(s.SAMPLE_ALPHA_TO_COVERAGE)}function wt(X){q!==X&&(X?s.frontFace(s.CW):s.frontFace(s.CCW),q=X)}function rt(X){X!==aR?(ye(s.CULL_FACE),X!==Q&&(X===vy?s.cullFace(s.BACK):X===rR?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):De(s.CULL_FACE),Q=X}function Ne(X){X!==ae&&(k&&s.lineWidth(X),ae=X)}function Ye(X,ve,me){X?(ye(s.POLYGON_OFFSET_FILL),(G!==ve||$!==me)&&(G=ve,$=me,c.getReversed()&&(ve=-ve,me=-me),s.polygonOffset(ve,me))):De(s.POLYGON_OFFSET_FILL)}function ut(X){X?ye(s.SCISSOR_TEST):De(s.SCISSOR_TEST)}function Et(X){X===void 0&&(X=s.TEXTURE0+V-1),ue!==X&&(s.activeTexture(X),ue=X)}function lt(X,ve,me){me===void 0&&(ue===null?me=s.TEXTURE0+V-1:me=ue);let ze=Me[me];ze===void 0&&(ze={type:void 0,texture:void 0},Me[me]=ze),(ze.type!==X||ze.texture!==ve)&&(ue!==me&&(s.activeTexture(me),ue=me),s.bindTexture(X,ve||Ae[X]),ze.type=X,ze.texture=ve)}function j(){const X=Me[ue];X!==void 0&&X.type!==void 0&&(s.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function st(){try{s.compressedTexImage2D(...arguments)}catch(X){kt("WebGLState:",X)}}function bt(){try{s.compressedTexImage3D(...arguments)}catch(X){kt("WebGLState:",X)}}function Tt(){try{s.texSubImage2D(...arguments)}catch(X){kt("WebGLState:",X)}}function Le(){try{s.texSubImage3D(...arguments)}catch(X){kt("WebGLState:",X)}}function Lt(){try{s.compressedTexSubImage2D(...arguments)}catch(X){kt("WebGLState:",X)}}function it(){try{s.compressedTexSubImage3D(...arguments)}catch(X){kt("WebGLState:",X)}}function he(){try{s.texStorage2D(...arguments)}catch(X){kt("WebGLState:",X)}}function P(){try{s.texStorage3D(...arguments)}catch(X){kt("WebGLState:",X)}}function R(){try{s.texImage2D(...arguments)}catch(X){kt("WebGLState:",X)}}function Z(){try{s.texImage3D(...arguments)}catch(X){kt("WebGLState:",X)}}function Se(X){return _[X]!==void 0?_[X]:s.getParameter(X)}function ge(X,ve){_[X]!==ve&&(s.pixelStorei(X,ve),_[X]=ve)}function Ce(X){U.equals(X)===!1&&(s.scissor(X.x,X.y,X.z,X.w),U.copy(X))}function Pe(X){J.equals(X)===!1&&(s.viewport(X.x,X.y,X.z,X.w),J.copy(X))}function de(X,ve){let me=m.get(ve);me===void 0&&(me=new WeakMap,m.set(ve,me));let ze=me.get(X);ze===void 0&&(ze=s.getUniformBlockIndex(ve,X.name),s.uniformBlockBinding(ve,ze,ze),me.set(X,ze))}function _e(X,ve,me){const Ue=m.get(ve).get(X);p[Ue]!==me&&(s.bindBufferBase(s.UNIFORM_BUFFER,Ue,me),p[Ue]=me)}function Oe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),c.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),g={},_={},ue=null,Me={},v={},p={},x=new WeakMap,E=[],M=null,S=!1,b=null,A=null,O=null,w=null,I=null,F=null,T=null,N=new Bt(0,0,0),z=0,B=!1,q=null,Q=null,ae=null,G=null,$=null,U.set(0,0,s.canvas.width,s.canvas.height),J.set(0,0,s.canvas.width,s.canvas.height),u.reset(),c.reset(),d.reset()}return{buffers:{color:u,depth:c,stencil:d},enable:ye,disable:De,bindFramebuffer:Ze,drawBuffers:Re,useProgram:Ve,setBlending:Kt,setMaterial:Pt,setFlipSided:wt,setCullFace:rt,setLineWidth:Ne,setPolygonOffset:Ye,setScissorTest:ut,activeTexture:Et,bindTexture:lt,unbindTexture:j,compressedTexImage2D:st,compressedTexImage3D:bt,texImage2D:R,texImage3D:Z,pixelStorei:ge,getParameter:Se,updateUBOMapping:de,uniformBlockBinding:_e,texStorage2D:he,texStorage3D:P,texSubImage2D:Tt,texSubImage3D:Le,compressedTexSubImage2D:Lt,compressedTexSubImage3D:it,scissor:Ce,viewport:Pe,reset:Oe}}function dD(s,e,n,a,o,u,c){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new jt,g=new WeakMap,_=new Set;let v;const x=new WeakMap,E=new Set,M=new FinalizationRegistry(P=>E.delete(P));let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(P,R){return S?new OffscreenCanvas(P,R):tc("canvas")}function A(P,R,Z){let Se=1;const ge=he(P);if((ge.width>Z||ge.height>Z)&&(Se=Z/Math.max(ge.width,ge.height)),Se<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Ce=Math.floor(Se*ge.width),Pe=Math.floor(Se*ge.height);v===void 0&&(v=b(Ce,Pe));const de=R?b(Ce,Pe):v;return de.width=Ce,de.height=Pe,de.getContext("2d").drawImage(P,0,0,Ce,Pe),ht("WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+Ce+"x"+Pe+")."),de}else return"data"in P&&ht("WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),P;return P}function O(P){return P.generateMipmaps}function w(P){s.generateMipmap(P)}function I(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function F(P,R,Z,Se,ge,Ce=!1){if(P!==null){if(s[P]!==void 0)return s[P];ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Pe;Se&&(Pe=e.get("EXT_texture_norm16"),Pe||ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let de=R;if(R===s.RED&&(Z===s.FLOAT&&(de=s.R32F),Z===s.HALF_FLOAT&&(de=s.R16F),Z===s.UNSIGNED_BYTE&&(de=s.R8),Z===s.UNSIGNED_SHORT&&Pe&&(de=Pe.R16_EXT),Z===s.SHORT&&Pe&&(de=Pe.R16_SNORM_EXT)),R===s.RED_INTEGER&&(Z===s.UNSIGNED_BYTE&&(de=s.R8UI),Z===s.UNSIGNED_SHORT&&(de=s.R16UI),Z===s.UNSIGNED_INT&&(de=s.R32UI),Z===s.BYTE&&(de=s.R8I),Z===s.SHORT&&(de=s.R16I),Z===s.INT&&(de=s.R32I)),R===s.RG&&(Z===s.FLOAT&&(de=s.RG32F),Z===s.HALF_FLOAT&&(de=s.RG16F),Z===s.UNSIGNED_BYTE&&(de=s.RG8),Z===s.UNSIGNED_SHORT&&Pe&&(de=Pe.RG16_EXT),Z===s.SHORT&&Pe&&(de=Pe.RG16_SNORM_EXT)),R===s.RG_INTEGER&&(Z===s.UNSIGNED_BYTE&&(de=s.RG8UI),Z===s.UNSIGNED_SHORT&&(de=s.RG16UI),Z===s.UNSIGNED_INT&&(de=s.RG32UI),Z===s.BYTE&&(de=s.RG8I),Z===s.SHORT&&(de=s.RG16I),Z===s.INT&&(de=s.RG32I)),R===s.RGB_INTEGER&&(Z===s.UNSIGNED_BYTE&&(de=s.RGB8UI),Z===s.UNSIGNED_SHORT&&(de=s.RGB16UI),Z===s.UNSIGNED_INT&&(de=s.RGB32UI),Z===s.BYTE&&(de=s.RGB8I),Z===s.SHORT&&(de=s.RGB16I),Z===s.INT&&(de=s.RGB32I)),R===s.RGBA_INTEGER&&(Z===s.UNSIGNED_BYTE&&(de=s.RGBA8UI),Z===s.UNSIGNED_SHORT&&(de=s.RGBA16UI),Z===s.UNSIGNED_INT&&(de=s.RGBA32UI),Z===s.BYTE&&(de=s.RGBA8I),Z===s.SHORT&&(de=s.RGBA16I),Z===s.INT&&(de=s.RGBA32I)),R===s.RGB&&(Z===s.UNSIGNED_SHORT&&Pe&&(de=Pe.RGB16_EXT),Z===s.SHORT&&Pe&&(de=Pe.RGB16_SNORM_EXT),Z===s.UNSIGNED_INT_5_9_9_9_REV&&(de=s.RGB9_E5),Z===s.UNSIGNED_INT_10F_11F_11F_REV&&(de=s.R11F_G11F_B10F)),R===s.RGBA){const _e=Ce?Nd:Ft.getTransfer(ge);Z===s.FLOAT&&(de=s.RGBA32F),Z===s.HALF_FLOAT&&(de=s.RGBA16F),Z===s.UNSIGNED_BYTE&&(de=_e===tn?s.SRGB8_ALPHA8:s.RGBA8),Z===s.UNSIGNED_SHORT&&Pe&&(de=Pe.RGBA16_EXT),Z===s.SHORT&&Pe&&(de=Pe.RGBA16_SNORM_EXT),Z===s.UNSIGNED_SHORT_4_4_4_4&&(de=s.RGBA4),Z===s.UNSIGNED_SHORT_5_5_5_1&&(de=s.RGB5_A1)}return(de===s.R16F||de===s.R32F||de===s.RG16F||de===s.RG32F||de===s.RGBA16F||de===s.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function T(P,R){let Z;return P?R===null||R===Xa||R===wl?Z=s.DEPTH24_STENCIL8:R===Ha?Z=s.DEPTH32F_STENCIL8:R===ec&&(Z=s.DEPTH24_STENCIL8,ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Xa||R===wl?Z=s.DEPTH_COMPONENT24:R===Ha?Z=s.DEPTH_COMPONENT32F:R===ec&&(Z=s.DEPTH_COMPONENT16),Z}function N(P,R){return O(P)===!0||P.isFramebufferTexture&&P.minFilter!==Jn&&P.minFilter!==xi?Math.log2(Math.max(R.width,R.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?R.mipmaps.length:1}function z(P){const R=new WeakRef(P);a.get(P).__ref=R,E.add(R),M.register(P,R,R)}function B(P){const R=a.get(P).__ref;R!==void 0&&(E.delete(R),M.unregister(R))}function q(P){ae(P.target)}function Q(P){G(P.target)}function ae(P){P.removeEventListener("dispose",q),B(P),V(P),P.isVideoTexture&&g.delete(P),P.isHTMLTexture&&_.delete(P)}function G(P){P.removeEventListener("dispose",Q),B(P),se(P)}function $(){for(const P of E){const R=P.deref();R!==void 0&&(R.isRenderTarget===!0?G(R):ae(R))}E.clear(),_.clear()}function V(P){const R=a.get(P);if(R.__webglInit===void 0)return;const Z=P.source,Se=x.get(Z);if(Se){const ge=Se[R.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&k(P),Object.keys(Se).length===0&&x.delete(Z)}a.remove(P)}function k(P){const R=a.get(P);s.deleteTexture(R.__webglTexture);const Z=P.source,Se=x.get(Z);delete Se[R.__cacheKey],c.memory.textures--}function se(P){const R=a.get(P);R.__depthDisposeCallback&&R.__depthDisposeCallback();const Z=P.depthTexture;if(Z&&Z.renderTarget===P&&ae(Z),P.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(R.__webglFramebuffer[ge]))for(let Ce=0;Ce<R.__webglFramebuffer[ge].length;Ce++)s.deleteFramebuffer(R.__webglFramebuffer[ge][Ce]);else s.deleteFramebuffer(R.__webglFramebuffer[ge]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[ge])}else{if(Array.isArray(R.__webglFramebuffer))for(let ge=0;ge<R.__webglFramebuffer.length;ge++)s.deleteFramebuffer(R.__webglFramebuffer[ge]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ge=0;ge<R.__webglColorRenderbuffer.length;ge++)R.__webglColorRenderbuffer[ge]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[ge]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const Se=P.textures;for(let ge=0,Ce=Se.length;ge<Ce;ge++){const Pe=a.get(Se[ge]);Pe.__webglTexture&&(s.deleteTexture(Pe.__webglTexture),c.memory.textures--),a.remove(Se[ge])}a.remove(P)}let ne=0;function ue(){ne=0}function Me(){return ne}function He(P){ne=P}function et(){const P=ne;return P>=o.maxTextures&&ht("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+o.maxTextures),ne+=1,P}function U(P){const R=[];return R.push(P.wrapS),R.push(P.wrapT),R.push(P.wrapR||0),R.push(P.magFilter),R.push(P.minFilter),R.push(P.anisotropy),R.push(P.internalFormat),R.push(P.format),R.push(P.type),R.push(P.generateMipmaps),R.push(P.mipmapsAutoUpdate),R.push(P.premultiplyAlpha),R.push(P.flipY),R.push(P.unpackAlignment),R.push(P.colorSpace),R.join()}function J(P,R){const Z=a.get(P);if(P.isVideoTexture&&Lt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Z.__version!==P.version){const Se=P.image;if(Se===null)ht("WebGLRenderer: Texture marked for update but no image data found.");else if(Se.complete===!1)ht("WebGLRenderer: Texture marked for update but image is incomplete");else{Pt(Z,P,R);return}}else P.isExternalTexture&&(Z.__webglTexture=P.sourceTexture?P.sourceTexture:null);n.bindTexture(s.TEXTURE_2D,Z.__webglTexture,s.TEXTURE0+R)}function Ee(P,R){const Z=a.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Z.__version!==P.version){Pt(Z,P,R);return}else P.isExternalTexture&&(Z.__webglTexture=P.sourceTexture?P.sourceTexture:null);n.bindTexture(s.TEXTURE_2D_ARRAY,Z.__webglTexture,s.TEXTURE0+R)}function Ae(P,R){const Z=a.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Z.__version!==P.version){Pt(Z,P,R);return}n.bindTexture(s.TEXTURE_3D,Z.__webglTexture,s.TEXTURE0+R)}function ye(P,R){const Z=a.get(P);if(P.version>0&&Z.__version!==P.version){wt(Z,P,R);return}n.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture,s.TEXTURE0+R)}const De={[M0]:s.REPEAT,[vr]:s.CLAMP_TO_EDGE,[E0]:s.MIRRORED_REPEAT},Ze={[Jn]:s.NEAREST,[RR]:s.NEAREST_MIPMAP_NEAREST,[kf]:s.NEAREST_MIPMAP_LINEAR,[xi]:s.LINEAR,[Cm]:s.LINEAR_MIPMAP_NEAREST,[cs]:s.LINEAR_MIPMAP_LINEAR},Re={[DR]:s.NEVER,[pE]:s.ALWAYS,[LR]:s.LESS,[dE]:s.LEQUAL,[UR]:s.EQUAL,[hE]:s.GEQUAL,[OR]:s.GREATER,[PR]:s.NOTEQUAL};function Ve(P,R){if(R.type===Ha&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===xi||R.magFilter===Cm||R.magFilter===kf||R.magFilter===cs||R.minFilter===xi||R.minFilter===Cm||R.minFilter===kf||R.minFilter===cs)&&ht("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,De[R.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,De[R.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,De[R.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,Ze[R.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,Ze[R.minFilter]),R.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,Re[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Jn||R.minFilter!==kf&&R.minFilter!==cs||R.type===Ha&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||a.get(R).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,o.getMaxAnisotropy())),a.get(R).__currentAnisotropy=R.anisotropy}}}function gt(P,R){let Z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,R.addEventListener("dispose",q),z(R));const Se=R.source;let ge=x.get(Se);ge===void 0&&(ge={},x.set(Se,ge));const Ce=U(R);if(Ce!==P.__cacheKey){ge[Ce]===void 0&&(ge[Ce]={texture:s.createTexture(),usedTimes:0},c.memory.textures++,Z=!0),ge[Ce].usedTimes++;const Pe=ge[P.__cacheKey];Pe!==void 0&&(ge[P.__cacheKey].usedTimes--,Pe.usedTimes===0&&k(R)),P.__cacheKey=Ce,P.__webglTexture=ge[Ce].texture}return Z}function mt(P,R,Z){return Math.floor(Math.floor(P/Z)/R)}function Kt(P,R,Z,Se){const Ce=P.updateRanges;if(Ce.length===0)n.texSubImage2D(s.TEXTURE_2D,0,0,0,R.width,R.height,Z,Se,R.data);else{Ce.sort((X,ve)=>X.start-ve.start);let Pe=0;for(let X=1;X<Ce.length;X++){const ve=Ce[Pe],me=Ce[X],ze=ve.start+ve.count,Ue=mt(me.start,R.width,4),Be=mt(ve.start,R.width,4);me.start<=ze+1&&Ue===Be&&mt(me.start+me.count-1,R.width,4)===Ue?ve.count=Math.max(ve.count,me.start+me.count-ve.start):(++Pe,Ce[Pe]=me)}Ce.length=Pe+1;const de=n.getParameter(s.UNPACK_ROW_LENGTH),_e=n.getParameter(s.UNPACK_SKIP_PIXELS),Oe=n.getParameter(s.UNPACK_SKIP_ROWS);n.pixelStorei(s.UNPACK_ROW_LENGTH,R.width);for(let X=0,ve=Ce.length;X<ve;X++){const me=Ce[X],ze=Math.floor(me.start/4),Ue=Math.ceil(me.count/4),Be=ze%R.width,nt=Math.floor(ze/R.width),ot=Ue,we=1;n.pixelStorei(s.UNPACK_SKIP_PIXELS,Be),n.pixelStorei(s.UNPACK_SKIP_ROWS,nt),n.texSubImage2D(s.TEXTURE_2D,0,Be,nt,ot,we,Z,Se,R.data)}P.clearUpdateRanges(),n.pixelStorei(s.UNPACK_ROW_LENGTH,de),n.pixelStorei(s.UNPACK_SKIP_PIXELS,_e),n.pixelStorei(s.UNPACK_SKIP_ROWS,Oe)}}function Pt(P,R,Z){let Se=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Se=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Se=s.TEXTURE_3D);const ge=gt(P,R),Ce=R.source;n.bindTexture(Se,P.__webglTexture,s.TEXTURE0+Z);const Pe=a.get(Ce);if(Ce.version!==Pe.__version||ge===!0){if(n.activeTexture(s.TEXTURE0+Z),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){const we=Ft.getPrimaries(Ft.workingColorSpace),Ke=R.colorSpace===_r?null:Ft.getPrimaries(R.colorSpace),_t=R.colorSpace===_r||we===Ke?s.NONE:s.BROWSER_DEFAULT_WEBGL;n.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t)}n.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment);let _e=A(R.image,!1,o.maxTextureSize);_e=it(R,_e);const Oe=u.convert(R.format,R.colorSpace),X=u.convert(R.type);let ve=F(R.internalFormat,Oe,X,R.normalized,R.colorSpace,R.isVideoTexture);Ve(Se,R);let me;const ze=R.mipmaps,Ue=R.isVideoTexture!==!0,Be=Pe.__version===void 0||ge===!0,nt=Ce.dataReady,ot=N(R,_e);if(R.isDepthTexture)ve=T(R.format===fs,R.type),Be&&(Ue?n.texStorage2D(s.TEXTURE_2D,1,ve,_e.width,_e.height):n.texImage2D(s.TEXTURE_2D,0,ve,_e.width,_e.height,0,Oe,X,null));else if(R.isDataTexture)if(ze.length>0){Ue&&Be&&n.texStorage2D(s.TEXTURE_2D,ot,ve,ze[0].width,ze[0].height);for(let we=0,Ke=ze.length;we<Ke;we++)me=ze[we],Ue?nt&&n.texSubImage2D(s.TEXTURE_2D,we,0,0,me.width,me.height,Oe,X,me.data):n.texImage2D(s.TEXTURE_2D,we,ve,me.width,me.height,0,Oe,X,me.data);R.generateMipmaps=!1}else Ue?(Be&&n.texStorage2D(s.TEXTURE_2D,ot,ve,_e.width,_e.height),nt&&Kt(R,_e,Oe,X)):n.texImage2D(s.TEXTURE_2D,0,ve,_e.width,_e.height,0,Oe,X,_e.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Ue&&Be&&n.texStorage3D(s.TEXTURE_2D_ARRAY,ot,ve,ze[0].width,ze[0].height,_e.depth);for(let we=0,Ke=ze.length;we<Ke;we++)if(me=ze[we],R.format!==Ga)if(Oe!==null)if(Ue){if(nt)if(R.layerUpdates.size>0){const _t=jy(me.width,me.height,R.format,R.type);for(const qe of R.layerUpdates){const Xt=me.data.subarray(qe*_t/me.data.BYTES_PER_ELEMENT,(qe+1)*_t/me.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,we,0,0,qe,me.width,me.height,1,Oe,Xt)}}else n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,we,0,0,0,me.width,me.height,_e.depth,Oe,me.data)}else n.compressedTexImage3D(s.TEXTURE_2D_ARRAY,we,ve,me.width,me.height,_e.depth,0,me.data,0,0);else ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ue?nt&&n.texSubImage3D(s.TEXTURE_2D_ARRAY,we,0,0,0,me.width,me.height,_e.depth,Oe,X,me.data):n.texImage3D(s.TEXTURE_2D_ARRAY,we,ve,me.width,me.height,_e.depth,0,Oe,X,me.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Ue&&Be&&n.texStorage2D(s.TEXTURE_2D,ot,ve,ze[0].width,ze[0].height);for(let we=0,Ke=ze.length;we<Ke;we++)me=ze[we],R.format!==Ga?Oe!==null?Ue?nt&&n.compressedTexSubImage2D(s.TEXTURE_2D,we,0,0,me.width,me.height,Oe,me.data):n.compressedTexImage2D(s.TEXTURE_2D,we,ve,me.width,me.height,0,me.data):ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ue?nt&&n.texSubImage2D(s.TEXTURE_2D,we,0,0,me.width,me.height,Oe,X,me.data):n.texImage2D(s.TEXTURE_2D,we,ve,me.width,me.height,0,Oe,X,me.data)}else if(R.isDataArrayTexture)if(Ue){if(Be&&n.texStorage3D(s.TEXTURE_2D_ARRAY,ot,ve,_e.width,_e.height,_e.depth),nt)if(R.layerUpdates.size>0){const we=jy(_e.width,_e.height,R.format,R.type);for(const Ke of R.layerUpdates){const _t=_e.data.subarray(Ke*we/_e.data.BYTES_PER_ELEMENT,(Ke+1)*we/_e.data.BYTES_PER_ELEMENT);n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ke,_e.width,_e.height,1,Oe,X,_t)}R.clearLayerUpdates()}else n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Oe,X,_e.data)}else n.texImage3D(s.TEXTURE_2D_ARRAY,0,ve,_e.width,_e.height,_e.depth,0,Oe,X,_e.data);else if(R.isData3DTexture)Ue?(Be&&n.texStorage3D(s.TEXTURE_3D,ot,ve,_e.width,_e.height,_e.depth),nt&&n.texSubImage3D(s.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Oe,X,_e.data)):n.texImage3D(s.TEXTURE_3D,0,ve,_e.width,_e.height,_e.depth,0,Oe,X,_e.data);else if(R.isFramebufferTexture){if(Be)if(Ue)n.texStorage2D(s.TEXTURE_2D,ot,ve,_e.width,_e.height);else{let we=_e.width,Ke=_e.height;for(let _t=0;_t<ot;_t++)n.texImage2D(s.TEXTURE_2D,_t,ve,we,Ke,0,Oe,X,null),we>>=1,Ke>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in s){const we=s.canvas;if(we.hasAttribute("layoutsubtree")||we.setAttribute("layoutsubtree","true"),_e.parentNode!==we){we.appendChild(_e),_.add(R),we.onpaint=Ke=>{const _t=Ke.changedElements;for(const qe of _)_t.includes(qe.image)&&(qe.needsUpdate=!0)},we.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,_e);else{const _t=s.RGBA,qe=s.RGBA,Xt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,_t,qe,Xt,_e)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ze.length>0){if(Ue&&Be){const we=he(ze[0]);n.texStorage2D(s.TEXTURE_2D,ot,ve,we.width,we.height)}for(let we=0,Ke=ze.length;we<Ke;we++)me=ze[we],Ue?nt&&n.texSubImage2D(s.TEXTURE_2D,we,0,0,Oe,X,me):n.texImage2D(s.TEXTURE_2D,we,ve,Oe,X,me);R.generateMipmaps=!1}else if(Ue){if(Be){const we=he(_e);n.texStorage2D(s.TEXTURE_2D,ot,ve,we.width,we.height)}nt&&n.texSubImage2D(s.TEXTURE_2D,0,0,0,Oe,X,_e)}else n.texImage2D(s.TEXTURE_2D,0,ve,Oe,X,_e);O(R)&&R.mipmapsAutoUpdate===!0&&w(Se),Pe.__version=Ce.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function wt(P,R,Z){if(R.image.length!==6)return;const Se=gt(P,R),ge=R.source;n.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+Z);const Ce=a.get(ge);if(ge.version!==Ce.__version||Se===!0){n.activeTexture(s.TEXTURE0+Z);const Pe=Ft.getPrimaries(Ft.workingColorSpace),de=R.colorSpace===_r?null:Ft.getPrimaries(R.colorSpace),_e=R.colorSpace===_r||Pe===de?s.NONE:s.BROWSER_DEFAULT_WEBGL;n.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);const Oe=R.isCompressedTexture||R.image[0].isCompressedTexture,X=R.image[0]&&R.image[0].isDataTexture,ve=[];for(let qe=0;qe<6;qe++)!Oe&&!X?ve[qe]=A(R.image[qe],!0,o.maxCubemapSize):ve[qe]=X?R.image[qe].image:R.image[qe],ve[qe]=it(R,ve[qe]);const me=ve[0],ze=u.convert(R.format,R.colorSpace),Ue=u.convert(R.type);let Be=F(R.internalFormat,ze,Ue,R.normalized,R.colorSpace);const nt=R.isVideoTexture!==!0,ot=Ce.__version===void 0||Se===!0,we=ge.dataReady;let Ke=N(R,me);Ve(s.TEXTURE_CUBE_MAP,R);let _t;if(R.isDepthTexture){if(Be=T(R.format===fs,R.type),ot)if(nt)n.texStorage2D(s.TEXTURE_CUBE_MAP,1,Be,me.width,me.height);else for(let qe=0;qe<6;qe++)n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,Be,me.width,me.height,0,ze,Ue,null)}else if(Oe){nt&&ot&&n.texStorage2D(s.TEXTURE_CUBE_MAP,Ke,Be,me.width,me.height);for(let qe=0;qe<6;qe++){_t=ve[qe].mipmaps;for(let Xt=0;Xt<_t.length;Xt++){const hn=_t[Xt];R.format!==Ga?ze!==null?nt?we&&n.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qe,Xt,0,0,hn.width,hn.height,ze,hn.data):n.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qe,Xt,Be,hn.width,hn.height,0,hn.data):ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):nt?we&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qe,Xt,0,0,hn.width,hn.height,ze,Ue,hn.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qe,Xt,Be,hn.width,hn.height,0,ze,Ue,hn.data)}}}else{if(_t=R.mipmaps,nt&&ot){_t.length>0&&Ke++;const qe=he(ve[0]);n.texStorage2D(s.TEXTURE_CUBE_MAP,Ke,Be,qe.width,qe.height)}for(let qe=0;qe<6;qe++)if(X){nt?we&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,0,0,ve[qe].width,ve[qe].height,ze,Ue,ve[qe].data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,Be,ve[qe].width,ve[qe].height,0,ze,Ue,ve[qe].data);for(let Xt=0;Xt<_t.length;Xt++){const Ri=_t[Xt].image[qe].image;nt?we&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qe,Xt+1,0,0,Ri.width,Ri.height,ze,Ue,Ri.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qe,Xt+1,Be,Ri.width,Ri.height,0,ze,Ue,Ri.data)}}else{nt?we&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,0,0,ze,Ue,ve[qe]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,Be,ze,Ue,ve[qe]);for(let Xt=0;Xt<_t.length;Xt++){const hn=_t[Xt];nt?we&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qe,Xt+1,0,0,ze,Ue,hn.image[qe]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qe,Xt+1,Be,ze,Ue,hn.image[qe])}}}O(R)&&R.mipmapsAutoUpdate===!0&&w(s.TEXTURE_CUBE_MAP),Ce.__version=ge.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function rt(P,R,Z,Se,ge,Ce){const Pe=u.convert(Z.format,Z.colorSpace),de=u.convert(Z.type),_e=F(Z.internalFormat,Pe,de,Z.normalized,Z.colorSpace),Oe=a.get(R),X=a.get(Z);if(X.__renderTarget=R,!Oe.__hasExternalTextures){const ve=Math.max(1,R.width>>Ce),me=Math.max(1,R.height>>Ce);ge===s.TEXTURE_3D||ge===s.TEXTURE_2D_ARRAY?n.texImage3D(ge,Ce,_e,ve,me,R.depth,0,Pe,de,null):n.texImage2D(ge,Ce,_e,ve,me,0,Pe,de,null)}n.bindFramebuffer(s.FRAMEBUFFER,P),Le(R)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Se,ge,X.__webglTexture,0,Tt(R)):(ge===s.TEXTURE_2D||ge>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Se,ge,X.__webglTexture,Ce),n.bindFramebuffer(s.FRAMEBUFFER,null)}function Ne(P,R,Z){if(s.bindRenderbuffer(s.RENDERBUFFER,P),R.depthBuffer){const Se=R.depthTexture,ge=Se&&Se.isDepthTexture?Se.type:null,Ce=T(R.stencilBuffer,ge),Pe=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Le(R)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Tt(R),Ce,R.width,R.height):Z?s.renderbufferStorageMultisample(s.RENDERBUFFER,Tt(R),Ce,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,Ce,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Pe,s.RENDERBUFFER,P)}else{const Se=R.textures;for(let ge=0;ge<Se.length;ge++){const Ce=Se[ge],Pe=u.convert(Ce.format,Ce.colorSpace),de=u.convert(Ce.type),_e=F(Ce.internalFormat,Pe,de,Ce.normalized,Ce.colorSpace);Le(R)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Tt(R),_e,R.width,R.height):Z?s.renderbufferStorageMultisample(s.RENDERBUFFER,Tt(R),_e,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,_e,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ye(P,R,Z){const Se=R.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(s.FRAMEBUFFER,P),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ge=a.get(R.depthTexture);ge.__renderTarget=R;const Ce=Se?R.depthTexture.image[0]:R.depthTexture.image;(!ge.__webglTexture||Ce.width!==R.width||Ce.height!==R.height)&&(Ce.width=R.width,Ce.height=R.height,R.depthTexture.needsUpdate=!0),Se?ye(R.depthTexture,0):J(R.depthTexture,0);const Pe=ge.__webglTexture,de=Tt(R),_e=Se?s.TEXTURE_CUBE_MAP_POSITIVE_X+Z:s.TEXTURE_2D,Oe=R.depthTexture.format===fs?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(R.depthTexture.format===vs)Le(R)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Oe,_e,Pe,0,de):s.framebufferTexture2D(s.FRAMEBUFFER,Oe,_e,Pe,0);else if(R.depthTexture.format===fs)Le(R)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Oe,_e,Pe,0,de):s.framebufferTexture2D(s.FRAMEBUFFER,Oe,_e,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ut(P){const R=a.get(P),Z=P.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==P.depthTexture){const Se=P.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Se){const ge=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Se.removeEventListener("dispose",ge)};Se.addEventListener("dispose",ge),R.__depthDisposeCallback=ge}R.__boundDepthTexture=Se}if(P.depthTexture&&!R.__autoAllocateDepthBuffer)if(Z)for(let Se=0;Se<6;Se++)Ye(R.__webglFramebuffer[Se],P,Se);else P.texture.mipmaps.length>0?Ye(R.__webglFramebuffer[0],P,0):Ye(R.__webglFramebuffer,P,0);else if(Z){R.__webglDepthbuffer=[];for(let Se=0;Se<6;Se++)if(n.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[Se]),R.__webglDepthbuffer[Se]===void 0)R.__webglDepthbuffer[Se]=s.createRenderbuffer(),Ne(R.__webglDepthbuffer[Se],P,!1);else{const ge=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ce=R.__webglDepthbuffer[Se];s.bindRenderbuffer(s.RENDERBUFFER,Ce),s.framebufferRenderbuffer(s.FRAMEBUFFER,ge,s.RENDERBUFFER,Ce)}}else if(P.texture.mipmaps.length>0?n.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[0]):n.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),Ne(R.__webglDepthbuffer,P,!1);else{const ge=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ce=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Ce),s.framebufferRenderbuffer(s.FRAMEBUFFER,ge,s.RENDERBUFFER,Ce)}n.bindFramebuffer(s.FRAMEBUFFER,null)}function Et(P,R,Z){const Se=a.get(P);R!==void 0&&rt(Se.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Z!==void 0&&ut(P)}function lt(P){const R=P.texture,Z=a.get(P),Se=a.get(R);P.addEventListener("dispose",Q),z(P);const ge=P.textures,Ce=P.isWebGLCubeRenderTarget===!0,Pe=ge.length>1;if(Pe||(Se.__webglTexture===void 0&&(Se.__webglTexture=s.createTexture()),Se.__version=R.version,c.memory.textures++),Ce){Z.__webglFramebuffer=[];for(let de=0;de<6;de++)if(R.mipmaps.length>0){Z.__webglFramebuffer[de]=[];for(let _e=0;_e<R.mipmaps.length;_e++)Z.__webglFramebuffer[de][_e]=s.createFramebuffer()}else Z.__webglFramebuffer[de]=s.createFramebuffer()}else{if(R.mipmaps.length>0){Z.__webglFramebuffer=[];for(let de=0;de<R.mipmaps.length;de++)Z.__webglFramebuffer[de]=s.createFramebuffer()}else Z.__webglFramebuffer=s.createFramebuffer();if(Pe)for(let de=0,_e=ge.length;de<_e;de++){const Oe=a.get(ge[de]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=s.createTexture(),c.memory.textures++)}if(P.samples>0&&Le(P)===!1){Z.__webglMultisampledFramebuffer=s.createFramebuffer(),Z.__webglColorRenderbuffer=[],n.bindFramebuffer(s.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let de=0;de<ge.length;de++){const _e=ge[de];Z.__webglColorRenderbuffer[de]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Z.__webglColorRenderbuffer[de]);const Oe=u.convert(_e.format,_e.colorSpace),X=u.convert(_e.type),ve=F(_e.internalFormat,Oe,X,_e.normalized,_e.colorSpace,P.isXRRenderTarget===!0),me=Tt(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,me,ve,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.RENDERBUFFER,Z.__webglColorRenderbuffer[de])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(Z.__webglDepthRenderbuffer=s.createRenderbuffer(),Ne(Z.__webglDepthRenderbuffer,P,!0)),n.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Ce){n.bindTexture(s.TEXTURE_CUBE_MAP,Se.__webglTexture),Ve(s.TEXTURE_CUBE_MAP,R);for(let de=0;de<6;de++)if(R.mipmaps.length>0)for(let _e=0;_e<R.mipmaps.length;_e++)rt(Z.__webglFramebuffer[de][_e],P,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+de,_e);else rt(Z.__webglFramebuffer[de],P,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);O(R)?w(s.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),n.unbindTexture()}else if(Pe){for(let de=0,_e=ge.length;de<_e;de++){const Oe=ge[de],X=a.get(Oe);let ve=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ve=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),n.bindTexture(ve,X.__webglTexture),Ve(ve,Oe),rt(Z.__webglFramebuffer,P,Oe,s.COLOR_ATTACHMENT0+de,ve,0),O(Oe)&&w(ve)}n.unbindTexture()}else{let de=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(de=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),n.bindTexture(de,Se.__webglTexture),Ve(de,R),R.mipmaps.length>0)for(let _e=0;_e<R.mipmaps.length;_e++)rt(Z.__webglFramebuffer[_e],P,R,s.COLOR_ATTACHMENT0,de,_e);else rt(Z.__webglFramebuffer,P,R,s.COLOR_ATTACHMENT0,de,0);O(R)?w(de):R.mipmaps.length>0&&s.texParameteri(de,s.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),n.unbindTexture()}P.depthBuffer&&ut(P)}function j(P){const R=P.textures;for(let Z=0,Se=R.length;Z<Se;Z++){const ge=R[Z];if(O(ge)&&ge.mipmapsAutoUpdate===!0){const Ce=I(P),Pe=a.get(ge).__webglTexture;n.bindTexture(Ce,Pe),w(Ce),n.unbindTexture()}}}const st=[];function bt(P){if(P.samples>0){if(Le(P)===!1){const R=P.textures,Z=P.width,Se=P.height;let ge=s.COLOR_BUFFER_BIT;const Ce=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pe=a.get(P),de=R.length>1;if(de)for(let Oe=0;Oe<R.length;Oe++)n.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Oe,s.RENDERBUFFER,null),n.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Oe,s.TEXTURE_2D,null,0);n.bindFramebuffer(s.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?n.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):n.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Oe=0;Oe<R.length;Oe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ge|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ge|=s.STENCIL_BUFFER_BIT)),de){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Pe.__webglColorRenderbuffer[Oe]);const X=a.get(R[Oe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,X,0)}s.blitFramebuffer(0,0,Z,Se,0,0,Z,Se,ge,s.NEAREST),p===!0&&(st.length=0,st.push(s.COLOR_ATTACHMENT0+Oe),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&st.push(Ce),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,st))}if(n.bindFramebuffer(s.READ_FRAMEBUFFER,null),n.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),de)for(let Oe=0;Oe<R.length;Oe++){n.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Oe,s.RENDERBUFFER,Pe.__webglColorRenderbuffer[Oe]);const X=a.get(R[Oe]).__webglTexture;n.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Oe,s.TEXTURE_2D,X,0)}n.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&p){const R=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function Tt(P){return Math.min(o.maxSamples,P.samples)}function Le(P){const R=a.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Lt(P){const R=c.render.frame;g.get(P)!==R&&(g.set(P,R),P.update())}function it(P,R){const Z=P.colorSpace,Se=P.format,ge=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Z!==wd&&Z!==_r&&(Ft.getTransfer(Z)===tn?(Se!==Ga||ge!==sa)&&ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):kt("WebGLTextures: Unsupported texture color space:",Z)),R}function he(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(m.width=P.naturalWidth||P.width,m.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(m.width=P.displayWidth,m.height=P.displayHeight):(m.width=P.width,m.height=P.height),m}this.allocateTextureUnit=et,this.resetTextureUnits=ue,this.getTextureUnits=Me,this.setTextureUnits=He,this.setTexture2D=J,this.setTexture2DArray=Ee,this.setTexture3D=Ae,this.setTextureCube=ye,this.rebindTextures=Et,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=ut,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=Le,this.dispose=$}function hD(s,e){function n(a,o=_r){let u;const c=Ft.getTransfer(o);if(a===sa)return s.UNSIGNED_BYTE;if(a===Tg)return s.UNSIGNED_SHORT_4_4_4_4;if(a===Ag)return s.UNSIGNED_SHORT_5_5_5_1;if(a===oE)return s.UNSIGNED_INT_5_9_9_9_REV;if(a===lE)return s.UNSIGNED_INT_10F_11F_11F_REV;if(a===rE)return s.BYTE;if(a===sE)return s.SHORT;if(a===ec)return s.UNSIGNED_SHORT;if(a===bg)return s.INT;if(a===Xa)return s.UNSIGNED_INT;if(a===Ha)return s.FLOAT;if(a===qa)return s.HALF_FLOAT;if(a===uE)return s.ALPHA;if(a===cE)return s.RGB;if(a===Ga)return s.RGBA;if(a===vs)return s.DEPTH_COMPONENT;if(a===fs)return s.DEPTH_STENCIL;if(a===fE)return s.RED;if(a===Rg)return s.RED_INTEGER;if(a===so)return s.RG;if(a===Cg)return s.RG_INTEGER;if(a===wg)return s.RGBA_INTEGER;if(a===_d||a===vd||a===xd||a===Sd)if(c===tn)if(u=e.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(a===_d)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===vd)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===xd)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===Sd)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=e.get("WEBGL_compressed_texture_s3tc"),u!==null){if(a===_d)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===vd)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===xd)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===Sd)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===b0||a===T0||a===A0||a===R0)if(u=e.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(a===b0)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===T0)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===A0)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===R0)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===C0||a===w0||a===N0||a===D0||a===L0||a===Rd||a===U0)if(u=e.get("WEBGL_compressed_texture_etc"),u!==null){if(a===C0||a===w0)return c===tn?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(a===N0)return c===tn?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC;if(a===D0)return u.COMPRESSED_R11_EAC;if(a===L0)return u.COMPRESSED_SIGNED_R11_EAC;if(a===Rd)return u.COMPRESSED_RG11_EAC;if(a===U0)return u.COMPRESSED_SIGNED_RG11_EAC}else return null;if(a===O0||a===P0||a===I0||a===F0||a===z0||a===B0||a===H0||a===G0||a===V0||a===k0||a===X0||a===q0||a===W0||a===Y0)if(u=e.get("WEBGL_compressed_texture_astc"),u!==null){if(a===O0)return c===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===P0)return c===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===I0)return c===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===F0)return c===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===z0)return c===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===B0)return c===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===H0)return c===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===G0)return c===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===V0)return c===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===k0)return c===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===X0)return c===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===q0)return c===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===W0)return c===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===Y0)return c===tn?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===j0||a===Z0||a===K0)if(u=e.get("EXT_texture_compression_bptc"),u!==null){if(a===j0)return c===tn?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===Z0)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===K0)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===Q0||a===J0||a===Cd||a===$0)if(u=e.get("EXT_texture_compression_rgtc"),u!==null){if(a===Q0)return u.COMPRESSED_RED_RGTC1_EXT;if(a===J0)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===Cd)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===$0)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===wl?s.UNSIGNED_INT_24_8:s[a]!==void 0?s[a]:null}return{convert:n}}const pD=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mD=`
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

}`;class gD{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const a=new bE(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,a=new Tr({vertexShader:pD,fragmentShader:mD,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new br(new zl(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _D extends lo{constructor(e,n){super();const a=this;let o=null,u=1,c=null,d="local-floor",p=1,m=null,g=null,_=null,v=null,x=null,E=null;const M=typeof XRWebGLBinding<"u",S=new gD,b={},A=n.getContextAttributes();let O=null,w=null;const I=[],F=[],T=new jt;let N=null,z=null;const B=new Sa;B.viewport=new Un;const q=new Sa;q.viewport=new Un;const Q=[B,q],ae=new RC;let G=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let J=I[U];return J===void 0&&(J=new Fm,I[U]=J),J.getTargetRaySpace()},this.getControllerGrip=function(U){let J=I[U];return J===void 0&&(J=new Fm,I[U]=J),J.getGripSpace()},this.getHand=function(U){let J=I[U];return J===void 0&&(J=new Fm,I[U]=J),J.getHandSpace()};function V(U){const J=F.indexOf(U.inputSource);if(J===-1)return;const Ee=I[J];Ee!==void 0&&(Ee.update(U.inputSource,U.frame,m||c),Ee.dispatchEvent({type:U.type,data:U.inputSource}))}function k(){o.removeEventListener("select",V),o.removeEventListener("selectstart",V),o.removeEventListener("selectend",V),o.removeEventListener("squeeze",V),o.removeEventListener("squeezestart",V),o.removeEventListener("squeezeend",V),o.removeEventListener("end",k),o.removeEventListener("inputsourceschange",se);for(let U=0;U<I.length;U++){const J=F[U];J!==null&&(F[U]=null,I[U].disconnect(J))}G=null,$=null,S.reset();for(const U in b)delete b[U];if(e.setRenderTarget(O),x=null,v=null,_=null,o=null,w=null,et.stop(),a.isPresenting=!1,e.setPixelRatio(N),e.setSize(T.width,T.height,!1),z!==null){const U=z.camera;U.fov=z.fov,U.zoom=z.zoom,U.updateProjectionMatrix(),z=null}a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){u=U,a.isPresenting===!0&&ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){d=U,a.isPresenting===!0&&ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||c},this.setReferenceSpace=function(U){m=U},this.getBaseLayer=function(){return v!==null?v:x},this.getBinding=function(){return _===null&&M&&(_=new XRWebGLBinding(o,n)),_},this.getFrame=function(){return E},this.getSession=function(){return o},this.setSession=async function(U){if(o=U,o!==null){if(O=e.getRenderTarget(),o.addEventListener("select",V),o.addEventListener("selectstart",V),o.addEventListener("selectend",V),o.addEventListener("squeeze",V),o.addEventListener("squeezestart",V),o.addEventListener("squeezeend",V),o.addEventListener("end",k),o.addEventListener("inputsourceschange",se),A.xrCompatible!==!0&&await n.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(T),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Ae=null,ye=null;A.depth&&(ye=A.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Ee=A.stencil?fs:vs,Ae=A.stencil?wl:Xa);const De={colorFormat:n.RGBA8,depthFormat:ye,scaleFactor:u};_=this.getBinding(),v=_.createProjectionLayer(De),o.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),w=new ka(v.textureWidth,v.textureHeight,{format:Ga,type:sa,depthTexture:new Nl(v.textureWidth,v.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}else{const Ee={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:u};x=new XRWebGLLayer(o,n,Ee),o.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),w=new ka(x.framebufferWidth,x.framebufferHeight,{format:Ga,type:sa,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(p),m=null,c=await o.requestReferenceSpace(d),et.setContext(o),et.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function se(U){for(let J=0;J<U.removed.length;J++){const Ee=U.removed[J],Ae=F.indexOf(Ee);Ae>=0&&(F[Ae]=null,I[Ae].disconnect(Ee))}for(let J=0;J<U.added.length;J++){const Ee=U.added[J];let Ae=F.indexOf(Ee);if(Ae===-1){for(let De=0;De<I.length;De++)if(De>=F.length){F.push(Ee),Ae=De;break}else if(F[De]===null){F[De]=Ee,Ae=De;break}if(Ae===-1)break}const ye=I[Ae];ye&&ye.connect(Ee)}}function ne(U,J){J===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(J.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(o===null)return;let J=U.near,Ee=U.far;S.texture!==null&&(S.depthNear>0&&(J=S.depthNear),S.depthFar>0&&(Ee=S.depthFar)),ae.near=q.near=B.near=J,ae.far=q.far=B.far=Ee,(G!==ae.near||$!==ae.far)&&(o.updateRenderState({depthNear:ae.near,depthFar:ae.far}),G=ae.near,$=ae.far),ae.layers.mask=U.layers.mask|6,B.layers.mask=ae.layers.mask&-5,q.layers.mask=ae.layers.mask&-3;const Ae=U.parent,ye=ae.cameras;ne(ae,Ae);for(let De=0;De<ye.length;De++)ne(ye[De],Ae);ae.projectionMatrix.copy(B.projectionMatrix),ae.projectionMatrixInverse.copy(B.projectionMatrixInverse),z===null&&U.isPerspectiveCamera&&(z={camera:U,fov:U.fov,zoom:U.zoom}),ue(U,ae,Ae)};function ue(U,J,Ee){Ee===null?U.matrix.copy(J.matrixWorld):(U.matrix.copy(Ee.matrixWorld),U.matrix.invert(),U.matrix.multiply(J.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(J.projectionMatrix),U.projectionMatrixInverse.copy(J.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=eg*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return ae},this.getFoveation=function(){if(!(v===null&&x===null))return p},this.setFoveation=function(U){p=U,v!==null&&(v.fixedFoveation=U),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=U)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(ae)},this.getCameraTexture=function(U){return b[U]};let Me=null;function He(U,J){if(g=J.getViewerPose(m||c),E=J,g!==null){const Ee=g.views;x!==null&&(e.setRenderTargetFramebuffer(w,x.framebuffer),e.setRenderTarget(w));let Ae=!1;Ee.length!==ae.cameras.length&&(ae.cameras.length=0,Ae=!0);for(let Re=0;Re<Ee.length;Re++){const Ve=Ee[Re];let gt=null;if(x!==null)gt=x.getViewport(Ve);else{const Kt=_.getViewSubImage(v,Ve);gt=Kt.viewport,Re===0&&(e.setRenderTargetTextures(w,Kt.colorTexture,Kt.depthStencilTexture),e.setRenderTarget(w))}let mt=Q[Re];mt===void 0&&(mt=new Sa,mt.layers.enable(Re),mt.viewport=new Un,Q[Re]=mt),mt.matrix.fromArray(Ve.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(Ve.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(gt.x,gt.y,gt.width,gt.height),Re===0&&(ae.matrix.copy(mt.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale)),Ae===!0&&ae.cameras.push(mt)}const ye=o.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&M){_=a.getBinding();const Re=_.getDepthInformation(Ee[0]);Re&&Re.isValid&&Re.texture&&S.init(Re,o.renderState)}if(ye&&ye.includes("camera-access")&&M){e.state.unbindTexture(),_=a.getBinding();for(let Re=0;Re<Ee.length;Re++){const Ve=Ee[Re].camera;if(Ve){let gt=b[Ve];gt||(gt=new bE,b[Ve]=gt);const mt=_.getCameraImage(Ve);gt.sourceTexture=mt}}}}for(let Ee=0;Ee<I.length;Ee++){const Ae=F[Ee],ye=I[Ee];Ae!==null&&ye!==void 0&&ye.update(Ae,J,m||c)}Me&&Me(U,J),J.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:J}),E=null}const et=new CE;et.setAnimationLoop(He),this.setAnimationLoop=function(U){Me=U},this.dispose=function(){}}}const vD=new Sn,zE=new St;zE.set(-1,0,0,0,1,0,0,0,1);function xD(s,e){function n(S,b){S.matrixAutoUpdate===!0&&S.updateMatrix(),b.value.copy(S.matrix)}function a(S,b){b.color.getRGB(S.fogColor.value,TE(s)),b.isFog?(S.fogNear.value=b.near,S.fogFar.value=b.far):b.isFogExp2&&(S.fogDensity.value=b.density)}function o(S,b,A,O,w){b.isNodeMaterial?b.uniformsNeedUpdate=!1:b.isMeshBasicMaterial?u(S,b):b.isMeshLambertMaterial?(u(S,b),b.envMap&&(S.envMapIntensity.value=b.envMapIntensity)):b.isMeshToonMaterial?(u(S,b),_(S,b)):b.isMeshPhongMaterial?(u(S,b),g(S,b),b.envMap&&(S.envMapIntensity.value=b.envMapIntensity)):b.isMeshStandardMaterial?(u(S,b),v(S,b),b.isMeshPhysicalMaterial&&x(S,b,w)):b.isMeshMatcapMaterial?(u(S,b),E(S,b)):b.isMeshDepthMaterial?u(S,b):b.isMeshDistanceMaterial?(u(S,b),M(S,b)):b.isMeshNormalMaterial?u(S,b):b.isLineBasicMaterial?(c(S,b),b.isLineDashedMaterial&&d(S,b)):b.isPointsMaterial?p(S,b,A,O):b.isSpriteMaterial?m(S,b):b.isShadowMaterial?(S.color.value.copy(b.color),S.opacity.value=b.opacity):b.isShaderMaterial&&(b.uniformsNeedUpdate=!1)}function u(S,b){S.opacity.value=b.opacity,b.color&&S.diffuse.value.copy(b.color),b.emissive&&S.emissive.value.copy(b.emissive).multiplyScalar(b.emissiveIntensity),b.map&&(S.map.value=b.map,n(b.map,S.mapTransform)),b.alphaMap&&(S.alphaMap.value=b.alphaMap,n(b.alphaMap,S.alphaMapTransform)),b.bumpMap&&(S.bumpMap.value=b.bumpMap,n(b.bumpMap,S.bumpMapTransform),S.bumpScale.value=b.bumpScale,b.side===Si&&(S.bumpScale.value*=-1)),b.normalMap&&(S.normalMap.value=b.normalMap,n(b.normalMap,S.normalMapTransform),S.normalScale.value.copy(b.normalScale),b.side===Si&&S.normalScale.value.negate()),b.displacementMap&&(S.displacementMap.value=b.displacementMap,n(b.displacementMap,S.displacementMapTransform),S.displacementScale.value=b.displacementScale,S.displacementBias.value=b.displacementBias),b.emissiveMap&&(S.emissiveMap.value=b.emissiveMap,n(b.emissiveMap,S.emissiveMapTransform)),b.specularMap&&(S.specularMap.value=b.specularMap,n(b.specularMap,S.specularMapTransform)),b.alphaTest>0&&(S.alphaTest.value=b.alphaTest);const A=e.get(b),O=A.envMap,w=A.envMapRotation;O&&(S.envMap.value=O,S.envMapRotation.value.setFromMatrix4(vD.makeRotationFromEuler(w)).transpose(),O.isCubeTexture&&O.isRenderTargetTexture===!1&&S.envMapRotation.value.premultiply(zE),S.reflectivity.value=b.reflectivity,S.ior.value=b.ior,S.refractionRatio.value=b.refractionRatio),b.lightMap&&(S.lightMap.value=b.lightMap,S.lightMapIntensity.value=b.lightMapIntensity,n(b.lightMap,S.lightMapTransform)),b.aoMap&&(S.aoMap.value=b.aoMap,S.aoMapIntensity.value=b.aoMapIntensity,n(b.aoMap,S.aoMapTransform))}function c(S,b){S.diffuse.value.copy(b.color),S.opacity.value=b.opacity,b.map&&(S.map.value=b.map,n(b.map,S.mapTransform))}function d(S,b){S.dashSize.value=b.dashSize,S.totalSize.value=b.dashSize+b.gapSize,S.scale.value=b.scale}function p(S,b,A,O){S.diffuse.value.copy(b.color),S.opacity.value=b.opacity,S.size.value=b.size*A,S.scale.value=O*.5,b.map&&(S.map.value=b.map,n(b.map,S.uvTransform)),b.alphaMap&&(S.alphaMap.value=b.alphaMap,n(b.alphaMap,S.alphaMapTransform)),b.alphaTest>0&&(S.alphaTest.value=b.alphaTest)}function m(S,b){S.diffuse.value.copy(b.color),S.opacity.value=b.opacity,S.rotation.value=b.rotation,b.map&&(S.map.value=b.map,n(b.map,S.mapTransform)),b.alphaMap&&(S.alphaMap.value=b.alphaMap,n(b.alphaMap,S.alphaMapTransform)),b.alphaTest>0&&(S.alphaTest.value=b.alphaTest)}function g(S,b){S.specular.value.copy(b.specular),S.shininess.value=Math.max(b.shininess,1e-4)}function _(S,b){b.gradientMap&&(S.gradientMap.value=b.gradientMap)}function v(S,b){S.metalness.value=b.metalness,b.metalnessMap&&(S.metalnessMap.value=b.metalnessMap,n(b.metalnessMap,S.metalnessMapTransform)),S.roughness.value=b.roughness,b.roughnessMap&&(S.roughnessMap.value=b.roughnessMap,n(b.roughnessMap,S.roughnessMapTransform)),b.envMap&&(S.envMapIntensity.value=b.envMapIntensity)}function x(S,b,A){S.ior.value=b.ior,b.diffuseRoughness>0&&(S.diffuseRoughness.value=b.diffuseRoughness,b.diffuseRoughnessMap&&(S.diffuseRoughnessMap.value=b.diffuseRoughnessMap,n(b.diffuseRoughnessMap,S.diffuseRoughnessMapTransform))),b.sheen>0&&(S.sheenColor.value.copy(b.sheenColor).multiplyScalar(b.sheen),S.sheenRoughness.value=b.sheenRoughness,b.sheenColorMap&&(S.sheenColorMap.value=b.sheenColorMap,n(b.sheenColorMap,S.sheenColorMapTransform)),b.sheenRoughnessMap&&(S.sheenRoughnessMap.value=b.sheenRoughnessMap,n(b.sheenRoughnessMap,S.sheenRoughnessMapTransform))),b.clearcoat>0&&(S.clearcoat.value=b.clearcoat,S.clearcoatRoughness.value=b.clearcoatRoughness,b.clearcoatMap&&(S.clearcoatMap.value=b.clearcoatMap,n(b.clearcoatMap,S.clearcoatMapTransform)),b.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=b.clearcoatRoughnessMap,n(b.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),b.clearcoatNormalMap&&(S.clearcoatNormalMap.value=b.clearcoatNormalMap,n(b.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(b.clearcoatNormalScale),b.side===Si&&S.clearcoatNormalScale.value.negate())),b.dispersion>0&&(S.dispersion.value=b.dispersion),b.retroreflectivity>0&&(S.retroreflectivity.value=b.retroreflectivity),b.iridescence>0&&(S.iridescence.value=b.iridescence,S.iridescenceIOR.value=b.iridescenceIOR,S.iridescenceThicknessMinimum.value=b.iridescenceThicknessMinimum,S.iridescenceThicknessMaximum.value=b.iridescenceThicknessMaximum,b.iridescenceMap&&(S.iridescenceMap.value=b.iridescenceMap,n(b.iridescenceMap,S.iridescenceMapTransform)),b.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=b.iridescenceThicknessMap,n(b.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),b.transmission>0&&(S.transmission.value=b.transmission,S.transmissionSamplerMap.value=A.texture,S.transmissionSamplerSize.value.set(A.width,A.height),b.transmissionMap&&(S.transmissionMap.value=b.transmissionMap,n(b.transmissionMap,S.transmissionMapTransform)),S.thickness.value=b.thickness,b.thicknessMap&&(S.thicknessMap.value=b.thicknessMap,n(b.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=b.attenuationDistance,S.attenuationColor.value.copy(b.attenuationColor)),b.anisotropy>0&&(S.anisotropyVector.value.set(b.anisotropy*Math.cos(b.anisotropyRotation),b.anisotropy*Math.sin(b.anisotropyRotation)),b.anisotropyMap&&(S.anisotropyMap.value=b.anisotropyMap,n(b.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=b.specularIntensity,S.specularColor.value.copy(b.specularColor),b.specularColorMap&&(S.specularColorMap.value=b.specularColorMap,n(b.specularColorMap,S.specularColorMapTransform)),b.specularIntensityMap&&(S.specularIntensityMap.value=b.specularIntensityMap,n(b.specularIntensityMap,S.specularIntensityMapTransform))}function E(S,b){b.matcap&&(S.matcap.value=b.matcap)}function M(S,b){const A=e.get(b).light;S.referencePosition.value.setFromMatrixPosition(A.matrixWorld),S.nearDistance.value=A.shadow.camera.near,S.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:o}}function SD(s,e,n,a){let o={},u={};function c(A,O){const w=O.program;a.uniformBlockBinding(A,w,o[A.id])}function d(A,O){let w=o[A.id];w===void 0&&(E(A),w=p(A),o[A.id]=w,A.addEventListener("dispose",S));const I=O.program;a.updateUBOMapping(A,I);const F=e.render.frame;u[A.id]!==F&&(m(A),u[A.id]=F)}function p(A){const O=s.createBuffer(),w=A.__size,I=A.usage;return s.bindBuffer(s.UNIFORM_BUFFER,O),s.bufferData(s.UNIFORM_BUFFER,w,I),s.bindBuffer(s.UNIFORM_BUFFER,null),O}function m(A){const O=o[A.id],w=A.uniforms,I=A.__cache;s.bindBuffer(s.UNIFORM_BUFFER,O);for(let F=0,T=w.length;F<T;F++){const N=w[F];if(Array.isArray(N))for(let z=0,B=N.length;z<B;z++)g(N[z],F,z,I);else g(N,F,0,I)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function g(A,O,w,I){if(v(A,O,w,I)===!0){const F=A.__offset,T=A.value;if(Array.isArray(T)){let N=0;for(let z=0;z<T.length;z++){const B=T[z],q=M(B,!0);_(B,A.__data,N),N+=q.storage/Float32Array.BYTES_PER_ELEMENT}}else _(T,A.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,F,A.__data)}}function _(A,O,w){typeof A=="number"||typeof A=="boolean"?O[w]=A:A.isMatrix3?(O[w]=A.elements[0],O[w+1]=A.elements[1],O[w+2]=A.elements[2],O[w+3]=0,O[w+4]=A.elements[3],O[w+5]=A.elements[4],O[w+6]=A.elements[5],O[w+7]=0,O[w+8]=A.elements[6],O[w+9]=A.elements[7],O[w+10]=A.elements[8],O[w+11]=0):ArrayBuffer.isView(A)?O.set(A.subarray(0,O.length-w),w):A.toArray(O,w)}function v(A,O,w,I){const F=A.value,T=O+"_"+w;if(Array.isArray(F)){I[T]===void 0&&(I[T]=[]);const N=I[T];let z=!1;for(let B=0;B<F.length;B++)x(F[B],N,B)===!0&&(z=!0);return z}return x(F,I,T)}function x(A,O,w){if(O[w]===void 0)return typeof A=="number"||typeof A=="boolean"?O[w]=A:ArrayBuffer.isView(A)?O[w]=A.slice():O[w]=A.clone(),!0;{const I=O[w];if(typeof A=="number"||typeof A=="boolean"){if(I!==A)return O[w]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(I.equals(A)===!1)return I.copy(A),!0}}return!1}function E(A){const O=A.uniforms;let w=0;const I=16;for(let T=0,N=O.length;T<N;T++){const z=Array.isArray(O[T])?O[T]:[O[T]];for(let B=0,q=z.length;B<q;B++){const Q=z[B],ae=Array.isArray(Q.value)?Q.value:[Q.value],G=Array.isArray(O[T])||Array.isArray(Q.value);let $=w;for(let k=0,se=ae.length;k<se;k++){const ne=ae[k],ue=M(ne,G),Me=w%I,He=Me%ue.boundary,et=Me+He;w+=He,et!==0&&I-et<ue.storage&&(w+=I-et),k===0&&($=w),w+=ue.storage}const V=Q.type==="int"?Int32Array:Q.type==="uint"?Uint32Array:Float32Array;Q.__data=new V((w-$)/Float32Array.BYTES_PER_ELEMENT),Q.__offset=$}}const F=w%I;return F>0&&(w+=I-F),A.__size=w,A.__cache={},this}function M(A,O){const w={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(w.boundary=4,w.storage=4):A.isVector2?(w.boundary=8,w.storage=8):A.isVector3||A.isColor?(w.boundary=16,w.storage=12):A.isVector4?(w.boundary=16,w.storage=16):A.isMatrix3?(w.boundary=16,w.storage=48):A.isMatrix4?(w.boundary=16,w.storage=64):A.isTexture?ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(w.boundary=16,w.storage=A.byteLength):ht("WebGLRenderer: Unsupported uniform value type.",A),O===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function S(A){const O=A.target;O.removeEventListener("dispose",S),s.deleteBuffer(o[O.id]),delete o[O.id],delete u[O.id]}function b(){for(const A in o)s.deleteBuffer(o[A]);o={},u={}}return{bind:c,update:d,dispose:b}}const yD=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Pa=null;function MD(){return Pa===null&&(Pa=new dC(yD,16,16,so,qa),Pa.name="DFG_LUT",Pa.minFilter=xi,Pa.magFilter=xi,Pa.wrapS=vr,Pa.wrapT=vr,Pa.generateMipmaps=!1,Pa.needsUpdate=!0),Pa}class BE{constructor(e={}){const{canvas:n=zR(),context:a=null,depth:o=!0,stencil:u=!1,alpha:c=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:v=!1,outputBufferType:x=sa}=e;this.isWebGLRenderer=!0;let E;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=a.getContextAttributes().alpha}else E=c;const M=x,S=new Set([wg,Cg,Rg]),b=new Set([sa,Xa,ec,wl,Tg,Ag]),A=new Uint32Array(4),O=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]};let I=null,F=null;const T=[],N=[];let z=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Sr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const B=this;let q=!1,Q=null,ae=null,G=null,$=null;this._outputColorSpace=_i;let V=0,k=0,se=null,ne=-1,ue=null;const Me=new Un,He=new Un;let et=null;const U=new Bt(0);let J=0,Ee=n.width,Ae=n.height,ye=1,De=null,Ze=null;const Re=new Un(0,0,Ee,Ae),Ve=new Un(0,0,Ee,Ae);let gt=!1;const mt=new Ld,Kt=new Pg;let Pt=!1,wt=!1;const rt=new Sn,Ne=new pe,Ye=new Un,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Et=!1;function lt(){return se===null?ye:1}let j=a;function st(L,W){return n.getContext(L,W)}let bt,Tt,Le,Lt,it,he,P,R,Z,Se,ge,Ce,Pe,de,_e,Oe,X,ve,me,ze,Ue,Be,nt;try{const L={alpha:!0,depth:o,stencil:u,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:g,failIfMajorPerformanceCaveat:_};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Mg}`),n.addEventListener("webglcontextlost",Ke,!1),n.addEventListener("webglcontextrestored",_t,!1),n.addEventListener("webglcontextcreationerror",qe,!1),j===null){const W="webgl2";if(j=st(W,L),j===null)throw st(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ot()}catch(L){throw n.removeEventListener("webglcontextlost",Ke,!1),n.removeEventListener("webglcontextrestored",_t,!1),n.removeEventListener("webglcontextcreationerror",qe,!1),kt("WebGLRenderer: "+L.message),L}function ot(){bt=new A3(j),bt.init(),Ue=new hD(j,bt),Tt=new m3(j,bt,e,Ue),Le=new fD(j,bt),Tt.reversedDepthBuffer&&v&&Le.buffers.depth.setReversed(!0),ae=j.createFramebuffer(),G=j.createFramebuffer(),$=j.createFramebuffer(),Lt=new w3(j),it=new QN,he=new dD(j,bt,Le,it,Tt,Ue,Lt),P=new T3(B),R=new DC(j),Be=new h3(j,R),Z=new R3(j,R,Lt,Be),Se=new D3(j,Z,R,Be,Lt),ve=new N3(j,Tt,he),_e=new g3(it),ge=new KN(B,P,bt,Tt,Be,_e),Ce=new xD(B,it),Pe=new $N,de=new rD(bt),X=new d3(B,P,Le,Se,E,p),Oe=new cD(B,Se,Tt),nt=new SD(j,Lt,Tt,Le),me=new p3(j,bt,Lt),ze=new C3(j,bt,Lt),Lt.programs=ge.programs,B.capabilities=Tt,B.extensions=bt,B.properties=it,B.renderLists=Pe,B.shadowMap=Oe,B.state=Le,B.info=Lt}M!==sa&&(z=new U3(M,n.width,n.height,d,o,u));const we=new _D(B,j);this.xr=we,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){const L=bt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=bt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(L){L!==void 0&&(ye=L,this.setSize(Ee,Ae,!1))},this.getSize=function(L){return L.set(Ee,Ae)},this.setSize=function(L,W,fe=!0){if(we.isPresenting){ht("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=L,Ae=W,n.width=Math.floor(L*ye),n.height=Math.floor(W*ye),fe===!0&&(n.style.width=L+"px",n.style.height=W+"px"),z!==null&&z.setSize(n.width,n.height),this.setViewport(0,0,L,W)},this.getDrawingBufferSize=function(L){return L.set(Ee*ye,Ae*ye).floor()},this.setDrawingBufferSize=function(L,W,fe){Ee=L,Ae=W,ye=fe,n.width=Math.floor(L*fe),n.height=Math.floor(W*fe),this.setViewport(0,0,L,W)},this.setEffects=function(L){if(M===sa){kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let W=0;W<L.length;W++)if(L[W].isOutputPass===!0){ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(Me)},this.getViewport=function(L){return L.copy(Re)},this.setViewport=function(L,W,fe,re){L.isVector4?Re.set(L.x,L.y,L.z,L.w):Re.set(L,W,fe,re),Le.viewport(Me.copy(Re).multiplyScalar(lt()).round())},this.getScissor=function(L){return L.copy(Ve)},this.setScissor=function(L,W,fe,re){L.isVector4?Ve.set(L.x,L.y,L.z,L.w):Ve.set(L,W,fe,re),Le.scissor(He.copy(Ve).multiplyScalar(lt()).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(L){Le.setScissorTest(gt=L)},this.setOpaqueSort=function(L){De=L},this.setTransparentSort=function(L){Ze=L},this.getClearColor=function(L){return L.copy(X.getClearColor())},this.setClearColor=function(){X.setClearColor(...arguments)},this.getClearAlpha=function(){return X.getClearAlpha()},this.setClearAlpha=function(){X.setClearAlpha(...arguments)},this.clear=function(L=!0,W=!0,fe=!0){let re=0;if(L){let oe=!1;if(se!==null){const Ie=se.texture.format;oe=S.has(Ie)}if(oe){const Ie=se.texture.type,je=b.has(Ie),Fe=X.getClearColor(),ke=X.getClearAlpha(),Je=Fe.r,ct=Fe.g,vt=Fe.b;je?(A[0]=Je,A[1]=ct,A[2]=vt,A[3]=ke,j.clearBufferuiv(j.COLOR,0,A)):(O[0]=Je,O[1]=ct,O[2]=vt,O[3]=ke,j.clearBufferiv(j.COLOR,0,O))}else re|=j.COLOR_BUFFER_BIT}W&&(re|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),fe&&(re|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),re!==0&&j.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),Q=L},this.dispose=function(){n.removeEventListener("webglcontextlost",Ke,!1),n.removeEventListener("webglcontextrestored",_t,!1),n.removeEventListener("webglcontextcreationerror",qe,!1),X.dispose(),Pe.dispose(),de.dispose(),he.dispose(),it.dispose(),P.dispose(),Se.dispose(),Z.dispose(),Be.dispose(),nt.dispose(),ge.dispose(),we.dispose(),we.removeEventListener("sessionstart",wr),we.removeEventListener("sessionend",Hl),Ya.stop()};function Ke(L){L.preventDefault(),by("WebGLRenderer: Context Lost."),q=!0}function _t(){by("WebGLRenderer: Context Restored."),q=!1;const L=Lt.autoReset,W=Oe.enabled,fe=Oe.autoUpdate,re=Oe.needsUpdate,oe=Oe.type;ot(),Lt.autoReset=L,Oe.enabled=W,Oe.autoUpdate=fe,Oe.needsUpdate=re,Oe.type=oe}function qe(L){kt("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Xt(L){const W=L.target;W.removeEventListener("dispose",Xt),hn(W)}function hn(L){Ri(L),it.remove(L)}function Ri(L){const W=it.get(L).programs;W!==void 0&&(W.forEach(function(fe){ge.releaseProgram(fe)}),L.isShaderMaterial&&ge.releaseShaderCache(L))}this.renderBufferDirect=function(L,W,fe,re,oe,Ie){W===null&&(W=ut);const je=oe.isMesh&&oe.matrixWorld.determinantAffine()<0,Fe=yc(L,W,fe,re,oe);Le.setMaterial(re,je);let ke=fe.index,Je=1;if(re.wireframe===!0){if(ke=Z.getWireframeAttribute(fe),ke===void 0)return;Je=2}const ct=fe.drawRange,vt=fe.attributes.position;let Ge=ct.start*Je,Rt=(ct.start+ct.count)*Je;Ie!==null&&(Ge=Math.max(Ge,Ie.start*Je),Rt=Math.min(Rt,(Ie.start+Ie.count)*Je)),ke!==null?(Ge=Math.max(Ge,0),Rt=Math.min(Rt,ke.count)):vt!=null&&(Ge=Math.max(Ge,0),Rt=Math.min(Rt,vt.count));const pn=Rt-Ge;if(pn<0||pn===1/0)return;Be.setup(oe,re,Fe,fe,ke);let Qt,It=me;if(ke!==null&&(Qt=R.get(ke),It=ze,It.setIndex(Qt)),oe.isMesh)re.wireframe===!0?(Le.setLineWidth(re.wireframeLinewidth*lt()),It.setMode(j.LINES)):It.setMode(j.TRIANGLES);else if(oe.isLine){let mn=re.linewidth;mn===void 0&&(mn=1),Le.setLineWidth(mn*lt()),oe.isLineSegments?It.setMode(j.LINES):oe.isLineLoop?It.setMode(j.LINE_LOOP):It.setMode(j.LINE_STRIP)}else oe.isPoints?It.setMode(j.POINTS):oe.isSprite&&It.setMode(j.TRIANGLES);if(oe.isBatchedMesh)if(bt.get("WEBGL_multi_draw"))It.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{const mn=oe._multiDrawStarts,$e=oe._multiDrawCounts,Bn=oe._multiDrawCount,Gt=ke?R.get(ke).bytesPerElement:1,ja=it.get(re).currentProgram.getUniforms();for(let dt=0;dt<Bn;dt++)ja.setValue(j,"_gl_DrawID",dt),It.render(mn[dt]/Gt,$e[dt])}else if(oe.isInstancedMesh)It.renderInstances(Ge,pn,oe.count);else if(fe.isInstancedBufferGeometry){const mn=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,$e=Math.min(fe.instanceCount,mn);It.renderInstances(Ge,pn,$e)}else It.render(Ge,pn)};function bs(L,W,fe,re){Q!==null&&L.isNodeMaterial&&Q.setObject(re,L),Pt===!0&&_e.setState(L,fe,!1),L.transparent===!0&&L.side===gr&&L.forceSinglePass===!1?(L.side=Si,L.needsUpdate=!0,Dr(L,W,re),L.side=ro,L.needsUpdate=!0,Dr(L,W,re),L.side=gr):Dr(L,W,re)}this.compile=function(L,W,fe=null){fe===null&&(fe=L),Q!==null&&Q.renderStart(L,W,fe),F=de.get(fe),F.init(W),N.push(F),fe.traverseVisible(function(oe){oe.isLight&&oe.layers.test(W.layers)&&(F.pushLight(oe),oe.castShadow&&F.pushShadow(oe))}),L!==fe&&L.traverseVisible(function(oe){oe.isLight&&oe.layers.test(W.layers)&&(F.pushLight(oe),oe.castShadow&&F.pushShadow(oe))}),F.setupLights(),Q!==null&&Q.updateLights(F.state.lightsArray),wt=this.localClippingEnabled,Pt=_e.init(this.clippingPlanes,wt),Pt===!0&&_e.setGlobalState(this.clippingPlanes,W),Q!==null&&Oe.render(F.state.shadowsArray,fe,W);const re=new Set;return L.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;const Ie=oe.material;if(Ie)if(Array.isArray(Ie))for(let je=0;je<Ie.length;je++){const Fe=Ie[je];bs(Fe,fe,W,oe),re.add(Fe)}else bs(Ie,fe,W,oe),re.add(Ie)}),F=N.pop(),Q!==null&&Q.renderEnd(),re},this.compileAsync=function(L,W,fe=null){const re=this.compile(L,W,fe);return new Promise(oe=>{function Ie(){if(re.forEach(function(je){const ke=it.get(je).currentProgram;(ke===void 0||ke.isReady())&&re.delete(je)}),re.size===0){oe(L);return}setTimeout(Ie,10)}bt.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let ua=null;function co(L){ua&&ua(L)}function wr(){Ya.stop()}function Hl(){Ya.start()}const Ya=new CE;Ya.setAnimationLoop(co),typeof self<"u"&&Ya.setContext(self),this.setAnimationLoop=function(L){ua=L,we.setAnimationLoop(L),L===null?Ya.stop():Ya.start()},we.addEventListener("sessionstart",wr),we.addEventListener("sessionend",Hl),this.render=function(L,W){if(W!==void 0&&W.isCamera!==!0){kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(q===!0)return;Q!==null&&Q.renderStart(L,W);const fe=we.enabled===!0&&we.isPresenting===!0,re=z!==null&&(se===null||fe)&&z.begin(B,se);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(we.cameraAutoUpdate===!0&&we.updateCamera(W),W=we.getCamera()),L.isScene===!0&&L.onBeforeRender(B,L,W,se),F=de.get(L,N.length),F.init(W),F.state.textureUnits=he.getTextureUnits(),N.push(F),rt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?Kt.setFromArrayCamera(W):mt.setFromProjectionMatrix(rt,Ma,W.reversedDepth),wt=this.localClippingEnabled,Pt=_e.init(this.clippingPlanes,wt),I=Pe.get(L,T.length),I.init(),T.push(I),this.info.render.frame++,we.enabled===!0&&we.isPresenting===!0){const je=B.xr.getDepthSensingMesh();je!==null&&fo(je,W,-1/0,B.sortObjects)}fo(L,W,0,B.sortObjects),I.finish(),Q!==null&&Q.updateLights(F.state.lightsArray),B.sortObjects===!0&&I.sort(De,Ze),Et=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,Et&&X.addToRenderList(I,L),this.info.autoReset===!0&&this.info.reset(),Pt===!0&&_e.beginShadows();const oe=F.state.shadowsArray;if(Oe.render(oe,L,W),Pt===!0&&_e.endShadows(),(re&&z.hasRenderPass())===!1){const je=I.opaque,Fe=I.transmissive;if(F.setupLights(),W.isArrayCamera){const ke=W.cameras;if(Fe.length>0)for(let Je=0,ct=ke.length;Je<ct;Je++){const vt=ke[Je];Nr(je,Fe,L,vt)}Et&&X.render(L);for(let Je=0,ct=ke.length;Je<ct;Je++){const vt=ke[Je];ho(I,L,vt,vt.viewport)}}else Fe.length>0&&Nr(je,Fe,L,W),Et&&X.render(L),ho(I,L,W)}se!==null&&k===0&&(he.updateMultisampleRenderTarget(se),he.updateRenderTargetMipmap(se)),re&&z.end(B),L.isScene===!0&&L.onAfterRender(B,L,W),Be.resetDefaultState(),ne=-1,ue=null,N.pop(),N.length>0?(F=N[N.length-1],he.setTextureUnits(F.state.textureUnits),Pt===!0&&_e.setGlobalState(B.clippingPlanes,F.state.camera)):F=null,T.pop(),T.length>0?I=T[T.length-1]:I=null,Q!==null&&Q.renderEnd()};function fo(L,W,fe,re){if(L.visible===!1)return;if(L.layers.test(W.layers)){if(L.isGroup)fe=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(W);else if(L.isLight)F.pushLight(L),L.castShadow&&F.pushShadow(L);else if(L.isSprite){const je=W.isArrayCamera?Kt:mt;if(!L.frustumCulled||L.intersectsFrustum(je)){re&&Ye.setFromMatrixPosition(L.matrixWorld).applyMatrix4(rt);const Fe=Se.update(L),ke=L.material;ke.visible&&I.push(L,Fe,ke,fe,Ye.z,null,W)}}else if(L.isMesh||L.isLine||L.isPoints){const je=W.isArrayCamera?Kt:mt;if(!L.frustumCulled||L.intersectsFrustum(je)){const Fe=Se.update(L),ke=L.material;if(re&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Ye.copy(L.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),Ye.copy(Fe.boundingSphere.center)),Ye.applyMatrix4(L.matrixWorld).applyMatrix4(rt)),Array.isArray(ke)){const Je=Fe.groups;for(let ct=0,vt=Je.length;ct<vt;ct++){const Ge=Je[ct],Rt=ke[Ge.materialIndex];Rt&&Rt.visible&&I.push(L,Fe,Rt,fe,Ye.z,Ge,W)}}else ke.visible&&I.push(L,Fe,ke,fe,Ye.z,null,W)}}}const Ie=L.children;for(let je=0,Fe=Ie.length;je<Fe;je++)fo(Ie[je],W,fe,re)}function ho(L,W,fe,re){const{opaque:oe,transmissive:Ie,transparent:je}=L;F.setupLightsView(fe),Pt===!0&&_e.setGlobalState(B.clippingPlanes,fe),re&&Le.viewport(Me.copy(re)),oe.length>0&&po(oe,W,fe),Ie.length>0&&po(Ie,W,fe),je.length>0&&po(je,W,fe),Le.buffers.depth.setTest(!0),Le.buffers.depth.setMask(!0),Le.buffers.color.setMask(!0),Le.setPolygonOffset(!1)}function Nr(L,W,fe,re){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;if(F.state.transmissionRenderTarget[re.id]===void 0){const Ge=bt.has("EXT_color_buffer_half_float")||bt.has("EXT_color_buffer_float");F.state.transmissionRenderTarget[re.id]=new ka(1,1,{generateMipmaps:!0,type:Ge?qa:sa,minFilter:cs,samples:Math.max(4,Tt.samples),stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ft.workingColorSpace})}const Ie=F.state.transmissionRenderTarget[re.id],je=re.viewport||Me;Ie.setSize(je.z*B.transmissionResolutionScale,je.w*B.transmissionResolutionScale);const Fe=B.getRenderTarget(),ke=B.getActiveCubeFace(),Je=B.getActiveMipmapLevel();B.setRenderTarget(Ie),B.getClearColor(U),J=B.getClearAlpha(),J<1&&B.setClearColor(16777215,.5),B.clear(),Et&&X.render(fe);const ct=B.toneMapping;B.toneMapping=Sr;const vt=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),F.setupLightsView(re),Pt===!0&&_e.setGlobalState(B.clippingPlanes,re),po(L,fe,re),he.updateMultisampleRenderTarget(Ie),he.updateRenderTargetMipmap(Ie),bt.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let Rt=0,pn=W.length;Rt<pn;Rt++){const Qt=W[Rt],{object:It,geometry:mn,material:$e,group:Bn}=Qt;if($e.side===gr&&It.layers.test(re.layers)){const Gt=$e.side;$e.side=Si,$e.needsUpdate=!0,Gl(It,fe,re,mn,$e,Bn),$e.side=Gt,$e.needsUpdate=!0,Ge=!0}}Ge===!0&&(he.updateMultisampleRenderTarget(Ie),he.updateRenderTargetMipmap(Ie))}B.setRenderTarget(Fe,ke,Je),B.setClearColor(U,J),vt!==void 0&&(re.viewport=vt),B.toneMapping=ct}function po(L,W,fe){const re=W.isScene===!0?W.overrideMaterial:null;for(let oe=0,Ie=L.length;oe<Ie;oe++){const je=L[oe],{object:Fe,geometry:ke,group:Je}=je;let ct=je.material;ct.allowOverride===!0&&re!==null&&(ct=re),Fe.layers.test(fe.layers)&&Gl(Fe,W,fe,ke,ct,Je)}}function Gl(L,W,fe,re,oe,Ie){Q!==null&&oe.isNodeMaterial&&Q.setObject(L,oe),L.onBeforeRender(B,W,fe,re,oe,Ie),L.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),oe.onBeforeRender(B,W,fe,re,L,Ie),oe.transparent===!0&&oe.side===gr&&oe.forceSinglePass===!1?(oe.side=Si,oe.needsUpdate=!0,B.renderBufferDirect(fe,W,re,oe,L,Ie),oe.side=ro,oe.needsUpdate=!0,B.renderBufferDirect(fe,W,re,oe,L,Ie),oe.side=gr):B.renderBufferDirect(fe,W,re,oe,L,Ie),L.onAfterRender(B,W,fe,re,oe,Ie)}function Vl(L){let W=0;for(const fe of L)fe.texture!==null&&W++;return W}function Dr(L,W,fe){W.isScene!==!0&&(W=ut);const re=it.get(L),oe=F.state.lights,Ie=F.state.shadowsArray,je=oe.state.version,Fe=ge.getParameters(L,oe.state,Ie,W,fe,F.state.lightProbeGridArray),ke=ge.getProgramCacheKey(Fe);let Je=re.programs;re.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?W.environment:null,re.fog=W.fog;const ct=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;re.envMap=P.get(L.envMap||re.environment,ct),re.envMapRotation=re.environment!==null&&L.envMap===null?W.environmentRotation:L.envMapRotation,Je===void 0&&(L.addEventListener("dispose",Xt),Je=new Map,re.programs=Je,re.programVariants=new Map);let vt=Je.get(ke);if(vt!==void 0){if(re.currentProgram===vt&&re.lightsStateVersion===je)return Xl(L,Fe),vt}else Fe.uniforms=ge.getUniforms(L),Q!==null&&L.isNodeMaterial&&Q.build(L,fe,Fe),L.onBeforeCompile(Fe,B),vt=ge.acquireProgram(Fe,ke),Je.set(ke,vt),re.uniforms=Fe.uniforms;const Ge=re.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ge.clippingPlanes=_e.uniform),Xl(L,Fe),re.needsLights=On(L),re.lightsStateVersion=je,re.needsLights&&(Ge.ambientLightColor.value=oe.state.ambient,Ge.lightProbe.value=oe.state.probe,Ge.sunLights.value=oe.state.sun,Ge.sunLightShadows.value=oe.state.sunShadow,Ge.directionalLights.value=oe.state.directional,Ge.directionalLightShadows.value=oe.state.directionalShadow,Ge.spotLights.value=oe.state.spot,Ge.spotLightShadows.value=oe.state.spotShadow,Ge.rectAreaLights.value=oe.state.rectArea,Ge.ltc_1.value=oe.state.rectAreaLTC1,Ge.ltc_2.value=oe.state.rectAreaLTC2,Ge.pointLights.value=oe.state.point,Ge.pointLightShadows.value=oe.state.pointShadow,Ge.hemisphereLights.value=oe.state.hemi,Ge.sunShadowMatrix.value=oe.state.sunShadowMatrix,Ge.sunShadowCascade.value=oe.state.sunShadowCascade,Ge.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,Ge.spotLightMatrix.value=oe.state.spotLightMatrix,Ge.spotLightMap.value=oe.state.spotLightMap,Ge.pointShadowMatrix.value=oe.state.pointShadowMatrix),re.numLightProbeGrids=Vl(F.state.lightProbeGridArray),re.currentProgram=vt,re.uniformsList=null,vt}function kl(L,W,fe,re,oe){const Ie=it.get(L),je=Ie.currentProgram.id+","+re+","+oe;let Fe=Ie.programVariants.get(je);return Fe===void 0?(Fe=Dr(L,W,fe),Ie.programVariants.set(je,Fe)):(Ie.currentProgram=Fe,Ie.uniformsList=null,Ie.outputColorSpace=re,Ie.toneMapping=oe),Fe}function mo(L){if(L.uniformsList===null){const W=L.currentProgram.getUniforms();L.uniformsList=Md.seqWithValue(W.seq,L.uniforms)}return L.uniformsList}function Xl(L,W){const fe=it.get(L);fe.outputColorSpace=W.outputColorSpace,fe.batching=W.batching,fe.batchingColor=W.batchingColor,fe.instancing=W.instancing,fe.instancingColor=W.instancingColor,fe.instancingMorph=W.instancingMorph,fe.skinning=W.skinning,fe.morphTargets=W.morphTargets,fe.morphNormals=W.morphNormals,fe.morphColors=W.morphColors,fe.morphTargetsCount=W.morphTargetsCount,fe.numClippingPlanes=W.numClippingPlanes,fe.numIntersection=W.numClipIntersection,fe.vertexAlphas=W.vertexAlphas,fe.vertexTangents=W.vertexTangents,fe.toneMapping=W.toneMapping}function yc(L,W,fe,re,oe){W.isScene!==!0&&(W=ut),he.resetTextureUnits();const Ie=W.fog,je=re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial?W.environment:null,Fe=se===null?B.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Ft.workingColorSpace,ke=re.isMeshStandardMaterial||re.isMeshLambertMaterial&&!re.envMap||re.isMeshPhongMaterial&&!re.envMap,Je=P.get(re.envMap||je,ke),ct=re.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,vt=!!fe.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),Ge=!!fe.morphAttributes.position,Rt=!!fe.morphAttributes.normal,pn=!!fe.morphAttributes.color;let Qt=Sr;re.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Qt=B.toneMapping);const It=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,mn=It!==void 0?It.length:0,$e=it.get(re),Bn=F.state.lights;if(Pt===!0&&(wt===!0||L!==ue)){const cn=L===ue&&re.id===ne;_e.setState(re,L,cn)}let Gt=!1,ja=!1;re.version===$e.__version?$e.needsLights&&$e.lightsStateVersion!==Bn.state.version||oe.isBatchedMesh&&$e.batching===!1||!oe.isBatchedMesh&&$e.batching===!0||oe.isBatchedMesh&&$e.batchingColor===!0&&oe._colorsTexture===null||oe.isBatchedMesh&&$e.batchingColor===!1&&oe._colorsTexture!==null||oe.isInstancedMesh&&$e.instancing===!1||!oe.isInstancedMesh&&$e.instancing===!0||oe.isSkinnedMesh&&$e.skinning===!1||!oe.isSkinnedMesh&&$e.skinning===!0||oe.isInstancedMesh&&$e.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&$e.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&$e.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&$e.instancingMorph===!1&&oe.morphTexture!==null||$e.envMap!==Je||re.fog===!0&&$e.fog!==Ie||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==_e.numPlanes||$e.numIntersection!==_e.numIntersection)||$e.vertexAlphas!==ct||$e.vertexTangents!==vt||$e.morphTargets!==Ge||$e.morphNormals!==Rt||$e.morphColors!==pn||$e.morphTargetsCount!==mn||$e.numLightProbeGrids!==Vl(F.state.lightProbeGridArray)?Gt=!0:($e.outputColorSpace!==Fe||$e.toneMapping!==Qt)&&(ja=!0):(Gt=!0,$e.__version=re.version);let dt=$e.currentProgram;(Gt===!0||ja===!0)&&(dt=ja===!0?kl(re,W,oe,Fe,Qt):Dr(re,W,oe),Q&&re.isNodeMaterial&&Q.onUpdateProgram(re,dt,$e));let Ts=!1,Ci=!1,Yi=!1;const xt=dt.getUniforms(),qt=$e.uniforms;if(Le.useProgram(dt.program)&&(Ts=!0,Ci=!0,Yi=!0),re.id!==ne&&(ne=re.id,Ci=!0),Ts||ue!==L){Le.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),xt.setValue(j,"projectionMatrix",L.projectionMatrix),xt.setValue(j,"viewMatrix",L.matrixWorldInverse);const yn=xt.map.cameraPosition;yn!==void 0&&yn.setValue(j,Ne.setFromMatrixPosition(L.matrixWorld)),Tt.logarithmicDepthBuffer&&xt.setValue(j,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&xt.setValue(j,"isOrthographic",L.isOrthographicCamera===!0),ue!==L&&(ue=L,Ci=!0,Yi=!0)}if($e.needsLights&&(Bn.state.sunShadowMap.length>0&&xt.setValue(j,"sunShadowMap",Bn.state.sunShadowMap,he),Bn.state.directionalShadowMap.length>0&&xt.setValue(j,"directionalShadowMap",Bn.state.directionalShadowMap,he),Bn.state.spotShadowMap.length>0&&xt.setValue(j,"spotShadowMap",Bn.state.spotShadowMap,he),Bn.state.pointShadowMap.length>0&&xt.setValue(j,"pointShadowMap",Bn.state.pointShadowMap,he)),oe.isSkinnedMesh){xt.setOptional(j,oe,"bindMatrix"),xt.setOptional(j,oe,"bindMatrixInverse");const cn=oe.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),xt.setValue(j,"boneTexture",cn.boneTexture,he))}oe.isBatchedMesh&&(xt.setOptional(j,oe,"batchingTexture"),xt.setValue(j,"batchingTexture",oe._matricesTexture,he),xt.setOptional(j,oe,"batchingIdTexture"),xt.setValue(j,"batchingIdTexture",oe._indirectTexture,he),xt.setOptional(j,oe,"batchingColorTexture"),oe._colorsTexture!==null&&xt.setValue(j,"batchingColorTexture",oe._colorsTexture,he));const fi=fe.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&ve.update(oe,fe,dt),(Ci||$e.receiveShadow!==oe.receiveShadow)&&($e.receiveShadow=oe.receiveShadow,xt.setValue(j,"receiveShadow",oe.receiveShadow)),(re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial)&&re.envMap===null&&W.environment!==null&&(qt.envMapIntensity.value=W.environmentIntensity),qt.dfgLUT!==void 0&&(qt.dfgLUT.value=MD()),Ci){if(xt.setValue(j,"toneMappingExposure",B.toneMappingExposure),$e.needsLights&&ca(qt,Yi),Ie&&re.fog===!0&&Ce.refreshFogUniforms(qt,Ie),Ce.refreshMaterialUniforms(qt,re,ye,Ae,F.state.transmissionRenderTarget[L.id]),$e.needsLights&&$e.numLightProbeGrids>0){const cn=w;let yn=0;for(const ji of F.state.lightProbeGridArray)ji.texture!==null&&(cn.textures[yn]=ji.texture,cn.min[yn]=ji.boundingBox.min,cn.max[yn]=ji.boundingBox.max,cn.resolution[yn]=ji.resolution,yn++);for(const ji in cn)cn[ji].length=yn;qt.probesSH.value=cn.textures,qt.probesMin.value=cn.min,qt.probesMax.value=cn.max,qt.probesResolution.value=cn.resolution}Md.upload(j,mo($e),qt,he)}if(re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(Md.upload(j,mo($e),qt,he),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&xt.setValue(j,"center",oe.center),xt.setValue(j,"modelViewMatrix",oe.modelViewMatrix),xt.setValue(j,"normalMatrix",oe.normalMatrix),xt.setValue(j,"modelMatrix",oe.matrixWorld),re.uniformsGroups!==void 0){const cn=re.uniformsGroups;for(let yn=0,ji=cn.length;yn<ji;yn++){const Mc=cn[yn];nt.update(Mc,dt),nt.bind(Mc,dt)}}return dt}function ca(L,W){L.ambientLightColor.needsUpdate=W,L.lightProbe.needsUpdate=W,L.sunLights.needsUpdate=W,L.sunLightShadows.needsUpdate=W,L.directionalLights.needsUpdate=W,L.directionalLightShadows.needsUpdate=W,L.pointLights.needsUpdate=W,L.pointLightShadows.needsUpdate=W,L.spotLights.needsUpdate=W,L.spotLightShadows.needsUpdate=W,L.rectAreaLights.needsUpdate=W,L.hemisphereLights.needsUpdate=W}function On(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(L,W,fe){const re=it.get(L);re.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),it.get(L.texture).__webglTexture=W,it.get(L.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:fe,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,W){const fe=it.get(L);fe.__webglFramebuffer=W,fe.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(L,W=0,fe=0){se=L,V=W,k=fe;let re=null,oe=!1,Ie=!1;if(L){const Fe=it.get(L);if(Fe.__useDefaultFramebuffer!==void 0){Le.bindFramebuffer(j.FRAMEBUFFER,Fe.__webglFramebuffer),Me.copy(L.viewport),He.copy(L.scissor),et=L.scissorTest,Le.viewport(Me),Le.scissor(He),Le.setScissorTest(et),ne=-1;return}else if(Fe.__webglFramebuffer===void 0)he.setupRenderTarget(L);else if(Fe.__hasExternalTextures)he.rebindTextures(L,it.get(L.texture).__webglTexture,it.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const ct=L.depthTexture;if(Fe.__boundDepthTexture!==ct){if(ct!==null&&it.has(ct)&&(L.width!==ct.image.width||L.height!==ct.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(L)}}const ke=L.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Ie=!0);const Je=it.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Je[W])?re=Je[W][fe]:re=Je[W],oe=!0):L.samples>0&&he.useMultisampledRTT(L)===!1?re=it.get(L).__webglMultisampledFramebuffer:Array.isArray(Je)?re=Je[fe]:re=Je,Me.copy(L.viewport),He.copy(L.scissor),et=L.scissorTest}else Me.copy(Re).multiplyScalar(ye).floor(),He.copy(Ve).multiplyScalar(ye).floor(),et=gt;if(fe!==0&&(re=ae),Le.bindFramebuffer(j.FRAMEBUFFER,re)&&Le.drawBuffers(L,re),Le.viewport(Me),Le.scissor(He),Le.setScissorTest(et),oe){const Fe=it.get(L.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+W,Fe.__webglTexture,fe)}else if(Ie){const Fe=W;for(let ke=0;ke<L.textures.length;ke++){const Je=it.get(L.textures[ke]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+ke,Je.__webglTexture,fe,Fe)}}else if(L!==null&&fe!==0){const Fe=it.get(L.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Fe.__webglTexture,fe)}ne=-1};function qn(L){const W=it.get(L);return(W.__readFormat!==L.format||W.__readType!==L.type)&&(W.__readFormat=L.format,W.__readType=L.type,W.__formatReadable=Tt.textureFormatReadable(L.format),W.__typeReadable=Tt.textureTypeReadable(L.type)),W}this.readRenderTargetPixels=function(L,W,fe,re,oe,Ie,je,Fe=0){if(!(L&&L.isWebGLRenderTarget)){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=it.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&je!==void 0&&(ke=ke[je],Array.isArray(ke)&&(ke=ke[0])),ke){Le.bindFramebuffer(j.FRAMEBUFFER,ke);try{const Je=L.textures[Fe],ct=Je.format,vt=Je.type;L.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Fe);const Ge=qn(Je);if(Ge.__formatReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ge.__typeReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=L.width-re&&fe>=0&&fe<=L.height-oe&&j.readPixels(W,fe,re,oe,Ue.convert(ct),Ue.convert(vt),Ie)}finally{const Je=se!==null?it.get(se).__webglFramebuffer:null;Le.bindFramebuffer(j.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(L,W,fe,re,oe,Ie,je,Fe=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=it.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&je!==void 0&&(ke=ke[je],Array.isArray(ke)&&(ke=ke[0])),ke)if(W>=0&&W<=L.width-re&&fe>=0&&fe<=L.height-oe){Le.bindFramebuffer(j.FRAMEBUFFER,ke);const Je=L.textures[Fe],ct=Je.format,vt=Je.type;L.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Fe);const Ge=qn(Je);if(Ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Rt=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,Rt),j.bufferData(j.PIXEL_PACK_BUFFER,Ie.byteLength,j.STREAM_READ),j.readPixels(W,fe,re,oe,Ue.convert(ct),Ue.convert(vt),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null);const pn=se!==null?it.get(se).__webglFramebuffer:null;Le.bindFramebuffer(j.FRAMEBUFFER,pn);const Qt=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await BR(j,Qt,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,Rt),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,Ie),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer(Rt),j.deleteSync(Qt),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,W=null,fe=0){const re=Math.pow(2,-fe),oe=Math.floor(L.image.width*re),Ie=Math.floor(L.image.height*re),je=W!==null?W.x:0,Fe=W!==null?W.y:0;he.setTexture2D(L,0),j.copyTexSubImage2D(j.TEXTURE_2D,fe,0,0,je,Fe,oe,Ie),Le.unbindTexture()},this.copyTextureToTexture=function(L,W,fe=null,re=null,oe=0,Ie=0){let je,Fe,ke,Je,ct,vt,Ge,Rt,pn;const Qt=L.isCompressedTexture?L.mipmaps[Ie]:L.image;if(fe!==null)je=fe.max.x-fe.min.x,Fe=fe.max.y-fe.min.y,ke=fe.isBox3?fe.max.z-fe.min.z:1,Je=fe.min.x,ct=fe.min.y,vt=fe.isBox3?fe.min.z:0;else{const xt=Math.pow(2,-oe);je=Math.floor(Qt.width*xt),Fe=Math.floor(Qt.height*xt),L.isDataArrayTexture?ke=Qt.depth:L.isData3DTexture?ke=Math.floor(Qt.depth*xt):ke=1,Je=0,ct=0,vt=0}re!==null?(Ge=re.x,Rt=re.y,pn=re.z):(Ge=0,Rt=0,pn=0);const It=Ue.convert(W.format),mn=Ue.convert(W.type);let $e;W.isData3DTexture?(he.setTexture3D(W,0),$e=j.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(he.setTexture2DArray(W,0),$e=j.TEXTURE_2D_ARRAY):(he.setTexture2D(W,0),$e=j.TEXTURE_2D),Le.activeTexture(j.TEXTURE0),Le.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,W.flipY),Le.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Le.pixelStorei(j.UNPACK_ALIGNMENT,W.unpackAlignment);const Bn=Le.getParameter(j.UNPACK_ROW_LENGTH),Gt=Le.getParameter(j.UNPACK_IMAGE_HEIGHT),ja=Le.getParameter(j.UNPACK_SKIP_PIXELS),dt=Le.getParameter(j.UNPACK_SKIP_ROWS),Ts=Le.getParameter(j.UNPACK_SKIP_IMAGES);Le.pixelStorei(j.UNPACK_ROW_LENGTH,Qt.width),Le.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Qt.height),Le.pixelStorei(j.UNPACK_SKIP_PIXELS,Je),Le.pixelStorei(j.UNPACK_SKIP_ROWS,ct),Le.pixelStorei(j.UNPACK_SKIP_IMAGES,vt);const Ci=L.isDataArrayTexture||L.isData3DTexture,Yi=W.isDataArrayTexture||W.isData3DTexture;if(L.isDepthTexture){const xt=it.get(L),qt=it.get(W),fi=it.get(xt.__renderTarget),cn=it.get(qt.__renderTarget);Le.bindFramebuffer(j.READ_FRAMEBUFFER,fi.__webglFramebuffer),Le.bindFramebuffer(j.DRAW_FRAMEBUFFER,cn.__webglFramebuffer);for(let yn=0;yn<ke;yn++)Ci&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,it.get(L).__webglTexture,oe,vt+yn),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,it.get(W).__webglTexture,Ie,pn+yn)),j.blitFramebuffer(Je,ct,Je+je,ct+Fe,Ge,Rt,Ge+je,Rt+Fe,j.DEPTH_BUFFER_BIT,j.NEAREST);Le.bindFramebuffer(j.READ_FRAMEBUFFER,null),Le.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(oe!==0||L.isRenderTargetTexture||it.has(L)){const xt=it.get(L),qt=it.get(W);Le.bindFramebuffer(j.READ_FRAMEBUFFER,G),Le.bindFramebuffer(j.DRAW_FRAMEBUFFER,$);for(let fi=0;fi<ke;fi++)Ci?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,xt.__webglTexture,oe,vt+fi):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,xt.__webglTexture,oe),Yi?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,qt.__webglTexture,Ie,pn+fi):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,qt.__webglTexture,Ie),oe!==0?j.blitFramebuffer(Je,ct,Je+je,ct+Fe,Ge,Rt,Ge+je,Rt+Fe,j.COLOR_BUFFER_BIT,j.NEAREST):Yi?j.copyTexSubImage3D($e,Ie,Ge,Rt,pn+fi,Je,ct,je,Fe):j.copyTexSubImage2D($e,Ie,Ge,Rt,Je,ct,je,Fe);Le.bindFramebuffer(j.READ_FRAMEBUFFER,null),Le.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else Yi?L.isDataTexture||L.isData3DTexture?j.texSubImage3D($e,Ie,Ge,Rt,pn,je,Fe,ke,It,mn,Qt.data):W.isCompressedArrayTexture?j.compressedTexSubImage3D($e,Ie,Ge,Rt,pn,je,Fe,ke,It,Qt.data):j.texSubImage3D($e,Ie,Ge,Rt,pn,je,Fe,ke,It,mn,Qt):L.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,Ie,Ge,Rt,je,Fe,It,mn,Qt.data):L.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,Ie,Ge,Rt,Qt.width,Qt.height,It,Qt.data):j.texSubImage2D(j.TEXTURE_2D,Ie,Ge,Rt,je,Fe,It,mn,Qt);Le.pixelStorei(j.UNPACK_ROW_LENGTH,Bn),Le.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Gt),Le.pixelStorei(j.UNPACK_SKIP_PIXELS,ja),Le.pixelStorei(j.UNPACK_SKIP_ROWS,dt),Le.pixelStorei(j.UNPACK_SKIP_IMAGES,Ts),Ie===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&j.generateMipmap($e),Le.unbindTexture()},this.initRenderTarget=function(L){it.get(L).__webglFramebuffer===void 0&&he.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?he.setTextureCube(L,0):L.isData3DTexture?he.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?he.setTexture2DArray(L,0):he.setTexture2D(L,0),Le.unbindTexture()},this.resetState=function(){V=0,k=0,se=null,Le.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ma}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=Ft._getDrawingBufferColorSpace(e),n.unpackColorSpace=Ft._getUnpackColorSpace()}}function pr(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function HE(s,e){s.prototype=Object.create(e.prototype),s.prototype.constructor=s,s.__proto__=e}var Xi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},nc={duration:.5,overwrite:!1,delay:0},zg,ei,dn,oa=1e8,an=1/oa,rg=Math.PI*2,ED=rg/4,bD=0,GE=Math.sqrt,TD=Math.cos,AD=Math.sin,Xn=function(e){return typeof e=="string"},bn=function(e){return typeof e=="function"},Ar=function(e){return typeof e=="number"},Bg=function(e){return typeof e>"u"},Wa=function(e){return typeof e=="object"},Mi=function(e){return e!==!1},Hg=function(){return typeof window<"u"},hd=function(e){return bn(e)||Xn(e)},VE=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},ri=Array.isArray,RD=/random\([^)]+\)/g,CD=/,\s*/g,gM=/(?:-?\.?\d|\.)+/gi,kE=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,xl=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,t0=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,XE=/[+-]=-?[.\d]+/,wD=/[^,'"\[\]\s]+/gi,ND=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,vn,Ia,sg,Gg,qi={},Od={},qE,WE=function(e){return(Od=Ll(e,qi))&&Ai},Vg=function(e,n){return console.warn("Invalid property",e,"set to",n,"Missing plugin? gsap.registerPlugin()")},ic=function(e,n){return!n&&console.warn(e)},YE=function(e,n){return e&&(qi[e]=n)&&Od&&(Od[e]=n)||qi},ac=function(){return 0},DD={suppressEvents:!0,isStart:!0,kill:!1},Ed={suppressEvents:!0,kill:!1},LD={suppressEvents:!0},kg={},ms=[],og={},jE,Bi={},n0={},_M=30,bd=[],Xg="",qg=function(e){var n=e[0],a,o;if(Wa(n)||bn(n)||(e=[e]),!(a=(n._gsap||{}).harness)){for(o=bd.length;o--&&!bd[o].targetTest(n););a=bd[o]}for(o=e.length;o--;)e[o]&&(e[o]._gsap||(e[o]._gsap=new g1(e[o],a)))||e.splice(o,1);return e},to=function(e){return e._gsap||qg(la(e))[0]._gsap},ZE=function(e,n,a){return(a=e[n])&&bn(a)?e[n]():Bg(a)&&e.getAttribute&&e.getAttribute(n)||a},Ei=function(e,n){return(e=e.split(",")).forEach(n)||e},An=function(e){return Math.round(e*1e5)/1e5||0},_n=function(e){return Math.round(e*1e7)/1e7||0},El=function(e,n){var a=n.charAt(0),o=parseFloat(n.substr(2));return e=parseFloat(e),a==="+"?e+o:a==="-"?e-o:a==="*"?e*o:e/o},UD=function(e,n){for(var a=n.length,o=0;e.indexOf(n[o])<0&&++o<a;);return o<a},Pd=function(){var e=ms.length,n=ms.slice(0),a,o;for(og={},ms.length=0,a=0;a<e;a++)o=n[a],o&&o._lazy&&(o.render(o._lazy[0],o._lazy[1],!0)._lazy=0)},Wg=function(e){return!!(e._initted||e._startAt||e.add)},KE=function(e,n,a,o){ms.length&&!ei&&Pd(),e.render(n,a,!!(ei&&n<0&&Wg(e))),ms.length&&!ei&&Pd()},QE=function(e){var n=parseFloat(e);return(n||n===0)&&(e+"").match(wD).length<2?n:Xn(e)?e.trim():e},JE=function(e){return e},Wi=function(e,n){for(var a in n)a in e||(e[a]=n[a]);return e},OD=function(e){return function(n,a){for(var o in a)o in n||o==="duration"&&e||o==="ease"||(n[o]=a[o])}},Ll=function(e,n){for(var a in n)e[a]=n[a];return e},vM=function s(e,n){for(var a in n)a!=="__proto__"&&a!=="constructor"&&a!=="prototype"&&(e[a]=Wa(n[a])?s(e[a]||(e[a]={}),n[a]):n[a]);return e},Id=function(e,n){var a={},o;for(o in e)o in n||(a[o]=e[o]);return a},ju=function(e){var n=e.parent||vn,a=e.keyframes?OD(ri(e.keyframes)):Wi;if(Mi(e.inherit))for(;n;)a(e,n.vars.defaults),n=n.parent||n._dp;return e},PD=function(e,n){for(var a=e.length,o=a===n.length;o&&a--&&e[a]===n[a];);return a<0},$E=function(e,n,a,o,u){var c=e[o],d;if(u)for(d=n[u];c&&c[u]>d;)c=c._prev;return c?(n._next=c._next,c._next=n):(n._next=e[a],e[a]=n),n._next?n._next._prev=n:e[o]=n,n._prev=c,n.parent=n._dp=e,n},Wd=function(e,n,a,o){a===void 0&&(a="_first"),o===void 0&&(o="_last");var u=n._prev,c=n._next;u?u._next=c:e[a]===n&&(e[a]=c),c?c._prev=u:e[o]===n&&(e[o]=u),n._next=n._prev=n.parent=null},xs=function(e,n){e.parent&&(!n||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},no=function(e,n){if(e&&(!n||n._end>e._dur||n._start<0))for(var a=e;a;)a._dirty=1,a=a.parent;return e},ID=function(e){for(var n=e.parent;n&&n.parent;)n._dirty=1,n.totalDuration(),n=n.parent;return e},lg=function(e,n,a,o){return e._startAt&&(ei?e._startAt.revert(Ed):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(n,!0,o))},FD=function s(e){return!e||e._ts&&s(e.parent)},xM=function(e){return e._repeat?Ul(e._tTime,e=e.duration()+e._rDelay)*e:0},Ul=function(e,n){var a=Math.floor(e=_n(e/n));return e&&a===e?a-1:a},Fd=function(e,n){return(e-n._start)*n._ts+(n._ts>=0?0:n._dirty?n.totalDuration():n._tDur)},Yd=function(e){return e._end=_n(e._start+(e._tDur/Math.abs(e._ts||e._rts||an)||0))},jd=function(e,n){var a=e._dp;return a&&a.smoothChildTiming&&e._ts&&(e._start=_n(a._time-(e._ts>0?n/e._ts:((e._dirty?e.totalDuration():e._tDur)-n)/-e._ts)),Yd(e),a._dirty||no(a,e)),e},e1=function(e,n){var a;if((n._time||!n._dur&&n._initted||n._start<e._time&&(n._dur||!n.add))&&(a=Fd(e.rawTime(),n),(!n._dur||xc(0,n.totalDuration(),a)-n._tTime>an)&&n.render(a,!0)),no(e,n)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(a=e;a._dp;)a.rawTime()>=0&&a.totalTime(a._tTime),a=a._dp;e._zTime=-an}},Ba=function(e,n,a,o){return n.parent&&xs(n),n._start=_n((Ar(a)?a:!a&&zd(n)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:a||e!==vn?ra(e,a,n):e._time)+n._delay),n._end=_n(n._start+(n.totalDuration()/Math.abs(n.timeScale())||0)),$E(e,n,"_first","_last",e._sort?"_start":0),zd(n)||(e._recent=n),o||e1(e,n),e._ts<0&&jd(e,e._tTime),e},t1=function(e,n){return(qi.ScrollTrigger||Vg("scrollTrigger",n))&&qi.ScrollTrigger.create(n,e)},n1=function(e,n,a,o,u){if(jg(e,n,u),!e._initted)return 1;if(!a&&e._pt&&!ei&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&jE!==Gi.frame)return ms.push(e),e._lazy=[u,o],1},zD=function s(e){var n=e.parent;return n&&n._ts&&n._initted&&!n._lock&&(n.rawTime()<0||s(n))},zd=function(e){var n=e.data;return n==="isFromStart"||n==="isStart"},BD=function(e,n,a,o){var u=e.ratio,c=n<0||!n&&(!e._start&&zD(e)&&!(!e._initted&&zd(e))||(e._ts<0||e._dp._ts<0)&&!zd(e))?0:1,d=e._rDelay,p=0,m,g,_;if(d&&e._repeat&&(p=xc(0,e._tDur,n),g=Ul(p,d),e._yoyo&&g&1&&(c=1-c),g!==Ul(e._tTime,d)&&(u=1-c,e.vars.repeatRefresh&&e._initted&&e.invalidate())),c!==u||ei||o||e._zTime===an||!n&&e._zTime){if(!e._initted&&n1(e,n,o,a,p))return;for(_=e._zTime,e._zTime=n||(a?an:0),a||(a=n&&!_),e.ratio=c,e._from&&(c=1-c),e._time=0,e._tTime=p,m=e._pt;m;)m.r(c,m.d),m=m._next;n<0&&lg(e,n,a,!0),e._onUpdate&&!a&&Vi(e,"onUpdate"),p&&e._repeat&&!a&&e.parent&&Vi(e,"onRepeat"),(n>=e._tDur||n<0)&&e.ratio===c&&(c&&xs(e,1),!a&&!ei&&(Vi(e,c?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=n)},HD=function(e,n,a){var o;if(a>n)for(o=e._first;o&&o._start<=a;){if(o.data==="isPause"&&o._start>n)return o;o=o._next}else for(o=e._last;o&&o._start>=a;){if(o.data==="isPause"&&o._start<n)return o;o=o._prev}},Ol=function(e,n,a,o){var u=e._repeat,c=_n(n)||0,d=e._tTime/e._tDur;return d&&!o&&(e._time*=c/e._dur),e._dur=c,e._tDur=u?u<0?1e10:_n(c*(u+1)+e._rDelay*u):c,d>0&&!o&&jd(e,e._tTime=e._tDur*d),e.parent&&Yd(e),a||no(e.parent,e),e},SM=function(e){return e instanceof vi?no(e):Ol(e,e._dur)},GD={_start:0,endTime:ac,totalDuration:ac},ra=function s(e,n,a){var o=e.labels,u=e._recent||GD,c=e.duration()>=oa?u.endTime(!1):e._dur,d,p,m;return Xn(n)&&(isNaN(n)||n in o)?(p=n.charAt(0),m=n.substr(-1)==="%",d=n.indexOf("="),p==="<"||p===">"?(d>=0&&(n=n.replace(/=/,"")),(p==="<"?u._start:u.endTime(u._repeat>=0))+(parseFloat(n.substr(1))||0)*(m?(d<0?u:a).totalDuration()/100:1)):d<0?(n in o||(o[n]=c),o[n]):(p=parseFloat(n.charAt(d-1)+n.substr(d+1)),m&&a&&(p=p/100*(ri(a)?a[0]:a).totalDuration()),d>1?s(e,n.substr(0,d-1),a)+p:c+p)):n==null?c:+n},Zu=function(e,n,a){var o=Ar(n[1]),u=(o?2:1)+(e<2?0:1),c=n[u],d,p;if(o&&(c.duration=n[1]),c.parent=a,e){for(d=c,p=a;p&&!("immediateRender"in d);)d=p.vars.defaults||{},p=Mi(p.vars.inherit)&&p.parent;c.immediateRender=Mi(d.immediateRender),e<2?c.runBackwards=1:c.startAt=n[u-1]}return new Ln(n[0],c,n[u+1])},Es=function(e,n){return e||e===0?n(e):n},xc=function(e,n,a){return a<e?e:a>n?n:a},ai=function(e,n){return!Xn(e)||!(n=ND.exec(e))?"":n[1]},VD=function(e,n,a){return Es(a,function(o){return xc(e,n,o)})},ug=[].slice,i1=function(e,n){return e&&Wa(e)&&"length"in e&&(!n&&!e.length||e.length-1 in e&&Wa(e[0]))&&!e.nodeType&&e!==Ia},kD=function(e,n,a){return a===void 0&&(a=[]),e.forEach(function(o){var u;return Xn(o)&&!n||i1(o,1)?(u=a).push.apply(u,la(o)):a.push(o)})||a},la=function(e,n,a){return dn&&!n&&dn.selector?dn.selector(e):Xn(e)&&!a&&(sg||!Pl())?ug.call((n||Gg).querySelectorAll(e),0):ri(e)?kD(e,a):i1(e)?ug.call(e,0):e?[e]:[]},cg=function(e){return e=la(e)[0]||ic("Invalid scope")||{},function(n){var a=e.current||e.nativeElement||e;return la(n,a.querySelectorAll?a:a===e?ic("Invalid scope")||Gg.createElement("div"):e)}},a1=function(e){return e.sort(function(){return .5-Math.random()})},r1=function(e){if(bn(e))return e;var n=Wa(e)?e:{each:e},a=io(n.ease),o=n.from||0,u=parseFloat(n.base)||0,c={},d=o>0&&o<1,p=isNaN(o)||d,m=n.axis,g=o,_=o;return Xn(o)?g=_={center:.5,edges:.5,end:1}[o]||0:!d&&p&&(g=o[0],_=o[1]),function(v,x,E){var M=(E||n).length,S=c[M],b,A,O,w,I,F,T,N,z;if(!S){if(z=n.grid==="auto"?0:(n.grid||[1,oa])[1],!z){for(T=-oa;T<(T=E[z++].getBoundingClientRect().left)&&z<M;);z<M&&z--}for(S=c[M]=[],b=p?Math.min(z,M)*g-.5:o%z,A=z===oa?0:p?M*_/z-.5:o/z|0,T=0,N=oa,F=0;F<M;F++)O=F%z-b,w=A-(F/z|0),S[F]=I=m?Math.abs(m==="y"?w:O):GE(O*O+w*w),I>T&&(T=I),I<N&&(N=I);o==="random"&&a1(S),S.max=T-N,S.min=N,S.v=M=(parseFloat(n.amount)||parseFloat(n.each)*(z>M?M-1:m?m==="y"?M/z:z:Math.max(z,M/z))||0)*(o==="edges"?-1:1),S.b=M<0?u-M:u,S.u=ai(n.amount||n.each)||0,a=a&&M<0?nL(a):a}return M=(S[v]-S.min)/S.max||0,_n(S.b+(a?a(M):M)*S.v)+S.u}},fg=function(e){var n=Math.pow(10,((e+"").split(".")[1]||"").length);return function(a){var o=_n(Math.round(parseFloat(a)/e)*e*n);return(o-o%1)/n+(Ar(a)?0:ai(a))}},s1=function(e,n){var a=ri(e),o,u;return!a&&Wa(e)&&(o=a=e.radius||oa,e.values?(e=la(e.values),(u=!Ar(e[0]))&&(o*=o)):e=fg(e.increment)),Es(n,a?bn(e)?function(c){return u=e(c),Math.abs(u-c)<=o?u:c}:function(c){for(var d=parseFloat(u?c.x:c),p=parseFloat(u?c.y:0),m=oa,g=0,_=e.length,v,x;_--;)u?(v=e[_].x-d,x=e[_].y-p,v=v*v+x*x):v=Math.abs(e[_]-d),v<m&&(m=v,g=_);return g=!o||m<=o?e[g]:c,u||g===c||Ar(c)?g:g+ai(c)}:fg(e))},o1=function(e,n,a,o){return Es(ri(e)?!n:a===!0?!!(a=0):!o,function(){return ri(e)?e[~~(Math.random()*e.length)]:(a=a||1e-5)&&(o=a<1?Math.pow(10,(a+"").length-2):1)&&Math.floor(Math.round((e-a/2+Math.random()*(n-e+a*.99))/a)*a*o)/o})},XD=function(){for(var e=arguments.length,n=new Array(e),a=0;a<e;a++)n[a]=arguments[a];return function(o){return n.reduce(function(u,c){return c(u)},o)}},qD=function(e,n){return function(a){return e(parseFloat(a))+(n||ai(a))}},WD=function(e,n,a){return u1(e,n,0,1,a)},l1=function(e,n,a){return Es(a,function(o){return e[~~n(o)]})},YD=function s(e,n,a){var o=n-e;return ri(e)?l1(e,s(0,e.length),n):Es(a,function(u){return(o+(u-e)%o)%o+e})},jD=function s(e,n,a){var o=n-e,u=o*2;return ri(e)?l1(e,s(0,e.length-1),n):Es(a,function(c){return c=(u+(c-e)%u)%u||0,e+(c>o?u-c:c)})},rc=function(e){return e.replace(RD,function(n){var a=n.indexOf("[")+1,o=n.substring(a||7,a?n.indexOf("]"):n.length-1).split(CD);return o1(a?o:+o[0],a?0:+o[1],+o[2]||1e-5)})},u1=function(e,n,a,o,u){var c=n-e,d=o-a;return Es(u,function(p){return a+((p-e)/c*d||0)})},ZD=function s(e,n,a,o){var u=isNaN(e+n)?0:function(x){return(1-x)*e+x*n};if(!u){var c=Xn(e),d={},p,m,g,_,v;if(a===!0&&(o=1)&&(a=null),c)e={p:e},n={p:n};else if(ri(e)&&!ri(n)){for(g=[],_=e.length,v=_-2,m=1;m<_;m++)g.push(s(e[m-1],e[m]));_--,u=function(E){E*=_;var M=Math.min(v,~~E);return g[M](E-M)},a=n}else o||(e=Ll(ri(e)?[]:{},e));if(!g){for(p in n)Yg.call(d,e,p,"get",n[p]);u=function(E){return Qg(E,d)||(c?e.p:e)}}}return Es(a,u)},yM=function(e,n,a){var o=e.labels,u=oa,c,d,p;for(c in o)d=o[c]-n,d<0==!!a&&d&&u>(d=Math.abs(d))&&(p=c,u=d);return p},Vi=function(e,n,a){var o=e.vars,u=o[n],c=dn,d=e._ctx,p,m,g;if(u)return p=o[n+"Params"],m=o.callbackScope||e,a&&ms.length&&Pd(),d&&(dn=d),g=p?u.apply(m,p):u.call(m),dn=c,g},ku=function(e){return xs(e),e.scrollTrigger&&e.scrollTrigger.kill(!!ei),e.progress()<1&&Vi(e,"onInterrupt"),e},Sl,c1=[],f1=function(e){if(e)if(e=!e.name&&e.default||e,Hg()||e.headless){var n=e.name,a=bn(e),o=n&&!a&&e.init?function(){this._props=[]}:e,u={init:ac,render:Qg,add:Yg,kill:dL,modifier:fL,rawVars:0},c={targetTest:0,get:0,getSetter:Kg,aliases:{},register:0};if(Pl(),e!==o){if(Bi[n])return;Wi(o,Wi(Id(e,u),c)),Ll(o.prototype,Ll(u,Id(e,c))),Bi[o.prop=n]=o,e.targetTest&&(bd.push(o),kg[n]=1),n=(n==="css"?"CSS":n.charAt(0).toUpperCase()+n.substr(1))+"Plugin"}YE(n,o),e.register&&e.register(Ai,o,bi)}else c1.push(e)},on=255,Xu={aqua:[0,on,on],lime:[0,on,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,on],navy:[0,0,128],white:[on,on,on],olive:[128,128,0],yellow:[on,on,0],orange:[on,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[on,0,0],pink:[on,192,203],cyan:[0,on,on],transparent:[on,on,on,0]},i0=function(e,n,a){return e+=e<0?1:e>1?-1:0,(e*6<1?n+(a-n)*e*6:e<.5?a:e*3<2?n+(a-n)*(2/3-e)*6:n)*on+.5|0},d1=function(e,n,a){var o=e?Ar(e)?[e>>16,e>>8&on,e&on]:0:Xu.black,u,c,d,p,m,g,_,v,x,E;if(!o){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Xu[e])o=Xu[e];else if(e.charAt(0)==="#"){if(e.length<6&&(u=e.charAt(1),c=e.charAt(2),d=e.charAt(3),e="#"+u+u+c+c+d+d+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return o=parseInt(e.substr(1,6),16),[o>>16,o>>8&on,o&on,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),o=[e>>16,e>>8&on,e&on]}else if(e.substr(0,3)==="hsl"){if(o=E=e.match(gM),!n)p=+o[0]%360/360,m=+o[1]/100,g=+o[2]/100,c=g<=.5?g*(m+1):g+m-g*m,u=g*2-c,o.length>3&&(o[3]*=1),o[0]=i0(p+1/3,u,c),o[1]=i0(p,u,c),o[2]=i0(p-1/3,u,c);else if(~e.indexOf("="))return o=e.match(kE),a&&o.length<4&&(o[3]=1),o}else o=e.match(gM)||Xu.transparent;o=o.map(Number)}return n&&!E&&(u=o[0]/on,c=o[1]/on,d=o[2]/on,_=Math.max(u,c,d),v=Math.min(u,c,d),g=(_+v)/2,_===v?p=m=0:(x=_-v,m=g>.5?x/(2-_-v):x/(_+v),p=_===u?(c-d)/x+(c<d?6:0):_===c?(d-u)/x+2:(u-c)/x+4,p*=60),o[0]=~~(p+.5),o[1]=~~(m*100+.5),o[2]=~~(g*100+.5)),a&&o.length<4&&(o[3]=1),o},h1=function(e){var n=[],a=[],o=-1;return e.split(gs).forEach(function(u){var c=u.match(xl)||[];n.push.apply(n,c),a.push(o+=c.length+1)}),n.c=a,n},MM=function(e,n,a){var o="",u=(e+o).match(gs),c=n?"hsla(":"rgba(",d=0,p,m,g,_;if(!u)return e;if(u=u.map(function(v){return(v=d1(v,n,1))&&c+(n?v[0]+","+v[1]+"%,"+v[2]+"%,"+v[3]:v.join(","))+")"}),a&&(g=h1(e),p=a.c,p.join(o)!==g.c.join(o)))for(m=e.replace(gs,"1").split(xl),_=m.length-1;d<_;d++)o+=m[d]+(~p.indexOf(d)?u.shift()||c+"0,0,0,0)":(g.length?g:u.length?u:a).shift());if(!m)for(m=e.split(gs),_=m.length-1;d<_;d++)o+=m[d]+u[d];return o+m[_]},gs=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Xu)s+="|"+e+"\\b";return new RegExp(s+")","gi")})(),KD=/hsl[a]?\(/,p1=function(e){var n=e.join(" "),a;if(gs.lastIndex=0,gs.test(n))return a=KD.test(n),e[1]=MM(e[1],a),e[0]=MM(e[0],a,h1(e[1])),!0},sc,Gi=(function(){var s=Date.now,e=500,n=33,a=s(),o=a,u=1e3/240,c=u,d=[],p,m,g,_,v,x,E=function M(S){var b=s()-o,A=S===!0,O,w,I,F;if((b>e||b<0)&&(a+=b-n),o+=b,I=o-a,O=I-c,(O>0||A)&&(F=++_.frame,v=I-_.time*1e3,_.time=I=I/1e3,c+=O+(O>=u?0:u-O),w=1),A||(p=m(M)),w)for(x=0;x<d.length;x++)d[x](I,v,F,S)};return _={time:0,frame:0,tick:function(){E(!0)},deltaRatio:function(S){return v/(1e3/(S||60))},wake:function(){qE&&(!sg&&Hg()&&(Ia=sg=window,Gg=Ia.document||{},qi.gsap=Ai,(Ia.gsapVersions||(Ia.gsapVersions=[])).push(Ai.version),WE(Od||Ia.GreenSockGlobals||!Ia.gsap&&Ia||{}),c1.forEach(f1)),g=typeof requestAnimationFrame<"u"&&requestAnimationFrame,p&&_.sleep(),m=g||function(S){return setTimeout(S,c-_.time*1e3+1|0)},sc=1,E(2))},sleep:function(){(g?cancelAnimationFrame:clearTimeout)(p),sc=0,m=ac},lagSmoothing:function(S,b){e=S||1/0,n=Math.min(b||33,e)},fps:function(S){u=1e3/(S||240),c=_.time*1e3+u},add:function(S,b,A){var O=b?function(w,I,F,T){S(w,I,F,T),_.remove(O)}:S;return _.remove(S),d[A?"unshift":"push"](O),Pl(),O},remove:function(S,b){~(b=d.indexOf(S))&&d.splice(b,1)&&x>=b&&x--},_listeners:d},_})(),Pl=function(){return!sc&&Gi.wake()},Ht={},QD=/^[\d.\-M][\d.\-,\s]/,JD=/["']/g,$D=function(e){for(var n={},a=e.substr(1,e.length-3).split(":"),o=a[0],u=1,c=a.length,d,p,m;u<c;u++)p=a[u],d=u!==c-1?p.lastIndexOf(","):p.length,m=p.substr(0,d),n[o]=isNaN(m)?m.replace(JD,"").trim():+m,o=p.substr(d+1).trim();return n},eL=function(e){var n=e.indexOf("(")+1,a=e.indexOf(")"),o=e.indexOf("(",n);return e.substring(n,~o&&o<a?e.indexOf(")",a+1):a)},tL=function(e){var n=(e+"").split("("),a=Ht[n[0]];return a&&n.length>1&&a.config?a.config.apply(null,~e.indexOf("{")?[$D(n[1])]:eL(e).split(",").map(QE)):Ht._CE&&QD.test(e)?Ht._CE("",e):a},nL=function(e){return function(n){return 1-e(1-n)}},io=function(e,n){return e&&(bn(e)?e:Ht[e]||tL(e))||n},uo=function(e,n,a,o){a===void 0&&(a=function(p){return 1-n(1-p)}),o===void 0&&(o=function(p){return p<.5?n(p*2)/2:1-n((1-p)*2)/2});var u={easeIn:n,easeOut:a,easeInOut:o},c;return Ei(e,function(d){Ht[d]=qi[d]=u,Ht[c=d.toLowerCase()]=a;for(var p in u)Ht[c+(p==="easeIn"?".in":p==="easeOut"?".out":".inOut")]=Ht[d+"."+p]=u[p]}),u},m1=function(e){return function(n){return n<.5?(1-e(1-n*2))/2:.5+e((n-.5)*2)/2}},a0=function s(e,n,a){var o=n>=1?n:1,u=(a||(e?.3:.45))/(n<1?n:1),c=u/rg*(Math.asin(1/o)||0),d=function(g){return g===1?1:o*Math.pow(2,-10*g)*AD((g-c)*u)+1},p=e==="out"?d:e==="in"?function(m){return 1-d(1-m)}:m1(d);return u=rg/u,p.config=function(m,g){return s(e,m,g)},p},r0=function s(e,n){n===void 0&&(n=1.70158);var a=function(c){return c?--c*c*((n+1)*c+n)+1:0},o=e==="out"?a:e==="in"?function(u){return 1-a(1-u)}:m1(a);return o.config=function(u){return s(e,u)},o};Ei("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,e){var n=e<5?e+1:e;uo(s+",Power"+(n-1),e?function(a){return Math.pow(a,n)}:function(a){return a},function(a){return 1-Math.pow(1-a,n)},function(a){return a<.5?Math.pow(a*2,n)/2:1-Math.pow((1-a)*2,n)/2})});Ht.Linear.easeNone=Ht.none=Ht.Linear.easeIn;uo("Elastic",a0("in"),a0("out"),a0());(function(s,e){var n=1/e,a=2*n,o=2.5*n,u=function(d){return d<n?s*d*d:d<a?s*Math.pow(d-1.5/e,2)+.75:d<o?s*(d-=2.25/e)*d+.9375:s*Math.pow(d-2.625/e,2)+.984375};uo("Bounce",function(c){return 1-u(1-c)},u)})(7.5625,2.75);uo("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});uo("Circ",function(s){return-(GE(1-s*s)-1)});uo("Sine",function(s){return s===1?1:-TD(s*ED)+1});uo("Back",r0("in"),r0("out"),r0());Ht.SteppedEase=Ht.steps=qi.SteppedEase={config:function(e,n){e===void 0&&(e=1);var a=1/e,o=e+(n?0:1),u=n?1:0,c=1-an;return function(d){return((o*xc(0,c,d)|0)+u)*a}}};nc.ease=Ht["quad.out"];Ei("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return Xg+=s+","+s+"Params,"});var g1=function(e,n){this.id=bD++,e._gsap=this,this.target=e,this.harness=n,this.get=n?n.get:ZE,this.set=n?n.getSetter:Kg},oc=(function(){function s(n){this.vars=n,this._delay=+n.delay||0,(this._repeat=n.repeat===1/0?-2:n.repeat||0)&&(this._rDelay=n.repeatDelay||0,this._yoyo=!!n.yoyo||!!n.yoyoEase),this._ts=1,Ol(this,+n.duration,1,1),this.data=n.data,dn&&(this._ctx=dn,dn.data.push(this)),sc||Gi.wake()}var e=s.prototype;return e.delay=function(a){return a||a===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+a-this._delay),this._delay=a,this):this._delay},e.duration=function(a){return arguments.length?this.totalDuration(this._repeat>0?a+(a+this._rDelay)*this._repeat:a):this.totalDuration()&&this._dur},e.totalDuration=function(a){return arguments.length?(this._dirty=0,Ol(this,this._repeat<0?a:(a-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(a,o){if(Pl(),!arguments.length)return this._tTime;var u=this._dp;if(u&&u.smoothChildTiming&&this._ts){for(jd(this,a),!u._dp||u.parent||e1(u,this);u&&u.parent;)u.parent._time!==u._start+(u._ts>=0?u._tTime/u._ts:(u.totalDuration()-u._tTime)/-u._ts)&&u.totalTime(u._tTime,!0),u=u.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&a<this._tDur||this._ts<0&&a>0||!this._tDur&&!a)&&Ba(this._dp,this,this._start-this._delay)}return(this._tTime!==a||!this._dur&&!o||this._initted&&Math.abs(this._zTime)===an||!this._initted&&this._dur&&a||!a&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=a),KE(this,a,o)),this},e.time=function(a,o){return arguments.length?this.totalTime(Math.min(this.totalDuration(),a+xM(this))%(this._dur+this._rDelay)||(a?this._dur:0),o):this._time},e.totalProgress=function(a,o){return arguments.length?this.totalTime(this.totalDuration()*a,o):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(a,o){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-a:a)+xM(this),o):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(a,o){var u=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(a-1)*u,o):this._repeat?Ul(this._tTime,u)+1:1},e.timeScale=function(a,o){if(!arguments.length)return this._rts===-an?0:this._rts;if(this._rts===a)return this;var u=this.parent&&this._ts?Fd(this.parent._time,this):this._tTime,c=this._rts<0;this._rts=+a||0,this._ts=this._ps||a===-an?0:this._rts;var d=this.totalDuration();return(c!==this._rts<0||u>0&&u<d)&&this.totalTime(xc(-Math.abs(this._delay),d,u),o!==!1),Yd(this),ID(this)},e.paused=function(a){if(!arguments.length)return this._ps;if(this._ps!==a)if(this._ps=a,a)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Pl(),this._ts=this._rts;var o=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,u=this.progress()===1&&Math.abs(this._zTime)!==an,c;if(u)for(this._tTime-=an,c=this._first;c;){if(!c._dur&&c._zTime<0&&c._ts&&c._start<=o+an){u=!1;break}c=c._next}this.totalTime(o,u)}return this},e.startTime=function(a){if(arguments.length){this._start=_n(a);var o=this.parent||this._dp;return o&&(o._sort||!this.parent)&&Ba(o,this,this._start-this._delay),this}return this._start},e.endTime=function(a){return this._start+(Mi(a)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(a){var o=this.parent||this._dp;return o?a&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Fd(o.rawTime(a),this):this._tTime:this._tTime},e.revert=function(a){a===void 0&&(a=LD);var o=ei;return ei=a,Wg(this)&&(this.timeline&&this.timeline.revert(a),this.totalTime(-.01,a.suppressEvents)),this.data!=="nested"&&a.kill!==!1&&this.kill(),ei=o,this},e.globalTime=function(a){for(var o=this,u=arguments.length?a:o.rawTime();o;)u=o._start+u/(Math.abs(o._ts)||1),o=o._dp;return!this.parent&&this._sat?this._sat.globalTime(a):u},e.repeat=function(a){return arguments.length?(this._repeat=a===1/0?-2:a,SM(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(a){if(arguments.length){var o=this._time;return this._rDelay=a,SM(this),o?this.time(o):this}return this._rDelay},e.yoyo=function(a){return arguments.length?(this._yoyo=a,this):this._yoyo},e.seek=function(a,o){return this.totalTime(ra(this,a),Mi(o))},e.restart=function(a,o){return this.play().totalTime(a?-this._delay:0,Mi(o)),this._dur||(this._zTime=-an),this},e.play=function(a,o){return a!=null&&this.seek(a,o),this.reversed(!1).paused(!1)},e.reverse=function(a,o){return a!=null&&this.seek(a||this.totalDuration(),o),this.reversed(!0).paused(!1)},e.pause=function(a,o){return a!=null&&this.seek(a,o),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(a){return arguments.length?(!!a!==this.reversed()&&this.timeScale(-this._rts||(a?-an:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-an,this},e.isActive=function(){var a=this.parent||this._dp,o=this._start,u;return!!(!a||this._ts&&this._initted&&a.isActive()&&(u=a.rawTime(!0))>=o&&u<this.endTime(!0)-an)},e.eventCallback=function(a,o,u){var c=this.vars;return arguments.length>1?(o?(c[a]=o,u&&(c[a+"Params"]=u),a==="onUpdate"&&(this._onUpdate=o)):delete c[a],this):c[a]},e.then=function(a){var o=this,u=o._prom;return new Promise(function(c){var d=bn(a)?a:JE,p=function(){var g=o.then;o.then=null,u&&u(),bn(d)&&(d=d(o))&&(d.then||d===o)&&(o.then=g),c(d),o.then=g};o._initted&&o.totalProgress()===1&&o._ts>=0||!o._tTime&&o._ts<0?p():o._prom=p})},e.kill=function(){ku(this)},s})();Wi(oc.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-an,_prom:0,_ps:!1,_rts:1});var vi=(function(s){HE(e,s);function e(a,o){var u;return a===void 0&&(a={}),u=s.call(this,a)||this,u.labels={},u.smoothChildTiming=!!a.smoothChildTiming,u.autoRemoveChildren=!!a.autoRemoveChildren,u._sort=Mi(a.sortChildren),vn&&Ba(a.parent||vn,pr(u),o),a.reversed&&u.reverse(),a.paused&&u.paused(!0),a.scrollTrigger&&t1(pr(u),a.scrollTrigger),u}var n=e.prototype;return n.to=function(o,u,c){return Zu(0,arguments,this),this},n.from=function(o,u,c){return Zu(1,arguments,this),this},n.fromTo=function(o,u,c,d){return Zu(2,arguments,this),this},n.set=function(o,u,c){return u.duration=0,u.parent=this,ju(u).repeatDelay||(u.repeat=0),u.immediateRender=!!u.immediateRender,new Ln(o,u,ra(this,c),1),this},n.call=function(o,u,c){return Ba(this,Ln.delayedCall(0,o,u),c)},n.staggerTo=function(o,u,c,d,p,m,g){return c.duration=u,c.stagger=c.stagger||d,c.onComplete=m,c.onCompleteParams=g,c.parent=this,new Ln(o,c,ra(this,p)),this},n.staggerFrom=function(o,u,c,d,p,m,g){return c.runBackwards=1,ju(c).immediateRender=Mi(c.immediateRender),this.staggerTo(o,u,c,d,p,m,g)},n.staggerFromTo=function(o,u,c,d,p,m,g,_){return d.startAt=c,ju(d).immediateRender=Mi(d.immediateRender),this.staggerTo(o,u,d,p,m,g,_)},n.render=function(o,u,c){var d=this._time,p=this._dirty?this.totalDuration():this._tDur,m=this._dur,g=o<=0?0:_n(o),_=this._zTime<0!=o<0&&(this._initted||!m),v,x,E,M,S,b,A,O,w,I,F,T;if(this!==vn&&g>p&&o>=0&&(g=p),g!==this._tTime||c||_){if(d!==this._time&&m&&(g+=this._time-d,o+=this._time-d),v=g,w=this._start,O=this._ts,b=!O,_&&(m||(d=this._zTime),(o||!u)&&(this._zTime=o)),this._repeat){if(F=this._yoyo,S=m+this._rDelay,this._repeat<-1&&o<0)return this.totalTime(S*100+o,u,c);if(v=_n(g%S),g===p?(M=this._repeat,v=m):(I=_n(g/S),M=~~I,M&&M===I&&(v=m,M--),v>m&&(v=m)),I=Ul(this._tTime,S),!d&&this._tTime&&I!==M&&this._tTime-I*S-this._dur<=0&&(I=M),F&&M&1&&(v=m-v,T=1),M!==I&&!this._lock){var N=F&&I&1,z=N===(F&&M&1);if(M<I&&(N=!N),d=N?0:g%m?m:g,this._lock=1,this.render(d||(T?0:_n(M*S)),u,!m)._lock=0,this._tTime=g,!u&&this.parent&&Vi(this,"onRepeat"),this.vars.repeatRefresh&&!T&&(this.invalidate()._lock=1,I=M),d&&d!==this._time||b!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(m=this._dur,p=this._tDur,z&&(this._lock=2,d=N?m:-1e-4,this.render(d,!0),this.vars.repeatRefresh&&!T&&this.invalidate()),this._lock=0,!this._ts&&!b)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(A=HD(this,_n(d),_n(v)),A&&(g-=v-(v=A._start))),this._tTime=g,this._time=v,this._act=!!O,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=o,d=0),!d&&g&&m&&!u&&!I&&(Vi(this,"onStart"),this._tTime!==g))return this;if(v>=d&&o>=0)for(x=this._first;x;){if(E=x._next,(x._act||v>=x._start)&&x._ts&&A!==x){if(x.parent!==this)return this.render(o,u,c);if(x.render(x._ts>0?(v-x._start)*x._ts:(x._dirty?x.totalDuration():x._tDur)+(v-x._start)*x._ts,u,c),v!==this._time||!this._ts&&!b){A=0,E&&(g+=this._zTime=-an);break}}x=E}else{x=this._last;for(var B=o<0?o:v;x;){if(E=x._prev,(x._act||B<=x._end)&&x._ts&&A!==x){if(x.parent!==this)return this.render(o,u,c);if(x.render(x._ts>0?(B-x._start)*x._ts:(x._dirty?x.totalDuration():x._tDur)+(B-x._start)*x._ts,u,c||ei&&Wg(x)),v!==this._time||!this._ts&&!b){A=0,E&&(g+=this._zTime=B?-an:an);break}}x=E}}if(A&&!u&&(this.pause(),A.render(v>=d?0:-an)._zTime=v>=d?1:-1,this._ts))return this._start=w,Yd(this),this.render(o,u,c);this._onUpdate&&!u&&Vi(this,"onUpdate",!0),(g===p&&this._tTime>=this.totalDuration()||!g&&d)&&(w===this._start||Math.abs(O)!==Math.abs(this._ts))&&(this._lock||((o||!m)&&(g===p&&this._ts>0||!g&&this._ts<0)&&xs(this,1),!u&&!(o<0&&!d)&&(g||d||!p)&&(Vi(this,g===p&&o>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(g<p&&this.timeScale()>0)&&this._prom())))}return this},n.add=function(o,u){var c=this;if(Ar(u)||(u=ra(this,u,o)),!(o instanceof oc)){if(ri(o))return o.forEach(function(d){return c.add(d,u)}),this;if(Xn(o))return this.addLabel(o,u);if(bn(o))o=Ln.delayedCall(0,o);else return this}return this!==o?Ba(this,o,u):this},n.getChildren=function(o,u,c,d){o===void 0&&(o=!0),u===void 0&&(u=!0),c===void 0&&(c=!0),d===void 0&&(d=-oa);for(var p=[],m=this._first;m;)m._start>=d&&(m instanceof Ln?u&&p.push(m):(c&&p.push(m),o&&p.push.apply(p,m.getChildren(!0,u,c)))),m=m._next;return p},n.getById=function(o){for(var u=this.getChildren(1,1,1),c=u.length;c--;)if(u[c].vars.id===o)return u[c]},n.remove=function(o){return Xn(o)?this.removeLabel(o):bn(o)?this.killTweensOf(o):(o.parent===this&&Wd(this,o),o===this._recent&&(this._recent=this._last),no(this))},n.totalTime=function(o,u){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=_n(Gi.time-(this._ts>0?o/this._ts:(this.totalDuration()-o)/-this._ts))),s.prototype.totalTime.call(this,o,u),this._forcing=0,this):this._tTime},n.addLabel=function(o,u){return this.labels[o]=ra(this,u),this},n.removeLabel=function(o){return delete this.labels[o],this},n.addPause=function(o,u,c){var d=Ln.delayedCall(0,u||ac,c);return d.data="isPause",this._hasPause=1,Ba(this,d,ra(this,o))},n.removePause=function(o){var u=this._first;for(o=ra(this,o);u;)u._start===o&&u.data==="isPause"&&xs(u),u=u._next},n.killTweensOf=function(o,u,c){for(var d=this.getTweensOf(o,c),p=d.length;p--;)ds!==d[p]&&d[p].kill(o,u);return this},n.getTweensOf=function(o,u){for(var c=[],d=la(o),p=this._first,m=Ar(u),g;p;)p instanceof Ln?UD(p._targets,d)&&(m?(!ds||p._initted&&p._ts)&&p.globalTime(0)<=u&&p.globalTime(p.totalDuration())>u:!u||p.isActive())&&c.push(p):(g=p.getTweensOf(d,u)).length&&c.push.apply(c,g),p=p._next;return c},n.tweenTo=function(o,u){u=u||{};var c=this,d=ra(c,o),p=u,m=p.startAt,g=p.onStart,_=p.onStartParams,v=p.immediateRender,x,E=Ln.to(c,Wi({ease:u.ease||"none",lazy:!1,immediateRender:!1,time:d,overwrite:"auto",duration:u.duration||Math.abs((d-(m&&"time"in m?m.time:c._time))/c.timeScale())||an,onStart:function(){if(c.pause(),!x){var S=u.duration||Math.abs((d-(m&&"time"in m?m.time:c._time))/c.timeScale());E._dur!==S&&Ol(E,S,0,1).render(E._time,!0,!0),x=1}g&&g.apply(E,_||[])}},u));return v?E.render(0):E},n.tweenFromTo=function(o,u,c){return this.tweenTo(u,Wi({startAt:{time:ra(this,o)}},c))},n.recent=function(){return this._recent},n.nextLabel=function(o){return o===void 0&&(o=this._time),yM(this,ra(this,o))},n.previousLabel=function(o){return o===void 0&&(o=this._time),yM(this,ra(this,o),1)},n.currentLabel=function(o){return arguments.length?this.seek(o,!0):this.previousLabel(this._time+an)},n.shiftChildren=function(o,u,c){c===void 0&&(c=0);var d=this._first,p=this.labels,m;for(o=_n(o);d;)d._start>=c&&(d._start+=o,d._end+=o),d=d._next;if(u)for(m in p)p[m]>=c&&(p[m]+=o);return no(this)},n.invalidate=function(o){var u=this._first;for(this._lock=0;u;)u.invalidate(o),u=u._next;return s.prototype.invalidate.call(this,o)},n.clear=function(o){o===void 0&&(o=!0);for(var u=this._first,c;u;)c=u._next,this.remove(u),u=c;return this._dp&&(this._time=this._tTime=this._pTime=0),o&&(this.labels={}),no(this)},n.totalDuration=function(o){var u=0,c=this,d=c._last,p=oa,m,g,_;if(arguments.length)return c.timeScale((c._repeat<0?c.duration():c.totalDuration())/(c.reversed()?-o:o));if(c._dirty){for(_=c.parent;d;)m=d._prev,d._dirty&&d.totalDuration(),g=d._start,g>p&&c._sort&&d._ts&&!c._lock?(c._lock=1,Ba(c,d,g-d._delay,1)._lock=0):p=g,g<0&&d._ts&&(u-=g,(!_&&!c._dp||_&&_.smoothChildTiming)&&(c._start+=_n(g/c._ts),c._time-=g,c._tTime-=g),c.shiftChildren(-g,!1,-1/0),p=0),d._end>u&&d._ts&&(u=d._end),d=m;Ol(c,c===vn&&c._time>u?c._time:u,1,1),c._dirty=0}return c._tDur},e.updateRoot=function(o){if(vn._ts&&(KE(vn,Fd(o,vn)),jE=Gi.frame),Gi.frame>=_M){_M+=Xi.autoSleep||120;var u=vn._first;if((!u||!u._ts)&&Xi.autoSleep&&Gi._listeners.length<2){for(;u&&!u._ts;)u=u._next;u||Gi.sleep()}}},e})(oc);Wi(vi.prototype,{_lock:0,_hasPause:0,_forcing:0});var iL=function(e,n,a,o,u,c,d){var p=new bi(this._pt,e,n,0,1,y1,null,u),m=0,g=0,_,v,x,E,M,S,b,A;for(p.b=a,p.e=o,a+="",o+="",(b=~o.indexOf("random("))&&(o=rc(o)),c&&(A=[a,o],c(A,e,n),a=A[0],o=A[1]),v=a.match(t0)||[];_=t0.exec(o);)E=_[0],M=o.substring(m,_.index),x?x=(x+1)%5:M.substr(-5)==="rgba("&&(x=1),E!==v[g++]&&(S=parseFloat(v[g-1])||0,p._pt={_next:p._pt,p:M||g===1?M:",",s:S,c:E.charAt(1)==="="?El(S,E)-S:parseFloat(E)-S,m:x&&x<4?Math.round:0},m=t0.lastIndex);return p.c=m<o.length?o.substring(m,o.length):"",p.fp=d,(XE.test(o)||b)&&(p.e=0),this._pt=p,p},Yg=function(e,n,a,o,u,c,d,p,m,g){bn(o)&&(o=o(u||0,e,c));var _=e[n],v=a!=="get"?a:bn(_)?m?e[n.indexOf("set")||!bn(e["get"+n.substr(3)])?n:"get"+n.substr(3)](m):e[n]():_,x=bn(_)?m?lL:x1:Zg,E;if(Xn(o)&&(~o.indexOf("random(")&&(o=rc(o)),o.charAt(1)==="="&&(E=El(v,o)+(ai(v)||0),(E||E===0)&&(o=E))),!g||v!==o||dg)return!isNaN(v*o)&&o!==""?(E=new bi(this._pt,e,n,+v||0,o-(v||0),typeof _=="boolean"?cL:S1,0,x),m&&(E.fp=m),d&&E.modifier(d,this,e),this._pt=E):(!_&&!(n in e)&&Vg(n,o),iL.call(this,e,n,v,o,x,p||Xi.stringFilter,m))},aL=function(e,n,a,o,u){if(bn(e)&&(e=Ku(e,u,n,a,o)),!Wa(e)||e.style&&e.nodeType||ri(e)||VE(e))return Xn(e)?Ku(e,u,n,a,o):e;var c={},d;for(d in e)c[d]=Ku(e[d],u,n,a,o);return c},_1=function(e,n,a,o,u,c){var d,p,m,g;if(Bi[e]&&(d=new Bi[e]).init(u,d.rawVars?n[e]:aL(n[e],o,u,c,a),a,o,c)!==!1&&(a._pt=p=new bi(a._pt,u,e,0,1,d.render,d,0,d.priority),a!==Sl))for(m=a._ptLookup[a._targets.indexOf(u)],g=d._props.length;g--;)m[d._props[g]]=p;return d},ds,dg,jg=function s(e,n,a){var o=e.vars,u=o.ease,c=o.startAt,d=o.immediateRender,p=o.lazy,m=o.onUpdate,g=o.runBackwards,_=o.yoyoEase,v=o.keyframes,x=o.autoRevert,E=e._dur,M=e._startAt,S=e._targets,b=e.parent,A=b&&b.data==="nested"?b.vars.targets:S,O=e._overwrite==="auto"&&!zg,w=e.timeline,I=o.easeReverse||_,F,T,N,z,B,q,Q,ae,G,$,V,k,se;if(w&&(!v||!u)&&(u="none"),e._ease=io(u,nc.ease),e._rEase=I&&(io(I)||e._ease),e._from=!w&&!!o.runBackwards,e._from&&(e.ratio=1),!w||v&&!o.stagger){if(ae=S[0]?to(S[0]).harness:0,k=ae&&o[ae.prop],F=Id(o,kg),M&&(M._zTime<0&&M.progress(1),n<0&&g&&d&&!x?M.render(-1,!0):M.revert(g&&E?Ed:DD),M._lazy=0),c){if(xs(e._startAt=Ln.set(S,Wi({data:"isStart",overwrite:!1,parent:b,immediateRender:!0,lazy:!M&&Mi(p),startAt:null,delay:0,onUpdate:m&&function(){return Vi(e,"onUpdate")},stagger:0},c))),e._startAt._dp=0,e._startAt._sat=e,n<0&&(ei||!d&&!x)&&e._startAt.revert(Ed),d&&E&&n<=0&&a<=0){n&&(e._zTime=n);return}}else if(g&&E&&!M){if(n&&(d=!1),N=Wi({overwrite:!1,data:"isFromStart",lazy:d&&!M&&Mi(p),immediateRender:d,stagger:0,parent:b},F),k&&(N[ae.prop]=k),xs(e._startAt=Ln.set(S,N)),e._startAt._dp=0,e._startAt._sat=e,n<0&&(ei?e._startAt.revert(Ed):e._startAt.render(-1,!0)),e._zTime=n,!d)s(e._startAt,an,an);else if(!n)return}for(e._pt=e._ptCache=0,p=E&&Mi(p)||p&&!E,T=0;T<S.length;T++){if(B=S[T],Q=B._gsap||qg(S)[T]._gsap,e._ptLookup[T]=$={},og[Q.id]&&ms.length&&Pd(),V=A===S?T:A.indexOf(B),ae&&(G=new ae).init(B,k||F,e,V,A)!==!1&&(e._pt=z=new bi(e._pt,B,G.name,0,1,G.render,G,0,G.priority),G._props.forEach(function(ne){$[ne]=z}),G.priority&&(q=1)),!ae||k)for(N in F)Bi[N]&&(G=_1(N,F,e,V,B,A))?G.priority&&(q=1):$[N]=z=Yg.call(e,B,N,"get",F[N],V,A,0,o.stringFilter);e._op&&e._op[T]&&e.kill(B,e._op[T]),O&&e._pt&&(ds=e,vn.killTweensOf(B,$,e.globalTime(n)),se=!e.parent,ds=0),e._pt&&p&&(og[Q.id]=1)}q&&M1(e),e._onInit&&e._onInit(e)}e._onUpdate=m,e._initted=(!e._op||e._pt)&&!se,v&&n<=0&&w.render(oa,!0,!0)},rL=function(e,n,a,o,u,c,d,p){var m=(e._pt&&e._ptCache||(e._ptCache={}))[n],g,_,v,x;if(!m)for(m=e._ptCache[n]=[],v=e._ptLookup,x=e._targets.length;x--;){if(g=v[x][n],g&&g.d&&g.d._pt)for(g=g.d._pt;g&&g.p!==n&&g.fp!==n;)g=g._next;if(!g)return dg=1,e.vars[n]="+=0",jg(e,d),dg=0,p?ic(n+" not eligible for reset. Try splitting into individual properties"):1;m.push(g)}for(x=m.length;x--;)_=m[x],g=_._pt||_,g.s=(o||o===0)&&!u?o:g.s+(o||0)+c*g.c,g.c=a-g.s,_.e&&(_.e=An(a)+ai(_.e)),_.b&&(_.b=g.s+ai(_.b))},sL=function(e,n){var a=e[0]?to(e[0]).harness:0,o=a&&a.aliases,u,c,d,p;if(!o)return n;u=Ll({},n);for(c in o)if(c in u)for(p=o[c].split(","),d=p.length;d--;)u[p[d]]=u[c];return u},oL=function(e,n,a,o){var u=n.ease||o||"power1.inOut",c,d;if(ri(n))d=a[e]||(a[e]=[]),n.forEach(function(p,m){return d.push({t:m/(n.length-1)*100,v:p,e:u})});else for(c in n)d=a[c]||(a[c]=[]),c==="ease"||d.push({t:parseFloat(e),v:n[c],e:u})},Ku=function(e,n,a,o,u){return bn(e)?e.call(n,a,o,u):Xn(e)&&~e.indexOf("random(")?rc(e):e},Bd=Xg+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",v1={};Ei(Bd+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return v1[s]=1});Bd=Bd.split(",");var Ln=(function(s){HE(e,s);function e(a,o,u,c){var d;typeof o=="number"&&(u.duration=o,o=u,u=null),d=s.call(this,c?o:ju(o))||this;var p=d.vars,m=p.duration,g=p.delay,_=p.immediateRender,v=p.stagger,x=p.overwrite,E=p.keyframes,M=p.defaults,S=p.scrollTrigger,b=o.parent||vn,A=(ri(a)||VE(a)?Ar(a[0]):"length"in o)?[a]:la(a),O,w,I,F,T,N,z,B;if(d._targets=A.length?qg(A):ic("GSAP target "+a+" not found. https://gsap.com",!Xi.nullTargetWarn)||[],d._ptLookup=[],d._overwrite=x,E||v||hd(m)||hd(g)){o=d.vars;var q=o.easeReverse||o.yoyoEase;if(O=d.timeline=new vi({data:"nested",defaults:M||{},targets:b&&b.data==="nested"?b.vars.targets:A}),O.kill(),O.parent=O._dp=pr(d),O._start=0,v||hd(m)||hd(g)){if(F=A.length,z=v&&r1(v),Wa(v))for(T in v)~Bd.indexOf(T)&&(B||(B={}),B[T]=v[T]);for(w=0;w<F;w++)I=Id(o,v1),I.stagger=0,q&&(I.easeReverse=q),B&&Ll(I,B),N=A[w],I.duration=+Ku(m,pr(d),w,N,A),I.delay=(+Ku(g,pr(d),w,N,A)||0)-d._delay,!v&&F===1&&I.delay&&(d._delay=g=I.delay,d._start+=g,I.delay=0),O.to(N,I,z?z(w,N,A):0),O._ease=Ht.none;O.duration()?m=g=0:d.timeline=0}else if(E){ju(Wi(O.vars.defaults,{ease:"none"})),O._ease=io(E.ease||o.ease||"none");var Q=0,ae,G,$;if(ri(E))E.forEach(function(V){return O.to(A,V,">")}),O.duration();else{I={};for(T in E)T==="ease"||T==="easeEach"||oL(T,E[T],I,E.easeEach);for(T in I)for(ae=I[T].sort(function(V,k){return V.t-k.t}),Q=0,w=0;w<ae.length;w++)G=ae[w],$={ease:G.e,duration:(G.t-(w?ae[w-1].t:0))/100*m},$[T]=G.v,O.to(A,$,Q),Q+=$.duration;O.duration()<m&&O.to({},{duration:m-O.duration()})}}m||d.duration(m=O.duration())}else d.timeline=0;return x===!0&&!zg&&(ds=pr(d),vn.killTweensOf(A),ds=0),Ba(b,pr(d),u),o.reversed&&d.reverse(),o.paused&&d.paused(!0),(_||!m&&!E&&d._start===_n(b._time)&&Mi(_)&&FD(pr(d))&&b.data!=="nested")&&(d._tTime=-an,d.render(Math.max(0,-g)||0)),S&&t1(pr(d),S),d}var n=e.prototype;return n.render=function(o,u,c){var d=this._time,p=this._tDur,m=this._dur,g=o<0,_=o>p-an&&!g?p:o<an?0:o,v,x,E,M,S,b,A,O;if(!m)BD(this,o,u,c);else if(_!==this._tTime||!o||c||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==g||this._lazy){if(v=_,O=this.timeline,this._repeat){if(M=m+this._rDelay,this._repeat<-1&&g)return this.totalTime(M*100+o,u,c);if(v=_n(_%M),_===p?(E=this._repeat,v=m):(S=_n(_/M),E=~~S,E&&E===S?(v=m,E--):v>m&&(v=m)),b=this._yoyo&&E&1,b&&(v=m-v),S=Ul(this._tTime,M),v===d&&!c&&this._initted&&E===S)return this._tTime=_,this;E!==S&&this.vars.repeatRefresh&&!b&&!this._lock&&v!==M&&this._initted&&(this._lock=c=1,this.render(_n(M*E),!0).invalidate()._lock=0)}if(!this._initted){if(n1(this,g?o:v,c,u,_))return this._tTime=0,this;if(d!==this._time&&!(c&&this.vars.repeatRefresh&&E!==S))return this;if(m!==this._dur)return this.render(o,u,c)}if(this._rEase){var w=v<d;if(w!==this._inv){var I=w?d:m-d;this._inv=w,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=d,this._invRecip=I?(w?-1:1)/I:0,this._invScale=w?-this.ratio:1-this.ratio,this._invEase=w?this._rEase:this._ease}this.ratio=A=this._invRatio+this._invScale*this._invEase((v-this._invTime)*this._invRecip)}else this.ratio=A=this._ease(v/m);if(this._from&&(this.ratio=A=1-A),this._tTime=_,this._time=v,!this._act&&this._ts&&(this._act=1,this._lazy=0),!d&&_&&!u&&!S&&(Vi(this,"onStart"),this._tTime!==_))return this;for(x=this._pt;x;)x.r(A,x.d),x=x._next;O&&O.render(o<0?o:O._dur*O._ease(v/this._dur),u,c)||this._startAt&&(this._zTime=o),this._onUpdate&&!u&&(g&&lg(this,o,u,c),Vi(this,"onUpdate")),this._repeat&&E!==S&&this.vars.onRepeat&&!u&&this.parent&&Vi(this,"onRepeat"),(_===this._tDur||!_)&&this._tTime===_&&(g&&!this._onUpdate&&lg(this,o,!0,!0),(o||!m)&&(_===this._tDur&&this._ts>0||!_&&this._ts<0)&&xs(this,1),!u&&!(g&&!d)&&(_||d||b)&&(Vi(this,_===p?"onComplete":"onReverseComplete",!0),this._prom&&!(_<p&&this.timeScale()>0)&&this._prom()))}return this},n.targets=function(){return this._targets},n.invalidate=function(o){return(!o||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(o),s.prototype.invalidate.call(this,o)},n.resetTo=function(o,u,c,d,p){sc||Gi.wake(),this._ts||this.play();var m=Math.min(this._dur,(this._dp._time-this._start)*this._ts),g;return this._initted||jg(this,m),g=this._ease(m/this._dur),rL(this,o,u,c,d,g,m,p)?this.resetTo(o,u,c,d,1):(jd(this,0),this.parent||$E(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},n.kill=function(o,u){if(u===void 0&&(u="all"),!o&&(!u||u==="all"))return this._lazy=this._pt=0,this.parent?ku(this):this.scrollTrigger&&this.scrollTrigger.kill(!!ei),this;if(this.timeline){var c=this.timeline.totalDuration();return this.timeline.killTweensOf(o,u,ds&&ds.vars.overwrite!==!0)._first||ku(this),this.parent&&c!==this.timeline.totalDuration()&&Ol(this,this._dur*this.timeline._tDur/c,0,1),this}var d=this._targets,p=o?la(o):d,m=this._ptLookup,g=this._pt,_,v,x,E,M,S,b;if((!u||u==="all")&&PD(d,p))return u==="all"&&(this._pt=0),ku(this);for(_=this._op=this._op||[],u!=="all"&&(Xn(u)&&(M={},Ei(u,function(A){return M[A]=1}),u=M),u=sL(d,u)),b=d.length;b--;)if(~p.indexOf(d[b])){v=m[b],u==="all"?(_[b]=u,E=v,x={}):(x=_[b]=_[b]||{},E=u);for(M in E)S=v&&v[M],S&&((!("kill"in S.d)||S.d.kill(M)===!0)&&Wd(this,S,"_pt"),delete v[M]),x!=="all"&&(x[M]=1)}return this._initted&&!this._pt&&g&&ku(this),this},e.to=function(o,u){return new e(o,u,arguments[2])},e.from=function(o,u){return Zu(1,arguments)},e.delayedCall=function(o,u,c,d){return new e(u,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:o,onComplete:u,onReverseComplete:u,onCompleteParams:c,onReverseCompleteParams:c,callbackScope:d})},e.fromTo=function(o,u,c){return Zu(2,arguments)},e.set=function(o,u){return u.duration=0,u.repeatDelay||(u.repeat=0),new e(o,u)},e.killTweensOf=function(o,u,c){return vn.killTweensOf(o,u,c)},e})(oc);Wi(Ln.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Ei("staggerTo,staggerFrom,staggerFromTo",function(s){Ln[s]=function(){var e=new vi,n=ug.call(arguments,0);return n.splice(s==="staggerFromTo"?5:4,0,0),e[s].apply(e,n)}});var Zg=function(e,n,a){return e[n]=a},x1=function(e,n,a){return e[n](a)},lL=function(e,n,a,o){return e[n](o.fp,a)},uL=function(e,n,a){return e.setAttribute(n,a)},Kg=function(e,n){return bn(e[n])?x1:Bg(e[n])&&e.setAttribute?uL:Zg},S1=function(e,n){return n.set(n.t,n.p,Math.round((n.s+n.c*e)*1e6)/1e6,n)},cL=function(e,n){return n.set(n.t,n.p,!!(n.s+n.c*e),n)},y1=function(e,n){var a=n._pt,o="";if(!e&&n.b)o=n.b;else if(e===1&&n.e)o=n.e;else{for(;a;)o=a.p+(a.m?a.m(a.s+a.c*e):Math.round((a.s+a.c*e)*1e4)/1e4)+o,a=a._next;o+=n.c}n.set(n.t,n.p,o,n)},Qg=function(e,n){for(var a=n._pt;a;)a.r(e,a.d),a=a._next},fL=function(e,n,a,o){for(var u=this._pt,c;u;)c=u._next,u.p===o&&u.modifier(e,n,a),u=c},dL=function(e){for(var n=this._pt,a,o;n;)o=n._next,n.p===e&&!n.op||n.op===e?Wd(this,n,"_pt"):n.dep||(a=1),n=o;return!a},hL=function(e,n,a,o){o.mSet(e,n,o.m.call(o.tween,a,o.mt),o)},M1=function(e){for(var n=e._pt,a,o,u,c;n;){for(a=n._next,o=u;o&&o.pr>n.pr;)o=o._next;(n._prev=o?o._prev:c)?n._prev._next=n:u=n,(n._next=o)?o._prev=n:c=n,n=a}e._pt=u},bi=(function(){function s(n,a,o,u,c,d,p,m,g){this.t=a,this.s=u,this.c=c,this.p=o,this.r=d||S1,this.d=p||this,this.set=m||Zg,this.pr=g||0,this._next=n,n&&(n._prev=this)}var e=s.prototype;return e.modifier=function(a,o,u){this.mSet=this.mSet||this.set,this.set=hL,this.m=a,this.mt=u,this.tween=o},s})();Ei(Xg+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return kg[s]=1});qi.TweenMax=qi.TweenLite=Ln;qi.TimelineLite=qi.TimelineMax=vi;vn=new vi({sortChildren:!1,defaults:nc,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Xi.stringFilter=p1;var ao=[],Td={},pL=[],EM=0,mL=0,s0=function(e){return(Td[e]||pL).map(function(n){return n()})},lc=function(){var e=Date.now(),n=[];e-EM>2&&(s0("matchMediaInit"),ao.forEach(function(a){var o=a.queries,u=a.conditions,c,d,p,m;for(d in o)c=Ia.matchMedia(o[d]).matches,c&&(p=1),c!==u[d]&&(u[d]=c,m=1);m&&(a.revert(),p&&n.push(a))}),s0("matchMediaRevert"),n.forEach(function(a){return a.onMatch(a,function(o){return a.add(null,o)})}),EM=e,s0("matchMedia"))},E1=(function(){function s(n,a){this.selector=a&&cg(a),this.data=[],this._r=[],this.isReverted=!1,this.id=mL++,n&&this.add(n)}var e=s.prototype;return e.add=function(a,o,u){bn(a)&&(u=o,o=a,a=bn);var c=this,d=function(){var m=dn,g=c.selector,_;return m&&m!==c&&m.data.push(c),u&&(c.selector=cg(u)),dn=c,_=o.apply(c,arguments),bn(_)&&c._r.push(_),dn=m,c.selector=g,c.isReverted=!1,_};return c.last=d,a===bn?d(c,function(p){return c.add(null,p)}):a?c[a]=d:d},e.ignore=function(a){var o=dn;dn=null,a(this),dn=o},e.getTweens=function(){var a=[];return this.data.forEach(function(o){return o instanceof s?a.push.apply(a,o.getTweens()):o instanceof Ln&&!(o.parent&&o.parent.data==="nested")&&a.push(o)}),a},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(a,o){var u=this;if(a?(function(){for(var d=u.getTweens(),p=u.data.length,m;p--;)m=u.data[p],m.data==="isFlip"&&(m.revert(),m.getChildren(!0,!0,!1).forEach(function(g){return d.splice(d.indexOf(g),1)}));for(d.map(function(g){return{g:g._dur||g._delay||g._sat&&!g._sat.vars.immediateRender?g.globalTime(0):-1/0,t:g}}).sort(function(g,_){return _.g-g.g||-1/0}).forEach(function(g){return g.t.revert(a)}),p=u.data.length;p--;)m=u.data[p],m instanceof vi?m.data!=="nested"&&(m.scrollTrigger&&m.scrollTrigger.revert(),m.kill()):!(m instanceof Ln)&&m.revert&&m.revert(a);u._r.forEach(function(g){return g(a,u)}),u.isReverted=!0})():this.data.forEach(function(d){return d.kill&&d.kill()}),this.clear(),o){for(var c=ao.length;c--;)ao[c].id===this.id&&ao.splice(c,1);this._mqs&&this._mqs.forEach(function(d){return d.removeListener?d.removeListener(lc):d.removeEventListener("change",lc)}),this._mqs=null}},e.revert=function(a){this.kill(a||{})},s})(),gL=(function(){function s(n){this.contexts=[],this.scope=n,dn&&dn.data.push(this)}var e=s.prototype;return e.add=function(a,o,u){Wa(a)||(a={matches:a});var c=new E1(0,u||this.scope),d=c.conditions={},p,m,g;dn&&!c.selector&&(c.selector=dn.selector),this.contexts.push(c),o=c.add("onMatch",o),c.queries=a;for(m in a)m==="all"?g=1:(p=Ia.matchMedia(a[m]),p&&(ao.indexOf(c)<0&&ao.push(c),(d[m]=p.matches)&&(g=1),p.addListener?p.addListener(lc):p.addEventListener("change",lc),(c._mqs||(c._mqs=[])).push(p)));return g&&o(c,function(_){return c.add(null,_)}),this},e.revert=function(a){this.kill(a||{})},e.kill=function(a){this.contexts.forEach(function(o){return o.kill(a,!0)})},s})(),Hd={registerPlugin:function(){for(var e=arguments.length,n=new Array(e),a=0;a<e;a++)n[a]=arguments[a];n.forEach(function(o){return f1(o)})},timeline:function(e){return new vi(e)},getTweensOf:function(e,n){return vn.getTweensOf(e,n)},getProperty:function(e,n,a,o){Xn(e)&&(e=la(e)[0]);var u=to(e||{}).get,c=a?JE:QE;return a==="native"&&(a=""),e&&(n?c((Bi[n]&&Bi[n].get||u)(e,n,a,o)):function(d,p,m){return c((Bi[d]&&Bi[d].get||u)(e,d,p,m))})},quickSetter:function(e,n,a){if(e=la(e),e.length>1){var o=e.map(function(g){return Ai.quickSetter(g,n,a)}),u=o.length;return function(g){for(var _=u;_--;)o[_](g)}}e=e[0]||{};var c=Bi[n],d=to(e),p=d.harness&&(d.harness.aliases||{})[n]||n,m=c?function(g){var _=new c;Sl._pt=0,_.init(e,a?g+a:g,Sl,0,[e]),_.render(1,_),Sl._pt&&Qg(1,Sl)}:d.set(e,p);return c?m:function(g){return m(e,p,a?g+a:g,d,1)}},quickTo:function(e,n,a){var o,u=Ai.to(e,Wi((o={},o[n]="+=0.1",o.paused=!0,o.stagger=0,o),a||{})),c=function(p,m,g){return u.resetTo(n,p,m,g)};return c.tween=u,c},isTweening:function(e){return vn.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=io(e.ease,nc.ease)),vM(nc,e||{})},config:function(e){return vM(Xi,e||{})},registerEffect:function(e){var n=e.name,a=e.effect,o=e.plugins,u=e.defaults,c=e.extendTimeline;(o||"").split(",").forEach(function(d){return d&&!Bi[d]&&!qi[d]&&ic(n+" effect requires "+d+" plugin.")}),n0[n]=function(d,p,m){return a(la(d),Wi(p||{},u),m)},c&&(vi.prototype[n]=function(d,p,m){return this.add(n0[n](d,Wa(p)?p:(m=p)&&{},this),m)})},registerEase:function(e,n){Ht[e]=io(n)},parseEase:function(e,n){return arguments.length?io(e,n):Ht},getById:function(e){return vn.getById(e)},exportRoot:function(e,n){e===void 0&&(e={});var a=new vi(e),o,u;for(a.smoothChildTiming=Mi(e.smoothChildTiming),vn.remove(a),a._dp=0,a._time=a._tTime=vn._time,o=vn._first;o;)u=o._next,(n||!(!o._dur&&o instanceof Ln&&o.vars.onComplete===o._targets[0]))&&Ba(a,o,o._start-o._delay),o=u;return Ba(vn,a,0),a},context:function(e,n){return e?new E1(e,n):dn},matchMedia:function(e){return new gL(e)},matchMediaRefresh:function(){return ao.forEach(function(e){var n=e.conditions,a,o;for(o in n)n[o]&&(n[o]=!1,a=1);a&&e.revert()})||lc()},addEventListener:function(e,n){var a=Td[e]||(Td[e]=[]);~a.indexOf(n)||a.push(n)},removeEventListener:function(e,n){var a=Td[e],o=a&&a.indexOf(n);o>=0&&a.splice(o,1)},utils:{wrap:YD,wrapYoyo:jD,distribute:r1,random:o1,snap:s1,normalize:WD,getUnit:ai,clamp:VD,splitColor:d1,toArray:la,selector:cg,mapRange:u1,pipe:XD,unitize:qD,interpolate:ZD,shuffle:a1},install:WE,effects:n0,ticker:Gi,updateRoot:vi.updateRoot,plugins:Bi,globalTimeline:vn,core:{PropTween:bi,globals:YE,Tween:Ln,Timeline:vi,Animation:oc,getCache:to,_removeLinkedListItem:Wd,reverting:function(){return ei},context:function(e){return e&&dn&&(dn.data.push(e),e._ctx=dn),dn},suppressOverwrites:function(e){return zg=e}}};Ei("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return Hd[s]=Ln[s]});Gi.add(vi.updateRoot);Sl=Hd.to({},{duration:0});var _L=function(e,n){for(var a=e._pt;a&&a.p!==n&&a.op!==n&&a.fp!==n;)a=a._next;return a},vL=function(e,n){var a=e._targets,o,u,c;for(o in n)for(u=a.length;u--;)c=e._ptLookup[u][o],c&&(c=c.d)&&(c._pt&&(c=_L(c,o)),c&&c.modifier&&c.modifier(n[o],e,a[u],o))},o0=function(e,n){return{name:e,headless:1,rawVars:1,init:function(o,u,c){c._onInit=function(d){var p,m;if(Xn(u)&&(p={},Ei(u,function(g){return p[g]=1}),u=p),n){p={};for(m in u)p[m]=n(u[m]);u=p}vL(d,u)}}}},Ai=Hd.registerPlugin({name:"attr",init:function(e,n,a,o,u){var c,d,p;this.tween=a;for(c in n)p=e.getAttribute(c)||"",d=this.add(e,"setAttribute",(p||0)+"",n[c],o,u,0,0,c),d.op=c,d.b=p,this._props.push(c)},render:function(e,n){for(var a=n._pt;a;)ei?a.set(a.t,a.p,a.b,a):a.r(e,a.d),a=a._next}},{name:"endArray",headless:1,init:function(e,n){for(var a=n.length;a--;)this.add(e,a,e[a]||0,n[a],0,0,0,0,0,1)}},o0("roundProps",fg),o0("modifiers"),o0("snap",s1))||Hd;Ln.version=vi.version=Ai.version="3.15.1";qE=1;Hg()&&Pl();Ht.Power0;Ht.Power1;Ht.Power2;Ht.Power3;Ht.Power4;Ht.Linear;Ht.Quad;Ht.Cubic;Ht.Quart;Ht.Quint;Ht.Strong;Ht.Elastic;Ht.Back;Ht.SteppedEase;Ht.Bounce;Ht.Sine;Ht.Expo;Ht.Circ;var bM,hs,bl,Jg,eo,TM,$g,xL=function(){return typeof window<"u"},Rr={},Js=180/Math.PI,Tl=Math.PI/180,pl=Math.atan2,AM=1e8,e_=/([A-Z])/g,SL=/(left|right|width|margin|padding|x)/i,yL=/[\s,\(]\S/,Va={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},hg=function(e,n){return n.set(n.t,n.p,Math.round((n.s+n.c*e)*1e4)/1e4+n.u,n)},ML=function(e,n){return n.set(n.t,n.p,e===1?n.e:Math.round((n.s+n.c*e)*1e4)/1e4+n.u,n)},EL=function(e,n){return n.set(n.t,n.p,e?Math.round((n.s+n.c*e)*1e4)/1e4+n.u:n.b,n)},bL=function(e,n){return n.set(n.t,n.p,e===1?n.e:e?Math.round((n.s+n.c*e)*1e4)/1e4+n.u:n.b,n)},TL=function(e,n){var a=n.s+n.c*e;n.set(n.t,n.p,~~(a+(a<0?-.5:.5))+n.u,n)},b1=function(e,n){return n.set(n.t,n.p,e?n.e:n.b,n)},T1=function(e,n){return n.set(n.t,n.p,e!==1?n.b:n.e,n)},AL=function(e,n,a){return e.style[n]=a},RL=function(e,n,a){return e.style.setProperty(n,a)},CL=function(e,n,a){return e._gsap[n]=a},wL=function(e,n,a){return e._gsap.scaleX=e._gsap.scaleY=a},NL=function(e,n,a,o,u){var c=e._gsap;c.scaleX=c.scaleY=a,c.renderTransform(u,c)},DL=function(e,n,a,o,u){var c=e._gsap;c[n]=a,c.renderTransform(u,c)},xn="transform",Ti=xn+"Origin",LL=function s(e,n){var a=this,o=this.target,u=o.style,c=o._gsap;if(e in Rr&&u){if(this.tfm=this.tfm||{},e!=="transform")e=Va[e]||e,~e.indexOf(",")?e.split(",").forEach(function(d){return a.tfm[d]=mr(o,d)}):this.tfm[e]=c.x?c[e]:mr(o,e),e===Ti&&(this.tfm.zOrigin=c.zOrigin);else return Va.transform.split(",").forEach(function(d){return s.call(a,d,n)});if(this.props.indexOf(xn)>=0)return;c.svg&&(this.svgo=o.getAttribute("data-svg-origin"),this.props.push(Ti,n,"")),e=xn}(u||n)&&this.props.push(e,n,u[e])},A1=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},UL=function(){var e=this.props,n=this.target,a=n.style,o=n._gsap,u,c;for(u=0;u<e.length;u+=3)e[u+1]?e[u+1]===2?n[e[u]](e[u+2]):n[e[u]]=e[u+2]:e[u+2]?a[e[u]]=e[u+2]:a.removeProperty(e[u].substr(0,2)==="--"?e[u]:e[u].replace(e_,"-$1").toLowerCase());if(this.tfm){for(c in this.tfm)o[c]=this.tfm[c];o.svg&&(o.renderTransform(),n.setAttribute("data-svg-origin",this.svgo||"")),u=$g(),(!u||!u.isStart)&&!a[xn]&&(A1(a),o.zOrigin&&a[Ti]&&(a[Ti]+=" "+o.zOrigin+"px",o.zOrigin=0,o.renderTransform()),o.uncache=1)}},R1=function(e,n){var a={target:e,props:[],revert:UL,save:LL};return e._gsap||Ai.core.getCache(e),n&&e.style&&e.nodeType&&n.split(",").forEach(function(o){return a.save(o)}),a},C1,pg=function(e,n){var a=hs.createElementNS?hs.createElementNS((n||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):hs.createElement(e);return a&&a.style?a:hs.createElement(e)},ki=function s(e,n,a){var o=getComputedStyle(e);return o[n]||o.getPropertyValue(n.replace(e_,"-$1").toLowerCase())||o.getPropertyValue(n)||!a&&s(e,Il(n)||n,1)||""},RM="O,Moz,ms,Ms,Webkit".split(","),Il=function(e,n,a){var o=n||eo,u=o.style,c=5;if(e in u&&!a)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);c--&&!(RM[c]+e in u););return c<0?null:(c===3?"ms":c>=0?RM[c]:"")+e},mg=function(){xL()&&window.document&&(bM=window,hs=bM.document,bl=hs.documentElement,eo=pg("div")||{style:{}},pg("div"),xn=Il(xn),Ti=xn+"Origin",eo.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",C1=!!Il("perspective"),$g=Ai.core.reverting,Jg=1)},CM=function(e){var n=e.ownerSVGElement,a=pg("svg",n&&n.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),o=e.cloneNode(!0),u;o.style.display="block",a.appendChild(o),bl.appendChild(a);try{u=o.getBBox()}catch{}return a.removeChild(o),bl.removeChild(a),u},wM=function(e,n){for(var a=n.length;a--;)if(e.hasAttribute(n[a]))return e.getAttribute(n[a])},w1=function(e){var n,a;try{n=e.getBBox()}catch{n=CM(e),a=1}return n&&(n.width||n.height)||a||(n=CM(e)),n&&!n.width&&!n.x&&!n.y?{x:+wM(e,["x","cx","x1"])||0,y:+wM(e,["y","cy","y1"])||0,width:0,height:0}:n},N1=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&w1(e))},Ss=function(e,n){if(n){var a=e.style,o;n in Rr&&n!==Ti&&(n=xn),a.removeProperty?(o=n.substr(0,2),(o==="ms"||n.substr(0,6)==="webkit")&&(n="-"+n),a.removeProperty(o==="--"?n:n.replace(e_,"-$1").toLowerCase())):a.removeAttribute(n)}},ps=function(e,n,a,o,u,c){var d=new bi(e._pt,n,a,0,1,c?T1:b1);return e._pt=d,d.b=o,d.e=u,e._props.push(a),d},NM={deg:1,rad:1,turn:1},OL={grid:1,flex:1},ys=function s(e,n,a,o){var u=parseFloat(a)||0,c=(a+"").trim().substr((u+"").length)||"px",d=eo.style,p=SL.test(n),m=e.tagName.toLowerCase()==="svg",g=(m?"client":"offset")+(p?"Width":"Height"),_=100,v=o==="px",x=o==="%",E,M,S,b;if(o===c||!u||NM[o]||NM[c])return u;if(c!=="px"&&!v&&(u=s(e,n,a,"px")),b=e.getCTM&&N1(e),(x||c==="%")&&(Rr[n]||~n.indexOf("adius")))return E=b?e.getBBox()[p?"width":"height"]:e[g],An(x?u/E*_:u/100*E);if(d[p?"width":"height"]=_+(v?c:o),M=o!=="rem"&&~n.indexOf("adius")||o==="em"&&e.appendChild&&!m?e:e.parentNode,b&&(M=(e.ownerSVGElement||{}).parentNode),(!M||M===hs||!M.appendChild)&&(M=hs.body),S=M._gsap,S&&x&&S.width&&p&&S.time===Gi.time&&!S.uncache)return An(u/S.width*_);if(x&&(n==="height"||n==="width")){var A=e.style[n];e.style[n]=_+o,E=e[g],A?e.style[n]=A:Ss(e,n)}else(x||c==="%")&&!OL[ki(M,"display")]&&(d.position=ki(e,"position")),M===e&&(d.position="static"),M.appendChild(eo),E=eo[g],M.removeChild(eo),d.position="absolute";return p&&x&&(S=to(M),S.time=Gi.time,S.width=M[g]),An(v?E*u/_:E&&u?_/E*u:0)},mr=function(e,n,a,o){var u;return Jg||mg(),n in Va&&n!=="transform"&&(n=Va[n],~n.indexOf(",")&&(n=n.split(",")[0])),Rr[n]&&n!=="transform"?(u=cc(e,o),u=n!=="transformOrigin"?u[n]:u.svg?u.origin:Vd(ki(e,Ti))+" "+u.zOrigin+"px"):(u=e.style[n],(!u||u==="auto"||o||~(u+"").indexOf("calc("))&&(u=Gd[n]&&Gd[n](e,n,a)||ki(e,n)||ZE(e,n)||(n==="opacity"?1:0))),a&&!~(u+"").trim().indexOf(" ")?ys(e,n,u,a)+a:u},PL=function(e,n,a,o){if(!a||a==="none"){var u=Il(n,e,1),c=u&&ki(e,u,1);c&&c!==a?(n=u,a=c):n==="borderColor"&&(a=ki(e,"borderTopColor"))}var d=new bi(this._pt,e.style,n,0,1,y1),p=0,m=0,g,_,v,x,E,M,S,b,A,O,w,I;if(d.b=a,d.e=o,a+="",o+="",o.substring(0,6)==="var(--"&&(o=ki(e,o.substring(4,o.indexOf(")")))),o==="auto"&&(M=e.style[n],e.style[n]=o,o=ki(e,n)||o,M?e.style[n]=M:Ss(e,n)),g=[a,o],p1(g),a=g[0],o=g[1],v=a.match(xl)||[],I=o.match(xl)||[],I.length){for(;_=xl.exec(o);)S=_[0],A=o.substring(p,_.index),E?E=(E+1)%5:(A.substr(-5)==="rgba("||A.substr(-5)==="hsla(")&&(E=1),S!==(M=v[m++]||"")&&(x=parseFloat(M)||0,w=M.substr((x+"").length),S.charAt(1)==="="&&(S=El(x,S)+w),b=parseFloat(S),O=S.substr((b+"").length),p=xl.lastIndex-O.length,O||(O=O||Xi.units[n]||w,p===o.length&&(o+=O,d.e+=O)),w!==O&&(x=ys(e,n,M,O)||0),d._pt={_next:d._pt,p:A||m===1?A:",",s:x,c:b-x,m:E&&E<4||n==="zIndex"?Math.round:0});d.c=p<o.length?o.substring(p,o.length):""}else d.r=n==="display"&&o==="none"?T1:b1;return XE.test(o)&&(d.e=0),this._pt=d,d},DM={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},IL=function(e){var n=e.split(" "),a=n[0],o=n[1]||"50%";return(a==="top"||a==="bottom"||o==="left"||o==="right")&&(e=a,a=o,o=e),n[0]=DM[a]||a,n[1]=DM[o]||o,n.join(" ")},FL=function(e,n){if(n.tween&&n.tween._time===n.tween._dur){var a=n.t,o=a.style,u=n.u,c=a._gsap,d,p,m;if(u==="all"||u===!0)o.cssText="",p=1;else for(u=u.split(","),m=u.length;--m>-1;)d=u[m],Rr[d]&&(p=1,d=d==="transformOrigin"?Ti:xn),Ss(a,d);p&&(Ss(a,xn),c&&(c.svg&&a.removeAttribute("transform"),o.scale=o.rotate=o.translate="none",cc(a,1),c.uncache=1,A1(o)))}},Gd={clearProps:function(e,n,a,o,u){if(u.data!=="isFromStart"){var c=e._pt=new bi(e._pt,n,a,0,0,FL);return c.u=o,c.pr=-10,c.tween=u,e._props.push(a),1}}},uc=[1,0,0,1,0,0],D1={},L1=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},LM=function(e){var n=ki(e,xn);return L1(n)?uc:n.substr(7).match(kE).map(An)},t_=function(e,n){var a=e._gsap||to(e),o=e.style,u=LM(e),c,d,p,m;return a.svg&&e.getAttribute("transform")?(p=e.transform.baseVal.consolidate().matrix,u=[p.a,p.b,p.c,p.d,p.e,p.f],u.join(",")==="1,0,0,1,0,0"?uc:u):(u===uc&&!e.offsetParent&&e!==bl&&!a.svg&&(p=o.display,o.display="block",c=e.parentNode,(!c||!e.offsetParent&&!e.getBoundingClientRect().width)&&(m=1,d=e.nextElementSibling,bl.appendChild(e)),u=LM(e),p?o.display=p:Ss(e,"display"),m&&(d?c.insertBefore(e,d):c?c.appendChild(e):bl.removeChild(e))),n&&u.length>6?[u[0],u[1],u[4],u[5],u[12],u[13]]:u)},gg=function(e,n,a,o,u,c){var d=e._gsap,p=u||t_(e,!0),m=d.xOrigin||0,g=d.yOrigin||0,_=d.xOffset||0,v=d.yOffset||0,x=p[0],E=p[1],M=p[2],S=p[3],b=p[4],A=p[5],O=n.split(" "),w=parseFloat(O[0])||0,I=parseFloat(O[1])||0,F,T,N,z;a?p!==uc&&(T=x*S-E*M)&&(N=w*(S/T)+I*(-M/T)+(M*A-S*b)/T,z=w*(-E/T)+I*(x/T)-(x*A-E*b)/T,w=N,I=z):(F=w1(e),w=F.x+(~O[0].indexOf("%")?w/100*F.width:w),I=F.y+(~(O[1]||O[0]).indexOf("%")?I/100*F.height:I)),o||o!==!1&&d.smooth?(b=w-m,A=I-g,d.xOffset=_+(b*x+A*M)-b,d.yOffset=v+(b*E+A*S)-A):d.xOffset=d.yOffset=0,d.xOrigin=w,d.yOrigin=I,d.smooth=!!o,d.origin=n,d.originIsAbsolute=!!a,e.style[Ti]="0px 0px",c&&(ps(c,d,"xOrigin",m,w),ps(c,d,"yOrigin",g,I),ps(c,d,"xOffset",_,d.xOffset),ps(c,d,"yOffset",v,d.yOffset)),e.setAttribute("data-svg-origin",w+" "+I)},cc=function(e,n){var a=e._gsap||new g1(e);if("x"in a&&!n&&!a.uncache)return a;var o=e.style,u=a.scaleX<0,c="px",d="deg",p=getComputedStyle(e),m=ki(e,Ti)||"0",g,_,v,x,E,M,S,b,A,O,w,I,F,T,N,z,B,q,Q,ae,G,$,V,k,se,ne,ue,Me,He,et,U,J;return g=_=v=M=S=b=A=O=w=0,x=E=1,a.svg=!!(e.getCTM&&N1(e)),p.translate&&((p.translate!=="none"||p.scale!=="none"||p.rotate!=="none")&&(o[xn]=(p.translate!=="none"?"translate3d("+(p.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(p.rotate!=="none"?"rotate("+p.rotate+") ":"")+(p.scale!=="none"?"scale("+p.scale.split(" ").join(",")+") ":"")+(p[xn]!=="none"?p[xn]:"")),o.scale=o.rotate=o.translate="none"),T=t_(e,a.svg),a.svg&&(a.uncache?(se=e.getBBox(),m=a.xOrigin-se.x+"px "+(a.yOrigin-se.y)+"px",k=""):k=!n&&e.getAttribute("data-svg-origin"),gg(e,k||m,!!k||a.originIsAbsolute,a.smooth!==!1,T)),I=a.xOrigin||0,F=a.yOrigin||0,T!==uc&&(q=T[0],Q=T[1],ae=T[2],G=T[3],g=$=T[4],_=V=T[5],T.length===6?(x=Math.sqrt(q*q+Q*Q),E=Math.sqrt(G*G+ae*ae),M=q||Q?pl(Q,q)*Js:0,A=ae||G?pl(ae,G)*Js+M:0,A&&(E*=Math.abs(Math.cos(A*Tl))),a.svg&&(g-=I-(I*q+F*ae),_-=F-(I*Q+F*G))):(J=T[6],et=T[7],ue=T[8],Me=T[9],He=T[10],U=T[11],g=T[12],_=T[13],v=T[14],N=pl(J,He),S=N*Js,N&&(z=Math.cos(-N),B=Math.sin(-N),k=$*z+ue*B,se=V*z+Me*B,ne=J*z+He*B,ue=$*-B+ue*z,Me=V*-B+Me*z,He=J*-B+He*z,U=et*-B+U*z,$=k,V=se,J=ne),N=pl(-ae,He),b=N*Js,N&&(z=Math.cos(-N),B=Math.sin(-N),k=q*z-ue*B,se=Q*z-Me*B,ne=ae*z-He*B,U=G*B+U*z,q=k,Q=se,ae=ne),N=pl(Q,q),M=N*Js,N&&(z=Math.cos(N),B=Math.sin(N),k=q*z+Q*B,se=$*z+V*B,Q=Q*z-q*B,V=V*z-$*B,q=k,$=se),S&&Math.abs(S)+Math.abs(M)>359.9&&(S=M=0,b=180-b),x=An(Math.sqrt(q*q+Q*Q+ae*ae)),E=An(Math.sqrt(V*V+J*J)),N=pl($,V),A=Math.abs(N)>2e-4?N*Js:0,w=U?1/(U<0?-U:U):0),a.svg&&(k=e.getAttribute("transform"),a.forceCSS=e.setAttribute("transform","")||!L1(ki(e,xn)),k&&e.setAttribute("transform",k))),Math.abs(A)>90&&Math.abs(A)<270&&(u?(x*=-1,A+=M<=0?180:-180,M+=M<=0?180:-180):(E*=-1,A+=A<=0?180:-180)),n=n||a.uncache,a.x=g-((a.xPercent=g&&(!n&&a.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-g)?-50:0)))?e.offsetWidth*a.xPercent/100:0)+c,a.y=_-((a.yPercent=_&&(!n&&a.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-_)?-50:0)))?e.offsetHeight*a.yPercent/100:0)+c,a.z=v+c,a.scaleX=An(x),a.scaleY=An(E),a.rotation=An(M)+d,a.rotationX=An(S)+d,a.rotationY=An(b)+d,a.skewX=A+d,a.skewY=O+d,a.transformPerspective=w+c,(a.zOrigin=parseFloat(m.split(" ")[2])||!n&&a.zOrigin||0)&&(o[Ti]=Vd(m)),a.xOffset=a.yOffset=0,a.force3D=Xi.force3D,a.renderTransform=a.svg?BL:C1?U1:zL,a.uncache=0,a},Vd=function(e){return(e=e.split(" "))[0]+" "+e[1]},l0=function(e,n,a){var o=ai(n);return An(parseFloat(n)+parseFloat(ys(e,"x",a+"px",o)))+o},zL=function(e,n){n.z="0px",n.rotationY=n.rotationX="0deg",n.force3D=0,U1(e,n)},Ks="0deg",Hu="0px",Qs=") ",U1=function(e,n){var a=n||this,o=a.xPercent,u=a.yPercent,c=a.x,d=a.y,p=a.z,m=a.rotation,g=a.rotationY,_=a.rotationX,v=a.skewX,x=a.skewY,E=a.scaleX,M=a.scaleY,S=a.transformPerspective,b=a.force3D,A=a.target,O=a.zOrigin,w="",I=b==="auto"&&e&&e!==1||b===!0;if(O&&(_!==Ks||g!==Ks)){var F=parseFloat(g)*Tl,T=Math.sin(F),N=Math.cos(F),z;F=parseFloat(_)*Tl,z=Math.cos(F),c=l0(A,c,T*z*-O),d=l0(A,d,-Math.sin(F)*-O),p=l0(A,p,N*z*-O+O)}S!==Hu&&(w+="perspective("+S+Qs),(o||u)&&(w+="translate("+o+"%, "+u+"%) "),(I||c!==Hu||d!==Hu||p!==Hu)&&(w+=p!==Hu||I?"translate3d("+c+", "+d+", "+p+") ":"translate("+c+", "+d+Qs),m!==Ks&&(w+="rotate("+m+Qs),g!==Ks&&(w+="rotateY("+g+Qs),_!==Ks&&(w+="rotateX("+_+Qs),(v!==Ks||x!==Ks)&&(w+="skew("+v+", "+x+Qs),(E!==1||M!==1)&&(w+="scale("+E+", "+M+Qs),A.style[xn]=w||"translate(0, 0)"},BL=function(e,n){var a=n||this,o=a.xPercent,u=a.yPercent,c=a.x,d=a.y,p=a.rotation,m=a.skewX,g=a.skewY,_=a.scaleX,v=a.scaleY,x=a.target,E=a.xOrigin,M=a.yOrigin,S=a.xOffset,b=a.yOffset,A=a.forceCSS,O=parseFloat(c),w=parseFloat(d),I,F,T,N,z;p=parseFloat(p),m=parseFloat(m),g=parseFloat(g),g&&(g=parseFloat(g),m+=g,p+=g),p||m?(p*=Tl,m*=Tl,I=Math.cos(p)*_,F=Math.sin(p)*_,T=Math.sin(p-m)*-v,N=Math.cos(p-m)*v,m&&(g*=Tl,z=Math.tan(m-g),z=Math.sqrt(1+z*z),T*=z,N*=z,g&&(z=Math.tan(g),z=Math.sqrt(1+z*z),I*=z,F*=z)),I=An(I),F=An(F),T=An(T),N=An(N)):(I=_,N=v,F=T=0),(O&&!~(c+"").indexOf("px")||w&&!~(d+"").indexOf("px"))&&(O=ys(x,"x",c,"px"),w=ys(x,"y",d,"px")),(E||M||S||b)&&(O=An(O+E-(E*I+M*T)+S),w=An(w+M-(E*F+M*N)+b)),(o||u)&&(z=x.getBBox(),O=An(O+o/100*z.width),w=An(w+u/100*z.height)),z="matrix("+I+","+F+","+T+","+N+","+O+","+w+")",x.setAttribute("transform",z),A&&(x.style[xn]=z)},HL=function(e,n,a,o,u){var c=360,d=Xn(u),p=parseFloat(u)*(d&&~u.indexOf("rad")?Js:1),m=p-o,g=o+m+"deg",_,v;return d&&(_=u.split("_")[1],_==="short"&&(m%=c,m!==m%(c/2)&&(m+=m<0?c:-c)),_==="cw"&&m<0?m=(m+c*AM)%c-~~(m/c)*c:_==="ccw"&&m>0&&(m=(m-c*AM)%c-~~(m/c)*c)),e._pt=v=new bi(e._pt,n,a,o,m,ML),v.e=g,v.u="deg",e._props.push(a),v},UM=function(e,n){for(var a in n)e[a]=n[a];return e},GL=function(e,n,a){var o=UM({},a._gsap),u="perspective,force3D,transformOrigin,svgOrigin",c=a.style,d,p,m,g,_,v,x,E;o.svg?(m=a.getAttribute("transform"),a.setAttribute("transform",""),c[xn]=n,d=cc(a,1),Ss(a,xn),a.setAttribute("transform",m)):(m=getComputedStyle(a)[xn],c[xn]=n,d=cc(a,1),c[xn]=m);for(p in Rr)m=o[p],g=d[p],m!==g&&u.indexOf(p)<0&&(x=ai(m),E=ai(g),_=x!==E?ys(a,p,m,E):parseFloat(m),v=parseFloat(g),e._pt=new bi(e._pt,d,p,_,v-_,hg),e._pt.u=E||0,e._props.push(p));UM(d,o)};Ei("padding,margin,Width,Radius",function(s,e){var n="Top",a="Right",o="Bottom",u="Left",c=(e<3?[n,a,o,u]:[n+u,n+a,o+a,o+u]).map(function(d){return e<2?s+d:"border"+d+s});Gd[e>1?"border"+s:s]=function(d,p,m,g,_){var v,x;if(arguments.length<4)return v=c.map(function(E){return mr(d,E,m)}),x=v.join(" "),x.split(v[0]).length===5?v[0]:x;v=(g+"").split(" "),x={},c.forEach(function(E,M){return x[E]=v[M]=v[M]||v[(M-1)/2|0]}),d.init(p,x,_)}});var O1={name:"css",register:mg,targetTest:function(e){return e.style&&e.nodeType},init:function(e,n,a,o,u){var c=this._props,d=e.style,p=a.vars.startAt,m,g,_,v,x,E,M,S,b,A,O,w,I,F,T,N,z;Jg||mg(),this.styles=this.styles||R1(e),N=this.styles.props,this.tween=a;for(M in n)if(M!=="autoRound"&&(g=n[M],!(Bi[M]&&_1(M,n,a,o,e,u)))){if(x=typeof g,E=Gd[M],x==="function"&&(g=g.call(a,o,e,u),x=typeof g),x==="string"&&~g.indexOf("random(")&&(g=rc(g)),E)E(this,e,M,g,a)&&(T=1);else if(M.substr(0,2)==="--")m=(getComputedStyle(e).getPropertyValue(M)+"").trim(),g+="",gs.lastIndex=0,gs.test(m)||(S=ai(m),b=ai(g),b?S!==b&&(m=ys(e,M,m,b)+b):S&&(g+=S)),this.add(d,"setProperty",m,g,o,u,0,0,M),c.push(M),N.push(M,0,d[M]);else if(x!=="undefined"){if(p&&M in p?(m=typeof p[M]=="function"?p[M].call(a,o,e,u):p[M],Xn(m)&&~m.indexOf("random(")&&(m=rc(m)),ai(m+"")||m==="auto"||(m+=Xi.units[M]||ai(mr(e,M))||""),(m+"").charAt(1)==="="&&(m=mr(e,M))):m=mr(e,M),v=parseFloat(m),A=x==="string"&&g.charAt(1)==="="&&g.substr(0,2),A&&(g=g.substr(2)),_=parseFloat(g),M in Va&&(M==="autoAlpha"&&(v===1&&mr(e,"visibility")==="hidden"&&_&&(v=0),N.push("visibility",0,d.visibility),ps(this,d,"visibility",v?"inherit":"hidden",_?"inherit":"hidden",!_)),M!=="scale"&&M!=="transform"&&(M=Va[M],~M.indexOf(",")&&(M=M.split(",")[0]))),O=M in Rr,O){if(this.styles.save(M),z=g,x==="string"&&g.substring(0,6)==="var(--"){if(g=ki(e,g.substring(4,g.indexOf(")"))),g.substring(0,5)==="calc("){var B=e.style.perspective;e.style.perspective=g,g=ki(e,"perspective"),B?e.style.perspective=B:Ss(e,"perspective")}_=parseFloat(g)}if(w||(I=e._gsap,I.renderTransform&&!n.parseTransform||cc(e,n.parseTransform),F=n.smoothOrigin!==!1&&I.smooth,w=this._pt=new bi(this._pt,d,xn,0,1,I.renderTransform,I,0,-1),w.dep=1),M==="scale")this._pt=new bi(this._pt,I,"scaleY",I.scaleY,(A?El(I.scaleY,A+_):_)-I.scaleY||0,hg),this._pt.u=0,c.push("scaleY",M),M+="X";else if(M==="transformOrigin"){N.push(Ti,0,d[Ti]),g=IL(g),I.svg?gg(e,g,0,F,0,this):(b=parseFloat(g.split(" ")[2])||0,b!==I.zOrigin&&ps(this,I,"zOrigin",I.zOrigin,b),ps(this,d,M,Vd(m),Vd(g)));continue}else if(M==="svgOrigin"){gg(e,g,1,F,0,this);continue}else if(M in D1){HL(this,I,M,v,A?El(v,A+g):g);continue}else if(M==="smoothOrigin"){ps(this,I,"smooth",I.smooth,g);continue}else if(M==="force3D"){I[M]=g;continue}else if(M==="transform"){GL(this,g,e);continue}}else M in d||(M=Il(M)||M);if(O||(_||_===0)&&(v||v===0)&&!yL.test(g)&&M in d)S=(m+"").substr((v+"").length),_||(_=0),b=ai(g)||(M in Xi.units?Xi.units[M]:S),S!==b&&(v=ys(e,M,m,b)),this._pt=new bi(this._pt,O?I:d,M,v,(A?El(v,A+_):_)-v,!O&&(b==="px"||M==="zIndex")&&n.autoRound!==!1?TL:hg),this._pt.u=b||0,O&&z!==g?(this._pt.b=m,this._pt.e=z,this._pt.r=bL):S!==b&&b!=="%"&&(this._pt.b=m,this._pt.r=EL);else if(M in d)PL.call(this,e,M,m,A?A+g:g);else if(M in e)this.add(e,M,m||e[M],A?A+g:g,o,u);else if(M!=="parseTransform"){Vg(M,g);continue}O||(M in d?N.push(M,0,d[M]):typeof e[M]=="function"?N.push(M,2,e[M]()):N.push(M,1,m||e[M])),c.push(M)}}T&&M1(this)},render:function(e,n){if(n.tween._time||!$g())for(var a=n._pt;a;)a.r(e,a.d),a=a._next;else n.styles.revert()},get:mr,aliases:Va,getSetter:function(e,n,a){var o=Va[n];return o&&o.indexOf(",")<0&&(n=o),n in Rr&&n!==Ti&&(e._gsap.x||mr(e,"x"))?a&&TM===a?n==="scale"?wL:CL:(TM=a||{})&&(n==="scale"?NL:DL):e.style&&!Bg(e.style[n])?AL:~n.indexOf("-")?RL:Kg(e,n)},core:{_removeProperty:Ss,_getMatrix:t_}};Ai.utils.checkPrefix=Il;Ai.core.getStyleSaver=R1;(function(s,e,n,a){var o=Ei(s+","+e+","+n,function(u){Rr[u]=1});Ei(e,function(u){Xi.units[u]="deg",D1[u]=1}),Va[o[13]]=s+","+e,Ei(a,function(u){var c=u.split(":");Va[c[1]]=o[c[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Ei("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){Xi.units[s]="px"});Ai.registerPlugin(O1);var qu=Ai.registerPlugin(O1)||Ai;qu.core.Tween;const VL=`
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,kL=`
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
`;class XL{particles=[];get activeCount(){return this.particles.length}clear(){this.particles.length=0}spawnIgnitionBurst(e,n,a){const o=n+a*.44;for(let u=0;u<16;u++){const c=-Math.PI*.5+(Math.random()-.5)*Math.PI*1.15,d=a*(1.1+Math.random()*1.6);this.particles.push({kind:"spark",x:e+(Math.random()-.5)*a*.16,y:o+(Math.random()-.5)*a*.08,vx:Math.cos(c)*d,vy:Math.sin(c)*d-a*.25,size:Math.max(1.5,a*(.022+Math.random()*.022)),life:0,maxLife:.34+Math.random()*.26,phase:Math.random()*Math.PI*2,wobble:(Math.random()-.5)*18,rotation:0,vRot:0})}}spawnEmber(e,n,a,o){const u=.18+Math.sin(Math.min(1,Math.max(0,o))*Math.PI*.85)*.42,c=e+(Math.random()-.5)*a*u*2,d=n+a*(.45-o*.92);this.particles.push({kind:"ember",x:c,y:d,vx:(Math.random()-.5)*a*.42,vy:-a*(.85+Math.random()*.95),size:Math.max(1.4,a*(.018+Math.random()*.028)),life:0,maxLife:.45+Math.random()*.45,phase:Math.random()*Math.PI*2,wobble:a*(.35+Math.random()*.45),rotation:0,vRot:0})}spawnFrostBurst(e,n,a){for(let o=0;o<14;o++){const u=Math.random()*Math.PI*2,c=a*(.38+Math.random()*.22),d=a*(.18+Math.random()*.32);this.particles.push({kind:"frost",x:e+Math.cos(u)*c,y:n+Math.sin(u)*c*.92,vx:Math.cos(u)*d,vy:Math.sin(u)*d+a*.14,size:Math.max(2.2,a*(.032+Math.random()*.034)),life:0,maxLife:.55+Math.random()*.42,phase:Math.random()*Math.PI*2,wobble:0,rotation:Math.random()*Math.PI,vRot:(Math.random()-.5)*2.2})}}spawnMeltDrop(e,n,a){const o=(Math.random()-.5)*a*.34,u=Math.abs(o)*.45;this.particles.push({kind:"drop",x:e+o,y:n+a*.44-u,vx:o*.12,vy:a*(.28+Math.random()*.25),size:Math.max(3,a*(.052+Math.random()*.032)),life:0,maxLife:.48+Math.random()*.26,phase:0,wobble:0,rotation:0,vRot:0})}update(e,n){for(let a=this.particles.length-1;a>=0;a--){const o=this.particles[a];if(o!==void 0){if(o.life+=e,o.life>=o.maxLife){this.particles.splice(a,1);continue}o.kind==="spark"?(o.vx*=Math.pow(.18,e),o.vy*=Math.pow(.28,e),o.vy-=n*.45*e,o.x+=o.vx*e,o.y+=o.vy*e):o.kind==="ember"?(o.phase+=e*7.5,o.x+=(o.vx+Math.sin(o.phase)*o.wobble)*e,o.y+=o.vy*e,o.vy*=Math.pow(.62,e)):o.kind==="frost"?(o.vx*=Math.pow(.24,e),o.vy+=n*.22*e,o.x+=o.vx*e,o.y+=o.vy*e,o.rotation+=o.vRot*e):o.kind==="drop"&&(o.vy+=n*4.4*e,o.x+=o.vx*e,o.y+=o.vy*e)}}}render(e,n,a){if(e.clearRect(0,0,n,a),this.particles.length!==0)for(const o of this.particles){const u=o.life/o.maxLife,c=Math.min(1,u/.14),d=1-Math.pow(u,1.7),p=Math.max(0,Math.min(1,c*d));if(e.save(),o.kind==="spark"||o.kind==="ember"){e.globalCompositeOperation="lighter";const m=o.size*(1-u*.45),g=e.createRadialGradient(o.x,o.y,0,o.x,o.y,m*2.6);o.kind==="spark"?(g.addColorStop(0,`rgba(255, 252, 232, ${p})`),g.addColorStop(.38,`rgba(255, 200, 62, ${p*.88})`),g.addColorStop(1,"rgba(255, 92, 0, 0)")):(g.addColorStop(0,`rgba(255, 240, 175, ${p})`),g.addColorStop(.42,`rgba(255, 132, 28, ${p*.8})`),g.addColorStop(1,"rgba(255, 45, 10, 0)")),e.fillStyle=g,e.beginPath(),e.arc(o.x,o.y,m*2.6,0,Math.PI*2),e.fill()}else if(o.kind==="frost"){const m=o.size*(.55+Math.sin(u*Math.PI)*.65);e.translate(o.x,o.y),e.rotate(o.rotation),e.fillStyle=`rgba(224, 244, 255, ${p*.95})`,e.shadowColor=`rgba(56, 189, 248, ${p*.85})`,e.shadowBlur=m*1.4,e.beginPath();for(let g=0;g<4;g++){const _=g*Math.PI/2,v=_+Math.PI/4,x=Math.cos(_)*m,E=Math.sin(_)*m,M=Math.cos(v)*m*.26,S=Math.sin(v)*m*.26;g===0?e.moveTo(x,E):e.lineTo(x,E),e.lineTo(M,S)}e.closePath(),e.fill()}else if(o.kind==="drop"){const m=1+Math.min(.85,u*1.1),g=o.size*(1-u*.22);e.translate(o.x,o.y),e.beginPath(),e.moveTo(0,-g*1.55*m),e.bezierCurveTo(g*.95,-g*.2,g*1.05,g*.75,0,g*1.05),e.bezierCurveTo(-g*1.05,g*.75,-g*.95,-g*.2,0,-g*1.55*m),e.closePath();const _=e.createRadialGradient(-g*.25,g*.15,g*.1,0,0,g*1.4);_.addColorStop(0,`rgba(245, 252, 255, ${p*.92})`),_.addColorStop(.55,`rgba(125, 211, 252, ${p*.72})`),_.addColorStop(1,`rgba(14, 165, 233, ${p*.38})`),e.fillStyle=_,e.fill(),e.strokeStyle=`rgba(255, 255, 255, ${p*.55})`,e.lineWidth=Math.max(.75,g*.16),e.stroke()}e.restore()}}}const P1=12,_s=new Set,_g=new Map;function I1(s,e){return _s.has(s)?!0:_s.size<P1?(_s.add(s),!0):(e!==void 0&&_g.set(s,e),!1)}function F1(s){_s.delete(s);for(const[e,n]of _g){if(_s.size>=P1)return;_s.add(e),_g.delete(e),n();return}}function qL(s){if(_s.has(s))return;const e=_s.values().next();!e.done&&e.value!==void 0&&F1(e.value),I1(s)}const WL=2.4;function zi(s,e,n){const a=s.uniforms[e];a!==void 0&&(a.value=n)}function pd(s,e){const n=new Bt;try{n.set(s)}catch{n.set(e)}return new pe(n.r,n.g,n.b)}const YL=({liked:s,defaultLiked:e=!1,onChange:n,onPhaseChange:a,size:o=64,borderColor:u="#9CA3AF",likedColor:c="#E11D48",timeScale:d=1,reducedMotion:p,disabled:m=!1,ariaLabel:g,className:_=""})=>{const v=s!==void 0,[x,E]=xe.useState(e),M=v?s:x,[S,b]=xe.useState(!0),[A,O]=xe.useState(!1),w=xe.useMemo(()=>`heart-${Math.random().toString(36).slice(2,10)}`,[]),[I,F]=xe.useState(!1),T=p??A,N=xe.useRef(null),z=xe.useRef(null),B=xe.useRef(null),q=xe.useRef(null),Q=xe.useRef(null),ae=xe.useRef(null),G=xe.useRef(null),$=xe.useRef(new XL),V=xe.useRef(null),k=xe.useRef(null),se=xe.useRef(0),ne=xe.useRef(0),ue=xe.useRef(!1),Me=xe.useRef(!1),He=xe.useRef(M),et=xe.useRef(0),U=xe.useRef(0),J=xe.useRef(d),Ee=xe.useRef(a),Ae=xe.useRef({hover:0,redFill:M?1:0,sparkFlash:0,shockwave:0,fireRise:M?1.45:-.25,fireTail:M?1.65:-.35,fireIntensity:0,iceFlash:0,iceProgress:0,iceOpacity:0,meltFront:1.35,meltActive:0});xe.useEffect(()=>{J.current=Math.max(.1,d),V.current&&V.current.timeScale(J.current)},[d]),xe.useEffect(()=>{Ee.current=a},[a]),xe.useEffect(()=>{if(typeof window>"u"||!window.matchMedia)return;const Ne=window.matchMedia("(prefers-reduced-motion: reduce)");O(Ne.matches);const Ye=ut=>O(ut.matches);return Ne.addEventListener("change",Ye),()=>Ne.removeEventListener("change",Ye)},[]);const ye=xe.useMemo(()=>Math.round(o*WL),[o]),De=xe.useCallback(Ne=>{Ee.current?.(Ne)},[]),Ze=xe.useCallback(Ne=>{const Ye=q.current,ut=Q.current,Et=ae.current,lt=G.current,j=B.current,st=Ae.current;if(!Ye||!ut||!Et||!lt)return;const bt=Ne*J.current;if(ne.current+=bt,zi(lt,"uTime",ne.current),zi(lt,"uHover",st.hover),zi(lt,"uRedFill",st.redFill),zi(lt,"uSparkFlash",st.sparkFlash),zi(lt,"uShockwave",st.shockwave),zi(lt,"uFireRise",st.fireRise),zi(lt,"uFireTail",st.fireTail),zi(lt,"uFireIntensity",st.fireIntensity),zi(lt,"uIceFlash",st.iceFlash),zi(lt,"uIceProgress",st.iceProgress),zi(lt,"uIceOpacity",st.iceOpacity),zi(lt,"uMeltFront",st.meltFront),zi(lt,"uMeltActive",st.meltActive),Ye.render(ut,Et),j){const Tt=j.getContext("2d");if(Tt){const Le=Math.min(window.devicePixelRatio||1,2),Lt=j.width/Le*.5,it=j.height/Le*.5;if(st.fireIntensity>.18&&st.fireRise>-.05&&st.fireTail<1.25)for(et.current+=bt*34*st.fireIntensity;et.current>=1;){et.current-=1;const he=Math.max(0,st.fireTail),P=Math.min(1.05,Math.max(he+.05,st.fireRise)),R=he+Math.random()*(P-he);$.current.spawnEmber(Lt,it,o,R)}else et.current=0;if(st.meltActive>.3&&st.meltFront<.85&&st.meltFront>-.1)for(U.current+=bt*12.5*st.meltActive;U.current>=1;)U.current-=1,$.current.spawnMeltDrop(Lt,it,o);else U.current=0;$.current.update(bt,o),Tt.save(),Tt.setTransform(Le,0,0,Le,0,0),$.current.render(Tt,ye,ye),Tt.restore()}}},[o,ye]),Re=xe.useCallback(()=>{if(k.current!==null)return;se.current=performance.now();const Ne=Ye=>{const ut=Math.min((Ye-se.current)/1e3,.05);se.current=Ye,Ze(ut),ue.current||$.current.activeCount>0||Ae.current.fireIntensity>.002||Ae.current.iceOpacity>.002||Ae.current.meltActive>.002||Ae.current.shockwave>.002?k.current=requestAnimationFrame(Ne):k.current=null};k.current=requestAnimationFrame(Ne)},[Ze]);xe.useEffect(()=>{if(T)return;let Ne=!1;const Ye=I1(w,()=>{Ne||F(!0)});return F(Ye),()=>{Ne=!0,F1(w)}},[w,T]),xe.useEffect(()=>{if(T||!I)return;const Ne=z.current,Ye=B.current;if(!Ne)return;let ut;try{ut=new BE({canvas:Ne,alpha:!0,antialias:!0,premultipliedAlpha:!1,powerPreference:"high-performance"})}catch{b(!1);return}const Et=Math.min(window.devicePixelRatio||1,2);ut.setPixelRatio(Et),ut.setSize(ye,ye,!1),ut.setClearColor(0,0),Ye&&(Ye.width=Math.round(ye*Et),Ye.height=Math.round(ye*Et),Ye.style.width=`${ye}px`,Ye.style.height=`${ye}px`);const lt=new vE,j=new RE(-1,1,1,-1,0,1),st=Ae.current,bt=new Tr({vertexShader:VL,fragmentShader:kL,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uTime:{value:ne.current},uResolution:{value:ye*Et},uBorderColor:{value:pd(u,"#9CA3AF")},uLikedColor:{value:pd(c,"#E11D48")},uHover:{value:st.hover},uRedFill:{value:st.redFill},uSparkFlash:{value:st.sparkFlash},uShockwave:{value:st.shockwave},uFireRise:{value:st.fireRise},uFireTail:{value:st.fireTail},uFireIntensity:{value:st.fireIntensity},uIceFlash:{value:st.iceFlash},uIceProgress:{value:st.iceProgress},uIceOpacity:{value:st.iceOpacity},uMeltFront:{value:st.meltFront},uMeltActive:{value:st.meltActive}}}),Tt=new zl(2,2),Le=new br(Tt,bt);return lt.add(Le),q.current=ut,Q.current=lt,ae.current=j,G.current=bt,b(!0),Ze(0),()=>{k.current!==null&&(cancelAnimationFrame(k.current),k.current=null),V.current?.kill(),V.current=null,Tt.dispose(),bt.dispose(),ut.dispose(),ut.forceContextLoss(),q.current=null,Q.current=null,ae.current=null,G.current=null}},[T,ye,Ze]),xe.useEffect(()=>{const Ne=G.current;if(!Ne)return;const Ye=Ne.uniforms.uBorderColor,ut=Ne.uniforms.uLikedColor;Ye!==void 0&&(Ye.value=pd(u,"#9CA3AF")),ut!==void 0&&(ut.value=pd(c,"#E11D48")),Ze(0)},[u,c,Ze]);const Ve=xe.useCallback(()=>{const Ne=Ae.current,Ye=N.current,ut=B.current;V.current?.kill(),ue.current=!0;const Et=Ne.iceOpacity>.05;if(ut){const j=Math.min(window.devicePixelRatio||1,2);$.current.spawnIgnitionBurst(ut.width/j*.5,ut.height/j*.5,o)}const lt=qu.timeline({onComplete:()=>{ue.current=!1,De("idle-liked")}});lt.timeScale(J.current),V.current=lt,De("igniting"),Ne.fireRise=-.22,Ne.fireTail=-.35,Ne.meltFront=1.35,Ne.meltActive=0,Ne.shockwave=0,Ne.sparkFlash=0,Et?lt.to(Ne,{iceOpacity:0,iceProgress:0,iceFlash:0,duration:.14,ease:"power2.out"},0):(Ne.iceOpacity=0,Ne.iceProgress=0,Ne.iceFlash=0),Ye&&(lt.killTweensOf(Ye),lt.fromTo(Ye,{scale:.85,x:0,rotation:0},{scale:1.15,rotation:-3.5,duration:.16,ease:"back.out(2.6)"},0).to(Ye,{scale:1.03,rotation:1.2,duration:.24,ease:"power2.out"},.16).to(Ye,{scale:1,rotation:0,duration:.32,ease:"power3.out"},.4)),lt.to(Ne,{sparkFlash:1,duration:.08,ease:"power2.out"},0).to(Ne,{sparkFlash:0,duration:.26,ease:"power2.in"},.08).to(Ne,{shockwave:1,duration:.44,ease:"expo.out"},.02).set(Ne,{shockwave:0},.48),lt.to(Ne,{fireIntensity:1,duration:.16,ease:"power2.out"},.04).call(()=>De("burning"),void 0,.14).to(Ne,{fireRise:1.46,duration:.62,ease:"power2.inOut"},.06).to(Ne,{redFill:1,duration:.22,ease:"power2.out"},.14),lt.call(()=>De("extinguishing"),void 0,.72).to(Ne,{fireTail:1.65,duration:.56,ease:"power2.out"},.64).to(Ne,{fireIntensity:0,duration:.42,ease:"power2.in"},.84),Ye&&lt.to(Ye,{scale:1.055,duration:.12,ease:"power2.out"},1.06).to(Ye,{scale:1,duration:.24,ease:"power3.out"},1.18),Re()},[De,o,Re]),gt=xe.useCallback(()=>{const Ne=Ae.current,Ye=N.current,ut=B.current;V.current?.kill(),ue.current=!0;const Et=qu.timeline({onComplete:()=>{Ne.redFill=0,Ne.iceOpacity=0,Ne.iceProgress=0,Ne.meltActive=0,Ne.meltFront=1.35,ue.current=!1,De("idle-unliked")}});Et.timeScale(J.current),V.current=Et,De("freezing"),Ne.fireIntensity>.05?Et.to(Ne,{fireIntensity:0,sparkFlash:0,shockwave:0,duration:.14,ease:"power2.out"},0):(Ne.fireIntensity=0,Ne.sparkFlash=0,Ne.shockwave=0),Ne.redFill=Math.max(Ne.redFill,.85),Ne.iceProgress=0,Ne.iceOpacity=0,Ne.iceFlash=0,Ne.meltFront=1.35,Ne.meltActive=0,Ye&&(Et.killTweensOf(Ye),Et.to(Ye,{scale:.93,rotation:0,duration:.1,ease:"power3.out"},0).to(Ye,{x:-2.6,duration:.04,ease:"power1.inOut"},.07).to(Ye,{x:2.4,duration:.045,ease:"power1.inOut"},.11).to(Ye,{x:-1.4,duration:.045,ease:"power1.inOut"},.155).to(Ye,{x:.6,duration:.04,ease:"power1.inOut"},.2).to(Ye,{x:0,scale:1,duration:.16,ease:"power2.out"},.24)),Et.to(Ne,{iceFlash:.95,duration:.09,ease:"power2.out"},0).to(Ne,{iceFlash:0,duration:.28,ease:"power2.out"},.09).call(()=>{if(ut){const lt=Math.min(window.devicePixelRatio||1,2);$.current.spawnFrostBurst(ut.width/lt*.5,ut.height/lt*.5,o)}},void 0,.1),Et.to(Ne,{iceOpacity:1,duration:.16,ease:"power2.out"},.03).to(Ne,{iceProgress:1,duration:.44,ease:"power2.out"},.04).call(()=>De("frozen"),void 0,.48),Et.call(()=>De("melting"),void 0,.62).to(Ne,{meltActive:1,duration:.14,ease:"power2.out"},.6).to(Ne,{meltFront:-.28,duration:.66,ease:"power2.inOut"},.62).to(Ne,{meltActive:0,duration:.18,ease:"power2.out"},1.16).to(Ne,{iceOpacity:0,redFill:0,duration:.12,ease:"none"},1.24),Ye&&Et.to(Ye,{y:1.5,scale:.985,duration:.34,ease:"power1.inOut"},.72).to(Ye,{y:0,scale:1,duration:.26,ease:"power3.out"},1.06),Re()},[De,o,Re]);xe.useEffect(()=>{if(He.current!==M){if(He.current=M,T||!S){De(M?"idle-liked":"idle-unliked");return}M?Ve():gt()}},[M,T,S,Ve,gt,De]);const mt=xe.useCallback(Ne=>{m||Ne.pointerType!=="mouse"||T||!S||(Me.current=!0,qu.to(Ae.current,{hover:1,duration:.18,ease:"power2.out",onUpdate:()=>Ze(0)}))},[m,T,S,Ze]),Kt=xe.useCallback(()=>{Me.current&&(Me.current=!1,qu.to(Ae.current,{hover:0,duration:.2,ease:"power2.out",onUpdate:()=>Ze(0)}))},[Ze]),Pt=xe.useCallback(()=>{if(m)return;!T&&!I&&(qL(w),F(!0));const Ne=!M;v||E(Ne),n?.(Ne)},[m,v,M,n,T,I,w]),wt=g??(M?"Remover curtida":"Curtir"),rt=T||!S||!I;return C.jsx("button",{type:"button",className:`elemental-heart-button ${_}`.trim(),style:{width:o,height:o},"aria-pressed":M,"aria-label":wt,disabled:m,onClick:Pt,onPointerEnter:mt,onPointerLeave:Kt,children:C.jsx("span",{className:"elemental-heart-hover-shell","aria-hidden":"true",children:C.jsx("span",{ref:N,className:"elemental-heart-stage",children:rt?C.jsx("svg",{viewBox:"0 0 32 30",className:"elemental-heart-fallback-svg",fill:"none",children:C.jsx("path",{className:"elemental-heart-fallback-path",d:"M16 27.6C15.5 27.6 15.1 27.4 14.7 27.1C9.5 22.8 3.2 17.5 3.2 10.6C3.2 6.1 6.7 2.8 10.9 2.8C13.2 2.8 15 3.9 16 5.4C17 3.9 18.8 2.8 21.1 2.8C25.3 2.8 28.8 6.1 28.8 10.6C28.8 17.5 22.5 22.8 17.3 27.1C16.9 27.4 16.5 27.6 16 27.6Z",fill:M?c:"transparent",stroke:M?c:u,strokeWidth:"2.1",strokeLinejoin:"round"})}):C.jsxs(C.Fragment,{children:[C.jsx("canvas",{ref:z,className:"elemental-heart-canvas",style:{width:ye,height:ye}}),C.jsx("canvas",{ref:B,className:"elemental-heart-particles",style:{width:ye,height:ye}})]})})})})},OM={count:0,mine:!1};function PM(s){if(typeof s!="object"||s===null)return!1;const e=s;return typeof e.count=="number"&&typeof e.mine=="boolean"}function jL(s){const e=!s.mine;return{count:Math.max(0,s.count+(e?1:-1)),mine:e}}function ZL(s,e){const[n,a]=xe.useState(OM),[o,u]=xe.useState(!1),[c,d]=xe.useState(null),p=xe.useRef(!0),m=xe.useRef(!1);xe.useEffect(()=>(p.current=!0,()=>{p.current=!1}),[]),xe.useEffect(()=>{const _=new AbortController;return a(OM),d(null),Hi.community(s,e,xr(),_.signal).then(v=>{if(!p.current||_.signal.aborted||!v.ok)return;const x=v.value;if(typeof x!="object"||x===null)return;const E=x.hearts;PM(E)&&a(E)}),()=>_.abort()},[s,e]);const g=xe.useCallback(()=>{if(m.current)return;m.current=!0,u(!0),d(null);const _=n,v=jL(_);a(v),Hi.setHeart({scope:s,target:e,on:v.mine,visitorId:xr()}).then(x=>{if(p.current){if(x.ok){const E=x.value,M=typeof E=="object"&&E!==null?E.hearts:void 0;if(PM(M)){a(M);return}}if(!x.ok){a(_),d(x.error.message);return}d("nao foi possivel confirmar a curtida")}}).finally(()=>{m.current=!1,p.current&&u(!1)})},[n,s,e]);return{hearts:n,pending:o,error:c,toggle:g}}function fc({scope:s,target:e,label:n,size:a=44,hideCount:o=!1,className:u}){const{hearts:c,toggle:d,error:p}=ZL(s,e),m=c.mine?"Remover curtida de":"Curtir",g=c.count===1?"1 curtida":`${c.count} curtidas`;return C.jsxs("span",{className:`heart-like${u===void 0?"":` ${u}`}`,"data-heart-scope":s,"data-heart-target":e,children:[C.jsx(YL,{liked:c.mine,onChange:d,size:a,ariaLabel:`${m} ${n} (${g})`,className:"heart-like__button"}),o?null:C.jsx("span",{className:"heart-like__count","aria-hidden":"true",children:c.count}),p===null?null:C.jsx("span",{className:"heart-like__error",role:"status",children:"não foi possível curtir agora"})]})}const Ad=4.25,IM=Ad*9/16,ml=170;function KL({covers:s,refs:e,onOpen:n}){const a=e.container.current,o=e.canvas.current;if(a===null||o===null||s.length===0)return()=>{};const u=a,c=s.map(he=>({...he})),d=c.length,p=[];let m=!1,g=0,_;try{_=new BE({canvas:o,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return u.classList.add("carousel--fallback"),()=>u.classList.remove("carousel--fallback")}_.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),_.outputColorSpace=_i,_.toneMapping=Eg,_.toneMappingExposure=1.05;const v=new vE;v.fog=new Ug(460551,.075);const x=new Sa(40,1,.1,100);x.position.set(0,.15,6.2);const E=new pe(-1.25,0,0),M=new Bt(16777215),S=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,b=`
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
}`,A=document.createElement("canvas");A.width=A.height=64;const O=A.getContext("2d");if(O!==null){const he=O.createRadialGradient(32,32,0,32,32,32);he.addColorStop(0,"rgba(255,255,255,1)"),he.addColorStop(.22,"rgba(224,224,224,0.85)"),he.addColorStop(1,"rgba(150,150,150,0)"),O.fillStyle=he,O.fillRect(0,0,64,64)}const w=new mC(A);w.colorSpace=_i;const I=new Float32Array(ml*3),F=[];for(let he=0;he<ml;he++)I[he*3]=(Math.random()-.5)*26,I[he*3+1]=Math.random()*11-2,I[he*3+2]=-Math.random()*12+2,F.push(Math.random()<.16?14211288:16777215);const T=new Cr;T.setAttribute("position",new Mr(I,3));const N=new Float32Array(ml*3),z=new Bt;for(let he=0;he<ml;he++)z.set(F[he]??16777215),N[he*3]=z.r,N[he*3+1]=z.g,N[he*3+2]=z.b;T.setAttribute("color",new Mr(N,3));const B=new yE({map:w,size:.34,sizeAttenuation:!0,transparent:!0,opacity:.85,depthWrite:!1,blending:p0,vertexColors:!0}),q=new pC(T,B);v.add(q);const Q=new vl;Q.position.y=.72,v.add(Q);const ae=new zl(Ad,IM),G=new AC,$=[];let V=0,k=0,se=!1,ne=0,ue=0,Me=!1,He=0,et=-1;const U=he=>(he%d+d)%d;function J(){for(const he of $){let P=he.index-V;P>d/2&&(P-=d),P<-d/2&&(P+=d);const R=Math.abs(P),Z=Math.sign(P)||1,ge=Z*R*2.75,Ce=-R*1.62,Pe=Z*Math.min(R,3)*.52,de=1-Math.min(R,4)*.052;he.holder.position.set(ge,-R*.06,Ce),he.holder.rotation.y=Pe,he.holder.rotation.x=Math.min(R,3)*.015,he.holder.scale.setScalar(de);const _e=he.material.uniforms,Oe=_e.uFocus,X=_e.uOpacity,ve=_e.uLight;Oe!==void 0&&(Oe.value=Math.max(.24,1-R*.42)),X!==void 0&&(X.value=Math.max(.16,1-R*.17)),ve!==void 0&&(ve.value.x=Math.max(-.7,Math.min(1.7,(E.x-he.holder.position.x)/Ad+.5)))}}function Ee(){const he=u.clientWidth,P=u.clientHeight;if(he===0||P===0)return;_.setSize(he,P,!1),x.aspect=he/P;const R=x.fov*Math.PI/180,Z=2*Math.tan(R/2),Se=IM*1.85/Z,Ce=Ad*(x.aspect<1?1.5:2.7)/(Z*x.aspect);x.position.z=Math.max(3.4,Math.min(22,Math.max(Se,Ce))),x.updateProjectionMatrix()}const Ae=new ResizeObserver(Ee);Ae.observe(u),p.push(()=>Ae.disconnect());const ye=e.title.current,De=e.cta.current,Ze=e.dots.current,Re=e.index.current,Ve=he=>{const P=document.documentElement.lang.startsWith("en");return he>=1e6?(he/1e6).toFixed(1).replace(".0","").replace(".",P?".":",")+(P?"M":" mi"):he>=1e3?(he/1e3).toFixed(1).replace(".0","").replace(".",P?".":",")+(P?"K":" mil"):String(he)};function gt(){const he=U(Math.round(V));if(he===et)return;et=he;const P=c[he];if(P===void 0)return;const R=document.documentElement.lang.startsWith("en");ye!==null&&(ye.textContent=P.title),e.stats.current!==null&&(e.stats.current.textContent=`${Ve(P.views)} ${R?"views":"visualizações"} · ${P.reactions} ${R?"reactions":"reações"}`),De!==null&&(De.textContent=`${R?"See all ":"Ver as "}${P.reactions}${R?" reactions":" reações"} →`,De.setAttribute("href",P.href)),Re!==null&&(Re.textContent=`${String(he+1).padStart(2,"0")} / ${String(d).padStart(2,"0")}`),Ze!==null&&Array.from(Ze.children).forEach((Z,Se)=>Z.classList.toggle("is-active",Se===he)),u.dataset.currentKey=P.key,De!==null&&(De.dataset.currentKey=P.key)}const mt=he=>{if(!u.contains(he.target)&&he.target!==document.body)return;he.preventDefault();const P=performance.now();if(P-He<260)return;He=P;const R=Math.abs(he.deltaX)>Math.abs(he.deltaY)?he.deltaX:he.deltaY;Math.abs(R)<8||(k=U(k+(R>0?1:-1)))};window.addEventListener("wheel",mt,{passive:!1}),p.push(()=>window.removeEventListener("wheel",mt));const Kt=he=>{he.target.closest("button, a")===null&&(se=!0,Me=!1,ne=he.clientX,ue=V,u.setPointerCapture?.(he.pointerId),u.classList.add("is-dragging"))},Pt=he=>{if(!se)return;const P=he.clientX-ne;Math.abs(P)>8&&(Me=!0);const R=u.clientWidth||1;V=ue-P/(R*.42)},wt=new CC,rt=new jt,Ne=he=>{const P=o.getBoundingClientRect();rt.x=(he.clientX-P.left)/P.width*2-1,rt.y=-((he.clientY-P.top)/P.height)*2+1,wt.setFromCamera(rt,x);const Z=wt.intersectObjects($.map(Ce=>Ce.mesh),!1)[0];if(Z===void 0)return;const Se=$.find(Ce=>Ce.mesh===Z.object);if(Se===void 0)return;const ge=U(Math.round(V));if(Se.index===ge){const Ce=c[Se.index];Ce!==void 0&&n(Ce)}else k=Se.index},Ye=he=>{se&&(se=!1,u.classList.remove("is-dragging"),u.releasePointerCapture?.(he.pointerId),Me?k=Math.round(V):Ne(he))};u.addEventListener("pointerdown",Kt),u.addEventListener("pointermove",Pt),u.addEventListener("pointerup",Ye),u.addEventListener("pointercancel",Ye),p.push(()=>{u.removeEventListener("pointerdown",Kt),u.removeEventListener("pointermove",Pt),u.removeEventListener("pointerup",Ye),u.removeEventListener("pointercancel",Ye)});const ut=he=>{const P=he.target;P!==null&&(P.tagName==="INPUT"||P.tagName==="TEXTAREA")||(he.key==="ArrowRight"&&(k=U(k+1),he.preventDefault()),he.key==="ArrowLeft"&&(k=U(k-1),he.preventDefault()))};window.addEventListener("keydown",ut),p.push(()=>window.removeEventListener("keydown",ut));const Et=()=>{et=-1,gt()};document.addEventListener("langchange",Et),p.push(()=>document.removeEventListener("langchange",Et));const lt=()=>{k=U(k-1)},j=()=>{k=U(k+1)},st=he=>{const P=he.target.closest(".carousel__dot");if(P===null)return;const R=Number(P.dataset.i??"0");k=U(R)};e.prev.current?.addEventListener("click",lt),e.next.current?.addEventListener("click",j),Ze?.addEventListener("click",st),p.push(()=>{e.prev.current?.removeEventListener("click",lt),e.next.current?.removeEventListener("click",j),Ze?.removeEventListener("click",st)});const bt={thrash:{rim:15132394,embers:[13158608,8158342]},goth:{rim:16777215,embers:[16777215,14211288]},cyberpunk:{rim:2289919,embers:[16723349,2289919]}},Tt=he=>{const P=bt[he]??{rim:15132394,embers:[13158608,8158342]};M.set(P.rim);for(let R=0;R<ml;R++){const Z=P.embers[R%P.embers.length]??16777215;z.set(Z),N[R*3]=z.r,N[R*3+1]=z.g,N[R*3+2]=z.b}T.attributes.color.needsUpdate=!0},Le=he=>{const P=he.detail;Tt(P?.theme??"thrash")};document.addEventListener("themechange",Le),p.push(()=>document.removeEventListener("themechange",Le)),Tt(document.documentElement.getAttribute("data-theme")??"thrash");const Lt=new wC;function it(){if(m)return;const he=Math.min(Lt.getDelta(),.05);if(!se){const Se=k-V;V+=Se*Math.min(1,he*7.5),Math.abs(Se)<5e-4&&(V=k)}J();const P=$[U(Math.round(V))],R=Lt.elapsedTime;if(P!==void 0){const Se=P.holder.position.x-1.25+Math.sin(R*.33)*.22;E.x+=(Se-E.x)*Math.min(1,he*2.6);const ge=1+.06*Math.sin(R*7.3)*Math.sin(R*3.1);for(const Pe of $){const de=Pe.material.uniforms.uRadius;de!==void 0&&(de.value=1.7*ge)}const Ce=1+.035*(.5+.5*Math.sin(R*.62));P.holder.scale.multiplyScalar(Ce)}const Z=T.attributes.position.array;for(let Se=0;Se<ml;Se++)Z[Se*3+1]=(Z[Se*3+1]??0)+he*(.12+Se%7*.012),Z[Se*3]=(Z[Se*3]??0)+Math.sin(Lt.elapsedTime*.4+Se)*he*.035,(Z[Se*3+1]??0)>9&&(Z[Se*3+1]=-2);T.attributes.position.needsUpdate=!0,Q.rotation.y=Math.sin(Lt.elapsedTime*.25)*.035,_.render(v,x),gt(),g=requestAnimationFrame(it)}return Promise.all(c.map((he,P)=>new Promise(R=>{G.load(he.texture,Z=>{Z.colorSpace=_r,Z.anisotropy=_.capabilities.getMaxAnisotropy();const Se=new Tr({vertexShader:S,fragmentShader:b,uniforms:{uMap:{value:Z},uLight:{value:new jt(.2,.5)},uRadius:{value:1.7},uDark:{value:.16},uAmbient:{value:.16},uFocus:{value:0},uOpacity:{value:0},uRim:{value:M}},transparent:!0}),ge=new br(ae,Se),Ce=new vl;Ce.add(ge),Q.add(Ce),$.push({holder:Ce,mesh:ge,material:Se,cover:he,index:P}),R()},void 0,()=>R())}))).then(()=>{if(!m){if($.length===0){u.classList.add("carousel--fallback");return}Ee(),gt(),u.classList.add("is-ready"),it()}}),()=>{m=!0,cancelAnimationFrame(g);for(const he of p)he();for(const he of $){he.mesh.material.dispose();const P=he.mesh.material.uniforms.uMap;P!==void 0&&P.value?.dispose()}ae.dispose(),T.dispose(),B.dispose(),w.dispose(),_.dispose(),u.classList.remove("is-ready","is-dragging")}}function QL({covers:s}){const{navigate:e}=hc(),n=Ms(),a=xe.useRef(null),o=xe.useRef(null),u=xe.useRef(null),c=xe.useRef(null),d=xe.useRef(null),p=xe.useRef(null),m=xe.useRef(null),g=xe.useRef(null),_=xe.useRef(null),v=xe.useCallback(x=>{e(x.href)},[e]);return xe.useEffect(()=>KL({covers:s,refs:{container:a,canvas:o,title:u,stats:c,cta:d,index:p,dots:m,prev:g,next:_},onOpen:v}),[s,v]),C.jsxs("section",{className:"carousel",id:"carousel",ref:a,children:[C.jsx("canvas",{id:"carousel-canvas",ref:o}),C.jsx("div",{className:"carousel__scrim","aria-hidden":"true"}),C.jsxs("div",{className:"candle candle--scene","aria-hidden":"true",children:[C.jsx("span",{className:"candle__glow"}),C.jsx("span",{className:"candle__stick"}),C.jsx("span",{className:"candle__flame"})]}),C.jsx("button",{className:"carousel__arrow carousel__arrow--prev",type:"button","aria-label":Yt("carousel.prev",n),ref:g,children:C.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.6",children:C.jsx("path",{d:"M15 5l-7 7 7 7"})})}),C.jsx("button",{className:"carousel__arrow carousel__arrow--next",type:"button","aria-label":Yt("carousel.next",n),ref:_,children:C.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.6",children:C.jsx("path",{d:"M9 5l7 7-7 7"})})}),C.jsxs("div",{className:"carousel__meta",children:[C.jsxs("span",{className:"carousel__index",id:"carousel-index",ref:p,children:["01 / ",String(s.length).padStart(2,"0")]}),C.jsx("h2",{className:"carousel__title",id:"carousel-title",ref:u}),C.jsx("p",{className:"carousel__stats",id:"carousel-stats",ref:c}),C.jsx("a",{className:"carousel__cta",id:"carousel-cta",href:s[0]?.href??"/covers/",ref:d})]}),C.jsx("div",{className:"carousel__dots",id:"carousel-dots",ref:m,children:s.map((x,E)=>C.jsx("button",{type:"button",className:E===0?"carousel__dot is-active":"carousel__dot","data-i":E,"aria-label":x.title},x.key))}),C.jsx("p",{className:"carousel__hint",children:Yt("carousel.hint",n)}),C.jsx("script",{type:"application/json",id:"covers-data",suppressHydrationWarning:!0,children:JSON.stringify(s)})]})}function JL(s){let e=s;const n=new Set,a=o=>{for(const u of[...n])u()};return{get:()=>e,set(o){Object.is(o,e)||(e=o,a())},update(o){this.set(o(e))},subscribe(o,u){let c=o(e);const d=()=>{const p=o(e);if(Object.is(p,c))return;const m=c;c=p,u(p,m)};return n.add(d),()=>{n.delete(d)}}}}const $L={hearts:{},ratings:{},pending:{}};function eU(){return JL($L)}function z1(s,e){return s.hearts[e]??{count:0,mine:!1}}function B1(s,e){return s.ratings[e]??{avg:0,count:0,mine:0}}function tU(s,e){const n=s.mine,a=n>0?Math.max(1,s.count):s.count+1,o=(s.avg||0)*s.count,u=n>0?o-n+e:o+e;return{avg:Math.round(u/a*100)/100,count:a,mine:e}}function nU(s){const e=!s.mine;return{count:Math.max(0,s.count+(e?1:-1)),mine:e}}class iU{store;constructor(e=eU()){this.store=e}get state(){return this.store.get()}subscribe(e){return this.store.subscribe(n=>n,e)}async hydrate(e,n){if(e.length===0)return;const a=await Hi.gallery(e,n);a.ok&&this.store.update(o=>({...o,hearts:{...o.hearts,...a.value.hearts},ratings:{...o.ratings,...a.value.ratings}}))}async hydrateOne(e,n,a){const o=await Hi.community(e,n,a);if(!o.ok)return;const u=o.value;this.store.update(c=>({...c,hearts:u.hearts===void 0?c.hearts:{...c.hearts,[n]:u.hearts},ratings:u.ratings===void 0?c.ratings:{...c.ratings,[n]:u.ratings}}))}async toggleHeart(e){const n=z1(this.state,e.id),a=nU(n);this.store.update(u=>({...u,hearts:{...u.hearts,[e.id]:a},pending:{...u.pending,[e.id]:!0}}));const o=await Hi.setHeart({scope:e.scope,target:e.id,on:a.mine,visitorId:e.visitorId});this.store.update(u=>{const c={...u.pending};return delete c[e.id],o.ok?{...u,hearts:{...u.hearts,[e.id]:o.value.hearts},pending:c}:{...u,hearts:{...u.hearts,[e.id]:n},pending:c}})}async rate(e){const n=B1(this.state,e.id),a=tU(n,e.rating);this.store.update(u=>({...u,ratings:{...u.ratings,[e.id]:a}}));const o=await Hi.setRating({scope:e.scope,target:e.id,rating:e.rating,visitorId:e.visitorId});this.store.update(u=>o.ok?{...u,ratings:{...u.ratings,[e.id]:o.value.rating}}:{...u,ratings:{...u.ratings,[e.id]:n}})}async comment(e,n,a,o){const u=a.trim();return u.length===0?!1:(await Hi.comment({scope:e,target:n,body:u,visitorId:o})).ok}}const FM=new Map;function aU(s){let e=FM.get(s);return e===void 0&&(e=new iU,FM.set(s,e)),e}function rU(s,e){const n=xe.useMemo(()=>aU(s),[s]),a=xe.useSyncExternalStore(d=>n.subscribe(()=>d()),()=>n.state,()=>n.state),o=e.join(",");xe.useEffect(()=>{e.length!==0&&n.hydrate(e,xr())},[n,o,e]);const u=xe.useCallback(d=>{n.toggleHeart({id:d,scope:s,visitorId:xr()})},[n,s]),c=xe.useCallback((d,p)=>{p<1||p>5||n.rate({id:d,rating:p,scope:s,visitorId:xr()})},[n,s]);return{hearts:d=>z1(a,d),ratings:d=>B1(a,d),toggleHeart:u,rate:c}}function Qu({html:s}){return C.jsx("span",{dangerouslySetInnerHTML:{__html:s}})}function Sc({message:s}){return C.jsx("p",{className:"empty",children:s})}function H1({content:s}){const e=s.biography;return e===null?C.jsx(Sc,{message:"Biografia indisponível — rode `npm run content`."}):C.jsxs("article",{className:"bio",children:[C.jsxs("header",{className:"bio__hero",children:[C.jsx("p",{className:"bio__eyebrow fade-up",children:e.eyebrow}),C.jsx("h1",{className:"bio__title fade-up",children:e.title}),C.jsx("p",{className:"hero__rule fade-up"}),C.jsx("p",{className:"bio__lead fade-up",children:C.jsx(Qu,{html:e.lead})}),C.jsx("ul",{className:"bio__stats fade-up",children:e.stats.map(n=>C.jsxs("li",{className:"stat",children:[C.jsx("b",{children:n.value})," ",C.jsx("span",{children:n.label})]},n.value))})]}),C.jsxs("div",{className:"bio__body",children:[e.timeline.map(n=>C.jsxs("section",{id:n.id,className:"bio__card bio__card--milestone reveal",children:[C.jsx("h2",{children:n.title}),n.paragraphs.map((a,o)=>C.jsx("p",{children:C.jsx(Qu,{html:a})},o)),n.href!==null&&n.href!==void 0?C.jsx("a",{href:n.href,rel:"noopener",children:"Ver fonte"}):null]},n.id)),C.jsxs("section",{className:"bio__card bio__wiki reveal",children:[C.jsxs("div",{className:"bio__wiki-head",children:[C.jsx("h2",{className:"bio__h2",children:e.wiki.title}),C.jsx("span",{className:"bio__tag",children:"Wikipédia"})]}),e.wiki.paragraphs.map((n,a)=>C.jsx("p",{children:C.jsx(Qu,{html:n})},a)),e.wiki.discography.length>0?C.jsxs(C.Fragment,{children:[C.jsx("h3",{children:"Discografia"}),C.jsx("ul",{children:e.wiki.discography.map((n,a)=>C.jsx("li",{children:n},a))})]}):null,e.wiki.externalLinks.length>0?C.jsxs(C.Fragment,{children:[C.jsx("h3",{children:"Links externos"}),C.jsx("ul",{children:e.wiki.externalLinks.map((n,a)=>C.jsx("li",{children:C.jsx("a",{href:n.href??"#",rel:"noopener",children:n.label})},a))})]}):null]}),e.references.length>0?C.jsxs("section",{className:"bio__card reveal",id:"referencias",children:[C.jsx("h2",{className:"bio__h2",children:"Referências"}),C.jsx("ol",{children:e.references.map((n,a)=>C.jsx("li",{children:n.href!==null?C.jsx("a",{href:n.href,rel:"noopener",children:n.text}):n.text},a))})]}):null]})]})}function G1({content:s}){const e=s.vision;return e===null?C.jsx(Sc,{message:"Manifesto indisponível — rode `npm run content`."}):C.jsxs("article",{className:"vision",children:[C.jsx("h1",{className:"vision__title fade-up",children:e.title}),e.blocks.map((n,a)=>C.jsxs("section",{className:"vision__block reveal",children:[n.title.length>0?C.jsx("h2",{className:"vision__h2",children:n.title}):null,n.paragraphs.map((o,u)=>C.jsx("p",{children:C.jsx(Qu,{html:o})},u))]},a)),e.quotes.map((n,a)=>C.jsx("blockquote",{children:C.jsx(Qu,{html:n})},a))]})}function V1({catalog:s}){const e=Ms(),n=xe.useMemo(()=>s.songs.map(u=>({id:u.id,key:u.key,href:nR(u),title:u.title,artist:u.artist,song:u.song,views:u.views,reactions:u.totalReactions,texture:`/assets/covers/${u.id}.jpg`})),[s.songs]),a=s.songs.reduce((u,c)=>u+c.views,0),o=s.songs.reduce((u,c)=>u+c.totalReactions,0);return C.jsxs(C.Fragment,{children:[C.jsxs("section",{className:"hero hero--compact",children:[C.jsxs("h1",{className:"hero__title fade-up",children:[C.jsxs("picture",{className:"hero__logo",children:[C.jsx("source",{media:"(max-width: 1200px)",srcSet:"/assets/logo-mark-thrash-flat.png"}),C.jsx("img",{src:"/assets/logo-desktop-thrash-flat.png",alt:"maphrasquad",width:1952,height:806})]}),C.jsxs("span",{className:"hero__wordmark",children:["maphra",C.jsx("em",{children:"squad"}),"-br"]})]}),C.jsx("div",{className:"hero__rule fade-up",style:{"--d":".16s"},children:C.jsxs("svg",{viewBox:"0 0 60 24",fill:"none",stroke:"currentColor",strokeWidth:"1.2",children:[C.jsx("path",{d:"M2 12h16M42 12h16"}),C.jsx("path",{d:"M30 3l4 9-4 9-4-9z"}),C.jsx("path",{d:"M22 12l4-3M38 12l-4-3M22 12l4 3M38 12l-4 3"})]})}),C.jsxs("div",{className:"hero__stats fade-up",style:{"--d":".18s"},children:[C.jsxs("div",{className:"stat",children:[C.jsx("b",{"data-count-to":s.songs.length,children:s.songs.length}),C.jsx("span",{children:Yt("stats.covers",e)})]}),C.jsxs("div",{className:"stat",children:[C.jsx("b",{children:d0(a,e)}),C.jsx("span",{children:Yt("stats.views",e)})]}),C.jsxs("div",{className:"stat",children:[C.jsx("b",{"data-count-to":o,children:d0(o,e)}),C.jsx("span",{children:Yt("stats.reactions",e)})]})]})]}),C.jsx(QL,{covers:n})]})}function zM({value:s,media:e,count:n,onRate:a}){return C.jsxs("div",{className:"photo__rating","data-rating":!0,children:[[1,2,3,4,5].map(o=>C.jsx("button",{type:"button",className:"photo__star","aria-pressed":s===o,"aria-label":`Dar nota ${o} de 5`,"data-rate":o,onClick:()=>a(o),children:s>=o?"★":"☆"},o)),C.jsx("span",{className:"photo__avg","aria-hidden":"true",children:n>0?`${e.toFixed(1)} (${n})`:""})]})}function sU({content:s}){const e=s.gallery,[n,a]=xe.useState(null),[o,u]=xe.useState(null),c=xe.useMemo(()=>e===null?[]:e.photos,[e]),d=xe.useMemo(()=>c.map(M=>M.id),[c]),{ratings:p,rate:m}=rU("gallery",d),g=xe.useMemo(()=>e===null?[]:n===null?e.photos:e.albums.find(M=>M.id===n)?.photos??[],[e,n]),_=o===null?-1:g.findIndex(M=>M.id===o),v=_>=0?g[_]:void 0,x=xe.useCallback(M=>{if(_<0||g.length===0)return;const S=(_+M+g.length)%g.length,b=g[S];b!==void 0&&u(b.id)},[_,g]);if(xe.useEffect(()=>{if(v===void 0)return;const M=S=>{S.key==="Escape"&&u(null),S.key==="ArrowLeft"&&x(-1),S.key==="ArrowRight"&&x(1)};return document.addEventListener("keydown",M),()=>document.removeEventListener("keydown",M)},[v,x]),e===null)return C.jsx(Sc,{message:"Galeria indisponível — rode `npm run content`."});const E=n===null?e.albums:e.albums.filter(M=>M.id===n);return C.jsxs("article",{children:[C.jsx("h1",{className:"analysis__title fade-up",children:e.title}),C.jsxs("p",{className:"analysis__lead fade-up",children:[e.photos.length," fotos em ",e.albums.length," álbuns."]}),C.jsxs("nav",{className:"gal-albums album-tabs","aria-label":"Álbuns",children:[C.jsx("button",{type:"button",onClick:()=>a(null),"aria-pressed":n===null,children:"Todos"}),e.albums.map(M=>C.jsx("button",{type:"button",onClick:()=>a(M.id),"aria-pressed":n===M.id,children:M.id},M.id))]}),E.map(M=>C.jsxs("section",{children:[C.jsx("h2",{children:M.id}),M.description!==null?C.jsx("p",{className:"meta",children:M.description}):null,C.jsx("div",{className:"gal-grid",children:M.photos.map(S=>C.jsxs("figure",{className:"card photo-card","data-photo":S.id,children:[C.jsx("button",{type:"button",className:"photo",onClick:()=>u(S.id),"aria-label":`Ampliar ${S.alt}`,children:C.jsx("img",{src:S.src,alt:S.alt,loading:"lazy"})}),C.jsxs("div",{className:"photo-card__bar",children:[C.jsx(fc,{scope:"gallery",target:S.id,label:S.alt,size:34}),C.jsx(zM,{value:p(S.id).mine,media:p(S.id).avg,count:p(S.id).count,onRate:b=>m(S.id,b)})]})]},S.id))})]},M.id)),v!==void 0?C.jsxs("div",{className:"gal-lightbox lightbox",role:"dialog","aria-modal":"true",onClick:()=>u(null),children:[C.jsx("button",{type:"button",className:"gal-lb__close lightbox__close",onClick:()=>u(null),"aria-label":"Fechar",children:"×"}),C.jsx("button",{type:"button",className:"gal-lb__nav gal-lb__nav--prev lightbox__nav lightbox__nav--prev","aria-label":"Foto anterior","data-prev":!0,onClick:M=>{M.stopPropagation(),x(-1)},children:"‹"}),C.jsx("button",{type:"button",className:"gal-lb__nav gal-lb__nav--next lightbox__nav lightbox__nav--next","aria-label":"Próxima foto","data-next":!0,onClick:M=>{M.stopPropagation(),x(1)},children:"›"}),C.jsx("img",{src:v.src,alt:v.alt,onClick:M=>M.stopPropagation()}),C.jsxs("p",{className:"lightbox__count","aria-live":"polite",children:[_+1," de ",g.length]}),C.jsxs("div",{className:"lightbox__bar",onClick:M=>M.stopPropagation(),children:[C.jsx(fc,{scope:"gallery",target:v.id,label:v.alt,size:38}),C.jsx(zM,{value:p(v.id).mine,media:p(v.id).avg,count:p(v.id).count,onRate:M=>m(v.id,M)})]})]}):null]})}function oU({content:s}){const e=s.analysis;return e.length===0?C.jsx(Sc,{message:"Nenhuma análise encontrada."}):C.jsxs("article",{className:"analysis",children:[C.jsx("h1",{className:"analysis__title fade-up",children:"Análises vocais"}),C.jsxs("p",{className:"analysis__lead fade-up",children:[e.reduce((n,a)=>n+a.entries.length,0)," vídeos de análise da voz da MAPHRA."]}),e.map(n=>C.jsxs("section",{className:"analysis-group reveal",children:[C.jsx("h2",{className:"analysis-group__title",children:n.entries[0]?.songKey??n.songKey}),C.jsx("ul",{children:n.entries.map(a=>C.jsxs("li",{children:[C.jsx("a",{href:`/analises/${a.id}/`,children:a.title})," ",C.jsxs("span",{className:"meta",children:["— ",a.channel,", ",qM(a.views)," views"]})]},a.id))})]},n.songKey))]})}function lU({content:s}){const e=s.suggestions;return e.length===0?C.jsx(Sc,{message:"Nenhuma sugestão encontrada."}):C.jsxs("article",{className:"suggestions",children:[C.jsx("h1",{className:"analysis__title fade-up",children:"Músicas para a MAPHRA cover"}),C.jsxs("p",{className:"analysis__lead fade-up",children:[e.length," músicas que combinam com a voz da MAPHRA."]}),C.jsx("div",{className:"grid",children:e.map(n=>C.jsxs("article",{className:"sug reveal",children:[C.jsx("h3",{children:C.jsx("a",{href:`/sugestoes/${n.id}/`,children:n.title})}),C.jsxs("p",{className:"meta",children:[n.artist," · ",n.year]}),C.jsx("p",{children:tR(n.why)})]},n.id))})]})}const n_=Object.freeze(Object.defineProperty({__proto__:null,AnalysesPage:oU,BiographyPage:H1,CoversPage:V1,GalleryPage:sU,SuggestionsPage:lU,VisionPage:G1},Symbol.toStringTag,{value:"Module"})),uU={favoriteId:null,votes:{}};function cU(s){if(!gy(s))return!1;const e=s.favoriteId,n=s.votes;return e!==null&&typeof e!="string"||!gy(n)?!1:Object.values(n).every(a=>typeof a=="number")}function fU(){return VA(Al.favorites,cU,uU)}function u0(s){kA(Al.favorites,s)}function dU(s,e){const n={...s.votes};return s.favoriteId===e?(n[e]=Math.max(0,(n[e]??0)-1),{favoriteId:null,votes:n}):(s.favoriteId!==null&&(n[s.favoriteId]=Math.max(0,(n[s.favoriteId]??0)-1)),n[e]=(n[e]??0)+1,{favoriteId:e,votes:n})}function BM(s){if(typeof s!="object"||s===null)return!1;const e=s,n=e.favoriteId,a=e.votes;return!(n!==null&&typeof n!="string"||typeof a!="object"||a===null)}function hU(){const[s,e]=xe.useState(()=>fU()),[n,a]=xe.useState(!1),[o,u]=xe.useState(null),c=xe.useRef(!0),d=xe.useRef(!1);xe.useEffect(()=>(c.current=!0,()=>{c.current=!1}),[]),xe.useEffect(()=>{const _=new AbortController;return Hi.favorite(xr(),_.signal).then(v=>{if(!(!c.current||_.signal.aborted)&&v.ok&&BM(v.value)){const x={favoriteId:v.value.favoriteId,votes:v.value.votes};e(x),u0(x)}}),()=>_.abort()},[]);const p=xe.useCallback(_=>{if(d.current)return;d.current=!0,a(!0),u(null);const x=s.favoriteId!==_;e(E=>{const M=dU(E,_);return u0(M),M}),Hi.setFavorite({coverId:_,visitorId:xr(),on:x}).then(E=>{if(!c.current)return;if(!E.ok){u(E.error.message);return}const M=E.value;if(BM(M)){const S={favoriteId:M.favoriteId,votes:M.votes};e(S),u0(S)}}).finally(()=>{d.current=!1,c.current&&a(!1)})},[s.favoriteId]),m=xe.useCallback(_=>s.favoriteId===_,[s.favoriteId]),g=xe.useCallback(_=>s.votes[_]??0,[s.votes]);return{state:s,isFavorite:m,votesFor:g,toggle:p,pending:n,error:o}}function pU({songKey:s,atual:e}){const{isFavorite:n,votesFor:a,toggle:o,error:u}=hU(),c=n(s),d=a(s);return C.jsxs(C.Fragment,{children:[C.jsxs("button",{className:`fav${c?" is-active":""}`,id:"fav-btn",type:"button","data-fav-key":s,"data-cover-id":s,"aria-pressed":c,"aria-label":Yt("cover.favorite",e),onClick:()=>o(s),children:[C.jsx("span",{className:"fav__star","aria-hidden":"true",children:C.jsx("svg",{viewBox:"0 0 24 24",fill:"currentColor",children:C.jsx("path",{d:"M12 2l2.6 6.9 7.4.5-5.7 4.8 1.9 7.3L12 17.6 5.8 21.5l1.9-7.3L2 9.4l7.4-.5z"})})}),C.jsxs("span",{className:"fav__text",children:[C.jsx("span",{className:"fav__label",children:Yt("cover.favorite",e)}),C.jsx("span",{className:"fav__state",id:"fav-state",children:c?Yt("fav.on",e):`${d} ${Yt("fav.off",e)}`})]}),C.jsx("span",{className:"fav__count",id:"fav-count",children:d})]}),u===null?null:C.jsx("p",{className:"fav-react__error",role:"status",children:Yt("cover.favError",e)})]})}function HM(s){if(Array.isArray(s))return s;if(s!==null&&typeof s=="object"&&"items"in s){const e=s.items;if(Array.isArray(e))return e}return[]}function mU({song:s,atual:e}){const[n,a]=xe.useState([]),[o,u]=xe.useState(""),[c,d]=xe.useState(""),[p,m]=xe.useState(""),[g,_]=xe.useState(!1);xe.useEffect(()=>{let x=!0;return Hi.community("song",s.key,xr()).then(E=>{!x||!E.ok||a(HM(E.value.comments))}),()=>{x=!1}},[s.key]);const v=async x=>{x.preventDefault();const E=c.trim();if(E.length===0||g)return;_(!0),m("");const M=await Hi.comment({scope:"song",target:s.key,body:E,visitorId:xr()});if(_(!1),!M.ok){m(Yt("common.error",e));return}M.value.comments!==void 0&&a(HM(M.value.comments)),d("")};return C.jsxs("section",{className:"community","data-community":"","data-scope":"song","data-target":s.key,children:[C.jsxs("div",{className:"community__head",children:[C.jsx(fc,{scope:"song",target:s.key,label:s.title,size:40,className:"heart-like--cover"}),C.jsxs("h3",{className:"community__title",children:[e==="en"?"Comments":"Comentários",C.jsx("span",{className:"community__count",children:n.length})]})]}),C.jsx("div",{className:"community__list",children:n.length===0?C.jsx("p",{className:"community__empty",children:e==="en"?"No messages yet. Be the first!":"Nenhum recado ainda. Seja o primeiro!"}):n.map(x=>C.jsxs("div",{className:"community__item",children:[C.jsx("div",{className:"community__meta",children:C.jsx("b",{children:x.author})}),C.jsx("p",{className:"community__body",children:x.body})]},x.id))}),C.jsxs("form",{className:"community__form",onSubmit:x=>{v(x)},children:[C.jsx("input",{className:"community__nick",type:"text",maxLength:24,placeholder:e==="en"?"Your nickname":"Seu apelido","aria-label":e==="en"?"Your nickname":"Seu apelido",value:o,onChange:x=>u(x.target.value)}),C.jsx("textarea",{className:"community__text",maxLength:600,rows:3,placeholder:e==="en"?"Leave a note for the squad…":"Deixe seu recado para a galera…","aria-label":e==="en"?"Leave a note for the squad…":"Deixe seu recado para a galera…",value:c,onChange:x=>d(x.target.value)}),C.jsxs("div",{className:"community__foot",children:[C.jsx("button",{className:"community__send",type:"submit",disabled:g,children:e==="en"?"Send":"Enviar"}),C.jsx("p",{className:"community__error",children:p})]})]})]})}function GM({item:s,index:e,kindLabel:n,atual:a}){const[o,u]=xe.useState(!1);return C.jsxs("article",{className:"rx reveal in","data-searchable":`${s.title} ${s.channel}`.toLowerCase(),children:[o?C.jsx("div",{className:"rx__media is-playing",children:C.jsx("iframe",{src:`${s.embed}${s.embed.includes("?")?"&":"?"}autoplay=1`,title:s.title,allow:"accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",allowFullScreen:!0})}):C.jsxs("button",{className:"rx__media",type:"button","data-embed":s.embed,"aria-label":a==="en"?`Play ${s.title}`:`Tocar ${s.title}`,onClick:()=>u(!0),children:[C.jsx("img",{src:s.thumb,alt:"",loading:"lazy",width:320,height:180,onError:c=>{const d=c.currentTarget;s.thumbFallback&&d.src!==s.thumbFallback&&(d.src=s.thumbFallback)}}),C.jsx("span",{className:"rx__dur",children:s.length||WM(s.lengthSeconds)}),C.jsx("span",{className:"rx__play"})]}),C.jsxs("div",{className:"rx__meta",children:[C.jsxs("span",{className:"rx__rank",children:["#",e+1," · ",n]}),C.jsx("a",{className:"rx__title",href:s.url,target:"_blank",rel:"noopener noreferrer",children:s.title}),C.jsxs("div",{className:"rx__chan",children:[s.avatar?C.jsx("img",{src:s.avatar,alt:"",loading:"lazy"}):null,C.jsx("span",{children:s.channel})]}),C.jsxs("p",{className:"rx__stats",children:[C.jsxs("span",{children:[qM(s.views)," ",a==="en"?"views":"visualizações"]}),C.jsx("span",{className:"dot",children:"·"}),C.jsx("span",{children:YM(s.published)})]}),C.jsx("div",{className:"rx__community",children:C.jsx(fc,{scope:"reaction",target:s.id,label:s.title,size:28})})]})]})}function gU({catalog:s,content:e,songKey:n}){const a=Ms(),o=iR(s.songs,n),u=xe.useMemo(()=>o===void 0||e===void 0?[]:e.analysis.find(p=>p.songKey===o.key)?.entries??[],[o,e]),c=xe.useMemo(()=>o===void 0?[]:[...o.reactions??[]].sort((d,p)=>p.views-d.views),[o]);return o===void 0?C.jsxs("section",{className:"watch",children:[C.jsx("h1",{className:"watch__title",children:Yt("cover.notFound",a)}),C.jsx("p",{className:"blurb",children:C.jsx("code",{children:n})}),C.jsx("p",{children:C.jsx("a",{className:"pill pill--accent",href:"/covers/",children:Yt("cover.allCovers",a)})})]}):C.jsxs(C.Fragment,{children:[C.jsxs("section",{className:"watch","data-cover":o.key,children:[C.jsxs("p",{className:"fade-up in",style:{fontSize:"12px",letterSpacing:"0.18em",textTransform:"uppercase",color:"var(--silver-dim)",margin:"0 0 14px"},children:[C.jsx("a",{href:"/",children:Yt("nav.gallery",a)})," ",C.jsx("span",{style:{opacity:.5},children:"/"})," ",o.artist," — ",o.song]}),C.jsxs("div",{className:"watch__stage fade-up in",children:[C.jsxs("aside",{className:"watch__aside",children:[C.jsx("div",{className:"watch__emblem","aria-hidden":"true",children:C.jsxs("svg",{viewBox:"0 0 100 100",children:[C.jsx("circle",{className:"emblem__disc",cx:"50",cy:"50",r:"47"}),C.jsx("circle",{className:"emblem__ring",cx:"50",cy:"50",r:"39"}),C.jsx("text",{className:"emblem__m",x:"50",y:"73",children:"M"})]})}),C.jsxs("div",{className:"candle","aria-hidden":"true",children:[C.jsx("span",{className:"candle__glow"}),C.jsx("span",{className:"candle__stick"}),C.jsx("span",{className:"candle__flame"})]}),C.jsxs("div",{className:"chan",children:[C.jsx("span",{className:"chan__avatar",style:{display:"grid",placeItems:"center",fontFamily:"var(--font-display)",color:"var(--violet-soft)"},children:"M"}),C.jsxs("div",{children:[C.jsx("div",{className:"chan__name",children:"MAPHRA"}),C.jsx("div",{className:"chan__meta",children:o.artist})]})]}),C.jsx(pU,{songKey:o.key,atual:a}),C.jsx(mU,{song:o,atual:a}),C.jsxs("div",{className:"watch__stats",children:[C.jsxs("span",{className:"pill",children:[d0(o.views,a)," ",a==="en"?"views":"visualizações"]}),C.jsx("span",{className:"pill",children:YM(o.publish)}),C.jsxs("span",{className:"pill",children:[a==="en"?"Duration":"Duração",": ",WM(o.lengthSeconds)]}),u.length>0?C.jsx("a",{className:"pill",href:"#analises",children:a==="en"?"Vocal analyses":"Ver análises vocais"}):null,C.jsx("a",{className:"pill pill--accent",href:o.url,target:"_blank",rel:"noopener noreferrer",children:a==="en"?"Open on YouTube":"Abrir no YouTube"})]})]}),C.jsx("div",{className:"watch__player",children:C.jsx("div",{className:"player","data-player":!0,children:C.jsx("iframe",{src:o.embed,title:o.title,allow:"accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",allowFullScreen:!0,loading:"lazy"})})})]}),C.jsx("h1",{className:"watch__title fade-up in",children:o.title}),C.jsx("p",{className:"blurb fade-up in",children:a==="en"?C.jsxs(C.Fragment,{children:["Vocal cover of ",C.jsx("b",{children:o.song})," (",o.artist,"), published on the MAPHRA channel. Below are"," ",C.jsx("b",{children:"the most watched YouTube reactions"})," to this cover — ordered from highest to lowest views."]}):C.jsxs(C.Fragment,{children:["Cover vocal de ",C.jsx("b",{children:o.song})," (",o.artist,"), publicado no canal MAPHRA. Abaixo estão"," ",C.jsx("b",{children:"as reações mais acessadas do YouTube"})," para este cover — do mais visto para o menos visto. Cada item é embutido e toca direto na página."]})})]}),C.jsxs("div",{id:"watch-collections",children:[u.length>0?C.jsxs("section",{className:"section",id:"analises",children:[C.jsxs("div",{className:"section__head reveal in",children:[C.jsxs("h2",{className:"section__title",children:[C.jsx("span",{className:"st-main",children:a==="en"?"Vocal analyses":"Análises vocais"}),C.jsx("span",{className:"st-sub",children:a==="en"?"Singing teachers and vocal coaches breaking down this cover":"Professores de canto e vocal coaches analisando este cover"})]}),C.jsxs("div",{className:"section__aside",children:[C.jsx("a",{className:"analysis-group__link",href:"/analises/",children:a==="en"?"All analyses":"Todas as análises"}),C.jsxs("span",{className:"pill pill--accent",children:[u.length," ",a==="en"?"analyses":"análises"]})]})]}),C.jsx("div",{className:"rx-grid",id:"analysis-grid",children:u.map((d,p)=>C.jsx(GM,{item:d,index:p,kindLabel:a==="en"?"Vocal analysis":"Análise vocal",atual:a},d.id))})]}):null,C.jsxs("section",{className:"section",id:"reacoes",children:[C.jsxs("div",{className:"count-hero reveal in",children:[C.jsx("div",{className:"count-hero__num","data-count-to":o.totalReactions,children:o.totalReactions}),C.jsxs("div",{className:"count-hero__label",children:[C.jsx("span",{children:Yt("cover.reactionsHeading",a)}),C.jsx("small",{children:a==="en"?"Found on YouTube · most viewed first":"Encontradas no YouTube · do mais visto para o menos visto"})]}),C.jsx("div",{className:"count-hero__spark",children:C.jsxs("svg",{className:"crest",viewBox:"0 0 40 40",fill:"none",stroke:"currentColor",strokeWidth:"1",children:[C.jsx("path",{d:"M20 3l14 7v12c0 8-6 12-14 15C12 34 6 30 6 22V10z"}),C.jsx("path",{d:"M14 27V13l6 8 6-8v14"})]})})]}),C.jsxs("div",{className:"section__head reveal in",children:[C.jsxs("h2",{className:"section__title",children:[C.jsx("span",{className:"st-main",children:Yt("cover.reactionsHeading",a)}),C.jsx("span",{className:"st-sub",children:a==="en"?"Found on YouTube · most viewed first":"Encontradas no YouTube · do mais visto para o menos visto"})]}),C.jsx("div",{className:"section__aside",children:C.jsx("span",{className:"pill pill--accent",children:a==="en"?"Most viewed first":"Mais vistos primeiro"})})]}),C.jsx("div",{className:"rx-grid",id:"rx-grid",children:c.length===0?C.jsx("p",{className:"empty",children:Yt("cover.noReactions",a)}):c.map((d,p)=>C.jsx(GM,{item:d,index:p,kindLabel:a==="en"?"Reaction":"Reação",atual:a},d.id))})]})]})]})}function _U({favorite:s,nick:e}){if(s==null)return null;const n=e==null||e.length===0?"":` de @${e}`,a=s.votes===1?"1 pessoa":`${s.votes} pessoas`;return C.jsxs("section",{className:"profile-favorite","data-profile-favorite":s.id,children:[C.jsxs("h2",{children:["Favorita",n]}),C.jsxs("div",{className:"profile-favorite__row",children:[C.jsx("img",{src:s.image,alt:s.title,width:160,height:90,loading:"lazy"}),C.jsxs("p",{children:[C.jsx("strong",{children:s.title}),C.jsxs("span",{className:"meta",children:[" ","· ",s.artist," · ",a]})]})]}),C.jsxs("p",{children:[C.jsx("a",{href:`/covers/${encodeURIComponent(s.id)}/`,children:"Ouvir no app"})," ·"," ",C.jsx("a",{href:s.page,children:"Ver no site"})," ·"," ",C.jsx("a",{href:s.youtubeUrl,target:"_blank",rel:"noopener noreferrer",children:"YouTube"})]})]})}function vU(s){if(typeof s!="object"||s===null)return null;const e=s,n=e.profile;if(typeof n!="object"||n===null)return null;const a=n;if(typeof a.nick!="string")return null;const o=e.favorite,u={nick:typeof a.nick=="string"?a.nick:null,displayName:typeof a.displayName=="string"?a.displayName:null,bio:typeof a.bio=="string"?a.bio:null,country:typeof a.country=="string"?a.country:null,isPrivate:a.isPrivate===!0},c=Array.isArray(e.arts)?e.arts:[],d=Array.isArray(e.songs)?e.songs:[];return{profile:u,favorite:typeof o=="object"&&o!==null?o:null,arts:c,songs:d}}function xU({nick:s}){const[e,n]=xe.useState({kind:"loading"});if(xe.useEffect(()=>{const d=new AbortController;return n({kind:"loading"}),Hi.publicProfile(s,d.signal).then(p=>{if(d.signal.aborted)return;if(!p.ok){n({kind:"erro",mensagem:p.error.status===404?"Perfil indisponível (pode não existir ou ser privado).":"Não foi possível carregar o perfil agora."});return}const m=vU(p.value);if(m===null){n({kind:"erro",mensagem:"Resposta de perfil inesperada."});return}n({kind:"ok",dados:m})}),()=>d.abort()},[s]),e.kind==="loading")return C.jsx("p",{className:"empty",children:"Carregando perfil…"});if(e.kind==="erro")return C.jsxs("article",{children:[C.jsx("h1",{children:"Perfil"}),C.jsx("p",{className:"empty","data-profile-error":!0,children:e.mensagem})]});const{profile:a,favorite:o,arts:u,songs:c}=e.dados;return C.jsxs("article",{className:"profile","data-profile":a.nick??s,children:[C.jsxs("header",{children:[C.jsx("h1",{children:a.displayName??a.nick}),a.nick===null?null:C.jsxs("p",{className:"meta",children:["@",a.nick]}),a.bio===null||a.bio.length===0?null:C.jsx("p",{className:"lead",children:a.bio})]}),C.jsx(_U,{favorite:o,nick:a.nick}),c===void 0||c.length===0?null:C.jsxs("section",{children:[C.jsx("h2",{children:"Músicas deste perfil"}),C.jsx("ul",{children:c.map(d=>C.jsxs("li",{children:[C.jsx("a",{href:`/covers/${d.key}/`,children:d.title}),d.artist===void 0?null:C.jsxs("span",{className:"meta",children:[" — ",d.artist]})]},d.key))})]}),u===void 0||u.length===0?null:C.jsxs("section",{children:[C.jsxs("h2",{children:["Artes (",u.length,")"]}),C.jsx("div",{className:"grid",children:u.map(d=>C.jsxs("figure",{className:"card",children:[C.jsx("img",{src:`/api/profiles/${encodeURIComponent(a.nick??s)}/arts/${encodeURIComponent(d.id)}/img`,alt:d.title??"arte",loading:"lazy"}),d.title===null||d.title===void 0?null:C.jsx("figcaption",{children:d.title}),C.jsx(fc,{scope:"gallery",target:d.id,label:d.title??"arte do perfil",size:34})]},d.id))})]})]})}const SU="/assets/search-index.json",yU=40;function MU(s,e,n){const a=(s.tags??[]).map(h0),o=h0([s.title,s.description,s.content??""].join(" "));return e.startsWith("#")?a.some(u=>u===n||u.startsWith(n)):o.includes(n)||a.some(u=>u.includes(n))}function EU(){return Array.from(document.querySelectorAll("[data-searchable]")).map(s=>{const e=s.dataset.searchable??s.textContent??"",n=(e.match(/#[A-Za-z0-9_-]+/g)??[]).map(c=>c.slice(1)),a=s.closest("article"),o=a?.id!==void 0&&a.id.length>0?`#${a.id}`:location.pathname;return{type:"Nesta página",title:s.querySelector("h1,h2,h3")?.textContent??"Conteúdo",description:e.slice(0,140),content:e,tags:n,url:o}})}function bU(s){const e=new Set,n=[];for(const a of s){const o=`${a.url}|${a.title}`;if(!e.has(o)&&(e.add(o),n.push(a),n.length>=yU))break}return n}function TU(s){const[e,n]=s.split("?"),a=(e??"").replace(/^\.?\//,"").split("#")[0]??"";if(a===""||a==="index.html")return"/app/";if(a==="blog.html"){const o=new URLSearchParams(n??"").get("article");return o===null?"/blog.html":`/blog/${encodeURIComponent(o)}/`}if(a==="galeria.html")return"/app/galeria/";if(a==="perfil.html")return"/app/timeline/";if(["biografia.html","visao.html","rankings.html","convidados.html","conta.html"].includes(a)){const o=a.replace(".html","");return o==="convidados"||o==="rankings"||o==="conta"?"/app/":`/app/${o}/`}return a.startsWith("cover/")?`/app/${a.replace(/\/?$/,"/")}`:`/app/covers/${encodeURIComponent(a.replace(/\.html$/,""))}/`}function AU({onPick:s}){const e=Ms(),[n,a]=xe.useState(""),[o,u]=xe.useState([]),[c,d]=xe.useState([]),[p,m]=xe.useState(!1),g=xe.useRef(null),_=xe.useRef(0);xe.useEffect(()=>{let E=!0;return Wu(SU,[]).then(M=>{E&&u(M)}),()=>{E=!1}},[]),xe.useEffect(()=>{const E=n.trim();if(E.length<2){d([]);return}const M=++_.current;Hi.searchPosts(E).then(S=>{if(M!==_.current||!S.ok)return;const b=S.value.posts;d(b.map(A=>({type:"Post da comunidade",title:A.title,description:A.body.slice(0,160),content:A.body,tags:A.tags,url:A.nick!==null?`/perfil/${encodeURIComponent(A.nick)}/`:"/timeline/"})))})},[n]);const v=xe.useMemo(()=>{const E=n.trim();if(E.length===0)return[];const M=h0(E.replace(/^#/,"")),S=o.filter(b=>MU(b,E,M));return bU([...S,...EU(),...c])},[n,o,c]);xe.useEffect(()=>{if(!p)return;const E=M=>{const S=M.target;S instanceof Node&&g.current?.contains(S)===!0||m(!1)};return document.addEventListener("click",E),()=>document.removeEventListener("click",E)},[p]);const x=xe.useCallback(E=>{if(m(!1),s!==void 0){s(E);return}window.history.pushState({},"",TU(E.url)),window.dispatchEvent(new PopStateEvent("popstate"))},[s]);return C.jsxs("div",{className:"search",ref:g,children:[C.jsx("input",{id:"q",type:"search",className:"search__input",placeholder:Yt("search.placeholder",e),"aria-label":Yt("search.label",e),value:n,onChange:E=>{a(E.target.value),m(!0)},onKeyDown:E=>{if(E.key==="Escape"&&(a(""),m(!1)),E.key==="Enter"){const M=v[0];M!==void 0&&x(M)}},onFocus:()=>m(!0)}),p&&n.trim().length>0?C.jsx("div",{className:"search__results",role:"region","aria-live":"polite","data-search-results":!0,children:v.length===0?C.jsxs("p",{className:"search__empty",children:[Yt("search.empty",e)," “",n.trim(),"”."]}):C.jsx("ul",{children:v.map((E,M)=>C.jsx("li",{children:C.jsxs("button",{type:"button",onClick:()=>x(E),children:[C.jsx("span",{className:"search__type",children:E.type}),C.jsx("span",{className:"search__title",children:E.title}),C.jsx("span",{className:"search__desc",children:E.description})]})},`${E.url}|${E.title}|${M}`))})}):null]})}function RU(){const s=Ms(),e=n=>{QA(n)};return C.jsxs("div",{className:"lang-toggle",role:"group","aria-label":Yt("lang.label",s),children:[C.jsx("button",{type:"button","data-lang":"pt",className:s==="pt"?"is-active":void 0,"aria-pressed":s==="pt","aria-label":"Português",title:"Português",onClick:()=>e("pt"),children:C.jsx("img",{src:"/assets/brazil-flag.png",alt:"PT",width:24,height:24})}),C.jsx("button",{type:"button","data-lang":"en",className:s==="en"?"is-active":void 0,"aria-pressed":s==="en","aria-label":"English",title:"English",onClick:()=>e("en"),children:C.jsx("img",{src:"/assets/eua-flag.png",alt:"EN",width:24,height:24})})]})}function CU({links:s,path:e}){const n=Ms(),[a,o]=xe.useState(!1),u=xe.useRef(null);return xe.useEffect(()=>{o(!1)},[e]),xe.useEffect(()=>{if(!a)return;const c=d=>{d.key==="Escape"&&o(!1)};return document.addEventListener("keydown",c),()=>document.removeEventListener("keydown",c)},[a]),C.jsxs(C.Fragment,{children:[C.jsxs("button",{type:"button",className:"menu-toggle","aria-expanded":a,"aria-controls":"menu-mobile","aria-label":Yt(a?"menu.close":"menu.open",n),onClick:()=>o(c=>!c),children:[C.jsx("span",{"aria-hidden":"true"}),C.jsx("span",{"aria-hidden":"true"}),C.jsx("span",{"aria-hidden":"true"})]}),C.jsx("div",{id:"menu-mobile",ref:u,className:a?"menu-drawer is-open":"menu-drawer",hidden:!a,children:C.jsx("nav",{className:"nav","aria-label":"Principal (mobile)",children:s.map(c=>C.jsx("a",{href:c.href,className:e===c.href?"is-active":void 0,"aria-current":e===c.href?"page":void 0,children:c.label},c.href))})})]})}function wU(){const{path:s}=hc();xe.useEffect(()=>{let e=null,n=!1;const a=()=>{if(n||e!==null)return;const c=Array.from(document.querySelectorAll(".reveal, .fade-up"));if(c.length===0)return;if(!("IntersectionObserver"in window)){for(const p of c)p.classList.add("in");return}const d=new IntersectionObserver(p=>{for(const m of p)m.isIntersecting&&(m.target.classList.add("in"),d.unobserve(m.target))},{threshold:.03,rootMargin:"0px 0px 10% 0px"});e=d,c.forEach((p,m)=>{const g=p;if(g.style.getPropertyValue("--d")===""){const _=Math.min(m%8,7)*.07;g.style.setProperty("--d",`${_.toFixed(2)}s`)}d.observe(g)})};a();const o=window.setTimeout(a,60),u=window.setTimeout(a,400);return()=>{n=!0,window.clearTimeout(o),window.clearTimeout(u),e?.disconnect()}},[s])}const md={thrash:{v:["205, 205, 212","150, 150, 160","230, 230, 235"],t:["120, 120, 130","165, 165, 175"],pool:["42, 42, 48","24, 24, 28","14, 14, 18"]},goth:{v:["255, 255, 255","232, 232, 232","255, 255, 255"],t:["210, 210, 210","170, 170, 170"],pool:["255, 255, 255","72, 72, 72","24, 24, 24"]},cyberpunk:{v:["255, 79, 216","255, 45, 149","34, 240, 255"],t:["0, 229, 255","120, 240, 255"],pool:["255, 45, 149","122, 32, 255","0, 229, 255"]}},hr=(s,e)=>s+Math.random()*(e-s);function NU(){const s=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,e=document.createElement("canvas");e.className="embers",e.setAttribute("aria-hidden","true"),document.body.insertBefore(e,document.body.firstChild);const n=e.getContext("2d");if(n===null)return e.remove(),()=>{};const a=Math.min(window.devicePixelRatio||1,2);let o=0,u=0,c=[],d=[],p=md[document.documentElement.getAttribute("data-theme")??"thrash"]??md.thrash;function m(){const A=Math.round(Math.min(70,Math.max(30,o*u/3e4)));c=[];for(let O=0;O<A;O++){const I=Math.random()<.18?p.t:p.v;c.push({x:hr(0,o),y:hr(0,u),r:hr(1.2,5.6),c:I[Math.floor(Math.random()*I.length)]??"255, 255, 255",a:hr(.14,.52),vx:hr(-.05,.05),vy:hr(-.16,-.03),ph:hr(0,Math.PI*2),sp:hr(.004,.014),blur:Math.random()<.45})}d=[{x:o*.08,y:u*.86,r:Math.max(o,u)*.42,a:.16,ph:0},{x:o*.93,y:u*.22,r:Math.max(o,u)*.34,a:.09,ph:2.1},{x:o*.55,y:u*1.02,r:Math.max(o,u)*.5,a:.1,ph:4.4}]}function g(){o=window.innerWidth,u=window.innerHeight,e.width=Math.floor(o*a),e.height=Math.floor(u*a),e.style.width=`${o}px`,e.style.height=`${u}px`,n.setTransform(a,0,0,a,0,0),m()}function _(A){const O=n,w=O.createRadialGradient(A.x,A.y,0,A.x,A.y,A.r*3.4);w.addColorStop(0,`rgba(${A.c},${A.a})`),w.addColorStop(.35,`rgba(${A.c},${A.a*.45})`),w.addColorStop(1,`rgba(${A.c},0)`),O.fillStyle=w,O.beginPath(),O.arc(A.x,A.y,A.r*3.4,0,Math.PI*2),O.fill(),A.blur&&(O.globalAlpha=.5,O.beginPath(),O.arc(A.x,A.y,A.r*.55,0,Math.PI*2),O.fillStyle=`rgba(${A.c},${A.a*.9})`,O.fill(),O.globalAlpha=1)}function v(A){const O=n;O.clearRect(0,0,o,u),O.globalCompositeOperation="lighter";for(const w of d){const I=.82+.18*Math.sin(A*.0016+w.ph)*Math.sin(A*.0041+w.ph*1.7),F=O.createRadialGradient(w.x,w.y,0,w.x,w.y,w.r);F.addColorStop(0,`rgba(${p.pool[0]},${w.a*I})`),F.addColorStop(.45,`rgba(${p.pool[1]},${w.a*I*.4})`),F.addColorStop(1,`rgba(${p.pool[2]},0)`),O.fillStyle=F,O.fillRect(0,0,o,u)}for(const w of c){w.x+=w.vx,w.y+=w.vy,w.y<-30&&(w.y=u+20,w.x=hr(0,o)),w.x<-30&&(w.x=o+20),w.x>o+30&&(w.x=-20);const I=.72+.28*Math.sin(A*w.sp*9+w.ph)*Math.sin(A*w.sp*4+w.ph*2.3);w.a=Math.max(.06,Math.min(.9,w.a*(.985+.015*I))),_(w)}O.globalCompositeOperation="source-over"}let x=null;const E=A=>{v(A),x=requestAnimationFrame(E)},M=()=>g();window.addEventListener("resize",M);const S=A=>{const O=A.detail?.theme;O!==void 0&&md[O]!==void 0&&(p=md[O]),m(),v(performance.now())};document.addEventListener("themechange",S);const b=()=>{document.hidden?(x!==null&&cancelAnimationFrame(x),x=null):x===null&&(x=requestAnimationFrame(E))};return document.addEventListener("visibilitychange",b),g(),s?v(2400):x=requestAnimationFrame(E),()=>{x!==null&&cancelAnimationFrame(x),window.removeEventListener("resize",M),document.removeEventListener("themechange",S),document.removeEventListener("visibilitychange",b),e.remove()}}function DU(){xe.useEffect(()=>NU(),[])}const LU=xe.lazy(()=>dc(()=>Promise.resolve().then(()=>n_),void 0,import.meta.url).then(s=>({default:s.GalleryPage}))),UU=xe.lazy(()=>dc(()=>Promise.resolve().then(()=>n_),void 0,import.meta.url).then(s=>({default:s.AnalysesPage}))),OU=xe.lazy(()=>dc(()=>import("./mcp-D_HqDr7m.js"),[],import.meta.url).then(s=>({default:s.McpPanel}))),PU=xe.lazy(()=>dc(()=>Promise.resolve().then(()=>n_),void 0,import.meta.url).then(s=>({default:s.SuggestionsPage}))),IU=xe.lazy(()=>dc(()=>import("./timeline-B5zlr9uT.js"),[],import.meta.url).then(s=>({default:s.TimelinePage})));function FU(){const[s,e]=xe.useState({catalog:FA,content:c0});return xe.useEffect(()=>{let n=!0;return Promise.all([zA(),HA()]).then(([a,o])=>{n&&e({catalog:a,content:o})}),()=>{n=!1}},[]),s}function zU(s){return{generatedAt:s.generatedAt,channel:{name:"MAPHRA",channelId:"",avatar:null},totals:{songs:s.songs.length,reactions:0,views:0},songs:s.songs}}const BU=[{href:"/",key:"nav.home"},{href:"/covers/",key:"nav.covers"},{href:"/biografia/",key:"nav.bio"},{href:"/visao/",key:"nav.vision"},{href:"/galeria/",key:"nav.gallery"},{href:"/analises/",key:"nav.analysis"},{href:"/sugestoes/",key:"nav.suggestions"},{href:"/timeline/",key:"nav.posts"},{href:"/mcp/",key:"nav.mcp"}];function HU(){const{path:s}=hc(),e=Ms(),n=BU.map(a=>({href:a.href,label:Yt(a.key,e)}));return C.jsxs("header",{className:"site-header",children:[C.jsxs("a",{className:"brand",href:"/","aria-label":"maphrasquad",children:[C.jsx("picture",{className:"brand__logo",children:C.jsx("img",{src:"/assets/logo-mark-thrash-flat.png",alt:"maphrasquad",width:1919,height:488})}),C.jsx("span",{className:"brand__wordmark","aria-hidden":"true",children:"maphrasquad"})]}),C.jsx("nav",{className:"nav","aria-label":"Principal",children:n.map(a=>C.jsx("a",{href:a.href,className:s===a.href?"is-active":void 0,"aria-current":s===a.href?"page":void 0,children:a.label},a.href))}),C.jsxs("div",{className:"header-right",children:[C.jsx(AU,{}),C.jsx(RU,{}),C.jsx(CU,{links:n,path:s})]})]})}function GU({path:s}){return C.jsxs("article",{children:[C.jsx("h1",{children:"Página não encontrada"}),C.jsxs("p",{className:"lead",children:["A rota ",C.jsx("code",{children:s})," não existe neste app. Os links do menu levam ao conteúdo disponível."]}),C.jsxs("ul",{children:[C.jsx("li",{children:C.jsx("a",{href:"/covers/",children:"Covers"})}),C.jsx("li",{children:C.jsx("a",{href:"/biografia/",children:"Biografia"})}),C.jsx("li",{children:C.jsx("a",{href:"/galeria/",children:"Galeria"})})]})]})}function VU(){const{path:s}=hc(),{catalog:e,content:n}=FU(),a=zU(e);if(s==="/"||s==="/covers/")return C.jsx(V1,{catalog:a});if(s==="/biografia/")return C.jsx(H1,{content:n});if(s==="/visao/")return C.jsx(G1,{content:n});if(s==="/galeria/")return C.jsx(xe.Suspense,{fallback:C.jsx("p",{children:"Carregando galeria…"}),children:C.jsx(LU,{content:n})});if(s==="/analises/")return C.jsx(xe.Suspense,{fallback:C.jsx("p",{children:"Carregando análises…"}),children:C.jsx(UU,{content:n})});if(s==="/mcp/")return C.jsx(xe.Suspense,{fallback:C.jsx("p",{children:"Carregando MCP…"}),children:C.jsx(OU,{})});if(s==="/sugestoes/")return C.jsx(xe.Suspense,{fallback:C.jsx("p",{children:"Carregando sugestões…"}),children:C.jsx(PU,{content:n})});const o=s.match(/^\/covers?\/([^/]+)\/$/);if(o!==null&&o[1]!==void 0)return C.jsx(gU,{catalog:a,content:n,songKey:o[1]});const u=s.match(/^\/perfil\/([a-z0-9_-]{2,32})\/$/);if(u!==null&&u[1]!==void 0)return C.jsx(xU,{nick:u[1]});if(s==="/timeline/")return C.jsx(xe.Suspense,{fallback:C.jsx("p",{children:"Carregando posts…"}),children:C.jsx(IU,{catalog:e})});const c=s.match(/^\/(covers|reacoes|analises|sugestoes|blog)\/([^/]+)\/$/);return c!==null?C.jsxs("article",{children:[C.jsx("h1",{children:"Conteúdo gerado"}),C.jsx("p",{className:"lead",children:"Esta rota é servida pelo HTML estático gerado. Abra o arquivo correspondente para ver a página completa com reações e player."}),C.jsx("p",{children:C.jsx("a",{href:`/${c[1]}/${c[2]}.html`,children:"Abrir versão estática"})})]}):C.jsx(GU,{path:s})}function kU(s){return s==="/"||s==="/covers/"?{body:"page-fixed",main:"index"}:{body:"",main:""}}function XU(){const{path:s}=hc(),e=Ms(),n=kU(s);return wU(),DU(),xe.useEffect(()=>{const a=document.documentElement;if(a.getAttribute("data-theme")===null){const o=localStorage.getItem("maphra-theme");a.setAttribute("data-theme",o==="goth"||o==="cyber"?o==="cyber"?"cyberpunk":"goth":"thrash")}},[]),xe.useEffect(()=>{const a=document.body;return a.className=n.body,document.documentElement.classList.toggle("no-scroll",n.body==="page-fixed"),()=>{a.className="",document.documentElement.classList.remove("no-scroll")}},[n.body]),C.jsxs(C.Fragment,{children:[C.jsx(HU,{}),C.jsx("main",{className:n.main===""?void 0:n.main,children:C.jsx(VU,{})}),C.jsxs("footer",{className:"site-footer",children:[C.jsxs("svg",{className:"crest",viewBox:"0 0 40 40",fill:"none",stroke:"currentColor",strokeWidth:"1","aria-hidden":"true",children:[C.jsx("path",{d:"M20 3l14 7v12c0 8-6 12-14 15C12 34 6 30 6 22V10z"}),C.jsx("path",{d:"M14 27V13l6 8 6-8v14"})]}),C.jsxs("nav",{className:"footer__nav",children:[C.jsx("a",{href:"/galeria/",children:Yt("nav.gallery",e)}),C.jsx("span",{className:"footer__sep",children:"·"}),C.jsx("a",{href:"/biografia/",children:Yt("nav.bio",e)}),C.jsx("span",{className:"footer__sep",children:"·"}),C.jsx("a",{href:"/covers/",children:Yt("nav.covers",e)})]}),C.jsxs("p",{className:"footer__legal",children:["© ",new Date().getFullYear()," maphrasquad — ",Yt("footer.legal",e)]})]})]})}function qU(){return C.jsx(UA,{children:C.jsx(XU,{})})}const VM=document.getElementById("root");VM!==null&&LA.createRoot(VM).render(C.jsx(qU,{}));export{fc as H,Hi as a,qM as c,WM as d,C as j,xe as r};
//# sourceMappingURL=app-B60-nCZd.js.map
