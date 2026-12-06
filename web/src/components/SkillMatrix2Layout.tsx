import {
  BarChart3,
  FileBarChart,
  Grid3X3,
  LayoutDashboard,
  LayoutGrid,
  UserCircle,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { AppSectionLayout } from './AppSectionLayout'
import { useAuth } from '../hooks/useAuth'
import { UserGuideFooterLink, UserGuideMobileNavLink } from './userGuide/UserGuideKit'

export function SkillMatrix2Layout() {
  const { isAdmin, isOperator, profileReady } = useAuth()

  const navItems = [
    { to: '/skill-matrix-2/matrix', label: 'Matrix', icon: Grid3X3, end: true },
    ...(isOperator
      ? []
      : [
          { to: '/skill-matrix-2/dashboard', label: 'Dashboard', icon: BarChart3, end: true },
          { to: '/skill-matrix-2/report', label: 'Report', icon: FileBarChart, end: true },
        ]),
    { to: '/skill-matrix-2/my-skills', label: 'My skills', icon: UserCircle, end: true },
  ]

  return (
    <AppSectionLayout
      storageKey="skill-matrix-2.sidebar-collapsed"
      title="Skill Matrix 2"
      subtitle="Updated capability workspace"
      headerIconClass="bg-cyan-500/15 text-cyan-900 dark:text-cyan-300"
      HeaderIcon={LayoutGrid}
      navFooter={<UserGuideMobileNavLink to="/skill-matrix-2/user-guide" />}
      outletFallback={
        <div
          className="flex min-h-[14rem] items-center justify-center rounded-2xl border border-border bg-surface-raised/50 text-sm text-muted"
          role="status"
          aria-live="polite"
        >
          Loading…
        </div>
      }
      navItems={navItems}
      accountFooter={
        <div className="flex flex-col gap-0.5">
          <UserGuideFooterLink to="/skill-matrix-2/user-guide" />
          {profileReady && isAdmin ? (
            <NavLink
              to="/skill-matrix-2/admin"
              end
              className={({ isActive }) =>
                [
                  'flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors',
                  isActive ? 'bg-accent-dim text-accent' : 'text-muted hover:bg-black/[0.06] hover:text-fg',
                ].join(' ')
              }
            >
              <LayoutDashboard className="size-4 shrink-0 opacity-80" aria-hidden />
              Admin
            </NavLink>
          ) : null}
        </div>
      }
    />
  )
}