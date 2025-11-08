import React from 'react';
import { motion } from 'framer-motion';

export const AccuracyMeter = ({ accuracy = 85 }) => {
  const getAccuracyColor = (acc) => {
    if (acc >= 80) return 'text-green-400';
    if (acc >= 60) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getAccuracyBg = (acc) => {
    if (acc >= 80) return 'bg-green-500';
    if (acc >= 60) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6">
      <h3 className="text-white text-xl font-semibold mb-4">Forecast Accuracy</h3>
      <div className="space-y-4">
        <div className="text-center">
          <div className="relative w-32 h-32 mx-auto mb-4">
            <svg className="transform -rotate-90 w-32 h-32">
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="8"
                fill="none"
              />
              <motion.circle
                cx="64"
                cy="64"
                r="56"
                stroke={getAccuracyColor(accuracy).includes('green') ? '#10b981' : getAccuracyColor(accuracy).includes('yellow') ? '#eab308' : '#ef4444'}
                strokeWidth="8"
                fill="none"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 56}`}
                initial={{ strokeDashoffset: 2 * Math.PI * 56 }}
                animate={{ strokeDashoffset: 2 * Math.PI * 56 * (1 - accuracy / 100) }}
                transition={{ duration: 1, ease: 'easeOut' }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className={`text-3xl font-bold ${getAccuracyColor(accuracy)}`}>
                {accuracy}%
              </span>
            </div>
          </div>
          <p className="text-white/60">Prediction Confidence</p>
        </div>
      </div>
    </div>
  );
};

