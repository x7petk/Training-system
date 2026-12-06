-- Hub section: Skill Matrix 2 (updated capability workspace)

alter table public.profiles
  add column if not exists can_access_skill_matrix_2 boolean not null default false;

comment on column public.profiles.can_access_skill_matrix_2 is 'Hub + Skill Matrix 2 area (next-generation skill matrix UI).';

create or replace function public.app_user_can_access_skill_matrix_2()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(
    (select p.can_access_skill_matrix_2 from public.profiles p where p.id = auth.uid()),
    false
  );
$$;

create or replace function public.profiles_protect_section_access()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if (select public.is_app_super_admin()) then
    return new;
  end if;
  new.can_access_skill_matrix := old.can_access_skill_matrix;
  new.can_access_skill_matrix_2 := old.can_access_skill_matrix_2;
  new.can_access_ldr_tools := old.can_access_ldr_tools;
  new.can_access_rtt_systems := old.can_access_rtt_systems;
  new.can_access_agents := old.can_access_agents;
  new.can_access_dds_process := old.can_access_dds_process;
  new.can_access_problem_solve := old.can_access_problem_solve;
  new.can_access_bms_brain := old.can_access_bms_brain;
  new.bms_brain_role := old.bms_brain_role;
  return new;
end;
$$;

update public.profiles
set can_access_skill_matrix_2 = true
where role in ('admin', 'super_admin');

notify pgrst, 'reload schema';