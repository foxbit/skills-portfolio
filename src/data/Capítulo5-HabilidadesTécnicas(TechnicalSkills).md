

---
### **Capítulo 5: Habilidades Técnicas (Technical Skills)**
---

--- START OF FILE Capítulo 5 - Habilidades Técnicas (Technical Skills) - 5.1 - Scripting e Automação (Bash).md ---

**5.1 - Scripting e Automação (Bash)**

**Descrição:**
Habilidade de escrever scripts de automação de linha de comando, especificamente em Bash (para ambientes Linux/Unix), para otimizar tarefas repetitivas, gerenciar arquivos ou automatizar processos de sistema.

**Exemplos de Atividades / Técnicas:**
*   Criação de scripts .sh.
*   Manipulação de arquivos (loops, `wget`, `curl`).
*   Definição de variáveis e controle de fluxo.
*   Agendamento de tarefas (Cron).
*   Automação de processos de download/upload.

**Case (Texto Denso e Completo):**
A competência é demonstrada por um projeto de automação de tarefa de download que inclui lógica de controle para evitar detecção.

1.  **Criação de Script de Download com Delay**
    *   **Projeto:** Script Bash para automação de downloads.
    *   **Desafio:** Era necessário baixar uma *lista* de arquivos de um servidor (originados de um arquivo `.txt`). O desafio era que o download em massa e rápido poderia ser bloqueado ou identificado pelo servidor (rate limiting). Era preciso uma automação "inteligente", que simulasse um comportamento mais humano.
    *   **Execução (Como foi feito):** Foi criado um **script em Bash** que (1) lia a lista de arquivos de um documento de texto (`.txt`), (2) entrava em um loop para baixar cada arquivo (provavelmente usando `wget` ou `curl`), e (3) o mais importante, incluía um **atraso (delay) aleatório** entre cada download.
    *   **Resultado (Impacto):** Um script de automação funcional e robusto. O "delay aleatório" é uma solução técnica sofisticada que demonstra um entendimento além do básico, focando na *resiliência* do script e na prevenção de falhas por bloqueio de IP ou rate limiting. Isso prova a capacidade de resolver problemas reais com scripting.

**Síntese do Case:** O script de download com delay aleatório não é um exercício acadêmico; é uma solução de engenharia prática. Demonstra a capacidade de usar Bash para automação de tarefas repetitivas, mas com uma camada adicional de lógica para garantir a execução bem-sucedida em cenários do mundo real.

**Keywords (Para match com vagas):**
Bash, Shell Script, Scripting, Automação, Automation, Linux, Ubuntu, wget, curl, Rate Limiting, Cron, Process Automation.

--- END OF FILE ---

--- START OF FILE Capítulo 5 - Habilidades Técnicas (Technical Skills) - 5.2 - Administração de Sistema (LinuxUbuntu, Cron Jobs).md ---

**5.2 - Administração de Sistema (Linux/Ubuntu, Cron Jobs)**

**Descrição:**
Proficiência no uso e administração do sistema operacional Linux (distribuição Ubuntu). Envolve a capacidade de navegar pela linha de comando, gerenciar arquivos/pastas e configurar tarefas de sistema automatizadas, como Cron Jobs.

**Exemplos de Atividades / Técnicas:**
*   Uso de terminal (linha de comando).
*   Gerenciamento de arquivos (`rm`, `cp`, `mv`).
*   Edição de `crontab` para agendamento de tarefas.
*   Solução de problemas (troubleshooting) de sistema.
*   Entusiasta de software open source e membro da comunidade Linux.

**Case (Texto Denso e Completo):**
A competência é demonstrada pelo uso consistente do sistema, pela configuração de tarefas de automação em nível de sistema operacional (Cron) e pela filosofia de trabalho baseada em open source.

1.  **Configuração de Tarefa Agendada (Cron Job)**
    *   **Projeto:** Automação de limpeza de pastas no Ubuntu.
    *   **Desafio:** Uma pasta específica no sistema (provavelmente contendo arquivos temporários ou logs) precisava ser limpa *diariamente* e em um *horário específico* para manutenção, sem intervenção manual.
    *   **Execução (Como foi feito):** O usuário configurou um **Cron job no Ubuntu**. A tarefa foi agendada com precisão para **executar diariamente às 17h** e seu comando era **deletar o conteúdo** de uma pasta específica (ex: `rm -rf /caminho/para/pasta/*`).
    *   **Resultado (Impacto):** Um sistema automatizado de auto-manutenção. Isso demonstra conhecimento prático em administração de sistema Linux, indo além do "usuário" e entrando no "administrador". A configuração de `crontab` é uma habilidade fundamental de SysAdmin.

2.  **Uso de Linux como Plataforma (Geral)**
    *   **Projeto:** Todos os projetos técnicos (ex: Script Bash, desenvolvimento web).
    *   **Desafio:** Operar em um ambiente técnico robusto e colaborativo.
    *   **Execução (Como foi feito):** O usuário se identifica como **membro ativo da comunidade Linux** e entusiasta de **soluções open source**. O desenvolvimento do script Bash (ver 5.1), a configuração do Cron job e a implementação de sites com stacks como React em servidores Linux são atividades *nativas* do ecossistema, impossíveis de serem feitas sem proficiência no terminal.
    *   **Resultado (Impacto):** Um perfil técnico que é fluente no ecossistema Linux/Ubuntu, uma habilidade altamente valorizada em ambientes de desenvolvimento de software e engenharia de produto, alinhada a uma filosofia de colaboração e construção coletiva.

**Síntese do Case:** A proficiência em Linux é comprovada pela prática. A configuração do Cron job para limpeza de pastas é uma evidência clara de habilidade em administração de sistema (SysAdmin). O uso do Ubuntu como sistema principal e a participação na comunidade open source solidificam essa expertise.

**Keywords (Para match com vagas):**
Linux, Ubuntu, Administração de Sistema, SysAdmin, Cron, Crontab, Automação, Bash, Terminal, Linha de Comando, Open Source.

--- END OF FILE ---

--- START OF FILE Capítulo 5 - Habilidades Técnicas (Technical Skills) - 5.3 - Conhecimento de Plataformas (Jira, Lovable).md ---

**5.3 - Conhecimento de Plataformas (Jira, Lovable, Maze)**

**Descrição:**
Domínio prático e avançado de ferramentas-chave do ecossistema de produto e design. Isso inclui (1) **Jira**, para gestão de processos, (2) **Lovable**, como plataforma de desenvolvimento No-Code, e (3) **Maze**, para testes de usabilidade com protótipos.

**Exemplos de Atividades / Técnicas:**
*   **Jira:** Configuração de pipelines, criação de workflows, definição de quadros (Boards).
*   **Lovable:** Construção de apps, modelagem de banco de dados, criação de lógica.
*   **Maze:** Configuração de testes de usabilidade, análise de relatórios (mapas de calor, taxas de sucesso).

**Case (Texto Denso e Completo):**
A competência é demonstrada não como um "usuário" casual, mas como um "arquiteto" de soluções *dentro* dessas plataformas.

1.  **Jira (Arquiteto de Processo)**
    *   **Projeto:** Estruturação do pipeline de evolução do projeto (Design Ops).
    *   **Desafio:** A ferramenta Jira era subutilizada, servindo apenas como um "repositório" de tarefas.
    *   **Execução (Como foi feito):** O usuário não apenas "usou" o Jira, ele o *configurou* em nível de administrador. Foi **estruturado um pipeline de processo completo** (ver 4.3) que conectava **Comercial, Discovery, Design e Desenvolvimento**. Isso envolveu a configuração de tipos de issue, status, transições e quadros (boards).
    *   **Resultado (Impacto):** O Jira foi transformado de um "quadro de tarefas" em uma "ferramenta de gestão de operações", provando um domínio de nível *admin/arquiteto* da plataforma.

2.  **Maze (Estrategista de Testes)**
    *   **Projeto:** SVA+ Comparador de Preços (Carrefour Brasil).
    *   **Desafio:** Obter dados quantitativos e qualitativos sobre a usabilidade de um protótipo antes do desenvolvimento.
    *   **Execução (Como foi feito):** Foi utilizada a plataforma **Maze** para conduzir os testes de usabilidade. A execução envolveu a exportação dos protótipos do Figma, a **configuração da jornada que o usuário deveria percorrer** e a análise dos **relatórios precisos** gerados pela ferramenta (cliques, mapas de calor, taxa de sucesso) para identificar pontos de atrito.
    *   **Resultado (Impacto):** O uso estratégico do Maze permitiu a refatoração da UI baseada em dados concretos, economizando tempo de desenvolvimento e garantindo uma melhor experiência do usuário no lançamento.

3.  **Lovable (Construtor de Produto)**
    *   **Projeto:** Plataformas "AdvoDocs", "PP Concursos".
    *   **Desafio:** Usar uma plataforma No-Code para construir produtos SaaS complexos, funcionais e escaláveis.
    *   **Execução (Como foi feito):** O usuário demonstrou *domínio* da plataforma Lovable (ver 3.1). Isso foi provado pela **construção de múltiplos produtos SaaS**, **modelagem de bancos de dados** e **criação de lógica de workflow**.
    *   **Resultado (Impacto):** O usuário é um "power user" ou "construtor" (builder) na plataforma Lovable, capaz de levar uma ideia do zero ao lançamento de um produto completo.

**Síntese do Case:** O conhecimento das plataformas é profundo. Em Jira, atua como *Arquiteto de Processos*. Em Maze, como *Estrategista de Testes*. Em Lovable, como *Construtor de Produtos*. Em todos os casos, a habilidade vai muito além do uso superficial, demonstrando capacidade de configurar e construir sistemas complexos *com* as ferramentas.

**Keywords (Para match com vagas):**
Jira, Lovable, Maze, No-Code, Teste de Usabilidade, Gestão de Processos, Design Ops, Product Builder, Power User, Configuração de Jira, Workflow.

--- END OF FILE ---

--- START OF FILE Capítulo 5 - Habilidades Técnicas (Technical Skills) - 5.4 - Desenvolvimento Front-End (Conceitual e Prático).md ---

**5.4 - Desenvolvimento Front-End (Conceitual e Prático)**

**Descrição:**
Habilidade de compreender e dialogar com as tecnologias do desenvolvimento front-end. Envolve não apenas o conhecimento de linguagens (HTML, CSS, JavaScript), mas a capacidade de aplicar esse conhecimento para garantir um handoff de design eficiente, colaborar com desenvolvedores e até mesmo conceber soluções técnicas inovadoras.

**Exemplos de Atividades / Técnicas:**
*   Conhecimento de HTML, CSS e JavaScript.
*   Familiaridade com frameworks como React.
*   Design responsivo e mobile-first.
*   Handoff de design para desenvolvimento.
*   Otimização de SEO e acessibilidade.
*   Inspeção e depuração de código no navegador.

**Case (Texto Denso e Completo):**
A competência é demonstrada através de projetos onde o conhecimento técnico em front-end foi crucial para a colaboração, implementação e inovação.

1.  **Handoff Colaborativo e Otimizado**
    *   **Projeto:** Metodologia de trabalho pessoal.
    *   **Desafio:** Superar o "silo" entre design e desenvolvimento, garantindo que o design seja implementado com fidelidade e eficiência.
    *   **Execução (Como foi feito):** A metodologia de trabalho inclui uma **atuação próxima com os desenvolvedores**. O conhecimento em front-end permite uma comunicação fluida, onde a viabilidade de componentes complexos é discutida e alinhada tecnicamente. A transição de carreira, iniciada com estudos de HTML, CSS e JavaScript, fornece a base para esse diálogo.
    *   **Resultado (Impacto):** Um processo de handoff com baixo atrito, que garante alinhamento técnico, reduz retrabalho e resulta em um produto final mais fiel à visão do design.

2.  **Implementação Técnica e Otimização de SEO**
    *   **Projeto:** Novo site da Platform Builders.
    *   **Desafio:** Desenvolver um site moderno e performático que alcançasse alta visibilidade nos motores de busca.
    *   **Execução (Como foi feito):** A implementação foi realizada com uma stack moderna (**React + Tailwind + Styled Components**). O conhecimento técnico foi aplicado na refatoração do código, na adoção da nova stack e no **foco em otimização de SEO e acessibilidade** dos elementos.
    *   **Resultado (Impacto):** O site teve um **crescimento de 120% nos acessos** no primeiro mês. O conhecimento prático de front-end e SEO foi um fator direto para esse resultado de negócio.

3.  **Solução Criativa com Injeção de Código (EdTech)**
    *   **Projeto:** Extensão do Chrome para plataforma de ensino.
    *   **Desafio:** Melhorar a UI de uma plataforma de terceiros sem acesso ao código-fonte.
    *   **Execução (Como foi feito):** Foi concebida uma solução técnica: uma **Extensão do Chrome** que **injeta CSS e JavaScript** customizados no navegador do usuário para refatorar a UI da plataforma em tempo real.
    *   **Resultado (Impacto):** Uma demonstração de alto nível de entendimento de como a web funciona. Prova a capacidade de usar o conhecimento em front-end não apenas para construir, mas para "hackear" soluções criativas para problemas complexos.

**Síntese do Case:** O conhecimento em front-end é aplicado em três níveis: *colaborativo* (melhorando o handoff), *prático* (otimizando um site para SEO e gerando crescimento de acessos) e *inovador* (concebendo uma extensão do Chrome para refatorar sistemas legados).

**Keywords (Para match com vagas):**
Front-End, HTML, CSS, JavaScript, React, Handoff, SEO, Acessibilidade, Extensão do Chrome, Design Técnico, Colaboração Design-Dev.

--- END OF FILE ---