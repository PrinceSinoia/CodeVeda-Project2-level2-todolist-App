document.addEventListener("DOMContentLoaded", () => {
  const taskInput = document.getElementById("task-input");
  const addTaskBtn = document.getElementById("add-task-btn");
  const taskList = document.getElementById("task-list");
  const emptyImage = document.querySelector(".empty-image");
  const todosContainer = document.querySelector(".todo-container");
const progressBar = document.getElementById("progress");
const progressNumber = document.getElementById("numbers");

  const toggleEmptyState = () => {
    emptyImage.style.display =
      taskList.children.length === 0 ? "block" : "none";
    todosContainer.style.width = taskList.children.length > 0 ? "100%" : "50%";
  };

  const updateProgress = (checkCompletion = true )=>{
    const totalTask = taskList.children.length;
    const completedTask = taskList.querySelectorAll(".checkbox:checked").length;
    progressBar.style.width = taskList ? `${(completedTask / totalTask) * 100}% `: "0%";
    progressNumber.textContent = `${completedTask} / ${totalTask}`;
  }


  const saveTaskToLocalStorage = ()=>{
const tasks = Array.from(taskList.querySelectorAll('li')).map(li =>({
text: li.querySelector('span').textContent,
 completed: li.querySelector('.checkbox').checked
}))
localStorage.setItem('tasks', JSON.stringify(tasks))
  }

const loadTaskFromLocalStorage = () =>{
  const savedTask = JSON.parse(localStorage.getItem('tasks')) || [];
  savedTask.forEach(({text, completed}) =>addTask(text, completed, false));
  toggleEmptyState();
  updateProgress();
}

  const addTask = (text, completed = false, checkCompletion = true) => {
    const taskText = text || taskInput.value.trim();
    if (!taskText) {
      return;
    }

    const li = document.createElement("li");
    li.innerHTML = `
    <input type ="checkbox" class="checkbox" ${completed ? "checked" : ""}>
    <span>${taskText} </span>
    <div class ="task-buttons">
    <button class="edit-btn">E</button>
    <button class="delete-btn">D</button>
     </div>
    `;
    const checkbox = li.querySelector(".checkbox");
    const editBtn = li.querySelector(".edit-btn");

    if (completed) {
      li.classList.add("completed");
      editBtn.disabled = true;
      editBtn.style.opacity = "0.5";
      editBtn.style.pointerEvents = "none";
    }

    checkbox.addEventListener("change", () => {
      const isChecked = checkbox.checked;
      li.classList.toggle("completed", isChecked);
      editBtn.disabled = isChecked;
      editBtn.style.opacity = isChecked ? "0.5" : "1";
      editBtn.style.pointerEvents = isChecked ? "none" : "auto";
      updateProgress();
      saveTaskToLocalStorage()
    });
    

    editBtn.addEventListener("click", () => {
      if (!checkbox.checked) {
        taskInput.value = li.querySelector("span").textContent;
        li.remove();
        toggleEmptyState();
        updateProgress(false);
        saveTaskToLocalStorage()
      }
    });

    li.querySelector(".delete-btn").addEventListener("click", () => {
      li.remove();
      toggleEmptyState();
      updateProgress();
      saveTaskToLocalStorage()
    });

    taskList.appendChild(li);
    taskInput.value = "";
    toggleEmptyState();
    updateProgress(checkCompletion);
          saveTaskToLocalStorage()
  };

  addTaskBtn.addEventListener("click", () => addTask());
  taskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addTask();
    }
  });
  loadTaskFromLocalStorage();
});
