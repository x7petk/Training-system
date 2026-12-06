import { Compass, Grid3X3, Layers3, Link2, ShieldCheck } from 'lucide-react'
import {
  GuideAccessList,
  GuideBlockList,
  GuideParagraphs,
  UserGuideHeader,
  UserGuideSection,
} from '../components/userGuide/UserGuideKit'

const why = [
  'Skill Matrix 2 is the next-generation capability workspace: same manufacturing intent as the classic Skill Matrix, with room for a redesigned grid, dashboards, and training flows without breaking today’s production users.',
  'The area is a separate App Hub tile so you can pilot the new experience with a small group while everyone else stays on classic Skill Matrix.',
]

const principles = [
  {
    title: 'Separate tile, shared people',
    body: 'People, job roles, and skills still live in the platform master data and classic Skill Matrix tables. Matrix 2 will read and write that data once features land — it is not a second roster.',
  },
  {
    title: 'Classic Matrix stays put',
    body: 'Routes under `/matrix` are unchanged. Matrix 2 lives under `/skill-matrix-2/…` with its own sidebar and user guide.',
  },
  {
    title: 'Section flag required',
    body: 'Super admins grant Skill Matrix 2 on Login accounts → Section access. It is independent of the classic Skill Matrix hub tile.',
  },
]

const access = [
  {
    title: 'Super admin',
    body: 'Grant the Skill Matrix 2 tile and configure classic Matrix access on Login accounts → Section access.',
  },
  {
    title: 'Admin, assessor, operator',
    body: [
      'Needs the Skill Matrix 2 hub tile (separate from classic Skill Matrix).',
      'Matrix, Dashboard, Report, My skills, and Admin use the same data and tools as classic Skill Matrix today; UI chrome lives under `/skill-matrix-2`.',
    ],
  },
]

export function SkillMatrix2UserGuidePage() {
  return (
    <div className="min-h-0 flex-1 space-y-6 overflow-y-auto pb-8">
      <UserGuideHeader
        title="Skill Matrix 2 — User Guide"
        subtitle="Pilot workspace for the updated skill matrix experience."
        Icon={Grid3X3}
        iconClass="bg-cyan-500/15 text-cyan-900 dark:text-cyan-300"
      />

      <UserGuideSection title="Why this area exists" Icon={Compass} lead="Start here if you are piloting Matrix 2.">
        <GuideParagraphs text={why} />
      </UserGuideSection>

      <UserGuideSection title="Principles" Icon={Layers3}>
        <GuideBlockList blocks={principles} />
      </UserGuideSection>

      <UserGuideSection title="Access — who can do what" Icon={ShieldCheck}>
        <GuideAccessList items={access} />
      </UserGuideSection>

      <UserGuideSection title="Connections to classic Skill Matrix" Icon={Link2}>
        <GuideBlockList
          blocks={[
            {
              title: 'Today',
              body: 'Matrix 2 runs the live capability grid and related views on shared platform data. Classic Skill Matrix remains available for teams not on the pilot tile.',
            },
            {
              title: 'Next',
              body: 'Redesigned grid UX, navigation, and workflows will land here without changing the hub tile or URL prefix.',
            },
          ]}
        />
      </UserGuideSection>
    </div>
  )
}