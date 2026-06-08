document.getElementById("contactForm").addEventListener("submit", function(event) {

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if (name === "" || email === "") {
        event.preventDefault();
        document.getElementById("error").innerText =
            "Please fill all required fields!";
    } else {
        alert("Form Submitted Successfully!");
    }

});
function addTask() {

    let taskInput = document.getElementById("taskInput");
    let taskText = taskInput.value;

    if(taskText === ""){
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");
    li.innerHTML = taskText +
    ' <button onclick="this.parentElement.remove()">Delete</button>';

    document.getElementById("taskList").appendChild(li);

    taskInput.value = "";
}