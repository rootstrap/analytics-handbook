import type { Step } from './types'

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
  title: 'How We Instrument a Product',
  lede:
    'Eleven steps from an empty project to a verified event. Start from the map, or pick what you are here to do and see only the parts you touch.',
  pathsHeading: 'What are you here to do',
  gates: {
    label: '2 Gates',
    /** The barrier is drawn after this phase. */
    after: 'Set Up' as Step['phase'],
  },

  /** Levels 1 and 2, opened in place on the canvas. */
  detail: {
    procedure: 'Procedure',
    stepOf: (n: string, total: number) => `Step ${n} of ${total}`,
    needsTool: 'Needs your tool',
    why: 'Why',
    cost: 'If it goes wrong',
    yourTool: 'Your tool',
    inPractice: 'In practice',
    noTool: 'Nothing. This step is identical whichever analytics tool the project uses.',
    stepLink: (n: string) => `Step ${n}`,
    close: 'Back to',
    closeTarget: 'The map',
    keys: 'Left and right arrow keys move along the track. Escape closes.',
    area: 'Area',
    here: 'Here',
    notFound: 'Nothing on the map by that name.',
    procedureList: 'Eleven steps, four phases',
    procedureHint: 'A dot marks a step that needs to know your tool.',
    toolingLayers: 'Where tool knowledge lives',
    toolingReady: 'Which tools are ready',
    toolingReadyHint: (steps: string) => `The five tool-dependent steps: ${steps}.`,
    toolingAdd: 'Adding a tool',
    unblocks: (n: string) => `Unblocks step ${n}`,
    openItems: 'Open items',
  },

}
