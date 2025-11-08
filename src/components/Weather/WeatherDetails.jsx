import React from 'react';
import { motion } from 'framer-motion';
import { formatHumidity, formatPressure, formatWindSpeed, formatUVIndex, formatVisibility } from '../../utils/formatters.js';

export const WeatherDetails = ({ weather, units = 'metric' }) => {
  if (!weather) return null;

  const details = [
    {
      label: 'Humidity',
      value: formatHumidity(weather.main?.humidity || 0),
      icon: '💧',
      iconColor: 'text-blue-400',
      valueColor: 'text-blue-400',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/30',
    },
    {
      label: 'Wind Speed',
      value: formatWindSpeed(weather.wind?.speed || 0, units),
      icon: '💨',
      iconColor: 'text-cyan-400',
      valueColor: 'text-cyan-300',
      bgColor: 'bg-cyan-500/10',
      borderColor: 'border-cyan-500/30',
    },
    {
      label: 'Pressure',
      value: formatPressure(weather.main?.pressure || 0),
      icon: '📊',
      iconColor: 'text-purple-400',
      valueColor: 'text-purple-300',
      bgColor: 'bg-purple-500/10',
      borderColor: 'border-purple-500/30',
    },
    {
      label: 'Visibility',
      value: formatVisibility(weather.visibility || 0, units),
      icon: '👁️',
      iconColor: 'text-green-400',
      valueColor: 'text-green-300',
      bgColor: 'bg-green-500/10',
      borderColor: 'border-green-500/30',
    },
    {
      label: 'UV Index',
      value: weather.uvi !== undefined ? formatUVIndex(weather.uvi).value : 'N/A',
      icon: '☀️',
      iconColor: 'text-yellow-400',
      valueColor: 'text-yellow-300',
      bgColor: 'bg-yellow-500/10',
      borderColor: 'border-yellow-500/30',
    },
    {
      label: 'Cloudiness',
      value: `${weather.clouds?.all || 0}%`,
      icon: '☁️',
      iconColor: 'text-gray-300',
      valueColor: 'text-gray-200',
      bgColor: 'bg-gray-500/10',
      borderColor: 'border-gray-500/30',
    },
  ];

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6">
      <h3 className="text-white text-xl font-semibold mb-4">Weather Details</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {details.map((detail, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            className={`${detail.bgColor} ${detail.borderColor} rounded-xl p-4 border-2 hover:scale-105 transition-transform`}
          >
            <div className="flex flex-col items-start gap-2">
              <div className="flex items-center gap-2 mb-1">
                <span className={`text-3xl ${detail.iconColor} drop-shadow-lg`}>{detail.icon}</span>
                <p className="text-white/70 text-xs font-medium uppercase tracking-wide">{detail.label}</p>
              </div>
              <p className={`text-3xl font-bold ${detail.valueColor} drop-shadow-md`}>
                {detail.value}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
