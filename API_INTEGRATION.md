# API Integration Guide

## Current Status
The app is currently using **mock data** for Indian weather (Mumbai). No API key is required to run the app.

## Switching to Real API

### Step 1: Get API Key
1. Sign up at [OpenWeatherMap](https://openweathermap.org/api)
2. Get your free API key from the dashboard
3. Create a `.env` file in the root directory:
   ```
   VITE_WEATHER_API_KEY=your_api_key_here
   ```

### Step 2: Enable API in Code

#### In `src/hooks/useWeatherData.js`:
Change line 6:
```javascript
const USE_MOCK_DATA = false; // Change from true to false
```

Uncomment the API import on line 2:
```javascript
import { getCurrentWeather, getForecast, getOneCall } from '../utils/api.js';
```

Uncomment the real API code block (lines 45-80).

#### In `src/components/Header/SearchBar.jsx`:
Uncomment line 3:
```javascript
import { searchCities } from '../../utils/api.js';
```

Uncomment the real API code in `performSearch` function (lines 64-68) and remove the mock search code.

#### In `src/components/Header/LocationSelector.jsx`:
Uncomment the geolocation hook:
```javascript
const { location, loading, error } = useGeolocation();
```

Uncomment the useEffect that sets location (lines 10-15).

### Step 3: Restart Dev Server
```bash
npm run dev
```

## Mock Data Location
Mock data is defined in `src/utils/mockData.js`:
- `mockCurrentWeather` - Current weather for Mumbai
- `mockHourlyForecast` - 48-hour forecast
- `mockDailyForecast` - 7-day forecast
- `mockAirQuality` - Air quality data
- `mockIndianCities` - List of Indian cities for search

## Testing with Mock Data
The app works perfectly with mock data. You can:
- View weather animations
- Test all UI components
- See hourly and daily forecasts
- Test search with Indian cities
- View all widgets and features

No API calls are made when `USE_MOCK_DATA = true`.

