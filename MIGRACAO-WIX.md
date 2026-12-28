# Guia de Migração: Wix → Cloudflare Pages (`ortodontiabenedecti.com.br`)

> **Objetivo:** publicar a nova One Page estática da **Ortodontia Benedecti** (Astro 5 + Tailwind v4) gratuitamente no **Cloudflare Pages**, preservar integralmente a autoridade de SEO do domínio com redirecionamentos **301** e **não interromper eventuais e-mails corporativos** vinculados ao domínio.
>
> **Última revisão:** 28/12/2026

---

## Visão Geral da Arquitetura de Produção

| Item | Configuração |
| :--- | :--- |
| URL canônica | `https://www.ortodontiabenedecti.com.br/` |
| Redirecionamento apex | `https://ortodontiabenedecti.com.br/*` → `https://www.ortodontiabenedecti.com.br/$1` (**301**) |
| Hospedagem | **Cloudflare Pages** (plano Free — SSL automático, CDN global e banda ilimitada) |
| Framework | **Astro 5** (saída 100% estática em `dist/`) |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Versão de Node.js | `20` ou `22` (variável `NODE_VERSION=22`) |
| Redirecionamentos 301 legados | `public/_redirects` (copiado automaticamente para `dist/_redirects`) |
| Headers de segurança e cache | `public/_headers` (copiado automaticamente para `dist/_headers`) |

---

## Etapa 1 — Deploy Gratuito no Cloudflare Pages

Você pode publicar o site de duas formas: **via GitHub (recomendada)** ou **via upload direto (`wrangler` / painel)**.

### Opção A — GitHub + Deploy Contínuo (Recomendada)

1. Crie um repositório privado (ou público) no GitHub com o conteúdo da pasta `ortodontia-benedecti/` (verifique que `node_modules/`, `.astro/` e `dist/` estão no `.gitignore`).
2. Acesse o [painel da Cloudflare](https://dash.cloudflare.com/) e vá em **Workers & Pages → Create → Pages → Connect to Git**.
3. Selecione o repositório `ortodontia-benedecti` e configure:
   - **Production branch:** `main`
   - **Framework preset:** `Astro`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Em **Environment variables**, adicione:
   - `NODE_VERSION` = `22`
   - *(Opcional)* `PUBLIC_WEB3FORMS_KEY` = chave gratuita obtida em [web3forms.com](https://web3forms.com/), caso deseje que o formulário de contato também entregue mensagens por e-mail além do handoff formatado para o WhatsApp `(13) 99157-5748`. Sem essa variável, o formulário funciona 100% no cliente direcionando a mensagem estruturada direto para o WhatsApp.
5. Clique em **Save and Deploy**. Em cerca de 1 minuto o site estará ativo em uma URL temporária `https://<projeto>.pages.dev` para conferência antes da virada de DNS.

### Opção B — Upload Direto (sem GitHub)

Se preferir publicar diretamente a pasta `dist/` compilada:

```bash
# Dentro de /home/antigravity/ortodontia-benedecti
npm run build
npx wrangler pages deploy dist --project-name=ortodontia-benedecti
```

Ou pelo painel: **Workers & Pages → Create → Pages → Upload assets**, selecionando a pasta `dist/` gerada pelo `npm run build`.

> [!NOTE]
> Mesmo no upload direto, os arquivos `dist/_redirects` e `dist/_headers` são reconhecidos automaticamente pela rede Cloudflare Pages. **Atenção:** não publique pastas fora de `dist/` (como `docs/` ou `src/`).

---

## Etapa 2 — Apontamento do Domínio (`ortodontiabenedecti.com.br`) e Migração de DNS

> [!CAUTION]
> **ALERTA CRÍTICO — NÃO DERRUBE SEUS E-MAILS PROFISSIONAIS**
>
> Antes de alterar qualquer servidor DNS (nameservers) no **Registro.br** ou desativar o plano do **Wix**, **exporte/fotografe TODOS os registros DNS atuais** (tanto no painel do Wix quanto no Registro.br, se houver).
> Se o domínio possuir caixas postais (ex.: Google Workspace, Microsoft 365, Zoho, Locaweb, UOL Host ou e-mail do próprio Wix), **a ausência dos registros `MX`, `TXT` (`SPF`, `DKIM`, `DMARC`) ou subdomínios de e-mail fará os e-mails pararem imediatamente**.

### 2.1 Inventário de Registros DNS a Preservar vs. Substituir

| Tipo de Registro | Nome / Host | Ação na Migração para Cloudflare | Motivo |
| :--- | :--- | :--- | :--- |
| **`MX`** | `@` (raiz) | **PRESERVAR IDÊNTICO** (mesma prioridade e destino) | Entrega de e-mails recebidos em `@ortodontiabenedecti.com.br`. |
| **`TXT` (SPF)** | `@` | **PRESERVAR IDÊNTICO** (`v=spf1 ...`) | Evita que e-mails enviados caiam em spam ou sejam rejeitados. |
| **`TXT` (DKIM)** | ex.: `google._domainkey`, `selector1._domainkey`, `default._domainkey` | **PRESERVAR IDÊNTICO** | Assinatura criptográfica de autenticidade do e-mail. |
| **`TXT` (DMARC)** | `_dmarc` | **PRESERVAR IDÊNTICO** (`v=DMARC1; ...`) | Política contra falsificação (*spoofing*) de domínio. |
| **`TXT` (Verificação)** | `@` (ex.: `google-site-verification=...`) | **PRESERVAR IDÊNTICO** | Mantém verificação de propriedade no Google Search Console / Workspace. |
| **`CNAME` / `A` de E-mail** | `mail`, `webmail`, `smtp`, `imap`, `pop`, `autodiscover` | **PRESERVAR** (proxy **DNS only / nuvem cinza**) | Clientes de e-mail (Outlook, Apple Mail, webmail) não funcionam atrás de proxy HTTP. |
| **`A` / `CNAME` do Site (Wix)** | `@` e `www` | **SUBSTITUIR** pelos domínios do Cloudflare Pages | Aponta o site antigo do Wix para a nova One Page estática. |

### 2.2 Passo a Passo Seguro (Sem Tempo Fora do Ar)

1. **Auditar DNS atual:**
   - Acesse o painel do **Wix → Domínios → `ortodontiabenedecti.com.br` → Gerenciar registros DNS** (e também o **Registro.br** para confirmar quem controla os nameservers atuais).
   - Anote/exporte **todos** os registros da tabela acima (em especial `MX`, `TXT` e subdomínios de e-mail).
   - Você também pode consultar via terminal antes de alterar:
     ```bash
     dig +short NS ortodontiabenedecti.com.br
     dig +short MX ortodontiabenedecti.com.br
     dig +short TXT ortodontiabenedecti.com.br
     dig +short TXT _dmarc.ortodontiabenedecti.com.br
     ```
2. **Adicionar a zona na Cloudflare (plano Free):**
   - No painel da Cloudflare, clique em **Add a site**, informe `ortodontiabenedecti.com.br` e escolha o plano **Free**.
   - Revise os registros importados automaticamente e **cadastre manualmente qualquer `MX`, `TXT` (`SPF`/`DKIM`/`DMARC`) ou `CNAME`/`A` de e-mail que não tenha sido importado**. Deixe registros de e-mail como **DNS only (nuvem cinza)**.
3. **Conectar o domínio ao projeto Cloudflare Pages:**
   - Em **Workers & Pages → `ortodontia-benedecti` → Custom domains → Set up a custom domain**:
     - Adicione **`www.ortodontiabenedecti.com.br`** (URL canônica principal).
     - Adicione **`ortodontiabenedecti.com.br`** (domínio apex).
   - A Cloudflare criará automaticamente os registros `CNAME` correspondentes para o projeto Pages e emitirá o certificado SSL/TLS.
4. **Configurar redirecionamento Apex → `www` (preservação canônica):**
   - A One Page declara `<link rel="canonical" href="https://www.ortodontiabenedecti.com.br/" />`.
   - Na zona `ortodontiabenedecti.com.br`, acesse **Rules → Redirect Rules → Create rule**:
     - **Rule name:** `Redirect apex to www`
     - **When incoming requests match:** Custom filter expression → `Hostname` `equals` `ortodontiabenedecti.com.br`
     - **Then URL redirect:** Dynamic → Expression: `concat("https://www.ortodontiabenedecti.com.br", http.request.uri.path)`
     - **Status code:** `301` · Marque **Preserve query string**.
5. **Trocar os Nameservers no Registro.br:**
   - Copie os 2 nameservers exibidos pela Cloudflare (ex.: `algo.ns.cloudflare.com`).
   - Acesse [registro.br](https://registro.br/), selecione `ortodontiabenedecti.com.br` → **Alterar servidores DNS** e cole os 2 nameservers da Cloudflare. Salve.
   - A propagação global costuma levar de **15 minutos a algumas horas** (até 24h–48h em casos isolados).
6. **Ajustar SSL/TLS e HTTPS na Cloudflare:**
   - Em **SSL/TLS → Overview**, selecione **`Full (strict)`**.
   - Em **SSL/TLS → Edge Certificates**, ative **Always Use HTTPS** e **Automatic HTTPS Rewrites**.
   - Somente **após confirmar tudo estável por alguns dias**, avalie habilitar **HSTS** com cautela (não ative `preload` antes de validar todos os subdomínios).
7. **Pausa / Cancelamento do Wix (somente após validação!):**
   - Mantenha a assinatura do Wix ativa por **7 a 14 dias** até confirmar que:
     - `https://www.ortodontiabenedecti.com.br/` abre a nova página em redes diferentes (Wi-Fi e 4G);
     - E-mails recebidos e enviados continuam funcionando sem erros;
     - Nenhum e-mail pago está hospedado exclusivamente dentro da conta Wix (caso haja Google Workspace contratado via Wix, transfira a cobrança antes de cancelar).
   - Só então desative a renovação automática do plano de site do Wix.

---

## Etapa 3 — Checklist Pós-Migração

### 3.1 Validação de Redirecionamentos 301 com `curl -I`

Execute no terminal após a propagação do DNS (substituindo se quiser testar em `.pages.dev` antes da virada):

```bash
DOMAIN="https://www.ortodontiabenedecti.com.br"

for path in \
  /ortodontistas \
  /douglas-benedecti \
  /guilherme-benedecti \
  /especialidades \
  /ortodontia \
  /tipos-de-aparelhos \
  /invisalign-aparelho-transparente \
  /colagem-indireta-1 \
  /casos-antes-e-depois \
  /atm-e-dor-orofacial \
  /ronco-e-apneia \
  /teste-dores-atm \
  /teste-disturbio-sono \
  /perguntas-mais-comuns \
  /faqs-ortodontia \
  /perguntas-dores-faciais \
  /faqs-ronco-e-apnia \
  /contato \
  /obrigado \
  /blog \
  /single-post/2014/10/28/porque-usar-um-aparelho-transparente \
  /blog/archive/2014/10 \
  /blog/hashtags/dicas \
  /pages-sitemap.xml \
  /blog-posts-sitemap.xml \
  /blog-categories-sitemap.xml; do
  echo "=== $path ==="
  curl -sS -I "$DOMAIN$path" | grep -iE '^(HTTP/|location:)'
done

# Verificar redirecionamento apex -> www
curl -sS -I "https://ortodontiabenedecti.com.br/douglas-benedecti" | grep -iE '^(HTTP/|location:)'
```

**Resultado esperado:** `HTTP/2 301` com `location:` apontando para `/#sobre`, `/#tratamentos`, `/#clinica`, `/#duvidas`, `/#contato` ou `/sitemap.xml` (nunca `404` nem loop em `/`).

### 3.2 Conferência de Arquivos de Descoberta (SEO & GEO) e Headers

```bash
for file in / /sitemap.xml /robots.txt /llms.txt /og-cover.png /favicon.svg; do
  echo "=== $file ==="
  curl -sS -I "https://www.ortodontiabenedecti.com.br$file" | grep -iE '^(HTTP/|content-type:|cache-control:|x-content-type-options:|x-frame-options:)'
done
```

- [ ] `/llms.txt` retorna `200`, `text/plain; charset=utf-8` e `max-age=3600`.
- [ ] `/robots.txt` retorna `200`, `text/plain; charset=utf-8` e lista `Sitemap: https://www.ortodontiabenedecti.com.br/sitemap.xml`.
- [ ] `/sitemap.xml` retorna `200`, `application/xml; charset=utf-8` contendo apenas a URL canônica `/`.
- [ ] `/_astro/*` retorna `cache-control: public, max-age=31536000, immutable`.
- [ ] `/` retorna `x-content-type-options: nosniff`, `x-frame-options: DENY`, `referrer-policy: strict-origin-when-cross-origin` e `permissions-policy: camera=(), microphone=(), geolocation=()`.

### 3.3 Google Search Console & Bing Webmaster Tools

- [ ] Acesse o **Google Search Console** na propriedade `https://www.ortodontiabenedecti.com.br/` (ou propriedade de domínio `ortodontiabenedecti.com.br`).
- [ ] Em **Sitemaps**:
  - **Adicione:** `https://www.ortodontiabenedecti.com.br/sitemap.xml`.
  - **Remova os 3 sitemaps antigos do Wix:** `pages-sitemap.xml`, `blog-posts-sitemap.xml` e `blog-categories-sitemap.xml`.
- [ ] Use **Inspeção de URL** em `https://www.ortodontiabenedecti.com.br/` e clique em **Solicitar indexação**.
- [ ] Nas semanas seguintes, acompanhe **Indexação → Páginas** para confirmar que as antigas URLs do Wix estão sendo consolidadas como redirecionamentos permanentes (301) sem erros 404.
- [ ] Submeta também `sitemap.xml` no [Bing Webmaster Tools](https://www.bing.com/webmasters) e teste compartilhamento no WhatsApp / LinkedIn para validar `og-cover.png`.
- [ ] Valide a URL pública em [validator.schema.org](https://validator.schema.org/) e [search.google.com/test/rich-results](https://search.google.com/test/rich-results).

### 3.4 Perfil da Empresa no Google & Confirmações Pendentes com a Clínica

Aproveite a atualização do link do site no **Perfil da Empresa no Google** (`Clínica de Odontologia Benedecti`, `Av. Conselheiro Nébias, 580, cj. 21 — Boqueirão, Santos - SP`) para conferir e confirmar estas **lacunas identificadas na migração**:

- [ ] **Link do website no Google Perfil:** apontar exatamente para `https://www.ortodontiabenedecti.com.br/`.
- [ ] **Horário oficial de atendimento:** o Google registra **segunda a sexta, das 9h às 18h** (fechado sáb/dom), enquanto `/contato` no Wix legado registrava `2a à 6a das 8am às 12am / 14h às 18h` (provável erro de digitação em `"12am"`). Confirmar se há intervalo de almoço ou horário oficial distinto e atualizar `src/data/clinicContent.ts` se necessário.
- [ ] **Registro PJ (EPAO / CL) e Responsável Técnico:** confirmar se a clínica possui número de inscrição de Pessoa Jurídica no CRO-SP (EPAO/CL) e formalizar o **Dr. Douglas Benedecti (`CRO-SP 22.747`)** como Responsável Técnico (nenhum número EPAO foi inventado).
- [ ] **CEP oficial do conjunto 21:** confirmar **`11045-002`** (o JSON-LD legado do Wix listava incorretamente `11045-000` e o bairro `Paquetá`, já corrigido para `Boqueirão`).
- [ ] **E-mail institucional:** confirmar se há um e-mail oficial de atendimento para exibição pública e inclusão no Schema/formulário.
- [ ] **Titulação atual do Dr. Guilherme Maluf Palei Benedecti (`CRO-SP 94.804`):** no Wix havia divergência entre "Mestrado em Odontologia" no resumo e "mestrando na cadeira de Bio Odontologia na UNIB/SP" no texto corrido — confirmar titulação concluída para atualizar currículo no site, `seoSchema.ts` e `llms.txt`.
- [ ] **Redes sociais ativas:** confirmar se existem perfis ativos no Instagram e/ou Facebook (o Wix citava apenas IDs antigos sem link ativo; hoje apenas o canal oficial do YouTube `@benedecti` está listado).
- [ ] **Retratos profissionais (melhoria futura opcional):** os retratos reais atuais têm `505×673` (Dr. Douglas) e `316×422` (Dr. Guilherme) com fundos distintos; uma sessão fotográfica editorial unificada em alta resolução elevará ainda mais a coerência visual da seção Corpo Clínico.
- [ ] **Sincronização da nota Google:** manter `5,0 / 5,0 (34 avaliações)` atualizado periodicamente em `src/data/clinicContent.ts`.

---

## Como Atualizar Conteúdo ou Reverter o Cache

- **Deploy contínuo (GitHub):** qualquer `git push` na branch `main` dispara rebuild automático no Cloudflare Pages.
- **Limpar cache de imagens estáticas sem hash** (ex.: caso substitua `public/og-cover.png` ou `public/favicon.svg`): no painel Cloudflare, acesse **Caching → Configuration → Purge Cache → Custom Purge** e informe a URL exata do arquivo.
- **Arquivos em `/_astro/*`** possuem hash único gerado pelo Astro a cada build e **nunca** precisam de purge manual.
