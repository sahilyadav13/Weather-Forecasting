# Weather App - Advanced Weather Forecast Application

A beautiful, modern weather application built with React, featuring real-time weather data, animated weather conditions, and an intuitive UI.

## Features

- 🌤️ **Real-time Weather Data** - Get current weather and forecasts
- 🎨 **Animated Weather Conditions** - Beautiful animations for rain, snow, clouds, and more
- 📍 **Location Services** - GPS-based location detection
- 🔍 **City Search** - Search and select cities worldwide
- 📊 **Detailed Forecasts** - Hourly and 7-day forecasts
- 🗺️ **Interactive Weather Map** - Visualize weather on an interactive map
- 🌡️ **Weather Widgets** - Air quality, wind, sun/moon times, and more
- 🤖 **AI Insights** - Weather predictions and trend analysis
- 🎨 **Modern UI** - Glassmorphism design with smooth animations
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile

## Setup

### Quick Start (Mock Data - No API Key Required)

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

The app will run with **mock data** for Mumbai, India. No API key is required!

### Using Real API (Optional)

See [API_INTEGRATION.md](./API_INTEGRATION.md) for instructions on switching to real API data.

**Current Status:** App uses mock data by default. All features work without an API key.

## Project Structure

```
src/
├── components/
│   ├── Header/          # Search, location, settings
│   ├── Weather/         # Current weather, forecasts
│   ├── Widgets/         # Air quality, wind, etc.
│   ├── AI/              # AI insights and analysis
│   └── Common/          # Reusable components
├── hooks/               # Custom React hooks
├── layouts/             # Layout components
├── styles/              # CSS styles
└── utils/               # Utilities and API calls
```

## Technologies Used

- **React** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **React Leaflet** - Maps
- **Recharts** - Charts
- **Axios** - API calls
- **OpenWeatherMap API** - Weather data

## License

MIT

