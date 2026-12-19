import { z } from "zod";

export const AreaKindSchema = z.enum(["Stald", "Fold", "Afdeling"]);
export type AreaKind = z.infer<typeof AreaKindSchema>;

export const AreaSchema = z.object({
  $id: z.string(),
  $createdAt: z.iso.datetime({ offset: true }),
  $updatedAt: z.iso.datetime({ offset: true }),
  name: z.string(),
  kind: AreaKindSchema,
  animalCount: z.number().int().nonnegative(),
  description: z.string().nullable(),
  createdById: z.string(),
  createdByName: z.string(),
});
export type Area = z.infer<typeof AreaSchema>;

/** The fields a user fills in when creating or editing an area. */
export type AreaInput = Pick<Area, "name" | "kind" | "animalCount" | "description">;
