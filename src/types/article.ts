export type Grade = "special" | "grade-1" | "grade-2" | "grade-3";

export interface Source {
  label: string;
  url: string;
}

export type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "pullquote"; text: string; attribute?: string }
  | { type: "image"; src: string; caption?: string };

export interface Article {
  id: string;
  slug: string;
  title: string;
  dek: string;
  category: string;
  grade: Grade;
  date: string;
  body: ContentBlock[];
  sources: Source[];
}

export interface Countdown {
  label: string;
  date: string;
}

export interface NewsFeed {
  updated: string;
  articles: Article[];
  countdowns: Countdown[];
}
