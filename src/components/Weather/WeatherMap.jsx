import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, Circle } from 'react-leaflet';
import L from 'leaflet';
import { motion } from 'framer-motion';

// Fix for default marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const MapUpdater = ({ center }) => {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.setView(center, map.getZoom());
    }
  }, [center, map]);
  return null;
};

// Layer components for different weather data
const TemperatureLayer = ({ center, temp }) => {
  if (!center || !temp) return null;
  
  const getColor = (temp) => {
    if (temp < 0) return '#0066cc';
    if (temp < 15) return '#00ccff';
    if (temp < 25) return '#66ff00';
    if (temp < 35) return '#ffcc00';
    return '#ff3300';
  };

  return (
    <Circle
      center={center}
      radius={5000}
      pathOptions={{
        color: getColor(temp),
        fillColor: getColor(temp),
        fillOpacity: 0.3,
        weight: 2,
      }}
    />
  );
};

const HumidityLayer = ({ center, humidity }) => {
  if (!center || humidity === undefined) return null;
  
  const getColor = (humidity) => {
    if (humidity < 30) return '#ffff00';
    if (humidity < 60) return '#00ff00';
    if (humidity < 80) return '#0099ff';
    return '#0066cc';
  };

  return (
    <Circle
      center={center}
      radius={5000}
      pathOptions={{
        color: getColor(humidity),
        fillColor: getColor(humidity),
        fillOpacity: 0.25,
        weight: 2,
      }}
    />
  );
};

const WindLayer = ({ center, windSpeed, windDeg }) => {
  if (!center || windSpeed === undefined) return null;
  
  const radius = Math.min(windSpeed * 500, 10000);
  
  return (
    <>
      <Circle
        center={center}
        radius={radius}
        pathOptions={{
          color: '#00ccff',
          fillColor: '#00ccff',
          fillOpacity: 0.2,
          weight: 2,
          dashArray: '10, 5',
        }}
      />
      {/* Wind direction indicator */}
      <Circle
        center={[
          center[0] + Math.cos((windDeg * Math.PI) / 180) * (radius * 0.7),
          center[1] + Math.sin((windDeg * Math.PI) / 180) * (radius * 0.7),
        ]}
        radius={200}
        pathOptions={{
          color: '#00ccff',
          fillColor: '#00ccff',
          fillOpacity: 0.6,
          weight: 1,
        }}
      />
    </>
  );
};

const AQILayer = ({ center, aqi }) => {
  if (!center || !aqi) return null;
  
  const getColor = (aqi) => {
    if (aqi <= 50) return '#00ff00';
    if (aqi <= 100) return '#ffff00';
    if (aqi <= 150) return '#ff9900';
    if (aqi <= 200) return '#ff3300';
    return '#990033';
  };

  return (
    <Circle
      center={center}
      radius={8000}
      pathOptions={{
        color: getColor(aqi),
        fillColor: getColor(aqi),
        fillOpacity: 0.3,
        weight: 3,
      }}
    />
  );
};

export const WeatherMap = ({ lat, lon, zoom = 10, weather, airQuality }) => {
  const [activeLayer, setActiveLayer] = useState(null);

  if (!lat || !lon) return null;

  const center = [lat, lon];
  const layers = [
    { id: 'temperature', name: 'Temperature', icon: '🌡️', data: weather?.main?.temp },
    { id: 'humidity', name: 'Humidity', icon: '💧', data: weather?.main?.humidity },
    { id: 'wind', name: 'Wind', icon: '💨', data: weather?.wind },
    { id: 'aqi', name: 'AQI', icon: '🌬️', data: airQuality?.aqi || 65 },
  ];

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white text-xl font-semibold">Weather Map</h3>
        <div className="flex gap-2 flex-wrap">
          {layers.map((layer) => (
            <motion.button
              key={layer.id}
              onClick={() => setActiveLayer(activeLayer === layer.id ? null : layer.id)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                activeLayer === layer.id
                  ? 'bg-blue-500 text-white shadow-lg'
                  : 'bg-white/10 text-white/80 hover:bg-white/20'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="mr-1.5">{layer.icon}</span>
              {layer.name}
            </motion.button>
          ))}
        </div>
      </div>
      
      <div className="relative h-96 rounded-xl overflow-hidden border border-white/10">
        <MapContainer
          center={center}
          zoom={zoom}
          style={{ height: '100%', width: '100%' }}
          className="z-0"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          {/* Render active layer */}
          {activeLayer === 'temperature' && (
            <TemperatureLayer center={center} temp={layers.find(l => l.id === 'temperature')?.data} />
          )}
          {activeLayer === 'humidity' && (
            <HumidityLayer center={center} humidity={layers.find(l => l.id === 'humidity')?.data} />
          )}
          {activeLayer === 'wind' && (
            <WindLayer
              center={center}
              windSpeed={weather?.wind?.speed}
              windDeg={weather?.wind?.deg}
            />
          )}
          {activeLayer === 'aqi' && (
            <AQILayer center={center} aqi={layers.find(l => l.id === 'aqi')?.data} />
          )}
          
          <Marker position={center}>
            <Popup>
              <div className="text-center">
                <p className="font-semibold">{weather?.name || 'Current Location'}</p>
                {activeLayer && (
                  <p className="text-sm mt-1">
                    {activeLayer === 'temperature' && `${weather?.main?.temp}°C`}
                    {activeLayer === 'humidity' && `${weather?.main?.humidity}%`}
                    {activeLayer === 'wind' && `${Math.round(weather?.wind?.speed * 3.6)} km/h`}
                    {activeLayer === 'aqi' && `AQI: ${airQuality?.aqi || 65}`}
                  </p>
                )}
              </div>
            </Popup>
          </Marker>
          <MapUpdater center={center} />
        </MapContainer>
        
        {/* Legend */}
        {activeLayer && (
          <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-md rounded-lg p-3 text-white text-xs">
            {activeLayer === 'temperature' && (
              <div>
                <p className="font-semibold mb-2">Temperature</p>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-blue-500"></div>
                  <span>&lt; 0°C</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-cyan-400"></div>
                  <span>0-15°C</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-green-400"></div>
                  <span>15-25°C</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-yellow-400"></div>
                  <span>25-35°C</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-red-500"></div>
                  <span>&gt; 35°C</span>
                </div>
              </div>
            )}
            {activeLayer === 'humidity' && (
              <div>
                <p className="font-semibold mb-2">Humidity</p>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-yellow-400"></div>
                  <span>&lt; 30%</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-green-400"></div>
                  <span>30-60%</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-blue-400"></div>
                  <span>60-80%</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-blue-600"></div>
                  <span>&gt; 80%</span>
                </div>
              </div>
            )}
            {activeLayer === 'wind' && (
              <div>
                <p className="font-semibold mb-2">Wind Speed</p>
                <p className="text-white/80">Circle radius indicates wind speed</p>
                <p className="text-white/80 mt-1">Direction: {weather?.wind?.deg}°</p>
              </div>
            )}
            {activeLayer === 'aqi' && (
              <div>
                <p className="font-semibold mb-2">Air Quality Index</p>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-green-500"></div>
                  <span>Good (0-50)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-yellow-400"></div>
                  <span>Moderate (51-100)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-orange-500"></div>
                  <span>Unhealthy (101-150)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-red-500"></div>
                  <span>Unhealthy+ (151-200)</span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
