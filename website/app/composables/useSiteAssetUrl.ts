export function useSiteAssetUrl() {
  const base = useRuntimeConfig().app.baseURL.replace(/\/$/, '');
  return (path: string) => `${base}${path}`;
}
