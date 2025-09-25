const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const addBtn = document.getElementById("addBtn");
const toggleModeBtn = document.getElementById("toggleMode");

addBtn.addEventListener("click", addTask);
toggleModeBtn.addEventListener("click", toggleMode);

// إضافة مهمة
function addTask() {
  if (taskInput.value.trim() === "") return;

  const li = document.createElement("li");
  li.innerHTML = `
    <span ondblclick="startEdit(this)">${taskInput.value}</span>
    <div>
      <button class="edit" onclick="editTask(this)">Edit</button>
      <button class="delete" onclick="deleteTask(this)">Delete</button>
    </div>
  `;
  taskList.appendChild(li);
  taskInput.value = "";
}

// تعديل المهمة بزر Edit
function editTask(button) {
  const li = button.closest("li");
  const span = li.querySelector("span");
  startEdit(span);
}

// تعديل بالنقر المزدوج
function startEdit(span) {
  const li = span.closest("li");
  const input = document.createElement("input");
  input.type = "text";
  input.value = span.textContent;
  input.className = "edit-input";

  li.replaceChild(input, span);
  input.focus();

  input.addEventListener("blur", () => saveEdit(li, input));
  input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") saveEdit(li, input);
  });
}

// حفظ التعديل
function saveEdit(li, input) {
  const newSpan = document.createElement("span");
  newSpan.textContent = input.value.trim() || "Untitled Task";
  newSpan.setAttribute("ondblclick", "startEdit(this)");
  li.replaceChild(newSpan, input);
}

// حذف المهمة
function deleteTask(button) {
  button.closest("li").remove();
}

// تبديل الوضع الليلي
function toggleMode() {
  document.body.classList.toggle("dark");
  if (document.body.classList.contains("dark")) {
    toggleModeBtn.textContent = "☀️ Light Mode";
  } else {
    toggleModeBtn.textContent = "🌙 Dark Mode";
  }
}
