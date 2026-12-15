/// <reference types="vite/client" />

// Types for the values defined in .env.
// Only values starting with VITE_ are exposed in the browser; do not store secrets in them.
interface ImportMetaEnv {
  readonly VITE_APP_NAME: string;
  readonly VITE_APP_VERSION: string;
  readonly VITE_APP_ENV: string;

  readonly VITE_API_BASE_URL: string;
  readonly VITE_API_TIMEOUT: string;

  readonly VITE_USE_MOCK: string;
  readonly VITE_DEMO_MODE: string;

  readonly VITE_ENABLE_DEBUG: string;
  readonly VITE_ENABLE_API_LOGS: string;

  readonly VITE_SESSION_IDLE_TIMEOUT_MIN?: string;
  readonly VITE_MOCK_REAL_PATHS?: string;

  readonly VITE_API_BASE_URL_AIRLINES?: string;
  readonly VITE_API_BASE_URL_CARGO?: string;
  readonly VITE_API_BASE_URL_CAB_SERVICE?: string;
  readonly VITE_API_BASE_URL_MASTERS?: string;

}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
