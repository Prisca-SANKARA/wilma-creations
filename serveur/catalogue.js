// ============================================================
// LE CATALOGUE : le seul fichier à modifier pour ajouter, changer ou retirer une tenue.
// Pour ajouter une tenue : copier un bloc { ... }, le coller en haut de la liste, changer les textes et les photos.
//   prix:0            -> « Prix sur demande »
//   nouveau:true      -> la tenue apparaît dans « Nouvelle collection »
//   best:true         -> la tenue apparaît dans « Nos best-sellers » (choix provisoire, à faire par Wilma)
//   epuise:true       -> la tenue reste visible, avec la mention « Épuisée », sans commande possible
//   famille           -> une famille jamais utilisée crée son filtre toute seule
//   video, apercu, texte, versions -> facultatifs
// ============================================================
const NUMERO=''; // WhatsApp de Wilma, format 226XXXXXXXX (vide : WhatsApp laisse choisir le contact)

const CATALOGUE=[
{
  nom:'MIREYA', famille:'Robes', prix:55000, nouveau:true,
  coloris:['Bleu'],
  resume:'Robe longue et cape voile',
  texte:'La robe imprimée épouse la silhouette. La cape voile suit chaque pas.',
  photo:'vues/mireya-a.webp',
  video:'clips/mireya.mp4', apercu:'clips/mireya.webp',
  vues:[
   {nom:'Face', image:'vues/mireya-a.webp'},
   {nom:'Profil', image:'vues/mireya-b.webp'},
   {nom:'Dos', image:'vues/mireya-c.webp'},
   {nom:'Le motif', image:'vues/mireya-d.webp'},
   {nom:'Cape ouverte', image:'vues/mireya-e.webp'}]
},
{
  nom:'MALIKA', famille:'Ensembles', prix:45000, nouveau:true,
  coloris:['Bleu','Noir','Marron'],
  resume:'Tunique longue et pantalon',
  texte:'Des détails graphiques qui soulignent la taille, un jeu de volumes et un tombé fluide.',
  photo:'img/malika.webp',
  video:'clips/malika.mp4', apercu:'clips/malika.webp',
  vues:[
   {nom:'Face', image:'vues/malika-e.webp'},
   {nom:'Profil', image:'vues/malika-b.webp'},
   {nom:'Dos', image:'vues/malika-c.webp'},
   {nom:'Le motif', image:'vues/malika-d.webp'},
   {nom:'En studio', image:'vues/malika-a.webp'}]
},
{
  nom:'NAÏLA', famille:'Ensembles', prix:47500, nouveau:true,
  coloris:['Rose','Noir','Terra Cotta','Bleu'],
  resume:'Chemise imprimée et pantalon',
  texte:'Une chemise imprimée aux manches généreuses, un pantalon fluide.',
  photo:'vues/naila-a.webp',
  video:'clips/naila.mp4', apercu:'clips/naila.webp',
  vues:[
   {nom:'Face', image:'vues/naila-a.webp'},
   {nom:'De côté', image:'vues/naila-b.webp'},
   {nom:'Détail', image:'vues/naila-c.webp'},
   {nom:'Avec AYANA', image:'vues/naila-d.webp'}]
},
{
  nom:'ZAHARA', famille:'Ensembles', prix:50000, nouveau:true,
  coloris:['Rose','Marron','Noir','Terra Cotta','Bleu'], versions:['Pantalon','Jupe longue'],
  resume:'Corset et manches aériennes',
  texte:'Un corset structuré qui souligne la taille, des manches aériennes qui captent le regard.',
  photo:'img/zahara.webp',
  video:'clips/zahara.mp4', apercu:'clips/zahara.webp', colorisVideo:'Marron',
  vues:[
   {nom:'Face', image:'vues/zahara-a.webp', coloris:'Rose'},
   {nom:'Dos', image:'vues/zahara-b.webp'},
   {nom:'Le laçage', image:'vues/zahara-c.webp'},
   {nom:'En marron', image:'vues/zahara-d.webp', coloris:'Marron'},
   {nom:'En pied', image:'vues/zahara-e.webp'}]
},
{
  nom:'NAYARA', famille:'Ensembles', prix:47500, nouveau:true,
  coloris:['Rose','Marron','Noir','Terra Cotta','Bleu'],
  resume:'Haut croisé et pantalon ample',
  texte:'Une silhouette affirmée, des manches généreuses et une coupe fluide.',
  photo:'vues/nayara-a.webp',
  video:'clips/nayara.mp4', apercu:'clips/nayara.webp',
  vues:[
   {nom:'Face', image:'vues/nayara-a.webp'},
   {nom:'Profil', image:'vues/nayara-b.webp'},
   {nom:'La manche', image:'vues/nayara-c.webp'},
   {nom:'Avec ZAHARA', image:'vues/nayara-d.webp'}]
},
{
  nom:'SÉLYA', famille:'Ensembles', prix:40000, nouveau:true,
  coloris:['Rose','Bleu','Marron','Noir'],
  resume:'Haut asymétrique et jupe drapée',
  texte:'Une silhouette féminine, des lignes fluides et un drapé qui suit le mouvement.',
  photo:'vues/selya-a.webp',
  video:'clips/selya.mp4', apercu:'clips/selya.webp',
  vues:[
   {nom:'Face', image:'vues/selya-a.webp'},
   {nom:'De près', image:'vues/selya-b.webp'},
   {nom:'Le drapé', image:'vues/selya-c.webp'},
   {nom:'Avec ZAHARA', image:'vues/selya-d.webp'}]
},
{
  nom:'AYANA', famille:'Ensembles', prix:47500, nouveau:true,
  coloris:['Rose','Noir','Terra Cotta','Bleu'],
  resume:'Chemise imprimée et jupe',
  texte:'Une chemise aux détails affirmés, une jupe structurée qui épouse la silhouette.',
  photo:'img/ayana.webp',
  vues:[
   {nom:'En noir', image:'vues/ayana-a.webp', coloris:'Noir'},
   {nom:'En terra cotta', image:'vues/ayana-b.webp', coloris:'Terra Cotta'},
   {nom:'Avec NAÏLA', image:'vues/ayana-c.webp'}]
},
{
  nom:'AYA', famille:'Kimonos et boubous', prix:35000, nouveau:true,
  coloris:['Noir','Beige','Rose','Bleu','Marron'],
  resume:'Robe kimono',
  texte:'Une silhouette fluide, élégante et intemporelle, doublée de motif jusque dans les manches.',
  photo:'vues/aya-beige.webp',
  video:'clips/aya.mp4', apercu:'clips/aya.webp', colorisVideo:'Marron',
  vues:[
   {nom:'Noir', image:'vues/aya-noir.webp', coloris:'Noir'},
   {nom:'Beige', image:'vues/aya-beige.webp', coloris:'Beige'},
   {nom:'Rose', image:'vues/aya-rose.webp', coloris:'Rose'},
   {nom:'Bleu', image:'vues/aya-bleu.webp', coloris:'Bleu'},
   {nom:'Marron', image:'vues/aya-marron.webp', coloris:'Marron'},
   {nom:'Profil', image:'vues/aya-noir-profil.webp'},
   {nom:'Dos', image:'vues/aya-bleu-dos.webp'}]
},
{
  nom:'YENNEGA', famille:'Ensembles', prix:0, nouveau:true,
  coloris:[],
  resume:'Ensemble imprimé',
  texte:'Le motif exclusif de Wilma, de la tête aux pieds.',
  photo:'vues/yennega-a.webp',
  video:'clips/yennega.mp4', apercu:'clips/yennega.webp',
  vues:[
   {nom:'Face', image:'vues/yennega-a.webp'},
   {nom:'Le bas', image:'vues/yennega-b.webp'},
   {nom:'Le nœud', image:'vues/yennega-c.webp'},
   {nom:'En pied', image:'vues/yennega-d.webp'}]
},
{
  nom:'Ensemble homme', famille:'Homme', prix:45000, nouveau:true,
  coloris:['Noir','Blanc','Bleu'],
  resume:'Chemise et pantalon',
  texte:'La chemise porte le motif Wilma, le pantalon reste uni.',
  photo:'vues/homme2-a.webp',
  vues:[
   {nom:'La chemise', image:'vues/homme2-a.webp'},
   {nom:'L’ensemble', image:'vues/homme2-b.webp'},
   {nom:'En bleu', image:'vues/homme1-a.webp'},
   {nom:'Le motif', image:'vues/homme1-b.webp'}]
},
{
  nom:'Robe noire et kimono voile', famille:'Kimonos et boubous', prix:0, nouveau:false,
  coloris:[],
  resume:'Motif bogolan',
  photo:'img/n067.webp',
  vues:[
   {nom:'Face', image:'vues/n067-a.webp'},
   {nom:'De côté', image:'vues/n067-b.webp'}]
},
{
  nom:'Boubou bleu', famille:'Kimonos et boubous', prix:0, nouveau:false,
  coloris:[],
  resume:'Manches bordées de motif',
  photo:'img/n049.webp',
  vues:[
   {nom:'Profil', image:'vues/n049-a.webp'},
   {nom:'De près', image:'vues/n049-b.webp'}]
},
{
  nom:'Boubous de fête', famille:'Kimonos et boubous', prix:0, nouveau:false,
  coloris:[],
  resume:'Plusieurs couleurs',
  photo:'img/n053.webp',
  vues:[
   {nom:'À quatre', image:'vues/n053-a.webp'},
   {nom:'À trois', image:'vues/n053-b.webp'}]
},
{
  nom:'Robe asymétrique bleue', famille:'Robes', prix:0, nouveau:false, best:true,
  coloris:[],
  resume:'Une épaule imprimée',
  photo:'img/n030a.webp',
  vues:[
   {nom:'Face', image:'vues/n030a-a.webp'},
   {nom:'À trois', image:'vues/n030a-b.webp'}]
},
{
  nom:'Robe longue rose', famille:'Robes', prix:0, nouveau:false,
  coloris:[],
  resume:'Haut imprimé fuchsia',
  photo:'img/n033b.webp',
  vues:[
   {nom:'Face', image:'vues/n033b-a.webp'},
   {nom:'À deux', image:'vues/n033b-b.webp'}]
},
{
  nom:'Ensemble rose à bandes', famille:'Ensembles', prix:0, nouveau:false,
  coloris:[],
  resume:'Pantalon large, côtés imprimés',
  photo:'img/n033a.webp',
  vues:[
   {nom:'Face', image:'vues/n033a-a.webp'},
   {nom:'À deux', image:'vues/n033a-b.webp'}]
},
{
  nom:'Ensemble terracotta', famille:'Ensembles', prix:0, nouveau:false,
  coloris:[],
  resume:'Haut près du corps, pantalon ample',
  photo:'img/n035.webp',
  vues:[
   {nom:'Face', image:'vues/n035-a.webp'},
   {nom:'Droite', image:'vues/n035-b.webp'},
   {nom:'À trois', image:'vues/n035-c.webp'}]
},
{
  nom:'Robe à corset imprimé', famille:'Robes', prix:0, nouveau:false,
  coloris:[],
  resume:'Taille marquée',
  photo:'img/n055.webp',
  vues:[
   {nom:'Face', image:'vues/n055-a.webp'},
   {nom:'De côté', image:'vues/n055-b.webp'},
   {nom:'Coloris', image:'vues/n055-c.webp'}]
},
{
  nom:'Robe prune', famille:'Robes', prix:0, nouveau:false,
  coloris:[],
  resume:'Haut imprimé, jupe fluide',
  photo:'img/n064.webp',
  vues:[
   {nom:'Face', image:'vues/n064-a.webp'},
   {nom:'De côté', image:'vues/n064-b.webp'}]
},
{
  nom:'Corset et pantalon crème', famille:'Ensembles', prix:0, nouveau:false,
  coloris:[],
  resume:'Corset imprimé orange',
  photo:'img/n070.webp',
  vues:[
   {nom:'Face', image:'vues/n070-a.webp'},
   {nom:'Bras levé', image:'vues/n070-b.webp'}]
},
{
  nom:'Robe mi-longue bleue', famille:'Robes', prix:0, nouveau:false,
  coloris:[],
  resume:'Jupe évasée',
  photo:'img/n077a.webp',
  vues:[
   {nom:'Face', image:'vues/n077a-a.webp'},
   {nom:'À deux', image:'vues/n077a-b.webp'}]
},
{
  nom:'Robe mi-longue grise', famille:'Robes', prix:0, nouveau:false,
  coloris:[],
  resume:'Jupe évasée',
  photo:'img/n077b.webp',
  vues:[
   {nom:'Face', image:'vues/n077b-a.webp'},
   {nom:'À deux', image:'vues/n077b-b.webp'}]
},
{
  nom:'Ensemble noir', famille:'Ensembles', prix:0, nouveau:false, best:true,
  coloris:[],
  resume:'Manches imprimées',
  photo:'img/n086.webp',
  vues:[
   {nom:'Face', image:'vues/n086-a.webp'},
   {nom:'De côté', image:'vues/n086-b.webp'}]
},
{
  nom:'Ensemble rouge croisé', famille:'Ensembles', prix:0, nouveau:false,
  coloris:[],
  resume:'Haut rayé, pantalon large',
  photo:'img/n088.webp',
  vues:[
   {nom:'Debout', image:'vues/n088-a.webp'},
   {nom:'Assise', image:'vues/n088-b.webp'},
   {nom:'De près', image:'vues/n088-c.webp'}]
},
{
  nom:'Combinaison bleu nuit', famille:'Ensembles', prix:0, nouveau:false,
  coloris:[],
  resume:'Épaules imprimées',
  photo:'img/n090.webp',
  vues:[
   {nom:'Face', image:'vues/n090-a.webp'},
   {nom:'De côté', image:'vues/n090-b.webp'},
   {nom:'Dos', image:'vues/n090-c.webp'}]
},
{
  nom:'Robe noire à épaule nue', famille:'Robes', prix:0, nouveau:false,
  coloris:[],
  resume:'Ceinture imprimée',
  photo:'img/n091.webp',
  vues:[
   {nom:'Face', image:'vues/n091-a.webp'},
   {nom:'De côté', image:'vues/n091-b.webp'},
   {nom:'Assise', image:'vues/n091-c.webp'}]
},
{
  nom:'Combinaison rouge', famille:'Ensembles', prix:0, nouveau:false,
  coloris:[],
  resume:'Côtés imprimés',
  photo:'img/n092.webp',
  vues:[
   {nom:'Face', image:'vues/n092-a.webp'},
   {nom:'De côté', image:'vues/n092-b.webp'},
   {nom:'Au bar', image:'vues/n092-c.webp'}]
},
{
  nom:'Robe licou rose', famille:'Robes', prix:0, nouveau:false, best:true,
  coloris:[],
  resume:'Capsule Rose',
  photo:'img/n094.webp',
  vues:[
   {nom:'Face', image:'vues/n094-a.webp'},
   {nom:'De côté', image:'vues/n094-b.webp'},
   {nom:'Dos', image:'vues/n094-c.webp'}]
},
{
  nom:'Robe courte prune', famille:'Robes', prix:0, nouveau:false, best:true,
  coloris:[],
  resume:'Capsule Rose',
  photo:'img/n095.webp',
  vues:[
   {nom:'Face', image:'vues/n095-a.webp'},
   {nom:'Profil', image:'vues/n095-b.webp'},
   {nom:'Dos', image:'vues/n095-c.webp'}]
},
{
  nom:'Robe à nœud rose', famille:'Robes', prix:0, nouveau:false,
  coloris:[],
  resume:'Capsule Rose',
  photo:'img/n096.webp',
  vues:[
   {nom:'Face', image:'vues/n096-a.webp'},
   {nom:'Profil', image:'vues/n096-b.webp'},
   {nom:'Bras croisés', image:'vues/n096-c.webp'}]
}
];

// Les tenues qui défilent sur l'accueil : silhouettes détourées, dans l'ordre d'apparition
const ACCUEIL=[
{image:'zahara-f', tenue:'ZAHARA', coloris:'Rose'},
{image:'aya-bleu-f', tenue:'AYA', coloris:'Bleu'},
{image:'ayana-f', tenue:'AYANA', coloris:'Noir'},
{image:'licou-f', tenue:'Robe licou rose', coloris:''},
{image:'malika-f', tenue:'MALIKA', coloris:'Bleu'},
{image:'aya-noir', tenue:'AYA', coloris:'Noir'},
{image:'prune-f', tenue:'Robe courte prune', coloris:''},
{image:'voile-f', tenue:'Robe noire et kimono voile', coloris:''},
{image:'aya-rose', tenue:'AYA', coloris:'Rose'},
{image:'bleue-f', tenue:'Robe asymétrique bleue', coloris:''}
];

export { CATALOGUE };
