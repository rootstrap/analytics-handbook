import type { ToolRow, OpenItem, PathOption } from './types'

/** Coverage is read against TOOL_STEPS: 04, 05, 08, 09, 10. */
export const TOOLS: ToolRow[] = [
  {
    name: 'Mixpanel',
    coverage: ['yes', 'yes', 'yes', 'yes', 'yes'],
    note: 'Plug and adapter both written. The only tool taken end to end on a real project, and the examples throughout this handbook are that project.',
  },
  {
    name: 'Amplitude',
    coverage: ['yes', 'yes', 'partial', 'yes', 'no'],
    note: 'Plug written, no adapter. You can plan and instrument, but QA has no documented way to read verdicts back, so verification would be could-not-run every time. The plug also lacks its registry mapping, leaving the instrumentation step with no rule for how an event entry lands in the tool.',
  },
  {
    name: 'Anything else',
    coverage: ['no', 'no', 'no', 'no', 'no'],
    note: 'Six of the eleven steps already work. Write one plug and one adapter and the other five light up. Nothing in the method changes.',
  },
]

export const PLUG_CHECKLIST = [
  { unblocks: '09', title: 'Map the ten chart shapes onto the tool’s reports', body: 'For each shape: which report builds it, and a prompt ready to paste.' },
  { unblocks: '09', title: 'Write the plan limits, each with a workaround', body: 'What the tier cannot do and what you do instead. A limit with no workaround becomes an open decision in the middle of a project.' },
  { unblocks: '08', title: 'Write the implementation notes', body: 'One typed wrapper and nothing calling the SDK directly; automatic collection off; identity and when it is called; server-side events; flushing; deletion; governance. The decisions that are expensive to reverse once data exists.' },
  { unblocks: '05', title: 'Write the readiness list, which a gate reads', body: 'One line per item: an id, what is true once it is done, and the act a person performs.' },
  { unblocks: '08', title: 'Map the registry onto the tool', body: 'How each field of an event entry lands, covering name, trigger, emitter, properties and versioning, plus the tool’s reserved names. A property that collides with a built-in one fails quietly. This is the section Amplitude is missing.' },
  { unblocks: '10', title: 'Write the adapter: five read operations', body: 'findUser, events, eventProps, schema and propertyCoverage, each with a preferred path and a fallback, each marked exercised or mapped. Plus the region table, because a query against the wrong host is could-not-run and never "no events".' },
]

export const LAYERS = [
  { scope: 'written once, for everyone', title: 'The method', body: 'Principles, the jobs, the pattern banks, privacy rules, the shape of a contract. Abstract chart shapes. Never names a vendor.' },
  { scope: 'written once per tool', title: 'The plug, for planning and building', body: 'Chart shape to that tool’s report, plan limits and workarounds, implementation notes, the readiness list, how a registry field lands, dashboard order.' },
  { scope: 'written once per tool', title: 'The adapter, for verifying', body: 'The five read operations QA needs to ask the tool whether an event actually arrived.' },
  { scope: 'filled in per project', title: 'The binding', body: 'Which tool, which project id, which region, what identity the app passes, and the names of the credential variables. Never values.' },
]

export const OPEN_ITEMS: OpenItem[] = [
  { title: 'Events grouped by the surface they belong to', tone: 'purple', label: 'Agreed', body: 'Events are listed flat today. Grouping them by the surface they belong to, so that whoever reviews them sees the context rather than an alphabetical list, is agreed and not yet built.' },
  { title: 'No default environment for the event evaluation', tone: 'sky', label: 'Per project', body: 'Which environment the event evaluation runs against is decided per project. The worked example runs against a development environment. There is no default, and a project that assumes one is making a decision without noticing.' },
  { title: 'QA verification has no runner', tone: 'sky', label: 'By hand', body: 'The capability’s five operations are specified but not implemented. One engagement performed them by hand and partly through the tool’s web UI, which the documentation itself calls the slowest and most fragile part. Any team told that QA verifies the events should know it is manual today.' },
  { title: 'The analytics-health board is designed, not built', tone: 'purple', label: 'Designed', body: 'Property completeness per event, platform and version, plus plan drift, funnels, volume and a personal-data watch. Designed on the engagement and explicitly not built. It graduates when a project builds it and it catches something.' },
  { title: 'No path for products instrumented before this existed', tone: 'pink', label: 'Open', body: 'There is no defined sequence for mapping existing analytics onto this flow. Explicitly not prioritised, which is a fine answer as long as nobody assumes the path exists and improvises one.' },
  { title: 'Amplitude can be planned for, but not verified', tone: 'pink', label: 'Open', body: 'A plug without an adapter. Writing the five read operations is the only thing between a team on Amplitude and the complete procedure.' },
  { title: 'When is the contract created?', tone: 'pink', label: 'Open', body: 'The code is unambiguous: the intake loop drafts it, where the project config opts in. A recent session described it being created when the Explorer is opened. Either the behaviour changed, or that project enabled analytics after its Ground Truth already existed, which is a different entry point this handbook does not yet cover.' },
  { title: 'Events grouped by section, already true by capability?', tone: 'pink', label: 'Open', body: 'The registry is one flat catalog, but every event is declared by the capability that fires it, and the Explorer joins the two on the capability’s page. Grouping by product section would be a third cut on top of that, so it is worth asking whether the capability view already answers the ask.' },
]

export const PATHS: PathOption[] = [
  {
    id: 'starting', label: 'I am starting a project', sub: 'Nothing instrumented yet',
    steps: ['01', '02', '03', '04', '05', '06'], areas: ['method', 'gates', 'tooling'],
    guidance: 'The first six steps, in order: turn it on, let intake draft the contract, answer the questions only you can answer, and get a person to approve it. Steps 04 and 05 read your tool’s plug. The two gates are what will stop you, so read those before you start rather than at approval.',
  },
  {
    id: 'building', label: 'I am building a feature', sub: 'The contract is approved',
    steps: ['07', '08'], areas: ['tooling', 'example', 'gates'],
    guidance: 'Your capability declares what it fires, in its own frontmatter, approved along with it. The tracking code lands at that capability’s close, not at the end of the project. The part of your tool you need is the plug’s implementation notes. While any readiness item is still pending, the gate stops the first brief carrying approved events.',
  },
  {
    id: 'verifying', label: 'I am verifying events', sub: 'Code has shipped',
    steps: ['10'], areas: ['tooling', 'gates', 'state'],
    guidance: 'The adapter gives you five read operations against the tool. A pass counts only when a person produced it on a named environment that is not local, and the second pass of the run needs the Operator’s own word. That environment is the dev/staging destination the first gate makes someone decide. Today nothing runs the five operations for you: they are done by hand, and State says so.',
  },
  {
    id: 'adding-tool', label: 'I am adding a tool', sub: 'Not Mixpanel',
    steps: ['04', '05', '08', '09', '10'], areas: ['tooling', 'gates'],
    guidance: 'The method is untouched. Write one plug and one adapter, and the five tool-dependent steps light up. The checklist is in Tooling. The readiness list you write is the one the second gate reads.',
  },
  {
    id: 'understanding', label: 'I just want to understand it', sub: 'Start with the Method',
    steps: [], areas: ['method'],
    guidance: 'Read the Method, then the Procedure end to end. Twenty minutes, and you will be able to explain the system to someone else.',
  },
]
