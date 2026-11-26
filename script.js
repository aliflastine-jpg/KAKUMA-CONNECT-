
// DISPLAY CURRENT YEAR
document.getElementById("year").textContent =
    new Date().getFullYear();

// MOBILE NAVIGATION
const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");

menuButton.addEventListener("click", function() {
    navigation.classList.toggle("active");

    const isOpen = navigation.classList.contains("active");

    menuButton.setAttribute("aria-expanded", isOpen);
});

// CLOSE MENU AFTER SELECTING A LINK
const navigationLinks = navigation.querySelectorAll("a");

navigationLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        navigation.classList.remove("active");
        menuButton.setAttribute("aria-expanded", "false");
    });
});

// INITIAL DEMO STATISTICS
// These are placeholders, not actual community figures.
document.getElementById("reportCount").textContent = "0";
document.getElementById("resolvedCount").textContent = "0";
document.getElementById("opportunityCount").textContent = "0";

console.log("Kakuma Connect homepage loaded successfully!");
