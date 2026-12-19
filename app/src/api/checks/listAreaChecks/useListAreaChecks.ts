import { useAppwrite } from "@appwrite.io/react";
import { useQuery } from "@tanstack/react-query";
import { listAreaChecks } from "./listAreaChecks";
import { queryKeys } from "../../queryKeys";

export const useListAreaChecks = (areaId: string) => {
  const { tablesDB } = useAppwrite();

  return useQuery({
    queryKey: queryKeys.checks.byArea(areaId),
    queryFn: () => listAreaChecks(tablesDB, areaId),
  });
};
