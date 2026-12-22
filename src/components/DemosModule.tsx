import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  FileSearch,
  Filter,
  Gauge,
  GitMerge,
  ShieldAlert,
} from 'lucide-react';
import type { EvidenceDrawerPayload, WS6Bundle } from '../types/ws6';
import { extractGAInventoryPreview } from '../utils/dataFilters';

interface DemosModuleProps {
  bundle: WS6Bundle;
  onOpenEvidence: (payload: EvidenceDrawerPayload) => void;
}

export function DemosModule({ bundle, onOpenEvidence }: DemosModuleProps) {
  const { demos, biblioteca, regua } = bundle;
  const [selectedDemoId, setSelectedDemoId] = useState<string>(
    demos.demonstracoes[0]?.id_demo ?? 'DEMO-01'
  );

  /* Interactive preview filters for DEMO-01 (using ONLY real GA-VAL inventory records) */
  const inventoryItems = useMemo(
    () => extractGAInventoryPreview(biblioteca.evidencias),
    [biblioteca.evidencias]
  );
  const processosUnicos = useMemo(
    () => Array.from(new Set(inventoryItems.map((i) => i.processo))),
    [inventoryItems]
  );
  const [demo1Process, setDemo1Process] = useState<string>('todos');
  const [demo1Query, setDemo1Query] = useState<string>('');

  const filteredInventory = useMemo(() => {
    const q = demo1Query.trim().toLowerCase();
    return inventoryItems.filter((item) => {
      if (demo1Process !== 'todos' && item.processo !== demo1Process) return false;
      if (!q) return true;
      return `${item.titulo} ${item.processo} ${item.repositorio}`
        .toLowerCase()
        .includes(q);
    });
  }, [inventoryItems, demo1Process, demo1Query]);

  const activeDemo =
    demos.demonstracoes.find((d) => d.id_demo === selectedDemoId) ??
    demos.demonstracoes[0];

  return (
    <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8 py-6 lg:py-8 space-y-6">
      {/* Header */}
      <header className="space-y-1.5 pb-5 border-b border-[#DCE2E8]">
        <p className="text-xs font-semibold text-[#245A73]">
          Ilustrações interativas de possibilidades · Sem proposta de software
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#20252B]">
          Demonstrações Conceituais de Melhorias
        </h1>
        <p className="text-sm text-[#454E58] max-w-3xl leading-relaxed">
          Quatro conceitos ilustrativos que demonstram como padrões simples de organização, medição e fluxo entre áreas agregam clareza operacional — construídos exclusivamente sobre os dados preliminares mapeados.
        </p>
      </header>

      {/* Permanent Conceptual Disclaimer Banner */}
      <div
        role="note"
        className="rounded-xl border border-[#E7D8C5] bg-[#FDF9F3] px-5 py-4 flex items-start gap-3 text-xs text-[#6B3B0C] leading-relaxed"
      >
        <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5 text-[#B35A08]" aria-hidden="true" />
        <p>
          <strong className="font-semibold">Aviso conceitual permanente: </strong>
          {demos.aviso_conceitual}
        </p>
      </div>

      {/* 4 Demo Selector Cards */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
        role="tablist"
        aria-label="Selecionar demonstração conceitual"
      >
        {demos.demonstracoes.map((demo, idx) => {
          const active = demo.id_demo === activeDemo.id_demo;
          return (
            <button
              key={demo.id_demo}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedDemoId(demo.id_demo)}
              className={`text-left rounded-xl border p-4 transition-all flex flex-col justify-between gap-3 ${
                active
                  ? 'border-[#20252B] bg-[#20252B] text-white'
                  : 'border-[#DCE2E8] bg-white text-[#20252B] hover:border-[#9CA7B3]'
              }`}
            >
              <div className="space-y-1.5">
                <span
                  className={`font-mono text-xs font-semibold tabular-nums ${
                    active ? 'text-[#F28C28]' : 'text-[#245A73]'
                  }`}
                >
                  Conceito 0{idx + 1}
                </span>
                <h2 className="font-display text-sm font-bold leading-snug">
                  {demo.apresentacao.titulo}
                </h2>
              </div>
              <p
                className={`text-[11px] leading-snug ${
                  active ? 'text-[#D6DCE2]' : 'text-[#59636E]'
                }`}
              >
                {demo.prontidao}
              </p>
            </button>
          );
        })}
      </div>

      {/* Active Demo Detail + Honest Live Conceptual Preview */}
      {activeDemo && (
        <section
          aria-label={`Detalhes do conceito: ${activeDemo.apresentacao.titulo}`}
          className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start"
        >
          {/* Left Metadata & Governance Spec */}
          <div className="xl:col-span-5 rounded-xl border border-[#DCE2E8] bg-white p-6 space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#B35A08]">
                {activeDemo.prontidao}
              </p>
              <h3 className="font-display text-xl font-bold text-[#20252B] leading-snug">
                {activeDemo.apresentacao.titulo}
              </h3>
            </div>

            <dl className="space-y-4 text-xs pt-3 border-t border-[#EEF1F4]">
              <div>
                <dt className="font-semibold text-[#59636E]">O que demonstra</dt>
                <dd className="mt-1 text-sm text-[#20252B] leading-relaxed">
                  {activeDemo.apresentacao.o_que_demonstra}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[#59636E]">
                  Dados reais utilizados
                </dt>
                <dd className="mt-1 text-[#39414A] leading-relaxed">
                  {activeDemo.apresentacao.dados_usados}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[#59636E]">
                  Caminho tecnológico ilustrativo (sem decisão ou contratação)
                </dt>
                <dd className="mt-1 text-[#39414A] leading-relaxed">
                  {activeDemo.apresentacao.caminho_tecnologico_ilustrativo}
                </dd>
              </div>
            </dl>

            <div className="pt-4 border-t border-[#EEF1F4]">
              <button
                type="button"
                onClick={() =>
                  onOpenEvidence({
                    title: activeDemo.apresentacao.titulo,
                    subtitle: activeDemo.prontidao,
                    idsEvidencia: activeDemo.camada_evidencias.ids_evidencia,
                    tipoEvidencia: activeDemo.camada_evidencias.tipo_evidencia,
                    statusValidacao: activeDemo.camada_evidencias.status_validacao,
                    camposTecnicos: [
                      { label: 'ID da demonstração', value: activeDemo.id_demo },
                      { label: 'Oportunidade base', value: activeDemo.oportunidade_base },
                      { label: 'Prontidão', value: activeDemo.prontidao },
                    ],
                  })
                }
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#245A73] hover:text-[#20252B] transition-colors"
              >
                <FileSearch className="h-4 w-4" aria-hidden="true" />
                <span>Ver evidência e rastreabilidade</span>
              </button>
            </div>
          </div>

          {/* Right Interactive Conceptual Preview */}
          <div className="xl:col-span-7 rounded-xl border border-[#DCE2E8] bg-white p-6 space-y-5">
            {activeDemo.id_demo === 'DEMO-01' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Filter className="h-4 w-4 text-[#245A73]" aria-hidden="true" />
                    <h4 className="font-display text-sm font-bold text-[#20252B]">
                      Prévia conceitual: filtro sobre os 18 itens do inventário preliminar da GA
                    </h4>
                  </div>
                  <span className="font-mono text-xs text-[#59636E] tabular-nums">
                    {filteredInventory.length} de {inventoryItems.length} itens
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <label htmlFor="demo1-process" className="sr-only">
                    Filtrar por processo
                  </label>
                  <select
                    id="demo1-process"
                    value={demo1Process}
                    onChange={(e) => setDemo1Process(e.target.value)}
                    className="rounded-lg border border-[#D4DCE4] bg-white px-3 py-2 text-xs text-[#20252B]"
                  >
                    <option value="todos">Todos os processos</option>
                    {processosUnicos.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                  <label htmlFor="demo1-search" className="sr-only">
                    Filtrar catálogo conceitual
                  </label>
                  <input
                    id="demo1-search"
                    type="search"
                    value={demo1Query}
                    onChange={(e) => setDemo1Query(e.target.value)}
                    placeholder="Filtrar por documento ou repositório..."
                    className="flex-1 rounded-lg border border-[#D4DCE4] bg-white px-3 py-2 text-xs text-[#20252B] placeholder:text-[#76818C]"
                  />
                </div>

                <div className="max-h-80 overflow-y-auto border border-[#E6EBF0] rounded-lg divide-y divide-[#EEF1F4]">
                  {filteredInventory.map((item) => (
                    <div
                      key={item.id}
                      className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs hover:bg-[#F8FAFB]"
                    >
                      <div className="min-w-0">
                        <p className="font-semibold text-[#20252B] leading-snug">
                          {item.titulo}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#59636E]">
                          {item.processo} · {item.etiquetaTipo}
                        </p>
                      </div>
                      <span className="text-[11px] font-medium text-[#245A73] shrink-0">
                        Local: {item.repositorio}
                      </span>
                    </div>
                  ))}
                  {filteredInventory.length === 0 && (
                    <div className="p-6 text-center text-xs text-[#59636E]">
                      Nenhum item do inventário preliminar corresponde ao filtro.
                    </div>
                  )}
                </div>
                <p className="text-[11px] text-[#59636E]">
                  Exibe registros separados sem fusão automática (os 18 itens do inventário da GA-VAL integram os 31 registros totais sem fusão).
                </p>
              </div>
            )}

            {activeDemo.id_demo === 'DEMO-02' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Gauge className="h-4 w-4 text-[#B35A08]" aria-hidden="true" />
                    <h4 className="font-display text-sm font-bold text-[#20252B]">
                      Prévia conceitual: requisitos de auditoria por indicador (0/7 medidos hoje)
                    </h4>
                  </div>
                </div>

                <div className="overflow-x-auto border border-[#E6EBF0] rounded-lg">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-[#F8FAFB] border-b border-[#E6EBF0] text-[#59636E]">
                        <th className="px-3.5 py-2.5 font-semibold">Indicador</th>
                        <th className="px-3.5 py-2.5 font-semibold">Valor atual</th>
                        <th className="px-3.5 py-2.5 font-semibold">Fonte</th>
                        <th className="px-3.5 py-2.5 font-semibold">Período / Amostra</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EEF1F4]">
                      {regua.indicadores_ga.map((ind) => (
                        <tr key={ind.id}>
                          <td className="px-3.5 py-2.5 font-medium text-[#20252B]">
                            {ind.apresentacao.nome}
                          </td>
                          <td className="px-3.5 py-2.5 font-mono text-[#B35A08] whitespace-nowrap tabular-nums">
                            {ind.apresentacao.valor_estimado} {ind.apresentacao.unidade} (Est.)
                          </td>
                          <td className="px-3.5 py-2.5 text-[#59636E]">A definir</td>
                          <td className="px-3.5 py-2.5 text-[#59636E]">A coletar</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-[11px] text-[#59636E]">
                  Sem simulador de ROI: somente após preencher fonte, período e amostra os indicadores evoluem de Estimado para Medido.
                </p>
              </div>
            )}

            {activeDemo.id_demo === 'DEMO-03' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-[#2A6651]" aria-hidden="true" />
                  <h4 className="font-display text-sm font-bold text-[#20252B]">
                    Prévia conceitual: replicação da lógica ISO 9001 da GA para outras áreas
                  </h4>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-lg border border-[#CFE3DC] bg-[#F7FBF9] p-4 space-y-2">
                    <p className="text-xs font-bold text-[#2A6651]">
                      Prática operante na GA Atendimento
                    </p>
                    <p className="text-xs text-[#20252B] leading-relaxed">
                      Controle de documentos vencidos (ISO 9001) operado no SIG — boa prática declarada pela área como referência interna.
                    </p>
                  </div>
                  <div className="rounded-lg border border-[#C8DAE3] bg-[#F5F9FB] p-4 space-y-2">
                    <p className="text-xs font-bold text-[#245A73]">
                      Contexto observado em outras áreas
                    </p>
                    <p className="text-xs text-[#20252B] leading-relaxed">
                      Na amostra comparativa de Processos Corporativos SAP, 5 de 6 documentos oficiais apresentavam vigência vencida no cabeçalho; duas referências operacionais também apresentavam vigência expirada em dezembro de 2026.
                    </p>
                  </div>
                </div>

                <div className="rounded-lg border border-[#E6EBF0] bg-[#F8FAFB] p-4 space-y-2 text-xs">
                  <p className="font-semibold text-[#20252B]">
                    Estrutura mínima de metadado de validade (regra ilustrativa a definir com as áreas)
                  </p>
                  <div className="grid grid-cols-3 gap-2 pt-1 text-[11px]">
                    <div className="rounded border border-[#CFE3DC] bg-white p-2.5">
                      <p className="font-semibold text-[#2A6651]">Em dia</p>
                      <p className="text-[#59636E] mt-0.5">Revisão vigente com dono atribuído</p>
                    </div>
                    <div className="rounded border border-[#F0D9BE] bg-white p-2.5">
                      <p className="font-semibold text-[#B35A08]">Próximo da revisão</p>
                      <p className="text-[#59636E] mt-0.5">Prazo de alerta a pactuar</p>
                    </div>
                    <div className="rounded border border-[#E6C3B4] bg-white p-2.5">
                      <p className="font-semibold text-[#B43C10]">Vigência vencida</p>
                      <p className="text-[#59636E] mt-0.5">Aciona responsável pela revisão</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeDemo.id_demo === 'DEMO-04' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <GitMerge className="h-4 w-4 text-[#245A73]" aria-hidden="true" />
                  <h4 className="font-display text-sm font-bold text-[#20252B]">
                    Prévia conceitual: fluxo pactuado entre gerências fornecedoras e GA
                  </h4>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-stretch">
                  <div className="rounded-lg border border-[#DCE2E8] bg-[#F8FAFB] p-4 space-y-1.5">
                    <p className="text-[11px] font-semibold text-[#245A73]">
                      1. Origem (preliminar)
                    </p>
                    <p className="text-xs font-bold text-[#20252B]">
                      Gerências fornecedoras AMS
                    </p>
                    <p className="text-[11px] text-[#59636E] leading-relaxed">
                      Envio de insumos de SLA, compliance e desempenho (vínculo ainda não confirmado pelas duas pontas).
                    </p>
                  </div>

                  <div className="rounded-lg border border-[#F28C28] bg-[#FDF9F3] p-4 space-y-1.5">
                    <p className="text-[11px] font-semibold text-[#B35A08]">
                      2. Pacto de passagem (proposta)
                    </p>
                    <p className="text-xs font-bold text-[#20252B]">
                      Formato comum + calendário
                    </p>
                    <p className="text-[11px] text-[#59636E] leading-relaxed">
                      Definir quem envia o quê, em qual formato e prazo — medindo o esforço por etapa antes de discutir automação.
                    </p>
                  </div>

                  <div className="rounded-lg border border-[#20252B] bg-[#20252B] text-white p-4 space-y-1.5">
                    <p className="text-[11px] font-semibold text-[#F28C28]">
                      3. Consolidação
                    </p>
                    <p className="text-xs font-bold">GA Atendimento</p>
                    <p className="text-[11px] text-[#D6DCE2] leading-relaxed">
                      Consolidação transparente em books, dashboards e reportes executivos com menor retrabalho (a medir).
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-[#59636E] pt-1">
                  <ArrowRight className="h-3.5 w-3.5 text-[#B35A08] shrink-0" aria-hidden="true" />
                  <span>
                    Bloqueada para simulação quantitativa: nenhuma redução de horas é estimada antes da medição real por etapa.
                  </span>
                </div>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
