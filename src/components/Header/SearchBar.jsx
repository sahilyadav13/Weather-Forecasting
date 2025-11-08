import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
// import { searchCities } from '../../utils/api.js'; // Commented out for mock data

// Mock cities in India
const mockIndianCities = [
  { name: 'Mumbai', state: 'Maharashtra', country: 'IN', lat: 19.0760, lon: 72.8777 },
  { name: 'Delhi', state: 'Delhi', country: 'IN', lat: 28.6139, lon: 77.2090 },
  { name: 'Bangalore', state: 'Karnataka', country: 'IN', lat: 12.9716, lon: 77.5946 },
  { name: 'Hyderabad', state: 'Telangana', country: 'IN', lat: 17.3850, lon: 78.4867 },
  { name: 'Chennai', state: 'Tamil Nadu', country: 'IN', lat: 13.0827, lon: 80.2707 },
  { name: 'Kolkata', state: 'West Bengal', country: 'IN', lat: 22.5726, lon: 88.3639 },
  { name: 'Pune', state: 'Maharashtra', country: 'IN', lat: 18.5204, lon: 73.8567 },
  { name: 'Ahmedabad', state: 'Gujarat', country: 'IN', lat: 23.0225, lon: 72.5714 },
  { name: 'Jaipur', state: 'Rajasthan', country: 'IN', lat: 26.9124, lon: 75.7873 },
  { name: 'Surat', state: 'Gujarat', country: 'IN', lat: 21.1702, lon: 72.8311 },
  { name: 'Lucknow', state: 'Uttar Pradesh', country: 'IN', lat: 26.8467, lon: 80.9462 },
  { name: 'Kanpur', state: 'Uttar Pradesh', country: 'IN', lat: 26.4499, lon: 80.3319 },
  { name: 'Nagpur', state: 'Maharashtra', country: 'IN', lat: 21.1458, lon: 79.0882 },
  { name: 'Indore', state: 'Madhya Pradesh', country: 'IN', lat: 22.7196, lon: 75.8577 },
  { name: 'Thane', state: 'Maharashtra', country: 'IN', lat: 19.2183, lon: 72.9781 },
  { name: 'Bhopal', state: 'Madhya Pradesh', country: 'IN', lat: 23.2599, lon: 77.4126 },
  { name: 'Visakhapatnam', state: 'Andhra Pradesh', country: 'IN', lat: 17.6868, lon: 83.2185 },
  { name: 'Patna', state: 'Bihar', country: 'IN', lat: 25.5941, lon: 85.1376 },
  { name: 'Vadodara', state: 'Gujarat', country: 'IN', lat: 22.3072, lon: 73.1812 },
  { name: 'Ghaziabad', state: 'Uttar Pradesh', country: 'IN', lat: 28.6692, lon: 77.4538 },
];

export const SearchBar = ({ onLocationSelect, onVoiceSearch }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const searchRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (query.length > 0) {
      const timer = setTimeout(() => {
        performSearch(query);
      }, 300);
      return () => clearTimeout(timer);
    } else {
      setResults([]);
    }
  }, [query]);

  const performSearch = async (searchQuery) => {
    setLoading(true);
    try {
      // Mock search - filter Indian cities
      const filtered = mockIndianCities.filter(city =>
        city.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        city.state.toLowerCase().includes(searchQuery.toLowerCase())
      );
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 200));
      
      setResults(filtered);
      setIsOpen(true);
      
      // Uncomment below when ready to use real API:
      /*
      const cities = await searchCities(searchQuery);
      setResults(cities);
      setIsOpen(true);
      */
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSelect = (city) => {
    onLocationSelect({
      lat: city.lat,
      lon: city.lon,
      name: city.name,
      country: city.country,
      state: city.state,
    });
    setQuery('');
    setResults([]);
    setIsOpen(false);
  };

  return (
    <div ref={searchRef} className="relative w-full max-w-md">
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query.length > 2 && setIsOpen(true)}
          placeholder="Search city..."
          className="w-full px-4 py-3 pl-12 pr-24 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
          🔍
        </div>
        {onVoiceSearch && (
          <button
            onClick={onVoiceSearch}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/80 hover:text-white transition-colors"
          >
            🎤
          </button>
        )}
      </div>

      <AnimatePresence>
        {isOpen && results.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full mt-2 w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-xl overflow-hidden z-50"
          >
            {loading ? (
              <div className="p-4 text-center text-white/60">Searching...</div>
            ) : (
              results.map((city, index) => (
                <motion.button
                  key={index}
                  onClick={() => handleSelect(city)}
                  className="w-full px-4 py-3 text-left text-white hover:bg-white/10 transition-colors border-b border-white/10 last:border-b-0"
                  whileHover={{ x: 5 }}
                >
                  <div className="font-semibold">{city.name}</div>
                  <div className="text-sm text-white/60">
                    {city.state && `${city.state}, `}
                    {city.country}
                  </div>
                </motion.button>
              ))
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

