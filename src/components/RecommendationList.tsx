
import { ShowingRecommendation } from "@/types";
import { CalendarDays, Clock, CloudRain, Wind, Thermometer } from "lucide-react";

interface Props {
  recommendations: ShowingRecommendation[];
}

export default function RecommendationList({
  recommendations,
}: Props) {
  if (recommendations.length === 0) {
    return (
      <section className="rounded-2xl border bg-white p-6">
        <h2 className="text-lg font-bold">
          Showing Recommendations
        </h2>
        <p className="mt-3 text-sm text-slate-500">
          No complete future showing slots are available.
        </p>
      </section>
    );
  }

  return (
    <section className="rounded-2xl border bg-white p-6 shadow-sm">
      <div className="mb-6">
        <p className="text-sm font-medium text-amber-600">
          WEATHER-BASED PLANNING
        </p>
        <h2 className="mt-1 text-xl font-bold">
          Best Showing Times
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Ranked from best to worst based on weather.
        </p>
      </div>

      <div className="space-y-4">
        {recommendations.map((item, index) => (
          <div
            key={`${item.date}-${item.timeSlot}`}
            className="rounded-xl border p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <CalendarDays size={16} className="text-amber-600" />
                  <span className="font-semibold">
                    {new Date(
                      `${item.date}T12:00:00`
                    ).toLocaleDateString("en-CA", {
                      weekday: "long",
                      month: "short",
                      day: "numeric",
                      timeZone: "UTC",
                    })}
                  </span>
                </div>

                <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                  <Clock size={15} />
                  {item.timeSlot}
                </div>
              </div>

              <div className="text-right">
                <p className="text-2xl font-bold">
                  {item.score}/100
                </p>

                <span
                  className={`text-sm font-semibold ${
                    item.score >= 85
                      ? "text-green-600"
                      : item.score >= 70
                      ? "text-blue-600"
                      : item.score >= 50
                      ? "text-amber-600"
                      : "text-red-600"
                  }`}
                >
                  {item.rating}
                </span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 border-y py-4">
              <div>
                <Thermometer size={17} className="text-orange-500" />
                <p className="mt-1 text-sm font-semibold">
                  {item.averageTemperature}°C
                </p>
                <p className="text-xs text-slate-500">
                  Temperature
                </p>
              </div>

              <div>
                <CloudRain size={17} className="text-blue-500" />
                <p className="mt-1 text-sm font-semibold">
                  {item.averageRain}%
                </p>
                <p className="text-xs text-slate-500">
                  Rain chance
                </p>
              </div>

              <div>
                <Wind size={17} className="text-slate-500" />
                <p className="mt-1 text-sm font-semibold">
                  {item.averageWind} km/h
                </p>
                <p className="text-xs text-slate-500">
                  Wind speed
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm text-slate-600">
              <span className="font-semibold">
                {index === 0 ? "Top recommendation: " : "Why: "}
              </span>
              {item.reason}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
