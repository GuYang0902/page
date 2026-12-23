/**
 * 工具注册表：全站工具的唯一真相源。
 * 首页宫格、工具列表、搜索、分类筛选全部从这里派生。
 * 新增工具：加一个条目 + 建一个 src/pages/tools/<id>.astro 页面即可。
 */
import { SIMPLE_TOOLS } from './simple';

export interface ToolMeta {
  id: string;
  name: string;
  desc: string;
  category: string;
  icon: string;
  mode: 'client' | 'server';
  href: string;
}

// 手工工具（独立页面，复杂 UI）
const featured: ToolMeta[] = [
  { id: 'json-formatter', name: 'JSON 格式化', desc: '格式化、压缩、校验 JSON', category: '开发', icon: '{}', mode: 'client', href: '/tools/json-formatter' },
  { id: 'timestamp', name: '时间戳转换', desc: 'Unix 时间戳与日期互转', category: '开发', icon: 'T', mode: 'client', href: '/tools/timestamp' },
  { id: 'countdown', name: '倒计时', desc: '设定目标时间，实时显示剩余', category: '实用', icon: '◷', mode: 'client', href: '/tools/countdown' },
  { id: 'exact-time', name: '精确时间', desc: '实时时钟、日期与日出日落', category: '实用', icon: '◴', mode: 'client', href: '/tools/exact-time' },
  { id: 'standby', name: '充电待机', desc: '仿 iPhone 横屏充电待机屏：双槽模块、淡入淡出、夜间模式', category: '实用', icon: '▤', mode: 'client', href: '/tools/standby' },
  { id: 'short-link', name: '短链接', desc: '长链接转短链（需后端）', category: '实用', icon: '↗', mode: 'server', href: '/tools/short-link' },
];

// 简单工具（数据驱动，通用页面）自动映射为注册表条目
const simple: ToolMeta[] = SIMPLE_TOOLS.map((t) => ({
  id: t.id,
  name: t.name,
  desc: t.desc,
  category: t.category,
  icon: t.icon,
  mode: 'client' as const,
  href: `/tools/simple/${t.id}`,
}));

// 唯一真相源：列表页、搜索、分类、首页全都从这里派生
export const tools: ToolMeta[] = [...featured, ...simple];

export const categories = [...new Set(tools.map((t) => t.category))];

export function getTool(id: string): ToolMeta | undefined {
  return tools.find((t) => t.id === id);
}
