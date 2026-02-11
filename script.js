const add = document.querySelector(".btn");
const newlist = document.querySelector("#addtask");
const pending = document.querySelector(".pendingdiv");
const pendingli = document.querySelector(".pendingtask");
const future = document.querySelector(".futurediv");
const futureli = document.querySelector(".futureli");

// Load tasks from localStorage or initialize empty array
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Function to save tasks to localStorage
function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Function to check and toggle heading visibility
function updateHeadings() {
  const hasPending = tasks.some(task => task.category === 'pending');
  const hasFuture = tasks.some(task => task.category === 'future');
  pending.style.display = hasPending ? 'block' : 'none';
  future.style.display = hasFuture ? 'block' : 'none';
}

// Function to create a task element from a task object
function createTaskElement(task, index) {
  const li = document.createElement("li");
  const input = document.createElement("input");
  const dateinput = document.createElement("input");

  input.type = "text";
  input.placeholder = "Enter task";
  input.classList.add("input");
  input.value = task.text;
  li.appendChild(input);
  

  // date add to each task 
  dateinput.type = "date";
  dateinput.classList.add("date");
  dateinput.value = task.date;
  li.appendChild(dateinput);

  // Set category based on date
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (task.date) {
    const taskdate = new Date(task.date);
    taskdate.setHours(0, 0, 0, 0);
    if (today.getTime() > taskdate.getTime()) {
      task.category = 'pending';
    } else if (today.getTime() < taskdate.getTime()) {
      task.category = 'future';
    } else {
      task.category = 'today';
    }
  } else {
    task.category = 'today';
  }
  
  // Append to correct list
  if (task.category === 'pending') {
    pendingli.appendChild(li);
  } else if (task.category === 'future') {
    futureli.appendChild(li);
  } else {
    newlist.appendChild(li);
  }

  // Update task on input change and save only if text is not empty
  input.addEventListener("input", () => {
    task.text = input.value;
    if (task.text.trim() !== '') {
      saveTasks();
    }
  });

  // filter for pending, today and future task through date entered by the user
  dateinput.addEventListener("change", () => {
    task.date = dateinput.value;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (!dateinput.value) {
      task.category = 'today';
      newlist.appendChild(li);
      updateHeadings(); // Update after move
      return;
    }
    const taskdate = new Date(dateinput.value);
    taskdate.setHours(0, 0, 0, 0);
    if (today.getTime() > taskdate.getTime()) {
      task.category = 'pending';
      pendingli.appendChild(li);
    } else if (today.getTime() < taskdate.getTime()) {
      task.category = 'future';
      futureli.appendChild(li);
    } else {
      task.category = 'today';
      newlist.appendChild(li);
    }
    updateHeadings(); // Update after move
    if (task.text.trim() !== '') {
      saveTasks();
    }
  });

  // creation of button to show that task is completed
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.classList.add("checkbox");
  checkbox.checked = task.completed;
  if (task.completed) {
    input.classList.add("strike");
    dateinput.disabled = true;
  }
  checkbox.addEventListener("change", () => {
    task.completed = checkbox.checked;
    if (checkbox.checked) {
      input.classList.add("strike");
      dateinput.disabled = true;
    } else {
      input.classList.remove("strike");
      dateinput.disabled = false;
    }
    if (task.text.trim() !== '') {
      saveTasks();
    }
  });
  li.appendChild(checkbox);

  // delete button for deleting the task
  const deletebtn = document.createElement("img");
  deletebtn.src = "images/del.png";
  deletebtn.classList.add("delbimg")
  li.appendChild(deletebtn);
  deletebtn.addEventListener("click", () => {
    tasks.splice(index, 1);
    saveTasks();
    li.remove();
    updateHeadings(); // Update after delete
  });

  return li;
}

// Load existing tasks on page load (only if they have text)
// First, filter out empty tasks to avoid issues
tasks = tasks.filter(task => task.text && task.text.trim() !== '');
saveTasks();  // Save the cleaned array once

// Initially hide headings
pending.style.display = 'none';
future.style.display = 'none';

// Now create elements for the remaining tasks (headings stay hidden initially)
tasks.forEach((task, index) => {
  createTaskElement(task, index);
});

try {
  add.addEventListener("click", () => {
    // Create a temporary task object (not saved yet)
    const task = {
      text: '',
      date: '',
      completed: false,
      category: 'today'
    };
    // Temporarily add to tasks array (will be saved only on user input)
    tasks.push(task);
    // Create the DOM element
    createTaskElement(task, tasks.length - 1);
  });
} catch (error) {
  console.log("the function does not working", error.message);
}
console.log("i am here");