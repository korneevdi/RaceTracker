async function loadEvent() {
    const id = getEventId();

    const name = document.getElementById("event-name");
    const location = document.getElementById("event-location");
    const raceCount = document.getElementById("race-count");
    const racesContainer = document.getElementById("event-races");

    if (!id) {
        name.textContent = "Invalid event ID";
        return;
    }

    try {
        const event = await fetchEvent(id);

        renderEventHeading(event);

        const races = event.races ?? [];

        raceCount.textContent = races.length;
        racesContainer.innerHTML = "";

        if (races.length === 0) {
            racesContainer.textContent = "No races announced yet.";
        } else {
            races.forEach(race => {
                const raceCard = document.createElement("div");
                raceCard.className = "event-race-card";

                const raceName = document.createElement("h3");
                raceName.textContent = race.name;

                const distance = document.createElement("p");
                distance.textContent = `Distance: ${race.distanceKm} km`;

                const startTime = document.createElement("p");
                startTime.textContent =
                    `Start: ${new Date(race.startTime).toLocaleString()}`;

                raceCard.append(raceName, distance, startTime);
                racesContainer.appendChild(raceCard);
            });
        }

    } catch (error) {
          name.textContent = "Event not found";
          location.textContent = "";
          raceCount.textContent = "—";
          racesContainer.textContent = "Could not load event information.";

          console.error("Error loading event:", error);
    }
}

loadEvent();
