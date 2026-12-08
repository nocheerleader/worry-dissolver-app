"use client"

import { useEffect, useRef } from "react"
import { PHASE_DURATIONS_MS, TOTAL_BREATHS, type BreathingPhase } from "@/hooks/use-breathing"

const PHASE_LABELS: Record<BreathingPhase, string> = {
  idle: "",
  ready: "breathe in…",
  in: "breathe in…",
  hold: "hold…",
  out: "breathe out…",
  done: "well done.",
}

interface BreathingOverlayProps {
  phase: BreathingPhase
  breath: number
  onStop: () => void
}

export function BreathingOverlay({ phase, breath, onStop }: BreathingOverlayProps) {
  const isVisible = phase !== "idle"
  const stopButtonRef = useRef<HTMLButtonElement>(null)
  useStopOnEscape(isVisible, onStop)

  // Move keyboard focus into the overlay so the stop button is one keypress away.
  useEffect(() => {
    if (isVisible) stopButtonRef.current?.focus({ preventScroll: true })
  }, [isVisible])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="breathing exercise"
      aria-hidden={!isVisible}
      inert={!isVisible}
      className={`fixed inset-0 z-30 flex flex-col items-center justify-center gap-14 bg-background/90 px-6 backdrop-blur-md transition-opacity duration-1000 ease-out ${
        isVisible ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <BreathingOrb phase={phase} />
      <div className="flex flex-col items-center gap-6">
        <p aria-live="polite" className="font-display text-3xl text-foreground">
          {PHASE_LABELS[phase]}
        </p>
        <BreathProgress breath={breath} isDone={phase === "done"} />
      </div>
      <button
        ref={stopButtonRef}
        type="button"
        onClick={onStop}
        className="rounded-full px-6 py-3 text-sm text-muted-foreground ring-1 ring-border transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {phase === "done" ? "close" : "i'm okay, stop"}
      </button>
    </div>
  )
}

function BreathingOrb({ phase }: { phase: BreathingPhase }) {
  // Each phase's transition matches its length, so the orb is always moving with the breath.
  const transitionMs = phase === "out" ? PHASE_DURATIONS_MS.out : PHASE_DURATIONS_MS.in
  const style = { transitionDuration: `${transitionMs}ms` }

  return (
    <div className="relative flex size-48 items-center justify-center">
      <div data-phase={phase} style={style} className="breath-orb absolute inset-0 rounded-full bg-accent/40" />
      <div data-phase={phase} style={style} className="breath-orb absolute inset-8 rounded-full bg-accent/70" />
    </div>
  )
}

function BreathProgress({ breath, isDone }: { breath: number; isDone: boolean }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex gap-2" aria-hidden="true">
        {Array.from({ length: TOTAL_BREATHS }, (_, index) => (
          <span
            key={index}
            className={`size-1.5 rounded-full transition-colors duration-700 ${
              isDone || index < breath ? "bg-primary" : "bg-border"
            }`}
          />
        ))}
      </div>
      <p className="text-sm text-muted-foreground">
        {isDone ? `${TOTAL_BREATHS} slow breaths` : `breath ${breath || 1} of ${TOTAL_BREATHS}`}
      </p>
    </div>
  )
}

function useStopOnEscape(isActive: boolean, onStop: () => void) {
  useEffect(() => {
    if (!isActive) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onStop()
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isActive, onStop])
}
