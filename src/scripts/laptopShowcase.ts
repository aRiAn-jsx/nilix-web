import { getNextModuleIndex, resolveDistributorModuleIndex } from '../lib/distributorModules';

export function initLaptopShowcases(): void {
  document.querySelectorAll<HTMLElement>('[data-laptop-showcase]').forEach((root) => {
    const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-dl-tab]'));
    const panels = Array.from(root.querySelectorAll<HTMLElement>('[data-dl-panel]'));
    const slides = Array.from(root.querySelectorAll<HTMLElement>('[data-dl-slide]'));
    const urlEl = root.querySelector<HTMLElement>('[data-dl-url-display]');
    const prevBtn = root.querySelector<HTMLButtonElement>('[data-dl-prev]');
    const nextBtn = root.querySelector<HTMLButtonElement>('[data-dl-next]');
    const total = tabs.length;
    if (!total) return;

    let current = 0;

    const apply = (nextIndex: number) => {
      current = resolveDistributorModuleIndex(nextIndex);
      const activeTab = tabs[current];
      const activeId = activeTab?.dataset.dlId || String(current);
      const activeUrl = activeTab?.dataset.dlUrl || '';

      root.dataset.activeModule = activeId;
      root.dataset.activeIndex = String(current);

      if (urlEl && activeUrl) {
        urlEl.textContent = activeUrl;
      }

      tabs.forEach((tab, idx) => {
        const on = idx === current;
        tab.setAttribute('aria-selected', on ? 'true' : 'false');
        tab.tabIndex = on ? 0 : -1;
        tab.classList.toggle('is-active', on);
      });

      slides.forEach((slide, idx) => {
        const on = idx === current;
        slide.classList.toggle('is-active', on);
        slide.setAttribute('aria-hidden', on ? 'false' : 'true');
      });

      panels.forEach((panel, idx) => {
        const on = idx === current;
        panel.hidden = !on;
        panel.classList.toggle('is-active', on);
      });
    };

    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => apply(idx));
      tab.addEventListener('keydown', (e) => {
        const isRtl = document.documentElement.dir === 'rtl';
        const target = getNextModuleIndex(current, e.key, isRtl, total);
        if (target !== null) {
          e.preventDefault();
          apply(target);
          tabs[target]?.focus();
        }
      });
    });

    prevBtn?.addEventListener('click', () => apply(current - 1));
    nextBtn?.addEventListener('click', () => apply(current + 1));

    apply(0);
  });
}

initLaptopShowcases();
