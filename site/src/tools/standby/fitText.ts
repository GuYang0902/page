/**
 * 槽位文字自适应：当容器变小、文字被裁切或纵向遮挡时，
 * 按实测溢出比例自动收小字号；容器尺寸变化（全屏、旋转、配置页预览）时重算。
 */
export function observeFitText(root: HTMLElement, selectors: string[], minPx = 20) {
  const fit = () => {
    const cs = getComputedStyle(root);
    const padX = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
    const padY = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
    const availW = Math.max(60, root.clientWidth - padX);
    const availH = Math.max(60, root.clientHeight - padY);

    const targets = selectors
      .map((s) => root.querySelector<HTMLElement>(s))
      .filter((t): t is HTMLElement => !!t && !t.hidden);
    if (!targets.length) return;

    // 先恢复 CSS 基准字号，避免多次缩放累积变小
    targets.forEach((t) => { t.style.fontSize = ''; });

    // 宽度：逐行测量真实内容宽，超出可用宽度则等比缩小
    for (const t of targets) {
      const contentW = Math.max(t.scrollWidth, Math.ceil(t.getBoundingClientRect().width));
      if (contentW > availW + 1) {
        const fs = parseFloat(getComputedStyle(t).fontSize);
        const next = Math.max(minPx, Math.floor(fs * (availW / contentW) * 0.97));
        t.style.fontSize = `${next}px`;
      }
    }

    // 高度：用所有子元素实测总高判断是否被槽位上下裁切（居中布局下 scrollHeight 不可靠）
    const children = Array.from(root.children) as HTMLElement[];
    const rowGap = parseFloat(cs.rowGap || cs.gap) || 0;
    const contentH = children.reduce((sum, c) => sum + c.getBoundingClientRect().height, 0)
      + rowGap * Math.max(0, children.length - 1);
    if (contentH > availH + 1) {
      const ratio = Math.max(0.45, (availH / contentH) * 0.97);
      for (const t of targets) {
        const fs = parseFloat(getComputedStyle(t).fontSize);
        t.style.fontSize = `${Math.max(minPx, Math.floor(fs * ratio))}px`;
      }
    }
  };

  fit();
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(fit) : null;
  ro?.observe(root);
  window.addEventListener('resize', fit, { passive: true });
  return {
    refit: fit,
    destroy() {
      ro?.disconnect();
      window.removeEventListener('resize', fit);
    },
  };
}
