
"use client";

import { useState } from "react";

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
        throw new Error(result.error || "Could not save showing.");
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

  return (
    <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <h2 className="mb-2 text-xl font-bold text-gray-900">
        Schedule a Property Showing
      </h2>

      <p className="mb-5 text-sm text-gray-500">
        Enter the property and appointment details.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium">
            Property Address
          </label>
          <input
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="Enter property address"
            required
            className="w-full rounded-lg border border-gray-300 p-3"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">
            City
          </label>
          <input
            name="city"
            value={form.city}
            onChange={handleChange}
            placeholder="Enter city"
            required
            className="w-full rounded-lg border border-gray-300 p-3"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium">
              Showing Date
            </label>
            <input
              type="date"
              name="showing_date"
              value={form.showing_date}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-gray-300 p-3"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">
              Showing Time
            </label>
            <input
              type="time"
              name="showing_time"
              value={form.showing_time}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-gray-300 p-3"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">
            Agent Name
          </label>
          <input
            name="agent_name"
            value={form.agent_name}
            onChange={handleChange}
            placeholder="Enter agent name"
            required
            className="w-full rounded-lg border border-gray-300 p-3"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-slate-900 px-5 py-3 font-semibold text-white hover:bg-slate-700 disabled:opacity-50"
        >
          {loading ? "Saving..." : "Save Showing"}
        </button>

        {message && (
          <p className="text-sm font-medium" role="status">
            {message}
          </p>
        )}
      </form>
    </section>
  );
}
