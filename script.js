const STORAGE_KEY = 'taskmaster_data_v1';
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTask');
const clearBtn = document.getElementById('clearInput');

function loadTasks() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
}

function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

function addTask() {
  const text = taskInput.value.trim();
  if (!text) {
    alert("Please enter a task!");
    return;
  }

  const tasks = loadTasks();
  tasks.push({ id: uid(), text, completed: false });
  saveTasks(tasks);

  taskInput.value = '';
  alert("Task added successfully!");
}

addTaskBtn.addEventListener('click', addTask);
clearBtn.addEventListener('click', () => taskInput.value = '');
