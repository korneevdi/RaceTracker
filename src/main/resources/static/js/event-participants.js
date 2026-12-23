let allRegistrations = [];

async function loadParticipants() {

    const eventId = getEventId();

    if (!eventId) {
        document.getElementById("event-name").textContent =
            "Invalid event ID";
        return;
    }

    try {
        const event = await fetchEvent(eventId);

        renderEventHeading(event);

        const response = await fetch(
            `/api/events/${eventId}/participants`
        );

        if (!response.ok) {
            throw new Error("Failed to load participants");
        }

        allRegistrations = await response.json();

        renderRaceFilter(event.races);
        renderParticipants(allRegistrations);

    } catch (error) {
        console.error("Error loading participants:", error);

        document.getElementById("participants-count").textContent =
            "Could not load participants";
    }
}

function renderRaceFilter(races) {

    const raceFilter = document.getElementById("race-filter");

    races.forEach(race => {

        const option = document.createElement("option");

        option.value = race.id;
        option.textContent = race.name;

        raceFilter.appendChild(option);
    });
}

function renderParticipants(registrations) {

    const tableBody = document.getElementById(
        "participants-table-body"
    );

    tableBody.innerHTML = "";

    registrations.forEach(registration => {

        const participant = registration.participant;
        const race = registration.race;

        const row = document.createElement("tr");

        const values = [
            registration.bibNumber ?? "—",
            participant.firstName,
            participant.lastName,
            participant.sex === "MALE" ? "M" : "F",
            participant.country,
            participant.club ?? "—",
            race.name,
            registration.startingWave ?? "—"
        ];

        values.forEach((value, index) => {

            const cell = document.createElement("td");

            if(index === 4) {
                renderCountryCell(cell, value);
            } else {
                cell.textContent = value;
            }

            row.appendChild(cell);
        });

        tableBody.appendChild(row);
    });

    document.getElementById("participants-count").textContent =
        `${registrations.length} registrations`;
}

function filterParticipants() {

    const search = document.getElementById("participant-search")
        .value.trim().toLowerCase();

    const raceId = document.getElementById("race-filter").value;

    const sex = document.getElementById("sex-filter").value;

    const filteredRegistrations = allRegistrations.filter(
        registration => {

            const participant = registration.participant;

            const matchesRace =
                !raceId || String(registration.race.id) === raceId;

            const matchesSex =
                !sex || participant.sex === sex;

            const fullName =
                `${participant.firstName} ${participant.lastName}`
                    .toLowerCase();

            const matchesSearch =
                fullName.includes(search);

            return matchesRace && matchesSex && matchesSearch;
        }
    );

    renderParticipants(filteredRegistrations);
}

function initParticipantFilters() {

    document.getElementById("participant-search")
        .addEventListener("input", filterParticipants);

    document.getElementById("race-filter")
        .addEventListener("change", filterParticipants);

    document.getElementById("sex-filter")
        .addEventListener("change", filterParticipants);
}

const countryCodes = {
    "Germany": "de",
    "France": "fr",
    "Sweden": "se",
    "Norway": "no",
    "Japan": "jp",
    "Brazil": "br",
    "Croatia": "hr",
    "United Kingdom": "gb",
    "USA": "us",
    "Italy": "it",
    "Spain": "es"
};

function renderCountryCell(cell, country) {

    const code = countryCodes[country];

    if (code) {
        const flag = document.createElement("span");

        flag.className = `fi fi-${code}`;

        cell.appendChild(flag);
    }

    const countryName = document.createElement("span");

    countryName.textContent = country;

    cell.appendChild(countryName);
    cell.classList.add("participant-country");
}

initParticipantFilters();
loadParticipants();
