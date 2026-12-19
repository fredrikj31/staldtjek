import { useEffect } from "react"
import { useRegisterSW } from "virtual:pwa-register/react"
import { toast } from "sonner"

const UPDATE_TOAST_ID = "pwa-update"
/** How often an open app checks for a new version. */
const UPDATE_CHECK_INTERVAL_MS = 60 * 60 * 1000

/**
 * Registers the service worker and, when a new version has been deployed,
 * asks the user to reload instead of reloading under them (they may be in
 * the middle of a check).
 */
export function PwaUpdatePrompt() {
  const {
    needRefresh: [needRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisteredSW(_swUrl, registration) {
      // An installed app can stay open for days, so look for updates now and then.
      if (registration) setInterval(() => registration.update(), UPDATE_CHECK_INTERVAL_MS)
    },
  })

  useEffect(() => {
    if (!needRefresh) return
    toast("Ny version af Staldtjek er klar", {
      id: UPDATE_TOAST_ID,
      description: "Opdatér for at få de seneste ændringer.",
      duration: Infinity,
      action: { label: "Opdatér", onClick: () => updateServiceWorker(true) },
    })
  }, [needRefresh, updateServiceWorker])

  return null
}
