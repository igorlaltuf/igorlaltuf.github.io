// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://igorlaltuf.github.io',
  trailingSlash: 'always',
  i18n: {
    locales: ['pt', 'en'],
    defaultLocale: 'pt',
    routing: { prefixDefaultLocale: false },
  },
  // Páginas de item do site antigo (Hugo/Wowchemy) apontam para a listagem da seção.
  redirects: {
    '/project/internal-project/': '/project/',
    '/publication/artigo-javier-2021/': '/publication/',
    '/publication/artigo-rppr/': '/publication/',
    '/publication/artigo-sec-xxi/': '/publication/',
    '/publication/livro-ettern/': '/publication/',
    '/talk/': '/event/',
    '/talk/quer-aprender-a-programar-em-r-os-pacotes-vao-te-ajudar/': '/event/',
    '/talk/mobilidade-urbana-no-contexto-desigual-da-pandemia-de-covid-19/': '/event/',
    '/talk/indicadores-de-saude-nas-cidades-intermediarias-amazonicas-como-sinalizadores-de-segregacao-social-e-injustica-ambiental/': '/event/',
    '/post/': '/',
    '/en/post/': '/en/',
    '/courses/': '/event/',
    '/courses/curso_r_dados_publicos/': '/event/',
    '/en/courses/': '/en/event/',
    '/en/talk/': '/en/event/',
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'pt', locales: { pt: 'pt-BR', en: 'en' } },
    }),
  ],
});
