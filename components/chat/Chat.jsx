
"use client"

import { useEffect, useRef, useState } from "react"
import { Bot, MessageSquarePlus, Sparkles } from "lucide-react"
import ChatHeader from "@/components/chat/ChatHeader"
import ChatInput from "@/components/chat/ChatInput"
import ChatMessages from "@/components/chat/ChatMessages"
import MetricsPanel from "@/components/chat/MetricsPanel"

const STORAGE_KEY = "ai-chat-conversation-v1"
const DEFAULT_MODEL = "qwen/qwen3.8-27b"

function createEmptyMetrics() {
  return {
    promptTokens: 0,
    completionTokens: 0,
    totalTokens: 0,
    modelName: DEFAULT_MODEL,
  }
}

function validTokenCount(value) {
  return typeof value === "number" && Number.isInteger(value) && value >= 0
    ? value
    : 0
}

function addResponseUsage(metrics, usage, modelName) {
  const requestTotal = usage?.totalTokens ?? (
    usage?.promptTokens != null && usage?.completionTokens != null
      ? usage.promptTokens + usage.completionTokens
      : 0
  )

  return {
    promptTokens: metrics.promptTokens + (usage?.promptTokens ?? 0),
    completionTokens: metrics.completionTokens + (usage?.completionTokens ?? 0),
    totalTokens: metrics.totalTokens + requestTotal,
    modelName: modelName || metrics.modelName || DEFAULT_MODEL,
  }
}

function restoreMetrics(savedMetrics, messages) {
  if (savedMetrics && typeof savedMetrics === "object") {
    return {
      promptTokens: validTokenCount(savedMetrics.promptTokens),
      completionTokens: validTokenCount(savedMetrics.completionTokens),
      totalTokens: validTokenCount(savedMetrics.totalTokens),
      modelName:
        typeof savedMetrics.modelName === "string"
          ? savedMetrics.modelName
          : DEFAULT_MODEL,
    }
  }

  return messages.reduce((totals, message) => {
    if (message.role !== "assistant") return totals
    return addResponseUsage(totals, message.usage, message.modelName)
  }, createEmptyMetrics())
}

function getAssistantText(data) {
  const value =
    data?.choices?.[0]?.message?.content ??
    data?.message?.content ??
    (typeof data?.message === "string" ? data.message : undefined) ??
    data?.reply ??
    data?.response ??
    data?.content

  if (typeof value === "string") return value.trim()

  if (Array.isArray(value)) {
    return value
      .map((part) => typeof part === "string" ? part : part?.text ?? "")
      .join("")
      .trim()
  }

  return ""
}

function getUsage(data) {
  const source = data?.usage ?? data?.usage_metadata ?? data?.token_usage ?? data

  if (!source || typeof source !== "object") return null

  const numberFrom = (...keys) => {
    for (const key of keys) {
      const value = source[key]
      if (typeof value === "number" && Number.isInteger(value) && value >= 0) {
        return value
      }
    }
    return null
  }

  const promptTokens = numberFrom(
    "prompt_tokens",
    "promptTokens",
    "input_tokens",
    "inputTokens"
  )

  const completionTokens = numberFrom(
    "completion_tokens",
    "completionTokens",
    "output_tokens",
    "outputTokens"
  )

  const totalTokens = numberFrom("total_tokens", "totalTokens")

  if (
    promptTokens == null &&
    completionTokens == null &&
    totalTokens == null
  ) {
    return null
  }

  return { promptTokens, completionTokens, totalTokens }
}

function makeMessage(role, content, usage, modelName) {
  return {
    id:
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    role,
    content,
    createdAt: new Date().toISOString(),
    ...(usage ? { usage } : {}),
    ...(modelName ? { modelName } : {}),
  }
}

export default function Chat() {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [metrics, setMetrics] = useState(createEmptyMetrics)
  const [hydrated, setHydrated] = useState(false)

  // Controla la visibilidad de las métricas en móvil y tablet.
  const [showMobileMetrics, setShowMobileMetrics] = useState(false)

  const loadingRef = useRef(false)

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)

      if (saved) {
        const parsed = JSON.parse(saved)

        const restoredMessages = Array.isArray(parsed.messages)
          ? parsed.messages.filter(
              (item) =>
                item &&
                ["user", "assistant"].includes(item.role) &&
                typeof item.content === "string"
            )
          : []

        setMessages(restoredMessages)
        setMetrics(restoreMetrics(parsed.metrics, restoredMessages))
      }
    } catch {
      try {
        window.localStorage.removeItem(STORAGE_KEY)
      } catch {}
    } finally {
      setHydrated(true)
    }
  }, [])

  useEffect(() => {
    if (!hydrated) return

    if (
      messages.length === 0 &&
      metrics.promptTokens === 0 &&
      metrics.completionTokens === 0 &&
      metrics.totalTokens === 0
    ) {
      try {
        window.localStorage.removeItem(STORAGE_KEY)
      } catch {}
      return
    }

    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ messages, metrics })
      )
    } catch {
      setError("No se pudo guardar la conversación en este dispositivo.")
    }
  }, [messages, metrics, hydrated])

  async function handleSubmit() {
    const content = input.trim()

    if (!content || loadingRef.current || !hydrated) return

    const userMessage = makeMessage("user", content)
    const updatedMessages = [...messages, userMessage]

    loadingRef.current = true
    setLoading(true)
    setError("")
    setMessages(updatedMessages)
    setInput("")

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updatedMessages.map(
            ({ role, content: messageContent }) => ({
              role,
              content: messageContent,
            })
          ),
        }),
      })

      const data = await response.json().catch(() => null)

      if (!response.ok) {
        const serverMessage =
          typeof data?.error === "string"
            ? data.error
            : typeof data?.message === "string"
              ? data.message
              : "La solicitud no pudo completarse."

        throw new Error(serverMessage)
      }

      const answer = getAssistantText(data)

      if (!answer) {
        throw new Error("La API respondió sin un mensaje de texto.")
      }

      const responseUsage = getUsage(data)
      const responseModel =
        typeof data?.model === "string" ? data.model : DEFAULT_MODEL

      setMessages((current) => [
        ...current,
        makeMessage("assistant", answer, responseUsage, responseModel),
      ])

      setMetrics((current) =>
        addResponseUsage(current, responseUsage, responseModel)
      )
    } catch (requestError) {
      const message =
        requestError instanceof Error ? requestError.message : ""

      setError(
        message === "Failed to fetch"
          ? "No se pudo conectar con el servicio. Comprueba tu conexión e inténtalo de nuevo."
          : message || "No se pudo conectar con el servicio. Inténtalo de nuevo."
      )
    } finally {
      loadingRef.current = false
      setLoading(false)
    }
  }

  function handleClear() {
    if (loadingRef.current) return

    setMessages([])
    setMetrics(createEmptyMetrics())
    setError("")
    setInput("")
    setShowMobileMetrics(false)

    try {
      window.localStorage.removeItem(STORAGE_KEY)
    } catch {
      setError("No se pudo borrar el almacenamiento local.")
    }
  }

  return (
    <main
      className={
        showMobileMetrics
          ? "app-shell mobile-metrics-open"
          : "app-shell"
      }
    >
      <aside className="workspace-sidebar" aria-label="Navegación principal">
        <div className="workspace-brand">
          <span className="brand-mark">
            <Sparkles size={17} />
          </span>
          <span>
            lumen<span className="brand-period">.</span>
          </span>
          <span className="brand-beta">BETA</span>
        </div>

        <button
          className="new-chat-button"
          type="button"
          onClick={handleClear}
          disabled={messages.length === 0 || loading}
        >
          <MessageSquarePlus size={16} />
          <span>Nueva conversación</span>
        </button>

        <div className="sidebar-section-title">TU ESPACIO</div>

        <div className="sidebar-active-link">
          <span className="sidebar-link-indicator" />
          <Bot size={16} />
          <span>AI Chat</span>
          <span className="active-link-dot" />
        </div>

        <div className="sidebar-divider" />

        <div className="sidebar-section-title recent-title">RECENTES</div>

        {messages.length > 0 ? (
          <div className="recent-conversation">
            <span className="recent-conversation-dot" />
            <span className="recent-conversation-name">
              {messages.find((message) => message.role === "user")?.content ||
                "Conversación"}
            </span>
          </div>
        ) : (
          <p className="sidebar-empty">
            Tus conversaciones aparecerán aquí.
          </p>
        )}

        <div className="sidebar-bottom">
          <div className="sidebar-user-avatar">A</div>
          <div className="sidebar-user-copy">
            <strong>Tu espacio</strong>
            <span>Plan personal</span>
          </div>
          <span className="user-status-dot" />
        </div>
      </aside>

      <section className="chat-workspace" aria-label="AI Chat">
        <ChatHeader
          onClear={handleClear}
          messageCount={messages.length}
          loading={loading}
          modelName={metrics.modelName}
        />

        <button
          className="mobile-metrics"
          type="button"
          onClick={() =>
            setShowMobileMetrics((current) => !current)
          }
          aria-expanded={showMobileMetrics}
        >
          <span className="mobile-metric-live" />
          <span>Groq API</span>
          <span className="mobile-metric-divider" />
          <span>{metrics.modelName}</span>

          <span className="mobile-token-count">
            {metrics.totalTokens.toLocaleString("es-ES")}{" "}
            <small>tokens</small>
          </span>

          <span>
            {showMobileMetrics ? "Cerrar ×" : "Ver métricas +"}
          </span>
        </button>

        <div className="chat-transcript">
          <ChatMessages
            messages={messages}
            loading={loading}
            hydrated={hydrated}
          />
        </div>

        <ChatInput
          input={input}
          setInput={setInput}
          onSubmit={handleSubmit}
          loading={loading}
          error={error}
        />
      </section>

      <MetricsPanel metrics={metrics} messages={messages} />
    </main>
  )
}
