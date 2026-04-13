//WEATHER APP

const weatherform = document.querySelector(".weatherform");
const cityInput = document.querySelector(".cityInput");
const card = document.querySelector(".card");
const apiKey = "YOUR_API_KEY_HERE"; //Replace with your API Key
const spinner = document.querySelector(".spinner");
const searchHistory = document.querySelector(".searchHistory");
let currentTempC = null;
let isCelsius = true;
let tempDisplay = null;

weatherform.addEventListener("submit", async (event) => {
  event.preventDefault();

  const city = cityInput.value;

  if (city) {
    showSpinner(); 
    try {
      const weatherData = await getWeatherData(city);
      displayWeatherInfo(weatherData);
      updateSearchHistory(city);
    } catch (error) {
      console.error(error);
      displayError(error);
    }
    hideSpinner();
  } else {
    displayError("Please Enter a City");
  }
});

async function getWeatherData(city) {
  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;
  const response = await fetch(apiUrl);

  if (!response.ok) {
    throw new Error("Could not fetch weather data.");
  }

  return await response.json();
}

function displayWeatherInfo(data) {
  const {
    name: city,
    main: { temp, humidity },
    weather: [{ description, id }],
  } = data;

  //clar only weather element, not the buttons
  card.querySelectorAll(":not(.toggleUnitBtn)").forEach(el => el.remove());
  card.style.display = "flex";

  const cityDisplay = document.createElement("h1");
  tempDisplay = document.createElement("p");
  const humidityDisplay = document.createElement("p");
  const descDisplay = document.createElement("p");
  const weatherIcon = document.createElement("p");

  cityDisplay.textContent = city;

  currentTempC = temp - 273.15;
  tempDisplay.textContent = `${currentTempC.toFixed(1)}°C`;
  isCelsius = true;

  humidityDisplay.textContent = `Humidity: ${humidity}%`;
  descDisplay.textContent = description;
  weatherIcon.textContent = getWeatherIcon(id);

  cityDisplay.classList.add("cityDisplay");
  tempDisplay.classList.add("tempDisplay");
  humidityDisplay.classList.add("humidityDisplay");
  descDisplay.classList.add("descDisplay");
  weatherIcon.classList.add("weatherIcon");

  card.appendChild(cityDisplay);
  card.appendChild(tempDisplay);
  card.appendChild(humidityDisplay);
  card.appendChild(descDisplay);
  card.appendChild(weatherIcon);

  console.log(data);
}

function getWeatherIcon(weatherId) {
  switch (true) {
    case weatherId >= 200 && weatherId < 300:
      return "⛈️"; //Thuderstorm
    case weatherId >= 300 && weatherId < 400:
      return "🌧️"; //Drizzle
    case weatherId >= 500 && weatherId < 600:
      return "🌧️"; //Rain
    case weatherId >= 600 && weatherId < 700:
      return "❄️"; //Snow
    case weatherId >= 700 && weatherId < 800:
      return "🌫️"; //Atmosphere
    case weatherId == 800:
      return "☀️"; //Clear sky
    case weatherId > 801 && weatherId < 810:
      return "☁️"; //Clouds
    default:
      return "❓"; //Unknown
  }
}

function displayError(message) {
    card.querySelectorAll(":not(.toggleUnitBtn)").forEach(el => el.remove());
  card.style.display = "flex";

  const errorDisplay = document.createElement("p");
  errorDisplay.textContent = message;
  errorDisplay.classList.add("errorDisplay");
  card.appendChild(errorDisplay);
}

//ADDED A GEOLOCATION FUNCTION
const locationBtn = document.querySelector(".locationBtn");

locationBtn.addEventListener("click", () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        showSpinner();
        try {
          const weatherData = await getWeatherByCoords(latitude, longitude);
          displayWeatherInfo(weatherData);
          updateSearchHistory(weatherData.name);
        } catch (error) {
          console.error(error);
          displayError(error);
        }
        hideSpinner();
      },
      () => {
        displayError(
          "Could not get your location. Please allow location access.",
        );
      },
    );
  } else {
    displayError("Geolocation is not supported by your browser.");
  }
});

async function getWeatherByCoords(lat, lon) {
  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}`;
  const response = await fetch(apiUrl);

  if (!response.ok) {
    throw new Error("Could not fetch weather data.");
  }

  return await response.json();
}

//°F / °C toggle buttton
const toggleUnitBtn = document.querySelector(".toggleUnitBtn");

toggleUnitBtn.addEventListener("click", () => {
  if (isCelsius) {
    const tempF = (currentTempC * 9) / 5 + 32;
    tempDisplay.textContent = `${tempF.toFixed(1)}°F`;
    toggleUnitBtn.textContent = "Switch to °C";
    isCelsius = false;
  } else {
    tempDisplay.textContent = `${currentTempC.toFixed(1)}°C`;
    toggleUnitBtn.textContent = "Switch to °F";
    isCelsius = true;
  }
});

//Spinner 
function showSpinner() {
    spinner.style.display = "block";
    card.style.display = "none";
}

function hideSpinner() {
    spinner.style.display = "none";
}

//Search History
function updateSearchHistory(city) {
    let history = JSON.parse(localStorage.getItem("searchHistory")) || [];


    //remove duplicate
    history = history.filter(item => item.toLowerCase() !== city.toLowerCase());

    //add city to the beginning
    history.unshift(city);

    //keep only last 5
    history = history.slice(0, 5);

    localStorage.setItem("searchHistory", JSON.stringify(history));
    displaySearchHistory();
}

function displaySearchHistory() {
    const history = JSON.parse(localStorage.getItem("searchHistory")) || [];

    searchHistory.innerHTML = "";

    history.forEach(city => {
        const btn = document.createElement("button");
        btn.textContent = city;
        btn.classList.add("historyBtn");
        btn.addEventListener("click", async () => {
            showSpinner();
            try {
                const weatherData = await getWeatherData(city);
                displayWeatherInfo(weatherData);
            } catch(error) {
                console.error(error);
                displayError(error);
            }
            hideSpinner();
        });
        searchHistory.appendChild(btn);
    });
}

displaySearchHistory();