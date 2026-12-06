const filter = document.querySelector("[data-filter-control]");
if (filter) {
  const items = Array.from(document.querySelector("[data-example-list]").children);
  const count = document.querySelector("[data-result-count]");
  const noun = filter.id === "project-filter" ? "项目" : "版本";

  function applyFilter() {
    let visible = 0;
    for (const item of items) {
      item.hidden = filter.value !== "all" && item.dataset.group !== filter.value;
      if (!item.hidden) visible += 1;
    }
    count.textContent = "共 " + visible + " 个" + noun;
  }

  filter.addEventListener("change", applyFilter);
  applyFilter();
}

const draft = document.querySelector("#draft-text");
if (draft) {
  const preview = document.querySelector("#draft-preview");
  const status = document.querySelector("#draft-status");

  function renderDraft() {
    const [title, ...body] = draft.value.trim().split(/\r?\n/u);
    const heading = document.createElement("h3");
    heading.textContent = title || "预览会显示在这里";
    const paragraphs = body.join("\n").trim().split(/\n\s*\n/u).filter(Boolean).map(text => {
      const paragraph = document.createElement("p");
      paragraph.textContent = text;
      return paragraph;
    });
    preview.replaceChildren(heading, ...paragraphs);
    status.textContent = draft.value.length + " / " + draft.maxLength + " 字符";
  }

  draft.addEventListener("input", renderDraft);
  renderDraft();
}
