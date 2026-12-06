import { supabase } from './supabase'
import { PAUSE_PLAN24_MATERIALIZE } from './supabaseLoadGuards'

/** Runs the four Plan 24 schedule materialize RPCs, or no-ops while the load guard is on. */
export async function runPlan24MaterializeForRange(
  masterCellId: string,
  fromDate: string,
  toDate: string,
): Promise<{ error: { message: string } | null; skipped: boolean }> {
  if (PAUSE_PLAN24_MATERIALIZE) {
    return { error: null, skipped: true }
  }

  const [checks, cl, cil, quality] = await Promise.all([
    supabase.rpc('plan24_materialize_check_schedules', {
      p_master_cell_id: masterCellId,
      p_from_date: fromDate,
      p_to_date: toDate,
    }),
    supabase.rpc('plan24_materialize_cl_check_schedules', {
      p_master_cell_id: masterCellId,
      p_from_date: fromDate,
      p_to_date: toDate,
    }),
    supabase.rpc('plan24_materialize_cil_check_schedules', {
      p_master_cell_id: masterCellId,
      p_from_date: fromDate,
      p_to_date: toDate,
    }),
    supabase.rpc('plan24_materialize_quality_check_schedules', {
      p_master_cell_id: masterCellId,
      p_from_date: fromDate,
      p_to_date: toDate,
    }),
  ])

  const error = checks.error ?? cl.error ?? cil.error ?? quality.error ?? null
  return { error, skipped: false }
}

export async function runPlan24MaterializeRpc(
  rpcName: string,
  args: { p_master_cell_id: string; p_from_date: string; p_to_date: string },
): Promise<{ error: { message: string } | null; skipped: boolean }> {
  if (PAUSE_PLAN24_MATERIALIZE) {
    return { error: null, skipped: true }
  }
  const { error } = await supabase.rpc(rpcName, args)
  return { error, skipped: false }
}
