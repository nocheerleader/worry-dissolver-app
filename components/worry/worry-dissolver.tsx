"use client"

import { useRef, useState } from "react"
import { useBreathing } from "@/hooks/use-breathing"
import { useSpeechInput } from "@/hooks/use-speech-input"
import { dissolveText } from "@/lib/dissolve-text"
import { BreathingOverlay } from "./breathing-overlay"
import { WorryInput } from "./worry-input"

export function WorryDissolver() {
  const [text, setText] = useState("")
  const [isDissolving, setIsDissolving] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const { phase, breath, startBreathing, stopBreathing } = useBreathing()
  const speech = useSpeechInput(text, setText)

  const letItGo = () => {
    if (!textareaRef.current || !containerRef.current || !text.trim()) return
    speech.stopListening()
    setIsDissolving(true)
    const effectDurationMs = dissolveText(textareaRef.current, containerRef.current, text)

    // Clear the box once most letters have lifted off, then hand over to the breath.
    window.setTimeout(() => setText(""), Math.min(effectDurationMs * 0.5, 1500))
    window.setTimeout(() => {
      setIsDissolving(false)
      startBreathing()
    }, effectDurationMs - 600)
  }

  return (
    <div ref={containerRef} className="relative flex w-full max-w-2xl flex-col items-center gap-12">
      <div className="flex flex-col items-center gap-4 text-center">
        <h1 className="font-display text-5xl leading-tight text-balance text-foreground md:text-7xl">
          dissolve your worries
        </h1>
        <p className="text-lg text-pretty text-muted-foreground md:text-xl">take a deep breath. you are safe here.</p>
      </div>

      <WorryInput
        textareaRef={textareaRef}
        value={text}
        onChange={setText}
        isDissolving={isDissolving}
        speech={speech}
      />

      <div className="flex flex-col items-center gap-4">
        <button
          type="button"
          onClick={letItGo}
          disabled={!text.trim() || isDissolving}
          className="min-h-12 rounded-full bg-primary px-10 text-base font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:bg-secondary disabled:text-muted-foreground"
        >
          {isDissolving ? "letting go…" : "let it go"}
        </button>
        <p className="text-sm text-muted-foreground">{"nothing is saved. it's just for you."}</p>
      </div>

      <BreathingOverlay phase={phase} breath={breath} onStop={stopBreathing} />
    </div>
  )
}
