import { AppwriteProvider } from "@appwrite.io/react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import { PwaUpdatePrompt } from "@/components/pwaUpdatePrompt";
import { ThemeProvider } from "@/components/themeProvider";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { config } from "./config";
import "./index.css";
import { CheckinRoute } from "./routes/_authenticated.check-in/route";
import { DashboardRoute } from "./routes/_authenticated.index/route";
import { AreaDetailRoute } from "./routes/_authenticated.farm.$areaId/route";
import { FarmRoute } from "./routes/_authenticated.farm/route";
import { ForgotPasswordRoute } from "./routes/forgot-password/route";
import { LoginRoute } from "./routes/login/route";
import { ResetPasswordRoute } from "./routes/reset-password/route";
import { UsersRoute } from "./routes/_authenticated.users/route";
import { AuthenticatedRouteLayout } from "./routes/_authenticated/route";

export const App = () => {
  return (
    <ThemeProvider defaultTheme="system">
      <TooltipProvider>
        <AppwriteProvider
          endpoint={config.appwrite.endpoint}
          projectId={config.appwrite.projectId}
        >
          <BrowserRouter>
            <Routes>
              <Route path="/login" element={<LoginRoute />} />
              <Route
                path="/forgot-password"
                element={<ForgotPasswordRoute />}
              />
              <Route
                path="/reset-password"
                element={<ResetPasswordRoute />}
              />
              <Route element={<AuthenticatedRouteLayout />}>
                <Route path="/" element={<DashboardRoute />} />
                <Route
                  path="/dashboard"
                  element={<Navigate replace to="/" />}
                />
                <Route path="/check-in" element={<CheckinRoute />} />
                <Route path="/farm" element={<FarmRoute />} />
                <Route path="/farm/:areaId" element={<AreaDetailRoute />} />
                <Route path="/users" element={<UsersRoute />} />
              </Route>
              <Route path="*" element={<Navigate replace to="/" />} />
            </Routes>
          </BrowserRouter>
        </AppwriteProvider>
        <Toaster position="top-center" />
        <PwaUpdatePrompt />
      </TooltipProvider>
    </ThemeProvider>
  );
};
