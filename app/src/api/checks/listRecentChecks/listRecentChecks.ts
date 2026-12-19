import { Query, type TablesDB } from "@appwrite.io/react";
import { CheckSchema, type Check } from "../../../types/Check";
import { DATABASE_ID, TABLE_IDS } from "../../tables";

/** The most recently registered checks across all areas. */
export const listRecentChecks = async (
  tablesDB: TablesDB,
  limit = 5,
): Promise<Check[]> => {
  try {
    const { rows } = await tablesDB.listRows({
      databaseId: DATABASE_ID,
      tableId: TABLE_IDS.checks,
      queries: [Query.orderDesc("$createdAt"), Query.limit(limit)],
    });
    return CheckSchema.array().parse(rows);
  } catch (error) {
    console.error("Failed to list recent checks", error);
    throw error;
  }
};
