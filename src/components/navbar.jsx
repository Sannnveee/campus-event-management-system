import { Link, NavLink } from "react-router-dom";

export function navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-peach-200 bg-white/90 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <Link
          to="/"
          className="flex items-center gap-2 font-display text-xl font-extrabold text-ink"
        >
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-coral-400 text-white">
            C
          </span>
          Campus<span className="text-coral-500">Jadugaar</span>
        </Link>

        <nav className="flex flex-wrap items-center gap-5 text-sm font-semibold text-blue-500">
          <NavLink to="/events">Events</NavLink>
          <NavLink to="/student">Student</NavLink>
          <NavLink to="/my-registrations">My registrations</NavLink>
          <NavLink to="/admin">Admin</NavLink>
        </nav>
      </div>
    </header>
  );
}
