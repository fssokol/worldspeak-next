import type { Metadata } from "next"
import Link from "next/link"
import { companyInfo, googleReviewsShareUrl } from "@/data/companyInfo"
import ContactSection from "../sections/ContactSection"
import FaqSection from "../sections/FaqSection"
import HeroSection from "../sections/HeroSection"
import TeamSection from "../sections/TeamSection"
import WhySection from "../sections/WhySection"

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
const courses = [
  { title: "Dzieci", note: "Ciekawość, zabawa i pierwsze rozmowy.", href: "/kursy/angielski-dla-dzieci" },
  { title: "Młodzież", note: "Pewność w rozmowie. Spokój przed egzaminem.", href: "/kursy/egzamin-osmoklasisty" },
  { title: "Dorośli", note: "Język, który przydaje się poza salą lekcyjną.", href: "/kursy/angielski-dla-doroslych" },
  { title: "Hiszpański", note: "Nowy język. Nowe miejsca i możliwości.", href: "/kursy/hiszpanski" },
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
      <section id="kursy" className="ws-section ws-offer">
        <div className="ws-section-intro">
          <div><p className="ws-eyebrow">01 / Twoje miejsce w Worldspeak</p><h2>Dobry język.<br />Na każdym etapie.</h2></div>
          <p>Angielski i hiszpański dla dzieci, młodzieży i dorosłych. Wybierz zajęcia dopasowane do siebie.</p>
        </div>
        <div className="ws-course-list">
          {courses.map((course, index) => <Link key={course.href} href={course.href} className="ws-course-row"><span className="ws-number">0{index + 1}</span><h3>{course.title}</h3><p>{course.note}</p><span aria-hidden="true">↗</span></Link>)}
        </div>
        <nav className="ws-locations" aria-label="Miejsca prowadzenia zajęć"><span>Spotkajmy się</span><Link href="/wilanow">Wilanów ↗</Link><Link href="/mokotow">Mokotów ↗</Link><Link href="/kursy/angielski-online">Online ↗</Link></nav>
      </section>
      <section id="cennik" className="ws-pricing">
        <div className="ws-section">
          <div className="ws-section-intro"><div><p className="ws-eyebrow">02 / Oferta i ceny</p><h2>Wybierz swój<br /><em>rytm nauki.</em></h2></div><p>Lekcje na żywo z lektorem, gdziekolwiek jesteś. Zobacz cenę, zanim zdecydujesz się na zapis.</p></div>
          <div className="ws-price-grid">
            {[
              {name:"W grupie",detail:"Online · 1 lub 2 razy w tygodniu",price:35,unit:"za lekcję",text:"Regularne spotkania i rozmowy z innymi uczestnikami.",href:"https://online.worldspeak.pl/zapisy",cta:"Sprawdź grupy"},
              {name:"We dwoje",detail:"Worldspeak Duo · 60 minut",price:65,unit:"za osobę / lekcję",text:"Wspólny cel i czas na rozmowę. Angielski lub hiszpański w parze.",href:"/duo",cta:"Poznaj Duo"},
              {name:"Indywidualnie",detail:"Online · 60 minut",price:120,unit:"za lekcję",text:"Pełna uwaga lektora i przestrzeń na Twoje potrzeby.",href:"https://online.worldspeak.pl/zapisy",cta:"Sprawdź dostępność"},
            ].map(item => <article key={item.name} className="ws-price"><p className="ws-price-detail">{item.detail}</p><h3>{item.name}</h3><p className="ws-price-amount">{item.price} <span>zł</span></p><p className="ws-price-unit">{item.unit}</p><p className="ws-price-description">{item.text}</p><Link className="ws-text-link" href={item.href}>{item.cta} <span aria-hidden="true">→</span></Link></article>)}
          </div>
          <p className="ws-price-note">Zgłoszenie do grupy jest bezpłatne. Start i płatność potwierdzamy po zebraniu minimum 4 osób. Opłata miesięczna zależy od liczby lekcji; cena Duo to 130 zł za parę za 60 minut. Dostępność potwierdzamy przed rozpoczęciem zajęć.</p>
          <details className="ws-local-prices">
            <summary><span><span className="ws-eyebrow">Warszawa · sezon 2026/2027</span><span className="ws-local-title">Cennik zajęć stacjonarnych</span></span><span className="ws-expand" aria-hidden="true">+</span></summary>
            <div className="ws-price-table">{prices.map(item => <article key={item.name}><div><h3>{item.name}</h3><p>{item.place}</p></div><p className="ws-local-amount">{item.price} zł <span>/ mies.</span></p><a href={item.url} target="_blank" rel="noopener noreferrer" aria-label={`Szczegóły i zapisy: ${item.name}`}>Zapisy ↗</a></article>)}</div>
            <p className="ws-price-note">Ceny według oferty organizatorów na sezon 2026/2027, sprawdzone 13.12.2026. Niektóre zajęcia wymagają zakupu podręcznika. Szczegóły i dostępność znajdziesz w systemie zapisów. O pozostałe kursy <a href="#kontakt">zapytaj nas</a>.</p>
          </details>
        </div>
      </section>
      <WhySection />
      <TeamSection />
      <FaqSection />
      <ContactSection />
    </main>
  )
}
