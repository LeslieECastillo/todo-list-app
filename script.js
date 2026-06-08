// SECTION 1: DOM Elements Selectors 
const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');
const progressBar = document.getElementById('progress-bar');
const progressText = document.getElementById('progress-text');
const progressPercentage = document.getElementById('progress-percentage');
const clearCompletedBtn = document.getElementById('clear-completed-btn');
const filterButtons = document.querySelectorAll('.filter-btn');

// Numerical Metrics Badges
const countAllBadge = document.getElementById('count-all');
const countActiveBadge = document.getElementById('count-active');
const countCompletedBadge = document.getElementById('count-completed');

// SECTION 2: Runtime Reactive Core Application State Engine
let tasks = JSON.parse(localStorage.getItem('taskly_tasks')) || [];
let currentFilter = 'all';

// SECTION 3: Main UI Renderer Engine Functions
function renderTasks() {
    // Purge existing elements dynamically inside loop
    taskList.innerHTML = '';

    // Programmatic sorting optimization filter arrays execution
    const filteredTasks = tasks.filter(task => {
        if (currentFilter === 'active') return !task.completed;
        if (currentFilter === 'completed') return task.completed;
        return true; // Returns 'all' items
    });

    // Handle empty element presentation alerts
    if (filteredTasks.length === 0) {
        taskList.innerHTML = `<li class="task-item" style="justify-content: center; color: #b5ae9f; font-style: italic;">No tasks found inside category</li>`;
    } else {
        // Sequentially build up HTML node architecture via state values
        filteredTasks.forEach(task => {
            const li = document.createElement('li');
            li.className = `task-item ${task.completed ? 'completed' : ''}`;
            li.setAttribute('data-id', task.id);

            li.innerHTML = `
                <div class="check-box" onclick="toggleTaskCompletion('${task.id}')"></div>
                <span class="task-text">${escapeHTML(task.text)}</span>
                <button class="delete-btn" onclick="deleteTask('${task.id}')">×</button>
            `;
            taskList.appendChild(li);
        });
    }

    // Synchronize auxiliary UI details data metrics and storage
    updateMetricsAndBadges();
    localStorage.setItem('taskly_tasks', JSON.stringify(tasks));
}

// Security: Prevent Cross-Site Scripting (XSS) via string escaping
function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
        tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
    );
}

// SECTION 4: Application State Mutation Actions Logic Modules
function addTask() {
    const textValue = taskInput.value.trim();
    
    if (textValue === '') {
        taskInput.style.borderColor = 'var(--progress-fill)';
        setTimeout(() => taskInput.style.borderColor = 'var(--border-color)', 1500);
        return;
    }

    // Map new operational functional object structure configuration values
    const newTask = {
        id: Date.now().toString(),
        text: textValue,
        completed: false
    };

    tasks.push(newTask);
    taskInput.value = ''; // Clean box input fields
    renderTasks();
}

function toggleTaskCompletion(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            return { ...task, completed: !task.completed };
        }
        return task;
    });
    renderTasks();
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    renderTasks();
}

function clearCompletedTasks() {
    tasks = tasks.filter(task => !task.completed);
    renderTasks();
}

// SECTION 5: Math Calculation Operations Engine for Metric Displays
function updateMetricsAndBadges() {
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.completed).length;
    const activeTasks = totalTasks - completedTasks;

    // Mathematical formula parsing for percent execution values
    const calculationPercentage = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

    // Apply numerical properties configurations to target UI bars
    progressBar.style.width = `${calculationPercentage}%`;
    progressText.innerText = `${completedTasks} of ${totalTasks} done`;
    progressPercentage.innerText = `${calculationPercentage}%`;

    // Modern tracking metrics category numbers badges configurations updates
    countAllBadge.innerText = totalTasks;
    countActiveBadge.innerText = activeTasks;
    countCompletedBadge.innerText = completedTasks;
}

// SECTION 6: Initialization Declarations & Event Listeners Routing Settings
addBtn.addEventListener('click', addTask);

taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});

clearCompletedBtn.addEventListener('click', clearCompletedTasks);

// Configure structural toggle controls paths for active filter button elements
filterButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        filterButtons.forEach(b => b.classList.remove('active'));
        // Event target normalization strategy rules checks
        const targetBtn = e.target.closest('.filter-btn');
        targetBtn.classList.add('active');
        currentFilter = targetBtn.getAttribute('data-filter');
        renderTasks();
    });
});

// Run application initial lifecycle mount setup
renderTasks();