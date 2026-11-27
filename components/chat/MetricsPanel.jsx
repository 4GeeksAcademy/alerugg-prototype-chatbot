"use client"

import { Activity, ArrowDownToLine, ArrowUpFromLine, Gauge, Hash, Info, Layers3, Sparkles } from "lucide-react"

function formatMetric(value) {
  return typeof value === "number" && Number.isFinite(value) ? value.toLocaleString("es-ES") : "—"
}

export default function MetricsPanel({ metrics, messages }) {
  const totalMessages = messages.filter((message) => message.role === "user").length

  return (
    <aside className="metrics-panel" aria-label="Métricas de consumo">
      <div className="metrics-heading-row">
        <div>
          <div className="eyebrow">ANALÍTICA</div>
          <h2>Consumo</h2>
        </div>
        <button
          className="metrics-more"
          type="button"
          aria-label="Información de métricas"
          title="Valores reportados por la API"
        >
          <Info size={16} />
        </button>
      </div>
      <div className="metrics-model-card">
        <div className="metrics-model-icon"><Sparkles size={16} /></div>
        <div className="metrics-model-copy">
          <span>Modelo activo</span>
          <strong>{metrics.modelName}</strong>
        </div>
        <span className="model-live-dot" aria-label="Activo" />
      </div>
      <div className="usage-card">
        <div className="usage-card-heading">
          <span>Uso de tokens</span>
          <span className="usage-period"><Activity size={12} /> sesión</span>
        </div>
        <div className="total-token-value">{formatMetric(metrics.totalTokens)}</div>
        <div className="total-token-caption">tokens acumulados</div>
        <div className="usage-note">
          Total combinado de los datos reportados durante esta sesión.
        </div>
      </div>
      <div className="metric-breakdown">
        <div className="breakdown-heading">
          <span>DETALLE</span>
          <span className="breakdown-unit">TOKENS</span>
        </div>
        <div className="breakdown-row">
          <span className="breakdown-icon input-token-icon"><ArrowUpFromLine size={14} /></span>
          <span className="breakdown-label">Entrada</span>
          <strong>{formatMetric(metrics.promptTokens)}</strong>
        </div>
        <div className="breakdown-row">
          <span className="breakdown-icon output-token-icon"><ArrowDownToLine size={14} /></span>
          <span className="breakdown-label">Salida</span>
          <strong>{formatMetric(metrics.completionTokens)}</strong>
        </div>
        <div className="breakdown-row">
          <span className="breakdown-icon total-token-icon"><Hash size={14} /></span>
          <span className="breakdown-label">Total</span>
          <strong>{formatMetric(metrics.totalTokens)}</strong>
        </div>
      </div>
      <div className="metrics-footer-card">
        <span className="footer-card-icon"><Layers3 size={15} /></span>
        <div>
          <strong>{totalMessages} {totalMessages === 1 ? "mensaje" : "mensajes"}</strong>
          <span>en esta conversación</span>
        </div>
      </div>
      <div className="metrics-footnote">
        <Gauge size={13} />
        <span>Las métricas dependen de los datos enviados por la API.</span>
      </div>
    </aside>
  )
}