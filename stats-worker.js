// islamalqaisar-stats — private visit counter for islamalqaisar.live
// Separate Cloudflare Worker with a D1 binding named DB.
// Secrets (set in Cloudflare, never in code): ADMIN_HASH, ADMIN_SALT, VISITOR_SALT
// ADMIN_HASH = SHA-256 hex of (ADMIN_SALT + admin password)

const ALLOWED_ORIGINS = [
  "https://islamalqaisar.live",
  "https://www.islamalqaisar.live",
];

function corsHeaders(request) {
  const origin = request.headers.get("Origin") || "";
  const allowed = ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0];
  return {
    "Access-Control-Allow-Origin": allowed,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, x-admin-pass",
    "Vary": "Origin",
  };
}

function originAllowed(request) {
  const origin = request.headers.get("Origin");
  // No Origin header (e.g. curl health checks) is allowed through;
  // /api/stats is still password-protected and /hit records nothing sensitive.
  if (!origin) return true;
  return ALLOWED_ORIGINS.includes(origin);
}

async function sha256Hex(text) {
  const data = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function timingSafeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

// Current calendar day in Africa/Cairo as YYYY-MM-DD
function cairoDay(date = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Cairo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

// Day string N days before a YYYY-MM-DD day (pure calendar arithmetic)
function dayMinus(day, n) {
  const [y, m, d] = day.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d - n));
  return dt.toISOString().slice(0, 10);
}

const NEW_COLUMNS = [
  ["city", "TEXT NOT NULL DEFAULT ''"],
  ["region", "TEXT NOT NULL DEFAULT ''"],
  ["timezone", "TEXT NOT NULL DEFAULT ''"],
  ["browser", "TEXT NOT NULL DEFAULT ''"],
  ["os", "TEXT NOT NULL DEFAULT ''"],
  ["lang", "TEXT NOT NULL DEFAULT ''"],
  ["screen", "TEXT NOT NULL DEFAULT ''"],
  ["duration_sec", "INTEGER"],
  ["isp", "TEXT NOT NULL DEFAULT ''"],
  ["visitor_tz", "TEXT NOT NULL DEFAULT ''"],
  ["net_type", "TEXT NOT NULL DEFAULT ''"],
  ["utm_source", "TEXT NOT NULL DEFAULT ''"],
  ["utm_medium", "TEXT NOT NULL DEFAULT ''"],
  ["utm_campaign", "TEXT NOT NULL DEFAULT ''"],
  ["ref_path", "TEXT NOT NULL DEFAULT ''"],
  ["scroll_pct", "INTEGER"],
  ["clicks", "INTEGER"],
];

let schemaReady = null;
function ensureSchema(env) {
  if (!schemaReady) {
    schemaReady = (async () => {
      await env.DB.prepare(
        `CREATE TABLE IF NOT EXISTS visits (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          ts INTEGER NOT NULL,
          day TEXT NOT NULL,
          country TEXT NOT NULL,
          path TEXT NOT NULL,
          ref TEXT NOT NULL,
          device TEXT NOT NULL,
          visitor TEXT NOT NULL,
          city TEXT NOT NULL DEFAULT '',
          region TEXT NOT NULL DEFAULT '',
          timezone TEXT NOT NULL DEFAULT '',
          browser TEXT NOT NULL DEFAULT '',
          os TEXT NOT NULL DEFAULT '',
          lang TEXT NOT NULL DEFAULT '',
          screen TEXT NOT NULL DEFAULT '',
          duration_sec INTEGER,
          isp TEXT NOT NULL DEFAULT '',
          visitor_tz TEXT NOT NULL DEFAULT '',
          net_type TEXT NOT NULL DEFAULT '',
          utm_source TEXT NOT NULL DEFAULT '',
          utm_medium TEXT NOT NULL DEFAULT '',
          utm_campaign TEXT NOT NULL DEFAULT '',
          ref_path TEXT NOT NULL DEFAULT '',
          scroll_pct INTEGER,
          clicks INTEGER
        )`
      ).run();
      // Upgrade an existing (pre-detail) table in place; duplicate-column
      // errors on already-upgraded tables are expected and ignored.
      for (const [name, type] of NEW_COLUMNS) {
        try {
          await env.DB.prepare(`ALTER TABLE visits ADD COLUMN ${name} ${type}`).run();
        } catch { /* column already exists */ }
      }
      await env.DB.prepare(`CREATE INDEX IF NOT EXISTS idx_visits_day ON visits(day)`).run();
      await env.DB.prepare(`CREATE INDEX IF NOT EXISTS idx_visits_country ON visits(country)`).run();
    })();
  }
  return schemaReady;
}

function cleanText(value, max) {
  return String(value || "").replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, max);
}

function parseBrowser(ua) {
  if (/samsungbrowser/.test(ua)) return "Samsung Internet";
  if (/opr\/|opera/.test(ua)) return "Opera";
  if (/edg\/|edge/.test(ua)) return "Edge";
  if (/firefox|fxios/.test(ua)) return "Firefox";
  if (/crios|chrome|chromium/.test(ua)) return "Chrome";
  if (/safari/.test(ua)) return "Safari";
  return "other";
}

function parseOs(ua) {
  if (/android/.test(ua)) return "Android";
  if (/iphone|ipad|ipod|ios/.test(ua)) return "iOS";
  if (/windows/.test(ua)) return "Windows";
  if (/mac os|macintosh/.test(ua)) return "macOS";
  if (/linux/.test(ua)) return "Linux";
  return "other";
}

function sanitizeScreen(value) {
  const m = String(value || "").match(/^(\d{2,5})x(\d{2,5})$/);
  return m ? `${m[1]}x${m[2]}` : "";
}

function sanitizeLang(bodyLang, request) {
  const fromBody = cleanText(bodyLang, 20);
  if (/^[a-zA-Z]{2,3}(-[a-zA-Z0-9]{2,8})*$/.test(fromBody)) return fromBody;
  const header = request.headers.get("Accept-Language") || "";
  const first = header.split(",")[0].split(";")[0].trim().slice(0, 20);
  return /^[a-zA-Z]{2,3}(-[a-zA-Z0-9]{2,8})*$/.test(first) ? first : "";
}

function sanitizeUtm(value) {
  return cleanText(value, 80).replace(/[^a-zA-Z0-9._~+\- ]/g, "");
}

function sanitizeNetType(value) {
  const v = cleanText(value, 20).toLowerCase();
  return ["slow-2g", "2g", "3g", "4g", "5g", "wifi", "ethernet", "cellular"].includes(v) ? v : "";
}

function sanitizeTimezone(value) {
  const v = cleanText(value, 60);
  return /^[A-Za-z_]+\/[A-Za-z_]+(\/[A-Za-z_]+)?$/.test(v) || v === "UTC" ? v : "";
}

// Referrer host + path only — query string (may carry tokens) is dropped.
function referrerPath(value) {
  try {
    const u = new URL(String(value || ""));
    const host = u.hostname.toLowerCase();
    if (host === "islamalqaisar.live" || host === "www.islamalqaisar.live") return "";
    return (host + u.pathname).slice(0, 200);
  } catch {
    return "";
  }
}

// Parse JSON body regardless of Content-Type (sendBeacon uses text/plain
// to avoid a CORS preflight on /leave).
async function readJsonBody(request) {
  try {
    const text = await request.text();
    if (!text) return {};
    const parsed = JSON.parse(text);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function cairoTime(ts) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Cairo",
    hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false,
  }).format(new Date(ts));
}

function sanitizePath(value) {
  let path = String(value || "/").replace(/[\u0000-\u001f\u007f]/g, "").trim();
  if (!path.startsWith("/")) path = "/" + path;
  return path.slice(0, 200);
}

function referrerHost(value) {
  try {
    const host = new URL(String(value || "")).hostname.toLowerCase();
    // Internal navigation is not a traffic source
    if (host === "islamalqaisar.live" || host === "www.islamalqaisar.live") return "";
    return host.slice(0, 100);
  } catch {
    return "";
  }
}

async function handleHit(request, env) {
  const cors = corsHeaders(request);
  if (!originAllowed(request)) return new Response(null, { status: 403, headers: cors });

  const ua = (request.headers.get("User-Agent") || "").toLowerCase();
  if (/(bot|crawler|spider|headless)/.test(ua)) {
    return new Response(null, { status: 204, headers: cors });
  }

  const body = await readJsonBody(request);

  const day = cairoDay();
  const country = String(request.cf?.country || "XX").toUpperCase().slice(0, 2) || "XX";
  const path = sanitizePath(body.path);
  const ref = referrerHost(body.ref);
  const device = /(mobile|android|iphone|ipad|ipod)/.test(ua) ? "mobile" : "desktop";
  const ip = request.headers.get("CF-Connecting-IP")
    || (request.headers.get("X-Forwarded-For") || "").split(",")[0].trim()
    || "unknown";
  // Stable pseudonymous visitor fingerprint (enables new-vs-returning
  // and per-visitor visit counts) — the raw IP is never stored.
  const visitor = (await sha256Hex(ip + (env.VISITOR_SALT || ""))).slice(0, 32);

  const city = cleanText(request.cf?.city, 80);
  const region = cleanText(request.cf?.region, 80);
  const timezone = cleanText(request.cf?.timezone, 60);
  const browser = parseBrowser(ua);
  const os = parseOs(ua);
  const lang = sanitizeLang(body.lang, request);
  const screen = sanitizeScreen(body.screen);
  const isp = cleanText(request.cf?.asOrganization, 100);
  const visitorTz = sanitizeTimezone(body.visitor_tz);
  const netType = sanitizeNetType(body.net_type);
  const utmSource = sanitizeUtm(body.utm_source);
  const utmMedium = sanitizeUtm(body.utm_medium);
  const utmCampaign = sanitizeUtm(body.utm_campaign);
  const refPath = referrerPath(body.ref);

  await ensureSchema(env);
  const result = await env.DB.prepare(
    `INSERT INTO visits (ts, day, country, path, ref, device, visitor,
       city, region, timezone, browser, os, lang, screen,
       isp, visitor_tz, net_type, utm_source, utm_medium, utm_campaign, ref_path)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).bind(Date.now(), day, country, path, ref, device, visitor,
    city, region, timezone, browser, os, lang, screen,
    isp, visitorTz, netType, utmSource, utmMedium, utmCampaign, refPath).run();

  const id = result?.meta?.last_row_id ?? null;
  return Response.json({ id }, { headers: { ...cors, "Cache-Control": "no-store" } });
}

async function handleLeave(request, env) {
  const cors = corsHeaders(request);
  if (!originAllowed(request)) return new Response(null, { status: 403, headers: cors });

  const body = await readJsonBody(request);
  const id = Number(body.id);
  const optInt = (value, cap) => {
    if (value == null || value === "") return null;
    const n = Math.round(Number(value));
    return Number.isFinite(n) && n >= 0 ? Math.min(n, cap) : null;
  };
  const duration = optInt(body.duration, 3600);
  const scroll = optInt(body.scroll, 100);
  const clicks = optInt(body.clicks, 10000);
  if (!Number.isInteger(id) || id <= 0 ||
      (duration === null && scroll === null && clicks === null)) {
    return new Response(null, { status: 400, headers: cors });
  }

  await ensureSchema(env);
  // Only ever grow the recorded values for that one visit row.
  await env.DB.prepare(
    `UPDATE visits SET
       duration_sec = CASE WHEN ? IS NULL THEN duration_sec
         WHEN duration_sec IS NULL OR duration_sec < ? THEN ? ELSE duration_sec END,
       scroll_pct = CASE WHEN ? IS NULL THEN scroll_pct
         WHEN scroll_pct IS NULL OR scroll_pct < ? THEN ? ELSE scroll_pct END,
       clicks = CASE WHEN ? IS NULL THEN clicks
         WHEN clicks IS NULL OR clicks < ? THEN ? ELSE clicks END
     WHERE id = ?`
  ).bind(duration, duration, duration,
         scroll, scroll, scroll,
         clicks, clicks, clicks, id).run();

  return new Response(null, { status: 204, headers: cors });
}

async function rangeTotals(env, fromDay, toDay) {
  const row = await env.DB.prepare(
    `SELECT COUNT(*) AS visits, COUNT(DISTINCT visitor) AS visitors
     FROM visits WHERE day >= ? AND day <= ?`
  ).bind(fromDay, toDay).first();
  return { visits: row?.visits || 0, visitors: row?.visitors || 0 };
}

async function grouped(env, column, fromDay, toDay, limit = 20, excludeEmpty = false) {
  // column is only ever one of our fixed literals below, never user input
  const { results } = await env.DB.prepare(
    `SELECT ${column} AS key, COUNT(*) AS visits, COUNT(DISTINCT visitor) AS visitors
     FROM visits WHERE day >= ? AND day <= ?${excludeEmpty ? ` AND ${column} != ''` : ""}
     GROUP BY ${column} ORDER BY visits DESC LIMIT ?`
  ).bind(fromDay, toDay, limit).all();
  return results || [];
}

async function handleStats(request, env) {
  const cors = corsHeaders(request);
  if (!originAllowed(request)) {
    return Response.json({ error: "forbidden origin" }, { status: 403, headers: cors });
  }
  const password = request.headers.get("x-admin-pass") || "";
  if (!password || !env.ADMIN_HASH || !env.ADMIN_SALT) {
    return Response.json({ error: "unauthorized" }, { status: 401, headers: cors });
  }
  const hash = await sha256Hex(env.ADMIN_SALT + password);
  if (!timingSafeEqual(hash, env.ADMIN_HASH)) {
    return Response.json({ error: "unauthorized" }, { status: 401, headers: cors });
  }

  await ensureSchema(env);
  const today = cairoDay();
  const from7 = dayMinus(today, 6);
  const from30 = dayMinus(today, 29);
  const from14 = dayMinus(today, 13);

  const [todayTotals, last7, last30, totalRow, dailyRows, byCountry, byPath, byRef, byDevice,
    recentRows, byCity, byBrowser, byOs, byIsp, newVsReturningRow, avgRow] =
    await Promise.all([
      rangeTotals(env, today, today),
      rangeTotals(env, from7, today),
      rangeTotals(env, from30, today),
      env.DB.prepare(
        `SELECT COUNT(*) AS visits, COUNT(DISTINCT visitor) AS visitors FROM visits`
      ).first(),
      env.DB.prepare(
        `SELECT day, COUNT(*) AS visits, COUNT(DISTINCT visitor) AS visitors
         FROM visits WHERE day >= ? AND day <= ? GROUP BY day ORDER BY day ASC`
      ).bind(from14, today).all(),
      grouped(env, "country", from30, today),
      grouped(env, "path", from30, today),
      grouped(env, "ref", from30, today),
      grouped(env, "device", from30, today, 5),
      env.DB.prepare(
        `SELECT id, ts, day, country, city, region, timezone, path, ref, ref_path, device,
                browser, os, lang, screen, duration_sec, isp, visitor_tz, net_type,
                utm_source, utm_medium, utm_campaign, scroll_pct, clicks,
                (SELECT COUNT(*) FROM visits v2 WHERE v2.visitor = visits.visitor)
                  AS visitor_visits,
                (SELECT COUNT(*) FROM visits v3
                  WHERE v3.visitor = visits.visitor AND v3.id <= visits.id)
                  AS visit_number_for_visitor,
                EXISTS (SELECT 1 FROM visits v4
                  WHERE v4.visitor = visits.visitor AND v4.day < visits.day)
                  AS is_returning
         FROM visits ORDER BY id DESC LIMIT 100`
      ).all(),
      grouped(env, "city", from30, today, 20, true),
      grouped(env, "browser", from30, today, 20, true),
      grouped(env, "os", from30, today, 20, true),
      grouped(env, "isp", from30, today, 20, true),
      env.DB.prepare(
        `SELECT
           SUM(CASE WHEN first_day >= ? THEN 1 ELSE 0 END) AS new_visitors,
           SUM(CASE WHEN first_day < ? THEN 1 ELSE 0 END) AS returning_visitors
         FROM (
           SELECT visitor, MIN(day) AS first_day FROM visits
           WHERE visitor IN (SELECT DISTINCT visitor FROM visits WHERE day >= ? AND day <= ?)
           GROUP BY visitor
         )`
      ).bind(from30, from30, from30, today).first(),
      env.DB.prepare(
        `SELECT AVG(duration_sec) AS avg_duration_sec, AVG(scroll_pct) AS avg_scroll_pct
         FROM visits WHERE day >= ? AND day <= ?`
      ).bind(from30, today).first(),
    ]);

  // Fill missing days with zeros so the chart always shows 14 bars
  const dailyMap = new Map((dailyRows.results || []).map((r) => [r.day, r]));
  const daily = [];
  for (let i = 13; i >= 0; i--) {
    const day = dayMinus(today, i);
    const row = dailyMap.get(day);
    daily.push({ day, visits: row?.visits || 0, visitors: row?.visitors || 0 });
  }

  const rename = (rows, keyName) =>
    rows.map((r) => ({ [keyName]: r.key, visits: r.visits, visitors: r.visitors }));

  return Response.json({
    today: todayTotals,
    last7,
    last30,
    total: { visits: totalRow?.visits || 0, visitors: totalRow?.visitors || 0 },
    daily,
    byCountry: rename(byCountry, "country"),
    byPath: rename(byPath, "path"),
    byRef: rename(byRef, "ref"),
    byDevice: rename(byDevice, "device"),
    byCity: rename(byCity, "city"),
    byBrowser: rename(byBrowser, "browser"),
    byOs: rename(byOs, "os"),
    byIsp: rename(byIsp, "isp"),
    newVsReturning: {
      new_visitors: newVsReturningRow?.new_visitors || 0,
      returning_visitors: newVsReturningRow?.returning_visitors || 0,
    },
    avg_duration_sec: avgRow?.avg_duration_sec != null
      ? Math.round(avgRow.avg_duration_sec) : null,
    avg_scroll_pct: avgRow?.avg_scroll_pct != null
      ? Math.round(avgRow.avg_scroll_pct) : null,
    recent: (recentRows.results || []).map((r) => ({
      id: r.id,
      ts: new Date(r.ts).toISOString(),
      day: r.day,
      time_cairo: cairoTime(r.ts),
      country: r.country,
      city: r.city || "",
      region: r.region || "",
      timezone: r.timezone || "",
      path: r.path,
      ref: r.ref || "",
      device: r.device,
      browser: r.browser || "",
      os: r.os || "",
      lang: r.lang || "",
      screen: r.screen || "",
      duration_sec: r.duration_sec ?? null,
      isp: r.isp || "",
      visitor_tz: r.visitor_tz || "",
      net_type: r.net_type || "",
      utm_source: r.utm_source || "",
      utm_medium: r.utm_medium || "",
      utm_campaign: r.utm_campaign || "",
      ref_path: r.ref_path || "",
      scroll_pct: r.scroll_pct ?? null,
      clicks: r.clicks ?? null,
      returning: !!r.is_returning,
      visitor_visits: r.visitor_visits || 1,
      visit_number_for_visitor: r.visit_number_for_visitor || 1,
    })),
  }, { headers: { ...cors, "Cache-Control": "no-store" } });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const cors = corsHeaders(request);

    if (request.method === "OPTIONS") return new Response(null, { headers: cors });

    try {
      if (url.pathname === "/" && request.method === "GET") {
        return new Response("ok", { headers: { ...cors, "Content-Type": "text/plain" } });
      }
      if (url.pathname === "/hit" && request.method === "POST") {
        return await handleHit(request, env);
      }
      if (url.pathname === "/leave" && request.method === "POST") {
        return await handleLeave(request, env);
      }
      if (url.pathname === "/api/stats" && request.method === "GET") {
        return await handleStats(request, env);
      }
      if (["/hit", "/leave", "/api/stats", "/"].includes(url.pathname)) {
        return new Response("Method not allowed", { status: 405, headers: cors });
      }
      return new Response("Not found", { status: 404, headers: cors });
    } catch (err) {
      return Response.json({ error: "server error" }, { status: 500, headers: cors });
    }
  },
};
