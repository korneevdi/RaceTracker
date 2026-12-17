// Get and validate event id

function getEventId() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    if (!id || !/^[1-9]\d*$/.test(id)) {
        return null;
    }

    return id;
}


// Get event as JSON from backend

async function fetchEvent(id) {
    const response = await fetch(`/api/events/${id}`);

    if (!response.ok) {
        throw new Error("Event not found");
    }

    return await response.json();
}


// Display event data on the event page

function renderEventHeading(event) {
    const name = document.getElementById("event-name");
    const country = document.getElementById("event-country");
    const location = document.getElementById("event-location");

    if(name) {
        name.textContent = event.name;
    }

    if(location) {
        location.textContent = `${event.location}, ${event.country}`;
    }

    document.title = `${event.name} | Race Tracker`;
}


// Initialize event page

async function initEventPage() {
    const id = getEventId();

    if(!id) {
        document.getElementById("event-name").textContent = "Invalid event ID";
        return;
    }

    try{
        const event = await fetchEvent(id);
        renderEventHeading(event);
    } catch(error) {
        document.getElementById("event-name").textContent = "Could not load event";
        console.error("Error loading event:", error);
    }
}
