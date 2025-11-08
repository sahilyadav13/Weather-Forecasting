import React from 'react';
import { motion } from 'framer-motion';
import { formatTime, formatTemperature } from '../../utils/formatters.js';
import { getWeatherIcon } from '../../utils/weatherIcons.js';

export const HourlyForecast = ({ forecast, units = 'metric' }) => {
  if (!forecast || forecast.length === 0) return null;

  const hourlyData = forecast.slice(0, 24);

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6">
      <h3 className="text-white text-xl font-semibold mb-4">48-Hour Forecast</h3>
      <div className="overflow-x-auto">
        <div className="flex gap-4 pb-4">
          {hourlyData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className="flex-shrink-0 bg-white/5 rounded-xl p-4 min-w-[100px] text-center border border-white/10 hover:bg-white/10 transition-colors"
            >
              <p className="text-white/60 text-sm mb-2">
                {formatTime(item.dt, 'HH:mm')}
              </p>
              <div className="text-3xl mb-2">
                {getWeatherIcon(item.weather?.[0]?.main, true)}
              </div>
              <p className="text-white font-semibold">
                {formatTemperature(item.main?.temp, units)}
              </p>
              {item.rain && (
                <p className="text-blue-300 text-xs mt-1">
                  💧 {item.rain['3h']?.toFixed(1)}mm
                </p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

