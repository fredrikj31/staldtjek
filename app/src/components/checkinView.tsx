import { useState } from "react"
import { Link } from "react-router"
import { Building2, Fence, History, Image, MapPin } from "lucide-react"
import { toast } from "sonner"
import { AreaCheckInDialog } from "@/components/areaCheckinDialog"
import { AreaStatusBadge, areaStatusStyles } from "@/components/areaStatusBadge"
import { initialAreas, type FarmArea } from "@/components/sampleData"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

type CheckInDetails = Pick<FarmArea, "status" | "checkedToday" | "lastCheck" | "animalNotes" | "photos" | "gpsCheckIn">

export function CheckinView() {
  const [areas, setAreas] = useState(initialAreas)
  const [selectedArea, setSelectedArea] = useState<FarmArea | null>(null)

  function saveCheckIn(details: CheckInDetails) {
    if (!selectedArea) return
    setAreas((current) => current.map((area) => area.id === selectedArea.id ? { ...area, ...details } : area))
    toast.success(`${selectedArea.name} er tjekket ind`)
    setSelectedArea(null)
  }

  return (
    <div className="flex flex-col gap-6 sm:gap-7">
      <section>
        <p className="text-sm font-medium text-primary">Torsdag · 26. november 2026</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Vælg et område</h1>
        <p className="mt-2 max-w-xl text-sm text-muted-foreground sm:text-base">Registrér et tjek på det område, du besøger. GPS-positionen gemmes sammen med tjekket — uden faste markører eller radiuskrav.</p>
      </section>

      <section aria-label="Områder på gården" className="grid gap-3 xl:grid-cols-2">
        {areas.map((area) => (
          <article className={`flex flex-col gap-4 rounded-2xl border border-l-4 bg-card p-4 transition-colors sm:p-5 ${areaStatusStyles[area.status].border}`} key={area.id}>
            <div className="flex items-start gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
                {area.kind === "Fold" ? <Fence aria-hidden="true" className="size-5" /> : <Building2 aria-hidden="true" className="size-5" />}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2"><h2 className="text-base font-semibold">{area.name}</h2><Badge variant="secondary">{area.kind}</Badge></div>
                <p className="mt-1 text-xs text-muted-foreground">{area.note} · {`${area.animalCount} dyr`}</p>
              </div>
              <AreaStatusBadge status={area.status} />
            </div>

            {area.animalNotes ? <p className="rounded-xl bg-muted/60 px-3 py-2.5 text-sm leading-relaxed">{area.animalNotes}</p> : <p className="text-sm text-muted-foreground">Ingen noter er registreret for dette område.</p>}
            {area.gpsCheckIn && <p className="flex items-center gap-1.5 text-xs text-primary"><MapPin aria-hidden="true" className="size-3.5" />GPS gemt · {area.gpsCheckIn.latitude.toFixed(5)}, {area.gpsCheckIn.longitude.toFixed(5)} · nøjagtighed ±{Math.round(area.gpsCheckIn.accuracyMeters)} m</p>}
            {area.photos.length > 0 && <div aria-label={`Billeder fra tjek af ${area.name}`} className="flex gap-2 overflow-x-auto" role="group">{area.photos.map((photo) => <img alt={photo.name} className="size-16 shrink-0 rounded-lg border object-cover" key={photo.id} src={photo.dataUrl} />)}</div>}

            <div className="flex flex-col gap-3 border-t pt-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-muted-foreground">{area.checkedToday ? `Senest tjekket ${area.lastCheck}` : area.lastCheck}{area.photos.length > 0 && <span className="ml-2 inline-flex items-center gap-1"><Image aria-hidden="true" className="size-3.5" />{area.photos.length}</span>}</p>
              <div className="flex items-center gap-2">
                <Link className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl px-3 text-sm font-medium text-primary transition-colors hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" to={`/farm/${area.id}`}><History aria-hidden="true" className="size-4" />Historik</Link>
                <Button className="min-h-10 flex-1 rounded-xl sm:flex-none" onClick={() => setSelectedArea(area)} type="button" variant="outline">
                  Registrér tjek
                </Button>
              </div>
            </div>
          </article>
        ))}
      </section>
      <p className="text-center text-xs text-muted-foreground">Noter og billeder knyttes til området, så hele flokkens situation kan ses samlet.</p>
      <AreaCheckInDialog area={selectedArea} onClose={() => setSelectedArea(null)} onSave={saveCheckIn} />
    </div>
  )
}
