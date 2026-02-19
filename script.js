document.addEventListener("DOMContentLoaded", () => {
  const taskTitleInput = document.getElementById("task-title");
  const taskCategoryInput = document.getElementById("task-category");
  const addTaskBtn = document.getElementById("add-task-btn");
  const taskList = document.getElementById("task-list");
  const filterInput = document.getElementById("filter-category");

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }

  function renderTasks(filter = "") {
    taskList.innerHTML = "";
    tasks
      .filter(task => task.category.toLowerCase().includes(filter.toLowerCase()))
      .forEach((task, index) => {
        const li = document.createElement("li");
        li.classList.add("task-item");
        if (task.completed) li.classList.add("completed");

        li.innerHTML = `
          <span>${task.title} [${task.category}]</span>
          <div>
            <button class="complete-btn">✔</button>
            <button class="delete-btn">❌</button>
          </div>
        `;

        const completeBtn = li.querySelector(".complete-btn");
        const deleteBtn = li.querySelector(".delete-btn");

        completeBtn.addEventListener("click", () => {
          tasks[index].completed = !tasks[index].completed;
          saveTasks();
          renderTasks(filterInput.value);
        });

        deleteBtn.addEventListener("click", () => {
          tasks.splice(index, 1);
          saveTasks();
          renderTasks(filterInput.value);
        });

        taskList.appendChild(li);
      });
  }

  addTaskBtn.addEventListener("click", () => {
    const title = taskTitleInput.value.trim();
    const category = taskCategoryInput.value.trim();
    if (title === "" || category === "") {
      alert("Please enter both title and category!");
      return;
    }
    tasks.push({ title, category, completed: false });
    taskTitleInput.value = "";
    taskCategoryInput.value = "";
    saveTasks();
    renderTasks(filterInput.value);
  });

  filterInput.addEventListener("input", () => {
    renderTasks(filterInput.value);
  });

  // Add task on Enter key
  taskTitleInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") addTaskBtn.click();
  });
  taskCategoryInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") addTaskBtn.click();
  });

  // Initial render
  renderTasks();
});