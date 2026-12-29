// Mêmes règles que reglages.js, côté serveur : le prix payé ne vient jamais du téléphone de la cliente.
import { CATALOGUE } from './catalogue.js';
export const REGLE = { fcfaParPoint: 1000, seuil: 100, remise: 5000 }, LIVREE = 4;
const TAILLES = ['S', 'M', 'L', 'XL'];
const enCours = x => { const j = new Date().toISOString().slice(0, 10); return (!x.debut || j >= x.debut) && (!x.fin || j <= x.fin); };
const vise = (p, t) => p.type === 'tout' || (p.type === 'famille' ? p.famille === t.famille : (p.ids || []).includes(t.id));
export function tenueReglee(R, id) {
  const t = (R.ajouts || []).find(t => t.id === id) || CATALOGUE.find(t => t.nom === id);
  if (!t) return null;
  const x = { ...t, ...(t.id ? {} : Object.hasOwn(R.mods || {}, t.nom) ? R.mods[t.nom] : {}), id: t.id || t.nom };
  if (!x.tpropres && (x.tailles || TAILLES).join() === TAILLES.join()) x.tailles = R.tailles || TAILLES;
  x.stock = x.stock || {};
  x.finies = x.tailles.filter(k => x.stock[k] === 0 || (x.stock[k] == null && x.finies?.includes(k)));
  const taux = Math.max(0, +x.promo || 0, ...(R.promos || []).filter(enCours).filter(p => vise(p, x)).map(p => p.taux));
  x.complet = !!x.epuise || (x.tailles.length > 0 && x.finies.length === x.tailles.length);
  x.prixFinal = x.prix && taux ? Math.round(x.prix * (1 - taux / 100) / 100) * 100 : x.prix || 0;
  return x;
}
