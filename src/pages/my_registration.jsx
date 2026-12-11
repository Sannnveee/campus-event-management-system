import { Link, useLocation } from "react-router-dom";
import { use_events } from "../context/event_context";

export function my_registrations() {
  const { registrations, events, cancel_registration } = use_events();

  const location = useLocation();

  return (
    <section className="min-h-screen bg-ivory px-5 py-12 md:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="rounded-3xl bg-gradient-to-r from-peach-100 via-coral-100 to-blue-100 p-8 md:p-10">
          <span className="text-xs font-bold tracking-widest text-coral-600">
            YOUR CAMPUS PLANS
          </span>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="font-display text-3xl font-extrabold text-ink md:text-4xl">
                My registrations
              </h1>

              <p className="mt-3 text-sm text-blue-500">
                Keep track of the events you have joined.
              </p>
            </div>

            <div className="rounded-2xl bg-white px-6 py-4 text-center shadow-sm">
              <strong className="block text-3xl text-coral-500">
                {registrations.length}
              </strong>
              <span className="text-xs text-muted">Registrations</span>
            </div>
          </div>
        </div>

        {location.state?.success && (
          <div className="mt-7 rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-semibold text-green-700">
            ✓ Your registration was successful!
          </div>
        )}

        <div className="mt-9">
          {registrations.length > 0 ? (
            <div className="grid gap-5">
              {registrations.map((item) => {
                const event = events.find(
                  (entry) => entry.id === item.event_id,
                );

                const event_date = event
                  ? new Date(`${event.date}T00:00:00`)
                  : null;

                const is_past = event_date
                  ? new Date(`${event.date}T23:59:59`) < new Date()
                  : false;

                return (
                  <article
                    key={item.id}
                    className="flex flex-col gap-5 rounded-2xl border border-peach-200 bg-white p-5 shadow-sm transition hover:shadow-md sm:flex-row sm:items-center sm:p-6"
                  >
                    <div className="grid h-20 w-20 shrink-0 place-content-center rounded-2xl bg-peach-100 text-center">
                      <strong className="font-display text-3xl text-coral-500">
                        {event_date ? event_date.getDate() : "—"}
                      </strong>

                      <span className="text-xs font-bold text-blue-500">
                        {event_date
                          ? event_date.toLocaleDateString("en-IN", {
                              month: "short",
                            })
                          : "Event"}
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="font-display text-lg font-bold text-ink">
                          {event?.title || "Event removed"}
                        </h2>

                        {event && (
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${is_past ? "bg-blue-50 text-blue-500" : "bg-green-50 text-green-700"}`}
                          >
                            {is_past ? "Completed" : "Upcoming"}
                          </span>
                        )}
                      </div>

                      <p className="mt-2 break-words text-sm text-muted">
                        {item.name} · {item.email}
                      </p>

                      <p className="mt-2 text-xs text-blue-500">
                        {event
                          ? `${event.time} · ${event.venue}`
                          : "This event is no longer available"}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      {event && (
                        <Link
                          to={`/events/${event.id}`}
                          className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-xs font-bold text-blue-500 hover:bg-blue-100"
                        >
                          View
                        </Link>
                      )}

                      <button
                        onClick={() => {
                          if (window.confirm("Cancel this registration?")) {
                            cancel_registration(item.id);
                          }
                        }}
                        className="rounded-xl bg-coral-50 px-4 py-3 text-xs font-bold text-coral-600 transition hover:bg-coral-100"
                      >
                        Cancel
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-peach-300 bg-white px-6 py-20 text-center">
              <span className="text-5xl text-coral-400">✧</span>

              <h2 className="mt-5 font-display text-2xl font-bold text-ink">
                No registrations yet
              </h2>

              <p className="mt-3 text-sm text-muted">
                Explore the events and register for one you like.
              </p>

              <Link
                to="/events"
                className="mt-7 inline-block rounded-xl bg-coral-400 px-6 py-3 font-bold text-white hover:bg-coral-500"
              >
                Explore events →
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
