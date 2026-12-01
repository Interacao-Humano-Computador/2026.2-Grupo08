# Entrega Final — Apresentação do Projeto Final de IHC

## Tabela de Contribuição e Transparência no Uso de IA Generativa

A **Tabela 0** sintetiza as atribuições dos integrantes do Grupo 08 na consolidação desta página executiva do **Projeto Final da Disciplina**, bem como a declaração transparente do uso de Inteligência Artificial Generativa (*Sales, 2026, pp. 3, 7, 9 — Itens 10 e 11*).

**Tabela 0** — Matriz de Contribuição e Governança da Entrega Final

| Integrante | Atribuição na Entrega Final | Data | Horário | Ferramenta de IA Utilizada | Propósito do Uso de IA | Hiperligação / Evidência |
| :--- | :--- | :---: | :---: | :--- | :--- | :---: |
| [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant) | **Autor Principal e Consolidador**: Estruturação integral dos 14 tópicos exigidos no Plano de Ensino, geração auditada da Tabela 1 quantitativa por etapa/integrante, consolidação das tabelas de ferramentas (E1–E8), técnicas, avaliações de protótipos, vídeos e IA Generativa, além do relato individual de facilidades/dificuldades (Tópico 13) e saneamento de fontes nominais nos artefatos sob sua autoria. | 28/11/2026 | 16:00 - 19:30 | Google Gemini (LLM) | Apoio na varredura automatizada dos arquivos Markdown para contagem exata da Tabela 1, validação de links relativos e formatação sintática Markdown/ABNT. | [Tópicos 1–14](#1-site-selecionado-e-justificativa-topico-1) |
| [Vinicius Silva Araruna](https://github.com/ViniciusA05) | **Revisor Metodológico e Coautor (v1.2)**: Revisão cruzada dos 14 tópicos, atualização da Tabela 6 (incluindo Etapa Final), sincronização das Tabelas 3, 8A, 8B e 9 (Etapa 8, Rework Fagan e critério da Issue `#133`), e redação do relato individual de facilidades/dificuldades (Tópico 13). | 30/11/2026 | 10:55 - 11:30 | Google Gemini (LLM) | Apoio na auditoria de contagem pós-PRs `#184`–`#186`, sincronização de links/vídeos e revisão sintática Markdown/ABNT. | [Tópico 13](#11-facilidades-e-dificuldades-por-integrante-topico-13) |
| [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) | **Revisor de Conformidade e Coautor (`v1.5`)**: Revisão cruzada das matrizes consolidadas, alinhamento da Tarefa 3 (`CF03`), integração dos 3 vídeos da Fase 4 de Fagan (`fhSPEVU0mYI`, `fPrKip7Ow2s`, `A43-3t5ugoc`), redação do relato individual (Tópico 13) e gravação/vinculação da Apresentação Final da Tarefa 3 (`kOaBjrJ4Lrg`). | 30/11/2026 | 21:00 - 22:05 | OpenAI ChatGPT / Codex e Google Gemini (LLM) | Apoio na revisão textual, atualização de hiperlinks, estruturação de roteiro e validação estrutural Markdown. | [Tópico 13](#11-facilidades-e-dificuldades-por-integrante-topico-13) · [Vídeo Final](https://youtu.be/kOaBjrJ4Lrg) |

_Legenda de siglas: `IA` (Inteligência Artificial), `ABNT` (Associação Brasileira de Normas Técnicas)._  
_Fonte: Elaborada por Gustavo Antonio Rodrigues e Silva, 2026._

---

## Introdução

Esta página consolida o **Relatório Executivo e a Estrutura Oficial da Apresentação do Projeto Final** do **Grupo 08** na disciplina de **Interação Humano-Computador (FGA0173 — Turma 01 | 2026.2)**, ministrada pelo **Prof. Dr. André Barros de Sales** na Faculdade de Ciências e Tecnologias em Engenharia (FCTE/FGA) da Universidade de Brasília (UnB).

Em estrito alinhamento ao **Plano de Ensino oficial (*Sales, 2026, p. 7*)**, o documento organiza de maneira rastreável os **14 tópicos obrigatórios** da apresentação final, sintetizando todas as fases do Ciclo de Vida de Engenharia de Usabilidade de Deborah Mayhew (1999) aplicadas ao objeto de estudo **Fórum Diolinux Plus** ([plus.diolinux.com.br](https://plus.diolinux.com.br)).

---

## 1. Site Selecionado e Justificativa (Tópico 1)

O objeto de estudo selecionado pelo Grupo 08 é o **Fórum Diolinux Plus** ([plus.diolinux.com.br](https://plus.diolinux.com.br)), uma comunidade brasileira de discussão técnica, aprendizado colaborativo e suporte mútuo sobre sistemas operacionais Linux, software livre, open source, hardware e engenharia, construída sobre a plataforma open source *Discourse*.

- **Nota Histórica de Transparência (*Pivot* da Etapa 1 para a Etapa 2):** Na Etapa 1, o grupo avaliou inicialmente seis candidatos ([Lista de Sites Avaliados](../planejamento/sites-avaliados.md)) e selecionou o *Portal Domínio Público (MEC)*. Acolhendo o apontamento pedagógico da banca examinadora sobre a baixa densidade interativa daquele portal, a equipe deliberou formalmente na [Ata da Reunião 3](../atas/ata3.md) (14/09/2026) pela migração para o **Fórum Diolinux Plus**, mantendo preservado todo o histórico da Etapa 1.
- **Motivo da Escolha:** Conforme detalhado em [Site Selecionado](../planejamento/site-selecionado.md), o Fórum Diolinux Plus venceu a matriz ponderada de decisão por oferecer fluxos interativos complexos, taxonomia rica de categorias/tags, editor Markdown em tempo real, sistema de níveis de confiança (*Trust Levels*), comunidade ativa e acessibilidade pública para inspeção e testes com estudantes universitários.
- **Aspectos e Fluxos Selecionados para Trabalhar no Projeto:**
  1. **Tarefa 1 (`CF01`) — Criação e Publicação de Tópico de Dúvida com Tags, Markdown e Prevenção de Duplicidade** *(Vinicius Silva Araruna)*: foco na redução de fricção na formatação de logs/código e prevenção semântica de tópicos repetidos;
  2. **Tarefa 2 (`CF02`) — Criação de Eventos Presenciais da Comunidade com Enquete, Localização e Quórum Mínimo** *(Gustavo Antonio Rodrigues e Silva)*: foco na organização de encontros comunitários (ex.: *Install Fests* na FGA/UnB) com confirmação de quórum, horário 24h, mapa interativo e emissão de ingresso com QR Code;
  3. **Tarefa 3 (`CF03`) — Grade de Disponibilidade e Agendamento de Horários para Dúvidas e Mentorias com Autores de Tópicos** *(Edvaldo Soares Brasileiro Filho)*: foco na mediação estruturada de mentoria técnica e agendamento de horários entre membros e autores de tópicos;

---

## 2. Ciclo de Vida Utilizado e Justificativa (Tópico 2)

O projeto adotou o **Ciclo de Vida da Engenharia de Usabilidade de Deborah Mayhew (1999)**, conforme fundamentado em [Processo de Design](../planejamento/processo-de-design.md) com evidência bibliográfica canônica (*Barbosa & Silva, 2010, pp. 103–108*).

- **Justificativa da Escolha:** Diferente de ciclos genéricos que não especificam artefatos de interface, o ciclo de Mayhew oferece um roteiro prescritivo, iterativo e fortemente acoplado às etapas semestrais da disciplina de IHC:
  1. **Fase 1 — Análise de Requisitos:** Estabelece bases sólidas com Perfil de Usuário, Personas, Cenários, Análise de Tarefas (HTA, GOMS/KLM, CTT), Características da Plataforma, Princípios Gerais de Projeto, Metas de Usabilidade/UX e Guia de Estilo;
  2. **Fase 2 — Design, Avaliação e Desenvolvimento (em 3 Níveis Progressivos):**
     - **Nível 1 (Design Conceitual):** Storyboards e validação da Análise de Tarefas via Framework DECIDE;
     - **Nível 2 (Padrões de Design):** Protótipos de Papel (baixa fidelidade) com testes formativos de custo zero (*Snyder, 2003*);
     - **Nível 3 (Design Detalhado):** Protótipos de Alta Fidelidade digitais (Claude Design, Figma e Web App HTML5/CSS3/JS) com testes empíricos cronometrados (KLM, SUS, SEQ);
  3. **Fase 3 — Instalação e Avaliação de Fechamento:** Inspeção Formal de Fagan (1976), auditoria global de conformidade e consolidação final dos resultados.

---

## 3. Planejamento dos Recursos e das Entregas (Tópico 3)

O planejamento de recursos humanos, disponibilidade semanal e marcos de entrega encontra-se documentado integralmente em [Equipe](../planejamento/equipe.md), [Heat Map](../planejamento/heatmap.md), [Cronograma Planejado](../planejamento/cronograma-planejado.md) e [Cronograma Executado](../planejamento/cronograma-executado.md).

- **Gestão de Recursos e Mitigação de Riscos:** Na passagem da Etapa 1 para a Etapa 2, dois integrantes desligaram-se formalmente da disciplina ([Ata 4](../atas/ata4.md), 25/09/2026). A equipe ativa de **3 estudantes** (Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva e Vinicius Silva Araruna) adotou a **Tripartição Modular por Funcionalidade** (`CF01`, `CF02` e `CF03`) com **Revisão Circular 360º**, preservando integralmente os créditos históricos da Etapa 1 sem perda de rigor metodológico.

A **Tabela 1** sintetiza o contraste entre o cronograma planejado e a execução real ao longo de todo o semestre.

**Tabela 1** — Síntese comparativa do Cronograma Planejado versus Cronograma Executado (Etapas 1 a Fechamento)

| Etapa | Foco Principal da Entrega | Prazo Oficial (Plano) | Execução Real | Status | Referência Detalhada |
| :---: | :--- | :---: | :---: | :---: | :---: |
| **Etapa 1** | Planejamento, Equipe, Sites, Ferramentas, Processo de Design e Cronogramas | 06/09/2026 | 04/09 – 06/09/2026 | ✅ Concluída | [Entrega 1](entrega1.md) |
| **Pivot** | Migração formal para o Fórum Diolinux Plus e Reestruturação (3 membros) | — *(Extraordinária)* | 14/09 – 25/09/2026 | ✅ Concluída | [Ata 3](../atas/ata3.md) / [Ata 4](../atas/ata4.md) |
| **Etapa 2** | Perfil de Usuário, Ética/TCLE, Personas, Cenários e Análise de Tarefas | 27/09/2026 | 26/09 – 28/09/2026 | ✅ Concluída | [Entrega 2](entrega2.md) |
| **Etapa 3** | Características da Plataforma, Princípios Gerais, Metas UX e Guia de Estilo | 06/10/2026 | 05/10/2026 | ✅ Concluída | [Entrega 3](entrega3.md) |
| **Etapa 4** | Planejamento da Avaliação e Relato (Nível 1: Storyboard e Análise de Tarefas) | 13/10/2026 | 14/10 – 16/10/2026 | ✅ Concluída | [Entrega 4](entrega4.md) |
| **Etapa 5** | Relatos de Nível 1 e Planejamento do Protótipo de Papel (Nível 2) | 25/10/2026 | 22/10 – 26/10/2026 | ✅ Concluída | [Entrega 5](entrega5.md) |
| **Etapa 6** | Relato do Protótipo de Papel (Nível 2) e Planejamento Alta Fidelidade (Nível 3) | 03/11/2026 | 28/10 – 04/11/2026 | ✅ Concluída | [Entrega 6](entrega6.md) |
| **Etapa 7** | Protótipo e Relato dos Resultados de Alta Fidelidade (Nível 3 — SUS/KLM) | 15/11/2026 | 11/11 – 16/11/2026 | ✅ Concluída | [Entrega 7](entrega7.md) |
| **Etapa 8** | Verificação Global (Fagan), Catálogo de 16 Listas e Retrabalho (`RW-01..12`) | 22/11/2026 | 19/11 – 22/11/2026 | ✅ Concluída | [Entrega 8](entrega8.md) |
| **Final** | Consolidação dos 14 Tópicos, Tabela 1 Quantitativa e Apresentação Final | 30/11/2026 | 28/11 – 30/11/2026 | ✅ Concluída | [Cronograma Executado](../planejamento/cronograma-executado.md) |

_Legenda de siglas: `RW` (Rework / Retrabalho)._  
_Fonte: Elaborada por Gustavo Antonio Rodrigues e Silva com base no Plano de Ensino (Sales, 2026) e no Cronograma Executado do Grupo 08, 2026._

---

## 4. Execução do Projeto por Etapa do Ciclo de Vida (Tópico 4)

A **Tabela 2** apresenta a síntese da execução de cada fase do Ciclo de Vida de Mayhew (1999) ao longo das 8 entregas do projeto, permitindo rastreabilidade direta aos artefatos produzidos.

**Tabela 2** — Execução do projeto mapeada às fases do Ciclo de Vida de Mayhew (1999)

| Fase de Mayhew | Etapa(s) | Atividades Executadas e Principais Entregáveis | Link da Entrega |
| :--- | :---: | :--- | :---: |
| **Preparação / Planejamento** | **E1** | Constituição da equipe, definição do ambiente MkDocs Material com modo de alto contraste, matriz de avaliação de 6 sites, escolha do objeto de estudo, definição do Ciclo de Mayhew e cronogramas. | [Entrega 1](entrega1.md) |
| **Fase 1 — Análise de Requisitos (Usuários e Tarefas)** | **E2** | Elicitação via Brainstorming, Análise Documental e Entrevistas; formalização dos 4 princípios bioéticos e TCLE (LGPD/CNS 510/2016); 3 perfis de usuário; Elenco de 3 personas + 1 antipersona; 3 cenários; modelagem HTA, CMN-GOMS/KLM e CTT para `CF01`, `CF02` e `CF03`. | [Entrega 2](entrega2.md) |
| **Fase 1 — Análise de Requisitos (Plataforma e Estilo)** | **E3** | Inspeção das características da plataforma Discourse, mapeamento dos 8 princípios gerais de projeto com recortes bibliográficos grifados, definição de Metas de Usabilidade/UX e elaboração do Guia de Estilo Dark/Light Mode com contraste WCAG. | [Entrega 3](entrega3.md) |
| **Fase 2 — Nível 1 (Design Conceitual e Avaliação)** | **E4 e E5** | Construção dos Storyboards manuais/visuais das tarefas; planejamento DECIDE (objetivos, perguntas, métricas, questões práticas, TCLE oral de 60s); execução de testes-piloto isolados; entrevistas formativas com usuários reais e catalogação de problemas na escala de severidade de Nielsen (0–4). | [Entrega 4](entrega4.md) / [Entrega 5](entrega5.md) |
| **Fase 2 — Nível 2 (Protótipo de Papel)** | **E5 e E6** | Planejamento DECIDE de Nível 2; construção de bancadas físicas em papel A4 com peças móveis (*menus*, *timepicker*, mapa, lotação); execução de testes-piloto e sessões presenciais com usuários reais (T1: 3 participantes; T2: 2 participantes; T3: 3 participantes); diretrizes de reprojeto para o Nível 3. | [Entrega 5](entrega5.md) / [Entrega 6](entrega6.md) |
| **Fase 2 — Nível 3 (Protótipo de Alta Fidelidade)** | **E6 e E7** | Planejamento DECIDE de Nível 3; implementação digital em alta fidelidade (**T1** no Claude Design; **T2** em Web App interativo HTML5/CSS3/Vanilla JS; **T3** no Claude Design); execução de testes-piloto e testes empíricos presenciais com 3 participantes por tarefa (9 sessões válidas no total), apurando KLM, SUS e SEQ. | [Entrega 6](entrega6.md) / [Entrega 7](entrega7.md) |
| **Fase 3 — Verificação e Fechamento** | **E8 e Final** | Inspeção Formal de Fagan (1976) sobre 100% do repositório (134 critérios globais em [Hub do Grupo 08](../verificacao/grupo08/index.md) e [Auditoria Global (414 Itens)](../verificacao/grupo08/auditoria-414-itens.md)), criação do [Catálogo de 16 Listas por Artefato](../verificacao/listas/index.md) (414 itens: 394 critérios normativos + 20Q e 325 recortes), heteroavaliações dos grupos pares ([G07](../verificacao/grupo07/index.md) e [G01](../verificacao/grupo01/index.md)) e retrabalhos `RW-01` a `RW-12`. | [Entrega 8](entrega8.md) |

_Legenda de siglas: `E1–E8` (Entregas 1 a 8), `TCLE` (Termo de Consentimento Livre e Esclarecido), `LGPD` (Lei Geral de Proteção de Dados), `CNS` (Conselho Nacional de Saúde), `HTA` (Hierarchical Task Analysis), `CMN-GOMS` (Card, Moran & Newell — Goals, Operators, Methods, and Selection Rules), `KLM` (Keystroke-Level Model), `CTT` (ConcurTaskTrees), `CF01–CF03` (Casos/Fluxos Funcionais 01 a 03), `UX` (User Experience / Experiência do Usuário), `WCAG` (Web Content Accessibility Guidelines), `DECIDE` (Determine, Explore, Choose, Identify, Decide, Evaluate), `HTML5` (HyperText Markup Language 5), `CSS3` (Cascading Style Sheets 3), `JS` (JavaScript), `SUS` (System Usability Scale), `SEQ` (Single Ease Question) e `RW` (Rework / Retrabalho)._  
_Fonte: Elaborada por Gustavo Antonio Rodrigues e Silva com base em Mayhew (1999) e nos artefatos do Grupo 08, 2026._

---

## 5. Resultados Alcançados em Relação ao Objetivo do Projeto (Tópico 5)

O objetivo central do projeto foi **avaliar a qualidade de uso (usabilidade, comunicabilidade e acessibilidade) do Fórum Diolinux Plus e propor intervenções de design fundamentadas cientificamente para seus fluxos críticos**. A **Tabela 3** confronta os objetivos estabelecidos na Fase 1 com os resultados empíricos alcançados ao final do Nível 3 e da Verificação Global.

**Tabela 3** — Resultados alcançados frente aos objetivos e metas de usabilidade do projeto

| Frente / Tarefa | Objetivo de IHC Estabelecido | Solução Prototipada (Nível 3) | Resultados Empíricos Alcançados | Atendimento à Meta |
| :--- | :--- | :--- | :--- | :---: |
| **Tarefa 1 (`CF01`) — Publicação em Markdown e IA Semântica** | Reduzir erros de formatação de código/logs, dúvidas na escolha de tags e abertura de tópicos duplicados (*Vinicius Silva Araruna*). | Protótipo interativo no **Claude Design** (`T1_F01` a `T1_F03b` + 3 Overlays) em Dark Mode com detecção semântica de duplicidade pré-envio. | Amostra `n = 3` (além do piloto); tempo médio de **`91,3 s`** versus baseline preditivo KLM de `135,3 s` (**redução de 32,5%**); escore **SUS médio de `82,5 pontos` (Grau A)**; 5 oportunidades mapeadas (`PROB-AF-01` a `05`). | ✅ **Superado** (Meta SUS ≥ 80) |
| **Tarefa 2 (`CF02`) — Eventos Presenciais com Enquete e Quórum** | Permitir a criação estruturada de eventos presenciais comunitários com definição de local, horário, quórum mínimo e confirmação acessível (*Gustavo Antonio Rodrigues e Silva*). | **Aplicação Web Executável (`HTML5/CSS3/JS`)** ([acessar protótipo](../design-avaliacao-desenvolvimento/nivel-3/prototipo-tarefa2/index.html)) com wizard em 3 etapas, relógio 24h, mapa vetorial da FGA com pin arrastável e emissão de ingresso com QR Code SVG. | Amostra `n = 3` (além do piloto `SzvR4D9lKaw`); **100% de conclusão com sucesso**; escore **SUS médio de `90,8 pontos` (Grau A — Excelente)**; alta pontuação SEQ; achados de severidade cosmética/menor catalogados para reprojeto fino. | ✅ **Superado** (Meta SUS ≥ 80) |
| **Tarefa 3 (`CF03`) — Grade de Disponibilidade e Agendamento com Autores** | Facilitar a reserva rápida de horários de mentoria/suporte técnico com autores de tópicos diretamente na plataforma (*Edvaldo Soares Brasileiro Filho*). | Protótipo interativo no **Claude Design** (`T3_F01` a `T3_F05`) com grade de horários, motivo de reunião, confirmação e lembrete. | Amostra `n = 3` (além do piloto `vgwUwZrKFH0`); tempo médio da tarefa de **`45,0 s`**; escore **SUS médio de `87,5 pontos` (Grau A)**; refinamento tipográfico (`PROB-AF3-01` — ampliação de fontes sugerida por P3) incorporado na tela `T3_F05`. | ✅ **Superado** (Meta SUS ≥ 80) |
| **Qualidade Documental e Verificação (Fagan)** | Garantir rastreabilidade, conformidade normativa com o Plano de Ensino e cobertura bibliográfica com evidências visuais. | Auditoria global sobre 134 critérios ([Hub do Grupo 08](../verificacao/grupo08/index.md)) + [Auditoria Global (414 Itens)](../verificacao/grupo08/auditoria-414-itens.md) + Catálogo de 16 Listas por Artefato ([listas/index.md](../verificacao/listas/index.md)). | Evolução factual da conformidade global de **`70,1%` → `84,3%`** após `RW-01..12` e saneamento das Fases 5 e 6 de Fagan (Bloco Geral: `93,0%` / `96,5%`; T1 Vinicius: `93,3%` / `96,7%`; T2 Gustavo: `92,5%` / `96,2%`; T3 Edvaldo: `89,5%` / `94,1%`); **414 itens** (`394` critérios normativos + `20Q`) e **325 recortes/figuras**; 6 heteroavaliações concluídas (G07 e G01). | ✅ **Atingido com Transparência** |

_Legenda de siglas: `CF01–CF03` (Casos/Fluxos Funcionais 01 a 03), `IA` (Inteligência Artificial), `KLM` (Keystroke-Level Model), `SUS` (System Usability Scale), `SEQ` (Single Ease Question), `HTML5` (HyperText Markup Language 5), `CSS3` (Cascading Style Sheets 3), `JS` (JavaScript), `FGA` (Faculdade do Gama), `SVG` (Scalable Vector Graphics), `QR Code` (Quick Response Code) e `RW` (Rework / Retrabalho)._  
_Fonte: Elaborada por Gustavo Antonio Rodrigues e Silva com base nos relatos empíricos de Nível 3 e no Relatório de Verificação do Grupo 08, 2026._

---

## 6. Ferramentas Utilizadas por Etapa do Projeto (Tópicos 6 e 11)

> **Nota de Alinhamento ao Plano de Ensino:** No rol oficial de tópicos da apresentação final (*Sales, 2026, p. 7*), o **Tópico 11** reproduz integralmente a exigência do **Tópico 6** (*"Uma tabela sintetizando quais ferramentas e onde elas foram utilizadas em cada etapa do projeto"*). Ambos os tópicos são integralmente atendidos pela **Tabela 4**.

**Tabela 4** — Síntese das ferramentas utilizadas e locais/etapas de aplicação no projeto (E1 a Fechamento)

| Ferramenta | Categoria | Etapas de Uso | Onde e Como Foi Utilizada no Projeto |
| :--- | :--- | :---: | :--- |
| **Git & GitHub** | Controle de Versão e Gestão | **E1, E2, E3, E4, E5, E6, E7, E8, Final** | Ramificações (*feature branches*), gestão de *issues*, *Pull Requests* com revisão por pares (*peer review*) e rastreabilidade individual de commits em todo o repositório. |
| **MkDocs Material** | Documentação Estática | **E1, E2, E3, E4, E5, E6, E7, E8, Final** | Compilação da Wiki em Markdown com navegação por abas, busca integrada, diagramas Mermaid e alternância de contraste (Claro, Escuro e Alto Contraste). |
| **GitHub Pages** | Hospedagem Web | **E1, E2, E3, E4, E5, E6, E7, E8, Final** | Publicação contínua e pública da documentação da disciplina em `interacao-humano-computador.github.io/2026.2-Grupo08`. |
| **Visual Studio Code** | Editor de Código / Markdown | **E1, E2, E3, E4, E5, E6, E7, E8, Final** | Redação dos artefatos Markdown, edição do `mkdocs.yml`, desenvolvimento do protótipo web da Tarefa 2 (`HTML5/CSS3/JS`) e validação local via `mkdocs serve` / `mkdocs build --strict`. |
| **HTML5 / CSS3 / Vanilla JS** | Desenvolvimento Web (Protótipo) | **E6, E7** | Construção do protótipo executável de alta fidelidade da **Tarefa 2 (`CF02`)** em [prototipo-tarefa2/index.html](../design-avaliacao-desenvolvimento/nivel-3/prototipo-tarefa2/index.html) (wizard 3 etapas, relógio 24h, mapa FGA e QR Code SVG). |
| **Claude Design (Anthropic)** | Prototipação de Alta Fidelidade | **E6, E7** | Concepção e renderização interativa dos protótipos de alta fidelidade em Dark Mode das **Tarefas 1 (`CF01`)** e **3 (`CF03`)**. |
| **Figma** | Design e Prototipação | **E1, E3, E4, E6** | Apoio visual no Guia de Estilo, composição de peças de interface, storyboards digitais e validação de tokens cromáticos WCAG. |
| **Miro & Mermaid.js** | Diagramação e Modelagem | **E2, E3, E4, E8** | Sessões de Brainstorming, fluxogramas, diagramas gráficos de HTA, CMN-GOMS/KLM, CTT e diagrama de arquitetura do catálogo de listas. |
| **Materiais Físicos (Papel A4, Canetas, Post-its)** | Prototipação de Baixa Fidelidade | **E4, E5, E6** | Desenho manual dos Storyboards (Nível 1) e construção das pranchas e peças móveis dos Protótipos de Papel das Tarefas 1, 2 e 3 (Nível 2). |
| **Discord & Google Meet** | Comunicação e Coleta Remota | **E1, E2, E3, E4, E5, E6, E7, E8, Final** | Reuniões deliberativas da equipe (Atas 1–8), gravação das apresentações das entregas, condução de entrevistas e inspeções cruzadas com os Grupos 07 e 01. |
| **OBS Studio** | Captura Audiovisual | **E4, E5, E6, E7, E8** | Gravação em alta definição (1080p) dos testes-piloto, sessões presenciais de testes de usabilidade e demonstrações de tela dos protótipos. |
| **YouTube (Modo Não Listado)** | Repositório Audiovisual | **E1, E2, E3, E4, E5, E6, E7, E8, Final** | Hospedagem segura e incorporação em *iframe* dos vídeos de apresentações, reuniões, testes-piloto, sessões de avaliação e heteroavaliações. |
| **Google Docs / Sheets** | Planejamento e Planilhas | **E1, E2, E5, E6, E7** | Elaboração do Heat Map de disponibilidade, matriz de decisão de sites, tabulação de tempos KLM, cálculo dos escores SUS/SEQ e controle de cronogramas. |
| **WhatsApp** | Comunicação Assíncrona | **E1, E2, E3, E4, E5, E6, E7, E8, Final** | Coordenação operacional diária, agendamento de gravações e recrutamento de voluntários para os testes empíricos. |
| **Google Gemini, Claude e ChatGPT/Codex** | IA Generativa (Apoio Supervisionado) | **E1, E2, E3, E4, E5, E6, E7, E8, Final** | Apoio supervisionado em formatação Markdown, diagramas Mermaid, cálculo de contraste WCAG, scripts de auditoria do repositório e revisão sintática (detalhado na **Tabela 9**). |

_Legenda de siglas: `E1–E8` (Entregas 1 a 8), `HTML5` (HyperText Markup Language 5), `CSS3` (Cascading Style Sheets 3), `JS` (JavaScript), `CF01–CF03` (Casos/Fluxos Funcionais 01 a 03), `FGA` (Faculdade do Gama), `SVG` (Scalable Vector Graphics), `QR Code` (Quick Response Code), `WCAG` (Web Content Accessibility Guidelines), `HTA` (Hierarchical Task Analysis), `CMN-GOMS` (Card, Moran & Newell — GOMS), `KLM` (Keystroke-Level Model), `CTT` (ConcurTaskTrees), `OBS` (Open Broadcaster Software) e `IA` (Inteligência Artificial)._  
_Fonte: Elaborada por Gustavo Antonio Rodrigues e Silva com base em Ferramentas do Projeto (Grupo 08) e Sales (2026), 2026._

---

## 7. Técnicas Utilizadas no Projeto por Integrante (Tópico 7)

A **Tabela 5** sintetiza todas as técnicas metodológicas de IHC e Engenharia de Software aplicadas ao longo do projeto, indicando nominalmente os integrantes do Grupo 08 que executaram cada técnica e os respectivos artefatos comprobatórios.

**Tabela 5** — Técnicas utilizadas na execução do projeto e integrantes responsáveis

| Fase / Categoria | Técnica Utilizada | Integrantes que Utilizaram a Técnica | Artefato(s) de Evidência |
| :--- | :--- | :--- | :--- |
| **Planejamento** | Matriz de Decisão Ponderada de Sites | [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant), [Vinicius Silva Araruna](https://github.com/ViniciusA05), [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) | [Sites Avaliados](../planejamento/sites-avaliados.md) / [Site Selecionado](../planejamento/site-selecionado.md) |
| **Elicitação** | Brainstorming Estruturado | [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev), [Vinicius Silva Araruna](https://github.com/ViniciusA05), [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant) | [Brainstorming](../analise-requisitos/brainstorming.md) |
| **Elicitação** | Análise Documental (Discourse / PNAD / Cetic.br) | [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev), [Vinicius Silva Araruna](https://github.com/ViniciusA05) | [Análise Documental](../analise-requisitos/analise-documental.md) |
| **Elicitação** | Entrevistas Semiestruturadas (com TCLE Oral) | [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant) (P1), [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) (P2) | [Entrevistas](../analise-requisitos/entrevistas.md) |
| **Requisitos** | Modelagem de Perfil de Usuário, Personas e Antipersona | [Vinicius Silva Araruna](https://github.com/ViniciusA05), [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant), [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) | [Perfil do Usuário](../analise-requisitos/perfil-usuario.md) / [Personas](../analise-requisitos/personas.md) |
| **Requisitos** | Modelagem de Cenários de Interação | [Vinicius Silva Araruna](https://github.com/ViniciusA05), [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant), [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) | [Cenários](../analise-requisitos/cenarios.md) |
| **Análise de Tarefas** | Análise Hierárquica de Tarefas (**HTA** — Gráfica e Tabular) | [Vinicius Silva Araruna](https://github.com/ViniciusA05) (T1), [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant) (T2), [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) (T3) | [Análise de Tarefas](../analise-requisitos/analise-tarefas.md) |
| **Análise de Tarefas** | Modelagem **CMN-GOMS** e **KLM** (Keystroke-Level Model) | [Vinicius Silva Araruna](https://github.com/ViniciusA05) (T1) | [Análise de Tarefas](../analise-requisitos/analise-tarefas.md) |
| **Análise de Tarefas** | Árvores de Tarefas Concorrentes (**CTT**) | [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant) (T2), [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) (T3) | [Análise de Tarefas](../analise-requisitos/analise-tarefas.md) |
| **Requisitos de UI** | Inspeção de Características, Princípios Gerais e Guia de Estilo (WCAG) | [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant), [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev), [Vinicius Silva Araruna](https://github.com/ViniciusA05) | [Plataforma](../analise-requisitos/caracteristicas-da-plataforma.md) / [Princípios](../analise-requisitos/principios-gerais-de-projeto.md) / [Guia de Estilo](../analise-requisitos/guia-de-estilo.md) |
| **Design Nível 1** | **Storyboard** (Conceitual e Avaliativo) | [Vinicius Silva Araruna](https://github.com/ViniciusA05) (T1), [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant) (T2), [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) (T3) | [Storyboards](../design-avaliacao-desenvolvimento/storyboards.md) / [SB T2](../design-avaliacao-desenvolvimento/nivel-1/storyboard/storyboard-eventos-presenciais.md) |
| **Avaliação** | **Framework DECIDE** e **Teste-Piloto** com Isolamento de Dados | [Vinicius Silva Araruna](https://github.com/ViniciusA05), [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant), [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) | [Plan. N1](../design-avaliacao-desenvolvimento/nivel-1/storyboard/planejamento-avaliacao.md) / [Plan. N2](../design-avaliacao-desenvolvimento/nivel-2/prototipo-papel/planejamento-avaliacao.md) / [Plan. N3](../design-avaliacao-desenvolvimento/nivel-3/planejamento-avaliacao.md) |
| **Design Nível 2** | **Prototipação em Papel** (Baixa Fidelidade com Peças Móveis) | [Vinicius Silva Araruna](https://github.com/ViniciusA05) (T1), [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant) (T2), [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) (T3) | [Papel T1](../design-avaliacao-desenvolvimento/nivel-2/prototipo-papel/prototipo-papel-tarefa1.md) / [Papel T2](../design-avaliacao-desenvolvimento/nivel-2/prototipo-papel/prototipo-papel-tarefa2.md) / [Papel T3](../design-avaliacao-desenvolvimento/nivel-2/prototipo-papel/prototipo-papel-tarefa3.md) |
| **Design Nível 3** | **Prototipação de Alta Fidelidade** e Testes de Usabilidade (*Think-Aloud*, **SUS**, **SEQ** e **Severidade de Nielsen**) | [Vinicius Silva Araruna](https://github.com/ViniciusA05) (T1), [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant) (T2), [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) (T3) | [Relato T1](../design-avaliacao-desenvolvimento/nivel-3/relato-resultados.md) / [Relato T2](../design-avaliacao-desenvolvimento/nivel-3/relato-resultados-tarefa2.md) / [Relato T3](../design-avaliacao-desenvolvimento/nivel-3/relato-resultados-tarefa3.md) |
| **Verificação** | **Inspeção Formal de Fagan (1976)** e Checklists Normativos (Autoavaliação e Heteroavaliação G07/G01) | [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant), [Vinicius Silva Araruna](https://github.com/ViniciusA05), [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) | [Hub do Grupo 08](../verificacao/grupo08/index.md) / [Auditoria 414 Itens](../verificacao/grupo08/auditoria-414-itens.md) / [16 Listas](../verificacao/listas/index.md) / [G07](../verificacao/grupo07/index.md) / [G01](../verificacao/grupo01/index.md) |

_Legenda de siglas: `PNAD` (Pesquisa Nacional por Amostra de Domicílios), `TCLE` (Termo de Consentimento Livre e Esclarecido), `HTA` (Hierarchical Task Analysis), `CMN-GOMS` (Card, Moran & Newell — Goals, Operators, Methods, and Selection Rules), `KLM` (Keystroke-Level Model), `CTT` (ConcurTaskTrees), `UI` (User Interface), `WCAG` (Web Content Accessibility Guidelines), `SB` (Storyboard), `DECIDE` (Determine, Explore, Choose, Identify, Decide, Evaluate), `N1–N3` (Níveis 1 a 3 de Mayhew), `SUS` (System Usability Scale), `SEQ` (Single Ease Question) e `CF01–CF03` (Casos/Fluxos Funcionais 01 a 03)._  
_Fonte: Elaborada por Gustavo Antonio Rodrigues e Silva com base nos artefatos produzidos pelo Grupo 08, 2026._

---

## 8. Artefatos e Atividades Realizados por Integrante — Modelo Tabela 1 (Tópico 8)

Em atendimento direto ao **Tópico 8** e ao modelo da **Tabela 1 — Atividades desenvolvidas por estudante no grupo no projeto** (*Sales, 2026, p. 7*), a **Tabela 6** contabiliza, por etapa (**Etapas 1 a 8 e Etapa Final**) e por categoria de artefato, os documentos **criados/elaborados** (com hiperlinks diretos) e **revisados** por cada integrante, extraídos de forma auditável dos Históricos de Versão reais dos 119 arquivos Markdown do repositório.

> **Nota Metodológica da Contagem:** Documentos coautorados em diferentes versões (como `perfil-usuario.md`, `personas.md`, `analise-tarefas.md` e páginas de entrega) são contabilizados para cada integrante que figura formalmente na coluna `Autor(es)` ou `Revisor(es)` do Histórico de Versão, preservando o crédito histórico dos egressos da Etapa 1 (*Jonathan Lourenço Carpaneda* e *Pedro Paulo Almeida Araujo*).

**Tabela 6** — Atividades e documentos desenvolvidos e revisados por estudante no Grupo 08 (Etapas 1 a 8 e Etapa Final — Modelo Tabela 1 do Plano de Ensino)

| Etapa | Categoria de Artefato | [Edvaldo Soares](https://github.com/PajeMurici-dev) | [Gustavo Antonio](https://github.com/gus-ant) | [Vinicius Araruna](https://github.com/ViniciusA05) | [Jonathan](https://github.com/Jonathan-Carpaneda) / [Pedro](https://github.com/Pedrop06) *(E1)* |
| :---: | :--- | :---: | :---: | :---: | :---: |
| **Etapa 1** | Página Inicial e Equipe | 0 | **2** ([index](../index.md), [equipe](../planejamento/equipe.md)) | **2** ([index](../index.md), [equipe](../planejamento/equipe.md)) | **2** ([index](../index.md), [equipe](../planejamento/equipe.md)) |
| **Etapa 1** | Sites Avaliados e Site Selecionado | [1](../planejamento/site-selecionado.md) | **2** ([sites-avaliados](../planejamento/sites-avaliados.md), [site-selecionado](../planejamento/site-selecionado.md)) | **2** ([sites-avaliados](../planejamento/sites-avaliados.md), [site-selecionado](../planejamento/site-selecionado.md)) | [1](../planejamento/site-selecionado.md) |
| **Etapa 1** | Ferramentas e Processo de Design | 0 | **2** ([ferramentas](../planejamento/ferramentas.md), [processo-de-design](../planejamento/processo-de-design.md)) | **2** ([ferramentas](../planejamento/ferramentas.md), [processo-de-design](../planejamento/processo-de-design.md)) | [1](../planejamento/ferramentas.md) |
| **Etapa 1** | Cronogramas, Heat Map e Atribuições | 0 | **3** ([plan.](../planejamento/cronograma-planejado.md), [exec.](../planejamento/cronograma-executado.md), [heatmap](../planejamento/heatmap.md)) | **2** ([plan.](../planejamento/cronograma-planejado.md), [exec.](../planejamento/cronograma-executado.md)) | **4** ([atribuições](../planejamento/quadro-de-atribuicoes.md)) |
| **Etapa 1** | Atas (1 e 2) e Entrega 1 | 0 | **3** ([ata1](../atas/ata1.md), [ata2](../atas/ata2.md), [entrega1](entrega1.md)) | 0 | [1](../atas/ata1.md) |
| **Etapa 1** | **Total de documentos criados/elaborados** | **1** | **12** | **8** | **9** |
| **Etapa 1** | **Total de documentos revisados** | **7** | **7** | **8** | **12** |
| **Etapa 2** | Metodologia e Elicitação (Brainstorming, Documental, Entrevistas) | [1](../analise-requisitos/entrevistas.md) | [1](../analise-requisitos/entrevistas.md) | **3** ([metodologia](../analise-requisitos/metodologia.md), [brainstorming](../analise-requisitos/brainstorming.md), [documental](../analise-requisitos/analise-documental.md)) | — |
| **Etapa 2** | Aspectos Éticos e TCLE | [1](../analise-requisitos/aspectos-eticos.md) | 0 | [1](../analise-requisitos/aspectos-eticos.md) | — |
| **Etapa 2** | Perfil de Usuário, Personas e Cenários | **3** ([perfil](../analise-requisitos/perfil-usuario.md), [personas](../analise-requisitos/personas.md), [cenários](../analise-requisitos/cenarios.md)) | **3** ([perfil](../analise-requisitos/perfil-usuario.md), [personas](../analise-requisitos/personas.md), [cenários](../analise-requisitos/cenarios.md)) | **3** ([perfil](../analise-requisitos/perfil-usuario.md), [personas](../analise-requisitos/personas.md), [cenários](../analise-requisitos/cenarios.md)) | — |
| **Etapa 2** | Análise de Tarefas (HTA, GOMS/KLM, CTT) e Conteúdo | **2** ([tarefas](../analise-requisitos/analise-tarefas.md), [conteúdo](../analise-requisitos/conteudo-disciplina.md)) | **2** ([tarefas](../analise-requisitos/analise-tarefas.md), [conteúdo](../analise-requisitos/conteudo-disciplina.md)) | **2** ([tarefas](../analise-requisitos/analise-tarefas.md), [conteúdo](../analise-requisitos/conteudo-disciplina.md)) | — |
| **Etapa 2** | Atas (3 e 4), Entrega 2 e Verificação Grupo -1 (G07) | 0 | **2** ([entrega2](entrega2.md), [G07 E2](../verificacao/grupo07/etapa2.md)) | **4** ([ata3](../atas/ata3.md), [ata4](../atas/ata4.md), [E2](entrega2.md), [G07](../verificacao/grupo07/etapa2.md)) | — |
| **Etapa 2** | **Total de documentos criados/elaborados** | **7** | **8** | **13** | **—** |
| **Etapa 2** | **Total de documentos revisados** | **11** | **10** | **8** | **—** |
| **Etapa 3** | Características da Plataforma | [1](../analise-requisitos/caracteristicas-da-plataforma.md) | [1](../analise-requisitos/caracteristicas-da-plataforma.md) | 0 | — |
| **Etapa 3** | Princípios Gerais de Projeto | [1](../analise-requisitos/principios-gerais-de-projeto.md) | [1](../analise-requisitos/principios-gerais-de-projeto.md) | [1](../analise-requisitos/principios-gerais-de-projeto.md) | — |
| **Etapa 3** | Metas de Usabilidade e UX | 0 | 0 | [1](../analise-requisitos/metas-de-usabilidade.md) | — |
| **Etapa 3** | Guia de Estilo | [1](../analise-requisitos/guia-de-estilo.md) | [1](../analise-requisitos/guia-de-estilo.md) | 0 | — |
| **Etapa 3** | Ata 5, Entrega 3 e Verificação Grupo +1 (G01) | [1](../verificacao/grupo01/etapa3.md) | **3** ([ata5](../atas/ata5.md), [entrega3](entrega3.md), [G01 E3](../verificacao/grupo01/etapa3.md)) | **2** ([entrega3](entrega3.md), [G01 E3](../verificacao/grupo01/etapa3.md)) | — |
| **Etapa 3** | **Total de documentos criados/elaborados** | **4** | **6** | **4** | **—** |
| **Etapa 3** | **Total de documentos revisados** | **3** | **6** | **6** | **—** |
| **Etapa 4** | Planejamento da Avaliação e Relato — Storyboard | **2** ([relato](../design-avaliacao-desenvolvimento/nivel-1/storyboard/planejamento-relato-resultados.md), [storyboards](../design-avaliacao-desenvolvimento/storyboards.md)) | **3** ([plan.](../design-avaliacao-desenvolvimento/nivel-1/storyboard/planejamento-avaliacao.md), [relato](../design-avaliacao-desenvolvimento/nivel-1/storyboard/planejamento-relato-resultados.md), [SBs](../design-avaliacao-desenvolvimento/storyboards.md)) | **3** ([plan.](../design-avaliacao-desenvolvimento/nivel-1/storyboard/planejamento-avaliacao.md), [relato](../design-avaliacao-desenvolvimento/nivel-1/storyboard/planejamento-relato-resultados.md), [SBs](../design-avaliacao-desenvolvimento/storyboards.md)) | — |
| **Etapa 4** | Planejamento da Avaliação e Relato — Análise de Tarefas | **2** ([relato](../design-avaliacao-desenvolvimento/nivel-1/analise-tarefas/planejamento-relato-resultados.md), [preliminar](../design-avaliacao-desenvolvimento/planejamento-relato-tarefas.md)) | **2** ([plan.](../design-avaliacao-desenvolvimento/nivel-1/analise-tarefas/planejamento-avaliacao.md), [relato](../design-avaliacao-desenvolvimento/nivel-1/analise-tarefas/planejamento-relato-resultados.md)) | **2** ([plan.](../design-avaliacao-desenvolvimento/nivel-1/analise-tarefas/planejamento-avaliacao.md), [relato](../design-avaliacao-desenvolvimento/nivel-1/analise-tarefas/planejamento-relato-resultados.md)) | — |
| **Etapa 4** | Questões Práticas, Teste-Piloto N1 e Observação | **2** ([práticas](../design-avaliacao-desenvolvimento/nivel-1/questoes-praticas-cronograma.md), [piloto](../design-avaliacao-desenvolvimento/nivel-1/teste-piloto.md)) | **2** ([práticas](../design-avaliacao-desenvolvimento/nivel-1/questoes-praticas-cronograma.md), [piloto](../design-avaliacao-desenvolvimento/nivel-1/teste-piloto.md)) | **2** ([práticas](../design-avaliacao-desenvolvimento/nivel-1/questoes-praticas-cronograma.md), [piloto](../design-avaliacao-desenvolvimento/nivel-1/teste-piloto.md)) | — |
| **Etapa 4** | Itens Teóricos (Storyboard e Métodos de Avaliação) | [1](../design-avaliacao-desenvolvimento/item-teorico-metodos-avaliacao.md) | **2** ([índice](../conteudo-teorico/index.md), [storyboard](../conteudo-teorico/item-teorico-storyboard.md)) | **2** ([índice](../conteudo-teorico/index.md), [métodos](../design-avaliacao-desenvolvimento/item-teorico-metodos-avaliacao.md)) | — |
| **Etapa 4** | Ata 6, Entrega 4 e Verificação Grupo -1 (G07) | [1](entrega4.md) | **2** ([entrega4](entrega4.md), [G07 E4](../verificacao/grupo07/etapa4.md)) | **3** ([ata6](../atas/ata6.md), [entrega4](entrega4.md), [G07 E4](../verificacao/grupo07/etapa4.md)) | — |
| **Etapa 4** | **Total de documentos criados/elaborados** | **8** | **11** | **12** | **—** |
| **Etapa 4** | **Total de documentos revisados** | **9** | **11** | **12** | **—** |
| **Etapa 5** | Storyboards Individuais e Relato dos Resultados (Nível 1) | 0 | [1](../design-avaliacao-desenvolvimento/nivel-1/storyboard/storyboard-eventos-presenciais.md) | **2** ([SB T1](../design-avaliacao-desenvolvimento/nivel-1/storyboard/storyboard-topico-markdown.md), [relato](../design-avaliacao-desenvolvimento/nivel-1/storyboard/relato-resultados.md)) | — |
| **Etapa 5** | Relato dos Resultados — Análise de Tarefas (Nível 1) | 0 | 0 | [1](../design-avaliacao-desenvolvimento/nivel-1/analise-tarefas/relato-resultados.md) | — |
| **Etapa 5** | Planejamento da Avaliação, Relato e Piloto — Protótipo de Papel (N2) | [1](../design-avaliacao-desenvolvimento/nivel-2/prototipo-papel/planejamento-avaliacao-agendamento.md) | **3** ([plan.](../design-avaliacao-desenvolvimento/nivel-2/prototipo-papel/planejamento-avaliacao.md), [relato](../design-avaliacao-desenvolvimento/nivel-2/prototipo-papel/planejamento-relato-resultados.md), [piloto](../design-avaliacao-desenvolvimento/nivel-2/prototipo-papel/teste-piloto.md)) | **3** ([plan.](../design-avaliacao-desenvolvimento/nivel-2/prototipo-papel/planejamento-avaliacao.md), [relato](../design-avaliacao-desenvolvimento/nivel-2/prototipo-papel/planejamento-relato-resultados.md), [piloto](../design-avaliacao-desenvolvimento/nivel-2/prototipo-papel/teste-piloto.md)) | — |
| **Etapa 5** | Ata 7, Entrega 5 e Verificação Grupo +1 (G01) | [1](../verificacao/grupo01/etapa5.md) | **3** ([ata7](../atas/ata7.md), [entrega5](entrega5.md), [G01 E5](../verificacao/grupo01/etapa5.md)) | **2** ([entrega5](entrega5.md), [G01 E5](../verificacao/grupo01/etapa5.md)) | — |
| **Etapa 5** | **Total de documentos criados/elaborados** | **2** | **7** | **8** | **—** |
| **Etapa 5** | **Total de documentos revisados** | **7** | **8** | **7** | **—** |
| **Etapa 6** | Bancadas e Peças Físicas — Protótipo de Papel (T1 e T2) | 0 | [1](../design-avaliacao-desenvolvimento/nivel-2/prototipo-papel/prototipo-papel-tarefa2.md) | [1](../design-avaliacao-desenvolvimento/nivel-2/prototipo-papel/prototipo-papel-tarefa1.md) | — |
| **Etapa 6** | Relatos dos Resultados — Protótipo de Papel (T1, T2 e T3) | [1](../design-avaliacao-desenvolvimento/nivel-2/prototipo-papel/relato-resultados-agendamento.md) | [1](../design-avaliacao-desenvolvimento/nivel-2/prototipo-papel/relato-resultados-tarefa2.md) | [1](../design-avaliacao-desenvolvimento/nivel-2/prototipo-papel/relato-resultados.md) | — |
| **Etapa 6** | Hub e Planejamento da Avaliação/Relato — Alta Fidelidade (N3) | [1](../design-avaliacao-desenvolvimento/nivel-3/index.md) | **3** ([hub](../design-avaliacao-desenvolvimento/nivel-3/index.md), [plan.](../design-avaliacao-desenvolvimento/nivel-3/planejamento-avaliacao.md), [relato](../design-avaliacao-desenvolvimento/nivel-3/planejamento-relato-resultados.md)) | **3** ([hub](../design-avaliacao-desenvolvimento/nivel-3/index.md), [plan.](../design-avaliacao-desenvolvimento/nivel-3/planejamento-avaliacao.md), [relato](../design-avaliacao-desenvolvimento/nivel-3/planejamento-relato-resultados.md)) | — |
| **Etapa 6** | Entrega 6 e Verificação Grupo -1 (G07) | [1](../verificacao/grupo07/etapa6.md) | [1](../verificacao/grupo07/etapa6.md) | **2** ([entrega6](entrega6.md), [G07 E6](../verificacao/grupo07/etapa6.md)) | — |
| **Etapa 6** | **Total de documentos criados/elaborados** | **3** | **6** | **7** | **—** |
| **Etapa 6** | **Total de documentos revisados** | **9** | **7** | **7** | **—** |
| **Etapa 7** | Protótipos de Alta Fidelidade (T1, T2 Web App e T3) | [1](../design-avaliacao-desenvolvimento/nivel-3/prototipo-alta-fidelidade-tarefa3.md) | [1](../design-avaliacao-desenvolvimento/nivel-3/prototipo-alta-fidelidade-tarefa2.md) | [1](../design-avaliacao-desenvolvimento/nivel-3/prototipo-alta-fidelidade.md) | — |
| **Etapa 7** | Teste-Piloto e Relatos de Alta Fidelidade (T1, T2 e T3) | [1](../design-avaliacao-desenvolvimento/nivel-3/relato-resultados-tarefa3.md) | [1](../design-avaliacao-desenvolvimento/nivel-3/relato-resultados-tarefa2.md) | **2** ([piloto](../design-avaliacao-desenvolvimento/nivel-3/teste-piloto.md), [relato](../design-avaliacao-desenvolvimento/nivel-3/relato-resultados.md)) | — |
| **Etapa 7** | Entrega 7 e Verificação Grupo +1 (G01) | **2** ([entrega7](entrega7.md), [G01 E7](../verificacao/grupo01/etapa7.md)) | **2** ([entrega7](entrega7.md), [G01 E7](../verificacao/grupo01/etapa7.md)) | **2** ([entrega7](entrega7.md), [G01 E7](../verificacao/grupo01/etapa7.md)) | — |
| **Etapa 7** | **Total de documentos criados/elaborados** | **4** | **4** | **5** | **—** |
| **Etapa 7** | **Total de documentos revisados** | **5** | **6** | **6** | **—** |
| **Etapa 8** | Hubs de Verificação, Checklists e Autoavaliação (Grupo 08) | **3** ([G08](../verificacao/grupo08/index.md), [G07](../verificacao/grupo07/index.md), [G01](../verificacao/grupo01/index.md)) | **5** ([verificação](../verificacao/index.md)) | **5** ([verificação](../verificacao/index.md)) | — |
| **Etapa 8** | Catálogo de 16 Listas de Verificação por Artefato | [1](../verificacao/listas/15-fundamentos-vv-fagan.md) | **9** ([catálogo](../verificacao/listas/index.md)) | **16** ([catálogo](../verificacao/listas/index.md)) | — |
| **Etapa 8** | Ata 8, Índice de Atas e Entrega 8 | 0 | **3** ([ata8](../atas/ata8.md), [atas](../atas/index.md), [entrega8](entrega8.md)) | **2** ([atas](../atas/index.md), [entrega8](entrega8.md)) | — |
| **Etapa 8** | **Total de documentos criados/elaborados** | **4** | **17** | **23** | **—** |
| **Etapa 8** | **Total de documentos revisados** | **24** | **22** | **17** | **—** |
| **Etapa Final** | Consolidação dos 14 Tópicos (Site, Ciclo, Recursos, Execução, Resultados, Ferramentas, Técnicas, Artefatos, Avaliações, Verificação, Vídeos, Facilidades/Dificuldades e IA) | 0 | **1** ([entrega-final](entrega-final.md)) | **1** ([entrega-final](entrega-final.md)) | — |
| **Etapa Final** | Hubs de Seção (`index.md` — Lista 00: Planejamento, Requisitos, Design, Nível 1 e Nível 2) | 0 | 0 | **5** ([plan.](../planejamento/index.md), [req.](../analise-requisitos/index.md), [design](../design-avaliacao-desenvolvimento/index.md), [N1](../design-avaliacao-desenvolvimento/nivel-1/index.md), [N2](../design-avaliacao-desenvolvimento/nivel-2/index.md)) | — |
| **Etapa Final** | **Total de documentos criados/elaborados** | **0** | **1** | **6** | **—** |
| **Etapa Final** | **Total de documentos revisados** | **1** | **1** | **1** | **—** |
| **TOTAL** | **Total Geral de Documentos Criados/Elaborados (E1–Final)** | **33** | **72** | **86** | **12** |
| **TOTAL** | **Total Geral de Documentos Revisados (E1–Final)** | **76** | **78** | **72** | **18** |

_Legenda de siglas: `E1–E8` (Entregas 1 a 8), `HTA` (Hierarchical Task Analysis), `GOMS` (Goals, Operators, Methods, and Selection Rules), `KLM` (Keystroke-Level Model), `CTT` (ConcurTaskTrees), `TCLE` (Termo de Consentimento Livre e Esclarecido), `N1–N3` (Níveis 1 a 3 de Mayhew) e `SB` (Storyboard)._  
_Fonte: Elaborada por Gustavo Antonio Rodrigues e Silva e atualizada por Vinicius Silva Araruna mediante auditoria dos Históricos de Versão dos 119 arquivos Markdown do repositório, 2026._

---

## 9. Avaliações dos Protótipos: Entrevistadores, Participantes e Resultados (Tópico 9)

A **Tabela 7** consolida todas as avaliações empíricas realizadas com participantes humanos nos três níveis de prototipação do Ciclo de Mayhew (Storyboard/Tarefas, Protótipo de Papel e Protótipo de Alta Fidelidade), detalhando os entrevistadores/avaliadores, o número de participantes (teste-piloto + amostra válida) e os integrantes do grupo que participaram da condução e consolidação.

**Tabela 7** — Síntese das avaliações de protótipos com entrevistadores, número de participantes e membros do grupo

| Nível / Artefato Avaliado | Tarefa | Entrevistador(es) / Avaliador(es) | Nº de Participantes | Integrantes do Grupo Participantes | Principais Métricas / Achados | Relato Completo |
| :--- | :---: | :--- | :---: | :--- | :--- | :---: |
| **Nível 1 — Storyboard** | T1, T2 e T3 | Vinicius Silva Araruna (T1), Gustavo Antonio Rodrigues e Silva (T2), Edvaldo Soares Brasileiro Filho (T3) | 1 Piloto + 3 Voluntários (1 por tarefa) | Vinicius Silva Araruna, Gustavo Antonio Rodrigues e Silva, Edvaldo Soares Brasileiro Filho | Validação da coerência narrativa dos fluxos conceituais e ajustes de fluxo antes do papel. | [Relato Storyboard](../design-avaliacao-desenvolvimento/nivel-1/storyboard/relato-resultados.md) |
| **Nível 1 — Análise de Tarefas** | T1, T2 e T3 | Vinicius Silva Araruna (T1), Gustavo Antonio Rodrigues e Silva (T2), Edvaldo Soares Brasileiro Filho (T3) | 1 Piloto + 3 Voluntários (1 por tarefa) | Vinicius Silva Araruna, Gustavo Antonio Rodrigues e Silva, Edvaldo Soares Brasileiro Filho | Verificação da ordem sequencial das subtarefas HTA/GOMS/CTT com usuários reais. | [Relato Tarefas](../design-avaliacao-desenvolvimento/nivel-1/analise-tarefas/relato-resultados.md) |
| **Nível 2 — Protótipo de Papel** | **T1 (`CF01`)** | Vinicius Silva Araruna | 1 Piloto + **3 Voluntários** (`P1`, `P2`, `P3`) | Vinicius Silva Araruna (condução), Gustavo Antonio Rodrigues e Silva e Edvaldo Soares Brasileiro Filho (revisão) | 5 problemas catalogados (`PROB-PP-01` a `05`) que guiaram o reprojeto no Claude Design. | [Relato Papel T1](../design-avaliacao-desenvolvimento/nivel-2/prototipo-papel/relato-resultados.md) |
| **Nível 2 — Protótipo de Papel** | **T2 (`CF02`)** | Gustavo Antonio Rodrigues e Silva | 1 Piloto + **2 Voluntários** (`P1`, `P2`) | Gustavo Antonio Rodrigues e Silva (condução), Vinicius Silva Araruna e Edvaldo Soares Brasileiro Filho (revisão) | Validação das 3 pranchas A4 + 3 peças móveis (mapa, horário, lotação) e refinamento do wizard. | [Relato Papel T2](../design-avaliacao-desenvolvimento/nivel-2/prototipo-papel/relato-resultados-tarefa2.md) |
| **Nível 2 — Protótipo de Papel** | **T3 (`CF03`)** | Edvaldo Soares Brasileiro Filho | 1 Piloto + **3 Voluntários** (`G.C`, `L.P.A`, `O.M.T.P`) | Edvaldo Soares Brasileiro Filho (condução), Vinicius Silva Araruna e Gustavo Antonio Rodrigues e Silva (revisão) | Validação do fluxo de grade de horários, reserva e lembrete; melhorias de contraste e rótulos. | [Relato Papel T3](../design-avaliacao-desenvolvimento/nivel-2/prototipo-papel/relato-resultados-agendamento.md) |
| **Nível 3 — Alta Fidelidade** | **T1 (`CF01`)** | Vinicius Silva Araruna | 1 Piloto (`r7vN1XWerE4`) + **3 Voluntários** (`P1`, `P2`, `P3`) | Vinicius Silva Araruna (condução), Gustavo Antonio Rodrigues e Silva e Edvaldo Soares Brasileiro Filho (revisão) | Tempo médio **`91,3 s`** vs. `135,3 s` KLM (**-32,5%**); **SUS `82,5`** (Grau A). | [Relato AF T1](../design-avaliacao-desenvolvimento/nivel-3/relato-resultados.md) |
| **Nível 3 — Alta Fidelidade** | **T2 (`CF02`)** | Gustavo Antonio Rodrigues e Silva | 1 Piloto (`SzvR4D9lKaw`) + **3 Voluntários** (`P1`, `P2`, `P3`) | Gustavo Antonio Rodrigues e Silva (condução), Vinicius Silva Araruna e Edvaldo Soares Brasileiro Filho (revisão) | 100% de conclusão no Web App HTML5/CSS3/JS; **SUS `90,8`** (Grau A — Excelente). | [Relato AF T2](../design-avaliacao-desenvolvimento/nivel-3/relato-resultados-tarefa2.md) |
| **Nível 3 — Alta Fidelidade** | **T3 (`CF03`)** | Edvaldo Soares Brasileiro Filho | 1 Piloto (`vgwUwZrKFH0`) + **3 Voluntários** (`P1`, `P2`, `P3`) | Edvaldo Soares Brasileiro Filho (condução), Vinicius Silva Araruna e Gustavo Antonio Rodrigues e Silva (revisão) | Tempo médio **`45,0 s`**; **SUS `87,5`** (Grau A); ajuste tipográfico (`PROB-AF3-01`). | [Relato AF T3](../design-avaliacao-desenvolvimento/nivel-3/relato-resultados-tarefa3.md) |

_Legenda de siglas: `CF01–CF03` (Casos/Fluxos Funcionais 01 a 03), `HTA` (Hierarchical Task Analysis), `GOMS` (Goals, Operators, Methods, and Selection Rules), `CTT` (ConcurTaskTrees), `KLM` (Keystroke-Level Model), `SUS` (System Usability Scale), `HTML5` (HyperText Markup Language 5), `CSS3` (Cascading Style Sheets 3), `JS` (JavaScript) e `AF` (Alta Fidelidade)._  
_Fonte: Elaborada por Gustavo Antonio Rodrigues e Silva com base nos relatos empíricos de Nível 1, Nível 2 e Nível 3 do Grupo 08, 2026._

---

## 10. Síntese dos Vídeos de Apresentações, Reuniões e Verificações (Tópicos 10 e 12)

Em atendimento aos **Tópicos 10 e 12** (*Sales, 2026, p. 7*), as **Tabelas 8A e 8B** reúnem todos os registros audiovisuais das apresentações de etapa, reuniões deliberativas e verificações cruzadas (Grupo 07 e Grupo 01), com os nomes completos dos integrantes participantes.

### 10.1 Vídeos das Apresentações de Cada Etapa (Tópico 12)

!!! success "Apresentação Executiva do Projeto Final (YouTube — Não Listado)"
    As gravações oficiais da **Apresentação Final do Projeto (14 Tópicos)** estão disponíveis em modo Não Listado no YouTube:
    - **Apresentação Geral e Tarefa 1 (`VSA`):** [Assistir à Apresentação Final (`ssg8IN7LhFw`)](https://youtu.be/ssg8IN7LhFw);
    - **Apresentação Final / Tarefa 3 (`CF03` — `ESB`):** [Assistir à Apresentação da Tarefa 3 (`kOaBjrJ4Lrg`)](https://youtu.be/kOaBjrJ4Lrg).

**Tabela 8A** — Síntese dos vídeos das apresentações de cada etapa (YouTube — Modo Não Listado)

| Etapa | Apresentação | Integrantes Participantes na Gravação | Status | Link de Acesso |
| :---: | :--- | :--- | :---: | :--- |
| **Etapa 1** | Apresentação da Etapa 1 (Planejamento) | Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva, Jonathan Lourenço Carpaneda, Pedro Paulo Almeida Araujo, Vinicius Silva Araruna | ✅ Publicado | [Entrega 1](entrega1.md) / [YouTube (`e9UGmkfeYXU`)](https://www.youtube.com/watch?v=e9UGmkfeYXU) |
| **Etapa 2** | Apresentação da Etapa 2 (Perfil, Ética e Tarefas) | Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva, Vinicius Silva Araruna | ✅ Publicado | [YouTube (`wyh15MvU-3c`)](https://youtu.be/wyh15MvU-3c) — [Entrega 2](entrega2.md) |
| **Etapa 3** | Apresentação da Etapa 3 (Princípios, Metas e Estilo) | Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva, Vinicius Silva Araruna | ✅ Publicado | [YouTube (`MIRdtPGGHmM`)](https://youtu.be/MIRdtPGGHmM) — [Entrega 3](entrega3.md) |
| **Etapa 4** | Apresentação da Etapa 4 (Planejamento Nível 1) | Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva, Vinicius Silva Araruna | ✅ Publicado | [YouTube (`0kXHOEfO6cc`)](https://youtu.be/0kXHOEfO6cc) — [Entrega 4](entrega4.md) |
| **Etapa 5** | Apresentação Oficial + Complemento da Etapa 5 | Gustavo Antonio Rodrigues e Silva, Edvaldo Soares Brasileiro Filho | ✅ Publicado | [Oficial (`KO4E0UjvhOw`)](https://youtu.be/KO4E0UjvhOw) \| [Compl. (`cRSrm-Zc2no`)](https://youtu.be/cRSrm-Zc2no) |
| **Etapa 6** | Apresentação da Etapa 6 (Papel e Plan. Nível 3) | Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva, Vinicius Silva Araruna | ✅ Publicado | [YouTube (`5JwaiFc_dxs`)](https://youtu.be/5JwaiFc_dxs) — [Entrega 6](entrega6.md) |
| **Etapa 7** | Apresentações da Etapa 7 (Alta Fidelidade T1 e T2) | Vinicius Silva Araruna (T1), Gustavo Antonio Rodrigues e Silva (T2), Edvaldo Soares Brasileiro Filho (PDF/T3) | ✅ Publicado | [T1 (`kZtajVn5fIQ`)](https://youtu.be/kZtajVn5fIQ) \| [T2 (`5bei648S9VE`)](https://youtu.be/5bei648S9VE) |
| **Etapa 8** | Apresentação e Inspeções da Etapa 8 (Fase 4 Fagan — G08, G07 e G01) | Vinicius Silva Araruna (Fase 4 G08/G07/G01 e Verificação G01); Gustavo Antonio Rodrigues e Silva (Fase 4 T2 G08/G07/G01 — `#176`); Edvaldo Soares Brasileiro Filho (Fase 4 T3 G08/G07/G01 — `#178`) | ✅ Publicado | G08: [VSA (`bTO_ZKRyQnY`)](https://youtu.be/bTO_ZKRyQnY) · [GAR (`UOpPxWvsHzg`)](https://www.youtube.com/watch?v=UOpPxWvsHzg) · [ESB (`fhSPEVU0mYI`)](https://youtu.be/fhSPEVU0mYI) \| G07: [VSA (`bZ7z7KnKq4E`)](https://youtu.be/bZ7z7KnKq4E) · [GAR (`GcnM8DCuij4`)](https://youtu.be/GcnM8DCuij4) · [ESB (`fPrKip7Ow2s`)](https://youtu.be/fPrKip7Ow2s) \| G01: [VSA (`AnF4fOPFRJw`)](https://youtu.be/AnF4fOPFRJw) · [GAR (`1xgC2paaYSE`)](https://youtu.be/1xgC2paaYSE) · [ESB (`A43-3t5ugoc`)](https://youtu.be/A43-3t5ugoc) \| [Verif. G01 (`SqrczfjgLPU`)](https://youtu.be/SqrczfjgLPU) — [Entrega 8](entrega8.md) |
| **Final** | Apresentação Executiva do Projeto Final (20–30 min) | Vinicius Silva Araruna (Geral / T1); Edvaldo Soares Brasileiro Filho (Entrega Final / T3 `CF03`) | ✅ Publicado | [VSA (`ssg8IN7LhFw`)](https://youtu.be/ssg8IN7LhFw) \| [ESB (`kOaBjrJ4Lrg`)](https://youtu.be/kOaBjrJ4Lrg) |

_Legenda de siglas: `PDF` (Portable Document Format), `VSA` (Vinicius Silva Araruna), `GAR` (Gustavo Antonio Rodrigues e Silva), `ESB` (Edvaldo Soares Brasileiro Filho) e `CF03` (Caso/Fluxo Funcional 03)._  
_Fonte: Elaborada por Gustavo Antonio Rodrigues e Silva com base nos registros das páginas de entrega do Grupo 08, 2026._

### 10.2 Vídeos das Reuniões (Atas) e Verificações / Heteroavaliações (Tópico 10)

**Tabela 8B** — Síntese dos registros de reuniões e inspeções/verificações (Grupo 08, Grupo 07 e Grupo 01)

| Categoria | Objeto Audiovisual / Registro | Integrantes Participantes | Status | Link / Evidência |
| :--- | :--- | :--- | :---: | :--- |
| **Reuniões (Atas)** | Reunião 1 (Planejamento E1) e Reunião 4 (Reestruturação) | Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva, Jonathan Lourenço Carpaneda, Pedro Paulo Almeida Araujo, Vinicius Silva Araruna (Ata 1) / Vinicius Silva Araruna, Gustavo Antonio Rodrigues e Silva e Edvaldo Soares Brasileiro Filho (Ata 4) | ✅ Publicado | [Ata 1 (`e9UGmkfeYXU`)](https://www.youtube.com/watch?v=e9UGmkfeYXU) \| [Ata 4 (`OANTQ0KYoYk`)](https://youtu.be/OANTQ0KYoYk) |
| **Reuniões (Atas)** | Atas 2, 3, 5, 6, 7 e 8 (Reuniões de Trabalho / Inspeção) | Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva, Vinicius Silva Araruna | ✅ Registrado | Documentadas em [Índice de Atas](../atas/index.md) e [Ata 6 (`f6q9lgPUmVA`)](https://youtu.be/f6q9lgPUmVA) |
| **Verificação Grupo -1** | Inspeções das Etapas 2, 4, 6 e 8 do **Grupo 07 (PCI Concursos)** | Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva, Vinicius Silva Araruna | ✅ Publicado | [Hub G07](../verificacao/grupo07/index.md) \| [E2](../verificacao/grupo07/etapa2.md) \| [E4](../verificacao/grupo07/etapa4.md) \| [E6](../verificacao/grupo07/etapa6.md) \| [E8 VSA (`bZ7z7KnKq4E`)](https://youtu.be/bZ7z7KnKq4E) \| [E8 GAR (`GcnM8DCuij4`)](https://youtu.be/GcnM8DCuij4) \| [E8 ESB (`fPrKip7Ow2s`)](https://youtu.be/fPrKip7Ow2s) |
| **Verificação Grupo +1** | Inspeções das Etapas 3, 5, 7 e 8 do **Grupo 01 (Microsoft Teams)** | Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva, Vinicius Silva Araruna | ✅ Publicado | [Hub G01](../verificacao/grupo01/index.md) \| [E3](../verificacao/grupo01/etapa3.md) \| [E5](../verificacao/grupo01/etapa5.md) \| [E7](../verificacao/grupo01/etapa7.md) \| [E8 VSA (`AnF4fOPFRJw`)](https://youtu.be/AnF4fOPFRJw) \| [E8 GAR (`1xgC2paaYSE`)](https://youtu.be/1xgC2paaYSE) \| [E8 ESB (`A43-3t5ugoc`)](https://youtu.be/A43-3t5ugoc) \| [Verif. E8 (`SqrczfjgLPU`)](https://youtu.be/SqrczfjgLPU) |
| **Autoavaliação** | Verificação Global do Grupo 08 (Fagan — 134 critérios + 16 Listas / 414 itens / 325 recortes) | Gustavo Antonio Rodrigues e Silva, Vinicius Silva Araruna, Edvaldo Soares Brasileiro Filho | ✅ Publicado | [Hub do Grupo 08](../verificacao/grupo08/index.md) \| [Auditoria Global (414 Itens)](../verificacao/grupo08/auditoria-414-itens.md) \| [Catálogo 16 Listas](../verificacao/listas/index.md) \| [Vídeo VSA (`bTO_ZKRyQnY`)](https://youtu.be/bTO_ZKRyQnY) \| [Vídeo GAR (`UOpPxWvsHzg`)](https://www.youtube.com/watch?v=UOpPxWvsHzg) \| [Vídeo ESB (`fhSPEVU0mYI`)](https://youtu.be/fhSPEVU0mYI) |
| **Saneamento e Pendências de Vídeo** | `DEF-02` (Piloto T3), `DEF-03` (Ata 3), `#176` (Fase 4 T2) e `#178` (Fase 4 T3) encerrados; `DEF-01` (P1 E2) em aberto | Gustavo Antonio (`DEF-01`, `#176`), Edvaldo Soares (`DEF-02`, `#178`), Vinicius Araruna (`DEF-03`) | 🔄 Parcial | `DEF-02` saneado no PR `#182`; `DEF-03` encerrado no PR `#185`; `#176` concluída (`UOpPxWvsHzg`, `GcnM8DCuij4`, `1xgC2paaYSE`); `#178` concluída (`fhSPEVU0mYI`, `fPrKip7Ow2s`, `A43-3t5ugoc`); pendência restante (`DEF-01`) em [Hub do Grupo 08](../verificacao/grupo08/index.md) |

_Legenda de siglas: `E1` (Etapa 1), `DEF` (Defeito / Pendência registrada na inspeção), `PCI` (Portal Concursos/Informação), `VSA` (Vinicius Silva Araruna), `GAR` (Gustavo Antonio Rodrigues e Silva) e `ESB` (Edvaldo Soares Brasileiro Filho)._ 
_Fonte: Elaborada por Gustavo Antonio Rodrigues e Silva com base nos registros de atas e verificações do Grupo 08, 2026._

---

## 11. Facilidades e Dificuldades por Integrante (Tópico 13)

Esta seção registra individualmente as facilidades e dificuldades vivenciadas por cada integrante da equipe ao longo da execução do projeto (*Sales, 2026, p. 7 — Tópico 13*).

### 11.1 Gustavo Antonio Rodrigues e Silva (`@gus-ant`)

- **Principais Facilidades Encontradas:**
  - **Domínio do Ecossistema Web e Documentação:** A familiaridade com Git, GitHub, MkDocs Material e desenvolvimento frontend (`HTML5`, `CSS3` e `JavaScript`) facilitou a criação da infraestrutura da Wiki (incluindo o modo de alto contraste inspirado no Fórum Diolinux Plus) e a construção de um **protótipo executável real** para a Tarefa 2 (`CF02` — Eventos Presenciais com relógio 24h, mapa vetorial da FGA e QR Code SVG), o que elevou o engajamento nos testes empíricos (escore SUS médio de `90,8`).
  - **Rastreabilidade com o Ciclo de Mayhew:** A progressão estruturada do Nível 1 (Storyboard/CTT) para o Nível 2 (Protótipo de Papel com peças móveis) e Nível 3 (Web App) permitiu validar e corrigir decisões de interface antes de escrever código.
  - **Auditoria Automatizada na Entrega 8:** O uso de scripts de verificação sobre os arquivos Markdown facilitou o mapeamento real de defeitos (`70,1% → 84,3%`), a eliminação de placeholders e o saneamento de fontes nominais em todos os artefatos sob sua responsabilidade.
- **Principais Dificuldades Encontradas:**
  - **Reestruturação da Equipe e Pivot de Escopo:** O desligamento de dois integrantes logo após a Etapa 1 ([Ata 4](../atas/ata4.md)) somado à migração do objeto de estudo para o Fórum Diolinux Plus ([Ata 3](../atas/ata3.md)) aumentou significativamente a carga individual de modelagem, revisão cruzada e documentação por entrega.
  - **Logística de Recrutamento e Gravação Empírica:** Conciliar a agenda de voluntários externos para testes presenciais gravados (cumprindo rigorosamente o TCLE oral de 60 segundos e o isolamento de dados do teste-piloto) exigiu planejamento extra, evidenciado também pela pendência de vídeo da entrevista inicial (`DEF-01`).
  - **Rigor Normativo Acumulativo:** Manter consistência absoluta entre mais de 100 arquivos Markdown (numeração de tabelas, fontes nominais sem termos genéricos, recortes grifados de livros e caminhos relativos no MkDocs) demandou ciclos dedicados de retrabalho (`RW-01` a `RW-12`).

### 11.2 Vinicius Silva Araruna (@ViniciusA05)

- **Facilidades:**
  - **Engenharia de Documentação e Governança de Versionamento:** A experiência prévia com Git, Pull Requests, revisão cruzada e integração contínua facilitou a implantação do fluxo GitFlow com a branch develop, das validações automáticas do portal e de verificações preventivas de formatação, reduzindo drasticamente regressões e links quebrados ao longo das oito entregas.
  - **Rigor Metodológico e Fundamentação por Primeiros Princípios:** Estruturar a [Tarefa 1 (Criação de Tópico com Markdown, Tags e IA Pré-Envio)](../analise-requisitos/analise-tarefas.md) com base direta na literatura canônica (critério de parada probabilístico p × c em HTA de Annett & Duncan, 1967; modelagem preditiva KLM e CMN-GOMS de Card, Moran & Newell, 1983; Storyboarding na tríade Setting, Sequence e Satisfaction de Scott Klemmer e Barbosa & Silva, 2021; e protocolo de Teste-Piloto isolado) permitiu rastrear cada requisito da Etapa 2 até a validação empírica de Alta Fidelidade no Nível 3, alcançando tempo médio de 91,3 segundos contra 135,3 segundos previstos pelo KLM (redução de 32,5%) e escore SUS médio de 82,5 pontos (Grau A, segundo Brooke, 1996).
  - **Sistematização de Verificação e Validação (Fagan, 1976):** A construção modular do [Catálogo de 16 Listas de Verificação](../verificacao/listas/index.md), reunindo 414 itens e 325 recortes literários, e a condução das inspeções formais sobre o Grupo 08, o Grupo -1 (Grupo 07) e o Grupo +1 (Grupo 01) deram visibilidade objetiva sobre a conformidade real dos artefatos e guiaram o ciclo completo de retrabalho das Fases 5 e 6 de Fagan.

- **Dificuldades:**
  - **Condução Presencial das Avaliações Empíricas e Restrição de Tempo:** A ausência de tempo livre em meio à rotina do semestre dificultou conciliar agendas, recrutar voluntários discentes na FGA/UnB e gravar presencialmente tanto os testes-piloto solo quanto as avaliações triplas (n = 3) do [Protótipo de Papel](../design-avaliacao-desenvolvimento/nivel-2/prototipo-papel/relato-resultados.md) (Snyder, 2003) e do [Protótipo de Alta Fidelidade](../design-avaliacao-desenvolvimento/nivel-3/relato-resultados.md) (Krug, 2014; Nielsen & Landauer, 1993), exigindo planejamento rigoroso para cumprir integralmente o consentimento oral gravado nos primeiros 60 segundos conforme a Resolução CNS nº 510/2016 e a LGPD.
  - **Reestruturação de Escopo e de Equipe no Início do Semestre:** A mudança deliberada do Portal Domínio Público para o **Fórum Diolinux Plus** ([Ata 3](../atas/ata3.md)), somada ao trancamento de dois integrantes ([Ata 4](../atas/ata4.md)) e à dificuldade inicial de compreender logo de primeira que cada integrante seria responsável por uma funcionalidade do início ao fim (ou mais, caso desejasse), exigiu replanejamento integral do cronograma, redistribuição da carga de trabalho entre três membros ativos e adoção de isolamento modular por funcionalidade para manter todo o escopo de Mayhew (1999) sem perda de qualidade.
  - **Sincronização de Branches e Ajustes de Arquitetura no Portal:** Integrações diretas fora do fluxo padrão em momentos críticos (como na Entrega 4), inconsistências na resolução de caminhos relativos de imagens no portal estático e a sobrecarga da barra superior de navegação exigiram intervenções dedicadas de resgate arquitetural e refatoração.
  - **Custo Operacional da Auditoria em Larga Escala e Retrabalho Final:** Executar e documentar inspeções rastreáveis de 414 itens em três repositórios distintos, gravar as sessões da Fase 4 de Fagan com marcações de tempo por lista e, simultaneamente, sanear defeitos herdados de etapas anteriores concentrou um volume elevado de trabalho na reta final do semestre.
  - **Conciliação de Calendário com Demais Disciplinas da UnB:** A cadência semanal de entregas, heteroavaliações entre grupos e gravações presenciais demandou gestão rigorosa de tempo e priorização contínua frente às provas e projetos paralelos do 5º semestre de Engenharia de Software.

### 11.3 Edvaldo Soares Brasileiro Filho (`@PajeMurici-dev`)

- **Principais Facilidades Encontradas:**
  - **Progressão Iterativa de Baixa para Alta Fidelidade na Tarefa 3 (`CF03`):** A modelagem conjunta em **HTA** e **CTT** ([Análise de Tarefas](../analise-requisitos/analise-tarefas.md)) da *Grade de Disponibilidade e Agendamento de Horários* serviu como base direta para estruturar o [Storyboard 3](../design-avaliacao-desenvolvimento/storyboards.md), a bancada física do [Protótipo de Papel](../design-avaliacao-desenvolvimento/nivel-2/prototipo-papel/prototipo-papel-tarefa3.md) e as telas do [Protótipo de Alta Fidelidade](../design-avaliacao-desenvolvimento/nivel-3/prototipo-alta-fidelidade-tarefa3.md) no Claude Design, atingindo tempo médio de **`45,0 s`** e **SUS médio de `87,5 pontos`** nos testes presenciais com `n = 3` voluntários.
  - **Rastreabilidade por Listas de Verificação e Método de Fagan (1976):** A elaboração da [Lista 15 — Fundamentos de V&V e Fagan](../verificacao/listas/15-fundamentos-vv-fagan.md) e o uso das **16 Listas de Verificação (`414` itens)** tornaram objetivos tanto o saneamento da Tarefa 3 na Fase 5 (PR `#182`, corrigindo o placeholder do teste-piloto `vgwUwZrKFH0`, os caminhos de imagens do Nível 2 e resíduos do Nível 1) quanto a condução das 3 gravações da Fase 4 ([`fhSPEVU0mYI`](https://youtu.be/fhSPEVU0mYI), [`fPrKip7Ow2s`](https://youtu.be/fPrKip7Ow2s) e [`A43-3t5ugoc`](https://youtu.be/A43-3t5ugoc)).
  - **Colaboração e Revisão Circular na Equipe:** A divisão clara por frentes funcionais (`CF01`, `CF02` e `CF03`) com revisão cruzada entre os três integrantes ativos agilizou a identificação precoce de omissões documentais e inconsistências antes do fechamento.

- **Principais Dificuldades Encontradas:**
  - **Pivot de Escopo e Redefinição da Tarefa 3:** A migração do objeto de estudo na Etapa 2 ([Ata 3](../atas/ata3.md)) somada ao ajuste da Tarefa 3 (de busca avançada para o fluxo interativo de *Grade de Disponibilidade e Agendamento*) exigiu revisão contínua de rastreabilidade para eliminar referências antigas entre cenários, relatos consolidados de Nível 1 e entregas finais.
  - **Logística das Avaliações Empíricas e Protocolo Ético:** Recrutar participantes aderentes ao perfil e conciliar horários presenciais gravados no campus da FGA/UnB cumprindo o Teste-Piloto isolado e o TCLE oral demandou bastante organização ao longo dos Níveis 1, 2 e 3.
  - **Padronização Técnica no MkDocs e Multi-Inspeções da Etapa 8:** Acertar caminhos relativos de imagens em subpastas profundas (`../../../assets/...`), manter todas as fontes nominais sem termos genéricos e executar a auditoria completa de `414` itens nos três repositórios (Grupo 08, Grupo 07 e Grupo 01) concentrou elevada carga operacional na reta final do semestre.

---

## 12. Síntese das Ferramentas de IA Generativa: Vantagens e Desvantagens (Tópico 14)

Em estrita observância à **Parte II, Art. 2º, §III do Código de Conduta da Sociedade Brasileira de Computação (SBC, 2023)** e ao **Tópico 14 do Plano de Ensino (*Sales, 2026, pp. 3, 7*)**, a **Tabela 9** sintetiza todas as ferramentas de Inteligência Artificial Generativa utilizadas pelo Grupo 08, apresentando suas vantagens (facilidades), desvantagens (dificuldades/riscos) e as medidas de supervisão humana aplicadas.

**Tabela 9** — Ferramentas de IA Generativa: aplicações, vantagens (facilidades) e desvantagens (dificuldades)

| Ferramenta de IA | Integrantes que Utilizaram | Onde Foi Aplicada no Projeto | Vantagens e Facilidades Encontradas | Desvantagens, Dificuldades e Riscos | Mitigação e Responsabilidade Humana |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Google Gemini (LLM)** | Gustavo Antonio, Vinicius Silva Araruna, Edvaldo Soares | Estruturação sintática em Markdown, diagramação de tabelas (HTA, GOMS/KLM, severidade, checklists), diagramas Mermaid, cálculo de contraste WCAG, revisão ABNT (E1–E8), apoio na prototipação web da Tarefa 2 (`HTML5/CSS3/JS`), varredura de integridade nos 119 arquivos Markdown, auditoria da Tabela 1 e retrabalho `RW-01..12`. | Alta produtividade na padronização de tabelas complexas, consistência de numeração, agilidade em blocos Mermaid compatíveis com MkDocs Material e cruzamento simultâneo de links e históricos do repositório. | Tendência a inserir **URLs fictícias (*placeholders*)** ou fontes genéricas (`"Elaborada pelos autores"`) quando não restringida explicitamente; erros ocasionais em caminhos relativos (`../` vs. `../../`) e divergências de parser em blocos HTML/Mermaid exigindo validação local (`mkdocs serve` / `mkdocs build --strict`). | Todo o conteúdo teórico, entrevistas, protótipos, decisões arquiteturais e análises críticas foram produzidos, auditados e validados pelos discentes linha a linha antes de cada commit. |
| **Claude / Claude Design (Anthropic)** | Vinicius Silva Araruna, Edvaldo Soares Brasileiro Filho | Construção dos protótipos interativos de alta fidelidade das Tarefas 1 (`CF01`) e 3 (`CF03`) em Dark Mode e padronização textual de relatos de Nível 3. | Geração rápida de telas de alta resolução aderentes aos tokens do Guia de Estilo do Fórum Diolinux Plus, viabilizando testes empíricos realistas com usuários. | Necessidade de ajustes iterativos manuais de tipografia e espaçamento (ex.: aumento de fontes apontado por P3 na Tarefa 3 — `PROB-AF3-01`) e dependência de exportação cuidadosa de telas. | Validação presencial com 6 participantes reais (3 na T1 e 3 na T3) sob protocolo DECIDE, cronometragem KLM e questionário SUS. |
| **OpenAI ChatGPT / Codex** | Edvaldo Soares Brasileiro Filho | Revisão ortográfica, clareza textual em requisitos ([Cenário 3](../analise-requisitos/cenarios.md), [Guia de Estilo](../analise-requisitos/guia-de-estilo.md)) e organização estrutural da Tarefa 3. | Clareza na redação técnica de diretrizes de interface e organização do glossário terminológico do Discourse. | Risco de extrapolar funcionalidades inexistentes na instância real do Fórum Diolinux Plus (*alucinação de recursos da plataforma*). | Delimitação explícita de hipóteses analíticas e validação empírica direta na plataforma real e nos testes com usuários. |

_Legenda de siglas: `IA` (Inteligência Artificial), `LLM` (Large Language Model / Modelo de Linguagem de Grande Porte), `HTA` (Hierarchical Task Analysis), `GOMS` (Goals, Operators, Methods, and Selection Rules), `KLM` (Keystroke-Level Model), `WCAG` (Web Content Accessibility Guidelines), `ABNT` (Associação Brasileira de Normas Técnicas), `E1–E8` (Entregas 1 a 8), `HTML5` (HyperText Markup Language 5), `CSS3` (Cascading Style Sheets 3), `JS` (JavaScript), `RW` (Rework / Retrabalho), `CF01–CF03` (Casos/Fluxos Funcionais 01 a 03), `DECIDE` (Determine, Explore, Choose, Identify, Decide, Evaluate), `SUS` (System Usability Scale) e `SBC` (Sociedade Brasileira de Computação)._  
_Fonte: Elaborada por Gustavo Antonio Rodrigues e Silva com base na SBC (2023), Sales (2026) e nos registros da Entrega 8, 2026._

---

## 13. Autoavaliação de Governança desta Página (`DG-01` a `DG-11`)

A **Tabela 10** valida a conformidade desta página de Entrega Final frente aos 11 critérios de governança do Plano de Ensino (*Sales, 2026, pp. 8–9*).

**Tabela 10** — Autoavaliação de governança da Entrega Final (`DG-01` a `DG-11`)

| ID | Critério de Governança do Plano de Ensino | Resposta | Evidência de Conformidade |
| :---: | :--- | :---: | :--- |
| **DG-01** | Histórico de versão padronizado? | ✅ **Sim** | **Tabela 11** na Seção 15. |
| **DG-02** | Autor(es) e revisor(es) definidos com links GitHub? | ✅ **Sim** | Identificados nas **Tabelas 0, 6 e 11**. |
| **DG-03** | Referências bibliográficas no padrão ABNT? | ✅ **Sim** | Seção 16 completa (ABNT NBR 6023). |
| **DG-04** | Tabelas numeradas com legenda, fonte nominal e chamada no texto? | ✅ **Sim** | **Tabelas 0 a 11** numeradas, com fonte nominal explícita, legenda de siglas e chamadas prévias. |
| **DG-05** | Texto introdutório contextualizando o artefato? | ✅ **Sim** | Seção de Introdução logo após a Tabela 0. |
| **DG-06** | Cronograma executado com responsáveis e datas reais? | ✅ **Sim** | **Tabela 1** e link direto para [Cronograma Executado](../planejamento/cronograma-executado.md). |
| **DG-07** | Atas de reunião documentadas? | ✅ **Sim** | Vinculadas na **Tabela 8B** e em [Índice de Atas](../atas/index.md). |
| **DG-08** | Gravações das reuniões e verificações consolidadas? | ✅ **Sim** | Consolidadas na **Tabela 8B** com links reais e transparência das pendências. |
| **DG-09** | Vídeo da Apresentação Final (20–30 min, Não Listado)? | ✅ **Sim** | Vinculado na Seção 10.1 e **Tabela 8A**: [VSA (`ssg8IN7LhFw`)](https://youtu.be/ssg8IN7LhFw) \| [ESB (`kOaBjrJ4Lrg`)](https://youtu.be/kOaBjrJ4Lrg). |
| **DG-10** | Tabela de contribuição no início do artefato? | ✅ **Sim** | **Tabela 0** no topo desta página. |
| **DG-11** | Seção de agradecimentos e declaração de IA Generativa? | ✅ **Sim** | **Tabela 9** (Tópico 14) e Seção 14 (Padrão SBC). |

_Legenda de siglas: `DG-01..11` (Critérios de Desenvolvimento Geral do Plano de Ensino), `ABNT` (Associação Brasileira de Normas Técnicas), `IA` (Inteligência Artificial), `SBC` (Sociedade Brasileira de Computação), `VSA` (Vinicius Silva Araruna) e `ESB` (Edvaldo Soares Brasileiro Filho)._  
_Fonte: Elaborada por Gustavo Antonio Rodrigues e Silva com base no Plano de Ensino (Sales, 2026, pp. 8–9), 2026._

---

## 14. Agradecimentos e Declaração de Uso de IA Generativa

Em cumprimento às diretrizes éticas da **Sociedade Brasileira de Computação (SBC, 2023 — Parte II, Art. 2º, §III)** e às normas do Plano de Ensino da disciplina (*Sales, 2026, p. 3*), declara-se que durante a consolidação desta Entrega Final foram utilizados recursos de Inteligência Artificial Generativa (**Google Gemini (LLM)**) para varredura automatizada dos Históricos de Versão do repositório, estruturação sintática das tabelas Markdown e verificação de integridade de links. Todo o conteúdo técnico, métricas empíricas, análise crítica de facilidades/dificuldades e validação normativa foram concebidos, auditados e aprovados integralmente pelos autores humanos listados no Histórico de Versão.

---

## 15. Histórico de Versão

A **Tabela 11** documenta o histórico evolutivo deste artefato.

**Tabela 11** — Histórico de versão do documento

| Versão | Data | Descrição Detalhada da Alteração | Autor(es) | Revisor(es) |
| :---: | :---: | :--- | :--- | :--- |
| `1.0` | 28/11/2026 | Criação da página oficial da Entrega Final contemplando integralmente os 14 tópicos exigidos no Plano de Ensino (*Sales, 2026, p. 7*), Tabela 1 quantitativa auditada (Etapas 1 a 8), síntese de ferramentas por etapa, técnicas por participante, avaliações de protótipos, vídeos, IA Generativa e relato individual de Gustavo Antonio. | [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant) | [Vinicius Silva Araruna](https://github.com/ViniciusA05), [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) |
| `1.1` | 29/11/2026 | Atendimento aos ajustes de revisão do PR #183: substituição de referência a script local por comandos oficiais do MkDocs, atualização das métricas e links da Etapa 8 (`16 Listas / 414 itens / 325 recortes`, `[Hub do Grupo 08]` e `auditoria-414-itens.md`), inclusão de `_Legenda de siglas:_` nas tabelas, ajuste da soma na Tabela 6 e nomeação integral na Tabela 8B. | [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant) | [Vinicius Silva Araruna](https://github.com/ViniciusA05) |
| `1.2` | 30/11/2026 | Consolidação pré-gravação final: inserção do Tópico 13 de Vinicius Silva Araruna, inclusão do bloco Etapa Final e recontagem dos 119 arquivos na Tabela 6 (Modelo Tabela 1), sincronização das métricas Pós-Rework Fagan (Tabela 3), vinculação dos vídeos da Fase 4/Etapa 8 e encerramento de `DEF-02`/`DEF-03` (Tabelas 8A e 8B) e padronização de menção à IA conforme Issue `#133` (Tabelas 0, 4, 9 e Seção 14). | [Vinicius Silva Araruna](https://github.com/ViniciusA05) | [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant), [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) |
| `1.3` | 30/11/2026 | Vinculação oficial do vídeo da Apresentação Executiva do Projeto Final ([YouTube `ssg8IN7LhFw`](https://youtu.be/ssg8IN7LhFw)) na Seção 10.1 e Tabela 8A, atualização de `DG-09` para `Sim` (Tabela 10) e fechamento do status da Entrega Final na Tabela 1. | [Vinicius Silva Araruna](https://github.com/ViniciusA05) | [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant), [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) |
| `1.4` | 30/11/2026 | Alinhamento final da Tarefa 3 (`CF03`: Grade de Disponibilidade e Agendamento, técnica CTT, `prototipo-papel-tarefa3.md` e piloto `vgwUwZrKFH0`), integração dos 3 vídeos da Fase 4 de Fagan gravados por Edvaldo (`fhSPEVU0mYI`, `fPrKip7Ow2s`, `A43-3t5ugoc`) nas Tabelas 8A e 8B e inserção do relato individual na Seção 11.3 (Tópico 13). | [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) | [Vinicius Silva Araruna](https://github.com/ViniciusA05), [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant) |
| `1.5` | 30/11/2026 | Vinculação oficial do vídeo da Apresentação Final da Tarefa 3 (`CF03`) gravado por Edvaldo Soares Brasileiro Filho ([YouTube `kOaBjrJ4Lrg`](https://youtu.be/kOaBjrJ4Lrg)) na Seção 10.1, Tabela 8A, Tabela 10 (`DG-09`) e Tabela 0, além da inclusão de `GAR` e `CF03` na legenda de siglas da Tabela 8A (`DG-04`). | [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) | [Vinicius Silva Araruna](https://github.com/ViniciusA05), [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant) |

_Fonte: Elaborada por Gustavo Antonio Rodrigues e Silva, 2026._

---

## 16. Referências Bibliográficas

[1] BARBOSA, Simone Diniz Junqueira; SILVA, Bruno Santana da. *Interação Humano-Computador*. 1. ed. Rio de Janeiro: Elsevier / Campus, 2010. ISBN 978-85-352-3418-3.

[2] BARBOSA, Simone Diniz Junqueira et al. *Interação Humano-Computador e Experiência do Usuário*. 1. ed. Rio de Janeiro: Autopublicação, 2021. ISBN 978-65-00-19677-1.

[3] BROOKE, John. SUS: A 'Quick and Dirty' Usability Scale. In: JORDAN, P. W. et al. (eds.). *Usability Evaluation in Industry*. London: Taylor & Francis, 1996. p. 189–194.

[4] FAGAN, Michael E. Design and code inspections to reduce errors in program development. *IBM Systems Journal*, v. 15, n. 3, p. 182–211, 1976.

[5] MAYHEW, Deborah J. *The Usability Engineering Lifecycle: A Practitioner's Handbook for User Interface Design*. San Francisco: Morgan Kaufmann, 1999. ISBN 978-1-55860-561-9.

[6] NIELSEN, Jakob. *Usability Engineering*. San Francisco: Morgan Kaufmann Publishers, 1993. ISBN 978-0-12-518406-9.

[7] SALES, André Barros de. *Plano de Ensino da Disciplina de Interação Humano Computador (FGA0173)*. Brasília: Universidade de Brasília, Faculdade UnB Gama (FGA), 2026.

[8] SNYDER, Carolyn. *Paper Prototyping: The Fast and Easy Way to Design and Refine User Interfaces*. San Francisco: Morgan Kaufmann, 2003. ISBN 978-1558608702.

[9] SOCIEDADE BRASILEIRA DE COMPUTAÇÃO (SBC). *Código de Conduta para Pessoas Autoras de Publicações da SBC — Parte II, Art. 2º, §III (Uso de IA Generativa)*. Porto Alegre: SBC, 2023.
