import { z } from "zod";

const envVarsSchema = z.object({
  VITE_APPWRITE_ENDPOINT: z.url(),
  VITE_APPWRITE_PROJECT_ID: z.string(),
});

const envVars = envVarsSchema.safeParse(import.meta.env);
if (!envVars.success) {
  console.error("There is an error with your environment variables.");
  throw envVars.error;
}

export const config = {
  appwrite: {
    endpoint: envVars.data.VITE_APPWRITE_ENDPOINT,
    projectId: envVars.data.VITE_APPWRITE_PROJECT_ID,
  },
};
