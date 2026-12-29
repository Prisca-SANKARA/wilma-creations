// Scène 1 : logo pendant le chargement, WILMA CRÉATIONS s'écrit, puis la file de mannequins avance seule.
(async()=>{
const $=i=>document.getElementById(i),NS='http://www.w3.org/2000/svg',sec=$('accueil'),svg=$('nom'),txt=$('grand-nom'),plume=$('plume'),dors=t=>new Promise(r=>setTimeout(r,t));
const L=ACCUEIL.map(a=>[a.image,PIECES.find(p=>p.id===a.tenue)?.n,a.coloris]).filter(a=>a[1]),N=L.length;
const vite=calme||!!location.hash,nets=[],E=L.map(([f,n,c],i)=>{const b=document.createElement('button'),a=new Image(),z=new Image(),o=document.createElement('i');b.type='button';b.className='fille';b.setAttribute('aria-label',`Voir ${n}${c?', '+c.toLowerCase():''}`);a.alt=z.alt='';a.draggable=z.draggable=false;a.src=`file/${f}.webp`;z.src=`file/${f}-flou.webp`;z.className='flou';b.append(o,a,z);b.style.visibility='hidden';b.onclick=()=>{if(bouge<8)ouvrirDepuis(b,n,c)};b.onpointerenter=e=>{if(e.pointerType==='mouse'){vise=i;info(i)}};b.onpointerleave=()=>{vise=-1;info(tete())};b.onfocus=()=>{if(b.matches(':focus-visible')){vise=i;info(i)}};b.onblur=()=>{vise=-1};$('filles').append(b);nets.push(a,z);return{b,a,z,o,vis:0}});
let pos=0,but=0,vise=-1,saisi=null,bouge=0,mvt=0,dep=0,attente=0,pret=false,entre=0,infoI=-1;
const mod=x=>((x%N)+N)%N,tete=()=>mod(Math.round(but));
function info(i){if(i===infoI)return;infoI=i;const p=PIECES.find(x=>x.n===L[i][1]);$('inom').textContent=p.n;$('inom').classList.toggle('long',p.n.length>9);$('ipx').textContent=[L[i][2],prixTexte(p)].filter(Boolean).join(', ');if(!calme)$('info').animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:300,easing:'ease-out'})}
$('ibtn').onclick=()=>{const i=tete();ouvrirDepuis(E[i].b,L[i][1],L[i][2])};
const aller=d=>{but=Math.round(but)+d;attente=0;info(tete())};$('suiv').onclick=()=>aller(1);$('prec').onclick=()=>aller(-1);

// ---------- chargement : le logo se remplit ----------
// la feuille des polices se charge sans bloquer la page
const police=Promise.all([...document.querySelectorAll('link[data-police]')].map(l=>l.media==='all'?0:new Promise(r=>{l.addEventListener('load',r);l.addEventListener('error',r)})));
const jauge=$('plein');let n=0;const avance=()=>{n++;jauge.style.clipPath=`inset(${100-n/(nets.length+1)*100}% 0 0 0)`};
const charge=[...nets.map(i=>i.decode().catch(()=>{}).then(avance)),police.then(()=>document.fonts.load('500 100px "Bodoni Moda"','WILMA')).catch(()=>{}).then(avance)];
await Promise.all([Promise.race([Promise.all(charge),dors(vite?900:3000)]),dors(vite?0:650)]);
const LG=$('charge'),lg=LG.querySelector('.lg');
if(!vite){jauge.style.clipPath='inset(0)';await dors(160);const a=lg.getBoundingClientRect(),h=document.querySelector('header .logo').getBoundingClientRect();lg.animate([{transform:'none'},{transform:`translate(${h.left+h.width/2-a.left-a.width/2}px,${h.top+h.height/2-a.top-a.height/2}px) scale(${h.height/a.height})`}],{duration:520,easing:'cubic-bezier(.7,0,.2,1)',fill:'forwards'});setTimeout(()=>{document.body.classList.add('pret');LG.remove()},510)}
else{document.body.classList.add('pret');LG.remove()}

if(!vite)await Fete.entree();
// ---------- WILMA CRÉATIONS s'écrit ----------
const TR={W:[[[.1,-.02],[.34,1.02]],[[.34,1.02],[.52,-.02]],[[.43,-.02],[.67,1.02]],[[.67,1.02],[.94,-.02]]],I:[[[.5,-.04],[.5,1.04]]],L:[[[.3,-.04],[.3,1.04]],[[.2,.93],[1,.93],[1,.6]]],M:[[[.14,1.04],[.14,-.04]],[[.14,-.04],[.5,1.02]],[[.5,1.02],[.84,-.04]],[[.84,-.04],[.84,1.04]]],A:[[[.5,-.04],[.08,1.04]],[[.5,-.04],[.9,1.04]],[[.2,.66],[.78,.66]]]};
const caler=()=>{const b=txt.getBBox();svg.setAttribute('viewBox',`${b.x-10} 275 ${b.width+20} 985`);const c=$('petit-nom');c.setAttribute('x',b.x+70);c.setAttribute('textLength',b.width-140)};caler();document.fonts.ready.then(caler);police.then(()=>document.fonts.load('500 100px "Bodoni Moda"','WILMA')).then(caler,()=>{});
if(!vite){let t=.12;[...'WILMA'].forEach((l,i)=>{const b=txt.getExtentOfChar(i);for(const s of TR[l]){const p=document.createElementNS(NS,'polyline');p.setAttribute('points',s.map(([x,y])=>`${b.x+x*b.width},${295+y*705}`).join(' '));p.setAttribute('stroke-width',b.width*(l==='I'?1.1:l==='W'||l==='M'?.3:l==='A'?.4:.62));p.setAttribute('pathLength',1);p.style.strokeDasharray='1 1.5';p.style.strokeDashoffset=1.02;plume.append(p);p.animate([{strokeDashoffset:1.02},{strokeDashoffset:0}],{duration:160,delay:t*1000,easing:'ease-in-out',fill:'forwards'});t+=.062}});
 txt.setAttribute('mask','url(#encre)');svg.classList.add('ecrit');$('petit-nom').animate([{clipPath:'inset(-20% 100% -20% 0)'},{clipPath:'inset(-20% 0 -20% 0)'}],{duration:480,delay:t*1000-120,easing:'ease-in-out',fill:'backwards'});
 await dors(t*1000+420);txt.removeAttribute('mask')}
else svg.classList.add('ecrit');
document.body.classList.add('fille');pret=true;entre=performance.now();info(0);

// ---------- la file ----------
// place dans la file : 0 = devant, -1 = sortie, 5 = tout au fond. [x en % de largeur, échelle, opacité]
const G=[[114,1.3,0],[78,1,1],[60.5,.78,1],[48,.61,1],[38.5,.48,.85],[31.5,.385,.6],[26,.31,0]],P=[[135,1.25,0],[60,1,1],[27,.72,1],[9,.53,.9],[-4,.4,.6],[-12,.32,0],[-16,.28,0]];
const mi=(a,b,t)=>a+(b-a)*t;
sec.addEventListener('pointerdown',e=>{if(e.target.closest('.mot,.bas'))return;saisi=e.clientX;dep=but;bouge=0});
addEventListener('pointermove',e=>{if(saisi===null)return;const d=e.clientX-saisi;bouge=Math.max(bouge,Math.abs(d));if(bouge>8)but=dep+d/(innerWidth<760?170:300)});
const lache=()=>{if(saisi===null)return;saisi=null;if(bouge>8){but=Math.round(but+(but-dep)*.35);attente=-1}};addEventListener('pointerup',lache);addEventListener('pointercancel',lache);
let av=performance.now();
// la souris posée sans bouger ne bloque plus le défilé
const vit=()=>{mvt=performance.now()};sec.addEventListener('pointermove',vit);sec.addEventListener('focusin',vit);
function image(t){const dt=Math.min(.05,(t-av)/1000);av=t;
 if(scrollY<innerHeight){const W=innerWidth,H=innerHeight,T=W<760?P:G,ouvert=document.querySelector('dialog[open]');
  if(vise>=0&&t-mvt>2500){vise=-1;attente=0}
  if(!pause&&!ouvert&&saisi===null&&vise<0&&t-entre>1500){attente+=dt;if(attente>1.9)aller(1)}
  pos+=(but-pos)*(calme?1:1-Math.exp(-dt*(saisi===null?5.2:16)));if(Math.abs(but-pos)<.0005)pos=but;
  if(saisi===null&&vise<0)info(tete());
  E.forEach((e,i)=>{let s=mod(i-pos+1)-1;if(s>=5.98){e.b.style.visibility='hidden';e.b.tabIndex=-1;return}
   const k=Math.floor(s)+1,q=s-Math.floor(s),a=T[k],b=T[Math.min(6,k+1)],ec=mi(a[1],b[1],q),ar=calme?1:1-Math.pow(1-clamp((t-entre-(4-Math.max(0,s))*110)/900),4),x=mi(a[0],b[0],q)+(1-ar)*(-30);
   e.vis+=((vise<0||vise===i?1:.24)-e.vis)*(calme?1:Math.min(1,dt*9));
   e.b.style.visibility='';e.b.tabIndex=s>-.4&&s<4.5?0:-1;e.b.style.zIndex=Math.round(100-s*10);e.b.style.pointerEvents=s>-.5&&s<4.6?'':'none';
   e.b.style.opacity=(mi(a[2],b[2],q)*e.vis*ar).toFixed(3);e.b.style.transform=`translate(-50%,0) translate(${(x*W/100).toFixed(1)}px,${(-(1-ec)*H*(W<760?.2:.3)).toFixed(1)}px) scale(${ec.toFixed(4)})`;
   const fl=vise===i?0:clamp((s-1.15)/1.25)+clamp((-s-.35)/.5);e.z.style.opacity=clamp(fl);e.a.style.opacity=1-clamp((fl-.55)/.45)})}
 requestAnimationFrame(image)}
requestAnimationFrame(image);
})();

