<a id="top"></a>

<div align="center">

<img src="./assets/shared/logo.svg" alt="Logo do Space Tourism" width="72" />

# 🚀 Space Tourism

### Uma experiência de turismo espacial construída com HTML, CSS e JavaScript

Site fictício inspirado no desafio **Space Tourism Website** do Frontend Mentor.
O projeto apresenta uma jornada visual por destinos, tripulação e tecnologias espaciais em uma interface responsiva.

[![Status](https://img.shields.io/badge/status-em_desenvolvimento-F39C12?style=for-the-badge)](#-status-e-limitações)
[![Demo](https://img.shields.io/badge/demo-GitHub_Pages-6C5CE7?style=for-the-badge&logo=github&logoColor=white)](https://leandro-90.github.io/space_project/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](#-stack-tecnológica)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](#-stack-tecnológica)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](#-stack-tecnológica)

</div>

---

## 📚 Índice

- [Sobre o projeto](#-sobre-o-projeto)
- [Demonstração](#-demonstração)
- [Visão geral da experiência](#-visão-geral-da-experiência)
- [Funcionalidades atuais](#-funcionalidades-atuais)
- [Stack tecnológica](#-stack-tecnológica)
- [Arquitetura e organização](#-arquitetura-e-organização)
- [Estrutura de arquivos](#-estrutura-de-arquivos)
- [Como executar localmente](#-como-executar-localmente)
- [Deploy](#-deploy)
- [Status e limitações](#-status-e-limitações)
- [Equipe](#-equipe)
- [Como contribuir](#-como-contribuir)
- [Créditos](#-créditos)

---

## 🌌 Sobre o projeto

<div align="right"><a href="#top"><img src="https://img.shields.io/badge/⬆️_Voltar_ao_topo-6C5CE7?style=for-the-badge" alt="Voltar ao topo" /></a></div>

**Space Tourism** é uma aplicação web estática e colaborativa criada para praticar desenvolvimento front-end com foco em:

- estruturação semântica de conteúdo;
- composição de layouts responsivos;
- uso de imagens e fundos adaptados a diferentes telas;
- navegação por âncoras em uma página única;
- organização de JavaScript em módulos ES;
- trabalho colaborativo com Git e GitHub.

A interface usa uma narrativa fictícia de turismo espacial: o visitante começa na página inicial, explora destinos, conhece a tripulação e consulta tecnologias utilizadas na viagem.

> **Contexto:** o projeto foi desenvolvido a partir do desafio visual do Frontend Mentor. Os arquivos e decisões de implementação são mantidos pelo time deste repositório.

---

## 🖥️ Demonstração

<div align="right"><a href="#top"><img src="https://img.shields.io/badge/⬆️_Voltar_ao_topo-6C5CE7?style=for-the-badge" alt="Voltar ao topo" /></a></div>

| Recurso | Informação |
|---|---|
| 🌐 **Aplicação online** | [leandro-90.github.io/space_project](https://leandro-90.github.io/space_project/) |
| 📄 **Tipo de aplicação** | Site estático de página única |
| 🌍 **Idioma da interface** | Inglês |
| 📱 **Layouts** | Desktop, tablet e mobile |
| 🔗 **Navegação** | Links internos por seção |
| ⚙️ **Dependências de runtime** | Nenhuma; apenas recursos externos de fontes |

<div align="center">

<img src="./assets/home/home-preview.jpg" alt="Prévia da página inicial do Space Tourism" width="760" />

</div>

---

## 🧭 Visão geral da experiência

<div align="right"><a href="#top"><img src="https://img.shields.io/badge/⬆️_Voltar_ao_topo-6C5CE7?style=for-the-badge" alt="Voltar ao topo" /></a></div>

A aplicação é organizada em quatro áreas acessíveis pela barra de navegação principal:

| Nº | Seção | Conteúdo apresentado |
|---:|---|---|
| `00` | **Home** | Apresentação do conceito, chamada principal e botão `Explore` |
| `01` | **Destination** | Lista de planetas, busca, filtro por tipo e ficha detalhada de Marte |
| `02` | **Crew** | Conteúdo inicial da equipe, com Douglas Hurley |
| `03` | **Technology** | Conteúdo inicial de tecnologia, com o veículo de lançamento |

As seções ficam no mesmo arquivo `index.html` e são acessadas por links com `href="#..."`.

---

## ✨ Funcionalidades atuais

<div align="right"><a href="#top"><img src="https://img.shields.io/badge/⬆️_Voltar_ao_topo-6C5CE7?style=for-the-badge" alt="Voltar ao topo" /></a></div>

### Navegação e conteúdo

- menu principal com links para as quatro seções;
- chamada inicial com botão de acesso à área de destinos;
- apresentação de uma ficha de planeta com descrição e indicadores;
- conteúdo institucional da tripulação;
- conteúdo introdutório das tecnologias espaciais.

### Busca e filtro de planetas

- o campo de busca recebe o nome de um planeta;
- a busca é executada ao pressionar **Enter**;
- o filtro `<select>` permite selecionar um planeta ou **All types**;
- a lista é ocultada ou exibida por meio da propriedade `display`;
- o filtro de tipo utiliza os valores em letras minúsculas definidos no HTML;
- a busca atual compara o valor informado com o texto do item da lista.

### Organização JavaScript

- `script.js` contém os listeners de interação;
- `scripts/components/Constants.js` centraliza as referências aos elementos do DOM;
- o arquivo principal é carregado como módulo ES (`type="module"`).

### Responsividade

- estilos adaptativos para telas de até `1100px`;
- ajustes específicos para telas de até `600px`;
- reorganização de grades e conteúdos em dispositivos menores;
- fundos diferentes para desktop, tablet e mobile;
- imagens de destinos, tripulação e tecnologia em formatos PNG/WebP/JPG.

---

## 🛠️ Stack tecnológica

<div align="right"><a href="#top"><img src="https://img.shields.io/badge/⬆️_Voltar_ao_topo-6C5CE7?style=for-the-badge" alt="Voltar ao topo" /></a></div>

| Tecnologia | Aplicação no projeto |
|---|---|
| **HTML5** | Estrutura da página, conteúdo, navegação e controles de formulário |
| **CSS3** | Design visual, fundos, tipografia, grades, estados de interação e responsividade |
| **JavaScript ES Modules** | Captura de eventos, consulta de elementos e filtro da lista de planetas |
| **Google Fonts** | Famílias `Bellefair`, `Barlow` e `Barlow Condensed` |
| **GitHub Pages** | Hospedagem pública da versão estática |
| **Git / GitHub** | Controle de versão e colaboração |

O projeto não utiliza framework, bundler, npm, TypeScript ou biblioteca externa de JavaScript.

---

## 🧱 Arquitetura e organização

<div align="right"><a href="#top"><img src="https://img.shields.io/badge/⬆️_Voltar_ao_topo-6C5CE7?style=for-the-badge" alt="Voltar ao topo" /></a></div>

O projeto adota uma arquitetura simples, adequada ao seu caráter estático:

```text
index.html
    ├── estrutura, conteúdo e navegação
    ├── estilos em styles/style.css
    └── módulo em scripts/script.js
            └── referências compartilhadas em scripts/components/Constants.js
```

### Fluxo de interação

1. O navegador carrega `index.html`.
2. O CSS aplica o layout e os backgrounds responsivos.
3. `script.js` é carregado como módulo ES.
4. `Constants.js` consulta e exporta os elementos do DOM necessários.
5. `script.js` registra listeners para o `<select>` e o campo de busca.
6. A alteração do filtro ou o pressionamento de **Enter** modifica o `display` dos itens da lista.

### Dados de referência

O arquivo `data.json` contém dados para destinos, tripulação e tecnologias, incluindo textos, imagens e métricas. Atualmente, esses dados não são consumidos por `script.js` e permanecem como referência para evoluções futuras.

---

## 📁 Estrutura de arquivos

<div align="right"><a href="#top"><img src="https://img.shields.io/badge/⬆️_Voltar_ao_topo-6C5CE7?style=for-the-badge" alt="Voltar ao topo" /></a></div>

```text
space_project/
├── assets/
│   ├── crew/                 # Imagens e backgrounds da seção Crew
│   ├── destination/         # Planetas, estrelas e backgrounds de Destination
│   ├── home/                 # Backgrounds e prévia da página inicial
│   ├── shared/               # Logo e ícones compartilhados
│   └── technology/           # Imagens de tecnologias
├── scripts/
│   ├── components/
│   │   └── Constants.js      # Referências aos elementos do DOM
│   └── script.js             # Eventos e lógica de busca/filtro
├── styles/
│   └── style.css             # Estilos, layout e media queries
├── .gitignore
├── data.json                 # Conteúdo de referência para futuras integrações
├── index.html                # Estrutura e conteúdo completo
└── README.md
```

---

## 💻 Como executar localmente

<div align="right"><a href="#top"><img src="https://img.shields.io/badge/⬆️_Voltar_ao_topo-6C5CE7?style=for-the-badge" alt="Voltar ao topo" /></a></div>

### Pré-requisitos

- Git;
- um navegador moderno;
- um servidor HTTP local.

Não é necessário instalar pacotes ou dependências.

### Opção 1: Live Server

```bash
# Clone o repositório
git clone https://github.com/leandro-90/space_project.git

# Entre na pasta
cd space_project
```

Depois:

1. Abra a pasta no VS Code.
2. Instale a extensão **Live Server**, caso ainda não esteja disponível.
3. Clique com o botão direito em `index.html`.
4. Selecione **Open with Live Server**.

### Opção 2: servidor HTTP com Python

```bash
# Na raiz do projeto
python -m http.server 8000
```

Acesse `http://localhost:8000` no navegador.

> **Por que usar um servidor local?** O arquivo `script.js` utiliza módulos ES. Embora a interface possa ser aberta diretamente em alguns navegadores, um servidor HTTP oferece o comportamento mais consistente e evita restrições de carregamento de módulos por arquivo local.

### Opção 3: servidor HTTP com Node.js

Caso já tenha o Node.js instalado:

```bash
npx serve .
```

---

## 🚀 Deploy

<div align="right"><a href="#top"><img src="https://img.shields.io/badge/⬆️_Voltar_ao_topo-6C5CE7?style=for-the-badge" alt="Voltar ao topo" /></a></div>

O projeto é publicado pelo **GitHub Pages** a partir do repositório `leandro-90/space_project`.

Para publicar uma nova versão:

1. Faça o commit das alterações na branch configurada para o Pages.
2. Envie o commit para o GitHub.
3. Aguarde o processo de publicação do GitHub Pages.
4. Valide a aplicação em [leandro-90.github.io/space_project](https://leandro-90.github.io/space_project/).

Como o projeto não possui etapa de build, os arquivos são servidos diretamente.

---

## 🚧 Status e limitações

<div align="right"><a href="#top"><img src="https://img.shields.io/badge/⬆️_Voltar_ao_topo-6C5CE7?style=for-the-badge" alt="Voltar ao topo" /></a></div>

O projeto está em desenvolvimento ativo. A estrutura visual está presente, mas algumas áreas ainda são protótipos estáticos.

### Limitações conhecidas

- `Crew` e `Technology` apresentam conteúdo inicial, sem alternância dinâmica entre os itens;
- a ficha de destino atualmente mostra Marte como conteúdo principal;
- `data.json` ainda não é carregado pela aplicação;
- o filtro de planetas trabalha apenas com a lista exibida no HTML;
- a busca depende do valor exato informado e do acionamento pela tecla **Enter**;
- não há testes automatizados ou pipeline de validação configurado;
- a acessibilidade é uma área em evolução, especialmente para controles e conteúdo dinâmico;
- o projeto não possui configuração de build ou gerenciamento de pacotes.

Estas limitações são oportunidades naturais de evolução e não impedem o uso do projeto como demonstração de front-end estático.

---

## 👥 Equipe

<div align="right"><a href="#top"><img src="https://img.shields.io/badge/⬆️_Voltar_ao_topo-6C5CE7?style=for-the-badge" alt="Voltar ao topo" /></a></div>

O projeto foi construído por cinco colaboradores, com responsabilidades técnicas definidas:

| Colaborador | Responsabilidade | Atuação |
|---|---|---|
| **Leandro** | JavaScript | Implementação da lógica de interação, eventos, filtros e organização dos módulos ES |
| **Wilson** | CSS | Desenvolvimento da estilização, layout, estados visuais e responsividade |
| **Wederson** | HTML e CSS | Estruturação do conteúdo em HTML e apoio na construção dos estilos |
| **Nicolas** | API do projeto | Responsável pela API utilizada pelo projeto |
| **Marcela** | API do projeto | Responsável pela API utilizada pelo projeto |

> As responsabilidades acima descrevem a função de cada membro no desenvolvimento do projeto.

---

## 🤝 Como contribuir

<div align="right"><a href="#top"><img src="https://img.shields.io/badge/⬆️_Voltar_ao_topo-6C5CE7?style=for-the-badge" alt="Voltar ao topo" /></a></div>

Contribuições são bem-vindas. Para manter o projeto consistente:

1. Faça um fork do repositório.
2. Crie uma branch específica:

   ```bash
   git checkout -b feature/minha-melhoria
   ```

3. Faça alterações pequenas e focadas.
4. Teste a página em um servidor local.
5. Confira desktop, tablet e mobile.
6. Abra um Pull Request com:
   - objetivo da alteração;
   - arquivos modificados;
   - comportamento esperado;
   - evidências de teste, quando aplicável.

### Convenções recomendadas

- mantenha nomes de classes e arquivos consistentes com o padrão atual;
- preserve a estrutura de uma página única;
- reutilize as referências de DOM centralizadas em `Constants.js`;
- evite dependências desnecessárias;
- não adicione dados secretos ou arquivos de ambiente;
- valide links internos e caminhos relativos antes de enviar.

---

## 🙏 Créditos

<div align="right"><a href="#top"><img src="https://img.shields.io/badge/⬆️_Voltar_ao_topo-6C5CE7?style=for-the-badge" alt="Voltar ao topo" /></a></div>

- [**Frontend Mentor**](https://www.frontendmentor.io/) pelo desafio e pelas referências visuais.
- [**Google Fonts**](https://fonts.google.com/) pelas fontes utilizadas.
- Todos os colaboradores que contribuíram com código, design, revisão e publicação.

---

<div align="center">

Feito com 💜 por **Leandro, Marcela, Nicolas, Wilson e Wederson**

⭐ Se este projeto foi útil, considere deixar uma estrela no repositório.

</div>
