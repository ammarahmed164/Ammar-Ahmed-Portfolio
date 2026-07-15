"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { Bot, Send, X, MessageCircle } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { getAssistantReply } from "@/lib/chat";

type Msg = { role: "user" | "assistant"; content: string };

export function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      content:
        "Hi — I'm Ammar's portfolio AI. Ask about skills, projects, experience, resume, or contact.",
    },
  ]);
  const [busy, setBusy] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    // Scroll chat pane (not the page) to latest message
    const id = requestAnimationFrame(() => {
      endRef.current?.scrollIntoView({ block: "end", behavior: "smooth" });
    });
    return () => cancelAnimationFrame(id);
  }, [messages, open, busy]);

  const send = async (e: FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || busy) return;

    setInput("");
    setMessages((m) => [...m, { role: "user", content: text }]);
    setBusy(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });
      const data = await res.json();
      setMessages((m) => [
        ...m,
        { role: "assistant", content: data.reply || getAssistantReply(text) },
      ]);
    } catch {
      setMessages((m) => [
        ...m,
        { role: "assistant", content: getAssistantReply(text) },
      ]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-white shadow-glow transition hover:scale-105"
        aria-label="Open AI assistant"
      >
        <MessageCircle className="h-6 w-6" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            className="fixed bottom-24 right-6 z-50 flex h-[min(480px,70vh)] w-[min(100vw-2rem,380px)] flex-col overflow-hidden rounded-3xl border border-white/10 bg-canvas/95 shadow-glow backdrop-blur-xl"
            // Prevent Lenis from stealing wheel events inside the chat
            data-lenis-prevent
          >
            <div className="shrink-0 flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div className="flex items-center gap-2">
                <Bot className="h-5 w-5 text-accent" />
                <div>
                  <p className="text-sm font-medium text-ink">AI Assistant</p>
                  <p className="text-[10px] text-ink-dim">Ask about Ammar</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-full p-1.5 text-ink-muted hover:bg-white/5"
                aria-label="Close assistant"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div
              ref={listRef}
              data-lenis-prevent
              className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain p-4"
              style={{ WebkitOverflowScrolling: "touch" }}
              onWheel={(e) => e.stopPropagation()}
              onTouchMove={(e) => e.stopPropagation()}
            >
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm whitespace-pre-wrap ${
                    m.role === "user"
                      ? "ml-auto bg-primary/30 text-ink"
                      : "bg-white/5 text-ink-muted"
                  }`}
                >
                  {m.content}
                </div>
              ))}
              {busy && (
                <div className="max-w-[60%] rounded-2xl bg-white/5 px-3 py-2 text-xs text-ink-dim">
                  Thinking…
                </div>
              )}
              <div ref={endRef} />
            </div>

            <form
              onSubmit={send}
              className="shrink-0 flex items-center gap-2 border-t border-white/10 p-3"
              data-lenis-prevent
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything..."
                className="flex-1 rounded-full bg-white/5 px-4 py-2 text-sm text-ink outline-none placeholder:text-ink-dim focus:ring-1 focus:ring-accent/40"
              />
              <button
                type="submit"
                disabled={busy}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/20 text-accent hover:bg-accent/30 disabled:opacity-50"
                aria-label="Send"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
