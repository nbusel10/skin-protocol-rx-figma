/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_PROTOCOL_EMAIL_ENDPOINT?: string
  readonly VITE_SPA_PARTNERSHIP_ENDPOINT?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
