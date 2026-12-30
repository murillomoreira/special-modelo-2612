/* Yvity v3 · scripts compartilhados */
(function(){
 var $=function(s,c){return(c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
 var CFG=window.SITE||{},WA=CFG.wa||"";
 var reduce=window.matchMedia("(prefers-reduced-motion:reduce)").matches;
 var pad=function(n){n=String(n);return n.length<2?"0"+n:n};
 $$("[data-wa]").forEach(function(a){if(WA){a.href="https://wa.me/"+WA+"?text="+encodeURIComponent(a.dataset.msg||CFG.msg||"");a.target="_blank";a.rel="noopener"}});
 /* abertura (so na home) */
 var pre=$("#pre");
 function open(){document.body.classList.remove("pre");document.body.classList.add("ready");if(pre)pre.classList.add("go");try{sessionStorage.setItem("yv3","1")}catch(e){}setTimeout(function(){document.body.classList.add("done");if(pre)pre.style.display="none"},1500)}
 if(pre){var skip=reduce||/nopre/.test(location.search);try{skip=skip||sessionStorage.getItem("yv3")}catch(e){}
  if(skip){pre.style.display="none";document.body.classList.remove("pre");document.body.classList.add("ready","done")}else setTimeout(open,1100)}
 /* menu */
 var nav=$("#nav");$("#bg")&&$("#bg").addEventListener("click",function(){nav.classList.toggle("open")});$$("#nav a").forEach(function(a){a.addEventListener("click",function(){nav.classList.remove("open")})});
 /* manifesto */
 var mf=$("#mf");if(mf){(function split(n){Array.prototype.slice.call(n.childNodes).forEach(function(c){if(c.nodeType===3){var f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(function(t){if(!t||/^\s+$/.test(t))f.appendChild(document.createTextNode(t));else{var s=document.createElement("span");s.textContent=t;f.appendChild(s)}});n.replaceChild(f,c)}else if(c.nodeType===1)split(c)})})(mf)}
 var words=mf?$$("span",mf):[];
 /* scroll: cabecalho, whatsapp (rAF) e destaques (IntersectionObserver) */
 var hd=$("#hd"),wa=$("#wa"),tick=false,sHd=false,sWa=false;
 function upd(){tick=false;var sy=window.scrollY,vh=window.innerHeight;if(hd&&!hd.classList.contains("solid")){var a=sy>40;if(a!==sHd){sHd=a;hd.classList.toggle("sc",a)}}if(wa){var b=sy>vh*.7;if(b!==sWa){sWa=b;wa.classList.toggle("on",b)}}}
 function onS(){if(!tick){tick=true;requestAnimationFrame(upd)}}window.addEventListener("scroll",onS,{passive:true});upd();
 if("IntersectionObserver" in window){
  if(words.length){var wo=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting||e.boundingClientRect.top<0){e.target.classList.add("l");wo.unobserve(e.target)}})},{rootMargin:"0px 0px -26% 0px"});words.forEach(function(w){wo.observe(w)})}
  var chs=$$(".chap");if(chs.length){var co=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){$$(".chnav a").forEach(function(a){a.classList.toggle("on",a.getAttribute("href")==="#"+e.target.id)})}})},{rootMargin:"-40% 0px -55% 0px"});chs.forEach(function(c){co.observe(c)})}
 }else{words.forEach(function(w){w.classList.add("l")})}
 /* video do hero e do passeio */
 $$("video[data-src]").forEach(function(v){v.src=v.dataset.src;v.play().catch(function(){})});
 $$("[data-vp]").forEach(function(b){b.addEventListener("click",function(){var v=$(b.dataset.vp);if(v.paused){v.play();b.textContent="❚❚"}else{v.pause();b.textContent="▶"}})});
 /* visualizador em tela cheia */
 var items=[],idx=0,box=null,img,bgd;var tX=null,tY=null;
 function build(){box=document.createElement("div");box.className="lbx";box.setAttribute("role","dialog");box.setAttribute("aria-modal","true");
  box.innerHTML='<div class="bg"></div><div class="top"><div class="ct2"><b id="lbn">01</b> / <span id="lbt">00</span> &nbsp;·&nbsp; <span id="lbc"></span></div><div class="tools"><button id="lbf" aria-label="Tela cheia" title="Tela cheia">⛶</button><button id="lbx" aria-label="Fechar" title="Fechar (Esc)">✕</button></div></div><div class="stg"><figure><img alt=""></figure></div><button class="nv pv" aria-label="Anterior" title="Anterior (←)">←</button><button class="nv nx" aria-label="Próxima" title="Próxima (→)">→</button><div class="cap2"><b></b><span></span></div>';
  document.body.appendChild(box);img=$("img",box);bgd=$(".bg",box);
  $("#lbx",box).onclick=close;$(".pv",box).onclick=function(e){e.stopPropagation();go(-1)};$(".nx",box).onclick=function(e){e.stopPropagation();go(1)};
  $("#lbf",box).onclick=function(){var d=document;if(!d.fullscreenElement){(box.requestFullscreen||box.webkitRequestFullscreen||function(){}).call(box)}else{(d.exitFullscreen||d.webkitExitFullscreen).call(d)}};
  $(".stg",box).addEventListener("click",function(e){if(e.target===this||e.target.tagName==="FIGURE")close()});
  box.addEventListener("touchstart",function(e){if(e.touches.length===1){tX=e.touches[0].clientX;tY=e.touches[0].clientY}},{passive:true});
  box.addEventListener("touchend",function(e){if(tX===null)return;var dx=e.changedTouches[0].clientX-tX,dy=e.changedTouches[0].clientY-tY;tX=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.3)go(dx<0?1:-1);else if(dy>90&&Math.abs(dy)>Math.abs(dx)*1.5)close()},{passive:true});
  img.addEventListener("load",function(){img.classList.remove("ld");if(img.naturalWidth)img.style.maxWidth=Math.round(img.naturalWidth*1.35)+"px"})}
 function show(n){idx=(n+items.length)%items.length;var a=items[idx];img.classList.add("ld");img.style.maxWidth="";img.src=a.href;img.alt=a.title||"";bgd.style.backgroundImage="url("+(a.th||a.href)+")";
  $("#lbn",box).textContent=pad(idx+1);$("#lbt",box).textContent=pad(items.length);$("#lbc",box).textContent=a.cat||"";box.querySelector(".cap2 b").textContent=a.title||"";box.querySelector(".cap2 span").textContent=a.sub||"";
  [1,-1].forEach(function(d){var o=items[(idx+d+items.length)%items.length];if(o){var p=new Image();p.src=o.href}})}
 function go(d){show(idx+d)}
 function openLB(list,i){if(!box)build();items=list;box.classList.add("on");document.documentElement.style.overflow="hidden";show(i)}
 function close(){if(!box)return;box.classList.remove("on");document.documentElement.style.overflow="";if(document.fullscreenElement)(document.exitFullscreen||document.webkitExitFullscreen).call(document)}
 window.YV_open=openLB;
 function obj(a){return{href:a.dataset.full||a.href,th:a.dataset.th,title:a.dataset.title,cat:a.dataset.cat,sub:a.dataset.sub}}
 document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("[data-lb]");if(!a)return;e.preventDefault();var grp=a.dataset.lbs||"all";var list=$$('[data-lb][data-lbs="'+grp+'"]');openLB(list.map(obj),list.indexOf(a))});
 document.addEventListener("keydown",function(e){if(!box||!box.classList.contains("on"))return;if(e.key==="Escape")close();else if(e.key==="ArrowLeft")go(-1);else if(e.key==="ArrowRight")go(1)});
 /* sequencias dos ambientes (meio animadas) */
 $$(".stage").forEach(function(st){var sl=$$(".sl",st),th=$$(".thumbs button",st.parentNode),n=sl.length,i=0,timer=null,hover=false,vis=false;var cn=$(".ct2",st);
  function set(k){i=(k+n)%n;sl.forEach(function(s,j){s.classList.toggle("on",j===i)});th.forEach(function(t,j){t.classList.toggle("on",j===i)});if(cn)cn.textContent=pad(i+1)+" / "+pad(n);var a=sl[i];$(".cp b",st).textContent=a.dataset.title;$(".cp span",st).textContent=a.dataset.cat;restart()}
  function restart(){clearTimeout(timer);if(vis&&!hover&&!reduce)timer=setTimeout(function(){set(i+1)},6500)}
  $(".pv",st).onclick=function(e){e.stopPropagation();set(i-1)};$(".nx",st).onclick=function(e){e.stopPropagation();set(i+1)};
  th.forEach(function(t,j){t.addEventListener("click",function(){set(j)})});
  var list=sl.map(function(s){return{href:s.dataset.full,th:s.dataset.th,title:s.dataset.title,cat:s.dataset.cat}});
  st.addEventListener("click",function(e){if(e.target.closest(".nv"))return;openLB(list,i)});$(".fs",st).onclick=function(e){e.stopPropagation();openLB(list,i)};
  st.addEventListener("mouseenter",function(){hover=true;clearTimeout(timer)});st.addEventListener("mouseleave",function(){hover=false;restart()});
  if("IntersectionObserver" in window)new IntersectionObserver(function(es){vis=es[0].isIntersecting;restart()},{threshold:.4}).observe(st);else vis=true;
  if(cn)cn.textContent="01 / "+pad(n)});
 /* formulario */
 var fm=$("#fm");if(fm)fm.addEventListener("submit",function(e){e.preventDefault();var g=function(s){return $(s).value};var m="Olá! Vi o site da Yvity e quero conhecer o showroom.\nNome: "+g("#f1")+"\nWhatsApp: "+g("#f2")+"\nCidade: "+g("#f3")+"\nJá tenho arquiteto: "+g("#f4")+"\nSobre o ambiente: "+g("#f5");
  window.open("https://wa.me/"+WA+"?text="+encodeURIComponent(m),"_blank")});
})();

/* hero: slideshow (le assets/data/hero.json; em file:// usa assets/data/data.js). Avanca sozinho; so transform/opacity. */
;(function(){
 var d=document,$=function(s,c){return(c||d).querySelector(s)},$$=function(s,c){return[].slice.call((c||d).querySelectorAll(s))};
 var roots=$$("[data-hs]");if(!roots.length)return;
 var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion:reduce)").matches;
 function el(t,c){var e=d.createElement(t);if(c)e.className=c;return e}
 function pad(n){return(n<10?"0":"")+n}
 function load(cb){
  function fb(){var s=d.createElement("script");s.src="assets/data/data.js";s.onload=function(){cb(window.DATA||{})};s.onerror=function(){cb({})};d.head.appendChild(s)}
  if(location.protocol==="file:"||!window.fetch)return fb();
  fetch("assets/data/hero.json",{cache:"no-cache"}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(h){cb({hero:h})}).catch(fb)}
 function init(root,h){
  if(!h||!h.slides||!h.slides.length)return;
  var L=h.slides.slice().sort(function(a,b){return(a.ordem||0)-(b.ordem||0)}),N=L.length,iv=h.intervalo||5.5;
  var box=$(".hs-frame",root),prog=$(".hs-prog",root),num=$(".hs-num",root),cap=$(".hs-cap",root),t=$(".hs-t span",root),l=$(".hs-l",root),a=$(".hs-a",root),ctl=$(".hs-ctl",root);
  if(!box)return;
  var first=$(".s",box),slides=[],segs=[],cur=0,hold=false;
  $$(".s",box).forEach(function(w,i){if(i)box.removeChild(w)});
  box.style.setProperty("--d",(iv+1.8)+"s");root.style.setProperty("--iv",iv+"s");
  L.forEach(function(s,i){var w,im;
   if(i===0&&first){w=first;im=$("img",w);if(im.getAttribute("src")!==s.imagem)im.src=s.imagem;im.alt=s.alt||""}
   else{w=el("div","s");im=new Image();im.alt=s.alt||"";im.decoding="async";im.dataset.src=s.imagem;w.appendChild(im);box.appendChild(w)}
   w.className="s k"+(i%4)+(i===0?" on":"");slides.push(w);
   if(prog){var b=el("button");b.type="button";b.setAttribute("aria-label","Foto "+(i+1));b.appendChild(el("b"));b.onclick=function(){go(i)};prog.appendChild(b);segs.push(b)}});
  function ld(i){var im=$("img",slides[i]);if(im&&!im.getAttribute("src"))im.src=im.dataset.src}
  function setCap(){var s=L[cur];
   if(num)num.innerHTML="<b>"+pad(cur+1)+"</b><span> / "+pad(N)+"</span>";
   if(t)t.textContent=s.titulo||s.legenda||"";if(l)l.textContent=s.titulo?(s.legenda||""):"";
   if(a){if(s.link){a.href=s.link;a.textContent=s.link_texto||"Ver projetos";a.hidden=false}else a.hidden=true}
   if(cap){cap.classList.remove("ani");void cap.offsetWidth;cap.classList.add("ani")}}
  function setSegs(){segs.forEach(function(b,i){b.classList.remove("run","done");if(i<cur)b.classList.add("done");
   else if(i===cur){void b.offsetWidth;b.classList.add(reduce?"done":"run")}})}
  function go(n){var prev=cur;cur=(n+N)%N;ld(cur);ld((cur+1)%N);
   slides.forEach(function(w,i){w.classList.remove("on","prev");if(i===cur)w.classList.add("on");else if(i===prev&&prev!==cur)w.classList.add("prev")});
   setCap();setSegs()}
  if(N<2){return}
  if(ctl)ctl.hidden=false;ld(1);
  var pv=$(".pv",root),nx=$(".nx",root);if(pv)pv.onclick=function(){go(cur-1)};if(nx)nx.onclick=function(){go(cur+1)};
  /* o fim da barra de progresso do slide atual passa para o proximo */
  if(prog)prog.addEventListener("animationend",function(e){if(e.animationName==="hsprog")go(cur+1)});
  /* pausa so ao tocar/segurar (e retoma sozinho ao soltar) */
  root.addEventListener("pointerdown",function(e){if(e.target.closest&&e.target.closest("a,button"))return;hold=true;root.classList.add("hold")});
  function rel(){if(hold){hold=false;root.classList.remove("hold")}}
  d.addEventListener("pointerup",rel);d.addEventListener("pointercancel",rel);window.addEventListener("blur",rel);
  /* fora da tela: pausa (economiza processamento) */
  if("IntersectionObserver" in window)new IntersectionObserver(function(es){root.classList.toggle("off",!es[0].isIntersecting)}).observe(root);
  setCap();setSegs()}
 load(function(D){roots.forEach(function(r){init(r,D.hero)})});
})();
