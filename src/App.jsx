import { AnimatePresence, motion } from "framer-motion";
import { Cloud, CloudRain, Sun } from "lucide-react";
import React from "react";
import { Toaster } from "react-hot-toast";
import { ForecastCard } from "./components/ForecastCard";
import { SearchBar } from "./components/SearchBar";
import { WeatherCard } from "./components/WeatherCard";
import { WeatherChart } from "./components/WeatherChart";
import { useWeather } from "./hooks/useWeather";

function App() {
  const { weatherData, loading, error, fetchWeather, loadCurrentLocationWeather } = useWeather();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const handleLocationClick = () => {
    loadCurrentLocationWeather();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-800">
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: "rgba(255, 255, 255, 0.9)",
            backdropFilter: "blur(10px)",
            color: "#1f2937",
            border: "1px solid rgba(255, 255, 255, 0.2)",
          },
        }}
      />

      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-8"
      >
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center space-x-3 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full"
        >
          <Sun className="w-8 h-8 text-yellow-400 animate-pulse" />
          <h1 className="text-3xl font-bold text-white font-display">
            WeatherApp
          </h1>
          <CloudRain className="w-8 h-8 text-blue-400 animate-pulse" />
        </motion.div>
        <p className="text-white/80 mt-2 text-lg">
          Clima moderno con gráficos interactivos
        </p>
      </motion.header>

      {/* Contenido principal */}
      <main className="container mx-auto px-4 pb-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* Barra de búsqueda */}
          <motion.div variants={itemVariants}>
            <SearchBar 
              onSearch={fetchWeather} 
              onLocationClick={handleLocationClick}
              loading={loading} 
              locationLoading={loading}
            />
          </motion.div>

          {/* Mensaje de error */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="max-w-md mx-auto bg-red-500/20 backdrop-blur-md border border-red-400/30 rounded-xl p-4 text-center"
              >
                <p className="text-red-200 font-medium">{error}</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Estado de carga */}
          <AnimatePresence>
            {loading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-12"
              >
                <div className="inline-flex items-center space-x-2">
                  <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span className="text-white text-lg">Buscando clima...</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Datos del clima */}
          <AnimatePresence>
            {weatherData && (
              <>
                <motion.div
                  variants={itemVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <WeatherCard data={weatherData} />
                </motion.div>

                <motion.div
                  variants={itemVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <WeatherChart data={weatherData} />
                </motion.div>

                <motion.div
                  variants={itemVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <ForecastCard forecast={weatherData.forecast} />
                </motion.div>
              </>
            )}
          </AnimatePresence>

          {/* Estado inicial */}
          {!weatherData && !loading && !error && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <div className="glass-effect rounded-2xl p-12 max-w-md mx-auto">
                <Cloud className="w-16 h-16 text-white/60 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">
                  ¡Bienvenido a WeatherApp!
                </h3>
                <p className="text-white/70">
                  Busca una ciudad para ver el clima actual, gráficos interactivos y pronósticos detallados.
                </p>
              </div>
            </motion.div>
          )}
        </motion.div>
      </main>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="text-center py-6 text-white/60"
      >
        <p>Desarrollado con ❤️ usando React, TypeScript y Tailwind CSS</p>
      </motion.footer>
    </div>
  );
}

export default App;
