// The guest app's offline helper (one copy per language: /stay/sw.js, /de/stay/sw.js …).
//
// What it keeps: only this site's own static files (the app page, its scripts and styles,
// icons and photos), so the app opens without signal. Never anything from another site
// (the booking system, fonts, maps) and never a POST. The stay itself (booking details)
// is not kept here: the page saves one dated copy on the phone, which expires the day
// after check-out and is removed on "Sign out" (src/scripts/stay/vault.ts).
//
// Pages: network first (fresh when online), the saved shell when offline.
// Hashed build files (/_astro/…): saved once, they never change.
// Other files: the saved copy at once, refreshed in the background.
const VERSION = 'hr-stay-v2';
const SHELL = ['./', './manifest.webmanifest'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).catch(() => {}).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('hr-stay-') && k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

const keep = (res) => res && res.ok && res.type === 'basic';

async function put(req, res) {
  if (!keep(res)) return;
  const cache = await caches.open(VERSION);
  await cache.put(req, res);
}

/** The app page: from the network within 4 seconds, else the saved shell (any ?room= or ?tab= opens the same page). */
async function page(req) {
  const shell = new URL('./', self.registration.scope).href;
  try {
    const res = await Promise.race([fetch(req), new Promise((_, reject) => setTimeout(() => reject(new Error('slow')), 4000))]);
    if (keep(res) && new URL(req.url).pathname === new URL(shell).pathname) await put(shell, res.clone());
    return res;
  } catch {
    const cache = await caches.open(VERSION);
    return (await cache.match(shell)) || (await cache.match(req, { ignoreSearch: true })) || Response.error();
  }
}

async function immutable(req) {
  const cache = await caches.open(VERSION);
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  await put(req, res.clone());
  return res;
}

async function stale(req, event) {
  const cache = await caches.open(VERSION);
  const hit = await cache.match(req, { ignoreSearch: true });
  const fresh = fetch(req).then(async (res) => { await put(req, res.clone()); return res; }).catch(() => null);
  if (hit) { event.waitUntil(fresh); return hit; }
  return (await fresh) || Response.error();
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // never another site's files or the booking system
  if (req.mode === 'navigate') { e.respondWith(page(req)); return; }
  if (url.pathname.includes('/_astro/')) { e.respondWith(immutable(req)); return; }
  if (/\.(?:png|jpe?g|webp|avif|svg|ico|webmanifest|woff2?)$/i.test(url.pathname)) { e.respondWith(stale(req, e)); return; }
  // Anything else (sitemaps, other pages' data) goes to the network as usual.
});
