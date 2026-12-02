
import { NextRequest, NextResponse } from "next/server";
import { CITIES } from "@/lib/cities";
import { supabase } from "@/lib/supabase";

export async function GET(request: NextRequest) {
  try {
    const cityId = request.nextUrl.searchParams.get("city");

    if (!cityId) {
      return NextResponse.json(
        { error: "Please select a city." },
        { status: 400 }
      );
    }

    const city = CITIES.find(
  (item) =>
    item.id.toLowerCase() === cityId.toLowerCase() ||
    item.name.toLowerCase() === cityId.toLowerCase()
);
    if (!city) {
      return NextResponse.json(
        { error: "Invalid city selected." },
        { status: 400 }
      );
    }

    // Check whether fresh weather data exists in Supabase.
const { data: cachedWeather, error: cacheError } = await supabase
  .from("weather_cache")
  .select("forecast, fetched_at")
  .eq("city", city.id)
  .maybeSingle();

// Reuse cached weather if it is less than one hour old.
if (!cacheError && cachedWeather) {
  const cacheAge =
    Date.now() - new Date(cachedWeather.fetched_at).getTime();

  const oneHour = 60 * 60 * 1000;

  if (cacheAge < oneHour) {
    return NextResponse.json(cachedWeather.forecast);
  }
}

    const params = new URLSearchParams({
      latitude: String(city.latitude),
      longitude: String(city.longitude),

      daily: [
        "weather_code",
        "temperature_2m_max",
        "temperature_2m_min",
        "precipitation_probability_max",
        "wind_speed_10m_max",
      ].join(","),

      hourly: [
        "temperature_2m",
        "precipitation_probability",
        "wind_speed_10m",
        "weather_code",
      ].join(","),

      timezone: city.timezone,
      forecast_days: "8",
      temperature_unit: "celsius",
      wind_speed_unit: "kmh",
    });

    const apiUrl =
      `https://api.open-meteo.com/v1/forecast?${params}`;

    const response = await fetch(apiUrl, {
      signal: AbortSignal.timeout(10000),
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Weather provider returned an error.");
    }

    const data = await response.json();

    if (!data.daily || !data.hourly) {
      throw new Error("Weather data is unavailable.");
    }

    const days = data.daily.time.map(
      (date: string, index: number) => ({
        date,
        maxTemperature: data.daily.temperature_2m_max[index],
        minTemperature: data.daily.temperature_2m_min[index],
        precipitationProbability:
          data.daily.precipitation_probability_max[index],
        windSpeed: data.daily.wind_speed_10m_max[index],
        weatherCode: data.daily.weather_code[index],
      })
    );

    const hours = data.hourly.time.map(
      (time: string, index: number) => ({
        time,
        temperature: data.hourly.temperature_2m[index],
        precipitationProbability:
          data.hourly.precipitation_probability[index],
        windSpeed: data.hourly.wind_speed_10m[index],
        weatherCode: data.hourly.weather_code[index],
      })
    );

    const forecastResult = {
  city: city.name,
  timezone: city.timezone,
  days,
  hours,
};

// Save the latest forecast in Supabase.
const { error: saveError } = await supabase
  .from("weather_cache")
  .upsert(
    {
      city: city.id,
      forecast: forecastResult,
      fetched_at: new Date().toISOString(),
    },
    { onConflict: "city" }
  );

if (saveError) {
  console.error("Weather cache save error:", saveError);
}

return NextResponse.json(forecastResult);

  } catch (error) {
    console.error("Weather API error:", error);

    return NextResponse.json(
      {
        error: "Unable to load weather information. Please try again.",
      },
      { status: 503 }
    );
  }
}
