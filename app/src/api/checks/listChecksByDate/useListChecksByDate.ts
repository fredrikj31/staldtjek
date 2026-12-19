import { useAppwrite } from "@appwrite.io/react";
import { useQuery } from "@tanstack/react-query";
import { listChecksByDate } from "./listChecksByDate";
import { queryKeys } from "../../queryKeys";

export const useListChecksByDate = (date: string) => {
  const { tablesDB } = useAppwrite();

  return useQuery({
    queryKey: queryKeys.checks.byDate(date),
    queryFn: () => listChecksByDate(tablesDB, date),
  });
};
