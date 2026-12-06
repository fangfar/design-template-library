const queueRows = [...document.querySelectorAll("[data-task]")];
const queueFilters = [...document.querySelectorAll("[data-filter]")];
const queueSummary = document.querySelector("#queue-summary");
const queueEmpty = document.querySelector("#queue-empty");
let queueFilter = queueFilters[0];
const states = {
  active: ["同步中", "暂停", "paused", "active"],
  paused: ["已暂停", "继续", "active", "attention"],
  failed: ["同步失败", "重试", "active", "attention"],
  done: ["同步完成", "", "", "done"]
};

function filterQueue() {
  const { filter } = queueFilter.dataset;
  for (const row of queueRows) {
    row.hidden = filter !== "all" && states[row.dataset.task][3] !== filter;
  }
  const visible = queueRows.filter(row => !row.hidden).length;
  queueSummary.textContent = "显示 " + visible + " 项，共 " + queueRows.length + " 项";
  queueEmpty.hidden = visible !== 0;
}

for (const filter of queueFilters) {
  filter.addEventListener("click", () => {
    queueFilter = filter;
    for (const button of queueFilters) button.setAttribute("aria-pressed", button === filter);
    filterQueue();
  });
}
for (const row of queueRows) {
  const action = row.querySelector("button");
  if (!action) continue;
  action.addEventListener("click", () => {
    row.dataset.task = states[row.dataset.task][2];
    const [label, nextAction] = states[row.dataset.task];
    row.querySelector(".task-status span").textContent = label;
    action.textContent = nextAction;
    filterQueue();
    if (row.hidden) queueFilter.focus();
  });
}
filterQueue();
