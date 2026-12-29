// Réglages faits par Wilma dans son espace (espace.html) : prix, promotions, tenues ajoutées, thème de fête.
// Maquette : tout reste dans ce navigateur. Pour le vrai site, lire() et ecrire() parleront à la base de données.
const REGLE={fcfaParPoint:1000,seuil:100,remise:5000}; // exemple à valider par Wilma
const ETAPES=['Envoyée','Confirmée','En préparation','En route','Livrée'];
// noir = couleur forte, clair = fond, moyen = fond plus soutenu
const THEMES={
 wilma:{nom:'Wilma, toute l’année',noir:'#6b1420',clair:'#f9e8e2',moyen:'#f0cfc6',message:''},
 valentin:{nom:'Saint-Valentin',noir:'#8a1230',clair:'#fce6e7',moyen:'#f6c8cd',forme:'coeur',message:'Célébrez l’amour avec Wilma',doux:'Pour la personne que vous aimez, et pour vous aussi.',
  mots:{collection:'Offrez-lui une tenue qu’elle gardera longtemps.',histoire:'Chaque pièce est ajustée à la main, avec tendresse.',commande:'C’est un cadeau ? Ajoutez votre petit mot.',compte:'Merci de faire partie de l’histoire.',pied:'Avec amour, Wilma'}},
 femmes:{nom:'8 Mars',noir:'#5d2459',clair:'#f5e9f3',moyen:'#e2c8df',forme:'petale',message:'Wilma célèbre toutes les femmes',doux:'Celles qui osent, celles qui portent, celles qui avancent.',
  mots:{collection:'Portez ce qui vous ressemble.',histoire:'Une marque créée par une femme, pour les femmes.',commande:'Aujourd’hui, faites-vous plaisir.',compte:'Belle fête à vous.',pied:'Bonne fête à toutes les femmes'}},
 ramadan:{nom:'Ramadan',noir:'#173f46',clair:'#e8f0ec',moyen:'#c5dad4',forme:'lanterne',message:'Wilma vous souhaite un beau Ramadan',doux:'Un mois de paix, de partage et de lumière.',
  mots:{collection:'Des tenues amples et élégantes pour vos soirées de partage.',histoire:'Prendre le temps de bien faire, c’est notre façon de créer.',commande:'Pensez à votre tenue de fête.',compte:'Que ce mois vous soit doux.',pied:'Ramadan Moubarak'}},
 tabaski:{nom:'Tabaski',noir:'#1e4a35',clair:'#eef1e2',moyen:'#d2dcbc',forme:'lune',message:'Wilma vous souhaite une bonne fête de Tabaski',doux:'Que la joie et le partage remplissent votre maison.',
  mots:{collection:'Soyez belle pour recevoir toute la famille.',histoire:'Des tenues faites pour les grands jours.',commande:'Commandez tôt, pour être prête le jour de la fête.',compte:'Bonne fête à vous et aux vôtres.',pied:'Bonne fête de Tabaski'}},
 meres:{nom:'Fête des mères',noir:'#8f3440',clair:'#fdebe4',moyen:'#f7cfc3',forme:'fleur',message:'Wilma souhaite une belle fête à toutes les mamans',doux:'Merci pour les bras, les prières et les sourires.',
  mots:{collection:'Et si vous la faisiez briller cette année ?',histoire:'L’élégance se transmet souvent de mère en fille.',commande:'C’est pour votre maman ? Ajoutez votre petit mot.',compte:'Une pensée douce pour votre maman.',pied:'Bonne fête, maman'}},
 rose:{nom:'Octobre Rose',noir:'#8f1650',clair:'#fde6ef',moyen:'#f8c5d9',forme:'ruban',message:'En octobre, Wilma se met en rose',doux:'Prenez soin de vous. Vous êtes précieuse.',
  mots:{collection:'Porter du rose, c’est dire : je pense à toi.',histoire:'Octobre Rose, le mois pour parler du cancer du sein.',commande:'Et ce mois-ci, prenez aussi rendez-vous pour un dépistage.',compte:'Une pensée pour toutes celles qui se battent.',pied:'Ensemble, en rose'}},
 national:{nom:'11 Décembre',noir:'#17503a',clair:'#f3f0dd',moyen:'#dcdcae',forme:'etoile',message:'Wilma vous souhaite une belle fête nationale',doux:'Fières de nos motifs, fières de notre pays.',
  mots:{collection:'Des créations nées à Ouagadougou.',histoire:'Une marque burkinabè, et fière de l’être.',commande:'Votre tenue du 11 Décembre est peut-être ici.',compte:'Belle fête à vous.',pied:'Bonne fête nationale'}},
 noel:{nom:'Noël et fin d’année',noir:'#7a1822',clair:'#f8eee0',moyen:'#ecd5b4',forme:'sapin',message:'Wilma vous souhaite de belles fêtes de fin d’année',doux:'Que ces jours soient doux, lumineux et bien entourés.',
  mots:{collection:'La tenue du réveillon vous attend.',histoire:'Une année de motifs, de rencontres et de sourires. Merci.',commande:'Un cadeau à offrir ? Ajoutez votre petit mot.',compte:'Merci pour cette année avec nous.',pied:'Belles fêtes à vous et aux vôtres'}}};
const TAILLES=['S','M','L','XL'];
const IDEES={noel:'Joyeuses fêtes',valentin:'Je t’aime',meres:'Bonne fête maman',ramadan:'Bon Ramadan',tabaski:'Bonne fête de Tabaski',femmes:'Bonne fête',rose:'Prends soin de toi',national:'Bonne fête'};
// les phrases d'une fête : celles de Wilma si elle les a changées, sinon celles d'origine
function phrasesDe(id){const R=Reglages.lire(),T=THEMES[id],p=R.phrases?.[id]||{},t=R.theme.id===id?R.theme:{};return{message:p.message??(t.message||T.message),doux:p.doux??(t.doux||T.doux||''),idee:p.idee??(IDEES[id]||''),mots:{...T.mots,...p.mots}}}
const texte=s=>Reglages.lire().textes?.[s]||s;
const LIGNE=!!window.WILMA; // vrai site : les réglages viennent de la base de données
const Reglages={cle:'wilma-espace',lire(){let d;if(LIGNE)d=WILMA.reglages;else try{d=JSON.parse(localStorage.getItem(this.cle))}catch{}return{mods:{},ajouts:[],promos:[],theme:{id:'wilma'},...d}},ecrire(d){if(LIGNE)return void(WILMA.reglages=d);localStorage.setItem(this.cle,JSON.stringify(d))}};
// rendez-vous de la page Notre histoire. quand : année-mois, ou année-mois-jour
const RDV=[{id:'rose',quand:'2025-10',titre:'La Capsule Rose',texte:'10 % des ventes pour l’association Kayira, contre le cancer du sein.',photo:'vues/n096-a.webp'},{id:'vente',quand:'2025-11',titre:'La vente privée',texte:'Une journée avec les clientes à l’hôtel Azalaï.',photo:'histoire/portant.webp'},{id:'motifs',quand:'2026-07',titre:'Les motifs Wilma',texte:'Ahisa présente les premiers motifs exclusifs de la marque.',photo:'vues/yennega-c.webp'},{id:'popup',quand:'2026-11',titre:'Le pop-up',texte:'Deux jours à la Villa d’Alma.',photo:'vues/mireya-a.webp'}];
const MOIS='Janvier Février Mars Avril Mai Juin Juillet Août Septembre Octobre Novembre Décembre'.split(' ');
const Rdv={liste:R=>[...(R.rdv||RDV)].sort((a,b)=>a.quand.localeCompare(b.quand)),date(q){const[a,m,j]=q.split('-');return j?`${+j===1?'1er':+j} ${MOIS[m-1].toLowerCase()} ${a}`:`${MOIS[m-1]} ${a}`},avenir:r=>r.quand>=jour().slice(0,r.quand.length)};
const jour=()=>{const d=new Date();return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
const enCours=x=>{const j=jour();return(!x.debut||j>=x.debut)&&(!x.fin||j<=x.fin)};
function themeActif(){const v=new URLSearchParams(location.search).get('theme');if(Object.hasOwn(THEMES,v||''))return{id:v};const t=Reglages.lire().theme;return Object.hasOwn(THEMES,t.id)&&enCours(t)?t:{id:'wilma'}}
function poserTheme(){const t=themeActif(),T=THEMES[t.id],s=document.documentElement.style;['noir','clair','moyen'].forEach(k=>s.setProperty('--'+k,T[k]));document.documentElement.dataset.theme=t.id;return{...T,id:t.id,...phrasesDe(t.id)}}
const FETE=poserTheme();
// une promotion vise toute la boutique, une famille ou des tenues choisies ; la plus forte l'emporte
const vise=(p,t)=>p.type==='tout'||(p.type==='famille'?p.famille===t.famille:p.ids.includes(t.id));
// applique les réglages au catalogue
function catalogueRegle(tout){const R=Reglages.lire(),P=R.promos.filter(enCours);return[...R.ajouts.map(t=>({...t,ajout:true})),...CATALOGUE].map(t=>{const m=t.ajout?{}:R.mods[t.nom]||{},x={...t,...m,id:t.id||t.nom};if(!x.tpropres&&(x.tailles||TAILLES).join()===TAILLES.join())x.tailles=R.tailles||TAILLES;x.stock=x.stock||{};x.finies=x.tailles.filter(k=>x.stock[k]===0||(x.stock[k]==null&&x.finies?.includes(k)));x.taux=Math.max(0,+x.promo||0,...P.filter(p=>vise(p,x)).map(p=>p.taux));x.complet=!!x.epuise||(x.tailles.length>0&&x.finies.length===x.tailles.length);x.prixFinal=x.prix&&x.taux?Math.round(x.prix*(1-x.taux/100)/100)*100:x.prix;return x}).filter(t=>tout||!t.cachee)}
// les vidéos ajoutées par Wilma sont trop lourdes pour localStorage : elles vont dans IndexedDB
const Videos={bd(m,f){return new Promise((ok,non)=>{const o=indexedDB.open('wilma-videos',1);o.onupgradeneeded=()=>o.result.createObjectStore('v');o.onerror=()=>non(o.error);o.onsuccess=()=>{const t=o.result.transaction('v',m),r=f(t.objectStore('v'));t.oncomplete=()=>{ok(r.result);o.result.close()};t.onerror=t.onabort=()=>non(t.error)}})},mettre(k,b){return this.bd('readwrite',s=>s.put(b,k))},lire(k){return this.bd('readonly',s=>s.get(k))},oter(k){return this.bd('readwrite',s=>s.delete(k))}};

// page Notre histoire : « Ce qui fait une tenue Wilma »
const ETAPES_TENUE=[['Le mouvement','La cape accompagne chaque pas.'],['Le motif','Il est dessiné pour Wilma.'],['La matière','Elle suit le corps sans le serrer.'],['Le détail','Une manche, un pli, une finition.'],['L’allure','On se tient droite, on se sent belle.'],['Le sourire','C’est à lui qu’on reconnaît la bonne tenue.']];
// guide des tailles : mesure la plus grande de chaque taille, en cm (poitrine, tour de taille, hanches). Provisoire tant que Wilma n'a pas enregistré le sien.
const GUIDE={S:[88,70,96],M:[94,76,102],L:[100,84,108],XL:[110,94,118]};
const genreT=k=>/^\d+$/.test(k)?1:/^(\d?X*[SML])$/.test(k)?0:2;
// chaque taille commence là où finit la précédente du même genre (lettres ou chiffres)
function guideTailles(R=Reglages.lire()){const l=Object.entries(R.guide||GUIDE).map(([k,max])=>({k,max,g:genreT(k)})).sort((a,b)=>a.g-b.g||a.max[0]-b.max[0]||a.max[2]-b.max[2]);l.forEach((x,i)=>{const p=l[i-1];x.min=x.g===2?null:p&&p.g===x.g?p.max.map(v=>v+1):x.max.map(v=>v-4)});return l}
// à partir de combien de pièces une taille est « presque épuisée », pour Wilma comme pour les clientes
const seuilStock=(R=Reglages.lire())=>R.seuilStock??5;
// il reste peu de la tenue entière : seulement si toutes ses tailles en vente sont comptées
const dernieres=t=>{const l=t.tailles.filter(k=>!t.finies.includes(k));return!t.complet&&l.length>0&&l.every(k=>t.stock[k]>0)&&l.reduce((s,k)=>s+t.stock[k],0)<=seuilStock()};
// les polices arrivent sans bloquer la page
document.querySelectorAll('link[data-police]').forEach(l=>{const f=()=>l.media='all';l.sheet?f():l.addEventListener('load',f)});
// site fermé depuis l'Espace : ici c'est la maquette, en ligne c'est le serveur qui décide (functions/_middleware.js)
const siteFerme=(R=Reglages.lire())=>!!R.site?.bloque;
{const ici=location.pathname,public_=!/\/(espace|ferme)(\.html)?$/.test(ici);if(public_){const v=()=>{try{if(new URLSearchParams(location.search).has('apercu'))sessionStorage.setItem('apercu','1');return sessionStorage.getItem('apercu')}catch{}},f=siteFerme();
 if(f&&!v())location.replace('ferme.html');else if(f||/(^|; )apercu=1/.test(document.cookie))addEventListener('DOMContentLoaded',()=>{const b=document.createElement('p');b.id='bandeferme';b.textContent='Site fermé. Vous seule voyez cet aperçu.';document.body.append(b)})}}
