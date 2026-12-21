import { useAppwrite } from "@appwrite.io/react";
import { useMutation } from "@tanstack/react-query";
import { createRecovery } from "./createRecovery";

export const useCreateRecovery = () => {
  const { account } = useAppwrite();

  return useMutation({
    mutationFn: (email: string) =>
      createRecovery(account, {
        email,
        url: `${window.location.origin}/reset-password`,
      }),
  });
};
