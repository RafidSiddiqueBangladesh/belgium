import { o as __toESM } from "../_runtime.mjs";
import { i as TSS_SERVER_FUNCTION, l as createServerFn } from "./esm-TvEv1dBj.mjs";
import { Dt as objectType, Et as numberType, Ot as stringType, Tt as arrayType } from "../_libs/@ai-sdk/gateway+[...].mjs";
import { t as getServerFnById } from "../__23tanstack-start-server-fn-resolver-DzLpqDlq.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { a as require_jsx_runtime, i as QueryClientProvider, n as useQuery, o as require_react, r as useQueries, t as useMutation } from "../_libs/react+tanstack__react-query.mjs";
import { c as createFileRoute, d as isRedirect, f as useRouter, i as HeadContent, l as createRootRouteWithContext, o as createRouter, r as Scripts, s as Outlet, u as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Send, c as Moon, d as ArrowUpRight, f as ArrowLeft, i as Sun, l as MapPin, m as House, n as Users, o as Search, p as Sparkles, r as TrendingUp, s as Plus, t as X, u as Building2 } from "../_libs/lucide-react.mjs";
import { t as motion } from "../_libs/framer-motion.mjs";
import { a as XAxis, c as CartesianGrid, d as Tooltip, f as Legend, i as YAxis, l as Bar, n as BarChart, o as Area, r as LineChart, s as Line, t as AreaChart, u as ResponsiveContainer } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-C5dhp0ge.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-D2heRDsU.css";
function reportError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__projectEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
}
var ThemeCtx = (0, import_react.createContext)({
	theme: "dark",
	toggle: () => {}
});
function ThemeProvider({ children }) {
	const [theme, setTheme] = (0, import_react.useState)("dark");
	(0, import_react.useEffect)(() => {
		const initial = (typeof localStorage !== "undefined" && localStorage.getItem("theme")) ?? "dark";
		setTheme(initial);
		document.documentElement.classList.toggle("dark", initial === "dark");
	}, []);
	const toggle = () => {
		setTheme((t) => {
			const next = t === "dark" ? "light" : "dark";
			document.documentElement.classList.toggle("dark", next === "dark");
			try {
				localStorage.setItem("theme", next);
			} catch {}
			return next;
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeCtx.Provider, {
		value: {
			theme,
			toggle
		},
		children
	});
}
var useTheme = () => (0, import_react.useContext)(ThemeCtx);
function SiteHeader() {
	const { theme, toggle } = useTheme();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: "sticky top-0 z-50 px-4 pt-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "glass mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-5 py-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "flex items-center gap-2 font-semibold tracking-tight",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-[oklch(var(--aurora-1))] to-[oklch(var(--aurora-2))] text-white shadow-lg",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-base",
						children: ["Aurora", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-gradient",
							children: "·RE"
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "hidden items-center gap-1 text-sm md:flex",
					children: [
						{
							to: "/",
							label: "Explore"
						},
						{
							to: "/compare",
							label: "Compare"
						},
						{
							to: "/assistant",
							label: "AI Assistant"
						}
					].map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: l.to,
						activeOptions: { exact: true },
						className: "rounded-full px-4 py-1.5 text-muted-foreground transition hover:bg-white/10 hover:text-foreground",
						activeProps: { className: "bg-white/10 text-foreground" },
						children: l.label
					}, l.to))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: toggle,
					"aria-label": "Toggle theme",
					className: "grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 transition hover:bg-white/10",
					children: theme === "dark" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "h-4 w-4" })
				})
			]
		})
	});
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$4 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Aurora·RE — Belgium Real Estate Intelligence" },
			{
				name: "description",
				content: "AI-powered intelligence for the Belgian housing market: prices, demographics, forecasts."
			},
			{
				property: "og:title",
				content: "Aurora·RE — Belgium Real Estate Intelligence"
			},
			{
				property: "og:description",
				content: "AI-powered intelligence for the Belgian housing market."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary"
			},
			{
				name: "twitter:site",
				content: "@AuroraRE"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&display=swap"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$4.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "aurora-bg relative min-h-screen font-[Inter,system-ui,sans-serif]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
					className: "relative z-10",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
					className: "relative z-10 mt-24 px-4 pb-10 text-center text-xs text-muted-foreground",
					children: "Aurora·RE — data: Statbel (Belgium). For research & demonstration."
				})
			]
		}) })
	});
}
var _index = null;
function loadIndex() {
	if (!_index) _index = fetch("/data/index.json").then((r) => r.json());
	return _index;
}
function loadMunicipality(refnis) {
	return fetch(`/data/m/${refnis}.json`).then((r) => {
		if (!r.ok) throw new Error("Not found");
		return r.json();
	});
}
function formatEUR(n) {
	if (n == null) return "—";
	return new Intl.NumberFormat("en-BE", {
		style: "currency",
		currency: "EUR",
		maximumFractionDigits: 0
	}).format(n);
}
function formatNum(n) {
	if (n == null) return "—";
	return new Intl.NumberFormat("en-BE", { maximumFractionDigits: 0 }).format(n);
}
var Route$3 = createFileRoute("/compare")({
	head: () => ({ meta: [{ title: "Compare municipalities · Aurora·RE" }] }),
	component: Compare
});
var PALETTE = [
	"oklch(0.72 0.22 295)",
	"oklch(0.72 0.2 220)",
	"oklch(0.78 0.2 170)",
	"oklch(0.8 0.18 60)",
	"oklch(0.7 0.22 25)"
];
function Compare() {
	const { data: idx } = useQuery({
		queryKey: ["index"],
		queryFn: loadIndex
	});
	const [selected, setSelected] = (0, import_react.useState)([]);
	const [q, setQ] = (0, import_react.useState)("");
	const datasets = useQueries({ queries: selected.map((refnis) => ({
		queryKey: ["m", refnis],
		queryFn: () => loadMunicipality(refnis)
	})) });
	const merged = (0, import_react.useMemo)(() => {
		const years = /* @__PURE__ */ new Set();
		datasets.forEach((d) => d.data && Object.keys(d.data.prices).forEach((y) => years.add(Number(y))));
		return Array.from(years).sort().map((year) => {
			const row = { year };
			datasets.forEach((d) => {
				if (!d.data) return;
				row[d.data.name] = d.data.prices[year]?.all_houses.median ?? null;
			});
			return row;
		});
	}, [datasets]);
	const filteredOptions = (0, import_react.useMemo)(() => {
		if (!idx) return [];
		const ql = q.toLowerCase();
		return idx.filter((r) => r.median_price != null && !selected.includes(r.refnis)).filter((r) => !q || r.name.toLowerCase().includes(ql)).slice(0, 8);
	}, [
		idx,
		q,
		selected
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-7xl px-4 pt-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.h1, {
				initial: {
					opacity: 0,
					y: 10
				},
				animate: {
					opacity: 1,
					y: 0
				},
				className: "text-4xl font-semibold tracking-tight md:text-5xl",
				children: ["Compare ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-gradient font-[Instrument_Serif] italic",
					children: "markets"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-muted-foreground",
				children: "Stack up to 5 municipalities side by side."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "glass mt-6 rounded-2xl p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [selected.map((ref, i) => {
						const m = datasets[i]?.data;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "h-2 w-2 rounded-full",
									style: { background: PALETTE[i] }
								}),
								m?.name ?? ref,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => setSelected((s) => s.filter((x) => x !== ref)),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3 w-3" })
								})
							]
						}, ref);
					}), selected.length < 5 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: q,
						onChange: (e) => setQ(e.target.value),
						placeholder: "Add municipality…",
						className: "min-w-[180px] flex-1 bg-transparent px-2 py-1 text-sm outline-none placeholder:text-muted-foreground"
					})]
				}), q && filteredOptions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 flex flex-wrap gap-2 border-t border-white/10 pt-3",
					children: filteredOptions.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => {
							setSelected((s) => [...s, o.refnis]);
							setQ("");
						},
						className: "inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs hover:bg-white/10",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3 w-3" }),
							" ",
							o.name,
							" · ",
							formatEUR(o.median_price)
						]
					}, o.refnis))
				})]
			}),
			selected.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "glass mt-6 rounded-3xl p-12 text-center text-muted-foreground",
				children: "Add municipalities above to start comparing."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "glass mt-6 rounded-3xl p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-sm font-semibold",
						children: "Median price trajectory"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs text-muted-foreground",
						children: "All houses · €"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
					width: "100%",
					height: 320,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LineChart, {
						data: merged,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
								strokeDasharray: "3 3",
								stroke: "oklch(1 0 0 / 0.06)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
								dataKey: "year",
								stroke: "oklch(1 0 0 / 0.4)",
								fontSize: 11
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
								stroke: "oklch(1 0 0 / 0.4)",
								fontSize: 11,
								tickFormatter: (v) => `${Math.round(v / 1e3)}k`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
								contentStyle: {
									background: "oklch(0.18 0.04 270 / 0.9)",
									border: "1px solid oklch(1 0 0 / 0.1)",
									borderRadius: 12,
									fontSize: 12
								},
								formatter: (v) => formatEUR(v)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, { wrapperStyle: { fontSize: 11 } }),
							datasets.map((d, i) => d.data && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
								dataKey: d.data.name,
								stroke: PALETTE[i],
								strokeWidth: 2,
								dot: false,
								connectNulls: true
							}, d.data.refnis))
						]
					})
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3",
				children: datasets.map((d, i) => d.data && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "glass rounded-2xl p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "h-2 w-2 rounded-full",
							style: { background: PALETTE[i] }
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-semibold",
							children: d.data.name
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 grid grid-cols-2 gap-2 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, {
								label: "Median",
								value: formatEUR(latestPrice(d.data))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, {
								label: "Population",
								value: formatNum(latestPop(d.data))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, {
								label: "Density",
								value: latestDensity(d.data) ? `${Math.round(latestDensity(d.data))}/km²` : "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, {
								label: "10y growth",
								value: tenYearGrowth(d.data)
							})
						]
					})]
				}, d.data.refnis))
			})] })
		]
	});
}
function Cell({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-lg border border-white/10 bg-white/[0.03] p-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "text-[10px] uppercase tracking-wider text-muted-foreground",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-0.5 truncate font-medium",
			children: value
		})]
	});
}
function latestPrice(m) {
	const ys = Object.keys(m.prices).sort();
	return ys.length ? m.prices[ys[ys.length - 1]].all_houses.median : null;
}
function latestPop(m) {
	const ys = Object.keys(m.population).sort();
	return ys.length ? m.population[ys[ys.length - 1]].population : null;
}
function latestDensity(m) {
	const ys = Object.keys(m.population).sort();
	return ys.length ? m.population[ys[ys.length - 1]].density : null;
}
function tenYearGrowth(m) {
	const ys = Object.keys(m.prices).sort();
	if (ys.length < 2) return "—";
	const a = m.prices[ys[0]].all_houses.median;
	const b = m.prices[ys[ys.length - 1]].all_houses.median;
	if (!a || !b) return "—";
	const g = (b - a) / a * 100;
	return `${g >= 0 ? "+" : ""}${g.toFixed(1)}%`;
}
function useServerFn(serverFn) {
	const router = useRouter();
	return import_react.useCallback(async (...args) => {
		try {
			const res = await serverFn(...args);
			if (isRedirect(res)) throw res;
			return res;
		} catch (err) {
			if (isRedirect(err)) {
				err.options._fromLocation = router.stores.location.get();
				return router.navigate(router.resolveRedirect(err).options);
			}
			throw err;
		}
	}, [router, serverFn]);
}
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var InsightInput = objectType({
	name: stringType(),
	refnis: stringType(),
	population: numberType().nullable().optional(),
	density: numberType().nullable().optional(),
	medianPrice: numberType().nullable().optional(),
	priceTrend: arrayType(objectType({
		year: numberType(),
		median: numberType().nullable()
	})).default([]),
	popTrend: arrayType(objectType({
		year: numberType(),
		population: numberType().nullable()
	})).default([])
});
var generateMarketInsight = createServerFn({ method: "POST" }).inputValidator((input) => InsightInput.parse(input)).handler(createSsrRpc("948d58a503d69b74208d918c412137c694d840fcf715b08312261ff59e22c8c1"));
var ChatInput = objectType({
	question: stringType().min(1),
	context: stringType().optional()
});
var askAssistant = createServerFn({ method: "POST" }).inputValidator((input) => ChatInput.parse(input)).handler(createSsrRpc("c291f2b264a8df20193c647ec8f8f26a302b159ba64d3c2e10c7ecf9b6a99e5a"));
var Route$2 = createFileRoute("/assistant")({
	head: () => ({ meta: [{ title: "AI Assistant · Aurora·RE" }] }),
	component: Assistant
});
var SUGGESTIONS = [
	"Should I invest in Antwerpen apartments?",
	"Which Flemish cities had the strongest price growth?",
	"Compare Gent and Brugge for buy-to-let.",
	"Are Brussels prices likely to rise next year?"
];
function Assistant() {
	const [messages, setMessages] = (0, import_react.useState)([]);
	const [input, setInput] = (0, import_react.useState)("");
	const m = useMutation({
		mutationFn: useServerFn(askAssistant),
		onSuccess: (d) => setMessages((ms) => [...ms, {
			role: "ai",
			text: d.text
		}])
	});
	const submit = (q) => {
		if (!q.trim() || m.isPending) return;
		setMessages((ms) => [...ms, {
			role: "user",
			text: q
		}]);
		m.mutate({ data: { question: q } });
		setInput("");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl px-4 pt-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			initial: {
				opacity: 0,
				y: 10
			},
			animate: {
				opacity: 1,
				y: 0
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3 w-3" }), " Aurora AI · Belgian housing market"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
				className: "mt-3 text-4xl font-semibold tracking-tight md:text-5xl",
				children: ["Ask anything about ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-gradient font-[Instrument_Serif] italic",
					children: "the market."
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "glass mt-8 rounded-3xl p-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-h-[280px] flex-col gap-3",
				children: [messages.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-2",
					children: SUGGESTIONS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => submit(s),
						className: "rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-muted-foreground hover:bg-white/10 hover:text-foreground",
						children: s
					}, s))
				}) : messages.map((msg, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
					initial: {
						opacity: 0,
						y: 6
					},
					animate: {
						opacity: 1,
						y: 0
					},
					className: `max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-relaxed ${msg.role === "user" ? "ml-auto bg-gradient-to-br from-[oklch(var(--aurora-1))] to-[oklch(var(--aurora-2))] text-white" : "border border-white/10 bg-white/[0.04]"}`,
					children: msg.text
				}, i)), m.isPending && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "inline-flex items-center gap-2 text-sm text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2 w-2 animate-pulse rounded-full bg-emerald-400" }), " Thinking…"]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: (e) => {
					e.preventDefault();
					submit(input);
				},
				className: "mt-4 flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: input,
					onChange: (e) => setInput(e.target.value),
					placeholder: "Ask about prices, neighborhoods, ROI…",
					className: "flex-1 bg-transparent px-1 py-1 outline-none"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					disabled: m.isPending || !input.trim(),
					className: "grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-[oklch(var(--aurora-1))] to-[oklch(var(--aurora-2))] text-white disabled:opacity-50",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "h-4 w-4" })
				})]
			})]
		})]
	});
}
var Route$1 = createFileRoute("/")({
	head: () => ({ meta: [{ title: "Aurora·RE — Belgium Real Estate Intelligence" }, {
		name: "description",
		content: "Search any Belgian municipality and get AI-powered market intelligence."
	}] }),
	component: Home$1
});
function Home$1() {
	const { data, isLoading } = useQuery({
		queryKey: ["index"],
		queryFn: loadIndex
	});
	const [q, setQ] = (0, import_react.useState)("");
	const [highlight, setHighlight] = (0, import_react.useState)(-1);
	const router = useRouter();
	const filtered = (0, import_react.useMemo)(() => {
		const rows = (data ?? []).filter((r) => r.median_price != null);
		if (!q.trim()) return rows.slice(0, 12);
		const ql = q.toLowerCase();
		return rows.filter((r) => r.name?.toLowerCase().includes(ql) || r.refnis.includes(ql)).slice(0, 24);
	}, [data, q]);
	const stats = (0, import_react.useMemo)(() => {
		const rows = (data ?? []).filter((r) => r.median_price);
		if (!rows.length) return null;
		const med = rows.map((r) => r.median_price).sort((a, b) => a - b);
		const pop = rows.reduce((s, r) => s + (r.population ?? 0), 0);
		return {
			municipalities: rows.length,
			medianPrice: med[Math.floor(med.length / 2)],
			maxPrice: med[med.length - 1],
			population: pop
		};
	}, [data]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-7xl px-4 pt-10 md:pt-20",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.section, {
				initial: {
					opacity: 0,
					y: 20
				},
				animate: {
					opacity: 1,
					y: 0
				},
				transition: {
					duration: .7,
					ease: [
						.22,
						1,
						.36,
						1
					]
				},
				className: "text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-muted-foreground backdrop-blur",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" }), "AI gateway online · Belgian housing dataset loaded"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "text-balance text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl",
						children: [
							"The intelligence layer for",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gradient font-[Instrument_Serif] italic",
								children: "Belgian real estate."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mx-auto mt-6 max-w-xl text-balance text-muted-foreground",
						children: [
							"Search any of ",
							stats?.municipalities ?? "650+",
							" municipalities and instantly explore prices, demographics, neighborhoods, and AI-generated investment briefs."
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				initial: {
					opacity: 0,
					y: 30
				},
				animate: {
					opacity: 1,
					y: 0
				},
				transition: {
					delay: .15,
					duration: .7
				},
				className: "mx-auto mt-10 max-w-2xl",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative mx-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass flex items-center gap-3 rounded-2xl px-5 py-4 shadow-2xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-5 w-5 text-muted-foreground" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								autoFocus: true,
								value: q,
								onChange: (e) => {
									setQ(e.target.value);
									setHighlight(-1);
								},
								onKeyDown: (e) => {
									if (e.key === "ArrowDown") {
										e.preventDefault();
										setHighlight((h) => Math.min(h + 1, filtered.length - 1));
									} else if (e.key === "ArrowUp") {
										e.preventDefault();
										setHighlight((h) => Math.max(h - 1, 0));
									} else if (e.key === "Enter") {
										if (highlight >= 0 && filtered[highlight]) {
											const ref = filtered[highlight].refnis;
											router.navigate({
												to: "/m/$refnis",
												params: { refnis: ref }
											});
										}
									}
								},
								placeholder: "Search Antwerpen, Gent, Brussels, 1000 …",
								className: "w-full bg-transparent text-lg outline-none placeholder:text-muted-foreground/70"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("kbd", {
								className: "hidden rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-xs text-muted-foreground md:inline",
								children: "⌘K"
							})
						]
					}), q.trim() && filtered.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "absolute z-20 mt-2 max-h-64 w-full overflow-auto rounded-2xl border border-white/10 bg-background/90 p-1",
						children: filtered.slice(0, 8).map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: `rounded-md p-2 ${i === highlight ? "bg-white/5" : "hover:bg-white/3"}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/m/$refnis",
								params: { refnis: r.refnis },
								className: "block w-full",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm font-medium",
										children: r.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs text-muted-foreground",
										children: ["REFNIS ", r.refnis]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm text-muted-foreground",
										children: formatEUR(r.median_price)
									})]
								})
							})
						}, r.refnis))
					})]
				})
			}),
			stats && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-3 md:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
						label: "Municipalities",
						value: formatNum(stats.municipalities),
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
						label: "Median price",
						value: formatEUR(stats.medianPrice),
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "h-4 w-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
						label: "Top price",
						value: formatEUR(stats.maxPrice),
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-4 w-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
						label: "Population",
						value: formatNum(stats.population),
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-4 w-4" })
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-16",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-4 flex items-end justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-semibold tracking-tight",
						children: q ? "Results" : "Featured municipalities"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-xs text-muted-foreground",
						children: [filtered.length, " shown"]
					})]
				}), isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3",
					children: Array.from({ length: 6 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "glass h-36 animate-pulse rounded-2xl" }, i))
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3",
					children: filtered.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MuniCard, {
						r,
						i
					}, r.refnis))
				})]
			})
		]
	});
}
function KpiCard({ label, value, icon }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
		initial: {
			opacity: 0,
			y: 10
		},
		animate: {
			opacity: 1,
			y: 0
		},
		transition: { duration: .5 },
		className: "glass rounded-2xl p-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between text-xs text-muted-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "grid h-7 w-7 place-items-center rounded-lg bg-white/5",
				children: icon
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-2 text-2xl font-semibold tracking-tight",
			children: value
		})]
	});
}
function MuniCard({ r, i }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		initial: {
			opacity: 0,
			y: 14
		},
		animate: {
			opacity: 1,
			y: 0
		},
		transition: {
			delay: .03 * i,
			duration: .5
		},
		whileHover: {
			y: -4,
			rotateX: 1.5,
			rotateY: -1.5
		},
		style: { transformStyle: "preserve-3d" },
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/m/$refnis",
			params: { refnis: r.refnis },
			className: "glass group flex flex-col gap-3 rounded-2xl p-5 transition hover:border-white/30",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-xs text-muted-foreground",
					children: ["REFNIS ", r.refnis]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-lg font-semibold tracking-tight",
					children: r.name
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-4 w-4 text-muted-foreground transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-3 gap-2 text-xs",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Median",
						value: formatEUR(r.median_price),
						accent: true
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Pop.",
						value: formatNum(r.population)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Density",
						value: r.density ? `${Math.round(r.density)}/km²` : "—"
					})
				]
			})]
		})
	});
}
function Stat({ label, value, accent }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl border border-white/10 bg-white/[0.03] p-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "text-[10px] uppercase tracking-wider text-muted-foreground",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: `mt-0.5 truncate font-medium ${accent ? "text-gradient" : ""}`,
			children: value
		})]
	});
}
var Route = createFileRoute("/m/$refnis")({ component: MunicipalityPage });
function MunicipalityPage() {
	const { refnis } = Route.useParams();
	const { data, isLoading } = useQuery({
		queryKey: ["m", refnis],
		queryFn: () => loadMunicipality(refnis)
	});
	const insight = useMutation({ mutationFn: useServerFn(generateMarketInsight) });
	const priceSeries = (0, import_react.useMemo)(() => {
		if (!data) return [];
		return Object.keys(data.prices).sort().map((y) => ({
			year: Number(y),
			houses: data.prices[y].all_houses.median,
			terraced: data.prices[y].terraced.median,
			detached: data.prices[y].detached.median,
			apartments: data.prices[y].apartments.median,
			transactions: data.prices[y].all_houses.count
		}));
	}, [data]);
	const popSeries = (0, import_react.useMemo)(() => {
		if (!data) return [];
		return Object.keys(data.population).sort().map((y) => ({
			year: Number(y),
			population: data.population[y].population,
			density: data.population[y].density ? Math.round(data.population[y].density) : null
		}));
	}, [data]);
	const latest = (0, import_react.useMemo)(() => {
		if (!data) return null;
		const py = Object.keys(data.prices).sort();
		const lastPriceYear = py[py.length - 1];
		const popYears = Object.keys(data.population).sort();
		const lastPopYear = popYears[popYears.length - 1];
		const cur = lastPriceYear ? data.prices[lastPriceYear] : null;
		const pop = lastPopYear ? data.population[lastPopYear] : null;
		const first = py[0] ? data.prices[py[0]].all_houses.median : null;
		const last = cur?.all_houses.median ?? null;
		return {
			cur,
			pop,
			lastPriceYear,
			lastPopYear,
			growth: first && last ? (last - first) / first * 100 : null,
			yoy: py.length >= 2 ? (() => {
				const a = data.prices[py[py.length - 2]].all_houses.median;
				const b = last;
				return a && b ? (b - a) / a * 100 : null;
			})() : null
		};
	}, [data]);
	if (isLoading || !data) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-7xl px-4 pt-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "glass h-40 animate-pulse rounded-3xl" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4 grid gap-3 md:grid-cols-3",
			children: Array.from({ length: 6 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "glass h-40 animate-pulse rounded-2xl" }, i))
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-7xl px-4 pt-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/",
				className: "inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-3 w-3" }), " Back to explorer"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.header, {
				initial: {
					opacity: 0,
					y: 16
				},
				animate: {
					opacity: 1,
					y: 0
				},
				transition: { duration: .6 },
				className: "glass mt-4 grid grid-cols-1 gap-6 rounded-3xl p-6 md:grid-cols-[1.2fr_1fr] md:p-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-3 w-3" }),
								" REFNIS ",
								data.refnis,
								" · Belgium"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-3 truncate text-4xl font-semibold tracking-tight md:text-6xl",
							children: data.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-muted-foreground",
							children: [
								data.name_fr && data.name_fr !== data.name ? `${data.name_fr} · ` : "",
								data.sectors.length,
								" statistical sectors mapped."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
									icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(House, { className: "h-4 w-4" }),
									label: `Median (${latest?.lastPriceYear ?? "—"})`,
									value: formatEUR(latest?.cur?.all_houses.median)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
									icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "h-4 w-4" }),
									label: "Apartments",
									value: formatEUR(latest?.cur?.apartments.median)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
									icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-4 w-4" }),
									label: `Population (${latest?.lastPopYear ?? "—"})`,
									value: formatNum(latest?.pop?.population)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
									label: "YoY change",
									value: latest?.yoy != null ? `${latest.yoy >= 0 ? "+" : ""}${latest.yoy.toFixed(1)}%` : "—",
									accent: latest?.yoy != null ? latest.yoy >= 0 ? "up" : "down" : void 0
								})
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "glass-strong flex flex-col justify-between rounded-2xl p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3 w-3" }), " AI Market Brief"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: "Generate an investor-grade summary of price dynamics, demographics, outlook & risks."
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							disabled: insight.isPending,
							onClick: () => insight.mutate({ data: {
								name: data.name,
								refnis: data.refnis,
								population: latest?.pop?.population ?? null,
								density: latest?.pop?.density ?? null,
								medianPrice: latest?.cur?.all_houses.median ?? null,
								priceTrend: priceSeries.map((s) => ({
									year: s.year,
									median: s.houses ?? null
								})),
								popTrend: popSeries.map((s) => ({
									year: s.year,
									population: s.population ?? null
								}))
							} }),
							className: "mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[oklch(var(--aurora-1))] to-[oklch(var(--aurora-2))] px-4 py-2.5 text-sm font-medium text-white shadow-lg transition hover:opacity-95 disabled:opacity-60",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4" }), insight.isPending ? "Analyzing…" : insight.data ? "Regenerate brief" : "Generate AI brief"]
						}),
						insight.data && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
							initial: {
								opacity: 0,
								y: 8
							},
							animate: {
								opacity: 1,
								y: 0
							},
							className: "mt-4 max-h-72 overflow-auto rounded-xl border border-white/10 bg-black/20 p-4 text-sm leading-relaxed whitespace-pre-wrap",
							children: insight.data.text
						}),
						insight.error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3 text-xs text-destructive",
							children: "Couldn't generate. Try again."
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartCard, {
						title: "Median price by year",
						subtitle: "All houses · €",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
							width: "100%",
							height: 260,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AreaChart, {
								data: priceSeries,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
										id: "g1",
										x1: "0",
										y1: "0",
										x2: "0",
										y2: "1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
											offset: "0%",
											stopColor: "oklch(0.7 0.25 300)",
											stopOpacity: .7
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
											offset: "100%",
											stopColor: "oklch(0.7 0.25 300)",
											stopOpacity: 0
										})]
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
										strokeDasharray: "3 3",
										stroke: "oklch(1 0 0 / 0.06)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
										dataKey: "year",
										stroke: "oklch(1 0 0 / 0.4)",
										fontSize: 11
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
										stroke: "oklch(1 0 0 / 0.4)",
										fontSize: 11,
										tickFormatter: (v) => `${Math.round(v / 1e3)}k`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
										contentStyle: tooltipStyle,
										formatter: (v) => formatEUR(v)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Area, {
										type: "monotone",
										dataKey: "houses",
										stroke: "oklch(0.75 0.2 295)",
										fill: "url(#g1)",
										strokeWidth: 2
									})
								]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartCard, {
						title: "By property type",
						subtitle: "Median € comparison",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
							width: "100%",
							height: 260,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LineChart, {
								data: priceSeries,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
										strokeDasharray: "3 3",
										stroke: "oklch(1 0 0 / 0.06)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
										dataKey: "year",
										stroke: "oklch(1 0 0 / 0.4)",
										fontSize: 11
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
										stroke: "oklch(1 0 0 / 0.4)",
										fontSize: 11,
										tickFormatter: (v) => `${Math.round(v / 1e3)}k`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
										contentStyle: tooltipStyle,
										formatter: (v) => formatEUR(v)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, { wrapperStyle: { fontSize: 11 } }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
										dataKey: "terraced",
										stroke: "oklch(0.72 0.2 220)",
										strokeWidth: 2,
										dot: false,
										name: "Terraced"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
										dataKey: "detached",
										stroke: "oklch(0.78 0.2 170)",
										strokeWidth: 2,
										dot: false,
										name: "Detached"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
										dataKey: "apartments",
										stroke: "oklch(0.8 0.18 60)",
										strokeWidth: 2,
										dot: false,
										name: "Apartments"
									})
								]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartCard, {
						title: "Transactions per year",
						subtitle: "Market liquidity",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
							width: "100%",
							height: 240,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
								data: priceSeries,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
										strokeDasharray: "3 3",
										stroke: "oklch(1 0 0 / 0.06)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
										dataKey: "year",
										stroke: "oklch(1 0 0 / 0.4)",
										fontSize: 11
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
										stroke: "oklch(1 0 0 / 0.4)",
										fontSize: 11
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { contentStyle: tooltipStyle }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
										dataKey: "transactions",
										fill: "oklch(0.7 0.25 300)",
										radius: [
											6,
											6,
											0,
											0
										]
									})
								]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartCard, {
						title: "Population trend",
						subtitle: "Inhabitants & density /km²",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
							width: "100%",
							height: 240,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AreaChart, {
								data: popSeries,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
										id: "g2",
										x1: "0",
										y1: "0",
										x2: "0",
										y2: "1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
											offset: "0%",
											stopColor: "oklch(0.78 0.2 170)",
											stopOpacity: .6
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
											offset: "100%",
											stopColor: "oklch(0.78 0.2 170)",
											stopOpacity: 0
										})]
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
										strokeDasharray: "3 3",
										stroke: "oklch(1 0 0 / 0.06)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
										dataKey: "year",
										stroke: "oklch(1 0 0 / 0.4)",
										fontSize: 11
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
										stroke: "oklch(1 0 0 / 0.4)",
										fontSize: 11
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { contentStyle: tooltipStyle }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Area, {
										type: "monotone",
										dataKey: "population",
										stroke: "oklch(0.78 0.2 170)",
										fill: "url(#g2)",
										strokeWidth: 2
									})
								]
							})
						})
					})
				]
			}),
			data.sectors.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "mt-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "glass rounded-3xl p-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mb-4 flex items-center justify-between",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-base font-semibold",
							children: "Statistical sectors"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: [data.sectors.length, " active neighborhoods"]
						})] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-4",
						children: data.sectors.slice(0, 24).map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-white/10 bg-white/[0.03] p-3 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "truncate font-medium",
								children: s.name ?? s.code
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-1 flex items-center justify-between text-xs text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [formatNum(s.population), " pop."] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: s.area_hm2 ? `${s.area_hm2} hm²` : "" })]
							})]
						}, s.code))
					})]
				})
			})
		]
	});
}
var tooltipStyle = {
	background: "oklch(0.18 0.04 270 / 0.9)",
	border: "1px solid oklch(1 0 0 / 0.1)",
	borderRadius: 12,
	fontSize: 12,
	color: "white"
};
function Kpi({ icon, label, value, accent }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl border border-white/10 bg-white/[0.04] p-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-muted-foreground",
			children: [
				icon,
				" ",
				label
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: `mt-1 text-lg font-semibold tracking-tight ${accent === "up" ? "text-emerald-400" : accent === "down" ? "text-rose-400" : ""}`,
			children: value
		})]
	});
}
function ChartCard({ title, subtitle, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
		initial: {
			opacity: 0,
			y: 14
		},
		animate: {
			opacity: 1,
			y: 0
		},
		transition: { duration: .5 },
		className: "glass rounded-3xl p-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-sm font-semibold",
				children: title
			}), subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-xs text-muted-foreground",
				children: subtitle
			})]
		}), children]
	});
}
var CompareRoute = Route$3.update({
	id: "/compare",
	path: "/compare",
	getParentRoute: () => Route$4
});
var AssistantRoute = Route$2.update({
	id: "/assistant",
	path: "/assistant",
	getParentRoute: () => Route$4
});
var rootRouteChildren = {
	IndexRoute: Route$1.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$4
	}),
	AssistantRoute,
	CompareRoute,
	MRefnisRoute: Route.update({
		id: "/m/$refnis",
		path: "/m/$refnis",
		getParentRoute: () => Route$4
	})
};
var routeTree = Route$4._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	return createRouter({
		routeTree,
		context: { queryClient: new QueryClient() },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
