(function initialize(complete = false) {
  const get = id => document.getElementById(id);

  // Deferred scripts run in document order. Deep links need the complete catalogue.
  const preview = !complete && !window.STRINGERS_CATALOG;
  if (preview) {
    document.addEventListener('DOMContentLoaded', () => initialize(true), { once: true });
    if (location.hash || location.search || !window.STRINGERS_FIRST_PAGE) return;
  }
  const data = preview ? window.STRINGERS_FIRST_PAGE : window.STRINGERS_CATALOG;
  if (!data?.groups?.length || !Array.isArray(data.entries)) {
    get('stringers-layout').hidden = true;
    get('stringers-missing').hidden = false;
    get('stringers-missing').textContent = '素材目录加载失败，可以刷新页面或打开 Stringers 原站。';
    return;
  }

  const pageSize = 24;
  const counts = new Intl.NumberFormat('zh-CN');
  const groups = data.groups;
  const entries = data.entries;
  const groupsById = new Map(groups.map(group => [group.id, group]));
  const entriesById = new Map(entries.map(item => [item.id, item]));
  const groupEntries = new Map(groups.map(group => [group.id, []]));
  for (const item of entries) groupEntries.get(item.group)?.push(item);
  const orderedEntries = [];
  const columns = [...groupEntries.values()];
  const rowCount = Math.max(...columns.map(items => items.length));
  for (let index = 0; index < rowCount; index += 1) {
    for (const items of columns) if (items[index]) orderedEntries.push(items[index]);
  }

  const searchIndex = new Map();
  function searchText(entry) {
    if (searchIndex.has(entry.id)) return searchIndex.get(entry.id);
    const facts = (entry.facts || []).flatMap(group => [
      group.title, ...group.rows.flatMap(row => [row.label, row.value]),
    ]);
    const terms = ['应用设计', entry.id, entry.title, entry.description, entry.format, ...(entry.tags || []),
      groupsById.get(entry.group)?.label, ...facts];
    const text = terms.join(' ').toLocaleLowerCase('zh-CN');
    searchIndex.set(entry.id, text);
    return text;
  }
  const catalog = get('stringers-catalog');
  const detail = get('stringers-detail');
  const nav = get('stringers-groups');
  const grid = get('stringers-grid');
  const input = get('stringers-search');
  const availability = get('stringers-availability');
  const clear = get('stringers-clear');
  const more = get('stringers-more');
  const feedback = get('stringers-feedback');
  const copyTimeouts = new WeakMap();
  const localArchive = location.protocol === 'file:' || ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
  let archivedFiles = new Set();
  let archiveManifest;
  let activeReader;
  let activeUpstream;
  let closeMedia;

  function element(tag, classes, content) {
    const node = document.createElement(tag);
    if (classes) node.className = classes;
    if (content != null) node.textContent = content;
    return node;
  }

  function link(label, href, classes, external = false) {
    const node = element('a', classes, label);
    node.href = href;
    if (external) {
      node.target = '_blank';
      node.rel = 'noopener noreferrer';
    }
    return node;
  }

  function action(label, behavior) {
    const button = element('button', 'stringers-action', label);
    button.type = 'button';
    button.addEventListener('click', behavior);
    return button;
  }

  function sourceUrl(value) {
    try {
      const url = new URL(value);
      return url.protocol === 'https:' ? url.href : null;
    } catch {
      return null;
    }
  }

  const mediaPaths = {
    image: /^\/styles\/refs\/[a-z0-9_-]+\.jpg$/,
    video: /^\/motion\/videos\/(swiftui|expo)\/[a-z0-9_-]+\.mp4$/,
    embed: /^\/motion\/play\/[a-z0-9_-]+\.html$/,
  };

  function canShowMedia(item) {
    const url = sourceUrl(item.url);
    if (!url || !(item.scope === 'public' || (item.scope === 'local' && localArchive))) return false;
    const source = new URL(url);
    return source.origin === 'https://stringers.io' && mediaPaths[item.kind]?.test(source.pathname);
  }

  function archivePath(value) {
    return typeof value === 'string' && /^data\/local-source\/[a-z\d/_.-]+$/i.test(value)
      && !value.split('/').some(part => !part || part === '.' || part === '..');
  }

  function loadArchiveScript(url, signal) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      const clear = () => {
        signal?.removeEventListener('abort', cancel);
        script.remove();
      };
      const cancel = () => {
        clear();
        reject(signal.reason);
      };
      if (signal?.aborted) {
        cancel();
        return;
      }
      script.addEventListener('load', () => { clear(); resolve(); }, { once: true });
      script.addEventListener('error', () => { clear(); reject(new Error('本地文件不可用')); }, { once: true });
      signal?.addEventListener('abort', cancel, { once: true });
      script.src = url;
      document.head.append(script);
    });
  }

  function getArchiveManifest() {
    if (!localArchive) return Promise.resolve(new Set());
    if (!archiveManifest) {
      archiveManifest = loadArchiveScript('data/local-source/manifest.js')
        .then(() => new Set(window.STRINGERS_ARCHIVED_FILES || []))
        .catch(() => new Set());
    }
    return archiveManifest;
  }

  async function readArchive(file, signal) {
    if (location.protocol === 'file:') {
      const scriptUrl = `${file.archiveUrl}.js`;
      if (file.archiveScript && file.archiveScript !== scriptUrl) throw new Error('本地文件路径无效');
      if (typeof window.STRINGERS_ARCHIVED_SOURCES?.[file.archiveUrl] !== 'string') {
        await loadArchiveScript(scriptUrl, signal);
      }
      return window.STRINGERS_ARCHIVED_SOURCES?.[file.archiveUrl];
    }
    const response = await fetch(file.archiveUrl, { signal });
    if (!response.ok || response.headers.get('content-type')?.includes('text/html')) throw new Error('本地文件不可用');
    return response.text();
  }

  function downloadText(text, filename) {
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
    const anchor = link('', url);
    anchor.download = filename;
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function hasArchivedSource(entry) {
    return entry.upstreamFiles?.some(file => archivedFiles.has(file.archiveUrl));
  }

  function accessLabel(entry) {
    if (hasArchivedSource(entry)) return '本机有原版';
    return entry.kind === 'local' ? '可公开下载' : '原站参考';
  }

  function palette(entry) {
    return (entry.palette || []).filter(color => /^#[0-9a-f]{6}$/i.test(color));
  }

  function readRoute() {
    const params = new URLSearchParams(location.hash.slice(1) || location.search);
    const group = params.get('group');
    const kind = params.get('availability');
    const shown = Number(params.get('shown'));
    const asset = params.get('asset');
    return {
      group: groupsById.has(group) ? group : 'all',
      origin: params.get('from') === 'search' ? (params.get('origin') || params.get('q'))?.slice(0, 160) : null,
      q: params.get('q')?.slice(0, 160) || '',
      availability: ['local', 'reference'].includes(kind) || (kind === 'archived' && archivedFiles.size) ? kind : 'all',
      shown: Math.min(Math.max(Number.isInteger(shown) ? shown : pageSize, pageSize), entries.length || pageSize),
      asset,
    };
  }

  function routeUrl({ group, q, availability: kind, shown, asset, origin }) {
    const params = new URLSearchParams({ group });
    if (q) params.set('q', q);
    if (kind !== 'all') params.set('availability', kind);
    if (shown > pageSize) params.set('shown', shown);
    if (asset) params.set('asset', asset);
    if (origin) {
      params.set('from', 'search');
      if (origin !== q) params.set('origin', origin);
    }
    return `#${params}`;
  }

  function routeLink(label, route, classes) {
    const node = link(label, routeUrl(route), classes);
    node.dataset.route = '';
    return node;
  }

  const artIcons = {
    brands: 'M7 4h10l3 3v14H4V4h3m10 0v4h3M8 12h8m-8 4h8',
    motion: 'M2 14c4 0 4-6 8-6s4 6 8 6 4-6 6-6',
    flows: 'M3 5h8v6H3zm10 8h8v6h-8zM7 11v5h6',
    ads: 'M4 5h16v14H4zm6 4v6l5-3z',
    aso: 'M6 3h12v18H6zm3 4h6m-6 4h6m-6 4h3',
    tools: 'M9 4h6v4h5v4h-5v8H9v-8H4V8h5z',
  };

  function cardArt(entry) {
    const art = element('div', 'stringers-card-art');
    art.setAttribute('aria-hidden', 'true');
    const colors = palette(entry);
    if (entry.imageUrl) {
      const image = element('img');
      image.alt = '';
      image.src = entry.imageUrl;
      image.loading = 'lazy';
      art.append(image);
    } else if (colors.length) {
      const swatches = element('div', 'stringers-colors');
      for (const color of colors.slice(0, 7)) {
        const swatch = element('span');
        swatch.style.backgroundColor = color;
        swatches.append(swatch);
      }
      art.append(swatches);
    } else {
      const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      const path = document.createElementNS(icon.namespaceURI, 'path');
      icon.setAttribute('viewBox', '-1 -1 26 26');
      icon.setAttribute('fill', 'none');
      icon.setAttribute('stroke', 'currentColor');
      icon.setAttribute('stroke-width', '1.25');
      icon.setAttribute('stroke-linejoin', 'round');
      path.setAttribute('d', artIcons[entry.group] || artIcons.brands);
      icon.append(path);
      art.append(icon);
    }
    return art;
  }

  function makeCard(entry, route) {
    const card = routeLink('', { ...route, asset: entry.id }, 'stringers-card');
    card.dataset.asset = entry.id;
    const title = element('h3', 'stringers-card-title', entry.title);
    const info = element('div', 'stringers-card-meta');
    const groupLabel = groupsById.get(entry.group)?.label;
    info.append(element('span', '', groupLabel), element('span', '', accessLabel(entry)));
    if (['all', 'styles', 'brands'].includes(route.group)) card.append(cardArt(entry));
    card.append(title);
    if (entry.description) card.append(element('p', '', entry.description));
    card.append(info);
    return card;
  }

  function results(route) {
    const pool = route.group === 'all' ? orderedEntries : (groupEntries.get(route.group) || []);
    const words = route.q.toLocaleLowerCase('zh-CN').trim().split(/\s+/u).filter(Boolean);
    const matchesSource = {
      all: () => true,
      local: entry => entry.kind === 'local',
      reference: entry => entry.kind === 'reference' && !hasArchivedSource(entry),
      archived: hasArchivedSource,
    };
    return pool.filter(entry => matchesSource[route.availability](entry)
      && words.every(word => searchText(entry).includes(word)));
  }

  function drawList(route, animate = true, append = false) {
    if (activeReader) activeReader.abort();
    if (activeUpstream) activeUpstream.abort();
    closeMedia?.();
    detail.replaceChildren();
    detail.hidden = true;
    catalog.hidden = false;
    document.title = 'Stringers 素材 · UI 风格模板库';
    input.value = route.q;
    availability.value = route.availability;
    const group = groupsById.get(route.group);
    for (const anchor of nav.querySelectorAll('[data-group]')) {
      const id = anchor.dataset.group;
      anchor.href = routeUrl({ ...route, group: id, asset: null, shown: pageSize });
      anchor.toggleAttribute('aria-current', id === route.group);
      if (id === route.group) anchor.setAttribute('aria-current', 'page');
    }
    get('stringers-group-title').textContent = group?.label || '全部素材';
    const desc = get('stringers-group-description');
    desc.hidden = !group?.description && !group?.sourceUrl;
    desc.replaceChildren();
    if (group?.description) desc.append(group.description);
    if (group?.sourceUrl) {
      if (group.description) desc.append('　');
      desc.append(link('原站目录 ↗', group.sourceUrl, '', true));
    }
    const match = results(route);
    grid.classList.toggle('stringers-grid-compact', !['all', 'styles', 'brands'].includes(route.group));
    const count = counts.format(match.length);
    get('stringers-result-count').textContent = match.length > route.shown
      ? `显示 ${counts.format(route.shown)} / ${count} 项`
      : `${count} 项素材`;
    more.hidden = match.length <= route.shown;
    clear.hidden = !route.q && route.availability === 'all';
    if (!match.length) {
      grid.replaceChildren(element('p', 'stringers-empty', route.q || route.availability !== 'all'
        ? '当前分类没有符合条件的素材。试试更短的关键词，或切换到全部素材。'
        : '这一分类提供原站目录入口。'));
    } else if (append) {
      const start = grid.childElementCount;
      for (const card of grid.children) {
        card.href = routeUrl({ ...route, asset: card.dataset.asset });
      }
      grid.append(...match.slice(start, route.shown).map(entry => makeCard(entry, route)));
    } else {
      grid.replaceChildren(...match.slice(0, route.shown).map(entry => makeCard(entry, route)));
    }
    if (animate) window.revealLibraryView?.(grid);
    return match;
  }

  function createSection(label) {
    const section = element('section', 'stringers-section');
    const heading = element('div', 'stringers-section-head');
    heading.append(element('h2', '', label));
    section.append(heading);
    return [section, heading];
  }

  async function copyText(value, button, label) {
    let copied = false;
    try {
      await navigator.clipboard.writeText(value);
      copied = true;
    } catch {
      const field = element('textarea', 'sr-only');
      field.value = value;
      document.body.append(field);
      field.select();
      try { copied = document.execCommand('copy'); } catch { /* Report failure below. */ }
      field.remove();
      button.focus({ preventScroll: true });
    }
    clearTimeout(copyTimeouts.get(button));
    if (!button.dataset.originalText) button.dataset.originalText = label.textContent;
    label.textContent = copied ? '已复制' : '复制失败';
    feedback.textContent = label.textContent;
    button.removeAttribute('data-feedback');
    requestAnimationFrame(() => button.setAttribute('data-feedback', ''));
    copyTimeouts.set(button, setTimeout(() => {
      label.textContent = button.dataset.originalText;
      button.removeAttribute('data-feedback');
    }, 1500));
  }

  function copyButton(label, getText) {
    const button = element('button', 'stringers-action');
    const text = element('span', 'stringers-copy-label', label);
    button.type = 'button';
    button.append(text);
    button.addEventListener('click', () => copyText(getText(), button, text));
    return button;
  }

  function paletteSection(colors) {
    const [section, heading] = createSection('配色');
    heading.append(copyButton('复制色值', () => colors.join(', ')));
    const list = element('ul', 'stringers-palette');
    for (const color of colors) {
      const item = element('li');
      const button = copyButton(color, () => color);
      button.setAttribute('aria-label', `复制 ${color}`);
      const swatch = element('span', 'stringers-palette-swatch');
      swatch.style.backgroundColor = color;
      swatch.setAttribute('aria-hidden', 'true');
      button.prepend(swatch);
      item.append(button);
      list.append(item);
    }
    section.append(list);
    return section;
  }

  function factsSection(facts) {
    const [section, heading] = createSection('素材信息');
    heading.firstElementChild.id = 'stringers-facts-title';
    section.setAttribute('aria-labelledby', 'stringers-facts-title');
    heading.append(copyButton('复制素材信息', () => facts.map(group => [
      group.title, ...group.rows.map(row => `- ${row.label} ${row.value}`),
    ].join('\n')).join('\n\n')));
    const groups = element('div', 'stringers-facts');
    for (const group of facts) {
      const panel = element('div', 'stringers-facts-group');
      const list = element('dl');
      for (const row of group.rows) {
        const item = element('div', 'stringers-fact');
        item.append(element('dt', '', row.label), element('dd', '', row.value));
        list.append(item);
      }
      panel.append(element('h3', '', group.title), list);
      groups.append(panel);
    }
    section.append(groups);
    return section;
  }

  function previewHref(href, route) {
    const url = new URL(href, location.href);
    if (url.origin !== location.origin || /^(https?:)?\/\//.test(href)) return href;
    url.searchParams.set('return', routeUrl(route));
    return url.href;
  }

  function documentSection(entry) {
    const [section, heading] = createSection(entry.group === 'styles' && entry.upstreamFiles?.length ? '本站应用说明' : '文件内容');
    const content = element('pre', 'stringers-code', '正在读取文件…');
    const copy = copyButton('复制原文', () => content.textContent);
    copy.hidden = true;
    heading.append(copy);
    section.append(content);
    if (entry.body) {
      content.textContent = entry.body;
      copy.hidden = false;
    } else if (location.protocol === 'file:') {
      content.className = 'stringers-empty';
      content.textContent = '打开本地文件，或下载后在编辑器中查看。';
    } else {
      activeReader = new AbortController();
      fetch(entry.fileUrl, { signal: activeReader.signal }).then(response => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.text();
      }).then(text => {
        content.textContent = text;
        copy.hidden = false;
      }).catch(error => {
        if (error.name === 'AbortError') return;
        content.className = 'stringers-empty';
        content.textContent = '文件读取失败，请使用上方的文件链接。';
      });
    }
    return section;
  }

  function upstreamSection(entry, files) {
    const title = entry.group === 'styles' ? '原版风格规范' : entry.group === 'motion' ? '原版动效源码' : '原站文件';
    const [section, heading] = createSection(title);
    const controls = element('div', 'stringers-inline-actions');
    const status = element('p', 'stringers-source-status', '本地原版载入后可在这里阅读、复制和下载。');
    status.setAttribute('role', 'status');
    const body = element('div');
    const source = link('打开原站文件 ↗', files[0].url, 'stringers-action', true);
    let index = 0;
    let open;
    let reader;

    function close() {
      reader?.abort();
      body.replaceChildren();
    }

    async function switchFile() {
      close();
      const file = files[index];
      source.href = file.url;
      source.textContent = file.label.startsWith('原站 ') ? `${file.label} ↗` : `${file.label} · 原站 ↗`;
      status.textContent = localArchive ? '正在检查本地原版…' : '源文件可在原站阅读。';
      open.hidden = true;
      const archived = archivePath(file.archiveUrl) && (await getArchiveManifest()).has(file.archiveUrl);
      if (!section.isConnected || files[index] !== file) return;
      open.hidden = !archived;
      status.textContent = archived ? '原文件已保存到本机素材库。' : '源文件可在原站阅读。';
      if (file.use) status.append(' ', file.use);
    }

    open = action('阅读本地原版', async () => {
      close();
      const file = files[index];
      const controller = new AbortController();
      reader = activeUpstream = controller;
      const { signal } = controller;
      status.textContent = `正在载入${file.label}…`;
      try {
        const text = await readArchive(file, signal);
        if (signal.aborted) return;
        if (typeof text !== 'string' || !text.trim()) throw new Error('文件内容为空');
        const code = element('pre', 'stringers-upstream-code', text);
        code.tabIndex = 0;
        code.setAttribute('aria-label', file.label);
        const copy = copyButton('复制本地原版', () => text);
        const filename = new URL(file.url).pathname.split('/').pop() || file.archiveUrl.split('/').pop();
        const download = action('下载本地原版', () => downloadText(text, filename));
        const actions = element('div', 'stringers-inline-actions');
        actions.append(copy, download);
        body.replaceChildren(actions, code);
        status.textContent = `已读取${file.label}。`;
        if (file.use) status.append(' ', file.use);
        window.revealLibraryView?.(body);
      } catch {
        if (!signal.aborted) status.textContent = '本地原版读取失败，可打开原站文件。';
      }
    });
    open.classList.add('stringers-action-primary');
    open.hidden = true;
    if (files.length > 1) {
      const label = element('label', 'stringers-source-select');
      const name = element('span', '', entry.group === 'motion' ? '技术栈' : '文件');
      const select = element('select');
      for (const [key, file] of files.entries()) select.add(new Option(file.label, key));
      select.addEventListener('change', () => {
        index = Number(select.value);
        switchFile();
      });
      label.append(name, select);
      controls.append(label);
    }
    controls.append(open, source);
    heading.append(controls);
    section.append(status, body);
    queueMicrotask(switchFile);
    return section;
  }

  function mediaSection(media, title) {
    const label = media[0].kind === 'image' ? '风格参考图' : '动效预览';
    const [section, heading] = createSection(label);
    section.classList.add('stringers-media');
    section.setAttribute('aria-label', label);
    const controls = element('div', 'stringers-media-controls stringers-inline-actions');
    const viewport = element('div', 'stringers-media-viewport');
    const status = element('p', 'stringers-media-caption');
    status.setAttribute('role', 'status');
    const external = link('', media[0].url, 'stringers-media-link', true);
    const buttonLabels = { image: '查看参考图', embed: '加载交互演示', video: '播放录屏' };
    const externalLabels = { image: '在原站查看参考图 ↗', embed: '打开原站演示 ↗', video: '在原站播放录屏 ↗' };
    let index = 0;

    function close() {
      const view = viewport.firstElementChild;
      viewport.replaceChildren();
      if (view instanceof HTMLVideoElement) {
        view.pause();
        view.removeAttribute('src');
        view.load();
      }
      viewport.hidden = true;
      preview.textContent = buttonLabels[media[index].kind];
      preview.setAttribute('aria-expanded', 'false');
      external.href = media[index].url;
      external.textContent = externalLabels[media[index].kind];
      status.textContent = media[index].attribution || '画面来自 Stringers。';
      if (closeMedia === close) closeMedia = undefined;
    }

    function openPreview() {
      if (!viewport.hidden) {
        close();
        return;
      }
      const item = media[index];
      const label = item.label || title;
      let view;
      if (item.kind === 'image') {
        view = element('img');
        view.alt = label;
        view.decoding = 'async';
        view.loading = 'lazy';
        view.referrerPolicy = 'no-referrer';
      } else if (item.kind === 'video') {
        view = element('video');
        view.controls = true;
        view.playsInline = true;
        view.preload = 'metadata';
        view.setAttribute('aria-label', label);
      } else {
        view = element('iframe');
        view.title = label;
        view.setAttribute('sandbox', 'allow-scripts');
        view.referrerPolicy = 'no-referrer';
      }
      view.addEventListener('error', () => {
        if (view.isConnected) {
          close();
          status.textContent = '预览加载失败，可以打开原站查看。';
        }
      }, { once: true });
      viewport.hidden = false;
      viewport.dataset.kind = item.kind;
      const aspect = Number(item.aspect);
      const aspectRatio = Number.isFinite(aspect) && aspect > 0 ? String(aspect) : '';
      viewport.style.setProperty('--media-aspect', aspectRatio);
      viewport.replaceChildren(view);
      view.src = item.url;
      preview.textContent = '关闭预览';
      preview.setAttribute('aria-expanded', 'true');
      closeMedia = close;
      window.revealLibraryView?.(viewport);
      if (item.kind === 'video') {
        view.play().catch(() => {
          if (view.isConnected && !view.error) status.textContent = '点播放器的播放键开始播放。';
        });
      }
    }
    const preview = action('', openPreview);
    viewport.id = 'stringers-media-viewport';
    preview.setAttribute('aria-controls', viewport.id);
    preview.classList.add('stringers-action-primary');
    if (media.length > 1) {
      const label = element('label', 'stringers-source-select');
      const select = element('select');
      for (const [key, item] of media.entries()) select.add(new Option(item.label || `预览 ${key + 1}`, key));
      select.addEventListener('change', () => {
        index = Number(select.value);
        close();
      });
      label.append(element('span', 'sr-only', '预览方式'), select);
      controls.append(label);
    }
    controls.append(preview, external);
    heading.append(controls);
    section.append(viewport, status);
    close();
    if (media[0].kind === 'image') queueMicrotask(() => {
      if (section.isConnected) openPreview();
    });
    return section;
  }

  function drawDetail(route) {
    if (activeReader) activeReader.abort();
    if (activeUpstream) activeUpstream.abort();
    closeMedia?.();
    const entry = entriesById.get(route.asset);
    const group = groupsById.get(entry?.group || route.group);
    const listRoute = { ...route, asset: null };
    const path = element('nav', 'stringers-detail-nav');
    path.setAttribute('aria-label', '素材详情导航');
    const back = routeLink('← 返回素材列表', listRoute, 'stringers-action');
    back.dataset.back = '';
    path.append(back, element('p', '', `Stringers / ${group?.label || '素材详情'}`));
    catalog.hidden = true;
    detail.hidden = false;
    detail.replaceChildren(path);
    const title = element('h1', '', entry?.title || '未找到这项素材');
    title.tabIndex = -1;

    if (!entry) {
      detail.append(title, element('p', 'stringers-detail-note', '返回素材列表后可以按名称重新搜索。'));
      title.focus({ preventScroll: true });
      return;
    }

    const isLocal = entry.kind === 'local';
    const info = [accessLabel(entry), entry.format, entry.license].filter(Boolean);
    detail.append(element('p', 'stringers-detail-meta', info.join(' · ')), title);
    if (entry.description) detail.append(element('p', 'stringers-detail-description', entry.description));
    const media = (entry.media || []).filter(canShowMedia);
    const mediaUrls = new Set(media.map(item => sourceUrl(item.url)));
    const actions = element('div', 'stringers-detail-actions');
    if (entry.previewUrl && !mediaUrls.has(sourceUrl(entry.previewUrl))) {
      const external = /^(https?:)?\/\//.test(entry.previewUrl);
      const label = external ? '打开原站演示 ↗' : '预览风格';
      actions.append(link(label, previewHref(entry.previewUrl, route), 'stringers-action stringers-action-primary', external));
    }
    if (entry.fileUrl && isLocal) {
      actions.append(link('打开文件 ↗', entry.fileUrl, `stringers-action${entry.previewUrl ? '' : ' stringers-action-primary'}`, true));
      const download = link('下载文件', entry.fileUrl, 'stringers-action', location.protocol === 'file:');
      download.download = entry.downloadName || '';
      actions.append(download);
    }
    if (entry.sourceUrl && entry.sourceUrl !== entry.previewUrl) {
      actions.append(link('查看原站 ↗', entry.sourceUrl, `stringers-action${isLocal || entry.previewUrl ? '' : ' stringers-action-primary'}`, true));
    }
    if (actions.childElementCount) detail.append(actions);
    const upstream = (entry.upstreamFiles || []).filter(file => sourceUrl(file.url));
    if (!isLocal && !upstream.length && !media.length && !entry.facts?.length) {
      detail.append(element('p', 'stringers-detail-note', '示例画面和文件可在原站查看。'));
    }

    if (media.length) detail.append(mediaSection(media, entry.title));
    const colors = palette(entry);
    if (colors.length) detail.append(paletteSection(colors));
    if (entry.facts?.length) detail.append(factsSection(entry.facts));
    if (upstream.length) detail.append(upstreamSection(entry, upstream));
    if (entry.imageUrl) {
      const [section] = createSection('素材预览');
      const image = element('img', 'stringers-detail-art');
      image.src = entry.imageUrl;
      image.alt = `${entry.title} 预览`;
      section.append(image);
      detail.append(section);
    }
    if (isLocal && (entry.body || entry.format === 'Python' || /\.(?:md|txt|json|css|swift|tsx?|jsx?|py)$/i.test(entry.fileUrl || ''))) {
      detail.append(documentSection(entry));
    }
    const upstreamUrls = new Set(upstream.map(file => sourceUrl(file.url)));
    const related = (entry.files || []).filter(file => {
      const url = sourceUrl(file.url);
      return !upstreamUrls.has(url) && !mediaUrls.has(url);
    });
    if (related.length) {
      const [section] = createSection('源码和相关入口');
      const files = element('div', 'stringers-detail-actions');
      for (const file of related) files.append(link(`${file.label} ↗`, file.url, 'stringers-action', true));
      section.append(files);
      detail.append(section);
    }
    document.title = `${entry.title} · Stringers 素材库`;
    title.focus({ preventScroll: true });
    window.revealLibraryView?.(detail);
  }

  function render({ scroll = false, restore = false } = {}) {
    const route = readRoute();
    if (route.asset) drawDetail(route);
    else drawList(route);
    if (scroll) window.scrollTo(0, 0);
    if (restore && !route.asset && history.state?.stringersOrigin) {
      const { asset, scrollY } = history.state.stringersOrigin;
      grid.querySelector(`[data-asset="${CSS.escape(asset)}"]`)?.focus({ preventScroll: true });
      window.scrollTo(0, scrollY);
    }
  }

  const initialRoute = readRoute();
  const totalCount = preview ? groups.reduce((n, group) => n + group.count, 0) : entries.length;
  const localCount = preview ? data.localCount : entries.filter(entry => entry.kind === 'local').length;
  const totals = get('stringers-totals');
  function addTotal(label, value) {
    const stat = element('div');
    stat.append(element('dt', '', label), element('dd', '', counts.format(value)));
    totals.append(stat);
  }
  totals.replaceChildren();
  nav.querySelectorAll('[data-group]').forEach(link => link.remove());
  addTotal('索引素材', totalCount);
  addTotal('可公开下载', localCount);
  for (const group of [{ id: 'all', label: '全部素材' }, ...groups]) {
    const anchor = routeLink('', { ...initialRoute, group: group.id, asset: null }, 'stringers-group');
    anchor.dataset.group = group.id;
    const count = group.id === 'all' ? totalCount : group.count;
    anchor.append(element('span', '', group.label), element('span', 'stringers-group-count', counts.format(count)));
    nav.append(anchor);
  }

  input.disabled = availability.disabled = preview;
  if (preview) {
    drawList(initialRoute, false);
    get('stringers-result-count').textContent = '正在读取完整目录…';
    get('stringers-missing').hidden = true;
    get('stringers-layout').hidden = false;
    return;
  }

  const source = data.source || {};
  if (source.repo) get('stringers-source').href = source.repo;
  if (source.licenseUrl) get('stringers-license').href = source.licenseUrl;
  if (source.revision) get('stringers-revision').textContent = `索引版本 ${source.revision.slice(0, 10)}`;
  if (source.bundle) {
    const pack = get('stringers-bundle');
    pack.href = source.bundle;
    pack.hidden = false;
  }

  window.history.scrollRestoration = 'manual';
  getArchiveManifest().then(files => {
    archivedFiles = files;
    if (files.size) {
      addTotal('本机原版文件', files.size);
      availability.querySelector('[value="archived"]').hidden = false;
    }
    get('stringers-missing').hidden = true;
    get('stringers-layout').hidden = false;
    render({ scroll: Boolean(readRoute().asset) });
  });

  function updateFilters(change, push = false) {
    const url = routeUrl({ ...readRoute(), ...change, shown: pageSize, asset: null });
    if (push) history.pushState(null, '', url);
    else history.replaceState(null, '', url);
    drawList(readRoute(), !Object.hasOwn(change, 'q'));
  }

  input.maxLength = 160;
  input.addEventListener('input', event => {
    if (!event.isComposing) updateFilters({ q: input.value });
  });
  input.addEventListener('compositionend', () => updateFilters({ q: input.value }));
  availability.addEventListener('change', () => updateFilters({ availability: availability.value }, true));
  clear.addEventListener('click', () => {
    updateFilters({ q: '', availability: 'all' });
    input.focus();
  });
  more.addEventListener('click', () => {
    const route = readRoute();
    history.replaceState(null, '', routeUrl({ ...route, shown: route.shown + pageSize }));
    drawList(readRoute(), false, true);
    grid.children[route.shown]?.focus({ preventScroll: true });
  });
  document.addEventListener('keydown', event => {
    if (event.key !== '/' || event.isComposing || event.ctrlKey || event.altKey || event.metaKey || catalog.hidden
      || event.target.matches?.('input, textarea, [contenteditable]')) return;
    event.preventDefault();
    input.focus();
  });
  document.addEventListener('click', event => {
    const anchor = event.target.closest('[data-route]');
    if (!anchor || event.defaultPrevented || event.button !== 0 || event.metaKey || event.altKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    if (anchor.hasAttribute('data-back') && history.state?.stringersDetail) {
      history.back();
      return;
    }
    const asset = anchor.dataset.asset;
    if (asset) history.replaceState({ stringersOrigin: { asset, scrollY } }, '', location.href);
    history.pushState(asset ? { stringersDetail: true } : null, '', anchor.hash);
    render({ scroll: Boolean(asset) || anchor.hasAttribute('data-back') });
    if (anchor.hasAttribute('data-group') &&
        document.querySelector('.stringers-controls').getBoundingClientRect().top < document.querySelector('.library-top').offsetHeight) {
      document.querySelector('.stringers-layout').scrollIntoView({ block: 'start' });
    }
    if (anchor.hasAttribute('data-back')) input.focus({ preventScroll: true });
  });
  addEventListener('popstate', () => render({ scroll: Boolean(readRoute().asset), restore: true }));
})();
