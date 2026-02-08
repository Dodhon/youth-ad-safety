export default function Home() {
  const marquee = [
    "STOP PREDATORY AD TARGETING",
    "MINORS ARE NOT DATA PRODUCTS",
    "REAL CONSENT OR NO TRACKING",
    "SAFETY OVER ENGAGEMENT METRICS",
    "ACCOUNTABILITY FOR PLATFORM DESIGN",
  ];

  const demands = [
    {
      title: "Ban behavioral ad targeting to minors",
      body: "No profiling-based ad delivery for anyone under 18, including inferred age buckets and lookalike audiences.",
    },
    {
      title: "Force age-appropriate default settings",
      body: "Strict privacy defaults, limited data retention, and no dark patterns that pressure young users into sharing more.",
    },
    {
      title: "Require independent ad transparency audits",
      body: "Platforms should publish auditable reports on ad categories served to minors, targeting logic, and complaint outcomes.",
    },
  ];

  return (
    <div className="min-h-screen">
      <div className="grain" />

      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-col px-4 py-5 sm:px-8 sm:py-8">
        <header className="reveal cutout flex items-center justify-between px-4 py-3 text-sm uppercase tracking-[0.12em] sm:px-6">
          <span>Coalition for Childhood Digital Safety</span>
          <a
            href="#take-action"
            className="rounded-full border-2 border-black bg-[var(--caution)] px-4 py-2 text-xs font-semibold transition-transform hover:-translate-y-0.5"
          >
            Join the Campaign
          </a>
        </header>

        <section className="mt-5 grid items-start gap-5 md:mt-6 md:grid-cols-[1.2fr_0.8fr]">
          <article className="reveal cutout relative overflow-hidden px-5 py-6 sm:px-8 sm:py-8" data-delay="1">
            <div className="signal-bar mb-5 w-28" />
            <p className="mb-2 text-xs uppercase tracking-[0.16em] text-[var(--ink-700)]">Public Interest Campaign</p>
            <h1 className="poster-title text-[2.65rem] sm:text-[4.1rem]">
              Protect Kids
              <br />
              Not Clickthroughs
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--ink-700)] sm:text-lg">
              Big tech ad systems monetize attention, then optimize relentlessly. When minors get swept into that model,
              privacy and safety become secondary to revenue. This campaign pushes for strict, enforceable protections.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#demands"
                className="inline-flex items-center rounded-full border-2 border-black bg-black px-5 py-2 text-sm font-semibold uppercase tracking-[0.08em] text-[var(--paper)] transition-colors hover:bg-[var(--signal)]"
              >
                Read Our Demands
              </a>
              <a
                href="mailto:policy@protectkidsnow.org?subject=I%20want%20to%20support%20the%20campaign"
                className="inline-flex items-center rounded-full border-2 border-black px-5 py-2 text-sm font-semibold uppercase tracking-[0.08em] transition-colors hover:bg-[var(--caution)]"
              >
                Contact Organizers
              </a>
            </div>
          </article>

          <aside className="reveal cutout bg-black px-5 py-6 text-[var(--paper)] sm:px-6" data-delay="2">
            <p className="mb-4 text-xs uppercase tracking-[0.16em] text-[var(--caution)]">Why this matters</p>
            <ul className="space-y-4 text-sm leading-relaxed sm:text-base">
              <li>Attention-driven ad systems reward designs that keep minors online longer, regardless of developmental harm.</li>
              <li>Data collection pipelines can infer sensitive traits and vulnerabilities, then feed targeting loops at scale.</li>
              <li>Parents and educators cannot realistically audit opaque ad ecosystems without policy enforcement.</li>
            </ul>
            <div className="mt-6 border-t border-[var(--paper)]/50 pt-4 text-xs uppercase tracking-[0.1em] text-[var(--paper)]/80">
              We need policy with teeth, not voluntary promises.
            </div>
          </aside>
        </section>

        <section className="ticker reveal mt-5" data-delay="2" aria-label="Campaign priorities">
          <div className="ticker-track">
            {[...marquee, ...marquee].map((item, i) => (
              <span key={`${item}-${i}`}>{item}</span>
            ))}
          </div>
        </section>

        <section id="demands" className="mt-5 grid gap-4 md:mt-6 md:grid-cols-3">
          {demands.map((d, i) => (
            <article key={d.title} className="reveal cutout px-5 py-5 sm:px-6" data-delay={`${i + 1}`}>
              <h2 className="poster-title text-3xl">{d.title}</h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--ink-700)] sm:text-base">{d.body}</p>
            </article>
          ))}
        </section>

        <section id="take-action" className="reveal cutout mt-5 px-5 py-6 sm:px-8 sm:py-7" data-delay="3">
          <p className="text-xs uppercase tracking-[0.14em] text-[var(--ink-700)]">Take Action</p>
          <div className="mt-3 grid gap-5 md:grid-cols-[1.2fr_0.8fr]">
            <div>
              <h2 className="poster-title text-4xl sm:text-5xl">Push lawmakers to regulate ad systems that exploit minors.</h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--ink-700)] sm:text-base">
                Send this campaign to parents, schools, youth advocates, and local officials. Demand enforceable rules on
                surveillance advertising aimed at children and teens.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <a
                className="rounded border-2 border-black bg-[var(--signal)] px-4 py-3 text-center text-sm font-semibold uppercase tracking-[0.08em] text-[var(--paper)] transition-transform hover:-translate-y-0.5"
                href="mailto:legislator@state.gov?subject=Support%20Protections%20Against%20Predatory%20Ads%20to%20Minors"
              >
                Email a Legislator
              </a>
              <a
                className="rounded border-2 border-black px-4 py-3 text-center text-sm font-semibold uppercase tracking-[0.08em] transition-colors hover:bg-[var(--caution)]"
                href="https://www.commonsensemedia.org/"
                target="_blank"
                rel="noreferrer"
              >
                Support Youth Advocacy Groups
              </a>
            </div>
          </div>
        </section>

        <footer className="reveal mt-5 border-t-2 border-black px-1 pt-3 pb-5 text-xs uppercase tracking-[0.12em] text-[var(--ink-700)] sm:mt-7">
          Built with Next.js for public-interest advocacy.
        </footer>
      </main>
    </div>
  );
}
