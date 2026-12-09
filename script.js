const form = document.getElementById("contact-form");

form.addEventListener("submit", function(event) {

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
        
    }

    else if(!email.includes("@") || !email.includes(".")) {
        event.preventDefault();
        alert("Please enter a valid email address.");
    }

    else {
        event.preventDefault();
        alert("Thank you! Your message was sent.");
        form.reset();
    }
});