
// =======================
// GRADE CALCULATOR
// =======================

function checkGrade() {
    let grade = Number(document.getElementById("grade").value);
    let result = "";

    if (grade >= 90) result = "🌟 Excellent!";
    else if (grade >= 70) result = "✅ Great job!";
    else if (grade >= 50) result = "🙂 You passed!";
    else result = "📖 Keep studying!";

    document.getElementById("result").innerText = result;
}


// =======================
// POMODORO TIMER
// =======================

let studyTime = 25 * 60;
let breakTime = 5 * 60;

let timeLeft = studyTime;
let timer = null;
let isStudy = true;

function updateTimerDisplay() {
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    if (seconds < 10) seconds = "0" + seconds;

    document.getElementById("time").innerText = `${minutes}:${seconds}`;

    document.getElementById("mode").innerText =
        isStudy ? "📚 Study Session" : "☕ Break Time";
}

function startTimer() {
    if (timer) return;

    timer = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();

        if (timeLeft <= 0) {
            clearInterval(timer);
            timer = null;

            isStudy = !isStudy;
            timeLeft = isStudy ? studyTime : breakTime;

            alert(isStudy ? "Back to studying!" : "Take a break!");

            startTimer();
        }
    }, 1000);
}

function pauseTimer() {
    clearInterval(timer);
    timer = null;
}

function resetTimer() {
    pauseTimer();
    isStudy = true;
    timeLeft = studyTime;
    updateTimerDisplay();
}

updateTimerDisplay();


// =======================
// EXAM COUNTDOWN
// =======================

let exams = JSON.parse(localStorage.getItem("exams")) || [];

function addExam() {
    let name = document.getElementById("examName").value;
    let date = document.getElementById("examDate").value;

    if (!name || !date) {
        alert("Please enter exam name and date");
        return;
    }

    exams.push({ name, date });

    document.getElementById("examName").value = "";
    document.getElementById("examDate").value = "";

    saveExams();
    renderExams();
}

function saveExams() {
    localStorage.setItem("exams", JSON.stringify(exams));
}

function renderExams() {
    let list = document.getElementById("examList");
    list.innerHTML = "";

    let today = new Date();
    today.setHours(0,0,0,0);

    exams.forEach(exam => {
        let examDay = new Date(exam.date);
        examDay.setHours(0,0,0,0);

        let diff = Math.ceil((examDay - today) / (1000 * 60 * 60 * 24));

        let status =
            diff > 1 ? `${diff} days left` :
            diff === 1 ? "1 day left" :
            diff === 0 ? "📌 Today" :
            "❌ Passed";

        let div = document.createElement("div");
        div.style.marginTop = "10px";
        div.style.padding = "10px";
        div.style.borderRadius = "12px";
        div.style.background = "rgba(255,255,255,0.15)";

        div.innerHTML = `<strong>${exam.name}</strong><br>${status}`;

        list.appendChild(div);
    });
}

renderExams();


// =======================
// 📝 REVISION PLANNER
// =======================

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function addTask() {
    let input = document.getElementById("taskInput");
    let text = input.value.trim();

    if (!text) {
        alert("Please enter a task");
        return;
    }

    tasks.push({ text, done: false });
    input.value = "";

    saveTasks();
    renderTasks();
}

function toggleTask(index) {
    tasks[index].done = !tasks[index].done;

    saveTasks();
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);

    saveTasks();
    renderTasks();
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        let div = document.createElement("div");

        div.style.marginTop = "10px";
        div.style.padding = "10px";
        div.style.borderRadius = "12px";
        div.style.display = "flex";
        div.style.justifyContent = "space-between";
        div.style.alignItems = "center";
        div.style.background = "rgba(255,255,255,0.15)";

        div.innerHTML = `
            <span onclick="toggleTask(${index})"
                  style="cursor:pointer; text-decoration:${task.done ? 'line-through' : 'none'}">
                ${task.text}
            </span>

            <button onclick="deleteTask(${index})" style="width:auto;padding:5px 10px;">
                ❌
            </button>
        `;

        list.appendChild(div);
    });
}

renderTasks();


// =======================
// 🎯 DAILY GOALS
// =======================

let goals = JSON.parse(localStorage.getItem("goals")) || [];

function addGoal() {
    let input = document.getElementById("goalInput");
    let text = input.value.trim();

    if (!text) {
        alert("Please enter a goal");
        return;
    }

    goals.push({ text, done: false });
    input.value = "";

    saveGoals();
    renderGoals();
}

function toggleGoal(index) {
    goals[index].done = !goals[index].done;

    saveGoals();
    renderGoals();
}

function deleteGoal(index) {
    goals.splice(index, 1);

    saveGoals();
    renderGoals();
}

function saveGoals() {
    localStorage.setItem("goals", JSON.stringify(goals));
}

function renderGoals() {
    let list = document.getElementById("goalList");
    list.innerHTML = "";

    goals.forEach((goal, index) => {
        let div = document.createElement("div");

        div.style.marginTop = "10px";
        div.style.padding = "10px";
        div.style.borderRadius = "12px";
        div.style.display = "flex";
        div.style.justifyContent = "space-between";
        div.style.alignItems = "center";
        div.style.background = "rgba(255,255,255,0.15)";

        div.innerHTML = `
            <span onclick="toggleGoal(${index})"
                  style="cursor:pointer; text-decoration:${goal.done ? 'line-through' : 'none'}">
                ${goal.text}
            </span>

            <button onclick="deleteGoal(${index})" style="width:auto;padding:5px 10px;">
                ❌
            </button>
        `;

        list.appendChild(div);
    });
}

renderGoals();


// =======================
// 🔥 STREAK + PROGRESS
// =======================

let lastVisit = localStorage.getItem("lastVisit");
let streak = Number(localStorage.getItem("streak")) || 0;

function updateStreak() {
    let today = new Date().toDateString();

    if (lastVisit === today) return;

    let yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    if (lastVisit === yesterday.toDateString()) {
        streak++;
    } else {
        streak = 1;
    }

    lastVisit = today;

    localStorage.setItem("streak", streak);
    localStorage.setItem("lastVisit", lastVisit);
}

updateStreak();

function getProgress() {
    let taskDone = tasks.filter(t => t.done).length;
    let taskTotal = tasks.length;

    let goalDone = goals.filter(g => g.done).length;
    let goalTotal = goals.length;

    let totalDone = taskDone + goalDone;
    let total = taskTotal + goalTotal;

    if (total === 0) return 0;

    return Math.round((totalDone / total) * 100);
}

function showProgress() {
    let progressBox = document.getElementById("progressBox");

    if (!progressBox) {
        progressBox = document.createElement("div");
        progressBox.id = "progressBox";
        progressBox.className = "card";
        document.querySelector(".container").appendChild(progressBox);
    }

    progressBox.innerHTML = `
        <h2>📈 Progress</h2>
        <p>You’ve completed <b>${getProgress()}%</b> of your work</p>

        <div style="height:10px;background:rgba(255,255,255,0.2);border-radius:10px;overflow:hidden;">
            <div style="height:10px;width:${getProgress()}%;background:#22c55e;"></div>
        </div>

        <p style="margin-top:10px;">🔥 Streak: <b>${streak} day(s)</b></p>
    `;
}

let oldRenderTasks = renderTasks;
renderTasks = function () {
    oldRenderTasks();
    showProgress();
};

showProgress();


// =======================
// 🌙 DARK MODE
// =======================

function toggleDarkMode() {
    document.body.classList.toggle("dark");
}