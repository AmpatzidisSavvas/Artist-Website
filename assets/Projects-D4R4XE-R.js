const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/LazyVideo-d3tEqlL2.js","assets/index-BjCnLMgu.js","assets/index-DlO4a9ZT.css"])))=>i.map(i=>d[i]);
import{g as fa,r as N,_ as da,j as u,B as ma,a as pa,R as xr}from"./index-BjCnLMgu.js";import{A as Fn}from"./AnimatedTitle-CQn87M4v.js";import{r as ha}from"./index-Cn_9xEnn.js";import"./index-DSpwt0cg.js";var $e={exports:{}},Be,Ln;function ga(){if(Ln)return Be;Ln=1;var t="SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";return Be=t,Be}var He,zn;function ba(){if(zn)return He;zn=1;var t=ga();function e(){}function n(){}return n.resetWarningCache=e,He=function(){function r(c,f,y,p,g,F){if(F!==t){var O=new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");throw O.name="Invariant Violation",O}}r.isRequired=r;function a(){return r}var o={array:r,bigint:r,bool:r,func:r,number:r,object:r,string:r,symbol:r,any:r,arrayOf:a,element:r,elementType:r,instanceOf:a,node:r,objectOf:a,oneOf:a,oneOfType:a,shape:a,exact:a,checkPropTypes:n,resetWarningCache:e};return o.PropTypes=o,o},He}var Dn;function va(){return Dn||(Dn=1,$e.exports=ba()()),$e.exports}var ya=va();const et=fa(ya),xa=N.lazy(()=>da(()=>import("./LazyVideo-d3tEqlL2.js"),__vite__mapDeps([0,1,2]))),$t=({src:t,title:e,description:n,titleButton:r,href:a,delay:o=4})=>{const c=N.useRef(null),[f,y]=N.useState(!1);return N.useEffect(()=>{const p=c.current;if(!p)return;const g=new IntersectionObserver(([F])=>{F.isIntersecting&&(y(!0),g.unobserve(p))},{threshold:.15,rootMargin:"0px 0px -40px 0px"});return g.observe(p),()=>g.disconnect()},[]),u.jsxs("div",{ref:c,style:{transitionDelay:`${o}ms`},className:`relative size-full overflow-hidden transition-all duration-700 ease-out ${f?"opacity-100 translate-y-0 scale-100":"opacity-0 translate-y-8 scale-[0.98]"}`,children:[u.jsx(N.Suspense,{fallback:u.jsx("div",{className:"absolute inset-0 flex items-center justify-center z-20",children:u.jsxs("div",{className:"flex space-x-2",children:[u.jsx("div",{className:"w-3 h-3 bg-gray-300 rounded-full animate-bounce"}),u.jsx("div",{className:"w-3 h-3 bg-gray-300 rounded-full animate-bounce [animation-delay:-0.3s]"}),u.jsx("div",{className:"w-3 h-3 bg-gray-300 rounded-full animate-bounce [animation-delay:-0.6s]"})]})}),children:u.jsx(xa,{src:t,loop:!0,muted:!0,autoPlay:!0,playsInline:!0,preload:"metadata",className:"absolute left-0 top-0 size-full object-cover object-center"})}),u.jsxs("div",{className:"relative z-10 flex size-full flex-col justify-between p-5 text-blue-50",children:[u.jsxs("div",{children:[u.jsx("h1",{className:"bento-title special-font",children:e}),n&&u.jsx("p",{className:"mt-3 max-w-64 text-xs md:text-base",children:n})]}),r&&a&&u.jsx(ma,{title:r,containerClass:"!bg-yellow-300 flex-center gap-1",href:a})]})]})},Oe=({src:t,delay:e=2})=>{const[n,r]=N.useState(!1),[a,o]=N.useState(!1),c=N.useRef(null),f=()=>{r(!0)};return N.useEffect(()=>{const y=c.current;if(!y)return;const p=new IntersectionObserver(([g])=>{g.isIntersecting&&(o(!0),p.unobserve(y))},{threshold:.15,rootMargin:"0px 0px -40px 0px"});return p.observe(y),()=>p.disconnect()},[]),u.jsxs("div",{ref:c,style:{transitionDelay:`${e}ms`},className:`bento-tilt_2 overflow-hidden transition-all duration-700 ease-out ${a?"opacity-100 translate-y-0 scale-100":"opacity-0 translate-y-8 scale-[0.98]"}`,children:[!n&&u.jsx("div",{className:"absolute inset-0 flex items-center justify-center z-20",children:u.jsxs("div",{className:"flex space-x-2",children:[u.jsx("div",{className:"w-3 h-3 bg-gray-300 rounded-full animate-bounce"}),u.jsx("div",{className:"w-3 h-3 bg-gray-300 rounded-full animate-bounce [animation-delay:-0.3s]"}),u.jsx("div",{className:"w-3 h-3 bg-gray-300 rounded-full animate-bounce [animation-delay:-0.6s]"})]})}),u.jsx("video",{src:t,loop:!0,muted:!0,autoPlay:!0,preload:"metadata",onCanPlay:f,playsInline:!0,style:{pointerEvents:"none"},className:"size-full object-cover object-center"})]})};var Se={},Wn;function wa(){if(Wn)return Se;Wn=1,Object.defineProperty(Se,"__esModule",{value:!0});var t=pa();function e(i){return Array.prototype.slice.call(i)}function n(i,h){var l=Math.floor(i);return l===h||l+1===h?i:h}function r(){return Date.now()}function a(i,h,l){if(h="data-keen-slider-"+h,l===null)return i.removeAttribute(h);i.setAttribute(h,l||"")}function o(i,h){return h=h||document,typeof i=="function"&&(i=i(h)),Array.isArray(i)?i:typeof i=="string"?e(h.querySelectorAll(i)):i instanceof HTMLElement?[i]:i instanceof NodeList?e(i):[]}function c(i){i.raw&&(i=i.raw),i.cancelable&&!i.defaultPrevented&&i.preventDefault()}function f(i){i.raw&&(i=i.raw),i.stopPropagation&&i.stopPropagation()}function y(){var i=[];return{add:function(h,l,S,P){h.addListener?h.addListener(S):h.addEventListener(l,S,P),i.push([h,l,S,P])},input:function(h,l,S,P){this.add(h,l,function(E){return function(k){k.nativeEvent&&(k=k.nativeEvent);var K=k.changedTouches||[],X=k.targetTouches||[],M=k.detail&&k.detail.x?k.detail:null;return E({id:M?M.identifier?M.identifier:"i":X[0]?X[0]?X[0].identifier:"e":"d",idChanged:M?M.identifier?M.identifier:"i":K[0]?K[0]?K[0].identifier:"e":"d",raw:k,x:M&&M.x?M.x:X[0]?X[0].screenX:M?M.x:k.pageX,y:M&&M.y?M.y:X[0]?X[0].screenY:M?M.y:k.pageY})}}(S),P)},purge:function(){i.forEach(function(h){h[0].removeListener?h[0].removeListener(h[2]):h[0].removeEventListener(h[1],h[2],h[3])}),i=[]}}}function p(i,h,l){return Math.min(Math.max(i,h),l)}function g(i){return(i>0?1:0)-(i<0?1:0)||+i}function F(i){var h=i.getBoundingClientRect();return{height:n(h.height,i.offsetHeight),width:n(h.width,i.offsetWidth)}}function O(i,h,l,S){var P=i&&i[h];return P==null?l:S&&typeof P=="function"?P():P}function U(i){return Math.round(1e6*i)/1e6}function lt(i,h){if(i===h)return!0;var l=typeof i;if(l!==typeof h)return!1;if(l!=="object"||i===null||h===null)return l==="function"&&i.toString()===h.toString();if(i.length!==h.length||Object.getOwnPropertyNames(i).length!==Object.getOwnPropertyNames(h).length)return!1;for(var S in i)if(!lt(i[S],h[S]))return!1;return!0}var st=function(){return st=Object.assign||function(i){for(var h,l=1,S=arguments.length;l<S;l++)for(var P in h=arguments[l])Object.prototype.hasOwnProperty.call(h,P)&&(i[P]=h[P]);return i},st.apply(this,arguments)};function dt(i,h,l){for(var S,P=0,E=h.length;P<E;P++)!S&&P in h||(S||(S=Array.prototype.slice.call(h,0,P)),S[P]=h[P]);return i.concat(S||Array.prototype.slice.call(h))}function bt(i){var h,l,S,P,E,k;function K(Z){k||(k=Z),X(!0);var Q=Z-k;Q>S&&(Q=S);var W=P[l];if(W[3]<Q)return l++,K(Z);var q=W[2],rt=W[4],D=W[0],Y=W[1]*(0,W[5])(rt===0?1:(Q-q)/rt);if(Y&&i.track.to(D+Y),Q<S)return tt();k=null,X(!1),M(null),i.emit("animationEnded")}function X(Z){h.active=Z}function M(Z){h.targetIdx=Z}function tt(){var Z;Z=K,E=window.requestAnimationFrame(Z)}function ct(){var Z;Z=E,window.cancelAnimationFrame(Z),X(!1),M(null),k&&i.emit("animationStopped"),k=null}return h={active:!1,start:function(Z){if(ct(),i.track.details){var Q=0,W=i.track.details.position;l=0,S=0,P=Z.map(function(q){var rt,D=Number(W),Y=(rt=q.earlyExit)!==null&&rt!==void 0?rt:q.duration,L=q.easing,ht=q.distance*L(Y/q.duration)||0;W+=ht;var $=S;return S+=Y,Q+=ht,[D,q.distance,$,S,q.duration,L]}),M(i.track.distToIdx(Q)),tt(),i.emit("animationStarted")}},stop:ct,targetIdx:null}}function mt(i){var h,l,S,P,E,k,K,X,M,tt,ct,Z,Q,W,q=1/0,rt=[],D=null,Y=0;function L(z){ft(Y+z)}function ht(z){var j=$(Y+z).abs;return V(j)?j:null}function $(z){var j=Math.floor(Math.abs(U(z/l))),x=U((z%l+l)%l);x===l&&(x=0);var B=g(z),R=K.indexOf(dt([],K).reduce(function(nt,at){return Math.abs(at-x)<Math.abs(nt-x)?at:nt})),G=R;return B<0&&j++,R===k&&(G=0,j+=B>0?1:-1),{abs:G+j*k*B,origin:R,rel:G}}function ot(z,j,x){var B;if(j||!vt())return I(z,x);if(!V(z))return null;var R=$(x??Y),G=R.abs,nt=z-R.rel,at=G+nt;B=I(at);var yt=I(at-k*g(nt));return(yt!==null&&Math.abs(yt)<Math.abs(B)||B===null)&&(B=yt),U(B)}function I(z,j){if(j==null&&(j=U(Y)),!V(z)||z===null)return null;z=Math.round(z);var x=$(j),B=x.abs,R=x.rel,G=x.origin,nt=Et(z),at=(j%l+l)%l,yt=K[G],Ct=Math.floor((z-(B-R))/k)*l;return U(yt-at-yt+K[nt]+Ct+(G===k?l:0))}function V(z){return it(z)===z}function it(z){return p(z,M,tt)}function vt(){return P.loop}function Et(z){return(z%k+k)%k}function ft(z){var j;j=z-Y,rt.push({distance:j,timestamp:r()}),rt.length>6&&(rt=rt.slice(-6)),Y=U(z);var x=C().abs;if(x!==D){var B=D!==null;D=x,B&&i.emit("slideChanged")}}function C(z){var j=z?null:function(){if(k){var x=vt(),B=x?(Y%l+l)%l:Y,R=(x?Y%l:Y)-E[0][2],G=0-(R<0&&x?l-Math.abs(R):R),nt=0,at=$(Y),yt=at.abs,Ct=at.rel,Zt=E[Ct][2],Jt=E.map(function(Nt,le){var xt=G+nt;(xt<0-Nt[0]||xt>1)&&(xt+=(Math.abs(xt)>l-1&&x?l:0)*g(-xt));var Qt=le-Ct,xe=g(Qt),qt=Qt+yt;x&&(xe===-1&&xt>Zt&&(qt+=k),xe===1&&xt<Zt&&(qt-=k),ct!==null&&qt<ct&&(xt+=l),Z!==null&&qt>Z&&(xt-=l));var we=xt+Nt[0]+Nt[1],te=Math.max(xt>=0&&we<=1?1:we<0||xt>1?0:xt<0?Math.min(1,(Nt[0]+xt)/Nt[0]):(1-xt)/Nt[0],0);return nt+=Nt[0]+Nt[1],{abs:qt,distance:P.rtl?-1*xt+1-Nt[0]:xt,portion:te,size:Nt[0]}});return yt=it(yt),Ct=Et(yt),{abs:it(yt),length:S,max:W,maxIdx:tt,min:Q,minIdx:M,position:Y,progress:x?B/l:Y/S,rel:Ct,slides:Jt,slidesLength:l}}}();return h.details=j,i.emit("detailsChanged"),j}return h={absToRel:Et,add:L,details:null,distToIdx:ht,idxToDist:ot,init:function(z){if(function(){if(P=i.options,E=(P.trackConfig||[]).map(function(R){return[O(R,"size",1),O(R,"spacing",0),O(R,"origin",0)]}),k=E.length){l=U(E.reduce(function(R,G){return R+G[0]+G[1]},0));var x,B=k-1;S=U(l+E[0][2]-E[B][0]-E[B][2]-E[B][1]),K=E.reduce(function(R,G){if(!R)return[0];var nt=E[R.length-1],at=R[R.length-1]+(nt[0]+nt[2])+nt[1];return at-=G[2],R[R.length-1]>at&&(at=R[R.length-1]),at=U(at),R.push(at),(!x||x<at)&&(X=R.length-1),x=at,R},null),S===0&&(X=0),K.push(U(l))}}(),!k)return C(!0);var j;(function(){var x=i.options.range,B=i.options.loop;ct=M=B?O(B,"min",-1/0):0,Z=tt=B?O(B,"max",q):X;var R=O(x,"min",null),G=O(x,"max",null);R!==null&&(M=R),G!==null&&(tt=G),Q=M===-1/0?M:i.track.idxToDist(M||0,!0,0),W=tt===q?tt:ot(tt,!0,0),G===null&&(Z=tt),O(x,"align",!1)&&tt!==q&&E[Et(tt)][2]===0&&(W-=1-E[Et(tt)][0],tt=ht(W-Y)),Q=U(Q),W=U(W)})(),j=z,Number(j)===j?L(I(it(z))):C()},to:ft,velocity:function(){var z=r(),j=rt.reduce(function(x,B){var R=B.distance,G=B.timestamp;return z-G>200||(g(R)!==g(x.distance)&&x.distance&&(x={distance:0,lastTimestamp:0,time:0}),x.time&&(x.distance+=R),x.lastTimestamp&&(x.time+=G-x.lastTimestamp),x.lastTimestamp=G),x},{distance:0,lastTimestamp:0,time:0});return j.distance/j.time||0}}}function ut(i){var h,l,S,P,E,k,K,X;function M(D){return 2*D}function tt(D){return p(D,K,X)}function ct(D){return 1-Math.pow(1-D,3)}function Z(){return S?i.track.velocity():0}function Q(){rt();var D=i.options.mode==="free-snap",Y=i.track,L=Z();P=g(L);var ht=i.track.details,$=[];if(L||!D){var ot=W(L),I=ot.dist,V=ot.dur;if(V=M(V),I*=P,D){var it=Y.idxToDist(Y.distToIdx(I),!0);it&&(I=it)}$.push({distance:I,duration:V,easing:ct});var vt=ht.position,Et=vt+I;if(Et<E||Et>k){var ft=Et<E?E-vt:k-vt,C=0,z=L;if(g(ft)===P){var j=Math.min(Math.abs(ft)/Math.abs(I),1),x=function(G){return 1-Math.pow(1-G,1/3)}(j)*V;$[0].earlyExit=x,z=L*(1-j)}else $[0].earlyExit=0,C+=ft;var B=W(z,100),R=B.dist*P;i.options.rubberband&&($.push({distance:R,duration:M(B.dur),easing:ct}),$.push({distance:-R+C,duration:500,easing:ct}))}i.animator.start($)}else i.moveToIdx(tt(ht.abs),!0,{duration:500,easing:function(G){return 1+--G*G*G*G*G}})}function W(D,Y){Y===void 0&&(Y=1e3);var L=147e-9+(D=Math.abs(D))/Y;return{dist:Math.pow(D,2)/L,dur:D/L}}function q(){var D=i.track.details;D&&(E=D.min,k=D.max,K=D.minIdx,X=D.maxIdx)}function rt(){i.animator.stop()}i.on("updated",q),i.on("optionsChanged",q),i.on("created",q),i.on("dragStarted",function(){S=!1,rt(),h=l=i.track.details.abs}),i.on("dragChecked",function(){S=!0}),i.on("dragEnded",function(){var D=i.options.mode;D==="snap"&&function(){var Y=i.track,L=i.track.details,ht=L.position,$=g(Z());(ht>k||ht<E)&&($=0);var ot=h+$;L.slides[Y.absToRel(ot)].portion===0&&(ot-=$),h!==l&&(ot=l),g(Y.idxToDist(ot,!0))!==$&&(ot+=$),ot=tt(ot);var I=Y.idxToDist(ot,!0);i.animator.start([{distance:I,duration:500,easing:function(V){return 1+--V*V*V*V*V}}])}(),D!=="free"&&D!=="free-snap"||Q()}),i.on("dragged",function(){l=i.track.details.abs})}function kt(i){var h,l,S,P,E,k,K,X,M,tt,ct,Z,Q,W,q,rt,D,Y,L=y();function ht(C){if(k&&X===C.id){var z=V(C);if(M){if(!I(C))return ot(C);tt=z,M=!1,i.emit("dragChecked")}if(rt)return tt=z;c(C);var j=function(B){if(D===-1/0&&Y===1/0)return B;var R=i.track.details,G=R.length,nt=R.position,at=p(B,D-nt,Y-nt);if(G===0)return 0;if(!i.options.rubberband)return at;if(nt<=Y&&nt>=D||nt<D&&l>0||nt>Y&&l<0)return B;var yt=(nt<D?nt-D:nt-Y)/G,Ct=P*G,Zt=Math.abs(yt*Ct),Jt=Math.max(0,1-Zt/E*2);return Jt*Jt*B}(K(tt-z)/P*S);l=g(j);var x=i.track.details.position;(x>D&&x<Y||x===D&&l>0||x===Y&&l<0)&&f(C),ct+=j,!Z&&Math.abs(ct*P)>5&&(Z=!0),i.track.add(j),tt=z,i.emit("dragged")}}function $(C){!k&&i.track.details&&i.track.details.length&&(ct=0,k=!0,Z=!1,M=!0,X=C.id,I(C),tt=V(C),i.emit("dragStarted"))}function ot(C){k&&X===C.idChanged&&(k=!1,i.emit("dragEnded"))}function I(C){var z=it(),j=z?C.y:C.x,x=z?C.x:C.y,B=Q!==void 0&&W!==void 0&&Math.abs(W-x)<=Math.abs(Q-j);return Q=j,W=x,B}function V(C){return it()?C.y:C.x}function it(){return i.options.vertical}function vt(){P=i.size,E=it()?window.innerHeight:window.innerWidth;var C=i.track.details;C&&(D=C.min,Y=C.max)}function Et(C){Z&&(f(C),c(C))}function ft(){if(L.purge(),i.options.drag&&!i.options.disabled){var C;C=i.options.dragSpeed||1,K=typeof C=="function"?C:function(j){return j*C},S=i.options.rtl?-1:1,vt(),h=i.container,function(){var j="data-keen-slider-clickable";o("[".concat(j,"]:not([").concat(j,"=false])"),h).map(function(x){L.add(x,"dragstart",f),L.add(x,"mousedown",f),L.add(x,"touchstart",f)})}(),L.add(h,"dragstart",function(j){c(j)}),L.add(h,"click",Et,{capture:!0}),L.input(h,"ksDragStart",$),L.input(h,"ksDrag",ht),L.input(h,"ksDragEnd",ot),L.input(h,"mousedown",$),L.input(h,"mousemove",ht),L.input(h,"mouseleave",ot),L.input(h,"mouseup",ot),L.input(h,"touchstart",$,{passive:!0}),L.input(h,"touchmove",ht,{passive:!1}),L.input(h,"touchend",ot),L.input(h,"touchcancel",ot),L.add(window,"wheel",function(j){k&&c(j)});var z="data-keen-slider-scrollable";o("[".concat(z,"]:not([").concat(z,"=false])"),i.container).map(function(j){return function(x){var B;L.input(x,"touchstart",function(R){B=V(R),rt=!0,q=!0},{passive:!0}),L.input(x,"touchmove",function(R){var G=it(),nt=G?x.scrollHeight-x.clientHeight:x.scrollWidth-x.clientWidth,at=B-V(R),yt=G?x.scrollTop:x.scrollLeft,Ct=G&&x.style.overflowY==="scroll"||!G&&x.style.overflowX==="scroll";if(B=V(R),(at<0&&yt>0||at>0&&yt<nt)&&q&&Ct)return rt=!0;q=!1,c(R),rt=!1}),L.input(x,"touchend",function(){rt=!1})}(j)})}}i.on("updated",vt),i.on("optionsChanged",ft),i.on("created",ft),i.on("destroyed",L.purge)}function pt(i){var h,l,S=null;function P(Q,W,q){i.animator.active?k(Q,W,q):requestAnimationFrame(function(){return k(Q,W,q)})}function E(){P(!1,!1,l)}function k(Q,W,q){var rt=0,D=i.size,Y=i.track.details;if(Y&&h){var L=Y.slides;h.forEach(function(ht,$){if(Q)!S&&W&&X(ht,null,q),M(ht,null,q);else{if(!L[$])return;var ot=L[$].size*D;!S&&W&&X(ht,ot,q),M(ht,L[$].distance*D-rt,q),rt+=ot}})}}function K(Q){return i.options.renderMode==="performance"?Math.round(Q):Q}function X(Q,W,q){var rt=q?"height":"width";W!==null&&(W=K(W)+"px"),Q.style["min-"+rt]=W,Q.style["max-"+rt]=W}function M(Q,W,q){if(W!==null){W=K(W);var rt=q?W:0;W="translate3d(".concat(q?0:W,"px, ").concat(rt,"px, 0)")}Q.style.transform=W,Q.style["-webkit-transform"]=W}function tt(){h&&(k(!0,!0,l),h=null),i.on("detailsChanged",E,!0)}function ct(){P(!1,!0,l)}function Z(){tt(),l=i.options.vertical,i.options.disabled||i.options.renderMode==="custom"||(S=O(i.options.slides,"perView",null)==="auto",i.on("detailsChanged",E),(h=i.slides).length&&ct())}i.on("created",Z),i.on("optionsChanged",Z),i.on("beforeOptionsChanged",function(){tt()}),i.on("updated",ct),i.on("destroyed",tt)}function wt(i,h){return function(l){var S,P,E,k,K,X=y();function M(I){var V;a(l.container,"reverse",(V=l.container,window.getComputedStyle(V,null).getPropertyValue("direction")!=="rtl"||I?null:"")),a(l.container,"v",l.options.vertical&&!I?"":null),a(l.container,"disabled",l.options.disabled&&!I?"":null)}function tt(){ct()&&rt()}function ct(){var I=null;if(k.forEach(function(it){it.matches&&(I=it.__media)}),I===S)return!1;S||l.emit("beforeOptionsChanged"),S=I;var V=I?E.breakpoints[I]:E;return l.options=st(st({},E),V),M(),$(),ot(),Y(),!0}function Z(I){var V=F(I);return(l.options.vertical?V.height:V.width)/l.size||1}function Q(){return l.options.trackConfig.length}function W(I){for(var V in S=!1,E=st(st({},h),I),X.purge(),P=l.size,k=[],E.breakpoints||[]){var it=window.matchMedia(V);it.__media=V,k.push(it),X.add(it,"change",tt)}X.add(window,"orientationchange",ht),X.add(window,"resize",L),ct()}function q(I){l.animator.stop();var V=l.track.details;l.track.init(I??(V?V.abs:0))}function rt(I){q(I),l.emit("optionsChanged")}function D(I,V){if(I)return W(I),void rt(V);$(),ot();var it=Q();Y(),Q()!==it?rt(V):q(V),l.emit("updated")}function Y(){var I=l.options.slides;if(typeof I=="function")return l.options.trackConfig=I(l.size,l.slides);for(var V=l.slides,it=V.length,vt=typeof I=="number"?I:O(I,"number",it,!0),Et=[],ft=O(I,"perView",1,!0),C=O(I,"spacing",0,!0)/l.size||0,z=ft==="auto"?C:C/ft,j=O(I,"origin","auto"),x=0,B=0;B<vt;B++){var R=ft==="auto"?Z(V[B]):1/ft-C+z,G=j==="center"?.5-R/2:j==="auto"?0:j;Et.push({origin:G,size:R,spacing:C}),x+=R}if(x+=C*(vt-1),j==="auto"&&!l.options.loop&&ft!==1){var nt=0;Et.map(function(at){var yt=x-nt;return nt+=at.size+C,yt>=1||(at.origin=1-yt-(x>1?0:1-x)),at})}l.options.trackConfig=Et}function L(){$();var I=l.size;l.options.disabled||I===P||(P=I,D())}function ht(){L(),setTimeout(L,500),setTimeout(L,2e3)}function $(){var I=F(l.container);l.size=(l.options.vertical?I.height:I.width)||1}function ot(){l.slides=o(l.options.selector,l.container)}l.container=(K=o(i,document)).length?K[0]:null,l.destroy=function(){X.purge(),l.emit("destroyed"),M(!0)},l.prev=function(){l.moveToIdx(l.track.details.abs-1,!0)},l.next=function(){l.moveToIdx(l.track.details.abs+1,!0)},l.update=D,W(l.options)}}var At=function(i,h,l){try{return function(S,P){var E,k={};return E={emit:function(K){k[K]&&k[K].forEach(function(M){M(E)});var X=E.options&&E.options[K];X&&X(E)},moveToIdx:function(K,X,M){var tt=E.track.idxToDist(K,X);if(tt){var ct=E.options.defaultAnimation;E.animator.start([{distance:tt,duration:O(M||ct,"duration",500),easing:O(M||ct,"easing",function(Z){return 1+--Z*Z*Z*Z*Z})}])}},on:function(K,X,M){M===void 0&&(M=!1),k[K]||(k[K]=[]);var tt=k[K].indexOf(X);tt>-1?M&&delete k[K][tt]:M||k[K].push(X)},options:S},function(){if(E.track=mt(E),E.animator=bt(E),P)for(var K=0,X=P;K<X.length;K++)(0,X[K])(E);E.track.init(E.options.initial||0),E.emit("created")}(),E}(h,dt([wt(i,{drag:!0,mode:"snap",renderMode:"precision",rubberband:!0,selector:".keen-slider__slide"}),pt,kt,ut],l||[],!0))}catch(S){console.error(S)}};return Se.useKeenSlider=function(i,h){var l=t.useRef(null),S=t.useRef(!1),P=t.useRef(i),E=t.useCallback(function(k){k?(P.current=i,l.current=new At(k,i,h),S.current=!1):(l.current&&l.current.destroy&&l.current.destroy(),l.current=null)},[]);return t.useEffect(function(){lt(P.current,i)||(P.current=i,l.current&&l.current.update(P.current))},[i]),[E,l]},Se}var ka=wa();/*!
 * Font Awesome Free 6.7.2 by @fontawesome - https://fontawesome.com
 * License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License)
 * Copyright 2024 Fonticons, Inc.
 */function Aa(t,e,n){return(e=Oa(e))in t?Object.defineProperty(t,e,{value:n,enumerable:!0,configurable:!0,writable:!0}):t[e]=n,t}function Yn(t,e){var n=Object.keys(t);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(t);e&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(t,a).enumerable})),n.push.apply(n,r)}return n}function b(t){for(var e=1;e<arguments.length;e++){var n=arguments[e]!=null?arguments[e]:{};e%2?Yn(Object(n),!0).forEach(function(r){Aa(t,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(n)):Yn(Object(n)).forEach(function(r){Object.defineProperty(t,r,Object.getOwnPropertyDescriptor(n,r))})}return t}function Ea(t,e){if(typeof t!="object"||!t)return t;var n=t[Symbol.toPrimitive];if(n!==void 0){var r=n.call(t,e||"default");if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(t)}function Oa(t){var e=Ea(t,"string");return typeof e=="symbol"?e:e+""}const $n=()=>{};let xn={},wr={},kr=null,Ar={mark:$n,measure:$n};try{typeof window<"u"&&(xn=window),typeof document<"u"&&(wr=document),typeof MutationObserver<"u"&&(kr=MutationObserver),typeof performance<"u"&&(Ar=performance)}catch{}const{userAgent:Bn=""}=xn.navigator||{},Ht=xn,gt=wr,Hn=kr,Pe=Ar;Ht.document;const Wt=!!gt.documentElement&&!!gt.head&&typeof gt.addEventListener=="function"&&typeof gt.createElement=="function",Er=~Bn.indexOf("MSIE")||~Bn.indexOf("Trident/");var Sa=/fa(s|r|l|t|d|dr|dl|dt|b|k|kd|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,Pa=/Font ?Awesome ?([56 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit)?.*/i,Or={classic:{fa:"solid",fas:"solid","fa-solid":"solid",far:"regular","fa-regular":"regular",fal:"light","fa-light":"light",fat:"thin","fa-thin":"thin",fab:"brands","fa-brands":"brands"},duotone:{fa:"solid",fad:"solid","fa-solid":"solid","fa-duotone":"solid",fadr:"regular","fa-regular":"regular",fadl:"light","fa-light":"light",fadt:"thin","fa-thin":"thin"},sharp:{fa:"solid",fass:"solid","fa-solid":"solid",fasr:"regular","fa-regular":"regular",fasl:"light","fa-light":"light",fast:"thin","fa-thin":"thin"},"sharp-duotone":{fa:"solid",fasds:"solid","fa-solid":"solid",fasdr:"regular","fa-regular":"regular",fasdl:"light","fa-light":"light",fasdt:"thin","fa-thin":"thin"}},Ca={GROUP:"duotone-group",SWAP_OPACITY:"swap-opacity",PRIMARY:"primary",SECONDARY:"secondary"},Sr=["fa-classic","fa-duotone","fa-sharp","fa-sharp-duotone"],Pt="classic",Re="duotone",_a="sharp",Na="sharp-duotone",Pr=[Pt,Re,_a,Na],Ma={classic:{900:"fas",400:"far",normal:"far",300:"fal",100:"fat"},duotone:{900:"fad",400:"fadr",300:"fadl",100:"fadt"},sharp:{900:"fass",400:"fasr",300:"fasl",100:"fast"},"sharp-duotone":{900:"fasds",400:"fasdr",300:"fasdl",100:"fasdt"}},Ia={"Font Awesome 6 Free":{900:"fas",400:"far"},"Font Awesome 6 Pro":{900:"fas",400:"far",normal:"far",300:"fal",100:"fat"},"Font Awesome 6 Brands":{400:"fab",normal:"fab"},"Font Awesome 6 Duotone":{900:"fad",400:"fadr",normal:"fadr",300:"fadl",100:"fadt"},"Font Awesome 6 Sharp":{900:"fass",400:"fasr",normal:"fasr",300:"fasl",100:"fast"},"Font Awesome 6 Sharp Duotone":{900:"fasds",400:"fasdr",normal:"fasdr",300:"fasdl",100:"fasdt"}},ja=new Map([["classic",{defaultShortPrefixId:"fas",defaultStyleId:"solid",styleIds:["solid","regular","light","thin","brands"],futureStyleIds:[],defaultFontWeight:900}],["sharp",{defaultShortPrefixId:"fass",defaultStyleId:"solid",styleIds:["solid","regular","light","thin"],futureStyleIds:[],defaultFontWeight:900}],["duotone",{defaultShortPrefixId:"fad",defaultStyleId:"solid",styleIds:["solid","regular","light","thin"],futureStyleIds:[],defaultFontWeight:900}],["sharp-duotone",{defaultShortPrefixId:"fasds",defaultStyleId:"solid",styleIds:["solid","regular","light","thin"],futureStyleIds:[],defaultFontWeight:900}]]),Ta={classic:{solid:"fas",regular:"far",light:"fal",thin:"fat",brands:"fab"},duotone:{solid:"fad",regular:"fadr",light:"fadl",thin:"fadt"},sharp:{solid:"fass",regular:"fasr",light:"fasl",thin:"fast"},"sharp-duotone":{solid:"fasds",regular:"fasdr",light:"fasdl",thin:"fasdt"}},Ra=["fak","fa-kit","fakd","fa-kit-duotone"],Un={kit:{fak:"kit","fa-kit":"kit"},"kit-duotone":{fakd:"kit-duotone","fa-kit-duotone":"kit-duotone"}},Fa=["kit"],La={kit:{"fa-kit":"fak"},"kit-duotone":{"fa-kit-duotone":"fakd"}},za=["fak","fakd"],Da={kit:{fak:"fa-kit"},"kit-duotone":{fakd:"fa-kit-duotone"}},Xn={kit:{kit:"fak"},"kit-duotone":{"kit-duotone":"fakd"}},Ce={GROUP:"duotone-group",SWAP_OPACITY:"swap-opacity",PRIMARY:"primary",SECONDARY:"secondary"},Wa=["fa-classic","fa-duotone","fa-sharp","fa-sharp-duotone"],Ya=["fak","fa-kit","fakd","fa-kit-duotone"],$a={"Font Awesome Kit":{400:"fak",normal:"fak"},"Font Awesome Kit Duotone":{400:"fakd",normal:"fakd"}},Ba={classic:{"fa-brands":"fab","fa-duotone":"fad","fa-light":"fal","fa-regular":"far","fa-solid":"fas","fa-thin":"fat"},duotone:{"fa-regular":"fadr","fa-light":"fadl","fa-thin":"fadt"},sharp:{"fa-solid":"fass","fa-regular":"fasr","fa-light":"fasl","fa-thin":"fast"},"sharp-duotone":{"fa-solid":"fasds","fa-regular":"fasdr","fa-light":"fasdl","fa-thin":"fasdt"}},Ha={classic:["fas","far","fal","fat","fad"],duotone:["fadr","fadl","fadt"],sharp:["fass","fasr","fasl","fast"],"sharp-duotone":["fasds","fasdr","fasdl","fasdt"]},Qe={classic:{fab:"fa-brands",fad:"fa-duotone",fal:"fa-light",far:"fa-regular",fas:"fa-solid",fat:"fa-thin"},duotone:{fadr:"fa-regular",fadl:"fa-light",fadt:"fa-thin"},sharp:{fass:"fa-solid",fasr:"fa-regular",fasl:"fa-light",fast:"fa-thin"},"sharp-duotone":{fasds:"fa-solid",fasdr:"fa-regular",fasdl:"fa-light",fasdt:"fa-thin"}},Ua=["fa-solid","fa-regular","fa-light","fa-thin","fa-duotone","fa-brands"],tn=["fa","fas","far","fal","fat","fad","fadr","fadl","fadt","fab","fass","fasr","fasl","fast","fasds","fasdr","fasdl","fasdt",...Wa,...Ua],Xa=["solid","regular","light","thin","duotone","brands"],Cr=[1,2,3,4,5,6,7,8,9,10],qa=Cr.concat([11,12,13,14,15,16,17,18,19,20]),Va=[...Object.keys(Ha),...Xa,"2xs","xs","sm","lg","xl","2xl","beat","border","fade","beat-fade","bounce","flip-both","flip-horizontal","flip-vertical","flip","fw","inverse","layers-counter","layers-text","layers","li","pull-left","pull-right","pulse","rotate-180","rotate-270","rotate-90","rotate-by","shake","spin-pulse","spin-reverse","spin","stack-1x","stack-2x","stack","ul",Ce.GROUP,Ce.SWAP_OPACITY,Ce.PRIMARY,Ce.SECONDARY].concat(Cr.map(t=>"".concat(t,"x"))).concat(qa.map(t=>"w-".concat(t))),Ga={"Font Awesome 5 Free":{900:"fas",400:"far"},"Font Awesome 5 Pro":{900:"fas",400:"far",normal:"far",300:"fal"},"Font Awesome 5 Brands":{400:"fab",normal:"fab"},"Font Awesome 5 Duotone":{900:"fad"}};const zt="___FONT_AWESOME___",en=16,_r="fa",Nr="svg-inline--fa",Gt="data-fa-i2svg",nn="data-fa-pseudo-element",Ka="data-fa-pseudo-element-pending",wn="data-prefix",kn="data-icon",qn="fontawesome-i2svg",Za="async",Ja=["HTML","HEAD","STYLE","SCRIPT"],Mr=(()=>{try{return!0}catch{return!1}})();function ve(t){return new Proxy(t,{get(e,n){return n in e?e[n]:e[Pt]}})}const Ir=b({},Or);Ir[Pt]=b(b(b(b({},{"fa-duotone":"duotone"}),Or[Pt]),Un.kit),Un["kit-duotone"]);const Qa=ve(Ir),rn=b({},Ta);rn[Pt]=b(b(b(b({},{duotone:"fad"}),rn[Pt]),Xn.kit),Xn["kit-duotone"]);const Vn=ve(rn),an=b({},Qe);an[Pt]=b(b({},an[Pt]),Da.kit);const An=ve(an),on=b({},Ba);on[Pt]=b(b({},on[Pt]),La.kit);ve(on);const to=Sa,jr="fa-layers-text",eo=Pa,no=b({},Ma);ve(no);const ro=["class","data-prefix","data-icon","data-fa-transform","data-fa-mask"],Ue=Ca,ao=[...Fa,...Va],pe=Ht.FontAwesomeConfig||{};function oo(t){var e=gt.querySelector("script["+t+"]");if(e)return e.getAttribute(t)}function io(t){return t===""?!0:t==="false"?!1:t==="true"?!0:t}gt&&typeof gt.querySelector=="function"&&[["data-family-prefix","familyPrefix"],["data-css-prefix","cssPrefix"],["data-family-default","familyDefault"],["data-style-default","styleDefault"],["data-replacement-class","replacementClass"],["data-auto-replace-svg","autoReplaceSvg"],["data-auto-add-css","autoAddCss"],["data-auto-a11y","autoA11y"],["data-search-pseudo-elements","searchPseudoElements"],["data-observe-mutations","observeMutations"],["data-mutate-approach","mutateApproach"],["data-keep-original-source","keepOriginalSource"],["data-measure-performance","measurePerformance"],["data-show-missing-icons","showMissingIcons"]].forEach(e=>{let[n,r]=e;const a=io(oo(n));a!=null&&(pe[r]=a)});const Tr={styleDefault:"solid",familyDefault:Pt,cssPrefix:_r,replacementClass:Nr,autoReplaceSvg:!0,autoAddCss:!0,autoA11y:!0,searchPseudoElements:!1,observeMutations:!0,mutateApproach:"async",keepOriginalSource:!0,measurePerformance:!1,showMissingIcons:!0};pe.familyPrefix&&(pe.cssPrefix=pe.familyPrefix);const se=b(b({},Tr),pe);se.autoReplaceSvg||(se.observeMutations=!1);const _={};Object.keys(Tr).forEach(t=>{Object.defineProperty(_,t,{enumerable:!0,set:function(e){se[t]=e,he.forEach(n=>n(_))},get:function(){return se[t]}})});Object.defineProperty(_,"familyPrefix",{enumerable:!0,set:function(t){se.cssPrefix=t,he.forEach(e=>e(_))},get:function(){return se.cssPrefix}});Ht.FontAwesomeConfig=_;const he=[];function so(t){return he.push(t),()=>{he.splice(he.indexOf(t),1)}}const Bt=en,Ft={size:16,x:0,y:0,rotate:0,flipX:!1,flipY:!1};function co(t){if(!t||!Wt)return;const e=gt.createElement("style");e.setAttribute("type","text/css"),e.innerHTML=t;const n=gt.head.childNodes;let r=null;for(let a=n.length-1;a>-1;a--){const o=n[a],c=(o.tagName||"").toUpperCase();["STYLE","LINK"].indexOf(c)>-1&&(r=o)}return gt.head.insertBefore(e,r),t}const lo="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";function ge(){let t=12,e="";for(;t-- >0;)e+=lo[Math.random()*62|0];return e}function ce(t){const e=[];for(let n=(t||[]).length>>>0;n--;)e[n]=t[n];return e}function En(t){return t.classList?ce(t.classList):(t.getAttribute("class")||"").split(" ").filter(e=>e)}function Rr(t){return"".concat(t).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/'/g,"&#39;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function uo(t){return Object.keys(t||{}).reduce((e,n)=>e+"".concat(n,'="').concat(Rr(t[n]),'" '),"").trim()}function Fe(t){return Object.keys(t||{}).reduce((e,n)=>e+"".concat(n,": ").concat(t[n].trim(),";"),"")}function On(t){return t.size!==Ft.size||t.x!==Ft.x||t.y!==Ft.y||t.rotate!==Ft.rotate||t.flipX||t.flipY}function fo(t){let{transform:e,containerWidth:n,iconWidth:r}=t;const a={transform:"translate(".concat(n/2," 256)")},o="translate(".concat(e.x*32,", ").concat(e.y*32,") "),c="scale(".concat(e.size/16*(e.flipX?-1:1),", ").concat(e.size/16*(e.flipY?-1:1),") "),f="rotate(".concat(e.rotate," 0 0)"),y={transform:"".concat(o," ").concat(c," ").concat(f)},p={transform:"translate(".concat(r/2*-1," -256)")};return{outer:a,inner:y,path:p}}function mo(t){let{transform:e,width:n=en,height:r=en,startCentered:a=!1}=t,o="";return a&&Er?o+="translate(".concat(e.x/Bt-n/2,"em, ").concat(e.y/Bt-r/2,"em) "):a?o+="translate(calc(-50% + ".concat(e.x/Bt,"em), calc(-50% + ").concat(e.y/Bt,"em)) "):o+="translate(".concat(e.x/Bt,"em, ").concat(e.y/Bt,"em) "),o+="scale(".concat(e.size/Bt*(e.flipX?-1:1),", ").concat(e.size/Bt*(e.flipY?-1:1),") "),o+="rotate(".concat(e.rotate,"deg) "),o}var po=`:root, :host {
  --fa-font-solid: normal 900 1em/1 "Font Awesome 6 Free";
  --fa-font-regular: normal 400 1em/1 "Font Awesome 6 Free";
  --fa-font-light: normal 300 1em/1 "Font Awesome 6 Pro";
  --fa-font-thin: normal 100 1em/1 "Font Awesome 6 Pro";
  --fa-font-duotone: normal 900 1em/1 "Font Awesome 6 Duotone";
  --fa-font-duotone-regular: normal 400 1em/1 "Font Awesome 6 Duotone";
  --fa-font-duotone-light: normal 300 1em/1 "Font Awesome 6 Duotone";
  --fa-font-duotone-thin: normal 100 1em/1 "Font Awesome 6 Duotone";
  --fa-font-brands: normal 400 1em/1 "Font Awesome 6 Brands";
  --fa-font-sharp-solid: normal 900 1em/1 "Font Awesome 6 Sharp";
  --fa-font-sharp-regular: normal 400 1em/1 "Font Awesome 6 Sharp";
  --fa-font-sharp-light: normal 300 1em/1 "Font Awesome 6 Sharp";
  --fa-font-sharp-thin: normal 100 1em/1 "Font Awesome 6 Sharp";
  --fa-font-sharp-duotone-solid: normal 900 1em/1 "Font Awesome 6 Sharp Duotone";
  --fa-font-sharp-duotone-regular: normal 400 1em/1 "Font Awesome 6 Sharp Duotone";
  --fa-font-sharp-duotone-light: normal 300 1em/1 "Font Awesome 6 Sharp Duotone";
  --fa-font-sharp-duotone-thin: normal 100 1em/1 "Font Awesome 6 Sharp Duotone";
}

svg:not(:root).svg-inline--fa, svg:not(:host).svg-inline--fa {
  overflow: visible;
  box-sizing: content-box;
}

.svg-inline--fa {
  display: var(--fa-display, inline-block);
  height: 1em;
  overflow: visible;
  vertical-align: -0.125em;
}
.svg-inline--fa.fa-2xs {
  vertical-align: 0.1em;
}
.svg-inline--fa.fa-xs {
  vertical-align: 0em;
}
.svg-inline--fa.fa-sm {
  vertical-align: -0.0714285705em;
}
.svg-inline--fa.fa-lg {
  vertical-align: -0.2em;
}
.svg-inline--fa.fa-xl {
  vertical-align: -0.25em;
}
.svg-inline--fa.fa-2xl {
  vertical-align: -0.3125em;
}
.svg-inline--fa.fa-pull-left {
  margin-right: var(--fa-pull-margin, 0.3em);
  width: auto;
}
.svg-inline--fa.fa-pull-right {
  margin-left: var(--fa-pull-margin, 0.3em);
  width: auto;
}
.svg-inline--fa.fa-li {
  width: var(--fa-li-width, 2em);
  top: 0.25em;
}
.svg-inline--fa.fa-fw {
  width: var(--fa-fw-width, 1.25em);
}

.fa-layers svg.svg-inline--fa {
  bottom: 0;
  left: 0;
  margin: auto;
  position: absolute;
  right: 0;
  top: 0;
}

.fa-layers-counter, .fa-layers-text {
  display: inline-block;
  position: absolute;
  text-align: center;
}

.fa-layers {
  display: inline-block;
  height: 1em;
  position: relative;
  text-align: center;
  vertical-align: -0.125em;
  width: 1em;
}
.fa-layers svg.svg-inline--fa {
  transform-origin: center center;
}

.fa-layers-text {
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  transform-origin: center center;
}

.fa-layers-counter {
  background-color: var(--fa-counter-background-color, #ff253a);
  border-radius: var(--fa-counter-border-radius, 1em);
  box-sizing: border-box;
  color: var(--fa-inverse, #fff);
  line-height: var(--fa-counter-line-height, 1);
  max-width: var(--fa-counter-max-width, 5em);
  min-width: var(--fa-counter-min-width, 1.5em);
  overflow: hidden;
  padding: var(--fa-counter-padding, 0.25em 0.5em);
  right: var(--fa-right, 0);
  text-overflow: ellipsis;
  top: var(--fa-top, 0);
  transform: scale(var(--fa-counter-scale, 0.25));
  transform-origin: top right;
}

.fa-layers-bottom-right {
  bottom: var(--fa-bottom, 0);
  right: var(--fa-right, 0);
  top: auto;
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: bottom right;
}

.fa-layers-bottom-left {
  bottom: var(--fa-bottom, 0);
  left: var(--fa-left, 0);
  right: auto;
  top: auto;
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: bottom left;
}

.fa-layers-top-right {
  top: var(--fa-top, 0);
  right: var(--fa-right, 0);
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: top right;
}

.fa-layers-top-left {
  left: var(--fa-left, 0);
  right: auto;
  top: var(--fa-top, 0);
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: top left;
}

.fa-1x {
  font-size: 1em;
}

.fa-2x {
  font-size: 2em;
}

.fa-3x {
  font-size: 3em;
}

.fa-4x {
  font-size: 4em;
}

.fa-5x {
  font-size: 5em;
}

.fa-6x {
  font-size: 6em;
}

.fa-7x {
  font-size: 7em;
}

.fa-8x {
  font-size: 8em;
}

.fa-9x {
  font-size: 9em;
}

.fa-10x {
  font-size: 10em;
}

.fa-2xs {
  font-size: 0.625em;
  line-height: 0.1em;
  vertical-align: 0.225em;
}

.fa-xs {
  font-size: 0.75em;
  line-height: 0.0833333337em;
  vertical-align: 0.125em;
}

.fa-sm {
  font-size: 0.875em;
  line-height: 0.0714285718em;
  vertical-align: 0.0535714295em;
}

.fa-lg {
  font-size: 1.25em;
  line-height: 0.05em;
  vertical-align: -0.075em;
}

.fa-xl {
  font-size: 1.5em;
  line-height: 0.0416666682em;
  vertical-align: -0.125em;
}

.fa-2xl {
  font-size: 2em;
  line-height: 0.03125em;
  vertical-align: -0.1875em;
}

.fa-fw {
  text-align: center;
  width: 1.25em;
}

.fa-ul {
  list-style-type: none;
  margin-left: var(--fa-li-margin, 2.5em);
  padding-left: 0;
}
.fa-ul > li {
  position: relative;
}

.fa-li {
  left: calc(-1 * var(--fa-li-width, 2em));
  position: absolute;
  text-align: center;
  width: var(--fa-li-width, 2em);
  line-height: inherit;
}

.fa-border {
  border-color: var(--fa-border-color, #eee);
  border-radius: var(--fa-border-radius, 0.1em);
  border-style: var(--fa-border-style, solid);
  border-width: var(--fa-border-width, 0.08em);
  padding: var(--fa-border-padding, 0.2em 0.25em 0.15em);
}

.fa-pull-left {
  float: left;
  margin-right: var(--fa-pull-margin, 0.3em);
}

.fa-pull-right {
  float: right;
  margin-left: var(--fa-pull-margin, 0.3em);
}

.fa-beat {
  animation-name: fa-beat;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-bounce {
  animation-name: fa-bounce;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));
}

.fa-fade {
  animation-name: fa-fade;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));
}

.fa-beat-fade {
  animation-name: fa-beat-fade;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));
}

.fa-flip {
  animation-name: fa-flip;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-shake {
  animation-name: fa-shake;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin {
  animation-name: fa-spin;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 2s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin-reverse {
  --fa-animation-direction: reverse;
}

.fa-pulse,
.fa-spin-pulse {
  animation-name: fa-spin;
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, steps(8));
}

@media (prefers-reduced-motion: reduce) {
  .fa-beat,
.fa-bounce,
.fa-fade,
.fa-beat-fade,
.fa-flip,
.fa-pulse,
.fa-shake,
.fa-spin,
.fa-spin-pulse {
    animation-delay: -1ms;
    animation-duration: 1ms;
    animation-iteration-count: 1;
    transition-delay: 0s;
    transition-duration: 0s;
  }
}
@keyframes fa-beat {
  0%, 90% {
    transform: scale(1);
  }
  45% {
    transform: scale(var(--fa-beat-scale, 1.25));
  }
}
@keyframes fa-bounce {
  0% {
    transform: scale(1, 1) translateY(0);
  }
  10% {
    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);
  }
  30% {
    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));
  }
  50% {
    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);
  }
  57% {
    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));
  }
  64% {
    transform: scale(1, 1) translateY(0);
  }
  100% {
    transform: scale(1, 1) translateY(0);
  }
}
@keyframes fa-fade {
  50% {
    opacity: var(--fa-fade-opacity, 0.4);
  }
}
@keyframes fa-beat-fade {
  0%, 100% {
    opacity: var(--fa-beat-fade-opacity, 0.4);
    transform: scale(1);
  }
  50% {
    opacity: 1;
    transform: scale(var(--fa-beat-fade-scale, 1.125));
  }
}
@keyframes fa-flip {
  50% {
    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));
  }
}
@keyframes fa-shake {
  0% {
    transform: rotate(-15deg);
  }
  4% {
    transform: rotate(15deg);
  }
  8%, 24% {
    transform: rotate(-18deg);
  }
  12%, 28% {
    transform: rotate(18deg);
  }
  16% {
    transform: rotate(-22deg);
  }
  20% {
    transform: rotate(22deg);
  }
  32% {
    transform: rotate(-12deg);
  }
  36% {
    transform: rotate(12deg);
  }
  40%, 100% {
    transform: rotate(0deg);
  }
}
@keyframes fa-spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
.fa-rotate-90 {
  transform: rotate(90deg);
}

.fa-rotate-180 {
  transform: rotate(180deg);
}

.fa-rotate-270 {
  transform: rotate(270deg);
}

.fa-flip-horizontal {
  transform: scale(-1, 1);
}

.fa-flip-vertical {
  transform: scale(1, -1);
}

.fa-flip-both,
.fa-flip-horizontal.fa-flip-vertical {
  transform: scale(-1, -1);
}

.fa-rotate-by {
  transform: rotate(var(--fa-rotate-angle, 0));
}

.fa-stack {
  display: inline-block;
  vertical-align: middle;
  height: 2em;
  position: relative;
  width: 2.5em;
}

.fa-stack-1x,
.fa-stack-2x {
  bottom: 0;
  left: 0;
  margin: auto;
  position: absolute;
  right: 0;
  top: 0;
  z-index: var(--fa-stack-z-index, auto);
}

.svg-inline--fa.fa-stack-1x {
  height: 1em;
  width: 1.25em;
}
.svg-inline--fa.fa-stack-2x {
  height: 2em;
  width: 2.5em;
}

.fa-inverse {
  color: var(--fa-inverse, #fff);
}

.sr-only,
.fa-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

.sr-only-focusable:not(:focus),
.fa-sr-only-focusable:not(:focus) {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

.svg-inline--fa .fa-primary {
  fill: var(--fa-primary-color, currentColor);
  opacity: var(--fa-primary-opacity, 1);
}

.svg-inline--fa .fa-secondary {
  fill: var(--fa-secondary-color, currentColor);
  opacity: var(--fa-secondary-opacity, 0.4);
}

.svg-inline--fa.fa-swap-opacity .fa-primary {
  opacity: var(--fa-secondary-opacity, 0.4);
}

.svg-inline--fa.fa-swap-opacity .fa-secondary {
  opacity: var(--fa-primary-opacity, 1);
}

.svg-inline--fa mask .fa-primary,
.svg-inline--fa mask .fa-secondary {
  fill: black;
}`;function Fr(){const t=_r,e=Nr,n=_.cssPrefix,r=_.replacementClass;let a=po;if(n!==t||r!==e){const o=new RegExp("\\.".concat(t,"\\-"),"g"),c=new RegExp("\\--".concat(t,"\\-"),"g"),f=new RegExp("\\.".concat(e),"g");a=a.replace(o,".".concat(n,"-")).replace(c,"--".concat(n,"-")).replace(f,".".concat(r))}return a}let Gn=!1;function Xe(){_.autoAddCss&&!Gn&&(co(Fr()),Gn=!0)}var ho={mixout(){return{dom:{css:Fr,insertCss:Xe}}},hooks(){return{beforeDOMElementCreation(){Xe()},beforeI2svg(){Xe()}}}};const Dt=Ht||{};Dt[zt]||(Dt[zt]={});Dt[zt].styles||(Dt[zt].styles={});Dt[zt].hooks||(Dt[zt].hooks={});Dt[zt].shims||(Dt[zt].shims=[]);var Lt=Dt[zt];const Lr=[],zr=function(){gt.removeEventListener("DOMContentLoaded",zr),Me=1,Lr.map(t=>t())};let Me=!1;Wt&&(Me=(gt.documentElement.doScroll?/^loaded|^c/:/^loaded|^i|^c/).test(gt.readyState),Me||gt.addEventListener("DOMContentLoaded",zr));function go(t){Wt&&(Me?setTimeout(t,0):Lr.push(t))}function ye(t){const{tag:e,attributes:n={},children:r=[]}=t;return typeof t=="string"?Rr(t):"<".concat(e," ").concat(uo(n),">").concat(r.map(ye).join(""),"</").concat(e,">")}function Kn(t,e,n){if(t&&t[e]&&t[e][n])return{prefix:e,iconName:n,icon:t[e][n]}}var qe=function(e,n,r,a){var o=Object.keys(e),c=o.length,f=n,y,p,g;for(r===void 0?(y=1,g=e[o[0]]):(y=0,g=r);y<c;y++)p=o[y],g=f(g,e[p],p,e);return g};function bo(t){const e=[];let n=0;const r=t.length;for(;n<r;){const a=t.charCodeAt(n++);if(a>=55296&&a<=56319&&n<r){const o=t.charCodeAt(n++);(o&64512)==56320?e.push(((a&1023)<<10)+(o&1023)+65536):(e.push(a),n--)}else e.push(a)}return e}function sn(t){const e=bo(t);return e.length===1?e[0].toString(16):null}function vo(t,e){const n=t.length;let r=t.charCodeAt(e),a;return r>=55296&&r<=56319&&n>e+1&&(a=t.charCodeAt(e+1),a>=56320&&a<=57343)?(r-55296)*1024+a-56320+65536:r}function Zn(t){return Object.keys(t).reduce((e,n)=>{const r=t[n];return!!r.icon?e[r.iconName]=r.icon:e[n]=r,e},{})}function cn(t,e){let n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};const{skipHooks:r=!1}=n,a=Zn(e);typeof Lt.hooks.addPack=="function"&&!r?Lt.hooks.addPack(t,Zn(e)):Lt.styles[t]=b(b({},Lt.styles[t]||{}),a),t==="fas"&&cn("fa",e)}const{styles:be,shims:yo}=Lt,Dr=Object.keys(An),xo=Dr.reduce((t,e)=>(t[e]=Object.keys(An[e]),t),{});let Sn=null,Wr={},Yr={},$r={},Br={},Hr={};function wo(t){return~ao.indexOf(t)}function ko(t,e){const n=e.split("-"),r=n[0],a=n.slice(1).join("-");return r===t&&a!==""&&!wo(a)?a:null}const Ur=()=>{const t=r=>qe(be,(a,o,c)=>(a[c]=qe(o,r,{}),a),{});Wr=t((r,a,o)=>(a[3]&&(r[a[3]]=o),a[2]&&a[2].filter(f=>typeof f=="number").forEach(f=>{r[f.toString(16)]=o}),r)),Yr=t((r,a,o)=>(r[o]=o,a[2]&&a[2].filter(f=>typeof f=="string").forEach(f=>{r[f]=o}),r)),Hr=t((r,a,o)=>{const c=a[2];return r[o]=o,c.forEach(f=>{r[f]=o}),r});const e="far"in be||_.autoFetchSvg,n=qe(yo,(r,a)=>{const o=a[0];let c=a[1];const f=a[2];return c==="far"&&!e&&(c="fas"),typeof o=="string"&&(r.names[o]={prefix:c,iconName:f}),typeof o=="number"&&(r.unicodes[o.toString(16)]={prefix:c,iconName:f}),r},{names:{},unicodes:{}});$r=n.names,Br=n.unicodes,Sn=Le(_.styleDefault,{family:_.familyDefault})};so(t=>{Sn=Le(t.styleDefault,{family:_.familyDefault})});Ur();function Pn(t,e){return(Wr[t]||{})[e]}function Ao(t,e){return(Yr[t]||{})[e]}function Vt(t,e){return(Hr[t]||{})[e]}function Xr(t){return $r[t]||{prefix:null,iconName:null}}function Eo(t){const e=Br[t],n=Pn("fas",t);return e||(n?{prefix:"fas",iconName:n}:null)||{prefix:null,iconName:null}}function Ut(){return Sn}const qr=()=>({prefix:null,iconName:null,rest:[]});function Oo(t){let e=Pt;const n=Dr.reduce((r,a)=>(r[a]="".concat(_.cssPrefix,"-").concat(a),r),{});return Pr.forEach(r=>{(t.includes(n[r])||t.some(a=>xo[r].includes(a)))&&(e=r)}),e}function Le(t){let e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const{family:n=Pt}=e,r=Qa[n][t];if(n===Re&&!t)return"fad";const a=Vn[n][t]||Vn[n][r],o=t in Lt.styles?t:null;return a||o||null}function So(t){let e=[],n=null;return t.forEach(r=>{const a=ko(_.cssPrefix,r);a?n=a:r&&e.push(r)}),{iconName:n,rest:e}}function Jn(t){return t.sort().filter((e,n,r)=>r.indexOf(e)===n)}function ze(t){let e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const{skipLookups:n=!1}=e;let r=null;const a=tn.concat(Ya),o=Jn(t.filter(F=>a.includes(F))),c=Jn(t.filter(F=>!tn.includes(F))),f=o.filter(F=>(r=F,!Sr.includes(F))),[y=null]=f,p=Oo(o),g=b(b({},So(c)),{},{prefix:Le(y,{family:p})});return b(b(b({},g),No({values:t,family:p,styles:be,config:_,canonical:g,givenPrefix:r})),Po(n,r,g))}function Po(t,e,n){let{prefix:r,iconName:a}=n;if(t||!r||!a)return{prefix:r,iconName:a};const o=e==="fa"?Xr(a):{},c=Vt(r,a);return a=o.iconName||c||a,r=o.prefix||r,r==="far"&&!be.far&&be.fas&&!_.autoFetchSvg&&(r="fas"),{prefix:r,iconName:a}}const Co=Pr.filter(t=>t!==Pt||t!==Re),_o=Object.keys(Qe).filter(t=>t!==Pt).map(t=>Object.keys(Qe[t])).flat();function No(t){const{values:e,family:n,canonical:r,givenPrefix:a="",styles:o={},config:c={}}=t,f=n===Re,y=e.includes("fa-duotone")||e.includes("fad"),p=c.familyDefault==="duotone",g=r.prefix==="fad"||r.prefix==="fa-duotone";if(!f&&(y||p||g)&&(r.prefix="fad"),(e.includes("fa-brands")||e.includes("fab"))&&(r.prefix="fab"),!r.prefix&&Co.includes(n)&&(Object.keys(o).find(O=>_o.includes(O))||c.autoFetchSvg)){const O=ja.get(n).defaultShortPrefixId;r.prefix=O,r.iconName=Vt(r.prefix,r.iconName)||r.iconName}return(r.prefix==="fa"||a==="fa")&&(r.prefix=Ut()||"fas"),r}class Mo{constructor(){this.definitions={}}add(){for(var e=arguments.length,n=new Array(e),r=0;r<e;r++)n[r]=arguments[r];const a=n.reduce(this._pullDefinitions,{});Object.keys(a).forEach(o=>{this.definitions[o]=b(b({},this.definitions[o]||{}),a[o]),cn(o,a[o]);const c=An[Pt][o];c&&cn(c,a[o]),Ur()})}reset(){this.definitions={}}_pullDefinitions(e,n){const r=n.prefix&&n.iconName&&n.icon?{0:n}:n;return Object.keys(r).map(a=>{const{prefix:o,iconName:c,icon:f}=r[a],y=f[2];e[o]||(e[o]={}),y.length>0&&y.forEach(p=>{typeof p=="string"&&(e[o][p]=f)}),e[o][c]=f}),e}}let Qn=[],ae={};const ie={},Io=Object.keys(ie);function jo(t,e){let{mixoutsTo:n}=e;return Qn=t,ae={},Object.keys(ie).forEach(r=>{Io.indexOf(r)===-1&&delete ie[r]}),Qn.forEach(r=>{const a=r.mixout?r.mixout():{};if(Object.keys(a).forEach(o=>{typeof a[o]=="function"&&(n[o]=a[o]),typeof a[o]=="object"&&Object.keys(a[o]).forEach(c=>{n[o]||(n[o]={}),n[o][c]=a[o][c]})}),r.hooks){const o=r.hooks();Object.keys(o).forEach(c=>{ae[c]||(ae[c]=[]),ae[c].push(o[c])})}r.provides&&r.provides(ie)}),n}function ln(t,e){for(var n=arguments.length,r=new Array(n>2?n-2:0),a=2;a<n;a++)r[a-2]=arguments[a];return(ae[t]||[]).forEach(c=>{e=c.apply(null,[e,...r])}),e}function Kt(t){for(var e=arguments.length,n=new Array(e>1?e-1:0),r=1;r<e;r++)n[r-1]=arguments[r];(ae[t]||[]).forEach(o=>{o.apply(null,n)})}function Xt(){const t=arguments[0],e=Array.prototype.slice.call(arguments,1);return ie[t]?ie[t].apply(null,e):void 0}function un(t){t.prefix==="fa"&&(t.prefix="fas");let{iconName:e}=t;const n=t.prefix||Ut();if(e)return e=Vt(n,e)||e,Kn(Vr.definitions,n,e)||Kn(Lt.styles,n,e)}const Vr=new Mo,To=()=>{_.autoReplaceSvg=!1,_.observeMutations=!1,Kt("noAuto")},Ro={i2svg:function(){let t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return Wt?(Kt("beforeI2svg",t),Xt("pseudoElements2svg",t),Xt("i2svg",t)):Promise.reject(new Error("Operation requires a DOM of some kind."))},watch:function(){let t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};const{autoReplaceSvgRoot:e}=t;_.autoReplaceSvg===!1&&(_.autoReplaceSvg=!0),_.observeMutations=!0,go(()=>{Lo({autoReplaceSvgRoot:e}),Kt("watch",t)})}},Fo={icon:t=>{if(t===null)return null;if(typeof t=="object"&&t.prefix&&t.iconName)return{prefix:t.prefix,iconName:Vt(t.prefix,t.iconName)||t.iconName};if(Array.isArray(t)&&t.length===2){const e=t[1].indexOf("fa-")===0?t[1].slice(3):t[1],n=Le(t[0]);return{prefix:n,iconName:Vt(n,e)||e}}if(typeof t=="string"&&(t.indexOf("".concat(_.cssPrefix,"-"))>-1||t.match(to))){const e=ze(t.split(" "),{skipLookups:!0});return{prefix:e.prefix||Ut(),iconName:Vt(e.prefix,e.iconName)||e.iconName}}if(typeof t=="string"){const e=Ut();return{prefix:e,iconName:Vt(e,t)||t}}}},jt={noAuto:To,config:_,dom:Ro,parse:Fo,library:Vr,findIconDefinition:un,toHtml:ye},Lo=function(){let t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};const{autoReplaceSvgRoot:e=gt}=t;(Object.keys(Lt.styles).length>0||_.autoFetchSvg)&&Wt&&_.autoReplaceSvg&&jt.dom.i2svg({node:e})};function De(t,e){return Object.defineProperty(t,"abstract",{get:e}),Object.defineProperty(t,"html",{get:function(){return t.abstract.map(n=>ye(n))}}),Object.defineProperty(t,"node",{get:function(){if(!Wt)return;const n=gt.createElement("div");return n.innerHTML=t.html,n.children}}),t}function zo(t){let{children:e,main:n,mask:r,attributes:a,styles:o,transform:c}=t;if(On(c)&&n.found&&!r.found){const{width:f,height:y}=n,p={x:f/y/2,y:.5};a.style=Fe(b(b({},o),{},{"transform-origin":"".concat(p.x+c.x/16,"em ").concat(p.y+c.y/16,"em")}))}return[{tag:"svg",attributes:a,children:e}]}function Do(t){let{prefix:e,iconName:n,children:r,attributes:a,symbol:o}=t;const c=o===!0?"".concat(e,"-").concat(_.cssPrefix,"-").concat(n):o;return[{tag:"svg",attributes:{style:"display: none;"},children:[{tag:"symbol",attributes:b(b({},a),{},{id:c}),children:r}]}]}function Cn(t){const{icons:{main:e,mask:n},prefix:r,iconName:a,transform:o,symbol:c,title:f,maskId:y,titleId:p,extra:g,watchable:F=!1}=t,{width:O,height:U}=n.found?n:e,lt=za.includes(r),st=[_.replacementClass,a?"".concat(_.cssPrefix,"-").concat(a):""].filter(pt=>g.classes.indexOf(pt)===-1).filter(pt=>pt!==""||!!pt).concat(g.classes).join(" ");let dt={children:[],attributes:b(b({},g.attributes),{},{"data-prefix":r,"data-icon":a,class:st,role:g.attributes.role||"img",xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 ".concat(O," ").concat(U)})};const bt=lt&&!~g.classes.indexOf("fa-fw")?{width:"".concat(O/U*16*.0625,"em")}:{};F&&(dt.attributes[Gt]=""),f&&(dt.children.push({tag:"title",attributes:{id:dt.attributes["aria-labelledby"]||"title-".concat(p||ge())},children:[f]}),delete dt.attributes.title);const mt=b(b({},dt),{},{prefix:r,iconName:a,main:e,mask:n,maskId:y,transform:o,symbol:c,styles:b(b({},bt),g.styles)}),{children:ut,attributes:kt}=n.found&&e.found?Xt("generateAbstractMask",mt)||{children:[],attributes:{}}:Xt("generateAbstractIcon",mt)||{children:[],attributes:{}};return mt.children=ut,mt.attributes=kt,c?Do(mt):zo(mt)}function tr(t){const{content:e,width:n,height:r,transform:a,title:o,extra:c,watchable:f=!1}=t,y=b(b(b({},c.attributes),o?{title:o}:{}),{},{class:c.classes.join(" ")});f&&(y[Gt]="");const p=b({},c.styles);On(a)&&(p.transform=mo({transform:a,startCentered:!0,width:n,height:r}),p["-webkit-transform"]=p.transform);const g=Fe(p);g.length>0&&(y.style=g);const F=[];return F.push({tag:"span",attributes:y,children:[e]}),o&&F.push({tag:"span",attributes:{class:"sr-only"},children:[o]}),F}function Wo(t){const{content:e,title:n,extra:r}=t,a=b(b(b({},r.attributes),n?{title:n}:{}),{},{class:r.classes.join(" ")}),o=Fe(r.styles);o.length>0&&(a.style=o);const c=[];return c.push({tag:"span",attributes:a,children:[e]}),n&&c.push({tag:"span",attributes:{class:"sr-only"},children:[n]}),c}const{styles:Ve}=Lt;function fn(t){const e=t[0],n=t[1],[r]=t.slice(4);let a=null;return Array.isArray(r)?a={tag:"g",attributes:{class:"".concat(_.cssPrefix,"-").concat(Ue.GROUP)},children:[{tag:"path",attributes:{class:"".concat(_.cssPrefix,"-").concat(Ue.SECONDARY),fill:"currentColor",d:r[0]}},{tag:"path",attributes:{class:"".concat(_.cssPrefix,"-").concat(Ue.PRIMARY),fill:"currentColor",d:r[1]}}]}:a={tag:"path",attributes:{fill:"currentColor",d:r}},{found:!0,width:e,height:n,icon:a}}const Yo={found:!1,width:512,height:512};function $o(t,e){!Mr&&!_.showMissingIcons&&t&&console.error('Icon with name "'.concat(t,'" and prefix "').concat(e,'" is missing.'))}function dn(t,e){let n=e;return e==="fa"&&_.styleDefault!==null&&(e=Ut()),new Promise((r,a)=>{if(n==="fa"){const o=Xr(t)||{};t=o.iconName||t,e=o.prefix||e}if(t&&e&&Ve[e]&&Ve[e][t]){const o=Ve[e][t];return r(fn(o))}$o(t,e),r(b(b({},Yo),{},{icon:_.showMissingIcons&&t?Xt("missingIconAbstract")||{}:{}}))})}const er=()=>{},mn=_.measurePerformance&&Pe&&Pe.mark&&Pe.measure?Pe:{mark:er,measure:er},de='FA "6.7.2"',Bo=t=>(mn.mark("".concat(de," ").concat(t," begins")),()=>Gr(t)),Gr=t=>{mn.mark("".concat(de," ").concat(t," ends")),mn.measure("".concat(de," ").concat(t),"".concat(de," ").concat(t," begins"),"".concat(de," ").concat(t," ends"))};var _n={begin:Bo,end:Gr};const _e=()=>{};function nr(t){return typeof(t.getAttribute?t.getAttribute(Gt):null)=="string"}function Ho(t){const e=t.getAttribute?t.getAttribute(wn):null,n=t.getAttribute?t.getAttribute(kn):null;return e&&n}function Uo(t){return t&&t.classList&&t.classList.contains&&t.classList.contains(_.replacementClass)}function Xo(){return _.autoReplaceSvg===!0?Ne.replace:Ne[_.autoReplaceSvg]||Ne.replace}function qo(t){return gt.createElementNS("http://www.w3.org/2000/svg",t)}function Vo(t){return gt.createElement(t)}function Kr(t){let e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const{ceFn:n=t.tag==="svg"?qo:Vo}=e;if(typeof t=="string")return gt.createTextNode(t);const r=n(t.tag);return Object.keys(t.attributes||[]).forEach(function(o){r.setAttribute(o,t.attributes[o])}),(t.children||[]).forEach(function(o){r.appendChild(Kr(o,{ceFn:n}))}),r}function Go(t){let e=" ".concat(t.outerHTML," ");return e="".concat(e,"Font Awesome fontawesome.com "),e}const Ne={replace:function(t){const e=t[0];if(e.parentNode)if(t[1].forEach(n=>{e.parentNode.insertBefore(Kr(n),e)}),e.getAttribute(Gt)===null&&_.keepOriginalSource){let n=gt.createComment(Go(e));e.parentNode.replaceChild(n,e)}else e.remove()},nest:function(t){const e=t[0],n=t[1];if(~En(e).indexOf(_.replacementClass))return Ne.replace(t);const r=new RegExp("".concat(_.cssPrefix,"-.*"));if(delete n[0].attributes.id,n[0].attributes.class){const o=n[0].attributes.class.split(" ").reduce((c,f)=>(f===_.replacementClass||f.match(r)?c.toSvg.push(f):c.toNode.push(f),c),{toNode:[],toSvg:[]});n[0].attributes.class=o.toSvg.join(" "),o.toNode.length===0?e.removeAttribute("class"):e.setAttribute("class",o.toNode.join(" "))}const a=n.map(o=>ye(o)).join(`
`);e.setAttribute(Gt,""),e.innerHTML=a}};function rr(t){t()}function Zr(t,e){const n=typeof e=="function"?e:_e;if(t.length===0)n();else{let r=rr;_.mutateApproach===Za&&(r=Ht.requestAnimationFrame||rr),r(()=>{const a=Xo(),o=_n.begin("mutate");t.map(a),o(),n()})}}let Nn=!1;function Jr(){Nn=!0}function pn(){Nn=!1}let Ie=null;function ar(t){if(!Hn||!_.observeMutations)return;const{treeCallback:e=_e,nodeCallback:n=_e,pseudoElementsCallback:r=_e,observeMutationsRoot:a=gt}=t;Ie=new Hn(o=>{if(Nn)return;const c=Ut();ce(o).forEach(f=>{if(f.type==="childList"&&f.addedNodes.length>0&&!nr(f.addedNodes[0])&&(_.searchPseudoElements&&r(f.target),e(f.target)),f.type==="attributes"&&f.target.parentNode&&_.searchPseudoElements&&r(f.target.parentNode),f.type==="attributes"&&nr(f.target)&&~ro.indexOf(f.attributeName))if(f.attributeName==="class"&&Ho(f.target)){const{prefix:y,iconName:p}=ze(En(f.target));f.target.setAttribute(wn,y||c),p&&f.target.setAttribute(kn,p)}else Uo(f.target)&&n(f.target)})}),Wt&&Ie.observe(a,{childList:!0,attributes:!0,characterData:!0,subtree:!0})}function Ko(){Ie&&Ie.disconnect()}function Zo(t){const e=t.getAttribute("style");let n=[];return e&&(n=e.split(";").reduce((r,a)=>{const o=a.split(":"),c=o[0],f=o.slice(1);return c&&f.length>0&&(r[c]=f.join(":").trim()),r},{})),n}function Jo(t){const e=t.getAttribute("data-prefix"),n=t.getAttribute("data-icon"),r=t.innerText!==void 0?t.innerText.trim():"";let a=ze(En(t));return a.prefix||(a.prefix=Ut()),e&&n&&(a.prefix=e,a.iconName=n),a.iconName&&a.prefix||(a.prefix&&r.length>0&&(a.iconName=Ao(a.prefix,t.innerText)||Pn(a.prefix,sn(t.innerText))),!a.iconName&&_.autoFetchSvg&&t.firstChild&&t.firstChild.nodeType===Node.TEXT_NODE&&(a.iconName=t.firstChild.data)),a}function Qo(t){const e=ce(t.attributes).reduce((a,o)=>(a.name!=="class"&&a.name!=="style"&&(a[o.name]=o.value),a),{}),n=t.getAttribute("title"),r=t.getAttribute("data-fa-title-id");return _.autoA11y&&(n?e["aria-labelledby"]="".concat(_.replacementClass,"-title-").concat(r||ge()):(e["aria-hidden"]="true",e.focusable="false")),e}function ti(){return{iconName:null,title:null,titleId:null,prefix:null,transform:Ft,symbol:!1,mask:{iconName:null,prefix:null,rest:[]},maskId:null,extra:{classes:[],styles:{},attributes:{}}}}function or(t){let e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{styleParser:!0};const{iconName:n,prefix:r,rest:a}=Jo(t),o=Qo(t),c=ln("parseNodeAttributes",{},t);let f=e.styleParser?Zo(t):[];return b({iconName:n,title:t.getAttribute("title"),titleId:t.getAttribute("data-fa-title-id"),prefix:r,transform:Ft,mask:{iconName:null,prefix:null,rest:[]},maskId:null,symbol:!1,extra:{classes:a,styles:f,attributes:o}},c)}const{styles:ei}=Lt;function Qr(t){const e=_.autoReplaceSvg==="nest"?or(t,{styleParser:!1}):or(t);return~e.extra.classes.indexOf(jr)?Xt("generateLayersText",t,e):Xt("generateSvgReplacementMutation",t,e)}function ni(){return[...Ra,...tn]}function ir(t){let e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;if(!Wt)return Promise.resolve();const n=gt.documentElement.classList,r=g=>n.add("".concat(qn,"-").concat(g)),a=g=>n.remove("".concat(qn,"-").concat(g)),o=_.autoFetchSvg?ni():Sr.concat(Object.keys(ei));o.includes("fa")||o.push("fa");const c=[".".concat(jr,":not([").concat(Gt,"])")].concat(o.map(g=>".".concat(g,":not([").concat(Gt,"])"))).join(", ");if(c.length===0)return Promise.resolve();let f=[];try{f=ce(t.querySelectorAll(c))}catch{}if(f.length>0)r("pending"),a("complete");else return Promise.resolve();const y=_n.begin("onTree"),p=f.reduce((g,F)=>{try{const O=Qr(F);O&&g.push(O)}catch(O){Mr||O.name==="MissingIcon"&&console.error(O)}return g},[]);return new Promise((g,F)=>{Promise.all(p).then(O=>{Zr(O,()=>{r("active"),r("complete"),a("pending"),typeof e=="function"&&e(),y(),g()})}).catch(O=>{y(),F(O)})})}function ri(t){let e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;Qr(t).then(n=>{n&&Zr([n],e)})}function ai(t){return function(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const r=(e||{}).icon?e:un(e||{});let{mask:a}=n;return a&&(a=(a||{}).icon?a:un(a||{})),t(r,b(b({},n),{},{mask:a}))}}const oi=function(t){let e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const{transform:n=Ft,symbol:r=!1,mask:a=null,maskId:o=null,title:c=null,titleId:f=null,classes:y=[],attributes:p={},styles:g={}}=e;if(!t)return;const{prefix:F,iconName:O,icon:U}=t;return De(b({type:"icon"},t),()=>(Kt("beforeDOMElementCreation",{iconDefinition:t,params:e}),_.autoA11y&&(c?p["aria-labelledby"]="".concat(_.replacementClass,"-title-").concat(f||ge()):(p["aria-hidden"]="true",p.focusable="false")),Cn({icons:{main:fn(U),mask:a?fn(a.icon):{found:!1,width:null,height:null,icon:{}}},prefix:F,iconName:O,transform:b(b({},Ft),n),symbol:r,title:c,maskId:o,titleId:f,extra:{attributes:p,styles:g,classes:y}})))};var ii={mixout(){return{icon:ai(oi)}},hooks(){return{mutationObserverCallbacks(t){return t.treeCallback=ir,t.nodeCallback=ri,t}}},provides(t){t.i2svg=function(e){const{node:n=gt,callback:r=()=>{}}=e;return ir(n,r)},t.generateSvgReplacementMutation=function(e,n){const{iconName:r,title:a,titleId:o,prefix:c,transform:f,symbol:y,mask:p,maskId:g,extra:F}=n;return new Promise((O,U)=>{Promise.all([dn(r,c),p.iconName?dn(p.iconName,p.prefix):Promise.resolve({found:!1,width:512,height:512,icon:{}})]).then(lt=>{let[st,dt]=lt;O([e,Cn({icons:{main:st,mask:dt},prefix:c,iconName:r,transform:f,symbol:y,maskId:g,title:a,titleId:o,extra:F,watchable:!0})])}).catch(U)})},t.generateAbstractIcon=function(e){let{children:n,attributes:r,main:a,transform:o,styles:c}=e;const f=Fe(c);f.length>0&&(r.style=f);let y;return On(o)&&(y=Xt("generateAbstractTransformGrouping",{main:a,transform:o,containerWidth:a.width,iconWidth:a.width})),n.push(y||a.icon),{children:n,attributes:r}}}},si={mixout(){return{layer(t){let e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const{classes:n=[]}=e;return De({type:"layer"},()=>{Kt("beforeDOMElementCreation",{assembler:t,params:e});let r=[];return t(a=>{Array.isArray(a)?a.map(o=>{r=r.concat(o.abstract)}):r=r.concat(a.abstract)}),[{tag:"span",attributes:{class:["".concat(_.cssPrefix,"-layers"),...n].join(" ")},children:r}]})}}}},ci={mixout(){return{counter(t){let e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const{title:n=null,classes:r=[],attributes:a={},styles:o={}}=e;return De({type:"counter",content:t},()=>(Kt("beforeDOMElementCreation",{content:t,params:e}),Wo({content:t.toString(),title:n,extra:{attributes:a,styles:o,classes:["".concat(_.cssPrefix,"-layers-counter"),...r]}})))}}}},li={mixout(){return{text(t){let e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const{transform:n=Ft,title:r=null,classes:a=[],attributes:o={},styles:c={}}=e;return De({type:"text",content:t},()=>(Kt("beforeDOMElementCreation",{content:t,params:e}),tr({content:t,transform:b(b({},Ft),n),title:r,extra:{attributes:o,styles:c,classes:["".concat(_.cssPrefix,"-layers-text"),...a]}})))}}},provides(t){t.generateLayersText=function(e,n){const{title:r,transform:a,extra:o}=n;let c=null,f=null;if(Er){const y=parseInt(getComputedStyle(e).fontSize,10),p=e.getBoundingClientRect();c=p.width/y,f=p.height/y}return _.autoA11y&&!r&&(o.attributes["aria-hidden"]="true"),Promise.resolve([e,tr({content:e.innerHTML,width:c,height:f,transform:a,title:r,extra:o,watchable:!0})])}}};const ui=new RegExp('"',"ug"),sr=[1105920,1112319],cr=b(b(b(b({},{FontAwesome:{normal:"fas",400:"fas"}}),Ia),Ga),$a),hn=Object.keys(cr).reduce((t,e)=>(t[e.toLowerCase()]=cr[e],t),{}),fi=Object.keys(hn).reduce((t,e)=>{const n=hn[e];return t[e]=n[900]||[...Object.entries(n)][0][1],t},{});function di(t){const e=t.replace(ui,""),n=vo(e,0),r=n>=sr[0]&&n<=sr[1],a=e.length===2?e[0]===e[1]:!1;return{value:sn(a?e[0]:e),isSecondary:r||a}}function mi(t,e){const n=t.replace(/^['"]|['"]$/g,"").toLowerCase(),r=parseInt(e),a=isNaN(r)?"normal":r;return(hn[n]||{})[a]||fi[n]}function lr(t,e){const n="".concat(Ka).concat(e.replace(":","-"));return new Promise((r,a)=>{if(t.getAttribute(n)!==null)return r();const c=ce(t.children).filter(O=>O.getAttribute(nn)===e)[0],f=Ht.getComputedStyle(t,e),y=f.getPropertyValue("font-family"),p=y.match(eo),g=f.getPropertyValue("font-weight"),F=f.getPropertyValue("content");if(c&&!p)return t.removeChild(c),r();if(p&&F!=="none"&&F!==""){const O=f.getPropertyValue("content");let U=mi(y,g);const{value:lt,isSecondary:st}=di(O),dt=p[0].startsWith("FontAwesome");let bt=Pn(U,lt),mt=bt;if(dt){const ut=Eo(lt);ut.iconName&&ut.prefix&&(bt=ut.iconName,U=ut.prefix)}if(bt&&!st&&(!c||c.getAttribute(wn)!==U||c.getAttribute(kn)!==mt)){t.setAttribute(n,mt),c&&t.removeChild(c);const ut=ti(),{extra:kt}=ut;kt.attributes[nn]=e,dn(bt,U).then(pt=>{const wt=Cn(b(b({},ut),{},{icons:{main:pt,mask:qr()},prefix:U,iconName:mt,extra:kt,watchable:!0})),At=gt.createElementNS("http://www.w3.org/2000/svg","svg");e==="::before"?t.insertBefore(At,t.firstChild):t.appendChild(At),At.outerHTML=wt.map(i=>ye(i)).join(`
`),t.removeAttribute(n),r()}).catch(a)}else r()}else r()})}function pi(t){return Promise.all([lr(t,"::before"),lr(t,"::after")])}function hi(t){return t.parentNode!==document.head&&!~Ja.indexOf(t.tagName.toUpperCase())&&!t.getAttribute(nn)&&(!t.parentNode||t.parentNode.tagName!=="svg")}function ur(t){if(Wt)return new Promise((e,n)=>{const r=ce(t.querySelectorAll("*")).filter(hi).map(pi),a=_n.begin("searchPseudoElements");Jr(),Promise.all(r).then(()=>{a(),pn(),e()}).catch(()=>{a(),pn(),n()})})}var gi={hooks(){return{mutationObserverCallbacks(t){return t.pseudoElementsCallback=ur,t}}},provides(t){t.pseudoElements2svg=function(e){const{node:n=gt}=e;_.searchPseudoElements&&ur(n)}}};let fr=!1;var bi={mixout(){return{dom:{unwatch(){Jr(),fr=!0}}}},hooks(){return{bootstrap(){ar(ln("mutationObserverCallbacks",{}))},noAuto(){Ko()},watch(t){const{observeMutationsRoot:e}=t;fr?pn():ar(ln("mutationObserverCallbacks",{observeMutationsRoot:e}))}}}};const dr=t=>{let e={size:16,x:0,y:0,flipX:!1,flipY:!1,rotate:0};return t.toLowerCase().split(" ").reduce((n,r)=>{const a=r.toLowerCase().split("-"),o=a[0];let c=a.slice(1).join("-");if(o&&c==="h")return n.flipX=!0,n;if(o&&c==="v")return n.flipY=!0,n;if(c=parseFloat(c),isNaN(c))return n;switch(o){case"grow":n.size=n.size+c;break;case"shrink":n.size=n.size-c;break;case"left":n.x=n.x-c;break;case"right":n.x=n.x+c;break;case"up":n.y=n.y-c;break;case"down":n.y=n.y+c;break;case"rotate":n.rotate=n.rotate+c;break}return n},e)};var vi={mixout(){return{parse:{transform:t=>dr(t)}}},hooks(){return{parseNodeAttributes(t,e){const n=e.getAttribute("data-fa-transform");return n&&(t.transform=dr(n)),t}}},provides(t){t.generateAbstractTransformGrouping=function(e){let{main:n,transform:r,containerWidth:a,iconWidth:o}=e;const c={transform:"translate(".concat(a/2," 256)")},f="translate(".concat(r.x*32,", ").concat(r.y*32,") "),y="scale(".concat(r.size/16*(r.flipX?-1:1),", ").concat(r.size/16*(r.flipY?-1:1),") "),p="rotate(".concat(r.rotate," 0 0)"),g={transform:"".concat(f," ").concat(y," ").concat(p)},F={transform:"translate(".concat(o/2*-1," -256)")},O={outer:c,inner:g,path:F};return{tag:"g",attributes:b({},O.outer),children:[{tag:"g",attributes:b({},O.inner),children:[{tag:n.icon.tag,children:n.icon.children,attributes:b(b({},n.icon.attributes),O.path)}]}]}}}};const Ge={x:0,y:0,width:"100%",height:"100%"};function mr(t){let e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!0;return t.attributes&&(t.attributes.fill||e)&&(t.attributes.fill="black"),t}function yi(t){return t.tag==="g"?t.children:[t]}var xi={hooks(){return{parseNodeAttributes(t,e){const n=e.getAttribute("data-fa-mask"),r=n?ze(n.split(" ").map(a=>a.trim())):qr();return r.prefix||(r.prefix=Ut()),t.mask=r,t.maskId=e.getAttribute("data-fa-mask-id"),t}}},provides(t){t.generateAbstractMask=function(e){let{children:n,attributes:r,main:a,mask:o,maskId:c,transform:f}=e;const{width:y,icon:p}=a,{width:g,icon:F}=o,O=fo({transform:f,containerWidth:g,iconWidth:y}),U={tag:"rect",attributes:b(b({},Ge),{},{fill:"white"})},lt=p.children?{children:p.children.map(mr)}:{},st={tag:"g",attributes:b({},O.inner),children:[mr(b({tag:p.tag,attributes:b(b({},p.attributes),O.path)},lt))]},dt={tag:"g",attributes:b({},O.outer),children:[st]},bt="mask-".concat(c||ge()),mt="clip-".concat(c||ge()),ut={tag:"mask",attributes:b(b({},Ge),{},{id:bt,maskUnits:"userSpaceOnUse",maskContentUnits:"userSpaceOnUse"}),children:[U,dt]},kt={tag:"defs",children:[{tag:"clipPath",attributes:{id:mt},children:yi(F)},ut]};return n.push(kt,{tag:"rect",attributes:b({fill:"currentColor","clip-path":"url(#".concat(mt,")"),mask:"url(#".concat(bt,")")},Ge)}),{children:n,attributes:r}}}},wi={provides(t){let e=!1;Ht.matchMedia&&(e=Ht.matchMedia("(prefers-reduced-motion: reduce)").matches),t.missingIconAbstract=function(){const n=[],r={fill:"currentColor"},a={attributeType:"XML",repeatCount:"indefinite",dur:"2s"};n.push({tag:"path",attributes:b(b({},r),{},{d:"M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"})});const o=b(b({},a),{},{attributeName:"opacity"}),c={tag:"circle",attributes:b(b({},r),{},{cx:"256",cy:"364",r:"28"}),children:[]};return e||c.children.push({tag:"animate",attributes:b(b({},a),{},{attributeName:"r",values:"28;14;28;28;14;28;"})},{tag:"animate",attributes:b(b({},o),{},{values:"1;0;1;1;0;1;"})}),n.push(c),n.push({tag:"path",attributes:b(b({},r),{},{opacity:"1",d:"M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"}),children:e?[]:[{tag:"animate",attributes:b(b({},o),{},{values:"1;0;0;0;0;1;"})}]}),e||n.push({tag:"path",attributes:b(b({},r),{},{opacity:"0",d:"M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"}),children:[{tag:"animate",attributes:b(b({},o),{},{values:"0;0;1;1;0;0;"})}]}),{tag:"g",attributes:{class:"missing"},children:n}}}},ki={hooks(){return{parseNodeAttributes(t,e){const n=e.getAttribute("data-fa-symbol"),r=n===null?!1:n===""?!0:n;return t.symbol=r,t}}}},Ai=[ho,ii,si,ci,li,gi,bi,vi,xi,wi,ki];jo(Ai,{mixoutsTo:jt});jt.noAuto;jt.config;jt.library;jt.dom;const gn=jt.parse;jt.findIconDefinition;jt.toHtml;const Ei=jt.icon;jt.layer;jt.text;jt.counter;function pr(t,e){var n=Object.keys(t);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(t);e&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(t,a).enumerable})),n.push.apply(n,r)}return n}function Rt(t){for(var e=1;e<arguments.length;e++){var n=arguments[e]!=null?arguments[e]:{};e%2?pr(Object(n),!0).forEach(function(r){oe(t,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(n)):pr(Object(n)).forEach(function(r){Object.defineProperty(t,r,Object.getOwnPropertyDescriptor(n,r))})}return t}function je(t){"@babel/helpers - typeof";return je=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},je(t)}function oe(t,e,n){return e in t?Object.defineProperty(t,e,{value:n,enumerable:!0,configurable:!0,writable:!0}):t[e]=n,t}function Oi(t,e){if(t==null)return{};var n={},r=Object.keys(t),a,o;for(o=0;o<r.length;o++)a=r[o],!(e.indexOf(a)>=0)&&(n[a]=t[a]);return n}function Si(t,e){if(t==null)return{};var n=Oi(t,e),r,a;if(Object.getOwnPropertySymbols){var o=Object.getOwnPropertySymbols(t);for(a=0;a<o.length;a++)r=o[a],!(e.indexOf(r)>=0)&&Object.prototype.propertyIsEnumerable.call(t,r)&&(n[r]=t[r])}return n}function bn(t){return Pi(t)||Ci(t)||_i(t)||Ni()}function Pi(t){if(Array.isArray(t))return vn(t)}function Ci(t){if(typeof Symbol<"u"&&t[Symbol.iterator]!=null||t["@@iterator"]!=null)return Array.from(t)}function _i(t,e){if(t){if(typeof t=="string")return vn(t,e);var n=Object.prototype.toString.call(t).slice(8,-1);if(n==="Object"&&t.constructor&&(n=t.constructor.name),n==="Map"||n==="Set")return Array.from(t);if(n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))return vn(t,e)}}function vn(t,e){(e==null||e>t.length)&&(e=t.length);for(var n=0,r=new Array(e);n<e;n++)r[n]=t[n];return r}function Ni(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Mi(t){var e,n=t.beat,r=t.fade,a=t.beatFade,o=t.bounce,c=t.shake,f=t.flash,y=t.spin,p=t.spinPulse,g=t.spinReverse,F=t.pulse,O=t.fixedWidth,U=t.inverse,lt=t.border,st=t.listItem,dt=t.flip,bt=t.size,mt=t.rotation,ut=t.pull,kt=(e={"fa-beat":n,"fa-fade":r,"fa-beat-fade":a,"fa-bounce":o,"fa-shake":c,"fa-flash":f,"fa-spin":y,"fa-spin-reverse":g,"fa-spin-pulse":p,"fa-pulse":F,"fa-fw":O,"fa-inverse":U,"fa-border":lt,"fa-li":st,"fa-flip":dt===!0,"fa-flip-horizontal":dt==="horizontal"||dt==="both","fa-flip-vertical":dt==="vertical"||dt==="both"},oe(e,"fa-".concat(bt),typeof bt<"u"&&bt!==null),oe(e,"fa-rotate-".concat(mt),typeof mt<"u"&&mt!==null&&mt!==0),oe(e,"fa-pull-".concat(ut),typeof ut<"u"&&ut!==null),oe(e,"fa-swap-opacity",t.swapOpacity),e);return Object.keys(kt).map(function(pt){return kt[pt]?pt:null}).filter(function(pt){return pt})}function Ii(t){return t=t-0,t===t}function ta(t){return Ii(t)?t:(t=t.replace(/[\-_\s]+(.)?/g,function(e,n){return n?n.toUpperCase():""}),t.substr(0,1).toLowerCase()+t.substr(1))}var ji=["style"];function Ti(t){return t.charAt(0).toUpperCase()+t.slice(1)}function Ri(t){return t.split(";").map(function(e){return e.trim()}).filter(function(e){return e}).reduce(function(e,n){var r=n.indexOf(":"),a=ta(n.slice(0,r)),o=n.slice(r+1).trim();return a.startsWith("webkit")?e[Ti(a)]=o:e[a]=o,e},{})}function ea(t,e){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};if(typeof e=="string")return e;var r=(e.children||[]).map(function(y){return ea(t,y)}),a=Object.keys(e.attributes||{}).reduce(function(y,p){var g=e.attributes[p];switch(p){case"class":y.attrs.className=g,delete e.attributes.class;break;case"style":y.attrs.style=Ri(g);break;default:p.indexOf("aria-")===0||p.indexOf("data-")===0?y.attrs[p.toLowerCase()]=g:y.attrs[ta(p)]=g}return y},{attrs:{}}),o=n.style,c=o===void 0?{}:o,f=Si(n,ji);return a.attrs.style=Rt(Rt({},a.attrs.style),c),t.apply(void 0,[e.tag,Rt(Rt({},a.attrs),f)].concat(bn(r)))}var na=!1;try{na=!0}catch{}function Fi(){if(!na&&console&&typeof console.error=="function"){var t;(t=console).error.apply(t,arguments)}}function hr(t){if(t&&je(t)==="object"&&t.prefix&&t.iconName&&t.icon)return t;if(gn.icon)return gn.icon(t);if(t===null)return null;if(t&&je(t)==="object"&&t.prefix&&t.iconName)return t;if(Array.isArray(t)&&t.length===2)return{prefix:t[0],iconName:t[1]};if(typeof t=="string")return{prefix:"fas",iconName:t}}function Ke(t,e){return Array.isArray(e)&&e.length>0||!Array.isArray(e)&&e?oe({},t,e):{}}var gr={border:!1,className:"",mask:null,maskId:null,fixedWidth:!1,inverse:!1,flip:!1,icon:null,listItem:!1,pull:null,pulse:!1,rotation:null,size:null,spin:!1,spinPulse:!1,spinReverse:!1,beat:!1,fade:!1,beatFade:!1,bounce:!1,shake:!1,symbol:!1,title:"",titleId:null,transform:null,swapOpacity:!1},Te=xr.forwardRef(function(t,e){var n=Rt(Rt({},gr),t),r=n.icon,a=n.mask,o=n.symbol,c=n.className,f=n.title,y=n.titleId,p=n.maskId,g=hr(r),F=Ke("classes",[].concat(bn(Mi(n)),bn((c||"").split(" ")))),O=Ke("transform",typeof n.transform=="string"?gn.transform(n.transform):n.transform),U=Ke("mask",hr(a)),lt=Ei(g,Rt(Rt(Rt(Rt({},F),O),U),{},{symbol:o,title:f,titleId:y,maskId:p}));if(!lt)return Fi("Could not find icon",g),null;var st=lt.abstract,dt={ref:e};return Object.keys(n).forEach(function(bt){gr.hasOwnProperty(bt)||(dt[bt]=n[bt])}),Li(st[0],dt)});Te.displayName="FontAwesomeIcon";Te.propTypes={beat:et.bool,border:et.bool,beatFade:et.bool,bounce:et.bool,className:et.string,fade:et.bool,flash:et.bool,mask:et.oneOfType([et.object,et.array,et.string]),maskId:et.string,fixedWidth:et.bool,inverse:et.bool,flip:et.oneOf([!0,!1,"horizontal","vertical","both"]),icon:et.oneOfType([et.object,et.array,et.string]),listItem:et.bool,pull:et.oneOf(["right","left"]),pulse:et.bool,rotation:et.oneOf([0,90,180,270]),shake:et.bool,size:et.oneOf(["2xs","xs","sm","lg","xl","2xl","1x","2x","3x","4x","5x","6x","7x","8x","9x","10x"]),spin:et.bool,spinPulse:et.bool,spinReverse:et.bool,symbol:et.oneOfType([et.bool,et.string]),title:et.string,titleId:et.string,transform:et.oneOfType([et.string,et.object]),swapOpacity:et.bool};var Li=ea.bind(null,xr.createElement);/*!
 * Font Awesome Free 6.7.2 by @fontawesome - https://fontawesome.com
 * License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License)
 * Copyright 2024 Fonticons, Inc.
 */const zi={prefix:"fas",iconName:"circle-arrow-left",icon:[512,512,["arrow-circle-left"],"f0a8","M512 256A256 256 0 1 0 0 256a256 256 0 1 0 512 0zM215 127c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9l-71 71L392 232c13.3 0 24 10.7 24 24s-10.7 24-24 24l-214.1 0 71 71c9.4 9.4 9.4 24.6 0 33.9s-24.6 9.4-33.9 0L103 273c-9.4-9.4-9.4-24.6 0-33.9L215 127z"]},Di={prefix:"fas",iconName:"circle-arrow-right",icon:[512,512,["arrow-circle-right"],"f0a9","M0 256a256 256 0 1 0 512 0A256 256 0 1 0 0 256zM297 385c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l71-71L120 280c-13.3 0-24-10.7-24-24s10.7-24 24-24l214.1 0-71-71c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0L409 239c9.4 9.4 9.4 24.6 0 33.9L297 385z"]},Wi=({slides:t,delay:e=4})=>{const n=N.useRef(null),[r,a]=N.useState(!1);N.useEffect(()=>{const p=n.current;if(!p)return;const g=new IntersectionObserver(([F])=>{F.isIntersecting&&(a(!0),g.unobserve(p))},{threshold:.15,rootMargin:"0px 0px -40px 0px"});return g.observe(p),()=>g.disconnect()},[]);const[o,c]=ka.useKeenSlider({loop:!0,mode:"snap",rubberband:!0,slides:{perView:1.15,spacing:14},breakpoints:{"(min-width: 768px)":{slides:{perView:1,spacing:24}}}}),f=p=>{p.stopPropagation(),c.current?.prev()},y=p=>{p.stopPropagation(),c.current?.next()};return u.jsxs("section",{ref:n,style:{transitionDelay:`${e}ms`},className:`relative w-full max-w-[1920px] mx-auto my-10 transition-all duration-700 ease-out ${r?"opacity-100 translate-y-0 scale-100":"opacity-0 translate-y-8 scale-[0.98]"}`,children:[u.jsx("div",{className:"hidden sm:block absolute top-1/2 left-3 z-20 -translate-y-1/2",children:u.jsx("button",{onClick:f,className:"transition hover:scale-110 active:scale-95",children:u.jsx(Te,{icon:zi,size:"2x",className:"text-white bg-black/40 rounded-full backdrop-blur-sm"})})}),u.jsx("div",{className:"hidden sm:block absolute top-1/2 right-3 z-20 -translate-y-1/2",children:u.jsx("button",{onClick:y,className:"transition hover:scale-110 active:scale-95",children:u.jsx(Te,{icon:Di,size:"2x",className:"text-white bg-black/40 rounded-full backdrop-blur-sm"})})}),u.jsx("div",{ref:o,className:"keen-slider px-4 md:px-0",children:t.map((p,g)=>u.jsx("div",{className:"keen-slider__slide",children:u.jsx("div",{className:`
                                group
                                w-full
                                p-[3px]
                                rounded-3xl
                                bg-gradient-to-br
                                from-white/10
                                via-white/5
                                to-white/10
                                sm:from-white/25
                                sm:via-white/10
                                sm:to-white/25
                                lg:bg-none
                                lg:p-0
                                transition-all
                                duration-500
                            `,children:u.jsx("div",{className:"overflow-hidden rounded-[22px] bg-neutral-900",children:u.jsx("img",{src:p,alt:`Slide ${g+1}`,loading:"lazy",className:`
                                        w-full
                                        aspect-[16/9]
                                        object-cover
                                    `})})})},g))}),u.jsx("div",{className:"sm:hidden flex justify-center mt-4",children:u.jsxs("div",{className:"flex gap-1",children:[u.jsx("div",{className:"w-8 h-1 rounded-full bg-black/80"}),u.jsx("div",{className:"w-2 h-1 rounded-full bg-black/30"}),u.jsx("div",{className:"w-2 h-1 rounded-full bg-black/30"})]})})]})},Yi={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none"},me=N.forwardRef(({color:t="currentColor",size:e=24,strokeWidth:n,absoluteStrokeWidth:r=!1,className:a="",altIcon:o,showAlt:c=!1,icon:f,primaryColor:y,secondaryColor:p,disableSecondaryOpacity:g=!1,...F},O)=>{const U=n!==void 0?r?Number(n)*24/Number(e):n:void 0,lt=U!==void 0?{strokeWidth:U,stroke:"currentColor"}:{},st={ref:O,...Yi,width:e,height:e,color:y||t,className:a,...lt,...F},bt=[...c&&o?o:f].sort(([,mt],[,ut])=>{const kt=mt.opacity!==void 0;return ut.opacity!==void 0?1:kt?-1:0}).map(([mt,ut])=>{const kt=ut.opacity!==void 0,pt=kt&&!g?ut.opacity:void 0,wt=p?{...ut.stroke!==void 0?{stroke:kt?p:y||t}:{fill:kt?p:y||t}}:{};return N.createElement(mt,{...ut,...lt,...wt,opacity:pt,key:ut.key})});return N.createElement("svg",st,bt)});me.displayName="HugeiconsIcon";const $i=[["path",{d:"M15 6C15 6 9.00001 10.4189 9 12C8.99999 13.5812 15 18 15 18",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.5",key:"0"}]],Bi=[["path",{d:"M9.00005 6C9.00005 6 15 10.4189 15 12C15 13.5812 9 18 9 18",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.5",key:"0"}]],Hi=[["path",{d:"M9 6.65032C9 6.65032 15.9383 6.10759 16.9154 7.08463C17.8924 8.06167 17.3496 15 17.3496 15M16.5 7.5L6.5 17.5",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.5",key:"0"}]],Ui=[["path",{d:"M18.9991 19L5 5.00098",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.5",key:"0"}],["path",{d:"M19 5L5.00092 18.999",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.5",key:"1"}]],Xi="group/masonry relative w-full",qi="group/item absolute top-0 left-0 will-change-transform data-[dragging]:z-10 data-[hidden]:invisible",Vi="group/card relative block h-full w-full cursor-pointer rounded-[var(--masonry-radius,12px)] border-0 bg-transparent p-0 text-left text-inherit no-underline outline-none [-webkit-tap-highlight-color:transparent] [font:inherit] [transform:perspective(900px)_rotateX(var(--masonry-tilt-x,0deg))_rotateY(var(--masonry-tilt-y,0deg))_translateY(var(--masonry-lift,0px))_scale(var(--masonry-scale,1))] [transition:transform_0.5s_cubic-bezier(0.2,0.8,0.2,1),box-shadow_0.5s_cubic-bezier(0.2,0.8,0.2,1),opacity_0.35s_ease] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-current group-data-[hover=lift]/masonry:group-hover/item:shadow-[0_22px_40px_-22px_rgba(0,0,0,0.55)] group-data-[hover=lift]/masonry:group-hover/item:[--masonry-lift:-6px] group-data-[hover=lift]/masonry:group-hover/item:[--masonry-scale:1.02] group-data-[hover=tilt]/masonry:[transition:transform_0.25s_cubic-bezier(0.2,0.8,0.2,1),box-shadow_0.5s_cubic-bezier(0.2,0.8,0.2,1),opacity_0.35s_ease] group-data-[hover=tilt]/masonry:group-hover/item:shadow-[0_26px_44px_-24px_rgba(0,0,0,0.55)] group-data-[hover=tilt]/masonry:group-hover/item:[--masonry-scale:1.03] group-data-[dimmed]/item:opacity-35 group-data-[dragging]/item:cursor-grabbing group-data-[dragging]/item:shadow-[0_34px_60px_-26px_rgba(0,0,0,0.6)] group-data-[dragging]/item:[--masonry-scale:1.05]",br="relative isolate block h-full w-full overflow-hidden rounded-[var(--masonry-radius,12px)] bg-[rgba(127,127,127,0.14)]",Gi="absolute inset-0 block",vr="pointer-events-none block h-full w-full object-cover opacity-0 select-none [-webkit-user-drag:none] [transition:opacity_0.5s_ease,transform_0.8s_cubic-bezier(0.2,0.8,0.2,1)] data-[loaded]:opacity-100 group-data-[hover=zoom]/masonry:group-hover/item:[transform:scale(1.07)]",Ki="pointer-events-none absolute right-0 bottom-0 left-0 flex flex-col gap-0.5 bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.02)_15%,rgba(0,0,0,0.08)_30%,rgba(0,0,0,0.18)_45%,rgba(0,0,0,0.3)_60%,rgba(0,0,0,0.42)_75%,rgba(0,0,0,0.5)_88%,rgba(0,0,0,0.54)_100%)] px-3.5 pt-10 pb-3 text-white [transition:opacity_0.35s_ease,transform_0.5s_cubic-bezier(0.2,0.8,0.2,1)] data-[mode=hover]:[transform:translateY(6px)] data-[mode=hover]:opacity-0 data-[mode=hover]:group-hover/item:[transform:none] data-[mode=hover]:group-hover/item:opacity-100 data-[mode=hover]:group-focus-visible/card:[transform:none] data-[mode=hover]:group-focus-visible/card:opacity-100",Zi="text-sm leading-[1.3] font-semibold tracking-[-0.01em]",Ji="text-xs leading-[1.4] opacity-80",Qi="pointer-events-none absolute top-0 left-0",ts="fixed inset-0 z-[1000]",es="absolute inset-0 bg-[rgba(9,9,11,0.9)]",ns="fixed top-0 left-0 block origin-top-left cursor-zoom-out object-cover will-change-transform select-none [-webkit-user-drag:none]",rs="pointer-events-none fixed right-0 left-0 flex items-center justify-center gap-3.5 px-[72px] text-center text-sm leading-[1.4] text-white [&_a]:pointer-events-auto [&_a]:inline-flex [&_a]:items-center [&_a]:gap-1 [&_a]:font-semibold [&_a]:text-inherit [&_a]:no-underline [&_a]:opacity-80 [&_a]:transition-opacity [&_a:focus-visible]:opacity-100 [&_a:hover]:opacity-100",as="opacity-60",os="absolute grid h-11 w-11 cursor-pointer place-items-center rounded-full border-0 bg-white/8 p-0 text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)] transition-colors hover:bg-white/16 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white top-4 right-4",is="absolute grid h-11 w-11 cursor-pointer place-items-center rounded-full border-0 bg-white/8 p-0 text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)] transition-colors hover:bg-white/16 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white top-[calc(50%-22px)] left-4",ss="absolute grid h-11 w-11 cursor-pointer place-items-center rounded-full border-0 bg-white/8 p-0 text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)] transition-colors hover:bg-white/16 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white top-[calc(50%-22px)] right-4",yr=["bottom","top","left","right"],cs=["bottom","top","left","right","center","random","none"],ls=["zoom","lift","tilt","none"],us=["hover","always","none"],Ze="cubic-bezier(0.2, 0.9, 0.2, 1)",fe=typeof window>"u"?N.useEffect:N.useLayoutEffect,re=(t,e,n)=>Math.min(n,Math.max(e,t)),St=t=>String(t.id),ra=(t,e)=>{const n=t.width??0,r=t.height??0;return n>0&&r>0?r/n:e[St(t)]?e[St(t)]:r>0?r/600:1},Je=t=>!((t.height??0)>0),aa=(t,e,n,r)=>{const a=Number(e),o=e!=="auto"&&a>0?Math.max(1,Math.round(a)):Math.max(1,Math.floor((t+r)/(Math.max(40,n)+r)));return{count:o,size:Math.max(1,(t-r*(o-1))/o)}},yn=(t,e,n,r,a,o)=>{const{count:c,size:f}=n,y=Math.min(c,Math.max(1,Math.round(e.span||1)));let p=0,g=1/0;for(let U=0;U<=c-y;U++){let lt=0;for(let st=U;st<U+y;st++)lt=Math.max(lt,t[st]);lt<g-.5&&(g=lt,p=U)}const F=f*y+r*(y-1),O=Math.max(1,F*ra(e,a));if(o)for(let U=p;U<p+y;U++)t[U]=g+O+r;return{x:Math.round(p*(f+r)),y:Math.round(g),w:F,h:O}},fs=t=>{let e=t?.parentElement;for(;e&&e!==document.body&&e!==document.documentElement;){const n=getComputedStyle(e).overflowY;if((n==="auto"||n==="scroll"||n==="overlay")&&e.scrollHeight>e.clientHeight)return e;e=e.parentElement}return null},ds=(t,e,n,r,a,o)=>{const c=aa(e,n,r,a),f=new Array(c.count).fill(0);return{tiles:t.map(p=>({item:p,id:St(p),...yn(f,p,c,a,o,!0)})),height:Math.max(0,Math.max(...f)-a)}},ms=(t,e,n,r,a,o,c)=>{const f=aa(n,r,a,o),y=new Array(f.count).fill(0),p=[];for(let g=0;g<=t.length;g++){const F=yn(y,e,f,o,c,!1);p.push({x:F.x+F.w/2,y:F.y+F.h/2}),g<t.length&&yn(y,t[g],f,o,c,!0)}return p},ps=({items:t=[],columns:e="auto",columnWidth:n=240,gap:r=12,radius:a=12,animateFrom:o="bottom",stagger:c=.05,duration:f=.6,bounce:y=.15,blurToFocus:p=!0,revealOnScroll:g=!0,hoverEffect:F="zoom",focusOnHover:O=!1,captions:U="hover",parallax:lt=0,lightbox:st=!0,draggable:dt=!0,onItemClick:bt,onReorder:mt,className:ut="",style:kt})=>{const pt=N.useRef(null),wt=N.useRef(new Map),At=N.useRef(new Map),i=N.useRef(new Set),h=N.useRef(new Set),l=N.useRef(new Set),S=N.useRef({raf:0,last:0,flush:0}),P=N.useRef(null),E=N.useRef(!1),k=N.useRef(new Map),K=N.useRef(new Map),X=N.useRef(null),M=N.useRef(0),tt=N.useRef(null),[ct,Z]=N.useState(0),[Q,W]=N.useState(null),[q,rt]=N.useState({}),[D,Y]=N.useState(()=>!t.some(Je)),[L,ht]=N.useState([]),[$,ot]=N.useState(null),[I,V]=N.useState(!1),it={gap:Math.max(0,r),animateFrom:cs.includes(o)?o:"bottom",stagger:Math.max(0,c),duration:Math.max(.05,f),bounce:re(y,0,.9),blurToFocus:p,revealOnScroll:g,hoverEffect:ls.includes(F)?F:"zoom",focusOnHover:O,parallax:re(lt,0,1),lightbox:st,draggable:dt,onItemClick:bt,onReorder:mt},vt=N.useRef(it);vt.current=it;const Et=t.map(St).join("\0"),ft=N.useMemo(()=>{if(!Q)return t;const s=new Map(t.map(d=>[St(d),d])),m=Q.filter(d=>s.has(d)).map(d=>s.get(d));return t.forEach(d=>{Q.includes(St(d))||m.push(d)}),m},[t,Q]),C=N.useMemo(()=>ct&&D?ds(ft,ct,e,n,it.gap,q):null,[ft,ct,D,e,n,it.gap,q]),z=N.useRef(C);z.current=C;const j=N.useRef(ft);j.current=ft;const x={width:ct,columns:e,columnWidth:n,gap:it.gap,measured:q},B=N.useRef(x);B.current=x,fe(()=>{const s=pt.current;if(!s)return;const m=new ResizeObserver(([d])=>Z(Math.round(d.contentRect.width)));return m.observe(s),Z(Math.round(s.getBoundingClientRect().width)),()=>m.disconnect()},[]);const R=N.useRef(t);R.current=t;const G=N.useRef(q);G.current=q,N.useEffect(()=>{const s=G.current,m=R.current.filter(v=>Je(v)&&!s[St(v)]);if(!m.length){Y(!0);return}let d=!1;const A=setTimeout(()=>{d||Y(!0)},2500);return m.forEach(v=>{const H=new Image;H.onload=()=>{d||!H.naturalWidth||rt(J=>({...J,[St(v)]:H.naturalHeight/H.naturalWidth}))},H.src=v.img}),()=>{d=!0,clearTimeout(A)}},[Et]),N.useEffect(()=>{D||t.every(s=>!Je(s)||q[St(s)])&&Y(!0)},[q,D,t]);const nt=()=>typeof window<"u"&&(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1),at=(s,m)=>{const d=wt.current.get(s);if(d)if(d.style.transform=`translate3d(${m.x}px, ${m.y}px, 0) scale(${m.s})`,m.reveal<1){const A=1-Math.pow(1-Math.max(0,m.reveal),3);d.style.opacity=String(A),d.style.filter=m.blur?`blur(${((1-A)*12).toFixed(2)}px)`:""}else d.style.opacity!==""&&(d.style.opacity="",d.style.filter="")},yt=s=>{const m=S.current;m.raf=0;const d=vt.current,A=re((s-m.last)/1e3,0,1/20);m.last=s;const v=Math.PI*2/d.duration,H=re(1-d.bounce,.1,1),J=Math.max(1,Math.ceil(A/(1/240))),w=A/J;let Ot=!1;At.current.forEach((T,Mt)=>{if(!T.shown)return;if(T.dragging){at(Mt,T);return}if(s<T.start){Ot=!0;return}for(let It=0;It<J;It++)T.vx+=(-v*v*(T.x-T.tx)-2*H*v*T.vx)*w,T.vy+=(-v*v*(T.y-T.ty)-2*H*v*T.vy)*w,T.vs+=(-v*v*(T.s-1)-2*H*v*T.vs)*w,T.x+=T.vx*w,T.y+=T.vy*w,T.s+=T.vs*w;Math.abs(T.x-T.tx)<.05&&Math.abs(T.y-T.ty)<.05&&Math.abs(T.s-1)<5e-4&&Math.abs(T.vx)+Math.abs(T.vy)<.05&&Math.abs(T.vs)<.001?(T.x=T.tx,T.y=T.ty,T.s=1,T.vx=T.vy=T.vs=0):Ot=!0,T.reveal<1&&(T.reveal=re((s-T.start)/(d.duration*1e3),0,1),T.reveal<1&&(Ot=!0)),at(Mt,T)}),Ot&&(m.raf=requestAnimationFrame(yt))},Ct=()=>{const s=S.current;s.raf||typeof window>"u"||(s.last=performance.now(),s.raf=requestAnimationFrame(yt))},Zt=()=>{const s=pt.current;if(!s)return 0;const m=s.getBoundingClientRect(),d=Math.max(0,-m.top),A=Math.min(m.height,window.innerHeight-m.top);return A>d?(d+A)/2:m.height/2},Jt=()=>{S.current.flush=0;const s=vt.current,m=[];if(l.current.forEach(J=>{const w=At.current.get(J);w&&!w.shown&&m.push({id:J,spring:w})}),l.current.clear(),!m.length)return;m.sort((J,w)=>J.spring.ty-w.spring.ty||J.spring.tx-w.spring.tx);const d=performance.now(),A=nt()||s.animateFrom==="none",v=pt.current?.clientWidth??0,H=Zt();m.forEach(({id:J,spring:w},Ot)=>{if(w.shown=!0,w.blur=s.blurToFocus&&!A,A){w.x=w.tx,w.y=w.ty,w.s=1,w.reveal=1,w.start=d,at(J,w);return}const T=s.animateFrom==="random"?yr[Math.floor(Math.random()*yr.length)]:s.animateFrom,Mt=60+Math.min(w.h,280)*.35;w.x=w.tx,w.y=w.ty,w.s=.96,T==="center"?(w.x=v/2-w.w/2,w.y=H-w.h/2,w.s=.55):T==="bottom"?w.y+=Mt:T==="top"?w.y-=Mt:T==="left"?w.x-=Mt:T==="right"&&(w.x+=Mt),w.vx=w.vy=w.vs=0,w.reveal=0,w.start=d+Ot*s.stagger*1e3,at(J,w)}),Ct()},Nt=s=>{const m=At.current.get(s);if(!(!m||m.shown)){if(!i.current.has(s)){h.current.add(s);return}h.current.delete(s),l.current.add(s),S.current.flush||(S.current.flush=requestAnimationFrame(Jt))}},le=N.useRef(Nt);le.current=Nt;const xt=s=>{i.current.add(s),wt.current.get(s)?.querySelector("img")?.setAttribute("data-loaded",""),h.current.has(s)&&Nt(s)};fe(()=>{const s=K.current,m=new Set(t.map(St)),d=[];s.forEach((A,v)=>{if(m.has(v))return;const H=At.current.get(v);s.delete(v),H?.shown&&(d.push({id:v,item:A.item,x:H.x,y:H.y,s:H.s,w:A.w,h:A.h}),At.current.delete(v))}),d.length&&ht(A=>[...A.filter(v=>!m.has(v.id)),...d]),W(null)},[Et]),fe(()=>{if(!C)return;const s=pt.current,m=nt();C.tiles.forEach(d=>{const A=wt.current.get(d.id);let v=At.current.get(d.id);v?v.shown&&Math.abs(v.w-d.w)>.5&&!m&&(v.s*=v.w/d.w):(v={x:d.x,y:d.y,s:1,vx:0,vy:0,vs:0,tx:d.x,ty:d.y,w:d.w,h:d.h,shown:!1,dragging:!1,blur:!1,reveal:0,start:0},At.current.set(d.id,v),A&&(A.style.opacity="0",A.style.transform=`translate3d(${d.x}px, ${d.y}px, 0)`)),v.tx=d.x,v.ty=d.y,v.w=d.w,v.h=d.h,v.shown?m&&!v.dragging&&(v.x=d.x,v.y=d.y,v.s=1,at(d.id,v)):(v.x=d.x,v.y=d.y,A&&(A.style.transform=`translate3d(${d.x}px, ${d.y}px, 0)`)),K.current.set(d.id,{item:d.item,w:d.w,h:d.h})}),s&&(s.style.height=`${C.height}px`),Ct()}),N.useEffect(()=>{if(!C)return;const s=C.tiles.map(A=>A.id),m=le.current;if(!vt.current.revealOnScroll||typeof IntersectionObserver>"u"){s.forEach(m);return}const d=new IntersectionObserver(A=>{A.forEach(v=>{if(!v.isIntersecting)return;const H=v.target.getAttribute("data-id");H&&m(H),d.unobserve(v.target)})},{rootMargin:"0px 0px -6% 0px"});return s.forEach(A=>{const v=wt.current.get(A);v&&!At.current.get(A)?.shown&&d.observe(v)}),()=>d.disconnect()},[C,g]),N.useEffect(()=>{const s=[];return h.current.forEach(m=>{s.push(setTimeout(()=>{h.current.has(m)&&(i.current.add(m),le.current(m))},2500))}),()=>s.forEach(clearTimeout)},[C]),N.useEffect(()=>{L.forEach(s=>{const m=k.current.get(s.id);if(!m||m.getAttribute("data-leaving"))return;m.setAttribute("data-leaving","");const d=`translate3d(${s.x}px, ${s.y}px, 0) scale(${s.s})`,A=`translate3d(${s.x+s.w*.04}px, ${s.y+s.h*.04}px, 0) scale(${s.s*.92})`;m.animate([{transform:d,opacity:1},{transform:A,opacity:0}],{duration:nt()?1:320,easing:"cubic-bezier(0.4, 0, 1, 1)",fill:"forwards"}).finished.then(()=>ht(H=>H.filter(J=>J.id!==s.id))).catch(()=>{})})},[L]),N.useEffect(()=>{const s=vt.current.parallax,m=()=>[...wt.current.values()].map(J=>J.querySelector("[data-parallax]"));if(!s||!C){m().forEach(J=>{J&&(J.style.transform="")});return}let d=0;const A=fs(pt.current),v=()=>{d=0;const J=A?A.getBoundingClientRect():{top:0,bottom:window.innerHeight},w=Math.max(J.top,0),Ot=Math.min(J.bottom,window.innerHeight),T=(w+Ot)/2;wt.current.forEach(Mt=>{const ee=Mt.querySelector("[data-parallax]");if(!ee)return;const It=Mt.getBoundingClientRect();if(It.bottom<w-200||It.top>Ot+200)return;const ne=s*.2*It.height,ue=re(-(It.top+It.height/2-T)*s*.25,-ne,ne);ee.style.transform=`translate3d(0, ${ue.toFixed(2)}px, 0) scale(${(1+s*.4+.002).toFixed(3)})`})},H=()=>{d||(d=requestAnimationFrame(v))};return v(),window.addEventListener("scroll",H,{capture:!0,passive:!0}),window.addEventListener("resize",H,{passive:!0}),()=>{cancelAnimationFrame(d),window.removeEventListener("scroll",H,{capture:!0}),window.removeEventListener("resize",H)}},[C,lt]),N.useEffect(()=>{const s=S.current;return()=>{cancelAnimationFrame(s.raf),cancelAnimationFrame(s.flush)}},[]);const Qt=s=>{wt.current.forEach((m,d)=>{s&&d!==s?m.setAttribute("data-dimmed",""):m.removeAttribute("data-dimmed")})},xe=s=>{vt.current.focusOnHover&&!P.current?.active&&Qt(s)},qt=s=>{vt.current.focusOnHover&&Qt(null),s.currentTarget.style.removeProperty("--masonry-tilt-x"),s.currentTarget.style.removeProperty("--masonry-tilt-y")},we=s=>{if(vt.current.hoverEffect!=="tilt"||P.current?.active)return;const m=s.currentTarget,d=m.getBoundingClientRect(),A=(s.clientX-d.left)/d.width-.5,v=(s.clientY-d.top)/d.height-.5;m.style.setProperty("--masonry-tilt-x",`${(-v*10).toFixed(2)}deg`),m.style.setProperty("--masonry-tilt-y",`${(A*10).toFixed(2)}deg`)},te=()=>{const s=P.current;if(window.removeEventListener("pointermove",Mn),window.removeEventListener("pointerup",te),window.removeEventListener("pointercancel",te),P.current=null,!s?.active)return;const m=At.current.get(s.id),d=wt.current.get(s.id);m&&(m.dragging=!1),d?.removeAttribute("data-dragging"),pt.current?.removeAttribute("data-dragging"),E.current=!0,setTimeout(()=>{E.current=!1},0),Ct(),s.moved&&vt.current.onReorder?.(j.current)},Mn=s=>{const m=P.current,d=pt.current;if(!m||!d||s.pointerId!==m.pointerId)return;if(!m.active){if(Math.hypot(s.clientX-m.startX,s.clientY-m.startY)<6)return;const Tt=At.current.get(m.id);if(!Tt?.shown)return;m.active=!0,Tt.dragging=!0,Tt.vx=Tt.vy=Tt.vs=0,wt.current.get(m.id)?.setAttribute("data-dragging",""),d.setAttribute("data-dragging",""),Qt(null)}const A=d.getBoundingClientRect(),v=At.current.get(m.id);if(!v)return;v.x=s.clientX-A.left-m.offsetX,v.y=s.clientY-A.top-m.offsetY,v.s=1,at(m.id,v),Ct();const H=j.current,J=H.find(Tt=>St(Tt)===m.id),w=B.current;if(!J||!w.width)return;const Ot=H.filter(Tt=>St(Tt)!==m.id),T=ms(Ot,J,w.width,w.columns,w.columnWidth,w.gap,w.measured),Mt=v.x+v.w/2,ee=v.y+v.h/2,It=H.indexOf(J);let ne=It,ue=Math.hypot(T[It].x-Mt,T[It].y-ee);const la=ue*.8-6;if(T.forEach((Tt,ua)=>{const Ye=Math.hypot(Tt.x-Mt,Tt.y-ee);Ye<ue&&Ye<la&&(ue=Ye,ne=ua)}),ne===It)return;const Rn=Ot.map(St);Rn.splice(ne,0,m.id),m.moved=!0,W(Rn)},oa=(s,m)=>{if(!vt.current.draggable||s.button!==0||s.pointerType==="touch"||$)return;const A=pt.current,v=At.current.get(m);if(!A||!v)return;const H=A.getBoundingClientRect();P.current={id:m,pointerId:s.pointerId,startX:s.clientX,startY:s.clientY,offsetX:s.clientX-H.left-v.x,offsetY:s.clientY-H.top-v.y,active:!1,moved:!1},window.addEventListener("pointermove",Mn),window.addEventListener("pointerup",te),window.addEventListener("pointercancel",te)},ia=(s,m,d)=>{if(E.current){s.preventDefault();return}const A=vt.current;A.onItemClick?.(m,d,s),!s.defaultPrevented&&A.lightbox&&(s.preventDefault(),M.current+=1,V(!1),ot(St(m)))},We=$?ft.findIndex(s=>St(s)===$):-1,_t=We>=0?ft[We]:null,In=s=>wt.current.get(s)?.querySelector("[data-media]")?.getBoundingClientRect()??null,sa=s=>{const m=ra(s,q),d=window.innerWidth<640?16:72,A=s.title||s.description||s.url?64:0,v=Math.max(40,window.innerWidth-d*2),H=Math.max(40,window.innerHeight-d*2-A);let J=v,w=J*m;w>H&&(w=H,J=w/m);const Ot=(window.innerWidth-J)/2,T=(window.innerHeight-A-w)/2;return{left:Ot,top:T,width:J,height:w,room:A}},ke=()=>{if(!$||I)return;M.current+=1;const s=M.current,m=X.current,d=m?.querySelector("[data-box-image]"),A=m?.querySelector("[data-box-backdrop]"),v=In($);if(V(!0),!d||!v||nt()){ot(null),V(!1);return}const H=d.getBoundingClientRect(),J=v.width/H.width;d.getAnimations().forEach(Ot=>Ot.cancel());const w=d.animate([{transform:"none",borderRadius:"6px"},{transform:`translate(${v.left-H.left}px, ${v.top-H.top}px) scale(${J})`,borderRadius:`${a/Math.max(J,.01)}px`}],{duration:380,easing:Ze,fill:"forwards"});A?.animate([{opacity:1},{opacity:0}],{duration:300,easing:"ease",fill:"forwards"}),m?.querySelectorAll("[data-box-fade]").forEach(Ot=>Ot.animate([{opacity:1},{opacity:0}],{duration:160,fill:"forwards"})),w.finished.then(()=>{s===M.current&&(ot(null),V(!1))}).catch(()=>{})},Ae=s=>{if(!_t||I||ft.length<2)return;const m=ft[(We+s+ft.length)%ft.length];ot(St(m))};fe(()=>{if(!$)return;const s=wt.current.get($);return s?.setAttribute("data-hidden",""),()=>s?.removeAttribute("data-hidden")},[$]);const Ee=N.useRef(null);fe(()=>{const s=X.current;if(!$||!s){Ee.current=null;return}const m=s.querySelector("[data-box-image]"),d=s.querySelector("[data-box-backdrop]"),A=s.querySelectorAll("[data-box-fade]");if(!m)return;if(Ee.current){m.animate([{opacity:0,transform:"scale(0.97)"},{opacity:1,transform:"none"}],{duration:nt()?1:320,easing:Ze}),Ee.current=$;return}Ee.current=$;const v=In($),H=m.getBoundingClientRect();if(v&&!nt()){const J=v.width/H.width;m.animate([{transform:`translate(${v.left-H.left}px, ${v.top-H.top}px) scale(${J})`,borderRadius:`${a/Math.max(J,.01)}px`},{transform:"none",borderRadius:"6px"}],{duration:520,easing:Ze}),d?.animate([{opacity:0},{opacity:1}],{duration:360,easing:"ease"}),A.forEach(w=>w.animate([{opacity:0},{opacity:0,offset:.5},{opacity:1}],{duration:560,easing:"ease"}))}},[$]),$&&(tt.current=$);const jn=!!$;N.useEffect(()=>{if(!jn)return;const s=document.documentElement.style.overflow;document.documentElement.style.overflow="hidden",X.current?.querySelector("[data-box-close]")?.focus({preventScroll:!0});const m=wt.current;return()=>{document.documentElement.style.overflow=s,m.get(tt.current)?.querySelector("[data-card]")?.focus({preventScroll:!0})}},[jn]),N.useEffect(()=>{if(!$)return;const s=m=>{m.key==="Escape"?ke():m.key==="ArrowRight"?Ae(1):m.key==="ArrowLeft"&&Ae(-1)};return window.addEventListener("keydown",s),()=>window.removeEventListener("keydown",s)});const Tn=us.includes(U)?U:"hover",ca=it.hoverEffect,Yt=_t&&typeof document<"u"?sa(_t):null;return u.jsxs("div",{ref:pt,className:[Xi,ut].filter(Boolean).join(" "),style:{"--masonry-radius":`${Math.max(0,a)}px`,...kt},"data-hover":ca,role:"list",children:[(C?.tiles??[]).map((s,m)=>{const{item:d}=s,A=s.id,v=d.title||d.alt||void 0,H={className:Vi,"data-card":"",onClick:w=>ia(w,d,m),onPointerDown:w=>oa(w,A),onPointerEnter:()=>xe(A),onPointerLeave:qt,onPointerMove:we},J=u.jsxs("span",{className:br,"data-media":"",children:[u.jsx("span",{className:Gi,"data-parallax":"",children:u.jsx("img",{className:vr,src:d.img,alt:d.alt??d.title??"",draggable:!1,decoding:"async","data-loaded":i.current.has(A)?"":void 0,ref:w=>{w?.complete&&w.naturalWidth&&!i.current.has(A)&&xt(A)},onLoad:()=>xt(A),onError:()=>xt(A)})}),Tn!=="none"&&(d.title||d.description)&&u.jsxs("span",{className:Ki,"data-mode":Tn,children:[d.title&&u.jsx("span",{className:Zi,children:d.title}),d.description&&u.jsx("span",{className:Ji,children:d.description})]})]});return u.jsx("div",{ref:w=>{w?wt.current.set(A,w):wt.current.delete(A)},className:qi,style:{width:s.w,height:s.h},"data-id":A,role:"listitem",children:!st&&d.url?u.jsx("a",{...H,href:d.url,target:"_blank",rel:"noopener noreferrer",draggable:!1,"aria-label":v,children:J}):st||bt?u.jsx("button",{...H,type:"button","aria-label":v,children:J}):u.jsx("div",{...H,children:J})},A)}),L.map(s=>u.jsx("div",{ref:m=>{m?k.current.set(s.id,m):k.current.delete(s.id)},className:Qi,style:{width:s.w,height:s.h,transform:`translate3d(${s.x}px, ${s.y}px, 0) scale(${s.s})`},"aria-hidden":"true",children:u.jsx("div",{className:br,children:u.jsx("img",{className:vr,src:s.item.img,alt:"","data-loaded":"",draggable:!1})})},`ghost-${s.id}`)),_t&&Yt&&ha.createPortal(u.jsxs("div",{ref:X,className:ts,role:"dialog","aria-modal":"true","aria-label":_t.title||_t.alt||"Image",children:[u.jsx("div",{className:es,"data-box-backdrop":"",onClick:ke}),u.jsx("img",{className:ns,"data-box-image":"",src:_t.img,alt:_t.alt??_t.title??"",draggable:!1,style:{width:Yt.width,height:Yt.height,left:Yt.left,top:Yt.top,borderRadius:6},onClick:ke}),Yt.room>0&&u.jsxs("div",{className:rs,"data-box-fade":"",style:{top:Yt.top+Yt.height+18},children:[_t.title&&u.jsx("span",{children:_t.title}),_t.description&&u.jsx("span",{className:as,children:_t.description}),_t.url&&u.jsxs("a",{href:_t.url,target:"_blank",rel:"noopener noreferrer",children:["Open",u.jsx(me,{icon:Hi,size:16,strokeWidth:2})]})]}),u.jsx("button",{type:"button",className:os,"data-box-fade":"","data-box-close":"","aria-label":"Close",onClick:ke,children:u.jsx(me,{icon:Ui,size:20,strokeWidth:2})}),ft.length>1&&u.jsxs(u.Fragment,{children:[u.jsx("button",{type:"button",className:is,"data-box-fade":"","aria-label":"Previous",onClick:()=>Ae(-1),children:u.jsx(me,{icon:$i,size:20,strokeWidth:2})}),u.jsx("button",{type:"button",className:ss,"data-box-fade":"","aria-label":"Next",onClick:()=>Ae(1),children:u.jsx(me,{icon:Bi,size:20,strokeWidth:2})})]})]}),document.body)]})},hs=["img/1.webp","img/2.webp","img/3.webp","img/18.webp","img/5.webp","img/14.webp","img/6.webp","img/7.webp","img/8.webp","img/16.webp","img/13.webp","img/9.webp","img/10.webp","img/22.webp","img/11.webp","img/15.webp","img/17.webp","img/12.webp","img/19.webp","img/20.webp","img/21.webp","img/23.webp"],gs=["img/RoomCross2.webp","img/Watcher.webp","img/1vs1.webp","img/RoomPanagia2.webp","img/256.webp","img/256-2.webp","img/Start.webp","img/Start2.webp","img/Eversor.webp","img/mid.webp","img/mid3.webp"],ws=()=>u.jsxs("section",{id:"work",className:"bg-black pb-35",children:[u.jsxs("div",{className:"container mx-auto px-3 md:px-10",children:[u.jsx("div",{className:"px-5 py-10",children:u.jsx(Fn,{title:"3d animations / Visuals",containerClass:"mt-5 !text-yellow-300 text-center"})}),u.jsx(Wi,{slides:gs}),u.jsx("br",{}),u.jsx("div",{className:"border-hsla relative mb-7 h-96 w-full overflow-hidden rounded-md md:h-[65vh] ",children:u.jsx($t,{src:"videos/feature-12.webm",title:u.jsx(u.Fragment,{children:"Beyond The End"}),titleButton:"Watch full video",description:u.jsx(u.Fragment,{children:`Promotional animation for Andri J and Motive Hits's third album "Beyond the End"`}),href:"https://www.youtube.com/watch?v=O4CYOYftk1s"})}),u.jsx("div",{className:"border-hsla relative mb-7 h-96 w-full overflow-hidden rounded-md md:h-[65vh] ",children:u.jsx($t,{src:"videos/feature-1.mp4",title:u.jsx(u.Fragment,{children:"dialleima"}),description:u.jsx(u.Fragment,{children:"3D animated music video for the artist Agrimi"}),titleButton:"Watch full video",href:"https://www.youtube.com/watch?v=57m9Sb6Nk4M"})}),u.jsx("div",{className:"border-hsla relative mt-7 h-96 w-full overflow-hidden rounded-md md:h-[65vh] ",children:u.jsx($t,{src:"videos/feature-13.webm",title:u.jsx(u.Fragment,{children:"Closed Circuit II"}),description:u.jsx(u.Fragment,{children:`Promotional animation for music producer Eversor's album "Closed Circuit ΙΙ"`}),href:"https://vimeo.com/1127080265",titleButton:"Watch full video"})}),u.jsx("br",{}),u.jsxs("div",{className:"grid h-[135vh] grid-cols-2 grid-rows-3 gap-7",children:[u.jsx("div",{className:"bento-tilt_1 row-span-1 md:col-span-1 md:row-span-2",children:u.jsx($t,{title:u.jsx(u.Fragment,{children:"aethales"}),description:u.jsx(u.Fragment,{children:`Animation for producer 256Colors's EP "Aethales Pt.2"`}),src:"videos/feature-14.webm",titleButton:"Watch full video",href:"https://www.youtube.com/watch?v=DNKnkBBHH-U"})}),u.jsx("div",{className:"bento-tilt_1 row-span-1 ms-32 md:col-span-1 md:ms-0",children:u.jsx($t,{src:"videos/feature-3.webm"})}),u.jsx("div",{className:"bento-tilt_1 me-14 md:col-span-1 md:me-0",children:u.jsx($t,{title:u.jsx(u.Fragment,{children:"go-ship"}),description:u.jsx(u.Fragment,{children:"3D animated music video for the artist Silent"}),src:"videos/feature-4.webm",titleButton:"Watch full video",href:"https://www.youtube.com/watch?v=kZOZSruDpRw"})}),u.jsx(Oe,{src:"videos/feature-2.webm"}),u.jsx(Oe,{src:"videos/feature-11.webm"})]}),u.jsx("div",{className:"border-hsla relative mt-7 h-96 w-full overflow-hidden rounded-md md:h-[65vh] ",children:u.jsx($t,{src:"videos/hero-2.webm",title:u.jsx(u.Fragment,{children:"Unusual Mind"}),description:u.jsx(u.Fragment,{children:'Scene from my animated short film "Unusual Mind" 2025'}),titleButton:"Watch film here",href:"https://youtu.be/_xJd7ZvUFc4?si=GA5onEsLdznPnSOo"})}),u.jsxs("div",{className:"grid  grid-cols-1 md:grid-cols-2 mt-7 gap-7",children:[u.jsx(Oe,{src:"videos/feature-8.webm"}),u.jsx(Oe,{src:"videos/feature-9.webm"})]}),u.jsx("div",{className:"border-hsla relative mt-7 h-96 w-full overflow-hidden rounded-md md:h-[100vh] ",children:u.jsx($t,{src:"videos/feature-15.webm",title:u.jsx(u.Fragment,{children:"Beware The Watcher"}),titleButton:"Watch full video",href:"https://www.youtube.com/watch?v=F5xw7PsacuA"})})]}),u.jsxs("div",{className:"px-5 py-20",children:[u.jsx(Fn,{title:"Illustrations",containerClass:"mt-5 mb-10 !text-pink-300 text-center"}),u.jsx("div",{className:"px-5",children:u.jsx(ps,{items:hs.map((t,e)=>({id:t.match(/\/([^/]+)\.[^.]+$/)?.[1]??String(e+1),img:t})),columnWidth:350,gap:12,radius:5,animateFrom:"bottom",hoverEffect:"zoom",captions:"hover",lightbox:!0,draggable:!0,columns:"auto",stagger:.05,duration:.6,bounce:.15,blurToFocus:!0,focusOnHover:!1,parallax:0,revealOnScroll:!0})})]})]});export{ws as default};
