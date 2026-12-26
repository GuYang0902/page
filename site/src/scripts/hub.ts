// AI 聚合导航台交互：智能检索 / 命令 / AI 直达 / 收藏 / 自定义站点 / 推荐
interface HubItem {
  name: string;
  url: string;
  desc: string;
  tags?: string[];
  hot?: boolean;
  custom?: boolean;
  category?: string;
  categoryTitle?: string;
  accent?: string;
}
interface HubCategory {
  key: string;
  title: string;
  en: string;
  desc: string;
  icon: string;
  accent: string;
  items: HubItem[];
}
interface AiTarget { name: string; url: string; icon: string; }

const dataEl = document.getElementById('hbData');
if (dataEl) {
  const parsed = JSON.parse(dataEl.textContent || '{}') as {
    categories: HubCategory[];
    aiTargets: AiTarget[];
  };
  const categories: HubCategory[] = parsed.categories || [];
  const aiTargets: AiTarget[] = parsed.aiTargets || [];

  const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T | null;
  const input = $<HTMLInputElement>('hbInput');
  if (input && window.innerWidth <= 720) input.placeholder = '搜索站点、>ai 或粘贴网址…';
  const suggest = $('hbSuggest');
  const aiBar = $('hbAiBar');
  const catsEl = $('hbCats');
  const groupsEl = $('hbGroups');
  const recoGrid = $('hbRecoGrid');
  const recoSection = $('hbRecoSection');
  const recoDesc = $('hbRecoDesc');
  const recoCount = $('hbRecoCount');
  const recentSection = $('hbRecentSection');
  const recentEl = $('hbRecent');
  const clearBtn = $('hbClear');
  const viewBtn = $('hbViewBtn');
  const sortEl = $<HTMLSelectElement>('hbSort');
  const starBtn = $('hbStarBtn');
  const modal = $('hbModal');
  const form = $<HTMLFormElement>('hbForm');
  const toastEl = $('hbToast');
  const fileEl = $<HTMLInputElement>('hbFile');

  const LS = {
    stars: 'hb_stars',
    recent: 'hb_recent',
    custom: 'hb_custom',
    view: 'hb_view',
  };
  const read = <T>(key: string, fallback: T): T => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : fallback;
    } catch { return fallback; }
  };
  const write = (key: string, val: unknown) => {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch { /* ignore */ }
  };
  const esc = (s: string) => String(s || '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c] as string));
  const initial = (name: string) => (name.trim()[0] || '?').toUpperCase();
  const accentOf = (key?: string) => categories.find((c) => c.key === key)?.accent || '#7c5cff';

  let stars = new Set<string>(read<string[]>(LS.stars, []));
  let recents = read<string[]>(LS.recent, []);
  let customs = read<HubItem[]>(LS.custom, []);
  let view = read<string>(LS.view, 'grid');

  const state = {
    q: '',
    cat: 'all',
    sort: 'default',
    onlyStars: false,
    recoSeed: 0,
    sgIndex: -1,
    sgItems: [] as { label: string; url: string; desc: string; icon: string; accent: string; tag: string }[],
  };

  const allItems = (): HubItem[] => {
    const builtin = categories.flatMap((c) =>
      c.items.map((it) => ({ ...it, category: c.key, categoryTitle: c.title, accent: c.accent }))
    );
    return [...customs.map((it) => ({ ...it, custom: true, accent: accentOf(it.category) })), ...builtin];
  };
  const keyOf = (it: HubItem) => it.url.replace(/\/$/, '').toLowerCase();

  let toastTimer = 0;
  const toast = (msg: string) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toastEl.classList.remove('show'), 2200);
  };

  // 时钟与问候
  const clock = $('hbClock');
  const greeting = $('hbGreeting');
  const tickClock = () => {
    const d = new Date();
    if (clock) {
      clock.textContent = `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}  ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}:${String(d.getSeconds()).padStart(2, '0')}`;
    }
    if (greeting) {
      const h = d.getHours();
      greeting.textContent = h < 6 ? '夜深了，注意休息' : h < 11 ? '早上好' : h < 14 ? '中午好' : h < 18 ? '下午好' : h < 23 ? '晚上好' : '夜深了';
    }
  };
  tickClock();
  setInterval(tickClock, 1000);

  // 卡片渲染
  const cardHtml = (it: HubItem): string => {
    const k = keyOf(it);
    const starred = stars.has(k);
    const tags = (it.tags || []).slice(0, 3).map((t) => `<span class="hb-tag">${esc(t)}</span>`).join('');
    return `<article class="hb-card${it.custom ? ' mine' : ''}" style="--c:${esc(it.accent || '#7c5cff')}">
      <a class="hb-card-link" href="${esc(it.url)}" target="_blank" rel="noopener" aria-label="打开 ${esc(it.name)}"></a>
      <div class="hb-card-top">
        <div class="hb-card-ico" aria-hidden="true">${esc(initial(it.name))}</div>
        <div class="hb-card-name">${esc(it.name)}</div>
        ${it.hot ? '<span class="hb-hot">HOT</span>' : ''}
      </div>
      <div class="hb-card-desc">${esc(it.desc || '')}</div>
      <div class="hb-card-foot">
        <div class="hb-tags">${tags}</div>
        <div class="hb-acts">
          <button type="button" class="hb-iconbtn hb-star${starred ? ' starred' : ''}" data-act="star" data-key="${esc(k)}" title="${starred ? '取消收藏' : '收藏'}">${starred ? '★' : '☆'}</button>
          <button type="button" class="hb-iconbtn" data-act="copy" data-url="${esc(it.url)}" title="复制链接">⧉</button>
          ${it.custom ? `<button type="button" class="hb-iconbtn hb-del" data-act="del" data-key="${esc(k)}" title="删除">×</button>` : ''}
        </div>
      </div>
    </article>`;
  };

  // 分类胶囊
  const renderCats = () => {
    if (!catsEl) return;
    const items = allItems();
    const counts = new Map<string, number>();
    items.forEach((it) => counts.set(it.category || 'other', (counts.get(it.category || 'other') || 0) + 1));
    const all = `<button type="button" class="hb-cat${state.cat === 'all' ? ' active' : ''}" data-cat="all">✦ 全部 <em>${items.length}</em></button>`;
    const mine = `<button type="button" class="hb-cat${state.cat === 'stars' ? ' active' : ''}" data-cat="stars">★ 收藏 <em>${stars.size}</em></button>`;
    const rest = categories.map((c) =>
      `<button type="button" class="hb-cat${state.cat === c.key ? ' active' : ''}" data-cat="${esc(c.key)}">${esc(c.icon)} ${esc(c.title)} <em>${counts.get(c.key) || 0}</em></button>`
    ).join('');
    catsEl.innerHTML = all + mine + rest;
  };

  // 匹配打分
  const score = (it: HubItem, q: string): number => {
    const s = q.toLowerCase();
    const name = it.name.toLowerCase();
    const desc = (it.desc || '').toLowerCase();
    const tags = (it.tags || []).join(' ').toLowerCase();
    const cat = (it.categoryTitle || '').toLowerCase();
    let v = 0;
    if (name.includes(s)) v += 100;
    if (name.startsWith(s)) v += 40;
    if (tags.includes(s)) v += 45;
    if (desc.includes(s)) v += 20;
    if (cat.includes(s)) v += 15;
    // 多词匹配
    const words = s.split(/\s+/).filter(Boolean);
    if (words.length > 1) {
      const hay = `${name} ${desc} ${tags} ${cat}`;
      v += words.filter((w) => hay.includes(w)).length * 18;
    }
    if (it.hot) v += 4;
    if (stars.has(keyOf(it))) v += 3;
    return v;
  };

  // 主目录渲染
  const renderGroups = () => {
    if (!groupsEl) return;
    const q = state.q.trim();
    let items = allItems();

    if (state.cat === 'stars') items = items.filter((it) => stars.has(keyOf(it)));
    else if (state.cat !== 'all') items = items.filter((it) => it.category === state.cat);

    if (q && !q.startsWith('>')) items = items.filter((it) => score(it, q) > 0);
    if (state.onlyStars) items = items.filter((it) => stars.has(keyOf(it)));

    if (state.sort === 'hot') items.sort((a, b) => Number(!!b.hot) - Number(!!a.hot) || a.name.localeCompare(b.name));
    else if (state.sort === 'name') items.sort((a, b) => a.name.localeCompare(b.name, 'zh-CN'));
    else if (q) items.sort((a, b) => score(b, q) - score(a, q));

    if (!items.length) {
      groupsEl.innerHTML = `<div class="hb-empty">没有找到匹配的站点。试试换个关键词，或点「＋ 添加网址」把它收进来。</div>`;
      return;
    }

    const listClass = view === 'list' ? ' list' : '';
    if (state.cat !== 'all' && state.cat !== 'stars' && !q) {
      const c = categories.find((x) => x.key === state.cat);
      if (c) {
        groupsEl.innerHTML = `<div class="hb-grid${listClass}">${items.map(cardHtml).join('')}</div>`;
        return;
      }
    }
    if (q) {
      groupsEl.innerHTML = `<div class="hb-grid${listClass}">${items.map(cardHtml).join('')}</div>`;
      return;
    }

    const order = state.cat === 'stars' ? categories.map((c) => c.key) : [state.cat, ...categories.filter((c) => c.key !== state.cat).map((c) => c.key)];
    groupsEl.innerHTML = order.map((key) => {
      const c = categories.find((x) => x.key === key);
      if (!c) return '';
      const list = items.filter((it) => it.category === key);
      if (!list.length) return '';
      return `<div class="hb-section" style="margin-top:32px">
        <div class="hb-head">
          <div class="hb-head-l">
            <div class="hb-head-ico" style="background:${esc(c.accent)}">${esc(c.icon)}</div>
            <div>
              <div class="hb-head-en">${esc(c.en)}</div>
              <h2>${esc(c.title)}</h2>
              <p class="hb-head-desc">${esc(c.desc)}</p>
            </div>
          </div>
          <span class="hb-count">${list.length} 个站点</span>
        </div>
        <div class="hb-grid${listClass}">${list.map(cardHtml).join('')}</div>
      </div>`;
    }).join('');
  };

  // 智能推荐
  const renderReco = () => {
    if (!recoGrid || !recoSection) return;
    const h = new Date().getHours();
    let prefer: string[];
    let label: string;
    if (h >= 5 && h < 11) { prefer = ['news', 'ai', 'mine']; label = '早晨适合先扫一眼资讯与 AI 动态'; }
    else if (h >= 11 && h < 18) { prefer = ['dev', 'tools', 'ai']; label = '下午 leaning 开发效率与趁手工具'; }
    else if (h >= 18 && h < 23) { prefer = ['sci', 'life', 'news']; label = '晚上适合读点科学、灵感与深度内容'; }
    else { prefer = ['life', 'sci', 'mine']; label = '深夜模式：轻量阅读与灵感收藏'; }
    label = label.replace('leaning', '更适合');

    const ranked = allItems().map((it, idx) => {
      let s = (it.hot ? 6 : 0) + (stars.has(keyOf(it)) ? 8 : 0);
      const pi = prefer.indexOf(it.category || '');
      if (pi >= 0) s += 12 - pi * 3;
      // 确定性伪随机，换一批时变化
      s += ((idx * 37 + state.recoSeed * 17) % 11) * 0.6;
      return { it, s };
    }).sort((a, b) => b.s - a.s).slice(0, 6).map((x) => x.it);

    recoSection.style.display = 'block';
    if (recoDesc) recoDesc.textContent = label;
    if (recoCount) recoCount.textContent = `${ranked.length} 条精选`;
    recoGrid.innerHTML = ranked.map(cardHtml).join('');
  };

  // 最近访问
  const renderRecent = () => {
    if (!recentSection || !recentEl) return;
    const items = allItems();
    const list = recents.map((k) => items.find((it) => keyOf(it) === k)).filter(Boolean) as HubItem[];
    if (!list.length) { recentSection.style.display = 'none'; return; }
    recentSection.style.display = 'block';
    recentEl.innerHTML = list.slice(0, 10).map((it) =>
      `<a href="${esc(it.url)}" target="_blank" rel="noopener" data-recent="${esc(keyOf(it))}"><i>${esc(it.categoryTitle || '站点')}</i>${esc(it.name)}</a>`
    ).join('');
  };

  // 建议面板 + AI 直达条
  const renderSuggest = () => {
    if (!suggest || !input) return;
    const q = input.value.trim();
    state.sgItems = [];
    if (clearBtn) clearBtn.classList.toggle('show', !!q);

    if (q.startsWith('>')) {
      const cmd = q.toLowerCase();
      const cmdMap = categories.map((c) => ({ cmd: `>${c.key}`, label: `切换到「${c.title}」分类`, desc: c.desc, icon: c.icon, accent: c.accent, url: '' }));
      cmdMap.push(
        { cmd: '>random', label: '随机逛逛一个站点', desc: '从全部收录里随机打开', icon: '◈', accent: '#22d3ee', url: '' },
        { cmd: '>star', label: '只看我的收藏', desc: '切换到收藏视图', icon: '★', accent: '#fbbf24', url: '' },
        { cmd: '>all', label: '显示全部站点', desc: '取消分类与收藏筛选', icon: '✦', accent: '#7c5cff', url: '' }
      );
      state.sgItems = cmdMap.filter((c) => c.cmd.startsWith(cmd)).map((c) => ({
        label: `${c.cmd}  ${c.label}`, url: c.cmd, desc: c.desc, icon: c.icon, accent: c.accent, tag: '命令',
      }));
    } else if (q) {
      const isDomain = /^[a-z0-9-]+(\.[a-z0-9-]+)+(?:\/\S*)?$/i.test(q) && !/\s/.test(q);
      if (isDomain) {
        const url = /^https?:\/\//i.test(q) ? q : `https://${q}`;
        state.sgItems.push({ label: `直接打开 ${q}`, url, desc: '识别为网址，回车即可访问', icon: '↗', accent: '#22d3ee', tag: '网址' });
      }
      allItems().filter((it) => score(it, q) > 0)
        .sort((a, b) => score(b, q) - score(a, q))
        .slice(0, 8 - state.sgItems.length)
        .forEach((it) => state.sgItems.push({
          label: it.name, url: it.url, desc: it.desc, icon: initial(it.name), accent: it.accent || '#7c5cff', tag: it.categoryTitle || '站点',
        }));
    } else {
      // 空输入时展示常用入口
      const hot = allItems().filter((it) => it.hot).slice(0, 6);
      state.sgItems = hot.map((it) => ({
        label: it.name, url: it.url, desc: it.desc, icon: initial(it.name), accent: it.accent || '#7c5cff', tag: it.categoryTitle || '热门',
      }));
    }

    state.sgIndex = -1;
    const label = q.startsWith('>') ? '可执行命令' : q ? '匹配结果' : '热门快捷';
    suggest.innerHTML = `<div class="hb-sg-label">${label}</div>` + state.sgItems.map((s, i) => `
      <div class="hb-sg-item" data-sg="${i}" role="option">
        <div class="hb-sg-ico" style="background:${esc(s.accent)}">${esc(s.icon)}</div>
        <div class="hb-sg-main"><div class="hb-sg-name">${esc(s.label)}</div><div class="hb-sg-desc">${esc(s.desc)}</div></div>
        <span class="hb-sg-tag">${esc(s.tag)}</span>
        <span class="hb-sg-arrow">↵</span>
      </div>`).join('');
    suggest.classList.toggle('open', state.sgItems.length > 0);

    // AI 直达
    if (aiBar) {
      const showAi = !!q && !q.startsWith('>') && !/^[a-z0-9-]+(\.[a-z0-9-]+)+(?:\/\S*)?$/i.test(q);
      aiBar.classList.toggle('show', showAi);
      if (showAi) {
        const enc = encodeURIComponent(q);
        aiBar.innerHTML = `<span>把「${esc(q.slice(0, 28))}${q.length > 28 ? '…' : ''}」交给 AI →</span>` +
          aiTargets.map((t) => {
            const url = t.url.includes('?q=') ? `${t.url}${enc}` : t.url;
            return `<a class="hb-ai-chip" href="${esc(url)}" target="_blank" rel="noopener">${esc(t.icon)} ${esc(t.name)}</a>`;
          }).join('');
      }
    }
  };

  const openItem = (it: HubItem) => {
    recents = [keyOf(it), ...recents.filter((k) => k !== keyOf(it))].slice(0, 10);
    write(LS.recent, recents);
    renderRecent();
    window.open(it.url, '_blank', 'noopener');
  };

  const runCommand = (cmd: string) => {
    const c = cmd.toLowerCase();
    if (c === '>random') {
      const items = allItems();
      openItem(items[Math.floor(Math.random() * items.length)]);
      return;
    }
    if (c === '>star' || c === '>stars') { state.cat = 'stars'; }
    else if (c === '>all') { state.cat = 'all'; state.onlyStars = false; }
    else if (c.startsWith('>')) {
      const key = c.slice(1);
      if (categories.some((x) => x.key === key)) state.cat = key;
    }
    if (input) input.value = '';
    state.q = '';
    renderCats();
    renderGroups();
    renderSuggest();
  };

  // 输入框事件
  input?.addEventListener('input', () => {
    state.q = input.value.trim();
    renderSuggest();
    renderGroups();
  });
  input?.addEventListener('focus', () => {
    if (input.value.trim()) renderSuggest();
  });
  input?.addEventListener('keydown', (e) => {
    const n = state.sgItems.length;
    if (e.key === 'ArrowDown' && n) {
      e.preventDefault();
      state.sgIndex = (state.sgIndex + 1) % n;
    } else if (e.key === 'ArrowUp' && n) {
      e.preventDefault();
      state.sgIndex = (state.sgIndex - 1 + n) % n;
    } else if (e.key === 'Enter') {
      const q = input.value.trim();
      if (state.sgIndex >= 0 && state.sgItems[state.sgIndex]) {
        e.preventDefault();
        const s = state.sgItems[state.sgIndex];
        if (s.url.startsWith('>')) runCommand(s.url);
        else {
          const found = allItems().find((it) => keyOf(it) === keyOf({ url: s.url } as HubItem));
          if (found) openItem(found);
          else { recents = [s.url.replace(/\/$/, '').toLowerCase(), ...recents].slice(0, 10); window.open(s.url, '_blank', 'noopener'); }
        }
        return;
      }
      if (q.startsWith('>')) { e.preventDefault(); runCommand(q); return; }
      if (/^[a-z0-9-]+(\.[a-z0-9-]+)+(?:\/\S*)?$/i.test(q) && !/\s/.test(q)) {
        e.preventDefault();
        window.open(/^https?:\/\//i.test(q) ? q : `https://${q}`, '_blank', 'noopener');
        return;
      }
      if (q) { e.preventDefault(); suggest?.classList.remove('open'); }
    } else if (e.key === 'Escape') {
      suggest?.classList.remove('open');
      input.blur();
    }
    if (state.sgIndex >= 0) {
      suggest?.querySelectorAll('.hb-sg-item').forEach((el, i) => el.classList.toggle('active', i === state.sgIndex));
    }
  });
  clearBtn?.addEventListener('click', () => {
    if (!input) return;
    input.value = '';
    state.q = '';
    renderSuggest();
    renderGroups();
    input.focus();
  });

  // 建议项点击
  suggest?.addEventListener('click', (e) => {
    const el = (e.target as HTMLElement).closest<HTMLElement>('[data-sg]');
    if (!el || !input) return;
    const s = state.sgItems[Number(el.dataset.sg)];
    if (!s) return;
    if (s.url.startsWith('>')) { runCommand(s.url); return; }
    const found = allItems().find((it) => it.url === s.url);
    if (found) openItem(found);
    else window.open(s.url, '_blank', 'noopener');
    suggest.classList.remove('open');
    input.value = '';
    state.q = '';
    renderGroups();
  });
  document.addEventListener('click', (e) => {
    if (suggest && input && !suggest.contains(e.target as Node) && !input.contains(e.target as Node) && !(e.target as HTMLElement).closest('.hb-cmdbox')) {
      suggest.classList.remove('open');
    }
  });

  // 全局委托：分类、卡片动作、快捷按钮、最近访问
  document.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;

    const cat = t.closest<HTMLElement>('[data-cat]');
    if (cat) {
      state.cat = cat.dataset.cat || 'all';
      state.onlyStars = false;
      renderCats();
      renderGroups();
      return;
    }

    const quick = t.closest<HTMLElement>('[data-quick]');
    if (quick) {
      const q = quick.dataset.quick;
      if (q === 'shuffle') { state.recoSeed += 1; renderReco(); toast('已为你换一批推荐'); }
      else if (q === 'random') { const items = allItems(); openItem(items[Math.floor(Math.random() * items.length)]); }
      else if (q === 'stars') { state.cat = 'stars'; renderCats(); renderGroups(); $('hbCatalog')?.scrollIntoView({ behavior: 'smooth' }); }
      else if (q === 'add') openModal();
      return;
    }

    const act = t.closest<HTMLElement>('[data-act]');
    if (act) {
      const a = act.dataset.act;
      const k = act.dataset.key || '';
      if (a === 'star') {
        if (stars.has(k)) { stars.delete(k); toast('已取消收藏'); } else { stars.add(k); toast('已加入收藏'); }
        write(LS.stars, [...stars]);
        renderCats(); renderGroups(); renderReco();
      } else if (a === 'copy') {
        const url = act.dataset.url || '';
        navigator.clipboard?.writeText(url).then(() => toast('链接已复制')).catch(() => toast(url));
      } else if (a === 'del') {
        customs = customs.filter((it) => keyOf(it) !== k);
        write(LS.custom, customs);
        renderCats(); renderGroups(); renderReco(); renderRecent();
        toast('已删除自定义站点');
      }
      return;
    }

    const recent = t.closest<HTMLElement>('[data-recent]');
    if (recent) {
      const k = recent.dataset.recent || '';
      recents = [k, ...recents.filter((x) => x !== k)].slice(0, 10);
      write(LS.recent, recents);
      renderRecent();
    }
  });

  // 工具条
  viewBtn?.addEventListener('click', () => {
    view = view === 'grid' ? 'list' : 'grid';
    write(LS.view, view);
    if (viewBtn) viewBtn.textContent = view === 'grid' ? '▦ 网格' : '☰ 列表';
    renderGroups();
  });
  if (viewBtn) viewBtn.textContent = view === 'grid' ? '▦ 网格' : '☰ 列表';
  sortEl?.addEventListener('change', () => { state.sort = sortEl.value; renderGroups(); });
  starBtn?.addEventListener('click', () => {
    state.onlyStars = !state.onlyStars;
    starBtn.classList.toggle('active', state.onlyStars);
    renderGroups();
  });

  // 弹窗与自定义站点
  const openModal = () => {
    modal?.classList.add('open');
    setTimeout(() => $<HTMLInputElement>('hbFName')?.focus(), 40);
  };
  const closeModal = () => { modal?.classList.remove('open'); form?.reset(); };
  $('hbAddBtn')?.addEventListener('click', openModal);
  $('hbCancel')?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $<HTMLInputElement>('hbFName')?.value.trim();
    const rawUrl = $<HTMLInputElement>('hbFUrl')?.value.trim();
    const desc = $<HTMLInputElement>('hbFDesc')?.value.trim() || '我的自定义站点';
    const category = $<HTMLSelectElement>('hbFCat')?.value || 'mine';
    if (!name || !rawUrl) return;
    let url = rawUrl;
    if (!/^https?:\/\//i.test(url)) url = `https://${url}`;
    try { new URL(url); } catch { toast('网址格式不正确'); return; }
    customs = [{ name, url, desc, category, tags: ['自定义'], hot: false }, ...customs];
    write(LS.custom, customs);
    closeModal();
    renderCats(); renderGroups(); renderReco(); renderRecent(); renderSuggest();
    toast(`已添加「${name}」`);
  });

  // 导入导出
  $('hbExportBtn')?.addEventListener('click', () => {
    const blob = new Blob([JSON.stringify({ stars: [...stars], recent: recents, custom: customs }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `guyang-hub-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    toast('配置已导出');
  });
  $('hbImportBtn')?.addEventListener('click', () => fileEl?.click());
  fileEl?.addEventListener('change', async () => {
    const f = fileEl.files?.[0];
    if (!f) return;
    try {
      const d = JSON.parse(await f.text());
      if (Array.isArray(d.stars)) stars = new Set([...stars, ...d.stars]);
      if (Array.isArray(d.recent)) recents = Array.from(new Set([...d.recent, ...recents])).slice(0, 10);
      if (Array.isArray(d.custom)) customs = [...d.custom.filter((x: HubItem) => x && x.name && x.url), ...customs];
      write(LS.stars, [...stars]); write(LS.recent, recents); write(LS.custom, customs);
      renderCats(); renderGroups(); renderReco(); renderRecent(); renderSuggest();
      toast('导入成功');
    } catch { toast('导入失败：文件格式不对'); }
    fileEl.value = '';
  });

  // 快捷键
  document.addEventListener('keydown', (e) => {
    const tag = (e.target as HTMLElement)?.tagName;
    const inField = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault(); input?.focus(); input?.select();
    } else if (!inField && e.key === '/') {
      e.preventDefault(); input?.focus();
    } else if (e.key === 'Escape' && modal?.classList.contains('open')) {
      closeModal();
    }
  });

  // 初次渲染
  renderCats();
  renderGroups();
  renderReco();
  renderRecent();
  renderSuggest();
}
