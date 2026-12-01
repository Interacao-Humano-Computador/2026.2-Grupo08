# Entrega 2: Perfil do Usuário, Aspectos Éticos e Análise de Tarefas

## Tabela de Contribuição e Transparência no Uso de IA Generativa

A Tabela 1 apresenta a matriz de governança, divisão de atribuições e declaração ética de uso de ferramentas de inteligência artificial generativa na elaboração e consolidação da Entrega 2.

**Tabela 1** — Matriz de Contribuição e Uso de IA Generativa da Entrega 2

| Integrante | Atribuição no Artefato | Data | Ferramenta de IA Utilizada | Propósito do Uso de IA |
| :--- | :--- | :---: | :--- | :--- |
| [Vinicius Silva Araruna](https://github.com/ViniciusA05) | Perfil do Usuário 1, Aspectos Éticos e TCLE, Elenco de Personas e Persona 1 (Lucas Mendonça), Cenário 1, Tarefa 1 (`CF01` — HTA e CMN-GOMS), Listas de Verificação (`LV-01` a `LV-04`), Ata 4 e inspeção da Etapa 2 do Grupo 07 | 25/09/2026 a 28/09/2026 | Google Gemini (LLM) | Apoio na formatação sintática de tabelas Markdown, diagramas Mermaid e revisão ABNT. |
| [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant) | Coautoria no Perfil do Usuário, Persona 2 (Carlos Eduardo), Cenário 2, modelagem integral da Tarefa 2 (`CF02` — Criação de Eventos Presenciais com HTA e CTT), inspeção e gravação em vídeo da Etapa 2 do Grupo 07 e consolidação executiva desta síntese | 25/09/2026 a 19/11/2026 | Google Gemini (LLM) | Apoio na estruturação sintática de tabelas Markdown e diagramas Mermaid (HTA/CTT). |
| [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) | Coautoria em Aspectos Éticos, Perfil do Usuário 3, Persona 3 (Mariana Ribeiro), Cenário 3, modelagem da Tarefa 3 (`CF03` — HTA e CTT/GOMS) e revisão cruzada por pares | 25/09/2026 a 28/09/2026 | Google Gemini (LLM) | Apoio na estruturação sintática dos diagramas Mermaid e tabelas de análise de tarefas. |

_Fonte: Elaborada por Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva e Vinicius Silva Araruna, 2026._

---

## 1. Introdução

A **Entrega 2** inaugura a **Fase 1 (Análise de Requisitos)** do Ciclo de Vida da Engenharia de Usabilidade de Deborah Mayhew (1999) sobre o **Fórum Diolinux Plus**. O foco desta etapa consiste em compreender empiricamente quem são os usuários da comunidade (por meio de questionário e entrevistas), estabelecer as salvaguardas bioéticas e legais da pesquisa envolvendo seres humanos (Resolução CNS nº 510/2016, LGPD e TCLE), modelar o elenco de personas e cenários de interação e decompor formalmente as tarefas centrais utilizando **HTA (Análise Hierárquica de Tarefas)**, **CMN-GOMS** e **CTT (Árvores de Tarefas Concorrentes)**.

!!! info "Reavaliação Global na Etapa 8 (Fase 4 de Fagan: Registro em Vídeo)"
    Uma auditoria global da Fase 4 de Fagan foi conduzida na Etapa 8 sobre os artefatos desta entrega e sobre a inspeção por pares correspondente:

    - **Artefatos do Grupo 08 — Geral + T1 ([`bTO_ZKRyQnY`, 42:08](https://youtu.be/bTO_ZKRyQnY))**: [18:02](https://youtu.be/bTO_ZKRyQnY?t=18m02s), [23:49](https://youtu.be/bTO_ZKRyQnY?t=23m49s), [35:27](https://youtu.be/bTO_ZKRyQnY?t=35m27s), [37:05](https://youtu.be/bTO_ZKRyQnY?t=37m05s).
    - **Artefatos do Grupo 08 — T3 (`CF03`, [`fhSPEVU0mYI`, 16:11](https://youtu.be/fhSPEVU0mYI))**: [03:00](https://youtu.be/fhSPEVU0mYI?t=3m00s), [04:13](https://youtu.be/fhSPEVU0mYI?t=4m13s), [09:20](https://youtu.be/fhSPEVU0mYI?t=9m20s), [10:50](https://youtu.be/fhSPEVU0mYI?t=10m50s), [11:15](https://youtu.be/fhSPEVU0mYI?t=11m15s).
    - **Inspeção do Grupo 07 — Geral + T1 ([`bZ7z7KnKq4E`, 52:03](https://youtu.be/bZ7z7KnKq4E))**: Cenários (`Lista 02`: [15:31](https://youtu.be/bZ7z7KnKq4E?t=15m31s)), Perfil/Coleta/Ética (`Lista 03`: [21:12](https://youtu.be/bZ7z7KnKq4E?t=21m12s)), Elenco/Personas (`Listas 08 e 09`: [35:28](https://youtu.be/bZ7z7KnKq4E?t=35m28s), [36:30](https://youtu.be/bZ7z7KnKq4E?t=36m30s)) e HTA/CTT (`Listas 10 e 11`: [38:11](https://youtu.be/bZ7z7KnKq4E?t=38m11s), [39:37](https://youtu.be/bZ7z7KnKq4E?t=39m37s)).
    - **Inspeção do Grupo 07 — T3 Leonardo ([`fPrKip7Ow2s`, 14:11](https://youtu.be/fPrKip7Ow2s))**: Cenários (`Lista 02`: [02:30](https://youtu.be/fPrKip7Ow2s?t=2m30s)), Perfil/Coleta/Ética (`Lista 03`: [03:23](https://youtu.be/fPrKip7Ow2s?t=3m23s)), Elenco/Personas (`Listas 08 e 09`: [07:48](https://youtu.be/fPrKip7Ow2s?t=7m48s), [08:41](https://youtu.be/fPrKip7Ow2s?t=8m41s)) e HTA/CTT (`Listas 10 e 11`: [09:05](https://youtu.be/fPrKip7Ow2s?t=9m05s), [09:25](https://youtu.be/fPrKip7Ow2s?t=9m25s)).

---

## 2. Matriz de Rastreabilidade dos Artefatos da Entrega 2

A Tabela 2 lista todos os artefatos produzidos para a Entrega 2, indicando seus autores, revisores e hiperligações diretas na documentação.

**Tabela 2** — Matriz de Rastreabilidade dos Artefatos da Entrega 2

| Área Temática | Artefato Metodológico | Descrição do Conteúdo Técnico | Autor(es) | Revisor(es) |
| :--- | :--- | :--- | :--- | :--- |
| **Ética e LGPD** | [Aspectos Éticos e TCLE](../analise-requisitos/aspectos-eticos.md) | Os 4 princípios bioéticos (Autonomia, Beneficência, Não-Maleficência e Justiça), Resolução CNS nº 510/2016, LGPD, minuta completa do TCLE e Script Oral de 60s. | [Vinicius Silva Araruna](https://github.com/ViniciusA05), [Edvaldo Soares](https://github.com/PajeMurici-dev) | [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant) |
| **Elicitação** | [Perfil do Usuário](../analise-requisitos/perfil-usuario.md) | Levantamento empírico (questionário e entrevistas), agrupamento por atributos do Cap. 8 de Barbosa & Silva (2021) e definição de 3 perfis funcionais. | [Vinicius Silva Araruna](https://github.com/ViniciusA05), [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant), [Edvaldo Soares](https://github.com/PajeMurici-dev) | [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) |
| **Modelagem** | [Personas e Elenco](../analise-requisitos/personas.md) | Elenco consolidado com 1 Persona Primária (Lucas Mendonça), 2 Personas Secundárias (Carlos Eduardo e Mariana Ribeiro) e 1 Antipersona (Robô Spammer). | [Vinicius Silva Araruna](https://github.com/ViniciusA05), [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant), [Edvaldo Soares](https://github.com/PajeMurici-dev) | [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant) |
| **Modelagem** | [Cenários de Interação](../analise-requisitos/cenarios.md) | Narrativas contextuais detalhadas para as tarefas de publicação com Markdown/IA (`CF01`), eventos presenciais (`CF02`) e agendamento/busca (`CF03`). | [Vinicius Silva Araruna](https://github.com/ViniciusA05), [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant), [Edvaldo Soares](https://github.com/PajeMurici-dev) | [Vinicius Silva Araruna](https://github.com/ViniciusA05) |
| **Tarefas** | [Análise de Tarefas (HTA, CMN-GOMS e CTT)](../analise-requisitos/analise-tarefas.md) | Modelagem completa das Tarefas 1 (Vinicius — HTA + CMN-GOMS), 2 (Gustavo — HTA + CTT) e 3 (Edvaldo — HTA + CTT) no padrão da Tabela 8.4 de Barbosa & Silva (2021). | [Vinicius Silva Araruna](https://github.com/ViniciusA05), [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant), [Edvaldo Soares](https://github.com/PajeMurici-dev) | [Vinicius Silva Araruna](https://github.com/ViniciusA05), [Gustavo Antonio](https://github.com/gus-ant) |
| **Teoria e L.V.** | [Conteúdo da Disciplina e Listas de Verificação](../analise-requisitos/conteudo-disciplina.md) | Fundamentação teórica canônica com citações diretas e listas de verificação (`LV-01` a `LV-05`) aplicadas aos artefatos do time. | [Vinicius Silva Araruna](https://github.com/ViniciusA05), [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant), [Edvaldo Soares](https://github.com/PajeMurici-dev) | [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant) |
| **Auditoria (-1)** | [Inspeção da Etapa 2 do Grupo 07](../verificacao/grupo07/etapa2.md) | Auditoria técnica e de conformidade dos artefatos da Etapa 2 do Grupo 07 (PCI Concursos), acompanhada de vídeo e PDF oficial. | [Vinicius Silva Araruna](https://github.com/ViniciusA05), [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant) | [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant) |

_Fonte: Elaborada por Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva e Vinicius Silva Araruna, 2026._

---

## 3. Registros Audiovisuais, Relatório PDF e Ata da Etapa 2

A Tabela 3 consolida os links de acesso às gravações no YouTube (em modo "Não Listado"), ao relatório em PDF e à ata de reunião da Etapa 2.

**Tabela 3** — Registros Audiovisuais e Documentais da Entrega 2

| Atividade / Gravação |Link de Acesso |
| :--- | :--- |
| **Apresentação em Vídeo (Entrega 2 — Grupo 08)** | [Assistir no YouTube (wyh15MvU-3c)](https://youtu.be/wyh15MvU-3c) |
| **Vídeo de Avaliação do Grupo -1 (Grupo 07 — Etapa 2)** | [Assistir no YouTube (1Aobj09jrYo)](https://youtu.be/1Aobj09jrYo) *(Vinicius Silva Araruna e Gustavo Antonio Rodrigues e Silva)* |
| **Relatório Oficial de Inspeção em PDF (Grupo 07 — Etapa 2)** | [:material-file-pdf-box: Baixar PDF (PCI Concursos)](../assets/relatorios/ProjetoPerfilPersonasAnaTarefasPlanejjamentoPCIConcursos.pdf) |
| **Reunião de Alinhamento e Reestruturação (Ata 4)** | [Ata 4 — Alinhamento Entrega 2](../atas/ata4.md) \| [Gravação no YouTube (OANTQ0KYoYk)](https://youtu.be/OANTQ0KYoYk) |

_Fonte: Elaborada por Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva e Vinicius Silva Araruna, 2026._

---

## 4. Histórico de Versão

A Tabela 4 documenta o histórico de modificações desta página de síntese da Entrega 2.

**Tabela 4** — Histórico de versão do documento

| Versão | Data | Descrição Detalhada da Alteração | Autor(es) | Revisor(es) |
| :---: | :---: | :--- | :--- | :--- |
| `1.0` | 27/09/2026 | Criação inicial da página de síntese da Entrega 2 com links para os artefatos de análise de requisitos, vídeo de apresentação e avaliação do Grupo 07. | [Vinicius Silva Araruna](https://github.com/ViniciusA05), [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant) | [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) |
| `2.0` | 19/11/2026 | Saneamento pós-auditoria (Entrega 8): inclusão da Tabela de Contribuição e IA Generativa no topo (Tabela 1), Matriz de Rastreabilidade detalhada por autor e revisor (Tabela 2), consolidação dos links audiovisuais e PDFs (Tabela 3), fontes nominais explícitas, Histórico de Versão e Referências ABNT. | [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant) | [Vinicius Silva Araruna](https://github.com/ViniciusA05), [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) |

_Fonte: Elaborada por Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva e Vinicius Silva Araruna, 2026._

---

## 5. Referências Bibliográficas

[1] BARBOSA, Simone Diniz Junqueira et al. *Interação Humano-Computador e Experiência do Usuário*. 1. ed. Rio de Janeiro: Autopublicação, 2021.

[2] MAYHEW, Deborah J. *The Usability Engineering Lifecycle: A Practitioner's Handbook for User Interface Design*. San Francisco: Morgan Kaufmann, 1999.

[3] SALES, André Barros de. *Plano de Ensino da Disciplina de Interação Humano-Computador*. Brasília: Universidade de Brasília, Faculdade UnB Gama (FGA), 2026.

---

## Agradecimentos e Uso de Inteligência Artificial (IA) Generativa

Durante a padronização visual das matrizes de rastreabilidade e formatação sintática em Markdown desta página de síntese, contou-se com o apoio supervisionado de Inteligência Artificial Generativa (Google Gemini). Todo o levantamento de perfil, diretrizes éticas, modelagem de personas, cenários e árvores de tarefas (HTA, CMN-GOMS e CTT) foram concebidos, executados e auditados pelos discentes autores do Grupo 08.
