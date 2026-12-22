import { useEffect } from 'react';
import { ArrowUpRight, FileSearch, ShieldCheck, X } from 'lucide-react';
import type { EvidenceDrawerPayload, EvidenciaItem } from '../types/ws6';
import { resolveEvidenciasByIds } from '../utils/dataFilters';

interface EvidenceDrawerProps {
  payload: EvidenceDrawerPayload | null;
  allEvidencias: EvidenciaItem[];
  onClose: () => void;
  onOpenInLibrary: (ids: string[]) => void;
}

export function EvidenceDrawer({
  payload,
  allEvidencias,
  onClose,
  onOpenInLibrary,
}: EvidenceDrawerProps) {
  useEffect(() => {
    if (!payload) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey, true);
    return () => window.removeEventListener('keydown', handleKey, true);
  }, [payload, onClose]);

  if (!payload) return null;

  const resolvedRecords = resolveEvidenciasByIds(
    allEvidencias,
    payload.idsEvidencia ?? []
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#20252B]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={`Evidências e rastreabilidade: ${payload.title}`}
      onClick={onClose}
    >
      <aside
        className="relative flex h-full w-full max-w-xl flex-col bg-white text-[#20252B] shadow-2xl border-l border-[#DDE2E8]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E4E8ED] px-6 py-5 bg-[#F8FAFB]">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs font-medium text-[#59636E]">
              <FileSearch className="h-3.5 w-3.5 text-[#245A73] shrink-0" aria-hidden="true" />
              <span>Camada técnica de evidências e rastreabilidade</span>
            </div>
            <h2 className="mt-1.5 text-lg font-bold tracking-tight text-[#20252B]">
              {payload.title}
            </h2>
            {payload.subtitle && (
              <p className="mt-1 text-xs text-[#59636E] leading-relaxed">
                {payload.subtitle}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar camada de evidências"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#D8DFE6] bg-white text-[#59636E] transition-colors hover:bg-[#F3F5F7] hover:text-[#20252B]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Technical Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          {/* Technical Governance Grid */}
          {(payload.tipoEvidencia ||
            payload.statusValidacao ||
            (payload.fontes && payload.fontes.length > 0)) && (
            <section aria-label="Metadados de rastreabilidade">
              <h3 className="text-xs font-semibold text-[#59636E] mb-3">
                Classificação técnica na Base Mestra
              </h3>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#E4E8ED] border border-[#E4E8ED] rounded-lg overflow-hidden">
                {payload.tipoEvidencia && (
                  <div className="bg-white p-3.5">
                    <dt className="text-[11px] font-medium text-[#59636E]">
                      Tipo de evidência
                    </dt>
                    <dd className="mt-1 font-mono text-sm font-semibold text-[#20252B] tabular-nums">
                      {payload.tipoEvidencia}
                    </dd>
                  </div>
                )}
                {payload.statusValidacao && (
                  <div className="bg-white p-3.5">
                    <dt className="text-[11px] font-medium text-[#59636E]">
                      Status de validação
                    </dt>
                    <dd className="mt-1 font-mono text-sm font-semibold text-[#B35A08] tabular-nums">
                      {payload.statusValidacao}
                    </dd>
                  </div>
                )}
                {payload.fontes && payload.fontes.length > 0 && (
                  <div className="bg-white p-3.5 sm:col-span-2">
                    <dt className="text-[11px] font-medium text-[#59636E]">
                      Fontes referenciadas
                    </dt>
                    <dd className="mt-1 font-mono text-xs text-[#20252B] leading-relaxed">
                      {payload.fontes.join(' · ')}
                    </dd>
                  </div>
                )}
              </dl>
            </section>
          )}

          {/* Extra Technical Fields */}
          {payload.camposTecnicos && payload.camposTecnicos.length > 0 && (
            <section aria-label="Campos técnicos adicionais">
              <h3 className="text-xs font-semibold text-[#59636E] mb-3">
                Detalhamento técnico registrado
              </h3>
              <dl className="divide-y divide-[#E9EDF1] border border-[#E4E8ED] rounded-lg bg-white">
                {payload.camposTecnicos.map((field) => (
                  <div key={field.label} className="px-4 py-3">
                    <dt className="text-[11px] font-medium text-[#59636E]">
                      {field.label}
                    </dt>
                    <dd className="mt-1 text-sm text-[#20252B] leading-relaxed font-mono">
                      {field.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {/* Ressalvas & Editorial Rule */}
          {((payload.ressalvas && payload.ressalvas.length > 0) ||
            payload.regraEditorial) && (
            <section
              aria-label="Ressalvas e diretrizes editoriais"
              className="rounded-lg border border-[#E7D8C5] bg-[#FDF9F3] p-4 space-y-2.5"
            >
              <div className="flex items-center gap-2 text-xs font-semibold text-[#8A4608]">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Ressalvas e regras de integridade</span>
              </div>
              {payload.regraEditorial && (
                <p className="text-xs text-[#4A3B2C] leading-relaxed">
                  {payload.regraEditorial}
                </p>
              )}
              {payload.ressalvas && payload.ressalvas.length > 0 && (
                <ul className="space-y-1.5 text-xs text-[#4A3B2C] leading-relaxed list-disc pl-4">
                  {payload.ressalvas.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          )}

          {/* Linked EVD Records */}
          <section aria-label="Registros de evidência vinculados">
            <div className="flex items-center justify-between gap-2 mb-3">
              <h3 className="text-xs font-semibold text-[#59636E]">
                Registros vinculados na Biblioteca ({resolvedRecords.length})
              </h3>
              {payload.idsEvidencia && payload.idsEvidencia.length > 0 && (
                <span className="font-mono text-[11px] text-[#59636E] tabular-nums">
                  {payload.idsEvidencia.length} ID(s)
                </span>
              )}
            </div>

            {resolvedRecords.length === 0 ? (
              <div className="rounded-lg border border-[#E4E8ED] bg-[#F8FAFB] p-4 text-xs text-[#59636E] leading-relaxed">
                Este item referencia diretamente fontes metodológicas ou estruturais listadas acima, sem registros individuais adicionais vinculados.
              </div>
            ) : (
              <div className="space-y-3">
                {resolvedRecords.map((ev) => (
                  <article
                    key={ev.id}
                    className="rounded-lg border border-[#E4E8ED] bg-white p-4 space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#59636E]">
                      <span className="font-semibold text-[#20252B]">{ev.id}</span>
                      <span>
                        {ev.camada_evidencias.id_fonte} · {ev.camada_evidencias.tipo_evidencia} ·{' '}
                        {ev.camada_evidencias.status_validacao}
                      </span>
                    </div>
                    <p className="text-sm text-[#20252B] leading-relaxed whitespace-pre-line">
                      {ev.apresentacao.resumo_trecho}
                    </p>
                    <div className="pt-1 text-xs text-[#59636E] flex flex-wrap items-center gap-x-2 gap-y-1">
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
          </section>
        </div>

        {/* Footer Action */}
        <div className="border-t border-[#E4E8ED] bg-[#F8FAFB] px-6 py-4 flex items-center justify-between gap-4">
          <p className="text-[11px] text-[#59636E]">
            Política conservadora de sigilo aplicada · Dados mascarados
          </p>
          <button
            type="button"
            onClick={() => {
              onOpenInLibrary(resolvedRecords.map((r) => r.id));
              onClose();
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#20252B] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2F363E] whitespace-nowrap shrink-0"
          >
            <span>Abrir na Biblioteca</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </aside>
    </div>
  );
}
