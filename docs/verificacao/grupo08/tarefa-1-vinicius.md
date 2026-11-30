# Autoinspeção da Tarefa 1 (`CF01`) e Bloco Geral: Vinicius Silva Araruna

## Tabela de Contribuição e Transparência de IA Generativa

A **Tabela 0** registra as responsabilidades autorais e o uso supervisionado de Inteligência Artificial Generativa no recorte da **Tarefa 1 (`CF01`) e Bloco Geral** da autoavaliação do Grupo 08.

**Tabela 0:** Matriz de Contribuição do Recorte da Tarefa 1 (`CF01`) e Bloco Geral

| Integrante | Contribuição no Artefato | Data | Horário | Ferramenta de IA e Propósito de Uso | Hiperligação |
| :--- | :--- | :---: | :---: | :--- | :---: |
| [Vinicius Silva Araruna](https://github.com/ViniciusA05) | Estruturação do recorte da Tarefa 1 (`CF01`) e Bloco Geral, consolidação das métricas pré-rework (`93,3%` / `96,7%`), mapeamento de artefatos e levantamento de defeitos para as Fases 4 e 5 | 24/11/2026 | 17:30 - 18:30 | Google Gemini (LLM): apoio na estruturação tabular e formatação Markdown sob supervisão autoral. | [Seção 3](#3-diagnostico-fatico-pre-rework-e-defeitos-abertos) |
| [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant) | Revisão cruzada de consistência e verificação de métricas da `main` (`a4d176d`) | 24/11/2026 | 18:30 - 19:00 | Nenhuma | [Hub Grupo 08](index.md) |
| [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) | Conferência estrutural e alinhamento com o Plano de Ensino (*Sales, 2026*) | 24/11/2026 | 19:00 - 19:30 | Nenhuma | [Histórico de Versão](#6-historico-de-versao) |

_Legenda de siglas: `CF01` (Caso/Fluxo Funcional 01), `IA` (Inteligência Artificial) e `LLM` (Large Language Model / Modelo de Linguagem de Grande Porte)._  
_Fonte: Elaborada por Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva e Vinicius Silva Araruna, 2026._

---

## 1. Papéis de Fagan e Escopo da Autoinspeção

Esta página isola o escopo auditado sob responsabilidade de **Vinicius Silva Araruna** para execução da **Fase 4 (Reunião de Inspeção em vídeo)** antes da execução do retrabalho na **Fase 5**:

- **Autor, Moderador, Leitor e Inspetor (Fagan, 1976):** [Vinicius Silva Araruna](https://github.com/ViniciusA05) *(conforme Nota Metodológica de Autoinspeção Estruturada no [Hub Grupo 08](index.md#21-matriz-de-papeis-de-fagan-autoinspecao-individual-por-tarefa))*.
- **Escopo Funcional (`CF01`):** *Criação e Publicação de Tópico de Dúvida Técnica com Formatação Markdown, Categorização, Tags e Integração de IA Semântica Pré-Envio* (Persona Primária: Lucas Mendonça) + **Bloco Geral / Governança Coletiva**.
- **Desempenho Atual (Pré-Rework na commit `a4d176d`):**
  - **Tarefa 1 (`CF01`):** `364` Conformes, `26` Incompletos, `0` Não Conformes e `24` N/A em `390` aplicáveis (**`93,3%` estrita / `96,7%` ponderada**);
  - **Bloco Geral:** `372` Conformes, `28` Incompletos, `0` Não Conformes e `14` N/A em `400` aplicáveis (**`93,0%` estrita / `96,5%` ponderada**).

---

## 2. Mapa de Artefatos Auditados (Bloco Geral e Tarefa 1)

A **Tabela 1** reúne os artefatos principais do Bloco Geral e da Tarefa 1 (`CF01`) percorridos durante a inspeção.

**Tabela 1:** Artefatos principais do Bloco Geral e da Tarefa 1 (`CF01`) no Grupo 08

| Etapa / Nível | Artefato | Escopo | Versões Semânticas e Links Diretos (GitHub Pages) |
| :--- | :--- | :---: | :--- |
| **E1: Planejamento** | Equipe, Cronogramas, Sites Avaliados e Processo de Design | Geral / T1 | [Equipe (`v1.4`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/planejamento/equipe/) · [Cronograma Planejado (`v1.6`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/planejamento/cronograma-planejado/) · [Cronograma Executado (`v1.8`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/planejamento/cronograma-executado/) · [Sites Avaliados (`v1.3`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/planejamento/sites-avaliados/) · [Processo de Design (`v1.1`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/planejamento/processo-de-design/) |
| **E1–E8: Atas** | Índice de Atas e Atas 1 a 8 | Geral | [Índice de Atas (`v1.8`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/atas/) · [Ata 3 (`v1.1`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/atas/ata3/) · [Ata 4 (`v1.0`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/atas/ata4/) · [Ata 8 (`v1.1`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/atas/ata8/) |
| **E2: Requisitos** | Aspectos Éticos e TCLE, Perfil 1, Persona 1, Cenário 1 e HTA/GOMS T1 | T1 / Geral | [Aspectos Éticos (`v1.2`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/analise-requisitos/aspectos-eticos/) · [Perfil (`v2.2`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/analise-requisitos/perfil-usuario/) · [Personas (`v1.3`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/analise-requisitos/personas/) · [Cenários (`v1.3`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/analise-requisitos/cenarios/) · [Análise de Tarefas (`v1.7`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/analise-requisitos/analise-tarefas/) |
| **E3: Requisitos** | Metas de Usabilidade e Guia de Estilo | T1 / Geral | [Metas de Usabilidade (`v1.0`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/analise-requisitos/metas-de-usabilidade/) · [Guia de Estilo (`v2.2`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/analise-requisitos/guia-de-estilo/) |
| **E4–E5: Nível 1** | Planejamentos DECIDE, Storyboard 1, Piloto N1 e Relatos T1 | T1 | [Plan. Storyboard (`v1.3`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/design-avaliacao-desenvolvimento/nivel-1/storyboard/planejamento-avaliacao/) · [Storyboard T1 (`v1.2`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/design-avaliacao-desenvolvimento/nivel-1/storyboard/storyboard-topico-markdown/) · [Plan. Tarefas (`v1.2`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/design-avaliacao-desenvolvimento/nivel-1/analise-tarefas/planejamento-avaliacao/) · [Piloto N1 (`v1.5`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/design-avaliacao-desenvolvimento/nivel-1/teste-piloto/) · [Relato Storyboard (`v1.2`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/design-avaliacao-desenvolvimento/nivel-1/storyboard/relato-resultados/) · [Relato Tarefas (`v1.2`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/design-avaliacao-desenvolvimento/nivel-1/analise-tarefas/relato-resultados/) |
| **E5–E6: Nível 2** | Planejamento Papel, Piloto N2, Bancada Física T1 e Relato Papel T1 | T1 | [Plan. Papel (`v2.2`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/design-avaliacao-desenvolvimento/nivel-2/prototipo-papel/planejamento-avaliacao/) · [Piloto N2 (`v1.1`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/design-avaliacao-desenvolvimento/nivel-2/prototipo-papel/teste-piloto/) · [Bancada T1 (`v1.0`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/design-avaliacao-desenvolvimento/nivel-2/prototipo-papel/prototipo-papel-tarefa1/) · [Relato Papel T1 (`v1.1`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/design-avaliacao-desenvolvimento/nivel-2/prototipo-papel/relato-resultados/) |
| **E6–E7: Nível 3** | Planejamento AF, Protótipo Claude Design T1, Piloto N3 e Relato AF T1 | T1 | [Plan. N3 (`v1.0`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/design-avaliacao-desenvolvimento/nivel-3/planejamento-avaliacao/) · [Protótipo AF T1 (`v1.2`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/design-avaliacao-desenvolvimento/nivel-3/prototipo-alta-fidelidade/) · [Piloto N3 (`v1.2`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/design-avaliacao-desenvolvimento/nivel-3/teste-piloto/) · [Relato AF T1 (`v2.0`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/design-avaliacao-desenvolvimento/nivel-3/relato-resultados/) |
| **E8: Verificação** | Catálogo de 16 Listas e Checklists Normativos | Geral / T1 | [Catálogo 16 Listas (`v1.3`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/verificacao/listas/) · [Checklists (`v3.1`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/verificacao/lista-verificacao/) · [Entrega 8 (`v2.2`)](https://interacao-humano-computador.github.io/2026.2-Grupo08/entregas/entrega8/) |

_Legenda de siglas: `E1–E8` (Etapas/Entregas 1 a 8), `T1` (Tarefa 1), `CF01` (Caso/Fluxo Funcional 01), `TCLE` (Termo de Consentimento Livre e Esclarecido), `HTA` (Hierarchical Task Analysis / Análise Hierárquica de Tarefas), `GOMS` (Goals, Operators, Methods, and Selection Rules), `DECIDE` (Determinar objetivos, Explorar perguntas, Conhecer métodos, Identificar questões práticas, Decidir questões éticas, Avaliar/interpretar dados), `N1–N3` (Níveis 1 a 3 do Ciclo de Mayhew), `AF` (Alta Fidelidade) e `Plan.` (Planejamento)._  
_Fonte: Elaborada por Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva e Vinicius Silva Araruna, 2026._

---

## 3. Diagnóstico Fático (Pré-Rework) e Defeitos Abertos

### 3.1 Pontos Fortes Verificados
- Rastreabilidade integral de ponta a ponta desde o `Cenário 1` e `Persona 1 (Lucas Mendonça)` até `HTA + CMN-GOMS`, `Storyboard 1` (Opção B manuscrita, Piloto `e4annKBJd3I` e Oficial `_4nQ50nN7b8`), `Protótipo de Papel T1` (5 fotos reais e `n = 3` sessões: `GD2mPFl0kWI`, `283JsFGJHas`, `fGElUs-N9CM`) e `Protótipo de Alta Fidelidade T1` (7 pranchas em Claude Design, Piloto `r7vN1XWerE4` e `n = 3` sessões: `GNMJ7WGaaDE`, `-9L9zKd19d0`, `32IMt6ExSoE`, redução de `32,5%` frente ao KLM e SUS médio de `82,5`).
- `CTT-01..10` classificados como `➖ N/A` para T1 por adoção da dupla **HTA + CMN-GOMS** (cumprindo `PE-E2-11`, que exige ao menos 2 técnicas de análise de tarefas).

### 3.2 Defeitos e Incompletudes para Gravação na Fase 4 e Correção na Fase 5

A **Tabela 2** lista os defeitos reais presentes na `main` que devem ser demonstrados na gravação da inspeção (Fase 4) antes da execução do retrabalho (Fase 5).

**Tabela 2:** Defeitos e incompletudes abertos no Bloco Geral e Tarefa 1

| ID / Critério | Status Atual | Localização Exata | Defeito Constatado (Pré-Rework) | Encaminhamento (Fase 5: Retrabalho) |
| :--- | :---: | :--- | :--- | :--- |
| **`DEF-03`** (`PG-09`, `DG-08`) | ⚠️ Incompleto | [docs/atas/ata3.md](../../atas/ata3.md) (L102) | Link de gravação da Reunião Extraordinária (Ata 3) aponta para `placeholder_ata3_grupo08`. | Substituir pelo link real ou nota formal de ausência de gravação em vídeo. |
| **`DEF-04`** (`DG-01..03`, `DG-10`, `DG-11`) | ❌ Não Conforme | [observacao-avaliador.md](../../design-avaliacao-desenvolvimento/observacao-avaliador.md) e [planejamento-relato-tarefas.md](../../design-avaliacao-desenvolvimento/planejamento-relato-tarefas.md) | `observacao-avaliador.md` sem Tabela de Contribuição, Histórico, IA ou ABNT; `planejamento-relato-tarefas.md` sem ABNT. | Inserir blocos completos de governança e referências ABNT. |
| **`DEF-05`** (`DG-04`, `IE3-08`, `IE3-13`) | ⚠️ Incompleto | 23 arquivos em `docs/` (incluindo `sites-avaliados.md`, `metodologia.md`, `aspectos-eticos.md`, `metas-de-usabilidade.md`, `entrega4..6.md`) | Permanência de `_Fonte: Elaborada pelos autores, 2026._` em lugar de créditos nominais. | Substituir todas as ocorrências por fontes nominais explícitas. |
| **`PR-01`** | ⚠️ Incompleto | [docs/analise-requisitos/personas.md](../../analise-requisitos/personas.md) | Fichas das 3 personas sem fotografia realista embutida. | Inserir fotografias realistas em `docs/assets/personas/` com legenda e fonte. |
| **`PP-09` / `PP-E09`** | ⚠️ Incompleto | [prototipo-papel-tarefa1.md](../../design-avaliacao-desenvolvimento/nivel-2/prototipo-papel/prototipo-papel-tarefa1.md) | Condução solo documentada onde o facilitador operou as peças móveis. | Registrar limitação metodológica com transparência (sem alteração retroativa dos vídeos de campo). |

_Legenda de siglas: `DEF` (Defeito Aberto), `PG` (Planejamento Geral), `DG` (Desenvolvimento e Governança Geral), `IE3` (Itens da Entrega 3), `PR` (Personas), `PP` (Protótipo de Papel), `PP-E` (Protótipo de Papel: Critérios da Equipe), `IA` (Inteligência Artificial), `ABNT` (Associação Brasileira de Normas Técnicas) e `L102` (Linha 102)._  
_Fonte: Elaborada por Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva e Vinicius Silva Araruna, 2026._

> **Nota Factual sobre `GE-G10`:** Diferente do apontado inicialmente na síntese automática anterior, [guia-de-estilo.md](../../analise-requisitos/guia-de-estilo.md) já disponibiliza no topo o botão de download para `GuiaDeEstiloDiolinuxPlusGrupo08.pdf` (`docs/assets/relatorios/GuiaDeEstiloDiolinuxPlusGrupo08.pdf` presente no repositório), devendo o critério ser reclassificado como `✅ Conforme` na próxima atualização consolidada.

### 3.3 Registro do Retrabalho (Passo 5) e Delimitação do Acompanhamento (Passo 6)

Após a gravação audiovisual da Fase 4 (`bTO_ZKRyQnY`, em 27/11/2026), executou-se o **Passo 5 (Retrabalho / *Rework*)** sobre os defeitos internos da Tarefa 1 e Bloco Geral, bem como sobre os achados apontados na revisão por pares do Grupo 07. A **Tabela 2A** consolida o rastreamento completo das correções aplicadas.

**Tabela 2A:** Registro do retrabalho executado (Passo 5 de Fagan — Bloco Geral e Tarefa 1)

| ID / Achado | Origem | Severidade | Artefato(s)-Alvo | Nova Versão | Status Pós-Rework |
| :--- | :--- | :---: | :--- | :---: | :---: |
| **`DEF-01`** | Autoinspeção G08 | Baixa | [guia-de-estilo.md](../../analise-requisitos/guia-de-estilo.md) (`GE-G10`) | `v2.2` *(mantida)* | ✅ **Conforme (Já verificado)** |
| **`DEF-03`** (`PG-09`, `DG-08`) | Autoinspeção G08 | Média | [ata3.md](../../atas/ata3.md) | `v1.2` | ✅ **Corrigido** |
| **`DEF-04`** (`DG-01..03`, `DG-10..11`) | Autoinspeção G08 | Alta | [observacao-avaliador.md](../../design-avaliacao-desenvolvimento/observacao-avaliador.md), [planejamento-relato-tarefas.md](../../design-avaliacao-desenvolvimento/planejamento-relato-tarefas.md) | `v1.1` / `v1.1` | ✅ **Corrigido** |
| **`DEF-05`** (`DG-04`, `IE3-08`, `IE3-13`) | Autoinspeção G08 | Média | 23 artefatos em `docs/` (créditos nominais em legendas de fonte) | Incremento semântico | ✅ **Corrigido** |
| **`PR-01`** | Autoinspeção G08 | Média | [personas.md](../../analise-requisitos/personas.md) | `v1.4` | ✅ **Corrigido** |
| **`PE-05/13`** | Revisão Grupo 07 | Média | [aspectos-eticos.md](../../analise-requisitos/aspectos-eticos.md) | `v1.3` | ✅ **Corrigido** |
| **`PU-02..14`** | Revisão Grupo 07 | Média | [perfil-usuario.md](../../analise-requisitos/perfil-usuario.md) | `v2.3` | ✅ **Corrigido** |
| **`CE-09..15`** | Revisão Grupo 07 | Média | [cenarios.md](../../analise-requisitos/cenarios.md) | `v1.4` | ✅ **Corrigido** |
| **`PA-04/05/12/13/14/15`** | Revisão Grupo 07 | Alta | [planejamento-avaliacao.md](../../design-avaliacao-desenvolvimento/nivel-3/planejamento-avaliacao.md) | `v1.4` | ✅ **Corrigido** |
| **`RL-11/12/14/15`** | Revisão Grupo 07 | Alta | [planejamento-relato-resultados.md](../../design-avaliacao-desenvolvimento/nivel-3/planejamento-relato-resultados.md) | `v1.3` | ✅ **Corrigido** |
| **`TP-01/02/05/07/10/11/15`** | Revisão Grupo 07 | Média | [teste-piloto.md](../../design-avaliacao-desenvolvimento/nivel-3/teste-piloto.md) | `v1.3` | ✅ **Corrigido** |
| **`TU-03/12/14/15`** | Revisão Grupo 07 | Média | [relato-resultados.md](../../design-avaliacao-desenvolvimento/nivel-3/relato-resultados.md) | `v2.1` | ✅ **Corrigido** |

_Legenda de siglas: `DEF` (Defeito Aberto), `G08` (Grupo 08), `PR` (Personas), `PE` (Aspectos Éticos), `PU` (Perfil de Usuário), `CE` (Cenários), `PA` (Planejamento da Avaliação Nível 3), `RL` (Planejamento do Relato Nível 3), `TP` (Teste-Piloto Nível 3) e `TU` (Relato de Resultados Nível 3)._  
_Fonte: Elaborada por Vinicius Silva Araruna, 2026._

> **Nota Metodológica sobre a Fase 6 (Acompanhamento / *Follow-up*):**  
> Em razão do prazo oficial de encerramento da disciplina (`30/11/2026`), foi realizada a verificação editorial, de consistência documental e de integridade de hiperligações sobre os artefatos remediados do Grupo 08. Contudo, um novo ciclo completo de reinspeção formal em vídeo e o acompanhamento formal das correções nos grupos pares (`Grupo 07` e `Grupo 01`) não puderam ser executados e publicados dentro da janela do semestre letivo, permanecendo formalmente delimitados como atividade futura de *follow-up* (*Fagan, 1976; Wiegers, 2002*).

---

## 4. Registro Audiovisual da Autoinspeção (Fase 4 de Fagan)

A **Tabela 3** registra a sessão gravada da Fase 4 de Fagan para a Tarefa 1 e o Bloco Geral, seguida pelo player incorporado e pelo índice de capítulos da **Tabela 3A**.

**Tabela 3:** Registro audiovisual da autoinspeção da Tarefa 1 (`CF01`) e Bloco Geral

| Inspetor | Escopo | Data / Horário | Status | Link do Vídeo (YouTube Não Listado) | Marcações de Tempo |
| :--- | :--- | :---: | :---: | :--- | :--- |
| [Vinicius Silva Araruna](https://github.com/ViniciusA05) | Bloco Geral + Tarefa 1 (`CF01`) | 27/11/2026 (42:08) | ✅ **Gravado (Fase 4)** | [:material-youtube: Assistir no YouTube (bTO_ZKRyQnY)](https://youtu.be/bTO_ZKRyQnY) | 16 capítulos (Listas 00 a 15) abaixo |

_Legenda de siglas: `CF01` (Caso/Fluxo Funcional 01)._  
_Fonte: Elaborada por Vinicius Silva Araruna, 2026._

<div style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; max-width: 100%; margin: 1.5rem 0;">
  <iframe
    src="https://www.youtube.com/embed/bTO_ZKRyQnY"
    title="Autoinspeção Fase 4 de Fagan: Bloco Geral e Tarefa 1 (CF01) — Vinicius Silva Araruna"
    frameborder="0"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowfullscreen
    style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border-radius: 8px;">
  </iframe>
</div>

**Tabela 3A:** Índice de capítulos e hiperlinks diretos por lista de verificação (`00` a `15`)

| Capítulo / Lista | Escopo Auditado no Trecho | Minutagem | Link Direto no YouTube |
| :--- | :--- | :---: | :--- |
| **Abertura** | Abertura e Contextualização | `00:00` | [:material-play-circle-outline: Ir para `00:00`](https://youtu.be/bTO_ZKRyQnY?t=0m00s) |
| **Lista 00** | Plano de Ensino, Governança Geral e Entrega 1 | `00:42` | [:material-play-circle-outline: Ir para `00:42`](https://youtu.be/bTO_ZKRyQnY?t=0m42s) |
| **Lista 01** | Storyboard (Nível 1) | `12:04` | [:material-play-circle-outline: Ir para `12:04`](https://youtu.be/bTO_ZKRyQnY?t=12m04s) |
| **Lista 02** | Cenários de Interação | `18:02` | [:material-play-circle-outline: Ir para `18:02`](https://youtu.be/bTO_ZKRyQnY?t=18m02s) |
| **Lista 03** | Perfil do Usuário, Coleta de Dados e Aspectos Éticos | `23:49` | [:material-play-circle-outline: Ir para `23:49`](https://youtu.be/bTO_ZKRyQnY?t=23m49s) |
| **Lista 04** | Planejamento da Avaliação (Framework DECIDE e 20 Questões) | `32:22` | [:material-play-circle-outline: Ir para `32:22`](https://youtu.be/bTO_ZKRyQnY?t=32m22s) |
| **Lista 05** | Fundamentos de Teste e Qualidade (SWEBOK v4 Cap. 04) | `34:04` | [:material-play-circle-outline: Ir para `34:04`](https://youtu.be/bTO_ZKRyQnY?t=34m04s) |
| **Lista 06** | Planejamento e Relato dos Resultados da Avaliação | `34:32` | [:material-play-circle-outline: Ir para `34:32`](https://youtu.be/bTO_ZKRyQnY?t=34m32s) |
| **Lista 07** | Métodos de Avaliação de IHC | `35:15` | [:material-play-circle-outline: Ir para `35:15`](https://youtu.be/bTO_ZKRyQnY?t=35m15s) |
| **Lista 08** | Elenco de Personas | `35:27` | [:material-play-circle-outline: Ir para `35:27`](https://youtu.be/bTO_ZKRyQnY?t=35m27s) |
| **Lista 09** | Personas (Construção e Atributos) | `36:06` | [:material-play-circle-outline: Ir para `36:06`](https://youtu.be/bTO_ZKRyQnY?t=36m06s) |
| **Lista 10** | Análise Hierárquica de Tarefas (HTA) | `37:05` | [:material-play-circle-outline: Ir para `37:05`](https://youtu.be/bTO_ZKRyQnY?t=37m05s) |
| **Lista 11** | Árvores de Tarefas Concorrentes (CTT: N/A na Tarefa 1) | `37:33` | [:material-play-circle-outline: Ir para `37:33`](https://youtu.be/bTO_ZKRyQnY?t=37m33s) |
| **Lista 12** | Protótipo de Papel (Nível 2) | `37:40` | [:material-play-circle-outline: Ir para `37:40`](https://youtu.be/bTO_ZKRyQnY?t=37m40s) |
| **Lista 13** | Requisitos, Plataforma, Princípios, Metas e Guia de Estilo | `38:37` | [:material-play-circle-outline: Ir para `38:37`](https://youtu.be/bTO_ZKRyQnY?t=38m37s) |
| **Lista 14** | Protótipo de Alta Fidelidade (Nível 3) | `40:07` | [:material-play-circle-outline: Ir para `40:07`](https://youtu.be/bTO_ZKRyQnY?t=40m07s) |
| **Lista 15** | Verificação, Validação e Inspeção Formal de Fagan | `41:46` | [:material-play-circle-outline: Ir para `41:46`](https://youtu.be/bTO_ZKRyQnY?t=41m46s) |

_Legenda de siglas: `DECIDE` (Determinar objetivos, Explorar perguntas, Conhecer métodos, Identificar questões práticas, Decidir questões éticas, Avaliar/interpretar dados), `SWEBOK` (Software Engineering Body of Knowledge), `IHC` (Interação Humano-Computador), `HTA` (Hierarchical Task Analysis / Análise Hierárquica de Tarefas), `CTT` (ConcurTaskTrees / Árvores de Tarefas Concorrentes) e `N/A` (Não Aplicável)._  
_Fonte: Elaborada por Vinicius Silva Araruna, 2026._

---

## 5. Referência Completa de Critérios

Para consultar os 414 itens detalhados um a um, acesse a [Auditoria Global (414 Itens)](auditoria-414-itens.md) ou retorne ao [Hub Central do Grupo 08](index.md).

---

## 6. Histórico de Versão

A **Tabela 4** documenta o histórico de versões desta página modular.

**Tabela 4:** Histórico de versão do documento

| Versão | Data | Descrição | Autor(es) | Revisor(es) |
| :---: | :---: | :--- | :--- | :--- |
| `1.0` | 24/11/2026 | Criação da página modular dedicada à autoinspeção da Tarefa 1 (`CF01`) e Bloco Geral, estruturando papéis de Fagan, artefatos auditados e defeitos pré-rework. | [Vinicius Silva Araruna](https://github.com/ViniciusA05) | [Gustavo Antonio](https://github.com/gus-ant), [Edvaldo Soares](https://github.com/PajeMurici-dev) |
| `1.1` | 28/11/2026 | Registro do vídeo oficial da Fase 4 de Fagan (`bTO_ZKRyQnY`, 27/11/2026, `42:08`), inclusão do player incorporado e da tabela de capítulos com hiperlinks diretos para as 16 listas (`Tabela 3A`). | [Vinicius Silva Araruna](https://github.com/ViniciusA05) | [Gustavo Antonio](https://github.com/gus-ant), [Edvaldo Soares](https://github.com/PajeMurici-dev) |
| `1.2` | 29/11/2026 | Inclusão da Seção 3.3 com o registro do retrabalho da Fase 5 (`Tabela 2A`, cobrindo `DEF-01`, `DEF-03..05`, `PR-01` e achados `PE/PU/CE/PA/RL/TP/TU` do Grupo 07) e da Nota Metodológica delimitando a Fase 6 (*Follow-up*) perante o encerramento do semestre (`30/11/2026`). | [Vinicius Silva Araruna](https://github.com/ViniciusA05) | [Gustavo Antonio](https://github.com/gus-ant), [Edvaldo Soares](https://github.com/PajeMurici-dev) |

_Legenda de siglas: `CF01` (Caso/Fluxo Funcional 01)._  
_Fonte: Elaborada por Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva e Vinicius Silva Araruna, 2026._

---

## 7. Referências Bibliográficas

[1] BARBOSA, Simone Diniz Junqueira et al. *Interação Humano-Computador e Experiência do Usuário*. 1. ed. Rio de Janeiro: Autopublicação, 2021.

[2] FAGAN, Michael E. Design and code inspections to reduce errors in program development. *IBM Systems Journal*, v. 15, n. 3, p. 182-211, 1976.

[3] SALES, André Barros de. *Plano de Ensino da Disciplina de Interação Humano Computador (FGA0173)*. Brasília: Universidade de Brasília, Faculdade UnB Gama (FGA), 2026.

[4] WIEGERS, Karl E. *Peer Reviews in Software: A Practical Guide*. Boston: Addison-Wesley, 2002.

---

## 8. Agradecimentos e Declaração de Uso de IA Generativa

Em estrita observância ao Código de Conduta da SBC (Art. 2º, §III) e às normas do Plano de Ensino (*Sales, 2026*), declara-se o uso supervisionado de Google Gemini (LLM) exclusivamente para formatação Markdown e organização tabular deste recorte, permanecendo integralmente sob responsabilidade humana o julgamento técnico e a condução da inspeção.
