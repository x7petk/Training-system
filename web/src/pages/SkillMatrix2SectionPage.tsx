type Props = {
  title: string
  lead?: string
}

export function SkillMatrix2SectionPage({
  title,
  lead = 'Skill Matrix 2 is under construction. This screen will replace the classic matrix experience once the updated workflows are wired.',
}: Props) {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted">{lead}</p>
      </header>
      <div className="rounded-2xl border border-dashed border-border bg-surface-raised/40 px-5 py-8 text-sm text-muted">
        Classic Skill Matrix remains at <span className="font-medium text-fg/90">App Hub → Skill Matrix</span> until
        Matrix 2 reaches feature parity.
      </div>
    </div>
  )
}