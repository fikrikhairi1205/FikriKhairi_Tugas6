/// <reference types="vite/client" />

// Interface untuk memberi tipe pada variabel di file .env
interface ImportMetaEnv {
  readonly VITE_APP_NAME: string;
  readonly VITE_APP_VERSION: string;
  readonly VITE_AUTHOR_NAME: string;
  readonly VITE_AUTHOR_NIM: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
