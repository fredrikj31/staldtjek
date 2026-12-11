import { ThemeToggle } from "@/components/themeToggle";
import { Badge } from "@shadcn-ui/components/ui/badge";
import { Button } from "@shadcn-ui/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@shadcn-ui/components/ui/card";
import { Checkbox } from "@shadcn-ui/components/ui/checkbox";
import { Field, FieldGroup, FieldLabel } from "@shadcn-ui/components/ui/field";
import { Input } from "@shadcn-ui/components/ui/input";
import { ArrowRight, Check, Eye, EyeOff, Sprout } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { toast } from "sonner";

export const LoginRoute = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");

  function submitLogin(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    toast.info(
      "Dette er en klikbar UI-prototype — login er ikke forbundet til en konto.",
    );
    navigate("/dashboard");
  }

  return (
    <main className="flex min-h-dvh flex-col bg-background p-4 sm:p-6 lg:p-8">
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col">
        <header className="flex items-center justify-between">
          <Link className="flex items-center gap-3" to="/dashboard">
            <span className="flex size-10 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
              <Sprout aria-hidden="true" className="size-5" />
            </span>
            <span>
              <span className="block text-base font-semibold tracking-tight">
                Staldtjek
              </span>
              <span className="block text-xs text-muted-foreground">
                Klintgaard
              </span>
            </span>
          </Link>
          <ThemeToggle />
        </header>

        <div className="grid flex-1 items-center gap-10 py-10 lg:grid-cols-[1fr_0.85fr] lg:gap-16 lg:py-16">
          <section className="hidden lg:block">
            <Badge className="rounded-full px-3 py-1" variant="secondary">
              <span className="mr-2 inline-block size-1.5 rounded-full bg-primary" />{" "}
              Ro i stalden, overblik i hverdagen
            </Badge>
            <h1 className="mt-6 max-w-xl text-5xl font-semibold leading-[1.08] tracking-tight xl:text-6xl">
              Alle områder set.
              <br />
              <span className="text-primary">Hver dag.</span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground">
              Staldtjek hjælper dig og dit team med at holde overblik over
              stalde og folde — og samle noter om dyrene dér, hvor de hører til.
            </p>
            <Card className="mt-10 max-w-lg overflow-hidden border-primary/15 bg-primary text-primary-foreground">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div>
                    <CardDescription className="text-primary-foreground/70">
                      Klintgaard · i dag
                    </CardDescription>
                    <CardTitle className="mt-1 text-2xl text-primary-foreground">
                      Områdetjek i dag
                    </CardTitle>
                  </div>
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-primary-foreground/15">
                    <Check aria-hidden="true" className="size-5" />
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="text-4xl font-semibold">4</p>
                    <p className="mt-1 text-sm text-primary-foreground/75">
                      områder på gården
                    </p>
                  </div>
                  <div
                    aria-label="Fire medarbejdere aktive"
                    className="flex -space-x-2"
                  >
                    <span className="flex size-9 items-center justify-center rounded-full border-2 border-primary bg-primary-foreground text-xs font-semibold text-primary">
                      AM
                    </span>
                    <span className="flex size-9 items-center justify-center rounded-full border-2 border-primary bg-primary-foreground/80 text-xs font-semibold text-primary">
                      SN
                    </span>
                    <span className="flex size-9 items-center justify-center rounded-full border-2 border-primary bg-primary-foreground/60 text-xs font-semibold text-primary">
                      MS
                    </span>
                    <span className="flex size-9 items-center justify-center rounded-full border-2 border-primary bg-primary-foreground/30 text-xs font-semibold text-primary-foreground">
                      +2
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
            <p className="mt-7 flex items-center gap-2 text-sm text-muted-foreground">
              <Check aria-hidden="true" className="size-4 text-primary" />{" "}
              Bygget til en travl hverdag — også når du er på farten.
            </p>
          </section>

          <section className="mx-auto w-full max-w-md">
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
                      <FieldLabel htmlFor="login-email">
                        E-mailadresse
                      </FieldLabel>
                      <Input
                        autoComplete="email"
                        id="login-email"
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder="navn@gård.dk"
                        required
                        type="email"
                        value={email}
                      />
                    </Field>
                    <Field>
                      <div className="flex items-center justify-between gap-2">
                        <FieldLabel htmlFor="login-password">
                          Adgangskode
                        </FieldLabel>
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
                        />
                        <Button
                          aria-label={
                            showPassword
                              ? "Skjul adgangskode"
                              : "Vis adgangskode"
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
                  <Field
                    className="items-center gap-2"
                    orientation="horizontal"
                  >
                    <Checkbox id="remember-me" />
                    <FieldLabel
                      className="cursor-pointer"
                      htmlFor="remember-me"
                    >
                      Husk mig på denne enhed
                    </FieldLabel>
                  </Field>
                  <Button className="min-h-11 w-full rounded-xl" type="submit">
                    Log ind{" "}
                    <ArrowRight aria-hidden="true" data-icon="inline-end" />
                  </Button>
                </form>
                <p className="mt-5 rounded-xl bg-muted/60 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
                  Prototype: formularen viser kun brugerfladen og opretter ikke
                  en rigtig session.
                </p>
              </CardContent>
            </Card>
            <p className="mt-5 text-center text-xs text-muted-foreground">
              Brug for adgang? Kontakt gårdens administrator.
            </p>
          </section>
        </div>
        <footer className="flex items-center justify-between border-t pt-4 text-xs text-muted-foreground">
          <span>© 2026 Staldtjek</span>
          <span>En roligere hverdag på gården</span>
        </footer>
      </div>
    </main>
  );
};
