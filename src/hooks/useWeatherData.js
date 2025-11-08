import { useState, useEffect } from 'react';
// import { getCurrentWeather, getForecast, getOneCall } from '../utils/api.js'; // Commented out for mock data
import { 
  generateMockWeather, 
  generateMockHourlyForecast, 
  generateMockDailyForecast, 
  mockApiDelay 
} from '../utils/mockData.js';

// Set to true to use mock data, false to use real API
const USE_MOCK_DATA = true;

export const useWeatherData = (lat, lon, cityName = 'Mumbai', units = 'metric') => {
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [hourlyForecast, setHourlyForecast] = useState(null);
  const [dailyForecast, setDailyForecast] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchWeatherData = async () => {
      try {
        setLoading(true);
        setError(null);

        if (USE_MOCK_DATA) {
          // Generate mock data based on city coordinates and name
          if (!lat || !lon) {
            setLoading(false);
            return;
          }
          
          await mockApiDelay(800);
          
          // Generate city-specific weather data
          const mockWeather = generateMockWeather(cityName || 'Mumbai', lat, lon);
          const baseTemp = mockWeather.main.temp;
          const mockHourly = generateMockHourlyForecast(lat, lon, baseTemp);
          const mockDaily = generateMockDailyForecast(lat, lon, baseTemp);
          
          setCurrentWeather(mockWeather);
          setHourlyForecast(mockHourly);
          setDailyForecast(mockDaily);
          setForecast({
            list: mockHourly,
            city: {
              name: mockWeather.name,
              country: mockWeather.sys.country,
              coord: mockWeather.coord
            }
          });
        } else {
          // Real API calls (commented out for now)
          if (!lat || !lon) {
            setLoading(false);
            return;
          }

          // Uncomment below when ready to use real API:
          /*
          const [current, forecastData] = await Promise.all([
            getCurrentWeather(lat, lon, units),
            getForecast(lat, lon, units),
          ]);

          setCurrentWeather(current);
          setForecast(forecastData);

          // Process forecast data for hourly and daily
          if (forecastData.list) {
            setHourlyForecast(forecastData.list.slice(0, 24) || []);
            // Group by day for daily forecast
            const dailyGrouped = {};
            forecastData.list.forEach((item) => {
              const date = new Date(item.dt * 1000).toDateString();
              if (!dailyGrouped[date]) {
                dailyGrouped[date] = [];
              }
              dailyGrouped[date].push(item);
            });
            
            // Get daily summaries (first item of each day with max/min temps)
            const dailySummary = Object.values(dailyGrouped).slice(0, 7).map((dayItems) => {
              const temps = dayItems.map(item => item.main.temp);
              return {
                ...dayItems[0],
                temp: {
                  min: Math.min(...temps),
                  max: Math.max(...temps),
                }
              };
            });
            setDailyForecast(dailySummary);
          }
          */
        }
      } catch (err) {
        setError(err.message || 'Failed to fetch weather data');
        console.error('Weather data error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchWeatherData();
  }, [lat, lon, cityName, units]);

  return {
    currentWeather,
    forecast,
    hourlyForecast,
    dailyForecast,
    loading,
    error,
  };
};

