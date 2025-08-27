const form = document.querySelector("#taskForm");
const inputText = document.querySelector(".task-text"); 
const inputPriority = document.querySelector(".task-priority");


const tasks = document.querySelector(".tasks");


form.addEventListener("submit", (event) => {
  event.preventDefault();

  if(inputText.value.trim() === ""){
    alert("Favor digitar a tarefa!")
    return
  }

  const taskItem = document.createElement("div");
    if (inputPriority.value === "alta") {
      taskItem.classList.add("task-item", "priority-alta");
    } else if(inputPriority.value === "media") {
      taskItem.classList.add("task-item", "priority-media");
    } else {
      taskItem.classList.add("task-item", "priority-baixa");
    }

  const input = document.createElement("input");
  input.type = "checkbox";
    input.onclick = () => {
      taskItem.classList.toggle("completed", input.checked);
    }

  const spanText = document.createElement("span");
  spanText.classList.add("task-text");
  spanText.textContent = inputText.value;

  const spanPriority = document.createElement("span");
  spanPriority.classList.add("task-priority-label");
  spanPriority.textContent = inputPriority.value;
  
  const spanBtn = document.createElement("span");
  spanBtn.classList.add("trash-btn");
  spanBtn.textContent = "🗑️"
    spanBtn.onclick = () => taskItem.remove();

  taskItem.append(input, spanText, spanPriority, spanBtn);
  tasks.appendChild(taskItem);

  inputText.value = "";
  inputText.focus();
});





 