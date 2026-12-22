import { AlertCircle, FileSearch, Scale } from 'lucide-react';
import type { EvidenceDrawerPayload, WS6Bundle } from '../types/ws6';

interface IndicatorsModuleProps {
  bundle: WS6Bundle;
  onOpenEvidence: (payload: EvidenceDrawerPayload) => void;
}

export function IndicatorsModule({
  bundle,
  onOpenEvidence,
}: IndicatorsModuleProps) {
  const { regua } = bundle;
  const { placar_ga } = regua;
  const measuredPct =
    placar_ga.total_indicadores > 0
      ? Math.round((placar_ga.medidos / placar_ga.total_indicadores) * 100)
      : 0;

  return (
    <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8 py-6 lg:py-8 space-y-10">
      {/* Header */}
      <header className="space-y-1.5 pb-5 border-b border-[#DCE2E8]">
        <p className="text-xs font-semibold text-[#B35A08]">
          Transparência metodológica · Estimado × Medido × Pendente
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#20252B]">
          Régua de Indicadores e Linha de Base
        </h1>
        <p className="text-sm text-[#454E58] max-w-3xl leading-relaxed">
          Diferencia com rigor o que já é medição real do que ainda é estimativa declarada. Nenhum indicador abaixo é promovido a medição e nenhum benefício é quantificado antes da coleta de linha de base.
        </p>
      </header>

      {/* Top Scoreboard Strip */}
      <section aria-label="Placar da linha de base da GA Atendimento" className="space-y-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl border border-[#DCE2E8] bg-white p-5">
            <p className="text-xs font-medium text-[#59636E]">
              Total de indicadores mapeados
            </p>
            <p className="mt-2 font-mono text-3xl font-bold text-[#20252B] tabular-nums">
              {placar_ga.total_indicadores}
            </p>
            <p className="mt-1 text-xs text-[#59636E]">
              Linha de base da GA Atendimento
            </p>
          </div>

          <div className="rounded-xl border border-[#DCE2E8] bg-white p-5">
            <p className="text-xs font-medium text-[#2A6651]">
              Medidos com fonte auditável
            </p>
            <p className="mt-2 font-mono text-3xl font-bold text-[#20252B] tabular-nums">
              {placar_ga.medidos}
            </p>
            <p className="mt-1 text-xs text-[#59636E]">
              Ponto de partida a construir na validação
            </p>
          </div>

          <div className="rounded-xl border border-[#F28C28]/60 bg-white p-5">
            <p className="text-xs font-medium text-[#B35A08]">
              Estimados (não medidos)
            </p>
            <p className="mt-2 font-mono text-3xl font-bold text-[#B35A08] tabular-nums">
              {placar_ga.estimados}
            </p>
            <p className="mt-1 text-xs text-[#59636E]">
              Declaração preliminar da área
            </p>
          </div>

          <div className="rounded-xl border border-[#DCE2E8] bg-white p-5">
            <p className="text-xs font-medium text-[#245A73]">
              Sem documento de referência
            </p>
            <p className="mt-2 font-mono text-3xl font-bold text-[#245A73] tabular-nums">
              {placar_ga.pendentes_documento_referencia}
            </p>
            <p className="mt-1 text-xs text-[#59636E]">
              De {placar_ga.total_indicadores} indicadores (pendente especificar)
            </p>
          </div>
        </div>

        {/* Maturity Ruler Bar */}
        <div className="rounded-xl border border-[#DCE2E8] bg-white p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 font-semibold text-[#20252B]">
              <Scale className="h-4 w-4 text-[#245A73]" aria-hidden="true" />
              <span>Proporção atual na GA Atendimento</span>
            </div>
            <div className="font-mono text-[#59636E] tabular-nums">
              {measuredPct}% medido · {100 - measuredPct}% estimado (não medido)
            </div>
          </div>
          <div
            className="h-2.5 w-full rounded-full bg-[#F5D6B3] overflow-hidden flex"
            role="img"
            aria-label="Barra de maturidade: 0 por cento medidos e 100 por cento estimados"
          >
            <div
              className="h-full bg-[#3D8B70]"
              style={{ width: `${measuredPct}%` }}
            />
          </div>
          <p className="text-xs text-[#59636E]">
            Regra de integridade: estimativas orientam o diálogo inicial, mas não substituem medições reais nem autorizam projeção de economias ou ROI.
          </p>
        </div>
      </section>

      {/* 7 GA Indicators Grid */}
      <section aria-labelledby="indicadores-ga-heading" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-xs font-semibold text-[#B35A08]">
              Declarações preliminares em validação
            </p>
            <h2
              id="indicadores-ga-heading"
              className="font-display text-xl font-bold text-[#20252B] mt-0.5"
            >
              Os 7 indicadores declarados pela GA Atendimento
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {regua.indicadores_ga.map((ind) => (
            <article
              key={ind.id}
              className="rounded-xl border border-[#DCE2E8] bg-white p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3.5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-sm font-bold text-[#20252B] leading-snug">
                    {ind.apresentacao.nome}
                  </h3>
                </div>

                {/* Metric Value Display */}
                <div className="flex items-baseline justify-between gap-3 pb-3 border-b border-[#EEF1F4]">
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-mono text-3xl font-bold text-[#20252B] tabular-nums">
                      {ind.apresentacao.valor_estimado}
                    </span>
                    <span className="text-sm font-medium text-[#59636E]">
                      {ind.apresentacao.unidade}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-[#B35A08] whitespace-nowrap">
                    {ind.apresentacao.classificacao_regua}
                  </span>
                </div>

                <dl className="space-y-2 text-xs">
                  <div>
                    <dt className="font-semibold text-[#59636E]">
                      Documento de referência
                    </dt>
                    <dd
                      className={`mt-0.5 ${
                        ind.apresentacao.documento_referencia.includes('Não informado')
                          ? 'text-[#B35A08] font-medium'
                          : 'text-[#20252B]'
                      }`}
                    >
                      {ind.apresentacao.documento_referencia}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#59636E]">Observação da área</dt>
                    <dd className="mt-0.5 text-[#454E58] leading-relaxed">
                      {ind.apresentacao.observacao}
                    </dd>
                  </div>
                </dl>

                {/* Mandatory Warning */}
                <div className="rounded-lg border border-[#EFE2D3] bg-[#FDF9F4] px-3 py-2.5 flex items-start gap-2 text-[11px] text-[#7A410B] leading-relaxed">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{ind.apresentacao.aviso_obrigatorio}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  onOpenEvidence({
                    title: ind.apresentacao.nome,
                    subtitle: `${ind.apresentacao.valor_estimado} ${ind.apresentacao.unidade} · ${ind.apresentacao.classificacao_regua}`,
                    idsEvidencia: [ind.camada_evidencias.id_evidencia],
                    tipoEvidencia: ind.camada_evidencias.tipo_evidencia,
                    statusValidacao: ind.camada_evidencias.status_validacao,
                    camposTecnicos: [
                      { label: 'ID do indicador', value: ind.id },
                      { label: 'Fonte declarada', value: ind.camada_evidencias.fonte_declarada },
                      {
                        label: 'Medido formalmente',
                        value: ind.camada_evidencias.medido ? 'Sim' : 'Não (estimativa)',
                      },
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

      {/* 5 Methods for Measuring Future Benefits (Zero Quantification) */}
      <section aria-labelledby="metodos-beneficios-heading" className="space-y-4">
        <div>
          <p className="text-xs font-semibold text-[#245A73]">
            Comprovação futura de valor · Sem valores simulados
          </p>
          <h2
            id="metodos-beneficios-heading"
            className="font-display text-xl font-bold text-[#20252B] mt-0.5"
          >
            Estrutura de 5 métodos de medição de benefícios
          </h2>
        </div>

        <div className="rounded-xl border border-[#DCE2E8] bg-white overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E2E7EC] bg-[#F8FAFB] text-xs font-semibold text-[#59636E]">
                  <th className="px-5 py-3.5">Benefício a comprovar</th>
                  <th className="px-5 py-3.5">Como medir</th>
                  <th className="px-5 py-3.5">Premissas necessárias</th>
                  <th className="px-5 py-3.5 whitespace-nowrap">Estado atual</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF1F4] text-xs">
                {regua.estrutura_beneficios_sem_quantificacao.map((row) => (
                  <tr key={row.beneficio} className="hover:bg-[#F8FAFB] transition-colors">
                    <td className="px-5 py-4 font-semibold text-[#20252B]">
                      {row.beneficio}
                    </td>
                    <td className="px-5 py-4 text-[#39414A] leading-relaxed">
                      {row.como_medir}
                    </td>
                    <td className="px-5 py-4 text-[#59636E] leading-relaxed">
                      {row.premissas}
                    </td>
                    <td className="px-5 py-4 font-semibold text-[#B35A08] whitespace-nowrap">
                      {row.estado_atual}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Separated Comparative Context (Other Gerências — Rule R7) */}
      <section
        aria-labelledby="contexto-p2-heading"
        className="rounded-xl border border-[#C8DAE3] bg-[#F5F9FB] p-6 space-y-4"
      >
        <div className="space-y-1">
          <p className="text-xs font-semibold text-[#245A73]">
            Contexto comparativo externo · Dados de outras gerências (não atribuídos à GA)
          </p>
          <h2
            id="contexto-p2-heading"
            className="font-display text-lg font-bold text-[#20252B]"
          >
            Como a linha de base aparece em outras gerências da AMS
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {regua.contexto_comparativo_p2.map((ctx) => (
            <article
              key={ctx.gerencia}
              className="rounded-lg border border-[#D4E2EA] bg-white p-4 flex flex-col justify-between gap-3"
            >
              <div className="space-y-1.5">
                <h3 className="text-xs font-bold text-[#20252B]">
                  {ctx.gerencia.replace(/\s*\(P2.*?\)/g, '')}
                </h3>
                <p className="text-xs text-[#454E58] leading-relaxed">
                  {ctx.situacao}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onOpenEvidence({
                    title: ctx.gerencia,
                    subtitle: 'Contexto comparativo de outra gerência (origem P2)',
                    fontes: [ctx.fonte],
                    camposTecnicos: [
                      { label: 'Situação registrada', value: ctx.situacao },
                      {
                        label: 'Regra de separação',
                        value: 'Contexto comparativo P2 — nunca atribuir à GA Atendimento',
                      },
                    ],
                  })
                }
                className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#245A73] hover:text-[#20252B] transition-colors self-start"
              >
                <FileSearch className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Ver fonte comparativa</span>
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
