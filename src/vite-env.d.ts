/// <reference types="vite/client" />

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
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
