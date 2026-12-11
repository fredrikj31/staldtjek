import { Link } from "react-router"
import { ArrowLeft, Building2, CalendarDays, ClipboardCheck, Clock3, Fence, History, Image as ImageIcon, MapPin, UsersRound } from "lucide-react"
import { AreaStatusBadge, areaStatusStyles } from "@/components/areaStatusBadge"
import type { MockAreaCheckIn } from "@/components/mockAreaHistory"
import type { FarmArea } from "@/components/sampleData"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

type AreaDetailViewProps = {
  area: FarmArea
  checkIns: MockAreaCheckIn[]
}

const dateFormatter = new Intl.DateTimeFormat("da-DK", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Europe/Copenhagen",
})

const shortDateFormatter = new Intl.DateTimeFormat("da-DK", {
  day: "numeric",
  month: "short",
  timeZone: "Europe/Copenhagen",
})

const timeFormatter = new Intl.DateTimeFormat("da-DK", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Europe/Copenhagen",
})

function formatDate(date: string) {
  return dateFormatter.format(new Date(date))
}

function formatShortDate(date: string) {
  return shortDateFormatter.format(new Date(date))
}

function formatTime(date: string) {
  return timeFormatter.format(new Date(date))
}

export function AreaDetailView({ area, checkIns }: AreaDetailViewProps) {
  const latestCheckIn = checkIns[0]
  const AreaIcon = area.kind === "Fold" ? Fence : Building2

  return (
    <div className="flex flex-col gap-6 sm:gap-7">
      <section className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col items-start gap-3">
          <Link className="inline-flex min-h-9 items-center gap-2 rounded-lg pr-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" to="/farm">
            <ArrowLeft aria-hidden="true" className="size-4" />
            Alle områder
          </Link>
          <p className="flex items-center gap-1.5 text-sm font-medium text-primary"><MapPin aria-hidden="true" className="size-4" />Klintgaard · Hinnerup</p>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary"><AreaIcon aria-hidden="true" className="size-5" /></span>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{area.name}</h1>
            <Badge variant="secondary">{area.kind}</Badge>
            <Badge className="gap-1.5" variant="outline"><History aria-hidden="true" data-icon="inline-start" />Eksempelhistorik</Badge>
          </div>
          <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">{area.note} · Se tidligere statusser, noter, billeder og hvem der udførte hvert tjek.</p>
        </div>
        <Link className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" to="/check-in">
          <ClipboardCheck aria-hidden="true" className="size-4" />
          Gå til dagens tjek
        </Link>
      </section>

      <section aria-label={`Nøgletal for ${area.name}`} className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <Card>
          <CardContent className="flex-row items-center justify-between gap-3 p-4">
            <div><p className="text-sm text-muted-foreground">Dyr i området</p><p className="mt-1 text-2xl font-semibold">{area.animalCount}</p></div>
            <span className="flex size-10 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground"><UsersRound aria-hidden="true" className="size-5" /></span>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex-row items-center justify-between gap-3 p-4">
            <div><p className="text-sm text-muted-foreground">Tidligere tjek</p><p className="mt-1 text-2xl font-semibold">{checkIns.length}</p></div>
            <span className="flex size-10 items-center justify-center rounded-2xl bg-primary/10 text-primary"><History aria-hidden="true" className="size-5" /></span>
          </CardContent>
        </Card>
        <Card className="col-span-2 sm:col-span-1">
          <CardContent className="flex-row items-center justify-between gap-3 p-4">
            <div><p className="text-sm text-muted-foreground">Seneste tjek</p><p className="mt-1 text-lg font-semibold">{latestCheckIn ? formatShortDate(latestCheckIn.checkedAt) : "Intet endnu"}</p></div>
            <span className="flex size-10 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground"><CalendarDays aria-hidden="true" className="size-5" /></span>
          </CardContent>
        </Card>
      </section>

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        <Card>
          <CardHeader className="gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div><CardTitle className="text-lg">Tjekhistorik</CardTitle><CardDescription className="mt-1">Nyeste registreringer vises først.</CardDescription></div>
            <Badge variant="secondary">{checkIns.length} {checkIns.length === 1 ? "registrering" : "registreringer"}</Badge>
          </CardHeader>
          <CardContent className="flex flex-col gap-3 pt-0">
            {checkIns.length > 0 ? checkIns.map((checkIn) => (
              <article className={`rounded-2xl border border-l-4 p-4 sm:p-5 ${areaStatusStyles[checkIn.status].border}`} key={checkIn.id}>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-3">
                    <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-semibold text-secondary-foreground">{checkIn.initials}</span>
                    <div className="min-w-0">
                      <p className="font-semibold">{checkIn.personName}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">{checkIn.personRole}</p>
                      <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
                        <span className="inline-flex items-center gap-1.5"><CalendarDays aria-hidden="true" className="size-3.5" /><time dateTime={checkIn.checkedAt}>{formatDate(checkIn.checkedAt)}</time></span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1.5"><Clock3 aria-hidden="true" className="size-3.5" />{formatTime(checkIn.checkedAt)}</span>
                      </div>
                    </div>
                  </div>
                  <AreaStatusBadge className="self-start" status={checkIn.status} />
                </div>

                <p className="mt-4 text-sm leading-relaxed text-foreground">{checkIn.description}</p>

                {checkIn.photos.length > 0 ? (
                  <div aria-label={`Billeder fra tjek udført af ${checkIn.personName}`} className="mt-4 grid gap-3 sm:grid-cols-2" role="group">
                    {checkIn.photos.map((photo) => (
                      <figure className="overflow-hidden rounded-xl border bg-muted/30" key={photo.src}>
                        <img alt={photo.alt} className="aspect-[16/10] w-full object-cover" loading="lazy" src={photo.src} />
                        <figcaption className="flex items-center gap-2 px-3 py-2 text-xs text-muted-foreground"><ImageIcon aria-hidden="true" className="size-3.5 shrink-0" />{photo.caption}</figcaption>
                      </figure>
                    ))}
                  </div>
                ) : (
                  <p className="mt-4 inline-flex items-center gap-2 text-xs text-muted-foreground"><ImageIcon aria-hidden="true" className="size-3.5" />Ingen billeder vedhæftet</p>
                )}
              </article>
            )) : (
              <div className="rounded-xl border border-dashed px-5 py-10 text-center">
                <History aria-hidden="true" className="mx-auto size-7 text-muted-foreground" />
                <p className="mt-3 font-medium">Ingen tidligere tjek</p>
                <p className="mt-1 text-sm text-muted-foreground">Der vises registreringer her, når området er blevet tjekket.</p>
              </div>
            )}
          </CardContent>
        </Card>

        <aside className="flex flex-col gap-4">
          <Card>
            <CardHeader><CardTitle className="text-base">Om området</CardTitle><CardDescription>Aktuel oversigt</CardDescription></CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-3"><span className="text-sm text-muted-foreground">Aktuel status</span><AreaStatusBadge status={area.status} /></div>
              <Separator />
              <dl className="flex flex-col gap-3 text-sm">
                <div className="flex items-center justify-between gap-3"><dt className="text-muted-foreground">Type</dt><dd className="font-medium">{area.kind}</dd></div>
                <div className="flex items-center justify-between gap-3"><dt className="text-muted-foreground">Tilknyttede dyr</dt><dd className="font-medium">{area.animalCount}</dd></div>
                <div className="flex items-center justify-between gap-3"><dt className="text-muted-foreground">Seneste status</dt><dd className="font-medium">{area.checkedToday ? area.lastCheck : "Ikke tjekket i dag"}</dd></div>
              </dl>
              {area.animalNotes && <><Separator /><div><p className="text-xs font-medium text-muted-foreground">Seneste områdenote</p><p className="mt-2 text-sm leading-relaxed">{area.animalNotes}</p></div></>}
            </CardContent>
          </Card>
          <p className="rounded-xl bg-muted/50 px-4 py-3 text-xs leading-relaxed text-muted-foreground">Eksempeldata til visning. Billederne er illustrative og ikke faktiske gårdfotos.</p>
        </aside>
      </div>
    </div>
  )
}
