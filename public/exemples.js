// Clientes inventées, seulement pour montrer l'Espace Wilma rempli. À supprimer sur le vrai site.
const EXEMPLES=(()=>{let k=0;const j=86400000,t=Date.now(),no=()=>{const s=String(4120386+ ++k*317291);return s+Carte.cle(s)},c=(nom,depuis,invite,...l)=>({id:'ex-'+nom,carte:no(),points:Math.floor(l.reduce((s,x)=>s+(x[4]===4?x[3]:0),0)/REGLE.fcfaParPoint),exemple:true,nom,tel:'',invite,depuis:t-depuis*j,commandes:l.map(([n,img,detail,total,etape,il,cadeau],k)=>({cadeau,id:`ex-${nom}-${k}`,nom:n,img,detail,total,etape,date:t-il*j}))});
const A='vues/aya-rose.webp',M='img/malika.webp',Z='img/zahara.webp',R='vues/mireya-a.webp',S='vues/selya-a.webp',N='vues/nayara-a.webp',Y='img/ayana.webp',H='vues/homme2-a.webp';
return[c('Aminata',310,true,['MIREYA',R,'Bleu, taille M',55000,1,2],['AYA',A,'Rose, taille M',35000,4,41],['ZAHARA',Z,'Rose, taille M',50000,4,96],['SÉLYA',S,'Rose, taille M',40000,4,170],['MALIKA',M,'Bleu, taille M',45000,4,240]),
c('Fatou',220,true,['ZAHARA',Z,'Noir, taille L',50000,2,4],['NAYARA',N,'Marron, taille L',47500,4,60],['AYA',A,'Noir, taille L',35000,4,130]),
c('Mariam',185,false,['Ensemble homme',H,'Noir, taille XL, 2 pièces',90000,3,6],['MIREYA',R,'Bleu, taille S',55000,4,88]),
c('Rokia',90,true,['AYANA',Y,'Noir, taille S',47500,0,0,{pour:'Kadi',mot:'Joyeux anniversaire, Kadi.'}],['AYA',A,'Beige, taille S',35000,4,52]),
c('Salimata',60,true,['MALIKA',M,'Noir, taille L',45000,0,1]),
c('Awa',35,false,['SÉLYA',S,'Bleu, taille M',40000,4,20]),
c('Nadège',9,true),c('Inès',3,true)]})();
