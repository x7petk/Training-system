/**
 * Temporary kill-switches for the heaviest Supabase load patterns.
 * Flip a flag back to `false` to re-enable that path.
 *
 * Top offenders (Dec 2026):
 * 1. Plan 24 schedule materialize RPCs (write-heavy on every plan refresh)
 * 2. Full skill-matrix / dashboard person_skills loads (unbounded reads)
 * 3. BDE report history (unbounded cell records + related rows)
 */
export const PAUSE_PLAN24_MATERIALIZE = true
/** Skill matrix stays on. */
export const PAUSE_FULL_SKILL_MATRIX_LOAD = false
export const PAUSE_BDE_UNBOUNDED_REPORTS = true
/** Agents section (Apps Team polling, AI Video, edge functions) paused to cut load/cost. */
export const PAUSE_AGENTS = true

export const PLAN24_MATERIALIZE_PAUSED_MESSAGE =
  'Schedule materialize is paused to reduce database load. Existing plan events still show; new check occurrences will not be generated until this is turned back on.'

export const SKILL_MATRIX_LOAD_PAUSED_MESSAGE =
  'Full skill matrix data load is paused to reduce database load. Re-enable PAUSE_FULL_SKILL_MATRIX_LOAD when ready.'

export const BDE_REPORTS_PAUSED_MESSAGE =
  'BDE reports are paused to reduce database load (unbounded history read). Re-enable PAUSE_BDE_UNBOUNDED_REPORTS when ready.'

export const AGENTS_PAUSED_MESSAGE =
  'Agents is paused to reduce database and Edge Function load. Re-enable PAUSE_AGENTS when ready.'
