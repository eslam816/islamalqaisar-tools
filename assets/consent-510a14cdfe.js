/* Google Analytics consent (restored in Fix37; originally Fix25): gtag is NOT loaded, and no GA
   cookies are set, until the visitor explicitly accepts. The choice
   is stored in localStorage (iq_ga_consent = granted|denied); a
   rejection means GA is never loaded on later visits either, until
   the visitor changes the choice via the footer/privacy button
   (window.iqGaConsentSettings). See Privacy Policy. */
(function () {
  "use strict";
  var KEY = "iq_ga_consent", ID = "G-MVYRHE22TT", loaded = false;
  function choice() {
    try {
      var v = localStorage.getItem(KEY);
      return v === "granted" || v === "denied" ? v : null;
    } catch (e) { return null; }
  }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function loadGA() {
    if (loaded) { window["ga-disable-" + ID] = false; return; }
    loaded = true;
    window["ga-disable-" + ID] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", ID);
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + ID;
    document.head.appendChild(s);
  }
  function privacyHref() {
    return /\/(tools|guides)\//.test(location.pathname) ? "../privacy.html" : "privacy.html";
  }
  function removeBanner() {
    var b = document.getElementById("iq-ga-consent");
    if (b) b.remove();
    if (document.body) document.body.style.paddingBottom = "";
  }
  function decide(v) {
    save(v);
    removeBanner();
    if (v === "granted") loadGA();
    else window["ga-disable-" + ID] = true; /* stop hits if GA was already loaded this page */
  }
  function showBanner() {
    if (!document.body || document.getElementById("iq-ga-consent")) return;
    if (!document.getElementById("iq-ga-consent-style")) {
      var st = document.createElement("style");
      st.id = "iq-ga-consent-style";
      st.textContent =
        "#iq-ga-consent{position:fixed;inset-inline:10px;bottom:calc(10px + env(safe-area-inset-bottom));" +
        "z-index:9999;max-width:540px;margin-inline:auto;background:#fff;color:#0e201b;" +
        "border:1.5px solid #0b6e5d;border-radius:14px;padding:12px 14px;" +
        "box-shadow:0 6px 24px rgba(7,60,48,.25);font:600 .92rem/1.7 inherit}" +
        "#iq-ga-consent p{margin:0 0 8px}" +
        "#iq-ga-consent .iq-ga-btns{display:flex;gap:8px;flex-wrap:wrap}" +
        "#iq-ga-consent button{font:inherit;font-weight:800;cursor:pointer;border-radius:999px;" +
        "padding:7px 22px;border:1.5px solid #0b6e5d}" +
        "#iq-ga-accept{background:#0b6e5d;color:#fff}" +
        "#iq-ga-reject{background:transparent;color:#0b6e5d}" +
        "#iq-ga-consent a{color:#0b6e5d;font-weight:800}" +
        ".iq-ga-settings{background:none;border:0;padding:0;font:inherit;cursor:pointer;" +
        "color:inherit;text-decoration:underline}" +
        "@media (max-width:560px){#iq-ga-consent{inset-inline:8px;padding:8px 10px;border-radius:12px;font-size:13px;line-height:1.55}" +
        "#iq-ga-consent p{margin:0 0 6px;font-size:13px;line-height:1.55}#iq-ga-consent .iq-ga-btns{gap:6px}" +
        "#iq-ga-consent button{padding:5px 16px;font-size:13px;line-height:1.55}}" +
        "@media (prefers-color-scheme:dark){#iq-ga-consent{background:#111f1a;color:#e9f3ef;" +
        "border-color:#14a98a}#iq-ga-accept{background:#14a98a;color:#06231c}" +
        "#iq-ga-reject{color:#14a98a;border-color:#14a98a}#iq-ga-consent a{color:#14a98a}}";
      document.head.appendChild(st);
    }
    var b = document.createElement("div");
    b.id = "iq-ga-consent";
    b.setAttribute("dir", "rtl");
    b.setAttribute("lang", "ar");
    b.setAttribute("role", "region");
    b.setAttribute("aria-label", "موافقة Google Analytics");
    var p = document.createElement("p");
    p.textContent = "نستخدم Google Analytics لقياس الزيارات وتحسين الموقع. " +
      "لن يُحمَّل ولن تُحفظ كوكيز خاصة به قبل موافقتك الصريحة. ";
    var a = document.createElement("a");
    a.href = privacyHref();
    a.textContent = "سياسة الخصوصية";
    p.appendChild(a);
    var btns = document.createElement("div");
    btns.className = "iq-ga-btns";
    var accept = document.createElement("button");
    accept.type = "button"; accept.id = "iq-ga-accept"; accept.textContent = "قبول";
    accept.addEventListener("click", function () { decide("granted"); });
    var reject = document.createElement("button");
    reject.type = "button"; reject.id = "iq-ga-reject"; reject.textContent = "رفض";
    reject.addEventListener("click", function () { decide("denied"); });
    btns.appendChild(accept);
    btns.appendChild(reject);
    b.appendChild(p);
    b.appendChild(btns);
    document.body.appendChild(b);
    /* keep page end reachable on mobile while the banner is shown */
    document.body.style.paddingBottom = (b.offsetHeight + 24) + "px";
  }
  function addSettingsButton() {
    var footer = document.querySelector("footer");
    if (!footer || footer.querySelector(".iq-ga-settings")) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "iq-ga-settings";
    btn.textContent = "إعدادات موافقة التحليلات";
    btn.addEventListener("click", function () { removeBanner(); showBanner(); });
    var links = footer.querySelector(".foot-links");
    (links || footer).appendChild(btn);
  }
  window.iqGaConsentSettings = function () { removeBanner(); showBanner(); };
  function init() {
    addSettingsButton();
    var c = choice();
    if (c === "granted") loadGA();
    else if (c === null) showBanner();
    /* denied: never load GA, no banner again until choice is changed */
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else init();
})();
