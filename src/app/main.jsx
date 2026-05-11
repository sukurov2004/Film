import React, { Suspense } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
// !bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import Loader from "@/components/Loader";
import { WatchlistProvider } from "@/context/WatchlistContext";

import App from "./app";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <WatchlistProvider>
      <Suspense fallback={<Loader />}>
        <App />
      </Suspense>
    </WatchlistProvider>
  </BrowserRouter>,
);
