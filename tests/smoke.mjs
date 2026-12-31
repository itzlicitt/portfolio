/**
 * Smoke + interaction + accessibility checks against a running preview server.
 *
 *   pnpm build && pnpm preview --port 4321 &
 *   node tests/smoke.mjs            # BASE_URL defaults to http://localhost:4321
 */
import { chromium } from 'playwright-core';
import AxeBuilder from '@axe-core/playwright';

const BASE = process.env.BASE_URL ?? 'http://localhost:4321';
const CHROMIUM = process.env.CHROMIUM_PATH ?? '/usr/bin/chromium';

const results = [];
let failed = 0;

function check(name, condition, detail = '') {
  const ok = Boolean(condition);
  if (!ok) failed += 1;
  results.push(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ` — ${detail}` : ''}`);
}

const browser = await chromium.launch({ executablePath: CHROMIUM });

async function openPage(path, options = {}) {
  const context = await browser.newContext({
    viewport: options.viewport ?? { width: 1440, height: 900 },
    reducedMotion: options.reducedMotion ?? 'no-preference',
    javaScriptEnabled: options.javaScriptEnabled ?? true,
    isMobile: options.isMobile ?? false,
    hasTouch: options.hasTouch ?? false,
  });
  const page = await context.newPage();
  const errors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`));
  await page.goto(BASE + path, { waitUntil: 'networkidle' });
  return { context, page, errors };
}

/* -------------------------------------------------------------------------- */
/* 1. Pages, metadata, overflow, internal links                               */
/* -------------------------------------------------------------------------- */
const routes = ['/', '/work/sonora/', '/work/storos/'];

for (const route of routes) {
  const { context, page, errors } = await openPage(route);
  await page.waitForTimeout(900);

  const meta = await page.evaluate(() => ({
    title: document.title,
    description: document.querySelector('meta[name="description"]')?.getAttribute('content') ?? '',
    canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href') ?? '',
    h1: document.querySelectorAll('h1').length,
    ogImage: document.querySelector('meta[property="og:image"]')?.getAttribute('content') ?? '',
  }));
  check(`${route} has a title and description`, meta.title.length > 10 && meta.description.length > 40);
  check(`${route} has exactly one h1`, meta.h1 === 1, `h1 count: ${meta.h1}`);
  check(`${route} has canonical + og image`, meta.canonical.startsWith('https://itzlicitt.dev') && meta.ogImage.startsWith('https://itzlicitt.dev/og/'));
  check(`${route} no console/page errors`, errors.length === 0, errors.join(' | '));

  const ogRes = await page.request.get(BASE + new URL(meta.ogImage).pathname);
  check(`${route} og image resolves`, ogRes.status() === 200, `status ${ogRes.status()}`);

  for (const width of [1440, 1024, 768, 390, 360]) {
    await page.setViewportSize({ width, height: 860 });
    await page.waitForTimeout(120);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    check(`${route} no horizontal overflow @${width}px`, overflow <= 0, `overflow ${overflow}px`);
  }
  await context.close();
}

{
  const { context, page } = await openPage('/');
  const hrefs = await page.evaluate(() =>
    Array.from(document.querySelectorAll('a[href]'))
      .map((a) => a.getAttribute('href'))
      .filter((h) => h && !h.startsWith('#') && !h.startsWith('mailto:') && !h.startsWith('http')),
  );
  for (const href of [...new Set(hrefs)]) {
    const res = await page.request.get(new URL(href, BASE).href);
    check(`internal link ${href} resolves`, res.status() === 200, `status ${res.status()}`);
  }
  const unsafe = await page.evaluate(() =>
    Array.from(document.querySelectorAll('a[target="_blank"]')).filter((a) => !(a.getAttribute('rel') ?? '').includes('noopener')),
  );
  check('all new-tab links use rel=noopener', unsafe.length === 0, `${unsafe.length} without noopener`);
  await context.close();
}

/* -------------------------------------------------------------------------- */
/* 2. Interaction: nav, tabs, reveal, dial, cursor                            */
/* -------------------------------------------------------------------------- */
{
  const { context, page, errors } = await openPage('/');
  await page.waitForTimeout(1400);

  // Nav anchor scroll + scroll spy
  await page.click('.site-nav__link[data-nav-id="stack"]');
  await page.waitForTimeout(1100);
  const navState = await page.evaluate(() => {
    const stack = document.getElementById('stack').getBoundingClientRect();
    return {
      headerScrolled: document.querySelector('[data-header]').classList.contains('is-scrolled'),
      current: document.querySelector('.site-nav__link[aria-current]')?.getAttribute('data-nav-id') ?? '',
      top: stack.top,
    };
  });
  check('header gains scrolled state', navState.headerScrolled);
  check('scroll spy marks Stack current', navState.current === 'stack', navState.current);
  check('clicking Stack lands on the section', navState.top > 0 && navState.top < 260, `top ${Math.round(navState.top)}`);

  // Stack tabs: click + keyboard
  await page.click('[data-stack-tab="apps"]');
  const clickState = await page.evaluate(() => ({
    selected: document.querySelector('[data-stack-tab="apps"]').getAttribute('aria-selected'),
    hiddenNative: document.querySelector('[data-stack-panel="apps"]').hidden,
    hiddenOld: document.querySelector('[data-stack-panel="native"]').hidden,
    tabindex: document.querySelector('[data-stack-tab="apps"]').tabIndex,
  }));
  check('stack tab click selects panel', clickState.selected === 'true' && clickState.hiddenNative === false && clickState.hiddenOld === true && clickState.tabindex === 0);
  await page.keyboard.press('ArrowDown');
  const kb = await page.evaluate(() => ({
    focused: document.activeElement?.getAttribute('data-stack-tab') ?? '',
    selected: document.querySelector('[role="tab"][aria-selected="true"]')?.getAttribute('data-stack-tab') ?? '',
  }));
  check('stack tabs support arrow keys', kb.focused === 'systems' && kb.selected === 'systems', `${kb.focused}/${kb.selected}`);

  // Reveals appear after scrolling through
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 40));
    }
  });
  await page.waitForTimeout(1600);
  const reveal = await page.evaluate(() => {
    const all = Array.from(document.querySelectorAll('[data-reveal]'));
    const visible = all.filter((el) => el.classList.contains('is-visible')).length;
    const hidden = all.filter((el) => getComputedStyle(el).opacity === '0').length;
    return { all: all.length, visible, hidden };
  });
  check('scroll reveals activate', reveal.all > 20 && reveal.visible === reveal.all && reveal.hidden === 0, JSON.stringify(reveal));

  // Signal canvas is drawing
  const canvas = await page.evaluate(() => {
    const c = document.getElementById('signal-canvas');
    const ctx = c.getContext('2d');
    const data = ctx.getImageData(0, 0, c.width, c.height).data;
    let painted = 0;
    for (let i = 3; i < data.length; i += 4 * 97) if (data[i] > 0) painted += 1;
    return { w: c.width, h: c.height, painted };
  });
  check('signal canvas is painted', canvas.w > 0 && canvas.h > 0 && canvas.painted > 10, JSON.stringify(canvas));
  check('home has no console errors after interactions', errors.length === 0, errors.join(' | '));

  // Footer back-to-top
  await page.click('.site-footer__top-link');
  await page.waitForFunction(() => window.scrollY < 5, null, { timeout: 4000 }).catch(() => {});
  const scrollY = await page.evaluate(() => window.scrollY);
  check('back-to-top returns to top', scrollY < 5, `scrollY ${scrollY}`);
  await context.close();
}

/* -------------------------------------------------------------------------- */
/* 3. Page transition: home -> /work/sonora/                                  */
/* -------------------------------------------------------------------------- */
{
  const { context, page, errors } = await openPage('/');
  await page.waitForTimeout(1000);
  await page.click('.project--violet .project__link');
  await page.waitForTimeout(250);
  const veilActive = await page.evaluate(() => document.getElementById('page-veil').classList.contains('is-active'));
  check('page veil activates before navigating', veilActive);
  await page.waitForURL('**/work/sonora/', { timeout: 5000 });
  await page.waitForLoadState('networkidle');
  check('project link navigates to SONORA page', page.url().endsWith('/work/sonora/'));
  check('detail page loads without console errors', errors.length === 0, errors.join(' | '));
  await context.close();
}

/* -------------------------------------------------------------------------- */
/* 4. Mobile menu                                                             */
/* -------------------------------------------------------------------------- */
{
  const { context, page, errors } = await openPage('/', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await page.waitForTimeout(1000);
  const menuBtn = page.locator('[data-menu-open]');
  check('mobile menu trigger is visible at 390px', await menuBtn.isVisible());
  await menuBtn.click();
  await page.waitForTimeout(450);
  const open = await page.evaluate(() => ({
    open: document.getElementById('mobile-menu').open,
    expanded: document.querySelector('[data-menu-open]').getAttribute('aria-expanded'),
    bodyLocked: document.body.classList.contains('menu-open'),
    focusInDialog: document.getElementById('mobile-menu').contains(document.activeElement),
  }));
  check('mobile menu opens as a modal dialog', open.open && open.expanded === 'true' && open.bodyLocked, JSON.stringify(open));
  check('focus moves inside the open menu', open.focusInDialog);

  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);
  const closed = await page.evaluate(() => ({
    open: document.getElementById('mobile-menu').open,
    expanded: document.querySelector('[data-menu-open]').getAttribute('aria-expanded'),
    unlocked: !document.body.classList.contains('menu-open'),
  }));
  check('Escape closes the menu and unlocks scroll', !closed.open && closed.expanded === 'false' && closed.unlocked, JSON.stringify(closed));

  await menuBtn.click();
  await page.waitForTimeout(400);
  await page.click('#mobile-menu a[data-menu-link][href="#lab"]');
  await page.waitForTimeout(1200);
  const afterLink = await page.evaluate(() => ({
    open: document.getElementById('mobile-menu').open,
    top: document.getElementById('lab').getBoundingClientRect().top,
    unlocked: !document.body.classList.contains('menu-open'),
  }));
  check('mobile menu link closes menu and scrolls to section', !afterLink.open && afterLink.unlocked && afterLink.top > 0 && afterLink.top < 300, JSON.stringify(afterLink));
  check('mobile menu flow has no console errors', errors.length === 0, errors.join(' | '));
  await context.close();
}

/* -------------------------------------------------------------------------- */
/* 5. Reduced motion + no-JS fallbacks                                        */
/* -------------------------------------------------------------------------- */
{
  const { context, page, errors } = await openPage('/', { reducedMotion: 'reduce' });
  await page.waitForTimeout(600);
  const rm = await page.evaluate(() => ({
    cursor: getComputedStyle(document.getElementById('cursor')).display,
    preloader: getComputedStyle(document.getElementById('preloader')).display,
    hiddenReveal: Array.from(document.querySelectorAll('[data-reveal]')).filter((el) => getComputedStyle(el).opacity === '0').length,
    dialAnim: getComputedStyle(document.querySelector('.signal-dial__orbit')).animationDuration,
    dialIter: getComputedStyle(document.querySelector('.signal-dial__orbit')).animationIterationCount,
  }));
  check('reduced motion hides cursor + preloader', rm.cursor === 'none' && rm.preloader === 'none', JSON.stringify(rm));
  check('reduced motion shows all content immediately', rm.hiddenReveal === 0, `${rm.hiddenReveal} hidden`);
  check('reduced motion stops dial orbit animation', parseFloat(rm.dialAnim) < 0.001 && rm.dialIter === '1', `${rm.dialAnim} / ${rm.dialIter}`);
  check('reduced motion run has no console errors', errors.length === 0, errors.join(' | '));
  await context.close();
}
{
  const { context, page } = await openPage('/', { javaScriptEnabled: false });
  const noJs = await page.evaluate(() => ({
    h1: document.querySelector('h1')?.innerText ?? '',
    hiddenReveal: Array.from(document.querySelectorAll('[data-reveal]')).filter((el) => getComputedStyle(el).opacity === '0').length,
    preloader: getComputedStyle(document.getElementById('preloader')).display,
    firstPanelVisible: document.querySelector('[data-stack-panel="native"]')?.offsetHeight > 0,
    bodyHeight: document.body.scrollHeight,
  }));
  check('no-JS: content is visible', noJs.h1.includes('Independent') && noJs.hiddenReveal === 0 && noJs.preloader === 'none', JSON.stringify(noJs));
  check('no-JS: first stack panel is visible', noJs.firstPanelVisible);
  check('no-JS: page is fully rendered', noJs.bodyHeight > 4000, `height ${noJs.bodyHeight}`);
  await context.close();
}

/* -------------------------------------------------------------------------- */
/* 6. StorOS paper hero: header legibility state                              */
/* -------------------------------------------------------------------------- */
{
  const { context, page, errors } = await openPage('/work/storos/');
  await page.waitForTimeout(800);
  const state = await page.evaluate(() => {
    const header = document.querySelector('[data-header]');
    const logo = header.querySelector('.logo');
    return {
      overPaper: header.classList.contains('is-over-paper'),
      scrolled: header.classList.contains('is-scrolled'),
      logoColor: getComputedStyle(logo).color,
      heroBottom: document.querySelector('.detail-hero--paper').getBoundingClientRect().bottom,
    };
  });
  check('StorOS header switches to ink while over the paper hero', state.overPaper && state.logoColor === 'rgb(23, 17, 31)', JSON.stringify(state));
  await page.evaluate(() => window.scrollTo(0, 900));
  await page.waitForTimeout(300);
  const scrolled = await page.evaluate(() => {
    const header = document.querySelector('[data-header]');
    return { scrolled: header.classList.contains('is-scrolled'), overPaper: header.classList.contains('is-over-paper'), logoColor: getComputedStyle(header.querySelector('.logo')).color };
  });
  check('StorOS header returns to light-on-dark once scrolled', scrolled.scrolled && scrolled.logoColor === 'rgb(246, 241, 252)', JSON.stringify(scrolled));
  check('StorOS header state run has no console errors', errors.length === 0, errors.join(' | '));
  await context.close();
}

/* -------------------------------------------------------------------------- */
/* 6b. Pointer layer: cursor, magnetic buttons, tilt, ripple                  */
/* -------------------------------------------------------------------------- */
{
  const { context, page, errors } = await openPage('/');
  await page.waitForTimeout(1300);

  const cta = await page.locator('.hero__actions .btn--primary').boundingBox();
  await page.mouse.move(cta.x + cta.width * 0.7, cta.y + cta.height * 0.25, { steps: 4 });
  await page.waitForTimeout(180);
  const pointer = await page.evaluate(() => {
    const btn = document.querySelector('.hero__actions .btn--primary');
    const cursor = document.getElementById('cursor');
    return {
      hasCursor: document.documentElement.classList.contains('has-cursor'),
      hovering: cursor.classList.contains('is-hover'),
      labelled: cursor.classList.contains('is-label'),
      label: cursor.querySelector('.cursor__label')?.textContent ?? '',
      mx: btn.style.getPropertyValue('--mx'),
      my: btn.style.getPropertyValue('--my'),
      aura: document.getElementById('cursor-aura').style.getPropertyValue('--ax'),
    };
  });
  check('custom cursor activates for a fine pointer', pointer.hasCursor && pointer.hovering, JSON.stringify(pointer));
  check('cursor shows contextual label', pointer.labelled && pointer.label === 'Explore', pointer.label);
  check('magnetic button follows the pointer', pointer.mx !== '' && pointer.mx !== '0px', `${pointer.mx} / ${pointer.my}`);
  check('ambient aura tracks the pointer', pointer.aura !== '' && parseFloat(pointer.aura) > -120, pointer.aura);

  // Ripple on mousedown
  await page.mouse.move(cta.x + cta.width / 2, cta.y + cta.height / 2);
  await page.mouse.down();
  const ripple = await page.evaluate(() => document.querySelectorAll('.ripple').length);
  await page.mouse.up();
  check('pressing a ripple button spawns the ripple element', ripple >= 1, `${ripple} ripple(s)`);

  // Tilt the SONORA card
  const card = page.locator('.project--violet');
  await card.scrollIntoViewIfNeeded();
  const box = await card.boundingBox();
  await page.mouse.move(box.x + box.width * 0.15, box.y + box.height * 0.2, { steps: 5 });
  await page.waitForTimeout(200);
  const tilt = await page.evaluate(() => {
    const el = document.querySelector('.project--violet');
    return { tilting: el.classList.contains('is-tilting'), rx: el.style.getPropertyValue('--rx'), ry: el.style.getPropertyValue('--ry') };
  });
  check('project card tilts toward the pointer', tilt.tilting && tilt.rx !== '0deg' && tilt.ry !== '0deg', JSON.stringify(tilt));
  check('pointer interactions raise no console errors', errors.length === 0, errors.join(' | '));
  await context.close();
}

/* -------------------------------------------------------------------------- */
/* 6c. Detail page -> home hash navigation through the transition veil        */
/* -------------------------------------------------------------------------- */
{
  const { context, page, errors } = await openPage('/work/sonora/');
  await page.waitForTimeout(1000);
  await page.click('.site-nav__link[data-nav-id="work"]');
  await page.waitForURL('**/#work', { timeout: 6000 });
  await page.waitForLoadState('networkidle');
  await page.waitForFunction(() => {
    const el = document.getElementById('work');
    const top = el.getBoundingClientRect().top;
    return top > -50 && top < 320;
  }, null, { timeout: 5000 }).catch(() => {});
  const landed = await page.evaluate(() => ({
    hash: location.hash,
    path: location.pathname,
    top: Math.round(document.getElementById('work').getBoundingClientRect().top),
    veil: document.getElementById('page-veil').classList.contains('is-active'),
  }));
  check('detail-page Work link lands on the home Work section', landed.path === '/' && landed.hash === '#work' && landed.top > -50 && landed.top < 320 && !landed.veil, JSON.stringify(landed));
  check('hash navigation raises no console errors', errors.length === 0, errors.join(' | '));
  await context.close();
}

/* -------------------------------------------------------------------------- */
/* 7. Accessibility (axe-core)                                                */
/* -------------------------------------------------------------------------- */
for (const [route, reducedMotion] of [['/', 'reduce'], ['/work/sonora/', 'reduce'], ['/work/storos/', 'reduce'], ['/404.html', 'reduce']]) {
  const { context, page } = await openPage(route, { reducedMotion });
  await page.waitForTimeout(300);
  const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze();
  const serious = axe.violations.filter((v) => ['serious', 'critical', 'moderate'].includes(v.impact ?? ''));
  check(`axe ${route}: no moderate/serious violations`, serious.length === 0, serious.map((v) => `${v.id} (${v.nodes.length})`).join(', '));
  for (const v of serious) {
    for (const n of v.nodes.slice(0, 3)) results.push(`      ↳ ${v.id}: ${n.target.join(' ')} — ${n.failureSummary?.split('\n')[1]?.trim() ?? ''}`);
  }
  await context.close();
}

/* -------------------------------------------------------------------------- */
/* 8. Email CTA is absent when PUBLIC_CONTACT_EMAIL is unset                  */
/* -------------------------------------------------------------------------- */
{
  const { context, page } = await openPage('/', { javaScriptEnabled: false });
  const mailtos = await page.evaluate(() => document.querySelectorAll('a[href^="mailto:"], [data-copy-email]').length);
  check('no email CTA is rendered when PUBLIC_CONTACT_EMAIL is unset', mailtos === 0, `${mailtos} found`);
  await context.close();
}

await browser.close();

console.log(results.join('\n'));
console.log(`\n${results.filter((r) => r.startsWith('PASS')).length} passed, ${failed} failed`);
process.exit(failed > 0 ? 1 : 0);
