import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import { use_events } from "../context/event_context";

export function registration() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { events, register_event } = use_events();

  const event = events.find((item) => item.id === id);

  const [form, set_form] = useState({
    name: "",
    email: "",
    department: "",
    year: "1st Year",
  });

  const [error, set_error] = useState("");

  if (!event) {
    return (
      <div className="grid min-h-screen place-items-center bg-ivory">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-ink">Event not found</h2>
          <Link to="/events" className="mt-4 inline-block text-coral-500">
            Back to events
          </Link>
        </div>
      </div>
    );
  }

  const is_past = new Date(`${event.date}T23:59:59`) < new Date();

  function change(e) {
    set_form({
      ...form,
      [e.target.name]: e.target.value,
    });
    set_error("");
  }

  function submit(e) {
    e.preventDefault();

    if (is_past) {
      return set_error("This event has already taken place.");
    }

    const success = register_event(id, {
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
      department: form.department.trim(),
    });

    if (!success) {
      return set_error(
        "Registration unsuccessful. You may already be registered or all seats are filled.",
      );
    }

    navigate("/my-registrations", {
      state: { success: true },
    });
  }

  return (
    <section className="min-h-screen bg-ivory px-5 py-12">
      <div className="mx-auto max-w-2xl">
        <Link
          to={`/events/${id}`}
          className="mb-7 inline-block text-sm font-semibold text-blue-500 hover:text-coral-500"
        >
          ← Back to event
        </Link>

        <div className="overflow-hidden rounded-3xl border border-peach-200 bg-white shadow-lg shadow-peach-100">
          <div className="bg-gradient-to-r from-peach-100 via-coral-100 to-blue-100 p-8">
            <span className="text-xs font-bold tracking-widest text-coral-600">
              SAVE YOUR SPOT
            </span>

            <h1 className="mt-3 font-display text-3xl font-extrabold text-ink">
              Event registration
            </h1>

            <p className="mt-3 text-sm text-blue-500">
              Complete your details to register for:
            </p>

            <h2 className="mt-2 font-display text-lg font-bold text-ink">
              {event.title}
            </h2>
          </div>

          <form onSubmit={submit} className="grid gap-5 p-7 md:p-9">
            <label className="grid gap-2 text-sm font-semibold text-ink">
              Full name
              <input
                required
                name="name"
                value={form.name}
                onChange={change}
                placeholder="Enter your full name"
                className="rounded-xl border border-peach-200 bg-peach-50 px-4 py-3 outline-none focus:border-coral-400"
              />
            </label>

            <label className="grid gap-2 text-sm font-semibold text-ink">
              Email address
              <input
                required
                type="email"
                name="email"
                value={form.email}
                onChange={change}
                placeholder="you@example.com"
                className="rounded-xl border border-peach-200 bg-peach-50 px-4 py-3 outline-none focus:border-coral-400"
              />
            </label>

            <label className="grid gap-2 text-sm font-semibold text-ink">
              Department
              <input
                required
                name="department"
                value={form.department}
                onChange={change}
                placeholder="e.g. Computer Applications"
                className="rounded-xl border border-peach-200 bg-peach-50 px-4 py-3 outline-none focus:border-coral-400"
              />
            </label>

            <label className="grid gap-2 text-sm font-semibold text-ink">
              Academic year
              <select
                name="year"
                value={form.year}
                onChange={change}
                className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 outline-none"
              >
                <option>1st Year</option>
                <option>2nd Year</option>
                <option>3rd Year</option>
                <option>4th Year</option>
              </select>
            </label>

            {error && (
              <p className="rounded-xl bg-coral-50 p-3 text-sm text-coral-600">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={is_past}
              className="mt-2 rounded-xl bg-coral-400 px-5 py-4 font-bold text-white shadow-lg shadow-coral-200 transition hover:bg-coral-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Confirm registration →
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
