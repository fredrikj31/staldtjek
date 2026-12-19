import { useEffect, useState } from "react"

/** Chrome's install event; not in TypeScript's DOM types. */
type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>
}

function isStandalone() {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    // iOS Safari's own flag for apps started from the home screen.
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  )
}

function isIos() {
  // iPadOS reports itself as a Mac, but with touch support.
  return /iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
}

/**
 * How the app can be installed on this device:
 * - "prompt": the browser offers a native install prompt (Chrome, Edge, Android).
 * - "ios": iOS has no prompt; the user adds it via Share → Add to Home Screen.
 * - null: already installed, or the browser can't install it.
 */
export function useInstallPrompt() {
  const [promptEvent, setPromptEvent] = useState<BeforeInstallPromptEvent | null>(null)
  const [installed, setInstalled] = useState(isStandalone)

  useEffect(() => {
    const handlePrompt = (event: Event) => {
      // Keep the event so the install can be started from our own menu item.
      event.preventDefault()
      setPromptEvent(event as BeforeInstallPromptEvent)
    }
    const handleInstalled = () => {
      setInstalled(true)
      setPromptEvent(null)
    }
    window.addEventListener("beforeinstallprompt", handlePrompt)
    window.addEventListener("appinstalled", handleInstalled)
    return () => {
      window.removeEventListener("beforeinstallprompt", handlePrompt)
      window.removeEventListener("appinstalled", handleInstalled)
    }
  }, [])

  const method: "prompt" | "ios" | null = installed
    ? null
    : promptEvent
      ? "prompt"
      : isIos()
        ? "ios"
        : null

  async function install() {
    if (!promptEvent) return
    await promptEvent.prompt()
    await promptEvent.userChoice
    // A prompt event can only be used once.
    setPromptEvent(null)
  }

  return { method, install }
}
