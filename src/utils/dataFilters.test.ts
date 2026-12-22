import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import type { WS6Bundle } from '../types/ws6';
import {
  DEFAULT_EVIDENCE_FILTERS,
  extractGAInventoryPreview,
  filterEdges,
  filterEvidencias,
  filterOportunidades,
  getOpportunityAxes,
  getVisibleBoasPraticas,
  resolveEvidenciasByIds,
  validateDatasetIntegrity,
} from './dataFilters';

const root = process.cwd();
const loadFile = <T>(filename: string): T =>
  JSON.parse(
    fs.readFileSync(path.join(root, 'public/assets/aistudio', filename), 'utf-8')
  ) as T;

const bundle: WS6Bundle = {
  apresentacao: loadFile('apresentacao_7_blocos_7a626985.json'),
  mapa: loadFile('mapa_gerencias_processos_83f9f252.json'),
  painel: loadFile('painel_boas_praticas_oportunidades_5aeb25c4.json'),
  regua: loadFile('regua_indicadores_f65302c7.json'),
  demos: loadFile('demos_conceituais_melhorias_a0918cde.json'),
  biblioteca: loadFile('biblioteca_evidencias_52995c4f.json'),
};

test('dataset integrity invariants pass on the 6 official JSON sources', () => {
  const result = validateDatasetIntegrity(bundle);
  assert.equal(result.valid, true, result.issues.join('; '));
  assert.equal(bundle.biblioteca.evidencias.length, 70);
  assert.equal(bundle.biblioteca.fontes.length, 14);
  assert.equal(bundle.mapa.nos_gerencias.length, 13);
  assert.equal(bundle.mapa.nos_processos_ga.length, 4);
  assert.equal(bundle.mapa.arestas_fluxo.length, 6);
  assert.equal(bundle.mapa.mencoes_ambiguas_pendentes_dec24, 7);
});

test('getVisibleBoasPraticas strictly hides BP-GA-04 (D-05)', () => {
  const visible = getVisibleBoasPraticas(bundle.painel.boas_praticas);
  assert.equal(visible.length, 3);
  assert.equal(
    visible.some((bp) => bp.id === 'BP-GA-04'),
    false
  );
});

test('opportunity axis ordering and filtering work accurately', () => {
  const axes = getOpportunityAxes(bundle.painel.oportunidades);
  assert.deepEqual(axes, [
    'Rastreabilidade e Medição',
    'Governança e Acessibilidade',
    'Padronização da Consolidação',
    'Iniciativas a Verificar',
  ]);
  const gov = filterOportunidades(
    bundle.painel.oportunidades,
    'Governança e Acessibilidade',
    ''
  );
  assert.equal(gov.length, 4);

  const searchDicionario = filterOportunidades(
    bundle.painel.oportunidades,
    'todos',
    'dicionário'
  );
  assert.equal(searchDicionario.length, 1);
  assert.equal(searchDicionario[0].id, 'OPP-03');
});

test('edge filtering separates preliminary, P2 context, conflict, and out-of-scope interface', () => {
  assert.equal(filterEdges(bundle.mapa.arestas_fluxo, 'todos').length, 6);
  assert.equal(filterEdges(bundle.mapa.arestas_fluxo, 'preliminar').length, 3);
  assert.equal(filterEdges(bundle.mapa.arestas_fluxo, 'contexto_p2').length, 1);
  assert.equal(filterEdges(bundle.mapa.arestas_fluxo, 'conflito').length, 1);
  assert.equal(filterEdges(bundle.mapa.arestas_fluxo, 'interface_fora').length, 1);
});

test('evidence filtering and ID resolution match exact counts', () => {
  const estimated = filterEvidencias(bundle.biblioteca.evidencias, {
    ...DEFAULT_EVIDENCE_FILTERS,
    tipo: 'EV-EST',
  });
  assert.equal(estimated.length, 7);

  const p2 = filterEvidencias(bundle.biblioteca.evidencias, {
    ...DEFAULT_EVIDENCE_FILTERS,
    escopo: 'Contexto comparativo (P2)',
  });
  assert.equal(p2.length, 2);

  const resolved = resolveEvidenciasByIds(bundle.biblioteca.evidencias, [
    'EVD-00013',
    'EVD-00019',
    'EVD-00013',
    'EVD-99999',
  ]);
  assert.equal(resolved.length, 2);
  assert.deepEqual(
    resolved.map((r) => r.id),
    ['EVD-00013', 'EVD-00019']
  );
});

test('extractGAInventoryPreview parses all 18 GA-VAL inventory records cleanly', () => {
  const items = extractGAInventoryPreview(bundle.biblioteca.evidencias);
  assert.equal(items.length, 18);
  assert.equal(items[0].processo, 'Relacionamento');
});
