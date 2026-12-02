
import { ShowingRecommendation } from "@/types";
import {
  CalendarDays,
  Clock,
  CloudRain,
  Wind,
  Thermometer,
  Trophy,
} from "lucide-react";

interface Props {
  recommendations: ShowingRecommendation[];
}

export default function RecommendationList({
  recommendations,
}: Props) {
  if (recommendations.length === 0) {
    return (
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <CalendarDays size={22} />
          </div>
          <h2 className="text-xl font-bold text-slate-900">
            Showing Recommendations
          </h2>
        </div>

        <p className="mt-4 text-sm text-slate-500">
          No complete future showing slots are available.
        </p>
      </section>
    );
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">

      {/* Section Header */}
      <div className="mb-7">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold tracking-wide text-blue-700">
          <Trophy size={14} />
          WEATHER-BASED PLANNING
        </div>

        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Best Showing Times
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Ranked from best to worst based on weather conditions.
        </p>
      </div>

      {/* Recommendation Cards */}
      <div className="space-y-5">
        {recommendations.map((item, index) => (
          <div
            key={`${item.date}-${item.timeSlot}`}
            className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-blue-200 hover:shadow-md md:p-6"
          >

            {/* Date and Score */}
            <div className="flex flex-wrap items-center justify-between gap-4">

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <CalendarDays size={17} className="text-blue-600" />

                  <span className="font-bold text-slate-900">
                    {new Date(
                      `${item.date}T12:00:00`
                    ).toLocaleDateString("en-CA", {
                      weekday: "long",
                      month: "short",
                      day: "numeric",
                      timeZone: "UTC",
                    })}
                  </span>

                  {index === 0 && (
                    <span className="rounded-full bg-blue-100 px-2.5 py-1 text-xs font-bold text-blue-700">
                      Best choice
                    </span>
                  )}
                </div>

                <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                  <Clock size={15} className="text-blue-500" />
                  {item.timeSlot}
                </div>
              </div>

              <div className="text-right">
                <p className="text-3xl font-bold tracking-tight text-slate-900">
                  {item.score}
                  <span className="text-base font-medium text-slate-400">
                    /100
                  </span>
                </p>

                <span
                  className={`text-sm font-bold ${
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

            {/* Score Progress Bar */}
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className={`h-full rounded-full transition-all ${
                  item.score >= 85
                    ? "bg-green-500"
                    : item.score >= 70
                    ? "bg-blue-500"
                    : item.score >= 50
                    ? "bg-amber-500"
                    : "bg-red-500"
                }`}
                style={{
                  width: `${Math.max(0, Math.min(100, item.score))}%`,
                }}
              />
            </div>

            {/* Weather Details */}
            <div className="mt-5 grid grid-cols-3 gap-3 border-y border-slate-100 py-5">

              <div>
                <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-orange-50 text-orange-500">
                  <Thermometer size={19} />
                </div>

                <p className="text-lg font-bold text-slate-900">
                  {item.averageTemperature}°C
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  Temperature
                </p>
              </div>

              <div>
                <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <CloudRain size={19} />
                </div>

                <p className="text-lg font-bold text-slate-900">
                  {item.averageRain}%
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  Rain chance
                </p>
              </div>

              <div>
                <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                  <Wind size={19} />
                </div>

                <p className="text-lg font-bold text-slate-900">
                  {item.averageWind} km/h
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  Wind speed
                </p>
              </div>

            </div>

            {/* Explanation */}
            <div className="mt-4 rounded-xl bg-slate-50 p-4">
              <p className="text-sm leading-6 text-slate-600">
                <span className="font-bold text-slate-900">
                  {index === 0
                    ? "Top recommendation: "
                    : "Why this ranking: "}
                </span>
                {item.reason}
              </p>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}
