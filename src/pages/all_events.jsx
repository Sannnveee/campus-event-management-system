import { useMemo, useState, createElement } from "react";
import { use_events } from "../context/event_context";
import { event_card } from "../components/event_card";

export function all_events() {
  const { events } = use_events();

  const [search, set_search] = useState("");
  const [category, set_category] = useState("All");

  const categories = ["All", ...new Set(events.map((event) => event.category))];

  const filtered = useMemo(() => {
    return events.filter((event) => {
      const matches_category =
        category === "All" || event.category === category;

      const matches_search =
        `${event.title} ${event.description} ${event.venue}`
          .toLowerCase()
          .includes(search.toLowerCase());

      return matches_category && matches_search;
    });
  }, [events, category, search]);

  return (
    <section className="min-h-screen bg-ivory px-5 py-12 md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <span className="text-xs font-bold tracking-widest text-coral-500">
              EXPLORE YOUR CAMPUS
            </span>

            <h1 className="mt-3 font-display text-4xl font-extrabold text-ink">
              All events
            </h1>

            <p className="mt-3 text-sm text-muted">
              Find something that sparks your interest.
            </p>
          </div>

          <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-500">
            {filtered.length} events found
          </span>
        </div>

        <div className="mt-9 grid gap-4 rounded-2xl border border-peach-200 bg-white p-5 shadow-sm md:grid-cols-[1fr_220px]">
          <input
            type="search"
            placeholder="Search events, topics or venues..."
            value={search}
            onChange={(e) => set_search(e.target.value)}
            className="w-full rounded-xl border border-peach-200 bg-peach-50 px-4 py-3 text-sm text-ink outline-none transition focus:border-coral-400"
          />

          <select
            value={category}
            onChange={(e) => set_category(e.target.value)}
            className="w-full rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-ink outline-none"
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        {filtered.length > 0 ? (
          <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((event) =>
              createElement(event_card, {
                key: event.id,
                event,
              }),
            )}
          </div>
        ) : (
          <div className="mt-10 rounded-3xl border border-dashed border-peach-300 bg-white px-6 py-20 text-center">
            <span className="text-5xl text-coral-400">⌕</span>

            <h2 className="mt-5 font-display text-2xl font-bold text-ink">
              No events found
            </h2>

            <p className="mt-3 text-sm text-muted">
              Try another search term or select a different category.
            </p>

            <button
              onClick={() => {
                set_search("");
                set_category("All");
              }}
              className="mt-6 rounded-xl bg-coral-400 px-5 py-3 text-sm font-bold text-white hover:bg-coral-500"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
