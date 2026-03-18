// NOTE: Requires an OpenWeatherMap API key.
//   1. Sign up at https://openweathermap.org/api
//   2. Replace YOUR_API_KEY_HERE in this file with your key
import React, { useState } from "react";
import { FiSearch } from "react-icons/fi";
import "./styles.css";

// weatherService
const API_KEY = "YOUR_API_KEY_HERE";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

async function fetchWeather(city) {
  if (!city) throw new Error("City is required");

  const response = await fetch(
    `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`
  );

  if (!response.ok) {
    throw new Error("City not found");
  }

  return response.json();
}

function WeatherApp() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch weather data
  const handleSearch = async () => {
    if (!city.trim()) return;

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const data = await fetchWeather(city);
      setWeather(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="wa-app">
      <h1>Weather App</h1>

      {/* Search Box */}
      <div className="wa-search">
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          className="wa-input"
        />
        <button className="wa-btn" onClick={handleSearch}>
          <FiSearch /> Search
        </button>
      </div>

      {/* States */}
      {loading && <p>Loading...</p>}
      {error && <p className="wa-error">{error}</p>}

      {/* Weather Data */}
      {weather && (
        <div className="wa-card">
          <h2>{weather.name}</h2>
          <p>Temperature: {weather.main.temp}°C</p>
          <p>Condition: {weather.weather[0].description}</p>
          <p>Humidity: {weather.main.humidity}%</p>
        </div>
      )}
    </div>
  );
}

export default WeatherApp;
