import type { Account } from "@appwrite.io/react";

export type UpdateRecoveryInput = {
  userId: string;
  secret: string;
  password: string;
};

export const updateRecovery = async (
  account: Account,
  input: UpdateRecoveryInput,
): Promise<void> => {
  try {
    await account.updateRecovery(input);
  } catch (error) {
    console.error("Failed to update password recovery", error);
    throw error;
  }
};
