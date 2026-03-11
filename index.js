function addTaskFn() {
    
    let inputTask = document.getElementById("text");
    if(inputTask.value?.trim() === ""){
        alert("Please provide a task first !");
        return;
    }

    let taskList = document.getElementById("temp");

    let li = document.createElement("li");
    li.textContent = inputTask.value;

    inputTask.value="";

     li.addEventListener("click",function(){
        li.classList.toggle("completed");
     });

    taskList.appendChild(li);

    let deletebtn = document.createElement("button");
    deletebtn.textContent = "Delete";

    deletebtn.classList.toggle("taskDelBtn");

     deletebtn.addEventListener("click",function(){
        li.remove();
     });
    li.appendChild(deletebtn);

}
