# Mapa de Conteúdo, Curadoria Clínica e Copywriting — Ortodontia Benedecti

> **Documento gerado na Fase 1 (Extração, Curadoria & Ética CFO)** para a migração de `https://www.ortodontiabenedecti.com.br/` (Wix Thunderbolt) para uma **One Page estática de clínica odontológica boutique**.
> Data da extração: 28/12/2026 · Total de URLs extraídas: **22/22** (+ 4 sitemaps XML) · Total de mídias baixadas em resolução original: **56/56** (`4,73 MB`).

---

## 1. Resumo Executivo da Auditoria

- **Todas as 22 URLs dos sitemaps Wix** (`pages-sitemap.xml`, `blog-posts-sitemap.xml`) foram baixadas integralmente em `/home/antigravity/wix-archive/raw-pages/` com HTTP 200. Foram descobertos apenas **4 links internos adicionais** de taxonomia do blog (`/blog/archive/2014/10`, `/blog/hashtags/aparelhoinvisível`, `/blog/hashtags/dicas`, `/blog/hashtags/infográfico`), sem conteúdo próprio além do único post de 2014.
- **Todas as 56 imagens únicas** referenciadas via `static.wixstatic.com/media/` foram baixadas em resolução nativa (sem sufixos de compressão `/v1/fill/...` ou `/v1/fit/...`, 0 fallbacks) em `/home/antigravity/wix-archive/images/`, catalogadas em `/home/antigravity/wix-archive/manifest.json`.
- **Depoimentos textuais no site Wix:** **zero**. Não há testemunhos ou avaliações escritas em nenhuma das 22 páginas. Em contrapartida, o **Google Perfil da Empresa** (`Clínica de Odontologia Benedecti`, Av. Conselheiro Nébias, 580 - Conjunto 21 - Boqueirão, Santos - SP) registra avaliação pública de **5,0 / 5,0 em 34 avaliações**. Em conformidade ética e factual, **nenhum depoimento foi inventado**.
- **Ética CFO (Resoluções CFO 118/2012 e 196/2019):**
  - Visibilidade clara de nome profissional e **CRO-SP** verificados.
  - Remoção de fotos clínicas intraorais de "antes e depois" (muitas delas com afastadores labiais e rostos de menores pixelizados) — convertidas em resumos educacionais de **"Indicações Clínicas & Casos Tratados"** dentro dos drawers de tratamento.
  - Remoção de promessas de resultado, superlativos comerciais ("mais rápido do mercado", "melhores profissionais") e apelos de preço/promoção.
  - Correção de inconsistência científica legada no FAQ de ronco e apneia (pergunta 16 contradizia a pergunta 05 sobre o papel do aparelho intraoral de avanço mandibular).
  - Transformação dos antigos "testes" (`/teste-dores-atm` e `/teste-disturbio-sono`) em um **Guia Orientativo de Sinais e Sintomas (DTM & Sono)** estritamente educativo e não diagnóstico, com aviso clínico explícito.

---

## 2. Credenciais, CRO-SP, NAP e Lacunas para Confirmação do Cliente

### 2.1 Profissionais e Registros Confirmados

| Profissional | CRO-SP Confirmado | Fonte de Verificação | Currículo Lattes (CNPq) | Observações / Pontos de Atenção |
| --- | --- | --- | --- | --- |
| **Dr. Douglas Benedecti** (Responsável Técnico sugerido) | **CRO-SP 22.747** | `/douglas-benedecti` (`CRO: 22.747`) e perfil Doctoralia (`CRO SP-CD-22747`) | `http://lattes.cnpq.br/2804839377111635` | Formado em 1981 (UNIMES/Santos). Mestre em Odontologia; Especialista em Ortodontia e Ortopedia Funcional dos Maxilares; pós-graduado em Dor Orofacial/DTM; criador da Técnica Colitti-Benedecti (Sistema PRO-AID). Confirmar formalmente se é o Responsável Técnico registrado no CRO-SP. |
| **Dr. Guilherme Maluf Palei Benedecti** | **CRO-SP 94.804** | `/guilherme-benedecti` (`CRO: 94.804`) | `http://lattes.cnpq.br/3536575840944315?id=K4272162P1` | Formado em 2007 (FORP-USP). **Lacuna editorial no Wix:** o resumo lista "Mestrado em Odontologia" e "Especialista em Dor Orofacial / DTM", enquanto o texto corrido ainda menciona "Atualmente... desenvolve atividade como mestrando na cadeira de Bio Odontologia na UNIB/SP" (texto antigo). Confirmar titulação atual concluída (Mestre, especialista em Ortodontia, etc.) antes de publicar em definitivo. |
| **Pessoa Jurídica / Clínica (EPAO / CL)** | **Não encontrado** | Ausente em todas as 22 páginas Wix e busca pública | — | **LACUNA CRÍTICA (CFO):** caso a clínica possua registro de pessoa jurídica no CRO-SP (EPAO/CL), informar número exato para exibição obrigatória no rodapé junto ao Responsável Técnico. **Nenhum número foi inventado.** |

### 2.2 NAP (Nome, Endereço, Telefone) e Divergências Identificadas

| Campo | Valor Adotado na Nova One Page | Origem / Divergência Encontrada | Status |
| --- | --- | --- | --- |
| Nome institucional | **Ortodontia Benedecti** (razão/perfil Google: **Clínica de Odontologia Benedecti**) | Wix usa "Ortodontia Benedecti" / "Clínica de Ortodontia Benedecti"; Google Perfil usa "Clínica de Odontologia Benedecti". | Confirmado (usar ambos com naturalidade; Schema `Dentist` + `alternateName`). |
| Logradouro | **Av. Conselheiro Nébias, 580, cj. 21** | Consistente no rodapé Wix e no Google Perfil da Empresa. | Confirmado |
| Bairro | **Boqueirão** | **Divergência corrigida:** rodapé Wix e Google Perfil indicam **Boqueirão**, mas o JSON-LD legado gerado pelo Wix indicava erroneamente **"Paquetá"**. | Corrigido para **Boqueirão** |
| Cidade / UF | **Santos - SP** | Consistente em todas as fontes. | Confirmado |
| CEP | **11045-002** | **Divergência corrigida:** o JSON-LD do Wix listava `11045-000` (CEP genérico antigo), enquanto múltiplos estabelecimentos no edifício nº 580 confirmam **11045-002**. | Confirmar com o cliente / conta dos Correios |
| Coordenadas GPS | `-23.9593194, -46.3232617` | Extraídas do objeto `businessLocationCoordinates` no Wix (`-23.9593194, -46.32326169999999`). | Confirmado |
| Telefone fixo | **(13) 3232-1720** | Consistente em todas as 22 páginas Wix e no Google Perfil. | Confirmado |
| WhatsApp | **(13) 99157-5748** (`https://wa.me/5513991575748`) | Consistente no cabeçalho/rodapé e link `wa.me/5513991575748` nas 22 páginas. | Confirmado |
| Horário de atendimento | **Segunda a sexta, das 9h às 18h** *(pendente confirmação)* | **Divergência encontrada:** Google Perfil informa `Segunda a sexta, 9h às 18h (sáb/dom fechado)`. Já `/contato` no Wix dizia `2a à 6a das 8am às 12am / 14h às 18h` (com provável erro de digitação em "12am"). | **Marcar para confirmação do cliente** |
| E-mail institucional | **Não localizado** | Ausente em todas as 22 páginas (apenas formulário Wix). | **Pendente confirmação** |
| YouTube | `https://www.youtube.com/@benedecti` (`MrBene`) | Vídeos embedados em `/colagem-indireta-1`: Parte 1 (`1uIOxND_hSc`) e Parte 2 (`U3Tqrw5qskE`). | Confirmado |
| Facebook / Instagram | **Sem link ativo no Wix** | Meta tags antigas citavam `fb_admins_meta_tag="ortodontiabenedecti"` e `fb:pages="373579796011731"`, sem URL ativa renderizada. Nenhum perfil Instagram localizado. | **Pendente confirmação** |
| Avaliações Google | **5,0 / 5,0** (34 avaliações) | Google Perfil da Empresa (`place_infos` via busca pública em 28/12/2026). | Confirmado (atualizar periodicamente ou linkar diretamente ao Google) |

### 2.3 Vídeos YouTube Extraídos (oEmbed verificado)

1. `1uIOxND_hSc` — *Colitti Benedecti - Indirect Bonding Orthodontic Technique / Colagem Indireta de Bráquetes PART 1* (`@benedecti`) — origem: `/colagem-indireta-1`.
2. `U3Tqrw5qskE` — *Colitti Benedecti - Indirect Bonding Orthodontic Technique / Colagem Indireta de Bráquetes PART 2* (`@benedecti`) — origem: `/colagem-indireta-1`.
3. `Cn-HqQE2zzY` — *Invisa é | Você sabe o que é um alinhador Invisalign®?* (`@invisalignbrasil`, institucional externo) — origem: `/invisalign-aparelho-transparente`.

---

## 3. Inventário Completo URL por URL (22 páginas Wix)

| # | URL Antiga Wix | Título Original | Tamanho HTML / Conteúdo Principal | Destino / Aproveitamento na One Page |
| --- | --- | --- | --- | --- |
| 1 | `/` | Home | 470 KB · Banner "Faça um auto-exame de dor orofacial" + menu/rodapé. | `#inicio` (Hero + Autoridade + Pilares) |
| 2 | `/ortodontistas` | Corpo de Profissionais | 454 KB · Cards de Dr. Douglas (retrato 505×673) e Dr. Guilherme (retrato 316×422). | `#sobre` |
| 3 | `/douglas-benedecti` | Douglas Benedecti | 485 KB · Bio completa (1981 UNIMES, Ricketts/AAO, docência UNIMES/Lusíadas/UNISANTA/ACDRP/IBTB, PRO-AID, 2 artigos científicos, CRO 22.747, Lattes). | `#sobre` (Perfil Dr. Douglas) |
| 4 | `/guilherme-benedecti` | Guilherme Benedecti | 485 KB · Bio completa (2007 FORP-USP, DTM UNISANTA, USP adultos, ILAPEO mini-implantes, IFP Hospital Ana Costa, PRO-AID, CRO 94.804, Lattes). | `#sobre` (Perfil Dr. Guilherme) |
| 5 | `/especialidades` | Especialidades | 456 KB · Índice com 3 frentes: Ortodontia, Dor Orofacial/DTM, Ronco & Apnéia. | `#tratamentos` (expandido em 6 frentes boutique) |
| 6 | `/ortodontia` | Ortodontia | 488 KB · Definição + 5 má-oclusões ilustrativas (maxila retraída, mordida cruzada, dentes espaçados, apinhados). | `#tratamentos` (Cards Ortodontia) |
| 7 | `/tipos-de-aparelhos` | Tipos de Aparelhos | 501 KB · Invisalign, Metálico, Lingual, Safira, Cerâmica/Porcelana + nota sobre aparelho estético e colagem Colitti-Benedecti. *(Iframe Accordion legado sem texto adicional).* | `#tratamentos` (Cards & Drawer de Aparelhos) |
| 8 | `/invisalign-aparelho-transparente` | Invisalign | 553 KB · Funcionamento, indicações (apinhamento, espaçamento, cruzada, maxila), uso 20–22h/dia, troca ~2 semanas, attachments, desconforto, vídeo Invisalign Brasil. | `#tratamentos` (Drawer Alinhadores Transparentes / Invisalign) |
| 9 | `/colagem-indireta-1` | Técnica de Colagem de Bráquete | 458 KB · Técnica autoral Colitti-Benedecti (Sistema PRO-AID): fase laboratorial/clínica, 7 benefícios clínicos e 2 vídeos YouTube (`@benedecti`). | `#tratamentos` (Drawer Sistema Autoral PRO-AID) |
| 10 | `/casos-antes-e-depois` | Galeria de Casos Clínicos | 536 KB · 10 séries clínicas (Agenesia do 12, Mordida Aberta Esquelética/Ortognática, Prognatismo Classe III, Mordida Aberta + DTM + Apneia, Protrusão Maxilar I/II/III, Mordida Profunda Classe II div. 2, Mordida Cruzada Bilateral, Alinhador). | `#tratamentos` (**Apenas texto educacional** de Indicações Clínicas & Casos Tratados; **imagens arquivadas fora da One Page**) |
| 11 | `/faqs-ortodontia` | FAQs Ortodontia | 459 KB · 10 perguntas/respostas (duração, hereditariedade, alimentação, manchas/placa, adultos, idade infantil ~6 anos, DTM/bruxismo, custo individualizado). *(No Wix, os títulos 03 e 04 estavam desalinhados com as últimas respostas).* | `#duvidas` (FAQ curado) |
| 12 | `/atm-e-dor-orofacial` | ATM & Dor Orofacial | 450 KB · Apresentação de ATM/DTM e reflexos em cabeça/face. | `#tratamentos` (Drawer ATM, DTM, Bruxismo & Dor Orofacial) |
| 13 | `/perguntas-dores-faciais` | FAQs Dor Orofacial / DTM | 475 KB · 16 perguntas/respostas (ATM, DTM, ortognática, sintomas, bruxismo e consequências, placa rígida em articulador semi-ajustável, dor de cabeça, estalos, tratamento multidisciplinar). | `#tratamentos` + `#clinica` (Guia DTM) + `#duvidas` |
| 14 | `/teste-dores-atm` | Teste DTM | 444 KB · **Observação importante:** na versão atual do Wix, não havia mais questionário/widget interativo embutido — apenas texto introdutório ("Sua dor de Cabeça pode ser uma DTM... 9 em cada 10 pessoas com DTM são mulheres") e CTAs. | `#clinica` (Guia Orientativo de Sinais e Sintomas — lista baseada em `/perguntas-dores-faciais` #05 + bruxismo) |
| 15 | `/ronco-e-apneia` | Ronco e Apneia | 447 KB · Definição de ronco e apneia respiratória. | `#tratamentos` (Drawer Odontologia do Sono) |
| 16 | `/faqs-ronco-e-apnia` | FAQs Ronco e Apneia *(typo legado `apnia`)* | 464 KB · 19 perguntas/respostas (causas, riscos, polissonografia, CPAP, aparelhos intraorais de avanço mandibular, 10 regras de higiene do sono, sintomas diurnos, crianças, uso contínuo). *(Contradição antiga entre Q05 e Q16 corrigida com rigor clínico).* | `#tratamentos` (Drawer Sono) + `#duvidas` |
| 17 | `/teste-disturbio-sono` | Teste Distúrbio do Sono | 448 KB · **Escala de Sonolência de Epworth** completa (8 situações, escala 0–3, faixas de orientação >10 e >15 + ressalva da polissonografia). | `#clinica` (Aba "Sono & Epworth" do Guia Orientativo) |
| 18 | `/perguntas-mais-comuns` | Perguntas Mais Comuns | 453 KB · Hub com links para os 3 FAQs (Ortodontia, DTM, Ronco/Apneia). | `#duvidas` |
| 19 | `/contato` | Contato | 478 KB · Telefone, formulário (Nome*, Email*, Telefone, Mensagem), endereço, horário (`2a à 6a das 8am às 12am / 14h às 18h` — ver divergência com Google). | `#contato` |
| 20 | `/obrigado` | Obrigado | 446 KB · Página de confirmação pós-formulário Wix. | `#contato` (estado inline de envio / redirecionamento 301) |
| 21 | `/blog` | Blog | 850 KB · Índice contendo apenas 1 post (outubro de 2014). | `#tratamentos` (conteúdo absorvido em Alinhadores; 301 para `#tratamentos`) |
| 22 | `/single-post/2014/10/28/porque-usar-um-aparelho-transparente` | Post 2014 | 815 KB · Breve texto de apresentação + infográfico vertical de 2014 (`82eb23_3c767d0246784aa9aaabbe3232d81dd7.jpg`, 555×2217). | `#tratamentos` (301 para `#tratamentos`) |

---

## 4. Auditoria de Assets Baixados (`/home/antigravity/wix-archive/images/`)

Total: **56 arquivos originais** (`4,73 MB`), catalogados individualmente em `/home/antigravity/wix-archive/manifest.json`.

| Categoria (`aesthetic_fit`) | Qtd. | Arquivos de Destaque | Diretriz para a One Page Boutique |
| --- | --- | --- | --- |
| `APROVADO_COM_TRATAMENTO` | 2 | `82eb23_b6761ec268db5b25c860bde76e42fd2f.jpg` (Dr. Douglas, **505×673**) · `82eb23_9fd8e7715b3041b1b4c46ea6c51f4831.jpg` (Dr. Guilherme, **316×422**) | **Únicos retratos reais disponíveis.** Respeitar dimensões máximas nativas sem upscaling (`Dr. Douglas` até ~380–420px; `Dr. Guilherme` até ~280–316px). Como um possui fundo branco e o outro fundo preto, aplicar tratamento editorial harmônico (ex.: P&B quente/duotone sutil) ou programar nova sessão fotográfica unificada com o cliente. |
| `APROVADO_REFERENCIA` | 1 | `82eb23_3d1e1ee8c1745df26717eb96f0d13340.png` (Logo "B" circular, **1024×768**) | Referência oficial de marca. Recolorir/vetorizar como monograma SVG fino na paleta verde-sálvia/obsidian/bronze (`#264338` / `#8C6D46`). |
| `ARQUIVO_REFERENCIA` | 2 | `82eb23_8a20c117cf447131280c857f5681a7ab.png` (Logo outline branco, 1024×768) · `82eb23_3c767d0246784aa9aaabbe3232d81dd7.jpg` (Infográfico 2014, 555×2217) | Manter apenas como referência histórica. |
| `ARQUIVO_CLINICO_NAO_PUBLICAR` | 26 | Séries fotográficas de `/casos-antes-e-depois` (`851×511` cada) | **NÃO publicar na landing page boutique.** Contêm fotos intraorais com afastadores labiais, radiografias e retratos de menores com rosto pixelizado — contraindicadas para estética boutique e sensíveis sob a ótica ética (Res. CFO 196/2019). |
| `NAO_USAR` | 25 | Miniatura `80×100` do Dr. Douglas, fotos stock antigas (dor de cabeça, homem roncando), ilustrações 3D genéricas de arcadas, crânio ATM vermelho, selos/setas Wix, WhatsApp raster, clipart "20 to 22 hrs" em inglês, thumbnail intraoral PRO-AID `320×180`. | Substituir inteiramente por fotografia editorial minimalista (`src/assets/editorial/`) e iconografia SVG stroke fino. |

---

## 5. Mapa de Redirecionamento 301 (Wix → One Page)

> Como fragmentos `#hash` nem sempre são preservados em todos os servidores/proxies da mesma forma, configurar redirecionamentos 301 para a âncora semântica correspondente (ou para `/` quando o ambiente não suportar fragmento) e manter `canonical` apontando para `https://www.ortodontiabenedecti.com.br/`.

| Origem (URL antiga Wix) | Destino (One Page) | Prioridade SEO |
| --- | --- | --- |
| `/ortodontistas` | `/#sobre` | Alta |
| `/douglas-benedecti` | `/#sobre` | Alta |
| `/guilherme-benedecti` | `/#sobre` | Alta |
| `/especialidades` | `/#tratamentos` | Alta |
| `/ortodontia` | `/#tratamentos` | Alta |
| `/tipos-de-aparelhos` | `/#tratamentos` | Alta |
| `/invisalign-aparelho-transparente` | `/#tratamentos` | Alta |
| `/colagem-indireta-1` | `/#tratamentos` | Alta |
| `/casos-antes-e-depois` | `/#tratamentos` | Média |
| `/atm-e-dor-orofacial` | `/#tratamentos` | Alta |
| `/ronco-e-apneia` | `/#tratamentos` | Alta |
| `/teste-dores-atm` | `/#clinica` | Média |
| `/teste-disturbio-sono` | `/#clinica` | Média |
| `/perguntas-mais-comuns` | `/#duvidas` | Média |
| `/faqs-ortodontia` | `/#duvidas` | Alta |
| `/perguntas-dores-faciais` | `/#duvidas` | Alta |
| `/faqs-ronco-e-apnia` | `/#duvidas` | Alta |
| `/contato` | `/#contato` | Alta |
| `/obrigado` | `/#contato` | Baixa |
| `/blog` | `/#tratamentos` | Baixa |
| `/single-post/2014/10/28/porque-usar-um-aparelho-transparente` | `/#tratamentos` | Baixa |
| `/blog/archive/2014/10` | `/#tratamentos` | Baixa |
| `/blog/hashtags/*` | `/#tratamentos` | Baixa |

---

## 6. Arquitetura de Copywriting das 8 Seções (Implementada em `src/data/clinicContent.ts`)

1. **Hero (`#inicio`):** Headline editorial sóbria ("Precisão científica e cuidado sereno em Ortodontia, DTM e Sono"), subtítulo de proposta de valor com mais de quatro décadas de experiência clínica e acadêmica em Santos, credencial verificada (Dr. Douglas Benedecti · CRO-SP 22.747 e Dr. Guilherme Benedecti · CRO-SP 94.804), CTA primário WhatsApp e âncora para `#tratamentos`.
2. **Autoridade & 3 Pilares (`#pilares`):** (01) Tradição & Base Acadêmica desde 1981; (02) Técnica Autoral PRO-AID (Colagem Indireta Colitti-Benedecti); (03) Cuidado Integrado entre Ortodontia, Dor Orofacial/DTM e Odontologia do Sono.
3. **Tratamentos e Especialidades (`#tratamentos`):** 6 frentes completas para cards + Drawer lateral (`<dialog>`):
   1. Alinhadores Transparentes / Invisalign
   2. Aparelhos Estéticos Safira, Cerâmica & Ortodontia Lingual
   3. Sistema Autoral PRO-AID — Colagem Indireta Colitti-Benedecti
   4. Ortodontia Interceptativa, Adulta & Preparo Cirúrgico Ortognático
   5. ATM, DTM, Bruxismo & Dor Orofacial
   6. Odontologia do Sono — Ronco e Apneia
   Cada card contém resumo curto, descrição clínica completa, indicações, benefícios objetivos (sem promessas garantidas), **Indicações Clínicas & Casos Tratados** (extraídos de `/casos-antes-e-depois`), vídeos relacionados quando aplicável e mensagem WhatsApp pré-preenchida.
4. **Sobre os Profissionais (`#sobre`):** Perfis editoriais completos de Dr. Douglas Benedecti (`CRO-SP 22.747`) e Dr. Guilherme Maluf Palei Benedecti (`CRO-SP 94.804`), formação acadêmica, docência, atuação hospitalar (IFP / Hospital Ana Costa), publicações científicas, autoria do PRO-AID e links oficiais da Plataforma Lattes.
5. **A Clínica & Experiência (`#clinica`):** Jornada do paciente no Boqueirão/Santos (escuta clínica → diagnóstico integrado → plano individualizado → acompanhamento) + **Guia Orientativo de Sinais e Sintomas (DTM & Sono)** com 2 abas: checklist educacional de sinais de DTM/Bruxismo e Escala de Sonolência de Epworth (8 itens exatos, 0–3 pontos), sempre com aviso ético não diagnóstico.
6. **Reputação & Trajetória (`#reputacao`):** Bloco honesto **sem depoimentos inventados**, destacando avaliação pública **5,0 / 5,0 no Google (34 avaliações)**, trajetória acadêmica desde 1981, difusão nacional do sistema PRO-AID e link direto para consultar as avaliações reais no Google Maps.
7. **FAQ Estratégico (`#duvidas`):** 12 perguntas e respostas reais, curadas em tom acolhedor e técnico, categorizadas em: Primeira Consulta, Ortodontia & Aparelhos, Sistema PRO-AID, DTM/Bruxismo, Ronco/Apneia e Localização.
8. **Localização, Horários & Contato (`#contato`):** NAP completo em texto puro, horários com nota de confirmação, rota Google Maps, telefone clicável, mensagens pré-preenchidas de WhatsApp por contexto, labels do formulário, YouTube e política de transparência sobre lacunas pendentes (e-mail, EPAO/CL e redes sociais).
