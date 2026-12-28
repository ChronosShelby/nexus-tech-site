
# NEXUS TECH | Site Institucional

Site institucional da **NEXUS TECH**, desenvolvido para apresentar serviços de assistência técnica em informática, disponibilizar preços e facilitar a solicitação de atendimento.

Desenvolvido com HTML5, CSS3 e JavaScript puro, priorizando responsividade, desempenho e facilidade de manutenção.

---

## Sobre o projeto

A NEXUS TECH oferece soluções em informática para pessoas físicas e empresas, com atendimento presencial e remoto em São Simão – GO.

O site funciona como uma vitrine digital, permitindo que os visitantes conheçam os serviços, consultem valores e solicitem atendimento diretamente pelo WhatsApp.

## Funcionalidades

### Página inicial
- Apresentação da empresa.
- Pesquisa de serviços.
- Identificação de problemas e sugestões de soluções.
- Categorias de serviços.
- Serviços em destaque.
- Acesso rápido ao WhatsApp.

### Catálogo de serviços
- Listagem de serviços por categorias.
- Pesquisa por nome e palavras-chave.
- Filtros dinâmicos.
- Descrição detalhada dos serviços.
- Exibição de preços fixos, valores iniciais e serviços sob orçamento.

### Sistema de orçamento
- Seleção de múltiplos serviços.
- Adição e remoção de itens.
- Cálculo automático dos valores.
- Identificação de serviços sob orçamento.
- Armazenamento dos itens no navegador.
- Envio do orçamento pelo WhatsApp.

### Outras funcionalidades
- Página institucional.
- Página de contato e perguntas frequentes.
- Layout responsivo.
- Botão flutuante de WhatsApp.
- Mensagens personalizadas de atendimento.
- Metadados para mecanismos de busca e compartilhamento.

---

## Tecnologias utilizadas

| Tecnologia | Aplicação |
|---|---|
| HTML5 | Estrutura das páginas |
| CSS3 | Estilização e responsividade |
| JavaScript | Funcionalidades e interatividade |
| LocalStorage | Armazenamento local do orçamento |
| Google Fonts | Tipografia |
| WhatsApp API | Integração de atendimento |
| GitHub Pages | Hospedagem |

---

## Estrutura do projeto

    nexus-tech-site/
    │
    ├── index.html
    ├── servicos/
    │   └── index.html
    ├── sobre/
    │   └── index.html
    ├── contato/
    │   └── index.html
    │
    ├── src/
    │   └── assets/
    │       ├── css/
    │       │   └── estilo.css
    │       ├── js/
    │       │   ├── dados.js
    │       │   └── app.js
    │       └── img/
    │           └── logo.svg
    │
    ├── robots.txt
    └── README.md

---

## Como executar localmente

O projeto não exige instalação de dependências ou configuração de backend.

**1. Clone o repositório:**

    git clone https://github.com/ChronosShelby/nexus-tech-site.git

**2. Entre na pasta:**

    cd nexus-tech-site

**3. Abra o arquivo `index.html` no navegador.**

Como alternativa, utilize a extensão Live Server no Visual Studio Code.

---

## Personalização

### 1. Alterar o nome da empresa

Procure pelo texto `NEXUS TECH` nos arquivos HTML e JavaScript.

Atualize também os títulos, descrições e metadados para manter a identidade da empresa consistente.

### 2. Alterar o logotipo

Substitua o arquivo:

    src/assets/img/logo.svg

Mantenha o mesmo nome e formato para evitar alterações nos caminhos utilizados pelo projeto.

### 3. Alterar telefone e WhatsApp

Abra o arquivo:

    src/assets/js/dados.js

Localize as informações da empresa e atualize:

- `whatsapp`: número com código do país e DDD, somente números.
- `telefone`: número formatado para exibição.

Atualize também os links de WhatsApp presentes diretamente nos arquivos HTML.

### 4. Alterar preços e serviços

As informações comerciais ficam centralizadas em:

    src/assets/js/dados.js

Nesse arquivo é possível modificar:

- Nome dos serviços.
- Descrições.
- Preços.
- Categorias.
- Palavras-chave.
- Serviços em destaque.
- Itens inclusos.
- Informações adicionais.

**Modalidades de preço:**

| Modalidade | Funcionamento |
|---|---|
| Preço fixo | Exibe um valor definido |
| A partir de | Exibe um valor inicial |
| Sob orçamento | Não apresenta preço fixo |

---

## Autor

Desenvolvido por **[ChronosShelby](https://github.com/ChronosShelby)**.

[![GitHub](https://img.shields.io/badge/GitHub-ChronosShelby-181717?style=for-the-badge&logo=github)](https://github.com/ChronosShelby)

---

**NEXUS TECH** — Assistência técnica, manutenção e soluções em informática.

São Simão – Goiás.
