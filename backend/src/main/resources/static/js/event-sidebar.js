async function loadSidebar() {
    try {
        const response = await fetch("/event-sidebar.html");

        if(!response.ok) {
            throw new Error("Failed to load event sidebar");
        }

        const sidebarHtml = await response.text();

        document.getElementById("app-event-sidebar").innerHTML = sidebarHtml;

        initEventNavigation();

        lucide.createIcons();
    } catch(error) {
        console.error("Error loading event sidebar:", error);
    }
}

function initEventNavigation() {
    const id = getEventId();

    if (!id) {
        console.error("Invalid event ID");
        return;
    }

    const currentPath = window.location.pathname;
    const links = document.querySelectorAll(".event-navigation-link");

    links.forEach(link => {
        const path = link.getAttribute("href");
        link.href = `${path}?id=${id}`;

        if(path === currentPath) {
            link.classList.add("active");
        }
    });
}

loadSidebar();
