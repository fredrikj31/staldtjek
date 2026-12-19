import { useAppwrite } from "@appwrite.io/react";
import { useQuery } from "@tanstack/react-query";
import { listRecentChecks } from "./listRecentChecks";
import { queryKeys } from "../../queryKeys";

export const useListRecentChecks = () => {
  const { tablesDB } = useAppwrite();

  return useQuery({
    queryKey: queryKeys.checks.recent,
    queryFn: () => listRecentChecks(tablesDB),
  });
};
