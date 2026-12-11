/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Optional MapTiler key for sharp satellite imagery (see src/lib/map.ts) */
  readonly VITE_MAPTILER_KEY?: string
}
