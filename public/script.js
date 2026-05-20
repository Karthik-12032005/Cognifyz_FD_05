async function addTask(){

    const taskInput = document.getElementById("taskInput");

    const task = taskInput.value;

    if(task === ""){
        alert("Please enter a task");
        return;
    }

    await fetch("/add-task", {
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({ task })
    });

    location.reload();
}

async function deleteTask(id){

    await fetch(`/delete-task/${id}`, {
        method:"DELETE"
    });

    location.reload();
}

async function updateTask(id, oldTask){

    const updatedTask = prompt("Edit Task", oldTask);

    if(updatedTask === null || updatedTask === ""){
        return;
    }

    await fetch(`/update-task/${id}`, {
        method:"PUT",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({ updatedTask })
    });

    location.reload();
}