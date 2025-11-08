import React from 'react';

export const MapControls = ({ layers, onLayerToggle }) => {
  return (
    <div className="absolute top-4 right-4 z-[1000] bg-white/10 backdrop-blur-md rounded-lg p-2 space-y-2">
      {layers.map((layer) => (
        <button
          key={layer.id}
          onClick={() => onLayerToggle(layer.id)}
          className={`w-full px-3 py-2 rounded text-sm transition-colors ${
            layer.active
              ? 'bg-blue-500 text-white'
              : 'bg-white/10 text-white/80 hover:bg-white/20'
          }`}
        >
          {layer.name}
        </button>
      ))}
    </div>
  );
};

