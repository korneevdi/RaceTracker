async function loadEvent() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    const name = document.getElementById("event-name");
    const location = document.getElementById("event-location");
    const raceCount = document.getElementById("race-count");
    const racesContainer = document.getElementById("event-races");

    if (!id || !/^\d+$/.test(id)) {
        name.textContent = "Invalid event ID";
        return;
    }

    // Set navigation links
    document.getElementById("event-overview").href =
        `/event.html?id=${id}`;

    document.getElementById("event-courses").href =
        `/courses.html?eventId=${id}`;

    document.getElementById("event-participants").href =
        `/participants.html?eventId=${id}`;

    document.getElementById("event-tracking").href =
        `/tracking.html?eventId=${id}`;

    document.getElementById("event-results").href =
        `/results.html?eventId=${id}`;

    try {
        const response = await fetch(`/api/events/${id}`);

        if (!response.ok) {
            throw new Error("Event not found");
        }

        const event = await response.json();

        name.textContent = event.name;
        document.title = `${event.name} | Race Tracker`;

        location.textContent = event.location;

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
