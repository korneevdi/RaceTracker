async function loadHeader() {
    try {
        const response = await fetch("/header.html");

        if (!response.ok) {
            throw new Error("Failed to load header");
        }

        const headerHtml = await response.text();

        document.getElementById("app-header").innerHTML = headerHtml;

        lucide.createIcons();

        initLanguageMenu();

    } catch (error) {
        console.error("Error loading header:", error);
    }
}

function initLanguageMenu() {

    const languageMenu = document.querySelector(".language-menu");
    const languageButton = document.querySelector(".language-button");
    const languageDropdown = document.querySelector(".language-dropdown");
    const languageOptions = document.querySelectorAll(".language-option");


    // Open and close dropdown

    languageButton.addEventListener("click", function() {

        languageDropdown.classList.toggle("active");

        const isOpen = languageDropdown.classList.contains("active");

        languageButton.setAttribute("aria-expanded", isOpen);

    });


    // Close dropdown when clicking outside

    document.addEventListener("click", function(event) {

        if (!languageMenu.contains(event.target)) {

            languageDropdown.classList.remove("active");

            languageButton.setAttribute("aria-expanded", "false");

        }

    });


    // Close dropdown when pressing Escape

    document.addEventListener("keydown", function(event) {

        if (event.key === "Escape") {

            languageDropdown.classList.remove("active");

            languageButton.setAttribute("aria-expanded", "false");

        }

    });


    // Close dropdown after clicking a language

    languageOptions.forEach(function(option) {

        option.addEventListener("click", function() {

            const selectedLanguage = option.dataset.language;

            document.getElementById("current-language").textContent = selectedLanguage;

            languageDropdown.classList.remove("active");

            languageButton.setAttribute("aria-expanded", "false");

        });

    });

}

loadHeader();
