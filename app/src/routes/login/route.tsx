import { AuthPageLayout } from "@/components/authPageLayout";
import { useAuth } from "@appwrite.io/react";
import { Badge } from "@shadcn-ui/components/ui/badge";
import { Button } from "@shadcn-ui/components/ui/button";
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
import { useRef, useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "sonner";

export const LoginRoute = () => {
  const navigate = useNavigate();
  const { signIn } = useAuth();
  const emailInputRef = useRef<HTMLInputElement>(null);
  const passwordInputRef = useRef<HTMLInputElement>(null);
  const [showPassword, setShowPassword] = useState<boolean>(false);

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
                  <Button
                    className="h-auto px-0 text-xs"
                    onClick={() =>
                      toast.info(
                        "Gendannelse af adgangskode er ikke aktiveret i prototypen.",
                      )
                    }
                    type="button"
                    variant="link"
                  >
                    Glemt adgangskode?
                  </Button>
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
