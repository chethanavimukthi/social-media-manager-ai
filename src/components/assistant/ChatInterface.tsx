"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { ArrowUp, Bot, Paperclip, RotateCcw, Sparkles } from "lucide-react";
import { DemoBadge } from "@/components/ui/Badge";
import { DEMO_REPLY, EXAMPLE_PROMPTS, INITIAL_MESSAGES, type ChatMessage } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

function timeNow() {
  return new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
}

function Message({ msg }: { msg: ChatMessage }) {
  const isUser = msg.role === "user";
  return (
    <div className={cn("flex gap-3 animate-fade-up", isUser && "flex-row-reverse")}>
      {!isUser && (
        <div className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-mint-soft text-mint">
          <Bot className="size-4" />
        </div>
      )}
      <div className={cn("flex max-w-[85%] flex-col gap-1 sm:max-w-[75%]", isUser && "items-end")}>
        <div
          className={cn(
            "whitespace-pre-line rounded-2xl px-4 py-3 text-sm leading-6",
            isUser
              ? "rounded-tr-md bg-surface-3 text-ink"
              : "rounded-tl-md border border-line bg-surface-2/60 text-ink",
          )}
        >
          {msg.content}
        </div>
        <span className="px-1 text-[11px] text-ink-3">
          {isUser ? "You" : "AI Manager"} · {msg.time}
        </span>
      </div>
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className="flex gap-3">
      <div className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-mint-soft text-mint">
        <Bot className="size-4" />
      </div>
      <div className="flex items-center gap-1 rounded-2xl rounded-tl-md border border-line bg-surface-2/60 px-4 py-3.5">
        {[0, 150, 300].map((d) => (
          <span key={d} className="size-1.5 animate-bounce rounded-full bg-ink-3" style={{ animationDelay: `${d}ms` }} />
        ))}
      </div>
    </div>
  );
}

export function ChatInterface() {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  // Auto-grow textarea
  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }, [input]);

  function send(text: string) {
    const content = text.trim();
    if (!content || typing) return;
    setMessages((m) => [...m, { id: `u${Date.now()}`, role: "user", content, time: timeNow() }]);
    setInput("");
    setTyping(true);
    timer.current = setTimeout(() => {
      setMessages((m) => [...m, { id: `a${Date.now()}`, role: "assistant", content: DEMO_REPLY, time: timeNow() }]);
      setTyping(false);
    }, 1100);
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    send(input);
  }

  function onKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send(input);
    }
  }

  function reset() {
    if (timer.current) clearTimeout(timer.current);
    setTyping(false);
    setMessages(INITIAL_MESSAGES);
  }

  const showPrompts = messages.length <= 1;

  return (
    <div className="flex h-[calc(100dvh-13rem)] min-h-[520px] flex-col overflow-hidden rounded-2xl border border-line bg-surface">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
        <div className="flex items-center gap-3">
          <div className="relative flex size-9 items-center justify-center rounded-xl bg-mint text-[#06130c]">
            <Sparkles className="size-4" strokeWidth={2.4} />
          </div>
          <div>
            <p className="text-sm font-semibold text-ink">AI Manager</p>
            <p className="flex items-center gap-1.5 text-[11px] text-ink-3">
              <span className="size-1.5 rounded-full bg-warning" aria-hidden />
              Demo mode
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <DemoBadge className="hidden sm:inline-flex" />
          <button
            type="button"
            onClick={reset}
            className="flex h-8 items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 text-xs text-ink-3 transition-colors hover:bg-surface-3 hover:text-ink"
          >
            <RotateCcw className="size-3.5" /> New chat
          </button>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 space-y-6 overflow-y-auto px-4 py-6 sm:px-6">
        {messages.map((m) => (
          <Message key={m.id} msg={m} />
        ))}
        {typing && <TypingIndicator />}

        {showPrompts && (
          <div className="pt-2">
            <p className="mb-3 text-xs font-medium text-ink-3">Try asking</p>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {EXAMPLE_PROMPTS.map((p) => (
                <button
                  key={p.title}
                  type="button"
                  onClick={() => send(p.prompt)}
                  className="group rounded-xl border border-line bg-surface-2/40 p-3.5 text-left transition-all duration-200 hover:border-mint/30 hover:bg-surface-2"
                >
                  <p className="text-[13px] font-medium text-ink">{p.title}</p>
                  <p className="mt-1 text-xs leading-5 text-ink-3 transition-colors group-hover:text-ink-2">{p.prompt}</p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <form onSubmit={onSubmit} className="border-t border-line p-3 sm:p-4">
        <div className="flex items-end gap-2 rounded-2xl border border-line-strong bg-surface-2 p-2 transition-colors focus-within:border-mint/50">
          <button
            type="button"
            disabled
            title="Attachments coming soon"
            className="flex size-9 shrink-0 items-center justify-center rounded-xl text-ink-3 disabled:opacity-50"
            aria-label="Attach file"
          >
            <Paperclip className="size-4" />
          </button>
          <label htmlFor="chat-input" className="sr-only">
            Message AI Manager
          </label>
          <textarea
            id="chat-input"
            ref={inputRef}
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Message AI Manager…"
            className="max-h-40 min-h-9 flex-1 resize-none bg-transparent py-2 text-sm leading-5 text-ink outline-none placeholder:text-ink-3"
          />
          <button
            type="submit"
            disabled={!input.trim() || typing}
            className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-mint text-[#06130c] transition-all hover:bg-mint-strong disabled:bg-surface-3 disabled:text-ink-3"
            aria-label="Send message"
          >
            <ArrowUp className="size-4" strokeWidth={2.4} />
          </button>
        </div>
        <p className="mt-2 px-1 text-center text-[11px] text-ink-3">
          Enter to send · Shift + Enter for a new line · Responses are demo placeholders until the AI backend is connected
        </p>
      </form>
    </div>
  );
}
