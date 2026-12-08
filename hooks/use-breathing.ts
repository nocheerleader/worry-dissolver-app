"use client"

import { useCallback, useEffect, useRef, useState } from "react"

export type BreathingPhase = "idle" | "ready" | "in" | "hold" | "out"

// "ready" paints the small orb for a moment first, so the browser has a starting size to grow from.
const BREATHING_SCHEDULE: { phase: BreathingPhase; atMs: number }[] = [
  { phase: "ready", atMs: 0 },
  { phase: "in", atMs: 60 },
  { phase: "hold", atMs: 4060 },
  { phase: "out", atMs: 6060 },
  { phase: "idle", atMs: 10560 },
]

export function useBreathing() {
  const [phase, setPhase] = useState<BreathingPhase>("idle")
  const timersRef = useRef<number[]>([])

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((timer) => window.clearTimeout(timer))
    timersRef.current = []
  }, [])

  const startBreathing = useCallback(() => {
    clearTimers()
    timersRef.current = BREATHING_SCHEDULE.map(({ phase: nextPhase, atMs }) =>
      window.setTimeout(() => setPhase(nextPhase), atMs),
    )
  }, [clearTimers])

  useEffect(() => clearTimers, [clearTimers])

  return { phase, startBreathing }
}
