/**
 * Conteúdo editorial, dados institucionais e copywriting clínico (CFO-compliant)
 * da Clínica de Ortodontia Benedecti — Santos/SP.
 *
 * Fontes verificadas na migração (28/12/2026):
 * - 22 URLs extraídas de https://www.ortodontiabenedecti.com.br/
 * - Google Perfil da Empresa (Clínica de Odontologia Benedecti, Boqueirão, Santos - SP)
 * - API oEmbed do YouTube (@benedecti e @invisalignbrasil)
 *
 * Compliance ético (Resoluções CFO 118/2012 e 196/2019):
 * - CRO-SP confirmado exibido explicitamente; nenhum registro/EPAO inventado.
 * - Sem promessas garantidas de resultado, preços, descontos ou sensacionalismo.
 * - Acervo de 10 séries clínicas reais em `#casos` com caráter estritamente
 *   educativo e identidade dos pacientes preservada (Res. CFO 196/2019).
 * - Nenhum depoimento fictício: reputação baseada exclusivamente em dados verificados.
 */

export interface DoctorProfile {
  id: 'douglas-benedecti';
  name: string;
  shortName: string;
  croDisplay: string;
  croNumber: string;
  isResponsibleDoctor: boolean;
  role: string;
  sinceYear: number;
  graduation: string;
  summary: string;
  highlights: string[];
  academicAppointments: string[];
  publications: string[];
  lattesUrl: string;
  portraitArchiveFilename: string;
  portraitNaturalWidth: number;
  portraitNaturalHeight: number;
  portraitAlt: string;
  portraitNote: string;
  /** Nota de revisão para o cliente antes do lançamento definitivo */
  verificationNote?: string;
}

export interface TreatedCaseSummary {
  title: string;
  classification: string;
  approach: string;
  note?: string;
}

export type ClinicalCaseCategory =
  | 'todos'
  | 'ortodontia-ortopedia'
  | 'ortognatica-multidisciplinar'
  | 'agenesia-alinhadores';

export interface ClinicalCaseCategoryOption {
  id: ClinicalCaseCategory;
  label: string;
}

export interface ClinicalCaseStage {
  imageKey: string;
  label: string;
  caption: string;
}

export interface ClinicalCaseItem {
  id: string;
  number: string;
  category: Exclude<ClinicalCaseCategory, 'todos'>;
  categoryLabel: string;
  title: string;
  classification: string;
  duration?: string;
  summary: string;
  approach: string;
  stages: ClinicalCaseStage[];
}

export interface RelatedVideo {
  youtubeId: string;
  title: string;
  channel: string;
  url: string;
  isAuthorial: boolean;
}

export type TreatmentCoverImageKey =
  | 'treat-01-cover'
  | 'treat-02-cover'
  | 'treat-03-cover'
  | 'treat-04-cover'
  | 'treat-05-cover'
  | 'treat-06-cover';

export type TreatmentDetailImageKey =
  | 'treat-01-detail-a'
  | 'treat-01-detail-b'
  | 'treat-02-detail-a'
  | 'treat-02-detail-b'
  | 'treat-03-detail-a'
  | 'treat-03-detail-b'
  | 'treat-04-detail-a'
  | 'treat-04-detail-b'
  | 'treat-05-detail-a'
  | 'treat-05-detail-b'
  | 'treat-06-detail-a'
  | 'treat-06-detail-b';

export interface TreatmentGalleryImage {
  imageKey: TreatmentDetailImageKey;
  alt: string;
  caption: string;
}

export interface TreatmentItem {
  id:
    | 'alinhadores-invisalign'
    | 'aparelhos-esteticos-lingual'
    | 'sistema-pro-aid'
    | 'ortodontia-interceptativa-cirurgica'
    | 'atm-dtm-bruxismo'
    | 'odontologia-do-sono';
  number: string;
  category: string;
  title: string;
  shortTitle: string;
  cardSummary: string;
  editorialImageKey:
    | 'orthodontic-precision-detail'
    | 'clinical-suite-minimal'
    | 'hero-clinic-architecture';
  coverImageKey: TreatmentCoverImageKey;
  coverImageAlt: string;
  drawerGallery: [TreatmentGalleryImage, TreatmentGalleryImage];
  fullDescription: string[];
  indications: string[];
  clinicalBenefits: string[];
  treatedCases: TreatedCaseSummary[];
  /** Nota educacional complementar (ex.: uso diário de alinhadores ou higiene do sono) */
  clinicalGuidance?: {
    title: string;
    items: string[];
  };
  relatedVideos?: RelatedVideo[];
  whatsappMessage: string;
}

export interface PillarItem {
  number: string;
  title: string;
  description: string;
}

export interface JourneyStep {
  number: string;
  title: string;
  description: string;
}

export interface DtmSymptomItem {
  id: string;
  group: 'articulares' | 'dor-e-musculatura' | 'habitos-e-bruxismo';
  label: string;
  explanation: string;
}

export interface EpworthItem {
  id: string;
  situation: string;
}

export interface EpworthScaleOption {
  score: 0 | 1 | 2 | 3;
  label: string;
  shortLabel: string;
}

export interface EpworthInterpretationBand {
  min: number;
  max: number;
  title: string;
  guidance: string;
}

export type FaqCategory =
  | 'Primeira Consulta'
  | 'Ortodontia & Aparelhos'
  | 'Sistema PRO-AID'
  | 'DTM & Bruxismo'
  | 'Ronco & Apneia'
  | 'Localização & Atendimento';

export interface FaqItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
}

export interface RedirectEntry {
  from: string;
  to: string;
  priority: 'alta' | 'media' | 'baixa';
}

export interface SocialLink {
  id: string;
  label: string;
  url: string;
  handle: string;
  verified: boolean;
}

/* -------------------------------------------------------------------------- */
/* Metadados Globais & Constantes Institucionais                              */
/* -------------------------------------------------------------------------- */

export const siteUrl = 'https://www.ortodontiabenedecti.com.br';
export const clinicName = 'Ortodontia Benedecti';
export const clinicOfficialGoogleName = 'Clínica de Odontologia Benedecti';

export const clinicRegistration = {
  /** Nenhum registro EPAO/CL foi localizado no site Wix ou em fontes públicas — confirmar com o cliente. */
  epaoOrClNumber: null as string | null,
  epaoNeedsConfirmation: true,
  cfoComplianceNote:
    'Responsável Técnico sugerido conforme histórico clínico e registro mais antigo; confirmar formalmente junto ao CRO-SP.',
} as const;

export const responsibleDoctor = {
  name: 'Dr. Douglas Benedecti',
  cro: 'CRO-SP 22.747',
  croShort: '22.747',
  role: 'Cirurgião-Dentista · Ortodontia, Ortopedia Funcional e Dor Orofacial / DTM',
} as const;

export const clinicContact = {
  phoneDisplay: '(13) 3232-1720',
  phoneHref: 'tel:+551332321720',
  phoneE164: '+55 13 3232-1720',
  whatsappDisplay: '(13) 99157-5748',
  whatsappNumber: '5513991575748',
  whatsappBaseUrl: 'https://wa.me/5513991575748',
  /** Nenhum endereço de e-mail constava nas 22 páginas Wix — confirmar com o cliente. */
  email: null as string | null,
  emailNeedsConfirmation: true,
  address: {
    street: 'Av. Conselheiro Nébias, 580',
    complement: 'Conjunto 21',
    neighborhood: 'Boqueirão',
    city: 'Santos',
    state: 'SP',
    postalCode: '11045-002',
    country: 'BR',
    fullFormatted: 'Av. Conselheiro Nébias, 580, cj. 21 — Boqueirão, Santos - SP, CEP 11045-002',
    shortFormatted: 'Av. Conselheiro Nébias, 580, cj. 21 · Boqueirão, Santos - SP',
    latitude: -23.9593194,
    longitude: -46.3232617,
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Cl%C3%ADnica%20de%20Odontologia%20Benedecti%20Av.%20Conselheiro%20N%C3%A9bias%20580%20Santos%20SP',
    googleMapsDirectionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=-23.9593194,-46.3232617',
  },
  hours: {
    display: 'Segunda a sexta, das 9h às 18h',
    weekendDisplay: 'Sábado e domingo: fechado',
    legacyWixNote:
      'O Google Perfil da Empresa registra segunda a sexta das 9h às 18h. A página /contato antiga do Wix registrava "2a à 6a das 8am às 12am / 14h às 18h" (provável erro de digitação em "12am"). Confirmar horário oficial atual e intervalo de almoço.',
    hoursNeedsConfirmation: true,
    schemaOpeningHours: ['Mo-Fr 09:00-18:00'],
  },
} as const;

export function buildWhatsappUrl(message: string): string {
  return `${clinicContact.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export const whatsappMessages = {
  general:
    'Olá, gostaria de agendar uma avaliação na Ortodontia Benedecti.',
  hero:
    'Olá, vim pelo site e gostaria de agendar uma primeira avaliação odontológica em Santos.',
  alinhadores:
    'Olá, gostaria de conversar sobre avaliação para alinhadores transparentes (Invisalign).',
  esteticos:
    'Olá, tenho interesse em conhecer os aparelhos estéticos (safira, cerâmica) e a ortodontia lingual.',
  proAid:
    'Olá, gostaria de saber mais sobre o tratamento ortodôntico com o sistema de colagem indireta PRO-AID.',
  interceptativa:
    'Olá, gostaria de agendar uma avaliação ortodôntica ou de preparo ortodôntico-cirúrgico.',
  dtm:
    'Olá, apresento desconforto na mandíbula, face ou bruxismo e gostaria de agendar uma avaliação em DTM/Dor Orofacial.',
  sono:
    'Olá, gostaria de agendar uma avaliação em Odontologia do Sono (ronco e apneia).',
  dtmGuide:
    'Olá, utilizei o guia orientativo de sinais de DTM no site e gostaria de agendar uma avaliação presencial.',
  sleepGuide:
    'Olá, utilizei o guia orientativo de sono (Escala de Epworth) no site e gostaria de agendar uma avaliação presencial.',
} as const;

export const socialLinks: SocialLink[] = [
  {
    id: 'youtube',
    label: 'YouTube',
    url: 'https://www.youtube.com/@benedecti',
    handle: '@benedecti',
    verified: true,
  },
];

/**
 * Meta tags legadas do Wix citavam fb_admins_meta_tag="ortodontiabenedecti" e
 * fb:pages="373579796011731", porém não havia links ativos de Facebook ou Instagram.
 */
export const unverifiedSocialPendingClientConfirmation = {
  facebookAdminHint: 'ortodontiabenedecti',
  facebookPageIdHint: '373579796011731',
  instagram: null as string | null,
} as const;

export const redirectReference: RedirectEntry[] = [
  { from: '/ortodontistas', to: '/#sobre', priority: 'alta' },
  { from: '/douglas-benedecti', to: '/#sobre', priority: 'alta' },
  { from: '/guilherme-benedecti', to: '/', priority: 'alta' },
  { from: '/especialidades', to: '/#tratamentos', priority: 'alta' },
  { from: '/ortodontia', to: '/#tratamentos', priority: 'alta' },
  { from: '/tipos-de-aparelhos', to: '/#tratamentos', priority: 'alta' },
  { from: '/invisalign-aparelho-transparente', to: '/#tratamentos', priority: 'alta' },
  { from: '/colagem-indireta-1', to: '/#tratamentos', priority: 'alta' },
  { from: '/casos-antes-e-depois', to: '/#casos', priority: 'media' },
  { from: '/atm-e-dor-orofacial', to: '/#tratamentos', priority: 'alta' },
  { from: '/ronco-e-apneia', to: '/#tratamentos', priority: 'alta' },
  { from: '/teste-dores-atm', to: '/#auto-avaliacao', priority: 'media' },
  { from: '/teste-disturbio-sono', to: '/#auto-avaliacao', priority: 'media' },
  { from: '/perguntas-mais-comuns', to: '/#duvidas', priority: 'media' },
  { from: '/faqs-ortodontia', to: '/#duvidas', priority: 'alta' },
  { from: '/perguntas-dores-faciais', to: '/#duvidas', priority: 'alta' },
  { from: '/faqs-ronco-e-apnia', to: '/#duvidas', priority: 'alta' },
  { from: '/contato', to: '/#contato', priority: 'alta' },
  { from: '/obrigado', to: '/#contato', priority: 'baixa' },
  { from: '/blog', to: '/#tratamentos', priority: 'baixa' },
  {
    from: '/single-post/2014/10/28/porque-usar-um-aparelho-transparente',
    to: '/#tratamentos',
    priority: 'baixa',
  },
  { from: '/blog/archive/2014/10', to: '/#tratamentos', priority: 'baixa' },
];

export const navigationLinks = [
  { label: 'Tratamentos', href: '#tratamentos' },
  { label: 'Especialista', href: '#sobre' },
  { label: 'A Clínica', href: '#clinica' },
  { label: 'Casos Clínicos', href: '#casos' },
  { label: 'Auto-Avaliação', href: '#auto-avaliacao' },
  { label: 'Dúvidas', href: '#duvidas' },
  { label: 'Contato', href: '#contato' },
] as const;

/* -------------------------------------------------------------------------- */
/* Seção 1 — Hero (#inicio)                                                   */
/* -------------------------------------------------------------------------- */

export const heroContent = {
  eyebrow: 'Santos · Boqueirão · Desde 1981',
  headline: 'Ortodontia de precisão, cuidado da ATM e medicina do sono.',
  headlineItalicHighlight: 'precisão',
  subtitle:
    'Mais de quatro décadas dedicadas ao diagnóstico criterioso e ao planejamento individualizado em Ortodontia, Dor Orofacial e Distúrbios do Sono — com atendimento conduzido pessoalmente pelo especialista, rigor científico e técnica autoral.',
  primaryCta: {
    label: 'Agendar Avaliação',
    whatsappMessage: whatsappMessages.hero,
  },
  secondaryCta: {
    label: 'Explorar Tratamentos',
    href: '#tratamentos',
  },
  credentialLine:
    'Dr. Douglas Benedecti · CRO-SP 22.747 · Mestre e Especialista em Ortodontia e Dor Orofacial',
  imageKey: 'hero-clinic-architecture' as const,
  imageAlt:
    'Escultura anatômica craniofacial e articular em tons de marfim e azul sobre pedra branca e cinza-azulada, simbolizando precisão em Ortodontia, ATM e Medicina do Sono',
  imageCaption: 'Harmonia facial, equilíbrio oclusal e qualidade do sono · Boqueirão, Santos',
};

/* -------------------------------------------------------------------------- */
/* Seção 2 — Autoridade & 3 Pilares de Atendimento                            */
/* -------------------------------------------------------------------------- */

export const authoritySection = {
  eyebrow: 'Fundamentos do Cuidado',
  title: 'Ciência clínica, escuta atenta e tradição acadêmica em Santos.',
  lead:
    'Cada plano terapêutico nasce da compreensão integrada entre oclusão, articulação temporomandibular, função respiratória e estética facial — respeitando o ritmo e a individualidade de cada paciente.',
  pillars: [
    {
      number: '01',
      title: 'Experiência e Base Acadêmica',
      description:
        'Mais de quatro décadas de prática ortodôntica desde 1981, somadas à docência universitária na UNIMES, UNISANTA, Lusíadas e à atuação como professor convidado do IBTB e do Curso de Diagnóstico e Planejamento em Cirurgia Ortognática.',
    },
    {
      number: '02',
      title: 'Técnica Autoral PRO-AID',
      description:
        'Criada pelo Dr. Douglas Benedecti, a Técnica de Colagem Indireta de Bráquetes Colitti-Benedecti (Sistema PRO-AID) é difundida em cursos e palestras pelo país, buscando maior exatidão no posicionamento dos acessórios e mais conforto na instalação.',
    },
    {
      number: '03',
      title: 'Visão Integrada: Ortodontia, DTM e Sono',
      description:
        'Diagnóstico que vai além do alinhamento dentário: avaliamos articulação temporomandibular, bruxismo, ronco e apneia do sono, articulando cuidado multidisciplinar quando necessário.',
    },
  ] satisfies PillarItem[],
  metrics: [
    { value: '1981', label: 'Início da trajetória clínica' },
    { value: '5,0 / 5', label: 'Avaliação no Google (34 avaliações)' },
    { value: 'PRO-AID', label: 'Técnica autoral de colagem indireta difundida no país' },
  ],
};

/* -------------------------------------------------------------------------- */
/* Seção 3 — Tratamentos e Especialidades (#tratamentos)                      */
/* -------------------------------------------------------------------------- */

export const treatmentsSection = {
  eyebrow: 'Especialidades & Abordagens',
  title: 'Planejamento individualizado para cada necessidade clínica.',
  subtitle:
    'Selecione uma área para conhecer as indicações, os princípios de cuidado e as possibilidades terapêuticas discutidas em consulta presencial.',
  casesDisclaimer:
    'As séries clínicas documentadas do nosso acervo estão reunidas na seção Casos Clínicos (#casos), com identidade dos pacientes preservada e caráter estritamente informativo e educacional sob responsabilidade técnica do Dr. Douglas Benedecti (CRO-SP 22.747), em conformidade com a Res. CFO 196/2019.',
  items: [
    {
      id: 'alinhadores-invisalign',
      number: '01',
      category: 'Ortodontia Digital',
      title: 'Alinhadores Transparentes / Invisalign',
      shortTitle: 'Alinhadores Transparentes',
      cardSummary:
        'Placas removíveis e discretas planejadas sob medida para alinhar os dentes com conforto no dia a dia.',
      editorialImageKey: 'orthodontic-precision-detail',
      coverImageKey: 'treat-01-cover',
      coverImageAlt:
        'Alinhador ortodôntico transparente removível repousando sobre bandeja bicolor de alabastro branco e pedra cinza-azulada sob luz natural suave',
      drawerGallery: [
        {
          imageKey: 'treat-01-detail-a',
          alt: 'Três alinhadores ortodônticos transparentes sequenciais dispostos em progressão sobre bandeja de alabastro branco e pedra cinza-azulada',
          caption: 'Sequência progressiva de placas removíveis planejada etapa por etapa.',
        },
        {
          imageKey: 'treat-01-detail-b',
          alt: 'Estojo minimalista azul-marinho fosco aberto ao lado de um alinhador transparente sobre superfície de pedra branca e cinza-azulada',
          caption: 'Praticidade de transporte e remoção para refeições e higienização diária.',
        },
      ],
      fullDescription: [
        'Os alinhadores transparentes — amplamente conhecidos pelo sistema Invisalign® — utilizam uma sequência individualizada de placas removíveis e lisas que promovem movimentações dentárias graduais, buscando equilíbrio oclusal e harmonia estética.',
        'Por não utilizarem fios metálicos ou bráquetes externos, oferecem adaptação suave a bochechas e gengivas, além de facilitarem a alimentação e a higienização bucal. Quando indicado, discretos apoios em resina ("attachments") auxiliam movimentos mais específicos.',
        'Cada etapa costuma ser substituída aproximadamente a cada duas semanas, conforme acompanhamento clínico. A indicação, o tempo estimado e a necessidade de recursos complementares são definidos exclusivamente após avaliação presencial.',
      ],
      indications: [
        'Dentes apinhados ou desalinhados',
        'Espaçamentos (diastemas)',
        'Mordida cruzada anterior ou posterior',
        'Sobremordida e alterações leves a moderadas da relação entre maxila e mandíbula',
        'Pacientes adultos e adolescentes que valorizam discrição e facilidade de higiene',
      ],
      clinicalBenefits: [
        'Discrição visual durante o uso social e profissional',
        'Remoção para refeições e escovação completa',
        'Superfície lisa, com tendência a menor irritação de tecidos moles',
        'Sensação habitualmente restrita a uma leve pressão temporária na troca de alinhadores',
      ],
      treatedCases: [
        {
          title: 'Alinhamento e nivelamento com alinhadores removíveis',
          classification: 'Apinhamentos e espaçamentos selecionados',
          approach:
            'Sequência personalizada de placas transparentes para correções dentárias pontuais ou planejamentos graduais, com acompanhamento periódico do encaixe e da resposta periodontal.',
        },
        {
          title: 'Agenesia de incisivo lateral superior (elemento 12)',
          classification: 'Má-oclusão Classe I com ausência dentária congênita',
          approach:
            'A ausência congênita de dentes pode ser conduzida com abertura de espaço para reabilitação futura ou fechamento controlado por movimentação dos dentes adjacentes — escolha definida conforme análise facial e oclusal.',
        },
      ],
      clinicalGuidance: {
        title: 'Orientações essenciais de uso e cuidado',
        items: [
          'Os alinhadores devem permanecer em boca por cerca de 20 a 22 horas por dia para favorecer a previsibilidade do planejamento.',
          'Remova as placas para comer e ingerir bebidas quentes ou com corantes; higienize antes de recolocá-las.',
          'O plano de tratamento e o investimento variam conforme a complexidade individual e a quantidade de etapas necessárias.',
        ],
      },
      relatedVideos: [
        {
          youtubeId: 'Cn-HqQE2zzY',
          title: 'Invisa é | Você sabe o que é um alinhador Invisalign®?',
          channel: 'Invisalign Brasil',
          url: 'https://www.youtube.com/watch?v=Cn-HqQE2zzY',
          isAuthorial: false,
        },
      ],
      whatsappMessage: whatsappMessages.alinhadores,
    },
    {
      id: 'aparelhos-esteticos-lingual',
      number: '02',
      category: 'Ortodontia Fixa Contemporânea',
      title: 'Aparelhos Estéticos Safira, Cerâmica & Ortodontia Lingual',
      shortTitle: 'Safira, Cerâmica & Lingual',
      cardSummary:
        'Soluções fixas discretas em safira translúcida, cerâmica estável ou posicionadas na face interna dos dentes.',
      editorialImageKey: 'orthodontic-precision-detail',
      coverImageKey: 'treat-02-cover',
      coverImageAlt:
        'Bráquetes estéticos de safira translúcida e cerâmica branca dispostos ao lado de arco ortodôntico metálico fino sobre bandeja de pedra branca e cinza-azulada',
      drawerGallery: [
        {
          imageKey: 'treat-02-detail-a',
          alt: 'Macro comparativo lado a lado entre bráquete de safira monocristalina translúcida e bráquete de cerâmica branca fosca sobre pedra branca e cinza-azulada',
          caption: 'Comparativo de translucidez e acabamento entre bráquetes de safira e cerâmica.',
        },
        {
          imageKey: 'treat-02-detail-b',
          alt: 'Modelo anatômico de arcada dentária branca fosca visto pela face interna mostrando bráquetes linguais discretos fixados na parte palatal',
          caption: 'Ortodontia lingual: acessórios posicionados na face interna dos dentes.',
        },
      ],
      fullDescription: [
        'Quando o tratamento ortodôntico fixo é a escolha mais indicada para o controle biomecânico do caso, existem alternativas de alta estética que se integram naturalmente à rotina de pacientes exigentes.',
        'Os bráquetes de safira são translúcidos e apresentam excelente estabilidade de cor; os de cerâmica ou porcelana imitam o tom claro do esmalte sem amarelar ao longo do uso; e a ortodontia lingual posiciona o aparelho na face interna dos dentes, mantendo o tratamento oculto no convívio diário.',
        'Para situações que demandam máxima robustez mecânica, o aparelho metálico convencional permanece como uma opção precisa e amplamente consagrada. A seleção do sistema ocorre em conjunto com o especialista, priorizando função, conforto e objetivo clínico.',
      ],
      indications: [
        'Pacientes que necessitam de controle tridimensional preciso de aparelho fixo',
        'Quem deseja discrição visual (safira, cerâmica ou ortodontia lingual)',
        'Mordida profunda, apinhamentos acentuados e rotações dentárias complexas',
        'Tratamentos ortodônticos em adultos com demandas estéticas e profissionais',
      ],
      clinicalBenefits: [
        'Bráquetes estéticos com estabilidade cromática (não desbotam nem amarelam)',
        'Opção lingual fixada na face interna para máxima invisibilidade externa',
        'Compatibilidade com colagem indireta de precisão para maior conforto na instalação',
        'Flexibilidade biomecânica aliada à escolha consciente do material',
      ],
      treatedCases: [
        {
          title: 'Mordida profunda anterior e apinhamento superior',
          classification: 'Classe II divisão 2 de Angle',
          approach:
            'Planejamento ortodôntico direcionado ao destravamento da oclusão, nivelamento do segmento ântero-superior e melhora do equilíbrio funcional mandibular.',
        },
        {
          title: 'Mordida cruzada posterior bilateral',
          classification: 'Classe I com atresia maxilar',
          approach:
            'Expansão maxilar controlada (como aparelho quadrihélice em fases indicadas) integrada à aparatologia ortodôntica fixa para restabelecimento da relação transversal entre as arcadas.',
        },
      ],
      clinicalGuidance: {
        title: 'Cuidados práticos durante o uso do aparelho fixo',
        items: [
          'A higienização após as refeições evita o acúmulo de placa ao redor dos bráquetes — é a placa bacteriana, e não o aparelho em si, que pode causar descalcificações e manchas no esmalte.',
          'Alimentos muito duros ou pegajosos (pipoca, gelo, balas mastigáveis, chicletes, milho na espiga) devem ser evitados; frutas e vegetais firmes podem ser cortados em pedaços menores.',
        ],
      },
      whatsappMessage: whatsappMessages.esteticos,
    },
    {
      id: 'sistema-pro-aid',
      number: '03',
      category: 'Técnica Autoral',
      title: 'Sistema Autoral PRO-AID — Colagem Indireta Colitti-Benedecti',
      shortTitle: 'Sistema Autoral PRO-AID',
      cardSummary:
        'Protocolo laboratorial e clínico desenvolvido pelo Dr. Douglas Benedecti para posicionar bráquetes com rigor e menor tempo de cadeira.',
      editorialImageKey: 'clinical-suite-minimal',
      coverImageKey: 'treat-03-cover',
      coverImageAlt:
        'Modelo de estudo dentário branco fosco com guia translúcida dupla de transferência de colagem indireta ao lado de pinça ortodôntica em aço escovado sobre pedra branca e cinza-azulada',
      drawerGallery: [
        {
          imageKey: 'treat-03-detail-a',
          alt: 'Modelo de estudo dentário branco fosco sobre pedra cinza-azulada com bráquetes posicionados ao lado de medidor ortodôntico metálico fino',
          caption: 'Fase laboratorial: planejamento e posicionamento milimétrico fora da boca.',
        },
        {
          imageKey: 'treat-03-detail-b',
          alt: 'Guia flexível translúcida de colagem indireta erguida parcialmente de modelo de arcada branca revelando bráquetes alinhados sobre pedra branca e cinza-azulada',
          caption: 'Fase clínica: transferência simultânea guiada para menor tempo de cadeira.',
        },
      ],
      fullDescription: [
        'A instalação tradicional de bráquetes diretamente na boca costuma ser longa e cansativa tanto para o paciente quanto para o profissional. A partir de anos de estudo clínico e docência, o Dr. Douglas Benedecti desenvolveu a Técnica de Colagem Indireta de Bráquetes Ortodônticos Colitti-Benedecti (Sistema PRO-AID).',
        'O protocolo divide o procedimento em duas etapas: uma fase laboratorial cuidadosa — em que cada acessório é planejado e posicionado sobre modelos de estudo com excelente visibilidade — seguida de uma fase clínica ágil, por meio de guias de transferência personalizadas.',
        'Difundida em palestras e cursos em diversas cidades do país, a metodologia é aplicada na rotina da clínica com foco em conforto, higiene no momento da adesão e acabamento ortodôntico criterioso.',
      ],
      indications: [
        'Pacientes que iniciarão tratamento com aparelho fixo estético ou metálico',
        'Pessoas sensíveis a sessões odontológicas prolongadas',
        'Casos em que o posicionamento milimétrico dos bráquetes é determinante para a finalização oclusal',
      ],
      clinicalBenefits: [
        'Posicionamento planejado previamente em fase laboratorial, com foco em maior precisão',
        'Redução expressiva do tempo de cadeira na consulta de instalação',
        'Sessão clínica menos exaustiva e mais confortável para o paciente',
        'Menor exposição à umidade/saliva durante o procedimento adesivo',
        'Contribui para otimizar a sequência mecânica e o cuidado no acabamento final',
      ],
      treatedCases: [
        {
          title: 'Protocolo de instalação em ortodontia fixa estética e convencional',
          classification: 'Aplicação transversal em tratamentos fixos',
          approach:
            'Planejamento prévio individualizado fora da cavidade bucal e transferência controlada por arcos/moldeiras, buscando menor necessidade de reposicionamentos tardios.',
        },
      ],
      relatedVideos: [
        {
          youtubeId: '1uIOxND_hSc',
          title: 'Técnica Colitti-Benedecti — Colagem Indireta de Bráquetes (Parte 1)',
          channel: 'Dr. Douglas Benedecti (@benedecti)',
          url: 'https://www.youtube.com/watch?v=1uIOxND_hSc',
          isAuthorial: true,
        },
        {
          youtubeId: 'U3Tqrw5qskE',
          title: 'Técnica Colitti-Benedecti — Colagem Indireta de Bráquetes (Parte 2)',
          channel: 'Dr. Douglas Benedecti (@benedecti)',
          url: 'https://www.youtube.com/watch?v=U3Tqrw5qskE',
          isAuthorial: true,
        },
      ],
      whatsappMessage: whatsappMessages.proAid,
    },
    {
      id: 'ortodontia-interceptativa-cirurgica',
      number: '04',
      category: 'Crescimento Facial & Casos Complexos',
      title: 'Ortodontia Interceptativa, Adulta & Preparo Cirúrgico Ortognático',
      shortTitle: 'Ortodontia & Preparo Cirúrgico',
      cardSummary:
        'Acompanhamento do desenvolvimento craniofacial na infância, reabilitação oclusal no adulto e preparo multidisciplinar para cirurgia ortognática.',
      editorialImageKey: 'clinical-suite-minimal',
      coverImageKey: 'treat-04-cover',
      coverImageAlt:
        'Modelo escultural bimaxilar branco fosco em oclusão equilibrada ao lado de compasso cefalométrico em aço escovado com detalhe azul-cerúleo sobre pedra branca e cinza-azulada',
      drawerGallery: [
        {
          imageKey: 'treat-04-detail-a',
          alt: 'Aparelho expansor palatino metálico de precisão assentado sobre modelo de arcada superior branca fosca apoiado em bandeja de pedra branca e cinza-azulada',
          caption: 'Ortodontia interceptativa: recursos ortopédicos para orientação do crescimento facial.',
        },
        {
          imageKey: 'treat-04-detail-b',
          alt: 'Modelos anatômicos articulados de maxila e mandíbula em porcelana branca fosca demonstrando harmonia esquelética sobre plinto de pedra branca e cinza-azulada',
          caption: 'Preparo ortodôntico-cirúrgico: coordenação das bases ósseas em Classe I.',
        },
      ],
      fullDescription: [
        'A Ortodontia atua tanto na orientação do crescimento e desenvolvimento craniofacial em crianças quanto na correção oclusal em adolescentes e adultos. A primeira avaliação costuma ser recomendada por volta dos 6 anos — ou antes, diante de sinais esqueléticos ou hábitos persistentes como sucção digital e respiração bucal.',
        'Em adultos com desarmonias esqueléticas acentuadas (como prognatismo mandibular, retrognatismo ou mordida aberta esquelética), o tratamento ortodôntico integra-se ao planejamento conjunto com o cirurgião bucomaxilofacial, fonoaudiólogo e equipe multidisciplinar.',
        'A clínica fundamenta sua condução diagnóstica em princípios consolidados da terapia bioprogressiva e no uso de ancoragem esquelética (mini-implantes) quando clinicamente pertinente.',
      ],
      indications: [
        'Primeira avaliação ortodôntica infantil (a partir de ~6 anos) e ortopedia funcional dos maxilares',
        'Hábitos parafuncionais associados à má-oclusão (sucção digital, interposição lingual, respiração bucal)',
        'Mordida aberta esquelética, protrusão maxilar ou prognatismo mandibular',
        'Preparo ortodôntico-cirúrgico em parceria com equipe de cirurgia ortognática',
      ],
      clinicalBenefits: [
        'Intervenção em época oportuna pode orientar o crescimento e reduzir agravamentos futuros',
        'Planejamento multidisciplinar integrado com cirurgia bucomaxilofacial e fonoaudiologia',
        'Atuação clínica em todas as faixas etárias, da dentição mista ao adulto maduro',
        'Uso criterioso de recursos modernos como mini-implantes para ancoragem ortodôntica',
      ],
      treatedCases: [
        {
          title: 'Mordida aberta esquelética — abordagem orto-cirúrgica',
          classification: 'Desarmonia esquelética vertical e transversal',
          approach:
            'Tratamento multidisciplinar combinando Ortodontia, expansão maxilar cirurgicamente assistida, cirurgia ortognática e apoio fonoaudiológico em acompanhamento de 18 meses.',
        },
        {
          title: 'Prognatismo mandibular (Classe III de Angle)',
          classification: 'Crescimento mandibular acentuado',
          approach:
            'Preparo ortodôntico em conjunto com cirurgia ortognática e fonoaudiologia para restabelecimento harmônico das bases ósseas e da função mastigatória.',
        },
        {
          title: 'Protrusão maxilar em fase de crescimento (Classe II divisão 1)',
          classification: 'Intervenção precoce em duas fases',
          approach:
            'Acompanhamento com ortopedia facial removível na primeira etapa e finalização com aparelho fixo, buscando evitar o agravamento da má-oclusão e uma potencial necessidade cirúrgica futura.',
        },
        {
          title: 'Protrusão maxilar com hábitos associados',
          classification: 'Classe II divisão 1 com sucção digital e interposição lingual',
          approach:
            'Distalização de molares (como aparelho Pendulum) e recurso impedidor de língua em atuação coordenada com fonoaudiologia e apoio comportamental.',
        },
      ],
      whatsappMessage: whatsappMessages.interceptativa,
    },
    {
      id: 'atm-dtm-bruxismo',
      number: '05',
      category: 'Dor Orofacial',
      title: 'ATM, DTM, Bruxismo & Dor Orofacial',
      shortTitle: 'ATM, DTM & Bruxismo',
      cardSummary:
        'Diagnóstico criterioso e manejo multidisciplinar de disfunções temporomandibulares, dores faciais, cefaleias tensionais e bruxismo.',
      editorialImageKey: 'hero-clinic-architecture',
      coverImageKey: 'treat-05-cover',
      coverImageAlt:
        'Placa interoclusal rígida transparente de acrílico fresado sob medida sobre bandeja de alabastro branco e pedra cinza-azulada ao lado de modelo minimalista da ATM',
      drawerGallery: [
        {
          imageKey: 'treat-05-detail-a',
          alt: 'Modelo escultural minimalista da articulação temporomandibular com côndilo, fossa articular e disco articular destacado em azul-cerúleo sobre pedra branca e cinza-azulada',
          caption: 'Anatomia da ATM: relação entre côndilo, fossa e disco articular.',
        },
        {
          imageKey: 'treat-05-detail-b',
          alt: 'Placa estabilizadora rígida transparente encaixada com precisão sobre modelo de estudo dentário branco fosco na superfície de pedra branca e cinza-azulada',
          caption: 'Placa interoclusal rígida individualizada para controle de sobrecarga e bruxismo.',
        },
      ],
      fullDescription: [
        'A Articulação Temporomandibular (ATM) localiza-se na base do crânio, próxima aos ouvidos, e coordena movimentos essenciais como abrir a boca, falar e mastigar. Alterações em seu funcionamento caracterizam a Disfunção Temporomandibular (DTM), condição multifatorial que pode se manifestar como dores na face, cabeça, pescoço, região do ouvido, estalos ou dificuldade de abertura bucal.',
        'O bruxismo — hábito voluntário ou involuntário de ranger ou apertar os dentes durante o sono ou em vigília — está frequentemente associado ao desgaste dental, fraturas, retração gengival, sensibilidade e sobrecarga articular.',
        'O cuidado começa com anamnese detalhada, exame físico criterioso e, quando necessário, exames complementares (radiografias, tomografias e registros em articulador semi-ajustável). O plano terapêutico é individualizado e conservador, podendo envolver placas interoclusais rígidas sob medida, educação em autocuidado, controle de hábitos, fisioterapia, fonoaudiologia e encaminhamento integrado a outras especialidades médicas.',
      ],
      indications: [
        'Estalos, crepitações ou travamento ao abrir e fechar a boca',
        'Dor ou cansaço muscular na face, têmporas, pescoço ou próximo aos ouvidos',
        'Dores de cabeça recorrentes e sensação de ouvido tampado ou zumbido sem causa otológica isolada',
        'Bruxismo do sono ou vigília, desgaste dental, trincas ou sensibilidade acentuada',
      ],
      clinicalBenefits: [
        'Avaliação direcionada à origem articular, muscular ou parafuncional do desconforto',
        'Placas interoclusais rígidas confeccionadas segundo princípios oclusais e registros precisos',
        'Conduta multidisciplinar (fisioterapia, fonoaudiologia, neurologia, otorrino e psicologia quando indicado)',
        'Orientação prática de autocuidado para proteção dental e conforto mandibular',
      ],
      treatedCases: [
        {
          title: 'DTM articular com redução de disco — visão multidisciplinar',
          classification: 'Abordagem científica publicada pelo Dr. Douglas Benedecti',
          approach:
            'Protocolo diagnóstico e terapêutico integrado com foco no equilíbrio articular, controle de fatores desencadeantes e acompanhamento contínuo.',
        },
        {
          title: 'Mordida aberta associada a DTM, ronco e apneia',
          classification: 'Classe II divisão 1 com queixas funcionais combinadas',
          approach:
            'Condução integrada envolvendo Ortodontia, expansão cirúrgica assistida, cirurgia ortognática e terapia fonoaudiológica em plano de 14 meses.',
        },
      ],
      clinicalGuidance: {
        title: 'Placa rígida versus placa macia',
        items: [
          'Em protocolos clínicos de DTM e bruxismo, recomenda-se a placa interoclusal rígida, planejada individualmente com registros e montagem em articulador semi-ajustável.',
          'Placas moles ou genéricas podem, em alguns casos, estimular ainda mais o apertamento dentário. A escolha correta depende sempre de exame presencial.',
        ],
      },
      whatsappMessage: whatsappMessages.dtm,
    },
    {
      id: 'odontologia-do-sono',
      number: '06',
      category: 'Medicina do Sono',
      title: 'Odontologia do Sono — Ronco e Apneia',
      shortTitle: 'Ronco e Apneia do Sono',
      cardSummary:
        'Atuação integrada ao diagnóstico médico para manejo do ronco e da apneia obstrutiva do sono leve a moderada com aparelhos intraorais.',
      editorialImageKey: 'hero-clinic-architecture',
      coverImageKey: 'treat-06-cover',
      coverImageAlt:
        'Dispositivo intraoral bimaxilar translúcido de avanço mandibular sob medida com conectores discretos sobre bandeja de alabastro branco e pedra cinza-azulada',
      drawerGallery: [
        {
          imageKey: 'treat-06-detail-a',
          alt: 'Escultura minimalista em corte sagital de porcelana branca fosca com destaque azul-cerúleo ilustrando via aérea superior aberta sobre base de pedra cinza-azulada',
          caption: 'Representação sagital da passagem aérea superior favorecida pelo leve avanço mandibular.',
        },
        {
          imageKey: 'treat-06-detail-b',
          alt: 'Par de placas translúcidas superior e inferior de odontologia do sono com conectores laterais de avanço mandibular sobre bandeja de alabastro branco e pedra cinza-azulada',
          caption: 'Par de placas bimaxilares customizadas para uso noturno contínuo sob indicação médica.',
        },
      ],
      fullDescription: [
        'O ronco ocorre por vibração e obstrução parcial das vias aéreas superiores durante o sono. Quando acompanhado de pausas respiratórias repetidas (apneias), deixa de ser apenas um incômodo sonoro e passa a exigir investigação médica estruturada, pois pode estar associado a sonolência diurna, cefaleia ao acordar e sobrecarga cardiovascular.',
        'O diagnóstico definitivo da apneia do sono é realizado por exame médico de polissonografia, em clínica ou monitoramento domiciliar orientado por médico especialista. A partir desse resultado, definem-se terapias individualizadas — que podem incluir higiene do sono, fonoaudiologia, aparelhos intraorais de avanço mandibular, CPAP ou intervenções cirúrgicas em casos selecionados.',
        'Os aparelhos intraorais discretos posicionam suavemente a mandíbula durante a noite para favorecer a passagem de ar. São comumente indicados para ronco primário, apneia obstrutiva leve a moderada e pacientes com baixa adaptação ao CPAP, sempre sob indicação e acompanhamento médico conjunto. Trata-se de um recurso de uso contínuo noturno — ele atua nas noites em que é utilizado, não configurando cura definitiva.',
      ],
      indications: [
        'Ronco alto e frequente, especialmente quando associado a pausas respiratórias observadas',
        'Apneia obstrutiva do sono leve a moderada diagnosticada por polissonografia',
        'Cansaço persistente, dor de cabeça matinal ou sonolência diurna excessiva',
        'Alternativa terapêutica em casos de intolerância ao CPAP, com indicação médica',
      ],
      clinicalBenefits: [
        'Dispositivo noturno discreto, customizado e habitualmente bem tolerado',
        'Trabalho alinhado ao médico do sono e ao exame de polissonografia',
        'Associação com orientações estruturadas de higiene do sono e terapia fonoaudiológica',
        'Acompanhamento odontológico da adaptação articular (ATM) e oclusal durante o uso',
      ],
      treatedCases: [
        {
          title: 'Conduta multidisciplinar em distúrbios respiratórios do sono',
          classification: 'Ronco e apneia com avaliação integrada',
          approach:
            'Triagem clínica orientativa (incluindo Escala de Epworth), integração com polissonografia médica e definição conjunta entre higiene do sono, fonoaudiologia, aparelho intraoral ou encaminhamento ao CPAP/cirurgia.',
        },
      ],
      clinicalGuidance: {
        title: 'Pilares da higiene do sono',
        items: [
          'Mantenha horários regulares para deitar e acordar, em ambiente escuro, silencioso e com temperatura confortável.',
          'Evite álcool, cafeína e nicotina próximo ao horário de dormir, bem como refeições pesadas ou exercícios intensos à noite.',
          'Reduza telas e planejamento de tarefas nas horas que antecedem o sono e jamais utilize medicamentos para dormir sem prescrição médica.',
        ],
      },
      whatsappMessage: whatsappMessages.sono,
    },
  ] satisfies TreatmentItem[],
};

/* -------------------------------------------------------------------------- */
/* Seção 3B — Casos Clínicos Documentados (#casos)                            */
/* -------------------------------------------------------------------------- */

export interface ClinicalCasesSection {
  eyebrow: string;
  title: string;
  subtitle: string;
  featuredCaseNumber: ClinicalCaseItem['number'];
  drawerOpenLabel: string;
  drawerEyebrow: string;
  drawerTitle: string;
  drawerSubtitle: string;
  ethicalDisclaimer: string;
  categories: ClinicalCaseCategoryOption[];
  items: ClinicalCaseItem[];
}

export const clinicalCasesSection = {
  eyebrow: 'Acervo Clínico · Caráter Educativo',
  title: 'Séries clínicas documentadas ao longo de décadas de prática.',
  subtitle:
    'Dez casos reais do acervo da Ortodontia Benedecti ilustrando diferentes diagnósticos e abordagens — da ortopedia precoce ao preparo ortodôntico-cirúrgico e aos alinhadores transparentes.',
  featuredCaseNumber: '02' as const,
  drawerOpenLabel: 'Explorar todos os 10 casos clínicos',
  drawerEyebrow: 'Acervo Clínico Completo',
  drawerTitle: 'Séries clínicas documentadas (01–10)',
  drawerSubtitle:
    'Navegue pelas dez séries do acervo e alterne entre as etapas de diagnóstico, tratamento e finalização.',
  ethicalDisclaimer:
    'Nota ética (Res. CFO 196/2019): imagens e descrições possuem finalidade estritamente educativa e informativa, com identidade dos pacientes preservada. Cada caso é individual e conduzido sob responsabilidade técnica do Dr. Douglas Benedecti (CRO-SP 22.747). Os resultados apresentados são específicos de cada paciente e não configuram garantia de resultado idêntico.',
  categories: [
    { id: 'todos', label: 'Todos' },
    { id: 'ortodontia-ortopedia', label: 'Ortodontia & Ortopedia' },
    { id: 'ortognatica-multidisciplinar', label: 'Cirurgia Ortognática & DTM' },
    { id: 'agenesia-alinhadores', label: 'Agenesia & Alinhadores' },
  ] satisfies ClinicalCaseCategoryOption[],
  items: [
    {
      id: 'caso-01-agenesia-incisivo-lateral',
      number: '01',
      category: 'agenesia-alinhadores',
      categoryLabel: 'Agenesia & Alinhadores',
      title: 'Ausência do Dente Incisivo Lateral (Agenesia do 12)',
      classification: 'Classe I de Angle',
      summary:
        'A agenesia — ausência congênita de dentes na arcada — é uma condição frequente (podendo acometer até cerca de 15% da população conforme o elemento específico) e pode ser abordada com fechamento ortodôntico do espaço ou abertura para reabilitação com implante.',
      approach:
        'Neste caso de agenesia do elemento 12 em má-oclusão Classe I de Angle, optou-se pelo fechamento controlado do espaço por meio da mesialização da bateria superior direita.',
      stages: [
        {
          imageKey: 'case-01-step-1',
          label: 'Etapa Inicial',
          caption: 'Registro inicial evidenciando ausência congênita do incisivo lateral superior (elemento 12).',
        },
        {
          imageKey: 'case-01-step-2',
          label: 'Em Tratamento',
          caption: 'Acompanhamento da mecânica ortodôntica de mesialização para fechamento gradual do espaço.',
        },
        {
          imageKey: 'case-01-step-3',
          label: 'Finalização',
          caption: 'Arcadas alinhadas com fechamento do espaço e equilíbrio oclusal ao término do tratamento.',
        },
      ],
    },
    {
      id: 'caso-02-mordida-aberta-esqueletica',
      number: '02',
      category: 'ortognatica-multidisciplinar',
      categoryLabel: 'Cirurgia Ortognática & DTM',
      title: 'Mordida Aberta Esquelética (Ortognática)',
      classification: 'Abordagem Multidisciplinar · 18 meses',
      duration: '18 meses',
      summary:
        'A mordida aberta esquelética não se resolve exclusivamente com aparatologia ortodôntica, exigindo planejamento integrado entre Ortodontia, Cirurgia Ortognática, Fonoaudiologia, Psicologia e Clínica Geral.',
      approach:
        'Tratamento conduzido em 18 meses com duas etapas cirúrgicas: inicialmente expansão maxilar orto-assistida e, posteriormente, cirurgia ortognática para reposicionamento das bases esqueléticas.',
      stages: [
        {
          imageKey: 'case-02-step-1',
          label: 'Etapa Inicial',
          caption: 'Documentação inicial demonstrando mordida aberta esquelética e desarmonia transversal.',
        },
        {
          imageKey: 'case-02-step-2',
          label: 'Em Tratamento',
          caption: 'Fase de preparo ortodôntico e acompanhamento multidisciplinar após expansão maxilar orto-assistida.',
        },
        {
          imageKey: 'case-02-step-3',
          label: 'Finalização',
          caption: 'Estabilidade oclusal e harmonia facial após cirurgia ortognática e apoio fonoaudiológico.',
        },
      ],
    },
    {
      id: 'caso-03-prognatismo-mandibular',
      number: '03',
      category: 'ortognatica-multidisciplinar',
      categoryLabel: 'Cirurgia Ortognática & DTM',
      title: 'Prognatismo Mandibular (Classe III)',
      classification: 'Ortodontia & Cirurgia Ortognática · 18 meses',
      duration: '18 meses',
      summary:
        'O prognatismo mandibular Classe III de Angle caracteriza-se por crescimento excessivo da mandíbula, frequentemente associado a queixas funcionais e estéticas.',
      approach:
        'Planejamento multidisciplinar realizado em 18 meses integrando Ortodontia, Fonoaudiologia e Cirurgia Ortognática para reposicionamento harmônico das bases ósseas.',
      stages: [
        {
          imageKey: 'case-03-step-1',
          label: 'Etapa Inicial',
          caption: 'Avaliação inicial do padrão facial e oclusal de Classe III por prognatismo mandibular.',
        },
        {
          imageKey: 'case-03-step-2',
          label: 'Finalização',
          caption: 'Finalização após preparo ortodôntico, cirurgia ortognática e acompanhamento fonoaudiológico.',
        },
      ],
    },
    {
      id: 'caso-04-mordida-aberta-dtm-sono',
      number: '04',
      category: 'ortognatica-multidisciplinar',
      categoryLabel: 'Cirurgia Ortognática & DTM',
      title: 'Mordida Aberta, DTM, Ronco e Apneia',
      classification: 'Classe II Div. 1 · 14 meses',
      duration: '14 meses',
      summary:
        'Quadro combinado envolvendo desordem temporomandibular (DTM), má-oclusão Classe II divisão 1 de Angle, mordida aberta anterior, mordida cruzada posterior, ronco e apneia.',
      approach:
        'Conduzido em 14 meses com Ortodontia, expansão orto-cirúrgica assistida, cirurgia ortognática e acompanhamento fonoaudiológico.',
      stages: [
        {
          imageKey: 'case-04-step-1',
          label: 'Etapa Inicial',
          caption: 'Registro inicial evidenciando mordida aberta anterior, cruzamento posterior e padrão Classe II div. 1.',
        },
        {
          imageKey: 'case-04-step-2',
          label: 'Em Tratamento',
          caption: 'Evolução do preparo orto-cirúrgico e da coordenação entre as arcadas.',
        },
        {
          imageKey: 'case-04-step-3',
          label: 'Finalização',
          caption: 'Finalização oclusal e funcional após intervenção ortodôntico-cirúrgica e terapia fonoaudiológica.',
        },
      ],
    },
    {
      id: 'caso-05-protrusao-maxilar-1',
      number: '05',
      category: 'ortodontia-ortopedia',
      categoryLabel: 'Ortodontia & Ortopedia',
      title: 'Protrusão Maxilar I (Ortopedia Precoce)',
      classification: 'Classe II Div. 1 · 2 fases (24 + 24 meses)',
      duration: '24 + 24 meses',
      summary:
        'Má-oclusão Classe II divisão 1 de Angle tratada precocemente em duas etapas para orientar o crescimento e reduzir o risco de agravamento esquelético.',
      approach:
        'Primeira fase com aparelho ortopédico removível (24 meses), seguida de aparatologia ortodôntica fixa (24 meses) — evitando a progressão da má-oclusão e uma possível necessidade cirúrgica na fase adulta.',
      stages: [
        {
          imageKey: 'case-05-step-1',
          label: 'Etapa Inicial',
          caption: 'Avaliação inicial em fase de crescimento apresentando protrusão maxilar (Classe II div. 1).',
        },
        {
          imageKey: 'case-05-step-2',
          label: 'Em Tratamento',
          caption: 'Acompanhamento intermediário com resposta ortopédica e transição para a fase fixa.',
        },
        {
          imageKey: 'case-05-step-3',
          label: 'Finalização',
          caption: 'Relação oclusal e perfil equilibrados ao término das duas fases de acompanhamento.',
        },
      ],
    },
    {
      id: 'caso-06-protrusao-maxilar-2',
      number: '06',
      category: 'ortodontia-ortopedia',
      categoryLabel: 'Ortodontia & Ortopedia',
      title: 'Protrusão Maxilar II',
      classification: 'Classe II · Aparelho Extra-Oral & Fixo',
      summary:
        'Correção ortodôntica de má-oclusão Classe II com controle de ancoragem e mecânica direcionada em arcos segmentados.',
      approach:
        'Utilizou-se aparelho extra-oral associado à aparatologia ortodôntica fixa, com forças coadjuvantes de elásticos de Classe II intermaxilares em arcos segmentados.',
      stages: [
        {
          imageKey: 'case-06-step-1',
          label: 'Etapa Inicial',
          caption: 'Registro diagnóstico evidenciando protrusão maxilar em má-oclusão de Classe II.',
        },
        {
          imageKey: 'case-06-step-2',
          label: 'Finalização',
          caption: 'Encaixe oclusal ajustado e harmonia do perfil após uso do aparelho extra-oral e mecânica fixa.',
        },
      ],
    },
    {
      id: 'caso-07-protrusao-maxilar-3',
      number: '07',
      category: 'ortodontia-ortopedia',
      categoryLabel: 'Ortodontia & Ortopedia',
      title: 'Protrusão Maxilar III (Pêndulum)',
      classification: 'Classe II Div. 1 · Apoio Fonoaudiológico',
      summary:
        'Má-oclusão Classe II divisão 1 de Angle associada a hábitos de sucção digital e interposição lingual (deglutição atípica anterior).',
      approach:
        'Conduzido com aparelho "Pêndulum" para distalização dos molares e grade impedidora de língua, em atuação conjunta com apoio fonoaudiológico e psicológico.',
      stages: [
        {
          imageKey: 'case-07-step-1',
          label: 'Etapa Inicial',
          caption: 'Documentação inicial revelando protrusão maxilar associada a sucção digital e interposição lingual.',
        },
        {
          imageKey: 'case-07-step-2',
          label: 'Em Tratamento',
          caption: 'Fase ativa com distalização de molares (Pêndulum), grade impedidora e acompanhamento multidisciplinar.',
        },
        {
          imageKey: 'case-07-step-3',
          label: 'Finalização',
          caption: 'Finalização com adequação do trespasse anterior e estabilidade funcional.',
        },
      ],
    },
    {
      id: 'caso-08-mordida-profunda-apinhamento',
      number: '08',
      category: 'ortodontia-ortopedia',
      categoryLabel: 'Ortodontia & Ortopedia',
      title: 'Mordida Profunda Anterior e Apinhamento',
      classification: 'Classe II Div. 2',
      summary:
        'Caso de Classe II divisão 2 de Angle caracterizado por sobremordida profunda e apinhamento do segmento ântero-superior.',
      approach:
        'Tratamento ortodôntico direcionado ao destravamento da oclusão, nivelamento dos incisivos superiores e reposicionamento mandibular anterior.',
      stages: [
        {
          imageKey: 'case-08-step-1',
          label: 'Etapa Inicial',
          caption: 'Registro inicial com sobremordida profunda e apinhamento do segmento ântero-superior.',
        },
        {
          imageKey: 'case-08-step-2',
          label: 'Em Tratamento',
          caption: 'Evolução do destravamento oclusal e alinhamento progressivo dos incisivos.',
        },
        {
          imageKey: 'case-08-step-3',
          label: 'Finalização',
          caption: 'Arcadas niveladas, sobremordida controlada e guia anterior equilibrada.',
        },
      ],
    },
    {
      id: 'caso-09-mordida-cruzada-posterior',
      number: '09',
      category: 'ortodontia-ortopedia',
      categoryLabel: 'Ortodontia & Ortopedia',
      title: 'Mordida Cruzada Posterior Bilateral',
      classification: 'Classe I · Quadrihelix & Fixo',
      summary:
        'Má-oclusão Classe I de Angle acompanhada de mordida cruzada posterior bilateral por atresia transversal da maxila.',
      approach:
        'Tratamento realizado com aparelho quadrihelix para expansão maxilar controlada, integrado à aparatologia ortodôntica fixa para refinamento oclusal.',
      stages: [
        {
          imageKey: 'case-09-step-1',
          label: 'Etapa Inicial',
          caption: 'Condição inicial evidenciando mordida cruzada posterior bilateral em Classe I.',
        },
        {
          imageKey: 'case-09-step-2',
          label: 'Em Tratamento',
          caption: 'Expansão transversal da maxila com aparelho quadrihelix associada ao alinhamento fixo.',
        },
        {
          imageKey: 'case-09-step-3',
          label: 'Finalização',
          caption: 'Relação transversal corrigida entre as arcadas e engrenamento oclusal final.',
        },
      ],
    },
    {
      id: 'caso-10-alinhador-transparente',
      number: '10',
      category: 'agenesia-alinhadores',
      categoryLabel: 'Agenesia & Alinhadores',
      title: 'Alinhador Transparente',
      classification: 'Aparelho Removível Estético',
      summary:
        'Os alinhadores transparentes são placas removíveis e discretas utilizadas em pequenas movimentações dentárias, proporcionando alinhamento e nivelamento confortáveis.',
      approach:
        'Documentação educativa exemplificando o uso do alinhador dental removível sob planejamento e acompanhamento ortodôntico individualizado.',
      stages: [
        {
          imageKey: 'case-10-step-1',
          label: 'Documentação & Alinhador',
          caption: 'Painel ilustrativo de documentação clínica e adaptação do alinhador transparente removível.',
        },
      ],
    },
  ] satisfies ClinicalCaseItem[],
} satisfies ClinicalCasesSection;

/* -------------------------------------------------------------------------- */
/* Seção 4 — Sobre o Especialista (#sobre)                                    */
/* -------------------------------------------------------------------------- */

export const professionalsSection = {
  eyebrow: 'DIREÇÃO CLÍNICA & TRAJETÓRIA',
  title: 'Mais de quatro décadas de prática clínica, docência e atendimento pessoal.',
  subtitle:
    'Na Ortodontia Benedecti, todo o acompanhamento é conduzido diretamente pelo Dr. Douglas Benedecti — da primeira escuta clínica ao acabamento oclusal.',
  doctors: [
    {
      id: 'douglas-benedecti',
      name: 'Dr. Douglas Benedecti',
      shortName: 'Douglas Benedecti',
      croDisplay: 'CRO-SP 22.747',
      croNumber: '22.747',
      isResponsibleDoctor: true,
      role: 'Ortodontia · Ortopedia Funcional dos Maxilares · Dor Orofacial / DTM',
      sinceYear: 1981,
      graduation: 'Cirurgião-Dentista formado em 1981 pela Faculdade de Odontologia UNIMES — Santos/SP.',
      summary:
        'Com mais de quatro décadas de experiência clínica e acadêmica, fundamentou sua formação ortodôntica na Terapia Bioprogressiva de Dr. Robert Ricketts (cursos pela American Association of Orthodontists, Orlando/EUA). Desenvolveu a Técnica de Colagem Indireta de Bráquetes Colitti-Benedecti (Sistema PRO-AID), aplicada na clínica e difundida em palestras pelo país.',
      highlights: [
        'Mestrado em Odontologia',
        'Especialista em Ortodontia e Ortopedia Funcional dos Maxilares',
        'Pós-graduado em Dor Orofacial / DTM',
        'Criador do Sistema PRO-AID (Colagem Indireta Colitti-Benedecti)',
      ],
      academicAppointments: [
        'Ex-professor de graduação e pós-graduação na UNIMES, Lusíadas e UNISANTA (Santos/SP) e na Associação dos Cirurgiões-Dentistas de Ribeirão Preto/SP',
        'Ex-coordenador e professor no Centro de Atualização em Ortodontia do Litoral Paulista (1995)',
        'Ex-professor do curso de DOF/DTM — UNISANTA/SP',
        'Professor do Curso de Diagnóstico e Planejamento em Cirurgia Ortognática',
        'Professor convidado do Instituto Brasileiro de Terapia Bioprogressiva (IBTB)',
      ],
      publications: [
        'Colagem Indireta de Bráquetes — Técnica Colitti & Benedecti',
        'Paciente portador de desordem temporomandibular de origem articular com redução do disco — Uma Visão Multidisciplinar',
      ],
      lattesUrl: 'http://lattes.cnpq.br/2804839377111635',
      portraitArchiveFilename: 'dr-douglas-benedecti.jpg',
      portraitNaturalWidth: 1360,
      portraitNaturalHeight: 1700,
      portraitAlt:
        'Retrato profissional do Dr. Douglas Benedecti de jaleco branco com emblema da Clínica Benedecti, segurando manequim odontológico articulado transparente, CRO-SP 22.747',
      portraitNote:
        'Retrato profissional em alta resolução (1360×1700) localizado em src/assets/images/dr-douglas-benedecti.jpg.',
    },
  ] satisfies DoctorProfile[],
};

/* -------------------------------------------------------------------------- */
/* Seção 5 — A Clínica, Jornada & Guia Orientativo DTM/Sono (#clinica)        */
/* -------------------------------------------------------------------------- */

export const clinicExperienceSection = {
  eyebrow: 'A Clínica · Boqueirão, Santos',
  title: 'Um ambiente pensado para calma, clareza e tempo dedicado a você.',
  subtitle:
    'Localizada na Av. Conselheiro Nébias, no Boqueirão, a clínica prioriza consultas pontuais, diálogo transparente e planejamento criterioso antes de qualquer intervenção.',
  imageKey: 'clinical-suite-minimal' as const,
  imageAlt:
    'Consultório da Clínica de Ortodontia Benedecti no Boqueirão, Santos, com duas cadeiras clínicas brancas e emblema azul da marca na parede.',
  journeySteps: [
    {
      number: '01',
      title: 'Escuta & Avaliação Inicial',
      description:
        'Conversa aprofundada sobre queixas, histórico de saúde, sono, dores faciais e expectativas estéticas ou funcionais.',
    },
    {
      number: '02',
      title: 'Diagnóstico Integrado',
      description:
        'Análise oclusal, articular e facial apoiada, quando necessário, em exames de imagem, modelos de estudo, articulador semi-ajustável ou polissonografia.',
    },
    {
      number: '03',
      title: 'Plano Individualizado',
      description:
        'Apresentação clara das opções terapêuticas (alinhadores, aparelhos estéticos, PRO-AID, placas rígidas ou atuação multidisciplinar), sem pressa ou imposições.',
    },
    {
      number: '04',
      title: 'Acompanhamento Próximo',
      description:
        'Evolução conduzida diretamente pelo Dr. Douglas Benedecti, com foco em conforto, higiene e estabilidade ao longo do tempo.',
    },
  ] satisfies JourneyStep[],
};

export const orientativeSymptomGuide = {
  eyebrow: 'Ferramenta Educativa · Não Diagnóstica',
  title: 'Guia Orientativo de Sinais e Sintomas (DTM & Sono)',
  subtitle:
    'Uma auto-observação tranquila para organizar seus sinais antes de uma conversa com o especialista.',
  clinicalDisclaimer:
    'Aviso clínico importante: este guia tem finalidade exclusivamente educativa e informativa. A auto-observação não substitui a consulta odontológica presencial, exames complementares ou o exame de polissonografia para diagnóstico definitivo de DTM, bruxismo ou apneia do sono.',
  legacySourceNote:
    'O conteúdo abaixo consolida os sinais descritos em /perguntas-dores-faciais (o widget antigo de /teste-dores-atm não estava mais ativo no Wix) e os 8 itens integrais da Escala de Sonolência de Epworth presentes em /teste-disturbio-sono.',
  dtmTab: {
    label: 'Sinais de DTM & Bruxismo',
    intro:
      'Marque os sinais que você tem percebido com frequência no dia a dia. Se reconhecer dois ou mais itens — sobretudo associados a dor —, uma avaliação presencial poderá ajudar a investigar a origem.',
    items: [
      {
        id: 'estalos-mandibula',
        group: 'articulares',
        label: 'Estalos ou ruídos ao abrir e fechar a boca ou mastigar',
        explanation: 'Podem sinalizar sobrecarga ou alteração na dinâmica da ATM.',
      },
      {
        id: 'travamento-boca',
        group: 'articulares',
        label: 'Dificuldade para abrir totalmente a boca ou sensação de travamento',
        explanation: 'Limitações de abertura merecem investigação articular cuidadosa.',
      },
      {
        id: 'dor-face-cansaco',
        group: 'dor-e-musculatura',
        label: 'Dor ou cansaço muscular na face, bochechas ou mandíbula',
        explanation: 'Frequentes ao acordar ou após períodos prolongados de fala e mastigação.',
      },
      {
        id: 'dor-cabeca-pescoco',
        group: 'dor-e-musculatura',
        label: 'Dores de cabeça recorrentes, tensão no pescoço ou ombros',
        explanation: 'Muitas cefaleias tensionais podem apresentar relação com a DTM.',
      },
      {
        id: 'ouvido-zumbido',
        group: 'dor-e-musculatura',
        label: 'Dor próxima ao ouvido, sensação de ouvido tampado ou zumbido',
        explanation: 'A proximidade anatômica entre ATM e ouvido pode gerar sintomas reflexos.',
      },
      {
        id: 'apertamento-bruxismo',
        group: 'habitos-e-bruxismo',
        label: 'Hábito de apertar ou ranger os dentes (de dia ou durante o sono)',
        explanation: 'O bruxismo é um dos principais fatores de sobrecarga articular e dental.',
      },
      {
        id: 'desgaste-sensibilidade',
        group: 'habitos-e-bruxismo',
        label: 'Desgaste visível nos dentes, trincas ou aumento de sensibilidade',
        explanation: 'Sinais indiretos de forças excessivas sobre o esmalte e raízes.',
      },
      {
        id: 'olhos-tontura',
        group: 'dor-e-musculatura',
        label: 'Desconforto atrás dos olhos ou tonturas associadas a tensão facial',
        explanation: 'Devem ser avaliados de forma multidisciplinar em consulta.',
      },
    ] satisfies DtmSymptomItem[],
    thresholds: [
      {
        min: 0,
        max: 1,
        title: 'Poucos sinais observados',
        guidance:
          'Se não houver dor ou desconforto relevante, mantenha o acompanhamento odontológico de rotina e observe eventual evolução ao longo do tempo.',
      },
      {
        min: 2,
        max: 3,
        title: 'Sinais que merecem atenção',
        guidance:
          'A presença recorrente de alguns desses sintomas pode estar ligada a sobrecarga muscular ou bruxismo. Uma avaliação presencial ajuda a esclarecer a causa com tranquilidade.',
      },
      {
        min: 4,
        max: 8,
        title: 'Recomendação de avaliação presencial',
        guidance:
          'Vários sinais concomitantes sugerem benefício em realizar exame clínico detalhado de ATM, musculatura mastigatória e oclusão junto a um especialista em Dor Orofacial / DTM.',
      },
    ],
    ctaLabel: 'Conversar sobre avaliação de DTM',
    whatsappMessage: whatsappMessages.dtmGuide,
  },
  sleepTab: {
    label: 'Sono & Escala de Epworth',
    intro:
      'Utilizada amplamente como triagem orientativa de sonolência diurna, a Escala de Epworth convida você a refletir sobre a chance de cochilar em oito situações cotidianas — diferenciando sonolência de cansaço ocasional.',
    helperNote: 'Quando possível, peça também a percepção de quem convive com você.',
    scaleOptions: [
      { score: 0, label: 'Nenhuma chance', shortLabel: '0' },
      { score: 1, label: 'Chance pequena', shortLabel: '1' },
      { score: 2, label: 'Chance moderada', shortLabel: '2' },
      { score: 3, label: 'Chance alta', shortLabel: '3' },
    ] satisfies EpworthScaleOption[],
    items: [
      { id: 'epw-1', situation: 'Sentado e lendo' },
      { id: 'epw-2', situation: 'Assistindo à TV' },
      { id: 'epw-3', situation: 'Sentado inativo em local público (teatro ou cinema)' },
      { id: 'epw-4', situation: 'Como passageiro, em carro ou ônibus, numa viagem de uma hora sem paradas' },
      { id: 'epw-5', situation: 'Deitado para descansar à tarde' },
      { id: 'epw-6', situation: 'Sentado e conversando com alguém' },
      { id: 'epw-7', situation: 'Sentado sossegadamente após o almoço, sem ter ingerido bebida alcoólica' },
      { id: 'epw-8', situation: 'Em um carro, parado por alguns minutos no trânsito' },
    ] satisfies EpworthItem[],
    interpretationBands: [
      {
        min: 0,
        max: 10,
        title: 'Pontuação dentro da faixa habitual (0 a 10)',
        guidance:
          'Baixo indício de sonolência diurna pela triagem de Epworth. Ainda assim, caso haja ronco alto frequente ou pausas respiratórias relatadas, vale comentar em consulta.',
      },
      {
        min: 11,
        max: 15,
        title: 'Sonolência diurna significativa (11 a 15)',
        guidance:
          'Sugere atenção à qualidade do sono. Recomenda-se conversar com médico do sono e cirurgião-dentista habilitado para investigar fatores respiratórios.',
      },
      {
        min: 16,
        max: 24,
        title: 'Sonolência acentuada — investigação prioritária (16 a 24)',
        guidance:
          'Pontuações acima de 15 são um possível indicador de sonolência excessiva presente em quadros como apneia do sono. O diagnóstico definitivo somente pode ser realizado por meio de polissonografia médica.',
      },
    ] satisfies EpworthInterpretationBand[],
    ctaLabel: 'Conversar sobre avaliação do sono',
    whatsappMessage: whatsappMessages.sleepGuide,
  },
};

/* -------------------------------------------------------------------------- */
/* Seção 6 — Prova Social / Reputação Verificada (SEM depoimentos inventados) */
/* -------------------------------------------------------------------------- */

export const reputationSection = {
  eyebrow: 'Reputação & Trajetória Verificada',
  title: 'Confiança construída paciente a paciente desde 1981.',
  /**
   * Transparência factual: não existiam depoimentos textuais no site Wix legado.
   * Por ética (e para nunca fabricar citações), exibimos apenas dados verificados.
   */
  hasLegacyWrittenTestimonials: false,
  googleRating: {
    scoreDisplay: '5,0',
    maxScore: '5,0',
    reviewCount: 34,
    label: 'Avaliação média no Google',
    sourceLabel: 'Clínica de Odontologia Benedecti · Boqueirão, Santos - SP',
    verifiedAt: 'Dezembro de 2026',
    url: clinicContact.address.googleMapsUrl,
    ctaLabel: 'Ver avaliações reais no Google',
  },
  credentialsStrip: [
    {
      title: '4+ décadas de prática',
      detail: 'Atuação ininterrupta em Santos desde 1981.',
    },
    {
      title: 'Produção e difusão científica',
      detail: 'Técnica PRO-AID apresentada em cursos e palestras no Brasil.',
    },
    {
      title: 'Docência e cirurgia ortognática',
      detail: 'Professor convidado do IBTB e do Curso de Diagnóstico em Cirurgia Ortognática.',
    },
  ],
};

/* -------------------------------------------------------------------------- */
/* Seção 7 — FAQ Estratégico (#duvidas)                                       */
/* -------------------------------------------------------------------------- */

export const faqSection = {
  eyebrow: 'Dúvidas Frequentes',
  title: 'Esclarecimentos objetivos antes da sua consulta.',
  subtitle:
    'Respostas diretas baseadas nas perguntas mais recebidas em nossa clínica sobre Ortodontia, Sistema PRO-AID, DTM e Odontologia do Sono.',
  categories: [
    'Todas',
    'Primeira Consulta',
    'Ortodontia & Aparelhos',
    'Sistema PRO-AID',
    'DTM & Bruxismo',
    'Ronco & Apneia',
    'Localização & Atendimento',
  ] as const,
  items: [
    {
      id: 'faq-01',
      category: 'Primeira Consulta',
      question: 'Qual é a melhor idade para levar uma criança ao ortodontista?',
      answer:
        'A primeira avaliação ortodôntica costuma ser indicada por volta dos 6 anos, período em que nascem os primeiros molares permanentes. Porém, quando há alterações esqueléticas, mordida cruzada ou hábitos como sucção digital e respiração bucal, vale realizar a consulta ainda mais cedo.',
    },
    {
      id: 'faq-02',
      category: 'Primeira Consulta',
      question: 'Quanto custa um tratamento ortodôntico ou com alinhadores?',
      answer:
        'Cada correção é individualizada e depende da complexidade do caso, dos objetivos clínicos, da técnica escolhida e do tempo estimado. Por respeito às normas éticas e à precisão diagnóstica, o planejamento e os valores são apresentados somente após avaliação presencial com o especialista.',
    },
    {
      id: 'faq-03',
      category: 'Ortodontia & Aparelhos',
      question: 'Adultos podem fazer tratamento ortodôntico?',
      answer:
        'Sim. Com a evolução dos materiais e da biomecânica ortodôntica — incluindo alinhadores transparentes, bráquetes de safira, cerâmica e ortodontia lingual —, o atendimento de pacientes adultos é cada vez mais frequente e adaptável à rotina profissional e social.',
    },
    {
      id: 'faq-04',
      category: 'Ortodontia & Aparelhos',
      question: 'Em média, quanto tempo dura um tratamento ortodôntico?',
      answer:
        'A duração média costuma variar em torno de 12 a 24 meses, mas casos interceptativos, estéticos pontuais ou ortodôntico-cirúrgicos seguem prazos próprios. A estimativa responsável só pode ser definida após o exame clínico e a análise da documentação.',
    },
    {
      id: 'faq-05',
      category: 'Ortodontia & Aparelhos',
      question: 'O aparelho ortodôntico fixo mancha os dentes?',
      answer:
        'Não. O que provoca manchas e descalcificação do esmalte é o acúmulo de placa bacteriana ao redor dos bráquetes quando a higienização não é feita adequadamente após as refeições. Com escovação atenta e orientações preventivas, os dentes permanecem saudáveis durante todo o tratamento.',
    },
    {
      id: 'faq-06',
      category: 'Ortodontia & Aparelhos',
      question: 'Usar alinhadores transparentes (Invisalign) dói?',
      answer:
        'Como as placas são lisas e removíveis, não há fios ou bráquetes metálicos irritando bochechas e gengivas. A sensação mais comum é uma leve pressão passageira nos primeiros dias após a troca de cada conjunto de alinhadores, sinal de adaptação ao movimento planejado.',
    },
    {
      id: 'faq-07',
      category: 'Sistema PRO-AID',
      question: 'O que é a técnica de colagem indireta Colitti-Benedecti (Sistema PRO-AID)?',
      answer:
        'É um protocolo autoral desenvolvido pelo Dr. Douglas Benedecti que realiza o posicionamento dos bráquetes primeiramente em laboratório, sobre modelos, transferindo-os depois com agilidade para os dentes em consultório. Isso reduz o tempo de cadeira na instalação, diminui o cansaço do paciente e favorece maior precisão no posicionamento dos acessórios.',
    },
    {
      id: 'faq-08',
      category: 'DTM & Bruxismo',
      question: 'Devo me preocupar com estalos na mandíbula ou dores de cabeça frequentes?',
      answer:
        'Estalos ao abrir a boca, especialmente quando acompanhados de dor, sensação de ouvido tampado, zumbido, fadiga facial ou travamento mandibular, podem sinalizar disfunção temporomandibular (DTM). Uma avaliação criteriosa permite identificar a origem e orientar cuidados conservadores antes que o quadro se agrave.',
    },
    {
      id: 'faq-09',
      category: 'DTM & Bruxismo',
      question: 'Para DTM e bruxismo, é melhor placa macia ou placa rígida?',
      answer:
        'Os protocolos odontológicos de referência priorizam a placa interoclusal rígida, confeccionada sob medida a partir de registros e montagem em articulador semi-ajustável. Como DTM e bruxismo são multifatoriais, a placa atua dentro de um cuidado mais amplo que pode incluir autocuidado, fisioterapia, fonoaudiologia e avaliação oclusal.',
    },
    {
      id: 'faq-10',
      category: 'Ronco & Apneia',
      question: 'Todo mundo que ronca tem apneia do sono? Como é feito o diagnóstico?',
      answer:
        'Nem toda pessoa que ronca tem apneia, mas o ronco frequente e intenso merece investigação — especialmente se houver pausas respiratórias ou sonolência diurna. O diagnóstico definitivo é médico e realizado por meio do exame de polissonografia.',
    },
    {
      id: 'faq-11',
      category: 'Ronco & Apneia',
      question: 'Como funciona o aparelho intraoral para ronco e apneia? Ele cura o problema?',
      answer:
        'O aparelho intraoral de avanço mandibular é usado apenas para dormir e mantém as vias aéreas mais abertas, sendo comumente indicado para ronco, apneia leve a moderada e pacientes que não se adaptam ao CPAP (com indicação médica). Ele não cura definitivamente o quadro: funciona como um óculos, atuando durante as noites em que é utilizado.',
    },
    {
      id: 'faq-12',
      category: 'Localização & Atendimento',
      question: 'Onde fica a clínica e como agendar uma avaliação?',
      answer:
        'Estamos na Av. Conselheiro Nébias, 580, conjunto 21, bairro Boqueirão, em Santos - SP (CEP 11045-002). O agendamento é feito diretamente pelo WhatsApp (13) 99157-5748 ou pelo telefone (13) 3232-1720.',
    },
  ] satisfies FaqItem[],
};

/* -------------------------------------------------------------------------- */
/* Seção 8 — Localização, Horários & Contato (#contato)                       */
/* -------------------------------------------------------------------------- */

export const contactSection = {
  eyebrow: 'Localização & Agendamento',
  title: 'Agende sua avaliação em Santos.',
  subtitle:
    'Atendimento com hora marcada no Boqueirão. Fale diretamente com nossa equipe pelo WhatsApp ou telefone para consultar os horários disponíveis.',
  mapFacade: {
    label: 'Av. Conselheiro Nébias, 580 · cj. 21 · Boqueirão, Santos - SP',
    ctaLabel: 'Abrir no Google Maps',
    loadInteractiveLabel: 'Carregar mapa interativo',
    directionsLabel: 'Traçar rota',
    embedUrl:
      'https://maps.google.com/maps?q=-23.9593194,-46.3232617&z=16&output=embed',
  },
  directChannels: {
    title: 'Agendamento direto',
    subtitle:
      'Converse diretamente com a recepção da clínica pelo WhatsApp ou telefone — atendimento ágil, pessoal e sem formulários.',
    whatsappLabel: 'WhatsApp',
    whatsappDescription: 'Envie uma mensagem para consultar datas e horários disponíveis para avaliação.',
    whatsappCtaLabel: 'Agendar pelo WhatsApp',
    phoneLabel: 'Telefone',
    phoneDescription: 'Prefere ligar? Nossa equipe atende de segunda a sexta, das 9h às 18h.',
    phoneCtaLabel: 'Ligar para (13) 3232-1720',
  },
  footer: {
    tagline:
      'Ortodontia, Ortopedia Funcional dos Maxilares, Dor Orofacial / DTM e Odontologia do Sono em Santos desde 1981.',
    ethicalNotice:
      'Conteúdo informativo elaborado em consonância com as diretrizes éticas do Conselho Federal de Odontologia (Res. CFO 118/2012 e 196/2019), sob responsabilidade técnica do Dr. Douglas Benedecti (CRO-SP 22.747). As informações e séries clínicas deste site não substituem avaliação presencial nem garantem resultados idênticos.',
    copyrightYear: 2026,
  },
};

export const clinicContent = {
  siteUrl,
  clinicName,
  clinicOfficialGoogleName,
  clinicRegistration,
  responsibleDoctor,
  clinicContact,
  whatsappMessages,
  socialLinks,
  unverifiedSocialPendingClientConfirmation,
  redirectReference,
  navigationLinks,
  heroContent,
  authoritySection,
  treatmentsSection,
  clinicalCasesSection,
  professionalsSection,
  clinicExperienceSection,
  orientativeSymptomGuide,
  reputationSection,
  faqSection,
  contactSection,
} as const;

export default clinicContent;
