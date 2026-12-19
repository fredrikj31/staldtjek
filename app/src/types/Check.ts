import { z } from "zod";

export const CheckStatusSchema = z.enum(["good", "attention", "concern"]);
export type CheckStatus = z.infer<typeof CheckStatusSchema>;

/** An area's status for a day: its latest check that day, or "unchecked". */
export type AreaStatus = CheckStatus | "unchecked";

/**
 * A single area check. Checks are append-only (the table grants no update or
 * delete), so the rows double as the audit log of who checked what and when.
 */
export const CheckSchema = z.object({
  $id: z.string(),
  /** When the check was registered. */
  $createdAt: z.iso.datetime({ offset: true }),
  areaId: z.string(),
  /** The day the check counts for, as YYYY-MM-DD in Europe/Copenhagen time. */
  date: z.iso.date(),
  status: CheckStatusSchema,
  notes: z.string().nullable(),
  photoIds: z
    .array(z.string())
    .nullish()
    .transform((ids) => ids ?? []),
  latitude: z.number().nullable(),
  longitude: z.number().nullable(),
  accuracyMeters: z.number().nullable(),
  checkedById: z.string(),
  checkedByName: z.string(),
});
export type Check = z.infer<typeof CheckSchema>;

export type CheckGps = Pick<Check, "latitude" | "longitude" | "accuracyMeters">;

/** What a user fills in when checking an area. */
export type CheckInput = Pick<Check, "areaId" | "date" | "status" | "notes"> & {
  photos: File[];
  gps: CheckGps;
};
