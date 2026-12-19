import { Query, type TablesDB } from "@appwrite.io/react";
import { CheckSchema, type Check } from "../../../types/Check";
import { DATABASE_ID, TABLE_IDS } from "../../tables";

/** An area's check history (its audit trail), newest first. */
export const listAreaChecks = async (
  tablesDB: TablesDB,
  areaId: string,
): Promise<Check[]> => {
  try {
    const { rows } = await tablesDB.listRows({
      databaseId: DATABASE_ID,
      tableId: TABLE_IDS.checks,
      queries: [
        Query.equal("areaId", areaId),
        Query.orderDesc("$createdAt"),
        Query.limit(100),
      ],
    });
    return CheckSchema.array().parse(rows);
  } catch (error) {
    console.error("Failed to list area checks", error);
    throw error;
  }
};
