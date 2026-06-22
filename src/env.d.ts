// petamp-core はソースのまま consumer (Vite) でコンパイルされる。
// import.meta.env を参照する箇所があるため、最小限の ambient 宣言を置く。
// 実際の値は consumer 側の Vite が注入する。
interface ImportMeta {
  readonly env: Record<string, string | undefined> & {
    readonly DEV: boolean
    readonly PROD: boolean
  }
}
