let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    const input = document.getElementById("taskInput");

    if (input.value.trim() === "") {
        alert("Enter a task");
        return;
    }

    tasks.push({
        text: input.value,
        completed: false
    });

    input.value = "";

    saveTasks();
    displayTasks();
}

function displayTasks(filter = "all") {

    const list = document.getElementById("taskList");

    list.innerHTML = "";

    let filteredTasks = tasks;

    if (filter === "completed") {
        filteredTasks = tasks.filter(task => task.completed);
    }

    if (filter === "pending") {
        filteredTasks = tasks.filter(task => !task.completed);
    }

    filteredTasks.forEach((task, index) => {

        const li = document.createElement("li");

        li.innerHTML = `
            <span class="${task.completed ? 'completed' : ''}"
            onclick="toggleTask(${index})">
            ${task.text}
            </span>

            <button class="delete"
            onclick="deleteTask(${index})">
            Delete
            </button>
        `;

        list.appendChild(li);
    });

    updateCount();
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    displayTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    displayTasks();
}

function updateCount() {

    const completed = tasks.filter(
        task => task.completed
    ).length;

    document.getElementById("count").innerText =
        `Total: ${tasks.length} | Completed: ${completed}`;
}

function filterTasks(type) {
    displayTasks(type);
}

displayTasks();