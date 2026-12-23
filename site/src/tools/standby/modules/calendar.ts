import type { StandbyModule } from '../types';

const WEEK = ['日', '一', '二', '三', '四', '五', '六'];

const calendar: StandbyModule = {
  id: 'calendar',
  name: '日历',
  desc: '日期、星期与年度进度条',
  defaults: { showProgress: true, color: '' },
  form: [
    { key: 'showProgress', label: '显示年度进度条', type: 'toggle' },
    { key: 'color', label: '文字颜色（空 = 主题）', type: 'color', placeholder: '#eef1f7' },
  ],
  mount(el, props) {
    const p = { ...this.defaults, ...props } as { showProgress: boolean; color: string };
    el.classList.add('m-calendar');
    if (p.color) el.style.color = p.color;
    const d = new Date();
    const start = new Date(d.getFullYear(), 0, 1).getTime();
    const end = new Date(d.getFullYear(), 11, 31).getTime();
    const dayOfYear = Math.floor((d.getTime() - start) / 86400000) + 1;
    const total = Math.floor((end - start) / 86400000) + 1;
    const pct = (dayOfYear / total) * 100;
    const weekNo = Math.ceil((dayOfYear + new Date(d.getFullYear(), 0, 1).getDay()) / 7);
    el.innerHTML = `
      <div class="cal-big">${d.getMonth() + 1} 月 ${d.getDate()} 日</div>
      <div class="cal-sub">${d.getFullYear()} 年 · 星期${WEEK[d.getDay()]} · 第 ${weekNo} 周</div>
      ${p.showProgress ? `<div class="cal-bar"><i data-w="${pct.toFixed(1)}"></i></div><div class="cal-cap">${d.getFullYear()} 年已过 ${pct.toFixed(1)}%</div>` : ''}`;
    const bar = el.querySelector('.cal-bar i') as HTMLElement | null;
    if (bar) {
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          bar.style.width = `${bar.dataset.w}%`;
        })
      );
    }
  },
};

export default calendar;
