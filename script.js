// 1. Paste your OpenWeatherMap API key between the quotes
const API_KEY = "70179288ce4e3962226e3efd4e042cdc";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const message = document.getElementById("message");
const result = document.getElementById("result");

async function getWeather() {
  const city = cityInput.value.trim();

  if (city === "") {
    message.textContent = "Please enter a city name.";
    result.classList.add("hidden");
    return;
  }

  const url =
    "https://api.openweathermap.org/data/2.5/weather?q=" +
    encodeURIComponent(city) +
    "&appid=" + API_KEY +
    "&units=metric";

  try {
    message.textContent = "Loading...";
    const response = await fetch(url);   // Fetch API
    const data = await response.json();  // JSON parsing

    if (data.cod !== 200) {
      message.textContent = "City not found. Please try again.";
      result.classList.add("hidden");
      return;
    }

    // Show the data on the page
    document.getElementById("cityName").textContent = data.name + ", " + data.sys.country;
    document.getElementById("temp").textContent = Math.round(data.main.temp) + "°C";
    document.getElementById("condition").textContent = data.weather[0].description;
    document.getElementById("humidity").textContent = "Humidity: " + data.main.humidity + "%";
    document.getElementById("icon").src =
      "https://openweathermap.org/img/wn/" + data.weather[0].icon + "@2x.png";

    message.textContent = "";
    result.classList.remove("hidden");
  } catch (error) {
    message.textContent = "Something went wrong. Check your internet or API key.";
  }
}

searchBtn.addEventListener("click", getWeather);
cityInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") getWeather();
});
