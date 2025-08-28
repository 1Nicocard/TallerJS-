const taskInput = document.getElementById("task-input");
const addTaskBtn = document.getElementById("add-task-btn");
const taskList = document.getElementById("task-list");

function createTaskElement(taskText) {

    const newTask = document.createElement("li");
    newTask.classList.add("task-item");

    newTask.textContent = taskText;

    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add("delete-btn");
    deleteBtn.textContent = "Eliminar";

    deleteBtn.onclick = function () {
        newTask.remove();
        saveTasks();
    };

    newTask.appendChild(deleteBtn);
    taskList.appendChild(newTask);

    saveTasks();
}


addTaskBtn.addEventListener("click", () => {
    const taskText = taskInput.value.trim();

    if (taskText) {
        createTaskElement(taskText);
        taskInput.value = "";
    }
});


function saveTasks() {
    const tasks = document.querySelectorAll(".task-item");
    const tasksArray = [];

    tasks.forEach(task => {
        tasksArray.push(task.textContent.replace("Eliminar", "").trim());
    });

    localStorage.setItem("tasks", JSON.stringify(tasksArray));
}

function loadTasks() {
    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks) {
        const tasksArray = JSON.parse(savedTasks);
        tasksArray.forEach(taskText => {
            createTaskElement(taskText);
        });
    }
}

loadTasks();
