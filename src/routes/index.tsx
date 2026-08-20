import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { Search, TrendingUp, Users, MapPin, ArrowUpRight, Navigation } from "lucide-react";
import { loadIndex, formatEUR, formatNum, resolveMunicipalityFromAddress, type IndexRow } from "@/lib/data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aurora·RE — Belgium Real Estate Intelligence" },
      { name: "description", content: "Search any Belgian municipality and get AI-powered market intelligence." },
    ],
  }),
  component: Home,
});

function Home() {
  const { data, isLoading } = useQuery({ queryKey: ["index"], queryFn: loadIndex });
  const [q, setQ] = useState("");
  const [highlight, setHighlight] = useState(-1);
  const [addressInput, setAddressInput] = useState("");
  const [addressError, setAddressError] = useState("");
  const [isResolvingAddress, setIsResolvingAddress] = useState(false);
  const router = useRouter();

  const filtered = useMemo(() => {
    const rows = (data ?? []).filter((r) => r.median_price != null);
    if (!q.trim()) return rows.slice(0, 12);
    const ql = q.toLowerCase();
    return rows.filter((r) => r.name?.toLowerCase().includes(ql) || r.refnis.includes(ql)).slice(0, 24);
  }, [data, q]);

  const stats = useMemo(() => {
    const rows = (data ?? []).filter((r) => r.median_price);
    if (!rows.length) return null;
    const med = rows.map((r) => r.median_price!).sort((a, b) => a - b);
    const pop = rows.reduce((s, r) => s + (r.population ?? 0), 0);
    return {
      municipalities: rows.length,
      medianPrice: med[Math.floor(med.length / 2)],
      maxPrice: med[med.length - 1],
      population: pop,
    };
  }, [data]);

  const handleAddressSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = addressInput.trim();
    if (!trimmed) {
      setAddressError("Enter a Belgian street address or municipality.");
      return;
    }

    setIsResolvingAddress(true);
    setAddressError("");

    try {
      const match = await resolveMunicipalityFromAddress(trimmed);
      if (!match) {
        setAddressError("We couldn’t match that address to a Belgian municipality. Try a clearer address, street + city, or municipality name.");
        return;
      }

      router.navigate({ to: "/m/$refnis", params: { refnis: match.refnis } });
    } catch {
      setAddressError("The address lookup failed. Please try a different Belgian address.");
    } finally {
      setIsResolvingAddress(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 pt-10 md:pt-20">
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="text-center"
      >
        <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          AI gateway online · Belgian housing dataset loaded
        </div>
        <h1 className="text-balance text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">
          The intelligence layer for
          <br />
          <span className="text-gradient font-[Instrument_Serif] italic">Belgian real estate.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-balance text-muted-foreground">
          Search any of {stats?.municipalities ?? "650+"} municipalities and instantly explore prices, demographics,
          neighborhoods, and AI-generated investment briefs.
        </p>
      </motion.section>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.7 }}
        className="mx-auto mt-10 max-w-2xl space-y-4"
      >
        <form onSubmit={handleAddressSubmit} className="glass rounded-2xl p-3 shadow-2xl">
          <label className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            Address lookup
          </label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="flex flex-1 items-center gap-3 rounded-xl border border-white/10 bg-black/5 px-3 py-2.5">
              <Navigation className="h-4 w-4 text-muted-foreground" />
              <input
                value={addressInput}
                onChange={(event) => setAddressInput(event.target.value)}
                placeholder="Rue de la Loi 1, Brussels 1000"
                className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground/70"
              />
            </div>
            <button
              type="submit"
              disabled={isResolvingAddress || !addressInput.trim()}
              className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[oklch(var(--aurora-1))] to-[oklch(var(--aurora-2))] px-4 py-2.5 text-sm font-medium text-white disabled:opacity-60"
            >
              {isResolvingAddress ? "Checking…" : "Get municipality price"}
            </button>
          </div>
          {addressError && <p className="mt-2 text-xs text-destructive">{addressError}</p>}
        </form>

        <div className="relative mx-auto">
          <div className="glass flex items-center gap-3 rounded-2xl px-5 py-4 shadow-2xl">
            <Search className="h-5 w-5 text-muted-foreground" />
            <input
              autoFocus
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setHighlight(-1);
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") {
                  e.preventDefault();
                  setHighlight((h) => Math.min(h + 1, filtered.length - 1));
                } else if (e.key === "ArrowUp") {
                  e.preventDefault();
                  setHighlight((h) => Math.max(h - 1, 0));
                } else if (e.key === "Enter") {
                  if (highlight >= 0 && filtered[highlight]) {
                    const ref = filtered[highlight].refnis;
                    router.navigate({ to: "/m/$refnis", params: { refnis: ref } });
                  }
                }
              }}
              placeholder="Search Antwerpen, Gent, Brussels, 1000 …"
              className="w-full bg-transparent text-lg outline-none placeholder:text-muted-foreground/70"
            />
            <kbd className="hidden rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-xs text-muted-foreground md:inline">⌘K</kbd>
          </div>

          {q.trim() && filtered.length > 0 && (
            <ul className="absolute z-20 mt-2 max-h-64 w-full overflow-auto rounded-2xl border border-white/10 bg-background/90 p-1">
              {filtered.slice(0, 8).map((r, i) => (
                <li key={r.refnis} className={`rounded-md p-2 ${i === highlight ? "bg-white/5" : "hover:bg-white/3"}`}>
                  <Link to="/m/$refnis" params={{ refnis: r.refnis }} className="block w-full">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm font-medium">{r.name}</div>
                        <div className="text-xs text-muted-foreground">REFNIS {r.refnis}</div>
                      </div>
                      <div className="text-sm text-muted-foreground">{formatEUR(r.median_price)}</div>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </motion.div>

      {stats && (
        <section className="mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-3 md:grid-cols-4">
          <KpiCard label="Municipalities" value={formatNum(stats.municipalities)} icon={<MapPin className="h-4 w-4" />} />
          <KpiCard label="Median price" value={formatEUR(stats.medianPrice)} icon={<TrendingUp className="h-4 w-4" />} />
          <KpiCard label="Top price" value={formatEUR(stats.maxPrice)} icon={<ArrowUpRight className="h-4 w-4" />} />
          <KpiCard label="Population" value={formatNum(stats.population)} icon={<Users className="h-4 w-4" />} />
        </section>
      )}

      <section className="mt-16">
        <div className="mb-4 flex items-end justify-between">
          <h2 className="text-lg font-semibold tracking-tight">
            {q ? "Results" : "Featured municipalities"}
          </h2>
          <span className="text-xs text-muted-foreground">{filtered.length} shown</span>
        </div>
        {isLoading ? (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="glass h-36 animate-pulse rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((r, i) => <MuniCard key={r.refnis} r={r} i={i} />)}
          </div>
        )}
      </section>
    </div>
  );
}

function KpiCard({ label, value, icon }: { label: string; value: string; icon: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass rounded-2xl p-4"
    >
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>{label}</span>
        <span className="grid h-7 w-7 place-items-center rounded-lg bg-white/5">{icon}</span>
      </div>
      <div className="mt-2 text-2xl font-semibold tracking-tight">{value}</div>
    </motion.div>
  );
}

function MuniCard({ r, i }: { r: IndexRow; i: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.03 * i, duration: 0.5 }}
      whileHover={{ y: -4, rotateX: 1.5, rotateY: -1.5 }}
      style={{ transformStyle: "preserve-3d" }}
    >
      <Link
        to="/m/$refnis"
        params={{ refnis: r.refnis }}
        className="glass group flex flex-col gap-3 rounded-2xl p-5 transition hover:border-white/30"
      >
        <div className="flex items-start justify-between">
          <div>
            <div className="text-xs text-muted-foreground">REFNIS {r.refnis}</div>
            <div className="text-lg font-semibold tracking-tight">{r.name}</div>
          </div>
          <ArrowUpRight className="h-4 w-4 text-muted-foreground transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
        </div>
        <div className="grid grid-cols-3 gap-2 text-xs">
          <Stat label="Median" value={formatEUR(r.median_price)} accent />
          <Stat label="Pop." value={formatNum(r.population)} />
          <Stat label="Density" value={r.density ? `${Math.round(r.density)}/km²` : "—"} />
        </div>
      </Link>
    </motion.div>
  );
}

function Stat({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-2">
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className={`mt-0.5 truncate font-medium ${accent ? "text-gradient" : ""}`}>{value}</div>
    </div>
  );
}
