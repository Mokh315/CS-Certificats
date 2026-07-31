/* ================================================================
   Service Worker — منصة إصدار الشهادات
   وحدة العلاقات العامة، كلية العلوم، جامعة القصيم
   يخزّن التطبيق كاملًا على الجهاز ليعمل بدون إنترنت.
   عند تحديث الملفات على الخادم غيّر رقم النسخة أدناه.
   ================================================================ */
const VERSION = 'qu-cert-v3';
const CORE = [
  './',
  'index.html',
  'manifest.webmanifest',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'icons/apple-touch-icon.png',
  'icons/favicon.png',
  'fonts/amiri-arabic-400-normal.woff2',
  'fonts/amiri-arabic-700-normal.woff2',
  'fonts/amiri-latin-400-normal.woff2',
  'fonts/amiri-latin-700-normal.woff2',
  'fonts/aref-ruqaa-arabic-400-normal.woff2',
  'fonts/aref-ruqaa-arabic-700-normal.woff2',
  'fonts/aref-ruqaa-latin-400-normal.woff2',
  'fonts/aref-ruqaa-latin-700-normal.woff2',
  'fonts/cairo-arabic-400-normal.woff2',
  'fonts/cairo-arabic-700-normal.woff2',
  'fonts/cairo-arabic-900-normal.woff2',
  'fonts/cairo-latin-400-normal.woff2',
  'fonts/cairo-latin-700-normal.woff2',
  'fonts/cairo-latin-900-normal.woff2',
  'fonts/cinzel-latin-400-normal.woff2',
  'fonts/cinzel-latin-700-normal.woff2',
  'fonts/cormorant-garamond-latin-400-normal.woff2',
  'fonts/cormorant-garamond-latin-600-normal.woff2',
  'fonts/cormorant-garamond-latin-700-normal.woff2',
  'fonts/inter-latin-400-normal.woff2',
  'fonts/inter-latin-600-normal.woff2',
  'fonts/inter-latin-700-normal.woff2',
  'fonts/lateef-arabic-400-normal.woff2',
  'fonts/lateef-latin-400-normal.woff2',
  'fonts/lato-latin-300-normal.woff2',
  'fonts/lato-latin-400-normal.woff2',
  'fonts/lato-latin-700-normal.woff2',
  'fonts/noto-naskh-arabic-arabic-400-normal.woff2',
  'fonts/noto-naskh-arabic-arabic-700-normal.woff2',
  'fonts/noto-naskh-arabic-latin-400-normal.woff2',
  'fonts/noto-naskh-arabic-latin-700-normal.woff2',
  'fonts/playfair-display-latin-400-normal.woff2',
  'fonts/playfair-display-latin-700-normal.woff2',
  'fonts/reem-kufi-arabic-400-normal.woff2',
  'fonts/reem-kufi-arabic-700-normal.woff2',
  'fonts/reem-kufi-latin-400-normal.woff2',
  'fonts/reem-kufi-latin-700-normal.woff2',
  'fonts/scheherazade-new-arabic-400-normal.woff2',
  'fonts/scheherazade-new-arabic-700-normal.woff2',
  'fonts/scheherazade-new-latin-400-normal.woff2',
  'fonts/scheherazade-new-latin-700-normal.woff2',
  'fonts/tajawal-arabic-300-normal.woff2',
  'fonts/tajawal-arabic-400-normal.woff2',
  'fonts/tajawal-arabic-700-normal.woff2',
  'fonts/tajawal-arabic-900-normal.woff2',
  'fonts/tajawal-latin-300-normal.woff2',
  'fonts/tajawal-latin-400-normal.woff2',
  'fonts/tajawal-latin-700-normal.woff2',
  'fonts/tajawal-latin-900-normal.woff2'
];
/* ملفات الهوية: يحاول جلبها من الشبكة أولًا حتى تصل التحديثات، مع نسخة محفوظة للعمل دون اتصال */
const ASSET_RE = /(template|logo|signature)\.(png|jpe?g|webp)$/i;

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(VERSION);
    await Promise.all(CORE.map(u => c.add(u).catch(() => {})));
    self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  /* صفحة التطبيق وملفات الهوية: الشبكة أولًا ثم الذاكرة */
  const netFirst = req.mode === 'navigate' || ASSET_RE.test(url.pathname) ||
                   url.pathname.endsWith('index.html');
  if (netFirst) {
    e.respondWith((async () => {
      try {
        const res = await fetch(req);
        if (res && res.ok) (await caches.open(VERSION)).put(req, res.clone());
        return res;
      } catch (err) {
        const hit = await caches.match(req);
        return hit || caches.match('index.html');
      }
    })());
    return;
  }

  /* بقية الملفات (الخطوط والأيقونات): الذاكرة أولًا */
  e.respondWith((async () => {
    const hit = await caches.match(req);
    if (hit) return hit;
    try {
      const res = await fetch(req);
      if (res && res.ok) (await caches.open(VERSION)).put(req, res.clone());
      return res;
    } catch (err) {
      return new Response('', { status: 504 });
    }
  })());
});
