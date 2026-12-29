// Tailles et quantités. Une taille sans chiffre est en vente mais pas comptée ; à 0, elle est épuisée.
const toutesTailles=()=>R.tailles||TAILLES;
const RANG=['XXS','XS','S','M','L','XL','XXL','2XL','XXXL','3XL','4XL','5XL','6XL'];
const rangT=k=>{const i=RANG.indexOf(k);return i>=0?i:/^\d/.test(k)?100+parseFloat(k):1e4},trierT=l=>[...l].sort((a,b)=>rangT(a)-rangT(b));
const nomT=s=>{s=s.trim().replace(/\s+/g,' ').slice(0,14);return s.length<5?s.toUpperCase():s[0].toUpperCase()+s.slice(1)};
const etatT=n=>n===0?'Épuisée':n>0?'En stock':'Non comptée';
function tailleEd(e,chg,sansQte){const z=mk('div',{className:'stk'}),err=mk('p',{className:'err'});err.setAttribute('role','alert');
 const ligne=k=>{const st=mk('small',{textContent:etatT(e.stock[k])}),q=mk('input',{type:'number',min:0,max:999,inputMode:'numeric',placeholder:'–',value:e.stock[k]??''}),met=v=>{if(v===''||isNaN(v))delete e.stock[k];else e.stock[k]=Math.min(999,Math.max(0,Math.round(+v)));st.textContent=etatT(e.stock[k]);r.classList.toggle('zero',e.stock[k]===0);chg()},pas=(d,nom)=>{const b=mk('button',{type:'button',className:'pasq',textContent:d>0?'+':'−'});b.setAttribute('aria-label',`${nom} en taille ${k}`);b.onclick=()=>{met(Math.max(0,(e.stock[k]??0)+d));q.value=e.stock[k]};return b};
  q.setAttribute('aria-label','Quantité en taille '+k);q.oninput=()=>met(q.value);
  const x=mk('button',{type:'button',className:'rond',title:'Retirer la taille '+k},mk('i',{className:'ic i-fermer'}));x.setAttribute('aria-label','Retirer la taille '+k);x.onclick=()=>{e.tailles=e.tailles.filter(t=>t!==k);delete e.stock[k];chg();peindre()};
  const r=mk('div',{className:'st'+(e.stock[k]===0?' zero':'')},mk('span',{},mk('strong',{textContent:k}),sansQte?'':st),sansQte?'':mk('div',{className:'qt'},pas(-1,'Une pièce de moins'),q,pas(1,'Une pièce de plus')),x);return r};
 const n=mk('input',{maxLength:60,placeholder:'XXL ou 42'}),plus=()=>{const l=n.value.split(',').map(s=>s.trim()&&nomT(s)).filter(Boolean);if(!l.length)return n.focus();const deja=new Set(e.tailles.map(t=>t.toLowerCase())),neuves=l.filter(t=>!deja.has(t.toLowerCase())&&deja.add(t.toLowerCase()));if(!neuves.length)return err.textContent='Cette taille est déjà là.';e.tailles=trierT([...e.tailles,...neuves]);n.value='';err.textContent='';chg();peindre();n.focus()};
 n.setAttribute('aria-label','Nouvelle taille');n.onkeydown=k=>{if(k.key==='Enter'){k.preventDefault();plus()}};
 const l=mk('div',{className:sansQte?'puces':''}),peindre=()=>l.replaceChildren(...(e.tailles.length?e.tailles.map(ligne):[mk('p',{textContent:'Aucune taille : la cliente n’aura rien à choisir.'})]));peindre();
 z.append(l,mk('div',{className:'ajt'},n,mk('button',{type:'button',className:'petitb',textContent:'Ajouter la taille',onclick:plus})),err);return z}
const etatStock=t=>{const e={tailles:[...t.tailles],stock:{...t.stock}};for(const k of t.finies)e.stock[k]=0;return e};
// ce qu'on range : la liste de tailles n'est gardée sur la tenue que si elle diffère de la liste générale
const rangerStock=e=>{const p=e.tailles.join()!==toutesTailles().join();return{tailles:p?[...e.tailles]:undefined,tpropres:p,stock:{...e.stock},finies:[]}};
function stockRapide(t){const F=$('form'),e=etatStock(t),b=mk('button',{className:'b',textContent:'Terminé'});if(t.epuise)for(const k of e.tailles)e.stock[k]=0;
 F.onsubmit=x=>{x.preventDefault();$('fen').close()};
 F.replaceChildren(mk('h2',{id:'ft',textContent:t.nom}),mk('p',{textContent:'Combien de pièces avez-vous ? À 0, la taille s’affiche épuisée sur le site.'}),tailleEd(e,()=>{changer(t,{...rangerStock(e),epuise:false});sauver()}),mk('div',{className:'fin'},b));
 $('fen').addEventListener('close',()=>{if(onglet==='bord')bord();else if(onglet==='tenues')tenues()},{once:true});$('fen').showModal();$('fen').scrollTop=0}
// ---------- mouvements automatiques ----------
// Le stock baisse quand Wilma confirme, ou quand elle enregistre un achat en boutique. Il remonte si elle annule.
const seuilS=()=>seuilStock(R),trouverT=c=>{const l=catalogueRegle(true);return l.find(x=>c.tenue&&x.id===c.tenue)||l.find(x=>x.nom===c.nom)};
const demande=c=>({k:c.taille||/taille ([^,]+)/.exec(c.detail||'')?.[1],q:c.q||+(/(\d+) pièces/.exec(c.detail||'')?.[1]||1)});
// ce qui reste pour une commande, ou null si la taille n'est pas comptée
const resteT=c=>trouverT(c)?.stock[demande(c).k]??null;
function mouv(t,k,d){const av=t?.stock[k];if(av==null)return null;const ap=Math.max(0,av+d);changer(t,{stock:{...t.stock,[k]:ap}});
 const s=seuilS();if(ap<av&&ap<=s)R.alertes=[{id:t.id,k,t:Date.now()},...(R.alertes||[]).filter(x=>x.id!==t.id||x.k!==k)].slice(0,30);sauver();majBadge();return{av,ap}}
const direReste=(m,k)=>!m?'':m.ap===0?`. Rupture de stock en ${k}`:m.ap<=seuilS()?`. Plus que ${m.ap} en ${k}`:`. Il en reste ${m.ap} en ${k}`;
function sortir(cl,c){const{k,q}=demande(c),m=mouv(trouverT(c),k,-q);if(m){noter(cl,x=>{x.commandes.find(y=>y.id===c.id).sorti=m.av-m.ap});if(LIGNE)Serveur.ops.findLast(o=>o.id===c.id).sorti=m.av-m.ap};return direReste(m,k)}
function annuler(cl,c){noter(cl,x=>{const y=x.commandes.find(k=>k.id===c.id);y.annulee=true;if(y.remise)x.points+=REGLE.seuil});if(LIGNE)Serveur.ops.push({t:'annuler',id:c.id});if(c.sorti){const{k}=demande(c);mouv(trouverT(c),k,c.sorti);return`, ${plur(c.sorti,'pièce')} de retour en stock`}return''}
// alertes encore vraies : si Wilma a refait du stock, l'alerte s'en va seule
const alertes=()=>{const T=catalogueRegle(true);return(R.alertes||[]).map(a=>({t:T.find(t=>t.id===a.id),k:a.k})).filter(a=>a.t&&a.t.tailles.includes(a.k)&&a.t.stock[a.k]<=seuilS())};
function majBadge(){const n=alertes().length,b=document.querySelector('[data-o=bord]');b.replaceChildren('Accueil',...(n?[mk('b',{className:'pastille',textContent:n})]:[]));n?b.setAttribute('aria-label',`Accueil, ${plur(n,'alerte')} de stock`):b.removeAttribute('aria-label')}
// ---------- guide des tailles ----------
const taillesVues=()=>trierT(new Set([...toutesTailles(),...catalogueRegle(true).flatMap(t=>t.tailles)]));
const sansMesure=()=>taillesVues().filter(k=>genreT(k)<2&&!(R.guide||GUIDE)[k]);
function ficheGuide(){const F=$('form'),G=R.guide||GUIDE,M=['Poitrine','Tour de taille','Hanches'],err=mk('p',{className:'err'});err.setAttribute('role','alert');
 const L=trierT(new Set([...taillesVues(),...Object.keys(G)])).map(k=>({k,i:M.map((m,n)=>{const e=mk('input',{type:'number',min:30,max:250,step:'any',inputMode:'numeric',value:G[k]?.[n]??''});e.setAttribute('aria-label',`${m}, taille ${k}`);return e})}));
 F.noValidate=true;F.onsubmit=x=>{x.preventDefault();const g={},non=(t,e)=>{err.textContent=t;e.focus()};let av=[];
  for(const{k,i}of L){const v=i.map(e=>e.value===''?null:Math.round(+e.value));if(v.every(n=>n===null))continue;const v0=v.findIndex(n=>n===null);if(v0>=0)return non(`Il manque une mesure pour la taille ${k}.`,i[v0]);const h=v.findIndex(n=>n<30||n>250);if(h>=0)return non(`Vérifiez la taille ${k} : ${v[h]} cm semble faux.`,i[h]);
   const q=genreT(k)<2&&av[genreT(k)];if(q){const m=v.findIndex((n,j)=>n<=q.v[j]);if(m>=0)return non(`${M[m]} : la taille ${k} doit être plus grande que la ${q.k}.`,i[m])}av[genreT(k)]={k,v};g[k]=v}
  if(!Object.keys(g).length)return non('Remplissez au moins une taille.',L[0].i[0]);R.guide=g;if(sauver('Guide des tailles enregistré'))$('fen').close();if(onglet==='bord')bord()};
 F.replaceChildren(mk('h2',{id:'ft',textContent:'Guide des tailles'}),mk('p',{textContent:'Pour chaque taille, écrivez la plus grande mesure du corps, en centimètres. Laissez vide une taille à ne pas montrer dans le guide.'}),mk('div',{className:'gd'},mk('div',{className:'gdt','ariaHidden':'true'},mk('span'),...M.map(m=>mk('span',{textContent:m}))),...L.map(({k,i})=>mk('div',{className:'gdl'},mk('strong',{textContent:k}),...i))),mk('div',{className:'fin'},err,mk('button',{className:'b',textContent:'Enregistrer'})));$('fen').showModal();$('fen').scrollTop=0}
