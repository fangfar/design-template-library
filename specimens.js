(() => {
  const create = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text) element.textContent = text;
    return element;
  };

  function readingAside({ type, text, note, title, items }) {
    const aside = create("aside", "reading-aside");
    aside.dataset.reading = type;
    if (type === "quote") {
      aside.append(create("blockquote", "", text), create("p", "reading-note", note));
      return aside;
    }
    aside.append(create("h3", "", title));
    if (type === "steps") {
      const list = create("ol", "reading-items");
      for (const [label, detail] of items) {
        const item = create("li", "reading-item");
        item.append(create("strong", "", label), create("p", "", detail));
        list.append(item);
      }
      aside.append(list);
      return aside;
    }
    const list = create("dl", "reading-items");
    for (const [label, detail] of items) {
      const item = create("div", "reading-item");
      item.append(create("dt", "", label), create("dd", "", detail));
      list.append(item);
    }
    aside.append(list);
    return aside;
  }

  function typography(style) {
    const content = window.READING_SAMPLES[style.id];
    const sample = create("article", "specimen-typography");
    const head = create("header", "reading-head");
    head.append(create("h2", "specimen-heading", content.title), create("p", "reading-lead", content.lead));
    const main = create("div", "reading-main");
    for (const [heading, body] of content.sections) {
      const section = create("section");
      section.append(create("h3", "", heading), create("p", "", body));
      main.append(section);
    }
    sample.append(head, main, readingAside(content.side));
    return sample;
  }

  function components() {
    const sample = create("div", "specimen-components");
    const status = create("p", "specimen-status", "等待操作");
    status.setAttribute("role", "status");
    const feedback = create("div", "specimen-feedback");
    feedback.append(create("span", "", "操作反馈"), status);
    const matrix = create("div", "specimen-matrix");
    const headings = create("div", "specimen-state-head");
    headings.append(create("span", "", "组件"), ...["常态","选中","禁用"].map(label => create("span", "", label)));
    matrix.append(headings);
    const kinds = [
      ["button", "按钮", ["主按钮", "已开启", "不可用"]],
      ["field", "表单", ["输入示例", "已选示例", "不可编辑"]],
      ["row", "列表", ["普通条目", "当前条目", "不可选"]],
      ["nav", "导航", ["浏览", "当前页", "不可用"]],
      ["card", "卡片", ["普通卡片", "已选卡片", "不可选"]]
    ];
    function report(row, message) {
      matrix.querySelector("[data-active]")?.removeAttribute("data-active");
      row.dataset.active = "true";
      status.textContent = message;
    }
    for (const [kind, label, labels] of kinds) {
      const row = create("section", "specimen-row");
      row.dataset.kind = kind;
      row.append(create("h3", "specimen-row-label", label));
      for (const [index, text] of labels.entries()) {
        const tone = ["normal", "selected", "disabled"][index];
        const componentClass = kind === "row" ? "specimen-item" : "specimen-" + kind;
        const node = create(kind === "field" ? "input" : "button", "specimen-control " + componentClass, kind === "field" ? "" : text);
        node.dataset.state = tone;
        node.disabled = index === 2;
        node.setAttribute("aria-label", label + " · " + ["常态", "选中", "禁用"][index]);
        if (kind === "field") {
          node.type = "text";
          node.placeholder = labels[0];
          if (index > 0) node.value = text;
          node.addEventListener("focus", () => { if (index === 1) node.select(); });
          node.addEventListener("input", () => report(row, "已编辑表单示例。"));
        } else {
          node.type = "button";
          node.setAttribute("aria-pressed", index === 1);
          if (kind === "card") node.append(create("small", "specimen-card-note", "辅助说明"));
          node.addEventListener("click", () => report(row, label + " · " + text));
        }
        row.append(node);
      }
      matrix.append(row);
    }
    const head = create("header", "specimen-component-head");
    head.append(
      create("h2", "specimen-subheading", "组件状态"),
      create("p", "specimen-muted", "可操作前两列。用 Tab 查看键盘焦点。")
    );
    sample.append(head, matrix, feedback);
    return sample;
  }

  function layout(style) {
    const content = window.LAYOUT_SAMPLES[style.id];
    const sample = create("div", "specimen-layout");
    const head = create("header", "specimen-layout-head");
    const title = create("div", "specimen-layout-intro");
    title.append(
      create("h2", "specimen-subheading", content.title),
      create("p", "specimen-muted", content.principle)
    );
    const guides = create("button", "specimen-control specimen-guide-button", "显示分区");
    guides.type = "button";
    guides.setAttribute("aria-pressed", "false");
    head.append(title, guides);
    const grid = create("div", "specimen-layout-grid");
    const regions = [
      ["main", "主区"],
      ["side", "辅助区"],
      ["detail", "细节区"],
      ["secondary", "补充区"]
    ];
    for (const [kind, label] of regions) {
      const [heading, description, items] = content.regions[kind];
      const region = create("section", "specimen-region");
      region.dataset.region = kind;
      const key = create("p", "specimen-region-key", label);
      key.hidden = true;
      region.append(key, create("h3", "specimen-region-title", heading));
      if (description) region.append(create("p", "specimen-region-copy", description));
      if (items) {
        const list = create("ul", "specimen-region-list");
        for (const text of items) list.append(create("li", "", text));
        region.append(list);
      }
      grid.append(region);
    }
    guides.addEventListener("click", () => {
      const enabled = guides.getAttribute("aria-pressed") === "false";
      guides.setAttribute("aria-pressed", enabled);
      guides.textContent = enabled ? "隐藏分区" : "显示分区";
      grid.dataset.guides = enabled ? "on" : "off";
      for (const key of grid.querySelectorAll(".specimen-region-key")) key.hidden = !enabled;
    });
    sample.append(head, grid);
    return sample;
  }

  const views = { typography, components, layout };

  window.renderSpecimen = (style, mode) => {
    const current = Object.hasOwn(views, mode) ? mode : "typography";
    const sample = create("section", "specimen");
    sample.dataset.style = style.id;
    sample.dataset.mode = current;
    sample.append(views[current](style));
    return sample;
  };

})();
