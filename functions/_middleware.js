// Gardien du site en ligne (Cloudflare Pages Functions). Il passe avant chaque page, image ou fichier.
// 1. L'Espace Wilma ne s'ouvre qu'avec une connexion Cloudflare Access valide, vérifiée ici une seconde fois.
// 2. Quand le site est fermé, les visiteurs ne reçoivent que la page « Wilma revient bientôt ».
// 3. En cas de doute (réglage absent, panne), le site reste fermé et l'Espace reste verrouillé.
//
// À régler dans Cloudflare Pages :
//   DB            base de données D1 (serveur/schema.sql)
//   SITE          espace de rangement KV (site ouvert ou fermé, photos ajoutées)
//   SECRET        phrase secrète d'au moins 32 caractères, protège les codes des clientes
//   HOTE          adresse du site, par exemple wilma.vuupstudio.com
//   ACCES_EQUIPE  équipe Access, par exemple xxxx.cloudflareaccess.com
//   ACCES_AUD     identifiant (AUD) de l'application Access qui protège /espace et /api/admin
//   ADMINS        emails autorisés, séparés par des virgules
import { api, donnees, media, etatSite, json } from '../serveur/api.js';

const PRIVE = /^\/(espace(\.(html|js|css))?|(bord|stock|phrases|exemples|site|espace-serveur)\.js|api\/admin(\/.*)?|functions(\/.*)?)\/?$/;
const OUVERT_MEME_FERME = new Set(['/logo.svg']);

export async function onRequest(ctx) {
  const { request, env } = ctx, url = new URL(request.url);
  let chemin;
  try { chemin = decodeURIComponent(url.pathname).toLowerCase().replace(/\/{2,}/g, '/'); } catch { return simple(400, 'Adresse incorrecte'); }
  if (env.HOTE && url.hostname !== env.HOTE) return Response.redirect(`https://${env.HOTE}${url.pathname}${url.search}`, 301);
  if (chemin.startsWith('/functions')) return simple(404, 'Introuvable');

  const admin = await estAdmin(request, env);
  if (PRIVE.test(chemin) && !admin) return simple(403, 'Accès réservé');
  const site = await etatSite(env), dehors = site.bloque && !admin;
  if (chemin.startsWith('/api/')) return proteger(dehors ? json({ erreur: 'Le site est fermé pour le moment.' }, 503) : await api(request, env, chemin, admin), url);
  if (!['GET', 'HEAD'].includes(request.method)) return simple(405, 'Méthode refusée');
  if (dehors && !OUVERT_MEME_FERME.has(chemin)) return ferme(ctx, site, url);
  if (chemin === '/donnees.js') return proteger(await donnees(env), url);
  if (chemin.startsWith('/media/')) return proteger(await morceau(request, await media(env, chemin.slice(7))), url);
  const r = proteger(await morceau(request, await ctx.next()), url);
  if (admin && (r.headers.get('Content-Type') || '').includes('text/html')) r.headers.append('Set-Cookie', `apercu=${site.bloque ? 1 : 0}; Path=/; Secure; SameSite=Lax${site.bloque ? '' : '; Max-Age=0'}`);
  return r;
}

// Safari sur iPhone ne lit une vidéo que si le serveur sait en donner un morceau
async function morceau(request, rep) {
  const m = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get('Range') || '');
  if (!m || (!m[1] && !m[2]) || rep.status !== 200 || !(rep.headers.get('Content-Type') || '').startsWith('video/')) return rep;
  const b = await rep.arrayBuffer(), n = b.byteLength, a = m[1] ? +m[1] : Math.max(0, n - m[2]), z = m[1] && m[2] ? Math.min(+m[2], n - 1) : n - 1, h = new Headers(rep.headers);
  h.set('Accept-Ranges', 'bytes'); h.delete('Content-Length');
  if (a > z || a >= n) { h.set('Content-Range', `bytes */${n}`); return new Response(null, { status: 416, headers: h }); }
  h.set('Content-Range', `bytes ${a}-${z}/${n}`);
  return new Response(b.slice(a, z + 1), { status: 206, headers: h });
}
const echapper = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
async function ferme(ctx, site, url) {
  let page = await (await ctx.env.ASSETS.fetch(new URL('/ferme', url.origin))).text();
  page = page.replace('<script src="ferme.js"></script>', '').replaceAll('"logo.svg"', '"/logo.svg"');
  if (site.message) page = page.replace(/(<p id="mot">)[^<]*/, (_, a) => a + echapper(site.message));
  if (site.retour) page = page.replace(/<p id="retour" hidden>[^<]*/, () => `<p id="retour">Réouverture prévue le ${echapper(new Date(site.retour + 'T12:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }))}`);
  const r = proteger(new Response(page, { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Retry-After': '3600' } }), url);
  r.headers.set('Cache-Control', 'no-store');
  return r;
}

export function proteger(rep, url) {
  const r = new Response(rep.body, rep), h = r.headers, prive = PRIVE.test(url.pathname.toLowerCase());
  h.set('Content-Security-Policy', "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data: blob:; media-src 'self' blob:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'");
  h.set('Strict-Transport-Security', 'max-age=31536000');
  h.set('X-Content-Type-Options', 'nosniff');
  h.set('X-Frame-Options', 'DENY');
  h.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  h.set('Permissions-Policy', `camera=(${prive ? 'self' : ''}), microphone=(), geolocation=(), payment=()`);
  h.set('X-Robots-Tag', 'noindex, nofollow'); // à retirer le jour du lancement officiel
  if (prive) h.set('Cache-Control', 'no-store');
  return r;
}
const simple = (status, texte) => new Response(texte, { status, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } });

// ---------- connexion : jeton Cloudflare Access, signature vérifiée ----------
let cles = null, clesQuand = 0;
const b64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)), lireJ = s => JSON.parse(new TextDecoder().decode(b64(s)));
export async function estAdmin(request, env) {
  try {
    if (!env.ACCES_EQUIPE || !env.ACCES_AUD || !env.ADMINS) return false;
    const jeton = request.headers.get('Cf-Access-Jwt-Assertion') || /(?:^|;\s*)CF_Authorization=([^;]+)/.exec(request.headers.get('Cookie') || '')?.[1];
    if (!jeton) return false;
    const [t, c, s, trop] = jeton.split('.'), tete = lireJ(t), corps = lireJ(c), la = Date.now() / 1000;
    if (trop !== undefined || tete.alg !== 'RS256' || corps.iss !== `https://${env.ACCES_EQUIPE}` || ![].concat(corps.aud).includes(env.ACCES_AUD) || !(corps.exp > la) || corps.nbf > la + 60) return false;
    const email = String(corps.email).toLowerCase();
    if (!env.ADMINS.toLowerCase().split(',').map(e => e.trim()).filter(Boolean).includes(email)) return false;
    if (!cles || Date.now() - clesQuand > 36e5 || !cles.some(k => k.kid === tete.kid)) { cles = (await (await fetch(`https://${env.ACCES_EQUIPE}/cdn-cgi/access/certs`)).json()).keys; clesQuand = Date.now(); }
    const k = cles.find(k => k.kid === tete.kid);
    if (!k) return false;
    const cle = await crypto.subtle.importKey('jwk', k, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
    return await crypto.subtle.verify('RSASSA-PKCS1-v1_5', cle, b64(s), new TextEncoder().encode(`${t}.${c}`)) && email;
  } catch { return false; }
}
