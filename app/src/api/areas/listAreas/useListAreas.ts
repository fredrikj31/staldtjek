import { useAppwrite } from "@appwrite.io/react";
import { useQuery } from "@tanstack/react-query";
import { listAreas } from "./listAreas";
import { queryKeys } from "../../queryKeys";

export const useListAreas = () => {
  const { tablesDB } = useAppwrite();

  return useQuery({
    queryKey: queryKeys.areas.list,
    queryFn: () => listAreas(tablesDB),
  });
};
