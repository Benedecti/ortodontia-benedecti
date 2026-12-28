# Relatório Técnico — SEO Local, E-E-A-T (YMYL), Compliance CFO e GEO

> **Projeto:** Migração `https://www.ortodontiabenedecti.com.br/` → One Page estática boutique (Astro 5)  
> **Unidade:** Ortodontia Benedecti (*Clínica de Odontologia Benedecti*) — Av. Conselheiro Nébias, 580, cj. 21, Boqueirão, Santos/SP, CEP 11045-002  
> **Data de referência:** 28/12/2026  
> **Princípio arquitetural:** *Single Source of Truth* (`src/data/clinicContent.ts` → `src/data/seoSchema.ts` → `src/components/SeoHead.astro` e `public/llms.txt`)

---

## 1. Resumo dos Entregáveis Criados

| Arquivo | Papel | Validação |
| :--- | :--- | :--- |
| `src/data/seoSchema.ts` | Defaults de SEO, metadados geográficos e grafo JSON-LD `@graph` com 15 nós interconectados | Bundle esbuild OK · 27 `@id`s únicos · 15 referências internas · **0 refs quebradas** · `25.073` bytes |
| `src/components/SeoHead.astro` | Head completo de SEO/OG/Twitter/Geo/GEO com **zero props obrigatórias** e escape XSS seguro (`\u003c`) | Compatível com `BaseLayout.astro` (sem duplicar `<meta charset>` nem `<meta viewport>`) |
| `public/llms.txt` | Guia Markdown factual (padrão `llmstxt.org`) para Gemini, ChatGPT, Perplexity e Claude | Alinhado integralmente a `clinicContent.ts` |
| `public/robots.txt` | Indexação aberta para buscadores clássicos e crawlers de IA + diretiva `Sitemap` | 8 agentes explícitos com `Allow: /` |
| `public/sitemap.xml` | Sitemap XML (schema `0.9`) apontando para a URL canônica `/` | `lastmod: 2026-12-28`, `changefreq: monthly`, `priority: 1.0` |
| `public/favicon.svg` | Monograma minimalista em verde-eucalipto (`#264338`), porcelana (`#F8F6F2`) e bronze champanhe (`#C9AD86`) | XML válido · `viewBox="0 0 64 64"` / `512×512` |
| `public/og-cover.png` | Cartão editorial `1200×630` PNG na paleta oficial com tipografia self-hosted (*Newsreader* + *Plus Jakarta Sans*) e `hero-clinic-architecture.png` | Inspecionado visualmente · RGB `1200×630` · `~279 KB` |
| `docs/SEO-EEAT-GEO-REPORT.md` | Este relatório técnico e checklist pós-build | — |

---

## 2. Estratégia de SEO Local (Santos / Boqueirão — SP)

### 2.1 Metadados Primários e On-Page
- **`<title>` (63 caracteres):** `Ortodontista em Santos e DTM | Ortodontia Benedecti — Boqueirão`
  - Combina palavra-chave transacional principal (`Ortodontista em Santos`), especialidade de alto valor agregado (`DTM`), marca (`Ortodontia Benedecti`) e microlocalização (`Boqueirão`), evitando truncamento em SERPs desktop e mobile.
- **`<meta name="description">` (153 caracteres):** `Ortodontia em Santos/SP (Boqueirão): Invisalign, aparelhos estéticos, Técnica PRO-AID, DTM/bruxismo e ronco/apneia. Dr. Douglas Benedecti, CRO-SP 22.747.`
  - Tom acolhedor, técnico e sem promessas comerciais ou apelos de preço; concentra intenção clínica e sinal imediato de autoridade (CRO-SP).
- **`<link rel="canonical">` e `hreflang`:** URL canônica única `https://www.ortodontiabenedecti.com.br/` com `hreflang="pt-BR"` e `hreflang="x-default"`, consolidando o sinal de ranqueamento da antiga estrutura Wix de 22 páginas.
- **`robots`:** `index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1` (maximiza elegibilidade para snippets ricos e pré-visualizações em Google Discover / AI Overviews).
- **Geo Meta Tags:** `geo.region="BR-SP"`, `geo.placename="Santos"`, `geo.position="-23.9593194;-46.3232617"`, `ICBM="-23.9593194, -46.3232617"`.
- **Open Graph & Twitter Card:** `og:type="website"`, `og:locale="pt_BR"`, `og:image="https://www.ortodontiabenedecti.com.br/og-cover.png"` (`1200×630`, `image/png`, `og:image:alt` descritivo) e `twitter:card="summary_large_image"`.

### 2.2 Correções de NAP e Sinais Geográficos
A auditoria da migração detectou inconsistências no JSON-LD legado gerado pelo Wix, já corrigidas nesta versão:
- **Bairro:** corrigido de `Paquetá` (erro legado Wix) → **`Boqueirão`** (consistente com rodapé, endereço real e Google Perfil da Empresa).
- **CEP:** corrigido de `11045-000` (genérico) → **`11045-002`** *(recomenda-se confirmação final do cliente)*.
- **Nome institucional:** `Ortodontia Benedecti` como `name` e `Clínica de Odontologia Benedecti` (nome oficial no Google Perfil da Empresa) como `alternateName`, mantendo vínculo semântico com a ficha do Google Maps.
- **Área atendida (`areaServed`):** `Santos` (`City`), `Baixada Santista` (`AdministrativeArea`), além dos bairros de proximidade imediata `Boqueirão`, `Gonzaga` e `Embaré` (`Place`).

### 2.3 Preservação de Autoridade na Migração (Redirects 301)
Todas as 22 URLs antigas do Wix (detalhadas em `src/data/clinicContent.ts` → `redirectReference` e em `docs/MAPA-CONTEUDO-E-COPY.md`) devem apontar via redirecionamento **301** para as seções âncora equivalentes (`/#sobre`, `/#tratamentos`, `/#clinica`, `/#duvidas`, `/#contato`) ou para `/` nos proxies que não preservam fragmento `#hash`, mantendo `sitemap.xml` focado exclusivamente na URL canônica ativa.

---

## 3. Arquitetura E-E-A-T para YMYL (Saúde / Odontologia)

Páginas de saúde enquadram-se na categoria **YMYL (*Your Money or Your Life*)** das diretrizes de qualidade do Google, exigindo sinais verificáveis de **Experiência, Especialidade, Autoridade e Confiabilidade**.

1. **Revisão Clínica Explícita no Schema:** a página principal é tipada como `['WebPage', 'MedicalWebPage']` com `reviewedBy` apontando para `#dr-douglas-benedecti`, `lastReviewed: "2026-12-28"`, `datePublished` e `dateModified`.
2. **Entidades `Person` Verificáveis:**
   - **Dr. Douglas Benedecti (`#dr-douglas-benedecti`):** `CRO-SP 22.747` via `EducationalOccupationalCredential` (`recognizedBy`: Conselho Regional de Odontologia de São Paulo), `alumniOf`: UNIMES, `affiliation`: IBTB, `knowsAbout` (incluindo Terapia Bioprogressiva e Técnica Colitti-Benedecti / Sistema PRO-AID) e `sameAs` apontando para o **Currículo Lattes oficial (CNPq)**.
   - **Dr. Guilherme Maluf Palei Benedecti (`#dr-guilherme-benedecti`):** `CRO-SP 94.804`, `alumniOf`: FORP-USP, `affiliation`: Instituto da Face e Pescoço (IFP) — Hospital Ana Costa, especialidade em Dor Orofacial / DTM, capacitação ILAPEO e `sameAs` para o **Currículo Lattes oficial (CNPq)**. *Por rigor factual, não foi afirmado mestrado concluído para Dr. Guilherme devido à divergência editorial encontrada no Wix legado ("Mestrado" vs. "mestrando UNIB/SP").*
3. **Sem Sinais Inventados:**
   - Zero e-mail fabricado.
   - Zero número de EPAO/CL fabricado.
   - Zero Instagram/Facebook inventado em `sameAs` (incluídos apenas YouTube `@benedecti` e Google Maps verificados).
   - Zero depoimentos textuais inventados.

---

## 4. Grafo JSON-LD `@graph` (`src/data/seoSchema.ts`)

| `@id` | `@type` | Principais Conexões / Notas |
| :--- | :--- | :--- |
| `#og-image` | `ImageObject` | `og-cover.png` (`1200×630`, PNG) |
| `#logo` | `ImageObject` | `favicon.svg` (`512×512`, SVG) |
| `#website` | `WebSite` | `publisher: #clinic`, `inLanguage: pt-BR` |
| `#webpage` | `WebPage` + `MedicalWebPage` | `about`/`mainEntity: #clinic`, `reviewedBy: #dr-douglas-benedecti`, `hasPart: [#faq]` |
| `#santos` | `City` | Hierarquia `Santos → São Paulo → Brasil` (reutilizada por `@id` para enxugar payload) |
| `#clinic` | `Dentist` + `MedicalClinic` | `name`, `alternateName`, `foundingDate: 1981`, `telephone`, `address`, `geo`, `openingHoursSpecification`, `contactPoint` (fixo + WhatsApp), `areaServed`, `medicalSpecialty`, `aggregateRating` (`5.0 / 34`), `sameAs`, `founder`, `employee`, `availableService` |
| `#dr-douglas-benedecti` | `Person` | `CRO-SP 22.747`, Lattes, UNIMES, IBTB, `worksFor: #clinic` |
| `#dr-guilherme-benedecti` | `Person` | `CRO-SP 94.804`, Lattes, FORP-USP, IFP/Hospital Ana Costa, `worksFor: #clinic` |
| `#tratamento-alinhadores-invisalign` | `MedicalProcedure` + `Service` | `NoninvasiveProcedure`, `provider: #clinic`, `relevantSpecialty: Dentistry` |
| `#tratamento-aparelhos-esteticos-lingual` | `MedicalProcedure` + `Service` | `NoninvasiveProcedure`, safira, cerâmica e lingual |
| `#tratamento-sistema-pro-aid` | `MedicalProcedure` + `Service` | `NoninvasiveProcedure`, colagem indireta em 2 etapas |
| `#tratamento-ortodontia-interceptativa-cirurgica` | `MedicalProcedure` + `Service` | Interceptativa infantil, adulta e preparo ortognático |
| `#tratamento-atm-dtm-bruxismo` | `MedicalTherapy` + `Service` | Terapia conservadora multidisciplinar em ATM/DTM/bruxismo |
| `#tratamento-odontologia-do-sono` | `MedicalTherapy` + `Service` | Aparelho intraoral integrado à polissonografia médica |
| `#faq` | `FAQPage` | **12 pares `Question`/`Answer` verbatim** de `faqSection.items` (`#faq-01`..`#faq-12`) |

> **Nota técnica sobre `aggregateRating` em `Dentist` / `MedicalClinic`:**  
> Os valores incluídos (`ratingValue: 5`, `bestRating: 5`, `worstRating: 1`, `ratingCount: 34`) correspondem exatamente à avaliação pública verificada no Google Perfil da Empresa em 28/12/2026 (`Clínica de Odontologia Benedecti`), sem nenhuma avaliação textual fabricada. Pela diretriz do Google para *self-serving reviews*, negócios locais não costumam exibir estrelas na SERP orgânica a partir de markup próprio — o nó permanece **válido no Schema.org** e reforça coerência de entidade, mas deve ser mantido sincronizado periodicamente com o Google Perfil da Empresa (ou removido caso o cliente prefira não declarar `aggregateRating` no HTML próprio).

---

## 5. GEO (Generative Engine Optimization) & Crawl

- **`/llms.txt` (`<link rel="alternate" type="text/plain" href="/llms.txt">`):** arquivo em Markdown claro e estruturado segundo a proposta `llmstxt.org`, permitindo que sistemas como Gemini, ChatGPT, Perplexity e Claude citem corretamente:
  - Endereço no Boqueirão, telefone, WhatsApp e horários com ressalva de confirmação;
  - Nomes completos, registros CRO-SP e currículos Lattes de ambos profissionais;
  - Descrição objetiva do Sistema Autoral PRO-AID (com links dos 2 vídeos autorais no YouTube `@benedecti`);
  - Os 6 tratamentos, casos tratados educacionais, guia não diagnóstico (DTM e Epworth) e resumo factual das 12 dúvidas frequentes;
  - Avaliação pública verificada no Google e compliance ético CFO.
- **`/robots.txt`:** permite rastreamento irrestrito (`Allow: /`) para `*`, `Googlebot`, `Bingbot`, `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Google-Extended`, `ClaudeBot` e `Applebot-Extended`, além da referência ao sitemap XML.
- **`/sitemap.xml`:** schema `0.9`, URL canônica única com `lastmod: 2026-12-28`.
- **Segurança contra XSS em JSON-LD:** `SeoHead.astro` substitui `<` por `\u003c` antes de injetar `<script type="application/ld+json">`.

---

## 6. Compliance Ético CFO (Resoluções 118/2012 e 196/2019)

- Zero promessas garantidas de resultado, superlativos comerciais ou descontos/tabelas de preços (`priceRange` omitido intencionalmente do Schema.org).
- Casos clínicos antigos (`/casos-antes-e-depois`) descritos apenas em caráter educacional textual — nenhuma foto intraoral gráfica indexada ou exposta em `og-cover.png`.
- Responsável Técnico (`Dr. Douglas Benedecti — CRO-SP 22.747`) e `Dr. Guilherme Maluf Palei Benedecti (CRO-SP 94.804)` identificados consistentemente em HTML, JSON-LD, `og-cover.png` e `llms.txt`.
- Guias de DTM e Epworth rotulados explicitamente como ferramentas educativas não diagnósticas; polissonografia destacada como padrão médico para diagnóstico definitivo de apneia do sono.

---

## 7. Checklist de Validação Pós-Build & Pendências do Cliente

### Validações técnicas (após deploy ou preview do `dist/`)
- [ ] Conferir no HTML compilado (`dist/index.html`) que `<head>` não possui tags duplicadas (`<meta charset>`, `<meta viewport>`, `<title>`, `<link rel="canonical">`).
- [ ] Validar `dist/index.html` no [Schema.org Validator](https://validator.schema.org/) — confirmar **0 erros** nos 15 nós do `@graph` e resolução completa dos `@id`s.
- [ ] Validar `dist/index.html` no [Google Rich Results Test](https://search.google.com/test/rich-results) — inspecionar elegibilidade de `FAQPage` (observando restrições atuais do Google para sites não governamentais/saúde), `LocalBusiness`/`Dentist` e `Organization`.
- [ ] Testar compartilhamento social (`og-cover.png` `1200×630` acessível via HTTPS público) no Open Graph Debugger / WhatsApp / LinkedIn Post Inspector.
- [ ] Submeter `https://www.ortodontiabenedecti.com.br/sitemap.xml` no **Google Search Console** e no **Bing Webmaster Tools** após a virada de DNS.
- [ ] Confirmar entrega HTTP `200 text/plain` para `/llms.txt`, `/robots.txt` e `application/xml` para `/sitemap.xml`, além de `301` para as 22 rotas legadas do Wix.
- [ ] Verificar consistência visual do `favicon.svg` em abas claras e escuras (Chrome, Safari, Firefox) e gerar opcionalmente `apple-touch-icon.png` (`180×180`) caso desejado em evolução futura.

### Confirmações pendentes com a clínica (antes do lançamento definitivo)
- [ ] **EPAO / CL (pessoa jurídica):** informar número caso a clínica possua registro PJ no CRO-SP, para inclusão no rodapé, `seoSchema.ts` e `llms.txt`.
- [ ] **Horário oficial de atendimento:** confirmar `seg–sex, 9h às 18h` (Google) vs. horário legado do Wix (`8h–12h / 14h–18h`) e atualizar `openingHoursSpecification` se houver intervalo de almoço ou horário distinto.
- [ ] **CEP e endereço:** confirmar `11045-002` junto ao comprovante postal oficial do conjunto 21.
- [ ] **Responsável Técnico formal:** confirmar formalmente Dr. Douglas Benedecti (`CRO-SP 22.747`) como RT registrado no CRO-SP.
- [ ] **Titulação atual do Dr. Guilherme Benedecti:** confirmar conclusão de Mestrado / especialidades adicionais antes de expandir `hasCredential` no JSON-LD e `llms.txt`.
- [ ] **E-mail institucional e redes sociais:** informar e-mail oficial, Instagram e Facebook ativos (se houver) para inclusão em `contactPoint` e `sameAs`.
- [ ] **Sincronização da nota Google:** revisar periodicamente o total de avaliações (`34`) e a nota média (`5,0`) em `clinicContent.ts` para manter HTML, Schema.org e `llms.txt` atualizados.
