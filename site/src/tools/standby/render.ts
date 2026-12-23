/**
 * 渲染核心：左右两个槽位，每槽常驻双层 DOM 做 CrossFade——
 * 新模块淡入、旧模块淡出后销毁，槽内多模块可定时轮换。
 * 另含夜间模式、无操作变暗、全屏与配置热更新。
 */
import { loadConfig, type StandbyConfig } from './config';
import type { ModuleInstance } from './types';
import { getModule } from './modules/registry';

interface Layered extends HTMLElement {
  __cleanup?: () => void;
}

interface SlotRuntime {
  host: HTMLElement;
  instances: ModuleInstance[];
  idx: number;
  timer: number;
}

export function isNightNow(): boolean {
  const h = new Date().getHours();
  return h >= 22 || h < 6;
}

export function mountStandby(root: HTMLElement): void {
  let cfg: StandbyConfig = loadConfig();
  root.classList.add('sb-root');
  root.innerHTML = `
    <div class="sb-grid">
      <section class="sb-slot" data-slot="left"></section>
      <section class="sb-slot" data-slot="right"></section>
    </div>
    <div class="sb-ctl">
      <button type="button" class="sb-btn" data-act="fs" title="全屏（F）">⛶ 全屏</button>
      <a class="sb-btn" href="/tools/standby/settings" title="槽位与模块配置">⚙ 配置</a>
    </div>
    <div class="sb-hint">左右槽位可在「配置」页放任意模块 · F 键全屏 · 无操作自动变暗</div>`;

  const slotEls: Record<'left' | 'right', HTMLElement> = {
    left: root.querySelector('[data-slot="left"]') as HTMLElement,
    right: root.querySelector('[data-slot="right"]') as HTMLElement,
  };
  const slots: Record<'left' | 'right', SlotRuntime> = {
    left: { host: slotEls.left, instances: [], idx: 0, timer: 0 },
    right: { host: slotEls.right, instances: [], idx: 0, timer: 0 },
  };

  function applyAppearance() {
    if (cfg.accent) root.style.setProperty('--sb-accent', cfg.accent);
    else root.style.removeProperty('--sb-accent');
    root.style.setProperty('--sb-fade', `${cfg.fadeMs}ms`);
    root.classList.toggle('night', cfg.nightMode === 'on' || (cfg.nightMode === 'auto' && isNightNow()));
  }

  function fadeOutAndRemove(old: HTMLElement | null) {
    if (!old) return;
    old.classList.remove('on');
    window.setTimeout(() => {
      try {
        (old as Layered).__cleanup?.();
      } catch {}
      old.remove();
    }, cfg.fadeMs + 120);
  }

  function crossfade(slot: SlotRuntime, inst: ModuleInstance) {
    const mod = getModule(inst.id);
    const old = slot.host.querySelector('.sb-layer.on') as HTMLElement | null;
    const pid = JSON.stringify(inst.props);
    // 同模块同配置且还挂着：跳过，保留其内部定时器
    if (old && mod && old.dataset.mid === inst.id && old.dataset.pid === pid) return;

    const layer = document.createElement('div') as Layered;
    layer.className = 'sb-layer';
    layer.dataset.mid = inst.id;
    layer.dataset.pid = pid;
    const box = document.createElement('div');
    box.className = 'sb-mod';
    layer.appendChild(box);
    slot.host.appendChild(layer);
    if (mod) {
      try {
        layer.__cleanup = mod.mount(box, inst.props, { night: root.classList.contains('night') }) || undefined;
      } catch (e) {
        box.textContent = `模块「${mod.name}」加载失败`;
      }
    } else {
      box.textContent = `未知模块：${inst.id}`;
    }
    requestAnimationFrame(() => requestAnimationFrame(() => layer.classList.add('on')));
    fadeOutAndRemove(old);
  }

  function renderSlot(key: 'left' | 'right') {
    const slot = slots[key];
    slot.instances = key === 'left' ? cfg.left : cfg.right;
    if (slot.timer) {
      clearInterval(slot.timer);
      slot.timer = 0;
    }
    const running = slot.host.querySelector('.sb-layer.on') as HTMLElement | null;
    if (!slot.instances.length) {
      if (!running || running.dataset.mid !== '__empty__') {
        const layer = document.createElement('div') as Layered;
        layer.className = 'sb-layer';
        layer.dataset.mid = '__empty__';
        layer.innerHTML = `<div class="sb-mod sb-empty">此槽位还没有模块<br><span>去右上角「配置」添加</span></div>`;
        slot.host.appendChild(layer);
        requestAnimationFrame(() => requestAnimationFrame(() => layer.classList.add('on')));
        if (running && running.dataset.mid !== '__empty__') fadeOutAndRemove(running);
      }
      return;
    }
    slot.idx = Math.min(slot.idx, slot.instances.length - 1);
    crossfade(slot, slot.instances[slot.idx]);
    if (slot.instances.length > 1 && cfg.rotateSec > 0) {
      slot.timer = window.setInterval(() => {
        slot.idx = (slot.idx + 1) % slot.instances.length;
        crossfade(slot, slot.instances[slot.idx]);
      }, Math.max(5, cfg.rotateSec) * 1000);
    }
  }

  function rebuild() {
    renderSlot('left');
    renderSlot('right');
  }

  // 夜间模式随时间自动切换
  const nightTimer = window.setInterval(applyAppearance, 60000);

  // 无操作变暗（对标 StandBy 的自动熄屏）
  let dimTimer = 0;
  function wake() {
    root.classList.remove('dim');
    if (dimTimer) clearTimeout(dimTimer);
    if (cfg.dimSec > 0) dimTimer = window.setTimeout(() => root.classList.add('dim'), cfg.dimSec * 1000);
  }
  for (const evt of ['mousemove', 'mousedown', 'keydown', 'touchstart', 'wheel'] as const) {
    root.addEventListener(evt, wake, { passive: true });
  }

  // 全屏与快捷键
  async function toggleFs() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await root.requestFullscreen();
    } catch {}
  }
  (root.querySelector('[data-act="fs"]') as HTMLButtonElement).addEventListener('click', toggleFs);
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'f' || e.key === 'F') toggleFs();
  };
  document.addEventListener('keydown', onKey);

  // 配置页保存后本页热更新（跨标签页）
  window.addEventListener('storage', (e) => {
    if (e.key === 'standby-config') {
      cfg = loadConfig();
      applyAppearance();
      rebuild();
    }
  });

  applyAppearance();
  rebuild();
  wake();
}
