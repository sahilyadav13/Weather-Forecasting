import React from 'react';
import { motion } from 'framer-motion';

export const AIInsights = ({ insights }) => {
  if (!insights || insights.length === 0) {
    return (
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6">
        <h3 className="text-white text-xl font-semibold mb-4">AI Insights</h3>
        <p className="text-white/60">AI insights will appear here based on weather patterns.</p>
      </div>
    );
  }

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6">
      <h3 className="text-white text-xl font-semibold mb-4 flex items-center gap-2">
        🤖 AI Insights
      </h3>
      <div className="space-y-3">
        {insights.map((insight, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white/5 rounded-xl p-4 border border-white/10"
          >
            <p className="text-white">{insight.message}</p>
            {insight.confidence && (
              <p className="text-white/60 text-sm mt-2">
                Confidence: {insight.confidence}%
              </p>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

