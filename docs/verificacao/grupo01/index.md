# Avaliação do Grupo +1 — Grupo 01 (Microsoft Teams)

## Tabela de Contribuição e Transparência de IA Generativa

A Tabela 1 apresenta a distribuição de responsabilidades e as ferramentas utilizadas pelos discentes do Grupo 08 na concepção e manutenção deste Hub Central de Verificação do Grupo 01.

**Tabela 1** — Matriz de Contribuição do Hub Central de Verificação do Grupo 01

| Integrante | Atribuição no Artefato | Data | Ferramenta de IA Utilizada | Propósito do Uso de IA |
| :--- | :--- | :---: | :--- | :--- |
| [Vinicius Silva Araruna](https://github.com/ViniciusA05) | **Tech Lead / Auditor Principal**: Concepção metodológica, estruturação da arquitetura modularizada (ADR-07), consolidação comparativa das Etapas 3, 5 e 7 e redação técnica | 16/11/2026 | Google Gemini (LLM) | Apoio na estruturação Markdown e alinhamento de referências ABNT |
| [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant) | **Auditor Técnico**: Auditoria de governança, repositório, cronograma, Nível 1 e relatos de Alta Fidelidade; co-apresentador das inspeções em vídeo | 16/11/2026 | Google Gemini (LLM) | Apoio na checagem tabular e links funcionais |
| [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) | **Auditor Técnico**: Revisão técnica consolidada das auditorias, verificação dos artefatos de Nível 2 e 3 e cálculo das métricas ponderadas | 16/11/2026 | — | Auditoria humana cruzada e validação de consistência |

_Fonte: Elaborada por Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva e Vinicius Silva Araruna, 2026._

---

## 1. Introdução e Contextualização Metodológica

Este documento constitui o **Hub Central de Verificação e Auditoria Técnica do Grupo +1 (Grupo 01 — Microsoft Teams)**, conduzida pelos discentes do **Grupo 08** na disciplina de Interação Humano-Computador (FGA0173 — Turma 01), ministrada pelo Prof. Dr. André Barros de Sales na Faculdade de Ciências e Tecnologias em Engenharia (FCTE/FGA) da Universidade de Brasília (UnB).

A sistemática pedagógica da disciplina estabelece uma avaliação cíclica entre pares, na qual cada equipe audita formalmente o grupo sucessor na escala (Grupo N avalia Grupo N + 1). Dessa forma, cabe ao Grupo 08 a responsabilidade de auditar minuciosamente os artefatos produzidos pelo **Grupo 01**, cujo objeto de estudo é a plataforma [Microsoft Teams](https://www.microsoft.com/pt-br/microsoft-teams/group-chat-software).

As inspeções são norteadas pelo método formal de inspeção por listas de verificação (*Checklists* Normativos) fundamentado na técnica clássica de **Michael E. Fagan (1976)**, combinando critérios estritos de governança e padronização acadêmica extraídos do Plano de Ensino da disciplina (*Sales, 2026*) com o rigor conceitual da literatura canônica de IHC (*Barbosa et al., 2021; Mayhew, 1999; Nielsen, 1994; Snyder, 2003*). O objetivo central desta iniciativa é fornecer um diagnóstico técnico rigoroso, transparente e construtivo que subsidie as correções e o aprimoramento contínuo do projeto do Grupo 01 ao longo de todo o semestre letivo.

_Autor do Item Teórico: [Vinicius Silva Araruna](https://github.com/ViniciusA05)_  
*(Fundamentação teórica de inspeção formal em Fagan, 1976 e Barbosa & Silva, 2021).*

---

## 2. Síntese das Auditorias Realizadas

A Tabela 2 apresenta o panorama cronológico e consolidado de todas as etapas do Grupo 01 avaliadas pelo Grupo 08, reunindo as versões avaliadas, as métricas de conformidade obtidas e os acessos diretos aos relatórios detalhados, vídeos de apresentação e arquivos em PDF padronizados.

**Tabela 2** — Matriz consolidada das auditorias do Grupo 01 (Grupo +1)

| Etapa Avaliada | Data da Avaliação | Versão / Commit Avaliado | Conformidade Geral | Relatório Completo | Apresentação em Vídeo | Relatório Oficial em PDF |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Etapa 8 (Verificação)**<br>*(Inspeção da Verificação dos Artefatos do G01 — `E8-01..12` + `VVR-01..13`)* | 23/11/2026 | Commit `d5da014`<br>*(22/11/2026)* | **G01:** 0,0% / 25,0%<br>**G02 (+1 deles):** 0,0% / 35,7%<br>**G08 (-1 deles):** 0,0% / 0,0% | [Acessar Inspeção da Verificação](etapa8-verificacao.md) | [:material-youtube: Assistir (SqrczfjgLPU)](https://youtu.be/SqrczfjgLPU) | [:material-file-pdf-box: Baixar PDF](../../assets/relatorios/Grupo08InspecaoVerificacaoGrupo01Etapa8MicrosoftTeams.pdf) |
| **Etapa 8**<br>*(Auditoria Global: Repositório e 3 Tarefas Ativas, 16 Listas `v1.0..v2.2` / 414 Itens)* | 22–24/11/2026 | Commit `1d3c8f7`<br>*(22/11/2026)* | **51,2% Pleno**<br>37,0% Parcial<br>11,8% Não Conforme<br>*(Taxa Ponderada: 69,7%)* | [Acessar Relatório da Etapa 8](etapa8.md) | [:material-youtube: Assistir T1+Geral (AnF4fOPFRJw)](https://youtu.be/AnF4fOPFRJw)<br>[:material-youtube: Assistir T3 Lucas Sales (A43-3t5ugoc)](https://youtu.be/A43-3t5ugoc) · [Capítulos](etapa8.md#31-registro-audiovisual-das-3-inspecoes-individuais-fase-4-de-fagan) | [:material-file-pdf-box: Baixar PDF](../../assets/relatorios/Grupo08InspecaoGrupo01Etapa8MicrosoftTeams.pdf) |
| **Etapa 7**<br>*(Relato dos Resultados da Avaliação do Protótipo de Alta Fidelidade — Nível 3)* | 16/11/2026 | Commit `ac5df28`<br>*(15/11/2026)* | **4,3% Pleno**<br>60,9% Parcial<br>34,8% Não Conforme<br>*(Taxa Ponderada: 34,8%)* | [Acessar Relatório da Etapa 7](etapa7.md) | [:material-youtube: Assistir (uFMTMShnoz4)](https://youtu.be/uFMTMShnoz4) | [:material-file-pdf-box: Baixar PDF](../../assets/relatorios/Grupo08InspecaoGrupo01Etapa7.pdf) |
| **Etapa 5**<br>*(Relatos de Nível 1 e Planejamento do Protótipo de Papel)* | 26/10/2026 | Commit `10a7c3d`<br>*(25/10/2026)* | **6,7% Pleno**<br>46,7% Parcial<br>46,7% Não Conforme<br>*(Taxa Ponderada: 30,0%)* | [Acessar Relatório da Etapa 5](etapa5.md) | [:material-youtube: Assistir (QjAnF0_ooT8)](https://youtu.be/QjAnF0_ooT8) | [:material-file-pdf-box: Baixar PDF](../../assets/relatorios/PlajRelatoStoryBoarProtPapeldMicrosoftTeams.pdf) |
| **Etapa 3**<br>*(Princípios, Metas, Guia de Estilo e Características)* | 10/10/2026 | Commit `f0c8a2f`<br>*(06/10/2026)* | **16,7% Pleno**<br>44,4% Parcial<br>38,9% Não Conforme<br>*(Taxa Ponderada: 38,9%)* | [Acessar Relatório da Etapa 3](etapa3.md) | [:material-youtube: Assistir (lttsLbInYaM)](https://youtu.be/lttsLbInYaM) | [:material-file-pdf-box: Baixar PDF](../../assets/relatorios/Inspecao_Grupo01_Etapa3_Principios_Metas_GuiaEstilo.pdf) |

_Fonte: Elaborada por Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva e Vinicius Silva Araruna, 2026._

---

## 3. Navegação Rápida pelos Relatórios de Inspeção

Para facilitar a consulta dos avaliadores, do professor e dos próprios integrantes do Grupo 01, os relatórios de cada etapa estão estruturados em páginas dedicadas com riqueza analítica, gráficos e planos de ação.

### 3.0A Etapa 8 (Verificação dos Artefatos) — Inspeção das Verificações do Grupo 01 (`E8-01..12` + `VVR-01..13`)

A inspeção específica da **Etapa 8 (Verificação dos Artefatos)** auditou os 8 arquivos de inspeção publicados na branch `main` (`commit d5da014`, de 22/11/2026) do Grupo 01 frente ao **Checklist da Entrega 8 (`E8-01..12`, `lista-verificacao.md` `v3.1`)**, à **Lista 15 (`VVR-01..13`, `v1.0`)** e ao critério **LGPD (`PG-01`, `Lista 00` `v1.0`)**, avaliando separadamente a autoinspeção do **Grupo 01**, a inspeção do **Grupo +1 deles (Grupo 02)** e a inspeção do **Grupo -1 deles (Grupo 08)**:

- **Status Geral:** **Bloco A (G01):** `0,0%` estrito / `25,0%` ponderado (`0` Conformes, `12` Incompletos, `12` Não Conformes); **Bloco B (G02 — +1 deles):** `0,0%` estrito / `35,7%` ponderado; **Bloco C (G08 — -1 deles):** `0,0%` estrito / `0,0%` ponderado.
- **Principais Achados:** Todas as listas (`verificacao_etapa_1..5, 7.md`) estão 100% em branco na `main`; falta lista para a Etapa 8 e página da Entrega 8; `lista-verificacao-etapa6.md` ficou órfã fora do `mkdocs.yml`; erros de *copy-paste* (`"etapa 1"` / `"etapa 5"`); exposição da matrícula `241025784` em `verificacao_etapa_3.md` e `4.md`; e ausência de inspeções da Etapa 8 sobre o Grupo 02 (+1) e o Grupo 08 (-1).

[:material-arrow-right-circle: **Consultar Inspeção da Verificação dos Artefatos (Etapa 8)**](etapa8-verificacao.md){ .md-button .md-button--primary }

---

### 3.0 Etapa 8 (Auditoria Global): Verificação do Repositório e das 3 Tarefas Ativas (16 Listas `v1.0` a `v2.2` / 414 Itens)

A auditoria global da Etapa 8 inspecionou todos os **66 arquivos Markdown** da branch `main` (`commit 1d3c8f7`) do Grupo 01 frente aos **414 itens das 16 Listas de Verificação por Artefato do Grupo 08 (`00` a `15`, versões `v1.0` a `v2.2`, Catálogo `v1.2/v1.3` em `a4d176d`)**, avaliando separadamente o **Bloco Geral do Repositório (`Microsoft Teams`)** e as **3 Tarefas Individuais Ativas** (**João Paulo**, **Evellyn Rocha** e **Lucas Sales**). *(Nota metodológica: a 4ª integrante original, Rayca, participou apenas até a Etapa 2, encerrando sua atuação antes dos Níveis 1, 2 e 3, razão pela qual não é avaliada como tarefa individual ativa na Etapa 8.)*

- **Status Geral (`381` aplicáveis + `33` N/A):** **195 Conformes (`51,2%`)**, **141 Incompletos (`37,0%`)** e **45 Não Conformes (`11,8%`)**, atingindo **Taxa Ponderada Global de `69,7%`** (T1 João Paulo: `58,5%` / `73,9%`; T3 Lucas Sales: `57,0%` / `72,8%`; T2 Evellyn: `50,9%` / `68,9%`).
- **Principais Destaques Positivos:** Organização modular da frente de João Paulo (`Joao_Paulo/` com piloto e `n = 5` sessões gravadas no Nível 3), Nível 1 completo de Evellyn Rocha e 3 sessões gravadas de Lucas Sales no Nível 3.
- **Problemas Críticos Identificados:** **Exposição de 3 números de matrícula na `main` (`PG-01`)** (`208838360` e `213491634` em `docs/index.md` e `241025784` em `lista-verificacao-etapa6.md`), página principal consolidada do Nível 3 (`resultados_teste_usabilidade.md`) **vazia com apenas 10 linhas**, 16 arquivos sem Tabela de Contribuição, 14 sem Referências, 42 sem Declaração de IA, os 4 arquivos da Entrega 3 sem nenhuma imagem (`imgs=0`) e relato de protótipo de papel de Evellyn sem fotos das peças (`imgs=0`).

[:material-arrow-right-circle: **Consultar o Relatório Completo da Etapa 8**](etapa8.md){ .md-button .md-button--primary }

---

### 3.1 Etapa 7 (Entrega Mais Recente) — Relato dos Resultados da Avaliação do Protótipo de Alta Fidelidade (Nível 3)

A auditoria da Etapa 7 examinou 23 critérios normativos (11 de Desenvolvimento Geral do Plano de Ensino e 12 de Conteúdo da Entrega 7), cobrindo os protótipos digitais, testes-piloto, sessões empíricas com usuários, severidade de Nielsen e governança do repositório no commit `ac5df28`.

- **Status Geral**: 1 item Conforme (4,3%), 14 Incompletos (60,9%) e 8 Não Conformes (34,8%), atingindo **Taxa Ponderada de 34,8%**.
- **Principais Destaques Positivos**:
    - Frente de Agendamento com o Coordenador (João Paulo) com protótipo funcional no Figma Make, Teste-Piloto isolado (`BnJXBjhV1T4`), 3 sessões em duplo ângulo (6 vídeos), TCLE verbal gravado e severidade de Nielsen (0 a 4);
    - Condução de 3 sessões empíricas reais de gravação de áudio (Lucas Sales) e confecção de 6 telas de Aproveitamento de Estudos (Evellyn Rocha).
- **Problemas Críticos Identificados**:
    - **Colagem Indevida e Marcadores `[cite: X]` (`Relato_resultados_Evellyn.md`)**: Seções de *Objetivos*, *Performance* e *Opinião* sobre Aproveitamento de Estudos contêm texto copiado de gravação de áudio de Lucas Sales (citando um inexistente *"participante P3"*), acompanhado de 65 tags brutas `[cite: X]` e contradições;
    - **14 Imagens Quebradas (Erro 404) no Nível 3**: Todas as 9 imagens do relato de Evellyn (caminhos `../../../assets/` e pasta inexistente `assets/images/`) e 5 figuras de `planejamento_teste_usabilidade.md` falham na compilação oficial;
    - **Página Principal do Menu Vazia (`resultados_teste_usabilidade.md`)**: Publicada sem conteúdo (apenas tabela inicial e data `3110/2026`);
    - **Ausência de Vídeo de Apresentação Oficial e PDF da Etapa 7**, além de omissão de 50% da equipe (3 de 6 membros), falta de revisores (`"A definir"`) e `cronograma_executado.md` congelado na Etapa 2 com menções ao antigo sistema *Oppia*.

[:material-arrow-right-circle: **Consultar o Relatório Completo da Etapa 7**](etapa7.md){ .md-button .md-button--primary }

---

### 3.2 Etapa 5 — Relatos de Resultados de Nível 1 e Planejamento do Protótipo de Papel (Nível 2)

A auditoria da Etapa 5 examinou 15 critérios pedagógicos e metodológicos, abrangendo a conclusão formativa de baixa fidelidade (Storyboards e HTA) e a esteira de prototipação em papel.

- **Status Geral**: 1 item Conforme (6,7%), 7 Incompletos (46,7%) e 7 Não Conformes (46,7%), atingindo **Taxa Ponderada de 30,0%**.
- **Principais Destaques Positivos**:
    - Estruturação completa do planejamento do protótipo de papel pelo framework DECIDE de Barbosa e Silva (2021);
    - Teste-piloto de HTA conduzido por Evellyn Rocha com declaração explícita de isolamento dos dados e transcrição síncrona.
- **Problemas Críticos Identificados**:
    - **Ausência do Vídeo da Apresentação Oficial da Etapa 5**: O grupo não gravou nem publicou a apresentação da equipe;
    - **Inexistência do Relatório em PDF Padronizado** (`PlajRelatoStoryBoarProtPapeldTeams.pdf`);
    - **Discrepância Temporal no Teste-Piloto de Papel**: O texto alega sessão de 23m15s, mas os links disponibilizados são YouTube Shorts de 50 segundos;
    - **Fragmentação da Equipe**: Relatos desmembrados em arquivos concorrentes sem síntese ou priorização integrada;
    - **Página de Rascunho no Menu Público**: `resultados_prototipo_papel.md` publicada com `# Nada a ver aqui, por enquanto.`;
    - **Ausência Total de Revisão por Pares**: Coluna de revisor vazia em todos os documentos da etapa.

[:material-arrow-right-circle: **Consultar o Relatório Completo da Etapa 5**](etapa5.md){ .md-button }

---

### 3.3 Etapa 3 (Análise de Requisitos) — Análise de Requisitos (Princípios, Metas de Usabilidade e Guia de Estilo)

A auditoria da Etapa 3 examinou 18 critérios do Plano de Ensino da disciplina, abrangendo os artefatos de características da plataforma, princípios gerais de projeto, metas de usabilidade e guia de estilo de Mayhew (1999).

- **Status Geral**: 3 itens Conformes (16,7%), 8 Incompletos (44,4%) e 7 Não Conformes (38,9%), atingindo **Taxa Ponderada de 38,9%**.
- **Principais Destaques Positivos**:
    - Guia de Estilo de altíssima qualidade técnica, com paleta testada na WCAG 2.2 e grid modular de 4 px;
    - Matriz de metas de usabilidade com faixas numéricas de aceitação bem fundamentadas e ancoradas no SUS.
- **Problemas Críticos Identificados**:
    - Ausência do vídeo oficial da apresentação da Etapa 3 e inexistência de atas de reunião da etapa;
    - Cronograma executado abandonado mantendo pendências e resíduos do projeto Oppia;
    - Omissão completa das Metas de Experiência do Usuário (UX) de Rogers, Sharp & Preece (2013);
    - Ausência de revisão por pares registrada em 100% dos artefatos.

[:material-arrow-right-circle: **Consultar o Relatório Completo da Etapa 3**](etapa3.md){ .md-button }

---

## 4. Histórico de Versão

A Tabela 3 documenta o histórico de manutenção e modularização deste Hub Central.

**Tabela 3** — Histórico de Versão do Documento

| Versão | Data | Descrição Detalhada da Modificação | Autor(es) | Revisor(es) |
| :---: | :---: | :--- | :--- | :--- |
| `1.0` | 10/10/2026 | Elaboração inicial da auditoria da Etapa 3 do Grupo 01 e publicação do relatório. | [Vinicius Silva Araruna](https://github.com/ViniciusA05), [Gustavo Antonio](https://github.com/gus-ant), [Edvaldo Soares](https://github.com/PajeMurici-dev) | [Gustavo Antonio](https://github.com/gus-ant) |
| `2.0` | 26/10/2026 | Modularização arquitetural do Hub Central de Verificação do Grupo 01 (ADR-07): segregação da Etapa 3 para página própria, incorporação da síntese da Etapa 5 e atualização da matriz de conformidade. | [Vinicius Silva Araruna](https://github.com/ViniciusA05) | [Gustavo Antonio](https://github.com/gus-ant), [Edvaldo Soares](https://github.com/PajeMurici-dev) |
| `3.0` | 16/11/2026 | Incorporação da auditoria da Etapa 7 (Relato dos Resultados da Avaliação do Protótipo de Alta Fidelidade — Nível 3, commit `ac5df28`), atualização da Tabela 2, renumeração das seções 3.1 a 3.3 e registro do relatório oficial em PDF (`Grupo08InspecaoGrupo01Etapa7.pdf`). | [Vinicius Silva Araruna](https://github.com/ViniciusA05), [Gustavo Antonio](https://github.com/gus-ant), [Edvaldo Soares](https://github.com/PajeMurici-dev) | [Edvaldo Soares](https://github.com/PajeMurici-dev), [Vinicius Silva Araruna](https://github.com/ViniciusA05) |

| `4.0` | 22/11/2026 | Incorporação da auditoria global da Etapa 8 (commit `1d3c8f7`) e registro do relatório oficial em PDF (`Grupo08InspecaoGrupo01Etapa8MicrosoftTeams.pdf`). | [Vinicius Silva Araruna](https://github.com/ViniciusA05), [Gustavo Antonio](https://github.com/gus-ant), [Edvaldo Soares](https://github.com/PajeMurici-dev) | [Edvaldo Soares](https://github.com/PajeMurici-dev), [Gustavo Antonio](https://github.com/gus-ant) |
| `4.1` | 29/11/2026 | Vinculação do vídeo da inspeção individual da Fase 4 de Fagan para o Bloco Geral e Tarefa 1 (João Paulo) (`AnF4fOPFRJw`, 47:06), atualização dos links de capítulos e recálculo das métricas globais após validação ao vivo dos itens `PG-08`, `CN-G04`, `PR-04`, `PR-05` e `PE-E3-15`. | [Vinicius Silva Araruna](https://github.com/ViniciusA05) | [Gustavo Antonio](https://github.com/gus-ant), [Edvaldo Soares](https://github.com/PajeMurici-dev) |
| `4.2` | 30/11/2026 | Vinculação do vídeo da inspeção individual da Fase 4 de Fagan para a Tarefa 3 (Lucas Sales) gravado por Edvaldo Soares Brasileiro Filho (`A43-3t5ugoc`, `14:42`). | [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) | [Vinicius Silva Araruna](https://github.com/ViniciusA05), [Gustavo Antonio](https://github.com/gus-ant) |

_Fonte: Elaborada por Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva e Vinicius Silva Araruna, 2026._

---

## 5. Referências Bibliográficas (ABNT)

[1] BARBOSA, Simone Diniz Junqueira; SILVA, Bruno Santana da; SILVEIRA, Milene Selbach; GASPARINI, Isabela; DARIN, Ticianne; BARBOSA, Gabriel Diniz Junqueira. *Interação Humano-Computador e Experiência do Usuário*. Rio de Janeiro: Autopublicação, 2021. ISBN 978-65-00-19677-1.

[2] FAGAN, Michael E. Design and code inspections to reduce errors in program development. *IBM Systems Journal*, v. 15, n. 3, p. 182-211, 1976.

[3] MAYHEW, Deborah J. *The Usability Engineering Lifecycle: A Practitioner's Handbook for User Interface Design*. San Francisco: Morgan Kaufmann, 1999.

[4] NIELSEN, Jakob. *Usability Engineering*. San Francisco: Morgan Kaufmann Publishers, 1994.

[5] SALES, André Barros de. *Plano de Ensino da Disciplina de Interação Humano-Computador*. Faculdade UnB Gama (FGA), Universidade de Brasília (UnB), 2026.

[6] SNYDER, Carolyn. *Paper Prototyping: The Fast and Easy Way to Design and Refine User Interfaces*. San Francisco: Morgan Kaufmann Publishers, 2003.

---

## Agradecimentos e Declaração de Uso de IA Generativa

O processo de estruturação deste Hub Central contou com apoio supervisionado de Inteligência Artificial Generativa exclusivamente para auxílio na formatação sintática de Markdown. Todas as análises críticas, métricas consolidadas e deliberações técnicas foram elaboradas, verificadas e validadas integralmente pelos discentes do Grupo 08.
