import type { Metadata } from "next"
import "./globals.css"
import Footer from "../components/layout/Footer"
import Header from "../components/layout/Header"

const siteUrl = "https://worldspeak.pl"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Szkoła językowa Warszawa – angielski i hiszpański | Worldspeak",
  description:
    "Kursy angielskiego i hiszpańskiego w Worldspeak: Warszawa (Wilanów, Mokotów) i online. Zajęcia dla dzieci, młodzieży i dorosłych. Sprawdź ofertę.",
  icons: {
    icon: [
      {
        url: "/favicon.ico",
        type: "image/x-icon",
      },
      {
        url: "/icon.png",
        type: "image/png",
      },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Worldspeak | Szkoła językowa w Warszawie",
    description:
      "Nauka języków w Warszawie (Wilanów, Mokotów) i online. Zajęcia dla dzieci, młodzieży i dorosłych.",
    siteName: "Worldspeak",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "/logo.jpg",
      },
    ],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pl">
      <body id="top">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}
