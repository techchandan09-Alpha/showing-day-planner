
"use client";

import RecommendationList from "@/components/RecommendationList";
import ShowingForm from "@/components/ShowingForm";
import UpcomingShowings from "@/components/UpcomingShowings";
import { getRecommendations } from "@/lib/recommendations";

import { useEffect, useState } from "react";
import {
  CloudSun,
  CalendarDays,
  MapPin,
  Clock,
  Wind,
  Droplets,
  RefreshCw,
  Building2,
  Sparkles,
} from "lucide-react";

import { CITIES, DEFAULT_CITY } from "@/lib/cities";
import { WeatherResponse } from "@/types";
import {
  getWeatherDescription,
  getWeatherEmoji,
} from "@/lib/weather";

export default function Home() {
  const [selectedCity, setSelectedCity] = useState(
    DEFAULT_CITY.id
  );

  const [weather, setWeather] =
    useState<WeatherResponse | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const city = CITIES.find(
    (item) => item.id === selectedCity
  )!;

  const recommendations = weather
    ? getRecommendations(weather.hours)
    : [];

  async function fetchWeather() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `/api/weather?city=${selectedCity}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Unable to load weather."
        );
      }

      setWeather(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
      setWeather(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchWeather();
  }, [selectedCity]);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">

      {/* Navigation Header */}
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">

          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow-md shadow-blue-200">
              <Building2 size={23} />
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900">
                ShowingDay
              </h1>
              <p className="text-xs text-slate-500">
                Smart Property Showing Planner
              </p>
            </div>
          </div>

          <span className="hidden rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 sm:inline-flex">
            Realtor Dashboard
          </span>

        </div>
      </header>

      <div className="mx-auto max-w-7xl space-y-8 px-5 py-8 md:px-8 md:py-10">

        {/* Welcome Section */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 to-indigo-600 px-7 py-9 text-white shadow-xl shadow-blue-100 md:px-10 md:py-12">

          <div className="relative z-10 max-w-2xl">

            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide text-blue-50">
              <Sparkles size={15} />
              WEATHER-POWERED PROPERTY PLANNING
            </div>

            <h2 className="text-3xl font-bold leading-tight tracking-tight md:text-4xl">
              Plan smarter.
              <br />
              Schedule better showing days.
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-6 text-blue-100 md:text-base">
              Discover the best weather conditions,
              compare recommended time slots, and
              organize your property showings in one place.
            </p>

          </div>

          <CloudSun
            className="absolute -right-8 -bottom-10 text-white/10"
            size={230}
          />

        </section>

        {/* City Selector */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">

            <div>
              <div className="flex items-center gap-2">
                <MapPin className="text-blue-600" size={21} />
                <h3 className="text-lg font-bold text-slate-900">
                  Choose your location
                </h3>
              </div>

              <p className="mt-1 text-sm text-slate-500">
                Select a city to view its local weather forecast.
              </p>
            </div>

            <select
              value={selectedCity}
              onChange={(e) =>
                setSelectedCity(e.target.value)
              }
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-800 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100 md:w-80"
            >
              {CITIES.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>

          </div>

          <p className="mt-4 text-sm text-slate-500">
            <MapPin size={14} className="mr-1 inline text-blue-500" />
            Selected location:{" "}
            <span className="font-semibold text-slate-700">
              {city.name}, Ontario
            </span>
          </p>

        </section>

        {/* Overview Cards */}
        <section className="grid gap-5 md:grid-cols-3">

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <CloudSun size={25} />
            </div>

            <p className="text-sm font-medium text-slate-500">
              Weather forecast
            </p>

            <h3 className="mt-2 text-2xl font-bold text-slate-900">
              {weather ? "8 Days" : loading ? "Loading..." : "Unavailable"}
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Forecast for {city.name}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <CalendarDays size={25} />
            </div>

            <p className="text-sm font-medium text-slate-500">
              Showing recommendations
            </p>

            <h3 className="mt-2 text-2xl font-bold text-slate-900">
              {weather ? recommendations.length : "—"}
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Recommended time slots
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
              <Clock size={25} />
            </div>

            <p className="text-sm font-medium text-slate-500">
              Saved showings
            </p>

            <h3 className="mt-2 text-2xl font-bold text-slate-900">
              Manage
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              View your upcoming appointments below
            </p>
          </div>

        </section>

        {/* Weather Forecast */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

            <div>
              <div className="flex items-center gap-2">
                <CloudSun className="text-blue-600" size={23} />
                <h3 className="text-xl font-bold text-slate-900">
                  8-Day Weather Forecast
                </h3>
              </div>

              <p className="mt-2 text-sm text-slate-500">
                {city.name}, Ontario · Local time
              </p>
            </div>

            <button
              onClick={fetchWeather}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-blue-100 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <RefreshCw
                size={16}
                className={loading ? "animate-spin" : ""}
              />
              Refresh Forecast
            </button>

          </div>

          {/* Loading */}
          {loading && (
            <div className="py-16 text-center">
              <RefreshCw
                className="mx-auto animate-spin text-blue-600"
                size={34}
              />
              <p className="mt-4 text-sm font-medium text-slate-500">
                Loading weather forecast...
              </p>
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
              <p className="font-semibold text-red-700">
                Weather unavailable
              </p>

              <p className="mt-2 text-sm text-red-600">
                {error}
              </p>

              <button
                onClick={fetchWeather}
                className="mt-4 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                Try again
              </button>
            </div>
          )}

          {/* Empty */}
          {!loading && !error && weather?.days.length === 0 && (
            <p className="py-12 text-center text-slate-500">
              No weather information is available.
            </p>
          )}

          {/* Weather Cards */}
          {!loading && !error && weather && (
            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

              {weather.days.map((day, index) => (
                <div
                  key={day.date}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-5 transition hover:border-blue-200 hover:bg-blue-50/40 hover:shadow-md"
                >

                  <div className="flex items-center justify-between">
                    <p className="text-sm font-bold text-slate-900">
                      {index === 0
                        ? "Today"
                        : new Date(
                            `${day.date}T12:00:00`
                          ).toLocaleDateString("en-CA", {
                            weekday: "long",
                            timeZone: weather.timezone,
                          })}
                    </p>

                    {index === 0 && (
                      <span className="rounded-full bg-blue-100 px-2.5 py-1 text-xs font-semibold text-blue-700">
                        Today
                      </span>
                    )}
                  </div>

                  <p className="mt-1 text-xs text-slate-500">
                    {day.date}
                  </p>

                  <div className="my-5 flex items-center justify-between">
                    <span className="text-5xl">
                      {getWeatherEmoji(day.weatherCode)}
                    </span>

                    <div className="text-right">
                      <p className="text-3xl font-bold text-slate-900">
                        {day.maxTemperature}°
                      </p>

                      <p className="text-sm text-slate-400">
                        Low {day.minTemperature}°
                      </p>
                    </div>
                  </div>

                  <p className="text-sm font-semibold text-slate-700">
                    {getWeatherDescription(day.weatherCode)}
                  </p>

                  <div className="mt-5 space-y-3 border-t border-slate-200 pt-4 text-sm text-slate-600">

                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2">
                        <Droplets size={16} className="text-blue-500" />
                        Rain chance
                      </span>

                      <span className="font-semibold text-slate-800">
                        {day.precipitationProbability ?? "N/A"}%
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2">
                        <Wind size={16} className="text-indigo-500" />
                        Wind
                      </span>

                      <span className="font-semibold text-slate-800">
                        {day.windSpeed} km/h
                      </span>
                    </div>

                  </div>

                </div>
              ))}

            </div>
          )}

        </section>

        {/* Recommendations */}
        {weather && !loading && !error && (
          <RecommendationList
            recommendations={recommendations}
          />
        )}

        {/* Schedule a Property Showing */}
        <ShowingForm />

        {/* Upcoming Saved Showings */}
        <UpcomingShowings />

      </div>
    </main>
  );
}
