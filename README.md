# igorlaltuf.github.io

Site pessoal de Igor Laltuf, em português (raiz) e inglês (`/en/`), feito com [Astro](https://astro.build).

## Comandos

```sh
npm install      # instala as dependências
npm run dev      # servidor local em http://localhost:4321
npm run build    # gera o site em dist/
npx astro check  # verifica tipos e conteúdo
```

## Onde fica cada coisa

- `src/i18n.ts`: textos da interface, biografia, formação, experiência e links de perfil nos dois idiomas.
- `src/content/projects/`: um arquivo YAML por projeto (seção Projetos).
- `src/content/publications.yaml`, `events.yaml`: listas das demais seções.
- `src/components/`: página Sobre e página de seção, compartilhadas entre os idiomas.
- `src/pages/project/` e `src/pages/dashboard-cidimob-teresopolis/`: páginas dos projetos (mapas da dissertação, Partiu Fundão e painel de Teresópolis), nos endereços originais.
- `public/data/`: dados dos mapas, gráficos e tabelas dessas páginas, gerados por `scripts/prep_project_data.py`.
- `src/pages/`: rotas (`/`, `/project/`, `/publication/`, `/event/` e as mesmas sob `/en/`).
- `public/post/` e arquivos de apoio (`css/`, `js/`, `webfonts/`...): posts antigos (sem menu; acessíveis pelo endereço direto) preservados como HTML estático do site anterior.
- `.github/workflows/deploy.yml`: publica no GitHub Pages a cada push na `main`.
