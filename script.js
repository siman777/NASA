const url = "https://api.nasa.gov/planetary/apod";
const api_key = "DFfKmnnPtQf7rhJkdRcDt8dBq9qwgMQHDrMrqQFM";

const arr = JSON.parse(localStorage.getItem("dates")) || [];
const imgContainer = document.querySelector("#current-image-container");
const searchHistory = document.querySelector("#search-history");
const searchForm = document.querySelector("#search-form");


searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const inputdate = document.querySelector("#search-input").value;
  if (!inputdate) return;
  console.log(inputdate);
  displayImage(inputdate);
})

searchHistory.addEventListener("click", (e) => {
  if (e.target.classList.contains("a-tag")) {
    e.preventDefault();
    const date = e.target.textContent;
    displayImage(date);
  }
})


async function getImageOfTheDay(currentDate) {
  try {
    const res = await fetch(`${url}?date=${currentDate}&api_key=${api_key}`);
if (!res.ok) {
    throw new Error(`HTTP Error: ${res.status} - ${res.statusText}`);
}
    const data = await res.json();
    console.log(data);
    if (!arr.includes(currentDate)) {
      arr.push(currentDate);
      saveSearch();
    }
    addSearchToHistory();
    return data;
  } catch (error) {
    console.log(error.message);
    imgContainer.textContent = error.message;
  }
}

function getCurrentImageOfTheDay() {
  const currentDate = new Date().toISOString().split("T")[0];
  displayImage(currentDate);
}

async function displayImage(currDate) {
  const data = await getImageOfTheDay(currDate);

  if (!data) return;

  imgContainer.innerHTML = "";

  const heading = document.createElement("h1");
  heading.textContent = `Picture of the ${currDate}`;

  const image = document.createElement("img");
  image.src = data.url;
  image.style.width = "100%";
  image.style.height = "auto";

  const title = document.createElement("h2");
  title.textContent = data.title;

  const description = document.createElement("p");
  description.textContent = data.explanation;

  imgContainer.append(heading, image, title, description);
}


function addSearchToHistory() {
  searchHistory.innerHTML = "";
  arr.forEach((date) => {
    const newEntry = document.createElement("li");
    const anchor = document.createElement("a");
    anchor.href = "#"
    anchor.textContent = date;
    anchor.className = "a-tag";
    newEntry.append(anchor)
    searchHistory.appendChild(newEntry);
  })
}

function saveSearch() {
  localStorage.setItem("dates", JSON.stringify(arr));
}

function start() {
  getCurrentImageOfTheDay();
  addSearchToHistory();
}

start();