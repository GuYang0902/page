/**
 * 充电待机（StandBy）：模块与配置的类型定义。
 * 灵感来自 iPhone 横屏充电时的「待机显示」：左右两个槽位，各放任意模块。
 */

/** 模块配置表单字段描述：配置页据此自动生成表单，新模块零 UI 成本 */
export interface FieldDef {
  key: string;
  label: string;
  type: 'text' | 'textarea' | 'number' | 'color' | 'select' | 'toggle' | 'date';
  options?: { value: string; label: string }[];
  min?: number;
  max?: number;
  step?: number;
  placeholder?: string;
  hint?: string;
}

export type ModuleProps = Record<string, unknown>;

/** 槽位里的一条模块实例：模块 id + 用户配置 */
export interface ModuleInstance {
  id: string;
  props: ModuleProps;
}

export interface MountCtx {
  night: boolean;
}

/** 模块协议：自带渲染、内部定时与配置表单描述 */
export interface StandbyModule {
  id: string;
  name: string;
  desc: string;
  defaults: ModuleProps;
  form: FieldDef[];
  /** 挂载到元素并启动内部定时器；返回清理函数（淡出后被调用） */
  mount(el: HTMLElement, props: ModuleProps, ctx: MountCtx): void | (() => void);
}

export type NightMode = 'auto' | 'on' | 'off';

export interface StandbyConfig {
  left: ModuleInstance[];    // 左槽模块队列（多于 1 个且开启轮换时依次淡入淡出）
  right: ModuleInstance[];   // 右槽模块队列
  rotateSec: number;         // 槽内轮换间隔（秒，0 = 不轮换）
  fadeMs: number;            // 模块切换淡入淡出时长
  nightMode: NightMode;      // 夜间模式：auto = 22:00–6:00 自动红色暗调
  dimSec: number;            // 无操作变暗秒数（0 = 不变暗）
  accent: string;            // 强调色（空 = 默认）
}
