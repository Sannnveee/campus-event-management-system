import { createElement, lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { event_provider } from "./context/event_context";
import { app_layout } from "./components/app_layout";

const home = lazy(() =>
  import("./pages/home").then((module) => ({
    default: module.home,
  })),
);

const student_dashboard = lazy(() =>
  import("./pages/student_dashboard").then((module) => ({
    default: module.student_dashboard,
  })),
);

const all_events = lazy(() =>
  import("./pages/all_events").then((module) => ({
    default: module.all_events,
  })),
);

const event_details = lazy(() =>
  import("./pages/event_details").then((module) => ({
    default: module.event_details,
  })),
);

const registration = lazy(() =>
  import("./pages/registration").then((module) => ({
    default: module.registration,
  })),
);

const my_registrations = lazy(() =>
  import("./pages/my_registration").then((module) => ({
    default: module.my_registrations,
  })),
);

const admin_dashboard = lazy(() =>
  import("./pages/admin_dashboard").then((module) => ({
    default: module.admin_dashboard,
  })),
);

const manage_event = lazy(() =>
  import("./pages/manage_event").then((module) => ({
    default: module.manage_event,
  })),
);

function loading() {
  return (
    <div className="loading-screen">
      <div className="loader"></div>
      <p>Loading campus experience...</p>
    </div>
  );
}

export function app() {
  return createElement(
    event_provider,
    null,
    createElement(
      BrowserRouter,
      null,
      createElement(
        Suspense,
        { fallback: createElement(loading) },
        createElement(
          Routes,
          null,
          createElement(
            Route,
            { element: createElement(app_layout) },

            createElement(Route, {
              index: true,
              element: createElement(home),
            }),

            createElement(Route, {
              path: "student",
              element: createElement(student_dashboard),
            }),

            createElement(Route, {
              path: "events",
              element: createElement(all_events),
            }),

            createElement(Route, {
              path: "events/:id",
              element: createElement(event_details),
            }),

            createElement(Route, {
              path: "register/:id",
              element: createElement(registration),
            }),

            createElement(Route, {
              path: "my-registrations",
              element: createElement(my_registrations),
            }),

            createElement(Route, {
              path: "admin",
              element: createElement(admin_dashboard),
            }),

            createElement(Route, {
              path: "admin/events/new",
              element: createElement(manage_event),
            }),

            createElement(Route, {
              path: "admin/events/:id/edit",
              element: createElement(manage_event),
            }),
          ),

          createElement(Route, {
            path: "*",
            element: createElement(
              "div",
              { className: "not-found" },
              createElement("h1", null, "404"),
              createElement("p", null, "Page not found."),
              createElement("a", { href: "/" }, "Go home"),
            ),
          }),
        ),
      ),
    ),
  );
}
