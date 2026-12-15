import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { apiClient, toApiError } from "@/shared/api/apiClient";
import type { ApiModule, ApiRequest, ApiResult, CallState, HttpMethod } from "@/shared/types";
import { cleanParams, fillPathParams } from "@/shared/utils";

// =====================================================================
// useApi: sarva server calls sathi EKACH reusable hook (doc section 9).
//
//   const api = useApi();
//   api.get("airlines", { url: ENDPOINTS.airlines });
//   api.post("save", myApi.save(body));
//   api.state.save.loading   // fakt "save" call cha loading
//
// Niyam:
// - Pratyek call la ek nav (key) asta; tyachi state (data, loading, error) vegli asate.
// - GET: tyach key cha navin call juna call cancel karto (shevatcha call jinkto).
// - POST/PUT/PATCH/DELETE: tyach key cha call chalu asel tar dusra call ignore (double click).
// - Page sodla ki sagle chalu calls cancel; cancel jhalela call error mhanun dakhavat nahi.
//
// Phase 14: module-wise. Screens he thet vaparat nahit; tyanchya module cha hook vapartat:
//   Airlines        -> useAirlinesApi()    (features/airlines/shared)
//   Cargo           -> useCargoApi()       (features/cargo/shared)
//   Cab Service     -> useCabServiceApi()  (features/cab-service/shared)
//   Masters & Common-> useMastersApi()     (features/masters/shared)
// Te sagle ha ch engine vapartat: useApi({ module: "cargo" }).
// =====================================================================

export type UseApiOptions = {
  // Kontya module cha call: request la jodla jato (module cha server, error madhe module)
  module?: ApiModule;
};

const IDLE: CallState = {
  data: null,
  loading: false,
  error: null,
  status: null,
  isEmpty: false,
};

type StateMap = Record<string, CallState>;

export type ApiHook = ReturnType<typeof useApi>;

export function useApi({ module }: UseApiOptions = {}) {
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
          module,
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
    [setKey, module],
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

  // Navin key sathi suddha "state.save" nehmi milte (idle state), undefined nahi.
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
    () => ({ ...methods, state, stateOf, cancel, cancelAll, reset, module: module ?? null }),
    [methods, state, stateOf, cancel, cancelAll, reset, module],
  );
}
