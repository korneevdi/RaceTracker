async function loadRace() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    const name = document.getElementById("race-name");
    const details = document.getElementById("race-details");

    if (!id || !/^\d+$/.test(id)) {
        name.textContent = "Invalid race ID";
        return;
    }

    try {
        const response = await fetch(`/api/races/${id}`);

        if (!response.ok) {
            throw new Error("Race not found");
        }

        const race = await response.json();

        name.textContent = race.name;

        const location = document.createElement("p");
        location.textContent = `Location: ${race.location}`;

        const distance = document.createElement("p");
        distance.textContent = `Distance: ${race.distanceKm} km`;

        const startTime = document.createElement("p");
        startTime.textContent =
            `Start: ${new Date(race.startTime).toLocaleString()}`;

        details.append(location, distance, startTime);

    } catch (error) {
        name.textContent = "Race not found";
        console.error(error);
    }
}

loadRace();
