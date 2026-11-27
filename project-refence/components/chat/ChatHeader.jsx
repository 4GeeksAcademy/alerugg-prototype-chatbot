import { ChevronDown, CircleHelp, PanelRightClose, Sparkles, Trash2 } from "lucide-react"

export default function ChatHeader({ onClear, messageCount, loading, modelName }) {
  return (
    <header className="chat-header">
      <div className="header-main">
        <div className="mobile-brand-mark" aria-hidden="true"><Sparkles size={17} /></div>
        <div className="header-title-group">
          <div className="breadcrumb"><span>Workspace</span><span className="breadcrumb-slash">/</span><strong>AI Chat</strong></div>
          <div className="mobile-model">{modelName}</div>
        </div>
        <div className="header-controls">
          <div className="connection-pill"><span className="connection-dot" /> <span>Groq API</span><span className="connection-divider" /><span className="connection-state">Server-side</span></div>
          <button className="clear-button" type="button" onClick={onClear} disabled={messageCount === 0 || loading}>
            <Trash2 size={14} /><span>Borrar conversación</span>
          </button>
        </div>
      </div>
      <div className="header-model-line"><span className="model-label">MODEL</span><span className="model-name">{modelName}</span><ChevronDown size={14} aria-hidden="true" /></div>
      <span className="header-help" aria-label="Ayuda"><CircleHelp size={17} /></span>
      <span className="header-panel-toggle" aria-hidden="true"><PanelRightClose size={17} /></span>
    </header>
  )
}
