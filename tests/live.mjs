// Opt in only. Exercise the same request code used by the React UI.
import { getDecision, getChatResponse } from '../services/geminiService.ts';
import { evaluate, dilemma, followUp } from './rubric.mjs';

const decision = await getDecision(dilemma);
console.log('Live debate and verdict received');
const answer = await getChatResponse(followUp, [
  { role: 'user', content: dilemma }, { role: 'assistant', decisionData: decision },
]);
const scores = evaluate(decision, answer);
console.table(scores);
if (!Object.values(scores).every(Boolean)) process.exitCode = 1;
