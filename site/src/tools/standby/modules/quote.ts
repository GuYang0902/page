import type { StandbyModule } from '../types';

const QUOTES: [string, string][] = [
  ['Stay hungry, stay foolish.（求知若饥，虚心若愚）', '史蒂夫·乔布斯'],
  ['Talk is cheap. Show me the code.', 'Linus Torvalds'],
  ['简约是复杂的终极形态。', '常被归于达·芬奇'],
  ['The best way to predict the future is to invent it.', 'Alan Kay'],
  ['Make it work, make it right, make it fast.', 'Kent Beck'],
  ['种一棵树最好的时间是十年前，其次是现在。', '谚语'],
  ['凡是过往，皆为序章。', '莎士比亚《暴风雨》'],
  ['路虽远，行则将至；事虽难，做则必成。', '《荀子》'],
  ['合抱之木，生于毫末；九层之台，起于累土。', '《道德经》'],
  ['纸上得来终觉浅，绝知此事要躬行。', '陆游'],
];

const quote: StandbyModule = {
  id: 'quote',
  name: '一句话',
  desc: '每日格言，或自定义文本轮换',
  defaults: { custom: '', rotateMin: 30 },
  form: [
    { key: 'custom', label: '自定义文本（每行一条，留空用内置格言）', type: 'textarea', placeholder: '今天也要好好生活\n早点睡觉' },
    { key: 'rotateMin', label: '轮换间隔（分钟）', type: 'number', min: 1, max: 1440, step: 1 },
  ],
  mount(el, props) {
    const p = { ...this.defaults, ...props } as { custom: string; rotateMin: number };
    el.classList.add('m-quote');
    el.innerHTML = `<div class="q-text"></div><div class="q-author"></div>`;
    const textEl = el.querySelector('.q-text') as HTMLElement;
    const authorEl = el.querySelector('.q-author') as HTMLElement;
    const paint = (item: [string, string]) => {
      textEl.textContent = item[0];
      authorEl.textContent = item[1] || '';
      authorEl.style.display = item[1] ? '' : 'none';
      textEl.classList.remove('q-swap');
      void textEl.offsetWidth;
      textEl.classList.add('q-swap');
    };
    let timer = 0;
    const custom = String(p.custom || '')
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    if (custom.length > 1) {
      const items: [string, string][] = custom.map((s) => [s, '']);
      let i = 0;
      paint(items[0]);
      timer = window.setInterval(() => {
        i = (i + 1) % items.length;
        paint(items[i]);
      }, Math.max(1, Number(p.rotateMin) || 30) * 60000);
    } else {
      const d = new Date();
      const seed = d.getFullYear() * 372 + (d.getMonth() + 1) * 31 + d.getDate();
      paint(QUOTES[seed % QUOTES.length]);
    }
    return () => clearInterval(timer);
  },
};

export default quote;
