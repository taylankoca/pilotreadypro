/** Sunucu ve istemci için API kökü (OpenAPI base path dahil). */
export function getApiBaseUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_API_BASE_URL?.trim() ||
    "https://api.pilotready.pro/api/v1";
  return raw.replace(/\/$/, "");
}
