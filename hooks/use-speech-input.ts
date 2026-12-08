"use client"

import { useCallback, useEffect, useRef, useState } from "react"

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type SpeechRecognitionInstance = any

function getSpeechRecognitionClass() {
  if (typeof window === "undefined") return null
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const speechWindow = window as any
  return speechWindow.SpeechRecognition || speechWindow.webkitSpeechRecognition || null
}

// event.results holds everything said since start(), so rebuilding from it avoids duplicated words.
function transcriptFromResults(results: SpeechRecognitionInstance): string {
  let transcript = ""
  for (let index = 0; index < results.length; index++) {
    transcript += results[index][0].transcript
  }
  return transcript
}

export function useSpeechInput(text: string, onTextChange: (text: string) => void) {
  const [isSupported, setIsSupported] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const recognitionRef = useRef<SpeechRecognitionInstance>(null)
  const textBeforeListeningRef = useRef("")
  const onTextChangeRef = useRef(onTextChange)
  onTextChangeRef.current = onTextChange

  useEffect(() => {
    const SpeechRecognition = getSpeechRecognitionClass()
    if (!SpeechRecognition) return

    const recognition = new SpeechRecognition()
    recognition.continuous = true
    recognition.interimResults = true
    recognition.lang = "en-US"
    recognition.onresult = (event: SpeechRecognitionInstance) => {
      const spoken = transcriptFromResults(event.results)
      const separator = textBeforeListeningRef.current && spoken ? " " : ""
      onTextChangeRef.current(textBeforeListeningRef.current + separator + spoken.trim())
    }
    recognition.onerror = () => setIsListening(false)
    recognition.onend = () => setIsListening(false)

    recognitionRef.current = recognition
    setIsSupported(true)
    return () => recognition.abort()
  }, [])

  const stopListening = useCallback(() => {
    recognitionRef.current?.stop()
    setIsListening(false)
  }, [])

  const toggleListening = useCallback(() => {
    if (!recognitionRef.current) return
    if (isListening) return stopListening()
    textBeforeListeningRef.current = text.trim()
    recognitionRef.current.start()
    setIsListening(true)
  }, [isListening, stopListening, text])

  return { isSupported, isListening, toggleListening, stopListening }
}
