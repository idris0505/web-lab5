document.addEventListener('DOMContentLoaded', loadTasks);

function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks.forEach(text => appendLI(text));
}

function addTask() {
  const input = document.getElementById('taskInput');
  const text = input.value.trim();
  if (!text) return;

  appendLI(text);
  saveTask(text);
  input.value = '';
}

function appendLI(text) {
  const li = document.createElement('li');
  li.textContent = text;
  li.onclick = () => removeTask(li);
  document.getElementById('taskList').appendChild(li);
}

function saveTask(text) {
  const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks.push(text);
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function removeTask(li) {
  const text = li.textContent;
  li.remove();

  let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks = tasks.filter(t => t !== text);
  localStorage.setItem('tasks', JSON.stringify(tasks));
}