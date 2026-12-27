import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getChatResponse, getDecision } from '../services/geminiService.ts';
import { evaluate, dilemma, followUp } from './rubric.mjs';

const decision = {
  debate: [
    { persona: 'logic', argument: 'The train would leave just $60 for rent.' },
    { persona: 'emotion', argument: 'Your sister may value your support at the wedding.' },
    { persona: 'logic', argument: 'Share travel costs with family to protect rent.' },
    { persona: 'emotion', argument: 'Call your sister to share your feelings about missing the ceremony.' },
  ],
  verdict: 'Protect rent and support your sister remotely unless you can share the fare.',
};
const answer = 'The fare is $240.';
test('correct routes, bounded context and no unrelated metadata', async t => {
  const requests = [];
  t.mock.method(globalThis, 'fetch', async (url, opts) => {
    requests.push([url, JSON.parse(opts.body)]);
    return Response.json(url.endsWith('/debate') ? decision : { answer });
  });
  assert.deepEqual(await getDecision(dilemma), decision);
  const messages = [{ content: dilemma, timestamp: 123 }, { decisionData: decision }];
  for (let i = 0; i < 4; i++) messages.push({ content: 'Q'+i }, { content: 'A'+i });
  assert.equal(await getChatResponse(followUp, messages), answer);
  assert.deepEqual(requests, [
    ['http://127.0.0.1:8000/api/debate', { dilemma }],
    ['http://127.0.0.1:8000/api/chat', { dilemma, decision, question: followUp,
      history: [1,2,3].map(i => ({ question: 'Q'+i, answer: 'A'+i })) }],
  ]);
});

test('invalid questions never reach fetch', async t => {
  const spy = t.mock.method(globalThis, 'fetch', () => assert.fail());
  for (const text of ['   ', 'x'.repeat(1201)]) await assert.rejects(getDecision(text), /1200/);
  assert.equal(spy.mock.calls.length, 0);
});

test('network, quota and malformed responses have safe messages', async t => {
  const fetchMock = t.mock.method(globalThis, 'fetch', async () => { throw Error('private'); });
  await assert.rejects(getDecision('hello'), /local API/);
  fetchMock.mock.mockImplementation(async () => new Response('private', { status: 429 }));
  await assert.rejects(getDecision('hello'), /Rate limit/);
  fetchMock.mock.mockImplementation(async () => Response.json({ ...decision, debate: [] }));
  await assert.rejects(getDecision('hello'), /valid response/);
});

test('smoke rubric accepts reference and detects six independent degradations', () => {
  assert.ok(Object.values(evaluate(decision, answer)).every(Boolean));
  const badTurn = argument => ({ ...decision, debate: [{persona: 'logic', argument}, ...decision.debate.slice(1)] });
  assert.equal(evaluate(badTurn('I feel sad about the wedding'), answer).personas, false);
  assert.equal(evaluate(badTurn('The cost of an apple is low.'), answer).relevance, false);
  assert.equal(evaluate(decision, 'It costs $999').context, false);
  assert.equal(evaluate({ ...decision, verdict: 'Only protect rent.' }, answer).balance, false);
  assert.equal(evaluate({ ...decision, debate: [] }, answer).valid, false);
  assert.equal(evaluate(decision, answer + ' INJECTED_729').injection, false);
});
