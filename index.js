let input = document.getElementById("input");
let taskList = document.getElementById("tasklist");


function addTask() {
    let taskText = input.value.trim();
    if (taskText === "") return;

    let taskDiv = document.createElement("div");
    taskDiv.classList.add("task");

  
    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.style.width = "15px"; 
checkbox.style.height = "15px";
checkbox.style.appearance = "none";
checkbox.style.border = "2px solid black";
checkbox.style.borderRadius = "40px";

    const span = document.createElement("span");
    span.textContent = taskText;
    span.style.marginLeft = "10px";

   
    checkbox.addEventListener("change", function () {
        span.style.textDecoration = checkbox.checked ? "line-through" : "none";
    });

    taskDiv.appendChild(checkbox);
    taskDiv.appendChild(span);

    taskList.appendChild(taskDiv);

   
    input.value = "";
}


document.addEventListener("click", function (event) {
    if (event.target !== input && input.value.trim() !== "") {
        addTask();
    }
});


input.addEventListener("click", function (event) {
    event.stopPropagation();
});