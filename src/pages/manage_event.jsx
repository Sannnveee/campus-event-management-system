import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import { use_events } from "../context/event_context";

const empty_form = {
  title: "",
  category: "Technology",
  date: "",
  time: "",
  venue: "",
  description: "",
  capacity: 100,
  organizer: "",
};

export function manage_event() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { events, registrations, add_event, update_event } = use_events();

  const existing = events.find((event) => event.id === id);

  const [form, set_form] = useState(() =>
    existing ? { ...existing } : empty_form,
  );

  const [error, set_error] = useState("");

  if (id && !existing) {
    return (
      <div className="grid min-h-screen place-items-center bg-ivory">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-ink">Event not found</h2>
          <Link to="/admin" className="mt-4 inline-block text-coral-500">
            Back to admin
          </Link>
        </div>
      </div>
    );
  }

  function change(e) {
    set_form({
      ...form,
      [e.target.name]: e.target.value,
    });

    set_error("");
  }

  function submit(e) {
    e.preventDefault();

    if (new Date(`${form.date}T23:59:59`) < new Date()) {
      return set_error("Please choose a future event date.");
    }

    if (Number(form.capacity) < 1) {
      return set_error("Capacity must be at least 1.");
    }

    const registered_count = registrations.filter(
      (item) => item.event_id === id,
    ).length;

    if (id && Number(form.capacity) < registered_count) {
      return set_error(
        `Capacity cannot be lower than the ${registered_count} existing registrations.`,
      );
    }

    const clean = {
      ...form,
      title: form.title.trim(),
      venue: form.venue.trim(),
      organizer: form.organizer.trim(),
      description: form.description.trim(),
      capacity: Number(form.capacity),
    };

    if (id) {
      update_event(id, clean);
    } else {
      add_event(clean);
    }

    navigate("/admin");
  }

  return (
    <section className="min-h-screen bg-ivory px-5 py-12">
      <div className="mx-auto max-w-3xl">
        <Link
          to="/admin"
          className="mb-7 inline-block text-sm font-semibold text-blue-500 hover:text-coral-500"
        >
          ← Back to admin dashboard
        </Link>

        <div className="overflow-hidden rounded-3xl border border-peach-200 bg-white shadow-lg shadow-peach-100">
          <div className="bg-gradient-to-r from-peach-100 via-coral-100 to-blue-100 p-8 md:p-10">
            <span className="text-xs font-bold tracking-widest text-coral-600">
              EVENT MANAGEMENT
            </span>

            <h1 className="mt-3 font-display text-3xl font-extrabold text-ink">
              {id ? "Edit event" : "Create an event"}
            </h1>

            <p className="mt-3 text-sm text-blue-500">
              {id
                ? "Update your event information."
                : "Add a new event to your campus community."}
            </p>
          </div>

          <form onSubmit={submit} className="grid gap-5 p-7 md:p-10">
            <label className="grid gap-2 text-sm font-semibold text-ink">
              Event title
              <input
                name="title"
                required
                value={form.title}
                onChange={change}
                placeholder="Enter event name"
                className="rounded-xl border border-peach-200 bg-peach-50 px-4 py-3 outline-none focus:border-coral-400"
              />
            </label>

            <div className="grid gap-5 md:grid-cols-2">
              <label className="grid gap-2 text-sm font-semibold text-ink">
                Category
                <select
                  name="category"
                  value={form.category}
                  onChange={change}
                  className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 outline-none"
                >
                  <option>Technology</option>
                  <option>Cultural</option>
                  <option>Workshop</option>
                  <option>Sports</option>
                  <option>Academic</option>
                  <option>Other</option>
                </select>
              </label>

              <label className="grid gap-2 text-sm font-semibold text-ink">
                Event date
                <input
                  name="date"
                  type="date"
                  required
                  min={new Date().toISOString().slice(0, 10)}
                  value={form.date}
                  onChange={change}
                  className="rounded-xl border border-peach-200 bg-peach-50 px-4 py-3 outline-none focus:border-coral-400"
                />
              </label>

              <label className="grid gap-2 text-sm font-semibold text-ink">
                Time
                <input
                  name="time"
                  required
                  value={form.time}
                  onChange={change}
                  placeholder="e.g. 10:00 AM"
                  className="rounded-xl border border-peach-200 bg-peach-50 px-4 py-3 outline-none focus:border-coral-400"
                />
              </label>

              <label className="grid gap-2 text-sm font-semibold text-ink">
                Venue
                <input
                  name="venue"
                  required
                  value={form.venue}
                  onChange={change}
                  placeholder="Event location"
                  className="rounded-xl border border-peach-200 bg-peach-50 px-4 py-3 outline-none focus:border-coral-400"
                />
              </label>

              <label className="grid gap-2 text-sm font-semibold text-ink">
                Organizer
                <input
                  name="organizer"
                  required
                  value={form.organizer}
                  onChange={change}
                  placeholder="Department or club"
                  className="rounded-xl border border-peach-200 bg-peach-50 px-4 py-3 outline-none focus:border-coral-400"
                />
              </label>

              <label className="grid gap-2 text-sm font-semibold text-ink">
                Seat capacity
                <input
                  name="capacity"
                  type="number"
                  min="1"
                  required
                  value={form.capacity}
                  onChange={change}
                  className="rounded-xl border border-peach-200 bg-peach-50 px-4 py-3 outline-none focus:border-coral-400"
                />
              </label>
            </div>

            <label className="grid gap-2 text-sm font-semibold text-ink">
              Event description
              <textarea
                name="description"
                required
                rows="5"
                value={form.description}
                onChange={change}
                placeholder="Describe your event..."
                className="resize-y rounded-xl border border-peach-200 bg-peach-50 px-4 py-3 outline-none focus:border-coral-400"
              />
            </label>

            {error && (
              <p className="rounded-xl bg-coral-50 p-4 text-sm font-medium text-coral-600">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="mt-2 w-full rounded-xl bg-coral-400 px-6 py-4 font-bold text-white shadow-lg shadow-coral-200 transition hover:bg-coral-500"
            >
              {id ? "Save changes" : "Publish event"} →
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
