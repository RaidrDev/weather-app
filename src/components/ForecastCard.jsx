import { motion } from "framer-motion";
import { Calendar, CloudRain, Droplets, Thermometer, Wind } from "lucide-react";
import React from "react";
import { useWeather } from "../hooks/useWeather";
import { formatTemperature } from "../utils/weatherUtils";
import { WeatherIcon } from "./WeatherIcon";

export const ForecastCard = ({ forecast }) => {
  const { getWeatherIcon } = useWeather();

  // Agrupar datos por día y calcular máximas y mínimas
  const dailyForecast = forecast.list.reduce((acc, item) => {
    const date = new Date(item.dt * 1000);
    const dayKey = date.toDateString();
    
    if (!acc[dayKey]) {
      acc[dayKey] = {
        date: date,
        temps: [],
        humidity: [],
        wind: [],
        precipitation: [],
        weather: item.weather[0],
        dt: item.dt
      };
    }
    
    acc[dayKey].temps.push(item.main.temp);
    acc[dayKey].humidity.push(item.main.humidity);
    acc[dayKey].wind.push(item.wind.speed);
    acc[dayKey].precipitation.push(item.pop * 100); // Probabilidad de precipitación
    
    return acc;
  }, {});

  // Convertir a array y calcular estadísticas
  const forecastData = Object.values(dailyForecast).slice(0, 5).map(day => ({
    ...day,
    maxTemp: Math.max(...day.temps),
    minTemp: Math.min(...day.temps),
    avgTemp: day.temps.reduce((a, b) => a + b, 0) / day.temps.length,
    avgHumidity: Math.round(day.humidity.reduce((a, b) => a + b, 0) / day.humidity.length),
    maxWind: Math.max(...day.wind),
    avgPrecipitation: Math.round(day.precipitation.reduce((a, b) => a + b, 0) / day.precipitation.length)
  }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="w-full max-w-6xl mx-auto"
    >
      <div className="glass-effect rounded-2xl p-6">
        <div className="flex items-center mb-6">
          <Calendar className="w-6 h-6 text-white mr-2" />
          <h3 className="text-2xl font-bold text-white">Pronóstico de 5 Días</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {forecastData.map((day, index) => {
            const weatherIcon = getWeatherIcon(day.weather.id);
            
            return (
              <motion.div
                key={day.dt}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white/10 backdrop-blur-md rounded-xl p-4 text-center hover:bg-white/20 transition-all duration-300"
              >
                <p className="text-sm text-gray-300 mb-2">
                  {day.date.toLocaleDateString("es-ES", { weekday: "short", month: "short", day: "numeric" })}
                </p>
                
                <div className="mb-3 flex justify-center items-center">
                  <WeatherIcon
                    icon={weatherIcon}
                    condition={day.weather.description}
                    size="md"
                  />
                </div>

                <p className="text-xs text-gray-300 mb-2">
                  {day.weather.description}
                </p>

                <div className="space-y-2">
                  <div className="flex items-center justify-center text-sm">
                    <Thermometer className="w-4 h-4 text-red-400 mr-1" />
                    <span className="text-white font-medium">
                      {formatTemperature(day.maxTemp)}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-center text-sm">
                    <Thermometer className="w-4 h-4 text-blue-400 mr-1" />
                    <span className="text-white font-medium">
                      {formatTemperature(day.minTemp)}
                    </span>
                  </div>

                  <div className="flex items-center justify-center text-sm">
                    <Droplets className="w-4 h-4 text-blue-300 mr-1" />
                    <span className="text-white font-medium">
                      {day.avgHumidity}%
                    </span>
                  </div>

                  <div className="flex items-center justify-center text-sm">
                    <CloudRain className="w-4 h-4 text-purple-300 mr-1" />
                    <span className="text-white font-medium">
                      {day.avgPrecipitation}%
                    </span>
                  </div>

                  <div className="flex items-center justify-center text-sm">
                    <Wind className="w-4 h-4 text-green-300 mr-1" />
                    <span className="text-white font-medium">
                      {day.maxWind.toFixed(1)} m/s
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};
