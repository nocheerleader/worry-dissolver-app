import type { BreathingPhase } from "@/hooks/use-breathing"

const PHASE_LABELS: Record<BreathingPhase, string> = {
  idle: "",
  ready: "breathe in…",
  in: "breathe in…",
  hold: "hold…",
  out: "breathe out…",
}

interface BreathingOverlayProps {
  phase: BreathingPhase
}

export function BreathingOverlay({ phase }: BreathingOverlayProps) {
  const isVisible = phase !== "idle"

  return (
    <div
      aria-hidden={!isVisible}
      className={`fixed inset-0 z-30 flex flex-col items-center justify-center gap-16 bg-background/90 backdrop-blur-md transition-opacity duration-1000 ease-out ${
        isVisible ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <div className="relative flex size-48 items-center justify-center">
        <div data-phase={phase} className="breath-orb absolute inset-0 rounded-full bg-accent/40" />
        <div data-phase={phase} className="breath-orb absolute inset-8 rounded-full bg-accent/70" />
      </div>
      <p aria-live="polite" className="font-display text-3xl text-foreground">
        {PHASE_LABELS[phase]}
      </p>
    </div>
  )
}
