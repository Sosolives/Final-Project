// Select the grid container
const courseGrid = document.getElementById("courseGrid");

// Fetch data from Fake Store API
fetch("https://fakestoreapi.com/products")
  .then(response => response.json())
  .then(data => {
    displayCourses(data);
  })
  .catch(error => {
    console.error("Error fetching courses:", error);
  });


function displayCourses(courses) {
  courseGrid.innerHTML = ""; 

  courses.forEach(course => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img  class="image" src="${course.image}" alt="${course.title}">
      <h3>${course.title}</h3>
      <p class="price">$${course.price}</p>
      <p class="category">${course.category}</p>
    `;

    courseGrid.appendChild(card);
  });
}
