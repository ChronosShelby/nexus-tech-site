# Site NEXUS TECH

## Estrutura

    index.html                página inicial
    servicos/index.html       serviços e preços
    sobre/index.html          sobre a empresa
    contato/index.html        contato e perguntas frequentes
    robots.txt
    README.md
    src/
      assets/
        css/estilo.css        cores, layout e responsividade
        js/dados.js           preços, serviços e WhatsApp
        js/app.js             cabeçalho, rodapé, busca, filtros e orçamento
        img/logo.svg

## Publicar no GitHub Pages
1. Crie um repositório no GitHub (público no plano gratuito).
2. Envie todo o conteúdo para a raiz, na branch `main`.
3. Em Settings > Pages, escolha **Deploy from a branch**, `main` e `/ (root)`.

## Testar no computador
Extraia o .zip e abra `index.html`.

## Alterar preços ou serviços
Edite `src/assets/js/dados.js`. Se mudar o nome de um serviço, atualize também
em `src/assets/js/app.js` ("Qual serviço eu preciso?" e aviso do orçamento).
Se mudar o WhatsApp, troque em `dados.js` e nos arquivos `index.html`.

## Depois de ter o domínio
- Adicionar o link canonical e as metas og:url e og:image em cada página.
- Criar o sitemap.xml e cadastrar o site no Google Search Console.
- Criar o Perfil da Empresa no Google.
