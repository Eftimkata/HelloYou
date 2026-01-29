import { useEffect, useState } from 'react';

export default function Weather() {
    const [temperature, setTemperature] = useState<number | null>(null);
    const [weatherCode, setWeatherCode] = useState<number | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Default to London if geo fails
        const fetchWeather = async (lat: number, lon: number) => {
            try {
                const response = await fetch(
                    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code`
                );
                const data = await response.json();
                setTemperature(Math.round(data.current.temperature_2m));
                setWeatherCode(data.current.weather_code);
                setLoading(false);
            } catch (error) {
                console.error("Failed to fetch weather", error);
                setLoading(false);
            }
        };

        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    fetchWeather(position.coords.latitude, position.coords.longitude);
                },
                () => {
                    fetchWeather(51.5074, -0.1278); // London fallback
                }
            );
        } else {
            fetchWeather(51.5074, -0.1278);
        }
    }, []);

    const getWeatherIcon = (code: number | null) => {
        if (code === null) return '...';
        // WMO Weather interpretation codes (WW)
        // 0: Clear sky
        // 1, 2, 3: Mainly clear, partly cloudy, and overcast
        // 45, 48: Fog
        // 51-55, 61-65, 80-82: Rain
        // 71-77, 85-86: Snow
        // 95-99: Thunderstorm
        if (code === 0) return '☀️'; // Clear
        if (code >= 1 && code <= 3) return '☁️'; // Cloud
        if (code >= 51 && code <= 67) return '🌧️'; // Rain
        if (code >= 71 && code <= 77) return '❄️'; // Snow
        if (code >= 95) return '⛈️'; // Thunder
        return '🌥️'; // Default
    };

    if (loading) return <div className="text-white/50 text-sm">Loading weather...</div>;

    return (
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center gap-4 w-full sm:w-auto self-start">
            <span className="text-3xl">{getWeatherIcon(weatherCode)}</span>
            <div>
                <div className="text-2xl font-bold text-white">{temperature}°C</div>
                <div className="text-xs text-white/50 uppercase tracking-wider">Local Weather</div>
            </div>
        </div>
    );
}
