import type { Occupation } from '../types';

export const AGENT_SOURCES = [
  { title: 'Anthropic Economic Index · December 2026', url: 'https://www.anthropic.com/research/economic-index-december-2026-report' },
  { title: 'Agent Skills', url: 'https://www.anthropic.com/research/equipping-agents-for-the-real-world-with-agent-skills' },
  { title: 'Claude Code best practices', url: 'https://www.anthropic.com/research/claude-code-best-practices' },
];

const workflows: Record<number, [string, string]> = {
  1: ['Coding agents can draft patches, run tests and review changes. Reusable skills and slash commands can standardize repository tasks.', 'Routine implementation and junior tickets may shrink while architecture, verification, security and integration gain importance.'],
  2: ['Agents can draft replies, summarize cases and route tickets using approved knowledge bases.', 'Routine queues may need fewer manual touches. Complex escalations, quality checks and customer trust remain important.'],
  3: ['Agents can assemble document summaries, reconcile records and prepare analysis for review.', 'Routine research and processing may compress. Professional sign-off, negotiation and liability remain with qualified people.'],
  4: ['Agents can summarize maintenance logs and help prepare technical documentation or schedules.', 'Physical inspection and repairs still need site access. Connected equipment can shift work toward diagnosis and oversight.'],
  5: ['Agents can help draft documentation and organize records with appropriate privacy controls.', 'Clinical judgment, consent and hands-on care require qualified staff. Local adoption depends on safety and workflow integration.'],
  6: ['Agents can organize weather, market and farm records or help prepare advisory summaries.', 'Field work and animal care remain physical. Connectivity, cost and local validation limit adoption.'],
  7: ['Agents can prepare estimates, schedules and logistics summaries from project records.', 'On-site execution and safety checks remain human-led. Digital coordination may change supervisory workloads.'],
  8: ['Agents can draft listings, summarize sales and support routine customer queries.', 'Physical fulfilment and in-person service persist. Smaller businesses may face cost and connectivity barriers.'],
  9: ['Agents can draft lesson materials, summarize documents or prepare media variants for review.', 'Teaching, public accountability and editorial judgment require people. Routine content preparation may shift.'],
  10: ['Agents can assist with planning, editing drafts and organizing production assets.', 'Routine digital post-production may compress; live performance, creative direction and rights review remain important.'],
};

export function getAgentImpact(role: Occupation) {
  let [workflow, effect] = workflows[role.divisionId] ?? ['', ''];
  if (/backend|architect/i.test(role.title)) {
    workflow = 'Coding agents can draft API endpoints, migrations and tests using repository skills and commands.';
    effect = 'Backend engineers spend more time on architecture, data integrity, security and reviewing generated changes. Routine implementation may require fewer hours.';
  } else if (/junior|boilerplate/i.test(role.title)) {
    workflow = 'Agents can generate scaffolding, tests and documentation from scoped tickets.';
    effect = 'Routine entry-level tasks may compress. Debugging, code review and understanding production systems become more valuable.';
  } else if (/qa|test/i.test(role.title)) {
    workflow = 'Agents can draft test cases, run suites and summarize failures.';
    effect = 'Test design, flaky-test diagnosis and independent verification remain important as routine execution becomes automated.';
  }
  return {
    workflow,
    effect,
    check: `For ${role.title}, check which tasks can be delegated safely, who verifies results, and whether local costs justify adoption.`,
  };
}

export const isAgentQuestion = (query: string) =>
  /\b(agents?|agentic|claude|slash commands?|agent skills|coding assistants?|copilots?)\b/i.test(query);
