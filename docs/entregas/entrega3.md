# Entrega 3: Princípios Gerais de Projeto, Guia de Estilo, Características da Plataforma e Metas de Usabilidade

## Tabela de Contribuição e Uso de IA Generativa

| Integrante | Contribuição no Artefato | Data | Ferramenta de IA Utilizada | Propósito do Uso de IA |
| :--- | :--- | :---: | :--- | :--- |
| [Vinicius Silva Araruna](https://github.com/ViniciusA05) | Estruturação da página de síntese, consolidação dos links de artefatos, planejamento do roteiro de apresentação e Metas de Usabilidade | 05/10/2026 | Google Gemini (LLM) | Apoio na formatação Markdown e cronometragem de roteiro. |
| [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev) | Coautoria da síntese e alinhamento dos artefatos de características da plataforma e princípios gerais de projeto | 05/10/2026 | — | Revisão e validação conjunta. |
| [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant) | Coautoria da síntese e alinhamento dos artefatos de guia de estilo e ata de reunião nº 5 | 05/10/2026 | — | Revisão e validação conjunta. |

---

## Introdução

Esta página consolida os resultados obtidos pelo **Grupo 08** na **Entrega 3** da disciplina de Interação Humano-Computador (FGA0173), na Faculdade UnB Gama (FGA/UnB).

A Entrega 3 corresponde à conclusão da fase de **Análise de Requisitos** do Ciclo de Vida de Mayhew (1999), tendo como objeto de estudo empírico o **Fórum Diolinux Plus**. O propósito desta fase é sintetizar as restrições tecnológicas da plataforma, auditar os princípios gerais de design violados ou atendidos, formular metas mensuráveis de usabilidade e experiência do usuário (UX) e catalogar o guia de estilo visual, estabelecendo a base normativa para as futuras etapas de prototipação e avaliação.

!!! info "Reavaliação Global na Etapa 8 (Fase 4 de Fagan: Registro em Vídeo)"
    Uma auditoria global da Fase 4 de Fagan foi conduzida na Etapa 8 sobre os artefatos desta entrega e sobre a inspeção por pares correspondente:

    - **Artefatos do Grupo 08 — Geral + T1 ([`bTO_ZKRyQnY`, 42:08](https://youtu.be/bTO_ZKRyQnY))**: [38:37](https://youtu.be/bTO_ZKRyQnY?t=38m37s).
    - **Artefatos do Grupo 08 — T3 (`CF03`, [`fhSPEVU0mYI`, 16:11](https://youtu.be/fhSPEVU0mYI))**: [13:00](https://youtu.be/fhSPEVU0mYI?t=13m00s).
    - **Inspeção do Grupo 01 — Geral + T1 ([`AnF4fOPFRJw`, 47:06](https://youtu.be/AnF4fOPFRJw))**: Requisitos, Plataforma, Princípios, Metas e Guia de Estilo (`Lista 13`: [36:51](https://youtu.be/AnF4fOPFRJw?t=36m51s)).
    - **Inspeção do Grupo 01 — T3 Lucas Sales ([`A43-3t5ugoc`, 14:42](https://youtu.be/A43-3t5ugoc))**: Requisitos, Plataforma, Princípios, Metas e Guia de Estilo (`Lista 13`: [10:50](https://youtu.be/A43-3t5ugoc?t=10m50s)).

---

## Artefatos Produzidos na Etapa 3

A Tabela 1 lista todos os artefatos elaborados para a Entrega 3, indicando seus autores, revisores e hiperligações diretas para consulta.

**Tabela 1** — Artefatos da Entrega 3 do Grupo 08

| Artefato | Descrição Sintética | Autor(es) Principal(is) | Revisor(es) |
| :--- | :--- | :--- | :--- |
| [Características da Plataforma](../analise-requisitos/caracteristicas-da-plataforma.md) | Identificação das características técnicas do Discourse, limitações de hardware/software e restrições de design | [Edvaldo Soares](https://github.com/PajeMurici-dev), [Gustavo Antonio](https://github.com/gus-ant) | [Vinicius Silva Araruna](https://github.com/ViniciusA05) |
| [Princípios Gerais de Projeto](../analise-requisitos/principios-gerais-de-projeto.md) | Avaliação dos princípios e heurísticas clássicas de design aplicados criticamente à interface do fórum | [Edvaldo Soares](https://github.com/PajeMurici-dev), [Gustavo Antonio](https://github.com/gus-ant) | [Vinicius Silva Araruna](https://github.com/ViniciusA05) |
| [Metas de Usabilidade e UX](../analise-requisitos/metas-de-usabilidade.md) | Especificação das 6 metas de usabilidade e 5 metas de UX, cruzadas com personas, tarefas HTA e matriz de priorização | [Vinicius Silva Araruna](https://github.com/ViniciusA05) | [Edvaldo Soares](https://github.com/PajeMurici-dev), [Gustavo Antonio](https://github.com/gus-ant) |
| [Guia de Estilo](../analise-requisitos/guia-de-estilo.md) | Catalogação ergonômica em 6 seções canônicas de Mayhew (1999), WCAG 2.1, catálogo de componentes, atalhos do Discourse e [:material-file-pdf-box: PDF consolidado](../assets/relatorios/GuiaDeEstiloDiolinuxPlusGrupo08.pdf) | [Gustavo Antonio](https://github.com/gus-ant), [Edvaldo Soares](https://github.com/PajeMurici-dev) | [Vinicius Silva Araruna](https://github.com/ViniciusA05) |
| [Ata de Reunião nº 5](../atas/ata5.md) | Registro do alinhamento da equipe, divisão de responsabilidades da Entrega 3 e deliberações de planejamento | [Gustavo Antonio](https://github.com/gus-ant), [Edvaldo Soares](https://github.com/PajeMurici-dev) | [Vinicius Silva Araruna](https://github.com/ViniciusA05) |

_Fonte: Elaborada por Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva e Vinicius Silva Araruna, 2026._

---

## Apresentação da Etapa 3 (Gravação Audiovisual e Apresentação em Sala)

Em consonância com as diretrizes da disciplina de Interação Humano-Computador:
1. **Gravação Audiovisual Obrigatória:** A equipe realiza a gravação do vídeo de apresentação, disponibilizado publicamente em modo "Não Listado" no YouTube e incorporado diretamente nesta documentação.
2. **Apresentação Presencial em Sala de Aula:** A equipe realiza adicionalmente a apresentação presencial perante a turma.
3. **Foco Prático e Aplicado:** Em ambas as modalidades (vídeo e sala), a apresentação é estritamente focada em **como a equipe aplicou as teorias e no que foi efetivamente feito / resultados práticos obtidos na interface do Fórum Diolinux Plus**, prescindindo de aulas teóricas expositivas sobre os conceitos da literatura.

### Vídeo da Apresentação

O vídeo da apresentação da Entrega 3 será incorporado no quadro abaixo após a realização da gravação pela equipe.

<div style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; max-width: 100%; margin-bottom: 1.5rem;">
  <iframe 
    src="https://www.youtube.com/embed/MIRdtPGGHmM" 
    title="Apresentação da Entrega 3 - Grupo 08 - IHC 2026.2" 
    frameborder="0" 
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
    allowfullscreen 
    style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border-radius: 8px;">
  </iframe>
</div>

A Tabela 2 apresenta os dados de registro da gravação audiovisual da Entrega 3.

**Tabela 2** — Dados Técnicos da Gravação da Entrega 3

| Atributo | Detalhamento |
| :--- | :--- |
| **Link Direto (YouTube)** | [Assistir no YouTube (Não Listado)](https://youtu.be/MIRdtPGGHmM) |
| **Participantes** | Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva, Vinicius Silva Araruna |
| **Duração** | 09m 20s |
| **Data da Gravação** | 06/10/2026 |
| **Local de Gravação** | Google Meet |

_Fonte: Elaborada por Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva e Vinicius Silva Araruna, 2026._

---

## Estrutura de Tópicos da Apresentação

Para assegurar o cumprimento do limite temporal da disciplina e garantir que todos os discentes apresentem os resultados práticos de suas atividades, a Tabela 3 sintetiza a divisão de tópicos executada na gravação oficial ([Assistir no YouTube: MIRdtPGGHmM](https://youtu.be/MIRdtPGGHmM)).

**Tabela 3** — Estrutura Executada de Tópicos da Apresentação da Entrega 3

| Seção Temática | Discente(s) Responsável(is) | Foco Prático Abordado | Status do Registro |
| :--- | :--- | :--- | :---: |
| **Abertura e Identificação** | Vinicius Silva Araruna | Identificação do Grupo 08, introdução do Fórum Diolinux Plus e objetivos da Etapa 3 | 🟢 Concluído (00:00 – 01:30) |
| **Aplicação Prática: Características da Plataforma** | Edvaldo Soares Brasileiro Filho | Propriedades técnicas do Discourse, restrições tecnológicas e implicações no design | 🟢 Concluído (01:30 – 03:30) |
| **Aplicação Prática: Princípios Gerais de Projeto** | Vinicius Silva Araruna e Edvaldo Soares Brasileiro Filho | Avaliação heurística prática no fórum real com evidências de conformidade e violação | 🟢 Concluído (03:30 – 05:50) |
| **Aplicação Prática: Metas de Usabilidade, UX e Guia de Estilo** | Vinicius Silva Araruna e Gustavo Antonio Rodrigues e Silva | Mapeamento das metas com personas/tarefas HTA, matriz de priorização e padrões de interface | 🟢 Concluído (05:50 – 08:20) |
| **Síntese, Autoavaliação e Encerramento** | Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva e Vinicius Silva Araruna | Síntese dos resultados, autoavaliação da equipe e próximos passos do projeto | 🟢 Concluído (08:20 – 09:20) |

_Fonte: Elaborada por Edvaldo Soares Brasileiro Filho, Gustavo Antonio Rodrigues e Silva e Vinicius Silva Araruna, 2026._

---

## Ferramentas Utilizadas

Durante a Etapa 3, as seguintes ferramentas computacionais foram empregadas:
- **Discourse (Fórum Diolinux Plus):** Objeto empírico de inspeção e coleta de evidências de interface.
- **MkDocs com tema Material:** Compilação da documentação estática e geração do sítio no GitHub Pages.
- **Git e GitHub:** Controle de versão distribuído, branches temáticas, pull requests, revisões por pares e rastreamento de issues.
- **OBS Studio / Microsoft Teams:** Captação de áudio e vídeo da apresentação do grupo.
- **Canva / Google Slides:** Estruturação visual dos slides de suporte da apresentação.

---

## Histórico de Versão

| Versão | Data | Descrição | Autor(es) | Revisor(es) |
| :---: | :---: | :--- | :--- | :--- |
| `1.0` | 25/09/2026 | Criação da página síntese da Entrega 3 | [Gustavo Antonio](https://github.com/gus-ant) | [Vinicius Silva Araruna](https://github.com/ViniciusA05) |
| `2.0` | 05/10/2026 | Atualização integrando os artefatos (Características, Princípios Gerais, e Guia de Estilo), Perfil do Usuário e Ata 5 | [Gustavo Antonio](https://github.com/gus-ant) | [Vinicius Silva Araruna](https://github.com/ViniciusA05) |
| `2.1` | 06/10/2026 | Integração de Metas de Usabilidade e UX, container audiovisual e roteiro cronometrado da apresentação | [Vinicius Silva Araruna](https://github.com/ViniciusA05) | [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev), [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant) |
| `2.2` | 06/10/2026 | Inclusão do link oficial da gravação audiovisual da Entrega 3 no YouTube | [Vinicius Silva Araruna](https://github.com/ViniciusA05) | [Edvaldo Soares Brasileiro Filho](https://github.com/PajeMurici-dev), [Gustavo Antonio Rodrigues e Silva](https://github.com/gus-ant) |

---

## Declaração sobre o Uso de Inteligência Artificial Generativa

Declara-se que ferramentas de IA generativa (Google Gemini) foram utilizadas exclusivamente como suporte instrumental de formatação Markdown e auxílio no dimensionamento temporal do roteiro cronometrado da apresentação. O planejamento de conteúdo, a divisão de responsabilidades e as avaliações práticas reportadas foram elaborados e validados pelos integrantes do Grupo 08.

---

## Referências Bibliográficas

[1] BARBOSA, Simone Diniz Junqueira et al. *Interação Humano-Computador e Experiência do Usuário*. 1. ed. Rio de Janeiro: Autopublicação, 2021.

[2] MAYHEW, Deborah J. *The Usability Engineering Lifecycle: A Practitioner's Handbook for User Interface Design*. San Francisco: Morgan Kaufmann, 1999.

[3] NIELSEN, Jakob. *Usability Engineering*. Boston: Academic Press, 1993.

[4] PREECE, Jennifer; ROGERS, Yvonne; SHARP, Helen. *Design de Interação: Além da Interação Homem-Computador*. 3. ed. Porto Alegre: Bookman, 2013.
