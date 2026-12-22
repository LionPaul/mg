import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Ban,
  FileSearch,
  GitBranch,
  Info,
  Layers,
  Network,
} from 'lucide-react';
import type {
  ArestaFluxo,
  EvidenceDrawerPayload,
  NoGerencia,
  NoProcessoGA,
  OportunidadeTransversal,
  WS6Bundle,
} from '../types/ws6';
import {
  type EdgeFilterKey,
  filterEdges,
  getEdgeFilterCategory,
} from '../utils/dataFilters';

interface MapModuleProps {
  bundle: WS6Bundle;
  onOpenEvidence: (payload: EvidenceDrawerPayload) => void;
}

type SelectionTarget =
  | { kind: 'gerencia'; item: NoGerencia }
  | { kind: 'processo'; item: NoProcessoGA }
  | { kind: 'aresta'; item: ArestaFluxo }
  | { kind: 'oportunidade'; item: OportunidadeTransversal };

const EDGE_FILTER_OPTIONS: Array<{ key: EdgeFilterKey; label: string }> = [
  { key: 'todos', label: 'Todos os fluxos' },
  { key: 'preliminar', label: 'Declarados preliminares' },
  { key: 'contexto_p2', label: 'Contexto comparativo' },
  { key: 'conflito', label: 'Destino em confirmação' },
  { key: 'interface_fora', label: 'Fora de intervenção' },
];

export function MapModule({ bundle, onOpenEvidence }: MapModuleProps) {
  const { mapa } = bundle;
  const gaNode = useMemo(
    () =>
      mapa.nos_gerencias.find((g) => g.tipo_no === 'gerencia_foco') ??
      mapa.nos_gerencias[0],
    [mapa.nos_gerencias]
  );

  const p2Nodes = useMemo(
    () => mapa.nos_gerencias.filter((g) => g.tipo_no === 'gerencia_comparativa_p2'),
    [mapa.nos_gerencias]
  );

  const ecoNodes = useMemo(
    () => mapa.nos_gerencias.filter((g) => g.tipo_no === 'gerencia_ecossistema'),
    [mapa.nos_gerencias]
  );

  const [viewMode, setViewMode] = useState<'rede' | 'transversais'>('rede');
  const [edgeFilter, setEdgeFilter] = useState<EdgeFilterKey>('todos');
  const [selection, setSelection] = useState<SelectionTarget>({
    kind: 'gerencia',
    item: gaNode,
  });

  const visibleEdges = useMemo(
    () => filterEdges(mapa.arestas_fluxo, edgeFilter),
    [mapa.arestas_fluxo, edgeFilter]
  );

  const visibleEdgeIds = useMemo(
    () => new Set(visibleEdges.map((e) => e.id)),
    [visibleEdges]
  );

  const edgeById = useMemo(() => {
    const map = new Map<string, ArestaFluxo>();
    for (const e of mapa.arestas_fluxo) {
      map.set(e.id, e);
    }
    return map;
  }, [mapa.arestas_fluxo]);

  const isSelected = (kind: SelectionTarget['kind'], id: string) => {
    if (selection.kind !== kind) return false;
    if (selection.kind === 'oportunidade') {
      return selection.item.id_oportunidade === id;
    }
    return selection.item.id === id;
  };

  const openSelectionEvidence = () => {
    if (selection.kind === 'gerencia') {
      const g = selection.item;
      onOpenEvidence({
        title: g.apresentacao.nome,
        subtitle: g.apresentacao.papel_no_mapa,
        fontes: [g.camada_evidencias.evidencia_origem],
        statusValidacao: g.camada_evidencias.status_validacao,
        ressalvas: g.apresentacao.ressalva ? [g.apresentacao.ressalva] : undefined,
        camposTecnicos: [
          { label: 'ID da gerência', value: g.id },
          { label: 'Prioridade no pacote', value: g.camada_evidencias.prioridade },
          { label: 'Tipo de nó', value: g.tipo_no },
        ],
      });
      return;
    }

    if (selection.kind === 'processo') {
      const p = selection.item;
      onOpenEvidence({
        title: p.apresentacao.nome,
        subtitle: `Processo da GA Atendimento · ${p.apresentacao.frequencia}`,
        idsEvidencia: [p.camada_evidencias.id_evidencia],
        tipoEvidencia: p.camada_evidencias.tipo_evidencia,
        statusValidacao: p.camada_evidencias.status_validacao,
        ressalvas: [p.camada_evidencias.ressalva_tecnica],
        camposTecnicos: [
          { label: 'ID do processo', value: p.id },
          { label: 'Gerência', value: p.gerencia_id },
          {
            label: 'Ponto de atenção na passagem',
            value: p.apresentacao.tem_ponto_atencao_passagem ? 'Sim (a detalhar)' : 'Não declarado',
          },
        ],
      });
      return;
    }

    if (selection.kind === 'aresta') {
      const e = selection.item;
      onOpenEvidence({
        title: `Fluxo mapeado: ${e.apresentacao.fluxo}`,
        subtitle: `${e.apresentacao.origem} → ${e.apresentacao.destino}`,
        fontes: [e.camada_evidencias.fonte_declaracao],
        tipoEvidencia: e.camada_evidencias.tipo_evidencia,
        camposTecnicos: [
          { label: 'ID do relacionamento', value: e.id },
          {
            label: 'Confirmada pelas duas pontas',
            value: e.camada_evidencias.confirmada_duas_pontas,
          },
          { label: 'Classe de escopo', value: e.camada_evidencias.classe_escopo },
        ],
      });
      return;
    }

    const opp = selection.item;
    onOpenEvidence({
      title: opp.apresentacao.padronizacao_transversal,
      subtitle: 'Oportunidade transversal mapeada entre gerências',
      statusValidacao: opp.camada_evidencias.status_validacao,
      camposTecnicos: [
        { label: 'ID da oportunidade', value: opp.id_oportunidade },
        { label: 'Evidências de contexto', value: opp.camada_evidencias.evidencias_contexto },
        { label: 'Benefício a acompanhar', value: opp.camada_evidencias.beneficios_acompanhar },
      ],
    });
  };

  return (
    <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8 py-6 lg:py-8 space-y-6">
      {/* Header & Primary Controls */}
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-[#DCE2E8]">
        <div className="space-y-1.5 max-w-3xl">
          <p className="text-xs font-semibold text-[#245A73]">
            Módulo central · Relacionamento entre gerências e processos
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#20252B]">
            Mapa Interativo de Gerências e Processos
          </h1>
          <p className="text-sm text-[#454E58] leading-relaxed">
            Explore a rede entre as 13 gerências da AMS, os 4 processos da GA Atendimento, os 6 fluxos de informação declarados e as oportunidades transversais — todos os vínculos exibidos são preliminares e ainda não confirmados pelas duas pontas.
          </p>
        </div>

        {/* Mode Switch */}
        <div
          className="inline-flex items-center gap-1 rounded-lg bg-[#E6EBF0] p-1 self-start lg:self-auto shrink-0"
          role="tablist"
          aria-label="Visualização do mapa"
        >
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'rede'}
            onClick={() => setViewMode('rede')}
            className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
              viewMode === 'rede'
                ? 'bg-white text-[#20252B] shadow-xs'
                : 'text-[#59636E] hover:text-[#20252B]'
            }`}
          >
            <Network className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Rede de Fluxos</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'transversais'}
            onClick={() => {
              setViewMode('transversais');
              if (selection.kind !== 'oportunidade' && mapa.oportunidades_transversais[0]) {
                setSelection({
                  kind: 'oportunidade',
                  item: mapa.oportunidades_transversais[0],
                });
              }
            }}
            className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
              viewMode === 'transversais'
                ? 'bg-white text-[#20252B] shadow-xs'
                : 'text-[#59636E] hover:text-[#20252B]'
            }`}
          >
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Oportunidades Transversais ({mapa.oportunidades_transversais.length})</span>
          </button>
        </div>
      </header>

      {/* Filter Toolbar & Integrity Counter */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        {viewMode === 'rede' ? (
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filtrar fluxos por natureza">
            {EDGE_FILTER_OPTIONS.map((opt) => {
              const active = edgeFilter === opt.key;
              const count = filterEdges(mapa.arestas_fluxo, opt.key).length;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setEdgeFilter(opt.key)}
                  aria-pressed={active}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#20252B] text-white'
                      : 'bg-white border border-[#DCE2E8] text-[#454E58] hover:border-[#AEB8C2] hover:text-[#20252B]'
                  }`}
                >
                  {opt.label} <span className="font-mono opacity-80 tabular-nums">({count})</span>
                </button>
              );
            })}
          </div>
        ) : (
          <p className="text-xs font-medium text-[#59636E]">
            Selecione uma oportunidade transversal para inspecionar como outras gerências participam e quais dados precisam ser coletados.
          </p>
        )}

        <div className="flex items-center gap-2 text-xs text-[#59636E]">
          <Info className="h-3.5 w-3.5 text-[#B35A08] shrink-0" aria-hidden="true" />
          <span>
            <strong className="font-semibold text-[#20252B] tabular-nums">
              {mapa.mencoes_ambiguas_pendentes_dec24}
            </strong>{' '}
            menções ambíguas de gerência pendentes de desambiguação
          </span>
        </div>
      </div>

      {/* Main Split: Interactive Map / Transversal Grid + Right Inspector */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-8 space-y-5">
          {viewMode === 'rede' ? (
            <>
              {/* Architectural Network Canvas */}
              <div className="rounded-xl border border-[#DCE2E8] bg-white p-5 sm:p-6 space-y-5">
                {/* Legend Strip (no hue-only signaling — line styles + explicit text) */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#EEF1F4] text-[11px] text-[#59636E]">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-5 border-t-2 border-dashed border-[#F28C28]" aria-hidden="true" />
                      <span>Fluxo declarado preliminar</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-5 border-t-2 border-dashed border-[#245A73]" aria-hidden="true" />
                      <span>Contexto comparativo (outra gerência)</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-5 border-t-2 border-dashed border-[#C2410C]" aria-hidden="true" />
                      <span>Destino em confirmação</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-5 border-t-2 border-dotted border-[#76818C]" aria-hidden="true" />
                      <span>Interface fora de intervenção</span>
                    </span>
                  </div>
                  <span className="font-medium text-[#20252B]">
                    Linhas tracejadas = não confirmado pelas duas áreas
                  </span>
                </div>

                {/* 3-Zone Architectural Graph with Precision SVG Connectors */}
                <div className="relative">
                  {/* Decorative + Semantic SVG Connectors (visible on lg+) */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 1000 500"
                    preserveAspectRatio="none"
                    className="hidden lg:block pointer-events-none absolute inset-0 h-full w-full"
                  >
                    {/* REL-002: P2 (Operações Integradas / Processos Corporativos) -> GA */}
                    <path
                      d="M 305 95 C 345 95, 340 215, 372 215"
                      fill="none"
                      stroke="#245A73"
                      strokeWidth={isSelected('aresta', 'REL-002') ? '3' : '2'}
                      strokeDasharray="6 4"
                      opacity={visibleEdgeIds.has('REL-002') ? 0.9 : 0.14}
                    />
                    {/* REL-001: Ecossistema AMS (12 gerências) -> GA */}
                    <path
                      d="M 305 315 C 342 315, 342 265, 372 265"
                      fill="none"
                      stroke="#F28C28"
                      strokeWidth={isSelected('aresta', 'REL-001') ? '3' : '2'}
                      strokeDasharray="6 4"
                      opacity={visibleEdgeIds.has('REL-001') ? 0.9 : 0.14}
                    />
                    {/* REL-003: GA -> Clientes externos */}
                    <path
                      d="M 632 145 C 675 145, 675 72, 712 72"
                      fill="none"
                      stroke="#F28C28"
                      strokeWidth={isSelected('aresta', 'REL-003') ? '3' : '2'}
                      strokeDasharray="6 4"
                      opacity={visibleEdgeIds.has('REL-003') ? 0.9 : 0.14}
                    />
                    {/* REL-004: GA -> Clientes internos / AM Brasil / Global */}
                    <path
                      d="M 632 225 C 672 225, 672 195, 712 195"
                      fill="none"
                      stroke="#F28C28"
                      strokeWidth={isSelected('aresta', 'REL-004') ? '3' : '2'}
                      strokeDasharray="6 4"
                      opacity={visibleEdgeIds.has('REL-004') ? 0.9 : 0.14}
                    />
                    {/* REL-005: GA -> Compliance & Qualidade (em confirmação) */}
                    <path
                      d="M 632 305 C 672 305, 672 315, 712 315"
                      fill="none"
                      stroke="#C2410C"
                      strokeWidth={isSelected('aresta', 'REL-005') ? '3' : '2'}
                      strokeDasharray="5 4"
                      opacity={visibleEdgeIds.has('REL-005') ? 0.9 : 0.14}
                    />
                    {/* REL-006: GA -> Projeto SAP Flow 360 (fora de intervenção) */}
                    <path
                      d="M 632 390 C 675 390, 675 430, 712 430"
                      fill="none"
                      stroke="#76818C"
                      strokeWidth={isSelected('aresta', 'REL-006') ? '3' : '2'}
                      strokeDasharray="2 5"
                      opacity={visibleEdgeIds.has('REL-006') ? 0.9 : 0.14}
                    />
                  </svg>

                  <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                    {/* COLUMN 1: 12 Other AMS Gerências (P2 + Ecossistema) */}
                    <div className="lg:col-span-4 space-y-4">
                      {/* Comparative P2 Group */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-[11px] font-semibold text-[#245A73]">
                          <span>Gerências com contexto comparativo (3)</span>
                        </div>
                        <div className="space-y-1.5">
                          {p2Nodes.map((node) => {
                            const active = isSelected('gerencia', node.id);
                            return (
                              <button
                                key={node.id}
                                type="button"
                                onClick={() => setSelection({ kind: 'gerencia', item: node })}
                                className={`w-full text-left rounded-lg border px-3 py-2 text-xs font-medium transition-all ${
                                  active
                                    ? 'border-[#245A73] bg-[#245A73] text-white'
                                    : 'border-[#C8DAE3] bg-[#F5F9FB] text-[#20252B] hover:border-[#245A73]'
                                }`}
                              >
                                {node.apresentacao.nome}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Remaining 9 Ecosystem Gerências */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-[11px] font-semibold text-[#59636E]">
                          <span>Demais gerências do ecossistema AMS (9)</span>
                        </div>
                        <div className="grid grid-cols-1 gap-1.5">
                          {ecoNodes.map((node) => {
                            const active = isSelected('gerencia', node.id);
                            return (
                              <button
                                key={node.id}
                                type="button"
                                onClick={() => setSelection({ kind: 'gerencia', item: node })}
                                className={`w-full text-left rounded-lg border px-3 py-1.5 text-[11px] font-medium transition-all ${
                                  active
                                    ? 'border-[#20252B] bg-[#20252B] text-white'
                                    : 'border-[#E2E7EC] bg-[#F8FAFB] text-[#39414A] hover:border-[#9CA7B3] hover:bg-white'
                                }`}
                              >
                                {node.apresentacao.nome}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* COLUMN 2: Central Hub — GA Atendimento + 4 Processos */}
                    <div className="lg:col-span-4">
                      <div
                        className={`rounded-xl border-2 transition-colors overflow-hidden ${
                          isSelected('gerencia', gaNode.id)
                            ? 'border-[#F28C28] bg-[#20252B]'
                            : 'border-[#20252B] bg-[#20252B]'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setSelection({ kind: 'gerencia', item: gaNode })}
                          className="w-full text-left p-4 border-b border-white/10 hover:bg-white/5 transition-colors"
                        >
                          <p className="text-[11px] font-semibold text-[#F28C28]">
                            Núcleo do estudo de caso · Hub consolidador
                          </p>
                          <h2 className="mt-1 font-display text-base font-bold text-white leading-snug">
                            {gaNode.apresentacao.nome}
                          </h2>
                          <p className="mt-1 text-[11px] text-[#CBD3DC]">
                            Clique aqui ou em um dos 4 processos abaixo
                          </p>
                        </button>

                        <div className="p-3 space-y-2 bg-[#262C33]">
                          {mapa.nos_processos_ga.map((proc) => {
                            const active = isSelected('processo', proc.id);
                            return (
                              <button
                                key={proc.id}
                                type="button"
                                onClick={() => setSelection({ kind: 'processo', item: proc })}
                                className={`w-full text-left rounded-lg border px-3.5 py-2.5 transition-all ${
                                  active
                                    ? 'border-[#F28C28] bg-white text-[#20252B]'
                                    : 'border-white/10 bg-[#2E353D] text-white hover:border-white/30'
                                }`}
                              >
                                <div className="flex items-start justify-between gap-2">
                                  <span className="text-xs font-semibold leading-snug">
                                    {proc.apresentacao.nome}
                                  </span>
                                  {proc.apresentacao.tem_ponto_atencao_passagem && (
                                    <AlertTriangle
                                      className={`h-3.5 w-3.5 shrink-0 mt-0.5 ${
                                        active ? 'text-[#B35A08]' : 'text-[#F28C28]'
                                      }`}
                                      aria-label="Ponto de atenção na passagem"
                                    />
                                  )}
                                </div>
                                <div
                                  className={`mt-1 text-[11px] flex items-center gap-1.5 ${
                                    active ? 'text-[#59636E]' : 'text-[#BCC5CE]'
                                  }`}
                                >
                                  <span>{proc.apresentacao.frequencia}</span>
                                  <span aria-hidden="true">·</span>
                                  <span>{proc.apresentacao.nivel_acesso}</span>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* COLUMN 3: Mapped Destinations & Interfaces (Strictly REL-003..REL-006) */}
                    <div className="lg:col-span-4 space-y-3">
                      <p className="text-[11px] font-semibold text-[#59636E]">
                        Saídas, destinos e interfaces mapeadas (4)
                      </p>

                      {(['REL-003', 'REL-004', 'REL-005', 'REL-006'] as const).map(
                        (edgeId) => {
                          const edge = edgeById.get(edgeId);
                          if (!edge) return null;
                          const visible = visibleEdgeIds.has(edgeId);
                          const active = isSelected('aresta', edgeId);
                          const cat = getEdgeFilterCategory(edge);

                          const titles: Record<string, string> = {
                            'REL-003': 'Clientes externos (agregado)',
                            'REL-004': 'Clientes internos AMS / AM Brasil / AM Global',
                            'REL-005': 'Compliance e Qualidade (destino em confirmação)',
                            'REL-006': 'Projeto SAP Flow 360',
                          };

                          return (
                            <button
                              key={edgeId}
                              type="button"
                              onClick={() => setSelection({ kind: 'aresta', item: edge })}
                              className={`w-full text-left rounded-lg border p-3.5 transition-all ${
                                !visible ? 'opacity-40' : ''
                              } ${
                                active
                                  ? 'border-[#20252B] bg-[#20252B] text-white'
                                  : cat === 'conflito'
                                    ? 'border-[#E6C3B4] bg-[#FEF8F6] text-[#20252B] hover:border-[#C2410C]'
                                    : cat === 'interface_fora'
                                      ? 'border-dashed border-[#B9C4CF] bg-[#F8FAFB] text-[#39414A] hover:border-[#59636E]'
                                      : 'border-[#DCE2E8] bg-white text-[#20252B] hover:border-[#F28C28]'
                              }`}
                            >
                              <div className="flex items-start justify-between gap-2">
                                <span className="text-xs font-bold leading-snug">
                                  {titles[edgeId]}
                                </span>
                                {cat === 'interface_fora' && (
                                  <Ban
                                    className={`h-3.5 w-3.5 shrink-0 ${
                                      active ? 'text-[#CBD3DC]' : 'text-[#59636E]'
                                    }`}
                                    aria-hidden="true"
                                  />
                                )}
                              </div>
                              <p
                                className={`mt-1 text-[11px] leading-relaxed ${
                                  active ? 'text-[#D6DCE2]' : 'text-[#59636E]'
                                }`}
                              >
                                {edge.apresentacao.fluxo}
                              </p>
                              <p
                                className={`mt-1.5 text-[11px] font-medium ${
                                  active
                                    ? 'text-[#F28C28]'
                                    : cat === 'conflito'
                                      ? 'text-[#B43C10]'
                                      : 'text-[#59636E]'
                                }`}
                              >
                                {edge.apresentacao.tipo_vinculo}
                              </p>
                            </button>
                          );
                        }
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Interactive Edge Directory (All 6 Declared Connections) */}
              <section
                aria-label="Fluxos de informação mapeados"
                className="rounded-xl border border-[#DCE2E8] bg-white p-5 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-sm font-bold text-[#20252B]">
                    Fluxos mapeados ({visibleEdges.length} de {mapa.arestas_fluxo.length})
                  </h2>
                  <span className="text-xs text-[#59636E]">
                    Clique em qualquer fluxo para inspecionar detalhes e evidências
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {visibleEdges.map((edge) => {
                    const active = isSelected('aresta', edge.id);
                    return (
                      <button
                        key={edge.id}
                        type="button"
                        onClick={() => setSelection({ kind: 'aresta', item: edge })}
                        className={`text-left rounded-lg border p-3.5 transition-all space-y-1.5 ${
                          active
                            ? 'border-[#20252B] bg-[#20252B] text-white'
                            : 'border-[#E2E7EC] bg-[#F8FAFB] text-[#20252B] hover:bg-white hover:border-[#AEB8C2]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-[11px]">
                          <span
                            className={`font-semibold ${
                              active ? 'text-[#F28C28]' : 'text-[#245A73]'
                            }`}
                          >
                            {edge.apresentacao.tipo_vinculo}
                          </span>
                          <span className={active ? 'text-[#CBD3DC]' : 'text-[#59636E]'}>
                            Preliminar
                          </span>
                        </div>
                        <p className="text-xs font-semibold leading-snug">
                          {edge.apresentacao.fluxo}
                        </p>
                        <p
                          className={`text-[11px] flex items-center gap-1 flex-wrap ${
                            active ? 'text-[#D6DCE2]' : 'text-[#59636E]'
                          }`}
                        >
                          <span>{edge.apresentacao.origem}</span>
                          <ArrowRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                          <span>{edge.apresentacao.destino}</span>
                        </p>
                      </button>
                    );
                  })}
                </div>
              </section>
            </>
          ) : (
            /* Transversal Opportunities Grid */
            <section
              aria-label="Oportunidades transversais entre gerências"
              className="grid grid-cols-1 md:grid-cols-2 gap-3"
            >
              {mapa.oportunidades_transversais.map((opp) => {
                const active = isSelected('oportunidade', opp.id_oportunidade);
                return (
                  <button
                    key={opp.id_oportunidade}
                    type="button"
                    onClick={() => setSelection({ kind: 'oportunidade', item: opp })}
                    className={`text-left rounded-xl border p-5 transition-all space-y-2.5 ${
                      active
                        ? 'border-[#20252B] bg-[#20252B] text-white'
                        : 'border-[#DCE2E8] bg-white text-[#20252B] hover:border-[#9CA7B3]'
                    }`}
                  >
                    <p
                      className={`text-[11px] font-semibold ${
                        active ? 'text-[#F28C28]' : 'text-[#245A73]'
                      }`}
                    >
                      Padronização transversal entre gerências
                    </p>
                    <h3 className="font-display text-base font-bold leading-snug">
                      {opp.apresentacao.padronizacao_transversal}
                    </h3>
                    <p
                      className={`text-xs leading-relaxed ${
                        active ? 'text-[#D6DCE2]' : 'text-[#454E58]'
                      }`}
                    >
                      <strong className={active ? 'text-white' : 'text-[#20252B]'}>
                        Como outras áreas participam:{' '}
                      </strong>
                      {opp.apresentacao.como_outras_areas_participam}
                    </p>
                    <p
                      className={`text-[11px] pt-2 border-t ${
                        active
                          ? 'border-white/15 text-[#CBD3DC]'
                          : 'border-[#EEF1F4] text-[#59636E]'
                      }`}
                    >
                      Dados a coletar: {opp.apresentacao.dados_a_coletar}
                    </p>
                  </button>
                );
              })}
            </section>
          )}
        </div>

        {/* Right Sticky Inspector Panel */}
        <aside
          aria-label="Painel de inspeção do item selecionado no mapa"
          className="xl:col-span-4 rounded-xl border border-[#DCE2E8] bg-white p-6 space-y-5 xl:sticky xl:top-24 xl:max-h-[calc(100vh-7rem)] xl:overflow-y-auto"
        >
          {selection.kind === 'gerencia' && (
            <>
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-[#245A73]">
                  {selection.item.apresentacao.papel_no_mapa}
                </p>
                <h2 className="font-display text-xl font-bold text-[#20252B] leading-snug">
                  {selection.item.apresentacao.nome}
                </h2>
              </div>

              {selection.item.apresentacao.ressalva && (
                <div className="rounded-lg border border-[#E7D8C5] bg-[#FDF9F3] p-3.5 text-xs text-[#6B3B0C] leading-relaxed">
                  <strong className="font-semibold">Ponto em validação: </strong>
                  Confirmar se o levantamento abrange toda a gerência ou o recorte da equipe declarada de 8 pessoas.
                </div>
              )}

              {/* Connected Flows for this Gerência */}
              <div className="space-y-2.5 pt-2 border-t border-[#EEF1F4]">
                <h3 className="text-xs font-semibold text-[#59636E]">
                  Relacionamentos mapeados envolvendo esta área
                </h3>
                <ul className="space-y-2">
                  {mapa.arestas_fluxo
                    .filter((edge) => {
                      if (selection.item.id === 'GER-02') return true;
                      if (selection.item.id === 'GER-04' || selection.item.id === 'GER-05') {
                        return edge.id === 'REL-001' || edge.id === 'REL-002';
                      }
                      return edge.id === 'REL-001';
                    })
                    .map((edge) => (
                      <li key={edge.id}>
                        <button
                          type="button"
                          onClick={() => setSelection({ kind: 'aresta', item: edge })}
                          className="w-full text-left rounded-lg border border-[#E6EBF0] bg-[#F8FAFB] p-3 hover:border-[#245A73] transition-colors"
                        >
                          <p className="text-xs font-semibold text-[#20252B]">
                            {edge.apresentacao.fluxo}
                          </p>
                          <p className="mt-1 text-[11px] text-[#59636E]">
                            {edge.apresentacao.tipo_vinculo} · Não confirmado pelas duas áreas
                          </p>
                        </button>
                      </li>
                    ))}
                </ul>
              </div>
            </>
          )}

          {selection.kind === 'processo' && (
            <>
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-[#B35A08]">
                  Processo da GA Atendimento · {selection.item.apresentacao.etiqueta_status}
                </p>
                <h2 className="font-display text-xl font-bold text-[#20252B] leading-snug">
                  {selection.item.apresentacao.nome}
                </h2>
              </div>

              <dl className="space-y-3 text-xs pt-2 border-t border-[#EEF1F4]">
                <div>
                  <dt className="font-semibold text-[#59636E]">O que faz</dt>
                  <dd className="mt-1 text-[#20252B] leading-relaxed">
                    {selection.item.apresentacao.o_que_faz}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#59636E]">Entregas e saídas declaradas</dt>
                  <dd className="mt-1 text-[#20252B] leading-relaxed">
                    {selection.item.apresentacao.saidas}
                  </dd>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div>
                    <dt className="font-semibold text-[#59636E]">Frequência</dt>
                    <dd className="mt-1 font-medium text-[#20252B]">
                      {selection.item.apresentacao.frequencia}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#59636E]">Nível de acesso</dt>
                    <dd className="mt-1 font-medium text-[#20252B]">
                      {selection.item.apresentacao.nivel_acesso}
                    </dd>
                  </div>
                </div>
              </dl>

              {selection.item.apresentacao.tem_ponto_atencao_passagem && (
                <div className="rounded-lg border border-[#E7D8C5] bg-[#FDF9F3] p-3.5 text-xs text-[#6B3B0C] leading-relaxed">
                  A área sinalizou ponto de atenção na passagem entre áreas neste processo. O detalhamento será aprofundado em sessão conjunta de validação.
                </div>
              )}
            </>
          )}

          {selection.kind === 'aresta' && (
            <>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#245A73]">
                  <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{selection.item.apresentacao.tipo_vinculo}</span>
                </div>
                <h2 className="font-display text-lg font-bold text-[#20252B] leading-snug">
                  {selection.item.apresentacao.fluxo}
                </h2>
              </div>

              <dl className="space-y-3 text-xs pt-2 border-t border-[#EEF1F4]">
                <div>
                  <dt className="font-semibold text-[#59636E]">Origem</dt>
                  <dd className="mt-1 text-[#20252B] leading-relaxed">
                    {selection.item.apresentacao.origem}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#59636E]">Destino</dt>
                  <dd className="mt-1 text-[#20252B] leading-relaxed">
                    {selection.item.apresentacao.destino}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#59636E]">Status de confirmação</dt>
                  <dd className="mt-1 font-semibold text-[#B35A08]">
                    {selection.item.apresentacao.confirmada_pelas_duas_areas
                      ? 'Confirmada pelas duas áreas'
                      : 'Vínculo preliminar — não confirmado pelas duas áreas'}
                  </dd>
                </div>
              </dl>
            </>
          )}

          {selection.kind === 'oportunidade' && (
            <>
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-[#245A73]">
                  Oportunidade transversal · Proposta preliminar
                </p>
                <h2 className="font-display text-xl font-bold text-[#20252B] leading-snug">
                  {selection.item.apresentacao.padronizacao_transversal}
                </h2>
              </div>

              <dl className="space-y-3 text-xs pt-2 border-t border-[#EEF1F4]">
                <div>
                  <dt className="font-semibold text-[#59636E]">
                    Como outras gerências participam
                  </dt>
                  <dd className="mt-1 text-[#20252B] leading-relaxed">
                    {selection.item.apresentacao.como_outras_areas_participam}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#59636E]">Abrangência (GA × AMS)</dt>
                  <dd className="mt-1 text-[#20252B] leading-relaxed">
                    {selection.item.apresentacao.especifica_da_ga}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#59636E]">Dados a coletar</dt>
                  <dd className="mt-1 text-[#20252B] leading-relaxed">
                    {selection.item.apresentacao.dados_a_coletar}
                  </dd>
                </div>
              </dl>
            </>
          )}

          {/* Evidence Trigger Button (On-Demand Traceability) */}
          <div className="pt-4 border-t border-[#EEF1F4]">
            <button
              type="button"
              onClick={openSelectionEvidence}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-[#20252B] bg-white px-4 py-2.5 text-xs font-semibold text-[#20252B] transition-colors hover:bg-[#20252B] hover:text-white"
            >
              <FileSearch className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Ver evidência e rastreabilidade</span>
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
