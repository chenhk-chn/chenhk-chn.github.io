(() => {
  function update(language) {
    const copy = window.MEALR_COPY[language];
    if (!copy) return;
    document.querySelectorAll('[data-copy]').forEach(node => { node.textContent = copy[node.dataset.copy]; });
    document.querySelectorAll('[data-nav]').forEach(node => { node.textContent = copy.nav[Number(node.dataset.nav)]; });
    document.querySelectorAll('[data-section]').forEach(node => { node.href = `#${node.dataset.section}-${language}`; });
    document.querySelector('meta[name="description"]').content = copy.intro;
    document.querySelector('meta[property="og:title"]').content = copy.title;
    document.querySelector('meta[property="og:description"]').content = copy.intro;
  }
  document.addEventListener('mealr:language', event => update(event.detail));
  update(document.documentElement.lang);

  function setTrendView(panel, requestedMode, toggleIfSame = true) {
    if (!panel) return;
    const stage = panel.querySelector('.trend-stage');
    if (!stage) return;
    const current = stage.dataset.activeView || 'energy';
    const next = toggleIfSame && requestedMode === current
      ? (current === 'energy' ? 'balance' : 'energy')
      : requestedMode;
    stage.dataset.activeView = next;
    panel.querySelectorAll('[data-view]').forEach(item => {
      item.setAttribute('aria-pressed', String(item.dataset.view === next));
    });
    stage.querySelectorAll('[data-trend-shot]').forEach(shot => {
      shot.hidden = shot.dataset.trendShot !== next;
    });
  }

  function warmTrendShots(language) {
    const panel = document.querySelector(`[data-language="${language}"]`);
    panel?.querySelectorAll('.trend-shot img').forEach(img => {
      img.decode?.().catch(() => {});
    });
  }

  document.addEventListener('mealr:language', event => warmTrendShots(event.detail));
  warmTrendShots(document.documentElement.lang);

  document.querySelectorAll('[data-view]').forEach(button => {
    button.addEventListener('click', () => {
      setTrendView(button.closest('[data-language]'), button.dataset.view, true);
    });
  });

  document.querySelectorAll('[data-screen-view]').forEach(button => {
    button.addEventListener('click', () => {
      setTrendView(button.closest('[data-language]'), button.dataset.screenView, true);
    });
  });
})();

// A small arrival, never a prerequisite for reading. No scroll locking or hidden content.
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (!('IntersectionObserver' in window) || reduced.matches) return;
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      if (reduced.matches) continue;
      entry.target.animate([
        { opacity: 0.84, transform: 'translateY(10px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ], { duration: 420, easing: 'cubic-bezier(.2,.7,.2,1)' });
    }
  }, { threshold: .12 });
  document.querySelectorAll('.hero-copy, .screen-figure, .section-intro, .how-layout, .section-copy, .privacy-intro, .privacy-cards, .faq-list, .friends-heading').forEach(el => observer.observe(el));
  reduced.addEventListener('change', () => {
    if (reduced.matches) document.getAnimations().forEach(animation => animation.finish());
  });
})();

// One deployment setting controls every App Store entry. Empty or untrusted falls back to disabled buttons.
(() => {
  const candidate = window.MEALR_CONFIG?.appStoreURL;
  let destination = null;
  try {
    const url = new URL(candidate);
    if (url.protocol === 'https:' && url.hostname === 'apps.apple.com' && !url.username && !url.password) destination = url.href;
  } catch { /* Empty or invalid configuration: fall back to native disabled buttons. */ }
  document.querySelectorAll('[data-store-link]').forEach(link => {
    if (destination) {
      link.href = destination;
      link.hidden = false;
    } else {
      link.removeAttribute('href');
      link.hidden = true;
    }
  });
  document.querySelectorAll('[data-store-placeholder]').forEach(element => { element.hidden = Boolean(destination); });
})();
