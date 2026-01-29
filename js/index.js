const API_KEY = "bcb080f9e1d0bded02f036ff18ed4d1e";

/* Load weather using user's location */
document.addEventListener("DOMContentLoaded", () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        getWeatherByLocation(lat, lon);
      },
      () => {
        alert("Location access denied. Please search city manually.");
      }
    );
  } else {
    alert("Geolocation not supported by this browser");
  }
});

/* Get weather by latitude & longitude */
async function getWeatherByLocation(lat, lon) {
  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}`
    );

    const data = await res.json();
    displayWeather(data);
  } catch (err) {
    console.error("Error fetching location weather:", err);
  }
}

/* Search weather by city */
document.getElementById("search").addEventListener("click", async () => {
  const city = document.getElementById("city").value.trim();

  if (!city) {
    alert("Please enter a city name");
    return;
  }

  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`
    );

    if (!res.ok) {
      alert(`${city} not found`);
      return;
    }

    const data = await res.json();
    displayWeather(data);
  } catch (error) {
    console.error("Error fetching city weather:", error);
  }
});

/* Display weather on UI */
function displayWeather(data) {
  const clouds = data.clouds.all;

  const cloudyBg =
    "url('https://images.pexels.com/photos/209831/pexels-photo-209831.jpeg')";
  const clearBg =
    "url('https://t3.ftcdn.net/jpg/14/63/72/50/360_F_1463725010_Omm579saIDvqCYqXN3rBRbTQ0SBR0sby.jpg')";

  document.body.style.backgroundImage = clouds >= 75 ? cloudyBg : clearBg;
  document.body.style.backgroundSize = "cover";
  document.body.style.backgroundPosition = "center";
  document.body.style.transition = "background-image 1s ease-in-out";

  const html = `
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">

      <!-- WEATHER SUMMARY -->
      <div class="flex bg-blue-500/60 items-center justify-between p-4 rounded-xl">
        <div>
          <h2 class="text-3xl font-bold">${data.name}</h2>
          <p class="font-semibold">${data.weather[0].main}</p>
          <p class="capitalize">${data.weather[0].description}</p>
          <p class="text-3xl font-bold mt-2">
            ${(data.main.temp - 273.15).toFixed(1)}°C
          </p>
        </div>

        <img
          src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png"
          class="w-28 h-28"
        />
      </div>

      <!-- TEMP DETAILS -->
      <div class="bg-gray-100/30 p-4 rounded-xl md:col-span-2">
        <h3 class="text-lg font-semibold mb-2">Temperature Details</h3>
        <div class="grid grid-cols-2 gap-3">
          <p><b>Feels Like:</b> ${(data.main.feels_like - 273.15).toFixed(1)}°C</p>
          <p><b>Min:</b> ${(data.main.temp_min - 273.15).toFixed(1)}°C</p>
          <p><b>Max:</b> ${(data.main.temp_max - 273.15).toFixed(1)}°C</p>
          <p><b>Humidity:</b> ${data.main.humidity}%</p>
        </div>
      </div>

      <!-- WIND + CLOUDS -->
      <div class="grid grid-cols-2 gap-4">
        <div class="bg-gray-100/40 p-4 rounded-xl">
          <h3 class="font-semibold">Wind</h3>
          <p>Speed: ${data.wind.speed} m/s</p>
          <p>Direction: ${data.wind.deg}°</p>
        </div>

        <div class="bg-gray-100/40 p-4 rounded-xl">
          <h3 class="font-semibold">Clouds</h3>
          <p>${data.clouds.all}%</p>
        </div>
      </div>

      <!-- SUN -->
      <div class="grid grid-cols-2 gap-4 md:col-span-2">
        <div class="bg-yellow-100/40 p-4 rounded-xl">
          <h3 class="font-semibold">Sunrise</h3>
          <p>${new Date(data.sys.sunrise * 1000).toLocaleTimeString()}</p>
        </div>

        <div class="bg-yellow-100/40 p-4 rounded-xl">
          <h3 class="font-semibold">Sunset</h3>
          <p>${new Date(data.sys.sunset * 1000).toLocaleTimeString()}</p>
        </div>
      </div>
    </div>

    <div class="bg-gray-100/30 p-4 rounded-xl mt-4">
      <h3 class="font-semibold">Other Details</h3>
      <p>Visibility: ${data.visibility / 1000} km</p>
      <p>Country: ${data.sys.country}</p>
    </div>
  `;

  document.getElementById("display").innerHTML = html;
}
