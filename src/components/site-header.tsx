import { Link } from "@tanstack/react-router";
import { Moon, Sun, Sparkles } from "lucide-react";
import { useTheme } from "./theme-provider";

export function SiteHeader() {
  const { theme, toggle } = useTheme();
  return (
    <header className="sticky top-0 z-50 px-4 pt-4">
      <div className="glass mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-5 py-3">
        <Link to="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-[oklch(var(--aurora-1))] to-[oklch(var(--aurora-2))] text-white shadow-lg">
            <Sparkles className="h-4 w-4" />
          </span>
          <span className="text-base">Aurora<span className="text-gradient">·RE</span></span>
        </Link>
        <nav className="hidden items-center gap-1 text-sm md:flex">
          {[
            { to: "/", label: "Explore" },
            { to: "/compare", label: "Compare" },
            { to: "/assistant", label: "AI Assistant" },
          ].map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: true }}
              className="rounded-full px-4 py-1.5 text-muted-foreground transition hover:bg-white/10 hover:text-foreground"
              activeProps={{ className: "bg-white/10 text-foreground" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <button
          onClick={toggle}
          aria-label="Toggle theme"
          className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 transition hover:bg-white/10"
        >
          {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
      </div>
    </header>
  );
}