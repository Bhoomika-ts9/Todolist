let taskList = JSON.parse(localStorage.getItem("tasks")) || [];

const taskInput = document.getElementById("taskInput");
const prioritySelect = document.getElementById("prioritySelect");
const taskImage = document.getElementById("taskImage");
const addBtn = document.getElementById("addBtn");
const taskListUI = document.getElementById("taskList");
const themeToggle = document.getElementById("themeToggle");

// -------------------- DARK MODE --------------------
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    themeToggle.textContent =
        document.body.classList.contains("dark") ? "☀ Light Mode" : "🌙 Dark Mode";
});

// -------------------- ADD TASK --------------------
addBtn.addEventListener("click", () => {
    let text = taskInput.value.trim();
    let priority = prioritySelect.value;

    if (text === "") {
        alert("Please enter a task!");
        return;
    }

    let imageURL = "";
    if (taskImage.files.length > 0) {
        let file = taskImage.files[0];
        imageURL = URL.createObjectURL(file);
    }

    let task = {
        id: Date.now(),
        text,
        priority,
        image: imageURL
    };

    taskList.push(task);
    saveTasks();
    displayTasks();

    taskInput.value = "";
    taskImage.value = "";
});

// -------------------- DISPLAY TASKS --------------------
function displayTasks() {
    taskListUI.innerHTML = "";

    taskList.forEach(task => {
        let li = document.createElement("li");
        li.className = `task-item priority-${task.priority}`;

        li.innerHTML = `
            <div class="task-content">
                ${task.image ? `<img src="${task.image}">` : ""}
                <div>
                    <strong>${task.text}</strong><br>
                    <small>${task.priority} Priority</small>
                </div>
            </div>

            <div class="task-buttons">
                <button onclick="editTask(${task.id})">Edit</button>
                <button onclick="deleteTask(${task.id})">Delete</button>
            </div>
        `;

        taskListUI.appendChild(li);
    });
}

displayTasks();

// -------------------- EDIT TASK --------------------
window.editTask = (id) => {
    let task = taskList.find(t => t.id === id);
    let newText = prompt("Edit task:", task.text);

    if (newText && newText.trim() !== "") {
        task.text = newText.trim();
        saveTasks();
        displayTasks();
    }
};

// -------------------- DELETE TASK --------------------
window.deleteTask = (id) => {
    taskList = taskList.filter(t => t.id !== id);
    saveTasks();
    displayTasks();
};

// -------------------- SAVE TO LOCAL STORAGE --------------------
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(taskList));
}
