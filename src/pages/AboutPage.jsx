import { CardGrid, PageIntro } from '../components/PageBlocks'

const pillars = [
  {
    title: 'Operational Discipline',
    copy: 'We run standardized operating procedures audited across all regions.',
  },
  {
    title: 'Safety First Culture',
    copy: 'All mission-critical deployments include structured risk reviews and controls.',
  },
  {
    title: 'Engineering Mindset',
    copy: 'Transport plans are simulated and validated before every project launch.',
  },
]

export function AboutPage() {
  return (
    <div className="space-y-10">
      <PageIntro
        eyebrow="About"
        title="Built by Logistics Engineers"
        copy="GDJ Logistics was founded to solve hard transport problems at industrial scale. We combine route engineering, customs intelligence, and disciplined operations."
      />

      <section className="grid gap-6 rounded-3xl border border-slate-200 bg-white p-7 shadow-soft lg:grid-cols-2">
        <article>
          <h2 className="font-display text-3xl font-semibold text-slate-950">Our Mission</h2>
          <p className="mt-3 text-slate-600">
            Deliver complex cargo with predictable outcomes, transparent communication, and
            measurable business impact for every customer.
          </p>
        </article>
        <article>
          <h2 className="font-display text-3xl font-semibold text-slate-950">Our Team</h2>
          <p className="mt-3 text-slate-600">
            Cross-functional operations specialists, route analysts, and compliance leaders working
            across three global control towers.
          </p>
        </article>
      </section>

      <CardGrid items={pillars} />
    </div>
  )
}
