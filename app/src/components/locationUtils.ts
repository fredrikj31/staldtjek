export type GeoCoordinates = {
  latitude: number
  longitude: number
  accuracyMeters: number
}

export function getCurrentLocation(): Promise<GeoCoordinates> {
  return new Promise((resolve, reject) => {
    if (typeof window !== "undefined" && !window.isSecureContext) {
      reject(new Error("GEOLOCATION_INSECURE"))
      return
    }
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      reject(new Error("GEOLOCATION_UNAVAILABLE"))
      return
    }

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => resolve({
        latitude: coords.latitude,
        longitude: coords.longitude,
        accuracyMeters: coords.accuracy,
      }),
      reject,
      { enableHighAccuracy: true, maximumAge: 0, timeout: 15_000 },
    )
  })
}

export function getGeolocationErrorMessage(error: unknown) {
  const code = typeof error === "object" && error !== null && "code" in error
    ? Number(error.code)
    : undefined

  if (error instanceof Error && error.message === "GEOLOCATION_UNAVAILABLE") {
    return "Denne enhed eller browser understøtter ikke GPS-placering."
  }
  if (error instanceof Error && error.message === "GEOLOCATION_INSECURE") {
    return "GPS kræver en sikker forbindelse. Åbn Staldtjek via en https://-adresse."
  }
  if (code === 1) return "Placeringstilladelse blev afvist. Tillad placering i browserens indstillinger."
  if (code === 2) return "Enhedens placering kunne ikke findes. Prøv igen udendørs eller tættere på et vindue."
  if (code === 3) return "Det tog for lang tid at finde din placering. Prøv igen."

  return "Placeringen kunne ikke hentes. Kontrollér browserens tilladelse, og prøv igen."
}
