// src/api/issApi.js

export const fetchISSLocation = async () => {
  // Fetch from our local proxy which resolves to HTTP open-notify securely
  const response = await fetch('/api/iss');
  if (!response.ok) throw new Error('Failed to fetch ISS location');
  return response.json();
};

export const fetchAstronauts = async () => {
  const response = await fetch('http://api.open-notify.org/astros.json');
  if (!response.ok) throw new Error('Failed to fetch Astronauts');
  return response.json();
};

export const fetchNearestPlace = async (lat, lon) => {
  try {
    const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=10`);
    if (!response.ok) return 'Over Ocean';
    const data = await response.json();
    if (data.error) return 'Over Ocean';
    return data.display_name || 'Unknown Location';
  } catch (error) {
    return 'Over Ocean';
  }
};
