const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

function addTask() {
  if (taskInput.value.trim() === "") {
    Swal.fire({
      icon: "warning",
      title: "Oops!",
      text: "Please write a task first 😅"
    });
    return;
  }

  const li = document.createElement("li");

  const span = document.createElement("span");
  span.innerText = "📌 " + taskInput.value;

  span.onclick = () => {
    li.classList.toggle("completed");
    Swal.fire({
      icon: "success",
      title: "Done!",
      text: "Task marked as completed ✅",
      timer: 900,
      showConfirmButton: false
    });
  };

  const actions = document.createElement("div");
  actions.className = "actions";

  const editIcon = document.createElement("i");
  editIcon.className = "fas fa-edit";
  editIcon.onclick = () => {
    Swal.fire({
      title: "Edit Task",
      input: "text",
      inputValue: span.innerText.replace("📌 ", ""),
      showCancelButton: true
    }).then(result => {
      if (result.isConfirmed && result.value !== "") {
        span.innerText = "📌 " + result.value;
      }
    });
  };

  const deleteIcon = document.createElement("i");
  deleteIcon.className = "fas fa-trash";
  deleteIcon.onclick = () => {
    Swal.fire({
      title: "Delete?",
      text: "This task will be removed!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33"
    }).then(result => {
      if (result.isConfirmed) {
        li.remove();
        Swal.fire("Deleted!", "Task removed 🗑️", "success");
      }
    });
  };

  actions.appendChild(editIcon);
  actions.appendChild(deleteIcon);

  li.appendChild(span);
  li.appendChild(actions);
  taskList.appendChild(li);

  taskInput.value = "";
}
