document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("todoForm");
  const todoInput = document.getElementById("todoInput");
  const dateInput = document.getElementById("dateInput");
  const todoList = document.getElementById("todoList");
  const filterInput = document.getElementById("filterInput");

  // Add ToDo
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const task = todoInput.value.trim();
    const date = dateInput.value;

    if (task === "" || date === "") {
      alert("Please fill all fields!");
      return;
    }

    const li = document.createElement("li");
    li.innerHTML = `
      <span>${task} - <small>${date}</small></span>
      <button class="delete">X</button>
    `;

    todoList.appendChild(li);

    // Reset form
    todoInput.value = "";
    dateInput.value = "";
  });

  // Delete ToDo
  todoList.addEventListener("click", (e) => {
    if (e.target.classList.contains("delete")) {
      e.target.parentElement.remove();
    }
  });

  // Filter ToDo
  filterInput.addEventListener("keyup", () => {
    const filterValue = filterInput.value.toLowerCase();
    const items = todoList.getElementsByTagName("li");

    Array.from(items).forEach((item) => {
      const text = item.textContent.toLowerCase();
      item.style.display = text.includes(filterValue) ? "flex" : "none";
    });
  });
});
