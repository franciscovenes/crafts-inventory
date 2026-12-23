import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { router } from "./app/router";
import AppProviders from "./app/providers";
import { RouterProvider } from "react-router-dom";

import "./styles/reset.css";
import "./styles/variables.css";
import "./styles/typography.css";
import "./styles/globals.css";

const root = document.getElementById("root");

if (root === null) throw new Error("Root Element not found");

createRoot(root).render(
  <StrictMode>
    <AppProviders>
      <RouterProvider router={router} />
    </AppProviders>
  </StrictMode>,
);
