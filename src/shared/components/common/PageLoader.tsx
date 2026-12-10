
// Shows a thin progress bar at the top of the content area while the lazy-loaded page is loading.
// The progress bar is hidden when the page is fully loaded.
export function PageLoader() {
  return (
    <div role="status" aria-label="Loading page" className="relative h-1 w-full overflow-hidden rounded-full bg-muted">
      <div className="absolute inset-y-0 left-0 w-1/3 animate-pulse rounded-full bg-primary" />
    </div>
  );
}
