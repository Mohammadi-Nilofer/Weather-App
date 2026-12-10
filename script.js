const API_BASE = "https://api.openweathermap.org/data/2.5/weather";

const apiKeyInput = document.getElementById("apiKey");
const cityInput = document.getElementById("city");
const countryInput = document.getElementById("country");
const form = document.getElementById("weatherForm");
const btn = document.getElementById("getWeatherBtn");
const errorEl = document.getElementById("error");
const weatherEl = document.getElementById("weather");

const locationEl = document.getElementById("location");
const conditionEl = document.getElementById("condition");
const temperatureEl = document.getElementById("temperature");
const feelsLikeEl = document.getElementById("feelsLike");
const humidityEl = document.getElementById("humidity");
const windEl = document.getElementById("wind");
const pressureEl = document.getElementById("pressure");

function showError(message) {
  weatherEl.classList.add("hidden");
  errorEl.textContent = message;
  errorEl.classList.remove("hidden");
}

function hideError() {
  errorEl.classList.add("hidden");
}

function showWeather() {
  errorEl.classList.add("hidden");
  weatherEl.classList.remove("hidden");
}

function setLoading(loading) {
  btn.disabled = loading;
  btn.textContent = loading ? "Fetching..." : "Get Weather";
}

function roundTemp(value) {
  return Math.round(value);
}

async function fetchWeather(apiKey, city, country) {
  const query = country ? `${city},${country}` : city;
  const url = `${API_BASE}?q=${encodeURIComponent(query)}&appid=${encodeURIComponent(apiKey)}&units=metric`;

  const response = await fetch(url);

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error("Invalid API key. Please check your OpenWeatherMap API key.");
    }
    if (response.status === 404) {
      throw new Error("Location not found. Please check the city and country.");
    }
    if (response.status === 429) {
      throw new Error("Too many requests. Please try again later.");
    }
    throw new Error(`Request failed (${response.status}). Please try again.`);
  }

  return response.json();
}

function render(data) {
  const name = data.name;
  const country = data.sys && data.sys.country ? data.sys.country : "";
  const condition = (data.weather && data.weather[0] && data.weather[0].description) || "";
  const temp = data.main && data.main.temp != null ? data.main.temp : null;
  const feelsLike = data.main && data.main.feels_like != null ? data.main.feels_like : null;
  const humidity = data.main && data.main.humidity != null ? data.main.humidity : null;
  const pressure = data.main && data.main.pressure != null ? data.main.pressure : null;
  const wind = data.wind && data.wind.speed != null ? data.wind.speed : null;

  locationEl.textContent = country ? `${name}, ${country}` : name;
  conditionEl.textContent = condition.charAt(0).toUpperCase() + condition.slice(1);
  temperatureEl.textContent = temp != null ? roundTemp(temp) : "--";
  feelsLikeEl.textContent = feelsLike != null ? roundTemp(feelsLike) : "--";
  humidityEl.textContent = humidity != null ? humidity : "--";
  pressureEl.textContent = pressure != null ? pressure : "--";
  windEl.textContent = wind != null ? wind : "--";

  showWeather();
}

async function handleSubmit(event) {
  event.preventDefault();
  hideError();

  const apiKey = apiKeyInput.value.trim();
  const city = cityInput.value.trim();
  const country = countryInput.value.trim();

  if (!apiKey) {
    showError("Please enter your OpenWeatherMap API key.");
    return;
  }
  if (!city) {
    showError("Please enter a city.");
    return;
  }

  setLoading(true);
  try {
    const data = await fetchWeather(apiKey, city, country);
    render(data);
  } catch (err) {
    showError(err.message || "An unexpected error occurred. Please try again.");
  } finally {
    setLoading(false);
  }
}

form.addEventListener("submit", handleSubmit);
