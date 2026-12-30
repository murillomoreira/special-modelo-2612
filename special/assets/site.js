/* Special Office · scripts simples (sem framework). Conteudo vem de assets/data/*.json */
(function(){
 var $=function(s,c){return(c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
 var CFG=window.SITE||{},WA=CFG.wa||"",MSG=CFG.msg||"Olá! Vim pelo site da Special Office e gostaria de um orçamento.";
 var reduce=window.matchMedia("(prefers-reduced-motion:reduce)").matches;
 var pad=function(n,l){n=String(Math.floor(n));while(n.length<(l||2))n="0"+n;return n};
 var byOrd=function(a,b){return(a.ordem||0)-(b.ordem||0)};
 function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
 function wa(root){$$("[data-wa]",root).forEach(function(a){if(WA){a.href="https://wa.me/"+WA+"?text="+encodeURIComponent(a.dataset.msg||MSG);a.target="_blank";a.rel="noopener"}})}
 /* menu */
 var nav=$("#nav"),bg=$("#bg");if(bg)bg.addEventListener("click",function(){nav.classList.toggle("open")});$$("#nav a").forEach(function(a){a.addEventListener("click",function(){nav.classList.remove("open")})});
 /* cabecalho e botao do whatsapp (rolagem leve) */
 var hd=$("#hd"),wab=$(".wa"),tick=false,sHd=false,sWa=false;
 function upd(){tick=false;var sy=window.scrollY,vh=window.innerHeight;if(hd&&!hd.classList.contains("solid")){var a=sy>vh*.5;if(a!==sHd){sHd=a;hd.classList.toggle("sc",a)}}if(wab){var b=sy>vh*.8;if(b!==sWa){sWa=b;wab.classList.toggle("on",b)}}}
 window.addEventListener("scroll",function(){if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});upd();
 /* aparecer ao rolar (fade simples) */
 var io=("IntersectionObserver" in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12}):null;
 function watch(root){$$(".rvl",root).forEach(function(x){io?io.observe(x):x.classList.add("in")})}
 /* formulario */
 var fm=$("#fm");if(fm)fm.addEventListener("submit",function(e){e.preventDefault();var g=function(i){return $(i).value};var m="Olá! Vi o site da Special Office e gostaria de um orçamento.\nEspaço: "+g("#f1")+"\nLocal: "+g("#f2")+"\nNome: "+g("#f3")+"\nContato: "+g("#f5")+"\nPreciso de: "+g("#f4");
  window.open("https://wa.me/"+WA+"?text="+encodeURIComponent(m),"_blank")});
 /* faixa de destaques: setas */
 function arrows(){var st=$(".strip");if(st){var a=$("[data-sp]"),b=$("[data-sn]");if(a)a.onclick=function(){st.scrollBy({left:-st.clientWidth*.7,behavior:"smooth"})};if(b)b.onclick=function(){st.scrollBy({left:st.clientWidth*.7,behavior:"smooth"})}}}

 /* ---------- dados (JSON; fallback data.js em file://) ---------- */
 function loadData(names,cb){
  function fallback(){var s=document.createElement("script");s.src="assets/data/data.js";s.onload=function(){cb(window.DATA||{})};s.onerror=function(){cb({})};document.head.appendChild(s)}
  if(location.protocol==="file:"||!window.fetch)return fallback();
  Promise.all(names.map(function(n){return fetch("assets/data/"+n+".json",{cache:"no-cache"}).then(function(r){if(!r.ok)throw 0;return r.json()})}))
   .then(function(a){var d={};names.forEach(function(n,i){d[n]=a[i]});cb(d)}).catch(fallback)}

 /* ---------- ambientes, destaques, projetos, depoimentos ---------- */
 function thumb(p){return p.miniatura||p.imagem}
 function nameOf(amb,id){var a=(amb||[]).filter(function(x){return x.id===id})[0];return a?a.nome:id}
 function ambs(D){var box=$("#ambs");if(!box||!D.ambientes)return;var P=(D.projetos&&D.projetos.itens)||[];
  D.ambientes.itens.slice().sort(byOrd).forEach(function(a){var n=P.filter(function(p){return p.categoria===a.id}).length;if(!n)return;
   var l=el("a");l.href="projetos.html?cat="+a.id;var im=new Image();im.src=a.miniatura||a.imagem;im.alt=a.nome;im.loading="lazy";l.appendChild(im);
   var s=el("span");s.appendChild(el("b","",a.curto||a.nome));s.appendChild(el("small","",a.nome+" · "+n+(n===1?" foto":" fotos")));l.appendChild(s);box.appendChild(l)})}
 function tile(p,set,cls,amb){var a=el("a",cls);a.href=p.imagem;a.setAttribute("data-lb","");a.dataset.lbs=set;a.dataset.c=p.categoria;a.dataset.catname=nameOf(amb,p.categoria);a.dataset.title=p.titulo||"";a.dataset.th=thumb(p);
  var im=new Image();im.src=thumb(p);if(p.largura)im.width=p.largura;if(p.altura)im.height=p.altura;im.loading="lazy";im.alt=p.titulo||"";a.appendChild(im);return a}
 function dest(D){var box=$("#dest");if(!box||!D.projetos)return;var amb=D.ambientes&&D.ambientes.itens;
  D.projetos.itens.filter(function(p){return p.destaque}).sort(byOrd).forEach(function(p){var a=tile(p,"feat","",amb);a.appendChild(el("span","mono",nameOf(amb,p.categoria)));box.appendChild(a)});arrows()}
 var chips=[],items=[];
 function reveal(){var vis=items.filter(function(i){return !i.classList.contains("hide")});vis.forEach(function(i,k){i.classList.remove("in");setTimeout(function(){i.classList.add("in")},Math.min(k,14)*30)})}
 function applyFilter(f,push){chips.forEach(function(c){c.classList.toggle("on",c.dataset.f===f)});items.forEach(function(i){i.classList.toggle("hide",f!=="all"&&i.dataset.c!==f)});var n=items.filter(function(i){return !i.classList.contains("hide")}).length,cn=$("#cnt");if(cn)cn.textContent=n;if(push&&history.replaceState)history.replaceState(null,"",f==="all"?location.pathname:"?cat="+f);reveal()}
 function gallery(D){var gal=$("#gal"),cb=$("#chips");if(!gal||!D.projetos)return;var amb=(D.ambientes&&D.ambientes.itens)||[],P=D.projetos.itens.slice().sort(byOrd);
  var all=el("button","chip on");all.dataset.f="all";all.appendChild(document.createTextNode("Todos"));all.appendChild(el("i","",P.length));cb.appendChild(all);
  amb.slice().sort(byOrd).forEach(function(a){var n=P.filter(function(p){return p.categoria===a.id}).length;if(!n)return;var c=el("button","chip");c.dataset.f=a.id;c.appendChild(document.createTextNode(a.nome));c.appendChild(el("i","",n));cb.appendChild(c)});
  P.forEach(function(p){var a=tile(p,"gal","it",amb);var lab=el("span","lab");lab.appendChild(el("small","",nameOf(amb,p.categoria)));lab.appendChild(el("b","",p.titulo||""));a.appendChild(lab);gal.appendChild(a)});
  chips=$$(".chip");items=$$(".it");chips.forEach(function(c){c.addEventListener("click",function(){applyFilter(c.dataset.f,true)})});
  var m=/[?&]cat=([a-z]+)/.exec(location.search);var f=m&&chips.some(function(c){return c.dataset.f===m[1]})?m[1]:"all";applyFilter(f,false)}
 function depo(D){var ds=$("#depoimentos");if(!ds)return;var L=((D.depoimentos&&D.depoimentos.itens)||[]).filter(function(d){return d&&d.texto});
  if(!L.length){ds.parentNode.removeChild(ds);return}var g=$("#depgrid");L.forEach(function(d){var c=el("figure","dc rvl"),q=el("blockquote","",d.texto),f=el("figcaption");f.appendChild(el("b","",d.nome||""));if(d.empresa)f.appendChild(el("span","",d.empresa));c.appendChild(q);c.appendChild(f);g.appendChild(c)});ds.hidden=false;watch(ds)}

 wa(document);watch(document);
 var need=(document.body.dataset.need||"").split(" ").filter(Boolean);
 if(need.length)loadData(["hero","projetos","ambientes","depoimentos"].filter(function(n){return need.indexOf(n)>-1}),function(D){
  ambs(D);dest(D);gallery(D);depo(D);wa(document)});
 /* visualizador */
 var set=[],idx=0,box=null,img,bgd,capb,caps,ctr,catn,ths,play=null,tX=null,tY=null;
 function build(){box=document.createElement("div");box.className="lbx";box.setAttribute("role","dialog");box.setAttribute("aria-modal","true");
  box.innerHTML='<div class="bg"></div><div class="top"><div class="ct2 mono"><b id="lbn">01</b> / <span id="lbt">00</span> &nbsp;·&nbsp; <span id="lbc"></span></div><div class="tools"><button id="lbp" aria-label="Apresentação automática" title="Apresentação (espaço)">▶</button><button id="lbf" aria-label="Tela cheia" title="Tela cheia">⛶</button><button id="lbx" aria-label="Fechar" title="Fechar (Esc)">✕</button></div></div><div class="stage"><figure><img alt=""></figure></div><button class="nv pv" aria-label="Anterior" title="Anterior (←)">←</button><button class="nv nx" aria-label="Próxima" title="Próxima (→)">→</button><div class="cap"><b></b><span></span><div class="ths"></div></div>';
  document.body.appendChild(box);img=$("img",box);bgd=$(".bg",box);
  $("#lbx",box).onclick=close;$(".pv",box).onclick=function(e){e.stopPropagation();go(-1)};$(".nx",box).onclick=function(e){e.stopPropagation();go(1)};
  $("#lbf",box).onclick=function(){var d=document;if(!d.fullscreenElement){(box.requestFullscreen||box.webkitRequestFullscreen||function(){}).call(box)}else{(d.exitFullscreen||d.webkitExitFullscreen).call(d)}};
  $("#lbp",box).onclick=togglePlay;
  $(".stage",box).addEventListener("click",function(e){if(e.target===this||e.target.tagName==="FIGURE")close()});
  box.addEventListener("touchstart",function(e){if(e.touches.length===1){tX=e.touches[0].clientX;tY=e.touches[0].clientY}},{passive:true});
  box.addEventListener("touchend",function(e){if(tX===null)return;var dx=e.changedTouches[0].clientX-tX,dy=e.changedTouches[0].clientY-tY;tX=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.3)go(dx<0?1:-1);else if(dy>90&&Math.abs(dy)>Math.abs(dx)*1.5)close()},{passive:true});
  img.addEventListener("load",function(){img.classList.remove("ld");if(img.naturalWidth)img.style.maxWidth=img.naturalWidth+"px"})}
 function togglePlay(){var b=$("#lbp",box);if(play){clearInterval(play);play=null;b.classList.remove("on");b.textContent="▶"}else{play=setInterval(function(){go(1)},3800);b.classList.add("on");b.textContent="❚❚"}}
 function buildThs(){var w=$(".ths",box);w.innerHTML="";set.forEach(function(s,i){var b=document.createElement("button");b.setAttribute("aria-label","Foto "+(i+1));var im=document.createElement("img");im.src=s.th||s.href;im.alt="";b.appendChild(im);b.onclick=function(e){e.stopPropagation();show(i)};w.appendChild(b)})}
 function show(n){idx=(n+set.length)%set.length;var a=set[idx];img.classList.add("ld");img.style.maxWidth="";img.src=a.href;img.alt=a.title||"";bgd.style.backgroundImage="url("+(a.th||a.href)+")";
  $("#lbn",box).textContent=pad(idx+1);$("#lbt",box).textContent=pad(set.length);$("#lbc",box).textContent=a.cat||"";box.querySelector(".cap b").textContent=a.title||"";box.querySelector(".cap span").textContent=a.sub||"";
  $$(".ths button",box).forEach(function(b,i){b.classList.toggle("on",i===idx);if(i===idx&&b.scrollIntoView)b.parentNode.scrollLeft=b.offsetLeft-b.parentNode.clientWidth/2});
  [1,-1].forEach(function(d){var o=set[(idx+d+set.length)%set.length];if(o){var p=new Image();p.src=o.href}})}
 function go(d){show(idx+d)}
 function openLB(list,i){if(!box)build();set=list;buildThs();box.classList.add("on");document.documentElement.style.overflow="hidden";show(i)}
 function close(){if(!box)return;if(play)togglePlay();box.classList.remove("on");document.documentElement.style.overflow="";if(document.fullscreenElement)(document.exitFullscreen||document.webkitExitFullscreen).call(document)}
 function obj(a){return{href:a.dataset.full||a.href,th:a.dataset.th,title:a.dataset.title,cat:a.dataset.catname}}
 document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("[data-lb]");if(!a)return;e.preventDefault();var g=a.dataset.lbs||"gal";var list=$$('[data-lb][data-lbs="'+g+'"]').filter(function(x){return !x.classList.contains("hide")});openLB(list.map(obj),list.indexOf(a))});
 document.addEventListener("keydown",function(e){if(!box||!box.classList.contains("on"))return;if(e.key==="Escape")close();else if(e.key==="ArrowLeft")go(-1);else if(e.key==="ArrowRight")go(1);else if(e.key===" "){e.preventDefault();togglePlay()}});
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
