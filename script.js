// Load tasks from localStorage
window.onload = () => {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(task => addTask(task.text, task.completed));
};

function addTask(text = null, completed = false) {
  const taskText = text || document.getElementById("taskInput").value.trim();
  if (!taskText) return;

  const li = document.createElement("li");
  li.textContent = taskText;
  if (completed) li.classList.add("completed");

  li.onclick = () => {
    li.classList.toggle("completed");
    saveTasks();
  };

  const delBtn = document.createElement("button");
  delBtn.textContent = "❌";
  delBtn.style.marginLeft = "10px";
  delBtn.onclick = (e) => {
    e.stopPropagation();
    li.remove();
    saveTasks();
  };

  li.appendChild(delBtn);
  document.getElementById("taskList").appendChild(li);

  if (!text) document.getElementById("taskInput").value = "";
  saveTasks();
}

function saveTasks() {
  const taskElements = document.querySelectorAll("#taskList li");
  const tasks = [...taskElements].map(li => ({
    text: li.firstChild.textContent.trim(),
    completed: li.classList.contains("completed")
  }));
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
