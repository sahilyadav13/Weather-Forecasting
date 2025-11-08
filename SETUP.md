# Setup Instructions

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Get Your API Key**
   - Go to [OpenWeatherMap](https://openweathermap.org/api)
   - Sign up for a free account
   - Get your API key from the dashboard

3. **Configure Environment**
   - Create a `.env` file in the root directory
   - Add your API key:
     ```
     VITE_WEATHER_API_KEY=your_actual_api_key_here
     ```

4. **Run the Application**
   ```bash
   npm run dev
   ```

5. **Open in Browser**
   - The app will open at `http://localhost:3000`
   - Allow location access when prompted, or search for a city

## Features

- ✅ Real-time weather data
- ✅ Animated weather conditions (rain, snow, clouds, etc.)
- ✅ City search with autocomplete
- ✅ GPS location detection
- ✅ Hourly and 7-day forecasts
- ✅ Interactive weather map
- ✅ Weather widgets (air quality, wind, sun/moon)
- ✅ Beautiful UI with glassmorphism design
- ✅ Responsive design for all devices

## Troubleshooting

### API Key Issues
- Make sure your API key is correctly set in the `.env` file
- The free tier has rate limits (60 calls/minute)
- Some features may require a paid plan

### Location Issues
- Allow browser location access
- If denied, the app defaults to New York
- You can always search for your city manually

### Build Issues
- Make sure Node.js version 16+ is installed
- Delete `node_modules` and reinstall if needed
- Check that all dependencies are installed

## Notes

- The app uses the OpenWeatherMap free tier API
- Some advanced features (like One Call API 3.0) may require a paid subscription
- The map requires an internet connection to load tiles

