# WeatherApp - App del Tiempo Moderna

Una aplicación del tiempo moderna y elegante construida con React, TypeScript y Tailwind CSS.

## ✨ Características

- 🌤️ **Clima en tiempo real** con API de WeatherAPI
- 📊 **Gráficos interactivos** usando Recharts
- 🎨 **Diseño moderno** con Tailwind CSS y efectos glassmorphism
- 📱 **Responsive** para todos los dispositivos
- 🎭 **Animaciones fluidas** con Framer Motion
- 🔍 **Búsqueda de ciudades** con autocompletado
- 📈 **Pronóstico de 7 días** con datos detallados
- 🌡️ **Estadísticas completas** (temperatura, humedad, viento, etc.)

## 🚀 Tecnologías Utilizadas

- **React 18** - Biblioteca de UI
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Framework de CSS utilitario
- **Recharts** - Gráficos interactivos
- **Framer Motion** - Animaciones
- **Lucide React** - Iconos modernos
- **React Hot Toast** - Notificaciones

## 📦 Instalación

1. Clona el repositorio:
```bash
git clone <tu-repositorio>
cd weather-app
```

2. Instala las dependencias:
```bash
npm install
```

3. Configura tu API key:
   - Ve a [WeatherAPI](https://www.weatherapi.com/) y obtén una API key gratuita
   - Abre `src/hooks/useWeather.ts`
   - Reemplaza `YOUR_API_KEY` con tu clave real

4. Ejecuta la aplicación:
```bash
npm run dev
```

## 🔑 Configuración de API

La aplicación utiliza la API de WeatherAPI. Para obtener tu clave gratuita:

1. Visita [WeatherAPI](https://www.weatherapi.com/)
2. Regístrate para una cuenta gratuita
3. Copia tu API key
4. Reemplaza `YOUR_API_KEY` en `src/hooks/useWeather.ts`

## 📱 Uso

1. **Búsqueda**: Escribe el nombre de una ciudad en la barra de búsqueda
2. **Clima actual**: Ve la información detallada del clima actual
3. **Gráficos**: Explora los gráficos interactivos de temperatura y humedad
4. **Pronóstico**: Revisa el pronóstico de 7 días
5. **Estadísticas**: Analiza datos detallados como viento, presión, UV, etc.

## 🎨 Características del Diseño

- **Glassmorphism**: Efectos de cristal translúcido
- **Gradientes**: Fondos con gradientes modernos
- **Animaciones**: Transiciones suaves y efectos hover
- **Responsive**: Adaptable a todos los tamaños de pantalla
- **Iconos**: Iconos modernos y descriptivos
- **Tipografía**: Fuentes Inter y Poppins para mejor legibilidad

## 📊 Componentes Principales

- **SearchBar**: Búsqueda de ciudades con validación
- **WeatherCard**: Tarjeta principal con clima actual
- **WeatherChart**: Gráficos interactivos de datos
- **ForecastCard**: Pronóstico de 7 días
- **WeatherIcon**: Iconos animados del clima

## 🔧 Personalización

### Colores
Puedes personalizar los colores editando `tailwind.config.js`:

```javascript
colors: {
  weather: {
    sunny: "#fbbf24",
    cloudy: "#94a3b8",
    rainy: "#3b82f6",
    // ... más colores
  }
}
```

### Animaciones
Modifica las animaciones en `tailwind.config.js`:

```javascript
animation: {
  "fade-in": "fadeIn 0.5s ease-in-out",
  "slide-up": "slideUp 0.3s ease-out",
  // ... más animaciones
}
```

## 🚀 Despliegue

Para construir la aplicación para producción:

```bash
npm run build
```

Los archivos se generarán en la carpeta `build/`.

## 📝 Licencia

Este proyecto está bajo la Licencia MIT.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor, abre un issue o pull request.

---

## 🚀 Configuración

### Variables de Entorno

1. **Copia el archivo de ejemplo:**
   ```bash
   cp .env.example .env
   ```

2. **Edita el archivo `.env` y agrega tu API key:**
   ```bash
   REACT_APP_WEATHER_API_KEY=tu_api_key_de_openweathermap
   ```

3. **Obtén tu API key gratuita en:** [OpenWeatherMap](https://openweathermap.org/api)

### ⚠️ IMPORTANTE - Seguridad

- **NUNCA** subas tu API key al repositorio
- El archivo `.env` está en `.gitignore` por seguridad
- Si accidentalmente expusiste tu API key, **regenera una nueva inmediatamente**

## 🛠️ Instalación
