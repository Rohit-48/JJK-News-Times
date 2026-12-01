import { Link } from "react-router";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useNews, formatDate } from "../lib/useNews";
import { CursedLoader, GradeSeal, GradeTag, Shell, Ticker } from "../components/Chrome";
import type { Article, Countdown } from "../types/article";

const rise = {
  hidden: { opacity: 0, y: 16 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.06, duration: 0.5 } }),
};

function Lead({ a }: { a: Article }) {
  return (
    <motion.article variants={rise} initial="hidden" animate="show" custom={0} className="group">
      <Link to={`/articles/${a.slug}`} className="block">
        <div className="flex items-start gap-4">
          <GradeSeal grade={a.grade} size="lg" />
          <div>
            <GradeTag grade={a.grade} category={a.category} />
            <p className="mt-1 font-mono text-[11px] tracking-widest text-ink-muted">{formatDate(a.date)}</p>
          </div>
        </div>
        <h2 className="mt-5 font-display text-4xl leading-[1.02] tracking-tight md:text-6xl" style={{ fontWeight: 900 }}>
          <span className="ink-link">{a.title}</span>
        </h2>
        <p className="mt-5 max-w-2xl font-display text-xl leading-relaxed text-ink-soft italic md:text-2xl">{a.dek}</p>
        <p className="dropcap mt-6 max-w-2xl text-[15px] leading-relaxed text-ink-soft md:columns-2 md:gap-8">
          {a.body.find((b) => b.type === "paragraph")?.text}
        </p>
        <span className="mt-5 inline-flex items-center gap-1 font-mono text-xs tracking-[0.2em] text-blood uppercase">
          Read the full report <ArrowUpRight size={14} />
        </span>
      </Link>
    </motion.article>
  );
}

function Card({ a, i, compact = false }: { a: Article; i: number; compact?: boolean }) {
  return (
    <motion.article
      variants={rise}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-40px" }}
      custom={i}
      className="group"
    >
      <Link to={`/articles/${a.slug}`} className="block">
        <div className="flex items-center justify-between gap-3">
          <GradeTag grade={a.grade} category={a.category} />
          <span className="font-mono text-[10px] tracking-widest text-ink-muted">{formatDate(a.date)}</span>
        </div>
        <h3
          className={`mt-2 font-display leading-tight font-bold ${compact ? "text-lg" : "text-2xl md:text-[1.7rem]"}`}
        >
          <span className="ink-link">{a.title}</span>
        </h3>
        {!compact && <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{a.dek}</p>}
      </Link>
    </motion.article>
  );
}

function Diary({ countdowns }: { countdowns: Countdown[] }) {
  const now = Date.now();
  return (
    <section className="mt-14 border-y-[6px] border-double border-ink py-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-display text-3xl font-black tracking-tight md:text-4xl">The Diary</h2>
        <p className="font-mono text-[11px] tracking-[0.2em] text-ink-muted uppercase">
          Dates to watch · All times JST
        </p>
      </div>
      <div className="rule-soft mt-3" />
      <ol className="grid md:grid-cols-3 md:divide-x md:divide-[var(--rule-soft)]">
        {countdowns.map((c) => {
          const when = new Date(c.date);
          const days = Math.ceil((when.getTime() - now) / 864e5);
          const parts = (opts: Intl.DateTimeFormatOptions) =>
            when.toLocaleString("en-GB", { timeZone: "Asia/Tokyo", ...opts });
          return (
            <li key={c.label} className="flex gap-4 border-b border-[var(--rule-soft)] py-5 last:border-b-0 md:border-b-0 md:px-6 md:first:pl-0">
              <div className="w-16 shrink-0 text-center">
                <p className="font-display text-5xl leading-none font-black">{parts({ day: "numeric" })}</p>
                <p className="mt-1 font-mono text-[11px] tracking-[0.2em] text-blood uppercase">
                  {parts({ month: "short" })} {parts({ year: "2-digit" })}
                </p>
              </div>
              <div>
                <p className="font-display text-lg leading-snug font-bold">{c.label}</p>
                <p className="mt-1 font-mono text-[11px] tracking-widest text-ink-muted uppercase">
                  {parts({ weekday: "short" })} · {parts({ hour: "2-digit", minute: "2-digit" })} JST
                </p>
                <p className="mt-2 font-display text-sm italic text-ink-soft">
                  {days > 1 ? `In ${days} days` : days === 1 ? "Tomorrow" : days === 0 ? "Today" : "Passed"}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function Talisman() {
  return (
    <aside className="talisman relative flex flex-col items-center gap-4 px-5 py-8 text-center shadow-[4px_4px_0_var(--ink)]">
      <span className="kanji vertical text-5xl text-blood">封印</span>
      <p className="font-mono text-[11px] tracking-[0.2em] text-ink uppercase">Editor's seal</p>
      <p className="font-display text-sm leading-relaxed italic">
        Rumours stay rumours. Any report without an official source is marked as unconfirmed.
      </p>
    </aside>
  );
}

function Home() {
  const state = useNews();
  if (state.status !== "ready")
    return (
      <Shell>
        <CursedLoader error={state.status === "error" ? state.error : undefined} />
      </Shell>
    );

  const { articles, countdowns, updated } = state.feed;
  const specials = articles.filter((a) => a.grade === "special");
  const [lead, second] = specials;
  const rest = articles.filter((a) => a !== lead && a !== second);

  return (
    <Shell updated={formatDate(updated)}>
      <Ticker articles={articles} />

      <main className="mx-auto max-w-7xl px-5 pt-10 pb-16 md:px-10">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8 lg:border-r lg:border-[var(--rule-soft)] lg:pr-10">
            {lead && <Lead a={lead} />}
          </div>

          <div className="flex flex-col gap-8 lg:col-span-4">
            {second && (
              <div className="border-2 border-ink p-5">
                <p className="mb-3 font-mono text-[11px] tracking-[0.25em] text-blood uppercase">● Also breaking</p>
                <Card a={second} i={1} />
              </div>
            )}
            <Talisman />
          </div>
        </div>

        <div className="rule-thick mt-14" />
        <div className="flex items-baseline justify-between py-3">
          <h2 className="font-mono text-xs tracking-[0.3em] uppercase">Field Reports</h2>
          <Link to="/articles" className="font-mono text-xs tracking-[0.2em] text-blood uppercase hover:underline">
            Full archive →
          </Link>
        </div>
        <div className="rule-soft" />

        <div className="mt-8 grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((a, i) => (
            <div key={a.id} className={i < 3 ? "" : "border-t border-[var(--rule-soft)] pt-6"}>
              <Card a={a} i={i} />
            </div>
          ))}
        </div>
        <Diary countdowns={countdowns} />
      </main>
    </Shell>
  );
}

export default Home;
