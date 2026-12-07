import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";
import { getRouter } from "./router";
import "@fontsource-variable/figtree";
import "@fontsource-variable/bricolage-grotesque/opsz.css";
import "./styles.css";

const router = getRouter();

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error("Missing #root element in index.html");
}

// index.html's static <title>/description/OG/Twitter tags exist only for
// crawlers that don't run JavaScript (see the comment there). The router's
// own HeadContent renders its own equivalent, page-specific set once it
// mounts below, but it has no knowledge of these pre-existing static tags
// and won't remove them — so without this, every page ends up with two
// conflicting copies of each tag live in the DOM. Clear the static ones
// first so only the router's are ever present once JS has run.
document.head
  .querySelectorAll(
    'title, meta[name="description"], meta[property^="og:"], meta[name^="twitter:"]',
  )
  .forEach((el) => el.remove());

createRoot(rootElement).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
