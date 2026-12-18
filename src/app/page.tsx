import type { Metadata } from "next"
import Link from "next/link"
import { companyInfo, googleReviewsShareUrl } from "@/data/companyInfo"
import ContactSection from "../sections/ContactSection"
import HeroSection from "../sections/HeroSection"
import TeamSection from "../sections/TeamSection"

export const metadata: Metadata = { alternates: { canonical: "/" } }
const prices = [
              {name:"Bajkowy Angielski",place:"Wilanów · 2 × 45 min / tydz.",price:260,url:"https://www.strefazajec.pl/course/view/id/86844"},
              {name:"Tween English",place:"Wilanów · 1 × 60 min / tydz.",price:192,url:"https://www.strefazajec.pl/course/view/id/86857"},
              {name:"Egzamin ósmoklasisty",place:"Wilanów · 2 × 60 min / tydz.",price:300,url:"https://www.strefazajec.pl/course/view/id/86845"},
              {name:"Konwersacje dla licealistów",place:"Wilanów · 2 × 60 min / tydz.",price:300,url:"https://www.strefazajec.pl/course/view/id/86846"},
              {name:"Fluent Conversations A2–B1",place:"Wilanów · 1 × 60 min / tydz.",price:192,url:"https://www.strefazajec.pl/course/view/id/86848"},
              {name:"Hiszpański dla dorosłych",place:"Wilanów · 1 × 60 min / tydz.",price:192,url:"https://www.strefazajec.pl/course/view/id/87317"},
              {name:"English Stars",place:"Mokotów · dzieci 3–6 lat",price:220,url:"https://www.strefazajec.pl/course/view/id/89409"},
              {name:"Indywidualny angielski – Alicja",place:"Wilanów · 1 × 45 min / tydz.",price:360,url:"https://www.strefazajec.pl/course/view/id/98053"},
]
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
    <main className="premium-home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }} />
      <HeroSection />
      <section id="kursy" className="ws-pricing"><span id="cennik" className="ws-anchor" />
        <div className="ws-section">
          <div className="ws-section-intro"><div><h2>Zajęcia online</h2><p>Lekcje na żywo z lektorem.</p></div></div>
          <div className="ws-price-grid">
            {[
              {name:"W grupie",detail:"Online · 1 lub 2 razy w tygodniu",price:35,unit:"za lekcję",text:"Regularne spotkania i rozmowy z innymi uczestnikami.",href:"https://online.worldspeak.pl/zapisy",cta:"Zapisz się"},
              {name:"We dwoje",detail:"Worldspeak Duo · 60 minut",price:65,unit:"za osobę / lekcję",text:"Wspólny cel i czas na rozmowę. Angielski lub hiszpański w parze.",href:"https://online.worldspeak.pl/zapisy",cta:"Zapisz się"},
              {name:"Indywidualnie",detail:"Online · 60 minut",price:120,unit:"za lekcję",text:"Pełna uwaga lektora i przestrzeń na Twoje potrzeby.",href:"https://online.worldspeak.pl/zapisy",cta:"Zapisz się"},
            ].map(item => <article key={item.name} className="ws-price"><p className="ws-price-detail">{item.detail}</p><h3>{item.name}</h3><p className="ws-price-amount">{item.price} <span>zł</span></p><p className="ws-price-unit">{item.unit}</p><Link className="ws-text-link" href={item.href}>{item.cta} <span aria-hidden="true">→</span></Link></article>)}
          </div>
          <p className="ws-price-note">Grupy ruszają od 4 osób — zgłoszenie jest bezpłatne. Duo: 130 zł za parę. Opłata miesięczna zależy od liczby lekcji. Termin potwierdzamy przed rozpoczęciem zajęć.</p>
          <div className="ws-local-prices" id="stacjonarne">
            <h2 className="ws-local-heading">Zajęcia w Warszawie</h2>
            {(["Wilanów", "Mokotów"] as const).map(place => <section key={place} id={place === "Wilanów" ? "wilanow" : "mokotow"} className="ws-location-group"><h3>{place}</h3><div className="ws-price-table">{prices.filter(item => item.place.startsWith(place)).map(item => <article key={item.name}><div><h4>{item.name}</h4><p>{item.place.replace(place + " · ", "")}</p></div><p className="ws-local-amount">{item.price} zł <span>/ mies.</span></p><a href={item.url} target="_blank" rel="noopener noreferrer" aria-label={`Zapisy: ${item.name}, ${place}`}>Zapisy →</a></article>)}</div></section>)}
            <p className="ws-price-note">Ceny według oferty organizatorów na sezon 2026/2027, sprawdzone 13.12.2026. Niektóre zajęcia wymagają zakupu podręcznika. Szczegóły i dostępność znajdziesz w systemie zapisów. O pozostałe kursy <a href="#kontakt">zapytaj nas</a>.</p>
          </div>
        </div>
      </section>
      <TeamSection />
      <section id="opinie" className="border-y border-[#ded7d1] bg-[#f7f3ee]">
        <div className="ws-section">
          <div className="grid items-center gap-8 md:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#604759]">Google Maps</p>
              <h2>Opinie o Worldspeak</h2>
              <p className="mt-4 max-w-xl leading-relaxed text-[#665f66]">
                Przeczytaj aktualne opinie kursantów i rodziców na naszej wizytówce Google.
              </p>
            </div>
            <div className="flex flex-col items-start gap-4 md:items-end">
              <a href="https://www.google.com/maps/search/?api=1&amp;query=Worldspeak%20Warszawa&amp;query_place_id=ChIJ59QqTmag-KQRDqUKaebGygM" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 rounded-full bg-[#604759] px-7 py-4 font-semibold text-white hover:bg-[#302833]">
                Zobacz opinie w Google <span aria-hidden="true">↗</span>
              </a>
              <a href="https://search.google.com/local/writereview?placeid=ChIJ59QqTmag-KQRDqUKaebGygM" target="_blank" rel="noopener noreferrer" className="ws-text-link">
                Dodaj swoją opinię <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>
      <ContactSection />
    </main>
  )
}
