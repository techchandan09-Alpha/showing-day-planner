
"use client";

import { useState } from "react";
import {
  Building2,
  MapPin,
  CalendarDays,
  Clock,
  User,
  Save,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

export default function ShowingForm() {
  const [form, setForm] = useState({
    address: "",
    city: "Toronto",
    showing_date: "",
    showing_time: "",
    agent_name: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/showings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Could not save showing."
        );
      }

      setMessage("Showing saved successfully!");
      window.dispatchEvent(new Event("showings-updated"));

      setForm({
        address: "",
        city: "Toronto",
        showing_date: "",
        showing_time: "",
        agent_name: "",
      });
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100";

  const labelClass =
    "mb-2 block text-sm font-semibold text-slate-700";

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

      {/* Form Header */}
      <div className="border-b border-slate-100 bg-gradient-to-r from-blue-50 to-white px-6 py-6 md:px-8">

        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white shadow-md shadow-blue-100">
            <Building2 size={24} />
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Schedule a Property Showing
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Create and save a new property appointment.
            </p>
          </div>
        </div>

      </div>

      {/* Form Body */}
      <div className="p-6 md:p-8">

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Property Address */}
          <div>
            <label className={labelClass}>
              <MapPin size={15} className="mr-2 inline text-blue-600" />
              Property Address
            </label>

            <input
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="Enter property address"
              required
              className={inputClass}
            />
          </div>

          {/* City */}
          <div>
            <label className={labelClass}>
              <MapPin size={15} className="mr-2 inline text-blue-600" />
              City
            </label>

            <input
              name="city"
              value={form.city}
              onChange={handleChange}
              placeholder="Enter city"
              required
              className={inputClass}
            />
          </div>

          {/* Date and Time */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

            <div>
              <label className={labelClass}>
                <CalendarDays size={15} className="mr-2 inline text-blue-600" />
                Showing Date
              </label>

              <input
                type="date"
                name="showing_date"
                value={form.showing_date}
                onChange={handleChange}
                required
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>
                <Clock size={15} className="mr-2 inline text-blue-600" />
                Showing Time
              </label>

              <input
                type="time"
                name="showing_time"
                value={form.showing_time}
                onChange={handleChange}
                required
                className={inputClass}
              />
            </div>

          </div>

          {/* Agent Name */}
          <div>
            <label className={labelClass}>
              <User size={15} className="mr-2 inline text-blue-600" />
              Agent Name
            </label>

            <input
              name="agent_name"
              value={form.agent_name}
              onChange={handleChange}
              placeholder="Enter agent name"
              required
              className={inputClass}
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 font-semibold text-white shadow-md shadow-blue-100 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Save size={18} />
            {loading ? "Saving Showing..." : "Save Property Showing"}
          </button>

          {/* Success / Error Message */}
          {message && (
            <div
              role="status"
              className={`flex items-center gap-2 rounded-xl border p-4 text-sm font-medium ${
                message === "Showing saved successfully!"
                  ? "border-green-200 bg-green-50 text-green-700"
                  : "border-red-200 bg-red-50 text-red-700"
              }`}
            >
              {message === "Showing saved successfully!" ? (
                <CheckCircle2 size={18} />
              ) : (
                <AlertCircle size={18} />
              )}

              {message}
            </div>
          )}

        </form>

      </div>
    </section>
  );
}
