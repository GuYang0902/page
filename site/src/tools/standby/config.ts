/**
 * 充电待机：用户配置，存 localStorage，展示页与配置页共享同一份定义。
 * 沿用 exact-time/config.ts 的容错模式：损坏数据回退默认值。
 */
import type { ModuleInstance, ModuleProps, StandbyConfig } from './types';
export type { StandbyConfig };

const KEY = 'standby-config';

export const DEFAULT_CONFIG: StandbyConfig = {
  left: [{ id: 'clock', props: {} }],
  right: [{ id: 'weather', props: {} }],
  rotateSec: 0,
  fadeMs: 900,
  nightMode: 'auto',
  dimSec: 60,
  accent: '',
};

function num(v: unknown, fallback: number, min: number, max: number): number {
  const n = Number(v);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function sanitizeInstances(list: unknown): ModuleInstance[] {
  if (!Array.isArray(list)) return [];
  const out: ModuleInstance[] = [];
  for (const x of list) {
    if (!x || typeof x !== 'object') continue;
    const id = (x as ModuleInstance).id;
    if (typeof id !== 'string' || !id) continue;
    const props: ModuleProps = (x as ModuleInstance).props;
    out.push({ id, props: props && typeof props === 'object' ? props : {} });
  }
  return out;
}

export function loadConfig(): StandbyConfig {
  const fallback: StandbyConfig = JSON.parse(JSON.stringify(DEFAULT_CONFIG));
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return fallback;
    const p = JSON.parse(raw) as Partial<StandbyConfig>;
    return {
      left: sanitizeInstances(p.left),
      right: sanitizeInstances(p.right),
      rotateSec: num(p.rotateSec, fallback.rotateSec, 0, 3600),
      fadeMs: num(p.fadeMs, fallback.fadeMs, 100, 3000),
      nightMode: p.nightMode === 'on' || p.nightMode === 'off' ? p.nightMode : 'auto',
      dimSec: num(p.dimSec, fallback.dimSec, 0, 3600),
      accent: typeof p.accent === 'string' ? p.accent : '',
    };
  } catch {
    return fallback;
  }
}

export function saveConfig(cfg: StandbyConfig): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(cfg));
  } catch {}
}

export function resetConfig(): StandbyConfig {
  try {
    localStorage.removeItem(KEY);
  } catch {}
  return JSON.parse(JSON.stringify(DEFAULT_CONFIG));
}

export function exportJSON(cfg: StandbyConfig): string {
  return JSON.stringify(cfg, null, 2);
}

export function importJSON(text: string): StandbyConfig | null {
  try {
    const p = JSON.parse(text) as Partial<StandbyConfig>;
    return {
      left: sanitizeInstances(p.left),
      right: sanitizeInstances(p.right),
      rotateSec: num(p.rotateSec, DEFAULT_CONFIG.rotateSec, 0, 3600),
      fadeMs: num(p.fadeMs, DEFAULT_CONFIG.fadeMs, 100, 3000),
      nightMode: p.nightMode === 'on' || p.nightMode === 'off' ? p.nightMode : 'auto',
      dimSec: num(p.dimSec, DEFAULT_CONFIG.dimSec, 0, 3600),
      accent: typeof p.accent === 'string' ? p.accent : '',
    };
  } catch {
    return null;
  }
}
