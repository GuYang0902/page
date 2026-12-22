/** 时间戳工具逻辑：纯函数。 */
export function toDate(ts: number): { local: string; utc: string } {
  const d = new Date(ts);
  return { local: d.toLocaleString('zh-CN'), utc: d.toISOString() };
}

export function toTimestamp(dateStr: string): number {
  const t = new Date(dateStr).getTime();
  if (Number.isNaN(t)) throw new Error('无效日期');
  return Math.floor(t / 1000);
}

export function now(): number {
  return Math.floor(Date.now() / 1000);
}
