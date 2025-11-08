export const WEATHER_API_KEY = import.meta.env.VITE_WEATHER_API_KEY || 'your_api_key_here';
export const WEATHER_API_URL = 'https://api.openweathermap.org/data/2.5';
export const GEO_API_URL = 'https://api.openweathermap.org/geo/1.0';

export const WEATHER_CONDITIONS = {
  CLEAR: 'clear',
  CLOUDS: 'clouds',
  RAIN: 'rain',
  DRIZZLE: 'drizzle',
  THUNDERSTORM: 'thunderstorm',
  SNOW: 'snow',
  MIST: 'mist',
  FOG: 'fog',
  HAZE: 'haze',
  DUST: 'dust',
  SAND: 'sand',
  ASH: 'ash',
  SQUALL: 'squall',
  TORNADO: 'tornado'
};

export const ANIMATION_TYPES = {
  CLEAR: 'clear',
  CLOUDS: 'clouds',
  RAIN: 'rain',
  DRIZZLE: 'drizzle',
  THUNDERSTORM: 'thunderstorm',
  SNOW: 'snow',
  MIST: 'mist',
  FOG: 'fog'
};

export const UNITS = {
  METRIC: 'metric',
  IMPERIAL: 'imperial'
};

export const THEMES = {
  LIGHT: 'light',
  DARK: 'dark',
  AUTO: 'auto'
};

