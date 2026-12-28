/**
 * Dados estruturados SEO Local, E-E-A-T (YMYL saúde) e JSON-LD (@graph)
 * da Clínica de Ortodontia Benedecti — Santos/SP.
 *
 * Single Source of Truth: todos os dados factuais (NAP, CRO-SP, horários,
 * tratamentos, corpo clínico, avaliação verificada Google e FAQ) são
 * importados diretamente de `./clinicContent` para garantir 100% de
 * consistência entre HTML visível, Schema.org e `/llms.txt`.
 */

import {
  clinicContact,
  clinicName,
  clinicOfficialGoogleName,
  faqSection,
  professionalsSection,
  reputationSection,
  responsibleDoctor,
  siteUrl,
  socialLinks,
  treatmentsSection,
  type DoctorProfile,
  type TreatmentItem,
} from './clinicContent';

export const canonicalUrl = `${siteUrl}/`;
export const seoDatePublished = '2026-12-28';
export const seoDateModified = '2026-12-28';

export const seoDefaults = {
  title: 'Ortodontista em Santos e DTM | Ortodontia Benedecti — Boqueirão',
  ogTitle: 'Ortodontia Benedecti | Ortodontista, DTM e Sono em Santos/SP',
  description:
    'Ortodontia em Santos/SP (Boqueirão): Invisalign, aparelhos estéticos, Técnica PRO-AID, DTM/bruxismo e ronco/apneia. Dr. Douglas Benedecti, CRO-SP 22.747.',
  robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  themeColor: '#F8F6F2',
  locale: 'pt_BR',
  language: 'pt-BR',
  ogImage: `${canonicalUrl}og-cover.png`,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt:
    'Ortodontia Benedecti — Ortodontia, Dor Orofacial (DTM) e Odontologia do Sono no Boqueirão, Santos/SP. CRO-SP 22.747 e CRO-SP 94.804.',
  geoRegion: 'BR-SP',
  geoPlacename: clinicContact.address.city,
  geoPosition: `${clinicContact.address.latitude};${clinicContact.address.longitude}`,
  icbm: `${clinicContact.address.latitude}, ${clinicContact.address.longitude}`,
} as const;

const schemaIds = {
  website: `${canonicalUrl}#website`,
  webpage: `${canonicalUrl}#webpage`,
  clinic: `${canonicalUrl}#clinic`,
  faq: `${canonicalUrl}#faq`,
  ogImage: `${canonicalUrl}#og-image`,
  logo: `${canonicalUrl}#logo`,
  doctor: (id: DoctorProfile['id']) => `${canonicalUrl}#dr-${id}`,
  treatment: (id: TreatmentItem['id']) => `${canonicalUrl}#tratamento-${id}`,
} as const;

const phoneSchema = clinicContact.phoneE164.replace(/\s+/g, '-');
const whatsappPhoneSchema = '+55-13-99157-5748';
const verifiedRatingValue = Number(reputationSection.googleRating.scoreDisplay.replace(',', '.'));

const treatmentMetaById: Record<
  TreatmentItem['id'],
  {
    types: ('MedicalProcedure' | 'MedicalTherapy' | 'Service')[];
    bodyLocation: string;
    procedureType?: string;
    serviceType: string;
  }
> = {
  'alinhadores-invisalign': {
    types: ['MedicalProcedure', 'Service'],
    bodyLocation: 'Arcadas dentárias superior e inferior',
    procedureType: 'https://schema.org/NoninvasiveProcedure',
    serviceType: 'Alinhadores transparentes e ortodontia digital (Invisalign)',
  },
  'aparelhos-esteticos-lingual': {
    types: ['MedicalProcedure', 'Service'],
    bodyLocation: 'Arcadas dentárias superior e inferior',
    procedureType: 'https://schema.org/NoninvasiveProcedure',
    serviceType: 'Aparelhos ortodônticos estéticos (safira, cerâmica) e ortodontia lingual',
  },
  'sistema-pro-aid': {
    types: ['MedicalProcedure', 'Service'],
    bodyLocation: 'Arcadas dentárias superior e inferior',
    procedureType: 'https://schema.org/NoninvasiveProcedure',
    serviceType: 'Colagem indireta de bráquetes ortodônticos — Técnica Colitti-Benedecti (Sistema PRO-AID)',
  },
  'ortodontia-interceptativa-cirurgica': {
    types: ['MedicalProcedure', 'Service'],
    bodyLocation: 'Complexo craniofacial, maxila e mandíbula',
    serviceType: 'Ortodontia interceptativa infantil, adulta e preparo ortodôntico-cirúrgico',
  },
  'atm-dtm-bruxismo': {
    types: ['MedicalTherapy', 'Service'],
    bodyLocation: 'Articulação temporomandibular (ATM), musculatura mastigatória e face',
    serviceType: 'Diagnóstico e terapia conservadora multidisciplinar em DTM, bruxismo e dor orofacial',
  },
  'odontologia-do-sono': {
    types: ['MedicalTherapy', 'Service'],
    bodyLocation: 'Vias aéreas superiores e mandíbula',
    serviceType: 'Terapia odontológica com aparelho intraoral para ronco e apneia obstrutiva do sono',
  },
};

const doctorMetadataById: Record<
  DoctorProfile['id'],
  {
    alumniName: string;
    alumniLocation: string;
    knowsAbout: string[];
    affiliation?: { name: string; location: string };
    extraCredentials: { name: string; category: string }[];
  }
> = {
  'douglas-benedecti': {
    alumniName: 'Faculdade de Odontologia UNIMES',
    alumniLocation: 'Santos, SP, Brasil',
    knowsAbout: [
      'Ortodontia',
      'Ortopedia Funcional dos Maxilares',
      'Terapia Bioprogressiva de Ricketts',
      'Colagem Indireta de Bráquetes (Sistema PRO-AID / Técnica Colitti-Benedecti)',
      'Dor Orofacial e DTM',
      'Preparo Ortodôntico para Cirurgia Ortognática',
    ],
    affiliation: {
      name: 'Instituto Brasileiro de Terapia Bioprogressiva (IBTB)',
      location: 'Brasil',
    },
    extraCredentials: [
      { category: 'Pós-graduação Stricto Sensu', name: 'Mestrado em Odontologia' },
      {
        category: 'Especialidade Odontológica',
        name: 'Especialista em Ortodontia e Ortopedia Funcional dos Maxilares',
      },
      { category: 'Pós-graduação', name: 'Pós-graduado em Dor Orofacial / DTM' },
    ],
  },
  'guilherme-benedecti': {
    alumniName: 'Faculdade de Odontologia de Ribeirão Preto — Universidade de São Paulo (FORP-USP)',
    alumniLocation: 'Ribeirão Preto, SP, Brasil',
    knowsAbout: [
      'Dor Orofacial e Disfunção Temporomandibular (DTM)',
      'Bruxismo',
      'Ortodontia Adulta e Clínica',
      'Ancoragem Ortodôntica com Mini-implantes',
      'Colagem Indireta de Bráquetes (Sistema PRO-AID)',
      'Diagnóstico e Planejamento em Cirurgia Ortognática',
    ],
    affiliation: {
      name: 'Instituto da Face e Pescoço (IFP) — Hospital Ana Costa',
      location: 'Santos, SP, Brasil',
    },
    extraCredentials: [
      {
        category: 'Especialidade Odontológica',
        name: 'Especialista em Dor Orofacial / DTM',
      },
      {
        category: 'Capacitação',
        name: 'Ancoragem Ortodôntica com Mini-implantes (ILAPEO/PR)',
      },
    ],
  },
};

const citySantos = {
  '@type': 'City',
  '@id': `${canonicalUrl}#santos`,
  name: clinicContact.address.city,
  containedInPlace: {
    '@type': 'State',
    name: 'São Paulo',
    alternateName: clinicContact.address.state,
    containedInPlace: {
      '@type': 'Country',
      name: 'Brasil',
      alternateName: clinicContact.address.country,
    },
  },
};

const areaServedNodes = [
  { '@id': citySantos['@id'] },
  {
    '@type': 'AdministrativeArea',
    name: 'Baixada Santista',
    containedInPlace: {
      '@type': 'State',
      name: 'São Paulo',
    },
  },
  ...['Boqueirão', 'Gonzaga', 'Embaré'].map((neighborhood) => ({
    '@type': 'Place',
    name: `${neighborhood}, Santos`,
    containedInPlace: { '@id': citySantos['@id'] },
  })),
];

const treatmentNodes = treatmentsSection.items.map((item) => {
  const meta = treatmentMetaById[item.id];
  return {
    '@type': meta.types,
    '@id': schemaIds.treatment(item.id),
    name: item.title,
    alternateName: item.shortTitle,
    description: `${item.cardSummary} ${item.fullDescription[0]}`,
    howPerformed: item.fullDescription[1] ?? item.fullDescription[0],
    serviceType: meta.serviceType,
    bodyLocation: meta.bodyLocation,
    ...(meta.procedureType ? { procedureType: meta.procedureType } : {}),
    relevantSpecialty: 'https://schema.org/Dentistry',
    medicineSystem: 'https://schema.org/WesternConventional',
    provider: { '@id': schemaIds.clinic },
    areaServed: { '@id': citySantos['@id'] },
    url: `${canonicalUrl}#tratamentos`,
  };
});

const doctorNodes = professionalsSection.doctors.map((doctor) => {
  const meta = doctorMetadataById[doctor.id];
  return {
    '@type': 'Person',
    '@id': schemaIds.doctor(doctor.id),
    name: doctor.name,
    alternateName: doctor.shortName,
    jobTitle: doctor.role,
    description: doctor.summary,
    hasCredential: [
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'Registro Profissional',
        name: doctor.croDisplay,
        identifier: doctor.croNumber,
        recognizedBy: {
          '@type': 'Organization',
          name: 'Conselho Regional de Odontologia de São Paulo (CRO-SP)',
          url: 'https://www.crosp.org.br/',
        },
      },
      ...meta.extraCredentials.map((cred) => ({
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: cred.category,
        name: cred.name,
      })),
    ],
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: meta.alumniName,
      address: {
        '@type': 'PostalAddress',
        addressLocality: meta.alumniLocation,
        addressCountry: 'BR',
      },
    },
    ...(meta.affiliation
      ? {
          affiliation: {
            '@type': 'Organization',
            name: meta.affiliation.name,
            address: meta.affiliation.location,
          },
        }
      : {}),
    knowsAbout: meta.knowsAbout,
    sameAs: [doctor.lattesUrl],
    worksFor: { '@id': schemaIds.clinic },
    workLocation: { '@id': schemaIds.clinic },
  };
});

const sameAsUrls = [
  ...socialLinks.filter((link) => link.verified).map((link) => link.url),
  clinicContact.address.googleMapsUrl,
];

const clinicNode = {
  '@type': ['Dentist', 'MedicalClinic'],
  '@id': schemaIds.clinic,
  name: clinicName,
  alternateName: clinicOfficialGoogleName,
  description: seoDefaults.description,
  url: canonicalUrl,
  telephone: phoneSchema,
  foundingDate: '1981',
  isAcceptingNewPatients: true,
  image: { '@id': schemaIds.ogImage },
  logo: { '@id': schemaIds.logo },
  hasMap: clinicContact.address.googleMapsUrl,
  address: {
    '@type': 'PostalAddress',
    streetAddress: `${clinicContact.address.street}, cj. 21 — ${clinicContact.address.neighborhood}`,
    addressLocality: clinicContact.address.city,
    addressRegion: clinicContact.address.state,
    postalCode: clinicContact.address.postalCode,
    addressCountry: clinicContact.address.country,
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: clinicContact.address.latitude,
    longitude: clinicContact.address.longitude,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:00',
    },
  ],
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'agendamento e atendimento',
      telephone: phoneSchema,
      areaServed: 'BR',
      availableLanguage: 'Portuguese',
    },
    {
      '@type': 'ContactPoint',
      contactType: 'WhatsApp — agendamento de avaliações',
      telephone: whatsappPhoneSchema,
      url: clinicContact.whatsappBaseUrl,
      areaServed: 'BR',
      availableLanguage: 'Portuguese',
    },
  ],
  areaServed: areaServedNodes,
  medicalSpecialty: ['Orthodontics', 'Dentistry'],
  knowsAbout: [
    'Ortodontia',
    'Alinhadores Transparentes (Invisalign)',
    'Aparelhos Estéticos de Safira e Cerâmica',
    'Ortodontia Lingual',
    'Técnica Colitti-Benedecti (Sistema PRO-AID)',
    'Ortopedia Funcional dos Maxilares',
    'Preparo Ortodôntico-Cirúrgico (Cirurgia Ortognática)',
    'ATM, DTM, Bruxismo e Dor Orofacial',
    'Odontologia do Sono — Ronco e Apneia Obstrutiva do Sono',
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: verifiedRatingValue,
    bestRating: 5,
    worstRating: 1,
    ratingCount: reputationSection.googleRating.reviewCount,
  },
  sameAs: sameAsUrls,
  founder: { '@id': schemaIds.doctor('douglas-benedecti') },
  employee: professionalsSection.doctors.map((doctor) => ({
    '@id': schemaIds.doctor(doctor.id),
  })),
  availableService: treatmentsSection.items.map((item) => ({
    '@id': schemaIds.treatment(item.id),
  })),
};

const faqNode = {
  '@type': 'FAQPage',
  '@id': schemaIds.faq,
  inLanguage: seoDefaults.language,
  isPartOf: { '@id': schemaIds.webpage },
  about: { '@id': schemaIds.clinic },
  mainEntity: faqSection.items.map((item) => ({
    '@type': 'Question',
    '@id': `${canonicalUrl}#${item.id}`,
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};

export const clinicJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ImageObject',
      '@id': schemaIds.ogImage,
      url: seoDefaults.ogImage,
      contentUrl: seoDefaults.ogImage,
      width: seoDefaults.ogImageWidth,
      height: seoDefaults.ogImageHeight,
      encodingFormat: 'image/png',
      caption: seoDefaults.ogImageAlt,
    },
    {
      '@type': 'ImageObject',
      '@id': schemaIds.logo,
      url: `${canonicalUrl}favicon.svg`,
      contentUrl: `${canonicalUrl}favicon.svg`,
      width: 512,
      height: 512,
      encodingFormat: 'image/svg+xml',
      caption: `Monograma ${clinicName}`,
    },
    {
      '@type': 'WebSite',
      '@id': schemaIds.website,
      url: canonicalUrl,
      name: clinicName,
      alternateName: clinicOfficialGoogleName,
      description: seoDefaults.description,
      inLanguage: seoDefaults.language,
      publisher: { '@id': schemaIds.clinic },
    },
    {
      '@type': ['WebPage', 'MedicalWebPage'],
      '@id': schemaIds.webpage,
      url: canonicalUrl,
      name: seoDefaults.title,
      description: seoDefaults.description,
      inLanguage: seoDefaults.language,
      isPartOf: { '@id': schemaIds.website },
      about: { '@id': schemaIds.clinic },
      mainEntity: { '@id': schemaIds.clinic },
      primaryImageOfPage: { '@id': schemaIds.ogImage },
      reviewedBy: { '@id': schemaIds.doctor('douglas-benedecti') },
      lastReviewed: seoDateModified,
      datePublished: seoDatePublished,
      dateModified: seoDateModified,
      audience: {
        '@type': 'MedicalAudience',
        audienceType: 'Patient',
        geographicArea: { '@id': citySantos['@id'] },
      },
      hasPart: [{ '@id': schemaIds.faq }],
    },
    citySantos,
    clinicNode,
    ...doctorNodes,
    ...treatmentNodes,
    faqNode,
  ],
};

export const seoAuthorMeta = `${responsibleDoctor.name} (${responsibleDoctor.cro}) — ${clinicName}`;
