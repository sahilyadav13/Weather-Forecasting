import React from 'react';

export const LayerButtons = ({ activeLayers, onToggle }) => {
  const layers = [
    { id: 'temperature', name: 'Temperature', icon: '🌡️' },
    { id: 'precipitation', name: 'Precipitation', icon: '🌧️' },
    { id: 'wind', name: 'Wind', icon: '💨' },
    { id: 'pressure', name: 'Pressure', icon: '📊' },
    { id: 'clouds', name: 'Clouds', icon: '☁️' },
  ];

  return (
    <div className="flex flex-wrap gap-2">
      {layers.map((layer) => (
        <button
          key={layer.id}
          onClick={() => onToggle(layer.id)}
          className={`px-4 py-2 rounded-lg transition-colors ${
            activeLayers.includes(layer.id)
              ? 'bg-blue-500 text-white'
              : 'bg-white/10 text-white/80 hover:bg-white/20'
          }`}
        >
          <span className="mr-2">{layer.icon}</span>
          {layer.name}
        </button>
      ))}
    </div>
  );
};

