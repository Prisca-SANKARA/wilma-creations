// Onglet Textes : toutes les phrases fixes du site, lues dans les pages elles-mêmes.
const SOURCES=[['Accueil','index.html','main'],['Collection','collection.html','main'],['Notre histoire','histoire.html','main'],['Fiche d’une tenue et guide des tailles','fenetres.js',''],['Mon compte','compte.js',''],['Menus et bas de page','index.html','header,footer']];
const LIEU={H1:'Titre',H2:'Titre',H3:'Titre',BUTTON:'Bouton',A:'Bouton'};let phrasesLues=null,ouvertes=new Set(['Accueil']);
async function lirePhrases(){const vu=new Set(),bon=s=>/\p{L}{3}/u.test(s)&&!/^[,.]/.test(s)&&!vu.has(s)&&vu.add(s),src=await Promise.all(SOURCES.map(async s=>{const r=await fetch(s[1]);if(!r.ok)throw 0;return r.text()}));
 return SOURCES.map(([nom,f,zone],i)=>{let s=src[i],l=[];
  if(f==='compte.js')l=[...s.matchAll(/textContent:'([^']+)'/g)].map(m=>[m[1],'Texte']);
  else{if(f==='fenetres.js')s=[...s.matchAll(/`([^`]+)`/g)].map(m=>m[1]).join('');const D=new DOMParser().parseFromString(s,'text/html');for(const z of zone?D.querySelectorAll(zone):[D.body]){const w=D.createTreeWalker(z,NodeFilter.SHOW_TEXT);while(w.nextNode()){const p=w.currentNode.parentElement;if(!p.closest('script,style,svg,.mini,.soc,.signe,noscript'))l.push([w.currentNode.data.trim(),LIEU[p.closest('h1,h2,h3,button,a')?.tagName]||'Texte'])}}}
  if(f==='histoire.html')ETAPES_TENUE.forEach(([n,d])=>l.push([n,'Titre'],[d,'Texte']));
  return[nom,l.filter(x=>bon(x[0]))]})}
async function textes(){const z=mk('div',{id:'ltx'});$('vue').replaceChildren(mk('h2',{textContent:'Les textes du site'}),mk('p',{textContent:'Changez la phrase que vous voulez, elle est enregistrée toute seule. Une phrase qui revient à plusieurs endroits change partout.'}),mk('button',{type:'button',className:'petitb',textContent:'Changer les phrases des fêtes',onclick:()=>aller('themes')}),z);
 try{phrasesLues??=await lirePhrases()}catch{if(onglet==='textes')z.replaceChildren(mk('p',{textContent:'Les textes ne se chargent pas. Vérifiez la connexion, puis rouvrez cet onglet.'}));return}
 if(onglet!=='textes')return;
 z.replaceChildren(...phrasesLues.map(([nom,l])=>{const d=mk('details',{className:'gtx',open:ouvertes.has(nom)},mk('summary',{textContent:nom}),...l.map(([o,lieu])=>unTexte(o,lieu)));d.ontoggle=()=>ouvertes[d.open?'add':'delete'](nom);return d}))}
function unTexte(o,lieu){const T=()=>R.textes||{},b=lieu==='Bouton',i=mk(o.length>60?'textarea':'input',{value:T()[o]??o,maxLength:b?40:300}),rem=mk('button',{type:'button',className:'petitb',textContent:'Remettre l’original'}),voir=()=>rem.hidden=!Object.hasOwn(T(),o);
 i.onchange=()=>{const v=i.value.trim(),t={...T()};if(b&&!v){i.value=t[o]??o;return dire('Un bouton doit garder un mot')}v===o?delete t[o]:t[o]=v;R.textes=t;sauver(v?'Texte enregistré':'Texte retiré du site');voir()};
 rem.onclick=()=>{const t={...T()};delete t[o];R.textes=t;i.value=o;sauver('Texte d’origine remis');voir()};voir();return mk('div',{className:'utx'},champ(lieu,i),rem)}
