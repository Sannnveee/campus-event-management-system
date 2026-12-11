import { Link } from "react-router-dom";

export function event_card({ event }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-peach-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="flex h-36 items-start justify-between bg-gradient-to-br from-peach-100 via-coral-100 to-blue-100 p-5">
        <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-coral-600">
          {event.category}
        </span>
        <span className="text-5xl text-coral-400">✦</span>
      </div>

      <div className="p-5">
        <p className="text-xs font-semibold text-blue-500">
          {event.date} · {event.time}
        </p>

        <h3 className="mt-3 font-display text-lg font-bold text-ink">
          {event.title}
        </h3>

        <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted">
          {event.description}
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-peach-100 pt-4">
          <span className="text-xs text-blue-500">📍 {event.venue}</span>

          <Link
            to={`/events/${event.id}`}
            className="text-sm font-bold text-coral-500 hover:text-coral-600"
          >
            View details →
          </Link>
        </div>
      </div>
    </article>
  );
}
