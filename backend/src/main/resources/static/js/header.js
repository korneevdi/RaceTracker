async function loadHeader() {
    try {
        const response = await fetch("/header.html");

        if (!response.ok) {
            throw new Error("Failed to load header");
        }

        const headerHtml = await response.text();

        document.getElementById("app-header").innerHTML = headerHtml;

        lucide.createIcons();

    } catch (error) {
        console.error("Error loading header:", error);
    }
}

loadHeader();
