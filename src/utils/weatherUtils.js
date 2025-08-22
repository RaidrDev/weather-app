export const formatTemperature = (temp) => {
  return `${Math.round(temp)}°C`;
};

export const formatWindSpeed = (speed) => {
  return `${speed} m/s`;
};

export const formatHumidity = (humidity) => {
  return `${humidity}%`;
};

export const formatPressure = (pressure) => {
  return `${pressure} hPa`;
};

export const formatTime = (time) => {
  return new Date(time).toLocaleTimeString("es-ES", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

export const formatDate = (date) => {
  return new Date(date).toLocaleDateString("es-ES", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
};

export const getWeatherBackground = (conditionCode) => {
  // Códigos de OpenWeatherMap
  if (conditionCode >= 800 && conditionCode <= 801) {
    return "bg-gradient-to-br from-yellow-400 to-orange-500"; // Clear/Few clouds
  } else if (conditionCode >= 802 && conditionCode <= 804) {
    return "bg-gradient-to-br from-gray-400 to-gray-600"; // Cloudy
  } else if (conditionCode >= 200 && conditionCode <= 531) {
    return "bg-gradient-to-br from-blue-400 to-blue-600"; // Rainy
  } else if (conditionCode >= 600 && conditionCode <= 622) {
    return "bg-gradient-to-br from-gray-200 to-gray-400"; // Snowy
  } else if (conditionCode >= 200 && conditionCode <= 232) {
    return "bg-gradient-to-br from-purple-500 to-purple-700"; // Storm
  } else {
    return "bg-gradient-to-br from-blue-500 to-purple-600"; // Default
  }
};

export const getWindDirection = (direction) => {
  const directions = {
    N: "↑",
    NNE: "↗️",
    NE: "↗️",
    ENE: "↗️",
    E: "→",
    ESE: "↘️",
    SE: "↘️",
    SSE: "↘️",
    S: "↓",
    SSW: "↙️",
    SW: "↙️",
    WSW: "↙️",
    W: "←",
    WNW: "↖️",
    NW: "↖️",
    NNW: "↖️",
  };
  
  return directions[direction] || "→";
};
