import type { ToolRow, OpenItem, PathOption } from './types'

/** Coverage is read against TOOL_STEPS: 04, 05, 08, 09, 10. */
export const TOOLS: ToolRow[] = [
  {
    name: { en: 'Mixpanel', es: 'Mixpanel' },
    coverage: ['yes', 'yes', 'yes', 'yes', 'yes'],
    note: {
      en: 'Plug and adapter both written. The only tool taken end to end on a real project, and the examples throughout this handbook are that project.',
      es: 'El plug y el adapter están escritos. Es la única herramienta que se llevó de punta a punta en un proyecto real, y los ejemplos de todo este handbook son ese proyecto.',
    },
  },
  {
    name: { en: 'Amplitude', es: 'Amplitude' },
    coverage: ['yes', 'yes', 'partial', 'yes', 'no'],
    note: {
      en: 'Plug written, no adapter. You can plan and instrument, but QA has no documented way to read verdicts back, so verification would be could-not-run every time. The plug also lacks its registry mapping, leaving the instrumentation step with no rule for how an event entry lands in the tool.',
      es: 'Plug escrito, sin adapter. Podés planificar e instrumentar, pero QA no tiene una forma documentada de leer los veredictos, así que la verificación daría could-not-run cada vez. Al plug también le falta su mapeo del registro, lo que deja el paso de instrumentación sin una regla de cómo cae una entrada de evento en la herramienta.',
    },
  },
  {
    name: { en: 'Anything else', es: 'Cualquier otra' },
    coverage: ['no', 'no', 'no', 'no', 'no'],
    note: {
      en: 'The steps that do not depend on the tool already work. Write one plug and one adapter and the rest light up. Nothing in the method changes.',
      es: 'Los pasos que no dependen de la herramienta ya funcionan. Escribí un plug y un adapter y el resto se enciende. Nada en el método cambia.',
    },
  },
]

export const PLUG_CHECKLIST = [
  {
    unblocks: '09',
    title: {
      en: 'Map the ten chart shapes onto the tool’s reports',
      es: 'Mapear las diez chart shapes a los reportes de la herramienta',
    },
    body: {
      en: 'For each shape: which report builds it, and a prompt ready to paste.',
      es: 'Para cada forma: qué reporte la arma, y un prompt listo para pegar.',
    },
  },
  {
    unblocks: '09',
    title: {
      en: 'Write the plan limits, each with a workaround',
      es: 'Escribir los límites del plan, cada uno con una alternativa',
    },
    body: {
      en: 'What the tier cannot do and what you do instead. A limit with no workaround becomes an open decision in the middle of a project.',
      es: 'Lo que el plan contratado no puede hacer y qué hacés en su lugar. Un límite sin alternativa se convierte en una decisión abierta en medio de un proyecto.',
    },
  },
  {
    unblocks: '08',
    title: { en: 'Write the implementation notes', es: 'Escribir las notas de implementación' },
    body: {
      en: 'One typed wrapper and nothing calling the SDK directly; automatic collection off; identity and when it is called; server-side events; flushing; deletion; governance. The decisions that are expensive to reverse once data exists.',
      es: 'Un único wrapper tipado y nada que llame al SDK directo; la recolección automática apagada; la identidad y cuándo se llama; eventos del lado del servidor; flushing; borrado; gobierno. Las decisiones que salen caras de revertir una vez que hay datos.',
    },
  },
  {
    unblocks: '05',
    title: {
      en: 'Write the readiness list, which a gate reads',
      es: 'Escribir la lista de preparación, que lee un gate',
    },
    body: {
      en: 'One line per item: an id, what is true once it is done, and the act a person performs.',
      es: 'Una línea por ítem: un id, qué es cierto una vez hecho, y la acción que hace una persona.',
    },
  },
  {
    unblocks: '08',
    title: { en: 'Map the registry onto the tool', es: 'Mapear el registro a la herramienta' },
    body: {
      en: 'How each field of an event entry lands, covering name, trigger, emitter, properties and versioning, plus the tool’s reserved names. A property that collides with a built-in one fails quietly. This is the section Amplitude is missing.',
      es: 'Cómo cae cada campo de una entrada de evento, cubriendo nombre, disparador, emisor, propiedades y versionado, más los nombres reservados de la herramienta. Una propiedad que choca con una nativa falla en silencio. Esta es la sección que le falta a Amplitude.',
    },
  },
  {
    unblocks: '10',
    title: {
      en: 'Write the adapter: five read operations',
      es: 'Escribir el adapter: cinco operaciones de lectura',
    },
    body: {
      en: 'findUser, events, eventProps, schema and propertyCoverage, each with a preferred path and a fallback, each marked exercised or mapped. Plus the region table, because a query against the wrong host is could-not-run and never "no events".',
      es: 'findUser, events, eventProps, schema y propertyCoverage, cada una con un camino preferido y uno alternativo, cada una marcada como ejercitada o mapeada. Más la tabla de regiones, porque una consulta contra el host equivocado es could-not-run y nunca "no hay eventos".',
    },
  },
]

export const LAYERS = [
  {
    scope: { en: 'written once, for everyone', es: 'escrito una vez, para todos' },
    title: { en: 'The method', es: 'El método' },
    body: {
      en: 'Principles, the jobs, the pattern banks, privacy rules, the shape of a contract. Abstract chart shapes. Never names a vendor.',
      es: 'Principios, los trabajos, los bancos de patrones, las reglas de privacidad, la forma de un contract. Chart shapes abstractas. Nunca nombra a un proveedor.',
    },
  },
  {
    scope: { en: 'written once per tool', es: 'escrito una vez por herramienta' },
    title: { en: 'The plug, for planning and building', es: 'El plug, para planificar y construir' },
    body: {
      en: 'Chart shape to that tool’s report, plan limits and workarounds, implementation notes, the readiness list, how a registry field lands, dashboard order.',
      es: 'De chart shape al reporte de esa herramienta, límites del plan y alternativas, notas de implementación, la lista de preparación, cómo cae un campo del registro, el orden del dashboard.',
    },
  },
  {
    scope: { en: 'written once per tool', es: 'escrito una vez por herramienta' },
    title: { en: 'The adapter, for verifying', es: 'El adapter, para verificar' },
    body: {
      en: 'The five read operations QA needs to ask the tool whether an event actually arrived.',
      es: 'Las cinco operaciones de lectura que QA necesita para preguntarle a la herramienta si un evento llegó de verdad.',
    },
  },
  {
    scope: { en: 'filled in per project', es: 'completado por proyecto' },
    title: { en: 'The binding', es: 'La vinculación' },
    body: {
      en: 'Which tool, which project id, which region, what identity the app passes, and the names of the credential variables. Never values.',
      es: 'Qué herramienta, qué id de proyecto, qué región, qué identidad pasa la app, y los nombres de las variables de credenciales. Nunca los valores.',
    },
  },
]

export const OPEN_ITEMS: OpenItem[] = [
  {
    title: {
      en: 'Events grouped by the surface they belong to',
      es: 'Eventos agrupados por la superficie a la que pertenecen',
    },
    tone: 'purple',
    label: { en: 'Agreed', es: 'Acordado' },
    body: {
      en: 'Events are listed flat today. Grouping them by the surface they belong to, so that whoever reviews them sees the context rather than an alphabetical list, is agreed and not yet built.',
      es: 'Hoy los eventos se listan planos. Agruparlos por la superficie a la que pertenecen, para que quien los revisa vea el contexto y no una lista alfabética, está acordado y todavía no está construido.',
    },
  },
  {
    title: {
      en: 'No default environment for the event evaluation',
      es: 'Sin entorno por defecto para la evaluación de eventos',
    },
    tone: 'sky',
    label: { en: 'Per project', es: 'Por proyecto' },
    body: {
      en: 'Which environment the event evaluation runs against is decided per project. The worked example runs against a development environment. There is no default, and a project that assumes one is making a decision without noticing.',
      es: 'Contra qué entorno corre la evaluación de eventos se decide por proyecto. El ejemplo corre contra un entorno de desarrollo. No hay un valor por defecto, y un proyecto que asume uno está tomando una decisión sin darse cuenta.',
    },
  },
  {
    title: { en: 'QA verification has no runner', es: 'La verificación de QA no tiene runner' },
    tone: 'sky',
    label: { en: 'By hand', es: 'A mano' },
    body: {
      en: 'The capability’s five operations are specified but not implemented. One engagement performed them by hand and partly through the tool’s web UI, which the documentation itself calls the slowest and most fragile part. Any team told that QA verifies the events should know it is manual today.',
      es: 'Las cinco operaciones de la capability están especificadas pero no implementadas. Un proyecto las hizo a mano y en parte a través de la interfaz web de la herramienta, que la propia documentación llama la parte más lenta y frágil. Cualquier equipo al que le digan que QA verifica los eventos tiene que saber que hoy es manual.',
    },
  },
  {
    title: {
      en: 'The analytics-health board is designed, not built',
      es: 'El tablero de salud de la analítica está diseñado, no construido',
    },
    tone: 'purple',
    label: { en: 'Designed', es: 'Diseñado' },
    body: {
      en: 'Property completeness per event, platform and version, plus plan drift, funnels, volume and a personal-data watch. Designed on the engagement and explicitly not built. It graduates when a project builds it and it catches something.',
      es: 'Completitud de propiedades por evento, plataforma y versión, más el desvío del plan, funnels, volumen y un control de datos personales. Diseñado en el proyecto y explícitamente no construido. Se gradúa cuando un proyecto lo construye y atrapa algo.',
    },
  },
  {
    title: {
      en: 'No path for products instrumented before this existed',
      es: 'Sin camino para productos instrumentados antes de que esto existiera',
    },
    tone: 'pink',
    label: { en: 'Open', es: 'Abierto' },
    body: {
      en: 'There is no defined sequence for mapping existing analytics onto this flow. Explicitly not prioritised, which is a fine answer as long as nobody assumes the path exists and improvises one.',
      es: 'No hay una secuencia definida para mapear la analítica existente a este flujo. Explícitamente no priorizado, lo cual es una buena respuesta mientras nadie asuma que el camino existe e improvise uno.',
    },
  },
  {
    title: {
      en: 'Amplitude can be planned for, but not verified',
      es: 'Amplitude se puede planificar, pero no verificar',
    },
    tone: 'pink',
    label: { en: 'Open', es: 'Abierto' },
    body: {
      en: 'A plug without an adapter. Writing the five read operations is the only thing between a team on Amplitude and the complete procedure.',
      es: 'Un plug sin adapter. Escribir las cinco operaciones de lectura es lo único que hay entre un equipo en Amplitude y el procedimiento completo.',
    },
  },
  {
    title: { en: 'When is the contract created?', es: '¿Cuándo se crea el contract?' },
    tone: 'pink',
    label: { en: 'Open', es: 'Abierto' },
    body: {
      en: 'The code is unambiguous: the intake loop drafts it, where the project config opts in. A recent session described it being created when the Explorer is opened. Either the behaviour changed, or that project enabled analytics after its Ground Truth already existed, which is a different entry point this handbook does not yet cover.',
      es: 'El código no deja dudas: lo redacta el intake loop, donde la configuración del proyecto lo activa. Una sesión reciente lo describió como creado al abrir el Explorer. O cambió el comportamiento, o ese proyecto activó la analítica cuando su Ground Truth ya existía, que es otro punto de entrada que este handbook todavía no cubre.',
    },
  },
]

export const PATHS: PathOption[] = [
  {
    id: 'starting',
    label: { en: 'I am starting a project', es: 'Estoy empezando un proyecto' },
    sub: { en: 'Nothing instrumented yet', es: 'Nada instrumentado todavía' },
    steps: ['01', '02', '03', '04', '05', '06'],
    areas: ['method', 'gates', 'tooling'],
    guidance: {
      en: 'The first six steps, in order: turn it on, let intake draft the contract, answer the questions only you can answer, and get a person to approve it. Steps 04 and 05 read your tool’s plug. The two gates are what will stop you, so read those before you start rather than at approval.',
      es: 'Los primeros seis pasos, en orden: activarla, dejar que el intake redacte el contract, responder las preguntas que solo vos podés responder, y conseguir que una persona lo apruebe. Los pasos 04 y 05 leen el plug de tu herramienta. Los dos gates son lo que te va a frenar, así que leelos antes de empezar y no al llegar a la aprobación.',
    },
  },
  {
    id: 'building',
    label: { en: 'I am building a feature', es: 'Estoy construyendo una funcionalidad' },
    sub: { en: 'The contract is approved', es: 'El contract está approved' },
    steps: ['07', '08'],
    areas: ['tooling', 'example', 'gates'],
    guidance: {
      en: 'Your capability declares what it fires, in its own frontmatter, approved along with it. The tracking code lands at that capability’s close, not at the end of the project. The part of your tool you need is the plug’s implementation notes. While any readiness item is still pending, the gate stops the first brief carrying approved events.',
      es: 'Tu capability declara lo que dispara, en su propio frontmatter, y queda approved junto con ella. El código de tracking llega al cierre de esa capability, no al final del proyecto. La parte de tu herramienta que necesitás son las notas de implementación del plug. Mientras haya algún ítem de preparación pendiente, el gate frena el primer brief que lleva eventos approved.',
    },
  },
  {
    id: 'verifying',
    label: { en: 'I am verifying events', es: 'Estoy verificando eventos' },
    sub: { en: 'Code has shipped', es: 'El código ya salió' },
    steps: ['10'],
    areas: ['tooling', 'gates', 'state'],
    guidance: {
      en: 'The adapter gives you five read operations against the tool. A pass counts only when a person produced it on a named environment that is not local, and the second pass of the run needs the Operator’s own word. That environment is the dev/staging destination the first gate makes someone decide. Today nothing runs the five operations for you: they are done by hand, and State says so.',
      es: 'El adapter te da cinco operaciones de lectura contra la herramienta. Un pass cuenta solo cuando lo produjo una persona en un entorno con nombre que no es local, y la segunda pasada de la corrida necesita la palabra del propio Operator. Ese entorno es el destino de dev/staging que el primer gate obliga a decidir. Hoy nada corre las cinco operaciones por vos: se hacen a mano, y Estado lo dice.',
    },
  },
  {
    id: 'adding-tool',
    label: { en: 'I am adding a tool', es: 'Estoy sumando una herramienta' },
    sub: { en: 'Not Mixpanel', es: 'Que no es Mixpanel' },
    steps: ['04', '05', '08', '09', '10'],
    areas: ['tooling', 'gates'],
    guidance: {
      en: 'The method is untouched. Write one plug and one adapter, and the five tool-dependent steps light up. The checklist is in Tooling. The readiness list you write is the one the second gate reads.',
      es: 'El método no se toca. Escribí un plug y un adapter, y los cinco pasos que dependen de la herramienta se encienden. La checklist está en Herramientas. La lista de preparación que escribas es la que lee el segundo gate.',
    },
  },
  {
    id: 'understanding',
    label: { en: 'I just want to understand it', es: 'Solo quiero entenderlo' },
    sub: { en: 'Start with the Method', es: 'Empezá por el Método' },
    steps: [],
    areas: ['method'],
    guidance: {
      en: 'Read the Method, then the Procedure end to end. Twenty minutes, and you will be able to explain the system to someone else.',
      es: 'Leé el Método, y después el Procedimiento de punta a punta. Veinte minutos, y vas a poder explicarle el sistema a otra persona.',
    },
  },
]
