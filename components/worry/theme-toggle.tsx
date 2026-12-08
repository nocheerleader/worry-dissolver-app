"use client"

import { useSyncExternalStore } from "react"
import { useTheme } from "next-themes"
import { Moon, Sun } from "lucide-react"

const subscribeNoop = () => () => {}

// The saved theme only exists in the browser, so we wait until mounted to avoid a hydration mismatch.
function useIsMounted() {
  return useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false,
  )
}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const isMounted = useIsMounted()
  const isDusk = isMounted && resolvedTheme === "dark"
  const nextLabel = isDusk ? "switch to day" : "switch to dusk"

  return (
    <button
      type="button"
      onClick={() => setTheme(isDusk ? "light" : "dark")}
      aria-label={nextLabel}
      className="flex items-center gap-2 rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {isDusk ? <Sun className="size-4" aria-hidden="true" /> : <Moon className="size-4" aria-hidden="true" />}
      <span>{isDusk ? "day" : "dusk"}</span>
    </button>
  )
}
