import { Link } from "react-router";
import {
  ArrowLeft,
  Building2,
  CalendarDays,
  ClipboardCheck,
  Clock3,
  Fence,
  History,
  Image as ImageIcon,
  MapPin,
  UsersRound,
} from "lucide-react";
import { useCheckPhotoUrl } from "@/api/checks/getCheckPhotoUrl/useCheckPhotoUrl";
import {
  AreaStatusBadge,
  areaStatusStyles,
} from "@/components/areaStatusBadge";
import type { Area } from "@/types/Area";
import type { Check } from "@/types/Check";
import {
  formatDayLong,
  formatDayPhrase,
  formatDayShort,
  formatTime,
  toDayKey,
  todayKey,
} from "@/utils/day";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

type AreaDetailViewProps = {
  area: Area;
  /** The area's checks, newest first. */
  checks: Check[];
};

const getInitials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

function formatRegistered(check: Check) {
  const registeredDay = toDayKey(new Date(check.$createdAt));
  const time = formatTime(check.$createdAt);
  return registeredDay === check.date
    ? `kl. ${time}`
    : `${formatDayPhrase(registeredDay)} kl. ${time}`;
}

export function AreaDetailView({ area, checks }: AreaDetailViewProps) {
  const photoUrl = useCheckPhotoUrl();
  // `checks` is ordered by registration; a backdated check can be registered
  // after a newer day's check, so pick the latest by day first.
  const latestCheck = checks.reduce<Check | undefined>(
    (latest, check) => (!latest || check.date > latest.date ? check : latest),
    undefined,
  );
  const todaysCheck = checks.find((check) => check.date === todayKey());
  const AreaIcon = area.kind === "Fold" ? Fence : Building2;

  return (
    <div className="flex flex-col gap-6 sm:gap-7">
      <section className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col items-start gap-3">
          <Link
            className="inline-flex min-h-9 items-center gap-2 rounded-lg pr-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            to="/farm"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            Alle områder
          </Link>
          <p className="flex items-center gap-1.5 text-sm font-medium text-primary">
            <MapPin aria-hidden="true" className="size-4" />
            Grantoftegaard · Pederstrup
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <AreaIcon aria-hidden="true" className="size-5" />
            </span>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              {area.name}
            </h1>
            <Badge variant="secondary">{area.kind}</Badge>
          </div>
          <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
            {area.description ? `${area.description} · ` : ""}Se tidligere
            statusser, noter, billeder og hvem der udførte hvert tjek.
          </p>
        </div>
        <Link
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          to="/check-in"
        >
          <ClipboardCheck aria-hidden="true" className="size-4" />
          Gå til dagens tjek
        </Link>
      </section>

      <section
        aria-label={`Nøgletal for ${area.name}`}
        className="grid grid-cols-2 gap-3 sm:grid-cols-3"
      >
        <Card>
          <CardContent className="flex-row items-center justify-between gap-3 p-4">
            <div>
              <p className="text-sm text-muted-foreground">Dyr i området</p>
              <p className="mt-1 text-2xl font-semibold">{area.animalCount}</p>
            </div>
            <span className="flex size-10 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground">
              <UsersRound aria-hidden="true" className="size-5" />
            </span>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex-row items-center justify-between gap-3 p-4">
            <div>
              <p className="text-sm text-muted-foreground">Tidligere tjek</p>
              <p className="mt-1 text-2xl font-semibold">{checks.length}</p>
            </div>
            <span className="flex size-10 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <History aria-hidden="true" className="size-5" />
            </span>
          </CardContent>
        </Card>
        <Card className="col-span-2 sm:col-span-1">
          <CardContent className="flex-row items-center justify-between gap-3 p-4">
            <div>
              <p className="text-sm text-muted-foreground">Seneste tjek</p>
              <p className="mt-1 text-lg font-semibold">
                {latestCheck ? formatDayShort(latestCheck.date) : "Intet endnu"}
              </p>
            </div>
            <span className="flex size-10 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground">
              <CalendarDays aria-hidden="true" className="size-5" />
            </span>
          </CardContent>
        </Card>
      </section>

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        <Card>
          <CardHeader className="gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle className="text-lg">Tjekhistorik</CardTitle>
              <CardDescription className="mt-1">
                Nyeste registreringer vises først. Registreringer kan ikke
                ændres eller slettes.
              </CardDescription>
            </div>
            <Badge variant="secondary">
              {checks.length}{" "}
              {checks.length === 1 ? "registrering" : "registreringer"}
            </Badge>
          </CardHeader>
          <CardContent className="flex flex-col gap-3 pt-0">
            {checks.length > 0 ? (
              checks.map((check) => (
                <article
                  className={`rounded-2xl border border-l-4 p-4 sm:p-5 ${areaStatusStyles[check.status].border}`}
                  key={check.$id}
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-semibold text-secondary-foreground"
                      >
                        {getInitials(check.checkedByName)}
                      </span>
                      <div className="min-w-0">
                        <p className="font-semibold">{check.checkedByName}</p>
                        <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
                          <span className="inline-flex items-center gap-1.5">
                            <CalendarDays
                              aria-hidden="true"
                              className="size-3.5"
                            />
                            <time dateTime={check.date}>
                              {formatDayLong(check.date)}
                            </time>
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1.5">
                            <Clock3 aria-hidden="true" className="size-3.5" />
                            <time dateTime={check.$createdAt}>
                              Registreret {formatRegistered(check)}
                            </time>
                          </span>
                        </div>
                      </div>
                    </div>
                    <AreaStatusBadge
                      className="self-start"
                      status={check.status}
                    />
                  </div>

                  <p
                    className={`mt-4 text-sm leading-relaxed ${check.notes ? "text-foreground" : "text-muted-foreground"}`}
                  >
                    {check.notes ?? "Ingen noter til dette tjek."}
                  </p>

                  {check.latitude != null && check.longitude != null && (
                    <p className="mt-3 flex items-center gap-1.5 text-xs text-primary">
                      <MapPin aria-hidden="true" className="size-3.5" />
                      GPS · {check.latitude.toFixed(5)},{" "}
                      {check.longitude.toFixed(5)}
                      {check.accuracyMeters != null &&
                        ` · nøjagtighed ±${Math.round(check.accuracyMeters)} m`}
                    </p>
                  )}

                  {check.photoIds.length > 0 ? (
                    <div
                      aria-label={`Billeder fra tjek udført af ${check.checkedByName}`}
                      className="mt-4 grid gap-3 sm:grid-cols-2"
                      role="group"
                    >
                      {check.photoIds.map((photoId, index) => (
                        <figure
                          className="overflow-hidden rounded-xl border bg-muted/30"
                          key={photoId}
                        >
                          <img
                            alt={`Billede ${index + 1} fra tjek af ${area.name}`}
                            className="aspect-[16/10] w-full object-cover"
                            loading="lazy"
                            src={photoUrl(photoId)}
                          />
                        </figure>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-4 inline-flex items-center gap-2 text-xs text-muted-foreground">
                      <ImageIcon aria-hidden="true" className="size-3.5" />
                      Ingen billeder vedhæftet
                    </p>
                  )}
                </article>
              ))
            ) : (
              <div className="rounded-xl border border-dashed px-5 py-10 text-center">
                <History
                  aria-hidden="true"
                  className="mx-auto size-7 text-muted-foreground"
                />
                <p className="mt-3 font-medium">Ingen tidligere tjek</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Der vises registreringer her, når området er blevet tjekket.
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        <aside className="flex flex-col gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Om området</CardTitle>
              <CardDescription>Aktuel oversigt</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-muted-foreground">
                  Status i dag
                </span>
                <AreaStatusBadge status={todaysCheck?.status ?? "unchecked"} />
              </div>
              <Separator />
              <dl className="flex flex-col gap-3 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-muted-foreground">Type</dt>
                  <dd className="font-medium">{area.kind}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-muted-foreground">Tilknyttede dyr</dt>
                  <dd className="font-medium">{area.animalCount}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-muted-foreground">Tjekket i dag</dt>
                  <dd className="font-medium">
                    {todaysCheck
                      ? `kl. ${formatTime(todaysCheck.$createdAt)}`
                      : "Nej"}
                  </dd>
                </div>
              </dl>
              {latestCheck?.notes && (
                <>
                  <Separator />
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">
                      Seneste note
                    </p>
                    <p className="mt-2 text-sm leading-relaxed">
                      {latestCheck.notes}
                    </p>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
