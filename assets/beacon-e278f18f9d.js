(function () {
  "use strict";
  try {
    var BASE = "https://islamalqaisar-stats.es349711.workers.dev";
    var lastPath = "";
    var timer = null;
    var currentId = null;
    var startedAt = 0;
    var maxScroll = 0;
    var clickCount = 0;

    function scrollPct() {
      try {
        var doc = document.documentElement;
        var max = Math.max(doc.scrollHeight, document.body ? document.body.scrollHeight : 0)
          - window.innerHeight;
        if (max <= 0) return 100;
        var y = window.scrollY || doc.scrollTop || 0;
        return Math.max(0, Math.min(100, Math.round((y / max) * 100)));
      } catch (e) { return 0; }
    }

    window.addEventListener("scroll", function () {
      try {
        var pct = scrollPct();
        if (pct > maxScroll) maxScroll = pct;
      } catch (e) {}
    }, { passive: true });

    document.addEventListener("click", function () {
      try { clickCount++; } catch (e) {}
    }, true);

    function currentPath() {
      return location.pathname + location.hash;
    }

    // Report how long the current page/tool was open. sendBeacon with a
    // text/plain body avoids a CORS preflight; the worker parses the JSON
    // regardless of Content-Type.
    function sendLeave() {
      try {
        if (!currentId || !startedAt) return;
        var duration = Math.round((Date.now() - startedAt) / 1000);
        var payload = JSON.stringify({
          id: currentId,
          duration: duration,
          scroll: Math.max(maxScroll, scrollPct()),
          clicks: clickCount
        });
        if (navigator.sendBeacon) {
          navigator.sendBeacon(BASE + "/leave", new Blob([payload], { type: "text/plain" }));
        } else {
          fetch(BASE + "/leave", {
            method: "POST",
            headers: { "Content-Type": "text/plain" },
            body: payload,
            keepalive: true
          }).catch(function () {});
        }
      } catch (e) { /* never break the page */ }
    }

    function send() {
      try {
        var path = currentPath();
        if (path === lastPath) return;
        // Close out the previous page/tool before starting the new one
        sendLeave();
        lastPath = path;
        currentId = null;
        startedAt = Date.now();
        maxScroll = scrollPct();
        clickCount = 0;
        var params = new URLSearchParams(location.search);
        var conn = navigator.connection || {};
        var tz = "";
        try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) {}
        var hitHeaders = { "Content-Type": "application/json" };
        try {
          var iqTok = localStorage.getItem("iq_token") || sessionStorage.getItem("iq_token");
          if (iqTok) hitHeaders["Authorization"] = "Bearer " + iqTok;
        } catch (e) {}
        fetch(BASE + "/hit", {
          method: "POST",
          headers: hitHeaders,
          body: JSON.stringify({
            path: path,
            ref: document.referrer || "",
            screen: window.innerWidth + "x" + window.innerHeight,
            lang: navigator.language || "",
            visitor_tz: tz,
            net_type: conn.effectiveType || conn.type || "",
            utm_source: params.get("utm_source") || "",
            utm_medium: params.get("utm_medium") || "",
            utm_campaign: params.get("utm_campaign") || "",
            tool: ((/#tool=([a-z0-9]+)/.exec(location.hash || "") || [])[1] || "")
          }),
          keepalive: true
        }).then(function (res) { return res.json(); })
          .then(function (data) {
            // Only adopt the id if this is still the page being viewed
            if (data && data.id && currentPath() === path) currentId = data.id;
          })
          .catch(function () {});
      } catch (e) { /* never break the page */ }
    }

    // Initial page view
    send();

    // Tool opens change the hash (e.g. #tool=...) — count each distinct one, debounced
    window.addEventListener("hashchange", function () {
      try {
        if (!location.hash) return;
        clearTimeout(timer);
        timer = setTimeout(send, 600);
      } catch (e) {}
    });

    // Leaving the page / switching tab: record the stay duration
    window.addEventListener("pagehide", sendLeave);
    document.addEventListener("visibilitychange", function () {
      try {
        if (document.visibilityState === "hidden") sendLeave();
      } catch (e) {}
    });
  } catch (e) { /* never break the page */ }
})();
