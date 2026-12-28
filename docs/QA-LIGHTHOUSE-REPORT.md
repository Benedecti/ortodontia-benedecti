# Relatório de QA, Lighthouse, Infraestrutura Cloudflare Pages & Deploy (V2)

> **Projeto:** `https://www.ortodontiabenedecti.com.br/` — One Page Estática Boutique (Astro 5 + Tailwind v4) — **Release V2**  
> **Escopo V2:** Identidade visual azul sóbria, logos oficiais, retrato real do Dr. Douglas Benedecti (`CRO-SP 22.747`), foto real do consultório, seção **Casos Clínicos** (`10` séries / `26` pranchas com filtro e Lightbox `<dialog>`), remoção integral de `<form>`, de referências legadas ao Dr. Guilherme (`94.804`) e de fallbacks PNG pesados (`fallbackFormat="webp"`).  
> **Data da auditoria:** 28/12/2026  
> **Ambiente de teste:** Servidor estático local Node.js na porta `4322` com compressão `gzip`, emulando `dist/_redirects` (`58` regras) e `dist/_headers` (`9` blocos) — processo encerrado após a validação.  
> **Ferramentas:** Lighthouse CLI `13.9.1` (`/usr/bin/google-chrome --headless=new --no-sandbox --disable-dev-shm-usage`) · Playwright (Python) em Chromium headless.

---

## 1. Resumo Executivo

| Categoria (Lighthouse 13.9.1) | Mobile (V2) | Desktop (V2) | Meta | Status |
| :--- | :---: | :---: | :---: | :---: |
| **Performance** | **100** | **100** | ≥ 95 | PASS |
| **Accessibility** | **100** | **100** | ≥ 95 | PASS |
| **Best Practices** | **100** | **100** | ≥ 95 | PASS |
| **SEO** | **100** | **100** | ≥ 95 | PASS |
| **Agentic Browsing** *(LH 13)* | **100** | **100** | — | PASS |

- **Auditoria de resíduos (`dist/index.html`, `dist/llms.txt`, `sitemap.xml`, `robots.txt`, `_headers`, `_astro/*.js`, `_astro/*.css`):** **`0` ocorrências** de `guilherme`, `94.804`, `duas gerações`, `2 gerações`, `<form`, `#264338`, `38, 67, 56`, `36, 74, 57`.
- **Suíte E2E Chromium (Playwright):** **`27/27` checks aprovados** (`0` erros de console, `0` erros de página, `0` respostas HTTP ≥ 400, `0px` de overflow horizontal em `1440px`, `1080px`, `390px` e `375px`).
- **Redirecionamentos 301 (`public/_redirects`):** **`58` regras** (`54` estáticas + `4` splats), incluindo `/casos-antes-e-depois` → `/#casos` (`301`) e `/guilherme-benedecti` → `/` (`301`); `8/8` rotas testadas via `curl` retornaram `301` com `Location` exato.
- **Pacote `dist/` otimizado:** **`19 MB` total** (`index.html`: `350.022 B` raw / **`61.373 B`** gzipped; `dist/_astro/`: `263` arquivos / **`16.98 MB`**, com **`0` `.png`** — `119` `.avif` / `8.67 MB`, `123` `.webp` / `5.95 MB`, `11` `.jpg` / `2.06 MB`, `9` `.woff2` / `0.27 MB`, `1` `.js` / `0.03 MB`).
- **Ativos de marca/SEO em `dist/`:** `favicon.ico` (`8.184 B`), `favicon.png` (`6.441 B`), `favicon-32x32.png` (`2.357 B`), `apple-touch-icon.png` (`17.353 B`), `favicon.svg` (`24.086 B`), `logo-benedecti.png` (`135.443 B`), `og-cover.png` (`359.983 B`), `.nojekyll`, `_redirects`, `_headers`, `robots.txt`, `sitemap.xml`, `llms.txt`.

---

## 2. Core Web Vitals & Métricas de Desempenho (V2)

| Métrica | Mobile (throttling simulado) | Desktop (`--preset=desktop`) | Score |
| :--- | :---: | :---: | :---: |
| **FCP** (*First Contentful Paint*) | **`1.0 s`** | **`0.3 s`** | `1.00` / `1.00` |
| **LCP** (*Largest Contentful Paint*) | **`1.0 s`** | **`0.4 s`** | `1.00` / `1.00` |
| **CLS** (*Cumulative Layout Shift*) | **`0.018`** | **`0.006`** | `1.00` / `1.00` |
| **TBT** (*Total Blocking Time*) | **`10 ms`** | **`0 ms`** | `1.00` / `1.00` |
| **Speed Index** | **`1.0 s`** | **`0.3 s`** | `1.00` / `1.00` |
| **TTI** (*Time to Interactive*) | **`1.1 s`** | **`0.4 s`** | `1.00` / `1.00` |

### Observações técnicas não bloqueantes (Lighthouse 13.9.1)
- `unused-css-rules`: economia estimada de `10 KiB` no Mobile (score `1.00` no Desktop).
- `image-delivery-insight`: economia estimada de `6 KiB` no Mobile e `44 KiB` no Desktop (todas as imagens já entregues em AVIF/WebP com `sizes` responsivos).
- `network-dependency-tree-insight`: cadeia de carregamento leve (`61 KB` HTML gzip, fontes `woff2` self-hosted, hero AVIF eager).

---

## 3. Checklist Completo E2E (Playwright / Chromium Headless — 27/27 PASS)

| Check | Status | Evidência |
| :--- | :---: | :--- |
| `fonts_loaded` | PASS | `Newsreader Variable (normal)`, `Newsreader Variable (italic)`, `Plus Jakarta Sans Variable (normal)` |
| `header_1440` | PASS | Logo oficial horizontal visível, `7` links em linha única (`spread=0px`, `wrapped=0`), sem hamburger |
| `overflow_1440` | PASS | `0px` |
| `header_1080` | PASS | Logo oficial horizontal visível, `7` links em linha única (`spread=0px`, `wrapped=[]`, `right_ovf=[]`), sem hamburger |
| `overflow_1080` | PASS | `0px` |
| `header_1079_hamburger` | PASS | Abaixo de `1080px`: `nav` oculta e botão hamburger visível |
| `overflow_390` / `overflow_375` | PASS | `0px` em ambos |
| `mobile_drawer_390` | PASS | Drawer `<dialog id="mobile-nav">` abre e fecha corretamente |
| `hero_section` | PASS | Único `<h1>`, imagem `hero-editorial-harmony` (`576×768` AVIF), apenas `Dr. Douglas Benedecti · CRO-SP 22.747` |
| `cases_count_10` | PASS | `10` cards presentes e visíveis em `#casos` |
| `cases_filter_agenesia` | PASS | Filtro `Agenesia & Alinhadores` reduz para `2` cards visíveis |
| `cases_stage_switch` | PASS | `caso-01-agenesia-incisivo-lateral`: botão etapa `02` altera `activeStage=1`, oculta painel `0`, exibe painel `1` (`naturalWidth=633`) |
| `cases_lightbox` | PASS | `<dialog id="case-lightbox">` abre (`imgW=1040`, `2 / 3`), navega `ArrowLeft` (`1 / 3`) / `ArrowRight` (`2 / 3`) e fecha via `Escape` |
| `specialist_section` | PASS | `1` único card, foto real `dr-douglas-benedecti` (`400×500` AVIF), sem Guilherme/`94.804` |
| `clinic_section` | PASS | Título exato `"Um ambiente pensado para calma, clareza e tempo dedicado a você."` + foto `consultorio-benedecti` (`662×496` AVIF) posicionada abaixo |
| `zero_forms` | PASS | `0` tags `<form>` em toda a página |
| `contact_direct_links` | PASS | `2` links `tel:` e `10/10` links `wa.me` com `?text=` pré-preenchido |
| `map_facade` | PASS | `0 → 1` iframe Google Maps após clique em `[data-map-load]` |
| `footer_brand_and_cro` | PASS | Logo oficial horizontal visível + apenas `Dr. Douglas Benedecti · CRO-SP 22.747` |
| `reveal_animations` | PASS | `0` elementos `.reveal-on-scroll` presos em `opacity < 0.1` |
| `json_ld_valid` | PASS | `1` script JSON-LD válido (`14` nós `@graph`), `0` Guilherme / `94.804` |
| `visible_images_loaded` | PASS | `0` imagens visíveis quebradas |
| `console_errors` / `page_errors` / `http_4xx_5xx` | PASS | `0` erros em Desktop (`1440px`) e Mobile (`390px`) |

---

## 4. Redirecionamentos Spot-Check (`curl` em `127.0.0.1:4322`)

| Rota | Status | `Location` |
| :--- | :---: | :--- |
| `/guilherme-benedecti` | `301` | `/` |
| `/guilherme-benedecti/` | `301` | `/` |
| `/casos-antes-e-depois` | `301` | `/#casos` |
| `/casos-antes-e-depois/` | `301` | `/#casos` |
| `/ortodontistas` | `301` | `/#sobre` |
| `/douglas-benedecti` | `301` | `/#sobre` |
| `/invisalign-aparelho-transparente` | `301` | `/#tratamentos` |
| `/faqs-ronco-e-apnia` | `301` | `/#duvidas` |

---

## 5. Screenshots de QA V2 (`docs/qa-screenshots/`)

| Arquivo | Viewport | Tamanho | Verificação visual |
| :--- | :---: | :---: | :--- |
| `v2-desktop-hero.png` | `1440×900` | `405 KB` | Header azul sóbrio com logo oficial horizontal e 7 links em 1 linha, H1, foto `hero-editorial-harmony`, CTAs e `Dr. Douglas Benedecti · CRO-SP 22.747`. |
| `v2-desktop-treatments.png` | `1440×900` | `248 KB` | Nota ética CFO referenciando `#casos`, Card 01 com macro de alinhador e Card 02 alinhados na paleta azul. |
| `v2-desktop-cases.png` | `1440×900` | `525 KB` | Grade de Casos Clínicos com filtros, pranchas nítidas, controles de etapa (`01` / `02` / `03`) e botão `Ampliar prancha`. |
| `v2-desktop-cases-lightbox.png` | `1440×900` | `588 KB` | Lightbox `<dialog>` aberto com prancha ampliada, tarja de privacidade sóbria, legenda da etapa e navegação `Anterior` / `2 / 3` / `Próxima`. |
| `v2-desktop-specialist.png` | `1440×900` | `255 KB` | Retrato real do Dr. Douglas Benedecti em Gallery Mat com jaleco oficial, `CRO-SP 22.747` e card único editorial. |
| `v2-desktop-clinic.png` | `1440×900` | `364 KB` | Foto real do consultório com logotipo azul iluminado na parede posicionada abaixo do título e ao lado da jornada numerada `01`–`04`. |
| `v2-desktop-contact-footer.png` | `1440×900` | `121 KB` | Contato sem formulário (links diretos + Map Facade) e rodapé em 4 colunas com logo oficial horizontal e apenas `Dr. Douglas Benedecti · CRO-SP 22.747`. |
| `v2-mobile-hero.png` | `390×844` | `100 KB` | Header mobile limpo com logo e hamburger, H1 balanceado, CTA e foto editorial acima/na dobra inicial. |
| `v2-mobile-cases.png` | `390×844` | `112 KB` | Filtros quebrados de forma limpa em 1 coluna, primeiro card de caso clínico sem overflow horizontal. |
