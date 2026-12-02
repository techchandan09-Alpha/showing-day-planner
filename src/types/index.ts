
export interface WeatherDay {
  date: string;
  maxTemperature: number;
  minTemperature: number;
  precipitationProbability: number | null;
  windSpeed: number;
  weatherCode: number;
}

export interface WeatherHour {
  time: string;
  temperature: number;
  precipitationProbability: number | null;
  windSpeed: number;
  weatherCode: number;
}

export interface WeatherResponse {
  city: string;
  timezone: string;
  days: WeatherDay[];
  hours: WeatherHour[];
}

export interface Showing {
  id: string;
  propertyAddress: string;
  city: string;
  showingDate: string;
  timeSlot: string;
  agentName: string;
  createdAt: string;
}

export interface ShowingRecommendation {
  date: string;
  timeSlot: string;
  score: number;
  rating: string;
  reason: string;
  averageTemperature: number;
  averageRain: number;
  averageWind: number;
}
