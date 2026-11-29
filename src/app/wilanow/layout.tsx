import type { Metadata } from "next"
import type { ReactNode } from "react"

const title = "Angielski i hiszpański Wilanów | Worldspeak"
const description = "Kursy angielskiego i hiszpańskiego w Warszawie-Wilanowie. Zajęcia dla dzieci, młodzieży i dorosłych, konwersacje i przygotowanie do egzaminu ósmoklasisty."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/wilanow" },
  openGraph: {
    title,
    description,
    url: "https://worldspeak.pl/wilanow",
    siteName: "Worldspeak",
    locale: "pl_PL",
    type: "website",
    images: ["/logo.jpg"],
  },
}

export default function WilanowLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
