async function loadEvent() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    const name = document.getElementById("event-name");
    const details = document.getElementById("event-details");

    if (!id || !/^\d+$/.test(id)) {
        name.textContent = "Invalid event ID";
        return;
    }

    try {
        const response = await fetch(`/api/events/${id}`);

        if (!response.ok) {
            throw new Error("Event not found");
        }

        const event = await response.json();

        name.textContent = event.name;

        const location = document.createElement("p");
        location.textContent = `Location: ${event.location}`;

        details.appendChild(location);

        if (event.races.length === 0) {
            const message = document.createElement("p");
            message.textContent = "No races announced yet.";
            details.appendChild(message);
        } else {
            event.races.forEach(race => {
                const raceElement = document.createElement("div");

                const distance = document.createElement("p");
                distance.textContent = `Distance: ${race.distanceKm} km`;

                const startTime = document.createElement("p");
                startTime.textContent =
                    `Start: ${new Date(race.startTime).toLocaleString()}`;

                raceElement.append(distance, startTime);
                details.appendChild(raceElement);
            });
        }

    } catch (error) {
        name.textContent = "Event not found";
        console.error(error);
    }
}

loadEvent();
