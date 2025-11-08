import React from 'react';

export const MapLegend = ({ type, min, max, unit }) => {
  const colors = {
    temperature: ['#0066cc', '#00ccff', '#ffff00', '#ff6600', '#cc0000'],
    precipitation: ['#ffffff', '#00ccff', '#0066ff', '#0000cc'],
    wind: ['#ffffff', '#ffff00', '#ff6600', '#cc0000'],
  };

  return (
    <div className="absolute bottom-4 left-4 z-[1000] bg-white/10 backdrop-blur-md rounded-lg p-3">
      <p className="text-white text-sm font-semibold mb-2">{type} ({unit})</p>
      <div className="flex items-center gap-2">
        <div className="flex flex-col">
          {colors[type]?.map((color, index) => (
            <div
              key={index}
              className="w-6 h-4"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
        <div className="flex flex-col text-white text-xs">
          <span>{max}</span>
          <span className="flex-1"></span>
          <span>{min}</span>
        </div>
      </div>
    </div>
  );
};

