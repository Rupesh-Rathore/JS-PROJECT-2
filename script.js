let tasksData = {}

const toDo = document.querySelector('#toDo');
const progress = document.querySelector('#progress');
const done = document.querySelector('#done');
const columns = [toDo, progress, done];

let draggedEle = null; 

function addTask(title,desc,column){
    const div = document.createElement("div");
    div.classList.add("task");
    div.setAttribute("draggable","true");

    div.innerHTML=`<h1>${title}</h1>
                    <p>${desc}</p>
                    <button>Delete</button>`;
    column.appendChild(div);

    div.addEventListener("drag" , (e)=>{
        draggedEle = div;
    }   )

    const deleteBtn = div.querySelector("button");
    deleteBtn.addEventListener("click",()=>{
        div.remove();
        updateTaskCount();
    })

    return div;
}

function updateTaskCount(){
    columns.forEach(col =>{
    const tasks = col.querySelectorAll(".task");
    const count = col.querySelector(".right");

    tasksData[col.id] = Array.from(tasks).map(task =>{
        return{
            title: task.querySelector("h1").innerText,
            desc: task.querySelector("p").innerText
        }
    })

    localStorage.setItem("tasks", JSON.stringify(tasksData));
    count.innerText = tasks.length;
})
}

if (localStorage.getItem("tasks")){
    const data = JSON.parse(localStorage.getItem("tasks"));

    for(const col in data){
        const column = document.querySelector(`#${col}`);
        data[col].forEach(task =>{
            addTask(task.title, task.desc, column);
        })

        updateTaskCount();
    }
}

const tasks = document.querySelectorAll('.task');

tasks.forEach(task =>{
    task.addEventListener("drag", (e)=>{
        draggedEle = task;
    })
})

function addDragEventsOnColumn(column){
    column.addEventListener("dragenter", (e) =>{
        e.preventDefault();
        column.classList.add("hover-over");
    });
    column.addEventListener("dragleave", (e) =>{
        e.preventDefault();
        column.classList.remove("hover-over");
    });
    column.addEventListener("dragover" , (e)=>{
        e.preventDefault();
    });
    column.addEventListener("drop", (e)=>{
        e.preventDefault();
        column.appendChild(draggedEle);
        column.classList.remove("hover-over");

        updateTaskCount();

    })

}

addDragEventsOnColumn(toDo);
addDragEventsOnColumn(progress);
addDragEventsOnColumn(done);

const toggleModalButton = document.querySelector("#toggle-modal");
const modalBg = document.querySelector(".modal .bg");
const modal = document.querySelector(".modal");
const addTaskBtn = document.querySelector("#add-new-task");

toggleModalButton.addEventListener("click", ()=>{
    modal.classList.add("active");
})

modalBg.addEventListener("click", () =>{
    modal.classList.remove("active");
})

addTaskBtn.addEventListener("click" , ()=>{
    const taskTitile = document.querySelector("#task-title-input").value;
    const taskDescription = document.querySelector("#task-desc-input").value;

    addTask(taskTitile, taskDescription, toDo);
    updateTaskCount();

    document.querySelector("#task-title-input").value = "";
    document.querySelector("#task-desc-input").value = "";

    modal.classList.remove("active");
})