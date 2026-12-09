interface Task {
  id: string;
  name: string;
  dueDate: string;
  completed: boolean;
}

const STORAGE_KEY: string = "ts_todo_tasks";
let tasks: Task[] = loadTasks();

const todoForm = document.getElementById("todo-form") as HTMLFormElement;
const taskNameInput = document.getElementById("task-name") as HTMLInputElement;
const taskDateInput = document.getElementById("task-date") as HTMLInputElement;
const todoList = document.getElementById("todo-list") as HTMLUListElement;

function loadTasks(): Task[] {
  const storedData: string | null = localStorage.getItem(STORAGE_KEY);
  if (!storedData) {
    return [];
  }
  return JSON.parse(storedData) as Task[];
}

function saveTasks(): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function addTask(name: string, dueDate: string): void {
  const newTask: Task = {
    id: Date.now().toString(),
    name: name.trim(),
    dueDate,
    completed: false,
  };

  tasks.push(newTask);
  saveTasks();
  renderTasks();
}

function toggleTask(id: string): void {
  tasks = tasks.map((task: Task): Task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  saveTasks();
  renderTasks();
}

function deleteTask(id: string): void {
  tasks = tasks.filter((task: Task): boolean => task.id !== id);
  saveTasks();
  renderTasks();
}

function renderTasks(): void {
  todoList.innerHTML = "";

  tasks.forEach((task: Task): void => {
    const li: HTMLLIElement = document.createElement("li");
    if (task.completed) {
      li.classList.add("completed");
    }

    const infoDiv: HTMLDivElement = document.createElement("div");
    infoDiv.className = "task-info";

    const checkbox: HTMLInputElement = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", (): void => toggleTask(task.id));

    const textSpan: HTMLSpanElement = document.createElement("span");
    textSpan.className = "task-text";
    textSpan.textContent = task.name;

    const dateSpan: HTMLSpanElement = document.createElement("span");
    dateSpan.className = "due-date";
    dateSpan.textContent = `(Due: ${task.dueDate})`;

    infoDiv.append(checkbox, textSpan, dateSpan);

    const deleteBtn: HTMLButtonElement = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", (): void => deleteTask(task.id));

    li.append(infoDiv, deleteBtn);
    todoList.appendChild(li);
  });
}

todoForm.addEventListener("submit", (event: SubmitEvent): void => {
  event.preventDefault();

  const name: string = taskNameInput.value;
  const dueDate: string = taskDateInput.value;

  if (name.trim() === "" || dueDate === "") {
    return;
  }

  addTask(name, dueDate);
  todoForm.reset();
});

renderTasks();

export {};
