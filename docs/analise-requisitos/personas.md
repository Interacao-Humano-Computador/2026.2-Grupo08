# Personas e Elenco de Personas

## Tabela de Contribuição

| Integrante | Contribuição no Artefato | Data | Revisor | Ferramenta de IA e Contribuição |
| :--- | :--- | :---: | :---: | :--- |
| [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant) | [Autoria individual da Persona 2 (Carlos Eduardo) e preenchimento da ficha completa](#persona-2-carlos-eduardo-o-iniciante-em-migracao-persona-secundaria) | 20/10/2026 | [Vinicius Silva Araruna](https://github.com/ViniciusA05) | Gemini: apoio na estruturação dos atributos e síntese das tabelas |
| [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) | [Autoria individual da Persona 3 (Mariana Ribeiro) e preenchimento da ficha completa](#persona-3-mariana-ribeiro-a-pesquisadora-autonoma-persona-secundaria) | 20/10/2026 | [Vinicius Silva Araruna](https://github.com/ViniciusA05) | Gemini: apoio na formatação da ficha e alinhamento ao Perfil 3 |
| [Vinicius Silva Araruna](https://github.com/ViniciusA05) | [Estruturação metodológica, elenco consolidado, autoria individual da Persona 1 (Lucas Mendonça) e saneamento da v1.4](#persona-1-lucas-o-entusiasta-devops-persona-primaria) | 29/11/2026 | [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) | Suporte na estruturação Markdown, tabelas e geração de imagens ilustrativas das personas |

_Fonte: Elaborada por Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva e Vinicius Silva Araruna, 2026._

---

## Introdução

Este artefato apresenta a definição do **Elenco de Personas** e a caracterização das **Personas** projetadas para o **Fórum Diolinux Plus**, desenvolvidas no âmbito da disciplina de Interação Humano-Computador (FGA0173), sob docência do Prof. Dr. André Barros de Sales (Faculdade UnB Gama — FGA/UnB).

A técnica de personas, concebida originalmente por Cooper (1999) e consolidada na literatura de IHC por Barbosa et al. (2021, p. 170-176), Pruitt e Adlin (2006) e Courage e Baxter (2005), consiste na criação de arquétipos fictícios, porém profundamente fundamentados em dados empíricos de usuários reais (levantados na etapa de Perfil do Usuário por meio de brainstorming, entrevistas e observação direta). As personas corporificam objetivos, motivações, frustrações e modelos mentais concretos, servindo de guia indispensável para orientar as decisões de design de interface e prevenir o fenômeno do "usuário elástico" (aquele cujas características mudam arbitrariamente ao sabor das conveniências dos desenvolvedores).

---

## Elenco de Personas (Consolidado do Grupo)

Em estrito atendimento às diretrizes do professor registradas no quadro de sala de aula (que estabelece a entrega de **1 Elenco de Personas consolidado pelo grupo** e dimensionamento entre 3 a 12 personas conforme Cooper, 1999), a equipe delimitou um elenco coeso composto por três personas de usuários e uma antipersona.

A Tabela 1 apresenta a síntese do elenco de personas do Fórum Diolinux Plus.

**Tabela 1** — Elenco de Personas consolidado do Grupo 08 para o Fórum Diolinux Plus

| Papel de Usuário Mapeado | Nome / Identificador da Persona | Status de Design | Perfil de Usuário Vinculado | Autor Responsável |
| :--- | :--- | :---: | :--- | :--- |
| **Estudante / Entusiasta** | Lucas Mendonça | **Primária** | [Perfil 1 — Estudante / Usuário Comum em Busca de Suporte](perfil-usuario.md#perfil-1-usuario-entusiasta-criador-de-topicos-tecnicos) | [Vinicius Silva Araruna](https://github.com/ViniciusA05) |
| **Iniciante / Migração** | Carlos Eduardo | **Secundária** | [Perfil 1 — Estudante / Usuário Comum em Busca de Suporte](perfil-usuario.md#perfil-1-usuario-entusiasta-criador-de-topicos-tecnicos) *(variação: iniciante em migração)* | [Gustavo Antonio](https://github.com/gus-ant) |
| **Pesquisador / Técnico** | Mariana Ribeiro | **Secundária** | [Perfil 1 — Estudante / Usuário Comum em Busca de Suporte](perfil-usuario.md#perfil-1-usuario-entusiasta-criador-de-topicos-tecnicos) *(variação: pesquisadora autônoma)* | [Edvaldo Soares](https://github.com/PajeMurici-dev) |
| **Antiusuário (Antipersona)** | Robô Spammer / Divulgador Malicioso | **Antipersona** | *Perfil fora do escopo de design legítimo* | [Edvaldo Soares](https://github.com/PajeMurici-dev), [Gustavo Antonio](https://github.com/gus-ant), [Vinicius Araruna](https://github.com/ViniciusA05) |

_Fonte: Elaborada por Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva e Vinicius Silva Araruna, 2026._

> **Nota Metodológica sobre Cobertura de Perfis:** Os papéis institucionais mapeados em `perfil-usuario.md` como **Perfil 2 — Moderador (Guardião da Comunidade)** e **Perfil 3 — Administrador (Gestor do Sistema)** permanecem como **perfis documentais sem personas dedicadas** neste elenco. Essa decisão segue o princípio de foco de escopo de Cooper (1999) e Pruitt e Adlin (2006): os cenários de interação e protótipos do projeto concentram-se nos fluxos de usuário final (publicação técnica, onboarding e busca de soluções, que representam cerca de 85% do público do fórum dentro do Perfil 1), além de os perfis de moderação e administração terem sido levantados exclusivamente por análise documental do Discourse, sem entrevistas diretas com membros da equipe de gestão.

Conforme detalhado na Tabela 1, o elenco assegura a representação das principais vertentes de usuários finais da comunidade, complementado pela antipersona para delimitar com precisão o que o sistema não deve incentivar (postagens automatizadas de propaganda e links suspeitos).

---

## Persona 1: Lucas, o Entusiasta DevOps (Persona Primária)

- **Autor Principal**: [Vinicius Silva Araruna](https://github.com/ViniciusA05)
- **Revisor**: [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant)
- **Status**: **Persona Primária**

Lucas representa o foco principal de design para o fluxo de composição de tópicos técnicos complexos e uso intensivo dos recursos de formatação da plataforma, consolidando os achados empíricos das entrevistas com os participantes **P1** (estudante de Engenharia de Software, 1 ano e 6 meses de uso de Linux, tecnófilo pragmático) e **P2** (estudante de Ciência da Computação, 3 anos de uso de Linux, familiarizado com Markdown), documentadas em [Entrevistas](entrevistas.md).

A Figura 1 ilustra a caracterização visual de Lucas Mendonça.

<div style="text-align: center; margin: 1.5rem 0;" markdown="1">

![Retrato ilustrativo da Persona 1: Lucas Mendonça](../assets/personas/persona-1-lucas.jpg){ style="max-width: 240px; border-radius: 12px;" }

**Figura 1** — Caracterização visual da Persona 1: Lucas Mendonça.  
_Fonte: Imagem ilustrativa gerada por IA para caracterização da persona (Cooper, 1999), 2026._

</div>

A Tabela 2 apresenta o detalhamento completo dos atributos da Persona 1, estruturados segundo o modelo canônico de Barbosa et al. (2021) e alinhados ao [Perfil 1](perfil-usuario.md#perfil-1-usuario-entusiasta-criador-de-topicos-tecnicos).

**Tabela 2** — Detalhamento da Persona 1: Lucas Mendonça

| Dimensão | Atributos e Detalhamento da Persona |
| :--- | :--- |
| **Identificação** | **Nome**: Lucas Mendonça |
| | **Idade / Ocupação**: 23 anos, Estudante de Engenharia de Software e Estagiário de DevOps. |
| | **Escolaridade / Local**: Ensino superior em andamento (7º semestre), reside em Brasília/DF. |
| **Demografia e Contexto** | Utiliza distribuições Linux (Ubuntu e Fedora) como sistema operacional principal de estudo e trabalho há 1 a 2 anos (alinhado ao Perfil 1 e ao relato empírico de P1 em `entrevistas.md`); utiliza o computador mais de 8 horas por dia para programar, estudar e gerenciar contêineres Docker/Podman em laboratório universitário e em casa. |
| **Habilidades Técnicas** | Intermediárias em terminal (Bash, scripts rotineiros, Git); noções de redes e permissões de diretórios; familiaridade prática com formatação Markdown e barra de ferramentas do editor, embora ainda erre a sintaxe de blocos extensos quando copia logs rapidamente (evidência de P1/P2 em `entrevistas.md`). |
| **Objetivos no Fórum** | • **Objetivo Pessoal (Visceral)**: Ser reconhecido na comunidade como um usuário técnico colaborativo e competente.<br>• **Objetivo Prático (Comportamental)**: Obter respostas rápidas e reproduzíveis para falhas de configuração e dependências, mantendo seus blocos de código e logs legíveis.<br>• **Objetivo Corporativo/Comunitário**: Contribuir para a base de conhecimento de software livre em língua portuguesa sem gerar tópicos duplicados. |
| **Tarefas Principais (Frequência e Importância)** | • **Pesquisar soluções existentes** (diária — alta importância): buscar mensagens de erro antes de abrir novos tópicos para evitar redundância.<br>• **Publicar dúvida técnica formatada** (semanal — importância crítica): redigir título descritivo, selecionar categoria/tags e isolar saídas de terminal em blocos Markdown.<br>• **Validar resposta e marcar solução** (semanal — alta importância): testar comandos sugeridos e assinalar a resposta eficaz como solução oficial. |
| **Frustrações e Dores** | • Editores que perdem a quebra de linha ou indentação de código-fonte colado quando o usuário esquece as crases triplas (relatado por P1).<br>• Logs extensos que poluem a leitura vertical do tópico por falta de blocos recolhíveis (relatado por P2).<br>• Categorização confusa com muitas opções semelhantes, gerando insegurança na escolha da categoria e tags adequadas (relatado por P1). |
| **Relacionamentos Interpessoais** | Interage cotidianamente com **colegas de graduação** na UnB Gama (com quem compartilha dúvidas de laboratório), reporta-se ao **orientador de estágio** em tarefas de infraestrutura e dialoga com **membros experientes e moderadores do fórum** ao buscar validação técnica. |
| **Expectativas e Modelo Mental** | Espera que o editor do Discourse funcione de forma semelhante a ambientes de código modernos (como VS Code e GitHub), oferecendo pré-visualização fiel ao lado do texto, detecção intuitiva de blocos de código colados e sugestão clara de categorias/tags com base no título digitado. |
| **Citação Representativa** | *"Se um tópico não estiver bem formatado com blocos de código e logs limpos, ninguém vai perder tempo tentando adivinhar qual é o seu problema."* |
| **Relação com o Fórum** | Acessa o Fórum Diolinux Plus frequentemente (3 a 5 vezes por semana) via navegador desktop; utiliza a busca antes de postar e acompanha categorias de Desenvolvimento, Hardware e Linux. |

_Fonte: Elaborada por [Vinicius Silva Araruna](https://github.com/ViniciusA05), 2026. Fundamentada nas entrevistas P1 e P2 (`entrevistas.md`) e no Perfil 1 (`perfil-usuario.md`)._

Conforme detalhado na Tabela 2, Lucas necessita de aceleradores de interface, realce de sintaxe em blocos de código e precisão taxonômica de tags para publicar e localizar discussões técnicas densas.

---

## Persona 2: Carlos Eduardo, o Iniciante em Migração (Persona Secundária)

- **Autor Principal**: [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant)
- **Revisor**: [Vinicius Silva Araruna](https://github.com/ViniciusA05)
- **Status**: **Persona Secundária**

Carlos representa o público em fase de transição de sistemas operacionais proprietários (Windows) para distribuições amigáveis de Linux (Linux Mint), dependendo de orientação clara, vocabulário acessível e processos de onboarding simples.

A Figura 2 ilustra a caracterização visual de Carlos Eduardo.

<div style="text-align: center; margin: 1.5rem 0;" markdown="1">

![Retrato ilustrativo da Persona 2: Carlos Eduardo](../assets/personas/persona-2-carlos.jpg){ style="max-width: 240px; border-radius: 12px;" }

**Figura 2** — Caracterização visual da Persona 2: Carlos Eduardo.  
_Fonte: Imagem ilustrativa gerada por IA para caracterização da persona (Cooper, 1999), 2026._

</div>

A Tabela 3 apresenta o detalhamento completo dos atributos da Persona 2, estruturados segundo o modelo de Barbosa et al. (2021).

**Tabela 3** — Detalhamento da Persona 2: Carlos Eduardo

| Dimensão | Atributos e Detalhamento da Persona |
| :--- | :--- |
| **Identificação** | **Nome**: Carlos Eduardo |
| | **Idade / Ocupação**: 45 anos, Contador autônomo. |
| | **Escolaridade / Local**: Ensino superior completo em Ciências Contábeis, reside em Goiânia/GO. |
| **Demografia e Contexto** | Usuário tradicional de Windows há mais de 20 anos que decidiu migrar seu computador do escritório para Linux Mint em busca de estabilidade e redução de custos com licenças. Utiliza o computador diariamente para planilhas, emissão de notas fiscais e navegação web. |
| **Habilidades Técnicas** | Básicas a intermediárias em ferramentas de escritório (Excel/Calc) e navegadores; iniciante em Linux; desconhece comandos de terminal e receia danificar o sistema operacional ao executar scripts desconhecidos. |
| **Objetivos no Fórum** | • **Objetivo Pessoal (Visceral)**: Sentir segurança e tranquilidade no novo ambiente sem receio de travar o computador de trabalho.<br>• **Objetivo Prático (Comportamental)**: Obter suporte passo a passo para configuração de periféricos (como impressoras e scanners), encontrar alternativas a programas legados do Windows e tirar dúvidas pontuais sem ser julgado por falta de conhecimento técnico.<br>• **Objetivo Corporativo/Comunitário**: Compreender a dinâmica do fórum para manter seu ambiente profissional em pleno funcionamento. |
| **Frustrações e Dores** | • Respostas excessivamente técnicas com jargões ou comandos de terminal sem explicação do que cada parâmetro faz.<br>• Dificuldade em categorizar seu problema no momento de postar uma dúvida.<br>• Processos de cadastro extensos ou confusos quando precisa de uma ajuda rápida para uma tarefa de trabalho. |
| **Citação Representativa** | *"Preciso que meu computador e minha impressora funcionem para eu entregar meus relatórios; se a resposta for simples e sem complicação, consigo resolver na hora."* |
| **Relação com o Fórum** | Acessa o Fórum Diolinux Plus principalmente sob demanda (quando encontra um problema técnico ou incompatibilidade); lê tópicos de boas-vindas e categorias de suporte para iniciantes. |

_Fonte: Elaborada por [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant), 2026._

Conforme detalhado na Tabela 3, Carlos valoriza fluxos de cadastro sem atrito, formulários simplificados de criação de tópicos com sugestões de preenchimento e um ambiente acolhedor da comunidade.

---

## Persona 3: Mariana Ribeiro, a Pesquisadora Autônoma (Persona Secundária) <a id="persona-3-usuario-pesquisador-autonomo-persona-secundaria"></a>

- **Autor Principal**: [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev)
- **Revisor**: [Vinicius Silva Araruna](https://github.com/ViniciusA05)
- **Status**: **Persona Secundária**

Mariana personifica o usuário analítico que utiliza intensamente a pesquisa interna da plataforma para solucionar gargalos técnicos de forma independente, evitando a redundância de postagens.

A Figura 3 ilustra a caracterização visual de Mariana Ribeiro.

<div style="text-align: center; margin: 1.5rem 0;" markdown="1">

![Retrato ilustrativo da Persona 3: Mariana Ribeiro](../assets/personas/persona-3-mariana.jpg){ style="max-width: 240px; border-radius: 12px;" }

**Figura 3** — Caracterização visual da Persona 3: Mariana Ribeiro.  
_Fonte: Imagem ilustrativa gerada por IA para caracterização da persona (Cooper, 1999), 2026._

</div>

A Tabela 4 apresenta o detalhamento completo dos atributos da Persona 3, estruturados segundo Barbosa et al. (2021).

**Tabela 4** — Detalhamento da Persona 3: Mariana Ribeiro

| Dimensão | Atributos e Detalhamento da Persona |
| :--- | :--- |
| **Identificação** | **Nome**: Mariana Ribeiro |
| | **Idade / Ocupação**: 29 anos, Analista de Dados e Pesquisadora Acadêmica. |
| | **Escolaridade / Local**: Mestranda em Ciência da Computação, reside em Belo Horizonte/MG. |
| **Demografia e Contexto** | Utiliza Ubuntu LTS e Debian há 3 anos para desenvolvimento de modelos estatísticos, rotinas em Python e manipulação de bases de dados abertas. Acessa múltiplos fóruns técnicos e repositórios acadêmicos semanalmente. |
| **Habilidades Técnicas** | Intermediárias a avançadas; familiarizada com terminal, manipulação de arquivos, ambientes virtuais e sintaxe de busca avançada; valoriza documentação reprodutível e fontes confiáveis. |
| **Objetivos no Fórum** | • **Objetivo Pessoal (Visceral)**: Resolver problemas técnicos de forma rápida e autônoma, otimizando seu tempo de pesquisa.<br>• **Objetivo Prático (Comportamental)**: Encontrar tópicos consolidados que contenham soluções verificadas (*soluções aceitas*), aplicando filtros por categoria, data e relevância para não perder tempo com tópicos desatualizados.<br>• **Objetivo Corporativo/Comunitário**: Evitar a criação de tópicos duplicados e validar soluções propostas antes de aplicá-las em ambiente de produção/estudo. |
| **Frustrações e Dores** | • Mecanismos de busca interna com filtros pouco intuitivos ou que retornam tópicos antigos de 5 anos atrás no topo sem indicação de obsolescência.<br>• Discussões longas sem marcação clara de qual resposta realmente resolveu a questão.<br>• Falta de filtros refinados por versão de distribuição ou tags específicas. |
| **Citação Representativa** | *"Antes de abrir uma pergunta e esperar horas por uma resposta, prefiro buscar com bons filtros; quase sempre alguém já passou pelo mesmo problema e a solução já foi validada."* |
| **Relação com o Fórum** | Visita o fórum 2 a 3 vezes por semana via desktop; usa intensamente a barra de busca e páginas de tópicos resolvidos; raramente posta novas perguntas, a menos que a pesquisa não traga nenhuma resposta satisfatória. |

_Fonte: Elaborada por [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev), 2026._

Conforme detalhado na Tabela 4, Mariana demanda um mecanismo de busca robusto com filtros rápidos por data, categoria e status de resolução (*solved*), além de sinalizações visuais claras de respostas corretas.

---

## Histórico de Versão

A Tabela 5 documenta o histórico de versões deste artefato.

**Tabela 5** — Histórico de versão do documento

| Versão | Data | Descrição | Autor(es) | Revisor(es) |
| :---: | :---: | :--- | :---: | :---: |
| `1.0` | 26/09/2026 | Estruturação metodológica, consolidação do elenco de personas e autoria individual da Persona 1 (Lucas Mendonça) por Vinicius Silva Araruna | [Vinicius Silva Araruna](https://github.com/ViniciusA05) | [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) |
| `1.1` | 20/10/2026 | Preenchimento completo das fichas da Persona 2 (Carlos Eduardo por Gustavo Antonio) e Persona 3 (Mariana Ribeiro por Edvaldo Soares), remoção de todos os placeholders e alinhamento aos Perfis de Usuário | [Gustavo Antonio](https://github.com/gus-ant), [Edvaldo Soares](https://github.com/PajeMurici-dev) | [Vinicius Silva Araruna](https://github.com/ViniciusA05) |
| `1.2` | 21/10/2026 | Harmonização da declaração de uso de IA Generativa contemplando as Personas 2 e 3 em atendimento à revisão por pares do PR #95 | [Gustavo Antonio](https://github.com/gus-ant) | [Vinicius Silva Araruna](https://github.com/ViniciusA05) |
| `1.3` | 19/11/2026 | Sanitização documental da Entrega 8: substituição de créditos genéricos pelos nomes completos dos autores ativos | [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant) | [Vinicius Silva Araruna](https://github.com/ViniciusA05) |
| `1.4` | 29/11/2026 | Incorporação dos retratos ilustrativos das 3 personas (Figuras 1 a 3), alinhamento da Tabela 1 aos nomes exatos de `perfil-usuario.md` com nota metodológica sobre perfis documentais, alinhamento empírico de Lucas Mendonça ao Perfil 1 e às entrevistas P1/P2, e completude da ficha (Tarefas Principais, Relacionamentos Interpessoais e Expectativas/Modelo Mental) | [Vinicius Silva Araruna](https://github.com/ViniciusA05) | [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant) |

_Fonte: Elaborada por Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva e Vinicius Silva Araruna, 2026._

_Legenda de siglas:_ FGA — Faculdade UnB Gama; IA — Inteligência Artificial; IHC — Interação Humano-Computador; LLM — *Large Language Model* (Modelo de Linguagem Grande); PR — *Pull Request*; UnB — Universidade de Brasília.

---

## Referências Bibliográficas

[1] BARBOSA, Simone Diniz Junqueira; SILVA, Bruno Santana da. *Interação Humano-Computador*. 1. ed. Rio de Janeiro: Elsevier, 2010.

[2] BARBOSA, Simone Diniz Junqueira et al. *Interação Humano-Computador e Experiência do Usuário*. 1. ed. Rio de Janeiro: Autopublicação, 2021.

[3] COOPER, Alan. *The inmates are running the asylum: Why high-tech products drive us crazy and how to restore the sanity*. Indianapolis: Sams Publishing, 1999.

[4] COURAGE, Catherine; BAXTER, Kathy. *Understanding your users: A practical guide to user requirements methods, tools, and techniques*. San Francisco: Morgan Kaufmann Publishers, 2005.

[5] PRUITT, John; ADLIN, Tamara. *The Persona Lifecycle: Keeping People in Mind Throughout Product Design*. San Francisco: Morgan Kaufmann, 2006.

[6] SALES, André Barros de. *Plano de Ensino da Disciplina de Interação Humano Computador*. Brasília: Universidade de Brasília, Faculdade UnB Gama, 2026.

---

## Agradecimentos e Uso de Inteligência Artificial (IA) Generativa

Durante a organização do layout em Markdown e estruturação das tabelas deste artefato, foi utilizado suporte supervisionado de Inteligência Artificial Generativa (LLM). Toda a concepção arquetípica da Persona 1, delimitação do elenco, alinhamento empírico às entrevistas P1/P2 e fundamentação metodológica foram concebidas, redigidas e validadas por Vinicius Silva Araruna. Para a estruturação dos atributos, síntese de dados e formatação em Markdown das fichas completas da Persona 2 (Carlos Eduardo) e da Persona 3 (Mariana Ribeiro), os autores Gustavo Antonio Rodrigues e Silva e Edvaldo Soares Brasileiro Filho contaram com o suporte computacional supervisionado do Google Gemini, mantendo o rigor analítico, empírico e a responsabilidade autoral humana integral sobre o conteúdo final. As imagens ilustrativas das três personas (Figuras 1 a 3) foram geradas por Inteligência Artificial exclusivamente para caracterização visual dos arquétipos (Cooper, 1999).
