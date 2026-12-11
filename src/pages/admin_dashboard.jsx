import { Link } from "react-router-dom";
import { use_events } from "../context/event_context";

export function admin_dashboard() {
  const { events, registrations, delete_event } = use_events();

  const categories = new Set(events.map((item) => item.category)).size;

  return (
    <section className="min-h-screen bg-ivory px-5 py-12 md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center justify-between gap-5 rounded-3xl bg-gradient-to-r from-peach-100 via-coral-100 to-blue-100 p-8 md:p-10">
          <div>
            <span className="text-xs font-bold tracking-widest text-coral-600">
              ADMINISTRATION
            </span>

            <h1 className="mt-3 font-display text-3xl font-extrabold text-ink md:text-4xl">
              Admin dashboard
            </h1>

            <p className="mt-3 text-sm text-blue-500">
              Manage campus events and monitor registrations.
            </p>
          </div>

          <Link
            to="/admin/events/new"
            className="rounded-xl bg-coral-400 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-coral-200 transition hover:bg-coral-500"
          >
            + Add new event
          </Link>
        </div>

        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Total events",
              value: events.length,
              icon: "✦",
              style: "bg-peach-100 text-coral-500",
            },
            {
              title: "Total registrations",
              value: registrations.length,
              icon: "▤",
              style: "bg-blue-100 text-blue-500",
            },
            {
              title: "Event categories",
              value: categories,
              icon: "♡",
              style: "bg-coral-100 text-coral-600",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-peach-200 bg-white p-6 shadow-sm"
            >
              <div
                className={`grid h-12 w-12 place-items-center rounded-xl text-2xl ${item.style}`}
              >
                {item.icon}
              </div>

              <p className="mt-5 text-sm text-muted">{item.title}</p>

              <h2 className="mt-2 font-display text-4xl font-extrabold text-ink">
                {item.value}
              </h2>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold tracking-widest text-coral-500">
                EVENT MANAGEMENT
              </span>

              <h2 className="mt-2 font-display text-2xl font-extrabold text-ink">
                Manage events
              </h2>
            </div>

            <span className="rounded-full bg-blue-50 px-4 py-2 text-xs font-bold text-blue-500">
              {events.length} total events
            </span>
          </div>

          <div className="overflow-hidden rounded-2xl border border-peach-200 bg-white shadow-sm">
            {events.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] text-left">
                  <thead className="bg-peach-50 text-xs uppercase tracking-wider text-blue-500">
                    <tr>
                      <th className="px-6 py-5">Event details</th>
                      <th className="px-6 py-5">Date</th>
                      <th className="px-6 py-5">Registrations</th>
                      <th className="px-6 py-5">Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {events.map((event) => {
                      const count = registrations.filter(
                        (item) => item.event_id === event.id,
                      ).length;

                      return (
                        <tr
                          key={event.id}
                          className="border-t border-peach-100 transition hover:bg-peach-50/50"
                        >
                          <td className="px-6 py-5">
                            <p className="font-bold text-ink">{event.title}</p>
                            <span className="mt-1 inline-block rounded-full bg-blue-50 px-3 py-1 text-xs text-blue-500">
                              {event.category}
                            </span>
                          </td>

                          <td className="px-6 py-5 text-sm text-muted">
                            {new Date(
                              `${event.date}T00:00:00`,
                            ).toLocaleDateString("en-IN")}
                          </td>

                          <td className="px-6 py-5">
                            <span className="rounded-full bg-peach-100 px-3 py-2 text-xs font-bold text-coral-600">
                              {count} / {event.capacity}
                            </span>
                          </td>

                          <td className="px-6 py-5">
                            <div className="flex items-center gap-3">
                              <Link
                                to={`/admin/events/${event.id}/edit`}
                                className="rounded-lg bg-blue-50 px-4 py-2 text-xs font-bold text-blue-500 hover:bg-blue-100"
                              >
                                Edit
                              </Link>

                              <button
                                onClick={() => {
                                  if (
                                    window.confirm(
                                      "Delete this event and its registrations?",
                                    )
                                  ) {
                                    delete_event(event.id);
                                  }
                                }}
                                className="rounded-lg bg-coral-50 px-4 py-2 text-xs font-bold text-coral-600 hover:bg-coral-100"
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="px-6 py-16 text-center">
                <span className="text-4xl text-coral-400">✦</span>

                <h3 className="mt-4 font-display text-xl font-bold text-ink">
                  No events available
                </h3>

                <p className="mt-2 text-sm text-muted">
                  Start by adding your first campus event.
                </p>

                <Link
                  to="/admin/events/new"
                  className="mt-5 inline-block rounded-xl bg-coral-400 px-5 py-3 text-sm font-bold text-white"
                >
                  Add event
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
