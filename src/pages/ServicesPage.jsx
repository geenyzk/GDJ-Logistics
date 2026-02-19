import { CardGrid, PageIntro, StatGrid } from '../components/PageBlocks'

const serviceCards = [
  {
    title: 'Project Cargo Handling',
    copy: 'Route engineered moves for turbines, transformers, and plant infrastructure.',
  },
  {
    title: 'Port-to-Plant Delivery',
    copy: 'Integrated drayage and inland forwarding from terminal to installation site.',
  },
  {
    title: 'Time-Critical Freight',
    copy: 'Dedicated express movements for downtime-sensitive shipments.',
  },
  {
    title: 'Customs Brokerage',
    copy: 'Classification, duty planning, and document control for predictable clearance.',
  },
  {
    title: 'Fleet Orchestration',
    copy: 'Multi-modal dispatch across road, rail, and short sea routes.',
  },
  {
    title: 'Risk & Security',
    copy: 'Escorted movement protocols with incident response playbooks.',
  },
]

const stats = [
  { value: '600+', label: 'Specialized vehicles' },
  { value: '89', label: 'Dedicated compliance experts' },
  { value: '31', label: 'Strategic terminals' },
  { value: '<2h', label: 'Rapid quote turnaround' },
]

export function ServicesPage() {
  return (
    <div className="space-y-10">
      <PageIntro
        eyebrow="Services"
        title="Comprehensive Logistics for High-Value Cargo"
        copy="Our service stack combines engineering, compliance, and operational execution to move critical freight safely and on schedule."
      />
      <StatGrid items={stats} />
      <CardGrid items={serviceCards} />
    </div>
  )
}
