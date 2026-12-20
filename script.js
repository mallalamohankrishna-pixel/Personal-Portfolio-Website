
// Select Contact Form
const contactForm = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");

// Handle Form Submission
contactForm.addEventListener("submit", function(event) {

    // Prevent Page Reload
    event.preventDefault();

    // Get User Input
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    // Display Success Message
    formMessage.textContent =
        "Thank you, " + name + "! Your message has been received.";

    // Clear Form
    contactForm.reset();

});
