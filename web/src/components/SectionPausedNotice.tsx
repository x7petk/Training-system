import { Link } from 'react-router-dom'

export function SectionPausedNotice({ title, message }: { title: string; message: string }) {
  return (
    <div className="mx-auto flex min-h-[50vh] max-w-lg flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="font-display text-2xl font-semibold tracking-tight text-fg">{title}</h1>
      <p className="rounded-xl border border-amber-500/40 bg-amber-50 px-4 py-3 text-sm text-amber-950 dark:bg-amber-950/30 dark:text-amber-100">
        {message}
      </p>
      <Link to="/" className="text-sm font-medium text-accent underline-offset-2 hover:underline">
        Back to App Hub
      </Link>
    </div>
  )
}
