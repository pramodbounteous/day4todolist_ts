"use strict";
let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
let currentTaskIndex = null;
function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
function showHome() {
    document.getElementById("home").classList.remove("hidden");
    document.getElementById("add").classList.add("hidden");
    document.getElementById("detail").classList.add("hidden");
    render();
}
function showAdd() {
    document.getElementById("home").classList.add("hidden");
    document.getElementById("add").classList.remove("hidden");
    document.getElementById("detail").classList.add("hidden");
}
function showDetail(index) {
    currentTaskIndex = index;
    const task = tasks[index];
    document.getElementById("home").classList.add("hidden");
    document.getElementById("add").classList.add("hidden");
    document.getElementById("detail").classList.remove("hidden");
    document.getElementById("detailTitle").innerText = task.title;
    document.getElementById("detailDesc").innerText = task.description;
    document.getElementById("detailTime").innerText =
        "Time to finish: " + task.time + " minutes";
    document.getElementById("detailStatus").value =
        task.status;
}
function addTask() {
    const title = document.getElementById("addTitle").value;
    const desc = document.getElementById("addDesc").value;
    const time = Number(document.getElementById("addTime").value);
    if (!title || !time)
        return;
    tasks.push({
        title,
        description: desc,
        time,
        created: Date.now(),
        status: "todo"
    });
    save();
    document.getElementById("addTitle").value = "";
    document.getElementById("addDesc").value = "";
    document.getElementById("addTime").value = "";
    showHome();
}
function updateStatus() {
    if (currentTaskIndex === null)
        return;
    tasks[currentTaskIndex].status = document.getElementById("detailStatus").value;
    save();
    showHome();
}
function deleteTask() {
    if (currentTaskIndex === null)
        return;
    tasks.splice(currentTaskIndex, 1);
    save();
    showHome();
}
function getColor(task) {
    const elapsed = (Date.now() - task.created) / 60000;
    const remaining = task.time - elapsed;
    const ratio = remaining / task.time;
    if (ratio > 0.5)
        return "green";
    if (ratio > 0.25)
        return "yellow";
    return "red";
}
function render() {
    ;
    ["todo", "inprogress", "done"].forEach(id => {
        document.getElementById(id).innerHTML = "";
    });
    tasks.forEach((task, index) => {
        const div = document.createElement("div");
        div.className = "task " + getColor(task);
        div.innerText = task.title;
        div.onclick = () => showDetail(index);
        document.getElementById(task.status).appendChild(div);
    });
}
setInterval(render, 30000);
showHome();
