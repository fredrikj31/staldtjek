import { AuthPageLayout } from "@/components/authPageLayout";
import { useAuth } from "@appwrite.io/react";
import { Badge } from "@shadcn-ui/components/ui/badge";
import { Button, buttonVariants } from "@shadcn-ui/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@shadcn-ui/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@shadcn-ui/components/ui/field";
import { Input } from "@shadcn-ui/components/ui/input";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { toast } from "sonner";

/** Router state the reset password page sets when it sends the user here. */
export type LoginLocationState = { passwordReset?: boolean } | null;

export const LoginRoute = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { signIn } = useAuth();
  const emailInputRef = useRef<HTMLInputElement>(null);
  const passwordInputRef = useRef<HTMLInputElement>(null);
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const passwordReset = (location.state as LoginLocationState)?.passwordReset;

  useEffect(() => {
    if (!passwordReset) return;
    // The id keeps StrictMode's second effect run from showing a second toast.
    toast.success(
      "Din adgangskode er opdateret. Log ind med din nye adgangskode.",
      { id: "password-reset" },
    );
    // Clear the state so a reload doesn't show the toast again.
    navigate(location.pathname, { replace: true, state: null });
  }, [passwordReset, navigate, location.pathname]);

  const submitLogin = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const email = emailInputRef.current?.value;
    const password = passwordInputRef.current?.value;

    if (!email || !password) {
      toast("Something went wrong :(");
      return;
    }

    signIn.emailPassword({
      email,
      password,
      onSuccess: () => {
        navigate("/dashboard");
      },
      onError: (error) => {
        toast("Something went wrong logging you in!");
        console.error("Login Error", error);
      },
    });
  };

  return (
    <AuthPageLayout>
      <div className="mb-6 lg:hidden">
        <Badge variant="secondary">Alle områder set. Hver dag.</Badge>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight">
          Velkommen tilbage
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Log ind for at se dagens overblik.
        </p>
      </div>
      <Card className="shadow-sm">
        <CardHeader className="gap-2">
          <CardTitle className="text-2xl">Log ind</CardTitle>
          <CardDescription>
            Brug din gårdkonto for at fortsætte til Staldtjek.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="flex flex-col gap-5" onSubmit={submitLogin}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="login-email">E-mailadresse</FieldLabel>
                <Input
                  autoComplete="email"
                  id="login-email"
                  ref={emailInputRef}
                  placeholder="navn@grantoftegaard.dk"
                  required
                  type="email"
                />
              </Field>
              <Field>
                <div className="flex items-center justify-between gap-2">
                  <FieldLabel htmlFor="login-password">Adgangskode</FieldLabel>
                  <Link
                    className={buttonVariants({
                      className: "h-auto px-0 text-xs",
                      variant: "link",
                    })}
                    to="/forgot-password"
                  >
                    Glemt adgangskode?
                  </Link>
                </div>
                <div className="relative">
                  <Input
                    autoComplete="current-password"
                    className="pr-11"
                    id="login-password"
                    placeholder="Indtast adgangskode"
                    required
                    type={showPassword ? "text" : "password"}
                    ref={passwordInputRef}
                  />
                  <Button
                    aria-label={
                      showPassword ? "Skjul adgangskode" : "Vis adgangskode"
                    }
                    className="absolute right-1 top-1/2 -translate-y-1/2"
                    onClick={() => setShowPassword((value) => !value)}
                    size="icon-sm"
                    type="button"
                    variant="ghost"
                  >
                    {showPassword ? (
                      <EyeOff aria-hidden="true" />
                    ) : (
                      <Eye aria-hidden="true" />
                    )}
                  </Button>
                </div>
              </Field>
            </FieldGroup>
            <Button className="min-h-11 w-full rounded-xl" type="submit">
              Log ind <ArrowRight aria-hidden="true" data-icon="inline-end" />
            </Button>
          </form>
        </CardContent>
      </Card>
      <p className="mt-5 text-center text-xs text-muted-foreground">
        Brug for adgang? Kontakt gårdens administrator.
      </p>
    </AuthPageLayout>
  );
};
