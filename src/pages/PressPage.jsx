import { PageIntro } from '../components/PageBlocks'

const updates = [
  {
    title: 'GDJ Logistics Opens Gulf Coast Control Tower',
    summary: 'New operations center extends monitoring coverage for North American routes.',
    date: 'January 12, 2026',
  },
  {
    title: 'Partnership Signed with Baltic Port Alliance',
    summary: 'Strategic lane collaboration expands heavy-lift throughput in Northern Europe.',
    date: 'November 3, 2025',
  },
  {
    title: 'Company Releases 2025 Reliability Report',
    summary: 'Annual report highlights 98.2% on-time delivery and lower incident rates.',
    date: 'September 18, 2025',
  },
]

export function PressPage() {
  return (
    <div className="space-y-10">
      <PageIntro
        eyebrow="Press & News"
        title="Latest Company Updates"
        copy="Announcements, milestones, and market initiatives from our global operations and leadership teams."
      />

      <section className="space-y-4">
        {updates.map((item) => (
          <article
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft transition hover:-translate-y-1"
            key={item.title}
          >
            <p className="text-sm font-semibold text-brand-700">{item.date}</p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-slate-950">{item.title}</h2>
            <p className="mt-2 text-slate-600">{item.summary}</p>
          </article>
        ))}
      </section>
    </div>
  )
}
