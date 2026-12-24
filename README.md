# Filipe Bandeira — portfólio

Portfólio profissional de Filipe Bandeira, desenvolvedor Full Stack em Natal, RN.

**Site:** https://filipebandeira.github.io/my-portfolio/

## Conteúdo

- Apresentação, trajetória e tecnologias.
- Atuação em equipe na SEFAZ-RN: App Auditor, Nota Potiguar e Extranet.
- Gamificação 2.0 apresentada como proposta de inovação, sem indicação de implantação.
- Projetos públicos complementares com links para seus repositórios.

Os painéis institucionais usam apenas marcas públicas: o arquivo do App Auditor foi fornecido pelo autor; o ícone do [Nota Potiguar](https://play.google.com/store/apps/details?id=br.gov.rn.set.notafiscalpotiguar.app) vem de sua página oficial na Google Play; e a marca do Governo do RN foi obtida da [página oficial de downloads](https://www.rn.gov.br/postagem/downloads/). As frases curtas sob as marcas resumem descrições públicas dos aplicativos ou são chamadas editoriais do portfólio, sem apresentá-las como slogans oficiais. O site não publica código, capturas internas nem dados dos sistemas da SEFAZ-RN. A fotografia é do perfil público do autor.

Na faixa de instituições, a frase da [UFRN](https://www.ufrn.br/institucional/sobre-a-ufrn) é um trecho de sua missão e a da [UNIFACISA](https://unifacisa.edu.br/) consta da página institucional. A faixa também usa resumos das missões ou visões da [SEFAZ-RN](https://www.sefaz.rn.gov.br/postagem/institucional/), do [Instituto Metrópole Digital](https://www.imd.ufrn.br/portal/institucional/sobreimd) e do [CCSA/UFRN](https://ccsa.ufrn.br/portal-new/?page_id=320). As frases de [TP](https://www.tp.com/) e [Stefanini Group](https://stefanini.com/en/) constam de fontes institucionais. Não são todas slogans registrados.

## Implementação

HTML, CSS e JavaScript sem servidor, banco de dados ou dependências de build. A página usa animações de entrada, elementos decorativos arrastáveis, faixa contínua automática, carrossel de processo com avanço automático e pausa na interação, detalhes dos projetos em painéis, simulação conceitual de cidades e navegação responsiva. `prefers-reduced-motion` reduz os efeitos para quem solicita menos movimento.

Para testar localmente, abra `index.html` ou sirva esta pasta com um servidor estático, por exemplo `python -m http.server 8000`. O GitHub Pages publica a branch `main`, pasta `/ (root)`.

## Manutenção

Os textos e as ilustrações estão em `index.html`; as regras visuais em `production.css`, `motion-upgrade.css` e `enhancements.css`; os comportamentos em `production.js`, `motion-upgrade.js` e `enhancements.js`. Atualize as descrições profissionais conforme os projetos evoluírem e mantenha a distinção entre projetos institucionais, proposta e repositórios públicos.
