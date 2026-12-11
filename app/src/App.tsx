import { AppwriteProvider } from "@appwrite.io/react";
import { config } from "./config";
import "./index.css";

export const App = () => {
  return (
    <>
      <AppwriteProvider
        endpoint={config.appwrite.endpoint}
        projectId={config.appwrite.projectId}
      >
        <h1 className="text-xl">Hello World</h1>
      </AppwriteProvider>
    </>
  );
};
