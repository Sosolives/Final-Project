const form = document.getElementById("signup-form");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.querySelector(".fullname").value;
  const email = document.querySelector(".email").value;
  const password = document.querySelector(".password").value;

  fetch("https://simple-crud-backend-6o49.onrender.com/api/v1/auth/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name,
      email,
      password,
    }),
  })
    .then((res) => res.json())
    .then((data) => {
      console.log("FULL RESPONSE:", data);
      alert(data.message);
    })
    .catch((err) => {
      console.error("Error:", err);
    });
});