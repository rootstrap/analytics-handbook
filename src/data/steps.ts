import type { Step } from './types'

export const TOOL_STEPS = ['04', '05', '08', '09', '10'] as const

export const STEPS: Step[] = [
  {
    n: '01', slug: 'turn-analytics-on', title: 'Turn Analytics On', short: 'Turn It On', phase: 'Plan',
    actors: ['operator'], needsTool: false,
    what: 'One line in the project config turns it on. Nothing downstream exists until it does.',
    why: 'Off by default means no project carries a measurement plan nobody asked for. This switch is what every loop and tool reads, and it is the cleanest way to say "not this project" without arguing about it later.',
    inPractice: 'Switched on in a single pull request, alongside the name of the host variable holding the ingestion token. The name, never the value.',
  },
  {
    n: '02', slug: 'write-down-what-we-measure', title: 'Write Down What We Measure', short: 'Write It Down', phase: 'Plan',
    actors: ['rootshift', 'operator'], needsTool: false,
    what: 'The intake loop drafts one contract: five or six metrics, the event catalog, and the list of what is never tracked.',
    why: 'It is Ground Truth, not a deliverable bolted on at the end. Drafting it while the product is still being understood is what makes metrics answer real questions instead of describing screens. One artifact, never one file per metric, because a plan read in fragments is a plan nobody reads.',
    inPractice: 'Eight metrics for v1, each with its question, definition, chart shape, owner, confidence, and what to do if the number halves. Around forty capabilities swept, and most got "no metric, and here is why". Never-tracked is written at field level with a stand-in for each.',
  },
  {
    n: '03', slug: 'choose-the-number-that-matters', title: 'Choose the Number That Matters', short: 'The One Number', phase: 'Plan',
    actors: ['rootshift', 'operator'], needsTool: false,
    what: 'The contract ranks two or three candidates and names the open decision. It never picks.',
    why: 'The one measure a product exists to move needs a person behind it. If the agent chose, nobody owns the number, and the first time it is questioned there is no one to answer for it. Ranking is cheap and useful; choosing is accountability.',
    inPractice: 'Three candidates, ranked with the weakness of each written out. The Operator took the third and changed it from a count to a share. The denominator took a second decision three days later.',
  },
  {
    n: '04', slug: 'decide-where-the-data-lives', title: 'Decide Where the Data Lives', short: 'Where Data Lives', phase: 'Set Up',
    actors: ['operator'], needsTool: true,
    what: 'Six rows, all answered: Tool, Project, Region, Time zone basis, Start of week, and the dev/staging destination.',
    why: 'These six decide what the metrics mean and where the data may live, and most cannot be changed once data exists. Region is fixed when the project is created, so moving it is a migration rather than a setting. Time zone and start of week shift every daily and weekly number. That is why approval is blocked until all six are answered.',
    cost: 'Region is fixed when the project is created, so moving it later is a migration rather than a setting.',
    tool: 'Which region values exist, what "project" means in the tool, and where time zone and start of week are set. All from the plug.',
    inPractice: 'A US region, a single time zone, a week starting Monday. Two separate projects, production and dev, rather than one project with an environment property, so no event carries that property at all. The contract notes honestly that the time zone basis was assumed by default, not chosen.',
  },
  {
    n: '05', slug: 'set-the-tool-up-for-real', title: 'Set the Tool Up for Real', short: 'Set Up the Tool', phase: 'Set Up',
    actors: ['operator', 'engineer'], needsTool: true,
    what: 'Do what the tool needs: token in the host environment, project in the right region, time zone and week set, dev and staging pointed somewhere that is not production.',
    why: 'These are acts in a vendor console, not decisions, so they do not live in the contract where they would reopen an approval every time someone clicked something. A gate stops the first brief carrying approved events while any item is pending, so the failure arrives before the code rather than after a week of events landed in the wrong project.',
    cost: 'The failure arrives before the code, rather than after a week of events landed in the wrong project.',
    tool: 'The whole list is the plug’s own Readiness section.',
    inPractice: 'Four items, recorded as done in the project config with the date and the person who did them. Not in the contract, so doing them reopened no approval.',
  },
  {
    n: '06', slug: 'get-a-human-to-sign-it', title: 'Get a Human to Sign It', short: 'A Human Signs', phase: 'Set Up',
    actors: ['operator'], needsTool: false,
    what: 'Draft, then in-review while the client validates, then approved by the Operator.',
    why: 'Only humans approve, and agents build only from approved artifacts. Approval is the line between a proposal and something code can be built against, which is why the setup gate sits in front of it rather than after.',
    inPractice: 'The Operator reviewed the metrics one at a time and approved each. The contract carries a medium confidence with the reason spelled out: the metrics read only what v1 ships, the one it could not measure was moved out, and no targets were set.',
  },
  {
    n: '07', slug: 'each-feature-says-what-it-fires', title: 'Each Feature Says What It Fires', short: 'Features Declare', phase: 'Build',
    actors: ['rootshift', 'engineer'], needsTool: false,
    what: 'A capability declares its own events in frontmatter, naming the event, the emitter and the exact trigger. Proposed when it is specified, approved with it.',
    why: 'The contract holds the catalog; the capability holds the trigger. Splitting them means an event cannot exist without a feature that fires it, and a feature cannot quietly fire something nobody planned. The Explorer joins the two on one page, so whoever approves sees both halves at once.',
    inPractice: 'Five capabilities carry their own declarations. Each line names the scenario it comes from, and one of them records that a tab close is best-effort and may never arrive.',
  },
  {
    n: '08', slug: 'write-the-tracking-code', title: 'Write the Tracking Code', short: 'Tracking Code', phase: 'Build',
    actors: ['engineer'], needsTool: true,
    what: 'At each capability’s close, the events approved with it get instrumented and anything the registry does not carry is named. An ordinary pull request.',
    why: 'Instrumenting at the end of a project means measuring what you happened to build. Instrumenting at each close means building what you planned to measure. One typed wrapper and nothing calling the SDK directly, so the day identity handling changes you change one file instead of hunting calls.',
    cost: 'Without one typed wrapper, the day identity handling changes you hunt calls across the code instead of changing one file.',
    tool: 'Identity and when it is called, server-side rules, flushing, deletion, reserved names. The plug’s implementation notes and registry mapping.',
    inPractice: 'Four of the eight events are live, all server-side. The client events the status-view metrics depend on are declared and still waiting on their close.',
  },
  {
    n: '09', slug: 'turn-metrics-into-charts', title: 'Turn Metrics Into Charts', short: 'Build Charts', phase: 'Build',
    actors: ['rootshift', 'operator'], needsTool: true,
    what: 'Every metric carries an abstract chart shape. The plug turns that shape into the tool’s report, with a prompt to paste and a note on what to check by hand.',
    why: 'Abstract shapes are what make the contract portable. The same plan survives a tool change, and someone who has never used your tool can still read it. The build note exists because a generated chart is unverified until someone checks the window, the counting method and the breakdown, and a chart that is wrong in a plausible way is worse than no chart.',
    cost: 'A chart that is wrong in a plausible way is worse than no chart.',
    tool: 'Which report builds each shape, the prompt, and the plan limits with their workarounds.',
    inPractice: 'Segmentation for weekly active readers, ratio for coverage and drill-down rate, duration for read time, funnel for activation. The shape is in the contract, and nothing in it names a vendor report.',
  },
  {
    n: '10', slug: 'prove-the-event-arrived', title: 'Prove the Event Actually Arrived', short: 'Prove Arrival', phase: 'Prove & Keep',
    actors: ['qa', 'operator'], needsTool: true,
    what: 'Perform the action as a known user, then ask the tool: did it arrive, once, under the right identity, with every required property and nothing forbidden?',
    why: 'A passing unit test proves the code called track(). Only the tool proves the event arrived. Which is why a pass counts only when a person produced it on a named environment that is not local and not a loopback, since a green runner against a simulated tool proves nothing about ingestion.',
    cost: 'A record read too early is a false alarm that costs a developer a day.',
    tool: 'The five read operations, from the adapter. Plus the region hosts, and the tool’s own latency and flush gotchas, because SDKs batch and a record read too early is a false alarm that costs a developer a day.',
    inPractice: 'QA runs against the dev project. The verdict pass needs the Operator’s own word, and an authorization relayed by another agent is refused, so a standing one was written, scoped to dev and to nothing else.',
  },
  {
    n: '11', slug: 'keep-it-true', title: 'Keep It True as Things Change', short: 'Keep It True', phase: 'Prove & Keep',
    actors: ['rootshift', 'operator'], needsTool: false,
    what: 'When a source changes, the evolution loop works out which events are affected, flips those artifacts to needs-revalidation, and sends only those back to QA. When the change is a product change that arrives after approval, it also opens an improvement ticket tied to the original, so the change keeps its own trail instead of disappearing inside the corrected artifact.',
    why: 'Approved truth is never edited in place. A change flips the artifact rather than quietly rewriting it, so there is always a visible record that something needs a human again, and re-QA is scoped to what actually moved rather than the whole suite.',
    inPractice: 'A recent amendment added a new input type to an existing event rather than inventing a new one, with the decision that caused it cited in the amendment line.',
  },
]

export const PHASES = ['Plan', 'Set Up', 'Build', 'Prove & Keep'] as const
