import { createFileRoute } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Sparkles } from "lucide-react";
import { askAssistant } from "@/lib/ai.functions";

export const Route = createFileRoute("/assistant")({
  head: () => ({ meta: [{ title: "AI Assistant · Aurora·RE" }] }),
  component: Assistant,
});

type Msg = { role: "user" | "ai"; text: string };
const SUGGESTIONS = [
  "Should I invest in Antwerpen apartments?",
  "Which Flemish cities had the strongest price growth?",
  "Compare Gent and Brugge for buy-to-let.",
  "Are Brussels prices likely to rise next year?",
];

function Assistant() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const ask = useServerFn(askAssistant);
  const m = useMutation({
    mutationFn: ask,
    onSuccess: (d) => setMessages((ms) => [...ms, { role: "ai", text: d.text }]),
  });

  const submit = (q: string) => {
    if (!q.trim() || m.isPending) return;
    setMessages((ms) => [...ms, { role: "user", text: q }]);
    m.mutate({ data: { question: q } });
    setInput("");
  };

  return (
    <div className="mx-auto max-w-3xl px-4 pt-10">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted-foreground">
          <Sparkles className="h-3 w-3" /> Aurora AI · Belgian housing market
        </div>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
          Ask anything about <span className="text-gradient font-[Instrument_Serif] italic">the market.</span>
        </h1>
      </motion.div>

      <div className="glass mt-8 rounded-3xl p-5">
        <div className="flex min-h-[280px] flex-col gap-3">
          {messages.length === 0 ? (
            <div className="flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => submit(s)}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-muted-foreground hover:bg-white/10 hover:text-foreground"
                >
                  {s}
                </button>
              ))}
            </div>
          ) : (
            messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "ml-auto bg-gradient-to-br from-[oklch(var(--aurora-1))] to-[oklch(var(--aurora-2))] text-white"
                    : "border border-white/10 bg-white/[0.04]"
                }`}
              >
                {msg.text}
              </motion.div>
            ))
          )}
          {m.isPending && (
            <div className="inline-flex items-center gap-2 text-sm text-muted-foreground">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" /> Thinking…
            </div>
          )}
        </div>

        <form
          onSubmit={(e) => { e.preventDefault(); submit(input); }}
          className="mt-4 flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-2"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about prices, neighborhoods, ROI…"
            className="flex-1 bg-transparent px-1 py-1 outline-none"
          />
          <button
            type="submit"
            disabled={m.isPending || !input.trim()}
            className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-[oklch(var(--aurora-1))] to-[oklch(var(--aurora-2))] text-white disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}