import React from 'react';
import { motion } from 'framer-motion';

export const WeatherIllustration = ({ condition, isDay = true }) => {
  const conditionLower = condition?.toLowerCase() || '';

  // Clear Night
  if (!isDay && conditionLower.includes('clear')) {
    return (
      <div className="absolute inset-0 overflow-hidden opacity-60">
        {/* Stars */}
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={`star-${i}`}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 50}%`,
            }}
            animate={{
              opacity: [0.3, 1, 0.3],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
        
        {/* Moon */}
        <motion.div
          className="absolute top-10 right-10 w-20 h-20 bg-yellow-200 rounded-full"
          style={{ boxShadow: '0 0 40px rgba(255, 255, 200, 0.5)' }}
          animate={{
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
          }}
        />
        
        {/* Trees silhouette */}
        <div className="absolute bottom-0 left-0 right-0 h-32">
          {[...Array(8)].map((_, i) => (
            <div
              key={`tree-${i}`}
              className="absolute bottom-0"
              style={{
                left: `${i * 12.5}%`,
                width: '40px',
                height: '80px',
              }}
            >
              <div className="w-full h-full bg-gray-900 rounded-t-full" style={{
                clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
              }} />
              {/* Tree trunk */}
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-4 h-8 bg-gray-800" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Clear Day
  if (isDay && conditionLower.includes('clear')) {
    return (
      <div className="absolute inset-0 overflow-hidden opacity-50">
        {/* Sun */}
        <motion.div
          className="absolute top-10 right-10 w-24 h-24 bg-yellow-300 rounded-full"
          style={{ boxShadow: '0 0 60px rgba(255, 200, 0, 0.6)' }}
          animate={{
            rotate: 360,
            scale: [1, 1.1, 1],
          }}
          transition={{
            rotate: {
              duration: 20,
              repeat: Infinity,
              ease: 'linear',
            },
            scale: {
              duration: 3,
              repeat: Infinity,
            },
          }}
        />
        
        {/* Clouds */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={`cloud-${i}`}
            className="absolute bg-white/30 rounded-full"
            style={{
              width: `${40 + i * 20}px`,
              height: `${30 + i * 15}px`,
              top: `${20 + i * 15}%`,
              left: `${10 + i * 25}%`,
            }}
            animate={{
              x: [-20, 20, -20],
            }}
            transition={{
              duration: 10 + i * 2,
              repeat: Infinity,
              delay: i * 2,
            }}
          />
        ))}
      </div>
    );
  }

  // Rain
  if (conditionLower.includes('rain') || conditionLower.includes('drizzle')) {
    return (
      <div className="absolute inset-0 overflow-hidden opacity-70">
        {/* Dark clouds */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={`rain-cloud-${i}`}
            className="absolute bg-gray-700 rounded-full"
            style={{
              width: `${60 + i * 15}px`,
              height: `${40 + i * 10}px`,
              top: `${10 + i * 12}%`,
              left: `${5 + i * 20}%`,
              opacity: 0.6,
            }}
            animate={{
              x: [-15, 15, -15],
            }}
            transition={{
              duration: 8 + i,
              repeat: Infinity,
              delay: i * 1.5,
            }}
          />
        ))}
        
        {/* Rain drops */}
        {[...Array(100)].map((_, i) => (
          <motion.div
            key={`raindrop-${i}`}
            className="absolute w-0.5 h-6 bg-blue-300 rounded-full"
            style={{
              left: `${(i * 1.5) % 100}%`,
              top: '-10%',
            }}
            animate={{
              y: [0, 800],
              opacity: [0, 0.8, 0.8, 0],
            }}
            transition={{
              duration: 0.8 + Math.random() * 0.4,
              repeat: Infinity,
              delay: i * 0.02,
              ease: 'linear',
            }}
          />
        ))}
      </div>
    );
  }

  // Thunderstorm
  if (conditionLower.includes('thunder')) {
    return (
      <div className="absolute inset-0 overflow-hidden opacity-80">
        {/* Very dark clouds */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={`storm-cloud-${i}`}
            className="absolute bg-gray-900 rounded-full"
            style={{
              width: `${70 + i * 20}px`,
              height: `${50 + i * 15}px`,
              top: `${5 + i * 10}%`,
              left: `${0 + i * 18}%`,
              opacity: 0.8,
            }}
            animate={{
              x: [-20, 20, -20],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 6 + i,
              repeat: Infinity,
              delay: i * 1,
            }}
          />
        ))}
        
        {/* Lightning flashes */}
        <motion.div
          className="absolute inset-0 bg-yellow-300"
          animate={{
            opacity: [0, 0.3, 0, 0, 0, 0.3, 0],
          }}
          transition={{
            duration: 0.2,
            repeat: Infinity,
            repeatDelay: 1.5,
          }}
        />
        
        {/* Heavy rain */}
        {[...Array(150)].map((_, i) => (
          <motion.div
            key={`storm-rain-${i}`}
            className="absolute w-1 h-8 bg-blue-400 rounded-full"
            style={{
              left: `${(i * 1.2) % 100}%`,
              top: '-10%',
            }}
            animate={{
              y: [0, 800],
              opacity: [0, 0.9, 0.9, 0],
            }}
            transition={{
              duration: 0.6 + Math.random() * 0.3,
              repeat: Infinity,
              delay: i * 0.015,
              ease: 'linear',
            }}
          />
        ))}
      </div>
    );
  }

  // Snow
  if (conditionLower.includes('snow')) {
    return (
      <div className="absolute inset-0 overflow-hidden opacity-60">
        {/* Snow clouds */}
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={`snow-cloud-${i}`}
            className="absolute bg-gray-600 rounded-full"
            style={{
              width: `${50 + i * 15}px`,
              height: `${35 + i * 10}px`,
              top: `${15 + i * 15}%`,
              left: `${10 + i * 25}%`,
              opacity: 0.7,
            }}
            animate={{
              x: [-10, 10, -10],
            }}
            transition={{
              duration: 10 + i * 2,
              repeat: Infinity,
              delay: i * 2,
            }}
          />
        ))}
        
        {/* Snowflakes */}
        {[...Array(80)].map((_, i) => (
          <motion.div
            key={`snowflake-${i}`}
            className="absolute w-2 h-2 bg-white rounded-full"
            style={{
              left: `${(i * 1.5) % 100}%`,
              top: '-10%',
            }}
            animate={{
              y: [0, 800],
              x: [0, Math.sin(i) * 50],
              opacity: [0, 1, 1, 0],
              scale: [0.5, 1, 0.5],
              rotate: [0, 360],
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              delay: i * 0.05,
              ease: 'linear',
            }}
          />
        ))}
      </div>
    );
  }

  // Clouds/Overcast
  if (conditionLower.includes('cloud')) {
    return (
      <div className="absolute inset-0 overflow-hidden opacity-70">
        {/* Multiple cloud layers */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={`cloud-${i}`}
            className="absolute bg-gray-600 rounded-full"
            style={{
              width: `${45 + i * 12}px`,
              height: `${30 + i * 10}px`,
              top: `${8 + i * 8}%`,
              left: `${5 + i * 12}%`,
              opacity: 0.6 + (i * 0.05),
            }}
            animate={{
              x: [-25, 25, -25],
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 12 + i * 2,
              repeat: Infinity,
              delay: i * 1.5,
            }}
          />
        ))}
      </div>
    );
  }

  // Mist/Fog
  if (conditionLower.includes('mist') || conditionLower.includes('fog')) {
    return (
      <div className="absolute inset-0 overflow-hidden opacity-50">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={`mist-${i}`}
            className="absolute h-full w-48 bg-white/30 blur-2xl rounded-full"
            style={{
              left: `${i * 18}%`,
            }}
            animate={{
              x: [-100, 100, -100],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              delay: i * 1.5,
            }}
          />
        ))}
      </div>
    );
  }

  return null;
};

