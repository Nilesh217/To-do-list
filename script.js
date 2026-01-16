// Select elements
const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Add click event to the button
addBtn.addEventListener("click", () => {
  const taskText = taskInput.value.trim();

  // Check if input is empty
  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  // Create a new list item
  const newTask = document.createElement("li");

  // Create span for task text
  const taskSpan = document.createElement("span");
  taskSpan.textContent = taskText;

  // Create delete (cross) button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "✖";
  deleteBtn.className = "delete-btn";

  // Remove task when cross is clicked
  deleteBtn.addEventListener("click", () => {
    taskList.removeChild(newTask);
  });

  // Append text and button to li
  newTask.appendChild(taskSpan);
  newTask.appendChild(deleteBtn);

  // Add li to the list
  taskList.appendChild(newTask);

  // Clear the input
  taskInput.value = "";
});
