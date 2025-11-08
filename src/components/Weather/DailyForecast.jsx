import React from 'react';
import { motion } from 'framer-motion';
import { formatDate, formatTemperature } from '../../utils/formatters.js';
import { getWeatherIcon } from '../../utils/weatherIcons.js';

export const DailyForecast = ({ forecast, units = 'metric' }) => {
  if (!forecast || forecast.length === 0) return null;

  const dailyData = forecast.slice(0, 7);

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6">
      <h3 className="text-white text-xl font-semibold mb-4">7-Day Forecast</h3>
      <div className="space-y-2">
        {dailyData.map((day, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center justify-between p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors border border-white/10"
          >
            <div className="flex items-center gap-4 flex-1">
              <p className="text-white/80 font-medium min-w-[100px]">
                {index === 0 ? 'Today' : formatDate(day.dt, 'EEEE')}
              </p>
              <div className="text-2xl">
                {getWeatherIcon(day.weather?.[0]?.main || day.weather?.[0]?.main, true)}
              </div>
              <p className="text-white/60 text-sm capitalize flex-1">
                {day.weather?.[0]?.description}
              </p>
            </div>
            <div className="flex items-center gap-4">
              {day.temp?.max && day.temp?.min ? (
                <>
                  <p className="text-white font-semibold">
                    {formatTemperature(day.temp.max, units)}
                  </p>
                  <p className="text-white/60">
                    {formatTemperature(day.temp.min, units)}
                  </p>
                </>
              ) : (
                <p className="text-white font-semibold">
                  {formatTemperature(day.main?.temp, units)}
                </p>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

