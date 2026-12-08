# Dissolve Your Worries

A quiet place to let go. Write or say what's on your mind, watch the words drift away, then take six slow breaths.

Nothing is saved. There are no accounts, no database, and nothing leaves your device. Your words exist only in the page until you let them go.

## How it works

1. **Write it down, or say it.** Type into the writing box, or tap the microphone and speak. Voice input uses your browser's built-in speech recognition and works in Chrome, Edge and Safari.
2. **Let it go.** Each letter lifts off from where it sat, drifts upward and blurs away.
3. **Breathe.** A guided breathing exercise follows: six breaths of 4 seconds in, 2 seconds hold, 6 seconds out. That's about 72 seconds in total. A row of dots shows your progress, and you can stop at any time with "i'm okay, stop" or the Escape key.

## Why it's built this way

- **Expressive writing.** Writing or speaking about stressful thoughts helps the brain process them. [Research](https://www.cambridge.org/core/journals/advances-in-psychiatric-treatment/article/emotional-and-physical-health-benefits-of-expressive-writing/ED2976A61F5DE56B46F07A1CE9EA9F9F) links it to fewer intrusive thoughts and lower stress.
- **Slow breathing with a longer exhale.** About 5 to 6 breaths a minute is the "resonance" range most often linked to lower anxiety. A 2023 Stanford study (Balban et al., *Cell Reports Medicine*) found that exhale-focused breathing improved mood more than mindfulness meditation did.
- **Calm by design.** The palette is a single soft teal-sage family, and there's a low-glare **dusk** mode for late-night worries. It follows your device setting by default. If you have "reduce motion" turned on, the animations become gentle fades.

## Tech

- [Next.js](https://nextjs.org) (App Router) with React and TypeScript
- Tailwind CSS v4, with all colors kept in design tokens in `app/globals.css`
- `next-themes` for day and dusk mode
- Fonts: Poiret One for the headline, Geist for everything else

### Project structure

```
app/
  layout.tsx            fonts, metadata, theme provider
  page.tsx              page layout
  globals.css           color tokens and animations
components/worry/
  worry-dissolver.tsx   main experience
  worry-input.tsx       writing box and microphone button
  breathing-overlay.tsx guided breathing screen
  theme-toggle.tsx      day / dusk switch
  site-footer.tsx       research note and credit
hooks/
  use-breathing.ts      breathing timing (six breaths)
  use-speech-input.ts   voice-to-text
lib/
  dissolve-text.ts      floating-letter effect
```

### Run it locally

```bash
pnpm install
pnpm dev
```

Then open http://localhost:3000.

## Credits

Made with care by [nocheerleader](https://x.com/nocheerleader). Built with [v0](https://v0.app) and deployed on [Vercel](https://vercel.com).
