/** 倒计时工具逻辑：纯函数。 */
export function breakdown(target: number, from = Date.now()): {
  days: number; hours: number; minutes: number; seconds: number; expired: boolean;
} {
  let diff = Math.max(0, target - from);
  const expired = target <= from;
  const days = Math.floor(diff / 86400000); diff -= days * 86400000;
  const hours = Math.floor(diff / 3600000); diff -= hours * 3600000;
  const minutes = Math.floor(diff / 60000); diff -= minutes * 60000;
  const seconds = Math.floor(diff / 1000);
  return { days, hours, minutes, seconds, expired };
}
