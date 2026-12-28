export interface ModelItem {
  name: string;
  author: string;
  likes: number;
  downloads: number;
  trending?: number;
  url: string;
  pipeline?: string;
}

export interface PaperItem {
  title: string;
  id: string;
  upvotes: number;
  authors: string;
  url: string;
  date: string;
}

export interface ReleaseItem {
  tool: string;
  repo: string;
  tag: string;
  date: string;
  url: string;
}

export interface OutageItem {
  title: string;
  service: string;
  date: string;
  impact: 'critical' | 'major' | 'minor' | 'notice';
  url: string;
}

export interface RepoItem {
  name: string;
  owner: string;
  stars: number;
  language: string;
  url: string;
  description: string;
}

export interface PolicyItem {
  title: string;
  date: string;
  agency: string;
  type: string;
  url: string;
}

export interface WireItem {
  title: string;
  company: string;
  date: string;
  time: string;
  url: string;
}

export interface SourceStatus {
  name: string;
  ok: boolean;
  count: number;
  error?: string;
}

export interface TrackerData {
  date: string;
  updatedAt: string;
  models: ModelItem[];
  papers: PaperItem[];
  releases: ReleaseItem[];
  outages: OutageItem[];
  repos: RepoItem[];
  policy: PolicyItem[];
  wire: WireItem[];
  sources: SourceStatus[];
}

export type StoryBlock =
  | { kind: 'p'; text: string }
  | { kind: 'h2'; text: string }
  | { kind: 'ul'; items: string[] }
  | { kind: 'quote'; text: string };

export interface Story {
  slug: string;
  title: string;
  dek: string;
  category: string;
  date: string;
  readMin: number;
  byline?: string;
  body: StoryBlock[];
  sources: { label: string; url: string }[];
}
