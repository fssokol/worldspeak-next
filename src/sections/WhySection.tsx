import { featuredGoogleReviews, googleReviewsShareUrl } from "@/data/companyInfo"
export default function WhySection() {
  return <section id="dlaczegomy" className="ws-section ws-reviews"><div className="ws-section-intro"><div><p className="ws-eyebrow">03 / Głosy naszych kursantów</p><h2>Najlepiej mówią<br /><em>o nas ludzie.</em></h2></div><a className="ws-text-link" href={googleReviewsShareUrl} target="_blank" rel="noopener noreferrer">Opinie w Google ↗</a></div><div className="ws-review-grid">{featuredGoogleReviews.map((item,index) => <figure key={index}><span className="ws-quote" aria-hidden="true">“</span><blockquote>{item.text}</blockquote><figcaption>{item.authorName}<span>Opinia z wizytówki Google</span></figcaption></figure>)}</div></section>
}
