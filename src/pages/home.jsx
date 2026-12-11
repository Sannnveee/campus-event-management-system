import { createElement } from "react";
import { Link } from "react-router-dom";
import { use_events } from "../context/event_context";
import { event_card } from "../components/event_card";

export function home() {
  const { events } = use_events();

  return (
    <div className="mx-auto max-w-7xl px-6">
      <section className="grid min-h-[570px] items-center gap-10 py-16 md:grid-cols-2">
        <div>
          <span className="inline-block rounded-full bg-peach-100 px-4 py-2 text-xs font-bold tracking-widest text-coral-600">
            YOUR CAMPUS. YOUR MOMENTS.
          </span>

          <h1 className="mt-7 font-display text-5xl font-extrabold leading-tight tracking-tight text-ink md:text-6xl">
            Make every campus moment
            <span className="text-coral-500"> count.</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-8 text-muted">
            Discover what's happening around your university. Find your people,
            explore your interests and be part of something memorable.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/events"
              className="rounded-xl bg-coral-400 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-coral-200 transition hover:bg-coral-500"
            >
              Explore events →
            </Link>

            <Link
              to="/student"
              className="rounded-xl border border-blue-200 bg-blue-50 px-6 py-3.5 text-sm font-bold text-blue-500 transition hover:bg-blue-100"
            >
              Student dashboard
            </Link>
          </div>

          <p className="mt-8 text-sm text-blue-500">
            ✦ Discover · Register · Experience
          </p>
        </div>

        <div className="relative flex min-h-[390px] items-center justify-center overflow-hidden rounded-[40px] bg-gradient-to-br from-peach-100 via-coral-100 to-blue-100">
          <div className="absolute h-72 w-72 rounded-full border border-white/80" />

          <div className="absolute h-52 w-52 rounded-full border border-white/80" />

          <div className="grid h-36 w-36 rotate-6 place-items-center rounded-[35px] bg-coral-400 text-7xl text-white shadow-2xl shadow-coral-200">
            ✦
          </div>

          <div className="absolute right-5 top-8 rounded-2xl bg-white p-5 shadow-lg">
            <p className="text-xs font-bold text-coral-500">UPCOMING</p>
            <p className="mt-2 font-display font-bold text-ink">
              Something exciting
              <br />
              is happening!
            </p>
          </div>

          <div className="absolute bottom-8 left-5 rounded-2xl bg-white p-4 shadow-lg">
            <p className="font-bold text-ink">Campus life ♫</p>
            <p className="mt-1 text-xs text-muted">More than just classes</p>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-3 gap-3 border-y border-peach-200 py-8 text-center">
        <div>
          <h2 className="text-3xl font-extrabold text-coral-500">
            {events.length}
          </h2>
          <p className="mt-1 text-xs text-muted">Upcoming events</p>
        </div>

        <div>
          <h2 className="text-3xl font-extrabold text-blue-500">01</h2>
          <p className="mt-1 text-xs text-muted">Campus community</p>
        </div>

        <div>
          <h2 className="text-3xl font-extrabold text-coral-500">∞</h2>
          <p className="mt-1 text-xs text-muted">Memories to make</p>
        </div>
      </section>

      <section className="py-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-widest text-coral-500">
              DON'T MISS OUT
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-ink">
              Happening on campus
            </h2>
            <p className="mt-2 text-sm text-muted">
              Explore events picked for your campus experience.
            </p>
          </div>

          <Link to="/events" className="text-sm font-bold text-coral-500">
            View all events →
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {events.slice(0, 3).map((event) =>
            createElement(event_card, {
              key: event.id,
              event,
            }),
          )}
        </div>
      </section>

      <section className="mb-16 flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-gradient-to-r from-peach-100 via-coral-100 to-blue-100 p-8 md:p-12">
        <div>
          <p className="text-xs font-bold tracking-widest text-coral-600">
            READY TO GET INVOLVED?
          </p>
          <h2 className="mt-3 max-w-lg font-display text-3xl font-extrabold text-ink">
            Your next favourite memory starts here.
          </h2>
          <p className="mt-3 text-sm text-blue-500">
            Find an event, sign up and show up.
          </p>
        </div>

        <Link
          to="/events"
          className="rounded-xl bg-coral-400 px-6 py-4 text-sm font-bold text-white shadow-lg transition hover:bg-coral-500"
        >
          Find your next event →
        </Link>
      </section>
    </div>
  );
}
