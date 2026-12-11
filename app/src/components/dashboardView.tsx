import { Link } from "react-router";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Check,
  ClipboardCheck,
  MapPin,
  UsersRound,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { AreaStatusBadge } from "@/components/areaStatusBadge";
import { initialAreas } from "@/components/sampleData";
import { useAuth } from "@appwrite.io/react";

export function DashboardView() {
  const { user } = useAuth();
  const attentionAreas = initialAreas.filter(
    (area) => area.status === "attention" || area.status === "concern",
  ).length;
  const totalAnimals = initialAreas.reduce(
    (count, area) => count + area.animalCount,
    0,
  );
  const areasToReview = initialAreas.filter(
    (area) => area.status === "attention" || area.status === "concern",
  );
  const stats = [
    {
      label: "Områder på gården",
      value: initialAreas.length,
      note: "stalde og folde",
      icon: MapPin,
    },
    {
      label: "Dyr på gården",
      value: totalAnimals,
      note: "tilknyttet stalde og folde",
      icon: Activity,
    },
    {
      label: "Kræver opmærksomhed",
      value: attentionAreas,
      note: "se seneste områdenoter",
      icon: AlertTriangle,
    },
  ];

  return (
    <div className="flex flex-col gap-7 sm:gap-8">
      <section>
        <p className="text-sm font-medium text-primary">
          Torsdag · 26. november 2026
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
          Godmorgen, {user?.name.split(" ")[0]}
        </h1>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Få overblik over Klintgaards stalde og folde. Noter og status følger
          området — ikke det enkelte dyr.
        </p>
      </section>

      <section aria-label="Områdetjek" className="grid gap-4">
        <Card className="overflow-hidden border-primary/15 bg-primary text-primary-foreground shadow-sm">
          <CardHeader className="gap-1 pb-3">
            <div className="flex items-center gap-2 text-primary-foreground/75">
              <span className="flex size-8 items-center justify-center rounded-xl bg-primary-foreground/15">
                <ClipboardCheck aria-hidden="true" className="size-4" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.14em]">
                Områdetjek
              </span>
            </div>
            <CardTitle className="mt-3 text-2xl text-primary-foreground sm:text-3xl">
              Tjek ét område ad gangen
            </CardTitle>
            <CardDescription className="max-w-2xl text-primary-foreground/75">
              Vælg præcis den stald eller fold, du besøger. Hvert områdes tjek
              kan registreres og opdateres uafhængigt af de andre.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-2">
            <Link
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary-foreground px-4 text-sm font-semibold text-primary transition-opacity hover:opacity-90"
              to="/check-in"
            >
              Vælg område <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </CardContent>
        </Card>
      </section>

      <section
        aria-label="Nøgletal"
        className="grid grid-cols-2 gap-3 sm:grid-cols-3"
      >
        {stats.map(({ label, value, note, icon: Icon }) => (
          <Card className="min-w-0" key={label}>
            <CardContent className="flex-row items-center justify-between gap-3 p-4 sm:p-5">
              <div className="min-w-0">
                <p className="text-sm text-muted-foreground">{label}</p>
                <p className="mt-1 text-2xl font-semibold tracking-tight">
                  {value}
                </p>
                <p className="mt-1 truncate text-xs text-muted-foreground">
                  {note}
                </p>
              </div>
              <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Icon aria-hidden="true" className="size-5" />
              </span>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-[minmax(0,1.3fr)_minmax(280px,0.7fr)]">
        <Card>
          <CardHeader className="flex-row items-center justify-between gap-3">
            <div>
              <CardTitle className="text-base">
                Områder, der kræver opmærksomhed
              </CardTitle>
              <CardDescription className="mt-1">
                Status og seneste note fra hvert område
              </CardDescription>
            </div>
            <CardAction>
              <Link
                className="inline-flex min-h-9 items-center gap-1 rounded-lg px-2 text-sm font-medium text-primary hover:bg-muted"
                to="/check-in"
              >
                Se alle <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </CardAction>
          </CardHeader>
          <CardContent className="flex flex-col gap-1">
            {areasToReview.map((area) => (
              <div
                className="flex items-center gap-3 rounded-xl px-2 py-3 transition-colors hover:bg-muted/60"
                key={area.id}
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                  <MapPin aria-hidden="true" className="size-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{area.name}</p>
                  <p className="mt-0.5 truncate text-xs text-muted-foreground">
                    {area.animalNotes ||
                      "Ingen note er registreret for dette område."}
                  </p>
                </div>
                <AreaStatusBadge
                  className="hidden sm:inline-flex"
                  status={area.status}
                />
                <Link
                  aria-label={`Gå til tjek af ${area.name}`}
                  className="flex size-9 shrink-0 items-center justify-center rounded-xl text-muted-foreground hover:bg-background hover:text-foreground"
                  to="/check-in"
                >
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Seneste aktivitet</CardTitle>
            <CardDescription>Hold dig opdateret på gården</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-5">
            {[
              {
                initials: "SN",
                name: "Sofie Nielsen",
                action: "tjekkede Malkestalden",
                time: "for 24 min siden",
              },
              {
                initials: "LP",
                name: "Line Pedersen",
                action: "tilføjede en note til Nordfolden",
                time: "for 1 time siden",
              },
              {
                initials: "MS",
                name: "Mikkel Sørensen",
                action: "tjekkede Kalvehuset",
                time: "i går, 17.42",
              },
            ].map((item) => (
              <div className="flex items-start gap-3" key={item.name}>
                <Avatar className="size-9">
                  <AvatarFallback className="bg-secondary text-xs font-semibold">
                    {item.initials}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 pt-0.5">
                  <p className="text-sm leading-snug">
                    <span className="font-medium">{item.name}</span>{" "}
                    {item.action}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {item.time}
                  </p>
                </div>
              </div>
            ))}
            <Link
              className={buttonVariants({
                variant: "outline",
                className: "mt-1 min-h-10 w-full",
              })}
              to="/users"
            >
              <UsersRound aria-hidden="true" data-icon="inline-start" /> Se
              gårdens team{" "}
              <ArrowRight aria-hidden="true" data-icon="inline-end" />
            </Link>
          </CardContent>
        </Card>
      </section>

      <div className="flex items-center justify-center gap-2 pb-1 text-xs text-muted-foreground">
        <Check aria-hidden="true" className="size-3.5 text-primary" />{" "}
        Områdernes status opdateret for 2 minutter siden
      </div>
    </div>
  );
}
