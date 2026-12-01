# Planejamento do Relato dos Resultados da Avaliação da Análise de Tarefas

## Matriz de Contribuição e Declaração de Uso de IA Generativa

A Tabela 0 apresenta a matriz de responsabilidades pela elaboração, revisão e governança editorial deste planejamento de relato dos resultados da avaliação, incluindo o registro de uso de Inteligência Artificial Generativa.

**Tabela 0** — Matriz de Contribuição e Uso de IA Generativa

| Integrante | Atribuição no Artefato | Data | Ferramenta de IA Utilizada | Propósito do Uso de IA |
| :--- | :--- | :---: | :--- | :--- |
| [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) | **Autor Principal**: Definição dos objetivos do relato, perfil dos participantes, tarefas HTA testadas (Tarefa 3), classificação de severidade, propostas de correção e condução das gravações em vídeo. | 13/10/2026 – 24/10/2026 | — | Elaboração técnica e condução empírica sem uso de IA generativa. |
| [Vinicius Silva Araruna](https://github.com/ViniciusA05) | **Revisor e Governança Editorial**: Revisão por pares, contextualização no Ciclo de Vida de Mayhew, numeração e legenda das tabelas, referências bibliográficas ABNT e declaração de uso de IA. | 29/11/2026 | Google Gemini (LLM) | Apoio na estruturação tabular em Markdown, padronização de legendas e conferência de citações ABNT. |

_Legenda de siglas: `HTA` (Hierarchical Task Analysis), `IA` (Inteligência Artificial), `LLM` (Large Language Model) e `ABNT` (Associação Brasileira de Normas Técnicas)._  
_Fonte: Elaborada por Edvaldo Soares Brasileiro Filho e Vinicius Silva Araruna, 2026._

---

## 1. Introdução

No **Ciclo de Vida da Engenharia de Usabilidade de Mayhew (1999)**, o planejamento do relato dos resultados conecta a coleta de dados da avaliação de tarefas às decisões concretas de reprojeto da interface. No projeto do **Fórum Diolinux Plus**, este artefato orienta a consolidação dos achados empíricos obtidos na avaliação da Tarefa 3 (*Grade de Disponibilidade e Agendamento de Dúvidas e Mentorias*), assegurando rastreabilidade entre objetivos formativos, evidências observadas e recomendações priorizadas pela escala de severidade de Nielsen (1994), em consonância com Barbosa et al. (2021), Rubin e Chisnell (2008) e o plano da disciplina (SALES, 2026).

---

## 2. Objetivos

- Consolidar os achados da avaliação de usabilidade realizada nas tarefas do HTA.
- Evidenciar os principais problemas encontrados e propor melhorias concretas.
- Fornecer um documento estruturado que sirva de base para a redação do relatório final da entrega 4.

---

## 3. Perfil dos Participantes / Avaliadores

- **Participantes**: estudantes de graduação em áreas de Computação/Engenharia, com idade entre 18 e 28 anos, usuários habituais de ambientes web.
- **Avaliadores**: membro da equipe de desenvolvimento (Edvaldo Soares Brasileiro Filho) e professor orientador, com experiência em avaliação heurística e análise de tarefas.

---

## 4. Tarefas HTA Testadas (Tarefa 3 – Grade de Disponibilidade e Agendamento)

A Tabela 1 lista as quatro subtarefas derivadas da análise hierárquica de tarefas (HTA) selecionadas para o teste empírico da funcionalidade de agendamento no Fórum Diolinux Plus.

**Tabela 1** — Subtarefas HTA Avaliadas na Tarefa 3

| # | Tarefa (HTA) |
| :---: | :--- |
| 1 | Localizar botão de agendamento no perfil do mentor |
| 2 | Inspecionar matriz semanal e selecionar bloco de horário vago |
| 3 | Preencher formulário de descrição da dúvida técnica e ambiente |
| 4 | Confirmar agendamento e verificar bloqueio do slot na grade |

_Legenda de siglas: `HTA` (Hierarchical Task Analysis)._  
_Fonte: Elaborada por Edvaldo Soares Brasileiro Filho e Vinicius Silva Araruna, 2026._

---

## 5. Classificação de Severidade (Escala Nielsen 0–4)

Para priorizar as intervenções de interface após a coleta de dados, os problemas identificados são categorizados conforme os cinco níveis da escala de severidade de Jakob Nielsen (1994), apresentados na Tabela 2.

**Tabela 2** — Classificação de Severidade de Problemas de Usabilidade (Nielsen, 1994)

| Severidade | Descrição |
| :---: | :--- |
| 0 | Não é um problema (*nice-to-have*) |
| 1 | Pequeno incômodo, impacto mínimo |
| 2 | Problema moderado, afeta eficiência |
| 3 | Problema sério, impede a tarefa ou gera erros frequentes |
| 4 | Catástrofe, bloqueia a tarefa completamente |

_Legenda de siglas: `0–4` (Graus da Escala de Severidade de Nielsen)._  
_Fonte: Elaborada por Edvaldo Soares Brasileiro Filho e Vinicius Silva Araruna com base em Nielsen (1994), 2026._

---

## 6. Propostas de Correção

- **Localização da grade**: destacar botão primário e badge de disponibilidade no perfil (severidade 2).
- **Seleção de horários**: aumentar área de toque dos blocos para atender à Lei de Fitts e indicar status por cor WCAG (severidade 2).
- **Prevenção de conflitos**: aplicar lock temporário de 3 minutos no slot durante o preenchimento do formulário (severidade 3).
- **Confirmação e integração**: exibir toast com link da sala de reunião e exportação para calendário `.ics` (severidade 1).

---

## 7. Registro Audiovisual da Avaliação (Tarefa 3)

A gravação integral da sessão de avaliação da Tarefa 3 (Grade de Disponibilidade e Agendamento de Dúvidas e Mentorias), conduzida por Edvaldo Soares, está disponibilizada no YouTube em modo Não Listado:

<div style="text-align: center; margin: 1.5rem 0;">
    <iframe width="100%" height="450" src="https://www.youtube-nocookie.com/embed/gqZ3yJ3ZYUc" title="Avaliação da Tarefa 3 (Grade de Disponibilidade e Agendamento) - Edvaldo Soares" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="border-radius: 8px; max-width: 800px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);"></iframe>
    <p style="font-size: 0.85rem; color: #64748B; margin-top: 0.5rem;"><strong>Vídeo 1</strong> — Sessão de avaliação da Tarefa 3 conduzida por Edvaldo Soares. <em>Fonte: Edvaldo Soares Brasileiro Filho, 2026.</em></p>
    <p style="font-size: 0.9rem; margin-top: 0.25rem;"><a href="https://youtu.be/gqZ3yJ3ZYUc" target="_blank" rel="noopener noreferrer">Assistir diretamente no YouTube: https://youtu.be/gqZ3yJ3ZYUc</a></p>
</div>

Adicionalmente, a gravação do ensaio do **Teste-Piloto** executado para calibração do roteiro e dos instrumentos de avaliação pode ser acessada em:
- [Assistir ao Teste-Piloto no YouTube (Não Listado)](https://youtu.be/1F409M-E850)

---

## Histórico de Versão

A Tabela 3 documenta o histórico evolutivo deste artefato.

**Tabela 3** — Histórico de Versão

| Versão | Data | Descrição Detalhada da Modificação | Autor(es) | Revisor(es) |
| :---: | :---: | :--- | :--- | :--- |
| `1.0` | 13/10/2026 | Estruturação inicial do planejamento do relato de tarefas. | [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) | [Vinicius Silva Araruna](https://github.com/ViniciusA05) |
| `1.1` | 22/10/2026 | Atualização do escopo para Grade de Disponibilidade e Agendamento (Tarefa 3) e propostas de correção baseadas na escala de Nielsen. | [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) | [Vinicius Silva Araruna](https://github.com/ViniciusA05) |
| `1.2` | 24/10/2026 | Inserção dos registros audiovisuais da avaliação oficial e do teste-piloto no YouTube conduzidos por Edvaldo Soares. | [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) | [Vinicius Silva Araruna](https://github.com/ViniciusA05) |
| `1.3` | 29/11/2026 | Adequação de governança editorial: inclusão da Tabela 0, introdução contextualizada em Mayhew, numeração e legendas das Tabelas 1 e 2, referências ABNT e declaração de uso de IA. | [Vinicius Silva Araruna](https://github.com/ViniciusA05) | [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) |

_Legenda de siglas: `HTA` (Hierarchical Task Analysis), `ABNT` (Associação Brasileira de Normas Técnicas) e `IA` (Inteligência Artificial)._  
_Fonte: Elaborada por Edvaldo Soares Brasileiro Filho e Vinicius Silva Araruna, 2026._

---

## Referências Bibliográficas

- BARBOSA, Simone Diniz Junqueira et al. *Interação Humano-Computador e Experiência do Usuário*. 1. ed. Rio de Janeiro: Autopublicação, 2021.
- NIELSEN, Jakob. *Usability Engineering*. San Francisco: Morgan Kaufmann Publishers, 1994.
- RUBIN, Jeffrey; CHISNELL, Dana. *Handbook of Usability Testing: How to Plan, Design, and Conduct Effective Tests*. 2. ed. Indianapolis: Wiley Publishing, 2008.
- SALES, André Barros de. *Plano de Ensino da Disciplina de Interação Humano Computador*. Brasília: Universidade de Brasília, Faculdade UnB Gama (FGA), 2026.

---

## Agradecimentos e Declaração de Uso de IA Generativa

Os autores agradecem aos participantes voluntários e ao professor orientador pelas contribuições durante o planejamento e execução dos ensaios da Tarefa 3. Na etapa de revisão editorial deste documento, utilizou-se o modelo Google Gemini (LLM) para apoio na formatação de tabelas em Markdown, elaboração das legendas de siglas e conferência das referências bibliográficas em conformidade com a ABNT. Todo o planejamento avaliativo, as subtarefas HTA e as propostas de correção foram produzidos e validados pelos autores.
