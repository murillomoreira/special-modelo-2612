/* Special Office v4 · scripts compartilhados */
(function(){
 var $=function(s,c){return(c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
 var CFG=window.SITE||{},WA=CFG.wa||"",MSG=CFG.msg||"Olá! Vim pelo site da Special Office e gostaria de um orçamento.";
 var reduce=window.matchMedia("(prefers-reduced-motion:reduce)").matches,fine=window.matchMedia("(pointer:fine)").matches;
 var pad=function(n,l){n=String(Math.floor(n));while(n.length<(l||2))n="0"+n;return n};var cl=function(x){return Math.max(0,Math.min(1,x))};
 var mob=function(){return window.innerWidth<=820};
 /* whatsapp */
 $$("[data-wa]").forEach(function(a){if(WA){a.href="https://wa.me/"+WA+"?text="+encodeURIComponent(a.dataset.msg||MSG);a.target="_blank";a.rel="noopener"}});
 var wn=$("#wn");if(wn&&WA)wn.textContent="+"+WA;
 /* abertura com cortinas */
 var pre=$("#pre");
 function ready(){document.body.classList.remove("pre");document.body.classList.add("ready")}
 if(pre){var skip=reduce||/nopre/.test(location.search);try{skip=skip||sessionStorage.getItem("spf")}catch(e){}
  if(skip){pre.style.display="none";ready()}else{var t0=performance.now(),dur=1700,c=$("#pcn"),b=$("#pbar");(function f(now){var v=cl((now-t0)/dur);c.textContent=pad(v*100,3);b.style.transform="scaleX("+v+")";if(v<1)requestAnimationFrame(f);else setTimeout(function(){pre.classList.add("go");ready();try{sessionStorage.setItem("spf","1")}catch(e){}setTimeout(function(){pre.style.display="none"},1100)},250)})(t0)}}
 else ready();
 /* menu */
 var nav=$("#nav"),bg=$("#bg");if(bg)bg.addEventListener("click",function(){nav.classList.toggle("open")});$$("#nav a").forEach(function(a){a.addEventListener("click",function(){nav.classList.remove("open")})});
 /* cursor com sentido */
 if(fine&&!reduce){var cur=document.createElement("div");cur.className="cur";cur.innerHTML="<span></span>";document.body.appendChild(cur);document.body.classList.add("hascur");var cx=0,cy=0,tx=0,ty=0,lab=$("span",cur);
  window.addEventListener("mousemove",function(e){tx=e.clientX;ty=e.clientY;cur.classList.add("on")});
  (function loop(){cx+=(tx-cx)*.2;cy+=(ty-cy)*.2;cur.style.transform="translate3d("+cx+"px,"+cy+"px,0)";requestAnimationFrame(loop)})();
  document.addEventListener("mouseover",function(e){var t=e.target.closest&&e.target.closest("[data-cur],a,button,input,select");cur.classList.remove("big","sm");if(!t)return;var l=t.getAttribute&&t.getAttribute("data-cur");if(l){lab.textContent=l;cur.classList.add("big")}else cur.classList.add("sm")});
  document.addEventListener("mouseleave",function(){cur.classList.remove("on")})}
 /* botoes magneticos */
 if(fine&&!reduce)$$(".btn").forEach(function(b){b.addEventListener("mousemove",function(e){var r=b.getBoundingClientRect();b.style.transform="translate("+((e.clientX-r.left-r.width/2)*.18)+"px,"+((e.clientY-r.top-r.height/2)*.28)+"px)"});b.addEventListener("mouseleave",function(){b.style.transform=""})});
 /* hero: video, timecode e legenda sincronizados */
 var hv=$("#hv"),tcEl=$("#tcode"),capEl=$("#hcap"),scEl=$("#hsc");
 var CAPS=[["Recepção","Clínica"],["Sala de reunião","Corporativo"],["Sala de reunião","Corporativo"],["Consultório","Clínica"],["Auditório","Treinamento"],["Lounge","Corporativo"],["Consultório","Clínica"],["Sala de reunião","Corporativo"],["Escritório","Corporativo"]];
 if(hv){hv.play&&hv.play().catch(function(){});hv.addEventListener("timeupdate",function(){var t=hv.currentTime,k=Math.min(CAPS.length-1,Math.floor((t+.2)/4));var tot=hv.duration||37;if(tcEl)tcEl.textContent="00:"+pad(t)+" / 00:"+pad(tot);if(capEl&&capEl.dataset.k!==String(k)){capEl.dataset.k=k;capEl.textContent=CAPS[k][0]+" · "+CAPS[k][1]}if(scEl)scEl.textContent="Plano "+pad(k+1)+" / "+pad(CAPS.length)})}
 /* header, slate, whatsapp, parallax */
 var hd=$("#hd"),wa=$(".wa"),slate=$("#slate"),secs=$$("[data-sc]"),par=$$("[data-par]"),tick=false;
 var words=$$(".mf span");
 (function splitMf(){var m=$(".mf");if(!m)return;(function split(n){Array.prototype.slice.call(n.childNodes).forEach(function(c){if(c.nodeType===3){var f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(function(t){if(!t||/^\s+$/.test(t))f.appendChild(document.createTextNode(t));else{var s=document.createElement("span");s.textContent=t;f.appendChild(s)}});n.replaceChild(f,c)}else if(c.nodeType===1)split(c)})})(m);words=$$(".mf span")})();
 var amb=$("#amb"),trk=$("#trk"),prog=$("#prog"),sns=$$(".sn"),ambI=$$(".sn .ph img");
 function setAmb(){if(!amb)return;if(mob()){amb.style.height="auto";trk.style.transform="";return}amb.style.height=(trk.scrollWidth-window.innerWidth+window.innerHeight*1.15)+"px"}
 var hn=$("#hnum"),hnm=$("#hnm");
 function upd(){tick=false;var sy=window.scrollY,vh=window.innerHeight;if(hd&&!hd.classList.contains("solid"))hd.classList.toggle("sc",sy>vh*.5);if(wa)wa.classList.toggle("on",sy>vh*.8);
  if(slate&&secs.length){var cur=secs[0];secs.forEach(function(s){if(s.getBoundingClientRect().top<vh*.5)cur=s});var p=cur.dataset.sc.split("|");$("#sn1").textContent=p[0];$("#sn2").textContent=p[1];slate.style.opacity=(p[0]==="04"&&!mob())?1:0}
  if(par.length&&!reduce)par.forEach(function(el){var r=el.parentNode.getBoundingClientRect();if(r.bottom<-200||r.top>vh+200)return;var p=(r.top+r.height/2-vh/2)/vh;el.style.transform="translate3d(0,"+(p*-parseFloat(el.dataset.par)*100).toFixed(1)+"px,0)"});
  if(hv){var hh=$(".hero");if(sy<hh.offsetHeight){hv.style.transform="translate3d(0,"+(sy*.25)+"px,0) scale("+(1+sy*.00018)+")";var ti=$(".hero .in");if(ti)ti.style.transform="translate3d(0,"+(-sy*.12)+"px,0)"}}
  words.forEach(function(w){w.classList.toggle("l",w.getBoundingClientRect().top<vh*.76)});
  if(amb&&!mob()){var c=amb.getBoundingClientRect(),tot=amb.offsetHeight-vh,pr=cl(-c.top/tot),dist=trk.scrollWidth-window.innerWidth;trk.style.transform="translate3d("+(-pr*dist)+"px,0,0)";prog.style.setProperty("--p",pr);
   var mid=window.innerWidth*.5,best=0,bd=1e9;sns.forEach(function(s,i){var r=s.getBoundingClientRect(),d=Math.abs(r.left+r.width*.35-mid);if(d<bd){bd=d;best=i}});if(hn&&sns[best]){hn.textContent=pad(best+1);hnm.textContent=sns[best].dataset.nm}
   ambI.forEach(function(im){var r=im.parentNode.getBoundingClientRect();im.style.transform="translate3d("+((r.left+r.width/2-mid)*-.05)+"px,0,0)"})}}
 function onS(){if(!tick){tick=true;requestAnimationFrame(upd)}}
 window.addEventListener("scroll",onS,{passive:true});window.addEventListener("resize",function(){setAmb();onS()});window.addEventListener("load",function(){setAmb();onS()});setAmb();onS();
 /* reveal de titulos e itens */
 var io=("IntersectionObserver" in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.15}):null;
 $$("h2,.rvl").forEach(function(el){io?io.observe(el):el.classList.add("in")});
 /* videos: so tocam na tela */
 var vio=io?new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(e.isIntersecting){if(!v.src)v.src=v.dataset.src;v.play().catch(function(){})}else v.pause()})},{threshold:.4}):null;
 $$(".v video").forEach(function(v){if(vio)vio.observe(v);else v.src=v.dataset.src;var tc=v.parentNode.querySelector(".tc");v.addEventListener("timeupdate",function(){var s=Math.floor(v.currentTime);tc.textContent=pad(s/60)+":"+pad(s%60)})});
 $$("video[data-loop]").forEach(function(v){v.play().catch(function(){})});
 /* faixa de destaques */
 var st=$(".strip");if(st){var a=$("[data-sp]"),b=$("[data-sn]");if(a)a.onclick=function(){st.scrollBy({left:-st.clientWidth*.7,behavior:"smooth"})};if(b)b.onclick=function(){st.scrollBy({left:st.clientWidth*.7,behavior:"smooth"})}}
 /* filtro de projetos */
 var chips=$$(".chip"),items=$$(".it");
 function reveal(){var vis=items.filter(function(i){return !i.classList.contains("hide")});vis.forEach(function(i,k){i.classList.remove("in");setTimeout(function(){i.classList.add("in")},Math.min(k,14)*45)})}
 function applyFilter(f,push){chips.forEach(function(c){c.classList.toggle("on",c.dataset.f===f)});items.forEach(function(i){i.classList.toggle("hide",f!=="all"&&i.dataset.c!==f)});var n=items.filter(function(i){return !i.classList.contains("hide")}).length,cn=$("#cnt");if(cn)cn.textContent=n;if(push&&history.replaceState)history.replaceState(null,"",f==="all"?location.pathname:"?cat="+f);reveal()}
 if(chips.length){chips.forEach(function(c){c.addEventListener("click",function(){applyFilter(c.dataset.f,true)})});var m=/[?&]cat=([a-z]+)/.exec(location.search);applyFilter(m?m[1]:"all",false)}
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
  img.addEventListener("load",function(){img.classList.remove("ld");if(img.naturalWidth)img.style.maxWidth=Math.round(img.naturalWidth*1.35)+"px"})}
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
 /* formulario */
 var fm=$("#fm");if(fm)fm.addEventListener("submit",function(e){e.preventDefault();var g=function(i){return $(i).value};var m="Olá! Vi o site da Special Office e gostaria de um orçamento.\nEspaço: "+g("#f1")+"\nLocal: "+g("#f2")+"\nNome: "+g("#f3")+"\nContato: "+g("#f5")+"\nPreciso de: "+g("#f4");
  window.open("https://wa.me/"+WA+"?text="+encodeURIComponent(m),"_blank")});
})();
