import { Search, Droplets, Wind } from "lucide-react";
import { useState } from "react";


const WeatherCard = () => {
  // state for user input
  const [city, setCity] = useState("");


  // state for API data
  const [weatherData, setWeatherData] = useState(null);

  // loading & error
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

   





  const fetchWeather = async () => {
    if (!city) return; // Agar input empty hai to return
    setLoading(true);
    setError("");
    setWeatherData(null);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=eeefda08b63300f67ef928fbd3e47147&units=metric`
      );
      const data = await response.json();

      if (data.cod === "404") {
        setError("City not found");
      } else {
        setWeatherData(data);
      }
    } catch (err) {
      setError("Something went wrong");
    }

    setLoading(false);
  };

  

  return (
    <div className="w-full max-w-md backdrop-blur-lg bg-white/20 border border-white/30 rounded-3xl p-6 shadow-2xl text-white">


      {/* Search Bar */}
      <div className="flex items-center bg-white/30 rounded-full px-4 py-2 mb-6">
        <Search
          className="text-white cursor-pointer"
          size={25}
          onClick={fetchWeather}
        />
        <input
          type="text"
          placeholder="Search city..."
          className="bg-transparent outline-none text-white placeholder-white ml-2 w-full"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && fetchWeather()}
        />
      </div>

      {/* Loading & Error */}
      {loading && <p className="text-center mb-4">Loading...</p>}
      {error && <p className="text-center mb-4">{error}</p>}

      {/* Weather Display */}
      {weatherData ? (
        <>
          {/* City Name */}
          <h2 className="text-center text-2xl font-semibold mb-4">
            {weatherData.name}
          </h2>

          {/* Weather Icon */}
          <div className="flex justify-center mb-4 text-6xl">
            <img
              src={`http://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
              alt="weather icon"
            />
          </div>

          {/* Temperature */}
          <h1 className="text-center text-5xl font-bold mb-2">
            {Math.round(weatherData.main.temp)}°C
          </h1>

          {/* Weather Description */}
          <p className="text-center text-lg mb-6">
            {weatherData.weather[0].description}
          </p>

          {/* Bottom Info */}
          <div className="flex justify-between gap-4">
            {/* Humidity */}
            <div className="flex-1 bg-white/20 rounded-2xl p-4 text-center">
              <Droplets className="mx-auto mb-2" />
              <p>Humidity</p>
              <h3 className="text-xl font-semibold">
                {weatherData.main.humidity}%
              </h3>
            </div>

            {/* Wind Speed */}
            <div className="flex-1 bg-white/20 rounded-2xl p-4 text-center">
              <Wind className="mx-auto mb-2" />
              <p>Wind Speed</p>
              <h3 className="text-xl font-semibold">
                {weatherData.wind.speed} km/h
              </h3>
            </div>
          </div>
        </>
      ) : (
        // Default static display if no data yet
        <>
          <h2 className="text-center text-2xl font-semibold mb-4">Jaipur</h2>
          <div className="flex justify-center mb-4">
            <div className="text-6xl">☀️</div>
          </div>
          <h1 className="text-center text-5xl font-bold mb-2">32°C</h1>
          <p className="text-center text-lg mb-6">Sunny</p>
          <div className="flex justify-between gap-4">
            <div className="flex-1 bg-white/20 rounded-2xl p-4 text-center">
              <Droplets className="mx-auto mb-2" />
              <p>Humidity</p>
              <h3 className="text-xl font-semibold">60%</h3>
            </div>
            <div className="flex-1 bg-white/20 rounded-2xl p-4 text-center">
              <Wind className="mx-auto mb-2" />
              <p>Wind Speed</p>
              <h3 className="text-xl font-semibold">12 km/h</h3>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default WeatherCard;

