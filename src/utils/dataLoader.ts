import type {
  ApresentacaoDataset,
  BibliotecaDataset,
  DemosDataset,
  MapaDataset,
  PainelDataset,
  ReguaDataset,
  WS6Bundle,
} from '../types/ws6';

export const DATA_ENDPOINTS = {
  apresentacao: '/assets/aistudio/apresentacao_7_blocos_7a626985.json',
  mapa: '/assets/aistudio/mapa_gerencias_processos_83f9f252.json',
  painel: '/assets/aistudio/painel_boas_praticas_oportunidades_5aeb25c4.json',
  regua: '/assets/aistudio/regua_indicadores_f65302c7.json',
  demos: '/assets/aistudio/demos_conceituais_melhorias_a0918cde.json',
  biblioteca: '/assets/aistudio/biblioteca_evidencias_52995c4f.json',
} as const;

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url, { cache: 'no-store' });
  if (!response.ok) {
    throw new Error(`Falha ao carregar fonte de dados local (${url}): HTTP ${response.status}`);
  }
  return (await response.json()) as T;
}

export async function loadWS6Bundle(): Promise<WS6Bundle> {
  const [apresentacao, mapa, painel, regua, demos, biblioteca] = await Promise.all([
    fetchJson<ApresentacaoDataset>(DATA_ENDPOINTS.apresentacao),
    fetchJson<MapaDataset>(DATA_ENDPOINTS.mapa),
    fetchJson<PainelDataset>(DATA_ENDPOINTS.painel),
    fetchJson<ReguaDataset>(DATA_ENDPOINTS.regua),
    fetchJson<DemosDataset>(DATA_ENDPOINTS.demos),
    fetchJson<BibliotecaDataset>(DATA_ENDPOINTS.biblioteca),
  ]);

  return {
    apresentacao,
    mapa,
    painel,
    regua,
    demos,
    biblioteca,
  };
}
