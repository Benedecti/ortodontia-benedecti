# Relatório de QA, Lighthouse, Infraestrutura Cloudflare Pages & Deploy (V3)

> **Projeto:** `https://www.ortodontiabenedecti.com.br/` — One Page Estática Boutique (Astro 5 + Tailwind v4) — **Release V3**  
> **Escopo V3:** Nova escultura anatômica craniofacial azul no Hero (`hero-anatomical-sculpture.png`) com ordem visual mobile otimizada (título → escultura + legenda → subtítulo/CTAs/CRO), navegação desktop em linha única com **8 links** (incluindo `Auto-Avaliação` → `#auto-avaliacao` e breakpoint em `1180px`), correção determinística das **8 âncoras** mobile/desktop (sem `content-visibility: auto`, altura real do header medida em runtime e scrollspy preciso), **6 capas + 12 ilustrações** de estúdio em Tratamentos/Drawers (`3` imagens por drawer), seção **Casos Clínicos** compacta (apenas **Caso 02** com 3 etapas lado a lado) + **Side-Drawer direito `#cases-drawer`** com os 10 casos e Nota de Ética apenas ao final do corpo rolável, **mapa interativo mobile 100%** (`.map-facade`), `public/og-cover.png` regenerado e redirects `/teste-dores-atm` / `/teste-disturbio-sono` → `/#auto-avaliacao`.  
> **Data da auditoria:** 29/12/2026  
> **Ambiente de teste:** Servidor estático local Python na porta `4322` com compressão `gzip`, emulando `dist/_redirects` (`58` regras) e headers de cache — processo encerrado após a validação.  
> **Ferramentas:** Lighthouse CLI `13.9.1` (`/usr/bin/google-chrome --headless=new --no-sandbox --disable-dev-shm-usage`) · Playwright (Python) em Chromium headless.

---

## 1. Resumo Executivo

| Categoria (Lighthouse 13.9.1) | Mobile (V3) | Desktop (V3) | Meta | Status |
| :--- | :---: | :---: | :---: | :---: |
| **Performance** | **97** | **100** | ≥ 95 | PASS |
| **Accessibility** | **99** | **99** | ≥ 95 | PASS |
| **Best Practices** | **100** | **100** | ≥ 95 | PASS |
| **SEO** | **100** | **100** | ≥ 95 | PASS |
| **Agentic Browsing** *(LH 13)* | **100** | **100** | — | PASS |

- **Auditoria de resíduos (`dist/index.html`, `dist/llms.txt`, `sitemap.xml`, `robots.txt`, `_headers`, `_astro/*.js`, `_astro/*.css`):** **`0` ocorrências** de `guilherme`, `94.804`, `duas gerações`, `2 gerações`, `<form`, `#264338`, `38, 67, 56`, `36, 74, 57`.
- **Suíte E2E Chromium (Playwright V3):** **`21/21` checks aprovados** (`0` erros de console, `0` erros de página, `0` respostas HTTP ≥ 400, `0px` de overflow horizontal em `1440px`, `1180px`, `1179px`, `390px` e `375px`).
- **Redirecionamentos 301 (`public/_redirects`):** **`58` regras** (`9` blocos em `_headers`), incluindo `/teste-dores-atm` e `/teste-disturbio-sono` → `/#auto-avaliacao` (`301`); `11/11` rotas testadas via `curl` retornaram `301` com `Location` exato.
- **Pacote `dist/` otimizado:** **`21.18 MB` total** (`index.html`: `393.034 B` raw / **`64.898 B`** gzipped; `dist/_astro/`: `378` arquivos / **`20.32 MB`**, com **`0` `.png`** — `176` `.avif` / `10.67 MB`, `180` `.webp` / `7.28 MB`, `11` `.jpg` / `2.06 MB`, `9` `.woff2` / `0.27 MB`, `2` `.js` / `0.03 MB`).
- **Ativos de marca/SEO em `dist/`:** `favicon.ico` (`8.184 B`), `favicon.png` (`6.441 B`), `favicon-32x32.png` (`2.357 B`), `apple-touch-icon.png` (`17.353 B`), `favicon.svg` (`24.086 B`), `logo-benedecti.png` (`135.443 B`), `og-cover.png` (`291.194 B`), `.nojekyll`, `_redirects`, `_headers`, `robots.txt` (`508 B`), `sitemap.xml` (`282 B`), `llms.txt` (`13.663 B`).

---

## 2. Core Web Vitals & Métricas de Desempenho (V3)

| Métrica | Mobile (throttling simulado) | Desktop (`--preset=desktop`) | Score |
| :--- | :---: | :---: | :---: |
| **FCP** (*First Contentful Paint*) | **`1.0 s`** | **`0.3 s`** | `1.00` / `1.00` |
| **LCP** (*Largest Contentful Paint*) | **`1.8 s`** | **`0.4 s`** | `0.98` / `1.00` |
| **CLS** (*Cumulative Layout Shift*) | **`0.004`** | **`0.018`** | `1.00` / `1.00` |
| **TBT** (*Total Blocking Time*) | **`160 ms`** | **`0 ms`** | `0.93` / `1.00` |
| **Speed Index** | **`1.0 s`** | **`0.3 s`** | `1.00` / `1.00` |
| **TTI** (*Time to Interactive*) | **`2.1 s`** | **`0.4 s`** | `0.99` / `1.00` |

### Observações técnicas não bloqueantes (Lighthouse 13.9.1)
- `heading-order` (`Accessibility: 99`): dentro de `#auto-avaliacao` (`#panel-dtm`), o `<h4 class="guide-result__title">` ("Poucos sinais observados") vem diretamente abaixo de `<h2 id="guide-heading">`, pulando `<h3>`. Correção simples opcional em iteração futura (`<h4>` → `<h3>`) para retornar Acessibilidade a `100/100`.
- `image-delivery-insight`: economia estimada de `6 KiB` no Mobile e `23 KiB` no Desktop (todas as imagens servidas em AVIF/WebP com `sizes` responsivos).
- `max-potential-fid` (Mobile): `210 ms` (score `0.63`), mantendo Performance em `97/100`.

---

## 3. Checklist Completo E2E (Playwright / Chromium Headless — 21/21 PASS)

| Check | Status | Evidência |
| :--- | :---: | :--- |
| `fonts_loaded` | PASS | `Newsreader Variable (normal)`, `Newsreader Variable (italic)`, `Plus Jakarta Sans Variable (normal)` |
| `hero_desktop_sculpture` | PASS | Único `<h1>`, `hero-anatomical-sculpture.BY38BAwC_Z1RhkDq.avif` (`662×496`), `CRO-SP 22.747`, zero Guilherme/`94.804` |
| `header_1440` | PASS | Logo oficial horizontal visível, **`8` links** em linha única (`spread=0px`, `wrapped=[]`, `rightOvf=[]`), `headerHeight=76px` |
| `overflow_1440` | PASS | `0px` |
| `header_1180` | PASS | Logo oficial horizontal visível, **`8` links** em linha única (`spread=0px`, `wrapped=[]`, `rightOvf=[]`), `headerHeight=76px` |
| `overflow_1180` | PASS | `0px` |
| `header_1179_hamburger` | PASS | Abaixo de `1180px`: `nav` oculta e botão hamburger visível (`0px` overflow) |
| `treatments_6_cards` | PASS | `6` cards com `6` capas carregadas (`natW=380`, `broken=0`) |
| `treatment_drawers_6x3` | PASS | Todos os `6` drawers exibem `3` imagens carregadas (`broken=0`, `coverMatch=true`, `2` legendas `<figcaption>` por drawer) |
| `cases_compact_case02` | PASS | Somente **Caso 02** na superfície `#casos` com `3` etapas lado a lado (`top=564`, `left=158/540/922`, `360×240`, `broken=0`), botão `"Explorar todos os 10 casos clínicos"`, zero nota ética fora do drawer |
| `cases_drawer_open_10_ethical` | PASS | `#cases-drawer` encostado à direita (`rectRight=1440`, `rightDelta=0`, `width=704px`), `10` casos (`10/10` imagens ativas carregadas), Nota Ética (`Res. CFO 196/2019`) presente após o último caso |
| `cases_drawer_filter` | PASS | Filtro `Agenesia & Alinhadores` → `2` casos; `Todos` → `10` casos |
| `cases_drawer_stage_switch` | PASS | Troca para etapa `02` (`aria-pressed="true"`, `1` painel ativo, `case-01-step-2.B8s7OS-c_Z2pXsWi.avif` carregada) |
| `lightbox_escape_keeps_drawer` | PASS | `Escape` fecha **apenas** `#case-lightbox`, mantendo `#cases-drawer` aberto |
| `dom_hygiene` | PASS | `0` `<form>`, JSON-LD válido (`14` nós `@graph`), `4` `tel:`, `11/11` `wa.me` com `?text=`, `0` reveals travados, `0` imagens visíveis quebradas, `<section id="auto-avaliacao">` presente (`#guia-orientativo` ausente), footer limpo |
| `desktop_console_network` | PASS | `0` erros de console, `0` erros de página, `0` respostas HTTP ≥ 400 |
| `mobile_hero_order_390` | PASS | `h1.bottom=230.5 <= media.top=255.2` e `media.bottom=561.2 <= subtitle.top=585.9`, `hero-anatomical-sculpture` AVIF carregada, `0px` overflow |
| `mobile_8_anchors_390` | PASS | Todas as `8` âncoras landing entre `81.6px` e `87.0px` (faixa exigida `64–150px`), `aria-current="true"` exato, drawer fechado, `0px` overflow |
| `mobile_map_100pct_390` | PASS | `.map-facade` (`347.2×380`) / `iframe` (`345.2×378`, diffs `w=2`, `h=2`, `top=1`, `left=1` devido à borda de `1px`), `loading=null` |
| `mobile_console_network` | PASS | `0` erros de console, `0` erros de página, `0` respostas HTTP ≥ 400 |
| `overflow_375` | PASS | `0px` overflow, `0` erros |

---

## 4. Precisão das 8 Âncoras no Menu Mobile (`390×844`, header sticky `64px`)

| Ordem | Link | Âncora | `scrollY` | `eyebrow.top` (`headingTop`) | `h1`/`h2.top` | `aria-current="true"` | Status |
| :---: | :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| 01 | Início | `#inicio` | `0px` | **`87.0px`** | `118.6px` | `#inicio` | PASS |
| 02 | Tratamentos | `#tratamentos` | `2678px` | **`82.5px`** | `114.0px` | `#tratamentos` | PASS |
| 03 | Casos Clínicos | `#casos` | `6729px` | **`81.6px`** | `113.2px` | `#casos` | PASS |
| 04 | Especialista | `#sobre` | `8740px` | **`81.8px`** | `113.4px` | `#sobre` | PASS |
| 05 | A Clínica | `#clinica` | `10487px` | **`81.9px`** | `113.5px` | `#clinica` | PASS |
| 06 | Auto-Avaliação | `#auto-avaliacao` | `12081px` | **`81.8px`** | `122.6px` | `#auto-avaliacao` | PASS |
| 07 | Dúvidas | `#duvidas` | `15341px` | **`82.2px`** | `113.8px` | `#duvidas` | PASS |
| 08 | Contato | `#contato` | `17237px` | **`81.6px`** | `113.2px` | `#contato` | PASS |

---

## 5. Redirecionamentos Spot-Check (`curl` em `127.0.0.1:4322`)

| Rota | Status | `Location` |
| :--- | :---: | :--- |
| `/guilherme-benedecti` | `301` | `/` |
| `/guilherme-benedecti/` | `301` | `/` |
| `/casos-antes-e-depois` | `301` | `/#casos` |
| `/ortodontistas` | `301` | `/#sobre` |
| `/douglas-benedecti` | `301` | `/#sobre` |
| `/invisalign-aparelho-transparente` | `301` | `/#tratamentos` |
| `/faqs-ronco-e-apnia` | `301` | `/#duvidas` |
| `/teste-dores-atm` | `301` | `/#auto-avaliacao` |
| `/teste-dores-atm/` | `301` | `/#auto-avaliacao` |
| `/teste-disturbio-sono` | `301` | `/#auto-avaliacao` |
| `/teste-disturbio-sono/` | `301` | `/#auto-avaliacao` |

---

## 6. Screenshots de QA V3 (`docs/qa-screenshots/`)

| Arquivo | Viewport | Tamanho | Verificação visual |
| :--- | :---: | :---: | :--- |
| `v3-desktop-hero.png` | `1440×900` | `276 KB` | Header azul com logo horizontal e 8 links em 1 linha, H1, escultura anatômica azul, CTAs e `Dr. Douglas Benedecti · CRO-SP 22.747`. |
| `v3-mobile-hero-order.png` | `390×844` | `372 KB` | Ordem mobile exata: título → escultura + legenda → texto "Mais de quatro décadas..." → CTA. |
| `v3-desktop-treatments-6imgs.png` | `1440×900` | `393 KB` | Grade editorial de Tratamentos com fotografias de estúdio em pedra bicolor e paleta azul sóbria (6/6 capas verificadas no DOM). |
| `v3-desktop-treatment-drawer-imgs.png` | `1440×900` | `462 KB` | `TreatmentDrawer` aberto exibindo capa no topo + descrição clínica + ilustração abaixo com legenda (6×3 verificadas no DOM). |
| `v3-desktop-cases-compact.png` | `1440×900` | `452 KB` | Superfície `#casos` compacta com apenas **Caso 02** e suas 3 etapas lado a lado (`01`, `02`, `03`), sem nota ética fora do drawer. |
| `v3-desktop-cases-drawer.png` | `1440×900` | `552 KB` | Side-drawer direito `#cases-drawer` encostado à direita com filtros, Caso 01 e controles de etapa + CTA sticky WhatsApp. |
| `v3-mobile-anchor-tratamentos.png` | `390×844` | `411 KB` | Destino mobile da âncora `Tratamentos` com eyebrow e título logo abaixo do sticky header (`82.5px`). |
| `v3-mobile-anchor-autoavaliacao.png` | `390×844` | `158 KB` | Destino mobile da âncora `Auto-Avaliação` com eyebrow e título do Guia DTM & Sono logo abaixo do sticky header (`81.8px`). |
| `v3-mobile-map-loaded.png` | `390×844` | `333 KB` | Google Maps iframe ocupando `100%` da largura e altura da `.map-facade` no mobile, centrado na Av. Conselheiro Nébias. |
