
"use client";

import { useEffect, useState } from "react";
import { CalendarDays, Clock, MapPin } from "lucide-react";
import {
  getWeatherDescription,
  getWeatherEmoji,
} from "@/lib/weather";

type Showing = {
  id: string;
  address: string;
  city: string;
  showing_date: string;
  showing_time: string;
  agent_name: string;
};

type WeatherDay = {
  date: string;
  maxTemperature: number;
  minTemperature: number;
  precipitationProbability: number;
  windSpeed: number;
  weatherCode: number;
};

export default function UpcomingShowings() {
  const [showings, setShowings] = useState<Showing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [weatherData, setWeatherData] = useState<
    Record<string, WeatherDay | null>
  >({});

  async function fetchShowingWeather(city: string) {
    try {
      const response = await fetch(
        `/api/weather?city=${encodeURIComponent(city)}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error("Unable to load showing weather.");
      }

      const weatherMap: Record<string, WeatherDay> = {};

      data.days.forEach((day: WeatherDay) => {
        weatherMap[day.date] = day;
      });

      return weatherMap;
    } catch (err) {
      console.error("Showing weather error:", err);
      return {};
    }
  }

  useEffect(() => {
    async function fetchShowings() {
      try {
        setLoading(true);

        const response = await fetch("/api/showings");
        const result = await response.json();

        if (!response.ok) {
          throw new Error(
            result.error || "Unable to load showings."
          );
        }

        const savedShowings: Showing[] = result.showings || [];

        setShowings(savedShowings);
        setError("");

        const uniqueCities = [
          ...new Set(savedShowings.map((showing) => showing.city)),
        ];

        const weatherResults = await Promise.all(
          uniqueCities.map(async (city) => ({
            city,
            weather: await fetchShowingWeather(city),
          }))
        );

        const updatedWeather: Record<string, WeatherDay | null> = {};

        savedShowings.forEach((showing) => {
          const cityWeather = weatherResults.find(
            (item) =>
              item.city.toLowerCase() === showing.city.toLowerCase()
          );

          updatedWeather[showing.id] =
            cityWeather?.weather[showing.showing_date] || null;
        });

        setWeatherData(updatedWeather);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchShowings();

    window.addEventListener("showings-updated", fetchShowings);

    return () => {
      window.removeEventListener("showings-updated", fetchShowings);
    };
  }, []);

  return (
    <section className="rounded-2xl border bg-white p-6 shadow-sm">
      <h2 className="text-xl font-bold">
        Upcoming Showings
      </h2>

      <p className="mb-6 mt-2 text-sm text-slate-500">
        Your saved property appointments.
      </p>

      {loading && (
        <p className="py-6 text-center text-slate-500">
          Loading showings...
        </p>
      )}

      {error && (
        <p className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
          {error}
        </p>
      )}

      {!loading && !error && showings.length === 0 && (
        <p className="py-8 text-center text-slate-500">
          No showings scheduled yet.
        </p>
      )}

      {!loading && !error && showings.length > 0 && (
        <div className="space-y-4">
          {showings.map((showing) => {
            const forecast = weatherData[showing.id];

            return (
              <div
                key={showing.id}
                className="rounded-xl border bg-slate-50 p-5"
              >
                <h3 className="font-semibold text-slate-900">
                  {showing.address}
                </h3>

                <div className="mt-3 space-y-2 text-sm text-slate-600">
                  <p className="flex items-center gap-2">
                    <MapPin size={16} />
                    {showing.city}
                  </p>

                  <p className="flex items-center gap-2">
                    <CalendarDays size={16} />
                    {showing.showing_date}
                  </p>

                  <p className="flex items-center gap-2">
                    <Clock size={16} />
                    {showing.showing_time}
                  </p>

                  <p>Agent: {showing.agent_name}</p>
                </div>

                {forecast ? (
                  <div className="mt-3 rounded-lg bg-blue-50 p-3 text-sm">
                    <p className="font-semibold text-gray-800">
                      {getWeatherEmoji(forecast.weatherCode)}{" "}
                      {getWeatherDescription(forecast.weatherCode)}
                    </p>

                    <p className="mt-1 text-gray-600">
                      Temperature: {forecast.minTemperature}°C –
                      {forecast.maxTemperature}°C
                    </p>

                    <p className="text-gray-600">
                      Rain chance: {forecast.precipitationProbability}%
                    </p>

                    <p className="text-gray-600">
  Maximum wind: {forecast.windSpeed} km/h
</p>

{(
  forecast.precipitationProbability >= 50 ||
  forecast.windSpeed >= 30 ||
  forecast.weatherCode >= 95
) && (
  <div className="mt-3 rounded-lg border border-amber-300 bg-amber-50 p-3">
    <p className="font-bold text-amber-800">
      ⚠️ Weather Warning
    </p>

    <div className="mt-2 space-y-1 text-sm text-amber-700">

  {forecast.precipitationProbability >= 50 && (
    <p>🌧️ High rain chance: {forecast.precipitationProbability}%</p>
  )}

  {forecast.windSpeed >= 30 && (
    <p>💨 Strong wind: {forecast.windSpeed} km/h</p>
  )}

  {forecast.weatherCode >= 95 && (
    <p>⛈️ Thunderstorm expected.</p>
  )}

  <p className="mt-2 font-medium">
    Please check the weather before travelling.
  </p>

</div>
  </div>
)}
                  </div>
                ) : (
                  <p className="mt-3 text-sm text-gray-500">
                    Weather forecast not available yet for this date.
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
