import { afterEach, beforeEach } from "vitest";
import { cleanup } from "@testing-library/react";

// Clear the DOM after each test (Testing Library).
afterEach(() => cleanup());

// Start each test with clean storage (mock session, financial year, mock switches).
beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
});

// Browser APIs not available in jsdom (for sidebar, popovers, and charts).
if (!window.matchMedia) {
  window.matchMedia = (query: string) =>
    ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => false,
    }) as MediaQueryList;
}

if (!("ResizeObserver" in window)) {
  class ResizeObserverStub {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  (window as unknown as { ResizeObserver: typeof ResizeObserverStub }).ResizeObserver = ResizeObserverStub;
}
