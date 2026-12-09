import { getShowcaseSlots, wrapIndex } from '../lib/showcase';

export function initAppShowcases(): void {
  document.querySelectorAll<HTMLElement>('[data-showcase]').forEach((root) => {
    const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-sc-tab]'));
    const panels = Array.from(root.querySelectorAll<HTMLElement>('[data-sc-panel]'));
    const cards = Array.from(root.querySelectorAll<HTMLElement>('[data-sc-card]'));
    const prevBtn = root.querySelector<HTMLButtonElement>('[data-sc-prev]');
    const nextBtn = root.querySelector<HTMLButtonElement>('[data-sc-next]');
    const total = tabs.length;
    if (!total) return;

    let current = 0;

    const apply = (nextIndex: number) => {
      const slots = getShowcaseSlots(nextIndex, total);
      current = slots.active;
      root.dataset.activePanel = String(current);

      tabs.forEach((tab, idx) => {
        const on = idx === current;
        tab.setAttribute('aria-selected', on ? 'true' : 'false');
        tab.tabIndex = on ? 0 : -1;
        tab.classList.toggle('is-active', on);
      });

      panels.forEach((panel, idx) => {
        const on = idx === current;
        panel.hidden = !on;
        panel.classList.toggle('is-active', on);
      });

      cards.forEach((card, idx) => {
        let pos: 'active' | 'prev' | 'next' | 'back' = 'back';
        if (idx === slots.active) pos = 'active';
        else if (idx === slots.prev) pos = 'prev';
        else if (idx === slots.next) pos = 'next';
        card.dataset.pos = pos;
        const pick = card.querySelector<HTMLButtonElement>('[data-sc-pick]');
        if (pick) {
          const clickable = pos === 'prev' || pos === 'next';
          pick.disabled = !clickable;
          pick.tabIndex = clickable ? 0 : -1;
          pick.setAttribute('aria-hidden', clickable ? 'false' : 'true');
        }
      });
    };

    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => apply(idx));
      tab.addEventListener('keydown', (e) => {
        const rtl = document.documentElement.dir === 'rtl';
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          const target = wrapIndex(current + (rtl ? -1 : 1), total);
          apply(target);
          tabs[target]?.focus();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          const target = wrapIndex(current + (rtl ? 1 : -1), total);
          apply(target);
          tabs[target]?.focus();
        }
      });
    });

    cards.forEach((card, idx) => {
      const pick = card.querySelector<HTMLButtonElement>('[data-sc-pick]');
      pick?.addEventListener('click', () => apply(idx));
    });

    prevBtn?.addEventListener('click', () => apply(current - 1));
    nextBtn?.addEventListener('click', () => apply(current + 1));

    apply(0);
  });
}

initAppShowcases();
