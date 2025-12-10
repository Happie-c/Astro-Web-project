/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly PUBLIC_PIPEDRIVE_WEBFORM_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
