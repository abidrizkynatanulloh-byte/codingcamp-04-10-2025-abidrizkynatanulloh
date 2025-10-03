document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("todo-form");
  const todoInput = document.getElementById("todo-input");
  const dateInput = document.getElementById("date-input");
  const todoList = document.getElementById("todo-list");
  const filterInput = document.getElementById("filter-input");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const todoText = todoInput.value.trim();
    const todoDate = dateInput.value;

    if (todoText === "" || todoDate === "") {
      alert("Isi kegiatan dan tanggal!");
      return;
    }

    const li = document.createElement("li");
    li.innerHTML = `
      <span>${todoText} - <small>${todoDate}</small></span>
      <button class="delete-btn">Hapus</button>
    `;

    todoList.appendChild(li);

    
    todoInput.value = "";
    dateInput.value = "";

    
    li.querySelector(".delete-btn").addEventListener("click", () => {
      li.remove();
    });
  });

  filterInput.addEventListener("keyup", () => {
    const keyword = filterInput.value.toLowerCase();
    const items = todoList.getElementsByTagName("li");

    Array.from(items).forEach((item) => {
      const text = item.innerText.toLowerCase();
      if (text.includes(keyword)) {
        item.style.display = "flex";
      } else {
        item.style.display = "none";
      }
    });
  });
});
