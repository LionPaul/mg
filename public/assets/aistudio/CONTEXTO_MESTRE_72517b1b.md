# CONTEXTO MESTRE — Pacote de Transferência para Protótipo Interno Demonstrativo (WS6 | AMS)

**Projeto:** Inteligência Estratégica do Mapeamento de Gerências · ArcelorMittal Sistemas (AMS)
**Recorte prioritário:** GA Atendimento e Relacionamento com o Cliente (`GER-02`)
**Origem exclusiva deste pacote:** artefatos aprovados das Fases 6, 7 e 8 (`BaseMestra/Fase6/`, `BaseMestra/Fase7/` e `BaseMestra/Fase8/`). Nenhum arquivo corporativo original integra este pacote.
**Versão:** `1.0-prototipo-interno` · **Data:** 22/12/2026

> [!CAUTION]
> **ESCOPO E BLOQUEIO (`DEC-17` / `DEC-30` / `T32`):** este pacote destina-se **exclusivamente à criação de um protótipo interno demonstrativo local**. **Não autoriza publicação, deploy externo nem uso executivo oficial.** Todos os dados da GA encontram-se em status **PRELIMINAR — NÃO VALIDADO FORMALMENTE (`0` itens da GA em `VAL-0`)**.

---

## 1. Contexto do projeto WS6

O projeto de **Mapeamento de Gerências** integra a frente de **Knowledge & Documentation (WS6)** da ArcelorMittal Sistemas (AMS). Seu objetivo é compreender quais documentos cada gerência produz, recebe e precisa localizar — bem como o esforço envolvido — para construir um padrão simples, acessível e mensurável de gestão do conhecimento na AMS (`FNT-03`, `FNT-04`).

A metodologia do WS6 opera em ciclos enxutos (pré-entrevista, entrevista estruturada e validação junto à área), diferenciando rigorosamente o que foi declarado, o que é estimativa, o que é proposta preliminar e o que já foi formalmente validado.

---

## 2. Objetivo da apresentação e público-alvo provisório

- **Público-alvo provisório (`HIP-01`):** lideranças da AMS e participantes do WS6 (confirmação formal pendente em `PEN-16`).
- **Propósito duplo obrigatório (sem que B dilua A):**
  - **Propósito A (entrega prioritária):** apresentar com profundidade, clareza e rastreabilidade o que os **dois documentos prioritários (P0) da GA Atendimento** (`FNT-01` / `GA-RESP` e `FNT-02` / `GA-VAL`) revelam sobre processos, ativos existentes, lacunas e oportunidades da área.
  - **Propósito B (demonstração estratégica):** utilizar o caso da GA Atendimento para demonstrar o valor prático da metodologia WS6 e incentivar demais lideranças da AMS a participar das coletas, validações e indicação de guardiões do conhecimento.

---

## 3. Papel da GA Atendimento como estudo de caso (Fontes Prioritárias P0)

Os dois documentos da **GA Atendimento e Relacionamento com o Cliente (`GER-02`)** são as fontes prioritárias absolutas desta experiência (`66` das `70` evidências da Base Mestra pertencem à GA):
- **`FNT-01` (`GA-RESP` — P0.1):** formulário de levantamento declarado pela área (equipe declarada de 8 pessoas, 4 processos, 7 indicadores em estimativa).
- **`FNT-02` (`GA-VAL` — P0.2):** planilha de validação com 18 itens de inventário, 12 pontos do fluxo, 3 recortes de escopo e 7 pendências.

**Papel sistêmico da GA:** a área declara conectar estratégia, desempenho e experiência do cliente, atuando como **hub consolidador transversal** que recebe informações das demais gerências da AMS em 4 processos — **Relacionamento com o Cliente (`PRC-GA-01`)**, **Estratégia e Performance (`PRC-GA-02`)**, **Gestão de Compliance (`PRC-GA-03`)** e **Gestão da Qualidade (`PRC-GA-04`)** — para entregar dashboards, books de indicadores, visões de compliance e reportes executivos (`EVD-00008`, `EVD-00012`, `EVD-00016`–`EVD-00019`).

Documentos de outras gerências (P2: `FNT-06`–`FNT-10`) e referências operacionais (P3: `FNT-11`–`FNT-14`) entram **apenas como contexto comparativo identificado por origem**, jamais atribuídos à GA (regra R7).

---

## 4. Principais descobertas, ativos e oportunidades

### 4.1 Ativos e boas práticas existentes (destaque obrigatório — `DEC-29`)
- **Controle de documentos vencidos (ISO 9001) no SIG (`BP-GA-01`):** prática já operante na GA com alto potencial de inspirar outras gerências (`EVD-00013`, `EVD-00019`, `EVD-00045`).
- **Compliance Hub em nuvem (`BP-GA-02`):** iniciativa ativa da área para centralização de informações (`EVD-00011`, `EVD-00018`, `EVD-00047`).
- **Guardião do conhecimento indicado com substituto (`BP-GA-03`):** prática simples que mitiga ponto único de falha (`EVD-00014`).
- **Capacidade interna de desenvolvimento de dashboards e aplicações web:** demonstra maturidade técnica da própria área (`EVD-00011`, `EVD-00017`).

*(Atenção: `BP-GA-04` — menção de reunião a farol de 90 dias e fechamento de findings, `D-05` — **não** possui evidência documental no pacote e deve permanecer oculta da vitrine principal, conforme `visivel_na_vitrine_principal = false` no JSON.)*

### 4.2 Pontos de atenção objetivos (sem retratar a GA como área problemática — `DEC-21`)
- **Linha de base 100% em estimativa (`0/7` medidos):** todos os 7 indicadores da GA (`IND-GA-01`–`07`) são estimativas declaradas (`EV-EST`), e 6 de 7 não especificam documento de referência.
- **Problemas na passagem ainda não caracterizados (`I-10`):** 3 de 4 processos marcaram "Problema na passagem = Sim", sem campo de descrição no formulário usado na coleta (`PRB-GA-01`–`03`, `nao_caracterizado`).
- **Acessibilidade e dependência de pessoas:** a área declara como prioridade ter base organizada, padronizada e acessível por área (`EVD-00015`) e relata concentração pontual de bases estratégicas em pessoas (`EVD-00017`).
- **Contratos e portfólio (`DEC-20`):** tratados **exclusivamente como interface mapeada** com o projeto **SAP Flow 360** (`REL-006`), sem propostas de intervenção.

### 4.3 Três eixos de oportunidade (`OPP-01` a `OPP-12` — propostas preliminares)
1. **Rastreabilidade e Medição (`OPP-06`, `OPP-03`) — *Habilitador (confiabilidade Alta)*:** converter estimativas em medições reais (fonte, período e amostra) e estruturar dicionário de KPIs.
2. **Governança e Acessibilidade (`OPP-01`, `OPP-02`, `OPP-10`, `OPP-12`) — *Mais demonstrável (confiabilidade Média)*:** catálogo com metadados mínimos, extensão do modelo de guardião com substituto e farol transversal de validade inspirado no controle ISO 9001 da GA.
3. **Padronização da Consolidação (`OPP-04`, `OPP-05`, `OPP-09`, `OPP-11`) — *Hipótese transversal a medir*:** procedimento escrito de consolidação e formato/calendário padrão de envio entre gerências fornecedoras e GA, medindo etapas antes de discutir automação (`D-09`).

---

## 5. Narrativa executiva em sete blocos (`DEC-19`)

1. **Por que mapear o conhecimento na AMS** (Propósito B — contexto sem generalizar dores).
2. **Como o WS6 mapeia com rigor e transparência** (Propósito B — coleta, validação e linha de base).
3. **Estudo de caso: GA Atendimento e Relacionamento com o Cliente** (Propósito A — hub transversal e 4 processos).
4. **Ativos já existentes e pontos que a validação ajuda a fechar** (Propósito A — abrir com boas práticas; validação pendente como valor do engajamento, nunca falha da GA).
5. **Oportunidades priorizadas e potencial de replicação entre gerências** (Propósitos A + B — destaque transversal; tecnologias apenas como caminhos ilustrativos).
6. **Como comprovar valor sem prometer ganhos não medidos** (Propósitos A + B — régua de medição sem simulador de ROI).
7. **Convite às lideranças e próximos passos** (Propósito B — participação enxuta e retorno claro para cada área).

---

## 6. Limitações e status de validação

- **Status global:** `0` de `66` evidências da GA validadas formalmente (`VAL-0 = 0`; `62` em `VAL-2`; `3` em `VAL-3` com conflitos abertos `D-01` e `I-06`/`D-11`; `1` em `VAL-1` com ressalva `N-01`).
- **Ausência de evidência documental independente da GA (`0` `EV-DOC` da GA)** e ausência de ata/transcrição da reunião anterior (`25` evidências `EV-REU`).
- **Relacionamentos (`REL-001`–`006`):** `100%` com `confirmada_duas_pontas = false`; `7` menções ambíguas de gerência seguem em `pendente_desambiguacao` (`DEC-24`).
- **Documentos da GA:** `31` registros separados por fonte (`18` de `GA-VAL` + `13` de `GA-RESP`) e `10` pares candidatos (`CAND-001`–`010`), **sem fusão automática (`DEC-15`)**.
- **Recorte organizacional (`HIP-02` / `I-12`):** pendente confirmar se o levantamento cobre toda a GA ou apenas a TechLead de Relacionamento, Performance e Estratégia.
- **Soluções e benefícios:** `0` soluções de software propostas (`DEC-08`); `0` benefícios quantificados (`RI-10`).

---

## 7. Diretrizes de sigilo (`DEC-18`) e rastreabilidade (`DEC-01`, `DEC-27`)

### 7.1 Política conservadora de sigilo (obrigatória)
- **Proibido exibir** nomes individuais de colaboradores/gestores, nomes de clientes externos, nomes de firmas de auditoria, menções a remuneração/PLR, URLs internas, códigos internos de chamados/demandas ou nomes de sites internos.
- Todos os 6 JSONs deste pacote já foram mascarados e auditados com **0 vazamentos**. Não reintroduzir nenhum dado sensível na interface.

### 7.2 Regras de rastreabilidade em duas camadas (`DEC-27`)
- **Camada principal (executiva):** usar exclusivamente os campos `apresentacao` dos JSONs em linguagem simples e natural, com etiquetas amigáveis (*"Declarado pela área"*, *"Estimativa declarada (não medida)"*, *"Em validação com a área"*).
- **Camada de evidências (sob demanda):** preservar integralmente os campos `camada_evidencias` (`id_evidencia`, `id_fonte`, `tipo_evidencia` `EV-*`, `status_validacao` `VAL-*`, `OPP-*`, `FNT-*`) em painel/gaveta expansível e na Biblioteca de Evidências, sem dominar a tela principal.

---

## 8. Manifesto de integridade dos 6 arquivos JSON

Os seis arquivos JSON abaixo foram copiados diretamente da Fase 8 (`BaseMestra/Fase8/dados/`) sem alteração de conteúdo:

| # | Arquivo | Módulo | SHA-256 |
|---|---|---|---|
| 1 | `apresentacao_7_blocos.json` | Apresentação executiva em 7 blocos | `7A626985134B8E1F0D07B1D3697F13034462EEC9686FB80AEFD264C18C9BC49F` |
| 2 | `mapa_gerencias_processos.json` | Mapa interativo de gerências e processos | `83F9F252EA1EDF3CA6183962F379B7353A9E45E63B2D2E7E799C923C897E9897` |
| 3 | `biblioteca_evidencias.json` | Biblioteca completa de evidências (70 EVD + 14 FNT) | `52995C4FB6BEE7AC1750D49AEE190ECBA1E54EF245B9494034F8098876CEC0DB` |
| 4 | `painel_boas_praticas_oportunidades.json` | Painel de boas práticas, ativos e oportunidades | `5AEB25C4B696E61E1F02A0D01F62AC596AC32E0882ACD27CE168C668F197C05E` |
| 5 | `regua_indicadores.json` | Régua de indicadores (estimado × medido × pendente) | `F65302C7DC3716EBDB93388AA2147E0D0F2DB1FFD5B910F097F0EFA38F6781C9` |
| 6 | `demos_conceituais_melhorias.json` | Demonstrações conceituais de melhorias | `A0918CDE3DDABD7BCD90EFFFFD91348BC00D783D3A7CA63EBD8601B63AA93629` |
