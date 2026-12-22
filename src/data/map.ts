import type { Actor, L, Step } from './types'

/**
 * Everything readable that is not content: the dock, the landing, the chrome of both stages.
 * Every string is an L. Slots in {braces} are filled by fill() in src/lib/i18n.
 */
export const MAP = {
  /** The dock: always on screen, the only place that says where you are. */
  dock: {
    label: { en: 'The handbook', es: 'The handbook' },
    section: { en: 'Section', es: 'Section' },
    start: { en: 'Start here', es: 'Start here' },
    gatesNote: { en: 'nothing passes unchecked', es: 'nothing passes unchecked' },
    areas: ['method', 'tooling', 'example', 'state'],
    open: { en: 'Steps', es: 'Steps' },
    close: { en: 'Close', es: 'Close' },
    language: { en: 'Language', es: 'Language' },
  },
  /** The four phases by the names steps.ts keys them with. */
  phase: {
    Plan: { en: 'Plan', es: 'Plan' },
    'Set Up': { en: 'Set Up', es: 'Set Up' },
    Build: { en: 'Build', es: 'Build' },
    'Prove & Keep': { en: 'Prove & Keep', es: 'Prove & Keep' },
  } as Record<Step['phase'], L>,
  /** The landing stage. */
  eyebrow: { en: 'Rootstrap · Analytics Handbook', es: 'Rootstrap · Analytics Handbook' },
  start: { en: 'Start at step {n}', es: 'Start at step {n}' },
  startFlow: { en: 'Start with how it flows', es: 'Start with how it flows' },
  title: { en: 'How We Instrument a Product', es: 'How We Instrument a Product' },
  lede: {
    en: 'From a product that measures nothing to an event you can prove arrived. Plan it, set it up, build it, keep it true. Pick what you are here to do and see only the parts you touch.',
    es: 'From a product that measures nothing to an event you can prove arrived. Plan it, set it up, build it, keep it true. Pick what you are here to do and see only the parts you touch.',
  },
  pathsHeading: { en: 'What are you here to do', es: 'What are you here to do' },
  gates: {
    label: { en: '2 Gates', es: '2 Gates' },
    /** The barrier is drawn after this phase. */
    after: 'Set Up' as Step['phase'],
  },

  /** The stage of one step. */
  step: {
    kicker: { en: 'The procedure · Step {n} of {total}', es: 'The procedure · Step {n} of {total}' },
    phase: { en: '{name} · Phase {i} of {total}', es: '{name} · Phase {i} of {total}' },
    actors: { en: 'Who carries it', es: 'Who carries it' },
    actor: {
      rootshift: { en: 'Rootshift', es: 'Rootshift' },
      operator: { en: 'The Operator', es: 'The Operator' },
      engineer: { en: 'The Engineer', es: 'The Engineer' },
      qa: { en: 'QA', es: 'QA' },
    } as Record<Actor, L>,
    /**
     * Which of the tool's two files covers each tool-dependent step, as tools.ts has it: the
     * plug's checklist unblocks 05, 08 and 09 and step 04 reads the plug; step 10 reads the
     * adapter's five read operations. The file names stay in English in both languages.
     */
    file: { '04': 'plug', '05': 'plug', '08': 'plug', '09': 'plug', '10': 'adapter' } as Record<string, 'plug' | 'adapter'>,
    needsTool: { en: 'Needs the tool {file}', es: 'Needs the tool {file}' },
    calloutTitle: { en: 'Depends on the tool you choose', es: 'Depends on the tool you choose' },
    covers: { en: 'The {file} covers it.', es: 'The {file} covers it.' },
    needs: { en: 'Needs', es: 'Needs' },
    produces: { en: 'Produces', es: 'Produces' },
    what: { en: 'What', es: 'What' },
    why: { en: 'Why', es: 'Why' },
    cost: { en: 'If it goes wrong', es: 'If it goes wrong' },
    inPractice: { en: 'In practice', es: 'In practice' },
  },
  /** The stage of an area, and what both stages share. */
  detail: {
    kicker: { en: 'The handbook · {title}', es: 'The handbook · {title}' },
    back: { en: 'Back to the map', es: 'Back to the map' },
    notFound: { en: 'Nothing on the map by that name.', es: 'Nothing on the map by that name.' },
    procedureList: { en: 'Four Phases', es: 'Four Phases' },
    procedureHint: { en: 'A dot marks a step that needs to know your tool.', es: 'A dot marks a step that needs to know your tool.' },
    toolingLayers: { en: 'Where Tool Knowledge Lives', es: 'Where Tool Knowledge Lives' },
    toolingReady: { en: 'Which Tools Are Ready', es: 'Which Tools Are Ready' },
    toolingReadyHint: { en: 'One column per tool-dependent step: {steps}.', es: 'One column per tool-dependent step: {steps}.' },
    toolingAdd: { en: 'Adding a Tool', es: 'Adding a Tool' },
    unblocks: { en: 'Unblocks step {n}', es: 'Unblocks step {n}' },
    openItems: { en: 'Open Items', es: 'Open Items' },
  },
  /** What a page says about itself to search and to link previews, per locale. */
  meta: {
    description: {
      en: 'From a product that measures nothing to an event you can prove arrived. The method, the per-tool layer, the two gates that stop the work, and one worked example.',
      es: 'From a product that measures nothing to an event you can prove arrived. The method, the per-tool layer, the two gates that stop the work, and one worked example.',
    },
  },
}
