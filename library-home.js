(() => {
  const overview = document.getElementById('library-overview');
  const form = overview.querySelector('form');
  const input = document.getElementById('library-search');
  const shelves = document.getElementById('library-shelves');
  const results = document.getElementById('library-search-results');
  const count = document.getElementById('library-search-count');
  const groups = document.getElementById('library-search-groups');
  const stringersLinks = document.getElementById('stringers-shelf-links');
  const stylekitLabels = {
    style: 'UI 风格', template: '页面模板', animation: '动效', palette: '配色',
    prompt: '提示词', 'component-pattern': '组件模式', archetype: '页面结构',
  };
  let stringersCatalog;
  let revision = 0;

  function element(tag, value) {
    const node = document.createElement(tag);
    if (value) node.textContent = value;
    return node;
  }

  function anchor(label, href) {
    const item = element('a', label);
    item.href = href;
    return item;
  }

  function stringersRoute(params) {
    return `stringers/index.html#${new URLSearchParams(params)}`;
  }

  function loadStringers() {
    return stringersCatalog ??= new Promise(resolve => {
      const script = element('script');
      script.src = 'stringers/data/catalog.js';
      script.onload = () => resolve(window.STRINGERS_CATALOG);
      script.onerror = () => {
        stringersCatalog = undefined;
        resolve(null);
      };
      document.head.append(script);
    });
  }

  function showShortcuts(catalog) {
    if (!catalog?.groups?.length) return;
    stringersLinks.replaceChildren(...catalog.groups.map(group => {
      const item = element('li');
      item.append(anchor(group.label, stringersRoute({ group: group.id })));
      return item;
    }));
  }

  function matches(words, values) {
    const searchable = values.flat().filter(Boolean).join(' ').toLowerCase();
    return words.every(word => searchable.includes(word));
  }

  function showGroup(name, rows, allUrl) {
    if (!rows.length) return;
    const group = element('section');
    group.className = 'overview-result-group';
    const list = element('ul');
    for (const row of rows.slice(0, 6)) {
      const item = element('li');
      const link = anchor(row.title, row.url);
      link.append(element('span', row.label));
      item.append(link);
      list.append(item);
    }
    const more = anchor(`查看全部 ${rows.length} 项`, allUrl);
    more.className = 'overview-result-more';
    group.append(element('h2', name), list, more);
    groups.append(group);
  }

  async function route() {
    const version = ++revision;
    if (overview.hidden) return;
    const query = (location.hash.startsWith('#search?')
      ? new URLSearchParams(location.hash.slice(8)).get('q') || '' : '').trim();
    input.value = query;
    results.hidden = !query;
    shelves.hidden = Boolean(query);
    if (query) {
      count.textContent = '正在搜索 StyleKit 和 Stringers…';
      groups.replaceChildren();
    }
    const stringers = await loadStringers();
    if (version !== revision) return;
    showShortcuts(stringers);
    if (!query) return;
    const words = query.toLowerCase().split(/\s+/);
    const styles = window.STYLEKIT_PUBLIC_CATALOG.assets
      .filter(asset => matches(words, [asset.id, asset.name, asset.nameZh, asset.description, stylekitLabels[asset.kind], asset.tags]))
      .map(asset => ({
        title: asset.nameZh,
        label: stylekitLabels[asset.kind] || 'StyleKit 素材',
        url: `#library/${asset.kind}/${asset.id}?${new URLSearchParams({ q: query, from: 'search' })}`,
      }));
    const labels = new Map(stringers?.groups.map(group => [group.id, group.label]));
    const imported = (stringers?.entries || [])
      .filter(entry => {
        const facts = (entry.facts || []).flatMap(group => [
          group.title,
          ...group.rows.map(row => `${row.label} ${row.value}`),
        ]);
        return matches(words, [entry.id, entry.title, entry.description, labels.get(entry.group), entry.tags, facts]);
      })
      .map(entry => ({
        title: entry.title, label: labels.get(entry.group),
        url: stringersRoute({ group: entry.group, q: query, asset: entry.id }),
      }));
    const total = styles.length + imported.length;
    const message = total ? `找到 ${total} 项素材` : '没有符合条件的素材。试试更短的关键词。';
    count.textContent = stringers ? message : `${message} Stringers 目录暂时无法加载。`;
    showGroup('Stringers', imported, stringersRoute({ q: query }));
    showGroup('StyleKit', styles, `#library/all?${new URLSearchParams({ q: query })}`);
    window.revealLibraryView(results);
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    const query = input.value.trim();
    location.hash = query ? `search?${new URLSearchParams({ q: query })}` : 'overview';
  });
  document.getElementById('library-search-clear').addEventListener('click', () => {
    location.hash = 'overview';
    input.focus();
  });
  addEventListener('hashchange', route);
  route();
})();
