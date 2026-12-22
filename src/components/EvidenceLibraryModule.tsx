import { useMemo, useState } from 'react';
import { BookOpen, Database, RotateCcw, Search, X } from 'lucide-react';
import type { WS6Bundle } from '../types/ws6';
import {
  DEFAULT_EVIDENCE_FILTERS,
  type EvidenceFilterState,
  filterEvidencias,
} from '../utils/dataFilters';

interface EvidenceLibraryModuleProps {
  bundle: WS6Bundle;
  focusedIds: string[];
  onClearFocusedIds: () => void;
}

export function EvidenceLibraryModule({
  bundle,
  focusedIds,
  onClearFocusedIds,
}: EvidenceLibraryModuleProps) {
  const { biblioteca } = bundle;
  const [activeTab, setActiveTab] = useState<'evidencias' | 'fontes'>('evidencias');
  const [filters, setFilters] = useState<Omit<EvidenceFilterState, 'focusedIds'>>({
    search: DEFAULT_EVIDENCE_FILTERS.search,
    escopo: DEFAULT_EVIDENCE_FILTERS.escopo,
    tipo: DEFAULT_EVIDENCE_FILTERS.tipo,
    status: DEFAULT_EVIDENCE_FILTERS.status,
    fonte: DEFAULT_EVIDENCE_FILTERS.fonte,
  });

  const filteredEvidencias = useMemo(
    () =>
      filterEvidencias(biblioteca.evidencias, {
        ...filters,
        focusedIds,
      }),
    [biblioteca.evidencias, filters, focusedIds]
  );

  const hasActiveFilters =
    filters.search.trim() !== '' ||
    filters.escopo !== 'todos' ||
    filters.tipo !== 'todos' ||
    filters.status !== 'todos' ||
    filters.fonte !== 'todos' ||
    focusedIds.length > 0;

  const resetAllFilters = () => {
    setFilters({
      search: '',
      escopo: 'todos',
      tipo: 'todos',
      status: 'todos',
      fonte: 'todos',
    });
    if (focusedIds.length > 0) {
      onClearFocusedIds();
    }
  };

  return (
    <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8 py-6 lg:py-8 space-y-6">
      {/* Header */}
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-[#DCE2E8]">
        <div className="space-y-1.5 max-w-3xl">
          <p className="text-xs font-semibold text-[#245A73]">
            Rastreabilidade completa sob demanda · Política conservadora de sigilo aplicada
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#20252B]">
            Biblioteca de Evidências e Fontes
          </h1>
          <p className="text-sm text-[#454E58] leading-relaxed">
            Consulte a origem exata de todas as afirmações exibidas na experiência: 70 registros de evidência mascarados e 14 fontes catalogadas com prioridade, status de validação e integridade verificada.
          </p>
        </div>

        {/* Sub-tab Switch */}
        <div
          className="inline-flex items-center gap-1 rounded-lg bg-[#E6EBF0] p-1 self-start lg:self-auto shrink-0"
          role="tablist"
          aria-label="Seções da biblioteca de evidências"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'evidencias'}
            onClick={() => setActiveTab('evidencias')}
            className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'evidencias'
                ? 'bg-white text-[#20252B] shadow-xs'
                : 'text-[#59636E] hover:text-[#20252B]'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Evidências ({biblioteca.evidencias.length})</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'fontes'}
            onClick={() => setActiveTab('fontes')}
            className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'fontes'
                ? 'bg-white text-[#20252B] shadow-xs'
                : 'text-[#59636E] hover:text-[#20252B]'
            }`}
          >
            <Database className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Fontes ({biblioteca.fontes.length})</span>
          </button>
        </div>
      </header>

      {activeTab === 'evidencias' ? (
        <div className="space-y-4">
          {/* Focused Deep-Link Banner */}
          {focusedIds.length > 0 && (
            <div className="rounded-lg border border-[#C8DAE3] bg-[#F5F9FB] px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="text-[#20252B]">
                <strong className="font-semibold">
                  Filtro de rastreabilidade ativo:{' '}
                </strong>
                <span className="font-mono">{focusedIds.join(', ')}</span>
              </div>
              <button
                type="button"
                onClick={onClearFocusedIds}
                className="inline-flex items-center gap-1 font-semibold text-[#245A73] hover:text-[#20252B]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Ver todas as 70 evidências</span>
              </button>
            </div>
          )}

          {/* Filter Bar */}
          <div className="rounded-xl border border-[#DCE2E8] bg-white p-4 space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-3">
              {/* Search */}
              <div className="relative lg:col-span-2">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#76818C]"
                  aria-hidden="true"
                />
                <label htmlFor="evd-search" className="sr-only">
                  Buscar evidências por texto, ID ou fonte
                </label>
                <input
                  id="evd-search"
                  type="search"
                  value={filters.search}
                  onChange={(e) =>
                    setFilters((f) => ({ ...f, search: e.target.value }))
                  }
                  placeholder="Buscar por EVD, texto, coordenada..."
                  className="w-full rounded-lg border border-[#D4DCE4] bg-white pl-9 pr-3 py-2 text-xs text-[#20252B] placeholder:text-[#76818C]"
                />
              </div>

              {/* Escopo */}
              <div>
                <label htmlFor="evd-escopo" className="sr-only">
                  Filtrar por escopo
                </label>
                <select
                  id="evd-escopo"
                  value={filters.escopo}
                  onChange={(e) =>
                    setFilters((f) => ({ ...f, escopo: e.target.value }))
                  }
                  className="w-full rounded-lg border border-[#D4DCE4] bg-white px-3 py-2 text-xs text-[#20252B]"
                >
                  <option value="todos">Todos os escopos</option>
                  {biblioteca.filtros_disponiveis.escopo.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              {/* Fonte */}
              <div>
                <label htmlFor="evd-fonte" className="sr-only">
                  Filtrar por fonte
                </label>
                <select
                  id="evd-fonte"
                  value={filters.fonte}
                  onChange={(e) =>
                    setFilters((f) => ({ ...f, fonte: e.target.value }))
                  }
                  className="w-full rounded-lg border border-[#D4DCE4] bg-white px-3 py-2 text-xs text-[#20252B]"
                >
                  <option value="todos">Todas as fontes</option>
                  {biblioteca.fontes.map((fnt) => (
                    <option key={fnt.id_fonte} value={fnt.id_fonte}>
                      {fnt.id_fonte} · {fnt.sigla}
                    </option>
                  ))}
                </select>
              </div>

              {/* Tipo EV-* */}
              <div>
                <label htmlFor="evd-tipo" className="sr-only">
                  Filtrar por tipo de evidência
                </label>
                <select
                  id="evd-tipo"
                  value={filters.tipo}
                  onChange={(e) =>
                    setFilters((f) => ({ ...f, tipo: e.target.value }))
                  }
                  className="w-full rounded-lg border border-[#D4DCE4] bg-white px-3 py-2 text-xs text-[#20252B]"
                >
                  <option value="todos">Todos os tipos (EV-*)</option>
                  {biblioteca.filtros_disponiveis.tipo_evidencia.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              {/* Status VAL-* */}
              <div>
                <label htmlFor="evd-status" className="sr-only">
                  Filtrar por status de validação
                </label>
                <select
                  id="evd-status"
                  value={filters.status}
                  onChange={(e) =>
                    setFilters((f) => ({ ...f, status: e.target.value }))
                  }
                  className="w-full rounded-lg border border-[#D4DCE4] bg-white px-3 py-2 text-xs text-[#20252B]"
                >
                  <option value="todos">Todos os status (VAL-*)</option>
                  {biblioteca.filtros_disponiveis.status_validacao.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#EEF1F4] text-xs text-[#59636E]">
              <span className="tabular-nums">
                Exibindo <strong className="text-[#20252B]">{filteredEvidencias.length}</strong> de{' '}
                {biblioteca.evidencias.length} evidências catalogadas
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#245A73] hover:text-[#20252B]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Limpar filtros</span>
                </button>
              )}
            </div>
          </div>

          {/* Evidence Catalog Table/List */}
          {filteredEvidencias.length === 0 ? (
            <div className="rounded-xl border border-[#DCE2E8] bg-white p-10 text-center space-y-3">
              <p className="text-sm font-semibold text-[#20252B]">
                Nenhuma evidência encontrada com os critérios atuais.
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#20252B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2F363E]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Restaurar catálogo completo</span>
              </button>
            </div>
          ) : (
            <div className="rounded-xl border border-[#DCE2E8] bg-white divide-y divide-[#EEF1F4]">
              {filteredEvidencias.map((ev) => (
                <article
                  key={ev.id}
                  className="p-4 sm:px-6 sm:py-4 hover:bg-[#F8FAFB] transition-colors space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex flex-wrap items-center gap-2 font-mono">
                      <span className="font-semibold text-[#20252B]">{ev.id}</span>
                      <span className="text-[#CBD3DC]" aria-hidden="true">·</span>
                      <span className="text-[#245A73] font-medium">
                        {ev.camada_evidencias.id_fonte} ({ev.camada_evidencias.sigla_fonte})
                      </span>
                      <span className="text-[#CBD3DC]" aria-hidden="true">·</span>
                      <span className="text-[#59636E]">
                        {ev.camada_evidencias.tipo_evidencia}
                      </span>
                      <span className="text-[#CBD3DC]" aria-hidden="true">·</span>
                      <span className="text-[#B35A08] font-medium">
                        {ev.camada_evidencias.status_validacao}
                      </span>
                    </div>
                    <span className="text-[11px] font-medium text-[#59636E]">
                      {ev.apresentacao.escopo}
                    </span>
                  </div>

                  <p className="text-sm text-[#20252B] leading-relaxed whitespace-pre-line">
                    {ev.apresentacao.resumo_trecho}
                  </p>

                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-[#59636E]">
                    <span>{ev.apresentacao.fonte_amigavel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{ev.apresentacao.etiqueta_tipo}</span>
                    <span aria-hidden="true">·</span>
                    <span>{ev.apresentacao.etiqueta_validacao}</span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      ) : (
        /* 14 Sources Table */
        <div className="rounded-xl border border-[#DCE2E8] bg-white overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#E2E7EC] bg-[#F8FAFB] font-semibold text-[#59636E]">
                  <th className="px-4 py-3.5">ID</th>
                  <th className="px-4 py-3.5">Sigla</th>
                  <th className="px-4 py-3.5">Prioridade</th>
                  <th className="px-4 py-3.5">Formato</th>
                  <th className="px-4 py-3.5">Papel na Base Mestra</th>
                  <th className="px-4 py-3.5">Validação</th>
                  <th className="px-4 py-3.5">SHA-256 (prefixo)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF1F4]">
                {biblioteca.fontes.map((fnt) => (
                  <tr key={fnt.id_fonte} className="hover:bg-[#F8FAFB]">
                    <td className="px-4 py-3.5 font-mono font-semibold text-[#20252B] whitespace-nowrap">
                      {fnt.id_fonte}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-[#245A73] font-medium whitespace-nowrap">
                      {fnt.sigla}
                    </td>
                    <td className="px-4 py-3.5 font-mono font-semibold text-[#20252B] whitespace-nowrap">
                      {fnt.prioridade}
                    </td>
                    <td className="px-4 py-3.5 uppercase font-mono text-[#59636E] whitespace-nowrap">
                      {fnt.formato}
                    </td>
                    <td className="px-4 py-3.5 text-[#20252B] leading-relaxed">
                      {fnt.papel}
                      {fnt.alias_de && (
                        <span className="ml-1.5 font-mono text-[11px] text-[#59636E]">
                          (alias de {fnt.alias_de})
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-[#B35A08] whitespace-nowrap">
                      {fnt.status_validacao_fonte}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-[#59636E] tabular-nums whitespace-nowrap">
                      {fnt.sha256_prefixo}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
