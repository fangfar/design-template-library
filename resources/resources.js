(() => {
  const assets = window.StyleKitAssets;
  const root = document.documentElement;
  const themeKey = 'ui-style-tone';
  const get = id => document.getElementById(id);
  const repo = 'https://github.com/AnxForever/stylekit';
  const tree = `${repo}/blob/d5c1139f3ed72115594ccc2bc8f78993e08b6512/`;

  function make(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function link(href, text, label) {
    const node = make('a', '', text);
    node.href = href;
    node.target = '_blank';
    node.rel = 'noopener noreferrer';
    if (label) node.setAttribute('aria-label', label);
    return node;
  }

  function field(label, input) {
    const node = make('label');
    node.append(make('span', '', label), input);
    return node;
  }

  function select(entries) {
    const box = make('select');
    for (const [key, title] of entries) box.add(new Option(title, key));
    return box;
  }

  function copyFallback(text) {
    const modal = make('dialog', 'resource-clipboard');
    const title = make('h3', '', '手动复制');
    title.id = 'resource-copy-title';
    modal.setAttribute('aria-labelledby', title.id);
    const input = make('textarea');
    input.value = text;
    input.readOnly = true;
    input.rows = 6;
    input.setAttribute('aria-label', '代码');
    const close = make('button', '', '关闭');
    close.onclick = () => modal.close();
    modal.onclose = () => modal.remove();
    modal.append(title, input, close);
    document.body.append(modal);
    modal.showModal();
    input.select();
  }

  function copyButton(label, text) {
    const button = make('button', '', label);
    button.type = 'button';
    let timer;
    button.onclick = async () => {
      const code = text();
      try {
        await navigator.clipboard.writeText(code);
        button.textContent = '已复制';
        clearTimeout(timer);
        timer = setTimeout(() => { button.textContent = label; }, 1200);
      } catch {
        copyFallback(code);
      }
    };
    return button;
  }

  const fonts = new Set();
  const visibleFonts = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      visibleFonts.unobserve(entry.target);
      const url = entry.target.dataset.font;
      if (fonts.has(url)) continue;
      fonts.add(url);
      const css = make('link');
      css.rel = 'stylesheet';
      css.href = url;
      document.head.append(css);
    }
  }, { rootMargin: '120px' });

  function fontPreview(item, sample, body) {
    const demo = make('strong', '', item.previewWord || 'Aa Gg Qq 0123');
    const reading = make('p', '', 'The quick brown fox jumps over the lazy dog.');
    for (const [node, spec] of [[demo, item.heading], [reading, item.body]]) {
      node.style.fontFamily = assets.fontStack(spec);
      node.style.fontWeight = spec.weight;
      node.lang = 'en';
    }
    sample.classList.add('resource-font');
    sample.dataset.font = assets.generateGoogleFontsLink(item);
    sample.append(demo, reading);
    visibleFonts.observe(sample);
    body.append(make('p', '', `${item.heading.family} × ${item.body.family}`), make('p', '', item.bestForZh));
    const links = make('div', 'resource-links');
    const fontNames = new Set([item.heading.family, item.body.family]);
    for (const fontName of fontNames) {
      const path = fontName.toLowerCase().replaceAll(' ', '');
      links.append(link(`https://github.com/google/fonts/tree/main/ofl/${path}`, `${fontName} 源码`));
    }
    body.append(links);
    return [() => assets.generateFontCSS(item), () => assets.generateTailwindTheme(item)];
  }

  function gradientPreview(item, sample, body) {
    let css = item.css;
    sample.style.background = css;
    if ((item.type || 'linear') === 'linear') {
      const angle = make('input');
      Object.assign(angle, { type: 'range', min: 0, max: 360, step: 1, value: item.angle });
      const caption = make('p', '', `角度 ${angle.value}°`);
      angle.setAttribute('aria-label', `${item.nameZh}角度`);
      angle.oninput = () => {
        css = item.css.replace(/^linear-gradient\([^,]+,/, `linear-gradient(${angle.value}deg,`);
        sample.style.background = css;
        caption.textContent = `角度 ${angle.value}°`;
      };
      body.append(caption, angle);
    }
    return [() => `background: ${css};`, () => assets.toTailwindBackgroundImage(css)];
  }

  function shadowPreview(item, sample) {
    sample.classList.add('resource-shadow');
    const swatch = make('i');
    swatch.style.boxShadow = item.value;
    sample.append(swatch);
    return [() => item.css, () => item.tailwind];
  }

  function backgroundPreview(item, sample, body) {
    const presentation = assets.getBackgroundPatternPresentation(item);
    sample.classList.add('resource-texture');
    sample.style.background = presentation.style.background;
    sample.style.backgroundSize = presentation.style.backgroundSize;
    if (!sample.style.backgroundColor || sample.style.backgroundColor === 'transparent') {
      sample.style.backgroundColor = '#f5f6f0';
    }
    if (item.attribution) {
      const { author, source, license, url } = item.attribution;
      body.append(link(url, `${source} · ${author}`), link('https://creativecommons.org/licenses/by/4.0/', license));
    }
    return [() => presentation.css, () => presentation.tailwind];
  }

  function resourceCard(item, preview) {
    const card = make('article', 'resource-card');
    card.dataset.asset = item.id;
    const sample = make('div', 'resource-sample');
    const body = make('div', 'resource-body');
    body.append(make('h3', '', item.nameZh || item.name));
    if (item.nameZh) body.append(make('p', '', item.name));
    const [css, tailwind] = preview(item, sample, body);
    const actions = make('div', 'resource-copy');
    actions.append(copyButton('复制 CSS', css), copyButton('复制 Tailwind', tailwind));
    card.append(sample, body, actions);
    return card;
  }

  function projectCard(site) {
    const card = make('article', 'resource-card');
    const preview = link(site.demoUrl, '', `${site.name} 演示预览`);
    preview.className = 'resource-sample resource-image';
    const image = make('img');
    image.src = `assets${site.previewImage}`;
    image.alt = '';
    image.loading = 'lazy';
    image.decoding = 'async';
    preview.append(image);
    const body = make('div', 'resource-body');
    const links = make('div', 'resource-links');
    links.append(link(site.demoUrl, '查看演示', `${site.name} 查看演示`), link(site.repositoryUrl, 'GitHub 仓库', `${site.name} GitHub 仓库`), link(site.licenseUrl, site.license, `${site.name} ${site.license} 许可`));
    body.append(make('h3', '', site.name), make('p', '', site.description.zh), links);
    card.append(preview, body);
    return card;
  }

  const sections = {
    typography: [assets.fontPairings, assets.getTypographyCategories, fontPreview],
    gradients: [assets.gradients, assets.getGradientCategories, gradientPreview],
    shadows: [assets.shadows, assets.getShadowCategories, shadowPreview],
    backgrounds: [assets.backgrounds, assets.getBackgroundCategories, backgroundPreview],
  };
  const results = get('resource-results');
  const count = get('resource-count');
  const controls = get('resource-controls');

  function renderGallery(section) {
    const [items, categories, preview] = sections[section];
    const filterParams = new URLSearchParams(location.search);
    const search = make('input');
    search.type = 'search';
    search.placeholder = '按名称、类别或关键词搜索';
    search.value = filterParams.get('asset') || '';
    const category = select([['all', '全部'], ...categories().map(item => [item.category, (item.labelZh || item.nameZh) + ` (${item.count})`])]);
    const type = select([['all', '全部类型'], ['linear', '线性'], ['radial', '径向'], ['conic', '圆锥'], ['mesh', '网格']]);
    const fontSize = select([['1.3rem', '小'], ['1.6rem', '中'], ['2rem', '大']]);
    for (const [control, key, fallback] of [[category, 'category', 'all'], [type, 'type', 'all'], [fontSize, 'size', '1.6rem']]) {
      const value = filterParams.get(key);
      control.value = [...control.options].some(option => option.value === value) ? value : fallback;
    }
    const grid = make('div', 'resource-grid');
    if (section === 'typography') grid.style.setProperty('--font-preview-size', fontSize.value);
    controls.append(field('搜索资源', search), field('分类', category));
    if (section === 'gradients') controls.append(field('渐变类型', type));
    if (section === 'typography') controls.append(field('预览字号', fontSize));
    results.append(grid);

    function filter() {
      const words = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      const filtered = items.filter(item => {
        const terms = [item.id, item.name, item.nameZh, item.category, item.heading?.family, item.body?.family, ...(item.tags || []), ...(item.mood || [])].join(' ').toLowerCase();
        return (category.value === 'all' || item.category === category.value) &&
          (type.value === 'all' || (item.type || 'linear') === type.value) &&
          words.every(word => terms.includes(word));
      });
      if (section === 'typography') visibleFonts.disconnect();
      grid.replaceChildren(...filtered.map(item => resourceCard(item, preview)));
      count.textContent = filtered.length ? `${filtered.length} / ${items.length} 项` : '没有符合条件的资源。';
    }

    function saveFilters() {
      const query = new URLSearchParams({ tab: section });
      if (search.value.trim()) query.set('asset', search.value.trim());
      if (category.value !== 'all') query.set('category', category.value);
      if (section === 'gradients' && type.value !== 'all') query.set('type', type.value);
      if (section === 'typography' && fontSize.value !== '1.6rem') query.set('size', fontSize.value);
      history.replaceState(history.state, '', `?${query}`);
    }

    search.oninput = () => {
      filter();
      saveFilters();
    };
    category.onchange = type.onchange = () => {
      filter();
      saveFilters();
      window.revealLibraryView(grid);
    };
    fontSize.onchange = () => {
      grid.style.setProperty('--font-preview-size', fontSize.value);
      saveFilters();
    };
    filter();
  }

  const theme = get('appearance');
  try { if (localStorage.getItem(themeKey) === 'dark') root.dataset.tone = 'dark'; } catch {}
  theme.setAttribute('aria-pressed', root.dataset.tone === 'dark');
  theme.onclick = () => {
    const tone = root.dataset.tone === 'dark' ? 'light' : 'dark';
    root.dataset.tone = tone;
    theme.setAttribute('aria-pressed', tone === 'dark');
    try { localStorage.setItem(themeKey, tone); } catch {}
  };

  const tabs = [...document.querySelectorAll('[data-section]')];
  const requested = new URLSearchParams(location.search).get('tab') || location.hash.slice(1);
  const active = tabs.find(tab => tab.dataset.section === requested) || tabs[0];
  const section = active.dataset.section;
  active.setAttribute('aria-current', 'page');
  get('section-title').textContent = active.textContent;
  const source = get('section-source');
  if (section === 'shaders') {
    source.href = 'https://github.com/paper-design/shaders';
    source.textContent = 'Paper Shaders 开源仓库';
    const shader = make('script');
    results.textContent = '载入着色器…';
    shader.src = 'assets/shaders.js';
    shader.onload = () => {
      results.replaceChildren();
      window.renderStyleKitShaders(results, copyButton);
    };
    shader.onerror = () => { results.textContent = '无法加载预览。可从上方仓库打开着色器和文档。'; };
    document.head.append(shader);
  } else if (section === 'open-source-designs') {
    source.href = `${tree}lib/resources/open-source-designs.ts`;
    const grid = make('div', 'resource-grid projects');
    grid.append(...assets.openSourceDesignSites.map(projectCard));
    results.append(grid);
    count.textContent = `${assets.openSourceDesignSites.length} 个项目`;
  } else {
    source.href = `${tree}lib/${section}/index.ts`;
    renderGallery(section);
  }
  source.hidden = false;
  window.revealLibraryView(document.querySelector('.resource-section'));
})();
