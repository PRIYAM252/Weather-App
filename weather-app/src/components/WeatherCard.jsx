import React from "react";

function normalizeCityName(name) {
  return name.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function WeatherCard({ weather }) {
  const iconCode = weather.weather[0].icon;
  const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  const cityName = normalizeCityName(weather.name);

  return (
    <div className="weather-card">
      <h2>{cityName}</h2>
      <img src={iconUrl} alt="weather icon" />
      <h3 style={{ textTransform: 'capitalize' }}>{weather.weather[0].description}</h3>
      <p>🌡 Temp: {weather.main.temp}°C</p>
      <p>💨 Wind: {weather.wind.speed} m/s</p>
      <p>☁ Humidity: {weather.main.humidity}%</p>
    </div>
  );
}

export default WeatherCard;
