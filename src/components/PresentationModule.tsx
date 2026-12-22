import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  ExternalLink,
  FileSearch,
  Gauge,
  Layers,
  Maximize2,
  Minimize2,
  Network,
  Sparkles,
} from 'lucide-react';
import type {
  BlocoApresentacao,
  EvidenceDrawerPayload,
  ModuleId,
  WS6Bundle,
} from '../types/ws6';
import { getOpportunityAxes, getVisibleBoasPraticas } from '../utils/dataFilters';

interface PresentationModuleProps {
  bundle: WS6Bundle;
  currentBlockIndex: number;
  isPresentationMode: boolean;
  isFullscreen: boolean;
  onSelectBlock: (index: number) => void;
  onNavigateToModule: (moduleId: ModuleId, fromBlock: number) => void;
  onOpenEvidence: (payload: EvidenceDrawerPayload) => void;
  onTogglePresentationMode: () => void;
  onToggleFullscreen: () => void;
}

const SHORT_TITLES: Record<number, string> = {
  1: 'Por que mapear',
  2: 'Como o WS6 atua',
  3: 'Estudo de caso: GA',
  4: 'Ativos e validação',
  5: 'Oportunidades',
  6: 'Comprovação de valor',
  7: 'Convite às lideranças',
};

export function PresentationModule({
  bundle,
  currentBlockIndex,
  isPresentationMode,
  isFullscreen,
  onSelectBlock,
  onNavigateToModule,
  onOpenEvidence,
  onTogglePresentationMode,
  onToggleFullscreen,
}: PresentationModuleProps) {
  const blocos = bundle.apresentacao.blocos;
  const bloco = blocos[currentBlockIndex] ?? blocos[0];
  const [selectedProcessId, setSelectedProcessId] = useState<string>(
    bundle.mapa.nos_processos_ga[0]?.id ?? 'PRC-GA-01'
  );
  const [selectedMethodStep, setSelectedMethodStep] = useState<number>(0);

  const openBlockEvidence = (target: BlocoApresentacao) => {
    onOpenEvidence({
      title: `Bloco ${String(target.ordem).padStart(2, '0')} — ${target.apresentacao.titulo}`,
      subtitle: target.apresentacao.subtitulo,
      idsEvidencia: target.camada_evidencias.ids_evidencia,
      fontes: target.camada_evidencias.fontes,
      tipoEvidencia: target.camada_evidencias.tipo_evidencia,
      statusValidacao: target.camada_evidencias.status_validacao,
      regraEditorial: target.camada_evidencias.regra_editorial,
      ressalvas: target.camada_evidencias.ressalvas,
      camposTecnicos: [
        { label: 'Propósito narrativo', value: target.proposito },
        { label: 'Identificador do bloco', value: target.slug },
      ],
    });
  };

  const progressPct = ((currentBlockIndex + 1) / blocos.length) * 100;

  return (
    <div
      className={
        isPresentationMode
          ? 'flex flex-col min-h-[calc(100vh-30px)] bg-[#F3F5F7]'
          : 'mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8 py-5 lg:py-6'
      }
    >
      {/* Presentation Mode Top Bar (compact, projector-ready) */}
      {isPresentationMode && (
        <div className="flex items-center justify-between gap-4 border-b border-[#DDE2E8] bg-white px-6 py-3">
          <div className="flex items-center gap-4 min-w-0">
            <span className="font-display text-sm font-bold tracking-tight text-[#20252B] whitespace-nowrap">
              Mapeamento de Gerências AMS · WS6
            </span>
            <span className="hidden sm:inline text-[#CBD3DC]" aria-hidden="true">
              /
            </span>
            <span className="hidden sm:inline text-xs font-medium text-[#59636E] truncate">
              Bloco {String(bloco.ordem).padStart(2, '0')} de {String(blocos.length).padStart(2, '0')} · {SHORT_TITLES[bloco.ordem]}
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => openBlockEvidence(bloco)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8DFE6] bg-white px-3 py-1.5 text-xs font-medium text-[#20252B] transition-colors hover:bg-[#F3F5F7] whitespace-nowrap"
            >
              <FileSearch className="h-3.5 w-3.5 text-[#245A73]" aria-hidden="true" />
              <span>Evidências (E)</span>
            </button>
            <button
              type="button"
              onClick={onToggleFullscreen}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-[#D8DFE6] bg-white px-3 py-1.5 text-xs font-medium text-[#20252B] transition-colors hover:bg-[#F3F5F7] whitespace-nowrap"
            >
              {isFullscreen ? (
                <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{isFullscreen ? 'Janela' : 'Tela cheia'}</span>
            </button>
            <button
              type="button"
              onClick={onTogglePresentationMode}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#20252B] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#2F363E] whitespace-nowrap"
            >
              <span>Sair (Esc)</span>
            </button>
          </div>
        </div>
      )}

      {/* Progress Hairline */}
      <div className={isPresentationMode ? 'w-full h-1 bg-[#E2E7EC]' : 'mb-5'}>
        {!isPresentationMode && (
          <div className="flex flex-wrap items-center justify-between gap-3 mb-2.5">
            <div className="flex items-center gap-2.5 text-xs text-[#59636E]">
              <span className="font-semibold text-[#20252B]">
                Apresentação Executiva Guiada
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                Bloco {String(bloco.ordem).padStart(2, '0')} de {String(blocos.length).padStart(2, '0')}
              </span>
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <span className="hidden sm:inline">
                Use as setas ← → do teclado para navegar
              </span>
            </div>
            <div className="text-xs font-medium text-[#59636E] tabular-nums">
              {Math.round(progressPct)}% concluído
            </div>
          </div>
        )}
        <div
          className={
            isPresentationMode
              ? 'h-full bg-[#F28C28] transition-all duration-300'
              : 'h-1 w-full rounded-full bg-[#DFE5EB] overflow-hidden'
          }
          style={isPresentationMode ? { width: `${progressPct}%` } : undefined}
        >
          {!isPresentationMode && (
            <div
              className="h-full bg-[#F28C28] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          )}
        </div>
      </div>

      {/* Main Layout: Chapter Index + Active Slide Stage (Slide first on mobile) */}
      <div
        className={
          isPresentationMode
            ? 'flex-1 mx-auto w-full max-w-[1440px] px-6 lg:px-12 py-6 flex flex-col justify-between gap-6'
            : 'grid grid-cols-1 lg:grid-cols-12 gap-6 items-start'
        }
      >
        {/* Left Chapter Index Rail (Standard Guided Mode — placed below active slide on mobile) */}
        {!isPresentationMode && (
          <nav
            aria-label="Índice dos sete blocos da apresentação"
            className="order-2 lg:order-1 lg:col-span-3 bg-white border border-[#E2E7EC] rounded-xl p-4"
          >
            <p className="px-2.5 pb-2.5 text-xs font-semibold text-[#59636E] border-b border-[#EEF1F4]">
              Roteiro narrativo (7 blocos)
            </p>
            <ol className="mt-2 space-y-1">
              {blocos.map((item, idx) => {
                const active = idx === currentBlockIndex;
                return (
                  <li key={item.slug}>
                    <button
                      type="button"
                      onClick={() => onSelectBlock(idx)}
                      aria-current={active ? 'step' : undefined}
                      className={`w-full text-left flex items-start gap-3 rounded-lg px-2.5 py-2 transition-colors ${
                        active
                          ? 'bg-[#20252B] text-white'
                          : 'text-[#39414A] hover:bg-[#F3F5F7]'
                      }`}
                    >
                      <span
                        className={`font-mono text-xs font-semibold tabular-nums mt-0.5 ${
                          active ? 'text-[#F28C28]' : 'text-[#76818C]'
                        }`}
                      >
                        {String(item.ordem).padStart(2, '0')}
                      </span>
                      <span className="text-sm font-medium leading-snug">
                        {SHORT_TITLES[item.ordem] ?? item.apresentacao.titulo}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>

            {/* Quick Exploration Links */}
            <div className="mt-4 pt-4 border-t border-[#EEF1F4] px-2.5 space-y-1.5">
              <p className="text-xs font-semibold text-[#59636E]">
                Acesso direto à exploração
              </p>
              <button
                type="button"
                onClick={() => onNavigateToModule('mapa', currentBlockIndex)}
                className="w-full flex items-center justify-between text-xs font-medium text-[#245A73] hover:text-[#20252B] py-1.5 transition-colors"
              >
                <span>Mapa de Gerências e Processos</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigateToModule('praticas', currentBlockIndex)}
                className="w-full flex items-center justify-between text-xs font-medium text-[#245A73] hover:text-[#20252B] py-1.5 transition-colors"
              >
                <span>Boas Práticas e Oportunidades</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigateToModule('indicadores', currentBlockIndex)}
                className="w-full flex items-center justify-between text-xs font-medium text-[#245A73] hover:text-[#20252B] py-1.5 transition-colors"
              >
                <span>Régua de Indicadores</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </nav>
        )}

        {/* Active Slide Stage */}
        <article
          key={bloco.slug}
          className={`animate-slide-reveal bg-white border border-[#E2E7EC] rounded-xl overflow-hidden ${
            isPresentationMode
              ? 'w-full flex-1 flex flex-col'
              : 'order-1 lg:order-2 lg:col-span-9'
          }`}
        >
          <div
            className={`grid grid-cols-1 xl:grid-cols-12 ${
              isPresentationMode ? 'flex-1' : ''
            }`}
          >
            {/* Narrative Column */}
            <div className="xl:col-span-6 p-6 sm:p-7 lg:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                {/* Unboxed Metadata Kicker (Zero-Pill Rule) */}
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#59636E]">
                  <span className="font-mono font-semibold text-[#B35A08] tabular-nums">
                    {String(bloco.ordem).padStart(2, '0')} / {String(blocos.length).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{bloco.apresentacao.etiqueta_status}</span>
                </div>

                <h1
                  className={`font-display font-bold tracking-tight text-[#20252B] leading-[1.14] ${
                    isPresentationMode
                      ? 'text-3xl sm:text-4xl lg:text-[2.65rem]'
                      : 'text-2xl sm:text-[1.85rem] lg:text-[2.05rem]'
                  }`}
                >
                  {bloco.apresentacao.titulo}
                </h1>

                <p className="text-base font-medium text-[#245A73] leading-relaxed">
                  {bloco.apresentacao.subtitulo}
                </p>

                <p className="text-sm sm:text-[15px] text-[#454E58] leading-relaxed">
                  {bloco.apresentacao.resumo}
                </p>

                {/* Key Takeaways */}
                <div className="pt-3 space-y-2.5 border-t border-[#EEF1F4]">
                  {bloco.apresentacao.destaques.map((destaque, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <span className="font-mono text-xs font-semibold text-[#B35A08] mt-1 tabular-nums shrink-0">
                        0{index + 1}
                      </span>
                      <p className="text-sm text-[#20252B] leading-relaxed">
                        {destaque}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Slide Inline Action Row */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#EEF1F4]">
                <button
                  type="button"
                  onClick={() => openBlockEvidence(bloco)}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#245A73] hover:text-[#20252B] transition-colors py-1.5"
                >
                  <FileSearch className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Ver evidência e rastreabilidade</span>
                </button>

                {renderSlideShortcutButton(bloco.ordem, currentBlockIndex, onNavigateToModule)}
              </div>
            </div>

            {/* Right Visual Intelligence Panel */}
            <div className="xl:col-span-6 bg-[#F8FAFB] border-t xl:border-t-0 xl:border-l border-[#E6EBF0] p-6 sm:p-7 lg:p-8 flex flex-col justify-center">
              {renderBlockVisual({
                bloco,
                bundle,
                currentBlockIndex,
                selectedProcessId,
                setSelectedProcessId,
                selectedMethodStep,
                setSelectedMethodStep,
                onNavigateToModule,
              })}
            </div>
          </div>

          {/* Bottom Slide Controls */}
          <div className="border-t border-[#E6EBF0] bg-white px-6 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => onSelectBlock(Math.max(0, currentBlockIndex - 1))}
              disabled={currentBlockIndex === 0}
              className="inline-flex items-center gap-2 rounded-lg border border-[#D8DFE6] bg-white px-4 py-2 text-xs font-semibold text-[#20252B] transition-colors hover:bg-[#F3F5F7] disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Bloco anterior</span>
            </button>

            {/* Compact Step Dots */}
            <div className="flex items-center gap-1.5" aria-label="Selecionar bloco">
              {blocos.map((b, idx) => (
                <button
                  key={b.slug}
                  type="button"
                  onClick={() => onSelectBlock(idx)}
                  aria-label={`Ir para o bloco ${b.ordem}: ${SHORT_TITLES[b.ordem]}`}
                  aria-current={idx === currentBlockIndex ? 'step' : undefined}
                  className={`h-2 rounded-full transition-all ${
                    idx === currentBlockIndex
                      ? 'w-7 bg-[#F28C28]'
                      : 'w-2 bg-[#CBD3DC] hover:bg-[#8E99A5]'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() =>
                onSelectBlock(Math.min(blocos.length - 1, currentBlockIndex + 1))
              }
              disabled={currentBlockIndex === blocos.length - 1}
              className="inline-flex items-center gap-2 rounded-lg bg-[#20252B] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2F363E] disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
            >
              <span>Próximo bloco</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}

function renderSlideShortcutButton(
  ordem: number,
  currentBlockIndex: number,
  onNavigateToModule: (moduleId: ModuleId, fromBlock: number) => void
) {
  const mapping: Record<number, { label: string; target: ModuleId }> = {
    1: { label: 'Explorar mapa da rede', target: 'mapa' },
    2: { label: 'Abrir biblioteca de evidências', target: 'evidencias' },
    3: { label: 'Inspecionar mapa da GA', target: 'mapa' },
    4: { label: 'Ver painel de boas práticas', target: 'praticas' },
    5: { label: 'Abrir demonstrações conceituais', target: 'conceitos' },
    6: { label: 'Explorar régua de indicadores', target: 'indicadores' },
    7: { label: 'Explorar mapa interativo', target: 'mapa' },
  };
  const cfg = mapping[ordem];
  if (!cfg) return null;

  return (
    <button
      type="button"
      onClick={() => onNavigateToModule(cfg.target, currentBlockIndex)}
      className="inline-flex items-center gap-1.5 rounded-lg border border-[#20252B] bg-white px-3.5 py-2 text-xs font-semibold text-[#20252B] transition-colors hover:bg-[#20252B] hover:text-white whitespace-nowrap"
    >
      <span>{cfg.label}</span>
      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
    </button>
  );
}

interface BlockVisualProps {
  bloco: BlocoApresentacao;
  bundle: WS6Bundle;
  currentBlockIndex: number;
  selectedProcessId: string;
  setSelectedProcessId: (id: string) => void;
  selectedMethodStep: number;
  setSelectedMethodStep: (step: number) => void;
  onNavigateToModule: (moduleId: ModuleId, fromBlock: number) => void;
}

function renderBlockVisual({
  bloco,
  bundle,
  currentBlockIndex,
  selectedProcessId,
  setSelectedProcessId,
  selectedMethodStep,
  setSelectedMethodStep,
  onNavigateToModule,
}: BlockVisualProps) {
  /* BLOCO 1: Ecossistema das 13 Gerências AMS (Ordered: Focus -> Comparative P2 -> Ecosystem) */
  if (bloco.ordem === 1) {
    const gerencias = bundle.mapa.nos_gerencias;
    const focusNode = gerencias.find((g) => g.tipo_no === 'gerencia_foco');
    const p2Nodes = gerencias.filter((g) => g.tipo_no === 'gerencia_comparativa_p2');
    const ecoNodes = gerencias.filter((g) => g.tipo_no === 'gerencia_ecossistema');

    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-xs font-semibold text-[#245A73]">
              Visão do ecossistema mapeado
            </p>
            <h2 className="text-base font-bold text-[#20252B] mt-0.5">
              13 gerências interconectadas na ArcelorMittal Sistemas
            </h2>
          </div>
          <span className="font-mono text-xl font-bold text-[#20252B] tabular-nums">
            {gerencias.length}
          </span>
        </div>

        {/* Focal Case Study */}
        {focusNode && (
          <div className="rounded-lg border border-[#F28C28] bg-[#20252B] px-3.5 py-2.5 text-white flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold leading-snug">
              {focusNode.apresentacao.nome}
            </span>
            <span className="text-[11px] font-semibold text-[#F28C28] whitespace-nowrap">
              Estudo de caso prioritário
            </span>
          </div>
        )}

        {/* Comparative P2 Group (3) */}
        <div className="space-y-1.5">
          <p className="text-[11px] font-semibold text-[#245A73]">
            Gerências com contexto comparativo (3)
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {p2Nodes.map((g) => (
              <div
                key={g.id}
                className="rounded-lg border border-[#C8DAE3] bg-white px-2.5 py-2"
              >
                <p className="text-[11px] font-semibold text-[#20252B] leading-snug">
                  {g.apresentacao.nome}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Ecosystem AMS Group (9) */}
        <div className="space-y-1.5">
          <p className="text-[11px] font-semibold text-[#59636E]">
            Demais gerências do ecossistema AMS (9)
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {ecoNodes.map((g) => (
              <div
                key={g.id}
                className="rounded-lg border border-[#E4E8ED] bg-white px-2.5 py-1.5 text-[11px] font-medium text-[#454E58] leading-snug"
              >
                {g.apresentacao.nome}
              </div>
            ))}
          </div>
        </div>

        <p className="text-xs text-[#59636E] leading-relaxed">
          O estudo de caso da GA Atendimento ilustra como fluxos, ativos e oportunidades aparecem quando o conhecimento das gerências ganha visibilidade estruturada.
        </p>
      </div>
    );
  }

  /* BLOCO 2: Ciclo WS6 & Separação Epistêmica */
  if (bloco.ordem === 2) {
    const steps = [
      {
        title: '1. Pré-entrevista (~15 min)',
        desc: 'Levantamento enxuto dos processos principais, entradas, saídas, repositórios e estimativas iniciais da gerência.',
        tag: 'Coleta leve',
      },
      {
        title: '2. Entrevista estruturada (60 min)',
        desc: 'Aprofundamento do fluxo real entre áreas, boas práticas operantes e pontos de atenção na passagem de informações.',
        tag: 'Escuta ativa',
      },
      {
        title: '3. Validação assistida com a área',
        desc: 'Revisão conjunta do inventário, definição de escopo e separação transparente entre declaração, estimativa e confirmação.',
        tag: 'Rigor executivo',
      },
    ];
    return (
      <div className="space-y-6">
        <div>
          <p className="text-xs font-semibold text-[#245A73]">
            Ciclo operacional do mapeamento
          </p>
          <h2 className="text-base font-bold text-[#20252B] mt-0.5">
            Três etapas enxutas com separação clara de evidências
          </h2>
        </div>

        <div className="space-y-2.5">
          {steps.map((step, idx) => {
            const active = idx === selectedMethodStep;
            return (
              <button
                key={step.title}
                type="button"
                onClick={() => setSelectedMethodStep(idx)}
                className={`w-full text-left rounded-lg border p-4 transition-all ${
                  active
                    ? 'border-[#20252B] bg-[#20252B] text-white'
                    : 'border-[#E2E7EC] bg-white text-[#20252B] hover:border-[#B9C4CF]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold">{step.title}</span>
                  <span
                    className={`text-xs font-medium ${
                      active ? 'text-[#F28C28]' : 'text-[#59636E]'
                    }`}
                  >
                    {step.tag}
                  </span>
                </div>
                <p
                  className={`mt-1.5 text-xs leading-relaxed ${
                    active ? 'text-[#D6DCE2]' : 'text-[#59636E]'
                  }`}
                >
                  {step.desc}
                </p>
              </button>
            );
          })}
        </div>

        <div className="rounded-lg border border-[#E2E7EC] bg-white p-4 space-y-2">
          <p className="text-xs font-semibold text-[#20252B]">
            Proteção à decisão executiva
          </p>
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="border-t-2 border-[#245A73] pt-2">
              <p className="font-semibold text-[#20252B]">Declarado</p>
              <p className="text-[#59636E] mt-0.5">Informado pela área</p>
            </div>
            <div className="border-t-2 border-[#F28C28] pt-2">
              <p className="font-semibold text-[#20252B]">Estimativa</p>
              <p className="text-[#59636E] mt-0.5">Ainda não medido</p>
            </div>
            <div className="border-t-2 border-[#3D8B70] pt-2">
              <p className="font-semibold text-[#20252B]">Validado</p>
              <p className="text-[#59636E] mt-0.5">Confirmado com evidência</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* BLOCO 3: Estudo de Caso — 4 Processos da GA Atendimento */
  if (bloco.ordem === 3) {
    const processos = bundle.mapa.nos_processos_ga;
    const activeProc =
      processos.find((p) => p.id === selectedProcessId) ?? processos[0];

    return (
      <div className="space-y-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-[#B35A08]">
              Hub consolidador transversal · Equipe declarada: 8 pessoas
            </p>
            <h2 className="text-base font-bold text-[#20252B] mt-0.5">
              Os 4 processos mapeados na GA Atendimento
            </h2>
          </div>
          <Network className="h-5 w-5 text-[#245A73] shrink-0" aria-hidden="true" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {processos.map((proc) => {
            const isSelected = proc.id === activeProc.id;
            return (
              <button
                key={proc.id}
                type="button"
                onClick={() => setSelectedProcessId(proc.id)}
                className={`text-left rounded-lg border p-3.5 transition-all ${
                  isSelected
                    ? 'border-[#20252B] bg-[#20252B] text-white'
                    : 'border-[#E2E7EC] bg-white text-[#20252B] hover:border-[#B9C4CF]'
                }`}
              >
                <p className="text-xs font-bold leading-snug">
                  {proc.apresentacao.nome}
                </p>
                <div
                  className={`mt-2 text-[11px] flex items-center gap-1.5 ${
                    isSelected ? 'text-[#D6DCE2]' : 'text-[#59636E]'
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

        {activeProc && (
          <div className="rounded-lg border border-[#E2E7EC] bg-white p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-bold text-[#20252B]">
                {activeProc.apresentacao.nome}
              </span>
              <span className="text-[#B35A08] font-medium">
                {activeProc.apresentacao.etiqueta_status}
              </span>
            </div>
            <p className="text-xs text-[#454E58] leading-relaxed">
              {activeProc.apresentacao.o_que_faz}
            </p>
            <div className="pt-2 border-t border-[#EEF1F4] text-xs text-[#59636E]">
              <strong className="font-semibold text-[#20252B]">Entrega declarada: </strong>
              {activeProc.apresentacao.saidas}
            </div>
          </div>
        )}

        <p className="text-xs text-[#59636E]">
          Fronteira preservada: contratos e portfólio (SAP Flow 360) figuram exclusivamente como interface mapeada, fora de intervenção do WS6.
        </p>
      </div>
    );
  }

  /* BLOCO 4: Ativos Existentes Primeiro + Pontos que a Validação Fecha */
  if (bloco.ordem === 4) {
    const ativos = bundle.painel.ativos_conhecimento_existentes_ga;
    const pontosValidacao = [
      '0 de 7 indicadores medidos hoje (todos em estimativa declarada)',
      '3 processos com ponto de atenção na passagem ainda sem descrição detalhada',
      'Definição conjunta do fluxo e dos papéis do Book IGSLA entre áreas',
    ];
    return (
      <div className="space-y-5">
        {/* Existing Assets First (DEC-29) */}
        <div className="rounded-lg border border-[#CFE3DC] bg-white p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-bold text-[#2A6651]">
              Ativos maduros já existentes na GA
            </h2>
            <CheckCircle2 className="h-4 w-4 text-[#3D8B70] shrink-0" aria-hidden="true" />
          </div>
          <ul className="space-y-2.5">
            {ativos.map((ativo) => (
              <li
                key={ativo.titulo}
                className="flex items-start gap-2.5 text-xs text-[#20252B] leading-relaxed"
              >
                <span className="font-mono text-[#3D8B70] font-semibold mt-0.5">+</span>
                <span>{ativo.titulo}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Validation Closing Points (DEC-21 constructive framing) */}
        <div className="rounded-lg border border-[#E2E7EC] bg-white p-5 space-y-3">
          <h3 className="text-sm font-bold text-[#20252B]">
            Onde a validação conjunta fecha o diagnóstico
          </h3>
          <ul className="space-y-2">
            {pontosValidacao.map((ponto, i) => (
              <li
                key={i}
                className="flex items-start gap-2.5 text-xs text-[#454E58] leading-relaxed"
              >
                <span className="font-mono text-[#B35A08] font-semibold tabular-nums">
                  0{i + 1}
                </span>
                <span>{ponto}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  /* BLOCO 5: 3 Frentes de Oportunidade & Replicação */
  if (bloco.ordem === 5) {
    const axes = getOpportunityAxes(bundle.painel.oportunidades);
    const counts = axes.map((axis) => ({
      axis,
      count: bundle.painel.oportunidades.filter((o) => o.apresentacao.eixo === axis).length,
    }));
    const visiblePracticesCount = getVisibleBoasPraticas(
      bundle.painel.boas_praticas
    ).length;

    return (
      <div className="space-y-5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-xs font-semibold text-[#245A73]">
              Propostas preliminares em análise · Sem imposição de software
            </p>
            <h2 className="text-base font-bold text-[#20252B] mt-0.5">
              Distribuição das {bundle.painel.oportunidades.length} oportunidades mapeadas
            </h2>
          </div>
          <Layers className="h-5 w-5 text-[#245A73] shrink-0" aria-hidden="true" />
        </div>

        <div className="space-y-2.5">
          {counts.map((item) => {
            const pct = Math.round(
              (item.count / bundle.painel.oportunidades.length) * 100
            );
            return (
              <div
                key={item.axis}
                className="rounded-lg border border-[#E2E7EC] bg-white p-4 space-y-2"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-[#20252B]">{item.axis}</span>
                  <span className="font-mono font-semibold text-[#245A73] tabular-nums">
                    {item.count} {item.count === 1 ? 'iniciativa' : 'iniciativas'}
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-[#EEF1F4] overflow-hidden">
                  <div
                    className="h-full bg-[#245A73] rounded-full"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-3 rounded-lg border border-[#E2E7EC] bg-white px-4 py-3 text-xs">
          <span className="text-[#454E58]">
            Baseadas em <strong className="text-[#20252B]">{visiblePracticesCount} boas práticas</strong> declaradas e{' '}
            <strong className="text-[#20252B]">{bundle.mapa.oportunidades_transversais.length} frentes transversais</strong>.
          </span>
          <button
            type="button"
            onClick={() => onNavigateToModule('praticas', currentBlockIndex)}
            className="font-semibold text-[#B35A08] hover:text-[#20252B] whitespace-nowrap"
          >
            Explorar →
          </button>
        </div>
      </div>
    );
  }

  /* BLOCO 6: Régua de Indicadores & Estrutura Sem Quantificação Prematura */
  if (bloco.ordem === 6) {
    const { placar_ga, estrutura_beneficios_sem_quantificacao } = bundle.regua;
    return (
      <div className="space-y-5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-xs font-semibold text-[#B35A08]">
              Transparência metodológica · Sem simulador de ROI
            </p>
            <h2 className="text-base font-bold text-[#20252B] mt-0.5">
              Retrato real da linha de base na GA Atendimento
            </h2>
          </div>
          <Gauge className="h-5 w-5 text-[#B35A08] shrink-0" aria-hidden="true" />
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-lg border border-[#E2E7EC] bg-white p-4">
            <p className="text-[11px] font-medium text-[#59636E]">Medidos</p>
            <p className="mt-1 font-mono text-2xl font-bold text-[#20252B] tabular-nums">
              {placar_ga.medidos}
            </p>
            <p className="text-[11px] text-[#59636E] mt-0.5">de {placar_ga.total_indicadores}</p>
          </div>
          <div className="rounded-lg border border-[#F28C28]/50 bg-white p-4">
            <p className="text-[11px] font-medium text-[#B35A08]">Estimados</p>
            <p className="mt-1 font-mono text-2xl font-bold text-[#B35A08] tabular-nums">
              {placar_ga.estimados}
            </p>
            <p className="text-[11px] text-[#59636E] mt-0.5">não medidos</p>
          </div>
          <div className="rounded-lg border border-[#E2E7EC] bg-white p-4">
            <p className="text-[11px] font-medium text-[#59636E]">Sem doc. ref.</p>
            <p className="mt-1 font-mono text-2xl font-bold text-[#245A73] tabular-nums">
              {placar_ga.pendentes_documento_referencia}
            </p>
            <p className="text-[11px] text-[#59636E] mt-0.5">a especificar</p>
          </div>
        </div>

        <div className="rounded-lg border border-[#E2E7EC] bg-white p-4 space-y-2.5">
          <p className="text-xs font-semibold text-[#20252B]">
            5 frentes prontas para medição futura (estado atual: Sem medição)
          </p>
          <ul className="divide-y divide-[#EEF1F4]">
            {estrutura_beneficios_sem_quantificacao.map((item) => (
              <li
                key={item.beneficio}
                className="py-2 first:pt-0 last:pb-0 flex items-center justify-between gap-3 text-xs"
              >
                <span className="text-[#20252B] font-medium">{item.beneficio}</span>
                <span className="text-[#59636E] whitespace-nowrap shrink-0">
                  {item.estado_atual}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  /* BLOCO 7: Convite às Lideranças & Próximos Passos */
  return (
    <div className="space-y-5">
      <div>
        <p className="text-xs font-semibold text-[#245A73]">
          Participação enxuta e retorno direto por área
        </p>
        <h2 className="text-base font-bold text-[#20252B] mt-0.5">
          Dois caminhos imediatos de engajamento
        </h2>
      </div>

      <div className="space-y-3">
        <div className="rounded-lg border border-[#20252B] bg-[#20252B] text-white p-5 space-y-2">
          <p className="text-xs font-semibold text-[#F28C28]">
            GA Atendimento (estudo de caso)
          </p>
          <p className="text-sm font-bold">
            Sessão curta de fechamento da validação
          </p>
          <p className="text-xs text-[#D6DCE2] leading-relaxed">
            Confirmar inventário e escopo, detalhar os 3 pontos de passagem entre áreas e compartilhar amostras dos books e dashboards citados.
          </p>
        </div>

        <div className="rounded-lg border border-[#E2E7EC] bg-white p-5 space-y-2">
          <p className="text-xs font-semibold text-[#245A73]">
            Demais gerências da AMS
          </p>
          <p className="text-sm font-bold text-[#20252B]">
            Ciclo completo de ~1h30 + guardião com substituto
          </p>
          <p className="text-xs text-[#454E58] leading-relaxed">
            Pré-entrevista (~15 min), entrevista estruturada (60 min) e validação assistida para dar visibilidade às dependências e multiplicar boas práticas.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5 pt-1">
        <button
          type="button"
          onClick={() => onNavigateToModule('conceitos', currentBlockIndex)}
          className="flex items-center justify-center gap-2 rounded-lg border border-[#D8DFE6] bg-white px-3 py-2.5 text-xs font-semibold text-[#20252B] hover:bg-[#F3F5F7] transition-colors"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#B35A08]" aria-hidden="true" />
          <span>Ver conceitos</span>
        </button>
        <button
          type="button"
          onClick={() => onNavigateToModule('evidencias', currentBlockIndex)}
          className="flex items-center justify-center gap-2 rounded-lg border border-[#D8DFE6] bg-white px-3 py-2.5 text-xs font-semibold text-[#20252B] hover:bg-[#F3F5F7] transition-colors"
        >
          <Compass className="h-3.5 w-3.5 text-[#245A73]" aria-hidden="true" />
          <span>Ver evidências</span>
        </button>
      </div>
    </div>
  );
}
