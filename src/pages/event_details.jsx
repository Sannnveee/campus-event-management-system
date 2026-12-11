import { Link, useParams } from "react-router-dom";
import { use_events } from "../context/event_context";

export function event_details() {
  const { id } = useParams();
  const { events, registrations } = use_events();

  const event = events.find((item) => item.id === id);

  if (!event) {
    return (
      <div className="grid min-h-screen place-items-center bg-ivory px-5">
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold text-ink">
            Event not found
          </h2>
          <Link to="/events" className="mt-5 inline-block text-coral-500">
            ← Back to events
          </Link>
        </div>
      </div>
    );
  }

  const registered_count = registrations.filter(
    (item) => item.event_id === event.id,
  ).length;

  const remaining = Math.max(0, Number(event.capacity) - registered_count);

  const event_date = new Date(`${event.date}T00:00:00`);

  const date_label = event_date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const is_past = new Date(`${event.date}T23:59:59`) < new Date();

  return (
    <section className="min-h-screen bg-ivory px-5 py-12 md:px-10">
      <div className="mx-auto max-w-5xl">
        <Link
          to="/events"
          className="mb-7 inline-block text-sm font-semibold text-blue-500 hover:text-coral-500"
        >
          ← Back to events
        </Link>

        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-peach-100 via-coral-100 to-blue-100 p-8 md:p-14">
          <span className="rounded-full bg-white px-4 py-2 text-xs font-bold text-coral-600">
            {event.category}
          </span>

          <div className="pointer-events-none absolute right-8 top-0 text-[150px] text-white/60">
            ✦
          </div>

          <h1 className="relative mt-9 max-w-2xl font-display text-4xl font-extrabold text-ink md:text-5xl">
            {event.title}
          </h1>

          <p className="relative mt-5 max-w-2xl text-sm leading-8 text-blue-500 md:text-base">
            {event.description}
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-[1.5fr_1fr]">
          <div className="rounded-2xl border border-peach-200 bg-white p-7 shadow-sm">
            <h2 className="font-display text-2xl font-bold text-ink">
              Event information
            </h2>

            <div className="mt-7 grid gap-7 sm:grid-cols-2">
              {[
                ["Date", date_label, "◷"],
                ["Time", event.time, "◴"],
                ["Venue", event.venue, "⌖"],
                ["Organizer", event.organizer, "♙"],
                ["Total capacity", `${event.capacity} seats`, "▤"],
                ["Available seats", `${remaining} seats`, "✓"],
              ].map(([label, value, icon]) => (
                <div key={label} className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-peach-100 text-xl text-coral-500">
                    {icon}
                  </span>

                  <div>
                    <p className="text-xs text-muted">{label}</p>
                    <p className="mt-1 text-sm font-bold text-ink">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <aside className="rounded-2xl border border-blue-200 bg-blue-50 p-7">
            <span className="text-xs font-bold tracking-widest text-blue-500">
              BE PART OF IT
            </span>

            <h2 className="mt-4 font-display text-2xl font-extrabold text-ink">
              Interested?
            </h2>

            <p className="mt-3 text-sm leading-7 text-muted">
              Reserve your place and join the experience.
            </p>

            <p className="mt-5 text-sm font-semibold text-blue-500">
              {remaining} seats remaining
            </p>

            {is_past ? (
              <p className="mt-5 rounded-xl bg-white p-4 text-sm font-semibold text-muted">
                This event has already taken place.
              </p>
            ) : remaining > 0 ? (
              <Link
                to={`/register/${event.id}`}
                className="mt-6 block rounded-xl bg-coral-400 px-5 py-4 text-center text-sm font-bold text-white shadow-lg shadow-coral-200 transition hover:bg-coral-500"
              >
                Register now →
              </Link>
            ) : (
              <p className="mt-6 rounded-xl bg-white p-4 text-sm font-bold text-coral-600">
                All seats are filled.
              </p>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
