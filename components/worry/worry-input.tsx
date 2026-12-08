"use client"

import type { RefObject } from "react"
import { Mic, Square } from "lucide-react"

interface WorryInputProps {
  textareaRef: RefObject<HTMLTextAreaElement | null>
  value: string
  onChange: (value: string) => void
  isDissolving: boolean
  speech: {
    isSupported: boolean
    isListening: boolean
    toggleListening: () => void
  }
}

export function WorryInput({ textareaRef, value, onChange, isDissolving, speech }: WorryInputProps) {
  return (
    <div className="relative w-full rounded-xl bg-card shadow-[0_1px_2px_rgba(35,57,58,0.04),0_12px_40px_-12px_rgba(35,57,58,0.12)] ring-1 ring-border/70 transition-shadow focus-within:ring-2 focus-within:ring-primary/40 dark:shadow-none">
      <label htmlFor="worry" className="sr-only">
        what&apos;s on your mind
      </label>
      <textarea
        id="worry"
        ref={textareaRef}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={isDissolving}
        placeholder="write or say what's on your mind. it will disappear when you let it go."
        className={`block min-h-72 w-full resize-none rounded-xl bg-transparent px-7 pt-7 pb-20 text-lg leading-relaxed text-card-foreground outline-none placeholder:text-muted-foreground/70 disabled:cursor-default ${
          isDissolving ? "text-transparent" : ""
        }`}
      />
      {speech.isSupported && <MicButton {...speech} disabled={isDissolving} />}
    </div>
  )
}

interface MicButtonProps {
  isListening: boolean
  toggleListening: () => void
  disabled: boolean
}

function MicButton({ isListening, toggleListening, disabled }: MicButtonProps) {
  return (
    <div className="absolute right-4 bottom-4 flex items-center gap-3">
      {isListening && (
        <span aria-live="polite" className="flex items-center gap-2 text-sm text-primary">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary/60 motion-reduce:animate-none" />
            <span className="relative inline-flex size-2 rounded-full bg-primary" />
          </span>
          listening
        </span>
      )}
      <button
        type="button"
        onClick={toggleListening}
        disabled={disabled}
        aria-label={isListening ? "stop voice input" : "speak instead of typing"}
        aria-pressed={isListening}
        className={`flex size-11 items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40 ${
          isListening
            ? "bg-primary text-primary-foreground"
            : "bg-secondary text-muted-foreground hover:bg-accent/50 hover:text-foreground"
        }`}
      >
        {isListening ? <Square className="size-4" aria-hidden="true" /> : <Mic className="size-5" aria-hidden="true" />}
      </button>
    </div>
  )
}
