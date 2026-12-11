import { AppwriteProvider } from "@appwrite.io/react";
import { config } from "./config";
import "./index.css";
import { BrowserRouter, Routes, Route } from "react-router";
import { IndexRoute } from "./routes/_authenticated.index/route";
import { LoginRoute } from "./routes/login/route";

export const App = () => {
  return (
    <>
      <AppwriteProvider
        endpoint={config.appwrite.endpoint}
        projectId={config.appwrite.projectId}
      >
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<LoginRoute />} />
            <Route path="/">
              <Route index element={<IndexRoute />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AppwriteProvider>
    </>
  );
};
