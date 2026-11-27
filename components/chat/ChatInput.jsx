"use client"

import { ArrowUp, Plus, Sparkles } from "lucide-react"

export default function ChatInput({ input, setInput, onSubmit, loading, error }) {
  function handleKeyDown(event) {
    if (event.key === "Enter" && !event.shiftKey) {
      if (event.nativeEvent.isComposing || event.keyCode === 229) return
      event.preventDefault()
      onSubmit()
    }
  }

  function handleChange(event) {
    setInput(event.target.value)
    event.target.style.height = "auto"
    event.target.style.height = `${Math.min(event.target.scrollHeight, 160)}px`
  }

  return (
    <div className="composer-wrap">
      {error && (
        <div className="chat-error" role="alert">
          <span className="error-mark">!</span>
          <span>{error}</span>
        </div>
      )}
      <form className="composer" onSubmit={(event) => { event.preventDefault(); onSubmit() }}>
        <textarea
          aria-label="Escribe tu mensaje"
          placeholder="Escribe tu mensaje..."
          value={input}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          rows={1}
          maxLength={12000}
          disabled={loading}
        />
        <div className="composer-toolbar">
          <div className="composer-tools">
            <button className="composer-tool" type="button" disabled aria-label="Añadir contenido (próximamente)" title="Adjuntos no disponibles">
              <Plus size={17} />
            </button>
            <span className="composer-tool-divider" />
            <span className="composer-hint">
              <Sparkles size={13} /> Respuestas con IA
            </span>
          </div>
          <div className="composer-submit-group">
            <span className="composer-shortcut">
              <kbd>↵</kbd> enviar
            </span>
            <button className="send-button" type="submit" disabled={loading || !input.trim()} aria-label="Enviar mensaje">
              <ArrowUp size={18} strokeWidth={2.3} />
            </button>
          </div>
        </div>
      </form>
      <p className="composer-disclaimer">La IA puede cometer errores. Verifica la información importante.</p>
    </div>
  )
}