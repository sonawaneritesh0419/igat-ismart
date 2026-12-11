import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { apiClient, toApiError } from "@/shared/api/apiClient";
import type { ApiRequest, ApiResult, CallState, HttpMethod } from "@/shared/types";
import { cleanParams, fillPathParams } from "@/shared/utils";

// =====================================================================
// useApi: A single reusable hook for all API calls.
//
//   const api = useApi();
//   api.get("airlines", { url: ENDPOINTS.airlines });
//   api.post("save", myApi.save(body));
//   api.state.save.loading   // Loading state for the "save" call only
//
// Rules:
// - Each call has a unique key with its own data, loading, and error state.
// - GET: A new call with the same key cancels the previous call (latest call wins).
// - POST/PUT/PATCH/DELETE: Ignore new calls if the same key is already running (prevents double clicks).
// - When leaving the page, cancel all running calls. Cancelled calls are not treated as errors.
// =====================================================================

const IDLE: CallState = {
  data: null,
  loading: false,
  error: null,
  status: null,
  isEmpty: false,
};

type StateMap = Record<string, CallState>;

export function useApi() {
  const [states, setStates] = useState<StateMap>({});
  const controllers = useRef(new Map<string, AbortController>());
  const runningWrites = useRef(new Map<string, AbortController>());
  const mounted = useRef(false);

  useEffect(() => {
    mounted.current = true;
    const activeControllers = controllers.current;
    const activeWrites = runningWrites.current;
    return () => {
      mounted.current = false;
      activeControllers.forEach((controller) => controller.abort());
      activeControllers.clear();
      activeWrites.clear();
    };
  }, []);

  const setKey = useCallback((key: string, next: Partial<CallState>) => {
    if (!mounted.current) return;
    setStates((prev) => ({ ...prev, [key]: { ...(prev[key] ?? IDLE), ...next } }));
  }, []);

  const run = useCallback(
    async <TData = unknown, TBody = unknown>(
      key: string,
      method: HttpMethod,
      request: ApiRequest<TBody>,
    ): Promise<ApiResult<TData>> => {
      const isRead = method === "GET";

      if (!isRead && runningWrites.current.has(key)) {
        return { ok: false, ignored: true };
      }
      if (isRead) controllers.current.get(key)?.abort();

      const controller = new AbortController();
      controllers.current.set(key, controller);
      if (!isRead) runningWrites.current.set(key, controller);
      setKey(key, { loading: true, error: null });

      try {
        const response = await apiClient.request<TData>({
          url: fillPathParams(request.url, request.pathParams),
          method,
          params: cleanParams(request.params),
          data: request.body,
          headers: request.headers,
          responseType: request.responseType ?? "json",
          silent: request.silent,
          signal: controller.signal,
        });
        const data = (response.data ?? null) as TData | null;
        const isEmpty = data === null;
        if (controllers.current.get(key) === controller) {
          setKey(key, { data, loading: false, error: null, status: response.status, isEmpty });
        }
        return { ok: true, data, status: response.status, isEmpty };
      } catch (error) {
        const apiError = toApiError(error);
        if (controllers.current.get(key) === controller) {
          if (apiError.cancelled) {
            setKey(key, { loading: false });
          } else {
            setKey(key, { loading: false, error: apiError, status: apiError.status });
          }
        }
        return { ok: false, error: apiError };
      } finally {
        if (controllers.current.get(key) === controller) controllers.current.delete(key);
        if (!isRead && runningWrites.current.get(key) === controller) runningWrites.current.delete(key);
      }
    },
    [setKey],
  );

  const cancel = useCallback(
    (key: string) => {
      controllers.current.get(key)?.abort();
      controllers.current.delete(key);
      runningWrites.current.delete(key);
      setKey(key, { loading: false });
    },
    [setKey],
  );

  const cancelAll = useCallback(() => {
    controllers.current.forEach((controller) => controller.abort());
    controllers.current.clear();
    runningWrites.current.clear();
    if (!mounted.current) return;
    setStates((prev) => {
      const next: StateMap = {};
      for (const [key, value] of Object.entries(prev)) next[key] = { ...value, loading: false };
      return next;
    });
  }, []);

  const reset = useCallback(
    (key: string) => {
      cancel(key);
      if (!mounted.current) return;
      setStates((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    },
    [cancel],
  );

  // New keys always have a state (idle), never undefined.
  const state = useMemo(
    () =>
      new Proxy(states, {
        get: (target, key: string) => target[key] ?? IDLE,
      }) as Readonly<Record<string, CallState>>,
    [states],
  );

  const stateOf = useCallback(
    <TData = unknown>(key: string) => (states[key] ?? IDLE) as CallState<TData>,
    [states],
  );

  // get, post... sthir (stable) aahet: state badalli tari tech function, mhanje
  // useEffect madhe vaparle tari call punha-punha hot nahit.
  const methods = useMemo(
    () => ({
      get: <TData = unknown>(key: string, request: ApiRequest) => run<TData>(key, "GET", request),
      post: <TData = unknown, TBody = unknown>(key: string, request: ApiRequest<TBody>) =>
        run<TData, TBody>(key, "POST", request),
      put: <TData = unknown, TBody = unknown>(key: string, request: ApiRequest<TBody>) =>
        run<TData, TBody>(key, "PUT", request),
      patch: <TData = unknown, TBody = unknown>(key: string, request: ApiRequest<TBody>) =>
        run<TData, TBody>(key, "PATCH", request),
      delete: <TData = unknown>(key: string, request: ApiRequest) =>
        run<TData>(key, "DELETE", request),
      // request.method varun chalavto (method nasel tar GET)
      request: <TData = unknown, TBody = unknown>(key: string, request: ApiRequest<TBody>) =>
        run<TData, TBody>(key, request.method ?? "GET", request),
    }),
    [run],
  );

  return useMemo(
    () => ({ ...methods, state, stateOf, cancel, cancelAll, reset }),
    [methods, state, stateOf, cancel, cancelAll, reset],
  );
}
