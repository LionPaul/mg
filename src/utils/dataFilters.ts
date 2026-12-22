import type {
  ArestaFluxo,
  BoaPratica,
  EvidenciaItem,
  Oportunidade,
  WS6Bundle,
} from '../types/ws6';

export type EdgeFilterKey =
  | 'todos'
  | 'preliminar'
  | 'contexto_p2'
  | 'conflito'
  | 'interface_fora';

export interface EvidenceFilterState {
  search: string;
  escopo: string;
  tipo: string;
  status: string;
  fonte: string;
  focusedIds: string[];
}

export const DEFAULT_EVIDENCE_FILTERS: EvidenceFilterState = {
  search: '',
  escopo: 'todos',
  tipo: 'todos',
  status: 'todos',
  fonte: 'todos',
  focusedIds: [],
};

/**
 * Strictly honors DEC-29 / D-05: only items with visivel_na_vitrine_principal === true
 * are allowed in the executive Good Practices showcase (excludes BP-GA-04).
 */
export function getVisibleBoasPraticas(boasPraticas: BoaPratica[]): BoaPratica[] {
  return boasPraticas.filter((item) => item.visivel_na_vitrine_principal === true);
}

/**
 * Returns unique opportunity axes in stable presentation order.
 */
export function getOpportunityAxes(oportunidades: Oportunidade[]): string[] {
  const preferredOrder = [
    'Rastreabilidade e Medição',
    'Governança e Acessibilidade',
    'Padronização da Consolidação',
    'Iniciativas a Verificar',
  ];
  const present = new Set(oportunidades.map((o) => o.apresentacao.eixo));
  const ordered = preferredOrder.filter((axis) => present.has(axis));
  for (const axis of present) {
    if (!ordered.includes(axis)) {
      ordered.push(axis);
    }
  }
  return ordered;
}

/**
 * Filters opportunities by axis label and plain-text search query.
 */
export function filterOportunidades(
  oportunidades: Oportunidade[],
  axis: string,
  searchQuery: string
): Oportunidade[] {
  const normalized = searchQuery.trim().toLowerCase();
  return oportunidades.filter((opp) => {
    const matchesAxis = axis === 'todos' || opp.apresentacao.eixo === axis;
    if (!matchesAxis) return false;
    if (!normalized) return true;
    const haystack = [
      opp.apresentacao.titulo,
      opp.apresentacao.eixo,
      opp.apresentacao.situacao_atual,
      opp.apresentacao.beneficio_potencial,
      opp.apresentacao.o_que_falta_confirmar,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalized);
  });
}

/**
 * Categorizes map edges strictly from their declared classe_escopo without inventing categories.
 */
export function getEdgeFilterCategory(edge: ArestaFluxo): Exclude<EdgeFilterKey, 'todos'> {
  const scope = edge.camada_evidencias.classe_escopo;
  if (scope === 'contexto_p2_interface') return 'contexto_p2';
  if (scope === 'conflito_VAL-3_nao_resolvido') return 'conflito';
  if (scope === 'interface_fora_intervencao') return 'interface_fora';
  return 'preliminar';
}

export function filterEdges(edges: ArestaFluxo[], filterKey: EdgeFilterKey): ArestaFluxo[] {
  if (filterKey === 'todos') return edges;
  return edges.filter((edge) => getEdgeFilterCategory(edge) === filterKey);
}

/**
 * Resolves EVD-* records from biblioteca_evidencias preserving input order and deduplicating.
 */
export function resolveEvidenciasByIds(
  evidencias: EvidenciaItem[],
  ids: string[]
): EvidenciaItem[] {
  if (!ids.length) return [];
  const byId = new Map<string, EvidenciaItem>();
  for (const ev of evidencias) {
    byId.set(ev.id, ev);
  }
  const seen = new Set<string>();
  const resolved: EvidenciaItem[] = [];
  for (const id of ids) {
    if (seen.has(id)) continue;
    const found = byId.get(id);
    if (found) {
      seen.add(id);
      resolved.push(found);
    }
  }
  return resolved;
}

/**
 * Filters the 70 evidences in Biblioteca de Evidências across all supported facets.
 */
export function filterEvidencias(
  evidencias: EvidenciaItem[],
  filters: EvidenceFilterState
): EvidenciaItem[] {
  const query = filters.search.trim().toLowerCase();
  const focusSet = filters.focusedIds.length > 0 ? new Set(filters.focusedIds) : null;

  return evidencias.filter((ev) => {
    if (focusSet && !focusSet.has(ev.id)) return false;
    if (filters.escopo !== 'todos' && ev.apresentacao.escopo !== filters.escopo) return false;
    if (filters.tipo !== 'todos' && ev.camada_evidencias.tipo_evidencia !== filters.tipo) {
      return false;
    }
    if (filters.status !== 'todos' && ev.camada_evidencias.status_validacao !== filters.status) {
      return false;
    }
    if (filters.fonte !== 'todos' && ev.camada_evidencias.id_fonte !== filters.fonte) {
      return false;
    }
    if (!query) return true;

    const haystack = [
      ev.id,
      ev.apresentacao.resumo_trecho,
      ev.apresentacao.fonte_amigavel,
      ev.apresentacao.etiqueta_tipo,
      ev.apresentacao.etiqueta_validacao,
      ev.apresentacao.escopo,
      ev.camada_evidencias.id_fonte,
      ev.camada_evidencias.sigla_fonte,
      ev.camada_evidencias.aba_secao,
      ev.camada_evidencias.coordenada,
      ev.camada_evidencias.tipo_evidencia,
      ev.camada_evidencias.status_validacao,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(query);
  });
}

/**
 * Extracts GA inventory items from biblioteca_evidencias (EVD-00027..EVD-00044)
 * strictly for DEMO-01 conceptual catalog preview without fabricating fields.
 */
export interface InventoryCatalogPreviewItem {
  id: string;
  titulo: string;
  processo: string;
  repositorio: string;
  etiquetaTipo: string;
  etiquetaValidacao: string;
}

export function extractGAInventoryPreview(
  evidencias: EvidenciaItem[]
): InventoryCatalogPreviewItem[] {
  return evidencias
    .filter(
      (ev) =>
        ev.camada_evidencias.sigla_fonte === 'GA-VAL' &&
        ev.camada_evidencias.aba_secao === 'Inventário'
    )
    .map((ev) => {
      const text = ev.apresentacao.resumo_trecho;
      const parts = text.split('|').map((p) => p.trim());
      const titulo = (parts[0] || text).replace(/^#\d+\s*/, '');
      const processoPart = parts.find((p) => p.startsWith('Processo:'));
      const ondePart = parts.find((p) => p.startsWith('Onde:'));
      return {
        id: ev.id,
        titulo,
        processo: processoPart ? processoPart.replace(/^Processo:\s*/, '') : 'Não especificado',
        repositorio: ondePart ? ondePart.replace(/^Onde:\s*/, '') : 'A confirmar',
        etiquetaTipo: ev.apresentacao.etiqueta_tipo,
        etiquetaValidacao: ev.apresentacao.etiqueta_validacao,
      };
    });
}

/**
 * Validates critical governance invariants on the loaded WS6 bundle.
 */
export function validateDatasetIntegrity(bundle: WS6Bundle): {
  valid: boolean;
  issues: string[];
} {
  const issues: string[] = [];
  const expectedSeal =
    'PROTÓTIPO INTERNO DEMONSTRATIVO · DADOS PRELIMINARES EM VALIDAÇÃO · NÃO AUTORIZADO PARA PUBLICAÇÃO EXECUTIVA';

  if (bundle.apresentacao.meta.selo_obrigatorio_ui !== expectedSeal) {
    issues.push('Selo obrigatório diverge do padrão DEC-30.');
  }
  if (bundle.apresentacao.blocos.length !== 7) {
    issues.push(`Esperados 7 blocos narrativos, encontrados ${bundle.apresentacao.blocos.length}.`);
  }
  if (bundle.regua.placar_ga.medidos !== 0) {
    issues.push('Violação: placar_ga.medidos deve ser estritamente 0.');
  }
  if (bundle.mapa.arestas_fluxo.some((e) => e.apresentacao.confirmada_pelas_duas_areas)) {
    issues.push('Violação: nenhuma aresta está confirmada pelas duas áreas.');
  }
  const visibleBpIds = getVisibleBoasPraticas(bundle.painel.boas_praticas).map((b) => b.id);
  if (visibleBpIds.includes('BP-GA-04')) {
    issues.push('Violação D-05: BP-GA-04 não pode aparecer na vitrine principal.');
  }

  return {
    valid: issues.length === 0,
    issues,
  };
}
