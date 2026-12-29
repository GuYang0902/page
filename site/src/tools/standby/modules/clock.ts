import type { StandbyModule } from '../types';
import { observeFitText } from '../fitText';

const WEEK = ['日', '一', '二', '三', '四', '五', '六'];

const clock: StandbyModule = {
  id: 'clock',
  name: '大时钟',
  desc: '大字号时间与日期，分钟切换带淡入淡出',
  defaults: { hour24: true, showSeconds: false, showDate: true, color: '' },
  form: [
    { key: 'hour24', label: '24 小时制', type: 'toggle' },
    { key: 'showSeconds', label: '显示秒', type: 'toggle' },
    { key: 'showDate', label: '显示日期', type: 'toggle' },
    { key: 'color', label: '文字颜色（空 = 主题）', type: 'color', placeholder: '#eef1f7' },
  ],
  mount(el, props) {
    const p = { ...this.defaults, ...props } as { hour24: boolean; showSeconds: boolean; showDate: boolean; color: string };
    el.classList.add('m-clock');
    if (p.color) el.style.color = p.color;
    el.innerHTML = `
      <div class="clk-time"><span class="clk-hm">--:--</span><span class="clk-ss" hidden></span><span class="clk-ap" hidden></span></div>
      <div class="clk-date" hidden></div>`;
    const hmEl = el.querySelector('.clk-hm') as HTMLElement;
    const ssEl = el.querySelector('.clk-ss') as HTMLElement;
    const apEl = el.querySelector('.clk-ap') as HTMLElement;
    const dateEl = el.querySelector('.clk-date') as HTMLElement;
    ssEl.hidden = !p.showSeconds;
    dateEl.hidden = !p.showDate;
    let lastHm = '';
    const tick = () => {
      const d = new Date();
      let h = d.getHours();
      if (!p.hour24) {
        apEl.hidden = false;
        apEl.textContent = h < 12 ? 'AM' : 'PM';
        h = h % 12 || 12;
      }
      const hm = `${String(h).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
      if (hm !== lastHm) {
        lastHm = hm;
        hmEl.classList.remove('clk-swap');
        void hmEl.offsetWidth;
        hmEl.classList.add('clk-swap');
        hmEl.textContent = hm;
        if (p.showDate) {
          dateEl.textContent = `${d.getFullYear()} 年 ${d.getMonth() + 1} 月 ${d.getDate()} 日 · 星期${WEEK[d.getDay()]}`;
        }
      }
      if (p.showSeconds) ssEl.textContent = String(d.getSeconds()).padStart(2, '0');
    };
    const fit = observeFitText(el, ['.clk-time', '.clk-date'], 22);
    tick();
    fit.refit();
    const timer = window.setInterval(tick, 1000);
    return () => {
      clearInterval(timer);
      fit.destroy();
    };
  },
};

export default clock;
