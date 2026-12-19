import type { TablesDB } from "@appwrite.io/react";
import { DATABASE_ID, TABLE_IDS } from "../../tables";

export const deleteArea = async (
  tablesDB: TablesDB,
  areaId: string,
): Promise<void> => {
  try {
    await tablesDB.deleteRow({
      databaseId: DATABASE_ID,
      tableId: TABLE_IDS.areas,
      rowId: areaId,
    });
  } catch (error) {
    console.error("Failed to delete area", error);
    throw error;
  }
};
