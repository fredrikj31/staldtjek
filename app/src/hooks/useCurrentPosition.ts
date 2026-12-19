import { useCallback, useEffect, useState } from "react"
import { getGeolocationErrorMessage, type GeoCoordinates } from "@/components/locationUtils"

/** A fix older than this is too stale to store with a check. */
const MAX_FIX_AGE_MS = 2 * 60 * 1000

export type PositionFix = GeoCoordinates & {
  /** When the fix was taken, in ms since the epoch. */
  timestamp: number
}

type PositionState =
  | { status: "locating"; fix: PositionFix | null; errorMessage: null }
  | { status: "ready"; fix: PositionFix; errorMessage: null }
  | { status: "error"; fix: PositionFix | null; errorMessage: string }

const LOCATING: PositionState = { status: "locating", fix: null, errorMessage: null }

/** Whether a fix is recent enough to store with a check. */
export function isFreshFix(fix: PositionFix | null): fix is PositionFix {
  return fix !== null && Date.now() - fix.timestamp <= MAX_FIX_AGE_MS
}

function unsupportedState(): PositionState | null {
  if (typeof window === "undefined") return null
  if (!window.isSecureContext) {
    return { status: "error", fix: null, errorMessage: getGeolocationErrorMessage(new Error("GEOLOCATION_INSECURE")) }
  }
  if (!("geolocation" in navigator)) {
    return { status: "error", fix: null, errorMessage: getGeolocationErrorMessage(new Error("GEOLOCATION_UNAVAILABLE")) }
  }
  return null
}

/**
 * Follows the device's position while the calling component is mounted, so a
 * fix is usually ready by the time the user saves. Mounting it is also what
 * asks the user for location permission.
 */
export function useCurrentPosition() {
  const [unsupported] = useState(unsupportedState)
  const [state, setState] = useState<PositionState>(LOCATING)
  // Bumped by retry() to start watching again after an error.
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    if (unsupported) return

    const watchId = navigator.geolocation.watchPosition(
      ({ coords, timestamp }) =>
        setState({
          status: "ready",
          fix: {
            latitude: coords.latitude,
            longitude: coords.longitude,
            accuracyMeters: coords.accuracy,
            timestamp,
          },
          errorMessage: null,
        }),
      (error) =>
        // A timeout while a fix is already known only means the device hasn't
        // reported a new position; keep the fix we have.
        setState((current) =>
          current.status === "ready" && error.code === error.TIMEOUT
            ? current
            : { status: "error", fix: current.fix, errorMessage: getGeolocationErrorMessage(error) },
        ),
      { enableHighAccuracy: true, maximumAge: 0, timeout: 30_000 },
    )
    return () => navigator.geolocation.clearWatch(watchId)
  }, [attempt, unsupported])

  const retry = useCallback(() => {
    setState(LOCATING)
    setAttempt((current) => current + 1)
  }, [])

  return { ...(unsupported ?? state), retry }
}
