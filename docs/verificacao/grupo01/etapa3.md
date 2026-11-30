# Avaliação do Grupo +1 — Grupo 01 (Microsoft Teams) — Etapa 3

## Tabela de Contribuição

A Tabela 0 apresenta a distribuição de responsabilidades e as ferramentas utilizadas na realização desta avaliação.

**Tabela 0** — Matriz de Contribuição da Avaliação do Grupo 01

| Integrante | Contribuição no Artefato | Data | Ferramenta de IA e Contribuição |
| :--- | :--- | :---: | :--- |
| [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) | Revisão técnica da matriz de conformidade e apoio na consolidação dos dados de inspeção | 10/10/2026 | Suporte na formatação Markdown e tabelas sob supervisão dos discentes |
| [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant) | [Auditoria técnica de governança, repositório e metas de usabilidade; consolidação das métricas e apresentação em vídeo](https://youtu.be/lttsLbInYaM) | 10/10/2026 | Suporte na estruturação Markdown e tabelas sob supervisão dos discentes |
| [Vinicius Silva Araruna](https://github.com/ViniciusA05) | [Coordenação geral da inspeção, auditoria de características, princípios e guia de estilo; redação do relatório e apresentação em vídeo](https://youtu.be/lttsLbInYaM) | 10/10/2026 | Suporte na estruturação Markdown e tabelas sob supervisão dos discentes |

_Fonte: Elaborada por Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva e Vinicius Silva Araruna, 2026._

---

## Introdução

Este documento consolida o **relatório formal de avaliação técnica e acadêmica do Grupo +1 (Grupo 01)** referente à **Etapa 3** (Análise de Requisitos: Características da Plataforma, Princípios Gerais de Projeto, Metas de Usabilidade e Guia de Estilo), conduzido pelos discentes **Vinicius Silva Araruna**, **Gustavo Antonio Rodrigues e Silva** e **Edvaldo Soares Brasileiro Filho**, representando o **Grupo 08** na disciplina de Interação Humano-Computador (FGA0173 — Turma 01), ministrada pelo Prof. Dr. André Barros de Sales na Faculdade UnB Gama da Universidade de Brasília (FGA/UnB).

A dinâmica de avaliação entre grupos da disciplina estabelece que a equipe audite os artefatos produzidos pelo grupo sucessor na escala cíclica (Grupo N + 1, onde o Grupo 08 inspeciona o Grupo 01), aplicando rigorosamente os critérios oficiais contidos no Plano de Ensino da disciplina (*Sales, 2026*) e os fundamentos consolidados na literatura canônica de IHC (*Barbosa et al., 2021; Mayhew, 1999; Nielsen, 1994; ISO 9241-11, 2019; Rogers, Sharp & Preece, 2013; W3C/WCAG 2.2, 2023*). O objetivo desta auditoria é assegurar a excelência científica, apontar fragilidades de forma construtiva e fornecer recomendações práticas para subsidiar os ajustes pós-feedback da equipe auditada.

_Autor do Item Teórico: [Vinicius Silva Araruna](https://github.com/ViniciusA05)_
*(Fundamentação teórica de inspeção formal em Fagan, 1976 e Barbosa et al., 2021).*

!!! info "Reavaliação Global na Etapa 8 (Fase 4 de Fagan: Registro em Vídeo)"
    Uma nova auditoria global da Fase 4 de Fagan foi conduzida na Etapa 8 sobre os artefatos desta entrega. Consulte o [Relatório Etapa 8](etapa8.md) e os trechos correspondentes nos vídeos de inspeção do Grupo 01:

    - **Bloco Geral + T1 João Paulo — Vinicius ([`AnF4fOPFRJw`, 47:06](https://youtu.be/AnF4fOPFRJw))**:
      - **Requisitos, Plataforma, Princípios, Metas e Guia de Estilo (`Lista 13`)**: [36:51](https://youtu.be/AnF4fOPFRJw?t=36m51s)
    - **T3 Lucas Sales — Edvaldo ([`A43-3t5ugoc`, 14:42](https://youtu.be/A43-3t5ugoc))**:
      - **Requisitos, Plataforma, Princípios, Metas e Guia de Estilo (`Lista 13`)**: [10:50](https://youtu.be/A43-3t5ugoc?t=10m50s)

---

## Identificação do Projeto Avaliado

A Tabela 1 sintetiza as informações cadastrais, o ambiente de versionamento e os links diretos para os artefatos inspecionados do Grupo 01.

**Tabela 1** — Dados de identificação do Grupo 01 e ambiente de documentação

| Item | Detalhamento |
| :--- | :--- |
| **Grupo Avaliado** | Grupo 01 (Grupo +1 na escala cíclica) |
| **Objeto de Estudo (Sítio)** | Microsoft Teams (ambiente colaborativo e educacional) |
| **Etapa Avaliada** | Etapa 3: Princípios Gerais de Projeto, Metas de usabilidade, Guia de Estilo e Características da plataforma (Análise de Requisitos) |
| **Versão / Commit Avaliado** | `f0c8a2fbe196c13a5dd03f8539595eccc6444e7e` (*Tue Oct 6 22:54:19 2026 -0300*, branch `main`) |
| **Data da Avaliação** | 10/10/2026 |
| **Repositório no GitHub** | [github.com/Interacao-Humano-Computador/2026.2-Grupo01](https://github.com/Interacao-Humano-Computador/2026.2-Grupo01) |
| **Documentação no GitPages** | [interacao-humano-computador.github.io/2026.2-Grupo01](https://interacao-humano-computador.github.io/2026.2-Grupo01/) |
| **Artefatos Inspecionados** | • [Características Gerais](https://interacao-humano-computador.github.io/2026.2-Grupo01/analise_de_requisitos/caracteristicas_gerais/)<br/>• [Princípios Gerais](https://interacao-humano-computador.github.io/2026.2-Grupo01/analise_de_requisitos/principios_gerais/)<br/>• [Metas de Usabilidade](https://interacao-humano-computador.github.io/2026.2-Grupo01/analise_de_requisitos/metas_usabilidade/)<br/>• [Guia de Estilo](https://interacao-humano-computador.github.io/2026.2-Grupo01/analise_de_requisitos/guia_estilo/) |
| **Vídeo da Apresentação da Etapa 3 (Grupo 01)** | **Não disponibilizado (Falha Crítica)**: Inexistência de gravação ou página de apresentação da Etapa 3 no GitPages ou repositório. Em `atas/reunioes.md` há apenas o vídeo da Etapa 1. Em `cronograma_executado.md`, a atividade 3.6 consta como *"A ser realizada"* / *"A definir"*. |
| **Gravação das Reuniões da Etapa 3 (Grupo 01)** | **Não disponibilizadas**: Inexiste ata de reunião registrada para a Etapa 3 na Tabela 1 de `reunioes.md` e nenhum link de gravação síncrona publicado. |
| **Vídeo da Avaliação Realizada pelo Grupo 08** | [Assistir no YouTube (lttsLbInYaM)](https://youtu.be/lttsLbInYaM) |

_Fonte: Grupo 08, 2026._

!!! info "Relatório em PDF Padronizado para Entrega Acadêmica"
    Em conformidade com a exigência formal do enunciado do Aprender 3 (*"InspecçãoGrupomais1Projeto%20PrincGeraisMetasUsabGuiaEstiloSite.pdf"*), o documento consolidado da inspeção com cabeçalho institucional UnB/FGA, paginação dinâmica e quadro analítico completo está disponível para download:
    [:material-file-pdf-box: **Inspecao_Grupo01_Etapa3_Principios_Metas_GuiaEstilo.pdf**](../../assets/relatorios/Inspecao_Grupo01_Etapa3_Principios_Metas_GuiaEstilo.pdf)

---

## Vídeo da Gravação da Avaliação

O vídeo a seguir documenta a auditoria técnica da Etapa 3 do Grupo 01, conduzida pelos discentes Vinicius Silva Araruna e Gustavo Antonio Rodrigues e Silva representando o Grupo 08.

<div style="text-align: center; margin: 1.5em 0;" markdown="1">
  <iframe width="720" height="405" src="https://www.youtube.com/embed/lttsLbInYaM" title="Avaliação do Grupo +1 (Grupo 01 — Microsoft Teams) | IHC 2026.2" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
  <p align="center" style="font-size: 0.85em; color: #64748B;"><b>Vídeo 1</b> — Gravação da avaliação formal do Grupo 01 referente à Etapa 3. (Fonte: Grupo 08, 2026).</p>
</div>

Caso não consiga visualizar o player incorporado acima, acesse diretamente através do link: [Assistir no YouTube (lttsLbInYaM)](https://youtu.be/lttsLbInYaM).

---

## 1. Matriz Geral de Inspeção da Entrega 3 (18 Critérios da Disciplina)

A conformidade técnica dos artefatos produzidos pelo Grupo 01 foi examinada frente aos 18 itens que estruturam a lista de verificação oficial da Entrega 3 na disciplina. A Tabela 2 apresenta o diagnóstico detalhado para cada critério.

**Tabela 2** — Auditoria dos itens de conteúdo, desenvolvimento e governança da Etapa 3 (Grupo 01)

| ID | Critério Oficial de Inspeção | Avaliação | O que foi feito no repositório do Grupo 01 | Diagnóstico Técnico e Recomendações |
| :---: | :--- | :---: | :--- | :--- |
| **01** | **Características da Plataforma** | ⚠️ Incompleto | Documentou contexto e características físicas (Tabela 1) e lógicas (10 subseções), relacionando com o redesenho (Tabela 2). | Falta inserir o print/foto da p. 105 de Barbosa e Silva (2021), adicionar a linha de autoria teórica formal e detalhar benchmark de consumo de hardware/banda e motores de renderização de navegadores. |
| **02** | **Princípios Gerais: Teoria e Fotos** | ❌ Não | Apresentou introdução teórica relacionando Barbosa e Silva ao Teams. | O texto referencia unicamente a edição desatualizada de 2010 (Elsevier), sem fotos das páginas do livro-texto e sem indicação de autor do item teórico. |
| **03** | **Princípios Gerais: 8 Tópicos Canônicos** | ⚠️ Incompleto | Descreveu 7 princípios com excelente rastreabilidade na entrevista do estudante João e diretrizes de interface. | Omitiu o 8º princípio canônico de Barbosa e Silva: "Projeto para Erros" (tolerância a falhas, ações reversíveis e recuperação ampla), que não se confunde com prevenção de erros. |
| **04** | **Metas de Usabilidade e UX: Teoria e Foto** | ⚠️ Incompleto | Fundamentou as 4 metas de avaliação (Cap. 11 de Barbosa et al.) e os 5 fatores de usabilidade de Nielsen (1994) e ISO 9241-11. | Omitiu completamente as Metas de Experiência do Usuário (UX) de Rogers, Sharp & Preece (2013), a foto da p. 106 de Barbosa et al. e a autoria teórica formal. |
| **05** | **Metas de Usabilidade: Justificativa e Faixas** | ✅ Sim | Tabela 4 completa com 12 indicadores (I1 a I12), faixas numéricas (Inaceitável, Aceitável, Ideal), ancoragem no SUS e 4 tarefas HTA. | Plenamente atendido. O artefato estabelece excelente rigor operacional e discussão lúcida de trade-offs de interface (Seção 3.5). |
| **06** | **Guia de Estilo: Teoria e Foto do Livro** | ⚠️ Incompleto | Cita o Ciclo de Mayhew (1999) na introdução contextualizando a consistência de interface. | Falta dedicar uma subseção conceitual autônoma com foto da obra de Mayhew (1999) ou Barbosa et al. e incluir a linha de autor teórico discente. |
| **07** | **Guia de Estilo: Seções de Mayhew** | ✅ Sim | Estruturou tipografia, paleta com cálculo WCAG 2.2, janelas, grids de 4 px, layout e biblioteca de componentes. | Plenamente atendido. Artefato de altíssima densidade técnica, cobrindo integralmente as exigências estruturais de Mayhew. |
| **08** | **Guia de Estilo: Imagens e Evidências** | ⚠️ Incompleto | Apresentou esquema visual em HTML (Figura 1) e tabela detalhada de padrões. | Faltam capturas reais anotadas de componentes do Teams para evidenciar o estilo atual e não foi disponibilizado arquivo PDF avulso para download. |
| **09** | **Itens Teóricos Individuais e Autoria Formal** | ❌ Não | Os membros dividiram as páginas (Lucas, João Paulo, Evellyn). | Nenhum bloco conceitual apresenta a linha mandatória `_Autor do Item Teórico: [Nome do Autor]_` para validação de autoria acadêmica discente. |
| **10** | **Tabela de Contribuição no Topo dos Artefatos** | ⚠️ Incompleto | Tabelas presentes no topo de todos os 4 artefatos da Etapa 3 com datas e descrição. | Os nomes dos integrantes e revisores estão grafados em texto puro, sem hiperligações funcionais para os perfis no GitHub. |
| **11** | **Histórico de Versão e Revisão por Pares** | ⚠️ Incompleto | Históricos de versão padronizados presentes em todas as páginas com numeração semântica. | A coluna de "Revisor(es)" encontra-se 100% vazia em todas as versões de todos os artefatos da Etapa 3, evidenciando ausência de revisão cruzada por pares. |
| **12** | **Introdução nos Artefatos da Etapa 3** | ✅ Sim | Todos os 4 artefatos iniciam com texto contextualizando o Microsoft Teams e os objetivos específicos da etapa. | Plenamente atendido, sem ressalvas. |
| **13** | **Chamadas de Tabelas e Imagens no Texto** | ⚠️ Incompleto | Metas de Usabilidade e Guia de Estilo chamam tabelas e figuras no corpo textual. | Em Princípios Gerais, a tabela da Seção 3 ("Relação entre Princípios, Problemas e Soluções") não possui título, numeração ABNT, fonte nem chamada no texto. |
| **14** | **Cronograma Executado da Entrega 3** | ❌ Não | Documento `cronograma_executado.md` presente no repositório. | Atividades 3.1 a 3.8 constam como "A ser realizada" e "A definir". Além disso, persistem resíduos de texto de cópia do projeto anterior ("uso do Oppia" nos itens 2.4 e 3.1). |
| **15** | **Ata da Reunião da Etapa 3** | ❌ Não | Página `atas/reunioes.md` presente no repositório. | Inexiste ata de reunião registrada para a Etapa 3. O último encontro registrado é a Reunião 2 de 16/09/2026, referente à etapa anterior. |
| **16** | **Gravação da Reunião da Etapa 3 no YouTube** | ❌ Não | Seção de gravações prevista no artefato de atas. | Inexiste qualquer gravação síncrona de alinhamento da equipe para o ciclo da Etapa 3. |
| **17** | **Vídeo de Apresentação da Etapa 3** | ❌ Não | Página `atas/reunioes.md` possui seção para apresentação. | **FALHA CRÍTICA**: Descumprimento mandatório do Plano de Ensino. O grupo não gravou nem publicou o vídeo da apresentação oficial da Etapa 3. |
| **18** | **Declaração de Uso de IA Generativa** | ⚠️ Incompleto | Presente com excelente redação e transparência no Guia de Estilo (Seção 4). | Ausente nos artefatos de Características da Plataforma e Princípios Gerais de Projeto. |

_Fonte: Grupo 08, 2026._

---

## 2. Avaliação Qualitativa Aprofundada por Artefato

### 2.1 Características da Plataforma (`caracteristicas_gerais.md`)
O artefato elaborado pelos discentes Lucas Sales e João Paulo delimita com clareza o contexto de uso do Microsoft Teams. A divisão entre propriedades físicas (Tabela 1: acesso multiplataforma, resolução de telas, periféricos, rede e sistema operacional) e lógicas (10 subseções cobrindo videoconferências, chat, canais, integração com SharePoint, calendário e permissões) é coerente com a literatura. Destaca-se muito positivamente a inclusão da **Tabela 2**, que conecta diretamente as características da plataforma às diretrizes do redesenho.
* **Pontos de Melhoria:** Inserir a fotografia da p. 105 de Barbosa e Silva; adicionar benchmark com requisitos mínimos de hardware (memória RAM do cliente Electron e taxa de transferência de rede em chamadas de voz versus vídeo 1080p); e formalizar a autoria teórica discente.

### 2.2 Princípios Gerais de Projeto (`principios_gerais.md`)
Elaborado por Lucas Sales e Evellyn Rocha, o documento destaca-se pela **forte ancoragem empírica**: os princípios foram operacionalizados a partir das dores reais relatadas na entrevista com o estudante João (poluição visual, desorientação na busca de materiais e notificações excessivas). A Seção 3 sintetiza essas relações em uma matriz pragmática de intervenção de interface.
* **Pontos de Melhoria:** **Corrigir a omissão do 8º Princípio Canônico de Barbosa e Silva ("Projeto para Erros")**, que contempla tolerância a falhas e suporte amplo a ações reversíveis (*undo/redo*); substituir a citação da edição desatualizada de 2010 pela edição canônica de 2021; anexar fotos das páginas do livro; e formatar a tabela da Seção 3 com numeração ABNT, legenda, fonte e chamada no texto.

### 2.3 Metas de Usabilidade e UX (`metas_usabilidade.md`)
O artefato de Lucas Sales e João Paulo demonstra notável maturidade metodológica ao fundamentar a avaliação nas 4 metas de Barbosa et al. (2021, Seção 11.2) e nos fatores de usabilidade de Nielsen (1994) e ISO 9241-11. A **Tabela 4** destaca-se como referência na disciplina: estabelece 12 indicadores operacionais quantitativos (I1 a I12), fixa faixas de valores (*Inaceitável, Aceitável e Ideal*), incorpora a escala SUS de Brooke (1996) e ancora as medições em 4 tarefas modeladas na HTA. A Seção 3.5 discute lucidamente os trade-offs de projeto.
* **Pontos de Melhoria:** **Saneamento da Omissão das Metas de UX**: O grupo limitou-se à usabilidade, omitindo as Metas de Experiência do Usuário de Rogers, Sharp & Preece (2013). Devem ser incorporados fatores afetivos e subjetivos desejáveis (agradável, motivador, engajador) e indesejáveis (frustrante, confuso, entediante). Recomenda-se também inserir foto da p. 106 de Barbosa et al. e linha de autoria teórica formal.

### 2.4 Guia de Estilo (`guia_estilo.md`)
O Guia de Estilo do Grupo 01 representa o artefato de maior densidade e qualidade técnica desta entrega. Alinhado ao ciclo de Mayhew (1999), o documento define regras prescritivas completas:
- **Tipografia (Tabela 1):** Segoe UI Variable com base em 16 px e escala em rem para ampliação até 200%;
- **Cores e Acessibilidade (Tabela 2):** Paleta completa com razões de contraste calculadas e aprovadas segundo os critérios 1.4.3 e 1.4.11 da WCAG 2.2 para temas claro e escuro;
- **Janelas e Grids (Tabelas 3 e 4):** 6 tipos de janelas e grid responsivo baseado estritamente na escala de 4 px com alvos de toque de 48 px;
- **Layout e Padrões (Tabela 5):** Esquema visual em HTML e padrões detalhados de componentes;
- **Rastreabilidade (Tabela 6):** Conexão explícita entre dores das personas e decisões do guia;
- **Transparência de IA:** Declaração de uso ético de IA Generativa conforme a SBC.
* **Pontos de Melhoria:** Incluir subseção teórica autônoma com foto da obra de Mayhew (1999); gerar e disponibilizar o arquivo em PDF para download avulso; e registrar revisores e linha de autoria discente.

---

## 3. Resumo Gráfico de Conformidade

Abaixo são apresentados os gráficos e percentuais consolidados da auditoria da Etapa 3 realizada sobre o Grupo 01.

### Resumo dos 18 Critérios da Etapa 3

<div class="dp-checklist-summary">
  <div class="dp-bar-wrap">
    <div class="dp-bar-label">✅ Atendido Plenamente (Sim)</div>
    <div class="dp-bar-track"><div class="dp-bar-fill dp-bar-ok" style="width:16.7%">3 / 18 (16,7%)</div></div>
  </div>
  <div class="dp-bar-wrap">
    <div class="dp-bar-label">⚠️ Atendido Parcialmente (Incompleto)</div>
    <div class="dp-bar-track"><div class="dp-bar-fill dp-bar-warn" style="width:44.4%">8 / 18 (44,4%)</div></div>
  </div>
  <div class="dp-bar-wrap">
    <div class="dp-bar-label">❌ Não Atendido (Omissão / Não)</div>
    <div class="dp-bar-track"><div class="dp-bar-fill dp-bar-fail" style="width:38.9%">7 / 18 (38,9%)</div></div>
  </div>
</div>

**Taxa Ponderada de Conformidade Técnica da Etapa 3: 38,9%** (considerando pesos 1,0 para Sim, 0,5 para Incompleto e 0,0 para Não).

---

## 4. Inconsistências Relevantes Identificadas

Durante o exame aprofundado dos artefatos da Etapa 3, foram identificadas seis inconsistências técnicas e de governança:

### 4.1 Ausência do Vídeo da Apresentação Oficial da Etapa 3
O Plano de Ensino da disciplina e o enunciado do Aprender 3 estabelecem que cada entrega deve conter obrigatoriamente a URL do vídeo de apresentação da equipe gravado no YouTube sob a modalidade "Não Listado". A ausência dessa gravação no GitPages compromete a avaliação da defesa oral e da capacidade de síntese do grupo.

### 4.2 Inexistência de Atas de Reunião da Etapa 3
A página `atas/reunioes.md` registra reuniões apenas até o dia 16/09/2026. Todo o ciclo de reuniões síncronas de outubro referente à divisão de trabalho da Etapa 3 ficou desprovido de registro documental e gravações audiovisuais.

### 4.3 Cronograma Executado Abandonado e Resíduos do Projeto Oppia
A Tabela 1 de `cronograma_executado.md` registra todas as atividades da Etapa 3 (3.1 a 3.8) como pendentes ("A ser realizada" e "A definir"). Além disso, identificou-se contaminação textual nos itens 2.4 e 3.1, que citam o "uso do Oppia" em vez do Microsoft Teams, denotando falta de revisão prévia à entrega.

### 4.4 Omissão do 8º Princípio Canônico ("Projeto para Erros")
A literatura canônica de Barbosa e Silva consagra oito princípios gerais de projeto. O Grupo 01 apresentou apenas sete, omitindo a arquitetura de tolerância a falhas, ações reversíveis e recuperação ampla.

### 4.5 Omissão Completa das Metas de Experiência do Usuário (UX)
Embora a formulação de Metas de Usabilidade seja impecável, a equipe omitiu por completo as Metas de UX (Rogers, Sharp & Preece, 2013), negligenciando dimensões afetivas e subjetivas centrais em sistemas colaborativos (sensação de acolhimento versus frustração e ansiedade).

### 4.6 Ausência de Revisão Cruzada por Pares
Em 100% dos artefatos da Etapa 3, a coluna de Revisor nas tabelas de contribuição e no histórico de versão encontra-se totalmente em branco, indicando que os documentos foram integrados na branch `main` sem validação por pares.

---

## 5. Recomendações Prioritárias para Ajustes Pós-Feedback

Com base nas oportunidades de melhoria identificadas, o Grupo 08 recomenda as seguintes ações corretivas para o Grupo 01:

1. **Gravar e Publicar Imediatamente o Vídeo da Apresentação da Etapa 3**: Criar a página de apresentação no GitPages incorporando o vídeo em modo Não Listado no YouTube;
2. **Atualizar o Cronograma Executado da Etapa 3**: Preencher as atividades 3.1 a 3.8 com as datas reais de realização, autores e revisores ativos, saneando menções residuais ao Oppia;
3. **Incorporar o 8º Princípio Canônico e as Metas de UX**: Adicionar o princípio "Projeto para Erros" com foto do livro canônico e estender o artefato de metas contemplando as metas subjetivas de UX (Rogers et al., 2013);
4. **Instituir a Revisão por Pares Efetiva**: Designar revisores e preencher os históricos de versões e tabelas de contribuição, inserindo os hiperlinks para os perfis do GitHub;
5. **Padronizar Chamadas ABNT e Linhas de Autoria Teórica**: Numerar e chamar todas as tabelas e figuras no corpo do texto e incluir a linha formal `_Autor do Item Teórico: [Nome]_` em todas as seções conceituais.

---

## Histórico de Versão

A Tabela 3 documenta o histórico de versões deste artefato de inspeção técnica.

**Tabela 3** — Histórico de versão do artefato

| Versão | Data | Descrição | Autor(es) | Revisor(es) |
| :---: | :---: | :--- | :---: | :---: |
| `1.0` | 10/10/2026 | Elaboração inicial da auditoria técnica da Etapa 3 do Grupo 01 (Grupo +1), matriz analítica de 18 critérios, síntese quantitativa e geração do relatório oficial em PDF | [Vinicius Silva Araruna](https://github.com/ViniciusA05), [Gustavo Antonio](https://github.com/gus-ant), [Edvaldo Soares](https://github.com/PajeMurici-dev) | [Gustavo Antonio](https://github.com/gus-ant), [Vinicius Silva Araruna](https://github.com/ViniciusA05) |
| `1.1` | 10/10/2026 | Adição do vídeo da gravação da avaliação do Grupo 01 no YouTube (lttsLbInYaM) e incorporação de iframe | [Vinicius Silva Araruna](https://github.com/ViniciusA05), [Gustavo Antonio](https://github.com/gus-ant) | [Gustavo Antonio](https://github.com/gus-ant), [Vinicius Silva Araruna](https://github.com/ViniciusA05) |

_Fonte: Grupo 08, 2026._

---

## Referências Bibliográficas

[1] BARBOSA, Simone Diniz Junqueira; SILVA, Bruno Santana da. *Interação Humano-Computador*. Rio de Janeiro: Elsevier / Campus, 2010.

[2] BARBOSA, Simone Diniz Junqueira et al. *Interação Humano-Computador e Experiência do Usuário*. 1. ed. Rio de Janeiro: Autopublicação, 2021.

[3] BROOKE, John. SUS: A 'Quick and Dirty' Usability Scale. In: JORDAN, Patrick W. et al. (Ed.). *Usability Evaluation in Industry*. London: Taylor & Francis, 1996. p. 189-194.

[4] ISO. *ISO 9241-11:2019 — Ergonomics of Human-System Interaction: Usability: Definitions and Concepts*. Genebra: International Organization for Standardization, 2019.

[5] MAYHEW, Deborah J. *The Usability Engineering Lifecycle: A Practitioner's Handbook for User Interface Design*. San Francisco: Morgan Kaufmann, 1999.

[6] NIELSEN, Jakob. *Usability Engineering*. San Francisco: Morgan Kaufmann, 1994.

[7] ROGERS, Yvonne; SHARP, Helen; PREECE, Jenny. *Design de Interação: Além da Interação Humano-Computador*. 3. ed. Porto Alegre: Bookman, 2013.

[8] SALES, André Barros de. *Plano de Ensino da Disciplina de Interação Humano-Computador*. Faculdade UnB Gama (FGA), Universidade de Brasília (UnB), 2026.

[9] W3C. *Web Content Accessibility Guidelines (WCAG) 2.2*. W3C Recommendation, 2023. Disponível em: <https://www.w3.org/TR/WCAG22/>. Acesso em: 10 out. 2026.

---

## Agradecimentos e Uso de Inteligência Artificial (IA) Generativa

A estruturação textual, organização das tabelas comparativas e síntese visual em Markdown contaram com o auxílio de Inteligência Artificial Generativa (LLM). Toda a conferência empírica dos links, análise crítica dos códigos-fonte, auditoria contra a rubrica do Plano de Ensino e elaboração das justificativas técnicas foram realizadas, verificadas e validadas integralmente pelos integrantes do Grupo 08.
