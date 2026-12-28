import type { APIRoute } from 'astro';
import { allStories } from '../data/editorial';
import trackers from '../data/trackers.json';

interface Entry { title: string; desc: string; url: string; kind: string; }

export const GET: APIRoute = () => {
  const entries: Entry[] = [];
  for (const s of allStories()) {
    const base = s.category.startsWith('AI ·') || s.category.includes('Explainer')
      ? '/explainers/'
      : '/news/';
    entries.push({ title: s.title, desc: s.dek, url: `${base}${s.slug}/`, kind: s.category });
  }
  for (const m of trackers.models) entries.push({ title: `${m.author}/${m.name}`, desc: `${m.likes} likes · ${m.downloads} downloads`, url: m.url, kind: 'Model' });
  for (const p of trackers.papers) entries.push({ title: p.title, desc: `▲ ${p.upvotes} · arXiv ${p.id}`, url: p.url, kind: 'Paper' });
  for (const r of trackers.releases) entries.push({ title: `${r.tool} ${r.tag}`, desc: r.repo, url: r.url, kind: 'Release' });
  for (const r of trackers.repos) entries.push({ title: `${r.owner}/${r.name}`, desc: r.description, url: r.url, kind: 'Repo' });
  for (const o of trackers.outages) entries.push({ title: o.title, desc: `${o.service} · ${o.impact}`, url: o.url, kind: 'Outage' });
  for (const p of trackers.policy) entries.push({ title: p.title, desc: `${p.agency} · ${p.date}`, url: p.url, kind: 'Policy' });
  for (const w of trackers.wire) entries.push({ title: w.title, desc: `${w.company} · ${w.date}`, url: w.url, kind: 'Wire' });

  return new Response(JSON.stringify(entries), {
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-cache' },
  });
};
