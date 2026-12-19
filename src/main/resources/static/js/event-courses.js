async function loadRace() {
    const eventId = getEventId();
    const raceId = getRaceId();

    const raceName = document.getElementById("race-name");
    const raceDistance = document.getElementById("race-distance");
    const raceStartTime = document.getElementById("race-start-time");

    if (!eventId || !raceId) {
        raceName.textContent = "Invalid event or race ID";
        return;
    }

    try {
        const event = await fetchEvent(eventId);
        renderEventHeading(event);

        const race = (event.races ?? []).find(
            race => String(race.id) === raceId
        );

        if (!race) {
            raceName.textContent = "Race not found";
            return;
        }

        raceName.textContent = race.name;
        raceDistance.textContent = `Distance: ${race.distanceKm} km`;
        raceStartTime.textContent =
            `Start: ${new Date(race.startTime).toLocaleString()}`;

        document.title = `${race.name} | Race Tracker`;

    } catch (error) {
        raceName.textContent = "Could not load race";
        console.error("Error loading race:", error);
    }
}

loadRace();
