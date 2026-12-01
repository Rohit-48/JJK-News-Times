import { useEffect, useState } from "react";
import type { NewsFeed } from "../types/article";

type State =
  | { status: "loading" }
  | { status: "error"; error: string }
  | { status: "ready"; feed: NewsFeed };

let cache: NewsFeed | null = null;

export function useNews(): State {
  const [state, setState] = useState<State>(
    cache ? { status: "ready", feed: cache } : { status: "loading" },
  );

  useEffect(() => {
    if (cache) return;
    const ctrl = new AbortController();
    fetch("/news.json", { signal: ctrl.signal })
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json() as Promise<NewsFeed>;
      })
      .then((feed) => {
        feed.articles.sort((a, b) => b.date.localeCompare(a.date));
        cache = feed;
        setState({ status: "ready", feed });
      })
      .catch((e: unknown) => {
        if (ctrl.signal.aborted) return;
        setState({ status: "error", error: String(e) });
      });
    return () => ctrl.abort();
  }, []);

  return state;
}

export const GRADE_LABEL = {
  special: "Special Grade",
  "grade-1": "Grade 1",
  "grade-2": "Grade 2",
  "grade-3": "Grade 3",
} as const;

export function formatDate(iso: string) {
  return new Date(iso)
    .toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })
    .toUpperCase();
}
