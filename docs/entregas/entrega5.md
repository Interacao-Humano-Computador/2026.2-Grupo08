# Entrega 5: Relato dos Resultados (Nível 1) e Planejamento do Protótipo de Papel (Nível 2)

## Tabela de Contribuição e Uso de IA Generativa

A Tabela 1 apresenta a matriz de responsabilidades e atribuições na consolidação da síntese da Entrega 5.

**Tabela 1** — Matriz de Contribuição da Entrega 5

| Integrante | Atribuição no Artefato | Data | Ferramenta de IA Utilizada | Propósito do Uso de IA |
| :--- | :--- | :---: | :--- | :--- |
| [Vinicius Silva Araruna](https://github.com/ViniciusA05) | **Tech Lead / PO**: Estruturação geral da síntese da Entrega 5, coordenação do Planejamento do Protótipo de Papel (Nível 2), consolidação dos relatos da Tarefa 1 (Markdown e IA Semântica) e checagem de rigor normativo. | 24/10/2026 | Google Gemini (LLM) | Apoio na estruturação Markdown, padronização tabular e validação de referências ABNT. |
| [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant) | **Coautor e Avaliador**: Consolidação dos resultados da avaliação da Tarefa 2 (Eventos Presenciais — CF02), integração do Storyboard 2, condução e gravação síncrona da apresentação da Entrega 5 (22:30 - 22:44), redação da Ata 7 e revisão metodológica da Entrega 5. | 25/10/2026 | Google Gemini (LLM) | Suporte na estruturação Markdown e checagem de hiperligações. |
| [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) | **Coautor e Avaliador**: Consolidação dos resultados da avaliação da Tarefa 3 (Grade de Disponibilidade e Agendamento), condução e gravação síncrona da apresentação da Entrega 5 (22:30 - 22:44), revisão dos instrumentos de observação e validação de consistência. | 25/10/2026 | — | Apresentação síncrona, elaboração e validação de conteúdo. |

_Fonte: Elaborada por Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva e Vinicius Silva Araruna, 2026._

---

## 1. Introdução

Esta página consolida os resultados e artefatos metodológicos desenvolvidos pelo **Grupo 08** na **Entrega 5** da disciplina de Interação Humano-Computador (FGA0173), sob orientação do Prof. Dr. André Barros de Sales, na Faculdade UnB Gama (FGA/UnB).

Conforme estabelecido pelo **Ciclo de Vida de Deborah Mayhew (1999)** e pelo Plano de Ensino da disciplina (*Sales, 2026, p. 5 e 12*), a Entrega 5 cumpre uma dupla função estratégica no processo de Engenharia de Usabilidade:

1. **Conclusão Formativa do Nível 1 (Modelagem Conceitual e Baixa Fidelidade):** Consolidação dos dados empíricos colhidos nas sessões presenciais com discentes voluntários, formalizados no **Relato dos Resultados da Avaliação do Storyboard** e no **Relato dos Resultados da Avaliação da Análise de Tarefas**, com mapeamento minucioso dos problemas encontrados classificados pela escala de severidade de Nielsen (0 a 4);
2. **Projeção e Planejamento do Nível 2 (Padrões de Design e Prototipação em Papel):** Formulação completa do **Planejamento da Avaliação do Protótipo de Papel** e do **Planejamento do Relato dos seus Resultados**, preparando a esteira de testes formativos para validar componentes, navegação e modais antes do desenvolvimento de protótipos de alta fidelidade.

!!! info "Reavaliação Global na Etapa 8 (Fase 4 de Fagan: Registro em Vídeo)"
    Uma auditoria global da Fase 4 de Fagan foi conduzida na Etapa 8 sobre os artefatos desta entrega e sobre a inspeção por pares correspondente:

    - **Artefatos do Grupo 08 — Geral + T1 ([`bTO_ZKRyQnY`, 42:08](https://youtu.be/bTO_ZKRyQnY))**: [34:32](https://youtu.be/bTO_ZKRyQnY?t=34m32s), [37:40](https://youtu.be/bTO_ZKRyQnY?t=37m40s).
    - **Artefatos do Grupo 08 — T3 (`CF03`, [`fhSPEVU0mYI`, 16:11](https://youtu.be/fhSPEVU0mYI))**: [07:40](https://youtu.be/fhSPEVU0mYI?t=7m40s), [12:00](https://youtu.be/fhSPEVU0mYI?t=12m00s).
    - **Inspeção do Grupo 01 — Geral + T1 ([`AnF4fOPFRJw`, 47:06](https://youtu.be/AnF4fOPFRJw))**: Storyboard (`Lista 01`: [05:48](https://youtu.be/AnF4fOPFRJw?t=5m48s)), Planejamento/Relato (`Lista 06`: [21:12](https://youtu.be/AnF4fOPFRJw?t=21m12s)) e Protótipo de Papel (`Lista 12`: [32:12](https://youtu.be/AnF4fOPFRJw?t=32m12s)).
    - **Inspeção do Grupo 01 — T3 Lucas Sales ([`A43-3t5ugoc`, 14:42](https://youtu.be/A43-3t5ugoc))**: Storyboard (`Lista 01`: [01:50](https://youtu.be/A43-3t5ugoc?t=1m50s)), Planejamento/Relato (`Lista 06`: [05:55](https://youtu.be/A43-3t5ugoc?t=5m55s)) e Protótipo de Papel (`Lista 12`: [09:40](https://youtu.be/A43-3t5ugoc?t=9m40s)).

---

## 2. Artefatos Metodológicos Produzidos na Entrega 5

A Tabela 2 relaciona todos os artefatos constitutivos da Entrega 5, com indicação de seus autores, revisores e links diretos para a documentação técnica no repositório.

**Tabela 2** — Artefatos metodológicos da Entrega 5 do Grupo 08

| Categoria / Fase | Artefato Metodológico | Descrição Sintética | Autor(es) Principal(is) | Revisor(es) |
| :--- | :--- | :--- | :--- | :--- |
| **Nível 1 — Storyboard** | [Relato dos Resultados do Storyboard](../design-avaliacao-desenvolvimento/nivel-1/storyboard/relato-resultados.md) | Consolidação empírica das sessões de Storyboard, análise qualitativa de P01 a P08, severidade de Nielsen e recomendações de reprojeto | [Vinicius Silva Araruna](https://github.com/ViniciusA05) | [Gustavo Antonio](https://github.com/gus-ant), [Edvaldo Soares](https://github.com/PajeMurici-dev) |
| **Nível 1 — Tarefas** | [Relato dos Resultados da Análise de Tarefas](../design-avaliacao-desenvolvimento/nivel-1/analise-tarefas/relato-resultados.md) | Análise de discrepâncias de planos lógicos (PT01 a PT08), validação de regras CMN-GOMS e refatoração da HTA | [Vinicius Silva Araruna](https://github.com/ViniciusA05) | [Gustavo Antonio](https://github.com/gus-ant), [Edvaldo Soares](https://github.com/PajeMurici-dev) |
| **Nível 1 — Piloto** | [Protocolo e Resultados do Teste-Piloto](../design-avaliacao-desenvolvimento/nivel-1/teste-piloto.md) | Relatório de calibração instrumental (áudio, enquadramento de pranchas e TCLE em 52s) com cláusula mandatória de isolamento dos dados | [Vinicius Silva Araruna](https://github.com/ViniciusA05) | [Gustavo Antonio](https://github.com/gus-ant), [Edvaldo Soares](https://github.com/PajeMurici-dev) |
| **Nível 1 — Planejamentos** | [Planejamento da Avaliação do Storyboard](../design-avaliacao-desenvolvimento/nivel-1/storyboard/planejamento-avaliacao.md) | Framework DECIDE com roteiro semiestruturado, questões práticas, dimensões de Scott Klemmer e script oral do TCLE | [Vinicius Silva Araruna](https://github.com/ViniciusA05), [Gustavo Antonio](https://github.com/gus-ant) | [Edvaldo Soares](https://github.com/PajeMurici-dev) |
| **Nível 1 — Planejamentos** | [Planejamento do Relato do Storyboard](../design-avaliacao-desenvolvimento/nivel-1/storyboard/planejamento-relato-resultados.md) | Diretrizes para consolidação analítica, catalogação de erros e priorização de correções de Storyboards | [Vinicius Silva Araruna](https://github.com/ViniciusA05) | [Gustavo Antonio](https://github.com/gus-ant), [Edvaldo Soares](https://github.com/PajeMurici-dev) |
| **Nível 1 — Planejamentos** | [Planejamento da Avaliação da Análise de Tarefas](../design-avaliacao-desenvolvimento/nivel-1/analise-tarefas/planejamento-avaliacao.md) | Protocolo de percurso cognitivo guiado (*Task Walkthrough*), objetivos, perguntas investigativas e roteiro de validação | [Vinicius Silva Araruna](https://github.com/ViniciusA05) | [Edvaldo Soares](https://github.com/PajeMurici-dev), [Gustavo Antonio](https://github.com/gus-ant) |
| **Nível 1 — Planejamentos** | [Planejamento do Relato da Análise de Tarefas](../design-avaliacao-desenvolvimento/nivel-1/analise-tarefas/planejamento-relato-resultados.md) | Matriz de discrepâncias entre modelo concebido e mental, taxonomia de erros de plano e reprojeto | [Vinicius Silva Araruna](https://github.com/ViniciusA05) | [Edvaldo Soares](https://github.com/PajeMurici-dev), [Gustavo Antonio](https://github.com/gus-ant) |
| **Nível 2 — Protótipo de Papel** | [Planejamento da Avaliação do Protótipo de Papel](../design-avaliacao-desenvolvimento/nivel-2/prototipo-papel/planejamento-avaliacao.md) | Framework DECIDE para prototipação em papel, papéis da equipe (facilitador e "computador humano"), tarefas de teste e checklist de 15 critérios | [Vinicius Silva Araruna](https://github.com/ViniciusA05) | [Gustavo Antonio](https://github.com/gus-ant), [Edvaldo Soares](https://github.com/PajeMurici-dev) |
| **Nível 2 — Protótipo de Papel** | [Planejamento do Relato do Protótipo de Papel](../design-avaliacao-desenvolvimento/nivel-2/prototipo-papel/planejamento-relato-resultados.md) | Estrutura formal para documentação de inconsistências em papel, métricas de eficiência de Mayhew e plano de reprojeto | [Vinicius Silva Araruna](https://github.com/ViniciusA05) | [Gustavo Antonio](https://github.com/gus-ant), [Edvaldo Soares](https://github.com/PajeMurici-dev) |
| **Nível 2 — Tarefa 3 (Agendamento)** | [Planejamento do Protótipo de Papel (Agendamento)](../design-avaliacao-desenvolvimento/nivel-2/prototipo-papel/planejamento-avaliacao-agendamento.md) | Framework DECIDE para prototipação em papel da grade de horários, papéis, roteiro e checklist de 15 critérios | [Edvaldo Soares](https://github.com/PajeMurici-dev) | [Vinicius Silva Araruna](https://github.com/ViniciusA05), [Gustavo Antonio](https://github.com/gus-ant) |
| **Nível 2 — Tarefa 3 (Agendamento)** | [Relato dos Resultados do Protótipo de Papel (Agendamento)](../design-avaliacao-desenvolvimento/nivel-2/prototipo-papel/relato-resultados-agendamento.md) | Avaliação empírica com 3 participantes (G.C, L.P.A, O.M.T.P), vídeos de teste-piloto e avaliação, severidade de Nielsen e reprojeto | [Edvaldo Soares](https://github.com/PajeMurici-dev) | [Vinicius Silva Araruna](https://github.com/ViniciusA05), [Gustavo Antonio](https://github.com/gus-ant) |

_Fonte: Elaborada por Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva e Vinicius Silva Araruna, 2026._

---

## 3. Registros Audiovisuais da Entrega 5

Em atendimento às diretrizes pedagógicas da disciplina (*Sales, 2026*), esta seção consolida as gravações em vídeo da Entrega 5 publicadas no YouTube sob o regime Não Listado. A equipe organizou as apresentações contemplando a **Apresentação Oficial da Entrega 5** (conduzida síncronamente pelos discentes Gustavo Antonio e Edvaldo Soares, abordando a visão geral, os relatos empíricos de Nível 1 e o planejamento do Protótipo de Papel de Nível 2) e as apresentações complementares individuais.

### 3.1 Apresentação Oficial da Entrega 5 (Gustavo Antonio e Edvaldo Soares)

A Tabela 3 apresenta os dados cadastrais da gravação da apresentação oficial da Entrega 5, cobrindo os artefatos de Nível 1 e Nível 2 das 3 tarefas da equipe.

**Tabela 3** — Metadados da apresentação oficial da Entrega 5

| Atributo | Detalhamento |
| :--- | :--- |
| **Link do Vídeo no YouTube** | [Assistir Apresentação no YouTube (Não Listado): https://youtu.be/KO4E0UjvhOw](https://youtu.be/KO4E0UjvhOw) |
| **Integrantes Participantes na Gravação** | [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant), [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) *(com apresentação dos artefatos de autoria de [Vinicius Silva Araruna](https://github.com/ViniciusA05))* |
| **Objeto de Avaliação** | Relato de Resultados de Storyboard e Tarefas (Nível 1) e Planejamento do Protótipo de Papel e seu Relato (Nível 2) |
| **Data da Gravação** | 25/10/2026 |
| **Horário da Gravação** | 22:30 às 22:44h |
| **Duração** | 14 minutos |
| **Ambiente de Gravação** | Sessão síncrona remota via Google Meet com compartilhamento dos artefatos oficiais na Wiki |
| **Ata de Reunião Vinculada** | [Ata 7 — Gravação da Apresentação da Entrega 5](../atas/ata7.md) |

_Fonte: Elaborada por Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva e Vinicius Silva Araruna, 2026._

#### Reprodução Audiovisual da Apresentação Oficial

<div style="text-align: center; margin: 1.5rem 0;" markdown="1">
  <iframe width="100%" height="450" src="https://www.youtube-nocookie.com/embed/KO4E0UjvhOw" title="Apresentação Oficial da Entrega 5 - Grupo 08 - IHC 2026.2" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="border-radius: 8px; max-width: 800px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);"></iframe>
  <p style="font-size: 0.85rem; color: #64748B; margin-top: 0.5rem;"><strong>Vídeo 1</strong> — Gravação oficial da apresentação da Entrega 5 (Nível 1 e Nível 2). <em>Fonte: Elaborada por Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva e Vinicius Silva Araruna, 2026.</em></p>
  <p style="font-size: 0.9rem; margin-top: 0.25rem;"><a href="https://youtu.be/KO4E0UjvhOw" target="_blank" rel="noopener noreferrer">Assistir diretamente no YouTube (Não Listado): https://youtu.be/KO4E0UjvhOw</a></p>
</div>

---

### 3.2 Apresentação Individual da Tarefa 1 — Vinicius Silva Araruna

A Tabela 4 apresenta os dados cadastrais da gravação da apresentação individual conduzida por Vinicius Silva Araruna, abordando a modelagem da Tarefa 1, a avaliação de Storyboard e HTA com discente voluntário e o planejamento do Protótipo de Papel via Framework DECIDE.

**Tabela 4** — Metadados da apresentação individual da Tarefa 1 (Vinicius Silva Araruna)

| Atributo | Detalhamento |
| :--- | :--- |
| **Apresentador Responsável** | [Vinicius Silva Araruna](https://github.com/ViniciusA05) (Tech Lead / PO) |
| **Funcionalidade Mapeada** | `CF01` / `F01` — Criação e Publicação de Tópico de Dúvida com Tags, Formatação Markdown e IA Semântica Pré-Envio |
| **Escopo de Nível 1 Coberto** | • Storyboard 1 em papel A4 (Opção B - 300 DPI, 8 quadros e Klemmer)<br>• Teste-Piloto instrumental solo (52s, isolamento total de dados)<br>• Avaliação de campo presencial com discente J.V.S (CIC/UnB)<br>• Matriz de Problemas e Severidade de Nielsen (PROB-ST-01/02 e PROB-AT-01/02) |
| **Escopo de Nível 2 Coberto** | • Planejamento da Avaliação do Protótipo de Papel (Framework DECIDE)<br>• Separação estrita de papéis: Facilitador vs. Computador Humano<br>• Roteiro de tarefas táteis com cartão destacável da IA e split-view<br>• Planejamento do Relato de Resultados e transição para o Nível 3 |
| **Data da Gravação** | 25/10/2026 |
| **Ambiente de Gravação** | Gravação individual audiovisual com compartilhamento de tela e pranchas físicas |
| **Link do Vídeo no YouTube** | [Assistir Apresentação Individual no YouTube (Não Listado)](https://youtu.be/cRSrm-Zc2no) |

_Fonte: Elaborada por [Vinicius Silva Araruna](https://github.com/ViniciusA05), 2026._

#### Reprodução Audiovisual da Apresentação Individual (Vinicius Silva Araruna)

<div style="text-align: center; margin: 1.5rem 0;">
    <iframe width="100%" height="450" src="https://www.youtube-nocookie.com/embed/cRSrm-Zc2no" title="Apresentação Individual da Entrega 5 - Tarefa 1 - Vinicius Silva Araruna - Grupo 08 - IHC 2026.2" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="border-radius: 8px; max-width: 800px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);"></iframe>
    <p style="font-size: 0.85rem; color: #64748B; margin-top: 0.5rem;"><strong>Vídeo 2</strong> — Apresentação individual da Entrega 5 conduzida por Vinicius Silva Araruna (Tarefa 1: Markdown, Tags e IA Semântica). <em>Fonte: Vinicius Silva Araruna, 2026.</em></p>
    <p style="font-size: 0.9rem; margin-top: 0.25rem;"><a href="https://youtu.be/cRSrm-Zc2no" target="_blank" rel="noopener noreferrer">Assistir diretamente no YouTube: https://youtu.be/cRSrm-Zc2no</a></p>
</div>

---

### 3.3 Quadro Consolidado das Gravações da Entrega 5

A Tabela 5 consolida o mapeamento dos registros audiovisuais de apresentação e avaliações de campo da equipe na Entrega 5.

**Tabela 5** — Registro consolidado das gravações audiovisuais da Entrega 5

| Modalidade / Escopo | Responsável(is) | Funcionalidade Mapeada | Status | Registro no YouTube |
| :--- | :--- | :--- | :---: | :--- |
| **Apresentação Oficial da Entrega 5** | [Gustavo Antonio](https://github.com/gus-ant), [Edvaldo Soares](https://github.com/PajeMurici-dev) | Consolidação integrada da Entrega 5 (Nível 1 e Nível 2) | 🟢 Concluído | [Assistir no YouTube (KO4E0UjvhOw)](https://youtu.be/KO4E0UjvhOw) |
| **Apresentação Individual — Tarefa 1** | [Vinicius Silva Araruna](https://github.com/ViniciusA05) | Criação de Tópico com Tags, Markdown e IA Semântica (CF01) | 🟢 Concluído | [Assistir no YouTube (cRSrm-Zc2no)](https://youtu.be/cRSrm-Zc2no) |
| **Avaliação de Campo — Tarefa 2** | [Gustavo Antonio](https://github.com/gus-ant) | Criação de Eventos Presenciais da Comunidade (CF02) | 🟢 Concluído | [Assistir no YouTube (VhGgpfX9Rqk)](https://youtu.be/VhGgpfX9Rqk) |
| **Avaliação de Campo — Tarefa 3 (Nível 1)** | [Edvaldo Soares](https://github.com/PajeMurici-dev) | Grade de Agendamento e Dúvidas / Mentorias | 🟢 Concluído | [Assistir no YouTube (gqZ3yJ3ZYUc)](https://youtu.be/gqZ3yJ3ZYUc) |
| **Teste-Piloto Protótipo de Papel — Tarefa 3 (Nível 2)** | [Edvaldo Soares](https://github.com/PajeMurici-dev) | Simulação mecânica em papel do Agendamento de Horários | 🟢 Concluído | [Assistir no YouTube (EJp9UOi7vvo)](https://youtu.be/EJp9UOi7vvo) |
| **Avaliação Protótipo de Papel — Tarefa 3 (P1: G.C)** | [Edvaldo Soares](https://github.com/PajeMurici-dev) | Avaliação presencial do Protótipo de Papel com P1 (G.C) | 🟢 Concluído | [Assistir no YouTube (9bIvD6fS8NU)](https://youtu.be/9bIvD6fS8NU) |
| **Avaliação Protótipo de Papel — Tarefa 3 (P2: L.P.A)** | [Edvaldo Soares](https://github.com/PajeMurici-dev) | Avaliação presencial do Protótipo de Papel com P2 (L.P.A) | 🟢 Concluído | [Assistir no YouTube (A2332bwnapc)](https://youtu.be/A2332bwnapc) |
| **Avaliação Protótipo de Papel — Tarefa 3 (P3: O.M.T.P)** | [Edvaldo Soares](https://github.com/PajeMurici-dev) | Avaliação presencial do Protótipo de Papel com P3 (O.M.T.P) | 🟢 Concluído | [Assistir no YouTube (DVX80C-Fvlc)](https://youtu.be/DVX80C-Fvlc) |

_Fonte: Elaborada por Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva e Vinicius Silva Araruna, 2026._

---

### 3.4 Destaques das Narrativas dos Storyboards da Equipe
- **Storyboard 1 (Vinicius Silva Araruna):** [Acessar Storyboard 1](../design-avaliacao-desenvolvimento/storyboards.md#storyboard-1-topico-markdown) — Redação técnica com Markdown e tags assistida por IA semântica pré-envio.
- **Storyboard 2 (Gustavo Antonio Rodrigues e Silva):** [Acessar Storyboard 2](../design-avaliacao-desenvolvimento/storyboards.md#2-storyboard-2-criacao-e-divulgacao-de-workshop-presencial-de-linux-gustavo-antonio) — Organização e divulgação de workshop presencial de Linux com mapa interativo e credenciamento.
- **Storyboard 3 (Edvaldo Soares Brasileiro Filho):** [Acessar Storyboard 3](../design-avaliacao-desenvolvimento/storyboards.md#4-storyboard-3-grade-de-disponibilidade-e-agendamento-de-reunioes-no-forum-diolinux-edvaldo-soares) — Disponibilização e reserva de horários em grade interativa para mentoria e resolução de problemas de inicialização.

_Fonte: Elaborada por Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva e Vinicius Silva Araruna, 2026._

---

## 4. Consolidação das Entregas Individuais por Funcionalidade

A Tabela 5 sintetiza a distribuição das funcionalidades prioritárias sob responsabilidade de cada integrante da equipe, articulando os artefatos de Nível 1 e Nível 2 entregues e os principais achados derivados das avaliações formativas com discentes.

**Tabela 5** — Síntese das funcionalidades avaliadas, artefatos de Nível 1/2 e achados de usabilidade

| Integrante | Funcionalidade Avaliada | Modelagem de Nível 1 (Storyboard e HTA) | Avaliação de Campo e Piloto | Planejamento de Nível 2 (Protótipo de Papel) | Principais Problemas Diagnosticados (Nielsen) | Recomendações de Reprojeto para Nível 2 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Vinicius Silva Araruna** | Composição de Tópico com Tags, Markdown e IA Semântica (`CF01`) | [Storyboard 1 (8 quadros A4)](../design-avaliacao-desenvolvimento/storyboards.md#storyboard-1-topico-markdown) e HTA Canônica com regras CMN-GOMS | • [Teste-Piloto Solo (52s)](../design-avaliacao-desenvolvimento/nivel-1/teste-piloto.md)<br>• [Relato do Storyboard](../design-avaliacao-desenvolvimento/nivel-1/storyboard/relato-resultados.md)<br>• [Relato de Tarefas](../design-avaliacao-desenvolvimento/nivel-1/analise-tarefas/relato-resultados.md)<br>• Sessão S01/T01 com J.V.S (CIC) | • [Planejamento da Avaliação DECIDE](../design-avaliacao-desenvolvimento/nivel-2/prototipo-papel/planejamento-avaliacao.md)<br>• [Planejamento do Relato](../design-avaliacao-desenvolvimento/nivel-2/prototipo-papel/planejamento-relato-resultados.md)<br>• Facilitador vs. Computador Humano | • Risco de apreensão quanto ao bloqueio do envio pela IA (Severidade 2)<br>• Ausência de botão para preencher tags automaticamente (Severidade 2)<br>• Precedência rígida entre preenchimento do título/tags e descrição do problema (Severidade 1) | • Inserir botão neutro de envio direto ignorando sugestões<br>• Incluir botão de preenchimento automático de tags sugeridas (1 clique)<br>• Flexibilizar o Plano 0: `1 > (2 + 3) > 4 > 5` |
| **Gustavo Antonio Rodrigues e Silva** | Criação e Divulgação de Workshop Presencial (`CF02`) | [Storyboard 2 (8 quadros A4)](../design-avaliacao-desenvolvimento/storyboards.md#2-storyboard-2-criacao-e-divulgacao-de-workshop-presencial-de-linux-gustavo-antonio) e HTA de Eventos Presenciais | • [Teste-Piloto](../design-avaliacao-desenvolvimento/nivel-1/teste-piloto.md)<br>• [Relato do Storyboard](../design-avaliacao-desenvolvimento/nivel-1/storyboard/relato-resultados.md)<br>• Sessão S02 com L.C.F | • [Planejamento do Protótipo de Papel](../design-avaliacao-desenvolvimento/nivel-2/prototipo-papel/planejamento-avaliacao.md)<br>• Roteiro de tarefas de eventos presenciais | • Dúvida transitória sobre ajuste fino de pin no mapa (Severidade 2)<br>• Falta de confirmação imediata de raio visual (Severidade 2) | • Adicionar autocompletar com geolocalização e raio visual no mapa interativo |
| **Edvaldo Soares Brasileiro Filho** | Grade de Disponibilidade e Agendamento de Dúvidas / Mentorias (`CF03`) | [Storyboard 3 (8 quadros)](../design-avaliacao-desenvolvimento/storyboards.md#4-storyboard-3-grade-de-disponibilidade-e-agendamento-de-reunioes-no-forum-diolinux-edvaldo-soares) e Modelagem HTA/CTT de Agendamento | • [Teste-Piloto](../design-avaliacao-desenvolvimento/nivel-1/teste-piloto.md)<br>• [Relato do Storyboard](../design-avaliacao-desenvolvimento/nivel-1/storyboard/relato-resultados.md)<br>• [Relato de Tarefas](../design-avaliacao-desenvolvimento/nivel-1/analise-tarefas/relato-resultados.md)<br>• Sessão S03/T03 com G.H.R | • [Planejamento do Protótipo de Papel (Agendamento)](../design-avaliacao-desenvolvimento/nivel-2/prototipo-papel/planejamento-avaliacao-agendamento.md)<br>• [Relato dos Resultados (Agendamento)](../design-avaliacao-desenvolvimento/nivel-2/prototipo-papel/relato-resultados-agendamento.md)<br>• Avaliação com 3 participantes (G.C, L.P.A, O.M.T.P) | • Falta de identificação explícita de fuso horário na grade (Severidade 1)<br>• Contraste entre slots livres e ocupados precisa de legenda (Severidade 2)<br>• Desejo de anexar logs no formulário (Severidade 2) | • Incluir rótulo explicativo de fuso (GMT-3) e legenda de status no topo da grade<br>• Adicionar campo opcional de anexo de log<br>• Inserir confirmação com feedback imediato de agendamento |

_Fonte: Elaborada por Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva e Vinicius Silva Araruna, 2026._

---

## 5. Projeção e Insumos para o Nível 2 (Prototipação em Papel)

As recomendações elicitadas na fase de Nível 1 atuam como requisitos diretos para a confecção dos **Protótipos de Papel**, permitindo testar com discentes:
1. **Modais Móveis em Papel:** O componente de IA pré-envio será confeccionado em cartão destacável com layout não-obstrutivo;
2. **Preview Lado a Lado do Markdown:** Simulação em papel com folha dividida entre código fonte e resultado renderizado;
3. **Seleção de Horários e Mapa em Papel:** Interface de grade de calendário e componentes de pinagem para validação rápida de layout;
4. **Simulação Interativa com o "Computador Humano":** Permite testar as regras de transição de telas e tempo de resposta perceptual percebido pelo usuário.

---

## 6. Histórico de Versão

A Tabela 6 documenta a evolução histórica desta página de consolidação.

**Tabela 6** — Histórico de Versão

| Versão | Data | Descrição Detalhada da Modificação | Autor(es) | Revisor(es) |
| :---: | :---: | :--- | :--- | :--- |
| `1.0` | 18/10/2026 | Estrutura preliminar da Entrega 5. | [Vinicius Silva Araruna](https://github.com/ViniciusA05) | [Gustavo Antonio](https://github.com/gus-ant) |
| `1.1` | 22/10/2026 | Estruturação completa da página de síntese da Entrega 5, incorporação da matriz de artefatos de Nível 1 e Nível 2, destaque do Storyboard 2 (Gustavo Antonio) em 300 DPI e consolidação das referências. | [Gustavo Antonio](https://github.com/gus-ant) | [Vinicius Silva Araruna](https://github.com/ViniciusA05) |
| `1.2` | 24/10/2026 | Consolidação completa da Entrega 5: integração dos Relatos de Resultados de Storyboard e Análise de Tarefas (Nível 1), incorporação do Planejamento do Protótipo de Papel (Nível 2), tabela de artefatos com links diretos, container de vídeo da equipe e mapeamento de reprojeto dos 3 membros ativos. | [Vinicius Silva Araruna](https://github.com/ViniciusA05) | [Gustavo Antonio](https://github.com/gus-ant), [Edvaldo Soares](https://github.com/PajeMurici-dev) |
| `1.3` | 25/10/2026 | Sincronização com a develop: harmonização dos links de Storyboard 1, 2 e 3 (Grade de Agendamento) e resolução de conflitos de merge. | [Gustavo Antonio](https://github.com/gus-ant) | [Vinicius Silva Araruna](https://github.com/ViniciusA05) |
| `1.4` | 25/10/2026 | Estruturação dinâmica da Entrega 5 com integração da Apresentação Individual da Tarefa 1 (Vinicius Silva Araruna), consolidação da matriz de artefatos de Nível 1 e 2 por integrante e container de vídeo dedicado. | [Vinicius Silva Araruna](https://github.com/ViniciusA05) | [Gustavo Antonio](https://github.com/gus-ant) |
| `1.5` | 25/10/2026 | Incorporação da gravação oficial da apresentação da Entrega 5 no YouTube (KO4E0UjvhOw), metadados da sessão realizada por Gustavo Antonio e Edvaldo Soares (22:30 às 22:44), vinculação da Ata 7 e inserção do player audiovisual. | [Gustavo Antonio](https://github.com/gus-ant) | [Edvaldo Soares](https://github.com/PajeMurici-dev) |

_Fonte: Elaborada por Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva e Vinicius Silva Araruna, 2026._

---

## 7. Referências Bibliográficas (ABNT)

[1] BARBOSA, Simone Diniz Junqueira; SILVA, Bruno Santana da; SILVEIRA, Milene Selbach; GASPARINI, Isabela; DARIN, Ticianne; BARBOSA, Gabriel Diniz Junqueira. *Interação Humano-Computador e Experiência do Usuário*. Rio de Janeiro: Autopublicação, 2021. ISBN 978-65-00-19677-1.

[2] KLEMMER, Scott. *Storyboards, Paper Prototypes and Mockups*. Videoaula do curso "Human-Computer Interaction Design". University of California, San Diego / UC Berkeley, disponibilizado via Coursera. Disponível em: <https://www.youtube.com/watch?v=h2H3oIQtddU>. Acesso em: 13 out. 2026.

[3] MAYHEW, Deborah J. *The Usability Engineering Lifecycle: a practitioner's handbook for user interface design*. San Francisco: Morgan Kaufmann Publishers, 1999.

[4] NIELSEN, Jakob. *Usability Engineering*. San Francisco: Morgan Kaufmann Publishers, 1994.

[5] ROGERS, Yvonne; SHARP, Helen; PREECE, Jennifer. *Design de Interação: além da interação humano-computador*. 3. ed. Porto Alegre: Bookman, 2013.

[6] SALES, André Barros de. *Plano de Ensino da Disciplina de Interação Humano Computador*. Brasília: Universidade de Brasília, Faculdade UnB Gama (FGA), 2026.

[7] SNYDER, Carolyn. *Paper Prototyping: The Fast and Easy Way to Design and Refine User Interfaces*. San Francisco: Morgan Kaufmann Publishers, 2003.

---

## Agradecimentos e Uso de Inteligência Artificial (IA) Generativa

Durante a organização do roteiro e tabelas deste documento, utilizou-se suporte supervisionado de Inteligência Artificial Generativa (LLM) exclusivamente para estruturação sintática de Markdown e alinhamento visual de colunas. As narrativas de uso, definições de personas e decisões de interface foram concebidas e validadas pelos discentes autores.
