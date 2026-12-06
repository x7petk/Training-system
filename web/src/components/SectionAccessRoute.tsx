import type { ReactNode } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { AGENTS_PAUSED_MESSAGE, PAUSE_AGENTS } from '../lib/supabaseLoadGuards'
import { SectionPausedNotice } from './SectionPausedNotice'

export function SectionAccessRoute({
  section,
  children,
}: {
  section: 'ldr' | 'rtt' | 'agents' | 'dds' | 'problem-solve' | 'bms-brain' | 'skill-matrix-2',
  children?: ReactNode
}) {
  const {
    profileReady,
    canAccessLdrTools,
    canAccessRttSystems,
    canAccessAgents,
    canAccessDdsProcess,
    canAccessProblemSolve,
    isAdmin,
    canAccessBmsBrain,
    canAccessSkillMatrix2,
  } = useAuth()

  if (!profileReady) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <div className="size-8 animate-spin rounded-full border-2 border-accent/30 border-t-accent" aria-hidden />
        <span className="sr-only">Loading</span>
      </div>
    )
  }

  if (section === 'agents' && PAUSE_AGENTS) {
    return <SectionPausedNotice title="Agents paused" message={AGENTS_PAUSED_MESSAGE} />
  }

  const ok =
    section === 'ldr'
      ? canAccessLdrTools
      : section === 'rtt'
        ? canAccessRttSystems
        : section === 'agents'
          ? canAccessAgents
          : section === 'dds'
            ? canAccessDdsProcess
            : section === 'bms-brain'
              ? canAccessBmsBrain || isAdmin
              : section === 'skill-matrix-2'
                ? canAccessSkillMatrix2
                : canAccessProblemSolve
  if (!ok) {
    return <Navigate to="/" replace />
  }

  return children ? <>{children}</> : <Outlet />
}
