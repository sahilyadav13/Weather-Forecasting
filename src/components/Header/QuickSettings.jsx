import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { UNITS, THEMES } from '../../utils/constants.js';

export const QuickSettings = ({ units, theme, onUnitsChange, onThemeChange, onLanguageChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl text-white hover:bg-white/20 transition-colors"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        ⚙️
      </motion.button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="absolute right-0 mt-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4 min-w-[200px] z-50"
          >
            <div className="space-y-4">
              <div>
                <label className="text-white text-sm font-semibold mb-2 block">Units</label>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      onUnitsChange(UNITS.METRIC);
                      setIsOpen(false);
                    }}
                    className={`px-3 py-1 rounded-lg transition-colors ${
                      units === UNITS.METRIC
                        ? 'bg-blue-500 text-white'
                        : 'bg-white/10 text-white/80 hover:bg-white/20'
                    }`}
                  >
                    °C
                  </button>
                  <button
                    onClick={() => {
                      onUnitsChange(UNITS.IMPERIAL);
                      setIsOpen(false);
                    }}
                    className={`px-3 py-1 rounded-lg transition-colors ${
                      units === UNITS.IMPERIAL
                        ? 'bg-blue-500 text-white'
                        : 'bg-white/10 text-white/80 hover:bg-white/20'
                    }`}
                  >
                    °F
                  </button>
                </div>
              </div>

              <div>
                <label className="text-white text-sm font-semibold mb-2 block">Theme</label>
                <select
                  value={theme}
                  onChange={(e) => {
                    onThemeChange(e.target.value);
                    setIsOpen(false);
                  }}
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
                >
                  <option value={THEMES.LIGHT}>Light</option>
                  <option value={THEMES.DARK}>Dark</option>
                  <option value={THEMES.AUTO}>Auto</option>
                </select>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </div>
  );
};

