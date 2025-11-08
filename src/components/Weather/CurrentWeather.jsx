import React from 'react';
import { motion } from 'framer-motion';
import { AnimatedIcons } from '../Common/AnimatedIcons.jsx';
import { WeatherIllustration } from './WeatherIllustration.jsx';
import { formatTemperature, formatTime, formatDate } from '../../utils/formatters.js';

export const CurrentWeather = ({ weather, units = 'metric', isDay = true }) => {
  if (!weather) return null;

  const condition = weather.weather?.[0]?.main || '';
  const description = weather.weather?.[0]?.description || '';
  const temp = weather.main?.temp || 0;
  const feelsLike = weather.main?.feels_like || 0;
  const cityName = weather.name || '';
  const country = weather.sys?.country || '';
  
  // Get background based on weather condition
  const getWeatherBackground = () => {
    const conditionLower = condition.toLowerCase();
    if (conditionLower.includes('thunder')) {
      return 'bg-gradient-to-br from-gray-900 via-gray-800 to-black';
    }
    if (conditionLower.includes('rain') || conditionLower.includes('drizzle')) {
      return 'bg-gradient-to-br from-gray-800 via-gray-700 to-gray-900';
    }
    if (conditionLower.includes('snow')) {
      return 'bg-gradient-to-br from-gray-700 via-gray-600 to-gray-800';
    }
    if (conditionLower.includes('cloud')) {
      return 'bg-gradient-to-br from-gray-800 via-gray-700 to-black';
    }
    if (conditionLower.includes('mist') || conditionLower.includes('fog')) {
      return 'bg-gradient-to-br from-gray-900 via-gray-800 to-black';
    }
    // Clear weather
    return isDay 
      ? 'bg-gradient-to-br from-gray-900 via-black to-gray-800'
      : 'bg-gradient-to-br from-black via-gray-900 to-black';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`relative overflow-hidden rounded-3xl ${getWeatherBackground()} p-8 text-white shadow-2xl border border-white/10`}
    >
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold mb-1">{cityName}</h2>
            <p className="text-white/80">{country}</p>
            <p className="text-white/60 text-sm mt-1">{formatDate(Date.now() / 1000)}</p>
          </div>
        </div>

        <div className="flex items-center justify-between mb-6">
          <div className="flex-1">
            <div className="text-6xl font-bold mb-2">
              {formatTemperature(temp, units)}
            </div>
            <p className="text-white/80 text-lg capitalize">{description}</p>
            <p className="text-white/60 text-sm mt-1">
              Feels like {formatTemperature(feelsLike, units)}
            </p>
          </div>
          <div className="flex-shrink-0">
            <AnimatedIcons condition={condition} size="w-32 h-32" isDay={isDay} />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/20">
          <div>
            <p className="text-white/60 text-sm">Humidity</p>
            <p className="text-white font-semibold">{weather.main?.humidity || 0}%</p>
          </div>
          <div>
            <p className="text-white/60 text-sm">Wind</p>
            <p className="text-white font-semibold">
              {Math.round(weather.wind?.speed || 0 * 3.6)} km/h
            </p>
          </div>
          <div>
            <p className="text-white/60 text-sm">Pressure</p>
            <p className="text-white font-semibold">{weather.main?.pressure || 0} hPa</p>
          </div>
        </div>
      </div>

      {/* Weather illustration background */}
      <WeatherIllustration condition={condition} isDay={isDay} />
      
      {/* Weather-specific background effects */}
      {condition.toLowerCase().includes('rain') && (
        <div className="absolute inset-0 overflow-hidden opacity-30">
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-0.5 h-8 bg-blue-400 rounded-full"
              style={{
                left: `${(i * 2) % 100}%`,
                top: '-10%',
              }}
              animate={{
                y: [0, 600],
                opacity: [0, 0.6, 0.6, 0],
              }}
              transition={{
                duration: 1 + Math.random() * 0.5,
                repeat: Infinity,
                delay: i * 0.05,
                ease: 'linear',
              }}
            />
          ))}
        </div>
      )}
      
      {condition.toLowerCase().includes('thunder') && (
        <motion.div
          className="absolute inset-0 bg-white"
          animate={{
            opacity: [0, 0.1, 0, 0, 0, 0.1, 0],
          }}
          transition={{
            duration: 0.3,
            repeat: Infinity,
            repeatDelay: 2,
          }}
        />
      )}
      
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }}></div>
      </div>
    </motion.div>
  );
};

