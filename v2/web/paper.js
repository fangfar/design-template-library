const navLinks = document.querySelectorAll(".site-header nav a");
function markSection() {
  const hash = location.hash || "#home";
  for (const link of navLinks) {
    if (link.hash === hash) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}
addEventListener("hashchange", markSection);
markSection();

const days = {
  wed: ["周三演示", ["08:30", "电路分析"], ["14:00", "整理实验笔记", true], ["19:30", "查看本周安排", true]],
  thu: ["周四演示", ["09:00", "数据结构"], ["15:10", "检查程序输出", true], ["20:30", "预习下一章", true]]
};
const dayButtons = document.querySelectorAll("[data-day]");
const agenda = document.querySelector(".agenda");
const done = new Set();

function showProgress() {
  const tasks = agenda.querySelectorAll("input");
  const checked = agenda.querySelectorAll("input:checked").length;
  document.querySelector(".agenda-progress").textContent = "待办已完成 " + checked + " / " + tasks.length;
}

function renderAgenda(day) {
  for (const button of dayButtons) button.setAttribute("aria-pressed", button.dataset.day === day);
  const [label, ...entries] = days[day];
  document.querySelector("#agenda-day").textContent = label;
  agenda.replaceChildren(...entries.map(([time, task, isTodo]) => {
    const item = document.createElement("li");
    const clock = document.createElement("time");
    clock.dateTime = time;
    clock.textContent = time;
    if (isTodo) {
      const control = document.createElement("label");
      const checkbox = document.createElement("input");
      const key = day + ":" + time;
      checkbox.type = "checkbox";
      checkbox.checked = done.has(key);
      checkbox.addEventListener("change", () => {
        if (checkbox.checked) done.add(key);
        else done.delete(key);
        showProgress();
      });
      control.append(checkbox, task);
      item.append(clock, control);
    } else {
      const event = document.createElement("span");
      event.className = "agenda-event";
      event.textContent = task;
      item.append(clock, event);
    }
    return item;
  }));
  showProgress();
}

for (const button of dayButtons) button.addEventListener("click", () => renderAgenda(button.dataset.day));
if (agenda) renderAgenda("wed");
