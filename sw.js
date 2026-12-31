/* «أدوات القيصر» — Service Worker آمن
   - لا يكاش أبدًا: طلبات غير GET، أي Origin خارجي (APIs/Workers/GA/CDN)،
     صفحات الحسابات (login/register/dashboard/setup/stats)، auth.js،
     أو أي رابط فيه token.
   - HTML: الشبكة أولًا ثم الكاش ثم صفحة الأوفلاين.
   - أصول بهاش /assets/ والأيقونات: الكاش أولًا (أسماؤها تتغير مع كل تحديث).
   - تحديث نظيف: نسخة جديدة تحذف كاشات النسخ القديمة وتتولى فورًا. */
const VERSION = "v32-2026-12-31";
const STATIC_CACHE = "alqaisar-static-" + VERSION;
const PAGES_CACHE = "alqaisar-pages-" + VERSION;
const PRECACHE = [
  "/",
  "/index.html",
  "/tools.html",
  "/offline.html",
  "/manifest.json",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/icon-maskable-512.png",
  "/icons/apple-touch-icon.png",
  "/assets/qibla-voice-male.mp3",
];
const PRIVATE_PATHS = [
  "/login.html", "/register.html", "/dashboard.html",
  "/setup.html", "/stats.html", "/auth.js",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE)
      .then((cache) => Promise.allSettled(PRECACHE.map((url) => cache.add(url))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k.startsWith("alqaisar-") && k !== STATIC_CACHE && k !== PAGES_CACHE)
          .map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
      .then(() => { if (self.registration.navigationPreload) return self.registration.navigationPreload.enable(); })
  );
});

self.addEventListener("message", (event) => {
  if (event.data === "SKIP_WAITING") self.skipWaiting();
});

function isPrivate(url) {
  return PRIVATE_PATHS.includes(url.pathname) || /token/i.test(url.search);
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  /* blob:/data: نتائج التحويل المحلية — لا تعترضها أبداً:
     بعض المتصفحات (Samsung Internet) تمرّرها على الـSW،
     واعتراضها يكسر تشغيل الصوت وتنزيل النتيجة. */
  if (url.protocol !== "http:" && url.protocol !== "https:") return;
  if (url.origin !== self.location.origin) return; // APIs وCDN وGA: شبكة فقط
  if (isPrivate(url)) return; // حسابات/بيانات خاصة: شبكة فقط

  // أصول بهاش وأيقونات: الكاش أولًا
  if (url.pathname.startsWith("/assets/") || url.pathname.startsWith("/icons/")) {
    event.respondWith(
      caches.match(req).then((hit) => hit || fetch(req).then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(STATIC_CACHE).then((c) => c.put(req, copy));
        }
        return res;
      }))
    );
    return;
  }

  // صفحات HTML: الشبكة أولًا بمهلة 3 ثوانٍ (نت بطيء = كاش فوراً بدل انتظار
  // طويل)، ثم الكاش، ثم صفحة الأوفلاين. التحديث يصل في الخلفية للزيارة التالية.
  if (req.mode === "navigate" || url.pathname.endsWith(".html") || url.pathname === "/") {
    event.respondWith((async () => {
      const cached = await caches.match(req, { ignoreSearch: true });
      const network = fetch(req).then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(PAGES_CACHE).then((c) => c.put(req, copy));
        }
        return res;
      });
      if (!cached) {
        try { return await network; }
        catch (e) { return caches.match("/offline.html"); }
      }
      const timeout = new Promise((resolve) => setTimeout(() => resolve(cached), 3000));
      try { return await Promise.race([network, timeout]); }
      catch (e) { return cached; }
    })());
    return;
  }

  // باقي الملفات العامة (manifest وغيره): كاش مع تحديث في الخلفية
  event.respondWith(
    caches.match(req).then((hit) => {
      const network = fetch(req).then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(STATIC_CACHE).then((c) => c.put(req, copy));
        }
        return res;
      }).catch(() => hit);
      return hit || network;
    })
  );
});
