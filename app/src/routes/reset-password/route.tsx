import { useUpdateRecovery } from "@/api/account/updateRecovery/useUpdateRecovery";
import { AuthPageLayout } from "@/components/authPageLayout";
import type { LoginLocationState } from "@/routes/login/route";
import { AppwriteException } from "@appwrite.io/react";
import { Button, buttonVariants } from "@shadcn-ui/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@shadcn-ui/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@shadcn-ui/components/ui/field";
import { Input } from "@shadcn-ui/components/ui/input";
import { ArrowLeft, ArrowRight, Eye, EyeOff, LinkIcon } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { toast } from "sonner";

/** Appwrite's minimum password length. */
const MIN_PASSWORD_LENGTH = 8;

/** Errors Appwrite returns when the recovery link is expired, used or bad. */
const INVALID_LINK_ERROR_TYPES = new Set([
  "user_invalid_token",
  "user_not_found",
]);

const primaryLinkClassName = buttonVariants({
  className: "min-h-11 w-full rounded-xl",
});
const outlineLinkClassName = buttonVariants({
  className: "min-h-11 w-full rounded-xl",
  variant: "outline",
});

const InvalidLinkCard = ({
  title,
  description,
}: {
  title: string;
  description: string;
}) => (
  <Card className="shadow-sm">
    <CardHeader className="gap-2">
      <span className="mb-2 flex size-11 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
        <LinkIcon aria-hidden="true" className="size-5" />
      </span>
      <CardTitle className="text-2xl">{title}</CardTitle>
      <CardDescription>{description}</CardDescription>
    </CardHeader>
    <CardContent className="flex flex-col gap-3">
      <Link className={primaryLinkClassName} to="/forgot-password">
        Send et nyt link
        <ArrowRight aria-hidden="true" data-icon="inline-end" />
      </Link>
      <Link className={outlineLinkClassName} to="/login">
        <ArrowLeft aria-hidden="true" data-icon="inline-start" />
        Tilbage til log ind
      </Link>
    </CardContent>
  </Card>
);

export const ResetPasswordRoute = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const userId = searchParams.get("userId");
  const secret = searchParams.get("secret");

  const updateRecovery = useUpdateRecovery();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [linkExpired, setLinkExpired] = useState(false);

  const passwordTooShort = password.length < MIN_PASSWORD_LENGTH;
  const passwordsDiffer = password !== confirmPassword;

  if (!userId || !secret) {
    return (
      <AuthPageLayout>
        <InvalidLinkCard
          description="Linket til at nulstille din adgangskode mangler oplysninger. Åbn linket fra e-mailen igen, eller bed om et nyt."
          title="Ugyldigt link"
        />
      </AuthPageLayout>
    );
  }

  if (linkExpired) {
    return (
      <AuthPageLayout>
        <InvalidLinkCard
          description="Linket er udløbet eller allerede brugt. Links til at nulstille adgangskoden virker i 1 time og kun én gang."
          title="Linket er udløbet"
        />
      </AuthPageLayout>
    );
  }

  const submitNewPassword = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);

    if (passwordTooShort || passwordsDiffer) return;

    updateRecovery.mutate(
      { userId, secret, password },
      {
        onSuccess: () => {
          const state: LoginLocationState = { passwordReset: true };
          navigate("/login", { replace: true, state });
        },
        onError: (error) => {
          if (
            error instanceof AppwriteException &&
            INVALID_LINK_ERROR_TYPES.has(error.type)
          ) {
            setLinkExpired(true);
            return;
          }
          // Other errors are mostly password policy failures (for example a
          // reused or common password), and Appwrite's message explains them.
          toast.error(
            error instanceof AppwriteException
              ? error.message
              : "Vi kunne ikke opdatere din adgangskode. Prøv igen om lidt.",
          );
        },
      },
    );
  };

  const showTooShortError = submitted && passwordTooShort;
  const showMismatchError = submitted && !passwordTooShort && passwordsDiffer;

  return (
    <AuthPageLayout>
      <Card className="shadow-sm">
        <CardHeader className="gap-2">
          <CardTitle className="text-2xl">Vælg en ny adgangskode</CardTitle>
          <CardDescription>
            Du bruger den nye adgangskode, næste gang du logger ind.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form
            className="flex flex-col gap-5"
            noValidate
            onSubmit={submitNewPassword}
          >
            <FieldGroup>
              <Field data-invalid={showTooShortError || undefined}>
                <FieldLabel htmlFor="reset-password">
                  Ny adgangskode
                </FieldLabel>
                <div className="relative">
                  <Input
                    aria-describedby="reset-password-hint"
                    aria-invalid={showTooShortError || undefined}
                    autoComplete="new-password"
                    autoFocus
                    className="pr-11"
                    id="reset-password"
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Indtast ny adgangskode"
                    type={showPassword ? "text" : "password"}
                    value={password}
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
                {showTooShortError ? (
                  <FieldError>
                    Adgangskoden skal være mindst {MIN_PASSWORD_LENGTH} tegn.
                  </FieldError>
                ) : (
                  <FieldDescription id="reset-password-hint">
                    Mindst {MIN_PASSWORD_LENGTH} tegn.
                  </FieldDescription>
                )}
              </Field>
              <Field data-invalid={showMismatchError || undefined}>
                <FieldLabel htmlFor="reset-password-confirm">
                  Gentag adgangskode
                </FieldLabel>
                <Input
                  aria-invalid={showMismatchError || undefined}
                  autoComplete="new-password"
                  id="reset-password-confirm"
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  placeholder="Skriv adgangskoden igen"
                  type={showPassword ? "text" : "password"}
                  value={confirmPassword}
                />
                {showMismatchError && (
                  <FieldError>Adgangskoderne er ikke ens.</FieldError>
                )}
              </Field>
            </FieldGroup>
            <Button
              className="min-h-11 w-full rounded-xl"
              disabled={updateRecovery.isPending}
              type="submit"
            >
              {updateRecovery.isPending ? "Gemmer…" : "Gem ny adgangskode"}{" "}
              <ArrowRight aria-hidden="true" data-icon="inline-end" />
            </Button>
          </form>
        </CardContent>
      </Card>
    </AuthPageLayout>
  );
};
