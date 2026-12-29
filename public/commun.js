// Partagé par toutes les pages : pause, vidéos jouées seulement à l'écran, apparitions, couleur du menu, pied de page.
// connexion lente ou économie de données : on montre les images, les vidéos attendent un appui
const leger=!!navigator.connection&&(navigator.connection.saveData||/2g|3g/.test(navigator.connection.effectiveType));
const calme=matchMedia('(prefers-reduced-motion:reduce)').matches,clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
let pause=calme;
document.querySelectorAll('[data-pause]').forEach(b=>{const m=()=>{document.querySelectorAll('[data-pause]').forEach(x=>{const n=pause?'Lecture':'Pause';x.title=n;x.setAttribute('aria-label',n);x.firstElementChild.className='ic i-'+(pause?'lecture':'pause')});document.documentElement.classList.toggle('arret',pause)};m();b.onclick=()=>{pause=!pause;m();document.querySelectorAll('video[data-auto]').forEach(v=>pause?v.pause():v.dataset.vu&&(!leger||v.dataset.ok)&&v.play().catch(()=>{}))}});
const oeil=new IntersectionObserver(l=>l.forEach(({target:v,isIntersecting:i})=>{if(i){v.dataset.vu=1;if(!pause&&(!leger||v.dataset.ok))v.play().catch(()=>{})}else{delete v.dataset.vu;v.pause()}}),{rootMargin:'0px 80px'});
document.querySelectorAll('video[data-auto]').forEach(v=>{oeil.observe(v);if(leger)v.onclick=()=>{v.dataset.ok=1;v.play().catch(()=>{})}});
document.querySelectorAll('[data-pelli]').forEach(b=>b.onclick=()=>document.querySelector('.pelli').scrollBy({left:b.dataset.pelli*330,behavior:calme?'auto':'smooth'}));
if(!calme){const v=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('la');v.unobserve(e.target)}}),{threshold:.12});window.reveler=e=>v.observe(e);document.querySelectorAll('.ap,.carte').forEach(reveler);document.documentElement.classList.add('anim')}
{const H=document.querySelector('header'),S=[...document.querySelectorAll('main>section,footer')];let ici;const f=()=>{const s=S.find(s=>{const r=s.getBoundingClientRect();return r.top<=34&&r.bottom>34});if(!s||s===ici)return;ici=s;const c=getComputedStyle(s);H.style.color=c.color;H.style.setProperty('--hf',s.id==='accueil'?'transparent':s.dataset.fond||c.backgroundColor)};addEventListener('scroll',f,{passive:true});addEventListener('resize',f);f()}
// les petites scènes de « Commander » ne tournent que lorsqu'on les voit
{const o=new IntersectionObserver(l=>l.forEach(e=>e.target.classList.toggle('vue',e.isIntersecting)),{threshold:.35});document.querySelectorAll('.mini').forEach(m=>o.observe(m))}
