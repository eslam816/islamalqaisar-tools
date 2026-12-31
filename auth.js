/* أدوات القيصر — وحدة الحسابات المشتركة
   التوكن: iq_token / المستخدم: iq_user
   «تذكرني» = localStorage، بدونها = sessionStorage (يُمسح بإغلاق التبويب).
   القراءة من الاثنين، والخروج يمسح الاثنين. */
(function () {
  "use strict";

  var API_BASE = "https://islamalqaisar-auth.es349711.workers.dev";
  var TOKEN_KEY = "iq_token";
  var USER_KEY = "iq_user";
  var EXP_KEY = "iq_token_exp";
  var SESSION_MAX_MS = 30 * 24 * 60 * 60 * 1000; /* يطابق عمر جلسة الخادم */

  function storage(name) {
    try { return window[name]; } catch (e) { return null; }
  }
  function getItem(key) {
    var local = storage("localStorage");
    var session = storage("sessionStorage");
    var value = local ? local.getItem(key) : null;
    if (!value && session) value = session.getItem(key);
    return value;
  }
  function removeEverywhere(key) {
    var local = storage("localStorage");
    var session = storage("sessionStorage");
    if (local) local.removeItem(key);
    if (session) session.removeItem(key);
  }

  function getToken() {
    var token = getItem(TOKEN_KEY);
    if (!token) return null;
    var exp = Number(getItem(EXP_KEY) || 0);
    if (!exp) { /* جلسة قديمة قبل إضافة الانتهاء: مهلة واحدة أخيرة */
      var store = storage("localStorage");
      if (store && store.getItem(TOKEN_KEY)) store.setItem(EXP_KEY, String(Date.now() + SESSION_MAX_MS));
      return token;
    }
    if (Date.now() > exp) { clearSession(); return null; }
    return token;
  }

  function getUser() {
    var raw = getItem(USER_KEY);
    if (!raw) return null;
    try { return JSON.parse(raw); } catch (e) { return null; }
  }

  /* remember=true (الافتراضي) -> localStorage، false -> sessionStorage فقط */
  function saveSession(token, user, remember) {
    clearSession();
    var store = storage(remember === false ? "sessionStorage" : "localStorage");
    if (!store) return;
    if (token) { store.setItem(TOKEN_KEY, token); store.setItem(EXP_KEY, String(Date.now() + SESSION_MAX_MS)); }
    if (user) store.setItem(USER_KEY, JSON.stringify(user));
  }

  function clearSession() {
    removeEverywhere(TOKEN_KEY);
    removeEverywhere(USER_KEY);
    removeEverywhere(EXP_KEY);
  }

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function num(value) {
    var n = Number(value || 0);
    return (isFinite(n) ? n : 0).toLocaleString("ar-EG");
  }

  /* api(path, {method, body, headers, auth=true, raw=false})
     - body كائن -> JSON تلقائيًا.
     - raw=true يعيد Response كما هو (للتنزيلات مثل CSV).
     - 401 يمسح الجلسة من المخزنين.
     - عند الخطأ يرمي Error فيه status وdata ورسالة الخادم إن وجدت. */
  function api(path, opts) {
    opts = opts || {};
    var headers = {};
    var key;
    if (opts.headers) for (key in opts.headers) headers[key] = opts.headers[key];
    if (opts.auth !== false) {
      var token = getToken();
      if (token) headers["Authorization"] = "Bearer " + token;
    }
    var init = { method: opts.method || "GET", headers: headers };
    if (opts.body !== undefined) {
      headers["Content-Type"] = "application/json";
      init.body = JSON.stringify(opts.body);
    }
    return fetch(API_BASE + path, init).then(function (res) {
      if (res.status === 401 && opts.auth !== false) clearSession();
      if (opts.raw) {
        if (!res.ok) {
          var rawErr = new Error("HTTP " + res.status);
          rawErr.status = res.status;
          throw rawErr;
        }
        return res;
      }
      return res.text().then(function (text) {
        var data = null;
        if (text) { try { data = JSON.parse(text); } catch (e) { data = null; } }
        if (!res.ok) {
          var err = new Error("HTTP " + res.status);
          err.status = res.status;
          err.data = data;
          err.serverMessage = data && (data.error || data.message) || null;
          throw err;
        }
        return data;
      });
    });
  }

  /* استخراج الجلسة من أشكال الاستجابة الشائعة */
  function sessionFrom(data) {
    if (!data) return null;
    var token = data.token || data.accessToken || data.access_token || null;
    var user = data.user || null;
    if (!user && (data.id || data.email)) user = data;
    if (!token) return null;
    return { token: token, user: user };
  }

  function userFrom(data) {
    if (!data) return null;
    return data.user || data;
  }

  /* رسالة عربية عامة حسب الحالة — لا تكشف تفاصيل الخادم */
  function errorText(err, fallback) {
    if (!err || !err.status) return "تعذر الاتصال بالخادم، تأكد من الإنترنت وجرّب تاني.";
    if (err.status === 429) return "محاولات كتيرة في وقت قصير، استنى شوية وجرّب تاني.";
    if (err.status >= 500) return "حصلت مشكلة في الخادم، جرّب تاني بعد شوية.";
    return fallback || "حصلت مشكلة، راجع البيانات وجرّب تاني.";
  }

  /* الأدوار الستة + القديم "admin" للتوافق. العرض فقط — الخادم يحسم الصلاحيات. */
  var ROLES = ["super_admin", "content_admin", "users_admin", "stats_admin", "moderator", "user"];
  var ADMIN_ROLES = ["super_admin", "content_admin", "users_admin", "stats_admin", "moderator", "admin"];
  function isAdminRole(role) { return ADMIN_ROLES.indexOf(role) > -1; }
  function hasPermission(user, perm) {
    if (!user || !perm) return false;
    if (user.role === "super_admin" || user.role === "admin") return true;
    var list = user.permissions;
    if (!Array.isArray(list)) return false;
    return list.some(function (x) {
      x = String(x);
      return x === "*" || x === perm ||
        x.indexOf(perm + "_") === 0 || x.indexOf(perm + ":") === 0 ||
        x.indexOf(perm + ".") === 0;
    });
  }

  function logout(redirectTo) {
    var done = function () {
      clearSession();
      if (redirectTo !== false) window.location.href = redirectTo || "login.html";
    };
    if (!getToken()) { done(); return Promise.resolve(); }
    return api("/api/logout", { method: "POST", body: {} }).then(done, done);
  }

  /* تسجيل الدخول بجوجل (Google Identity Services):
     الزر الرسمي من Google، والخادم يتحقق من ID token بنفسه.
     renderGoogleButton(el, {text, onSuccess(data), onNeedsTotp(credential), onError(err)}) */
  var GOOGLE_CLIENT_ID =
    "678806584588-r6lhccv71gsg26ia27rds8gelo6neiec.apps.googleusercontent.com";
  function googleLogin(credential, totpCode) {
    var body = { credential: credential };
    if (totpCode) body.totpCode = totpCode;
    return api("/api/google-login", { method: "POST", auth: false, body: body });
  }
  function renderGoogleButton(el, opts) {
    opts = opts || {};
    if (!el) return;
    var tries = 0;
    var timer = setInterval(function () {
      tries++;
      if (window.google && window.google.accounts && window.google.accounts.id) {
        clearInterval(timer);
        try {
          window.google.accounts.id.initialize({
            client_id: GOOGLE_CLIENT_ID,
            ux_mode: "popup",
            auto_select: false,
            callback: function (resp) {
              var credential = resp && resp.credential;
              if (!credential) {
                if (opts.onError) opts.onError(new Error("no-credential"));
                return;
              }
              googleLogin(credential).then(function (data) {
                if (opts.onSuccess) opts.onSuccess(data);
              }).catch(function (err) {
                if (err && err.data && err.data.needsTotp && opts.onNeedsTotp) {
                  opts.onNeedsTotp(credential);
                } else if (opts.onError) opts.onError(err);
              });
            }
          });
          window.google.accounts.id.renderButton(el, {
            theme: "outline", size: "large", shape: "rectangular",
            text: opts.text || "signin_with", locale: "ar",
            width: Math.min(Math.max(el.clientWidth || 320, 240), 400)
          });
        } catch (e) {
          if (opts.onError) opts.onError(e);
        }
      } else if (tries > 75) { /* ~15 ثانية */
        clearInterval(timer);
        if (opts.onError) opts.onError(new Error("gis-load-failed"));
      }
    }, 200);
  }

  window.IQAuth = {
    API_BASE: API_BASE,
    api: api,
    esc: esc,
    num: num,
    getToken: getToken,
    getUser: getUser,
    saveSession: saveSession,
    clearSession: clearSession,
    sessionFrom: sessionFrom,
    userFrom: userFrom,
    errorText: errorText,
    logout: logout,
    ROLES: ROLES,
    ADMIN_ROLES: ADMIN_ROLES,
    isAdminRole: isAdminRole,
    hasPermission: hasPermission,
    GOOGLE_CLIENT_ID: GOOGLE_CLIENT_ID,
    googleLogin: googleLogin,
    renderGoogleButton: renderGoogleButton
  };
})();
