export interface Article {
  id: string;
  slug: string;
  title: string;
  category: string;
  body: ContentBlock[];
}

type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "pullquote"; text: string; attribute?: string }
  | { type: "image"; src: string; caption?: string };
