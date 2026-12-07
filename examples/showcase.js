(() => {
  const root = document.documentElement;
  const demo = root.dataset.demo;
  const style = window.STYLE_LIBRARY.find(item => item.id === demo);
  const get = id => document.getElementById(id);
  const all = selector => [...document.querySelectorAll(selector)];
  const appearance = document.querySelector("[data-theme]");

  function setTheme(tone) {
    root.dataset.tone = tone;
    appearance.setAttribute("aria-pressed", tone === "dark");
    for (const [role, color] of Object.entries(style.palette[tone])) {
      root.style.setProperty("--" + role.replace(/[A-Z]/g, letter => "-" + letter.toLowerCase()), color);
    }
  }
  let tone;
  try { tone = localStorage.getItem("ui-style-tone"); } catch {}
  setTheme(tone === "dark" ? "dark" : "light");
  if (window.parent !== window && new URLSearchParams(location.search).has("embedded")) {
    appearance.hidden = true;
    window.addEventListener("message", event => {
      const origin = location.protocol === "file:" ? "null" : location.origin;
      if (event.source !== window.parent || event.origin !== origin || event.data?.type !== "template-site-theme") return;
      if (event.data.tone === "dark" || event.data.tone === "light") setTheme(event.data.tone);
    });
  }
  appearance.addEventListener("click", () => {
    setTheme(root.dataset.tone === "dark" ? "light" : "dark");
    try { localStorage.setItem("ui-style-tone", root.dataset.tone); } catch {}
  });

  function choose(attribute, show, state = "aria-pressed") {
    const buttons = all("[data-" + attribute + "]");
    if (!buttons.length) return;
    function select(active) {
      for (const button of buttons) button.setAttribute(state, button === active);
      show(active.getAttribute("data-" + attribute));
    }
    for (const button of buttons) button.addEventListener("click", () => select(button));
    select(buttons.find(button => button.getAttribute(state) === "true") || buttons[0]);
  }
  function switchPanels(attribute, value) {
    for (const panel of all("[data-" + attribute + "]")) {
      panel.hidden = panel.getAttribute("data-" + attribute) !== value;
    }
  }

  switch (demo) {
    case "swiss":
      choose("filter", value => {
        const cards = all("[data-kind]");
        for (const card of cards) card.hidden = value !== "all" && value !== card.dataset.kind;
        get("result-count").textContent = cards.filter(card => !card.hidden).length + " 件作品";
      });
      break;
    case "brutal":
      choose("day", value => switchPanels("schedule", value));
      break;
    case "bento": {
      const stats = {
        week: {
          labels: ["周一", "周二", "周三", "周四", "周五", "周六", "周日"],
          hours: [2.5, 1.75, 3.25, 2, 2.75, 1.5, 1.75], share: [48, 32, 20], note: "本周示例统计"
        },
        month: {
          labels: ["第 1 周", "第 2 周", "第 3 周", "第 4 周"],
          hours: [15.5, 12.75, 16, 13.75], share: [42, 38, 20], note: "本月示例统计"
        }
      };
      choose("period", value => {
        const model = stats[value];
        const max = Math.max(...model.hours);
        get("total").textContent = model.hours.reduce((sum, number) => sum + number, 0) + " 小时";
        get("total-note").textContent = model.note;
        get("bars").replaceChildren(...model.hours.map((number, index) => {
          const item = document.createElement("li");
          const label = document.createElement("span");
          const bar = document.createElement("b");
          const count = document.createElement("strong");
          label.textContent = model.labels[index];
          count.textContent = number;
          bar.style.setProperty("--bar", number / max * 100 + "%");
          item.append(count, bar, label);
          return item;
        }));
        get("shares").replaceChildren(...["阅读", "写作", "整理"].map((activity, index) => {
          const item = document.createElement("li");
          const label = document.createElement("span");
          const count = document.createElement("strong");
          label.textContent = activity;
          count.textContent = model.share[index] + "%";
          item.append(label, count);
          return item;
        }));
      });
      break;
    }
    case "utility": {
      const rows = all("[data-row]");
      const search = get("component-search");
      const only = get("only-pinned");
      let category = "all";
      const toggle = button => button.setAttribute("aria-pressed", button.getAttribute("aria-pressed") !== "true");
      function filter() {
        const query = search.value.trim().toLowerCase();
        for (const row of rows) {
          row.hidden = !(category === "all" || row.dataset.row === category) ||
            !row.textContent.toLowerCase().includes(query) ||
            (only.getAttribute("aria-pressed") === "true" && !row.querySelector('[data-pin][aria-pressed="true"]'));
        }
        const count = rows.filter(row => !row.hidden).length;
        get("matches").textContent = count + " 个组件";
        get("no-matches").hidden = count !== 0;
      }
      choose("category", value => { category = value; filter(); });
      search.addEventListener("input", filter);
      only.addEventListener("click", () => { toggle(only); filter(); });
      for (const button of all("[data-pin]")) button.addEventListener("click", () => {
        toggle(button);
        button.textContent = button.getAttribute("aria-pressed") === "true" ? "已暂存" : "暂存";
        filter();
        if (button.closest("tr").hidden) only.focus();
      });
      break;
    }
    case "terminal":
      choose("level", level => {
        const records = all("[data-log]");
        for (const record of records) record.hidden = level !== "all" && record.dataset.log !== level;
        get("log-count").textContent = records.filter(record => !record.hidden).length + " 条记录";
      });
      break;
    case "notebook":
      choose("entry", value => switchPanels("note", value), "aria-current");
      break;
    case "gallery":
      choose("material", value => switchPanels("material-panel", value));
      break;
    case "glass": {
      const scenes = {
        dawn: ["浅雾中的地平线", "雾把远处的边缘放轻，低角度的暖光先从左侧进入。", "左侧较亮", "轻而柔和"],
        blue: ["入夜前的蓝调", "冷色从地平线向上扩开，近处山脊比雾晨更清楚。", "上方较亮", "边缘清楚"]
      };
      choose("scene", value => {
        get("sky").dataset.sky = value;
        for (const [index, id] of ["scene-title", "scene-note", "sky-light", "sky-edge"].entries()) {
          get(id).textContent = scenes[value][index];
        }
      });
      break;
    }
    case "product": {
      const draft = get("draft");
      const preview = get("draft-preview");
      function updateDraft() {
        preview.textContent = draft.value || "开始输入后，内容会显示在这里。";
        get("word-count").textContent = Array.from(draft.value).length + " / 500 字符";
      }
      choose("measure", value => { preview.parentElement.dataset.measureShape = value; });
      draft.addEventListener("input", updateDraft);
      updateDraft();
      break;
    }
  }
})();
