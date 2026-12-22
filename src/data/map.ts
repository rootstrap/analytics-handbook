import type { Actor, Step } from './types'

/** Everything readable on level 0. The layout reads the shape from steps.ts and areas.ts. */
export const MAP = {
  /** The dock: always on screen, the only place that says where you are. */
  dock: {
    label: 'The handbook',
    section: 'Section',
    start: 'Start here',
    /** The area every step belongs to, named under the section when a step is open. */
    stepsArea: 'Procedure',
    gatesNote: 'nothing passes unchecked',
    areas: ['method', 'tooling', 'example', 'state'],
    open: 'Steps',
    close: 'Close',
  },
  /** The landing stage. */
  eyebrow: 'Rootstrap · Analytics Handbook',
  start: (n: string) => `Start at step ${n}`,
  startFlow: 'Start with how it flows',
  title: 'How We Instrument a Product',
  lede:
    'From a product that measures nothing to an event you can prove arrived. Plan it, set it up, build it, keep it true. Pick what you are here to do and see only the parts you touch.',
  pathsHeading: 'What are you here to do',
  gates: {
    label: '2 Gates',
    /** The barrier is drawn after this phase. */
    after: 'Set Up' as Step['phase'],
  },

  /** The stage of one step. */
  step: {
    kicker: (n: string, total: number) => `The procedure · Step ${n} of ${total}`,
    phase: (name: string, i: number, total: number) => `${name} · Phase ${i} of ${total}`,
    actors: 'Who carries it',
    actor: { rootshift: 'Rootshift', operator: 'The Operator', engineer: 'The Engineer', qa: 'QA' } as Record<Actor, string>,
    /**
     * Which of the tool's two files covers each tool-dependent step, as tools.ts has it: the
     * plug's checklist unblocks 05, 08 and 09 and step 04 reads the plug; step 10 reads the
     * adapter's five read operations.
     */
    file: { '04': 'plug', '05': 'plug', '08': 'plug', '09': 'plug', '10': 'adapter' } as Record<string, 'plug' | 'adapter'>,
    needsTool: (file: string) => `Needs the tool ${file}`,
    calloutTitle: 'Depends on the tool you choose',
    covers: (file: string) => `The ${file} covers it.`,
    needs: 'Needs',
    produces: 'Produces',
    what: 'What',
    why: 'Why',
    cost: 'If it goes wrong',
    inPractice: 'In practice',
  },
  /** The stage of an area, and what both stages share. */
  detail: {
    kicker: (title: string) => `The handbook · ${title}`,
    close: 'Back to',
    closeTarget: 'The map',
    notFound: 'Nothing on the map by that name.',
    procedureList: 'Four Phases',
    procedureHint: 'A dot marks a step that needs to know your tool.',
    toolingLayers: 'Where Tool Knowledge Lives',
    toolingReady: 'Which Tools Are Ready',
    toolingReadyHint: (steps: string) => `One column per tool-dependent step: ${steps}.`,
    toolingAdd: 'Adding a Tool',
    unblocks: (n: string) => `Unblocks step ${n}`,
    openItems: 'Open Items',
  },

}
