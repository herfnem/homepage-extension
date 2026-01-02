import { useEffect, useState } from 'react';
import { Cloud, CloudRain, CloudSnow, Sun, CloudLightning, Wind, Thermometer } from 'lucide-react';

interface WeatherData {
  temperature: number;
  weatherCode: number;
}

export function Weather() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const res = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code`
          );
          const data = await res.json();
          setWeather({
            temperature: data.current.temperature_2m,
            weatherCode: data.current.weather_code,
          });
        } catch (e) {
          setError('Failed to fetch weather');
        } finally {
          setLoading(false);
        }
      },
      () => {
        setError('Location access denied');
        setLoading(false);
      }
    );
  }, []);

  const getWeatherIcon = (code: number) => {
    if (code <= 1) return <Sun className="w-8 h-8 text-yellow-300" />;
    if (code <= 3) return <Cloud className="w-8 h-8 text-gray-400" />;
    if (code <= 48) return <Wind className="w-8 h-8 text-gray-400" />;
    if (code <= 67) return <CloudRain className="w-8 h-8 text-blue-400" />;
    if (code <= 77) return <CloudSnow className="w-8 h-8 text-white" />;
    if (code <= 82) return <CloudRain className="w-8 h-8 text-blue-500" />;
    if (code <= 99) return <CloudLightning className="w-8 h-8 text-yellow-500" />;
    return <Sun className="w-8 h-8" />;
  };

  const getWeatherLabel = (code: number) => {
     if (code <= 1) return "Clear";
     if (code <= 3) return "Cloudy";
     if (code <= 48) return "Foggy";
     if (code <= 67) return "Rain";
     if (code <= 77) return "Snow";
     if (code <= 82) return "Heavy Rain";
     if (code <= 99) return "Thunderstorm";
     return "Clear";
  };

  if (loading) return <div className="text-muted-foreground text-sm animate-pulse">Loading weather...</div>;
  if (error) return null; // Hide on error for minimalism

  return (
    <div className="flex items-center gap-4 bg-secondary/50 p-4 rounded-2xl backdrop-blur-sm border border-white/5 transition-all hover:bg-secondary">
      {weather && getWeatherIcon(weather.weatherCode)}
      <div className="flex flex-col">
        <span className="text-2xl font-bold text-foreground">
          {Math.round(weather!.temperature)}°C
        </span>
        <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
          {getWeatherLabel(weather!.weatherCode)}
        </span>
      </div>
    </div>
  );
}
