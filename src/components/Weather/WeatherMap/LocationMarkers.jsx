import React from 'react';
import { Marker, Popup } from 'react-leaflet';

export const LocationMarkers = ({ locations }) => {
  return (
    <>
      {locations.map((location, index) => (
        <Marker key={index} position={[location.lat, location.lon]}>
          <Popup>
            <div>
              <p className="font-semibold">{location.name}</p>
              {location.temperature && (
                <p>Temperature: {location.temperature}°C</p>
              )}
            </div>
          </Popup>
        </Marker>
      ))}
    </>
  );
};

