// src/utils/cache.js
/**
 * Caches data with a specific expiration time (in minutes).
 */
export const setCache = (key, data) => {
  const cacheObj = {
    data,
    timestamp: Date.now(),
  };
  try {
    localStorage.setItem(key, JSON.stringify(cacheObj));
  } catch (err) {
    console.error('Error saving to cache', err);
  }
};

/**
 * Retrieves cached data if it exists and has not expired.
 * @param {string} key 
 * @param {number} expiryInMinutes 
 */
export const getCache = (key, expiryInMinutes = 15) => {
  try {
    const cachedItem = localStorage.getItem(key);
    if (!cachedItem) return null;

    const parsed = JSON.parse(cachedItem);
    const now = Date.now();
    const expiryMs = expiryInMinutes * 60 * 1000;

    if (now - parsed.timestamp > expiryMs) {
      localStorage.removeItem(key);
      return null;
    }
    return parsed.data;
  } catch (err) {
    console.error('Error reading from cache', err);
    return null;
  }
};
