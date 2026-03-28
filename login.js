// Step 1: Select the form
const form = document.getElementById("loginForm");

form.addEventListener("submit", function (event) {
  event.preventDefault(); 

  // Step 2: Get input values
  const email = document.querySelector(".email").value;
  const password = document.querySelector(".password").value;

  console.log("Email:", email);
  console.log("Password:", password);

  // Step 3: Send login request to API
  fetch("https://simple-crud-backend-6o49.onrender.com/api/v1/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  })
    .then(response => response.json())
    .then(data => {
      console.log("FULL RESPONSE:", data);

      // Step 4: Check if login succeeded
      if (data.token && data.user) {
        alert(data.message || "Login successful!");

        // Step 5: Save token & user info
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        // Step 6: Redirect to dashboard
        window.location.href = "./Dashboard.html";
      } else {
        alert("Login failed");
      }
    })
    .catch(error => {
      console.error("Error:", error);
      alert("Something went wrong: " + error.message);
    });
}); // <-- closes addEventListener