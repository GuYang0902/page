import type { StandbyModule } from '../types';
import { listPhotos } from '../photoStore';

const photos: StandbyModule = {
  id: 'photos',
  name: '照片幻灯片',
  desc: '本地照片 + 图片 URL 轮播，交叉淡入淡出与缓慢放大',
  defaults: { interval: 8, kenburns: true, fit: 'cover', urls: '' },
  form: [
    { key: 'interval', label: '切换间隔（秒）', type: 'number', min: 3, max: 120, step: 1 },
    { key: 'kenburns', label: '缓慢放大动效', type: 'toggle' },
    { key: 'fit', label: '填充方式', type: 'select', options: [{ value: 'cover', label: '裁剪填满' }, { value: 'contain', label: '完整显示' }] },
    { key: 'urls', label: '图片 URL（每行一个）', type: 'textarea', placeholder: 'https://example.com/a.jpg' },
  ],
  mount(el, props) {
    const p = { ...this.defaults, ...props } as { interval: number; kenburns: boolean; fit: string; urls: string };
    el.classList.add('m-photos');
    let timer = 0;
    let disposed = false;
    const blobUrls: string[] = [];

    function revokeAll() {
      blobUrls.splice(0).forEach((u) => URL.revokeObjectURL(u));
    }

    async function start() {
      const items: string[] = [];
      try {
        const local = await listPhotos();
        for (const ph of local) {
          const u = URL.createObjectURL(ph.blob);
          blobUrls.push(u);
          items.push(u);
        }
      } catch {}
      const urls = String(p.urls || '')
        .split('\n')
        .map((s) => s.trim())
        .filter((s) => /^https?:\/\//.test(s));
      items.push(...urls);
      if (disposed) {
        revokeAll();
        return;
      }
      if (!items.length) {
        el.innerHTML = `<div class="ph-hint"><div class="ph-hint-t">还没有照片</div><div class="ph-hint-d">打开右上角「配置」上传本地照片，或填写图片 URL</div></div>`;
        return;
      }
      el.innerHTML = `<div class="ph-stack"></div><div class="ph-dots"></div>`;
      const stack = el.querySelector('.ph-stack') as HTMLElement;
      const dots = el.querySelector('.ph-dots') as HTMLElement;
      if (items.length > 12) dots.style.display = 'none';
      let idx = 0;
      let prev: HTMLElement | null = null;
      const intervalMs = Math.max(3, Number(p.interval) || 8) * 1000;
      const show = (i: number) => {
        const layer = document.createElement('div');
        layer.className = 'ph-layer' + (p.kenburns ? ' kb' : '');
        const img = document.createElement('img');
        img.src = items[i];
        img.alt = '';
        img.style.objectFit = p.fit === 'contain' ? 'contain' : 'cover';
        layer.appendChild(img);
        stack.appendChild(layer);
        requestAnimationFrame(() => requestAnimationFrame(() => layer.classList.add('on')));
        if (prev) {
          const old = prev;
          window.setTimeout(() => old.remove(), 1300);
        }
        prev = layer;
        dots.querySelectorAll('i').forEach((d, k) => d.classList.toggle('cur', k === i));
      };
      items.forEach((_, k) => {
        const d = document.createElement('i');
        if (k === 0) d.classList.add('cur');
        dots.appendChild(d);
      });
      show(0);
      timer = window.setInterval(() => {
        idx = (idx + 1) % items.length;
        show(idx);
      }, intervalMs);
    }

    start();
    return () => {
      disposed = true;
      clearInterval(timer);
      revokeAll();
    };
  },
};

export default photos;
