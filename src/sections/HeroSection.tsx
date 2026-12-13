"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

const choices = [
  { label: "Dla dziecka", title: "Angielski dla dzieci", description: "Poznaj zajęcia dla przedszkolaków i uczniów – w Wilanowie i na Mokotowie.", href: "/kursy/angielski-dla-dzieci" },
  { label: "Dla nastolatka", title: "Angielski dla młodzieży", description: "Sprawdź przygotowanie do egzaminu ósmoklasisty lub zapytaj nas o konwersacje.", href: "/kursy/egzamin-osmoklasisty", extra: "/#kontakt" },
  { label: "Dla siebie", title: "Angielski dla dorosłych", description: "Rozwijaj swobodę rozmowy w codziennym życiu, podróży i pracy.", href: "/kursy/angielski-dla-doroslych" },
  { label: "Hiszpański", title: "¡Hola! Czas na hiszpański", description: "Poznaj zajęcia grupowe dla dorosłych oraz lekcje indywidualne.", href: "/kursy/hiszpanski" },
] as const

export default function HeroSection() {
  const [selected, setSelected] = useState<number | null>(null)
  const recommendation = selected === null ? null : choices[selected]

  return (
    <section className="relative overflow-hidden bg-[#faf7ff]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(139,44,245,0.12),transparent_40%),radial-gradient(circle_at_bottom_right,rgba(217,188,255,0.25),transparent_42%)]" />
      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-8 sm:px-6 lg:px-8 lg:pb-16 lg:pt-14">
        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#731ce6] sm:text-sm">Worldspeak · Warszawa i online</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-[1.06] tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
              Angielski i hiszpański w Warszawie<span className="text-[#731ce6]">.</span>
            </h1>
            <p className="mt-5 text-2xl font-semibold tracking-tight text-[#591ab1] sm:text-3xl">Mów odważniej. Odkrywaj więcej.</p>
            <p className="mt-4 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              Język to więcej niż słówka. To rozmowy, nowe możliwości i pewność siebie. Ucz się z Worldspeak w kameralnych grupach lub indywidualnie.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#dobierz-kurs" className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#731ce6] px-6 py-3 text-sm font-bold text-white shadow-[0_12px_28px_rgba(115,28,230,0.23)] hover:bg-[#591ab1] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#731ce6]">Znajdź swój kurs <span aria-hidden="true" className="ml-2">→</span></a>
              <a href="#kontakt" className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#d8c0fa] bg-white px-6 py-3 text-sm font-bold text-[#591ab1] hover:border-[#731ce6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#731ce6]">Porozmawiajmy</a>
            </div>
            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-slate-600">
              {["Wilanów", "Mokotów", "Zajęcia online"].map((item) => <span key={item} className="flex items-center gap-2"><span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#8b2cf5]" />{item}</span>)}
            </div>
          </div>
          <div className="relative isolate overflow-hidden rounded-[2rem] bg-[#591ab1] shadow-[0_20px_60px_rgba(78,26,148,0.18)]">
            <div className="relative aspect-[5/4] sm:aspect-[4/3]">
              <Image src="/zajeciaduze_900.webp" alt="Uczestnicy zajęć językowych Worldspeak" fill sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover" preload />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#200b3d]/90 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-8">
                <p className="text-xs font-bold uppercase tracking-[0.2em]">Tak uczymy w Worldspeak</p>
                <p className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">Prawdziwe rozmowy.<br />Prawdziwi ludzie.</p>
              </div>
            </div>
          </div>
        </div>

        <div id="dobierz-kurs" className="mt-9 scroll-mt-28 rounded-[2rem] border border-[#e5d7fa] bg-white p-5 shadow-[0_15px_45px_rgba(78,26,148,0.08)] sm:p-8 lg:mt-12">
          <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#731ce6]">Znajdź swoje miejsce</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">Jakiego kursu szukasz?</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">Wybierz jedną z opcji, a pokażemy Ci, od czego zacząć.</p>
              <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Wybierz rodzaj kursu">
                {choices.map((choice, index) => (
                  <button type="button" key={choice.label} aria-pressed={selected === index} onClick={() => setSelected(index)} className={`min-h-11 rounded-full border px-4 py-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#731ce6] ${selected === index ? "border-[#731ce6] bg-[#731ce6] text-white" : "border-[#e5d7fa] bg-white text-slate-800 hover:border-[#731ce6]"}`}>{choice.label}</button>
                ))}
              </div>
            </div>
            <div className="rounded-2xl bg-[#f7f1ff] p-5 sm:p-6">
              <div aria-live="polite">
                <h3 className="text-xl font-bold text-slate-950">{recommendation?.title ?? "Twoja przygoda z językiem zaczyna się tutaj"}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{recommendation?.description ?? "Sprawdź nasze kursy lub napisz do nas, jeśli potrzebujesz pomocy w wyborze."}</p>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
                <Link href={recommendation?.href ?? "/#kursy"} className="rounded-full bg-[#731ce6] px-5 py-3 text-sm font-bold text-white hover:bg-[#591ab1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#731ce6]">Zobacz ofertę <span aria-hidden="true">→</span></Link>
                <Link href="/#kontakt" className="text-sm font-bold text-[#591ab1] underline-offset-4 hover:underline">Zapytaj o zajęcia</Link>
              </div>
            </div>
          </div>
        </div>

        <nav aria-label="Miejsca prowadzenia zajęć" className="mt-5 grid gap-3 sm:grid-cols-3">
          {[
            { label: "Wilanów", description: "Kursy stacjonarne", href: "/wilanow" },
            { label: "Mokotów", description: "Kursy stacjonarne", href: "/mokotow" },
            { label: "Online", description: "Lekcje na żywo z lektorem", href: "/zajecia-online#online-form" },
          ].map((item) => (
            <Link key={item.label} href={item.href} className="group flex items-center justify-between gap-3 rounded-2xl border border-[#e5d7fa] bg-white px-5 py-4 hover:border-[#731ce6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#731ce6]">
              <div><p className="font-bold text-slate-950">{item.label}</p><p className="mt-1 text-sm text-slate-600">{item.description}</p></div>
              <span aria-hidden="true" className="text-xl text-[#731ce6]">→</span>
            </Link>
          ))}
        </nav>
      </div>
    </section>
  )
}
