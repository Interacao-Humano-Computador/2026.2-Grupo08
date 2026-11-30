# Planejamento da Avaliação da Prototipação de Alta Fidelidade (Nível 3)

## Tabela de Contribuição e Transparência no Uso de Inteligência Artificial Generativa

A Tabela 1 apresenta a matriz de governança, divisão de atribuições e declaração ética de uso de inteligência artificial generativa na estruturação deste planejamento da avaliação de alta fidelidade no Figma (Nível 3), com detalhamento completo da esteira da Tarefa 1 (Vinicius Silva Araruna) e parametrização modular para acolhimento das Tarefas 2 e 3.

**Tabela 1** — Matriz de Contribuição do Planejamento da Avaliação de Alta Fidelidade

| Integrante | Atribuição no Artefato | Data | Horário | Ferramenta de IA Utilizada | Propósito do Uso de IA |
| :--- | :--- | :---: | :---: | :--- | :--- |
| [Vinicius Silva Araruna](https://github.com/ViniciusA05) | **Autor Principal / Tech Lead**: Estruturação geral pelo Framework DECIDE, fundamentação teórica de alta fidelidade (Mayhew, Rubin & Chisnell, Brooke, Nielsen), definição metodológica dos testes no Figma, roteiro interativo da Tarefa 1, métricas vinculadas ao KLM e Metas de Usabilidade, justificativa matemática amostral de Nielsen & Landauer, TCLE oral de 60s, protocolo do teste-piloto e lista de verificação de 15 itens normativos. | 31/10/2026 | 20:30 - 21:40 | Google Gemini (LLM) | Apoio na estruturação das matrizes Markdown, conferência de hiperligações relativas e validação de referências ABNT. |
| [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant) | **Coautor e Avaliador (Tarefa 2)**: Parametrização completa da avaliação de alta fidelidade da Tarefa 2 (Eventos Presenciais): formulação das perguntas investigativas (Tabela 2b), modelagem do cenário de uso (8.4) e do roteiro sequencial de tarefas no Protótipo Interativo Web (8.5) incorporando os feedbacks da avaliação em papel. | 11/11/2026 | 15:00 - 15:35 | Google Gemini (LLM) | Apoio na estruturação de tabelas e validação de equações de usabilidade. |
| [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) | **Coautor e Avaliador (Tarefa 3) / Revisor Metodológico**: Parametrização completa da avaliação de alta fidelidade da Tarefa 3 (`CF03` — Grade de Disponibilidade e Agendamento): formulação das perguntas investigativas (`Tabela 2c`), arquitetura de telas no Claude Design (`Seção 6.2.3`), cenário de uso (`Seção 8.6`), roteiro sequencial de interação (`Seção 8.7`) e revisão cruzada de conformidade. | 25/11/2026 | 00:15 - 01:00 | Google Gemini (LLM) | Apoio na estruturação de tabelas Markdown e alinhamento normativo com as Seções 6.2 e 8. |

_Fonte: Elaborada por Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva e Vinicius Silva Araruna, 2026._

---

## 1. Introdução e Contextualização do Nível 3 de Mayhew

No **Ciclo de Vida da Engenharia de Usabilidade de Deborah Mayhew (1999)**, a transição para o **Nível 3 (Design Detalhado e Prototipação Computacional de Alta Fidelidade)** representa o estágio final de refinamento interativo antes da implementação definitiva do produto em código de produção.

Nesta etapa, o projeto abandona a simulação mecânica de pranchas em papel (Nível 2) e ganha materialidade interativa na ferramenta **Figma** (Tarefas 1 e 3) e em **código executável Web (HTML5/CSS3/JavaScript)** hospedado no repositório da disciplina (Tarefa 2), incorporando os tokens cromáticos, espaçamentos, tipografia e comportamentos de microinteração consolidados no [Guia de Estilo](../../analise-requisitos/guia-de-estilo.md). 

Este documento formaliza o **Planejamento da Avaliação Formativa e Somativa do Protótipo de Alta Fidelidade**, estruturado integralmente com base nas seis etapas do **Framework DECIDE** (*Preece et al., 2002; Rogers et al., 2013; Barbosa & Silva, 2021*), parametrizando a execução em campo da equipe sobre o [Fórum Diolinux Plus](https://plus.diolinux.com.br):

1. **Tarefa 1 (`CF01`):** *Criação e Publicação de Tópico de Dúvida com Tags, Formatação Markdown e Integração de IA Semântica de Pré-Envio* (Autoria e Condução: [Vinicius Silva Araruna](https://github.com/ViniciusA05); Persona: *Lucas Mendonça*; Ambiente: Figma);
2. **Tarefa 2 (`CF02`):** *Criação e Divulgação de Encontros e Workshops Presenciais da Comunidade com Mapa e Ingressos* (Autoria e Condução: [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant); Persona: *Carlos Eduardo*; Ambiente: Protótipo Interativo Web);
3. **Tarefa 3 (`CF03`):** *Grade de Disponibilidade e Agendamento de Dúvidas / Mentorias em Tempo Real* (Autoria e Condução: [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev); Persona: *Mariana Costa*; Ambiente: Figma).

O artefato atende estritamente às diretrizes da disciplina ministrada pelo Prof. Dr. André Barros de Sales (Universidade de Brasília — Faculdade UnB Gama, 2026.2), preparando o grupo para a condução empírica da **Etapa 7** e a apresentação audiovisual oficial da Entrega 6.

---

## 2. Fundamentação Teórica Canônica

_Autor do Item Teórico: [Vinicius Silva Araruna](https://github.com/ViniciusA05)_

A avaliação empírica de protótipos de alta fidelidade fundamenta-se nos princípios consolidados da Engenharia de Usabilidade e do Teste de Usabilidade de Software:

> *"O teste de usabilidade empírico envolve a observação direta e sistemática de usuários representativos executando tarefas autênticas em um ambiente controlado ou representativo, utilizando um protótipo operacional que simule com precisão o comportamento visual e temporal do sistema, com o objetivo de identificar problemas ergonômicos e mensurar métricas de desempenho e satisfação subjetiva."*  
> — **RUBIN, Jeffrey; CHISNELL, Dana.** *Handbook of Usability Testing: How to Plan, Design, and Conduct Effective Tests*. 2. ed. Indianapolis: Wiley, 2008.

Segundo Barbosa e Silva (2021, p. 252-255) e Mayhew (1999), a prototipação computacional em alta fidelidade no Nível 3 apresenta vantagens determinantes:
1. **Fidelidade Comportamental e Sensorial:** O voluntário interage diretamente com componentes digitais clicáveis em resolução real (*pixel-perfect*), operando botões, campos de digitação simulada, rolagem de página e sobreposições modais (*overlays*), permitindo avaliar a eficácia do contraste cromático no Dark Mode e a precisão da affordance;
2. **Mensuração Temporal Realística:** Ao remover os atrasos mecânicos inerentes à manipulação de papéis por um operador humano, a prototipação no Figma viabiliza a tomada de tempo exata de reação motora e cognitiva do usuário, confrontando o tempo real de execução com as estimativas preditivas do modelo **CMN-GOMS / KLM (Keystroke-Level Model)** elaborado na Etapa 2;
3. **Aferição Psicométrica Padronizada:** A experiência completa de navegação permite a aplicação imediata de instrumentos de satisfação pós-teste cientificamente validados, como o questionário **System Usability Scale (SUS — Brooke, 1996)**.

---

## 3. D — Determinar os Objetivos da Avaliação

A avaliação do protótipo de alta fidelidade combina metas formativas (identificação de barreiras de interação e pontos de hesitação) e metas somativas (mensuração de eficácia, eficiência temporal e satisfação subjetiva padronizada).

### 3.1 Objetivos da Tarefa 1 — Publicação de Dúvida com Markdown e IA (Vinicius Silva Araruna)

1. **Avaliar a Eficácia e Fluidez do Composer em Split-View:** Verificar se o estudante de tecnologia localiza o botão `+ Novo Tópico`, preenche os campos estruturais (Título, Categoria e Tags) e utiliza a visualização lado a lado sem desorientação espacial;
2. **Validar a Affordance do Assistente de Código Markdown:** Testar se o novo botão `</> Bash` com *tooltip* interativo (introduzido como correção do problema `PROB-PP-02` do Nível 2) elimina as dúvidas sobre a sintaxe de crases triplas e syntax highlighting;
3. **Investigar a Transparência e Aceitação da IA Semântica de Pré-Envio:** Avaliar se o modal móvel inteligente é compreendido como um assistente preventivo que recomenda tópicos semelhantes já resolvidos e tags relevantes, verificando se os novos rótulos (*"Aplicar sugestões e publicar"* vs. *"Ignorar sugestões e publicar imediatamente"*, correção do `PROB-PP-03`) garantem plena autonomia de controle;
4. **Verificar a Eficiência da Ação Rápida em Lote:** Medir a percepção e taxa de acionamento do botão *"Adicionar todas as tags sugeridas (+3 tags)"* (correção do `PROB-PP-04`), avaliando a economia de cliques;
5. **Confrontar Desempenho com o Baseline KLM e Metas de Usabilidade:** Medir a taxa de sucesso da tarefa, tempo total de postagem frente ao baseline KLM (`135,3 segundos`) e apurar o índice SUS pós-teste.

### 3.2 Objetivos da Tarefa 2 — Criação de Eventos Presenciais (Gustavo Antonio Rodrigues e Silva)

1. **Avaliar a Descoberta do Hub de Eventos:** Investigar a facilidade de acesso à nova aba de eventos no menu superior;
2. **Validar o Timepicker e o Seletor Espacial no Mapa:** Avaliar a precisão no ajuste de horários e inserção do marcador geográfico do evento;
3. **Aferir a Gestão de Ingressos Comunitários:** Testar o fluxo de configuração de lotes gratuitos para workshops.

### 3.3 Objetivos da Tarefa 3 — Grade de Agendamento e Mentorias (Edvaldo Soares Brasileiro Filho)

1. **Aferir a Descoberta do Ponto de Entrada (`T3_F01`):** Verificar se os participantes identificam com rapidez o botão *"Agendar Reunião com o Autor"* posicionado no cabeçalho/resposta do tópico técnico;
2. **Avaliar a Clareza Cognitiva da Grade Semanal (`T3_F02`):** Verificar se a inclusão da legenda permanente (*Disponível*, *Reservado*, *Selecionado*) e do fuso horário de Brasília (*GMT-3*) solucionou as hesitações observadas no protótipo de papel;
3. **Validar o Formulário de Contexto e a Confirmação (`T3_F03`):** Avaliar a clareza do limite de 200 caracteres, da opção de anexo de log e da tela de confirmação com resumo e botões de agenda/gestão;
4. **Validar o Lembrete da Reunião no Dia (`T3_F04`):** Verificar a compreensão da notificação no sino do cabeçalho e do acesso direto à sala virtual (*"Entrar na Sala Agora"*);
5. **Mensurar Eficiência e Satisfação Padronizada:** Confrontar o tempo real de execução com a meta ergonômica (`≤ 60,0 segundos`), apurar a taxa de conclusão e mensurar a usabilidade global por meio da escala **SUS** (`≥ 80,0 pontos`).

---

## 4. E — Explorar as Perguntas Investigativas

Para orientar a observação sistemática durante os ensaios no Figma, elaboraram-se perguntas investigativas associadas aos componentes da interface. A Tabela 2 relaciona as perguntas investigativas formuladas para a avaliação de alta fidelidade da Tarefa 1.

**Tabela 2** — Perguntas Investigativas da Avaliação de Alta Fidelidade (Tarefa 1)

| Código | Dimensão Avaliada | Pergunta Investigativa | Indicador de Observação / Métrica |
| :---: | :--- | :--- | :--- |
| **`PAF01`** | Descoberta e Affordance | O participante localiza de imediato o botão primário `+ Novo Tópico` (`#0084FF`) na barra superior do fórum em Dark Mode? | Tempo até o primeiro clique e ausência de varreduras oculares perdidas na tela. |
| **`PAF02`** | Hierarquia e Navegação | O participante compreende a sequência de preenchimento dos campos (Título, Categoria e Tags) antes de redigir o corpo da dúvida? | Ordem de navegação entre os campos do formulário e resposta aos estados de foco visual. |
| **`PAF03`** | Assistência de Código | O participante percebe e utiliza o novo botão `</> Bash` com *tooltip* contextual para formatar o comando do terminal? | Acionamento voluntário do botão de código e conferência no painel de *live preview*. |
| **`PAF04`** | Transparência da IA | Ao clicar em `Publicar`, o participante compreende com facilidade que o *overlay* da IA Semântica busca prevenir postagens duplicadas? | Verbalização no *Think-Aloud* reconhecendo os links de tópicos similares sugeridos. |
| **`PAF05`** | Eficiência em Lote | O participante identifica e utiliza a opção *"Adicionar todas as tags sugeridas (+3 tags)"* para enriquecer a categorização do tópico? | Escolha da ação em lote frente à adição individual de cada etiqueta. |
| **`PAF06`** | Clareza de Rótulos e Autonomia | O participante compreende sem ambiguidade a diferença entre *"Aplicar sugestões e publicar"* e *"Ignorar sugestões e publicar imediatamente"*? | Hesitação no clique final (< 3 segundos) e sensação de controle sobre a publicação. |
| **`PAF07`** | Segurança e Prevenção | O participante percebe as indicações de persistência de rascunho (*Draft salvo*) e mensagens de validação caso campos obrigatórios fiquem vazios? | Reação frente a campos não preenchidos e tranquilidade quanto à não perda de dados. |
| **`PAF08`** | Confirmação e Satisfação | O participante tem convicção de que o tópico foi publicado com sucesso ao visualizar o Frame final com o tópico renderizado? | Expressão de fechamento da tarefa e avaliação positiva nos itens Likert do SUS. |

_Fonte: Elaborada por Vinicius Silva Araruna, 2026._

A Tabela 2b apresenta as perguntas investigativas formuladas para a avaliação de alta fidelidade no **Protótipo Interativo Web da Tarefa 2 (Criação de Eventos Presenciais)**, incorporando diretamente as oportunidades de reprojeto diagnosticadas no protótipo de papel (`PROB-PP-T2-01` a `05`).

**Tabela 2b** — Perguntas Investigativas da Avaliação de Alta Fidelidade (Tarefa 2 — Gustavo Antonio)

| Código | Dimensão Avaliada | Pergunta Investigativa Específica no Protótipo Web | Indicador de Observação / Métrica |
| :---: | :--- | :--- | :--- |
| **`PAF-T2-01`** | Descoberta do Ponto de Entrada | O participante localiza imediatamente a aba de 'Eventos' na navegação superior e aciona o botão primário `+ Criar Novo Evento` (`#0084FF`)? | Tempo até o primeiro clique e ausência de desvios para outras abas. |
| **`PAF-T2-02`** | Seletor 24h e Temporalidade | Ao interagir com o seletor digital de horário, o interagente ajusta início e término no padrão de 24 horas sem hesitações de período (AM/PM)? | Ausência de erros na seleção de hora (ex.: 14:00 às 18:00) e taxa de conclusão sem reversão. |
| **`PAF-T2-03`** | Hierarquia de Quórum e Lotação | A disposição sequencial priorizando o *Quórum Mínimo de Viabilidade* antes da *Lotação Máxima* transmite clareza lógica sobre o planejamento do evento? | Verbalização no *Think-Aloud* reconhecendo o propósito do quórum comunitário. |
| **`PAF-T2-04`** | Geolocalização no Mapa Digital | Ao manipular o mapa interativo com pin arrastável da UnB Gama, o participante posiciona o marcador sobre o bloco universitário desejado com facilidade? | Tempo de busca do endereço, precisão no posicionamento do pin e leitura da confirmação visual. |
| **`PAF-T2-05`** | Densidade e Carga Cognitiva | A estruturação do formulário em etapas progressivas (*wizard*) reduz a percepção de sobrecarga visual em relação ao formulário único? | Nível de esforço percebido na Single Ease Question (SEQ) pós-tarefa (escala de 1 a 7). |
| **`PAF-T2-06`** | Visibilidade do Mapa Final | Na tela de evento publicado, o mapa ampliado em formato 16:9 permite identificar claramente o trajeto e a sala de realização do encontro? | Reconhecimento imediato do local e ausência de dúvidas sobre onde comparecer. |
| **`PAF-T2-07`** | Confirmação e Ingressos | O participante compreende com rapidez o resumo de ingressos gratuitos e o funcionamento do QR Code para credenciamento? | Verbalização afirmativa perante a prancha final e resposta positiva aos itens de clareza do SUS. |

_Fonte: Elaborada por Gustavo Antonio Rodrigues e Silva com base em Nielsen (1994) e Snyder (2003), 2026._

A Tabela 2c apresenta as perguntas investigativas formuladas para a avaliação de alta fidelidade da **Tarefa 3 (Grade de Disponibilidade e Agendamento de Horários com Autores de Tópicos)** no protótipo interativo desenvolvido no Claude Design, incorporando diretamente as melhorias ergonômicas oriundas do Nível 2 (`PROB-PP3-01` a `PROB-PP3-05`).

**Tabela 2c** — Perguntas Investigativas da Avaliação de Alta Fidelidade (Tarefa 3 — Edvaldo Soares Brasileiro Filho)

| Código | Dimensão Avaliada | Pergunta Investigativa Específica no Protótipo de Alta Fidelidade | Indicador de Observação / Métrica |
| :---: | :--- | :--- | :--- |
| **`PAF-T3-01`** | Descoberta do Ponto de Acesso | O participante localiza prontamente o botão *"Agendar Reunião com o Autor"* (`#0084FF`) junto à resposta do especialista no tópico? | Tempo até o primeiro clique e ausência de varreduras oculares sem rumo. |
| **`PAF-T3-02`** | Clareza da Grade e Fuso Horário | A barra de legenda permanente e o rótulo *"Horário de Brasília (GMT-3)"* eliminam dúvidas sobre disponibilidade e fuso na grade semanal? | Verbalização no *Think-Aloud* e ausência de questionamentos sobre fuso ou estado dos slots. |
| **`PAF-T3-03`** | Seleção de Bloco Temporal | O participante compreende a interação de seleção do slot livre (`#1A3D2B` / `#2ECC71`) e a navegação entre semanas? | Clique direto no horário compatível sem erros em slots ocupados. |
| **`PAF-T3-04`** | Preenchimento de Contexto | O formulário com contador de até 200 caracteres e campo opcional para anexar link/log orienta adequadamente a descrição da dúvida? | Compreensão do limite textual e preenchimento fluido sem hesitação. |
| **`PAF-T3-05`** | Controle e Liberdade | As opções de cancelar, voltar, reagendar ou cancelar a reunião mantêm a sensação de autonomia do participante? | Reconhecimento imediato das ações secundárias de controle sem receio de erro irreversível. |
| **`PAF-T3-06`** | Feedback de Confirmação | A tela conclusiva (`T3_F03`) com resumo da mentoria e link da sala transmite convicção de que o agendamento foi efetivado? | Expressão afirmativa de encerramento e confiança na entrega da solicitação. |
| **`PAF-T3-07`** | Lembrete e Integração Externa | O participante compreende os avisos de envio por e-mail/notificação, os botões de agenda/cópia de link e a tela de lembrete (`T3_F04`)? | Reconhecimento do sino de notificação e acionamento intuitivo de *"Entrar na Sala Agora"*. |
| **`PAF-T3-08`** | Legibilidade e Conforto Visual | As escalas tipográficas, contrastes cromáticos em Dark Mode e dimensões dos rótulos permitem leitura confortável em telas de alta densidade? | Ausência de aproximação visual forçada e apontamentos positivos na inquirição pós-teste e SUS. |

_Fonte: Elaborada por Edvaldo Soares Brasileiro Filho com base em Nielsen (1994) e Barbosa e Silva (2021), 2026._

---

## 5. C — Escolher os Métodos de Avaliação

### 5.1 Justificativa Científica do Método de Investigação

A escolha metodológica recai sobre o **Teste de Usabilidade Empírico em Ambiente Controlado** (*Rubin & Chisnell, 2008; Barbosa & Silva, 2021, Cap. 11*), conjugado com a técnica de **Verbalização Concomitante (*Think-Aloud Protocol* — Ericsson & Simon, 1993)** e a aplicação pós-teste do questionário **System Usability Scale (SUS — Brooke, 1996)**.

A justificativa científica para este procedimento apoia-se em preceitos metodológicos rigorosos:
1. **Superioridade frente a Métodos Analíticos no Nível 3:** Diferentemente de métodos de inspeção heurística (onde especialistas apenas preveem problemas), o teste empírico com protótipo de alta fidelidade expõe a interface ao comportamento motor e cognitivo real de voluntários autênticos, permitindo mensurar atritos sensoriais reais em telas de alta densidade;
2. **Captação de Processos Cognitivos via *Think-Aloud*:** A solicitação para que o participante expresse seus pensamentos em voz alta durante a navegação revela a interpretação subjetiva dos rótulos e a reação emocional ao disparo do modal inteligente da IA;
3. **Padronização Psicométrica Global:** O questionário SUS fornece uma pontuação comparável de 0 a 100 pontos, permitindo enquadrar o produto em percentis consolidados na literatura internacional de usabilidade (*Bangor, Kortum & Miller, 2009*).

### 5.2 Dinâmica Experimental e Extinção do "Computador Humano"

A Figura 1 ilustra o fluxo de interação durante a sessão de teste de alta fidelidade (aplicável aos testes em Figma para a Tarefa 1 e no Protótipo Interativo Web para a Tarefa 2), destacando a separação estrita de papéis e o funcionamento automatizado da plataforma de prototipação.

```mermaid
flowchart TD
    subgraph S["Sessão Experimental de Nível 3"]
        P["Participante (P1 / P2 / P3)<br><i>Discente de TI / Perfil Aprendiz ou Organizador</i>"]
        F["Protótipo Interativo Digital<br><i>Motor Automatizado (Figma / Web HTML5)</i>"]
        A["Facilitador / Observador<br><i>Vinicius Silva Araruna / Gustavo Antonio</i>"]
    end

    P -->|"Operação Motora (Mouse e Teclado)"| F
    P -->|"Verbalização Concomitante (Think-Aloud)"| A
    F -->|"Feedback Instantâneo (Overlays / Validação Nativa)"| P
    A -->|"Instrução de Cenário e Condução Neutra"| P
    A -->|"Registro de Métricas (Tempo, Cliques e Hesitações)"| Obs["Planilha de Observação e Gravação"]

    style S fill:#1E1F24,stroke:#2D2F36,stroke-width:1px,color:#F5F6F8
    style P fill:#0084FF,stroke:#0084FF,stroke-width:1px,color:#FFFFFF
    style F fill:#2ECC71,stroke:#2ECC71,stroke-width:1px,color:#FFFFFF
    style A fill:#E67E22,stroke:#E67E22,stroke-width:1px,color:#FFFFFF
    style Obs fill:#2D2F36,stroke:#A0A5B1,stroke-width:1px,color:#F5F6F8
```

Como ilustrado na Figura 1, o participante opera diretamente os periféricos (mouse e teclado) para navegar pela interface digital. Na Tarefa 1, o motor do Figma responde autonomamente; na Tarefa 2, o navegador web executa a aplicação HTML5/CSS3/JS Vanilla (`docs/design-avaliacao-desenvolvimento/nivel-3/prototipo-tarefa2/index.html`) com mapa interativo da UnB Gama e geração imediata de QR Code SVG. O avaliador atua de forma neutra, registrando métricas em planilha dedicada sem intervir nas decisões do usuário.

### 5.3 Validade Externa, Confiabilidade e Limitações Metodológicas

Em conformidade com **Barbosa et al. (2021, Cap. 11)**, o planejamento explicita as condições de validade e confiabilidade do estudo empírico:

- **Validade Externa e Alcance da Amostra:** A amostra formativa de `n = 3` participantes representativos na Tarefa 1 (`P1`, `P2` e `P3`) não visa inferência estatística populacional, mas sim a descoberta rápida e custo-efetiva dos principais problemas de usabilidade no perfil da persona primária (*Lucas Mendonça*), restringindo a generalização a discentes de Tecnologia da Informação usuários iniciantes de Linux;
- **Validade Interna e Confiabilidade:** Para assegurar consistência entre sessões, todos os participantes executam exatamente o mesmo cenário autêntico, sob o mesmo roteiro oral de TCLE e com registro audiovisual integral em `1080p`/`60fps`, permitindo auditoria posterior dos tempos e verbalizações. A triangulação entre métricas objetivas (tempo vs. KLM), *Think-Aloud* e escore SUS reduz vieses de interpretação isolada;
- **Conhecimento Prévio do Avaliador:** O facilitador da Tarefa 1 é também o autor do protótipo avaliado e possui conhecimento prévio integral do fluxo e das heurísticas esperadas. Para mitigar viés de confirmação e indução, adota-se postura neutra durante a execução, registrando qualquer mediação pontual como evidência diagnóstica de descobribilidade da interface.

---

## 6. I — Identificar e Administrar as Questões Práticas

### 6.1 Perfil e Recrutamento dos Participantes

O recrutamento prioriza discentes universitários que correspondam estritamente ao papel funcional **Estudante / Usuário Aprendiz em Linux** e à persona primária da Tarefa 1 (*Lucas Mendonça*), conforme caracterizado no [Perfil de Usuário](../../analise-requisitos/perfil-usuario.md).

Critérios de inclusão e controle de viés dos participantes:
- Estar regularmente matriculado em curso de graduação da área de Tecnologia da Informação (Engenharia de Software, Ciência da Computação, Engenharia de Redes ou correlatos);
- Utilizar distribuições Linux (como Ubuntu, Linux Mint, Debian ou Fedora) há menos de 2 anos (perfil iniciante a intermediário);
- Já ter vivenciado dúvidas sobre comandos de terminal e gerenciadores de pacotes (`apt`, `dpkg`);
- Não ter participado previamente da confecção das peças do protótipo do projeto;
- **Ausência de vínculo próximo com o avaliador:** Não possuir vínculo familiar, afetivo próximo ou de coautoria direta com o facilitador, mitigando o viés de desejabilidade social (*social desirability bias*) nas respostas do SUS e da entrevista pós-teste.

#### 6.1.1 Justificativa Matemática do Tamanho da Amostra (`n` Participantes)

A definição do número de voluntários para a avaliação formativa apoia-se no modelo matemático binomial assintótico de **Nielsen e Landauer (1993)** e nas diretrizes consolidadas de **Jakob Nielsen (2000)** e **Steve Krug (2014)**:

`Problemas Encontrados = N × [1 − (1 − L)ⁿ]`

onde:
- `N` representa o número total de problemas de usabilidade existentes na interface;
- `L` é a proporção média de problemas identificados por um único avaliador típico (`L ≈ 31%` ou `0,31`);
- `n` é o número de participantes recrutados para o ciclo de teste.

Ao aplicar a equação assintótica para a Tarefa 1:
- Para `n = 1` participante isolado, captura-se aproximadamente **31,0%** dos problemas ergonômicos mais severos;
- Para **`n = 3` participantes representativos na Tarefa 1** (`P1`, `P2` e `P3`), a cobertura matemática atinge `1 − (1 − 0,31)³ = 1 − 0,3285 = 67,15%` (**67,2%**), convergindo com a recomendação de ciclos enxutos de **Steve Krug (2014)** de testar com 3 usuários por rodada para detectar rapidamente os gargalos mais críticos;
- Expandindo para `n = 5` participantes em ciclos iterativos subsequentes (Nível 3 completo), atinge-se **84,9%** da totalidade das inconsistências ergonômicas da interface.

Dessa forma, o recrutamento de **`n = 3` participantes representativos para a Tarefa 1** (`P1`, `P2` e `P3`), somado aos participantes das Tarefas 2 e 3 e acrescido de **1 ensaio instrumental exclusivo de Teste-Piloto** (sem cômputo na amostra oficial), atende com rigor científico à otimização custo-benefício da Engenharia de Usabilidade (*Nielsen & Landauer, 1993; Krug, 2014*).

### 6.2 Arquitetura de Telas, Componentes e Variantes no Figma (Tarefa 1)

O fluxo interativo da Tarefa 1 no Figma compõe-se de 4 *Frames* principais e 3 *Overlays*, parametrizados integralmente com os tokens hexadecimais do [Guia de Estilo](../../analise-requisitos/guia-de-estilo.md):
- **Frame 01 — *Home Dark Mode Diolinux Plus*:** Superfície de fundo `--secondary` (`#16171B`), cabeçalho superior `--header_background` (`#1E1F24`), listagem de tópicos e botão primário `+ Novo Tópico` com destaque `--tertiary` (`#0084FF`);
- **Frame 02 — *Composer Expandido (Split-View)*:** Editor aberto na porção inferior da tela com campo de Título, menu dropdown de Categorias com busca integrada, seletor de Tags com chips interativos, barra de ferramentas de formatação com o novo botão `</> Bash` com *tooltip* contextual e painel de pré-visualização em tempo real (*live preview*);
- **Overlay 01 — *Modal de IA Semântica de Pré-Envio*:** Janela modal centralizada (`background: #1E1F24`, borda de 1px `#2D2F36` e sombra suave), exibindo lista de 3 tópicos similares já resolvidos no fórum, recomendação de 3 tags técnicas sugeridas pelo modelo semântico e botões de ação:
  - Primário: *"Aplicar sugestões e publicar"* (`#0084FF`);
  - Secundário: *"Ignorar sugestões e publicar imediatamente"* (`#2D2F36`, texto `#F5F6F8`);
  - Ação rápida em lote: *"Adicionar todas as tags sugeridas (+3 tags)"*;
- **Frame 03 — *Tópico Publicado com Sucesso*:** Tela renderizada com a mensagem publicada, cabeçalho de sucesso com badge `#2ECC71`, bloco de código monoespaçado em fonte `IBM Plex Mono` com *syntax highlighting* e tags associadas.

### 6.2.2 Arquitetura de Telas e Componentes do Protótipo Web (Tarefa 2)

O percurso interativo da Tarefa 2 foi implementado como uma aplicação web executável independente (`docs/design-avaliacao-desenvolvimento/nivel-3/prototipo-tarefa2/index.html`), estruturada em componentes semânticos, Dark/Light Mode e layout responsivo com base no [Guia de Estilo](../../analise-requisitos/guia-de-estilo.md):

- **View Hub (`PB-01` / `#view-hub`):** Catálogo de eventos comunitários com barra de busca em tempo real, filtros por status/data, listagem em grid com cards informativos e botão primário em destaque `+ Criar Novo Evento` (`#0084FF`);
- **View Wizard em 3 Etapas (`PB-02` / `#view-wizard`):** Formulário sequencial assistido com indicador de progresso (*stepper*):
  - *Etapa 1 (Informações Gerais):* Título do evento, categoria temática em dropdown e descrição com formatação básica;
  - *Etapa 2 (Data, Horário e Localização):* Seletor nativo de 24 horas (`#modal-timepicker`), botão de ativação de geolocalização e preview do local selecionado;
  - *Etapa 3 (Quórum, Ingressos e Confirmação):* Definição prioritária de *Quórum Mínimo de Viabilidade*, lotação máxima, emissão de ingressos gratuitos e confirmação de publicação;
- **Modais Interativos de Suporte:**
  - *Modal de Cancelamento com Dupla Confirmação (`PM-01` / `#modal-cancel-confirm`):* Prevenção de perda de dados ao fechar o assistente;
  - *Modal de Mapa do Campus FGA (`PM-03` / `#modal-map-picker`):* Planta interativa da UnB Gama com arrasto e clique de pin georreferenciado e botões de atalho para pontos de referência (UAC, UED e Estacionamento);
  - *Modal de Seletor 24h (`#modal-timepicker`):* Teclado digital matricial de horas e minutos sem ambiguidade AM/PM;
- **View do Evento Publicado (`PB-03` / `#view-published`):** Página pública com mapa em proporção 16:9, indicador de quórum comunitário atingido, botão de inscrição/cancelamento, download de credencial em SVG com QR Code determinístico e integração com calendário ICS.

### 6.2.3 Arquitetura de Telas e Componentes de Alta Fidelidade (Tarefa 3 — Edvaldo Soares Brasileiro Filho)

O fluxo interativo da Tarefa 3 (`CF03` — Grade de Disponibilidade e Agendamento de Horários com Autores de Tópicos) foi prototipado em alta fidelidade no ambiente **Claude Design (Anthropic)** com base nos tokens cromáticos do [Guia de Estilo](../../analise-requisitos/guia-de-estilo.md) e encontra-se especificado integralmente em [prototipo-alta-fidelidade-tarefa3.md](prototipo-alta-fidelidade-tarefa3.md), compondo-se de 4 telas canônicas integradas:

- **Tela 1 (`T3_F01`) — *Página do Tópico com Botão de Agendamento*:** Reproduz o tópico de suporte no Fórum Diolinux Plus com superfície base `--surface-bg-base` (`#16171B`), cards `--surface-bg-card` (`#1E1F24`) e o ponto de entrada em destaque primário *"📅 Agendar Reunião com o Autor"* (`#0084FF`) posicionado junto à resposta do especialista;
- **Tela 2 (`T3_F02`) — *Grade Semanal de Horários Disponíveis*:** Calendário semanal dividido em colunas diárias (Segunda a Sábado) com navegação entre semanas (*"◀ Semana Anterior / Próxima Semana ▶"*), rótulo permanente *"Horário de Brasília (GMT-3)"* (correção de `PROB-PP3-01`), barra de legenda fixa diferenciando 🟢 *Disponível*, ⬜ *Reservado* e 🔵 *Selecionado* (correção de `PROB-PP3-02`), slots disponíveis em `#1A3D2B` com borda `#2ECC71` e slots ocupados desabilitados em `#23252C` com texto `#4A4D57`;
- **Tela 3 (`T3_F03`) — *Formulário de Motivo e Confirmação do Agendamento*:** Contempla o campo de descrição do contexto da dúvida com contador visível de até 200 caracteres e anexo opcional de link de tópico ou arquivo de log (correção de `PROB-PP3-03`), seguido pela tela de confirmação imediata com ícone de sucesso (`#2ECC71`), resumo completo da mentoria, aviso explícito de envio por notificações e e-mail (correção de `PROB-PP3-04`) e botões rápidos *"Adicionar ao Google Agenda"*, *"Copiar Link da Sala"*, *"Reagendar Horário"* e *"Cancelar Reunião"* (correção de `PROB-PP3-05`);
- **Tela 4 (`T3_F04`) — *Lembrete da Reunião no Dia*:** Simula a notificação visual no sino do cabeçalho do fórum com indicador de não lida e apresenta o card de lembrete *"Você tem uma reunião agendada HOJE!"* com fuso de Brasília (*GMT-3*), botão primário *"🎥 Entrar na Sala Agora"* e atalhos de cópia de link ou reagendamento prévio.

### 6.2.4 Escopo Excluído do Protótipo Vertical (Nível 3)

Por adotar uma estratégia de **prototipação vertical** focada exclusivamente na validação dos três fluxos críticos selecionados (`CF01`, `CF02` e `CF03`), permaneceram deliberadamente fora do escopo interativo deste ciclo:
- **Autenticação e Gestão de Conta:** fluxos reais de login/logout, cadastro, OAuth e recuperação de senha (o participante inicia a sessão já autenticado na persona);
- **Persistência em Servidor e Banco de Dados:** gravação real de tópicos, eventos ou agendamentos em servidor Discourse (substituída por estados simulados e armazenamento local temporário);
- **Alternância Dinâmica de Tema (Light Mode na Tarefa 1):** o protótipo da Tarefa 1 opera exclusivamente em Dark Mode, ficando a comutação para tema claro registrada como requisito de evolução;
- **Fluxos Secundários do Fórum:** moderação administrativa, denúncia de postagens, edição avançada de perfil e busca global fora dos gatilhos previstos no roteiro.

A Tabela 3 consolida as métricas objetivas de desempenho que serão coletadas durante os testes da Tarefa 1, estabelecendo a conexão direta com as [Metas de Usabilidade](../../analise-requisitos/metas-de-usabilidade.md) e com o baseline preditivo do modelo **KLM (Keystroke-Level Model)** da Etapa 2 (`135,3 segundos`).

**Tabela 3** — Métricas de Desempenho e Metas de Usabilidade da Tarefa 1 no Figma

| Métrica / Dimensão de IHC | Meta de Usabilidade Associada | Baseline de Referência | Nível Inaceitável | Nível Aceitável | Nível Ideal |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **Taxa de Conclusão da Tarefa (%)** | Eficácia Técnica (Meta P1) | 100% (Esperado) | < 60% | 75% a 85% | ≥ 90% |
| **Tempo Total na Tarefa (segundos)** | Eficiência Operacional (Meta P2) | Baseline KLM: `135,3s` | > 150s | 91s a 140s | ≤ 90s |
| **Tempo de Decisão no Modal de IA (s)** | Eficiência / Controle (Meta P2) | Estimativa: `45s` | > 60s | 31s a 60s | ≤ 30s |
| **Formatação Correta de Código (%)** | Utilidade / Assistência (Meta P3) | 50% (sem botão) | < 70% | 70% a 90% | ≥ 95% |
| **Erros Críticos / Desistências** | Segurança no Uso (Meta P1) | 0 erros críticos | ≥ 1 erro | 0 erros (com hesitação) | 0 erros (fluido) |
| **Escore Global SUS (0 a 100 pontos)** | Satisfação Subjetiva (Brooke, 1996) | Média Global: `68,0` | < 68,0 (D/F) | 68,0 a 79,9 (C/B) | ≥ 80,0 (Grau A) |

_Fonte: Elaborada por Vinicius Silva Araruna, 2026._

Como evidenciado na Tabela 3, o objetivo do protótipo de alta fidelidade é reduzir o tempo de execução do fluxo em relação ao modelo KLM (`135,3 segundos`) para **≤ 90 segundos**, graças à inserção facilitada de snippets de terminal e à seleção de tags em lote.

### 6.4 Infraestrutura, Equipamentos e Orçamento de Custo Zero

A Tabela 4 apresenta o demonstrativo financeiro formal da realização dos ensaios de usabilidade, comprovando a execução com custo financeiro zero (`R$ 0,00`) mediante o aproveitamento exclusivo de infraestrutura institucional e licenças acadêmicas gratuitas.

**Tabela 4** — Demonstrativo Orçamentário da Avaliação de Alta Fidelidade (Tarefa 1)

| Recurso / Equipamento | Finalidade no Teste de Usabilidade | Origem / Modalidade de Acesso | Custo Estimado (R$) |
| :--- | :--- | :--- | :---: |
| **Notebook Dell G15 (Intel Core i7, 16GB RAM)** | Execução do protótipo no Figma e gravação audiovisual da sessão | Equipamento pessoal do pesquisador (Vinicius Silva Araruna) | R$ 0,00 |
| **Software Figma (Plano Figma for Education)** | Criação dos componentes interativos, variantes e visualização do protótipo | Licença acadêmica institucional gratuita (UnB) | R$ 0,00 |
| **Software OBS Studio (v30.0+)** | Captura simultânea da tela em alta resolução (1080p 60fps) e microfone | Software livre e de código aberto (*Open Source*) | R$ 0,00 |
| **Google Drive Institucional / YouTube** | Armazenamento seguro de gravações brutas e hospedagem de vídeo "Não Listado" | Serviços em nuvem gratuitos vinculados à conta discente UnB | R$ 0,00 |
| **Ambiente Físico na FGA/UnB ou Residência** | Realização presencial controlada, sem ruídos e com boa iluminação | Espaço acadêmico / residencial disponível | R$ 0,00 |
| **Total Geral** | — | — | **R$ 0,00** |

_Fonte: Elaborada por Vinicius Silva Araruna, 2026._

### 6.5 Modalidade do Ensaio Experimental

Para conciliar o contato empírico direto com a flexibilidade operacional dos discentes:
- **Modalidade Primária Preferencial:** Condução **presencial** em sala de estudos ou ambiente reservado na FGA/UnB ou residência, utilizando o notebook do pesquisador com o OBS Studio capturando a tela e o áudio da interação;
- **Modalidade de Contingência Metodológica:** Condução **remota síncrona** gravada via plataforma de videoconferência (Microsoft Teams ou Google Meet), na qual o participante compartilha sua tela operando o link público do protótipo interativo do Figma gerado pelo pesquisador.

---

## 7. Cronogramas Planejado e Executado da Avaliação de Alta Fidelidade

Os cronogramas das etapas de planejamento e execução de alta fidelidade estão estritamente alinhados com o [Cronograma Planejado](../../planejamento/cronograma-planejado.md) do projeto.

A Tabela 5 apresenta o planejamento temporal detalhado para a concepção, ensaio piloto e testes empíricos da Tarefa 1 nas Etapas 6 e 7.

**Tabela 5** — Cronograma Planejado das Etapas 6 e 7 (Tarefa 1)

| Atividade / Etapa | Período Planejado | Horário / Janela | Responsável Principal | Revisor / Participante | Local / Ambiente |
| :--- | :---: | :---: | :--- | :--- | :--- |
| **Planejamento da Avaliação e Relato de Nível 3 (Tarefa 1)** | `31/10/2026 a 02/11/2026` | 20:00 - 22:30 | Vinicius Silva Araruna | Edvaldo Soares, Gustavo Antonio | Repositório MkDocs |
| **Entrega Oficial da Etapa 6 no Aprender 3 (23:59)** | `03/11/2026` | Até 23:59 | Vinicius Silva Araruna (PO) | Gustavo Antonio, Edvaldo Soares | Plataforma Aprender 3 |
| **Desenvolvimento dos Componentes e Telas no Figma** | `04/11/2026 a 09/11/2026` | 19:00 - 22:00 | Vinicius Silva Araruna | Revisão Circular 360º | Figma for Education |
| **Execução e Gravação do Teste-Piloto de Alta Fidelidade** | `09/11/2026 a 10/11/2026` | 14:00 - 14:45 | Vinicius Silva Araruna | Edvaldo Soares | OBS Studio + Figma |
| **Condução dos Testes de Usabilidade com Usuários Reais (P1, P2 e P3)** | `10/11/2026 a 13/11/2026` | 14:00 - 15:00 | Vinicius Silva Araruna (Facilitador) | Participantes P1, P2 e P3 (Discentes TI) | Presencial / FGA |
| **Relato dos Resultados de Alta Fidelidade (DECIDE + SUS)** | `12/11/2026 a 14/11/2026` | 19:00 - 22:00 | Vinicius Silva Araruna | Gustavo Antonio, Edvaldo Soares | Repositório MkDocs |
| **Gravação Oficial da Apresentação da Etapa 7** | `14/11/2026 a 15/11/2026` | 09:00 - 11:30 | Equipe do Grupo 08 | Vinicius Silva Araruna | YouTube (Não Listado) |
| **Ajustes pós-feedback da Etapa 7** | `18/11/2026 a 20/11/2026` | 19:00 - 21:00 | Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva e Vinicius Silva Araruna | Vinicius Silva Araruna | Repositório MkDocs |

_Fonte: Elaborada por Vinicius Silva Araruna, 2026._

A Tabela 6 documenta a esteira de acompanhamento e o status de execução das atividades de Nível 3.

**Tabela 6** — Cronograma Executado e Esteira de Acompanhamento (Tarefa 1)

| Atividade / Marco | Período de Execução Real | Horário Efetivo | Responsável | Status da Esteira |
| :--- | :---: | :---: | :--- | :---: |
| Concepção do Hub de Nível 3 e Estruturação DECIDE | 31/10/2026 | 20:30 - 21:50 | Vinicius Silva Araruna | 🟢 Concluído |
| Planejamento do Relato de Resultados e Instrumento SUS | 31/10/2026 | 21:50 - 22:30 | Vinicius Silva Araruna | 🟢 Concluído |
| Modelagem dos Componentes e Frames Interativos no Figma | 04/11/2026 a 09/11/2026 | — | Vinicius Silva Araruna | ⚪ Planejado |
| Ensaio de Teste-Piloto de Alta Fidelidade no Figma | 09/11/2026 | — | Vinicius Silva Araruna | ⚪ Planejado |
| Sessões Experimentais com Participantes P1, P2 e P3 e Coleta SUS | 10/11/2026 a 13/11/2026 | — | Vinicius Silva Araruna | ⚪ Planejado |
| Relato Analítico de Usabilidade e Diretrizes de Reprojeto | 12/11/2026 a 14/11/2026 | — | Vinicius Silva Araruna | ⚪ Planejado |

_Fonte: Elaborada por Vinicius Silva Araruna, 2026._

---

## 8. Cenário de Uso, Roteiro de Tarefas no Figma e Instrumento Pós-Teste SUS

### 8.1 Cenário de Uso da Tarefa 1 (Persona Lucas Mendonça)

> *"Você é um estudante de graduação em Engenharia de Software da UnB e usuário iniciante de Linux Mint. Ao tentar instalar o pacote `build-essential` via terminal para uma disciplina de programação, você se deparou com o seguinte erro bloqueante:*  
> `E: Could not get lock /var/lib/dpkg/lock-frontend - open (11: Resource temporarily unavailable)`  
> *Após pesquisar brevemente na documentação oficial e não conseguir solucionar o problema, você acessa o Fórum Diolinux Plus para redigir um tópico pedindo ajuda à comunidade. Sua tarefa consiste em abrir o editor de novo tópico, preencher o título descritivo do problema, selecionar a categoria e tags pertinentes, colar a mensagem de erro formatando-a com o novo botão de bloco de terminal Bash, revisar o preview e prosseguir para publicação, avaliando as sugestões preventivas oferecidas pelo assistente inteligente de pré-envio."*

### 8.2 Roteiro Sequencial de Interação no Protótipo do Figma

1. **Passo 1 (Localização):** Acessar a tela inicial do fórum em Dark Mode e clicar no botão `+ Novo Tópico`;
2. **Passo 2 (Preenchimento Inicial):** No Composer aberto, preencher o campo de título (*"Erro de lock ao rodar apt install no Linux Mint"*), selecionar a categoria *"Iniciantes / Suporte"* e selecionar a primeira tag *"linux-mint"*;
3. **Passo 3 (Inserção de Código Markdown):** Na área de texto, redigir uma breve descrição e acionar o botão dedicado `</> Bash` na barra de ferramentas para inserir o snippet de terminal com a mensagem de erro, verificando a renderização no painel lateral de preview;
4. **Passo 4 (Intervenção da IA de Pré-Envio):** Clicar no botão `Publicar Tópico`. No *overlay* modal aberto pela IA Semântica, examinar os tópicos sugeridos, clicar na opção *"Adicionar todas as tags sugeridas (+3 tags)"* e finalizar clicando em *"Aplicar sugestões e publicar"*;
5. **Passo 5 (Confirmação):** Visualizar a tela final com o tópico publicado e expressar a conclusão da atividade.

### 8.3 Instrumento Psicométrico Pós-Teste: Escala de Usabilidade do Sistema (SUS)

Imediatamente após a conclusão do roteiro prático no Figma, o voluntário responderá individualmente ao questionário **System Usability Scale (SUS — Brooke, 1996)**. A Tabela 7 apresenta os 10 itens padronizados traduzidos e adaptados contextualmente para a avaliação da interface do Fórum Diolinux Plus.

**Tabela 7** — Questionário Psicométrico Pós-Teste (System Usability Scale — SUS)

| Item | Afirmação Avaliada (Escala Likert de 1 a 5) | 1 (Discordo Totalmente) | 2 | 3 | 4 | 5 (Concordo Totalmente) |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: |
| **Q1** | Eu acho que gostaria de utilizar esta interface do fórum com frequência para tirar dúvidas. | [ ] | [ ] | [ ] | [ ] | [ ] |
| **Q2** | Eu achei a interface desnecessariamente complexa para redigir uma publicação. | [ ] | [ ] | [ ] | [ ] | [ ] |
| **Q3** | Eu achei a interface do editor (*Composer*) e o botão de código fáceis de usar. | [ ] | [ ] | [ ] | [ ] | [ ] |
| **Q4** | Eu acho que precisaria da ajuda de uma pessoa técnica para conseguir publicar um tópico com código. | [ ] | [ ] | [ ] | [ ] | [ ] |
| **Q5** | Eu achei que as várias funções (tags, Markdown e modal da IA) estavam bem integradas. | [ ] | [ ] | [ ] | [ ] | [ ] |
| **Q6** | Eu achei que houve muita inconsistência na navegação e nos botões apresentados. | [ ] | [ ] | [ ] | [ ] | [ ] |
| **Q7** | Eu imagino que a maioria das pessoas aprenderia a utilizar esta interface muito rapidamente. | [ ] | [ ] | [ ] | [ ] | [ ] |
| **Q8** | Eu achei a interface muito complicada ou confusa ao sugerir tags e tópicos semelhantes. | [ ] | [ ] | [ ] | [ ] | [ ] |
| **Q9** | Eu me senti muito confiante e no controle ao utilizar a interface e ao decidir a publicação. | [ ] | [ ] | [ ] | [ ] | [ ] |
| **Q10** | Eu precisei aprender muitas coisas novas antes de conseguir completar a tarefa de postagem. | [ ] | [ ] | [ ] | [ ] | [ ] |

_Fonte: Elaborada por Vinicius Silva Araruna com base em Brooke (1996), 2026._

#### Cálculo do Escore SUS em Escala Global (0 a 100 Pontos)

Conforme estabelecido por Brooke (1996), a fórmula matemática para apuração do escore global final utiliza pesos balanceados em UTF-8:

`Pontuação dos Itens Ímpares = Resposta Likert − 1`  
`Pontuação dos Itens Pares = 5 − Resposta Likert`  
`Escore SUS Global = 2,5 × [Σ(Itens Ímpares) + Σ(Itens Pares)]`

O escore final varia entre `0 e 100 pontos`. A meta de qualidade do Grupo 08 para o Nível 3 é obter um **Escore SUS ≥ 80,0 pontos**, correspondente à classificação adjetiva de excelência (Grau A segundo *Bangor, Kortum & Miller, 2009*).

### 8.3.1 Mini-Roteiro de Questionário Pré-Teste e Entrevista Semiestruturada Pós-Teste

Complementarmente ao questionário SUS, cada sessão contempla dois roteiros breves de coleta qualitativa e de perfil:

- **Questionário Pré-Teste (Caracterização Rápida de Perfil):** aplicado verbalmente ou em formulário antes da tarefa para confirmar critérios de inclusão e preencher a tabela demográfica anonimizada: (1) idade e curso/semestre na área de TI; (2) tempo de uso de distribuições Linux; (3) frequência de consulta ou publicação em fóruns técnicos; (4) familiaridade prévia com sintaxe Markdown;
- **Entrevista Semiestruturada Pós-Teste (6 Perguntas Abertas — `P01` a `P06`):** aplicada após o término da interação e antes/junto ao SUS para aprofundar os achados do *Think-Aloud*:
  1. **`P01`:** O que você achou da localização e do destaque visual do botão `+ Novo Tópico`?
  2. **`P02`:** Como foi a experiência com o editor em visualização dividida (*split-view* e *live preview*)?
  3. **`P03`:** O botão `</> Bash` para inserção de código/terminal foi claro e útil durante a tarefa?
  4. **`P04`:** Qual foi a sua percepção sobre a utilidade e a clareza do modal da IA Semântica (tópicos semelhantes e tags sugeridas)?
  5. **`P05`:** Você sentiu que manteve o controle e a autonomia sobre o momento de publicar o tópico?
  6. **`P06`:** Há alguma melhoria, dúvida ou recurso que você gostaria de ver na interface?

---

### 8.4 Cenário de Uso da Tarefa 2 (Persona Carlos Eduardo — Gustavo Antonio)

> *"Você é um estudante de tecnologia e usuário iniciante de sistemas Linux que percebeu que muitos colegas de curso encontram dificuldades para particionar discos e configurar contêineres Docker em seus computadores. Com o objetivo de integrar a comunidade universitária e compartilhar conhecimento prático, você decide organizar um encontro presencial colaborativo intitulado **'Workshop Linux e Docker'**, a ser realizado nas dependências da UnB Gama (Bloco UAC, Sala I-04), das 14:00 às 18:00, com quórum mínimo de 10 participantes e limite de 30 vagas gratuitas.*  
>  
> *Sua tarefa no protótipo interativo de alta fidelidade da web consiste em:*  
> 1. *Acessar o Hub de Eventos do fórum e iniciar a criação de um novo workshop clicando em `+ Criar Novo Evento`;*  
> 2. *Preencher os dados gerais na Etapa 1 (Título, Categoria e Descrição do workshop) e avançar;*  
> 3. *Na Etapa 2, configurar a data e o horário pelo seletor nativo de 24 horas (14:00 às 18:00);*  
> 4. *Definir a localização pelo mapa interativo do campus da FGA, clicando no atalho do Bloco UAC ou arrastando o marcador e confirmando;*  
> 5. *Na Etapa 3, configurar a viabilidade comunitária: definir quórum mínimo de 10 pessoas, lotação máxima de 30 participantes e ativar a emissão de ingressos gratuitos;*  
> 6. *Confirmar a publicação, verificando a página pública do evento ativo com o mapa expandido e a emissão do ingresso com QR Code."*

### 8.5 Roteiro Sequencial de Interação da Tarefa 2 no Protótipo Interativo Web

1. **Passo 1 (Ponto de Entrada):** Na interface web do fórum Diolinux Plus em Dark Mode (`docs/design-avaliacao-desenvolvimento/nivel-3/prototipo-tarefa2/index.html`), clicar na aba `Eventos` na navegação lateral/superior e, em seguida, no botão primário `+ Criar Novo Evento`;
2. **Passo 2 (Dados Gerais do Workshop):** No assistente digital de criação (Etapa 1), preencher o título (*"Workshop Linux e Docker"*), selecionar a categoria temática (*"Workshops e Capacitação"*), inserir a descrição e clicar em `Avançar`;
3. **Passo 3 (Definição Temporal 24h):** Na Etapa 2, clicar no campo de horário para abrir o seletor nativo de 24 horas (eliminando a notação AM/PM), selecionar o início às `14:00` e término às `18:00` e clicar em `Confirmar Horário`;
4. **Passo 4 (Geolocalização Interativa):** Clicar no botão `Definir no Mapa Interativo`, visualizar a planta da UnB Gama, selecionar o ponto `Bloco UAC (Sala I-04)` (ou arrastar o pin digital sobre o mapa), conferir o endereço na caixa flutuante e clicar em `Confirmar Localização`;
5. **Passo 5 (Quórum, Lotação e Ingressos):** Na Etapa 3, preencher primeiro o campo `Quórum Mínimo de Viabilidade` com o valor `10`, seguido da `Lotação Máxima` com `30`, selecionar a opção `Gratuito (1 por usuário)` e marcar as opções de `Emissão de QR Code` e `Lembrete 24h antes`;
6. **Passo 6 (Publicação e Validação do Ingresso):** Clicar no botão `Publicar Evento`, visualizar a página do evento publicado (`PB-03`) com o mapa 16:9 em destaque, conferir o progresso do quórum comunitário e acionar o botão `Baixar Ingresso / QR Code` para validar o fechamento da tarefa.

### 8.6 Cenário de Uso da Tarefa 3 (Grade de Disponibilidade e Agendamento — Edvaldo Soares Brasileiro Filho)

> *"Você é um estudante com dificuldades para configurar aceleração gráfica no Ubuntu e encontrou no Fórum Diolinux Plus um post técnico de um especialista da comunidade que disponibilizou horários de mentoria ao vivo.*  
> *Sua tarefa no protótipo de alta fidelidade consiste em:*  
> 1. *Localizar o ponto de acesso para agendamento de reunião junto à resposta do autor no tópico (`T3_F01`);*  
> 2. *Consultar a grade semanal de disponibilidade, observando o fuso horário e a legenda de horários, e escolher um slot compatível (`T3_F02`);*  
> 3. *Informar o motivo da dúvida e confirmar a solicitação verificando o resumo dos dados da mentoria e as opções de agenda (`T3_F03`);*  
> 4. *Checar a notificação no sino do cabeçalho e a tela de lembrete com o link direto para a sala virtual no dia da reunião (`T3_F04`)."*

O tempo estimado para execução da Tarefa 3 é inferior a **60,0 segundos** (com duração total da sessão completa prevista entre 5 e 10 minutos incluindo TCLE oral, protocolo *Think-Aloud* e questionário pós-teste SUS, respeitando com ampla margem o limite normativo de 20 minutos por tarefa e 1 hora por sessão).

### 8.7 Roteiro Sequencial de Interação da Tarefa 3 no Protótipo de Alta Fidelidade

1. **Passo 1 — Ponto de Entrada no Tópico (`T3_F01`):** Na página do tópico técnico no Fórum Diolinux Plus em Dark Mode, ler a resposta do especialista e clicar no botão primário *"📅 Agendar Reunião com o Autor"*;
2. **Passo 2 — Seleção na Grade Semanal (`T3_F02`):** Na grade semanal exibida com indicação *"Horário de Brasília (GMT-3)"* e barra de legenda fixa, navegar se necessário pelas semanas e clicar em um bloco de horário disponível (verde `#1A3D2B` / `#2ECC71`);
3. **Passo 3 — Contexto e Confirmação do Agendamento (`T3_F03`):** Descrever objetivamente a dúvida no campo com limite de 200 caracteres (opcionalmente vinculando link de tópico/log), confirmar a solicitação e conferir na tela de confirmação o resumo completo da mentoria, o aviso de envio por e-mail/notificação e os botões de integração (*"Adicionar ao Google Agenda"*, *"Copiar Link"*, *"Reagendar"* e *"Cancelar"*);
4. **Passo 4 — Verificação do Lembrete e Acesso à Sala (`T3_F04`):** Acionar a notificação no sino do cabeçalho no dia do encontro, visualizar o card de lembrete *"Você tem uma reunião agendada HOJE!"* e validar o botão primário *"🎥 Entrar na Sala Agora"*.

---

## 9. D — Decidir como Lidar com as Questões Éticas

A condução dos testes de usabilidade com seres humanos rege-se pelos preceitos éticos da **Resolução CNS nº 510/2016** do Conselho Nacional de Saúde e pelos **Quatro Princípios Bioéticos de Beauchamp e Childress (2013)**:
1. **Autonomia:** O voluntário participa por livre iniciativa, tendo plena liberdade para interromper o teste ou revogar seu consentimento a qualquer instante, sem qualquer prejuízo acadêmico;
2. **Beneficência:** A pesquisa visa aprimorar ferramentas públicas e abertas de apoio à comunidade acadêmica de software livre;
3. **Não-Maleficência:** O teste não expõe o voluntário a riscos físicos, psicológicos ou situações vexatórias. O avaliador reforça expressamente que o foco da avaliação é a interface computacional, e jamais as habilidades individuais do estudante;
4. **Justiça e Privacidade (LGPD — Lei nº 13.709/2018):** Os dados coletados são tratados de forma estritamente confidencial e desidentificados nos relatórios e tabelas (identificação neutra: *P1*, *P2* e *P3*).

### Script Oral Padronizado de Leitura Prévia do TCLE (Primeiros 60 Segundos Gravados)

Antes de iniciar qualquer pergunta ou ação na interface, o pesquisador deve efetuar a leitura literal do seguinte texto nos primeiros 60 segundos gravados em áudio e vídeo:

> *"Olá! Meu nome é Vinicius Silva Araruna, sou estudante de Engenharia de Software da Universidade de Brasília e estou conduzindo esta avaliação para a disciplina de Interação Humano-Computador. Gostaria de agradecer muito pela sua participação. Antes de começarmos, quero esclarecer que este teste tem como objetivo exclusivo avaliar a usabilidade e a ergonomia de um protótipo interativo de alta fidelidade desenvolvido no Figma para o Fórum Diolinux Plus. Estamos avaliando a interface, e não você. Não existem respostas certas ou erradas, e qualquer dúvida ou dificuldade que você encontrar será uma falha de design do protótipo, e não sua. Sua participação é totalmente voluntária, você pode interromper o teste a qualquer momento se desejar, e seus dados pessoais serão mantidos sob rigoroso sigilo acadêmico em conformidade com a LGPD. Esta sessão está sendo gravada em áudio e vídeo para fins estritamente pedagógicos na UnB. Você concorda livremente em participar deste teste de usabilidade?"*

Após a manifestação verbal afirmativa e explícita do voluntário registrada na gravação, o facilitador introduz o cenário de uso.

---

## 10. Protocolo do Teste-Piloto de Nível 3 e Cláusula de Isolamento

O teste-piloto de Nível 3 será realizado entre **09/11/2026 e 10/11/2026**, antecedendo a coleta oficial de dados da Etapa 7. 

O ensaio piloto tem como objetivos técnicos:
1. Validar se todos os *hotspots* clicáveis e ligações de *Smart Animate* do Figma (Tarefas 1 e 3) e os scripts/eventos do Protótipo Web (Tarefa 2) estão respondendo com latência aceitável (< 300ms);
2. Testar o posicionamento dos modais interativos (IA Semântica na Tarefa 1; Seletor 24h e Mapa Interativo na Tarefa 2), conferindo se não ocorre corte de elementos visuais em monitores de resoluções distintas;
3. Checar a nitidez da captura de tela e a clareza do áudio capturado no OBS Studio;
4. Cronometrar o tempo de leitura do TCLE e a compreensão das instruções do cenário.

!!! warning "CLÁUSULA METODOLÓGICA DE ISOLAMENTO DOS DADOS DO TESTE-PILOTO"
    Conforme preconizado pela literatura canônica de Interação Humano-Computador (*Barbosa & Silva, 2021, p. 276; Mayhew, 1999; Rubin & Chisnell, 2008*), o teste-piloto tem como função exclusiva avaliar o **planejamento, o ambiente computacional e os instrumentos de coleta**, e **NUNCA** a interface sob teste ou o voluntário. Dessa forma, todos os registros, tempos e notas computados durante o teste-piloto de alta fidelidade são **terminantemente isolados e descartados**, jamais sendo computados na consolidação final dos resultados da Etapa 7.

---

## 11. E — Avaliar, Interpretar e Apresentar os Dados

A análise dos dados coletados na sessão empírica combinará a triangulação metodológica de três fontes:
1. **Métricas Objetivas de Desempenho:** Confrontação da taxa de sucesso de publicação, tempo de execução real versus o baseline do KLM (`135,3 segundos`) e contagem de cliques/hesitações;
2. **Escore Psicométrico SUS:** Tabulação da pontuação de Brooke (1996) em escala percentílica de 0 a 100 pontos, classificando o índice alcançado conforme os graus de Bangor, Kortum e Miller (2009);
3. **Classificação na Escala de Severidade de Jakob Nielsen (1994):** Catalogação de cada inconsistência ergonômica observada nas telas do Figma segundo os quatro níveis canônicos:
   - **0 — Não é um problema:** Não afeta a operação;
   - **1 — Problema Cosmético:** Não prejudica o fluxo (ex: espaçamento de margem);
   - **2 — Problema Menor:** Causa pequena hesitação, mas o usuário recupera-se autonomamente;
   - **3 — Problema Maior:** Dificulta a conclusão da tarefa, gerando grande atraso ou frustração;
   - **4 — Problema Catastrófico:** Impede a conclusão da tarefa ou causa perda irreversível de dados.

Os problemas catalogados subsidiarão a elaboração da matriz de diretrizes finais de reprojeto da interface no Figma durante a Etapa 7.

---

## 12. Lista de Verificação da Técnica (Planejamento da Avaliação de Alta Fidelidade)

A Tabela 8 apresenta a lista de verificação formal elaborada para auditar a conformidade metodológica deste documento perante a literatura canônica e as diretrizes pedagógicas da disciplina.

**Tabela 8** — Lista de Verificação da Técnica (Planejamento da Avaliação de Alta Fidelidade — Nível 3)

| ID | Critério / Questão Normativa Avaliada | Origem / Fonte Normativa | Conforme? | Justificativa e Local da Evidência no Documento |
| :---: | :--- | :--- | :---: | :--- |
| **01** | O planejamento adota integralmente as 6 etapas estruturais do Framework DECIDE? | Preece et al. (2002); Barbosa & Silva (2021, p. 280) | **Sim** | O documento está organizado nas seções 3 (D), 4 (E), 5 (C), 6 (I), 9 (D) e 11 (E). |
| **02** | Há fundamentação teórica canônica diferenciando o Nível 2 (Papel) do Nível 3 (Figma)? | Mayhew (1999); Rubin & Chisnell (2008); Barbosa & Silva (2021) | **Sim** | Detalhado na Seção 2, explicitando a extinção do Computador Humano e a adoção do motor digital do Figma. |
| **03** | Contém linha explícita de autoria do item teórico com hiperligação funcional? | Diretrizes Pedagógicas FGA/UnB (*Sales, 2026*) | **Sim** | Presente na abertura da Seção 2 com link para o perfil do autor no GitHub. |
| **04** | Apresenta perguntas investigativas objetivas e associadas aos componentes da tela? | Barbosa & Silva (2021, p. 280); Rogers et al. (2013) | **Sim** | Tabela 2 relaciona as perguntas investigativas `PAF01` a `PAF08` da Tarefa 1. |
| **05** | Justifica cientificamente a escolha do teste empírico e protocolo *Think-Aloud*? | Rubin & Chisnell (2008); Ericsson & Simon (1993) | **Sim** | Fundamentado na Seção 5.1 e ilustrado no diagrama da Figura 1. |
| **06** | Contém justificativa matemática do tamanho da amostra (`n` participantes)? | Nielsen & Landauer (1993); Nielsen (2000); Krug (2014) | **Sim** | Equação binomial assintótica descrita em UTF-8 na Seção 6.1.1. |
| **07** | Detalha a arquitetura de telas no Figma vinculada aos tokens do Guia de Estilo? | Guia de Estilo da Equipe; Mayhew (1999) | **Sim** | Seção 6.2 detalha os 4 frames e 3 overlays com seus códigos hexadecimais (`#16171B`, `#1E1F24`, `#0084FF`). |
| **08** | Define métricas de desempenho amarradas às Metas de Usabilidade e ao baseline KLM? | Nielsen (1994); Metas de Usabilidade da Equipe; KLM (Etapa 2) | **Sim** | Tabela 3 estabelece metas de tempo (≤ 90s vs KLM `135,3s`), taxa de conclusão e erros. |
| **09** | Apresenta demonstrativo orçamentário formal comprovando custo financeiro zero? | Diretrizes de Gestão Pública FGA/UnB (*Sales, 2026*) | **Sim** | Tabela 4 discrimina equipamentos e licenças gratuitas totalizando `R$ 0,00`. |
| **10** | Apresenta cronogramas planejado e executado sincronizados com o cronograma geral? | Cronograma Planejado do Grupo 08 (*Sales, 2026*) | **Sim** | Tabelas 5 e 6 com datas exatas das Etapas 6 e 7 sincronizadas com o planejamento oficial. |
| **11** | Inclui instrumento psicométrico pós-teste validado (SUS) e fórmula de cálculo? | Brooke (1996); Bangor, Kortum & Miller (2009) | **Sim** | Tabela 7 detalha os 10 itens Likert e a fórmula de apuração ponderada em UTF-8. |
| **12** | Transcreve o Script Oral Literal de leitura do TCLE para os primeiros 60 segundos? | Resolução CNS nº 510/2016; Beauchamp & Childress (2013) | **Sim** | Transcrição literal destacada em bloco de citação na Seção 9. |
| **13** | Prevê protocolo formal de teste-piloto com cláusula expressa de isolamento dos dados? | Barbosa & Silva (2021, p. 276); Mayhew (1999) | **Sim** | Seção 10 contém procedimentos e caixa de destaque formalizando o descarte de dados do piloto. |
| **14** | Prevê matriz de classificação de severidade de problemas de usabilidade? | Nielsen (1994); Barbosa & Silva (2021, p. 280) | **Sim** | Seção 11 parametriza a escala de severidade de 0 a 4 de Jakob Nielsen. |
| **15** | O documento possui chamada explícita para 100% das tabelas e figuras no texto? | Diretrizes Pedagógicas FGA/UnB (*Sales, 2026*) | **Sim** | Todas as Tabelas (1 a 9) e a Figura 1 são referenciadas no parágrafo antecedente. |

_Fonte: Elaborada por Vinicius Silva Araruna, 2026._

---

## 13. Histórico de Versão

A Tabela 9 apresenta o histórico de revisões e atualizações deste documento.

**Tabela 9** — Histórico de Versão do Planejamento da Avaliação de Alta Fidelidade

| Versão | Data | Descrição da Alteração | Autor(es) | Revisor(es) |
| :---: | :---: | :--- | :--- | :--- |
| `1.4` | 29/11/2026 | Atualização amostral da Tarefa 1 para `n = 3` participantes representativos (`P1`, `P2` e `P3`, Nielsen & Landauer, 1993; Krug, 2014), inclusão das subseções de Validade Externa e Confiabilidade (Barbosa et al., 2021, Cap. 11), Escopo Excluído do protótipo vertical, critérios de ausência de vínculo próximo e conhecimento prévio do avaliador, além do mini-roteiro de questionário pré-teste e entrevista pós-teste. | [Vinicius Silva Araruna](https://github.com/ViniciusA05) | [Gustavo Antonio](https://github.com/gus-ant), [Edvaldo Soares](https://github.com/PajeMurici-dev) |
| `1.3` | 25/11/2026 | Parametrização completa da Tarefa 3 (`CF03` — Grade de Disponibilidade e Agendamento): expansão dos objetivos (Seção 3.3), inclusão da Tabela 2c de perguntas investigativas (`PAF-T3-01` a `08`), adição da arquitetura de telas no Claude Design (Seção 6.2.3), cenário de uso (Seção 8.6) e roteiro sequencial (Seção 8.7) (`DEC-07` / `AF-08` — Issue #173). | [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) | [Vinicius Silva Araruna](https://github.com/ViniciusA05) |
| `1.2` | 11/11/2026 | Atualização metodológica da esteira da Tarefa 2 para Protótipo Interativo Web (HTML5/CSS3/Vanilla JS), adequando arquitetura de telas (6.2.2), perguntas investigativas (Tabela 2b) e roteiro de interação prático (8.5) com link direto para a aplicação (#125). | [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant) | [Vinicius Silva Araruna](https://github.com/ViniciusA05) |
| `1.1` | 03/11/2026 | Detalhamento da esteira de alta fidelidade da Tarefa 2 (Gustavo Antonio): formulação das perguntas investigativas específicas (Tabela 2b), modelagem do cenário de uso (8.4) e do roteiro sequencial de interação no Figma (8.5) incorporando os achados empíricos do protótipo de papel (quórum prioritário, relógio 24h, mapa expandido e botões centralizados). | [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant) | [Vinicius Silva Araruna](https://github.com/ViniciusA05), [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) |
| `1.0` | 31/10/2026 | Elaboração inicial do Planejamento da Avaliação de Alta Fidelidade (Nível 3 — Figma): Framework DECIDE completo, fundamentação de Mayhew e Rubin & Chisnell, 8 perguntas investigativas da Tarefa 1, métricas frente ao KLM (`135,3s`), justificativa amostral de Nielsen & Landauer, instrumento SUS de 10 itens, TCLE oral de 60s, protocolo do teste-piloto e checklist de 15 itens normativos. | [Vinicius Silva Araruna](https://github.com/ViniciusA05) | [Gustavo Antonio](https://github.com/gus-ant), [Edvaldo Soares](https://github.com/PajeMurici-dev) |

_Fonte: Elaborada por Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva e Vinicius Silva Araruna, 2026._

---

## 14. Referências Bibliográficas

[1] BANGOR, Aaron; KORTUM, Philip; MILLER, James. Determining what individual SUS scores mean: Adding an adjective rating scale. *Journal of Usability Studies*, v. 4, n. 3, p. 114–123, 2009.

[2] BARBOSA, Simone Diniz Junqueira; SILVA, Bruno Santana da. *Interação Humano-Computador*. 1. ed. Rio de Janeiro: Elsevier, 2010.

[3] BARBOSA, Simone Diniz Junqueira et al. *Interação Humano-Computador e Experiência do Usuário*. 1. ed. Rio de Janeiro: Autopublicação, 2021.

[3] BEAUCHAMP, Tom L.; CHILDRESS, James F. *Principles of Biomedical Ethics*. 7. ed. New York: Oxford University Press, 2013.

[4] BROOKE, John. SUS: A 'quick and dirty' usability scale. In: JORDAN, P. W. et al. (Ed.). *Usability Evaluation in Industry*. London: Taylor & Francis, 1996. p. 189–194.

[5] ERICSSON, K. Anders; SIMON, Herbert A. *Protocol Analysis: Verbal Reports as Data*. Cambridge: MIT Press, 1993.

[6] KRUG, Steve. *Não Me Faça Pensar, Atualizado: Uma Abordagem de Bom Senso à Usabilidade na Web e Mobile*. 3. ed. Rio de Janeiro: Alta Books, 2014.

[7] MAYHEW, Deborah J. *The Usability Engineering Lifecycle: A Practitioner's Handbook for User Interface Design*. San Francisco: Morgan Kaufmann, 1999.

[8] NIELSEN, Jakob; LANDAUER, Thomas K. A mathematical model of the finding of usability problems. In: *Proceedings of the INTERACT '93 and CHI '93 Conference on Human Factors in Computing Systems*. New York: ACM, 1993. p. 206–213.

[9] NIELSEN, Jakob. *Usability Engineering*. San Francisco: Morgan Kaufmann, 1994.

[10] NIELSEN, Jakob. Why you only need to test with 5 users. *Nielsen Norman Group*, 2000. Disponível em: <https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/>. Acesso em: 31 out. 2026.

[11] PREECE, Jennifer; ROGERS, Yvonne; SHARP, Helen. *Interaction Design: Beyond Human-Computer Interaction*. New York: John Wiley & Sons, 2002.

[12] ROGERS, Yvonne; SHARP, Helen; PREECE, Jennifer. *Design de Interação: Além da Interação Humano-Computador*. 3. ed. Porto Alegre: Bookman, 2013.

[13] RUBIN, Jeffrey; CHISNELL, Dana. *Handbook of Usability Testing: How to Plan, Design, and Conduct Effective Tests*. 2. ed. Indianapolis: Wiley, 2008.

[14] SALES, André Barros de. *Plano de Ensino da Disciplina de Interação Humano Computador*. Brasília: Universidade de Brasília, Faculdade UnB Gama, 2026.

---

## 15. Agradecimentos e Uso de Inteligência Artificial (IA) Generativa

Em conformidade com as diretrizes de integridade e transparência acadêmica da Universidade de Brasília e do Prof. Dr. André Barros de Sales, registra-se que este artefato utilizou a assistência do modelo de linguagem em larga escala **Google Gemini** (Gemini 1.5 Pro). A ferramenta foi empregada estritamente para suporte na formatação de matrizes tabulares no formato Markdown, conferência de hiperligações relativas internas e revisão de citações bibliográficas no padrão ABNT NBR 6023:2018. Todos os dados técnicos, decisões metodológicas, equações matemáticas, perguntas investigativas e o texto conceitual foram integralmente produzidos, revisados e auditados pelos membros discentes do Grupo 08.
