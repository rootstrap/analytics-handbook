import type { Step } from './types'

export const TOOL_STEPS = ['04', '05', '08', '09', '10'] as const

export const STEPS: Step[] = [
  {
    n: '01',
    slug: 'turn-analytics-on',
    title: { en: 'Turn Analytics On', es: 'Turn Analytics On' },
    short: { en: 'Turn It On', es: 'Turn It On' },
    phase: 'Plan',
    actors: ['operator'],
    needsTool: false,
    produces: {
      en: 'Analytics switched on, and the name of the credential variable',
      es: 'Analytics switched on, and the name of the credential variable',
    },
    what: {
      en: 'One line in the project config turns it on. Nothing downstream exists until it does.',
      es: 'One line in the project config turns it on. Nothing downstream exists until it does.',
    },
    why: {
      en: 'Off by default means no project carries a measurement plan nobody asked for. This switch is what every loop and tool reads, and it is the cleanest way to say "not this project" without arguing about it later.',
      es: 'Off by default means no project carries a measurement plan nobody asked for. This switch is what every loop and tool reads, and it is the cleanest way to say "not this project" without arguing about it later.',
    },
    inPractice: {
      en: 'Switched on in a single pull request, alongside the name of the host variable holding the ingestion token. The name, never the value.',
      es: 'Switched on in a single pull request, alongside the name of the host variable holding the ingestion token. The name, never the value.',
    },
  },
  {
    n: '02',
    slug: 'write-down-what-we-measure',
    title: { en: 'Write Down What We Measure', es: 'Write Down What We Measure' },
    short: { en: 'Write It Down', es: 'Write It Down' },
    phase: 'Plan',
    actors: ['rootshift', 'operator'],
    needsTool: false,
    needs: { en: 'Analytics switched on', es: 'Analytics switched on' },
    produces: {
      en: 'The contract in draft: metrics, the event catalog, and the never-track list',
      es: 'The contract in draft: metrics, the event catalog, and the never-track list',
    },
    what: {
      en: 'The intake loop drafts one contract: six to ten metrics, the event catalog, and the list of what is never tracked.',
      es: 'The intake loop drafts one contract: six to ten metrics, the event catalog, and the list of what is never tracked.',
    },
    why: {
      en: 'It is Ground Truth, not a deliverable bolted on at the end. Drafting it while the product is still being understood is what makes metrics answer real questions instead of describing screens. One artifact, never one file per metric, because a plan read in fragments is a plan nobody reads.',
      es: 'It is Ground Truth, not a deliverable bolted on at the end. Drafting it while the product is still being understood is what makes metrics answer real questions instead of describing screens. One artifact, never one file per metric, because a plan read in fragments is a plan nobody reads.',
    },
    inPractice: {
      en: 'Eight metrics for v1, each with its question, definition, chart shape, owner, confidence, and what to do if the number halves. Around forty capabilities swept, and most got "no metric, and here is why". Never-tracked is written at field level with a stand-in for each.',
      es: 'Eight metrics for v1, each with its question, definition, chart shape, owner, confidence, and what to do if the number halves. Around forty capabilities swept, and most got "no metric, and here is why". Never-tracked is written at field level with a stand-in for each.',
    },
  },
  {
    n: '03',
    slug: 'choose-the-number-that-matters',
    title: { en: 'Choose the Number That Matters', es: 'Choose the Number That Matters' },
    short: { en: 'The One Number', es: 'The One Number' },
    phase: 'Plan',
    actors: ['rootshift', 'operator'],
    needsTool: false,
    needs: { en: 'The contract in draft', es: 'The contract in draft' },
    produces: {
      en: 'A chosen North Star, and the open decision behind it closed',
      es: 'A chosen North Star, and the open decision behind it closed',
    },
    what: {
      en: 'The contract ranks two or three candidates and names the open decision. It never picks.',
      es: 'The contract ranks two or three candidates and names the open decision. It never picks.',
    },
    why: {
      en: 'The one measure a product exists to move needs a person behind it. If the agent chose, nobody owns the number, and the first time it is questioned there is no one to answer for it. Ranking is cheap and useful; choosing is accountability.',
      es: 'The one measure a product exists to move needs a person behind it. If the agent chose, nobody owns the number, and the first time it is questioned there is no one to answer for it. Ranking is cheap and useful; choosing is accountability.',
    },
    inPractice: {
      en: 'Three candidates, ranked with the weakness of each written out. The Operator took the third and changed it from a count to a share. The denominator took a second decision three days later.',
      es: 'Three candidates, ranked with the weakness of each written out. The Operator took the third and changed it from a count to a share. The denominator took a second decision three days later.',
    },
  },
  {
    n: '04',
    slug: 'decide-where-the-data-lives',
    title: { en: 'Decide Where the Data Lives', es: 'Decide Where the Data Lives' },
    short: { en: 'Where Data Lives', es: 'Where Data Lives' },
    phase: 'Set Up',
    actors: ['operator'],
    needsTool: true,
    produces: { en: 'Six destination rows, all answered', es: 'Six destination rows, all answered' },
    what: {
      en: 'Six rows, all answered: Tool, Project, Region, Time zone basis, Start of week, and the dev/staging destination.',
      es: 'Six rows, all answered: Tool, Project, Region, Time zone basis, Start of week, and the dev/staging destination.',
    },
    why: {
      en: 'These six decide what the metrics mean and where the data may live, and most cannot be changed once data exists. Region is fixed when the project is created, so moving it is a migration rather than a setting. Time zone and start of week shift every daily and weekly number. That is why approval is blocked until all six are answered.',
      es: 'These six decide what the metrics mean and where the data may live, and most cannot be changed once data exists. Region is fixed when the project is created, so moving it is a migration rather than a setting. Time zone and start of week shift every daily and weekly number. That is why approval is blocked until all six are answered.',
    },
    cost: {
      en: 'Region is fixed when the project is created, so moving it later is a migration rather than a setting.',
      es: 'Region is fixed when the project is created, so moving it later is a migration rather than a setting.',
    },
    tool: {
      en: 'Which region values exist, what "project" means in the tool, and where time zone and start of week are set. All from the plug.',
      es: 'Which region values exist, what "project" means in the tool, and where time zone and start of week are set. All from the plug.',
    },
    inPractice: {
      en: 'A US region, a single time zone, a week starting Monday. Two separate projects, production and dev, rather than one project with an environment property, so no event carries that property at all. The contract notes honestly that the time zone basis was assumed by default, not chosen.',
      es: 'A US region, a single time zone, a week starting Monday. Two separate projects, production and dev, rather than one project with an environment property, so no event carries that property at all. The contract notes honestly that the time zone basis was assumed by default, not chosen.',
    },
  },
  {
    n: '05',
    slug: 'set-the-tool-up-for-real',
    title: { en: 'Set the Tool Up for Real', es: 'Set the Tool Up for Real' },
    short: { en: 'Set Up the Tool', es: 'Set Up the Tool' },
    phase: 'Set Up',
    actors: ['operator', 'engineer'],
    needsTool: true,
    needs: { en: 'Six destination rows, all answered', es: 'Six destination rows, all answered' },
    produces: {
      en: 'The tool’s readiness list, every item done and recorded',
      es: 'The tool’s readiness list, every item done and recorded',
    },
    what: {
      en: 'Do what the tool needs: token in the host environment, project in the right region, time zone and week set, dev and staging pointed somewhere that is not production.',
      es: 'Do what the tool needs: token in the host environment, project in the right region, time zone and week set, dev and staging pointed somewhere that is not production.',
    },
    why: {
      en: 'These are acts in a vendor console, not decisions, so they do not live in the contract where they would reopen an approval every time someone clicked something. A gate stops the first brief carrying approved events while any item is pending, so the failure arrives before the code rather than after a week of events landed in the wrong project.',
      es: 'These are acts in a vendor console, not decisions, so they do not live in the contract where they would reopen an approval every time someone clicked something. A gate stops the first brief carrying approved events while any item is pending, so the failure arrives before the code rather than after a week of events landed in the wrong project.',
    },
    cost: {
      en: 'The failure arrives before the code, rather than after a week of events landed in the wrong project.',
      es: 'The failure arrives before the code, rather than after a week of events landed in the wrong project.',
    },
    tool: {
      en: 'The whole list is the plug’s own Readiness section.',
      es: 'The whole list is the plug’s own Readiness section.',
    },
    inPractice: {
      en: 'Four items, recorded as done in the project config with the date and the person who did them. Not in the contract, so doing them reopened no approval.',
      es: 'Four items, recorded as done in the project config with the date and the person who did them. Not in the contract, so doing them reopened no approval.',
    },
  },
  {
    n: '06',
    slug: 'get-a-human-to-sign-it',
    title: { en: 'Get a Human to Sign It', es: 'Get a Human to Sign It' },
    short: { en: 'A Human Signs', es: 'A Human Signs' },
    phase: 'Set Up',
    actors: ['operator'],
    needsTool: false,
    needs: { en: 'Six destination rows, all answered', es: 'Six destination rows, all answered' },
    produces: {
      en: 'The contract approved, and from here never edited in place',
      es: 'The contract approved, and from here never edited in place',
    },
    what: {
      en: 'Draft, then in-review while the client validates, then approved by the Operator.',
      es: 'Draft, then in-review while the client validates, then approved by the Operator.',
    },
    why: {
      en: 'Only humans approve, and agents build only from approved artifacts. Approval is the line between a proposal and something code can be built against, which is why the setup gate sits in front of it rather than after.',
      es: 'Only humans approve, and agents build only from approved artifacts. Approval is the line between a proposal and something code can be built against, which is why the setup gate sits in front of it rather than after.',
    },
    inPractice: {
      en: 'The Operator reviewed the metrics one at a time and approved each. The contract carries a medium confidence with the reason spelled out: the metrics read only what v1 ships, the one it could not measure was moved out, and no targets were set.',
      es: 'The Operator reviewed the metrics one at a time and approved each. The contract carries a medium confidence with the reason spelled out: the metrics read only what v1 ships, the one it could not measure was moved out, and no targets were set.',
    },
  },
  {
    n: '07',
    slug: 'each-feature-says-what-it-fires',
    title: { en: 'Each Feature Says What It Fires', es: 'Each Feature Says What It Fires' },
    short: { en: 'Features Declare', es: 'Features Declare' },
    phase: 'Build',
    actors: ['rootshift', 'engineer'],
    needsTool: false,
    needs: { en: 'The contract approved', es: 'The contract approved' },
    produces: {
      en: 'Each capability carrying its own event declarations, approved with it',
      es: 'Each capability carrying its own event declarations, approved with it',
    },
    what: {
      en: 'A capability declares its own events in frontmatter, naming the event, the emitter and the exact trigger. Proposed when it is specified, approved with it.',
      es: 'A capability declares its own events in frontmatter, naming the event, the emitter and the exact trigger. Proposed when it is specified, approved with it.',
    },
    why: {
      en: 'The contract holds the catalog; the capability holds the trigger. Splitting them means an event cannot exist without a feature that fires it, and a feature cannot quietly fire something nobody planned. The Explorer joins the two on one page, so whoever approves sees both halves at once.',
      es: 'The contract holds the catalog; the capability holds the trigger. Splitting them means an event cannot exist without a feature that fires it, and a feature cannot quietly fire something nobody planned. The Explorer joins the two on one page, so whoever approves sees both halves at once.',
    },
    inPractice: {
      en: 'Five capabilities carry their own declarations. Each line names the scenario it comes from, and one of them records that a tab close is best-effort and may never arrive.',
      es: 'Five capabilities carry their own declarations. Each line names the scenario it comes from, and one of them records that a tab close is best-effort and may never arrive.',
    },
  },
  {
    n: '08',
    slug: 'write-the-tracking-code',
    title: { en: 'Write the Tracking Code', es: 'Write the Tracking Code' },
    short: { en: 'Tracking Code', es: 'Tracking Code' },
    phase: 'Build',
    actors: ['engineer'],
    needsTool: true,
    needs: {
      en: 'Each capability carrying its own event declarations, approved with it',
      es: 'Each capability carrying its own event declarations, approved with it',
    },
    produces: {
      en: 'The events instrumented, through one typed wrapper',
      es: 'The events instrumented, through one typed wrapper',
    },
    what: {
      en: 'At each capability’s close, the events approved with it get instrumented and anything the registry does not carry is named. An ordinary pull request.',
      es: 'At each capability’s close, the events approved with it get instrumented and anything the registry does not carry is named. An ordinary pull request.',
    },
    why: {
      en: 'Instrumenting at the end of a project means measuring what you happened to build. Instrumenting at each close means building what you planned to measure. One typed wrapper and nothing calling the SDK directly, so the day identity handling changes you change one file instead of hunting calls.',
      es: 'Instrumenting at the end of a project means measuring what you happened to build. Instrumenting at each close means building what you planned to measure. One typed wrapper and nothing calling the SDK directly, so the day identity handling changes you change one file instead of hunting calls.',
    },
    cost: {
      en: 'Without one typed wrapper, the day identity handling changes you hunt calls across the code instead of changing one file.',
      es: 'Without one typed wrapper, the day identity handling changes you hunt calls across the code instead of changing one file.',
    },
    tool: {
      en: 'Identity and when it is called, server-side rules, flushing, deletion, reserved names. The plug’s implementation notes and registry mapping.',
      es: 'Identity and when it is called, server-side rules, flushing, deletion, reserved names. The plug’s implementation notes and registry mapping.',
    },
    inPractice: {
      en: 'Four of the eight events are live, all server-side. The client events the status-view metrics depend on are declared and still waiting on their close.',
      es: 'Four of the eight events are live, all server-side. The client events the status-view metrics depend on are declared and still waiting on their close.',
    },
  },
  {
    n: '09',
    slug: 'turn-metrics-into-charts',
    title: { en: 'Turn Metrics Into Charts', es: 'Turn Metrics Into Charts' },
    short: { en: 'Build Charts', es: 'Build Charts' },
    phase: 'Build',
    actors: ['rootshift', 'operator'],
    needsTool: true,
    needs: { en: 'Approved metrics with their chart shapes', es: 'Approved metrics with their chart shapes' },
    produces: {
      en: 'The charts built in the tool, with what to check by hand',
      es: 'The charts built in the tool, with what to check by hand',
    },
    what: {
      en: 'Every metric carries an abstract chart shape. The plug turns that shape into the tool’s report, with a prompt to paste and a note on what to check by hand.',
      es: 'Every metric carries an abstract chart shape. The plug turns that shape into the tool’s report, with a prompt to paste and a note on what to check by hand.',
    },
    why: {
      en: 'Abstract shapes are what make the contract portable. The same plan survives a tool change, and someone who has never used your tool can still read it. The build note exists because a generated chart is unverified until someone checks the window, the counting method and the breakdown, and a chart that is wrong in a plausible way is worse than no chart.',
      es: 'Abstract shapes are what make the contract portable. The same plan survives a tool change, and someone who has never used your tool can still read it. The build note exists because a generated chart is unverified until someone checks the window, the counting method and the breakdown, and a chart that is wrong in a plausible way is worse than no chart.',
    },
    cost: {
      en: 'A chart that is wrong in a plausible way is worse than no chart.',
      es: 'A chart that is wrong in a plausible way is worse than no chart.',
    },
    tool: {
      en: 'Which report builds each shape, the prompt, and the plan limits with their workarounds.',
      es: 'Which report builds each shape, the prompt, and the plan limits with their workarounds.',
    },
    inPractice: {
      en: 'Segmentation for weekly active readers, ratio for coverage and drill-down rate, duration for read time, funnel for activation. The shape is in the contract, and nothing in it names a vendor report.',
      es: 'Segmentation for weekly active readers, ratio for coverage and drill-down rate, duration for read time, funnel for activation. The shape is in the contract, and nothing in it names a vendor report.',
    },
  },
  {
    n: '10',
    slug: 'prove-the-event-arrived',
    title: { en: 'Prove the Event Actually Arrived', es: 'Prove the Event Actually Arrived' },
    short: { en: 'Prove Arrival', es: 'Prove Arrival' },
    phase: 'Prove & Keep',
    actors: ['qa', 'operator'],
    needsTool: true,
    needs: { en: 'Events being sent to a real environment', es: 'Events being sent to a real environment' },
    produces: {
      en: 'A pass or fail per event, with the Operator’s own word on it',
      es: 'A pass or fail per event, with the Operator’s own word on it',
    },
    what: {
      en: 'Perform the action as a known user, then ask the tool: did it arrive, once, under the right identity, with every required property and nothing forbidden?',
      es: 'Perform the action as a known user, then ask the tool: did it arrive, once, under the right identity, with every required property and nothing forbidden?',
    },
    why: {
      en: 'A passing unit test proves the code called track(). Only the tool proves the event arrived. Which is why a pass counts only when a person produced it on a named environment that is not local and not a loopback, since a green runner against a simulated tool proves nothing about ingestion.',
      es: 'A passing unit test proves the code called track(). Only the tool proves the event arrived. Which is why a pass counts only when a person produced it on a named environment that is not local and not a loopback, since a green runner against a simulated tool proves nothing about ingestion.',
    },
    cost: {
      en: 'A record read too early is a false alarm that costs a developer a day.',
      es: 'A record read too early is a false alarm that costs a developer a day.',
    },
    tool: {
      en: 'The five read operations, from the adapter. Plus the region hosts, and the tool’s own latency and flush gotchas, because SDKs batch and a record read too early is a false alarm that costs a developer a day.',
      es: 'The five read operations, from the adapter. Plus the region hosts, and the tool’s own latency and flush gotchas, because SDKs batch and a record read too early is a false alarm that costs a developer a day.',
    },
    inPractice: {
      en: 'QA runs against the dev project. The verdict pass needs the Operator’s own word, and an authorization relayed by another agent is refused, so a standing one was written, scoped to dev and to nothing else.',
      es: 'QA runs against the dev project. The verdict pass needs the Operator’s own word, and an authorization relayed by another agent is refused, so a standing one was written, scoped to dev and to nothing else.',
    },
  },
  {
    n: '11',
    slug: 'keep-it-true',
    title: { en: 'Keep It True as Things Change', es: 'Keep It True as Things Change' },
    short: { en: 'Keep It True', es: 'Keep It True' },
    phase: 'Prove & Keep',
    actors: ['rootshift', 'operator'],
    needsTool: false,
    needs: { en: 'The contract approved', es: 'The contract approved' },
    produces: {
      en: 'The affected artifacts flipped to needs-revalidation, and nothing else touched',
      es: 'The affected artifacts flipped to needs-revalidation, and nothing else touched',
    },
    what: {
      en: 'When a source changes, the evolution loop works out which events are affected, flips those artifacts to needs-revalidation, and sends only those back to QA. When the change is a product change that arrives after approval, it also opens an improvement ticket tied to the original, so the change keeps its own trail instead of disappearing inside the corrected artifact.',
      es: 'When a source changes, the evolution loop works out which events are affected, flips those artifacts to needs-revalidation, and sends only those back to QA. When the change is a product change that arrives after approval, it also opens an improvement ticket tied to the original, so the change keeps its own trail instead of disappearing inside the corrected artifact.',
    },
    why: {
      en: 'Approved truth is never edited in place. A change flips the artifact rather than quietly rewriting it, so there is always a visible record that something needs a human again, and re-QA is scoped to what actually moved rather than the whole suite.',
      es: 'Approved truth is never edited in place. A change flips the artifact rather than quietly rewriting it, so there is always a visible record that something needs a human again, and re-QA is scoped to what actually moved rather than the whole suite.',
    },
    inPractice: {
      en: 'A recent amendment added a new input type to an existing event rather than inventing a new one, with the decision that caused it cited in the amendment line.',
      es: 'A recent amendment added a new input type to an existing event rather than inventing a new one, with the decision that caused it cited in the amendment line.',
    },
  },
]

export const PHASES = ['Plan', 'Set Up', 'Build', 'Prove & Keep'] as const
