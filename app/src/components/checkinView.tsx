import { useMemo, useState } from "react"
import { Link } from "react-router"
import { Building2, Fence, History, Image, Loader2, MapPin } from "lucide-react"
import { toast } from "sonner"
import { useListAreas } from "@/api/areas/listAreas/useListAreas"
import { useCreateCheck } from "@/api/checks/createCheck/useCreateCheck"
import { useCheckPhotoUrl } from "@/api/checks/getCheckPhotoUrl/useCheckPhotoUrl"
import { useListChecksByDate } from "@/api/checks/listChecksByDate/useListChecksByDate"
import { AreaCheckInDialog } from "@/components/areaCheckinDialog"
import { AreaStatusBadge, areaStatusStyles } from "@/components/areaStatusBadge"
import type { Area } from "@/types/Area"
import type { Check, CheckInput } from "@/types/Check"
import { formatDayLong, formatDayPhrase, formatTime, latestCheckByArea, toDayKey, todayKey } from "@/utils/day"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

function describeCheck(check: Check) {
  const registeredDay = toDayKey(new Date(check.$createdAt))
  const registered = registeredDay === check.date
    ? `kl. ${formatTime(check.$createdAt)}`
    : `${formatDayPhrase(registeredDay)} kl. ${formatTime(check.$createdAt)}`
  return `Tjekket af ${check.checkedByName} · registreret ${registered}`
}

export function CheckinView() {
  const today = todayKey()
  const [selectedDay, setSelectedDay] = useState(today)
  const [selectedArea, setSelectedArea] = useState<Area | null>(null)
  const areasQuery = useListAreas()
  const checksQuery = useListChecksByDate(selectedDay)
  const createCheck = useCreateCheck()
  const photoUrl = useCheckPhotoUrl()

  const areas = areasQuery.data ?? []
  const latestChecks = useMemo(() => latestCheckByArea(checksQuery.data ?? []), [checksQuery.data])
  const checkedCount = areas.filter((area) => latestChecks.has(area.$id)).length
  const isToday = selectedDay === today

  function saveCheckIn(input: CheckInput) {
    if (!selectedArea) return
    const areaName = selectedArea.name
    createCheck.mutate(input, {
      onSuccess: () => {
        toast.success(`${areaName} er tjekket ${formatDayPhrase(input.date)}`)
        setSelectedArea(null)
        // Show the day the check was registered for.
        setSelectedDay(input.date)
      },
      // The dialog stays open, so nothing the user filled in is lost.
      onError: () =>
        toast.error(
          navigator.onLine
            ? "Tjekket kunne ikke gemmes. Prøv igen."
            : "Ingen internetforbindelse – tjekket er ikke gemt. Prøv igen, når du har forbindelse.",
        ),
    })
  }

  return (
    <div className="flex flex-col gap-6 sm:gap-7">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-primary">{formatDayLong(selectedDay)}</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Vælg et område</h1>
          <p className="mt-2 max-w-xl text-sm text-muted-foreground sm:text-base">Registrér et tjek på det område, du besøger. GPS-positionen gemmes sammen med tjekket — uden faste markører eller radiuskrav.</p>
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-muted-foreground" htmlFor="checkin-day">Vis tjek for dagen</label>
          <div className="flex items-center gap-2">
            <Input
              className="h-10 sm:w-44"
              id="checkin-day"
              max={today}
              onChange={(event) => event.target.value && setSelectedDay(event.target.value)}
              type="date"
              value={selectedDay}
            />
            {!isToday && <Button className="min-h-10" onClick={() => setSelectedDay(today)} type="button" variant="outline">I dag</Button>}
          </div>
        </div>
      </section>

      {areasQuery.isLoading || checksQuery.isLoading ? (
        <p className="flex items-center justify-center gap-2 py-10 text-sm text-muted-foreground">
          <Loader2 aria-hidden="true" className="size-4 animate-spin" />
          Henter områder…
        </p>
      ) : areasQuery.isError || checksQuery.isError ? (
        <p className="py-10 text-center text-sm text-destructive">Områderne kunne ikke hentes. Prøv at genindlæse siden.</p>
      ) : !areas.length ? (
        <p className="py-10 text-center text-sm text-muted-foreground">Der er endnu ingen områder at tjekke.</p>
      ) : (
        <>
          <p className="text-sm text-muted-foreground"><span className="font-medium text-foreground">{checkedCount} af {areas.length}</span> områder tjekket {formatDayPhrase(selectedDay)}</p>
          <section aria-label="Områder på gården" className="grid gap-3 xl:grid-cols-2">
            {areas.map((area) => {
              const check = latestChecks.get(area.$id)
              const status = check?.status ?? "unchecked"
              return (
                <article className={`flex flex-col gap-4 rounded-2xl border border-l-4 bg-card p-4 transition-colors sm:p-5 ${areaStatusStyles[status].border}`} key={area.$id}>
                  <div className="flex items-start gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
                      {area.kind === "Fold" ? <Fence aria-hidden="true" className="size-5" /> : <Building2 aria-hidden="true" className="size-5" />}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2"><h2 className="text-base font-semibold">{area.name}</h2><Badge variant="secondary">{area.kind}</Badge></div>
                      <p className="mt-1 text-xs text-muted-foreground">{area.description ? `${area.description} · ` : ""}{`${area.animalCount} dyr`}</p>
                    </div>
                    <AreaStatusBadge status={status} />
                  </div>

                  {check?.notes ? <p className="rounded-xl bg-muted/60 px-3 py-2.5 text-sm leading-relaxed">{check.notes}</p> : <p className="text-sm text-muted-foreground">{check ? "Ingen noter til dette tjek." : "Ingen noter er registreret for dette område."}</p>}
                  {check?.latitude != null && check.longitude != null && <p className="flex items-center gap-1.5 text-xs text-primary"><MapPin aria-hidden="true" className="size-3.5" />GPS gemt · {check.latitude.toFixed(5)}, {check.longitude.toFixed(5)}{check.accuracyMeters != null && ` · nøjagtighed ±${Math.round(check.accuracyMeters)} m`}</p>}
                  {check && check.photoIds.length > 0 && <div aria-label={`Billeder fra tjek af ${area.name}`} className="flex gap-2 overflow-x-auto" role="group">{check.photoIds.map((photoId, index) => <img alt={`Billede ${index + 1} fra tjek af ${area.name}`} className="size-16 shrink-0 rounded-lg border object-cover" key={photoId} loading="lazy" src={photoUrl(photoId)} />)}</div>}

                  <div className="flex flex-col gap-3 border-t pt-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-muted-foreground">{check ? describeCheck(check) : isToday ? "Ikke tjekket i dag" : "Ikke tjekket denne dag"}{check && check.photoIds.length > 0 && <span className="ml-2 inline-flex items-center gap-1"><Image aria-hidden="true" className="size-3.5" />{check.photoIds.length}</span>}</p>
                    <div className="flex items-center gap-2">
                      <Link className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl px-3 text-sm font-medium text-primary transition-colors hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" to={`/farm/${area.$id}`}><History aria-hidden="true" className="size-4" />Historik</Link>
                      <Button className="min-h-10 flex-1 rounded-xl sm:flex-none" onClick={() => setSelectedArea(area)} type="button" variant="outline">
                        {check ? "Tjek igen" : "Registrér tjek"}
                      </Button>
                    </div>
                  </div>
                </article>
              )
            })}
          </section>
        </>
      )}
      <p className="text-center text-xs text-muted-foreground">Hvert tjek gemmes i områdets historik, så man altid kan se, hvem der har tjekket hvad og hvornår.</p>
      <AreaCheckInDialog
        area={selectedArea}
        key={selectedArea?.$id ?? "closed"}
        defaultDate={selectedDay}
        isSaving={createCheck.isPending}
        latestCheck={selectedArea ? latestChecks.get(selectedArea.$id) : undefined}
        onClose={() => setSelectedArea(null)}
        onSave={saveCheckIn}
      />
    </div>
  )
}
