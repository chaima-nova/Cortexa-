/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Optional: POST endpoint (Formspree, Basin, your API…) for the Request Access form. */
  readonly VITE_FORM_ENDPOINT?: string;
  /** Optional: fallback contact address used via mailto: when no endpoint is set. */
  readonly VITE_CONTACT_EMAIL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
