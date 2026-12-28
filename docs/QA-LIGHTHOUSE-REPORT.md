# Relatório de QA, Lighthouse, Infraestrutura Cloudflare Pages & Migração

> **Projeto:** Migração `https://www.ortodontiabenedecti.com.br/` → One Page Estática Boutique (Astro 5 + Tailwind v4)  
> **Data da auditoria:** 28/12/2026  
> **Ambiente de teste:** Servidor estático local Node.js na porta `4322` com compressão `gzip`, emulando integralmente `dist/_redirects` e `dist/_headers` (processo encerrado após a validação)  
> **Ferramentas:** Lighthouse CLI `13.9.1` (`/usr/bin/google-chrome --headless=new`) · Playwright (Python) em Chromium headless

---

## 1. Resumo Executivo

| Categoria (Lighthouse 13.9.1) | Mobile (v1) | Mobile (v2 — final) | Desktop (v1) | Desktop (v2 — final) | Meta |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Performance** | 97 | **100** | 100 | **100** | ≥ 95 |
| **Accessibility** | 97 | **100** | 97 | **100** | ≥ 95 |
| **Best Practices** | 100 | **100** | 100 | **100** | ≥ 95 |
| **SEO** | 100 | **100** | 100 | **100** | ≥ 95 |
| **Agentic Browsing** *(bônus LH 13)* | 67 | **100** | 67 | **100** | — |

- **Suíte E2E Chromium (Playwright):** **23/23 checks aprovados** (`0` erros de console, `0` erros de página, `0` requisições ≥ 400).
- **Redirecionamentos 301 (`public/_redirects`):** **58 regras** (`54` estáticas + `4` dinâmicas com splat, `0` duplicatas, `0` regra circular em `/`); **32/32 rotas testadas via `curl`** retornaram `301` com `Location` exato.
- **Headers de segurança & cache (`public/_headers`):** validados em `/`, `/llms.txt`, `/sitemap.xml`, `/robots.txt`, `/favicon.svg` e `/og-cover.png`.
- **Artefatos de `dist/`:** `index.html` (`270.555 B` raw / `53,2 KB` gzipped), `_astro/` (`54` arquivos otimizados), `_redirects`, `_headers`, `llms.txt`, `robots.txt`, `sitemap.xml`, `favicon.svg`, `og-cover.png`. Nenhuma screenshot foi colocada dentro de `public/`.

---

## 2. Core Web Vitals & Métricas de Desempenho (v2 — final)

| Métrica | Mobile (throttling simulado) | Desktop (`--preset=desktop`) | Evolução v1 → v2 (Mobile) |
| :--- | :---: | :---: | :--- |
| **FCP** (*First Contentful Paint*) | **`0.9 s`** (score 1.00) | **`0.3 s`** (score 1.00) | mantido (`0.9 s`) |
| **LCP** (*Largest Contentful Paint*) | **`1.9 s`** (score 0.98) | **`0.4 s`** (score 1.00) | mantido (`1.9 s`) |
| **CLS** (*Cumulative Layout Shift*) | **`0.019`** (score 1.00) | **`0.008`** (score 1.00) | mantido (`0.019`) |
| **TBT** (*Total Blocking Time*) | **`50 ms`** (score 1.00) | **`0 ms`** (score 1.00) | **`160 ms` → `50 ms`** (`-68,8%`) |
| **Speed Index** | **`0.9 s`** (score 1.00) | **`0.3 s`** (score 1.00) | mantido (`0.9 s`) |
| **TTI** (*Time to Interactive*) | **`1.9 s`** (score 0.99) | **`0.4 s`** (score 1.00) | **`2.1 s` → `1.9 s`** |

### Observações técnicas não bloqueantes (Lighthouse 13.9.1)
- `unused-css-rules` (Mobile): economia estimada de `10 KiB` (CSS Tailwind v4 inline; sem stylesheet render-blocking).
- `image-delivery-insight` (Desktop): economia estimada de `60 KiB` (imagens já em AVIF/WebP com Sharp e `sizes` responsivos).
- `network-dependency-tree-insight`: cadeia enxuta com HTML gzip (`~53 KB`), fontes self-hosted `woff2` e hero AVIF `loading="eager"`.
- O insight `forced-reflow-insight` (~36 ms em v1) foi **eliminado** na v2 após `@engenharia-astro` agendar `updateScrollUI()` e leituras de `getBoundingClientRect()` em `requestAnimationFrame`.

---

## 3. Loop de Correções Aplicadas (v1 → v2)

A auditoria inicial (v1) identificou **3 ajustes cirúrgicos** (mais 1 melhoria bônus de reflow) corrigidos por `@engenharia-astro` e re-validados em novo `npm run build`:

| # | Arquivo | Problema detectado na v1 | Correção aplicada | Resultado na v2 |
| :-: | :--- | :--- | :--- | :--- |
| 1 | `src/components/ReputationSection.astro:27` | Lighthouse `aria-prohibited-attr` e `agent-accessibility-tree` falharam porque `aria-label` estava em `<div>` genérico sem `role`. | Adicionado `role="img"` em `.reputation__stars`. | Accessibility **`97` → `100`** · Agentic Browsing **`67` → `100`** |
| 2 | `src/components/Footer.astro:58` | Único check E2E falho (`whatsapp_links_prefilled`: `10/11`): link de WhatsApp do rodapé apontava para `whatsappBaseUrl` sem `?text=`. | Trocado para `buildWhatsappUrl(whatsappMessages.general)`. | **`11/11`** links `wa.me` pré-preenchidos (`PASS`) |
| 3 | `src/components/Footer.astro:89,94` | Screenshot `desktop-contact-footer.png` mostrou quebra em `CRO-` / `SP 94.804` (`.footer__cro` já existia no CSS, mas não no markup). | Envolvidos `{responsibleDoctor.cro}` e `{secondDoctor.croDisplay}` em `<span class="footer__cro">` (`white-space: nowrap;`) com quebra limpa antes do registro do Dr. Guilherme. | Visualmente confirmado em `desktop-contact-footer.png` (`CRO-SP 94.804` íntegro) |
| 4 | `src/layouts/BaseLayout.astro:137-169` | *(Bônus)* `forced-reflow-insight` (~36 ms no load). | `updateScrollUI()` e leituras `getBoundingClientRect()` agrupados via `requestAnimationFrame`. | Mobile TBT **`160 ms` → `50 ms`**, Performance **`97` → `100`** |

---

## 4. Checklist Completo E2E (Playwright / Chromium Headless)

| Check | Status | Evidência |
| :--- | :---: | :--- |
| Único `<h1>` | PASS | `count=1` (`Ortodontia de precisão, cuidado da ATM e medicina do sono.`) |
| Fontes carregadas | PASS | `Newsreader Variable (normal)`, `Newsreader Variable (italic)`, `Plus Jakarta Sans Variable (normal)` |
| 6 âncoras no menu sticky | PASS | `#inicio`, `#tratamentos`, `#sobre`, `#clinica`, `#duvidas`, `#contato` (todos os alvos existem) |
| `scrollspy` ao rolar | PASS | `#tratamentos` marcado com `aria-current="true"` |
| Side-Drawer `<dialog>` | PASS | Abriu `Sistema Autoral PRO-AID — Colagem Indireta Colitti-Benedecti`; fechou via `Escape` e via botão X |
| Guia DTM & Epworth (abas + soma) | PASS | DTM `3` sinais; Epworth `12/24` (`Sonolência diurna significativa (11 a 15)`); aviso ético CFO visível; links WhatsApp dinâmicos com pontuação |
| Filtro FAQ + acordeão | PASS | `12` perguntas totais → `2` filtradas em `DTM & Bruxismo`; `aria-expanded` alternou `false → true` |
| Map Facade click-to-load | PASS | `0` iframes no load inicial → `1` iframe Google Maps após clique em `Carregar mapa interativo` |
| Formulário estático + handoff WhatsApp | PASS | Exibiu painel de confirmação com link `wa.me/5513991575748` contendo dados preenchidos codificados |
| Links WhatsApp pré-preenchidos | PASS | `11/11` links `wa.me/5513991575748` possuem parâmetro `?text=` |
| NAP texto puro + CRO-SP + zero vazamentos | PASS | Endereço (`Av. Conselheiro Nébias, 580`, `Boqueirão`, `11045-002`) e telefones em `#contato` e `<footer>`; `CRO-SP 22.747` e `94.804` visíveis; `0` vazamentos (`verificationNote`, `mestrando`, `EPAO`, `Paquetá`, `11045-000`) |
| Imagens (`width`/`height`/`alt`/upscale) | PASS | `5/5` imagens com dimensões e `alt`; retratos renderizados em `294×393px` sobre `296×394/395px` nativos (zero upscale) |
| Head sem duplicatas | PASS | `1` charset, `1` viewport, `1` `<title>` (`63` chars), `1` meta description (`153` chars), `1` canonical, `llms.txt` e `og-cover.png` presentes |
| JSON-LD `@graph` | PASS | `1` script, `15` nós, `27` `@id`s únicos, **`0` referências quebradas** |
| Animações & tema | PASS | `0` elementos `.reveal-on-scroll` presos em `opacity: 0`; exatamente `1` faixa `.surface-obsidian` |
| Overflow horizontal | PASS | `0px` em `375px`, `0px` em `390px` e `0px` em `1440px` |
| Erros de runtime/rede | PASS | `0` console errors, `0` page errors, `0` respostas HTTP ≥ 400 |

---

## 5. Auditoria de Infraestrutura Cloudflare Pages

### 5.1 `public/_headers` (validado em `dist/_headers`)
- `/*`: `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`. Sem CSP excessivo para não bloquear estilos inline do Astro, JSON-LD ou o iframe do Google Maps carregado ao clicar no facade.
- `/` e `/index.html`: `Cache-Control: public, max-age=0, must-revalidate`.
- `/_astro/*`: `Cache-Control: public, max-age=31536000, immutable`.
- `/favicon.svg`: `Cache-Control: public, max-age=31536000`.
- `/og-cover.png`: `Cache-Control: public, max-age=2592000, stale-while-revalidate=86400`.
- `/llms.txt`, `/robots.txt`, `/sitemap.xml`: `Cache-Control: public, max-age=3600` com `Content-Type` explícito (`utf-8`).

### 5.2 `public/_redirects` — 58 Regras 301 (54 estáticas + 4 splats)

| Grupo | Origens (com e sem `/` quando aplicável) | Destino (`301`) |
| :--- | :--- | :--- |
| Corpo Clínico (6) | `/ortodontistas`, `/douglas-benedecti`, `/guilherme-benedecti` | `/#sobre` |
| Tratamentos & Casos (16) | `/especialidades`, `/ortodontia`, `/tipos-de-aparelhos`, `/invisalign-aparelho-transparente`, `/colagem-indireta-1`, `/casos-antes-e-depois`, `/atm-e-dor-orofacial`, `/ronco-e-apneia` | `/#tratamentos` |
| Autoavaliações (4) | `/teste-dores-atm`, `/teste-disturbio-sono` | `/#clinica` |
| FAQs (8) | `/perguntas-mais-comuns`, `/faqs-ortodontia`, `/perguntas-dores-faciais`, `/faqs-ronco-e-apnia` *(typo legado preservado)* | `/#duvidas` |
| Contato (4) | `/contato`, `/obrigado` | `/#contato` |
| Blog & Taxonomias (13) | `/blog`, `/single-post/2014/10/28/porque-usar-um-aparelho-transparente`, `/blog/archive/2014/10`, `/blog/hashtags/dicas`, `/blog/hashtags/aparelhoinvis%C3%ADvel`, `/blog/hashtags/infogr%C3%A1fico`, `/blog-feed.xml` | `/#tratamentos` |
| Sitemaps Wix (3) | `/pages-sitemap.xml`, `/blog-posts-sitemap.xml`, `/blog-categories-sitemap.xml` | `/sitemap.xml` |
| Splats dinâmicos (4) | `/blog/archive/*`, `/blog/hashtags/*`, `/blog/*`, `/single-post/*` | `/#tratamentos` |

> **Regra de segurança verificada:** não há nenhuma regra em `/` (zero risco de loop circular), e todas as rotas estáticas precedem as dinâmicas conforme exigido pelo Cloudflare Pages.

---

## 6. Screenshots de QA (`docs/qa-screenshots/`)

| Arquivo | Viewport | Tamanho | Verificação visual |
| :--- | :---: | :---: | :--- |
| `desktop-hero.png` | `1440×900` | `397 KB` | Header sticky limpo, H1 em 3 linhas, foto editorial da recepção, CTAs e CRO-SP acima da dobra. |
| `desktop-treatments.png` | `1440×900` | `339 KB` | Scrollspy em `Tratamentos`, nota ética CFO discreta, Card 01 split horizontal e Card 02 alinhados. |
| `desktop-drawer-open.png` | `1440×900` | `270 KB` | Side-drawer `<dialog>` do Sistema PRO-AID aberto, tipografia legível, botão X e CTA WhatsApp fixo no rodapé. |
| `desktop-professionals.png` | `1440×900` | `233 KB` | Retrato do Dr. Douglas em Gallery Mat (`294×393px`, sem pixelização), `CRO-SP 22.747` e bio editorial. |
| `desktop-clinic-guide.png` | `1440×900` | `299 KB` | Sala clínica minimalista + jornada numerada `01`–`04` (Bronze fosco) com excelente respiro. |
| `desktop-contact-footer.png` | `1440×900` | `129 KB` | *(Atualizada pós-fix)* Formulário + rodapé mineral em 4 colunas, **`CRO-SP 94.804` íntegro sem quebra**, nota CFO e LGPD. |
| `mobile-hero.png` | `390×844` | `121 KB` | Cabeçalho mobile limpo, H1 balanceado, CTA acessível e imagem hero aparecendo na dobra inicial. |
| `mobile-full-check.png` | `390×844` | `170 KB` | Seção de tratamentos em 1 coluna, nota CFO, imagem macro nítida, botão WhatsApp discreto e zero overflow. |
