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

const MUNICIPALITY_ALIASES: Record<string, string[]> = {
  brussel: ["brussels", "bruxelles", "brussels capital", "brussels-hoofdstedelijk", "brussels-hoofdstad"],
  antwerpen: ["antwerp"],
  gent: ["ghent", "gand"],
  liege: ["liège", "luik"],
  namur: ["namen"],
  brugge: ["bruges"],
  mons: ["berg", "bergen"],
  tournai: ["doornik", "doornik"],
};

function normalizeMunicipalityToken(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function canonicalizeMunicipalityName(value: string) {
  const normalized = normalizeMunicipalityToken(value);
  if (!normalized) return "";

  const aliasEntries = Object.entries(MUNICIPALITY_ALIASES);
  for (const [canonical, aliases] of aliasEntries) {
    if (normalized === canonical || aliases.some((alias) => normalized === normalizeMunicipalityToken(alias))) {
      return canonical;
    }
    if (normalized.includes(canonical) || aliases.some((alias) => normalized.includes(normalizeMunicipalityToken(alias)))) {
      return canonical;
    }
  }

  return normalized;
}

function isMunicipalityMatch(rowName: string, candidateText: string) {
  const rowCanon = canonicalizeMunicipalityName(rowName);
  const candidateCanon = canonicalizeMunicipalityName(candidateText);

  if (!rowCanon || !candidateCanon) return false;

  return rowCanon === candidateCanon || rowCanon.includes(candidateCanon) || candidateCanon.includes(rowCanon);
}

function extractAddressCandidates(result: any): string[] {
  const address = result?.address ?? {};
  return Array.from(
    new Set(
      [
        result?.address?.municipality,
        result?.address?.city,
        result?.address?.town,
        result?.address?.village,
        result?.address?.suburb,
        result?.address?.borough,
        result?.display_name,
        result?.name,
      ]
        .filter(Boolean)
        .map(String),
    ),
  );
}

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

export async function resolveMunicipalityFromAddress(address: string): Promise<IndexRow | null> {
  const trimmed = address.trim();
  if (!trimmed) return null;

  const rows = await loadIndex();
  const direct = rows.find((row) => isMunicipalityMatch(row.name, trimmed));
  if (direct) return direct;

  try {
    const params = new URLSearchParams({
      format: "jsonv2",
      countrycodes: "be",
      limit: "5",
      addressdetails: "1",
      q: trimmed,
    });

    const response = await fetch(`https://nominatim.openstreetmap.org/search?${params.toString()}`, {
      headers: { Accept: "application/json" },
    });

    if (!response.ok) return null;

    const geocoded = (await response.json()) as Array<Record<string, any>>;
    for (const result of geocoded ?? []) {
      const candidates = extractAddressCandidates(result);
      for (const candidate of candidates) {
        const match = rows.find((row) => isMunicipalityMatch(row.name, candidate));
        if (match) return match;
      }
    }
  } catch {
    return null;
  }

  return null;
}

export function formatEUR(n: number | null | undefined) {
  if (n == null) return "—";
  return new Intl.NumberFormat("en-BE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);
}

export function formatNum(n: number | null | undefined) {
  if (n == null) return "—";
  return new Intl.NumberFormat("en-BE", { maximumFractionDigits: 0 }).format(n);
}