// Must match the `tablesDB` / `tables` / `buckets` definitions in appwrite.config.json.
export const DATABASE_ID = "staldtjek";

export const TABLE_IDS = {
  areas: "areas",
  checks: "checks",
} as const;

export const BUCKET_IDS = {
  checkPhotos: "checkPhotos",
} as const;
