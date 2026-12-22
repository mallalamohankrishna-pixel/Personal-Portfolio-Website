
// =================================
// 1. VARIABLES
// =================================

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");
// Character Counter
const messageInput = document.getElementById("message");
const charCount = document.getElementById("charCount");

messageInput.addEventListener("input", function() {
    charCount.textContent =
        "Characters: " + messageInput.value.length;
});

// =================================
// 2. ARRAY OF OBJECTS
// =================================

const skills = [
    { name: "HTML", show: true },
    { name: "CSS", show: true },
    { name: "JavaScript", show: true },
    { name: "Python", show: true },
    { name: "Git & GitHub", show: true }
];


// =================================
// 3. FILTER ARRAY METHOD
// =================================

const visibleSkills = skills.filter(function(skill) {
    return skill.show === true;
});


// =================================
// 4. DISPLAY SKILLS USING LOOP
// =================================

const skillsContainer = document.querySelector(".skills-container");

visibleSkills.forEach(function(skill) {
    const skillCard = document.createElement("div");

    skillCard.className = "skill";
    skillCard.textContent = skill.name;

    skillCard.addEventListener("click", function() {
        alert("You selected " + skill.name);
    });

    skillsContainer.appendChild(skillCard);
});


// =================================
// 5. PROJECT SEARCH FEATURE
// =================================

const projectSearch = document.getElementById("projectSearch");

const projectCards = document.querySelectorAll(".project-card");

projectSearch.addEventListener("input", function() {

    const searchText = projectSearch.value.toLowerCase();

    projectCards.forEach(function(card) {

        const projectName = card.querySelector("h3").textContent.toLowerCase();

        if (projectName.includes(searchText)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

});


 // =================================
 // 6. DELETE PROJECT FEATURE
 // =================================

const deleteButtons = document.querySelectorAll(".delete-btn");

deleteButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const projectCard = button.closest(".project-card");

        projectCard.remove();

    });

});



// =================================
// 5. CONTACT FORM EVENT
// =================================

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();


    // CONDITIONAL STATEMENTS

    if (name === "" || email === "" || message === "") {

        formMessage.textContent = "Please fill all fields.";
        return;

    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

        formMessage.textContent = "Please enter a valid email.";
        return;

    }
    // Check message length

if (message.length < 10) {

    formMessage.textContent =
        "Message must contain at least 10 characters.";

    return;

}


    // OBJECT

    const contactDetails = {
        userName: name,
        userEmail: email,
        userMessage: message
    };


    // SUCCESS MESSAGE

    formMessage.textContent =
        "Thank you, " + contactDetails.userName +
        "! Your message has been received.";


    // CLEAR FORM

    contactForm.reset();

});
