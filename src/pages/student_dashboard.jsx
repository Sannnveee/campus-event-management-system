import { Link } from "react-router-dom";
import { use_events } from "../context/event_context";

export function student_dashboard() {
  const { events, registrations } = use_events();

  const upcoming = registrations.filter((item) => {
    const event = events.find((entry) => entry.id === item.event_id);

    return event && new Date(`${event.date}T23:59:59`) >= new Date();
  });

  return (
    <section className="min-h-screen bg-ivory px-5 py-12 md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-3xl bg-gradient-to-r from-peach-100 via-coral-100 to-blue-100 p-8 md:p-12">
          <span className="rounded-full bg-white px-4 py-2 text-xs font-bold tracking-widest text-coral-600">
            STUDENT SPACE
          </span>

          <h1 className="mt-6 font-display text-3xl font-extrabold text-ink md:text-5xl">
            Your campus, at a glance.
          </h1>

          <p className="mt-4 max-w-xl text-base leading-7 text-blue-500">
            Discover events and keep your plans in one place. Make the most of
            your campus experience.
          </p>

          <Link
            to="/events"
            className="mt-7 inline-block rounded-xl bg-coral-400 px-6 py-3 font-bold text-white shadow-lg shadow-coral-200 transition hover:bg-coral-500"
          >
            Explore events →
          </Link>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            {
              title: "Available events",
              value: events.length,
              icon: "✦",
              color: "bg-peach-100",
            },
            {
              title: "My registrations",
              value: registrations.length,
              icon: "▤",
              color: "bg-blue-100",
            },
            {
              title: "Upcoming for me",
              value: upcoming.length,
              icon: "♡",
              color: "bg-coral-100",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-peach-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div
                className={`grid h-12 w-12 place-items-center rounded-xl ${item.color} text-2xl text-coral-500`}
              >
                {item.icon}
              </div>

              <p className="mt-5 text-sm font-medium text-muted">
                {item.title}
              </p>

              <h2 className="mt-2 font-display text-4xl font-extrabold text-ink">
                {item.value}
              </h2>
            </div>
          ))}
        </div>

        <div className="mt-14">
          <div className="mb-7">
            <span className="text-xs font-bold tracking-widest text-coral-500">
              YOUR CAMPUS EXPERIENCE
            </span>

            <h2 className="mt-2 font-display text-3xl font-extrabold text-ink">
              Explore something new
            </h2>

            <p className="mt-2 text-sm text-muted">
              Everything you need to stay connected.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <Link
              to="/events"
              className="group rounded-2xl border border-peach-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="text-3xl text-coral-400">✦</span>

              <h3 className="mt-5 font-display text-xl font-bold text-ink">
                Find events
              </h3>

              <p className="mt-2 text-sm text-muted">
                Discover workshops, festivals, competitions and more.
              </p>

              <span className="mt-5 inline-block text-sm font-bold text-coral-500 group-hover:translate-x-1">
                Browse events →
              </span>
            </Link>

            <Link
              to="/my-registrations"
              className="group rounded-2xl border border-blue-200 bg-blue-50 p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="text-3xl text-blue-500">▤</span>

              <h3 className="mt-5 font-display text-xl font-bold text-ink">
                My registrations
              </h3>

              <p className="mt-2 text-sm text-muted">
                View and manage all your registered events.
              </p>

              <span className="mt-5 inline-block text-sm font-bold text-blue-500 group-hover:translate-x-1">
                View registrations →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
