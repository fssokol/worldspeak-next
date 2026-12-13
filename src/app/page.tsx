import type { Metadata } from "next"
import Link from "next/link"
import { coursePages } from "@/data/coursePages"
import { companyInfo, googleReviewsShareUrl } from "@/data/companyInfo"
import ContactSection from "../sections/ContactSection"
import FaqSection from "../sections/FaqSection"
import HeroSection from "../sections/HeroSection"
import TeamSection from "../sections/TeamSection"
import WhySection from "../sections/WhySection"

export const metadata: Metadata = {
  alternates: { canonical: "/" },
}

export default function Page() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "@id": "https://worldspeak.pl/#organization",
    name: "Szkoła Językowa Worldspeak",
    alternateName: companyInfo.shortName,
    legalName: companyInfo.businessName,
    url: companyInfo.website,
    logo: "https://worldspeak.pl/logo-mark.png",
    email: companyInfo.email,
    telephone: "+48505138996",
    sameAs: [companyInfo.instagram, companyInfo.facebook, googleReviewsShareUrl],
    areaServed: { "@type": "City", name: "Warszawa" },
  }
  return (
    <main className="pb-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }} />
      <HeroSection />
      <section id="kursy" className="mx-auto max-w-7xl scroll-mt-28 px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Kursy językowe – znajdź zajęcia dla siebie</h2>
        <p className="mt-3 max-w-3xl leading-7 text-slate-600">Poznaj ofertę angielskiego i hiszpańskiego w Warszawie oraz online. Wybierz kurs, sprawdź szczegóły i przejdź do zapisów.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {coursePages.map(course => (
            <Link key={course.slug} href={`/kursy/${course.slug}`} className="rounded-[1.6rem] border border-[#eadcff] bg-white p-6 transition hover:border-[#caa7ff]">
              <h3 className="text-xl font-semibold text-slate-950">{course.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{course.description}</p>
              <span className="mt-4 inline-block text-sm font-semibold text-[#7a20f2]">Zobacz kurs →</span>
            </Link>
          ))}
          <Link href="/wilanow" className="rounded-[1.6rem] border border-[#eadcff] bg-white p-6 transition hover:border-[#caa7ff]">
            <h3 className="text-xl font-semibold text-slate-950">Angielski i hiszpański w Wilanowie</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">Zajęcia dla dzieci, młodzieży i dorosłych w Centrum Kultury Wilanów. Poznaj kursy i terminy zapisów.</p>
            <span className="mt-4 inline-block text-sm font-semibold text-[#7a20f2]">Zobacz zajęcia →</span>
          </Link>
          <Link href="/mokotow" className="rounded-[1.6rem] border border-[#eadcff] bg-white p-6 transition hover:border-[#caa7ff]">
            <h3 className="text-xl font-semibold text-slate-950">Angielski na Mokotowie</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">English Stars dla dzieci w wieku 3–6 lat w Centrum Łowicka.</p>
            <span className="mt-4 inline-block text-sm font-semibold text-[#7a20f2]">Zobacz kurs →</span>
          </Link>
        </div>
      </section>
      <section id="cennik" className="mx-auto max-w-7xl scroll-mt-28 px-4 pb-14 pt-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-[#e5d7fa] bg-white p-5 shadow-sm sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#731ce6]">Sezon 2026/2027</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Kursy i ceny</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">Sprawdź miesięczny koszt zajęć stacjonarnych przed zapisem.</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {name:"Bajkowy Angielski",place:"Wilanów · 2 × 45 min / tydz.",price:260,url:"https://www.strefazajec.pl/course/view/id/86844"},
              {name:"Tween English",place:"Wilanów · 1 × 60 min / tydz.",price:192,url:"https://www.strefazajec.pl/course/view/id/86857"},
              {name:"Egzamin ósmoklasisty",place:"Wilanów · 2 × 60 min / tydz.",price:300,url:"https://www.strefazajec.pl/course/view/id/86845"},
              {name:"Konwersacje dla licealistów",place:"Wilanów · 2 × 60 min / tydz.",price:300,url:"https://www.strefazajec.pl/course/view/id/86846"},
              {name:"Fluent Conversations A2–B1",place:"Wilanów · 1 × 60 min / tydz.",price:192,url:"https://www.strefazajec.pl/course/view/id/86848"},
              {name:"Hiszpański dla dorosłych",place:"Wilanów · 1 × 60 min / tydz.",price:192,url:"https://www.strefazajec.pl/course/view/id/87317"},
              {name:"English Stars",place:"Mokotów · dzieci 3–6 lat",price:220,url:"https://www.strefazajec.pl/course/view/id/89409"},
              {name:"Indywidualny angielski – Alicja",place:"Wilanów · 1 × 45 min / tydz.",price:360,url:"https://www.strefazajec.pl/course/view/id/98053"},
            ].map(item => (
              <article key={item.name} className="flex flex-col rounded-2xl border border-[#eadcff] bg-[#fcf9ff] p-5">
                <h3 className="font-bold text-slate-950">{item.name}</h3>
                <p className="mt-1 text-sm text-slate-600">{item.place}</p>
                <p className="mt-4 text-3xl font-bold tracking-tight text-[#591ab1]">{item.price} zł <span className="text-sm font-normal text-slate-600">/ mies.</span></p>
                <a href={item.url} target="_blank" rel="noopener noreferrer" className="mt-4 text-sm font-bold text-[#731ce6] hover:underline">Szczegóły i zapisy ↗</a>
              </article>
            ))}
            <article className="rounded-2xl border border-[#eadcff] bg-white p-5">
              <h3 className="font-bold text-slate-950">Pozostałe kursy stacjonarne</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">Zapytaj o aktualny koszt i dostępne terminy przed podjęciem decyzji.</p>
              <Link href="/#kontakt" className="mt-4 inline-block text-sm font-bold text-[#731ce6] hover:underline">Zapytaj o cenę →</Link>
            </article>
          </div>
          <p className="mt-5 text-xs leading-5 text-slate-600">Ceny wybranych zajęć według oferty organizatorów na sezon 2026/2027, sprawdzone 13.12.2026. Niektóre kursy wymagają osobnego zakupu podręcznika. Aktualne warunki, dodatkowe opłaty i dostępność znajdziesz w systemie zapisów.</p>
          <div className="mt-8 border-t border-[#eadcff] pt-6">
            <h3 className="text-2xl font-bold text-slate-950">Worldspeak Online</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">Lekcje na żywo z lektorem. Opłata miesięczna zależy od liczby zaplanowanych zajęć.</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {[
                {name:"Grupowe",detail:"1 lub 2 razy w tygodniu",price:35},
                {name:"Worldspeak Duo",detail:"60 minut · 2 osoby",price:65},
                {name:"Indywidualne",detail:"30 minut",price:70},
                {name:"Indywidualne",detail:"45 minut",price:90},
                {name:"Indywidualne",detail:"60 minut",price:120},
              ].map(item => (
                <article key={item.detail} className="rounded-2xl border border-[#eadcff] bg-[#fcf9ff] p-5">
                  <h4 className="font-bold text-slate-950">{item.name}</h4>
                  <p className="mt-1 text-sm text-slate-600">{item.detail}</p>
                  <p className="mt-3 text-3xl font-bold tracking-tight text-[#591ab1]">{item.price} zł <span className="text-sm font-normal text-slate-600">{item.name === "Worldspeak Duo" ? "/ os. / lekcję" : "/ lekcję"}</span></p>
                  <p className="mt-2 text-sm text-slate-600">Przykład: 4 lekcje – {item.price * 4} zł{item.name === "Worldspeak Duo" ? "/os." : ""}</p>
                  {item.name === "Worldspeak Duo" && <Link href="/zajecia-online#duo" className="mt-3 inline-block text-sm font-bold text-[#731ce6] hover:underline">Poznaj Duo →</Link>}
                </article>
              ))}
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-600">Zgłoszenie do grupy jest bezpłatne. Grupa startuje po potwierdzeniu minimum 4 uczestników; dopiero wtedy następuje płatność.</p>
            <p className="mt-2 text-xs text-slate-600">Stawki grupowe i indywidualne według panelu z 4.10.2026. Duo – nowa oferta. Aktualna cena i dostępność wymagają potwierdzenia przed zapisem.</p>
            <a href="https://online.worldspeak.pl/zapisy" className="mt-4 inline-flex rounded-full bg-[#731ce6] px-5 py-3 text-sm font-bold text-white hover:bg-[#591ab1]">Sprawdź kursy online →</a>
          </div>
        </div>
      </section>
      <WhySection />
      <TeamSection />
      <FaqSection />
      <ContactSection />
    </main>
  )
}
