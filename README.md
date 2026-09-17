# Angelo Rosa, Portfólio Interativo de Habilidades

Um site moderno e interativo para apresentar habilidades profissionais, projetos e ferramentas inteligentes de busca para recrutadores.

## Características Principais

### 1. Analisador de Vagas (Job Match)
- Cole qualquer descrição de vaga
- Análise automática de compatibilidade
- Score percentual de alinhamento
- Detalhamento de habilidades encontradas por área
- Identificação de requisitos não atendidos
- Sugestão de projetos relacionados
- Insights e recomendações personalizadas

### 2. Catálogo de Habilidades
- 30 habilidades detalhadas com palavras-chave para busca
- Organizadas em 6 áreas principais:
  - Design de UX (User Experience)
  - Design de UI (User Interface)
  - Design de Produto (Product Design)
  - Gestão e Liderança (Product & Design Management)
  - Habilidades Técnicas (Technical Skills)
  - IA e Automação em Design
- Busca por palavras-chave
- Filtros por capítulo

### 3. Portfólio de Projetos
- 33 projetos principais
- Filtros por tipo de projeto (15 setores):
  - Fintech (5)
  - Venture Building (5)
  - Design Ops & IA (3)
  - EdTech (3)
  - Legal Tech (3)
  - Retail Tech (3)
  - Governo & Indústria (2)
  - Health Tech (2)
  - Agro (1)
  - Construção (1)
  - Corporativo B2B (1)
  - Mobilidade (1)
  - Social & Impacto (1)
  - Sport Tech (1)
  - Varejo Físico (1)

- Cada projeto inclui:
  - Descrição e contexto
  - Desafio e solução
  - Impacto mensurável
  - Habilidades aplicadas
  - Palavras-chave relacionadas

### 4. Perfil Profissional
- 10 experiências profissionais detalhadas
- 5 formações acadêmicas
- Competências principais por categoria
- Certificações e reconhecimentos
- Métricas consolidadas de carreira
- Informações de contato

## Como Usar

### Instalação Local

```bash
# Clone ou baixe o repositório
cd skills-portfolio

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

O site estará disponível em `http://localhost:3000`

### Build para Produção

```bash
npm run build
```

Os arquivos otimizados estarão em `/dist`

## Estrutura do Projeto

```
skills-portfolio/
├── src/
│   ├── components/
│   │   ├── Header.jsx           # Navegação principal
│   │   ├── Footer.jsx           # Rodapé
│   │   ├── Hero.jsx             # Bloco de abertura da home
│   │   ├── NavigationGrid.jsx   # Cards de navegação da home
│   │   ├── SkillsBento.jsx      # Grade de destaques (não roteado)
│   │   └── JobMatchAnalyzer.jsx # Ferramenta de análise de vagas
│   ├── pages/
│   │   ├── HomePage.jsx         # Página inicial
│   │   ├── SkillsPage.jsx       # Catálogo de habilidades
│   │   ├── ProjectsPage.jsx     # Portfólio de projetos
│   │   ├── AboutPage.jsx        # Sobre, experiência e métricas
│   │   └── JobAnalyzerPage.jsx  # Página do analisador de vagas
│   ├── services/
│   │   └── jobMatchService.js   # Lógica de análise de vagas
│   ├── data/
│   │   ├── personal-info.json       # Perfil, experiências, formação, métricas
│   │   ├── skills.json              # Catálogo de habilidades (fonte primária)
│   │   ├── skills_structure.json    # Estrutura consumida pelas páginas
│   │   ├── projects.json            # Portfólio de projetos
│   │   └── Capítulo1..6.md          # Material de referência por capítulo
│   ├── App.jsx                  # Componente raiz
│   ├── main.jsx                 # Entrada da aplicação
│   └── index.css                # Estilos globais
├── index.html                   # HTML principal
├── vite.config.js              # Configuração do Vite
├── tailwind.config.js          # Configuração do Tailwind CSS
├── postcss.config.js           # Configuração do PostCSS
└── package.json                # Dependências do projeto
```

## Tecnologias Utilizadas

- **React 18** - Framework UI
- **React Router** - Navegação entre páginas
- **Vite** - Build tool e dev server
- **Tailwind CSS** - Estilização
- **Framer Motion** - Animações
- **Lucide React** - Ícones
- **JavaScript (ES6+)** - Lógica da aplicação

## Dados Estruturados

### Habilidades
Cada habilidade inclui:
- ID único (ex: 1.1, 2.3)
- Nome descritivo
- Capítulo/Área
- Palavras-chave para busca e match com vagas

### Projetos
Cada projeto inclui:
- Nome, empresa e setor
- Período e papel exercido
- Descrição, desafio e solução
- Impacto mensurável
- Funcionalidades e entregáveis
- Habilidades aplicadas e palavras-chave

### Informações Pessoais
- Dados de contato
- Métricas consolidadas
- Experiência profissional
- Formação acadêmica
- Competências por categoria
- Certificações e reconhecimentos

## Como Funciona o Analisador de Vagas

1. **Extração de Keywords**: a ferramenta analisa a descrição da vaga e extrai palavras-chave conhecidas
2. **Matching**: compara as palavras-chave com as habilidades e suas palavras-chave, respeitando fronteira de palavra
3. **Scoring**: calcula um percentual de compatibilidade
4. **Análise**: agrupa resultados por capítulo e identifica lacunas
5. **Recomendações**: sugere projetos relacionados e fornece insights

### Exemplo de Uso

```
Vaga: "Buscamos um Product Designer com experiência em UX Research,
Design Systems, liderança de equipes e conhecimento em Health Tech"

Resultado: compatibilidade alta
- UX Research: encontrado (1.1)
- Design Systems: encontrado (2.4)
- Liderança: encontrado (4.1)
- Health Tech: encontrado (4.8)
```

## Design e UX

- **Tema dark**: limpo e profissional
- **Tipografia**: Nunito (moderna e legível)
- **Responsivo**: otimizado para desktop, tablet e mobile
- **Acessibilidade**: contraste adequado e navegação intuitiva

## Privacidade

- Toda análise é feita **localmente no navegador**
- Nenhum dado é enviado para servidores
- Descrições de vagas não são armazenadas
- Totalmente seguro para dados sensíveis

## Métricas e Estatísticas

- **10+ anos** de experiência
- **30 habilidades** detalhadas
- **33 projetos** principais
- **15 setores** diferentes
- **3M+ usuários** impactados
- **108 itens** de impacto mensurável documentados

## Deploy

### Opções de Deploy

#### Netlify (Recomendado)
```bash
npm run build
# Arraste a pasta /dist para o Netlify
```

#### Vercel
```bash
npm run build
# Conecte seu repositório ao Vercel
```

#### GitHub Pages
```bash
npm run build
# Faça push da pasta /dist para gh-pages
```

#### Servidor Próprio
```bash
npm run build
# Copie a pasta /dist para seu servidor web
```

## Customização

### Adicionar Novas Habilidades
Edite `src/data/skills.json` e regenere `src/data/skills_structure.json`

### Adicionar Novos Projetos
Edite `src/data/projects.json`

### Atualizar Informações Pessoais
Edite `src/data/personal-info.json`

### Mudar Cores
Edite `tailwind.config.js`

## Troubleshooting

### Servidor não inicia
```bash
# Limpe o cache
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Build falha
```bash
# Verifique se há erros de sintaxe
npm run build -- --debug
```

## Contato

- **Email**: angelorosa@gmail.com
- **Telefone**: +55 41 996202282
- **LinkedIn**: https://www.linkedin.com/in/angelowz
- **Portfólio**: https://portifolio-arcreator.netlify.app

## Licença

© 2026 Angelo Guimarães Rosa. Todos os direitos reservados.

## Agradecimentos

Desenvolvido com React, Tailwind CSS e muito café.

---

**Última atualização**: Setembro 2026
