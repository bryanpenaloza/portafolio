(async()=>{
gsap.registerPlugin(ScrollTrigger,SplitText,DrawSVGPlugin);
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,raton=matchMedia('(hover:hover) and (pointer:fine)').matches,cel=()=>innerWidth<=800,calma=innerWidth<=800&&!!document.querySelector('.camina'); /* calma: Inicio en el celular va con menos movimiento */
const R=gsap.utils.random;
document.body.classList.add('quieto');history.scrollRestoration='manual';scrollTo(0,0);
/* el logo se dibuja con estilo.css desde el primer instante; lo pesado se arma cuando termina, para que no se trabe */
await Promise.race([Promise.all([new Promise(r=>{const l=document.getElementById('letras');l.media=='all'?r():l.addEventListener('load',r)}).then(()=>Promise.all([document.fonts.load('900 40px "Londrina Solid"'),document.fonts.load('600 16px "Hanken Grotesk"')])),...document.getElementById('carga').getAnimations({subtree:true}).map(a=>a.finished)]),new Promise(r=>setTimeout(r,3000))]);

/* desplazamiento suave */
let lenis;if(!quieto){lenis=new Lenis({lerp:.11});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(500,33);lenis.stop()}
window.lenis=lenis;
const ir=d=>lenis?lenis.scrollTo(d,{duration:1.3}):$(d).scrollIntoView();

/* cinta curva infinita */
const tp=$('.cinta textPath'),tx=$('.cinta text'),paso=tx?tx.getComputedTextLength()/5:0;
if(!quieto&&tp)gsap.fromTo(tp,{attr:{startOffset:-paso}},{attr:{startOffset:0},duration:calma?24:11,ease:'none',repeat:-1});

/* chapas: globo que salta y luego sube su texto */
const chapas=(tl,els,pos)=>els.forEach((c,i)=>{tl.fromTo(c,{opacity:0,scale:.4,y:20},{opacity:1,scale:1,y:0,duration:.55,ease:'back.out(2.5)'},pos+i*.13).fromTo($('b',c),{opacity:0,y:15},{opacity:1,y:0,duration:.5,ease:'back.out(1.6)'},'<.1')});
/* líneas con máscara */
const lineas=el=>{const s=new SplitText(el,{type:'lines'});return s.lines.map(l=>{const m=document.createElement('span');m.className='enm';l.before(m);m.append(l);return l})};

const BP={$,$$,R,quieto,raton,cel,lenis,ir,lineas,chapas},PAG=window.PAG||{};PAG.montar&&PAG.montar(BP);

/* entrada */
const carga=$('#carga'),hogar=!!$('.camina'),salto=sessionStorage.getItem('salto');sessionStorage.removeItem('salto');BP.salto=salto;
const barra=tl=>tl.fromTo('.nav>*',{y:-60},{y:0,duration:.7,stagger:.07,ease:'back.out(1.5)',clearProps:'transform'},.2);
function portada(){const tl=gsap.timeline();barra(tl);if(!hogar){PAG.entrada&&PAG.entrada(tl,BP);return}
 tl.fromTo('.hero h1 .l span',{yPercent:115,opacity:0},{yPercent:0,opacity:1,duration:.85,stagger:.12,ease:'back.out(1.4)'},0)
 .fromTo('.camina',{yPercent:9,opacity:0},{yPercent:0,opacity:1,duration:.8,ease:'power3.out'},.15)
 .fromTo('.lazo path',{drawSVG:'0%'},{drawSVG:'100%',duration:1.3,ease:'power2.out'},.3)
 .fromTo('.cinta .b',{drawSVG:'0%'},{drawSVG:'100%',duration:1.3,ease:'power2.out'},.35)
 .fromTo('.cinta text',{opacity:0},{opacity:1,duration:.5},1.1);
 chapas(tl,$$('.hero .chapa'),.75)}
const listo=()=>{document.body.classList.remove('quieto');gsap.ticker.lagSmoothing(0);lenis&&lenis.start();carga.remove();document.documentElement.classList.remove('salto')};
if(quieto)listo();else{
 if(hogar)gsap.set('.hero h1 .l span,.camina,.hero .chapa,.cinta text',{opacity:0});if(hogar)gsap.set('.lazo path,.cinta .b',{drawSVG:'0%'});PAG.previo&&PAG.previo(BP);
 /* el logo ya terminó de dibujarse: se levanta cuando el navegador queda libre */
 requestAnimationFrame(()=>requestAnimationFrame(()=>gsap.timeline({delay:salto?.05:.12}).to('#carga svg',{y:-70,duration:.55,ease:'power3.in'},0).to('#carga p',{opacity:0,duration:.2},0).to(carga,{yPercent:-100,duration:.7,ease:'power3.inOut'},.08).add(portada,.38).add(listo)))}

if(!quieto){
/* sobre: las letras se encienden al bajar */
if(hogar){const st=new SplitText('.sobre p',{type:'words,chars'}),cs=st.chars,ta=gsap.timeline({scrollTrigger:{trigger:'.sobre',start:'top top',end:()=>'+='+(cel()?1000:2200),pin:true,scrub:cel()?.6:.8}});
cs.forEach((c,i)=>{ta.to(c,{color:'#5f1df6',scale:calma?1:1.13,rotation:calma?0:R(-5,5),duration:3.5,ease:'power1.out'},i).to(c,{color:'#0f0a17',scale:1,rotation:0,duration:3.5,ease:'power1.inOut'},i+3.5)});
const n=cs.length;$$('.sobre .chapa').forEach((c,i)=>ta.fromTo(c,{opacity:0,scale:.6,y:24},{opacity:1,scale:1,y:0,duration:6,ease:'back.out(2)'},n*[.42,.68,.92][i]));
$$('.yo').forEach((y,i)=>ta.fromTo(y,{opacity:0,yPercent:calma?18:60,rotation:calma?(i?5:-6):i?14:-16,scale:calma?1:.7},{opacity:1,yPercent:0,rotation:i?5:-6,scale:1,duration:22,ease:calma?'power2.out':'back.out(1.5)'},n*[.16,.5][i]));
ta.fromTo('.sobre .cta',{opacity:0,y:30,scale:.7},{opacity:1,y:0,scale:1,duration:8,ease:'back.out(2)'},n*.95);
ta.to({},{duration:14});
$$('.pta').forEach((p,i)=>gsap.fromTo(p,{yPercent:calma?8:26,rotation:calma?0:[-5,3,6][i],opacity:0},{yPercent:0,rotation:0,opacity:1,duration:.9,delay:cel()?0:i*.1,ease:calma?'power2.out':'back.out(1.4)',scrollTrigger:{trigger:p,start:'top 92%'}}))}
/* títulos */
$$('h2.sub').forEach(h=>{const l=lineas(h),tl=gsap.timeline({scrollTrigger:{trigger:h,start:'top 82%'}});tl.fromTo(l,{yPercent:115},{yPercent:0,duration:.85,stagger:.12,ease:'back.out(1.4)'},0);const t=h.closest('.tit');t&&chapas(tl,$$('.chapa',t),.6)});
/* tarjetas: se abren desde el centro */
$$('.tar').forEach((t,i)=>{const m=$('.marco',t),f=[...m.children],tr={trigger:t,start:'top 87%'},d=cel()?0:i%3*.1;if(calma){gsap.from(t,{y:34,opacity:0,duration:.7,ease:'power2.out',scrollTrigger:tr});return}
 gsap.fromTo(m,{clipPath:'inset(42% 42% 42% 42% round 14px)'},{clipPath:'inset(0% 0% 0% 0% round 14px)',duration:1.25,delay:d,ease:'power3.out',scrollTrigger:tr});
 gsap.fromTo(f,{scale:1.45,rotation:i%2?6:-6},{scale:1,rotation:0,duration:1.25,delay:d,ease:'power3.out',scrollTrigger:tr});
 gsap.from($('.pie',t).children,{y:30,opacity:0,duration:.6,stagger:.07,delay:d+.5,ease:'back.out(1.8)',scrollTrigger:tr})});
if($('.preg'))gsap.from('.preg .iz .vivo',{x:-120,rotation:-8,opacity:0,duration:1,ease:'back.out(1.5)',scrollTrigger:{trigger:'.preg .iz .vivo',start:'top 92%'}});
if($('.q1'))gsap.from('.q1',{y:50,opacity:0,duration:.6,stagger:.06,ease:'back.out(1.5)',scrollTrigger:{trigger:'.preg',start:'top 65%'}});
}

/* flechas: salen volando por la esquina y vuelven a entrar; de vez en cuando avisan que se pueden tocar */
$$('.flecha').forEach((f,k)=>{const s=$('svg',f),d=s.cloneNode(true),v=document.createElement('i'),e=document.createElement('i'),a=f.closest('a');v.className='fv';e.className='eco';v.append(s,d);f.append(e,v);gsap.set(d,{xPercent:-300,yPercent:300});if(quieto)return;
 let ve=false,tl;a.vuela=eco=>{if(tl?.isActive())return;tl=gsap.timeline().fromTo(s,{xPercent:0,yPercent:0},{xPercent:300,yPercent:-300,duration:.36,ease:'back.in(1.8)'},0).fromTo(d,{xPercent:-300,yPercent:300},{xPercent:0,yPercent:0,duration:.6,ease:'back.out(2.2)'},.26).fromTo(v,{scale:1},{scale:1.16,duration:.26,ease:'power2.out',yoyo:true,repeat:1},.2).set(s,{xPercent:0,yPercent:0}).set(d,{xPercent:-300,yPercent:300});if(eco)tl.fromTo(e,{scale:1,opacity:.8},{scale:1.75,opacity:0,duration:.95,ease:'power2.out'},.3)};
 const avisa=()=>{if(ve&&!a.matches(':hover'))a.vuela(1);gsap.delayedCall(3.6,avisa)};if(!calma)gsap.delayedCall(1.2+k%4*.55,avisa);
 new IntersectionObserver(q=>ve=q[0].isIntersecting,{threshold:1}).observe(f);if(!f.closest('.tar'))a.addEventListener('mouseenter',()=>a.vuela())});

/* trazo sobre la foto */
$$('.tar').forEach(t=>{const a=$('.ade',t),r=$('.rev',t),tv=$('.tv',t);gsap.set(r?[a,r]:a,{drawSVG:'0%'});
 /* las dos marcas: la crayola tapa la tarjeta y, al irse, deja ver su video en movimiento */
 const tl=gsap.timeline({paused:true,onReverseComplete:()=>tv?.pause()});if(tv)tl.to(a,{drawSVG:'0% 100%',duration:quieto?.01:.7,ease:'power1.inOut'},0).set(tv,{visibility:'visible'}).to(a,{drawSVG:'100% 100%',duration:quieto?.01:.75,ease:'power1.inOut'});else tl.to(a,{drawSVG:'100%',duration:quieto?.01:.95,ease:'power1.inOut'},0).to(r,{drawSVG:'100%',duration:quieto?.01:1.05,ease:'power1.inOut'},quieto?0:.24);
 const on=()=>{if(tv&&!quieto){if(!tl.progress())tv.currentTime=0;tv.play().catch(()=>{})}tl.timeScale(1).play();t.vuela?.()},off=()=>tl.timeScale(1.7).reverse();
 if(raton){t.addEventListener('mouseenter',on);t.addEventListener('mouseleave',off)}else if(!quieto&&(tv||!calma))ScrollTrigger.create({trigger:$('.marco',t),start:'center 52%',end:'bottom 12%',onEnter:on,onEnterBack:on,onLeave:off,onLeaveBack:off});
 t.addEventListener('focus',on);t.addEventListener('blur',off)});

/* carrusel con impulso */
if($('.pista')){const p=$('.pista'),base=[...p.children];for(let k=0;k<2;k++)base.forEach(b=>{const c=b.cloneNode(true);c.setAttribute('aria-hidden','true');p.append(c)});
 const it=[...p.children];let x=0,v=0,dir=1,ancho=0,medir=()=>{ancho=it[base.length].offsetLeft-it[0].offsetLeft};medir();addEventListener('resize',medir);let ve=false;new IntersectionObserver(e=>ve=e[0].isIntersecting).observe(p);
 if(!quieto){lenis.on('scroll',e=>{v+=(e.velocity||0)*.09;if(Math.abs(e.velocity)>1)dir=Math.sign(e.velocity)});
 gsap.ticker.add((t,dt)=>{v*=.92;if(!ve||!ancho)return;x-=((calma?.8:1.5)*dir+v)*dt/16.7;if(x<=-ancho)x+=ancho;if(x>0)x-=ancho;p.style.transform=`translate3d(${x}px,0,0)`;const w=it[0].offsetWidth;it.forEach(i=>{const d=Math.min(1,Math.abs(i.offsetLeft+x+w/2-innerWidth/2)/(innerWidth/2));i.style.transform=`scale(${.93+.07*d})`})})}}

/* camino de servicios */
if($('.ruta')){const RU={d:['0 0 1280 1560','M1330 0C1160 20 1040 60 960 150C880 250 850 365 930 372C1010 375 1000 240 880 228C700 205 460 290 410 400C370 520 640 460 710 555C750 610 740 640 762 655C800 765 1050 690 1100 800C1120 880 960 890 880 925C780 965 620 900 520 1000C450 1060 460 1100 486 1124C520 1235 760 1250 820 1180C870 1105 760 1060 740 1160C710 1300 520 1350 397 1404C240 1470 80 1500 -50 1500'],
 c:['0 0 390 1440','M430 14C300 0 56 8 56 110V180C56 272 118 256 195 264C272 272 334 256 334 348V408C334 500 272 484 195 492C118 500 56 484 56 576V636C56 728 118 712 195 720C272 728 334 712 334 804V864C334 956 272 940 195 948C118 956 56 940 56 1032V1092C56 1184 118 1168 195 1176C272 1184 334 1168 334 1260V1320C334 1418 250 1402 170 1408C100 1412 40 1424 -40 1420']};
 const sv=$('.ruta'),pa=$$('path',sv),sr=$$('.srv');let modo,tl;
 const poner=()=>{const m=cel()?'c':'d';if(m===modo)return;modo=m;sv.setAttribute('viewBox',RU[m][0]);pa.forEach(p=>p.setAttribute('d',RU[m][1]));
  sr.forEach(s=>{s.style.left=`var(--${m=='c'?'mx':'x'})`;s.style.top=`var(--${m=='c'?'my':'y'})`});
  if(quieto)return;if(tl){tl.scrollTrigger.kill();tl.kill();gsap.set('.srv span,.srv p,.srv .ico',{clearProps:'all'})}
  const L=pa[1].getTotalLength(),vb=RU[m][0].split(' ').map(Number);
  const fr=sr.map(s=>{const cs=getComputedStyle(s),y=parseFloat(s.style.getPropertyValue(m=='c'?'--my':'--y'))/100*vb[3],x=parseFloat(s.style.getPropertyValue(m=='c'?'--mx':'--x'))/100*vb[2];let b=0,bd=1e9;for(let i=0;i<=300;i++){const q=pa[1].getPointAtLength(L*i/300),d=(q.x-x)**2+(q.y-y)**2;if(d<bd){bd=d;b=i/300}}return b});
  tl=gsap.timeline({scrollTrigger:{trigger:'.cam',start:m=='c'?'top 82%':'top 70%',end:m=='c'?'bottom 92%':'bottom 72%',scrub:1.2}});tl.fromTo(pa[1],{drawSVG:'0%'},{drawSVG:'100%',duration:1,ease:'none'},0);
  sr.forEach((s,i)=>{const t=Math.max(0,fr[i]-.05);if(m=='c'){tl.fromTo($('.ico',s),{scale:0},{scale:1,duration:.05,ease:'back.out(2)'},t).fromTo([...$$('h3 span',s),$('p',s)],{opacity:0,y:18},{opacity:1,y:0,duration:.045,ease:'power2.out'},t+.01);return}tl.fromTo($$('h3 span',s),{opacity:0,y:40},{opacity:1,y:0,duration:.05,ease:'back.out(2)'},t).fromTo($('.ico',s),{scale:0,rotation:-60},{scale:1,rotation:0,duration:.06,ease:'back.out(3.5)'},t).fromTo($('p',s),{scale:0,opacity:0},{scale:1,opacity:1,duration:.05,ease:'back.out(3)'},t+.03)});ScrollTrigger.refresh()};
 poner();addEventListener('resize',poner)}

/* clientes: lista + baraja. Los datos están en clientes.js */
if($('.mesa2')&&window.CLIENTES){const C=CLIENTES,N=C.length,li=$('.lista'),mz=$('.mazo'),gi=[0,4,-5,3,-3.5,6,-6,4.5,-4,3,-5,4];
 const e=t=>String(t||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 li.innerHTML=C.map((c,i)=>`<button role="tab" data-i="${i}"><span>${e(c.nombre)}</span></button>`).join('')+'<p class="ymm">Y muchos más</p>';
 mz.innerHTML=C.map(c=>`<article class="carta2${c.comentario?' con':''}"><img src="img/${e(c.foto)}.webp" alt="Trabajo para ${e(c.nombre)}" loading="lazy"><div class="cu"><div class="ca"><h3>${e(c.nombre)}</h3><small>${e(c.que)}</small></div>${c.comentario?`<blockquote>«${e(c.comentario)}»<cite>${e(c.firma)}</cite></blockquote>`:`<p>${e(c.texto)}</p>`}<div class="et">${c.etiquetas.map(t=>`<i>${e(t)}</i>`).join('')}${c.enlace?`${c.enlace?`<a href="${e(c.enlace)}">Ver trabajo</a>`:''}`:''}</div></div></article>`).join('');
 const bo=$$('button',li),ca=$$('.carta2'),nu=$('.pasos2 span'),D=quieto?.01:.42;let or=C.map((_,i)=>i),oc=false,cola=null;
 const pinta=()=>{or.forEach((c,p)=>{ca[c].style.zIndex=N-p;ca[c].inert=p>0;gsap.to(ca[c],{rotation:p?gi[p]:0,scale:p>3?.92:1-p*.02,autoAlpha:p>3?0:1,duration:D,overwrite:'auto'})});bo.forEach((b,i)=>{const on=i==or[0];b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});nu.textContent=`${or[0]+1} de ${N}`};
 ca.forEach((c,i)=>gsap.set(c,{rotation:gi[i]}));pinta();
 const ve=i=>{if(i==or[0])return;if(oc){cola=i;return}oc=true;const s=or[0],m=innerWidth<=800?-70:-46;bo.forEach((b,k)=>b.classList.toggle('on',k==i));
  gsap.to(ca[s],{xPercent:-m,yPercent:-26,rotation:13,duration:D,ease:'power2.inOut',onComplete:()=>{or=[i,...or.filter(x=>x!=i&&x!=s),s];pinta();gsap.fromTo(ca[i],{yPercent:7},{yPercent:0,duration:D,ease:'back.out(2)'});gsap.to(ca[s],{xPercent:0,yPercent:0,duration:D,ease:'power2.out',onComplete:()=>{oc=false;if(cola!=null){const k=cola;cola=null;ve(k)}}})}})};
 bo.forEach((b,i)=>{b.onclick=()=>ve(i);b.onfocus=()=>ve(i);if(raton)b.addEventListener('mouseenter',()=>ve(i))});
 const [p1,p2]=$$('.pasos2 button');p1.onclick=()=>ve((or[0]+N-1)%N);p2.onclick=()=>ve((or[0]+1)%N);
 let x0=null;mz.addEventListener('touchstart',t=>x0=t.touches[0].clientX,{passive:true});mz.addEventListener('touchend',t=>{if(x0==null)return;const d=t.changedTouches[0].clientX-x0;x0=null;if(Math.abs(d)>40)ve((or[0]+(d<0?1:N-1))%N)})}

/* dibujos vivos: cargan su movimiento solo cuando se ven */
const vivo=i=>{if(quieto||i.dataset.on)return;i.dataset.on=1;const n=new Image;n.onload=()=>i.src=n.src;n.src=i.dataset.vivo};
$$('main [data-vivo]').forEach(i=>new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){vivo(i);o.disconnect()}},{rootMargin:'300px'}).observe(i));

/* preguntas */
{const q=$$('.q1'),mue=(d,ab)=>{const r=$('.res',d),u=quieto?.01:1;d.classList.toggle('on',ab);$('button',d).setAttribute('aria-expanded',ab);r.inert=!ab;
  gsap.to(r,{height:ab?'auto':0,duration:.45*u,ease:'power2.out',onComplete:()=>ScrollTrigger.refresh()});
  if(ab){gsap.fromTo($('.bur p',d),{scale:0,transformOrigin:'100% 100%'},{scale:1,duration:.5*u,ease:'back.out(1.6)'});gsap.fromTo($('.bur img',d),{scale:0},{scale:1,duration:.45*u,delay:.1*u,ease:'back.out(2)'})}};
 q.forEach(d=>{$('.res',d).inert=true;$('button',d).onclick=()=>{const ab=!d.classList.contains('on');q.forEach(o=>o!==d&&o.classList.contains('on')&&mue(o,false));mue(d,ab)}});q[0]&&mue(q[0],true)}

/* letras que saltan */
$$('.kin').forEach(a=>{const s=new SplitText(a,{type:'chars'});if(raton&&!quieto){a.addEventListener('mouseenter',()=>s.chars.forEach((c,i)=>gsap.timeline({delay:i*.018}).to(c,{scale:1.18,rotation:R(-13,13),y:-3,duration:.26,ease:'back.out(1.8)',overwrite:true}).to(c,{scale:1,rotation:0,y:0,duration:.45,ease:'power2.out'})))}});

/* nombre gigante elástico */
if(!quieto){const g=$('.nom svg');let suelto=false;gsap.set(g,{scaleY:.12});
 ScrollTrigger.create({trigger:'.fin',start:'top bottom',end:'bottom bottom',onUpdate:s=>{if(s.progress>.985){if(!suelto){suelto=true;gsap.to(g,{scaleY:1,duration:1.4,ease:'elastic.out(1.2,.35)',overwrite:true})}}else{suelto=false;gsap.to(g,{scaleY:.12+s.progress*1.02,duration:.15,overwrite:true})}}})}
{const nv=$('.nav'),fi=$('.fin'),mi=()=>{nv.classList.toggle('sobre-morado',fi.getBoundingClientRect().top<40);nv.classList.toggle('corta',scrollY>innerHeight*.45)};addEventListener('scroll',mi,{passive:true});mi()}

/* botones con imán */
if(raton&&!quieto)$$('.cta').forEach(b=>{const x=gsap.quickTo(b,'x',{duration:.4}),y=gsap.quickTo(b,'y',{duration:.4});b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();x((e.clientX-r.left-r.width/2)*.22);y((e.clientY-r.top-r.height/2)*.3)});b.addEventListener('mouseleave',()=>gsap.to(b,{x:0,y:0,duration:.9,ease:'elastic.out(1,.35)'}))});

/* menú celular */
const mn=$('.menu'),hm=$('.ham'),[h1,h2]=$$('.ham path');let ma=false;
const menu=v=>{ma=v;hm.setAttribute('aria-expanded',v);hm.setAttribute('aria-label',v?'Cerrar menú':'Abrir menú');gsap.to(h1,{attr:{d:v?'M5 5L19 19':'M3 7L21 7'},duration:.3});gsap.to(h2,{attr:{d:v?'M5 19L19 5':'M3 17L21 17'},duration:.3});
 if(v){lenis&&lenis.stop();gsap.set(mn,{visibility:'visible'});gsap.fromTo(mn,{clipPath:'circle(0% at 92% 5%)'},{clipPath:'circle(150% at 92% 5%)',duration:.7,ease:'power3.inOut'});gsap.fromTo('.menu a span',{yPercent:110},{yPercent:0,duration:.6,stagger:.06,delay:.25,ease:'back.out(1.5)'})}
 else{lenis&&lenis.start();gsap.to(mn,{clipPath:'circle(0% at 92% 5%)',duration:.5,ease:'power3.inOut',onComplete:()=>gsap.set(mn,{visibility:'hidden'})})}};
hm.onclick=()=>menu(!ma);

/* contacto: un trazo que llena la pantalla */
const co=$('.cont'),tr=$('.cont>svg path');let volver;
const tc=gsap.timeline({paused:true,onReverseComplete:()=>{gsap.set(co,{visibility:'hidden'});lenis&&lenis.start();volver&&volver.focus({preventScroll:true})}})
 .fromTo(tr,{drawSVG:'0%',strokeWidth:60},{drawSVG:'100%',duration:.75,ease:'power2.inOut'},0).to(tr,{strokeWidth:1700,duration:.8,ease:'power2.in'},.25)
 .fromTo('.cont h2 .l span',{yPercent:120,rotation:6},{yPercent:0,rotation:0,duration:.7,stagger:.09,ease:'back.out(1.6)'},.95)
 .fromTo('.cont .o,.cont .ls>div,.cont .red a,.cont .cie',{opacity:0,y:26},{opacity:1,y:0,duration:.5,stagger:.06,ease:'back.out(1.8)'},1.25)
 .fromTo('.cont .mano',{yPercent:105,rotation:14},{yPercent:0,rotation:0,duration:.9,ease:'back.out(1.5)'},1.25);

const abrir=e=>{e.preventDefault();volver=e.currentTarget;vivo($('.mano'));if(ma)menu(false);lenis&&lenis.stop();gsap.set(co,{visibility:'visible'});quieto?tc.progress(1):tc.timeScale(1).play(0);$('.cie').focus({preventScroll:true})},cerrar=()=>quieto?(tc.progress(0),gsap.set(co,{visibility:'hidden'})):tc.timeScale(1.9).reverse();
$$('[data-contacto]').forEach(b=>b.addEventListener('click',abrir));$('.cie').onclick=cerrar;
addEventListener('keydown',e=>{if(e.key=='Escape'){if(co.style.visibility=='visible')cerrar();else if(ma)menu(false)}if(e.key=='Tab'&&co.style.visibility=='visible'){const f=$$('a,button',co),i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&i==f.length-1){e.preventDefault();f[0].focus()}}});
$$('a[href^="#"]:not([data-contacto])').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();if(ma)menu(false);ir(a.getAttribute('href'))}));
/* cambio de página: sube un telón morado con el logo */
if(!quieto){const te=document.createElement('div');te.className='telon';te.innerHTML=$('.marca svg').outerHTML;document.body.append(te);let va=false;
 document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a||a.target||e.metaKey||e.ctrlKey||e.shiftKey||e.defaultPrevented)return;const u=new URL(a.href,location.href);if(u.origin!=location.origin||!/\.html$/.test(u.pathname))return;
  if(u.pathname==location.pathname){if(u.hash&&$(u.hash)){e.preventDefault();ma&&menu(false);ir(u.hash)}return}
  e.preventDefault();if(va)return;va=true;gsap.timeline({onComplete:()=>{sessionStorage.setItem('salto',1);location.href=u.href}}).set(te,{visibility:'visible'}).fromTo(te,{yPercent:100},{yPercent:0,duration:.55,ease:'power3.inOut'}).fromTo('.telon svg',{scale:.3,opacity:0,y:60},{scale:1,opacity:1,y:0,duration:.38,ease:'back.out(1.7)'},.25)});
 addEventListener('pageshow',e=>{if(e.persisted){va=false;gsap.set(te,{visibility:'hidden',yPercent:100})}})}
if(location.hash&&!PAG.hash?.(BP)){const d=$(location.hash);d&&setTimeout(()=>{ScrollTrigger.refresh();lenis?lenis.scrollTo(d,{immediate:true,force:true}):d.scrollIntoView()},quieto?50:salto?300:900)}
addEventListener('load',()=>ScrollTrigger.refresh());ScrollTrigger.refresh();
})();
