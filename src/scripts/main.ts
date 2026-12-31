import { initSignalField } from './signal-field';
import {
  initHeader,
  initHeroDial,
  initMagnetic,
  initMobileMenu,
  initPageTransitions,
  initPointerSystem,
  initReveal,
  initRipples,
  initStackTabs,
  initTilt,
} from './interactions';

function boot(): void {
  initHeader();
  initMobileMenu();
  initSignalField();
  initPointerSystem();
  initMagnetic();
  initTilt();
  initRipples();
  initReveal();
  initHeroDial();
  initStackTabs();
  initPageTransitions();

  document.documentElement.classList.add('is-loaded');
  try {
    window.sessionStorage.setItem('itzi-visited', '1');
  } catch {
    /* Private mode or blocked storage: the intro simply runs again next page. */
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
