
import { describe, expect, it } from "vitest";
import { getRecommendations } from "../src/lib/recommendations";
import { WeatherHour } from "../src/types";

describe("Showing recommendation engine", () => {
  it("ranks dry and comfortable weather highly", () => {
    const hours: WeatherHour[] = [
      {
        time: "2026-12-02T10:00",
        temperature: 20,
        precipitationProbability: 0,
        windSpeed: 5,
        weatherCode: 0,
      },
      {
        time: "2026-12-02T11:00",
        temperature: 21,
        precipitationProbability: 0,
        windSpeed: 5,
        weatherCode: 0,
      },
    ];

    const result = getRecommendations(hours);

    expect(result.length).toBe(1);
    expect(result[0].score).toBeGreaterThanOrEqual(85);
    expect(result[0].rating).toBe("Excellent");
  });

  it("ranks rainy weather lower", () => {
    const hours: WeatherHour[] = [
      {
        time: "2026-12-02T10:00",
        temperature: 15,
        precipitationProbability: 90,
        windSpeed: 35,
        weatherCode: 65,
      },
      {
        time: "2026-12-02T11:00",
        temperature: 15,
        precipitationProbability: 90,
        windSpeed: 35,
        weatherCode: 65,
      },
    ];

    const result = getRecommendations(hours);

    expect(result.length).toBe(1);
    expect(result[0].score).toBeLessThan(50);
    expect(result[0].rating).toBe("Poor");
  });

  it("does not score incomplete time slots", () => {
    const hours: WeatherHour[] = [
      {
        time: "2026-12-02T10:00",
        temperature: 20,
        precipitationProbability: 0,
        windSpeed: 5,
        weatherCode: 0,
      },
    ];

    expect(getRecommendations(hours)).toHaveLength(0);
  });

  it("sorts recommendations from best to worst", () => {
    const hours: WeatherHour[] = [
      {
        time: "2026-12-02T10:00",
        temperature: 20,
        precipitationProbability: 0,
        windSpeed: 5,
        weatherCode: 0,
      },
      {
        time: "2026-12-02T11:00",
        temperature: 20,
        precipitationProbability: 0,
        windSpeed: 5,
        weatherCode: 0,
      },
      {
        time: "2026-12-02T12:00",
        temperature: 15,
        precipitationProbability: 90,
        windSpeed: 35,
        weatherCode: 65,
      },
      {
        time: "2026-12-02T13:00",
        temperature: 15,
        precipitationProbability: 90,
        windSpeed: 35,
        weatherCode: 65,
      },
    ];

    const result = getRecommendations(hours);

    expect(result[0].score).toBeGreaterThan(
      result[1].score
    );
  });
});
