# Design System & Arquitetura UI/UX — Clínica de Ortodontia Benedecti

> **Direção Criativa:** *Quiet Luxury Clinical Boutique*  
> **Unidade:** Av. Conselheiro Nébias, 580, cj. 21 — Boqueirão, Santos/SP  
> **Arquitetura:** One Page estática, editorial, de alta autoridade clínica e performance extrema (60fps, Zero CLS, WCAG 2.1 AA/AAA, Compliance Ético CFO).

---

## 1. Conceito Estético & Guardrails Visuais

A nova experiência digital da **Clínica de Ortodontia Benedecti** afasta-se deliberadamente da estética genérica de clínicas odontológicas comerciais. A referência é a convergência entre **arquitetura costeira minimalista**, **hotelaria de saúde de alto padrão** e **publicações editoriais** (*Kinfolk*, *Monocle*, *Architectural Digest*).

### Pilares Sensoriais
- **Serenidade espacial:** amplo respiro (`--section-py: 68px–124px`), ritmo calmo entre superfícies quentes e linhas *hairline* de `1px`.
- **Autoridade científica silenciosa:** tipografia serifada contemporânea (*Newsreader Variable*) combinada a sans geométrica precisa (*Plus Jakarta Sans Variable*) com numerais tabulares para CRO-SP, telefones, horários e índices `01–08`.
- **Materialidade mineral e costeira:** porcelana quente, pedra travertino/mineral, eucalipto profundo e detalhes discretos em bronze fosco — alinhados à luz natural e à direção fotográfica em `src/assets/editorial/`.

### Anti-padrões Expressamente Proibidos
- Zero azul hospitalar clichê ou fundos clínicos frios `#F0F8FF`.
- Zero ícones infantis ou literais de dente.
- Zero sombras pesadas de cartão (`box-shadow` difuso), glassmorphism exagerado ou efeito *neon*.
- Zero texto com gradiente (`background-clip: text`).
- Zero pílulas pulsantes ou badges animados acima do headline do Hero.
- Zero pop-ups invasivos, modais promocionais ou botões flutuantes que pulsam/quicam.
- Zero fotos gráficas intraorais de "antes e depois" expostas na landing page (Res. CFO 118/2012 e 196/2019).

---

## 2. Sistema de Cores & Contrastes WCAG 2.1 (Verificados)

Todos os tokens estão declarados em [`src/styles/design-tokens.css`](../src/styles/design-tokens.css). A paleta mantém **uma única faixa editorial escura** (`--bg-obsidian`) para criar tensão elegante e destacar os pilares de autoridade; todas as demais seções alternam entre porcelana (`#F8F6F2`) e pedra mineral (`#EFECE6`).

### Paleta Principal
| Token CSS | Hex | Papel Editorial |
| :--- | :--- | :--- |
| `--bg-porcelain` | `#F8F6F2` | Canvas principal (off-white quente / porcelana) |
| `--bg-mineral` | `#EFECE6` | Alternância sutil entre seções e molduras (*mats*) de fotografia |
| `--bg-surface` | `#FFFFFF` | Cards limpos, formulário, side-drawer `<dialog>` (com borda hairline) |
| `--bg-obsidian` | `#181C1B` | Faixa editorial **única** de autoridade (Seção 02 — Pilares) |
| `--bg-obsidian-elevated` | `#212625` | Subdivisões sutis sobre obsidian |
| `--ink-primary` | `#1C1F1E` | Títulos, leitura principal e elementos de máximo contraste |
| `--ink-secondary` | `#434946` | Corpo longo, parágrafos clínicos e descrições |
| `--ink-muted` | `#59605C` | Eyebrows, metadados técnicos, legendas e rótulos |
| `--accent-primary` | `#264338` | Verde-sálvia/eucalipto profundo (CTAs primários, foco, FAB discreto) |
| `--accent-primary-hover` | `#1B3129` | Estado hover/active dos CTAs primários |
| `--accent-bronze` | `#8C6D46` | Bronze fosco para barra de leitura 2px, filetes e numerais grandes (`>= 24px`) |
| `--accent-bronze-text` | `#755834` | Variante acessível do bronze para **texto pequeno** sobre fundos claros |
| `--accent-bronze-on-dark` | `#C9AD86` | Champanhe fosco para numerais e acentos sobre `--bg-obsidian` |
| `--accent-sage-on-dark` | `#A8C1B6` | Eucalipto claro para links/acentos sutis sobre `--bg-obsidian` |
| `--border-subtle` | `rgba(28, 31, 30, 0.10)` | Hairline estrutural (`~#E2E1DD` sobre porcelana) |
| `--border-strong` | `rgba(28, 31, 30, 0.20)` | Divisórias de inputs/foco secundário (`~#CCCBC8` sobre porcelana) |

### Matriz Matemática de Contraste (Fórmula Luminância Relativa WCAG 2.1)
| Texto / Primeiro Plano | Fundo | Razão | Classificação |
| :--- | :--- | ---: | :--- |
| `--ink-primary` (`#1C1F1E`) | `--bg-porcelain` (`#F8F6F2`) | **15.39:1** | AAA |
| `--ink-secondary` (`#434946`) | `--bg-porcelain` (`#F8F6F2`) | **8.53:1** | AAA |
| `--ink-muted` (`#59605C`) | `--bg-porcelain` (`#F8F6F2`) | **5.98:1** | AA |
| `--accent-primary` (`#264338`) | `--bg-porcelain` (`#F8F6F2`) | **10.02:1** | AAA |
| `--accent-bronze-text` (`#755834`) | `--bg-porcelain` (`#F8F6F2`) | **6.08:1** | AA |
| `--accent-bronze` (`#8C6D46`) | `--bg-porcelain` (`#F8F6F2`) | **4.43:1** | AA Large/UI (`>= 24px` ou traços) |
| `--ink-primary` (`#1C1F1E`) | `--bg-mineral` (`#EFECE6`) | **14.09:1** | AAA |
| `--ink-secondary` (`#434946`) | `--bg-mineral` (`#EFECE6`) | **7.81:1** | AAA |
| `--ink-muted` (`#59605C`) | `--bg-mineral` (`#EFECE6`) | **5.48:1** | AA |
| `--accent-primary` (`#264338`) | `--bg-mineral` (`#EFECE6`) | **9.17:1** | AAA |
| `--accent-bronze-text` (`#755834`) | `--bg-mineral` (`#EFECE6`) | **5.56:1** | AA |
| `--accent-bronze` (`#8C6D46`) | `--bg-mineral` (`#EFECE6`) | **4.06:1** | AA Large/UI (`>= 24px` ou traços) |
| `--ink-primary` (`#1C1F1E`) | `--bg-surface` (`#FFFFFF`) | **16.61:1** | AAA |
| `--ink-secondary` (`#434946`) | `--bg-surface` (`#FFFFFF`) | **9.21:1** | AAA |
| `--ink-muted` (`#59605C`) | `--bg-surface` (`#FFFFFF`) | **6.46:1** | AA |
| `--accent-primary` (`#264338`) | `--bg-surface` (`#FFFFFF`) | **10.81:1** | AAA |
| `--accent-bronze` (`#8C6D46`) | `--bg-surface` (`#FFFFFF`) | **4.78:1** | AA |
| `--accent-bronze-text` (`#755834`) | `--bg-surface` (`#FFFFFF`) | **6.56:1** | AA |
| `--ink-on-dark` (`#F8F6F2`) | `--bg-obsidian` (`#181C1B`) | **15.94:1** | AAA |
| `--ink-on-dark-secondary` (`#D6D8D5`) | `--bg-obsidian` (`#181C1B`) | **11.99:1** | AAA |
| `--ink-on-dark-muted` (`#B8BEB9`) | `--bg-obsidian` (`#181C1B`) | **9.10:1** | AAA |
| `--accent-bronze-on-dark` (`#C9AD86`) | `--bg-obsidian` (`#181C1B`) | **8.03:1** | AAA |
| `--accent-sage-on-dark` (`#A8C1B6`) | `--bg-obsidian` (`#181C1B`) | **8.98:1** | AAA |
| `--ink-on-dark` (`#F8F6F2`) | `--bg-obsidian-elevated` (`#212625`) | **14.22:1** | AAA |
| `--ink-on-dark` (`#F8F6F2`) | `--accent-primary` (`#264338`) | **10.02:1** | AAA |
| `--ink-on-dark` (`#F8F6F2`) | `--accent-primary-hover` (`#1B3129`) | **12.82:1** | AAA |
| `--status-error` (`#7D2E28`) | `--bg-surface` (`#FFFFFF`) | **9.16:1** | AAA |
| `--status-success` (`#244A39`) | `--bg-surface` (`#FFFFFF`) | **9.94:1** | AAA |

> **Regra de uso do bronze:** utilize `--accent-bronze` (`#8C6D46`) exclusivamente em numerais editoriais grandes (`>= 24px`), na barra de progresso (`2px`), em bordas/divisórias e sobre `#FFFFFF`. Para rótulos/links pequenos sobre `#F8F6F2` ou `#EFECE6`, use `--accent-bronze-text` (`#755834`). Sobre `#181C1B`, use sempre `--accent-bronze-on-dark` (`#C9AD86`), pois `#8C6D46` sobre obsidian atinge apenas `3.60:1`.

---

## 3. Tipografia Editorial (Self-Hosted)

Na Fase 2, as fontes serão empacotadas localmente (sem CDN do Google Fonts, zero bloqueio de privacidade e renderização instantânea):
- `@fontsource-variable/newsreader` (com suporte a itálico via `@fontsource-variable/newsreader/wght-italic.css`)
- `@fontsource-variable/plus-jakarta-sans`

| Estilo | Token | Família | Tamanho Fluido | Peso | Line-height | Tracking | Uso |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Display / H1 | `--text-display` | Newsreader Variable | `clamp(2.35rem, 1.55rem + 3.0vw, 4.15rem)` (`37.6–66.4px`) | `400` (+ itálico `400`) | `1.06` | `-0.024em` | Headline único do Hero |
| H2 Seção | `--text-h2` | Newsreader Variable | `clamp(1.85rem, 1.35rem + 1.8vw, 3.0rem)` (`29.6–48px`) | `400` | `1.16` | `-0.02em` | Títulos das seções `02–08` |
| H3 Card/Doutor | `--text-h3` | Newsreader Variable | `clamp(1.3rem, 1.12rem + 0.65vw, 1.65rem)` (`20.8–26.4px`) | `400 / 500` | `1.30` | `-0.012em` | Títulos de especialidades, profissionais e Drawer |
| H4 Subtítulo | `--text-h4` | Plus Jakarta Sans | `clamp(1.0625rem, 1.0rem + 0.25vw, 1.2rem)` (`17–19.2px`) | `500` | `1.30` | `-0.01em` | Subtítulos de guia, FAQ destaque |
| Lead | `--text-lead` | Plus Jakarta Sans | `clamp(1.0625rem, 0.98rem + 0.35vw, 1.25rem)` (`17–20px`) | `400` | `1.60` | `0em` | Subtítulo de Hero e abertura de seções (`max-width: 52ch`) |
| Body | `--text-body` | Plus Jakarta Sans | `clamp(0.95rem, 0.92rem + 0.12vw, 1.03125rem)` (`15.2–16.5px`) | `400` | `1.68` | `0em` | Leitura clínica (`max-width: 62ch`) |
| Meta / UI | `--text-sm` | Plus Jakarta Sans | `0.875rem` (`14px`) | `400 / 500` | `1.45` | `0.01em` | Navegação, labels de formulário, botões, rodapé |
| Eyebrow | `--text-eyebrow` | Plus Jakarta Sans | `0.75rem` (`12px`) | `500` | `1.30` | `0.14em` | Rótulos técnicos em caixa alta |
| Micro legal | `--text-micro` | Plus Jakarta Sans | `0.6875rem` (`11px`) | `400` | `1.45` | `0.02em` | Apenas nota secundária de LGPD / direitos autorais |
| Numeral Editorial | `--text-numeral` | Newsreader Variable | `clamp(1.75rem, 1.45rem + 1.1vw, 2.5rem)` (`28–40px`) | `400` | `1.0` | `-0.02em` | Índices `01–08` (`tabular-nums lining-nums`) |

> **Regra de `tabular-nums`:** aplicar a classe `.tabular-nums` obrigatoriamente em números de **CRO-SP**, **telefones**, **WhatsApp**, **CEP**, **horários**, **anos de formação** e **numerais `01–08`**.  
> **Itálico editorial:** reservar `<em>` em *Newsreader* itálico para **uma única palavra-conceito** por título (ex.: *"Precisão ortodôntica em silêncio e *equilíbrio*."*), nunca em frases inteiras.

---

## 4. Grid Responsivo, Espaçamento & Ritmo Vertical

| Breakpoint | Viewport | Colunas | Gutter | Contêiner |
| :--- | :--- | :---: | :---: | :--- |
| Mobile | `375px – 767px` | `4` | `20px` | `100%` com padding lateral `var(--gutter)` |
| Tablet | `768px – 1023px` | `8` | `28px` | `100%` com padding lateral `var(--gutter)` |
| Desktop | `1024px – 1440px+` | `12` | `32px – 40px` | `--container-max: 1280px` (`--container-wide: 1408px` no Hero; `--container-narrow: 864px` no FAQ) |

- **Raios arquitetônicos contidos:** `--radius-xs: 2px` para molduras de foto, botões e badges discretos; `--radius-sm: 4px` para cards e inputs; `--radius-none: 0px` para faixas full-bleed e divisórias. `--radius-full` apenas no botão flutuante circular de WhatsApp e ícones de fechar/ação.
- **Cabeçalho fixo:** altura `76px` desktop (`--header-height`), `64px` mobile (`--header-height-mobile`). `html { scroll-padding-top: calc(var(--header-height) + 1rem); }` garante que âncoras nunca fiquem escondidas sob o menu.

---

## 5. Mapa das 8 Seções da One Page & Navegação

As âncoras do **menu sticky** cobrem os 6 destinos primários: `#inicio`, `#tratamentos`, `#sobre`, `#clinica`, `#duvidas`, `#contato`.

| Nº | Seção | Âncora | Superfície | `content-visibility` | Papel Principal |
| :-: | :--- | :--- | :--- | :--- | :--- |
| `01` | **Hero Split Editorial** | `#inicio` | `--bg-porcelain` | `visible` (acima da dobra) | Proposta de valor, credencial principal, imagem arquitetônica e CTA imediato |
| `02` | **Autoridade & 3 Pilares** | *(sem âncora no nav)* | `--bg-obsidian` (**única faixa dark**) | `auto 420px` | Tradição, técnica autoral PRO-AID e abordagem integrada (DTM/Sono) |
| `03` | **Tratamentos & Especialidades** | `#tratamentos` | `--bg-porcelain` | `auto 1080px` | Grade assimétrica de 6 especialidades + Side-Drawer `<dialog>` detalhado |
| `04` | **Sobre os Profissionais** | `#sobre` | `--bg-mineral` | `auto 760px` | Dr. Douglas & Dr. Guilherme Benedecti, currículo, publicações e CRO-SP |
| `05` | **A Clínica & Guia DTM/Sono** | `#clinica` | `--bg-porcelain` | `auto 1080px` | Experiência no Boqueirão + Guia Orientativo interativo (não diagnóstico) |
| `06` | **Prova Social & Reputação** | *(sem âncora no nav)* | `--bg-mineral` | `auto 420px` | Reputação verificada, trajetória acadêmica e link Google (zero depoimentos inventados) |
| `07` | **FAQ Estratégico** | `#duvidas` | `--bg-porcelain` | `auto 760px` | 10–12 dúvidas reais categorizadas em acordeão suave |
| `08` | **Localização, Horários & Contato** | `#contato` | `--bg-mineral` | `auto 760px` | NAP completo, Map Facade clicável, formulário limpo e rotas |
| — | **Rodapé Institucional** | `<footer>` | `--bg-mineral` (com filete hairline) | `auto 320px` | Responsável Técnico, CRO-SP visível, links rápidos, privacidade e ética CFO |

> Mantemos o `<footer>` sobre `--bg-mineral` com `border-top: 1px solid var(--border-subtle)` para garantir que `--bg-obsidian` apareça **uma única vez** na página (Seção 02), maximizando sofisticação e impacto editorial.

### Comportamento do Scrollspy, Barra de Progresso & CTA
- **Barra de Progresso (`.reading-progress`):** linha fixa de `2px` em `--accent-bronze` no topo absoluto (`z-index: 50`), animada via `animation-timeline: scroll(root block)` em navegadores modernos e fallback JS passivo com `transform: scaleX(var(--scroll-progress))`.
- **Scrollspy:** um único `IntersectionObserver` monitora `#inicio`, `#tratamentos`, `#sobre`, `#clinica`, `#duvidas` e `#contato` com `rootMargin: "-25% 0px -65% 0px"`. O link ativo recebe `aria-current="true"`, acionando o sublinhado hairline bronze via `transform: scaleX(1)`.
- **Header ao rolar:** em `scrollY > 24px`, ativa `background: var(--bg-header-glass)`, `backdrop-filter: blur(12px)` e `border-bottom: 1px solid var(--border-subtle)`. No topo absoluto (`scrollY <= 24px`), permanece transparente sobre `--bg-porcelain`.
- **CTA "Agendar Avaliação":** botão compacto retangular (`border-radius: 2px`), fundo `--accent-primary` (`#264338`), texto `--ink-on-dark`, `min-height: 44px`, abrindo WhatsApp oficial ou ancorando em `#contato` conforme configuração de conversão.

---

## 6. Blueprint Detalhado dos Componentes

### 6.1 Header Sticky & Menu Mobile
- **Desktop (`>= 1024px`):** Esquerda: `monogram-benedecti.svg` (`28×28`) + wordmark em *Newsreader* (`Ortodontia Benedecti`, sem sublinhado). Centro: 6 links `.nav-link` (`Início`, `Tratamentos`, `Sobre`, `A Clínica`, `Dúvidas`, `Contato`). Direita: botão `Agendar Avaliação`.
- **Mobile (`< 1024px`):** Esquerda: monograma + wordmark compacto. Direita: botão hamburger (`icon-menu.svg`, alvo `44×44px`, `aria-expanded`, `aria-controls="mobile-nav"`).
- **Menu Mobile Drawer:** painel lateral em `--bg-porcelain` usando `<dialog>` nativo (`showModal()`), com links em *Newsreader* `26px`, NAP resumido, WhatsApp direto e botão fechar `icon-close.svg`. Travamento de foco e `Esc` nativos.

### 6.2 Seção 01 — Hero Split Editorial (`#inicio`)
- **Layout Desktop (`12 cols`):** `7 cols` texto à esquerda (alinhado verticalmente ao centro, padding superior limpo) | `5 cols` imagem arquitetônica `hero-clinic-architecture.png` (`3:4`) à direita.
- **Layout Mobile:** texto em primeiro lugar (para LCP de texto imediato e clareza de proposta acima da dobra), seguido pela foto em moldura `aspect-ratio: 4 / 3` ou `4 / 5` (`object-position: 50% 42%`).
- **Conteúdo:**
  1. Eyebrow sóbrio (sem pílula, sem ponto pulsante!): `Boqueirão · Santos, SP`
  2. `<h1>` em `--text-display`, máximo 3 linhas curtas, com uma única palavra em itálico elegante.
  3. Subtítulo `--text-lead` (`max-width: 48ch`, `--ink-secondary`).
  4. Linha de CTAs: primário `Agendar Avaliação` (WhatsApp, `--accent-primary`) + secundário textual com seta hairline `Explorar Tratamentos →` (`#tratamentos`).
  5. Filete hairline + rodapé discreto do Hero com credencial de autoridade e CRO-SP em `--ink-muted` (`.tabular-nums`).
- **Mídia LCP:** `<img src="..." width="864" height="1152" loading="eager" fetchpriority="high" decoding="async" />` sem `reveal-on-scroll` ocultando opacidade inicial (sempre visível no *first paint*!).

### 6.3 Seção 02 — Faixa de Pilares de Autoridade (`--bg-obsidian`)
- **Estrutura:** contêiner `--container-max`, grade horizontal `3 colunas` em desktop (`1 coluna` em mobile) separada por linhas verticais `1px solid var(--border-on-dark)`.
- **Cada pilar:** numeral `01`, `02` ou `03` em `--accent-bronze-on-dark` (`8.03:1`), ícone fino opcional (`20×20`, `stroke-width: 1.25` em `--accent-sage-on-dark`), título em *Newsreader* `22px` (`--ink-on-dark`) e 2–3 linhas objetivas em `--ink-on-dark-secondary`.
- **Respiro:** `--section-py-compact`, zero cards com borda completa — pureza tipográfica de alto contraste.

### 6.4 Seção 03 — Tratamentos & Especialidades (`#tratamentos`) + Side-Drawer `<dialog>`
- **Introdução da Seção:** layout editorial 2 colunas (`eyebrow + H2` à esquerda | resumo conciso + nota ética à direita) + imagem horizontal **`orthodontic-precision-detail.png`** (`4:3`) em moldura larga sutil no card de destaque ou faixa de abertura dos alinhadores/PRO-AID.
- **Grade Assimétrica de 6 Cards:**
  - Desktop: grade `12 colunas` criando cadência de revista:
    - Linha 1: Card 1 (**Alinhadores / Invisalign**, `7 cols`, acompanha `orthodontic-precision-detail.png` em recorte `16/10` ou `4/3`) + Card 2 (**Aparelhos Estéticos & Lingual**, `5 cols`).
    - Linha 2: Card 3 (**Sistema Autoral PRO-AID**, `5 cols`, acento lateral fino bronze `--accent-bronze-hairline` e destaque editorial) + Card 4 (**Ortodontia Interceptativa, Adulta & Ortognática**, `7 cols`).
    - Linha 3: Card 5 (**ATM, DTM, Bruxismo & Dor Orofacial**, `6 cols`) + Card 6 (**Odontologia do Sono — Ronco & Apneia**, `6 cols`).
  - Tablet (`768px–1023px`): `2 colunas` simétricas.
  - Mobile: `1 coluna` com `gap: 16px`.
- **Anatomia do Card:** fundo `--bg-surface`, borda `1px solid var(--border-subtle)`, `--radius-sm`, padding `clamp(1.5rem, 1.2rem + 1vw, 2.25rem)`. Contém índice `01`–`06` (`tabular-nums`), título H3 serifado, descrição curta (2–3 linhas), link de ação `Ver detalhes clínicos ↗` (`<button type="button">`). Hover sutil apenas em `border-color` e deslocamento `2px` da seta (`transform`), **sem elevação pesada**.
- **Side-Drawer Nativo (`<dialog class="drawer-dialog">`):**
  - Abre à direita (`width: min(100vw, 36rem)`, `height: 100dvh`), transição `translate3d(100%,0,0) → 0` em `420ms --ease-editorial` com backdrop `--bg-scrim`.
  - Cabeçalho sticky interno com eyebrow da categoria, título H3 serifado e botão fechar `44×44px` (`aria-label="Fechar detalhes"`).
  - Corpo rolável contendo:
    1. Descrição clínica clara e acolhedora.
    2. Lista **Indicações principais** (filetes sutis).
    3. Lista **Benefícios clínicos** (sem promessas garantidas — Compliance CFO).
    4. Bloco educacional **Casos Clínicos Tratados** (Agenesia, Classe II, Mordida Aberta, etc. — em texto técnico acessível, **sem** fotos intraorais gráficas!).
  - Rodapé sticky interno com botão primário `--accent-primary` **WhatsApp Contextual** (`Agendar conversa sobre [Tratamento]`), com `href` pré-preenchido específico da especialidade.

### 6.5 Seção 04 — Sobre os Profissionais (`#sobre`)
- **Fundo:** `--bg-mineral` (`#EFECE6`).
- **Layout:** 2 blocos editoriais equilibrados (Dr. Douglas Benedecti e Dr. Guilherme Benedecti) empilhados em split alternado (`foto | bio`) no desktop ou 2 colunas simétricas com *mat* de galeria.
- **Proteção Estrita da Resolução Real dos Retratos do Wix (ZERO upscale/pixelação):**
  Os arquivos originais exportados do Wix podem variar bastante em resolução. O layout **nunca** deve forçar um retrato pequeno a preencher 50% da tela. Adote a matriz abaixo com base em `naturalWidth` registrado no `manifest.json`:

  | Resolução Natural do Retrato | Tratamento de Moldura (*Gallery Mat*) | `width` Máxima Renderizada | Regra de CSS |
  | :--- | :--- | :--- | :--- |
  | **Baixa** (`< 450px`) | Retrato em moldura interna (`--bg-surface` ou `--bg-porcelain`, padding `12px–16px`, hairline `1px`) dentro de um *mat* editorial `--bg-mineral` | `<= naturalWidth` (máx. `1.0x`, sem esticar!) | `width: auto; max-width: min(100%, <naturalWidth>px); aspect-ratio` nativo |
  | **Média** (`450px – 799px`) | Coluna dedicada estreita (`4 cols` desktop) com `max-width` ancorado a `min(100%, 420px)` ou `1.1x` do original | Teto absoluto `1.15x` de `naturalWidth` | `aspect-ratio: 4 / 5; object-fit: cover; object-position: 50% 20%;` |
  | **Alta** (`>= 800px`) | Split editorial pleno (`5 cols`), crop arquitetônico limpo | Até `520px` (1x–2x Retina nítido) | `aspect-ratio: 4 / 5; object-fit: cover; object-position: 50% 18%;` |

  - **Harmonia cromática:** caso os retratos do Wix tenham iluminação distinta do site, aplique unificação sutil não destrutiva `filter: saturate(0.86) contrast(1.03);` (ou `grayscale(0.18) saturate(0.82)` se os fundos forem muito díspares), jamais filtros dramáticos ou preto-e-branco artificial caso perca naturalidade médica.
  - **Hierarquia textual da bio:** Nome (H3 *Newsreader*), **CRO-SP exato confirmado** em `.tabular-nums` (nunca omitir ou inventar!), especialização/docência/autoria PRO-AID, currículo resumido e eventual lista expansível de publicações (`<details>`).

### 6.6 Seção 05 — A Clínica & Guia Orientativo de Sinais e Sintomas (`#clinica`)
- **Parte A — O Espaço & Jornada do Paciente (Split 6/6):**
  - Imagem **`clinical-suite-minimal.png`** (`4:3`) com parallax sutil GPU-accelerated (`--parallax-y` máximo `±18px`) e legenda arquitetônica discreta em `--ink-muted` (*"Ambiente projetado para serenidade, ergonomia e rigor de biossegurança — Boqueirão, Santos."*).
  - À direita: 3 ou 4 passos da jornada de atendimento (`Avaliação Detalhada` → `Planejamento Individualizado` → `Acompanhamento de Precisão`) em lista com numerais hairline.
- **Parte B — Guia Orientativo de Sinais e Sintomas (DTM & Sono):**
  - Superfície `--bg-surface`, borda `1px solid var(--border-subtle)`, `--radius-sm`, sem aparência de "quiz viral".
  - Seletor em **2 abas acessíveis** (`role="tablist"`, `role="tab"`, `aria-selected`, navegação por setas ←/→): `DTM & Dor Orofacial` e `Ronco & Qualidade do Sono`.
  - Lista limpa de sinais observáveis (`checkbox` estilizado acessível `44×44px` hit target), contagem calma e mensagem **estritamente orientativa** (*ex.: se 0 marcados, manter acompanhamento regular; se 1–2 ou 3+, sugerir conversa com especialista*).
  - **Aviso Ético Obrigatório (CFO):** bloco visível logo abaixo em `--bg-porcelain` com filete lateral `--accent-bronze` informando explicitamente que *este guia tem caráter apenas educacional/orientativo, não constitui diagnóstico clínico e não substitui avaliação presencial com cirurgião-dentista ou médico especialista.*
  - Botão discreto de WhatsApp que inclui de forma neutra os itens marcados (ou apenas o tema selecionado — sem expor dados sensíveis automaticamente sem ação explícita do usuário!).

### 6.7 Seção 06 — Prova Social & Trajetória Verificada
- **Fundo:** `--bg-mineral` (faixa editorial enxuta, `--section-py-compact`).
- **Política anti-invenção:**
  - *Caso existam depoimentos reais confirmados no Wix:* exibir em grade tipográfica de 2 ou 3 colunas com aspas finas *Newsreader*, nome/iniciais exatamente como publicados e data/origem.
  - *Caso não existam depoimentos textuais no Wix:* exibir **3 indicadores factuais e verificáveis** (anos de experiência / formação confirmada, técnica autoral publicada, área de atuação integrada) + link externo `Ver avaliações verificadas no Google ↗` (`rel="noopener noreferrer"`). **Nunca inventar estrelas, notas ou citações fictícias.**

### 6.8 Seção 07 — FAQ Estratégico (`#duvidas`)
- **Largura:** `--container-narrow` (`864px`) centralizado, criando leitura calma.
- **Filtro de categorias (opcional/discreto):** botões hairline/texto tipo aba (`Todas`, `Primeira Consulta`, `Aparelhos`, `PRO-AID`, `DTM & Sono`) com indicador ativo em `--accent-primary`.
- **Acordeão suave:**
  - Cada item separado apenas por `border-bottom: 1px solid var(--border-subtle)` (sem caixas individuais fechadas!).
  - Botão `<button aria-expanded="false" aria-controls="faq-panel-X">` com pergunta em *Newsreader* ou *Plus Jakarta Sans* `17px` peso `500` e ícone `icon-plus.svg` (`20×20`) que gira `45deg` suavemente.
  - Animação via `grid-template-rows: 0fr → 1fr` (`.accordion-panel`), evitando *height reflow* brusco e `max-height` arbitrário.

### 6.9 Seção 08 — Localização, Horários & Contato (`#contato`)
- **Fundo:** `--bg-mineral` (`#EFECE6`).
- **Layout Desktop (`12 cols`):**
  - **Coluna Esquerda (`5 cols`):** NAP completo em texto puro (`.tabular-nums`): endereço `Av. Conselheiro Nébias, 580, cj. 21 — Boqueirão, Santos/SP, CEP 11045-002`, telefone `(13) 3232-1720` (`tel:`), WhatsApp `(13) 99157-5748`, horários de atendimento (sinalizando qualquer lacuna caso pendente de confirmação), e-mail (se confirmado), redes sociais e botão `Traçar rota no Google Maps ↗`.
  - **Coluna Direita (`7 cols`):**
    1. **Map Facade Clicável** (`aspect-ratio: 16 / 9`, borda hairline `--border-subtle`): visual minimalista em porcelana/mineral com `icon-map-pin.svg`, endereço, coordenadas/bairro e botão `Carregar mapa interativo`. **O `<iframe>` do Google Maps só é inserido no DOM após clique**, eliminando ~400KB+ de scripts e cookies de terceiros no carregamento inicial!
    2. **Formulário Limpo:** apenas campos essenciais (`Nome`, `Telefone / WhatsApp`, `Assunto / Interesse` em `<select>`, `Mensagem opcional`), labels visíveis acima dos inputs (nunca apenas *placeholder*), bordas `1px solid var(--border-strong)`, foco `--accent-primary`, feedback de erro acessível (`aria-invalid` + `aria-describedby` em `--status-error`) e envio que gera confirmação limpa + link/abertura para WhatsApp ou endpoint configurado.

### 6.10 Rodapé Institucional (`<footer>`)
- Fundo `--bg-mineral`, separado da Seção 08 por `1px solid var(--border-subtle)`.
- Grade de 4 zonas:
  1. Monograma `monogram-benedecti.svg` + nome da clínica + breve posicionamento.
  2. Navegação rápida (âncoras `#inicio`..`#contato`).
  3. Endereço & Canais diretos (`.tabular-nums`).
  4. **Bloco Ético Obrigatório (CFO):** *Responsável Técnico* e número exato do **CRO-SP** confirmado em destaque legível (`14px`, `--ink-primary`), referência de privacidade/LGPD e ano dinâmico (`© 2026 Clínica de Ortodontia Benedecti`).

### 6.11 Botão Flutuante de WhatsApp (FAB Discreto)
- Posição: `fixed; right: clamp(1rem, 2vw, 1.75rem); bottom: calc(clamp(1rem, 2vw, 1.75rem) + env(safe-area-inset-bottom));` (`z-index: 60`).
- Aparência: círculo `52×52px` (ou pílula compacta em desktop se desejado, preferivelmente círculo limpo para máxima discrição) em `--accent-primary` (`#264338`) com `--shadow-float` e `icon-whatsapp.svg` (`22×22`, `--ink-on-dark`).
- Comportamento: **sem animação de pulso, sem bounce, sem badge vermelho de notificação falsa**. Apenas `transition: background-color 180ms, transform 180ms` no hover (`scale(1.03)`). `aria-label="Falar com a Clínica Benedecti no WhatsApp"`. Ocultar ou reduzir interferência automaticamente quando o `<dialog>` do Drawer ou do Menu Mobile estiver aberto.

---

## 7. Orçamento de Movimento 60fps & Acessibilidade

### Regras de Performance de Animação
- **Propriedades permitidas:** apenas `transform` e `opacity` (compositor GPU). Proibido animar `top`, `left`, `width`, `height`, `margin`, `padding` ou `box-shadow` continuamente.
- **Scroll listener:** se necessário (fallback para `scroll-timeline` e parallax sutil), usar um **único** listener `{ passive: true }` com `requestAnimationFrame` coalescido (`ticking` guard).
- **Reveals (`.reveal-on-scroll`):** um único `IntersectionObserver` (`threshold: 0.12`, `rootMargin: "0px 0px -48px 0px"`), aplicando `.is-visible` e imediatamente chamando `unobserve(entry.target)`. Sempre usar classe `.js-motion` no `<html>` para fallback imediato quando JS não executar.
- **Hero nunca oculto:** nenhuma imagem ou texto acima da dobra recebe `.reveal-on-scroll` iniciando em `opacity: 0`.
- **Orçamento de Parallax:** deslocamento vertical máximo de `±18px` em `clinical-suite-minimal.png` com `scale(1.06)` para jamais expor bordas vazias.
- **Zero CLS:** todas as imagens possuem `width` e `height` intrínsecos + `aspect-ratio` CSS; seções abaixo da dobra usam `content-visibility: auto` com `contain-intrinsic-size` calibrado.

### Checklist de Acessibilidade (WCAG 2.1 AA)
- [x] Contrastes verificados matematicamente (mínimo `>= 5.48:1` em texto corrido/muted sobre todos os fundos claros e `>= 8.03:1` sobre obsidian).
- [x] `:focus-visible` nítido de `2px` em `--accent-primary` (ou `--accent-bronze-on-dark` sobre obsidian), nunca removido.
- [x] Link `Ir para o conteúdo principal` (`.skip-link`) como primeiro elemento tabulável.
- [x] Alvos interativos `>= 44×44px` em mobile e desktop (ícones, acordeão, checkboxes do guia, fechar drawer).
- [x] Navegação completa por teclado no menu, tabs do Guia DTM/Sono, acordeão FAQ e Side-Drawer `<dialog>` (`Esc` fecha e devolve foco ao botão disparador).
- [x] `@media (prefers-reduced-motion: reduce)` completo em `design-tokens.css` desativando transições, reveals, scroll suave e parallax.
- [x] Hierarquia semântica rígida: único `<h1>` no Hero, `<h2>` por seção, `<h3>` por item/card, `<main>`, `<header>`, `<footer>`, `<nav aria-label="...">`.

---

## 8. Guia de Ativos Editoriais (`src/assets/editorial/`)

### Fotografias Arquitetônicas Master (PNG)
Todas as 3 imagens foram geradas com direção de arte consistente (luz natural costeira quente, porcelana `#F8F6F2`, travertino `#EFECE6`, carvalho claro, eucalipto e bronze fosco), **sem pessoas, sem rostos, sem texto/logos e sem azul hospitalar**.

| Arquivo | Dimensões Master | Proporção | Tamanho Master PNG | Onde Usar | Enquadramento / `alt` Sugerido |
| :--- | :---: | :---: | :---: | :--- | :--- |
| `hero-clinic-architecture.png` | `864 × 1152` | `3:4` | ~1.2 MB | **Seção 01 — Hero Split (`#inicio`)** | Desktop: `aspect-ratio: 4/5` ou `3/4`; Mobile: `aspect-ratio: 4/3`, `object-position: 50% 44%`. `alt="Recepção arquitetônica em pedra travertino, madeira clara e vegetação de eucalipto sob luz natural na Clínica de Ortodontia Benedecti."` |
| `orthodontic-precision-detail.png` | `1152 × 864` | `4:3` | ~1.3 MB | **Seção 03 — Tratamentos (`#tratamentos`)** (card destaque Alinhadores / PRO-AID e/ou cabeçalho do Drawer) | `aspect-ratio: 4/3` (ou `16/10` com `object-position: 45% 50%`). `alt="Alinhador ortodôntico transparente sobre pedra travertino natural ao lado de paquímetro em bronze fosco, simbolizando precisão clínica."` |
| `clinical-suite-minimal.png` | `1152 × 864` | `4:3` | ~1.1 MB | **Seção 05 — A Clínica (`#clinica`)** | `aspect-ratio: 4/3` com parallax sutil (`scale: 1.06`, `±18px`). `alt="Sala clínica minimalista com cadeira ergonômica em couro areia, bancada em travertino e luz natural filtrada por cortinas de linho."` |

> **Pipeline de Build (Fase 2):** os PNGs em `src/assets/editorial/` são *arquivos-mestre*. No Astro/Vite (`astro:assets` / `sharp`), exporte automaticamente em **AVIF e WebP** nas larguras `480w`, `768w` e `1152w` (com `quality: 80–82` WebP / `62–68` AVIF), mantendo a imagem Hero LCP abaixo de `~95 KB` em desktop e `~55 KB` em mobile.

### Ícones Geométricos Ultra-finos (`src/assets/editorial/icons/`)
Conjunto proprietário de **15 SVGs** com traço uniforme `stroke-width="1.25"`, `stroke-linecap="round"`, `stroke-linejoin="round"` e `stroke="currentColor"` (zero ícones de dente!):
- **Identidade:** `monogram-benedecti.svg` (`40×40`, arco arquitetônico duplo que evoca simultaneamente o portal do Hero e a harmonia de arcos ortodônticos).
- **Navegação & UI:** `icon-arrow-up-right.svg`, `icon-arrow-right.svg`, `icon-plus.svg`, `icon-close.svg`, `icon-menu.svg`.
- **Contato & Localização:** `icon-phone.svg`, `icon-map-pin.svg`, `icon-clock.svg`, `icon-whatsapp.svg`, `icon-instagram.svg`.
- **Pilares & Especialidades (abstratos/clínicos):** `icon-precision-arc.svg` (PRO-AID / Precisão), `icon-moon-quiet.svg` (Sono / Ronco & Apneia), `icon-wave-balance.svg` (ATM / DTM / Equilíbrio), `icon-shield-check.svg` (Rigor Ético / CRO-SP).

---

## 9. Handoff para a Fase 2 (Implementação)
1. Importar `@fontsource-variable/newsreader` (regular + italic) e `@fontsource-variable/plus-jakarta-sans` antes de `src/styles/design-tokens.css`.
2. Incluir `<script is:inline>document.documentElement.classList.add('js-motion');</script>` no `<head>` para habilitar `.reveal-on-scroll` sem causar tela branca em ambientes sem JS.
3. Consumir os dados estruturados de `src/data/clinicContent.ts` (Agente 1) garantindo que **CRO-SP**, **Responsável Técnico**, **horários** e **eventuais lacunas** sejam refletidos fielmente.
4. Consultar `/home/antigravity/wix-archive/manifest.json` ao integrar retratos dos profissionais na Seção 04, aplicando rigorosamente a tabela de *Gallery Mat* da Seção 6.5 deste documento.
