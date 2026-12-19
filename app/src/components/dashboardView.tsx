import { useMemo } from "react";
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
import { useListAreas } from "@/api/areas/listAreas/useListAreas";
import { useListChecksByDate } from "@/api/checks/listChecksByDate/useListChecksByDate";
import { useListRecentChecks } from "@/api/checks/listRecentChecks/useListRecentChecks";
import {
  formatDayLong,
  formatDayPhrase,
  formatRelative,
  formatTime,
  latestCheckByArea,
  toDayKey,
  todayKey,
} from "@/utils/day";
import { useAuth } from "@appwrite.io/react";

const getInitials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

export function DashboardView() {
  const { user } = useAuth();
  const today = todayKey();
  const { data: areas = [] } = useListAreas();
  const todaysChecksQuery = useListChecksByDate(today);
  const { data: recentChecks = [], isLoading: recentLoading } =
    useListRecentChecks();

  const latestChecks = useMemo(
    () => latestCheckByArea(todaysChecksQuery.data ?? []),
    [todaysChecksQuery.data],
  );
  const areaNames = useMemo(
    () => new Map(areas.map((area) => [area.$id, area.name])),
    [areas],
  );

  const areasToReview = areas.filter((area) => {
    const status = latestChecks.get(area.$id)?.status;
    return status === "attention" || status === "concern";
  });
  const checkedToday = areas.filter((area) =>
    latestChecks.has(area.$id),
  ).length;
  const totalAnimals = areas.reduce(
    (count, area) => count + area.animalCount,
    0,
  );
  const stats = [
    {
      label: "Områder på gården",
      value: areas.length,
      note: `${checkedToday} tjekket i dag`,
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
      value: areasToReview.length,
      note: "se seneste områdenoter",
      icon: AlertTriangle,
    },
  ];

  return (
    <div className="flex flex-col gap-7 sm:gap-8">
      <section>
        <p className="text-sm font-medium text-primary">
          {formatDayLong(today)}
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
                Status og seneste note fra dagens tjek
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
            {areasToReview.length === 0 && (
              <p className="px-2 py-6 text-center text-sm text-muted-foreground">
                Ingen områder kræver opmærksomhed i dag.
              </p>
            )}
            {areasToReview.map((area) => {
              const check = latestChecks.get(area.$id);
              return (
                <div
                  className="flex items-center gap-3 rounded-xl px-2 py-3 transition-colors hover:bg-muted/60"
                  key={area.$id}
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                    <MapPin aria-hidden="true" className="size-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{area.name}</p>
                    <p className="mt-0.5 truncate text-xs text-muted-foreground">
                      {check?.notes ||
                        "Ingen note er registreret for dette område."}
                    </p>
                  </div>
                  <AreaStatusBadge
                    className="hidden sm:inline-flex"
                    status={check?.status ?? "unchecked"}
                  />
                  <Link
                    aria-label={`Se historik for ${area.name}`}
                    className="flex size-9 shrink-0 items-center justify-center rounded-xl text-muted-foreground hover:bg-background hover:text-foreground"
                    to={`/farm/${area.$id}`}
                  >
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                </div>
              );
            })}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Seneste aktivitet</CardTitle>
            <CardDescription>Hold dig opdateret på gården</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-5">
            {!recentLoading && recentChecks.length === 0 && (
              <p className="text-sm text-muted-foreground">
                Der er endnu ikke registreret nogen tjek.
              </p>
            )}
            {recentChecks.map((check) => {
              const backdated =
                check.date !== toDayKey(new Date(check.$createdAt));
              return (
                <div className="flex items-start gap-3" key={check.$id}>
                  <Avatar className="size-9">
                    <AvatarFallback className="bg-secondary text-xs font-semibold">
                      {getInitials(check.checkedByName)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 pt-0.5">
                    <p className="text-sm leading-snug">
                      <span className="font-medium">
                        {check.checkedByName}
                      </span>{" "}
                      tjekkede{" "}
                      <Link
                        className="font-medium hover:underline"
                        to={`/farm/${check.areaId}`}
                      >
                        {areaNames.get(check.areaId) ?? "et slettet område"}
                      </Link>
                      {backdated && ` ${formatDayPhrase(check.date)}`}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      <time dateTime={check.$createdAt}>
                        {formatRelative(check.$createdAt)}
                      </time>
                    </p>
                  </div>
                  <AreaStatusBadge
                    className="ml-auto hidden shrink-0 sm:inline-flex"
                    status={check.status}
                  />
                </div>
              );
            })}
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

      {todaysChecksQuery.dataUpdatedAt > 0 && (
        <div className="flex items-center justify-center gap-2 pb-1 text-xs text-muted-foreground">
          <Check aria-hidden="true" className="size-3.5 text-primary" />{" "}
          Områdernes status opdateret kl.{" "}
          {formatTime(new Date(todaysChecksQuery.dataUpdatedAt).toISOString())}
        </div>
      )}
    </div>
  );
}
