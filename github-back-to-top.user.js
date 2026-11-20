// ==UserScript==
// @name         GitHub Back to Top
// @name:zh-CN   GitHub 返回顶部
// @namespace    https://greasyfork.org/zh-CN/users/1625707-l3e0x7b
// @version      1.1.0
// @license      MIT
// @description  Add a "Back to Top" button on GitHub pages.
// @description:zh-CN  添加一个返回顶部按钮到 GitHub 页面。
// @author       l3e0x7b
// @match        https://github.com/*
// @icon         https://github.githubassets.com/favicons/favicon.svg
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(function () {
  'use strict';

  const ID = 'github-back-to-top';
  const STYLE_ID = 'github-back-to-top-style';
  const scrollThreshold = 300;

  if (document.getElementById(ID)) return;

  // The refreshed repository pages no longer scroll the window: the main
  // content scrolls inside an inner container, so window.scrollY stays 0
  // there. Remember the last viewport-sized scroller seen during scrolling;
  // the window remains the fallback for pages that do scroll the document
  // (e.g. the dashboard).
  let mainScroller = null;
  let btn = null;

  const isMainScroller = (target) =>
    target instanceof Element &&
    target.clientHeight >= window.innerHeight * 0.5 &&
    target.getBoundingClientRect().width >= window.innerWidth * 0.5 &&
    // Require a real vertical scroller: a large static box must not hijack
    // mainScroller just because it happens to be the last scroll target.
    target.scrollHeight > target.clientHeight;

  const getScrollY = () => {
    let y = window.pageYOffset || document.documentElement.scrollTop || 0;
    if (mainScroller && mainScroller.isConnected) {
      y = Math.max(y, mainScroller.scrollTop);
    }
    return y;
  };

  const toggleBtn = () => {
    const show = getScrollY() > scrollThreshold;
    btn.style.opacity = show ? '1' : '0';
    // visibility (not just opacity) removes the hidden button from the tab
    // order and the accessibility tree; see the transition on #github-back-to-top
    // for the delayed flip that keeps the fade-out smooth.
    btn.style.visibility = show ? 'visible' : 'hidden';
    btn.style.pointerEvents = show ? 'auto' : 'none';
  };

  const scrollToTop = () => {
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : 'smooth';
    window.scrollTo({ top: 0, behavior });
    if (mainScroller && mainScroller.isConnected) {
      mainScroller.scrollTo({ top: 0, behavior });
    }
  };

  // Scroll events of inner containers do not bubble, but they do pass through
  // the capture phase, so this hears every scroller on the page.
  const onScroll = (event) => {
    if (isMainScroller(event.target)) mainScroller = event.target;
    toggleBtn();
  };

  const createStyle = () => {
    const style = document.createElement('style');
    style.id = STYLE_ID;
    // Base colors live inline on the button so they survive Turbo's head
    // swap, which would otherwise drop this <style> element; hover therefore
    // keeps !important to win over those inline declarations.
    style.textContent = [
      '#github-back-to-top:hover {',
      '  background: var(--color-canvas-subtle, #f3f4f6) !important;',
      '  border-color: #8b949e !important;',
      '  color: var(--color-fg-default, #1f2328) !important;',
      '  box-shadow: 0 3px 8px rgba(0,0,0,.15) !important;',
      '}',
      '#github-back-to-top:active {',
      '  transform: scale(.92);',
      '}',
      '@media (prefers-reduced-motion: reduce) {',
      '  #github-back-to-top { transition: none !important; }',
      '}',
    ].join('\n');
    document.head.appendChild(style);
  };

  const createButton = () => {
    btn = document.createElement('button');
    btn.id = ID;
    btn.innerHTML = [
      '<svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor">',
      '  <path fill-rule="evenodd" d="M8 12a.75.75 0 01-.75-.75V5.56L5.03 7.78a.75.75 0 01-1.06-1.06l3.5-3.5a.75.75 0 011.06 0l3.5 3.5a.75.75 0 01-1.06 1.06L8.75 5.56v5.69A.75.75 0 018 12z"/>',
      '</svg>',
    ].join('');
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Back to top');
    btn.title = 'Back to top';
    Object.assign(btn.style, {
      position: 'fixed',
      bottom: '24px',
      insetInlineEnd: '24px',
      zIndex: '1000',
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      // Inline (not stylesheet) so the colors survive Turbo's head swap; the
      // hex values are fallbacks for pages without GitHub's theme variables.
      background: 'var(--color-canvas-default, #ffffff)',
      border: '1px solid var(--color-border-default, #d0d7de)',
      color: 'var(--color-fg-muted, #656d76)',
      cursor: 'pointer',
      opacity: '0',
      visibility: 'hidden',
      pointerEvents: 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 1px 3px rgba(0,0,0,.12), 0 1px 2px rgba(0,0,0,.08)',
      transition: 'transform .12s ease, background .12s ease, border-color .12s ease, color .12s ease, opacity .12s ease, visibility 0s linear .12s',
      padding: '0',
      lineHeight: '1',
      willChange: 'transform',
    });
    btn.addEventListener('click', scrollToTop);

    // Attach to <body> so GitHub's theme variables are inherited: they are
    // scoped to <body>/:root, so a button attached to <html> fell back to
    // the light colors in dark mode. Turbo replaces <body> on soft
    // navigations and would drop the button, but ensureMounted() re-creates
    // it on turbo:render / turbo:load / pageshow / load and the rechecks.
    document.body.appendChild(btn);
  };

  const ensureMounted = () => {
    if (!document.getElementById(STYLE_ID)) createStyle();
    btn = document.getElementById(ID);
    if (!btn) createButton();
    toggleBtn();
  };

  const scheduleRechecks = () => {
    // During load, GitHub moves the restored scroll offset from the window
    // into the repo layout's scroll container; re-check a few times so the
    // button reflects the real scroller once that migration has happened.
    setTimeout(ensureMounted, 300);
    setTimeout(ensureMounted, 1000);
    setTimeout(ensureMounted, 2500);
  };

  // Soft navigations repeat the same scroll-offset migration, so re-arm the
  // checks there instead of relying on the one-shot timers from init().
  const handleNavigation = () => {
    ensureMounted();
    scheduleRechecks();
  };

  const init = () => {
    ensureMounted();

    window.addEventListener('scroll', onScroll, { capture: true, passive: true });
    window.addEventListener('pageshow', handleNavigation);
    window.addEventListener('load', ensureMounted);
    document.addEventListener('turbo:load', handleNavigation);
    document.addEventListener('turbo:render', handleNavigation);

    requestAnimationFrame(toggleBtn);
    scheduleRechecks();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
