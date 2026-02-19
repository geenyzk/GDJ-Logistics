export function PageIntro({ eyebrow, title, copy }) {
  return (
    <section className="space-y-5 pb-10">
      <p className="inline-flex rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-brand-700">
        {eyebrow}
      </p>
      <h1 className="font-display text-4xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-5xl">
        {title}
      </h1>
      <p className="max-w-3xl text-lg text-slate-600">{copy}</p>
    </section>
  )
}

export function StatGrid({ items }) {
  return (
    <section className="grid gap-4 rounded-3xl bg-white p-5 shadow-soft sm:grid-cols-2 lg:grid-cols-4 lg:p-7">
      {items.map((item) => (
        <article className="rounded-2xl border border-slate-100 bg-slate-50 px-4 py-5" key={item.label}>
          <p className="font-display text-3xl font-semibold text-slate-950">{item.value}</p>
          <p className="mt-2 text-sm font-medium text-slate-600">{item.label}</p>
        </article>
      ))}
    </section>
  )
}

export function CardGrid({ items }) {
  return (
    <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <article
          className="rounded-3xl border border-white/70 bg-white p-6 shadow-soft transition hover:-translate-y-1"
          key={item.title}
        >
          <h3 className="font-display text-xl font-semibold text-slate-950">{item.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.copy}</p>
        </article>
      ))}
    </section>
  )
}
