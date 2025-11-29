const form = document.getElementById("taskForm");
const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");

let currentEdit = null;

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const taskText = input.value.trim();
  if (!taskText) return;

  if (currentEdit) {
    currentEdit.querySelector(".task-text").textContent = taskText;
    currentEdit = null;
    input.value = "";
    form.querySelector("button").textContent = "Add Task";
    return;
  }

  const li = document.createElement("li");
  li.innerHTML = `
    <span class="task-text">${taskText}</span>
    <div class="btn-group">
      <button class="edit">Edit</button>
      <button class="delete">Delete</button>
    </div>
  `;

  const deleteBtn = li.querySelector(".delete");
  const editBtn = li.querySelector(".edit");

  deleteBtn.addEventListener("click", () => {
    li.remove();
  });

  editBtn.addEventListener("click", () => {
    const currentText = li.querySelector(".task-text").textContent;
    input.value = currentText;
    input.focus();
    currentEdit = li;
    form.querySelector("button").textContent = "Save";
  });

  list.appendChild(li);
  input.value = "";
});
