let tasks = [];

function addTask() {
    let input = document.getElementById("task-input");
    let task = input.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({ name: task, done: false });
    input.value = "";

    showTasks();
}

function showTasks() {
    let list = document.getElementById("task-list");
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        let li = document.createElement("li");

        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.done;
        checkbox.style.width = "auto";
        checkbox.onchange = function() {
            tasks[index].done = checkbox.checked;
            showTasks();
        };

        li.appendChild(checkbox);
        li.appendChild(document.createTextNode(" " + task.name));

        list.appendChild(li);
    });

    updateProgress();
}

function updateProgress() {
    let completed = tasks.filter(task => task.done).length;

    let percentage = tasks.length === 0
        ? 0
        : Math.round((completed / tasks.length) * 100);

    document.getElementById("progress-text").innerText =
        percentage + "% completed";

    document.getElementById("progress-fill").style.width =
        percentage + "%";
}// SUBJECT TRACKER

let subjects = [];

function addSubject() {
    let input = document.getElementById("subject-input");
    let name = input.value.trim();

    if (name === "") {
        alert("Please enter a subject!");
        return;
    }

    subjects.push(name);
    input.value = "";

    showSubjects();
}

function showSubjects() {
    let list = document.getElementById("subject-list");
    list.innerHTML = "";

    subjects.forEach((subject, index) => {
        let li = document.createElement("li");
        li.textContent = subject;

        let btn = document.createElement("button");
        btn.textContent = "Delete";

        btn.onclick = function() {
            subjects.splice(index, 1);
            showSubjects();
        };

        li.appendChild(btn);
        list.appendChild(li);
    });
}


// EDITABLE TIMETABLE

let schedules = [];

function addSchedule() {
    let time = document.getElementById("time-input").value.trim();
    let activity = document.getElementById("class-input").value.trim();

    if (time === "" || activity === "") {
        alert("Please enter both time and activity!");
        return;
    }

    schedules.push({time: time, activity: activity});

    document.getElementById("time-input").value = "";
    document.getElementById("class-input").value = "";

    showSchedule();
}

function showSchedule() {
    let list = document.getElementById("schedule-list");
    list.innerHTML = "";

    schedules.forEach((item, index) => {
        let li = document.createElement("li");
        li.textContent = item.time + " - " + item.activity;

        let btn = document.createElement("button");
        btn.textContent = "Delete";

        btn.onclick = function() {
            schedules.splice(index, 1);
            showSchedule();
        };

        li.appendChild(btn);
        list.appendChild(li);
    });
}// POMODORO FOCUS TIMER

let timeLeft = 25 * 60;
let timerInterval = null;

function updateTimer() {
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    document.getElementById("timer").textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
}

function startTimer() {
    if (timerInterval !== null) return;

    timerInterval = setInterval(function() {
        if (timeLeft > 0) {
            timeLeft--;
            updateTimer();
        } else {
            clearInterval(timerInterval);
            timerInterval = null;
            alert("Study session completed! Time for a break 🌸");
        }
    }, 1000);
}

function pauseTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
}

function resetTimer() {
    pauseTimer();
    timeLeft = 25 * 60;
    updateTimer();
}

function startBreak() {
    pauseTimer();
    timeLeft = 5 * 60;
    updateTimer();
}

updateTimer();// STICKY NOTES FEATURE

const noteInput = document.getElementById("noteInput");
const addNoteBtn = document.getElementById("addNoteBtn");
const notesContainer = document.getElementById("notesContainer");

let notes = JSON.parse(localStorage.getItem("studyNotes")) || [];

function saveNotes() {
    localStorage.setItem("studyNotes", JSON.stringify(notes));
}

function displayNotes() {
    notesContainer.innerHTML = "";

    notes.forEach((note, index) => {
        const card = document.createElement("div");
        card.className = "note-card";

        const content = document.createElement("p");
        content.textContent = note;

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete 🗑️";

        deleteBtn.addEventListener("click", () => {
            notes.splice(index, 1);
            saveNotes();
            displayNotes();
        });

        card.appendChild(content);
        card.appendChild(deleteBtn);

        notesContainer.appendChild(card);
    });
}

addNoteBtn.addEventListener("click", () => {
    const text = noteInput.value.trim();

    if (text === "") {
        alert("Please write a note first!");
        return;
    }

    notes.push(text);
    saveNotes();

    noteInput.value = "";
    displayNotes();
});

displayNotes();