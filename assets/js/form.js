/* Formulário "Seja um Parceiro Revendedor" — valida, envia pro webhook (se configurado)
   e redireciona pra página de obrigado (/whatsapp/), igual ao fluxo do WordPress. */
(function () {
  var form = document.getElementById("lead-form");
  if (!form) return;
  var cfg = window.DR_CONFIG || {};
  var msg = form.querySelector(".form-msg");
  var btn = form.querySelector("button[type=submit]");

  var tel = form.elements.whatsapp;
  tel.addEventListener("input", function () {
    // deixa só dígitos, espaço, parênteses, + e hífen
    tel.value = tel.value.replace(/[^\d()+\-\s]/g, "");
  });

  function setError(text, field) {
    msg.textContent = text || "";
    Array.prototype.forEach.call(form.elements, function (el) { el.removeAttribute("aria-invalid"); });
    if (field) { field.setAttribute("aria-invalid", "true"); field.focus(); }
  }

  function validate(d) {
    var digits = d.whatsapp.replace(/\D/g, "");
    if (digits.indexOf("55") === 0 && digits.length > 11) digits = digits.slice(2);
    if (digits.length < 10 || digits.length > 11) {
      return ["Confira o WhatsApp: DDD + número (ex.: 81912345678).", form.elements.whatsapp];
    }
    var cnpj = d.cnpj.replace(/\D/g, "");
    if (cnpj.length !== 14) {
      return ["O CNPJ precisa ter 14 números.", form.elements.cnpj];
    }
    return null;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!form.reportValidity()) return;

    var d = {};
    ["nome", "email", "whatsapp", "cidade", "instagram", "cnpj"].forEach(function (k) {
      d[k] = form.elements[k].value.trim();
    });

    var err = validate(d);
    if (err) { setError(err[0], err[1]); return; }
    setError("");

    btn.disabled = true;
    btn.querySelector(".btn-text").textContent = "ENVIANDO…";

    try { localStorage.setItem("dr_lead", JSON.stringify(Object.assign({ ts: Date.now() }, d))); } catch (x) {}

    var payload = Object.assign({}, d, {
      origem: "LP Parceiro Revendedor",
      pagina: location.href,
      referrer: document.referrer || "",
      enviado_em: new Date().toISOString(),
      utms: window.DR_getUtms ? window.DR_getUtms() : {}
    });

    var go = function () { location.href = cfg.thankYouPath || "/whatsapp/"; };

    if (!cfg.leadWebhookUrl) { go(); return; }

    // keepalive garante o envio mesmo com o redirect; timeout evita travar o lead
    var done = false;
    var finish = function () { if (!done) { done = true; go(); } };
    setTimeout(finish, 2500);
    fetch(cfg.leadWebhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      keepalive: true
    }).then(finish, finish);
  });
})();
