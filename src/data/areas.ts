import type { Area } from './types'

export const AREAS: Area[] = [
  {
    id: 'method',
    title: { en: 'Method', es: 'Método' },
    blurb: {
      en: 'Principles, the three jobs, abstract chart shapes.',
      es: 'Principios, los tres trabajos, chart shapes abstractas.',
    },
    icon: 'book',
    accent: 'green',
    intro: {
      en: 'The part that is true on every project, for every tool, forever. It lives as a skill in the repository, and the rule that shapes all of it is that the core never names a vendor.',
      es: 'La parte que es cierta en todo proyecto, para toda herramienta, siempre. Vive como una skill en el repositorio, y la regla que le da forma a todo es que el núcleo nunca nombra a un proveedor.',
    },
    sections: [
      {
        heading: { en: 'The Operator', es: 'El Operator' },
        body: [
          {
            en: '**The Operator** is whoever owns the product decision on that project. On one project that is the product manager, on another the product owner, on another a designer carrying the product owner’s hat, on another the tech lead. It is a role in this procedure, not a job title. Where this handbook says the Operator decides or approves, it means that person, whatever their title is.',
            es: '**El Operator** es quien tiene la decisión de producto en ese proyecto. En un proyecto es el product manager, en otro el product owner, en otro una persona de diseño que lleva el sombrero de product owner, en otro el tech lead. Es un rol en este procedimiento, no un cargo. Donde este handbook dice que el Operator decide o aprueba, se refiere a esa persona, tenga el cargo que tenga.',
          },
        ],
      },
      {
        heading: { en: 'The Short Version', es: 'La versión corta' },
        body: [
          {
            en: 'Analytics is **opt-in per project**. One line turns it on, and nothing downstream exists until it does.',
            es: 'La analítica es **opcional por proyecto**. Una línea la activa, y hasta que eso pasa no existe nada de lo que viene después.',
          },
          {
            en: 'When it is on, a **measurement contract** becomes part of the Ground Truth from intake: six to ten metrics, the events that make them computable, and what must never be tracked.',
            es: 'Cuando está activada, un **contract de medición** pasa a ser parte de la Ground Truth desde el intake: de seis a diez métricas, los eventos que las hacen calculables y lo que nunca se tiene que trackear.',
          },
          {
            en: 'A person approves it. From there each feature **declares the events it fires**, the tracking code lands at that feature’s close, and QA proves in the tool that the event actually arrived.',
            es: 'Una persona lo aprueba. A partir de ahí cada funcionalidad **declara los eventos que dispara**, el código de tracking llega al cierre de esa funcionalidad, y QA prueba en la herramienta que el evento llegó de verdad.',
          },
          {
            en: 'The method **never names a vendor**. Metrics carry abstract chart shapes, and everything specific to your analytics tool lives in two files.',
            es: 'El método **nunca nombra a un proveedor**. Las métricas llevan chart shapes abstractas, y todo lo específico de tu herramienta de analítica vive en dos archivos.',
          },
          {
            en: 'Today only **one tool** has both files. Another can be planned and instrumented but not verified.',
            es: 'Hoy solo **una herramienta** tiene los dos archivos. Otra se puede planificar e instrumentar, pero no verificar.',
          },
        ],
      },
      {
        heading: { en: 'Three jobs', es: 'Tres trabajos' },
        body: [
          {
            en: '**Job A, metrics.** From what the product is for, to six to ten metrics that answer real questions. Each one carries the question it answers in the client’s own words, a definition precise enough to argue with, an abstract chart shape, an owner, a confidence level, and what to do if the number halves.',
            es: '**Trabajo A, métricas.** Desde para qué existe el producto hasta seis a diez métricas que respondan preguntas reales. Cada una lleva la pregunta que responde en las palabras del propio cliente, una definición lo bastante precisa como para discutirla, una chart shape abstracta, un responsable, un nivel de confianza y qué hacer si el número cae a la mitad.',
          },
          {
            en: '**Job B, journeys.** The flows a person actually takes, step by step, so a metric can name the step it measures. Skipping this is survivable and has a cost: see what the reference project learned.',
            es: '**Trabajo B, recorridos.** Los flujos que una persona hace de verdad, paso a paso, para que una métrica pueda nombrar el paso que mide. Saltearlo se sobrevive y tiene un costo: mirá lo que aprendió el proyecto de referencia.',
          },
          {
            en: '**Job C, instrumentation.** From metrics and journeys to an event registry: what fires, where from, with which properties, and the field-level list of what is never sent.',
            es: '**Trabajo C, instrumentación.** De métricas y recorridos a un registro de eventos: qué se dispara, desde dónde, con qué propiedades, y la lista a nivel de campo de lo que nunca se envía.',
          },
        ],
      },
      {
        heading: { en: 'The capability sweep', es: 'El barrido de capabilities' },
        body: [
          {
            en: 'Job A ends by walking every non-deprecated capability in the product and giving each one either a metric or a written reason for having none. It is the step that stops a plan from quietly covering only the obvious screens.',
            es: 'El Trabajo A termina recorriendo cada capability no deprecada del producto y dándole a cada una una métrica o un motivo escrito para no tenerla. Es el paso que evita que un plan cubra en silencio solo las pantallas obvias.',
          },
          {
            en: 'On a hold-out test of the method against a hand-built plan, adding this sweep moved recall from 54% to 79% on average, and the gain landed on exactly the questions it was predicted to catch: the ones about product surfaces nobody had thought to measure.',
            es: 'En una prueba del método contra un plan hecho a mano, con un conjunto reservado para la evaluación, sumar este barrido subió el recall de 54% a 79% en promedio, y la mejora cayó justo en las preguntas que se esperaba que atrapara: las de superficies del producto que nadie había pensado medir.',
          },
        ],
      },
      {
        heading: { en: 'Ten chart shapes, no vendor', es: 'Diez chart shapes, ningún proveedor' },
        body: [
          {
            en: 'A metric names its shape, never a report in a product. This is what makes a contract survive a change of tool, and what lets someone who has never opened your tool still read the plan.',
            es: 'Una métrica nombra su forma, nunca un reporte de un producto. Esto es lo que hace que un contract sobreviva a un cambio de herramienta, y lo que permite que alguien que nunca abrió tu herramienta igual pueda leer el plan.',
          },
          {
            en: 'Counting and comparing: segmentation, ratio, distribution and average. Movement through a flow: funnel, path comparison, time to convert. Coming back and staying: retention, stickiness, core engagement, duration.',
            es: 'Contar y comparar: segmentation, ratio, distribution y average. Movimiento a través de un flujo: funnel, path comparison, time to convert. Volver y quedarse: retention, stickiness, core engagement, duration.',
          },
        ],
      },
      {
        heading: { en: 'Privacy is written at field level', es: 'La privacidad se escribe a nivel de campo' },
        body: [
          {
            en: 'The contract carries a **Never tracked** list, and every entry names a stand-in instead of just forbidding something. Never the client name, so the project id. Never a KPI value, so a colour category. Never free text, so a boolean that says whether text was there.',
            es: 'El contract lleva una **never-track list**, y cada entrada nombra un reemplazo en vez de solo prohibir algo. Nunca el nombre del cliente, entonces el id del proyecto. Nunca el valor de un KPI, entonces una categoría de color. Nunca texto libre, entonces un booleano que dice si había texto.',
          },
          {
            en: 'The sensitivity level defaults to high when the Ground Truth does not say, which puts the burden on whoever decides it can be lower rather than on whoever might remember to raise it.',
            es: 'El nivel de sensibilidad es alto por defecto cuando la Ground Truth no dice nada, lo que pone la carga en quien decide que puede ser más bajo y no en quien podría acordarse de subirlo.',
          },
        ],
      },
    ],
  },
  {
    id: 'procedure',
    title: { en: 'Procedure', es: 'Procedimiento' },
    blurb: {
      en: 'Plan, set up, build, keep it true. Each step with its reason.',
      es: 'Planificar, configurar, construir, mantenerlo cierto. Cada paso con su motivo.',
    },
    icon: 'steps',
    accent: 'yellow-soft',
    intro: {
      en: 'Eleven steps from an empty project to a verified event. Each says what happens, why it is shaped that way, what your tool contributes, and what the reference project actually did.',
      es: 'Once pasos desde un proyecto vacío hasta un evento verificado. Cada uno dice qué pasa, por qué tiene esa forma, qué aporta tu herramienta y qué hizo de verdad el proyecto de referencia.',
    },
    sections: [
      {
        heading: { en: 'How It Flows', es: 'Cómo fluye' },
        flow: [
          {
            text: {
              en: 'Nothing exists until a project switches analytics on.',
              es: 'Nada existe hasta que un proyecto activa la analítica.',
            },
            steps: '01',
          },
          {
            text: {
              en: 'Then one artifact appears: the contract. The agent drafts it as part of the Ground Truth, a person picks the number that matters, and the destination gets decided.',
              es: 'Después aparece un solo artefacto: el contract. El agente lo redacta como parte de la Ground Truth, una persona elige el número que importa, y se decide el destino.',
            },
            steps: '02 – 04',
          },
          {
            text: {
              en: 'The tool is set up for real, and two gates hold the seam: approval waits until every destination row is answered, and the first brief carrying approved events waits until the tool’s readiness list is done.',
              es: 'La herramienta se configura de verdad, y dos gates custodian el paso: la aprobación espera hasta que cada fila de destino esté respondida, y el primer brief con eventos approved espera hasta que la lista de preparación de la herramienta esté completa.',
            },
            steps: '05 · gates',
          },
          {
            text: {
              en: 'A person approves the contract. From here it is the thing code gets built against, and it is never edited in place again.',
              es: 'Una persona aprueba el contract. Desde acá es aquello contra lo que se construye el código, y nunca más se edita encima.',
            },
            steps: '06',
          },
          {
            text: {
              en: 'Each feature declares the events it fires, the code sends them at that feature’s close, and the metrics become charts.',
              es: 'Cada funcionalidad declara los eventos que dispara, el código los envía al cierre de esa funcionalidad, y las métricas se vuelven gráficos.',
            },
            steps: '07 – 09',
          },
          {
            text: {
              en: 'QA asks the tool whether the event actually arrived, as a known user, on a real environment.',
              es: 'QA le pregunta a la herramienta si el evento llegó de verdad, como un usuario conocido, en un entorno real.',
            },
            steps: '10',
          },
          {
            text: {
              en: 'When a source changes, only the affected artifacts flip to needs-revalidation, and only those go back to QA.',
              es: 'Cuando cambia una fuente, solo los artefactos afectados pasan a needs-revalidation, y solo esos vuelven a QA.',
            },
            steps: '11',
          },
        ],
        body: [
          {
            en: 'The contract is the one thing that moves through all of it; the steps are what move it.',
            es: 'El contract es lo único que atraviesa todo esto; los pasos son lo que lo mueve.',
          },
        ],
      },
    ],
  },
  {
    id: 'tooling',
    title: { en: 'Tooling', es: 'Herramientas' },
    blurb: {
      en: 'The plug and the adapter. Two files per tool.',
      es: 'El plug y el adapter. Dos archivos por herramienta.',
    },
    icon: 'plug',
    accent: 'sky',
    intro: {
      en: 'The method never names a vendor. Everything tool-specific lives in two files, which is why adding a tool is a bounded job rather than a rewrite. Five of the eleven steps depend on the tool: four read the plug (04, 05, 08, 09) and one reads the adapter (10). The other six work with nothing written.',
      es: 'El método nunca nombra a un proveedor. Todo lo específico de una herramienta vive en dos archivos, y por eso sumar una herramienta es un trabajo acotado y no una reescritura. Cinco de los once pasos dependen de la herramienta: cuatro leen el plug (04, 05, 08, 09) y uno lee el adapter (10). Los otros seis funcionan sin nada escrito.',
    },
    sections: [
      {
        heading: { en: 'Starting on a Project', es: 'Empezar en un proyecto' },
        blocks: [
          {
            title: { en: 'The agent drafts, you approve', es: 'El agente redacta, vos aprobás' },
            body: {
              en: 'The skill reads the repository and drafts six to ten candidate metrics with the events behind them. Your job is to approve or adjust that draft, not to write it from nothing. Almost everything that follows is a review, which is why eleven steps is less work than it sounds.',
              es: 'La skill lee el repositorio y redacta de seis a diez métricas candidatas con los eventos detrás. Tu trabajo es aprobar o ajustar esa propuesta, no escribirla de cero. Casi todo lo que sigue es una revisión, y por eso once pasos son menos trabajo de lo que parece.',
            },
          },
          {
            title: { en: 'Which tool, and why', es: 'Qué herramienta, y por qué' },
            body: {
              en: 'Mixpanel is the recommended default: its connector already exists in the delivery system and its verification path is already built, so a project that picks it starts with both files written and all eleven steps available. Amplitude is the alternative, with the gap described below. Anything else needs a plug and an adapter written first.',
              es: 'Mixpanel es la opción recomendada por defecto: su conector ya existe en el sistema de entrega y su camino de verificación ya está armado, así que un proyecto que la elige arranca con los dos archivos escritos y los once pasos disponibles. Amplitude es la alternativa, con la brecha que se describe abajo. Cualquier otra necesita primero un plug y un adapter escritos.',
            },
          },
          {
            title: { en: 'Creating the account', es: 'Crear la cuenta' },
            body: {
              en: 'The account is created on our side, with its data region set to the United States for data policy and compliance, and the client is handed admin once it is set up. Region is fixed at creation, so this is a decision rather than a setting: moving it later is a migration.',
              es: 'La cuenta se crea de nuestro lado, con la región de datos en Estados Unidos por política de datos y cumplimiento, y al cliente se le da admin una vez configurada. La región se fija al crearla, así que es una decisión y no un ajuste: moverla después es una migración.',
            },
          },
          {
            title: { en: 'Events are tagged automatically', es: 'Los eventos se etiquetan solos' },
            body: {
              en: 'The delivery system tags the events on each ticket as capabilities are specified. There is no manual tagging pass and no spreadsheet to keep in sync with the code.',
              es: 'El sistema de entrega etiqueta los eventos de cada ticket a medida que se especifican las capabilities. No hay una pasada manual de etiquetado ni una planilla para mantener sincronizada con el código.',
            },
          },
          {
            title: { en: 'Point at QA before production', es: 'Apuntar a QA antes que a producción' },
            body: {
              en: 'Connect the tool to the QA environment first and only then to production, so that nothing is lost while the setup is still settling. Which environment the evaluation itself runs against is a per-project decision, and there is no default.',
              es: 'Conectá la herramienta primero al entorno de QA y recién después a producción, para no perder nada mientras el setup todavía se está asentando. Contra qué entorno corre la evaluación misma es una decisión por proyecto, y no hay un valor por defecto.',
            },
          },
          {
            title: { en: 'Verification comes with its cases', es: 'La verificación viene con sus casos' },
            body: {
              en: 'QA validates each event in the tool’s own debugger. The test cases are prepared from the approved contract, so QA is working through a list rather than inventing one.',
              es: 'QA valida cada evento en el debugger de la propia herramienta. Los casos de prueba se preparan a partir del contract approved, así que QA recorre una lista en vez de inventarla.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'gates',
    title: { en: 'Gates', es: 'Gates' },
    blurb: {
      en: 'What stops the work, and the lifecycle behind it.',
      es: 'Lo que frena el trabajo, y el ciclo de vida detrás.',
    },
    icon: 'lock',
    accent: 'purple',
    intro: {
      en: 'Two gates, and one lifecycle every Ground Truth artifact shares. Both sit around the signature: the first holds the approval until every destination row is answered, the second holds the first brief carrying approved events until the tool is ready. That is where a first-time project stalls.',
      es: 'Dos gates, y un ciclo de vida que comparten todos los artefactos de la Ground Truth. Los dos están alrededor de la firma: el primero frena la aprobación hasta que cada fila de destino esté respondida, y el segundo frena el primer brief con eventos approved hasta que la herramienta esté lista. Ahí es donde se traba un proyecto que lo hace por primera vez.',
    },
    sections: [
      {
        heading: { en: 'Gate 1 · Destination setup', es: 'Gate 1 · Setup del destino' },
        body: [
          {
            en: 'Validation refuses to mark the contract approved while any of six rows is open, and names which one. A row counts as open if it is missing, a placeholder, a word like *tbd*, or points at an undecided open decision.',
            es: 'La validación se niega a marcar el contract como approved mientras alguna de las seis filas esté abierta, y dice cuál. Una fila cuenta como abierta si falta, si es un placeholder, una palabra como *tbd*, o si apunta a una decisión abierta sin resolver.',
          },
          {
            en: '**Tool · Project · Region · Time zone basis · Start of week · Dev/staging destination.**',
            es: '**Herramienta · Proyecto · Región · Base de zona horaria · Inicio de semana · Destino de dev/staging.**',
          },
          {
            en: 'These six decide what the metrics mean and where the data may live, and most cannot be changed once data exists. Region is fixed when the project is created, so moving it is a migration rather than a setting.',
            es: 'Estas seis deciden qué significan las métricas y dónde pueden vivir los datos, y la mayoría no se puede cambiar una vez que hay datos. La región se fija al crear el proyecto, así que moverla es una migración y no un ajuste.',
          },
        ],
      },
      {
        heading: {
          en: 'Gate 2 · The tool’s readiness list',
          es: 'Gate 2 · La lista de preparación de la herramienta',
        },
        body: [
          {
            en: 'The first brief that carries approved events is stopped while any readiness item is pending, and the acts a person must perform in the vendor console are handed back.',
            es: 'El primer brief que lleva eventos approved se frena mientras haya algún ítem de preparación pendiente, y se devuelven las acciones que una persona tiene que hacer en la consola del proveedor.',
          },
          {
            en: 'Done is recorded in the project config, never in the contract, so performing the acts reopens no approval. That separation is the point: clicking something in a console should not cost you a re-approval.',
            es: 'Lo hecho se registra en la configuración del proyecto, nunca en el contract, así que hacer esas acciones no reabre ninguna aprobación. Esa separación es el punto: hacer clic en algo en una consola no debería costarte una nueva aprobación.',
          },
          {
            en: 'The failure arrives before the code, rather than after a week of events landed in the wrong project.',
            es: 'La falla llega antes del código, y no después de una semana de eventos cayendo en el proyecto equivocado.',
          },
        ],
      },
      {
        heading: { en: 'The lifecycle behind every step', es: 'El ciclo de vida detrás de cada paso' },
        body: [
          {
            en: 'The analytics contract is not special. It carries the same four states as every Ground Truth artifact: **draft**, then **in-review** while the client validates, then **approved** by a person, and **needs-revalidation** when a source changes.',
            es: 'El contract de analítica no es especial. Tiene los mismos cuatro estados que cualquier artefacto de la Ground Truth: **draft**, después **in-review** mientras el cliente valida, después **approved** por una persona, y **needs-revalidation** cuando cambia una fuente.',
          },
          {
            en: 'Approved truth is never edited in place. A change flips the artifact rather than quietly rewriting it, so there is always a visible record that something needs a human again, and re-QA is scoped to the affected events only.',
            es: 'La verdad approved nunca se edita encima. Un cambio pasa el artefacto a otro estado en vez de reescribirlo en silencio, así siempre queda un registro visible de que algo necesita a una persona otra vez, y el re-QA se limita solo a los eventos afectados.',
          },
        ],
      },
    ],
  },
  {
    id: 'example',
    title: { en: 'Example', es: 'Ejemplo' },
    blurb: {
      en: 'One real project that ran the whole procedure, start to verified event.',
      es: 'Un proyecto real que corrió todo el procedimiento, del inicio al evento verificado.',
    },
    icon: 'flask',
    accent: 'turquoise',
    intro: {
      en: 'An internal delivery-metrics tool, and the one project that has run the whole procedure. Its contract is approved and every step on this site cites what it actually did. Names, identifiers and the project’s own decisions are left out: what is shown is the shape of the work.',
      es: 'Una herramienta interna de métricas de delivery, y el único proyecto que corrió todo el procedimiento. Su contract está approved y cada paso de este sitio cita lo que hizo de verdad. Los nombres, los identificadores y las decisiones propias del proyecto quedan afuera: lo que se muestra es la forma del trabajo.',
    },
    sections: [
      {
        heading: { en: 'What it produced', es: 'Lo que produjo' },
        body: [
          {
            en: '**Eight metrics, approved.** Each with its question, definition, chart shape, owner, confidence, and what to do if the number halves. A ninth was moved out of v1 because the feature it measures does not exist yet, rather than being left in and quietly unmeasurable.',
            es: '**Ocho métricas, approved.** Cada una con su pregunta, definición, chart shape, responsable, confianza y qué hacer si el número cae a la mitad. Una novena se sacó de la v1 porque la funcionalidad que mide todavía no existe, en vez de dejarla adentro sin poder medirse en silencio.',
          },
          {
            en: '**Around forty capabilities swept.** Every one considered, most with a written reason for having no metric. Reasons like "it computes project KPIs, and its use is read through the status view" are what stop the plan from drifting into measuring everything.',
            es: '**Unas cuarenta capabilities barridas.** Cada una considerada, la mayoría con un motivo escrito para no tener métrica. Motivos como "calcula los KPI del proyecto, y su uso se lee a través de la vista de estado" son los que evitan que el plan termine midiendo todo.',
          },
          {
            en: '**Eight events, declared by five capabilities.** Every event declared by the capability that fires it, each line naming the exact scenario in the story it comes from.',
            es: '**Ocho eventos, declarados por cinco capabilities.** Cada evento declarado por la capability que lo dispara, y cada línea nombra el escenario exacto de la historia del que sale.',
          },
        ],
      },
      {
        heading: { en: 'What it taught us', es: 'Lo que nos enseñó' },
        body: [
          {
            en: '**Skipping the journeys leaves every metric unbindable.** Job B was never run, so no metric names a flow step. All eight metrics are approved, and all eight sit in backlog waiting for an event binding. A perfect plan nothing can attach to. The contract says so itself, in its own sufficiency check.',
            es: '**Saltear los recorridos deja todas las métricas sin poder vincularse.** El Trabajo B nunca se corrió, así que ninguna métrica nombra un paso de un flujo. Las ocho métricas están approved, y las ocho están en el backlog esperando que se les vincule un evento. Un plan perfecto al que nada se puede enganchar. El propio contract lo dice, en su chequeo de suficiencia.',
          },
          {
            en: '**A filled row is not a decided row.** All six destination rows were answered, but the time zone basis was, in the contract’s own words, assumed by default rather than chosen. The gate checks that a row has a value; it cannot check that someone weighed it. The confidence field is where that honesty has to go, and here it did.',
            es: '**Una fila completa no es una fila decidida.** Las seis filas de destino estaban respondidas, pero la base de zona horaria, en palabras del propio contract, se asumió por defecto en vez de elegirse. El gate verifica que una fila tenga un valor; no puede verificar que alguien lo haya pensado. El campo de confianza es donde tiene que ir esa honestidad, y acá fue ahí.',
          },
          {
            en: '**Tool knowledge found in QA landed in the project, not the plug.** That the service account lives outside the repo, that the id key differs per environment and rotating it makes everyone a new user, that a QA session without an email gets a random id on every event. All discovered one stop at a time and written into that project’s own QA recipe, when all of it is true for the next project on the same tool.',
            es: '**Lo que se aprendió de la herramienta en QA quedó en el proyecto, no en el plug.** Que la cuenta de servicio vive fuera del repo, que la clave de id es distinta en cada entorno y rotarla convierte a todos en usuarios nuevos, que una sesión de QA sin email recibe un id aleatorio en cada evento. Todo se descubrió de a una parada y se escribió en la receta de QA de ese proyecto, cuando todo eso es cierto para el próximo proyecto en la misma herramienta.',
          },
          {
            en: '**Declared is not instrumented.** Eight events declared by the capabilities, four actually being sent, all of them server-side. The client events the status-view metrics depend on are still waiting on their close.',
            es: '**Declarado no es instrumentado.** Ocho eventos declarados por las capabilities, cuatro que se envían de verdad, todos del lado del servidor. Los eventos de cliente de los que dependen las métricas de la vista de estado todavía esperan su cierre.',
          },
        ],
      },
    ],
  },
  {
    id: 'state',
    title: { en: 'State', es: 'Estado' },
    blurb: { en: 'What is built, what is manual, what is open.', es: 'Lo construido, lo manual, lo abierto.' },
    icon: 'chart',
    accent: 'pink',
    intro: {
      en: 'What is implemented and enforced in code, what is real but still done by hand, what is only designed, and what has no answer yet.',
      es: 'Qué está implementado y forzado en código, qué es real pero todavía se hace a mano, qué solo está diseñado y qué todavía no tiene respuesta.',
    },
    sections: [],
  },
]
