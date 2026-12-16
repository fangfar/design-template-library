(() => {
  const root = document.documentElement;
  const key = 'ui-style-tone';
  const system = matchMedia('(prefers-color-scheme: dark)');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let preference;
  try { preference = localStorage.getItem(key); } catch {}

  // Carry an explicit choice across the project links without sending a cookie.
  const incoming = /^#xv-theme=(dark|light)$/.exec(window.location.hash);
  if (incoming) {
    preference = incoming[1];
    try { sessionStorage.setItem('xv-theme', preference); } catch {}
    history.replaceState(history.state, '', location.pathname + location.search);
  } else {
    try { preference = sessionStorage.getItem('xv-theme') || preference; } catch {}
  }
  function applyTone() {
    const dark = preference === 'dark' || (preference !== 'light' && system.matches);
    root.dataset.tone = dark ? 'dark' : 'light';
    const button = document.querySelector('.theme-switch[aria-label="深色模式"]');
    if (button) {
      button.title = dark ? '切换为浅色模式' : '切换为深色模式';
      button.setAttribute('aria-pressed', dark);
    }
    const color = document.querySelector('meta[name="theme-color"]');
    if (color) color.content = dark ? '#15151F' : '#FFFFFF';
    for (const link of document.querySelectorAll('[data-theme-link]')) {
      link.hash = ['dark', 'light'].includes(preference) ? 'xv-theme=' + preference : '';
    }
    dispatchEvent(new Event('librarytone'));
  }

  // The first call runs in <head>, before any data files or page styles.
  applyTone();
  system.addEventListener('change', applyTone);
  addEventListener('storage', event => {
    if (event.key !== key && event.key !== null) return;
    preference = event.newValue;
    try { sessionStorage.removeItem('xv-theme'); } catch {}
    applyTone();
  });
  document.addEventListener('DOMContentLoaded', () => {
    applyTone();
    const brand = document.querySelector('.library-top .brand');
    if (brand) {
      const up = document.createElement('button');
      up.type = 'button';
      up.className = 'return-top';
      up.title = '返回顶部';
      up.setAttribute('aria-label', '返回顶部');
      up.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 9l6-6 6 6m-6-6v14"/></svg><span>返回顶部</span>';
      brand.after(up);
      const showTop = () => {
        const visible = scrollY > Math.min(600, innerHeight * .8);
        if (visible === up.inert) up.inert = !visible;
      };
      up.addEventListener('click', () => {
        const heading = [...document.querySelectorAll('main h1')].find(node => node.getClientRects().length);
        if (heading) heading.tabIndex = -1;
        (heading || brand).focus({ preventScroll: true });
        window.scrollTo({ top: 0, behavior: reduce.matches ? 'instant' : 'smooth' });
      });
      showTop();
      addEventListener('scroll', showTop, { passive: true });
      addEventListener('resize', showTop);
      addEventListener('pageshow', showTop);
    }
    const params = new URLSearchParams(location.search || location.hash.slice(1));
    const query = params.get('origin') || params.get('q');
    if (brand && params.get('from') === 'search' && query && !document.getElementById('library-overview')) {
      const back = document.createElement('a');
      back.className = 'wrap back return-results';
      const home = brand.href.split('#')[0];
      back.href = home + '#search?' + new URLSearchParams({ q: query });
      back.textContent = '← 返回搜索结果';
      document.querySelector('.library-top').after(back);
    }
    document.querySelector('.theme-switch[aria-label="深色模式"]')?.addEventListener('click', () => {
      preference = root.dataset.tone === 'dark' ? 'light' : 'dark';
      try { sessionStorage.removeItem('xv-theme'); } catch {}
      try { localStorage.setItem(key, preference); } catch {}
      applyTone();
    });
  });

  const running = new WeakMap();
  let keyboard = false;
  addEventListener('keydown', () => { keyboard = true; }, true);
  addEventListener('pointerdown', () => { keyboard = false; }, true);

  // Keep rapid switches legible. Never replay an entrance over a running one.
  window.revealLibraryView = element => {
    if (reduce.matches || keyboard || !element.animate || !element.isConnected) return;
    const current = running.get(element);
    if (current?.playState === 'running') return;
    running.set(element, element.animate([
      { opacity: .78, translate: '0 4px' },
      { opacity: 1, translate: 'none' },
    ], { duration: 180, easing: 'cubic-bezier(.23, 1, .32, 1)' }));
  };
})();
