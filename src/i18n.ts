export type Lang = 'pt' | 'en';
export type Text = string | { pt: string; en: string };

export const htmlLang: Record<Lang, string> = { pt: 'pt-BR', en: 'en' };

/** Devolve o texto no idioma pedido; strings simples valem para os dois. */
export const tr = (value: Text, lang: Lang) => (typeof value === 'string' ? value : value[lang]);

// Mesmas seções e endereços do site anterior (Hugo/Wowchemy).
export const sections = ['project', 'publication', 'event'] as const;
export type Section = (typeof sections)[number];
export type RouteKey = 'home' | Section;

export const routePath = (route: RouteKey, lang: Lang) => {
  const prefix = lang === 'en' ? '/en/' : '/';
  return route === 'home' ? prefix : `${prefix}${route}/`;
};

export const profile = {
  name: 'Igor Laltuf',
  photo: '/img/igor-laltuf.jpg',
  linkedin: 'https://www.linkedin.com/in/igor-laltuf',
  github: 'https://github.com/igorlaltuf',
  lattes: 'http://lattes.cnpq.br/5699782942046423',
  orcid: 'https://orcid.org/0000-0002-5614-4404',
};

export const ui = {
  pt: {
    siteDescription:
      'Igor Laltuf, engenheiro de dados e IA na Fiquem Sabendo. Economista e mestre em Planejamento Urbano e Regional.',
    nav: {
      home: 'Sobre',
      project: 'Projetos',
      publication: 'Publicações',
      event: 'Eventos',
    },
    lead: {
      project: 'Pacotes de R, painéis e aplicativos com dados públicos.',
      publication: 'Artigos, capítulos de livros, relatórios e outros textos.',
      event: 'Palestras, oficinas, cursos e aulas.',
    },
    skip: 'Pular para o conteúdo',
    mainNav: 'Principal',
    otherLang: 'English',
    role: 'Engenheiro de dados e IA',
    org: 'Fiquem Sabendo',
    location: 'Brasília, DF',
    bioTitle: 'Biografia',
    bio: [
      'Sou engenheiro de dados e IA na Fiquem Sabendo, organização dedicada à transparência pública, onde trabalho com tecnologia cívica: os pipelines de dados da Agenda Transparente, que monitora as agendas de autoridades do governo federal, e a LAIA, uma ferramenta de inteligência artificial para redigir recursos de Lei de Acesso à Informação.',
      'Sou economista pela Universidade Federal Fluminense (UFF) e mestre em Planejamento Urbano e Regional pelo IPPUR-UFRJ, com mais de 10 anos de experiência em análise de dados públicos. Minha dissertação, sobre a economia política do sistema BRT do Rio de Janeiro, foi indicada ao prêmio da ANPUR.',
      'Também desenvolvo e mantenho pacotes de R para acesso a dados públicos brasileiros: dail, bndesr, ispdata e BrazilCrime.',
    ],
    interestsTitle: 'Interesses',
    interests: [
      'Transparência pública e Lei de Acesso à Informação',
      'Engenharia de dados e IA aplicada',
      'Relações entre governo e setor privado',
    ],
    educationTitle: 'Formação',
    experienceTitle: 'Experiência',
    roleLabel: 'Meu papel',
    present: 'atual',
    photoAlt: 'Imagem do evento',
    jobDetails: 'Atribuições e resultados',
    keywordsLabel: 'Palavras-chave',
    projectGroups: { 'r-package': 'Pacotes de R', app: 'Painéis e aplicativos' },
    pubTypes: {
      article: 'Artigos em periódicos',
      chapter: 'Capítulos de livros',
      thesis: 'Dissertação',
      'working-paper': 'Textos para discussão',
      report: 'Relatórios',
      media: 'Outros textos',
    },
    footer: 'Feito com Astro.',
  },
  en: {
    siteDescription:
      'Igor Laltuf, data and AI engineer at Fiquem Sabendo. Economist with a master’s in Urban and Regional Planning.',
    nav: {
      home: 'About',
      project: 'Projects',
      publication: 'Publications',
      event: 'Talks',
    },
    lead: {
      project: 'R packages, dashboards and apps built on public data.',
      publication: 'Journal articles, book chapters, reports and other writing.',
      event: 'Talks, workshops, courses and guest lectures.',
    },
    skip: 'Skip to content',
    mainNav: 'Main',
    otherLang: 'Português',
    role: 'Data and AI Engineer',
    org: 'Fiquem Sabendo',
    location: 'Brasília, Brazil',
    bioTitle: 'Biography',
    bio: [
      'I am a data and AI engineer at Fiquem Sabendo, a Brazilian nonprofit focused on government transparency, where I work on civic technology: the data pipelines behind Agenda Transparente, which tracks the official schedules of federal government officials, and LAIA, an AI tool that drafts freedom-of-information appeals.',
      'I am an economist from Universidade Federal Fluminense (UFF) and hold a master’s in Urban and Regional Planning from IPPUR-UFRJ, with more than 10 years of experience analysing public data. My thesis, on the political economy of Rio de Janeiro’s BRT system, was nominated for the ANPUR prize.',
      'I also develop and maintain R packages for Brazilian public data: dail, bndesr, ispdata and BrazilCrime.',
    ],
    interestsTitle: 'Interests',
    interests: [
      'Government transparency and freedom of information',
      'Data engineering and applied AI',
      'Relations between government and the private sector',
    ],
    educationTitle: 'Education',
    experienceTitle: 'Experience',
    roleLabel: 'My role',
    present: 'present',
    photoAlt: 'Event image',
    jobDetails: 'Responsibilities and results',
    keywordsLabel: 'Keywords',
    projectGroups: { 'r-package': 'R packages', app: 'Dashboards and apps' },
    pubTypes: {
      article: 'Journal articles',
      chapter: 'Book chapters',
      thesis: 'Thesis',
      'working-paper': 'Working papers',
      report: 'Reports',
      media: 'Other writing',
    },
    footer: 'Built with Astro.',
  },
} as const;

// Formação e experiência seguem o LinkedIn.
export const education: { title: Text; school: string; period: string }[] = [
  {
    title: {
      pt: 'Especialização em Engenharia de IA, Machine Learning e Deep Learning',
      en: 'Specialization in AI Engineering, Machine Learning and Deep Learning',
    },
    school: 'Instituto Infnet',
    period: '2026–2027',
  },
  {
    title: { pt: 'Mestrado em Planejamento Urbano e Regional', en: 'Master’s in Urban and Regional Planning' },
    school: 'Universidade Federal do Rio de Janeiro (IPPUR-UFRJ)',
    period: '2019–2022',
  },
  {
    title: { pt: 'Graduação em Ciências Econômicas', en: 'Bachelor’s in Economics' },
    school: 'Universidade Federal Fluminense (UFF)',
    period: '2009–2015',
  },
];
