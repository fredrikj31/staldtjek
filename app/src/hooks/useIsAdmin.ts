import { useAuth } from "@appwrite.io/react";

/** Admins carry the `admin` user label (Console → Auth → user → Labels). */
export const useIsAdmin = () => {
  const { user } = useAuth();
  return user?.labels.includes("admin") ?? false;
};
