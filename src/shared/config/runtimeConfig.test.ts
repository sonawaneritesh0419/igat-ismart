import { afterEach, describe, expect, it } from "vitest";
import { env, type RuntimeSettings } from "./env";
import { applyRuntimeConfig, loadRuntimeConfig, RuntimeConfigError } from "./runtimeConfig";

function defaults(): RuntimeSettings {
  return {
    apiBaseUrl: "",
    useMock: true,
    sessionIdleTimeoutMin: 15,
    mockRealPaths: [],
    moduleBaseUrls: { airlines: "", cargo: "", "cab-service": "", masters: "" },
  };
}

function reply(body: string, status = 200, type = "application/json"): typeof fetch {
  return async () => new Response(body, { status, headers: { "content-type": type } });
}

const original = structuredClone({ ...env });
afterEach(() => Object.assign(env, original));

// Phase 15: config.json ne settings badaltat, navin build shivay
describe("applyRuntimeConfig", () => {
  it("values from config.json replace the build defaults", () => {
    const target = defaults();
    applyRuntimeConfig(
      {
        apiBaseUrl: "https://api.example.com",
        useMock: false,
        sessionIdleTimeoutMin: 30,
        mockRealPaths: ["/auth"],
        moduleBaseUrls: { cargo: "https://cargo.example.com" },
      },
      target,
    );
    expect(target).toEqual({
      apiBaseUrl: "https://api.example.com",
      useMock: false,
      sessionIdleTimeoutMin: 30,
      mockRealPaths: ["/auth"],
      moduleBaseUrls: { airlines: "", cargo: "https://cargo.example.com", "cab-service": "", masters: "" },
    });
  });

  it("null or missing values keep the build defaults", () => {
    const target = defaults();
    applyRuntimeConfig({ apiBaseUrl: null, useMock: null, moduleBaseUrls: null }, target);
    expect(target).toEqual(defaults());
  });

  it("rejects wrong values and unknown keys", () => {
    expect(() => applyRuntimeConfig({ useMock: "yes" }, defaults())).toThrow(RuntimeConfigError);
    expect(() => applyRuntimeConfig({ sessionIdleTimeoutMin: 0 }, defaults())).toThrow(/sessionIdleTimeoutMin/);
    expect(() => applyRuntimeConfig({ apiBaseUrll: "x" }, defaults())).toThrow(RuntimeConfigError);
  });

  it("needs an API server when mock is off", () => {
    expect(() => applyRuntimeConfig({ useMock: false }, defaults())).toThrow(/apiBaseUrl/);
  });
});

describe("loadRuntimeConfig", () => {
  it("applies config.json to env", async () => {
    await expect(loadRuntimeConfig(reply(JSON.stringify({ sessionIdleTimeoutMin: 45 })))).resolves.toBe("loaded");
    expect(env.sessionIdleTimeoutMin).toBe(45);
  });

  it("no config.json (404 or the server's index.html) keeps the .env values", async () => {
    await expect(loadRuntimeConfig(reply("", 404))).resolves.toBe("not-found");
    await expect(loadRuntimeConfig(reply("<!DOCTYPE html>", 200, "text/html"))).resolves.toBe("not-found");
    expect(env.sessionIdleTimeoutMin).toBe(original.sessionIdleTimeoutMin);
  });

  it("broken JSON or a server error stops the start with a clear message", async () => {
    await expect(loadRuntimeConfig(reply("{ bad"))).rejects.toThrow(/not valid JSON/);
    await expect(loadRuntimeConfig(reply("", 500))).rejects.toThrow(/HTTP 500/);
  });

  it("reads a fresh copy every time (no browser cache)", async () => {
    let init: RequestInit | undefined;
    await loadRuntimeConfig(async (_url, options) => {
      init = options;
      return new Response("{}", { headers: { "content-type": "application/json" } });
    });
    expect(init?.cache).toBe("no-store");
  });
});
