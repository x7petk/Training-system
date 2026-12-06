import {
  BarChart3,
  FileBarChart,
  Grid3X3,
  LayoutDashboard,
  LayoutGrid,
  UserCircle,
} from 'lucide-react'
import { NavLink, useLocation, useSearchParams } from 'react-router-dom'
import { AppSectionLayout } from './AppSectionLayout'
import { useAuth } from '../hooks/useAuth'
import { UserGuideFooterLink, UserGuideMobileNavLink } from './userGuide/UserGuideKit'
import { ADMIN_NAV_GROUPS, DEFAULT_ADMIN_TAB, parseAdminTab } from '../features/admin/adminNavConfig'

const ADMIN_PREFIX = '/skill-matrix-2/admin'

function adminSubNavClass(active: boolean) {
  return [
    'flex items-center gap-2 rounded-md px-2 py-1.5 text-left text-xs font-medium transition-colors',
    active
      ? 'bg-accent-dim text-accent ring-1 ring-accent/25'
      : 'text-muted hover:bg-black/[0.06] hover:text-fg',
  ].join(' ')
}

export function SkillMatrix2Layout() {
  const { isAdmin, isOperator, profileReady } = useAuth()
  const location = useLocation()
  const [searchParams] = useSearchParams()
  const onAdminRoute = location.pathname === ADMIN_PREFIX
  const resolvedAdminTab = parseAdminTab(searchParams.get('tab'))
  const adminHref = `${ADMIN_PREFIX}?tab=${onAdminRoute ? resolvedAdminTab : DEFAULT_ADMIN_TAB}`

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
            <div className={`flex flex-col gap-1 ${onAdminRoute ? 'rounded-lg bg-black/[0.03] p-1 ring-1 ring-border/60' : ''}`}>
              <NavLink
                to={adminHref}
                end={false}
                className={({ isActive }) =>
                  [
                    'flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors',
                    isActive || onAdminRoute ? 'bg-accent-dim text-accent' : 'text-muted hover:bg-black/[0.06] hover:text-fg',
                  ].join(' ')
                }
              >
                <LayoutDashboard className="size-4 shrink-0 opacity-80" aria-hidden />
                Admin
              </NavLink>
              {onAdminRoute ? (
                <nav className="ml-1 flex max-h-[min(40vh,20rem)] flex-col gap-2 overflow-y-auto border-l-2 border-accent/20 pl-2">
                  {ADMIN_NAV_GROUPS.map((group) => (
                    <div key={group.heading}>
                      <p className="mb-1 px-1 text-[9px] font-semibold uppercase tracking-wide text-muted">
                        {group.heading}
                      </p>
                      <ul className="space-y-0.5">
                        {group.items.map((item) => {
                          const Icon = item.icon
                          const active = resolvedAdminTab === item.id
                          return (
                            <li key={item.id}>
                              <NavLink
                                to={`${ADMIN_PREFIX}?tab=${item.id}`}
                                className={() => adminSubNavClass(active)}
                                title={item.hint}
                                aria-current={active ? 'page' : undefined}
                              >
                                <Icon className={`size-3.5 shrink-0 ${active ? 'text-accent' : 'opacity-75'}`} aria-hidden />
                                <span className="min-w-0 flex-1 leading-snug">{item.label}</span>
                              </NavLink>
                            </li>
                          )
                        })}
                      </ul>
                    </div>
                  ))}
                </nav>
              ) : null}
            </div>
          ) : null}
        </div>
      }
    />
  )
}