import { motion } from "framer-motion";
import React from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

export const WeatherChart = ({ data }) => {
  // Preparar datos para el gráfico de temperatura por hora (cada 3 horas)
  const hourlyData = data.hourlyForecast ? 
    data.hourlyForecast.slice(0, 8).map((hour) => ({
      time: new Date(hour.dt * 1000).toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" }),
      temperature: hour.main.temp,
      humidity: hour.main.humidity,
      wind: hour.wind.speed,
      precipitation: hour.pop * 100, // Probabilidad de precipitación
    })) : 
    data.forecast.list.slice(0, 8).map((hour) => ({
      time: new Date(hour.dt * 1000).toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" }),
      temperature: hour.main.temp,
      humidity: hour.main.humidity,
      wind: hour.wind.speed,
      precipitation: hour.pop * 100, // Probabilidad de precipitación
    }));

  // Preparar datos para el gráfico de 5 días
  const dailyData = data.forecast.list.filter((item, index) => index % 8 === 0).map((day) => ({
    day: new Date(day.dt * 1000).toLocaleDateString("es-ES", { weekday: "short" }),
    maxTemp: day.main.temp_max,
    minTemp: day.main.temp_min,
    avgTemp: day.main.temp,
    humidity: day.main.humidity,
    precipitation: day.pop * 100,
  }));

  // Función para obtener el gradiente según la temperatura
  const getTemperatureGradient = (temp) => {
    if (temp >= 30) return "url(#hotGradient)"; // Muy caliente
    if (temp >= 25) return "url(#warmGradient)"; // Caliente
    if (temp >= 20) return "url(#mildGradient)"; // Templado
    if (temp >= 15) return "url(#coolGradient)"; // Fresco
    if (temp >= 10) return "url(#coldGradient)"; // Frío
    if (temp >= 5) return "url(#veryColdGradient)"; // Muy frío
    return "url(#freezingGradient)"; // Helado
  };

  // Función para obtener el color de la línea según la temperatura
  const getTemperatureLineColor = (temp) => {
    if (temp >= 30) return "#ef4444"; // Rojo para muy caliente
    if (temp >= 25) return "#f97316"; // Naranja para caliente
    if (temp >= 20) return "#eab308"; // Amarillo para templado
    if (temp >= 15) return "#22c55e"; // Verde para fresco
    if (temp >= 10) return "#3b82f6"; // Azul para frío
    if (temp >= 5) return "#8b5cf6"; // Púrpura para muy frío
    return "#06b6d4"; // Cian para helado
  };

  // Calcular temperatura promedio para el gradiente
  const getAverageTemperature = () => {
    if (hourlyData.length === 0) return 20;
    const sum = hourlyData.reduce((acc, item) => acc + item.temperature, 0);
    return sum / hourlyData.length;
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      // Filtrar para mostrar solo información única
      const uniqueData = payload.reduce((acc, entry) => {
        if (entry.dataKey === 'temperature') {
          // Solo mostrar temperatura una vez
          if (!acc.temperature) {
            acc.temperature = entry.value;
          }
        } else if (entry.dataKey === 'precipitation') {
          // Solo mostrar precipitación una vez
          if (!acc.precipitation) {
            acc.precipitation = entry.value;
          }
        }
        return acc;
      }, {});

      return (
        <div className="bg-white/90 backdrop-blur-md p-3 rounded-lg shadow-lg border border-white/20">
          <p className="font-semibold text-gray-800">{label}</p>
          {uniqueData.temperature !== undefined && (
            <p className="text-gray-800">
              Temperatura: {uniqueData.temperature}°C
            </p>
          )}
          {uniqueData.precipitation !== undefined && (
            <p className="text-gray-800">
              Precipitación: {uniqueData.precipitation}%
            </p>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="w-full max-w-6xl mx-auto space-y-6"
    >
      {/* Gráfico de temperatura por hora */}
      <div className="glass-effect rounded-2xl p-6">
        <h3 className="text-2xl font-bold text-white mb-6 text-center">
          Temperatura por Hora
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={hourlyData}>
            <defs>
              {/* Gradientes de temperatura */}
              <linearGradient id="hotGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ef4444" stopOpacity={0.8} />
                <stop offset="100%" stopColor="#ef4444" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="warmGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f97316" stopOpacity={0.8} />
                <stop offset="100%" stopColor="#f97316" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="mildGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#eab308" stopOpacity={0.8} />
                <stop offset="100%" stopColor="#eab308" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="coolGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22c55e" stopOpacity={0.8} />
                <stop offset="100%" stopColor="#22c55e" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="coldGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.8} />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="veryColdGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.8} />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="freezingGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#06b6d4" stopOpacity={0.8} />
                <stop offset="100%" stopColor="#06b6d6" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis
              dataKey="time"
              stroke="rgba(255,255,255,0.7)"
              fontSize={12}
            />
            <YAxis
              stroke="rgba(255,255,255,0.7)"
              fontSize={12}
              tickFormatter={(value) => `${value}°C`}
            />
            <Tooltip content={<CustomTooltip />} />
            {/* Área con gradiente dinámico */}
            <Area
              type="monotone"
              dataKey="temperature"
              stroke="none"
              fill={getTemperatureGradient(getAverageTemperature())}
              fillOpacity={0.6}
            />
            {/* Línea de temperatura */}
            <Line
              type="monotone"
              dataKey="temperature"
              stroke={getTemperatureLineColor(getAverageTemperature())}
              strokeWidth={2}
              dot={{ fill: getTemperatureLineColor(getAverageTemperature()), strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: getTemperatureLineColor(getAverageTemperature()), strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Gráfico de humedad y precipitación */}
      <div className="glass-effect rounded-2xl p-6">
        <h3 className="text-2xl font-bold text-white mb-6 text-center">
          Precipitación por Hora
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={hourlyData}>
            <defs>
              {/* Gradiente para precipitación */}
              <linearGradient id="precipitationGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.8} />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis
              dataKey="time"
              stroke="rgba(255,255,255,0.7)"
              fontSize={12}
            />
            <YAxis
              stroke="rgba(255,255,255,0.7)"
              fontSize={12}
              tickFormatter={(value) => `${value}%`}
            />
            <Tooltip content={<CustomTooltip />} />
            {/* Área con gradiente para precipitación */}
            <Area
              type="monotone"
              dataKey="precipitation"
              stroke="none"
              fill="url(#precipitationGradient)"
              fillOpacity={0.6}
            />
            {/* Línea de precipitación */}
            <Line
              type="monotone"
              dataKey="precipitation"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={{ fill: "#3b82f6", strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: "#3b82f6", strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};
