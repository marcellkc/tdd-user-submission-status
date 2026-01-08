import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { UserSubmission } from "./pages/UserSubmission";

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);
root.render(
  <React.StrictMode>
    <UserSubmission />
  </React.StrictMode>
);
