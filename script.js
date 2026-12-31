
// Learn More button
function showMessage() {
    alert("Welcome! Thank you for visiting my portfolio website.");
}

// Contact button
function contactMe() {
    alert("You can contact me at: example@gmail.com");
}

// Dark Mode functionality
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeBtn.textContent = "Light Mode";
    } else {
        themeBtn.textContent = "Dark Mode";
    }

});
