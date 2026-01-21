const input = document.getElementById('taskInput');
const select = document.getElementById('prioritySelect');
const button = document.getElementById('addBtn');
const list = document.getElementById('taskList');

const tasks = [];

button.addEventListener('click', () => {
    const text = input.value;
    const priority = select.value;

    if (text === '') return;

    const task = {
        text: text,
        priority: priority
    };

    tasks.push(task);
    renderTasks();

    input.value = '';
});

function renderTasks() {
    list.innerHTML = '';

    tasks.forEach(task => {
        const li = document.createElement('li');
        li.textContent = `${task.text} (${task.priority})`;
        list.appendChild(li);
    });
}
