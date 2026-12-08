const racesContainer = document.getElementById("races");
const totalRaces = document.getElementById("total-races");

async function loadRaces() {
    try {
        const response = await fetch("/api/races");

        if (!response.ok) {
            throw new Error("Failed to load races");
        }

        const races = await response.json();

        racesContainer.innerHTML = "";
        totalRaces.textContent = races.length;

        races.forEach(race => {
            const card = document.createElement("a");

            card.className = "race-card";
            card.href = `/race.html?id=${race.id}`;

            const date = new Date(race.startTime);

            card.innerHTML = `
                <div class="race-card-header">
                    <h3>${race.name}</h3>
                    <span class="race-distance">
                        ${race.distanceKm} km
                    </span>
                </div>

                <div class="race-card-info">
                    <div>
                        <i data-lucide="map-pin"></i>
                        <span>${race.location}</span>
                    </div>

                    <div>
                        <i data-lucide="calendar"></i>
                        <span>${date.toLocaleDateString()}</span>
                    </div>
                </div>
            `;

            racesContainer.appendChild(card);
        });

        lucide.createIcons();

    } catch (error) {
        console.error("Error loading races:", error);
        racesContainer.textContent = "Could not load races.";
    }
}

loadRaces();
