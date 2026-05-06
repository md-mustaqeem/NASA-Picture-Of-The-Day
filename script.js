const API_KEY = "3tTLxZMNXhYx27uPtzRAXcwOo9Ofs5J1exZmFwyZ";

const currentImageContainer = document.getElementById(
  "current-image-container",
);

const searchHistory = document.getElementById("search-history");

const searchForm = document.getElementById("search-form");

const searchInput = document.getElementById("search-input");

async function getCurrentImageOfTheDay() {
  const currentDate = new Date().toISOString().split("T")[0];

  try {
    const response = await fetch(
      `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}&date=${currentDate}`,
    );

    const data = await response.json();

    displayImage(data);
  } catch (error) {
    showError("Failed to load current image.");
  }
}

async function getImageOfTheDay(date) {
  try {
    const response = await fetch(
      `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}&date=${date}`,
    );

    const data = await response.json();

    displayImage(data);

    saveSearch(date);

    addSearchToHistory();
  } catch (error) {
    showError("Failed to load image.");
  }
}

function displayImage(data) {
  currentImageContainer.innerHTML = `
  
    <div class="image-card">
    
      <h2>${data.title}</h2>

      ${
        data.media_type === "image"
          ? `<img src="${data.url}" alt="${data.title}" />`
          : `<iframe 
              width="100%" 
              height="500"
              src="${data.url}"
              frameborder="0"
              allowfullscreen>
            </iframe>`
      }

      <p>${data.explanation}</p>

      <p class="date">Date : ${data.date}</p>

    </div>
  `;
}

function saveSearch(date) {
  let searches = JSON.parse(localStorage.getItem("searches")) || [];

  if (!searches.includes(date)) {
    searches.push(date);

    localStorage.setItem("searches", JSON.stringify(searches));
  }
}

function addSearchToHistory() {
  let searches = JSON.parse(localStorage.getItem("searches")) || [];

  searchHistory.innerHTML = "";

  searches.forEach((date) => {
    const li = document.createElement("li");

    li.textContent = date;

    li.addEventListener("click", () => {
      getImageOfTheDay(date);
    });

    searchHistory.appendChild(li);
  });
}

function showError(message) {
  currentImageContainer.innerHTML = `
  
    <p class="error">${message}</p>
  
  `;
}

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const selectedDate = searchInput.value;

  if (selectedDate) {
    getImageOfTheDay(selectedDate);
  }
});

getCurrentImageOfTheDay();

addSearchToHistory();
