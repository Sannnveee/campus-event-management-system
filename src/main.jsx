import { createRoot } from "react-dom/client";
import { createElement } from "react";
import { app } from "./app.jsx";
import "./styles/app.css";

createRoot(document.getElementById("root")).render(createElement(app));
