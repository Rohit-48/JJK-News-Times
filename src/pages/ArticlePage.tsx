import { Link, useParams } from "react-router";
import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { useNews, formatDate } from "../lib/useNews";
import { CursedLoader, GradeSeal, GradeTag, Shell } from "../components/Chrome";

function ArticlePage() {
  const { slug } = useParams();
  const state = useNews();

  if (state.status !== "ready")
    return (
      <Shell>
        <CursedLoader error={state.status === "error" ? state.error : undefined} />
      </Shell>
    );

  const { articles, updated } = state.feed;
  const a = articles.find((x) => x.slug === slug);
  if (!a)
    return (
      <Shell updated={formatDate(updated)}>
        <CursedLoader error="no report under that seal" />
      </Shell>
    );

  const related = articles.filter((x) => x.id !== a.id).slice(0, 3);
  let firstParagraph = true;

  return (
    <Shell updated={formatDate(updated)}>
      <motion.main
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-3xl px-5 pt-10 md:px-0"
      >
        <Link
          to="/articles"
          className="inline-flex items-center gap-1 font-mono text-xs tracking-[0.2em] text-ink-muted uppercase hover:text-blood"
        >
          <ArrowLeft size={14} /> Archive
        </Link>

        <div className="mt-8 flex items-center gap-4">
          <GradeSeal grade={a.grade} size="lg" />
          <div>
            <GradeTag grade={a.grade} category={a.category} />
            <p className="mt-1 font-mono text-[11px] tracking-widest text-ink-muted">
              FILED {formatDate(a.date)} · CHRONICLE WIRE
            </p>
          </div>
        </div>

        <h1 className="mt-6 font-display text-4xl leading-[1.04] tracking-tight md:text-6xl" style={{ fontWeight: 900 }}>
          {a.title}
        </h1>
        <p className="mt-5 font-display text-xl leading-relaxed text-ink-soft italic md:text-2xl">{a.dek}</p>
        <div className="rule-double mt-8" />

        <div className="mt-8 space-y-6 text-[17px] leading-[1.75] text-ink-soft">
          {a.body.map((b, i) => {
            if (b.type === "paragraph") {
              const cls = firstParagraph ? "dropcap" : "";
              firstParagraph = false;
              return (
                <p key={i} className={cls}>
                  {b.text}
                </p>
              );
            }
            if (b.type === "pullquote")
              return (
                <blockquote key={i} className="my-10 border-y-2 border-ink py-6 text-center">
                  <p className="font-display text-3xl leading-snug text-ink italic md:text-4xl">“{b.text}”</p>
                  {b.attribute && (
                    <cite className="mt-3 block font-mono text-xs tracking-[0.2em] text-blood not-italic uppercase">
                      — {b.attribute}
                    </cite>
                  )}
                </blockquote>
              );
            return (
              <figure key={i}>
                <img src={b.src} alt={b.caption ?? ""} className="w-full border-2 border-ink" />
                {b.caption && <figcaption className="mt-2 font-mono text-xs text-ink-muted">{b.caption}</figcaption>}
              </figure>
            );
          })}
        </div>

        <section className="talisman mt-12 px-6 py-7">
          <p className="font-mono text-[11px] tracking-[0.25em] text-blood uppercase">Sources</p>
          <ul className="mt-3 space-y-2">
            {a.sources.map((s) => (
              <li key={s.url}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-display text-lg hover:text-blood"
                >
                  {s.label} <ExternalLink size={14} />
                </a>
              </li>
            ))}
          </ul>
        </section>
      </motion.main>

      <section className="mx-auto mt-16 max-w-5xl px-5 pb-20 md:px-10">
        <div className="rule-thick" />
        <p className="py-3 font-mono text-xs tracking-[0.3em] uppercase">More from the wire</p>
        <div className="grid gap-8 md:grid-cols-3">
          {related.map((r) => (
            <Link key={r.id} to={`/articles/${r.slug}`} className="group block border-t border-[var(--rule-soft)] pt-4">
              <GradeTag grade={r.grade} category={r.category} />
              <h3 className="mt-2 font-display text-xl leading-tight font-bold">
                <span className="ink-link">{r.title}</span>
              </h3>
            </Link>
          ))}
        </div>
      </section>
    </Shell>
  );
}

export default ArticlePage;
