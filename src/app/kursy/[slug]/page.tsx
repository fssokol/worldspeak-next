import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { coursePages } from "@/data/coursePages"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return coursePages.map(({ slug }) => ({ slug }))
}
export const dynamicParams = false

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const course = coursePages.find(item => item.slug === slug)
  if (!course) return {}
  const title = course.title + (slug === "angielski-online" ? "" : " | Worldspeak")
  return {
    title,
    description: course.description,
    alternates: { canonical: "/kursy/" + slug },
    openGraph: { title, description: course.description, url: "/kursy/" + slug, siteName: "Worldspeak", locale: "pl_PL", type: "website" },
  }
}

export default async function CoursePage({ params }: Props) {
  const { slug } = await params
  const course = coursePages.find(item => item.slug === slug)
  if (!course) notFound()
  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <Link href="/#kursy" className="text-sm font-semibold text-[#7a20f2]">← Wszystkie kursy Worldspeak</Link>
      <div className="mt-6 rounded-[2rem] border border-[#eadcff] bg-[#fcf9ff] p-6 sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-widest text-[#7a20f2]">Worldspeak • Oferta kursów</p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">{course.title}</h1>
        <p className="mt-5 text-lg leading-8 text-slate-600">{course.intro}</p>
      </div>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {course.sections.map(section => (
          <section key={section.title} className="rounded-[1.6rem] border border-[#eadcff] bg-white p-6">
            <h2 className="text-2xl font-semibold text-slate-950">{section.title}</h2>
            <p className="mt-3 leading-7 text-slate-600">{section.body}</p>
          </section>
        ))}
      </div>
      <section className="mt-8 rounded-[1.6rem] border border-[#eadcff] p-6">
        <h2 className="text-2xl font-semibold text-slate-950">Sprawdź dostępność i zapisy</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          {course.links.map(link => link.href.startsWith("https://") ? (
            <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#8b2cf5] px-5 py-3 text-sm font-semibold text-white">{link.label} ↗</a>
          ) : (
            <Link key={link.href} href={link.href} className="rounded-full bg-[#8b2cf5] px-5 py-3 text-sm font-semibold text-white">{link.label}</Link>
          ))}
        </div>
        <p className="mt-4 text-sm text-slate-600">Masz pytania? <Link href="/#kontakt" className="font-semibold text-[#7a20f2]">Skontaktuj się z nami.</Link></p>
      </section>
    </main>
  )
}
