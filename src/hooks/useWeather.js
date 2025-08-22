import { useEffect, useState } from "react";
import { WEATHER_API_BASE_URL, WEATHER_API_KEY } from "../config/weather";
import { useGeolocation } from "./useGeolocation";

const API_KEY = WEATHER_API_KEY;
const BASE_URL = WEATHER_API_BASE_URL;

export const useWeather = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const { getLocation, getLocationByCoordinates } = useGeolocation();

  // Cargar clima de ubicación actual al montar el componente
  useEffect(() => {
    loadCurrentLocationWeather();
  }, []);

  // Cargar clima de la ubicación actual
  const loadCurrentLocationWeather = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Obtener ubicación automáticamente
      const location = await getLocation();
      
      if (location && location.coordinates) {
        // Obtener clima por coordenadas
        await fetchWeatherByCoordinates(location.coordinates.lat, location.coordinates.lon);
      }
    } catch (error) {
      console.error('Error cargando clima de ubicación actual:', error);
      setError('No se pudo obtener tu ubicación actual');
    } finally {
      setLoading(false);
    }
  };

  // Obtener clima por coordenadas
  const fetchWeatherByCoordinates = async (lat, lon) => {
    try {
      // Obtener información de la ubicación por coordenadas
      const locationInfo = await getLocationByCoordinates(lat, lon);
      
      if (!locationInfo) {
        throw new Error('No se pudo obtener información de la ubicación');
      }

      // Obtener el clima actual
      const currentResponse = await fetch(
        `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=es`
      );
      
      if (!currentResponse.ok) {
        throw new Error("Error al obtener el clima actual");
      }
      
      const currentData = await currentResponse.json();
      
      // Obtener el pronóstico de 5 días
      const forecastResponse = await fetch(
        `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=es`
      );
      
      if (!forecastResponse.ok) {
        throw new Error("Error al obtener el pronóstico");
      }
      
      const forecastData = await forecastResponse.json();
      
      // Obtener pronóstico por hora
      const hourlyForecastResponse = await fetch(
        `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=es&cnt=48`
      );
      
      let hourlyData = [];
      if (hourlyForecastResponse.ok) {
        const hourlyForecastData = await hourlyForecastResponse.json();
        hourlyData = hourlyForecastData.list;
      }
      
      // Calcular UV aproximado
      let uvValue = null;
      try {
        if (currentData.main && currentData.main.temp) {
          const hour = new Date().getHours();
          const temp = currentData.main.temp;
          
          if (temp > 25 && hour >= 10 && hour <= 16) {
            uvValue = Math.min(10, Math.round(temp / 3 + Math.random() * 2));
          } else if (temp > 20) {
            uvValue = Math.min(8, Math.round(temp / 4 + Math.random() * 1.5));
          } else if (temp > 15) {
            uvValue = Math.min(6, Math.round(temp / 5 + Math.random() * 1));
          } else {
            uvValue = Math.min(4, Math.round(temp / 6 + Math.random() * 0.5));
          }
        }
      } catch (error) {
        // console.log("UV no disponible, usando valor por defecto");
      }
      
      // Combinar los datos
      const combinedData = {
        current: currentData,
        forecast: forecastData,
        hourlyForecast: hourlyData,
        uv: uvValue,
        location: {
          name: locationInfo.city,
          country: locationInfo.country,
          state: locationInfo.region,
          lat: lat,
          lon: lon
        }
      };
      
      setWeatherData(combinedData);
      setSearchQuery(locationInfo.city);
    } catch (error) {
      setError(error.message);
      setWeatherData(null);
    }
  };

  // Obtener clima por búsqueda de ciudad
  const fetchWeather = async (query) => {
    if (!query.trim()) return;
    
    setLoading(true);
    setError(null);
    
    try {
      // Obtener información de la ubicación por nombre de ciudad
      const geoResponse = await fetch(
        `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(query)}&limit=1&appid=${API_KEY}`
      );
      
      if (!geoResponse.ok) {
        throw new Error("Error al obtener información de la ubicación");
      }
      
      const geoData = await geoResponse.json();
      
      if (!geoData || geoData.length === 0) {
        throw new Error("Ciudad no encontrada");
      }
      
      const location = geoData[0];
      
      // Obtener clima por coordenadas
      await fetchWeatherByCoordinates(location.lat, location.lon);
    } catch (error) {
      setError(error.message);
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  const getWeatherIcon = (conditionCode) => {
    // Códigos de OpenWeatherMap: https://openweathermap.org/weather-conditions
    const icons = {
      // Thunderstorm
      200: "⛈️", // thunderstorm with light rain
      201: "⛈️", // thunderstorm with rain
      202: "⛈️", // thunderstorm with heavy rain
      210: "⛈️", // light thunderstorm
      211: "⛈️", // thunderstorm
      212: "⛈️", // heavy thunderstorm
      221: "⛈️", // ragged thunderstorm
      230: "⛈️", // thunderstorm with light drizzle
      231: "⛈️", // thunderstorm with drizzle
      232: "⛈️", // thunderstorm with heavy drizzle
      
      // Drizzle
      300: "🌦️", // light intensity drizzle
      301: "🌦️", // drizzle
      302: "🌦️", // heavy intensity drizzle
      310: "🌦️", // light intensity drizzle rain
      311: "🌦️", // drizzle rain
      312: "🌦️", // heavy intensity drizzle rain
      313: "🌦️", // shower rain and drizzle
      314: "🌦️", // heavy shower rain and drizzle
      321: "🌦️", // shower drizzle
      
      // Rain
      500: "🌧️", // light rain
      501: "🌧️", // moderate rain
      502: "🌧️", // heavy intensity rain
      503: "🌧️", // very heavy rain
      504: "🌧️", // extreme rain
      511: "🌧️", // freezing rain
      520: "🌧️", // light intensity shower rain
      521: "🌧️", // shower rain
      522: "🌧️", // heavy intensity shower rain
      531: "🌧️", // ragged shower rain
      
      // Snow
      600: "🌨️", // light snow
      601: "🌨️", // snow
      602: "🌨️", // heavy snow
      611: "🌨️", // sleet
      612: "🌨️", // light shower sleet
      613: "🌨️", // shower sleet
      615: "🌨️", // light rain and snow
      616: "🌨️", // rain and snow
      620: "🌨️", // light shower snow
      621: "🌨️", // shower snow
      622: "🌨️", // heavy shower snow
      
      // Atmosphere
      700: "🌫️", // mist
      701: "🌫️", // smoke
      702: "🌫️", // haze
      703: "🌫️", // sand/dust whirls
      704: "🌫️", // fog
      705: "🌫️", // sand
      711: "🌫️", // dust
      721: "🌫️", // sand/dust whirls
      722: "🌫️", // sand
      731: "🌫️", // sand/dust whirls
      741: "🌫️", // fog
      751: "🌫️", // sand
      761: "🌫️", // dust
      762: "🌫️", // volcanic ash
      771: "🌫️", // squalls
      781: "🌫️", // tornado
      
      // Clear
      800: "☀️", // clear sky
      
      // Clouds
      801: "⛅", // few clouds: 11-25%
      802: "⛅", // scattered clouds: 25-50%
      803: "☁️", // broken clouds: 51-84%
      804: "☁️", // overcast clouds: 85-100%
    };
    
    return icons[conditionCode] || "🌤️"; // Default icon
  };

  return {
    weatherData,
    loading,
    error,
    searchQuery,
    fetchWeather,
    loadCurrentLocationWeather,
    getWeatherIcon,
  };
};
