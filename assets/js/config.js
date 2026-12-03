/* Configuração central das páginas da Dom Royale.
   Trocar números/links aqui — não precisa mexer nas páginas. */
window.DR_CONFIG = {
  // Pixel da Meta (o mesmo que o WordPress usava via PixelYourSite)
  pixelId: "2285217204860503",

  // Para onde vão os dados do formulário da home (POST JSON).
  // Ex.: webhook do n8n. Vazio = só redireciona pro /whatsapp/ sem salvar o lead.
  // Webhook do n8n da Virgo: grava na aba "Leads LP" da planilha Leads Dom Royale.
  leadWebhookUrl: "https://webhook.virgomarketingeia.com.br/webhook/dom-royale-lp-lead",

  // Página de obrigado após o formulário
  thankYouPath: "/whatsapp/",

  whatsapp: {
    // Botão da página de obrigado (/whatsapp/) — atendimento atacado
    atacado: {
      number: "5581992777738",
      text: "Olá, preenchi o formulário e gostaria de atendimento para compras no atacado."
    },
    // Botão "LOJA - VAREJO" da /bio/
    varejo: {
      number: "5581981010825",
      text: "Olá! Vi a loja e gostaria de saber mais sobre os produtos disponíveis?"
    }
  }
};

window.DR_waLink = function (key) {
  var c = window.DR_CONFIG.whatsapp[key];
  return "https://wa.me/" + c.number + "?text=" + encodeURIComponent(c.text);
};
