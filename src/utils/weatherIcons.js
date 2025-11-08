import { WEATHER_CONDITIONS } from './constants.js';

export const getWeatherIcon = (condition, isDay = true) => {
  const conditionLower = condition?.toLowerCase() || '';
  
  if (conditionLower.includes('clear')) {
    return isDay ? '☀️' : '🌙';
  }
  if (conditionLower.includes('cloud')) {
    return isDay ? '⛅' : '☁️';
  }
  if (conditionLower.includes('rain') || conditionLower.includes('drizzle')) {
    return '🌧️';
  }
  if (conditionLower.includes('thunder')) {
    return '⛈️';
  }
  if (conditionLower.includes('snow')) {
    return '❄️';
  }
  if (conditionLower.includes('mist') || conditionLower.includes('fog') || conditionLower.includes('haze')) {
    return '🌫️';
  }
  return '🌤️';
};

export const getAnimationType = (condition, isDay = true) => {
  const conditionLower = condition?.toLowerCase() || '';
  
  if (conditionLower.includes('clear')) {
    return 'clear';
  }
  if (conditionLower.includes('cloud')) {
    return 'clouds';
  }
  if (conditionLower.includes('rain') || conditionLower.includes('drizzle')) {
    return 'rain';
  }
  if (conditionLower.includes('thunder')) {
    return 'thunderstorm';
  }
  if (conditionLower.includes('snow')) {
    return 'snow';
  }
  if (conditionLower.includes('mist') || conditionLower.includes('fog')) {
    return 'mist';
  }
  return 'clouds';
};

export const getWeatherColor = (condition, isDay = true) => {
  const conditionLower = condition?.toLowerCase() || '';
  
  if (conditionLower.includes('clear')) {
    return isDay ? 'from-yellow-400 to-orange-500' : 'from-blue-900 to-purple-900';
  }
  if (conditionLower.includes('rain') || conditionLower.includes('drizzle')) {
    return 'from-gray-600 to-blue-700';
  }
  if (conditionLower.includes('thunder')) {
    return 'from-gray-800 to-purple-900';
  }
  if (conditionLower.includes('snow')) {
    return 'from-blue-200 to-gray-300';
  }
  if (conditionLower.includes('cloud')) {
    return 'from-gray-400 to-gray-600';
  }
  return 'from-gray-300 to-gray-500';
};

