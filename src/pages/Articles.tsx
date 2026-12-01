import { useState } from "react";
import { Link } from "react-router";
import { useNews, formatDate } from "../lib/useNews";
import { CursedLoader, GradeSeal, GradeTag, Shell } from "../components/Chrome";

function Articles() {
  const state = useNews();
  const [filter, setFilter] = useState("All");

  if (state.status !== "ready")
    return (
      <Shell>
        <CursedLoader error={state.status === "error" ? state.error : undefined} />
      </Shell>
    );

  const { articles, updated } = state.feed;
  const categories = ["All", ...new Set(articles.map((a) => a.category))];
  const shown = filter === "All" ? articles : articles.filter((a) => a.category === filter);

  return (
    <Shell updated={formatDate(updated)}>
      <main className="mx-auto max-w-5xl px-5 pt-12 pb-20 md:px-10">
        <p className="font-mono text-[11px] tracking-[0.3em] text-blood uppercase">The Archive</p>
        <h2 className="mt-2 font-ouroboros text-6xl md:text-8xl">Every Report</h2>

        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`border-2 border-ink px-3 py-1 font-mono text-xs tracking-[0.15em] uppercase transition-colors ${
                filter === c ? "bg-ink text-paper" : "hover:bg-paper-dark"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <ol className="mt-10">
          {shown.map((a) => (
            <li key={a.id} className="group border-t-2 border-ink last:border-b-2">
              <Link to={`/articles/${a.slug}`} className="flex items-start gap-5 py-6">
                <GradeSeal grade={a.grade} />
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <GradeTag grade={a.grade} category={a.category} />
                    <span className="font-mono text-[11px] tracking-widest text-ink-muted">{formatDate(a.date)}</span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl leading-tight font-bold md:text-3xl">
                    <span className="ink-link">{a.title}</span>
                  </h3>
                  <p className="mt-2 text-ink-soft">{a.dek}</p>
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </main>
    </Shell>
  );
}

export default Articles;
