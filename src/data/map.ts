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
  eyebrow: 'Rootstrap',
  badge: 'Internal',
  title: 'How We Instrument a Product',
  lede:
    'Eleven steps from an empty project to a verified event. Start from the map, or pick what you are here to do and see only the parts you touch.',
  pathsHeading: 'What are you here to do',
  mapHeading: 'The map',
  hint:
    'Method governs every phase. Tooling feeds five of the eleven steps and no others. Everything passes the two gates on the seam between Set Up and Build.',

  method: { blurb: 'Governs all of it. Names no tool.' },
  tooling: { blurb: 'Two files per tool. They feed five of the eleven steps.' },
  gates: {
    label: '2 Gates',
    /** The barrier is drawn after this phase. */
    after: 'Set Up' as Step['phase'],
    sr: 'The two gates. Everything after Set Up passes through them.',
  },
  needsTool: 'needs your tool',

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

  shortHeading: 'The Short Version',
  short: [
    'Analytics is **opt-in per project**. One line turns it on, and nothing downstream exists until it does.',
    'When it is on, a **measurement contract** becomes part of the Ground Truth from intake: six to ten metrics, the events that make them computable, and what must never be tracked.',
    'A person approves it. From there each feature **declares the events it fires**, the tracking code lands at that feature’s close, and QA proves in the tool that the event actually arrived.',
    'The method **never names a vendor**. Metrics carry abstract chart shapes, and everything specific to your analytics tool lives in two files.',
    'Today only **one tool** has both files. Another can be planned and instrumented but not verified.',
  ],
}
