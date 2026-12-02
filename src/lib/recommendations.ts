
import {
  WeatherHour,
  ShowingRecommendation,
} from "@/types";

const TIME_SLOTS = [
  { label: "10 AM – 12 PM", start: 10, end: 12 },
  { label: "12 PM – 2 PM", start: 12, end: 14 },
  { label: "2 PM – 4 PM", start: 14, end: 16 },
  { label: "4 PM – 6 PM", start: 16, end: 18 },
];

// Calculate score for rain
function getRainScore(rain: number): number {
  if (rain <= 10) return 100;
  if (rain <= 25) return 80;
  if (rain <= 40) return 60;
  if (rain <= 60) return 35;
  return 10;
}

// Calculate score for temperature
function getTemperatureScore(temp: number): number {
  if (temp >= 15 && temp <= 24) return 100;
  if (temp >= 10 && temp < 15) return 85;
  if (temp > 24 && temp <= 28) return 80;
  if (temp >= 5 && temp < 10) return 60;
  if (temp > 28 && temp <= 32) return 50;
  return 25;
}

// Calculate score for wind
function getWindScore(wind: number): number {
  if (wind <= 10) return 100;
  if (wind <= 20) return 80;
  if (wind <= 30) return 55;
  return 25;
}

// Calculate score for weather conditions
function getConditionScore(code: number): number {
  if (code === 0) return 100;
  if (code === 1 || code === 2) return 95;
  if (code === 3) return 80;
  if (code === 45 || code === 48) return 50;
  if (code >= 51 && code <= 67) return 25;
  if (code >= 71 && code <= 86) return 20;
  if (code >= 95) return 5;

  return 60;
}

function getRating(score: number): string {
  if (score >= 85) return "Excellent";
  if (score >= 70) return "Good";
  if (score >= 50) return "Fair";
  return "Poor";
}

function getReason(
  rain: number,
  temp: number,
  wind: number,
  code: number
): string {
  const reasons: string[] = [];

  if (rain <= 10) reasons.push("very low rain chance");
  else if (rain > 50) reasons.push("high rain probability");
  else reasons.push("some chance of rain");

  if (temp >= 15 && temp <= 24) {
    reasons.push("comfortable temperature");
  } else if (temp < 5) {
    reasons.push("very cold conditions");
  } else if (temp > 28) {
    reasons.push("warm conditions");
  } else {
    reasons.push(`${Math.round(temp)}°C`);
  }

  if (wind <= 10) reasons.push("light wind");
  else if (wind > 30) reasons.push("strong wind");

  if (code >= 95) reasons.push("thunderstorm risk");
  else if (code >= 71 && code <= 86) reasons.push("snow conditions");

  return reasons.join(", ") + ".";
}

export function getRecommendations(
  hours: WeatherHour[]
): ShowingRecommendation[] {
  const recommendations: ShowingRecommendation[] = [];

  const dates = [...new Set(
    hours.map((hour) => hour.time.slice(0, 10))
  )];

  for (const date of dates) {
    for (const slot of TIME_SLOTS) {
      const slotHours = hours.filter((hour) => {
        const hourNumber = Number(hour.time.slice(11, 13));

        return (
          hour.time.startsWith(date) &&
          hourNumber >= slot.start &&
          hourNumber < slot.end
        );
      });

      // We need both hours to calculate a two-hour slot.
      if (slotHours.length !== 2) continue;

      // Do not calculate a score with missing weather data.
      if (slotHours.some((hour) =>
        hour.temperature == null ||
        hour.precipitationProbability == null ||
        hour.windSpeed == null ||
        hour.weatherCode == null
      )) continue;

      const avg = (values: number[]) =>
        values.reduce((sum, value) => sum + value, 0) /
        values.length;

      const temperature = avg(
        slotHours.map((hour) => hour.temperature)
      );

      const rain = avg(
        slotHours.map((hour) =>
          hour.precipitationProbability!
        )
      );

      const wind = avg(
        slotHours.map((hour) => hour.windSpeed)
      );

      const condition = Math.min(
        ...slotHours.map((hour) =>
          getConditionScore(hour.weatherCode)
        )
      );

      const score = Math.round(
        getRainScore(rain) * 0.4 +
        getTemperatureScore(temperature) * 0.3 +
        getWindScore(wind) * 0.2 +
        condition * 0.1
      );

      recommendations.push({
        date,
        timeSlot: slot.label,
        score,
        rating: getRating(score),
        reason: getReason(
          rain,
          temperature,
          wind,
          slotHours[0].weatherCode
        ),
        averageTemperature: Math.round(temperature * 10) / 10,
        averageRain: Math.round(rain),
        averageWind: Math.round(wind),
      });
    }
  }

  return recommendations.sort((a, b) => b.score - a.score);
}
