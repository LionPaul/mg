export interface DatasetMeta {
  fase: string;
  versao: string;
  gerado_em: string;
  escopo_autorizado: string;
  publicacao_uso_executivo: string;
  status_validacao_global: string;
  sigilo_aplicado: string;
  selo_obrigatorio_ui: string;
  fonte_consolidada: string;
  diretrizes_ux: string[];
}

/* 1. Apresentação em 7 blocos */
export interface BlocoApresentacao {
  ordem: number;
  slug: string;
  proposito: string;
  apresentacao: {
    titulo: string;
    subtitulo: string;
    resumo: string;
    destaques: string[];
    etiqueta_status: string;
  };
  camada_evidencias: {
    ids_evidencia: string[];
    fontes: string[];
    tipo_evidencia: string;
    status_validacao: string;
    regra_editorial?: string;
    ressalvas?: string[];
  };
}

export interface ApresentacaoDataset {
  meta: DatasetMeta;
  modulo: string;
  blocos: BlocoApresentacao[];
}

/* 2. Mapa de gerências e processos */
export interface NoGerencia {
  id: string;
  tipo_no: 'gerencia_foco' | 'gerencia_comparativa_p2' | 'gerencia_ecossistema';
  apresentacao: {
    nome: string;
    papel_no_mapa: string;
    ressalva: string;
  };
  camada_evidencias: {
    evidencia_origem: string;
    prioridade: string;
    status_validacao: string;
  };
}

export interface NoProcessoGA {
  id: string;
  gerencia_id: string;
  apresentacao: {
    nome: string;
    o_que_faz: string;
    saidas: string;
    frequencia: string;
    nivel_acesso: string;
    tem_ponto_atencao_passagem: boolean;
    etiqueta_status: string;
  };
  camada_evidencias: {
    id_evidencia: string;
    tipo_evidencia: string;
    status_validacao: string;
    ressalva_tecnica: string;
  };
}

export interface ArestaFluxo {
  id: string;
  apresentacao: {
    origem: string;
    destino: string;
    fluxo: string;
    confirmada_pelas_duas_areas: boolean;
    tipo_vinculo: string;
  };
  camada_evidencias: {
    fonte_declaracao: string;
    tipo_evidencia: string;
    confirmada_duas_pontas: string;
    classe_escopo: string;
  };
}

export interface OportunidadeTransversal {
  id_oportunidade: string;
  apresentacao: {
    padronizacao_transversal: string;
    como_outras_areas_participam: string;
    especifica_da_ga: string;
    dados_a_coletar: string;
  };
  camada_evidencias: {
    evidencias_contexto: string;
    beneficios_acompanhar: string;
    status_validacao: string;
  };
}

export interface MapaDataset {
  meta: DatasetMeta;
  modulo: string;
  nota_destaque_dec28: string;
  nos_gerencias: NoGerencia[];
  nos_processos_ga: NoProcessoGA[];
  arestas_fluxo: ArestaFluxo[];
  oportunidades_transversais: OportunidadeTransversal[];
  mencoes_ambiguas_pendentes_dec24: number;
}

/* 3. Painel de boas práticas e oportunidades */
export interface AtivoConhecimentoGA {
  titulo: string;
  evidencias: string[];
}

export interface BoaPratica {
  id: string;
  visivel_na_vitrine_principal: boolean;
  apresentacao: {
    titulo: string;
    potencial_replicacao: string;
    etiqueta_status: string;
  };
  camada_evidencias: {
    evidencia: string;
    confiabilidade: string;
    status_executivo: string;
    status_validacao: string;
  };
}

export interface Oportunidade {
  id: string;
  eixo_codigo: string;
  apresentacao: {
    eixo: string;
    titulo: string;
    situacao_atual: string;
    beneficio_potencial: string;
    o_que_falta_confirmar: string;
    etiqueta_status: string;
  };
  camada_evidencias: {
    evidencia: string;
    confiabilidade: string;
    viabilidade: string;
    replicabilidade: string;
    intervencao_contratos_portfolio: string;
  };
}

export interface PainelDataset {
  meta: DatasetMeta;
  modulo: string;
  ativos_conhecimento_existentes_ga: AtivoConhecimentoGA[];
  boas_praticas: BoaPratica[];
  oportunidades: Oportunidade[];
}

/* 4. Régua de indicadores */
export interface IndicadorGA {
  id: string;
  apresentacao: {
    nome: string;
    valor_estimado: string;
    unidade: string;
    classificacao_regua: string;
    documento_referencia: string;
    observacao: string;
    aviso_obrigatorio: string;
  };
  camada_evidencias: {
    id_evidencia: string;
    fonte_declarada: string;
    medido: boolean;
    tipo_evidencia: string;
    status_validacao: string;
  };
}

export interface EstruturaBeneficio {
  beneficio: string;
  como_medir: string;
  premissas: string;
  estado_atual: string;
  quantificado: boolean;
}

export interface ContextoComparativoP2 {
  gerencia: string;
  situacao: string;
  fonte: string;
}

export interface ReguaDataset {
  meta: DatasetMeta;
  modulo: string;
  placar_ga: {
    total_indicadores: number;
    medidos: number;
    estimados: number;
    pendentes_documento_referencia: number;
  };
  indicadores_ga: IndicadorGA[];
  estrutura_beneficios_sem_quantificacao: EstruturaBeneficio[];
  contexto_comparativo_p2: ContextoComparativoP2[];
}

/* 5. Demonstrações conceituais */
export interface DemoConceitual {
  id_demo: string;
  oportunidade_base: string;
  prontidao: string;
  apresentacao: {
    titulo: string;
    o_que_demonstra: string;
    dados_usados: string;
    caminho_tecnologico_ilustrativo: string;
  };
  camada_evidencias: {
    ids_evidencia: string[];
    tipo_evidencia: string;
    status_validacao: string;
  };
}

export interface DemosDataset {
  meta: DatasetMeta;
  modulo: string;
  aviso_conceitual: string;
  demonstracoes: DemoConceitual[];
}

/* 6. Biblioteca de evidências */
export interface FonteRegistro {
  id_fonte: string;
  sigla: string;
  prioridade: string;
  formato: string;
  papel: string;
  sha256_prefixo: string;
  alias_de: string;
  status_validacao_fonte: string;
}

export interface EvidenciaItem {
  id: string;
  apresentacao: {
    resumo_trecho: string;
    fonte_amigavel: string;
    etiqueta_tipo: string;
    etiqueta_validacao: string;
    escopo: string;
  };
  camada_evidencias: {
    id_evidencia: string;
    id_fonte: string;
    sigla_fonte: string;
    aba_secao: string;
    coordenada: string;
    tipo_evidencia: string;
    status_validacao: string;
    etiqueta_sensibilidade: string;
    escopo_gerencia: string;
  };
}

export interface BibliotecaDataset {
  meta: DatasetMeta;
  modulo: string;
  filtros_disponiveis: {
    escopo: string[];
    tipo_evidencia: string[];
    status_validacao: string[];
  };
  fontes: FonteRegistro[];
  evidencias: EvidenciaItem[];
}

/* Full consolidated runtime bundle loaded from the 6 separated JSON files */
export interface WS6Bundle {
  apresentacao: ApresentacaoDataset;
  mapa: MapaDataset;
  painel: PainelDataset;
  regua: ReguaDataset;
  demos: DemosDataset;
  biblioteca: BibliotecaDataset;
}

export type ModuleId =
  | 'apresentacao'
  | 'mapa'
  | 'praticas'
  | 'indicadores'
  | 'conceitos'
  | 'evidencias';

export interface EvidenceDrawerPayload {
  title: string;
  subtitle?: string;
  contextLabel?: string;
  idsEvidencia?: string[];
  fontes?: string[];
  tipoEvidencia?: string;
  statusValidacao?: string;
  camposTecnicos?: Array<{ label: string; value: string }>;
  ressalvas?: string[];
  regraEditorial?: string;
}
