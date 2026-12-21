import { useAppwrite } from "@appwrite.io/react";
import { useMutation } from "@tanstack/react-query";
import { updateRecovery, type UpdateRecoveryInput } from "./updateRecovery";

export const useUpdateRecovery = () => {
  const { account } = useAppwrite();

  return useMutation({
    mutationFn: (input: UpdateRecoveryInput) => updateRecovery(account, input),
  });
};
