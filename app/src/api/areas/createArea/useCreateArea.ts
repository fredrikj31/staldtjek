import { useAppwrite, useAuth } from "@appwrite.io/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { AreaInput } from "../../../types/Area";
import { createArea } from "./createArea";
import { queryKeys } from "../../queryKeys";

export const useCreateArea = () => {
  const { tablesDB } = useAppwrite();
  const { user } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: AreaInput) => {
      if (!user) throw new Error("Not signed in");
      // The client SDK can't look up other users, so the creator is stored on the row.
      return createArea(tablesDB, {
        ...input,
        createdById: user.$id,
        createdByName: user.name || user.email,
      });
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: queryKeys.areas.list }),
  });
};
