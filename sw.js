/* «أدوات القيصر» — Service Worker آمن
   - لا يكاش أبدًا: طلبات غير GET، أي Origin خارجي (APIs/Workers/GA/CDN)،
     صفحات الحسابات (login/register/dashboard/setup/stats)، auth.js،
     أو أي رابط فيه token.
   - HTML: الشبكة أولًا ثم الكاش ثم صفحة الأوفلاين.
   - أصول بهاش /assets/ والأيقونات: الكاش أولًا (أسماؤها تتغير مع كل تحديث).
   - أصول بلا هاش (leaflet/ffmpeg/الصوت): كاش مع تحديث في الخلفية،
     عشان أي إصلاح فيها يوصل من غير انتظار نسخة SW جديدة.
   - تحديث نظيف: نسخة جديدة تحذف كاشات النسخ القديمة وتتولى فورًا.
   fix24 v49: tab-click guard fix, core renamed, cache must roll.
   fix21: precache يشمل CSS/JS الأساسي (كان الأوفلاين بعد التثبيت فقط
   يفتح صفحة بلا تنسيق ولا وظائف)، حماية cache.put من ردود 206/الحصة،
   واستخدام navigation preload فعلياً بدل تفعيله بلا استعمال. */
const VERSION = "v63-2026-12-31"; /* fix37: audit-fix36 fixes, GA consent restored, counters 8/21 */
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
  "/assets/app-b5021556bc.css",
  "/assets/core-dd33b9a8c0.js",
  "/assets/consent-82843c6953.js",
  "/assets/tools-defs-77104e1b9b.js",
  "/assets/beacon-e278f18f9d.js",
  "/assets/qibla-voice-male.mp3",
];
const PRIVATE_PATHS = [
  "/login.html", "/register.html", "/dashboard.html",
  "/setup.html", "/stats.html", "/auth.js",
];
/* اسم ملف بهاش محتوى مثل core-dd33b9a8c0.js — آمن للكاش الدائم */
const HASHED_ASSET = /-[0-9a-f]{8,}\.[a-z0-9]+$/i;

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

/* خزّن فقط الردود الكاملة 200؛ رد 206 (نطاق صوت/فيديو) يرفضه Cache.put،
   وملف ضخم (ffmpeg wasm ~12MB) قد يفشل لحصة التخزين — الفشل هنا
   لا يجب أن يكسر الطلب نفسه أو يظهر خطأ في الكونسول. */
function cachePut(cacheName, req, res) {
  if (!res || res.status !== 200) return;
  const copy = res.clone();
  caches.open(cacheName)
    .then((c) => c.put(req, copy))
    .catch(() => {});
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
  if ((url.pathname.startsWith("/assets/") && HASHED_ASSET.test(url.pathname)) ||
      url.pathname.startsWith("/icons/")) {
    event.respondWith(
      caches.match(req).then((hit) => hit || fetch(req).then((res) => {
        cachePut(STATIC_CACHE, req, res);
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
      const network = (async () => {
        let preload = null;
        try { preload = event.preloadResponse ? await event.preloadResponse : null; } catch (e) { preload = null; }
        const res = preload || await fetch(req);
        cachePut(PAGES_CACHE, req, res);
        return res;
      })();
      if (!cached) {
        try { return await network; }
        catch (e) {
          return (await caches.match("/offline.html")) || new Response(
            "<!doctype html><html lang=\"ar\" dir=\"rtl\"><meta charset=\"utf-8\">" +
            "<title>غير متصل | أدوات القيصر</title>" +
            "<p style=\"font-family:system-ui;text-align:center;padding:40px\">مفيش اتصال بالإنترنت. تأكد من الاتصال وحاول تاني.</p>",
            { headers: { "Content-Type": "text/html; charset=utf-8" } });
        }
      }
      const timeout = new Promise((resolve) => setTimeout(() => resolve(cached), 3000));
      try { return await Promise.race([network, timeout]); }
      catch (e) { return cached; }
    })());
    return;
  }

  // باقي الملفات العامة (أصول بلا هاش، manifest وغيره): كاش مع تحديث في الخلفية
  event.respondWith(
    caches.match(req).then((hit) => {
      const network = fetch(req).then((res) => {
        cachePut(STATIC_CACHE, req, res);
        return res;
      }).catch(() => hit);
      return hit || network;
    })
  );
});
