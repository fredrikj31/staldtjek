import { ID, type TablesDB } from "@appwrite.io/react";
import { AreaSchema, type Area, type AreaInput } from "../../../types/Area";
import { DATABASE_ID, TABLE_IDS } from "../../tables";

export type CreateAreaInput = AreaInput & Pick<Area, "createdById" | "createdByName">;

export const createArea = async (
  tablesDB: TablesDB,
  input: CreateAreaInput,
): Promise<Area> => {
  try {
    const row = await tablesDB.createRow({
      databaseId: DATABASE_ID,
      tableId: TABLE_IDS.areas,
      rowId: ID.unique(),
      data: input,
    });
    return AreaSchema.parse(row);
  } catch (error) {
    console.error("Failed to create area", error);
    throw error;
  }
};
