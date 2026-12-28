
"use strict";

const WEATHER_API = "https://api.open-meteo.com/v1/forecast";

// Bengaluru is used if location access is unavailable.
const DEFAULT_LOCATION = {
    latitude: 12.9716,
    longitude: 77.5946
};

function getWeatherDescription(code) {
    const conditions = {
        0: "Clear Sky",
        1: "Mainly Clear",
        2: "Partly Cloudy",
        3: "Overcast",
        45: "Foggy",
        48: "Foggy",
        51: "Light Drizzle",
        53: "Drizzle",
        55: "Heavy Drizzle",
        61: "Light Rain",
        63: "Moderate Rain",
        65: "Heavy Rain",
        71: "Light Snow",
        73: "Snow",
        75: "Heavy Snow",
        80: "Rain Showers",
        81: "Moderate Rain Showers",
        82: "Heavy Rain Showers",
        95: "Thunderstorm",
        96: "Thunderstorm with Hail",
        99: "Heavy Thunderstorm"
    };

    return conditions[code] || "Weather Unavailable";
}

function getWeatherAdvice(temp, humidity, rainfall) {
    const advice = [];

    if (rainfall >= 5) {
        advice.push("Rain is expected. Avoid unnecessary irrigation.");
    } else {
        advice.push("Check soil moisture before watering crops.");
    }

    if (humidity >= 80) {
        advice.push("High humidity may increase fungal disease risk. Monitor leaves regularly.");
    }

    if (temp >= 35) {
        advice.push("High temperature detected. Provide adequate irrigation and protect sensitive crops.");
    } else if (temp <= 15) {
        advice.push("Cool conditions detected. Monitor crops for temperature stress.");
    }

    if (advice.length === 1) {
        advice.push("Regularly inspect crops for disease symptoms.");
    }

    return advice;
}

async function loadWeather(latitude, longitude) {
    const container = document.getElementById("weatherReport");
    if (!container) return;

    container.innerHTML = "<p>Loading live weather report...</p>";

    try {
        const url = new URL(WEATHER_API);

        url.search = new URLSearchParams({
            latitude,
            longitude,
            current: [
                "temperature_2m",
                "relative_humidity_2m",
                "apparent_temperature",
                "precipitation",
                "weather_code",
                "wind_speed_10m"
            ].join(","),
            daily: "precipitation_sum",
            timezone: "auto",
            forecast_days: "1"
        });

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Weather service unavailable.");
        }

        const data = await response.json();
        const current = data.current;

        if (!current) {
            throw new Error("Weather information unavailable.");
        }

        const temperature = current.temperature_2m;
        const humidity = current.relative_humidity_2m;
        const rainfall = data.daily?.precipitation_sum?.[0] ?? 0;
        const wind = current.wind_speed_10m;
        const description = getWeatherDescription(current.weather_code);
        const advice = getWeatherAdvice(temperature, humidity, rainfall);

        container.innerHTML = `
            <div class="weather-grid">
                <div class="weather-item">
                    <span>🌡️ Temperature</span>
                    <strong>${temperature} °C</strong>
                </div>
                <div class="weather-item">
                    <span>💧 Humidity</span>
                    <strong>${humidity}%</strong>
                </div>
                <div class="weather-item">
                    <span>🌧️ Rainfall (Today)</span>
                    <strong>${rainfall} mm</strong>
                </div>
                <div class="weather-item">
                    <span>💨 Wind Speed</span>
                    <strong>${wind} km/h</strong>
                </div>
            </div>

            <h3 class="weather-condition">${description}</h3>

            <div class="weather-advice">
                <h4>🌱 Farming Advice</h4>
                <ul>
                    ${advice.map(item => `<li>${item}</li>`).join("")}
                </ul>
            </div>

            <p class="weather-location">
                Weather based on your selected location.
                Source: Open-Meteo
            </p>
        `;

    } catch (error) {
        console.error("Weather error:", error);
        container.innerHTML =
            "<p>Unable to load weather. Please check your internet connection and try again.</p>";
    }
}

function initializeWeather() {
    if (!navigator.geolocation) {
        loadWeather(
            DEFAULT_LOCATION.latitude,
            DEFAULT_LOCATION.longitude
        );
        return;
    }

    navigator.geolocation.getCurrentPosition(
        position => {
            loadWeather(
                position.coords.latitude,
                position.coords.longitude
            );
        },
        () => {
            loadWeather(
                DEFAULT_LOCATION.latitude,
                DEFAULT_LOCATION.longitude
            );
        },
        { timeout: 8000 }
    );
}

document.addEventListener("DOMContentLoaded", initializeWeather);
