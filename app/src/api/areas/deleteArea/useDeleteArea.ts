import { useAppwrite } from "@appwrite.io/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteArea } from "./deleteArea";
import { queryKeys } from "../../queryKeys";

export const useDeleteArea = () => {
  const { tablesDB } = useAppwrite();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (areaId: Parameters<typeof deleteArea>[1]) => {
      return deleteArea(tablesDB, areaId);
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: queryKeys.areas.list }),
  });
};
