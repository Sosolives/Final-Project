const form = document.querySelector("form");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.querySelector(".email").value;

    const passwords = document.querySelectorAll(".password");
    const password = passwords[0].value;
    const confirmPassword = passwords[1].value;

    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }

    if (password.length < 6) {
        alert("Password must be at least 6 characters!");
        return;
    }

    alert("Password successfully reset!");
});