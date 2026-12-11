import type { Step } from './types'

/** Everything readable on level 0. The layout reads the shape from steps.ts and areas.ts. */
export const MAP = {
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

  shortHeading: 'The Short Version',
  short: [
    'Analytics is **opt-in per project**. One line turns it on, and nothing downstream exists until it does.',
    'When it is on, a **measurement contract** becomes part of the Ground Truth from intake: six to ten metrics, the events that make them computable, and what must never be tracked.',
    'A person approves it. From there each feature **declares the events it fires**, the tracking code lands at that feature’s close, and QA proves in the tool that the event actually arrived.',
    'The method **never names a vendor**. Metrics carry abstract chart shapes, and everything specific to your analytics tool lives in two files.',
    'Today only **one tool** has both files. Another can be planned and instrumented but not verified.',
  ],
}
