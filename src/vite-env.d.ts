interface ImportMetaEnv {
  readonly DEV: boolean;
  readonly VITE_PERFUME_API_URL?: string;
  readonly VITE_PERFUME_API_KEY?: string;
  readonly VITE_NEWSLETTER_URL?: string;
  readonly VITE_CATALOG_API?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
declare module '*.css';
