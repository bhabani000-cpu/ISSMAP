// src/components/ISSMap.jsx
import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Custom ISS Icon
const issIcon = new L.Icon({
  iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/d/d0/International_Space_Station.svg',
  iconSize: [40, 40],
  iconAnchor: [20, 20],
  popupAnchor: [0, -20]
});

export default function ISSMap({ data, history }) {
  if (!data) return null;

  const currentPos = [data.latitude, data.longitude];
  const polylineCoords = history.map(pos => [pos.lat, pos.lon]);

  return (
    <div className="w-full h-[400px] md:h-[500px] rounded-xl overflow-hidden shadow-sm border border-slate-200 dark:border-slate-700 relative z-0">
      <MapContainer 
        center={currentPos} 
        zoom={3} 
        scrollWheelZoom={true} 
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        <Polyline 
          positions={polylineCoords} 
          color="#ef4444" 
          weight={2} 
          dashArray="5, 10" 
        />
        
        <Marker position={currentPos} icon={issIcon}>
          <Popup>
            <div className="text-center font-sans">
              <strong>ISS Current Position</strong><br/>
              Lat: {data.latitude.toFixed(4)}<br/>
              Lon: {data.longitude.toFixed(4)}
            </div>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}
