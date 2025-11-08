import React, { useState } from 'react';
import { motion } from 'framer-motion';
// import { useGeolocation } from '../../hooks/useGeolocation.js'; // Uncomment when using real API
import { useLocalStorage } from '../../hooks/useLocalStorage.js';

export const LocationSelector = ({ onLocationSelect }) => {
  // Commented out geolocation for mock data mode
  // Uncomment below when using real API:
  // const { location, loading, error } = useGeolocation();
  const [savedLocations, setSavedLocations] = useLocalStorage('savedLocations', []);
  const loading = false;
  const location = { lat: 19.0760, lon: 72.8777 }; // Mumbai default for mock data

  // Uncomment below when using real API:
  /*
  useEffect(() => {
    if (location.lat && location.lon) {
      onLocationSelect({ lat: location.lat, lon: location.lon });
    }
  }, [location.lat, location.lon]);
  */

  const handleGPS = () => {
    if (location.lat && location.lon) {
      onLocationSelect({ lat: location.lat, lon: location.lon });
    } else {
      // Request permission again
      navigator.geolocation.getCurrentPosition(
        (position) => {
          onLocationSelect({
            lat: position.coords.latitude,
            lon: position.coords.longitude,
          });
        },
        (err) => {
          console.error('Geolocation error:', err);
        }
      );
    }
  };

  const saveLocation = (loc) => {
    if (!savedLocations.find(l => l.lat === loc.lat && l.lon === loc.lon)) {
      setSavedLocations([...savedLocations, loc]);
    }
  };

  const removeLocation = (index) => {
    setSavedLocations(savedLocations.filter((_, i) => i !== index));
  };

  return (
    <div className="flex items-center gap-2">
      <motion.button
        onClick={handleGPS}
        disabled={loading}
        className="px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl text-white hover:bg-white/20 transition-colors disabled:opacity-50"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {loading ? '⏳' : '📍'} GPS
      </motion.button>

      {savedLocations.length > 0 && (
        <div className="relative group">
          <button className="px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl text-white hover:bg-white/20 transition-colors">
            ⭐ Saved
          </button>
          <div className="absolute top-full mt-2 right-0 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-2 min-w-[200px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
            {savedLocations.map((loc, index) => (
              <div key={index} className="flex items-center justify-between p-2 hover:bg-white/10 rounded">
                <button
                  onClick={() => onLocationSelect(loc)}
                  className="text-white text-sm flex-1 text-left"
                >
                  {loc.name || `${loc.lat.toFixed(2)}, ${loc.lon.toFixed(2)}`}
                </button>
                <button
                  onClick={() => removeLocation(index)}
                  className="text-red-400 hover:text-red-300"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

