export type AccentName = 'green' | 'pink' | 'purple' | 'sky' | 'turquoise' | 'yellow-soft'
/** Who carries a step. The Operator is a role in the procedure, not a job title: see Method. */
export type Actor = 'rootshift' | 'operator' | 'engineer' | 'qa'

export type BadgeTone = 'purple' | 'green' | 'sky' | 'pink' | 'lime' | 'quiet'

export interface Area {
  id: string
  title: string
  blurb: string
  icon: string
  accent: AccentName
  /** Level 1: why this area exists and what it holds. */
  intro: string
  /** A run of lines told in order, each with the steps it covers; then prose, or blocks read in order. */
  sections: {
    heading: string
    flow?: { text: string; steps: string }[]
    body?: string[]
    blocks?: { title: string; body: string }[]
  }[]
}

export interface Step {
  n: string
  slug: string
  title: string
  /** A two- or three-word label for the node on the map. */
  short: string
  phase: 'Plan' | 'Set Up' | 'Build' | 'Prove & Keep'
  /** Who carries the step: one or two, in order. First who produces it, then who decides. */
  actors: Actor[]
  /** Does it need to know which analytics tool the project uses? */
  needsTool: boolean
  /**
   * What has to exist to start, and what is done when it ends. Where a step needs what the one
   * before produces, it says so in the same words, so the chain reads from inside each page.
   * Left out where the step's own copy does not support one.
   */
  needs?: string
  produces?: string
  what: string
  why: string
  tool?: string
  /**
   * One sentence on what it costs when this step goes wrong, taken from the step's own copy.
   * Only on the steps that bite; Bun appears beside it in the step's panel and nowhere else.
   */
  cost?: string
  /** What the reference project actually did. Anonymised. */
  inPractice: string
}

export interface ToolRow {
  name: string
  /** One entry per tool-dependent step, in the order of TOOL_STEPS. */
  coverage: ('yes' | 'partial' | 'no')[]
  note: string
}

export interface OpenItem {
  title: string
  tone: BadgeTone
  label: string
  body: string
}

export interface PathOption {
  id: string
  label: string
  sub: string
  /** Step numbers this path cares about. Choosing the path rebuilds the track to these. */
  steps: string[]
  /**
   * Area ids this path also needs. On a path with steps they stay lit while the others dim,
   * on the canvas and in the header's area links (Example and State live only there).
   * A path with no steps opens the first of them, leaves the track whole and dims nothing.
   */
  areas: string[]
  guidance: string
}
