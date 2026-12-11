import { createElement } from "react";
import { Outlet } from "react-router-dom";
import { navbar } from "./navbar";
import { footer } from "./footer";

export function app_layout() {
  return (
    <>
      {createElement(navbar)}

      <main className="page-shell">
        <Outlet />
      </main>

      {createElement(footer)}
    </>
  );
}
