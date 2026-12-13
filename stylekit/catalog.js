(() => {
  const { assets, counts, count, scenarios, collections } = window.STYLEKIT_PUBLIC_CATALOG;
  const assetRoot = 'stylekit/assets/';
  const stylekitSource = 'https://github.com/AnxForever/stylekit/blob/d5c1139f3ed72115594ccc2bc8f78993e08b6512/';
  const names = {
    style: '风格库', template: '页面模板', animation: '动效', palette: '配色', recipe: '设计配方',
    prompt: '提示词', 'component-pattern': '组件模式', archetype: '页面结构', typography: '字体配对',
    gradient: '渐变', shadow: '阴影', background: '背景纹理', spacing: '间距', 'layout-grid': '布局网格',
    'design-principle': '设计原则', 'visual-hierarchy': '视觉层次', 'type-scale': '字号比例',
    'experience-pack': '体验包', all: '全部公开素材', collections: '主题合集',
  };
  const resourceTabs = { typography: 'typography', background: 'backgrounds', gradient: 'gradients', shadow: 'shadows' };
  const localExperiments = { 'quantized-line-field': 'brand-line-cards', 'diffraction-foil': 'diffraction-foil' };
  const descriptions = {
    style: '按网站或产品场景选择视觉方向。每种风格都提供色板、组件模板和 AI 实现规则。',
    template: '浏览完整页面，下载 Next.js 项目或打开独立开源仓库。',
    animation: '比较入场、滚动和交互动效。在详情里试用并复制 CSS、Tailwind 或 React 代码。',
    all: '从风格、配色、动效到页面结构和 AI 提示词，按类型查看公开素材。',
    collections: '按视觉主题浏览 StyleKit 整理的风格。',
  };
  const get = id => document.getElementById(id);
  const overview = get('library-overview');
  const library = get('public-library');
  const detail = get('public-detail');
  const search = get('public-search');
  const options = get('public-options');
  const grid = get('public-cards');
  const sort = get('public-sort');
  const reset = get('public-reset');
  const more = get('public-more');
  const lookup = new Map(assets.map(asset => [`${asset.kind}/${asset.id}`, asset]));
  const offlineShowcases = new Set(window.STYLEKIT_OFFLINE_SHOWCASES || []);
  const detailFiles = new Map();
  window.STYLEKIT_PUBLIC_DETAILS = Object.create(null);
  const storageKey = 'stylekit-public-favorites';
  let saved = new Set();
  try { saved = new Set(JSON.parse(localStorage.getItem(storageKey) || '[]')); } catch {}
  let state;
  let routeVersion = 0;
  let listPosition;

  function listParameters() {
    const query = new URLSearchParams();
    for (const key of ['scenario', 'type', 'tag', 'filterKind']) {
      if (state[key]) query.set(key, state[key]);
    }
    if (search.value.trim()) query.set('q', search.value.trim());
    if (sort.value === 'name') query.set('sort', 'name');
    if (state.onlySaved) query.set('saved', '1');
    if (state.visible > 24) query.set('limit', state.visible);
    return query;
  }

  function listHash(kind, query) {
    return `#library/${kind}${query.size ? `?${query}` : ''}`;
  }

  function updateListUrl() {
    history.replaceState(history.state, '', listHash(state.kind, listParameters()));
  }

  function make(tag, className, value) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value) node.textContent = value;
    return node;
  }

  function link(text, url, className = '') {
    const node = make('a', className, text);
    node.href = url;
    if (url.startsWith('https://')) {
      node.target = '_blank';
      node.rel = 'noopener noreferrer';
    }
    return node;
  }

  function button(text, onClick, pressed) {
    const node = make('button', '', text);
    node.type = 'button';
    node.onclick = onClick;
    if (pressed !== undefined) node.setAttribute('aria-pressed', pressed);
    return node;
  }

  function tags(items, className = 'catalog-tags') {
    const node = make('ul', className);
    for (const item of items) node.append(make('li', '', item));
    return node;
  }

  function swatches(colors) {
    const palette = make('div', 'catalog-swatches');
    for (const color of colors) {
      const cell = make('span', '', color);
      cell.style.setProperty('--chip-color', color);
      palette.append(cell);
    }
    return palette;
  }

  function cover(asset) {
    if (asset.cover) {
      const img = make('img', 'catalog-cover');
      img.src = `${assetRoot}${asset.cover}`;
      img.alt = '';
      img.loading = 'lazy';
      img.decoding = 'async';
      return img;
    }
    if (asset.swatches?.length) return swatches(asset.swatches);
    return null;
  }

  function favorite(asset, onChange) {
    const key = `${asset.kind}/${asset.id}`;
    const mark = button('', () => {
      if (saved.has(key)) saved.delete(key);
      else saved.add(key);
      try { localStorage.setItem(storageKey, JSON.stringify([...saved])); } catch {}
      update();
      onChange?.();
    });
    mark.className = 'catalog-favorite';
    function update() {
      mark.textContent = saved.has(key) ? '♥' : '♡';
      mark.setAttribute('aria-label', `${saved.has(key) ? '取消收藏' : '收藏'}${asset.nameZh}`);
      mark.setAttribute('aria-pressed', saved.has(key));
    }
    update();
    return mark;
  }

  function card(asset) {
    const item = make('article', 'public-card');
    const open = link('', '', 'public-card-link');
    const key = `${asset.kind}/${asset.id}`;
    open.dataset.asset = key;
    open.addEventListener('click', () => {
      listPosition = { hash: location.hash, top: scrollY, asset: key };
    });
    const image = cover(asset);
    if (image) open.append(image);
    const body = make('div', 'public-card-body');
    body.append(make('h2', '', asset.nameZh), make('p', '', asset.description));
    const markers = asset.scenarios?.map(id => scenarios.find(row => row[0] === id)?.[1]).filter(Boolean) || [];
    const labels = [...new Set([...markers.slice(0, 2), ...asset.tags.slice(0, 3)])];
    if (labels.length) body.append(tags(labels));
    open.append(body);
    item.append(open, favorite(asset, () => { if (state.onlySaved) renderCards(); }));
    return item;
  }

  function filterGroup(label, key, values) {
    const group = make('div', 'catalog-filter-row');
    const chips = make('div', 'catalog-chips');
    chips.setAttribute('role', 'group');
    chips.setAttribute('aria-label', label);
    for (const [id, title] of [['', '全部'], ...values]) {
      const chip = button(title, () => {
        state[key] = id;
        for (const sibling of chips.children) sibling.setAttribute('aria-pressed', sibling === chip);
        renderCards(true);
        updateListUrl();
        window.revealLibraryView(grid);
      }, state[key] === id);
      chips.append(chip);
    }
    group.append(make('span', 'catalog-filter-label', label), chips);
    return group;
  }

  function listAssets() {
    return state.kind === 'all' ? assets : assets.filter(asset => asset.kind === state.kind);
  }

  function renderOptions() {
    options.replaceChildren();
    if (state.kind === 'style') {
      options.append(filterGroup('场景', 'scenario', scenarios));
      options.append(filterGroup('类型', 'type', [['visual', '视觉风格'], ['layout', '布局模式']]));
    }
    if (state.kind === 'all') options.append(filterGroup('素材类型', 'filterKind', Object.keys(counts).map(kind => [kind, names[kind]])));
    const row = make('div', 'catalog-filter-row catalog-tag-row');
    if (state.kind !== 'all') {
      const filter = make('label');
      const select = make('select');
      filter.append(make('span', '', '标签 '), select);
      select.add(new Option('全部标签', ''));
      const allTags = [...new Set(listAssets().flatMap(asset => asset.tags))].filter(Boolean).sort();
      for (const tag of allTags) select.add(new Option(tag, tag));
      select.value = state.tag;
      select.onchange = () => {
        state.tag = select.value;
        renderCards(true);
        updateListUrl();
        window.revealLibraryView(grid);
      };
      row.append(filter);
    }
    row.append(button('只看收藏', event => {
      state.onlySaved = !state.onlySaved;
      event.currentTarget.setAttribute('aria-pressed', state.onlySaved);
      renderCards(true);
      updateListUrl();
      window.revealLibraryView(grid);
    }, state.onlySaved));
    options.append(row);
  }

  function renderCards(restart = false, append = false) {
    if (restart) state.visible = 24;
    const words = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const filtered = listAssets().filter(asset =>
      (!state.scenario || asset.scenarios?.includes(state.scenario)) && (!state.type || asset.type === state.type) &&
      (!state.filterKind || asset.kind === state.filterKind) && (!state.tag || asset.tags.includes(state.tag)) &&
      (!state.onlySaved || saved.has(`${asset.kind}/${asset.id}`)) &&
      words.every(word => [asset.id, asset.name, asset.nameZh, asset.description, names[asset.kind], ...asset.tags,
        ...(asset.scenarios || []).map(id => scenarios.find(row => row[0] === id)?.[1])].join(' ').toLowerCase().includes(word))
    );
    if (sort.value === 'name') filtered.sort((a, b) => a.nameZh.localeCompare(b.nameZh, 'zh-CN'));
    const visible = filtered.slice(0, state.visible);
    reset.hidden = !(words.length || state.scenario || state.type || state.filterKind || state.tag ||
                     state.onlySaved || sort.value !== 'recommended');
    if (append) grid.append(...visible.slice(grid.childElementCount).map(card));
    else grid.replaceChildren(...visible.map(card));
    const detailQuery = listParameters();
    detailQuery.set('from', state.kind);
    for (const anchor of grid.querySelectorAll('[data-asset]')) {
      anchor.href = `#library/${anchor.dataset.asset}?${detailQuery}`;
    }
    get('public-count').textContent = filtered.length ? `已显示 ${visible.length} / ${filtered.length} 项` : '没有符合条件的素材。';
    more.hidden = visible.length >= filtered.length;
  }

  function totals(rows) {
    get('public-totals').replaceChildren(...rows.map(([name, value]) => {
      const item = make('div');
      item.append(make('dt', '', name), make('dd', '', String(value)));
      return item;
    }));
  }

  function showList(kind, query) {
    library.hidden = false;
    detail.hidden = true;
    detail.replaceChildren();
    get('public-title').textContent = kind === 'style' ? '网页与 UI 设计风格' : names[kind];
    get('public-summary').textContent = descriptions[kind] || '查看原始资料、代码和来源。';
    library.querySelector('.catalog-filters').hidden = kind === 'collections';
    if (kind === 'collections') {
      totals([['主题', collections.length]]);
      grid.replaceChildren(...collections.map(collection => {
        const item = make('article', 'public-card');
        const open = link('', `#library/style?tag=${encodeURIComponent(collection.tag)}`, 'public-card-link');
        const body = make('div', 'public-card-body');
        body.append(make('h2', '', collection.titleZh), make('p', '', collection.introZh));
        open.append(body);
        item.append(open);
        return item;
      }));
      more.hidden = true;
      return;
    }
    if (kind === 'style') {
      const styles = assets.filter(asset => asset.kind === 'style');
      totals([['全部', styles.length], ['视觉风格', styles.filter(asset => asset.type === 'visual').length], ['布局模式', styles.filter(asset => asset.type === 'layout').length]]);
    }
    else totals([['公开条目', counts[kind] || count]]);
    state = {
      kind, scenario: query.get('scenario') || '', type: query.get('type') || '',
      tag: query.get('tag') || '', filterKind: query.get('filterKind') || '',
      onlySaved: query.get('saved') === '1',
      visible: Math.max(24, Math.min(count, parseInt(query.get('limit'), 10) || 24)),
    };
    search.value = query.get('q') || '';
    sort.value = query.get('sort') === 'name' ? 'name' : 'recommended';
    renderOptions();
    renderCards();
  }

  function snippet(title, content) {
    const wrapper = make('details', 'catalog-snippet');
    const code = make('pre', '', content);
    code.tabIndex = 0;
    let resetCopy;
    const copy = button('复制', async () => {
      try { await navigator.clipboard.writeText(content); copy.textContent = '已复制'; }
      catch {
        const range = document.createRange();
        range.selectNodeContents(code);
        getSelection().removeAllRanges();
        getSelection().addRange(range);
        copy.textContent = '已选中文本';
      }
      copy.dataset.feedback = '';
      clearTimeout(resetCopy);
      resetCopy = setTimeout(() => {
        delete copy.dataset.feedback;
        copy.textContent = '复制';
      }, 1400);
    });
    wrapper.append(make('summary', '', title), copy, code);
    return wrapper;
  }

  function loadData(file) {
    if (window.STYLEKIT_PUBLIC_DETAILS[file]) return Promise.resolve(window.STYLEKIT_PUBLIC_DETAILS[file]);
    if (!detailFiles.has(file)) {
      detailFiles.set(file, new Promise((resolve, reject) => {
        const script = make('script');
        script.src = `${assetRoot}data/${file}.js`;
        script.onload = () => resolve(window.STYLEKIT_PUBLIC_DETAILS[file]);
        script.onerror = () => { detailFiles.delete(file); reject(new Error('载入失败')); };
        document.head.append(script);
      }));
    }
    return detailFiles.get(file);
  }

  function styleContent(style, tokens, target) {
    if (style.philosophy) target.append(make('p', '', style.philosophy));
    for (const [name, entries] of [['适合做法', style.doList], ['应避免', style.dontList]]) {
      if (!entries?.length) continue;
      const block = make('section', 'catalog-rules');
      block.append(make('h2', '', name), tags(entries, ''));
      target.append(block);
    }
    if (style.aiRules) target.append(snippet('AI 实现规则', style.aiRules));
    if (tokens) target.append(snippet('设计令牌 JSON', JSON.stringify(tokens, null, 2)));
    for (const [key, item] of Object.entries(style.components || {})) {
      const content = item.code || item.html || item.react;
      if (typeof content === 'string') target.append(snippet(item.name || key, content));
    }
  }

  function renderData(asset, payload, target) {
    const { data, code, tokens } = payload;
    target.replaceChildren();
    if (data?.style) styleContent(data.style, tokens, target);
    if (Array.isArray(data?.codeSnippets)) {
      for (const item of data.codeSnippets) target.append(snippet(item.title || item.label || item.language || '示例代码', item.code));
    } else if (typeof code === 'string') {
      target.append(snippet(asset.kind === 'style' ? '全局 CSS' : '可复制源码', code));
    } else if (Array.isArray(code)) {
      code.forEach((value, index) => target.append(snippet(`代码 ${index + 1}`, value)));
    }
    if (data) target.append(snippet('完整资源数据', JSON.stringify(data, null, 2)));
    if (!target.childElementCount) target.append(make('p', '', '公开项目资料与许可见上方来源。'));
  }

  async function showDetail(asset, version, query) {
    library.hidden = true;
    detail.hidden = false;
    detail.replaceChildren();
    const from = query.get('from');
    query.delete('from');
    const listKind = Object.hasOwn(names, from) ? from : asset.kind;
    const returnToSearch = from === 'search';
    const returnHref = returnToSearch ? `#search?${query}` : listHash(listKind, query);
    const back = link(returnToSearch ? '← 返回搜索结果' : `← 返回${names[listKind]}`, returnHref, 'back');
    const heading = make('h1', '', asset.nameZh);
    heading.tabIndex = -1;
    const actions = make('div', 'catalog-actions');
    if (asset.kind === 'style') actions.append(link('查看原版交互', `https://www.stylekit.top/zh/styles/${asset.id}/showcase`));
    else if (asset.websiteUrl) actions.append(link('打开原站', asset.websiteUrl));
    if (asset.kind === 'style' && localExperiments[asset.id]) {
      const experiment = link('打开本地交互实验', `${assetRoot}experiments/${localExperiments[asset.id]}/index.html`);
      experiment.target = '_blank';
      experiment.rel = 'noopener';
      actions.append(experiment);
    }
    if (asset.kind === 'template' && asset.contentLevel === 'remote') {
      const download = link('下载模板 ZIP', `${assetRoot}downloads/${asset.id}.zip`);
      download.download = `${asset.id}.zip`;
      actions.append(download);
    }
    if (resourceTabs[asset.kind]) actions.append(link('在资源库预览', `resources/index.html?tab=${resourceTabs[asset.kind]}&asset=${encodeURIComponent(asset.id)}`));
    const repo = asset.sourceUrls?.find(url => url.startsWith('https://github.com/'));
    const source = repo?.replace('https://github.com/AnxForever/stylekit/blob/main/', stylekitSource) ||
      (asset.sourceRef && asset.contentLevel !== 'restricted' ? stylekitSource + asset.sourceRef : null);
    if (source) actions.append(link('GitHub 源码', source));
    if (asset.license?.url) actions.append(link(asset.license.name, asset.license.url));
    detail.append(back, heading, make('p', 'catalog-detail-description', asset.description), actions);
    const image = cover(asset);
    if (image) detail.append(image);
    if (asset.kind === 'style' && offlineShowcases.has(asset.id)) {
      const url = `${assetRoot}showcases/${asset.id}.html`;
      actions.prepend(button('站内整页预览', event => {
        const frame = make('iframe', 'catalog-showcase');
        frame.title = `${asset.nameZh}整页预览`;
        frame.setAttribute('sandbox', 'allow-same-origin allow-popups');
        frame.onload = () => window.revealLibraryView(frame);
        frame.src = url;
        if (image) image.replaceWith(frame);
        else actions.after(frame);
        event.currentTarget.replaceWith(link('独立打开本地预览', url));
      }));
    }
    if (asset.kind === 'style' && asset.swatches?.length) detail.append(swatches(asset.swatches));
    if (asset.kind === 'animation') {
      const frame = make('iframe', 'catalog-animation');
      frame.onload = syncPreview;
      frame.title = `${asset.nameZh}动效预览`;
      frame.src = `stylekit/animation.html?id=${asset.id}&theme=${document.documentElement.dataset.tone}`;
      detail.append(frame);
    }
    const target = make('div', 'catalog-data', '正在载入本地资料…');
    detail.append(target);
    heading.focus({ preventScroll: true });
    try {
      const payload = (await loadData(asset.file))?.[asset.id];
      if (version !== routeVersion) return;
      if (!payload) throw new Error('未找到资料');
      renderData(asset, payload, target);
    } catch {
      if (version === routeVersion) target.textContent = '本地资料读取失败。可通过上方入口查看原始来源。';
    }
  }

  function syncPreview() {
    const frame = detail.querySelector('.catalog-animation');
    frame?.contentWindow?.postMessage({
      type: 'stylekit-display', tone: document.documentElement.dataset.tone,
    }, location.protocol === 'file:' ? '*' : location.origin);
  }
  addEventListener('librarytone', syncPreview);

  function route() {
    const version = ++routeVersion;
    const [path, queryString] = location.hash.slice(1).split('?');
    const [section, requested, id] = path.split('/');
    const kind = section === 'library' && Object.hasOwn(names, requested) ? requested : 'style';
    const query = new URLSearchParams(queryString);
    const tabs = [...library.querySelectorAll('.catalog-section-nav a')];
    const current = tabs.find(tab => tab.hash === `#library/${kind}`) || tabs.find(tab => tab.hash === '#library/all');
    for (const item of tabs) {
      if (item === current) item.setAttribute('aria-current', 'page');
      else item.removeAttribute('aria-current');
    }
    const asset = section === 'library' ? lookup.get(`${kind}/${id}`) : undefined;
    document.title = `${asset?.nameZh || names[kind]} · StyleKit`;
    if (asset) showDetail(asset, version, query);
    else showList(kind, query);
    if (!asset && listPosition?.hash === location.hash) {
      const position = listPosition;
      window.scrollTo({ top: position.top, behavior: 'instant' });
      [...grid.querySelectorAll('[data-asset]')].find(item => item.dataset.asset === position.asset)?.focus({ preventScroll: true });
      listPosition = null;
    } else window.scrollTo(0, 0);
    window.revealLibraryView(asset ? detail : library);
  }

  reset.onclick = () => {
    history.replaceState(history.state, '', `#library/${state.kind}`);
    route();
    search.focus();
  };
  function updateSearch(event) {
    if (event.isComposing) return;
    renderCards(true);
    updateListUrl();
  }
  search.addEventListener('input', updateSearch);
  search.addEventListener('compositionend', updateSearch);
  sort.onchange = () => {
    renderCards(true);
    updateListUrl();
    window.revealLibraryView(grid);
  };
  more.onclick = () => {
    const previous = state.visible;
    state.visible += 24;
    renderCards(false, true);
    updateListUrl();
    grid.children[previous]?.querySelector('a').focus();
  };
  document.addEventListener('keydown', event => {
    if (!overview.hidden || event.isComposing) return;
    if (!library.hidden && document.activeElement === search && event.key === 'Escape') {
      search.value = '';
      renderCards(true);
      updateListUrl();
    }
    if (!library.hidden && !search.closest('.catalog-filters').hidden && event.key === '/' && !event.ctrlKey && !event.metaKey && !event.target.closest('input,textarea,select,[contenteditable]')) {
      event.preventDefault();
      search.focus();
    }
  });
  window.renderStyleKit = route;
  window.cancelStyleKitDetail = () => {
    routeVersion++;
    detail.replaceChildren();
    detail.hidden = library.hidden = true;
  };
})();
