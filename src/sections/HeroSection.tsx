import Image from "next/image"

export default function HeroSection() {
  return (
    <section className="ws-hero">
      <div className="ws-hero-inner">
        <div className="ws-hero-copy">
          <p className="ws-eyebrow">Szkoła językowa · Warszawa i online</p>
          <h1>Język otwiera<br /><em>Twój świat.</em></h1>
          <p className="ws-hero-subtitle">Angielski i hiszpański.<br />Z uważnością na Ciebie.</p>
          <p className="ws-hero-description">Kameralne zajęcia, bliski kontakt z lektorem i przestrzeń, by mówić coraz swobodniej.</p>
          <div className="ws-hero-actions"><a className="ws-button" href="#kursy">Odkryj zajęcia <span aria-hidden="true">→</span></a><a className="ws-text-link" href="#cennik">Zobacz ceny</a></div>
        </div>
        <figure className="ws-hero-photo"><div className="ws-hero-image"><Image src="/zajeciaduze_900.webp" alt="Materiały i dekoracje na warsztatach Winter Tea w Worldspeak" fill sizes="(min-width: 1000px) 45vw, 100vw" className="object-cover" preload /></div><figcaption><span>WORLDspeAK / Z życia szkoły</span><span>Język blisko codzienności.</span></figcaption></figure>
      </div>
      <div className="ws-hero-bottom"><span>Mów odważniej. Odkrywaj więcej.</span><a href="#kursy">Poznaj Worldspeak <span aria-hidden="true">↓</span></a></div>
    </section>
  )
}
