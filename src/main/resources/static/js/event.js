async function loadEvent() {
    const id = getEventId();

    const name = document.getElementById("event-name");
    const location = document.getElementById("event-location");
    const racesContainer = document.getElementById("event-races");
    const description = document.getElementById("event-description");

    if (!id) {
        name.textContent = "Invalid event ID";
        return;
    }

    try {
        const event = await fetchEvent(id);

        renderEventHeading(event);

        description.textContent =
            event.description ?? "No description...";

        const races = [...(event.races ?? [])]
            .sort((a, b) => new Date(a.startTime) - new Date(b.startTime));

        racesContainer.innerHTML = "";

        if (races.length === 0) {
            racesContainer.textContent = "No races announced yet.";
        } else {
            races.forEach(race => {
                const raceCard = document.createElement("a");
                raceCard.className = "clickable-card event-race-card";
                raceCard.href = `/event-courses.html?id=${event.id}&raceId=${race.id}`;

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
          racesContainer.textContent = "Could not load event information";
          description.textContent = "";

          console.error("Error loading event:", error);
    }
}

loadEvent();
