// Ambiance de fête : le symbole qui se dessine à l'entrée, le décor de l'accueil, les mots doux partout, et un petit air de cordes pincées.
const Fete=(()=>{const NS='http://www.w3.org/2000/svg',mk=(t,c,...k)=>{const e=document.createElement(t);e.className=c;e.append(...k);return e};
// dessins au trait, dans un carré de 200. [tracé, épaisseur]
const D={
 ruban:[['M62 188C84 146 131 100 131 58 131 21 69 21 69 58 69 100 116 146 138 188',19]],
 coeur:[['M100 172C38 126 22 92 24 66 28 26 82 18 100 60 118 18 172 26 176 66 178 92 162 126 100 172',7]],
 petale:[['M100 104C70 90 72 48 100 38 128 48 130 90 100 104',5],['M100 104C104 71 145 62 162 86 160 116 122 130 100 104',5],['M100 104C132 112 133 154 106 168 78 160 74 122 100 104',5],['M100 104C78 128 40 116 38 86 55 62 96 71 100 104',5],['M100 104m-7 0a7 7 0 1 0 14 0a7 7 0 1 0-14 0',6]],
 fleur:[['M100 188C98 156 100 132 100 104',5],['M100 78C82 74 80 46 100 38 120 46 118 74 100 78',5],['M100 78C104 58 130 52 140 68 138 90 116 96 100 78',5],['M100 78C112 90 108 114 94 116 82 108 86 88 100 78',5],['M100 78C86 94 62 90 60 68 70 52 96 58 100 78',5],['M100 160C80 158 62 146 56 126 80 126 96 140 100 160',5],['M100 172C118 168 136 154 142 136 120 136 104 150 100 172',5]],
 lune:[['M128 30C74 22 32 62 36 110 40 158 96 188 146 158 98 156 76 122 84 86 90 56 108 38 128 30',6],['M146 66L152 84 171 84 156 95 162 113 146 102 130 113 136 95 121 84 140 84Z',5]],
 lanterne:[['M100 10L100 34',4],['M100 34m-7 7a7 7 0 1 0 14 0a7 7 0 1 0-14 0',4],['M70 76C74 56 92 54 100 48 108 54 126 56 130 76Z',5],['M66 76L134 76 146 104 128 156 72 156 54 104Z',5],['M100 76C82 104 82 128 100 156 118 128 118 104 100 76',4],['M78 156L74 174 126 174 122 156',5]],
 etoile:[['M100 22L119 78 178 78 130 113 148 170 100 135 52 170 70 113 22 78 81 78Z',7]],
 sapin:[['M100 34C92 58 78 70 64 80 74 82 80 82 86 80 76 100 60 114 44 124 58 128 68 126 78 122 66 142 48 156 30 164 70 174 130 174 170 164 152 156 134 142 122 122 132 126 142 128 156 124 140 114 124 100 114 80 120 82 126 82 136 80 122 70 108 58 100 34',5],['M100 171L100 190',7],['M100 10L103.500 20 114 20 105.500 26.500 109 37 100 30.500 91 37 94.500 26.500 86 20 96.500 20Z',4]]};
function dessin(nom,anime){const s=document.createElementNS(NS,'svg');s.setAttribute('viewBox','0 0 200 200');s.setAttribute('class','symbole'+(anime?' trace':''));s.setAttribute('aria-hidden','true');const l=D[nom],pas=1900/l.length;l.forEach(([d,w],i)=>{const p=document.createElementNS(NS,'path');p.setAttribute('d',d);p.setAttribute('stroke-width',w);p.setAttribute('pathLength',1);p.style.setProperty('--de',Math.round(i*pas*.85)+250+'ms');p.style.setProperty('--du',Math.round(pas*1.15)+'ms');s.append(p)});return s}

// ---------- un air de cordes pincées, joué par le navigateur : aucun fichier à charger ----------
const N=(s)=>s.split(' ').map(x=>{const m=/^([A-G]#?)(\d)(?::([\d.]+))?$/.exec(x);return m?[440*2**(({C:-9,'C#':-8,D:-7,'D#':-6,E:-5,F:-4,'F#':-3,G:-2,'G#':-1,A:0,'A#':1,B:2}[m[1]])/12+(+m[2]-4)),+(m[3]||1)]:[0,+x.slice(1)||1]});
const AIRS={noel:[.42,N('G4:1.5 A4:.5 G4 E4:3 G4:1.5 A4:.5 G4 E4:3 D5:2 D5 B4:3 C5:2 C5 G4:3')],// Douce nuit, domaine public
 doux:[.3,N('C4 G4 E5 G4 D5 G4 C5:2 A3 E4 C5 E4 B4 E4 A4:2 F4 C5 A5 C5 G5 E5 D5:2 C4 G4 C5 E5 G5:4')],
 calme:[.42,N('D4 A4 D5 F5 E5:2 C5 A4 D4 G4 A#4 D5 C5:2 A4:2 F4 A4 C5 F5 D5:4')],
 vif:[.21,N('G4 B4 D5 G5 E5 D5 B4 D5 C5 E5 G5 E5 D5 B4 A4 B4 G4 B4 D5 G5 A5 G5 E5 D5 B4 D5 G5:4')]},
 AIR={noel:'noel',ramadan:'calme',tabaski:'calme',national:'vif',femmes:'vif'};
let ctx=null,sortie=null,fini=0;
function corde(f,t){const r=ctx.sampleRate,n=Math.round(r/f),d=Math.round(r*2.2),b=ctx.createBuffer(1,d,r),x=b.getChannelData(0);let p=0;for(let i=0;i<n;i++){p=p*.55+(Math.random()*2-1)*.45;x[i]=p}for(let i=n;i<d;i++)x[i]=(x[i-n]+x[i-n+1])*.4985;const s=ctx.createBufferSource();s.buffer=b;s.connect(sortie);s.start(t)}
function taire(){clearTimeout(fini);const c=ctx;ctx=null;if(c){sortie.gain.setTargetAtTime(0,c.currentTime,.08);setTimeout(()=>c.close(),500)}boutons()}
function jouer(){if(ctx)return taire();try{ctx=new AudioContext()}catch{return}sortie=ctx.createGain();sortie.gain.value=.55;sortie.connect(ctx.destination);const[u,l]=AIRS[AIR[FETE.id]||'doux'];let t=ctx.currentTime+.08;for(const[f,d]of l){if(f)corde(f,t);t+=d*u}fini=setTimeout(taire,(t-ctx.currentTime+1.6)*1000);boutons()}
const boutons=()=>document.querySelectorAll('[data-son]').forEach(b=>{const n=ctx?'Couper le son':'Écouter la musique';b.title=n;b.setAttribute('aria-label',n);b.firstElementChild.className='ic i-'+(ctx?'son':'muet')});
const bson=()=>{const b=mk('button','rond',mk('i','ic i-muet'));b.type='button';b.dataset.son='';b.onclick=e=>{e.stopPropagation();jouer()};return b};
addEventListener('visibilitychange',()=>{if(document.hidden&&ctx)taire()});

const actif=!!FETE.forme;
if(actif){document.documentElement.classList.add('fete');
 // ---------- décor de l'accueil ----------
 const z=document.getElementById('deco');
 if(z){const g=dessin(FETE.forme);g.classList.add('filigrane');z.append(g);const h=(i,k)=>((Math.sin(i*k)*43758.5453)%1+1)%1;
  const type={coeur:'monte',sapin:'neige',ruban:'vole',petale:'vole',fleur:'vole'}[FETE.forme]||'pend';
  if(type==='pend'){[36,43,50,58,67,83,95].forEach((x,i)=>{const e=mk('span','pend');e.style.cssText=`left:${x}%;--l:${7+h(i+1,12.9)*17}svh;--d:${5+h(i+1,7.3)*3}s;--r:-${i*1.3}s;--s:${48+h(i+1,3.1)*34}px`;e.append(mk('i',''),dessin(i%2&&FETE.forme==='lanterne'?'lune':i%2?'etoile':FETE.forme));z.append(e)})}
  else for(let i=1;i<=(type==='neige'?44:type==='monte'?16:22);i++){const e=mk('i',type),p=h(i,5.7);if(type==='vole')e.append(dessin(FETE.forme));e.style.cssText=`left:${h(i,12.9)*100}%;--s:${type==='neige'?4+p*10:type==='vole'?20+p*30:12+p*20}px;--d:${type==='neige'?9+(1-p)*10:12+(1-p)*12}s;--r:-${h(i,3.3)*24}s;--h:${h(i,9.1)*90}%;--x:${(h(i,2.2)-.5)*160}px;--o:${.35+p*.55};--f:${p<.3?2.5:0}px`;z.append(e)}
  const m=mk('div','voeu',mk('strong','',FETE.message),mk('span','',FETE.doux));document.getElementById('accueil').append(m);document.querySelector('#accueil .bas').prepend(bson())}
 // ---------- mots doux, un peu partout ----------
 const mot=(k,ou,place='beforeend',cl='')=>{const e=document.querySelector(ou);if(e&&FETE.mots[k])e.insertAdjacentElement(place,mk('p','motdoux '+cl,dessin(FETE.forme),FETE.mots[k]))};
 mot('collection','#selection','afterbegin');mot('collection','#collection h1','afterend');mot('histoire','.teaser h2','afterend');mot('histoire','#voix .qui','beforebegin','clair');mot('commande','#venir h2','afterend');mot('commande','#fiche .fin','beforebegin');mot('pied','footer','afterbegin','clair');
 if(!z&&FETE.message){const b=mk('p','bandeau',dessin(FETE.forme),FETE.message);document.querySelector('#collection h1')?.before(b)}
 boutons()}
// ---------- l'entrée ----------
function entree(){if(!actif)return;const essai=new URLSearchParams(location.search).has('theme');try{const c='fete-vue';if(!essai&&sessionStorage.getItem(c)===FETE.id)return;sessionStorage.setItem(c,FETE.id)}catch{}
 return new Promise(ok=>{const go=mk('button','b','Entrer');go.type='button';const q=mk('div','entree',dessin(FETE.forme,true),mk('p','souhait',FETE.message),mk('p','tendre',FETE.doux),mk('div','cmd',go,bson()));document.body.append(q);boutons();let fait=false;
  const finir=()=>{if(fait)return;fait=true;removeEventListener('keydown',esc);q.classList.add('part');setTimeout(()=>q.remove(),700);setTimeout(ok,260)},esc=e=>{if(e.key==='Escape')finir()};go.onclick=finir;addEventListener('keydown',esc);
  const attendre=()=>{if(!fait)ctx||pause?setTimeout(attendre,800):finir()};setTimeout(attendre,6200)})}
return{entree,dessin,mot:k=>FETE.mots?.[k]}})();
