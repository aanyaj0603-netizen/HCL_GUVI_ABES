const registrationForm = document.getElementById("registration-form");
const formMessage = document.getElementById("form-message");

registrationForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!registrationForm.reportValidity()) {
        return;
    }

    const formData = new FormData(registrationForm);
    const name = formData.get("name").trim();
    const eventName = formData.get("event");

    formMessage.textContent = `Thanks, ${name}! You selected ${eventName}.`;
    registrationForm.reset();
});
