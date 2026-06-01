const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", function(){

    const taskText = taskInput.value;

    if(taskText === ""){
        alert("Enter a task");
        return;
    }

    const li = document.createElement("li");

    li.innerHTML = `
        <span>${taskText}</span>

        <div>
            <button class="complete">✔</button>
            <button class="delete">❌</button>
        </div>
    `;

    taskList.appendChild(li);

    taskInput.value = "";

    li.querySelector(".complete").addEventListener("click", function(){
        li.classList.toggle("completed");
    });

    li.querySelector(".delete").addEventListener("click", function(){
        li.remove();
    });

});