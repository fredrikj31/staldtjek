import { ID, type Storage, type TablesDB } from "@appwrite.io/react";
import { CheckSchema, type Check, type CheckInput } from "../../../types/Check";
import { BUCKET_IDS, DATABASE_ID, TABLE_IDS } from "../../tables";

export type CreateCheckInput = CheckInput &
  Pick<Check, "checkedById" | "checkedByName">;

export const createCheck = async (
  { tablesDB, storage }: { tablesDB: TablesDB; storage: Storage },
  { photos, gps, ...input }: CreateCheckInput,
): Promise<Check> => {
  try {
    const files = await Promise.all(
      photos.map((file) =>
        storage.createFile({
          bucketId: BUCKET_IDS.checkPhotos,
          fileId: ID.unique(),
          file,
        }),
      ),
    );
    const row = await tablesDB.createRow({
      databaseId: DATABASE_ID,
      tableId: TABLE_IDS.checks,
      rowId: ID.unique(),
      data: { ...input, ...gps, photoIds: files.map((file) => file.$id) },
    });
    return CheckSchema.parse(row);
  } catch (error) {
    console.error("Failed to create check", error);
    throw error;
  }
};
