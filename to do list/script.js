function addTask() {
    const input = document.getElementById("taskInput");
    const taskText = input.value.trim();

    if (taskText === "") {
        alert("Enter a task");
        return;
    }

    const li = document.createElement("li");

    li.innerHTML = `
        <span>${taskText}</span>
        <button onclick="markDone(this)">✔</button>
    `;

    document.getElementById("pendingList").appendChild(li);
    input.value = "";
}

function markDone(button) {
    const li = button.parentElement;

    li.innerHTML = `
        <span>${li.querySelector("span").innerText}</span>
        <button onclick="markUndone(this)">↩</button>
    `;

    document.getElementById("doneList").appendChild(li);
}

function markUndone(button) {
    const li = button.parentElement;

    li.innerHTML = `
        <span>${li.querySelector("span").innerText}</span>
        <button onclick="markDone(this)">✔</button>
    `;

    document.getElementById("pendingList").appendChild(li);
}
