import type { ServerData } from '../types';
import data from '../data/data.json';

/**
 * Simulates an API call with random network latency (1-3 seconds)
 */
export const fetchServerData = async (): Promise<ServerData> => {
  const delay = Math.random() * 2000 + 1000; // 1-3 seconds
  
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Simulate 5% chance of failure for testing error handling
      if (Math.random() < 0.05) {
        reject(new Error('Failed to fetch server data'));
      } else {
        resolve(data as ServerData);
      }
    }, delay);
  });
};
