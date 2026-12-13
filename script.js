const form = document.getElementById("form");
const weatherContainer = document.getElementById("weather-container");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const KEY = "4bcb02108e5042bc92f19671a0275fbb";

  const formData = new FormData(e.target);
  const city = formData.get("input")?.trim();

  if (!city) {
    weatherContainer.innerHTML = `<p class="status-msg error">Please enter a city name.</p>`;
    return;
  }

  weatherContainer.innerHTML = `<p class="status-msg loading">Fetching weather...</p>`;

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${KEY}&units=metric`;

  try {
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(
        res.status === 404
          ? `City "${city}" not found.`
          : `HTTP error! Status: ${res.status}`,
      );
    }

    const weather = await res.json();
    const name = `${weather.name}, ${weather.sys.country}`;
    const temp = Math.round(weather.main.temp);
    const tempFeelsLike = Math.round(weather.main.feels_like);
    const humidity = weather.main.humidity;
    const wind = weather.wind.speed;
    const description = weather.weather[0].description;
    const iconCode = weather.weather[0].icon;

    weatherContainer.innerHTML = `
      <div class="weather-card">
        <div class="city-name">${name}</div>
        <img
          class="weather-icon"
          src="https://openweathermap.org/img/wn/${iconCode}@2x.png"
          alt="${description}"
        />
        <div class="temperature">${temp}°C</div>
        <div class="condition">${description}</div>
        <div class="feels-like">Feels like ${tempFeelsLike}°C</div>

        <div class="details-grid">
          <div class="detail-box">
            <span class="material-symbols-outlined">humidity_percentage</span>
            <div class="detail-info">
              <div class="detail-value">${humidity}%</div>
              <div class="detail-label">Humidity</div>
            </div>
          </div>

          <div class="detail-box">
            <span class="material-symbols-outlined">air</span>
            <div class="detail-info">
              <div class="detail-value">${wind} m/s</div>
              <div class="detail-label">Wind Speed</div>
            </div>
          </div>
        </div>
      </div>
    `;
  } catch (error) {
    console.error(error);
    weatherContainer.innerHTML = `<p class="status-msg error">${error.message}</p>`;
  }
});
