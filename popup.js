document.getElementById("addTask").addEventListener("click", () => {
  const taskInput = document.getElementById("taskInput");
  const task = taskInput.value.trim();

  if (task) {
    chrome.storage.local.get({ tasks: [] }, (data) => {
      const tasks = data.tasks;
      tasks.push(task);
      chrome.storage.local.set({ tasks }, () => {
        renderTasks();
        taskInput.value = "";
      });
    });
  }
});

function renderTasks() {
  chrome.storage.local.get({ tasks: [] }, (data) => {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";
    data.tasks.forEach((task, index) => {
      const li = document.createElement("li");
      li.textContent = task;
      li.addEventListener("click", () => {
        data.tasks.splice(index, 1);
        chrome.storage.local.set({ tasks: data.tasks }, renderTasks);
      });
      taskList.appendChild(li);
    });
  });
}

document.addEventListener("DOMContentLoaded", renderTasks);
