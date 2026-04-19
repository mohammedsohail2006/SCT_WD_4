let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Enter app
function enterApp() {
  document.getElementById("landing").classList.add("hidden");
  document.getElementById("app").classList.remove("hidden");
  renderTasks();
}

// Modal control
function showForm() {
  document.getElementById("formModal").classList.remove("hidden");
}

function closeForm() {
  document.getElementById("formModal").classList.add("hidden");
}

// Add task
function addTask() {
  let text = document.getElementById("taskInput").value;
  let date = document.getElementById("taskDate").value;

  if (!text) return alert("Enter task");

  tasks.push({
    id: Date.now(),
    text,
    date,
    completed: false
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));

  closeForm();
  renderTasks();

  document.getElementById("taskInput").value = "";
  document.getElementById("taskDate").value = "";
}

// Render
function renderTasks() {
  let container = document.getElementById("taskContainer");
  container.innerHTML = "";

  tasks.forEach(task => {
    let div = document.createElement("div");
    div.className = "task";
    if (task.completed) div.classList.add("completed");

    div.innerHTML = `
      <h3>${task.text}</h3>
      <p>${task.date || "No date"}</p>
      <button onclick="toggleTask(${task.id})">✔</button>
      <button onclick="editTask(${task.id})">✏</button>
      <button onclick="deleteTask(${task.id})">🗑</button>
    `;

    container.appendChild(div);
  });
}

// Toggle
function toggleTask(id) {
  tasks = tasks.map(t =>
    t.id === id ? { ...t, completed: !t.completed } : t
  );
  update();
}

// Delete
function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  update();
}

// Edit
function editTask(id) {
  let task = tasks.find(t => t.id === id);
  let newText = prompt("Edit task", task.text);

  if (newText) {
    task.text = newText;
    update();
  }
}

function update() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}