import type { Step } from './types'

export const TOOL_STEPS = ['04', '05', '08', '09', '10'] as const

export const STEPS: Step[] = [
  {
    n: '01',
    slug: 'turn-analytics-on',
    title: { en: 'Turn Analytics On', es: 'Activar la analítica' },
    short: { en: 'Turn It On', es: 'Activarla' },
    phase: 'Plan',
    actors: ['operator'],
    needsTool: false,
    produces: {
      en: 'Analytics switched on, and the name of the credential variable',
      es: 'La analítica activada, y el nombre de la variable de la credencial',
    },
    what: {
      en: 'One line in the project config turns it on. Nothing downstream exists until it does.',
      es: 'Una línea en la configuración del proyecto la activa. Hasta que eso pasa, no existe nada de lo que viene después.',
    },
    why: {
      en: 'Off by default means no project carries a measurement plan nobody asked for. This switch is what every loop and tool reads, and it is the cleanest way to say "not this project" without arguing about it later.',
      es: 'Que esté apagada por defecto significa que ningún proyecto carga con un plan de medición que nadie pidió. Este switch es lo que leen todos los loops y todas las herramientas, y es la forma más limpia de decir "este proyecto no" sin tener que discutirlo después.',
    },
    inPractice: {
      en: 'Switched on in a single pull request, alongside the name of the host variable holding the ingestion token. The name, never the value.',
      es: 'Se activó en un solo pull request, junto con el nombre de la variable del host que guarda el token de ingesta. El nombre, nunca el valor.',
    },
  },
  {
    n: '02',
    slug: 'write-down-what-we-measure',
    title: { en: 'Write Down What We Measure', es: 'Escribir qué medimos' },
    short: { en: 'Write It Down', es: 'Escribirlo' },
    phase: 'Plan',
    actors: ['rootshift', 'operator'],
    needsTool: false,
    needs: { en: 'Analytics switched on', es: 'La analítica activada' },
    produces: {
      en: 'The contract in draft: metrics, the event catalog, and the never-track list',
      es: 'El contract en draft: métricas, el catálogo de eventos y la never-track list',
    },
    what: {
      en: 'The intake loop drafts one contract: six to ten metrics, the event catalog, and the list of what is never tracked.',
      es: 'El intake loop redacta un solo contract: de seis a diez métricas, el catálogo de eventos y la lista de lo que nunca se trackea.',
    },
    why: {
      en: 'It is Ground Truth, not a deliverable bolted on at the end. Drafting it while the product is still being understood is what makes metrics answer real questions instead of describing screens. One artifact, never one file per metric, because a plan read in fragments is a plan nobody reads.',
      es: 'Es Ground Truth, no un entregable que se agrega al final. Redactarlo mientras todavía se está entendiendo el producto es lo que hace que las métricas respondan preguntas reales en vez de describir pantallas. Un solo artefacto, nunca un archivo por métrica, porque un plan que se lee en fragmentos es un plan que nadie lee.',
    },
    inPractice: {
      en: 'Eight metrics for v1, each with its question, definition, chart shape, owner, confidence, and what to do if the number halves. Around forty capabilities swept, and most got "no metric, and here is why". Never-tracked is written at field level with a stand-in for each.',
      es: 'Ocho métricas para la v1, cada una con su pregunta, su definición, su chart shape, su responsable, su nivel de confianza y qué hacer si el número cae a la mitad. Se barrieron unas cuarenta capabilities, y la mayoría quedó con "sin métrica, y este es el motivo". Lo que nunca se trackea está escrito a nivel de campo, con un reemplazo para cada cosa.',
    },
  },
  {
    n: '03',
    slug: 'choose-the-number-that-matters',
    title: { en: 'Choose the Number That Matters', es: 'Elegir el número que importa' },
    short: { en: 'The One Number', es: 'El número' },
    phase: 'Plan',
    actors: ['rootshift', 'operator'],
    needsTool: false,
    needs: { en: 'The contract in draft', es: 'El contract en draft' },
    produces: {
      en: 'A chosen North Star, and the open decision behind it closed',
      es: 'Una North Star elegida, y la decisión abierta detrás de ella, cerrada',
    },
    what: {
      en: 'The contract ranks two or three candidates and names the open decision. It never picks.',
      es: 'El contract ordena dos o tres candidatos y nombra la decisión abierta. Nunca elige.',
    },
    why: {
      en: 'The one measure a product exists to move needs a person behind it. If the agent chose, nobody owns the number, and the first time it is questioned there is no one to answer for it. Ranking is cheap and useful; choosing is accountability.',
      es: 'La única medida que un producto existe para mover necesita una persona detrás. Si eligiera el agente, nadie sería dueño del número, y la primera vez que alguien lo cuestione no va a haber quién responda por él. Ordenar es barato y útil; elegir es hacerse cargo.',
    },
    inPractice: {
      en: 'Three candidates, ranked with the weakness of each written out. The Operator took the third and changed it from a count to a share. The denominator took a second decision three days later.',
      es: 'Tres candidatos, ordenados y con la debilidad de cada uno escrita. El Operator se quedó con el tercero y lo cambió de un conteo a una proporción. El denominador necesitó una segunda decisión tres días después.',
    },
  },
  {
    n: '04',
    slug: 'decide-where-the-data-lives',
    title: { en: 'Decide Where the Data Lives', es: 'Decidir dónde viven los datos' },
    short: { en: 'Where Data Lives', es: 'Dónde viven' },
    phase: 'Set Up',
    actors: ['operator'],
    needsTool: true,
    produces: { en: 'Six destination rows, all answered', es: 'Seis filas de destino, todas respondidas' },
    what: {
      en: 'Six rows, all answered: Tool, Project, Region, Time zone basis, Start of week, and the dev/staging destination.',
      es: 'Seis filas, todas respondidas: herramienta, proyecto, región, base de zona horaria, inicio de semana y el destino de dev/staging.',
    },
    why: {
      en: 'These six decide what the metrics mean and where the data may live, and most cannot be changed once data exists. Region is fixed when the project is created, so moving it is a migration rather than a setting. Time zone and start of week shift every daily and weekly number. That is why approval is blocked until all six are answered.',
      es: 'Estas seis deciden qué significan las métricas y dónde pueden vivir los datos, y la mayoría no se puede cambiar una vez que hay datos. La región se fija al crear el proyecto, así que moverla es una migración y no un ajuste. La zona horaria y el inicio de semana mueven cada número diario y semanal. Por eso la aprobación queda bloqueada hasta que las seis estén respondidas.',
    },
    cost: {
      en: 'Region is fixed when the project is created, so moving it later is a migration rather than a setting.',
      es: 'La región se fija al crear el proyecto, así que moverla después es una migración y no un ajuste.',
    },
    tool: {
      en: 'Which region values exist, what "project" means in the tool, and where time zone and start of week are set. All from the plug.',
      es: 'Qué valores de región existen, qué significa "proyecto" en la herramienta, y dónde se configuran la zona horaria y el inicio de semana. Todo sale del plug.',
    },
    inPractice: {
      en: 'A US region, a single time zone, a week starting Monday. Two separate projects, production and dev, rather than one project with an environment property, so no event carries that property at all. The contract notes honestly that the time zone basis was assumed by default, not chosen.',
      es: 'Una región de Estados Unidos, una sola zona horaria, semanas que empiezan el lunes. Dos proyectos separados, producción y dev, en vez de un proyecto con una propiedad de entorno, así que ningún evento lleva esa propiedad. El contract dice con honestidad que la base de zona horaria se asumió por defecto, no se eligió.',
    },
  },
  {
    n: '05',
    slug: 'set-the-tool-up-for-real',
    title: { en: 'Set the Tool Up for Real', es: 'Configurar la herramienta de verdad' },
    short: { en: 'Set Up the Tool', es: 'Configurarla' },
    phase: 'Set Up',
    actors: ['operator', 'engineer'],
    needsTool: true,
    needs: { en: 'Six destination rows, all answered', es: 'Seis filas de destino, todas respondidas' },
    produces: {
      en: 'The tool’s readiness list, every item done and recorded',
      es: 'La lista de preparación de la herramienta, con cada ítem hecho y registrado',
    },
    what: {
      en: 'Do what the tool needs: token in the host environment, project in the right region, time zone and week set, dev and staging pointed somewhere that is not production.',
      es: 'Hacer lo que la herramienta necesita: el token en el entorno del host, el proyecto en la región correcta, zona horaria y semana configuradas, dev y staging apuntando a algo que no sea producción.',
    },
    why: {
      en: 'These are acts in a vendor console, not decisions, so they do not live in the contract where they would reopen an approval every time someone clicked something. A gate stops the first brief carrying approved events while any item is pending, so the failure arrives before the code rather than after a week of events landed in the wrong project.',
      es: 'Son acciones en la consola del proveedor, no decisiones, así que no viven en el contract, donde reabrirían una aprobación cada vez que alguien hace clic en algo. Un gate frena el primer brief que lleva eventos approved mientras haya algún ítem pendiente, así que la falla llega antes del código y no después de una semana de eventos cayendo en el proyecto equivocado.',
    },
    cost: {
      en: 'The failure arrives before the code, rather than after a week of events landed in the wrong project.',
      es: 'La falla llega antes del código, y no después de una semana de eventos cayendo en el proyecto equivocado.',
    },
    tool: {
      en: 'The whole list is the plug’s own Readiness section.',
      es: 'La lista entera es la sección Readiness del propio plug.',
    },
    inPractice: {
      en: 'Four items, recorded as done in the project config with the date and the person who did them. Not in the contract, so doing them reopened no approval.',
      es: 'Cuatro ítems, registrados como hechos en la configuración del proyecto con la fecha y la persona que los hizo. No en el contract, así que hacerlos no reabrió ninguna aprobación.',
    },
  },
  {
    n: '06',
    slug: 'get-a-human-to-sign-it',
    title: { en: 'Get a Human to Sign It', es: 'Que una persona lo firme' },
    short: { en: 'A Human Signs', es: 'Firma humana' },
    phase: 'Set Up',
    actors: ['operator'],
    needsTool: false,
    needs: { en: 'Six destination rows, all answered', es: 'Seis filas de destino, todas respondidas' },
    produces: {
      en: 'The contract approved, and from here never edited in place',
      es: 'El contract approved, y desde acá nunca se edita encima',
    },
    what: {
      en: 'Draft, then in-review while the client validates, then approved by the Operator.',
      es: 'Draft, después in-review mientras el cliente valida, después approved por el Operator.',
    },
    why: {
      en: 'Only humans approve, and agents build only from approved artifacts. Approval is the line between a proposal and something code can be built against, which is why the setup gate sits in front of it rather than after.',
      es: 'Solo las personas aprueban, y los agentes construyen solo a partir de artefactos approved. La aprobación es la línea entre una propuesta y algo contra lo que se puede construir código, y por eso el gate de setup está antes de ella y no después.',
    },
    inPractice: {
      en: 'The Operator reviewed the metrics one at a time and approved each. The contract carries a medium confidence with the reason spelled out: the metrics read only what v1 ships, the one it could not measure was moved out, and no targets were set.',
      es: 'El Operator revisó las métricas de a una y aprobó cada una. El contract lleva una confianza media con el motivo explicado: las métricas leen solo lo que trae la v1, la que no se podía medir se sacó, y no se fijaron objetivos.',
    },
  },
  {
    n: '07',
    slug: 'each-feature-says-what-it-fires',
    title: { en: 'Each Feature Says What It Fires', es: 'Cada funcionalidad dice qué dispara' },
    short: { en: 'Features Declare', es: 'Declaran' },
    phase: 'Build',
    actors: ['rootshift', 'engineer'],
    needsTool: false,
    needs: { en: 'The contract approved', es: 'El contract approved' },
    produces: {
      en: 'Each capability carrying its own event declarations, approved with it',
      es: 'Cada capability con sus propias declaraciones de eventos, approved junto con ella',
    },
    what: {
      en: 'A capability declares its own events in frontmatter, naming the event, the emitter and the exact trigger. Proposed when it is specified, approved with it.',
      es: 'Una capability declara sus propios eventos en el frontmatter, con el nombre del evento, quién lo emite y el disparador exacto. Se proponen cuando se especifica, y quedan approved junto con ella.',
    },
    why: {
      en: 'The contract holds the catalog; the capability holds the trigger. Splitting them means an event cannot exist without a feature that fires it, and a feature cannot quietly fire something nobody planned. The Explorer joins the two on one page, so whoever approves sees both halves at once.',
      es: 'El contract tiene el catálogo; la capability tiene el disparador. Separarlos significa que un evento no puede existir sin una funcionalidad que lo dispare, y que una funcionalidad no puede disparar en silencio algo que nadie planeó. El Explorer junta las dos mitades en una página, así quien aprueba ve las dos a la vez.',
    },
    inPractice: {
      en: 'Five capabilities carry their own declarations. Each line names the scenario it comes from, and one of them records that a tab close is best-effort and may never arrive.',
      es: 'Cinco capabilities llevan sus propias declaraciones. Cada línea nombra el escenario del que sale, y una de ellas deja escrito que el cierre de una pestaña se envía sin garantía y puede no llegar nunca.',
    },
  },
  {
    n: '08',
    slug: 'write-the-tracking-code',
    title: { en: 'Write the Tracking Code', es: 'Escribir el código de tracking' },
    short: { en: 'Tracking Code', es: 'Código de tracking' },
    phase: 'Build',
    actors: ['engineer'],
    needsTool: true,
    needs: {
      en: 'Each capability carrying its own event declarations, approved with it',
      es: 'Cada capability con sus propias declaraciones de eventos, approved junto con ella',
    },
    produces: {
      en: 'The events instrumented, through one typed wrapper',
      es: 'Los eventos instrumentados, a través de un único wrapper tipado',
    },
    what: {
      en: 'At each capability’s close, the events approved with it get instrumented and anything the registry does not carry is named. An ordinary pull request.',
      es: 'Al cierre de cada capability, los eventos approved con ella se instrumentan y se nombra todo lo que el registro no tiene. Un pull request común.',
    },
    why: {
      en: 'Instrumenting at the end of a project means measuring what you happened to build. Instrumenting at each close means building what you planned to measure. One typed wrapper and nothing calling the SDK directly, so the day identity handling changes you change one file instead of hunting calls.',
      es: 'Instrumentar al final del proyecto es medir lo que te tocó construir. Instrumentar en cada cierre es construir lo que planeaste medir. Un único wrapper tipado y nada que llame al SDK directo, así el día que cambia el manejo de identidad cambiás un archivo en vez de salir a buscar llamadas.',
    },
    cost: {
      en: 'Without one typed wrapper, the day identity handling changes you hunt calls across the code instead of changing one file.',
      es: 'Sin un único wrapper tipado, el día que cambia el manejo de identidad salís a buscar llamadas por todo el código en vez de cambiar un archivo.',
    },
    tool: {
      en: 'Identity and when it is called, server-side rules, flushing, deletion, reserved names. The plug’s implementation notes and registry mapping.',
      es: 'La identidad y cuándo se llama, las reglas del lado del servidor, el flushing, el borrado, los nombres reservados. Las notas de implementación del plug y su mapeo del registro.',
    },
    inPractice: {
      en: 'Four of the eight events are live, all server-side. The client events the status-view metrics depend on are declared and still waiting on their close.',
      es: 'Cuatro de los ocho eventos ya se envían, todos del lado del servidor. Los eventos de cliente de los que dependen las métricas de la vista de estado están declarados y todavía esperan su cierre.',
    },
  },
  {
    n: '09',
    slug: 'turn-metrics-into-charts',
    title: { en: 'Turn Metrics Into Charts', es: 'Convertir métricas en gráficos' },
    short: { en: 'Build Charts', es: 'Gráficos' },
    phase: 'Build',
    actors: ['rootshift', 'operator'],
    needsTool: true,
    needs: { en: 'Approved metrics with their chart shapes', es: 'Métricas approved con sus chart shapes' },
    produces: {
      en: 'The charts built in the tool, with what to check by hand',
      es: 'Los gráficos armados en la herramienta, con lo que hay que revisar a mano',
    },
    what: {
      en: 'Every metric carries an abstract chart shape. The plug turns that shape into the tool’s report, with a prompt to paste and a note on what to check by hand.',
      es: 'Cada métrica lleva una chart shape abstracta. El plug convierte esa forma en el reporte de la herramienta, con un prompt para pegar y una nota de qué revisar a mano.',
    },
    why: {
      en: 'Abstract shapes are what make the contract portable. The same plan survives a tool change, and someone who has never used your tool can still read it. The build note exists because a generated chart is unverified until someone checks the window, the counting method and the breakdown, and a chart that is wrong in a plausible way is worse than no chart.',
      es: 'Las formas abstractas son lo que hace portable al contract. El mismo plan sobrevive a un cambio de herramienta, y alguien que nunca usó tu herramienta igual puede leerlo. La nota de armado existe porque un gráfico generado no está verificado hasta que alguien revisa la ventana, el método de conteo y el desglose, y un gráfico que está mal de una forma creíble es peor que no tener gráfico.',
    },
    cost: {
      en: 'A chart that is wrong in a plausible way is worse than no chart.',
      es: 'Un gráfico que está mal de una forma creíble es peor que no tener gráfico.',
    },
    tool: {
      en: 'Which report builds each shape, the prompt, and the plan limits with their workarounds.',
      es: 'Qué reporte arma cada forma, el prompt, y los límites del plan con sus alternativas.',
    },
    inPractice: {
      en: 'Segmentation for weekly active readers, ratio for coverage and drill-down rate, duration for read time, funnel for activation. The shape is in the contract, and nothing in it names a vendor report.',
      es: 'Segmentation para lectores activos semanales, ratio para cobertura y tasa de drill-down, duration para tiempo de lectura, funnel para activación. La forma está en el contract, y nada en él nombra un reporte de un proveedor.',
    },
  },
  {
    n: '10',
    slug: 'prove-the-event-arrived',
    title: { en: 'Prove the Event Actually Arrived', es: 'Probar que el evento llegó de verdad' },
    short: { en: 'Prove Arrival', es: 'Probar que llegó' },
    phase: 'Prove & Keep',
    actors: ['qa', 'operator'],
    needsTool: true,
    needs: { en: 'Events being sent to a real environment', es: 'Eventos enviándose a un entorno real' },
    produces: {
      en: 'A pass or fail per event, with the Operator’s own word on it',
      es: 'Un pass o un fail por evento, con la palabra del propio Operator',
    },
    what: {
      en: 'Perform the action as a known user, then ask the tool: did it arrive, once, under the right identity, with every required property and nothing forbidden?',
      es: 'Hacer la acción como un usuario conocido y después preguntarle a la herramienta: ¿llegó, una sola vez, con la identidad correcta, con todas las propiedades obligatorias y nada prohibido?',
    },
    why: {
      en: 'A passing unit test proves the code called track(). Only the tool proves the event arrived. Which is why a pass counts only when a person produced it on a named environment that is not local and not a loopback, since a green runner against a simulated tool proves nothing about ingestion.',
      es: 'Un test unitario que pasa prueba que el código llamó a track(). Solo la herramienta prueba que el evento llegó. Por eso un pass cuenta solo cuando lo produjo una persona en un entorno con nombre que no es local ni un loopback, porque un runner en verde contra una herramienta simulada no prueba nada sobre la ingesta.',
    },
    cost: {
      en: 'A record read too early is a false alarm that costs a developer a day.',
      es: 'Un registro leído demasiado pronto es una falsa alarma que le cuesta un día a un desarrollador.',
    },
    tool: {
      en: 'The five read operations, from the adapter. Plus the region hosts, and the tool’s own latency and flush gotchas, because SDKs batch and a record read too early is a false alarm that costs a developer a day.',
      es: 'Las cinco operaciones de lectura, del adapter. Más los hosts por región, y la latencia y las trampas de flush de la propia herramienta, porque los SDK envían en lotes y un registro leído demasiado pronto es una falsa alarma que le cuesta un día a un desarrollador.',
    },
    inPractice: {
      en: 'QA runs against the dev project. The verdict pass needs the Operator’s own word, and an authorization relayed by another agent is refused, so a standing one was written, scoped to dev and to nothing else.',
      es: 'QA corre contra el proyecto de dev. La pasada de veredicto necesita la palabra del propio Operator, y una autorización que llega a través de otro agente se rechaza, así que se escribió una autorización permanente, limitada a dev y a nada más.',
    },
  },
  {
    n: '11',
    slug: 'keep-it-true',
    title: { en: 'Keep It True as Things Change', es: 'Mantenerlo cierto cuando las cosas cambian' },
    short: { en: 'Keep It True', es: 'Mantenerlo cierto' },
    phase: 'Prove & Keep',
    actors: ['rootshift', 'operator'],
    needsTool: false,
    needs: { en: 'The contract approved', es: 'El contract approved' },
    produces: {
      en: 'The affected artifacts flipped to needs-revalidation, and nothing else touched',
      es: 'Los artefactos afectados pasados a needs-revalidation, y nada más tocado',
    },
    what: {
      en: 'When a source changes, the evolution loop works out which events are affected, flips those artifacts to needs-revalidation, and sends only those back to QA. When the change is a product change that arrives after approval, it also opens an improvement ticket tied to the original, so the change keeps its own trail instead of disappearing inside the corrected artifact.',
      es: 'Cuando cambia una fuente, el evolution loop determina qué eventos se ven afectados, pasa esos artefactos a needs-revalidation y manda solo esos de vuelta a QA. Cuando el cambio es un cambio de producto que llega después de la aprobación, además abre un ticket de mejora vinculado al original, así el cambio tiene su propio rastro en vez de desaparecer dentro del artefacto corregido.',
    },
    why: {
      en: 'Approved truth is never edited in place. A change flips the artifact rather than quietly rewriting it, so there is always a visible record that something needs a human again, and re-QA is scoped to what actually moved rather than the whole suite.',
      es: 'La verdad approved nunca se edita encima. Un cambio pasa el artefacto a otro estado en vez de reescribirlo en silencio, así siempre queda un registro visible de que algo necesita a una persona otra vez, y el re-QA se limita a lo que de verdad se movió y no a toda la suite.',
    },
    inPractice: {
      en: 'A recent amendment added a new input type to an existing event rather than inventing a new one, with the decision that caused it cited in the amendment line.',
      es: 'Una enmienda reciente agregó un nuevo tipo de input a un evento existente en vez de inventar uno nuevo, y la línea de la enmienda cita la decisión que la causó.',
    },
  },
]

export const PHASES = ['Plan', 'Set Up', 'Build', 'Prove & Keep'] as const
