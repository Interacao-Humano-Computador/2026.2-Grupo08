# Roteiro de Observação do Avaliador

## Matriz de Contribuição e Declaração de Uso de IA Generativa

A Tabela 0 apresenta a matriz de responsabilidades pela elaboração, revisão e governança editorial deste roteiro de observação, bem como a declaração de uso de Inteligência Artificial Generativa.

**Tabela 0** — Matriz de Contribuição e Uso de IA Generativa

| Integrante | Atribuição no Artefato | Data | Ferramenta de IA Utilizada | Propósito do Uso de IA |
| :--- | :--- | :---: | :--- | :--- |
| [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) | **Autor Principal**: Definição do roteiro de observação silenciosa, métricas de tempo, marcadores de hesitação/erro e modelo CSV para a Tarefa 3 (Grade de Disponibilidade e Agendamento). | 13/10/2026 | — | Elaboração técnica sem uso de IA generativa. |
| [Vinicius Silva Araruna](https://github.com/ViniciusA05) | **Revisor e Governança Editorial**: Revisão por pares, contextualização no Ciclo de Vida de Mayhew, estruturação das tabelas normativas e padronização bibliográfica ABNT. | 29/11/2026 | Google Gemini (LLM) | Apoio na formatação Markdown de tabelas, legendas de siglas e revisão de normas ABNT. |

_Legenda de siglas: `CSV` (Comma-Separated Values), `IA` (Inteligência Artificial), `LLM` (Large Language Model) e `ABNT` (Associação Brasileira de Normas Técnicas)._  
_Fonte: Elaborada por Edvaldo Soares Brasileiro Filho e Vinicius Silva Araruna, 2026._

---

## 1. Introdução

No **Ciclo de Vida da Engenharia de Usabilidade de Mayhew (1999)**, as atividades de design, avaliação e desenvolvimento demandam instrumentos objetivos de coleta de dados empíricos durante os testes com usuários. No contexto do **Fórum Diolinux Plus**, a avaliação da Tarefa 3 (*Grade de Disponibilidade e Agendamento de Dúvidas e Mentorias*) exige que o avaliador registre comportamentos observáveis sem interferir no fluxo natural de execução do participante (BARBOSA et al., 2021; RUBIN; CHISNELL, 2008).

Este roteiro padroniza a observação em campo e o registro estruturado de tempos, hesitações, erros e severidade de problemas segundo a escala de Nielsen (1994), em conformidade com as diretrizes da disciplina de Interação Humano-Computador (SALES, 2026).

---

## 2. Objetivo

Registrar de forma sistemática as ações, hesitações, erros e tempos de execução dos participantes durante a sessão de teste de tarefas no Fórum Diolinux Plus.

---

## 3. Instruções para o Avaliador

Durante a condução do ensaio, o avaliador deve seguir rigorosamente os procedimentos operacionais abaixo:

- Observe silenciosamente o participante enquanto ele executa a tarefa.
- Anote, a cada ação relevante, o tempo (em segundos) desde o início da tarefa.
- Marque **H** quando houver hesitação perceptível (ex.: o usuário pausa por mais de 2 s sem avançar).
- Marque **E** quando o usuário cometer um erro (ex.: clicar em botão errado, inserir busca inválida).
- Avalie a **severidade** do problema encontrado usando a escala Nielsen 0–4 (NIELSEN, 1994).
- Priorize correções de acordo com a gravidade e frequência.

A Tabela 1 sintetiza os marcadores de observação e os graus da escala de severidade adotados no registro em campo.

**Tabela 1** — Marcadores de Observação e Escala de Severidade (Nielsen, 1994)

| Código / Grau | Categoria | Critério Operacional de Registro |
| :---: | :--- | :--- |
| **H** | Hesitação | Pausa perceptível superior a 2 s sem avanço na tarefa ou releitura repetida de rótulos. |
| **E** | Erro | Ação incorreta que desvia o usuário do caminho esperado (clique errado ou entrada inválida). |
| **0** | Severidade 0 | Não é considerado um problema de usabilidade (*nice-to-have*). |
| **1** | Severidade 1 | Problema cosmético: pequeno incômodo, sem necessidade imediata de correção. |
| **2** | Severidade 2 | Problema menor: afeta a eficiência, com prioridade baixa/média de correção. |
| **3** | Severidade 3 | Problema maior: dificulta significativamente a tarefa ou gera erros frequentes. |
| **4** | Severidade 4 | Catástrofe de usabilidade: impede a conclusão da tarefa e exige correção imediata. |

_Legenda de siglas: `H` (Hesitação), `E` (Erro) e `s` (segundos)._  
_Fonte: Elaborada por Edvaldo Soares Brasileiro Filho e Vinicius Silva Araruna com base em Nielsen (1994) e Rubin e Chisnell (2008), 2026._

---

## 4. Modelo de Planilha de Registro (CSV)

O bloco a seguir apresenta a estrutura padrão do arquivo CSV utilizado para consolidar os dados observados durante os testes da Tarefa 3:

```csv
Tarefa,Tempo (s),Hesitação (Y/N),Erro (Y/N),Severidade (0-4),Prioridade (Alta/Média/Baixa)
"Localizar botão de agendamento no perfil",6,Y,N,2,Média
"Selecionar bloco livre na matriz semanal",11,N,Y,2,Alta
"Preencher formulário da dúvida técnica",18,N,N,1,Baixa
"Confirmar reserva e verificar bloqueio",4,N,N,0,Baixa
```

> Salve a planilha como `observacao-avaliador.csv` e mantenha-a no diretório `docs/design-avaliacao-desenvolvimento/assets/observacao/`.

---

## Histórico de Versão

A Tabela 2 documenta o histórico evolutivo e a revisão por pares deste roteiro de observação.

**Tabela 2** — Histórico de Versão

| Versão | Data | Descrição Detalhada da Modificação | Autor(es) | Revisor(es) |
| :---: | :---: | :--- | :--- | :--- |
| `1.0` | 13/10/2026 | Elaboração inicial do roteiro de observação do avaliador e modelo de planilha CSV para a Tarefa 3. | [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) | [Vinicius Silva Araruna](https://github.com/ViniciusA05) |
| `1.1` | 29/11/2026 | Adequação de governança editorial: inclusão da Tabela 0, introdução contextualizada em Mayhew, Tabela 1 com marcadores e escala de Nielsen, referências ABNT e declaração de uso de IA. | [Vinicius Silva Araruna](https://github.com/ViniciusA05) | [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) |

_Legenda de siglas: `CSV` (Comma-Separated Values), `ABNT` (Associação Brasileira de Normas Técnicas) e `IA` (Inteligência Artificial)._  
_Fonte: Elaborada por Edvaldo Soares Brasileiro Filho e Vinicius Silva Araruna, 2026._

---

## Referências Bibliográficas

- BARBOSA, Simone Diniz Junqueira et al. *Interação Humano-Computador e Experiência do Usuário*. 1. ed. Rio de Janeiro: Autopublicação, 2021.
- NIELSEN, Jakob. *Usability Engineering*. San Francisco: Morgan Kaufmann Publishers, 1994.
- RUBIN, Jeffrey; CHISNELL, Dana. *Handbook of Usability Testing: How to Plan, Design, and Conduct Effective Tests*. 2. ed. Indianapolis: Wiley Publishing, 2008.
- SALES, André Barros de. *Plano de Ensino da Disciplina de Interação Humano Computador*. Brasília: Universidade de Brasília, Faculdade UnB Gama (FGA), 2026.

---

## Agradecimentos e Declaração de Uso de IA Generativa

Os autores agradecem aos participantes voluntários da comunidade acadêmica da FGA/UnB que colaboraram nos ensaios de usabilidade do Fórum Diolinux Plus. Na revisão editorial deste documento, foi utilizado o modelo Google Gemini (LLM) exclusivamente para apoio na formatação tabular em Markdown, padronização de legendas de siglas e conferência das referências bibliográficas segundo a ABNT. Todo o conteúdo metodológico e os critérios de observação foram definidos e validados pelos autores.
