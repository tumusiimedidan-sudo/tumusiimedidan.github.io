// script.js

// For Registration / Login
function validateForm(formId) {
    const form = document.getElementById(formId);
    const inputs = form.querySelectorAll("input");
    let valid = true;

    inputs.forEach(input => {
        if (input.value.trim() === "") {
            valid = false;
        }
    });

    if (!valid) {
        alert("Please fill in all fields.");
    }

    return valid;
}

// For Appointments
let appointments = [];

function bookAppointment(event) {
    event.preventDefault();
    const doctor = document.getElementById("doctor").value;
    const datetime = document.getElementById("datetime").value;

    if (doctor && datetime) {
        appointments.push({ doctor, datetime });
        displayAppointments();
        document.getElementById("appointmentForm").reset();
    } else {
        alert("Please select doctor and date/time.");
    }
}

function displayAppointments() {
    const list = document.getElementById("appointmentList");
    list.innerHTML = "";
    appointments.forEach((a, index) => {
        const li = document.createElement("li");
        li.textContent = `${a.datetime} - ${a.doctor}`;
        list.appendChild(li);
    });
}

// For Medical Records
let records = [];

function addRecord(event) {
    event.preventDefault();
    const diagnosis = document.getElementById("diagnosis").value;
    const prescription = document.getElementById("prescription").value;

    if (diagnosis && prescription) {
        const date = new Date().toLocaleDateString();
        records.push({ diagnosis, prescription, date });
        displayRecords();
        document.getElementById("recordForm").reset();
    } else {
        alert("Please fill in diagnosis and prescription.");
    }
}

function displayRecords() {
    const list = document.getElementById("recordList");
    list.innerHTML = "";
    records.forEach((r, index) => {
        const li = document.createElement("li");
        li.textContent = `${r.date} - ${r.diagnosis} - Prescription: ${r.prescription}`;
        list.appendChild(li);
    });

}
function showTab(tabId) {
    const tabs = document.querySelectorAll('.tab-content');
    tabs.forEach(tab => tab.classList.remove('active-tab'));

    document.getElementById(tabId).classList.add('active-tab');
}
