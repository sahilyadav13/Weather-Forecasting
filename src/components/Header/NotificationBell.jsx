import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const NotificationBell = ({ alerts = [] }) => {
  const [isOpen, setIsOpen] = useState(false);
  const unreadCount = alerts.filter(a => !a.read).length;

  return (
    <div className="relative">
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl text-white hover:bg-white/20 transition-colors"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        🔔
        {unreadCount > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"
          >
            {unreadCount}
          </motion.span>
        )}
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              className="absolute right-0 mt-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4 min-w-[300px] max-w-md max-h-[400px] overflow-y-auto z-50"
            >
              <h3 className="text-white font-semibold mb-3">Weather Alerts</h3>
              {alerts.length === 0 ? (
                <p className="text-white/60 text-sm">No alerts</p>
              ) : (
                <div className="space-y-2">
                  {alerts.map((alert, index) => (
                    <div
                      key={index}
                      className="p-3 bg-white/5 rounded-lg border border-white/10"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="text-white font-semibold text-sm">{alert.title}</h4>
                          <p className="text-white/60 text-xs mt-1">{alert.message}</p>
                          <p className="text-white/40 text-xs mt-2">
                            {new Date(alert.timestamp).toLocaleDateString()}
                          </p>
                        </div>
                        <span className="text-2xl">{alert.severity === 'high' ? '⚠️' : 'ℹ️'}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

