console.log("Reservierungssystem gestartet");

const STORAGE_KEY = "reservation-app";

const state = {
    reservations: [],
    darkMode: false
};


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


const body = document.body;

const form =
    document.getElementById("reservationForm");

const reservationList =
    document.getElementById("reservationList");

const darkModeBtn =
    document.getElementById("darkModeBtn");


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


function handleReservation(event) {

    event.preventDefault();

    const reservation = {

    

        name:
            document.getElementById("name").value,

        persons:
            document.getElementById("persons").value,

        date:
            document.getElementById("date").value,

        time:
            document.getElementById("time").value,


        windowSeat:
            document.getElementById("window").checked,

        birthday:
            document.getElementById("birthday").checked,

        vegan:
            document.getElementById("vegan").checked,

        childSeat:
            document.getElementById("childSeat").checked
    };


    state.reservations.push(reservation);


    renderReservations();


    saveState();


    form.reset();


    alert("✅ Reservierung gespeichert!");
}


function toggleDarkMode() {

    state.darkMode =
        !state.darkMode;

    renderDarkMode();

    saveState();
}



form.addEventListener(
    "submit",
    handleReservation
);

darkModeBtn.addEventListener(
    "click",
    toggleDarkMode
);


function init() {

    loadState();

    renderReservations();

    renderDarkMode();
}

init();




console.log(state);