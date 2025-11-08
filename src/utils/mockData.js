// Helper function to generate mock weather data for any city
export const generateMockWeather = (cityName, lat, lon) => {
  // Generate some variation based on coordinates for different cities
  const baseTemp = 25 + (lat - 19) * 0.5 + Math.sin(lon * 0.1) * 5; // Temperature varies by location
  const baseHumidity = 60 + Math.sin(lat * 0.1) * 20;
  const basePressure = 1013 + Math.sin(lon * 0.1) * 10;
  
  // Vary weather conditions based on location
  const conditions = ['Clear', 'Clouds', 'Rain', 'Clear', 'Clouds'];
  const conditionIndex = Math.floor((Math.abs(lat) + Math.abs(lon)) % conditions.length);
  const condition = conditions[conditionIndex];
  
  // Determine if it's day or night based on current time
  const currentHour = new Date().getHours();
  const isDay = currentHour >= 6 && currentHour < 18;
  
  return {
    coord: { lon, lat },
    weather: [
      {
        id: condition === 'Clear' ? 800 : condition === 'Clouds' ? 801 : 500,
        main: condition,
        description: condition === 'Clear' ? 'clear sky' : condition === 'Clouds' ? 'few clouds' : 'light rain',
        icon: isDay ? (condition === 'Clear' ? '01d' : condition === 'Clouds' ? '02d' : '10d') : (condition === 'Clear' ? '01n' : '02n')
      }
    ],
    base: "stations",
    main: {
      temp: Math.round(baseTemp),
      feels_like: Math.round(baseTemp + 3),
      temp_min: Math.round(baseTemp - 2),
      temp_max: Math.round(baseTemp + 2),
      pressure: Math.round(basePressure),
      humidity: Math.round(baseHumidity)
    },
    visibility: 10000,
    wind: {
      speed: 3.5 + Math.sin(lat * 0.1) * 2,
      deg: 180 + Math.floor(Math.abs(lon) % 360),
      gust: 5.2
    },
    clouds: {
      all: condition === 'Clear' ? 10 : condition === 'Clouds' ? 40 : 60
    },
    dt: Math.floor(Date.now() / 1000),
    sys: {
      type: 1,
      id: 9052,
      country: "IN",
      sunrise: Math.floor(Date.now() / 1000) - (isDay ? 28800 : 43200),
      sunset: Math.floor(Date.now() / 1000) + (isDay ? 36000 : 7200)
    },
    timezone: 19800,
    id: Math.floor(Math.abs(lat * lon)),
    name: cityName,
    cod: 200
  };
};

// Generate mock hourly forecast based on city
export const generateMockHourlyForecast = (lat, lon, baseTemp = 32) => {
  const forecast = [];
  const currentTime = Math.floor(Date.now() / 1000);
  
  for (let i = 0; i < 48; i++) {
    const hourOffset = i * 3600;
    const hourTemp = baseTemp + Math.sin((i * Math.PI) / 24) * 6 - (i > 12 && i < 36 ? 5 : 0);
    const isNight = (currentTime + hourOffset) % 86400 > 43200;
    
    // Vary conditions
    let condition = 'Clear';
    let conditionId = 800;
    let clouds = 10;
    let rain = undefined;
    
    if (i % 7 === 0) {
      condition = 'Thunderstorm';
      conditionId = 211;
      clouds = 90;
      rain = { "3h": 8 + Math.random() * 5 };
    } else if (i % 5 === 0) {
      condition = 'Rain';
      conditionId = 501;
      clouds = 75;
      rain = { "3h": 3 + Math.random() * 4 };
    } else if (i % 4 === 0) {
      condition = 'Clouds';
      conditionId = 802;
      clouds = 50;
    }
    
    forecast.push({
      dt: currentTime + hourOffset,
      main: {
        temp: Math.round(hourTemp),
        feels_like: Math.round(hourTemp + 3),
        temp_min: Math.round(hourTemp - 1),
        temp_max: Math.round(hourTemp + 1),
        pressure: 1010 + Math.floor(Math.random() * 10),
        humidity: 50 + Math.floor(Math.random() * 30)
      },
      weather: [{
        id: conditionId,
        main: condition,
        description: condition.toLowerCase().replace(condition[0], condition[0].toUpperCase()),
        icon: isNight ? '01n' : '01d'
      }],
      clouds: { all: clouds },
      wind: {
        speed: 3 + Math.random() * 3,
        deg: 180 + Math.floor(Math.random() * 40),
        gust: 5 + Math.random() * 3
      },
      visibility: 10000,
      pop: rain ? 0.7 : 0,
      rain: rain
    });
  }
  
  return forecast;
};

// Generate mock daily forecast
export const generateMockDailyForecast = (lat, lon, baseTemp = 32) => {
  const forecast = [];
  const currentTime = Math.floor(Date.now() / 1000);
  
  const conditions = ['Clear', 'Clouds', 'Rain', 'Clear', 'Clouds', 'Rain', 'Clear'];
  
  for (let i = 0; i < 7; i++) {
    const dayOffset = i * 86400;
    const condition = conditions[i];
    const dayTemp = baseTemp - i * 0.5 + Math.sin(i) * 3;
    
    forecast.push({
      dt: currentTime + dayOffset,
      temp: {
        day: Math.round(dayTemp),
        min: Math.round(dayTemp - 5),
        max: Math.round(dayTemp + 3),
        night: Math.round(dayTemp - 8),
        eve: Math.round(dayTemp - 2),
        morn: Math.round(dayTemp - 4)
      },
      feels_like: {
        day: Math.round(dayTemp + 3),
        night: Math.round(dayTemp - 5),
        eve: Math.round(dayTemp + 1),
        morn: Math.round(dayTemp - 2)
      },
      pressure: 1013 + Math.floor(Math.random() * 10),
      humidity: 60 + Math.floor(Math.random() * 20),
      weather: [{
        id: condition === 'Clear' ? 800 : condition === 'Clouds' ? 801 : 500,
        main: condition,
        description: condition === 'Clear' ? 'clear sky' : condition === 'Clouds' ? 'few clouds' : 'light rain',
        icon: '01d'
      }],
      speed: 3.5 + Math.random() * 2,
      deg: 180 + Math.floor(Math.random() * 40),
      gust: 5 + Math.random() * 2,
      clouds: condition === 'Clear' ? 10 : condition === 'Clouds' ? 40 : 60,
      pop: condition === 'Rain' ? 0.6 : 0,
      rain: condition === 'Rain' ? 5 + Math.random() * 5 : undefined
    });
  }
  
  return forecast;
};

// Default mock data for Mumbai (for backward compatibility)
export const mockCurrentWeather = generateMockWeather('Mumbai', 19.0760, 72.8777);
export const mockHourlyForecast = generateMockHourlyForecast(19.0760, 72.8777, 32);
export const mockDailyForecast = generateMockDailyForecast(19.0760, 72.8777, 32);

// Mock air quality data
export const mockAirQuality = {
  aqi: 65,
  components: {
    co: 250,
    no: 5,
    no2: 25,
    o3: 45,
    so2: 12,
    pm2_5: 35,
    pm10: 55,
    nh3: 3
  }
};

// Helper function to simulate API delay
export const mockApiDelay = (ms = 500) => {
  return new Promise(resolve => setTimeout(resolve, ms));
};
