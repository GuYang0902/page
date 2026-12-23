import type { StandbyModule } from '../types';

const WEEK = ['日', '一', '二', '三', '四', '五', '六'];
const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string));

/** WMO 天气代码 → [描述, 图形] */
const WMO: [number, string, string][] = [
  [0, '晴', '☀️'], [1, '大致晴朗', '🌤️'], [2, '多云', '⛅'], [3, '阴', '☁️'],
  [45, '雾', '🌫️'], [48, '雾凇', '🌫️'],
  [51, '毛毛雨', '🌦️'], [53, '毛毛雨', '🌦️'], [55, '浓毛毛雨', '🌧️'],
  [56, '冻毛毛雨', '🌧️'], [57, '冻毛毛雨', '🌧️'],
  [61, '小雨', '🌧️'], [63, '中雨', '🌧️'], [65, '大雨', '🌧️'],
  [66, '冻雨', '🌧️'], [67, '冻雨', '🌧️'],
  [71, '小雪', '🌨️'], [73, '中雪', '🌨️'], [75, '大雪', '❄️'], [77, '雪粒', '🌨️'],
  [80, '阵雨', '🌦️'], [81, '阵雨', '🌧️'], [82, '暴雨', '⛈️'],
  [85, '阵雪', '🌨️'], [86, '阵雪', '❄️'],
  [95, '雷雨', '⛈️'], [96, '雷雨伴冰雹', '⛈️'], [99, '雷雨伴冰雹', '⛈️'],
];
function wmo(code: number): [string, string] {
  const hit = WMO.find((w) => w[0] === code);
  return hit ? [hit[1], hit[2]] : ['—', '·'];
}

interface Geo { lat: number; lon: number; name: string }
interface WxData {
  current: { temperature_2m: number; relative_humidity_2m: number; weather_code: number; wind_speed_10m: number };
  daily: { time: string[]; weather_code: number[]; temperature_2m_max: number[]; temperature_2m_min: number[] };
}

const geoKey = (city: string) => `sb-geo:${city}`;
const wxKey = (city: string) => `sb-wx:${city}`;

async function geocode(city: string): Promise<Geo> {
  const cached = localStorage.getItem(geoKey(city));
  if (cached) {
    try { return JSON.parse(cached) as Geo; } catch {}
  }
  const r = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=zh&format=json`);
  const j = await r.json();
  const g = j.results && j.results[0];
  if (!g) throw new Error(`找不到城市「${city}」`);
  const out: Geo = { lat: g.latitude, lon: g.longitude, name: g.name || city };
  localStorage.setItem(geoKey(city), JSON.stringify(out));
  return out;
}

async function fetchWx(lat: number, lon: number): Promise<WxData> {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
    `&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m` +
    `&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=4`;
  const r = await fetch(url);
  if (!r.ok) throw new Error(`天气请求失败（${r.status}）`);
  return (await r.json()) as WxData;
}

const weather: StandbyModule = {
  id: 'weather',
  name: '天气',
  desc: '当前天气与三日预报（Open-Meteo，免费无 key）',
  defaults: { city: '北京', refreshMin: 30 },
  form: [
    { key: 'city', label: '城市名（中文/拼音均可）', type: 'text', placeholder: '北京' },
    { key: 'refreshMin', label: '刷新间隔（分钟）', type: 'number', min: 5, max: 180, step: 5 },
  ],
  mount(el, props) {
    const p = { ...this.defaults, ...props } as { city: string; refreshMin: number };
    el.classList.add('m-weather');
    el.innerHTML = `<div class="wx-loading">天气加载中…</div>`;
    let timer = 0;
    let disposed = false;
    const refreshMin = Math.max(5, Number(p.refreshMin) || 30);

    function render(d: WxData, name: string) {
      if (disposed) return;
      const [txt, glyph] = wmo(d.current.weather_code);
      const days = d.daily.time.slice(0, 3).map((t, i) => {
        const label = i === 0 ? '今天' : i === 1 ? '明天' : `周${WEEK[new Date(`${t}T00:00`).getDay()]}`;
        return `<div class="wx-day"><span class="wx-dl">${label}</span><span class="wx-dg">${wmo(d.daily.weather_code[i])[1]}</span><span class="wx-dt">${Math.round(d.daily.temperature_2m_min[i])}° / ${Math.round(d.daily.temperature_2m_max[i])}°</span></div>`;
      }).join('');
      el.innerHTML = `
        <div class="wx-city">${esc(name || p.city)}</div>
        <div class="wx-now"><span class="wx-glyph">${glyph}</span><span class="wx-temp">${Math.round(d.current.temperature_2m)}°</span></div>
        <div class="wx-desc">${txt} · 湿度 ${d.current.relative_humidity_2m}% · 风 ${Math.round(d.current.wind_speed_10m)} km/h</div>
        <div class="wx-days">${days}</div>`;
      el.classList.remove('fade-in');
      void el.offsetWidth;
      el.classList.add('fade-in');
    }

    function renderError(msg: string) {
      if (disposed) return;
      el.innerHTML = `<div class="wx-err">天气加载失败<br><span>${esc(msg)}</span></div>`;
    }

    async function load() {
      const cacheRaw = localStorage.getItem(wxKey(p.city));
      if (cacheRaw) {
        try {
          const c = JSON.parse(cacheRaw) as { t: number; data: WxData; name: string };
          if (Date.now() - c.t < refreshMin * 60000) {
            render(c.data, c.name);
            return;
          }
        } catch {}
      }
      try {
        const geo = await geocode(p.city);
        const data = await fetchWx(geo.lat, geo.lon);
        localStorage.setItem(wxKey(p.city), JSON.stringify({ t: Date.now(), data, name: geo.name }));
        render(data, geo.name);
      } catch (e) {
        if (cacheRaw) {
          try {
            const c = JSON.parse(cacheRaw) as { t: number; data: WxData; name: string };
            render(c.data, c.name);
            return;
          } catch {}
        }
        renderError((e as Error).message || '网络异常');
      }
    }

    load();
    timer = window.setInterval(load, refreshMin * 60000);
    return () => {
      disposed = true;
      clearInterval(timer);
    };
  },
};

export default weather;
