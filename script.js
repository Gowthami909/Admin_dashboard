let projects = JSON.parse(localStorage.getItem("projects")) || [];
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveData() {
  localStorage.setItem("projects", JSON.stringify(projects));
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addProject() {
  const input = document.getElementById("projectInput");
  if (!input.value) return;

  projects.push({ id: Date.now(), name: input.value });
  input.value = "";
  saveData();
  render();
}

function addTask() {
  const taskInput = document.getElementById("taskInput");
  const projectId = document.getElementById("projectSelect").value;
  if (!taskInput.value || !projectId) return;

  tasks.push({
    id: Date.now(),
    name: taskInput.value,
    projectId: Number(projectId),
    completed: false
  });

  taskInput.value = "";
  saveData();
  render();
}

function toggleTask(id) {
  tasks = tasks.map(t =>
    t.id === id ? { ...t, completed: !t.completed } : t
  );
  saveData();
  render();
}

function renderProjects() {
  const list = document.getElementById("projectList");
  const select = document.getElementById("projectSelect");

  list.innerHTML = "";
  select.innerHTML = "";

  projects.forEach(p => {
    const li = document.createElement("li");
    li.textContent = p.name;
    list.appendChild(li);

    const option = document.createElement("option");
    option.value = p.id;
    option.textContent = p.name;
    select.appendChild(option);
  });
}

function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach(t => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${t.name}
      <button onclick="toggleTask(${t.id})">
        ${t.completed ? "Undo" : "Done"}
      </button>
    `;
    list.appendChild(li);
  });
}

function updateStats() {
  document.getElementById("totalProjects").textContent = projects.length;
  document.getElementById("totalTasks").textContent = tasks.length;
  document.getElementById("completedTasks").textContent =
    tasks.filter(t => t.completed).length;
}

function drawBarChart() {
  const canvas = document.getElementById("barChart");
  const ctx = canvas.getContext("2d");
  canvas.width = 400;
  canvas.height = 250;

  ctx.clearRect(0,0,canvas.width,canvas.height);

  const counts = projects.map(p =>
    tasks.filter(t => t.projectId === p.id).length
  );

  const max = Math.max(...counts, 1);
  const barWidth = 40;
  const gap = 20;

  counts.forEach((value, i) => {
    const height = (value / max) * 200;
    ctx.fillStyle = "#2563eb";
    ctx.fillRect(50 + i*(barWidth+gap), 220-height, barWidth, height);
    ctx.fillStyle = "black";
    ctx.fillText(projects[i].name, 50 + i*(barWidth+gap), 240);
  });
}

function drawLineChart() {
  const canvas = document.getElementById("lineChart");
  const ctx = canvas.getContext("2d");
  canvas.width = 400;
  canvas.height = 250;

  ctx.clearRect(0,0,canvas.width,canvas.height);

  const completed = tasks.filter(t => t.completed).length;
  const pending = tasks.length - completed;

  ctx.fillStyle = "#16a34a";
  ctx.fillRect(100, 200 - completed*10, 50, completed*10);

  ctx.fillStyle = "#dc2626";
  ctx.fillRect(200, 200 - pending*10, 50, pending*10);

  ctx.fillStyle = "black";
  ctx.fillText("Completed", 100, 220);
  ctx.fillText("Pending", 200, 220);
}

function render() {
  renderProjects();
  renderTasks();
  updateStats();
  drawBarChart();
  drawLineChart();
}

document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

render();
