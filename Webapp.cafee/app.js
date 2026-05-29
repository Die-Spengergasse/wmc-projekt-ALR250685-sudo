console.log("Reservierungssystem gestartet");

// =======================================
// 1) STATE
// =======================================

const STORAGE_KEY = "reservation-app";

const state = {
    reservations: [],
    darkMode: false
};

// =======================================
// 2) STORAGE
// =======================================

function saveState() {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(state)
    );
}

function loadState() {

    const savedData =
        localStorage.getItem(STORAGE_KEY);

    if (savedData) {

        const parsedData =
            JSON.parse(savedData);

        state.reservations =
            parsedData.reservations || [];

        state.darkMode =
            parsedData.darkMode || false;
    }
}

// =======================================
// 3) DOM ELEMENTS
// =======================================

const body = document.body;

const form =
    document.getElementById("reservationForm");

const reservationList =
    document.getElementById("reservationList");

const darkModeBtn =
    document.getElementById("darkModeBtn");

// =======================================
// 4) RENDER FUNCTIONS
// =======================================

function renderReservations() {

    reservationList.innerHTML = "";

    state.reservations.forEach(
        (reservation, index) => {

        const li =
            document.createElement("li");

        li.innerHTML = `
            <strong>
                ${reservation.name}
            </strong>
            <br><br>

            👥 Personen:
            ${reservation.persons}
            <br>

            📅 Datum:
            ${reservation.date}
            <br>

            ⏰ Uhrzeit:
            ${reservation.time}
            <br><br>

            <strong>Extras:</strong>
            <br>

            🪟 Fensterplatz:
            ${reservation.windowSeat ? "Ja" : "Nein"}
            <br>

            🎂 Geburtstag:
            ${reservation.birthday ? "Ja" : "Nein"}
            <br>

            🥗 Veganes Essen:
            ${reservation.vegan ? "Ja" : "Nein"}
            <br>

            👶 Kinderstuhl:
            ${reservation.childSeat ? "Ja" : "Nein"}
        `;

        // ==========================
        // DELETE BUTTON
        // ==========================

        const deleteBtn =
            document.createElement("button");

        deleteBtn.textContent =
            "❌ Löschen";

        deleteBtn.addEventListener(
            "click",
            () => {

            state.reservations.splice(index, 1);

            renderReservations();

            saveState();
        });

        li.appendChild(deleteBtn);

        reservationList.appendChild(li);
    });
}

// =======================================
// DARK MODE
// =======================================

function renderDarkMode() {

    if (state.darkMode) {

        body.classList.add("dark");

        darkModeBtn.textContent =
            "☀️ Light Mode";

    } else {

        body.classList.remove("dark");

        darkModeBtn.textContent =
            "🌙 Dark Mode";
    }
}

// =======================================
// 5) EVENT HANDLERS
// =======================================

function handleReservation(event) {

    event.preventDefault();

    const reservation = {

        // ==========================
        // INPUTS
        // ==========================

        name:
            document.getElementById("name").value,

        persons:
            document.getElementById("persons").value,

        date:
            document.getElementById("date").value,

        time:
            document.getElementById("time").value,

        // ==========================
        // CHECKBOXEN
        // ==========================

        windowSeat:
            document.getElementById("window").checked,

        birthday:
            document.getElementById("birthday").checked,

        vegan:
            document.getElementById("vegan").checked,

        childSeat:
            document.getElementById("childSeat").checked
    };

    // ==========================
    // STATE UPDATE
    // ==========================

    state.reservations.push(reservation);

    // ==========================
    // RENDER
    // ==========================

    renderReservations();

    // ==========================
    // SAVE
    // ==========================

    saveState();

    // ==========================
    // RESET
    // ==========================

    form.reset();

    // ==========================
    // SUCCESS MESSAGE
    // ==========================

    alert("✅ Reservierung gespeichert!");
}

// =======================================
// DARK MODE TOGGLE
// =======================================

function toggleDarkMode() {

    state.darkMode =
        !state.darkMode;

    renderDarkMode();

    saveState();
}

// =======================================
// 6) EVENT LISTENERS
// =======================================

form.addEventListener(
    "submit",
    handleReservation
);

darkModeBtn.addEventListener(
    "click",
    toggleDarkMode
);

// =======================================
// 7) INITIALIZATION
// =======================================

function init() {

    loadState();

    renderReservations();

    renderDarkMode();
}

init();

// =======================================
// 8) DEBUGGING
// =======================================

console.log(state);