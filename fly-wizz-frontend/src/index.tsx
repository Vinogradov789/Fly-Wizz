import React from "react";
import ReactDOM from "react-dom/client";
import { ToastContainer } from "react-custom-alert";

import "./index.css";
import { App } from "./App";
import "react-custom-alert/dist/index.css";

const root = ReactDOM.createRoot(document.getElementById("root") as HTMLElement);

root.render(
  <React.StrictMode>
    <App />
    <ToastContainer floatingTime={5000} />
  </React.StrictMode>
);
