async function loadSidebar() {
    try {
        const response = await fetch("/event-sidebar.html");

        if(!response.ok) {
            throw new Error("Failed to load event sidebar");
        }

        const sidebarHtml = await response.text();

        document.getElementById("app-event-sidebar").innerHTML = sidebarHtml;

        initEventNavigation();

        initCoursesDropdown();

        const id = getEventId();

        if (id) {
            const event = await fetchEvent(id);
            renderCourseLinks(event);
        }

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
    const links = document.querySelectorAll("a.event-navigation-link");

    links.forEach(link => {
        const path = link.getAttribute("href");
        link.href = `${path}?id=${id}`;

        if(path === currentPath) {
            link.classList.add("active");
        }
    });
}

function initCoursesDropdown() {
    const dropdown = document.querySelector(".event-navigation-dropdown");
    const trigger = dropdown.querySelector(".event-dropdown-trigger");

    function setOpen(isOpen) {
        dropdown.classList.toggle("open", isOpen);
        trigger.setAttribute("aria-expanded", String(isOpen));
    }

    dropdown.addEventListener("mouseenter", () => {
        setOpen(true);
    });

    dropdown.addEventListener("mouseleave", () => {
        setOpen(false);
    });

    trigger.addEventListener("click", () => {
        if (!window.matchMedia("(hover: hover)").matches) {
            setOpen(!dropdown.classList.contains("open"));
        }
    });
}

function renderCourseLinks(event) {
    const container = document.getElementById("event-course-links");

    const races = [...(event.races ?? [])]
        .sort((a, b) => new Date(a.startTime) - new Date(b.startTime));

    container.innerHTML = "";

    races.forEach(race => {
        const link = document.createElement("a");

        link.className = "event-course-link";
        link.href = `/event-courses.html?id=${event.id}&raceId=${race.id}`;
        link.textContent = race.name;

        if (
            window.location.pathname === "/event-courses.html" &&
            String(race.id) === getRaceId()
        ) {
            link.classList.add("active");
        }

        container.appendChild(link);
    });
}

loadSidebar();
