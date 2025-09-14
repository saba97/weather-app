import { useState } from "react";

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const apiKey = "b589769a621ac3c34b65c847933b89ab"; // اینو بعد از ثبت‌نام میزاری

  const getWeather = async () => {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=fa`
      );
      const data = await res.json();
      if (data.cod === "404") {
        setWeather({ error: "city not found!" });
      } else {
        setWeather(data);
      }
    } catch (err) {
      setWeather({ error: "Ran into a problem" });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-indigo-600 flex flex-col items-center justify-center p-6 text-white">
      <h1 className="text-3xl font-bold mb-6">Weather Application🌦️</h1>
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder=" Enter City Name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="px-4 py-2 rounded-lg text-black w-64"
        />
        <button
          onClick={getWeather}
          className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-4 py-2 rounded-lg"
        >
          Search
        </button>
      </div>

      {weather && (
        <div className="bg-white/20 backdrop-blur-lg rounded-2xl p-6 shadow-xl w-80 text-center">
          {weather.error ? (
            <p>{weather.error}</p>
          ) : (
            <>
              <h2 className="text-2xl font-bold">
                {weather.name}, {weather.sys.country}
              </h2>
              <p className="capitalize">{weather.weather[0].description}</p>
              <p className="text-4xl font-bold mt-2">
                🌡️ {Math.round(weather.main.temp)} °C
              </p>
            </>
          )}
        </div>
      )}
    </div>
  );
}
