import { WorryDissolver } from "@/components/worry/worry-dissolver"
import { ThemeToggle } from "@/components/worry/theme-toggle"
import { SiteFooter } from "@/components/worry/site-footer"

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="flex justify-end px-6 pt-6">
        <ThemeToggle />
      </header>
      <main className="flex flex-1 flex-col items-center justify-center px-6 py-12">
        <WorryDissolver />
      </main>
      <SiteFooter />
    </div>
  )
}
