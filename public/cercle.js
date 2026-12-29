// Scène 2 : au centre la vidéo du mannequin, en fondu ; autour, un cercle qui tourne avec la face, le profil, le dos...
const Cercle=(()=>{const S=document.getElementById('scene'),O=document.getElementById('orbite'),K=document.getElementById('coeur'),doux=matchMedia('(prefers-reduced-motion:reduce)').matches;
let vues=[],cur=0,ang=0,but=0,raf=0,av=0,att=0,main=false,sx=null,bouge=0;
function montrer(k,direct){cur=(k+vues.length)%vues.length;const v=vues[cur],e=v.video?document.createElement('video'):new Image();
 if(v.video){Object.assign(e,{src:v.video,poster:v.src,muted:true,loop:true,playsInline:true});if(doux)e.controls=true;else e.play().catch(()=>{})}else{e.src=v.src;e.alt=v.alt}
 const vieux=[...K.children];K.append(e);const poser=()=>{if(!v.video&&e.naturalWidth/e.naturalHeight<.45)e.classList.add('etroit');if(direct||doux)vieux.forEach(x=>x.remove());else{e.animate([{opacity:0,transform:'scale(1.05)'},{opacity:1,transform:'none'}],{duration:650,easing:'ease-out'});vieux.forEach(x=>{x.animate([{opacity:1},{opacity:0}],{duration:650,fill:'forwards'}).onfinish=()=>x.remove()})}};
 if(v.video)poser();else e.decode().then(poser,poser);
 S.style.setProperty('--scene',FONDS[v.src]||'var(--clair)');const pas=360/vues.length,cible=-cur*pas;but=cible+Math.round((but-cible)/360)*360;if(direct)ang=but;att=0;
 [...O.children].forEach((b,i)=>b.setAttribute('aria-pressed',i===cur))}
function tour(t){const dt=Math.min(.05,(t-av)/1000);av=t;ang+=(but-ang)*(doux?1:1-Math.exp(-dt*5));const W=O.clientWidth/2,H=O.clientHeight/2;
 [...O.children].forEach((b,i)=>{const a=(ang+i*360/vues.length+90)*Math.PI/180;b.style.transform=`translate(-50%,-50%) translate(${(Math.cos(a)*W).toFixed(1)}px,${(Math.sin(a)*H).toFixed(1)}px) scale(${i===cur?1.12:1})`});
 if(!pause&&!main&&!document.getElementById('guide').open){att+=dt;if(att>(vues[cur].video?4.6:2.6)){let k=cur+1;if(leger&&vues[k%vues.length].video)k++;montrer(k)}}raf=requestAnimationFrame(tour)}
S.onpointerdown=e=>{if(e.target.closest('button'))return;sx=e.clientX;bouge=0};addEventListener('pointermove',e=>{if(sx!==null)bouge=e.clientX-sx});addEventListener('pointerup',()=>{if(sx===null)return;sx=null;if(Math.abs(bouge)>36){main=true;montrer(cur+(bouge<0?1:-1))}});
document.getElementById('cprec').onclick=()=>{main=true;montrer(cur-1)};document.getElementById('csuiv').onclick=()=>{main=true;montrer(cur+1)};
return{ouvrir(l,k){vues=l;main=false;K.replaceChildren();O.replaceChildren(...l.map((v,i)=>{const b=document.createElement('button'),m=new Image(),s=document.createElement('span');b.type='button';m.src=v.src;m.alt='';s.textContent=v.nom;b.append(m,s);b.onclick=()=>{main=true;montrer(i)};return b}));montrer(k,true);cancelAnimationFrame(raf);av=performance.now();raf=requestAnimationFrame(tour)},
 choisir(k){main=true;montrer(k)},fermer(){cancelAnimationFrame(raf);K.replaceChildren()},etat:()=>({cur,nom:vues[cur]?.nom,main})}})();
