import type { ToolRow, OpenItem, PathOption } from './types'

/** Coverage is read against TOOL_STEPS: 04, 05, 08, 09, 10. */
export const TOOLS: ToolRow[] = [
  {
    name: { en: 'Mixpanel', es: 'Mixpanel' },
    coverage: ['yes', 'yes', 'yes', 'yes', 'yes'],
    note: {
      en: 'Plug and adapter both written. The only tool taken end to end on a real project, and the examples throughout this handbook are that project.',
      es: 'Plug and adapter both written. The only tool taken end to end on a real project, and the examples throughout this handbook are that project.',
    },
  },
  {
    name: { en: 'Amplitude', es: 'Amplitude' },
    coverage: ['yes', 'yes', 'partial', 'yes', 'no'],
    note: {
      en: 'Plug written, no adapter. You can plan and instrument, but QA has no documented way to read verdicts back, so verification would be could-not-run every time. The plug also lacks its registry mapping, leaving the instrumentation step with no rule for how an event entry lands in the tool.',
      es: 'Plug written, no adapter. You can plan and instrument, but QA has no documented way to read verdicts back, so verification would be could-not-run every time. The plug also lacks its registry mapping, leaving the instrumentation step with no rule for how an event entry lands in the tool.',
    },
  },
  {
    name: { en: 'Anything else', es: 'Anything else' },
    coverage: ['no', 'no', 'no', 'no', 'no'],
    note: {
      en: 'The steps that do not depend on the tool already work. Write one plug and one adapter and the rest light up. Nothing in the method changes.',
      es: 'The steps that do not depend on the tool already work. Write one plug and one adapter and the rest light up. Nothing in the method changes.',
    },
  },
]

export const PLUG_CHECKLIST = [
  {
    unblocks: '09',
    title: {
      en: 'Map the ten chart shapes onto the tool’s reports',
      es: 'Map the ten chart shapes onto the tool’s reports',
    },
    body: {
      en: 'For each shape: which report builds it, and a prompt ready to paste.',
      es: 'For each shape: which report builds it, and a prompt ready to paste.',
    },
  },
  {
    unblocks: '09',
    title: {
      en: 'Write the plan limits, each with a workaround',
      es: 'Write the plan limits, each with a workaround',
    },
    body: {
      en: 'What the tier cannot do and what you do instead. A limit with no workaround becomes an open decision in the middle of a project.',
      es: 'What the tier cannot do and what you do instead. A limit with no workaround becomes an open decision in the middle of a project.',
    },
  },
  {
    unblocks: '08',
    title: { en: 'Write the implementation notes', es: 'Write the implementation notes' },
    body: {
      en: 'One typed wrapper and nothing calling the SDK directly; automatic collection off; identity and when it is called; server-side events; flushing; deletion; governance. The decisions that are expensive to reverse once data exists.',
      es: 'One typed wrapper and nothing calling the SDK directly; automatic collection off; identity and when it is called; server-side events; flushing; deletion; governance. The decisions that are expensive to reverse once data exists.',
    },
  },
  {
    unblocks: '05',
    title: {
      en: 'Write the readiness list, which a gate reads',
      es: 'Write the readiness list, which a gate reads',
    },
    body: {
      en: 'One line per item: an id, what is true once it is done, and the act a person performs.',
      es: 'One line per item: an id, what is true once it is done, and the act a person performs.',
    },
  },
  {
    unblocks: '08',
    title: { en: 'Map the registry onto the tool', es: 'Map the registry onto the tool' },
    body: {
      en: 'How each field of an event entry lands, covering name, trigger, emitter, properties and versioning, plus the tool’s reserved names. A property that collides with a built-in one fails quietly. This is the section Amplitude is missing.',
      es: 'How each field of an event entry lands, covering name, trigger, emitter, properties and versioning, plus the tool’s reserved names. A property that collides with a built-in one fails quietly. This is the section Amplitude is missing.',
    },
  },
  {
    unblocks: '10',
    title: { en: 'Write the adapter: five read operations', es: 'Write the adapter: five read operations' },
    body: {
      en: 'findUser, events, eventProps, schema and propertyCoverage, each with a preferred path and a fallback, each marked exercised or mapped. Plus the region table, because a query against the wrong host is could-not-run and never "no events".',
      es: 'findUser, events, eventProps, schema and propertyCoverage, each with a preferred path and a fallback, each marked exercised or mapped. Plus the region table, because a query against the wrong host is could-not-run and never "no events".',
    },
  },
]

export const LAYERS = [
  {
    scope: { en: 'written once, for everyone', es: 'written once, for everyone' },
    title: { en: 'The method', es: 'The method' },
    body: {
      en: 'Principles, the jobs, the pattern banks, privacy rules, the shape of a contract. Abstract chart shapes. Never names a vendor.',
      es: 'Principles, the jobs, the pattern banks, privacy rules, the shape of a contract. Abstract chart shapes. Never names a vendor.',
    },
  },
  {
    scope: { en: 'written once per tool', es: 'written once per tool' },
    title: { en: 'The plug, for planning and building', es: 'The plug, for planning and building' },
    body: {
      en: 'Chart shape to that tool’s report, plan limits and workarounds, implementation notes, the readiness list, how a registry field lands, dashboard order.',
      es: 'Chart shape to that tool’s report, plan limits and workarounds, implementation notes, the readiness list, how a registry field lands, dashboard order.',
    },
  },
  {
    scope: { en: 'written once per tool', es: 'written once per tool' },
    title: { en: 'The adapter, for verifying', es: 'The adapter, for verifying' },
    body: {
      en: 'The five read operations QA needs to ask the tool whether an event actually arrived.',
      es: 'The five read operations QA needs to ask the tool whether an event actually arrived.',
    },
  },
  {
    scope: { en: 'filled in per project', es: 'filled in per project' },
    title: { en: 'The binding', es: 'The binding' },
    body: {
      en: 'Which tool, which project id, which region, what identity the app passes, and the names of the credential variables. Never values.',
      es: 'Which tool, which project id, which region, what identity the app passes, and the names of the credential variables. Never values.',
    },
  },
]

export const OPEN_ITEMS: OpenItem[] = [
  {
    title: {
      en: 'Events grouped by the surface they belong to',
      es: 'Events grouped by the surface they belong to',
    },
    tone: 'purple',
    label: { en: 'Agreed', es: 'Agreed' },
    body: {
      en: 'Events are listed flat today. Grouping them by the surface they belong to, so that whoever reviews them sees the context rather than an alphabetical list, is agreed and not yet built.',
      es: 'Events are listed flat today. Grouping them by the surface they belong to, so that whoever reviews them sees the context rather than an alphabetical list, is agreed and not yet built.',
    },
  },
  {
    title: {
      en: 'No default environment for the event evaluation',
      es: 'No default environment for the event evaluation',
    },
    tone: 'sky',
    label: { en: 'Per project', es: 'Per project' },
    body: {
      en: 'Which environment the event evaluation runs against is decided per project. The worked example runs against a development environment. There is no default, and a project that assumes one is making a decision without noticing.',
      es: 'Which environment the event evaluation runs against is decided per project. The worked example runs against a development environment. There is no default, and a project that assumes one is making a decision without noticing.',
    },
  },
  {
    title: { en: 'QA verification has no runner', es: 'QA verification has no runner' },
    tone: 'sky',
    label: { en: 'By hand', es: 'By hand' },
    body: {
      en: 'The capability’s five operations are specified but not implemented. One engagement performed them by hand and partly through the tool’s web UI, which the documentation itself calls the slowest and most fragile part. Any team told that QA verifies the events should know it is manual today.',
      es: 'The capability’s five operations are specified but not implemented. One engagement performed them by hand and partly through the tool’s web UI, which the documentation itself calls the slowest and most fragile part. Any team told that QA verifies the events should know it is manual today.',
    },
  },
  {
    title: {
      en: 'The analytics-health board is designed, not built',
      es: 'The analytics-health board is designed, not built',
    },
    tone: 'purple',
    label: { en: 'Designed', es: 'Designed' },
    body: {
      en: 'Property completeness per event, platform and version, plus plan drift, funnels, volume and a personal-data watch. Designed on the engagement and explicitly not built. It graduates when a project builds it and it catches something.',
      es: 'Property completeness per event, platform and version, plus plan drift, funnels, volume and a personal-data watch. Designed on the engagement and explicitly not built. It graduates when a project builds it and it catches something.',
    },
  },
  {
    title: {
      en: 'No path for products instrumented before this existed',
      es: 'No path for products instrumented before this existed',
    },
    tone: 'pink',
    label: { en: 'Open', es: 'Open' },
    body: {
      en: 'There is no defined sequence for mapping existing analytics onto this flow. Explicitly not prioritised, which is a fine answer as long as nobody assumes the path exists and improvises one.',
      es: 'There is no defined sequence for mapping existing analytics onto this flow. Explicitly not prioritised, which is a fine answer as long as nobody assumes the path exists and improvises one.',
    },
  },
  {
    title: {
      en: 'Amplitude can be planned for, but not verified',
      es: 'Amplitude can be planned for, but not verified',
    },
    tone: 'pink',
    label: { en: 'Open', es: 'Open' },
    body: {
      en: 'A plug without an adapter. Writing the five read operations is the only thing between a team on Amplitude and the complete procedure.',
      es: 'A plug without an adapter. Writing the five read operations is the only thing between a team on Amplitude and the complete procedure.',
    },
  },
  {
    title: { en: 'When is the contract created?', es: 'When is the contract created?' },
    tone: 'pink',
    label: { en: 'Open', es: 'Open' },
    body: {
      en: 'The code is unambiguous: the intake loop drafts it, where the project config opts in. A recent session described it being created when the Explorer is opened. Either the behaviour changed, or that project enabled analytics after its Ground Truth already existed, which is a different entry point this handbook does not yet cover.',
      es: 'The code is unambiguous: the intake loop drafts it, where the project config opts in. A recent session described it being created when the Explorer is opened. Either the behaviour changed, or that project enabled analytics after its Ground Truth already existed, which is a different entry point this handbook does not yet cover.',
    },
  },
]

export const PATHS: PathOption[] = [
  {
    id: 'starting',
    label: { en: 'I am starting a project', es: 'I am starting a project' },
    sub: { en: 'Nothing instrumented yet', es: 'Nothing instrumented yet' },
    steps: ['01', '02', '03', '04', '05', '06'],
    areas: ['method', 'gates', 'tooling'],
    guidance: {
      en: 'The first six steps, in order: turn it on, let intake draft the contract, answer the questions only you can answer, and get a person to approve it. Steps 04 and 05 read your tool’s plug. The two gates are what will stop you, so read those before you start rather than at approval.',
      es: 'The first six steps, in order: turn it on, let intake draft the contract, answer the questions only you can answer, and get a person to approve it. Steps 04 and 05 read your tool’s plug. The two gates are what will stop you, so read those before you start rather than at approval.',
    },
  },
  {
    id: 'building',
    label: { en: 'I am building a feature', es: 'I am building a feature' },
    sub: { en: 'The contract is approved', es: 'The contract is approved' },
    steps: ['07', '08'],
    areas: ['tooling', 'example', 'gates'],
    guidance: {
      en: 'Your capability declares what it fires, in its own frontmatter, approved along with it. The tracking code lands at that capability’s close, not at the end of the project. The part of your tool you need is the plug’s implementation notes. While any readiness item is still pending, the gate stops the first brief carrying approved events.',
      es: 'Your capability declares what it fires, in its own frontmatter, approved along with it. The tracking code lands at that capability’s close, not at the end of the project. The part of your tool you need is the plug’s implementation notes. While any readiness item is still pending, the gate stops the first brief carrying approved events.',
    },
  },
  {
    id: 'verifying',
    label: { en: 'I am verifying events', es: 'I am verifying events' },
    sub: { en: 'Code has shipped', es: 'Code has shipped' },
    steps: ['10'],
    areas: ['tooling', 'gates', 'state'],
    guidance: {
      en: 'The adapter gives you five read operations against the tool. A pass counts only when a person produced it on a named environment that is not local, and the second pass of the run needs the Operator’s own word. That environment is the dev/staging destination the first gate makes someone decide. Today nothing runs the five operations for you: they are done by hand, and State says so.',
      es: 'The adapter gives you five read operations against the tool. A pass counts only when a person produced it on a named environment that is not local, and the second pass of the run needs the Operator’s own word. That environment is the dev/staging destination the first gate makes someone decide. Today nothing runs the five operations for you: they are done by hand, and State says so.',
    },
  },
  {
    id: 'adding-tool',
    label: { en: 'I am adding a tool', es: 'I am adding a tool' },
    sub: { en: 'Not Mixpanel', es: 'Not Mixpanel' },
    steps: ['04', '05', '08', '09', '10'],
    areas: ['tooling', 'gates'],
    guidance: {
      en: 'The method is untouched. Write one plug and one adapter, and the five tool-dependent steps light up. The checklist is in Tooling. The readiness list you write is the one the second gate reads.',
      es: 'The method is untouched. Write one plug and one adapter, and the five tool-dependent steps light up. The checklist is in Tooling. The readiness list you write is the one the second gate reads.',
    },
  },
  {
    id: 'understanding',
    label: { en: 'I just want to understand it', es: 'I just want to understand it' },
    sub: { en: 'Start with the Method', es: 'Start with the Method' },
    steps: [],
    areas: ['method'],
    guidance: {
      en: 'Read the Method, then the Procedure end to end. Twenty minutes, and you will be able to explain the system to someone else.',
      es: 'Read the Method, then the Procedure end to end. Twenty minutes, and you will be able to explain the system to someone else.',
    },
  },
]
