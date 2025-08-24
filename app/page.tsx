"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Mic, MicOff } from "lucide-react"

interface Particle {
  id: string
  char: string
  x: number
  y: number
  delay: number
}

export default function WorryDisolver() {
  const [text, setText] = useState("")
  const [isAnimating, setIsAnimating] = useState(false)
  const [isBreathing, setIsBreathing] = useState(false)
  const [breathingPhase, setBreathingPhase] = useState<"in" | "hold" | "out">("in")
  const [breathingText, setBreathingText] = useState("")
  const [isListening, setIsListening] = useState(false)
  const [speechSupported, setSpeechSupported] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const recognitionRef = useRef<any>(null)

  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
      if (SpeechRecognition) {
        setSpeechSupported(true)
        const recognition = new SpeechRecognition()
        recognition.continuous = true
        recognition.interimResults = true
        recognition.lang = "en-US"

        recognition.onresult = (event: any) => {
          let finalTranscript = ""
          let interimTranscript = ""

          for (let i = event.resultIndex; i < event.results.length; i++) {
            const transcript = event.results[i][0].transcript
            if (event.results[i].isFinal) {
              finalTranscript += transcript
            } else {
              interimTranscript += transcript
            }
          }

          setText((prev) => {
            const lastFinalIndex = prev.lastIndexOf("[FINAL]")
            const baseText = lastFinalIndex >= 0 ? prev.substring(0, lastFinalIndex).replace("[FINAL]", "") : prev
            return baseText + finalTranscript + "[FINAL]" + interimTranscript
          })
        }

        recognition.onerror = (event: any) => {
          console.log("[v0] Speech recognition error:", event.error)
          setIsListening(false)
        }

        recognition.onend = () => {
          setIsListening(false)
          // Clean up the text by removing interim markers
          setText((prev) => prev.replace("[FINAL]", ""))
        }

        recognitionRef.current = recognition
      }
    }
  }, [])

  const toggleSpeechRecognition = () => {
    if (!speechSupported || !recognitionRef.current) return

    if (isListening) {
      recognitionRef.current.stop()
      setIsListening(false)
    } else {
      // Clean up any previous interim text
      setText((prev) => prev.replace("[FINAL]", ""))
      recognitionRef.current.start()
      setIsListening(true)
    }
  }

  const createParticles = () => {
    if (!textareaRef.current || !containerRef.current || !text.trim()) return

    setIsAnimating(true)

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop()
      setIsListening(false)
    }

    // Clean up text before creating particles
    const cleanText = text.replace("[FINAL]", "")

    const textarea = textareaRef.current
    const container = containerRef.current
    const containerRect = container.getBoundingClientRect()
    const textareaRect = textarea.getBoundingClientRect()

    // Calculate relative position of textarea within container
    const offsetX = textareaRect.left - containerRect.left
    const offsetY = textareaRect.top - containerRect.top

    // Get computed styles for accurate positioning
    const computedStyle = window.getComputedStyle(textarea)
    const paddingLeft = Number.parseInt(computedStyle.paddingLeft)
    const paddingTop = Number.parseInt(computedStyle.paddingTop)
    const paddingRight = Number.parseInt(computedStyle.paddingRight)
    const lineHeight = Number.parseInt(computedStyle.lineHeight) || 24
    const fontSize = Number.parseInt(computedStyle.fontSize) || 16

    const particleFontSize = fontSize + 5

    const availableWidth = textareaRect.width - paddingLeft - paddingRight
    const charWidth = particleFontSize * 0.6

    const particles: Particle[] = []

    const words = cleanText.split(/(\s+)/)
    let currentX = 0
    let currentY = 0
    let charIndex = 0

    words.forEach((word) => {
      const wordWidth = word.length * charWidth

      // Check if word fits on current line
      if (currentX + wordWidth > availableWidth && currentX > 0) {
        currentX = 0
        currentY += lineHeight
      }

      // Create particles for each character in the word
      word.split("").forEach((char) => {
        if (char.trim()) {
          const x = offsetX + paddingLeft + currentX
          const y = offsetY + paddingTop + currentY + particleFontSize * 0.8

          particles.push({
            id: `particle-${charIndex}`,
            char,
            x,
            y,
            delay: charIndex * 50,
          })
        }
        currentX += charWidth
        charIndex++
      })
    })

    // Create particle elements
    particles.forEach((particle) => {
      const particleElement = document.createElement("div")
      particleElement.className = "particle"
      particleElement.textContent = particle.char
      particleElement.style.left = `${particle.x}px`
      particleElement.style.top = `${particle.y}px`
      particleElement.style.fontSize = `${particleFontSize}px`
      particleElement.style.color = "#5FB3B3"

      container.appendChild(particleElement)

      // Start animation with delay
      setTimeout(() => {
        particleElement.classList.add("particle-animate")
      }, particle.delay)

      // Remove particle after animation
      setTimeout(() => {
        if (container.contains(particleElement)) {
          container.removeChild(particleElement)
        }
      }, particle.delay + 1200)
    })

    // Clear textarea gradually
    setTimeout(() => {
      setText("")
    }, 500)

    const dissolveCompleteTime = Math.max(particles.length * 50 + 1200, 2000)
    setTimeout(() => {
      setIsAnimating(false)
      startBreathingSequence()
    }, dissolveCompleteTime)
  }

  const startBreathingSequence = () => {
    setIsBreathing(true)
    setBreathingPhase("in")
    setBreathingText("breathe in...")

    // Breathe in phase (4 seconds)
    setTimeout(() => {
      setBreathingPhase("hold")
      setBreathingText("hold...")
    }, 4000)

    // Hold phase (2 seconds)
    setTimeout(() => {
      setBreathingPhase("out")
      setBreathingText("breathe out...")
    }, 6000)

    // Complete sequence (4 more seconds)
    setTimeout(() => {
      setIsBreathing(false)
      setBreathingText("")
      setBreathingPhase("in")
    }, 10000)
  }

  const displayText = text.replace("[FINAL]", "")

  return (
    <div
      ref={containerRef}
      className={`relative min-h-screen flex flex-col items-center justify-center p-8 overflow-hidden transition-colors duration-[10000ms] ${
        isBreathing ? "bg-gradient-to-br from-slate-50 to-emerald-50" : "bg-background"
      }`}
    >
      {isBreathing && (
        <div className="fixed inset-0 flex flex-col items-center justify-center z-10 bg-gradient-to-br from-slate-50/90 to-emerald-50/90 backdrop-blur-sm">
          <div className="text-center space-y-8">
            <div className="relative flex items-center justify-center">
              <div
                className={`w-32 h-32 rounded-full border-4 border-emerald-300 transition-all duration-1000 ${
                  breathingPhase === "in"
                    ? "scale-125 border-emerald-400"
                    : breathingPhase === "hold"
                      ? "scale-125 border-emerald-500"
                      : "scale-75 border-emerald-200"
                }`}
              />
              <div
                className={`absolute w-24 h-24 rounded-full bg-emerald-200/50 transition-all duration-1000 ${
                  breathingPhase === "in" ? "scale-125" : breathingPhase === "hold" ? "scale-125" : "scale-75"
                }`}
              />
            </div>

            <p className="text-2xl font-medium text-emerald-700 font-sans">{breathingText}</p>
          </div>
        </div>
      )}

      <div className="w-full max-w-2xl mx-auto text-center space-y-8">
        <div className="space-y-2">
          <h1 className="font-bold text-primary tracking-tight font-sans text-6xl">dissolve your worries</h1>
          <p className="text-muted-foreground/50 font-semibold font-sans text-xl">
            take a deep breath. you are safe here
          </p>
        </div>

        <div className="space-y-6">
          <p className="text-muted-foreground leading-relaxed text-center max-w-xl mx-auto text-sm">
            Writing or speaking about stressful thoughts helps your brain process them.{" "}
            <a
              href="https://www.cambridge.org/core/journals/advances-in-psychiatric-treatment/article/emotional-and-physical-health-benefits-of-expressive-writing/ED2976A61F5DE56B46F07A1CE9EA9F9F"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#5FB3B3] no-underline hover:text-[#4A9999] transition-colors duration-200"
            >
              Research
            </a>{" "}
            shows it reduces intrusive thoughts and lowers stress.
          </p>

          {speechSupported && (
            <div className="flex justify-center">
              <div className="flex items-center space-x-3">
                {isListening && (
                  <div className="flex items-center space-x-2">
                    <div className="relative">
                      <div className="w-3 h-3 bg-[#5FB3B3] rounded-full animate-pulse"></div>
                      <div className="absolute inset-0 w-3 h-3 bg-[#5FB3B3] rounded-full animate-ping opacity-75"></div>
                    </div>
                    <span className="text-sm text-[#5FB3B3] font-medium">listening... tap to stop</span>
                  </div>
                )}
                <Button
                  onClick={toggleSpeechRecognition}
                  disabled={isAnimating}
                  variant="ghost"
                  size="sm"
                  className={`p-3 transition-all duration-200 bg-[rgba(175,217,217,1)] ${
                    isListening
                      ? "bg-[#5FB3B3]/10 text-[#5FB3B3] hover:bg-[#5FB3B3]/20"
                      : "hover:bg-muted text-muted-foreground hover:text-foreground"
                  }`}
                  title={isListening ? "stop listening" : "start voice input"}
                >
                  {isListening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5 text-white" />}
                </Button>
              </div>
            </div>
          )}

          <div className="relative">
            <Textarea
              ref={textareaRef}
              value={displayText}
              onChange={(e) => setText(e.target.value)}
              placeholder="Write or speak what is on your mind, this text will disappear when you let it go"
              className="min-h-[200px] bg-input border-border resize-none focus:ring-2 focus:ring-[#5FB3B3] focus:border-[#5FB3B3] focus:outline-none transition-all duration-200 placeholder:text-muted-foreground/50 font-default font-regular text-lg leading-relaxed"
              disabled={isAnimating}
            />
          </div>

          <p className="text-muted-foreground uppercase tracking-wider text-center text-xs font-light">
            this is a temporary space. nothing will be saved.
          </p>

          <Button
            onClick={createParticles}
            disabled={!displayText.trim() || isAnimating}
            className="bg-[#5FB3B3] hover:bg-[#4A9999] text-white px-8 py-6 text-lg font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed font-sans min-h-[48px] focus:outline-none focus:ring-2 focus:ring-[#5FB3B3] focus:ring-offset-2 active:bg-[#3D8080]"
          >
            {isAnimating ? "letting go..." : "let it go"}
          </Button>
        </div>
      </div>
    </div>
  )
}
