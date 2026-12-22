import { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  Menu,
  Presentation,
  RotateCcw,
  X,
} from 'lucide-react';
import { DemosModule } from './components/DemosModule';
import { EvidenceDrawer } from './components/EvidenceDrawer';
import { EvidenceLibraryModule } from './components/EvidenceLibraryModule';
import { IndicatorsModule } from './components/IndicatorsModule';
import { MapModule } from './components/MapModule';
import { PracticesModule } from './components/PracticesModule';
import { PresentationModule } from './components/PresentationModule';
import type { EvidenceDrawerPayload, ModuleId, WS6Bundle } from './types/ws6';
import { loadWS6Bundle } from './utils/dataLoader';

const NAV_ITEMS: Array<{ id: ModuleId; label: string; shortcut: string }> = [
  { id: 'apresentacao', label: 'Apresentação', shortcut: '1' },
  { id: 'mapa', label: 'Mapa', shortcut: '2' },
  { id: 'praticas', label: 'Práticas', shortcut: '3' },
  { id: 'indicadores', label: 'Indicadores', shortcut: '4' },
  { id: 'conceitos', label: 'Conceitos', shortcut: '5' },
  { id: 'evidencias', label: 'Evidências', shortcut: '6' },
];

const FALLBACK_SEAL =
  'PROTÓTIPO INTERNO DEMONSTRATIVO · DADOS PRELIMINARES EM VALIDAÇÃO · NÃO AUTORIZADO PARA PUBLICAÇÃO EXECUTIVA';

export default function App() {
  const [bundle, setBundle] = useState<WS6Bundle | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [activeModule, setActiveModule] = useState<ModuleId>('apresentacao');
  const [currentBlockIndex, setCurrentBlockIndex] = useState<number>(0);
  const [returnBlockIndex, setReturnBlockIndex] = useState<number | null>(null);
  const [isPresentationMode, setIsPresentationMode] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [mobileNavOpen, setMobileNavOpen] = useState<boolean>(false);
  const [drawerPayload, setDrawerPayload] =
    useState<EvidenceDrawerPayload | null>(null);
  const [focusedEvidenceIds, setFocusedEvidenceIds] = useState<string[]>([]);

  const fetchData = useCallback(async () => {
    setLoadError(null);
    try {
      const loaded = await loadWS6Bundle();
      setBundle(loaded);
    } catch (err) {
      setLoadError(
        err instanceof Error
          ? err.message
          : 'Não foi possível carregar os arquivos de dados locais.'
      );
    }
  }, []);

  useEffect(() => {
    void fetchData();
  }, [fetchData]);

  /* Sync fullscreen state if user exits native fullscreen via browser Esc */
  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () =>
      document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      /* Graceful fallback inside sandboxed iframes */
    }
  }, []);

  const togglePresentationMode = useCallback(() => {
    setIsPresentationMode((prev) => {
      const next = !prev;
      if (next) {
        setActiveModule('apresentacao');
        setReturnBlockIndex(null);
        setMobileNavOpen(false);
      } else if (document.fullscreenElement) {
        void document.exitFullscreen().catch(() => undefined);
      }
      return next;
    });
  }, []);

  const navigateFromSlide = useCallback(
    (moduleId: ModuleId, fromBlock: number) => {
      setIsPresentationMode(false);
      if (document.fullscreenElement) {
        void document.exitFullscreen().catch(() => undefined);
      }
      setReturnBlockIndex(fromBlock);
      setActiveModule(moduleId);
      setMobileNavOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const switchModule = useCallback((moduleId: ModuleId) => {
    setIsPresentationMode(false);
    if (moduleId === 'apresentacao') {
      setReturnBlockIndex(null);
    }
    setActiveModule(moduleId);
    setMobileNavOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openCurrentBlockEvidence = useCallback(() => {
    if (!bundle) return;
    if (drawerPayload) {
      setDrawerPayload(null);
      return;
    }
    const bloco = bundle.apresentacao.blocos[currentBlockIndex];
    if (!bloco) return;
    setDrawerPayload({
      title: `Bloco ${String(bloco.ordem).padStart(2, '0')} — ${bloco.apresentacao.titulo}`,
      subtitle: bloco.apresentacao.subtitulo,
      idsEvidencia: bloco.camada_evidencias.ids_evidencia,
      fontes: bloco.camada_evidencias.fontes,
      tipoEvidencia: bloco.camada_evidencias.tipo_evidencia,
      statusValidacao: bloco.camada_evidencias.status_validacao,
      regraEditorial: bloco.camada_evidencias.regra_editorial,
      ressalvas: bloco.camada_evidencias.ressalvas,
      camposTecnicos: [
        { label: 'Propósito narrativo', value: bloco.proposito },
        { label: 'Identificador do bloco', value: bloco.slug },
      ],
    });
  }, [bundle, currentBlockIndex, drawerPayload]);

  /* Keyboard shortcuts per INSTRUCOES_DE_CRIACAO.md */
  useEffect(() => {
    if (!bundle) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isFormInput =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if (isFormInput) return;

      if (event.key === 'Escape') {
        if (drawerPayload) {
          setDrawerPayload(null);
          return;
        }
        if (mobileNavOpen) {
          setMobileNavOpen(false);
          return;
        }
        if (isPresentationMode) {
          setIsPresentationMode(false);
          return;
        }
      }

      if (drawerPayload) return;

      if (activeModule === 'apresentacao') {
        if (event.key === 'ArrowRight') {
          event.preventDefault();
          setCurrentBlockIndex((i) =>
            Math.min(bundle.apresentacao.blocos.length - 1, i + 1)
          );
          return;
        }
        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          setCurrentBlockIndex((i) => Math.max(0, i - 1));
          return;
        }
      }

      if (event.key === 'e' || event.key === 'E') {
        event.preventDefault();
        openCurrentBlockEvidence();
        return;
      }

      if (event.key === 'p' || event.key === 'P' || event.key === 'f' || event.key === 'F') {
        event.preventDefault();
        togglePresentationMode();
        return;
      }

      const digitIndex = Number(event.key) - 1;
      if (digitIndex >= 0 && digitIndex < NAV_ITEMS.length && !event.metaKey && !event.ctrlKey && !event.altKey) {
        event.preventDefault();
        switchModule(NAV_ITEMS[digitIndex].id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    activeModule,
    bundle,
    drawerPayload,
    isPresentationMode,
    mobileNavOpen,
    openCurrentBlockEvidence,
    switchModule,
    togglePresentationMode,
  ]);

  const sealText = bundle?.apresentacao.meta.selo_obrigatorio_ui ?? FALLBACK_SEAL;

  return (
    <div className="min-h-screen flex flex-col bg-[#F3F5F7] text-[#20252B]">
      {/* Unified Sticky Top Shell: Permanent Prototype Seal (DEC-30) + 3-Zone Top Bar */}
      <div className="sticky top-0 z-40">
        <div
          role="status"
          aria-label="Selo permanente de protótipo interno"
          className="bg-[#20252B] text-[#E6EBF0] border-b border-white/10 px-3 sm:px-4 py-1.5 text-center"
        >
          <p className="text-[9.5px] sm:text-[11px] font-medium tracking-[0.03em] leading-snug">
            {sealText}
          </p>
        </div>

        {/* Primary 3-Zone Top Bar (Hidden in Distraction-Free Presentation Mode) */}
        {!isPresentationMode && (
          <header className="bg-white/95 backdrop-blur-xs border-b border-[#DCE2E8]">
            <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-8">
            {/* Zone 1: Single-line Brand Wordmark */}
            <button
              type="button"
              onClick={() => {
                setCurrentBlockIndex(0);
                switchModule('apresentacao');
              }}
              className="font-display text-base font-extrabold tracking-tight text-[#20252B] whitespace-nowrap shrink-0 hover:text-[#245A73] transition-colors"
            >
              Mapeamento AMS
            </button>

            {/* Zone 2: Concise Single-Line Module Links */}
            <nav
              aria-label="Navegação principal dos módulos"
              className="hidden lg:flex items-center gap-6"
            >
              {NAV_ITEMS.map((item) => {
                const active = activeModule === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => switchModule(item.id)}
                    aria-current={active ? 'page' : undefined}
                    className={`relative py-4 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'text-[#20252B]'
                        : 'text-[#59636E] hover:text-[#20252B]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-0.5 bg-[#F28C28]"
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Zone 3: Single Primary Action (+ Mobile Menu Button on small screens) */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={togglePresentationMode}
                disabled={!bundle}
                className="inline-flex items-center gap-2 rounded-lg bg-[#20252B] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2F363E] disabled:opacity-50 whitespace-nowrap shrink-0"
              >
                <Presentation className="h-3.5 w-3.5 text-[#F28C28]" aria-hidden="true" />
                <span className="hidden sm:inline">Modo Apresentação</span>
                <span className="sm:hidden">Apresentar</span>
              </button>

              <button
                type="button"
                onClick={() => setMobileNavOpen((o) => !o)}
                aria-label={mobileNavOpen ? 'Fechar menu de módulos' : 'Abrir menu de módulos'}
                aria-expanded={mobileNavOpen}
                className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#D8DFE6] bg-white text-[#20252B]"
              >
                {mobileNavOpen ? (
                  <X className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Menu className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Responsive Mobile Module Menu */}
          {mobileNavOpen && (
            <nav
              aria-label="Menu móvel de módulos"
              className="lg:hidden border-t border-[#E6EBF0] bg-white px-4 py-3 grid grid-cols-2 gap-2"
            >
              {NAV_ITEMS.map((item) => {
                const active = activeModule === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => switchModule(item.id)}
                    aria-current={active ? 'page' : undefined}
                    className={`rounded-lg px-3 py-2.5 text-left text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-[#20252B] text-white'
                        : 'bg-[#F3F5F7] text-[#20252B] hover:bg-[#E6EBF0]'
                    }`}
                  >
                    {item.shortcut}. {item.label}
                  </button>
                );
              })}
            </nav>
          )}
          </header>
        )}
      </div>

      {/* Contextual Return-to-Presentation Strip (when exploring freely from a slide) */}
      {!isPresentationMode &&
        activeModule !== 'apresentacao' &&
        returnBlockIndex !== null &&
        bundle && (
          <div className="bg-[#EEF3F6] border-b border-[#D4E0E8]">
            <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-4">
              <p className="text-xs text-[#245A73] truncate">
                Exploração livre aberta a partir do{' '}
                <strong className="font-semibold">
                  Bloco {String(returnBlockIndex + 1).padStart(2, '0')}
                </strong>{' '}
                da apresentação guiada.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCurrentBlockIndex(returnBlockIndex);
                  setReturnBlockIndex(null);
                  setActiveModule('apresentacao');
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#20252B] hover:text-[#B35A08] whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Retornar ao Bloco {String(returnBlockIndex + 1).padStart(2, '0')}</span>
              </button>
            </div>
          </div>
        )}

      {/* Main Content Area */}
      <main className="flex-1">
        {loadError ? (
          <div className="mx-auto max-w-xl px-6 py-20 text-center space-y-4">
            <h1 className="font-display text-xl font-bold text-[#20252B]">
              Falha ao carregar os dados locais do projeto
            </h1>
            <p className="text-sm text-[#59636E] leading-relaxed">{loadError}</p>
            <button
              type="button"
              onClick={() => void fetchData()}
              className="inline-flex items-center gap-2 rounded-lg bg-[#20252B] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#2F363E]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Tentar novamente</span>
            </button>
          </div>
        ) : !bundle ? (
          <div
            className="mx-auto max-w-[1400px] px-6 py-16 space-y-6"
            aria-busy="true"
            aria-label="Carregando dados do protótipo interno"
          >
            <div className="h-6 w-64 rounded bg-[#E2E7EC] animate-pulse" />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-3 h-96 rounded-xl bg-white border border-[#E2E7EC] animate-pulse" />
              <div className="lg:col-span-9 h-96 rounded-xl bg-white border border-[#E2E7EC] animate-pulse" />
            </div>
          </div>
        ) : (
          <>
            {activeModule === 'apresentacao' && (
              <PresentationModule
                bundle={bundle}
                currentBlockIndex={currentBlockIndex}
                isPresentationMode={isPresentationMode}
                isFullscreen={isFullscreen}
                onSelectBlock={setCurrentBlockIndex}
                onNavigateToModule={navigateFromSlide}
                onOpenEvidence={setDrawerPayload}
                onTogglePresentationMode={togglePresentationMode}
                onToggleFullscreen={() => void toggleFullscreen()}
              />
            )}

            {activeModule === 'mapa' && (
              <MapModule bundle={bundle} onOpenEvidence={setDrawerPayload} />
            )}

            {activeModule === 'praticas' && (
              <PracticesModule
                bundle={bundle}
                onOpenEvidence={setDrawerPayload}
              />
            )}

            {activeModule === 'indicadores' && (
              <IndicatorsModule
                bundle={bundle}
                onOpenEvidence={setDrawerPayload}
              />
            )}

            {activeModule === 'conceitos' && (
              <DemosModule bundle={bundle} onOpenEvidence={setDrawerPayload} />
            )}

            {activeModule === 'evidencias' && (
              <EvidenceLibraryModule
                bundle={bundle}
                focusedIds={focusedEvidenceIds}
                onClearFocusedIds={() => setFocusedEvidenceIds([])}
              />
            )}
          </>
        )}
      </main>

      {/* Quiet Editorial Footer (Hidden in Fullscreen Presentation Mode) */}
      {!isPresentationMode && bundle && (
        <footer className="mt-8 border-t border-[#DCE2E8] bg-white">
          <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#59636E]">
            <p>
              Projeto WS6 (Knowledge &amp; Documentation) · ArcelorMittal Sistemas · Estudo de caso: GA Atendimento
            </p>
            <p className="hidden md:block">
              Atalhos: ← → blocos · 1–6 módulos · P apresentação · E evidências · Esc sair
            </p>
          </div>
        </footer>
      )}

      {/* On-Demand Evidence & Traceability Drawer */}
      {bundle && (
        <EvidenceDrawer
          payload={drawerPayload}
          allEvidencias={bundle.biblioteca.evidencias}
          onClose={() => setDrawerPayload(null)}
          onOpenInLibrary={(ids) => {
            setFocusedEvidenceIds(ids);
            setIsPresentationMode(false);
            setActiveModule('evidencias');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}
    </div>
  );
}
