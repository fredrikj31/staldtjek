import { AppwriteProvider } from "@appwrite.io/react";
import { config } from "./config";

export const App = () => {
  return (
    <>
      <AppwriteProvider
        endpoint={config.appwrite.endpoint}
        projectId={config.appwrite.projectId}
      >
        <h1>Hello World</h1>
      </AppwriteProvider>
    </>
  );
};
