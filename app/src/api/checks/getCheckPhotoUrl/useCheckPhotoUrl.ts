import { useAppwrite } from "@appwrite.io/react";
import { useCallback } from "react";
import { BUCKET_IDS } from "../../tables";

/** Returns a function that turns a check photo's file id into a viewable URL. */
export const useCheckPhotoUrl = () => {
  const { storage } = useAppwrite();

  return useCallback(
    (fileId: string) =>
      storage.getFileView({ bucketId: BUCKET_IDS.checkPhotos, fileId }),
    [storage],
  );
};
