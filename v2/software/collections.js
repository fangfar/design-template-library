(() => {
  const collections = {
    icons: {
      roles: { interface: "界面", tools: "工具" },
      views: ["标准笔画", "加粗笔画"],
      groups: [
        ["interface", "导航", "navigation", "导航与定位", ["M3 11l9-8 9 8v9H3zM9 20v-6h6v6", "M12 22s6-4.5 6-11a6 6 0 1 0-12 0c0 6.5 6 11 6 11zM12 9v4m-2-2h4", "M19 6L14 18l-3-5-5-3z"]],
        ["interface", "媒体", "media", "媒体播放", ["M8 5l12 7-12 7z", "M8 5v14m8-14v14", "M6 8h4l6-4v16l-6-4H6zm13 1a4 4 0 0 1 0 6"]],
        ["tools", "文件", "files", "文件管理", ["M3 7h7l2 2h9v11H3z", "M6 3h8l4 4v14H6zM14 3v5h4", "M3 12h5l2 3h4l2-3h5v7H3zm0 0 3-7h12l3 7"]],
        ["tools", "同步", "sync", "云端同步", ["M5 9a8 8 0 0 1 13-3l2 3m0-5v5h-5m4 6a8 8 0 0 1-13 3l-2-3m0 5v-5h5", "M6 17a4 4 0 1 1 0-8 6 6 0 0 1 11 2h2a3 3 0 0 1 0 6z", "M12 3v13m-4-4 4 4 4-4M5 18v3h14v-3"]]
      ]
    },
    moodboard: {
      roles: { brand: "品牌", product: "界面" },
      views: ["主视觉", "配色构成"],
      groups: [
        ["brand", "温暖", "market", "周末市集", ["#F5D79F", "#C75B45", "#FFECBD", "#59463A"]],
        ["brand", "冷静", "radio", "深夜电台", ["#272C44", "#BBC3FC", "#7886DA", "#EDF1FF"]],
        ["product", "自然", "garden", "社区花园", ["#E7EBDC", "#4E6B57", "#B2BB72", "#203B32"]],
        ["product", "清爽", "tide", "潮汐天气", ["#DEEAF6", "#326EAA", "#A3CAD9", "#25496F"]]
      ]
    }
  };
  const type = document.body.dataset.collection;
  const collection = collections[type];
  const roleList = document.querySelector(".gallery-modes");
  const grid = document.querySelector(".gallery");

  function iconArtwork(glyphs, alternate) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 260" width="720" height="520"><rect width="360" height="260" fill="#F0ECF2"/>${glyphs.map((path, index) => {
      const x = 26 + index * 108;
      return `<rect x="${x}" y="94" width="91" height="72" rx="12" fill="#FCF9FD"/><path d="${path}" fill="none" stroke="#4C3960" stroke-width="${alternate ? 2.5 : 1.35}" stroke-linecap="round" stroke-linejoin="round" transform="translate(${x + 26} 110) scale(1.6)"/>`;
    }).join("")}</svg>`;
  }

  function moodArtwork(colors, palette, index) {
    const [background, accent, secondary, ink] = colors;
    const shapes = [
      `<path d="M23 158V94a28 28 0 0 1 56 0v64zm87 0V72a48 48 0 0 1 96 0v86zm127 0v-43a54 54 0 0 1 108 0v43z" fill="${accent}"/><path d="M28 136h308v22H28z" fill="${ink}"/><circle cx="158" cy="84" r="20" fill="${secondary}"/>`,
      `<g fill="none" stroke="${accent}" stroke-width="4"><circle cx="204" cy="100" r="75"/><circle cx="204" cy="100" r="56"/><circle cx="204" cy="100" r="38"/><circle cx="204" cy="100" r="20"/></g><path d="M22 143l69-69 30 30 31-31 55 55 44-44 80 80" fill="none" stroke="${secondary}" stroke-width="8"/><circle cx="204" cy="100" r="7" fill="${ink}"/>`,
      `<g fill="${accent}"><path d="M41 162V41h123v121z" opacity=".35"/><circle cx="111" cy="103" r="41"/><path d="M199 153V62l120 91z"/></g><path d="M57 114h254" stroke="${ink}" stroke-width="6"/><circle cx="259" cy="70" r="27" fill="${secondary}"/>`,
      `<path d="M0 117c52-39 97-54 150-27s99 35 210-37v137H0z" fill="${secondary}"/><path d="M0 151c75-62 119-41 177-16s107 20 183-27v86H0z" fill="${accent}"/><circle cx="236" cy="64" r="25" fill="${ink}"/>`
    ];
    const swatches = colors.map((color, i) => `<rect x="${i * 90}" y="${palette ? 0 : 199}" width="90" height="${palette ? 260 : 61}" fill="${color}"/>${palette ? `<text x="${i * 90 + 45}" y="137" text-anchor="middle" fill="white" font-family="monospace" font-size="13" paint-order="stroke" stroke="#25212C" stroke-width="3">${color}</text>` : ""}`).join("");
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 260" width="720" height="520"><rect width="360" height="260" fill="${background}"/>${palette ? "" : shapes[index]}${swatches}</svg>`;
  }

  Object.entries(collection.roles).forEach(([id, label], index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.dataset.role = id;
    button.setAttribute("aria-pressed", index === 0);
    roleList.append(button);
  });
  collection.groups.forEach(([role, section, id, name, art], index) => {
    const group = document.createElement("details");
    group.className = "panel group";
    group.dataset.group = role;
    group.dataset.section = section;
    group.dataset.id = type + "-" + id;
    group.artwork = alternate => type === "icons" ? iconArtwork(art, alternate) : moodArtwork(art, alternate, index);
    group.innerHTML = `
      <summary><span class="cover" aria-hidden="true"></span><span class="group-line"><span class="group-title"></span><span class="group-count">2 个版本</span></span></summary>
      <div class="group-actions"><button type="button" aria-pressed="true" data-angle></button><button type="button" aria-pressed="false" data-angle></button><button type="button" class="favorite" aria-pressed="false">收藏</button></div>
      <figure class="group-preview"><img alt="" width="360" height="260"><figcaption><span class="preview-angle" aria-live="polite"></span><a download>保存当前预览</a></figcaption></figure>
    `;
    group.querySelector(".group-title").textContent = name;
    group.querySelectorAll("[data-angle]").forEach((button, i) => {
      button.dataset.angle = collection.views[i];
      button.textContent = collection.views[i];
    });
    grid.append(group);
  });
})();
