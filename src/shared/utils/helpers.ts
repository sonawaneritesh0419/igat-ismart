import type { QueryParams, QueryValue } from "@/shared/types";

function isEmptyValue(value: QueryValue): boolean {
  if (value === null || value === undefined) return true;
  if (typeof value === "string") return value.trim() === "";
  if (typeof value === "number") return Number.isNaN(value);
  return false;
}

// GET parameters madhun rikami, null aani undefined values kadhto (doc section 10, rule 11).
export function cleanParams(params: QueryParams | undefined): QueryParams | undefined {
  if (!params) return undefined;
  const result: QueryParams = {};
  for (const [key, value] of Object.entries(params)) {
    if (Array.isArray(value)) {
      const items = value.filter((item) => !isEmptyValue(item));
      if (items.length > 0) result[key] = items;
    } else if (!isEmptyValue(value)) {
      result[key] = typeof value === "string" ? value.trim() : value;
    }
  }
  return Object.keys(result).length > 0 ? result : undefined;
}

// "/airlines/:code" madhe pathParams bharto: { code: "AI" } -> "/airlines/AI"
export function fillPathParams(
  url: string,
  pathParams: Record<string, string | number> | undefined,
): string {
  if (!pathParams) return url;
  return url.replace(/:([A-Za-z0-9_]+)/g, (_match, name: string) => {
    const value = pathParams[name];
    if (value === undefined) {
      throw new Error(`Missing path parameter "${name}" for URL ${url}`);
    }
    return encodeURIComponent(String(value));
  });
}

// ---- Permission checks (doc section 13) ----
// Rikami "needed" list = login kelela pratyek user chalel.

export function hasAllPermissions(userPermissions: readonly string[], needed: readonly string[]) {
  return needed.every((permission) => userPermissions.includes(permission));
}

export function hasAnyPermission(userPermissions: readonly string[], needed: readonly string[]) {
  return needed.length === 0 || needed.some((permission) => userPermissions.includes(permission));
}

// ---- Backend field errors -> form (doc section 10, rule 13) ----
// 400 / 422 aalyavar backend che field errors tyach field khali dakhavto.
// Udaharan: applyFieldErrors(form.setError, result.error.fieldErrors)
export function applyFieldErrors(
  setError: (name: never, error: { type: string; message: string }) => void,
  fieldErrors: Record<string, string>,
): number {
  const entries = Object.entries(fieldErrors);
  for (const [name, message] of entries) {
    setError(name as never, { type: "server", message });
  }
  return entries.length;
}

// Form values -> API body (doc section 10, rule 1 aani 10): text trim, rikame fields kadhto,
// line-items madhlya purna rikamya oli kadhto, aani `omit` madhle keys (calculated / generated) pathvat nahi.
// VALIDATION nahi: fakt data swachha karto.
export function compactBody(values: Record<string, unknown>, omit: readonly string[] = []): Record<string, unknown> {
  const isBlank = (value: unknown) =>
    value === undefined || value === null || (typeof value === "string" && value.trim() === "");
  const clean = (value: unknown): unknown => {
    if (typeof value === "string") return value.trim();
    if (Array.isArray(value)) {
      return value
        .filter((item) =>
          item && typeof item === "object" ? Object.values(item as object).some((cell) => !isBlank(cell)) : !isBlank(item),
        )
        .map((item) => (item && typeof item === "object" ? compactBody(item as Record<string, unknown>) : clean(item)));
    }
    return value;
  };
  const body: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(values)) {
    if (omit.includes(key) || isBlank(value)) continue;
    body[key] = clean(value);
  }
  return body;
}
