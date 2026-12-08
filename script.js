// =======================================
// SOLAR SMART - SCRIPT.JS
// PART 1
// LOGIN | SIGN IN | LOGOUT | NAVIGATION
// =======================================

// Backend URL
const API_URL = "http://localhost:8099";

// Login Page
const loginPage = document.getElementById("loginPage");
const mainApp = document.getElementById("mainApp");

// Tabs
const loginTab = document.getElementById("loginTab");
const signinTab = document.getElementById("signinTab");

// Forms
const loginForm = document.getElementById("loginForm");
const signinForm = document.getElementById("signinForm");

// ===============================
// LOGIN TAB
// ===============================

loginTab.addEventListener("click", () => {

    loginForm.style.display = "block";
    signinForm.style.display = "none";

    loginTab.classList.add("active");
    signinTab.classList.remove("active");

});

// ===============================
// SIGN IN TAB
// ===============================

signinTab.addEventListener("click", () => {

    signinForm.style.display = "block";
    loginForm.style.display = "none";

    signinTab.classList.add("active");
    loginTab.classList.remove("active");

});

// ===============================
// LOGIN
// ===============================

loginForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("loginEmail").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const password = document.getElementById("loginPassword").value.trim();

    if (
        name === "" ||
        email === "" ||
        mobile === "" ||
        password === ""
    ) {
        alert("Please fill all fields.");
        return;
    }
    localStorage.setItem("loginType","login");
    localStorage.setItem("loggedInUser",email);
    loginPage.style.display = "none";
    mainApp.style.display = "block";
    loadDashboard();

});

// ===============================
// SIGN IN
// ===============================

signinForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const email = document.getElementById("signinEmail").value.trim();
    const password = document.getElementById("signinPassword").value.trim();

    if (email === "" || password === "") {

        alert("Please enter Email and Password.");
        return;

    }
    localStorage.setItem("loginType","signin");
    localStorage.setItem("loggedInUser",email);
    loginPage.style.display = "none";
    mainApp.style.display = "block";
    loadDashboard();
    loadManagement();

});

// ===============================
// LOGOUT
// ===============================

document.getElementById("logoutBtn").addEventListener("click", () => {

    loginPage.style.display = "flex";
    mainApp.style.display = "none";

    loginForm.reset();
    signinForm.reset();

});

// ===============================
// PAGE NAVIGATION
// ===============================

const menuLinks = document.querySelectorAll("nav a");
const pages = document.querySelectorAll(".page");

menuLinks.forEach(link => {

    link.addEventListener("click", function (e) {

        e.preventDefault();

        const target =
            this.getAttribute("href").replace("#", "");

        pages.forEach(page => {

            page.classList.remove("active");

        });

        document
            .getElementById(target)
            .classList.add("active");

    });

});

// =======================================
// END OF PART 1
// =======================================
// =======================================
// PART 2 - DASHBOARD
// =======================================

let totalSystems = 3;
let todayGeneration = 12.5;
let annualEnergy = 4380;
let monthlySaving = 3500;
let panelEfficiency = 82;
let carbonSaved = 3650;

// ===============================
// Dashboard Load
// ===============================

window.addEventListener("load", () => {

    loadDashboard();

});

// ===============================
// Load Data From Spring Boot
// ===============================

function loadDashboard() {

    const loginType = localStorage.getItem("loginType");

    // LOGIN → ZERO
    if (loginType === "login") {

        totalSystems = 0;
        todayGeneration = 0;
        annualEnergy = 0;
        monthlySaving = 0;
        panelEfficiency = 0;
        carbonSaved = 0;

        document.getElementById("totalSystems").innerText = "0";
        document.getElementById("todayPower").innerText = "0 kWh";
        document.getElementById("moneySaved").innerText = "₹0";
        document.getElementById("carbonSaved").innerText = "0 Kg";
        document.getElementById("annualEnergy").innerText = "0 kWh";
        document.getElementById("efficiency").innerText = "0%";
        document.getElementById("weatherPrediction").innerText = "No Data";
        document.getElementById("greenRating").innerText = "No Data";

        return;
    }

    // SIGN IN → GET SAVED DATA
    if (loginType === "signin") {

        const email = localStorage.getItem("loggedInUser");

        fetch(API_URL + "/getByEmail/" + encodeURIComponent(email))

            .then(response => response.json())

            .then(data => {

                if (data.length > 0) {

                    const solar = data[data.length - 1];

                    totalSystems = data.length;
                    todayGeneration = solar.todayGeneration || 12.5;
                    annualEnergy = solar.yearlyGeneration || 4380;
                    monthlySaving = solar.monthlySavings || 3500;
                    panelEfficiency = solar.panelEfficiency || 82;
                    carbonSaved = solar.carbonReduction || 3650;

                    document.getElementById("totalSystems").innerText =
                        totalSystems;

                    document.getElementById("todayPower").innerText =
                        todayGeneration + " kWh";

                    document.getElementById("moneySaved").innerText =
                        "₹" + monthlySaving;

                    document.getElementById("carbonSaved").innerText =
                        carbonSaved + " Kg";

                    document.getElementById("annualEnergy").innerText =
                        annualEnergy + " kWh";

                    document.getElementById("efficiency").innerText =
                        panelEfficiency + "%";

                    document.getElementById("weatherPrediction").innerText =
                        solar.weatherPrediction || "Sunny";

                    document.getElementById("greenRating").innerText =
                        "A+";
                }
            })

            .catch(error => {
                console.log(error);
            });
    }
}
// =======================================
// PART 3 - SOLAR PLANNING
// =======================================

document.getElementById("estimateBtn").addEventListener("click", generateSolarPlan);

function generateSolarPlan() {

    const location = document.getElementById("location").value.trim();
    const roofArea = parseFloat(document.getElementById("roofArea").value);
    const roofLength = parseFloat(document.getElementById("roofLength").value);
    const roofWidth = parseFloat(document.getElementById("roofWidth").value);
    const monthlyBill = parseFloat(document.getElementById("monthlyBill").value);
    const monthlyUnits = parseFloat(document.getElementById("monthlyUnits").value);

    if (
        location === "" ||
        isNaN(roofArea) ||
        isNaN(roofLength) ||
        isNaN(roofWidth) ||
        isNaN(monthlyBill) ||
        isNaN(monthlyUnits)
    ) {

        alert("Please fill all Solar Planning details.");
        return;

    }

    const systemSize = (monthlyUnits / 120).toFixed(1);
    const panelCount = Math.ceil(systemSize * 3);
    const monthlyGeneration = Math.round(systemSize * 120);
    const yearlyGeneration = monthlyGeneration * 12;
    const monthlySavings = Math.round(monthlyBill * 0.90);
    const efficiency = 95;
    const carbonReduction = Math.round(yearlyGeneration * 0.82);

    todayGeneration = monthlyGeneration;
    annualEnergy = yearlyGeneration;
    monthlySaving = monthlySavings;
    panelEfficiency = efficiency;
    carbonSaved = carbonReduction;
    totalSystems = 1;

    document.getElementById("planOutput").textContent =

`Location : ${location}

Roof Area : ${roofArea} sq.ft

Roof Size : ${roofLength} × ${roofWidth} ft

Recommended System : ${systemSize} kW

Required Solar Panels : ${panelCount}

Estimated Monthly Generation : ${monthlyGeneration} kWh

Estimated Yearly Generation : ${yearlyGeneration} kWh

Estimated Monthly Savings : ₹${monthlySavings}

Panel Efficiency : ${efficiency}%

Carbon Reduction : ${carbonReduction} Kg / Year`;

    document.getElementById("panelCount").value = panelCount;

    document.getElementById("totalSystems").innerHTML = totalSystems;
    document.getElementById("todayPower").innerHTML = todayGeneration + " kWh";
    document.getElementById("moneySaved").innerHTML = "₹" + monthlySaving;
    document.getElementById("carbonSaved").innerHTML = carbonSaved + " Kg";
    document.getElementById("annualEnergy").innerHTML = annualEnergy + " kWh";
    document.getElementById("efficiency").innerHTML = panelEfficiency + "%";
    document.getElementById("weatherPrediction").innerHTML = "Sunny";
    document.getElementById("greenRating").innerHTML = "A+";

    alert("Solar Plan Generated Successfully.");

}
// =======================================
// PART 4 - SOLAR MANAGEMENT
// =======================================

let reminderList = [];

// Save Solar Management
document.getElementById("saveManagementBtn").addEventListener("click", saveSolarManagement);

function saveSolarManagement() {

    const solarData = {

        ownerName: document.getElementById("name").value,
        email:localStorage.getItem("LoggedInUser"),
        mobile: document.getElementById("mobile").value,

        location: document.getElementById("location").value,
        roofArea: Number(document.getElementById("roofArea").value),
        roofLength: Number(document.getElementById("roofLength").value),
        roofWidth: Number(document.getElementById("roofWidth").value),

        monthlyBill: Number(document.getElementById("monthlyBill").value),
        monthlyUnits: Number(document.getElementById("monthlyUnits").value),

        numberOfPanels: Number(document.getElementById("panelCount").value),

        installerName: document.getElementById("installerName").value,
        installationDate: document.getElementById("installationDate").value,

        warrantyAvailable: document.getElementById("warrantyAvailable").value,
        warrantyYears: Number(document.getElementById("warrantyYears").value),
        warrantyExpiry: document.getElementById("warrantyExpiry").value,
        warrantyCompany: document.getElementById("warrantyCompany").value,
        warrantyId: document.getElementById("warrantyId").value,

        lastServiceDate: document.getElementById("lastService").value,
        nextServiceDate: document.getElementById("nextService").value,
        serviceFrequency: document.getElementById("serviceFrequency").value,
        serviceEngineer: document.getElementById("serviceEngineer").value,
        serviceStatus: document.getElementById("serviceStatus").value,

        maintenanceNotes: document.getElementById("maintenanceNotes").value,

        problemType: document.getElementById("problemType").value,
        problemDetails: document.getElementById("problemDescription").value,
        fixedDetails: document.getElementById("fixedDetails").value,

        reminderDate: document.getElementById("reminderDate").value,
        reminderMessage: document.getElementById("reminderMessage").value,

        todayGeneration: todayGeneration,
        yearlyGeneration: annualEnergy,
        monthlySavings: monthlySaving,
        panelEfficiency: panelEfficiency,
        weatherPrediction: document.getElementById("weatherPrediction").innerText,
        carbonReduction: carbonSaved

    };

    fetch(API_URL + "/save", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(solarData)

    })

    .then(response => {

        if (!response.ok) {
            throw new Error("Save Failed");
        }

        return response.json();

    })

    .then(data => {

        alert("Solar Management Saved Successfully.");

        console.log(data);

        loadDashboard();

    })

    .catch(error => {

        console.error(error);

        alert("Unable to Save Data.");

    });

}
function loadManagement() {
    const email = localStorage.getItem("loggedInUser");

    if (!email) return;

    fetch(API_URL + "/getByEmail/" + email)
        .then(response => response.json())
        .then(data => {

            if (!data || data.length === 0) return;

            const solar = data[data.length - 1];

            document.getElementById("installerName").value =
                solar.installerName || "";

            document.getElementById("installationDate").value =
                solar.installationDate || "";

            document.getElementById("warrantyAvailable").value =
                solar.warrantyAvailable || "Yes";

            document.getElementById("warrantyYears").value =
                solar.warrantyYears || "";

            document.getElementById("warrantyExpiry").value =
                solar.warrantyExpiry || "";

            document.getElementById("warrantyCompany").value =
                solar.warrantyCompany || "";

            document.getElementById("warrantyId").value =
                solar.warrantyId || "";

            document.getElementById("lastService").value =
                solar.lastServiceDate || "";

            document.getElementById("nextService").value =
                solar.nextServiceDate || "";

            document.getElementById("serviceFrequency").value =
                solar.serviceFrequency || "";

            document.getElementById("serviceEngineer").value =
                solar.serviceEngineer || "";

            document.getElementById("serviceStatus").value =
                solar.serviceStatus || "";

            document.getElementById("maintenanceNotes").value =
                solar.maintenanceNotes || "";

            document.getElementById("problemType").value =
                solar.problemType || "";

            document.getElementById("problemDescription").value =
                solar.problemDetails || "";

            document.getElementById("fixedDetails").value =
                solar.fixedDetails || "";
        });
}
// =======================================
// PART 5 - REMINDER
// =======================================

let complaintCount = 1001;

document.getElementById("addReminderBtn").addEventListener("click", () => {

    const date = document.getElementById("reminderDate").value;
    const message = document.getElementById("reminderMessage").value;

    if (date === "" || message === "") {
        alert("Please enter reminder details.");
        return;
    }

    reminderList.push({
        date: date,
        message: message
    });

    let html = "";

    reminderList.forEach((item, index) => {

        html += `
        <div class="reminder-card">
            <h4>Reminder ${index + 1}</h4>
            <p><b>Date :</b> ${item.date}</p>
            <p>${item.message}</p>
        </div>
        `;

    });

    document.getElementById("reminderList").innerHTML = html;

    document.getElementById("reminderDate").value = "";
    document.getElementById("reminderMessage").value = "";

});

// =======================================
// COMPLAINT MANAGEMENT
// =======================================

document.getElementById("saveComplaintBtn").addEventListener("click", () => {

    const id = "COMP-" + complaintCount;

    const type = document.getElementById("complaintType").value;
    const status = document.getElementById("complaintStatus").value;
    const priority = document.getElementById("priority").value;

    document.getElementById("complaintTable").innerHTML += `
    <tr>
        <td>${id}</td>
        <td>${type}</td>
        <td>${status}</td>
        <td>${priority}</td>
    </tr>
    `;

    complaintCount++;

    alert("Complaint Saved Successfully.");

});

// =======================================
// AI ANALYTICS
// =======================================

document.getElementById("generateAnalyticsBtn").addEventListener("click", () => {

    document.getElementById("todayGeneration").innerHTML =
        todayGeneration + " kWh";

    document.getElementById("monthlySavings").innerHTML =
        "₹" + monthlySaving;

    document.getElementById("efficiency").innerHTML =
        panelEfficiency + "%";

    document.getElementById("weatherPrediction").innerHTML =
        "Sunny";

    document.getElementById("analyticsOutput").textContent =

`Today's Generation : ${todayGeneration} kWh

Estimated Monthly Savings : ₹${monthlySaving}

Panel Efficiency : ${panelEfficiency}%

Weather Prediction : Sunny

AI Recommendation

✔ Solar panels are working efficiently.

✔ Clean panels every 30 days.

✔ Check inverter every week.

✔ Schedule maintenance every 6 months.

✔ Expected performance is good.`;

});

// =======================================
// CARBON FOOTPRINT
// =======================================

document.getElementById("carbonBtn").addEventListener("click", () => {

    const trees = Math.round(carbonSaved / 22);

    document.getElementById("annualEnergy").innerHTML =
        annualEnergy + " kWh";

    document.getElementById("co2Saved").innerHTML =
        carbonSaved + " Kg";

    document.getElementById("treesSaved").innerHTML =
        trees;

    document.getElementById("greenRating").innerHTML =
        "A+";

    document.getElementById("carbonOutput").textContent =

`Annual Energy : ${annualEnergy} kWh

CO₂ Saved : ${carbonSaved} Kg

Equivalent Trees : ${trees}

Green Rating : A+

Your solar system is reducing pollution and protecting the environment.`;

});