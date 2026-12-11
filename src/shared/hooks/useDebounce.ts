import { useEffect, useState } from "react";

// Text filter / search: user type karayche thambla ki (default 400 ms) value deto (doc section 9)
export function useDebounce<T>(value: T, delayMs = 400): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(timer);
  }, [value, delayMs]);
  return debounced;
}
