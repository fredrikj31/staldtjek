import { useMemo, useState } from "react"
import { Link } from "react-router"
import { AlertTriangle, Building2, Fence, History, MapPin, Pencil, Plus, Search, Trash2 } from "lucide-react"
import { toast } from "sonner"
import { AreaStatusBadge } from "@/components/areaStatusBadge"
import { initialAreas, type FarmArea } from "@/components/sampleData"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const initialForm = { name: "", kind: "Stald", note: "", animalCount: "0" }

export function FarmView() {
  const [areas, setAreas] = useState(initialAreas)
  const [search, setSearch] = useState("")
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingArea, setEditingArea] = useState<FarmArea | null>(null)
  const [areaForm, setAreaForm] = useState(initialForm)

  const filteredAreas = useMemo(() => areas.filter((area) => `${area.name} ${area.kind} ${area.note}`.toLowerCase().includes(search.toLowerCase())), [areas, search])
  const totalAnimals = areas.reduce((count, area) => count + area.animalCount, 0)
  const attentionAreas = areas.filter((area) => area.status === "attention" || area.status === "concern").length

  function openEditor(area?: FarmArea) {
    setEditingArea(area ?? null)
    setAreaForm(area ? { name: area.name, kind: area.kind, note: area.note, animalCount: String(area.animalCount) } : { ...initialForm })
    setDialogOpen(true)
  }

  function saveArea(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const name = areaForm.name.trim()
    if (!name) return
    const details = { name, kind: areaForm.kind, note: areaForm.note.trim() || "Nyt område", animalCount: Math.max(0, Math.floor(Number(areaForm.animalCount) || 0)) }

    if (editingArea) {
      setAreas((current) => current.map((area) => area.id === editingArea.id ? { ...area, ...details } : area))
      toast.success("Området er opdateret")
    } else {
      setAreas((current) => [...current, {
        id: `area-${Date.now()}`,
        ...details,
        status: "unchecked",
        checkedToday: false,
        lastCheck: "Ikke tjekket i dag",
        animalNotes: "",
        photos: [],
      }])
      toast.success("Området er tilføjet")
    }
    setDialogOpen(false)
  }

  function deleteArea(area: FarmArea) {
    setAreas((current) => current.filter((item) => item.id !== area.id))
    toast.success(`${area.name} er fjernet`)
  }

  return (
    <div className="flex flex-col gap-6 sm:gap-7">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div><p className="text-sm font-medium text-primary">Klintgaard · Hinnerup</p><h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Gårdens områder</h1><p className="mt-2 max-w-xl text-sm text-muted-foreground sm:text-base">Administrér stalde, folde og andre områder, og følg med i seneste status og noter.</p></div>
        <Button className="min-h-11 rounded-xl" onClick={() => openEditor()} type="button"><Plus aria-hidden="true" data-icon="inline-start" />Tilføj område</Button>
      </section>

      <section aria-label="Gårdens nøgletal" className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <Card><CardContent className="flex-row items-center justify-between gap-3 p-4"><div><p className="text-sm text-muted-foreground">Områder</p><p className="mt-1 text-2xl font-semibold">{areas.length}</p></div><span className="flex size-10 items-center justify-center rounded-2xl bg-primary/10 text-primary"><MapPin aria-hidden="true" className="size-5" /></span></CardContent></Card>
        <Card><CardContent className="flex-row items-center justify-between gap-3 p-4"><div><p className="text-sm text-muted-foreground">Dyr fordelt på områder</p><p className="mt-1 text-2xl font-semibold">{totalAnimals}</p></div><span className="flex size-10 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground"><Building2 aria-hidden="true" className="size-5" /></span></CardContent></Card>
        <Card><CardContent className="flex-row items-center justify-between gap-3 p-4"><div><p className="text-sm text-muted-foreground">Kræver opmærksomhed</p><p className="mt-1 text-2xl font-semibold">{attentionAreas}</p></div><span className="flex size-10 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground"><AlertTriangle aria-hidden="true" className="size-5" /></span></CardContent></Card>
      </section>

      <Card>
        <CardHeader className="gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div><CardTitle className="text-base">Områdeoversigt</CardTitle><CardDescription className="mt-1">Områdetjek, noter og tilknyttet dyreantal</CardDescription></div>
          <div className="relative sm:w-64"><Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" /><label className="sr-only" htmlFor="farm-search">Søg efter område</label><Input className="h-10 pl-9" id="farm-search" onChange={(event) => setSearch(event.target.value)} placeholder="Søg på område eller type" value={search} /></div>
        </CardHeader>
        <CardContent className="pt-0">
          {filteredAreas.length ? <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{filteredAreas.map((area) => (
            <article className="rounded-2xl border p-4 transition-colors hover:bg-muted/30" key={area.id}>
              <div className="flex items-start justify-between gap-3">
                <span className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">{area.kind === "Fold" ? <Fence aria-hidden="true" className="size-5" /> : <Building2 aria-hidden="true" className="size-5" />}</span>
                <div className="flex gap-1"><Button aria-label={`Redigér ${area.name}`} onClick={() => openEditor(area)} size="icon-sm" type="button" variant="ghost"><Pencil aria-hidden="true" /></Button><Button aria-label={`Slet ${area.name}`} onClick={() => deleteArea(area)} size="icon-sm" type="button" variant="ghost"><Trash2 aria-hidden="true" /></Button></div>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-2"><h2 className="text-sm font-semibold">{area.name}</h2><Badge variant="secondary">{area.kind}</Badge><AreaStatusBadge status={area.status} /></div>
              <p className="mt-2 text-xs text-muted-foreground">{area.note}</p>
              {area.animalNotes && <p className="mt-3 rounded-xl bg-muted/60 px-3 py-2 text-sm leading-relaxed">{area.animalNotes}</p>}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-3">
                <p className="text-xs text-muted-foreground"><span className="font-medium text-foreground">{`${area.animalCount} dyr`}</span> tilknyttet <span aria-hidden="true">·</span> {area.checkedToday ? area.lastCheck : "Mangler dagens tjek"}</p>
                {initialAreas.some((sampleArea) => sampleArea.id === area.id) && <Link className="inline-flex min-h-9 items-center gap-1.5 rounded-lg px-2 text-xs font-medium text-primary transition-colors hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" to={`/farm/${area.id}`}><History aria-hidden="true" className="size-4" />Se historik</Link>}
              </div>
            </article>
          ))}</div> : <p className="py-10 text-center text-sm text-muted-foreground">Ingen områder matcher din søgning.</p>}
        </CardContent>
      </Card>

      <Dialog onOpenChange={setDialogOpen} open={dialogOpen}>
        <DialogContent>
          <form className="flex flex-col gap-5" onSubmit={saveArea}>
            <DialogHeader><DialogTitle>{editingArea ? "Redigér område" : "Tilføj område"}</DialogTitle><DialogDescription>Registrér stalde, folde og andre steder, hvor der skal føres områdetjek.</DialogDescription></DialogHeader>
            <FieldGroup>
              <Field><FieldLabel htmlFor="area-name">Navn</FieldLabel><Input autoFocus id="area-name" onChange={(event) => setAreaForm((current) => ({ ...current, name: event.target.value }))} placeholder="Fx Vestfolden" required value={areaForm.name} /></Field>
              <Field><FieldLabel>Områdetype</FieldLabel><Select onValueChange={(value) => value && setAreaForm((current) => ({ ...current, kind: value }))} value={areaForm.kind}><SelectTrigger className="w-full"><SelectValue /></SelectTrigger><SelectContent><SelectGroup><SelectItem value="Stald">Stald</SelectItem><SelectItem value="Fold">Fold</SelectItem><SelectItem value="Afdeling">Afdeling</SelectItem></SelectGroup></SelectContent></Select></Field>
              <Field><FieldLabel htmlFor="area-count">Omtrentligt antal dyr</FieldLabel><Input id="area-count" min="0" onChange={(event) => setAreaForm((current) => ({ ...current, animalCount: event.target.value }))} type="number" value={areaForm.animalCount} /></Field>
              <Field><FieldLabel htmlFor="area-note">Beskrivelse</FieldLabel><Input id="area-note" onChange={(event) => setAreaForm((current) => ({ ...current, note: event.target.value }))} placeholder="Fx Sydmark · 1,5 ha" value={areaForm.note} /></Field>
            </FieldGroup>
            <DialogFooter><Button className="min-h-10" type="submit">{editingArea ? "Gem ændringer" : "Tilføj område"}</Button></DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
