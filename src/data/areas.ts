import type { Area } from './types'

export const AREAS: Area[] = [
  {
    id: 'method',
    title: 'Method',
    blurb: 'Principles, the three jobs, abstract chart shapes.',
    icon: 'book',
    accent: 'green',
    intro:
      'The part that is true on every project, for every tool, forever. It lives as a skill in the repository, and the rule that shapes all of it is that the core never names a vendor.',
    sections: [
      {
        heading: 'The Operator',
        body: [
          '**The Operator** is whoever owns the product decision on that project. On one project that is the product manager, on another the product owner, on another a designer carrying the product owner’s hat, on another the tech lead. It is a role in this procedure, not a job title. Where this handbook says the Operator decides or approves, it means that person, whatever their title is.',
        ],
      },
      {
        heading: 'The Short Version',
        body: [
          'Analytics is **opt-in per project**. One line turns it on, and nothing downstream exists until it does.',
          'When it is on, a **measurement contract** becomes part of the Ground Truth from intake: six to ten metrics, the events that make them computable, and what must never be tracked.',
          'A person approves it. From there each feature **declares the events it fires**, the tracking code lands at that feature’s close, and QA proves in the tool that the event actually arrived.',
          'The method **never names a vendor**. Metrics carry abstract chart shapes, and everything specific to your analytics tool lives in two files.',
          'Today only **one tool** has both files. Another can be planned and instrumented but not verified.',
        ],
      },
      {
        heading: 'Three jobs',
        body: [
          '**Job A, metrics.** From what the product is for, to six to ten metrics that answer real questions. Each one carries the question it answers in the client’s own words, a definition precise enough to argue with, an abstract chart shape, an owner, a confidence level, and what to do if the number halves.',
          '**Job B, journeys.** The flows a person actually takes, step by step, so a metric can name the step it measures. Skipping this is survivable and has a cost: see what the reference project learned.',
          '**Job C, instrumentation.** From metrics and journeys to an event registry: what fires, where from, with which properties, and the field-level list of what is never sent.',
        ],
      },
      {
        heading: 'The capability sweep',
        body: [
          'Job A ends by walking every non-deprecated capability in the product and giving each one either a metric or a written reason for having none. It is the step that stops a plan from quietly covering only the obvious screens.',
          'On a hold-out test of the method against a hand-built plan, adding this sweep moved recall from 54% to 79% on average, and the gain landed on exactly the questions it was predicted to catch: the ones about product surfaces nobody had thought to measure.',
        ],
      },
      {
        heading: 'Ten chart shapes, no vendor',
        body: [
          'A metric names its shape, never a report in a product. This is what makes a contract survive a change of tool, and what lets someone who has never opened your tool still read the plan.',
          'Counting and comparing: segmentation, ratio, distribution and average. Movement through a flow: funnel, path comparison, time to convert. Coming back and staying: retention, stickiness, core engagement, duration.',
        ],
      },
      {
        heading: 'Privacy is written at field level',
        body: [
          'The contract carries a **Never tracked** list, and every entry names a stand-in instead of just forbidding something. Never the client name, so the project id. Never a KPI value, so a colour category. Never free text, so a boolean that says whether text was there.',
          'The sensitivity level defaults to high when the Ground Truth does not say, which puts the burden on whoever decides it can be lower rather than on whoever might remember to raise it.',
        ],
      },
    ],
  },
  {
    id: 'procedure',
    title: 'Procedure',
    blurb: 'Plan, set up, build, keep it true. Each step with its reason.',
    icon: 'steps',
    accent: 'yellow-soft',
    intro:
      'Eleven steps from an empty project to a verified event. Each says what happens, why it is shaped that way, what your tool contributes, and what the reference project actually did.',
    sections: [
      {
        heading: 'How It Flows',
        flow: [
          { text: 'Nothing exists until a project switches analytics on.', steps: '01' },
          { text: 'Then one artifact appears: the contract. The agent drafts it as part of the Ground Truth, a person picks the number that matters, and the destination gets decided.', steps: '02 – 04' },
          { text: 'The tool is set up for real, and two gates hold the seam: approval waits until every destination row is answered, and the first brief carrying approved events waits until the tool’s readiness list is done.', steps: '05 · gates' },
          { text: 'A person approves the contract. From here it is the thing code gets built against, and it is never edited in place again.', steps: '06' },
          { text: 'Each feature declares the events it fires, the code sends them at that feature’s close, and the metrics become charts.', steps: '07 – 09' },
          { text: 'QA asks the tool whether the event actually arrived, as a known user, on a real environment.', steps: '10' },
          { text: 'When a source changes, only the affected artifacts flip to needs-revalidation, and only those go back to QA.', steps: '11' },
        ],
        body: ['The contract is the one thing that moves through all of it; the steps are what move it.'],
      },
    ],
  },
  {
    id: 'tooling',
    title: 'Tooling',
    blurb: 'The plug and the adapter. Two files per tool.',
    icon: 'plug',
    accent: 'sky',
    intro:
      'The method never names a vendor. Everything tool-specific lives in two files, which is why adding a tool is a bounded job rather than a rewrite. Five of the eleven steps depend on the tool: four read the plug (04, 05, 08, 09) and one reads the adapter (10). The other six work with nothing written.',
    sections: [
      {
        heading: 'Starting on a Project',
        blocks: [
          { title: 'The agent drafts, you approve', body: 'The skill reads the repository and drafts six to ten candidate metrics with the events behind them. Your job is to approve or adjust that draft, not to write it from nothing. Almost everything that follows is a review, which is why eleven steps is less work than it sounds.' },
          { title: 'Which tool, and why', body: 'Mixpanel is the recommended default: its connector already exists in the delivery system and its verification path is already built, so a project that picks it starts with both files written and all eleven steps available. Amplitude is the alternative, with the gap described below. Anything else needs a plug and an adapter written first.' },
          { title: 'Creating the account', body: 'The account is created on our side, with its data region set to the United States for data policy and compliance, and the client is handed admin once it is set up. Region is fixed at creation, so this is a decision rather than a setting: moving it later is a migration.' },
          { title: 'Events are tagged automatically', body: 'The delivery system tags the events on each ticket as capabilities are specified. There is no manual tagging pass and no spreadsheet to keep in sync with the code.' },
          { title: 'Point at QA before production', body: 'Connect the tool to the QA environment first and only then to production, so that nothing is lost while the setup is still settling. Which environment the evaluation itself runs against is a per-project decision, and there is no default.' },
          { title: 'Verification comes with its cases', body: 'QA validates each event in the tool’s own debugger. The test cases are prepared from the approved contract, so QA is working through a list rather than inventing one.' },
        ],
      },
    ],
  },
  {
    id: 'gates',
    title: 'Gates',
    blurb: 'What stops the work, and the lifecycle behind it.',
    icon: 'lock',
    accent: 'purple',
    intro:
      'Two gates, and one lifecycle every Ground Truth artifact shares. Both gates sit on the same seam, between deciding and building, which is why that is where a first-time project stalls.',
    sections: [
      {
        heading: 'Gate 1 · Destination setup',
        body: [
          'Validation refuses to mark the contract approved while any of six rows is open, and names which one. A row counts as open if it is missing, a placeholder, a word like *tbd*, or points at an undecided open decision.',
          '**Tool · Project · Region · Time zone basis · Start of week · Dev/staging destination.**',
          'These six decide what the metrics mean and where the data may live, and most cannot be changed once data exists. Region is fixed when the project is created, so moving it is a migration rather than a setting.',
        ],
      },
      {
        heading: 'Gate 2 · The tool’s readiness list',
        body: [
          'The first brief that carries approved events is stopped while any readiness item is pending, and the acts a person must perform in the vendor console are handed back.',
          'Done is recorded in the project config, never in the contract, so performing the acts reopens no approval. That separation is the point: clicking something in a console should not cost you a re-approval.',
          'The failure arrives before the code, rather than after a week of events landed in the wrong project.',
        ],
      },
      {
        heading: 'The lifecycle behind every step',
        body: [
          'The analytics contract is not special. It carries the same four states as every Ground Truth artifact: **draft**, then **in-review** while the client validates, then **approved** by a person, and **needs-revalidation** when a source changes.',
          'Approved truth is never edited in place. A change flips the artifact rather than quietly rewriting it, so there is always a visible record that something needs a human again, and re-QA is scoped to the affected events only.',
        ],
      },
    ],
  },
  {
    id: 'example',
    title: 'Example',
    blurb: 'One real project that ran the whole procedure, start to verified event.',
    icon: 'flask',
    accent: 'turquoise',
    intro:
      'An internal delivery-metrics tool, and the one project that has run the whole procedure. Its contract is approved and every step on this site cites what it actually did. Names, identifiers and the project’s own decisions are left out: what is shown is the shape of the work.',
    sections: [
      {
        heading: 'What it produced',
        body: [
          '**Eight metrics, approved.** Each with its question, definition, chart shape, owner, confidence, and what to do if the number halves. A ninth was moved out of v1 because the feature it measures does not exist yet, rather than being left in and quietly unmeasurable.',
          '**Around forty capabilities swept.** Every one considered, most with a written reason for having no metric. Reasons like "it computes project KPIs, and its use is read through the status view" are what stop the plan from drifting into measuring everything.',
          '**Eight events, declared by five capabilities.** Every event declared by the capability that fires it, each line naming the exact scenario in the story it comes from.',
        ],
      },
      {
        heading: 'What it taught us',
        body: [
          '**Skipping the journeys leaves every metric unbindable.** Job B was never run, so no metric names a flow step. All eight metrics are approved, and all eight sit in backlog waiting for an event binding. A perfect plan nothing can attach to. The contract says so itself, in its own sufficiency check.',
          '**A filled row is not a decided row.** All six destination rows were answered, but the time zone basis was, in the contract’s own words, assumed by default rather than chosen. The gate checks that a row has a value; it cannot check that someone weighed it. The confidence field is where that honesty has to go, and here it did.',
          '**Tool knowledge found in QA landed in the project, not the plug.** That the service account lives outside the repo, that the id key differs per environment and rotating it makes everyone a new user, that a QA session without an email gets a random id on every event. All discovered one stop at a time and written into that project’s own QA recipe, when all of it is true for the next project on the same tool.',
          '**Declared is not instrumented.** Eight events declared by the capabilities, four actually being sent, all of them server-side. The client events the status-view metrics depend on are still waiting on their close.',
        ],
      },
    ],
  },
  {
    id: 'state',
    title: 'State',
    blurb: 'What is built, what is manual, what is open.',
    icon: 'chart',
    accent: 'pink',
    intro:
      'What is implemented and enforced in code, what is real but still done by hand, what is only designed, and what has no answer yet.',
    sections: [],
  },
]
