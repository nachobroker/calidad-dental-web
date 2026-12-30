/* Lo que se mueve en la web: horario, menú, formulario, espejo de la portada, visor de fichas y buscador del blog */
(()=>{const $=i=>document.getElementById(i),raiz=document.body.dataset.raiz||'';
function abierto(d=new Date()){
 const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Madrid',weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(d).map(x=>[x.type,x.value]));
 const h=+p.hour%24+ +p.minute/60,w=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].indexOf(p.weekday);
 const fin=w<4?20:w===4?17:0,si=h>=9&&h<fin;
 const nom=['lunes','martes','miércoles','jueves','viernes','sábado','domingo'];
 let t;if(si)t='Abierto hasta las '+fin+':00';else if(w<5&&h<9)t='Cerrado. Abre hoy a las 9:00';else{const n=w<4?w+1:0;t='Cerrado. Abre el '+nom[n]+' a las 9:00'}
 return{si,t,h,w,hm:p.hour+':'+p.minute};
}
const est=()=>{const t=abierto().t;document.querySelectorAll('[data-abierto]').forEach(e=>e.textContent=t)};est();setInterval(est,30000);
$('bm').onclick=()=>$('bm').setAttribute('aria-expanded',$('nav').classList.toggle('ab'));
const r=document.querySelector('.rxv input');if(r){r.value=50;r.oninput=()=>r.parentElement.style.setProperty('--c',r.value+'%')}
document.addEventListener('submit',e=>{const f=e.target;if(!f.classList.contains('cita'))return;e.preventDefault();const p=f.querySelector('.aviso'),g=f.elements;
 const mal=!g.nombre.value.trim()?[g.nombre,'Falta tu nombre.']:g.tel.value.replace(/\D/g,'').length<9?[g.tel,'El teléfono necesita al menos 9 cifras.']:!g.ok.checked?[g.ok,'Marca la casilla de la política de privacidad para seguir.']:null;
 f.querySelectorAll('[aria-invalid]').forEach(x=>x.removeAttribute('aria-invalid'));
 if(mal){mal[0].setAttribute('aria-invalid','true');mal[0].focus();p.textContent=mal[1];return}
 p.textContent='Esta web está en pruebas y no envía datos. Para pedir cita, llama al 914 73 44 90.'});
/* buscador del blog */
const s=$('busca');if(s&&window.INDICE){const li=$('lista'),todo=li.innerHTML,nor=x=>x.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();let cat='';
 const ver=()=>{const q=nor(s.value.trim());if(!q&&!cat){li.innerHTML=todo;$('cuenta').textContent='';return}const l=INDICE.filter(b=>(!cat||b.c===cat)&&(!q||b.x.includes(q)));li.textContent='';const p=document.createElement('p');p.style.marginBottom='12px';p.textContent=l.length?l.length+(l.length===1?' artículo':' artículos'):'No hay artículos con «'+s.value.trim()+'». Prueba con otra palabra o pregúntanos por teléfono.';li.append(p);$('cuenta').textContent=p.textContent;
  if(l.length)li.insertAdjacentHTML('beforeend','<ul class="arc">'+l.map(b=>`<li><a href="${raiz}${b.u}"><time datetime="${b.d}">${b.f}</time><b>${b.t}</b><span>${b.c}</span></a></li>`).join('')+'</ul>')};
 s.value='';s.oninput=ver;document.querySelector('.fil').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;cat=b.dataset.c;document.querySelectorAll('.fil [data-c]').forEach(x=>x.setAttribute('aria-pressed',x===b));ver()}}
/* cookies y vídeos. Nada se carga ni se guarda sin permiso.
   ANALITICA vacía: no hay analítica ni ventana al entrar. Con un identificador de Google Analytics (G-...), la ventana aparece sola
   y no se carga nada hasta aceptar. Antes de rellenarla hay que actualizar politica-de-cookies.txt y politica-de-privacidad.txt. */
const ANALITICA='';
{const K='cd-cookies',MESES=6,cad=f=>{const d=new Date(f);d.setMonth(d.getMonth()+MESES);return d};let P={};
 /* P: v (vídeos) y a (analítica), cada uno {s: sí o no, f: fecha} */
 const guarda=()=>{try{Object.keys(P).length?localStorage.setItem(K,JSON.stringify(P)):localStorage.removeItem(K)}catch(e){}};
 try{const t=localStorage.getItem(K);if(t){let o={};try{o=JSON.parse(t)||{}}catch(e){}
  for(const k of ANALITICA?['v','a']:['v']){const x=o[k];if(x&&typeof x.f==='number'&&x.f<=Date.now()&&cad(x.f)>Date.now()&&(x.s===1||k==='a'&&x.s===0))P[k]={s:x.s,f:x.f}}
  if(JSON.stringify(P)!==t)guarda()}}catch(e){}
 const si=k=>P[k]?.s===1,pon=(k,s)=>{if(s===si(k)&&P[k])return;if(!s&&k==='v')delete P.v;else P[k]={s:+s,f:Date.now()};guarda()};
 /* vídeos */
 const V=[...document.querySelectorAll('.vid')].map(e=>({e,c:e.querySelector('.vi'),h:[...e.querySelector('.vi').children]}));
 const abre=(x,ya)=>{if(x.e.classList.contains('on'))return;const f=document.createElement('iframe');f.title='Vídeo de YouTube: '+x.e.dataset.t;f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';if(!ya)f.loading='lazy';
  f.src='https://www.youtube-nocookie.com/embed/'+x.e.dataset.vid+'?rel=0'+(ya?'&autoplay=1':'');x.c.replaceChildren(f);x.e.classList.add('on');if(ya){f.tabIndex=0;f.focus()}};
 const cierra=x=>{if(!x.e.classList.contains('on'))return;x.c.replaceChildren(...x.h);x.e.classList.remove('on');x.e.querySelector('input').checked=false};
 V.forEach(x=>x.e.querySelector('button').onclick=()=>{const r=x.e.querySelector('input').checked;abre(x,1);if(r){pon('v',true);V.forEach(y=>abre(y))}});
 if(si('v'))V.forEach(x=>abre(x));
 /* analítica */
 const mide=()=>{if(!ANALITICA)return;window['ga-disable-'+ANALITICA]=!si('a');
  if(si('a')){if(window.gtag)return;window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',ANALITICA);const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(ANALITICA);document.head.append(s)}
  else document.cookie.split(';').forEach(c=>{const n=c.split('=')[0].trim();if(!/^_ga/.test(n))return;const h=location.hostname.split('.');for(let i=0;i<h.length;i++)document.cookie=n+'=;path=/;max-age=0;domain='+h.slice(i).join('.');document.cookie=n+'=;path=/;max-age=0'})};
 /* panel */
 const pol=document.querySelector('.pie .lg a[href*="politica-de-cookies"]').getAttribute('href');let av,d;
 const quita=()=>{if(av){av.remove();av=null;document.body.style.paddingBottom=''}};
 const aplica=(v,a)=>{pon('v',v);if(ANALITICA){pon('a',a);quita()}mide();V.forEach(x=>v?abre(x):cierra(x))};
 const panel=()=>{if(!d){d=document.createElement('dialog');d.className='ck';d.setAttribute('aria-labelledby','ckt');document.body.append(d);d.onclick=e=>{const b=e.target.closest('button');if(!b)return;const q=n=>d.querySelector(`[name=${n}]`)?.checked||false;if(b.value==='si')aplica(q('v'),q('a'));if(b.value==='no')aplica(false,false);d.close()}}
  const fe=k=>new Intl.DateTimeFormat('es-ES',{day:'numeric',month:'long',year:'numeric'}).format(cad(P[k].f)),algo=si('v')||si('a')||V.some(x=>x.e.classList.contains('on'));
  d.innerHTML=`<h2 id="ckt" tabindex="-1" autofocus>Configurar cookies</h2><p>Elige qué permites. Puedes cambiarlo cuando quieras. <a href="${pol}">Política de cookies</a>.</p><label><input type="checkbox" name="v"${si('v')?' checked':''}> Vídeos de YouTube</label><p>${si('v')?`Permitidos hasta el ${fe('v')}.`:'Sin permiso guardado. Cada vídeo te pregunta antes de cargarse.'}</p>${ANALITICA?`<label><input type="checkbox" name="a"${si('a')?' checked':''}> Analítica de Google</label><p>${si('a')?`Permitida hasta el ${fe('a')}.`:'Sin permiso. No se carga.'}</p>`:''}<div class="ac"><button type="button" class="btn" value="si">Guardar</button>${algo||ANALITICA?`<button type="button" class="btn" value="no">${algo?'Retirar permiso':'Rechazar'}</button>`:''}<button type="button" class="btn v" value="x">Cerrar</button></div>`;d.showModal()};
 document.querySelector('.pie .cfg').onclick=panel;
 /* ventana al entrar: solo con analítica y sin elección guardada */
 if(ANALITICA){mide();if(!P.a){av=document.createElement('section');av.className='avc';av.setAttribute('aria-label','Aviso de cookies');av.innerHTML=`<div class="g"><p>¿Nos dejas contar las visitas? Usaríamos cookies de Google Analytics para saber qué páginas se leen. Si no quieres, la web funciona igual. <a href="${pol}">Política de cookies</a>.</p><div class="ac"><button type="button" class="btn" value="si">Aceptar</button><button type="button" class="btn" value="no">Rechazar</button><button type="button" class="btn v" value="c">Configurar</button></div></div>`;
  document.body.prepend(av);document.body.style.paddingBottom=av.offsetHeight+'px';av.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.value==='c')return panel();pon('a',b.value==='si');quita();mide()}}}}
/* espejo de la portada */
if($('visor')){const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,D=[...document.querySelectorAll('#boca a.d')].map(a=>{const[n,...t]=a.getAttribute('aria-label').split(': ');return{x:+a.dataset.x,n,t:t.join(': '),q:a.dataset.q,h:a.getAttribute('href')}});
function lupa(){const vz=$('visor'),b=$('boca'),l=$('lup'),d=$('den'),a=$('aro'),m=$('aum');let W,H,ix,iy,x,y,vx=0,vy=0,tx,ty,R,z=1.02,zt=1.02,sel=2,vivo=1,uso=0,pan=0,ult=-1,ant=0,pri=1;
 const med=()=>{W=b.offsetWidth;H=b.offsetHeight;ix=(l.offsetWidth-W)/2;iy=(l.offsetHeight-H)/2;R=Math.max(92,Math.min(W*.093,185))};med();const ir=i=>{sel=i;tx=D[i].x*W;ty=H*.43};ir(2);x=tx;y=ty;const ro=new ResizeObserver(()=>{med();ir(sel)});ro.observe(vz);
 const pt=e=>{const r=b.getBoundingClientRect(),X=e.clientX-r.left,Y=e.clientY-r.top,i=D.reduce((p,c,j)=>Math.abs(c.x*W-X)<Math.abs(D[p].x*W-X)?j:p,0),g=Math.max(0,1-Math.abs(D[i].x*W-X)/(W*.05))*.4;uso=1;sel=i;tx=X+(D[i].x*W-X)*g;ty=Math.max(H*.04,Math.min(H*.95,Y))};
 vz.addEventListener('pointermove',pt);vz.addEventListener('pointerdown',pt);b.addEventListener('focusin',e=>{const i=e.target.dataset.i;if(i&&e.target.matches(':focus-visible')){uso=1;ir(+i)}});
 b.addEventListener('click',e=>{const q=e.target.closest('a.d');if(q&&e.pointerType==='touch'){e.preventDefault();ir(+q.dataset.i)}});m.oninput=()=>zt=+m.value;
 function f(n){if(!vivo)return;const dt=Math.min(.033,(n-ant)/1000||.016);ant=n;if(quieto){x=tx;y=ty;z=zt}else{vx+=((tx-x)*170-vx*20)*dt;vy+=((ty-y)*170-vy*20)*dt;x+=vx*dt;y+=vy*dt;z+=(zt-z)*Math.min(1,dt*9)}
  const w=vz.offsetWidth,o=W>w?Math.max(w-W,Math.min(0,w/2-x)):0;pan=pri||quieto?o:pan+(o-pan)*Math.min(1,dt*6);pri=0;b.style.transform=`translateX(${pan}px)`;l.style.clipPath=`circle(${R}px at ${x+ix}px ${y+iy}px)`;d.style.transformOrigin=`${x}px ${y}px`;d.style.transform=`scale(${z})`;a.style.width=a.style.height=2*R+'px';a.style.setProperty('--r',R);a.style.transform=`translate(${x}px,${y}px)`;
  if(sel!==ult){ult=sel;const t=D[sel];$('fic').innerHTML=`<b>${t.n}.</b> ${t.t}`;const k=$('fil');k.href=t.h;k.textContent=t.q}requestAnimationFrame(f)}
 requestAnimationFrame(f);return()=>{vivo=0;ro.disconnect()}}
lupa()}
})();
