import React from 'react';
import { motion } from 'framer-motion';

export const LoadingSpinner = () => (
  <div className="flex justify-center items-center p-8">
    <motion.div
      className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full"
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
    />
  </div>
);

export const WeatherCardSkeleton = () => (
  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 animate-pulse">
    <div className="h-6 bg-white/20 rounded w-1/2 mb-4"></div>
    <div className="h-12 bg-white/20 rounded w-3/4 mb-4"></div>
    <div className="h-4 bg-white/20 rounded w-full"></div>
  </div>
);

export const ForecastSkeleton = () => (
  <div className="space-y-4">
    {[...Array(5)].map((_, i) => (
      <motion.div
        key={i}
        className="bg-white/10 backdrop-blur-md rounded-xl p-4"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: i * 0.1 }}
      >
        <div className="flex items-center justify-between">
          <div className="h-4 bg-white/20 rounded w-24"></div>
          <div className="h-8 bg-white/20 rounded w-16"></div>
          <div className="h-6 bg-white/20 rounded w-12"></div>
        </div>
      </motion.div>
    ))}
  </div>
);

export const MapSkeleton = () => (
  <div className="w-full h-96 bg-gray-300 rounded-xl animate-pulse flex items-center justify-center">
    <div className="text-gray-500">Loading map...</div>
  </div>
);

