/**
 * 板块集中配置：新增板块只需在这里加一项，并在当日数据文件里加对应 section。
 * 页面配色、板块锚点、搜索筛选胶囊会自动跟随，无需改布局代码。
 */
export interface SectionMeta {
  key: string;
  num: string;
  title: string;
  en: string;
  desc: string;
  light: [fg: string, bg: string];
  dark: [fg: string, bg: string];
}

export const SECTIONS: SectionMeta[] = [
  {
    key: 'ai', num: '01', title: 'AI 模块', en: 'Artificial Intelligence',
    desc: '前沿模型跨过"自己造工具"的门槛，开放与管控同时收紧。',
    light: ['#5b5bd6', '#eeeeff'], dark: ['#a5b4fc', '#252544'],
  },
  {
    key: 'dev', num: '02', title: '开发者开源', en: 'Dev & Open Source',
    desc: '开源榜单、编码代理与开发工具的新动向，给动手的人看。',
    light: ['#2563eb', '#eaf2ff'], dark: ['#93c5fd', '#1c2b45'],
  },
  {
    key: 'finance', num: '03', title: '财经', en: 'Finance & Markets',
    desc: '股市、利率、汇率与大宗商品，看懂今天钱的流向。',
    light: ['#d92d20', '#fff0ee'], dark: ['#fca5a5', '#3b1d1d'],
  },
  {
    key: 'news', num: '04', title: '时事模块', en: 'Current Affairs',
    desc: '政策部署、民生经济数据与国内外要闻，以官方发布为准。',
    light: ['#0d8a72', '#e8f7f3'], dark: ['#5eead4', '#14332e'],
  },
  {
    key: 'tech', num: '05', title: '科技模块', en: 'Tech & Gadgets',
    desc: '算力估值逻辑被重写，数码系统、智能汽车与网络安全消息密集。',
    light: ['#d97706', '#fff5e6'], dark: ['#fbbf24', '#3b2b17'],
  },
  {
    key: 'ent', num: '06', title: '娱乐模块', en: 'Entertainment',
    desc: '星光大赏余温未散，跨年档陆续开篇，新剧定档与音乐发行集中官宣。',
    light: ['#9333ea', '#f6efff'], dark: ['#d8b4fe', '#2f1f45'],
  },
  {
    key: 'family', num: '07', title: '亲子旅行', en: 'Family & Travel',
    desc: '冬日文旅、亲子研学与适合带娃出行的目的地，周末就有去处。',
    light: ['#d9468f', '#fff0f7'], dark: ['#f9a8d4', '#3b1f32'],
  },
];

export const SECTION_MAP: Record<string, SectionMeta> = Object.fromEntries(
  SECTIONS.map((s) => [s.key, s])
);

/** 生成每个板块的 CSS 变量与样式规则，避免把板块颜色和 key 写死在样式表里 */
export function sectionStyles(): string {
  const rootVars = SECTIONS.map((s) => `--sec-${s.key}: ${s.light[0]}; --sec-${s.key}-bg: ${s.light[1]};`).join('\n  ');
  const darkVars = SECTIONS.map((s) => `--sec-${s.key}: ${s.dark[0]}; --sec-${s.key}-bg: ${s.dark[1]};`).join('\n  ');
  const rules = SECTIONS.map((s) => `
  .s-${s.key} .sec-num { background: var(--sec-${s.key}-bg); color: var(--sec-${s.key}); }
  .s-${s.key} .lead::before { background: var(--sec-${s.key}); }
  .s-${s.key} .tag.hot { background: var(--sec-${s.key}); }
  .s-${s.key} .lk:hover { background: var(--sec-${s.key}-bg); border-color: var(--sec-${s.key}); color: var(--sec-${s.key}); }`).join('');
  return `:root {\n  ${rootVars}\n}\n[data-theme="dark"] {\n  ${darkVars}\n}\n${rules}\n`;
}
