import ContactForm from "@/components/forms/ContactForm"

export const metadata = {
  title: "Zajęcia online | Worldspeak",
  description:
    "Angielski i hiszpański online: zajęcia indywidualne, grupowe i Worldspeak Duo w parach.",
}

export default function Page() {
  return (
    <main
      id="online-top"
      className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8"
    >
      <section className="section-shell overflow-hidden rounded-[2.2rem] p-5 sm:rounded-[2.8rem] sm:p-8 lg:p-10">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2rem] bg-gradient-to-br from-[#5416c9] via-[#7f23f6] to-[#d59dff] p-6 text-white shadow-[0_28px_80px_rgba(120,46,214,0.2)] sm:rounded-[2.4rem] sm:p-9">
            <div className="text-[11px] font-semibold uppercase tracking-[0.26em] text-white/80">
              Zajęcia online
            </div>

            <h1 className="font-display mt-5 text-[2.9rem] leading-[0.9] sm:text-[4.6rem]">
              Twój język. Twój rytm.
            </h1>

            <p className="mt-5 max-w-md text-base leading-7 text-white/85">
              Zostaw kontakt. Wrócimy z odpowiednią grupą, poziomem i dogodnym
              terminem.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.7rem] border border-white/15 bg-white/12 p-5">
                <div className="text-xs font-semibold uppercase tracking-[0.22em] text-white/70">
                  Dla kogo
                </div>
                <div className="mt-2 text-lg font-semibold">
                  Dzieci, młodzież, dorośli
                </div>
              </div>

              <div className="rounded-[1.7rem] border border-white/15 bg-white/12 p-5">
                <div className="text-xs font-semibold uppercase tracking-[0.22em] text-white/70">
                  Forma
                </div>
                <div className="mt-2 text-lg font-semibold">Na żywo z lektorem</div>
              </div>
            </div>
          </div>

          <div
            id="online-form"
            className="scroll-mt-32 rounded-[2rem] border border-[#eadcff] bg-white p-8 shadow-[0_18px_50px_rgba(120,46,214,0.08)] sm:rounded-[2.4rem] sm:p-9"
          >
            <div className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#8b2cf5]">
              Formularz
            </div>

            <h2 className="font-display mt-4 text-4xl leading-none text-slate-950 sm:text-5xl">
              Zapisz się.
            </h2>

            <ContactForm
              source="Zajęcia online"
              submitLabel="Wyślij zgłoszenie"
              topicOptions={[
                { label: "Zajęcia online", value: "online" },
                { label: "Worldspeak Duo – zajęcia w parach", value: "Worldspeak Duo – zajęcia w parach" },
                { label: "Dziecko", value: "dziecko" },
                { label: "Młodzież", value: "mlodziez" },
                { label: "Dorosły", value: "dorosly" },
              ]}
            />
          </div>
        </div>
      </section>
      <section id="duo" className="mt-8 scroll-mt-32 overflow-hidden rounded-[2rem] border border-[#e5d7fa] bg-white shadow-sm sm:rounded-[2.4rem]">
        <div className="grid gap-8 p-6 sm:p-9 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#731ce6]">Worldspeak Duo · Nowość</p>
            <h2 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl">Dwa głosy.<br /><span className="text-[#731ce6]">Jeden wspólny cel.</span></h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">Uczcie się angielskiego lub hiszpańskiego razem – z przyjacielem, partnerem, rodzeństwem albo koleżanką z pracy. Worldspeak Duo łączy indywidualne podejście lektora z naturalną rozmową i wzajemną motywacją.</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                ["Tylko 2 osoby", "Dużo przestrzeni na mówienie i informację zwrotną."],
                ["Wspólny poziom", "Dobieramy materiał do Waszych umiejętności i celów."],
                ["60 minut online", "Zajęcia na żywo z lektorem, bez dojazdów."],
                ["Dogodny termin", "Godzinę spotkań uzgadniamy z obojgiem uczestników."],
              ].map(([title, detail]) => (
                <div key={title} className="rounded-2xl border border-[#eadcff] bg-[#fcf9ff] p-4">
                  <h3 className="font-bold text-slate-950">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{detail}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-[1.6rem] bg-[#f7f1ff] p-5 sm:p-6">
              <p className="text-sm font-bold text-[#591ab1]">Cena za 60 minut</p>
              <p className="mt-2 text-4xl font-bold tracking-tight text-[#591ab1]">65 zł <span className="text-base font-medium text-slate-700">/ osobę / lekcję</span></p>
              <p className="mt-2 text-sm leading-6 text-slate-600">130 zł za parę. Przykład: 4 lekcje to 260 zł od osoby (520 zł za parę). Rozliczenie według liczby zaplanowanych lekcji.</p>
            </div>
            <p className="mt-5 text-sm leading-6 text-slate-600">Nie masz jeszcze osoby do pary? Zostaw zgłoszenie – sprawdzimy, czy możemy dobrać kogoś o podobnym poziomie. Termin i dostępność potwierdzimy przed rozpoczęciem zajęć.</p>
          </div>
          <div className="rounded-[1.8rem] border border-[#eadcff] bg-white p-5 shadow-sm sm:p-7">
            <h3 className="text-2xl font-bold tracking-tight text-slate-950">Zgłoś się do Worldspeak Duo</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">Wybierz język. W wiadomości napisz, czy masz już osobę do pary, jaki jest Wasz przybliżony poziom i jakie terminy Wam odpowiadają. Zgłoszenie jest bezpłatne i niezobowiązujące.</p>
            <ContactForm source="Worldspeak Duo – zajęcia w parach" submitLabel="Zgłoś zainteresowanie" topicOptions={[
              { label: "Duo English – angielski", value: "Duo English – angielski" },
              { label: "Duo Español – hiszpański", value: "Duo Español – hiszpański" },
            ]} />
          </div>
        </div>
      </section>
    </main>
  )
}
