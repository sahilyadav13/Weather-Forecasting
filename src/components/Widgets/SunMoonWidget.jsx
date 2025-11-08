import React from 'react';
import { motion } from 'framer-motion';
import { formatTime } from '../../utils/formatters.js';

export const SunMoonWidget = ({ sunrise, sunset, moonPhase }) => {
  if (!sunrise || !sunset) return null;

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6">
      <h3 className="text-white text-xl font-semibold mb-4">Sun & Moon</h3>
      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🌅</span>
            <div>
              <p className="text-white/60 text-sm">Sunrise</p>
              <p className="text-white font-semibold">{formatTime(sunrise, 'HH:mm')}</p>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🌇</span>
            <div>
              <p className="text-white/60 text-sm">Sunset</p>
              <p className="text-white font-semibold">{formatTime(sunset, 'HH:mm')}</p>
            </div>
          </div>
        </div>
        {moonPhase && (
          <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
            <div className="flex items-center gap-3">
              <span className="text-3xl">🌙</span>
              <div>
                <p className="text-white/60 text-sm">Moon Phase</p>
                <p className="text-white font-semibold capitalize">{moonPhase}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

