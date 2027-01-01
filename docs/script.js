console.log("===== script.js starts =====");

// Get the HTML elements by their id
const taskInput = document.querySelector("#task-input");
const highButton = document.querySelector("#high-button");
const mediumButton = document.querySelector("#medium-button");
const lowButton = document.querySelector("#low-button");
const addButton = document.querySelector("#add-button");
const addMessage = document.querySelector("#add-message");

const numberInput = document.querySelector("#number-input");
const tickButton = document.querySelector("#tick-button");
const deleteButton = document.querySelector("#delete-button");
const changeMessage = document.querySelector("#change-message");

const allButton = document.querySelector("#all-button");
const pendingButton = document.querySelector("#pending-button");
const completedButton = document.querySelector("#completed-button");

const totalCount = document.querySelector("#total-count");
const pendingCount = document.querySelector("#pending-count");
const completedCount = document.querySelector("#completed-count");
const progressText = document.querySelector("#progress-text");
const progressBar = document.querySelector("#progress-bar");
const taskList = document.querySelector("#task-list");
const listNote = document.querySelector("#list-note");

console.log("Step 1: HTML elements found");

// Array of objects, one object for each task
let tasks = [
  { name: "Read HTML notes", priority: "Low", isDone: true },
  { name: "Practise CSS Flexbox", priority: "Medium", isDone: false },
  { name: "Complete JavaScript loops", priority: "High", isDone: false }
];

// The priority and filter selected now
let selectedPriority = "Medium";
let selectedFilter = "All";

console.log("Step 2: data is ready. Number of tasks:", tasks.length);
console.log(tasks);

// Counts the completed tasks
function countCompleted() {
  let count = 0;
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].isDone) {
      count += 1;
    }
  }
  return count;
}

// Returns the completed percentage as a whole number
function calculatePercent(completed, total) {
  if (total === 0) {
    return 0;
  }
  const amount = completed * 100;
  return (amount - amount % total) / total;
}

// Checks if a task should be shown for the selected filter
function matchesFilter(task) {
  if (selectedFilter === "Pending") {
    return !task.isDone;
  } else if (selectedFilter === "Completed") {
    return task.isDone;
  } else {
    return true;
  }
}

// Checks if the typed task number is in the list
function taskExists(number) {
  let found = false;
  for (let i = 0; i < tasks.length; i++) {
    if (i + 1 == number) {
      found = true;
    }
  }
  return found;
}

// Shows the total, pending and completed counts
function showCounts(completed, total) {
  totalCount.textContent = total;
  completedCount.textContent = completed;
  pendingCount.textContent = total - completed;
  console.log("Total:", total, "Pending:", total - completed, "Completed:", completed);
}

// Shows the percentage and fills the progress bar
function showProgress(percent) {
  progressText.textContent = percent + "%";
  progressBar.textContent = "";

  for (let i = 1; i <= 10; i++) {
    if (i * 10 <= percent) {
      const fullPart = document.createElement("b");
      progressBar.append(fullPart);
    } else {
      const emptyPart = document.createElement("span");
      progressBar.append(emptyPart);
    }
  }
  console.log("Progress:", percent + "%");
}

// Highlights the selected priority and filter buttons
function showButtons() {
  highButton.disabled = selectedPriority === "High";
  mediumButton.disabled = selectedPriority === "Medium";
  lowButton.disabled = selectedPriority === "Low";

  allButton.disabled = selectedFilter === "All";
  pendingButton.disabled = selectedFilter === "Pending";
  completedButton.disabled = selectedFilter === "Completed";
}

// Creates the coloured priority label
function makePriorityLabel(priority) {
  let label;
  if (priority === "High") {
    label = document.createElement("b");
  } else if (priority === "Medium") {
    label = document.createElement("span");
  } else {
    label = document.createElement("small");
  }
  label.textContent = priority;
  return label;
}

// Adds one task row to the list
function addTaskRow(task, number) {
  let box = "⬜";
  if (task.isDone) {
    box = "✅";
  }

  const row = document.createElement("li");
  row.textContent = number + ". " + box + " " + task.name;
  row.append(makePriorityLabel(task.priority));
  taskList.append(row);
  console.log("Row:", number, box, task.name, "-", task.priority);
}

// Shows all the tasks that match the filter
function showTasks() {
  let rows = 0;
  taskList.textContent = "";

  for (let i = 0; i < tasks.length; i++) {
    if (matchesFilter(tasks[i])) {
      addTaskRow(tasks[i], i + 1);
      rows += 1;
    }
  }

  if (rows === 0) {
    listNote.textContent = "No tasks to show here.";
  } else {
    listNote.textContent = "";
  }
  console.log("Filter:", selectedFilter, "Rows shown:", rows);
}

// Updates everything on the page
function renderPage() {
  console.log("renderPage: drawing the page");
  const total = tasks.length;
  const completed = countCompleted();
  const percent = calculatePercent(completed, total);

  showCounts(completed, total);
  showProgress(percent);
  showButtons();
  showTasks();
}

// Adds a new task to the array
function addTask() {
  console.log("===== Add task clicked =====");
  const text = taskInput.value.trim();
  console.log("Text typed:", text);

  if (text === "") {
    addMessage.textContent = "Type a task first.";
    console.log("Blank task: stopped");
    return;
  }

  const newTask = { name: text, priority: selectedPriority, isDone: false };
  tasks.push(newTask);
  console.log("New task saved:", newTask);

  taskInput.value = "";
  selectedFilter = "All";
  addMessage.textContent = "Added: " + text;
  renderPage();
}

// Marks a task as completed, or back to pending
function tickTask() {
  console.log("===== Tick clicked =====");
  const number = numberInput.value.trim();
  console.log("Task number typed:", number);

  if (!taskExists(number)) {
    changeMessage.textContent = "Type a task number from the list.";
    console.log("No task with this number: stopped");
    return;
  }

  const newTasks = [];
  for (let i = 0; i < tasks.length; i++) {
    const task = tasks[i];
    if (i + 1 == number) {
      newTasks.push({ name: task.name, priority: task.priority, isDone: !task.isDone });
      changeMessage.textContent = "Changed: " + task.name;
      console.log("Changed:", task.name, "isDone was", task.isDone, "and is now", !task.isDone);
    } else {
      newTasks.push(task);
    }
  }
  tasks = newTasks;

  numberInput.value = "";
  renderPage();
}

// Removes a task from the array
function deleteTask() {
  console.log("===== Delete clicked =====");
  const number = numberInput.value.trim();
  console.log("Task number typed:", number);

  if (!taskExists(number)) {
    changeMessage.textContent = "Type a task number from the list.";
    console.log("No task with this number: stopped");
    return;
  }

  const newTasks = [];
  for (let i = 0; i < tasks.length; i++) {
    if (i + 1 == number) {
      changeMessage.textContent = "Deleted: " + tasks[i].name;
      console.log("Deleted:", tasks[i].name);
    } else {
      newTasks.push(tasks[i]);
    }
  }
  tasks = newTasks;

  numberInput.value = "";
  renderPage();
}

// Saves the selected priority
function choosePriority(priority) {
  selectedPriority = priority;
  console.log("Priority chosen:", selectedPriority);
  showButtons();
}

// Runs when High is clicked
function chooseHigh() {
  choosePriority("High");
}

// Runs when Medium is clicked
function chooseMedium() {
  choosePriority("Medium");
}

// Runs when Low is clicked
function chooseLow() {
  choosePriority("Low");
}

// Saves the selected filter and updates the page
function chooseFilter(filter) {
  console.log("===== Filter clicked =====");
  selectedFilter = filter;
  renderPage();
}

// Runs when All is clicked
function showAll() {
  chooseFilter("All");
}

// Runs when Pending is clicked
function showPending() {
  chooseFilter("Pending");
}

// Runs when Completed is clicked
function showCompleted() {
  chooseFilter("Completed");
}

// Run a function when each button is clicked
addButton.addEventListener("click", addTask);
tickButton.addEventListener("click", tickTask);
deleteButton.addEventListener("click", deleteTask);

highButton.addEventListener("click", chooseHigh);
mediumButton.addEventListener("click", chooseMedium);
lowButton.addEventListener("click", chooseLow);

allButton.addEventListener("click", showAll);
pendingButton.addEventListener("click", showPending);
completedButton.addEventListener("click", showCompleted);

console.log("Step 3: buttons are connected");

// Show the page for the first time
renderPage();
console.log("===== The app is ready =====");
