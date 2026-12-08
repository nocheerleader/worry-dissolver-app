interface LetterPosition {
  char: string
  x: number
  y: number
}

const MAX_STAGGER_MS = 1600
const PARTICLE_LIFETIME_MS = 2400

function readTextareaLayout(textarea: HTMLTextAreaElement, container: HTMLElement) {
  const style = window.getComputedStyle(textarea)
  const textareaRect = textarea.getBoundingClientRect()
  const containerRect = container.getBoundingClientRect()
  const paddingLeft = Number.parseFloat(style.paddingLeft)
  const paddingRight = Number.parseFloat(style.paddingRight)
  const fontSize = Number.parseFloat(style.fontSize)
  return {
    font: `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`,
    fontSize,
    lineHeight: Number.parseFloat(style.lineHeight) || fontSize * 1.6,
    originX: textareaRect.left - containerRect.left + paddingLeft,
    originY: textareaRect.top - containerRect.top + Number.parseFloat(style.paddingTop) - textarea.scrollTop,
    availableWidth: textareaRect.width - paddingLeft - paddingRight,
  }
}

// Measuring with the real font means each letter starts exactly where it sat in the box.
function layoutLetters(text: string, layout: TextareaLayout): LetterPosition[] {
  const context = document.createElement("canvas").getContext("2d")
  if (!context) return []
  context.font = layout.font

  const letters: LetterPosition[] = []
  let cursorX = 0
  let cursorY = 0

  for (const line of text.split("\n")) {
    for (const word of line.split(/(\s+)/)) {
      const wordWidth = context.measureText(word).width
      if (cursorX + wordWidth > layout.availableWidth && cursorX > 0 && word.trim()) {
        cursorX = 0
        cursorY += layout.lineHeight
      }
      for (const char of word) {
        if (char.trim()) letters.push({ char, x: layout.originX + cursorX, y: layout.originY + cursorY })
        cursorX += context.measureText(char).width
      }
    }
    cursorX = 0
    cursorY += layout.lineHeight
  }
  return letters
}

type TextareaLayout = ReturnType<typeof readTextareaLayout>

function spawnParticle(container: HTMLElement, letter: LetterPosition, delayMs: number, layout: TextareaLayout) {
  const element = document.createElement("span")
  element.className = "particle"
  element.textContent = letter.char
  element.style.left = `${letter.x}px`
  element.style.top = `${letter.y}px`
  element.style.font = layout.font
  element.style.lineHeight = `${layout.lineHeight}px`
  element.style.setProperty("--drift", `${Math.round((Math.random() - 0.5) * 80)}px`)
  container.appendChild(element)

  window.setTimeout(() => element.classList.add("particle-animate"), delayMs)
  window.setTimeout(() => element.remove(), delayMs + PARTICLE_LIFETIME_MS)
}

/** Turns the textarea's text into floating letters. Returns how long the whole effect takes, in ms. */
export function dissolveText(textarea: HTMLTextAreaElement, container: HTMLElement, text: string): number {
  const layout = readTextareaLayout(textarea, container)
  const letters = layoutLetters(text, layout)
  // Long worries would take forever at a fixed delay per letter, so the stagger is capped.
  const staggerMs = Math.min(40, MAX_STAGGER_MS / Math.max(letters.length, 1))

  letters.forEach((letter, index) => spawnParticle(container, letter, index * staggerMs, layout))
  return letters.length * staggerMs + PARTICLE_LIFETIME_MS
}
