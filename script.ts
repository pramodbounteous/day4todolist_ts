interface Task {
    title: string
    description: string
    time: number
    created: number
    status: "todo" | "inprogress" | "done"
}

let tasks: Task[] = JSON.parse(localStorage.getItem("tasks") || "[]")
let currentTaskIndex: number | null = null

function save(): void {
    localStorage.setItem("tasks", JSON.stringify(tasks))
}

function showHome(): void {
    document.getElementById("home")!.classList.remove("hidden")
    document.getElementById("add")!.classList.add("hidden")
    document.getElementById("detail")!.classList.add("hidden")
    render()
}

function showAdd(): void {
    document.getElementById("home")!.classList.add("hidden")
    document.getElementById("add")!.classList.remove("hidden")
    document.getElementById("detail")!.classList.add("hidden")
}

function showDetail(index: number): void {
    currentTaskIndex = index
    const task = tasks[index]

    document.getElementById("home")!.classList.add("hidden")
    document.getElementById("add")!.classList.add("hidden")
    document.getElementById("detail")!.classList.remove("hidden")

    document.getElementById("detailTitle")!.innerText = task.title
    document.getElementById("detailDesc")!.innerText = task.description
    document.getElementById("detailTime")!.innerText =
        "Time to finish: " + task.time + " minutes"

    ;(document.getElementById("detailStatus") as HTMLSelectElement).value =
        task.status
}

function addTask(): void {
    const title = (document.getElementById("addTitle") as HTMLInputElement).value
    const desc = (document.getElementById("addDesc") as HTMLInputElement).value
    const time = Number(
        (document.getElementById("addTime") as HTMLInputElement).value
    )

    if (!title || !time) return

    tasks.push({
        title,
        description: desc,
        time,
        created: Date.now(),
        status: "todo"
    })

    save()

    ;(document.getElementById("addTitle") as HTMLInputElement).value = ""
    ;(document.getElementById("addDesc") as HTMLInputElement).value = ""
    ;(document.getElementById("addTime") as HTMLInputElement).value = ""

    showHome()
}

function updateStatus(): void {
    if (currentTaskIndex === null) return

    tasks[currentTaskIndex].status = (
        document.getElementById("detailStatus") as HTMLSelectElement
    ).value as Task["status"]

    save()
    showHome()
}

function deleteTask(): void {
    if (currentTaskIndex === null) return

    tasks.splice(currentTaskIndex, 1)
    save()
    showHome()
}

function getColor(task: Task): "green" | "yellow" | "red" {
    const elapsed = (Date.now() - task.created) / 60000
    const remaining = task.time - elapsed
    const ratio = remaining / task.time

    if (ratio > 0.5) return "green"
    if (ratio > 0.25) return "yellow"
    return "red"
}

function render(): void {
    ;(["todo", "inprogress", "done"] as Task["status"][]).forEach(id => {
        document.getElementById(id)!.innerHTML = ""
    })

    tasks.forEach((task, index) => {
        const div = document.createElement("div")
        div.className = "task " + getColor(task)
        div.innerText = task.title
        div.onclick = () => showDetail(index)
        document.getElementById(task.status)!.appendChild(div)
    })
}

setInterval(render, 30000)
showHome()
