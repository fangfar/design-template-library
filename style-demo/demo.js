(() => {
  const params = new URLSearchParams(location.search);
  const requestedId = params.get("style") || "swiss";
  const caseId = params.get("example") || "default";
  const baseTemplate = document.getElementById(requestedId);
  const template = caseId === "default" ? baseTemplate : document.getElementById(`${requestedId}--${caseId}`);
  const example = document.getElementById("example");
  if (!(baseTemplate instanceof HTMLTemplateElement) || requestedId.includes("--") || !(template instanceof HTMLTemplateElement)) {
    example.textContent = "找不到这个风格演示。";
    return;
  }

  const style = window.STYLE_LIBRARY?.find(entry => entry.id === requestedId);
  document.title = `${caseId === "default" ? style?.name || template.dataset.title : template.dataset.title} · 风格演示`;
  document.documentElement.dataset.demo = requestedId;
  example.replaceChildren(template.content.cloneNode(true));

  function select(group, update) {
    const buttons = [...example.querySelectorAll(`button[data-${group}]`)];
    for (const button of buttons) {
      button.addEventListener("click", () => {
        for (const item of buttons) item.setAttribute("aria-pressed", String(item === button));
        update(button.dataset[group]);
      });
    }
    update(buttons[0].dataset[group]);
  }

  if (requestedId === "bento" && caseId === "default") {
    const periods = {
      week: { name: "本周", hours: 17.5, count: 12, goal: 88, note: "周四下午，完成了设计复盘。", bars: [38, 58, 43, 91, 72, 30, 21] },
      month: { name: "本月", hours: 61.8, count: 43, goal: 77, note: "第三周，集中时间完成了作品集排版。", bars: [58, 72, 95, 64] },
    };
    select("period", key => {
      const period = periods[key];
      for (const [field, value] of Object.entries({ hours: period.hours, count: period.count, goal: period.goal })) {
        document.getElementById(`focus-${field}`).firstChild.nodeValue = `${value} `;
      }
      const chart = document.getElementById("focus-chart");
      const peak = period.bars.indexOf(Math.max(...period.bars));
      const peakLabel = key === "week" ? `周${"一二三四五六日"[peak]}` : `第 ${peak + 1} 周`;
      chart.setAttribute("aria-label", `${period.name}专注时长分布，${peakLabel}专注时长最长`);
      chart.replaceChildren(...period.bars.map((height, index) => {
        const bar = document.createElement("span");
        bar.style.setProperty("--bar", `${height}%`);
        bar.dataset.label = key === "week" ? "一二三四五六日"[index] : `W${index + 1}`;
        return bar;
      }));
      document.getElementById("focus-summary").textContent = period.note;
    });
  }

  if (requestedId === "terminal" && caseId === "default") {
    const commands = {
      status: "本地目录      ~/archive\n待同步        3 项\n上次同步      09:42\n状态          等待确认",
      list: "M  notes/today.md\nA  layouts/grid.css\nA  assets/swatch.png",
      verify: "目录可读         OK\n上次快照完整     OK\n待同步文件       3 项\n校验完成",
    };
    select("command", key => {
      document.getElementById("terminal-output").textContent = `› tracebox ${key}\n\n${commands[key]}`;
    });
  }

  if (requestedId === "notebook") {
    if (caseId !== "journal") {
      select("note", key => {
        for (const page of example.querySelectorAll("[data-note-page]")) page.hidden = page.dataset.notePage !== key;
      });
    }
    const tasks = [...example.querySelectorAll(".notebook-checklist input")];
    const progress = document.getElementById("checklist-count");
    for (const task of tasks) {
      task.addEventListener("change", () => {
        progress.textContent = `已完成 ${tasks.filter(item => item.checked).length} / ${tasks.length}`;
      });
    }
  }

  if (requestedId === "glass" && caseId === "default") {
    const cities = {
      杭州: ["16°", "晴间多云", "64%", "15°"],
      成都: ["12°", "阴", "79%", "11°"],
      厦门: ["21°", "晴", "68%", "22°"],
    };
    document.getElementById("weather-city").addEventListener("change", event => {
      const city = event.currentTarget.value;
      ["location", "temperature", "condition", "humidity", "feels"].forEach((field, index) => {
        document.getElementById(`weather-${field}`).textContent = [city, ...cities[city]][index];
      });
      example.dataset.weather = city;
    });
  }

  if (caseId === "poster-index" || caseId === "logs") {
    select("filter", key => {
      for (const item of example.querySelectorAll("[data-filter-key]")) item.hidden = key !== "all" && key !== item.dataset.filterKey;
    });
  }

  if (caseId === "type-specimen") {
    const sizes = { headline: 54, body: 25, caption: 16 };
    select("size", key => {
      const size = sizes[key];
      example.style.setProperty("--specimen-size", size + "px");
      document.getElementById("type-size").textContent = size + " px";
    });
  }

  if (caseId === "workshop") {
    const book = document.getElementById("workshop-book");
    const status = document.getElementById("workshop-status");
    let slot;
    let booked;
    function showBooking() {
      book.textContent = booked === slot ? "取消示例预约" : booked ? "改约本场" : "示例预约";
      status.textContent = booked ? "已预约 " + booked : "当前没有预约";
    }
    select("slot", key => {
      slot = key;
      showBooking();
    });
    book.addEventListener("click", () => {
      booked = booked === slot ? undefined : slot;
      showBooking();
    });
  }

  if (caseId === "shop" || caseId === "media") {
    const keepButtons = [...example.querySelectorAll("[data-keep]")];
    const shop = caseId === "shop";
    const keptLabel = shop ? "移出试读" : "取消稍后阅读";
    const idleLabel = shop ? "加入试读" : "稍后阅读";
    let shelf = "all";
    function updateKept() {
      const kept = keepButtons.filter(button => button.getAttribute("aria-pressed") === "true");
      if (shop) {
        document.getElementById("sample-count").textContent = `试读清单 ${kept.length} 本`;
      } else {
        for (const button of keepButtons) button.closest("[data-book]").hidden = shelf === "later" && !kept.includes(button);
        example.querySelector(".shelf-empty").hidden = shelf === "all" || kept.length > 0;
      }
    }
    if (!shop) {
      select("shelf", key => {
        shelf = key;
        updateKept();
      });
    }
    for (const button of keepButtons) {
      button.addEventListener("click", () => {
        const keeping = button.getAttribute("aria-pressed") !== "true";
        button.setAttribute("aria-pressed", keeping);
        button.textContent = keeping ? keptLabel : idleLabel;
        updateKept();
        if (button.closest("[hidden]")) example.querySelector('[data-shelf="later"]').focus();
      });
    }
  }

  if (caseId === "release") {
    const tasks = [...example.querySelectorAll(".release-checklist input")];
    example.querySelector(".release-checklist").addEventListener("change", () => {
      const complete = tasks.filter(task => task.checked).length;
      document.getElementById("release-count").textContent = `${complete} / ${tasks.length}`;
      document.getElementById("release-progress").value = complete;
    });
  }

  if (caseId === "queue") {
    const jobs = {
      images: ["缩略图", { "状态": "运行中", "进度": "6 / 12", "目录": "archive/previews/" }],
      index: ["目录索引", { "状态": "等待中", "依赖": "缩略图任务结束", "输出": "archive/index.json" }],
      backup: ["本地快照", { "状态": "已完成", "文件": "28 个", "结束时间": "10:21" }],
    };
    select("job", key => {
      const [title, fields] = jobs[key];
      document.getElementById("job-title").textContent = title;
      document.getElementById("job-detail").replaceChildren(...Object.entries(fields).flatMap(([term, value]) => {
        const dt = document.createElement("dt");
        const dd = document.createElement("dd");
        dt.textContent = term;
        dd.textContent = value;
        return [dt, dd];
      }));
    });
  }

  if (caseId === "journal") {
    const form = example.querySelector(".journal-form");
    const preview = document.getElementById("journal-preview");
    form.addEventListener("submit", event => {
      event.preventDefault();
      const note = new FormData(form);
      const [done, next] = preview.querySelectorAll("dd");
      done.textContent = note.get("done");
      next.textContent = note.get("next");
      preview.hidden = false;
      preview.focus();
    });
  }

  if (caseId === "focus") {
    const clock = document.getElementById("focus-clock");
    const toggle = document.getElementById("focus-toggle");
    const status = document.getElementById("focus-status");
    let duration, remaining, deadline, interval;
    function renderClock() {
      const seconds = Math.ceil(remaining / 1000);
      clock.textContent = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
    }
    function stopClock() {
      clearInterval(interval);
      interval = undefined;
    }
    function resetClock() {
      stopClock();
      remaining = duration;
      toggle.textContent = "开始计时";
      renderClock();
    }
    function tick() {
      remaining = Math.max(0, deadline - performance.now());
      renderClock();
      if (remaining !== 0) return;
      stopClock();
      toggle.textContent = "重新开始";
      status.textContent = "专注计时结束";
    }
    select("duration", minutes => {
      duration = Number(minutes) * 60000;
      resetClock();
      status.textContent = `已选择 ${minutes} 分钟`;
    });
    document.getElementById("focus-reset").addEventListener("click", () => {
      resetClock();
      status.textContent = "计时已重置";
    });
    toggle.addEventListener("click", () => {
      if (interval !== undefined) {
        tick();
        stopClock();
        if (remaining !== 0) {
          toggle.textContent = "继续计时";
          status.textContent = "计时已暂停";
        }
        return;
      }
      if (remaining === 0) remaining = duration;
      deadline = performance.now() + remaining;
      renderClock();
      interval = setInterval(tick, 250);
      toggle.textContent = "暂停计时";
      status.textContent = "专注计时已开始";
    });
  }

  if (caseId === "quick-search") {
    const snippets = {
      grid: "以列线对齐标题和图像。窄屏按阅读顺序排列。",
      palette: "纸色用于页面，墨色用于正文。主色留给主要动作。",
      intro: "用一句话交代这次更新，再介绍它解决的实际问题。",
    };
    const buttons = [...example.querySelectorAll("[data-result]")];
    const result = example.querySelector(".quick-preview");
    function showResult(button) {
      result.hidden = !button;
      for (const item of buttons) item.setAttribute("aria-pressed", item === button);
      if (!button) return;
      document.getElementById("quick-title").textContent = button.querySelector("strong").textContent;
      document.getElementById("quick-body").textContent = snippets[button.dataset.result];
    }
    for (const button of buttons) button.addEventListener("click", () => showResult(button));
    document.getElementById("quick-search").addEventListener("input", event => {
      const term = event.currentTarget.value.trim().toLowerCase();
      const visible = buttons.filter(button => button.textContent.toLowerCase().includes(term));
      for (const button of buttons) button.closest("li").hidden = !visible.includes(button);
      document.getElementById("quick-empty").hidden = visible.length > 0;
      showResult(visible.find(button => button.getAttribute("aria-pressed") === "true") || visible[0]);
    });
    showResult(buttons[0]);
  }
})();
