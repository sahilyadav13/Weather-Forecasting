import { format, parseISO } from 'date-fns';

export const formatTemperature = (temp, unit = 'metric') => {
  const rounded = Math.round(temp);
  return unit === 'metric' ? `${rounded}°C` : `${rounded}°F`;
};

export const formatTime = (timestamp, formatStr = 'HH:mm') => {
  try {
    if (typeof timestamp === 'string') {
      return format(parseISO(timestamp), formatStr);
    }
    return format(new Date(timestamp * 1000), formatStr);
  } catch (error) {
    return '--:--';
  }
};

export const formatDate = (timestamp, formatStr = 'EEEE, MMMM d') => {
  try {
    if (typeof timestamp === 'string') {
      return format(parseISO(timestamp), formatStr);
    }
    return format(new Date(timestamp * 1000), formatStr);
  } catch (error) {
    return '--';
  }
};

export const formatWindSpeed = (speed, unit = 'metric') => {
  const converted = unit === 'metric' ? speed * 3.6 : speed * 2.237;
  return unit === 'metric' ? `${Math.round(converted)} km/h` : `${Math.round(converted)} mph`;
};

export const formatPressure = (pressure) => {
  return `${pressure} hPa`;
};

export const formatHumidity = (humidity) => {
  return `${humidity}%`;
};

export const formatUVIndex = (uvi) => {
  const level = uvi < 3 ? 'Low' : uvi < 6 ? 'Moderate' : uvi < 8 ? 'High' : 'Very High';
  return { value: uvi, level };
};

export const formatVisibility = (visibility, unit = 'metric') => {
  const converted = unit === 'metric' ? visibility / 1000 : visibility / 1609.34;
  return unit === 'metric' ? `${converted.toFixed(1)} km` : `${converted.toFixed(1)} mi`;
};

