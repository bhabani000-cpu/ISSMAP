// src/hooks/useISS.js
import { useState, useEffect, useCallback, useRef } from 'react';
import { fetchISSLocation, fetchNearestPlace } from '../api/issApi';
import { calculateDistance } from '../utils/haversine';
import toast from 'react-hot-toast';

export function useISS() {
  const [data, setData] = useState(null);
  const [history, setHistory] = useState([]);
  const [speedHistory, setSpeedHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [autoRefresh, setAutoRefresh] = useState(true);
  
  const lastUpdateRef = useRef(null);

  const fetchLocation = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetchISSLocation();
      const pos = res.iss_position;
      const lat = parseFloat(pos.latitude);
      const lon = parseFloat(pos.longitude);
      const timestamp = res.timestamp;
      
      let speed = 0;
      if (lastUpdateRef.current) {
        const dist = calculateDistance(
          lastUpdateRef.current.lat,
          lastUpdateRef.current.lon,
          lat,
          lon
        );
        const timeDiffHours = (timestamp - lastUpdateRef.current.timestamp) / 3600;
        if (timeDiffHours > 0) {
          speed = dist / timeDiffHours;
        }
      } else {
        // Fallback default roughly average ISS speed ~27500 km/h
        speed = 27500;
      }

      const place = await fetchNearestPlace(lat, lon);
      
      const newData = {
        latitude: lat,
        longitude: lon,
        speed,
        nearestPlace: place,
        timestamp,
      };

      setData(newData);
      
      setHistory(prev => {
        const newHist = [...prev, { lat, lon }].slice(-15);
        return newHist;
      });

      setSpeedHistory(prev => {
        const newSpeed = [...prev, { time: new Date().toLocaleTimeString(), speed }].slice(-30);
        return newSpeed;
      });

      lastUpdateRef.current = { lat, lon, timestamp };
    } catch (err) {
      setError(err.message);
      toast.error('Failed to update ISS location');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLocation();
  }, [fetchLocation]);

  useEffect(() => {
    if (!autoRefresh) return;
    const interval = setInterval(fetchLocation, 15000);
    return () => clearInterval(interval);
  }, [fetchLocation, autoRefresh]);

  return {
    data,
    history,
    speedHistory,
    loading,
    error,
    fetchLocation,
    autoRefresh,
    setAutoRefresh
  };
}
