import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueries } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Plus, X } from "lucide-react";
import {
  CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import { loadIndex, loadMunicipality, formatEUR, formatNum } from "@/lib/data";

export const Route = createFileRoute("/compare")({
  head: () => ({ meta: [{ title: "Compare municipalities · Aurora·RE" }] }),
  component: Compare,
});

const PALETTE = ["oklch(0.72 0.22 295)", "oklch(0.72 0.2 220)", "oklch(0.78 0.2 170)", "oklch(0.8 0.18 60)", "oklch(0.7 0.22 25)"];

function Compare() {
  const { data: idx } = useQuery({ queryKey: ["index"], queryFn: loadIndex });
  const [selected, setSelected] = useState<string[]>([]);
  const [q, setQ] = useState("");

  const datasets = useQueries({
    queries: selected.map((refnis) => ({
      queryKey: ["m", refnis],
      queryFn: () => loadMunicipality(refnis),
    })),
  });

  const merged = useMemo(() => {
    const years = new Set<number>();
    datasets.forEach((d) => d.data && Object.keys(d.data.prices).forEach((y) => years.add(Number(y))));
    return Array.from(years).sort().map((year) => {
      const row: Record<string, number | string | null> = { year };
      datasets.forEach((d) => {
        if (!d.data) return;
        row[d.data.name] = d.data.prices[year]?.all_houses.median ?? null;
      });
      return row;
    });
  }, [datasets]);

  const filteredOptions = useMemo(() => {
    if (!idx) return [];
    const ql = q.toLowerCase();
    return idx
      .filter((r) => r.median_price != null && !selected.includes(r.refnis))
      .filter((r) => !q || r.name.toLowerCase().includes(ql))
      .slice(0, 8);
  }, [idx, q, selected]);

  return (
    <div className="mx-auto max-w-7xl px-4 pt-10">
      <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-4xl font-semibold tracking-tight md:text-5xl">
        Compare <span className="text-gradient font-[Instrument_Serif] italic">markets</span>
      </motion.h1>
      <p className="mt-2 text-muted-foreground">Stack up to 5 municipalities side by side.</p>

      <div className="glass mt-6 rounded-2xl p-4">
        <div className="flex flex-wrap items-center gap-2">
          {selected.map((ref, i) => {
            const m = datasets[i]?.data;
            return (
              <span key={ref} className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm">
                <span className="h-2 w-2 rounded-full" style={{ background: PALETTE[i] }} />
                {m?.name ?? ref}
                <button onClick={() => setSelected((s) => s.filter((x) => x !== ref))}>
                  <X className="h-3 w-3" />
                </button>
              </span>
            );
          })}
          {selected.length < 5 && (
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Add municipality…"
              className="min-w-[180px] flex-1 bg-transparent px-2 py-1 text-sm outline-none placeholder:text-muted-foreground"
            />
          )}
        </div>
        {q && filteredOptions.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2 border-t border-white/10 pt-3">
            {filteredOptions.map((o) => (
              <button
                key={o.refnis}
                onClick={() => { setSelected((s) => [...s, o.refnis]); setQ(""); }}
                className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs hover:bg-white/10"
              >
                <Plus className="h-3 w-3" /> {o.name} · {formatEUR(o.median_price)}
              </button>
            ))}
          </div>
        )}
      </div>

      {selected.length === 0 ? (
        <div className="glass mt-6 rounded-3xl p-12 text-center text-muted-foreground">
          Add municipalities above to start comparing.
        </div>
      ) : (
        <>
          <div className="glass mt-6 rounded-3xl p-5">
            <div className="mb-3">
              <div className="text-sm font-semibold">Median price trajectory</div>
              <div className="text-xs text-muted-foreground">All houses · €</div>
            </div>
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={merged}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 0.06)" />
                <XAxis dataKey="year" stroke="oklch(1 0 0 / 0.4)" fontSize={11} />
                <YAxis stroke="oklch(1 0 0 / 0.4)" fontSize={11} tickFormatter={(v) => `${Math.round(v/1000)}k`} />
                <Tooltip
                  contentStyle={{ background: "oklch(0.18 0.04 270 / 0.9)", border: "1px solid oklch(1 0 0 / 0.1)", borderRadius: 12, fontSize: 12 }}
                  formatter={(v: number) => formatEUR(v)}
                />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                {datasets.map((d, i) => d.data && (
                  <Line key={d.data.refnis} dataKey={d.data.name} stroke={PALETTE[i]} strokeWidth={2} dot={false} connectNulls />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {datasets.map((d, i) => d.data && (
              <div key={d.data.refnis} className="glass rounded-2xl p-4">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full" style={{ background: PALETTE[i] }} />
                  <div className="font-semibold">{d.data.name}</div>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                  <Cell label="Median" value={formatEUR(latestPrice(d.data))} />
                  <Cell label="Population" value={formatNum(latestPop(d.data))} />
                  <Cell label="Density" value={latestDensity(d.data) ? `${Math.round(latestDensity(d.data)!)}/km²` : "—"} />
                  <Cell label="10y growth" value={tenYearGrowth(d.data)} />
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function Cell({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2">
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="mt-0.5 truncate font-medium">{value}</div>
    </div>
  );
}

type M = Awaited<ReturnType<typeof loadMunicipality>>;
function latestPrice(m: M) {
  const ys = Object.keys(m.prices).sort();
  return ys.length ? m.prices[ys[ys.length - 1]].all_houses.median : null;
}
function latestPop(m: M) {
  const ys = Object.keys(m.population).sort();
  return ys.length ? m.population[ys[ys.length - 1]].population : null;
}
function latestDensity(m: M) {
  const ys = Object.keys(m.population).sort();
  return ys.length ? m.population[ys[ys.length - 1]].density : null;
}
function tenYearGrowth(m: M) {
  const ys = Object.keys(m.prices).sort();
  if (ys.length < 2) return "—";
  const a = m.prices[ys[0]].all_houses.median;
  const b = m.prices[ys[ys.length - 1]].all_houses.median;
  if (!a || !b) return "—";
  const g = ((b - a) / a) * 100;
  return `${g >= 0 ? "+" : ""}${g.toFixed(1)}%`;
}