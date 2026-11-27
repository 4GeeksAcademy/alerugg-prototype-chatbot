"use client"

import { Bot, Sparkles, UserRound } from "lucide-react"
import { useEffect, useRef } from "react"

function formatTime(value) {
  if (!value) return ""
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ""
  return new Intl.DateTimeFormat("es", { hour: "2-digit", minute: "2-digit" }).format(date)
}

export default function ChatMessages({ messages, loading, hydrated }) {
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" })
  }, [messages, loading])

  if (!hydrated) {
    return (
      <div className="messages-loading" aria-label="Cargando conversación">
        <span className="loading-orb"><Sparkles size={16} /></span>
      </div>
    )
  }

  if (messages.length === 0 && !loading) {
    return (
      <section className="empty-state" aria-label="Nueva conversación">
        <div className="empty-icon"><Sparkles size={22} strokeWidth={1.7} /></div>
        <div className="empty-eyebrow">TU ESPACIO DE IDEAS</div>
        <h1>¿Qué te gustaría<br className="desktop-break" /> explorar hoy?</h1>
        <p>Haz una pregunta, comparte una idea o empieza por lo que tienes en mente.</p>
        <div className="empty-note">
          <span className="empty-note-dot" /> Tus mensajes se guardan en este dispositivo
        </div>
      </section>
    )
  }

  return (
    <div className="messages-scroll" role="log" aria-live="polite" aria-label="Historial de conversación">
      <div className="conversation-date">
        <span />
        {messages[0]?.createdAt
          ? new Intl.DateTimeFormat("es", { day: "numeric", month: "long" }).format(new Date(messages[0].createdAt))
          : "Conversación"}
        <span />
      </div>
      {messages.map((message) => (
        <article
          key={message.id}
          className={`message-row ${message.role === "user" ? "message-row-user" : "message-row-assistant"}`}
        >
          <div
            className={`message-avatar ${message.role === "user" ? "user-avatar" : "assistant-avatar"}`}
            aria-hidden="true"
          >
            {message.role === "user" ? <UserRound size={15} /> : <Bot size={16} />}
          </div>
          <div className="message-content">
            <div className="message-meta">
              <span className="message-author">{message.role === "user" ? "Tú" : "AI Assistant"}</span>
              <time>{formatTime(message.createdAt)}</time>
            </div>
            <div className={`message-bubble ${message.role === "user" ? "user-bubble" : "assistant-bubble"}`}>
              <p>{message.content}</p>
            </div>
            {message.role === "assistant" && message.usage?.totalTokens != null && (
              <div className="message-token-note">{message.usage.totalTokens.toLocaleString("es-ES")} tokens</div>
            )}
          </div>
        </article>
      ))}
      {loading && (
        <article className="message-row message-row-assistant" aria-label="La IA está pensando">
          <div className="message-avatar assistant-avatar" aria-hidden="true">
            <Bot size={16} />
          </div>
          <div className="message-content">
            <div className="message-meta">
              <span className="message-author">AI Assistant</span>
              <span className="thinking-label">En línea</span>
            </div>
            <div className="message-bubble assistant-bubble thinking-bubble">
              <span className="thinking-dots"><i /><i /><i /></span>
              <span>La IA está pensando...</span>
            </div>
          </div>
        </article>
      )}
      <div ref={bottomRef} />
    </div>
  )
}