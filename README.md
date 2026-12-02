# Dom Royale — páginas (Vercel)

Site estático que substitui as páginas do WordPress/Elementor de domroyaleatacado.com.br.

| Rota | Página |
|---|---|
| `/` | LP "Seja um Parceiro Revendedor" (formulário → `/whatsapp/`) |
| `/bio/` | Link da bio: botões Varejo (WhatsApp) e Atacado (→ `/`) |
| `/whatsapp/` | Obrigado + botão do WhatsApp do atacado (dispara `Lead` no Pixel) |
| `/atacado` | Redireciona 301 para `/` (igual ao WordPress) |

## Configuração

Tudo em `assets/js/config.js`:

- `pixelId`: Pixel da Meta (2285217204860503).
- `leadWebhookUrl`: URL que recebe o formulário (POST JSON, ex.: webhook do n8n). **Vazio = o lead não é salvo**, só redireciona.
- `whatsapp.atacado` / `whatsapp.varejo`: números e mensagens dos botões.

Payload enviado ao webhook: `nome, email, whatsapp, cidade, instagram, cnpj, origem, pagina, referrer, enviado_em, utms{...}`.

## Rodar local

```bash
npx serve .        # ou: python -m http.server 8080
```

## Deploy

Projeto Vercel sem build (Framework Preset: Other, sem build command, output na raiz). Depois apontar o domínio domroyaleatacado.com.br para o projeto.
