import { Query, type TablesDB } from "@appwrite.io/react";
import { AreaSchema, type Area } from "../../../types/Area";
import { DATABASE_ID, TABLE_IDS } from "../../tables";

export const listAreas = async (tablesDB: TablesDB): Promise<Area[]> => {
  try {
    const { rows } = await tablesDB.listRows({
      databaseId: DATABASE_ID,
      tableId: TABLE_IDS.areas,
      queries: [Query.orderAsc("name"), Query.limit(500)],
    });
    return AreaSchema.array().parse(rows);
  } catch (error) {
    console.error("Failed to list areas", error);
    throw error;
  }
};
