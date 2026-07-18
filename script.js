const createTaskBtn = document.querySelector(".create-task");
const form = document.querySelector("form");
const formCross = document.querySelector("form .cross");
const tasks = document.querySelector(".tasks");
const themeSwitch = document.querySelector("nav i");
const darkElements = document.querySelector("body");
let update = false;
let updateTaskIndex = -1;
let tasksArr = [
  {
    id: 1,
    taskTitle: "Buy Milk",
    taskCategory: "shopping",
    taskComplete: false,
  },
  {
    id: 2,
    taskTitle: "Finish Homework",
    taskCategory: "study",
    taskComplete: false,
  },
  {
    id: 3,
    taskTitle: "Gym Workout",
    taskCategory: "fitness",
    taskComplete: false,
  },
  {
    id: 4,
    taskTitle: "Fix Bug",
    taskCategory: "coding",
    taskComplete: false,
  },
  {
    id: 5,
    taskTitle: "Pay Bills",
    taskCategory: "finance",
    taskComplete: false,
  },
];

localStorage.setItem("tasksArr", JSON.stringify(tasksArr));

let ui = () => {
  tasks.innerHTML = "";
  tasksArr = JSON.parse(localStorage.getItem("tasksArr"));
  tasksArr.forEach((task) => {
    if (task.taskComplete) {
      tasks.innerHTML += `<div id="${task.id}" class="task completed">
        <h1>${task.taskTitle}</h1>
        <h4>category : ${task.taskCategory}</h4>
        <div class="options">
          <button class="edit">Edit</button>
          <button class="complete">Complete</button>
          <button class="delete">Delete</button>
        </div>
      </div>`;
    } else {
      tasks.innerHTML += `<div id="${task.id}" class="task">
        <h1>${task.taskTitle}</h1>
        <h4>category : ${task.taskCategory}</h4>
        <div class="options">
          <button class="edit">Edit</button>
          <button class="complete">Complete</button>
          <button class="delete">Delete</button>
        </div>
      </div>`;
    }
  });
};

ui();

createTaskBtn.addEventListener("click", () => {
  form.style.display = "flex";
  form[0].focus();
});

formCross.addEventListener("click", () => {
  form.style.display = "none";
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const inp = document.querySelector("input");
  const taskTitle = inp.value;
  const category = document.querySelector("#category");
  const taskCategory = category.value;
  let id;
  if (tasksArr.length == 0) id = 1;
  else id = tasksArr[tasksArr.length - 1].id + 1 || 1;

  if (taskTitle.trim() === "") {
    alert("don't leave fields blank");
    return;
  }

  if (update) {
    tasksArr[updateTaskIndex].taskTitle = taskTitle;
    tasksArr[updateTaskIndex].taskCategory = taskCategory;
    console.log(tasksArr[updateTaskIndex]);
    localStorage.setItem("tasksArr", JSON.stringify(tasksArr));
    update = false;
    updateTaskIndex = -1;
    form.style.display = "none";
    ui();
    return;
  }

  tasksArr.push({ id, taskTitle, taskCategory });
  localStorage.setItem("tasksArr", JSON.stringify(tasksArr));
  form.reset();
  form.style.display = "none";
  console.log(tasks);
  ui();
});

tasks.addEventListener("click", (event) => {
  let currentTaskId = event.target.closest(".task").getAttribute("id");
  updateTaskIndex = tasksArr.findIndex((task) => {
    return task.id == currentTaskId;
  });

  let tag = event.target.innerHTML;
  console.log(tasksArr[0].id);

  console.log(tag);

  if (tag == "Complete") {
    let currentTask = event.target.closest(".task");
    tasksArr[updateTaskIndex].taskComplete = true;
    localStorage.setItem("tasksArr", JSON.stringify(tasksArr));
    ui();
    console.log(tasksArr[updateTaskIndex]);
  } else if (tag == "Delete") {
    tasksArr.splice(updateTaskIndex, 1);
    localStorage.setItem("tasksArr", JSON.stringify(tasksArr));
    ui();
  } else if (tag == "Edit") {
    let title = tasksArr[updateTaskIndex].taskTitle;
    form[0].value = title;
    form.style.display = "flex";
    update = true;
  }
});

themeSwitch.addEventListener("click", () => {
  darkElements.classList.toggle("dark-theme");
  themeSwitch.classList.toggle("ri-sun-fill");
});
