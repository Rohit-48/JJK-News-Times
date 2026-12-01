import { Link, NavLink } from "react-router";
import type { ReactNode } from "react";
import type { Article, Grade } from "../types/article";
import { GRADE_LABEL } from "../lib/useNews";

const GRADE_KANJI: Record<Grade, string> = {
  special: "特級",
  "grade-1": "一級",
  "grade-2": "二級",
  "grade-3": "三級",
};

export function GradeSeal({ grade, size = "sm" }: { grade: Grade; size?: "sm" | "lg" }) {
  const special = grade === "special";
  const dim = size === "lg" ? "h-16 w-16 text-xl" : "h-10 w-10 text-sm";
  return (
    <span
      title={GRADE_LABEL[grade]}
      className={`kanji inline-flex shrink-0 -rotate-6 items-center justify-center rounded-sm border-2 leading-none ${dim} ${
        special
          ? "border-blood bg-blood text-paper"
          : "border-blood text-blood"
      }`}
    >
      <span className="vertical">{GRADE_KANJI[grade]}</span>
    </span>
  );
}

export function GradeTag({ grade, category }: { grade: Grade; category: string }) {
  return (
    <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] uppercase">
      <span className={grade === "special" ? "text-blood" : "text-ink-muted"}>
        {GRADE_LABEL[grade]}
      </span>
      <span className="text-ink-muted">/</span>
      <span>{category}</span>
    </div>
  );
}

export function Ticker({ articles }: { articles: Article[] }) {
  const items = [...articles, ...articles];
  return (
    <div className="tape overflow-hidden border-y-2 border-blood text-paper">
      <div className="flex items-center">
        <span className="kanji relative z-10 shrink-0 bg-blood px-4 py-2 text-sm">
          号外
        </span>
        <div className="overflow-hidden">
          <div className="ticker-track flex w-max gap-10 py-2 pl-6 font-mono text-xs tracking-widest uppercase">
            {items.map((a, i) => (
              <Link key={i} to={`/articles/${a.slug}`} className="whitespace-nowrap hover:text-talisman">
                <span className="mr-3 text-blood">◆</span>
                {a.title}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Masthead({ updated }: { updated?: string }) {
  const today = new Date()
    .toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })
    .toUpperCase();
  return (
    <header className="mx-auto max-w-7xl px-5 pt-6 md:px-10">
      <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.2em]">
        <span>VOL. XII · NO. 001</span>
        <span className="hidden sm:inline">TOKYO PREFECTURAL JUJUTSU HIGH · PRESS OFFICE</span>
        <span>{today}</span>
      </div>
      <div className="rule-thick mt-3" />

      <div className="relative flex items-center justify-center gap-4 py-5 md:gap-10 md:py-7">
        <span className="kanji vertical hidden text-4xl text-blood md:block md:text-5xl">呪術</span>
        <Link to="/" className="text-center">
          <h1 className="font-ouroboros text-[11.5vw] leading-[0.85] tracking-tight md:text-[8.5rem]">
            JUJUTSU CHRONICLE
          </h1>
        </Link>
        <span className="kanji vertical hidden text-4xl text-blood md:block md:text-5xl">廻戦</span>
      </div>

      <div className="rule-double" />
      <nav className="flex flex-wrap items-center justify-between gap-3 py-2 font-mono text-xs tracking-[0.2em] uppercase">
        <div className="flex gap-5">
          <NavLink to="/" end className={({ isActive }) => (isActive ? "text-blood" : "hover:text-blood")}>
            Front Page
          </NavLink>
          <NavLink to="/articles" end className={({ isActive }) => (isActive ? "text-blood" : "hover:text-blood")}>
            Archive
          </NavLink>
          <NavLink to="/articles/culling-game" className={({ isActive }) => (isActive ? "text-blood" : "hover:text-blood")}>
            Culling Game
          </NavLink>
        </div>
        {updated && <span className="text-ink-muted">Wire updated {updated}</span>}
      </nav>
      <div className="rule" />
    </header>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mx-auto w-full max-w-7xl px-5 pb-10 md:px-10">
      <div className="rule-thick" />
      <div className="grid gap-6 py-6 md:grid-cols-3 md:items-center">
        <p className="font-mono text-[11px] leading-relaxed tracking-[0.15em] text-ink-muted uppercase">
          Printed & published by the Jujutsu Chronicle press desk, Tokyo. An unofficial fan paper.
        </p>
        <p className="text-center font-ouroboros text-4xl leading-none">JUJUTSU CHRONICLE</p>
        <p className="font-mono text-[11px] leading-relaxed tracking-[0.15em] text-ink-muted uppercase md:text-right">
          Reports summarised from sources cited in each article. Jujutsu Kaisen © Gege Akutami / Shueisha.
        </p>
      </div>
      <div className="rule-double" />
      <div className="flex justify-between pt-2 font-mono text-[10px] tracking-[0.2em] text-ink-muted uppercase">
        <span>© {year} Jujutsu Chronicle</span>
        <span>Vol. XII · No. 001</span>
      </div>
    </footer>
  );
}

export function Shell({ children, updated }: { children: ReactNode; updated?: string }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Masthead updated={updated} />
      <div className="flex-1">{children}</div>
      <Footer />
    </div>
  );
}

export function CursedLoader({ error }: { error?: string }) {
  return (
    <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-4 px-5 py-32 text-center">
      <span className="kanji animate-pulse text-6xl text-blood">{error ? "封印" : "呪"}</span>
      <p className="font-mono text-xs tracking-[0.25em] uppercase">
        {error ? `The wire is sealed — ${error}` : "Sensing cursed energy… fetching the wire"}
      </p>
    </div>
  );
}
