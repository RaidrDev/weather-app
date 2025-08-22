import { MapPin, Navigation, Search } from "lucide-react";
import React, { useState } from "react";

export const SearchBar = ({ onSearch, onLocationClick, loading, locationLoading }) => {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  const handleLocationClick = () => {
    onLocationClick();
  };

  return (
    <div className="w-full max-w-md mx-auto mb-8">
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar ciudad..."
            className="w-full pl-10 pr-4 py-3 bg-white/20 backdrop-blur-md border border-white/30 rounded-xl text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all duration-300"
            disabled={loading}
          />
          <MapPin className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        </div>
        
        {/* Botones de búsqueda y ubicación */}
        <div className="flex gap-3 mt-3">
          <button
            type="submit"
            disabled={loading || !query.trim()}
            className="flex-1 bg-white/20 backdrop-blur-md border border-white/30 text-white py-2 px-4 rounded-lg hover:bg-white/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Buscando..." : "Buscar Clima"}
          </button>
          
          <button
            type="button"
            onClick={handleLocationClick}
            disabled={locationLoading}
            className="bg-blue-500/80 backdrop-blur-md border border-blue-400/30 text-white py-2 px-4 rounded-lg hover:bg-blue-500 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            title="Obtener clima de mi ubicación actual"
          >
            <Navigation className="w-4 h-4" />
            {locationLoading ? "..." : "Mi ubicación"}
          </button>
        </div>
      </form>
    </div>
  );
};
