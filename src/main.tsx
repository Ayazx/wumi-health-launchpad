import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { analytics } from "./lib/analytics";

// Track initial page view
analytics.trackPageView(window.location.pathname + window.location.search, document.title);

// Set up router listener for page tracking
let lastUrl = window.location.pathname + window.location.search;
const observer = new MutationObserver(() => {
  const currentUrl = window.location.pathname + window.location.search;
  if (currentUrl !== lastUrl) {
    lastUrl = currentUrl;
    analytics.trackPageView(currentUrl, document.title);
  }
});

// Start observing for route changes
observer.observe(document, { subtree: true, childList: true });

createRoot(document.getElementById("root")!).render(<App />);
