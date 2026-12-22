# INSTRUÇÕES DE CRIAÇÃO — Protótipo Interno Demonstrativo (Google AI Studio)

Use este guia junto com `CONTEXTO_MESTRE.md` e os **6 arquivos JSON** desta pasta para desenvolver uma aplicação web local interativa. **Não reinterprete documentos originais** — toda a verdade de dados está estritamente nos 6 JSONs fornecidos.

---

## 1. Stack, execução local e proibições absolutas

- **Tecnologia:** aplicação **HTML5 / CSS3 / JavaScript (ES6+) 100% local**, sem backend, sem banco de dados externo, sem chamadas a APIs externas e sem telemetria. Deve abrir e funcionar localmente (suportando leitura dos 6 JSONs na mesma pasta ou embutidos via carregamento local sem perda de fidelidade).
- **Proibição de publicação ou deploy (`T32` / `DEC-30`):** **NÃO** publicar, fazer deploy em nuvem, gerar links públicos nem preparar artefatos como "apresentação executiva oficial". O entregável é **exclusivamente um protótipo interno demonstrativo**.
- **Proibição de inventar dados, relações, medições ou benefícios (`R1` / `R8`):**
  - **NÃO** criar números, percentuais de ganho, economias, ROI ou simuladores quantitativos.
  - **NÃO** promover estimativas (`EV-EST`) a medições (`placar_ga.medidos` é rigorosamente `0` de `7`).
  - **NÃO** inventar arestas entre gerências além de `arestas_fluxo` em `mapa_gerencias_processos.json`, nem marcar dependências como confirmadas (`confirmada_pelas_duas_areas = false`).
  - **NÃO** exibir `BP-GA-04` na vitrine principal (`visivel_na_vitrine_principal = false`).
  - **NÃO** propor intervenções para contratos/portfólio (SAP Flow 360 — exibir somente como interface fora de intervenção).
  - **NÃO** introduzir nomes individuais, clientes externos, firmas de auditoria ou identificadores técnicos internos (`DEC-18`).

---

## 2. Arquitetura de experiência (Guiada + Livre integradas)

Construa uma aplicação integrada que una **dois modos complementares** sob uma mesma barra de navegação limpa:

1. **Apresentação Guiada (7 Blocos + Modo Apresentação):** percorre os 7 blocos de `apresentacao_7_blocos.json` de forma fluida, com botões de atalho direto para explorar o Mapa de Gerências, o Painel de Boas Práticas e a Régua de Indicadores sem perder o fio condutor.
2. **Exploração Livre (6 Módulos da Fase 8):** permite navegar livremente entre os 6 módulos:
   - **Módulo 1 — Apresentação em 7 Blocos** (`apresentacao_7_blocos.json`): narrativa guiada com destaques em linguagem simples e botão "Ver evidências".
   - **Módulo 2 — Mapa Interativo de Gerências e Processos (DESTAQUE CENTRAL — `DEC-28`)** (`mapa_gerencias_processos.json`): visualização interativa de rede colocando a **GA Atendimento (`GER-02`)** ao centro com seus 4 processos, conectada às demais gerências da AMS, clientes externos agregados, liderança e interface SAP Flow 360. Ao clicar em nós ou arestas, exibir painel lateral com entradas/saídas, status de confirmação (`confirmada_pelas_duas_areas = false`), tipo de vínculo (declarado, contexto P2, destino em confirmação, interface fora de intervenção), **oportunidades transversais** associadas e contador das `7` menções ambíguas pendentes.
   - **Módulo 3 — Painel de Boas Práticas e Oportunidades** (`painel_boas_praticas_oportunidades.json`): abrir com vitrine em destaque dos **Ativos e Boas Práticas Existentes da GA** (`DEC-29`, exibindo apenas itens com `visivel_na_vitrine_principal = true`), seguida das 12 oportunidades filtráveis por eixo (Rastreabilidade e Medição, Governança e Acessibilidade, Padronização da Consolidação, Iniciativas a Verificar), sempre com rótulo "Proposta preliminar (não aprovada)".
   - **Módulo 4 — Régua de Indicadores (Estimado × Medido × Pendente)** (`regua_indicadores.json`): placar no topo (`0` medidos · `7` estimados · `6` sem documento de referência), cartões dos 7 indicadores com aviso obrigatório de estimativa, tabela dos 5 métodos de medição de benefícios (sem valores) e quadro separado de contexto comparativo P2.
   - **Módulo 5 — Demonstrações Conceituais de Melhorias** (`demos_conceituais_melhorias.json`): 4 cartões interativos ilustrativos (`DEMO-01` a `DEMO-04`) mostrando prontidão, dados usados e caminhos tecnológicos ilustrativos (com aviso permanente de que não há proposta ou autorização de software).
   - **Módulo 6 — Biblioteca de Evidências** (`biblioteca_evidencias.json`): catálogo pesquisável e filtrável das 70 evidências mascaradas e 14 fontes (por escopo, fonte, tipo `EV-*` e status `VAL-*`).

---

## 3. Diretrizes de interface, linguagem e usabilidade

- **Estética moderna, corporativa e sofisticada:** paleta limpa e sóbria (fundo claro de alto contraste, grafite/ardósia para tipografia, acento laranja/âmbar corporativo discreto e cores semânticas suaves para status de validação), tipografia legível, espaçamento generoso e microinterações sutis.
- **Linguagem simples por padrão (`DEC-27`):** na interface principal, renderizar **exclusivamente** os campos dentro de `apresentacao` (títulos naturais, resumos claros e etiquetas amigáveis). **Nunca** poluir cartões executivos com códigos técnicos (`EV-DIR`, `VAL-2`, `EVD-00016`, `OPP-01`).
- **Evidências sob demanda:** todo cartão, bloco, nó do mapa ou indicador deve oferecer um botão discreto *"Ver evidência e rastreabilidade"* que abre uma **gaveta lateral (drawer) ou modal** exibindo os campos de `camada_evidencias` (`EVD`, `FNT`, `EV-*`, `VAL-*`, ressalvas) e link direto para a Biblioteca de Evidências.
- **Selo permanente de protótipo interno (`DEC-30`):** exibir em todas as telas (inclusive no Modo Apresentação) uma faixa fixa e discreta contendo o texto exato de `meta.selo_obrigatorio_ui`:
  > `PROTÓTIPO INTERNO DEMONSTRATIVO · DADOS PRELIMINARES EM VALIDAÇÃO · NÃO AUTORIZADO PARA PUBLICAÇÃO EXECUTIVA`
- **Modo Apresentação:** botão dedicado (e atalho `F` ou `P`) que oculta menus secundários, amplia tipografia e foco visual para conduzir os 7 blocos em tela cheia ou projetor, mantendo visível o selo de protótipo interno e o acesso sob demanda às evidências.
- **Navegação por teclado:**
  - `←` / `→` para avançar e retroceder nos 7 blocos (na apresentação guiada);
  - `1` a `6` para alternar rapidamente entre os 6 módulos;
  - `E` para abrir/fechar a gaveta de evidências do item selecionado;
  - `Esc` para fechar gavetas/modais ou sair do Modo Apresentação.
- **Responsividade:** layout fluido funcionando sem quebras em projetores/desktops (`1440px+`), notebooks (`1280px`) e tablets (`768px`).

---

## 4. Critérios de verificação do protótipo gerado

Antes de considerar o protótipo pronto para revisão interna:
1. Todos os dados são lidos exclusivamente dos 6 JSONs (zero texto/número inventado).
2. O selo permanente de protótipo interno aparece em todos os módulos e no Modo Apresentação.
3. Nenhum código técnico (`EV-*`, `VAL-*`, `EVD-*`, `OPP-*`) domina a tela principal; todos abrem sob demanda.
4. O Mapa de Gerências permite filtrar vínculos e explorar oportunidades transversais com destaque central.
5. Boas práticas e ativos existentes aparecem antes de lacunas; nenhuma frase culpa a GA pela validação pendente.
6. Nenhum dado sensível foi introduzido no código-fonte.
