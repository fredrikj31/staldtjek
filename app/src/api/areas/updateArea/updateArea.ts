import type { TablesDB } from "@appwrite.io/react";
import { AreaSchema, type Area, type AreaInput } from "../../../types/Area";
import { DATABASE_ID, TABLE_IDS } from "../../tables";

export const updateArea = async (
  tablesDB: TablesDB,
  { id, input }: { id: string; input: AreaInput },
): Promise<Area> => {
  try {
    const row = await tablesDB.updateRow({
      databaseId: DATABASE_ID,
      tableId: TABLE_IDS.areas,
      rowId: id,
      data: input,
    });
    return AreaSchema.parse(row);
  } catch (error) {
    console.error("Failed to update area", error);
    throw error;
  }
};
