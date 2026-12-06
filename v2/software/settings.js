const notificationForm = document.querySelector("#notifications");
const notificationTypes = notificationForm.querySelector("fieldset");
const notificationList = document.querySelector("#preview-notifications");
const notificationEmpty = document.querySelector("#notification-empty");
const notificationSummary = document.querySelector("#notification-summary");
const notices = [
  ["complete", "课程笔记已同步", "已上传 6 个文件", "刚刚"],
  ["failed", "演示素材等待重试", "网络中断，任务已保留", "14:20"],
  ["digest", "今天的同步摘要", "已更新 3 个文件夹", "18:00"]
];

function paintNotifications() {
  notificationTypes.disabled = !notificationForm.elements.enabled.checked;
  const enabled = notificationTypes.disabled ? [] : notices.filter(([key]) => notificationForm.elements[key].checked);
  notificationList.replaceChildren(...enabled.map(([, title, message, time]) => {
    const item = document.createElement("li");
    const header = document.createElement("div");
    const name = document.createElement("strong");
    const timestamp = document.createElement("span");
    const description = document.createElement("p");
    name.textContent = title;
    timestamp.textContent = time;
    description.textContent = message;
    header.append(name, timestamp);
    item.append(header, description);
    return item;
  }));
  notificationEmpty.hidden = enabled.length > 0;
  notificationList.hidden = enabled.length === 0;
  notificationEmpty.textContent = notificationTypes.disabled ? "同步通知已暂停" : "从通知类型中选择要开启的提醒";
  notificationSummary.textContent = "已开启 " + enabled.length + " 类提醒";
}

notificationForm.addEventListener("change", paintNotifications);
notificationForm.addEventListener("reset", () => requestAnimationFrame(paintNotifications));
paintNotifications();
