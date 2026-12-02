/* Meta Pixel + guarda de UTMs.
   Uso na página: <script src="/assets/js/tracking.js" data-events="Lead"></script>
   PageView sempre dispara; data-events adiciona eventos extras (separados por vírgula). */
(function () {
  var cfg = window.DR_CONFIG || {};
  var script = document.currentScript;
  var extraEvents = (script && script.getAttribute("data-events") || "")
    .split(",").map(function (s) { return s.trim(); }).filter(Boolean);

  /* ---- UTMs / fbclid: guarda a primeira origem por 7 dias ---- */
  var KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "utm_id", "fbclid", "gclid"];
  try {
    var params = new URLSearchParams(location.search);
    var found = {};
    KEYS.forEach(function (k) { if (params.get(k)) found[k] = params.get(k); });
    if (Object.keys(found).length) {
      found._landing = location.pathname;
      found._ts = Date.now();
      localStorage.setItem("dr_utms", JSON.stringify(found));
    }
  } catch (e) {}

  window.DR_getUtms = function () {
    try {
      var u = JSON.parse(localStorage.getItem("dr_utms") || "null");
      if (u && Date.now() - u._ts < 7 * 864e5) return u;
    } catch (e) {}
    return {};
  };

  /* ---- Advanced matching com os dados do formulário (se houver) ---- */
  var matching = {};
  try {
    var lead = JSON.parse(localStorage.getItem("dr_lead") || "null");
    if (lead && Date.now() - lead.ts < 7 * 864e5) {
      if (lead.email) matching.em = String(lead.email).trim().toLowerCase();
      if (lead.whatsapp) {
        var ph = String(lead.whatsapp).replace(/\D/g, "");
        if (ph && ph.indexOf("55") !== 0) ph = "55" + ph;
        matching.ph = ph;
      }
      if (lead.nome) matching.fn = String(lead.nome).trim().split(/\s+/)[0].toLowerCase();
    }
  } catch (e) {}

  // Não dispara o Pixel em ambiente local (evita PageView/Lead falso no cliente). Forçar com ?px=1
  var isLocal = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  if (!cfg.pixelId || (isLocal && !/[?&]px=1/.test(location.search))) return;

  /* ---- Snippet oficial do Meta Pixel ---- */
  !function (f, b, e, v, n, t, s) {
    if (f.fbq) return; n = f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    };
    if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0";
    n.queue = []; t = b.createElement(e); t.async = !0;
    t.src = v; s = b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t, s);
  }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");

  fbq("init", cfg.pixelId, matching);
  fbq("track", "PageView");
  extraEvents.forEach(function (ev) { fbq("track", ev); });
})();
