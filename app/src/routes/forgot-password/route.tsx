import { useCreateRecovery } from "@/api/account/createRecovery/useCreateRecovery";
import { AuthPageLayout } from "@/components/authPageLayout";
import { AppwriteException } from "@appwrite.io/react";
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
import { ArrowLeft, ArrowRight, MailCheck } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { toast } from "sonner";

const backToLoginClassName = buttonVariants({
  className: "min-h-11 w-full rounded-xl",
  variant: "outline",
});

export const ForgotPasswordRoute = () => {
  const createRecovery = useCreateRecovery();
  const [email, setEmail] = useState("");
  const [sentTo, setSentTo] = useState<string | null>(null);

  const sendRecoveryEmail = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedEmail = email.trim();
    if (!trimmedEmail) return;

    createRecovery.mutate(trimmedEmail, {
      onSuccess: () => setSentTo(trimmedEmail),
      onError: (error) => {
        // Treat an unknown address like a known one, so the page doesn't
        // reveal which email addresses have an account.
        if (
          error instanceof AppwriteException &&
          error.type === "user_not_found"
        ) {
          setSentTo(trimmedEmail);
          return;
        }
        if (error instanceof AppwriteException && error.code === 429) {
          toast.error(
            "For mange forsøg. Vent et øjeblik, og prøv så igen.",
          );
          return;
        }
        toast.error("Vi kunne ikke sende e-mailen. Prøv igen om lidt.");
      },
    });
  };

  if (sentTo) {
    return (
      <AuthPageLayout>
        <Card className="shadow-sm">
          <CardHeader className="gap-2">
            <span className="mb-2 flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <MailCheck aria-hidden="true" className="size-5" />
            </span>
            <CardTitle className="text-2xl">Tjek din e-mail</CardTitle>
            <CardDescription>
              Hvis der findes en konto for{" "}
              <span className="font-medium text-foreground">{sentTo}</span>,
              har vi sendt et link til at nulstille adgangskoden. Linket
              virker i 1 time.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <Link className={backToLoginClassName} to="/login">
              <ArrowLeft aria-hidden="true" data-icon="inline-start" />
              Tilbage til log ind
            </Link>
            <Button
              className="text-xs"
              onClick={() => {
                createRecovery.reset();
                setSentTo(null);
              }}
              type="button"
              variant="link"
            >
              Fik du ikke en e-mail? Send igen
            </Button>
          </CardContent>
        </Card>
      </AuthPageLayout>
    );
  }

  return (
    <AuthPageLayout>
      <Card className="shadow-sm">
        <CardHeader className="gap-2">
          <CardTitle className="text-2xl">Glemt adgangskode?</CardTitle>
          <CardDescription>
            Skriv din e-mailadresse, så sender vi dig et link til at vælge en
            ny adgangskode.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="flex flex-col gap-5" onSubmit={sendRecoveryEmail}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="forgot-password-email">
                  E-mailadresse
                </FieldLabel>
                <Input
                  autoComplete="email"
                  autoFocus
                  id="forgot-password-email"
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="navn@grantoftegaard.dk"
                  required
                  type="email"
                  value={email}
                />
              </Field>
            </FieldGroup>
            <div className="flex flex-col gap-3">
              <Button
                className="min-h-11 w-full rounded-xl"
                disabled={createRecovery.isPending}
                type="submit"
              >
                {createRecovery.isPending ? "Sender…" : "Send link"}{" "}
                <ArrowRight aria-hidden="true" data-icon="inline-end" />
              </Button>
              <Link className={backToLoginClassName} to="/login">
                <ArrowLeft aria-hidden="true" data-icon="inline-start" />
                Tilbage til log ind
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </AuthPageLayout>
  );
};
