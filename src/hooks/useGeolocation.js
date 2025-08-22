import { useState } from 'react';

export const useGeolocation = () => {
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Obtener ubicación por IP (fallback)
  const getLocationByIP = async () => {
    try {
      const response = await fetch('https://ipapi.co/json/');
      const data = await response.json();
      
      if (data.city && data.country) {
        return {
          type: 'ip',
          city: data.city,
          country: data.country,
          region: data.region,
          coordinates: {
            lat: data.latitude,
            lon: data.longitude
          }
        };
      }
      throw new Error('No se pudo obtener ubicación por IP');
    } catch (error) {
      console.error('Error obteniendo ubicación por IP:', error);
      return null;
    }
  };

  // Obtener ubicación del navegador
  const getCurrentLocation = () => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocalización no soportada'));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            type: 'browser',
            coordinates: {
              lat: position.coords.latitude,
              lon: position.coords.longitude
            },
            accuracy: position.coords.accuracy
          });
        },
        (error) => {
          reject(error);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000 // 5 minutos
        }
      );
    });
  };

  // Obtener ubicación automáticamente
  const getLocation = async () => {
    setLoading(true);
    setError(null);

    try {
      // Intentar geolocalización del navegador primero
      const browserLocation = await getCurrentLocation();
      setLocation(browserLocation);
      return browserLocation;
    } catch (browserError) {
      console.log('Geolocalización del navegador falló, usando IP:', browserError);
      
      // Fallback: geolocalización por IP
      const ipLocation = await getLocationByIP();
      if (ipLocation) {
        setLocation(ipLocation);
        return ipLocation;
      } else {
        throw new Error('No se pudo obtener ubicación');
      }
    } finally {
      setLoading(false);
    }
  };

  // Obtener ubicación por coordenadas (para usar con la API del clima)
  const getLocationByCoordinates = async (lat, lon) => {
    try {
      const response = await fetch(
        `https://api.openweathermap.org/geo/1.0/reverse?lat=${lat}&lon=${lon}&limit=1&appid=${process.env.REACT_APP_WEATHER_API_KEY}`
      );
      
      if (!response.ok) {
        throw new Error('Error obteniendo información de ubicación');
      }
      
      const data = await response.json();
      
      if (data && data.length > 0) {
        return {
          type: 'coordinates',
          city: data[0].name,
          country: data[0].country,
          region: data[0].state,
          coordinates: { lat, lon }
        };
      }
      
      throw new Error('No se encontró información de ubicación');
    } catch (error) {
      console.error('Error obteniendo ubicación por coordenadas:', error);
      return null;
    }
  };

  return {
    location,
    loading,
    error,
    getLocation,
    getLocationByCoordinates,
    getLocationByIP
  };
};
