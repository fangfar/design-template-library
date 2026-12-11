(() => {
  const get = id => document.getElementById(id);
  const theme = get('appearance');
  const themeKey = 'ui-style-tone';
  let tone = 'light';
  try { if (localStorage.getItem(themeKey) === 'dark') tone = 'dark'; } catch {}

  function applyTone() {
    document.documentElement.dataset.tone = tone;
    theme.setAttribute('aria-pressed', tone === 'dark');
  }

  applyTone();
  theme.onclick = () => {
    tone = tone === 'light' ? 'dark' : 'light';
    applyTone();
    try { localStorage.setItem(themeKey, tone); } catch {}
  };

  const query = new URLSearchParams(location.search);
  const entry = window.STRINGERS_CATALOG?.entries.find(item => item.id === query.get('id'));
  const colors = [...new Set((entry?.palette ?? [])
    .filter(color => typeof color === 'string' && /^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(color))
    .map(color => color.length === 4 ? '#' + [...color.slice(1)].map(char => char.repeat(2)).join('').toUpperCase() : color.toUpperCase()))];
  if (!colors.length) return;

  function channels(hex) {
    return [1, 3, 5].map(offset => parseInt(hex.slice(offset, offset + 2), 16) / 255);
  }

  function luminance(hex) {
    const [red, green, blue] = channels(hex).map(value => value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4);
    return .2126 * red + .7152 * green + .0722 * blue;
  }

  function contrast(first, second) {
    const a = luminance(first), b = luminance(second);
    return (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
  }

  function readableOn(color) {
    return contrast(color, '#000000') >= contrast(color, '#FFFFFF') ? '#000000' : '#FFFFFF';
  }

  function accentScore(background, color) {
    const rgb = channels(color);
    const chroma = Math.max(...rgb) - Math.min(...rgb);
    return chroma * Math.min(3, contrast(background, color)) + .03 * contrast(background, color);
  }

  const background = colors[0];
  const ink = readableOn(background);
  const stage = get('stage');
  const swatches = get('swatches');
  const feedback = get('feedback');
  const code = get('css');
  const codeDetails = get('css-details');
  stage.style.setProperty('--folio-background', background);
  stage.style.setProperty('--folio-ink', ink);

  const returnHash = query.get('return') ?? '';
  const fromPreview = new URLSearchParams(returnHash.slice(1));
  const detailHash = new URLSearchParams({ group: entry.group, asset: entry.id });
  get('back').href = '../index.html#' + (returnHash.startsWith('#') && fromPreview.get('asset') === entry.id ? fromPreview : detailHash).toString();
  get('back').textContent = '← 返回素材详情';
  get('source').href = entry.sourceUrl;
  get('title').textContent = entry.title;
  document.title = `${entry.title} 配色预览 · Stringers`;
  get('intro').hidden = false;
  get('palette-error').hidden = true;
  get('workspace').hidden = false;

  function selectAccent(color, announce = false) {
    const onAccent = readableOn(color);
    stage.style.setProperty('--folio-accent', color);
    stage.style.setProperty('--folio-on-accent', onAccent);
    for (const chip of swatches.children) chip.setAttribute('aria-pressed', chip.dataset.color === color);
    code.value = [
      ':root {',
      `  --color-background: ${background};`,
      `  --color-text: ${ink};`,
      `  --color-accent: ${color};`,
      `  --color-on-accent: ${onAccent};`,
      '  --color-surface: color-mix(in srgb, var(--color-text) 6%, var(--color-background));',
      ...colors.map((value, index) => `  --palette-${index + 1}: ${value};`),
      '}',
      '',
    ].join('\n');
    if (announce) feedback.textContent = `强调色已设为 ${color}`;
  }

  for (const color of colors) {
    const chip = document.createElement('button');
    const text = document.createElement('span');
    chip.type = 'button';
    chip.className = 'palette-swatch';
    chip.dataset.color = color;
    chip.style.setProperty('--swatch', color);
    chip.setAttribute('aria-label', `采用 ${color} 作为强调色`);
    chip.onclick = () => selectAccent(color, true);
    text.textContent = color;
    chip.append(text);
    swatches.append(chip);
  }
  selectAccent(colors.slice(1).sort((a, b) => accentScore(background, b) - accentScore(background, a))[0] ?? ink);

  codeDetails.ontoggle = () => {
    if (codeDetails.open) window.revealLibraryView?.(code);
  };
  get('copy').onclick = async () => {
    try {
      await navigator.clipboard.writeText(code.value);
      feedback.textContent = 'CSS 已复制';
    } catch {
      codeDetails.open = true;
      code.focus();
      code.select();
      feedback.textContent = 'CSS 已选中，可手动复制。';
    }
  };

  get('download').onclick = () => {
    const url = URL.createObjectURL(new Blob([code.value], { type: 'text/css;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `${entry.id}.css`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    feedback.textContent = 'CSS 已导出';
  };

  const save = get('sample-save');
  const all = get('sample-all');
  const favorites = get('sample-favorites');
  const list = get('sample-list');
  let saved = false;
  let onlySaved = false;

  function showNotes() {
    all.setAttribute('aria-pressed', !onlySaved);
    favorites.setAttribute('aria-pressed', onlySaved);
    get('sample-featured').hidden = !onlySaved || !saved;
    get('sample-layout').hidden = onlySaved;
    window.revealLibraryView?.(list);
  }

  save.onclick = () => {
    saved = !saved;
    save.setAttribute('aria-pressed', saved);
    save.textContent = saved ? '取消收藏' : '收藏笔记';
    if (onlySaved) showNotes();
  };
  all.onclick = () => { if (onlySaved) { onlySaved = false; showNotes(); } };
  favorites.onclick = () => { if (!onlySaved) { onlySaved = true; showNotes(); } };
})();
