const CREATOR_URL = "https://x.com/nocheerleader"

const RESEARCH_URL =
  "https://www.cambridge.org/core/journals/advances-in-psychiatric-treatment/article/emotional-and-physical-health-benefits-of-expressive-writing/ED2976A61F5DE56B46F07A1CE9EA9F9F"

export function SiteFooter() {
  return (
    <footer className="flex flex-col items-center gap-3 px-6 pb-10 text-center">
      <p className="max-w-md text-pretty text-[15px] leading-relaxed text-muted-foreground">
        {"writing or speaking about stressful thoughts helps your brain process them. "}
        <a
          href={RESEARCH_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-foreground underline decoration-primary/40 underline-offset-4 transition-colors hover:decoration-primary"
        >
          research shows
        </a>
        {" it can quiet intrusive thoughts and lower stress."}
      </p>
      <p className="text-sm text-muted-foreground/80">
        {"made with care by "}
        <a
          href={CREATOR_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-foreground underline decoration-primary/40 underline-offset-4 transition-colors hover:decoration-primary"
        >
          nocheerleader
        </a>
      </p>
    </footer>
  )
}
