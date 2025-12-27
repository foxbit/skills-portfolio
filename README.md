# Angelo Rosa - Portfólio Interativo de Habilidades

Um site moderno e interativo para apresentar habilidades profissionais, projetos e ferramentas inteligentes de busca para recrutadores.

## 🎯 Características Principais

### 1. **Analisador de Vagas (Job Match)**
- Cole qualquer descrição de vaga
- Análise automática de compatibilidade
- Score percentual de alinhamento
- Detalhamento de habilidades encontradas por área
- Identificação de requisitos não atendidos
- Sugestão de projetos relacionados
- Insights e recomendações personalizadas

### 2. **Catálogo de Habilidades**
- 29 habilidades detalhadas
- Organizadas em 6 áreas principais:
  - Design de UX (User Experience)
  - Design de UI (User Interface)
  - Design de Produto (Product Design)
  - Gestão e Liderança (Product & Design Management)
  - Habilidades Técnicas (Technical Skills)
  - IA e Automação em Design

- Busca por palavras-chave
- Filtros por capítulo

### 3. **Portfólio de Projetos**
- 10 projetos principais
- Filtros por tipo de projeto:
  - Retail Tech
  - Health Tech
  - EdTech
  - Legal Tech
  - E-commerce/Retail
  - Social
  - Governo/Indústria
  - Varejo Físico

- Cada projeto inclui:
  - Descrição e contexto
  - Desafio e solução
  - Impacto mensurável
  - Habilidades aplicadas
  - Palavras-chave relacionadas

### 4. **Perfil Profissional**
- Experiência profissional detalhada
- Formação acadêmica
- Competências principais
- Certificações e reconhecimentos
- Informações de contato

## 🚀 Como Usar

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

## 📁 Estrutura do Projeto

```
skills-portfolio/
├── src/
│   ├── components/
│   │   ├── Header.jsx           # Navegação principal
│   │   ├── Footer.jsx           # Rodapé
│   │   └── JobMatchAnalyzer.jsx # Ferramenta de análise de vagas
│   ├── pages/
│   │   ├── HomePage.jsx         # Página inicial
│   │   ├── SkillsPage.jsx       # Catálogo de habilidades
│   │   ├── ProjectsPage.jsx     # Portfólio de projetos
│   │   └── AboutPage.jsx        # Sobre e experiência
│   ├── services/
│   │   └── jobMatchService.js   # Lógica de análise de vagas
│   ├── data/
│   │   ├── skills_structure.json    # Estrutura de habilidades
│   │   ├── projects.json            # Dados dos projetos
│   │   └── personal-info.json       # Informações pessoais
│   ├── App.jsx                  # Componente raiz
│   ├── main.jsx                 # Entrada da aplicação
│   └── index.css                # Estilos globais
├── index.html                   # HTML principal
├── vite.config.js              # Configuração do Vite
├── tailwind.config.js          # Configuração do Tailwind CSS
├── postcss.config.js           # Configuração do PostCSS
└── package.json                # Dependências do projeto
```

## 🛠 Tecnologias Utilizadas

- **React 18** - Framework UI
- **React Router** - Navegação entre páginas
- **Vite** - Build tool e dev server
- **Tailwind CSS** - Estilização
- **Lucide React** - Ícones
- **JavaScript (ES6+)** - Lógica da aplicação

## 📊 Dados Estruturados

### Habilidades
Cada habilidade inclui:
- ID único (ex: 1.1, 2.3)
- Nome descritivo
- Capítulo/Área
- Palavras-chave para busca

### Projetos
Cada projeto inclui:
- Nome e empresa
- Tipo/Setor
- Descrição
- Desafio e solução
- Impacto mensurável
- Habilidades aplicadas
- Palavras-chave

### Informações Pessoais
- Dados de contato
- Experiência profissional
- Formação acadêmica
- Competências
- Certificações

## 🔍 Como Funciona o Analisador de Vagas

1. **Extração de Keywords**: A ferramenta analisa a descrição da vaga e extrai palavras-chave relevantes
2. **Matching**: Compara as palavras-chave com as habilidades cadastradas
3. **Scoring**: Calcula um percentual de compatibilidade
4. **Análise**: Agrupa resultados por capítulo e identifica lacunas
5. **Recomendações**: Fornece insights e recomendações personalizadas

### Exemplo de Uso

```
Vaga: "Buscamos um Product Designer com experiência em UX Research, 
Design Systems, liderança de equipes e conhecimento em Health Tech"

Resultado: 92% de compatibilidade
- UX Research: ✓ Encontrado (1.1)
- Design Systems: ✓ Encontrado (2.4)
- Liderança: ✓ Encontrado (4.1)
- Health Tech: ✓ Encontrado (4.8)
```

## 🎨 Design e UX

- **Tema Light**: Limpo e profissional
- **Paleta de Cores**: Azul vibrante (#007BFF) com tons neutros
- **Tipografia**: Inter (moderna e legível)
- **Responsivo**: Otimizado para desktop, tablet e mobile
- **Acessibilidade**: Contraste adequado e navegação intuitiva

## 📱 Responsividade

O site é totalmente responsivo:
- **Desktop**: Layout em grid com múltiplas colunas
- **Tablet**: Layout adaptado com 2 colunas
- **Mobile**: Layout em coluna única com navegação otimizada

## 🔐 Privacidade

- Toda análise é feita **localmente no navegador**
- Nenhum dado é enviado para servidores
- Descrições de vagas não são armazenadas
- Totalmente seguro para dados sensíveis

## 📈 Métricas e Estatísticas

- **10+ anos** de experiência
- **29 habilidades** detalhadas
- **10 projetos** principais
- **3M+ usuários** impactados
- **6 áreas** de expertise

## 🚀 Deploy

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

## 📝 Customização

### Adicionar Novas Habilidades
Edite `src/data/skills_structure.json`

### Adicionar Novos Projetos
Edite `src/data/projects.json`

### Atualizar Informações Pessoais
Edite `src/data/personal-info.json`

### Mudar Cores
Edite `tailwind.config.js`

## 🐛 Troubleshooting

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

### Problemas de estilo
```bash
# Reconstrua o Tailwind
npm run build
```

## 📞 Contato

- **Email**: angelorosa@gmail.com
- **Telefone**: +55 41 99620-2282
- **LinkedIn**: https://www.linkedin.com/in/angelowz
- **Portfólio**: https://portifolio-arcreator.netlify.app

## 📄 Licença

© 2024 Angelo Guimarães Rosa. Todos os direitos reservados.

## 🙏 Agradecimentos

Desenvolvido com React, Tailwind CSS e muito café ☕

---

**Última atualização**: Dezembro 2024
