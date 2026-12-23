import type { StandbyModule } from '../types';

const nextYear = () => `${new Date().getFullYear() + 1}-01-01`;

const countdown: StandbyModule = {
  id: 'countdown',
  name: '倒计时',
  desc: '距离目标日期的 天 / 时 / 分 / 秒',
  defaults: { label: '元旦', target: nextYear(), showSeconds: true },
  form: [
    { key: 'label', label: '标题（显示为「距离 ××」）', type: 'text', placeholder: '元旦' },
    { key: 'target', label: '目标日期', type: 'date' },
    { key: 'showSeconds', label: '显示时分秒', type: 'toggle' },
  ],
  mount(el, props) {
    const p = { ...this.defaults, ...props } as { label: string; target: string; showSeconds: boolean };
    el.classList.add('m-countdown');
    el.innerHTML = `<div class="cd-label"></div><div class="cd-days">--</div><div class="cd-hms" hidden></div>`;
    const labelEl = el.querySelector('.cd-label') as HTMLElement;
    const daysEl = el.querySelector('.cd-days') as HTMLElement;
    const hmsEl = el.querySelector('.cd-hms') as HTMLElement;
    hmsEl.hidden = !p.showSeconds;
    labelEl.textContent = p.label ? `距离${p.label}` : '';
    const target = new Date(`${p.target}T00:00:00`).getTime();
    if (Number.isNaN(target)) {
      daysEl.textContent = '日期无效';
      daysEl.classList.add('cd-err');
      return;
    }
    let lastDay = -1;
    const tick = () => {
      const diff = target - Date.now();
      if (diff <= 0) {
        daysEl.textContent = '已到达';
        hmsEl.hidden = true;
        return;
      }
      const d = Math.floor(diff / 86400000);
      if (d !== lastDay) {
        lastDay = d;
        daysEl.classList.remove('cd-swap');
        void daysEl.offsetWidth;
        daysEl.classList.add('cd-swap');
        daysEl.textContent = String(d);
      }
      if (p.showSeconds) {
        const hh = Math.floor((diff % 86400000) / 3600000);
        const mm = Math.floor((diff % 3600000) / 60000);
        const ss = Math.floor((diff % 60000) / 1000);
        hmsEl.textContent = `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
      }
    };
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => clearInterval(timer);
  },
};

export default countdown;
