import { motion } from "framer-motion";
import { Droplets, Eye, Gauge, Sun, Sunrise, Sunset, Thermometer, Wind } from "lucide-react";
import React from "react";
import { useWeather } from "../hooks/useWeather";
import {
  formatHumidity,
  formatPressure,
  formatTemperature,
  formatWindSpeed,
  getWeatherBackground
} from "../utils/weatherUtils";
import { WeatherIcon } from "./WeatherIcon";

export const WeatherCard = ({ data }) => {
  const { getWeatherIcon } = useWeather();
  const weatherIcon = getWeatherIcon(data.current.weather[0].id);
  const backgroundClass = getWeatherBackground(data.current.weather[0].id);

  // Función para clasificar el UV
  const getUVLevel = (uvValue) => {
    if (uvValue === null || uvValue === undefined) return { level: "N/A", color: "text-gray-400" };
    
    if (uvValue <= 2) return { level: "Bajo", color: "text-green-400" };
    if (uvValue <= 5) return { level: "Moderado", color: "text-yellow-400" };
    if (uvValue <= 7) return { level: "Alto", color: "text-orange-400" };
    if (uvValue <= 10) return { level: "Muy Alto", color: "text-red-400" };
    return { level: "Extremo", color: "text-purple-400" };
  };

  const uvInfo = getUVLevel(data.uv);

  const stats = [
    {
      icon: <Thermometer className="w-5 h-5" />,
      label: "Sensación",
      value: formatTemperature(data.current.main.feels_like),
      color: "text-red-400",
    },
    {
      icon: <Droplets className="w-5 h-5" />,
      label: "Humedad",
      value: formatHumidity(data.current.main.humidity),
      color: "text-blue-400",
    },
    {
      icon: <Wind className="w-5 h-5" />,
      label: "Viento",
      value: formatWindSpeed(data.current.wind.speed),
      color: "text-green-400",
    },
    {
      icon: <Gauge className="w-5 h-5" />,
      label: "Presión",
      value: formatPressure(data.current.main.pressure),
      color: "text-purple-400",
    },
    {
      icon: <Eye className="w-5 h-5" />,
      label: "Visibilidad",
      value: `${(data.current.visibility / 1000).toFixed(1)} km`,
      color: "text-yellow-400",
    },
    {
      icon: <Sun className="w-5 h-5" />,
      label: "UV",
      value: (
        <div className="text-center">
          <div className="text-lg font-semibold text-white mb-1">
            {data.uv !== null ? data.uv : "N/A"}
          </div>
          {data.uv !== null && (
            <div className={`text-xs font-medium ${uvInfo.color}`}>
              {uvInfo.level}
            </div>
          )}
        </div>
      ),
      color: "text-orange-400",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full max-w-4xl mx-auto"
    >
      {/* Tarjeta principal del clima */}
      <div className={`${backgroundClass} rounded-3xl p-8 text-white shadow-2xl mb-6`}>
        <div className="text-center mb-6">
          <h1 className="text-4xl font-bold mb-2">{data.location.name}</h1>
          {data.location.state && (
            <p className="text-xl opacity-90 mb-1">{data.location.state}</p>
          )}
          <p className="text-lg opacity-80">{data.location.country}</p>
          <p className="text-lg opacity-80">
            {new Date().toLocaleString('es-ES')}
          </p>
          
          {/* Información de amanecer y atardecer */}
          <div className="flex justify-center items-center space-x-6 mt-4">
            <div className="flex items-center space-x-2">
              <Sunrise className="w-6 h-6 text-white" />
              <span className="text-white/80">
                Amanece: {new Date(data.current.sys.sunrise * 1000).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <Sunset className="w-6 h-6 text-white" />
              <span className="text-white/80">
                Atardece: {new Date(data.current.sys.sunset * 1000).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-between">
          <div className="text-center lg:text-left mb-6 lg:mb-0">
            <WeatherIcon
              icon={weatherIcon}
              condition={data.current.weather[0].description}
              size="lg"
            />
            <p className="text-xl mt-2 opacity-90">
              {data.current.weather[0].description}
            </p>
          </div>

          <div className="text-center lg:text-right">
            <div className="text-6xl font-bold mb-2">
              {formatTemperature(data.current.main.temp)}
            </div>
            <p className="text-xl opacity-90">
              Sensación de {formatTemperature(data.current.main.feels_like)}
            </p>
            
            {/* Temperatura máxima y mínima del día */}
            {data.forecast && data.forecast.list && data.forecast.list.length > 0 && (
              <div className="flex justify-center lg:justify-end space-x-6 mt-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-300">
                    {Math.round(data.forecast.list[0].main.temp_max)}°C
                  </div>
                  <div className="text-sm opacity-80">Máxima</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-300">
                    {Math.round(data.forecast.list[0].main.temp_min)}°C
                  </div>
                  <div className="text-sm opacity-80">Mínima</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Estadísticas del clima */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="glass-effect rounded-xl p-4 text-center hover:bg-white/20 transition-all duration-300"
          >
            <div className={`${stat.color} mb-2 flex justify-center`}>
              {stat.icon}
            </div>
            <p className="text-sm text-gray-300 mb-1">{stat.label}</p>
            <div className="text-lg font-semibold text-white">{stat.value}</div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};
