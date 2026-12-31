const clamp = (value: number, min: number, max: number): number => Math.min(max, Math.max(min, value));

const finePointerQuery = (): MediaQueryList => window.matchMedia('(hover: hover) and (pointer: fine)');
const reducedMotionQuery = (): MediaQueryList => window.matchMedia('(prefers-reduced-motion: reduce)');

/* -------------------------------------------------------------------------- */
/* Header, scroll progress, scroll spy                                        */
/* -------------------------------------------------------------------------- */
export function initHeader(): void {
  const header = document.querySelector<HTMLElement>('[data-header]');
  if (!header) return;

  const progress = header.querySelector<HTMLElement>('[data-scroll-progress]');
  const navSections = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-nav-id]'))
    .map((link) => {
      const id = link.dataset.navId ?? '';
      const el = id ? document.getElementById(id) : null;
      return el ? { link, id, el } : null;
    })
    .filter((item): item is { link: HTMLAnchorElement; id: string; el: HTMLElement } => item !== null);
  const contact = document.getElementById('contact');
  const paperHero = document.querySelector<HTMLElement>('.detail-hero--paper');
  let ticking = false;

  function update(): void {
    ticking = false;
    const y = window.scrollY || document.documentElement.scrollTop || 0;
    header?.classList.toggle('is-scrolled', y > 16);

    if (paperHero) {
      const paperBottom = paperHero.getBoundingClientRect().bottom;
      header?.classList.toggle('is-over-paper', paperBottom > header.offsetHeight * 0.6);
    }

    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = clamp(y / max, 0, 1);
    if (progress) progress.style.transform = `scaleX(${ratio.toFixed(4)})`;

    if (navSections.length > 0) {
      const marker = y + Math.max(130, window.innerHeight * 0.34);
      let active = '';
      for (const section of navSections) {
        const top = section.el.getBoundingClientRect().top + y;
        if (top <= marker) active = section.id;
      }
      if (contact) {
        const contactTop = contact.getBoundingClientRect().top + y;
        if (marker >= contactTop) active = '';
      }
      for (const section of navSections) {
        if (section.id === active) section.link.setAttribute('aria-current', 'location');
        else section.link.removeAttribute('aria-current');
      }
    }
  }

  function requestUpdate(): void {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(update);
  }

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate, { passive: true });
  update();
}

/* -------------------------------------------------------------------------- */
/* Mobile navigation dialog                                                   */
/* -------------------------------------------------------------------------- */
export function initMobileMenu(): void {
  const dialogEl = document.querySelector<HTMLDialogElement>('[data-mobile-menu]');
  const openEl = document.querySelector<HTMLButtonElement>('[data-menu-open]');
  const closeBtn = document.querySelector<HTMLButtonElement>('[data-menu-close]');
  if (!dialogEl || !openEl) return;
  const dialog: HTMLDialogElement = dialogEl;
  const openBtn: HTMLButtonElement = openEl;

  const isOpen = (): boolean => dialog.open || dialog.hasAttribute('open');

  function unlock(): void {
    document.body.classList.remove('menu-open');
    openBtn?.setAttribute('aria-expanded', 'false');
  }

  function open(): void {
    if (isOpen()) return;
    document.body.classList.add('menu-open');
    openBtn?.setAttribute('aria-expanded', 'true');
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    window.setTimeout(() => closeBtn?.focus(), 40);
  }

  function close(restoreFocus = true): void {
    if (!isOpen()) return;
    if (typeof dialog.close === 'function' && dialog.open) dialog.close();
    else dialog.removeAttribute('open');
    unlock();
    if (restoreFocus) openBtn?.focus();
  }

  openBtn.addEventListener('click', open);
  closeBtn?.addEventListener('click', () => close());

  dialog.addEventListener('close', () => {
    unlock();
    if (dialog.hasAttribute('open') && !dialog.open) dialog.removeAttribute('open');
    openBtn?.focus();
  });

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) close();
  });

  dialog.querySelectorAll<HTMLAnchorElement>('a[href]').forEach((link) => {
    link.addEventListener('click', () => close(false));
  });

  const desktop = window.matchMedia('(min-width: 1024px)');
  desktop.addEventListener('change', (event) => {
    if (event.matches) close();
  });
}

/* -------------------------------------------------------------------------- */
/* Custom cursor, mouse-following aura                                        */
/* -------------------------------------------------------------------------- */
export function initPointerSystem(): void {
  const cursor = document.getElementById('cursor');
  const aura = document.getElementById('cursor-aura');
  if (!cursor) return;

  const ringLabel = cursor.querySelector<HTMLElement>('.cursor__label');
  const fine = finePointerQuery();
  const reduced = reducedMotionQuery();
  let enabled = false;
  let raf = 0;
  let pointerX = -120;
  let pointerY = -120;
  let ringX = -120;
  let ringY = -120;
  let auraX = -120;
  let auraY = -120;
  let hoverTarget: Element | null = null;

  function frame(): void {
    raf = window.requestAnimationFrame(frame);
    ringX += (pointerX - ringX) * 0.2;
    ringY += (pointerY - ringY) * 0.2;
    cursor?.style.setProperty('--cxr', `${ringX.toFixed(2)}px`);
    cursor?.style.setProperty('--cyr', `${ringY.toFixed(2)}px`);
    if (aura) {
      auraX += (pointerX - auraX) * 0.075;
      auraY += (pointerY - auraY) * 0.075;
      aura.style.setProperty('--ax', `${auraX.toFixed(2)}px`);
      aura.style.setProperty('--ay', `${auraY.toFixed(2)}px`);
    }
  }

  function enable(): void {
    if (enabled || !fine.matches || reduced.matches) return;
    enabled = true;
    document.documentElement.classList.add('has-cursor', 'has-pointer');
    ringX = pointerX;
    ringY = pointerY;
    auraX = pointerX;
    auraY = pointerY;
    cursor?.classList.remove('is-out');
    raf = window.requestAnimationFrame(frame);
  }

  function disable(): void {
    enabled = false;
    window.cancelAnimationFrame(raf);
    raf = 0;
    document.documentElement.classList.remove('has-cursor', 'has-pointer');
    cursor?.classList.remove('is-hover', 'is-label', 'is-down');
    if (ringLabel) ringLabel.textContent = '';
  }

  function updateHover(target: Element | null): void {
    if (target === hoverTarget) return;
    hoverTarget = target;
    const interactive = target instanceof Element
      ? target.closest<HTMLElement>('a, button, [role="tab"], [data-cursor]')
      : null;
    const labelText = interactive?.dataset.cursor?.trim() ?? '';
    cursor?.classList.toggle('is-hover', Boolean(interactive));
    cursor?.classList.toggle('is-label', Boolean(labelText));
    if (ringLabel) ringLabel.textContent = labelText;
  }

  window.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch') return;
    pointerX = event.clientX;
    pointerY = event.clientY;
    if (!enabled && fine.matches && !reduced.matches) {
      ringX = pointerX;
      ringY = pointerY;
      auraX = pointerX;
      auraY = pointerY;
      enable();
    }
    if (cursor) {
      cursor.classList.remove('is-out');
      cursor.style.setProperty('--cx', `${pointerX}px`);
      cursor.style.setProperty('--cy', `${pointerY}px`);
    }
    updateHover(event.target instanceof Element ? event.target : null);
  }, { passive: true });

  window.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'touch') return;
    cursor.classList.add('is-down');
  }, { passive: true });
  window.addEventListener('pointerup', () => cursor.classList.remove('is-down'), { passive: true });
  window.addEventListener('pointercancel', () => cursor.classList.remove('is-down'), { passive: true });

  document.documentElement.addEventListener('mouseleave', () => {
    cursor.classList.add('is-out');
    document.documentElement.classList.remove('has-pointer');
  });
  document.documentElement.addEventListener('mouseenter', () => {
    if (enabled) {
      cursor.classList.remove('is-out');
      document.documentElement.classList.add('has-pointer');
    }
  });

  const sync = (): void => {
    if (fine.matches && !reduced.matches) enable();
    else disable();
  };
  fine.addEventListener('change', sync);
  reduced.addEventListener('change', sync);
  sync();
}

/* -------------------------------------------------------------------------- */
/* Magnetic buttons                                                           */
/* -------------------------------------------------------------------------- */
export function initMagnetic(): void {
  if (!finePointerQuery().matches || reducedMotionQuery().matches) return;

  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((element) => {
    const reset = (): void => {
      element.style.setProperty('--mx', '0px');
      element.style.setProperty('--my', '0px');
      element.classList.remove('is-magnetic-active');
    };

    element.addEventListener('pointermove', (event) => {
      if (event.pointerType === 'touch') return;
      const rect = element.getBoundingClientRect();
      const relX = event.clientX - (rect.left + rect.width / 2);
      const relY = event.clientY - (rect.top + rect.height / 2);
      const max = element.classList.contains('btn--small') ? 5 : 8;
      element.style.setProperty('--mx', `${clamp(relX * 0.2, -max, max).toFixed(2)}px`);
      element.style.setProperty('--my', `${clamp(relY * 0.28, -max, max).toFixed(2)}px`);
      element.classList.add('is-magnetic-active');
    });
    element.addEventListener('pointerleave', reset);
    element.addEventListener('pointercancel', reset);
    element.addEventListener('blur', reset);
  });
}

/* -------------------------------------------------------------------------- */
/* 3D tilt + spotlight cards                                                  */
/* -------------------------------------------------------------------------- */
export function initTilt(): void {
  if (!finePointerQuery().matches || reducedMotionQuery().matches) return;

  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((card) => {
    const max = clamp(parseFloat(card.dataset.tilt ?? '4'), 0, 10);

    const reset = (): void => {
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
      card.style.setProperty('--spot-x', '50%');
      card.style.setProperty('--spot-y', '50%');
      card.classList.remove('is-tilting');
    };

    card.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'touch') return;
      card.classList.add('is-tilting');
    });

    card.addEventListener('pointermove', (event) => {
      if (event.pointerType === 'touch') return;
      const rect = card.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const px = clamp((event.clientX - rect.left) / rect.width, 0, 1);
      const py = clamp((event.clientY - rect.top) / rect.height, 0, 1);
      card.style.setProperty('--rx', `${((0.5 - py) * max * 2).toFixed(2)}deg`);
      card.style.setProperty('--ry', `${((px - 0.5) * max * 2).toFixed(2)}deg`);
      card.style.setProperty('--spot-x', `${(px * 100).toFixed(1)}%`);
      card.style.setProperty('--spot-y', `${(py * 100).toFixed(1)}%`);
    });

    card.addEventListener('pointerleave', reset);
    card.addEventListener('pointercancel', reset);
    card.addEventListener('blur', reset);
  });
}

/* -------------------------------------------------------------------------- */
/* Ripples on press                                                           */
/* -------------------------------------------------------------------------- */
export function initRipples(): void {
  document.addEventListener('pointerdown', (event) => {
    if (reducedMotionQuery().matches) return;
    const target = event.target instanceof Element
      ? event.target.closest<HTMLElement>('[data-ripple]')
      : null;
    if (!target || target.hasAttribute('disabled') || target.getAttribute('aria-disabled') === 'true') return;
    const rect = target.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.style.setProperty('--ripple-x', `${(event.clientX - rect.left).toFixed(1)}px`);
    ripple.style.setProperty('--ripple-y', `${(event.clientY - rect.top).toFixed(1)}px`);
    target.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
    window.setTimeout(() => ripple.remove(), 1000);
  }, { passive: true });
}

/* -------------------------------------------------------------------------- */
/* Scroll reveal                                                              */
/* -------------------------------------------------------------------------- */
export function initReveal(): void {
  const items = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
  if (items.length === 0) return;
  if (!('IntersectionObserver' in window) || reducedMotionQuery().matches) return;

  for (const item of items) {
    const group = item.closest<HTMLElement>('[data-reveal-group]');
    if (group) {
      const siblings = Array.from(group.querySelectorAll<HTMLElement>('[data-reveal]'));
      const index = Math.min(Math.max(0, siblings.indexOf(item)), 7);
      item.style.setProperty('--reveal-delay', `${index * 75}ms`);
    }
    item.classList.add('reveal-init');
  }

  const observer = new IntersectionObserver((entries, instance) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-visible');
      instance.unobserve(entry.target);
    }
  }, { threshold: 0.08, rootMargin: '0px 0px -7% 0px' });

  for (const item of items) observer.observe(item);
}

/* -------------------------------------------------------------------------- */
/* Hero dial pointer response                                                 */
/* -------------------------------------------------------------------------- */
export function initHeroDial(): void {
  const hero = document.querySelector<HTMLElement>('.hero');
  const visual = document.querySelector<HTMLElement>('.hero__visual');
  if (!hero || !visual) return;
  if (!finePointerQuery().matches || reducedMotionQuery().matches) return;

  const reset = (): void => {
    visual.style.setProperty('--rx', '0deg');
    visual.style.setProperty('--ry', '0deg');
    visual.style.setProperty('--tx', '0px');
    visual.style.setProperty('--ty', '0px');
    visual.classList.remove('is-live');
  };

  hero.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch') return;
    const rect = hero.getBoundingClientRect();
    const nx = clamp((event.clientX - rect.left) / rect.width - 0.5, -0.5, 0.5);
    const ny = clamp((event.clientY - rect.top) / rect.height - 0.5, -0.5, 0.5);
    visual.style.setProperty('--rx', `${(-ny * 11).toFixed(2)}deg`);
    visual.style.setProperty('--ry', `${(nx * 13).toFixed(2)}deg`);
    visual.style.setProperty('--tx', `${(-nx * 16).toFixed(2)}px`);
    visual.style.setProperty('--ty', `${(-ny * 12).toFixed(2)}px`);
    visual.classList.add('is-live');
  });

  hero.addEventListener('pointerleave', reset);
  hero.addEventListener('pointercancel', reset);

  hero.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'touch' || !(event.target instanceof Element)) return;
    if (event.target.closest('a, button')) return;
    visual.classList.remove('is-pulsing');
    void visual.offsetWidth;
    visual.classList.add('is-pulsing');
    window.setTimeout(() => visual.classList.remove('is-pulsing'), 800);
  });
}

/* -------------------------------------------------------------------------- */
/* Stack tabs (APG tabs pattern: automatic activation, arrow keys)            */
/* -------------------------------------------------------------------------- */
export function initStackTabs(): void {
  const root = document.querySelector<HTMLElement>('[data-stack]');
  if (!root) return;
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const panels = Array.from(root.querySelectorAll<HTMLElement>('[role="tabpanel"]'));
  if (tabs.length === 0 || panels.length === 0) return;

  function activate(id: string, focus = false): void {
    for (const tab of tabs) {
      const selected = tab.dataset.stackTab === id;
      tab.setAttribute('aria-selected', selected ? 'true' : 'false');
      tab.tabIndex = selected ? 0 : -1;
      if (selected && focus) tab.focus();
    }
    for (const panel of panels) {
      const show = panel.dataset.stackPanel === id;
      panel.hidden = !show;
      if (show) {
        panel.classList.remove('is-entering');
        void panel.offsetWidth;
        panel.classList.add('is-entering');
      }
    }
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      const id = tab.dataset.stackTab;
      if (id) activate(id);
    });
    tab.addEventListener('keydown', (event) => {
      let next = index;
      if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      else return;
      event.preventDefault();
      const target = tabs[next];
      const id = target?.dataset.stackTab;
      if (target && id) activate(id, true);
    });
  });

  const selected = tabs.find((tab) => tab.getAttribute('aria-selected') === 'true') ?? tabs[0];
  const initialId = selected?.dataset.stackTab;
  if (initialId) activate(initialId);
}

/* -------------------------------------------------------------------------- */
/* Page transitions                                                           */
/* -------------------------------------------------------------------------- */
export function initPageTransitions(): void {
  if (reducedMotionQuery().matches) return;
  const veil = document.getElementById('page-veil');
  if (!veil) return;
  let leaving = false;

  document.addEventListener('click', (event) => {
    if (leaving || event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const anchor = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href]') : null;
    if (!anchor) return;
    if (anchor.hasAttribute('download')) return;
    if (anchor.target && anchor.target !== '_self') return;
    const rawHref = anchor.getAttribute('href');
    if (!rawHref || rawHref.startsWith('#')) return;

    let url: URL;
    try {
      url = new URL(anchor.href, window.location.href);
    } catch {
      return;
    }
    if (url.origin !== window.location.origin) return;
    if (url.pathname === window.location.pathname && url.search === window.location.search) return;

    event.preventDefault();
    leaving = true;
    document.body.classList.remove('menu-open');
    veil.classList.add('is-active');
    window.setTimeout(() => {
      window.location.href = url.href;
    }, 480);
  });

  window.addEventListener('pageshow', (event) => {
    if (!event.persisted) return;
    leaving = false;
    veil.classList.remove('is-active');
  });
}
