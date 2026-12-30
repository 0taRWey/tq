const CACHE = 'tq-search-3.1.1-424bfed1';
const PAGES = ["zh.html", "index.html", "map/zh.html", "map/index.html"];
const PG = PAGES.includes(new URL(location).searchParams.get('p')) ? new URL(location).searchParams.get('p') : 'index.html';
const LZP = {"zh.html":["xd/lz_zr.json?v=158d517927","xd/lz_it_zh.json?v=2ed8859189","xd/lz_sim_zh.json?v=2a10067db2","xd/lz_mech_zh.json?v=3e1e22a4b2","xd/zh.json?v=6dd224b125","xd/si.js?v=fe19efcf09"],"index.html":["xd/lz_zr.json?v=158d517927","xd/lz_it_en.json?v=f8dd4810df","xd/lz_sim_en.json?v=2e5f649fdb","xd/lz_mech_en.json?v=91affac379","xd/index.json?v=87cb5fa68e","xd/si.js?v=fe19efcf09"]};
const CORE = [PG, PG === 'zh.html' ? 'manifest.zh.webmanifest' : 'manifest.webmanifest', 'icons/apple-touch-icon.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', ...(LZP[PG] || [])];
const KEEP = 'tq-keep';
const later = (e, p) => { try { e.waitUntil(p); } catch (x) {} };
const isV = u => new URL(u).searchParams.has('v') && !/\.html$/.test(new URL(u).pathname);
let migrating = null;
const isPage = u => /\.html$/.test(new URL(u).pathname);
const migrate = () => migrating || (migrating = caches.keys().then(ks => ks.filter(k => k.startsWith('tq-search-') && k !== CACHE)
  .reduce((p, k) => p.then(() => caches.open(k).then(o => o.keys().then(rs => Promise.all([caches.open(KEEP), caches.open(CACHE)]).then(([kp, nc]) => Promise.all(rs.map(q =>
    (isV(q.url) ? kp.match(q).then(h => h || o.match(q).then(x => x && kp.put(q, x)))
      : isPage(q.url) ? nc.match(q).then(h => h || o.match(q).then(x => x && nc.put(q, x))) : Promise.resolve()).catch(() => {}))))))
    .catch(() => {}).then(() => caches.delete(k))), Promise.resolve())).catch(() => {}));
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => Promise.all(CORE.map(u => (isV(new URL(u, location.href).href) ? caches.match(u).then(h => h ? c.put(u, h) : c.add(u)) : c.add(u)).catch(() => {}))))); });
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); migrate(); });
const NET_WAIT = 4000;
let useAt = 0; self.addEventListener('message', e => { if (e.data && e.data.t === 'tq-use-stored') useAt = Date.now(); });
const tell = u => { const p = new URL(u).pathname; let k = 0; const go = () => self.clients.matchAll({ type: 'window' }).then(cs => { cs = cs.filter(c => new URL(c.url).pathname === p);
  if (cs.length) cs.forEach(c => c.postMessage({ t: 'tq-stored' })); else if (++k < 40) return new Promise(ok => setTimeout(ok, 250)).then(go); }).catch(() => {}); return go(); };
const REL = r => decodeURI(new URL(r.url).pathname).slice(new URL('.', location).pathname.length);
const NOTE = r => { const p = REL(r), k = PAGES.includes(p) ? p : '', zh = !k || /zh\.html$/.test(k), en = !k || /index\.html$/.test(k), T = zh ? '泰坦之旅资料库' : 'Titan Quest Database';
  return new Response('<!DOCTYPE html><html lang="' + (zh ? 'zh-CN' : 'en') + '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + T + '</title><style>body{margin:0;padding:24px 16px;background:#14110d;color:#e8dcc4;font:16px/1.7 -apple-system,"PingFang SC","Microsoft YaHei",sans-serif}</style></head><body>'
    + (zh ? '<p>这一页还没存到这台设备，联网后再打开。</p>' : '') + (en ? '<p>This page is not stored on this device yet; open it again when you are online.</p>' : '')
    + (r.destination === 'iframe' ? '' : '<p><a style="color:#d9b36a" href="' + new URL(PG, location.origin + location.pathname).pathname + '">' + (PG === 'zh.html' ? '回首页' : 'Home') + '</a></p>')
    + '<script>try{if(parent!==window&&parent.tqMapOff)parent.tqMapOff()}catch(e){}</' + 'script></body></html>', { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } }); };
const FRESH = r => r.mode === 'navigate' || /\.(html|webmanifest)$/.test(new URL(r.url).pathname);
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (/\/(google[0-9a-f]+\.html|sitemap\.xml)$/.test(new URL(r.url).pathname)) return;
  if (/\.zip$/.test(new URL(r.url).pathname)) return;
  if (/\/version\.json$/.test(new URL(r.url).pathname)) return;
  if (FRESH(r)) {
    let done; e.waitUntil(new Promise(ok => { done = ok; }));
    const ign = { ignoreSearch: !new URL(r.url).searchParams.has('v') }, nav = r.mode === 'navigate' && r.destination === 'document', own = !['', PG].includes(REL(r)), page = nav || (r.destination === 'iframe' && PAGES.includes(REL(r)));
    e.respondWith(caches.open(CACHE).then(c => c.match(r, ign).then(hit => hit || (nav && !own ? c.match(PG) : undefined))
      .then(hit => hit || caches.match(r, ign).then(h => h || (nav && !own ? caches.match(PG) : undefined)).catch(() => undefined)).then(hit => {
      const keep = out => c.put(r, out).then(() => { const u = new URL(r.url); if (u.searchParams.has('v')) return c.keys().then(ks => Promise.all(ks.map(k => { const x = new URL(k.url); return x.pathname === u.pathname && x.search !== u.search ? c.delete(k) : 0; }))); }).catch(() => {});
      const type = res => ({ status: 200, headers: { 'Content-Type': res.headers.get('Content-Type') || 'text/html; charset=utf-8' } });
      if (!hit) {
        return fetch(r, { cache: 'no-cache' }).then(res => { if (!res.ok || !res.body) { done(); return res; }
          const out = new Response(res.body, type(res)); keep(out.clone()).then(done, done); return out; })
          .catch(() => fetch(r).catch(e => { if (nav && !r.referrer && PG !== 'index.html' && ['', 'index.html'].includes(REL(r))) return Response.redirect(new URL(PG, location.origin + location.pathname).href); if (page) return NOTE(r); throw e; }).finally(done));
      }
      if (nav && useAt && Date.now() - useAt < 15000) { useAt = 0; done(); return hit; }
      let late = false;
      const net = fetch(r, { cache: 'no-cache' }).then(res => { if (res.status >= 500 || res.status === 429) throw res.status; return res; }).then(res => !res.ok ? res : res.blob().then(b => { const out = new Response(b, type(res)); return keep(out.clone()).then(() => out); }));
      net.then(res => late && nav && res && res.ok ? tell(r.url) : 0).then(done, done);
      return Promise.race([net.catch(() => hit), new Promise(ok => setTimeout(() => { late = true; ok(hit); }, NET_WAIT))]);
    })).catch(() => { done(); return fetch(r); }));
    return;
  }
  if (isV(r.url)) {
    migrate();
    e.respondWith(caches.open(KEEP).then(c => c.match(r).then(hit => hit || caches.match(r)).then(hit => hit || fetch(r).then(res => {
      if (res.status === 200) { const cp = res.clone(); const u = new URL(r.url);
        later(e, c.put(r, cp).then(() => c.keys()).then(ks => Promise.all(ks.map(k => { const x = new URL(k.url); return x.pathname === u.pathname && x.search !== u.search ? c.delete(k) : 0; }))).catch(() => {})); }
      return res; }))).catch(() => fetch(r)));
    return;
  }
  e.respondWith(caches.open(CACHE).then(c => c.match(r, { ignoreSearch: true }).then(hit => hit || fetch(r).then(res => { if (res.status === 200) c.put(r, res.clone()).catch(() => {}); return res; })))
    .catch(() => fetch(r)));
});
