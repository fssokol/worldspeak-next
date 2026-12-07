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
      <WhySection />
      <TeamSection />
      <FaqSection />
      <ContactSection />
    </main>
  )
}
