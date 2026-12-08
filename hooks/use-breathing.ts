"use client"

import { useCallback, useEffect, useRef, useState } from "react"

export type BreathingPhase = "idle" | "ready" | "in" | "hold" | "out" | "done"

export const TOTAL_BREATHS = 6

// A longer out-breath than in-breath calms the body fastest; 12s per breath is ~5 breaths a minute,
// inside the slow "resonance" range shown to lower anxiety. Six breaths is a gentle ~72 seconds.
export const PHASE_DURATIONS_MS = { in: 4000, hold: 2000, out: 6000 } as const
const BREATH_LENGTH_MS = PHASE_DURATIONS_MS.in + PHASE_DURATIONS_MS.hold + PHASE_DURATIONS_MS.out
// "ready" paints the small orb for a moment first, so the browser has a starting size to grow from.
const READY_MS = 60
const DONE_MESSAGE_MS = 2500

interface ScheduledStep {
  phase: BreathingPhase
  breath: number
  atMs: number
}

function scheduleForOneBreath(breath: number): ScheduledStep[] {
  const start = READY_MS + (breath - 1) * BREATH_LENGTH_MS
  return [
    { phase: "in", breath, atMs: start },
    { phase: "hold", breath, atMs: start + PHASE_DURATIONS_MS.in },
    { phase: "out", breath, atMs: start + PHASE_DURATIONS_MS.in + PHASE_DURATIONS_MS.hold },
  ]
}

function buildFullSchedule(): ScheduledStep[] {
  const breaths = Array.from({ length: TOTAL_BREATHS }, (_, index) => scheduleForOneBreath(index + 1)).flat()
  const endMs = READY_MS + TOTAL_BREATHS * BREATH_LENGTH_MS
  return [
    { phase: "ready", breath: 1, atMs: 0 },
    ...breaths,
    { phase: "done", breath: TOTAL_BREATHS, atMs: endMs },
    { phase: "idle", breath: 0, atMs: endMs + DONE_MESSAGE_MS },
  ]
}

export function useBreathing() {
  const [phase, setPhase] = useState<BreathingPhase>("idle")
  const [breath, setBreath] = useState(0)
  const timersRef = useRef<number[]>([])

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((timer) => window.clearTimeout(timer))
    timersRef.current = []
  }, [])

  const startBreathing = useCallback(() => {
    clearTimers()
    timersRef.current = buildFullSchedule().map((step) =>
      window.setTimeout(() => {
        setPhase(step.phase)
        setBreath(step.breath)
      }, step.atMs),
    )
  }, [clearTimers])

  const stopBreathing = useCallback(() => {
    clearTimers()
    setPhase("idle")
    setBreath(0)
  }, [clearTimers])

  useEffect(() => clearTimers, [clearTimers])

  return { phase, breath, startBreathing, stopBreathing }
}
