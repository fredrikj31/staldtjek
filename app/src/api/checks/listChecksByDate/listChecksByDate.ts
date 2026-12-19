import { Query, type TablesDB } from "@appwrite.io/react";
import { CheckSchema, type Check } from "../../../types/Check";
import { DATABASE_ID, TABLE_IDS } from "../../tables";

/** All checks registered for a day, newest first. */
export const listChecksByDate = async (
  tablesDB: TablesDB,
  date: string,
): Promise<Check[]> => {
  try {
    const { rows } = await tablesDB.listRows({
      databaseId: DATABASE_ID,
      tableId: TABLE_IDS.checks,
      queries: [
        Query.equal("date", date),
        Query.orderDesc("$createdAt"),
        Query.limit(500),
      ],
    });
    return CheckSchema.array().parse(rows);
  } catch (error) {
    console.error("Failed to list checks by date", error);
    throw error;
  }
};
