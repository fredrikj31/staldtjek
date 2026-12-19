import { useAppwrite } from "@appwrite.io/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateArea } from "./updateArea";
import { queryKeys } from "../../queryKeys";

export const useUpdateArea = () => {
  const { tablesDB } = useAppwrite();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (params: Parameters<typeof updateArea>[1]) => {
      return updateArea(tablesDB, params);
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: queryKeys.areas.list }),
  });
};
