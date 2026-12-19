import { useAppwrite, useAuth } from "@appwrite.io/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { CheckInput } from "../../../types/Check";
import { createCheck } from "./createCheck";
import { queryKeys } from "../../queryKeys";

export const useCreateCheck = () => {
  const { tablesDB, storage } = useAppwrite();
  const { user } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CheckInput) => {
      if (!user) throw new Error("Not signed in");
      // The client SDK can't look up other users, so the checker is stored on the row.
      return createCheck(
        { tablesDB, storage },
        {
          ...input,
          checkedById: user.$id,
          checkedByName: user.name || user.email,
        },
      );
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: queryKeys.checks.all }),
  });
};
