/* ===================================================
   TaskFlow — To-Do App  |  script.js
   =================================================== */

// ── DOM References ──────────────────────────────────
const taskInput      = document.getElementById('taskInput');
const addBtn         = document.getElementById('addBtn');
const taskList       = document.getElementById('taskList');
const emptyState     = document.getElementById('emptyState');
const themeToggle    = document.getElementById('themeToggle');
const themeIcon      = document.getElementById('themeIcon');
const dateDisplay    = document.getElementById('dateDisplay');
const totalCount     = document.getElementById('totalCount');
const pendingCount   = document.getElementById('pendingCount');
const completedCount = document.getElementById('completedCount');
const progressFill   = document.getElementById('progressFill');
const progressLabel  = document.getElementById('progressLabel');
const charCount      = document.getElementById('charCount');
const footerActions  = document.getElementById('footerActions');
const footerInfo     = document.getElementById('footerInfo');
const clearCompleted = document.getElementById('clearCompleted');
const toast          = document.getElementById('toast');
const toastMsg       = document.getElementById('toastMsg');
const filterTabs     = document.querySelectorAll('.tab');

// ── State ────────────────────────────────────────────
let tasks        = [];
let currentFilter = 'all';
let toastTimer   = null;

// ── Init ─────────────────────────────────────────────
function init() {
  loadFromStorage();
  loadTheme();
  renderDate();
  renderAll();
}

// ── Date Display ─────────────────────────────────────
function renderDate() {
  const now = new Date();
  const opts = { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' };
  dateDisplay.textContent = now.toLocaleDateString('en-US', opts);
}

// ── Local Storage ─────────────────────────────────────
function saveToStorage() {
  localStorage.setItem('taskflow_tasks', JSON.stringify(tasks));
}

function loadFromStorage() {
  const stored = localStorage.getItem('taskflow_tasks');
  tasks = stored ? JSON.parse(stored) : [];
}

// ── Theme ─────────────────────────────────────────────
function loadTheme() {
  const saved = localStorage.getItem('taskflow_theme') || 'light';
  applyTheme(saved);
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  if (theme === 'dark') {
    themeIcon.className = 'fas fa-sun';
    themeToggle.title = 'Switch to Light Mode';
  } else {
    themeIcon.className = 'fas fa-moon';
    themeToggle.title = 'Switch to Night Mode';
  }
  localStorage.setItem('taskflow_theme', theme);
}

themeToggle.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  showToast(next === 'dark' ? '🌙 Night mode on' : '☀️ Light mode on', false);
});

// ── Add Task ──────────────────────────────────────────
function addTask() {
  const text = taskInput.value.trim();

  if (!text) {
    taskInput.classList.add('shake');
    taskInput.addEventListener('animationend', () => taskInput.classList.remove('shake'), { once: true });
    showToast('Please enter a task first!', true);
    taskInput.focus();
    return;
  }

  const task = {
    id: Date.now(),
    text,
    completed: false,
    createdAt: new Date().toISOString()
  };

  tasks.unshift(task);
  saveToStorage();
  renderAll();
  taskInput.value = '';
  updateCharCount();
  showToast('Task added successfully!', false);
  taskInput.focus();
}

addBtn.addEventListener('click', addTask);

taskInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTask();
});

// ── Char Counter ──────────────────────────────────────
taskInput.addEventListener('input', updateCharCount);

function updateCharCount() {
  const len = taskInput.value.length;
  charCount.textContent = `${len}/120`;
  charCount.classList.toggle('warn', len > 90);
}

// ── Toggle Complete ───────────────────────────────────
function toggleTask(id) {
  const task = tasks.find(t => t.id === id);
  if (!task) return;
  task.completed = !task.completed;
  saveToStorage();
  renderAll();
  showToast(task.completed ? '✅ Task completed!' : '🔄 Task marked pending', false);
}

// ── Delete Task ───────────────────────────────────────
function deleteTask(id) {
  const item = document.querySelector(`[data-id="${id}"]`);
  if (item) {
    item.classList.add('removing');
    item.addEventListener('animationend', () => {
      tasks = tasks.filter(t => t.id !== id);
      saveToStorage();
      renderAll();
    }, { once: true });
  }
  showToast('Task deleted.', false);
}

// ── Clear Completed ───────────────────────────────────
clearCompleted.addEventListener('click', () => {
  const count = tasks.filter(t => t.completed).length;
  if (count === 0) return;
  tasks = tasks.filter(t => !t.completed);
  saveToStorage();
  renderAll();
  showToast(`🗑️ Cleared ${count} completed task${count > 1 ? 's' : ''}`, false);
});

// ── Filter Tabs ───────────────────────────────────────
filterTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    filterTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    currentFilter = tab.dataset.filter;
    renderList();
  });
});

// ── Render All ────────────────────────────────────────
function renderAll() {
  updateStats();
  renderList();
  renderFooter();
}

// ── Stats ─────────────────────────────────────────────
function updateStats() {
  const total     = tasks.length;
  const done      = tasks.filter(t => t.completed).length;
  const pending   = total - done;
  const pct       = total > 0 ? Math.round((done / total) * 100) : 0;

  totalCount.textContent     = total;
  pendingCount.textContent   = pending;
  completedCount.textContent = done;
  progressFill.style.width   = `${pct}%`;
  progressLabel.textContent  = `${pct}% complete`;
}

// ── Render List ───────────────────────────────────────
function renderList() {
  // Filter tasks
  let filtered;
  if (currentFilter === 'pending')   filtered = tasks.filter(t => !t.completed);
  else if (currentFilter === 'completed') filtered = tasks.filter(t => t.completed);
  else filtered = tasks;

  taskList.innerHTML = '';

  if (filtered.length === 0) {
    emptyState.classList.add('visible');
    updateEmptyMessage();
    return;
  }

  emptyState.classList.remove('visible');

  filtered.forEach((task, index) => {
    const li = document.createElement('li');
    li.className = `task-item${task.completed ? ' completed' : ''}`;
    li.setAttribute('data-id', task.id);
    li.style.animationDelay = `${index * 0.05}s`;

    li.innerHTML = `
      <input
        type="checkbox"
        class="task-checkbox"
        ${task.completed ? 'checked' : ''}
        aria-label="Mark task as ${task.completed ? 'pending' : 'completed'}"
      />
      <span class="task-text">${escapeHTML(task.text)}</span>
      <span class="task-badge ${task.completed ? 'done-badge' : 'pending-badge'}">
        ${task.completed ? '✓ Done' : '⏳ Pending'}
      </span>
      <button class="delete-btn" aria-label="Delete task" title="Delete task">
        <i class="fas fa-trash"></i>
      </button>
    `;

    // Events
    li.querySelector('.task-checkbox').addEventListener('change', () => toggleTask(task.id));
    li.querySelector('.delete-btn').addEventListener('click', () => deleteTask(task.id));

    taskList.appendChild(li);
  });
}

// ── Empty State Message ───────────────────────────────
function updateEmptyMessage() {
  const h3 = emptyState.querySelector('h3');
  const p  = emptyState.querySelector('p');

  if (currentFilter === 'pending') {
    h3.textContent = 'All caught up!';
    p.textContent  = 'No pending tasks. Great work!';
  } else if (currentFilter === 'completed') {
    h3.textContent = 'Nothing completed yet.';
    p.textContent  = 'Complete a task to see it here.';
  } else {
    h3.textContent = 'No tasks here!';
    p.textContent  = 'Add a task above to get started.';
  }
}

// ── Footer ────────────────────────────────────────────
function renderFooter() {
  const total   = tasks.length;
  const done    = tasks.filter(t => t.completed).length;
  const pending = total - done;

  if (total === 0) {
    footerActions.style.display = 'none';
    return;
  }

  footerActions.style.display = 'flex';
  footerInfo.textContent = `${pending} task${pending !== 1 ? 's' : ''} remaining`;
}

// ── Escape HTML ───────────────────────────────────────
function escapeHTML(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// ── Toast ─────────────────────────────────────────────
function showToast(message, isError = false) {
  if (toastTimer) clearTimeout(toastTimer);

  toastMsg.textContent = message;
  toast.classList.toggle('error', isError);
  toast.querySelector('.toast-icon').className =
    `fas ${isError ? 'fa-exclamation-circle' : 'fa-check-circle'} toast-icon`;

  toast.classList.add('show');
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

// ── Shake animation (CSS injection) ──────────────────
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    20%       { transform: translateX(-8px); }
    40%       { transform: translateX(8px); }
    60%       { transform: translateX(-5px); }
    80%       { transform: translateX(5px); }
  }
  .shake { animation: shake 0.4s ease; border-color: #ef4444 !important; }
`;
document.head.appendChild(shakeStyle);

// ── Start ─────────────────────────────────────────────
init();
