# Autoinspeção da Tarefa 2 (`CF02`): Gustavo Antonio Rodrigues e Silva

## Tabela de Contribuição e Transparência de IA Generativa

A **Tabela 0** registra as responsabilidades autorais e o uso supervisionado de Inteligência Artificial Generativa no recorte da **Tarefa 2 (`CF02`)** da autoavaliação do Grupo 08.

**Tabela 0:** Matriz de Contribuição do Recorte da Tarefa 2 (`CF02`)

| Integrante | Contribuição no Artefato | Data | Horário | Ferramenta de IA e Propósito de Uso | Hiperligação |
| :--- | :--- | :---: | :---: | :--- | :---: |
| [Vinicius Silva Araruna](https://github.com/ViniciusA05) | Extração modular do recorte da Tarefa 2 (`CF02`), alinhamento com a Matriz de Papéis e 6 Fases de Fagan | 24/11/2026 | 17:30 - 18:30 | Google Gemini (LLM): apoio na formatação tabular Markdown sob supervisão humana. | [Seção 1](#1-papeis-de-fagan-e-escopo-da-autoinspecao) |
| [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant) | Autoria dos artefatos da Tarefa 2 (`CF02`), execução dos retrabalhos `RW-01` a `RW-12` e preparação da autoinspeção em vídeo | 19–24/11/2026 | 14:00 - 18:30 | Google Gemini (LLM): suporte na varredura sintática e prototipação web auxiliar. | [Seção 3](#3-diagnostico-fatico-retrabalhos-e-lacunas-abertas) |
| [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) | Revisão cruzada por pares e conferência estrutural | 24/11/2026 | 19:00 - 19:30 | Nenhuma | [Histórico de Versão](#6-historico-de-versao) |

_Legenda de siglas: `CF02` (Caso/Fluxo Funcional 02), `IA` (Inteligência Artificial), `LLM` (Large Language Model / Modelo de Linguagem de Grande Porte) e `RW` (Rework / Retrabalho)._  
_Fonte: Elaborada por Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva e Vinicius Silva Araruna, 2026._

---

## 1. Papéis de Fagan e Escopo da Autoinspeção

Esta página isola o escopo auditado sob responsabilidade de **Gustavo Antonio Rodrigues e Silva** para execução da **Fase 4 (Reunião de Inspeção em vídeo)**:

- **Autor, Moderador, Leitor e Inspetor (Fagan, 1976):** [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant) *(conforme Nota Metodológica de Autoinspeção Estruturada no [Hub Grupo 08](index.md#21-matriz-de-papeis-de-fagan-autoinspecao-individual-por-tarefa))*.
- **Escopo Funcional (`CF02`):** *Criação e Divulgação de Eventos Presenciais da Comunidade (Sondagem, Quórum, Mapa e Ingressos)* (Persona: Carlos Eduardo).
- **Desempenho Atual (commit `a4d176d`):** `370` Conformes, `30` Incompletos, `0` Não Conformes e `14` N/A em `400` aplicáveis (**`92,5%` estrita / `96,2%` ponderada**).

---

## 2. Mapa de Artefatos Auditados (Tarefa 2: `CF02`)

A **Tabela 1** reúne os principais artefatos da Tarefa 2 (`CF02`) percorridos durante a inspeção no GitHub Pages.

**Tabela 1:** Artefatos principais da Tarefa 2 (`CF02`) no Grupo 08

| Etapa / Nível | Artefato | Versões Semânticas e Links Diretos (GitHub Pages) |
| :--- | :--- | :--- |
| **E1: Planejamento** | Site Selecionado, Cronogramas e Heat Map | [Site Selecionado (`v1.6`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/planejamento/site-selecionado/) · [Heat Map (`v1.2`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/planejamento/heatmap/) · [Cronogramas (`v1.8`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/planejamento/cronograma-executado/) |
| **E2: Requisitos** | Perfil 2, Persona 2, Cenário 2, Entrevista P1 e HTA/CTT T2 | [Perfil (`v2.2`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/analise-requisitos/perfil-usuario/) · [Personas (`v1.3`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/analise-requisitos/personas/) · [Cenários (`v1.3`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/analise-requisitos/cenarios/) · [Entrevistas (`v2.1`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/analise-requisitos/entrevistas/) · [Análise de Tarefas (`v1.7`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/analise-requisitos/analise-tarefas/) |
| **E3: Requisitos** | Características da Plataforma e Princípios Gerais | [Características (`v2.1`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/analise-requisitos/caracteristicas-da-plataforma/) · [Princípios Gerais (`v2.2`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/analise-requisitos/principios-gerais-de-projeto/) |
| **E4–E5: Nível 1** | Questões Práticas, Storyboard 2 e Relatos N1 | [Questões Práticas (`v1.7`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/design-avaliacao-desenvolvimento/nivel-1/questoes-praticas-cronograma/) · [Storyboard 2 (`v1.2`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/design-avaliacao-desenvolvimento/nivel-1/storyboard/storyboard-eventos-presenciais/) · [Plan. Relato Storyboard (`v1.5`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/design-avaliacao-desenvolvimento/nivel-1/storyboard/planejamento-relato-resultados/) |
| **E6: Nível 2** | Bancada Física e Relato do Protótipo de Papel T2 | [Bancada T2 (`v1.1`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/design-avaliacao-desenvolvimento/nivel-2/prototipo-papel/prototipo-papel-tarefa2/) · [Relato Papel T2 (`v1.0`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/design-avaliacao-desenvolvimento/nivel-2/prototipo-papel/relato-resultados-tarefa2/) |
| **E7: Nível 3** | Protótipo Web Interativo (`HTML5/CSS3/JS`) e Relato AF T2 | [Protótipo AF T2 (`v1.0`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/design-avaliacao-desenvolvimento/nivel-3/prototipo-alta-fidelidade-tarefa2/) · [Relato AF T2 (`v1.0`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/design-avaliacao-desenvolvimento/nivel-3/relato-resultados-tarefa2/) |

_Legenda de siglas: `E1–E7` (Etapas/Entregas 1 a 7), `CF02` (Caso/Fluxo Funcional 02), `P1` (Participante 1), `HTA` (Hierarchical Task Analysis / Análise Hierárquica de Tarefas), `CTT` (ConcurTaskTrees / Árvores de Tarefas Concorrentes), `T2` (Tarefa 2), `N1` (Nível 1 de Mayhew), `HTML5` (HyperText Markup Language 5), `CSS3` (Cascading Style Sheets 3), `JS` (JavaScript), `AF` (Alta Fidelidade) e `Plan.` (Planejamento)._  
_Fonte: Elaborada por Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva e Vinicius Silva Araruna, 2026._

---

## 3. Diagnóstico Fático, Retrabalhos e Lacunas Abertas

### 3.1 Pontos Fortes e Retrabalhos Já Executados (`RW-01` a `RW-12`)
- Modelagem completa tanto em **HTA Canônica** quanto em **CTT Canônico** (`CTT-01..10 = 100% Conforme` em [analise-tarefas.md](../../analise-requisitos/analise-tarefas.md)).
- Storyboard 2 com 8 quadros e vídeos de Piloto (`K5jVAyq4hAY`) e Avaliação (`VhGgpfX9Rqk`), Bancada de Protótipo de Papel com 6 fotos reais (`prototipo-papel-tarefa2.md`) e Protótipo Web Interativo de Alta Fidelidade (`prototipo-alta-fidelidade-tarefa2.md`) com Piloto (`SzvR4D9lKaw`) e `n = 3` sessões oficiais (`Lwa7sELcy0o`, `W8rWj6q8bT8`, `6H0K1DV6WRE`), SUS médio de `90,8` e SEQ.
- Saneamento completo executado previamente nos arquivos autorais de Gustavo Antonio (`RW-01` a `RW-12`), detalhado na Seção 9 de [Entregas 1 a 8](entregas-1-a-8.md#91-retrabalhos-executados-saneamento-de-entrega-8-e-artefatos-de-gustavo-antonio).

### 3.2 Lacunas Específicas Registradas para Inspeção (Fase 4)

A **Tabela 2** sintetiza as lacunas identificadas na frente da Tarefa 2 (`CF02`) na `main` (`a4d176d`).

**Tabela 2:** Lacunas específicas constatadas na Tarefa 2 (`CF02`)

| ID / Critério | Status Atual | Localização Exata | Achado Factual | Encaminhamento |
| :--- | :---: | :--- | :--- | :--- |
| **`DEF-01`** (`E2-01`) | ❌ Não Conforme | [entrevistas.md](../../analise-requisitos/entrevistas.md) | Vídeo real da entrevista P1 pendente (placeholder removido com aviso transparente em `RW-10`). | Subir gravação no YouTube ou formalizar reposição empírica antes de `30/11`. |
| **`CN-09`, `CN-G08`, `SB-05`** | ⚠️ Incompleto | [cenarios.md](../../analise-requisitos/cenarios.md) | Os 3 cenários iniciais da E2 cobrem Dúvida, Onboarding e Pesquisa; o cenário narrativo específico de Eventos Presenciais foi formalizado apenas no Nível 1 (`storyboards.md` e `planejamento-avaliacao.md`). | Registrar explicitamente a rastreabilidade cruzada entre `cenarios.md` e `storyboards.md`. |
| **`DEC-G02`, `DEC-E04`, `RA-03`, `PP-05`, `PP-E08`** | ⚠️ Incompleto | [relato-resultados-tarefa2.md](../../design-avaliacao-desenvolvimento/nivel-2/prototipo-papel/relato-resultados-tarefa2.md) | Avaliação oficial do Protótipo de Papel contou com amostra `n = 2` (`qqxHpOO9Caw`, `bEn3f5wqhvc`), abaixo da faixa recomendada de `3 a 5` participantes (corrigido no Nível 3 para `n = 3`). | Manter registro transparente da limitação amostral do Nível 2 e contraste com o Nível 3 (`n = 3`). |

_Legenda de siglas: `DEF` (Defeito Aberto), `E2` (Entrega 2), `P1` (Participante 1), `RW` (Rework / Retrabalho), `CN` (Cenários), `CN-G` (Cenários: Critérios Gerais), `SB` (Storyboard), `DEC-G` (DECIDE: Critérios Gerais), `DEC-E` (DECIDE: Critérios da Equipe), `RA` (Relato da Avaliação), `PP` (Protótipo de Papel), `PP-E` (Protótipo de Papel: Critérios da Equipe) e `CF02` (Caso/Fluxo Funcional 02)._  
_Fonte: Elaborada por Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva e Vinicius Silva Araruna, 2026._

---

## 4. Registro Audiovisual da Autoinspeção (Fase 4 de Fagan)

A **Tabela 3** registra a sessão gravada da Fase 4 de Fagan para a Tarefa 2 (`CF02`).

**Tabela 3:** Registro audiovisual da autoinspeção da Tarefa 2 (`CF02`)

| Inspetor | Escopo | Data / Horário | Status | Link do Vídeo (YouTube Não Listado) | Marcações de Tempo |
| :--- | :--- | :---: | :---: | :--- | :--- |
| [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant) | Tarefa 2 (`CF02`: Eventos Presenciais) | 30/11/2026 | ✅ **Gravado** | [:material-youtube: Assistir no YouTube (`UOpPxWvsHzg`)](https://www.youtube.com/watch?v=UOpPxWvsHzg) | Abertura, Requisitos E1–E3, Design N1–N3 e Lacunas (`DEF-01` e amostra N2) |

_Legenda de siglas: `CF02` (Caso/Fluxo Funcional 02)._  
_Fonte: Elaborada por Gustavo Antonio Rodrigues e Silva, 2026._

---

## 5. Referência Completa de Critérios

Para consultar todos os 414 itens detalhados, acesse a [Auditoria Global (414 Itens)](auditoria-414-itens.md) ou retorne ao [Hub Central do Grupo 08](index.md).

---

## 6. Histórico de Versão

A **Tabela 4** documenta o histórico de versões desta página modular.

**Tabela 4:** Histórico de versão do documento

| Versão | Data | Descrição | Autor(es) | Revisor(es) |
| :---: | :---: | :--- | :--- | :--- |
| `1.0` | 24/11/2026 | Criação da página modular dedicada à autoinspeção da Tarefa 2 (`CF02`: Gustavo Antonio), consolidando papéis de Fagan, artefatos e lacunas. | [Vinicius Silva Araruna](https://github.com/ViniciusA05) | [Gustavo Antonio](https://github.com/gus-ant), [Edvaldo Soares](https://github.com/PajeMurici-dev) |
| `1.1` | 30/11/2026 | Vinculação da gravação da Fase 4 de Fagan da Tarefa 2 (`UOpPxWvsHzg`) na Tabela 3 (Issue `#176`). | [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant) | [Vinicius Silva Araruna](https://github.com/ViniciusA05), [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) |

_Legenda de siglas: `CF02` (Caso/Fluxo Funcional 02)._  
_Fonte: Elaborada por Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva e Vinicius Silva Araruna, 2026._

---

## 7. Referências Bibliográficas

[1] BARBOSA, Simone Diniz Junqueira et al. *Interação Humano-Computador e Experiência do Usuário*. 1. ed. Rio de Janeiro: Autopublicação, 2021.

[2] FAGAN, Michael E. Design and code inspections to reduce errors in program development. *IBM Systems Journal*, v. 15, n. 3, p. 182-211, 1976.

[3] SALES, André Barros de. *Plano de Ensino da Disciplina de Interação Humano Computador (FGA0173)*. Brasília: Universidade de Brasília, Faculdade UnB Gama (FGA), 2026.

---

## 8. Agradecimentos e Declaração de Uso de IA Generativa

Em estrita observância ao Código de Conduta da SBC (Art. 2º, §III) e às normas do Plano de Ensino (*Sales, 2026*), declara-se o uso supervisionado de Google Gemini (LLM) exclusivamente para formatação Markdown e organização tabular deste recorte, permanecendo integralmente sob responsabilidade humana o julgamento técnico e a condução da inspeção.
