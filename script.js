const loginForm = document.getElementById("loginForm");

if(loginForm){

    loginForm.addEventListener("submit", function(event){

        event.preventDefault();

        const username = document.getElementById("username").value;

        const password = document.getElementById("password").value;

        if(username === "Student User" && password === "1234567"){

            localStorage.setItem("loggedIn", "true");

            window.location.href = "dashboard.html";

        }

        else{

            alert("Invalid username or password");

        }

    });

}



const protectedPages = [
    "dashboard.html",
    "addtask.html",
    "tasks.html",
    "tracker.html",
    "profile.html"
];

const currentPage = window.location.pathname.split("/").pop();

if(protectedPages.includes(currentPage)){

    if(localStorage.getItem("loggedIn") !== "true"){

        window.location.href = "index.html";

    }

}



const taskForm = document.getElementById("taskForm");

if(taskForm){

    taskForm.addEventListener("submit", function(event){

        event.preventDefault();

        const task = {

            name: document.getElementById("taskName").value,

            subject: document.getElementById("subject").value,

            dueDate: document.getElementById("dueDate").value,

            priority: document.getElementById("priority").value,

            status: document.getElementById("status").value,

            description: document.getElementById("description").value

        };

        let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

        tasks.push(task);

        localStorage.setItem("tasks", JSON.stringify(tasks));

        alert("Task Added Successfully!");

        taskForm.reset();

    });

}



const taskTableBody = document.getElementById("taskTableBody");

if(taskTableBody){

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    if(tasks.length === 0){

        taskTableBody.innerHTML = `

            <tr>

                <td colspan="6">

                    No current tasks available.

                </td>

            </tr>

        `;

    }

    tasks.forEach((task, index) => {

        const row = document.createElement("tr");

        const today = new Date();

        const dueDate = new Date(task.dueDate);

        dueDate.setHours(0,0,0,0);

        today.setHours(0,0,0,0);

        const timeDifference = dueDate - today;

        const daysRemaining = Math.floor(timeDifference / (1000 * 60 * 60 * 24));

        if(daysRemaining < 0){

            row.classList.add("overdue-task");

        }

        else if(daysRemaining <= 1){

            row.classList.add("urgent-task");

        }

        row.innerHTML = `

            <td>${task.name}</td>

            <td>${task.subject}</td>

            <td>${task.dueDate}</td>

            <td>${task.priority}</td>

            <td>

                <select onchange="updateStatus(${index}, this.value)">

                    <option value="Not Started" ${task.status === "Not Started" ? "selected" : ""}>

                        Not Started

                    </option>

                    <option value="In Progress" ${task.status === "In Progress" ? "selected" : ""}>

                        In Progress

                    </option>

                    <option value="Completed" ${task.status === "Completed" ? "selected" : ""}>

                        Completed

                    </option>

                </select>

            </td>

            <td>

                <button class="delete-btn" onclick="deleteTask(${index})">

                    Delete

                </button>

            </td>

        `;

        taskTableBody.appendChild(row);

    });

}



function updateStatus(index, newStatus){

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    let completedTasks = JSON.parse(localStorage.getItem("completedTasks")) || [];

    let totalCompleted = JSON.parse(localStorage.getItem("totalCompleted")) || 0;

    tasks[index].status = newStatus;

    if(newStatus === "Completed"){

        completedTasks.push(tasks[index]);

        totalCompleted++;

        tasks.splice(index, 1);

        localStorage.setItem("completedTasks", JSON.stringify(completedTasks));

        localStorage.setItem("totalCompleted", JSON.stringify(totalCompleted));

    }

    localStorage.setItem("tasks", JSON.stringify(tasks));

    location.reload();

}



function deleteTask(index){

    const confirmDelete = confirm("Are you sure you want to delete this task?");

    if(confirmDelete){

        let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

        tasks.splice(index, 1);

        localStorage.setItem("tasks", JSON.stringify(tasks));

        location.reload();

    }

}



const totalTasksElement = document.getElementById("totalTasks");

const completedTasksElement = document.getElementById("completedTasks");

const pendingTasksElement = document.getElementById("pendingTasks");

if(totalTasksElement){

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    let completedTasks = JSON.parse(localStorage.getItem("completedTasks")) || [];

    let totalCompleted = JSON.parse(localStorage.getItem("totalCompleted")) || 0;

    totalTasksElement.textContent = tasks.length + totalCompleted;

    completedTasksElement.textContent = completedTasks.length;

    pendingTasksElement.textContent = tasks.length;

}



const recentTasksContainer = document.getElementById("recentTasksContainer");

if(recentTasksContainer){

    recentTasksContainer.innerHTML = "";

    let completedTasks = JSON.parse(localStorage.getItem("completedTasks")) || [];

    if(completedTasks.length === 0){

        recentTasksContainer.innerHTML = `

            <p>No recent completed tasks.</p>

        `;

    }

    completedTasks.forEach(task => {

        const taskCard = document.createElement("div");

        taskCard.classList.add("recent-task-card");

        taskCard.innerHTML = `

            <h3>${task.name}</h3>

            <p>${task.subject}</p>

            <p>Status: Completed</p>

        `;

        recentTasksContainer.appendChild(taskCard);

    });

}



function clearRecentTasks(){

    localStorage.removeItem("completedTasks");

    location.reload();

}



const profileUsername = document.getElementById("profileUsername");

const profileCompletedTasks = document.getElementById("profileCompletedTasks");

const profilePendingTasks = document.getElementById("profilePendingTasks");

if(profileUsername){

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    let totalCompleted = JSON.parse(localStorage.getItem("totalCompleted")) || 0;

    profileCompletedTasks.textContent = totalCompleted;

    profilePendingTasks.textContent = tasks.length;

}



const completionPercentage = document.getElementById("completionPercentage");

const progressFill = document.getElementById("progressFill");

if(completionPercentage){

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    let totalCompleted = JSON.parse(localStorage.getItem("totalCompleted")) || 0;

    let total = tasks.length + totalCompleted;

    let percentage = 0;

    if(total > 0){

        percentage = Math.round((totalCompleted / total) * 100);

    }

    completionPercentage.textContent = percentage + "%";

    progressFill.style.width = percentage + "%";

}



const notificationsContainer = document.getElementById("notificationsContainer");

if(notificationsContainer){

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    const today = new Date();

    today.setHours(0,0,0,0);

    let hasNotifications = false;

    tasks.forEach(task => {

        const dueDate = new Date(task.dueDate);

        dueDate.setHours(0,0,0,0);

        const timeDifference = dueDate - today;

        const daysRemaining = Math.floor(timeDifference / (1000 * 60 * 60 * 24));

        if(daysRemaining <= 1){

            hasNotifications = true;

            const card = document.createElement("div");

            card.classList.add("notification-card");

            let warningMessage = "";

            if(daysRemaining < 0){

                card.classList.add("overdue");

                warningMessage = "⚠ Overdue";

            }

            else if(daysRemaining === 0){

                warningMessage = "⏰ Due Today";

            }

            else{

                warningMessage = "📅 Due Tomorrow";

            }

            card.innerHTML = `

                <h3>${task.name}</h3>

                <p>${task.subject}</p>

                <p>Due: ${task.dueDate}</p>

                <strong>${warningMessage}</strong>

            `;

            notificationsContainer.appendChild(card);

        }

    });

    if(!hasNotifications){

        notificationsContainer.innerHTML = `

            <p>No upcoming deadlines.</p>

        `;

    }

}



const darkModeToggle = document.getElementById("darkModeToggle");

if(localStorage.getItem("darkMode") === "enabled"){

    document.body.classList.add("dark-mode");

}

if(darkModeToggle){

    darkModeToggle.addEventListener("click", function(){

        document.body.classList.toggle("dark-mode");

        if(document.body.classList.contains("dark-mode")){

            localStorage.setItem("darkMode", "enabled");

        }

        else{

            localStorage.setItem("darkMode", "disabled");

        }

    });

}



function logout(){

    localStorage.removeItem("loggedIn");

    window.location.href = "index.html";

}



const togglePassword = document.getElementById("togglePassword");

const passwordField = document.getElementById("password");

if(togglePassword){

    togglePassword.addEventListener("change", function(){

        if(passwordField.type === "password"){

            passwordField.type = "text";

        }

        else{

            passwordField.type = "password";

        }

    });

}