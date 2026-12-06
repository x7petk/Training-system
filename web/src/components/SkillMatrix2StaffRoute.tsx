import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

/** Operators with Matrix 2 access use My skills only (matrix/dashboard/report redirect). */
export function SkillMatrix2StaffRoute({ children }: { children: ReactNode }) {
  const { isOperator, profileReady } = useAuth()

  if (!profileReady) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <div className="size-8 animate-spin rounded-full border-2 border-accent/30 border-t-accent" aria-hidden />
        <span className="sr-only">Loading</span>
      </div>
    )
  }

  if (isOperator) {
    return <Navigate to="/skill-matrix-2/my-skills" replace />
  }

  return <>{children}</>
}