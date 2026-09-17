---
### **Capítulo 5: Habilidades Técnicas (Technical Skills)**
---

--- START OF FILE Capítulo 5: Habilidades Técnicas (Technical Skills) - 5.1 - Scripting e Automação (Bash).md ---

**5.1 - Scripting e Automação (Bash)**

**Descrição:**
Habilidade de escrever scripts de automação de linha de comando, especificamente em Bash (para ambientes Linux/Unix), para otimizar tarefas repetitivas, gerenciar arquivos ou automatizar processos de sistema.

**Exemplos de Atividades / Técnicas:**
*   Criação de scripts .sh
*   Manipulação de arquivos (loops, wget, curl)
*   Definição de variáveis e controle de fluxo
*   Agendamento de tarefas (Cron)
*   Automação de processos de download/upload

**Cases (Texto Denso e Completo):**

**Case 1: Criação de Script de Download com Delay**
*   **Desafio:** Era necessário baixar uma lista de arquivos de um servidor (originados de um arquivo .txt). Download em massa e rápido poderia ser bloqueado ou identificado pelo servidor (rate limiting). Era preciso automação "inteligente".
*   **Execução (Como foi feito):** Criado script em Bash que (1) lia a lista de arquivos de um documento de texto (.txt), (2) entrava em loop para baixar cada arquivo (provavelmente usando wget ou curl), e (3) o mais importante, incluía um atraso (delay) aleatório entre cada download.
*   **Resultado (Impacto):** Script de automação funcional e robusto. Delay aleatório é solução técnica sofisticada que demonstra entendimento além do básico, focando na resiliência do script e na prevenção de falhas por bloqueio de IP ou rate limiting.

**Palavras-chave:**
Bash, Shell Script, Scripting, Automação, Automation, Linux, Ubuntu, wget, curl, Rate Limiting, Cron, Process Automation

--- START OF FILE Capítulo 5: Habilidades Técnicas (Technical Skills) - 5.2 - Administração de Sistema (Linux/Ubuntu, Cron Jobs).md ---

**5.2 - Administração de Sistema (Linux/Ubuntu, Cron Jobs)**

**Descrição:**
Proficiência no uso e administração do sistema operacional Linux (distribuição Ubuntu). Envolve a capacidade de navegar pela linha de comando, gerenciar arquivos/pastas e configurar tarefas de sistema automatizadas, como Cron Jobs.

**Exemplos de Atividades / Técnicas:**
*   Uso de terminal (linha de comando)
*   Gerenciamento de arquivos (rm, cp, mv)
*   Edição de crontab para agendamento de tarefas
*   Solução de problemas (troubleshooting) de sistema
*   Entusiasta de software open source e membro da comunidade Linux

**Cases (Texto Denso e Completo):**

**Case 1: Configuração de Tarefa Agendada (Cron Job), Limpeza de pastas no Ubuntu**
*   **Desafio:** Pasta específica no sistema (provavelmente contendo arquivos temporários ou logs) precisava ser limpa diariamente e em horário específico para manutenção, sem intervenção manual.
*   **Execução (Como foi feito):** Configurado Cron job no Ubuntu. Tarefa agendada com precisão para executar diariamente às 17h e seu comando era deletar o conteúdo de uma pasta específica (ex: rm -rf /caminho/para/pasta/*).
*   **Resultado (Impacto):** Sistema automatizado de auto-manutenção. Demonstra conhecimento prático em administração de sistema Linux. Configuração de crontab é habilidade fundamental de SysAdmin.

**Case 2: Uso de Linux como Plataforma (Geral)**
*   **Desafio:** Operar em ambiente técnico robusto e colaborativo.
*   **Execução (Como foi feito):** Identifica-se como membro ativo da comunidade Linux e entusiasta de soluções open source. Desenvolvimento do script Bash, configuração do Cron job e implementação de sites com stacks como React em servidores Linux são atividades nativas do ecossistema.
*   **Resultado (Impacto):** Perfil técnico que é fluente no ecossistema Linux/Ubuntu, habilidade altamente valorizada em ambientes de desenvolvimento de software e engenharia de produto.

**Palavras-chave:**
Linux, Ubuntu, Administração de Sistema, SysAdmin, Cron, Crontab, Automação, Bash, Terminal, Linha de Comando, Open Source

--- START OF FILE Capítulo 5: Habilidades Técnicas (Technical Skills) - 5.3 - Conhecimento de Plataformas (Jira, Lovable, Maze).md ---

**5.3 - Conhecimento de Plataformas (Jira, Lovable, Maze)**

**Descrição:**
Domínio prático e avançado de ferramentas-chave do ecossistema de produto e design. Inclui Jira (gestão de processos), Lovable (desenvolvimento AI-Code), e Maze (testes de usabilidade com protótipos).

**Exemplos de Atividades / Técnicas:**
*   Jira: Configuração de pipelines, criação de workflows, definição de quadros (Boards)
*   Lovable: Construção de apps, modelagem de banco de dados, criação de lógica
*   Maze: Configuração de testes de usabilidade, análise de relatórios

**Cases (Texto Denso e Completo):**

**Case 1: Jira (Arquiteto de Processo), Pipeline Design Ops**
*   **Desafio:** Ferramenta Jira era subutilizada, servindo apenas como um repositório de tarefas.
*   **Execução (Como foi feito):** Não apenas usou o Jira, configurou-o em nível de administrador. Estruturou pipeline de processo completo conectando Comercial, Discovery, Design e Desenvolvimento. Envolveu configuração de tipos de issue, status, transições e quadros.
*   **Resultado (Impacto):** Jira foi transformado de "quadro de tarefas" em "ferramenta de gestão de operações", provando domínio de nível admin/arquiteto da plataforma.

**Case 2: Maze (Estrategista de Testes), SVA+ Comparador de Preços**
*   **Desafio:** Obter dados quantitativos e qualitativos sobre a usabilidade de um protótipo antes do desenvolvimento.
*   **Execução (Como foi feito):** Utilizou Maze para conduzir testes de usabilidade. Execução envolveu exportação dos protótipos do Figma, configuração da jornada que o usuário deveria percorrer e análise dos relatórios precisos (cliques, mapas de calor, taxa de sucesso).
*   **Resultado (Impacto):** Uso estratégico do Maze permitiu refatoração da UI baseada em dados concretos, economizando tempo de desenvolvimento.

**Case 3: Lovable (Construtor de Produto), AdvoDocs, PP Concursos**
*   **Desafio:** Usar plataforma AI-Code para construir produtos SaaS complexos, funcionais e escaláveis.
*   **Execução (Como foi feito):** Demonstrou domínio da plataforma Lovable, provado pela construção de múltiplos produtos SaaS, modelagem de bancos de dados e criação de lógica de workflow.
*   **Resultado (Impacto):** Power user ou construtor (builder) na plataforma Lovable, capaz de levar uma ideia do zero ao lançamento de um produto completo.

**Palavras-chave:**
Jira, Lovable, Maze, AI-Code, Teste de Usabilidade, Gestão de Processos, Design Ops, Product Builder, Power User, Workflow

--- START OF FILE Capítulo 5: Habilidades Técnicas (Technical Skills) - 5.4 - Desenvolvimento Front-End (Conceitual e Prático).md ---

**5.4 - Desenvolvimento Front-End (Conceitual e Prático)**

**Descrição:**
Habilidade de compreender e dialogar com as tecnologias do desenvolvimento front-end. Envolve conhecimento de linguagens (HTML, CSS, JavaScript), capacidade de aplicar esse conhecimento para garantir handoff eficiente, colaborar com desenvolvedores e até mesmo conceber soluções técnicas inovadoras. Inclui a evolução para **Design Engineering**, onde designers escrevem código de produção.

**Exemplos de Atividades / Técnicas:**
*   Conhecimento de HTML, CSS e JavaScript
*   Familiaridade com frameworks como React
*   Design responsivo e mobile-first
*   Handoff de design para desenvolvimento
*   Otimização de SEO e acessibilidade
*   Inspeção e depuração de código no navegador
*   Design Engineering:** designers escrevendo código de produção (React, TypeScript, CSS/Tailwind)
*   Component Libraries:** criação e manutenção de bibliotecas de componentes (Storybook)
*   Design Tokens:** tokens de design programáticos integrados ao código
*   CI/CD for Design Systems:** pipelines de deploy para sistemas de design

**Cases (Texto Denso e Completo):**

**Case 1: Handoff Colaborativo e Otimizado (Metodologia)**
*   **Desafio:** Superar o silo entre design e desenvolvimento, garantindo que o design seja implementado com fidelidade e eficiência.
*   **Execução (Como foi feito):** Metodologia inclui atuação próxima com os desenvolvedores. Conhecimento em front-end permite comunicação fluida, onde viabilidade de componentes complexos é discutida e alinhada tecnicamente. Transição de carreira iniciada com estudos de HTML, CSS e JavaScript.
*   **Resultado (Impacto):** Processo de handoff com baixo atrito, garante alinhamento técnico, reduz retrabalho e resulta em produto final mais fiel à visão do design.

**Case 2: Implementação Técnica e Otimização de SEO, Site Platform Builders**
*   **Desafio:** Desenvolver site moderno e performático que alcançasse alta visibilidade nos motores de busca.
*   **Execução (Como foi feito):** Implementação realizada com stack moderna (React + Tailwind + Styled Components). Conhecimento técnico aplicado na refatoração do código, na adoção da nova stack e no foco em otimização de SEO e acessibilidade dos elementos.
*   **Resultado (Impacto):** Site teve crescimento de 120% nos acessos no primeiro mês. Conhecimento prático de front-end e SEO foi fator direto para esse resultado.

**Case 3: Solução Criativa com Injeção de Código, Extensão do Chrome (EdTech)**
*   **Desafio:** Melhorar a UI de plataforma de terceiros sem acesso ao código-fonte.
*   **Execução (Como foi feito):** Concebida solução técnica: Extensão do Chrome que injeta CSS e JavaScript customizados no navegador do usuário para refatorar a UI da plataforma em tempo real.
*   **Resultado (Impacto):** Demonstração de alto nível de entendimento de como a web funciona. Prova capacidade de usar conhecimento em front-end não apenas para construir, mas para hackear soluções criativas para problemas complexos.

**Case 4: Design Engineering, Leany (Head of Product Design)**
*   **Desafio:** Reduzir a fricção no handoff design-to-development e acelerar a velocidade de entrega.
*   **Execução (Como foi feito):** Pioneirou abordagem de design engineering onde designers escrevem código de produção (React, TypeScript, CSS/Tailwind). Construiu sistema de design com tokens programáticos integrados ao código, component libraries com Storybook, e pipelines CI/CD para design systems. Integração de ferramentas AI (Claude, AI-Code) para acelerar prototipagem.
*   **Resultado (Impacto):** Redução de 50% na fricção de handoff. Velocidade de prototipagem 3x maior. Designers ship code, não apenas mockups. Documentação de componentes gerada automaticamente por IA.

**Palavras-chave:**
Front-End, HTML, CSS, JavaScript, React, Handoff, SEO, Acessibilidade, Extensão do Chrome, Design Técnico, Colaboração Design-Dev, Design Engineering, TypeScript, Tailwind, Storybook, Design Tokens, CI/CD

--- START OF FILE Capítulo 5: Habilidades Técnicas (Technical Skills) - 5.5 - Design Engineering (Design + Código).md ---

**5.5 - Design Engineering (Design + Código)**

**Descrição:**
Habilidade de escrever código de produção (React, TypeScript, CSS/Tailwind) diretamente a partir de designs, eliminando a fricção do handoff design-to-development. Design Engineers não fazem apenas protótipos, eles shipam código real em produção, construindo design systems programáticos, component libraries e pipelines CI/CD.

**Exemplos de Atividades / Técnicas:**
*   Escrita de código de produção (React, TypeScript, CSS/Tailwind)
*   Construção de design systems com tokens programáticos
*   Criação e manutenção de component libraries (Storybook)
*   Implementação de pipelines CI/CD para design systems
*   Integração de design tokens do Figma ao código
*   Prototipagem rápida com ferramentas AI (AI-Code)
*   Documentação de componentes gerada por IA (Claude)

**Cases (Texto Denso e Completo):**

**Case 1: Design Engineering na Leany, Head of Product Design**
*   **Desafio:** Reduzir a fricção no handoff design-to-development e acelerar a velocidade de entrega de produtos digitais.
*   **Execução (Como foi feito):** Pioneirou abordagem de design engineering onde designers escrevem código de produção (React, TypeScript, CSS/Tailwind). Construiu design system com tokens programáticos integrados ao código, component libraries com Storybook para documentação viva, e pipelines CI/CD para design systems. Integração de ferramentas AI (Claude, AI-Code) para acelerar prototipagem e geração automática de documentação.
*   **Resultado (Impacto):** Redução de 50% na fricção de handoff design-to-development. Velocidade de prototipagem 3x maior. Economia de 15+ horas por sprint em tarefas manuais. Designers ship code, não apenas mockups. Documentação de componentes sempre atualizada via geração automática por IA.

**Case 2: Design Tokens Integration, Site Platform Builders**
*   **Desafio:** Garantir que ajustes no design se refletissem imediatamente no código, sem retrabalho manual.
*   **Execução (Como foi feito):** De forma experimental, utilizou tokens de design integrado ao código React, permitindo que ajustes no Figma se refletissem diretamente no código. Construiu design system com Atomic Design, componentizando tokens, átomos e moléculas.
*   **Resultado (Impacto):** Design system robusto permitiu desenvolvimento do site em tempo recorde (menos de 4 meses). Experimentação capacitou equipe a implementar a mesma tecnologia em projetos de clientes.

**Palavras-chave:**
Design Engineering, React, TypeScript, CSS, Tailwind, Design Tokens, Storybook, Component Libraries, CI/CD, Front-End, Design-to-Code, Ship Code, Production Code
