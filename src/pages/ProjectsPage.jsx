import { PageIntro } from '../components/PageBlocks'

const projects = [
  {
    client: 'PowerGrid Consortium',
    scope: '84 transformer units moved across 6 countries in 14 weeks.',
    result: '0 safety incidents and 97% milestone adherence.',
  },
  {
    client: 'Atlantic Shipyard',
    scope: 'Oversized hull sections relocated from inland fabrication to port.',
    result: 'Reduced handling cycle time by 22%.',
  },
  {
    client: 'NorthRange Mining',
    scope: 'Multi-modal dispatch of replacement drill assemblies to remote sites.',
    result: 'Restored production 11 days ahead of contingency timeline.',
  },
]

export function ProjectsPage() {
  return (
    <div className="space-y-10">
      <PageIntro
        eyebrow="Projects"
        title="Execution Stories from the Field"
        copy="Representative assignments showing how structured planning and high-visibility operations de-risk industrial cargo movement."
      />

      <section className="grid gap-4 md:grid-cols-3">
        {projects.map((project) => (
          <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft" key={project.client}>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">{project.client}</p>
            <p className="mt-4 font-display text-xl font-semibold text-slate-950">Scope</p>
            <p className="mt-1 text-sm text-slate-600">{project.scope}</p>
            <p className="mt-4 font-display text-xl font-semibold text-slate-950">Result</p>
            <p className="mt-1 text-sm text-slate-600">{project.result}</p>
          </article>
        ))}
      </section>
    </div>
  )
}
