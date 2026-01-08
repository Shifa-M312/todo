// script

let taskInput = document.getElementById("taskInput");
let addTaskBtn = document.getElementById("addTaskBtn");
let editTaskBtn = document.getElementById("editTaskBtn");
let deleteBtn = document.getElementById("deleteBtn");
let taskList = document.getElementById("taskList");

let selectedTask = null;

// Add Task

addTaskBtn.addEventListener("click", function () {
  let taskText = taskInput.value.trim();

  // Stop if input is empty
  if (taskText === "") {
    alert("Please enter a task");
    return;
  }

  //a new list item
  let li = document.createElement("li");
  li.textContent = taskText;
  li.className = "list-group-item";

  // Select task
  li.addEventListener("click", function () {
    if (selectedTask) {
      selectedTask.classList.remove("selected");
    }
    li.classList.add("selected");
    selectedTask = li;
  });

  // Mark task completed 
  li.addEventListener("dblclick", function () {
    li.classList.toggle("completed");
  });

  // Add the new task
  taskList.appendChild(li);

  // Clear input
  taskInput.value = "";
});


// Edit 

editTaskBtn.addEventListener("click", function () {
  if (selectedTask) {
    let newTask = prompt("Edit task:", selectedTask.textContent);
    if (newTask && newTask.trim() !== "") {
      selectedTask.textContent = newTask.trim();
    }
  } else {
    alert("Please select a task to edit");
  }
});


// Delete 

deleteBtn.addEventListener("click", function () {
  if (selectedTask) {
    taskList.removeChild(selectedTask);
    selectedTask = null;
  } else {
    alert("Please select a task to delete");
  }
});