import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'vite';

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
const { AGRICULTURE_GROUPS, findCropProfiles } = await server.ssrLoadModule('/src/data/agricultureProfiles.ts');
const { getAgricultureOverview } = await server.ssrLoadModule('/src/data/agricultureRoles.ts');
const { INDIA_OCCUPATIONS } = await server.ssrLoadModule('/src/data/indiaOccupations.ts');
const { runChatbotQuery } = await server.ssrLoadModule('/src/chatbot/graph.ts');
const { streamChatbotQuery } = await server.ssrLoadModule('/src/chatbot/stream.ts');
const { getAgentImpact, isAgentQuestion } = await server.ssrLoadModule('/src/data/agentImpact.ts');
after(async () => { await server.close(); });

test('agent impact covers sectors and backend workflows', async () => {
  assert.ok(INDIA_OCCUPATIONS.every(o => getAgentImpact(o).workflow && getAgentImpact(o).effect));
  assert.equal(isAgentQuestion('Claude slash commands ka backend impact'), true);
  const backend = INDIA_OCCUPATIONS.find(o => /backend architect/i.test(o.title));
  assert.match(getAgentImpact(backend).workflow, /API/);
  const answer = await runChatbotQuery('How do agents affect the Staff Backend Architect?');
  assert.match(answer.draftAnswer, /Agent workflow impact/);
});

test('crop profiles belong to tracked parents without changing workforce totals', () => {
  assert.equal(INDIA_OCCUPATIONS.length, 180);
  assert.ok(Math.abs(INDIA_OCCUPATIONS.reduce((sum, o) => sum + o.workforceCrore, 0) - 64.33) < 0.001);
  const work = new Set();
  for (const group of AGRICULTURE_GROUPS) {
    assert.ok(INDIA_OCCUPATIONS.some(o => o.id === group.parentId && o.divisionId === 6));
    for (const crop of group.crops) {
      assert.ok(crop.work && crop.digital && crop.constraints && crop.skills);
      assert.ok(!work.has(crop.work));
      work.add(crop.work);
    }
  }
  const agriculture = INDIA_OCCUPATIONS.filter(o => o.divisionId === 6);
  assert.ok(agriculture.every(o => getAgricultureOverview(o.id)));
});

test('crop search resolves English, Hindi and regional aliases', () => {
  for (const [query, id] of [['carrot', 'carrot'], ['गाजर', 'carrot'], ['gehun', 'wheat'], ['कपास', 'cotton'], ['rice', 'rice']]) {
    assert.equal(findCropProfiles(query)[0]?.profile.id, id);
  }
  assert.deepEqual(findCropProfiles('rice and wheat').map(m => m.profile.id), ['rice', 'wheat']);
  assert.equal(findCropProfiles('software developer').length, 0);
});

test('chat returns crop-specific context and streams the in-depth action', async () => {
  const answer = await runChatbotQuery('Tell me about carrot farming');
  assert.equal(answer.cropDetails[0].cropId, 'carrot');
  assert.match(answer.draftAnswer, /loose soil/);
  assert.match(answer.draftAnswer, /in-depth/);
  const events = [];
  for await (const event of streamChatbotQuery('Tell me about carrot farming', undefined, 0)) events.push(event);
  assert.deepEqual(events[0].metadata.cropDetails, answer.cropDetails);
  assert.equal(events.at(-1).type, 'done');
});
