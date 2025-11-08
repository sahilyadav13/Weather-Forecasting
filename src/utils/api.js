import axios from 'axios';
import { WEATHER_API_KEY, WEATHER_API_URL, GEO_API_URL } from './constants.js';

const weatherApi = axios.create({
  baseURL: WEATHER_API_URL,
  params: {
    appid: WEATHER_API_KEY,
  },
});

export const getCurrentWeather = async (lat, lon, units = 'metric') => {
  try {
    const response = await weatherApi.get('/weather', {
      params: { lat, lon, units },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching current weather:', error);
    throw error;
  }
};

export const getForecast = async (lat, lon, units = 'metric') => {
  try {
    const response = await weatherApi.get('/forecast', {
      params: { lat, lon, units },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching forecast:', error);
    throw error;
  }
};

export const getOneCall = async (lat, lon, units = 'metric') => {
  try {
    // Note: One Call API 3.0 requires a different endpoint and might need a paid plan
    // Falling back to forecast API for free tier
    const response = await weatherApi.get('/forecast', {
      params: { lat, lon, units },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching one call:', error);
    throw error;
  }
};

export const searchCities = async (query, limit = 5) => {
  try {
    const response = await axios.get(`${GEO_API_URL}/direct`, {
      params: {
        q: query,
        limit,
        appid: WEATHER_API_KEY,
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error searching cities:', error);
    throw error;
  }
};

export const getCityByCoords = async (lat, lon) => {
  try {
    const response = await axios.get(`${GEO_API_URL}/reverse`, {
      params: {
        lat,
        lon,
        appid: WEATHER_API_KEY,
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error getting city by coords:', error);
    throw error;
  }
};

