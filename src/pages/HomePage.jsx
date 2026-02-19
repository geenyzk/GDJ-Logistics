import { ArrowRight } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { CardGrid, PageIntro, StatGrid } from '../components/PageBlocks'

const stats = [
  { value: '2M+', label: 'Tons delivered yearly' },
  { value: '98.2%', label: 'On-time completion rate' },
  { value: '24/7', label: 'Operations command center' },
  { value: '42', label: 'Cross-border lanes' },
]

const services = [
  {
    title: 'Heavy Cargo Transport',
    copy: 'Specialized handling for oversized, high-value industrial equipment.',
  },
  {
    title: 'Cross-Border Compliance',
    copy: 'Fast customs documentation and route planning across major trade lanes.',
  },
  {
    title: 'Network Distribution',
    copy: 'Reliable regional and final-mile dispatch backed by live visibility.',
  },
]

export function HomePage() {
  return (
    <div className="space-y-10">
      <section className="grid items-center gap-10 lg:grid-cols-[1.1fr,0.9fr]">
        <PageIntro
          eyebrow="Global Industrial Logistics"
          title="Move Heavy Industry Forward, Everywhere."
          copy="We design, execute, and optimize critical transport for complex cargo with speed, precision, and full compliance."
        />

        <div className="relative h-[380px] overflow-hidden rounded-[32px] border border-white/70 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-950 p-7 shadow-soft">
          <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-brand-700/35 to-transparent" />
          <div className="absolute right-5 top-5 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-white backdrop-blur">
            <p className="text-2xl font-extrabold">2M+</p>
            <p className="text-sm text-white/80">Tons delivered</p>
          </div>
          <div className="absolute bottom-20 left-6 right-6 flex items-end gap-3">
            <div className="h-24 flex-1 rounded-xl bg-brand-500" />
            <div className="h-32 flex-1 rounded-xl bg-brand-600" />
            <div className="h-16 flex-1 rounded-xl bg-brand-500" />
          </div>
          <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/15 bg-black/30 px-4 py-3 text-white backdrop-blur">
            <p className="text-sm text-white/80">143 consignments currently in transit</p>
          </div>
        </div>
      </section>

      <div className="flex flex-wrap gap-3">
        <NavLink
          className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
          to="/contact"
        >
          Request a Quote
          <ArrowRight className="h-4 w-4" />
        </NavLink>
        <NavLink
          className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-900 hover:text-slate-900"
          to="/services"
        >
          Explore Services
        </NavLink>
      </div>

      <StatGrid items={stats} />
      <CardGrid items={services} />
    </div>
  )
}
