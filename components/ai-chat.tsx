"use client"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Send,
  Bot,
  User,
  Loader2,
  AlertTriangle,
  CheckCircle,
  Info,
  XCircle,
  Sparkles,
  Shield,
} from "lucide-react"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  type?: "info" | "warning" | "danger" | "success"
  suggestions?: string[]
  timestamp: Date
}

const TYPE_ICONS = {
  info: <Info className="h-4 w-4 text-blue-500" />,
  warning: <AlertTriangle className="h-4 w-4 text-yellow-500" />,
  danger: <XCircle className="h-4 w-4 text-red-500" />,
  success: <CheckCircle className="h-4 w-4 text-emerald-500" />,
}

const TYPE_COLORS = {
  info: "border-blue-200 bg-blue-50",
  warning: "border-yellow-200 bg-yellow-50",
  danger: "border-red-200 bg-red-50",
  success: "border-emerald-200 bg-emerald-50",
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: "welcome",
    role: "assistant",
    content:
      "👋 I'm InvestGuard AI — your SEBI registry assistant.\n\nI can help you:\n• **Verify** if an investment advisor or broker is SEBI-registered\n• **Detect** scam red flags in messages you've received\n• **Guide** you to file complaints on SEBI SCORES\n\n📌 **Important**: I only provide factual registry information — NOT personalized investment advice.",
    type: "info",
    suggestions: [
      "Is Zerodha registered with SEBI?",
      "Someone promised guaranteed 5x returns — red flag?",
      "How do I file a complaint on SCORES?",
      "Verify Groww is genuine",
    ],
    timestamp: new Date(),
  },
]

function formatMessage(content: string): React.ReactNode {
  // Simple markdown-like formatting
  return content.split("\n").map((line, i) => {
    const boldLine = line.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    const linkLine = boldLine.replace(
      /\[([^\]]+)\]\(([^)]+)\)/g,
      '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-blue-600 underline">$1</a>',
    )
    return (
      <span key={i}>
        <span dangerouslySetInnerHTML={{ __html: linkLine }} />
        {i < content.split("\n").length - 1 && <br />}
      </span>
    )
  })
}

export function AiChat() {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES)
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const sendMessage = async (text?: string) => {
    const messageText = (text || input).trim()
    if (!messageText || loading) return

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: messageText,
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, userMsg])
    setInput("")
    setLoading(true)

    try {
      const res = await fetch("/api/ai-assist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: messageText }),
      })
      const data = await res.json()

      const assistantMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.reply || "I couldn't process that request.",
        type: data.type || "info",
        suggestions: data.suggestions,
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, assistantMsg])
    } catch (e) {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: "Service temporarily unavailable. Please try again.",
          type: "warning",
          timestamp: new Date(),
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col h-[600px]">
      {/* Chat messages */}
      <div className="flex-1 overflow-y-auto space-y-4 p-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
            {/* Avatar */}
            <div
              className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                msg.role === "user" ? "bg-blue-600 text-white" : "bg-gradient-to-br from-indigo-500 to-purple-600 text-white"
              }`}
            >
              {msg.role === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
            </div>

            {/* Message bubble */}
            <div className={`max-w-[80%] ${msg.role === "user" ? "items-end" : "items-start"} flex flex-col gap-1`}>
              {msg.role === "assistant" && msg.type && (
                <div
                  className={`rounded-2xl rounded-tl-sm border p-4 text-sm leading-relaxed ${
                    TYPE_COLORS[msg.type] || "border-border bg-card"
                  }`}
                >
                  <div className="flex items-start gap-2 mb-1">
                    {TYPE_ICONS[msg.type]}
                    <div className="flex-1">{formatMessage(msg.content)}</div>
                  </div>
                </div>
              )}
              {msg.role === "user" && (
                <div className="rounded-2xl rounded-tr-sm bg-blue-600 text-white p-4 text-sm">
                  {msg.content}
                </div>
              )}
              {msg.role === "assistant" && !msg.type && (
                <div className="rounded-2xl rounded-tl-sm border bg-card p-4 text-sm leading-relaxed">
                  {formatMessage(msg.content)}
                </div>
              )}

              {/* Suggestions */}
              {msg.suggestions && msg.suggestions.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {msg.suggestions.map((s, i) => (
                    <button
                      key={i}
                      onClick={() => sendMessage(s)}
                      className="text-xs px-3 py-1.5 rounded-full border border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors text-left"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}

              <span className="text-xs text-muted-foreground px-1">
                {msg.timestamp.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}
              </span>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex gap-3">
            <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-600 text-white">
              <Bot className="h-4 w-4" />
            </div>
            <div className="rounded-2xl rounded-tl-sm border bg-card p-4 flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin text-blue-600" />
              <span className="text-sm text-muted-foreground">Checking SEBI registry...</span>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input area */}
      <div className="border-t p-4 bg-background">
        <div className="flex gap-2">
          <Input
            id="ai-chat-input"
            placeholder="Ask: 'Is Zerodha registered?' or paste a suspicious message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && sendMessage()}
            disabled={loading}
            className="flex-1"
          />
          <Button id="ai-chat-send" onClick={() => sendMessage()} disabled={loading || !input.trim()}>
            <Send className="h-4 w-4" />
          </Button>
        </div>
        <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
          <Shield className="h-3 w-3" />
          AI provides factual SEBI registry data only. Not investment advice.
        </p>
      </div>
    </div>
  )
}
