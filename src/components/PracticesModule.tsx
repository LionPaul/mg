import { useMemo, useState } from 'react';
import { Award, CheckCircle2, FileSearch, RotateCcw, Search } from 'lucide-react';
import type { EvidenceDrawerPayload, WS6Bundle } from '../types/ws6';
import {
  filterOportunidades,
  getOpportunityAxes,
  getVisibleBoasPraticas,
} from '../utils/dataFilters';

interface PracticesModuleProps {
  bundle: WS6Bundle;
  onOpenEvidence: (payload: EvidenceDrawerPayload) => void;
}

export function PracticesModule({
  bundle,
  onOpenEvidence,
}: PracticesModuleProps) {
  const { painel } = bundle;
  const visibleBoasPraticas = useMemo(
    () => getVisibleBoasPraticas(painel.boas_praticas),
    [painel.boas_praticas]
  );
  const axes = useMemo(
    () => getOpportunityAxes(painel.oportunidades),
    [painel.oportunidades]
  );

  const [selectedAxis, setSelectedAxis] = useState<string>('todos');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredOportunidades = useMemo(
    () => filterOportunidades(painel.oportunidades, selectedAxis, searchQuery),
    [painel.oportunidades, selectedAxis, searchQuery]
  );

  return (
    <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8 py-6 lg:py-8 space-y-10">
      {/* Page Header */}
      <header className="space-y-1.5 pb-5 border-b border-[#DCE2E8]">
        <p className="text-xs font-semibold text-[#2A6651]">
          Valorização do que já funciona e oportunidades de evolução
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#20252B]">
          Boas Práticas Existentes e Oportunidades Preliminares
        </h1>
        <p className="text-sm text-[#454E58] max-w-3xl leading-relaxed">
          O levantamento evidencia práticas maduras já operadas pela GA Atendimento com potencial de inspirar outras gerências, além de 12 frentes preliminares de melhoria em análise — nenhuma proposta está aprovada ou vinculada à contratação de ferramentas.
        </p>
      </header>

      {/* SECTION 1: Existing Assets & Good Practices FIRST (DEC-29) */}
      <section aria-labelledby="ativos-heading" className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-[#2A6651]">
              Ponto de partida positivo · Ativos da GA Atendimento
            </p>
            <h2
              id="ativos-heading"
              className="font-display text-xl font-bold text-[#20252B] mt-0.5"
            >
              Ativos de conhecimento e boas práticas já em operação
            </h2>
          </div>
          <span className="text-xs text-[#59636E] tabular-nums">
            {painel.ativos_conhecimento_existentes_ga.length} ativos · {visibleBoasPraticas.length} boas práticas na vitrine
          </span>
        </div>

        {/* 4 Existing Knowledge Assets */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {painel.ativos_conhecimento_existentes_ga.map((ativo) => (
            <article
              key={ativo.titulo}
              className="rounded-xl border border-[#CFE3DC] bg-white p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#2A6651]">
                  <span>Ativo existente</span>
                  <CheckCircle2 className="h-4 w-4 text-[#3D8B70] shrink-0" aria-hidden="true" />
                </div>
                <h3 className="font-display text-sm font-bold text-[#20252B] leading-snug">
                  {ativo.titulo}
                </h3>
              </div>
              <button
                type="button"
                onClick={() =>
                  onOpenEvidence({
                    title: ativo.titulo,
                    subtitle: 'Ativo de conhecimento já existente na GA Atendimento',
                    idsEvidencia: ativo.evidencias,
                  })
                }
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#245A73] hover:text-[#20252B] transition-colors self-start"
              >
                <FileSearch className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Ver evidência e rastreabilidade</span>
              </button>
            </article>
          ))}
        </div>

        {/* 3 Main Vitrine Good Practices (BP-GA-04 strictly excluded) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 pt-1">
          {visibleBoasPraticas.map((bp) => (
            <article
              key={bp.id}
              className="rounded-xl border border-[#DCE2E8] bg-white p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs text-[#59636E]">
                  <span className="font-semibold text-[#2A6651]">
                    {bp.apresentacao.etiqueta_status}
                  </span>
                  <Award className="h-4 w-4 text-[#3D8B70] shrink-0" aria-hidden="true" />
                </div>
                <h3 className="font-display text-base font-bold text-[#20252B] leading-snug">
                  {bp.apresentacao.titulo}
                </h3>
                <div className="pt-2 border-t border-[#EEF1F4] text-xs text-[#454E58] leading-relaxed">
                  <strong className="font-semibold text-[#20252B]">
                    Potencial de replicação:{' '}
                  </strong>
                  {bp.apresentacao.potencial_replicacao}
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  onOpenEvidence({
                    title: bp.apresentacao.titulo,
                    subtitle: bp.apresentacao.etiqueta_status,
                    fontes: [bp.camada_evidencias.evidencia],
                    statusValidacao: bp.camada_evidencias.status_validacao,
                    camposTecnicos: [
                      { label: 'ID da boa prática', value: bp.id },
                      { label: 'Confiabilidade', value: bp.camada_evidencias.confiabilidade },
                      { label: 'Status executivo', value: bp.camada_evidencias.status_executivo },
                    ],
                  })
                }
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#245A73] hover:text-[#20252B] transition-colors self-start"
              >
                <FileSearch className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Ver evidência e rastreabilidade</span>
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* SECTION 2: 12 Filterable Opportunities */}
      <section aria-labelledby="oportunidades-heading" className="space-y-5 pt-4 border-t border-[#DCE2E8]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#245A73]">
              Propostas preliminares (não aprovadas) · Sem imposição de software
            </p>
            <h2
              id="oportunidades-heading"
              className="font-display text-xl font-bold text-[#20252B] mt-0.5"
            >
              Oportunidades de melhoria identificadas ({filteredOportunidades.length} de {painel.oportunidades.length})
            </h2>
          </div>

          {/* Live Search Input */}
          <div className="relative w-full lg:w-72">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#76818C]"
              aria-hidden="true"
            />
            <label htmlFor="opp-search" className="sr-only">
              Buscar oportunidades
            </label>
            <input
              id="opp-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por tema ou benefício..."
              className="w-full rounded-lg border border-[#D4DCE4] bg-white pl-9 pr-3 py-2 text-xs text-[#20252B] placeholder:text-[#76818C] focus:border-[#245A73] focus:outline-none"
            />
          </div>
        </div>

        {/* Axis Filter Bar */}
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Filtrar oportunidades por eixo"
        >
          <button
            type="button"
            onClick={() => setSelectedAxis('todos')}
            aria-pressed={selectedAxis === 'todos'}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
              selectedAxis === 'todos'
                ? 'bg-[#20252B] text-white'
                : 'bg-white border border-[#DCE2E8] text-[#454E58] hover:border-[#9CA7B3] hover:text-[#20252B]'
            }`}
          >
            Todos os eixos <span className="font-mono opacity-80 tabular-nums">({painel.oportunidades.length})</span>
          </button>
          {axes.map((axis) => {
            const count = painel.oportunidades.filter(
              (o) => o.apresentacao.eixo === axis
            ).length;
            const active = selectedAxis === axis;
            return (
              <button
                key={axis}
                type="button"
                onClick={() => setSelectedAxis(axis)}
                aria-pressed={active}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#20252B] text-white'
                    : 'bg-white border border-[#DCE2E8] text-[#454E58] hover:border-[#9CA7B3] hover:text-[#20252B]'
                }`}
              >
                {axis} <span className="font-mono opacity-80 tabular-nums">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Opportunity Cards */}
        {filteredOportunidades.length === 0 ? (
          <div className="rounded-xl border border-[#DCE2E8] bg-white p-10 text-center space-y-3">
            <p className="text-sm font-semibold text-[#20252B]">
              Nenhuma oportunidade corresponde aos filtros selecionados.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedAxis('todos');
                setSearchQuery('');
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#20252B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2F363E] transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Limpar filtros</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredOportunidades.map((opp) => (
              <article
                key={opp.id}
                className="rounded-xl border border-[#DCE2E8] bg-white p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#59636E]">
                    <span className="font-semibold text-[#245A73]">
                      {opp.apresentacao.eixo}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#B35A08] font-medium">
                      {opp.apresentacao.etiqueta_status}
                    </span>
                  </div>

                  <h3 className="font-display text-base font-bold text-[#20252B] leading-snug">
                    {opp.apresentacao.titulo}
                  </h3>

                  <dl className="space-y-2.5 text-xs pt-2 border-t border-[#EEF1F4]">
                    <div>
                      <dt className="font-semibold text-[#59636E]">Situação atual</dt>
                      <dd className="mt-0.5 text-[#39414A] leading-relaxed">
                        {opp.apresentacao.situacao_atual}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#59636E]">Benefício potencial</dt>
                      <dd className="mt-0.5 text-[#20252B] leading-relaxed">
                        {opp.apresentacao.beneficio_potencial}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#59636E]">O que falta confirmar</dt>
                      <dd className="mt-0.5 text-[#454E58] leading-relaxed">
                        {opp.apresentacao.o_que_falta_confirmar}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="pt-3 border-t border-[#EEF1F4]">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenEvidence({
                        title: opp.apresentacao.titulo,
                        subtitle: `${opp.apresentacao.eixo} · ${opp.apresentacao.etiqueta_status}`,
                        fontes: [opp.camada_evidencias.evidencia],
                        camposTecnicos: [
                          { label: 'ID da oportunidade', value: opp.id },
                          { label: 'Código do eixo', value: opp.eixo_codigo },
                          { label: 'Confiabilidade', value: opp.camada_evidencias.confiabilidade },
                          { label: 'Viabilidade', value: opp.camada_evidencias.viabilidade },
                          { label: 'Replicabilidade', value: opp.camada_evidencias.replicabilidade },
                          {
                            label: 'Intervenção em contratos/portfólio',
                            value: opp.camada_evidencias.intervencao_contratos_portfolio,
                          },
                        ],
                      })
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#245A73] hover:text-[#20252B] transition-colors"
                  >
                    <FileSearch className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Ver evidência e rastreabilidade</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
