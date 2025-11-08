import React from 'react';
import { motion } from 'framer-motion';
import { mockAirQuality } from '../../utils/mockData.js';

export const AirQuality = ({ aqi, components }) => {
  // Use mock data if not provided
  const airQualityData = aqi ? { aqi, components } : mockAirQuality;
  const aqiValue = airQualityData.aqi;
  const aqiComponents = airQualityData.components;
  
  if (!aqiValue) return null;

  const getAQILevel = (aqiValue) => {
    if (aqiValue <= 50) return { level: 'Good', color: 'text-green-400', bg: 'bg-green-500' };
    if (aqiValue <= 100) return { level: 'Moderate', color: 'text-yellow-400', bg: 'bg-yellow-500' };
    if (aqiValue <= 150) return { level: 'Unhealthy for Sensitive', color: 'text-orange-400', bg: 'bg-orange-500' };
    if (aqiValue <= 200) return { level: 'Unhealthy', color: 'text-red-400', bg: 'bg-red-500' };
    return { level: 'Very Unhealthy', color: 'text-purple-400', bg: 'bg-purple-500' };
  };

  const aqiInfo = getAQILevel(aqiValue);

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6">
      <h3 className="text-white text-xl font-semibold mb-4">Air Quality</h3>
      <div className="space-y-4">
        <div className="text-center">
          <div className={`inline-flex items-center justify-center w-24 h-24 rounded-full ${aqiInfo.bg} mb-3`}>
            <span className="text-3xl font-bold text-white">{aqiValue}</span>
          </div>
          <p className={`text-lg font-semibold ${aqiInfo.color}`}>{aqiInfo.level}</p>
        </div>
        {aqiComponents && (
          <div className="grid grid-cols-2 gap-3 mt-4">
            {Object.entries(aqiComponents).slice(0, 4).map(([key, value]) => (
              <div key={key} className="bg-white/5 rounded-lg p-3 border border-white/10">
                <p className="text-white/60 text-xs mb-1 capitalize">{key.replace('_', ' ')}</p>
                <p className="text-white font-semibold">{value} μg/m³</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

