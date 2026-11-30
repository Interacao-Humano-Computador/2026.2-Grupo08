# Cenários de Interação

## Tabela de Contribuição

| Integrante | Contribuição no Artefato | Data | Ferramenta de IA e Contribuição |
| :--- | :--- | :---: | :--- |
| [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) | [Elaboração do Cenário 3: pesquisa e avaliação de discussão sobre Wi-Fi no Linux Mint](#cenario-3-pesquisa-avancada-por-filtros-e-solucao-aceita) | 05/10/2026 | Apoio do Codex (OpenAI) na estruturação e revisão textual; cenário baseado na Tarefa 3, sem dados de entrevistas. |
| [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant) | [Autoria individual do Cenário 2 (Cadastro, Onboarding e Primeira Dúvida de Iniciante) e saneamento da matriz de rastreabilidade](#cenario-2-cadastro-onboarding-e-primeira-duvida-de-iniciante) | 19/11/2026 | Google Gemini (LLM): apoio na estruturação sintática em Markdown e padronização da tabela de elementos de Carroll; narrativa e decomposição concebidas pelo autor. |
| [Vinicius Silva Araruna](https://github.com/ViniciusA05) | [Estruturação metodológica, fundamentação em Carroll e autoria individual do Cenário 1](#cenario-1-postagem-e-formatacao-de-duvida-tecnica-com-markdown-e-tags) | 29/11/2026 | Suporte na estruturação Markdown e tabelas |

_Fonte: Elaborada por Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva e Vinicius Silva Araruna, 2026._

---

## Introdução

Este artefato apresenta os **Cenários de Interação** desenvolvidos para o **Fórum Diolinux Plus**, no âmbito da disciplina de Interação Humano-Computador (FGA0173), ministrada pelo Prof. Dr. André Barros de Sales (Faculdade UnB Gama — FGA/UnB).

A técnica de cenários, fundamentada inicialmente por Carroll (2000) e Rosson e Carroll (2002) e consolidada em língua portuguesa por Barbosa e Silva (2021, p. 176-180), consiste em narrativas ricas, concretas e contextuais sobre o comportamento de pessoas reais ao realizarem atividades para atingir objetivos específicos em um determinado domínio de aplicação. Diferente de uma especificação puramente abstrata de casos de uso funcionais, o cenário descreve a experiência humana vivenciada pelo usuário: suas motivações psicológicas, o ambiente operacional, as informações manipuladas, as estratégias cognitivas de planejamento, as ações executadas e as reações do sistema interativo (*Barbosa & Silva, 2021*).

---

## Metodologia e Elementos Constitutivos de um Cenário

Conforme estabelecido por Barbosa e Silva (2021, p. 177-179), um cenário rigoroso de IHC deve articular explicitamente sete elementos constitutivos indispensáveis para assegurar a rastreabilidade do design com os perfis de usuários e personas levantados.

A Tabela 1 apresenta a definição conceitual de cada um dos elementos constitutivos adotados na modelagem dos cenários da equipe.

**Tabela 1** — Elementos constitutivos de um cenário de interação

| Elemento | Definição Teórica segundo Barbosa e Silva (2021) | Aplicação Prática no Fórum Diolinux Plus |
| :--- | :--- | :--- |
| **Contexto** | Situação inicial, ambiente físico e temporal, equipamentos e pressões operacionais. | Descreve a distribuição Linux utilizada, o hardware, o local de acesso e o nível de urgência do usuário. |
| **Atores** | Pessoas que interagem no cenário, personificando as personas previamente caracterizadas. | Lucas Mendonça (Persona Primária) e demais personas individuais da equipe. |
| **Objetivos** | Estado final desejado que motiva as ações do ator na plataforma interativa. | Sanar uma falha de contêineres Docker, ambientar-se no sistema ou localizar comandos testados. |
| **Planejamento** | Processo cognitivo de decomposição mental do objetivo em estratégias e hipóteses de ação. | Decisão de pesquisar antes de postar, escolha de palavras-chave, seleção de tags e organização do texto da dúvida. |
| **Ações** | Comportamentos observáveis e passos operacionais executados na interface do sistema. | Digitação na barra de busca, clique em filtros, preenchimento de campos do editor, aplicação de sintaxe Markdown. |
| **Eventos** | Acontecimentos externos ou respostas geradas pelo sistema interativo. | Sugestão automática de tópicos semelhantes pelo Discourse, retorno de resultados da busca, publicação da postagem. |
| **Resultados e Avaliação** | Consequências cognitivas e práticas das ações; interpretação do sucesso pelo ator. | Redução do tempo de parada de máquina, satisfação com o acolhimento da comunidade, solução aceita confirmada. |

_Fonte: Elaborada por Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva e Vinicius Silva Araruna com base em Barbosa e Silva (2021, p. 177-179), 2026._

Conforme detalhado na Tabela 1, a explicitação desses componentes impede que o cenário se torne uma descrição genérica e despersonalizada de software. A Figura 1 atesta a definição teórica destes elementos.

![Print do livro de IHC de Barbosa e Silva detalhando os elementos que compõem um cenário](../assets/referencias/cenarios_elementos_pg170.png)

**Figura 1** — Trecho do livro de Barbosa e Silva detalhando os elementos constitutivos de um cenário. _Fonte: Barbosa et al. (2021, p. 170)._


---

## Mapeamento entre Cenários, Personas e Tarefas

Para garantir a coesão integral entre os artefatos de análise de requisitos da Entrega 2, cada cenário é concebido a partir de uma persona específica e mapeado diretamente para o seu respectivo fluxo de tarefas (objeto de decomposição HTA e GOMS).

A Tabela 2 apresenta o mapeamento de rastreabilidade entre os cenários, personas e tarefas da equipe.

**Tabela 2** — Mapeamento de rastreabilidade entre cenários, personas e tarefas

| Identificador do Cenário | Cenário de Interação | Persona Vinculada | Fluxo de Tarefas (HTA / GOMS) | Autor Responsável | Revisor |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **Cenário 1** | Postagem e Formatação de Dúvida Técnica com Markdown e Tags | [Lucas Mendonça (Primária)](personas.md#persona-1-lucas-o-entusiasta-devops-persona-primaria) | Criação e Publicação de Tópico de Dúvida com Tags e Markdown | [Vinicius Silva Araruna](https://github.com/ViniciusA05) | [Gustavo Antonio](https://github.com/gus-ant) |
| **Cenário 2** | [Cadastro, Onboarding e Primeira Dúvida de Iniciante](#cenario-2-cadastro-onboarding-e-primeira-duvida-de-iniciante) | [Carlos Eduardo (Secundária)](personas.md#persona-2-carlos-eduardo-o-iniciante-em-migracao-persona-secundaria) | Cadastro, Onboarding e Primeira Postagem | [Gustavo Antonio](https://github.com/gus-ant) | [Edvaldo Soares](https://github.com/PajeMurici-dev) |
| **Cenário 3** | Pesquisa e avaliação de discussão sobre Wi-Fi no Linux Mint (hipótese a validar) | [Persona 3: Usuário Pesquisador Autônomo](personas.md#persona-3-usuario-pesquisador-autonomo-persona-secundaria) — perfil pendente | Busca avançada e filtros por categoria (Tarefa 3) | [Edvaldo Soares](https://github.com/PajeMurici-dev) | [Vinicius Silva Araruna](https://github.com/ViniciusA05) |

_Fonte: Elaborada por Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva e Vinicius Silva Araruna, 2026._

A Tabela 2 demonstra a distribuição de escopo entre os três membros ativos da equipe.

---

## Cenário 1: Postagem e Formatação de Dúvida Técnica com Markdown e Tags

- **Autor Principal**: [Vinicius Silva Araruna](https://github.com/ViniciusA05)
- **Revisor**: [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant)
- **Persona Envolvida**: Lucas Mendonça (Persona Primária)
- **Classificação Metodológica**: **Cenário de Problema + Cenário de Atividade/Interação** (*Rosson & Carroll, 2002*)

### Narrativa Textual do Cenário

É noite de quinta-feira. Lucas está em sua mesa de estudos no quarto, trabalhando em seu notebook com distribuição Fedora Silverblue 40. Durante a configuração de um ambiente de desenvolvimento de microsserviços em Go utilizando Docker rootless e Podman, ele se depara com um erro recorrente de negação de acesso do SELinux (`AVC denial: { bind } for port=8080`) ao tentar vincular uma porta de rede não privilegiada dentro de um contêiner.

Após rodar o comando `audit2why` no terminal e analisar a documentação oficial da Red Hat por cerca de 40 minutos, Lucas percebe que se trata de uma interação complexa entre as políticas de segurança do Fedora imutável e a versão mais recente do runtime de contêineres. Sabendo que o Fórum Diolinux Plus possui uma comunidade ativa de usuários de distribuições Linux avançadas, Lucas decide recorrer à plataforma para compartilhar os detalhes técnicos do seu problema e pedir orientações.

Lucas abre seu navegador Firefox e acessa a página inicial do Fórum Diolinux Plus. Como já está autenticado em sua conta nível 2 de confiança, ele clica no botão "+ Novo Tópico" situado no canto superior direito. Uma janela de composição de tópicos se expande no terço inferior da tela.

Lucas digita um título descritivo: *"SELinux bloqueando bind de porta não privilegiada em contêiner rootless no Fedora Silverblue 40"*. Imediatamente, o motor inteligente do Discourse processa as palavras-chave do título e exibe, no painel lateral de sugestões, uma lista com três tópicos existentes. Lucas lê rapidamente os três títulos sugeridos para garantir que sua dúvida não é uma duplicata exata. Constatando que os tópicos tratam de Fedora Workstation tradicional e não da arquitetura imutável Silverblue, ele decide prosseguir com a criação.

No campo de seleção de categorias, Lucas enfrenta um primeiro ponto de atrito da interface atual: diante de várias categorias próximas (como *"Desenvolvimento"*, *"Linux"* e *"Iniciantes"*), ele hesita por alguns segundos antes de selecionar *"Desenvolvimento"*. Em seguida, no campo de tags, a ausência de sugestões contextuais automáticas o obriga a testar termos manualmente até escolher `fedora`, `docker` e `selinux`.

No corpo do texto, Lucas redige uma explicação clara do contexto e do hardware. Ao colar diretamente os logs de auditoria e o arquivo `Containerfile` do terminal, ele nota um segundo ponto de atrito: o editor padrão não preserva a indentação nem identifica automaticamente que se trata de código, comprimindo as quebras de linha no painel de pré-visualização. Para corrigir o problema manualmente, Lucas envolve os trechos com cercas triplas de crase (```` ```bash ```` e ```` ```dockerfile ````), garantindo que as linhas de erro não sejam corrompidas e mantenham o realce sintático. Ele confere o painel de pré-visualização em tempo real à direita para assegurar que a formatação está perfeitamente legível. Satisfeito com a estrutura do tópico, Lucas clica em "Criar Tópico".

O sistema publica a mensagem instantaneamente e redireciona Lucas para a página do tópico recém-criado, exibindo a notificação de publicação bem-sucedida. Sentindo-se seguro de que apresentou todas as evidências necessárias de maneira limpa e profissional, Lucas fecha a aba e retorna às suas leituras teóricas enquanto aguarda as respostas da comunidade.

### Detalhamento Estruturado dos Elementos

A Tabela 3 detalha a decomposição estruturada do Cenário 1 conforme os parâmetros canônicos de Barbosa e Silva (2021).

**Tabela 3** — Detalhamento estruturado dos elementos constitutivos do Cenário 1

| Elemento Constitutivo | Detalhamento Empírico no Fórum Diolinux Plus |
| :--- | :--- |
| **Contexto** | Mesa de estudos residencial; horário noturno; notebook executando Fedora Silverblue 40; necessidade técnica urgente de destravar um ambiente de desenvolvimento de contêineres. |
| **Ator** | Lucas Mendonça; 23 anos; estudante de Engenharia de Software e estagiário DevOps; usuário intermediário de Linux, alinhado ao Perfil 1 e às evidências empíricas de P1 e P2. |
| **Objetivos** | Publicar uma dúvida técnica estruturada, legível e categorizada para obter orientações de outros usuários e especialistas sobre políticas de segurança do SELinux. |
| **Planejamento** | • Formular um título técnico inequívoco para acionar o filtro de desduplicação do fórum.<br>• Avaliar os tópicos sugeridos para evitar abertura de tópicos redundantes.<br>• Escolher categoria e tags adequadas apesar da ambiguidade taxonômica.<br>• Isolar blocos de código e logs de erro do terminal utilizando formatação Markdown adequada.<br>• Validar visualmente o resultado no painel de pré-visualização antes da submissão final. |
| **Ações** | 1. Acessar a página inicial do fórum.<br>2. Clicar no botão "+ Novo Tópico".<br>3. Digitar o título do tópico no campo de texto.<br>4. Inspecionar o painel flutuante de tópicos semelhantes sugeridos.<br>5. Selecionar a categoria "Desenvolvimento" após avaliar opções semelhantes.<br>6. Inserir manualmente as tags `fedora`, `docker` e `selinux`.<br>7. Digitar a narrativa da dúvida, colar os logs e corrigir a perda de indentação aplicando cercas de crase tripla.<br>8. Conferir o renderizador em tempo real na metade direita do editor.<br>9. Clicar no botão "Criar Tópico". |
| **Eventos** | • Abertura do painel de composição em tela dividida.<br>• Atualização assíncrona do painel de tópicos similares durante a digitação do título.<br>• Perda inicial de indentação ao colar logs sem cercas de código, exigindo correção manual.<br>• Renderização em tempo real do Markdown com sintaxe colorida após inserção das crases triplas.<br>• Redirecionamento instantâneo para a URL canônica do novo tópico com notificação de confirmação. |
| **Resultados e Avaliação** | O tópico foi publicado com formatação técnica legível após contorno manual dos atritos de indentação e taxonomia; Lucas sente-se confiante de que a comunidade terá as evidências necessárias, embora o fluxo evidencie oportunidades de melhoria no editor e na sugestão de tags. |

_Fonte: Elaborada por [Vinicius Silva Araruna](https://github.com/ViniciusA05), 2026._

Conforme evidenciado na Tabela 3, a experiência de Lucas depende diretamente da eficiência do editor com suporte a Markdown, da resposta instantânea da pré-visualização e da acurácia do mecanismo de tags do Discourse.

---

## Cenário 2: Cadastro, Onboarding e Primeira Dúvida de Iniciante

- **Autor Principal**: [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant)
- **Revisor**: [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev)

### Narrativa Textual do Cenário

É sábado à tarde e Carlos (45 anos, contador) está tentando usar o Linux Mint pela primeira vez em seu notebook antigo. Ele conseguiu instalar o sistema com a ajuda de um vídeo, mas agora está frustrado porque sua impressora Wi-Fi não está sendo reconhecida de jeito nenhum. Sem ter a quem recorrer pessoalmente, ele pesquisa no Google e encontra o Fórum Diolinux Plus, decidindo se cadastrar para pedir ajuda.

Ao acessar a página inicial do fórum, Carlos procura e clica no botão "Cadastrar" no canto superior direito. Uma janela modal se abre pedindo e-mail, nome de usuário e senha. Ele preenche os dados rapidamente e, logo em seguida, abre seu e-mail pelo celular para clicar no link de confirmação enviado pelo sistema. Ao ser redirecionado e fazer seu primeiro login, a plataforma exibe uma tela de boas-vindas (Onboarding) e ele recebe uma notificação de mensagem privada do "discobot", um robô do fórum que oferece um tutorial interativo sobre como usar a plataforma.

Como Carlos está com muita pressa para imprimir seus documentos, ele fecha a mensagem do robô e procura o botão "+ Novo Tópico". A janela de edição se abre e ele fica um pouco confuso sobre qual categoria escolher, acabando por selecionar "Iniciantes". No título, ele digita "Impressora não funciona no Mint". No corpo do texto, ele escreve apenas: "Gente, acabei de instalar o Linux Mint e minha impressora HP não imprime. Alguém me ajuda?". Ele não percebe que faltaram detalhes técnicos cruciais, como o modelo exato da impressora e a versão do sistema. Ele clica em "Criar Tópico".

Aproximadamente 15 minutos depois, Carlos recebe uma notificação na tela. Um usuário mais experiente respondeu de forma acolhedora, dando as boas-vindas ao fórum e perguntando qual era o modelo da impressora HP. O usuário também sugeriu um comando simples no terminal (`lsusb`) para verificar se a impressora estava sendo vista pelo sistema via cabo. Embora a palavra "terminal" assuste Carlos um pouco, a explicação foi tão didática e amigável que ele se sente encorajado a tentar. Ele percebe que o fórum é um ambiente seguro para iniciantes e sente alívio por ter encontrado ajuda.

### Detalhamento Estruturado dos Elementos

A Tabela 4 detalha a decomposição estruturada do Cenário 2 conforme os parâmetros de Barbosa e Silva (2021).

**Tabela 4** — Detalhamento estruturado dos elementos constitutivos do Cenário 2

| Elemento Constitutivo | Detalhamento Empírico no Fórum Diolinux Plus |
| :--- | :--- |
| **Contexto** | Casa do usuário; sábado à tarde; notebook rodando Linux Mint recém-instalado; urgência moderada para imprimir documentos de trabalho. |
| **Ator** | Carlos (Persona 2 - Iniciante); 45 anos; contador; baixa experiência em Linux e em fóruns técnicos; ansioso e focado na resolução imediata. |
| **Objetivos** | Realizar o cadastro na plataforma, navegar pela interface inicial e conseguir postar um pedido de ajuda sobre hardware. |
| **Planejamento** | • Localizar o botão de cadastro no site.<br>• Preencher as informações e validar o e-mail.<br>• Ignorar distrações iniciais (tutoriais/bots) para focar na tarefa urgente.<br>• Criar o tópico na categoria que parecer mais acolhedora ("Iniciantes"). |
| **Ações** | 1. Clicar em "Cadastrar".<br>2. Preencher e-mail, nome e senha.<br>3. Confirmar o link no e-mail.<br>4. Ignorar o onboarding do "discobot".<br>5. Clicar em "+ Novo Tópico".<br>6. Selecionar categoria "Iniciantes".<br>7. Escrever título genérico e texto curto.<br>8. Clicar em "Criar Tópico". |
| **Eventos** | • Modal de cadastro responsivo.<br>• E-mail automático enviado e validado.<br>• Notificação do sistema (mensagem privada do robô de onboarding).<br>• Publicação do tópico e posterior notificação push de resposta de outro usuário. |
| **Resultados e Avaliação** | O cadastro foi simples e rápido, sem fricções. O usuário conseguiu pedir ajuda, mas a falta de experiência em fóruns técnicos fez com que ele omitisse dados importantes (modelo da impressora). O acolhimento da comunidade gerou confiança, e ele sentiu que a plataforma é útil. |

_Fonte: Elaborada por [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant), 2026._
---

## Cenário 3: Pesquisa Avançada por Filtros e Solução Aceita

- **Autor Principal**: [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev)
- **Revisor**: [Vinicius Silva Araruna](https://github.com/ViniciusA05)

!!! info "Status e limites do Cenário 3"
    **Delimitação:** este é um cenário analítico hipotético, elaborado a partir da Tarefa 3 em [Análise de Tarefas](analise-tarefas.md#tarefa-3-busca-avancada-e-filtros-de-categoria-edvaldo-soares). Não houve entrevistas nem observação de participantes; portanto, a narrativa não representa achados empíricos. A [Persona 3](personas.md#persona-3-usuario-pesquisador-autonomo-persona-secundaria) ainda é um espaço reservado, então o vínculo abaixo é provisório. Os passos e a disponibilidade dos filtros precisam ser conferidos na instância atual do fórum e validados com usuários.

### Narrativa Textual do Cenário

Em uma situação hipotética de estudo, uma pessoa que pesquisa soluções por conta própria percebe que a conexão Wi-Fi de seu notebook com Linux Mint cai repetidamente. Ela quer entender se alguém já descreveu um problema semelhante antes de abrir um novo tópico, para evitar uma publicação duplicada e encontrar uma orientação que se aplique ao seu caso.

A pessoa acessa o Fórum Diolinux Plus e abre a busca. Começa com os termos “Wi-Fi Linux Mint” e examina os títulos e trechos apresentados. Como há discussões sobre falhas diferentes, tenta restringir os resultados usando os filtros de categoria ou tags disponíveis na interface. Ela não presume que o nome de uma categoria ou filtro seja fixo: observa as opções oferecidas pelo fórum e ajusta a consulta conforme elas.

Entre os resultados, encontra uma discussão sobre desconexões de Wi-Fi. Antes de seguir a orientação, abre o tópico e compara a versão do Linux Mint, os sintomas descritos e os detalhes técnicos informados com o que ocorre em seu notebook. Lê as respostas e identifica uma sugestão que parece compatível. Depois de aplicá-la com cautela, verifica se a conexão permanece estável. A correspondência entre os sintomas e a melhora observada leva a pessoa a considerar que aquela discussão resolveu sua necessidade; isso expressa a avaliação do ator e não afirma a existência de um recurso de “solução aceita” na plataforma.

Se a orientação não se mostrar aplicável ou a busca não trouxer um resultado útil, a pessoa reformula os termos — por exemplo, acrescentando a versão do sistema ou o sintoma específico — e remove ou altera filtros. Se ainda não encontrar resposta, encerra a pesquisa e considera criar um tópico novo, descrevendo o sistema, o problema e as tentativas já realizadas.

### Detalhamento Estruturado dos Elementos

**Tabela 5** — Elementos de Carroll no Cenário 3

| Elemento de Carroll | Aplicação no Cenário 3 |
| :--- | :--- |
| **Ambiente** | Situação hipotética de estudo, em local de acesso pessoal, com um notebook executando Linux Mint e conectado à internet. O local, o dispositivo e o problema são pressupostos para a narrativa, não dados coletados de participante. |
| **Atores** | Uma pessoa pesquisadora autônoma, vinculada provisoriamente à [Persona 3](personas.md#persona-3-usuario-pesquisador-autonomo-persona-secundaria), cujo perfil ainda será definido e validado. |
| **Planejamento** | Pesquisar antes de publicar; formular termos iniciais; usar apenas filtros disponíveis na interface; comparar os detalhes dos tópicos encontrados com o próprio problema; refinar a consulta ou considerar uma nova publicação se necessário. |
| **Ações** | 1. Acessar o fórum e abrir a busca.<br>2. Pesquisar “Wi-Fi Linux Mint”.<br>3. Examinar títulos e trechos dos resultados.<br>4. Aplicar ou ajustar categoria/tags, se disponíveis e pertinentes.<br>5. Abrir uma discussão candidata e ler a descrição e as respostas.<br>6. Comparar sistema, sintomas e orientação com o próprio caso.<br>7. Testar com cautela uma orientação compatível e observar o resultado.<br>8. Se necessário, reformular os termos, alterar filtros ou considerar criar um tópico. |
| **Eventos** | A busca retorna resultados; a interface pode oferecer filtros e opções de categoria/tag; a consulta pode retornar discussões irrelevantes ou nenhuma discussão útil; ao testar uma orientação, a conexão pode melhorar ou continuar instável. Esses são eventos possíveis do cenário, ainda sujeitos à verificação na interface. |
| **Avaliação** | A pessoa julga cada resultado pela correspondência entre versão do sistema, sintomas e contexto técnico. Considera a pesquisa bem-sucedida quando encontra uma orientação aplicável e consegue verificar melhora; caso contrário, avalia que precisa refinar a busca ou pedir ajuda em um novo tópico. |
| **Epílogo** | Se o problema for resolvido, a pessoa encerra a busca sem criar uma publicação duplicada e pode retornar à discussão para relatar o resultado. Se permanecer sem solução, tenta uma nova consulta e, como último passo, prepara um tópico com detalhes do sistema e das tentativas já feitas. |

_Fonte: Elaborada para esta análise com base na Tarefa 3 de [Análise de Tarefas](analise-tarefas.md#tarefa-3-busca-avancada-e-filtros-de-categoria-edvaldo-soares); cenário hipotético, sem validação empírica._

---

## Histórico de Versão

A Tabela 6 documenta o histórico de versões deste artefato.

**Tabela 6** — Histórico de versão do documento

| Versão | Data | Descrição | Autor(es) | Revisor(es) |
| :---: | :---: | :--- | :---: | :---: |
| `1.0` | 26/09/2026 | Estruturação metodológica, fundamentação em Carroll e elaboração do Cenário 1 por Vinicius Silva Araruna | [Vinicius Silva Araruna](https://github.com/ViniciusA05) | [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) |
| `1.1` | 05/10/2026 | Elaboração do Cenário 3 e detalhamento dos sete elementos de Carroll; narrativa hipotética, com validação empírica pendente | [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) | Pendente |
| `1.2` | 20/10/2026 | Elaboração individual integral do Cenário 2 (Cadastro, Onboarding e Primeira Dúvida de Iniciante) com os 7 elementos de Carroll vinculados à Persona 2 | [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant) | [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) |
| `1.3` | 19/11/2026 | Sanitização documental da Entrega 8: preenchimento do título e link do Cenário 2 na Tabela 2, atualização nominal de fontes, correção de numeração tabular e declaração de IA de Gustavo Antonio | [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant) | [Vinicius Silva Araruna](https://github.com/ViniciusA05) |
| `1.4` | 29/11/2026 | Classificação explícita do Cenário 1 como Cenário de Problema + Cenário de Atividade/Interação (Rosson & Carroll, 2002), inclusão de pontos de atrito reais da interface atual (perda de indentação e ambiguidade de categoria/tags) e unificação em caminho único de interação | [Vinicius Silva Araruna](https://github.com/ViniciusA05) | [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant) |

_Fonte: Elaborada por Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva e Vinicius Silva Araruna, 2026._

_Legenda de siglas:_ FGA — Faculdade UnB Gama; GOMS — *Goals, Operators, Methods, and Selection rules*; HTA — *Hierarchical Task Analysis* (Análise Hierárquica de Tarefas); IA — Inteligência Artificial; IHC — Interação Humano-Computador; LLM — *Large Language Model*; UnB — Universidade de Brasília.

---

## Referências Bibliográficas

[1] BARBOSA, Simone Diniz Junqueira; SILVA, Bruno Santana da. *Interação Humano-Computador*. 1. ed. Rio de Janeiro: Elsevier, 2010.

[2] BARBOSA, Simone Diniz Junqueira et al. *Interação Humano-Computador e Experiência do Usuário*. 1. ed. Rio de Janeiro: Autopublicação, 2021.

[3] CARROLL, John M. *Making Use: Scenario-Based Design of Human-Computer Interactions*. Cambridge: MIT Press, 2000.

[4] ROSSON, Mary Beth; CARROLL, John M. *Usability Engineering: Scenario-Based Development of Human-Computer Interaction*. San Francisco: Morgan Kaufmann, 2002.

---

## Agradecimentos e Uso de Inteligência Artificial (IA) Generativa

Durante a organização do layout em Markdown e estruturação das tabelas deste artefato, foi utilizado suporte supervisionado de Inteligência Artificial Generativa (LLM). As narrativas, decomposições dos sete elementos de Carroll e validações conceituais foram concebidas, redigidas e assumidas integralmente por Vinicius Silva Araruna (Cenário 1), Gustavo Antonio Rodrigues e Silva (Cenário 2, com apoio de Google Gemini na formatação sintática) e Edvaldo Soares Brasileiro Filho (Cenário 3, com apoio do OpenAI Codex na revisão textual).
