"use client"

import { useEffect, useRef, useState } from "react"
import { Camera, ImagePlus, LoaderCircle, MapPin, RefreshCw, X } from "lucide-react"
import { toast } from "sonner"
import { areaCheckInOptions } from "@/components/areaStatusBadge"
import { getCurrentLocation, getGeolocationErrorMessage, type GeoCoordinates } from "@/components/locationUtils"
import { isFreshFix, useCurrentPosition } from "@/hooks/useCurrentPosition"
import type { Area } from "@/types/Area"
import type { Check, CheckInput, CheckStatus } from "@/types/Check"
import { todayKey } from "@/utils/day"
import { MAX_PHOTO_BYTES, PhotoNotReadableError, preparePhoto } from "@/utils/preparePhoto"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

const MAX_PHOTOS = 4

type PendingPhoto = {
  id: string
  file: File
  previewUrl: string
}

type AreaCheckInDialogProps = {
  area: Area | null
  /** The area's latest check on `defaultDate`, used to pre-fill the form. */
  latestCheck?: Check
  /** The day the check counts for unless the user picks another one. */
  defaultDate: string
  isSaving: boolean
  onClose: () => void
  onSave: (checkIn: CheckInput) => void
}

const revokePreviews = (photos: PendingPhoto[]) => {
  photos.forEach((photo) => URL.revokeObjectURL(photo.previewUrl))
}

export function AreaCheckInDialog({ area, latestCheck, defaultDate, isSaving, onClose, onSave }: AreaCheckInDialogProps) {
  // The parent keys this dialog on the area, so the form starts fresh (pre-filled
  // from the day's latest check) every time it opens.
  const [date, setDate] = useState(defaultDate)
  const [status, setStatus] = useState<CheckStatus>(latestCheck?.status ?? "good")
  const [animalNotes, setAnimalNotes] = useState(latestCheck?.notes ?? "")
  const [photos, setPhotos] = useState<PendingPhoto[]>([])
  const [processingPhotos, setProcessingPhotos] = useState(false)
  // Set while saving has to wait for a new GPS fix.
  const [capturingGps, setCapturingGps] = useState(false)
  const [saveGpsError, setSaveGpsError] = useState("")
  // Starts locating as soon as the dialog opens, so saving rarely has to wait.
  const position = useCurrentPosition()
  const cameraInputRef = useRef<HTMLInputElement>(null)
  const galleryInputRef = useRef<HTMLInputElement>(null)
  const photosRef = useRef(photos)
  const unmountedRef = useRef(false)

  useEffect(() => {
    photosRef.current = photos
  }, [photos])

  // Free the photo previews when the dialog unmounts.
  useEffect(() => {
    unmountedRef.current = false
    return () => {
      unmountedRef.current = true
      revokePreviews(photosRef.current)
    }
  }, [])

  async function addPhotos(event: React.ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget
    const files = Array.from(input.files ?? [])
    input.value = ""
    if (files.length === 0) return

    if (photos.length + files.length > MAX_PHOTOS) {
      toast.error(`Du kan vedhæfte op til ${MAX_PHOTOS} billeder pr. tjek.`)
      return
    }

    if (files.some((file) => file.type !== "" && !file.type.startsWith("image/"))) {
      toast.error("Vælg billedfiler.")
      return
    }

    setProcessingPhotos(true)
    try {
      // Scale down and convert to JPEG on the phone, so uploads are small and
      // every browser can show them.
      const prepared = await Promise.all(files.map(preparePhoto))
      if (unmountedRef.current) return
      if (prepared.some((file) => file.size > MAX_PHOTO_BYTES)) {
        toast.error("Billedet er for stort. Vælg billeder på højst 8 MB stykket.")
        return
      }
      setPhotos((current) => [
        ...current,
        ...prepared.map((file) => ({ id: crypto.randomUUID(), file, previewUrl: URL.createObjectURL(file) })),
      ])
    } catch (error) {
      if (!(error instanceof PhotoNotReadableError)) console.error("Failed to prepare photo", error)
      toast.error("Billedet kunne ikke læses. Prøv et andet billede, eller tag et nyt.")
    } finally {
      if (!unmountedRef.current) setProcessingPhotos(false)
    }
  }

  function removePhoto(photo: PendingPhoto) {
    URL.revokeObjectURL(photo.previewUrl)
    setPhotos((current) => current.filter((item) => item.id !== photo.id))
  }

  async function saveCheckIn(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!area) return
    if (!date || date > todayKey()) {
      toast.error("Vælg en dag, der ikke ligger i fremtiden.")
      return
    }
    setSaveGpsError("")
    let coordinates: GeoCoordinates | null = isFreshFix(position.fix) ? position.fix : null
    if (!coordinates) {
      setCapturingGps(true)
      try {
        coordinates = await getCurrentLocation()
      } catch (error) {
        setSaveGpsError(getGeolocationErrorMessage(error))
        return
      } finally {
        setCapturingGps(false)
      }
    }
    onSave({
      areaId: area.$id,
      date,
      status,
      notes: animalNotes.trim() || null,
      photos: photos.map((photo) => photo.file),
      gps: {
        latitude: coordinates.latitude,
        longitude: coordinates.longitude,
        accuracyMeters: coordinates.accuracyMeters,
      },
    })
  }

  function retryGps() {
    setSaveGpsError("")
    position.retry()
  }

  const isBusy = capturingGps || isSaving || processingPhotos
  // An error from saving is the most recent; otherwise show the live status.
  const gpsError = saveGpsError || (position.status === "error" ? position.errorMessage : "")

  return (
    <Dialog onOpenChange={(open) => !open && !isSaving && onClose()} open={Boolean(area)}>
      {area && (
        <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-xl">
          <form className="flex flex-col gap-5" onSubmit={saveCheckIn}>
            <DialogHeader>
              <DialogTitle>Tjek {area.name}</DialogTitle>
              <DialogDescription>Vurdér området samlet, og tilføj eventuelt noter om dyrene eller billeder.</DialogDescription>
            </DialogHeader>

            <Field>
              <FieldLabel htmlFor="area-check-date">Dag for tjekket</FieldLabel>
              <Input
                className="h-10 sm:w-52"
                id="area-check-date"
                max={todayKey()}
                onChange={(event) => setDate(event.target.value)}
                required
                type="date"
                value={date}
              />
            </Field>

            <fieldset className="flex flex-col gap-3">
              <legend className="mb-1 text-sm font-medium">Hvordan ser området ud?</legend>
              <div className="grid gap-2 sm:grid-cols-3">
                {areaCheckInOptions.map((option) => (
                  <label
                    className={`flex cursor-pointer gap-2.5 rounded-xl border p-3 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring ${status === option.status ? "border-primary bg-primary/5" : "hover:bg-muted/50"}`}
                    key={option.status}
                  >
                    <input
                      checked={status === option.status}
                      className="sr-only"
                      name="area-status"
                      onChange={() => setStatus(option.status)}
                      type="radio"
                      value={option.status}
                    />
                    <span aria-hidden="true" className={`mt-1 size-2.5 shrink-0 rounded-full ${option.status === "good" ? "bg-status-good" : option.status === "attention" ? "bg-status-attention" : "bg-status-concern"}`} />
                    <span className="flex flex-col gap-1">
                      <span className="text-xs font-semibold leading-snug">{option.label}</span>
                      <span className="text-[11px] leading-snug text-muted-foreground">{option.description}</span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="area-animal-notes">Noter om dyrene i området</FieldLabel>
                <textarea
                  className="min-h-24 w-full resize-y rounded-xl border border-input bg-background px-3 py-2 text-sm outline-none transition-shadow placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
                  id="area-animal-notes"
                  maxLength={2000}
                  onChange={(event) => setAnimalNotes(event.target.value)}
                  placeholder="Fx hvordan flokken har det, eller hvad der skal følges op på"
                  value={animalNotes}
                />
              </Field>
              <Field>
                <FieldLabel>Billeder (valgfrit)</FieldLabel>
                <div className="grid gap-2 sm:grid-cols-2">
                  <Button aria-describedby="area-image-help" className="min-h-12 justify-start rounded-xl" disabled={photos.length >= MAX_PHOTOS || processingPhotos} onClick={() => cameraInputRef.current?.click()} type="button" variant="outline">
                    <Camera aria-hidden="true" data-icon="inline-start" />
                    Tag et billede
                  </Button>
                  <Button aria-describedby="area-image-help" className="min-h-12 justify-start rounded-xl" disabled={photos.length >= MAX_PHOTOS || processingPhotos} onClick={() => galleryInputRef.current?.click()} type="button" variant="outline">
                    <ImagePlus aria-hidden="true" data-icon="inline-start" />
                    Vælg fra galleri
                  </Button>
                </div>
                <input accept="image/*" hidden onChange={addPhotos} ref={cameraInputRef} type="file" capture="environment" />
                <input accept="image/*" hidden multiple onChange={addPhotos} ref={galleryInputRef} type="file" />
                <p className="text-xs text-muted-foreground" id="area-image-help">
                  {processingPhotos ? (
                    <span className="inline-flex items-center gap-1.5">
                      <LoaderCircle aria-hidden="true" className="size-3 animate-spin" />
                      Klargør billeder…
                    </span>
                  ) : (
                    <>Brug kameraet eller vælg eksisterende billeder. {photos.length} af {MAX_PHOTOS} billeder tilføjet.</>
                  )}
                </p>
              </Field>
            </FieldGroup>

            <section aria-label="GPS-position" className="flex flex-col gap-2 rounded-xl border bg-muted/20 p-3">
              <div className="flex items-start gap-2">
                <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">GPS-position gemmes med tjekket</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">Din position findes, mens dialogen er åben, og gemmes kun sammen med tjekket. Der er ingen radiuskrav, og der spores ikke i baggrunden.</p>
                  <p aria-live="polite" className="mt-2 flex items-center gap-1.5 text-xs font-medium">
                    {gpsError ? null : position.status === "ready" ? (
                      <>
                        <span aria-hidden="true" className="size-2 rounded-full bg-status-good" />
                        Position fundet · ±{Math.round(position.fix.accuracyMeters)} m
                      </>
                    ) : (
                      <>
                        <LoaderCircle aria-hidden="true" className="size-3 animate-spin text-muted-foreground" />
                        Finder din position…
                      </>
                    )}
                  </p>
                </div>
              </div>
              {gpsError && (
                <div className="flex flex-col items-start gap-2">
                  <p className="text-xs leading-relaxed text-destructive" role="alert">{gpsError}</p>
                  <Button onClick={retryGps} size="sm" type="button" variant="outline">
                    <RefreshCw aria-hidden="true" data-icon="inline-start" />
                    Prøv igen
                  </Button>
                </div>
              )}
            </section>

            {photos.length > 0 && (
              <div aria-label="Vedhæftede billeder" className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {photos.map((photo) => (
                  <figure className="flex min-w-0 flex-col gap-1.5" key={photo.id}>
                    <img alt={photo.file.name} className="aspect-square w-full rounded-xl border object-cover" src={photo.previewUrl} />
                    <div className="flex min-w-0 items-center justify-between gap-1">
                      <figcaption className="truncate text-[11px] text-muted-foreground">{photo.file.name}</figcaption>
                      <Button aria-label={`Fjern ${photo.file.name}`} className="size-7 shrink-0" onClick={() => removePhoto(photo)} size="icon-sm" type="button" variant="ghost">
                        <X aria-hidden="true" />
                      </Button>
                    </div>
                  </figure>
                ))}
              </div>
            )}

            <DialogFooter className="flex-col-reverse sm:flex-row">
              <Button className="min-h-10" disabled={isSaving} onClick={onClose} type="button" variant="outline">Annullér</Button>
              <Button className="min-h-10" disabled={isBusy} type="submit">
                {isBusy ? <LoaderCircle aria-hidden="true" className="animate-spin" data-icon="inline-start" /> : <MapPin aria-hidden="true" data-icon="inline-start" />}
                {capturingGps ? "Henter position…" : isSaving ? "Gemmer tjek…" : processingPhotos ? "Klargør billeder…" : "Gem tjek"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      )}
    </Dialog>
  )
}
