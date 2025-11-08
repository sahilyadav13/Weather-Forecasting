import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export const RadarView = ({ precipitation, hourlyForecast }) => {
  const [radarData, setRadarData] = useState([]);
  const [timeIndex, setTimeIndex] = useState(0);

  useEffect(() => {
    // Generate mock radar data from hourly forecast
    if (hourlyForecast && hourlyForecast.length > 0) {
      const data = hourlyForecast.slice(0, 12).map((item, index) => ({
        time: new Date(item.dt * 1000).getHours(),
        precipitation: item.rain?.['3h'] || item.snow?.['3h'] || 0,
        intensity: item.rain?.['3h'] ? Math.min((item.rain['3h'] / 10) * 100, 100) : 0,
      }));
      setRadarData(data);
    } else {
      // Fallback mock data
      setRadarData([
        { time: 0, precipitation: 0, intensity: 0 },
        { time: 3, precipitation: 2.5, intensity: 25 },
        { time: 6, precipitation: 5.0, intensity: 50 },
        { time: 9, precipitation: 3.0, intensity: 30 },
        { time: 12, precipitation: 0, intensity: 0 },
        { time: 15, precipitation: 1.5, intensity: 15 },
        { time: 18, precipitation: 4.0, intensity: 40 },
        { time: 21, precipitation: 2.0, intensity: 20 },
      ]);
    }
  }, [hourlyForecast]);

  // Auto-animate radar
  useEffect(() => {
    if (radarData.length > 0) {
      const interval = setInterval(() => {
        setTimeIndex((prev) => (prev + 1) % radarData.length);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [radarData.length]);

  const currentData = radarData[timeIndex] || radarData[0];

  // Generate radar circles with precipitation
  const generateRadarCircles = () => {
    const circles = [];
    const centerX = 150;
    const centerY = 150;
    const maxRadius = 120;

    for (let i = 0; i < 5; i++) {
      const radius = (maxRadius / 5) * (i + 1);
      const opacity = 0.1 + (i * 0.05);
      circles.push(
        <circle
          key={`circle-${i}`}
          cx={centerX}
          cy={centerY}
          r={radius}
          fill="none"
          stroke="rgba(59, 130, 246, 0.3)"
          strokeWidth="1"
        />
      );
    }

    // Add precipitation blobs
    if (currentData && currentData.intensity > 0) {
      const blobCount = Math.floor(currentData.intensity / 10);
      for (let i = 0; i < blobCount; i++) {
        const angle = (i * 360) / blobCount;
        const distance = 30 + Math.random() * 80;
        const x = centerX + Math.cos((angle * Math.PI) / 180) * distance;
        const y = centerY + Math.sin((angle * Math.PI) / 180) * distance;
        const size = 10 + Math.random() * 20;
        const opacity = 0.3 + (currentData.intensity / 100) * 0.7;

        circles.push(
          <motion.circle
            key={`blob-${i}`}
            cx={x}
            cy={y}
            r={size}
            fill="rgba(59, 130, 246, 0.6)"
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: opacity,
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.1,
            }}
          />
        );
      }
    }

    return circles;
  };

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6">
      <h3 className="text-white text-xl font-semibold mb-4">Precipitation Radar</h3>
      <div className="relative h-64 bg-gradient-to-b from-gray-900 to-black rounded-xl overflow-hidden border border-white/10">
        <svg className="w-full h-full" viewBox="0 0 300 300">
          {/* Radar background */}
          <defs>
            <radialGradient id="radarGradient" cx="50%" cy="50%">
              <stop offset="0%" stopColor="rgba(59, 130, 246, 0.1)" />
              <stop offset="100%" stopColor="rgba(59, 130, 246, 0)" />
            </radialGradient>
          </defs>
          
          {/* Grid lines */}
          <line x1="150" y1="0" x2="150" y2="300" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
          <line x1="0" y1="150" x2="300" y2="150" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
          
          {/* Radar circles */}
          {generateRadarCircles()}
          
          {/* Center point */}
          <circle cx="150" cy="150" r="3" fill="rgba(59, 130, 246, 0.8)" />
          
          {/* Sweeping radar line */}
          <motion.line
            x1="150"
            y1="150"
            x2="150"
            y2="30"
            stroke="rgba(59, 130, 246, 0.8)"
            strokeWidth="2"
            strokeLinecap="round"
            animate={{
              rotate: [0, 360],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'linear',
            }}
            style={{ transformOrigin: '150px 150px' }}
          />
        </svg>
        
        {/* Legend */}
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white/60">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-blue-500/60 rounded-full"></div>
            <span>Precipitation</span>
          </div>
          {currentData && (
            <div>
              {currentData.time}:00 - {currentData.precipitation > 0 ? `${currentData.precipitation.toFixed(1)}mm` : 'Clear'}
            </div>
          )}
        </div>
      </div>
      
      {/* Time slider */}
      {radarData.length > 0 && (
        <div className="mt-4">
          <div className="flex items-center justify-between text-xs text-white/60 mb-2">
            <span>Timeline</span>
            <span>{currentData?.time}:00</span>
          </div>
          <div className="relative h-2 bg-white/10 rounded-full overflow-hidden">
            {radarData.map((data, index) => (
              <motion.div
                key={index}
                className="absolute h-full"
                style={{
                  left: `${(index / radarData.length) * 100}%`,
                  width: `${100 / radarData.length}%`,
                }}
                initial={{ opacity: 0 }}
                animate={{
                  opacity: index === timeIndex ? 1 : data.intensity > 0 ? 0.5 : 0.2,
                }}
              >
                <div
                  className="h-full bg-blue-500"
                  style={{
                    opacity: data.intensity > 0 ? data.intensity / 100 : 0.1,
                  }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
