#!/usr/bin/env node
/**
 * AINews 公开数据采集器
 * 只采集免费、公开、可追溯的数据，不编造内容；每条记录保留原始链接。
 * 运行：node scripts/fetch-data.mjs
 * 产出：src/data/trackers.json
 */
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const exec = promisify(execFile);
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = resolve(ROOT, 'src/data/trackers.json');
const UA = 'AINewsBot/1.0 (+https://ainews.guyang.site)';

const REPOS = [
  'ggml-org/llama.cpp', 'vllm-project/vllm', 'huggingface/transformers',
  'ollama/ollama', 'crewAIInc/crewAI', 'langchain-ai/langchain',
  'run-llama/llama_index', 'huggingface/diffusers', 'pytorch/pytorch',
  'sgl-project/sglang', 'unslothai/unsloth', 'ComfyUI-Org/ComfyUI',
  'open-webui/open-webui', 'anthropics/anthropic-sdk-python',
  'openai/openai-python', 'googleapis/python-genai', 'modelcontextprotocol/python-sdk',
];

const STATUS = [
  { name: 'Claude', url: 'https://status.claude.com/api/v2/incidents.json' },
  { name: 'OpenAI', url: 'https://status.openai.com/api/v2/incidents.json' },
  { name: 'GitHub', url: 'https://www.githubstatus.com/api/v2/incidents.json' },
];

const WIRE_FEEDS = [
  { company: 'OpenAI', url: 'https://openai.com/news/rss.xml' },
  { company: 'AWS', url: 'https://aws.amazon.com/blogs/machine-learning/feed/' },
  { company: 'NVIDIA', url: 'https://blogs.nvidia.com/feed/' },
];

async function fetchText(url, timeout = 20) {
  const { stdout } = await exec('curl', [
    '-sSL', '--max-time', String(timeout), '-A', UA,
    '-H', 'Accept: application/json, application/xml, text/xml, */*',
    url,
  ], { maxBuffer: 12 * 1024 * 1024 });
  return stdout;
}

async function fetchJson(url, timeout = 20) {
  const text = await fetchText(url, timeout);
  return JSON.parse(text);
}

function dec(s = '') {
  return String(s)
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/\s+/g, ' ').trim();
}

function parseRss(xml, company, limit = 8) {
  const items = [...xml.matchAll(/<item\b[\s\S]*?<\/item>/gi)].map((m) => m[0]);
  const out = [];
  for (const item of items) {
    const title = dec(item.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]);
    const link = dec(item.match(/<link[^>]*>([\s\S]*?)<\/link>/i)?.[1]);
    const pub = dec(item.match(/<pubDate[^>]*>([\s\S]*?)<\/pubDate>/i)?.[1]);
    if (!title || !link?.startsWith('http')) continue;
    const d = new Date(pub);
    const date = Number.isNaN(d.getTime()) ? '' : d.toISOString().slice(0, 10);
    const hh = Number.isNaN(d.getTime()) ? '' : `${String(d.getUTCHours()).padStart(2, '0')}:${String(d.getUTCMinutes()).padStart(2, '0')} UTC`;
    out.push({ title, company, date, time: hh, url: link });
    if (out.length >= limit) break;
  }
  return out;
}

function shortDate(s) {
  if (!s) return '';
  const d = new Date(s);
  return Number.isNaN(d.getTime()) ? '' : d.toISOString().slice(0, 10);
}

const sources = [];
async function run(name, fn) {
  try {
    const data = await fn();
    const count = Array.isArray(data) ? data.length : 1;
    sources.push({ name, ok: true, count });
    console.log(`  ✓ ${name}: ${count}`);
    return data;
  } catch (e) {
    sources.push({ name, ok: false, count: 0, error: String(e.message || e).slice(0, 160) });
    console.warn(`  ✗ ${name}: ${e.message || e}`);
    return null;
  }
}

async function main() {
  let prev = {};
  try { prev = JSON.parse(readFileSync(OUT, 'utf-8')); } catch {}

  console.log('== AINews 公开数据源采集 ==');
  const today = new Date().toISOString().slice(0, 10);

  const models = (await run('Hugging Face 热门开源模型', async () => {
    const list = await fetchJson('https://hf-mirror.com/api/models?limit=80');
    return list
      .filter((m) => m && m.id && !m.private && (m.trendingScore ?? m.likes ?? 0) > 0)
      .sort((a, b) => (b.trendingScore ?? 0) - (a.trendingScore ?? 0) || b.likes - a.likes)
      .slice(0, 8)
      .map((m) => ({
        name: m.id.split('/').pop(),
        author: m.id.includes('/') ? m.id.split('/')[0] : 'community',
        likes: m.likes || 0,
        downloads: m.downloads || 0,
        trending: m.trendingScore || 0,
        pipeline: m.pipeline_tag || '',
        url: `https://huggingface.co/${m.id}`,
      }));
  })) ?? prev.models ?? [];

  const papers = (await run('Hugging Face Daily Papers', async () => {
    const list = await fetchJson('https://hf-mirror.com/api/daily_papers?limit=30');
    return list
      .map((d) => d.paper || d)
      .filter((p) => p?.id && p?.title)
      .sort((a, b) => (b.upvotes || 0) - (a.upvotes || 0))
      .slice(0, 8)
      .map((p) => ({
        title: dec(p.title),
        id: p.id,
        upvotes: p.upvotes || 0,
        authors: (p.authors || []).slice(0, 3).map((a) => a.name).join(', ') +
          ((p.authors || []).length > 3 ? ' 等' : ''),
        url: `https://huggingface.co/papers/${p.id}`,
        date: shortDate(p.publishedAt || p.submittedAt),
      }));
  })) ?? prev.papers ?? [];

  const releases = (await run('GitHub AI 工具 Release', async () => {
    const out = [];
    for (const repo of REPOS) {
      try {
        const arr = await fetchJson(`https://api.github.com/repos/${repo}/releases?per_page=2`, 12);
        const rel = Array.isArray(arr) && arr[0];
        if (!rel?.tag_name) continue;
        out.push({
          tool: repo.split('/')[1],
          repo,
          tag: rel.tag_name,
          date: shortDate(rel.published_at || rel.created_at),
          url: rel.html_url,
        });
      } catch { /* 单仓库失败不影响整体 */ }
    }
    return out.sort((a, b) => b.date.localeCompare(a.date)).slice(0, 12);
  })) ?? prev.releases ?? [];

  const repos = (await run('GitHub 新增高星 AI 仓库', async () => {
    const since = new Date(Date.now() - 14 * 86400e3).toISOString().slice(0, 10);
    const q = encodeURIComponent(`created:>${since} topic:ai`);
    const data = await fetchJson(
      `https://api.github.com/search/repositories?q=${q}&sort=stars&order=desc&per_page=8`
    );
    return (data.items || []).map((r) => ({
      name: r.name,
      owner: r.owner?.login || '',
      stars: r.stargazers_count || 0,
      language: r.language || '—',
      url: r.html_url,
      description: dec(r.description).slice(0, 120),
    }));
  })) ?? prev.repos ?? [];

  const outages = (await run('官方 Statuspage 故障记录', async () => {
    const out = [];
    for (const s of STATUS) {
      try {
        const data = await fetchJson(s.url, 14);
        for (const inc of (data.incidents || []).slice(0, 6)) {
          out.push({
            title: dec(inc.name),
            service: s.name,
            date: shortDate(inc.created_at),
            impact: ['critical', 'major', 'minor'].includes(inc.impact) ? inc.impact : 'notice',
            url: inc.shortlink || inc.html_url || s.url.replace('/api/v2/incidents.json', ''),
          });
        }
      } catch { /* 单服务失败不影响整体 */ }
    }
    return out.sort((a, b) => b.date.localeCompare(a.date)).slice(0, 10);
  })) ?? prev.outages ?? [];

  const policy = (await run('Federal Register AI 规则', async () => {
    const u = 'https://www.federalregister.gov/api/v1/documents.json?' +
      new URLSearchParams({
        'conditions[term]': 'artificial intelligence',
        per_page: '40',
        order: 'newest',
      });
    const data = await fetchJson(u);
    const aiRe = /artificial intelligence|\bAI\b|machine learning|deepfake|algorithmic|generative|automated decision/i;
    return (data.results || [])
      .filter((r) => aiRe.test(r.title || '') || aiRe.test(dec(r.abstract || '')))
      .slice(0, 6)
      .map((r) => ({
        title: dec(r.title),
        date: r.publication_date || '',
        agency: (r.agencies || []).map((a) => a.name).join(', ') || 'US Federal Register',
        type: r.type || 'Notice',
        url: r.html_url,
      }));
  })) ?? prev.policy ?? [];

  const wire = (await run('公司官方博客 Wire', async () => {
    const byCompany = [];
    for (const f of WIRE_FEEDS) {
      try {
        byCompany.push(parseRss(await fetchText(f.url, 18), f.company, 8));
      } catch { /* 单源失败不影响整体 */ }
    }
    // 按公司轮流取，避免单一高产源刷屏
    const out = [];
    for (let i = 0; i < 8; i++) {
      for (const group of byCompany) if (group[i]) out.push(group[i]);
    }
    return out.sort((a, b) => b.date.localeCompare(a.date) || b.time.localeCompare(a.time)).slice(0, 18);
  })) ?? prev.wire ?? [];

  const result = {
    date: today,
    updatedAt: new Date().toISOString(),
    models, papers, releases, repos, outages, policy, wire, sources,
  };
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, JSON.stringify(result, null, 2) + '\n', 'utf-8');
  const okCount = sources.filter((s) => s.ok).length;
  console.log(`== 完成：${okCount}/${sources.length} 个数据源成功 → ${OUT}`);
}

main().catch((e) => { console.error(e); process.exit(1); });
