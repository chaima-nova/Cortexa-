/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Web3Forms access key for the briefing request form. */
  readonly VITE_WEB3FORMS_KEY?: string;
  /** Optional: fallback contact address used via mailto: when Web3Forms is unavailable. */
  readonly VITE_CONTACT_EMAIL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
