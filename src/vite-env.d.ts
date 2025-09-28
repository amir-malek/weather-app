/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_WEATHERAPI_KEY: string
  readonly VITE_WEATHERAPI_BASE_URL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}