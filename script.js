let totalIncome = 0;
let totalExpense = 0;

function getUsers() {
    return JSON.parse(localStorage.getItem("budgetBuddyUsers")) || [
        { username: "admin", password: "1234" }
    ];
}

function saveUsers(users) {
    localStorage.setItem("budgetBuddyUsers", JSON.stringify(users));
}

function createAccount() {
    const username = document.getElementById("loginUsername").value.trim();
    const password = document.getElementById("loginPassword").value.trim();
    const msg = document.getElementById("loginMessage");

    if (username === "" || password === "") {
        msg.innerText = "Enter username and password";
        return;
    }

    let users = getUsers();

    if (users.some(user => user.username === username)) {
        msg.innerText = "Username already exists";
        return;
    }

    users.push({ username, password });
    saveUsers(users);

    msg.innerText = "Account created. You can login now.";
}

function login() {
    const username = document.getElementById("loginUsername").value.trim();
    const password = document.getElementById("loginPassword").value.trim();
    const msg = document.getElementById("loginMessage");

    const users = getUsers();
    const validUser = users.find(user => user.username === username && user.password === password);

    if (!validUser) {
        msg.innerText = "Username or password incorrect";
        return;
    }

    const lastUser = localStorage.getItem("budgetBuddyLastUser");
    const returningUser = lastUser === username;

    localStorage.setItem("budgetBuddyLastUser", username);

    document.getElementById("loginPage").style.display = "none";
    document.getElementById("appPage").style.display = "flex";

    document.getElementById("welcomeText").innerText =
        returningUser ? "👋 Welcome back, " + username : "👋 Welcome, " + username;

    drawPieChart();
}

function logout() {
    document.getElementById("appPage").style.display = "none";
    document.getElementById("loginPage").style.display = "flex";
    document.getElementById("loginPassword").value = "";
}

function addEvent() {
    const name = document.getElementById("eventName").value.trim();
    const income = Number(document.getElementById("income").value);
    const expense = Number(document.getElementById("expense").value);
    const planned = Number(document.getElementById("planned").value);

    if (name === "") {
        document.getElementById("summary").innerText = "Please enter an event name.";
        return;
    }

    totalIncome += income;
    totalExpense += expense;

    document.getElementById("totalIncome").innerText = "$" + totalIncome;
    document.getElementById("totalExpense").innerText = "$" + totalExpense;
    document.getElementById("balance").innerText = "$" + (totalIncome - totalExpense);

    const status = income >= expense ? "Surplus" : "Deficit";

    document.getElementById("tableBody").innerHTML += `
        <tr>
            <td>${name}</td>
            <td>$${income}</td>
            <td>$${expense}</td>
            <td>${status}</td>
        </tr>
    `;

    const difference = planned - expense;

    document.getElementById("summary").innerText =
        `Event: ${name} | Status: ${status} | Planned vs Actual: $${difference}`;

    document.getElementById("eventName").value = "";
    document.getElementById("income").value = "";
    document.getElementById("expense").value = "";
    document.getElementById("planned").value = "";

    drawPieChart();
}

function drawPieChart() {
    const canvas = document.getElementById("pieChart");
    const ctx = canvas.getContext("2d");

    const total = totalIncome + totalExpense;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (total === 0) {
        ctx.beginPath();
        ctx.arc(130, 130, 90, 0, Math.PI * 2);
        ctx.fillStyle = "#334155";
        ctx.fill();

        ctx.fillStyle = "#cbd5e1";
        ctx.font = "16px Segoe UI";
        ctx.textAlign = "center";
        ctx.fillText("No data yet", 130, 135);
        return;
    }

    const incomeAngle = (totalIncome / total) * Math.PI * 2;

    ctx.beginPath();
    ctx.moveTo(130, 130);
    ctx.arc(130, 130, 90, 0, incomeAngle);
    ctx.closePath();
    ctx.fillStyle = "#22c55e";
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(130, 130);
    ctx.arc(130, 130, 90, incomeAngle, Math.PI * 2);
    ctx.closePath();
    ctx.fillStyle = "#f97316";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(130, 130, 45, 0, Math.PI * 2);
    ctx.fillStyle = "#1e293b";
    ctx.fill();
}