"use client"

import { useState, type MouseEvent } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"

function scrollToElement(id: string) {
  const element = document.getElementById(id)

  if (!element) {
    return false
  }

  const top = Math.max(
    element.getBoundingClientRect().top + window.scrollY - (document.querySelector('header')?.offsetHeight ?? 96) - 12,
    0,
  )

  window.scrollTo({ top, behavior: "smooth" })
  return true
}

export default function Header() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogoClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()

    if (pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" })
      return
    }

    window.location.assign("/")
  }

  const handleSectionClick =
    (id: string) => (event: MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault()

      if (pathname === "/") {
        if (!scrollToElement(id)) {
          window.location.assign(`/#${id}`)
        }
        return
      }

      window.location.assign(`/#${id}`)
    }

  const handleOnlineClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()

    if (pathname === "/zajecia-online") {
      window.scrollTo({ top: 0, behavior: "smooth" })
      return
    }

    window.location.assign("/zajecia-online")
  }

  const handleSignupClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()

    if (pathname === "/zajecia-online") {
      if (!scrollToElement("online-form")) {
        window.location.assign("/zajecia-online#online-form")
      }
      return
    }

    if (pathname === "/") {
      if (!scrollToElement("kontakt")) {
        window.location.assign("/#kontakt")
      }
      return
    }

    window.location.assign("/#kontakt")
  }

  if (pathname === "/") return (
    <header className="ws-header">
      <div className="ws-header-inner">
        <Link href="/" onClick={handleLogoClick} className="ws-brand"><Image src="/logo-mark.png" alt="" width={44} height={44} /><span>Worldspeak<small>WARSZAWA · ONLINE</small></span></Link>
        <nav className="ws-desktop-nav" aria-label="Menu główne"><a href="#kursy">Online</a><a href="#wilanow">Wilanów</a><a href="#mokotow">Mokotów</a><a href="#onas">O nas</a><a href="#kontakt">Kontakt</a></nav>
        <a href="#kontakt" className="ws-header-cta">Porozmawiajmy <span aria-hidden="true">↗</span></a>
        <button type="button" className="ws-menu-toggle" aria-expanded={menuOpen} aria-controls="ws-mobile-menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? "Zamknij −" : "Menu +"}</button>
      </div>
      {menuOpen && <nav id="ws-mobile-menu" className="ws-mobile-nav" aria-label="Menu mobilne">{[["Online","kursy"],["Wilanów","wilanow"],["Mokotów","mokotow"],["O nas","onas"],["Kontakt","kontakt"]].map(([label,id]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label} ↗</a>)}</nav>}
    </header>
  )

  return (
    <header className="sticky top-0 z-50 border-b border-[#eadcff] bg-white/92 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" onClick={handleLogoClick} className="flex items-center gap-3">
          <Image
            src="/logo-mark.png"
            alt="Worldspeak"
            width={56}
            height={56}
            className="h-12 w-12 rounded-2xl object-cover shadow-sm sm:h-14 sm:w-14"
            priority
          />
          <div className="leading-tight">
            <div className="text-xl font-bold tracking-tight text-slate-950">
              Worldspeak
            </div>
            <div className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
              Warszawa i online
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-4 text-sm font-medium text-slate-600 lg:flex">
          <Link
            href="/zajecia-online"
            onClick={handleOnlineClick}
            className="transition hover:text-[#7c25f5]"
          >
            Zajęcia online
          </Link>

          <a
            href="https://www.strefazajec.pl/course/view/id/89409"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-[#7c25f5]"
          >
            Zajęcia Mokotów
          </a>

          <Link
            href="/wilanow"
            className="transition hover:text-[#7c25f5]"
          >
            Zajęcia Wilanów
          </Link>

          <Link href="/#cennik" onClick={handleSectionClick("cennik")} className="font-semibold text-[#731ce6] hover:underline">Cennik</Link>

          <Link
            href="/#onas"
            onClick={handleSectionClick("onas")}
            className="transition hover:text-[#7c25f5]"
          >
            O nas i zespół
          </Link>

          <Link
            href="/#faq"
            onClick={handleSectionClick("faq")}
            className="transition hover:text-[#7c25f5]"
          >
            FAQ
          </Link>

          <Link
            href="/#kontakt"
            onClick={handleSectionClick("kontakt")}
            className="transition hover:text-[#7c25f5]"
          >
            Kontakt
          </Link>
        </nav>

        <Link
          href="/#kontakt"
          onClick={handleSignupClick}
          className="hidden rounded-full bg-[#8b2cf5] px-5 py-3 text-sm font-semibold text-white shadow-[0_14px_30px_rgba(139,44,245,0.28)] transition hover:-translate-y-0.5 hover:bg-[#741ce8] lg:inline-flex"
        >
          Zapisz się
        </Link>

        <Link
          href="/#kontakt"
          onClick={handleSignupClick}
          className="rounded-full bg-[#8b2cf5] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_14px_30px_rgba(139,44,245,0.28)] transition hover:-translate-y-0.5 hover:bg-[#741ce8] lg:hidden"
        >
          Zapisz się
        </Link>
      </div>
      <nav aria-label="Menu mobilne" className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 pb-3 text-sm font-semibold text-slate-700 lg:hidden">
        <Link href="/#kursy" className="shrink-0 rounded-full border border-[#eadcff] px-3 py-2">Kursy</Link>
        <Link href="/#cennik" className="shrink-0 rounded-full border border-[#d8c0fa] px-3 py-2 text-[#731ce6]">Cennik</Link>
        <Link href="/wilanow" className="shrink-0 rounded-full border border-[#eadcff] px-3 py-2">Wilanów</Link>
        <Link href="/mokotow" className="shrink-0 rounded-full border border-[#eadcff] px-3 py-2">Mokotów</Link>
        <Link href="/kursy/angielski-online" className="shrink-0 rounded-full border border-[#eadcff] px-3 py-2">Online</Link>
        <Link href="/#onas" className="shrink-0 rounded-full border border-[#eadcff] px-3 py-2">O nas</Link>
      </nav>
    </header>
  )
}

