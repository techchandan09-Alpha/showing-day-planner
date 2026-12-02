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
    <main className="min-h-screen bg-[#F7F8FA] text-slate-900">

      {/* Header */}
      <header className="border-b bg-white px-6 py-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div>
            <h1 className="text-xl font-bold">
              ShowingDay
            </h1>
            <p className="text-xs text-slate-500">
              Smart Property Showing Planner
            </p>
          </div>

          <span className="rounded-full bg-amber-50 px-4 py-2 text-sm font-medium text-amber-700">
            Realtor Dashboard
          </span>
        </div>
      </header>

      <div className="mx-auto max-w-7xl space-y-8 px-6 py-8">

        {/* Welcome */}
        <section>
          <p className="text-sm text-slate-500">
            WEATHER-POWERED PROPERTY PLANNING
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            Plan better showing days.
          </h2>

          <p className="mt-2 text-slate-500">
            Find the best weather conditions for your
            next property showing.
          </p>
        </section>

        {/* City Selector */}
        <section className="rounded-2xl border bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2">
            <MapPin className="text-amber-600" size={20} />
            <h3 className="font-semibold">
              Select your city
            </h3>
          </div>

          <select
            value={selectedCity}
            onChange={(e) =>
              setSelectedCity(e.target.value)
            }
            className="mt-4 w-full rounded-xl border p-4 md:w-80"
          >
            {CITIES.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>

          <p className="mt-3 text-sm text-slate-500">
            Selected location: {city.name}, Ontario
          </p>
        </section>

        {/* Overview */}
        <section className="grid gap-4 md:grid-cols-3">

          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <CloudSun className="mb-4 text-amber-500" size={26} />
            <p className="text-sm text-slate-500">
              Weather forecast
            </p>
            <h3 className="mt-2 text-xl font-bold">
              {weather ? "8 Days" : "Loading..."}
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Forecast for {city.name}
            </p>
          </div>

          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <CalendarDays className="mb-4 text-amber-500" size={26} />
            <p className="text-sm text-slate-500">
              Showing recommendations
            </p>
            <h3 className="mt-2 text-xl font-bold">
              Coming soon
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Best days and time slots
            </p>
          </div>

          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <Clock className="mb-4 text-amber-500" size={26} />
            <p className="text-sm text-slate-500">
              Saved showings
            </p>
            <h3 className="mt-2 text-xl font-bold">
              Coming soon
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Upcoming appointments
            </p>
          </div>

        </section>

        {/* Forecast */}
        <section className="rounded-2xl border bg-white p-6 shadow-sm">

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold">
                8-Day Weather Forecast
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                {city.name}, Ontario · Local time
              </p>
            </div>

            <button
              onClick={fetchWeather}
              disabled={loading}
              className="flex items-center gap-2 rounded-lg border px-4 py-2 text-sm hover:bg-slate-50 disabled:opacity-50"
            >
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>

          {/* Loading */}
          {loading && (
            <div className="py-16 text-center">
              <RefreshCw
                className="mx-auto animate-spin text-amber-500"
                size={32}
              />
              <p className="mt-4 text-slate-500">
                Loading weather forecast...
              </p>
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-6 text-center">
              <p className="font-semibold text-red-700">
                Weather unavailable
              </p>
              <p className="mt-2 text-sm text-red-600">
                {error}
              </p>
              <button
                onClick={fetchWeather}
                className="mt-4 rounded-lg bg-red-600 px-5 py-2 text-white"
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
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

              {weather.days.map((day, index) => (
                <div
                  key={day.date}
                  className="rounded-xl border bg-slate-50 p-5"
                >
                  <p className="text-sm font-semibold">
                    {index === 0
                      ? "Today"
                      : new Date(
                          `${day.date}T12:00:00`
                        ).toLocaleDateString("en-CA", {
                          weekday: "long",
                          timeZone: weather.timezone,
                        })}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {day.date}
                  </p>

                  <div className="my-4 text-4xl">
                    {getWeatherEmoji(day.weatherCode)}
                  </div>

                  <p className="text-sm font-medium">
                    {getWeatherDescription(day.weatherCode)}
                  </p>

                  <div className="mt-4 flex justify-between">
                    <span className="text-2xl font-bold">
                      {day.maxTemperature}°
                    </span>
                    <span className="text-lg text-slate-400">
                      {day.minTemperature}°
                    </span>
                  </div>

                  <div className="mt-4 space-y-3 border-t pt-4 text-sm text-slate-600">

                    <div className="flex items-center gap-2">
                      <Droplets size={16} className="text-blue-500" />
                      Rain chance:{" "}
                      {day.precipitationProbability ?? "N/A"}%
                    </div>

                    <div className="flex items-center gap-2">
                      <Wind size={16} className="text-slate-500" />
                      Wind: {day.windSpeed} km/h
                    </div>

                  </div>
                </div>
              ))}

            </div>
          )}

        </section>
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
