/**
 * 精确时间工具：用户配置（颜色 / 动效 / 大小布局 / 毫秒）
 * 存储在浏览器 localStorage，时钟页与配置页共享同一份定义。
 */

export type AnimationStyle = 'none' | 'fade' | 'flip' | 'blur';
export type AlignStyle = 'left' | 'center' | 'right';

export interface ClockConfig {
  // 颜色
  textColor: string;       // 时钟主色（空 = 跟随主题）
  accentColor: string;     // 强调色（毫秒、节气、hover）
  bgColor: string;         // 卡片背景（空 = 跟随主题）
  // 动效
  showMs: boolean;         // 显示毫秒
  animation: AnimationStyle; // 秒数切换动效
  // 大小布局
  fontSize: number;        // 时钟字号基准（rem），如 8
  align: AlignStyle;       // 对齐方式
  letterSpacing: number;   // 字间距（em）
  // 布局显隐
  showWorld: boolean;      // 显示世界时钟
  showSun: boolean;        // 显示日出日落
}

/** 默认配置：去掉毫秒，其余用主题默认值 */
export const DEFAULT_CONFIG: ClockConfig = {
  textColor: '',
  accentColor: '',
  bgColor: '',
  showMs: false,
  animation: 'none',
  fontSize: 8,
  align: 'center',
  letterSpacing: -0.02,
  showWorld: true,
  showSun: true,
};

const KEY = 'exact-time-config';

/** 读取配置，与默认值合并，容错损坏数据 */
export function loadConfig(): ClockConfig {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...DEFAULT_CONFIG };
    const parsed = JSON.parse(raw) as Partial<ClockConfig>;
    return { ...DEFAULT_CONFIG, ...parsed };
  } catch {
    return { ...DEFAULT_CONFIG };
  }
}

/** 保存配置 */
export function saveConfig(cfg: ClockConfig): void {
  localStorage.setItem(KEY, JSON.stringify(cfg));
}

/** 重置为默认 */
export function resetConfig(): ClockConfig {
  localStorage.removeItem(KEY);
  return { ...DEFAULT_CONFIG };
}
