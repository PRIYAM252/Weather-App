import { useState } from 'react';
import axios from 'axios';
import WeatherCard from './components/WeatherCard';

const API_KEY = 'a676ca5c6df41ce666d2ed10730c0069';

const biharCities = [
  "Patna", "Gaya", "Bhagalpur", "Muzaffarpur", "Purnia", "Darbhanga", "Arrah",
  "Begusarai", "Katihar", "Munger", "Chhapra", "Bihar Sharif", "Sasaram",
  "Hajipur", "Dehri", "Motihari", "Samastipur", "Siwan", "Nawada",
  "Aurangabad", "Sitamarhi", "Bettiah", "Jamalpur", "Buxar", "Khagaria"
];

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);

  const fetchWeather = async () => {
    if (!city) return;
    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      setWeather(res.data);
    } catch (err) {
      alert('City not found!');
    }
  };

  return (
    <div style={{ textAlign: 'center', padding: '2rem' }}>
      <h1>🌤 Bihar Weather App</h1>
      
      {/* City Selector */}
      <select
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={{ padding: '10px', center: '10px' }}
      >
        <option value="">-- Select City --</option>
        {biharCities.map((c, index) => (
          <option key={index} value={c}>{c}</option>
        ))}
      </select>

      <button
  onClick={fetchWeather}
  style={{
    padding: '10px 20px',
    backgroundColor: '#834751ff',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer'
  }}
>
  Get Weather
</button>


      {weather && <WeatherCard weather={weather} />}
    </div>

  );
}

export default App;
