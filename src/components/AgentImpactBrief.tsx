import { Bot } from 'lucide-react';
import { AGENT_SOURCES } from '../data/agentImpact';

export default function AgentImpactBrief() {
  return <details className="agent-brief">
    <summary><Bot size={17} /> AI agents, skills &amp; slash commands <span>Explore impact</span></summary>
    <div className="agent-brief-body">
      <p>Agents use tools across steps. Skills provide reusable instructions and resources. Claude Code slash commands invoke configured actions such as repository checks.</p>
      <div className="crop-detail-grid">
        <div><h4>Software &amp; GCCs</h4><p>Backend scaffolding, tests and documentation can accelerate. Review, security and system design become more important.</p></div>
        <div><h4>BPO &amp; finance</h4><p>Routine replies and document preparation can shift toward automation. Escalation and regulated sign-off remain human-led.</p></div>
        <div><h4>Physical industries</h4><p>Planning and records can improve while field work and care remain on site. Costs and connectivity constrain adoption.</p></div>
      </div>
      <p>These are qualitative scenarios. Adoption varies across Indian employers and does not establish job losses or change the map’s scores.</p>
      <div className="agent-sources">{AGENT_SOURCES.map(s => <a key={s.url} href={s.url} target="_blank" rel="noreferrer">{s.title} ↗</a>)}</div>
    </div>
  </details>;
}
