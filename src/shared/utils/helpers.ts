import type { QueryParams, QueryValue } from "@/shared/types";

function isEmptyValue(value: QueryValue): boolean {
  if (value === null || value === undefined) return true;
  if (typeof value === "string") return value.trim() === "";
  if (typeof value === "number") return Number.isNaN(value);
  return false;
}


// Removes empty, null, and undefined values from GET parameters.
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


// Replaces :code in the URL with the actual value, e.g. "/airlines/:code" becomes "/airlines/AI".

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

// ---- Permission checks ----
// An empty "needed" list allows every logged-in user.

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
