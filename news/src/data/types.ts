export interface LinkItem {
  label: string;
  href: string;
  title?: string;
}

export interface CardItem {
  id: string;
  tags: string[];
  hot?: boolean;
  src?: string;
  title: string;
  body: string;
  meta?: string;
  takeaway?: string;
  links: LinkItem[];
}

export interface SectionData {
  key: string;
  num?: string;
  title?: string;
  en?: string;
  desc?: string;
  lead: CardItem;
  cards: CardItem[];
}

export interface EggItem {
  k: string;
  title: string;
  body: string;
  links: LinkItem[];
}

export interface OmTData {
  title: string;
  sub: string;
  paragraphs: string[];
  timeline: { t: string; text: string }[];
  eggs: EggItem[];
  links: LinkItem[];
  footLeft: string;
  footRight: string;
}

export interface SourceGroup {
  title: string;
  items: { src?: string; label: string; href: string }[];
}

export interface DayData {
  date: string;
  weekday: string;
  label: string;
  special?: string;
  summary: string;
  keywords: { tag: string; desc: string }[];
  sections: SectionData[];
  omt: OmTData;
  stats: { value: string; label: string }[];
  sources: SourceGroup[];
  note: string;
}
