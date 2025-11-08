import React from 'react';
import { motion } from 'framer-motion';
import { getAnimationType } from '../../utils/weatherIcons.js';

export const AnimatedIcons = ({ condition, size = 'w-24 h-24', isDay = true }) => {
  const animationType = getAnimationType(condition, isDay);

  if (animationType === 'rain') {
    return <RainAnimation size={size} />;
  }
  if (animationType === 'snow') {
    return <SnowAnimation size={size} />;
  }
  if (animationType === 'thunderstorm') {
    return <ThunderstormAnimation size={size} />;
  }
  if (animationType === 'clouds') {
    return <CloudAnimation size={size} />;
  }
  if (animationType === 'clear') {
    return <ClearAnimation size={size} isDay={isDay} />;
  }
  if (animationType === 'mist') {
    return <MistAnimation size={size} />;
  }
  return <CloudAnimation size={size} />;
};

const RainAnimation = ({ size }) => (
  <div className={`relative ${size} overflow-hidden`}>
    {/* Rain drops - more visible and realistic */}
    {[...Array(30)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute w-1 h-8 bg-blue-300 rounded-full"
        style={{
          left: `${(i * 3.5) % 100}%`,
          top: '-15%',
        }}
        animate={{
          y: [0, 250],
          opacity: [0, 0.9, 0.9, 0],
          scale: [0.8, 1, 1.1],
        }}
        transition={{
          duration: 0.7,
          repeat: Infinity,
          delay: i * 0.03,
          ease: 'linear',
        }}
      />
    ))}
    {/* Background clouds for rain */}
    <motion.div
      className="absolute text-5xl"
      animate={{
        x: [-8, 8, -8],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      style={{ filter: 'brightness(0.7)', top: '-10px' }}
    >
      ☁️
    </motion.div>
  </div>
);

const SnowAnimation = ({ size }) => (
  <div className={`relative ${size} overflow-hidden`}>
    {[...Array(15)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute w-2 h-2 bg-white rounded-full"
        style={{
          left: `${(i * 7) % 100}%`,
          top: '-10%',
        }}
        animate={{
          y: [0, 200],
          x: [0, Math.sin(i) * 30],
          opacity: [0, 1, 1, 0],
          scale: [0.5, 1, 0.5],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          delay: i * 0.1,
          ease: 'linear',
        }}
      />
    ))}
  </div>
);

const ThunderstormAnimation = ({ size }) => (
  <div className={`relative ${size} overflow-hidden`}>
    {/* Dark storm clouds */}
    <motion.div
      className="absolute text-7xl"
      animate={{
        x: [-15, 15, -15],
        scale: [1, 1.1, 1],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      style={{ filter: 'brightness(0.3)' }}
    >
      ☁️
    </motion.div>
    <motion.div
      className="absolute text-6xl"
      animate={{
        x: [15, -15, 15],
        scale: [0.9, 1, 0.9],
      }}
      transition={{
        duration: 2.5,
        repeat: Infinity,
        ease: 'easeInOut',
        delay: 0.5,
      }}
      style={{ filter: 'brightness(0.4)', top: '10px', left: '20px' }}
    >
      ☁️
    </motion.div>
    
    {/* Lightning flashes */}
    <motion.div
      className="absolute inset-0 flex items-center justify-center"
      animate={{
        opacity: [0, 1, 0, 0, 0, 1, 0],
      }}
      transition={{
        duration: 0.5,
        repeat: Infinity,
        repeatDelay: 1.5,
      }}
    >
      <div className="text-6xl" style={{ filter: 'drop-shadow(0 0 10px yellow)' }}>⚡</div>
    </motion.div>
    
    {/* Rain with thunderstorm */}
    {[...Array(15)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute w-1 h-6 bg-blue-300 rounded-full"
        style={{
          left: `${(i * 7) % 100}%`,
          top: '-10%',
        }}
        animate={{
          y: [0, 150],
          opacity: [0, 0.8, 0.8, 0],
        }}
        transition={{
          duration: 0.6,
          repeat: Infinity,
          delay: i * 0.03,
          ease: 'linear',
        }}
      />
    ))}
  </div>
);

const CloudAnimation = ({ size }) => (
  <div className={`relative ${size} overflow-hidden`}>
    {/* Multiple dark clouds for overcast/dark weather */}
    <motion.div
      className="absolute text-6xl"
      animate={{
        x: [-10, 10, -10],
        scale: [1, 1.05, 1],
      }}
      transition={{
        duration: 5,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      style={{ filter: 'brightness(0.6)' }}
    >
      ☁️
    </motion.div>
    <motion.div
      className="absolute text-5xl"
      animate={{
        x: [10, -10, 10],
        scale: [0.9, 1, 0.9],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: 'easeInOut',
        delay: 0.8,
      }}
      style={{ filter: 'brightness(0.5)', top: '15px', left: '25px' }}
    >
      ☁️
    </motion.div>
    <motion.div
      className="absolute text-4xl"
      animate={{
        x: [-5, 5, -5],
      }}
      transition={{
        duration: 6,
        repeat: Infinity,
        ease: 'easeInOut',
        delay: 1.5,
      }}
      style={{ filter: 'brightness(0.4)', top: '30px', left: '10px' }}
    >
      ☁️
    </motion.div>
  </div>
);

const ClearAnimation = ({ size, isDay }) => (
  <div className={`relative ${size}`}>
    {isDay ? (
      <motion.div
        className="text-6xl"
        animate={{
          rotate: [0, 360],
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
            ease: 'easeInOut',
          },
        }}
      >
        ☀️
      </motion.div>
    ) : (
      <motion.div
        className="text-6xl"
        animate={{
          scale: [1, 1.05, 1],
          opacity: [0.8, 1, 0.8],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        🌙
      </motion.div>
    )}
  </div>
);

const MistAnimation = ({ size }) => (
  <div className={`relative ${size} overflow-hidden`}>
    {[...Array(5)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute h-full w-32 bg-white/20 blur-xl rounded-full"
        style={{
          left: `${i * 25}%`,
        }}
        animate={{
          x: [-50, 50, -50],
          opacity: [0.2, 0.5, 0.2],
        }}
        transition={{
          duration: 4 + i,
          repeat: Infinity,
          delay: i * 0.5,
          ease: 'easeInOut',
        }}
      />
    ))}
  </div>
);

