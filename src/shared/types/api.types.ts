// Types used by the API layer.

export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";


// Query parameter value. Empty, null, and undefined values are not sent.
export type QueryValue = string | number | boolean | null | undefined;
export type QueryParams = Record<string, QueryValue | QueryValue[]>;

// Defines one API request in the screen's API file (URL, method, and params).
export type ApiRequest<TBody = unknown> = {
  url: string;
  method?: HttpMethod;
  params?: QueryParams;
  // URL placeholders like :id, e.g. "/airlines/:code".
  pathParams?: Record<string, string | number>;
  body?: TBody;
  headers?: Record<string, string>;
  // true: The page shows the error itself, so no global message is needed.
  silent?: boolean;
  // "blob": Used for file downloads like Print, PDF, and Excel.
  responseType?: "json" | "blob";
};

// Backend kadun aalelya field errors: field nav -> message
export type ApiFieldErrors = Record<string, string>;

// All errors follow the same format (apiClient response interceptor).
export type ApiError = {
  status: number | null;
  message: string;
  fieldErrors: ApiFieldErrors;
  requestId: string | null;
  cancelled: boolean;
};

// State for a single key in useApi.
export type CallState<TData = unknown> = {
  data: TData | null;
  loading: boolean;
  error: ApiError | null;
  status: number | null;
  // 204 or empty response means no data, not an error.
  isEmpty: boolean;
};

export type ApiResult<TData> =
  | { ok: true; data: TData | null; status: number; isEmpty: boolean }
  | { ok: false; error: ApiError; ignored?: false }
  | { ok: false; ignored: true; error?: undefined };
