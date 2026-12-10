const form = document.querySelector(".contact-form");

const fullName = document.getElementById("full-name");
const email = document.getElementById("email");
const subject = document.getElementById("subject");
const message = document.getElementById("message");

const note = document.getElementById("form-note");

const fields = [fullName, email, subject, message];

form.addEventListener("submit", function(event) {

    event.preventDefault();

    if (fullName.value.trim() === "" ||
        email.value.trim() === "" ||
        subject.value.trim() === "" ||
        message.value.trim() === "") {

        note.textContent = "Please fill in all fields.";
        note.style.color = "red";

    } else if (!email.validity.valid) {

        note.textContent = "Please enter a valid email address.";
        note.style.color = "red";

    } else {

        note.textContent = "Thank you! Your form is complete.";
        note.style.color = "green";

        form.reset();
    }

});

fields.forEach(function(field) {

    field.addEventListener("blur", function() {

        if (field.value.trim() === "") {
            field.style.borderColor = "red";
        } else {
            field.style.borderColor = "#d6d4ca";
        }

    });

    field.addEventListener("input", function() {

        if (field.value.trim() !== "") {
            field.style.borderColor = "#d6d4ca";
        }

    });

});