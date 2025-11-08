import React from 'react';
import { motion } from 'framer-motion';
import { formatWindSpeed } from '../../utils/formatters.js';

export const WindWidget = ({ speed, deg, gust, units = 'metric' }) => {
  if (speed === undefined) return null;

  const windDirection = (deg) => {
    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    return directions[Math.round(deg / 45) % 8];
  };

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6">
      <h3 className="text-white text-xl font-semibold mb-4">Wind</h3>
      <div className="space-y-4">
        <div className="text-center">
          <motion.div
            className="w-32 h-32 mx-auto mb-4 relative"
            animate={{ rotate: deg }}
            transition={{ duration: 0.5 }}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-6xl">🧭</div>
            </div>
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -mt-2">
              <div className="w-0 h-0 border-l-4 border-r-4 border-b-8 border-b-white"></div>
            </div>
          </motion.div>
          <p className="text-white text-2xl font-bold mb-1">
            {formatWindSpeed(speed, units)}
          </p>
          <p className="text-white/60">{windDirection(deg)} ({deg}°)</p>
        </div>
        {gust && (
          <div className="bg-white/5 rounded-xl p-4 border border-white/10">
            <p className="text-white/60 text-sm mb-1">Gust Speed</p>
            <p className="text-white font-semibold">{formatWindSpeed(gust, units)}</p>
          </div>
        )}
      </div>
    </div>
  );
};

