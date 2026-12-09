const STORAGE_KEY = "ts_todo_tasks";
let tasks = loadTasks();
const todoForm = document.getElementById("todo-form");
const taskNameInput = document.getElementById("task-name");
const taskDateInput = document.getElementById("task-date");
const todoList = document.getElementById("todo-list");
function loadTasks() {
    const storedData = localStorage.getItem(STORAGE_KEY);
    if (!storedData) {
        return [];
    }
    return JSON.parse(storedData);
}
function saveTasks() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}
function addTask(name, dueDate) {
    const newTask = {
        id: Date.now().toString(),
        name: name.trim(),
        dueDate,
        completed: false,
    };
    tasks.push(newTask);
    saveTasks();
    renderTasks();
}
function toggleTask(id) {
    tasks = tasks.map((task) => task.id === id ? { ...task, completed: !task.completed } : task);
    saveTasks();
    renderTasks();
}
function deleteTask(id) {
    tasks = tasks.filter((task) => task.id !== id);
    saveTasks();
    renderTasks();
}
function renderTasks() {
    todoList.innerHTML = "";
    tasks.forEach((task) => {
        const li = document.createElement("li");
        if (task.completed) {
            li.classList.add("completed");
        }
        const infoDiv = document.createElement("div");
        infoDiv.className = "task-info";
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.addEventListener("change", () => toggleTask(task.id));
        const textSpan = document.createElement("span");
        textSpan.className = "task-text";
        textSpan.textContent = task.name;
        const dateSpan = document.createElement("span");
        dateSpan.className = "due-date";
        dateSpan.textContent = `(Due: ${task.dueDate})`;
        infoDiv.append(checkbox, textSpan, dateSpan);
        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", () => deleteTask(task.id));
        li.append(infoDiv, deleteBtn);
        todoList.appendChild(li);
    });
}
todoForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = taskNameInput.value;
    const dueDate = taskDateInput.value;
    if (name.trim() === "" || dueDate === "") {
        return;
    }
    addTask(name, dueDate);
    todoForm.reset();
});
renderTasks();
export {};
