
"use client";

import { useEffect, useState } from "react";
import {
  CalendarDays,
  Clock,
  MapPin,
  User,
  CloudSun,
  CloudRain,
  Wind,
  AlertTriangle,
  CalendarCheck,
} from "lucide-react";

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
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">

      {/* Section Header */}
      <div className="mb-7 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
          <CalendarCheck size={24} />
        </div>

        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Upcoming Showings
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Your saved property appointments.
          </p>
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div className="py-10 text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />

          <p className="mt-4 text-sm text-slate-500">
            Loading your appointments...
          </p>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertTriangle size={18} />
          {error}
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && showings.length === 0 && (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-5 py-12 text-center">
          <CalendarDays
            size={36}
            className="mx-auto text-slate-400"
          />

          <p className="mt-4 font-semibold text-slate-700">
            No showings scheduled yet.
          </p>

          <p className="mt-2 text-sm text-slate-500">
            Your saved property appointments will appear here.
          </p>
        </div>
      )}

      {/* Showing Cards */}
      {!loading && !error && showings.length > 0 && (
        <div className="space-y-5">

          {showings.map((showing) => {
            const forecast = weatherData[showing.id];
            const forecastPending = !forecast;

            const hasWarning =
              forecast !== null &&
              forecast !== undefined &&
              (
                forecast.precipitationProbability >= 50 ||
                forecast.windSpeed >= 30 ||
                forecast.weatherCode >= 95
              );

            return (
              <div
                key={showing.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:border-blue-200 hover:shadow-md"
              >

                {/* Appointment Header */}
                <div className="border-b border-slate-100 bg-slate-50 px-5 py-4 md:px-6">

                  <div className="flex flex-wrap items-center justify-between gap-3">

                    <div className="flex items-center gap-2">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
                        <MapPin size={18} />
                      </div>

                      <div>
                        <h3 className="font-bold text-slate-900">
                          {showing.address}
                        </h3>

                        <p className="text-xs text-slate-500">
                          {showing.city}
                        </p>
                      </div>
                    </div>

                    {/* Weather Status Badge */}
                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                        forecastPending
                          ? "bg-slate-100 text-slate-600"
                          : hasWarning
                            ? "bg-amber-100 text-amber-800"
                            : "bg-green-100 text-green-700"
                      }`}
                    >
                      {forecastPending
                        ? "Forecast pending"
                        : hasWarning
                          ? "Weather warning"
                          : "Weather looks good"}
                    </span>

                  </div>

                </div>

                {/* Appointment Details */}
                <div className="grid gap-4 px-5 py-5 sm:grid-cols-3 md:px-6">

                  <div>
                    <p className="flex items-center gap-2 text-xs font-medium text-slate-500">
                      <CalendarDays size={15} className="text-blue-600" />
                      SHOWING DATE
                    </p>

                    <p className="mt-2 text-sm font-semibold text-slate-800">
                      {showing.showing_date}
                    </p>
                  </div>

                  <div>
                    <p className="flex items-center gap-2 text-xs font-medium text-slate-500">
                      <Clock size={15} className="text-blue-600" />
                      SHOWING TIME
                    </p>

                    <p className="mt-2 text-sm font-semibold text-slate-800">
                      {showing.showing_time}
                    </p>
                  </div>

                  <div>
                    <p className="flex items-center gap-2 text-xs font-medium text-slate-500">
                      <User size={15} className="text-blue-600" />
                      AGENT
                    </p>

                    <p className="mt-2 text-sm font-semibold text-slate-800">
                      {showing.agent_name}
                    </p>
                  </div>

                </div>

                {/* Weather Forecast */}
                <div className="px-5 pb-5 md:px-6">

                  {forecast ? (
                    <div className="rounded-xl border border-blue-100 bg-blue-50/60 p-4">

                      <div className="flex items-center gap-2">
                        <CloudSun size={19} className="text-blue-600" />

                        <h4 className="text-sm font-bold text-slate-800">
                          Showing Day Weather
                        </h4>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-4">

                        <span className="text-4xl">
                          {getWeatherEmoji(forecast.weatherCode)}
                        </span>

                        <div>
                          <p className="font-semibold text-slate-900">
                            {getWeatherDescription(forecast.weatherCode)}
                          </p>

                          <p className="mt-1 text-sm text-slate-500">
                            {forecast.minTemperature}°C – {forecast.maxTemperature}°C
                          </p>
                        </div>

                      </div>

                      <div className="mt-4 grid grid-cols-2 gap-3 border-t border-blue-100 pt-4 sm:grid-cols-3">

                        <div>
                          <div className="flex items-center gap-2 text-xs text-slate-500">
                            <CloudRain size={15} className="text-blue-600" />
                            Rain chance
                          </div>

                          <p className="mt-1 font-bold text-slate-800">
                            {forecast.precipitationProbability}%
                          </p>
                        </div>

                        <div>
                          <div className="flex items-center gap-2 text-xs text-slate-500">
                            <Wind size={15} className="text-indigo-600" />
                            Maximum wind
                          </div>

                          <p className="mt-1 font-bold text-slate-800">
                            {forecast.windSpeed} km/h
                          </p>
                        </div>

                      </div>

                      {/* Weather Warning */}
                      {hasWarning && (
                        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4">

                          <div className="flex items-center gap-2">
                            <AlertTriangle
                              size={18}
                              className="text-amber-600"
                            />

                            <p className="font-bold text-amber-800">
                              Weather Warning
                            </p>
                          </div>

                          <div className="mt-3 space-y-2 text-sm text-amber-800">

                            {forecast.precipitationProbability >= 50 && (
                              <p>
                                🌧️ High rain chance: {forecast.precipitationProbability}%
                              </p>
                            )}

                            {forecast.windSpeed >= 30 && (
                              <p>
                                💨 Strong wind: {forecast.windSpeed} km/h
                              </p>
                            )}

                            {forecast.weatherCode >= 95 && (
                              <p>
                                ⛈️ Thunderstorm expected.
                              </p>
                            )}

                            <p className="pt-1 font-medium">
                              Please check the weather before travelling.
                            </p>

                          </div>
                        </div>
                      )}

                    </div>
                  ) : (
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                      <p className="text-sm text-slate-500">
                        Forecast pending. Weather information will become available as the showing date gets closer.
                      </p>
                    </div>
                  )}

                </div>

              </div>
            );
          })}

        </div>
      )}

    </section>
  );
}
