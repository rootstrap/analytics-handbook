import type { Actor, L, Step } from './types'

/**
 * Everything readable that is not content: the dock, the landing, the chrome of both stages.
 * Every string is an L. Slots in {braces} are filled by fill() in src/lib/i18n.
 */
export const MAP = {
  /** The dock: always on screen, the only place that says where you are. */
  dock: {
    label: { en: 'The handbook', es: 'El handbook' },
    section: { en: 'Section', es: 'Sección' },
    start: { en: 'Start here', es: 'Empezá acá' },
    gatesNote: { en: 'nothing passes unchecked', es: 'nada pasa sin control' },
    areas: ['method', 'tooling', 'example', 'state'],
    open: { en: 'Steps', es: 'Pasos' },
    close: { en: 'Close', es: 'Cerrar' },
    language: { en: 'Language', es: 'Idioma' },
  },
  /** The four phases by the names steps.ts keys them with. */
  phase: {
    Plan: { en: 'Plan', es: 'Planificar' },
    'Set Up': { en: 'Set Up', es: 'Configurar' },
    Build: { en: 'Build', es: 'Construir' },
    'Prove & Keep': { en: 'Prove & Keep', es: 'Probar y sostener' },
  } as Record<Step['phase'], L>,
  /** The landing stage. */
  eyebrow: { en: 'Rootstrap · Analytics Handbook', es: 'Rootstrap · Analytics Handbook' },
  start: { en: 'Start at step {n}', es: 'Empezá en el paso {n}' },
  startFlow: { en: 'Start with how it flows', es: 'Empezá por cómo fluye' },
  title: { en: 'How We Instrument a Product', es: 'Cómo instrumentamos un producto' },
  lede: {
    en: 'From a product that measures nothing to an event you can prove arrived. Plan it, set it up, build it, keep it true. Pick what you are here to do and see only the parts you touch.',
    es: 'De un producto que no mide nada a un evento que podés probar que llegó. Planificalo, configuralo, construilo, mantenelo cierto. Elegí qué venís a hacer y mirá solo las partes que tocás.',
  },
  pathsHeading: { en: 'What are you here to do', es: 'Qué venís a hacer' },
  gates: {
    label: { en: '2 Gates', es: '2 Gates' },
    /**
     * The barrier is drawn after this step: in front of the signature (06), which the first
     * gate holds until every destination row is answered. The second gate stops the first
     * brief carrying approved events; one barrier stands for both.
     */
    after: '05',
  },

  /** The stage of one step. */
  step: {
    kicker: { en: 'The procedure · Step {n} of {total}', es: 'El procedimiento · Paso {n} de {total}' },
    phase: { en: '{name} · Phase {i} of {total}', es: '{name} · Fase {i} de {total}' },
    actors: { en: 'Who carries it', es: 'Quién lo lleva' },
    actor: {
      rootshift: { en: 'Rootshift', es: 'Rootshift' },
      operator: { en: 'The Operator', es: 'El Operator' },
      engineer: { en: 'The Engineer', es: 'Ingeniería' },
      qa: { en: 'QA', es: 'QA' },
    } as Record<Actor, L>,
    /**
     * Which of the tool's two files covers each tool-dependent step, as tools.ts has it: the
     * plug's checklist unblocks 05, 08 and 09 and step 04 reads the plug; step 10 reads the
     * adapter's five read operations. The file names stay in English in both languages.
     */
    file: { '04': 'plug', '05': 'plug', '08': 'plug', '09': 'plug', '10': 'adapter' } as Record<string, 'plug' | 'adapter'>,
    needsTool: { en: 'Needs the tool {file}', es: 'Necesita el {file} de la herramienta' },
    calloutTitle: { en: 'Depends on the tool you choose', es: 'Depende de la herramienta que elijas' },
    covers: { en: 'The {file} covers it.', es: 'El {file} lo cubre.' },
    needs: { en: 'Needs', es: 'Necesita' },
    produces: { en: 'Produces', es: 'Produce' },
    what: { en: 'What', es: 'Qué' },
    why: { en: 'Why', es: 'Por qué' },
    cost: { en: 'If it goes wrong', es: 'Si sale mal' },
    inPractice: { en: 'In practice', es: 'En la práctica' },
  },
  /** The stage of an area, and what both stages share. */
  detail: {
    kicker: { en: 'The handbook · {title}', es: 'El handbook · {title}' },
    back: { en: 'Back to the map', es: 'Volver al mapa' },
    notFound: { en: 'Nothing on the map by that name.', es: 'No hay nada en el mapa con ese nombre.' },
    procedureList: { en: 'Four Phases', es: 'Cuatro fases' },
    procedureHint: { en: 'A dot marks a step that needs to know your tool.', es: 'Un punto marca un paso que necesita conocer tu herramienta.' },
    toolingLayers: { en: 'Where Tool Knowledge Lives', es: 'Dónde vive lo que se sabe de cada herramienta' },
    toolingReady: { en: 'Which Tools Are Ready', es: 'Qué herramientas están listas' },
    toolingReadyHint: { en: 'One column per tool-dependent step: {steps}.', es: 'Una columna por cada paso que depende de la herramienta: {steps}.' },
    toolingAdd: { en: 'Adding a Tool', es: 'Sumar una herramienta' },
    unblocks: { en: 'Unblocks step {n}', es: 'Desbloquea el paso {n}' },
    openItems: { en: 'Open Items', es: 'Temas abiertos' },
  },
  /** What a page says about itself to search and to link previews, per locale. */
  meta: {
    description: {
      en: 'From a product that measures nothing to an event you can prove arrived. The method, the per-tool layer, the two gates that stop the work, and one worked example.',
      es: 'De un producto que no mide nada a un evento que podés probar que llegó. El método, la capa por herramienta, los dos gates que frenan el trabajo y un ejemplo real.',
    },
  },
}
