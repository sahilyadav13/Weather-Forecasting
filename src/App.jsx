import React, { useState, useEffect } from 'react';
import { ErrorBoundary } from './components/Common/ErrorBoundary.jsx';
import { MainLayout } from './layouts/MainLayout.jsx';
import { SearchBar } from './components/Header/SearchBar.jsx';
import { LocationSelector } from './components/Header/LocationSelector.jsx';
import { QuickSettings } from './components/Header/QuickSettings.jsx';
import { NotificationBell } from './components/Header/NotificationBell.jsx';
import { CurrentWeather } from './components/Weather/CurrentWeather.jsx';
import { HourlyForecast } from './components/Weather/HourlyForecast.jsx';
import { DailyForecast } from './components/Weather/DailyForecast.jsx';
import { WeatherDetails } from './components/Weather/WeatherDetails.jsx';
import { WeatherMap } from './components/Weather/WeatherMap.jsx';
import { SunMoonWidget } from './components/Widgets/SunMoonWidget.jsx';
import { AirQuality } from './components/Widgets/AirQuality.jsx';
import { WindWidget } from './components/Widgets/WindWidget.jsx';
import { RadarView } from './components/Widgets/RadarView.jsx';
import { AIInsights } from './components/AI/AIInsights.jsx';
import { TrendAnalysis } from './components/AI/TrendAnalysis.jsx';
import { AccuracyMeter } from './components/AI/AccuracyMeter.jsx';
import { LoadingSpinner } from './components/Common/LoadingStates.jsx';
import { useWeatherData } from './hooks/useWeatherData.js';
// import { useGeolocation } from './hooks/useGeolocation.js'; // Uncomment when using real API
import { useLocalStorage } from './hooks/useLocalStorage.js';
import { UNITS, THEMES } from './utils/constants.js';
import './styles/globals.css';
import './styles/animations.css';
import './styles/responsive.css';
import './styles/themes.css';

function App() {
  // Using mock data, so location is not needed initially
  const [location, setLocation] = useState({ lat: 19.0760, lon: 72.8777, name: 'Mumbai' }); // Mumbai, India
  const [units, setUnits] = useLocalStorage('units', UNITS.METRIC);
  const [theme, setTheme] = useLocalStorage('theme', THEMES.DARK);
  const [alerts, setAlerts] = useState([]);
  // const geolocation = useGeolocation(); // Commented out for mock data mode
  const { currentWeather, hourlyForecast, dailyForecast, loading, error } = useWeatherData(
    location.lat,
    location.lon,
    location.name,
    units
  );

  // Location will be set by LocationSelector component via handleLocationSelect

  useEffect(() => {
    document.documentElement.className = theme;
  }, [theme]);

  const handleLocationSelect = (selectedLocation) => {
    if (selectedLocation.lat && selectedLocation.lon) {
      setLocation({ 
        lat: selectedLocation.lat, 
        lon: selectedLocation.lon,
        name: selectedLocation.name || 'Unknown City'
      });
    }
  };

  const handleVoiceSearch = () => {
    // Voice search implementation would go here
    console.log('Voice search clicked');
  };

  const isDay = () => {
    if (!currentWeather) return true;
    const now = new Date().getHours();
    const sunrise = new Date(currentWeather.sys?.sunrise * 1000).getHours();
    const sunset = new Date(currentWeather.sys?.sunset * 1000).getHours();
    return now >= sunrise && now < sunset;
  };

  if (loading && !currentWeather) {
    return (
      <ErrorBoundary>
        <MainLayout>
          <div className="flex items-center justify-center min-h-screen">
            <LoadingSpinner />
          </div>
        </MainLayout>
      </ErrorBoundary>
    );
  }

  if (error) {
    return (
      <ErrorBoundary>
        <MainLayout>
          <div className="flex items-center justify-center min-h-screen">
            <div className="bg-red-500/20 backdrop-blur-md rounded-2xl p-8 text-center">
              <p className="text-white text-xl mb-4">Error: {error}</p>
              <p className="text-white/60">Please check your API key and try again.</p>
            </div>
          </div>
        </MainLayout>
      </ErrorBoundary>
    );
  }

  return (
    <ErrorBoundary>
      <MainLayout>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="w-full md:flex-1">
              <SearchBar
                onLocationSelect={handleLocationSelect}
                onVoiceSearch={handleVoiceSearch}
              />
            </div>
            <div className="flex items-center gap-3">
              <LocationSelector onLocationSelect={handleLocationSelect} />
              <QuickSettings
                units={units}
                theme={theme}
                onUnitsChange={setUnits}
                onThemeChange={setTheme}
              />
              <NotificationBell alerts={alerts} />
            </div>
          </div>

          {/* Current Weather */}
          {currentWeather && (
            <CurrentWeather
              weather={currentWeather}
              units={units}
              isDay={isDay()}
            />
          )}

          {/* Forecasts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {hourlyForecast && hourlyForecast.length > 0 && (
              <HourlyForecast forecast={hourlyForecast} units={units} />
            )}
            {dailyForecast && dailyForecast.length > 0 && (
              <DailyForecast forecast={dailyForecast} units={units} />
            )}
          </div>

          {/* Weather Details & Widgets */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentWeather && (
              <WeatherDetails weather={currentWeather} units={units} />
            )}
            {currentWeather && (
              <SunMoonWidget
                sunrise={currentWeather.sys?.sunrise}
                sunset={currentWeather.sys?.sunset}
              />
            )}
            {currentWeather?.wind && (
              <WindWidget
                speed={currentWeather.wind?.speed}
                deg={currentWeather.wind?.deg}
                gust={currentWeather.wind?.gust}
                units={units}
              />
            )}
            <AirQuality />
            <RadarView hourlyForecast={hourlyForecast} />
            <AccuracyMeter accuracy={85} />
            <AIInsights insights={[]} />
          </div>

          {/* Map */}
          {location.lat && location.lon && currentWeather && (
            <WeatherMap 
              lat={location.lat} 
              lon={location.lon} 
              weather={currentWeather}
              airQuality={{ aqi: 65, components: {} }}
            />
          )}
        </div>
      </MainLayout>
    </ErrorBoundary>
  );
}

export default App;

