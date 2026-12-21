import type { Account } from "@appwrite.io/react";

export type CreateRecoveryInput = {
  email: string;
  /** Page the recovery email links to. Its host must be a registered platform. */
  url: string;
};

export const createRecovery = async (
  account: Account,
  input: CreateRecoveryInput,
): Promise<void> => {
  try {
    await account.createRecovery(input);
  } catch (error) {
    console.error("Failed to create password recovery", error);
    throw error;
  }
};
