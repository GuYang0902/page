import type { DayData } from './types';
import { SECTION_MAP } from './sections';

// 自动收集 days 目录下所有日期数据文件：以后每天只新增一个文件，无需改这里
const modules = import.meta.glob<{ [key: string]: DayData }>('./days/*.ts', { eager: true });

export const allDays: DayData[] = Object.values(modules)
  .map((m) => Object.values(m).find((v) => v && typeof v === 'object' && 'date' in v && 'sections' in v))
  .filter((d): d is DayData => Boolean(d))
  .sort((a, b) => b.date.localeCompare(a.date));

export const latestDay = allDays[0];

export function getDay(date: string): DayData | undefined {
  return allDays.find((d) => d.date === date);
}

export function getPrevNext(date: string) {
  const idx = allDays.findIndex((d) => d.date === date);
  return {
    prev: idx >= 0 ? allDays[idx + 1] : undefined, // 更早一天
    next: idx > 0 ? allDays[idx - 1] : undefined,  // 更晚一天
  };
}

const WEEKDAYS = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
export function weekdayOf(date: string): string {
  const [y, m, d] = date.split('-').map(Number);
  return WEEKDAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
}

export interface TimelineMonth {
  key: string;
  year: string;
  month: string;
  label: string;
  days: { date: string; day: string; weekday: string; count: number; special?: string }[];
}

export function getTimeline(): { year: string; months: TimelineMonth[] }[] {
  const map = new Map<string, TimelineMonth>();
  for (const day of allDays) {
    const [y, m, d] = day.date.split('-');
    const key = `${y}-${m}`;
    if (!map.has(key)) {
      map.set(key, { key, year: y, month: m, label: `${Number(m)} 月`, days: [] });
    }
    const count = day.sections.reduce((n, s) => n + 1 + s.cards.length, 0) + 1 + day.omt.eggs.length;
    map.get(key)!.days.push({
      date: day.date,
      day: d,
      weekday: weekdayOf(day.date),
      count,
      special: day.special,
    });
  }
  const months = [...map.values()];
  const years = new Map<string, TimelineMonth[]>();
  for (const m of months) {
    if (!years.has(m.year)) years.set(m.year, []);
    years.get(m.year)!.push(m);
  }
  return [...years.entries()].map(([year, ms]) => ({ year, months: ms }));
}

export function dayUrl(date: string, hash = ''): string {
  const [y, m, d] = date.split('-');
  return `/${y}/${m}/${d}/${hash}`;
}

export interface SearchEntry {
  date: string;
  dateLabel: string;
  secKey: string;
  secName: string;
  id: string;
  title: string;
  body: string;
  meta: string;
  url: string;
  href: string;
}

export function buildSearchIndex(): SearchEntry[] {
  const entries: SearchEntry[] = [];
  for (const day of allDays) {
    const dateLabel = `${day.date} ${day.weekday}`;
    for (const sec of day.sections) {
      const all = [sec.lead, ...sec.cards];
      for (const item of all) {
        entries.push({
          date: day.date,
          dateLabel,
          secKey: sec.key,
          secName: (sec.title || SECTION_MAP[sec.key]?.title || sec.key).replace('模块', '').trim(),
          id: item.id,
          title: item.title,
          body: item.body,
          meta: item.meta || '',
          url: dayUrl(day.date, `#${item.id}`),
          href: item.links[0]?.href || '',
        });
      }
    }
    entries.push({
      date: day.date,
      dateLabel,
      secKey: 'omt',
      secName: 'One More Thing',
      id: 'omt',
      title: day.omt.title,
      body: day.omt.paragraphs.join(' ').replace(/<[^>]+>/g, ''),
      meta: '',
      url: dayUrl(day.date, '#omt'),
      href: day.omt.links[0]?.href || '',
    });
    for (const [i, egg] of day.omt.eggs.entries()) {
      entries.push({
        date: day.date,
        dateLabel,
        secKey: 'omt',
        secName: '彩蛋',
        id: `egg-${i}`,
        title: egg.title,
        body: egg.body,
        meta: egg.k,
        url: dayUrl(day.date, '#omt'),
        href: egg.links[0]?.href || '',
      });
    }
    for (const group of day.sources) {
      for (const item of group.items) {
        entries.push({
          date: day.date,
          dateLabel,
          secKey: 'source',
          secName: '来源索引',
          id: 'sources',
          title: item.label,
          body: item.src || '',
          meta: group.title,
          url: dayUrl(day.date, '#sources'),
          href: item.href,
        });
      }
    }
  }
  return entries;
}
