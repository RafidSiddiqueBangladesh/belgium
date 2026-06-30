export type IndexRow = {
  refnis: string;
  name: string;
  population: number | null;
  median_price: number | null;
  density: number | null;
};

export type YearStats = { count: number | null; median: number | null; q1: number | null; q3: number | null };
export type Municipality = {
  refnis: string;
  name: string;
  name_fr?: string | null;
  name_nl?: string | null;
  population: Record<string, { population: number | null; size_km2: number | null; density: number | null }>;
  prices: Record<string, {
    all_houses: YearStats;
    terraced: YearStats;
    detached: YearStats;
    apartments: YearStats;
  }>;
  sectors: Array<{ code: string; population: number | null; area_hm2: number | null; name: string | null }>;
};

let _index: Promise<IndexRow[]> | null = null;
export function loadIndex(): Promise<IndexRow[]> {
  if (!_index) _index = fetch("/data/index.json").then((r) => r.json());
  return _index;
}

export function loadMunicipality(refnis: string): Promise<Municipality> {
  return fetch(`/data/m/${refnis}.json`).then((r) => {
    if (!r.ok) throw new Error("Not found");
    return r.json();
  });
}

export function formatEUR(n: number | null | undefined) {
  if (n == null) return "—";
  return new Intl.NumberFormat("en-BE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);
}

export function formatNum(n: number | null | undefined) {
  if (n == null) return "—";
  return new Intl.NumberFormat("en-BE", { maximumFractionDigits: 0 }).format(n);
}