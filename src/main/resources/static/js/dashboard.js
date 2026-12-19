const eventsContainer = document.getElementById("events");
const totalEvents = document.getElementById("total-events");

async function loadEvents() {
    try {
        const response = await fetch("/api/events");

        if (!response.ok) {
            throw new Error("Failed to load events");
        }

        const events = await response.json();

        eventsContainer.innerHTML = "";
        totalEvents.textContent = events.length;

        events.forEach(event => {
            const card = document.createElement("a");

            card.className = "clickable-card event-card";
            card.href = `/event.html?id=${event.id}`;

            // Get all race dates
            const raceDates = event.races
                .filter(race => race.startTime)
                .map(race => new Date(race.startTime))
                .sort((a, b) => a - b);

            // Get the earliest and latest dates
            let dateRange = "Date to be announced";

            if (raceDates.length > 0) {
                const earliestDate = raceDates[0].toLocaleDateString();
                const latestDate = raceDates[raceDates.length - 1].toLocaleDateString();

                dateRange = earliestDate === latestDate
                    ? earliestDate
                    : `${earliestDate} → ${latestDate}`;
            }

            // Sort distances from largest to smallest
            const distances = [...event.races]
                .sort((a, b) => Number(b.distanceKm) - Number(a.distanceKm));

            const distancesHtml = distances.length > 0
                ? distances.map(race => `
                    <span class="race-distance">
                        ${race.distanceKm} km
                    </span>
                `).join("")
                : "<span>No races announced yet</span>";

            card.innerHTML = `
                <div class="event-card-main">
                    <h3>${event.name}</h3>

                    <div class="event-card-info">
                        <div>
                            <i data-lucide="map-pin"></i>
                            <span>${event.location}, ${event.country}</span>
                        </div>

                        <div>
                            <i data-lucide="calendar"></i>
                            <span>${dateRange}</span>
                        </div>
                    </div>
                </div>

                <div class="event-distances">
                    ${distancesHtml}
                </div>
            `;

            eventsContainer.appendChild(card);
        });

        lucide.createIcons();

    } catch (error) {
        console.error("Error loading events:", error);
        eventsContainer.textContent = "Could not load events.";
    }
}

loadEvents();
