import type { Text } from "./i18n";

// Cargos, períodos e textos seguem o LinkedIn (o original está em inglês;
// a versão em português é tradução).
export interface JobSection {
  heading: Text;
  items?: Text[];
  text?: Text;
  link?: { label: Text; url: string };
}

export interface Job {
  title: Text;
  org: Text;
  logo: string;
  period: Text;
  intro?: Text;
  sections: JobSection[];
}

export const experience: Job[] = [
  {
    title: {
      pt: "Engenheiro de dados e IA",
      en: "Data and AI Engineer",
    },
    org: "Fiquem Sabendo",
    logo: "/img/logos/fs.svg",
    period: {
      pt: "jul. 2023 – atual",
      en: "Jul 2023 – present",
    },
    sections: [
      {
        heading: {
          pt: "Atribuições",
          en: "Responsibilities",
        },
        items: [
          {
            pt: "Projetei e mantive pipelines de dados ETL/ELT para extração, integração e transformação de dados públicos com Python, SQL, Scrapy, PostgreSQL e dbt Core;",
            en: "Designed and maintained ETL/ELT data pipelines for public data extraction, integration, and transformation using Python, SQL, Scrapy, PostgreSQL, and dbt Core;",
          },
          {
            pt: "Implementei monitoramento de qualidade de dados, validação de dados e fluxos automatizados de processamento;",
            en: "Implemented data quality monitoring, data validation, and automated data processing workflows;",
          },
          {
            pt: "Contribuí para o desenvolvimento de IA generativa, testes de grandes modelos de linguagem (LLMs) e avaliação de LLMs para recursos de Lei de Acesso à Informação (LAI);",
            en: "Contributed to Generative AI development, Large Language Models (LLMs) testing, and LLM evaluation for Freedom of Information (FOI) appeals;",
          },
          {
            pt: "Desenvolvi automações para raspagem de dados, processamento de dados não estruturados, extração de documentos, OCR e reconstrução de layout;",
            en: "Developed workflow automation for web scraping, unstructured data processing, document extraction, OCR, and layout reconstruction;",
          },
          {
            pt: "Conduzi desenvolvimento de produto, pesquisa com usuários, levantamento de requisitos e articulação com parceiros nacionais e internacionais;",
            en: "Conducted product development, user research, requirements gathering, and stakeholder engagement with national and international partners;",
          },
          {
            pt: "Desenvolvi painéis, KPIs e visualizações de dados para apoiar a tomada de decisão e o monitoramento de políticas públicas;",
            en: "Developed dashboards, KPIs, and data visualizations to support decision-making and public policy monitoring;",
          },
          {
            pt: "Realizei limpeza de dados, análise exploratória de dados (EDA) e pesquisa quantitativa com Python, R, SQL e OpenRefine;",
            en: "Conducted data cleaning, exploratory data analysis (EDA), and quantitative research using Python, R, SQL, and OpenRefine;",
          },
          {
            pt: "Prestei apoio de engenharia e análise de dados a investigações jornalísticas e projetos de pesquisa;",
            en: "Provided data engineering and analytical support for investigative journalism and research projects;",
          },
          {
            pt: "Orientei bolsistas de pesquisa e conduzi treinamentos técnicos, oficinas e apresentações.",
            en: "Mentored research fellows and conducted technical training, workshops, and presentations.",
          },
        ],
      },
      {
        heading: {
          pt: "Projetos e resultados selecionados",
          en: "Selected projects and achievements",
        },
        items: [
          {
            pt: "Agenda Transparente: engenharia de dados e desenvolvimento de produto para uma plataforma de tecnologia cívica que monitora as interações entre autoridades do governo e representantes do setor privado;",
            en: "Agenda Transparente: Data engineering and product development for a civic technology platform monitoring interactions between government officials and private-sector representatives;",
          },
          {
            pt: "LAIA: soluções de IA aplicada e baseadas em LLMs para recursos de LAI e transparência pública;",
            en: "LAIA: Applied AI and LLM-based solutions for FOI appeals and government transparency;",
          },
          {
            pt: "Jornalismo de dados investigativo: extração, processamento e análise de dados em apoio a investigações sobre atividades do governo, lobby e políticas públicas;",
            en: "Investigative Data Journalism: Data extraction, processing, and analysis supporting investigations into government activities, lobbying, and public policies;",
          },
          {
            pt: "Consultorias externas de análise de dados: contribuições técnicas e analíticas para projetos de pesquisa nacionais e internacionais.",
            en: "External Data Analysis Consultancies: Technical and analytical contributions to national and international research projects.",
          },
        ],
      },
    ],
  },
  {
    title: {
      pt: "Engenheiro de analytics",
      en: "Analytics Engineer",
    },
    org: {
      pt: "Prefeitura do Rio de Janeiro",
      en: "Rio de Janeiro City Hall",
    },
    logo: "/img/logos/prefeitura-rio.svg",
    period: {
      pt: "jun. 2023 – nov. 2023",
      en: "Jun 2023 – Nov 2023",
    },
    sections: [
      {
        heading: {
          pt: "Atribuições",
          en: "Responsibilities",
        },
        items: [
          {
            pt: "Apliquei técnicas de engenharia de dados, análise de dados geoespaciais e análise exploratória de dados (EDA) a bases de dados do transporte público do Rio de Janeiro;",
            en: "Applied data engineering, geospatial data analysis, and exploratory data analysis (EDA) techniques to public transportation datasets in Rio de Janeiro;",
          },
          {
            pt: "Processei, limpei e analisei dados espaciais e espaço-temporais, incluindo rastreamento por GPS e bases de itinerários de ônibus;",
            en: "Processed, cleaned, and analyzed spatial and spatiotemporal data, including GPS tracking and bus route datasets;",
          },
          {
            pt: "Desenvolvi painéis interativos, visualizações geoespaciais e mapas temáticos para apoiar a tomada de decisão baseada em dados e o monitoramento do transporte;",
            en: "Developed interactive dashboards, geospatial visualizations, and thematic maps to support data-driven decision-making and transportation monitoring;",
          },
          {
            pt: "Realizei análise de dados espaciais do Serviço Público de Transporte de Passageiros por Ônibus (SPPO) para apoiar a avaliação técnica de recursos relacionados ao pagamento de subsídios do transporte público;",
            en: "Conducted spatial data analysis of the Public Transportation Operations System (SPPO) to support the technical assessment of appeals related to public transportation subsidy payments;",
          },
          {
            pt: "Contribuí para o desenvolvimento de metodologias de análise, documentação técnica e diretrizes metodológicas internas;",
            en: "Contributed to the development of analytical methodologies, technical documentation, and internal methodological guidelines;",
          },
          {
            pt: "Produzi relatórios técnicos e análises quantitativas para apoiar a implementação de políticas públicas e a gestão do transporte.",
            en: "Produced technical reports and quantitative analyses to support public policy implementation and transportation management.",
          },
        ],
      },
      {
        heading: {
          pt: "Áreas de atuação",
          en: "Key areas",
        },
        text: {
          pt: "Engenharia de dados, análise geoespacial, Sistemas de Informação Geográfica (SIG), análise de dados espaciais, dados de GPS, mobilidade urbana, análise de transportes, visualização de dados, pesquisa quantitativa e políticas públicas.",
          en: "Data Engineering, Geospatial Analytics, Geographic Information Systems (GIS), Spatial Data Analysis, GPS Data, Urban Mobility, Transportation Analytics, Data Visualization, Quantitative Research, and Public Policy.",
        },
      },
    ],
  },
  {
    title: {
      pt: "Analista de dados",
      en: "Data Analyst",
    },
    org: {
      pt: "CiDMob, Grupo de Pesquisa Cidade, Direito e Mobilidade (IPPUR-UFRJ)",
      en: "CiDMob, City, Law and Mobility Research Group (IPPUR-UFRJ)",
    },
    logo: "/img/logos/ufrj.svg",
    period: {
      pt: "mar. 2020 – ago. 2023",
      en: "Mar 2020 – Aug 2023",
    },
    intro: {
      pt: "Participei do projeto de revisão do Plano Diretor Municipal, em parceria com a Câmara Municipal de Teresópolis (RJ) e a organização da sociedade civil Planeja Terê.",
      en: "Participated in the Municipal Master Plan Revision Project in partnership with the Teresópolis City Council (RJ) and the civil society organization Planeja Terê.",
    },
    sections: [
      {
        heading: {
          pt: "Atribuições",
          en: "Responsibilities",
        },
        items: [
          {
            pt: "Desenvolvi indicadores socioeconômicos e urbanos para apoiar o planejamento urbano e a formulação de políticas públicas baseados em evidências;",
            en: "Developed socioeconomic and urban indicators to support evidence-based urban planning and public policy formulation;",
          },
          {
            pt: "Realizei extração, limpeza, transformação, integração e análise exploratória (EDA) de dados públicos com R;",
            en: "Conducted public data extraction, cleaning, transformation, integration, and exploratory data analysis (EDA) using R;",
          },
          {
            pt: "Analisei grandes bases de dados socioeconômicos, incluindo microdados do Censo, dados administrativos municipais (MUNIC) e dados do mercado de trabalho (RAIS);",
            en: "Analyzed large-scale socioeconomic datasets, including Brazilian Census microdata, municipal administrative data (MUNIC), and labor market data (RAIS);",
          },
          {
            pt: "Projetei e desenvolvi um painel interativo que integra indicadores socioeconômicos, demográficos e de mobilidade urbana;",
            en: "Designed and developed an interactive dashboard integrating socioeconomic, demographic, and urban mobility indicators;",
          },
          {
            pt: "Apliquei técnicas de análise de dados geoespaciais, SIG e visualização espacial para elaborar mapas temáticos e avaliar desigualdades territoriais;",
            en: "Applied geospatial data analysis, GIS, and spatial visualization techniques to develop thematic maps and assess territorial inequalities;",
          },
          {
            pt: "Realizei análise de acessibilidade espacial com R para apoiar a mobilidade urbana e o planejamento municipal;",
            en: "Conducted spatial accessibility analysis using R to support urban mobility and municipal planning;",
          },
          {
            pt: "Fiz apresentações de pesquisa e dei aulas na graduação.",
            en: "Delivered research presentations and undergraduate lectures.",
          },
        ],
      },
      {
        heading: {
          pt: "Projeto selecionado",
          en: "Selected project",
        },
        items: [
          {
            pt: "Painel de dados de Teresópolis: plataforma interativa de visualização de dados que integra indicadores municipais, dados socioeconômicos e análise geoespacial para apoiar o planejamento urbano e as políticas públicas.",
            en: "Teresópolis Data Dashboard: Interactive data visualization platform integrating municipal indicators, socioeconomic data, and geospatial analysis to support urban planning and public policy.",
          },
        ],
        link: {
          label: {
            pt: "Painel",
            en: "Dashboard",
          },
          url: "https://igorlaltuf.github.io/dashboard-cidimob-teresopolis/",
        },
      },
    ],
  },
  {
    title: {
      pt: "Analista de dados",
      en: "Data Analyst",
    },
    org: "Núcleo de Estudos em Economia e Sociedade Brasileira",
    logo: "/img/logos/uff.svg",
    period: {
      pt: "nov. 2022 – dez. 2022",
      en: "Nov 2022 – Dec 2022",
    },
    intro: {
      pt: "Pesquisador em projeto de curta duração sobre os impactos socioeconômicos da Covid-19 em Manaus (AM).",
      en: "Researcher in a short-term research project investigating the socioeconomic impacts of COVID-19 in Manaus, Amazonas, Brazil.",
    },
    sections: [
      {
        heading: {
          pt: "Atribuições",
          en: "Responsibilities",
        },
        items: [
          {
            pt: "Realizei extração, integração, transformação e análise exploratória de dados (EDA) com R e SQL;",
            en: "Conducted data extraction, integration, transformation, and exploratory data analysis (EDA) using R and SQL;",
          },
          {
            pt: "Analisei dados de saúde pública e indicadores de infraestrutura de saúde, incluindo disponibilidade de médicos, leitos e capacidade hospitalar;",
            en: "Analyzed public health data and healthcare infrastructure indicators, including physician availability, hospital beds, and hospital capacity;",
          },
          {
            pt: "Integrei e analisei bases socioeconômicas, demográficas, de mercado de trabalho, de saúde e de empresas de várias fontes governamentais, incluindo microdados do Censo, CAGED, RAIS, DataSUS e Receita Federal;",
            en: "Integrated and analyzed socioeconomic, demographic, labor market, healthcare, and business datasets from multiple government sources, including Census microdata, CAGED, RAIS, DataSUS, and the Brazilian Federal Revenue Service;",
          },
          {
            pt: "Usei APIs de geolocalização e técnicas de análise de dados geoespaciais para elaborar mapas temáticos intramunicipais;",
            en: "Used geolocation APIs and geospatial data analysis techniques to develop intramunicipal thematic maps;",
          },
          {
            pt: "Realizei análise das finanças públicas, identificando as fontes e a destinação dos recursos financeiros municipais;",
            en: "Conducted public finance analysis, identifying the sources and allocation of municipal financial resources;",
          },
          {
            pt: "Fiz análise de acessibilidade espacial do sistema de transporte urbano;",
            en: "Performed spatial accessibility analysis of the urban transportation system;",
          },
          {
            pt: "Realizei análise econômica e empresarial das principais empresas que atuam na Zona Franca de Manaus;",
            en: "Conducted economic and business analysis of major companies operating in the Manaus Free Trade Zone;",
          },
          {
            pt: "Elaborei tabelas estatísticas, gráficos, mapas e visualizações de dados para comunicar os resultados da pesquisa e apoiar políticas públicas baseadas em evidências.",
            en: "Developed statistical tables, charts, maps, and data visualizations to communicate research findings and support evidence-based public policy.",
          },
        ],
      },
    ],
  },
  {
    title: {
      pt: "Analista de dados (consultoria)",
      en: "Data Analyst (consultant)",
    },
    org: {
      pt: "FAO e Ministério do Desenvolvimento Regional",
      en: "FAO and Brazil’s Ministry of Regional Development",
    },
    logo: "/img/logos/fao.svg",
    period: {
      pt: "mar. 2021 – dez. 2021",
      en: "Mar 2021 – Dec 2021",
    },
    intro: {
      pt: "Consultoria de análise de dados e pesquisa para um projeto da Organização das Nações Unidas para a Alimentação e a Agricultura (FAO), em parceria com o Ministério do Desenvolvimento Regional (MDR), sobre cidades intermediárias da Amazônia Legal.",
      en: "Data analysis and research consulting services for a Food and Agriculture Organization of the United Nations (FAO) project, in partnership with the Brazilian Ministry of Regional Development (MDR), focused on intermediary cities in the Brazilian Legal Amazon.",
    },
    sections: [
      {
        heading: {
          pt: "Atribuições",
          en: "Responsibilities",
        },
        items: [
          {
            pt: "Realizei extração, limpeza, transformação, integração e análise exploratória de dados (EDA) com R e Excel;",
            en: "Conducted data extraction, cleaning, transformation, integration, and exploratory data analysis (EDA) using R and Excel;",
          },
          {
            pt: "Coletei, processei e analisei dados socioeconômicos, demográficos, ambientais, agrícolas e de infraestrutura de 733 municípios;",
            en: "Collected, processed, and analyzed socioeconomic, demographic, environmental, agricultural, and infrastructure data covering 733 municipalities;",
          },
          {
            pt: "Integrei bases públicas de várias instituições governamentais, incluindo IBGE, INEP, BNDES, DataSUS, ANTT, ANTAQ, ANATEL e Ministério da Economia;",
            en: "Integrated public datasets from multiple government institutions, including IBGE, INEP, BNDES, DataSUS, ANTT, ANTAQ, ANATEL, and the Ministry of Economy;",
          },
          {
            pt: "Apliquei técnicas de análise de dados geoespaciais e SIG para elaborar mapas temáticos e interativos com ggplot2 e Leaflet;",
            en: "Applied geospatial data analysis and GIS techniques to develop thematic and interactive maps using ggplot2 and Leaflet;",
          },
          {
            pt: "Desenvolvi metodologias de análise e relatórios técnicos sobre infraestrutura de telecomunicações, conectividade digital, cobertura 4G e disponibilidade de banda larga;",
            en: "Developed analytical methodologies and technical reports on telecommunications infrastructure, digital connectivity, 4G coverage, and broadband availability;",
          },
          {
            pt: "Analisei a produção agrícola, a dinâmica econômica regional e indicadores de infraestrutura para apoiar estratégias de desenvolvimento regional;",
            en: "Analyzed agricultural production, regional economic dynamics, and infrastructure indicators to support regional development strategies;",
          },
          {
            pt: "Realizei amostragem, sistematização de dados e análise de cadeias de valor de atividades da bioeconomia regional;",
            en: "Conducted sampling, data systematization, and value chain analysis of regional bioeconomy activities;",
          },
          {
            pt: "Trabalhei com atores institucionais e do setor privado para apoiar a coleta de dados e as atividades de pesquisa;",
            en: "Collaborated with institutional and private-sector stakeholders to support data collection and research activities;",
          },
          {
            pt: "Ministrei treinamento técnico em Excel e análise de dados para a equipe de pesquisa.",
            en: "Delivered technical training in Excel and data analysis to the research team.",
          },
        ],
      },
      {
        heading: {
          pt: "Áreas de atuação",
          en: "Key areas",
        },
        text: {
          pt: "Análise de dados, análise geoespacial, pesquisa econômica, desenvolvimento regional, bioeconomia, análise de infraestrutura, dados ambientais e políticas públicas.",
          en: "Data Analytics, Geospatial Analysis, Economic Research, Regional Development, Bioeconomy, Infrastructure Analysis, Environmental Data, and Public Policy.",
        },
      },
    ],
  },
  {
    title: {
      pt: "Consultor de economia",
      en: "Economics Consultant",
    },
    org: {
      pt: "ATEMAB (Assessoria Técnica e Educacional Meio Ambiente e Barragens)",
      en: "ATEMAB (Assessoria Técnica e Educacional Meio Ambiente e Barragens)",
    },
    logo: "/img/logos/ufrrj.jpg",
    period: {
      pt: "ago. 2020 – dez. 2020",
      en: "Aug 2020 – Dec 2020",
    },
    intro: {
      pt: "Consultoria econômica para um projeto de avaliação das perdas de renda sofridas pelos moradores de Itatiaiuçu (MG) após o acionamento do Plano de Ação de Emergência para Barragens de Mineração.",
      en: "Economic consulting services for a project assessing income losses suffered by residents of Itatiaiuçu, Minas Gerais, Brazil, following the activation of the Emergency Action Plan for Mining Dams.",
    },
    sections: [
      {
        heading: {
          pt: "Atribuições",
          en: "Responsibilities",
        },
        items: [
          {
            pt: "Desenvolvi uma metodologia quantitativa para estimar perdas de renda e avaliar os impactos econômicos sobre as comunidades atingidas;",
            en: "Developed a quantitative methodology for estimating income losses and assessing the economic impacts on affected communities;",
          },
          {
            pt: "Implementei e operacionalizei, em Microsoft Excel, a matriz multidisciplinar de avaliação de danos econômicos;",
            en: "Implemented and operationalized the multidisciplinary economic damage assessment matrix using Microsoft Excel;",
          },
          {
            pt: "Apliquei técnicas de análise econômica e modelagem financeira para apoiar a quantificação dos danos e as estimativas de indenização;",
            en: "Applied economic analysis and financial modeling techniques to support damage quantification and compensation estimates;",
          },
          {
            pt: "Realizei pesquisa legislativa e regulatória sobre lucros cessantes, danos econômicos e pedidos de indenização;",
            en: "Conducted legislative and regulatory research related to lost profits, economic damages, and compensation claims;",
          },
          {
            pt: "Elaborei argumentos econômicos e evidências técnicas para fundamentar pedidos de indenização;",
            en: "Developed economic arguments and technical evidence to support compensation claims;",
          },
          {
            pt: "Trabalhei com uma equipe multidisciplinar de consultoria na avaliação de impactos socioeconômicos e na valoração de danos econômicos.",
            en: "Collaborated with a multidisciplinary consulting team on socioeconomic impact assessment and economic damage valuation.",
          },
        ],
      },
      {
        heading: {
          pt: "Áreas de atuação",
          en: "Key areas",
        },
        text: {
          pt: "Consultoria econômica, avaliação de impacto econômico, modelagem financeira, estimativa de perda de renda, avaliação de danos, análise socioeconômica e pesquisa regulatória.",
          en: "Economic Consulting, Economic Impact Assessment, Financial Modeling, Income Loss Estimation, Damage Assessment, Socioeconomic Analysis, and Regulatory Research.",
        },
      },
    ],
  },
  {
    title: {
      pt: "Pesquisador",
      en: "Researcher",
    },
    org: {
      pt: "ETTERN, Laboratório Estado, Trabalho, Território e Natureza (IPPUR-UFRJ)",
      en: "ETTERN, State, Labour, Territory and Nature Lab (IPPUR-UFRJ)",
    },
    logo: "/img/logos/ufrj.svg",
    period: {
      pt: "set. 2013 – jan. 2019",
      en: "Sep 2013 – Jan 2019",
    },
    sections: [
      {
        heading: {
          pt: "Pesquisador (abr. 2014 – jan. 2019)",
          en: "Researcher (Apr 2014 – Jan 2019)",
        },
        items: [
          {
            pt: "Coletei, consolidei, processei e analisei grandes volumes de dados financeiros sobre empréstimos e operações de financiamento do Banco Nacional de Desenvolvimento Econômico e Social (BNDES);",
            en: "Collected, consolidated, processed, and analyzed large volumes of financial data related to loans and financing operations from the Brazilian Development Bank (BNDES);",
          },
          {
            pt: "Realizei pesquisa quantitativa e análise de dados financeiros com foco em financiamento do desenvolvimento e questões ambientais;",
            en: "Conducted quantitative research and financial data analysis focused on development finance and environmental issues;",
          },
          {
            pt: "Analisei relatórios financeiros, documentos institucionais e divulgações públicas para apoiar pesquisas econômicas e ambientais;",
            en: "Analyzed financial reports, institutional documents, and public disclosures to support economic and environmental research;",
          },
          {
            pt: "Coletei dados primários e secundários por meio de pedidos de Lei de Acesso à Informação (LAI), entrevistas institucionais e reuniões com gestores e técnicos do BNDES;",
            en: "Collected primary and secondary data through Freedom of Information (FOI) requests, institutional interviews, and meetings with BNDES managers and technical staff;",
          },
          {
            pt: "Coordenei e supervisionei bolsistas de graduação dos cursos de Economia e Relações Internacionais da Universidade Federal Fluminense (UFF);",
            en: "Coordinated and supervised undergraduate research fellows from the Economics and International Relations programs at Fluminense Federal University (UFF);",
          },
          {
            pt: "Apresentei resultados de pesquisa ambiental e contribuí com aulas de graduação sobre metodologia de pesquisa científica.",
            en: "Presented environmental research findings and contributed to undergraduate classes on scientific research methodology.",
          },
        ],
      },
      {
        heading: {
          pt: "Áreas de atuação",
          en: "Key areas",
        },
        text: {
          pt: "Análise de dados financeiros, financiamento do desenvolvimento, economia ambiental, pesquisa quantitativa, integração de dados, pesquisa institucional e transparência pública.",
          en: "Financial Data Analysis, Development Finance, Environmental Economics, Quantitative Research, Data Integration, Institutional Research, and Government Transparency.",
        },
      },
      {
        heading: {
          pt: "Assistente de pesquisa (set. 2013 – abr. 2014)",
          en: "Research Assistant (Sep 2013 – Apr 2014)",
        },
        items: [
          {
            pt: "Realizei pesquisa institucional por meio de entrevistas e reuniões com gestores do BNDES;",
            en: "Conducted institutional research through interviews and meetings with managers of the Brazilian Development Bank (BNDES);",
          },
          {
            pt: "Fiz análise de dados financeiros e de demonstrações financeiras com Microsoft Excel;",
            en: "Performed financial data analysis and financial statement analysis using Microsoft Excel;",
          },
          {
            pt: "Analisei relatórios institucionais e divulgações financeiras para apoiar a pesquisa econômica;",
            en: "Analyzed institutional reports and financial disclosures to support economic research;",
          },
          {
            pt: "Coletei dados públicos por meio de pedidos de LAI para apoiar pesquisas sobre financiamento do desenvolvimento e bancos públicos.",
            en: "Collected public data through Freedom of Information (FOI) requests to support research on development finance and public banking.",
          },
        ],
      },
      {
        heading: {
          pt: "Áreas de atuação",
          en: "Key areas",
        },
        text: {
          pt: "Análise financeira, pesquisa econômica, financiamento do desenvolvimento, pesquisa institucional e transparência pública.",
          en: "Financial Analysis, Economic Research, Development Finance, Institutional Research, and Government Transparency.",
        },
      },
    ],
  },
];
