import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function WeatherApp() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const getWeather = async () => {
    if (!city) {
      setError("الرجاء إدخال اسم المدينة");
      return;
    }
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&lang=ar&appid=ec90ad2f9fdbe003145e690e6cd6e100`
      );
      const data = await response.json();
      if (data.cod === 200) {
        setWeather(data);
        setError("");
      } else {
        setError("لم يتم العثور على المدينة");
        setWeather(null);
      }
    } catch (err) {
      setError("حدث خطأ أثناء جلب البيانات");
      setWeather(null);
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow p-4 text-center">
        <h2 className="mb-4">تطبيق الطقس</h2>

        <div className="input-group mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="أدخل اسم المدينة"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button className="btn btn-primary" onClick={getWeather}>
            عرض الطقس
          </button>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}

        {weather && (
          <div className="mt-4">
            <h4>{weather.name}, {weather.sys.country}</h4>
            <p className="fs-4">🌡️ {weather.main.temp}°C</p>
            <p>{weather.weather[0].description}</p>
          </div>
        )}
      </div>
    </div>
  );
}
