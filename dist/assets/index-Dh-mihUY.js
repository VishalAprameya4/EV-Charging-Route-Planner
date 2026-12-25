(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const f of c.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&r(f)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function r(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();function wM(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Fd={exports:{}},pe={};var iy;function RM(){if(iy)return pe;iy=1;var s=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),f=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),v=Symbol.for("react.view_transition"),y=Symbol.iterator;function T(V){return V===null||typeof V!="object"?null:(V=y&&V[y]||V["@@iterator"],typeof V=="function"?V:null)}var R={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,x={};function O(V,gt,it){this.props=V,this.context=gt,this.refs=x,this.updater=it||R}O.prototype.isReactComponent={},O.prototype.setState=function(V,gt){if(typeof V!="object"&&typeof V!="function"&&V!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,V,gt,"setState")},O.prototype.forceUpdate=function(V){this.updater.enqueueForceUpdate(this,V,"forceUpdate")};function z(){}z.prototype=O.prototype;function U(V,gt,it){this.props=V,this.context=gt,this.refs=x,this.updater=it||R}var H=U.prototype=new z;H.constructor=U,E(H,O.prototype),H.isPureReactComponent=!0;var B=Array.isArray;function N(){}var I={H:null,A:null,T:null,S:null},D=Object.prototype.hasOwnProperty;function C(V,gt,it){var ut=it.ref;return{$$typeof:s,type:V,key:gt,ref:ut!==void 0?ut:null,props:it}}function G(V,gt){return C(V.type,gt,V.props)}function nt(V){return typeof V=="object"&&V!==null&&V.$$typeof===s}function mt(V){var gt={"=":"=0",":":"=2"};return"$"+V.replace(/[=:]/g,function(it){return gt[it]})}var _t=/\/+/g;function lt(V,gt){return typeof V=="object"&&V!==null&&V.key!=null?mt(""+V.key):gt.toString(36)}function Y(V){switch(V.status){case"fulfilled":return V.value;case"rejected":throw V.reason;default:switch(typeof V.status=="string"?V.then(N,N):(V.status="pending",V.then(function(gt){V.status==="pending"&&(V.status="fulfilled",V.value=gt)},function(gt){V.status==="pending"&&(V.status="rejected",V.reason=gt)})),V.status){case"fulfilled":return V.value;case"rejected":throw V.reason}}throw V}function ct(V,gt,it,ut,rt){var Mt=typeof V;(Mt==="undefined"||Mt==="boolean")&&(V=null);var wt=!1;if(V===null)wt=!0;else switch(Mt){case"bigint":case"string":case"number":wt=!0;break;case"object":switch(V.$$typeof){case s:case t:wt=!0;break;case _:return wt=V._init,ct(wt(V._payload),gt,it,ut,rt)}}if(wt)return rt=rt(V),wt=ut===""?"."+lt(V,0):ut,B(rt)?(it="",wt!=null&&(it=wt.replace(_t,"$&/")+"/"),ct(rt,gt,it,"",function(k){return k})):rt!=null&&(nt(rt)&&(rt=G(rt,it+(rt.key==null||V&&V.key===rt.key?"":(""+rt.key).replace(_t,"$&/")+"/")+wt)),gt.push(rt)),1;wt=0;var St=ut===""?".":ut+":";if(B(V))for(var Qt=0;Qt<V.length;Qt++)ut=V[Qt],Mt=St+lt(ut,Qt),wt+=ct(ut,gt,it,Mt,rt);else if(Qt=T(V),typeof Qt=="function")for(V=Qt.call(V),Qt=0;!(ut=V.next()).done;)ut=ut.value,Mt=St+lt(ut,Qt++),wt+=ct(ut,gt,it,Mt,rt);else if(Mt==="object"){if(typeof V.then=="function")return ct(Y(V),gt,it,ut,rt);throw gt=String(V),Error("Objects are not valid as a React child (found: "+(gt==="[object Object]"?"object with keys {"+Object.keys(V).join(", ")+"}":gt)+"). If you meant to render a collection of children, use an array instead.")}return wt}function Z(V,gt,it){if(V==null)return V;var ut=[],rt=0;return ct(V,ut,"","",function(Mt){return gt.call(it,Mt,rt++)}),ut}function Tt(V){if(V._status===-1){var gt=V._result,it=gt();it.then(function(ut){(V._status===0||V._status===-1)&&(V._status=1,V._result=ut,it.status===void 0&&(it.status="fulfilled",it.value=ut))},function(ut){(V._status===0||V._status===-1)&&(V._status=2,V._result=ut,it.status===void 0&&(it.status="rejected",it.reason=ut))}),V._status===-1&&(V._status=0,V._result=it)}if(V._status===1)return V._result.default;throw V._result}var Rt=typeof reportError=="function"?reportError:function(V){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var gt=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof V=="object"&&V!==null&&typeof V.message=="string"?String(V.message):String(V),error:V});if(!window.dispatchEvent(gt))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",V);return}console.error(V)};function Wt(V){var gt=I.T,it={};it.types=gt!==null?gt.types:null,I.T=it;try{var ut=V(),rt=I.S;rt!==null&&rt(it,ut),typeof ut=="object"&&ut!==null&&typeof ut.then=="function"&&ut.then(N,Rt)}catch(Mt){Rt(Mt)}finally{gt!==null&&it.types!==null&&(gt.types=it.types),I.T=gt}}function se(V){var gt=I.T;if(gt!==null){var it=gt.types;it===null?gt.types=[V]:it.indexOf(V)===-1&&it.push(V)}else Wt(se.bind(null,V))}var ue={map:Z,forEach:function(V,gt,it){Z(V,function(){gt.apply(this,arguments)},it)},count:function(V){var gt=0;return Z(V,function(){gt++}),gt},toArray:function(V){return Z(V,function(gt){return gt})||[]},only:function(V){if(!nt(V))throw Error("React.Children.only expected to receive a single React element child.");return V}};return pe.Activity=g,pe.Children=ue,pe.Component=O,pe.Fragment=i,pe.Profiler=l,pe.PureComponent=U,pe.StrictMode=r,pe.Suspense=p,pe.ViewTransition=v,pe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=I,pe.__COMPILER_RUNTIME={__proto__:null,c:function(V){return I.H.useMemoCache(V)}},pe.addTransitionType=se,pe.cache=function(V){return function(){return V.apply(null,arguments)}},pe.cacheSignal=function(){return null},pe.cloneElement=function(V,gt,it){if(V==null)throw Error("The argument must be a React element, but you passed "+V+".");var ut=E({},V.props),rt=V.key;if(gt!=null)for(Mt in gt.key!==void 0&&(rt=""+gt.key),gt)!D.call(gt,Mt)||Mt==="key"||Mt==="__self"||Mt==="__source"||Mt==="ref"&&gt.ref===void 0||(ut[Mt]=gt[Mt]);var Mt=arguments.length-2;if(Mt===1)ut.children=it;else if(1<Mt){for(var wt=Array(Mt),St=0;St<Mt;St++)wt[St]=arguments[St+2];ut.children=wt}return C(V.type,rt,ut)},pe.createContext=function(V){return V={$$typeof:f,_currentValue:V,_currentValue2:V,_threadCount:0,Provider:null,Consumer:null},V.Provider=V,V.Consumer={$$typeof:c,_context:V},V},pe.createElement=function(V,gt,it){var ut,rt={},Mt=null;if(gt!=null)for(ut in gt.key!==void 0&&(Mt=""+gt.key),gt)D.call(gt,ut)&&ut!=="key"&&ut!=="__self"&&ut!=="__source"&&(rt[ut]=gt[ut]);var wt=arguments.length-2;if(wt===1)rt.children=it;else if(1<wt){for(var St=Array(wt),Qt=0;Qt<wt;Qt++)St[Qt]=arguments[Qt+2];rt.children=St}if(V&&V.defaultProps)for(ut in wt=V.defaultProps,wt)rt[ut]===void 0&&(rt[ut]=wt[ut]);return C(V,Mt,rt)},pe.createRef=function(){return{current:null}},pe.forwardRef=function(V){return{$$typeof:d,render:V}},pe.isValidElement=nt,pe.lazy=function(V){return{$$typeof:_,_payload:{_status:-1,_result:V},_init:Tt}},pe.memo=function(V,gt){return{$$typeof:m,type:V,compare:gt===void 0?null:gt}},pe.startTransition=Wt,pe.unstable_useCacheRefresh=function(){return I.H.useCacheRefresh()},pe.use=function(V){return I.H.use(V)},pe.useActionState=function(V,gt,it){return I.H.useActionState(V,gt,it)},pe.useCallback=function(V,gt){return I.H.useCallback(V,gt)},pe.useContext=function(V){return I.H.useContext(V)},pe.useDebugValue=function(){},pe.useDeferredValue=function(V,gt){return I.H.useDeferredValue(V,gt)},pe.useEffect=function(V,gt){return I.H.useEffect(V,gt)},pe.useEffectEvent=function(V){return I.H.useEffectEvent(V)},pe.useId=function(){return I.H.useId()},pe.useImperativeHandle=function(V,gt,it){return I.H.useImperativeHandle(V,gt,it)},pe.useInsertionEffect=function(V,gt){return I.H.useInsertionEffect(V,gt)},pe.useLayoutEffect=function(V,gt){return I.H.useLayoutEffect(V,gt)},pe.useMemo=function(V,gt){return I.H.useMemo(V,gt)},pe.useOptimistic=function(V,gt){return I.H.useOptimistic(V,gt)},pe.useReducer=function(V,gt,it){return I.H.useReducer(V,gt,it)},pe.useRef=function(V){return I.H.useRef(V)},pe.useState=function(V){return I.H.useState(V)},pe.useSyncExternalStore=function(V,gt,it){return I.H.useSyncExternalStore(V,gt,it)},pe.useTransition=function(){return I.H.useTransition()},pe.version="19.3.1",pe}var ay;function Am(){return ay||(ay=1,Fd.exports=RM()),Fd.exports}var Ee=Am();const M=wM(Ee);var Hd={exports:{}},Tl={},kd={exports:{}},Vd={};var ry;function CM(){return ry||(ry=1,(function(s){function t(Y,ct){var Z=Y.length;Y.push(ct);t:for(;0<Z;){var Tt=Z-1>>>1,Rt=Y[Tt];if(0<l(Rt,ct))Y[Tt]=ct,Y[Z]=Rt,Z=Tt;else break t}}function i(Y){return Y.length===0?null:Y[0]}function r(Y){if(Y.length===0)return null;var ct=Y[0],Z=Y.pop();if(Z!==ct){Y[0]=Z;t:for(var Tt=0,Rt=Y.length,Wt=Rt>>>1;Tt<Wt;){var se=2*(Tt+1)-1,ue=Y[se],V=se+1,gt=Y[V];if(0>l(ue,Z))V<Rt&&0>l(gt,ue)?(Y[Tt]=gt,Y[V]=Z,Tt=V):(Y[Tt]=ue,Y[se]=Z,Tt=se);else if(V<Rt&&0>l(gt,Z))Y[Tt]=gt,Y[V]=Z,Tt=V;else break t}}return ct}function l(Y,ct){var Z=Y.sortIndex-ct.sortIndex;return Z!==0?Z:Y.id-ct.id}if(s.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;s.unstable_now=function(){return c.now()}}else{var f=Date,d=f.now();s.unstable_now=function(){return f.now()-d}}var p=[],m=[],_=1,g=null,v=3,y=!1,T=!1,R=!1,E=!1,x=typeof setTimeout=="function"?setTimeout:null,O=typeof clearTimeout=="function"?clearTimeout:null,z=typeof setImmediate<"u"?setImmediate:null;function U(Y){for(var ct=i(m);ct!==null;){if(ct.callback===null)r(m);else if(ct.startTime<=Y)r(m),ct.sortIndex=ct.expirationTime,t(p,ct);else break;ct=i(m)}}function H(Y){if(R=!1,U(Y),!T)if(i(p)!==null)T=!0,B||(B=!0,nt());else{var ct=i(m);ct!==null&&lt(H,ct.startTime-Y)}}var B=!1,N=-1,I=5,D=-1;function C(){return E?!0:!(s.unstable_now()-D<I)}function G(){if(E=!1,B){var Y=s.unstable_now();D=Y;var ct=!0;try{t:{T=!1,R&&(R=!1,O(N),N=-1),y=!0;var Z=v;try{e:{for(U(Y),g=i(p);g!==null&&!(g.expirationTime>Y&&C());){var Tt=g.callback;if(typeof Tt=="function"){g.callback=null,v=g.priorityLevel;var Rt=Tt(g.expirationTime<=Y);if(Y=s.unstable_now(),typeof Rt=="function"){g.callback=Rt,U(Y),ct=!0;break e}g===i(p)&&r(p),U(Y)}else r(p);g=i(p)}if(g!==null)ct=!0;else{var Wt=i(m);Wt!==null&&lt(H,Wt.startTime-Y),ct=!1}}break t}finally{g=null,v=Z,y=!1}ct=void 0}}finally{ct?nt():B=!1}}}var nt;if(typeof z=="function")nt=function(){z(G)};else if(typeof MessageChannel<"u"){var mt=new MessageChannel,_t=mt.port2;mt.port1.onmessage=G,nt=function(){_t.postMessage(null)}}else nt=function(){x(G,0)};function lt(Y,ct){N=x(function(){Y(s.unstable_now())},ct)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(Y){Y.callback=null},s.unstable_forceFrameRate=function(Y){0>Y||125<Y?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):I=0<Y?Math.floor(1e3/Y):5},s.unstable_getCurrentPriorityLevel=function(){return v},s.unstable_next=function(Y){switch(v){case 1:case 2:case 3:var ct=3;break;default:ct=v}var Z=v;v=ct;try{return Y()}finally{v=Z}},s.unstable_requestPaint=function(){E=!0},s.unstable_runWithPriority=function(Y,ct){switch(Y){case 1:case 2:case 3:case 4:case 5:break;default:Y=3}var Z=v;v=Y;try{return ct()}finally{v=Z}},s.unstable_scheduleCallback=function(Y,ct,Z){var Tt=s.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?Tt+Z:Tt):Z=Tt,Y){case 1:var Rt=-1;break;case 2:Rt=250;break;case 5:Rt=1073741823;break;case 4:Rt=1e4;break;default:Rt=5e3}return Rt=Z+Rt,Y={id:_++,callback:ct,priorityLevel:Y,startTime:Z,expirationTime:Rt,sortIndex:-1},Z>Tt?(Y.sortIndex=Z,t(m,Y),i(p)===null&&Y===i(m)&&(R?(O(N),N=-1):R=!0,lt(H,Z-Tt))):(Y.sortIndex=Rt,t(p,Y),T||y||(T=!0,B||(B=!0,nt()))),Y},s.unstable_shouldYield=C,s.unstable_wrapCallback=function(Y){var ct=v;return function(){var Z=v;v=ct;try{return Y.apply(this,arguments)}finally{v=Z}}}})(Vd)),Vd}var sy;function DM(){return sy||(sy=1,kd.exports=CM()),kd.exports}var Gd={exports:{}},Un={};var oy;function NM(){if(oy)return Un;oy=1;var s=Am();function t(_){var g="https://react.dev/errors/"+_;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)g+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+_+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),c=Symbol.for("react.recoverable"),f=Symbol.for("react.optimistic_key");function d(_,g,v){var y=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:y==null?null:y===f?f:""+y,children:_,containerInfo:g,implementation:v}}var p=s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(_,g){if(_==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return Un.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,Un.browser=function(_){return{$$typeof:c,_reason:_}},Un.createPortal=function(_,g){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(t(299));return d(_,g,null,v)},Un.flushSync=function(_){var g=p.T,v=r.p;try{if(p.T=null,r.p=2,_)return _()}finally{p.T=g,r.p=v,r.d.f()}},Un.preconnect=function(_,g){typeof _=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,r.d.C(_,g))},Un.prefetchDNS=function(_){typeof _=="string"&&r.d.D(_)},Un.preinit=function(_,g){if(typeof _=="string"&&g&&typeof g.as=="string"){var v=g.as,y=m(v,g.crossOrigin),T=typeof g.integrity=="string"?g.integrity:void 0,R=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;v==="style"?r.d.S(_,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:y,integrity:T,fetchPriority:R}):v==="script"&&r.d.X(_,{crossOrigin:y,integrity:T,fetchPriority:R,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},Un.preinitModule=function(_,g){if(typeof _=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var v=m(g.as,g.crossOrigin);r.d.M(_,{crossOrigin:v,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&r.d.M(_)},Un.preload=function(_,g){if(typeof _=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var v=g.as,y=m(v,g.crossOrigin);r.d.L(_,v,{crossOrigin:y,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},Un.preloadModule=function(_,g){if(typeof _=="string")if(g){var v=m(g.as,g.crossOrigin);r.d.m(_,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:v,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else r.d.m(_)},Un.requestFormReset=function(_){r.d.r(_)},Un.unstable_batchedUpdates=function(_,g){return _(g)},Un.useFormState=function(_,g,v){return p.H.useFormState(_,g,v)},Un.useFormStatus=function(){return p.H.useHostTransitionStatus()},Un.version="19.3.1",Un}var ly;function x1(){if(ly)return Gd.exports;ly=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(t){console.error(t)}}return s(),Gd.exports=NM(),Gd.exports}var cy;function UM(){if(cy)return Tl;cy=1;var s=DM(),t=Am(),i=x1();function r(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function c(e){for(var n=e,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(e=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function f(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function d(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function p(e){if(c(e)!==e)throw Error(r(188))}function m(e){var n=e.alternate;if(!n){if(n=c(e),n===null)throw Error(r(188));return n!==e?null:e}for(var a=e,o=n;;){var u=a.return;if(u===null)break;var h=u.alternate;if(h===null){if(o=u.return,o!==null){a=o;continue}break}if(u.child===h.child){for(h=u.child;h;){if(h===a)return p(u),e;if(h===o)return p(u),n;h=h.sibling}throw Error(r(188))}if(a.return!==o.return)a=u,o=h;else{for(var S=!1,w=u.child;w;){if(w===a){S=!0,a=u,o=h;break}if(w===o){S=!0,o=u,a=h;break}w=w.sibling}if(!S){for(w=h.child;w;){if(w===a){S=!0,a=h,o=u;break}if(w===o){S=!0,o=h,a=u;break}w=w.sibling}if(!S)throw Error(r(189))}}if(a.alternate!==o)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?e:n}function _(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=_(e),n!==null)return n;e=e.sibling}return null}function g(e,n,a,o,u,h){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,o,u,h)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&g(e.child,n,a,o,u,h))return!0;e=e.sibling}return!1}function v(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function y(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function T(e){var n=[null,null],a=v(e);return a===null||R(n,e,a.child,{foundSelf:!1}),n}function R(e,n,a,o){for(;a!==null;){if(a===n)o.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(o.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&R(e,n,a.child,o))return!0;a=a.sibling}return!1}function E(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(r(559))}}var x=null,O=null;function z(e,n,a){return e===a?!0:e===n?(x=e,!0):!1}function U(e,n,a){return e===a?(O=e,!1):e===n?(O!==null&&(x=e),!0):!1}function H(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function B(e,n,a){for(var o=0,u=e;u;u=a(u))o++;u=0;for(var h=n;h;h=a(h))u++;for(;0<o-u;)e=a(e),o--;for(;0<u-o;)n=a(n),u--;for(;o--;){if(e===n||n!==null&&e===n.alternate)return e;e=a(e),n=a(n)}return null}var N=Object.assign,I=Symbol.for("react.element"),D=Symbol.for("react.transitional.element"),C=Symbol.for("react.portal"),G=Symbol.for("react.fragment"),nt=Symbol.for("react.strict_mode"),mt=Symbol.for("react.profiler"),_t=Symbol.for("react.consumer"),lt=Symbol.for("react.context"),Y=Symbol.for("react.forward_ref"),ct=Symbol.for("react.suspense"),Z=Symbol.for("react.suspense_list"),Tt=Symbol.for("react.memo"),Rt=Symbol.for("react.lazy"),Wt=Symbol.for("react.activity"),se=Symbol.for("react.legacy_hidden"),ue=Symbol.for("react.memo_cache_sentinel"),V=Symbol.for("react.view_transition"),gt=Symbol.for("react.recoverable"),it=Symbol.iterator;function ut(e){return e===null||typeof e!="object"?null:(e=it&&e[it]||e["@@iterator"],typeof e=="function"?e:null)}var rt=Symbol.for("react.client.reference");function Mt(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===rt?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case G:return"Fragment";case mt:return"Profiler";case nt:return"StrictMode";case ct:return"Suspense";case Z:return"SuspenseList";case Wt:return"Activity";case V:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case C:return"Portal";case lt:return e.displayName||"Context";case _t:return(e._context.displayName||"Context")+".Consumer";case Y:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Tt:return n=e.displayName||null,n!==null?n:Mt(e.type)||"Memo";case Rt:n=e._payload,e=e._init;try{return Mt(e(n))}catch{}}return null}var wt=Array.isArray,St=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Qt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,k={pending:!1,data:null,method:null,action:null},At=[],Vt=-1;function Ct(e){return{current:e}}function Lt(e){0>Vt||(e.current=At[Vt],At[Vt]=null,Vt--)}function Yt(e,n){Vt++,At[Vt]=e.current,e.current=n}var zt=Ct(null),ee=Ct(null),Me=Ct(null),q=Ct(null);function A(e,n){switch(Yt(Me,n),Yt(ee,e),Yt(zt,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?h_(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=h_(n),e=d_(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Lt(zt),Yt(zt,e)}function b(){Lt(zt),Lt(ee),Lt(Me)}function P(e){var n=e.memoizedState;n!==null&&(Qs._currentValue=n.memoizedState,Yt(q,e)),n=zt.current;var a=d_(n,e.type);n!==a&&(Yt(ee,e),Yt(zt,a))}function j(e){ee.current===e&&(Lt(zt),Lt(ee)),q.current===e&&(Lt(q),Qs._currentValue=k)}var Q,ot;function Nt(e){if(Q===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Q=n&&n[1]||"",ot=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Q+e+ot}var vt=!1;function It(e,n){if(!e||vt)return"";vt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var xt=function(){throw Error()};if(Object.defineProperty(xt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(xt,[])}catch(Xt){var K=Xt}Reflect.construct(e,[],xt)}else{try{xt.call()}catch(Xt){K=Xt}xt=!1;try{var ft=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),xt=!0,new e}finally{xt&&(ft!==void 0?Object.defineProperty(e.prototype,"props",ft):delete e.prototype.props)}}}else{try{throw Error()}catch(Xt){K=Xt}(xt=e())&&typeof xt.catch=="function"&&xt.catch(function(){})}}catch(Xt){if(Xt&&K&&typeof Xt.stack=="string")return[Xt.stack,K.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var h=o.DetermineComponentFrameRoot(),S=h[0],w=h[1];if(S&&w){var F=S.split(`
`),$=w.split(`
`);for(u=o=0;o<F.length&&!F[o].includes("DetermineComponentFrameRoot");)o++;for(;u<$.length&&!$[u].includes("DetermineComponentFrameRoot");)u++;if(o===F.length||u===$.length)for(o=F.length-1,u=$.length-1;1<=o&&0<=u&&F[o]!==$[u];)u--;for(;1<=o&&0<=u;o--,u--)if(F[o]!==$[u]){if(o!==1||u!==1)do if(o--,u--,0>u||F[o]!==$[u]){var ht=`
`+F[o].replace(" at new "," at ");return e.displayName&&ht.includes("<anonymous>")&&(ht=ht.replace("<anonymous>",e.displayName)),ht}while(1<=o&&0<=u);break}}}finally{vt=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?Nt(a):""}function qt(e,n){switch(e.tag){case 26:case 27:case 5:return Nt(e.type);case 16:return Nt("Lazy");case 13:return e.child!==n&&n!==null?Nt("Suspense Fallback"):Nt("Suspense");case 19:return Nt("SuspenseList");case 0:case 15:return It(e.type,!1);case 11:return It(e.type.render,!1);case 1:return It(e.type,!0);case 31:return Nt("Activity");case 30:return Nt("ViewTransition");default:return""}}function Et(e){try{var n="",a=null;do n+=qt(e,a),a=e,e=e.return;while(e);return n}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var Ot=Object.prototype.hasOwnProperty,Bt=s.unstable_scheduleCallback,Ft=s.unstable_cancelCallback,Pt=s.unstable_shouldYield,ae=s.unstable_requestPaint,X=s.unstable_now,Dt=s.unstable_getCurrentPriorityLevel,kt=s.unstable_ImmediatePriority,jt=s.unstable_UserBlockingPriority,Ut=s.unstable_NormalPriority,bt=s.unstable_LowPriority,$t=s.unstable_IdlePriority,de=s.log,Ue=s.unstable_setDisableYieldValue,Re=null,en=null;function gn(e){if(typeof de=="function"&&Ue(e),en&&typeof en.setStrictMode=="function")try{en.setStrictMode(Re,e)}catch{}}var Pn=Math.clz32?Math.clz32:ec,pa=Math.log,zo=Math.LN2;function ec(e){return e>>>=0,e===0?32:31-(pa(e)/zo|0)|0}var Rr=256,ma=262144,Cr=4194304;function Si(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Dr(e,n,a){var o=e.pendingLanes;if(o===0)return 0;var u=0,h=e.suspendedLanes,S=e.pingedLanes;e=e.warmLanes;var w=o&134217727;return w!==0?(o=w&~h,o!==0?u=Si(o):(S&=w,S!==0?u=Si(S):a||(a=w&~e,a!==0&&(u=Si(a))))):(w=o&~h,w!==0?u=Si(w):S!==0?u=Si(S):a||(a=o&~e,a!==0&&(u=Si(a)))),u===0?0:n!==0&&n!==u&&(n&h)===0&&(h=u&-u,a=n&-n,h>=a||h===32&&(a&4194048)!==0)?n:u}function Fa(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function nc(e,n){(n&8)!==0&&(n|=n&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=n;0<a;){var o=31-Pn(a),u=1<<o;n|=e[o],a&=~u}return n}function df(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ic(){var e=Cr;return Cr<<=1,(Cr&62914560)===0&&(Cr=4194304),e}function Po(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function Nr(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function pf(e,n,a,o,u,h){var S=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var w=e.entanglements,F=e.expirationTimes,$=e.hiddenUpdates;for(a=S&~a;0<a;){var ht=31-Pn(a),xt=1<<ht;w[ht]=0,F[ht]=-1;var K=$[ht];if(K!==null)for($[ht]=null,ht=0;ht<K.length;ht++){var ft=K[ht];ft!==null&&(ft.lane&=-536870913)}a&=~xt}o!==0&&L(e,o,0),h!==0&&u===0&&e.tag!==0&&(e.suspendedLanes|=h&~(S&~n))}function L(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var o=31-Pn(n);e.entangledLanes|=n,e.entanglements[o]=e.entanglements[o]|1073741824|a&261930}function et(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var o=31-Pn(a),u=1<<o;u&n|e[o]&n&&(e[o]|=n),a&=~u}}function dt(e,n){var a=n&-n;return a=(a&42)!==0?1:pt(a),(a&(e.suspendedLanes|n))!==0?0:a}function pt(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function at(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Ht(){var e=Qt.p;return e!==0?e:(e=window.event,e===void 0?32:K_(e.type))}function Zt(e,n){var a=Qt.p;try{return Qt.p=e,n()}finally{Qt.p=a}}var Jt=Math.random().toString(36).slice(2),Gt="__reactFiber$"+Jt,ne="__reactProps$"+Jt,ce="__reactContainer$"+Jt,oe="__reactEvents$"+Jt,be="__reactListeners$"+Jt,He="__reactHandles$"+Jt,$e="__reactResources$"+Jt,Ie="__reactMarker$"+Jt,Le="__reactLoad$"+Jt;function le(e){delete e[Gt],delete e[ne],delete e[be],delete e[He]}function Be(e){var n;if(n=e[Gt])return n;for(var a=e.parentNode;a;){if(n=a[ce]||a[Gt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=D_(e);e!==null;){if(a=e[Gt])return a;e=D_(e)}return n}e=a,a=e.parentNode}return null}function xe(e){if(e=e[Gt]||e[ce]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function vn(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(r(33))}function si(e){var n=e[$e];return n||(n=e[$e]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Oe(e){e[Ie]=!0}function Ha(e){e[Le]=void 0}var Ze=new Set,Gn={};function cn(e,n){an(e,n),an(e+"Capture",n)}function an(e,n){for(Gn[e]=n,e=0;e<n.length;e++)Ze.add(n[e])}var In=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),ps={},Yi={};function Wx(e){return Ot.call(Yi,e)?!0:Ot.call(ps,e)?!1:In.test(e)?Yi[e]=!0:(ps[e]=!0,!1)}var ze=!1;function Jm(){var e=ze;return ze=!1,e}function ac(e,n,a){if(Wx(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,a)}}function rc(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,a)}}function ga(e,n,a,o){if(o===null)e.removeAttribute(a);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,o)}}function oi(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function $m(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Yx(e,n,a){var o=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var u=o.get,h=o.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return u.call(this)},set:function(S){a=""+S,h.call(this,S)}}),Object.defineProperty(e,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(S){a=""+S},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function mf(e){if(!e._valueTracker){var n=$m(e)?"checked":"value";e._valueTracker=Yx(e,n,""+e[n])}}function t0(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),o="";return e&&(o=$m(e)?e.checked?"true":"false":e.value),e=o,e!==a?(n.setValue(e),!0):!1}var jx=/[\n"\\]/g;function Ei(e){return e.replace(jx,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function gf(e,n,a,o,u,h,S,w){e.name="",S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"?e.type=S:e.removeAttribute("type"),n!=null?S==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+oi(n)):e.value!==""+oi(n)&&(e.value=""+oi(n)):S!=="submit"&&S!=="reset"||e.removeAttribute("value"),n!=null?S==="number"&&e.value==n?vf(e,oi(e.value)):vf(e,oi(n)):a!=null?vf(e,oi(a)):o!=null&&e.removeAttribute("value"),u==null&&h!=null&&(e.defaultChecked=!!h),u!=null&&(e.checked=u&&typeof u!="function"&&typeof u!="symbol"),w!=null&&typeof w!="function"&&typeof w!="symbol"&&typeof w!="boolean"?e.name=""+oi(w):e.removeAttribute("name")}function e0(e,n,a,o,u,h,S,w){if(h!=null&&typeof h!="function"&&typeof h!="symbol"&&typeof h!="boolean"&&(e.type=h),n!=null||a!=null){if(!(h!=="submit"&&h!=="reset"||n!=null)){mf(e);return}a=a!=null?""+oi(a):"",n=n!=null?""+oi(n):a,w||n===e.value||(e.value=n),e.defaultValue=n}o=o??u,o=typeof o!="function"&&typeof o!="symbol"&&!!o,e.checked=w?e.checked:!!o,e.defaultChecked=!!o,S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"&&(e.name=S),mf(e)}function vf(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function ms(e,n,a,o){if(e=e.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<e.length;a++)u=n.hasOwnProperty("$"+e[a].value),e[a].selected!==u&&(e[a].selected=u),u&&o&&(e[a].defaultSelected=!0)}else{for(a=""+oi(a),n=null,u=0;u<e.length;u++){if(e[u].value===a){e[u].selected=!0,o&&(e[u].defaultSelected=!0);return}n!==null||e[u].disabled||(n=e[u])}n!==null&&(n.selected=!0)}}function n0(e,n,a){if(n!=null&&(n=""+oi(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+oi(a):""}function i0(e,n,a,o){if(n==null){if(o!=null){if(a!=null)throw Error(r(92));if(wt(o)){if(1<o.length)throw Error(r(93));o=o[0]}a=o}a==null&&(a=""),n=a}a=oi(n),e.defaultValue=a,o=e.textContent,o===a&&o!==""&&o!==null&&(e.value=o),mf(e)}function gs(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var Zx=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function a0(e,n,a){var o=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?o?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":o?e.setProperty(n,a):typeof a!="number"||a===0||Zx.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function r0(e,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(e=e.style,a!=null){for(var o in a)!a.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?e.setProperty(o,""):o==="float"?e.cssFloat="":e[o]="",ze=!0);for(var u in n)o=n[u],n.hasOwnProperty(u)&&a[u]!==o&&(a0(e,u,o),ze=!0)}else for(var h in n)n.hasOwnProperty(h)&&a0(e,h,n[h])}function _f(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Kx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Qx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function sc(e){return Qx.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function ji(){}var yf=null;function xf(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var vs=null,_s=null;function s0(e){var n=xe(e);if(n&&(e=n.stateNode)){var a=e[ne]||null;t:switch(e=n.stateNode,n.type){case"input":if(gf(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Ei(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var o=a[n];if(o!==e&&o.form===e.form){var u=o[ne]||null;if(!u)throw Error(r(90));gf(o,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)o=a[n],o.form===e.form&&t0(o)}break t;case"textarea":n0(e,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&ms(e,!!a.multiple,n,!1)}}}var Sf=!1;function o0(e,n,a){if(Sf)return e(n,a);Sf=!0;try{var o=e(n);return o}finally{if(Sf=!1,(vs!==null||_s!==null)&&(su(),vs&&(n=vs,e=_s,_s=vs=null,s0(n),e)))for(n=0;n<e.length;n++)s0(e[n])}}function Io(e,n){var a=e.stateNode;if(a===null)return null;var o=a[ne]||null;if(o===null)return null;a=o[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(e=e.type,o=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!o;break t;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var va=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ef=!1;if(va)try{var Bo={};Object.defineProperty(Bo,"passive",{get:function(){Ef=!0}}),window.addEventListener("test",Bo,Bo),window.removeEventListener("test",Bo,Bo)}catch{Ef=!1}var ka=null,Mf=null,oc=null;function l0(){if(oc)return oc;var e,n=Mf,a=n.length,o,u="value"in ka?ka.value:ka.textContent,h=u.length;for(e=0;e<a&&n[e]===u[e];e++);var S=a-e;for(o=1;o<=S&&n[a-o]===u[h-o];o++);return oc=u.slice(e,1<o?1-o:void 0)}function lc(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function cc(){return!0}function c0(){return!1}function Xn(e){function n(a,o,u,h,S){this._reactName=a,this._targetInst=u,this.type=o,this.nativeEvent=h,this.target=S,this.currentTarget=null;for(var w in e)e.hasOwnProperty(w)&&(a=e[w],this[w]=a?a(h):h[w]);return this.isDefaultPrevented=(h.defaultPrevented!=null?h.defaultPrevented:h.returnValue===!1)?cc:c0,this.isPropagationStopped=c0,this}return N(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=cc)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=cc)},persist:function(){},isPersistent:cc}),n}var Va={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},uc=Xn(Va),Fo=N({},Va,{view:0,detail:0}),Jx=Xn(Fo),bf,Tf,Ho,fc=N({},Fo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:wf,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Ho&&(Ho&&e.type==="mousemove"?(bf=e.screenX-Ho.screenX,Tf=e.screenY-Ho.screenY):Tf=bf=0,Ho=e),bf)},movementY:function(e){return"movementY"in e?e.movementY:Tf}}),u0=Xn(fc),$x=N({},fc,{dataTransfer:0}),tS=Xn($x),eS=N({},Fo,{relatedTarget:0}),Af=Xn(eS),nS=N({},Va,{animationName:0,elapsedTime:0,pseudoElement:0}),iS=Xn(nS),aS=N({},Va,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),rS=Xn(aS),sS=N({},Va,{data:0}),f0=Xn(sS),oS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},lS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},cS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function uS(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=cS[e])?!!n[e]:!1}function wf(){return uS}var fS=N({},Fo,{key:function(e){if(e.key){var n=oS[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=lc(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?lS[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:wf,charCode:function(e){return e.type==="keypress"?lc(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?lc(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),hS=Xn(fS),dS=N({},fc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),h0=Xn(dS),pS=N({},Va,{submitter:0}),mS=Xn(pS),gS=N({},Fo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:wf}),vS=Xn(gS),_S=N({},Va,{propertyName:0,elapsedTime:0,pseudoElement:0}),yS=Xn(_S),xS=N({},fc,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),SS=Xn(xS),ES=N({},Va,{newState:0,oldState:0,source:0}),MS=Xn(ES),bS=[9,13,27,32],Rf=va&&"CompositionEvent"in window,ko=null;va&&"documentMode"in document&&(ko=document.documentMode);var TS=va&&"TextEvent"in window&&!ko,d0=va&&(!Rf||ko&&8<ko&&11>=ko),p0=" ",m0=!1;function g0(e,n){switch(e){case"keyup":return bS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function v0(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ys=!1;function AS(e,n){switch(e){case"compositionend":return v0(n);case"keypress":return n.which!==32?null:(m0=!0,p0);case"textInput":return e=n.data,e===p0&&m0?null:e;default:return null}}function wS(e,n){if(ys)return e==="compositionend"||!Rf&&g0(e,n)?(e=l0(),oc=Mf=ka=null,ys=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return d0&&n.locale!=="ko"?null:n.data;default:return null}}var RS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function _0(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!RS[e.type]:n==="textarea"}function y0(e,n,a,o){vs?_s?_s.push(o):_s=[o]:vs=o,n=hu(n,"onChange"),0<n.length&&(a=new uc("onChange","change",null,a,o),e.push({event:a,listeners:n}))}var Vo=null,Go=null;function CS(e){s_(e,0)}function hc(e){var n=vn(e);if(t0(n))return e}function x0(e,n){if(e==="change")return n}var S0=!1;if(va){var Cf;if(va){var Df="oninput"in document;if(!Df){var E0=document.createElement("div");E0.setAttribute("oninput","return;"),Df=typeof E0.oninput=="function"}Cf=Df}else Cf=!1;S0=Cf&&(!document.documentMode||9<document.documentMode)}function M0(){Vo&&(Vo.detachEvent("onpropertychange",b0),Go=Vo=null)}function b0(e){if(e.propertyName==="value"&&hc(Go)){var n=[];y0(n,Go,e,xf(e)),o0(CS,n)}}function DS(e,n,a){e==="focusin"?(M0(),Vo=n,Go=a,Vo.attachEvent("onpropertychange",b0)):e==="focusout"&&M0()}function NS(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return hc(Go)}function US(e,n){if(e==="click")return hc(n)}function LS(e,n){if(e==="input"||e==="change")return hc(n)}function OS(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var li=typeof Object.is=="function"?Object.is:OS;function Xo(e,n){if(li(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),o=Object.keys(n);if(a.length!==o.length)return!1;for(o=0;o<a.length;o++){var u=a[o];if(!Ot.call(n,u)||!li(e[u],n[u]))return!1}return!0}function Nf(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function T0(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function A0(e,n){var a=T0(e);e=0;for(var o;a;){if(a.nodeType===3){if(o=e+a.textContent.length,e<=n&&o>=n)return{node:a,offset:n-e};e=o}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=T0(a)}}function w0(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?w0(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function R0(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Nf(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=Nf(e.document)}return n}function Uf(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var zS=va&&"documentMode"in document&&11>=document.documentMode,xs=null,Lf=null,qo=null,Of=!1;function C0(e,n,a){var o=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Of||xs==null||xs!==Nf(o)||(o=xs,"selectionStart"in o&&Uf(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),qo&&Xo(qo,o)||(qo=o,o=hu(Lf,"onSelect"),0<o.length&&(n=new uc("onSelect","select",null,n,a),e.push({event:n,listeners:o}),n.target=xs)))}function Ur(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var Ss={animationend:Ur("Animation","AnimationEnd"),animationiteration:Ur("Animation","AnimationIteration"),animationstart:Ur("Animation","AnimationStart"),transitionrun:Ur("Transition","TransitionRun"),transitionstart:Ur("Transition","TransitionStart"),transitioncancel:Ur("Transition","TransitionCancel"),transitionend:Ur("Transition","TransitionEnd")},zf={},D0={};va&&(D0=document.createElement("div").style,"AnimationEvent"in window||(delete Ss.animationend.animation,delete Ss.animationiteration.animation,delete Ss.animationstart.animation),"TransitionEvent"in window||delete Ss.transitionend.transition);function Lr(e){if(zf[e])return zf[e];if(!Ss[e])return e;var n=Ss[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in D0)return zf[e]=n[a];return e}var N0=Lr("animationend"),U0=Lr("animationiteration"),L0=Lr("animationstart"),PS=Lr("transitionrun"),IS=Lr("transitionstart"),BS=Lr("transitioncancel"),O0=Lr("transitionend"),z0=new Map,Pf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Pf.push("scrollEnd");function Li(e,n){z0.set(e,n),cn(n,[e])}var FS=0;function _a(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=Ii.identifierPrefix;var a=FS++;return e="_"+e+"t_"+a.toString(32)+"_",n.autoName=e}function P0(e){if(e==null||typeof e=="string")return e;var n=null,a=ks;if(a!==null)for(var o=0;o<a.length;o++){var u=e[a[o]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??e.default}function ya(e,n){return e=P0(e),n=P0(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var dc=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Mi=[],Es=0,If=0;function pc(){for(var e=Es,n=If=Es=0;n<e;){var a=Mi[n];Mi[n++]=null;var o=Mi[n];Mi[n++]=null;var u=Mi[n];Mi[n++]=null;var h=Mi[n];if(Mi[n++]=null,o!==null&&u!==null){var S=o.pending;S===null?u.next=u:(u.next=S.next,S.next=u),o.pending=u}h!==0&&I0(a,u,h)}}function mc(e,n,a,o){Mi[Es++]=e,Mi[Es++]=n,Mi[Es++]=a,Mi[Es++]=o,If|=o,e.lanes|=o,e=e.alternate,e!==null&&(e.lanes|=o)}function Bf(e,n,a,o){return mc(e,n,a,o),gc(e)}function Or(e,n){return mc(e,null,null,n),gc(e)}function I0(e,n,a){e.lanes|=a;var o=e.alternate;o!==null&&(o.lanes|=a);for(var u=!1,h=e.return;h!==null;)h.childLanes|=a,o=h.alternate,o!==null&&(o.childLanes|=a),h.tag===22&&(e=h.stateNode,e===null||e._visibility&1||(u=!0)),e=h,h=h.return;return e.tag===3?(h=e.stateNode,u&&n!==null&&(u=31-Pn(a),e=h.hiddenUpdates,o=e[u],o===null?e[u]=[n]:o.push(n),n.lane=a|536870912),h):null}function gc(e){if(50<dl)throw dl=0,ru=null,Error(r(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var Ms={};function HS(e,n,a,o){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Qn(e,n,a,o){return new HS(e,n,a,o)}function Ff(e){return e=e.prototype,!(!e||!e.isReactComponent)}function xa(e,n){var a=e.alternate;return a===null?(a=Qn(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function B0(e,n){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function vc(e,n,a,o,u,h){var S=0;if(o=e,typeof o=="function")Ff(o)&&(S=1);else if(typeof o=="string")S=pM(e,a,zt.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(o){case Wt:return e=Qn(31,a,n,u),e.elementType=Wt,e.lanes=h,e;case G:return zr(a.children,u,h,n);case nt:S=8,u|=24;break;case mt:return e=Qn(12,a,n,u|2),e.elementType=mt,e.lanes=h,e;case ct:return e=Qn(13,a,n,u),e.elementType=ct,e.lanes=h,e;case Z:return e=Qn(19,a,n,u),e.elementType=Z,e.lanes=h,e;case se:case V:return e=u|32,e=Qn(30,a,n,e),e.elementType=V,e.lanes=h,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof o=="object"&&o!==null)switch(o.$$typeof){case lt:S=10;break t;case _t:S=9;break t;case Y:S=11;break t;case Tt:S=14;break t;case Rt:S=16,o=null;break t}S=29,a=Error(r(130,e===null?"null":typeof e,"")),o=null}return n=Qn(S,a,n,u),n.elementType=e,n.type=o,n.lanes=h,n}function zr(e,n,a,o){return e=Qn(7,e,o,n),e.lanes=a,e}function Hf(e,n,a){return e=Qn(6,e,null,n),e.lanes=a,e}function F0(e){var n=Qn(18,null,null,0);return n.stateNode=e,n}function kf(e,n,a){return n=Qn(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var H0=new WeakMap;function bi(e,n){if(typeof e=="object"&&e!==null){var a=H0.get(e);return a!==void 0?a:(n={value:e,source:n,stack:Et(n)},H0.set(e,n),n)}return{value:e,source:n,stack:Et(n)}}var bs=[],Ts=0,_c=null,Wo=0,Ti=[],Ai=0,Ga=null,Zi=1,Ki="";function Sa(e,n){bs[Ts++]=Wo,bs[Ts++]=_c,_c=e,Wo=n}function k0(e,n,a){Ti[Ai++]=Zi,Ti[Ai++]=Ki,Ti[Ai++]=Ga,Ga=e;var o=Zi;e=Ki;var u=32-Pn(o)-1;o&=~(1<<u),a+=1;var h=32-Pn(n)+u;if(30<h){var S=u-u%5;h=(o&(1<<S)-1).toString(32),o>>=S,u-=S,Zi=1<<32-Pn(n)+u|a<<u|o,Ki=h+e}else Zi=1<<h|a<<u|o,Ki=e}function yc(e){e.return!==null&&(Sa(e,1),k0(e,1,0))}function Vf(e){for(;e===_c;)_c=bs[--Ts],bs[Ts]=null,Wo=bs[--Ts],bs[Ts]=null;for(;e===Ga;)Ga=Ti[--Ai],Ti[Ai]=null,Ki=Ti[--Ai],Ti[Ai]=null,Zi=Ti[--Ai],Ti[Ai]=null}function V0(e,n){Ti[Ai++]=Zi,Ti[Ai++]=Ki,Ti[Ai++]=Ga,Zi=n.id,Ki=n.overflow,Ga=e}var En=null,Ke=null,Se=!1,Xa=null,wi=!1,Gf=Error(r(519));function qa(e){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Yo(bi(n,e)),Gf}function G0(e){var n=e.stateNode,a=e.type,o=e.memoizedProps;switch(n[Gt]=e,n[ne]=o,a){case"dialog":we("cancel",n),we("close",n);break;case"iframe":case"object":case"embed":we("load",n);break;case"video":case"audio":for(a=0;a<ml.length;a++)we(ml[a],n);break;case"source":we("error",n);break;case"img":case"image":case"link":we("error",n),we("load",n);break;case"details":we("toggle",n);break;case"input":we("invalid",n),e0(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":we("invalid",n);break;case"textarea":we("invalid",n),i0(n,o.value,o.defaultValue,o.children)}a=o.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||o.suppressHydrationWarning===!0||u_(n.textContent,a)?(o.popover!=null&&(we("beforetoggle",n),we("toggle",n)),o.onScroll!=null&&we("scroll",n),o.onScrollEnd!=null&&we("scrollend",n),o.onClick!=null&&(n.onclick=ji),n=!0):n=!1,n||qa(e,!0)}function xc(e){for(En=e.return;En;)switch(En.tag){case 5:case 31:case 13:wi=!1;return;case 27:case 3:wi=!0;return;default:En=En.return}}function As(e){if(e!==En)return!1;if(!Se)return xc(e),Se=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||yd(e.type,e.memoizedProps)),a=!a),a&&Ke&&qa(e),xc(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));Ke=C_(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));Ke=C_(e)}else n===27?(n=Ke,or(e.type)?(e=Rd,Rd=null,Ke=e):Ke=n):Ke=En?Ci(e.stateNode.nextSibling):null;return!0}function Pr(){Ke=En=null,Se=!1}function Xf(){var e=Xa;return e!==null&&(ti===null?ti=e:ti.push.apply(ti,e),Xa=null),e}function Yo(e){Xa===null?Xa=[e]:Xa.push(e)}var qf=Ct(null),Ir=null,Ea=null;function Wa(e,n,a){Yt(qf,n._currentValue),n._currentValue=a}function Ma(e){e._currentValue=qf.current,Lt(qf)}function Sc(e,n,a){for(;e!==null;){var o=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),e===a)break;e=e.return}}function Wf(e,n,a,o){var u=e.child;for(u!==null&&(u.return=e);u!==null;){var h=u.dependencies;if(h!==null){var S=u.child;h=h.firstContext;t:for(;h!==null;){var w=h;h=u;for(var F=0;F<n.length;F++)if(w.context===n[F]){h.lanes|=a,w=h.alternate,w!==null&&(w.lanes|=a),Sc(h.return,a,e),o||(S=null);break t}h=w.next}}else if(u.tag===18){if(S=u.return,S===null)throw Error(r(341));S.lanes|=a,h=S.alternate,h!==null&&(h.lanes|=a),Sc(S,a,e),S=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,S=u.alternate,S!==null&&(S.lanes|=a),Sc(u.return,a,e),S=u.child,S=S!==null?S.sibling:null):S=u.child;if(S!==null)S.return=u;else for(S=u;S!==null;){if(S===e){S=null;break}if(u=S.sibling,u!==null){u.return=S.return,S=u;break}S=S.return}u=S}}function Br(e,n,a,o){e=null;for(var u=n,h=!1;u!==null;){if(!h){if((u.flags&524288)!==0)h=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var S=u.alternate;if(S===null)throw Error(r(387));if(S=S.memoizedProps,S!==null){var w=u.type;li(u.pendingProps.value,S.value)||(e!==null?e.push(w):e=[w])}}else if(u===q.current){if(S=u.alternate,S===null)throw Error(r(387));S.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(e!==null?e.push(Qs):e=[Qs])}u=u.return}return e!==null&&Wf(n,e,a,o),n.flags|=262144,e!==null}function Ec(e){for(e=e.firstContext;e!==null;){if(!li(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Fr(e){Ir=e,Ea=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function wn(e){return X0(Ir,e)}function Mc(e,n){return Ir===null&&Fr(e),X0(e,n)}function X0(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Ea===null){if(e===null)throw Error(r(308));Ea=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Ea=Ea.next=n;return a}var kS=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,o){e.push(o)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},VS=s.unstable_scheduleCallback,GS=s.unstable_NormalPriority,un={$$typeof:lt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Yf(){return{controller:new kS,data:new Map,refCount:0}}function jo(e){e.refCount--,e.refCount===0&&VS(GS,function(){e.controller.abort()})}function q0(e,n){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<n.length;e++){var o=n[e];a.indexOf(o)===-1&&a.push(o)}}}var Zo=null;function XS(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var Ko=null,jf=0,Hr=0,ws=null;function qS(e,n){if(Ko===null){var a=Ko=[];jf=0,Hr=ud(),ws={status:"pending",value:void 0,then:function(o){a.push(o)}}}return jf++,n.then(W0,W0),n}function W0(){if(--jf===0&&(Zo=null,Ko!==null)){ws!==null&&(ws.status="fulfilled");var e=Ko;Ko=null,Hr=0,ws=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function WS(e,n){var a=[],o={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return e.then(function(){o.status="fulfilled",o.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(o.status="rejected",o.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),o}var Y0=St.S;St.S=function(e,n){if(Fv=X(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&qS(e,n),Zo!==null)for(var a=qs;a!==null;)q0(a,Zo),a=a.next;if(a=e.types,a!==null){for(var o=qs;o!==null;)q0(o,a),o=o.next;if(Hr!==0){o=Zo,o===null&&(o=Zo=[]);for(var u=0;u<a.length;u++){var h=a[u];o.indexOf(h)===-1&&o.push(h)}}}Y0!==null&&Y0(e,n)};var kr=Ct(null);function Zf(){var e=kr.current;return e!==null?e:je.pooledCache}function bc(e,n){n===null?Yt(kr,kr.current):Yt(kr,n.pool)}function j0(){var e=Zf();return e===null?null:{parent:un._currentValue,pool:e}}var Rs=Error(r(460)),Kf=Error(r(474)),Tc=Error(r(542)),Ac={then:function(){}};function Z0(e){return e=e.status,e==="fulfilled"||e==="rejected"}function K0(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(ji,ji),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,J0(e),e===void 0&&!("reason"in n)?Error(r(600)):e;default:if(typeof n.status=="string")n.then(ji,ji);else{if(e=je,e!==null&&100<e.shellSuspendCounter)throw Error(r(482));e=n,e.status="pending",e.then(function(o){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=o}},function(o){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,J0(e),e}throw Gr=n,Rs}}function Vr(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Gr=a,Rs):a}}var Gr=null;function Q0(){if(Gr===null)throw Error(r(459));var e=Gr;return Gr=null,e}function J0(e){if(e===Rs||e===Tc)throw Error(r(483))}var Cs=null,Qo=0;function wc(e){var n=Qo;return Qo+=1,Cs===null&&(Cs=[]),K0(Cs,e,n)}function Ya(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function Rc(e,n){throw n.$$typeof===I?Error(r(525)):(e=Object.prototype.toString.call(n),Error(r(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function $0(e){function n(J,W){if(e){var st=J.deletions;st===null?(J.deletions=[W],J.flags|=16):st.push(W)}}function a(J,W){if(!e)return null;for(;W!==null;)n(J,W),W=W.sibling;return null}function o(J){for(var W=new Map;J!==null;)J.key===null?W.set(J.index,J):W.set(J.key,J),J=J.sibling;return W}function u(J,W){return J=xa(J,W),J.index=0,J.sibling=null,J}function h(J,W,st){return J.index=st,e?(st=J.alternate,st!==null?(st=st.index,st<W?(J.flags|=2,W):st):(J.flags|=134217730,W)):(J.flags|=1048576,W)}function S(J){return e&&J.alternate===null&&(J.flags|=134217730),J}function w(J,W,st,yt){return W===null||W.tag!==6?(W=Hf(st,J.mode,yt),W.return=J,W):(W=u(W,st),W.return=J,W)}function F(J,W,st,yt){var te=st.type;return te===G?(J=ht(J,W,st.props.children,yt,st.key),Ya(J,st),J):W!==null&&(W.elementType===te||typeof te=="object"&&te!==null&&te.$$typeof===Rt&&Vr(te)===W.type)?(W=u(W,st.props),Ya(W,st),W.return=J,W):(W=vc(st.type,st.key,st.props,null,J.mode,yt),Ya(W,st),W.return=J,W)}function $(J,W,st,yt){return W===null||W.tag!==4||W.stateNode.containerInfo!==st.containerInfo||W.stateNode.implementation!==st.implementation?(W=kf(st,J.mode,yt),W.return=J,W):(W=u(W,st.children||[]),W.return=J,W)}function ht(J,W,st,yt,te){return W===null||W.tag!==7?(W=zr(st,J.mode,yt,te),W.return=J,W):(W=u(W,st),W.return=J,W)}function xt(J,W,st){if(typeof W=="string"&&W!==""||typeof W=="number"||typeof W=="bigint")return W=Hf(""+W,J.mode,st),W.return=J,W;if(typeof W=="object"&&W!==null){switch(W.$$typeof){case D:return st=vc(W.type,W.key,W.props,null,J.mode,st),Ya(st,W),st.return=J,st;case C:return W=kf(W,J.mode,st),W.return=J,W;case Rt:return W=Vr(W),xt(J,W,st)}if(wt(W)||ut(W))return W=zr(W,J.mode,st,null),W.return=J,W;if(typeof W.then=="function")return xt(J,wc(W),st);if(W.$$typeof===lt)return xt(J,Mc(J,W),st);Rc(J,W)}return null}function K(J,W,st,yt){var te=W!==null?W.key:null;if(typeof st=="string"&&st!==""||typeof st=="number"||typeof st=="bigint")return te!==null?null:w(J,W,""+st,yt);if(typeof st=="object"&&st!==null){switch(st.$$typeof){case D:return st.key===te?F(J,W,st,yt):null;case C:return st.key===te?$(J,W,st,yt):null;case Rt:return st=Vr(st),K(J,W,st,yt)}if(wt(st)||ut(st))return te!==null?null:ht(J,W,st,yt,null);if(typeof st.then=="function")return K(J,W,wc(st),yt);if(st.$$typeof===lt)return K(J,W,Mc(J,st),yt);Rc(J,st)}return null}function ft(J,W,st,yt,te){if(typeof yt=="string"&&yt!==""||typeof yt=="number"||typeof yt=="bigint")return J=J.get(st)||null,w(W,J,""+yt,te);if(typeof yt=="object"&&yt!==null){switch(yt.$$typeof){case D:return J=J.get(yt.key===null?st:yt.key)||null,F(W,J,yt,te);case C:return J=J.get(yt.key===null?st:yt.key)||null,$(W,J,yt,te);case Rt:return yt=Vr(yt),ft(J,W,st,yt,te)}if(wt(yt)||ut(yt))return J=J.get(st)||null,ht(W,J,yt,te,null);if(typeof yt.then=="function")return ft(J,W,st,wc(yt),te);if(yt.$$typeof===lt)return ft(J,W,st,Mc(W,yt),te);Rc(W,yt)}return null}function Xt(J,W,st,yt){for(var te=null,De=null,re=W,he=W=0,dn=null;re!==null&&he<st.length;he++){re.index>he?(dn=re,re=null):dn=re.sibling;var Ne=K(J,re,st[he],yt);if(Ne===null){re===null&&(re=dn);break}e&&re&&Ne.alternate===null&&n(J,re),W=h(Ne,W,he),De===null?te=Ne:De.sibling=Ne,De=Ne,re=dn}if(he===st.length)return a(J,re),Se&&Sa(J,he),te;if(re===null){for(;he<st.length;he++)re=xt(J,st[he],yt),re!==null&&(W=h(re,W,he),De===null?te=re:De.sibling=re,De=re);return Se&&Sa(J,he),te}for(re=o(re);he<st.length;he++)dn=ft(re,J,he,st[he],yt),dn!==null&&(e&&(Ne=dn.alternate,Ne!==null&&re.delete(Ne.key===null?he:Ne.key)),W=h(dn,W,he),De===null?te=dn:De.sibling=dn,De=dn);return e&&re.forEach(function(hr){return n(J,hr)}),Se&&Sa(J,he),te}function ie(J,W,st,yt){if(st==null)throw Error(r(151));for(var te=null,De=null,re=W,he=W=0,dn=null,Ne=st.next();re!==null&&!Ne.done;he++,Ne=st.next()){re.index>he?(dn=re,re=null):dn=re.sibling;var hr=K(J,re,Ne.value,yt);if(hr===null){re===null&&(re=dn);break}e&&re&&hr.alternate===null&&n(J,re),W=h(hr,W,he),De===null?te=hr:De.sibling=hr,De=hr,re=dn}if(Ne.done)return a(J,re),Se&&Sa(J,he),te;if(re===null){for(;!Ne.done;he++,Ne=st.next())Ne=xt(J,Ne.value,yt),Ne!==null&&(W=h(Ne,W,he),De===null?te=Ne:De.sibling=Ne,De=Ne);return Se&&Sa(J,he),te}for(re=o(re);!Ne.done;he++,Ne=st.next())Ne=ft(re,J,he,Ne.value,yt),Ne!==null&&(e&&(dn=Ne.alternate,dn!==null&&re.delete(dn.key===null?he:dn.key)),W=h(Ne,W,he),De===null?te=Ne:De.sibling=Ne,De=Ne);return e&&re.forEach(function(AM){return n(J,AM)}),Se&&Sa(J,he),te}function ge(J,W,st,yt){if(typeof st=="object"&&st!==null&&st.type===G&&st.key===null&&st.props.ref===void 0&&(st=st.props.children),typeof st=="object"&&st!==null){switch(st.$$typeof){case D:t:{for(var te=st.key;W!==null;){if(W.key===te){if(te=st.type,te===G){if(W.tag===7){a(J,W.sibling),yt=u(W,st.props.children),Ya(yt,st),yt.return=J,J=yt;break t}}else if(W.elementType===te||typeof te=="object"&&te!==null&&te.$$typeof===Rt&&Vr(te)===W.type){a(J,W.sibling),yt=u(W,st.props),Ya(yt,st),yt.return=J,J=yt;break t}a(J,W);break}else n(J,W);W=W.sibling}st.type===G?(yt=zr(st.props.children,J.mode,yt,st.key),Ya(yt,st),yt.return=J,J=yt):(yt=vc(st.type,st.key,st.props,null,J.mode,yt),Ya(yt,st),yt.return=J,J=yt)}return S(J);case C:t:{for(te=st.key;W!==null;){if(W.key===te)if(W.tag===4&&W.stateNode.containerInfo===st.containerInfo&&W.stateNode.implementation===st.implementation){a(J,W.sibling),yt=u(W,st.children||[]),yt.return=J,J=yt;break t}else{a(J,W);break}else n(J,W);W=W.sibling}yt=kf(st,J.mode,yt),yt.return=J,J=yt}return S(J);case Rt:return st=Vr(st),ge(J,W,st,yt)}if(wt(st))return Xt(J,W,st,yt);if(ut(st)){if(te=ut(st),typeof te!="function")throw Error(r(150));return st=te.call(st),ie(J,W,st,yt)}if(typeof st.then=="function")return ge(J,W,wc(st),yt);if(st.$$typeof===lt)return ge(J,W,Mc(J,st),yt);Rc(J,st)}return typeof st=="string"&&st!==""||typeof st=="number"||typeof st=="bigint"?(st=""+st,W!==null&&W.tag===6?(a(J,W.sibling),yt=u(W,st),yt.return=J,J=yt):(a(J,W),yt=Hf(st,J.mode,yt),yt.return=J,J=yt),S(J)):a(J,W)}return function(J,W,st,yt){try{Qo=0;var te=ge(J,W,st,yt);return Cs=null,te}catch(re){if(re===Rs||re===Tc)throw re;var De=Qn(29,re,null,J.mode);return De.lanes=yt,De.return=J,De}}}var Xr=$0(!0),tg=$0(!1),ja=!1;function Qf(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Jf(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Za(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ka(e,n,a){var o=e.updateQueue;if(o===null)return null;if(o=o.shared,(Fe&2)!==0){var u=o.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),o.pending=n,n=gc(e),I0(e,null,a),n}return mc(e,o,n,a),gc(e)}function Jo(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var o=n.lanes;o&=e.pendingLanes,a|=o,n.lanes=a,et(e,a)}}function $f(e,n){var a=e.updateQueue,o=e.alternate;if(o!==null&&(o=o.updateQueue,a===o)){var u=null,h=null;if(a=a.firstBaseUpdate,a!==null){do{var S={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};h===null?u=h=S:h=h.next=S,a=a.next}while(a!==null);h===null?u=h=n:h=h.next=n}else u=h=n;a={baseState:o.baseState,firstBaseUpdate:u,lastBaseUpdate:h,shared:o.shared,callbacks:o.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var th=!1;function $o(){if(th){var e=ws;if(e!==null)throw e}}function tl(e,n,a,o){th=!1;var u=e.updateQueue;ja=!1;var h=u.firstBaseUpdate,S=u.lastBaseUpdate,w=u.shared.pending;if(w!==null){u.shared.pending=null;var F=w,$=F.next;F.next=null,S===null?h=$:S.next=$,S=F;var ht=e.alternate;ht!==null&&(ht=ht.updateQueue,w=ht.lastBaseUpdate,w!==S&&(w===null?ht.firstBaseUpdate=$:w.next=$,ht.lastBaseUpdate=F))}if(h!==null){var xt=u.baseState;S=0,ht=$=F=null,w=h;do{var K=w.lane&-536870913,ft=K!==w.lane;if(ft?(Ce&K)===K:(o&K)===K){K!==0&&K===Hr&&(th=!0),ht!==null&&(ht=ht.next={lane:0,tag:w.tag,payload:w.payload,callback:null,next:null});t:{var Xt=e,ie=w;K=n;var ge=a;switch(ie.tag){case 1:if(Xt=ie.payload,typeof Xt=="function"){xt=Xt.call(ge,xt,K);break t}xt=Xt;break t;case 3:Xt.flags=Xt.flags&-65537|128;case 0:if(Xt=ie.payload,K=typeof Xt=="function"?Xt.call(ge,xt,K):Xt,K==null)break t;xt=N({},xt,K);break t;case 2:ja=!0}}K=w.callback,K!==null&&(e.flags|=64,ft&&(e.flags|=8192),ft=u.callbacks,ft===null?u.callbacks=[K]:ft.push(K))}else ft={lane:K,tag:w.tag,payload:w.payload,callback:w.callback,next:null},ht===null?($=ht=ft,F=xt):ht=ht.next=ft,S|=K;if(w=w.next,w===null){if(w=u.shared.pending,w===null)break;ft=w,w=ft.next,ft.next=null,u.lastBaseUpdate=ft,u.shared.pending=null}}while(!0);ht===null&&(F=xt),u.baseState=F,u.firstBaseUpdate=$,u.lastBaseUpdate=ht,h===null&&(u.shared.lanes=0),ir|=S,e.lanes=S,e.memoizedState=xt}}function eg(e,n){if(typeof e!="function")throw Error(r(191,e));e.call(n)}function ng(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)eg(a[e],n)}var Qa=Ct(null),Cc=Ct(0);function ig(e,n){e=Ra,Yt(Cc,e),Yt(Qa,n),Ra=e|n.baseLanes}function eh(){Yt(Cc,Ra),Yt(Qa,Qa.current)}function nh(){Ra=Cc.current,Lt(Qa),Lt(Cc)}var Rn=Ct(null),Bn=null;function Ja(e){var n=e.alternate;Yt(Cn,Cn.current&1),Yt(Rn,e),Bn===null&&(n===null||Qa.current!==null||n.memoizedState!==null)&&(Bn=e)}function ih(e){Yt(Cn,Cn.current),Yt(Rn,e),Bn===null&&(Bn=e)}function ag(e){e.tag===22?(Yt(Cn,Cn.current),Yt(Rn,e),Bn===null&&(Bn=e)):$a()}function $a(){Yt(Cn,Cn.current),Yt(Rn,Rn.current)}function ci(e){Lt(Rn),Bn===e&&(Bn=null),Lt(Cn)}var Cn=Ct(0);function el(e,n){Yt(Rn,Rn.current),Yt(Cn,n)}function ah(e){Lt(Cn),Lt(Rn),Bn===e&&(Bn=null)}function Dc(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Ad(a)||wd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ba=0,me=null,qe=null,fn=null,Nc=!1,Ds=!1,qr=!1,Uc=0,nl=0,Ns=null,YS=0;function rn(){throw Error(r(321))}function rh(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!li(e[a],n[a]))return!1;return!0}function sh(e,n,a,o,u,h){return ba=h,me=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,St.H=e===null||e.memoizedState===null?kg:Vg,qr=!1,h=a(o,u),qr=!1,Ds&&(h=sg(n,a,o,u)),rg(e),h}function rg(e){St.H=Fc;var n=qe!==null&&qe.next!==null;if(ba=0,fn=qe=me=null,Nc=!1,nl=0,Ns=null,n)throw Error(r(300));e===null||hn||(e=e.dependencies,e!==null&&Ec(e)&&(hn=!0))}function sg(e,n,a,o){me=e;var u=0;do{if(Ds&&(Ns=null),nl=0,Ds=!1,25<=u)throw Error(r(301));if(u+=1,fn=qe=null,e.updateQueue!=null){var h=e.updateQueue;h.lastEffect=null,h.events=null,h.stores=null,h.memoCache!=null&&(h.memoCache.index=0)}St.H=eE,h=n(a,o)}while(Ds);return h}function jS(){var e=St.H,n=e.useState()[0];return n=typeof n.then=="function"?il(n):n,e=e.useState()[0],(qe!==null?qe.memoizedState:null)!==e&&(me.flags|=1024),n}function oh(){var e=Uc!==0;return Uc=0,e}function lh(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function ch(e){if(Nc){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}Nc=!1}ba=0,fn=qe=me=null,Ds=!1,nl=Uc=0,Ns=null}function qn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return fn===null?me.memoizedState=fn=e:fn=fn.next=e,fn}function ln(){if(qe===null){var e=me.alternate;e=e!==null?e.memoizedState:null}else e=qe.next;var n=fn===null?me.memoizedState:fn.next;if(n!==null)fn=n,qe=e;else{if(e===null)throw me.alternate===null?Error(r(467)):Error(r(310));qe=e,e={memoizedState:qe.memoizedState,baseState:qe.baseState,baseQueue:qe.baseQueue,queue:qe.queue,next:null},fn===null?me.memoizedState=fn=e:fn=fn.next=e}return fn}function Lc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function il(e){var n=nl;return nl+=1,Ns===null&&(Ns=[]),e=K0(Ns,e,n),n=me,(fn===null?n.memoizedState:fn.next)===null&&(n=n.alternate,St.H=n===null||n.memoizedState===null?kg:Vg),e}function Oc(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return il(e);if(e.$$typeof===gt)return;if(e.$$typeof===lt)return wn(e)}throw Error(r(438,String(e)))}function uh(e){var n=null,a=me.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var o=me.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Lc(),me.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),o=0;o<e;o++)a[o]=ue;return n.index++,a}function Ta(e,n){return typeof n=="function"?n(e):n}function zc(e){var n=ln();return fh(n,qe,e)}function fh(e,n,a){var o=e.queue;if(o===null)throw Error(r(311));o.lastRenderedReducer=a;var u=e.baseQueue,h=o.pending;if(h!==null){if(u!==null){var S=u.next;u.next=h.next,h.next=S}n.baseQueue=u=h,o.pending=null}if(h=e.baseState,u===null)e.memoizedState=h;else{n=u.next;var w=S=null,F=null,$=n,ht=!1;do{var xt=$.lane&-536870913;if(xt!==$.lane?(Ce&xt)===xt:(ba&xt)===xt){var K=$.revertLane;if(K===0)F!==null&&(F=F.next={lane:0,revertLane:0,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null}),xt===Hr&&(ht=!0);else if((ba&K)===K){$=$.next,K===Hr&&(ht=!0);continue}else xt={lane:0,revertLane:$.revertLane,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},F===null?(w=F=xt,S=h):F=F.next=xt,me.lanes|=K,ir|=K;xt=$.action,qr&&a(h,xt),h=$.hasEagerState?$.eagerState:a(h,xt)}else K={lane:xt,revertLane:$.revertLane,gesture:$.gesture,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},F===null?(w=F=K,S=h):F=F.next=K,me.lanes|=xt,ir|=xt;$=$.next}while($!==null&&$!==n);if(F===null?S=h:F.next=w,!li(h,e.memoizedState)&&(hn=!0,ht&&(a=ws,a!==null)))throw a;e.memoizedState=h,e.baseState=S,e.baseQueue=F,o.lastRenderedState=h}return u===null&&(o.lanes=0),[e.memoizedState,o.dispatch]}function hh(e){var n=ln(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=e;var o=a.dispatch,u=a.pending,h=n.memoizedState;if(u!==null){a.pending=null;var S=u=u.next;do h=e(h,S.action),S=S.next;while(S!==u);li(h,n.memoizedState)||(hn=!0),n.memoizedState=h,n.baseQueue===null&&(n.baseState=h),a.lastRenderedState=h}return[h,o]}function og(e,n,a){var o=me,u=ln(),h=Se;if(h){if(a===void 0)throw Error(r(407));a=a()}else a=n();var S=!li((qe||u).memoizedState,a);if(S&&(u.memoizedState=a,hn=!0),u=u.queue,mh(ug.bind(null,o,u,e),[e]),e=u.getSnapshot!==n||S||fn!==null&&(fn.memoizedState.tag&1)!==0,Us(e?9:8,{destroy:void 0},cg.bind(null,o,u,a,n),null),e){if(o.flags|=2048,je===null)throw Error(r(349));h||(ba&127)!==0||lg(o,n,a)}return a}function lg(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=me.updateQueue,n===null?(n=Lc(),me.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function cg(e,n,a,o){n.value=a,n.getSnapshot=o,fg(n)&&hg(e)}function ug(e,n,a){return a(function(){fg(n)&&hg(e)})}function fg(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!li(e,a)}catch{return!0}}function hg(e){var n=Or(e,2);n!==null&&ei(n,e,2)}function dh(e){var n=qn();if(typeof e=="function"){var a=e;if(e=a(),qr){gn(!0);try{a()}finally{gn(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ta,lastRenderedState:e},n}function dg(e,n,a,o){return e.baseState=a,fh(e,qe,typeof o=="function"?o:Ta)}function ZS(e,n,a,o,u){if(Bc(e))throw Error(r(485));if(e=n.action,e!==null){var h={payload:u,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(S){h.listeners.push(S)}};St.T!==null?a(!0):h.isTransition=!1,o(h),a=n.pending,a===null?(h.next=n.pending=h,pg(n,h)):(h.next=a.next,n.pending=a.next=h)}}function pg(e,n){var a=n.action,o=n.payload,u=e.state;if(n.isTransition){var h=St.T,S={};S.types=h!==null?h.types:null,St.T=S;try{var w=a(u,o),F=St.S;F!==null&&F(S,w),mg(e,n,w)}catch($){ph(e,n,$)}finally{h!==null&&S.types!==null&&(h.types=S.types),St.T=h}}else try{h=a(u,o),mg(e,n,h)}catch($){ph(e,n,$)}}function mg(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(o){gg(e,n,o)},function(o){return ph(e,n,o)}):gg(e,n,a)}function gg(e,n,a){n.status="fulfilled",n.value=a,vg(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,pg(e,a)))}function ph(e,n,a){var o=e.pending;if(e.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=a,vg(n),n=n.next;while(n!==o)}e.action=null}function vg(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function _g(e,n){return n}function yg(e,n){if(Se){var a=je.formState;if(a!==null){t:{var o=me;if(Se){if(Ke){e:{for(var u=Ke,h=wi;u.nodeType!==8;){if(!h){u=null;break e}if(u=Ci(u.nextSibling),u===null){u=null;break e}}h=u.data,u=h==="F!"||h==="F"?u:null}if(u){Ke=Ci(u.nextSibling),o=u.data==="F!";break t}}qa(o)}o=!1}o&&(n=a[0])}}return a=qn(),a.memoizedState=a.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:_g,lastRenderedState:n},a.queue=o,a=Bg.bind(null,me,o),o.dispatch=a,o=dh(!1),h=xh.bind(null,me,!1,o.queue),o=qn(),u={state:n,dispatch:null,action:e,pending:null},o.queue=u,a=ZS.bind(null,me,u,h,a),u.dispatch=a,o.memoizedState=e,[n,a,!1]}function xg(e){var n=ln();return Sg(n,qe,e)}function Sg(e,n,a){if(n=fh(e,n,_g)[0],e=zc(Ta)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=il(n)}catch(S){throw S===Rs?Tc:S}else o=n;n=ln();var u=n.queue,h=u.dispatch;return a!==n.memoizedState&&(me.flags|=2048,Us(9,{destroy:void 0},KS.bind(null,u,a),null)),[o,h,e]}function KS(e,n){e.action=n}function Eg(e){var n=ln(),a=qe;if(a!==null)return Sg(n,a,e);ln(),n=n.memoizedState,a=ln();var o=a.queue.dispatch;return a.memoizedState=e,[n,o,!1]}function Us(e,n,a,o){return e={tag:e,create:a,deps:o,inst:n,next:null},n=me.updateQueue,n===null&&(n=Lc(),me.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(o=a.next,a.next=e,e.next=o,n.lastEffect=e),e}function Mg(){return ln().memoizedState}function Pc(e,n,a,o){var u=qn();me.flags|=e,u.memoizedState=Us(1|n,{destroy:void 0},a,o===void 0?null:o)}function Ic(e,n,a,o){var u=ln();o=o===void 0?null:o;var h=u.memoizedState.inst;qe!==null&&o!==null&&rh(o,qe.memoizedState.deps)?u.memoizedState=Us(n,h,a,o):(me.flags|=e,u.memoizedState=Us(1|n,h,a,o))}function bg(e,n){Pc(8390656,8,e,n)}function mh(e,n){Ic(2048,8,e,n)}function QS(e){me.flags|=4;var n=me.updateQueue;if(n===null)n=Lc(),me.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function Tg(e){var n=ln().memoizedState;return QS({ref:n,nextImpl:e}),function(){if((Fe&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function Ag(e,n){return Ic(4,2,e,n)}function wg(e,n){return Ic(4,4,e,n)}function Rg(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Cg(e,n,a){a=a!=null?a.concat([e]):null,Ic(4,4,Rg.bind(null,n,e),a)}function gh(){}function Dg(e,n){var a=ln();n=n===void 0?null:n;var o=a.memoizedState;return n!==null&&rh(n,o[1])?o[0]:(a.memoizedState=[e,n],e)}function Ng(e,n){var a=ln();n=n===void 0?null:n;var o=a.memoizedState;if(n!==null&&rh(n,o[1]))return o[0];if(o=e(),qr){gn(!0);try{e()}finally{gn(!1)}}return a.memoizedState=[o,n],o}function vh(e,n,a){return a===void 0||(ba&1073741824)!==0&&(Ce&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=kv(),me.lanes|=e,ir|=e,a)}function Ug(e,n,a,o){return li(a,n)?a:Qa.current!==null?(e=vh(e,a,o),li(e,n)||(hn=!0),e):(ba&106)===0||(ba&1073741824)!==0&&(Ce&261930)===0?(hn=!0,e.memoizedState=a):(e=kv(),me.lanes|=e,ir|=e,n)}function Lg(e,n,a,o,u){var h=Qt.p;Qt.p=h!==0&&8>h?h:8;var S=St.T,w={};w.types=S!==null?S.types:null,St.T=w,xh(e,!1,n,a);try{var F=u(),$=St.S;if($!==null&&$(w,F),F!==null&&typeof F=="object"&&typeof F.then=="function"){var ht=WS(F,o);al(e,n,ht,di(e))}else al(e,n,o,di(e))}catch(xt){al(e,n,{then:function(){},status:"rejected",reason:xt},di())}finally{Qt.p=h,S!==null&&w.types!==null&&(S.types=w.types),St.T=S}}function JS(){}function _h(e,n,a,o){if(e.tag!==5)throw Error(r(476));var u=Og(e).queue;Lg(e,u,n,k,a===null?JS:function(){return zg(e),a(o)})}function Og(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:k,baseState:k,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ta,lastRenderedState:k},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ta,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function zg(e){var n=Og(e);n.next===null&&(n=e.alternate.memoizedState),al(e,n.next.queue,{},di())}function yh(){return wn(Qs)}function Pg(){return ln().memoizedState}function Ig(){return ln().memoizedState}function $S(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=di();e=Za(a);var o=Ka(n,e,a);o!==null&&(ei(o,n,a),Jo(o,n,a)),n={cache:Yf()},e.payload=n;return}n=n.return}}function tE(e,n,a){var o=di();a={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Bc(e)?Fg(n,a):(a=Bf(e,n,a,o),a!==null&&(ei(a,e,o),Hg(a,n,o)))}function Bg(e,n,a){var o=di();al(e,n,a,o)}function al(e,n,a,o){var u={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Bc(e))Fg(n,u);else{var h=e.alternate;if(e.lanes===0&&(h===null||h.lanes===0)&&(h=n.lastRenderedReducer,h!==null))try{var S=n.lastRenderedState,w=h(S,a);if(u.hasEagerState=!0,u.eagerState=w,li(w,S))return mc(e,n,u,0),je===null&&pc(),!1}catch{}if(a=Bf(e,n,u,o),a!==null)return ei(a,e,o),Hg(a,n,o),!0}return!1}function xh(e,n,a,o){if(o={lane:2,revertLane:ud(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},Bc(e)){if(n)throw Error(r(479))}else n=Bf(e,a,o,2),n!==null&&ei(n,e,2)}function Bc(e){var n=e.alternate;return e===me||n!==null&&n===me}function Fg(e,n){Ds=Nc=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function Hg(e,n,a){if((a&4194048)!==0){var o=n.lanes;o&=e.pendingLanes,a|=o,n.lanes=a,et(e,a)}}var Fc={readContext:wn,use:Oc,useCallback:rn,useContext:rn,useEffect:rn,useImperativeHandle:rn,useLayoutEffect:rn,useInsertionEffect:rn,useMemo:rn,useReducer:rn,useRef:rn,useState:rn,useDebugValue:rn,useDeferredValue:rn,useTransition:rn,useSyncExternalStore:rn,useId:rn,useHostTransitionStatus:rn,useFormState:rn,useActionState:rn,useOptimistic:rn,useMemoCache:rn,useCacheRefresh:rn,useEffectEvent:rn},kg={readContext:wn,use:Oc,useCallback:function(e,n){return qn().memoizedState=[e,n===void 0?null:n],e},useContext:wn,useEffect:bg,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,Pc(4194308,4,Rg.bind(null,n,e),a)},useLayoutEffect:function(e,n){return Pc(4194308,4,e,n)},useInsertionEffect:function(e,n){Pc(4,2,e,n)},useMemo:function(e,n){var a=qn();n=n===void 0?null:n;var o=e();if(qr){gn(!0);try{e()}finally{gn(!1)}}return a.memoizedState=[o,n],o},useReducer:function(e,n,a){var o=qn();if(a!==void 0){var u=a(n);if(qr){gn(!0);try{a(n)}finally{gn(!1)}}}else u=n;return o.memoizedState=o.baseState=u,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:u},o.queue=e,e=e.dispatch=tE.bind(null,me,e),[o.memoizedState,e]},useRef:function(e){var n=qn();return e={current:e},n.memoizedState=e},useState:function(e){e=dh(e);var n=e.queue,a=Bg.bind(null,me,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:gh,useDeferredValue:function(e,n){var a=qn();return vh(a,e,n)},useTransition:function(){var e=dh(!1);return e=Lg.bind(null,me,e.queue,!0,!1),qn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var o=me,u=qn();if(Se){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),je===null)throw Error(r(349));(Ce&127)!==0||lg(o,n,a)}u.memoizedState=a;var h={value:a,getSnapshot:n};return u.queue=h,bg(ug.bind(null,o,h,e),[e]),o.flags|=2048,Us(9,{destroy:void 0},cg.bind(null,o,h,a,n),null),a},useId:function(){var e=qn(),n=je.identifierPrefix;if(Se){var a=Ki,o=Zi;a=(o&~(1<<32-Pn(o)-1)).toString(32)+a,n="_"+n+"R_"+a,a=Uc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=YS++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:yh,useFormState:yg,useActionState:yg,useOptimistic:function(e){var n=qn();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=xh.bind(null,me,!0,a),a.dispatch=n,[e,n]},useMemoCache:uh,useCacheRefresh:function(){return qn().memoizedState=$S.bind(null,me)},useEffectEvent:function(e){var n=qn(),a={impl:e};return n.memoizedState=a,function(){if((Fe&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},Vg={readContext:wn,use:Oc,useCallback:Dg,useContext:wn,useEffect:mh,useImperativeHandle:Cg,useInsertionEffect:Ag,useLayoutEffect:wg,useMemo:Ng,useReducer:zc,useRef:Mg,useState:function(){return zc(Ta)},useDebugValue:gh,useDeferredValue:function(e,n){var a=ln();return Ug(a,qe.memoizedState,e,n)},useTransition:function(){var e=zc(Ta)[0],n=ln().memoizedState;return[typeof e=="boolean"?e:il(e),n]},useSyncExternalStore:og,useId:Pg,useHostTransitionStatus:yh,useFormState:xg,useActionState:xg,useOptimistic:function(e,n){var a=ln();return dg(a,qe,e,n)},useMemoCache:uh,useCacheRefresh:Ig,useEffectEvent:Tg},eE={readContext:wn,use:Oc,useCallback:Dg,useContext:wn,useEffect:mh,useImperativeHandle:Cg,useInsertionEffect:Ag,useLayoutEffect:wg,useMemo:Ng,useReducer:hh,useRef:Mg,useState:function(){return hh(Ta)},useDebugValue:gh,useDeferredValue:function(e,n){var a=ln();return qe===null?vh(a,e,n):Ug(a,qe.memoizedState,e,n)},useTransition:function(){var e=hh(Ta)[0],n=ln().memoizedState;return[typeof e=="boolean"?e:il(e),n]},useSyncExternalStore:og,useId:Pg,useHostTransitionStatus:yh,useFormState:Eg,useActionState:Eg,useOptimistic:function(e,n){var a=ln();return qe!==null?dg(a,qe,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:uh,useCacheRefresh:Ig,useEffectEvent:Tg};function Sh(e,n,a,o){n=e.memoizedState,a=a(o,n),a=a==null?n:N({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Eh={enqueueSetState:function(e,n,a){e=e._reactInternals;var o=di(),u=Za(o);u.payload=n,a!=null&&(u.callback=a),n=Ka(e,u,o),n!==null&&(ei(n,e,o),Jo(n,e,o))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var o=di(),u=Za(o);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Ka(e,u,o),n!==null&&(ei(n,e,o),Jo(n,e,o))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=di(),o=Za(a);o.tag=2,n!=null&&(o.callback=n),n=Ka(e,o,a),n!==null&&(ei(n,e,a),Jo(n,e,a))}};function Gg(e,n,a,o,u,h,S){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(o,h,S):n.prototype&&n.prototype.isPureReactComponent?!Xo(a,o)||!Xo(u,h):!0}function Xg(e,n,a,o){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,o),n.state!==e&&Eh.enqueueReplaceState(n,n.state,null)}function Wr(e,n){var a=n;if("ref"in n){a={};for(var o in n)o!=="ref"&&(a[o]=n[o])}if(e=e.defaultProps){a===n&&(a=N({},a));for(var u in e)a[u]===void 0&&(a[u]=e[u])}return a}function qg(e){dc(e)}function Wg(e){console.error(e)}function Yg(e){dc(e)}function Hc(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function jg(e,n,a){try{var o=e.onCaughtError;o(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function Mh(e,n,a){return a=Za(a),a.tag=3,a.payload={element:null},a.callback=function(){Hc(e,n)},a}function Zg(e){return e=Za(e),e.tag=3,e}function Kg(e,n,a,o){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var h=o.value;e.payload=function(){return u(h)},e.callback=function(){jg(n,a,o)}}var S=a.stateNode;S!==null&&typeof S.componentDidCatch=="function"&&(e.callback=function(){jg(n,a,o),typeof u!="function"&&(ar===null?ar=new Set([this]):ar.add(this));var w=o.stack;this.componentDidCatch(o.value,{componentStack:w!==null?w:""})})}function nE(e,n,a,o,u){if(a.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=a.alternate,n!==null&&Br(n,a,u,!0),a=Rn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Bn===null?ou():a.alternate===null&&sn===0&&(sn=3),a.flags&=-257,a.flags|=65536,a.lanes=u,o===Ac?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([o]):n.add(o),od(e,o,u)),!1;case 22:return a.flags|=65536,o===Ac?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([o]):a.add(o)),od(e,o,u)),!1}throw Error(r(435,a.tag))}return od(e,o,u),ou(),!1}if(Se)return n=Rn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,o!==Gf&&(e=Error(r(422),{cause:o}),Yo(bi(e,a)))):(o!==Gf&&(n=Error(r(423),{cause:o}),Yo(bi(n,a))),e=e.current.alternate,e.flags|=65536,u&=-u,e.lanes|=u,o=bi(o,a),u=Mh(e.stateNode,o,u),$f(e,u),sn!==4&&(sn=2)),!1;var h=Error(r(520),{cause:o});if(h=bi(h,a),hl===null?hl=[h]:hl.push(h),sn!==4&&(sn=2),n===null)return!0;o=bi(o,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=u&-u,a.lanes|=e,e=Mh(a.stateNode,o,e),$f(a,e),!1;case 1:if(n=a.type,h=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||h!==null&&typeof h.componentDidCatch=="function"&&(ar===null||!ar.has(h))))return a.flags|=65536,u&=-u,a.lanes|=u,u=Zg(u),Kg(u,e,a,o),$f(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var bh=Error(r(461)),hn=!1;function _n(e,n,a,o){n.child=e===null?tg(n,null,a,o):Xr(n,e.child,a,o)}function Qg(e,n,a,o,u){a=a.render;var h=n.ref;if("ref"in o){var S={};for(var w in o)w!=="ref"&&(S[w]=o[w])}else S=o;return Fr(n),o=sh(e,n,a,S,h,u),w=oh(),e!==null&&!hn?(lh(e,n,u),Aa(e,n,u)):(Se&&w&&yc(n),n.flags|=1,_n(e,n,o,u),n.child)}function Jg(e,n,a,o,u){if(e===null){var h=a.type;return typeof h=="function"&&!Ff(h)&&h.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=h,$g(e,n,h,o,u)):(e=vc(a.type,null,o,n,n.mode,u),e.ref=n.ref,e.return=n,n.child=e)}if(h=e.child,!Uh(e,u)){var S=h.memoizedProps;if(a=a.compare,a=a!==null?a:Xo,a(S,o)&&e.ref===n.ref)return Aa(e,n,u)}return n.flags|=1,e=xa(h,o),e.ref=n.ref,e.return=n,n.child=e}function $g(e,n,a,o,u){if(e!==null){var h=e.memoizedProps;if(Xo(h,o)&&e.ref===n.ref)if(hn=!1,n.pendingProps=o=h,Uh(e,u))(e.flags&131072)!==0&&(hn=!0);else return n.lanes=e.lanes,Aa(e,n,u)}return Th(e,n,a,o,u)}function tv(e,n,a,o){var u=o.children,h=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((n.flags&128)!==0){if(h=h!==null?h.baseLanes|a:a,e!==null){for(o=n.child=e.child,u=0;o!==null;)u=u|o.lanes|o.childLanes,o=o.sibling;o=u&~h}else o=0,n.child=null;return ev(e,n,h,a,o)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&bc(n,h!==null?h.cachePool:null),h!==null?ig(n,h):eh(),ag(n);else return o=n.lanes=536870912,ev(e,n,h!==null?h.baseLanes|a:a,a,o)}else h!==null?(bc(n,h.cachePool),ig(n,h),$a(),n.memoizedState=null):(e!==null&&bc(n,null),eh(),$a());return _n(e,n,u,a),n.child}function rl(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function ev(e,n,a,o,u){var h=Zf();return h=h===null?null:{parent:un._currentValue,pool:h},n.memoizedState={baseLanes:a,cachePool:h},e!==null&&bc(n,null),eh(),ag(n),e!==null&&Br(e,n,o,!0),n.childLanes=u,null}function kc(e,n){return n=Vc({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function nv(e,n,a){return Xr(n,e.child,null,a),e=kc(n,n.pendingProps),e.flags|=2,ci(n),n.memoizedState=null,e}function iE(e,n,a){var o=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(Se){if(o.mode==="hidden")return e=kc(n,o),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},rl(null,e);if(ih(n),(e=Ke)?(e=R_(e,wi),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Ga!==null?{id:Zi,overflow:Ki}:null,retryLane:536870912,hydrationErrors:null},a=F0(e),a.return=n,n.child=a,En=n,Ke=null)):e=null,e===null)throw qa(n);return n.lanes=536870912,null}return kc(n,o)}var h=e.memoizedState;if(h!==null){var S=h.dehydrated;if(ih(n),u)if(n.flags&256)n.flags&=-257,n=nv(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(r(558));else if(hn||Br(e,n,a,!1),u=(a&e.childLanes)!==0,hn||u){if(Qa.current===null){if(o=je,o!==null&&(S=dt(o,a),S!==0&&S!==h.retryLane))throw h.retryLane=S,Or(e,S),ei(o,e,S),bh;ou()}n=nv(e,n,a)}else e=h.treeContext,Ke=Ci(S.nextSibling),En=n,Se=!0,Xa=null,wi=!1,e!==null&&V0(n,e),n=kc(n,o),n.flags|=134221824;return n}return e=xa(e.child,{mode:o.mode,children:o.children}),e.ref=n.ref,n.child=e,e.return=n,e}function Ls(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function Th(e,n,a,o,u){return Fr(n),a=sh(e,n,a,o,void 0,u),o=oh(),e!==null&&!hn?(lh(e,n,u),Aa(e,n,u)):(Se&&o&&yc(n),n.flags|=1,_n(e,n,a,u),n.child)}function iv(e,n,a,o,u,h){return Fr(n),n.updateQueue=null,a=sg(n,o,a,u),rg(e),o=oh(),e!==null&&!hn?(lh(e,n,h),Aa(e,n,h)):(Se&&o&&yc(n),n.flags|=1,_n(e,n,a,h),n.child)}function av(e,n,a,o,u){if(Fr(n),n.stateNode===null){var h=Ms,S=a.contextType;typeof S=="object"&&S!==null&&(h=wn(S)),h=new a(o,h),n.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,h.updater=Eh,n.stateNode=h,h._reactInternals=n,h=n.stateNode,h.props=o,h.state=n.memoizedState,h.refs={},Qf(n),S=a.contextType,h.context=typeof S=="object"&&S!==null?wn(S):Ms,h.state=n.memoizedState,S=a.getDerivedStateFromProps,typeof S=="function"&&(Sh(n,a,S,o),h.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(S=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),S!==h.state&&Eh.enqueueReplaceState(h,h.state,null),tl(n,o,h,u),$o(),h.state=n.memoizedState),typeof h.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(e===null){h=n.stateNode;var w=n.memoizedProps,F=Wr(a,w);h.props=F;var $=h.context,ht=a.contextType;S=Ms,typeof ht=="object"&&ht!==null&&(S=wn(ht));var xt=a.getDerivedStateFromProps;ht=typeof xt=="function"||typeof h.getSnapshotBeforeUpdate=="function",w=n.pendingProps!==w,ht||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(w||$!==S)&&Xg(n,h,o,S),ja=!1;var K=n.memoizedState;h.state=K,tl(n,o,h,u),$o(),$=n.memoizedState,w||K!==$||ja?(typeof xt=="function"&&(Sh(n,a,xt,o),$=n.memoizedState),(F=ja||Gg(n,a,F,o,K,$,S))?(ht||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount()),typeof h.componentDidMount=="function"&&(n.flags|=4194308)):(typeof h.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=$),h.props=o,h.state=$,h.context=S,o=F):(typeof h.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{h=n.stateNode,Jf(e,n),S=n.memoizedProps,ht=Wr(a,S),h.props=ht,xt=n.pendingProps,K=h.context,$=a.contextType,F=Ms,typeof $=="object"&&$!==null&&(F=wn($)),w=a.getDerivedStateFromProps,($=typeof w=="function"||typeof h.getSnapshotBeforeUpdate=="function")||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(S!==xt||K!==F)&&Xg(n,h,o,F),ja=!1,K=n.memoizedState,h.state=K,tl(n,o,h,u),$o();var ft=n.memoizedState;S!==xt||K!==ft||ja||e!==null&&e.dependencies!==null&&Ec(e.dependencies)?(typeof w=="function"&&(Sh(n,a,w,o),ft=n.memoizedState),(ht=ja||Gg(n,a,ht,o,K,ft,F)||e!==null&&e.dependencies!==null&&Ec(e.dependencies))?($||typeof h.UNSAFE_componentWillUpdate!="function"&&typeof h.componentWillUpdate!="function"||(typeof h.componentWillUpdate=="function"&&h.componentWillUpdate(o,ft,F),typeof h.UNSAFE_componentWillUpdate=="function"&&h.UNSAFE_componentWillUpdate(o,ft,F)),typeof h.componentDidUpdate=="function"&&(n.flags|=4),typeof h.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof h.componentDidUpdate!="function"||S===e.memoizedProps&&K===e.memoizedState||(n.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||S===e.memoizedProps&&K===e.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=ft),h.props=o,h.state=ft,h.context=F,o=ht):(typeof h.componentDidUpdate!="function"||S===e.memoizedProps&&K===e.memoizedState||(n.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||S===e.memoizedProps&&K===e.memoizedState||(n.flags|=1024),o=!1)}return h=o,Ls(e,n),o=(n.flags&128)!==0,h||o?(h=n.stateNode,a=o&&typeof a.getDerivedStateFromError!="function"?null:h.render(),n.flags|=1,e!==null&&o?(n.child=Xr(n,e.child,null,u),n.child=Xr(n,null,a,u)):_n(e,n,a,u),n.memoizedState=h.state,e=n.child):e=Aa(e,n,u),e}function rv(e,n,a,o){return Pr(),n.flags|=256,_n(e,n,a,o),n.child}var Ah={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function wh(e){return{baseLanes:e,cachePool:j0()}}function Rh(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=hi),e}function sv(e,n,a){var o=n.pendingProps,u=!1,h=(n.flags&128)!==0,S;if((S=h)||(S=e!==null&&e.memoizedState===null?!1:(Cn.current&2)!==0),S&&(u=!0,n.flags&=-129),S=(n.flags&32)!==0,n.flags&=-33,e===null){if(Se){if(u?Ja(n):$a(),(e=Ke)?(e=R_(e,wi),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Ga!==null?{id:Zi,overflow:Ki}:null,retryLane:536870912,hydrationErrors:null},a=F0(e),a.return=n,n.child=a,En=n,Ke=null)):e=null,e===null)throw qa(n);return wd(e)?n.lanes=32:n.lanes=536870912,null}return h=o.children,o=o.fallback,u?($a(),u=n.mode,h=Vc({mode:"hidden",children:h},u),o=zr(o,u,a,null),h.return=n,o.return=n,h.sibling=o,n.child=h,o=n.child,o.memoizedState=wh(a),o.childLanes=Rh(e,S,a),n.memoizedState=Ah,rl(null,o)):(Ja(n),Ch(n,h))}var w=e.memoizedState;if(w!==null){var F=w.dehydrated;if(F!==null)return aE(e,n,h,S,o,F,w,a)}return u?($a(),u=o.fallback,h=n.mode,w=e.child,F=w.sibling,o=xa(w,{mode:"hidden",children:o.children}),o.subtreeFlags=w.subtreeFlags&1206910976,F!==null?u=xa(F,u):(u=zr(u,h,a,null),u.flags|=2),u.return=n,o.return=n,o.sibling=u,n.child=o,rl(null,o),o=n.child,u=e.child.memoizedState,u===null?u=wh(a):(h=u.cachePool,h!==null?(w=un._currentValue,h=h.parent!==w?{parent:w,pool:w}:h):h=j0(),u={baseLanes:u.baseLanes|a,cachePool:h}),o.memoizedState=u,o.childLanes=Rh(e,S,a),n.memoizedState=Ah,rl(e.child,o)):(Ja(n),a=e.child,e=a.sibling,a=xa(a,{mode:"visible",children:o.children}),a.return=n,a.sibling=null,e!==null&&(S=n.deletions,S===null?(n.deletions=[e],n.flags|=16):S.push(e)),n.child=a,n.memoizedState=null,a)}function Ch(e,n){return n=Vc({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function Vc(e,n){return e=Qn(22,e,null,n),e.lanes=0,e}function Gc(e,n,a){return Xr(n,e.child,null,a),e=Ch(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function aE(e,n,a,o,u,h,S,w){if(a)return n.flags&256?(Ja(n),n.flags&=-257,Gc(e,n,w)):n.memoizedState!==null?($a(),n.child=e.child,n.flags|=128,null):($a(),h=u.fallback,S=n.mode,u=Vc({mode:"visible",children:u.children},S),h=zr(h,S,w,null),h.flags|=2,u.return=n,h.return=n,u.sibling=h,n.child=u,Xr(n,e.child,null,w),u=n.child,u.memoizedState=wh(w),u.childLanes=Rh(e,o,w),n.memoizedState=Ah,rl(null,u));if(Ja(n),wd(h)){if(o=h.nextSibling&&h.nextSibling.dataset,o)var F=o.dgst;return o=F,o!==""&&(u=Error(r(419)),u.stack="",u.digest=o,Yo({value:u,source:null,stack:null})),Gc(e,n,w)}if(hn||Br(e,n,w,!1),o=(w&e.childLanes)!==0,hn||o){if(Qa.current!==null)return Gc(e,n,w);if(o=je,o!==null&&(u=dt(o,w),u!==0&&u!==S.retryLane))throw S.retryLane=u,Or(e,u),ei(o,e,u),bh;return Ad(h)||ou(),Gc(e,n,w)}return Ad(h)?(n.flags|=192,n.child=e.child,null):(e=S.treeContext,Ke=Ci(h.nextSibling),En=n,Se=!0,Xa=null,wi=!1,e!==null&&V0(n,e),n=Ch(n,u.children),n.flags|=134221824,n)}function ov(e,n,a){e.lanes|=n;var o=e.alternate;o!==null&&(o.lanes|=n),Sc(e.return,n,a)}function lv(e){for(var n=null;e!==null;){var a=e.alternate;a!==null&&Dc(a)===null&&(n=e),e=e.sibling}return n}function Xc(e,n,a,o,u,h){var S=e.memoizedState;S===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:a,tailMode:u,treeForkCount:h}:(S.isBackwards=n,S.rendering=null,S.renderingStartTime=0,S.last=o,S.tail=a,S.tailMode=u,S.treeForkCount=h)}function Dh(e){var n=e.child;for(e.child=null;n!==null;){var a=n.sibling;n.sibling=e.child,e.child=n,n=a}}function Nh(e,n,a){var o=n.pendingProps,u=o.revealOrder,h=o.tail;o=o.children;var S=Cn.current;if(n.flags&128)return el(n,S),null;var w=(S&2)!==0;if(w?(S=S&1|2,n.flags|=128):S&=1,el(n,S),u==="backwards"&&e!==null?(Dh(e),_n(e,n,o,a),Dh(e)):_n(e,n,o,a),o=Se?Wo:0,!w&&e!==null&&(e.flags&128)!==0)t:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&ov(e,a,n);else if(e.tag===19)ov(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break t;for(;e.sibling===null;){if(e.return===null||e.return===n)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(u){case"backwards":a=lv(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,Dh(n)),Xc(n,!0,u,null,h,o);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(e=u.alternate,e!==null&&Dc(e)===null){n.child=u;break}e=u.sibling,u.sibling=a,a=u,u=e}Xc(n,!0,a,null,h,o);break;case"together":Xc(n,!1,null,null,void 0,o);break;case"independent":n.memoizedState=null;break;default:a=lv(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),Xc(n,!1,u,a,h,o)}return n.child}function cv(e,n,a){var o=n.pendingProps;return Wa(n,n.type,o.value),_n(e,n,o.children,a),n.child}function Aa(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),ir|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(Br(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(r(153));if(n.child!==null){for(e=n.child,a=xa(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=xa(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function Uh(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&Ec(e)))}function rE(e,n,a){switch(n.tag){case 3:A(n,n.stateNode.containerInfo),Wa(n,un,e.memoizedState.cache),Pr();break;case 27:case 5:P(n);break;case 4:A(n,n.stateNode.containerInfo);break;case 10:Wa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,ih(n),null;break;case 13:var o=n.memoizedState;if(o!==null){if(o.dehydrated!==null)return Ja(n),n.flags|=128,null;o=Br(e,n,a,!1);var u=n.child.childLanes;return o||(a&u)!==0?sv(e,n,a):(Ja(n),e=Aa(e,n,a),e!==null?e.sibling:null)}Ja(n);break;case 19:if(n.flags&128)return Nh(e,n,a);if(u=(e.flags&128)!==0,o=(a&n.childLanes)!==0,o||(Br(e,n,a,!1),o=(a&n.childLanes)!==0),u){if(o)return Nh(e,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),el(n,Cn.current),o)break;return null;case 22:return n.lanes=0,tv(e,n,a,n.pendingProps);case 24:Wa(n,un,e.memoizedState.cache)}return Aa(e,n,a)}function uv(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)hn=!0;else{if(!Uh(e,a)&&(n.flags&128)===0)return hn=!1,rE(e,n,a);hn=(e.flags&131072)!==0}else hn=!1,Se&&(n.flags&1048576)!==0&&k0(n,Wo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var o=n.pendingProps;if(e=Vr(n.elementType),n.type=e,typeof e=="function")Ff(e)?(o=Wr(e,o),n.tag=1,n=av(null,n,e,o,a)):(n.tag=0,n=Th(null,n,e,o,a));else{if(e!=null){var u=e.$$typeof;if(u===Y){n.tag=11,n=Qg(null,n,e,o,a);break t}else if(u===Tt){n.tag=14,n=Jg(null,n,e,o,a);break t}else if(u===lt){n.tag=10,n.type=e,n=cv(null,n,a);break t}}throw n=Mt(e)||e,Error(r(306,n,""))}}return n;case 0:return Th(e,n,n.type,n.pendingProps,a);case 1:return o=n.type,u=Wr(o,n.pendingProps),av(e,n,o,u,a);case 3:t:{if(A(n,n.stateNode.containerInfo),e===null)throw Error(r(387));o=n.pendingProps;var h=n.memoizedState;u=h.element,Jf(e,n),tl(n,o,null,a);var S=n.memoizedState;if(o=S.cache,Wa(n,un,o),o!==h.cache&&Wf(n,[un],a,!0),$o(),o=S.element,h.isDehydrated)if(h={element:o,isDehydrated:!1,cache:S.cache},n.updateQueue.baseState=h,n.memoizedState=h,n.flags&256){n=rv(e,n,o,a);break t}else if(o!==u){u=bi(Error(r(424)),n),Yo(u),n=rv(e,n,o,a);break t}else for(e=n.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Ke=Ci(e.firstChild),En=n,Se=!0,Xa=null,wi=!0,a=tg(n,null,o,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(Pr(),o===u){n=Aa(e,n,a);break t}_n(e,n,o,a)}n=n.child}return n;case 26:return Ls(e,n),e===null?(a=z_(n.type,null,n.pendingProps,null))?n.memoizedState=a:Se||(n.stateNode=p_(n.type,n.pendingProps,Me.current,n)):n.memoizedState=z_(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return P(n),e===null&&Se&&(o=n.stateNode=N_(n.type,n.pendingProps,Me.current),En=n,wi=!0,u=Ke,or(n.type)?(Rd=u,Ke=Ci(o.firstChild)):Ke=u),_n(e,n,n.pendingProps.children,a),Ls(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&Se&&((u=o=Ke)&&(o=$E(o,n.type,n.pendingProps,wi),o!==null?(n.stateNode=o,En=n,Ke=Ci(o.firstChild),wi=!1,u=!0):u=!1),u||qa(n)),P(n),u=n.type,h=n.pendingProps,S=e!==null?e.memoizedProps:null,o=h.children,yd(u,h)?o=null:S!==null&&yd(u,S)&&(n.flags|=32),n.memoizedState!==null&&(u=sh(e,n,jS,null,null,a),Qs._currentValue=u),Ls(e,n),_n(e,n,o,a),n.child;case 6:return e===null&&Se&&((e=a=Ke)&&(a=tM(a,n.pendingProps,wi),a!==null?(n.stateNode=a,En=n,Ke=null,e=!0):e=!1),e||qa(n)),null;case 13:return sv(e,n,a);case 4:return A(n,n.stateNode.containerInfo),o=n.pendingProps,e===null?n.child=Xr(n,null,o,a):_n(e,n,o,a),n.child;case 11:return Qg(e,n,n.type,n.pendingProps,a);case 7:return o=n.pendingProps,Ls(e,n),_n(e,n,o,a),n.child;case 8:return _n(e,n,n.pendingProps.children,a),n.child;case 12:return _n(e,n,n.pendingProps.children,a),n.child;case 10:return cv(e,n,a);case 9:return u=n.type._context,o=n.pendingProps.children,Fr(n),u=wn(u),o=o(u),n.flags|=1,_n(e,n,o,a),n.child;case 14:return Jg(e,n,n.type,n.pendingProps,a);case 15:return $g(e,n,n.type,n.pendingProps,a);case 19:return Nh(e,n,a);case 31:return iE(e,n,a);case 22:return tv(e,n,a,n.pendingProps);case 24:return Fr(n),o=wn(un),e===null?(u=Zf(),u===null&&(u=je,h=Yf(),u.pooledCache=h,h.refCount++,h!==null&&(u.pooledCacheLanes|=a),u=h),n.memoizedState={parent:o,cache:u},Qf(n),Wa(n,un,u)):((e.lanes&a)!==0&&(Jf(e,n),tl(n,null,null,a),$o()),u=e.memoizedState,h=n.memoizedState,u.parent!==o?(u={parent:o,cache:o},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Wa(n,un,o)):(o=h.cache,Wa(n,un,o),o!==u.cache&&Wf(n,[un],a,!0))),_n(e,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),o=n.pendingProps,o.name!=null&&o.name!=="auto"?n.flags|=e===null?18882560:18874368:Se&&yc(n),e!==null&&e.memoizedProps.name!==o.name?n.flags|=4194816:Ls(e,n),_n(e,n,o.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function wa(e){e.flags|=4}function Lh(e,n,a,o,u){var h;if((h=(e.mode&32)!==0)&&(h=a===null?F_(n,o):F_(n,o)&&(o.src!==a.src||o.srcSet!==a.srcSet)),h){if(e.flags|=16777216,(u&335544128)===u)if(e.stateNode.complete)e.flags|=8192;else if(qv())e.flags|=8192;else throw Gr=Ac,Kf}else e.flags&=-16777217}function fv(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!H_(n))if(qv())e.flags|=8192;else throw Gr=Ac,Kf}function qc(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?ic():536870912,e.lanes|=n,Bs|=n)}function sl(e,n){if(!Se)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,o=null;a!==null;)a.alternate!==null&&(o=a),a=a.sibling;o===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:o.sibling=null;break;default:for(n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null}}function Qe(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,o=0;if(n)for(var u=e.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags&1206910976,o|=u.flags&1206910976,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags,o|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=o,e.childLanes=a,n}function sE(e,n,a){var o=n.pendingProps;switch(Vf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Qe(n),null;case 1:return Qe(n),null;case 3:return a=n.stateNode,o=null,e!==null&&(o=e.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),Ma(un),b(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(As(n)?wa(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Xf())),Qe(n),null;case 26:var u=n.type,h=n.memoizedState;return e===null?(wa(n),h!==null?(Qe(n),fv(n,h)):(Qe(n),Lh(n,u,null,o,a))):h?h!==e.memoizedState?(wa(n),Qe(n),fv(n,h)):(Qe(n),n.flags&=-16777217):(e=e.memoizedProps,e!==o&&wa(n),Qe(n),Lh(n,u,e,o,a)),null;case 27:if(j(n),a=Me.current,u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==o&&wa(n);else{if(!o){if(n.stateNode===null)throw Error(r(166));return Qe(n),n.subtreeFlags&=-33554433,null}e=zt.current,As(n)?G0(n):(e=N_(u,o,a),n.stateNode=e,wa(n))}return Qe(n),n.subtreeFlags&=-33554433,null;case 5:if(j(n),u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==o&&wa(n);else{if(!o){if(n.stateNode===null)throw Error(r(166));return Qe(n),n.subtreeFlags&=-33554433,null}if(h=zt.current,As(n))G0(n);else{var S=vl(Me.current);switch(h){case 1:h=S.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:h=S.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":h=S.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":h=S.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":h=S.createElement("div"),h.innerHTML="<script><\/script>",h=h.removeChild(h.firstChild);break;case"select":h=typeof o.is=="string"?S.createElement("select",{is:o.is}):S.createElement("select"),o.multiple?h.multiple=!0:o.size&&(h.size=o.size);break;default:h=typeof o.is=="string"?S.createElement(u,{is:o.is}):S.createElement(u)}}h[Gt]=n,h[ne]=o;t:for(S=n.child;S!==null;){if(S.tag===5||S.tag===6)h.appendChild(S.stateNode);else if(S.tag!==4&&S.tag!==27&&S.child!==null){S.child.return=S,S=S.child;continue}if(S===n)break t;for(;S.sibling===null;){if(S.return===null||S.return===n)break t;S=S.return}S.sibling.return=S.return,S=S.sibling}n.stateNode=h;t:switch(Nn(h,u,o),u){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break t;case"img":o=!0;break t;default:o=!1}o&&wa(n)}}return Qe(n),n.subtreeFlags&=-33554433,Lh(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==o&&wa(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(r(166));if(e=Me.current,As(n)){if(e=n.stateNode,a=n.memoizedProps,o=null,u=En,u!==null)switch(u.tag){case 27:case 5:o=u.memoizedProps}e[Gt]=n,e=!!(e.nodeValue===a||o!==null&&o.suppressHydrationWarning===!0||u_(e.nodeValue,a)),e||qa(n,!0)}else e=vl(e).createTextNode(o),e[Gt]=n,n.stateNode=e}return Qe(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(o=As(n),a!==null){if(e===null){if(!o)throw Error(r(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(557));e[Gt]=n}else Pr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qe(n),e=!1}else a=Xf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(ci(n),n):(ci(n),null);if((n.flags&128)!==0)throw Error(r(558))}return Qe(n),null;case 13:if(o=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(u=As(n),o!==null&&o.dehydrated!==null){if(e===null){if(!u)throw Error(r(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(r(317));u[Gt]=n}else Pr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qe(n),u=!1}else u=Xf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(ci(n),n):(ci(n),null)}return ci(n),(n.flags&128)!==0?(n.lanes=a,n):(a=o!==null,e=e!==null&&e.memoizedState!==null,a&&(o=n.child,u=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(u=o.alternate.memoizedState.cachePool.pool),h=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(h=o.memoizedState.cachePool.pool),h!==u&&(o.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),qc(n,n.updateQueue),Qe(n),null);case 4:return b(),e===null&&pd(n.stateNode.containerInfo),n.flags|=67108864,Qe(n),null;case 10:return Ma(n.type),Qe(n),null;case 19:if(ah(n),o=n.memoizedState,o===null)return Qe(n),null;if(u=(n.flags&128)!==0,h=o.rendering,h===null)if(u)sl(o,!1);else{if(sn!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(h=Dc(e),h!==null){for(n.flags|=128,sl(o,!1),e=h.updateQueue,n.updateQueue=e,qc(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)B0(a,e),a=a.sibling;return el(n,Cn.current&1|2),Se&&Sa(n,o.treeForkCount),n.child}e=e.sibling}o.tail!==null&&X()>iu&&(n.flags|=128,u=!0,sl(o,!1),n.lanes=4194304)}else{if(!u)if(e=Dc(h),e!==null){if(n.flags|=128,u=!0,e=e.updateQueue,n.updateQueue=e,qc(n,e),sl(o,!0),o.tail===null&&o.tailMode!=="collapsed"&&o.tailMode!=="visible"&&!h.alternate&&!Se)return Qe(n),null}else 2*X()-o.renderingStartTime>iu&&a!==536870912&&(n.flags|=128,u=!0,sl(o,!1),n.lanes=4194304);o.isBackwards?(h.sibling=n.child,n.child=h):(e=o.last,e!==null?e.sibling=h:n.child=h,o.last=h)}if(o.tail!==null){e=o.tail;t:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return o.rendering=e,o.tail=e.sibling,o.renderingStartTime=X(),e.sibling=null,h=Cn.current,h=u?h&1|2:h&1,o.tailMode==="visible"||o.tailMode==="collapsed"||!a||Se?el(n,h):(a=h,Yt(Rn,n),Yt(Cn,a),Bn===null&&(Bn=n)),Se&&Sa(n,o.treeForkCount),e}return Qe(n),null;case 22:case 23:return ci(n),nh(),o=n.memoizedState!==null,e!==null?e.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(a&536870912)!==0&&(n.flags&128)===0&&(Qe(n),n.subtreeFlags&6&&(n.flags|=8192)):Qe(n),a=n.updateQueue,a!==null&&qc(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==a&&(n.flags|=2048),e!==null&&Lt(kr),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Ma(un),Qe(n),null;case 25:return null;case 30:return n.flags|=33554432,Qe(n),null}throw Error(r(156,n.tag))}function oE(e,n){switch(Vf(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Ma(un),b(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return j(n),null;case 31:if(n.memoizedState!==null){if(ci(n),n.alternate===null)throw Error(r(340));Pr()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(ci(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(r(340));Pr()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return ah(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return b(),null;case 10:return Ma(n.type),null;case 22:case 23:return ci(n),nh(),e!==null&&Lt(kr),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Ma(un),null;case 25:return null;default:return null}}function hv(e,n){switch(Vf(n),n.tag){case 3:Ma(un),b();break;case 26:case 27:case 5:j(n);break;case 4:b();break;case 31:n.memoizedState!==null&&ci(n);break;case 13:ci(n);break;case 19:ah(n);break;case 10:Ma(n.type);break;case 22:case 23:ci(n),nh(),e!==null&&Lt(kr);break;case 24:Ma(un)}}function ol(e,n){try{var a=n.updateQueue,o=a!==null?a.lastEffect:null;if(o!==null){var u=o.next;a=u;do{if((a.tag&e)===e){o=void 0;var h=a.create,S=a.inst;o=h(),S.destroy=o}a=a.next}while(a!==u)}}catch(w){Ge(n,n.return,w)}}function tr(e,n,a){try{var o=n.updateQueue,u=o!==null?o.lastEffect:null;if(u!==null){var h=u.next;o=h;do{if((o.tag&e)===e){var S=o.inst,w=S.destroy;if(w!==void 0){S.destroy=void 0,u=n;var F=a,$=w;try{$()}catch(ht){Ge(u,F,ht)}}}o=o.next}while(o!==h)}}catch(ht){Ge(n,n.return,ht)}}function dv(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{ng(n,a)}catch(o){Ge(e,e.return,o)}}}function pv(e,n,a){a.props=Wr(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(o){Ge(e,n,o)}}function Qi(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var o=e.stateNode;break;case 30:var u=e.stateNode,h=_a(e.memoizedProps,u);(u.ref===null||u.ref.name!==h)&&(u.ref=S_(h)),o=u.ref;break;case 7:if(e.stateNode===null){var S=new pi(e);g(e.child,!1,QE,S,void 0,void 0),e.stateNode=S}o=e.stateNode;break;default:o=e.stateNode}typeof a=="function"?e.refCleanup=a(o):a.current=o}}catch(w){Ge(e,n,w)}}function Dn(e,n){var a=e.ref,o=e.refCleanup;if(a!==null)if(typeof o=="function")try{o()}catch(u){Ge(e,n,u)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Ge(e,n,u)}else a.current=null}function Wc(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var a=0;a<n.length;a++)w_(e.stateNode,n[a])}function mv(e){for(var n=e.return;n!==null&&(zh(n)&&w_(e.stateNode,n.stateNode),!Oh(n));)n=n.return}function ll(e){for(var n=e.return;n!==null&&(zh(n)&&JE(e.stateNode,n.stateNode),!Oh(n));)n=n.return}function Oh(e){return e.tag===5||e.tag===3||e.tag===27}function zh(e){return e&&e.tag===7&&e.stateNode!==null}function Ph(e){var n=e.type,a=e.memoizedProps,o=e.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&o.focus();break t;case"img":a.src?o.src=a.src:a.srcSet&&(o.srcset=a.srcSet)}}catch(u){Ge(e,e.return,u)}}function Ih(e,n,a){try{var o=e.stateNode;LE(o,e.type,a,n),o[ne]=n}catch(u){Ge(e,e.return,u)}}function gv(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&or(e.type)||e.tag===4}function Bh(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||gv(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&or(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Fh(e,n,a,o){var u=e.tag;if(u===5||u===6)u=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=ji)),Wc(e,o),ze=!0;else if(u!==4&&(u===27&&(Wc(e,o),o=null,or(e.type)&&(a=e.stateNode,n=null)),e=e.child,e!==null))for(Fh(e,n,a,o),e=e.sibling;e!==null;)Fh(e,n,a,o),e=e.sibling}function Yc(e,n,a,o){var u=e.tag;if(u===5||u===6)u=e.stateNode,n?a.insertBefore(u,n):a.appendChild(u),Wc(e,o),ze=!0;else if(u!==4&&(u===27&&(Wc(e,o),o=null,or(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(Yc(e,n,a,o),e=e.sibling;e!==null;)Yc(e,n,a,o),e=e.sibling}function vv(e){var n=e.stateNode,a=e.memoizedProps;try{for(var o=e.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Nn(n,o,a),n[Gt]=e,n[ne]=a}catch(h){Ge(e,e.return,h)}}var jc=!1,ui=null;function _v(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(jc=!0)}var Ji=null;function yv(){var e=Ji;return Ji=null,e}var Jn=0;function Os(e,n,a,o,u){return Jn=0,xv(e.child,n,a,o,u)}function xv(e,n,a,o,u){for(var h=!1;e!==null;){if(e.tag===5){var S=e.stateNode;if(o!==null){var w=Ed(S);o.push(w),w.view&&(h=!0)}else h||Ed(S).view&&(h=!0);jc=!0,y_(S,Jn===0?n:n+"_"+Jn,a),Jn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&u||xv(e.child,n,a,o,u)&&(h=!0));e=e.sibling}return h}function $i(e,n){for(;e!==null;)e.tag===5?x_(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||$i(e.child,n)),e=e.sibling}function Zc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Zc(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=ya(n.default,n.share),n!=="none"&&(Os(e,a,n,null,!1)||$i(e.child,!1))}e=e.sibling}}function Hh(e,n){if(e.tag===30){var a=e.stateNode,o=e.memoizedProps,u=_a(o,a),h=ya(o.default,a.paired?o.share:o.enter);h!=="none"?Os(e,u,h,null,!1)?(Zc(e),a.paired||n||Vs(e,o.onEnter)):$i(e.child,!1):Zc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Hh(e,n),e=e.sibling;else Zc(e)}function kh(e){if(ui!==null&&ui.size!==0){var n=ui;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,o=a.name;if(o!=null&&o!=="auto"){var u=n.get(o);if(u!==void 0){var h=ya(a.default,a.share);if(h!=="none"&&(Os(e,o,h,null,!1)?(h=e.stateNode,u.paired=h,h.paired=u,Vs(e,a.onShare)):$i(e.child,!1)),n.delete(o),n.size===0)break}}}kh(e)}e=e.sibling}}}function Vh(e){if(e.tag===30){var n=e.memoizedProps,a=_a(n,e.stateNode),o=ui!==null?ui.get(a):void 0,u=ya(n.default,o!==void 0?n.share:n.exit);u!=="none"&&(Os(e,a,u,null,!1)?o!==void 0?(u=e.stateNode,o.paired=u,u.paired=o,ui.delete(a),Vs(e,n.onShare)):Vs(e,n.onExit):$i(e.child,!1)),ui!==null&&kh(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Vh(e),e=e.sibling;else ui!==null&&kh(e)}function Sv(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=_a(n,e.stateNode);n=ya(n.default,n.update),e.flags&=-5,n!=="none"&&Os(e,a,n,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Sv(e);e=e.sibling}}function Gh(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.stateNode;n.paired!==null&&(n.paired=null,$i(e.child,!1))}Gh(e)}e=e.sibling}}function Kc(e){if(e.tag===30)e.stateNode.paired=null,$i(e.child,!1),Gh(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Kc(e),e=e.sibling;else Gh(e)}function Ev(e){for(e=e.child;e!==null;)e.tag===30?$i(e.child,!1):(e.subtreeFlags&33554432)!==0&&Ev(e),e=e.sibling}function Xh(e,n,a,o,u,h,S){for(var w=!1;n!==null;){if(n.tag===5){var F=n.stateNode;if(h!==null&&Jn<h.length){var $=h[Jn],ht=Ed(F);($.view||ht.view)&&(w=!0);var xt;if(xt=(e.flags&4)===0)if(ht.clip)xt=!0;else{xt=$.rect;var K=ht.rect;xt=xt.y!==K.y||xt.x!==K.x||xt.height!==K.height||xt.width!==K.width}xt&&(e.flags|=4),ht.abs?ht=!$.abs:($=$.rect,ht=ht.rect,ht=$.height!==ht.height||$.width!==ht.width),ht&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&y_(F,Jn===0?a:a+"_"+Jn,u),w&&(e.flags&4)!==0||(Ji===null&&(Ji=[]),Ji.push(F,Jn===0?o:o+"_"+Jn,n.memoizedProps)),Jn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&S?e.flags|=n.flags&32:Xh(e,n.child,a,o,u,h,S)&&(w=!0));n=n.sibling}return w}function Mv(e,n){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,o=e.stateNode,u=_a(a,o),h=ya(a.default,a.update),S;S=e.memoizedState,e.memoizedState=null,o=e;var w=e.child;Jn=0,u=Xh(o,w,u,u,h,S,!1),(e.flags&4)!==0&&u&&Vs(e,a.onUpdate)}else(e.subtreeFlags&33554432)!==0&&Mv(e);e=e.sibling}}var Mn=!1,ke=!1,ta=!1,qh=!1,bv=typeof WeakSet=="function"?WeakSet:Set,bn=null,ea=!1,cl=!1,Qc=!1,Wh=!1;function lE(e,n,a){if(e=e.containerInfo,vd=Js,e=R0(e),Uf(e)){if("selectionStart"in e)var o={start:e.selectionStart,end:e.selectionEnd};else t:{o=(o=e.ownerDocument)&&o.defaultView||window;var u=o.getSelection&&o.getSelection();if(u&&u.rangeCount!==0){o=u.anchorNode;var h=u.anchorOffset,S=u.focusNode;u=u.focusOffset;try{o.nodeType,S.nodeType}catch{o=null;break t}var w=0,F=-1,$=-1,ht=0,xt=0,K=e,ft=null;e:for(;;){for(var Xt;K!==o||h!==0&&K.nodeType!==3||(F=w+h),K!==S||u!==0&&K.nodeType!==3||($=w+u),K.nodeType===3&&(w+=K.nodeValue.length),(Xt=K.firstChild)!==null;)ft=K,K=Xt;for(;;){if(K===e)break e;if(ft===o&&++ht===h&&(F=w),ft===S&&++xt===u&&($=w),(Xt=K.nextSibling)!==null)break;K=ft,ft=K.parentNode}K=Xt}o=F===-1||$===-1?null:{start:F,end:$}}else o=null}o=o||{start:0,end:0}}else o=null;for(_d={focusedElem:e,selectionRange:o},Js=!1,a=(a&335544064)===a,bn=n,n=a?9270:1024;bn!==null;){if(e=bn,a&&(o=e.deletions,o!==null))for(h=0;h<o.length;h++)a&&Vh(o[h]);if(e.alternate===null&&(e.flags&2)!==0)a&&_v(e),Jc(a);else{if(e.tag===22){if(o=e.alternate,e.memoizedState!==null){o!==null&&o.memoizedState===null&&a&&Vh(o),Jc(a);continue}else if(o!==null&&o.memoizedState!==null){a&&_v(e),Jc(a);continue}}o=e.child,(e.subtreeFlags&n)!==0&&o!==null?(o.return=e,bn=o):(a&&Sv(e),Jc(a))}}ui=null}function Jc(e){for(;bn!==null;){var n=bn,a=e,o=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&o!==null){a=void 0,u=o.memoizedProps,o=o.memoizedState;var h=n.stateNode;try{var S=Wr(n.type,u);a=h.getSnapshotBeforeUpdate(S,o),h.__reactInternalSnapshotBeforeUpdate=a}catch(w){Ge(n,n.return,w)}}break;case 3:if((u&1024)!==0){if(o=n.stateNode.containerInfo,a=o.nodeType,a===9)Td(o);else if(a===1)switch(o.nodeName){case"HEAD":case"HTML":case"BODY":Td(o);break;default:o.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&o!==null&&(a=_a(o.memoizedProps,o.stateNode),u=n.memoizedProps,u=ya(u.default,u.update),u!=="none"&&Os(o,a,u,o.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(r(163))}if(o=n.sibling,o!==null){o.return=n.return,bn=o;break}bn=n.return}}function Tv(e,n,a){var o=a.flags;switch(a.tag){case 0:case 11:case 15:na(e,a),o&4&&ol(5,a);break;case 1:if(na(e,a),o&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(S){Ge(a,a.return,S)}else{var u=Wr(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(u,n,e.__reactInternalSnapshotBeforeUpdate)}catch(S){Ge(a,a.return,S)}}o&64&&dv(a),o&512&&Qi(a,a.return);break;case 3:if(na(e,a),o&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{ng(e,n)}catch(S){Ge(a,a.return,S)}}break;case 27:n===null&&o&4&&vv(a);case 26:case 5:na(e,a),n===null&&o&4&&Ph(a),o&512&&Qi(a,a.return);break;case 12:na(e,a);break;case 31:na(e,a),o&4&&Cv(e,a);break;case 13:na(e,a),o&4&&Dv(e,a),o&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=xE.bind(null,a),eM(e,a))));break;case 22:if(o=a.memoizedState!==null||Mn,!o){var h=n!==null&&n.memoizedState!==null||ke;n=Mn,u=ke,Mn=o,(ke=h)&&!u?(o=2,(a.subtreeFlags&8772)!==0&&(o|=1),Pi(e,a,o)):na(e,a),Mn=n,ke=u}break;case 30:na(e,a),o&512&&Qi(a,a.return);break;case 7:o&512&&Qi(a,a.return);default:na(e,a)}}function Yh(e,n){for(e=e.child;e!==null;)Av(e,n),e=e.sibling}function Av(e,n){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(n){var o=a.style;typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"}else{var u=e.stateNode,h=e.memoizedProps.style,S=h!=null&&h.hasOwnProperty("display")?h.display:null;u.style.display=S==null||typeof S=="boolean"?"":(""+S).trim()}}catch(F){Ge(e,e.return,F)}jh(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,ze=!0}catch(F){Ge(e,e.return,F)}break;case 18:try{var w=e.stateNode;n?__(w,!0):__(e.stateNode,!1)}catch(F){Ge(e,e.return,F)}break;case 22:case 23:e.memoizedState===null&&Yh(e,n);break;default:Yh(e,n)}}function jh(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var a=e,o=n;switch(a.tag){case 4:Av(a,o);break t;case 22:a.memoizedState===null&&jh(a,o);break t;default:jh(a,o)}}e=e.sibling}}function wv(e){var n=e.alternate;n!==null&&(e.alternate=null,wv(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&le(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var tn=null,$n=!1;function Oi(e,n,a){for(a=a.child;a!==null;)Rv(e,n,a),a=a.sibling}function Rv(e,n,a){if(en&&typeof en.onCommitFiberUnmount=="function")try{en.onCommitFiberUnmount(Re,a)}catch{}switch(a.tag){case 26:ke||Dn(a,n),Oi(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!ke&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:ke||Dn(a,n),ll(a);var o=tn,u=$n;or(a.type)&&(tn=a.stateNode,$n=!1),Oi(e,n,a),U_(a.stateNode,a.type,a.memoizedProps),tn=o,$n=u;break;case 5:ke||Dn(a,n),ll(a);case 6:if(a.tag===6&&ll(a),o=tn,u=$n,tn=null,Oi(e,n,a),tn=o,$n=u,tn!==null)if($n)try{(tn.nodeType===9?tn.body:tn.nodeName==="HTML"?tn.ownerDocument.body:tn).removeChild(a.stateNode),ze=!0}catch(h){Ge(a,n,h)}else try{tn.removeChild(a.stateNode),ze=!0}catch(h){Ge(a,n,h)}break;case 18:tn!==null&&($n?(e=tn,v_(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),$s(e)):v_(tn,a.stateNode));break;case 4:o=tn,u=$n,tn=a.stateNode.containerInfo,$n=!0,Oi(e,n,a),tn=o,$n=u;break;case 0:case 11:case 14:case 15:tr(2,a,n),ke||tr(4,a,n),Oi(e,n,a);break;case 1:ke||(Dn(a,n),o=a.stateNode,typeof o.componentWillUnmount=="function"&&pv(a,n,o)),Oi(e,n,a);break;case 21:Oi(e,n,a);break;case 22:ke=(o=ke)||a.memoizedState!==null,Oi(e,n,a),ke=o;break;case 30:Dn(a,n),Oi(e,n,a);break;case 7:ke||Dn(a,n),Oi(e,n,a);break;default:Oi(e,n,a)}}function Cv(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{$s(e)}catch(a){Ge(n,n.return,a)}}}function Dv(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{$s(e)}catch(a){Ge(n,n.return,a)}}function cE(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new bv),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new bv),n;default:throw Error(r(435,e.tag))}}function $c(e,n){var a=cE(e);n.forEach(function(o){if(!a.has(o)){a.add(o);var u=SE.bind(null,e,o);o.then(u,u)}})}function Wn(e,n,a){var o=n.deletions;if(o!==null)for(var u=0;u<o.length;u++){var h=o[u],S=e,w=n,F=w;t:for(;F!==null;){switch(F.tag){case 27:if(or(F.type)){tn=F.stateNode,$n=!1;break t}break;case 5:tn=F.stateNode,$n=!1;break t;case 3:case 4:tn=F.stateNode.containerInfo,$n=!0;break t}F=F.return}if(tn===null)throw Error(r(160));Rv(S,w,h),tn=null,$n=!1,S=h.alternate,S!==null&&(S.return=null),h.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Nv(n,e,a),n=n.sibling}var zi=null;function Nv(e,n,a){var o=e.alternate,u=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(u&4&&(o=e.updateQueue,o=o!==null?o.events:null,o!==null))for(var h=0;h<o.length;h++){var S=o[h];S.ref.impl=S.nextImpl}Wn(n,e,a),Yn(e),u&4&&(tr(3,e,e.return),ol(3,e),tr(5,e,e.return));break;case 1:Wn(n,e,a),Yn(e),u&512&&(ke||o===null||Dn(o,o.return)),u&64&&Mn&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(h=zi,Wn(n,e,a),Yn(e),u&512&&(ke||o===null||Dn(o,o.return)),u&4)if(u=o!==null?o.memoizedState:null,a=e.memoizedState,o===null)if(a===null)if(e.stateNode===null)if(Mn)e.stateNode=p_(e.type,e.memoizedProps,n.containerInfo,e);else{t:{n=e.type,a=e.memoizedProps,u=h.ownerDocument||h;e:switch(n){case"title":o=u.getElementsByTagName("title")[0],(!o||o[Ie]||o[Gt]||o.namespaceURI==="http://www.w3.org/2000/svg"||o.hasAttribute("itemprop"))&&(o=u.createElement(n),u.head.insertBefore(o,u.querySelector("head > title"))),Nn(o,n,a),o[Gt]=e,Oe(o),n=o;break t;case"link":if(h=B_("link","href",u).get(n+(a.href||""))){for(S=0;S<h.length;S++)if(o=h[S],o.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&o.getAttribute("rel")===(a.rel==null?null:a.rel)&&o.getAttribute("title")===(a.title==null?null:a.title)&&o.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){h.splice(S,1);break e}}o=u.createElement(n),Nn(o,n,a),u.head.appendChild(o);break;case"meta":if(h=B_("meta","content",u).get(n+(a.content||""))){for(S=0;S<h.length;S++)if(o=h[S],o.getAttribute("content")===(a.content==null?null:""+a.content)&&o.getAttribute("name")===(a.name==null?null:a.name)&&o.getAttribute("property")===(a.property==null?null:a.property)&&o.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&o.getAttribute("charset")===(a.charSet==null?null:a.charSet)){h.splice(S,1);break e}}o=u.createElement(n),Nn(o,n,a),u.head.appendChild(o);break;default:throw Error(r(468,n))}o[Gt]=e,Oe(o),n=o}e.stateNode=n}else Mn||Ud(h,e.type,e.stateNode);else e.stateNode=I_(h,a,e.memoizedProps);else u!==a?(u===null?(n=o.stateNode,n===null||ke||n.parentNode.removeChild(n)):u.count--,a===null?Mn||Ud(h,e.type,e.stateNode):I_(h,a,e.memoizedProps)):a===null&&e.stateNode!==null&&Ih(e,e.memoizedProps,o.memoizedProps);break;case 27:Wn(n,e,a),Yn(e),u&512&&(ke||o===null||Dn(o,o.return)),o!==null&&u&4&&Ih(e,e.memoizedProps,o.memoizedProps);break;case 5:if(h=ta,ta=!1,Wn(n,e,a),ta=h,Yn(e),u&512&&(ke||o===null||Dn(o,o.return)),e.flags&32){n=e.stateNode;try{gs(n,""),ze=!0}catch(ht){Ge(e,e.return,ht)}}u&4&&e.stateNode!=null&&(n=e.memoizedProps,Ih(e,n,o!==null?o.memoizedProps:n)),u&1024&&(qh=!0);break;case 6:if(Wn(n,e,a),Yn(e),u&4){if(e.stateNode===null)throw Error(r(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n,ze=!0}catch(ht){Ge(e,e.return,ht)}}break;case 3:if(ze=!1,pu=null,h=zi,zi=_l(n.containerInfo),Wn(n,e,a),zi=h,Yn(e),u&4&&o!==null&&o.memoizedState.isDehydrated)try{$s(n.containerInfo)}catch(ht){Ge(e,e.return,ht)}qh&&(qh=!1,Uv(e)),ze=!1;break;case 4:u=ta,ta=Mn,o=Jm(),h=zi,zi=_l(e.stateNode.containerInfo),Wn(n,e,a),Yn(e),zi=h,ze&&cl&&(Qc=!0),ze=o,ta=u;break;case 12:Wn(n,e,a),Yn(e);break;case 31:Wn(n,e,a),Yn(e),u&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,$c(e,n)));break;case 13:Wn(n,e,a),Yn(e),e.child.flags&8192&&e.memoizedState!==null!=(o!==null&&o.memoizedState!==null)&&(nu=X()),u&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,$c(e,n)));break;case 22:h=e.memoizedState!==null,S=o!==null&&o.memoizedState!==null;var w=Mn,F=ke,$=ta;Mn=w||h,ta=$||h,ke=F||S,Wn(n,e,a),ke=F,ta=$,Mn=w,Yn(e),u&8192&&(n=e.stateNode,n._visibility=h?n._visibility&-2:n._visibility|1,!h||o===null||S||Mn||ke||(n=S||ke,a=Mn,o=ke,Mn=h||Mn,ke=n,er(e,2),Mn=a,ke=o),!h&&ta||Yh(e,h)),u&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,$c(e,a))));break;case 19:Wn(n,e,a),Yn(e),u&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,$c(e,n)));break;case 30:u&512&&(ke||o===null||Dn(o,o.return)),u=Jm(),h=cl,S=(a&335544064)===a,w=e.memoizedProps,cl=S&&ya(w.default,w.update)!=="none",Wn(n,e,a),Yn(e),S&&o!==null&&ze&&(e.flags|=4),cl=h,ze=u;break;case 21:break;case 7:u&512&&(ke||o===null||Dn(o,o.return)),o&&o.stateNode!==null&&(o.stateNode._fragmentFiber=e);default:Wn(n,e,a),Yn(e)}}function Yn(e){var n=e.flags;if(n&2){try{for(var a,o=e.return;o!==null;){if(gv(o)){a=o;break}o=o.return}o=null;for(var u=e.return;u!==null;){if(zh(u)){var h=u.stateNode;o===null?o=[h]:o.push(h)}if(Oh(u))break;u=u.return}var S=o;if(a==null)throw Error(r(160));switch(a.tag){case 27:var w=a.stateNode,F=Bh(e);Yc(e,F,w,S);break;case 5:var $=a.stateNode;a.flags&32&&(gs($,""),a.flags&=-33);var ht=Bh(e);Yc(e,ht,$,S);break;case 3:case 4:var xt=a.stateNode.containerInfo,K=Bh(e);Fh(e,K,xt,S);break;default:throw Error(r(161))}}catch(ft){Ge(e,e.return,ft)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Uv(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;Uv(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Js=!0,n.reset(),Js=!1),e=e.sibling}}function zs(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Lv(n,e),n=n.sibling;else Mv(n)}function Lv(e,n){var a=e.alternate;if(a===null)Hh(e,!1);else switch(e.tag){case 3:if(Wh=ea=!1,yv(),zs(n,e),!ea&&!Qc){if(e=Ji,e!==null)for(var o=0;o<e.length;o+=3){a=e[o];var u=e[o+1];x_(a,e[o+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Wh=!0}Ji=null;break;case 5:zs(n,e);break;case 4:o=ea,ea=!1,zs(n,e),ea&&(Qc=!0),ea=o;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?Hh(e,!1):zs(n,e));break;case 30:o=ea,u=yv(),ea=!1,zs(n,e),ea&&(e.flags|=4);var h=e.memoizedProps,S=e.stateNode;n=_a(h,S),S=_a(a.memoizedProps,S);var w=ya(h.default,h.update);w==="none"?n=!1:(h=a.memoizedState,a.memoizedState=null,a=e.child,Jn=0,n=Xh(e,a,n,S,w,h,!0),Jn!==(h===null?0:h.length)&&(e.flags|=32)),(e.flags&4)!==0&&n?(Vs(e,e.memoizedProps.onUpdate),Ji=u):u!==null&&(u.push.apply(u,Ji),Ji=u),ea=(e.flags&32)!==0?!0:o;break;default:zs(n,e)}}function na(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Tv(e,n.alternate,n),n=n.sibling}function er(e,n){for(e=e.child;e!==null;){var a=e,o=n;switch(a.tag){case 0:case 11:case 14:case 15:tr(4,a,a.return),er(a,o);break;case 1:Dn(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&pv(a,a.return,u),er(a,o);break;case 27:(o&2)!==0&&U_(a.stateNode,a.type,a.memoizedProps);case 5:Dn(a,a.return),a.tag!==5&&a.tag!==27||ll(a),er(a,o);break;case 6:ll(a);break;case 26:Dn(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||ke||u.parentNode.removeChild(u),er(a,o);break;case 22:a.memoizedState===null&&er(a,o);break;case 30:Dn(a,a.return),er(a,o);break;case 7:Dn(a,a.return);default:er(a,o)}e=e.sibling}}function Pi(e,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var o=n.alternate,u=e,h=n,S=h.flags,w=(a&1)!==0;switch(h.tag){case 0:case 11:case 15:Pi(u,h,a),ol(4,h);break;case 1:if(Pi(u,h,a),o=h,u=o.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(ht){Ge(o,o.return,ht)}if(o=h,u=o.updateQueue,u!==null){var F=o.stateNode;try{var $=u.shared.hiddenCallbacks;if($!==null)for(u.shared.hiddenCallbacks=null,u=0;u<$.length;u++)eg($[u],F)}catch(ht){Ge(o,o.return,ht)}}w&&S&64&&dv(h),Qi(h,h.return);break;case 27:(a&2)!==0&&vv(h);case 5:h.tag!==5&&h.tag!==27||mv(h),Pi(u,h,a),w&&o===null&&S&4&&Ph(h),Qi(h,h.return);break;case 6:mv(h);break;case 26:F=h.stateNode,h.memoizedState!==null||F===null||Mn||Ud(_l(F.ownerDocument),h.type,F),Pi(u,h,a),w&&o===null&&S&4&&Ph(h),Qi(h,h.return);break;case 12:Pi(u,h,a);break;case 31:Pi(u,h,a),w&&S&4&&Cv(u,h);break;case 13:Pi(u,h,a),w&&S&4&&Dv(u,h);break;case 22:h.memoizedState===null&&Pi(u,h,a),Qi(h,h.return);break;case 30:Pi(u,h,a),Qi(h,h.return);break;case 7:Qi(h,h.return);default:Pi(u,h,a)}n=n.sibling}}function Zh(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&jo(a))}function Kh(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&jo(e))}function Ri(e,n,a,o){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)Ov(e,n,a,o),n=n.sibling;else u&&Ev(n)}function Ov(e,n,a,o){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Kc(n);var h=n.flags;switch(n.tag){case 0:case 11:case 15:Ri(e,n,a,o),h&2048&&ol(9,n);break;case 1:Ri(e,n,a,o);break;case 3:Ri(e,n,a,o),u&&Wh&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),h&2048&&(h=null,n.alternate!==null&&(h=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==h&&(n.refCount++,h!=null&&jo(h)));break;case 12:if(h&2048){Ri(e,n,a,o),h=n.stateNode;try{var S=n.memoizedProps,w=S.id,F=S.onPostCommit;typeof F=="function"&&F(w,n.alternate===null?"mount":"update",h.passiveEffectDuration,-0)}catch($){Ge(n,n.return,$)}}else Ri(e,n,a,o);break;case 31:Ri(e,n,a,o);break;case 13:Ri(e,n,a,o);break;case 23:break;case 22:S=n.stateNode,w=n.alternate,n.memoizedState!==null?(u&&w!==null&&w.memoizedState===null&&Kc(w),S._visibility&2?Ri(e,n,a,o):ul(e,n)):(u&&w!==null&&w.memoizedState!==null&&Kc(n),S._visibility&2?Ri(e,n,a,o):(S._visibility|=2,Ps(e,n,a,o,(n.subtreeFlags&10256)!==0||!1))),h&2048&&Zh(w,n);break;case 24:Ri(e,n,a,o),h&2048&&Kh(n.alternate,n);break;case 30:u&&(h=n.alternate,h!==null&&($i(h.child,!0),$i(n.child,!0))),Ri(e,n,a,o);break;default:Ri(e,n,a,o)}}function Ps(e,n,a,o,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var h=e,S=n,w=a,F=o,$=S.flags;switch(S.tag){case 0:case 11:case 15:Ps(h,S,w,F,u),ol(8,S);break;case 23:break;case 22:var ht=S.stateNode;S.memoizedState!==null?ht._visibility&2?Ps(h,S,w,F,u):ul(h,S):(ht._visibility|=2,Ps(h,S,w,F,u)),u&&$&2048&&Zh(S.alternate,S);break;case 24:Ps(h,S,w,F,u),u&&$&2048&&Kh(S.alternate,S);break;default:Ps(h,S,w,F,u)}n=n.sibling}}function ul(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,o=n,u=o.flags;switch(o.tag){case 22:ul(a,o),u&2048&&Zh(o.alternate,o);break;case 24:ul(a,o),u&2048&&Kh(o.alternate,o);break;default:ul(a,o)}n=n.sibling}}var Yr=8192;function jr(e,n,a){if(e.subtreeFlags&Yr)for(e=e.child;e!==null;)zv(e,n,a),e=e.sibling}function zv(e,n,a){switch(e.tag){case 26:jr(e,n,a),e.flags&Yr&&(e.memoizedState!==null?mM(a,zi,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&V_(a,e)));break;case 5:jr(e,n,a),e.flags&Yr&&(e=e.stateNode,(n&335544128)===n&&V_(a,e));break;case 3:case 4:var o=zi;zi=_l(e.stateNode.containerInfo),jr(e,n,a),zi=o;break;case 22:e.memoizedState===null&&(o=e.alternate,o!==null&&o.memoizedState!==null?(o=Yr,Yr=16777216,jr(e,n,a),Yr=o):jr(e,n,a));break;case 30:if((e.flags&Yr)!==0&&(o=e.memoizedProps.name,o!=null&&o!=="auto")){var u=e.stateNode;u.paired=null,ui===null&&(ui=new Map),ui.set(o,u)}jr(e,n,a);break;default:jr(e,n,a)}}function Pv(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function fl(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];bn=o,Bv(o,e)}Pv(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Iv(e),e=e.sibling}function Iv(e){switch(e.tag){case 0:case 11:case 15:fl(e),e.flags&2048&&tr(9,e,e.return);break;case 3:fl(e);break;case 12:fl(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,tu(e)):fl(e);break;default:fl(e)}}function tu(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];bn=o,Bv(o,e)}Pv(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:tr(8,n,n.return),tu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,tu(n));break;default:tu(n)}e=e.sibling}}function Bv(e,n){for(;bn!==null;){var a=bn;switch(a.tag){case 0:case 11:case 15:tr(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var o=a.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:jo(a.memoizedState.cache)}if(o=a.child,o!==null)o.return=a,bn=o;else t:for(a=e;bn!==null;){o=bn;var u=o.sibling,h=o.return;if(wv(o),o===a){bn=null;break t}if(u!==null){u.return=h,bn=u;break t}bn=h}}}var uE={getCacheForType:function(e){var n=wn(un),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return wn(un).controller.signal}},fE=typeof WeakMap=="function"?WeakMap:Map,Fe=0,je=null,Ae=null,Ce=0,Ve=0,fi=null,nr=!1,Is=!1,Qh=!1,Ra=0,sn=0,ir=0,Zr=0,eu=0,hi=0,Bs=0,hl=null,ti=null,Jh=!1,nu=0,Fv=0,iu=1/0,au=null,ar=null,nn=0,Ii=null,Kr=null,ia=0,$h=0,td=null,Hv=null,Fs=null,Hs=null,ks=null,dl=0,ru=null;function di(){return(Fe&2)!==0&&Ce!==0?Ce&-Ce:St.T!==null?ud():Ht()}function kv(){if(hi===0)if((Ce&536870912)===0||Se){var e=ma;ma<<=1,(ma&3932160)===0&&(ma=262144),hi=e}else hi=536870912;return e=Rn.current,e!==null&&(e.flags|=32),hi}function Vs(e,n){if(n!=null){var a=e.stateNode,o=a.ref;o===null&&(o=a.ref=S_(_a(e.memoizedProps,a))),Hs===null&&(Hs=[]),Hs.push(n.bind(null,o))}}function ei(e,n,a){(e===je&&(Ve===2||Ve===9)||e.cancelPendingCommit!==null)&&(Gs(e,0),rr(e,Ce,hi,!1)),Nr(e,a),((Fe&2)===0||e!==je)&&(e===je&&((Fe&2)===0&&(Zr|=a),sn===4&&rr(e,Ce,hi,!1)),aa(e))}function Vv(e,n,a){if((Fe&6)!==0)throw Error(r(327));var o=!a&&(n&127)===0&&(n&e.expiredLanes)===0||Fa(e,n),u=o?pE(e,n):nd(e,n,!0),h=o;do{if(u===0){Is&&!o&&rr(e,n,0,!1);break}else{if(a=e.current.alternate,h&&!hE(a)){u=nd(e,n,!1),h=!1;continue}if(u===2){if(h=n,e.errorRecoveryDisabledLanes&h)var S=0;else S=e.pendingLanes&-536870913,S=S!==0?S:S&536870912?536870912:0;if(S!==0){n=S;t:{var w=e;u=hl;var F=w.current.memoizedState.isDehydrated;if(F&&(Gs(w,S).flags|=256),S=nd(w,S,!1),S!==2&&S!==6){if(Qh&&!F){w.errorRecoveryDisabledLanes|=h,Zr|=h,u=4;break t}h=ti,ti=u,h!==null&&(ti===null?ti=h:ti.push.apply(ti,h))}u=S}if(h=!1,u!==2)continue}}if(u===1){Gs(e,0),rr(e,n,0,!0);break}t:{switch(o=e,h=u,h){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:rr(o,n,hi,!nr);break t;case 2:ti=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(u=nu+300-X(),10<u)){if(rr(o,n,hi,!nr),Dr(o,0,!0)!==0)break t;ia=n,o.timeoutHandle=Sd(Gv.bind(null,o,a,ti,au,Jh,n,hi,Zr,Bs,nr,h,"Throttled",-0,0),u);break t}Gv(o,a,ti,au,Jh,n,hi,Zr,Bs,nr,h,null,-0,0)}}break}while(!0);aa(e)}function Gv(e,n,a,o,u,h,S,w,F,$,ht,xt,K,ft){e.timeoutHandle=-1;var Xt=n.subtreeFlags,ie=(h&335544064)===h;if(xt=null,(ie||Xt&8192||(Xt&16785408)===16785408)&&(xt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ji},ui=null,zv(n,h,xt),ie&&(Xt=xt,ie=e.containerInfo,ie=(ie.nodeType===9?ie:ie.ownerDocument).__reactViewTransition,ie!=null&&(Xt.count++,Xt.waitingForViewTransition=!0,Xt=Sl.bind(Xt),ie.finished.then(Xt,Xt))),Xt=(h&62914560)===h?nu-X():(h&4194048)===h?Fv-X():0,Xt=gM(xt,Xt),Xt!==null)){ia=h,e.cancelPendingCommit=Xt(Qv.bind(null,e,n,h,a,o,u,S,w,F,$,ht,xt,null,K,ft)),rr(e,h,S,!$);return}Qv(e,n,h,a,o,u,S,w,F,$,ht,xt)}function hE(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var o=0;o<a.length;o++){var u=a[o],h=u.getSnapshot;u=u.value;try{if(!li(h(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function rr(e,n,a,o){n=nc(e,n),n&=~eu,n&=~Zr,e.suspendedLanes|=n,e.pingedLanes&=~n,o&&(e.warmLanes|=n),o=e.expirationTimes;for(var u=n;0<u;){var h=31-Pn(u),S=1<<h;o[h]=-1,u&=~S}a!==0&&L(e,a,n)}function su(){return(Fe&6)===0?(pl(0),!1):!0}function ed(){if(Ae!==null){if(Ve===0)var e=Ae.return;else e=Ae,Ea=Ir=null,ch(e),Cs=null,Qo=0,e=Ae;for(;e!==null;)hv(e.alternate,e),e=e.return;Ae=null}}function Gs(e,n){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,PE(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),ia=0,ed(),je=e,Ae=a=xa(e.current,null),Ce=n,Ve=0,fi=null,nr=!1,Is=Fa(e,n),Qh=!1,Bs=hi=eu=Zr=ir=sn=0,ti=hl=null,Jh=!1,Ra=nc(e,n),pc(),a}function Xv(e,n){me=null,St.H=Fc,n===Rs||n===Tc?(n=Q0(),Ve=3):n===Kf?(n=Q0(),Ve=4):Ve=n===bh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,fi=n,Ae===null&&(sn=1,Hc(e,bi(n,e.current)))}function qv(){var e=Rn.current;return e===null?!0:(Ce&4194048)===Ce?Bn===null:(Ce&62914560)===Ce||(Ce&536870912)!==0?e===Bn:!1}function Wv(){var e=St.H;return St.H=Fc,e===null?Fc:e}function Yv(){var e=St.A;return St.A=uE,e}function ou(){sn=4,nr||(Ce&4194048)!==Ce&&Rn.current!==null||(Is=!0),(ir&134217727)===0&&(Zr&134217727)===0||je===null||rr(je,Ce,hi,!1)}function nd(e,n,a){var o=Fe;Fe|=2;var u=Wv(),h=Yv();(je!==e||Ce!==n)&&(au=null,Gs(e,n)),n=!1;var S=sn;t:do try{if(Ve!==0&&Ae!==null){var w=Ae,F=fi;switch(Ve){case 8:ed(),S=6;break t;case 3:case 2:case 9:case 6:Rn.current===null&&(n=!0);var $=Ve;if(Ve=0,fi=null,Xs(e,w,F,$),a&&Is){S=0;break t}break;default:$=Ve,Ve=0,fi=null,Xs(e,w,F,$)}}dE(),S=sn;break}catch(ht){Xv(e,ht)}while(!0);return n&&e.shellSuspendCounter++,Ea=Ir=null,Fe=o,St.H=u,St.A=h,Ae===null&&(je=null,Ce=0,pc()),S}function dE(){for(;Ae!==null;)jv(Ae)}function pE(e,n){var a=Fe;Fe|=2;var o=Wv(),u=Yv();je!==e||Ce!==n?(au=null,iu=X()+500,Gs(e,n)):Is=Fa(e,n);t:do try{if(Ve!==0&&Ae!==null){n=Ae;var h=fi;e:switch(Ve){case 1:Ve=0,fi=null,Xs(e,n,h,1);break;case 2:case 9:if(Z0(h)){Ve=0,fi=null,Zv(n);break}n=function(){Ve!==2&&Ve!==9||je!==e||(Ve=7),aa(e)},h.then(n,n);break t;case 3:Ve=7;break t;case 4:Ve=5;break t;case 7:Z0(h)?(Ve=0,fi=null,Zv(n)):(Ve=0,fi=null,Xs(e,n,h,7));break;case 5:var S=null;switch(Ae.tag){case 26:S=Ae.memoizedState;case 5:case 27:var w=Ae;if(S?H_(S):w.stateNode.complete){Ve=0,fi=null;var F=w.sibling;if(F!==null)Ae=F;else{var $=w.return;$!==null?(Ae=$,lu($)):Ae=null}break e}}Ve=0,fi=null,Xs(e,n,h,5);break;case 6:Ve=0,fi=null,Xs(e,n,h,6);break;case 8:ed(),sn=6;break t;default:throw Error(r(462))}}mE();break}catch(ht){Xv(e,ht)}while(!0);return Ea=Ir=null,St.H=o,St.A=u,Fe=a,Ae!==null?0:(je=null,Ce=0,pc(),sn)}function mE(){for(;Ae!==null&&!Pt();)jv(Ae)}function jv(e){var n=uv(e.alternate,e,Ra);e.memoizedProps=e.pendingProps,n===null?lu(e):Ae=n}function Zv(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=iv(a,n,n.pendingProps,n.type,void 0,Ce);break;case 11:n=iv(a,n,n.pendingProps,n.type.render,n.ref,Ce);break;case 5:ch(n);var o=n;o===En&&(Se?(xc(o),o.tag===5&&o.stateNode!=null&&(Ke=o.stateNode)):(xc(o),Se=!0));default:hv(a,n),n=Ae=B0(n,Ra),n=uv(a,n,Ra)}e.memoizedProps=e.pendingProps,n===null?lu(e):Ae=n}function Xs(e,n,a,o){Ea=Ir=null,ch(n),Cs=null,Qo=0;var u=n.return;try{if(nE(e,u,n,a,Ce)){sn=1,Hc(e,bi(a,e.current)),Ae=null;return}}catch(h){if(u!==null)throw Ae=u,h;sn=1,Hc(e,bi(a,e.current)),Ae=null;return}n.flags&32768?(Se||o===1?e=!0:Is||(Ce&536870912)!==0?e=!1:(nr=e=!0,(o===2||o===9||o===3||o===6)&&(o=Rn.current,o!==null&&o.tag===13&&(o.flags|=16384))),Kv(n,e)):lu(n)}function lu(e){var n=e;do{if((n.flags&32768)!==0){Kv(n,nr);return}e=n.return;var a=sE(n.alternate,n,Ra);if(a!==null){Ae=a;return}if(n=n.sibling,n!==null){Ae=n;return}Ae=n=e}while(n!==null);sn===0&&(sn=5)}function Kv(e,n){do{var a=oE(e.alternate,e);if(a!==null){a.flags&=32767,Ae=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){Ae=e;return}Ae=e=a}while(e!==null);sn=6,Ae=null}function Qv(e,n,a,o,u,h,S,w,F,$,ht,xt){e.cancelPendingCommit=null;do cu();while(nn!==0);if((Fe&6)!==0)throw Error(r(327));if(n!==null){if(n===e.current)throw Error(r(177));e===je&&(Ae=je=null,Ce=0),Kr=n,Ii=e,ia=a,td=u,Hv=o,gE(e,n,a,S,w,F,xt)}}function gE(e,n,a,o,u,h,S){var w=n.lanes|n.childLanes;if($h=w,w|=If,pf(e,a,w,o,u,h),Hs=null,(a&335544064)===a?(ks=XS(e),o=10262):(ks=null,o=10256),(n.subtreeFlags&o)!==0||(n.flags&o)!==0?(e.callbackNode=null,e.callbackPriority=0,EE(Ut,function(){return sd(),null})):(e.callbackNode=null,e.callbackPriority=0),jc=!1,o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=St.T,St.T=null,u=Qt.p,Qt.p=2,h=Fe,Fe|=4;try{lE(e,n,a)}finally{Fe=h,Qt.p=u,St.T=o}}nn=1,jc?Fs=VE(S,e.containerInfo,ks,id,ad,_E,rd,sd,vE):(id(),ad(),rd())}function vE(e){if(nn!==0){var n=Ii.onRecoverableError;n(e,{componentStack:null})}}function _E(){nn===3&&(nn=0,Lv(Kr,Ii),nn=4)}function id(){if(nn===1){nn=0;var e=Ii,n=Kr,a=ia,o=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||o){o=St.T,St.T=null;var u=Qt.p;Qt.p=2;var h=Fe;Fe|=4;try{cl=Qc=!1,Nv(n,e,a),a=_d;var S=R0(e.containerInfo),w=a.focusedElem,F=a.selectionRange;if(S!==w&&w&&w.ownerDocument&&w0(w.ownerDocument.documentElement,w)){if(F!==null&&Uf(w)){var $=F.start,ht=F.end;if(ht===void 0&&(ht=$),"selectionStart"in w)w.selectionStart=$,w.selectionEnd=Math.min(ht,w.value.length);else{var xt=w.ownerDocument||document,K=xt&&xt.defaultView||window;if(K.getSelection){var ft=K.getSelection(),Xt=w.textContent.length,ie=Math.min(F.start,Xt),ge=F.end===void 0?ie:Math.min(F.end,Xt);!ft.extend&&ie>ge&&(S=ge,ge=ie,ie=S);var J=A0(w,ie),W=A0(w,ge);if(J&&W&&(ft.rangeCount!==1||ft.anchorNode!==J.node||ft.anchorOffset!==J.offset||ft.focusNode!==W.node||ft.focusOffset!==W.offset)){var st=xt.createRange();st.setStart(J.node,J.offset),ft.removeAllRanges(),ie>ge?(ft.addRange(st),ft.extend(W.node,W.offset)):(st.setEnd(W.node,W.offset),ft.addRange(st))}}}}for(xt=[],ft=w;ft=ft.parentNode;)ft.nodeType===1&&xt.push({element:ft,left:ft.scrollLeft,top:ft.scrollTop});for(typeof w.focus=="function"&&w.focus(),w=0;w<xt.length;w++){var yt=xt[w];yt.element.scrollLeft=yt.left,yt.element.scrollTop=yt.top}}Js=!!vd,_d=vd=null}finally{Fe=h,Qt.p=u,St.T=o}}e.current=n,nn=2}}function ad(){if(nn===2){nn=0;var e=Ii,n=Kr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=St.T,St.T=null;var o=Qt.p;Qt.p=2;var u=Fe;Fe|=4;try{Tv(e,n.alternate,n)}finally{Fe=u,Qt.p=o,St.T=a}}nn=3}}function rd(){if(nn===4||nn===3){nn=0;var e=Fs;Fs=null,ae();var n=Ii,a=Kr,o=ia,u=Hv,h=(o&335544064)===o?10262:10256;if((a.subtreeFlags&h)!==0||(a.flags&h)!==0?nn=5:(nn=0,Kr=Ii=null,Jv(n,n.pendingLanes)),h=n.pendingLanes,h===0&&(ar=null),at(o),a=a.stateNode,en&&typeof en.onCommitFiberRoot=="function")try{en.onCommitFiberRoot(Re,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=St.T,h=Qt.p,Qt.p=2,St.T=null;try{for(var S=n.onRecoverableError,w=0;w<u.length;w++){var F=u[w];S(F.value,{componentStack:F.stack})}}finally{St.T=a,Qt.p=h}}if(u=Hs,S=ks,ks=null,u!==null&&(Hs=null,S===null&&(S=[]),e!==null))for(F=0;F<u.length;F++)a=(0,u[F])(S),a!==void 0&&e.finished.finally(a);(ia&3)!==0&&cu(),aa(n),h=n.pendingLanes,(o&261930)!==0&&(h&42)!==0?n===ru?dl++:(dl=0,ru=n):(dl=0,ru=null),pl(0)}}function Jv(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,jo(n)))}function cu(){return Fs!==null&&(Fs.skipTransition(),Fs=null),id(),ad(),rd(),sd()}function sd(){if(nn!==5)return!1;var e=Ii,n=$h;$h=0;var a=at(ia),o=St.T,u=Qt.p;try{Qt.p=32>a?32:a,St.T=null,a=td,td=null;var h=Ii,S=ia;if(nn=0,Kr=Ii=null,ia=0,(Fe&6)!==0)throw Error(r(331));var w=Fe;if(Fe|=4,Iv(h.current),Ov(h,h.current,S,a),Fe=w,pl(0,!1),en&&typeof en.onPostCommitFiberRoot=="function")try{en.onPostCommitFiberRoot(Re,h)}catch{}return!0}finally{Qt.p=u,St.T=o,Jv(e,n)}}function $v(e,n,a){n=bi(a,n),n=Mh(e.stateNode,n,2),e=Ka(e,n,2),e!==null&&(Nr(e,2),aa(e))}function Ge(e,n,a){if(e.tag===3)$v(e,e,a);else for(;n!==null;){if(n.tag===3){$v(n,e,a);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(ar===null||!ar.has(o))){e=bi(a,e),a=Zg(2),o=Ka(n,a,2),o!==null&&(Kg(a,o,n,e),Nr(o,2),aa(o));break}}n=n.return}}function od(e,n,a){var o=e.pingCache;if(o===null){o=e.pingCache=new fE;var u=new Set;o.set(n,u)}else u=o.get(n),u===void 0&&(u=new Set,o.set(n,u));u.has(a)||(Qh=!0,u.add(a),e=yE.bind(null,e,n,a),n.then(e,e))}function yE(e,n,a){var o=e.pingCache;o!==null&&o.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,je===e&&(Ce&a)===a&&((sn===4||sn===3&&(Ce&62914560)===Ce&&300>X()-nu)&&(Fe&2)===0?Gs(e,0):eu|=a,Bs===Ce&&(Bs=0)),aa(e)}function t_(e,n){n===0&&(n=ic()),e=Or(e,n),e!==null&&(Nr(e,n),aa(e))}function xE(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),t_(e,a)}function SE(e,n){var a=0;switch(e.tag){case 31:case 13:var o=e.stateNode,u=e.memoizedState;u!==null&&(a=u.retryLane);break;case 19:o=e.stateNode;break;case 22:o=e.stateNode._retryCache;break;default:throw Error(r(314))}o!==null&&o.delete(n),t_(e,a)}function EE(e,n){return Bt(e,n)}var qs=null,Ws=null,ld=!1,uu=!1,cd=!1,sr=0;function aa(e){e!==Ws&&e.next===null&&(Ws===null?qs=Ws=e:Ws=Ws.next=e),uu=!0,ld||(ld=!0,bE())}function pl(e,n){if(!cd&&uu){cd=!0;do for(var a=!1,o=qs;o!==null;){if(e!==0){var u=o.pendingLanes;if(u===0)var h=0;else{var S=o.suspendedLanes,w=o.pingedLanes;h=(1<<31-Pn(42|e)+1)-1,h&=u&~(S&~w),h=h&201326741?h&201326741|1:h?h|2:0}h!==0&&(a=!0,a_(o,h))}else h=Ce,h=Dr(o,o===je?h:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(h&3)===0||Fa(o,h)||(a=!0,a_(o,h));o=o.next}while(a);cd=!1}}function ME(){e_()}function e_(){uu=ld=!1;var e=0;sr!==0&&zE()&&(e=sr);for(var n=X(),a=null,o=qs;o!==null;){var u=o.next,h=n_(o,n);h===0?(o.next=null,a===null?qs=u:a.next=u,u===null&&(Ws=a)):(a=o,(e!==0||(h&3)!==0)&&(uu=!0)),o=u}nn!==0&&nn!==5||pl(e),sr!==0&&(sr=0)}function n_(e,n){for(var a=e.suspendedLanes,o=e.pingedLanes,u=e.expirationTimes,h=e.pendingLanes&-62914561;0<h;){var S=31-Pn(h),w=1<<S,F=u[S];F===-1?((w&a)===0||(w&o)!==0)&&(u[S]=df(w,n)):F<=n&&(e.expiredLanes|=w),h&=~w}if(n=je,a=Ce,a=Dr(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o=e.callbackNode,a===0||e===n&&(Ve===2||Ve===9)||e.cancelPendingCommit!==null)return o!==null&&o!==null&&Ft(o),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Fa(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(o!==null&&Ft(o),at(a)){case 2:case 8:a=jt;break;case 32:a=Ut;break;case 268435456:a=$t;break;default:a=Ut}return o=i_.bind(null,e),a=Bt(a,o),e.callbackPriority=n,e.callbackNode=a,n}return o!==null&&o!==null&&Ft(o),e.callbackPriority=2,e.callbackNode=null,2}function i_(e,n){if(nn!==0&&nn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(cu()&&e.callbackNode!==a)return null;var o=Ce;return o=Dr(e,e===je?o:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o===0?null:(Vv(e,o,n),n_(e,X()),e.callbackNode!=null&&e.callbackNode===a?i_.bind(null,e):null)}function a_(e,n){if(cu())return null;Vv(e,n,!0)}function bE(){IE(function(){(Fe&6)!==0?Bt(kt,ME):e_()})}function ud(){if(sr===0){var e=Hr;e===0&&(e=Rr,Rr<<=1,(Rr&261888)===0&&(Rr=256)),sr=e}return sr}function r_(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:sc(e)}function TE(e,n,a,o,u){if(n==="submit"&&a&&a.stateNode===u){var h=r_((u[ne]||null).action),S=o.submitter;S&&(n=(n=S[ne]||null)?r_(n.formAction):S.getAttribute("formAction"),n!==null&&(h=n,S=null));var w=new uc("action","action",null,o,u);e.push({event:w,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(sr!==0){var F=new FormData(u,S);_h(a,{pending:!0,data:F,method:u.method,action:h},null,F)}}else typeof h=="function"&&(w.preventDefault(),F=new FormData(u,S),_h(a,{pending:!0,data:F,method:u.method,action:h},h,F))},currentTarget:u}]})}}for(var fd=0;fd<Pf.length;fd++){var hd=Pf[fd],AE=hd.toLowerCase(),wE=hd[0].toUpperCase()+hd.slice(1);Li(AE,"on"+wE)}Li(N0,"onAnimationEnd"),Li(U0,"onAnimationIteration"),Li(L0,"onAnimationStart"),Li("dblclick","onDoubleClick"),Li("focusin","onFocus"),Li("focusout","onBlur"),Li(PS,"onTransitionRun"),Li(IS,"onTransitionStart"),Li(BS,"onTransitionCancel"),Li(O0,"onTransitionEnd"),an("onMouseEnter",["mouseout","mouseover"]),an("onMouseLeave",["mouseout","mouseover"]),an("onPointerEnter",["pointerout","pointerover"]),an("onPointerLeave",["pointerout","pointerover"]),cn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),cn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),cn("onBeforeInput",["compositionend","keypress","textInput","paste"]),cn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),cn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),cn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ml="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),RE=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ml));function s_(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var o=e[a],u=o.event;o=o.listeners;t:{var h=void 0;if(n)for(var S=o.length-1;0<=S;S--){var w=o[S],F=w.instance,$=w.currentTarget;if(w=w.listener,F!==h&&u.isPropagationStopped())break t;h=w,u.currentTarget=$;try{h(u)}catch(ht){dc(ht)}u.currentTarget=null,h=F}else for(S=0;S<o.length;S++){if(w=o[S],F=w.instance,$=w.currentTarget,w=w.listener,F!==h&&u.isPropagationStopped())break t;h=w,u.currentTarget=$;try{h(u)}catch(ht){dc(ht)}u.currentTarget=null,h=F}}}}function we(e,n){var a=n[oe];a===void 0&&(a=n[oe]=new Set);var o=e+"__bubble";a.has(o)||(o_(n,e,2,!1),a.add(o))}function dd(e,n,a){var o=0;n&&(o|=4),o_(a,e,o,n)}var fu="_reactListening"+Math.random().toString(36).slice(2);function pd(e){if(!e[fu]){e[fu]=!0,Ze.forEach(function(a){a!=="selectionchange"&&(RE.has(a)||dd(a,!1,e),dd(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[fu]||(n[fu]=!0,dd("selectionchange",!1,n))}}function o_(e,n,a,o){switch(K_(n)){case 2:var u=xM;break;case 8:u=SM;break;default:u=Od}a=u.bind(null,n,a,e),u=void 0,!Ef||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),o?u!==void 0?e.addEventListener(n,a,{capture:!0,passive:u}):e.addEventListener(n,a,!0):u!==void 0?e.addEventListener(n,a,{passive:u}):e.addEventListener(n,a,!1)}function md(e,n,a,o,u){var h=o;if((n&1)===0&&(n&2)===0&&o!==null)t:for(;;){if(o===null)return;var S=o.tag;if(S===3||S===4){var w=o.stateNode.containerInfo;if(w===u)break;if(S===4)for(S=o.return;S!==null;){var F=S.tag;if((F===3||F===4)&&S.stateNode.containerInfo===u)return;S=S.return}for(;w!==null;){if(S=Be(w),S===null)return;if(F=S.tag,F===5||F===6||F===26||F===27){o=h=S;continue t}w=w.parentNode}}o=o.return}o0(function(){var $=h,ht=xf(a),xt=[];t:{var K=z0.get(e);if(K!==void 0){var ft=uc,Xt=e;switch(e){case"keypress":if(lc(a)===0)break t;case"keydown":case"keyup":ft=hS;break;case"focusin":Xt="focus",ft=Af;break;case"focusout":Xt="blur",ft=Af;break;case"beforeblur":case"afterblur":ft=Af;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ft=u0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ft=tS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ft=vS;break;case N0:case U0:case L0:ft=iS;break;case O0:ft=yS;break;case"scroll":case"scrollend":ft=Jx;break;case"wheel":ft=SS;break;case"copy":case"cut":case"paste":ft=rS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ft=h0;break;case"submit":ft=mS;break;case"toggle":case"beforetoggle":ft=MS}var ie=(n&4)!==0,ge=!ie&&(e==="scroll"||e==="scrollend"),J=ie?K!==null?K+"Capture":null:K;ie=[];for(var W=$,st;W!==null;){var yt=W;if(st=yt.stateNode,yt=yt.tag,yt!==5&&yt!==26&&yt!==27||st===null||J===null||(yt=Io(W,J),yt!=null&&ie.push(gl(W,yt,st))),ge)break;W=W.return}0<ie.length&&(K=new ft(K,Xt,null,a,ht),xt.push({event:K,listeners:ie}))}}if((n&7)===0){t:{if(ft=e==="mouseover"||e==="pointerover",K=e==="mouseout"||e==="pointerout",ft&&a!==yf&&(Xt=a.relatedTarget||a.fromElement)&&(Be(Xt)||Xt[ce]))break t;(K||ft)&&(Xt=ht.window===ht?ht:(ft=ht.ownerDocument)?ft.defaultView||ft.parentWindow:window,K?(ft=a.relatedTarget||a.toElement,K=$,ft=ft?Be(ft):null,ft!==null&&(ge=c(ft),ie=ft.tag,ft!==ge||ie!==5&&ie!==27&&ie!==6)&&(ft=null)):(K=null,ft=$),K!==ft&&(ie=u0,yt="onMouseLeave",J="onMouseEnter",W="mouse",(e==="pointerout"||e==="pointerover")&&(ie=h0,yt="onPointerLeave",J="onPointerEnter",W="pointer"),ge=K==null?Xt:vn(K),st=ft==null?Xt:vn(ft),Xt=new ie(yt,W+"leave",K,a,ht),Xt.target=ge,Xt.relatedTarget=st,yt=null,Be(ht)===$&&(ie=new ie(J,W+"enter",ft,a,ht),ie.target=st,ie.relatedTarget=ge,yt=ie),ge=yt,ie=K&&ft?B(K,ft,CE):null,K!==null&&l_(xt,Xt,K,ie,!1),ft!==null&&ge!==null&&l_(xt,ge,ft,ie,!0)))}t:{if(K=$?vn($):window,ft=K.nodeName&&K.nodeName.toLowerCase(),ft==="select"||ft==="input"&&K.type==="file")var te=x0;else if(_0(K))if(S0)te=LS;else{te=NS;var De=DS}else ft=K.nodeName,!ft||ft.toLowerCase()!=="input"||K.type!=="checkbox"&&K.type!=="radio"?$&&_f($.elementType)&&(te=x0):te=US;if(te&&(te=te(e,$))){y0(xt,te,a,ht);break t}De&&De(e,K,$)}switch(De=$?vn($):window,e){case"focusin":(_0(De)||De.contentEditable==="true")&&(xs=De,Lf=$,qo=null);break;case"focusout":qo=Lf=xs=null;break;case"mousedown":Of=!0;break;case"contextmenu":case"mouseup":case"dragend":Of=!1,C0(xt,a,ht);break;case"selectionchange":if(zS)break;case"keydown":case"keyup":C0(xt,a,ht)}var re;if(Rf)t:{switch(e){case"compositionstart":var he="onCompositionStart";break t;case"compositionend":he="onCompositionEnd";break t;case"compositionupdate":he="onCompositionUpdate";break t}he=void 0}else ys?g0(e,a)&&(he="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(he="onCompositionStart");he&&(d0&&a.locale!=="ko"&&(ys||he!=="onCompositionStart"?he==="onCompositionEnd"&&ys&&(re=l0()):(ka=ht,Mf="value"in ka?ka.value:ka.textContent,ys=!0)),De=hu($,he),0<De.length&&(he=new f0(he,e,null,a,ht),xt.push({event:he,listeners:De}),re?he.data=re:(re=v0(a),re!==null&&(he.data=re)))),(re=TS?AS(e,a):wS(e,a))&&(he=hu($,"onBeforeInput"),0<he.length&&(De=new f0("onBeforeInput","beforeinput",null,a,ht),xt.push({event:De,listeners:he}),De.data=re)),TE(xt,e,$,a,ht)}s_(xt,n)})}function gl(e,n,a){return{instance:e,listener:n,currentTarget:a}}function hu(e,n){for(var a=n+"Capture",o=[];e!==null;){var u=e,h=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||h===null||(u=Io(e,a),u!=null&&o.unshift(gl(e,u,h)),u=Io(e,n),u!=null&&o.push(gl(e,u,h))),e.tag===3)return o;e=e.return}return[]}function CE(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function l_(e,n,a,o,u){for(var h=n._reactName,S=[];a!==null&&a!==o;){var w=a,F=w.alternate,$=w.stateNode;if(w=w.tag,F!==null&&F===o)break;w!==5&&w!==26&&w!==27||$===null||(F=$,u?($=Io(a,h),$!=null&&S.unshift(gl(a,$,F))):u||($=Io(a,h),$!=null&&S.push(gl(a,$,F)))),a=a.return}S.length!==0&&e.push({event:n,listeners:S})}var DE=/\r\n?/g,NE=/\u0000|\uFFFD/g;function c_(e){return(typeof e=="string"?e:""+e).replace(DE,`
`).replace(NE,"")}function u_(e,n){return n=c_(n),c_(e)===n}function Xe(e,n,a,o,u,h){switch(a){case"children":if(typeof o=="string")n==="body"||n==="textarea"&&o===""||gs(e,o);else if(typeof o=="number"||typeof o=="bigint")n!=="body"&&gs(e,""+o);else return;break;case"className":rc(e,"class",o);break;case"tabIndex":rc(e,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":rc(e,a,o);break;case"style":r0(e,o,h);return;case"data":if(n!=="object"){rc(e,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(a);break}o=sc(o),e.setAttribute(a,o);break;case"action":case"formAction":if(typeof o=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof h=="function"&&(a==="formAction"?(n!=="input"&&Xe(e,n,"name",u.name,u,null),Xe(e,n,"formEncType",u.formEncType,u,null),Xe(e,n,"formMethod",u.formMethod,u,null),Xe(e,n,"formTarget",u.formTarget,u,null)):(Xe(e,n,"encType",u.encType,u,null),Xe(e,n,"method",u.method,u,null),Xe(e,n,"target",u.target,u,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(a);break}o=sc(o),e.setAttribute(a,o);break;case"onClick":o!=null&&(e.onclick=ji);return;case"onScroll":o!=null&&we("scroll",e);return;case"onScrollEnd":o!=null&&we("scrollend",e);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(r(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(r(60));h?.__html!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":e.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){e.removeAttribute("xlink:href");break}a=sc(o),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,o):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":o===!0?e.setAttribute(a,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,o):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?e.setAttribute(a,o):e.removeAttribute(a);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?e.removeAttribute(a):e.setAttribute(a,o);break;case"popover":we("beforetoggle",e),we("toggle",e),ac(e,"popover",o);break;case"xlinkActuate":ga(e,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":ga(e,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":ga(e,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":ga(e,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":ga(e,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":ga(e,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":ga(e,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":ga(e,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":ga(e,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":ac(e,"is",o);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Kx.get(a)||a,ac(e,a,o);else return}ze=!0}function gd(e,n,a,o,u,h){switch(a){case"style":r0(e,o,h);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(r(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(r(60));h?.__html!==a&&(e.innerHTML=a)}}break;case"children":if(typeof o=="string")gs(e,o);else if(typeof o=="number"||typeof o=="bigint")gs(e,""+o);else return;break;case"onScroll":o!=null&&we("scroll",e);return;case"onScrollEnd":o!=null&&we("scrollend",e);return;case"onClick":o!=null&&(e.onclick=ji);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Gn.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),h=a.slice(2,u?a.length-7:void 0),n=e[ne]||null,n=n!=null?n[a]:null,typeof n=="function"&&e.removeEventListener(h,n,u),typeof o=="function")){typeof n!="function"&&n!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(h,o,u);break t}ze=!0,a in e?e[a]=o:o===!0?e.setAttribute(a,""):ac(e,a,o)}return}ze=!0}function Nn(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":we("error",e),we("load",e);var o=!1,u=!1,h;for(h in a)if(a.hasOwnProperty(h)){var S=a[h];if(S!=null)switch(h){case"src":o=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Xe(e,n,h,S,a,null)}}u&&Xe(e,n,"srcSet",a.srcSet,a,null),o&&Xe(e,n,"src",a.src,a,null);return;case"input":we("invalid",e);var w=h=S=u=null,F=null,$=null;for(o in a)if(a.hasOwnProperty(o)){var ht=a[o];if(ht!=null)switch(o){case"name":u=ht;break;case"type":S=ht;break;case"checked":F=ht;break;case"defaultChecked":$=ht;break;case"value":h=ht;break;case"defaultValue":w=ht;break;case"children":case"dangerouslySetInnerHTML":if(ht!=null)throw Error(r(137,n));break;default:Xe(e,n,o,ht,a,null)}}e0(e,h,w,F,$,S,u,!1);return;case"select":we("invalid",e),o=S=h=null;for(u in a)if(a.hasOwnProperty(u)&&(w=a[u],w!=null))switch(u){case"value":h=w;break;case"defaultValue":S=w;break;case"multiple":o=w;default:Xe(e,n,u,w,a,null)}n=h,a=S,e.multiple=!!o,n!=null?ms(e,!!o,n,!1):a!=null&&ms(e,!!o,a,!0);return;case"textarea":we("invalid",e),h=u=o=null;for(S in a)if(a.hasOwnProperty(S)&&(w=a[S],w!=null))switch(S){case"value":o=w;break;case"defaultValue":u=w;break;case"children":h=w;break;case"dangerouslySetInnerHTML":if(w!=null)throw Error(r(91));break;default:Xe(e,n,S,w,a,null)}i0(e,o,u,h);return;case"option":for(F in a)a.hasOwnProperty(F)&&(o=a[F],o!=null)&&(F==="selected"?e.selected=o&&typeof o!="function"&&typeof o!="symbol":Xe(e,n,F,o,a,null));return;case"dialog":we("beforetoggle",e),we("toggle",e),we("cancel",e),we("close",e);break;case"iframe":case"object":we("load",e);break;case"video":case"audio":for(o=0;o<ml.length;o++)we(ml[o],e);break;case"image":we("error",e),we("load",e);break;case"details":we("toggle",e);break;case"embed":case"source":case"link":we("error",e),we("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for($ in a)if(a.hasOwnProperty($)&&(o=a[$],o!=null))switch($){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Xe(e,n,$,o,a,null)}return;default:if(_f(n)){for(ht in a)a.hasOwnProperty(ht)&&(o=a[ht],o!==void 0&&gd(e,n,ht,o,a,void 0));return}}for(w in a)a.hasOwnProperty(w)&&(o=a[w],o!=null&&Xe(e,n,w,o,a,null))}var UE={};function LE(e,n,a,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,h=null,S=null,w=null,F=null,$=null,ht=null;for(ft in a){var xt=a[ft];if(a.hasOwnProperty(ft)&&xt!=null)switch(ft){case"checked":break;case"value":break;case"defaultValue":F=xt;default:o.hasOwnProperty(ft)||Xe(e,n,ft,null,o,xt)}}for(var K in o){var ft=o[K];if(xt=a[K],o.hasOwnProperty(K)&&(ft!=null||xt!=null))switch(K){case"type":ft!==xt&&(ze=!0),h=ft;break;case"name":ft!==xt&&(ze=!0),u=ft;break;case"checked":ft!==xt&&(ze=!0),$=ft;break;case"defaultChecked":ft!==xt&&(ze=!0),ht=ft;break;case"value":ft!==xt&&(ze=!0),S=ft;break;case"defaultValue":ft!==xt&&(ze=!0),w=ft;break;case"children":case"dangerouslySetInnerHTML":if(ft!=null)throw Error(r(137,n));break;default:ft!==xt&&Xe(e,n,K,ft,o,xt)}}gf(e,S,w,F,$,ht,h,u);return;case"select":ft=S=w=K=null;for(h in a)if(F=a[h],a.hasOwnProperty(h)&&F!=null)switch(h){case"value":break;case"multiple":ft=F;default:o.hasOwnProperty(h)||Xe(e,n,h,null,o,F)}for(u in o)if(h=o[u],F=a[u],o.hasOwnProperty(u)&&(h!=null||F!=null))switch(u){case"value":h!==F&&(ze=!0),K=h;break;case"defaultValue":h!==F&&(ze=!0),w=h;break;case"multiple":h!==F&&(ze=!0),S=h;default:h!==F&&Xe(e,n,u,h,o,F)}n=w,a=S,o=ft,K!=null?ms(e,!!a,K,!1):!!o!=!!a&&(n!=null?ms(e,!!a,n,!0):ms(e,!!a,a?[]:"",!1));return;case"textarea":ft=K=null;for(w in a)if(u=a[w],a.hasOwnProperty(w)&&u!=null&&!o.hasOwnProperty(w))switch(w){case"value":break;case"children":break;default:Xe(e,n,w,null,o,u)}for(S in o)if(u=o[S],h=a[S],o.hasOwnProperty(S)&&(u!=null||h!=null))switch(S){case"value":u!==h&&(ze=!0),K=u;break;case"defaultValue":u!==h&&(ze=!0),ft=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(r(91));break;default:u!==h&&Xe(e,n,S,u,o,h)}n0(e,K,ft);return;case"option":for(var Xt in a)K=a[Xt],a.hasOwnProperty(Xt)&&K!=null&&!o.hasOwnProperty(Xt)&&(Xt==="selected"?e.selected=!1:Xe(e,n,Xt,null,o,K));for(F in o)K=o[F],ft=a[F],o.hasOwnProperty(F)&&K!==ft&&(K!=null||ft!=null)&&(F==="selected"?(K!==ft&&(ze=!0),e.selected=K&&typeof K!="function"&&typeof K!="symbol"):Xe(e,n,F,K,o,ft));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ie in a)K=a[ie],a.hasOwnProperty(ie)&&K!=null&&!o.hasOwnProperty(ie)&&Xe(e,n,ie,null,o,K);for($ in o)if(K=o[$],ft=a[$],o.hasOwnProperty($)&&K!==ft&&(K!=null||ft!=null))switch($){case"children":case"dangerouslySetInnerHTML":if(K!=null)throw Error(r(137,n));break;default:Xe(e,n,$,K,o,ft)}return;default:if(_f(n)){for(var ge in a)K=a[ge],a.hasOwnProperty(ge)&&K!==void 0&&!o.hasOwnProperty(ge)&&gd(e,n,ge,void 0,o,K);for(ht in o)K=o[ht],ft=a[ht],!o.hasOwnProperty(ht)||K===ft||K===void 0&&ft===void 0||gd(e,n,ht,K,o,ft);return}}for(var J in a)K=a[J],a.hasOwnProperty(J)&&K!=null&&!o.hasOwnProperty(J)&&Xe(e,n,J,null,o,K);for(xt in o)K=o[xt],ft=a[xt],!o.hasOwnProperty(xt)||K===ft||K==null&&ft==null||Xe(e,n,xt,K,o,ft)}function f_(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function OE(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),o=0;o<a.length;o++){var u=a[o],h=u.transferSize,S=u.initiatorType,w=u.duration;if(h&&w&&f_(S)){for(S=0,w=u.responseEnd,o+=1;o<a.length;o++){var F=a[o],$=F.startTime;if($>w)break;var ht=F.transferSize,xt=F.initiatorType;ht&&f_(xt)&&(F=F.responseEnd,S+=ht*(F<w?1:(w-$)/(F-$)))}if(--o,n+=8*(h+S)/(u.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var vd=null,_d=null;function vl(e){return e.nodeType===9?e:e.ownerDocument}function h_(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function d_(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function p_(e,n,a,o){return a=vl(a).createElement(e),a[Gt]=o,a[ne]=n,Nn(a,e,n),Oe(a),a}function yd(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var xd=null;function zE(){var e=window.event;return e&&e.type==="popstate"?e===xd?!1:(xd=e,!0):(xd=null,!1)}var Sd=typeof setTimeout=="function"?setTimeout:void 0,PE=typeof clearTimeout=="function"?clearTimeout:void 0,m_=typeof Promise=="function"?Promise:void 0,g_=typeof requestAnimationFrame=="function"?requestAnimationFrame:Sd,IE=typeof queueMicrotask=="function"?queueMicrotask:typeof m_<"u"?function(e){return m_.resolve(null).then(e).catch(BE)}:Sd;function BE(e){setTimeout(function(){throw e})}function or(e){return e==="head"}function v_(e,n){var a=n,o=0;do{var u=a.nextSibling;if(e.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(o===0){e.removeChild(u),$s(n);return}o--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")o++;else if(a==="html")Cd(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,Cd(a);for(var h=a.firstChild;h;){var S=h.nextSibling,w=h.nodeName;h[Ie]||w==="SCRIPT"||w==="STYLE"||w==="LINK"&&h.rel.toLowerCase()==="stylesheet"||a.removeChild(h),h=S}}else a==="body"&&Cd(e.ownerDocument.body);a=u}while(a);$s(n)}function __(e,n){var a=e;e=0;do{var o=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),o&&o.nodeType===8)if(a=o.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=o}while(a)}function y_(e,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(n=e.getClientRects(),n.length===1)var o=1;else for(var u=o=0;u<n.length;u++){var h=n[u];0<h.width&&0<h.height&&o++}o===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function x_(e,n){e=e.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(a=n.display,e.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?e.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function FE(e,n,a){return a=a.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function Ed(e){var n=e.getBoundingClientRect(),a=getComputedStyle(e);return FE(n,a,e)}function HE(e){return e.documentElement.clientHeight}function kE(e){this.addEventListener("load",e),this.addEventListener("error",e)}function VE(e,n,a,o,u,h,S,w,F){var $=n.nodeType===9?n:n.ownerDocument;try{var ht=$.startViewTransition({update:function(){var K=$.defaultView,ft=K.navigation&&K.navigation.transition,Xt=$.fonts.status;o();var ie=[];if(Xt==="loaded"&&(HE($),$.fonts.status==="loading"&&ie.push($.fonts.ready)),Xt=ie.length,e!==null)for(var ge=e.suspenseyImages,J=0,W=0;W<ge.length;W++){var st=ge[W];if(!st.complete){var yt=st.getBoundingClientRect();if(0<yt.bottom&&0<yt.right&&yt.top<K.innerHeight&&yt.left<K.innerWidth){if(J+=k_(st),J>mu){ie.length=Xt;break}st=new Promise(kE.bind(st)),ie.push(st)}}}if(0<ie.length)return K=Promise.race([Promise.all(ie),new Promise(function(te){return setTimeout(te,500)})]).then(u,u),(ft?Promise.allSettled([ft.finished,K]):K).then(h,h);if(u(),ft)return ft.finished.then(h,h);h()},types:a});$.__reactViewTransition=ht;var xt=[];return ht.ready.then(function(){for(var K=$.documentElement.getAnimations({subtree:!0}),ft=0;ft<K.length;ft++){var Xt=K[ft],ie=Xt.effect,ge=ie.pseudoElement;if(ge!=null&&ge.startsWith("::view-transition")){xt.push(Xt),Xt=ie.getKeyframes();for(var J=ge=void 0,W=!0,st=0;st<Xt.length;st++){var yt=Xt[st],te=yt.width;if(ge===void 0)ge=te;else if(ge!==te){W=!1;break}if(te=yt.height,J===void 0)J=te;else if(J!==te){W=!1;break}delete yt.width,delete yt.height,yt.transform==="none"&&delete yt.transform}W&&ge!==void 0&&J!==void 0&&(ie.setKeyframes(Xt),W=getComputedStyle(ie.target,ie.pseudoElement),W.width!==ge||W.height!==J)&&(W=Xt[0],W.width=ge,W.height=J,W=Xt[Xt.length-1],W.width=ge,W.height=J,ie.setKeyframes(Xt))}}S()},function(K){$.__reactViewTransition===ht&&($.__reactViewTransition=null);try{typeof K=="object"&&K!==null&&K.name==="InvalidStateError"&&(K.message==="View transition was skipped because document visibility state is hidden."||K.message==="Skipping view transition because document visibility state has become hidden."||K.message==="Skipping view transition because viewport size changed."||K.message==="Transition was aborted because of invalid state")&&(K=null),K!==null&&F(K)}finally{o(),u(),S()}}),ht.finished.finally(function(){for(var K=0;K<xt.length;K++)xt[K].cancel();$.__reactViewTransition===ht&&($.__reactViewTransition=null),w()}),ht}catch{return o(),u(),S(),null}}function Qr(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}Qr.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:N({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)},Qr.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,a=e.getAnimations({subtree:!0}),o=[],u=0;u<a.length;u++){var h=a[u].effect;h!==null&&h.target===e&&h.pseudoElement===n&&o.push(a[u])}return o},Qr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function S_(e){return{name:e,group:new Qr("group",e),imagePair:new Qr("image-pair",e),old:new Qr("old",e),new:new Qr("new",e)}}function pi(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}pi.prototype.addEventListener=function(e,n,a){var o=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(o=a.signal||null,o!==null&&o.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var h=this._eventListeners;if(M_(h,e,n,a)===-1){var S=this,w=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(w=function(F){S.removeEventListener(e,n,a),typeof n=="function"?n.call(this,F):n.handleEvent(F)}),o!==null&&(u=S.removeEventListener.bind(S,e,n,a),o.addEventListener("abort",u,{once:!0}),u=o.removeEventListener.bind(o,"abort",u)),o=Ys(a),h.push({type:e,listener:n,optionsOrUseCapture:a,attachedListener:w,cleanup:u}),g(this._fragmentFiber.child,!1,GE,e,w,o)}this._eventListeners=h}};function GE(e,n,a,o){return E(e).addEventListener(n,a,o),!1}pi.prototype.removeEventListener=function(e,n,a){var o=this._eventListeners;if(o!==null&&(n=M_(o,e,n,a),n!==-1)){var u=o[n];a=u.attachedListener;var h=u.cleanup;u=Ys(u.optionsOrUseCapture),g(this._fragmentFiber.child,!1,XE,e,a,u),o.splice(n,1),h!==null&&h()}};function XE(e,n,a,o){return E(e).removeEventListener(n,a,o),!1}function Ys(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function E_(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function M_(e,n,a,o){if(e.length===0)return-1;o=E_(o);for(var u=0;u<e.length;u++){var h=e[u];if(h.type===n&&h.listener===a&&E_(h.optionsOrUseCapture)===o)return u}return-1}pi.prototype.dispatchEvent=function(e){var n=v(this._fragmentFiber);if(n===null)return!0;n=E(n);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var o=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var h=a[u];o.addEventListener(h.type,h.attachedListener,Ys(h.optionsOrUseCapture))}if(n.appendChild(o),e=o.dispatchEvent(e),a)for(u=0;u<a.length;u++)h=a[u],o.removeEventListener(h.type,h.attachedListener,Ys(h.optionsOrUseCapture));return n.removeChild(o),e}return n.dispatchEvent(e)},pi.prototype.focus=function(e){g(this._fragmentFiber.child,!0,b_,e,void 0,void 0)};function b_(e,n){return e.tag===6?!1:(e=E(e),nM(e,n))}pi.prototype.focusLast=function(e){var n=[];g(this._fragmentFiber.child,!0,Md,n,void 0,void 0);for(var a=n.length-1;0<=a&&!b_(n[a],e);a--);};function Md(e,n){return n.push(e),!1}pi.prototype.blur=function(){var e=v(this._fragmentFiber);e!==null&&(e=E(e),e=vl(e).activeElement,e!==null&&g(this._fragmentFiber.child,!1,qE,e,void 0,void 0))};function qE(e,n){return e.tag===6?!1:(e=E(e),e===n||e.contains(n)?(n.blur(),!0):!1)}pi.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),g(this._fragmentFiber.child,!1,WE,e,void 0,void 0)};function WE(e,n){return e.tag===6||(e=E(e),n.observe(e)),!1}pi.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),g(this._fragmentFiber.child,!1,YE,e,void 0,void 0);for(var a=n=0;a<Bi.length;a++){var o=Bi[a];o.fragmentInstance===this&&o.observer===e?e.unobserve(o.instance):Bi[n++]=o}Bi.length=n}};function YE(e,n){return e.tag===6||(e=E(e),n.unobserve(e)),!1}var Bi=[],bd=!1;function jE(e,n,a){Bi.push({fragmentInstance:e,observer:n,instance:a}),bd||(bd=!0,iM(function(){bd=!1;var o=Bi;Bi=[];for(var u=0;u<o.length;u++){var h=o[u];h.observer.unobserve(h.instance)}}))}pi.prototype.getClientRects=function(){var e=[];return g(this._fragmentFiber.child,!1,ZE,e,void 0,void 0),e};function ZE(e,n){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),n.push.apply(n,a.getClientRects())}else e=E(e),n.push.apply(n,e.getClientRects());return!1}pi.prototype.getRootNode=function(e){var n=v(this._fragmentFiber);return n===null?this:E(n).getRootNode(e)},pi.prototype.compareDocumentPosition=function(e){var n=v(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];g(this._fragmentFiber.child,!1,Md,a,void 0,void 0);var o=E(n);if(a.length===0){if(a=o,y(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=o=a.compareDocumentPosition(e);return a===e?u=Node.DOCUMENT_POSITION_CONTAINS:o&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=T(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(e=E(a).compareDocumentPosition(e),u=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=E(a[0]),u=E(a[a.length-1]);var h=y(this._fragmentFiber)?n.parentElement:o;if(h==null)return Node.DOCUMENT_POSITION_DISCONNECTED;o=h.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,h=h.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var S=n.compareDocumentPosition(e),w=u.compareDocumentPosition(e),F=S&Node.DOCUMENT_POSITION_CONTAINED_BY||w&Node.DOCUMENT_POSITION_CONTAINED_BY;return w=o&&h&&S&Node.DOCUMENT_POSITION_FOLLOWING&&w&Node.DOCUMENT_POSITION_PRECEDING,n=o&&n===e||h&&u===e||F||w?Node.DOCUMENT_POSITION_CONTAINED_BY:!o&&n===e||!h&&u===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:S,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||KE(n,this._fragmentFiber,a[0],a[a.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function KE(e,n,a,o,u){var h=Be(u);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!h)t:{for(;h!==null;){if(h.tag===7&&(h===n||h.alternate===n)){a=!0;break t}h=h.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(h===null)return h=u.ownerDocument,u===h||u===h.documentElement||u===h.body;t:{for(h=n,n=v(n);h!==null;){if(!(h.tag!==5&&h.tag!==3&&h.tag!==27||h!==n&&h.alternate!==n)){h=!0;break t}h=h.return}h=!1}return h}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!h)&&!(n=h===a)&&(n=B(a,h,H),n===null?n=!1:(g(n,!0,z,h,a),h=x,x=null,n=h!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!h)&&!(n=h===o)&&(n=B(o,h,H),n===null?n=!1:(g(n,!0,U,h,o),h=x,O=x=null,n=h!==null)),n):!1}function T_(e,n){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}pi.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(r(566));var n=[];g(this._fragmentFiber.child,!1,Md,n,void 0,void 0);var a=e!==!1;if(n.length===0){var o=T(this._fragmentFiber);if(o=a?o[1]||o[0]||v(this._fragmentFiber):o[0]||o[1],o===null)return;if(o.tag===6){e=E(o),T_(e,a);return}if(o=E(o),o.nodeType!==9){if(o.nodeType===11){a="host"in o?o.host:null,a!==null&&a.scrollIntoView(e);return}o.scrollIntoView(e)}}for(o=a?n.length-1:0;o!==(a?-1:n.length);){var u=n[o];u.tag===6?(u=E(u),T_(u,a)):E(u).scrollIntoView(e),o+=a?-1:1}};function QE(e,n){return e=E(e),A_(e,n),!1}function A_(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function w_(e,n){var a=n._eventListeners;if(a!==null)for(var o=0;o<a.length;o++){var u=a[o];e.addEventListener(u.type,u.attachedListener,Ys(u.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(h){for(var S=0,w=0;w<Bi.length;w++){var F=Bi[w];(F.fragmentInstance!==n||F.observer!==h||F.instance!==e)&&(Bi[S++]=F)}Bi.length=S,h.observe(e)}),A_(e,n))}function JE(e,n){var a=n._eventListeners;if(a!==null)for(var o=0;o<a.length;o++){var u=a[o];e.removeEventListener(u.type,u.attachedListener,Ys(u.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(h){typeof h.rootMargin=="string"?jE(n,h,e):h.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function Td(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Td(a),le(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function $E(e,n,a,o){for(;e.nodeType===1;){var u=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(o){if(!e[Ie])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(h=e.getAttribute("rel"),h==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(h!==u.rel||e.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||e.getAttribute("title")!==(u.title==null?null:u.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(h=e.getAttribute("src"),(h!==(u.src==null?null:u.src)||e.getAttribute("type")!==(u.type==null?null:u.type)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&h&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var h=u.name==null?null:""+u.name;if(u.type==="hidden"&&e.getAttribute("name")===h)return e}else return e;if(e=Ci(e.nextSibling),e===null)break}return null}function tM(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Ci(e.nextSibling),e===null))return null;return e}function R_(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Ci(e.nextSibling),e===null))return null;return e}function Ad(e){return e.data==="$?"||e.data==="$~"}function wd(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function eM(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var o=function(){n(),a.removeEventListener("DOMContentLoaded",o)};a.addEventListener("DOMContentLoaded",o),e._reactRetry=o}}function Ci(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var Rd=null;function C_(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return Ci(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function D_(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function nM(e,n){function a(){o=!0}if(e.ownerDocument.activeElement===e)return!0;var o=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return o}function iM(e){g_(function(){g_(function(n){return e(n)})})}function N_(e,n,a){switch(n=vl(a),e){case"html":if(e=n.documentElement,!e)throw Error(r(452));return e;case"head":if(e=n.head,!e)throw Error(r(453));return e;case"body":if(e=n.body,!e)throw Error(r(454));return e;default:throw Error(r(451))}}function U_(e,n,a){for(var o in a){var u=a[o];a.hasOwnProperty(o)&&u!=null&&Xe(e,n,o,null,UE,u)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===ji&&(e.onclick=null),le(e)}function Cd(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);le(e)}var Di=new Map,L_=new Set;function _l(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var Ca=Qt.d;Qt.d={f:aM,r:rM,D:sM,C:oM,L:lM,m:cM,X:fM,S:uM,M:hM};function aM(){var e=Ca.f(),n=su();return e||n}function rM(e){var n=xe(e);n!==null&&n.tag===5&&n.type==="form"?zg(n):Ca.r(e)}var js=typeof document>"u"?null:document;function O_(e,n,a){var o=js;if(o&&typeof n=="string"&&n){var u=Ei(n);u='link[rel="'+e+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),L_.has(u)||(L_.add(u),e={rel:e,crossOrigin:a,href:n},o.querySelector(u)===null&&(n=o.createElement("link"),Nn(n,"link",e),Oe(n),o.head.appendChild(n)))}}function sM(e){Ca.D(e),O_("dns-prefetch",e,null)}function oM(e,n){Ca.C(e,n),O_("preconnect",e,n)}function lM(e,n,a){Ca.L(e,n,a);var o=js;if(o&&e&&n){var u='link[rel="preload"][as="'+Ei(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+Ei(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+Ei(a.imageSizes)+'"]')):u+='[href="'+Ei(e)+'"]';var h=u;switch(n){case"style":h=Zs(e);break;case"script":h=Ks(e)}if(!(Di.has(h)||(e=N({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),Di.set(h,e),o.querySelector(u)!==null||n==="style"&&o.querySelector(yl(h))||n==="script"&&o.querySelector(xl(h))))){var S=o.createElement("link");Nn(S,"link",e),n==="style"&&(S[Le]=!0,S.onload=S.onerror=function(){Ha(S)}),Oe(S),o.head.appendChild(S)}}}function cM(e,n){Ca.m(e,n);var a=js;if(a&&e){var o=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+Ei(o)+'"][href="'+Ei(e)+'"]',h=u;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":h=Ks(e)}if(!Di.has(h)&&(e=N({rel:"modulepreload",href:e},n),Di.set(h,e),a.querySelector(u)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(xl(h)))return}o=a.createElement("link"),Nn(o,"link",e),Oe(o),a.head.appendChild(o)}}}function uM(e,n,a){Ca.S(e,n,a);var o=js;if(o&&e){var u=si(o).hoistableStyles,h=Zs(e);n=n||"default";var S=u.get(h);if(!S){var w={loading:0,preload:null};if(S=o.querySelector(yl(h)))w.loading=5;else{e=N({rel:"stylesheet",href:e,"data-precedence":n},a),(a=Di.get(h))&&Dd(e,a);var F=S=o.createElement("link");Oe(F),Nn(F,"link",e),F._p=new Promise(function($,ht){F.onload=$,F.onerror=ht}),F.addEventListener("load",function(){w.loading|=1}),F.addEventListener("error",function(){w.loading|=2}),w.loading|=4,du(S,n,o)}S={type:"stylesheet",instance:S,count:1,state:w},u.set(h,S)}}}function fM(e,n){Ca.X(e,n);var a=js;if(a&&e){var o=si(a).hoistableScripts,u=Ks(e),h=o.get(u);h||(h=a.querySelector(xl(u)),h||(e=N({src:e,async:!0},n),(n=Di.get(u))&&Nd(e,n),h=a.createElement("script"),Oe(h),Nn(h,"link",e),a.head.appendChild(h)),h={type:"script",instance:h,count:1,state:null},o.set(u,h))}}function hM(e,n){Ca.M(e,n);var a=js;if(a&&e){var o=si(a).hoistableScripts,u=Ks(e),h=o.get(u);h||(h=a.querySelector(xl(u)),h||(e=N({src:e,async:!0,type:"module"},n),(n=Di.get(u))&&Nd(e,n),h=a.createElement("script"),Oe(h),Nn(h,"link",e),a.head.appendChild(h)),h={type:"script",instance:h,count:1,state:null},o.set(u,h))}}function z_(e,n,a,o){var u=(u=Me.current)?_l(u):null;if(!u)throw Error(r(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Zs(a.href),n=si(u).hoistableStyles,o=n.get(a),o||(o={type:"style",instance:null,count:0,state:null},n.set(a,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Zs(a.href);var h=si(u).hoistableStyles,S=h.get(e);if(S||(u=u.ownerDocument||u,S={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},h.set(e,S),(h=u.querySelector(yl(e)))?h._p||(S.instance=h,S.state.loading=5):(h=Di.get(e),h||(h={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Di.set(e,h)),dM(u,e,h,S.state))),n&&o===null)throw Error(r(528,""));return S}if(n&&o!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Ks(a),n=si(u).hoistableScripts,o=n.get(a),o||(o={type:"script",instance:null,count:0,state:null},n.set(a,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,e))}}function Zs(e){return'href="'+Ei(e)+'"'}function yl(e){return'link[rel="stylesheet"]['+e+"]"}function P_(e){return N({},e,{"data-precedence":e.precedence,precedence:null})}function dM(e,n,a,o){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Le]!==!0){o.loading=1;return}}else n=e.createElement("link"),n[Le]=!0,n.onload=n.onerror=Ha.bind(null,n),Nn(n,"link",a),Oe(n),e.head.appendChild(n);o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2})}function Ks(e){return'[src="'+Ei(e)+'"]'}function xl(e){return"script[async]"+e}function I_(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var o=e.querySelector('style[data-href~="'+Ei(a.href)+'"]');if(o)return n.instance=o,Oe(o),o;var u=N({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return o=(e.ownerDocument||e).createElement("style"),Oe(o),Nn(o,"style",u),du(o,a.precedence,e),n.instance=o;case"stylesheet":u=Zs(a.href);var h=e.querySelector(yl(u));if(h)return n.state.loading|=4,n.instance=h,Oe(h),h;o=P_(a),(u=Di.get(u))&&Dd(o,u),h=(e.ownerDocument||e).createElement("link"),Oe(h);var S=h;return S._p=new Promise(function(w,F){S.onload=w,S.onerror=F}),Nn(h,"link",o),n.state.loading|=4,du(h,a.precedence,e),n.instance=h;case"script":return h=Ks(a.src),(u=e.querySelector(xl(h)))?(n.instance=u,Oe(u),u):(o=a,(u=Di.get(h))&&(o=N({},a),Nd(o,u)),e=e.ownerDocument||e,u=e.createElement("script"),Oe(u),Nn(u,"link",o),e.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,du(o,a.precedence,e));return n.instance}function du(e,n,a){for(var o=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=o.length?o[o.length-1]:null,h=u,S=0;S<o.length;S++){var w=o[S];if(w.dataset.precedence===n)h=w;else if(h!==u)break}h?h.parentNode.insertBefore(e,h.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function Dd(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function Nd(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var pu=null;function B_(e,n,a){if(pu===null){var o=new Map,u=pu=new Map;u.set(a,o)}else u=pu,o=u.get(a),o||(o=new Map,u.set(a,o));if(o.has(e))return o;for(o.set(e,null),a=a.getElementsByTagName(e),u=0;u<a.length;u++){var h=a[u];if(!(h[Ie]||h[Gt]||e==="link"&&h.getAttribute("rel")==="stylesheet")&&h.namespaceURI!=="http://www.w3.org/2000/svg"){var S=h.getAttribute(n)||"";S=e+S;var w=o.get(S);w?w.push(h):o.set(S,[h])}}return o}function Ud(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function pM(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(e=n.disabled,typeof n.precedence=="string"&&e==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function F_(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function H_(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function k_(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function V_(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=k_(n),e.suspenseyImages.push(n)),e=vM.bind(e),n.decode().then(e,e))}function mM(e,n,a,o){if(a.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Zs(o.href),h=n.querySelector(yl(u));if(h){n=h._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=Sl.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=h,Oe(h);return}h=n.ownerDocument||n,o=P_(o),(u=Di.get(u))&&Dd(o,u),h=h.createElement("link"),Oe(h);var S=h;S._p=new Promise(function(w,F){S.onload=w,S.onerror=F}),Nn(h,"link",o),a.instance=h}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=Sl.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var mu=0;function gM(e,n){return e.stylesheets&&e.count===0&&vu(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var o=setTimeout(function(){if(e.stylesheets&&vu(e,e.stylesheets),e.unsuspend){var h=e.unsuspend;e.unsuspend=null,h()}},6e4+n);0<e.imgBytes&&mu===0&&(mu=62500*OE());var u=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&vu(e,e.stylesheets),e.unsuspend)){var h=e.unsuspend;e.unsuspend=null,h()}},(e.imgBytes>mu?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(o),clearTimeout(u)}}:null}function G_(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)vu(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function Sl(){this.count--,G_(this)}function vM(){this.imgCount--,G_(this)}var gu=null;function vu(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,gu=new Map,n.forEach(_M,e),gu=null,Sl.call(e))}function _M(e,n){if(!(n.state.loading&4)){var a=gu.get(e);if(a)var o=a.get(null);else{a=new Map,gu.set(e,a);for(var u=e.querySelectorAll("link[data-precedence],style[data-precedence]"),h=0;h<u.length;h++){var S=u[h];(S.nodeName==="LINK"||S.getAttribute("media")!=="not all")&&(a.set(S.dataset.precedence,S),o=S)}o&&a.set(null,o)}u=n.instance,S=u.getAttribute("data-precedence"),h=a.get(S)||o,h===o&&a.set(null,u),a.set(S,u),this.count++,o=Sl.bind(this),u.addEventListener("load",o),u.addEventListener("error",o),h?h.parentNode.insertBefore(u,h.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(u,e.firstChild)),n.state.loading|=4}}var Qs={$$typeof:lt,Provider:null,Consumer:null,_currentValue:k,_currentValue2:k,_threadCount:0};function yM(e,n,a,o,u,h,S,w,F){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Po(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Po(0),this.hiddenUpdates=Po(null),this.identifierPrefix=o,this.onUncaughtError=u,this.onCaughtError=h,this.onRecoverableError=S,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=F,this.transitionTypes=null,this.incompleteTransitions=new Map}function X_(e,n,a,o,u,h,S,w,F,$,ht,xt){return e=new yM(e,n,a,S,F,$,ht,xt,w),n=1,h===!0&&(n|=24),h=Qn(3,null,null,n),e.current=h,h.stateNode=e,n=Yf(),n.refCount++,e.pooledCache=n,n.refCount++,h.memoizedState={element:o,isDehydrated:a,cache:n},Qf(h),e}function q_(e){return e?(e=Ms,e):Ms}function W_(e,n,a,o,u,h){u=q_(u),o.context===null?o.context=u:o.pendingContext=u,o=Za(n),o.payload={element:a},h=h===void 0?null:h,h!==null&&(o.callback=h),a=Ka(e,o,n),a!==null&&(ei(a,e,n),Jo(a,e,n))}function Y_(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function Ld(e,n){Y_(e,n),(e=e.alternate)&&Y_(e,n)}function j_(e){if(e.tag===13||e.tag===31){var n=Or(e,67108864);n!==null&&ei(n,e,67108864),Ld(e,67108864)}}function Z_(e){if(e.tag===13||e.tag===31){var n=di();n=pt(n);var a=Or(e,n);a!==null&&ei(a,e,n),Ld(e,n)}}var Js=!0;function xM(e,n,a,o){var u=St.T;St.T=null;var h=Qt.p;try{Qt.p=2,Od(e,n,a,o)}finally{Qt.p=h,St.T=u}}function SM(e,n,a,o){var u=St.T;St.T=null;var h=Qt.p;try{Qt.p=8,Od(e,n,a,o)}finally{Qt.p=h,St.T=u}}function Od(e,n,a,o){if(Js){var u=zd(o);if(u===null)md(e,n,o,_u,a),Q_(e,o);else if(MM(u,e,n,a,o))o.stopPropagation();else if(Q_(e,o),n&4&&-1<EM.indexOf(e)){for(;u!==null;){var h=xe(u);if(h!==null)switch(h.tag){case 3:if(h=h.stateNode,h.current.memoizedState.isDehydrated){var S=Si(h.pendingLanes);if(S!==0){var w=h;for(w.pendingLanes|=2,w.entangledLanes|=2;S;){var F=1<<31-Pn(S);w.entanglements[1]|=F,S&=~F}aa(h),(Fe&6)===0&&(iu=X()+500,pl(0))}}break;case 31:case 13:w=Or(h,2),w!==null&&ei(w,h,2),su(),Ld(h,2)}if(h=zd(o),h===null&&md(e,n,o,_u,a),h===u)break;u=h}u!==null&&o.stopPropagation()}else md(e,n,o,null,a)}}function zd(e){return e=xf(e),Pd(e)}var _u=null;function Pd(e){if(_u=null,e=Be(e),e!==null){var n=c(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=f(n),e!==null)return e;e=null}else if(a===31){if(e=d(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return _u=e,null}function K_(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Dt()){case kt:return 2;case jt:return 8;case Ut:case bt:return 32;case $t:return 268435456;default:return 32}default:return 32}}var Id=!1,lr=null,cr=null,ur=null,El=new Map,Ml=new Map,fr=[],EM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Q_(e,n){switch(e){case"focusin":case"focusout":lr=null;break;case"dragenter":case"dragleave":cr=null;break;case"mouseover":case"mouseout":ur=null;break;case"pointerover":case"pointerout":El.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ml.delete(n.pointerId)}}function bl(e,n,a,o,u,h){return e===null||e.nativeEvent!==h?(e={blockedOn:n,domEventName:a,eventSystemFlags:o,nativeEvent:h,targetContainers:[u]},n!==null&&(n=xe(n),n!==null&&j_(n)),e):(e.eventSystemFlags|=o,n=e.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),e)}function MM(e,n,a,o,u){switch(n){case"focusin":return lr=bl(lr,e,n,a,o,u),!0;case"dragenter":return cr=bl(cr,e,n,a,o,u),!0;case"mouseover":return ur=bl(ur,e,n,a,o,u),!0;case"pointerover":var h=u.pointerId;return El.set(h,bl(El.get(h)||null,e,n,a,o,u)),!0;case"gotpointercapture":return h=u.pointerId,Ml.set(h,bl(Ml.get(h)||null,e,n,a,o,u)),!0}return!1}function J_(e){var n=Be(e.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=f(a),n!==null){e.blockedOn=n,Zt(e.priority,function(){Z_(a)});return}}else if(n===31){if(n=d(a),n!==null){e.blockedOn=n,Zt(e.priority,function(){Z_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function yu(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=zd(e.nativeEvent);if(a===null){a=e.nativeEvent;var o=new a.constructor(a.type,a);yf=o,a.target.dispatchEvent(o),yf=null}else return n=xe(a),n!==null&&j_(n),e.blockedOn=a,!1;n.shift()}return!0}function $_(e,n,a){yu(e)&&a.delete(n)}function bM(){Id=!1,lr!==null&&yu(lr)&&(lr=null),cr!==null&&yu(cr)&&(cr=null),ur!==null&&yu(ur)&&(ur=null),El.forEach($_),Ml.forEach($_)}function xu(e,n){e.blockedOn===n&&(e.blockedOn=null,Id||(Id=!0,s.unstable_scheduleCallback(s.unstable_NormalPriority,bM)))}var Su=null;function ty(e){Su!==e&&(Su=e,s.unstable_scheduleCallback(s.unstable_NormalPriority,function(){Su===e&&(Su=null);for(var n=0;n<e.length;n+=3){var a=e[n],o=e[n+1],u=e[n+2];if(typeof o!="function"){if(Pd(o||a)===null)continue;break}var h=xe(a);h!==null&&(e.splice(n,3),n-=3,_h(h,{pending:!0,data:u,method:a.method,action:o},o,u))}}))}function $s(e){function n(F){return xu(F,e)}lr!==null&&xu(lr,e),cr!==null&&xu(cr,e),ur!==null&&xu(ur,e),El.forEach(n),Ml.forEach(n);for(var a=0;a<fr.length;a++){var o=fr[a];o.blockedOn===e&&(o.blockedOn=null)}for(;0<fr.length&&(a=fr[0],a.blockedOn===null);)J_(a),a.blockedOn===null&&fr.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(o=0;o<a.length;o+=3){var u=a[o],h=a[o+1],S=u[ne]||null;if(typeof h=="function")S||ty(a);else if(S){var w=null;if(h&&h.hasAttribute("formAction")){if(u=h,S=h[ne]||null)w=S.formAction;else if(Pd(u)!==null)continue}else w=S.action;typeof w=="function"?a[o+1]=w:(a.splice(o,3),o-=3),ty(a)}}}function ey(){function e(h){h.canIntercept&&h.info==="react-transition"&&h.intercept({handler:function(){return new Promise(function(S){return u=S})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),o||setTimeout(a,20)}function a(){if(!o&&!navigation.transition){var h=navigation.currentEntry;h&&h.url!=null&&navigation.navigate(h.url,{state:h.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,u=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){o=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function Bd(e){this._internalRoot=e}Eu.prototype.render=Bd.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,o=di();W_(a,o,e,n,null,null)},Eu.prototype.unmount=Bd.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;W_(e.current,2,null,e,null,null),su(),n[ce]=null}};function Eu(e){this._internalRoot=e}Eu.prototype.unstable_scheduleHydration=function(e){if(e){var n=Ht();e={blockedOn:null,target:e,priority:n};for(var a=0;a<fr.length&&n!==0&&n<fr[a].priority;a++);fr.splice(a,0,e),a===0&&J_(e)}};var ny=t.version;if(ny!=="19.3.1")throw Error(r(527,ny,"19.3.1"));Qt.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(r(188)):(e=Object.keys(e).join(","),Error(r(268,e)));return e=m(n),e=e!==null?_(e):null,e=e===null?null:e.stateNode,e};var TM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:St,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Mu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Mu.isDisabled&&Mu.supportsFiber)try{Re=Mu.inject(TM),en=Mu}catch{}}return Tl.createRoot=function(e,n){if(!l(e))throw Error(r(299));var a=!1,o="",u=qg,h=Wg,S=Yg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(h=n.onCaughtError),n.onRecoverableError!==void 0&&(S=n.onRecoverableError)),n=X_(e,1,!1,null,null,a,o,null,u,h,S,ey),e[ce]=n.current,pd(e),new Bd(n)},Tl.hydrateRoot=function(e,n,a){if(!l(e))throw Error(r(299));var o=!1,u="",h=qg,S=Wg,w=Yg,F=null;return a!=null&&(a.unstable_strictMode===!0&&(o=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(h=a.onUncaughtError),a.onCaughtError!==void 0&&(S=a.onCaughtError),a.onRecoverableError!==void 0&&(w=a.onRecoverableError),a.formState!==void 0&&(F=a.formState)),n=X_(e,1,!0,n,a??null,o,u,F,h,S,w,ey),n.context=q_(null),a=n.current,o=di(),o=pt(o),u=Za(o),u.callback=null,Ka(a,u,o),a=o,n.current.lanes=a,Nr(n,a),aa(n),e[ce]=n.current,pd(e),new Eu(n)},Tl.version="19.3.1",Tl}var uy;function LM(){if(uy)return Hd.exports;uy=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(t){console.error(t)}}return s(),Hd.exports=UM(),Hd.exports}var OM=LM();const zM=s=>(s.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join("-").toLowerCase();function PM(s,t,i=[]){if(t==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:zM(s),size:24,node:t,...i.length>0?{aliases:i}:{}}}const IM=s=>{let t="",i=!1;for(const r of s){if(r==="-"||r==="_"||r<=" "){i=t.length>0;continue}t.length===0?t+=r.toLowerCase():t+=i?r.toUpperCase():r,i=!1}return t},BM=s=>{const t=IM(s);return t.charAt(0).toUpperCase()+t.slice(1)},Cp=(...s)=>{const t=new Set;for(const i of s)if(typeof i=="string")for(const r of i.split(/\s+/))r&&t.add(r);return[...t].join(" ")},to={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};function Xd(s){return s!=null}function FM(s,t={}){const i=t.attributeNames??{},r=v=>i[v]??v,l=s.size??s.width??to.width,c=s.size??s.height??to.height,f=s.aliases?.filter(v=>typeof v=="string"&&v.trim()!=="").map(v=>`lucide-${v}`)??[],d=[...s.name?[`lucide-${s.name}`]:[],...f],p=t.className?.split(" ").filter(Boolean)??[],m=t.includeDefaultClasses===!1?Cp(...p):Cp("lucide",...d,...p);let _=t.strokeWidth??to["stroke-width"];if(t.absoluteStrokeWidth){const v=Number(_)*Number(s.size??s.width??to.width)/Number(t.size??t.width??to.width);Number.isFinite(v)&&(_=v)}return["svg",{...Object.entries(to).reduce((v,[y,T])=>(v[r(y)]=T,v),{}),..."color"in t&&t.color&&{[r("stroke")]:t.color},..."size"in t&&Xd(t.size)&&{[r("width")]:t.size,[r("height")]:t.size},..."width"in t&&Xd(t.width)&&{[r("width")]:t.width},..."height"in t&&Xd(t.height)&&{[r("height")]:t.height},[r("stroke-width")]:_,...m&&{[r("class")]:m},[r("viewBox")]:`0 0 ${l} ${c}`,...t.hasA11yProp===!1?{[r("aria-hidden")]:"true"}:{},..."attributes"in t&&t.attributes},s.node.map(v=>{const[y,T,R]=v,E=t.nonScalingStroke?{[r("vector-effect")]:"non-scaling-stroke",...T}:T;return R?[y,E,R]:[y,E]})]}function HM(s,t={}){return FM(s,{...t,attributeNames:{...t.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}const kM=s=>{if(s==null||typeof s!="object")return!1;for(const t in s)if(Object.prototype.hasOwnProperty.call(s,t)&&(t.startsWith("aria-")||t==="role"||t==="title")&&s[t]!=null)return!0;return!1},VM=Ee.createContext({}),GM=()=>Ee.useContext(VM),XM=Ee.forwardRef(({color:s,size:t,width:i,height:r,strokeWidth:l,absoluteStrokeWidth:c,nonScalingStroke:f,className:d="",children:p,iconNode:m=[],icon:_={node:m,aliases:[],size:24},...g},v)=>{const{size:y=24,strokeWidth:T=2,absoluteStrokeWidth:R=!1,nonScalingStroke:E=!1,color:x="currentColor",className:O=""}=GM()??{},z=kM(g),[U,H,B=[]]=HM(_,{color:s??x,width:i??t??y,height:r??t??y,strokeWidth:l??T,absoluteStrokeWidth:c??R,nonScalingStroke:f??E,className:Cp(O,d),hasA11yProp:z,attributes:g});return Ee.createElement(U,{ref:v,...H},[...B.map(([N,I])=>Ee.createElement(N,I)),...Array.isArray(p)?p:[p]])});function Ye(s,t=[],i=[]){const r=typeof s=="string"?PM(s,t,i):s,l=Ee.forwardRef(({className:c,...f},d)=>Ee.createElement(XM,{ref:d,icon:r,className:c,...f}));return r.name&&(l.displayName=BM(r.name)),l}const S1={name:"activity",size:24,node:[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]};S1.node;const qM=Ye(S1),E1={name:"arrow-right",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]};E1.node;const WM=Ye(E1),M1={name:"box",size:24,node:[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]]};M1.node;const YM=Ye(M1),b1={name:"car-front",size:24,node:[["path",{d:"m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8",key:"1imjwt"}],["path",{d:"M7 14h.01",key:"1qa3f1"}],["path",{d:"M17 14h.01",key:"7oqj8z"}],["rect",{width:"18",height:"8",x:"3",y:"10",rx:"2",key:"a7itu8"}],["path",{d:"M5 18v2",key:"ppbyun"}],["path",{d:"M19 18v2",key:"gy7782"}]]};b1.node;const T1=Ye(b1),A1={name:"chart-column",size:24,node:[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]],aliases:["bar-chart-3"]};A1.node;const jM=Ye(A1),w1={name:"check",size:24,node:[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]};w1.node;const ZM=Ye(w1),R1={name:"chevron-down",size:24,node:[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]};R1.node;const C1=Ye(R1),D1={name:"chevron-left",size:24,node:[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]};D1.node;const KM=Ye(D1),N1={name:"chevron-right",size:24,node:[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]};N1.node;const QM=Ye(N1),U1={name:"chevron-up",size:24,node:[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]]};U1.node;const L1=Ye(U1),O1={name:"circle-question-mark",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5",key:"1k8m61"}],["path",{d:"M12 17h.01",key:"p32p05"}]],aliases:["help-circle","circle-help"]};O1.node;const JM=Ye(O1),z1={name:"clock-3",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 6v6h4",key:"135r8i"}]]};z1.node;const $M=Ye(z1),P1={name:"graduation-cap",size:24,node:[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]]};P1.node;const I1=Ye(P1),B1={name:"layers",size:24,node:[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],aliases:["layers-3"]};B1.node;const tb=Ye(B1),F1={name:"locate-fixed",size:24,node:[["line",{x1:"2",x2:"5",y1:"12",y2:"12",key:"bvdh0s"}],["line",{x1:"19",x2:"22",y1:"12",y2:"12",key:"1tbv5k"}],["line",{x1:"12",x2:"12",y1:"2",y2:"5",key:"11lu5j"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22",key:"x3vr5v"}],["circle",{cx:"12",cy:"12",r:"7",key:"fim9np"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]};F1.node;const wm=Ye(F1),H1={name:"map",size:24,node:[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z",key:"169xi5"}],["path",{d:"M15 5.764v15",key:"1pn4in"}],["path",{d:"M9 3.236v15",key:"1uimfh"}]]};H1.node;const eb=Ye(H1),k1={name:"minus",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}]]};k1.node;const nb=Ye(k1),V1={name:"moon-star",size:24,node:[["path",{d:"M18 5h4",key:"1lhgn2"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",key:"kfwtm"}]]};V1.node;const ib=Ye(V1),G1={name:"network",size:24,node:[["rect",{x:"16",y:"16",width:"6",height:"6",rx:"1",key:"4q2zg0"}],["rect",{x:"2",y:"16",width:"6",height:"6",rx:"1",key:"8cvhb9"}],["rect",{x:"9",y:"2",width:"6",height:"6",rx:"1",key:"1egb70"}],["path",{d:"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3",key:"1jsf9p"}],["path",{d:"M12 12V8",key:"2874zd"}]]};G1.node;const ab=Ye(G1),X1={name:"pause",size:24,node:[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]]};X1.node;const Rm=Ye(X1),q1={name:"play",size:24,node:[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]]};q1.node;const Cm=Ye(q1),W1={name:"plus",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]};W1.node;const Y1=Ye(W1),j1={name:"plug-zap",size:24,node:[["path",{d:"M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z",key:"goz73y"}],["path",{d:"m2 22 3-3",key:"19mgm9"}],["path",{d:"M7.5 13.5 10 11",key:"7xgeeb"}],["path",{d:"M10.5 16.5 13 14",key:"10btkg"}],["path",{d:"m18 3-4 4h6l-4 4",key:"16psg9"}]],aliases:["plug-zap-2"]};j1.node;const rb=Ye(j1),Z1={name:"rotate-ccw",size:24,node:[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]};Z1.node;const Dm=Ye(Z1),K1={name:"settings-2",size:24,node:[["path",{d:"M14 17H5",key:"gfn3mx"}],["path",{d:"M19 7h-9",key:"6i9tg"}],["circle",{cx:"17",cy:"17",r:"3",key:"18b49y"}],["circle",{cx:"7",cy:"7",r:"3",key:"dfmy0x"}]]};K1.node;const sb=Ye(K1),Q1={name:"sun",size:24,node:[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]};Q1.node;const ob=Ye(Q1),J1={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};J1.node;const Dp=Ye(J1),$1={name:"zap",size:24,node:[["path",{d:"M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z",key:"1ozidm"}]]};$1.node;const Ku=Ye($1);class Vl{items=[];observe=null;peek(){return this.items[0]}push(t,i){const r=this.items;let l=r.length;for(;l>0;){const c=l-1>>1;if(this.observe?.("up",{hole:l,other:c,key:t,value:i}),r[c].key<=t)break;r[l]=r[c],l=c}r[l]={key:t,value:i},this.observe?.("placed",{hole:l})}pop(){const t=this.items;if(!t.length)return;const i=t[0],r=t.pop();if(t.length){let l=0;for(;2*l+1<t.length;){let c=2*l+1;if(t[c+1]?.key<t[c].key&&c++,this.observe?.("down",{hole:l,other:c,...r}),t[c].key>=r.key)break;t[l]=t[c],l=c}t[l]=r,this.observe?.("settled",{hole:l})}return i}}class lb{data=new Map;head=0;tail=0;get size(){return this.data.size}enqueue(t){this.data.set(this.tail++,t)}dequeue(){if(!this.size)return;const t=this.data.get(this.head);return this.data.delete(this.head++),t}values(){return this.data.values()}}class tx{observe=null;constructor(t){this.parents=new Map(t.map(i=>[i,i])),this.sizes=new Map(t.map(i=>[i,1]))}find(t){const i=this.parents.get(t);return i!==t&&this.parents.set(t,this.find(i)),this.parents.get(t)}union(t,i){let r=this.find(t),l=this.find(i);this.observe?.("roots",{a:t,b:i,x:r,y:l}),r!==l&&(this.sizes.get(r)<this.sizes.get(l)&&([r,l]=[l,r]),this.parents.set(l,r),this.sizes.set(r,this.sizes.get(r)+this.sizes.get(l)),this.observe?.("attached",{root:r,child:l}))}}class ex{observe=null;constructor(t){this.n=2**Math.ceil(Math.log2(t)),this.sum=new Float64Array(this.n*2),this.max=new Float64Array(this.n*2)}set(t,i){let r=this.n+t;for(this.sum[r]=this.max[r]=i,this.observe?.("leaf",{i:r});r>>=1;)this.sum[r]=this.sum[2*r]+this.sum[2*r+1],this.max[r]=Math.max(this.max[2*r],this.max[2*r+1]),this.observe?.("combine",{i:r})}query(t,i){let r=0,l=0;const c=f=>{r+=this.sum[f],l=Math.max(l,this.max[f]),this.observe?.("include",{i:f,sum:r,peak:l})};for(let f=t+this.n,d=i+this.n;f<d;f>>=1,d>>=1)f&1&&c(f++),d&1&&c(--d);return{sum:r,peak:l}}}const Wi=[{id:"west",name:"West End",node:"-2,0",dx:-1,dz:1,rate:135,initial:[7,16,6,5,14,10]},{id:"park",name:"Park Avenue",node:"-1,-2",dx:1,dz:-1,rate:140,initial:[8,12]},{id:"river",name:"Riverside",node:"1,-2",dx:-1,dz:-1,rate:150,initial:[10,15]},{id:"harbor",name:"Harbor Point",node:"2,-1",dx:1,dz:-1,rate:145,initial:[17,9,11]},{id:"east",name:"East Market",node:"2,1",dx:1,dz:-1,rate:135,initial:[5,14,23,4,18]}],Mo=[["Grid","west"],["west","park"],["Grid","river"],["Grid","east"],["east","harbor"]],Kl={"-1,2":"Market Street","-2,1":"Civic Square","0,2":"South Bank","0,-1":"Museum Road","2,0":"Harbor Road","-2,-2":"North Plaza"},ni=s=>s.split(",").map(t=>Number(t)*50),vi=s=>{const[t,i]=ni(s.node);return[t+s.dx*13,i+s.dz*11]},zn=(s,t)=>[s,t].sort().join("|"),Ul=s=>Math.abs(s%2)===1,fy=["-1,2","-1,1","0,1","0,0","0,-1","1,-1","1,-2"],cb=new Set(fy.slice(1).map((s,t)=>zn(fy[t],s))),_i=new Map;for(let s=-3;s<=3;s++)for(let t=-3;t<=3;t++){const i=[s,t].join();_i.set(i,[]);const r=l=>{const c=zn(i,l),f=cb.has(c)?1.2:1.65+Math.abs((s*3+t*7)%4)*.15;_i.get(i).push({to:l,minutes:f,key:c}),_i.get(l).push({to:i,minutes:f,key:c})};t>-3&&r([s,t-1].join()),s>-3&&(s!==2||Ul(t))&&r([s-1,t].join())}for(const s of _i.keys()){const[t,i]=s.split(",").map(Number);Kl[s]??="Junction "+"ABCDEFG"[t+3]+(i+4)}function nx(s,t,i=!1,r){const l=new Map([[s,0]]),c=new Map([[s,0]]),f=[],d=new Map,p=new Vl;for(p.push(0,s),r?.("start",{dist:l,parent:d,frontier:p});p.peek();){const{key:m,value:_}=p.pop();if(r?.("pop",{node:_,cost:m}),!(m>l.get(_))){f.push({node:_,cost:m});for(const g of _i.get(_)){const v=m+(i?1:g.minutes);r?.("try",{node:_,road:g,time:v}),!(t.has(g.key)||v>=(l.get(g.to)??1/0))&&(d.set(g.to,_),c.set(g.to,c.get(_)+g.minutes),l.set(g.to,v),p.push(v,g.to))}r?.("expanded",{node:_,cost:m})}}return m=>{if(!l.has(m))return null;const _=[];for(let v=m;v;v=d.get(v))_.unshift(v);const g=f.slice(1,f.findIndex(v=>v.node===m)+1).map(v=>({from:d.get(v.node),to:v.node,cost:v.cost}));return{nodes:_,times:_.map(v=>c.get(v)),exploration:g,minutes:c.get(m)+.8,km:(_.length-1)*.5+.2}}}const vo=1440,af=s=>s.online?s.ports.filter(t=>!t).length:0,rf=s=>s.online?af(s)?"available":"busy":"offline",ix={Morning:9,Noon:12,Sunset:18,Evening:19},Np=(s,t="Sunset")=>{const i=Math.floor(s+ix[t]*60);return(Math.floor(i/60)%12||12)+":"+String(i%60).padStart(2,"0")+(i%vo>=720?" PM":" AM")};class ua{time=0;speed=1;running=!1;phase="ready";policy="Smart";origin="-1,2";battery=32;vehicles=new Map;events=new Vl;cuts=new Set;closed=new Set;stations=Wi.map(t=>({...t,ports:Array(4).fill(null),queue:new lb,online:!0}));load=new ex(vo);served=0;arrivals=0;demand=!0;follow=!1;light="Sunset";totalWait=0;started=0;energy=0;speedFactor=.4;until=1/0;constructor(){this.power();for(const t of this.stations)for(const i of t.initial)this.arrive(t,i);this.events.push(3,{kind:"arrival"}),this.events.push(1,{kind:"sample"}),this.plan()}get segments(){const t=this.trip?.nodes||[];return[...this.closed,...t.slice(1).map((i,r)=>zn(t[r],i))]}get kw(){return this.stations.reduce((t,i)=>t+(i.online?(4-af(i))*i.rate:0),0)}get progress(){return this.phase==="ready"?0:Math.min(1,(this.time-this.departure)/this.trip.minutes)}get percent(){if(this.phase==="ready")return this.battery;if(this.phase==="done")return 80;const t=this.phase==="charging"?(this.time-this.car.start)*this.trip.station.rate/36:0;return Math.min(80,this.battery-this.trip.km*.3*this.progress+t)}stats(t){const i=Math.floor(this.time)%vo,r=this.load.query(Math.max(0,i-t),i),l=this.load.query(vo-Math.max(0,t-i),vo);return{energy:(r.sum+l.sum)/60,peak:Math.max(r.peak,l.peak)}}power(){this.grid=new tx(["Grid",...this.stations.map(t=>t.id)]);for(const[t,i]of Mo)this.cuts.has(zn(t,i))||this.grid.union(t,i);for(const t of this.stations){const i=this.grid.find(t.id)===this.grid.find("Grid");if(i!==t.online){t.online=i;for(const r of t.ports)r&&(i?this.schedule(t,r,r.remaining):r.remaining=r.end-this.time)}}}estimate(t,i){const r=new Vl;for(const l of t.ports)r.push(l?l.end:this.time);for(const l of t.queue.values())r.push(r.pop().key+this.vehicles.get(l).duration);return Math.max(0,r.peek().key-this.time-i)}plan(t){const i=nx(this.origin,this.closed,this.policy==="Nearest");this.options=[];for(const l of this.stations){const c=i(l.node);if(!l.online||!c||c.km*.3>this.battery)continue;const f=this.estimate(l,c.minutes),d=(80-this.battery+c.km*.3)*36/l.rate;this.options.push({...c,station:l,wait:f,charge:d,total:f+c.minutes+d})}this.options.sort((l,c)=>this.policy==="Nearest"?l.km-c.km:l.total-c.total);const r=["#00ac72","#ffb51b","#ff8b0a","#f65a12","#ec3048"];this.options.forEach((l,c)=>{l.rank=c+1,l.color=r[Math.round(c*4/Math.max(1,this.options.length-1))]}),this.trip=this.options.find(l=>l.station.id===t)||this.options[0]}forecast(t){const i=this.time-this.departure;return i<t.minutes?"Driving":i<t.minutes+t.wait?"Waiting":i<t.total?"Charging":"Finished"}start(){!this.trip||this.phase!=="ready"||(this.phase="driving",this.departure=this.time,this.running=!0,this.events.push(this.time+this.trip.minutes,{kind:"user"}))}schedule(t,i,r){i.end=this.time+r,this.events.push(i.end,{kind:"complete",station:t,car:i})}serve(t){for(;t.queue.size&&af(t);){const i=this.vehicles.get(t.queue.dequeue());i.port=t.ports.indexOf(null),t.ports[i.port]=i,i.start=this.time,this.totalWait+=this.time-i.arrival,this.started++,this.schedule(t,i,i.duration),i===this.car&&(this.phase="charging")}}arrive(t,i,r=!1){const l=r?"EV-01":"EV-"+String(++this.arrivals+1).padStart(2,"0"),c={id:l,arrival:this.time,duration:i};r&&(this.car=c,this.phase="waiting"),this.vehicles.set(l,c),t.queue.enqueue(l),this.serve(t)}handle(t){const{kind:i,station:r,car:l}=t;if(i==="user"&&this.arrive(this.trip.station,this.trip.charge,!0),i==="complete"&&r.online&&l.end===this.time&&r.ports[l.port]===l&&(r.ports[l.port]=null,this.served++,this.vehicles.delete(l.id),this.serve(r),l===this.car&&(this.phase="done",this.running=!1)),i==="arrival"){const c=this.stations.filter(d=>d.online),f=c[(this.arrivals*7+1)%c.length];this.demand&&f&&f.queue.size<8&&this.arrive(f,9+this.arrivals%12),this.events.push(this.time+1.5,{kind:i})}i==="sample"&&(this.load.set((this.time-1)%vo,this.energy*60),this.energy=0,this.events.push(this.time+1,{kind:i}))}step(t){if(!this.running)return;const i=Math.min(this.until,this.time+t*this.speed*this.speedFactor),r=l=>{this.energy+=this.kw*(l-this.time)/60,this.time=l};for(;this.events.peek()?.key<=i;)if(r(this.events.peek().key),this.handle(this.events.pop().value),!this.running)return;r(i),i===this.until&&(this.running=!1)}}const Nm="180",ub=0,hy=1,fb=2,ax=1,rx=2,za=3,Tr=0,ri=1,sa=2,Mr=0,So=1,Up=2,dy=3,py=4,hb=5,ss=100,db=101,pb=102,mb=103,gb=104,vb=200,_b=201,yb=202,xb=203,Lp=204,Op=205,Sb=206,Eb=207,Mb=208,bb=209,Tb=210,Ab=211,wb=212,Rb=213,Cb=214,zp=0,Pp=1,Ip=2,bo=3,Bp=4,Fp=5,Hp=6,kp=7,Um=0,Db=1,Nb=2,br=0,Ub=1,Lb=2,Ob=3,zb=4,Pb=5,Ib=6,Bb=7,sx=300,To=301,Ao=302,Vp=303,Gp=304,uf=306,Gl=1e3,ls=1001,Xp=1002,yi=1003,Fb=1004,bu=1005,oa=1006,qd=1007,cs=1008,fa=1009,ox=1010,lx=1011,Xl=1012,Lm=1013,fs=1014,la=1015,Ql=1016,Om=1017,zm=1018,ql=1020,cx=35902,ux=35899,fx=1021,hx=1022,Xi=1023,Wl=1026,Yl=1027,Pm=1028,Im=1029,dx=1030,Bm=1031,Fm=1033,Qu=33776,Ju=33777,$u=33778,tf=33779,qp=35840,Wp=35841,Yp=35842,jp=35843,Zp=36196,Kp=37492,Qp=37496,Jp=37808,$p=37809,tm=37810,em=37811,nm=37812,im=37813,am=37814,rm=37815,sm=37816,om=37817,lm=37818,cm=37819,um=37820,fm=37821,hm=36492,dm=36494,pm=36495,mm=36283,gm=36284,vm=36285,_m=36286,Hb=3200,kb=3201,px=0,Vb=1,Sr="",ii="srgb",wo="srgb-linear",sf="linear",We="srgb",eo=7680,my=519,Gb=512,Xb=513,qb=514,mx=515,Wb=516,Yb=517,jb=518,Zb=519,gy=35044,vy="300 es",ca=2e3,of=2001;class Co{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[t]===void 0&&(r[t]=[]),r[t].indexOf(i)===-1&&r[t].push(i)}hasEventListener(t,i){const r=this._listeners;return r===void 0?!1:r[t]!==void 0&&r[t].indexOf(i)!==-1}removeEventListener(t,i){const r=this._listeners;if(r===void 0)return;const l=r[t];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(t){const i=this._listeners;if(i===void 0)return;const r=i[t.type];if(r!==void 0){t.target=this;const l=r.slice(0);for(let c=0,f=l.length;c<f;c++)l[c].call(this,t);t.target=null}}}const Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let _y=1234567;const Ol=Math.PI/180,jl=180/Math.PI;function Do(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Fn[s&255]+Fn[s>>8&255]+Fn[s>>16&255]+Fn[s>>24&255]+"-"+Fn[t&255]+Fn[t>>8&255]+"-"+Fn[t>>16&15|64]+Fn[t>>24&255]+"-"+Fn[i&63|128]+Fn[i>>8&255]+"-"+Fn[i>>16&255]+Fn[i>>24&255]+Fn[r&255]+Fn[r>>8&255]+Fn[r>>16&255]+Fn[r>>24&255]).toLowerCase()}function Te(s,t,i){return Math.max(t,Math.min(i,s))}function Hm(s,t){return(s%t+t)%t}function Kb(s,t,i,r,l){return r+(s-t)*(l-r)/(i-t)}function Qb(s,t,i){return s!==t?(i-s)/(t-s):0}function zl(s,t,i){return(1-i)*s+i*t}function Jb(s,t,i,r){return zl(s,t,1-Math.exp(-i*r))}function $b(s,t=1){return t-Math.abs(Hm(s,t*2)-t)}function tT(s,t,i){return s<=t?0:s>=i?1:(s=(s-t)/(i-t),s*s*(3-2*s))}function eT(s,t,i){return s<=t?0:s>=i?1:(s=(s-t)/(i-t),s*s*s*(s*(s*6-15)+10))}function nT(s,t){return s+Math.floor(Math.random()*(t-s+1))}function iT(s,t){return s+Math.random()*(t-s)}function aT(s){return s*(.5-Math.random())}function rT(s){s!==void 0&&(_y=s);let t=_y+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function sT(s){return s*Ol}function oT(s){return s*jl}function lT(s){return(s&s-1)===0&&s!==0}function cT(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function uT(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function fT(s,t,i,r,l){const c=Math.cos,f=Math.sin,d=c(i/2),p=f(i/2),m=c((t+r)/2),_=f((t+r)/2),g=c((t-r)/2),v=f((t-r)/2),y=c((r-t)/2),T=f((r-t)/2);switch(l){case"XYX":s.set(d*_,p*g,p*v,d*m);break;case"YZY":s.set(p*v,d*_,p*g,d*m);break;case"ZXZ":s.set(p*g,p*v,d*_,d*m);break;case"XZX":s.set(d*_,p*T,p*y,d*m);break;case"YXY":s.set(p*y,d*_,p*T,d*m);break;case"ZYZ":s.set(p*T,p*y,d*_,d*m);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function _o(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function jn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const yo={DEG2RAD:Ol,RAD2DEG:jl,generateUUID:Do,clamp:Te,euclideanModulo:Hm,mapLinear:Kb,inverseLerp:Qb,lerp:zl,damp:Jb,pingpong:$b,smoothstep:tT,smootherstep:eT,randInt:nT,randFloat:iT,randFloatSpread:aT,seededRandom:rT,degToRad:sT,radToDeg:oT,isPowerOfTwo:lT,ceilPowerOfTwo:cT,floorPowerOfTwo:uT,setQuaternionFromProperEuler:fT,normalize:jn,denormalize:_o};class fe{constructor(t=0,i=0){fe.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,r=this.y,l=t.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Te(this.x,t.x,i.x),this.y=Te(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=Te(this.x,t,i),this.y=Te(this.y,t,i),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Te(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(t)/i;return Math.acos(Te(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const r=Math.cos(i),l=Math.sin(i),c=this.x-t.x,f=this.y-t.y;return this.x=c*r-f*l+t.x,this.y=c*l+f*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Jl{constructor(t=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=r,this._w=l}static slerpFlat(t,i,r,l,c,f,d){let p=r[l+0],m=r[l+1],_=r[l+2],g=r[l+3];const v=c[f+0],y=c[f+1],T=c[f+2],R=c[f+3];if(d===0){t[i+0]=p,t[i+1]=m,t[i+2]=_,t[i+3]=g;return}if(d===1){t[i+0]=v,t[i+1]=y,t[i+2]=T,t[i+3]=R;return}if(g!==R||p!==v||m!==y||_!==T){let E=1-d;const x=p*v+m*y+_*T+g*R,O=x>=0?1:-1,z=1-x*x;if(z>Number.EPSILON){const H=Math.sqrt(z),B=Math.atan2(H,x*O);E=Math.sin(E*B)/H,d=Math.sin(d*B)/H}const U=d*O;if(p=p*E+v*U,m=m*E+y*U,_=_*E+T*U,g=g*E+R*U,E===1-d){const H=1/Math.sqrt(p*p+m*m+_*_+g*g);p*=H,m*=H,_*=H,g*=H}}t[i]=p,t[i+1]=m,t[i+2]=_,t[i+3]=g}static multiplyQuaternionsFlat(t,i,r,l,c,f){const d=r[l],p=r[l+1],m=r[l+2],_=r[l+3],g=c[f],v=c[f+1],y=c[f+2],T=c[f+3];return t[i]=d*T+_*g+p*y-m*v,t[i+1]=p*T+_*v+m*g-d*y,t[i+2]=m*T+_*y+d*v-p*g,t[i+3]=_*T-d*g-p*v-m*y,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,r,l){return this._x=t,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const r=t._x,l=t._y,c=t._z,f=t._order,d=Math.cos,p=Math.sin,m=d(r/2),_=d(l/2),g=d(c/2),v=p(r/2),y=p(l/2),T=p(c/2);switch(f){case"XYZ":this._x=v*_*g+m*y*T,this._y=m*y*g-v*_*T,this._z=m*_*T+v*y*g,this._w=m*_*g-v*y*T;break;case"YXZ":this._x=v*_*g+m*y*T,this._y=m*y*g-v*_*T,this._z=m*_*T-v*y*g,this._w=m*_*g+v*y*T;break;case"ZXY":this._x=v*_*g-m*y*T,this._y=m*y*g+v*_*T,this._z=m*_*T+v*y*g,this._w=m*_*g-v*y*T;break;case"ZYX":this._x=v*_*g-m*y*T,this._y=m*y*g+v*_*T,this._z=m*_*T-v*y*g,this._w=m*_*g+v*y*T;break;case"YZX":this._x=v*_*g+m*y*T,this._y=m*y*g+v*_*T,this._z=m*_*T-v*y*g,this._w=m*_*g-v*y*T;break;case"XZY":this._x=v*_*g-m*y*T,this._y=m*y*g-v*_*T,this._z=m*_*T+v*y*g,this._w=m*_*g+v*y*T;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+f)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const r=i/2,l=Math.sin(r);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,r=i[0],l=i[4],c=i[8],f=i[1],d=i[5],p=i[9],m=i[2],_=i[6],g=i[10],v=r+d+g;if(v>0){const y=.5/Math.sqrt(v+1);this._w=.25/y,this._x=(_-p)*y,this._y=(c-m)*y,this._z=(f-l)*y}else if(r>d&&r>g){const y=2*Math.sqrt(1+r-d-g);this._w=(_-p)/y,this._x=.25*y,this._y=(l+f)/y,this._z=(c+m)/y}else if(d>g){const y=2*Math.sqrt(1+d-r-g);this._w=(c-m)/y,this._x=(l+f)/y,this._y=.25*y,this._z=(p+_)/y}else{const y=2*Math.sqrt(1+g-r-d);this._w=(f-l)/y,this._x=(c+m)/y,this._y=(p+_)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let r=t.dot(i)+1;return r<1e-8?(r=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=r):(this._x=0,this._y=-t.z,this._z=t.y,this._w=r)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=r),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Te(this.dot(t),-1,1)))}rotateTowards(t,i){const r=this.angleTo(t);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const r=t._x,l=t._y,c=t._z,f=t._w,d=i._x,p=i._y,m=i._z,_=i._w;return this._x=r*_+f*d+l*m-c*p,this._y=l*_+f*p+c*d-r*m,this._z=c*_+f*m+r*p-l*d,this._w=f*_-r*d-l*p-c*m,this._onChangeCallback(),this}slerp(t,i){if(i===0)return this;if(i===1)return this.copy(t);const r=this._x,l=this._y,c=this._z,f=this._w;let d=f*t._w+r*t._x+l*t._y+c*t._z;if(d<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,d=-d):this.copy(t),d>=1)return this._w=f,this._x=r,this._y=l,this._z=c,this;const p=1-d*d;if(p<=Number.EPSILON){const y=1-i;return this._w=y*f+i*this._w,this._x=y*r+i*this._x,this._y=y*l+i*this._y,this._z=y*c+i*this._z,this.normalize(),this}const m=Math.sqrt(p),_=Math.atan2(m,d),g=Math.sin((1-i)*_)/m,v=Math.sin(i*_)/m;return this._w=f*g+this._w*v,this._x=r*g+this._x*v,this._y=l*g+this._y*v,this._z=c*g+this._z*v,this._onChangeCallback(),this}slerpQuaternions(t,i,r){return this.copy(t).slerp(i,r)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),c=Math.sqrt(r);return this.set(l*Math.sin(t),l*Math.cos(t),c*Math.sin(i),c*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class tt{constructor(t=0,i=0,r=0){tt.prototype.isVector3=!0,this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(yy.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(yy.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,r=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[3]*r+c[6]*l,this.y=c[1]*i+c[4]*r+c[7]*l,this.z=c[2]*i+c[5]*r+c[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,r=this.y,l=this.z,c=t.elements,f=1/(c[3]*i+c[7]*r+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*r+c[8]*l+c[12])*f,this.y=(c[1]*i+c[5]*r+c[9]*l+c[13])*f,this.z=(c[2]*i+c[6]*r+c[10]*l+c[14])*f,this}applyQuaternion(t){const i=this.x,r=this.y,l=this.z,c=t.x,f=t.y,d=t.z,p=t.w,m=2*(f*l-d*r),_=2*(d*i-c*l),g=2*(c*r-f*i);return this.x=i+p*m+f*g-d*_,this.y=r+p*_+d*m-c*g,this.z=l+p*g+c*_-f*m,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,r=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[4]*r+c[8]*l,this.y=c[1]*i+c[5]*r+c[9]*l,this.z=c[2]*i+c[6]*r+c[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Te(this.x,t.x,i.x),this.y=Te(this.y,t.y,i.y),this.z=Te(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=Te(this.x,t,i),this.y=Te(this.y,t,i),this.z=Te(this.z,t,i),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Te(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const r=t.x,l=t.y,c=t.z,f=i.x,d=i.y,p=i.z;return this.x=l*p-c*d,this.y=c*f-r*p,this.z=r*d-l*f,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return Wd.copy(this).projectOnVector(t),this.sub(Wd)}reflect(t){return this.sub(Wd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(t)/i;return Math.acos(Te(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,r=this.y-t.y,l=this.z-t.z;return i*i+r*r+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){const l=Math.sin(i)*t;return this.x=l*Math.sin(r),this.y=Math.cos(i)*t,this.z=l*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Wd=new tt,yy=new Jl;class ve{constructor(t,i,r,l,c,f,d,p,m){ve.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,l,c,f,d,p,m)}set(t,i,r,l,c,f,d,p,m){const _=this.elements;return _[0]=t,_[1]=l,_[2]=d,_[3]=i,_[4]=c,_[5]=p,_[6]=r,_[7]=f,_[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const r=t.elements,l=i.elements,c=this.elements,f=r[0],d=r[3],p=r[6],m=r[1],_=r[4],g=r[7],v=r[2],y=r[5],T=r[8],R=l[0],E=l[3],x=l[6],O=l[1],z=l[4],U=l[7],H=l[2],B=l[5],N=l[8];return c[0]=f*R+d*O+p*H,c[3]=f*E+d*z+p*B,c[6]=f*x+d*U+p*N,c[1]=m*R+_*O+g*H,c[4]=m*E+_*z+g*B,c[7]=m*x+_*U+g*N,c[2]=v*R+y*O+T*H,c[5]=v*E+y*z+T*B,c[8]=v*x+y*U+T*N,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],r=t[1],l=t[2],c=t[3],f=t[4],d=t[5],p=t[6],m=t[7],_=t[8];return i*f*_-i*d*m-r*c*_+r*d*p+l*c*m-l*f*p}invert(){const t=this.elements,i=t[0],r=t[1],l=t[2],c=t[3],f=t[4],d=t[5],p=t[6],m=t[7],_=t[8],g=_*f-d*m,v=d*p-_*c,y=m*c-f*p,T=i*g+r*v+l*y;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/T;return t[0]=g*R,t[1]=(l*m-_*r)*R,t[2]=(d*r-l*f)*R,t[3]=v*R,t[4]=(_*i-l*p)*R,t[5]=(l*c-d*i)*R,t[6]=y*R,t[7]=(r*p-m*i)*R,t[8]=(f*i-r*c)*R,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,l,c,f,d){const p=Math.cos(c),m=Math.sin(c);return this.set(r*p,r*m,-r*(p*f+m*d)+f+t,-l*m,l*p,-l*(-m*f+p*d)+d+i,0,0,1),this}scale(t,i){return this.premultiply(Yd.makeScale(t,i)),this}rotate(t){return this.premultiply(Yd.makeRotation(-t)),this}translate(t,i){return this.premultiply(Yd.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,r=t.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){const r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Yd=new ve;function gx(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function lf(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function hT(){const s=lf("canvas");return s.style.display="block",s}const xy={};function Zl(s){s in xy||(xy[s]=!0,console.warn(s))}function dT(s,t,i){return new Promise(function(r,l){function c(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:l();break;case s.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:r()}}setTimeout(c,i)})}const Sy=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ey=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pT(){const s={enabled:!0,workingColorSpace:wo,spaces:{},convert:function(l,c,f){return this.enabled===!1||c===f||!c||!f||(this.spaces[c].transfer===We&&(l.r=Ia(l.r),l.g=Ia(l.g),l.b=Ia(l.b)),this.spaces[c].primaries!==this.spaces[f].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[f].fromXYZ)),this.spaces[f].transfer===We&&(l.r=Eo(l.r),l.g=Eo(l.g),l.b=Eo(l.b))),l},workingToColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},colorSpaceToWorking:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===Sr?sf:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,f){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[f].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,c){return Zl("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(l,c)},toWorkingColorSpace:function(l,c){return Zl("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(l,c)}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[wo]:{primaries:t,whitePoint:r,transfer:sf,toXYZ:Sy,fromXYZ:Ey,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:ii},outputColorSpaceConfig:{drawingBufferColorSpace:ii}},[ii]:{primaries:t,whitePoint:r,transfer:We,toXYZ:Sy,fromXYZ:Ey,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:ii}}}),s}const Pe=pT();function Ia(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Eo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let no;class mT{static getDataURL(t,i="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let r;if(t instanceof HTMLCanvasElement)r=t;else{no===void 0&&(no=lf("canvas")),no.width=t.width,no.height=t.height;const l=no.getContext("2d");t instanceof ImageData?l.putImageData(t,0,0):l.drawImage(t,0,0,t.width,t.height),r=no}return r.toDataURL(i)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=lf("canvas");i.width=t.width,i.height=t.height;const r=i.getContext("2d");r.drawImage(t,0,0,t.width,t.height);const l=r.getImageData(0,0,t.width,t.height),c=l.data;for(let f=0;f<c.length;f++)c[f]=Ia(c[f]/255)*255;return r.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(Ia(i[r]/255)*255):i[r]=Ia(i[r]);return{data:i,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let gT=0;class km{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gT++}),this.uuid=Do(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?t.set(i.videoWidth,i.videoHeight,0):i instanceof VideoFrame?t.set(i.displayHeight,i.displayWidth,0):i!==null?t.set(i.width,i.height,i.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let f=0,d=l.length;f<d;f++)l[f].isDataTexture?c.push(jd(l[f].image)):c.push(jd(l[f]))}else c=jd(l);r.url=c}return i||(t.images[this.uuid]=r),r}}function jd(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?mT.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let vT=0;const Zd=new tt;class Vn extends Co{constructor(t=Vn.DEFAULT_IMAGE,i=Vn.DEFAULT_MAPPING,r=ls,l=ls,c=oa,f=cs,d=Xi,p=fa,m=Vn.DEFAULT_ANISOTROPY,_=Sr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vT++}),this.uuid=Do(),this.name="",this.source=new km(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=c,this.minFilter=f,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=p,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Zd).x}get height(){return this.source.getSize(Zd).y}get depth(){return this.source.getSize(Zd).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const i in t){const r=t[i];if(r===void 0){console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);continue}l&&r&&l.isVector2&&r.isVector2||l&&r&&l.isVector3&&r.isVector3||l&&r&&l.isMatrix3&&r.isMatrix3?l.copy(r):this[i]=r}}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sx)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gl:t.x=t.x-Math.floor(t.x);break;case ls:t.x=t.x<0?0:1;break;case Xp:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gl:t.y=t.y-Math.floor(t.y);break;case ls:t.y=t.y<0?0:1;break;case Xp:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=sx;Vn.DEFAULT_ANISOTROPY=1;class on{constructor(t=0,i=0,r=0,l=1){on.prototype.isVector4=!0,this.x=t,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,l){return this.x=t,this.y=i,this.z=r,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,r=this.y,l=this.z,c=this.w,f=t.elements;return this.x=f[0]*i+f[4]*r+f[8]*l+f[12]*c,this.y=f[1]*i+f[5]*r+f[9]*l+f[13]*c,this.z=f[2]*i+f[6]*r+f[10]*l+f[14]*c,this.w=f[3]*i+f[7]*r+f[11]*l+f[15]*c,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,l,c;const p=t.elements,m=p[0],_=p[4],g=p[8],v=p[1],y=p[5],T=p[9],R=p[2],E=p[6],x=p[10];if(Math.abs(_-v)<.01&&Math.abs(g-R)<.01&&Math.abs(T-E)<.01){if(Math.abs(_+v)<.1&&Math.abs(g+R)<.1&&Math.abs(T+E)<.1&&Math.abs(m+y+x-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const z=(m+1)/2,U=(y+1)/2,H=(x+1)/2,B=(_+v)/4,N=(g+R)/4,I=(T+E)/4;return z>U&&z>H?z<.01?(r=0,l=.707106781,c=.707106781):(r=Math.sqrt(z),l=B/r,c=N/r):U>H?U<.01?(r=.707106781,l=0,c=.707106781):(l=Math.sqrt(U),r=B/l,c=I/l):H<.01?(r=.707106781,l=.707106781,c=0):(c=Math.sqrt(H),r=N/c,l=I/c),this.set(r,l,c,i),this}let O=Math.sqrt((E-T)*(E-T)+(g-R)*(g-R)+(v-_)*(v-_));return Math.abs(O)<.001&&(O=1),this.x=(E-T)/O,this.y=(g-R)/O,this.z=(v-_)/O,this.w=Math.acos((m+y+x-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Te(this.x,t.x,i.x),this.y=Te(this.y,t.y,i.y),this.z=Te(this.z,t.z,i.z),this.w=Te(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=Te(this.x,t,i),this.y=Te(this.y,t,i),this.z=Te(this.z,t,i),this.w=Te(this.w,t,i),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Te(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _T extends Co{constructor(t=1,i=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oa,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=r.depth,this.scissor=new on(0,0,t,i),this.scissorTest=!1,this.viewport=new on(0,0,t,i);const l={width:t,height:i,depth:r.depth},c=new Vn(l);this.textures=[];const f=r.count;for(let d=0;d<f;d++)this.textures[d]=c.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(t={}){const i={minFilter:oa,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(i.mapping=t.mapping),t.wrapS!==void 0&&(i.wrapS=t.wrapS),t.wrapT!==void 0&&(i.wrapT=t.wrapT),t.wrapR!==void 0&&(i.wrapR=t.wrapR),t.magFilter!==void 0&&(i.magFilter=t.magFilter),t.minFilter!==void 0&&(i.minFilter=t.minFilter),t.format!==void 0&&(i.format=t.format),t.type!==void 0&&(i.type=t.type),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(i.colorSpace=t.colorSpace),t.flipY!==void 0&&(i.flipY=t.flipY),t.generateMipmaps!==void 0&&(i.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(i.internalFormat=t.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(i)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,i,r=1){if(this.width!==t||this.height!==i||this.depth!==r){this.width=t,this.height=i,this.depth=r;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=t,this.textures[l].image.height=i,this.textures[l].image.depth=r,this.textures[l].isArrayTexture=this.textures[l].image.depth>1;this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,r=t.textures.length;i<r;i++){this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},t.textures[i].image);this.textures[i].source=new km(l)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ar extends _T{constructor(t=1,i=1,r={}){super(t,i,r),this.isWebGLRenderTarget=!0}}class vx extends Vn{constructor(t=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:r,depth:l},this.magFilter=yi,this.minFilter=yi,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class yT extends Vn{constructor(t=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:r,depth:l},this.magFilter=yi,this.minFilter=yi,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ds{constructor(t=new tt(1/0,1/0,1/0),i=new tt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,r=t.length;i<r;i+=3)this.expandByPoint(Fi.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,r=t.count;i<r;i++)this.expandByPoint(Fi.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,r=t.length;i<r;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const r=Fi.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(r),this.max.copy(t).add(r),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const r=t.geometry;if(r!==void 0){const c=r.getAttribute("position");if(i===!0&&c!==void 0&&t.isInstancedMesh!==!0)for(let f=0,d=c.count;f<d;f++)t.isMesh===!0?t.getVertexPosition(f,Fi):Fi.fromBufferAttribute(c,f),Fi.applyMatrix4(t.matrixWorld),this.expandByPoint(Fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Tu.copy(t.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Tu.copy(r.boundingBox)),Tu.applyMatrix4(t.matrixWorld),this.union(Tu)}const l=t.children;for(let c=0,f=l.length;c<f;c++)this.expandByObject(l[c],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Fi),Fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,r;return t.normal.x>0?(i=t.normal.x*this.min.x,r=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,r=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,r+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,r+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,r+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,r+=t.normal.z*this.min.z),i<=-t.constant&&r>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Al),Au.subVectors(this.max,Al),io.subVectors(t.a,Al),ao.subVectors(t.b,Al),ro.subVectors(t.c,Al),dr.subVectors(ao,io),pr.subVectors(ro,ao),Jr.subVectors(io,ro);let i=[0,-dr.z,dr.y,0,-pr.z,pr.y,0,-Jr.z,Jr.y,dr.z,0,-dr.x,pr.z,0,-pr.x,Jr.z,0,-Jr.x,-dr.y,dr.x,0,-pr.y,pr.x,0,-Jr.y,Jr.x,0];return!Kd(i,io,ao,ro,Au)||(i=[1,0,0,0,1,0,0,0,1],!Kd(i,io,ao,ro,Au))?!1:(wu.crossVectors(dr,pr),i=[wu.x,wu.y,wu.z],Kd(i,io,ao,ro,Au))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Da[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Da[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Da[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Da[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Da[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Da[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Da[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Da[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Da),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Da=[new tt,new tt,new tt,new tt,new tt,new tt,new tt,new tt],Fi=new tt,Tu=new ds,io=new tt,ao=new tt,ro=new tt,dr=new tt,pr=new tt,Jr=new tt,Al=new tt,Au=new tt,wu=new tt,$r=new tt;function Kd(s,t,i,r,l){for(let c=0,f=s.length-3;c<=f;c+=3){$r.fromArray(s,c);const d=l.x*Math.abs($r.x)+l.y*Math.abs($r.y)+l.z*Math.abs($r.z),p=t.dot($r),m=i.dot($r),_=r.dot($r);if(Math.max(-Math.max(p,m,_),Math.min(p,m,_))>d)return!1}return!0}const xT=new ds,wl=new tt,Qd=new tt;class No{constructor(t=new tt,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const r=this.center;i!==void 0?r.copy(i):xT.setFromPoints(t).getCenter(r);let l=0;for(let c=0,f=t.length;c<f;c++)l=Math.max(l,r.distanceToSquared(t[c]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const r=this.center.distanceToSquared(t);return i.copy(t),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wl.subVectors(t,this.center);const i=wl.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(wl,l/r),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(wl.copy(t.center).add(Qd)),this.expandByPoint(wl.copy(t.center).sub(Qd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Na=new tt,Jd=new tt,Ru=new tt,mr=new tt,$d=new tt,Cu=new tt,tp=new tt;class _x{constructor(t=new tt,i=new tt(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Na)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=Na.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(Na.copy(this.origin).addScaledVector(this.direction,i),Na.distanceToSquared(t))}distanceSqToSegment(t,i,r,l){Jd.copy(t).add(i).multiplyScalar(.5),Ru.copy(i).sub(t).normalize(),mr.copy(this.origin).sub(Jd);const c=t.distanceTo(i)*.5,f=-this.direction.dot(Ru),d=mr.dot(this.direction),p=-mr.dot(Ru),m=mr.lengthSq(),_=Math.abs(1-f*f);let g,v,y,T;if(_>0)if(g=f*p-d,v=f*d-p,T=c*_,g>=0)if(v>=-T)if(v<=T){const R=1/_;g*=R,v*=R,y=g*(g+f*v+2*d)+v*(f*g+v+2*p)+m}else v=c,g=Math.max(0,-(f*v+d)),y=-g*g+v*(v+2*p)+m;else v=-c,g=Math.max(0,-(f*v+d)),y=-g*g+v*(v+2*p)+m;else v<=-T?(g=Math.max(0,-(-f*c+d)),v=g>0?-c:Math.min(Math.max(-c,-p),c),y=-g*g+v*(v+2*p)+m):v<=T?(g=0,v=Math.min(Math.max(-c,-p),c),y=v*(v+2*p)+m):(g=Math.max(0,-(f*c+d)),v=g>0?c:Math.min(Math.max(-c,-p),c),y=-g*g+v*(v+2*p)+m);else v=f>0?-c:c,g=Math.max(0,-(f*v+d)),y=-g*g+v*(v+2*p)+m;return r&&r.copy(this.origin).addScaledVector(this.direction,g),l&&l.copy(Jd).addScaledVector(Ru,v),y}intersectSphere(t,i){Na.subVectors(t.center,this.origin);const r=Na.dot(this.direction),l=Na.dot(Na)-r*r,c=t.radius*t.radius;if(l>c)return null;const f=Math.sqrt(c-l),d=r-f,p=r+f;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(t.normal)+t.constant)/i;return r>=0?r:null}intersectPlane(t,i){const r=this.distanceToPlane(t);return r===null?null:this.at(r,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let r,l,c,f,d,p;const m=1/this.direction.x,_=1/this.direction.y,g=1/this.direction.z,v=this.origin;return m>=0?(r=(t.min.x-v.x)*m,l=(t.max.x-v.x)*m):(r=(t.max.x-v.x)*m,l=(t.min.x-v.x)*m),_>=0?(c=(t.min.y-v.y)*_,f=(t.max.y-v.y)*_):(c=(t.max.y-v.y)*_,f=(t.min.y-v.y)*_),r>f||c>l||((c>r||isNaN(r))&&(r=c),(f<l||isNaN(l))&&(l=f),g>=0?(d=(t.min.z-v.z)*g,p=(t.max.z-v.z)*g):(d=(t.max.z-v.z)*g,p=(t.min.z-v.z)*g),r>p||d>l)||((d>r||r!==r)&&(r=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(t){return this.intersectBox(t,Na)!==null}intersectTriangle(t,i,r,l,c){$d.subVectors(i,t),Cu.subVectors(r,t),tp.crossVectors($d,Cu);let f=this.direction.dot(tp),d;if(f>0){if(l)return null;d=1}else if(f<0)d=-1,f=-f;else return null;mr.subVectors(this.origin,t);const p=d*this.direction.dot(Cu.crossVectors(mr,Cu));if(p<0)return null;const m=d*this.direction.dot($d.cross(mr));if(m<0||p+m>f)return null;const _=-d*mr.dot(tp);return _<0?null:this.at(_/f,c)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Je{constructor(t,i,r,l,c,f,d,p,m,_,g,v,y,T,R,E){Je.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,l,c,f,d,p,m,_,g,v,y,T,R,E)}set(t,i,r,l,c,f,d,p,m,_,g,v,y,T,R,E){const x=this.elements;return x[0]=t,x[4]=i,x[8]=r,x[12]=l,x[1]=c,x[5]=f,x[9]=d,x[13]=p,x[2]=m,x[6]=_,x[10]=g,x[14]=v,x[3]=y,x[7]=T,x[11]=R,x[15]=E,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Je().fromArray(this.elements)}copy(t){const i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){const i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){const i=this.elements,r=t.elements,l=1/so.setFromMatrixColumn(t,0).length(),c=1/so.setFromMatrixColumn(t,1).length(),f=1/so.setFromMatrixColumn(t,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*c,i[5]=r[5]*c,i[6]=r[6]*c,i[7]=0,i[8]=r[8]*f,i[9]=r[9]*f,i[10]=r[10]*f,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,r=t.x,l=t.y,c=t.z,f=Math.cos(r),d=Math.sin(r),p=Math.cos(l),m=Math.sin(l),_=Math.cos(c),g=Math.sin(c);if(t.order==="XYZ"){const v=f*_,y=f*g,T=d*_,R=d*g;i[0]=p*_,i[4]=-p*g,i[8]=m,i[1]=y+T*m,i[5]=v-R*m,i[9]=-d*p,i[2]=R-v*m,i[6]=T+y*m,i[10]=f*p}else if(t.order==="YXZ"){const v=p*_,y=p*g,T=m*_,R=m*g;i[0]=v+R*d,i[4]=T*d-y,i[8]=f*m,i[1]=f*g,i[5]=f*_,i[9]=-d,i[2]=y*d-T,i[6]=R+v*d,i[10]=f*p}else if(t.order==="ZXY"){const v=p*_,y=p*g,T=m*_,R=m*g;i[0]=v-R*d,i[4]=-f*g,i[8]=T+y*d,i[1]=y+T*d,i[5]=f*_,i[9]=R-v*d,i[2]=-f*m,i[6]=d,i[10]=f*p}else if(t.order==="ZYX"){const v=f*_,y=f*g,T=d*_,R=d*g;i[0]=p*_,i[4]=T*m-y,i[8]=v*m+R,i[1]=p*g,i[5]=R*m+v,i[9]=y*m-T,i[2]=-m,i[6]=d*p,i[10]=f*p}else if(t.order==="YZX"){const v=f*p,y=f*m,T=d*p,R=d*m;i[0]=p*_,i[4]=R-v*g,i[8]=T*g+y,i[1]=g,i[5]=f*_,i[9]=-d*_,i[2]=-m*_,i[6]=y*g+T,i[10]=v-R*g}else if(t.order==="XZY"){const v=f*p,y=f*m,T=d*p,R=d*m;i[0]=p*_,i[4]=-g,i[8]=m*_,i[1]=v*g+R,i[5]=f*_,i[9]=y*g-T,i[2]=T*g-y,i[6]=d*_,i[10]=R*g+v}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ST,t,ET)}lookAt(t,i,r){const l=this.elements;return mi.subVectors(t,i),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),gr.crossVectors(r,mi),gr.lengthSq()===0&&(Math.abs(r.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),gr.crossVectors(r,mi)),gr.normalize(),Du.crossVectors(mi,gr),l[0]=gr.x,l[4]=Du.x,l[8]=mi.x,l[1]=gr.y,l[5]=Du.y,l[9]=mi.y,l[2]=gr.z,l[6]=Du.z,l[10]=mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const r=t.elements,l=i.elements,c=this.elements,f=r[0],d=r[4],p=r[8],m=r[12],_=r[1],g=r[5],v=r[9],y=r[13],T=r[2],R=r[6],E=r[10],x=r[14],O=r[3],z=r[7],U=r[11],H=r[15],B=l[0],N=l[4],I=l[8],D=l[12],C=l[1],G=l[5],nt=l[9],mt=l[13],_t=l[2],lt=l[6],Y=l[10],ct=l[14],Z=l[3],Tt=l[7],Rt=l[11],Wt=l[15];return c[0]=f*B+d*C+p*_t+m*Z,c[4]=f*N+d*G+p*lt+m*Tt,c[8]=f*I+d*nt+p*Y+m*Rt,c[12]=f*D+d*mt+p*ct+m*Wt,c[1]=_*B+g*C+v*_t+y*Z,c[5]=_*N+g*G+v*lt+y*Tt,c[9]=_*I+g*nt+v*Y+y*Rt,c[13]=_*D+g*mt+v*ct+y*Wt,c[2]=T*B+R*C+E*_t+x*Z,c[6]=T*N+R*G+E*lt+x*Tt,c[10]=T*I+R*nt+E*Y+x*Rt,c[14]=T*D+R*mt+E*ct+x*Wt,c[3]=O*B+z*C+U*_t+H*Z,c[7]=O*N+z*G+U*lt+H*Tt,c[11]=O*I+z*nt+U*Y+H*Rt,c[15]=O*D+z*mt+U*ct+H*Wt,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],r=t[4],l=t[8],c=t[12],f=t[1],d=t[5],p=t[9],m=t[13],_=t[2],g=t[6],v=t[10],y=t[14],T=t[3],R=t[7],E=t[11],x=t[15];return T*(+c*p*g-l*m*g-c*d*v+r*m*v+l*d*y-r*p*y)+R*(+i*p*y-i*m*v+c*f*v-l*f*y+l*m*_-c*p*_)+E*(+i*m*g-i*d*y-c*f*g+r*f*y+c*d*_-r*m*_)+x*(-l*d*_-i*p*g+i*d*v+l*f*g-r*f*v+r*p*_)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=r),this}invert(){const t=this.elements,i=t[0],r=t[1],l=t[2],c=t[3],f=t[4],d=t[5],p=t[6],m=t[7],_=t[8],g=t[9],v=t[10],y=t[11],T=t[12],R=t[13],E=t[14],x=t[15],O=g*E*m-R*v*m+R*p*y-d*E*y-g*p*x+d*v*x,z=T*v*m-_*E*m-T*p*y+f*E*y+_*p*x-f*v*x,U=_*R*m-T*g*m+T*d*y-f*R*y-_*d*x+f*g*x,H=T*g*p-_*R*p-T*d*v+f*R*v+_*d*E-f*g*E,B=i*O+r*z+l*U+c*H;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/B;return t[0]=O*N,t[1]=(R*v*c-g*E*c-R*l*y+r*E*y+g*l*x-r*v*x)*N,t[2]=(d*E*c-R*p*c+R*l*m-r*E*m-d*l*x+r*p*x)*N,t[3]=(g*p*c-d*v*c-g*l*m+r*v*m+d*l*y-r*p*y)*N,t[4]=z*N,t[5]=(_*E*c-T*v*c+T*l*y-i*E*y-_*l*x+i*v*x)*N,t[6]=(T*p*c-f*E*c-T*l*m+i*E*m+f*l*x-i*p*x)*N,t[7]=(f*v*c-_*p*c+_*l*m-i*v*m-f*l*y+i*p*y)*N,t[8]=U*N,t[9]=(T*g*c-_*R*c-T*r*y+i*R*y+_*r*x-i*g*x)*N,t[10]=(f*R*c-T*d*c+T*r*m-i*R*m-f*r*x+i*d*x)*N,t[11]=(_*d*c-f*g*c-_*r*m+i*g*m+f*r*y-i*d*y)*N,t[12]=H*N,t[13]=(_*R*l-T*g*l+T*r*v-i*R*v-_*r*E+i*g*E)*N,t[14]=(T*d*l-f*R*l-T*r*p+i*R*p+f*r*E-i*d*E)*N,t[15]=(f*g*l-_*d*l+_*r*p-i*g*p-f*r*v+i*d*v)*N,this}scale(t){const i=this.elements,r=t.x,l=t.y,c=t.z;return i[0]*=r,i[4]*=l,i[8]*=c,i[1]*=r,i[5]*=l,i[9]*=c,i[2]*=r,i[6]*=l,i[10]*=c,i[3]*=r,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const r=Math.cos(i),l=Math.sin(i),c=1-r,f=t.x,d=t.y,p=t.z,m=c*f,_=c*d;return this.set(m*f+r,m*d-l*p,m*p+l*d,0,m*d+l*p,_*d+r,_*p-l*f,0,m*p-l*d,_*p+l*f,c*p*p+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,l,c,f){return this.set(1,r,c,0,t,1,f,0,i,l,1,0,0,0,0,1),this}compose(t,i,r){const l=this.elements,c=i._x,f=i._y,d=i._z,p=i._w,m=c+c,_=f+f,g=d+d,v=c*m,y=c*_,T=c*g,R=f*_,E=f*g,x=d*g,O=p*m,z=p*_,U=p*g,H=r.x,B=r.y,N=r.z;return l[0]=(1-(R+x))*H,l[1]=(y+U)*H,l[2]=(T-z)*H,l[3]=0,l[4]=(y-U)*B,l[5]=(1-(v+x))*B,l[6]=(E+O)*B,l[7]=0,l[8]=(T+z)*N,l[9]=(E-O)*N,l[10]=(1-(v+R))*N,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,r){const l=this.elements;let c=so.set(l[0],l[1],l[2]).length();const f=so.set(l[4],l[5],l[6]).length(),d=so.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),t.x=l[12],t.y=l[13],t.z=l[14],Hi.copy(this);const m=1/c,_=1/f,g=1/d;return Hi.elements[0]*=m,Hi.elements[1]*=m,Hi.elements[2]*=m,Hi.elements[4]*=_,Hi.elements[5]*=_,Hi.elements[6]*=_,Hi.elements[8]*=g,Hi.elements[9]*=g,Hi.elements[10]*=g,i.setFromRotationMatrix(Hi),r.x=c,r.y=f,r.z=d,this}makePerspective(t,i,r,l,c,f,d=ca,p=!1){const m=this.elements,_=2*c/(i-t),g=2*c/(r-l),v=(i+t)/(i-t),y=(r+l)/(r-l);let T,R;if(p)T=c/(f-c),R=f*c/(f-c);else if(d===ca)T=-(f+c)/(f-c),R=-2*f*c/(f-c);else if(d===of)T=-f/(f-c),R=-f*c/(f-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=_,m[4]=0,m[8]=v,m[12]=0,m[1]=0,m[5]=g,m[9]=y,m[13]=0,m[2]=0,m[6]=0,m[10]=T,m[14]=R,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(t,i,r,l,c,f,d=ca,p=!1){const m=this.elements,_=2/(i-t),g=2/(r-l),v=-(i+t)/(i-t),y=-(r+l)/(r-l);let T,R;if(p)T=1/(f-c),R=f/(f-c);else if(d===ca)T=-2/(f-c),R=-(f+c)/(f-c);else if(d===of)T=-1/(f-c),R=-c/(f-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=_,m[4]=0,m[8]=0,m[12]=v,m[1]=0,m[5]=g,m[9]=0,m[13]=y,m[2]=0,m[6]=0,m[10]=T,m[14]=R,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(t){const i=this.elements,r=t.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){const r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}}const so=new tt,Hi=new Je,ST=new tt(0,0,0),ET=new tt(1,1,1),gr=new tt,Du=new tt,mi=new tt,My=new Je,by=new Jl;class ha{constructor(t=0,i=0,r=0,l=ha.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,l=this._order){return this._x=t,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){const l=t.elements,c=l[0],f=l[4],d=l[8],p=l[1],m=l[5],_=l[9],g=l[2],v=l[6],y=l[10];switch(i){case"XYZ":this._y=Math.asin(Te(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-_,y),this._z=Math.atan2(-f,c)):(this._x=Math.atan2(v,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(d,y),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-g,c),this._z=0);break;case"ZXY":this._x=Math.asin(Te(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-g,y),this._z=Math.atan2(-f,m)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-Te(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(v,y),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-f,m));break;case"YZX":this._z=Math.asin(Te(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-_,m),this._y=Math.atan2(-g,c)):(this._x=0,this._y=Math.atan2(d,y));break;case"XZY":this._z=Math.asin(-Te(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(v,m),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-_,y),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return My.makeRotationFromQuaternion(t),this.setFromRotationMatrix(My,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return by.setFromEuler(this),this.setFromQuaternion(by,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ha.DEFAULT_ORDER="XYZ";class yx{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let MT=0;const Ty=new tt,oo=new Jl,Ua=new Je,Nu=new tt,Rl=new tt,bT=new tt,TT=new Jl,Ay=new tt(1,0,0),wy=new tt(0,1,0),Ry=new tt(0,0,1),Cy={type:"added"},AT={type:"removed"},lo={type:"childadded",child:null},ep={type:"childremoved",child:null};class yn extends Co{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:MT++}),this.uuid=Do(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yn.DEFAULT_UP.clone();const t=new tt,i=new ha,r=new Jl,l=new tt(1,1,1);function c(){r.setFromEuler(i,!1)}function f(){i.setFromQuaternion(r,void 0,!1)}i._onChange(c),r._onChange(f),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Je},normalMatrix:{value:new ve}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=yn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return oo.setFromAxisAngle(t,i),this.quaternion.multiply(oo),this}rotateOnWorldAxis(t,i){return oo.setFromAxisAngle(t,i),this.quaternion.premultiply(oo),this}rotateX(t){return this.rotateOnAxis(Ay,t)}rotateY(t){return this.rotateOnAxis(wy,t)}rotateZ(t){return this.rotateOnAxis(Ry,t)}translateOnAxis(t,i){return Ty.copy(t).applyQuaternion(this.quaternion),this.position.add(Ty.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Ay,t)}translateY(t){return this.translateOnAxis(wy,t)}translateZ(t){return this.translateOnAxis(Ry,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ua.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?Nu.copy(t):Nu.set(t,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),Rl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ua.lookAt(Rl,Nu,this.up):Ua.lookAt(Nu,Rl,this.up),this.quaternion.setFromRotationMatrix(Ua),l&&(Ua.extractRotation(l.matrixWorld),oo.setFromRotationMatrix(Ua),this.quaternion.premultiply(oo.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cy),lo.child=t,this.dispatchEvent(lo),lo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(AT),ep.child=t,this.dispatchEvent(ep),ep.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ua.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ua.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ua),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cy),lo.child=t,this.dispatchEvent(lo),lo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const f=this.children[r].getObjectByProperty(t,i);if(f!==void 0)return f}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);const l=this.children;for(let c=0,f=l.length;c<f;c++)l[c].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rl,t,bT),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rl,TT,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i){const r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,f=l.length;c<f;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(t){const i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(d=>({...d})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(t),l.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function c(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(t)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(t.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let m=0,_=p.length;m<_;m++){const g=p[m];c(t.shapes,g)}else c(t.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,m=this.material.length;p<m;p++)d.push(c(t.materials,this.material[p]));l.material=d}else l.material=c(t.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(c(t.animations,p))}}if(i){const d=f(t.geometries),p=f(t.materials),m=f(t.textures),_=f(t.images),g=f(t.shapes),v=f(t.skeletons),y=f(t.animations),T=f(t.nodes);d.length>0&&(r.geometries=d),p.length>0&&(r.materials=p),m.length>0&&(r.textures=m),_.length>0&&(r.images=_),g.length>0&&(r.shapes=g),v.length>0&&(r.skeletons=v),y.length>0&&(r.animations=y),T.length>0&&(r.nodes=T)}return r.object=l,r;function f(d){const p=[];for(const m in d){const _=d[m];delete _.metadata,p.push(_)}return p}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){const l=t.children[r];this.add(l.clone())}return this}}yn.DEFAULT_UP=new tt(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ki=new tt,La=new tt,np=new tt,Oa=new tt,co=new tt,uo=new tt,Dy=new tt,ip=new tt,ap=new tt,rp=new tt,sp=new on,op=new on,lp=new on;class Gi{constructor(t=new tt,i=new tt,r=new tt){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,l){l.subVectors(r,i),ki.subVectors(t,i),l.cross(ki);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(t,i,r,l,c){ki.subVectors(l,i),La.subVectors(r,i),np.subVectors(t,i);const f=ki.dot(ki),d=ki.dot(La),p=ki.dot(np),m=La.dot(La),_=La.dot(np),g=f*m-d*d;if(g===0)return c.set(0,0,0),null;const v=1/g,y=(m*p-d*_)*v,T=(f*_-d*p)*v;return c.set(1-y-T,T,y)}static containsPoint(t,i,r,l){return this.getBarycoord(t,i,r,l,Oa)===null?!1:Oa.x>=0&&Oa.y>=0&&Oa.x+Oa.y<=1}static getInterpolation(t,i,r,l,c,f,d,p){return this.getBarycoord(t,i,r,l,Oa)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,Oa.x),p.addScaledVector(f,Oa.y),p.addScaledVector(d,Oa.z),p)}static getInterpolatedAttribute(t,i,r,l,c,f){return sp.setScalar(0),op.setScalar(0),lp.setScalar(0),sp.fromBufferAttribute(t,i),op.fromBufferAttribute(t,r),lp.fromBufferAttribute(t,l),f.setScalar(0),f.addScaledVector(sp,c.x),f.addScaledVector(op,c.y),f.addScaledVector(lp,c.z),f}static isFrontFacing(t,i,r,l){return ki.subVectors(r,i),La.subVectors(t,i),ki.cross(La).dot(l)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,l){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,r,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ki.subVectors(this.c,this.b),La.subVectors(this.a,this.b),ki.cross(La).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Gi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Gi.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,l,c){return Gi.getInterpolation(t,this.a,this.b,this.c,i,r,l,c)}containsPoint(t){return Gi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Gi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const r=this.a,l=this.b,c=this.c;let f,d;co.subVectors(l,r),uo.subVectors(c,r),ip.subVectors(t,r);const p=co.dot(ip),m=uo.dot(ip);if(p<=0&&m<=0)return i.copy(r);ap.subVectors(t,l);const _=co.dot(ap),g=uo.dot(ap);if(_>=0&&g<=_)return i.copy(l);const v=p*g-_*m;if(v<=0&&p>=0&&_<=0)return f=p/(p-_),i.copy(r).addScaledVector(co,f);rp.subVectors(t,c);const y=co.dot(rp),T=uo.dot(rp);if(T>=0&&y<=T)return i.copy(c);const R=y*m-p*T;if(R<=0&&m>=0&&T<=0)return d=m/(m-T),i.copy(r).addScaledVector(uo,d);const E=_*T-y*g;if(E<=0&&g-_>=0&&y-T>=0)return Dy.subVectors(c,l),d=(g-_)/(g-_+(y-T)),i.copy(l).addScaledVector(Dy,d);const x=1/(E+R+v);return f=R*x,d=v*x,i.copy(r).addScaledVector(co,f).addScaledVector(uo,d)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const xx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vr={h:0,s:0,l:0},Uu={h:0,s:0,l:0};function cp(s,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?s+(t-s)*6*i:i<1/2?t:i<2/3?s+(t-s)*6*(2/3-i):s}class ye{constructor(t,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,r)}set(t,i,r){if(i===void 0&&r===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,r);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=ii){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Pe.colorSpaceToWorking(this,i),this}setRGB(t,i,r,l=Pe.workingColorSpace){return this.r=t,this.g=i,this.b=r,Pe.colorSpaceToWorking(this,l),this}setHSL(t,i,r,l=Pe.workingColorSpace){if(t=Hm(t,1),i=Te(i,0,1),r=Te(r,0,1),i===0)this.r=this.g=this.b=r;else{const c=r<=.5?r*(1+i):r+i-r*i,f=2*r-c;this.r=cp(f,c,t+1/3),this.g=cp(f,c,t),this.b=cp(f,c,t-1/3)}return Pe.colorSpaceToWorking(this,l),this}setStyle(t,i=ii){function r(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let c;const f=l[1],d=l[2];switch(f){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const c=l[1],f=c.length;if(f===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(f===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=ii){const r=xx[t.toLowerCase()];return r!==void 0?this.setHex(r,i):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ia(t.r),this.g=Ia(t.g),this.b=Ia(t.b),this}copyLinearToSRGB(t){return this.r=Eo(t.r),this.g=Eo(t.g),this.b=Eo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ii){return Pe.workingToColorSpace(Hn.copy(this),t),Math.round(Te(Hn.r*255,0,255))*65536+Math.round(Te(Hn.g*255,0,255))*256+Math.round(Te(Hn.b*255,0,255))}getHexString(t=ii){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Pe.workingColorSpace){Pe.workingToColorSpace(Hn.copy(this),i);const r=Hn.r,l=Hn.g,c=Hn.b,f=Math.max(r,l,c),d=Math.min(r,l,c);let p,m;const _=(d+f)/2;if(d===f)p=0,m=0;else{const g=f-d;switch(m=_<=.5?g/(f+d):g/(2-f-d),f){case r:p=(l-c)/g+(l<c?6:0);break;case l:p=(c-r)/g+2;break;case c:p=(r-l)/g+4;break}p/=6}return t.h=p,t.s=m,t.l=_,t}getRGB(t,i=Pe.workingColorSpace){return Pe.workingToColorSpace(Hn.copy(this),i),t.r=Hn.r,t.g=Hn.g,t.b=Hn.b,t}getStyle(t=ii){Pe.workingToColorSpace(Hn.copy(this),t);const i=Hn.r,r=Hn.g,l=Hn.b;return t!==ii?`color(${t} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(t,i,r){return this.getHSL(vr),this.setHSL(vr.h+t,vr.s+i,vr.l+r)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,r){return this.r=t.r+(i.r-t.r)*r,this.g=t.g+(i.g-t.g)*r,this.b=t.b+(i.b-t.b)*r,this}lerpHSL(t,i){this.getHSL(vr),t.getHSL(Uu);const r=zl(vr.h,Uu.h,i),l=zl(vr.s,Uu.s,i),c=zl(vr.l,Uu.l,i);return this.setHSL(r,l,c),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,r=this.g,l=this.b,c=t.elements;return this.r=c[0]*i+c[3]*r+c[6]*l,this.g=c[1]*i+c[4]*r+c[7]*l,this.b=c[2]*i+c[5]*r+c[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Hn=new ye;ye.NAMES=xx;let wT=0;class Uo extends Co{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wT++}),this.uuid=Do(),this.name="",this.type="Material",this.blending=So,this.side=Tr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lp,this.blendDst=Op,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=bo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=my,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=eo,this.stencilZFail=eo,this.stencilZPass=eo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const r=t[i];if(r===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(t).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(t).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(t).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(t).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(t).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==So&&(r.blending=this.blending),this.side!==Tr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Lp&&(r.blendSrc=this.blendSrc),this.blendDst!==Op&&(r.blendDst=this.blendDst),this.blendEquation!==ss&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==bo&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==my&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==eo&&(r.stencilFail=this.stencilFail),this.stencilZFail!==eo&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==eo&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(c){const f=[];for(const d in c){const p=c[d];delete p.metadata,f.push(p)}return f}if(i){const c=l(t.textures),f=l(t.images);c.length>0&&(r.textures=c),f.length>0&&(r.images=f)}return r}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let c=0;c!==l;++c)r[c]=i[c].clone()}return this.clippingPlanes=r,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Er extends Uo{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ha,this.combine=Um,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const pn=new tt,Lu=new fe;let RT=0;class qi{constructor(t,i,r=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:RT++}),this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=r,this.usage=gy,this.updateRanges=[],this.gpuType=la,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,i,r){t*=this.itemSize,r*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[t+l]=i.array[r+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)Lu.fromBufferAttribute(this,i),Lu.applyMatrix3(t),this.setXY(i,Lu.x,Lu.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)pn.fromBufferAttribute(this,i),pn.applyMatrix3(t),this.setXYZ(i,pn.x,pn.y,pn.z);return this}applyMatrix4(t){for(let i=0,r=this.count;i<r;i++)pn.fromBufferAttribute(this,i),pn.applyMatrix4(t),this.setXYZ(i,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)pn.fromBufferAttribute(this,i),pn.applyNormalMatrix(t),this.setXYZ(i,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)pn.fromBufferAttribute(this,i),pn.transformDirection(t),this.setXYZ(i,pn.x,pn.y,pn.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let r=this.array[t*this.itemSize+i];return this.normalized&&(r=_o(r,this.array)),r}setComponent(t,i,r){return this.normalized&&(r=jn(r,this.array)),this.array[t*this.itemSize+i]=r,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=_o(i,this.array)),i}setX(t,i){return this.normalized&&(i=jn(i,this.array)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=_o(i,this.array)),i}setY(t,i){return this.normalized&&(i=jn(i,this.array)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=_o(i,this.array)),i}setZ(t,i){return this.normalized&&(i=jn(i,this.array)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=_o(i,this.array)),i}setW(t,i){return this.normalized&&(i=jn(i,this.array)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,r){return t*=this.itemSize,this.normalized&&(i=jn(i,this.array),r=jn(r,this.array)),this.array[t+0]=i,this.array[t+1]=r,this}setXYZ(t,i,r,l){return t*=this.itemSize,this.normalized&&(i=jn(i,this.array),r=jn(r,this.array),l=jn(l,this.array)),this.array[t+0]=i,this.array[t+1]=r,this.array[t+2]=l,this}setXYZW(t,i,r,l,c){return t*=this.itemSize,this.normalized&&(i=jn(i,this.array),r=jn(r,this.array),l=jn(l,this.array),c=jn(c,this.array)),this.array[t+0]=i,this.array[t+1]=r,this.array[t+2]=l,this.array[t+3]=c,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==gy&&(t.usage=this.usage),t}}class Sx extends qi{constructor(t,i,r){super(new Uint16Array(t),i,r)}}class Ex extends qi{constructor(t,i,r){super(new Uint32Array(t),i,r)}}class mn extends qi{constructor(t,i,r){super(new Float32Array(t),i,r)}}let CT=0;const Ni=new Je,up=new yn,fo=new tt,gi=new ds,Cl=new ds,Tn=new tt;class xi extends Co{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:CT++}),this.uuid=Do(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gx(t)?Ex:Sx)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const c=new ve().getNormalMatrix(t);r.applyNormalMatrix(c),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ni.makeRotationFromQuaternion(t),this.applyMatrix4(Ni),this}rotateX(t){return Ni.makeRotationX(t),this.applyMatrix4(Ni),this}rotateY(t){return Ni.makeRotationY(t),this.applyMatrix4(Ni),this}rotateZ(t){return Ni.makeRotationZ(t),this.applyMatrix4(Ni),this}translate(t,i,r){return Ni.makeTranslation(t,i,r),this.applyMatrix4(Ni),this}scale(t,i,r){return Ni.makeScale(t,i,r),this.applyMatrix4(Ni),this}lookAt(t){return up.lookAt(t),up.updateMatrix(),this.applyMatrix4(up.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fo).negate(),this.translate(fo.x,fo.y,fo.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let l=0,c=t.length;l<c;l++){const f=t[l];r.push(f.x,f.y,f.z||0)}this.setAttribute("position",new mn(r,3))}else{const r=Math.min(t.length,i.count);for(let l=0;l<r;l++){const c=t[l];i.setXYZ(l,c.x,c.y,c.z||0)}t.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ds);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new tt(-1/0,-1/0,-1/0),new tt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,l=i.length;r<l;r++){const c=i[r];gi.setFromBufferAttribute(c),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,gi.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new No);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new tt,1/0);return}if(t){const r=this.boundingSphere.center;if(gi.setFromBufferAttribute(t),i)for(let c=0,f=i.length;c<f;c++){const d=i[c];Cl.setFromBufferAttribute(d),this.morphTargetsRelative?(Tn.addVectors(gi.min,Cl.min),gi.expandByPoint(Tn),Tn.addVectors(gi.max,Cl.max),gi.expandByPoint(Tn)):(gi.expandByPoint(Cl.min),gi.expandByPoint(Cl.max))}gi.getCenter(r);let l=0;for(let c=0,f=t.count;c<f;c++)Tn.fromBufferAttribute(t,c),l=Math.max(l,r.distanceToSquared(Tn));if(i)for(let c=0,f=i.length;c<f;c++){const d=i[c],p=this.morphTargetsRelative;for(let m=0,_=d.count;m<_;m++)Tn.fromBufferAttribute(d,m),p&&(fo.fromBufferAttribute(t,m),Tn.add(fo)),l=Math.max(l,r.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qi(new Float32Array(4*r.count),4));const f=this.getAttribute("tangent"),d=[],p=[];for(let I=0;I<r.count;I++)d[I]=new tt,p[I]=new tt;const m=new tt,_=new tt,g=new tt,v=new fe,y=new fe,T=new fe,R=new tt,E=new tt;function x(I,D,C){m.fromBufferAttribute(r,I),_.fromBufferAttribute(r,D),g.fromBufferAttribute(r,C),v.fromBufferAttribute(c,I),y.fromBufferAttribute(c,D),T.fromBufferAttribute(c,C),_.sub(m),g.sub(m),y.sub(v),T.sub(v);const G=1/(y.x*T.y-T.x*y.y);isFinite(G)&&(R.copy(_).multiplyScalar(T.y).addScaledVector(g,-y.y).multiplyScalar(G),E.copy(g).multiplyScalar(y.x).addScaledVector(_,-T.x).multiplyScalar(G),d[I].add(R),d[D].add(R),d[C].add(R),p[I].add(E),p[D].add(E),p[C].add(E))}let O=this.groups;O.length===0&&(O=[{start:0,count:t.count}]);for(let I=0,D=O.length;I<D;++I){const C=O[I],G=C.start,nt=C.count;for(let mt=G,_t=G+nt;mt<_t;mt+=3)x(t.getX(mt+0),t.getX(mt+1),t.getX(mt+2))}const z=new tt,U=new tt,H=new tt,B=new tt;function N(I){H.fromBufferAttribute(l,I),B.copy(H);const D=d[I];z.copy(D),z.sub(H.multiplyScalar(H.dot(D))).normalize(),U.crossVectors(B,D);const G=U.dot(p[I])<0?-1:1;f.setXYZW(I,z.x,z.y,z.z,G)}for(let I=0,D=O.length;I<D;++I){const C=O[I],G=C.start,nt=C.count;for(let mt=G,_t=G+nt;mt<_t;mt+=3)N(t.getX(mt+0)),N(t.getX(mt+1)),N(t.getX(mt+2))}}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new qi(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let v=0,y=r.count;v<y;v++)r.setXYZ(v,0,0,0);const l=new tt,c=new tt,f=new tt,d=new tt,p=new tt,m=new tt,_=new tt,g=new tt;if(t)for(let v=0,y=t.count;v<y;v+=3){const T=t.getX(v+0),R=t.getX(v+1),E=t.getX(v+2);l.fromBufferAttribute(i,T),c.fromBufferAttribute(i,R),f.fromBufferAttribute(i,E),_.subVectors(f,c),g.subVectors(l,c),_.cross(g),d.fromBufferAttribute(r,T),p.fromBufferAttribute(r,R),m.fromBufferAttribute(r,E),d.add(_),p.add(_),m.add(_),r.setXYZ(T,d.x,d.y,d.z),r.setXYZ(R,p.x,p.y,p.z),r.setXYZ(E,m.x,m.y,m.z)}else for(let v=0,y=i.count;v<y;v+=3)l.fromBufferAttribute(i,v+0),c.fromBufferAttribute(i,v+1),f.fromBufferAttribute(i,v+2),_.subVectors(f,c),g.subVectors(l,c),_.cross(g),r.setXYZ(v+0,_.x,_.y,_.z),r.setXYZ(v+1,_.x,_.y,_.z),r.setXYZ(v+2,_.x,_.y,_.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)Tn.fromBufferAttribute(t,i),Tn.normalize(),t.setXYZ(i,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function t(d,p){const m=d.array,_=d.itemSize,g=d.normalized,v=new m.constructor(p.length*_);let y=0,T=0;for(let R=0,E=p.length;R<E;R++){d.isInterleavedBufferAttribute?y=p[R]*d.data.stride+d.offset:y=p[R]*_;for(let x=0;x<_;x++)v[T++]=m[y++]}return new qi(v,_,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new xi,r=this.index.array,l=this.attributes;for(const d in l){const p=l[d],m=t(p,r);i.setAttribute(d,m)}const c=this.morphAttributes;for(const d in c){const p=[],m=c[d];for(let _=0,g=m.length;_<g;_++){const v=m[_],y=t(v,r);p.push(y)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const f=this.groups;for(let d=0,p=f.length;d<p;d++){const m=f[d];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(t[m]=p[m]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const p in r){const m=r[p];t.data.attributes[p]=m.toJSON(t.data)}const l={};let c=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],_=[];for(let g=0,v=m.length;g<v;g++){const y=m[g];_.push(y.toJSON(t.data))}_.length>0&&(l[p]=_,c=!0)}c&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const f=this.groups;f.length>0&&(t.data.groups=JSON.parse(JSON.stringify(f)));const d=this.boundingSphere;return d!==null&&(t.data.boundingSphere=d.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const r=t.index;r!==null&&this.setIndex(r.clone());const l=t.attributes;for(const m in l){const _=l[m];this.setAttribute(m,_.clone(i))}const c=t.morphAttributes;for(const m in c){const _=[],g=c[m];for(let v=0,y=g.length;v<y;v++)_.push(g[v].clone(i));this.morphAttributes[m]=_}this.morphTargetsRelative=t.morphTargetsRelative;const f=t.groups;for(let m=0,_=f.length;m<_;m++){const g=f[m];this.addGroup(g.start,g.count,g.materialIndex)}const d=t.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=t.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ny=new Je,ts=new _x,Ou=new No,Uy=new tt,zu=new tt,Pu=new tt,Iu=new tt,fp=new tt,Bu=new tt,Ly=new tt,Fu=new tt;class An extends yn{constructor(t=new xi,i=new Er){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=l.length;c<f;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(t,i){const r=this.geometry,l=r.attributes.position,c=r.morphAttributes.position,f=r.morphTargetsRelative;i.fromBufferAttribute(l,t);const d=this.morphTargetInfluences;if(c&&d){Bu.set(0,0,0);for(let p=0,m=c.length;p<m;p++){const _=d[p],g=c[p];_!==0&&(fp.fromBufferAttribute(g,t),f?Bu.addScaledVector(fp,_):Bu.addScaledVector(fp.sub(i),_))}i.add(Bu)}return i}raycast(t,i){const r=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Ou.copy(r.boundingSphere),Ou.applyMatrix4(c),ts.copy(t.ray).recast(t.near),!(Ou.containsPoint(ts.origin)===!1&&(ts.intersectSphere(Ou,Uy)===null||ts.origin.distanceToSquared(Uy)>(t.far-t.near)**2))&&(Ny.copy(c).invert(),ts.copy(t.ray).applyMatrix4(Ny),!(r.boundingBox!==null&&ts.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(t,i,ts)))}_computeIntersections(t,i,r){let l;const c=this.geometry,f=this.material,d=c.index,p=c.attributes.position,m=c.attributes.uv,_=c.attributes.uv1,g=c.attributes.normal,v=c.groups,y=c.drawRange;if(d!==null)if(Array.isArray(f))for(let T=0,R=v.length;T<R;T++){const E=v[T],x=f[E.materialIndex],O=Math.max(E.start,y.start),z=Math.min(d.count,Math.min(E.start+E.count,y.start+y.count));for(let U=O,H=z;U<H;U+=3){const B=d.getX(U),N=d.getX(U+1),I=d.getX(U+2);l=Hu(this,x,t,r,m,_,g,B,N,I),l&&(l.faceIndex=Math.floor(U/3),l.face.materialIndex=E.materialIndex,i.push(l))}}else{const T=Math.max(0,y.start),R=Math.min(d.count,y.start+y.count);for(let E=T,x=R;E<x;E+=3){const O=d.getX(E),z=d.getX(E+1),U=d.getX(E+2);l=Hu(this,f,t,r,m,_,g,O,z,U),l&&(l.faceIndex=Math.floor(E/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(f))for(let T=0,R=v.length;T<R;T++){const E=v[T],x=f[E.materialIndex],O=Math.max(E.start,y.start),z=Math.min(p.count,Math.min(E.start+E.count,y.start+y.count));for(let U=O,H=z;U<H;U+=3){const B=U,N=U+1,I=U+2;l=Hu(this,x,t,r,m,_,g,B,N,I),l&&(l.faceIndex=Math.floor(U/3),l.face.materialIndex=E.materialIndex,i.push(l))}}else{const T=Math.max(0,y.start),R=Math.min(p.count,y.start+y.count);for(let E=T,x=R;E<x;E+=3){const O=E,z=E+1,U=E+2;l=Hu(this,f,t,r,m,_,g,O,z,U),l&&(l.faceIndex=Math.floor(E/3),i.push(l))}}}}function DT(s,t,i,r,l,c,f,d){let p;if(t.side===ri?p=r.intersectTriangle(f,c,l,!0,d):p=r.intersectTriangle(l,c,f,t.side===Tr,d),p===null)return null;Fu.copy(d),Fu.applyMatrix4(s.matrixWorld);const m=i.ray.origin.distanceTo(Fu);return m<i.near||m>i.far?null:{distance:m,point:Fu.clone(),object:s}}function Hu(s,t,i,r,l,c,f,d,p,m){s.getVertexPosition(d,zu),s.getVertexPosition(p,Pu),s.getVertexPosition(m,Iu);const _=DT(s,t,i,r,zu,Pu,Iu,Ly);if(_){const g=new tt;Gi.getBarycoord(Ly,zu,Pu,Iu,g),l&&(_.uv=Gi.getInterpolatedAttribute(l,d,p,m,g,new fe)),c&&(_.uv1=Gi.getInterpolatedAttribute(c,d,p,m,g,new fe)),f&&(_.normal=Gi.getInterpolatedAttribute(f,d,p,m,g,new tt),_.normal.dot(r.direction)>0&&_.normal.multiplyScalar(-1));const v={a:d,b:p,c:m,normal:new tt,materialIndex:0};Gi.getNormal(zu,Pu,Iu,v.normal),_.face=v,_.barycoord=g}return _}class $l extends xi{constructor(t=1,i=1,r=1,l=1,c=1,f=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:l,heightSegments:c,depthSegments:f};const d=this;l=Math.floor(l),c=Math.floor(c),f=Math.floor(f);const p=[],m=[],_=[],g=[];let v=0,y=0;T("z","y","x",-1,-1,r,i,t,f,c,0),T("z","y","x",1,-1,r,i,-t,f,c,1),T("x","z","y",1,1,t,r,i,l,f,2),T("x","z","y",1,-1,t,r,-i,l,f,3),T("x","y","z",1,-1,t,i,r,l,c,4),T("x","y","z",-1,-1,t,i,-r,l,c,5),this.setIndex(p),this.setAttribute("position",new mn(m,3)),this.setAttribute("normal",new mn(_,3)),this.setAttribute("uv",new mn(g,2));function T(R,E,x,O,z,U,H,B,N,I,D){const C=U/N,G=H/I,nt=U/2,mt=H/2,_t=B/2,lt=N+1,Y=I+1;let ct=0,Z=0;const Tt=new tt;for(let Rt=0;Rt<Y;Rt++){const Wt=Rt*G-mt;for(let se=0;se<lt;se++){const ue=se*C-nt;Tt[R]=ue*O,Tt[E]=Wt*z,Tt[x]=_t,m.push(Tt.x,Tt.y,Tt.z),Tt[R]=0,Tt[E]=0,Tt[x]=B>0?1:-1,_.push(Tt.x,Tt.y,Tt.z),g.push(se/N),g.push(1-Rt/I),ct+=1}}for(let Rt=0;Rt<I;Rt++)for(let Wt=0;Wt<N;Wt++){const se=v+Wt+lt*Rt,ue=v+Wt+lt*(Rt+1),V=v+(Wt+1)+lt*(Rt+1),gt=v+(Wt+1)+lt*Rt;p.push(se,ue,gt),p.push(ue,V,gt),Z+=6}d.addGroup(y,Z,D),y+=Z,v+=ct}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $l(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ro(s){const t={};for(const i in s){t[i]={};for(const r in s[i]){const l=s[i][r];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=l.clone():Array.isArray(l)?t[i][r]=l.slice():t[i][r]=l}}return t}function Zn(s){const t={};for(let i=0;i<s.length;i++){const r=Ro(s[i]);for(const l in r)t[l]=r[l]}return t}function NT(s){const t=[];for(let i=0;i<s.length;i++)t.push(s[i].clone());return t}function Mx(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Pe.workingColorSpace}const UT={clone:Ro,merge:Zn};var LT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,OT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ba extends Uo{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=LT,this.fragmentShader=OT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ro(t.uniforms),this.uniformsGroups=NT(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const f=this.uniforms[l].value;f&&f.isTexture?i.uniforms[l]={type:"t",value:f.toJSON(t).uuid}:f&&f.isColor?i.uniforms[l]={type:"c",value:f.getHex()}:f&&f.isVector2?i.uniforms[l]={type:"v2",value:f.toArray()}:f&&f.isVector3?i.uniforms[l]={type:"v3",value:f.toArray()}:f&&f.isVector4?i.uniforms[l]={type:"v4",value:f.toArray()}:f&&f.isMatrix3?i.uniforms[l]={type:"m3",value:f.toArray()}:f&&f.isMatrix4?i.uniforms[l]={type:"m4",value:f.toArray()}:i.uniforms[l]={value:f}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class bx extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=ca,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,i){super.updateWorldMatrix(t,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const _r=new tt,Oy=new fe,zy=new fe;class Vi extends bx{constructor(t=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=jl*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ol*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return jl*2*Math.atan(Math.tan(Ol*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,r){_r.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_r.x,_r.y).multiplyScalar(-t/_r.z),_r.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(_r.x,_r.y).multiplyScalar(-t/_r.z)}getViewSize(t,i){return this.getViewBounds(t,Oy,zy),i.subVectors(zy,Oy)}setViewOffset(t,i,r,l,c,f){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(Ol*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,c=-.5*l;const f=this.view;if(this.view!==null&&this.view.enabled){const p=f.fullWidth,m=f.fullHeight;c+=f.offsetX*l/p,i-=f.offsetY*r/m,l*=f.width/p,r*=f.height/m}const d=this.filmOffset;d!==0&&(c+=t*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-r,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const ho=-90,po=1;class zT extends yn{constructor(t,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Vi(ho,po,t,i);l.layers=this.layers,this.add(l);const c=new Vi(ho,po,t,i);c.layers=this.layers,this.add(c);const f=new Vi(ho,po,t,i);f.layers=this.layers,this.add(f);const d=new Vi(ho,po,t,i);d.layers=this.layers,this.add(d);const p=new Vi(ho,po,t,i);p.layers=this.layers,this.add(p);const m=new Vi(ho,po,t,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[r,l,c,f,d,p]=i;for(const m of i)this.remove(m);if(t===ca)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),f.up.set(0,0,1),f.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(t===of)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),f.up.set(0,0,-1),f.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const m of i)this.add(m),m.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[c,f,d,p,m,_]=this.children,g=t.getRenderTarget(),v=t.getActiveCubeFace(),y=t.getActiveMipmapLevel(),T=t.xr.enabled;t.xr.enabled=!1;const R=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,t.setRenderTarget(r,0,l),t.render(i,c),t.setRenderTarget(r,1,l),t.render(i,f),t.setRenderTarget(r,2,l),t.render(i,d),t.setRenderTarget(r,3,l),t.render(i,p),t.setRenderTarget(r,4,l),t.render(i,m),r.texture.generateMipmaps=R,t.setRenderTarget(r,5,l),t.render(i,_),t.setRenderTarget(g,v,y),t.xr.enabled=T,r.texture.needsPMREMUpdate=!0}}class Tx extends Vn{constructor(t=[],i=To,r,l,c,f,d,p,m,_){super(t,i,r,l,c,f,d,p,m,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class PT extends Ar{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const r={width:t,height:t,depth:1},l=[r,r,r,r,r,r];this.texture=new Tx(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new $l(5,5,5),c=new Ba({name:"CubemapFromEquirect",uniforms:Ro(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:ri,blending:Mr});c.uniforms.tEquirect.value=i;const f=new An(l,c),d=i.minFilter;return i.minFilter===cs&&(i.minFilter=oa),new zT(1,10,this).update(t,f),i.minFilter=d,f.geometry.dispose(),f.material.dispose(),this}clear(t,i=!0,r=!0,l=!0){const c=t.getRenderTarget();for(let f=0;f<6;f++)t.setRenderTarget(this,f),t.clear(i,r,l);t.setRenderTarget(c)}}class Pa extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const IT={type:"move"};class hp{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new tt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new tt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new tt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new tt),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const r of t.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,r){let l=null,c=null,f=null;const d=this._targetRay,p=this._grip,m=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(m&&t.hand){f=!0;for(const R of t.hand.values()){const E=i.getJointPose(R,r),x=this._getHandJoint(m,R);E!==null&&(x.matrix.fromArray(E.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=E.radius),x.visible=E!==null}const _=m.joints["index-finger-tip"],g=m.joints["thumb-tip"],v=_.position.distanceTo(g.position),y=.02,T=.005;m.inputState.pinching&&v>y+T?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!m.inputState.pinching&&v<=y-T&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else p!==null&&t.gripSpace&&(c=i.getPose(t.gripSpace,r),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(l=i.getPose(t.targetRaySpace,r),l===null&&c!==null&&(l=c),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(IT)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=c!==null),m!==null&&(m.visible=f!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const r=new Pa;r.matrixAutoUpdate=!1,r.visible=!1,t.joints[i.jointName]=r,t.add(r)}return t.joints[i.jointName]}}class Vm{constructor(t,i=1,r=1e3){this.isFog=!0,this.name="",this.color=new ye(t),this.near=i,this.far=r}clone(){return new Vm(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class BT extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ha,this.environmentIntensity=1,this.environmentRotation=new ha,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class FT extends Vn{constructor(t=null,i=1,r=1,l,c,f,d,p,m=yi,_=yi,g,v){super(null,f,d,p,m,_,l,c,g,v),this.isDataTexture=!0,this.image={data:t,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Py extends qi{constructor(t,i,r,l=1){super(t,i,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=l}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const mo=new Je,Iy=new Je,ku=[],By=new ds,HT=new Je,Dl=new An,Nl=new No;class Vu extends An{constructor(t,i,r){super(t,i),this.isInstancedMesh=!0,this.instanceMatrix=new Py(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let l=0;l<r;l++)this.setMatrixAt(l,HT)}computeBoundingBox(){const t=this.geometry,i=this.count;this.boundingBox===null&&(this.boundingBox=new ds),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<i;r++)this.getMatrixAt(r,mo),By.copy(t.boundingBox).applyMatrix4(mo),this.boundingBox.union(By)}computeBoundingSphere(){const t=this.geometry,i=this.count;this.boundingSphere===null&&(this.boundingSphere=new No),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<i;r++)this.getMatrixAt(r,mo),Nl.copy(t.boundingSphere).applyMatrix4(mo),this.boundingSphere.union(Nl)}copy(t,i){return super.copy(t,i),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,i){i.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,i){i.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,i){const r=i.morphTargetInfluences,l=this.morphTexture.source.data.data,c=r.length+1,f=t*c+1;for(let d=0;d<r.length;d++)r[d]=l[f+d]}raycast(t,i){const r=this.matrixWorld,l=this.count;if(Dl.geometry=this.geometry,Dl.material=this.material,Dl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nl.copy(this.boundingSphere),Nl.applyMatrix4(r),t.ray.intersectsSphere(Nl)!==!1))for(let c=0;c<l;c++){this.getMatrixAt(c,mo),Iy.multiplyMatrices(r,mo),Dl.matrixWorld=Iy,Dl.raycast(t,ku);for(let f=0,d=ku.length;f<d;f++){const p=ku[f];p.instanceId=c,p.object=this,i.push(p)}ku.length=0}}setColorAt(t,i){this.instanceColor===null&&(this.instanceColor=new Py(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),i.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,i){i.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,i){const r=i.morphTargetInfluences,l=r.length+1;this.morphTexture===null&&(this.morphTexture=new FT(new Float32Array(l*this.count),l,this.count,Pm,la));const c=this.morphTexture.source.data.data;let f=0;for(let m=0;m<r.length;m++)f+=r[m];const d=this.geometry.morphTargetsRelative?1:1-f,p=l*t;c[p]=d,c.set(r,p+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const dp=new tt,kT=new tt,VT=new ve;class as{constructor(t=new tt(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,r,l){return this.normal.set(t,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,r){const l=dp.subVectors(r,i).cross(kT.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i){const r=t.delta(dp),l=this.normal.dot(r);if(l===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const c=-(t.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(t.start).addScaledVector(r,c)}intersectsLine(t){const i=this.distanceToPoint(t.start),r=this.distanceToPoint(t.end);return i<0&&r>0||r<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const r=i||VT.getNormalMatrix(t),l=this.coplanarPoint(dp).applyMatrix4(t),c=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(c),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const es=new No,GT=new fe(.5,.5),Gu=new tt;class Gm{constructor(t=new as,i=new as,r=new as,l=new as,c=new as,f=new as){this.planes=[t,i,r,l,c,f]}set(t,i,r,l,c,f){const d=this.planes;return d[0].copy(t),d[1].copy(i),d[2].copy(r),d[3].copy(l),d[4].copy(c),d[5].copy(f),this}copy(t){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(t.planes[r]);return this}setFromProjectionMatrix(t,i=ca,r=!1){const l=this.planes,c=t.elements,f=c[0],d=c[1],p=c[2],m=c[3],_=c[4],g=c[5],v=c[6],y=c[7],T=c[8],R=c[9],E=c[10],x=c[11],O=c[12],z=c[13],U=c[14],H=c[15];if(l[0].setComponents(m-f,y-_,x-T,H-O).normalize(),l[1].setComponents(m+f,y+_,x+T,H+O).normalize(),l[2].setComponents(m+d,y+g,x+R,H+z).normalize(),l[3].setComponents(m-d,y-g,x-R,H-z).normalize(),r)l[4].setComponents(p,v,E,U).normalize(),l[5].setComponents(m-p,y-v,x-E,H-U).normalize();else if(l[4].setComponents(m-p,y-v,x-E,H-U).normalize(),i===ca)l[5].setComponents(m+p,y+v,x+E,H+U).normalize();else if(i===of)l[5].setComponents(p,v,E,U).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),es.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(t){es.center.set(0,0,0);const i=GT.distanceTo(t.center);return es.radius=.7071067811865476+i,es.applyMatrix4(t.matrixWorld),this.intersectsSphere(es)}intersectsSphere(t){const i=this.planes,r=t.center,l=-t.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(r)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(Gu.x=l.normal.x>0?t.max.x:t.min.x,Gu.y=l.normal.y>0?t.max.y:t.min.y,Gu.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(Gu)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ax extends Uo{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Fy=new Je,ym=new _x,Xu=new No,qu=new tt;class XT extends yn{constructor(t=new xi,i=new Ax){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,i){const r=this.geometry,l=this.matrixWorld,c=t.params.Points.threshold,f=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Xu.copy(r.boundingSphere),Xu.applyMatrix4(l),Xu.radius+=c,t.ray.intersectsSphere(Xu)===!1)return;Fy.copy(l).invert(),ym.copy(t.ray).applyMatrix4(Fy);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,m=r.index,g=r.attributes.position;if(m!==null){const v=Math.max(0,f.start),y=Math.min(m.count,f.start+f.count);for(let T=v,R=y;T<R;T++){const E=m.getX(T);qu.fromBufferAttribute(g,E),Hy(qu,E,p,l,t,i,this)}}else{const v=Math.max(0,f.start),y=Math.min(g.count,f.start+f.count);for(let T=v,R=y;T<R;T++)qu.fromBufferAttribute(g,T),Hy(qu,T,p,l,t,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=l.length;c<f;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function Hy(s,t,i,r,l,c,f){const d=ym.distanceSqToPoint(s);if(d<i){const p=new tt;ym.closestPointToPoint(s,p),p.applyMatrix4(r);const m=l.ray.origin.distanceTo(p);if(m<l.near||m>l.far)return;c.push({distance:m,distanceToRay:Math.sqrt(d),point:p,index:t,face:null,faceIndex:null,barycoord:null,object:f})}}class qT extends Vn{constructor(t,i,r,l,c,f,d,p,m){super(t,i,r,l,c,f,d,p,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Xm extends Vn{constructor(t,i,r=fs,l,c,f,d=yi,p=yi,m,_=Wl,g=1){if(_!==Wl&&_!==Yl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const v={width:t,height:i,depth:g};super(v,l,c,f,d,p,_,r,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new km(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class wx extends Vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class qm extends xi{constructor(t=[],i=[],r=1,l=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:r,detail:l};const c=[],f=[];d(l),m(r),_(),this.setAttribute("position",new mn(c,3)),this.setAttribute("normal",new mn(c.slice(),3)),this.setAttribute("uv",new mn(f,2)),l===0?this.computeVertexNormals():this.normalizeNormals();function d(O){const z=new tt,U=new tt,H=new tt;for(let B=0;B<i.length;B+=3)y(i[B+0],z),y(i[B+1],U),y(i[B+2],H),p(z,U,H,O)}function p(O,z,U,H){const B=H+1,N=[];for(let I=0;I<=B;I++){N[I]=[];const D=O.clone().lerp(U,I/B),C=z.clone().lerp(U,I/B),G=B-I;for(let nt=0;nt<=G;nt++)nt===0&&I===B?N[I][nt]=D:N[I][nt]=D.clone().lerp(C,nt/G)}for(let I=0;I<B;I++)for(let D=0;D<2*(B-I)-1;D++){const C=Math.floor(D/2);D%2===0?(v(N[I][C+1]),v(N[I+1][C]),v(N[I][C])):(v(N[I][C+1]),v(N[I+1][C+1]),v(N[I+1][C]))}}function m(O){const z=new tt;for(let U=0;U<c.length;U+=3)z.x=c[U+0],z.y=c[U+1],z.z=c[U+2],z.normalize().multiplyScalar(O),c[U+0]=z.x,c[U+1]=z.y,c[U+2]=z.z}function _(){const O=new tt;for(let z=0;z<c.length;z+=3){O.x=c[z+0],O.y=c[z+1],O.z=c[z+2];const U=E(O)/2/Math.PI+.5,H=x(O)/Math.PI+.5;f.push(U,1-H)}T(),g()}function g(){for(let O=0;O<f.length;O+=6){const z=f[O+0],U=f[O+2],H=f[O+4],B=Math.max(z,U,H),N=Math.min(z,U,H);B>.9&&N<.1&&(z<.2&&(f[O+0]+=1),U<.2&&(f[O+2]+=1),H<.2&&(f[O+4]+=1))}}function v(O){c.push(O.x,O.y,O.z)}function y(O,z){const U=O*3;z.x=t[U+0],z.y=t[U+1],z.z=t[U+2]}function T(){const O=new tt,z=new tt,U=new tt,H=new tt,B=new fe,N=new fe,I=new fe;for(let D=0,C=0;D<c.length;D+=9,C+=6){O.set(c[D+0],c[D+1],c[D+2]),z.set(c[D+3],c[D+4],c[D+5]),U.set(c[D+6],c[D+7],c[D+8]),B.set(f[C+0],f[C+1]),N.set(f[C+2],f[C+3]),I.set(f[C+4],f[C+5]),H.copy(O).add(z).add(U).divideScalar(3);const G=E(H);R(B,C+0,O,G),R(N,C+2,z,G),R(I,C+4,U,G)}}function R(O,z,U,H){H<0&&O.x===1&&(f[z]=O.x-1),U.x===0&&U.z===0&&(f[z]=H/2/Math.PI+.5)}function E(O){return Math.atan2(O.z,-O.x)}function x(O){return Math.atan2(-O.y,Math.sqrt(O.x*O.x+O.z*O.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qm(t.vertices,t.indices,t.radius,t.details)}}class Wm extends qm{constructor(t=1,i=0){const r=(1+Math.sqrt(5))/2,l=1/r,c=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-l,-r,0,-l,r,0,l,-r,0,l,r,-l,-r,0,-l,r,0,l,-r,0,l,r,0,-r,0,-l,r,0,-l,-r,0,l,r,0,l],f=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(c,f,t,i),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Wm(t.radius,t.detail)}}class da{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,i){const r=this.getUtoTmapping(t);return this.getPoint(r,i)}getPoints(t=5){const i=[];for(let r=0;r<=t;r++)i.push(this.getPoint(r/t));return i}getSpacedPoints(t=5){const i=[];for(let r=0;r<=t;r++)i.push(this.getPointAt(r/t));return i}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const i=[];let r,l=this.getPoint(0),c=0;i.push(0);for(let f=1;f<=t;f++)r=this.getPoint(f/t),c+=r.distanceTo(l),i.push(c),l=r;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,i=null){const r=this.getLengths();let l=0;const c=r.length;let f;i?f=i:f=t*r[c-1];let d=0,p=c-1,m;for(;d<=p;)if(l=Math.floor(d+(p-d)/2),m=r[l]-f,m<0)d=l+1;else if(m>0)p=l-1;else{p=l;break}if(l=p,r[l]===f)return l/(c-1);const _=r[l],v=r[l+1]-_,y=(f-_)/v;return(l+y)/(c-1)}getTangent(t,i){let l=t-1e-4,c=t+1e-4;l<0&&(l=0),c>1&&(c=1);const f=this.getPoint(l),d=this.getPoint(c),p=i||(f.isVector2?new fe:new tt);return p.copy(d).sub(f).normalize(),p}getTangentAt(t,i){const r=this.getUtoTmapping(t);return this.getTangent(r,i)}computeFrenetFrames(t,i=!1){const r=new tt,l=[],c=[],f=[],d=new tt,p=new Je;for(let y=0;y<=t;y++){const T=y/t;l[y]=this.getTangentAt(T,new tt)}c[0]=new tt,f[0]=new tt;let m=Number.MAX_VALUE;const _=Math.abs(l[0].x),g=Math.abs(l[0].y),v=Math.abs(l[0].z);_<=m&&(m=_,r.set(1,0,0)),g<=m&&(m=g,r.set(0,1,0)),v<=m&&r.set(0,0,1),d.crossVectors(l[0],r).normalize(),c[0].crossVectors(l[0],d),f[0].crossVectors(l[0],c[0]);for(let y=1;y<=t;y++){if(c[y]=c[y-1].clone(),f[y]=f[y-1].clone(),d.crossVectors(l[y-1],l[y]),d.length()>Number.EPSILON){d.normalize();const T=Math.acos(Te(l[y-1].dot(l[y]),-1,1));c[y].applyMatrix4(p.makeRotationAxis(d,T))}f[y].crossVectors(l[y],c[y])}if(i===!0){let y=Math.acos(Te(c[0].dot(c[t]),-1,1));y/=t,l[0].dot(d.crossVectors(c[0],c[t]))>0&&(y=-y);for(let T=1;T<=t;T++)c[T].applyMatrix4(p.makeRotationAxis(l[T],y*T)),f[T].crossVectors(l[T],c[T])}return{tangents:l,normals:c,binormals:f}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Rx extends da{constructor(t=0,i=0,r=1,l=1,c=0,f=Math.PI*2,d=!1,p=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=i,this.xRadius=r,this.yRadius=l,this.aStartAngle=c,this.aEndAngle=f,this.aClockwise=d,this.aRotation=p}getPoint(t,i=new fe){const r=i,l=Math.PI*2;let c=this.aEndAngle-this.aStartAngle;const f=Math.abs(c)<Number.EPSILON;for(;c<0;)c+=l;for(;c>l;)c-=l;c<Number.EPSILON&&(f?c=0:c=l),this.aClockwise===!0&&!f&&(c===l?c=-l:c=c-l);const d=this.aStartAngle+t*c;let p=this.aX+this.xRadius*Math.cos(d),m=this.aY+this.yRadius*Math.sin(d);if(this.aRotation!==0){const _=Math.cos(this.aRotation),g=Math.sin(this.aRotation),v=p-this.aX,y=m-this.aY;p=v*_-y*g+this.aX,m=v*g+y*_+this.aY}return r.set(p,m)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class WT extends Rx{constructor(t,i,r,l,c,f){super(t,i,r,r,l,c,f),this.isArcCurve=!0,this.type="ArcCurve"}}function Ym(){let s=0,t=0,i=0,r=0;function l(c,f,d,p){s=c,t=d,i=-3*c+3*f-2*d-p,r=2*c-2*f+d+p}return{initCatmullRom:function(c,f,d,p,m){l(f,d,m*(d-c),m*(p-f))},initNonuniformCatmullRom:function(c,f,d,p,m,_,g){let v=(f-c)/m-(d-c)/(m+_)+(d-f)/_,y=(d-f)/_-(p-f)/(_+g)+(p-d)/g;v*=_,y*=_,l(f,d,v,y)},calc:function(c){const f=c*c,d=f*c;return s+t*c+i*f+r*d}}}const Wu=new tt,pp=new Ym,mp=new Ym,gp=new Ym;class YT extends da{constructor(t=[],i=!1,r="centripetal",l=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=i,this.curveType=r,this.tension=l}getPoint(t,i=new tt){const r=i,l=this.points,c=l.length,f=(c-(this.closed?0:1))*t;let d=Math.floor(f),p=f-d;this.closed?d+=d>0?0:(Math.floor(Math.abs(d)/c)+1)*c:p===0&&d===c-1&&(d=c-2,p=1);let m,_;this.closed||d>0?m=l[(d-1)%c]:(Wu.subVectors(l[0],l[1]).add(l[0]),m=Wu);const g=l[d%c],v=l[(d+1)%c];if(this.closed||d+2<c?_=l[(d+2)%c]:(Wu.subVectors(l[c-1],l[c-2]).add(l[c-1]),_=Wu),this.curveType==="centripetal"||this.curveType==="chordal"){const y=this.curveType==="chordal"?.5:.25;let T=Math.pow(m.distanceToSquared(g),y),R=Math.pow(g.distanceToSquared(v),y),E=Math.pow(v.distanceToSquared(_),y);R<1e-4&&(R=1),T<1e-4&&(T=R),E<1e-4&&(E=R),pp.initNonuniformCatmullRom(m.x,g.x,v.x,_.x,T,R,E),mp.initNonuniformCatmullRom(m.y,g.y,v.y,_.y,T,R,E),gp.initNonuniformCatmullRom(m.z,g.z,v.z,_.z,T,R,E)}else this.curveType==="catmullrom"&&(pp.initCatmullRom(m.x,g.x,v.x,_.x,this.tension),mp.initCatmullRom(m.y,g.y,v.y,_.y,this.tension),gp.initCatmullRom(m.z,g.z,v.z,_.z,this.tension));return r.set(pp.calc(p),mp.calc(p),gp.calc(p)),r}copy(t){super.copy(t),this.points=[];for(let i=0,r=t.points.length;i<r;i++){const l=t.points[i];this.points.push(l.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let i=0,r=this.points.length;i<r;i++){const l=this.points[i];t.points.push(l.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let i=0,r=t.points.length;i<r;i++){const l=t.points[i];this.points.push(new tt().fromArray(l))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ky(s,t,i,r,l){const c=(r-t)*.5,f=(l-i)*.5,d=s*s,p=s*d;return(2*i-2*r+c+f)*p+(-3*i+3*r-2*c-f)*d+c*s+i}function jT(s,t){const i=1-s;return i*i*t}function ZT(s,t){return 2*(1-s)*s*t}function KT(s,t){return s*s*t}function Pl(s,t,i,r){return jT(s,t)+ZT(s,i)+KT(s,r)}function QT(s,t){const i=1-s;return i*i*i*t}function JT(s,t){const i=1-s;return 3*i*i*s*t}function $T(s,t){return 3*(1-s)*s*s*t}function t2(s,t){return s*s*s*t}function Il(s,t,i,r,l){return QT(s,t)+JT(s,i)+$T(s,r)+t2(s,l)}class e2 extends da{constructor(t=new fe,i=new fe,r=new fe,l=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=i,this.v2=r,this.v3=l}getPoint(t,i=new fe){const r=i,l=this.v0,c=this.v1,f=this.v2,d=this.v3;return r.set(Il(t,l.x,c.x,f.x,d.x),Il(t,l.y,c.y,f.y,d.y)),r}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class n2 extends da{constructor(t=new tt,i=new tt,r=new tt,l=new tt){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=i,this.v2=r,this.v3=l}getPoint(t,i=new tt){const r=i,l=this.v0,c=this.v1,f=this.v2,d=this.v3;return r.set(Il(t,l.x,c.x,f.x,d.x),Il(t,l.y,c.y,f.y,d.y),Il(t,l.z,c.z,f.z,d.z)),r}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class i2 extends da{constructor(t=new fe,i=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=i}getPoint(t,i=new fe){const r=i;return t===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(t).add(this.v1)),r}getPointAt(t,i){return this.getPoint(t,i)}getTangent(t,i=new fe){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,i){return this.getTangent(t,i)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class xm extends da{constructor(t=new tt,i=new tt){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=i}getPoint(t,i=new tt){const r=i;return t===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(t).add(this.v1)),r}getPointAt(t,i){return this.getPoint(t,i)}getTangent(t,i=new tt){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,i){return this.getTangent(t,i)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class a2 extends da{constructor(t=new fe,i=new fe,r=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=i,this.v2=r}getPoint(t,i=new fe){const r=i,l=this.v0,c=this.v1,f=this.v2;return r.set(Pl(t,l.x,c.x,f.x),Pl(t,l.y,c.y,f.y)),r}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Cx extends da{constructor(t=new tt,i=new tt,r=new tt){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=i,this.v2=r}getPoint(t,i=new tt){const r=i,l=this.v0,c=this.v1,f=this.v2;return r.set(Pl(t,l.x,c.x,f.x),Pl(t,l.y,c.y,f.y),Pl(t,l.z,c.z,f.z)),r}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class r2 extends da{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,i=new fe){const r=i,l=this.points,c=(l.length-1)*t,f=Math.floor(c),d=c-f,p=l[f===0?f:f-1],m=l[f],_=l[f>l.length-2?l.length-1:f+1],g=l[f>l.length-3?l.length-1:f+2];return r.set(ky(d,p.x,m.x,_.x,g.x),ky(d,p.y,m.y,_.y,g.y)),r}copy(t){super.copy(t),this.points=[];for(let i=0,r=t.points.length;i<r;i++){const l=t.points[i];this.points.push(l.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let i=0,r=this.points.length;i<r;i++){const l=this.points[i];t.points.push(l.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let i=0,r=t.points.length;i<r;i++){const l=t.points[i];this.points.push(new fe().fromArray(l))}return this}}var Vy=Object.freeze({__proto__:null,ArcCurve:WT,CatmullRomCurve3:YT,CubicBezierCurve:e2,CubicBezierCurve3:n2,EllipseCurve:Rx,LineCurve:i2,LineCurve3:xm,QuadraticBezierCurve:a2,QuadraticBezierCurve3:Cx,SplineCurve:r2});class s2 extends da{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),i=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(i)){const r=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vy[r](i,t))}return this}getPoint(t,i){const r=t*this.getLength(),l=this.getCurveLengths();let c=0;for(;c<l.length;){if(l[c]>=r){const f=l[c]-r,d=this.curves[c],p=d.getLength(),m=p===0?0:1-f/p;return d.getPointAt(m,i)}c++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let i=0;for(let r=0,l=this.curves.length;r<l;r++)i+=this.curves[r].getLength(),t.push(i);return this.cacheLengths=t,t}getSpacedPoints(t=40){const i=[];for(let r=0;r<=t;r++)i.push(this.getPoint(r/t));return this.autoClose&&i.push(i[0]),i}getPoints(t=12){const i=[];let r;for(let l=0,c=this.curves;l<c.length;l++){const f=c[l],d=f.isEllipseCurve?t*2:f.isLineCurve||f.isLineCurve3?1:f.isSplineCurve?t*f.points.length:t,p=f.getPoints(d);for(let m=0;m<p.length;m++){const _=p[m];r&&r.equals(_)||(i.push(_),r=_)}}return this.autoClose&&i.length>1&&!i[i.length-1].equals(i[0])&&i.push(i[0]),i}copy(t){super.copy(t),this.curves=[];for(let i=0,r=t.curves.length;i<r;i++){const l=t.curves[i];this.curves.push(l.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let i=0,r=this.curves.length;i<r;i++){const l=this.curves[i];t.curves.push(l.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let i=0,r=t.curves.length;i<r;i++){const l=t.curves[i];this.curves.push(new Vy[l.type]().fromJSON(l))}return this}}class Lo extends xi{constructor(t=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:l};const c=t/2,f=i/2,d=Math.floor(r),p=Math.floor(l),m=d+1,_=p+1,g=t/d,v=i/p,y=[],T=[],R=[],E=[];for(let x=0;x<_;x++){const O=x*v-f;for(let z=0;z<m;z++){const U=z*g-c;T.push(U,-O,0),R.push(0,0,1),E.push(z/d),E.push(1-x/p)}}for(let x=0;x<p;x++)for(let O=0;O<d;O++){const z=O+m*x,U=O+m*(x+1),H=O+1+m*(x+1),B=O+1+m*x;y.push(z,U,B),y.push(U,H,B)}this.setIndex(y),this.setAttribute("position",new mn(T,3)),this.setAttribute("normal",new mn(R,3)),this.setAttribute("uv",new mn(E,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lo(t.width,t.height,t.widthSegments,t.heightSegments)}}class cf extends xi{constructor(t=.5,i=1,r=32,l=1,c=0,f=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:r,phiSegments:l,thetaStart:c,thetaLength:f},r=Math.max(3,r),l=Math.max(1,l);const d=[],p=[],m=[],_=[];let g=t;const v=(i-t)/l,y=new tt,T=new fe;for(let R=0;R<=l;R++){for(let E=0;E<=r;E++){const x=c+E/r*f;y.x=g*Math.cos(x),y.y=g*Math.sin(x),p.push(y.x,y.y,y.z),m.push(0,0,1),T.x=(y.x/i+1)/2,T.y=(y.y/i+1)/2,_.push(T.x,T.y)}g+=v}for(let R=0;R<l;R++){const E=R*(r+1);for(let x=0;x<r;x++){const O=x+E,z=O,U=O+r+1,H=O+r+2,B=O+1;d.push(z,U,B),d.push(U,H,B)}}this.setIndex(d),this.setAttribute("position",new mn(p,3)),this.setAttribute("normal",new mn(m,3)),this.setAttribute("uv",new mn(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cf(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Sm extends Uo{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=px,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ha,this.combine=Um,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class o2 extends Uo{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hb,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class l2 extends Uo{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Dx extends yn{constructor(t,i=1){super(),this.isLight=!0,this.type="Light",this.color=new ye(t),this.intensity=i}dispose(){}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const i=super.toJSON(t);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class c2 extends Dx{constructor(t,i,r){super(t,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ye(i)}copy(t,i){return super.copy(t,i),this.groundColor.copy(t.groundColor),this}}const vp=new Je,Gy=new tt,Xy=new tt;class u2{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=fa,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gm,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new on(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const i=this.camera,r=this.matrix;Gy.setFromMatrixPosition(t.matrixWorld),i.position.copy(Gy),Xy.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(Xy),i.updateMatrixWorld(),vp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vp,i.coordinateSystem,i.reversedDepth),i.reversedDepth?r.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(vp)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class jm extends bx{constructor(t=-1,i=1,r=1,l=-1,c=.1,f=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=r,this.bottom=l,this.near=c,this.far=f,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,r,l,c,f){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=r-t,f=r+t,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=m*this.view.offsetX,f=c+m*this.view.width,d-=_*this.view.offsetY,p=d-_*this.view.height}this.projectionMatrix.makeOrthographic(c,f,d,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class f2 extends u2{constructor(){super(new jm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class h2 extends Dx{constructor(t,i){super(t,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new f2}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class d2 extends Vi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function qy(s,t,i,r){const l=p2(r);switch(i){case fx:return s*t;case Pm:return s*t/l.components*l.byteLength;case Im:return s*t/l.components*l.byteLength;case dx:return s*t*2/l.components*l.byteLength;case Bm:return s*t*2/l.components*l.byteLength;case hx:return s*t*3/l.components*l.byteLength;case Xi:return s*t*4/l.components*l.byteLength;case Fm:return s*t*4/l.components*l.byteLength;case Qu:case Ju:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case $u:case tf:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Wp:case jp:return Math.max(s,16)*Math.max(t,8)/4;case qp:case Yp:return Math.max(s,8)*Math.max(t,8)/2;case Zp:case Kp:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Qp:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Jp:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case $p:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case tm:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case em:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case nm:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case im:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case am:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case rm:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case sm:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case om:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case lm:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case cm:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case um:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case fm:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case hm:case dm:case pm:return Math.ceil(s/4)*Math.ceil(t/4)*16;case mm:case gm:return Math.ceil(s/4)*Math.ceil(t/4)*8;case vm:case _m:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function p2(s){switch(s){case fa:case ox:return{byteLength:1,components:1};case Xl:case lx:case Ql:return{byteLength:2,components:1};case Om:case zm:return{byteLength:2,components:4};case fs:case Lm:case la:return{byteLength:4,components:1};case cx:case ux:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Nm}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Nm);function Nx(){let s=null,t=!1,i=null,r=null;function l(c,f){i(c,f),r=s.requestAnimationFrame(l)}return{start:function(){t!==!0&&i!==null&&(r=s.requestAnimationFrame(l),t=!0)},stop:function(){s.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(c){i=c},setContext:function(c){s=c}}}function m2(s){const t=new WeakMap;function i(d,p){const m=d.array,_=d.usage,g=m.byteLength,v=s.createBuffer();s.bindBuffer(p,v),s.bufferData(p,m,_),d.onUploadCallback();let y;if(m instanceof Float32Array)y=s.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)y=s.HALF_FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?y=s.HALF_FLOAT:y=s.UNSIGNED_SHORT;else if(m instanceof Int16Array)y=s.SHORT;else if(m instanceof Uint32Array)y=s.UNSIGNED_INT;else if(m instanceof Int32Array)y=s.INT;else if(m instanceof Int8Array)y=s.BYTE;else if(m instanceof Uint8Array)y=s.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)y=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:v,type:y,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:g}}function r(d,p,m){const _=p.array,g=p.updateRanges;if(s.bindBuffer(m,d),g.length===0)s.bufferSubData(m,0,_);else{g.sort((y,T)=>y.start-T.start);let v=0;for(let y=1;y<g.length;y++){const T=g[v],R=g[y];R.start<=T.start+T.count+1?T.count=Math.max(T.count,R.start+R.count-T.start):(++v,g[v]=R)}g.length=v+1;for(let y=0,T=g.length;y<T;y++){const R=g[y];s.bufferSubData(m,R.start*_.BYTES_PER_ELEMENT,_,R.start,R.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),t.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=t.get(d);p&&(s.deleteBuffer(p.buffer),t.delete(d))}function f(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const _=t.get(d);(!_||_.version<d.version)&&t.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=t.get(d);if(m===void 0)t.set(d,i(d,p));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(m.buffer,d,p),m.version=d.version}}return{get:l,remove:c,update:f}}var g2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,v2=`#ifdef USE_ALPHAHASH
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
#endif`,_2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,y2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,x2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,S2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,E2=`#ifdef USE_AOMAP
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
#endif`,M2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,b2=`#ifdef USE_BATCHING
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
#endif`,T2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,A2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,w2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,R2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,C2=`#ifdef USE_IRIDESCENCE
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
#endif`,D2=`#ifdef USE_BUMPMAP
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
#endif`,N2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,U2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,L2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,O2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,z2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,P2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,I2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,B2=`#if defined( USE_COLOR_ALPHA )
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
#endif`,F2=`#define PI 3.141592653589793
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
} // validated`,H2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,k2=`vec3 transformedNormal = objectNormal;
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
#endif`,V2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,G2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,X2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,q2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,W2="gl_FragColor = linearToOutputTexel( gl_FragColor );",Y2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,j2=`#ifdef USE_ENVMAP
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
#endif`,Z2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,K2=`#ifdef USE_ENVMAP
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
#endif`,Q2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,J2=`#ifdef USE_ENVMAP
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
#endif`,$2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,eA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,iA=`#ifdef USE_GRADIENTMAP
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
}`,aA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,oA=`uniform bool receiveShadow;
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
#endif`,lA=`#ifdef USE_ENVMAP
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
#endif`,cA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dA=`PhysicalMaterial material;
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
#endif`,pA=`struct PhysicalMaterial {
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
}`,mA=`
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
#endif`,gA=`#if defined( RE_IndirectDiffuse )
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
#endif`,vA=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_A=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,SA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,EA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,MA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,TA=`#if defined( USE_POINTS_UV )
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
#endif`,AA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,RA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,CA=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,DA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,NA=`#ifdef USE_MORPHTARGETS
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
#endif`,UA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,LA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,OA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,PA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,IA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,BA=`#ifdef USE_NORMALMAP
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
#endif`,FA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,HA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,VA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,GA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,XA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,WA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,YA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ZA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,KA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,QA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,JA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$A=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tw=`float getShadowMask() {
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
}`,ew=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nw=`#ifdef USE_SKINNING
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
#endif`,iw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,aw=`#ifdef USE_SKINNING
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
#endif`,rw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ow=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cw=`#ifdef USE_TRANSMISSION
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
#endif`,uw=`#ifdef USE_TRANSMISSION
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
#endif`,fw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const mw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gw=`uniform sampler2D t2D;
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
}`,vw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_w=`#ifdef ENVMAP_TYPE_CUBE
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
}`,yw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sw=`#include <common>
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
}`,Ew=`#if DEPTH_PACKING == 3200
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
}`,Mw=`#define DISTANCE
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
}`,bw=`#define DISTANCE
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
}`,Tw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Aw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ww=`uniform float scale;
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
}`,Rw=`uniform vec3 diffuse;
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
}`,Cw=`#include <common>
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
}`,Dw=`uniform vec3 diffuse;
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
}`,Nw=`#define LAMBERT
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
}`,Uw=`#define LAMBERT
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
}`,Lw=`#define MATCAP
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
}`,Ow=`#define MATCAP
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
}`,zw=`#define NORMAL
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
}`,Pw=`#define NORMAL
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
}`,Iw=`#define PHONG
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
}`,Bw=`#define PHONG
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
}`,Fw=`#define STANDARD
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
}`,Hw=`#define STANDARD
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
}`,kw=`#define TOON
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
}`,Vw=`#define TOON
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
}`,Gw=`uniform float size;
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
}`,Xw=`uniform vec3 diffuse;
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
}`,qw=`#include <common>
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
}`,Ww=`uniform vec3 color;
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
}`,Yw=`uniform float rotation;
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
}`,jw=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:g2,alphahash_pars_fragment:v2,alphamap_fragment:_2,alphamap_pars_fragment:y2,alphatest_fragment:x2,alphatest_pars_fragment:S2,aomap_fragment:E2,aomap_pars_fragment:M2,batching_pars_vertex:b2,batching_vertex:T2,begin_vertex:A2,beginnormal_vertex:w2,bsdfs:R2,iridescence_fragment:C2,bumpmap_pars_fragment:D2,clipping_planes_fragment:N2,clipping_planes_pars_fragment:U2,clipping_planes_pars_vertex:L2,clipping_planes_vertex:O2,color_fragment:z2,color_pars_fragment:P2,color_pars_vertex:I2,color_vertex:B2,common:F2,cube_uv_reflection_fragment:H2,defaultnormal_vertex:k2,displacementmap_pars_vertex:V2,displacementmap_vertex:G2,emissivemap_fragment:X2,emissivemap_pars_fragment:q2,colorspace_fragment:W2,colorspace_pars_fragment:Y2,envmap_fragment:j2,envmap_common_pars_fragment:Z2,envmap_pars_fragment:K2,envmap_pars_vertex:Q2,envmap_physical_pars_fragment:lA,envmap_vertex:J2,fog_vertex:$2,fog_pars_vertex:tA,fog_fragment:eA,fog_pars_fragment:nA,gradientmap_pars_fragment:iA,lightmap_pars_fragment:aA,lights_lambert_fragment:rA,lights_lambert_pars_fragment:sA,lights_pars_begin:oA,lights_toon_fragment:cA,lights_toon_pars_fragment:uA,lights_phong_fragment:fA,lights_phong_pars_fragment:hA,lights_physical_fragment:dA,lights_physical_pars_fragment:pA,lights_fragment_begin:mA,lights_fragment_maps:gA,lights_fragment_end:vA,logdepthbuf_fragment:_A,logdepthbuf_pars_fragment:yA,logdepthbuf_pars_vertex:xA,logdepthbuf_vertex:SA,map_fragment:EA,map_pars_fragment:MA,map_particle_fragment:bA,map_particle_pars_fragment:TA,metalnessmap_fragment:AA,metalnessmap_pars_fragment:wA,morphinstance_vertex:RA,morphcolor_vertex:CA,morphnormal_vertex:DA,morphtarget_pars_vertex:NA,morphtarget_vertex:UA,normal_fragment_begin:LA,normal_fragment_maps:OA,normal_pars_fragment:zA,normal_pars_vertex:PA,normal_vertex:IA,normalmap_pars_fragment:BA,clearcoat_normal_fragment_begin:FA,clearcoat_normal_fragment_maps:HA,clearcoat_pars_fragment:kA,iridescence_pars_fragment:VA,opaque_fragment:GA,packing:XA,premultiplied_alpha_fragment:qA,project_vertex:WA,dithering_fragment:YA,dithering_pars_fragment:jA,roughnessmap_fragment:ZA,roughnessmap_pars_fragment:KA,shadowmap_pars_fragment:QA,shadowmap_pars_vertex:JA,shadowmap_vertex:$A,shadowmask_pars_fragment:tw,skinbase_vertex:ew,skinning_pars_vertex:nw,skinning_vertex:iw,skinnormal_vertex:aw,specularmap_fragment:rw,specularmap_pars_fragment:sw,tonemapping_fragment:ow,tonemapping_pars_fragment:lw,transmission_fragment:cw,transmission_pars_fragment:uw,uv_pars_fragment:fw,uv_pars_vertex:hw,uv_vertex:dw,worldpos_vertex:pw,background_vert:mw,background_frag:gw,backgroundCube_vert:vw,backgroundCube_frag:_w,cube_vert:yw,cube_frag:xw,depth_vert:Sw,depth_frag:Ew,distanceRGBA_vert:Mw,distanceRGBA_frag:bw,equirect_vert:Tw,equirect_frag:Aw,linedashed_vert:ww,linedashed_frag:Rw,meshbasic_vert:Cw,meshbasic_frag:Dw,meshlambert_vert:Nw,meshlambert_frag:Uw,meshmatcap_vert:Lw,meshmatcap_frag:Ow,meshnormal_vert:zw,meshnormal_frag:Pw,meshphong_vert:Iw,meshphong_frag:Bw,meshphysical_vert:Fw,meshphysical_frag:Hw,meshtoon_vert:kw,meshtoon_frag:Vw,points_vert:Gw,points_frag:Xw,shadow_vert:qw,shadow_frag:Ww,sprite_vert:Yw,sprite_frag:jw},Kt={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},ra={basic:{uniforms:Zn([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:Zn([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,Kt.lights,{emissive:{value:new ye(0)}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:Zn([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,Kt.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:Zn([Kt.common,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.roughnessmap,Kt.metalnessmap,Kt.fog,Kt.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:Zn([Kt.common,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.gradientmap,Kt.fog,Kt.lights,{emissive:{value:new ye(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:Zn([Kt.common,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:Zn([Kt.points,Kt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:Zn([Kt.common,Kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:Zn([Kt.common,Kt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:Zn([Kt.common,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:Zn([Kt.sprite,Kt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distanceRGBA:{uniforms:Zn([Kt.common,Kt.displacementmap,{referencePosition:{value:new tt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distanceRGBA_vert,fragmentShader:_e.distanceRGBA_frag},shadow:{uniforms:Zn([Kt.lights,Kt.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};ra.physical={uniforms:Zn([ra.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};const Yu={r:0,b:0,g:0},ns=new ha,Zw=new Je;function Kw(s,t,i,r,l,c,f){const d=new ye(0);let p=c===!0?0:1,m,_,g=null,v=0,y=null;function T(z){let U=z.isScene===!0?z.background:null;return U&&U.isTexture&&(U=(z.backgroundBlurriness>0?i:t).get(U)),U}function R(z){let U=!1;const H=T(z);H===null?x(d,p):H&&H.isColor&&(x(H,1),U=!0);const B=s.xr.getEnvironmentBlendMode();B==="additive"?r.buffers.color.setClear(0,0,0,1,f):B==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,f),(s.autoClear||U)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function E(z,U){const H=T(U);H&&(H.isCubeTexture||H.mapping===uf)?(_===void 0&&(_=new An(new $l(1,1,1),new Ba({name:"BackgroundCubeMaterial",uniforms:Ro(ra.backgroundCube.uniforms),vertexShader:ra.backgroundCube.vertexShader,fragmentShader:ra.backgroundCube.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(B,N,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(_)),ns.copy(U.backgroundRotation),ns.x*=-1,ns.y*=-1,ns.z*=-1,H.isCubeTexture&&H.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),_.material.uniforms.envMap.value=H,_.material.uniforms.flipEnvMap.value=H.isCubeTexture&&H.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=U.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(Zw.makeRotationFromEuler(ns)),_.material.toneMapped=Pe.getTransfer(H.colorSpace)!==We,(g!==H||v!==H.version||y!==s.toneMapping)&&(_.material.needsUpdate=!0,g=H,v=H.version,y=s.toneMapping),_.layers.enableAll(),z.unshift(_,_.geometry,_.material,0,0,null)):H&&H.isTexture&&(m===void 0&&(m=new An(new Lo(2,2),new Ba({name:"BackgroundMaterial",uniforms:Ro(ra.background.uniforms),vertexShader:ra.background.vertexShader,fragmentShader:ra.background.fragmentShader,side:Tr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(m)),m.material.uniforms.t2D.value=H,m.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,m.material.toneMapped=Pe.getTransfer(H.colorSpace)!==We,H.matrixAutoUpdate===!0&&H.updateMatrix(),m.material.uniforms.uvTransform.value.copy(H.matrix),(g!==H||v!==H.version||y!==s.toneMapping)&&(m.material.needsUpdate=!0,g=H,v=H.version,y=s.toneMapping),m.layers.enableAll(),z.unshift(m,m.geometry,m.material,0,0,null))}function x(z,U){z.getRGB(Yu,Mx(s)),r.buffers.color.setClear(Yu.r,Yu.g,Yu.b,U,f)}function O(){_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return d},setClearColor:function(z,U=1){d.set(z),p=U,x(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(z){p=z,x(d,p)},render:R,addToRenderList:E,dispose:O}}function Qw(s,t){const i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},l=v(null);let c=l,f=!1;function d(C,G,nt,mt,_t){let lt=!1;const Y=g(mt,nt,G);c!==Y&&(c=Y,m(c.object)),lt=y(C,mt,nt,_t),lt&&T(C,mt,nt,_t),_t!==null&&t.update(_t,s.ELEMENT_ARRAY_BUFFER),(lt||f)&&(f=!1,U(C,G,nt,mt),_t!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(_t).buffer))}function p(){return s.createVertexArray()}function m(C){return s.bindVertexArray(C)}function _(C){return s.deleteVertexArray(C)}function g(C,G,nt){const mt=nt.wireframe===!0;let _t=r[C.id];_t===void 0&&(_t={},r[C.id]=_t);let lt=_t[G.id];lt===void 0&&(lt={},_t[G.id]=lt);let Y=lt[mt];return Y===void 0&&(Y=v(p()),lt[mt]=Y),Y}function v(C){const G=[],nt=[],mt=[];for(let _t=0;_t<i;_t++)G[_t]=0,nt[_t]=0,mt[_t]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:nt,attributeDivisors:mt,object:C,attributes:{},index:null}}function y(C,G,nt,mt){const _t=c.attributes,lt=G.attributes;let Y=0;const ct=nt.getAttributes();for(const Z in ct)if(ct[Z].location>=0){const Rt=_t[Z];let Wt=lt[Z];if(Wt===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(Wt=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(Wt=C.instanceColor)),Rt===void 0||Rt.attribute!==Wt||Wt&&Rt.data!==Wt.data)return!0;Y++}return c.attributesNum!==Y||c.index!==mt}function T(C,G,nt,mt){const _t={},lt=G.attributes;let Y=0;const ct=nt.getAttributes();for(const Z in ct)if(ct[Z].location>=0){let Rt=lt[Z];Rt===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(Rt=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(Rt=C.instanceColor));const Wt={};Wt.attribute=Rt,Rt&&Rt.data&&(Wt.data=Rt.data),_t[Z]=Wt,Y++}c.attributes=_t,c.attributesNum=Y,c.index=mt}function R(){const C=c.newAttributes;for(let G=0,nt=C.length;G<nt;G++)C[G]=0}function E(C){x(C,0)}function x(C,G){const nt=c.newAttributes,mt=c.enabledAttributes,_t=c.attributeDivisors;nt[C]=1,mt[C]===0&&(s.enableVertexAttribArray(C),mt[C]=1),_t[C]!==G&&(s.vertexAttribDivisor(C,G),_t[C]=G)}function O(){const C=c.newAttributes,G=c.enabledAttributes;for(let nt=0,mt=G.length;nt<mt;nt++)G[nt]!==C[nt]&&(s.disableVertexAttribArray(nt),G[nt]=0)}function z(C,G,nt,mt,_t,lt,Y){Y===!0?s.vertexAttribIPointer(C,G,nt,_t,lt):s.vertexAttribPointer(C,G,nt,mt,_t,lt)}function U(C,G,nt,mt){R();const _t=mt.attributes,lt=nt.getAttributes(),Y=G.defaultAttributeValues;for(const ct in lt){const Z=lt[ct];if(Z.location>=0){let Tt=_t[ct];if(Tt===void 0&&(ct==="instanceMatrix"&&C.instanceMatrix&&(Tt=C.instanceMatrix),ct==="instanceColor"&&C.instanceColor&&(Tt=C.instanceColor)),Tt!==void 0){const Rt=Tt.normalized,Wt=Tt.itemSize,se=t.get(Tt);if(se===void 0)continue;const ue=se.buffer,V=se.type,gt=se.bytesPerElement,it=V===s.INT||V===s.UNSIGNED_INT||Tt.gpuType===Lm;if(Tt.isInterleavedBufferAttribute){const ut=Tt.data,rt=ut.stride,Mt=Tt.offset;if(ut.isInstancedInterleavedBuffer){for(let wt=0;wt<Z.locationSize;wt++)x(Z.location+wt,ut.meshPerAttribute);C.isInstancedMesh!==!0&&mt._maxInstanceCount===void 0&&(mt._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let wt=0;wt<Z.locationSize;wt++)E(Z.location+wt);s.bindBuffer(s.ARRAY_BUFFER,ue);for(let wt=0;wt<Z.locationSize;wt++)z(Z.location+wt,Wt/Z.locationSize,V,Rt,rt*gt,(Mt+Wt/Z.locationSize*wt)*gt,it)}else{if(Tt.isInstancedBufferAttribute){for(let ut=0;ut<Z.locationSize;ut++)x(Z.location+ut,Tt.meshPerAttribute);C.isInstancedMesh!==!0&&mt._maxInstanceCount===void 0&&(mt._maxInstanceCount=Tt.meshPerAttribute*Tt.count)}else for(let ut=0;ut<Z.locationSize;ut++)E(Z.location+ut);s.bindBuffer(s.ARRAY_BUFFER,ue);for(let ut=0;ut<Z.locationSize;ut++)z(Z.location+ut,Wt/Z.locationSize,V,Rt,Wt*gt,Wt/Z.locationSize*ut*gt,it)}}else if(Y!==void 0){const Rt=Y[ct];if(Rt!==void 0)switch(Rt.length){case 2:s.vertexAttrib2fv(Z.location,Rt);break;case 3:s.vertexAttrib3fv(Z.location,Rt);break;case 4:s.vertexAttrib4fv(Z.location,Rt);break;default:s.vertexAttrib1fv(Z.location,Rt)}}}}O()}function H(){I();for(const C in r){const G=r[C];for(const nt in G){const mt=G[nt];for(const _t in mt)_(mt[_t].object),delete mt[_t];delete G[nt]}delete r[C]}}function B(C){if(r[C.id]===void 0)return;const G=r[C.id];for(const nt in G){const mt=G[nt];for(const _t in mt)_(mt[_t].object),delete mt[_t];delete G[nt]}delete r[C.id]}function N(C){for(const G in r){const nt=r[G];if(nt[C.id]===void 0)continue;const mt=nt[C.id];for(const _t in mt)_(mt[_t].object),delete mt[_t];delete nt[C.id]}}function I(){D(),f=!0,c!==l&&(c=l,m(c.object))}function D(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:I,resetDefaultState:D,dispose:H,releaseStatesOfGeometry:B,releaseStatesOfProgram:N,initAttributes:R,enableAttribute:E,disableUnusedAttributes:O}}function Jw(s,t,i){let r;function l(m){r=m}function c(m,_){s.drawArrays(r,m,_),i.update(_,r,1)}function f(m,_,g){g!==0&&(s.drawArraysInstanced(r,m,_,g),i.update(_,r,g))}function d(m,_,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,m,0,_,0,g);let y=0;for(let T=0;T<g;T++)y+=_[T];i.update(y,r,1)}function p(m,_,g,v){if(g===0)return;const y=t.get("WEBGL_multi_draw");if(y===null)for(let T=0;T<m.length;T++)f(m[T],_[T],v[T]);else{y.multiDrawArraysInstancedWEBGL(r,m,0,_,0,v,0,g);let T=0;for(let R=0;R<g;R++)T+=_[R]*v[R];i.update(T,r,1)}}this.setMode=l,this.render=c,this.renderInstances=f,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function $w(s,t,i,r){let l;function c(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const N=t.get("EXT_texture_filter_anisotropic");l=s.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function f(N){return!(N!==Xi&&r.convert(N)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(N){const I=N===Ql&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(N!==fa&&r.convert(N)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==la&&!I)}function p(N){if(N==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const _=p(m);_!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",_,"instead."),m=_);const g=i.logarithmicDepthBuffer===!0,v=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),y=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),T=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=s.getParameter(s.MAX_TEXTURE_SIZE),E=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),O=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),z=s.getParameter(s.MAX_VARYING_VECTORS),U=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),H=T>0,B=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:f,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:g,reversedDepthBuffer:v,maxTextures:y,maxVertexTextures:T,maxTextureSize:R,maxCubemapSize:E,maxAttributes:x,maxVertexUniforms:O,maxVaryings:z,maxFragmentUniforms:U,vertexTextures:H,maxSamples:B}}function tR(s){const t=this;let i=null,r=0,l=!1,c=!1;const f=new as,d=new ve,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(g,v){const y=g.length!==0||v||r!==0||l;return l=v,r=g.length,y},this.beginShadows=function(){c=!0,_(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(g,v){i=_(g,v,0)},this.setState=function(g,v,y){const T=g.clippingPlanes,R=g.clipIntersection,E=g.clipShadows,x=s.get(g);if(!l||T===null||T.length===0||c&&!E)c?_(null):m();else{const O=c?0:r,z=O*4;let U=x.clippingState||null;p.value=U,U=_(T,v,z,y);for(let H=0;H!==z;++H)U[H]=i[H];x.clippingState=U,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=O}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function _(g,v,y,T){const R=g!==null?g.length:0;let E=null;if(R!==0){if(E=p.value,T!==!0||E===null){const x=y+R*4,O=v.matrixWorldInverse;d.getNormalMatrix(O),(E===null||E.length<x)&&(E=new Float32Array(x));for(let z=0,U=y;z!==R;++z,U+=4)f.copy(g[z]).applyMatrix4(O,d),f.normal.toArray(E,U),E[U+3]=f.constant}p.value=E,p.needsUpdate=!0}return t.numPlanes=R,t.numIntersection=0,E}}function eR(s){let t=new WeakMap;function i(f,d){return d===Vp?f.mapping=To:d===Gp&&(f.mapping=Ao),f}function r(f){if(f&&f.isTexture){const d=f.mapping;if(d===Vp||d===Gp)if(t.has(f)){const p=t.get(f).texture;return i(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const m=new PT(p.height);return m.fromEquirectangularTexture(s,f),t.set(f,m),f.addEventListener("dispose",l),i(m.texture,f.mapping)}else return null}}return f}function l(f){const d=f.target;d.removeEventListener("dispose",l);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function c(){t=new WeakMap}return{get:r,dispose:c}}const xo=4,Wy=[.125,.215,.35,.446,.526,.582],os=20,_p=new jm,Yy=new ye;let yp=null,xp=0,Sp=0,Ep=!1;const rs=(1+Math.sqrt(5))/2,go=1/rs,jy=[new tt(-rs,go,0),new tt(rs,go,0),new tt(-go,0,rs),new tt(go,0,rs),new tt(0,rs,-go),new tt(0,rs,go),new tt(-1,1,-1),new tt(1,1,-1),new tt(-1,1,1),new tt(1,1,1)],nR=new tt;class Zy{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,i=0,r=.1,l=100,c={}){const{size:f=256,position:d=nR}=c;yp=this._renderer.getRenderTarget(),xp=this._renderer.getActiveCubeFace(),Sp=this._renderer.getActiveMipmapLevel(),Ep=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(f);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(t,r,l,p,d),i>0&&this._blur(p,0,0,i),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jy(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qy(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(yp,xp,Sp),this._renderer.xr.enabled=Ep,t.scissorTest=!1,ju(t,0,0,t.width,t.height)}_fromTexture(t,i){t.mapping===To||t.mapping===Ao?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),yp=this._renderer.getRenderTarget(),xp=this._renderer.getActiveCubeFace(),Sp=this._renderer.getActiveMipmapLevel(),Ep=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(t,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:oa,minFilter:oa,generateMipmaps:!1,type:Ql,format:Xi,colorSpace:wo,depthBuffer:!1},l=Ky(t,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ky(t,i,r);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=iR(c)),this._blurMaterial=aR(c,t,i)}return l}_compileMaterial(t){const i=new An(this._lodPlanes[0],t);this._renderer.compile(i,_p)}_sceneToCubeUV(t,i,r,l,c){const p=new Vi(90,1,i,r),m=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],g=this._renderer,v=g.autoClear,y=g.toneMapping;g.getClearColor(Yy),g.toneMapping=br,g.autoClear=!1,g.state.buffers.depth.getReversed()&&(g.setRenderTarget(l),g.clearDepth(),g.setRenderTarget(null));const R=new Er({name:"PMREM.Background",side:ri,depthWrite:!1,depthTest:!1}),E=new An(new $l,R);let x=!1;const O=t.background;O?O.isColor&&(R.color.copy(O),t.background=null,x=!0):(R.color.copy(Yy),x=!0);for(let z=0;z<6;z++){const U=z%3;U===0?(p.up.set(0,m[z],0),p.position.set(c.x,c.y,c.z),p.lookAt(c.x+_[z],c.y,c.z)):U===1?(p.up.set(0,0,m[z]),p.position.set(c.x,c.y,c.z),p.lookAt(c.x,c.y+_[z],c.z)):(p.up.set(0,m[z],0),p.position.set(c.x,c.y,c.z),p.lookAt(c.x,c.y,c.z+_[z]));const H=this._cubeSize;ju(l,U*H,z>2?H:0,H,H),g.setRenderTarget(l),x&&g.render(E,p),g.render(t,p)}E.geometry.dispose(),E.material.dispose(),g.toneMapping=y,g.autoClear=v,t.background=O}_textureToCubeUV(t,i){const r=this._renderer,l=t.mapping===To||t.mapping===Ao;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jy()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qy());const c=l?this._cubemapMaterial:this._equirectMaterial,f=new An(this._lodPlanes[0],c),d=c.uniforms;d.envMap.value=t;const p=this._cubeSize;ju(i,0,0,3*p,2*p),r.setRenderTarget(i),r.render(f,_p)}_applyPMREM(t){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const f=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),d=jy[(l-c-1)%jy.length];this._blur(t,c-1,c,f,d)}i.autoClear=r}_blur(t,i,r,l,c){const f=this._pingPongRenderTarget;this._halfBlur(t,f,i,r,l,"latitudinal",c),this._halfBlur(f,t,r,r,l,"longitudinal",c)}_halfBlur(t,i,r,l,c,f,d){const p=this._renderer,m=this._blurMaterial;f!=="latitudinal"&&f!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const _=3,g=new An(this._lodPlanes[l],m),v=m.uniforms,y=this._sizeLods[r]-1,T=isFinite(c)?Math.PI/(2*y):2*Math.PI/(2*os-1),R=c/T,E=isFinite(c)?1+Math.floor(_*R):os;E>os&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${E} samples when the maximum is set to ${os}`);const x=[];let O=0;for(let N=0;N<os;++N){const I=N/R,D=Math.exp(-I*I/2);x.push(D),N===0?O+=D:N<E&&(O+=2*D)}for(let N=0;N<x.length;N++)x[N]=x[N]/O;v.envMap.value=t.texture,v.samples.value=E,v.weights.value=x,v.latitudinal.value=f==="latitudinal",d&&(v.poleAxis.value=d);const{_lodMax:z}=this;v.dTheta.value=T,v.mipInt.value=z-r;const U=this._sizeLods[l],H=3*U*(l>z-xo?l-z+xo:0),B=4*(this._cubeSize-U);ju(i,H,B,3*U,2*U),p.setRenderTarget(i),p.render(g,_p)}}function iR(s){const t=[],i=[],r=[];let l=s;const c=s-xo+1+Wy.length;for(let f=0;f<c;f++){const d=Math.pow(2,l);i.push(d);let p=1/d;f>s-xo?p=Wy[f-s+xo-1]:f===0&&(p=0),r.push(p);const m=1/(d-2),_=-m,g=1+m,v=[_,_,g,_,g,g,_,_,g,g,_,g],y=6,T=6,R=3,E=2,x=1,O=new Float32Array(R*T*y),z=new Float32Array(E*T*y),U=new Float32Array(x*T*y);for(let B=0;B<y;B++){const N=B%3*2/3-1,I=B>2?0:-1,D=[N,I,0,N+2/3,I,0,N+2/3,I+1,0,N,I,0,N+2/3,I+1,0,N,I+1,0];O.set(D,R*T*B),z.set(v,E*T*B);const C=[B,B,B,B,B,B];U.set(C,x*T*B)}const H=new xi;H.setAttribute("position",new qi(O,R)),H.setAttribute("uv",new qi(z,E)),H.setAttribute("faceIndex",new qi(U,x)),t.push(H),l>xo&&l--}return{lodPlanes:t,sizeLods:i,sigmas:r}}function Ky(s,t,i){const r=new Ar(s,t,i);return r.texture.mapping=uf,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function ju(s,t,i,r,l){s.viewport.set(t,i,r,l),s.scissor.set(t,i,r,l)}function aR(s,t,i){const r=new Float32Array(os),l=new tt(0,1,0);return new Ba({name:"SphericalGaussianBlur",defines:{n:os,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Zm(),fragmentShader:`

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
		`,blending:Mr,depthTest:!1,depthWrite:!1})}function Qy(){return new Ba({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zm(),fragmentShader:`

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
		`,blending:Mr,depthTest:!1,depthWrite:!1})}function Jy(){return new Ba({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mr,depthTest:!1,depthWrite:!1})}function Zm(){return`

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
	`}function rR(s){let t=new WeakMap,i=null;function r(d){if(d&&d.isTexture){const p=d.mapping,m=p===Vp||p===Gp,_=p===To||p===Ao;if(m||_){let g=t.get(d);const v=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==v)return i===null&&(i=new Zy(s)),g=m?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{const y=d.image;return m&&y&&y.height>0||_&&y&&l(y)?(i===null&&(i=new Zy(s)),g=m?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",c),g.texture):null}}}return d}function l(d){let p=0;const m=6;for(let _=0;_<m;_++)d[_]!==void 0&&p++;return p===m}function c(d){const p=d.target;p.removeEventListener("dispose",c);const m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function f(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function sR(s){const t={};function i(r){if(t[r]!==void 0)return t[r];let l;switch(r){case"WEBGL_depth_texture":l=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=s.getExtension(r)}return t[r]=l,l}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const l=i(r);return l===null&&Zl("THREE.WebGLRenderer: "+r+" extension not supported."),l}}}function oR(s,t,i,r){const l={},c=new WeakMap;function f(g){const v=g.target;v.index!==null&&t.remove(v.index);for(const T in v.attributes)t.remove(v.attributes[T]);v.removeEventListener("dispose",f),delete l[v.id];const y=c.get(v);y&&(t.remove(y),c.delete(v)),r.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,i.memory.geometries--}function d(g,v){return l[v.id]===!0||(v.addEventListener("dispose",f),l[v.id]=!0,i.memory.geometries++),v}function p(g){const v=g.attributes;for(const y in v)t.update(v[y],s.ARRAY_BUFFER)}function m(g){const v=[],y=g.index,T=g.attributes.position;let R=0;if(y!==null){const O=y.array;R=y.version;for(let z=0,U=O.length;z<U;z+=3){const H=O[z+0],B=O[z+1],N=O[z+2];v.push(H,B,B,N,N,H)}}else if(T!==void 0){const O=T.array;R=T.version;for(let z=0,U=O.length/3-1;z<U;z+=3){const H=z+0,B=z+1,N=z+2;v.push(H,B,B,N,N,H)}}else return;const E=new(gx(v)?Ex:Sx)(v,1);E.version=R;const x=c.get(g);x&&t.remove(x),c.set(g,E)}function _(g){const v=c.get(g);if(v){const y=g.index;y!==null&&v.version<y.version&&m(g)}else m(g);return c.get(g)}return{get:d,update:p,getWireframeAttribute:_}}function lR(s,t,i){let r;function l(v){r=v}let c,f;function d(v){c=v.type,f=v.bytesPerElement}function p(v,y){s.drawElements(r,y,c,v*f),i.update(y,r,1)}function m(v,y,T){T!==0&&(s.drawElementsInstanced(r,y,c,v*f,T),i.update(y,r,T))}function _(v,y,T){if(T===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,y,0,c,v,0,T);let E=0;for(let x=0;x<T;x++)E+=y[x];i.update(E,r,1)}function g(v,y,T,R){if(T===0)return;const E=t.get("WEBGL_multi_draw");if(E===null)for(let x=0;x<v.length;x++)m(v[x]/f,y[x],R[x]);else{E.multiDrawElementsInstancedWEBGL(r,y,0,c,v,0,R,0,T);let x=0;for(let O=0;O<T;O++)x+=y[O]*R[O];i.update(x,r,1)}}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=m,this.renderMultiDraw=_,this.renderMultiDrawInstances=g}function cR(s){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(c,f,d){switch(i.calls++,f){case s.TRIANGLES:i.triangles+=d*(c/3);break;case s.LINES:i.lines+=d*(c/2);break;case s.LINE_STRIP:i.lines+=d*(c-1);break;case s.LINE_LOOP:i.lines+=d*c;break;case s.POINTS:i.points+=d*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",f);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:r}}function uR(s,t,i){const r=new WeakMap,l=new on;function c(f,d,p){const m=f.morphTargetInfluences,_=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=_!==void 0?_.length:0;let v=r.get(d);if(v===void 0||v.count!==g){let C=function(){I.dispose(),r.delete(d),d.removeEventListener("dispose",C)};var y=C;v!==void 0&&v.texture.dispose();const T=d.morphAttributes.position!==void 0,R=d.morphAttributes.normal!==void 0,E=d.morphAttributes.color!==void 0,x=d.morphAttributes.position||[],O=d.morphAttributes.normal||[],z=d.morphAttributes.color||[];let U=0;T===!0&&(U=1),R===!0&&(U=2),E===!0&&(U=3);let H=d.attributes.position.count*U,B=1;H>t.maxTextureSize&&(B=Math.ceil(H/t.maxTextureSize),H=t.maxTextureSize);const N=new Float32Array(H*B*4*g),I=new vx(N,H,B,g);I.type=la,I.needsUpdate=!0;const D=U*4;for(let G=0;G<g;G++){const nt=x[G],mt=O[G],_t=z[G],lt=H*B*4*G;for(let Y=0;Y<nt.count;Y++){const ct=Y*D;T===!0&&(l.fromBufferAttribute(nt,Y),N[lt+ct+0]=l.x,N[lt+ct+1]=l.y,N[lt+ct+2]=l.z,N[lt+ct+3]=0),R===!0&&(l.fromBufferAttribute(mt,Y),N[lt+ct+4]=l.x,N[lt+ct+5]=l.y,N[lt+ct+6]=l.z,N[lt+ct+7]=0),E===!0&&(l.fromBufferAttribute(_t,Y),N[lt+ct+8]=l.x,N[lt+ct+9]=l.y,N[lt+ct+10]=l.z,N[lt+ct+11]=_t.itemSize===4?l.w:1)}}v={count:g,texture:I,size:new fe(H,B)},r.set(d,v),d.addEventListener("dispose",C)}if(f.isInstancedMesh===!0&&f.morphTexture!==null)p.getUniforms().setValue(s,"morphTexture",f.morphTexture,i);else{let T=0;for(let E=0;E<m.length;E++)T+=m[E];const R=d.morphTargetsRelative?1:1-T;p.getUniforms().setValue(s,"morphTargetBaseInfluence",R),p.getUniforms().setValue(s,"morphTargetInfluences",m)}p.getUniforms().setValue(s,"morphTargetsTexture",v.texture,i),p.getUniforms().setValue(s,"morphTargetsTextureSize",v.size)}return{update:c}}function fR(s,t,i,r){let l=new WeakMap;function c(p){const m=r.render.frame,_=p.geometry,g=t.get(p,_);if(l.get(g)!==m&&(t.update(g),l.set(g,m)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),l.get(p)!==m&&(i.update(p.instanceMatrix,s.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,s.ARRAY_BUFFER),l.set(p,m))),p.isSkinnedMesh){const v=p.skeleton;l.get(v)!==m&&(v.update(),l.set(v,m))}return g}function f(){l=new WeakMap}function d(p){const m=p.target;m.removeEventListener("dispose",d),i.remove(m.instanceMatrix),m.instanceColor!==null&&i.remove(m.instanceColor)}return{update:c,dispose:f}}const Ux=new Vn,$y=new Xm(1,1),Lx=new vx,Ox=new yT,zx=new Tx,t1=[],e1=[],n1=new Float32Array(16),i1=new Float32Array(9),a1=new Float32Array(4);function Oo(s,t,i){const r=s[0];if(r<=0||r>0)return s;const l=t*i;let c=t1[l];if(c===void 0&&(c=new Float32Array(l),t1[l]=c),t!==0){r.toArray(c,0);for(let f=1,d=0;f!==t;++f)d+=i,s[f].toArray(c,d)}return c}function xn(s,t){if(s.length!==t.length)return!1;for(let i=0,r=s.length;i<r;i++)if(s[i]!==t[i])return!1;return!0}function Sn(s,t){for(let i=0,r=t.length;i<r;i++)s[i]=t[i]}function ff(s,t){let i=e1[t];i===void 0&&(i=new Int32Array(t),e1[t]=i);for(let r=0;r!==t;++r)i[r]=s.allocateTextureUnit();return i}function hR(s,t){const i=this.cache;i[0]!==t&&(s.uniform1f(this.addr,t),i[0]=t)}function dR(s,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(xn(i,t))return;s.uniform2fv(this.addr,t),Sn(i,t)}}function pR(s,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(xn(i,t))return;s.uniform3fv(this.addr,t),Sn(i,t)}}function mR(s,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(xn(i,t))return;s.uniform4fv(this.addr,t),Sn(i,t)}}function gR(s,t){const i=this.cache,r=t.elements;if(r===void 0){if(xn(i,t))return;s.uniformMatrix2fv(this.addr,!1,t),Sn(i,t)}else{if(xn(i,r))return;a1.set(r),s.uniformMatrix2fv(this.addr,!1,a1),Sn(i,r)}}function vR(s,t){const i=this.cache,r=t.elements;if(r===void 0){if(xn(i,t))return;s.uniformMatrix3fv(this.addr,!1,t),Sn(i,t)}else{if(xn(i,r))return;i1.set(r),s.uniformMatrix3fv(this.addr,!1,i1),Sn(i,r)}}function _R(s,t){const i=this.cache,r=t.elements;if(r===void 0){if(xn(i,t))return;s.uniformMatrix4fv(this.addr,!1,t),Sn(i,t)}else{if(xn(i,r))return;n1.set(r),s.uniformMatrix4fv(this.addr,!1,n1),Sn(i,r)}}function yR(s,t){const i=this.cache;i[0]!==t&&(s.uniform1i(this.addr,t),i[0]=t)}function xR(s,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(xn(i,t))return;s.uniform2iv(this.addr,t),Sn(i,t)}}function SR(s,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(xn(i,t))return;s.uniform3iv(this.addr,t),Sn(i,t)}}function ER(s,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(xn(i,t))return;s.uniform4iv(this.addr,t),Sn(i,t)}}function MR(s,t){const i=this.cache;i[0]!==t&&(s.uniform1ui(this.addr,t),i[0]=t)}function bR(s,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(xn(i,t))return;s.uniform2uiv(this.addr,t),Sn(i,t)}}function TR(s,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(xn(i,t))return;s.uniform3uiv(this.addr,t),Sn(i,t)}}function AR(s,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(xn(i,t))return;s.uniform4uiv(this.addr,t),Sn(i,t)}}function wR(s,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l);let c;this.type===s.SAMPLER_2D_SHADOW?($y.compareFunction=mx,c=$y):c=Ux,i.setTexture2D(t||c,l)}function RR(s,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(t||Ox,l)}function CR(s,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),i.setTextureCube(t||zx,l)}function DR(s,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(t||Lx,l)}function NR(s){switch(s){case 5126:return hR;case 35664:return dR;case 35665:return pR;case 35666:return mR;case 35674:return gR;case 35675:return vR;case 35676:return _R;case 5124:case 35670:return yR;case 35667:case 35671:return xR;case 35668:case 35672:return SR;case 35669:case 35673:return ER;case 5125:return MR;case 36294:return bR;case 36295:return TR;case 36296:return AR;case 35678:case 36198:case 36298:case 36306:case 35682:return wR;case 35679:case 36299:case 36307:return RR;case 35680:case 36300:case 36308:case 36293:return CR;case 36289:case 36303:case 36311:case 36292:return DR}}function UR(s,t){s.uniform1fv(this.addr,t)}function LR(s,t){const i=Oo(t,this.size,2);s.uniform2fv(this.addr,i)}function OR(s,t){const i=Oo(t,this.size,3);s.uniform3fv(this.addr,i)}function zR(s,t){const i=Oo(t,this.size,4);s.uniform4fv(this.addr,i)}function PR(s,t){const i=Oo(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,i)}function IR(s,t){const i=Oo(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,i)}function BR(s,t){const i=Oo(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,i)}function FR(s,t){s.uniform1iv(this.addr,t)}function HR(s,t){s.uniform2iv(this.addr,t)}function kR(s,t){s.uniform3iv(this.addr,t)}function VR(s,t){s.uniform4iv(this.addr,t)}function GR(s,t){s.uniform1uiv(this.addr,t)}function XR(s,t){s.uniform2uiv(this.addr,t)}function qR(s,t){s.uniform3uiv(this.addr,t)}function WR(s,t){s.uniform4uiv(this.addr,t)}function YR(s,t,i){const r=this.cache,l=t.length,c=ff(i,l);xn(r,c)||(s.uniform1iv(this.addr,c),Sn(r,c));for(let f=0;f!==l;++f)i.setTexture2D(t[f]||Ux,c[f])}function jR(s,t,i){const r=this.cache,l=t.length,c=ff(i,l);xn(r,c)||(s.uniform1iv(this.addr,c),Sn(r,c));for(let f=0;f!==l;++f)i.setTexture3D(t[f]||Ox,c[f])}function ZR(s,t,i){const r=this.cache,l=t.length,c=ff(i,l);xn(r,c)||(s.uniform1iv(this.addr,c),Sn(r,c));for(let f=0;f!==l;++f)i.setTextureCube(t[f]||zx,c[f])}function KR(s,t,i){const r=this.cache,l=t.length,c=ff(i,l);xn(r,c)||(s.uniform1iv(this.addr,c),Sn(r,c));for(let f=0;f!==l;++f)i.setTexture2DArray(t[f]||Lx,c[f])}function QR(s){switch(s){case 5126:return UR;case 35664:return LR;case 35665:return OR;case 35666:return zR;case 35674:return PR;case 35675:return IR;case 35676:return BR;case 5124:case 35670:return FR;case 35667:case 35671:return HR;case 35668:case 35672:return kR;case 35669:case 35673:return VR;case 5125:return GR;case 36294:return XR;case 36295:return qR;case 36296:return WR;case 35678:case 36198:case 36298:case 36306:case 35682:return YR;case 35679:case 36299:case 36307:return jR;case 35680:case 36300:case 36308:case 36293:return ZR;case 36289:case 36303:case 36311:case 36292:return KR}}class JR{constructor(t,i,r){this.id=t,this.addr=r,this.cache=[],this.type=i.type,this.setValue=NR(i.type)}}class $R{constructor(t,i,r){this.id=t,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=QR(i.type)}}class tC{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,r){const l=this.seq;for(let c=0,f=l.length;c!==f;++c){const d=l[c];d.setValue(t,i[d.id],r)}}}const Mp=/(\w+)(\])?(\[|\.)?/g;function r1(s,t){s.seq.push(t),s.map[t.id]=t}function eC(s,t,i){const r=s.name,l=r.length;for(Mp.lastIndex=0;;){const c=Mp.exec(r),f=Mp.lastIndex;let d=c[1];const p=c[2]==="]",m=c[3];if(p&&(d=d|0),m===void 0||m==="["&&f+2===l){r1(i,m===void 0?new JR(d,s,t):new $R(d,s,t));break}else{let g=i.map[d];g===void 0&&(g=new tC(d),r1(i,g)),i=g}}}class ef{constructor(t,i){this.seq=[],this.map={};const r=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let l=0;l<r;++l){const c=t.getActiveUniform(i,l),f=t.getUniformLocation(i,c.name);eC(c,f,this)}}setValue(t,i,r,l){const c=this.map[i];c!==void 0&&c.setValue(t,r,l)}setOptional(t,i,r){const l=i[r];l!==void 0&&this.setValue(t,r,l)}static upload(t,i,r,l){for(let c=0,f=i.length;c!==f;++c){const d=i[c],p=r[d.id];p.needsUpdate!==!1&&d.setValue(t,p.value,l)}}static seqWithValue(t,i){const r=[];for(let l=0,c=t.length;l!==c;++l){const f=t[l];f.id in i&&r.push(f)}return r}}function s1(s,t,i){const r=s.createShader(t);return s.shaderSource(r,i),s.compileShader(r),r}const nC=37297;let iC=0;function aC(s,t){const i=s.split(`
`),r=[],l=Math.max(t-6,0),c=Math.min(t+6,i.length);for(let f=l;f<c;f++){const d=f+1;r.push(`${d===t?">":" "} ${d}: ${i[f]}`)}return r.join(`
`)}const o1=new ve;function rC(s){Pe._getMatrix(o1,Pe.workingColorSpace,s);const t=`mat3( ${o1.elements.map(i=>i.toFixed(4))} )`;switch(Pe.getTransfer(s)){case sf:return[t,"LinearTransferOETF"];case We:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function l1(s,t,i){const r=s.getShaderParameter(t,s.COMPILE_STATUS),c=(s.getShaderInfoLog(t)||"").trim();if(r&&c==="")return"";const f=/ERROR: 0:(\d+)/.exec(c);if(f){const d=parseInt(f[1]);return i.toUpperCase()+`

`+c+`

`+aC(s.getShaderSource(t),d)}else return c}function sC(s,t){const i=rC(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function oC(s,t){let i;switch(t){case Ub:i="Linear";break;case Lb:i="Reinhard";break;case Ob:i="Cineon";break;case zb:i="ACESFilmic";break;case Ib:i="AgX";break;case Bb:i="Neutral";break;case Pb:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+s+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Zu=new tt;function lC(){Pe.getLuminanceCoefficients(Zu);const s=Zu.x.toFixed(4),t=Zu.y.toFixed(4),i=Zu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cC(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ll).join(`
`)}function uC(s){const t=[];for(const i in s){const r=s[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function fC(s,t){const i={},r=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const c=s.getActiveAttrib(t,l),f=c.name;let d=1;c.type===s.FLOAT_MAT2&&(d=2),c.type===s.FLOAT_MAT3&&(d=3),c.type===s.FLOAT_MAT4&&(d=4),i[f]={type:c.type,location:s.getAttribLocation(t,f),locationSize:d}}return i}function Ll(s){return s!==""}function c1(s,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function u1(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const hC=/^[ \t]*#include +<([\w\d./]+)>/gm;function Em(s){return s.replace(hC,pC)}const dC=new Map;function pC(s,t){let i=_e[t];if(i===void 0){const r=dC.get(t);if(r!==void 0)i=_e[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("Can not resolve #include <"+t+">")}return Em(i)}const mC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function f1(s){return s.replace(mC,gC)}function gC(s,t,i,r){let l="";for(let c=parseInt(t);c<parseInt(i);c++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function h1(s){let t=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function vC(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===ax?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===rx?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===za&&(t="SHADOWMAP_TYPE_VSM"),t}function _C(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case To:case Ao:t="ENVMAP_TYPE_CUBE";break;case uf:t="ENVMAP_TYPE_CUBE_UV";break}return t}function yC(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Ao&&(t="ENVMAP_MODE_REFRACTION"),t}function xC(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Um:t="ENVMAP_BLENDING_MULTIPLY";break;case Db:t="ENVMAP_BLENDING_MIX";break;case Nb:t="ENVMAP_BLENDING_ADD";break}return t}function SC(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const i=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function EC(s,t,i,r){const l=s.getContext(),c=i.defines;let f=i.vertexShader,d=i.fragmentShader;const p=vC(i),m=_C(i),_=yC(i),g=xC(i),v=SC(i),y=cC(i),T=uC(c),R=l.createProgram();let E,x,O=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(E=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(Ll).join(`
`),E.length>0&&(E+=`
`),x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(Ll).join(`
`),x.length>0&&(x+=`
`)):(E=[h1(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ll).join(`
`),x=[h1(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+_:"",i.envMap?"#define "+g:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==br?"#define TONE_MAPPING":"",i.toneMapping!==br?_e.tonemapping_pars_fragment:"",i.toneMapping!==br?oC("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,sC("linearToOutputTexel",i.outputColorSpace),lC(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Ll).join(`
`)),f=Em(f),f=c1(f,i),f=u1(f,i),d=Em(d),d=c1(d,i),d=u1(d,i),f=f1(f),d=f1(d),i.isRawShaderMaterial!==!0&&(O=`#version 300 es
`,E=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,x=["#define varying in",i.glslVersion===vy?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===vy?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const z=O+E+f,U=O+x+d,H=s1(l,l.VERTEX_SHADER,z),B=s1(l,l.FRAGMENT_SHADER,U);l.attachShader(R,H),l.attachShader(R,B),i.index0AttributeName!==void 0?l.bindAttribLocation(R,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(R,0,"position"),l.linkProgram(R);function N(G){if(s.debug.checkShaderErrors){const nt=l.getProgramInfoLog(R)||"",mt=l.getShaderInfoLog(H)||"",_t=l.getShaderInfoLog(B)||"",lt=nt.trim(),Y=mt.trim(),ct=_t.trim();let Z=!0,Tt=!0;if(l.getProgramParameter(R,l.LINK_STATUS)===!1)if(Z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(l,R,H,B);else{const Rt=l1(l,H,"vertex"),Wt=l1(l,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(R,l.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+lt+`
`+Rt+`
`+Wt)}else lt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",lt):(Y===""||ct==="")&&(Tt=!1);Tt&&(G.diagnostics={runnable:Z,programLog:lt,vertexShader:{log:Y,prefix:E},fragmentShader:{log:ct,prefix:x}})}l.deleteShader(H),l.deleteShader(B),I=new ef(l,R),D=fC(l,R)}let I;this.getUniforms=function(){return I===void 0&&N(this),I};let D;this.getAttributes=function(){return D===void 0&&N(this),D};let C=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=l.getProgramParameter(R,nC)),C},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(R),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=iC++,this.cacheKey=t,this.usedTimes=1,this.program=R,this.vertexShader=H,this.fragmentShader=B,this}let MC=0;class bC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const i=t.vertexShader,r=t.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(r),f=this._getShaderCacheForMaterial(t);return f.has(l)===!1&&(f.add(l),l.usedTimes++),f.has(c)===!1&&(f.add(c),c.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let r=i.get(t);return r===void 0&&(r=new Set,i.set(t,r)),r}_getShaderStage(t){const i=this.shaderCache;let r=i.get(t);return r===void 0&&(r=new TC(t),i.set(t,r)),r}}class TC{constructor(t){this.id=MC++,this.code=t,this.usedTimes=0}}function AC(s,t,i,r,l,c,f){const d=new yx,p=new bC,m=new Set,_=[],g=l.logarithmicDepthBuffer,v=l.vertexTextures;let y=l.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(D){return m.add(D),D===0?"uv":`uv${D}`}function E(D,C,G,nt,mt){const _t=nt.fog,lt=mt.geometry,Y=D.isMeshStandardMaterial?nt.environment:null,ct=(D.isMeshStandardMaterial?i:t).get(D.envMap||Y),Z=ct&&ct.mapping===uf?ct.image.height:null,Tt=T[D.type];D.precision!==null&&(y=l.getMaxPrecision(D.precision),y!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",y,"instead."));const Rt=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,Wt=Rt!==void 0?Rt.length:0;let se=0;lt.morphAttributes.position!==void 0&&(se=1),lt.morphAttributes.normal!==void 0&&(se=2),lt.morphAttributes.color!==void 0&&(se=3);let ue,V,gt,it;if(Tt){const Re=ra[Tt];ue=Re.vertexShader,V=Re.fragmentShader}else ue=D.vertexShader,V=D.fragmentShader,p.update(D),gt=p.getVertexShaderID(D),it=p.getFragmentShaderID(D);const ut=s.getRenderTarget(),rt=s.state.buffers.depth.getReversed(),Mt=mt.isInstancedMesh===!0,wt=mt.isBatchedMesh===!0,St=!!D.map,Qt=!!D.matcap,k=!!ct,At=!!D.aoMap,Vt=!!D.lightMap,Ct=!!D.bumpMap,Lt=!!D.normalMap,Yt=!!D.displacementMap,zt=!!D.emissiveMap,ee=!!D.metalnessMap,Me=!!D.roughnessMap,q=D.anisotropy>0,A=D.clearcoat>0,b=D.dispersion>0,P=D.iridescence>0,j=D.sheen>0,Q=D.transmission>0,ot=q&&!!D.anisotropyMap,Nt=A&&!!D.clearcoatMap,vt=A&&!!D.clearcoatNormalMap,It=A&&!!D.clearcoatRoughnessMap,qt=P&&!!D.iridescenceMap,Et=P&&!!D.iridescenceThicknessMap,Ot=j&&!!D.sheenColorMap,Bt=j&&!!D.sheenRoughnessMap,Ft=!!D.specularMap,Pt=!!D.specularColorMap,ae=!!D.specularIntensityMap,X=Q&&!!D.transmissionMap,Dt=Q&&!!D.thicknessMap,kt=!!D.gradientMap,jt=!!D.alphaMap,Ut=D.alphaTest>0,bt=!!D.alphaHash,$t=!!D.extensions;let de=br;D.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(de=s.toneMapping);const Ue={shaderID:Tt,shaderType:D.type,shaderName:D.name,vertexShader:ue,fragmentShader:V,defines:D.defines,customVertexShaderID:gt,customFragmentShaderID:it,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:y,batching:wt,batchingColor:wt&&mt._colorsTexture!==null,instancing:Mt,instancingColor:Mt&&mt.instanceColor!==null,instancingMorph:Mt&&mt.morphTexture!==null,supportsVertexTextures:v,outputColorSpace:ut===null?s.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:wo,alphaToCoverage:!!D.alphaToCoverage,map:St,matcap:Qt,envMap:k,envMapMode:k&&ct.mapping,envMapCubeUVHeight:Z,aoMap:At,lightMap:Vt,bumpMap:Ct,normalMap:Lt,displacementMap:v&&Yt,emissiveMap:zt,normalMapObjectSpace:Lt&&D.normalMapType===Vb,normalMapTangentSpace:Lt&&D.normalMapType===px,metalnessMap:ee,roughnessMap:Me,anisotropy:q,anisotropyMap:ot,clearcoat:A,clearcoatMap:Nt,clearcoatNormalMap:vt,clearcoatRoughnessMap:It,dispersion:b,iridescence:P,iridescenceMap:qt,iridescenceThicknessMap:Et,sheen:j,sheenColorMap:Ot,sheenRoughnessMap:Bt,specularMap:Ft,specularColorMap:Pt,specularIntensityMap:ae,transmission:Q,transmissionMap:X,thicknessMap:Dt,gradientMap:kt,opaque:D.transparent===!1&&D.blending===So&&D.alphaToCoverage===!1,alphaMap:jt,alphaTest:Ut,alphaHash:bt,combine:D.combine,mapUv:St&&R(D.map.channel),aoMapUv:At&&R(D.aoMap.channel),lightMapUv:Vt&&R(D.lightMap.channel),bumpMapUv:Ct&&R(D.bumpMap.channel),normalMapUv:Lt&&R(D.normalMap.channel),displacementMapUv:Yt&&R(D.displacementMap.channel),emissiveMapUv:zt&&R(D.emissiveMap.channel),metalnessMapUv:ee&&R(D.metalnessMap.channel),roughnessMapUv:Me&&R(D.roughnessMap.channel),anisotropyMapUv:ot&&R(D.anisotropyMap.channel),clearcoatMapUv:Nt&&R(D.clearcoatMap.channel),clearcoatNormalMapUv:vt&&R(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:It&&R(D.clearcoatRoughnessMap.channel),iridescenceMapUv:qt&&R(D.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&R(D.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&R(D.sheenColorMap.channel),sheenRoughnessMapUv:Bt&&R(D.sheenRoughnessMap.channel),specularMapUv:Ft&&R(D.specularMap.channel),specularColorMapUv:Pt&&R(D.specularColorMap.channel),specularIntensityMapUv:ae&&R(D.specularIntensityMap.channel),transmissionMapUv:X&&R(D.transmissionMap.channel),thicknessMapUv:Dt&&R(D.thicknessMap.channel),alphaMapUv:jt&&R(D.alphaMap.channel),vertexTangents:!!lt.attributes.tangent&&(Lt||q),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,pointsUvs:mt.isPoints===!0&&!!lt.attributes.uv&&(St||jt),fog:!!_t,useFog:D.fog===!0,fogExp2:!!_t&&_t.isFogExp2,flatShading:D.flatShading===!0&&D.wireframe===!1,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:rt,skinning:mt.isSkinnedMesh===!0,morphTargets:lt.morphAttributes.position!==void 0,morphNormals:lt.morphAttributes.normal!==void 0,morphColors:lt.morphAttributes.color!==void 0,morphTargetsCount:Wt,morphTextureStride:se,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:D.dithering,shadowMapEnabled:s.shadowMap.enabled&&G.length>0,shadowMapType:s.shadowMap.type,toneMapping:de,decodeVideoTexture:St&&D.map.isVideoTexture===!0&&Pe.getTransfer(D.map.colorSpace)===We,decodeVideoTextureEmissive:zt&&D.emissiveMap.isVideoTexture===!0&&Pe.getTransfer(D.emissiveMap.colorSpace)===We,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===sa,flipSided:D.side===ri,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:$t&&D.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&D.extensions.multiDraw===!0||wt)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return Ue.vertexUv1s=m.has(1),Ue.vertexUv2s=m.has(2),Ue.vertexUv3s=m.has(3),m.clear(),Ue}function x(D){const C=[];if(D.shaderID?C.push(D.shaderID):(C.push(D.customVertexShaderID),C.push(D.customFragmentShaderID)),D.defines!==void 0)for(const G in D.defines)C.push(G),C.push(D.defines[G]);return D.isRawShaderMaterial===!1&&(O(C,D),z(C,D),C.push(s.outputColorSpace)),C.push(D.customProgramCacheKey),C.join()}function O(D,C){D.push(C.precision),D.push(C.outputColorSpace),D.push(C.envMapMode),D.push(C.envMapCubeUVHeight),D.push(C.mapUv),D.push(C.alphaMapUv),D.push(C.lightMapUv),D.push(C.aoMapUv),D.push(C.bumpMapUv),D.push(C.normalMapUv),D.push(C.displacementMapUv),D.push(C.emissiveMapUv),D.push(C.metalnessMapUv),D.push(C.roughnessMapUv),D.push(C.anisotropyMapUv),D.push(C.clearcoatMapUv),D.push(C.clearcoatNormalMapUv),D.push(C.clearcoatRoughnessMapUv),D.push(C.iridescenceMapUv),D.push(C.iridescenceThicknessMapUv),D.push(C.sheenColorMapUv),D.push(C.sheenRoughnessMapUv),D.push(C.specularMapUv),D.push(C.specularColorMapUv),D.push(C.specularIntensityMapUv),D.push(C.transmissionMapUv),D.push(C.thicknessMapUv),D.push(C.combine),D.push(C.fogExp2),D.push(C.sizeAttenuation),D.push(C.morphTargetsCount),D.push(C.morphAttributeCount),D.push(C.numDirLights),D.push(C.numPointLights),D.push(C.numSpotLights),D.push(C.numSpotLightMaps),D.push(C.numHemiLights),D.push(C.numRectAreaLights),D.push(C.numDirLightShadows),D.push(C.numPointLightShadows),D.push(C.numSpotLightShadows),D.push(C.numSpotLightShadowsWithMaps),D.push(C.numLightProbes),D.push(C.shadowMapType),D.push(C.toneMapping),D.push(C.numClippingPlanes),D.push(C.numClipIntersection),D.push(C.depthPacking)}function z(D,C){d.disableAll(),C.supportsVertexTextures&&d.enable(0),C.instancing&&d.enable(1),C.instancingColor&&d.enable(2),C.instancingMorph&&d.enable(3),C.matcap&&d.enable(4),C.envMap&&d.enable(5),C.normalMapObjectSpace&&d.enable(6),C.normalMapTangentSpace&&d.enable(7),C.clearcoat&&d.enable(8),C.iridescence&&d.enable(9),C.alphaTest&&d.enable(10),C.vertexColors&&d.enable(11),C.vertexAlphas&&d.enable(12),C.vertexUv1s&&d.enable(13),C.vertexUv2s&&d.enable(14),C.vertexUv3s&&d.enable(15),C.vertexTangents&&d.enable(16),C.anisotropy&&d.enable(17),C.alphaHash&&d.enable(18),C.batching&&d.enable(19),C.dispersion&&d.enable(20),C.batchingColor&&d.enable(21),C.gradientMap&&d.enable(22),D.push(d.mask),d.disableAll(),C.fog&&d.enable(0),C.useFog&&d.enable(1),C.flatShading&&d.enable(2),C.logarithmicDepthBuffer&&d.enable(3),C.reversedDepthBuffer&&d.enable(4),C.skinning&&d.enable(5),C.morphTargets&&d.enable(6),C.morphNormals&&d.enable(7),C.morphColors&&d.enable(8),C.premultipliedAlpha&&d.enable(9),C.shadowMapEnabled&&d.enable(10),C.doubleSided&&d.enable(11),C.flipSided&&d.enable(12),C.useDepthPacking&&d.enable(13),C.dithering&&d.enable(14),C.transmission&&d.enable(15),C.sheen&&d.enable(16),C.opaque&&d.enable(17),C.pointsUvs&&d.enable(18),C.decodeVideoTexture&&d.enable(19),C.decodeVideoTextureEmissive&&d.enable(20),C.alphaToCoverage&&d.enable(21),D.push(d.mask)}function U(D){const C=T[D.type];let G;if(C){const nt=ra[C];G=UT.clone(nt.uniforms)}else G=D.uniforms;return G}function H(D,C){let G;for(let nt=0,mt=_.length;nt<mt;nt++){const _t=_[nt];if(_t.cacheKey===C){G=_t,++G.usedTimes;break}}return G===void 0&&(G=new EC(s,C,D,c),_.push(G)),G}function B(D){if(--D.usedTimes===0){const C=_.indexOf(D);_[C]=_[_.length-1],_.pop(),D.destroy()}}function N(D){p.remove(D)}function I(){p.dispose()}return{getParameters:E,getProgramCacheKey:x,getUniforms:U,acquireProgram:H,releaseProgram:B,releaseShaderCache:N,programs:_,dispose:I}}function wC(){let s=new WeakMap;function t(f){return s.has(f)}function i(f){let d=s.get(f);return d===void 0&&(d={},s.set(f,d)),d}function r(f){s.delete(f)}function l(f,d,p){s.get(f)[d]=p}function c(){s=new WeakMap}return{has:t,get:i,remove:r,update:l,dispose:c}}function RC(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function d1(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function p1(){const s=[];let t=0;const i=[],r=[],l=[];function c(){t=0,i.length=0,r.length=0,l.length=0}function f(g,v,y,T,R,E){let x=s[t];return x===void 0?(x={id:g.id,object:g,geometry:v,material:y,groupOrder:T,renderOrder:g.renderOrder,z:R,group:E},s[t]=x):(x.id=g.id,x.object=g,x.geometry=v,x.material=y,x.groupOrder=T,x.renderOrder=g.renderOrder,x.z=R,x.group=E),t++,x}function d(g,v,y,T,R,E){const x=f(g,v,y,T,R,E);y.transmission>0?r.push(x):y.transparent===!0?l.push(x):i.push(x)}function p(g,v,y,T,R,E){const x=f(g,v,y,T,R,E);y.transmission>0?r.unshift(x):y.transparent===!0?l.unshift(x):i.unshift(x)}function m(g,v){i.length>1&&i.sort(g||RC),r.length>1&&r.sort(v||d1),l.length>1&&l.sort(v||d1)}function _(){for(let g=t,v=s.length;g<v;g++){const y=s[g];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:i,transmissive:r,transparent:l,init:c,push:d,unshift:p,finish:_,sort:m}}function CC(){let s=new WeakMap;function t(r,l){const c=s.get(r);let f;return c===void 0?(f=new p1,s.set(r,[f])):l>=c.length?(f=new p1,c.push(f)):f=c[l],f}function i(){s=new WeakMap}return{get:t,dispose:i}}function DC(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new tt,color:new ye};break;case"SpotLight":i={position:new tt,direction:new tt,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new tt,color:new ye,distance:0,decay:0};break;case"HemisphereLight":i={direction:new tt,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":i={color:new ye,position:new tt,halfWidth:new tt,halfHeight:new tt};break}return s[t.id]=i,i}}}function NC(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=i,i}}}let UC=0;function LC(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function OC(s){const t=new DC,i=NC(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)r.probe.push(new tt);const l=new tt,c=new Je,f=new Je;function d(m){let _=0,g=0,v=0;for(let D=0;D<9;D++)r.probe[D].set(0,0,0);let y=0,T=0,R=0,E=0,x=0,O=0,z=0,U=0,H=0,B=0,N=0;m.sort(LC);for(let D=0,C=m.length;D<C;D++){const G=m[D],nt=G.color,mt=G.intensity,_t=G.distance,lt=G.shadow&&G.shadow.map?G.shadow.map.texture:null;if(G.isAmbientLight)_+=nt.r*mt,g+=nt.g*mt,v+=nt.b*mt;else if(G.isLightProbe){for(let Y=0;Y<9;Y++)r.probe[Y].addScaledVector(G.sh.coefficients[Y],mt);N++}else if(G.isDirectionalLight){const Y=t.get(G);if(Y.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const ct=G.shadow,Z=i.get(G);Z.shadowIntensity=ct.intensity,Z.shadowBias=ct.bias,Z.shadowNormalBias=ct.normalBias,Z.shadowRadius=ct.radius,Z.shadowMapSize=ct.mapSize,r.directionalShadow[y]=Z,r.directionalShadowMap[y]=lt,r.directionalShadowMatrix[y]=G.shadow.matrix,O++}r.directional[y]=Y,y++}else if(G.isSpotLight){const Y=t.get(G);Y.position.setFromMatrixPosition(G.matrixWorld),Y.color.copy(nt).multiplyScalar(mt),Y.distance=_t,Y.coneCos=Math.cos(G.angle),Y.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),Y.decay=G.decay,r.spot[R]=Y;const ct=G.shadow;if(G.map&&(r.spotLightMap[H]=G.map,H++,ct.updateMatrices(G),G.castShadow&&B++),r.spotLightMatrix[R]=ct.matrix,G.castShadow){const Z=i.get(G);Z.shadowIntensity=ct.intensity,Z.shadowBias=ct.bias,Z.shadowNormalBias=ct.normalBias,Z.shadowRadius=ct.radius,Z.shadowMapSize=ct.mapSize,r.spotShadow[R]=Z,r.spotShadowMap[R]=lt,U++}R++}else if(G.isRectAreaLight){const Y=t.get(G);Y.color.copy(nt).multiplyScalar(mt),Y.halfWidth.set(G.width*.5,0,0),Y.halfHeight.set(0,G.height*.5,0),r.rectArea[E]=Y,E++}else if(G.isPointLight){const Y=t.get(G);if(Y.color.copy(G.color).multiplyScalar(G.intensity),Y.distance=G.distance,Y.decay=G.decay,G.castShadow){const ct=G.shadow,Z=i.get(G);Z.shadowIntensity=ct.intensity,Z.shadowBias=ct.bias,Z.shadowNormalBias=ct.normalBias,Z.shadowRadius=ct.radius,Z.shadowMapSize=ct.mapSize,Z.shadowCameraNear=ct.camera.near,Z.shadowCameraFar=ct.camera.far,r.pointShadow[T]=Z,r.pointShadowMap[T]=lt,r.pointShadowMatrix[T]=G.shadow.matrix,z++}r.point[T]=Y,T++}else if(G.isHemisphereLight){const Y=t.get(G);Y.skyColor.copy(G.color).multiplyScalar(mt),Y.groundColor.copy(G.groundColor).multiplyScalar(mt),r.hemi[x]=Y,x++}}E>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Kt.LTC_FLOAT_1,r.rectAreaLTC2=Kt.LTC_FLOAT_2):(r.rectAreaLTC1=Kt.LTC_HALF_1,r.rectAreaLTC2=Kt.LTC_HALF_2)),r.ambient[0]=_,r.ambient[1]=g,r.ambient[2]=v;const I=r.hash;(I.directionalLength!==y||I.pointLength!==T||I.spotLength!==R||I.rectAreaLength!==E||I.hemiLength!==x||I.numDirectionalShadows!==O||I.numPointShadows!==z||I.numSpotShadows!==U||I.numSpotMaps!==H||I.numLightProbes!==N)&&(r.directional.length=y,r.spot.length=R,r.rectArea.length=E,r.point.length=T,r.hemi.length=x,r.directionalShadow.length=O,r.directionalShadowMap.length=O,r.pointShadow.length=z,r.pointShadowMap.length=z,r.spotShadow.length=U,r.spotShadowMap.length=U,r.directionalShadowMatrix.length=O,r.pointShadowMatrix.length=z,r.spotLightMatrix.length=U+H-B,r.spotLightMap.length=H,r.numSpotLightShadowsWithMaps=B,r.numLightProbes=N,I.directionalLength=y,I.pointLength=T,I.spotLength=R,I.rectAreaLength=E,I.hemiLength=x,I.numDirectionalShadows=O,I.numPointShadows=z,I.numSpotShadows=U,I.numSpotMaps=H,I.numLightProbes=N,r.version=UC++)}function p(m,_){let g=0,v=0,y=0,T=0,R=0;const E=_.matrixWorldInverse;for(let x=0,O=m.length;x<O;x++){const z=m[x];if(z.isDirectionalLight){const U=r.directional[g];U.direction.setFromMatrixPosition(z.matrixWorld),l.setFromMatrixPosition(z.target.matrixWorld),U.direction.sub(l),U.direction.transformDirection(E),g++}else if(z.isSpotLight){const U=r.spot[y];U.position.setFromMatrixPosition(z.matrixWorld),U.position.applyMatrix4(E),U.direction.setFromMatrixPosition(z.matrixWorld),l.setFromMatrixPosition(z.target.matrixWorld),U.direction.sub(l),U.direction.transformDirection(E),y++}else if(z.isRectAreaLight){const U=r.rectArea[T];U.position.setFromMatrixPosition(z.matrixWorld),U.position.applyMatrix4(E),f.identity(),c.copy(z.matrixWorld),c.premultiply(E),f.extractRotation(c),U.halfWidth.set(z.width*.5,0,0),U.halfHeight.set(0,z.height*.5,0),U.halfWidth.applyMatrix4(f),U.halfHeight.applyMatrix4(f),T++}else if(z.isPointLight){const U=r.point[v];U.position.setFromMatrixPosition(z.matrixWorld),U.position.applyMatrix4(E),v++}else if(z.isHemisphereLight){const U=r.hemi[R];U.direction.setFromMatrixPosition(z.matrixWorld),U.direction.transformDirection(E),R++}}}return{setup:d,setupView:p,state:r}}function m1(s){const t=new OC(s),i=[],r=[];function l(_){m.camera=_,i.length=0,r.length=0}function c(_){i.push(_)}function f(_){r.push(_)}function d(){t.setup(i)}function p(_){t.setupView(i,_)}const m={lightsArray:i,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:l,state:m,setupLights:d,setupLightsView:p,pushLight:c,pushShadow:f}}function zC(s){let t=new WeakMap;function i(l,c=0){const f=t.get(l);let d;return f===void 0?(d=new m1(s),t.set(l,[d])):c>=f.length?(d=new m1(s),f.push(d)):d=f[c],d}function r(){t=new WeakMap}return{get:i,dispose:r}}const PC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,IC=`uniform sampler2D shadow_pass;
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
}`;function BC(s,t,i){let r=new Gm;const l=new fe,c=new fe,f=new on,d=new o2({depthPacking:kb}),p=new l2,m={},_=i.maxTextureSize,g={[Tr]:ri,[ri]:Tr,[sa]:sa},v=new Ba({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:PC,fragmentShader:IC}),y=v.clone();y.defines.HORIZONTAL_PASS=1;const T=new xi;T.setAttribute("position",new qi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new An(T,v),E=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ax;let x=this.type;this.render=function(B,N,I){if(E.enabled===!1||E.autoUpdate===!1&&E.needsUpdate===!1||B.length===0)return;const D=s.getRenderTarget(),C=s.getActiveCubeFace(),G=s.getActiveMipmapLevel(),nt=s.state;nt.setBlending(Mr),nt.buffers.depth.getReversed()===!0?nt.buffers.color.setClear(0,0,0,0):nt.buffers.color.setClear(1,1,1,1),nt.buffers.depth.setTest(!0),nt.setScissorTest(!1);const mt=x!==za&&this.type===za,_t=x===za&&this.type!==za;for(let lt=0,Y=B.length;lt<Y;lt++){const ct=B[lt],Z=ct.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",ct,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;l.copy(Z.mapSize);const Tt=Z.getFrameExtents();if(l.multiply(Tt),c.copy(Z.mapSize),(l.x>_||l.y>_)&&(l.x>_&&(c.x=Math.floor(_/Tt.x),l.x=c.x*Tt.x,Z.mapSize.x=c.x),l.y>_&&(c.y=Math.floor(_/Tt.y),l.y=c.y*Tt.y,Z.mapSize.y=c.y)),Z.map===null||mt===!0||_t===!0){const Wt=this.type!==za?{minFilter:yi,magFilter:yi}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Ar(l.x,l.y,Wt),Z.map.texture.name=ct.name+".shadowMap",Z.camera.updateProjectionMatrix()}s.setRenderTarget(Z.map),s.clear();const Rt=Z.getViewportCount();for(let Wt=0;Wt<Rt;Wt++){const se=Z.getViewport(Wt);f.set(c.x*se.x,c.y*se.y,c.x*se.z,c.y*se.w),nt.viewport(f),Z.updateMatrices(ct,Wt),r=Z.getFrustum(),U(N,I,Z.camera,ct,this.type)}Z.isPointLightShadow!==!0&&this.type===za&&O(Z,I),Z.needsUpdate=!1}x=this.type,E.needsUpdate=!1,s.setRenderTarget(D,C,G)};function O(B,N){const I=t.update(R);v.defines.VSM_SAMPLES!==B.blurSamples&&(v.defines.VSM_SAMPLES=B.blurSamples,y.defines.VSM_SAMPLES=B.blurSamples,v.needsUpdate=!0,y.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new Ar(l.x,l.y)),v.uniforms.shadow_pass.value=B.map.texture,v.uniforms.resolution.value=B.mapSize,v.uniforms.radius.value=B.radius,s.setRenderTarget(B.mapPass),s.clear(),s.renderBufferDirect(N,null,I,v,R,null),y.uniforms.shadow_pass.value=B.mapPass.texture,y.uniforms.resolution.value=B.mapSize,y.uniforms.radius.value=B.radius,s.setRenderTarget(B.map),s.clear(),s.renderBufferDirect(N,null,I,y,R,null)}function z(B,N,I,D){let C=null;const G=I.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(G!==void 0)C=G;else if(C=I.isPointLight===!0?p:d,s.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0||N.alphaToCoverage===!0){const nt=C.uuid,mt=N.uuid;let _t=m[nt];_t===void 0&&(_t={},m[nt]=_t);let lt=_t[mt];lt===void 0&&(lt=C.clone(),_t[mt]=lt,N.addEventListener("dispose",H)),C=lt}if(C.visible=N.visible,C.wireframe=N.wireframe,D===za?C.side=N.shadowSide!==null?N.shadowSide:N.side:C.side=N.shadowSide!==null?N.shadowSide:g[N.side],C.alphaMap=N.alphaMap,C.alphaTest=N.alphaToCoverage===!0?.5:N.alphaTest,C.map=N.map,C.clipShadows=N.clipShadows,C.clippingPlanes=N.clippingPlanes,C.clipIntersection=N.clipIntersection,C.displacementMap=N.displacementMap,C.displacementScale=N.displacementScale,C.displacementBias=N.displacementBias,C.wireframeLinewidth=N.wireframeLinewidth,C.linewidth=N.linewidth,I.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const nt=s.properties.get(C);nt.light=I}return C}function U(B,N,I,D,C){if(B.visible===!1)return;if(B.layers.test(N.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&C===za)&&(!B.frustumCulled||r.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,B.matrixWorld);const mt=t.update(B),_t=B.material;if(Array.isArray(_t)){const lt=mt.groups;for(let Y=0,ct=lt.length;Y<ct;Y++){const Z=lt[Y],Tt=_t[Z.materialIndex];if(Tt&&Tt.visible){const Rt=z(B,Tt,D,C);B.onBeforeShadow(s,B,N,I,mt,Rt,Z),s.renderBufferDirect(I,null,mt,Rt,B,Z),B.onAfterShadow(s,B,N,I,mt,Rt,Z)}}}else if(_t.visible){const lt=z(B,_t,D,C);B.onBeforeShadow(s,B,N,I,mt,lt,null),s.renderBufferDirect(I,null,mt,lt,B,null),B.onAfterShadow(s,B,N,I,mt,lt,null)}}const nt=B.children;for(let mt=0,_t=nt.length;mt<_t;mt++)U(nt[mt],N,I,D,C)}function H(B){B.target.removeEventListener("dispose",H);for(const I in m){const D=m[I],C=B.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}const FC={[zp]:Pp,[Ip]:Hp,[Bp]:kp,[bo]:Fp,[Pp]:zp,[Hp]:Ip,[kp]:Bp,[Fp]:bo};function HC(s,t){function i(){let X=!1;const Dt=new on;let kt=null;const jt=new on(0,0,0,0);return{setMask:function(Ut){kt!==Ut&&!X&&(s.colorMask(Ut,Ut,Ut,Ut),kt=Ut)},setLocked:function(Ut){X=Ut},setClear:function(Ut,bt,$t,de,Ue){Ue===!0&&(Ut*=de,bt*=de,$t*=de),Dt.set(Ut,bt,$t,de),jt.equals(Dt)===!1&&(s.clearColor(Ut,bt,$t,de),jt.copy(Dt))},reset:function(){X=!1,kt=null,jt.set(-1,0,0,0)}}}function r(){let X=!1,Dt=!1,kt=null,jt=null,Ut=null;return{setReversed:function(bt){if(Dt!==bt){const $t=t.get("EXT_clip_control");bt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),Dt=bt;const de=Ut;Ut=null,this.setClear(de)}},getReversed:function(){return Dt},setTest:function(bt){bt?ut(s.DEPTH_TEST):rt(s.DEPTH_TEST)},setMask:function(bt){kt!==bt&&!X&&(s.depthMask(bt),kt=bt)},setFunc:function(bt){if(Dt&&(bt=FC[bt]),jt!==bt){switch(bt){case zp:s.depthFunc(s.NEVER);break;case Pp:s.depthFunc(s.ALWAYS);break;case Ip:s.depthFunc(s.LESS);break;case bo:s.depthFunc(s.LEQUAL);break;case Bp:s.depthFunc(s.EQUAL);break;case Fp:s.depthFunc(s.GEQUAL);break;case Hp:s.depthFunc(s.GREATER);break;case kp:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}jt=bt}},setLocked:function(bt){X=bt},setClear:function(bt){Ut!==bt&&(Dt&&(bt=1-bt),s.clearDepth(bt),Ut=bt)},reset:function(){X=!1,kt=null,jt=null,Ut=null,Dt=!1}}}function l(){let X=!1,Dt=null,kt=null,jt=null,Ut=null,bt=null,$t=null,de=null,Ue=null;return{setTest:function(Re){X||(Re?ut(s.STENCIL_TEST):rt(s.STENCIL_TEST))},setMask:function(Re){Dt!==Re&&!X&&(s.stencilMask(Re),Dt=Re)},setFunc:function(Re,en,gn){(kt!==Re||jt!==en||Ut!==gn)&&(s.stencilFunc(Re,en,gn),kt=Re,jt=en,Ut=gn)},setOp:function(Re,en,gn){(bt!==Re||$t!==en||de!==gn)&&(s.stencilOp(Re,en,gn),bt=Re,$t=en,de=gn)},setLocked:function(Re){X=Re},setClear:function(Re){Ue!==Re&&(s.clearStencil(Re),Ue=Re)},reset:function(){X=!1,Dt=null,kt=null,jt=null,Ut=null,bt=null,$t=null,de=null,Ue=null}}}const c=new i,f=new r,d=new l,p=new WeakMap,m=new WeakMap;let _={},g={},v=new WeakMap,y=[],T=null,R=!1,E=null,x=null,O=null,z=null,U=null,H=null,B=null,N=new ye(0,0,0),I=0,D=!1,C=null,G=null,nt=null,mt=null,_t=null;const lt=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,ct=0;const Z=s.getParameter(s.VERSION);Z.indexOf("WebGL")!==-1?(ct=parseFloat(/^WebGL (\d)/.exec(Z)[1]),Y=ct>=1):Z.indexOf("OpenGL ES")!==-1&&(ct=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),Y=ct>=2);let Tt=null,Rt={};const Wt=s.getParameter(s.SCISSOR_BOX),se=s.getParameter(s.VIEWPORT),ue=new on().fromArray(Wt),V=new on().fromArray(se);function gt(X,Dt,kt,jt){const Ut=new Uint8Array(4),bt=s.createTexture();s.bindTexture(X,bt),s.texParameteri(X,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(X,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let $t=0;$t<kt;$t++)X===s.TEXTURE_3D||X===s.TEXTURE_2D_ARRAY?s.texImage3D(Dt,0,s.RGBA,1,1,jt,0,s.RGBA,s.UNSIGNED_BYTE,Ut):s.texImage2D(Dt+$t,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ut);return bt}const it={};it[s.TEXTURE_2D]=gt(s.TEXTURE_2D,s.TEXTURE_2D,1),it[s.TEXTURE_CUBE_MAP]=gt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[s.TEXTURE_2D_ARRAY]=gt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),it[s.TEXTURE_3D]=gt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),c.setClear(0,0,0,1),f.setClear(1),d.setClear(0),ut(s.DEPTH_TEST),f.setFunc(bo),Ct(!1),Lt(hy),ut(s.CULL_FACE),At(Mr);function ut(X){_[X]!==!0&&(s.enable(X),_[X]=!0)}function rt(X){_[X]!==!1&&(s.disable(X),_[X]=!1)}function Mt(X,Dt){return g[X]!==Dt?(s.bindFramebuffer(X,Dt),g[X]=Dt,X===s.DRAW_FRAMEBUFFER&&(g[s.FRAMEBUFFER]=Dt),X===s.FRAMEBUFFER&&(g[s.DRAW_FRAMEBUFFER]=Dt),!0):!1}function wt(X,Dt){let kt=y,jt=!1;if(X){kt=v.get(Dt),kt===void 0&&(kt=[],v.set(Dt,kt));const Ut=X.textures;if(kt.length!==Ut.length||kt[0]!==s.COLOR_ATTACHMENT0){for(let bt=0,$t=Ut.length;bt<$t;bt++)kt[bt]=s.COLOR_ATTACHMENT0+bt;kt.length=Ut.length,jt=!0}}else kt[0]!==s.BACK&&(kt[0]=s.BACK,jt=!0);jt&&s.drawBuffers(kt)}function St(X){return T!==X?(s.useProgram(X),T=X,!0):!1}const Qt={[ss]:s.FUNC_ADD,[db]:s.FUNC_SUBTRACT,[pb]:s.FUNC_REVERSE_SUBTRACT};Qt[mb]=s.MIN,Qt[gb]=s.MAX;const k={[vb]:s.ZERO,[_b]:s.ONE,[yb]:s.SRC_COLOR,[Lp]:s.SRC_ALPHA,[Tb]:s.SRC_ALPHA_SATURATE,[Mb]:s.DST_COLOR,[Sb]:s.DST_ALPHA,[xb]:s.ONE_MINUS_SRC_COLOR,[Op]:s.ONE_MINUS_SRC_ALPHA,[bb]:s.ONE_MINUS_DST_COLOR,[Eb]:s.ONE_MINUS_DST_ALPHA,[Ab]:s.CONSTANT_COLOR,[wb]:s.ONE_MINUS_CONSTANT_COLOR,[Rb]:s.CONSTANT_ALPHA,[Cb]:s.ONE_MINUS_CONSTANT_ALPHA};function At(X,Dt,kt,jt,Ut,bt,$t,de,Ue,Re){if(X===Mr){R===!0&&(rt(s.BLEND),R=!1);return}if(R===!1&&(ut(s.BLEND),R=!0),X!==hb){if(X!==E||Re!==D){if((x!==ss||U!==ss)&&(s.blendEquation(s.FUNC_ADD),x=ss,U=ss),Re)switch(X){case So:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Up:s.blendFunc(s.ONE,s.ONE);break;case dy:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case py:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case So:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Up:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case dy:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case py:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}O=null,z=null,H=null,B=null,N.set(0,0,0),I=0,E=X,D=Re}return}Ut=Ut||Dt,bt=bt||kt,$t=$t||jt,(Dt!==x||Ut!==U)&&(s.blendEquationSeparate(Qt[Dt],Qt[Ut]),x=Dt,U=Ut),(kt!==O||jt!==z||bt!==H||$t!==B)&&(s.blendFuncSeparate(k[kt],k[jt],k[bt],k[$t]),O=kt,z=jt,H=bt,B=$t),(de.equals(N)===!1||Ue!==I)&&(s.blendColor(de.r,de.g,de.b,Ue),N.copy(de),I=Ue),E=X,D=!1}function Vt(X,Dt){X.side===sa?rt(s.CULL_FACE):ut(s.CULL_FACE);let kt=X.side===ri;Dt&&(kt=!kt),Ct(kt),X.blending===So&&X.transparent===!1?At(Mr):At(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),f.setFunc(X.depthFunc),f.setTest(X.depthTest),f.setMask(X.depthWrite),c.setMask(X.colorWrite);const jt=X.stencilWrite;d.setTest(jt),jt&&(d.setMask(X.stencilWriteMask),d.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),d.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),zt(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?ut(s.SAMPLE_ALPHA_TO_COVERAGE):rt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ct(X){C!==X&&(X?s.frontFace(s.CW):s.frontFace(s.CCW),C=X)}function Lt(X){X!==ub?(ut(s.CULL_FACE),X!==G&&(X===hy?s.cullFace(s.BACK):X===fb?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):rt(s.CULL_FACE),G=X}function Yt(X){X!==nt&&(Y&&s.lineWidth(X),nt=X)}function zt(X,Dt,kt){X?(ut(s.POLYGON_OFFSET_FILL),(mt!==Dt||_t!==kt)&&(s.polygonOffset(Dt,kt),mt=Dt,_t=kt)):rt(s.POLYGON_OFFSET_FILL)}function ee(X){X?ut(s.SCISSOR_TEST):rt(s.SCISSOR_TEST)}function Me(X){X===void 0&&(X=s.TEXTURE0+lt-1),Tt!==X&&(s.activeTexture(X),Tt=X)}function q(X,Dt,kt){kt===void 0&&(Tt===null?kt=s.TEXTURE0+lt-1:kt=Tt);let jt=Rt[kt];jt===void 0&&(jt={type:void 0,texture:void 0},Rt[kt]=jt),(jt.type!==X||jt.texture!==Dt)&&(Tt!==kt&&(s.activeTexture(kt),Tt=kt),s.bindTexture(X,Dt||it[X]),jt.type=X,jt.texture=Dt)}function A(){const X=Rt[Tt];X!==void 0&&X.type!==void 0&&(s.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function b(){try{s.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function P(){try{s.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function j(){try{s.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Q(){try{s.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ot(){try{s.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Nt(){try{s.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function vt(){try{s.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function It(){try{s.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function qt(){try{s.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Et(){try{s.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ot(X){ue.equals(X)===!1&&(s.scissor(X.x,X.y,X.z,X.w),ue.copy(X))}function Bt(X){V.equals(X)===!1&&(s.viewport(X.x,X.y,X.z,X.w),V.copy(X))}function Ft(X,Dt){let kt=m.get(Dt);kt===void 0&&(kt=new WeakMap,m.set(Dt,kt));let jt=kt.get(X);jt===void 0&&(jt=s.getUniformBlockIndex(Dt,X.name),kt.set(X,jt))}function Pt(X,Dt){const jt=m.get(Dt).get(X);p.get(Dt)!==jt&&(s.uniformBlockBinding(Dt,jt,X.__bindingPointIndex),p.set(Dt,jt))}function ae(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),f.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),_={},Tt=null,Rt={},g={},v=new WeakMap,y=[],T=null,R=!1,E=null,x=null,O=null,z=null,U=null,H=null,B=null,N=new ye(0,0,0),I=0,D=!1,C=null,G=null,nt=null,mt=null,_t=null,ue.set(0,0,s.canvas.width,s.canvas.height),V.set(0,0,s.canvas.width,s.canvas.height),c.reset(),f.reset(),d.reset()}return{buffers:{color:c,depth:f,stencil:d},enable:ut,disable:rt,bindFramebuffer:Mt,drawBuffers:wt,useProgram:St,setBlending:At,setMaterial:Vt,setFlipSided:Ct,setCullFace:Lt,setLineWidth:Yt,setPolygonOffset:zt,setScissorTest:ee,activeTexture:Me,bindTexture:q,unbindTexture:A,compressedTexImage2D:b,compressedTexImage3D:P,texImage2D:qt,texImage3D:Et,updateUBOMapping:Ft,uniformBlockBinding:Pt,texStorage2D:vt,texStorage3D:It,texSubImage2D:j,texSubImage3D:Q,compressedTexSubImage2D:ot,compressedTexSubImage3D:Nt,scissor:Ot,viewport:Bt,reset:ae}}function kC(s,t,i,r,l,c,f){const d=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new fe,_=new WeakMap;let g;const v=new WeakMap;let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(A,b){return y?new OffscreenCanvas(A,b):lf("canvas")}function R(A,b,P){let j=1;const Q=q(A);if((Q.width>P||Q.height>P)&&(j=P/Math.max(Q.width,Q.height)),j<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const ot=Math.floor(j*Q.width),Nt=Math.floor(j*Q.height);g===void 0&&(g=T(ot,Nt));const vt=b?T(ot,Nt):g;return vt.width=ot,vt.height=Nt,vt.getContext("2d").drawImage(A,0,0,ot,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ot+"x"+Nt+")."),vt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function E(A){return A.generateMipmaps}function x(A){s.generateMipmap(A)}function O(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function z(A,b,P,j,Q=!1){if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ot=b;if(b===s.RED&&(P===s.FLOAT&&(ot=s.R32F),P===s.HALF_FLOAT&&(ot=s.R16F),P===s.UNSIGNED_BYTE&&(ot=s.R8)),b===s.RED_INTEGER&&(P===s.UNSIGNED_BYTE&&(ot=s.R8UI),P===s.UNSIGNED_SHORT&&(ot=s.R16UI),P===s.UNSIGNED_INT&&(ot=s.R32UI),P===s.BYTE&&(ot=s.R8I),P===s.SHORT&&(ot=s.R16I),P===s.INT&&(ot=s.R32I)),b===s.RG&&(P===s.FLOAT&&(ot=s.RG32F),P===s.HALF_FLOAT&&(ot=s.RG16F),P===s.UNSIGNED_BYTE&&(ot=s.RG8)),b===s.RG_INTEGER&&(P===s.UNSIGNED_BYTE&&(ot=s.RG8UI),P===s.UNSIGNED_SHORT&&(ot=s.RG16UI),P===s.UNSIGNED_INT&&(ot=s.RG32UI),P===s.BYTE&&(ot=s.RG8I),P===s.SHORT&&(ot=s.RG16I),P===s.INT&&(ot=s.RG32I)),b===s.RGB_INTEGER&&(P===s.UNSIGNED_BYTE&&(ot=s.RGB8UI),P===s.UNSIGNED_SHORT&&(ot=s.RGB16UI),P===s.UNSIGNED_INT&&(ot=s.RGB32UI),P===s.BYTE&&(ot=s.RGB8I),P===s.SHORT&&(ot=s.RGB16I),P===s.INT&&(ot=s.RGB32I)),b===s.RGBA_INTEGER&&(P===s.UNSIGNED_BYTE&&(ot=s.RGBA8UI),P===s.UNSIGNED_SHORT&&(ot=s.RGBA16UI),P===s.UNSIGNED_INT&&(ot=s.RGBA32UI),P===s.BYTE&&(ot=s.RGBA8I),P===s.SHORT&&(ot=s.RGBA16I),P===s.INT&&(ot=s.RGBA32I)),b===s.RGB&&(P===s.UNSIGNED_INT_5_9_9_9_REV&&(ot=s.RGB9_E5),P===s.UNSIGNED_INT_10F_11F_11F_REV&&(ot=s.R11F_G11F_B10F)),b===s.RGBA){const Nt=Q?sf:Pe.getTransfer(j);P===s.FLOAT&&(ot=s.RGBA32F),P===s.HALF_FLOAT&&(ot=s.RGBA16F),P===s.UNSIGNED_BYTE&&(ot=Nt===We?s.SRGB8_ALPHA8:s.RGBA8),P===s.UNSIGNED_SHORT_4_4_4_4&&(ot=s.RGBA4),P===s.UNSIGNED_SHORT_5_5_5_1&&(ot=s.RGB5_A1)}return(ot===s.R16F||ot===s.R32F||ot===s.RG16F||ot===s.RG32F||ot===s.RGBA16F||ot===s.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function U(A,b){let P;return A?b===null||b===fs||b===ql?P=s.DEPTH24_STENCIL8:b===la?P=s.DEPTH32F_STENCIL8:b===Xl&&(P=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===fs||b===ql?P=s.DEPTH_COMPONENT24:b===la?P=s.DEPTH_COMPONENT32F:b===Xl&&(P=s.DEPTH_COMPONENT16),P}function H(A,b){return E(A)===!0||A.isFramebufferTexture&&A.minFilter!==yi&&A.minFilter!==oa?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function B(A){const b=A.target;b.removeEventListener("dispose",B),I(b),b.isVideoTexture&&_.delete(b)}function N(A){const b=A.target;b.removeEventListener("dispose",N),C(b)}function I(A){const b=r.get(A);if(b.__webglInit===void 0)return;const P=A.source,j=v.get(P);if(j){const Q=j[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&D(A),Object.keys(j).length===0&&v.delete(P)}r.remove(A)}function D(A){const b=r.get(A);s.deleteTexture(b.__webglTexture);const P=A.source,j=v.get(P);delete j[b.__cacheKey],f.memory.textures--}function C(A){const b=r.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),r.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let Q=0;Q<b.__webglFramebuffer[j].length;Q++)s.deleteFramebuffer(b.__webglFramebuffer[j][Q]);else s.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)s.deleteFramebuffer(b.__webglFramebuffer[j]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const P=A.textures;for(let j=0,Q=P.length;j<Q;j++){const ot=r.get(P[j]);ot.__webglTexture&&(s.deleteTexture(ot.__webglTexture),f.memory.textures--),r.remove(P[j])}r.remove(A)}let G=0;function nt(){G=0}function mt(){const A=G;return A>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+l.maxTextures),G+=1,A}function _t(A){const b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function lt(A,b){const P=r.get(A);if(A.isVideoTexture&&ee(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&P.__version!==A.version){const j=A.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{it(P,A,b);return}}else A.isExternalTexture&&(P.__webglTexture=A.sourceTexture?A.sourceTexture:null);i.bindTexture(s.TEXTURE_2D,P.__webglTexture,s.TEXTURE0+b)}function Y(A,b){const P=r.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&P.__version!==A.version){it(P,A,b);return}i.bindTexture(s.TEXTURE_2D_ARRAY,P.__webglTexture,s.TEXTURE0+b)}function ct(A,b){const P=r.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&P.__version!==A.version){it(P,A,b);return}i.bindTexture(s.TEXTURE_3D,P.__webglTexture,s.TEXTURE0+b)}function Z(A,b){const P=r.get(A);if(A.version>0&&P.__version!==A.version){ut(P,A,b);return}i.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+b)}const Tt={[Gl]:s.REPEAT,[ls]:s.CLAMP_TO_EDGE,[Xp]:s.MIRRORED_REPEAT},Rt={[yi]:s.NEAREST,[Fb]:s.NEAREST_MIPMAP_NEAREST,[bu]:s.NEAREST_MIPMAP_LINEAR,[oa]:s.LINEAR,[qd]:s.LINEAR_MIPMAP_NEAREST,[cs]:s.LINEAR_MIPMAP_LINEAR},Wt={[Gb]:s.NEVER,[Zb]:s.ALWAYS,[Xb]:s.LESS,[mx]:s.LEQUAL,[qb]:s.EQUAL,[jb]:s.GEQUAL,[Wb]:s.GREATER,[Yb]:s.NOTEQUAL};function se(A,b){if(b.type===la&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===oa||b.magFilter===qd||b.magFilter===bu||b.magFilter===cs||b.minFilter===oa||b.minFilter===qd||b.minFilter===bu||b.minFilter===cs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,Tt[b.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,Tt[b.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,Tt[b.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,Rt[b.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,Rt[b.minFilter]),b.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Wt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===yi||b.minFilter!==bu&&b.minFilter!==cs||b.type===la&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||r.get(b).__currentAnisotropy){const P=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,l.getMaxAnisotropy())),r.get(b).__currentAnisotropy=b.anisotropy}}}function ue(A,b){let P=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",B));const j=b.source;let Q=v.get(j);Q===void 0&&(Q={},v.set(j,Q));const ot=_t(b);if(ot!==A.__cacheKey){Q[ot]===void 0&&(Q[ot]={texture:s.createTexture(),usedTimes:0},f.memory.textures++,P=!0),Q[ot].usedTimes++;const Nt=Q[A.__cacheKey];Nt!==void 0&&(Q[A.__cacheKey].usedTimes--,Nt.usedTimes===0&&D(b)),A.__cacheKey=ot,A.__webglTexture=Q[ot].texture}return P}function V(A,b,P){return Math.floor(Math.floor(A/P)/b)}function gt(A,b,P,j){const ot=A.updateRanges;if(ot.length===0)i.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,P,j,b.data);else{ot.sort((Et,Ot)=>Et.start-Ot.start);let Nt=0;for(let Et=1;Et<ot.length;Et++){const Ot=ot[Nt],Bt=ot[Et],Ft=Ot.start+Ot.count,Pt=V(Bt.start,b.width,4),ae=V(Ot.start,b.width,4);Bt.start<=Ft+1&&Pt===ae&&V(Bt.start+Bt.count-1,b.width,4)===Pt?Ot.count=Math.max(Ot.count,Bt.start+Bt.count-Ot.start):(++Nt,ot[Nt]=Bt)}ot.length=Nt+1;const vt=s.getParameter(s.UNPACK_ROW_LENGTH),It=s.getParameter(s.UNPACK_SKIP_PIXELS),qt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let Et=0,Ot=ot.length;Et<Ot;Et++){const Bt=ot[Et],Ft=Math.floor(Bt.start/4),Pt=Math.ceil(Bt.count/4),ae=Ft%b.width,X=Math.floor(Ft/b.width),Dt=Pt,kt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,ae),s.pixelStorei(s.UNPACK_SKIP_ROWS,X),i.texSubImage2D(s.TEXTURE_2D,0,ae,X,Dt,kt,P,j,b.data)}A.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,vt),s.pixelStorei(s.UNPACK_SKIP_PIXELS,It),s.pixelStorei(s.UNPACK_SKIP_ROWS,qt)}}function it(A,b,P){let j=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(j=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(j=s.TEXTURE_3D);const Q=ue(A,b),ot=b.source;i.bindTexture(j,A.__webglTexture,s.TEXTURE0+P);const Nt=r.get(ot);if(ot.version!==Nt.__version||Q===!0){i.activeTexture(s.TEXTURE0+P);const vt=Pe.getPrimaries(Pe.workingColorSpace),It=b.colorSpace===Sr?null:Pe.getPrimaries(b.colorSpace),qt=b.colorSpace===Sr||vt===It?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let Et=R(b.image,!1,l.maxTextureSize);Et=Me(b,Et);const Ot=c.convert(b.format,b.colorSpace),Bt=c.convert(b.type);let Ft=z(b.internalFormat,Ot,Bt,b.colorSpace,b.isVideoTexture);se(j,b);let Pt;const ae=b.mipmaps,X=b.isVideoTexture!==!0,Dt=Nt.__version===void 0||Q===!0,kt=ot.dataReady,jt=H(b,Et);if(b.isDepthTexture)Ft=U(b.format===Yl,b.type),Dt&&(X?i.texStorage2D(s.TEXTURE_2D,1,Ft,Et.width,Et.height):i.texImage2D(s.TEXTURE_2D,0,Ft,Et.width,Et.height,0,Ot,Bt,null));else if(b.isDataTexture)if(ae.length>0){X&&Dt&&i.texStorage2D(s.TEXTURE_2D,jt,Ft,ae[0].width,ae[0].height);for(let Ut=0,bt=ae.length;Ut<bt;Ut++)Pt=ae[Ut],X?kt&&i.texSubImage2D(s.TEXTURE_2D,Ut,0,0,Pt.width,Pt.height,Ot,Bt,Pt.data):i.texImage2D(s.TEXTURE_2D,Ut,Ft,Pt.width,Pt.height,0,Ot,Bt,Pt.data);b.generateMipmaps=!1}else X?(Dt&&i.texStorage2D(s.TEXTURE_2D,jt,Ft,Et.width,Et.height),kt&&gt(b,Et,Ot,Bt)):i.texImage2D(s.TEXTURE_2D,0,Ft,Et.width,Et.height,0,Ot,Bt,Et.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){X&&Dt&&i.texStorage3D(s.TEXTURE_2D_ARRAY,jt,Ft,ae[0].width,ae[0].height,Et.depth);for(let Ut=0,bt=ae.length;Ut<bt;Ut++)if(Pt=ae[Ut],b.format!==Xi)if(Ot!==null)if(X){if(kt)if(b.layerUpdates.size>0){const $t=qy(Pt.width,Pt.height,b.format,b.type);for(const de of b.layerUpdates){const Ue=Pt.data.subarray(de*$t/Pt.data.BYTES_PER_ELEMENT,(de+1)*$t/Pt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ut,0,0,de,Pt.width,Pt.height,1,Ot,Ue)}b.clearLayerUpdates()}else i.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ut,0,0,0,Pt.width,Pt.height,Et.depth,Ot,Pt.data)}else i.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Ut,Ft,Pt.width,Pt.height,Et.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?kt&&i.texSubImage3D(s.TEXTURE_2D_ARRAY,Ut,0,0,0,Pt.width,Pt.height,Et.depth,Ot,Bt,Pt.data):i.texImage3D(s.TEXTURE_2D_ARRAY,Ut,Ft,Pt.width,Pt.height,Et.depth,0,Ot,Bt,Pt.data)}else{X&&Dt&&i.texStorage2D(s.TEXTURE_2D,jt,Ft,ae[0].width,ae[0].height);for(let Ut=0,bt=ae.length;Ut<bt;Ut++)Pt=ae[Ut],b.format!==Xi?Ot!==null?X?kt&&i.compressedTexSubImage2D(s.TEXTURE_2D,Ut,0,0,Pt.width,Pt.height,Ot,Pt.data):i.compressedTexImage2D(s.TEXTURE_2D,Ut,Ft,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?kt&&i.texSubImage2D(s.TEXTURE_2D,Ut,0,0,Pt.width,Pt.height,Ot,Bt,Pt.data):i.texImage2D(s.TEXTURE_2D,Ut,Ft,Pt.width,Pt.height,0,Ot,Bt,Pt.data)}else if(b.isDataArrayTexture)if(X){if(Dt&&i.texStorage3D(s.TEXTURE_2D_ARRAY,jt,Ft,Et.width,Et.height,Et.depth),kt)if(b.layerUpdates.size>0){const Ut=qy(Et.width,Et.height,b.format,b.type);for(const bt of b.layerUpdates){const $t=Et.data.subarray(bt*Ut/Et.data.BYTES_PER_ELEMENT,(bt+1)*Ut/Et.data.BYTES_PER_ELEMENT);i.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,bt,Et.width,Et.height,1,Ot,Bt,$t)}b.clearLayerUpdates()}else i.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Et.width,Et.height,Et.depth,Ot,Bt,Et.data)}else i.texImage3D(s.TEXTURE_2D_ARRAY,0,Ft,Et.width,Et.height,Et.depth,0,Ot,Bt,Et.data);else if(b.isData3DTexture)X?(Dt&&i.texStorage3D(s.TEXTURE_3D,jt,Ft,Et.width,Et.height,Et.depth),kt&&i.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Et.width,Et.height,Et.depth,Ot,Bt,Et.data)):i.texImage3D(s.TEXTURE_3D,0,Ft,Et.width,Et.height,Et.depth,0,Ot,Bt,Et.data);else if(b.isFramebufferTexture){if(Dt)if(X)i.texStorage2D(s.TEXTURE_2D,jt,Ft,Et.width,Et.height);else{let Ut=Et.width,bt=Et.height;for(let $t=0;$t<jt;$t++)i.texImage2D(s.TEXTURE_2D,$t,Ft,Ut,bt,0,Ot,Bt,null),Ut>>=1,bt>>=1}}else if(ae.length>0){if(X&&Dt){const Ut=q(ae[0]);i.texStorage2D(s.TEXTURE_2D,jt,Ft,Ut.width,Ut.height)}for(let Ut=0,bt=ae.length;Ut<bt;Ut++)Pt=ae[Ut],X?kt&&i.texSubImage2D(s.TEXTURE_2D,Ut,0,0,Ot,Bt,Pt):i.texImage2D(s.TEXTURE_2D,Ut,Ft,Ot,Bt,Pt);b.generateMipmaps=!1}else if(X){if(Dt){const Ut=q(Et);i.texStorage2D(s.TEXTURE_2D,jt,Ft,Ut.width,Ut.height)}kt&&i.texSubImage2D(s.TEXTURE_2D,0,0,0,Ot,Bt,Et)}else i.texImage2D(s.TEXTURE_2D,0,Ft,Ot,Bt,Et);E(b)&&x(j),Nt.__version=ot.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function ut(A,b,P){if(b.image.length!==6)return;const j=ue(A,b),Q=b.source;i.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+P);const ot=r.get(Q);if(Q.version!==ot.__version||j===!0){i.activeTexture(s.TEXTURE0+P);const Nt=Pe.getPrimaries(Pe.workingColorSpace),vt=b.colorSpace===Sr?null:Pe.getPrimaries(b.colorSpace),It=b.colorSpace===Sr||Nt===vt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);const qt=b.isCompressedTexture||b.image[0].isCompressedTexture,Et=b.image[0]&&b.image[0].isDataTexture,Ot=[];for(let bt=0;bt<6;bt++)!qt&&!Et?Ot[bt]=R(b.image[bt],!0,l.maxCubemapSize):Ot[bt]=Et?b.image[bt].image:b.image[bt],Ot[bt]=Me(b,Ot[bt]);const Bt=Ot[0],Ft=c.convert(b.format,b.colorSpace),Pt=c.convert(b.type),ae=z(b.internalFormat,Ft,Pt,b.colorSpace),X=b.isVideoTexture!==!0,Dt=ot.__version===void 0||j===!0,kt=Q.dataReady;let jt=H(b,Bt);se(s.TEXTURE_CUBE_MAP,b);let Ut;if(qt){X&&Dt&&i.texStorage2D(s.TEXTURE_CUBE_MAP,jt,ae,Bt.width,Bt.height);for(let bt=0;bt<6;bt++){Ut=Ot[bt].mipmaps;for(let $t=0;$t<Ut.length;$t++){const de=Ut[$t];b.format!==Xi?Ft!==null?X?kt&&i.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,$t,0,0,de.width,de.height,Ft,de.data):i.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,$t,ae,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?kt&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,$t,0,0,de.width,de.height,Ft,Pt,de.data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,$t,ae,de.width,de.height,0,Ft,Pt,de.data)}}}else{if(Ut=b.mipmaps,X&&Dt){Ut.length>0&&jt++;const bt=q(Ot[0]);i.texStorage2D(s.TEXTURE_CUBE_MAP,jt,ae,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(Et){X?kt&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,Ot[bt].width,Ot[bt].height,Ft,Pt,Ot[bt].data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ae,Ot[bt].width,Ot[bt].height,0,Ft,Pt,Ot[bt].data);for(let $t=0;$t<Ut.length;$t++){const Ue=Ut[$t].image[bt].image;X?kt&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,$t+1,0,0,Ue.width,Ue.height,Ft,Pt,Ue.data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,$t+1,ae,Ue.width,Ue.height,0,Ft,Pt,Ue.data)}}else{X?kt&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,Ft,Pt,Ot[bt]):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ae,Ft,Pt,Ot[bt]);for(let $t=0;$t<Ut.length;$t++){const de=Ut[$t];X?kt&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,$t+1,0,0,Ft,Pt,de.image[bt]):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,$t+1,ae,Ft,Pt,de.image[bt])}}}E(b)&&x(s.TEXTURE_CUBE_MAP),ot.__version=Q.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function rt(A,b,P,j,Q,ot){const Nt=c.convert(P.format,P.colorSpace),vt=c.convert(P.type),It=z(P.internalFormat,Nt,vt,P.colorSpace),qt=r.get(b),Et=r.get(P);if(Et.__renderTarget=b,!qt.__hasExternalTextures){const Ot=Math.max(1,b.width>>ot),Bt=Math.max(1,b.height>>ot);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?i.texImage3D(Q,ot,It,Ot,Bt,b.depth,0,Nt,vt,null):i.texImage2D(Q,ot,It,Ot,Bt,0,Nt,vt,null)}i.bindFramebuffer(s.FRAMEBUFFER,A),zt(b)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,Q,Et.__webglTexture,0,Yt(b)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,j,Q,Et.__webglTexture,ot),i.bindFramebuffer(s.FRAMEBUFFER,null)}function Mt(A,b,P){if(s.bindRenderbuffer(s.RENDERBUFFER,A),b.depthBuffer){const j=b.depthTexture,Q=j&&j.isDepthTexture?j.type:null,ot=U(b.stencilBuffer,Q),Nt=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,vt=Yt(b);zt(b)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,vt,ot,b.width,b.height):P?s.renderbufferStorageMultisample(s.RENDERBUFFER,vt,ot,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,ot,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Nt,s.RENDERBUFFER,A)}else{const j=b.textures;for(let Q=0;Q<j.length;Q++){const ot=j[Q],Nt=c.convert(ot.format,ot.colorSpace),vt=c.convert(ot.type),It=z(ot.internalFormat,Nt,vt,ot.colorSpace),qt=Yt(b);P&&zt(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,qt,It,b.width,b.height):zt(b)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,qt,It,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,It,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function wt(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(s.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=r.get(b.depthTexture);j.__renderTarget=b,(!j.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),lt(b.depthTexture,0);const Q=j.__webglTexture,ot=Yt(b);if(b.depthTexture.format===Wl)zt(b)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0,ot):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0);else if(b.depthTexture.format===Yl)zt(b)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0,ot):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function St(A){const b=r.get(A),P=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){const j=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),j){const Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,j.removeEventListener("dispose",Q)};j.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=j}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(P)throw new Error("target.depthTexture not supported in Cube render targets");const j=A.texture.mipmaps;j&&j.length>0?wt(b.__webglFramebuffer[0],A):wt(b.__webglFramebuffer,A)}else if(P){b.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(i.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[j]),b.__webglDepthbuffer[j]===void 0)b.__webglDepthbuffer[j]=s.createRenderbuffer(),Mt(b.__webglDepthbuffer[j],A,!1);else{const Q=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=b.__webglDepthbuffer[j];s.bindRenderbuffer(s.RENDERBUFFER,ot),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,ot)}}else{const j=A.texture.mipmaps;if(j&&j.length>0?i.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):i.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),Mt(b.__webglDepthbuffer,A,!1);else{const Q=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ot),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,ot)}}i.bindFramebuffer(s.FRAMEBUFFER,null)}function Qt(A,b,P){const j=r.get(A);b!==void 0&&rt(j.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),P!==void 0&&St(A)}function k(A){const b=A.texture,P=r.get(A),j=r.get(b);A.addEventListener("dispose",N);const Q=A.textures,ot=A.isWebGLCubeRenderTarget===!0,Nt=Q.length>1;if(Nt||(j.__webglTexture===void 0&&(j.__webglTexture=s.createTexture()),j.__version=b.version,f.memory.textures++),ot){P.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(b.mipmaps&&b.mipmaps.length>0){P.__webglFramebuffer[vt]=[];for(let It=0;It<b.mipmaps.length;It++)P.__webglFramebuffer[vt][It]=s.createFramebuffer()}else P.__webglFramebuffer[vt]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){P.__webglFramebuffer=[];for(let vt=0;vt<b.mipmaps.length;vt++)P.__webglFramebuffer[vt]=s.createFramebuffer()}else P.__webglFramebuffer=s.createFramebuffer();if(Nt)for(let vt=0,It=Q.length;vt<It;vt++){const qt=r.get(Q[vt]);qt.__webglTexture===void 0&&(qt.__webglTexture=s.createTexture(),f.memory.textures++)}if(A.samples>0&&zt(A)===!1){P.__webglMultisampledFramebuffer=s.createFramebuffer(),P.__webglColorRenderbuffer=[],i.bindFramebuffer(s.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let vt=0;vt<Q.length;vt++){const It=Q[vt];P.__webglColorRenderbuffer[vt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,P.__webglColorRenderbuffer[vt]);const qt=c.convert(It.format,It.colorSpace),Et=c.convert(It.type),Ot=z(It.internalFormat,qt,Et,It.colorSpace,A.isXRRenderTarget===!0),Bt=Yt(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,Bt,Ot,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.RENDERBUFFER,P.__webglColorRenderbuffer[vt])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(P.__webglDepthRenderbuffer=s.createRenderbuffer(),Mt(P.__webglDepthRenderbuffer,A,!0)),i.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ot){i.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),se(s.TEXTURE_CUBE_MAP,b);for(let vt=0;vt<6;vt++)if(b.mipmaps&&b.mipmaps.length>0)for(let It=0;It<b.mipmaps.length;It++)rt(P.__webglFramebuffer[vt][It],A,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,It);else rt(P.__webglFramebuffer[vt],A,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);E(b)&&x(s.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Nt){for(let vt=0,It=Q.length;vt<It;vt++){const qt=Q[vt],Et=r.get(qt);let Ot=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Ot=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),i.bindTexture(Ot,Et.__webglTexture),se(Ot,qt),rt(P.__webglFramebuffer,A,qt,s.COLOR_ATTACHMENT0+vt,Ot,0),E(qt)&&x(Ot)}i.unbindTexture()}else{let vt=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(vt=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),i.bindTexture(vt,j.__webglTexture),se(vt,b),b.mipmaps&&b.mipmaps.length>0)for(let It=0;It<b.mipmaps.length;It++)rt(P.__webglFramebuffer[It],A,b,s.COLOR_ATTACHMENT0,vt,It);else rt(P.__webglFramebuffer,A,b,s.COLOR_ATTACHMENT0,vt,0);E(b)&&x(vt),i.unbindTexture()}A.depthBuffer&&St(A)}function At(A){const b=A.textures;for(let P=0,j=b.length;P<j;P++){const Q=b[P];if(E(Q)){const ot=O(A),Nt=r.get(Q).__webglTexture;i.bindTexture(ot,Nt),x(ot),i.unbindTexture()}}}const Vt=[],Ct=[];function Lt(A){if(A.samples>0){if(zt(A)===!1){const b=A.textures,P=A.width,j=A.height;let Q=s.COLOR_BUFFER_BIT;const ot=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Nt=r.get(A),vt=b.length>1;if(vt)for(let qt=0;qt<b.length;qt++)i.bindFramebuffer(s.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+qt,s.RENDERBUFFER,null),i.bindFramebuffer(s.FRAMEBUFFER,Nt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+qt,s.TEXTURE_2D,null,0);i.bindFramebuffer(s.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer);const It=A.texture.mipmaps;It&&It.length>0?i.bindFramebuffer(s.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):i.bindFramebuffer(s.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let qt=0;qt<b.length;qt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),vt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Nt.__webglColorRenderbuffer[qt]);const Et=r.get(b[qt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Et,0)}s.blitFramebuffer(0,0,P,j,0,0,P,j,Q,s.NEAREST),p===!0&&(Vt.length=0,Ct.length=0,Vt.push(s.COLOR_ATTACHMENT0+qt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Vt.push(ot),Ct.push(ot),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Ct)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Vt))}if(i.bindFramebuffer(s.READ_FRAMEBUFFER,null),i.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),vt)for(let qt=0;qt<b.length;qt++){i.bindFramebuffer(s.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+qt,s.RENDERBUFFER,Nt.__webglColorRenderbuffer[qt]);const Et=r.get(b[qt]).__webglTexture;i.bindFramebuffer(s.FRAMEBUFFER,Nt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+qt,s.TEXTURE_2D,Et,0)}i.bindFramebuffer(s.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&p){const b=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function Yt(A){return Math.min(l.maxSamples,A.samples)}function zt(A){const b=r.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ee(A){const b=f.render.frame;_.get(A)!==b&&(_.set(A,b),A.update())}function Me(A,b){const P=A.colorSpace,j=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||P!==wo&&P!==Sr&&(Pe.getTransfer(P)===We?(j!==Xi||Q!==fa)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",P)),b}function q(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(m.width=A.naturalWidth||A.width,m.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(m.width=A.displayWidth,m.height=A.displayHeight):(m.width=A.width,m.height=A.height),m}this.allocateTextureUnit=mt,this.resetTextureUnits=nt,this.setTexture2D=lt,this.setTexture2DArray=Y,this.setTexture3D=ct,this.setTextureCube=Z,this.rebindTextures=Qt,this.setupRenderTarget=k,this.updateRenderTargetMipmap=At,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=zt}function VC(s,t){function i(r,l=Sr){let c;const f=Pe.getTransfer(l);if(r===fa)return s.UNSIGNED_BYTE;if(r===Om)return s.UNSIGNED_SHORT_4_4_4_4;if(r===zm)return s.UNSIGNED_SHORT_5_5_5_1;if(r===cx)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===ux)return s.UNSIGNED_INT_10F_11F_11F_REV;if(r===ox)return s.BYTE;if(r===lx)return s.SHORT;if(r===Xl)return s.UNSIGNED_SHORT;if(r===Lm)return s.INT;if(r===fs)return s.UNSIGNED_INT;if(r===la)return s.FLOAT;if(r===Ql)return s.HALF_FLOAT;if(r===fx)return s.ALPHA;if(r===hx)return s.RGB;if(r===Xi)return s.RGBA;if(r===Wl)return s.DEPTH_COMPONENT;if(r===Yl)return s.DEPTH_STENCIL;if(r===Pm)return s.RED;if(r===Im)return s.RED_INTEGER;if(r===dx)return s.RG;if(r===Bm)return s.RG_INTEGER;if(r===Fm)return s.RGBA_INTEGER;if(r===Qu||r===Ju||r===$u||r===tf)if(f===We)if(c=t.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(r===Qu)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ju)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===$u)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===tf)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=t.get("WEBGL_compressed_texture_s3tc"),c!==null){if(r===Qu)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ju)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===$u)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===tf)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===qp||r===Wp||r===Yp||r===jp)if(c=t.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(r===qp)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Wp)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Yp)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===jp)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Zp||r===Kp||r===Qp)if(c=t.get("WEBGL_compressed_texture_etc"),c!==null){if(r===Zp||r===Kp)return f===We?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(r===Qp)return f===We?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Jp||r===$p||r===tm||r===em||r===nm||r===im||r===am||r===rm||r===sm||r===om||r===lm||r===cm||r===um||r===fm)if(c=t.get("WEBGL_compressed_texture_astc"),c!==null){if(r===Jp)return f===We?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===$p)return f===We?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===tm)return f===We?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===em)return f===We?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===nm)return f===We?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===im)return f===We?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===am)return f===We?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===rm)return f===We?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===sm)return f===We?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===om)return f===We?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===lm)return f===We?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===cm)return f===We?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===um)return f===We?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===fm)return f===We?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===hm||r===dm||r===pm)if(c=t.get("EXT_texture_compression_bptc"),c!==null){if(r===hm)return f===We?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===dm)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===pm)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===mm||r===gm||r===vm||r===_m)if(c=t.get("EXT_texture_compression_rgtc"),c!==null){if(r===mm)return c.COMPRESSED_RED_RGTC1_EXT;if(r===gm)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===vm)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===_m)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ql?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:i}}const GC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,XC=`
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

}`;class qC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i){if(this.texture===null){const r=new wx(t.texture);(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,r=new Ba({vertexShader:GC,fragmentShader:XC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new An(new Lo(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class WC extends Co{constructor(t,i){super();const r=this;let l=null,c=1,f=null,d="local-floor",p=1,m=null,_=null,g=null,v=null,y=null,T=null;const R=typeof XRWebGLBinding<"u",E=new qC,x={},O=i.getContextAttributes();let z=null,U=null;const H=[],B=[],N=new fe;let I=null;const D=new Vi;D.viewport=new on;const C=new Vi;C.viewport=new on;const G=[D,C],nt=new d2;let mt=null,_t=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let ut=H[it];return ut===void 0&&(ut=new hp,H[it]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(it){let ut=H[it];return ut===void 0&&(ut=new hp,H[it]=ut),ut.getGripSpace()},this.getHand=function(it){let ut=H[it];return ut===void 0&&(ut=new hp,H[it]=ut),ut.getHandSpace()};function lt(it){const ut=B.indexOf(it.inputSource);if(ut===-1)return;const rt=H[ut];rt!==void 0&&(rt.update(it.inputSource,it.frame,m||f),rt.dispatchEvent({type:it.type,data:it.inputSource}))}function Y(){l.removeEventListener("select",lt),l.removeEventListener("selectstart",lt),l.removeEventListener("selectend",lt),l.removeEventListener("squeeze",lt),l.removeEventListener("squeezestart",lt),l.removeEventListener("squeezeend",lt),l.removeEventListener("end",Y),l.removeEventListener("inputsourceschange",ct);for(let it=0;it<H.length;it++){const ut=B[it];ut!==null&&(B[it]=null,H[it].disconnect(ut))}mt=null,_t=null,E.reset();for(const it in x)delete x[it];t.setRenderTarget(z),y=null,v=null,g=null,l=null,U=null,gt.stop(),r.isPresenting=!1,t.setPixelRatio(I),t.setSize(N.width,N.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){c=it,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){d=it,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||f},this.setReferenceSpace=function(it){m=it},this.getBaseLayer=function(){return v!==null?v:y},this.getBinding=function(){return g===null&&R&&(g=new XRWebGLBinding(l,i)),g},this.getFrame=function(){return T},this.getSession=function(){return l},this.setSession=async function(it){if(l=it,l!==null){if(z=t.getRenderTarget(),l.addEventListener("select",lt),l.addEventListener("selectstart",lt),l.addEventListener("selectend",lt),l.addEventListener("squeeze",lt),l.addEventListener("squeezestart",lt),l.addEventListener("squeezeend",lt),l.addEventListener("end",Y),l.addEventListener("inputsourceschange",ct),O.xrCompatible!==!0&&await i.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(N),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let rt=null,Mt=null,wt=null;O.depth&&(wt=O.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,rt=O.stencil?Yl:Wl,Mt=O.stencil?ql:fs);const St={colorFormat:i.RGBA8,depthFormat:wt,scaleFactor:c};g=this.getBinding(),v=g.createProjectionLayer(St),l.updateRenderState({layers:[v]}),t.setPixelRatio(1),t.setSize(v.textureWidth,v.textureHeight,!1),U=new Ar(v.textureWidth,v.textureHeight,{format:Xi,type:fa,depthTexture:new Xm(v.textureWidth,v.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:O.stencil,colorSpace:t.outputColorSpace,samples:O.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1})}else{const rt={antialias:O.antialias,alpha:!0,depth:O.depth,stencil:O.stencil,framebufferScaleFactor:c};y=new XRWebGLLayer(l,i,rt),l.updateRenderState({baseLayer:y}),t.setPixelRatio(1),t.setSize(y.framebufferWidth,y.framebufferHeight,!1),U=new Ar(y.framebufferWidth,y.framebufferHeight,{format:Xi,type:fa,colorSpace:t.outputColorSpace,stencilBuffer:O.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(p),m=null,f=await l.requestReferenceSpace(d),gt.setContext(l),gt.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function ct(it){for(let ut=0;ut<it.removed.length;ut++){const rt=it.removed[ut],Mt=B.indexOf(rt);Mt>=0&&(B[Mt]=null,H[Mt].disconnect(rt))}for(let ut=0;ut<it.added.length;ut++){const rt=it.added[ut];let Mt=B.indexOf(rt);if(Mt===-1){for(let St=0;St<H.length;St++)if(St>=B.length){B.push(rt),Mt=St;break}else if(B[St]===null){B[St]=rt,Mt=St;break}if(Mt===-1)break}const wt=H[Mt];wt&&wt.connect(rt)}}const Z=new tt,Tt=new tt;function Rt(it,ut,rt){Z.setFromMatrixPosition(ut.matrixWorld),Tt.setFromMatrixPosition(rt.matrixWorld);const Mt=Z.distanceTo(Tt),wt=ut.projectionMatrix.elements,St=rt.projectionMatrix.elements,Qt=wt[14]/(wt[10]-1),k=wt[14]/(wt[10]+1),At=(wt[9]+1)/wt[5],Vt=(wt[9]-1)/wt[5],Ct=(wt[8]-1)/wt[0],Lt=(St[8]+1)/St[0],Yt=Qt*Ct,zt=Qt*Lt,ee=Mt/(-Ct+Lt),Me=ee*-Ct;if(ut.matrixWorld.decompose(it.position,it.quaternion,it.scale),it.translateX(Me),it.translateZ(ee),it.matrixWorld.compose(it.position,it.quaternion,it.scale),it.matrixWorldInverse.copy(it.matrixWorld).invert(),wt[10]===-1)it.projectionMatrix.copy(ut.projectionMatrix),it.projectionMatrixInverse.copy(ut.projectionMatrixInverse);else{const q=Qt+ee,A=k+ee,b=Yt-Me,P=zt+(Mt-Me),j=At*k/A*q,Q=Vt*k/A*q;it.projectionMatrix.makePerspective(b,P,j,Q,q,A),it.projectionMatrixInverse.copy(it.projectionMatrix).invert()}}function Wt(it,ut){ut===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(ut.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(l===null)return;let ut=it.near,rt=it.far;E.texture!==null&&(E.depthNear>0&&(ut=E.depthNear),E.depthFar>0&&(rt=E.depthFar)),nt.near=C.near=D.near=ut,nt.far=C.far=D.far=rt,(mt!==nt.near||_t!==nt.far)&&(l.updateRenderState({depthNear:nt.near,depthFar:nt.far}),mt=nt.near,_t=nt.far),nt.layers.mask=it.layers.mask|6,D.layers.mask=nt.layers.mask&3,C.layers.mask=nt.layers.mask&5;const Mt=it.parent,wt=nt.cameras;Wt(nt,Mt);for(let St=0;St<wt.length;St++)Wt(wt[St],Mt);wt.length===2?Rt(nt,D,C):nt.projectionMatrix.copy(D.projectionMatrix),se(it,nt,Mt)};function se(it,ut,rt){rt===null?it.matrix.copy(ut.matrixWorld):(it.matrix.copy(rt.matrixWorld),it.matrix.invert(),it.matrix.multiply(ut.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(ut.projectionMatrix),it.projectionMatrixInverse.copy(ut.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=jl*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return nt},this.getFoveation=function(){if(!(v===null&&y===null))return p},this.setFoveation=function(it){p=it,v!==null&&(v.fixedFoveation=it),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=it)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(nt)},this.getCameraTexture=function(it){return x[it]};let ue=null;function V(it,ut){if(_=ut.getViewerPose(m||f),T=ut,_!==null){const rt=_.views;y!==null&&(t.setRenderTargetFramebuffer(U,y.framebuffer),t.setRenderTarget(U));let Mt=!1;rt.length!==nt.cameras.length&&(nt.cameras.length=0,Mt=!0);for(let k=0;k<rt.length;k++){const At=rt[k];let Vt=null;if(y!==null)Vt=y.getViewport(At);else{const Lt=g.getViewSubImage(v,At);Vt=Lt.viewport,k===0&&(t.setRenderTargetTextures(U,Lt.colorTexture,Lt.depthStencilTexture),t.setRenderTarget(U))}let Ct=G[k];Ct===void 0&&(Ct=new Vi,Ct.layers.enable(k),Ct.viewport=new on,G[k]=Ct),Ct.matrix.fromArray(At.transform.matrix),Ct.matrix.decompose(Ct.position,Ct.quaternion,Ct.scale),Ct.projectionMatrix.fromArray(At.projectionMatrix),Ct.projectionMatrixInverse.copy(Ct.projectionMatrix).invert(),Ct.viewport.set(Vt.x,Vt.y,Vt.width,Vt.height),k===0&&(nt.matrix.copy(Ct.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale)),Mt===!0&&nt.cameras.push(Ct)}const wt=l.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&R){g=r.getBinding();const k=g.getDepthInformation(rt[0]);k&&k.isValid&&k.texture&&E.init(k,l.renderState)}if(wt&&wt.includes("camera-access")&&R){t.state.unbindTexture(),g=r.getBinding();for(let k=0;k<rt.length;k++){const At=rt[k].camera;if(At){let Vt=x[At];Vt||(Vt=new wx,x[At]=Vt);const Ct=g.getCameraImage(At);Vt.sourceTexture=Ct}}}}for(let rt=0;rt<H.length;rt++){const Mt=B[rt],wt=H[rt];Mt!==null&&wt!==void 0&&wt.update(Mt,ut,m||f)}ue&&ue(it,ut),ut.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ut}),T=null}const gt=new Nx;gt.setAnimationLoop(V),this.setAnimationLoop=function(it){ue=it},this.dispose=function(){}}}const is=new ha,YC=new Je;function jC(s,t){function i(E,x){E.matrixAutoUpdate===!0&&E.updateMatrix(),x.value.copy(E.matrix)}function r(E,x){x.color.getRGB(E.fogColor.value,Mx(s)),x.isFog?(E.fogNear.value=x.near,E.fogFar.value=x.far):x.isFogExp2&&(E.fogDensity.value=x.density)}function l(E,x,O,z,U){x.isMeshBasicMaterial||x.isMeshLambertMaterial?c(E,x):x.isMeshToonMaterial?(c(E,x),g(E,x)):x.isMeshPhongMaterial?(c(E,x),_(E,x)):x.isMeshStandardMaterial?(c(E,x),v(E,x),x.isMeshPhysicalMaterial&&y(E,x,U)):x.isMeshMatcapMaterial?(c(E,x),T(E,x)):x.isMeshDepthMaterial?c(E,x):x.isMeshDistanceMaterial?(c(E,x),R(E,x)):x.isMeshNormalMaterial?c(E,x):x.isLineBasicMaterial?(f(E,x),x.isLineDashedMaterial&&d(E,x)):x.isPointsMaterial?p(E,x,O,z):x.isSpriteMaterial?m(E,x):x.isShadowMaterial?(E.color.value.copy(x.color),E.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function c(E,x){E.opacity.value=x.opacity,x.color&&E.diffuse.value.copy(x.color),x.emissive&&E.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(E.map.value=x.map,i(x.map,E.mapTransform)),x.alphaMap&&(E.alphaMap.value=x.alphaMap,i(x.alphaMap,E.alphaMapTransform)),x.bumpMap&&(E.bumpMap.value=x.bumpMap,i(x.bumpMap,E.bumpMapTransform),E.bumpScale.value=x.bumpScale,x.side===ri&&(E.bumpScale.value*=-1)),x.normalMap&&(E.normalMap.value=x.normalMap,i(x.normalMap,E.normalMapTransform),E.normalScale.value.copy(x.normalScale),x.side===ri&&E.normalScale.value.negate()),x.displacementMap&&(E.displacementMap.value=x.displacementMap,i(x.displacementMap,E.displacementMapTransform),E.displacementScale.value=x.displacementScale,E.displacementBias.value=x.displacementBias),x.emissiveMap&&(E.emissiveMap.value=x.emissiveMap,i(x.emissiveMap,E.emissiveMapTransform)),x.specularMap&&(E.specularMap.value=x.specularMap,i(x.specularMap,E.specularMapTransform)),x.alphaTest>0&&(E.alphaTest.value=x.alphaTest);const O=t.get(x),z=O.envMap,U=O.envMapRotation;z&&(E.envMap.value=z,is.copy(U),is.x*=-1,is.y*=-1,is.z*=-1,z.isCubeTexture&&z.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),E.envMapRotation.value.setFromMatrix4(YC.makeRotationFromEuler(is)),E.flipEnvMap.value=z.isCubeTexture&&z.isRenderTargetTexture===!1?-1:1,E.reflectivity.value=x.reflectivity,E.ior.value=x.ior,E.refractionRatio.value=x.refractionRatio),x.lightMap&&(E.lightMap.value=x.lightMap,E.lightMapIntensity.value=x.lightMapIntensity,i(x.lightMap,E.lightMapTransform)),x.aoMap&&(E.aoMap.value=x.aoMap,E.aoMapIntensity.value=x.aoMapIntensity,i(x.aoMap,E.aoMapTransform))}function f(E,x){E.diffuse.value.copy(x.color),E.opacity.value=x.opacity,x.map&&(E.map.value=x.map,i(x.map,E.mapTransform))}function d(E,x){E.dashSize.value=x.dashSize,E.totalSize.value=x.dashSize+x.gapSize,E.scale.value=x.scale}function p(E,x,O,z){E.diffuse.value.copy(x.color),E.opacity.value=x.opacity,E.size.value=x.size*O,E.scale.value=z*.5,x.map&&(E.map.value=x.map,i(x.map,E.uvTransform)),x.alphaMap&&(E.alphaMap.value=x.alphaMap,i(x.alphaMap,E.alphaMapTransform)),x.alphaTest>0&&(E.alphaTest.value=x.alphaTest)}function m(E,x){E.diffuse.value.copy(x.color),E.opacity.value=x.opacity,E.rotation.value=x.rotation,x.map&&(E.map.value=x.map,i(x.map,E.mapTransform)),x.alphaMap&&(E.alphaMap.value=x.alphaMap,i(x.alphaMap,E.alphaMapTransform)),x.alphaTest>0&&(E.alphaTest.value=x.alphaTest)}function _(E,x){E.specular.value.copy(x.specular),E.shininess.value=Math.max(x.shininess,1e-4)}function g(E,x){x.gradientMap&&(E.gradientMap.value=x.gradientMap)}function v(E,x){E.metalness.value=x.metalness,x.metalnessMap&&(E.metalnessMap.value=x.metalnessMap,i(x.metalnessMap,E.metalnessMapTransform)),E.roughness.value=x.roughness,x.roughnessMap&&(E.roughnessMap.value=x.roughnessMap,i(x.roughnessMap,E.roughnessMapTransform)),x.envMap&&(E.envMapIntensity.value=x.envMapIntensity)}function y(E,x,O){E.ior.value=x.ior,x.sheen>0&&(E.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),E.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(E.sheenColorMap.value=x.sheenColorMap,i(x.sheenColorMap,E.sheenColorMapTransform)),x.sheenRoughnessMap&&(E.sheenRoughnessMap.value=x.sheenRoughnessMap,i(x.sheenRoughnessMap,E.sheenRoughnessMapTransform))),x.clearcoat>0&&(E.clearcoat.value=x.clearcoat,E.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(E.clearcoatMap.value=x.clearcoatMap,i(x.clearcoatMap,E.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(E.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,i(x.clearcoatRoughnessMap,E.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(E.clearcoatNormalMap.value=x.clearcoatNormalMap,i(x.clearcoatNormalMap,E.clearcoatNormalMapTransform),E.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===ri&&E.clearcoatNormalScale.value.negate())),x.dispersion>0&&(E.dispersion.value=x.dispersion),x.iridescence>0&&(E.iridescence.value=x.iridescence,E.iridescenceIOR.value=x.iridescenceIOR,E.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],E.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(E.iridescenceMap.value=x.iridescenceMap,i(x.iridescenceMap,E.iridescenceMapTransform)),x.iridescenceThicknessMap&&(E.iridescenceThicknessMap.value=x.iridescenceThicknessMap,i(x.iridescenceThicknessMap,E.iridescenceThicknessMapTransform))),x.transmission>0&&(E.transmission.value=x.transmission,E.transmissionSamplerMap.value=O.texture,E.transmissionSamplerSize.value.set(O.width,O.height),x.transmissionMap&&(E.transmissionMap.value=x.transmissionMap,i(x.transmissionMap,E.transmissionMapTransform)),E.thickness.value=x.thickness,x.thicknessMap&&(E.thicknessMap.value=x.thicknessMap,i(x.thicknessMap,E.thicknessMapTransform)),E.attenuationDistance.value=x.attenuationDistance,E.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(E.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(E.anisotropyMap.value=x.anisotropyMap,i(x.anisotropyMap,E.anisotropyMapTransform))),E.specularIntensity.value=x.specularIntensity,E.specularColor.value.copy(x.specularColor),x.specularColorMap&&(E.specularColorMap.value=x.specularColorMap,i(x.specularColorMap,E.specularColorMapTransform)),x.specularIntensityMap&&(E.specularIntensityMap.value=x.specularIntensityMap,i(x.specularIntensityMap,E.specularIntensityMapTransform))}function T(E,x){x.matcap&&(E.matcap.value=x.matcap)}function R(E,x){const O=t.get(x).light;E.referencePosition.value.setFromMatrixPosition(O.matrixWorld),E.nearDistance.value=O.shadow.camera.near,E.farDistance.value=O.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function ZC(s,t,i,r){let l={},c={},f=[];const d=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function p(O,z){const U=z.program;r.uniformBlockBinding(O,U)}function m(O,z){let U=l[O.id];U===void 0&&(T(O),U=_(O),l[O.id]=U,O.addEventListener("dispose",E));const H=z.program;r.updateUBOMapping(O,H);const B=t.render.frame;c[O.id]!==B&&(v(O),c[O.id]=B)}function _(O){const z=g();O.__bindingPointIndex=z;const U=s.createBuffer(),H=O.__size,B=O.usage;return s.bindBuffer(s.UNIFORM_BUFFER,U),s.bufferData(s.UNIFORM_BUFFER,H,B),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,z,U),U}function g(){for(let O=0;O<d;O++)if(f.indexOf(O)===-1)return f.push(O),O;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(O){const z=l[O.id],U=O.uniforms,H=O.__cache;s.bindBuffer(s.UNIFORM_BUFFER,z);for(let B=0,N=U.length;B<N;B++){const I=Array.isArray(U[B])?U[B]:[U[B]];for(let D=0,C=I.length;D<C;D++){const G=I[D];if(y(G,B,D,H)===!0){const nt=G.__offset,mt=Array.isArray(G.value)?G.value:[G.value];let _t=0;for(let lt=0;lt<mt.length;lt++){const Y=mt[lt],ct=R(Y);typeof Y=="number"||typeof Y=="boolean"?(G.__data[0]=Y,s.bufferSubData(s.UNIFORM_BUFFER,nt+_t,G.__data)):Y.isMatrix3?(G.__data[0]=Y.elements[0],G.__data[1]=Y.elements[1],G.__data[2]=Y.elements[2],G.__data[3]=0,G.__data[4]=Y.elements[3],G.__data[5]=Y.elements[4],G.__data[6]=Y.elements[5],G.__data[7]=0,G.__data[8]=Y.elements[6],G.__data[9]=Y.elements[7],G.__data[10]=Y.elements[8],G.__data[11]=0):(Y.toArray(G.__data,_t),_t+=ct.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,nt,G.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function y(O,z,U,H){const B=O.value,N=z+"_"+U;if(H[N]===void 0)return typeof B=="number"||typeof B=="boolean"?H[N]=B:H[N]=B.clone(),!0;{const I=H[N];if(typeof B=="number"||typeof B=="boolean"){if(I!==B)return H[N]=B,!0}else if(I.equals(B)===!1)return I.copy(B),!0}return!1}function T(O){const z=O.uniforms;let U=0;const H=16;for(let N=0,I=z.length;N<I;N++){const D=Array.isArray(z[N])?z[N]:[z[N]];for(let C=0,G=D.length;C<G;C++){const nt=D[C],mt=Array.isArray(nt.value)?nt.value:[nt.value];for(let _t=0,lt=mt.length;_t<lt;_t++){const Y=mt[_t],ct=R(Y),Z=U%H,Tt=Z%ct.boundary,Rt=Z+Tt;U+=Tt,Rt!==0&&H-Rt<ct.storage&&(U+=H-Rt),nt.__data=new Float32Array(ct.storage/Float32Array.BYTES_PER_ELEMENT),nt.__offset=U,U+=ct.storage}}}const B=U%H;return B>0&&(U+=H-B),O.__size=U,O.__cache={},this}function R(O){const z={boundary:0,storage:0};return typeof O=="number"||typeof O=="boolean"?(z.boundary=4,z.storage=4):O.isVector2?(z.boundary=8,z.storage=8):O.isVector3||O.isColor?(z.boundary=16,z.storage=12):O.isVector4?(z.boundary=16,z.storage=16):O.isMatrix3?(z.boundary=48,z.storage=48):O.isMatrix4?(z.boundary=64,z.storage=64):O.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",O),z}function E(O){const z=O.target;z.removeEventListener("dispose",E);const U=f.indexOf(z.__bindingPointIndex);f.splice(U,1),s.deleteBuffer(l[z.id]),delete l[z.id],delete c[z.id]}function x(){for(const O in l)s.deleteBuffer(l[O]);f=[],l={},c={}}return{bind:p,update:m,dispose:x}}class KC{constructor(t={}){const{canvas:i=hT(),context:r=null,depth:l=!0,stencil:c=!1,alpha:f=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:v=!1}=t;this.isWebGLRenderer=!0;let y;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=r.getContextAttributes().alpha}else y=f;const T=new Uint32Array(4),R=new Int32Array(4);let E=null,x=null;const O=[],z=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=br,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const U=this;let H=!1;this._outputColorSpace=ii;let B=0,N=0,I=null,D=-1,C=null;const G=new on,nt=new on;let mt=null;const _t=new ye(0);let lt=0,Y=i.width,ct=i.height,Z=1,Tt=null,Rt=null;const Wt=new on(0,0,Y,ct),se=new on(0,0,Y,ct);let ue=!1;const V=new Gm;let gt=!1,it=!1;const ut=new Je,rt=new tt,Mt=new on,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let St=!1;function Qt(){return I===null?Z:1}let k=r;function At(L,et){return i.getContext(L,et)}try{const L={alpha:!0,depth:l,stencil:c,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:_,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Nm}`),i.addEventListener("webglcontextlost",kt,!1),i.addEventListener("webglcontextrestored",jt,!1),i.addEventListener("webglcontextcreationerror",Ut,!1),k===null){const et="webgl2";if(k=At(et,L),k===null)throw At(et)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Vt,Ct,Lt,Yt,zt,ee,Me,q,A,b,P,j,Q,ot,Nt,vt,It,qt,Et,Ot,Bt,Ft,Pt,ae;function X(){Vt=new sR(k),Vt.init(),Ft=new VC(k,Vt),Ct=new $w(k,Vt,t,Ft),Lt=new HC(k,Vt),Ct.reversedDepthBuffer&&v&&Lt.buffers.depth.setReversed(!0),Yt=new cR(k),zt=new wC,ee=new kC(k,Vt,Lt,zt,Ct,Ft,Yt),Me=new eR(U),q=new rR(U),A=new m2(k),Pt=new Qw(k,A),b=new oR(k,A,Yt,Pt),P=new fR(k,b,A,Yt),Et=new uR(k,Ct,ee),vt=new tR(zt),j=new AC(U,Me,q,Vt,Ct,Pt,vt),Q=new jC(U,zt),ot=new CC,Nt=new zC(Vt),qt=new Kw(U,Me,q,Lt,P,y,p),It=new BC(U,P,Ct),ae=new ZC(k,Yt,Ct,Lt),Ot=new Jw(k,Vt,Yt),Bt=new lR(k,Vt,Yt),Yt.programs=j.programs,U.capabilities=Ct,U.extensions=Vt,U.properties=zt,U.renderLists=ot,U.shadowMap=It,U.state=Lt,U.info=Yt}X();const Dt=new WC(U,k);this.xr=Dt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const L=Vt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=Vt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(L){L!==void 0&&(Z=L,this.setSize(Y,ct,!1))},this.getSize=function(L){return L.set(Y,ct)},this.setSize=function(L,et,dt=!0){if(Dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=L,ct=et,i.width=Math.floor(L*Z),i.height=Math.floor(et*Z),dt===!0&&(i.style.width=L+"px",i.style.height=et+"px"),this.setViewport(0,0,L,et)},this.getDrawingBufferSize=function(L){return L.set(Y*Z,ct*Z).floor()},this.setDrawingBufferSize=function(L,et,dt){Y=L,ct=et,Z=dt,i.width=Math.floor(L*dt),i.height=Math.floor(et*dt),this.setViewport(0,0,L,et)},this.getCurrentViewport=function(L){return L.copy(G)},this.getViewport=function(L){return L.copy(Wt)},this.setViewport=function(L,et,dt,pt){L.isVector4?Wt.set(L.x,L.y,L.z,L.w):Wt.set(L,et,dt,pt),Lt.viewport(G.copy(Wt).multiplyScalar(Z).round())},this.getScissor=function(L){return L.copy(se)},this.setScissor=function(L,et,dt,pt){L.isVector4?se.set(L.x,L.y,L.z,L.w):se.set(L,et,dt,pt),Lt.scissor(nt.copy(se).multiplyScalar(Z).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(L){Lt.setScissorTest(ue=L)},this.setOpaqueSort=function(L){Tt=L},this.setTransparentSort=function(L){Rt=L},this.getClearColor=function(L){return L.copy(qt.getClearColor())},this.setClearColor=function(){qt.setClearColor(...arguments)},this.getClearAlpha=function(){return qt.getClearAlpha()},this.setClearAlpha=function(){qt.setClearAlpha(...arguments)},this.clear=function(L=!0,et=!0,dt=!0){let pt=0;if(L){let at=!1;if(I!==null){const Ht=I.texture.format;at=Ht===Fm||Ht===Bm||Ht===Im}if(at){const Ht=I.texture.type,Zt=Ht===fa||Ht===fs||Ht===Xl||Ht===ql||Ht===Om||Ht===zm,Jt=qt.getClearColor(),Gt=qt.getClearAlpha(),ne=Jt.r,ce=Jt.g,oe=Jt.b;Zt?(T[0]=ne,T[1]=ce,T[2]=oe,T[3]=Gt,k.clearBufferuiv(k.COLOR,0,T)):(R[0]=ne,R[1]=ce,R[2]=oe,R[3]=Gt,k.clearBufferiv(k.COLOR,0,R))}else pt|=k.COLOR_BUFFER_BIT}et&&(pt|=k.DEPTH_BUFFER_BIT),dt&&(pt|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(pt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",kt,!1),i.removeEventListener("webglcontextrestored",jt,!1),i.removeEventListener("webglcontextcreationerror",Ut,!1),qt.dispose(),ot.dispose(),Nt.dispose(),zt.dispose(),Me.dispose(),q.dispose(),P.dispose(),Pt.dispose(),ae.dispose(),j.dispose(),Dt.dispose(),Dt.removeEventListener("sessionstart",gn),Dt.removeEventListener("sessionend",Pn),pa.stop()};function kt(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),H=!0}function jt(){console.log("THREE.WebGLRenderer: Context Restored."),H=!1;const L=Yt.autoReset,et=It.enabled,dt=It.autoUpdate,pt=It.needsUpdate,at=It.type;X(),Yt.autoReset=L,It.enabled=et,It.autoUpdate=dt,It.needsUpdate=pt,It.type=at}function Ut(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function bt(L){const et=L.target;et.removeEventListener("dispose",bt),$t(et)}function $t(L){de(L),zt.remove(L)}function de(L){const et=zt.get(L).programs;et!==void 0&&(et.forEach(function(dt){j.releaseProgram(dt)}),L.isShaderMaterial&&j.releaseShaderCache(L))}this.renderBufferDirect=function(L,et,dt,pt,at,Ht){et===null&&(et=wt);const Zt=at.isMesh&&at.matrixWorld.determinant()<0,Jt=nc(L,et,dt,pt,at);Lt.setMaterial(pt,Zt);let Gt=dt.index,ne=1;if(pt.wireframe===!0){if(Gt=b.getWireframeAttribute(dt),Gt===void 0)return;ne=2}const ce=dt.drawRange,oe=dt.attributes.position;let be=ce.start*ne,He=(ce.start+ce.count)*ne;Ht!==null&&(be=Math.max(be,Ht.start*ne),He=Math.min(He,(Ht.start+Ht.count)*ne)),Gt!==null?(be=Math.max(be,0),He=Math.min(He,Gt.count)):oe!=null&&(be=Math.max(be,0),He=Math.min(He,oe.count));const $e=He-be;if($e<0||$e===1/0)return;Pt.setup(at,pt,Jt,dt,Gt);let Ie,Le=Ot;if(Gt!==null&&(Ie=A.get(Gt),Le=Bt,Le.setIndex(Ie)),at.isMesh)pt.wireframe===!0?(Lt.setLineWidth(pt.wireframeLinewidth*Qt()),Le.setMode(k.LINES)):Le.setMode(k.TRIANGLES);else if(at.isLine){let le=pt.linewidth;le===void 0&&(le=1),Lt.setLineWidth(le*Qt()),at.isLineSegments?Le.setMode(k.LINES):at.isLineLoop?Le.setMode(k.LINE_LOOP):Le.setMode(k.LINE_STRIP)}else at.isPoints?Le.setMode(k.POINTS):at.isSprite&&Le.setMode(k.TRIANGLES);if(at.isBatchedMesh)if(at._multiDrawInstances!==null)Zl("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Le.renderMultiDrawInstances(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount,at._multiDrawInstances);else if(Vt.get("WEBGL_multi_draw"))Le.renderMultiDraw(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount);else{const le=at._multiDrawStarts,Be=at._multiDrawCounts,xe=at._multiDrawCount,vn=Gt?A.get(Gt).bytesPerElement:1,si=zt.get(pt).currentProgram.getUniforms();for(let Oe=0;Oe<xe;Oe++)si.setValue(k,"_gl_DrawID",Oe),Le.render(le[Oe]/vn,Be[Oe])}else if(at.isInstancedMesh)Le.renderInstances(be,$e,at.count);else if(dt.isInstancedBufferGeometry){const le=dt._maxInstanceCount!==void 0?dt._maxInstanceCount:1/0,Be=Math.min(dt.instanceCount,le);Le.renderInstances(be,$e,Be)}else Le.render(be,$e)};function Ue(L,et,dt){L.transparent===!0&&L.side===sa&&L.forceSinglePass===!1?(L.side=ri,L.needsUpdate=!0,Si(L,et,dt),L.side=Tr,L.needsUpdate=!0,Si(L,et,dt),L.side=sa):Si(L,et,dt)}this.compile=function(L,et,dt=null){dt===null&&(dt=L),x=Nt.get(dt),x.init(et),z.push(x),dt.traverseVisible(function(at){at.isLight&&at.layers.test(et.layers)&&(x.pushLight(at),at.castShadow&&x.pushShadow(at))}),L!==dt&&L.traverseVisible(function(at){at.isLight&&at.layers.test(et.layers)&&(x.pushLight(at),at.castShadow&&x.pushShadow(at))}),x.setupLights();const pt=new Set;return L.traverse(function(at){if(!(at.isMesh||at.isPoints||at.isLine||at.isSprite))return;const Ht=at.material;if(Ht)if(Array.isArray(Ht))for(let Zt=0;Zt<Ht.length;Zt++){const Jt=Ht[Zt];Ue(Jt,dt,at),pt.add(Jt)}else Ue(Ht,dt,at),pt.add(Ht)}),x=z.pop(),pt},this.compileAsync=function(L,et,dt=null){const pt=this.compile(L,et,dt);return new Promise(at=>{function Ht(){if(pt.forEach(function(Zt){zt.get(Zt).currentProgram.isReady()&&pt.delete(Zt)}),pt.size===0){at(L);return}setTimeout(Ht,10)}Vt.get("KHR_parallel_shader_compile")!==null?Ht():setTimeout(Ht,10)})};let Re=null;function en(L){Re&&Re(L)}function gn(){pa.stop()}function Pn(){pa.start()}const pa=new Nx;pa.setAnimationLoop(en),typeof self<"u"&&pa.setContext(self),this.setAnimationLoop=function(L){Re=L,Dt.setAnimationLoop(L),L===null?pa.stop():pa.start()},Dt.addEventListener("sessionstart",gn),Dt.addEventListener("sessionend",Pn),this.render=function(L,et){if(et!==void 0&&et.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),et.parent===null&&et.matrixWorldAutoUpdate===!0&&et.updateMatrixWorld(),Dt.enabled===!0&&Dt.isPresenting===!0&&(Dt.cameraAutoUpdate===!0&&Dt.updateCamera(et),et=Dt.getCamera()),L.isScene===!0&&L.onBeforeRender(U,L,et,I),x=Nt.get(L,z.length),x.init(et),z.push(x),ut.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),V.setFromProjectionMatrix(ut,ca,et.reversedDepth),it=this.localClippingEnabled,gt=vt.init(this.clippingPlanes,it),E=ot.get(L,O.length),E.init(),O.push(E),Dt.enabled===!0&&Dt.isPresenting===!0){const Ht=U.xr.getDepthSensingMesh();Ht!==null&&zo(Ht,et,-1/0,U.sortObjects)}zo(L,et,0,U.sortObjects),E.finish(),U.sortObjects===!0&&E.sort(Tt,Rt),St=Dt.enabled===!1||Dt.isPresenting===!1||Dt.hasDepthSensing()===!1,St&&qt.addToRenderList(E,L),this.info.render.frame++,gt===!0&&vt.beginShadows();const dt=x.state.shadowsArray;It.render(dt,L,et),gt===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();const pt=E.opaque,at=E.transmissive;if(x.setupLights(),et.isArrayCamera){const Ht=et.cameras;if(at.length>0)for(let Zt=0,Jt=Ht.length;Zt<Jt;Zt++){const Gt=Ht[Zt];Rr(pt,at,L,Gt)}St&&qt.render(L);for(let Zt=0,Jt=Ht.length;Zt<Jt;Zt++){const Gt=Ht[Zt];ec(E,L,Gt,Gt.viewport)}}else at.length>0&&Rr(pt,at,L,et),St&&qt.render(L),ec(E,L,et);I!==null&&N===0&&(ee.updateMultisampleRenderTarget(I),ee.updateRenderTargetMipmap(I)),L.isScene===!0&&L.onAfterRender(U,L,et),Pt.resetDefaultState(),D=-1,C=null,z.pop(),z.length>0?(x=z[z.length-1],gt===!0&&vt.setGlobalState(U.clippingPlanes,x.state.camera)):x=null,O.pop(),O.length>0?E=O[O.length-1]:E=null};function zo(L,et,dt,pt){if(L.visible===!1)return;if(L.layers.test(et.layers)){if(L.isGroup)dt=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(et);else if(L.isLight)x.pushLight(L),L.castShadow&&x.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||V.intersectsSprite(L)){pt&&Mt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(ut);const Zt=P.update(L),Jt=L.material;Jt.visible&&E.push(L,Zt,Jt,dt,Mt.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||V.intersectsObject(L))){const Zt=P.update(L),Jt=L.material;if(pt&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Mt.copy(L.boundingSphere.center)):(Zt.boundingSphere===null&&Zt.computeBoundingSphere(),Mt.copy(Zt.boundingSphere.center)),Mt.applyMatrix4(L.matrixWorld).applyMatrix4(ut)),Array.isArray(Jt)){const Gt=Zt.groups;for(let ne=0,ce=Gt.length;ne<ce;ne++){const oe=Gt[ne],be=Jt[oe.materialIndex];be&&be.visible&&E.push(L,Zt,be,dt,Mt.z,oe)}}else Jt.visible&&E.push(L,Zt,Jt,dt,Mt.z,null)}}const Ht=L.children;for(let Zt=0,Jt=Ht.length;Zt<Jt;Zt++)zo(Ht[Zt],et,dt,pt)}function ec(L,et,dt,pt){const at=L.opaque,Ht=L.transmissive,Zt=L.transparent;x.setupLightsView(dt),gt===!0&&vt.setGlobalState(U.clippingPlanes,dt),pt&&Lt.viewport(G.copy(pt)),at.length>0&&ma(at,et,dt),Ht.length>0&&ma(Ht,et,dt),Zt.length>0&&ma(Zt,et,dt),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function Rr(L,et,dt,pt){if((dt.isScene===!0?dt.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[pt.id]===void 0&&(x.state.transmissionRenderTarget[pt.id]=new Ar(1,1,{generateMipmaps:!0,type:Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float")?Ql:fa,minFilter:cs,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pe.workingColorSpace}));const Ht=x.state.transmissionRenderTarget[pt.id],Zt=pt.viewport||G;Ht.setSize(Zt.z*U.transmissionResolutionScale,Zt.w*U.transmissionResolutionScale);const Jt=U.getRenderTarget(),Gt=U.getActiveCubeFace(),ne=U.getActiveMipmapLevel();U.setRenderTarget(Ht),U.getClearColor(_t),lt=U.getClearAlpha(),lt<1&&U.setClearColor(16777215,.5),U.clear(),St&&qt.render(dt);const ce=U.toneMapping;U.toneMapping=br;const oe=pt.viewport;if(pt.viewport!==void 0&&(pt.viewport=void 0),x.setupLightsView(pt),gt===!0&&vt.setGlobalState(U.clippingPlanes,pt),ma(L,dt,pt),ee.updateMultisampleRenderTarget(Ht),ee.updateRenderTargetMipmap(Ht),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let be=!1;for(let He=0,$e=et.length;He<$e;He++){const Ie=et[He],Le=Ie.object,le=Ie.geometry,Be=Ie.material,xe=Ie.group;if(Be.side===sa&&Le.layers.test(pt.layers)){const vn=Be.side;Be.side=ri,Be.needsUpdate=!0,Cr(Le,dt,pt,le,Be,xe),Be.side=vn,Be.needsUpdate=!0,be=!0}}be===!0&&(ee.updateMultisampleRenderTarget(Ht),ee.updateRenderTargetMipmap(Ht))}U.setRenderTarget(Jt,Gt,ne),U.setClearColor(_t,lt),oe!==void 0&&(pt.viewport=oe),U.toneMapping=ce}function ma(L,et,dt){const pt=et.isScene===!0?et.overrideMaterial:null;for(let at=0,Ht=L.length;at<Ht;at++){const Zt=L[at],Jt=Zt.object,Gt=Zt.geometry,ne=Zt.group;let ce=Zt.material;ce.allowOverride===!0&&pt!==null&&(ce=pt),Jt.layers.test(dt.layers)&&Cr(Jt,et,dt,Gt,ce,ne)}}function Cr(L,et,dt,pt,at,Ht){L.onBeforeRender(U,et,dt,pt,at,Ht),L.modelViewMatrix.multiplyMatrices(dt.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),at.onBeforeRender(U,et,dt,pt,L,Ht),at.transparent===!0&&at.side===sa&&at.forceSinglePass===!1?(at.side=ri,at.needsUpdate=!0,U.renderBufferDirect(dt,et,pt,at,L,Ht),at.side=Tr,at.needsUpdate=!0,U.renderBufferDirect(dt,et,pt,at,L,Ht),at.side=sa):U.renderBufferDirect(dt,et,pt,at,L,Ht),L.onAfterRender(U,et,dt,pt,at,Ht)}function Si(L,et,dt){et.isScene!==!0&&(et=wt);const pt=zt.get(L),at=x.state.lights,Ht=x.state.shadowsArray,Zt=at.state.version,Jt=j.getParameters(L,at.state,Ht,et,dt),Gt=j.getProgramCacheKey(Jt);let ne=pt.programs;pt.environment=L.isMeshStandardMaterial?et.environment:null,pt.fog=et.fog,pt.envMap=(L.isMeshStandardMaterial?q:Me).get(L.envMap||pt.environment),pt.envMapRotation=pt.environment!==null&&L.envMap===null?et.environmentRotation:L.envMapRotation,ne===void 0&&(L.addEventListener("dispose",bt),ne=new Map,pt.programs=ne);let ce=ne.get(Gt);if(ce!==void 0){if(pt.currentProgram===ce&&pt.lightsStateVersion===Zt)return Fa(L,Jt),ce}else Jt.uniforms=j.getUniforms(L),L.onBeforeCompile(Jt,U),ce=j.acquireProgram(Jt,Gt),ne.set(Gt,ce),pt.uniforms=Jt.uniforms;const oe=pt.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(oe.clippingPlanes=vt.uniform),Fa(L,Jt),pt.needsLights=ic(L),pt.lightsStateVersion=Zt,pt.needsLights&&(oe.ambientLightColor.value=at.state.ambient,oe.lightProbe.value=at.state.probe,oe.directionalLights.value=at.state.directional,oe.directionalLightShadows.value=at.state.directionalShadow,oe.spotLights.value=at.state.spot,oe.spotLightShadows.value=at.state.spotShadow,oe.rectAreaLights.value=at.state.rectArea,oe.ltc_1.value=at.state.rectAreaLTC1,oe.ltc_2.value=at.state.rectAreaLTC2,oe.pointLights.value=at.state.point,oe.pointLightShadows.value=at.state.pointShadow,oe.hemisphereLights.value=at.state.hemi,oe.directionalShadowMap.value=at.state.directionalShadowMap,oe.directionalShadowMatrix.value=at.state.directionalShadowMatrix,oe.spotShadowMap.value=at.state.spotShadowMap,oe.spotLightMatrix.value=at.state.spotLightMatrix,oe.spotLightMap.value=at.state.spotLightMap,oe.pointShadowMap.value=at.state.pointShadowMap,oe.pointShadowMatrix.value=at.state.pointShadowMatrix),pt.currentProgram=ce,pt.uniformsList=null,ce}function Dr(L){if(L.uniformsList===null){const et=L.currentProgram.getUniforms();L.uniformsList=ef.seqWithValue(et.seq,L.uniforms)}return L.uniformsList}function Fa(L,et){const dt=zt.get(L);dt.outputColorSpace=et.outputColorSpace,dt.batching=et.batching,dt.batchingColor=et.batchingColor,dt.instancing=et.instancing,dt.instancingColor=et.instancingColor,dt.instancingMorph=et.instancingMorph,dt.skinning=et.skinning,dt.morphTargets=et.morphTargets,dt.morphNormals=et.morphNormals,dt.morphColors=et.morphColors,dt.morphTargetsCount=et.morphTargetsCount,dt.numClippingPlanes=et.numClippingPlanes,dt.numIntersection=et.numClipIntersection,dt.vertexAlphas=et.vertexAlphas,dt.vertexTangents=et.vertexTangents,dt.toneMapping=et.toneMapping}function nc(L,et,dt,pt,at){et.isScene!==!0&&(et=wt),ee.resetTextureUnits();const Ht=et.fog,Zt=pt.isMeshStandardMaterial?et.environment:null,Jt=I===null?U.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:wo,Gt=(pt.isMeshStandardMaterial?q:Me).get(pt.envMap||Zt),ne=pt.vertexColors===!0&&!!dt.attributes.color&&dt.attributes.color.itemSize===4,ce=!!dt.attributes.tangent&&(!!pt.normalMap||pt.anisotropy>0),oe=!!dt.morphAttributes.position,be=!!dt.morphAttributes.normal,He=!!dt.morphAttributes.color;let $e=br;pt.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&($e=U.toneMapping);const Ie=dt.morphAttributes.position||dt.morphAttributes.normal||dt.morphAttributes.color,Le=Ie!==void 0?Ie.length:0,le=zt.get(pt),Be=x.state.lights;if(gt===!0&&(it===!0||L!==C)){const an=L===C&&pt.id===D;vt.setState(pt,L,an)}let xe=!1;pt.version===le.__version?(le.needsLights&&le.lightsStateVersion!==Be.state.version||le.outputColorSpace!==Jt||at.isBatchedMesh&&le.batching===!1||!at.isBatchedMesh&&le.batching===!0||at.isBatchedMesh&&le.batchingColor===!0&&at.colorTexture===null||at.isBatchedMesh&&le.batchingColor===!1&&at.colorTexture!==null||at.isInstancedMesh&&le.instancing===!1||!at.isInstancedMesh&&le.instancing===!0||at.isSkinnedMesh&&le.skinning===!1||!at.isSkinnedMesh&&le.skinning===!0||at.isInstancedMesh&&le.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&le.instancingColor===!1&&at.instanceColor!==null||at.isInstancedMesh&&le.instancingMorph===!0&&at.morphTexture===null||at.isInstancedMesh&&le.instancingMorph===!1&&at.morphTexture!==null||le.envMap!==Gt||pt.fog===!0&&le.fog!==Ht||le.numClippingPlanes!==void 0&&(le.numClippingPlanes!==vt.numPlanes||le.numIntersection!==vt.numIntersection)||le.vertexAlphas!==ne||le.vertexTangents!==ce||le.morphTargets!==oe||le.morphNormals!==be||le.morphColors!==He||le.toneMapping!==$e||le.morphTargetsCount!==Le)&&(xe=!0):(xe=!0,le.__version=pt.version);let vn=le.currentProgram;xe===!0&&(vn=Si(pt,et,at));let si=!1,Oe=!1,Ha=!1;const Ze=vn.getUniforms(),Gn=le.uniforms;if(Lt.useProgram(vn.program)&&(si=!0,Oe=!0,Ha=!0),pt.id!==D&&(D=pt.id,Oe=!0),si||C!==L){Lt.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Ze.setValue(k,"projectionMatrix",L.projectionMatrix),Ze.setValue(k,"viewMatrix",L.matrixWorldInverse);const In=Ze.map.cameraPosition;In!==void 0&&In.setValue(k,rt.setFromMatrixPosition(L.matrixWorld)),Ct.logarithmicDepthBuffer&&Ze.setValue(k,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(pt.isMeshPhongMaterial||pt.isMeshToonMaterial||pt.isMeshLambertMaterial||pt.isMeshBasicMaterial||pt.isMeshStandardMaterial||pt.isShaderMaterial)&&Ze.setValue(k,"isOrthographic",L.isOrthographicCamera===!0),C!==L&&(C=L,Oe=!0,Ha=!0)}if(at.isSkinnedMesh){Ze.setOptional(k,at,"bindMatrix"),Ze.setOptional(k,at,"bindMatrixInverse");const an=at.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Ze.setValue(k,"boneTexture",an.boneTexture,ee))}at.isBatchedMesh&&(Ze.setOptional(k,at,"batchingTexture"),Ze.setValue(k,"batchingTexture",at._matricesTexture,ee),Ze.setOptional(k,at,"batchingIdTexture"),Ze.setValue(k,"batchingIdTexture",at._indirectTexture,ee),Ze.setOptional(k,at,"batchingColorTexture"),at._colorsTexture!==null&&Ze.setValue(k,"batchingColorTexture",at._colorsTexture,ee));const cn=dt.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&Et.update(at,dt,vn),(Oe||le.receiveShadow!==at.receiveShadow)&&(le.receiveShadow=at.receiveShadow,Ze.setValue(k,"receiveShadow",at.receiveShadow)),pt.isMeshGouraudMaterial&&pt.envMap!==null&&(Gn.envMap.value=Gt,Gn.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),pt.isMeshStandardMaterial&&pt.envMap===null&&et.environment!==null&&(Gn.envMapIntensity.value=et.environmentIntensity),Oe&&(Ze.setValue(k,"toneMappingExposure",U.toneMappingExposure),le.needsLights&&df(Gn,Ha),Ht&&pt.fog===!0&&Q.refreshFogUniforms(Gn,Ht),Q.refreshMaterialUniforms(Gn,pt,Z,ct,x.state.transmissionRenderTarget[L.id]),ef.upload(k,Dr(le),Gn,ee)),pt.isShaderMaterial&&pt.uniformsNeedUpdate===!0&&(ef.upload(k,Dr(le),Gn,ee),pt.uniformsNeedUpdate=!1),pt.isSpriteMaterial&&Ze.setValue(k,"center",at.center),Ze.setValue(k,"modelViewMatrix",at.modelViewMatrix),Ze.setValue(k,"normalMatrix",at.normalMatrix),Ze.setValue(k,"modelMatrix",at.matrixWorld),pt.isShaderMaterial||pt.isRawShaderMaterial){const an=pt.uniformsGroups;for(let In=0,ps=an.length;In<ps;In++){const Yi=an[In];ae.update(Yi,vn),ae.bind(Yi,vn)}}return vn}function df(L,et){L.ambientLightColor.needsUpdate=et,L.lightProbe.needsUpdate=et,L.directionalLights.needsUpdate=et,L.directionalLightShadows.needsUpdate=et,L.pointLights.needsUpdate=et,L.pointLightShadows.needsUpdate=et,L.spotLights.needsUpdate=et,L.spotLightShadows.needsUpdate=et,L.rectAreaLights.needsUpdate=et,L.hemisphereLights.needsUpdate=et}function ic(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(L,et,dt){const pt=zt.get(L);pt.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,pt.__autoAllocateDepthBuffer===!1&&(pt.__useRenderToTexture=!1),zt.get(L.texture).__webglTexture=et,zt.get(L.depthTexture).__webglTexture=pt.__autoAllocateDepthBuffer?void 0:dt,pt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,et){const dt=zt.get(L);dt.__webglFramebuffer=et,dt.__useDefaultFramebuffer=et===void 0};const Po=k.createFramebuffer();this.setRenderTarget=function(L,et=0,dt=0){I=L,B=et,N=dt;let pt=!0,at=null,Ht=!1,Zt=!1;if(L){const Gt=zt.get(L);if(Gt.__useDefaultFramebuffer!==void 0)Lt.bindFramebuffer(k.FRAMEBUFFER,null),pt=!1;else if(Gt.__webglFramebuffer===void 0)ee.setupRenderTarget(L);else if(Gt.__hasExternalTextures)ee.rebindTextures(L,zt.get(L.texture).__webglTexture,zt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const oe=L.depthTexture;if(Gt.__boundDepthTexture!==oe){if(oe!==null&&zt.has(oe)&&(L.width!==oe.image.width||L.height!==oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(L)}}const ne=L.texture;(ne.isData3DTexture||ne.isDataArrayTexture||ne.isCompressedArrayTexture)&&(Zt=!0);const ce=zt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(ce[et])?at=ce[et][dt]:at=ce[et],Ht=!0):L.samples>0&&ee.useMultisampledRTT(L)===!1?at=zt.get(L).__webglMultisampledFramebuffer:Array.isArray(ce)?at=ce[dt]:at=ce,G.copy(L.viewport),nt.copy(L.scissor),mt=L.scissorTest}else G.copy(Wt).multiplyScalar(Z).floor(),nt.copy(se).multiplyScalar(Z).floor(),mt=ue;if(dt!==0&&(at=Po),Lt.bindFramebuffer(k.FRAMEBUFFER,at)&&pt&&Lt.drawBuffers(L,at),Lt.viewport(G),Lt.scissor(nt),Lt.setScissorTest(mt),Ht){const Gt=zt.get(L.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+et,Gt.__webglTexture,dt)}else if(Zt){const Gt=et;for(let ne=0;ne<L.textures.length;ne++){const ce=zt.get(L.textures[ne]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+ne,ce.__webglTexture,dt,Gt)}}else if(L!==null&&dt!==0){const Gt=zt.get(L.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Gt.__webglTexture,dt)}D=-1},this.readRenderTargetPixels=function(L,et,dt,pt,at,Ht,Zt,Jt=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Gt=zt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Zt!==void 0&&(Gt=Gt[Zt]),Gt){Lt.bindFramebuffer(k.FRAMEBUFFER,Gt);try{const ne=L.textures[Jt],ce=ne.format,oe=ne.type;if(!Ct.textureFormatReadable(ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ct.textureTypeReadable(oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}et>=0&&et<=L.width-pt&&dt>=0&&dt<=L.height-at&&(L.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Jt),k.readPixels(et,dt,pt,at,Ft.convert(ce),Ft.convert(oe),Ht))}finally{const ne=I!==null?zt.get(I).__webglFramebuffer:null;Lt.bindFramebuffer(k.FRAMEBUFFER,ne)}}},this.readRenderTargetPixelsAsync=async function(L,et,dt,pt,at,Ht,Zt,Jt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Gt=zt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Zt!==void 0&&(Gt=Gt[Zt]),Gt)if(et>=0&&et<=L.width-pt&&dt>=0&&dt<=L.height-at){Lt.bindFramebuffer(k.FRAMEBUFFER,Gt);const ne=L.textures[Jt],ce=ne.format,oe=ne.type;if(!Ct.textureFormatReadable(ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ct.textureTypeReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const be=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,be),k.bufferData(k.PIXEL_PACK_BUFFER,Ht.byteLength,k.STREAM_READ),L.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Jt),k.readPixels(et,dt,pt,at,Ft.convert(ce),Ft.convert(oe),0);const He=I!==null?zt.get(I).__webglFramebuffer:null;Lt.bindFramebuffer(k.FRAMEBUFFER,He);const $e=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await dT(k,$e,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,be),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Ht),k.deleteBuffer(be),k.deleteSync($e),Ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,et=null,dt=0){const pt=Math.pow(2,-dt),at=Math.floor(L.image.width*pt),Ht=Math.floor(L.image.height*pt),Zt=et!==null?et.x:0,Jt=et!==null?et.y:0;ee.setTexture2D(L,0),k.copyTexSubImage2D(k.TEXTURE_2D,dt,0,0,Zt,Jt,at,Ht),Lt.unbindTexture()};const Nr=k.createFramebuffer(),pf=k.createFramebuffer();this.copyTextureToTexture=function(L,et,dt=null,pt=null,at=0,Ht=null){Ht===null&&(at!==0?(Zl("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ht=at,at=0):Ht=0);let Zt,Jt,Gt,ne,ce,oe,be,He,$e;const Ie=L.isCompressedTexture?L.mipmaps[Ht]:L.image;if(dt!==null)Zt=dt.max.x-dt.min.x,Jt=dt.max.y-dt.min.y,Gt=dt.isBox3?dt.max.z-dt.min.z:1,ne=dt.min.x,ce=dt.min.y,oe=dt.isBox3?dt.min.z:0;else{const cn=Math.pow(2,-at);Zt=Math.floor(Ie.width*cn),Jt=Math.floor(Ie.height*cn),L.isDataArrayTexture?Gt=Ie.depth:L.isData3DTexture?Gt=Math.floor(Ie.depth*cn):Gt=1,ne=0,ce=0,oe=0}pt!==null?(be=pt.x,He=pt.y,$e=pt.z):(be=0,He=0,$e=0);const Le=Ft.convert(et.format),le=Ft.convert(et.type);let Be;et.isData3DTexture?(ee.setTexture3D(et,0),Be=k.TEXTURE_3D):et.isDataArrayTexture||et.isCompressedArrayTexture?(ee.setTexture2DArray(et,0),Be=k.TEXTURE_2D_ARRAY):(ee.setTexture2D(et,0),Be=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,et.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,et.unpackAlignment);const xe=k.getParameter(k.UNPACK_ROW_LENGTH),vn=k.getParameter(k.UNPACK_IMAGE_HEIGHT),si=k.getParameter(k.UNPACK_SKIP_PIXELS),Oe=k.getParameter(k.UNPACK_SKIP_ROWS),Ha=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Ie.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ie.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,ne),k.pixelStorei(k.UNPACK_SKIP_ROWS,ce),k.pixelStorei(k.UNPACK_SKIP_IMAGES,oe);const Ze=L.isDataArrayTexture||L.isData3DTexture,Gn=et.isDataArrayTexture||et.isData3DTexture;if(L.isDepthTexture){const cn=zt.get(L),an=zt.get(et),In=zt.get(cn.__renderTarget),ps=zt.get(an.__renderTarget);Lt.bindFramebuffer(k.READ_FRAMEBUFFER,In.__webglFramebuffer),Lt.bindFramebuffer(k.DRAW_FRAMEBUFFER,ps.__webglFramebuffer);for(let Yi=0;Yi<Gt;Yi++)Ze&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,zt.get(L).__webglTexture,at,oe+Yi),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,zt.get(et).__webglTexture,Ht,$e+Yi)),k.blitFramebuffer(ne,ce,Zt,Jt,be,He,Zt,Jt,k.DEPTH_BUFFER_BIT,k.NEAREST);Lt.bindFramebuffer(k.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(at!==0||L.isRenderTargetTexture||zt.has(L)){const cn=zt.get(L),an=zt.get(et);Lt.bindFramebuffer(k.READ_FRAMEBUFFER,Nr),Lt.bindFramebuffer(k.DRAW_FRAMEBUFFER,pf);for(let In=0;In<Gt;In++)Ze?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,cn.__webglTexture,at,oe+In):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,cn.__webglTexture,at),Gn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,an.__webglTexture,Ht,$e+In):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,an.__webglTexture,Ht),at!==0?k.blitFramebuffer(ne,ce,Zt,Jt,be,He,Zt,Jt,k.COLOR_BUFFER_BIT,k.NEAREST):Gn?k.copyTexSubImage3D(Be,Ht,be,He,$e+In,ne,ce,Zt,Jt):k.copyTexSubImage2D(Be,Ht,be,He,ne,ce,Zt,Jt);Lt.bindFramebuffer(k.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Gn?L.isDataTexture||L.isData3DTexture?k.texSubImage3D(Be,Ht,be,He,$e,Zt,Jt,Gt,Le,le,Ie.data):et.isCompressedArrayTexture?k.compressedTexSubImage3D(Be,Ht,be,He,$e,Zt,Jt,Gt,Le,Ie.data):k.texSubImage3D(Be,Ht,be,He,$e,Zt,Jt,Gt,Le,le,Ie):L.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Ht,be,He,Zt,Jt,Le,le,Ie.data):L.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Ht,be,He,Ie.width,Ie.height,Le,Ie.data):k.texSubImage2D(k.TEXTURE_2D,Ht,be,He,Zt,Jt,Le,le,Ie);k.pixelStorei(k.UNPACK_ROW_LENGTH,xe),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,vn),k.pixelStorei(k.UNPACK_SKIP_PIXELS,si),k.pixelStorei(k.UNPACK_SKIP_ROWS,Oe),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ha),Ht===0&&et.generateMipmaps&&k.generateMipmap(Be),Lt.unbindTexture()},this.initRenderTarget=function(L){zt.get(L).__webglFramebuffer===void 0&&ee.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?ee.setTextureCube(L,0):L.isData3DTexture?ee.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?ee.setTexture2DArray(L,0):ee.setTexture2D(L,0),Lt.unbindTexture()},this.resetState=function(){B=0,N=0,I=null,Lt.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ca}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorSpace=Pe._getDrawingBufferColorSpace(t),i.unpackColorSpace=Pe._getUnpackColorSpace()}}class kn{positions=[];normals=[];colors=[];uv=[];indices=[];color=new ye;face(t,i,r,l,c,f=0,d=0,p=1){const m=this.positions.length/3,_=i[0]-t[0],g=i[1]-t[1],v=i[2]-t[2],y=r[0]-t[0],T=r[1]-t[1],R=r[2]-t[2],E=g*R-v*T,x=v*y-_*R,O=_*T-g*y,z=Math.hypot(E,x,O)||1,{r:U,g:H,b:B}=this.color.set(c);for(const N of[t,i,r,l]){this.positions.push(...N),this.normals.push(E/z,x/z,O/z);const I=N===t||N===i?p:1;this.colors.push(U*I,H*I,B*I)}this.uv.push(0,0,f,0,f,d,0,d),this.indices.push(m,m+1,m+2,m,m+2,m+3)}plane(t,i,r,l,c,f,d=0){const p=Math.cos(d),m=Math.sin(d),_=(g,v)=>[t+g*l*p+v*c*m,i,r+v*c*p-g*l*m];this.face(_(-.5,.5),_(.5,.5),_(.5,-.5),_(-.5,-.5),f,1,1)}box(t,i,r,l,c,f,d,p=.85){const m=t-l/2,_=t+l/2,g=r-f/2,v=r+f/2,y=i+c;this.face([m,i,v],[_,i,v],[_,y,v],[m,y,v],d,0,0,p),this.face([_,i,v],[_,i,g],[_,y,g],[_,y,v],d,0,0,p),this.face([_,i,g],[m,i,g],[m,y,g],[_,y,g],d,0,0,p),this.face([m,i,g],[m,i,v],[m,y,v],[m,y,g],d,0,0,p),this.plane(t,y,r,l,f,d)}cylinder(t,i,r,l,c,f,d=10,p=l){const m=(_,g,v)=>[t+Math.cos(_*Math.PI*2/d)*g,v,r-Math.sin(_*Math.PI*2/d)*g];for(let _=0;_<d;_++){const g=m(_,p,i+c),v=m(_+1,p,i+c);this.face(m(_,l,i),m(_+1,l,i),v,g,f,0,0,.72),p&&this.face([t,i+c,r],g,v,[t,i+c,r],f)}}geometry(){const t=new xi;return t.setAttribute("position",new mn(this.positions,3)),t.setAttribute("normal",new mn(this.normals,3)),t.setAttribute("color",new mn(this.colors,3)),t.setAttribute("uv",new mn(this.uv,2)),t.setIndex(this.indices),t}mesh(t={},i=!1){const r=i?Er:Sm;return new An(this.geometry(),new r({vertexColors:!0,...t}))}}function Bl(s,t){const i=document.createElement("canvas");i.width=i.height=s,t(i.getContext("2d"),s);const r=new qT(i);return r.colorSpace=ii,r}function Mm(s){const t=new kn,i=2373193;function r(l,c){let f;for(const[d,p,m,_,g]of l){const v=[[-p,d,_-g],[-p+g,d,_],[p-g,d,_],[p,d,_-g],[p,d,m+g],[p-g,d,m],[-p+g,d,m],[-p,d,m+g]];if(f)for(let y=0;y<8;y++)t.face(f[y],f[(y+1)%8],v[(y+1)%8],v[y],c);f=v}for(let d=1;d<7;d++)t.face(f[0],f[d],f[d+1],f[d+1],c)}r([[.17,.91,-2.17,2.18,.23],[.5,1,-2.28,2.29,.25],[.93,.95,-2.22,2.13,.3],[1.03,.91,-2.16,1.45,.27]],s),r([[1,.93,-1.94,1.46,.22],[1.54,.76,-1.12,.57,.24]],i),r([[1.53,.78,-1.14,.61,.25],[1.6,.73,-1.06,.54,.22]],s),t.plane(0,1.61,-.3,1.25,1.3,i);for(const l of[-1,1]){for(const c of[-1.42,1.42])t.box(.91*l,0,c,.26,.65,.69,1975338),t.box(1.05*l,.13,c,.04,.4,.44,11385803);t.box(.55*l,.72,2.187,.59,.15,.105,16777215),t.box(.53*l,.74,-2.25,.61,.17,.13,16730425),t.box(.99*l,1,.74,.26,.13,.23,s),t.box(.85*l,1,-.28,.08,.56,.09,s)}return t.box(0,.32,2.26,1,.18,.08,i),t.mesh()}function g1(s,t,i=!1){const r=Bl(512,l=>{const c=(p,m,_,g,v)=>{l.fillStyle=v,l.fillRect(p,m,_,g)};c(0,0,512,512,i?"#000000":"#fafaf9");const f=[13,4,1,9][s],d=[16,10,2,8][s];for(let p=0;p<8;p++)for(let m=0;m<8;m++){const _=p*64+f,g=m*64+d,v=64-2*f,y=64-d*1.55;if(i){if(t()>(s===2?.29:.34))continue;const R=l.createLinearGradient(_,g,_,g+y),E=t()>.2;R.addColorStop(0,E?"#ffdc95":"#acdaff"),R.addColorStop(1,E?"#ec8038":"#5795cd"),l.globalAlpha=.58+.42*t(),c(_+1,g+4,v-2,y-5,R),l.globalAlpha=1,s!==2&&c(_+v/2-1,g,2,y,"#301c17"),t()<.4&&c(_,g,v,y*.3,"#090808");continue}c(_-2,g-2,v+4,y+4,"#dadcde");const T=l.createLinearGradient(_,g,_,g+y);T.addColorStop(0,s===2?"#7e95a6":"#788694"),T.addColorStop(1,s===2?"#c3dae3":"#b5c1c9"),c(_,g,v,y,T),c(_,g,v,4,"rgba(27,40,57,.21)"),t()<.42&&c(_,g,v,y*t(),"rgba(250,249,244,.55)"),s!==2&&c(_+v/2-1,g,2,y,"#dae0e3"),(s===1||s===3)&&c(_,g+y*.65,v,2,"#cfd9da"),s===0&&c(_-3,g+y,v+6,3,"#ffffff")}});return r.wrapS=r.wrapT=Gl,r.anisotropy=4,r}function QC(s){let t=45;const i=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,r=(q,A)=>q+(A-q)*i(),l=q=>q[Math.floor(i()*q.length)],c=new kn,f=new kn,d=new kn,p=[new kn,new kn,new kn,new kn],m=new kn,_=new kn,g=new kn,v=[],y=[],T=[],R=[],E=15132127,x=16448247,O=15921643,z=8491160,U=10199462,H=11257987,B=[8170586,10141542,7776106,7183956,11257701,9615720,6329703],N=.22,I=(q,A,b,P,j=.24)=>d.plane(q,j,A,b,P,16777215);function D(q,A,b=1){const P=b*r(.9,1.39),j=i()<.17,Q=(j?1.24:2.15)*P;c.box(q,N,A,.45,3.7*P,.45,8943200),y.push({x:q,y:P*4.3,z:A,r:Q,h:P*(j?4:r(1.9,2.8)),c:l(B)}),I(q,A,Q*3.2,Q*3.2,.31)}function C(q,A,b,P){const j=q+b*1.55,Q=A+P*1.55;c.box(q,.2,A,.26,.52,.26,z),c.box(q,.2,A,.14,5.55,.14,z),c.box(q+b*.83,5.65,A+P*.83,.17+Math.abs(b)*1.65,.13,.17+Math.abs(P)*1.65,z),c.box(j,5.67,Q,.58+Math.abs(b)*.56,.19,.58+Math.abs(P)*.56,z),m.box(j,5.48,Q,.55+Math.abs(b)*.47,.4,.55+Math.abs(P)*.47,16773053),v.push(j,5.96,Q),_.plane(j,.32,Q,20,20,16755544)}function G(q,A,b,P,j,Q,ot=N){const Nt=p[Q],vt=ot+j*3.1,It=l([16777215,16447214,16382455,15855594,15988215,15723747]),qt=q-b/2,Et=q+b/2,Ot=A-P/2,Bt=A+P/2,Ft=Q===2?Math.min(b,P)*.17:.28,Pt=[[qt,Ot+Ft],[qt,Bt-Ft],[qt+Ft,Bt],[Et-Ft,Bt],[Et,Bt-Ft],[Et,Ot+Ft],[Et-Ft,Ot],[qt+Ft,Ot]];for(let X=0;X<8;X++){const[Dt,kt]=Pt[X],[jt,Ut]=Pt[(X+1)%8],bt=Math.max(1,Math.round(Math.hypot(Dt-jt,kt-Ut)/2.75));Nt.face([Dt,ot,kt],[jt,ot,Ut],[jt,vt,Ut],[Dt,vt,kt],It,bt/8,j/8,.64);const $t=Math.floor(Dt*13+kt*5)/8,de=Math.floor(Dt*7-kt*9)/8;for(let Ue=Nt.uv.length-8;Ue<Nt.uv.length;Ue+=2)Nt.uv[Ue]+=$t,Nt.uv[Ue+1]+=de;c.face([q,vt,A],[Dt,vt,kt],[jt,vt,Ut],[jt,vt,Ut],14080214)}if(ot===N&&(I(q,A,b*1.65,P*1.65),Q!==2&&(c.box(q,3.18,A,b+.85,.36,P+.85,x),i()<.5&&c.box(q,2.72,Bt+.59,b*.54,.26,1.3,l([6321536,13014384,6395023,x])))),Q===2)for(let X=3.1;X<=j*3.1+.1;X+=6.2)for(let Dt=0;Dt<8;Dt++){const[kt,jt]=Pt[Dt],[Ut,bt]=Pt[(Dt+1)%8],$t=ot+X;c.face([kt,$t-.45,jt],[Ut,$t-.45,bt],[Ut,$t,bt],[kt,$t,jt],x)}else{if(Q===1)for(let X=6.2;X<j*3.1-.1;X+=6.2)c.box(q,X+ot-.15,A,b+.54,.31,P+.54,It);if(Q===3)for(let X=qt+.1;X<=Et;X+=b/Math.round(b/3.5))c.box(X,ot,A,.46,vt-ot,P+.48,x);c.box(q,vt,A,b+.48,.38,P+.48,x),c.plane(q,vt+.4,A,b-1,P-1,13816783);for(const X of[-1,1])c.box(q,vt+.38,A+X*(P-.32)/2,b,.46,.36,x),c.box(q+X*(b-.32)/2,vt+.38,A,.36,.46,P,x)}if(j>=8&&ot===N){G(q,A,b*.72,P*.73,2,2,vt+.42);return}const ae=vt+.41;c.box(q-b*.18,ae,A-P*.14,b*.32,1.54,P*.36,15395816),c.box(q-b*.18,ae+1.54,A-P*.14,b*.33,.13,P*.37,x),i()<.24&&c.cylinder(q-b*.2,ae+1.6,A-P*.14,1.46,2.2,11844023);for(let X=0;X<Math.floor(P/7);X++){const Dt=A-P*.21+X*2.35;c.box(q+b*.2,ae,Dt,2.4,.83,2,15987693),c.cylinder(q+b*.2,ae+.84,Dt,.68,.06,10068647,8)}i()<.52&&c.box(q,ae,A+P*.3,b*.45,.4,1,16316661)}function nt(q,A,b,P){for(let Q=0;Q<20;Q++){const ot=Q*Math.PI*2/20,Nt=ot+Math.PI*2/20,vt=q+Math.cos(ot)*P,It=A-Math.sin(ot)*P,qt=q+Math.cos(Nt)*P,Et=A-Math.sin(Nt)*P;p[2].face([vt,.2,It],[qt,.2,Et],[qt,b,Et],[vt,b,It],13559281,.25,Math.round(b/3)/8,.5);for(let Ot=p[2].uv.length-8;Ot<p[2].uv.length;Ot+=2)p[2].uv[Ot]+=Q/4;c.box(vt,.2,It,.34,b,.34,x)}for(let Q=0;Q<=b;Q+=6)c.cylinder(q,Q+.2,A,P+.4,.44,x,20);c.cylinder(q,b+.6,A,P-1,.24,14080214,20),c.cylinder(q,b+.8,A,P*.65,2.5,E,20),c.cylinder(q,b+3.3,A,P*.68,.28,x,20),c.cylinder(q,b+3.5,A,P*.37,.15,z,20),c.cylinder(q,b+3.6,A,.33,7,x,6,.08),m.cylinder(q,b+10.6,A,.24,.45,16736578,8),I(q,A,3.5*P,3.5*P)}function mt(q,A,b){b?(nt(q-4,A,42,10.7),nt(q+9,A+9,18,6.3),nt(q+8,A-10,24,6.2)):(G(q,A,30,28,2,1),G(q-6,A-4,14,18,13,2,6.9),G(q+7,A,11,21,9,3,6.9),G(q-4,A+9,17,7,5,0,6.9),c.box(q-6,47.7,A-4,9,2,10,x),c.cylinder(q-6,49.7,A-4,.48,9,z,6,.11));for(let P=-2;P<=2;P++)D(q+P*7,A+17),D(q-17,A+P*7)}function _t(q,A){c.plane(q,.25,A,35,35,H);for(const b of[-Math.PI/4,Math.PI/4])c.plane(q,.265,A,48,2,16117721,b);if(q===-25&&A===25)c.cylinder(q,.27,A,8,.06,E,24),c.cylinder(q,.33,A,5.8,.54,x,24),c.cylinder(q,.88,A,5.2,.06,7653081,24),_.plane(q,.96,A,13,13,3733759),c.cylinder(q,.94,A,1.3,1.4,x,12,.64),c.cylinder(q,2.34,A,1.75,.45,x,16,2);else if(q>80||A>100){c.plane(q,.28,A,31,32,H);for(const b of[-1,1]){const P=q+b*7;c.plane(P,.29,A,13.5,27,5283467),c.plane(P,.3,A,10,22,7450820);for(const j of[-1,1]){for(const Q of[4,5])c.plane(P+Q*j,.32,A,.17,22,x);c.plane(P,.32,A+11*j,10,.16,x),c.plane(P,.32,A+6*j,8,.15,x)}c.plane(P,.32,A,.17,12,x),c.box(P,.32,A,11,1,.12,x)}}else{c.plane(q,.28,A,27,27,H);for(const[b,P,j]of[[-3,2,7],[3,-3,6],[6,3,4]])c.cylinder(q+b,.29,A+P,j+.5,.1,E,15),c.cylinder(q+b,.39,A+P,j,.09,7783885,15);for(const b of[-1,1])D(q-9,A+b*8,1.3),D(q+b*8,A+9,1.2);c.box(q-2,.5,A,2,.43,14,13014384)}for(let b=0;b<4;b++){const P=b%2===0?1:-1;for(let j=-2;j<=2;j++){const Q=j*4.2,ot=P*r(12,16);D(q+(b<2?Q:ot),A+(b<2?ot:Q),r(1,1.42))}c.box(q+(b<2?0:P*8),.3,A+(b<2?P*8:0),b<2?3:1,.6,b<2?1:3,12292714)}}function lt(q){const[A,b]=vi(q),P=q.dz;c.plane(A,.26,b,15,11,12240070);for(let j=0;j<4;j++){const Q=A+(j-1.5)*3.45;c.plane(Q,.275,b+P,3.19,5.5,8636081),c.box(Q,.28,b+P*4.4,1.22,2.32,.64,x),c.box(Q,1.1,b+P*4.4,.86,1.22,.68,2505031),c.box(Q,2.32,b+P*4.4,1,.17,.73,65434)}for(const j of[-1,1])c.box(A+j*5,.26,b+P*5,.35,4,.36,z);c.box(A,4.26,b+P*4.3,15,.43,3.6,3560556),c.box(A,4.7,b+P*4.3,15,.22,3.6,16777215);for(let j=-3;j<=3;j++)c.plane(A+j*2,4.93,b+P*4.3,1.9,2.96,4486830);c.plane(A,.265,b-P*6,5,3,12240070)}f.plane(0,-2.1,0,1e3,1e3,6340304);for(const q of[-353,503])f.plane(q,0,0,820,1300,U);for(const q of[-1,1]){const A=75+q*15.5;c.box(A,-2.1,0,5,2.31,1250,E),c.box(A-q*2.3,.21,0,.42,.44,1250,x);for(let b=-12;b<=12;b++){const P=b*20;C(A-q*1.84,P,0,1);const j=A-q*4;_.plane(j,-2.025,P,15,8,11826759);for(let Q=0;Q<21;Q++){const ot=Q*.32,Nt=Math.sin(Q*12.35+P),vt=.5+Math.sin(Q*38.7+P)*.28,It=new ye(16759141).multiplyScalar((1-Q/21)*vt);g.plane(j-q*ot,-1.99,P+1+Nt,.17,.45+vt*1.6,It)}}for(let b=-46;b<46;b++)Math.abs(b*6%100)<41&&D(A+q*.8,b*6,.82)}for(let q=0;q<550;q++)f.plane(r(62,88),-2.06,r(-290,290),r(.08,.3),r(1,5),l([10345958,11395821,7915737]));const Y=16382188;for(let q=-6;q<=6;q++){const A=q*50;if(Ul(q)){c.box(75,-.94,A,40,.93,13.6,12172738),f.plane(75,.005,A,40,10,U);for(const b of[-1,1]){c.box(75,0,A+b*5.88,40,.21,1.82,E),c.box(75,.21,A+b*6.68,40,.54,.28,x);for(const P of[-10,10])C(75+P,A+b*5.73,0,-b);m.box(75,.15,A+b*6.86,38,.12,.08,16762233),_.plane(75,-2.04,A+b*7.6,36,7,16744757);for(let P=-1;P<=1;P++)c.box(75+12*P,-2.1,A,.9,1.4,12,z)}}for(let b=-6;b<=6;b++){const P=q*50,j=b*50,Q=q!==1||Ul(b),ot=q!==2||Ul(b);for(let Bt=-4;Bt<=4;Bt++)Q&&f.plane(P+25+Bt*3.88,.034,j,2,.18,Y),f.plane(P,.031,j+25+Bt*3.88,.18,2,Y);for(const Bt of[-1,1])if(Q&&f.plane(P+25,.027,j+Bt*4.55,39,.13,Y),f.plane(P+Bt*4.55,.026,j+25,.13,39,Y),!(Math.abs(q)>4||Math.abs(b)>4))for(let Ft=-4;Ft<=4;Ft++)(Bt>0?Q:ot)&&f.plane(P+Bt*6.16,.03,j+Ft*.95,2,.48,Y),f.plane(P+Ft*.95,.03,j+Bt*6.16,.48,2,Y);if(q===1)continue;const Nt=P+25,vt=j+25;c.box(Nt,0,vt,40,N,40,O),c.plane(Nt,.225,vt,39,39,E);for(const Bt of[-1,1])C(Nt+Bt*18.94,vt-Bt*11,Bt,0),C(Nt-Bt*11,vt-Bt*18.94,0,-Bt);if(Math.abs(q+.5)>4.5||Math.abs(b+.5)>4.5){const Bt=r(7,30),Ft=t;for(const Pt of[-1,1]){G(Nt+Pt*8,vt,14,26,Math.ceil(Bt/4)+(Pt>0?1:0),0);for(const ae of[-1,1])D(Nt+Pt*13,vt+ae*16)}t=Ft;continue}const It=Wi.find(Bt=>{const[Ft,Pt]=vi(Bt);return Math.abs(Nt-Ft)<24&&Math.abs(vt-Pt)<24});if(["-1,0","0,-2","-3,-2","2,1","-2,2","0,3"].includes([q,b].join())){_t(Nt,vt);continue}if(q===-1&&b===-1||q===0&&b===2||q===2&&b===-3||q===-3&&b===1){mt(Nt,vt,q===-1||q===2);continue}const qt=["-1,1","0,0","0,-1","1,-1","-1,2"].includes([q,b].join()),Et=!It&&!qt&&i()<.36,Ot=Et?1:2;for(let Bt=0;Bt<2;Bt++)for(let Ft=0;Ft<Ot;Ft++){const Pt=Nt+(Bt-.5)*16.7,ae=Et?vt:vt+(Ft-.5)*16.7;if(It&&Math.abs(Pt-vi(It)[0])<12&&Math.abs(ae-vi(It)[1])<12){lt(It);continue}const X=l([0,1,2,3]),Dt=l(qt?[1,2,2,3]:Et?[5,7,9,10]:[2,3,4,5,5,6,7]);G(Pt,ae,r(12,16),Et?r(24,31):r(12,16),Dt,X)}for(const Bt of[-1,1])for(let Ft=-1;Ft<=1;Ft++){const Pt=Nt+Ft*13,ae=vt+Bt*17.8;(!It||Math.abs(vi(It)[0]-Pt)>5||Math.abs(vi(It)[1]-ae)>10)&&D(Pt,ae,1.02),!It&&i()<.84&&D(Nt+Bt*17.8,vt+Ft*10,.98)}}}const ct=t;for(let q=-10;q<=10;q++)for(let A=-10;A<=10;A++){if(Math.abs(q)<=6&&Math.abs(A)<=6||q===1)continue;const b=q*50+25,P=A*50+25;c.box(b,0,P,40,.22,40,O);for(const j of[-1,1]){const Q=r(6,29);c.box(b+j*8,.22,P,14,Q,30,E),c.box(b+j*8,Q+.22,P,10,1.8,14,x)}}t=ct;const Z=(q,A=!0)=>(q.castShadow=A,q.receiveShadow=!0,s.add(q),q);Z(f.mesh(),!1),Z(c.mesh());const Tt=p.map((q,A)=>Z(q.mesh({map:g1(A,i),polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}))),Rt=t;Tt.forEach((q,A)=>{q.material.emissiveMap=g1(A,i,!0),q.material.emissive.set(16777215),q.material.emissiveIntensity=0}),t=Rt;const Wt=new Pa;s.add(Wt);const se=Bl(128,q=>{const A=q.createRadialGradient(64,64,0,64,64,64);for(const[b,P]of[[0,1],[.15,.86],[.35,.5],[.68,.12],[1,0]])A.addColorStop(b,"rgba(255,255,255,"+P+")");q.fillStyle=A,q.fillRect(0,0,128,128)}),ue={transparent:!0,blending:Up,depthWrite:!1,fog:!1};Wt.add(m.mesh({fog:!1},!0));const V=g.mesh({...ue,opacity:.86},!0);V.layers.set(1),s.add(V);const gt=_.mesh({...ue,map:se},!0);Wt.add(gt);const it=Bl(128,q=>{const A=q.createRadialGradient(64,64,0,64,64,64);A.addColorStop(0,"#fffefa"),A.addColorStop(.095,"#fff4b8"),A.addColorStop(.18,"rgba(255,192,88,.83)"),A.addColorStop(.43,"rgba(255,144,48,.22)"),A.addColorStop(1,"rgba(255,120,40,0)"),q.fillStyle=A,q.fillRect(0,0,128,128)}),ut=new xi;ut.setAttribute("position",new mn(v,3));const rt=new XT(ut,new Ax({...ue,map:it,sizeAttenuation:!1}));rt.onBeforeRender=(q,A,b)=>{const P=q.getRenderTarget()?.height??q.domElement.clientHeight;rt.material.size=7.1*P/(b.top-b.bottom)},Wt.add(rt);const Mt=Bl(128,(q,A)=>{const b=q.createRadialGradient(64,64,4,64,64,64);b.addColorStop(0,"rgba(26,42,61,.42)"),b.addColorStop(.48,"rgba(26,42,61,.24)"),b.addColorStop(1,"rgba(26,42,61,0)"),q.fillStyle=b,q.fillRect(0,0,A,A)});s.add(d.mesh({map:Mt,transparent:!0,depthWrite:!1},!0));const wt=new Vu(new Wm(1,0),new Sm({flatShading:!0}),y.length),St=new yn;y.forEach(({x:q,y:A,z:b,r:P,h:j,c:Q},ot)=>{St.position.set(q,A,b),St.scale.set(P,j,P),St.rotation.set(r(-.24,.24),r(0,6),r(-.22,.22)),St.updateMatrix(),wt.setMatrixAt(ot,St.matrix),wt.setColorAt(ot,new ye(Q))}),Z(wt);for(let q=0;q<4;q++){const A=new kn;A.box(0,0,0,2.65,.82,7.6,x),A.box(0,.82,-.37,2.3,.86,3.63,6321793),A.box(0,1.68,-.37,2.57,.24,3.83,x),A.plane(0,.04,-7,2.3,6,12774896);const b=Z(A.mesh(),!1);b.layers.set(1),b.position.set(q%2?69:81,-2,q*103),R.push(b)}const Qt=[16776954,16185077,5595499,8754590,16104016,12505307,15039073],k=new Vu(Mm(x).geometry,new Sm({vertexColors:!0}),80);for(let q=0;q<k.count;q++){const A=q%9-4,b=q%2===0,P=q%4<2?-1:1,j=l(Qt);T.push({lane:A,side:P,across:b,offset:r(0,490),speed:r(4,8)}),k.setColorAt(q,new ye(j))}Z(k,!1),k.layers.set(1);const At=new Vu(k.geometry,k.material,20);At.layers.set(1),At.frustumCulled=!1,k.frustumCulled=!1,s.add(At);const Vt=new kn;for(const q of[-1,1])Vt.box(.54*q,.72,2.21,.62,.22,.19,16775371),Vt.box(.54*q,.72,-2.27,.62,.21,.19,16729122);const Ct=new kn;Ct.plane(0,.09,4.3,4.5,8,16770991),Ct.plane(0,.08,-2.7,3.3,3.5,16724e3);const Lt=new Pa;for(const q of[Vt.mesh({fog:!1},!0),Ct.mesh({...ue,map:se,opacity:.42},!0)]){const A=new Vu(q.geometry,q.material,k.count);A.instanceMatrix=k.instanceMatrix,A.frustumCulled=!1,A.layers.set(1),Lt.add(A)}s.add(Lt);function Yt(q){const A=q>0;gt.material.opacity=.57*q,rt.material.opacity=Math.sqrt(q),Wt.visible=Lt.visible=V.visible=A;for(const b of Tt)b.material.emissiveIntensity=.93*q}let zt,ee=[];function Me(q,A){V.position.z=.16*Math.sin(q*2.8),V.material.opacity=.78+.14*Math.sin(q*3.1),A.closed!==zt&&(zt=A.closed,ee=[...zt].map(P=>P.split("|").map(j=>j.split(",").map(Number))));let b=0;for(const P of A.stations){const[j,Q]=vi(P);P.ports.forEach((ot,Nt)=>{!ot||ot===A.car||A.phase==="done"&&A.trip.station===P&&Nt===A.car.port||(St.position.set(j+(Nt-1.5)*3.45,.29,Q+P.dz),St.rotation.set(0,P.dz>0?0:Math.PI,0),St.scale.setScalar(.97),St.updateMatrix(),At.setMatrixAt(b,St.matrix),At.setColorAt(b++,new ye(Qt[Number(ot.id.slice(3))%Qt.length])))})}At.count=b,At.instanceMatrix.needsUpdate=!0,At.instanceColor&&(At.instanceColor.needsUpdate=!0),T.forEach(({lane:P,side:j,across:Q,offset:ot,speed:Nt},vt)=>{const It=((q*Nt+ot)%500-250)*j,qt=P*50+(Q?-1:1)*j*2.55,Ot=ee.some(([[Bt,Ft],[Pt,ae]])=>Q?Ft===ae&&Ft===P:Bt===Pt&&Bt===P)||Q&&!Ul(P)&&It>53&&It<97;St.position.set(Q?It:qt,Ot?-6:.06,Q?qt:It),St.rotation.set(0,Q?j*Math.PI/2:j<0?Math.PI:0,0),St.scale.setScalar(.92),St.updateMatrix(),k.setMatrixAt(vt,St.matrix)}),k.instanceMatrix.needsUpdate=!0,R.forEach((P,j)=>P.position.z=(q*2.4+103*j)%400-200)}return{animateTraffic:Me,setStreetLighting:Yt}}const yr=yo.clamp,Ln=(s,t=.4)=>new tt(s[0],t,s[1]),bp=1201663;function JC(s,t){const i=s.nodes.map(v=>Ln(ni(v))),r=[...s.times],l=Ln(vi(s.station)),c=new tt(l.x,.4,i.at(-1).z);i.length>1&&i.at(-2).distanceTo(c)<50?(i.pop(),i.push(c)):(i.push(c),r.push(s.minutes-.4)),i.push(l),r.push(s.minutes);const f=new s2,d=[0];let p=i[0];for(let v=1;v<i.length-1;v++){const y=i[v],T=y.clone().lerp(i[v-1],5/y.distanceTo(i[v-1])),R=y.clone().lerp(i[v+1],5/y.distanceTo(i[v+1]));f.add(new xm(p,T));const E=new Cx(T,y,R);f.add(E),d.push(f.getLength()-E.getLength()/2),p=R}f.add(new xm(p,l)),d.push(f.getLength());const m=i.slice(1).map((v,y)=>{const T=y+1<s.nodes.length?t.filter(E=>E.nodes[y+1]===s.nodes[y+1]):[s],R=Math.min(3.65,9/T.length);return{offset:(T.indexOf(s)-(T.length-1)/2)*R,width:R-.35}}),_=f.getLength();function g(v){const y=Math.max(0,d.findIndex(N=>N>=v)-1),T=m[y]||m.at(-1),R=f.getPoint(v/_),E=f.getTangent(v/_),x=new tt(E.z,0,-E.x),O=v-d[y]<d[y+1]-v,z=O?y:y+1,U=m[O?y-1:y+1]||{offset:0,width:T.width},H=(1-yo.smoothstep(Math.abs(v-d[z]),0,9))*(z===0?1:.5),B=yo.lerp(T.width,U.width,H);return R.addScaledVector(x,yo.lerp(T.offset,U.offset,H)),{p:R,side:x,width:B,tangent:E}}return{length:_,sample:g,at(v){const y=yr(v,0,s.minutes),T=Math.max(1,r.findIndex(E=>E>=y)),R=(y-r[T-1])/(r[T]-r[T-1]);return g(yo.lerp(d[T-1],d[T],R))}}}function $C(s,t){const i=new xi,r=[],l=[],c=[],f=Math.ceil(s.length*1.5);for(let d=0;d<=f;d++){const p=s.length*(d/f),{p:m,side:_,width:g}=s.sample(p);for(const y of[-1,1])r.push(...m.clone().addScaledVector(_,y*g*t/2).toArray()),l.push((1+y)*.5,p/15);const v=d*2;d<f&&c.push(v,v+1,v+2,v+1,v+3,v+2)}return i.setAttribute("position",new mn(r,3)),i.setAttribute("uv",new mn(l,2)),i.setIndex(c),i}function t3(s){const t=[];return{reset(i){for(const{line:l}of t)s.remove(l),l.geometry.dispose(),l.material.dispose();if(t.length=0,!i)return;const r=i.exploration.at(-1)?.cost||1;for(const l of i.exploration){const c=Ln(ni(l.from)),f=Ln(ni(l.to)),d=new Er({color:2456319,transparent:!0,depthWrite:!1}),p=new An(new Lo(1.7,1),d);p.rotation.order="YXZ",p.rotation.x=-Math.PI/2,p.rotation.y=Math.atan2(f.x-c.x,f.z-c.z),p.layers.set(1),t.push({line:p,a:c,b:f,delay:l.cost/r*.64}),s.add(p)}},animate(i){for(const{line:r,a:l,b:c,delay:f}of t){const d=i-f;if(r.visible=d>0&&d<.75,!r.visible)continue;const p=Math.min(d*5,1);r.scale.y=50*p,r.position.lerpVectors(l,c,p*.5),r.material.opacity=.8*(1-d/.75)}}}}function e3(s){const t=t3(s),i=Bl(128,x=>{x.strokeStyle="white",x.lineCap="round",x.lineJoin="round",x.lineWidth=28,x.beginPath(),x.scale(1,.22),x.translate(0,227),x.moveTo(17,93),x.lineTo(64,40),x.lineTo(111,93),x.stroke()});i.anisotropy=8,i.wrapT=Gl;let r=[],l=!0;function c(x,O){const z=x===O.trip,U=JC(x,O.options),H=new Pa;s.add(H);const B=[];function N(G,nt,mt,_t={}){const lt=new Er({color:mt,side:sa,transparent:!0,depthWrite:!1,..._t}),Y=new An($C(U,G),lt);Y.renderOrder=(z?7:2)+B.length,Y.position.y=nt,B.push(Y),H.add(Y)}N(1.19,0,16777215),N(1,.04,x.color),N(.84,.08,16777215,{map:i}),N(.94,.12,x.color,{depthTest:!1});let I,D;if(!z){I=Mm(x.color),I.material.transparent=!0,I.material.opacity=.68,I.material.depthWrite=!1,I.material.emissive.set(x.color),I.material.emissiveIntensity=.105,I.renderOrder=15,I.scale.setScalar(1.74),H.add(I),D=new An(new cf(4.8,5.9,36),new Er({color:x.color,transparent:!0,depthTest:!1,depthWrite:!1,opacity:.95})),D.rotation.x=-Math.PI/2,D.renderOrder=14,H.add(D);const G=new An(I.geometry,new Er({color:x.color,transparent:!0,opacity:.08,depthWrite:!1,depthTest:!1}));G.renderOrder=16,I.add(G)}H.traverse(G=>G.layers.set(1));let C=1;return{group:H,update(G,nt){const mt=O.phase==="ready"?0:O.time-O.departure,_t=U.at(mt),lt=!z&&O.phase!=="ready";return C=yo.damp(C,lt?.31:1,6,nt),B.forEach((Y,ct)=>{const Z=Y.geometry.index.count;Y.geometry.setDrawRange(0,6*Math.ceil(Z*G/6)),Y.material.opacity=C*[.85,1,.92,.23][ct]}),I&&(I.visible=O.phase!=="ready",I.position.copy(_t.p),I.position.y=.69,D.position.copy(I.position),D.visible=I.visible&&mt<x.minutes,I.rotation.y=Math.atan2(_t.tangent.x,_t.tangent.z),I.scale.setScalar(mt>=x.minutes?1.18:1.74)),_t}}}const f=Mm(17129);f.scale.setScalar(1.8),s.add(f);const d=new kn;for(const x of[-1,1])d.box(x*.54,.75,2.21,.63,.18,.2,15203071),d.box(x*.54,.76,-2.25,.62,.18,.16,16730418);const p=d.mesh({},!0);f.add(p);function m(x,O,z,U=1){const H=new An(new cf(x,O,64),new Er({color:z,transparent:!0,opacity:U,depthWrite:!1}));return H.rotation.x=-Math.PI/2,s.add(H),H.renderOrder=7,H}const _=m(0,7.4,bp,.28),g=m(6.9,7.3,bp),v=m(5.6,6.1,16777215);let y,T=0,R=0,E=0;return{car:f,show(x){x&&!l&&(T=0),l=x},update(x,O,z){const U=x.trip;if(y!==x.options){E=y?0:2,t.reset(y?U:null),y=x.options,T=0;for(const{group:D}of r)s.remove(D),D.traverse(C=>{C.geometry?.dispose(),C.material?.dispose()});r=x.options.map(D=>c(D,x))}E+=z,t.animate(l?E:9),U?((E>.47||x.running)&&(T=Math.min(1,T+z)),i.offset.y=-O*.43,r.forEach((D,C)=>{D.group.visible=l;const{p:G,tangent:nt}=D.update(1-(1-T)**3,z);x.options[C]===U&&(f.position.copy(G),f.rotation.y=Math.atan2(nt.x,nt.z))})):f.position.copy(Ln(ni(x.origin))),p.visible=(x.light==="Evening"||x.light==="Sunset")&&x.phase==="driving";const H=x.phase==="charging"||x.phase==="done";R=H?Math.min(1,R+z*1.2):0;const B=U?.station.dz;if(H){const D=(x.car.port-1.5)*3.45,C=R*R*(3-2*R);f.position.x+=D*C,f.position.z+=B*C,f.rotation.y=(B>0?0:Math.PI)+Math.sin(R*Math.PI)*B*Math.sign(D)*.5}else x.phase==="waiting"&&(f.position.z-=B*4.5);f.scale.setScalar(1.8-.66*yr((x.progress-.94)/.06,0,1)),f.position.y=.65-.34*R;const N=H?312971:bp;_.material.color.set(N),g.material.color.set(N);const I=O*.72%1;for(const D of[g,_,v])D.position.copy(f.position);g.scale.setScalar(1+I*.66),g.material.opacity=(1-I)*.88,v.position.y+=.01}}}function n3(s,t,i){const r=new Ar(1,1,{samples:4,depthTexture:new Xm(1,1),colorSpace:ii}),l=new An(new Lo(2,2),new Ba({uniforms:{base:{value:r.texture},depth:{value:r.depthTexture}},vertexShader:`
      varying vec2 screen;
      void main() {
        screen=uv;
        gl_Position=vec4(position.xy,0.,1.);
      }`,fragmentShader:`
      varying vec2 screen;
      uniform sampler2D base;
      uniform sampler2D depth;
      void main() {
        gl_FragColor=texture2D(base,screen);
        gl_FragDepth=texture2D(depth,screen).r;
        #include <colorspace_fragment>
      }`}));l.frustumCulled=!1,l.renderOrder=-10,l.layers.set(1),t.add(l);let c=!1;return{invalidate(){c=!1},render(f){l.visible=!1;const{width:d,height:p}=s.domElement;f?((!c||d!==r.width||p!==r.height)&&(r.setSize(d,p),i.layers.set(0),s.setRenderTarget(r),s.render(t,i),s.setRenderTarget(null),c=!0),i.layers.set(1),l.visible=!0):(c=!1,i.layers.enableAll()),s.render(t,i)},dispose(){r.dispose()}}}function i3(s,t,i,r){const l=new KC({antialias:!0,alpha:!1,powerPreference:"high-performance"});l.shadowMap.enabled=!0,l.shadowMap.type=rx,l.shadowMap.autoUpdate=!1,l.shadowMap.needsUpdate=!0;const c=l.domElement;s.prepend(c);const f=new BT;f.background=new ye(14805228),f.fog=new Vm(15857404,452,710);const d=new jm(-1,1,1,-1,1,1e3),p=new c2(14280703,16377041,1.58),m=new h2,_={Morning:[-186,172,84,16772046,2.56,1.6],Noon:[-70,250,70,16775923,1.94,1.85],Evening:[-190,85,-120,16750204,.55,.76],Sunset:[214,96,42,16755811,3.42,1.48]};let g;m.castShadow=!0,Object.assign(m.shadow.camera,{left:-293,right:293,top:293,bottom:-293,near:.1,far:620}),m.shadow.mapSize.set(4096,4096),m.shadow.bias=-16e-5,m.shadow.normalBias=.08,f.add(p,m);const{animateTraffic:v,setStreetLighting:y}=QC(f),T=new Pa;f.add(T);const R=e3(T);T.traverse(At=>At.layers.set(1)),p.layers.enable(1),m.layers.enable(1);const E=n3(l,f,d),x=Wi.map(At=>({el:s.querySelector("#pin-"+At.id),pos:Ln(vi(At),2)})),O=s.querySelector("#carpin"),z=document.querySelector("#compass"),U=new Pa;f.add(U);function H(At){for(const Vt of[...U.children])U.remove(Vt),Vt.geometry.dispose(),Vt.material.dispose();for(const Vt of At){const[Ct,Lt]=Vt.split("|").map(ni),Yt=new kn;Yt.box(0,.1,0,9,1.1,.9,15680302);for(let ee=-4;ee<=4;ee+=2)Yt.box(ee,.14,0,.95,1.14,1,16776186);const zt=Yt.mesh();zt.position.set((Ct[0]+Lt[0])/2,0,(Ct[1]+Lt[1])/2),Ct[1]===Lt[1]&&(zt.rotation.y=Math.PI/2),zt.layers.set(1),U.add(zt)}}const B={x:0,z:0,yaw:.47,pitch:.7,zoom:1},N={...B},I={...B,zoom:.91};let D,C,G=!1,nt=0,mt=()=>({left:0,right:0,top:0,bottom:0}),_t={width:1,height:1};function lt(){D=s.clientWidth,C=s.clientHeight;const At=D<760,{left:Vt,right:Ct,top:Lt,bottom:Yt}=mt(D,C);_t={width:D-Vt-Ct,height:C-Lt-Yt},N.ox=(Vt-Ct)/2,N.oy=(Lt-Yt)/2,N.span=Math.max(229,319*C/_t.width),At?(N.span=Math.max(328*C/D,280),B.yaw=.16,B.pitch=.87):(B.yaw=.47,B.pitch=.7);const zt=Math.min(devicePixelRatio,1.65,Math.sqrt(32e5/(D*C)));l.setPixelRatio(zt),l.setSize(D,C),nt++}const Y=new ResizeObserver(lt);Y.observe(s),lt(),Object.assign(N,B),Object.assign(I,N,{zoom:.91});function ct(At,Vt,Ct){G=!1,Object.assign(N,{x:At,z:Vt,zoom:Ct})}function Z(){G=!1,Object.assign(N,B)}function Tt(At){N.zoom=yr(N.zoom*At,.66,3.6)}function Rt(At,Vt=!1){Z(),Vt&&(N.pitch=1.13,N.yaw=.06);const Ct=Math.cos(N.yaw),Lt=Math.sin(N.yaw),Yt=At.map(Nt=>Nt.x*Ct-Nt.z*Lt),zt=At.map(Nt=>Nt.x*Lt+Nt.z*Ct),ee=(Math.min(...Yt)+Math.max(...Yt))/2,Me=(Math.min(...zt)+Math.max(...zt))/2,q=Math.max(...Yt)-Math.min(...Yt),A=(Math.max(...zt)-Math.min(...zt))*Math.sin(N.pitch),b=D<760,P=Math.max(180,_t.width-(Vt?90:b?96:190)),j=Math.max(120,_t.height-(Vt?70:130)),Q=Math.min(P/Math.max(q,1),j/Math.max(A,1))*N.span/C,ot=yr(Q,.34,1.68);ct(ee*Ct+Me*Lt,Me*Ct-ee*Lt,ot)}function Wt(At){const Vt=t.current.options;if(!At)return ct(...ni(t.current.origin),1);Rt(Vt.flatMap(Ct=>[...Ct.nodes.map(Lt=>Ln(ni(Lt))),Ln(vi(Ct.station))]))}function se(){Rt(Object.keys(Kl).map(At=>Ln(ni(At))),!0)}const ue=new Map;c.oncontextmenu=At=>At.preventDefault(),c.onpointerdown=At=>{c.setPointerCapture(At.pointerId),ue.set(At.pointerId,[At.clientX,At.clientY])},c.onlostpointercapture=At=>ue.delete(At.pointerId),c.onpointermove=At=>{const Vt=ue.get(At.pointerId);if(!Vt)return;const Ct=At.clientX-Vt[0],Lt=At.clientY-Vt[1];if(ue.size>1){const Yt=[...ue.values()].find(ee=>ee!==Vt),zt=Math.hypot(Vt[0]-Yt[0],Vt[1]-Yt[1]);zt>3&&Tt(Math.hypot(At.clientX-Yt[0],At.clientY-Yt[1])/zt),N.yaw-=Ct*.003}else if(At.buttons===2||At.shiftKey)N.yaw-=Ct*.006,N.pitch=yr(N.pitch+Lt*.005,.38,1.46);else{G=!1;const Yt=I.span/(C*I.zoom),zt=Ct*Yt,ee=Lt*Yt/Math.sin(I.pitch),Me=Math.cos(I.yaw),q=Math.sin(I.yaw);N.x=yr(N.x-zt*Me-ee*q,-112,112),N.z=yr(N.z+zt*q-ee*Me,-112,112)}ue.set(At.pointerId,[At.clientX,At.clientY])},c.onwheel=At=>{At.preventDefault(),Tt(Math.exp(-At.deltaY*.0013))};const V=new tt;function gt(At,Vt){V.copy(Vt).project(d),At.style.visibility=Math.abs(V.x)>1||Math.abs(V.y)>1.2?"hidden":"",At.style.transform="translate3d("+((1+V.x)*D/2).toFixed(1)+"px,"+((1-V.y)*C/2).toFixed(1)+"px,0)"}function it(){for(const At of s.querySelectorAll("[data-at]")){if(At.stamp===nt)continue;const Vt=At.dataset.at.split("|").map(Ct=>Ln(ni(Ct),1));gt(At,Vt.length>1?Vt[0].lerp(Vt[1],.5):Vt[0]),At.stamp=nt}for(const At of s.querySelectorAll("[data-edge]"))At.stamp!==nt&&(At.dataset.edge.split("|").forEach((Vt,Ct)=>{V.copy(Ln(ni(Vt),1)).project(d),At.setAttribute("x"+(Ct+1),((1+V.x)*D/2).toFixed(1)),At.setAttribute("y"+(Ct+1),((1-V.y)*C/2).toFixed(1))}),At.stamp=nt)}let ut=!1,rt=performance.now(),Mt=0,wt,St,Qt=0;function k(At){const Vt=yr((At-rt)/1e3,0,.3);rt=At;const Ct=t.current;if(g!==Ct.light){g=Ct.light;const[Q,ot,Nt,vt,It,qt]=_[g];m.position.set(Q,ot,Nt),m.color.set(vt),m.intensity=It,p.intensity=qt;const Et=g==="Evening",Ot=g==="Sunset";p.color.set(Et?8101096:Ot?10861548:14280703),p.groundColor.set(Et?4741260:Ot?15055552:16377041),f.background.set(Et?4671851:Ot?16762009:14805228),f.fog.color.set(Et?6840204:Ot?16762538:15857404),f.fog.far=Et?645:Ot?674:710,R.car.material.emissive.set(Et?7520:0),y(Et?1:Ot?.43:0),l.shadowMap.needsUpdate=!0,E.invalidate(),d.layers.enableAll()}(Ct.running||Ct.phase==="ready"||Ct.phase==="done")&&(Mt+=Vt);const Lt=Ct.phase,Yt=Ct.running;if(Ct.step(Vt),G&&Lt!==Ct.phase&&Ct.phase==="charging"&&(N.zoom=D<760?3.8:2.95),(Lt!==Ct.phase||Yt!==Ct.running||Yt&&At-Qt>100)&&(Qt=At,i()),St!==Ct.closed&&(H(Ct.closed),St=Ct.closed),v(Mt,Ct),R.update(Ct,Mt,Vt),G){const Q=Ct.phase==="driving"?13*(1-Ct.progress**10):0;N.x=R.car.position.x+Q*Math.sin(R.car.rotation.y),N.z=R.car.position.z+Q*Math.cos(R.car.rotation.y)}ut!==N.pitch>1&&(ut=N.pitch>1,r(ut));const zt=1-Math.exp(-Vt*(ue.size?16:G?3.7:5));let ee=!0;for(const Q in I){const ot=N[Q]-I[Q];Math.abs(ot)<1e-4?I[Q]=N[Q]:(I[Q]+=ot*zt,ee=!1)}const{x:Me,z:q,yaw:A,pitch:b}=I,P=I.span/(C*I.zoom);d.left=(-D/2-I.ox)*P,d.right=(D/2-I.ox)*P,d.top=(C/2+I.oy)*P,d.bottom=(-C/2+I.oy)*P,d.position.set(Me+450*Math.sin(A)*Math.cos(b),450*Math.sin(b),q+450*Math.cos(A)*Math.cos(b)),d.lookAt(Me,0,q),d.updateProjectionMatrix(),d.updateMatrixWorld(),ee||nt++,it();for(const Q of x)gt(Q.el,Q.pos);gt(O,R.car.position);for(const Q of s.querySelectorAll("[data-origin]"))gt(Q,Ln(ni(Q.dataset.origin)));for(const Q of s.querySelectorAll("[data-segment]")){const[ot,Nt]=Q.dataset.segment.split("|");gt(Q,Ln(ni(ot),1).lerp(Ln(ni(Nt),1),.5))}const j=s.querySelector(".power");if(j){for(const Q of j.children){const[ot,Nt]=Q.dataset.link.split("|"),vt=Bt=>Bt==="Grid"?Ln([-64,-36],3):Ln(vi(Wi.find(Ft=>Ft.id===Bt)),2),It=vt(ot).project(d),qt=vt(Nt).project(d),Et=(qt.x-It.x)*D/2,Ot=-(qt.y-It.y)*C/2;Q.style.width=Math.hypot(Et,Ot)+"px",Q.style.transform="translate("+(1+It.x)*D/2+"px,"+(1-It.y)*C/2+"px) rotate("+Math.atan2(Ot,Et)+"rad)"}gt(s.querySelector("#gridpin"),Ln([-64,-36],3))}z.style.transform="rotate("+A+"rad)",E.render(ee),wt=requestAnimationFrame(k)}return wt=requestAnimationFrame(k),{reset:Z,fit:Wt,pickStart:se,showRoutes:R.show,inset(At){mt=At,lt()},zoom:Tt,fly:ct,track(At=!0){G=At,At&&(N.zoom=D<760?2.65:1.98,N.pitch=.81)},tilt(){N.pitch=N.pitch>1?B.pitch:1.55},north(){N.yaw=0},destroy(){Y.disconnect(),cancelAnimationFrame(wt),f.traverse(At=>{At.geometry?.dispose(),At.material?.map?.dispose(),At.material?.emissiveMap?.dispose(),At.material?.dispose()}),E.dispose(),m.shadow.dispose(),l.dispose(),c.remove()}}}const a3=s=>(Math.round((s+1e-9)*10)/10).toFixed(1);function Kn(s){const t=Math.round(s*60),i=Math.floor(t/60),r=t%60;return r?i?i+"m "+String(r).padStart(2,"0")+"s":r+"s":i+" min"}function wr({id:s,className:t="",...i}){return M.createElement("span",{className:"plate "+t,...i},s)}function Px({rows:s,selected:t,hot:i,plain:r,elapsed:l,onPick:c,note:f}){const d=Math.max(5,...s.map(v=>v.total)),p=Math.min(...s.map(v=>v.total)),m=v=>v/d*100+"%",_=[...s].sort((v,y)=>v.id.localeCompare(y.id)),g=Array.from({length:Math.floor(d/5)+1},(v,y)=>y*5);return M.createElement("div",{className:"lanes",style:{"--count":s.length}},M.createElement("div",{className:"lanelist"},_.map(v=>{const y=c?"button":"div",T=[["Drive",v.minutes],["Wait",v.wait],["Charge",v.charge]];return M.createElement(y,{key:v.id,className:"lane"+(t===v.id?" selected":"")+(i===v.id?" hot":"")+(r?" plain":""),style:{"--row":s.indexOf(v),"--color":v.color||"#8696a8"},onClick:c&&(()=>c(v.id)),title:T.map(([R,E])=>R+" "+Kn(E)).join(", ")},M.createElement("span",{className:"rank"},v.rank??""),M.createElement("span",{className:"lanename"},v.name),M.createElement("span",{className:"bar"},!r&&T.map(([R,E])=>E>.004?M.createElement("i",{key:R,className:R.toLowerCase(),style:{width:m(E)}},R==="Wait"&&E/d<.13?"":a3(E)):null),l!=null&&M.createElement("b",{className:"now",style:{left:m(Math.min(l,d))}})),M.createElement("span",{className:"lanetotal"},r?"?":f?f(v):v.total===p?Kn(v.total):"+"+Kn(v.total-p)))})),M.createElement("div",{className:"axis","aria-hidden":"true"},M.createElement("span",null,g.map(v=>M.createElement("i",{key:v,style:{left:m(v)}},v&&v+5>d?v+" min":v)))))}function Ix(){return M.createElement("div",{className:"lanekey"},M.createElement("span",{className:"drive"},"Drive"),M.createElement("span",{className:"wait"},"Wait"),M.createElement("span",{className:"charge"},"Charge to 80%"))}var r3=x1();const s3=`import { MinHeap } from './structures.js'\r
\r
// Minutes remaining on the four ports, followed by any queued sessions.\r
// Comparable charging rates let travel time and port turnover influence the ranking.\r
export const stations = [\r
  { id: 'west', name: 'West End', node: '-2,0', dx: -1, dz: 1, rate: 135, initial: [7, 16, 6, 5, 14, 10] },\r
  { id: 'park', name: 'Park Avenue', node: '-1,-2', dx: 1, dz: -1, rate: 140, initial: [8, 12] },\r
  { id: 'river', name: 'Riverside', node: '1,-2', dx: -1, dz: -1, rate: 150, initial: [10, 15] },\r
  { id: 'harbor', name: 'Harbor Point', node: '2,-1', dx: 1, dz: -1, rate: 145, initial: [17, 9, 11] },\r
  { id: 'east', name: 'East Market', node: '2,1', dx: 1, dz: -1, rate: 135, initial: [5, 14, 23, 4, 18] },\r
]\r
export const feeders = [\r
  ['Grid', 'west'],\r
  ['west', 'park'],\r
  ['Grid', 'river'],\r
  ['Grid', 'east'],\r
  ['east', 'harbor'],\r
]\r
export const origins = {\r
  '-1,2': 'Market Street',\r
  '-2,1': 'Civic Square',\r
  '0,2': 'South Bank',\r
  '0,-1': 'Museum Road',\r
  '2,0': 'Harbor Road',\r
  '-2,-2': 'North Plaza',\r
}\r
export const point = (id) => id.split(',').map((n) => Number(n) * 50)\r
export const bay = (s) => {\r
  const [x, z] = point(s.node)\r
  return [x + s.dx * 13, z + s.dz * 11]\r
}\r
export const link = (a, b) => [a, b].sort().join('|')\r
export const bridge = (z) => Math.abs(z % 2) === 1\r
const express = ['-1,2', '-1,1', '0,1', '0,0', '0,-1', '1,-1', '1,-2']\r
const fast = new Set(express.slice(1).map((id, i) => link(express[i], id)))\r
export const roads = new Map()\r
for (let x = -3; x <= 3; x++) {\r
  for (let z = -3; z <= 3; z++) {\r
    const a = [x, z].join()\r
    roads.set(a, [])\r
    const connect = (b) => {\r
      const key = link(a, b)\r
      const minutes = fast.has(key) ? 1.2 : 1.65 + Math.abs((x * 3 + z * 7) % 4) * 0.15\r
      roads.get(a).push({ to: b, minutes, key })\r
      roads.get(b).push({ to: a, minutes, key })\r
    }\r
    if (z > -3) connect([x, z - 1].join())\r
    if (x > -3 && (x !== 2 || bridge(z))) connect([x - 1, z].join())\r
  }\r
}\r
\r
// The six named landmarks and every other road junction are valid starts.\r
for (const id of roads.keys()) {\r
  const [x, z] = id.split(',').map(Number)\r
  origins[id] ??= 'Junction ' + 'ABCDEFG'[x + 3] + (z + 4)\r
}\r
\r
export function shortestPaths(from, closed, byDistance = false, observe) {\r
  const dist = new Map([[from, 0]])\r
  const minutes = new Map([[from, 0]])\r
  const visited = []\r
  const parent = new Map()\r
  const frontier = new MinHeap()\r
  frontier.push(0, from)\r
  observe?.('start', { dist, parent, frontier })\r
  while (frontier.peek()) {\r
    const { key: cost, value: node } = frontier.pop()\r
    observe?.('pop', { node, cost })\r
    if (cost > dist.get(node)) continue\r
    visited.push({ node, cost })\r
    for (const road of roads.get(node)) {\r
      const time = cost + (byDistance ? 1 : road.minutes)\r
      observe?.('try', { node, road, time })\r
      if (closed.has(road.key) || time >= (dist.get(road.to) ?? Infinity)) continue\r
      parent.set(road.to, node)\r
      minutes.set(road.to, minutes.get(node) + road.minutes)\r
      dist.set(road.to, time)\r
      frontier.push(time, road.to)\r
    }\r
    observe?.('expanded', { node, cost })\r
  }\r
  return (node) => {\r
    if (!dist.has(node)) return null\r
    const nodes = []\r
    for (let at = node; at; at = parent.get(at)) nodes.unshift(at)\r
    const exploration = visited\r
      .slice(1, visited.findIndex((p) => p.node === node) + 1)\r
      .map((p) => ({ from: parent.get(p.node), to: p.node, cost: p.cost }))\r
    return {\r
      nodes,\r
      times: nodes.map((id) => minutes.get(id)),\r
      exploration,\r
      minutes: minutes.get(node) + 0.8,\r
      km: (nodes.length - 1) * 0.5 + 0.2,\r
    }\r
  }\r
}\r
`,o3=`// The optional observe callbacks let the guided demo replay these exact operations.\r
// They stay unset, and cost nothing, while the app is in normal use.\r
\r
// Both Dijkstra's frontier and the event calendar extract the smallest key first.\r
export class MinHeap {\r
  items = []\r
  observe = null\r
  peek() {\r
    return this.items[0]\r
  }\r
  push(key, value) {\r
    const a = this.items\r
    let i = a.length\r
    while (i > 0) {\r
      const parent = (i - 1) >> 1\r
      this.observe?.('up', { hole: i, other: parent, key, value })\r
      if (a[parent].key <= key) break\r
      a[i] = a[parent]\r
      i = parent\r
    }\r
    a[i] = { key, value }\r
    this.observe?.('placed', { hole: i })\r
  }\r
  pop() {\r
    const a = this.items\r
    if (!a.length) return\r
    const first = a[0],\r
      tail = a.pop()\r
    if (a.length) {\r
      let i = 0\r
      while (2 * i + 1 < a.length) {\r
        let child = 2 * i + 1\r
        if (a[child + 1]?.key < a[child].key) child++\r
        this.observe?.('down', { hole: i, other: child, ...tail })\r
        if (a[child].key >= tail.key) break\r
        a[i] = a[child]\r
        i = child\r
      }\r
      a[i] = tail\r
      this.observe?.('settled', { hole: i })\r
    }\r
    return first\r
  }\r
}\r
\r
export class Queue {\r
  data = new Map()\r
  head = 0\r
  tail = 0\r
  get size() {\r
    return this.data.size\r
  }\r
  enqueue(id) {\r
    this.data.set(this.tail++, id)\r
  }\r
  dequeue() {\r
    if (!this.size) return\r
    const id = this.data.get(this.head)\r
    this.data.delete(this.head++)\r
    return id\r
  }\r
  values() {\r
    return this.data.values()\r
  }\r
}\r
\r
export class DisjointSet {\r
  observe = null\r
  constructor(ids) {\r
    this.parents = new Map(ids.map((id) => [id, id]))\r
    this.sizes = new Map(ids.map((id) => [id, 1]))\r
  }\r
  find(id) {\r
    const p = this.parents.get(id)\r
    if (p !== id) this.parents.set(id, this.find(p))\r
    return this.parents.get(id)\r
  }\r
  union(a, b) {\r
    let x = this.find(a),\r
      y = this.find(b)\r
    this.observe?.('roots', { a, b, x, y })\r
    if (x === y) return\r
    if (this.sizes.get(x) < this.sizes.get(y)) [x, y] = [y, x]\r
    this.parents.set(y, x)\r
    this.sizes.set(x, this.sizes.get(x) + this.sizes.get(y))\r
    this.observe?.('attached', { root: x, child: y })\r
  }\r
}\r
\r
// Range sum and maximum for a rolling day of one-minute power samples.\r
export class SegmentTree {\r
  observe = null\r
  constructor(capacity) {\r
    this.n = 2 ** Math.ceil(Math.log2(capacity))\r
    this.sum = new Float64Array(this.n * 2)\r
    this.max = new Float64Array(this.n * 2)\r
  }\r
  set(index, value) {\r
    let i = this.n + index\r
    this.sum[i] = this.max[i] = value\r
    this.observe?.('leaf', { i })\r
    while ((i >>= 1)) {\r
      this.sum[i] = this.sum[2 * i] + this.sum[2 * i + 1]\r
      this.max[i] = Math.max(this.max[2 * i], this.max[2 * i + 1])\r
      this.observe?.('combine', { i })\r
    }\r
  }\r
  query(start, end) {\r
    let sum = 0,\r
      peak = 0\r
    const add = (i) => {\r
      sum += this.sum[i]\r
      peak = Math.max(peak, this.max[i])\r
      this.observe?.('include', { i, sum, peak })\r
    }\r
    for (let l = start + this.n, r = end + this.n; l < r; l >>= 1, r >>= 1) {\r
      if (l & 1) add(l++)\r
      if (r & 1) add(--r)\r
    }\r
    return { sum, peak }\r
  }\r
}\r
`,l3=`import { Queue, MinHeap, DisjointSet, SegmentTree } from './structures.js'\r
import { feeders, link, shortestPaths, stations } from './network.js'\r
\r
const DAY = 1440\r
export const free = (s) => (s.online ? s.ports.filter((p) => !p).length : 0)\r
export const status = (s) => (!s.online ? 'offline' : free(s) ? 'available' : 'busy')\r
export const lightHours = { Morning: 9, Noon: 12, Sunset: 18, Evening: 19 }\r
export const clock = (minute, light = 'Sunset') => {\r
  const t = Math.floor(minute + lightHours[light] * 60)\r
  return (\r
    (Math.floor(t / 60) % 12 || 12) + ':' + String(t % 60).padStart(2, '0') + (t % DAY >= 720 ? ' PM' : ' AM')\r
  )\r
}\r
\r
export class Simulation {\r
  time = 0\r
  speed = 1\r
  running = false\r
  phase = 'ready'\r
  policy = 'Smart'\r
  origin = '-1,2'\r
  battery = 32\r
  vehicles = new Map()\r
  events = new MinHeap()\r
  cuts = new Set()\r
  closed = new Set()\r
  stations = stations.map((s) => ({ ...s, ports: Array(4).fill(null), queue: new Queue(), online: true }))\r
  load = new SegmentTree(DAY)\r
  served = 0\r
  arrivals = 0\r
  demand = true\r
  follow = false\r
  light = 'Sunset'\r
  totalWait = 0\r
  started = 0\r
  energy = 0\r
  speedFactor = 0.4\r
  // The guided demo pauses the clock at a chosen minute.\r
  until = Infinity\r
  constructor() {\r
    this.power()\r
    for (const s of this.stations) {\r
      for (const duration of s.initial) this.arrive(s, duration)\r
    }\r
    this.events.push(3, { kind: 'arrival' })\r
    this.events.push(1, { kind: 'sample' })\r
    this.plan()\r
  }\r
  get segments() {\r
    const nodes = this.trip?.nodes || []\r
    return [...this.closed, ...nodes.slice(1).map((node, i) => link(nodes[i], node))]\r
  }\r
  get kw() {\r
    return this.stations.reduce((n, s) => n + (s.online ? (4 - free(s)) * s.rate : 0), 0)\r
  }\r
  get progress() {\r
    return this.phase === 'ready' ? 0 : Math.min(1, (this.time - this.departure) / this.trip.minutes)\r
  }\r
  get percent() {\r
    if (this.phase === 'ready') return this.battery\r
    if (this.phase === 'done') return 80\r
    const charged =\r
      this.phase === 'charging' ? ((this.time - this.car.start) * this.trip.station.rate) / 36 : 0\r
    return Math.min(80, this.battery - this.trip.km * 0.3 * this.progress + charged)\r
  }\r
  stats(minutes) {\r
    const end = Math.floor(this.time) % DAY\r
    const a = this.load.query(Math.max(0, end - minutes), end)\r
    const b = this.load.query(DAY - Math.max(0, minutes - end), DAY)\r
    return { energy: (a.sum + b.sum) / 60, peak: Math.max(a.peak, b.peak) }\r
  }\r
  power() {\r
    // Line removal can split a component, so rebuild from intact lines.\r
    this.grid = new DisjointSet(['Grid', ...this.stations.map((s) => s.id)])\r
    for (const [a, b] of feeders) {\r
      if (!this.cuts.has(link(a, b))) this.grid.union(a, b)\r
    }\r
    for (const s of this.stations) {\r
      const online = this.grid.find(s.id) === this.grid.find('Grid')\r
      if (online === s.online) continue\r
      s.online = online\r
      for (const car of s.ports) {\r
        if (!car) continue\r
        if (!online) car.remaining = car.end - this.time\r
        else this.schedule(s, car, car.remaining)\r
      }\r
    }\r
  }\r
  estimate(s, drive) {\r
    const times = new MinHeap()\r
    for (const car of s.ports) times.push(car ? car.end : this.time)\r
    for (const id of s.queue.values()) {\r
      times.push(times.pop().key + this.vehicles.get(id).duration)\r
    }\r
    return Math.max(0, times.peek().key - this.time - drive)\r
  }\r
  plan(selected) {\r
    const pathTo = shortestPaths(this.origin, this.closed, this.policy === 'Nearest')\r
    this.options = []\r
    for (const station of this.stations) {\r
      const path = pathTo(station.node)\r
      if (!station.online || !path || path.km * 0.3 > this.battery) continue\r
      const wait = this.estimate(station, path.minutes)\r
      // A 60 kWh pack, 0.18 kWh/km and constant port power up to 80%.\r
      const charge = ((80 - this.battery + path.km * 0.3) * 36) / station.rate\r
      this.options.push({ ...path, station, wait, charge, total: wait + path.minutes + charge })\r
    }\r
    this.options.sort((a, b) => (this.policy === 'Nearest' ? a.km - b.km : a.total - b.total))\r
    const palette = ['#00ac72', '#ffb51b', '#ff8b0a', '#f65a12', '#ec3048']\r
    this.options.forEach((option, i) => {\r
      option.rank = i + 1\r
      option.color = palette[Math.round((i * 4) / Math.max(1, this.options.length - 1))]\r
    })\r
    this.trip = this.options.find((o) => o.station.id === selected) || this.options[0]\r
  }\r
  // Ghosts are forecasts. Only EV-01 enters the event heap and consumes a port.\r
  forecast(option) {\r
    const elapsed = this.time - this.departure\r
    if (elapsed < option.minutes) return 'Driving'\r
    if (elapsed < option.minutes + option.wait) return 'Waiting'\r
    if (elapsed < option.total) return 'Charging'\r
    return 'Finished'\r
  }\r
  start() {\r
    if (!this.trip || this.phase !== 'ready') return\r
    this.phase = 'driving'\r
    this.departure = this.time\r
    this.running = true\r
    this.events.push(this.time + this.trip.minutes, { kind: 'user' })\r
  }\r
  schedule(s, car, duration) {\r
    car.end = this.time + duration\r
    this.events.push(car.end, { kind: 'complete', station: s, car })\r
  }\r
  serve(s) {\r
    while (s.queue.size && free(s)) {\r
      const car = this.vehicles.get(s.queue.dequeue())\r
      car.port = s.ports.indexOf(null)\r
      s.ports[car.port] = car\r
      car.start = this.time\r
      this.totalWait += this.time - car.arrival\r
      this.started++\r
      this.schedule(s, car, car.duration)\r
      if (car === this.car) this.phase = 'charging'\r
    }\r
  }\r
  arrive(s, duration, user = false) {\r
    const id = user ? 'EV-01' : 'EV-' + String(++this.arrivals + 1).padStart(2, '0')\r
    const car = { id, arrival: this.time, duration }\r
    if (user) {\r
      this.car = car\r
      this.phase = 'waiting'\r
    }\r
    this.vehicles.set(id, car)\r
    s.queue.enqueue(id)\r
    this.serve(s)\r
  }\r
  handle(event) {\r
    const { kind, station, car } = event\r
    if (kind === 'user') this.arrive(this.trip.station, this.trip.charge, true)\r
    if (kind === 'complete' && station.online && car.end === this.time && station.ports[car.port] === car) {\r
      station.ports[car.port] = null\r
      this.served++\r
      this.vehicles.delete(car.id)\r
      this.serve(station)\r
      if (car === this.car) {\r
        this.phase = 'done'\r
        this.running = false\r
      }\r
    }\r
    if (kind === 'arrival') {\r
      const active = this.stations.filter((s) => s.online)\r
      const s = active[(this.arrivals * 7 + 1) % active.length]\r
      if (this.demand && s && s.queue.size < 8) this.arrive(s, 9 + (this.arrivals % 12))\r
      this.events.push(this.time + 1.5, { kind })\r
    }\r
    if (kind === 'sample') {\r
      this.load.set((this.time - 1) % DAY, this.energy * 60)\r
      this.energy = 0\r
      this.events.push(this.time + 1, { kind })\r
    }\r
  }\r
  step(dt) {\r
    if (!this.running) return\r
    const target = Math.min(this.until, this.time + dt * this.speed * this.speedFactor)\r
    const advance = (t) => {\r
      this.energy += (this.kw * (t - this.time)) / 60\r
      this.time = t\r
    }\r
    while (this.events.peek()?.key <= target) {\r
      advance(this.events.peek().key)\r
      this.handle(this.events.pop().value)\r
      if (!this.running) return\r
    }\r
    advance(target)\r
    if (target === this.until) this.running = false\r
  }\r
}\r
`,On=(s,t=2)=>String(+(s+1e-9).toFixed(t)),Bx=Object.fromEntries(Wi.map(s=>[s.id,s.name]));Bx.Grid="Grid";const Fl=s=>Bx[s],ai="-1,2",nf=new WeakMap;let Fx=0;const Hx=s=>(nf.has(s)||nf.set(s,++Fx),nf.get(s)),hs=s=>s.items.map(t=>({id:Hx(t),key:t.key,value:t.value}));function v1(s,t){const i=[],r={id:++Fx};s.observe=(f,d)=>{f==="placed"&&nf.set(s.items[d.hole],r.id);const p=hs(s);if(f==="up"||f==="down"){const m={id:f==="up"?r.id:l,key:d.key,value:d.value};p[d.hole]=m,i.push({type:f,items:p,hot:d.hole,versus:d.other,key:d.key,otherKey:s.items[d.other].key})}else i.push({type:f,items:p,hot:d.hole})};const l=s.items.length?Hx(s.items.at(-1)):0,c=t(s);return s.observe=null,{events:i,result:c}}function c3(){const s=_i.get(ai),t=Object.fromEntries([..._i.keys()].map(c=>[c,"open"])),i=Object.fromEntries([..._i.values()].flat().map(c=>[c.key,"open"])),r=[-2,0,2].map(c=>zn("1,"+c,"2,"+c)),l=zn(ai,"-1,1");return[{now:`The whole city: ${_i.size} junctions, ${Object.keys(i).length} roads`,block:"roads",hit:["const roads = new Map()"],fig:{kind:"list",node:ai,show:0},map:{nodes:t,edges:i},ms:3500},{now:"Every road leaving Market Street, with its minutes",block:"roads",hit:["roads.get(a).push","const minutes ="],fig:{kind:"list",node:ai},map:{nodes:{[ai]:"hot",...Object.fromEntries(s.map(c=>[c.to,"open"]))},edges:Object.fromEntries(s.map(c=>[c.key,"hot"])),weights:Object.fromEntries(s.map(c=>[c.key,On(c.minutes)]))},ms:5500},{now:"The same road is also stored at its other end",block:"roads",hit:["roads.get(a).push","roads.get(b).push"],fig:{kind:"list",node:"-1,1",hot:ai},map:{nodes:{"-1,1":"hot",[ai]:"done"},edges:{[l]:"done"}},ms:4500},{now:"No bridge here, so there is no entry across the river",block:"roads",hit:["bridge(z)"],fig:{kind:"list",node:"1,0"},map:{nodes:{"1,0":"hot"},edges:Object.fromEntries(r.map(c=>[c,"cut"]))},ms:4500}]}function u3(){const s=new Vl,t=[];for(const l of Wi[0].initial.slice(0,4)){const{events:c}=v1(s,f=>f.push(l));for(const f of c){if(f.type!=="up")continue;const d=f.otherKey<=f.key;t.push({now:d?`Push ${l}: its parent ${f.otherKey} is smaller, so it stays`:`Push ${l}: smaller than its parent ${f.otherKey}, so they swap`,block:"push",hit:d?["a[parent].key <= key"]:["a[parent].key <= key","a[i] = a[parent]","i = parent"],fig:{kind:"heap",items:f.items,hot:f.hot,versus:f.versus},ms:2200})}t.push({now:`${l} is in place, ${s.peek().key} is on top`,block:"push",hit:["a[i] = { key, value }"],fig:{kind:"heap",items:hs(s),hot:c.at(-1).hot},ms:1300})}const{events:i,result:r}=v1(s,l=>l.pop());for(const l of i.filter(c=>c.type==="down"))t.push({now:`Pop ${r.key}: the last item, ${l.key}, sinks below ${l.otherKey}`,block:"pop",hit:["const first = a[0]","tail = a.pop()","a[i] = a[child]"],fig:{kind:"heap",items:l.items,hot:l.hot,versus:l.versus,out:r.key},ms:2600});return t.push({now:`${r.key} came out first, and ${s.peek().key} is the new smallest`,block:"pop",hit:["a[i] = tail","return first"],fig:{kind:"heap",items:hs(s),hot:0,out:r.key},ms:3e3}),t}function f3(s=ai,t=new Set){let i;const r=new Set,l=[],c=(d,p)=>l.push({type:d,dist:new Map(i.dist),parent:new Map(i.parent),done:new Set(r),items:hs(i.frontier),...p}),f=nx(s,t,!1,(d,p)=>{if(d==="start"&&(i=p),d==="pop"){const m=p.cost>i.dist.get(p.node);m||r.add(p.node),c(m?"stale":"pop",p)}if((d==="start"||d==="expanded")&&c(d,p),d==="try"){const m=i.dist.get(p.road.to)??1/0;c("try",{...p,old:m,better:!t.has(p.road.key)&&p.time<m})}});return{frames:l,pathTo:f}}function h3(s){const t={},i={},r={};for(const[l,c]of s.dist)t[l]=s.done.has(l)?"done":"open",i[l]=On(c);for(const[l,c]of s.parent)r[zn(l,c)]=s.done.has(l)?"done":"open";return s.node&&(t[s.node]="hot"),s.type==="try"&&(r[s.road.key]="hot"),{nodes:t,labels:i,edges:r}}function d3(){const{frames:s,pathTo:t}=f3(),i=s.filter(c=>c.type==="start"||c.type==="expanded").map((c,f)=>({now:`${c.done.size} of ${_i.size} junctions final`,block:"search",hit:["frontier.pop()","of roads.get(node)","frontier.push"],fig:{kind:"search",items:c.items,dist:c.dist,done:c.done},map:h3(c),ms:f<4?1300:280})),{dist:r}=s.at(-1),l=[...t(Wi.find(c=>c.id==="river").node).nodes].reverse();return i.push({now:"Follow the parents back from Riverside to get its route",block:"path",hit:["parent.get(at)"],fig:{kind:"parents",chain:l},map:{nodes:Object.fromEntries(l.map(c=>[c,c===ai?"hot":"done"])),edges:Object.fromEntries(l.slice(1).map((c,f)=>[zn(c,l[f]),"done"])),labels:Object.fromEntries(l.map(c=>[c,On(r.get(c))]))},ms:5e3}),i}const _1=s=>[...s].reduce((t,i)=>t+i.charCodeAt(0),0)%8;function p3(){const s=zn(ai,"-1,1"),t=zn(ai,"0,2"),i=[[s,""]],r=new ua;r.closed=new Set([s]),r.plan();const l={edges:{[s]:"cut"},nodes:{[ai]:"open","-1,1":"open"},world:{closed:[s]}};return[{now:"Close a road: both directions give the same key",block:"link",hit:["link ="],fig:{kind:"key",a:ai,b:"-1,1",key:s},map:{edges:{[s]:"hot"},nodes:{[ai]:"hot","-1,1":"hot"}},ms:4500},{now:"The key goes into its bucket",block:"search",hit:["closed.has(road.key)"],fig:{kind:"buckets",name:"sim.closed",entries:i,look:s,found:!0},map:l,ms:4e3},{now:"Is the next road closed? Its bucket is empty, so it is open",block:"search",hit:["closed.has(road.key)"],fig:{kind:"buckets",name:"sim.closed",entries:i,look:t,found:!1},map:{...l,edges:{...l.edges,[t]:"hot"}},ms:4500},{now:`The closed road is found and skipped, so ${r.trip.station.name} is now quickest`,block:"search",hit:["closed.has(road.key)"],fig:{kind:"buckets",name:"sim.closed",entries:i,look:s,found:!0},map:{...l,graph:!1,routes:!0,camera:"routes"},ms:5e3}]}const bm=s=>[...s.parents].map(([t,i])=>({id:t,parent:i,size:s.sizes.get(t)}));function y1(s){const t=new tx(["Grid",...Wi.map(r=>r.id)]),i=[{type:"start",nodes:bm(t)}];t.observe=(r,l)=>i.push({type:r,...l,nodes:bm(t),sizes:[t.sizes.get(l.x),t.sizes.get(l.y)]});for(const[r,l]of s)t.union(r,l);return t.observe=null,{d:t,frames:i}}function m3(){const{frames:s}=y1(Mo),t=[{now:"Six separate groups",block:"power",hit:["new DisjointSet"],fig:{kind:"forest",nodes:s[0].nodes},ms:2500}];return s.forEach((i,r)=>{if(i.type!=="attached")return;const{a:l,b:c}=s[r-1];t.push({now:`A power line joins ${Fl(l)} and ${Fl(c)}`,block:"union",hit:["this.parents.set(y, x)","this.sizes.set(x"],fig:{kind:"forest",nodes:i.nodes,hot:[i.child,i.root]},ms:2200})}),t.push({now:"Cut Grid to West End: two stations lose their link to Grid",block:"power",hit:["const online","s.online = online"],fig:{kind:"forest",nodes:bm(y1(Mo.slice(1)).d),hot:["west","park"],dead:["west","park"]},map:{world:{cuts:[zn("Grid","west")]}},ms:6e3}),t}const kx=(s,t)=>{const i=s.stations.find(r=>r.id===t);return{time:s.time,ports:i.ports.map(r=>r&&{id:r.id,left:r.end-s.time}),line:[...i.queue.data].map(([r,l])=>({slot:r,id:l,need:s.vehicles.get(l).duration})),head:i.queue.head,tail:i.queue.tail}};function g3(){const s=new ua;return s.demand=!1,[[0,"EV-06 is at the front, EV-07 is behind it",null,"queue",["this.data.set(this.tail++, id)"]],[5,"Minute 5: a port is free, and EV-06 takes it","EV-06","queue",["this.data.get(this.head)","this.data.delete(this.head++)"]],[6,"Minute 6: EV-07 is next","EV-07","serve",["s.queue.dequeue()","s.ports[car.port] = car"]],[7,"Minute 7: nobody is waiting, so the port stays free",null,"serve",["while (s.queue.size"]]].map(([t,i,r,l,c])=>(t&&(s.until=t,s.running=!0,s.step(1e6)),{now:i,block:l,hit:c,fig:{kind:"queue",...kx(s,"west"),moved:r},map:{world:{run:!0,until:t}},ms:4500}))}function v3(s,t,i){const r=s.stations.find(f=>f.id===t),l=new Vl;for(const f of r.ports)l.push(f?f.end:s.time,f?.id);const c=[{items:hs(l)}];for(const f of r.queue.values()){const d=l.pop().key,p=s.vehicles.get(f).duration;l.push(d+p,f),c.push({items:hs(l),car:f,start:d,need:p,end:d+p})}return{frames:c,first:l.peek().key,wait:Math.max(0,l.peek().key-s.time-i)}}function _3(){const s=new ua,t=s.options.find(d=>d.station.id==="west").minutes,{frames:i,first:r,wait:l}=v3(s,"west",t),c=kx(s,"west").line,f=(d,p)=>({kind:"forecast",items:d.items,line:c.slice(p),drive:t,hot:d.car?d.items.findIndex(m=>m.value===d.car):void 0});return[{now:"Copy the four port times into a heap",block:"estimate",hit:["of s.ports) times.push"],fig:f(i[0],0),ms:4500},...i.slice(1).map((d,p)=>({now:`${d.car} takes the port free at ${d.start} and holds it until ${d.end}`,block:"estimate",hit:["of s.queue.values()","times.push(times.pop().key"],fig:f(d,p+1),ms:4500})),{now:`EV-01 gets the next port: free at ${r}, arrives at ${On(t)}`,block:"estimate",hit:["Math.max(0, times.peek().key"],fig:{...f(i.at(-1),c.length),hot:0,wait:l},ms:5500}]}const Vx=s=>({id:s.station.id,name:s.station.name,km:s.km,minutes:s.minutes,wait:s.wait,charge:s.charge,total:s.total,color:s.color,rank:s.rank});function y3(){const s=new ua().options.map(Vx),t=Wi.map(i=>({...s.find(r=>r.id===i.id),rank:null,color:null}));return[{now:"Five stations, not scored yet",hit:["if (!station.online"],fig:{kind:"lanes",rows:t,plain:!0},ms:3e3},{now:"Add up drive, wait and charge",hit:["const wait =","const charge =","this.options.push"],fig:{kind:"lanes",rows:t},ms:5500},{now:`Sort by total: ${s[0].name} is first`,hit:["this.options.sort"],fig:{kind:"lanes",rows:s,hot:s[0].id},map:{routes:!0},ms:6500}].map(i=>({...i,block:"plan"}))}function x3(){const s=["advance(this.events.peek().key)","this.handle(this.events.pop().value)"];return[[0,"The trip starts: EV-01 is due at minute 8",["this.events.push(car.end"],"schedule"],[4,"Jump from event to event while EV-01 drives",s,"step"],[8,"More charges end before EV-01 arrives at minute 8",s,"step"],[19.8,"EV-01 charges until minute 19.75, just as predicted",s,"step"]].map(([t,i,r,l])=>({now:i,hit:r,block:l,fig:{kind:"events"},map:{camera:t<19?"routes":"station:river",routes:t<19,world:{trip:!0,until:t}},ms:3200}))}function S3(){const s=new ua;return s.demand=!1,s.start(),s.step(1e6),s}const Tp=s=>({n:s.n,sum:[...s.sum],max:[...s.max]});function E3(s,t,i){const r=[];s.observe=(c,f)=>r.push(f);const l=s.query(t,i);return s.observe=null,{used:r,result:l}}const Hl=5;function M3(){const s=S3(),t=new ex(8),i=Array.from({length:8},(r,l)=>Math.round(s.load.sum[s.load.n+Hl+l]));return{sim:s,tree:t,samples:i}}function b3(){const{tree:s,samples:t}=M3(),i=p=>Math.round(p).toLocaleString("en-US"),r=t.map((p,m)=>{const _=[];return s.observe=(g,v)=>_.push(v.i),s.set(m,p),s.observe=null,{now:`Minute ${Hl+m}: ${i(p)} kW goes in, and its parents update`,block:"set",hit:["this.sum[i] = this.max[i] = value","this.sum[i] = this.sum[2 * i]","this.max[i] = Math.max("],fig:{kind:"tree",...Tp(s),hot:[s.n+m],trail:_},ms:m?1100:2600}}),l=[1,7],{used:c,result:f}=E3(s,...l),d=`Minutes ${Hl+l[0]} to ${Hl+l[1]-1}`;return c.forEach((p,m)=>r.push({now:`${d}: sum so far ${i(p.sum)}`,block:"query",hit:["sum += this.sum[i]","peak = Math.max"],fig:{kind:"tree",...Tp(s),range:l,used:c.slice(0,m+1).map(_=>_.i),hot:[p.i]},ms:1700})),r.push({now:`${c.length} boxes answer it: ${On(f.sum/60,1)} kWh, peak ${i(f.peak)} kW`,block:"query",hit:["return { sum, peak }"],fig:{kind:"tree",...Tp(s),range:l,used:c.map(p=>p.i)},ms:5e3}),r}const T3=()=>[{fig:{kind:"lanes",rows:new ua().options.map(Vx).filter(s=>["west","river"].includes(s.id)),hot:"river"},ms:12e3}],Ap={camera:"routes",routes:!0,world:{}},xr=[{id:"question",short:"The question",title:"Which charger is quickest?",say:"EV-01 has 32% battery and needs 80%. West End is the closest charger, but cars are already waiting there. Riverside is almost twice as far, yet the car is ready to leave sooner. Voltway works that out with ten ideas from data structures and algorithms. Here is each one, running live.",run:T3,map:Ap},{id:"graph",short:"Graph",title:"Weighted graph",ask:"How does the app know the city?",mean:"Points joined by lines, where each line has a number. Here junctions are the points, roads are the lines, and the number is the minutes to drive.",how:"Each junction keeps a list of the roads leaving it. This is an adjacency list, and it stores only the roads that exist.",where:"The route search reads `roads` at every junction it reaches, and the car drives along it.",cost:["O(V + E)","to store the city"],run:c3,map:{camera:"graph",graph:!0}},{id:"heap",short:"Min-heap",title:"Binary min-heap",ask:"How do you always get the smallest first?",mean:"A tree where a parent is never larger than its children, so the smallest value is always on top.",how:"A new value goes in at the end and climbs while it is smaller than its parent. After a pop, the last value moves to the top and sinks into place.",where:"One `MinHeap` class picks the next junction in `shortestPaths()`, the next free port in `estimate()` and the next event in `step()`.",cost:["O(log n)","to push or pop"],run:u3,map:{camera:"station:west",graph:!1,world:{}}},{id:"dijkstra",short:"Dijkstra",title:"Dijkstra's algorithm",ask:"What is the quickest drive to every charger?",mean:"It finds the quickest way from one place to every other place, spreading out from the start.",how:"Take the closest unfinished junction from the heap, mark it final, and update its neighbours. On the map, blue is found, yellow is being checked and green is final.",where:"`plan()` runs `shortestPaths()` once and reads all five coloured routes from it.",cost:["O((V + E) log V)","for the full search"],run:d3,map:{camera:"graph",graph:!0}},{id:"hash",short:"Hash map",title:"Hash map and set",ask:"Is this road closed? Which car is this?",mean:"A way to find something by its key without searching. A map gives back a value, a set only answers yes or no.",how:"The key is turned into a bucket number, and the lookup goes straight to that bucket.",where:"`closed` and `cuts` are sets of blocked roads and power lines. `vehicles` is a map from an ID like EV-06 to its record.",cost:["O(1)","expected for each lookup"],run:p3,map:{camera:"graph",graph:!0}},{id:"dsu",short:"Disjoint set",title:"Disjoint set union",ask:"Which stations still have power?",mean:"It keeps track of groups. Two members are connected if they lead to the same root.",how:"Each power line joins two groups, with the smaller one going under the larger. It cannot split a group, so after a cut it is built again.",where:"`power()` turns off every station whose root is not Grid, and `plan()` skips those stations.",cost:["O(α(n))","per find or union, almost constant"],run:m3,map:{camera:"city",power:!0,graph:!1,world:{}}},{id:"queue",short:"Queue",title:"FIFO queue",ask:"Who charges next?",mean:"A waiting line. First in, first out, so nobody can skip ahead.",how:"Cars join at the tail and leave from the head. Only those two numbers move, so no car is ever shifted along.",where:"Every station has its own `Queue`. `arrive()` adds a car, and `serve()` takes the front one when a port is free.",cost:["O(1)","expected to join or leave"],run:g3,map:{camera:"station:west",graph:!1}},{id:"forecast",short:"Forecast",title:"Queue and heap together",ask:"How long will I wait when I get there?",mean:"The queue knows who goes next. The heap knows which port is free next. Together they predict the wait.",how:"Give each waiting car the earliest port and put back the time it will finish. The top of the heap is then the port for EV-01.",where:"`estimate()` runs for every station. The amber part of each bar on the time board is its answer.",cost:["O((P + q) log P)","for P ports and q waiting cars"],run:_3,map:{camera:"station:west",graph:!1,world:{}}},{id:"rank",short:"Ranking",title:"Scoring and sorting",ask:"Which station is best overall?",mean:"Give every option a score, then put them in order. The best one comes first.",how:"The score is minutes of driving, plus waiting, plus charging to 80%. Stations without power or out of range are removed first.",where:"`plan()` sorts the stations. The time board and the colours on the map show its order.",cost:["O(S log S)","to sort S stations"],run:y3,map:{...Ap,graph:!1,routes:!1}},{id:"events",short:"Events",title:"Event calendar",ask:"What happens next?",mean:"A list of future moments, kept in a min-heap by time. The top is always the next thing to happen.",how:"Jump the clock to the earliest event, handle it, and add any new events it causes. Nothing is missed, even at 10× speed.",where:"`step()` runs this loop for every trip. `schedule()` adds the end of each charge.",cost:["O(log n)","to add or remove an event"],run:x3,map:{graph:!1}},{id:"tree",short:"Segment tree",title:"Segment tree",ask:"How much power, and when was the peak?",mean:"A tree over time that answers questions about any range. Each box holds the sum and the maximum of the two below it.",how:"A new minute updates only the boxes above it. A question about a range takes the few boxes that fit inside it.",where:"`stats()` asks it for the energy and peak demand shown in Analytics.",cost:["O(log M)","per update or question"],run:b3,map:{camera:"city",graph:!1,world:{trip:!0,until:19.8}}},{id:"recap",short:"Recap",title:"The whole trip",say:"All ten ideas work behind a single trip. Choose one to see it again, or go back to the city and try it yourself.",run:()=>[{fig:{kind:"recap"},ms:1/0}],map:Ap}],Gx=xr.filter(s=>s.mean),wp=new Map;function Tm(s){return wp.has(s.id)||wp.set(s.id,s.run().map(t=>({...t,map:{...s.map,...t.map}}))),wp.get(s.id)}function A3(s){const t=[s.say,s.mean,s.how,s.where].join(" "),i=Tm(s).slice(0,-1).reduce((r,l)=>r+l.ms,0);return Math.max(Tm(s).at(-1).ms,t.length*55-i)}const w3={roads:["network.js","export const roads = new Map()"],link:["network.js","export const link =","export const link ="],search:["network.js","  while (frontier.peek()) {"],path:["network.js","  return (node) => {","    for (let at = node"],push:["structures.js","  push(key, value) {"],pop:["structures.js","  pop() {"],queue:["structures.js","  enqueue(id) {","    return id"],find:["structures.js","  find(id) {"],union:["structures.js","  union(a, b) {"],set:["structures.js","  set(index, value) {"],query:["structures.js","  query(start, end) {"],power:["simulation.js","    this.grid = new DisjointSet","      s.online = online"],serve:["simulation.js","  serve(s) {"],estimate:["simulation.js","  estimate(s, drive) {"],plan:["simulation.js","    for (const station of this.stations) {","    this.options.sort"],search_call:["simulation.js","  plan(selected) {","      const path = pathTo"],step:["simulation.js","    while (this.events.peek()?.key <= target) {"],schedule:["simulation.js","  schedule(s, car, duration) {"],sample:["simulation.js","    if (kind === 'sample') {"],stats:["simulation.js","  stats(minutes) {"]};function R3(s,t){const[i,r,l]=w3[t],c=s[i].split(/\r?\n/),f=c.findIndex(m=>m.startsWith(r));if(f<0)throw new Error("Missing excerpt "+t);const d=r.match(/^ */)[0];let p=f;for(;l?!c[p].startsWith(l):c[p]!==d+"}";)if(++p>=c.length)throw new Error("Unterminated excerpt "+t);return{file:i,lines:c.slice(f,p+1).map((m,_)=>({n:f+_+1,text:m.slice(d.length)})).filter(m=>!m.text.includes("observe"))}}const kl=(s,t)=>({transform:`translate(${s}px, ${t}px)`}),Km=({from:s,to:t})=>{const[i,r]=t.split(",").map((l,c)=>l-s.split(",")[c]);return M.createElement("svg",{className:"dir",viewBox:"0 0 24 24",style:{transform:`rotate(${Math.atan2(i,-r)*180/Math.PI}deg)`}},M.createElement("path",{d:"M12 21V4M5 11l7-7 7 7",fill:"none",stroke:"currentColor",strokeWidth:"3"}))},Xx=s=>"("+s.replace(",",", ")+")";function hf({items:s,hot:t,versus:i,out:r,unit:l,kinds:c,compact:f}){const p=Math.max(f?4:3,Math.floor(Math.log2(s.length||1))+1),m=f?38:p>4?46:54,_=E=>{const x=Math.floor(Math.log2(E+1)),O=2**x;return[(E+1-O+.5)/O*560,26+x*m]},g=p*m+22,v=Math.min(52,536/Math.max(s.length,1)),y=(560-v*s.length)/2,T=Math.min(22,560/2**p-1),R=E=>E===t?"hot":E===i?"versus":E===0?"top":"";return M.createElement("div",{className:"fig"},M.createElement("svg",{viewBox:`0 0 560 ${f?g-24:g+54}`,className:"heap",role:"img","aria-label":"Heap array: "+s.map(E=>On(E.key)).join(", ")},s.map((E,x)=>{if(!x)return null;const[O,z]=_(x),[U,H]=_(x-1>>1),B=x===t||x===i;return M.createElement("line",{key:x,x1:U,y1:H,x2:O,y2:z,className:B&&x-1>>1===Math.min(t,i)?"hot":""})}),s.map((E,x)=>M.createElement("g",{key:E.id,className:"node "+R(x)+" "+(c?c(E):""),style:kl(..._(x))},M.createElement("rect",{x:-T,y:"-15",width:T*2,height:"30",rx:"15"}),M.createElement("text",{y:"5"},On(E.key,T<20?1:2)))),r!=null&&M.createElement("g",{className:"node out",style:kl(516,26)},M.createElement("rect",{x:"-22",y:"-15",width:"44",height:"30",rx:"15"}),M.createElement("text",{y:"5"},On(+r)),M.createElement("text",{y:"32",className:"tag"},"popped")),(f?[]:s).map((E,x)=>M.createElement("g",{key:"a"+x,className:"slot "+R(x),style:kl(y+x*v,g)},M.createElement("rect",{width:v,height:"28"}),M.createElement("text",{x:v/2,y:"19"},On(E.key,v<34?1:2)),M.createElement("text",{x:v/2,y:"43",className:"tag"},x))),!s.length&&M.createElement("text",{x:560/2,y:90,className:"empty"},"The heap is empty")),l&&M.createElement("p",{className:"note"},l))}function C3({node:s,hot:t,show:i}){const r=i===0?[]:_i.get(s);return M.createElement("div",{className:"fig adjacency"},M.createElement("div",{className:"from"},M.createElement("small",null,"Key"),M.createElement("code",null,s),M.createElement("span",null,Kl[s])),M.createElement("div",{className:"entries"},M.createElement("small",null,"Value: a list of roads"),i===0&&M.createElement("div",{className:"entry blank"},"…"),r.map(l=>M.createElement("div",{className:"entry "+(t===l.to?"hot":""),key:l.to},M.createElement(Km,{from:s,to:l.to}),M.createElement("code",null,"to ",Xx(l.to)),M.createElement("b",null,On(l.minutes)," min")))))}function D3({items:s,dist:t,done:i,out:r}){return M.createElement("div",{className:"fig search"},M.createElement("h4",null,"The heap of junctions to visit, by minutes"),M.createElement(hf,{items:s,out:r,compact:!0}),M.createElement("table",null,M.createElement("thead",null,M.createElement("tr",null,M.createElement("th",null,"Best so far"),Wi.map(l=>M.createElement("th",{key:l.id},l.name)))),M.createElement("tbody",null,M.createElement("tr",null,M.createElement("td",null,"minutes"),Wi.map(l=>M.createElement("td",{key:l.id,className:i.has(l.node)?"done":t.has(l.node)?"open":""},t.has(l.node)?On(t.get(l.node)):"∞"))))))}function N3({chain:s}){return M.createElement("div",{className:"fig parents"},M.createElement("h4",null,"Following parents back from Riverside"),M.createElement("div",null,s.map((t,i)=>M.createElement(M.Fragment,{key:t},i>0&&M.createElement(Km,{from:"0,0",to:"1,0"}),M.createElement("code",{className:i===s.length-1?"hot":""},Xx(t))))))}function U3({a:s,b:t,name:i}){return M.createElement("div",{className:"fig keyfig"},M.createElement("div",null,M.createElement("code",null,"link('",s,"', '",t,"')"),M.createElement("code",null,"link('",t,"', '",s,"')")),M.createElement(Km,{from:"0,0",to:"1,0"}),M.createElement("div",{className:"same"},M.createElement("code",null,i),M.createElement("span",null,"one name, whichever end you start from")))}function L3({name:s,entries:t,look:i,found:r}){const l=i&&_1(i);return M.createElement("div",{className:"fig buckets"},M.createElement("h4",null,M.createElement("code",null,s)," ",t.length===1?"holds 1 key":`holds ${t.length} keys`),i&&M.createElement("p",{className:"lookup "+(r?"yes":"no")},M.createElement("code",null,i)," hashes to bucket ",M.createElement("b",null,l),": ",r?"found":"not here"),M.createElement("div",{className:"bucketlist"},Array.from({length:8},(c,f)=>M.createElement("div",{key:f,className:"bucket "+(i&&l===f?r?"done":"hot":"")},M.createElement("span",null,f),M.createElement("div",null,t.filter(([d])=>_1(d)===f).map(([d,p])=>M.createElement("code",{key:d,className:d===i?"match":"",title:p},d)))))),M.createElement("p",{className:"note"},"Simplified to 8 buckets for the drawing. JavaScript picks its own hash and table size."))}function O3({nodes:s,hot:t=[],dead:i=[]}){const l=v=>s.filter(y=>y.parent===v&&y.id!==v),c=v=>Math.max(1,l(v).reduce((y,T)=>y+c(T.id),0)),f={},d=s.filter(v=>v.parent===v.id),p=d.reduce((v,y)=>v+c(y.id),0),m=(v,y,T)=>{const R=c(v);f[v]=[(y+R/2)/p*560,30+T*74];for(const E of l(v))m(E.id,y,T+1),y+=c(E.id)};let _=0;for(const v of d)m(v.id,_,0),_+=c(v.id);const g=88;return M.createElement("div",{className:"fig forestfig"},M.createElement("svg",{viewBox:"0 0 560 210",role:"img","aria-label":"Groups of connected stations"},s.map(v=>{if(v.parent===v.id)return null;const[y,T]=f[v.id],[R,E]=f[v.parent];return M.createElement("line",{key:v.id,x1:y,y1:T-16,x2:R,y2:E+18,className:t.includes(v.id)?"hot":""})}),s.map(v=>M.createElement("g",{key:v.id,style:kl(...f[v.id]),className:"node "+(i.includes(v.id)?"dead ":v.id==="Grid"?"done ":"")+(t.includes(v.id)?"hot":"")},M.createElement("rect",{x:-g/2,y:"-16",width:g,height:"32",rx:"7"}),M.createElement("text",{y:"5"},Fl(v.id))))),M.createElement("table",null,M.createElement("tbody",null,M.createElement("tr",null,M.createElement("th",null,"member"),s.map(v=>M.createElement("th",{key:v.id},Fl(v.id)))),M.createElement("tr",null,M.createElement("td",null,"parent"),s.map(v=>M.createElement("td",{key:v.id,className:t.includes(v.id)?"hot":""},Fl(v.parent)))))))}function z3({time:s,ports:t,line:i,head:r,tail:l,moved:c}){return M.createElement("div",{className:"fig queuefig"},M.createElement("h4",null,"Ports at minute ",On(s,1)),M.createElement("div",{className:"bays"},t.map((f,d)=>M.createElement("div",{key:d,className:"bay "+(f?f.id===c?"hot":"":"free")},f?M.createElement(wr,{id:f.id,key:f.id}):M.createElement("span",null,"Free"),M.createElement("small",null,f?On(f.left,1)+" min left":"port "+d)))),M.createElement("h4",null,"Waiting line"),M.createElement("div",{className:"line"},M.createElement("span",{className:"end"},"front",M.createElement("code",null,"head = ",r)),M.createElement("div",{className:"road"},i.map(f=>M.createElement("div",{key:f.id},M.createElement("small",null,"position ",f.slot),M.createElement(wr,{id:f.id}),M.createElement("small",null,"needs ",On(f.need,1)," min"))),!i.length&&M.createElement("em",null,"Nobody is waiting")),M.createElement("span",{className:"end"},"back",M.createElement("code",null,"tail = ",l))))}function P3({items:s,line:t,drive:i,hot:r,wait:l}){return M.createElement("div",{className:"fig forecast"},M.createElement("div",{className:"line"},M.createElement("span",{className:"end"},"next in line"),M.createElement("div",{className:"road"},t.map(c=>M.createElement("div",{key:c.id},M.createElement(wr,{id:c.id}),M.createElement("small",null,"needs ",On(c.need,1)," min"))),M.createElement("div",{className:"you"},M.createElement(wr,{id:"EV-01"}),M.createElement("small",null,"arrives at ",On(i))))),M.createElement(hf,{items:s,hot:r,unit:"Heap of minutes at which each of the four ports is free"}),l!=null&&M.createElement("p",{className:"result"},"Wait ",M.createElement("b",null,Kn(l))))}function I3({n:s,sum:t,max:i,hot:r=[],trail:l=[],used:c=[],range:f,leavesOnly:d,first:p=Hl}){const _=Math.log2(s),g=Array.from({length:2*s-1},(y,T)=>T+1),v=y=>Math.round(y).toLocaleString("en-US");return M.createElement("div",{className:"fig treefig"},M.createElement("svg",{viewBox:"0 0 600 274",role:"img","aria-label":"Segment tree of power samples"},g.map(y=>{const T=Math.floor(Math.log2(y)),R=2**T,E=600/R,x=(y-R)*E;if(d&&T<_)return null;const O=Math.min(E-6,190),z=f&&T===_&&y-s>=f[0]&&y-s<f[1],U=r.includes(y)?"hot":c.includes(y)?"done":l.includes(y)?"open":z?"in":"";return M.createElement("g",{key:y,className:"node "+U,style:kl(x+E/2,4+T*60)},y>1&&!d&&M.createElement("line",{x1:"0",y1:"0",x2:y%2?-E/2:E/2,y2:"-14"}),M.createElement("rect",{x:-O/2,width:O,height:"46",rx:"6"}),M.createElement("text",{y:"19"},T===_?v(t[y]):"sum "+v(t[y])),M.createElement("text",{y:"36",className:"sub"},T===_?"kW":"max "+v(i[y])),T===_&&M.createElement("text",{y:"64",className:"tag"},"min ",p+y-s))}),f&&M.createElement("rect",{className:"range",x:f[0]/s*600+1,y:"180",width:(f[1]-f[0])/s*600-2,height:"92",rx:"8"})))}const B3=({value:s})=>s.kind==="user"||s.car?.id==="EV-01"?"you":s.kind;function F3({sim:s,items:t}){const i=s.events.peek(),{kind:r,station:l,car:c}=i.value,f={user:"EV-01 arrives at "+s.trip.station.name,complete:`${c?.id} finishes at ${l?.name}`,sample:"Record the power in use",arrival:"Check for a new arrival"}[r];return M.createElement("div",{className:"fig events"},M.createElement("div",{className:"nextevent"},M.createElement("span",null,"Clock ",M.createElement("b",null,s.time.toFixed(1))),M.createElement("span",null,"Next, at minute ",On(i.key),": ",M.createElement("strong",null,f))),M.createElement(hf,{items:t,kinds:B3,compact:!0}),M.createElement("div",{className:"kinds"},M.createElement("span",{className:"you"},"EV-01"),M.createElement("span",{className:"complete"},"Charge ends"),M.createElement("span",{className:"sample"},"Record power"),M.createElement("span",{className:"arrival"},"New arrival")))}function H3({go:s}){return M.createElement("table",{className:"fig recap"},M.createElement("thead",null,M.createElement("tr",null,M.createElement("th",null,"Idea"),M.createElement("th",null,"Question it answers"),M.createElement("th",null,"Main cost"))),M.createElement("tbody",null,Gx.map(t=>M.createElement("tr",{key:t.id},M.createElement("td",null,M.createElement("button",{onClick:()=>s(t.id)},t.title)),M.createElement("td",null,t.ask),M.createElement("td",null,M.createElement("code",null,t.cost[0]))))))}function k3({fig:s,go:t,sim:i,events:r}){switch(s.kind){case"heap":return M.createElement(hf,{...s,unit:"Below the tree: the same heap as an array, with its indexes"});case"list":return M.createElement(C3,{...s});case"search":return M.createElement(D3,{...s});case"parents":return M.createElement(N3,{...s});case"key":return M.createElement(U3,{a:s.a,b:s.b,name:s.key});case"buckets":return M.createElement(L3,{...s});case"forest":return M.createElement(O3,{...s});case"queue":return M.createElement(z3,{...s});case"forecast":return M.createElement(P3,{...s});case"lanes":return M.createElement("div",{className:"fig"},M.createElement(Px,{...s,note:s.rows[0].rank==null&&!s.plain?l=>Kn(l.total):void 0}),!s.plain&&M.createElement(Ix,null));case"events":return M.createElement(F3,{sim:i,items:r});case"tree":return M.createElement(I3,{...s});case"recap":return M.createElement(H3,{go:t})}}const V3={"network.js":s3,"structures.js":o3,"simulation.js":l3},G3=[...new Set([..._i.values()].flat().map(s=>s.key))];function qx(){const[s,t]=location.hash.slice(1).split("/");return s==="demo"?Math.max(0,xr.findIndex(i=>i.id===t)):null}function X3({closed:s=[],cuts:t=[],policy:i="Smart",battery:r=32,origin:l="-1,2",trip:c}){const f=new ua;return Object.assign(f,{demand:!1,light:"Evening",policy:i,battery:r,origin:l,closed:new Set(s),cuts:new Set(t)}),f.power(),f.plan(),c&&f.start(),f.running=!1,f}const q3=/(\/\/.*$)|('[^']*')|\b(const|let|while|for|of|if|else|return|continue|break|new|this|export|function|class)\b/g;function W3({text:s}){const t=[];let i=0;for(const r of s.matchAll(q3))t.push(s.slice(i,r.index)),t.push(M.createElement("span",{key:r.index,className:r[1]?"comment":r[2]?"string":"word"},r[0])),i=r.index+r[0].length;return[...t,s.slice(i)||" "]}function Y3({block:s,hit:t}){const i=Ee.useRef(),{file:r,lines:l}=Ee.useMemo(()=>R3(V3,s),[s]);return Ee.useLayoutEffect(()=>{const c=i.current,f=c.querySelectorAll(".hit");if(!f.length)return;const d=f[0].offsetTop,p=f[f.length-1].offsetTop+f[0].offsetHeight;(d<c.scrollTop||p>c.scrollTop+c.clientHeight)&&c.scrollTo({top:Math.min(d-8,p-c.clientHeight+24),behavior:"smooth"})},[s,t]),M.createElement("div",{className:"code"},M.createElement("div",{className:"filename"},"src/",r),M.createElement("pre",{ref:i,tabIndex:0,"aria-label":"Source from "+r},l.map(c=>M.createElement("div",{key:c.n,className:t?.some(f=>c.text.includes(f))?"hit":""},M.createElement("i",null,c.n),M.createElement("code",null,M.createElement(W3,{text:c.text}))))))}function j3({view:s}){const{nodes:t={},edges:i={},labels:r={},weights:l={},graph:c}=s,f=c?[...new Set([...G3,...Object.keys(i)])]:Object.keys(i),d=c?[..._i.keys()]:Object.keys(t);return M.createElement(M.Fragment,null,M.createElement("svg",{className:"roads"},f.map(p=>M.createElement("line",{key:p,"data-edge":p,className:i[p]||""}))),d.map(p=>M.createElement("div",{className:"anchor","data-at":p,key:p},M.createElement("span",{className:"spot "+(t[p]||"")+(r[p]?" labelled":"")},r[p]))),Object.entries(l).map(([p,m])=>M.createElement("div",{className:"anchor","data-at":p,key:"w"+p},M.createElement("span",{className:"weight"},m))))}const Rp=({text:s})=>s.split("`").map((t,i)=>i%2?M.createElement("code",{key:i},t):t);function Z3({simRef:s,map:t,host:i,refresh:r,exit:l,onView:c}){const[{index:f,at:d},p]=Ee.useState(()=>({index:qx()??0,at:0})),[m,_]=Ee.useState(!0),g=xr[f],v=Tm(g),y=v[d],T=Ee.useRef({}),R=d===v.length-1,E=f===xr.length-1,x=({until:N=0,...I}={})=>{const D=JSON.stringify(I);let C=s.current;if((T.current.key!==D||T.current.sim!==C||N<C.time-1e-6)&&(C=s.current=X3(I),T.current={key:D,sim:C}),N>C.time&&C.phase!=="done"){const G=N-C.time;C.until=N,C.speed=G/(Math.min(4,Math.max(1.6,G*.9))*C.speedFactor),C.running=!0}r()};Ee.useLayoutEffect(()=>{x(y.map.world),c(y.map),t.showRoutes(!!y.map.routes)},[y]),Ee.useLayoutEffect(()=>{history.replaceState(null,"","#demo/"+g.id)},[g]);const O=y.map.camera||"routes";Ee.useLayoutEffect(()=>{const[N,I]=O.split(":");N==="graph"&&t.pickStart(),N==="routes"&&t.fit(s.current.trip),N==="city"&&t.reset(),N==="station"&&t.fly(...vi(s.current.stations.find(D=>D.id===I)),2)},[O,g]);const z=N=>{const I=typeof N=="number"?N:xr.findIndex(D=>D.id===N);xr[I]&&(p({index:I,at:0}),_(!0))};Ee.useEffect(()=>{if(!m||E&&R)return;const N=()=>{s.current.running?I=setTimeout(N,200):R?z(f+1):p({index:f,at:d+1})};let I=setTimeout(N,R?A3(g):y.ms);return()=>clearTimeout(I)},[m,y]);const U=Ee.useRef();U.current=N=>{if(!(N.ctrlKey||N.metaKey||N.altKey)){if(N.key==="Escape")return l();if(N.key==="ArrowRight")z(f+1);else if(N.key==="ArrowLeft")z(f-1);else if(N.key===" "&&!N.target.closest?.("button"))_(I=>!I);else return;N.preventDefault()}},Ee.useEffect(()=>{const N=I=>U.current(I);return addEventListener("keydown",N),()=>removeEventListener("keydown",N)},[]);const H=s.current,B=y.fig.kind==="events"?hs(H.events):null;return M.createElement(M.Fragment,null,r3.createPortal(M.createElement(j3,{view:y.map}),i),M.createElement("nav",{className:"tour","aria-label":"Demo chapters"},M.createElement("ol",null,xr.map((N,I)=>M.createElement("li",{key:N.id,className:I<f?"past":I===f?"here":""},M.createElement("button",{onClick:()=>z(I),"aria-current":I===f?"step":void 0,title:N.title},M.createElement("span",{className:"stopmark"},I===f&&M.createElement(T1,null)),M.createElement("span",{className:"stopname"},N.short))))),M.createElement("button",{className:"exit",onClick:l},M.createElement(Dp,null)," ",M.createElement("span",null,"Exit demo"))),M.createElement("section",{className:"stage","aria-label":g.title},M.createElement("div",{className:"stagehead sign"},M.createElement("h2",null,g.title),g.ask&&M.createElement("p",null,g.ask)),M.createElement("div",{className:"lesson",key:g.id},g.say&&M.createElement("p",{className:"say"},g.say),g.mean&&M.createElement("div",{className:"part"},M.createElement("h3",null,"What it means"),M.createElement("p",null,M.createElement(Rp,{text:g.mean}))),g.how&&M.createElement("div",{className:"part"},M.createElement("h3",null,"How it works"),M.createElement("p",null,M.createElement(Rp,{text:g.how}))),y.now&&M.createElement("p",{className:"now-line"},y.now),M.createElement("div",{className:"figure"},M.createElement(k3,{fig:y.fig,go:z,sim:H,events:B})),y.block&&M.createElement(Y3,{block:y.block,hit:y.hit}),g.where&&M.createElement("div",{className:"part where"},M.createElement("h3",null,"Where Voltway uses it"),M.createElement("p",null,M.createElement(Rp,{text:g.where})," Cost: ",M.createElement("code",null,g.cost[0])," ",g.cost[1],"."))),M.createElement("div",{className:"transport"},M.createElement("button",{onClick:()=>z(f-1),disabled:!f,"aria-label":"Previous idea",title:"Previous idea (left arrow)"},M.createElement(KM,null)),M.createElement("button",{className:"play",onClick:()=>_(!m),disabled:E},m&&!E?M.createElement(Rm,{fill:"currentColor"}):M.createElement(Cm,{fill:"currentColor"}),m&&!E?"Pause":"Play"),v.length>1&&M.createElement("button",{onClick:()=>z(f),"aria-label":"Run it again",title:"Run it again"},M.createElement(Dm,null)),M.createElement("button",{className:"onward",onClick:E?l:()=>z(f+1),title:E?void 0:"Next idea (right arrow)"},M.createElement("span",null,E?"Explore the city":"Next: "+xr[f+1].short),!E&&M.createElement(QM,null)))))}const Qm={ready:"Ready to leave",driving:"Driving",waiting:"In the queue",charging:"Charging",done:"Trip complete"},K3=[["Trip",YM],["Network",ab],["Analytics",jM]];function Ui({icon:s,label:t,onClick:i,children:r,...l}){return M.createElement("button",{className:"icon",title:t,"aria-label":t,onClick:i,...l},s?M.createElement(s,null):r)}function us({value:s,onChange:t,label:i}){return M.createElement("button",{role:"switch","aria-checked":s,"aria-label":i,onClick:t,className:"switch"},M.createElement("span",null))}function tc({id:s,learn:t,children:i}){return M.createElement("button",{className:"learn",onClick:()=>t(s)},M.createElement(I1,null),i)}function Q3({sim:s}){const t=s.trip;if(!t)return M.createElement("div",{className:"sign destination-sign"},M.createElement("h2",null,"No open route"),M.createElement("p",null,"Reopen a road, restore power or raise the battery."));const[i,r=t.station.node]=t.nodes,[l,c]=r.split(",").map((p,m)=>p-i.split(",")[m]),f=[...t.station.queue.values()].indexOf("EV-01")+1,d={ready:`80% in ${Kn(t.total)}`,driving:`Arriving in ${Kn(Math.max(0,t.minutes-(s.time-s.departure)))}`,waiting:`Number ${f} in the queue`,charging:s.car&&`80% in ${Kn(Math.max(0,s.car.end-s.time))}`,done:`80% reached in ${Kn(s.time-s.departure)}`}[s.phase];return M.createElement("div",{className:"sign destination-sign"},M.createElement("svg",{viewBox:"0 0 24 24",style:{transform:`rotate(${Math.atan2(l,-c)*180/Math.PI}deg)`},"aria-hidden":"true"},M.createElement("path",{d:"M12 22V4M4.5 11 12 3.5 19.5 11",fill:"none",stroke:"currentColor",strokeWidth:"3.4"})),M.createElement("div",null,M.createElement("h2",null,t.station.name),M.createElement("p",null,d)),M.createElement("strong",null,(s.phase==="driving"?(1-s.progress)*t.km:t.km).toFixed(1),M.createElement("small",null,"km")))}function J3({sim:s,mutate:t,map:i,play:r,collapsed:l,collapse:c,pick:f,learn:d}){const p=s.trip,m=s.phase==="ready",_=g=>t(()=>{Object.assign(s,g),s.plan(),i.fit(s.trip)});return M.createElement("aside",{className:"planner surface "+(l?"closed":"")},M.createElement(Q3,{sim:s}),M.createElement("button",{className:"fold",onClick:c,"aria-label":l?"Expand planner":"Collapse planner"},l?M.createElement(C1,null):M.createElement(L1,null)),!l&&M.createElement("div",{className:"content"},M.createElement("div",{className:"carcard"},M.createElement("div",null,M.createElement(wr,{id:"EV-01",className:"big"}),M.createElement("span",null,Qm[s.phase])),M.createElement("img",{alt:"Blue electric sedan",src:"/ev.webp"})),M.createElement("div",{className:"gauge"},M.createElement("div",{className:"row"},M.createElement("label",{htmlFor:"battery"},"Battery"),M.createElement("strong",null,Math.round(s.percent),"%")),M.createElement("div",{className:"cell",style:{"--level":s.percent+"%"}},M.createElement("b",null),M.createElement("i",{title:"Target: 80%"}),m&&M.createElement("input",{id:"battery",type:"range","aria-label":"Starting battery",min:"1",max:"75",value:s.battery,onChange:g=>_({battery:Number(g.target.value)})}))),M.createElement("div",{className:"fields"},M.createElement("label",null,M.createElement("small",null,"From"),M.createElement("select",{"aria-label":"Departure",disabled:!m,value:s.origin,onChange:g=>_({origin:g.target.value})},Object.entries(Kl).map(([g,v])=>M.createElement("option",{key:g,value:g},v)))),m&&M.createElement("button",{className:"choose",onClick:f,title:"Pick the start on the map"},M.createElement(wm,null)," ",M.createElement("span",null,"Map")),M.createElement("label",null,M.createElement("small",null,"Charge at"),M.createElement("select",{"aria-label":"Destination",disabled:!m||!p,value:p?.station.id||"",onChange:g=>t(()=>{s.plan(g.target.value),i.fit(s.trip)})},!p&&M.createElement("option",{value:""},"No route available"),s.options.map(g=>M.createElement("option",{key:g.station.id,value:g.station.id},g.station.name))))),m&&M.createElement("div",{className:"row policy"},M.createElement("span",null,"Best means"),M.createElement("span",{className:"segmented"},[["Smart","Ready soonest"],["Nearest","Closest"]].map(([g,v])=>M.createElement("button",{key:g,"aria-pressed":s.policy===g,onClick:()=>_({policy:g})},v)))),M.createElement("button",{className:"primary",disabled:!p,onClick:r},s.phase==="done"?M.createElement(Dm,null):s.running?M.createElement(Rm,{fill:"currentColor"}):M.createElement(Cm,{fill:"currentColor"}),s.phase==="done"?"Plan another trip":m?"Start trip":s.running?"Pause trip":"Resume trip"),M.createElement(tc,{id:"dijkstra",learn:d},"How the route is found")))}function $3({sim:s,mutate:t,reset:i,play:r,open:l,toggleOpen:c,routeTo:f,learn:d}){const p=s.phase==="ready",m=p?null:s.time-s.departure,_=y=>p?y.rank===1?Kn(y.total):null:y.id===s.trip.station.id?Qm[s.phase]:s.forecast(y),g=s.options.map(y=>({...y,id:y.station.id,name:y.station.name})),v=p&&s.policy==="Smart";return M.createElement("section",{className:"board surface"+(l?"":" folded"),"aria-label":"Time to 80%"},M.createElement("div",{className:"boardhead"},M.createElement(Ui,{label:"Reset trip",icon:Dm,onClick:i}),M.createElement(Ui,{label:s.running?"Pause":p?"Start trip":"Resume",onClick:r,disabled:!s.trip||s.phase==="done"},s.running?M.createElement(Rm,{fill:"currentColor"}):M.createElement(Cm,{fill:"currentColor"})),M.createElement("span",{className:"clock"},s.light==="Evening"?M.createElement(ib,null):M.createElement(ob,null),Np(s.time,s.light)),M.createElement("span",{className:"segmented speeds"},[1,2,5,10].map(y=>M.createElement("button",{key:y,"aria-pressed":s.speed===y,"aria-label":y+" times speed",onClick:()=>t(()=>s.speed=y)},y,"×"))),M.createElement(Ix,null),M.createElement("button",{className:"fold",onClick:c,"aria-label":l?"Hide time board":"Show time board"},l?M.createElement(C1,null):M.createElement(L1,null))),l&&(g.length?M.createElement(M.Fragment,null,M.createElement(Px,{rows:g,selected:s.trip?.station.id,elapsed:m,onPick:p?f:void 0,note:v?void 0:p?y=>Kn(y.total):_}),M.createElement(tc,{id:"rank",learn:d},"How ranking works")):M.createElement("p",null,"No station can be reached. Check the roads, the power lines and the battery.")))}function tD({s,sim:t,mutate:i,toggle:r,focus:l,routeTo:c,learn:f}){const d=t.options.find(g=>g.station===s),p=Mo.find(([,g])=>g===s.id),m=!t.cuts.has(zn(...p)),_=t.phase==="ready";return M.createElement(M.Fragment,null,M.createElement("div",{className:"details"},M.createElement("div",{className:"row"},M.createElement("span",{className:"state "+rf(s)},M.createElement("i",null),rf(s)),M.createElement("span",null,s.rate," kW per port")),M.createElement("div",{className:"ports"},s.ports.map((g,v)=>M.createElement("div",{key:v},M.createElement(rb,{className:g?"":"green"}),g?M.createElement(wr,{id:g.id}):M.createElement("strong",null,"Free"),M.createElement("small",null,s.online?g?Math.ceil(g.end-t.time)+" min":"Ready":"Offline")))),M.createElement("div",{className:"row"},"Waiting queue ",M.createElement("strong",null,s.queue.size)),!!s.queue.size&&M.createElement("div",{className:"queue"},[...s.queue.values()].map(g=>M.createElement(wr,{id:g,key:g}))),M.createElement(tc,{id:"queue",learn:f},"How the line works"),s.online&&_&&M.createElement("button",{className:"secondary",disabled:s.queue.size>=8,onClick:()=>i(()=>{t.arrive(s,15),t.plan()})},M.createElement(Y1,null),"Add EV to station")),_&&M.createElement("div",{className:"row setting"},"Power line"," ",M.createElement(us,{label:"Power line",value:m,onChange:()=>r("cuts",zn(...p))})),!s.online&&m&&M.createElement("p",null,"The upstream power line is disconnected. Restore it in Network."),_&&d&&M.createElement("p",null,Kn(d.minutes)," driving, ",Kn(d.wait)," waiting and"," ",Kn(d.charge)," charging."),M.createElement("div",{className:"actions"},M.createElement("button",{className:"secondary",onClick:()=>l(s)},M.createElement(wm,null),"Locate"),d&&_&&M.createElement("button",{className:"primary",onClick:()=>c(s.id)},"Route here")))}function eD({sim:s,toggle:t,open:i,tab:r,setTab:l,learn:c}){const f=s.phase==="ready",d={Grid:"Grid",...Object.fromEntries(s.stations.map(m=>[m.id,m.name]))},p=s.segments;return M.createElement(M.Fragment,null,M.createElement("div",{className:"tabs"},["Stations","Power grid","Roads"].map(m=>M.createElement("button",{key:m,className:r===m?"active":"",onClick:()=>l(m)},m))),r==="Stations"?M.createElement(M.Fragment,null,M.createElement("p",null,"Free ports and vehicles in line"),s.stations.map(m=>M.createElement("button",{className:"row stationrow",key:m.id,onClick:()=>i(m.id)},M.createElement("span",{className:"badge "+rf(m)},M.createElement(Ku,{fill:"currentColor"})),M.createElement("div",null,M.createElement("strong",null,m.name),M.createElement("small",null,m.online?m.queue.size+" waiting":"Offline")),M.createElement("strong",null,af(m),"/4"),M.createElement(WM,null)))):M.createElement(M.Fragment,null,M.createElement("p",null,f?r==="Power grid"?"Switch a power line off to see which stations lose supply.":"Select a numbered road on the map or switch it off here to calculate a detour.":"Reset the trip to edit network connections."),M.createElement(tc,{id:r==="Power grid"?"dsu":"hash",learn:c},r==="Power grid"?"How Voltway finds stations without power":"How a closed road is skipped"),r==="Power grid"?Mo.map(([m,_])=>M.createElement("div",{key:_,className:"row setting"},d[m]," to ",d[_],f&&M.createElement(us,{label:"Line to "+d[_],value:!s.cuts.has(zn(m,_)),onChange:()=>t("cuts",zn(m,_))}),!f&&M.createElement("span",null,s.cuts.has(zn(m,_))?"Off":"On"))):p.map((m,_)=>M.createElement("div",{key:m,className:"row setting"},M.createElement("span",{className:"roadnumber"},_+1),M.createElement("span",{style:{marginRight:"auto"}},s.closed.has(m)?"Closed road":"Route segment"),f?M.createElement(us,{label:"Road "+m,value:!s.closed.has(m),onChange:()=>t("closed",m)}):s.closed.has(m)?"Closed":"Open"))))}function nD({sim:s,learn:t}){const[i,r]=Ee.useState(15),{peak:l,energy:c}=s.stats(i),f=Math.floor(s.time),d=Array.from({length:i},(p,m)=>{const _=(f-i+m+1440)%1440;return s.load.query(_,_+1).sum});return M.createElement(M.Fragment,null,M.createElement("div",{className:"metrics"},M.createElement("div",null,M.createElement(qM,null),"Live load",M.createElement("b",null,s.kw," kW")),M.createElement("div",null,M.createElement(ZM,null),"EVs served",M.createElement("b",null,s.served)),M.createElement("div",null,M.createElement($M,null),"Avg. wait",M.createElement("b",null,(s.totalWait/Math.max(1,s.started)).toFixed(1)," min")),M.createElement("div",null,M.createElement(T1,null),"In queue",M.createElement("b",null,s.stations.reduce((p,m)=>p+m.queue.size,0)))),M.createElement("h3",null,"Power demand"),M.createElement("div",{className:"tabs"},[5,15,30].map(p=>M.createElement("button",{key:p,className:i===p?"active":"",onClick:()=>r(p)},p," min"))),M.createElement("div",{className:"chart"},d.map((p,m)=>M.createElement("div",{key:m,title:Math.round(p)+" kW",style:{height:p/Math.max(l,1)*100+"%"}})),!f&&M.createElement("span",null,"Start a trip to record demand")),M.createElement("div",{className:"row"},M.createElement("small",null,Np(f-i,s.light)),M.createElement("small",null,Np(f,s.light))),M.createElement("div",{className:"row setting"},"Peak demand",M.createElement("strong",null,Math.round(l)," kW")),M.createElement("div",{className:"row setting"},"Energy delivered",M.createElement("strong",null,c.toFixed(1)," kWh")),M.createElement("p",null,"Each bar is one completed minute. The peak and total come from one segment tree query."),M.createElement(tc,{id:"tree",learn:t},"How the segment tree answers"))}function iD({learn:s}){return M.createElement("div",{className:"guide"},M.createElement("h3",null,"Around the city"),M.createElement("p",null,"Drag to pan, scroll or pinch to zoom, and right-drag to turn the view. Select a station to see its ports and waiting line."),M.createElement("p",null,"The blue car makes the real trip. See-through cars show how the other choices would have gone, without using any ports."),M.createElement("h3",null,"Ideas behind it"),M.createElement("p",null,"Choose one to see it running."),M.createElement("ol",{className:"ideas"},Gx.map(t=>M.createElement("li",{key:t.id},M.createElement("button",{onClick:()=>s(t.id)},M.createElement("strong",null,t.title),M.createElement("span",null,t.ask))))))}function aD(){const s=Ee.useRef(null);s.current||(s.current=new ua);const t=s.current,i=Ee.useRef(),r=Ee.useRef(),l=Ee.useRef(null),[,c]=Ee.useReducer(rt=>rt+1,0),[f,d]=Ee.useState(""),[p,m]=Ee.useState(()=>qx()!==null),[_,g]=Ee.useState({}),v=t.phase==="ready",y=f==="Start",[T,R]=Ee.useState("Stations"),E=p?!!_.power:f==="Network"&&T==="Power grid",x=!p&&f==="Network"&&T==="Roads",[O,z]=Ee.useState(!1),[U,H]=Ee.useState(!0),[B,N]=Ee.useState(!1),[I,D]=Ee.useState(!0),[C,G]=Ee.useState(!1),[nt,mt]=Ee.useState(""),_t=Ee.useRef(p);_t.current=p,Ee.useLayoutEffect(()=>{let rt;try{rt=i3(i.current,s,c,G),r.current=rt,c()}catch(wt){console.error(wt),mt("The 3D city needs WebGL 2. Turn it on in your browser and reload.")}const Mt=wt=>{wt.key==="Escape"&&!_t.current&&(i.current?.querySelector("[data-origin]")&&rt?.fit(s.current.trip),d(""),N(!1))};return window.addEventListener("keydown",Mt),()=>{rt?.destroy(),window.removeEventListener("keydown",Mt)}},[]);const lt=r.current,Y=!!f&&!y&&f!=="Network"&&f!=="Analytics";Ee.useLayoutEffect(()=>{r.current?.inset((rt,Mt)=>p?rt<760?{left:0,right:0,top:56,bottom:Mt*.62}:{left:0,right:Math.min(760,Math.max(460,rt*.45))+16,top:72,bottom:0}:rt<760?{left:0,right:0,top:112,bottom:y||O?90:330}:y?{left:20,right:70,top:120,bottom:20}:{left:360,right:Y?372:70,top:76,bottom:U?220:70})},[lt,p,U,Y,y,O]);const ct=rt=>{rt(),c()};function Z(){const{light:rt,battery:Mt,origin:wt,policy:St,demand:Qt,follow:k,speed:At}=t;s.current=Object.assign(new ua,{light:rt,battery:Mt,origin:wt,policy:St,demand:Qt,follow:k,speed:At}),s.current.plan(),lt?.fit(s.current.trip),d(""),z(!1),c()}function Tt(){if(t.phase==="done")return Z();ct(()=>{v?(d(""),t.start(),t.follow&&t.speed<=2&&lt.track()):t.running=!t.running})}function Rt(rt){l.current=t,t.running=!1,history.replaceState(null,"","#demo/"+(rt||"question")),d(""),N(!1),m(!0)}function Wt(){s.current=l.current||new ua,l.current=null,history.replaceState(null,"",location.pathname),m(!1),g({}),lt.showRoutes(!0),requestAnimationFrame(()=>lt.fit(s.current.trip)),c()}function se(rt,Mt){const wt=new Set(t[rt]);wt.has(Mt)?wt.delete(Mt):wt.add(Mt),t[rt]=wt,t.power(),t.plan(),E?lt.reset():lt.fit(t.trip),c()}const ue=t.stations.find(rt=>rt.id===f),V=rt=>ct(()=>{t.plan(rt),lt.fit(t.trip),ue&&d("")}),gt=rt=>{d(""),lt.fly(...vi(rt),2.2)},it=ue?"Network":f==="Network"||f==="Analytics"?f:"Trip",ut=p?!!_.routes:!E&&!x;return M.createElement("main",{className:[p&&"demo-mode",_.camera==="graph"&&"graph-mode",y&&"pick-mode",!p&&(f==="Network"||f==="Analytics")&&"page-mode",Y&&"side-mode"].filter(Boolean).join(" ")},M.createElement("div",{className:"map",ref:i,onPointerDown:rt=>{rt.target.tagName==="CANVAS"&&(N(!1),!y&&f!=="Network"&&f!=="Analytics"&&d(""))}},y&&Object.entries(Kl).map(([rt,Mt])=>M.createElement("div",{className:"anchor","data-origin":rt,key:rt},M.createElement("button",{title:Mt,"aria-label":"Start at "+Mt,className:"junction "+(t.origin===rt?"selected":""),onClick:()=>ct(()=>{t.origin=rt,t.plan(),lt.fit(t.trip),d(""),z(!1)})}))),t.stations.map(rt=>{const Mt=t.options.find(Qt=>Qt.station===rt),wt=t.trip===Mt&&!!Mt,St=ut&&Mt;return M.createElement("div",{key:rt.id,id:"pin-"+rt.id,className:"anchor "+(wt&&ut?"target":""),hidden:y||!p&&!I&&!E},M.createElement("button",{className:"pin "+rf(rt)+(St?" ranked":""),style:St?{"--color":Mt.color}:void 0,onClick:()=>!p&&d(rt.id),tabIndex:p?-1:0,"aria-label":rt.name+" station"},M.createElement("span",{className:"rank"},St?Mt.rank:M.createElement(Ku,{fill:"currentColor"})),M.createElement("span",{className:"label"},M.createElement("strong",null,rt.name),St?M.createElement("small",null,v?Kn(Mt.total):wt?Qm[t.phase]:t.forecast(Mt)):!rt.online&&M.createElement("small",null,"No power"))))}),E&&M.createElement(M.Fragment,null,M.createElement("div",{className:"power"},Mo.map(([rt,Mt])=>M.createElement("div",{key:Mt,"data-link":rt+"|"+Mt,className:t.cuts.has(zn(rt,Mt))?"cut":t.stations.find(wt=>wt.id===Mt).online?"on":"off"}))),M.createElement("div",{className:"anchor",id:"gridpin"},M.createElement("span",{className:"carlabel"},M.createElement(Ku,null),"Grid"))),x&&t.segments.map((rt,Mt)=>M.createElement("div",{className:"anchor",key:rt,"data-segment":rt},M.createElement("button",{className:"roadnumber "+(t.closed.has(rt)?"cut":""),disabled:t.phase!=="ready","aria-label":"Toggle road "+(Mt+1),onClick:()=>se("closed",rt)},Mt+1))),M.createElement("div",{id:"carpin",className:"anchor",hidden:t.phase!=="ready"&&t.phase!=="driving"},M.createElement(wr,{id:"EV-01",className:"carplate"}))),M.createElement("header",{hidden:p},M.createElement("div",{className:"sign gantry"},M.createElement("div",{className:"brand"},M.createElement(Ku,{fill:"currentColor"}),M.createElement("h1",null,"Voltway")),M.createElement("nav",null,K3.map(([rt,Mt])=>M.createElement("button",{key:rt,"aria-label":rt,"aria-current":it===rt?"page":void 0,onClick:()=>{R("Stations"),d(rt==="Trip"?"":rt)}},M.createElement(Mt,null),M.createElement("span",null,rt))))),M.createElement("div",{className:"tools"},M.createElement("button",{className:"demo-button",onClick:()=>Rt()},M.createElement(I1,null),M.createElement("span",null,M.createElement("span",{className:"wide"},"Start "),"DSA demo")),M.createElement("div",{className:"surface"},M.createElement(Ui,{label:"Layers",icon:tb,onClick:()=>N(!B),"aria-expanded":B}),M.createElement(Ui,{label:"Guide",icon:JM,onClick:()=>d("Guide")}),M.createElement(Ui,{label:"Settings",icon:sb,onClick:()=>d("Settings")})),B&&M.createElement("div",{className:"popup surface"},M.createElement("div",{className:"row"},"Light",M.createElement("select",{"aria-label":"Light",value:t.light,onChange:rt=>ct(()=>t.light=rt.target.value)},Object.keys(ix).map(rt=>M.createElement("option",{key:rt},rt)))),M.createElement("div",{className:"row"},"Station labels",M.createElement(us,{label:"Station labels",value:I,onChange:()=>D(!I)})),M.createElement("div",{className:"row"},"View from above",M.createElement(us,{label:"View from above",value:C,onChange:()=>lt.tilt()}))))),y&&M.createElement("div",{className:"pickhint sign"},"Choose where the trip starts",M.createElement(Ui,{icon:Dp,label:"Cancel",onClick:()=>{d(""),lt.fit(t.trip)}})),!p&&M.createElement(M.Fragment,null,M.createElement(J3,{sim:t,mutate:ct,map:lt,play:Tt,collapsed:O,learn:Rt,pick:()=>{d("Start"),N(!1),lt.pickStart()},collapse:()=>z(!O)}),M.createElement($3,{sim:t,mutate:ct,reset:Z,play:Tt,routeTo:V,learn:Rt,open:U,toggleOpen:()=>H(!U)})),M.createElement("div",{className:"maptools"},M.createElement(Ui,{label:"Face north",className:"surface icon compass",onClick:()=>lt.north()},M.createElement("span",{id:"compass"},M.createElement("b",null),M.createElement("i",null))),M.createElement("div",{className:"surface"},M.createElement(Ui,{label:"Zoom in",icon:Y1,onClick:()=>lt.zoom(1.27)}),M.createElement(Ui,{label:"Zoom out",icon:nb,onClick:()=>lt.zoom(1/1.27)}),M.createElement(Ui,{label:"Follow EV-01",icon:wm,onClick:()=>lt.track()}),M.createElement(Ui,{label:"Show the whole city",icon:eb,onClick:()=>lt.reset()}))),!!f&&!y&&!p&&M.createElement("aside",{className:"panel surface"+(Y?"":" page"),key:f},M.createElement("div",{className:"row title"},M.createElement("h2",null,ue?.name||f),M.createElement(Ui,{label:"Close",icon:Dp,onClick:()=>d("")})),M.createElement("div",{className:"content"},ue&&M.createElement(tD,{s:ue,sim:t,mutate:ct,toggle:se,focus:gt,routeTo:V,learn:Rt}),f==="Network"&&M.createElement(eD,{sim:t,toggle:se,open:d,tab:T,learn:Rt,setTab:rt=>{R(rt),rt==="Power grid"&&lt.reset(),rt==="Roads"&&lt.fit(t.trip)}}),f==="Analytics"&&M.createElement(nD,{sim:t,learn:Rt}),f==="Guide"&&M.createElement(iD,{learn:Rt}),f==="Settings"&&M.createElement(M.Fragment,null,M.createElement("div",{className:"row setting"},"Follow the car at 1× and 2×"," ",M.createElement(us,{label:"Automatic follow",value:t.follow,onChange:()=>ct(()=>{t.follow=!t.follow,v||(t.follow?lt.track():lt.fit(t.trip))})})),M.createElement("div",{className:"row setting"},"Other cars keep arriving"," ",M.createElement(us,{label:"Background EV arrivals",value:t.demand,onChange:()=>ct(()=>t.demand=!t.demand)})),M.createElement("p",null,"A car can arrive every 90 simulated seconds during a trip. Turn this off to make the trip match its prediction exactly.")))),p&&lt&&M.createElement(Z3,{simRef:s,map:lt,host:i.current,refresh:c,exit:Wt,onView:g}),nt&&M.createElement("div",{className:"error"},M.createElement("p",{className:"surface"},nt)))}OM.createRoot(document.getElementById("root")).render(M.createElement(aD,null));
