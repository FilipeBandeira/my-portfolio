# Filipe Bandeira — portfólio

Portfólio profissional de Filipe Bandeira, desenvolvedor Full Stack em Natal, RN.

**Site:** https://filipebandeira.github.io/my-portfolio/

## Conteúdo

- Apresentação, trajetória e tecnologias.
- Atuação em equipe na SEFAZ-RN: App Auditor, Nota Potiguar e Extranet.
- Gamificação 2.0 apresentada como proposta de inovação, sem indicação de implantação.
- Projetos públicos complementares com links para seus repositórios.

Os painéis de projetos institucionais mostram apenas marcas públicas: a marca do App Auditor foi fornecida pelo autor; o ícone do [Nota Potiguar](https://play.google.com/store/apps/details?id=br.gov.rn.set.notafiscalpotiguar.app) vem da página oficial do aplicativo; a marca do [Governo do RN](https://www.rn.gov.br/postagem/downloads/) representa o contexto institucional da Extranet, sem reproduzir uma tela interna. O site não publica código, capturas internas nem dados dos sistemas da SEFAZ-RN. A fotografia é do perfil público do autor.

A faixa contínua usa marcas obtidas de páginas oficiais: [Governo do RN](https://www.rn.gov.br/postagem/downloads/), [Metrópole Digital e UFRN](https://www.imd.ufrn.br/portal/), [UNIFACISA](https://unifacisa.edu.br/), [TP](https://www.tp.com/) e [Stefanini](https://stefanini.com/). A marca do CCSA não foi incluída na faixa porque o arquivo do portal institucional estava indisponível durante a revisão. Essas marcas indicam instituições da trajetória de Filipe, sem sugerir vínculo institucional atual ou endosso. Os ícones das tecnologias seguem o conjunto [Skill Icons](https://skillicons.dev/) também utilizado no perfil de GitHub.

## Implementação

HTML, CSS e JavaScript sem servidor, banco de dados ou dependências de build. A página usa animações de entrada, retrato sem símbolos sobrepostos, faixa de marcas contínua automática, carrossel contínuo do processo com pausa na interação, detalhes dos projetos em painéis, simulação conceitual de cidades e navegação responsiva para celular, tablet e desktop. `prefers-reduced-motion` reduz os efeitos para quem solicita menos movimento.

Para testar localmente, abra `index.html` ou sirva esta pasta com um servidor estático, por exemplo `python -m http.server 8000`. O GitHub Pages publica a branch `main`, pasta `/ (root)`.

## Manutenção

Os textos e as ilustrações estão em `index.html`; as regras visuais em `production.css`, `motion-upgrade.css`, `enhancements.css` e `responsive.css`; os comportamentos em `production.js`, `motion-upgrade.js` e `enhancements.js`. Atualize as descrições profissionais conforme os projetos evoluírem e mantenha a distinção entre projetos institucionais, proposta e repositórios públicos.
