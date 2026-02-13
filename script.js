const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

const form = document.getElementById("contact-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const successMessage = document.getElementById("form-success");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    let isValid = true;

    document.querySelectorAll(".error").forEach(el => el.textContent = "");
    successMessage.textContent = "";

    if (nameInput.value.trim() === "") {
        showError(nameInput, "Name is required");
        isValid = false;
    }

    if (!validateEmail(emailInput.value.trim())) {
        showError(emailInput, "Enter a valid email");
        isValid = false;
    }

    if (messageInput.value.trim().length < 10) {
        showError(messageInput, "Message must be at least 10 characters");
        isValid = false;
    }

    if (isValid) {
        successMessage.textContent = "Message sent successfully!";
        form.reset();
    }
});

function showError(input, message) {
    const errorElement = input.parentElement.querySelector(".error");
    errorElement.textContent = message;
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}