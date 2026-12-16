(() => {
  const get = id => document.getElementById(id);
  const overview = get('library-overview');
  const form = overview.querySelector('form');
  const input = get('library-search');
  const shelves = get('library-shelves');
  const results = get('library-search-results');
  const count = get('library-search-count');
  const groups = get('library-search-groups');
  const status = get('catalog-status');
  const requests = new Map();
  const labels = {
    style: 'UI 风格', template: '页面模板', animation: '网页动效', palette: '配色方案',
    prompt: '设计提示词', 'component-pattern': '组件模式', archetype: '页面结构',
    recipe: '设计配方', typography: '字体配对', gradient: '渐变', shadow: '阴影', background: '背景纹理',
    spacing: '间距', 'layout-grid': '布局网格', 'design-principle': '设计原则',
    'visual-hierarchy': '视觉层次', 'type-scale': '字号比例', 'experience-pack': '体验包',
  };
  const resourceTabs = { typography: 'typography', gradient: 'gradients', shadow: 'shadows', background: 'backgrounds' };
  let revision = 0;
  const returnKey = 'design-library-return';
  let previousResult;
  try { previousResult = JSON.parse(sessionStorage.getItem(returnKey)); } catch {}
  const expanded = new Set();

  function load(src) {
    if (!requests.has(src)) {
      requests.set(src, new Promise((resolve, reject) => {
        const css = src.endsWith('.css');
        const resource = document.createElement(css ? 'link' : 'script');
        if (css) {
          resource.rel = 'stylesheet';
          resource.href = src;
        } else {
          resource.src = src;
        }
        resource.onload = resolve;
        resource.onerror = () => {
          requests.delete(src);
          resource.remove();
          reject(new Error(src));
        };
        if (css) document.querySelector('link[href="library-home.css"]').before(resource);
        else document.head.append(resource);
      }));
    }
    return requests.get(src);
  }

  function element(tag, value) {
    const node = document.createElement(tag);
    if (value) node.textContent = value;
    return node;
  }

  function showGroup(group, name, rows, target) {
    if (!rows.length) return;
    group.hidden = false;
    group.className = 'overview-result-group';
    const list = element('ul');
    const append = row => {
      const item = element('li');
      const link = element('a', row.title);
      link.href = row.url;
      link.append(element('span', row.label));
      item.append(link);
      list.append(item);
    };
    const open = !target && expanded.has(name);
    (open ? rows : rows.slice(0, 6)).forEach(append);
    group.append(element('h2', name), list);
    if (!open && rows.length > 6) {
      const more = element(target ? 'a' : 'button', `查看全部 ${rows.length} 项`);
      more.className = 'overview-result-more';
      if (target) more.href = target;
      else more.onclick = () => {
        expanded.add(name);
        rows.slice(6).forEach(append);
        more.remove();
        list.children[6].firstChild.focus();
      };
      group.append(more);
    }
  }

  function previews(matches, query) {
    const { glass, shaders, projects } = window.libraryPreviews;
    const from = new URLSearchParams({ from: 'search', q: query });
    const components = glass.filter(row => matches(['玻璃组件', 'Liquid Glass', ...row]))
      .map(([id, title]) => ({ title, label: '交互预览', url: `liquid-glass/index.html?${from}#${id}` }));
    const tools = shaders.filter(row => matches(['着色器 WebGL', ...row]))
      .map(([id, , title]) => ({ title, label: '着色器', url: `resources/index.html?tab=shaders&asset=${id}&${from}` }));
    for (const title of projects) {
      if (matches(['开源设计', title])) {
        tools.push({ title, label: '开源设计', url: `resources/index.html?tab=open-source-designs&asset=${encodeURIComponent(title)}&${from}` });
      }
    }
    return { components, tools };
  }

  function search(query, version) {
    const words = query.toLowerCase().split(/\s+/);
    function matches(values) {
      const text = values.flat().filter(Boolean).join(' ').toLowerCase();
      return words.every(word => text.includes(word));
    }
    const { components, tools } = previews(matches, query);
    const styles = [], resources = [], applications = [], failed = [];
    const from = new URLSearchParams({ q: query, from: 'search' });
    const origin = previousResult?.hash === location.hash ? previousResult : null;
    previousResult = null;
    try { sessionStorage.removeItem(returnKey); } catch {}
    expanded.clear();
    if (Array.isArray(origin?.expanded)) origin.expanded.forEach(name => expanded.add(name));
    // Each catalogue owns its section. A late response must not replace a focused result.
    const slots = Array.from({ length: 4 }, () => {
      const slot = element('section');
      slot.hidden = true;
      return slot;
    });
    groups.replaceChildren(...slots);
    count.textContent = '正在搜索素材…';
    showGroup(slots[3], '玻璃组件', components);
    let waiting = 2;
    function finish() {
      if (--waiting || version !== revision) return;
      const total = styles.length + resources.length + tools.length + applications.length + components.length;
      const message = total ? `找到 ${total.toLocaleString('zh-CN')} 项素材` : '没有符合条件的素材，试试更短的关键词。';
      count.textContent = failed.length && !total ? '' : message;
      if (failed.length) {
        const retry = element('button', '重试');
        retry.type = 'button';
        retry.onclick = route;
        count.append(` ${failed.join('、')} 目录未能加载。`, retry);
      }
      if (origin) {
        const link = [...groups.querySelectorAll('a')].find(row => row.href === origin.href);
        link?.focus({ preventScroll: true });
        if (link) window.scrollTo({ top: origin.scroll, behavior: 'instant' });
      }
    }
    load('stylekit/assets/public-catalog.js').then(() => {
      if (version !== revision) return;
      const { assets, scenarios } = window.STYLEKIT_PUBLIC_CATALOG;
      const names = new Map(scenarios);
      for (const item of assets) {
        const tab = resourceTabs[item.kind];
        const label = labels[item.kind] || '网页素材';
        if (!matches([item.id, item.name, item.nameZh, item.description, label, item.tags,
                      (item.scenarios || []).map(id => names.get(id)), tab ? '设计资源' : '网页设计'])) continue;
        if (tab) {
          resources.push({ title: item.nameZh, label, url: `resources/index.html?tab=${tab}&asset=${encodeURIComponent(item.id)}&${from}` });
        } else {
          styles.push({ title: item.nameZh, label, url: `#library/${item.kind}/${item.id}?${from}` });
        }
      }
    }).catch(() => failed.push('StyleKit')).finally(() => {
      if (version !== revision) return;
      showGroup(slots[0], '网页设计', styles);
      showGroup(slots[2], '设计资源', [...resources, ...tools]);
      finish();
    });

    load('stringers/data/catalog.js').then(() => {
      if (version !== revision) return;
      const catalog = window.STRINGERS_CATALOG;
      const labels = new Map(catalog.groups.map(group => [group.id, group.label]));
      for (const entry of catalog.entries) {
        const label = labels.get(entry.group);
        const facts = (entry.facts || []).flatMap(group => [group.title, ...group.rows.flatMap(row => [row.label, row.value])]);
        if (!matches(['应用设计', entry.id, entry.title, entry.description, entry.format, label, entry.tags, facts])) continue;
        const params = new URLSearchParams({ group: entry.group, q: query, asset: entry.id, from: 'search' });
        applications.push({ title: entry.title, label, url: `stringers/index.html#${params}` });
      }
    }).catch(() => failed.push('Stringers')).finally(() => {
      if (version !== revision) return;
      showGroup(slots[1], '应用设计', applications, `stringers/index.html#${from}`);
      finish();
    });
    window.revealLibraryView(results);
  }

  async function route() {
    const version = ++revision;
    const home = !location.hash || location.hash === '#overview' || location.hash.startsWith('#search?');
    const next = home ? 'home' : location.hash.startsWith('#library/template') ? 'template' : 'stylekit';
    for (const item of document.querySelectorAll('[data-library-nav]')) {
      if (item.dataset.libraryNav === next) item.setAttribute('aria-current', 'page');
      else item.removeAttribute('aria-current');
    }
    status.hidden = true;
    overview.hidden = !home;
    get('home').hidden = home;
    if (home) {
      window.cancelStyleKitDetail?.();
      const query = location.hash.startsWith('#search?')
        ? (new URLSearchParams(location.hash.slice(8)).get('q') || '').trim().slice(0, 160) : '';
      document.title = query ? `${query} · 搜索设计素材` : 'UI 风格模板库';
      input.value = query;
      results.hidden = !query;
      shelves.hidden = Boolean(query);
      window.scrollTo(0, 0);
      if (query) search(query, version);
      else if (version > 1) window.revealLibraryView(shelves);
      return;
    }

    if (!window.renderStyleKit) {
      status.hidden = false;
      status.textContent = '正在读取网页设计目录…';
      get('home').hidden = true;
      try {
        await Promise.all([load('stylekit/catalog.css'), load('stylekit/assets/public-catalog.js'), load('stylekit/assets/offline-showcases.js')]);
        await load('stylekit/catalog.js');
      } catch {
        if (version === revision) {
          status.textContent = '网页设计目录暂时无法加载。';
          const retry = element('button', '重新加载');
          retry.onclick = route;
          status.append(retry);
        }
        return;
      }
    }
    if (version !== revision) return;
    status.hidden = true;
    get('home').hidden = false;
    window.renderStyleKit();
  }

  const directory = get('directory');
  const categories = get('categories');
  function openDirectory(open) {
    categories.hidden = !open;
    directory.setAttribute('aria-expanded', open);
  }
  directory.onclick = () => openDirectory(categories.hidden);
  const more = get('browse-more');
  const destinations = {
    featured: ['all', '全部网页素材'], style: ['style', '全部网页风格'],
    template: ['template', '全部页面模板'], palette: ['palette', '全部配色方案'],
  };
  for (const filter of get('filters').children) {
    filter.onclick = () => {
      const kind = filter.dataset.filter;
      openDirectory(false);
      for (const option of get('filters').children) option.setAttribute('aria-pressed', option === filter);
      for (const card of get('gallery').children) {
        card.hidden = kind === 'featured' ? card.dataset.kind === 'palette' : card.dataset.kind !== kind;
      }
      const [path, label] = destinations[kind];
      more.href = '#library/' + path;
      more.textContent = '浏览' + label;
    };
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    const query = input.value.trim();
    const hash = query ? `#search?${new URLSearchParams({ q: query })}` : '#overview';
    if (location.hash === hash) route();
    else location.hash = hash;
  });
  function clear() {
    input.value = '';
    location.hash = 'overview';
    input.focus();
  }
  get('library-search-clear').addEventListener('click', clear);
  input.addEventListener('search', () => { if (!input.value) clear(); });
  groups.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    previousResult = { href: link.href, hash: location.hash, scroll: scrollY, expanded: [...expanded] };
    try { sessionStorage.setItem(returnKey, JSON.stringify(previousResult)); } catch {}
  });
  document.addEventListener('keydown', event => {
    if (overview.hidden || event.isComposing) return;
    if (event.key === 'Escape' && document.activeElement === input) clear();
    if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey &&
        !event.target.closest('input,textarea,select,[contenteditable]')) {
      event.preventDefault();
      input.focus();
      input.select();
    }
  });
  addEventListener('hashchange', route);
  route();
})();
