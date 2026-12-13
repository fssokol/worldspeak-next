import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Angielski dla dzieci Mokotów – English Stars | Worldspeak",
  description: "English Stars – angielski dla dzieci w wieku 3–6 lat w Centrum Łowicka na Mokotowie. Sprawdź zapisy na zajęcia Worldspeak.",
  alternates: { canonical: "/mokotow" },
  openGraph: { title: "Angielski dla dzieci na Mokotowie | Worldspeak", description: "English Stars – zajęcia dla dzieci w wieku 3–6 lat w Centrum Łowicka.", url: "/mokotow", siteName: "Worldspeak", locale: "pl_PL", type: "website" },
}

export default function MokotowPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <Link href="/" className="text-sm font-semibold text-[#7a20f2]">← Strona główna</Link>
      <section className="mt-6 rounded-[2rem] border border-[#eadcff] bg-[#fcf9ff] p-6 sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-widest text-[#7a20f2]">Warszawa • Mokotów</p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">Angielski dla dzieci na Mokotowie</h1>
        <p className="mt-5 text-lg leading-8 text-slate-600">English Stars to zajęcia Worldspeak dla dzieci w wieku 3–6 lat w Centrum Łowicka. Dzieci poznają angielski przez gry, ruch, piosenki i opowieści.</p>
        <p className="mt-5 text-3xl font-bold text-[#591ab1]">220 zł <span className="text-base font-normal text-slate-600">/ mies.</span></p>
        <a href="https://www.strefazajec.pl/course/view/id/89409" target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex rounded-full bg-[#8b2cf5] px-6 py-3 font-semibold text-white">Sprawdź terminy i zapisy w Strefie Zajęć ↗</a>
      </section>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <section className="rounded-[1.6rem] border border-[#eadcff] p-6">
          <h2 className="text-2xl font-semibold">Grupa młodsza: 3–4 lata</h2>
          <p className="mt-3 leading-7 text-slate-600">Nauka przez ruch, zabawę, ilustracje i powtarzanie. Dzieci oswajają się z brzmieniem angielskiego bez konieczności pisania.</p>
        </section>
        <section className="rounded-[1.6rem] border border-[#eadcff] p-6">
          <h2 className="text-2xl font-semibold">Grupa starsza: 5–6 lat</h2>
          <p className="mt-3 leading-7 text-slate-600">Zabawy językowe, historyjki, piosenki i pierwsze ćwiczenia związane z literami, dopasowane do wieku dzieci.</p>
        </section>
      </div>
      <p className="mt-8 text-slate-600">Aktualne terminy, ceny i wolne miejsca podaje organizator w systemie zapisów. Szukasz zajęć dla starszego dziecka? <Link href="/kursy/angielski-dla-dzieci" className="font-semibold text-[#7a20f2]">Zobacz pozostałe kursy.</Link></p>
    </main>
  )
}
