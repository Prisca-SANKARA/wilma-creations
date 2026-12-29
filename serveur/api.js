// Comptes, commandes et Espace Wilma. Le gardien (functions/_middleware.js) appelle ce fichier après ses contrôles.
import { tenueReglee, REGLE, LIVREE } from './prix.js';
const J = 864e5, SESSION = 90 * J, MEDIA = /^[a-z0-9-]{6,40}$/, TYPES = ['image/webp', 'image/jpeg', 'image/png', 'video/mp4', 'video/webm', 'video/quicktime'];
export const json = (o, status = 200, h = {}) => new Response(JSON.stringify(o), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...h } });
class Non extends Error { constructor(statut, message) { super(message); this.statut = statut; } }
const non = (s, m) => { throw new Non(s, m); };
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''), hasard = n => hex(crypto.getRandomValues(new Uint8Array(n)));
const oct = s => new TextEncoder().encode(s), sha = async s => hex(await crypto.subtle.digest('SHA-256', oct(s)));
const mot = (v, n) => String(v ?? '').replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);

async function corps(request, max = 4000) {
  if (request.headers.get('Origin') !== new URL(request.url).origin) non(403, 'Demande refusée');
  if (!(request.headers.get('Content-Type') || '').startsWith('application/json')) non(415, 'Demande refusée');
  if (+request.headers.get('Content-Length') > max * 4) non(413, 'Trop de données');
  const t = await request.text(); if (t.length > max) non(413, 'Trop de données');
  let d; try { d = JSON.parse(t); } catch {} if (!d || typeof d !== 'object' || Array.isArray(d)) non(400, 'Demande incorrecte');
  return d;
}
// Large exprès : beaucoup de téléphones partagent la même adresse chez un opérateur mobile.
async function limite(env, request, action, max, duree) {
  const la = Date.now(), cle = await sha(`${env.SECRET}|${action}|${request.headers.get('CF-Connecting-IP') || ''}`);
  const r = await env.DB.prepare('INSERT INTO limites (cle, n, fin) VALUES (?1, 1, ?2) ON CONFLICT (cle) DO UPDATE SET n = CASE WHEN fin < ?3 THEN 1 ELSE n + 1 END, fin = CASE WHEN fin < ?3 THEN ?2 ELSE fin END RETURNING n').bind(cle, la + duree, la).first();
  if (r.n > max) non(429, 'Trop d’essais. Réessayez un peu plus tard.');
}
// ---------- code secret : jamais gardé en clair ----------
async function empreinte(env, sel, code) {
  if (!env.SECRET || env.SECRET.length < 32) throw new Error('SECRET manquant');
  const k = await crypto.subtle.importKey('raw', oct(env.SECRET), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']), h = await crypto.subtle.sign('HMAC', k, oct(`${sel}:${code}`));
  const p = await crypto.subtle.importKey('raw', h, 'PBKDF2', false, ['deriveBits']);
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: oct(sel), iterations: 10000 }, p, 256));
}
const pareil = (a, b) => { let d = a.length ^ b.length; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i % b.length); return d === 0; };
function bonCode(c) { c = String(c ?? ''); if (!/^\d{6}$/.test(c)) non(400, 'Le code secret a 6 chiffres.'); if (/^(\d)\1+$/.test(c) || '01234567890'.includes(c) || '09876543210'.includes(c)) non(400, 'Ce code est trop facile. Choisissez-en un autre.'); return c; }
export function bonTel(t) { t = String(t ?? '').replace(/\D/g, '').replace(/^00/, ''); if (t.length === 8) t = '226' + t; if (!/^[1-9]\d{9,14}$/.test(t)) non(400, 'Vérifiez le numéro de téléphone.'); return t; }
const luhn = s => { let t = 0; [...s].reverse().forEach((c, i) => { let n = +c; if (i % 2 === 0) { n *= 2; if (n > 9) n -= 9; } t += n; }); return (10 - t % 10) % 10; };
const carte = () => { const s = String(1000000 + crypto.getRandomValues(new Uint32Array(1))[0] % 9000000); return s + luhn(s); };
// ---------- sessions ----------
const COOKIE = '__Host-wilma';
const poser = (v, age) => ({ 'Set-Cookie': `${COOKIE}=${v}; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=${age}` });
async function ouvrirSession(env, id) { const j = hasard(32), la = Date.now(); await env.DB.batch([env.DB.prepare('DELETE FROM sessions WHERE expire < ?').bind(la), env.DB.prepare('DELETE FROM limites WHERE fin < ?').bind(la), env.DB.prepare('INSERT INTO sessions VALUES (?, ?, ?)').bind(await sha(j), id, la + SESSION)]); return poser(j, SESSION / 1000); }
async function connectee(env, request) { const j = new RegExp(`(?:^|;\\s*)${COOKIE}=([0-9a-f]{64})(?:;|$)`).exec(request.headers.get('Cookie') || '')?.[1]; if (!j) return null; return env.DB.prepare('SELECT c.* FROM sessions s JOIN clientes c ON c.id = s.cliente WHERE s.jeton = ? AND s.expire > ?').bind(await sha(j), Date.now()).first(); }
const vueC = c => ({ id: c.id, ref: c.ref, nom: c.nom, tenue: c.tenue, img: c.img, detail: c.detail, taille: c.taille, q: c.q, total: c.total, etape: c.etape, annulee: !!c.annulee, remise: !!c.remise, date: c.date, cadeau: c.cadeau ? JSON.parse(c.cadeau) : null });
async function moi(env, id) { const c = await env.DB.prepare('SELECT * FROM clientes WHERE id = ?').bind(id).first(), l = await env.DB.prepare('SELECT * FROM commandes WHERE cliente = ? ORDER BY id DESC LIMIT 100').bind(id).all(); return { nom: c.nom, tel: c.tel, carte: c.carte, points: c.points, verifie: !!c.verifie, invite: !!c.invite, depuis: c.depuis, utilise: false, commandes: l.results.map(vueC) }; }
export async function lireReglages(env) { const r = await env.DB.prepare("SELECT valeur, version FROM reglages WHERE cle = 'site'").first(); return { reglages: JSON.parse(r.valeur), version: r.version }; }

// ---------- réglages publics, chargés avant la page ----------
export async function donnees(env) {
  let R = {}; try { R = (await lireReglages(env)).reglages; } catch {}
  const { alertes, ...pub } = R, j = new Date().toISOString().slice(0, 10); // ni les tenues masquées ni les promotions à venir ne sortent d'ici
  if (pub.ajouts) pub.ajouts = pub.ajouts.filter(t => !t.cachee); if (pub.promos) pub.promos = pub.promos.filter(p => !p.debut || p.debut <= j);
  return new Response(`window.WILMA=${JSON.stringify({ enLigne: true, reglages: pub })};`, { headers: { 'Content-Type': 'text/javascript; charset=utf-8', 'Cache-Control': 'no-store' } });
}
export async function media(env, id) {
  if (!MEDIA.test(id)) return new Response('Introuvable', { status: 404 });
  const { value, metadata } = await env.SITE.getWithMetadata('media:' + id, 'arrayBuffer');
  if (!value || !TYPES.includes(metadata?.type)) return new Response('Introuvable', { status: 404 });
  return new Response(value, { headers: { 'Content-Type': metadata.type, 'Cache-Control': 'public, max-age=31536000, immutable' } });
}

const PUBLIC = {
  async 'POST /api/compte'(env, request) {
    const d = await corps(request); await limite(env, request, 'compte', 30, 36e5);
    const nom = mot(d.nom, 30), tel = bonTel(d.tel), code = bonCode(d.code); if (nom.length < 2) non(400, 'Écrivez votre prénom.');
    const sel = hasard(16), e = await empreinte(env, sel, code);
    for (let i = 0; i < 4; i++) try { const r = await env.DB.prepare('INSERT INTO clientes (nom, tel, sel, code, carte, invite, depuis) VALUES (?, ?, ?, ?, ?, ?, ?) RETURNING id').bind(nom, tel, sel, e, carte(), d.invite === true ? 1 : 0, Date.now()).first(); return json(await moi(env, r.id), 201, await ouvrirSession(env, r.id)); }
    catch (x) { if (/clientes\.tel/.test(x.message)) non(409, 'Ce numéro a déjà un compte. Connectez-vous.'); if (!/clientes\.carte/.test(x.message)) throw x; }
    non(500, 'Réessayez.');
  },
  async 'POST /api/connexion'(env, request) {
    const d = await corps(request); await limite(env, request, 'connexion', 60, 36e5);
    const tel = bonTel(d.tel), code = String(d.code ?? '').slice(0, 12), la = Date.now(), faux = 'Numéro ou code incorrect.';
    const c = await env.DB.prepare('UPDATE clientes SET essais = essais + 1, bloque = CASE WHEN (essais + 1) % 5 = 0 THEN ?2 + CASE WHEN essais > 13 THEN 86400000 ELSE 900000 END ELSE bloque END WHERE tel = ?1 AND bloque < ?2 RETURNING id, sel, code').bind(tel, la).first();
    const e = await empreinte(env, c?.sel || 'rien', code); // même durée que le compte existe ou non
    if (!c) non(401, faux);
    if (!pareil(e, c.code)) non(401, faux);
    await env.DB.prepare('UPDATE clientes SET essais = 0, bloque = 0 WHERE id = ?').bind(c.id).run();
    return json(await moi(env, c.id), 200, await ouvrirSession(env, c.id));
  },
  async 'POST /api/deconnexion'(env, request) { await corps(request); const j = new RegExp(`${COOKIE}=([0-9a-f]{64})`).exec(request.headers.get('Cookie') || '')?.[1]; if (j) await env.DB.prepare('DELETE FROM sessions WHERE jeton = ?').bind(await sha(j)).run(); return json({ ok: true }, 200, poser('', 0)); },
  async 'POST /api/nouveau-code'(env, request) {
    const d = await corps(request); await limite(env, request, 'lien', 30, 36e5);
    const code = bonCode(d.code), l = /^[0-9a-f]{64}$/.test(d.jeton) && await env.DB.prepare('DELETE FROM liens WHERE jeton = ? AND expire > ? RETURNING cliente').bind(await sha(d.jeton), Date.now()).first();
    if (!l) non(400, 'Ce lien a déjà servi ou a expiré. Demandez-en un autre à Wilma.');
    const sel = hasard(16); // le lien arrive sur son WhatsApp : le numéro est donc bien le sien
    await env.DB.batch([env.DB.prepare('UPDATE clientes SET sel = ?, code = ?, essais = 0, bloque = 0, verifie = 1 WHERE id = ?').bind(sel, await empreinte(env, sel, code), l.cliente), env.DB.prepare('DELETE FROM sessions WHERE cliente = ?').bind(l.cliente)]);
    return json(await moi(env, l.cliente), 200, await ouvrirSession(env, l.cliente));
  },
  async 'GET /api/moi'(env, request) { const c = await connectee(env, request); return json(c ? await moi(env, c.id) : null); },
  async 'DELETE /api/moi'(env, request) {
    const d = await corps(request), c = await connectee(env, request); if (!c) non(401, 'Connectez-vous.'); await limite(env, request, 'effacer', 20, 36e5);
    if (!pareil(await empreinte(env, c.sel, String(d.code ?? '').slice(0, 12)), c.code)) non(401, 'Code incorrect.');
    await env.DB.batch(oublier(env, c.id)); return json({ ok: true }, 200, poser('', 0));
  },
  async 'POST /api/commande'(env, request) {
    const d = await corps(request), c = await connectee(env, request); await limite(env, request, 'commande', 40, 36e5);
    const { reglages: R } = await lireReglages(env), t = tenueReglee(R, String(d.tenue ?? '')); if (!t || t.cachee) non(404, 'Cette tenue n’est plus sur le site.'); if (t.complet) non(409, 'Cette tenue est épuisée.');
    const choix = (v, l) => { v = String(v ?? ''); if (v && !(l || []).includes(v)) non(400, 'Choix incorrect.'); return v; }, taille = choix(d.taille, t.tailles), coul = choix(d.coul, t.coloris), ver = choix(d.ver, t.versions);
    if (t.finies.includes(taille)) non(409, 'Cette taille est épuisée.');
    const q = d.q; if (!Number.isInteger(q) || q < 1 || q > 20) non(400, 'Quantité incorrecte.'); if (taille && t.stock[taille] != null && q > t.stock[taille]) non(409, `Il en reste ${t.stock[taille]} en ${taille}.`);
    const cad = d.cadeau && typeof d.cadeau === 'object' ? JSON.stringify({ pour: mot(d.cadeau.pour, 40), mot: mot(d.cadeau.mot, 200) }) : null, ref = /^\d{6}$/.test(d.ref) ? d.ref : String(100000 + crypto.getRandomValues(new Uint32Array(1))[0] % 900000);
    let remise = 0; const plein = t.prixFinal * q;
    if (d.remise === true && c && plein) { const r = await env.DB.prepare('UPDATE clientes SET points = points - ?1 WHERE id = ?2 AND verifie = 1 AND points >= ?1').bind(REGLE.seuil, c.id).run(); remise = r.meta.changes ? 1 : 0; }
    const detail = [ver, coul, taille && 'taille ' + taille, q > 1 && q + ' pièces'].filter(Boolean).join(', ');
    await env.DB.prepare('INSERT INTO commandes (ref, cliente, qui, tenue, nom, img, detail, taille, q, total, remise, cadeau, date) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)').bind(ref, c?.id ?? null, c ? '' : mot(d.qui, 30), t.id, t.nom, (coul && t.vues?.find(v => v.coloris === coul)?.image) || t.photo || '', detail, taille, q, Math.max(0, plein - (remise ? REGLE.remise : 0)), remise, cad, Date.now()).run();
    return json(c ? await moi(env, c.id) : { ok: true }, 201);
  },
};
// la comptabilité garde les commandes, sans le nom ni le petit mot
const oublier = (env, id) => [env.DB.prepare("UPDATE commandes SET cliente = NULL, qui = 'Compte effacé', cadeau = NULL WHERE cliente = ?").bind(id), env.DB.prepare('DELETE FROM sessions WHERE cliente = ?').bind(id), env.DB.prepare('DELETE FROM liens WHERE cliente = ?').bind(id), env.DB.prepare('DELETE FROM clientes WHERE id = ?').bind(id)];

// ---------- Espace Wilma ----------
const CLES = ['mods', 'ajouts', 'promos', 'theme', 'rdv', 'tailles', 'guide', 'textes', 'phrases', 'seuilStock', 'alertes'];
const noter = (env, qui, quoi) => env.DB.prepare('INSERT INTO journal (quand, qui, quoi) VALUES (?, ?, ?)').bind(Date.now(), qui, quoi.slice(0, 400));
async function tout(env) {
  const [{ results: C }, { results: O }] = await env.DB.batch([env.DB.prepare('SELECT id, nom, tel, carte, points, invite, verifie, depuis FROM clientes ORDER BY id DESC'), env.DB.prepare('SELECT * FROM commandes ORDER BY id DESC LIMIT 3000')]), par = new Map(C.map(c => [c.id, { ...c, invite: !!c.invite, verifie: !!c.verifie, commandes: [] }])), sans = [];
  for (const o of O) { const v = { ...vueC(o), sorti: o.sorti }, c = par.get(o.cliente); c ? c.commandes.push(v) : sans.push({ id: 'sans-' + o.id, nom: o.qui || 'Sans nom', tel: '', carte: '', points: 0, invite: false, sansCompte: true, depuis: o.date, commandes: [v] }); }
  return { ...await lireReglages(env), clientes: [...par.values(), ...sans] };
}
const entier = (v, min, max) => { if (!Number.isInteger(v) || v < min || v > max) non(400, 'Demande incorrecte'); return v; };
const ADMIN = {
  async 'GET /api/admin/tout'(env) { return json(await tout(env)); },
  async 'PUT /api/admin/reglages'(env, request, qui) {
    const d = await corps(request, 9e5), D = env.DB; if (!d.reglages || typeof d.reglages !== 'object' || !Array.isArray(d.ops) || d.ops.length > 50) non(400, 'Demande incorrecte');
    const v = entier(d.version, 1, 1e12), R = Object.fromEntries(CLES.filter(k => d.reglages[k] !== undefined).map(k => [k, d.reglages[k]])), val = JSON.stringify(R); if (val.includes('data:image/')) non(400, 'Photo non envoyée');
    // tout passe ensemble ou rien : chaque ligne vérifie que ce sont bien nos réglages qui viennent d'entrer
    const m = hasard(12), ok = "(SELECT marque FROM reglages WHERE cle = 'site') = ?", L = [D.prepare("UPDATE reglages SET valeur = ?, version = version + 1, marque = ? WHERE cle = 'site' AND version = ?").bind(val, m, v)], faits = [], cles = [];
    for (const o of d.ops) {
      const mo = m + '-' + faits.length, fait = "EXISTS (SELECT 1 FROM commandes WHERE marque = ?)";
      if (o.t === 'etape') { const de = entier(o.de, 0, LIVREE - 1), id = entier(o.id, 1, 1e12), so = entier(o.sorti ?? 0, 0, 20);
        L.push(D.prepare(`UPDATE commandes SET sorti = sorti + ?, etape = etape + 1, marque = ? WHERE id = ? AND etape = ? AND annulee = 0 AND ${ok}`).bind(so, mo, id, de, m)); cles.push(L.length - 1);
        if (de === LIVREE - 1) L.push(D.prepare(`UPDATE clientes SET points = points + (SELECT total / ${REGLE.fcfaParPoint} FROM commandes WHERE marque = ?) WHERE ${fait} AND id = (SELECT cliente FROM commandes WHERE marque = ?)`).bind(mo, mo, mo)); faits.push(`commande ${id} étape ${de + 1}`); }
      else if (o.t === 'annuler') { const id = entier(o.id, 1, 1e12);
        L.push(D.prepare(`UPDATE commandes SET annulee = 1, marque = ? WHERE id = ? AND annulee = 0 AND etape < ${LIVREE} AND ${ok}`).bind(mo, id, m)); cles.push(L.length - 1);
        L.push(D.prepare(`UPDATE clientes SET points = points + ${REGLE.seuil} WHERE id = (SELECT cliente FROM commandes WHERE marque = ? AND remise = 1)`).bind(mo)); faits.push(`commande ${id} annulée`); }
      else if (o.t === 'achat') { const id = entier(o.cliente, 1, 1e12), brut = entier(o.montant, 1, 1e8), pr = o.remise === true ? REGLE.seuil : 0, net = Math.max(0, brut - (pr ? REGLE.remise : 0)), t = o.tenue ? tenueReglee(R, String(o.tenue)) : null, ta = mot(o.taille, 14);
        const c = await D.prepare('SELECT points FROM clientes WHERE id = ?').bind(id).first(); if (!c || c.points < pr) non(409, 'Cette cliente n’a pas assez de points.');
        L.push(D.prepare(`INSERT INTO commandes (ref, cliente, tenue, nom, img, detail, taille, total, etape, date, marque) SELECT ?, id, ?, ?, ?, ?, ?, ?, ${LIVREE}, ?, ? FROM clientes WHERE id = ? AND points >= ? AND ${ok}`).bind(String(100000 + crypto.getRandomValues(new Uint32Array(1))[0] % 900000), t?.id || '', t?.nom || 'Achat en boutique', t?.photo || 'logo.svg', [ta && 'taille ' + ta, t && 'en boutique', pr && 'remise utilisée'].filter(Boolean).join(', '), ta, net, Date.now(), mo, id, pr, m)); cles.push(L.length - 1);
        L.push(D.prepare(`UPDATE clientes SET points = points - ? + ? WHERE id = ? AND ${fait}`).bind(pr, Math.floor(net / REGLE.fcfaParPoint), id, mo)); faits.push(`achat cliente ${id} ${net}`); }
      else non(400, 'Demande incorrecte');
    }
    const r = await D.batch(L); if (!r[0].meta.changes) non(409, 'La page vient d’être mise à jour. Vérifiez votre dernier changement.');
    await noter(env, qui, faits.join(', ') || 'réglages').run(); return json({ version: v + 1, rate: cles.some(i => !r[i].meta.changes) });
  },
  async 'POST /api/admin/cliente'(env, request, qui) {
    const d = await corps(request), id = entier(d.id, 1, 1e12), c = await env.DB.prepare('SELECT id FROM clientes WHERE id = ?').bind(id).first(); if (!c) non(404, 'Cliente introuvable');
    if (d.action === 'verifier') { await env.DB.batch([env.DB.prepare('UPDATE clientes SET verifie = 1 WHERE id = ?').bind(id), noter(env, qui, `numéro vérifié ${id}`)]); return json({ ok: true }); }
    if (d.action === 'lien') { const j = hasard(32); await env.DB.batch([env.DB.prepare('DELETE FROM liens WHERE cliente = ? OR expire < ?').bind(id, Date.now()), env.DB.prepare('INSERT INTO liens VALUES (?, ?, ?)').bind(await sha(j), id, Date.now() + J), noter(env, qui, `lien nouveau code ${id}`)]); return json({ lien: `${new URL(request.url).origin}/#code=${j}` }); }
    if (d.action === 'effacer') { await env.DB.batch([...oublier(env, id), noter(env, qui, `compte effacé ${id}`)]); return json({ ok: true }); }
    non(400, 'Demande incorrecte');
  },
  async 'GET /api/admin/site'(env) { return json(await etatSite(env)); },
  async 'PUT /api/admin/site'(env, request, qui) {
    const d = await corps(request); if (typeof d.bloque !== 'boolean') non(400, 'Demande incorrecte');
    const s = { bloque: d.bloque, message: mot(d.message, 200), retour: /^\d{4}-\d{2}-\d{2}$/.test(d.retour) ? d.retour : '' };
    await env.SITE.put('site', JSON.stringify(s)); await noter(env, qui, d.bloque ? 'site fermé' : 'site ouvert').run(); return json(s);
  },
};
export async function etatSite(env) { try { const s = await env.SITE.get('site', 'json'); return s && typeof s.bloque === 'boolean' ? s : { bloque: true }; } catch { return { bloque: true }; } }

export async function api(request, env, chemin, admin) {
  try {
    const m = request.method, med = /^\/api\/admin\/media\/([^/]+)$/.exec(chemin);
    if (chemin.startsWith('/api/admin') && !admin) non(403, 'Accès réservé');
    if (med) {
      if (!['PUT', 'DELETE'].includes(m)) non(405, 'Méthode refusée'); if (request.headers.get('Origin') !== new URL(request.url).origin || !MEDIA.test(med[1])) non(403, 'Demande refusée');
      if (m === 'DELETE') { await env.SITE.delete('media:' + med[1]); return json({ ok: true }); }
      const type = (request.headers.get('Content-Type') || '').split(';')[0]; if (!TYPES.includes(type)) non(415, 'Format refusé'); if (+request.headers.get('Content-Length') > 24e6) non(413, 'Fichier trop lourd');
      const b = await request.arrayBuffer(); if (!b.byteLength || b.byteLength > 24e6) non(413, 'Fichier trop lourd'); await env.SITE.put('media:' + med[1], b, { metadata: { type } }); return json({ url: '/media/' + med[1] });
    }
    const T = chemin.startsWith('/api/admin') ? ADMIN : PUBLIC, cle = `${m} ${chemin}`;
    if (!Object.hasOwn(T, cle)) non(Object.keys(T).some(k => k.endsWith(' ' + chemin)) ? 405 : 404, 'Introuvable');
    return await T[cle](env, request, admin);
  } catch (e) { if (e instanceof Non) return json({ erreur: e.message }, e.statut); console.error(e); return json({ erreur: 'Un problème est survenu. Réessayez.' }, 500); }
}
