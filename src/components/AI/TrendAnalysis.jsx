import React from 'react';
import { motion } from 'framer-motion';

export const TrendAnalysis = ({ trends }) => {
  if (!trends || trends.length === 0) {
    return (
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6">
        <h3 className="text-white text-xl font-semibold mb-4">Trend Analysis</h3>
        <p className="text-white/60">Weather trend analysis will appear here.</p>
      </div>
    );
  }

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6">
      <h3 className="text-white text-xl font-semibold mb-4">Trend Analysis</h3>
      <div className="space-y-3">
        {trends.map((trend, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white/5 rounded-xl p-4 border border-white/10"
          >
            <div className="flex items-center justify-between mb-2">
              <p className="text-white font-semibold">{trend.type}</p>
              <span className={`px-2 py-1 rounded text-xs ${
                trend.change > 0 ? 'bg-red-500/20 text-red-300' : 'bg-green-500/20 text-green-300'
              }`}>
                {trend.change > 0 ? '↑' : '↓'} {Math.abs(trend.change)}%
              </span>
            </div>
            <p className="text-white/60 text-sm">{trend.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

