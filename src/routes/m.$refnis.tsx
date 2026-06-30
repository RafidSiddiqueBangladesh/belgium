import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { motion } from "framer-motion";
import { ArrowLeft, Building2, Home as HomeIcon, MapPin, Sparkles, Users } from "lucide-react";
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Legend, Line, LineChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import { useMemo } from "react";
import { loadMunicipality, formatEUR, formatNum } from "@/lib/data";
import { generateMarketInsight } from "@/lib/ai.functions";

export const Route = createFileRoute("/m/$refnis")({
  component: MunicipalityPage,
});

function MunicipalityPage() {
  const { refnis } = Route.useParams();
  const { data, isLoading } = useQuery({
    queryKey: ["m", refnis],
    queryFn: () => loadMunicipality(refnis),
  });

  const insightFn = useServerFn(generateMarketInsight);
  const insight = useMutation({ mutationFn: insightFn });

  const priceSeries = useMemo(() => {
    if (!data) return [];
    return Object.keys(data.prices)
      .sort()
      .map((y) => ({
        year: Number(y),
        houses: data.prices[y].all_houses.median,
        terraced: data.prices[y].terraced.median,
        detached: data.prices[y].detached.median,
        apartments: data.prices[y].apartments.median,
        transactions: data.prices[y].all_houses.count,
      }));
  }, [data]);

  const popSeries = useMemo(() => {
    if (!data) return [];
    return Object.keys(data.population)
      .sort()
      .map((y) => ({
        year: Number(y),
        population: data.population[y].population,
        density: data.population[y].density ? Math.round(data.population[y].density!) : null,
      }));
  }, [data]);

  const latest = useMemo(() => {
    if (!data) return null;
    const py = Object.keys(data.prices).sort();
    const lastPriceYear = py[py.length - 1];
    const popYears = Object.keys(data.population).sort();
    const lastPopYear = popYears[popYears.length - 1];
    const cur = lastPriceYear ? data.prices[lastPriceYear] : null;
    const pop = lastPopYear ? data.population[lastPopYear] : null;
    const first = py[0] ? data.prices[py[0]].all_houses.median : null;
    const last = cur?.all_houses.median ?? null;
    const growth = first && last ? ((last - first) / first) * 100 : null;
    const yoy = py.length >= 2
      ? (() => {
          const a = data.prices[py[py.length - 2]].all_houses.median;
          const b = last;
          return a && b ? ((b - a) / a) * 100 : null;
        })()
      : null;
    return { cur, pop, lastPriceYear, lastPopYear, growth, yoy };
  }, [data]);

  if (isLoading || !data) {
    return (
      <div className="mx-auto max-w-7xl px-4 pt-10">
        <div className="glass h-40 animate-pulse rounded-3xl" />
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="glass h-40 animate-pulse rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 pt-10">
      <Link to="/" className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-3 w-3" /> Back to explorer
      </Link>

      <motion.header
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="glass mt-4 grid grid-cols-1 gap-6 rounded-3xl p-6 md:grid-cols-[1.2fr_1fr] md:p-8"
      >
        <div className="min-w-0">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted-foreground">
            <MapPin className="h-3 w-3" /> REFNIS {data.refnis} · Belgium
          </div>
          <h1 className="mt-3 truncate text-4xl font-semibold tracking-tight md:text-6xl">{data.name}</h1>
          <p className="mt-2 text-muted-foreground">
            {data.name_fr && data.name_fr !== data.name ? `${data.name_fr} · ` : ""}
            {data.sectors.length} statistical sectors mapped.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Kpi icon={<HomeIcon className="h-4 w-4" />} label={`Median (${latest?.lastPriceYear ?? "—"})`}
              value={formatEUR(latest?.cur?.all_houses.median)} />
            <Kpi icon={<Building2 className="h-4 w-4" />} label="Apartments"
              value={formatEUR(latest?.cur?.apartments.median)} />
            <Kpi icon={<Users className="h-4 w-4" />} label={`Population (${latest?.lastPopYear ?? "—"})`}
              value={formatNum(latest?.pop?.population)} />
            <Kpi label="YoY change"
              value={latest?.yoy != null ? `${latest.yoy >= 0 ? "+" : ""}${latest.yoy.toFixed(1)}%` : "—"}
              accent={latest?.yoy != null ? (latest.yoy >= 0 ? "up" : "down") : undefined} />
          </div>
        </div>

        <div className="glass-strong flex flex-col justify-between rounded-2xl p-5">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
              <Sparkles className="h-3 w-3" /> AI Market Brief
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              Generate an investor-grade summary of price dynamics, demographics, outlook & risks.
            </p>
          </div>
          <button
            disabled={insight.isPending}
            onClick={() =>
              insight.mutate({
                data: {
                  name: data.name,
                  refnis: data.refnis,
                  population: latest?.pop?.population ?? null,
                  density: latest?.pop?.density ?? null,
                  medianPrice: latest?.cur?.all_houses.median ?? null,
                  priceTrend: priceSeries.map((s) => ({ year: s.year, median: s.houses ?? null })),
                  popTrend: popSeries.map((s) => ({ year: s.year, population: s.population ?? null })),
                },
              })
            }
            className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[oklch(var(--aurora-1))] to-[oklch(var(--aurora-2))] px-4 py-2.5 text-sm font-medium text-white shadow-lg transition hover:opacity-95 disabled:opacity-60"
          >
            <Sparkles className="h-4 w-4" />
            {insight.isPending ? "Analyzing…" : insight.data ? "Regenerate brief" : "Generate AI brief"}
          </button>
          {insight.data && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 max-h-72 overflow-auto rounded-xl border border-white/10 bg-black/20 p-4 text-sm leading-relaxed whitespace-pre-wrap"
            >
              {insight.data.text}
            </motion.div>
          )}
          {insight.error && (
            <div className="mt-3 text-xs text-destructive">Couldn't generate. Try again.</div>
          )}
        </div>
      </motion.header>

      <section className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ChartCard title="Median price by year" subtitle="All houses · €">
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={priceSeries}>
              <defs>
                <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.7 0.25 300)" stopOpacity={0.7} />
                  <stop offset="100%" stopColor="oklch(0.7 0.25 300)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 0.06)" />
              <XAxis dataKey="year" stroke="oklch(1 0 0 / 0.4)" fontSize={11} />
              <YAxis stroke="oklch(1 0 0 / 0.4)" fontSize={11} tickFormatter={(v) => `${Math.round(v/1000)}k`} />
              <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => formatEUR(v)} />
              <Area type="monotone" dataKey="houses" stroke="oklch(0.75 0.2 295)" fill="url(#g1)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="By property type" subtitle="Median € comparison">
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={priceSeries}>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 0.06)" />
              <XAxis dataKey="year" stroke="oklch(1 0 0 / 0.4)" fontSize={11} />
              <YAxis stroke="oklch(1 0 0 / 0.4)" fontSize={11} tickFormatter={(v) => `${Math.round(v/1000)}k`} />
              <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => formatEUR(v)} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Line dataKey="terraced" stroke="oklch(0.72 0.2 220)" strokeWidth={2} dot={false} name="Terraced" />
              <Line dataKey="detached" stroke="oklch(0.78 0.2 170)" strokeWidth={2} dot={false} name="Detached" />
              <Line dataKey="apartments" stroke="oklch(0.8 0.18 60)" strokeWidth={2} dot={false} name="Apartments" />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Transactions per year" subtitle="Market liquidity">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={priceSeries}>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 0.06)" />
              <XAxis dataKey="year" stroke="oklch(1 0 0 / 0.4)" fontSize={11} />
              <YAxis stroke="oklch(1 0 0 / 0.4)" fontSize={11} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="transactions" fill="oklch(0.7 0.25 300)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Population trend" subtitle="Inhabitants & density /km²">
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={popSeries}>
              <defs>
                <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.78 0.2 170)" stopOpacity={0.6} />
                  <stop offset="100%" stopColor="oklch(0.78 0.2 170)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 0.06)" />
              <XAxis dataKey="year" stroke="oklch(1 0 0 / 0.4)" fontSize={11} />
              <YAxis stroke="oklch(1 0 0 / 0.4)" fontSize={11} />
              <Tooltip contentStyle={tooltipStyle} />
              <Area type="monotone" dataKey="population" stroke="oklch(0.78 0.2 170)" fill="url(#g2)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
      </section>

      {data.sectors.length > 0 && (
        <section className="mt-6">
          <div className="glass rounded-3xl p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="text-base font-semibold">Statistical sectors</h3>
                <p className="text-xs text-muted-foreground">{data.sectors.length} active neighborhoods</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-4">
              {data.sectors.slice(0, 24).map((s) => (
                <div key={s.code} className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-sm">
                  <div className="truncate font-medium">{s.name ?? s.code}</div>
                  <div className="mt-1 flex items-center justify-between text-xs text-muted-foreground">
                    <span>{formatNum(s.population)} pop.</span>
                    <span>{s.area_hm2 ? `${s.area_hm2} hm²` : ""}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

const tooltipStyle = {
  background: "oklch(0.18 0.04 270 / 0.9)",
  border: "1px solid oklch(1 0 0 / 0.1)",
  borderRadius: 12,
  fontSize: 12,
  color: "white",
};

function Kpi({
  icon, label, value, accent,
}: { icon?: React.ReactNode; label: string; value: string; accent?: "up" | "down" }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
      <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-muted-foreground">
        {icon} {label}
      </div>
      <div className={`mt-1 text-lg font-semibold tracking-tight ${
        accent === "up" ? "text-emerald-400" : accent === "down" ? "text-rose-400" : ""
      }`}>
        {value}
      </div>
    </div>
  );
}

function ChartCard({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass rounded-3xl p-5"
    >
      <div className="mb-3">
        <div className="text-sm font-semibold">{title}</div>
        {subtitle && <div className="text-xs text-muted-foreground">{subtitle}</div>}
      </div>
      {children}
    </motion.div>
  );
}