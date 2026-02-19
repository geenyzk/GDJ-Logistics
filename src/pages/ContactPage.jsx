import { ArrowRight } from 'lucide-react'
import { PageIntro } from '../components/PageBlocks'

export function ContactPage() {
  return (
    <div className="space-y-10">
      <PageIntro
        eyebrow="Contact"
        title="Talk with Our Logistics Team"
        copy="Send your shipment profile, origin, destination, and required timeline. We respond with a practical execution plan."
      />

      <section className="grid gap-6 lg:grid-cols-[1.1fr,0.9fr]">
        <form className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Company" type="text" placeholder="Acme Manufacturing" />
            <Input label="Email" type="email" placeholder="ops@acme.com" />
            <Input label="Origin" type="text" placeholder="Houston, TX" />
            <Input label="Destination" type="text" placeholder="Rotterdam, NL" />
          </div>
          <label className="mt-4 block text-sm font-semibold text-slate-700" htmlFor="message">
            Shipment Details
          </label>
          <textarea
            className="mt-2 min-h-[140px] w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-brand-500"
            id="message"
            placeholder="Cargo dimensions, weight, timeline, and compliance requirements."
          />
          <button
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
            type="button"
          >
            Submit Inquiry
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <aside className="rounded-3xl border border-slate-200 bg-slate-950 p-6 text-white shadow-soft">
          <h2 className="font-display text-2xl font-semibold">Operations Desk</h2>
          <div className="mt-6 space-y-4 text-sm text-slate-300">
            <p>
              <span className="block text-xs uppercase tracking-[0.2em] text-brand-200">Email</span>
              hello@gdjlogistics.com
            </p>
            <p>
              <span className="block text-xs uppercase tracking-[0.2em] text-brand-200">Phone</span>
              +44 (0) 203 555 2030
            </p>
            <p>
              <span className="block text-xs uppercase tracking-[0.2em] text-brand-200">Coverage</span>
              North America, Europe, and APAC trade lanes
            </p>
          </div>
        </aside>
      </section>
    </div>
  )
}

function Input({ label, type, placeholder }) {
  return (
    <label className="block text-sm font-semibold text-slate-700">
      {label}
      <input
        className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-brand-500"
        placeholder={placeholder}
        type={type}
      />
    </label>
  )
}
