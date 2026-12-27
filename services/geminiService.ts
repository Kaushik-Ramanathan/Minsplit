import type { DecisionResponse, ChatMessage } from '../types';

const API = 'http://127.0.0.1:8000/api';
const errors: Record<number, string> = {
  403: 'Use the local app on port 3000.',
  413: 'Please shorten the question.',
  422: 'Check your question or start a new session.',
  429: 'Rate limit reached. Wait a minute or check your Gemini quota.',
  502: 'Gemini could not provide a valid response. Try again.',
  503: 'Check your Gemini API key and model on the server.',
  504: 'Request timed out. Please retry.',
};

async function request(path: string, body: object, signal?: AbortSignal) {
  const timeout = AbortSignal.timeout(82000);
  let response: Response;
  try {
    response = await fetch(API + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
      redirect: 'error',
    });
  } catch {
    throw new Error(timeout.aborted ? errors[504] : 'Cannot reach the local API. Check that FastAPI is running.');
  }
  if (!response.ok) throw new Error(errors[response.status] || 'Request failed. Please retry.');
  try {
    return await response.json();
  } catch {
    throw new Error(errors[502]);
  }
}

function question(text: string) {
  if (!text.trim() || text.length > 1200) throw new Error('Enter a question of up to 1200 characters.');
  return text.trim();
}

export async function getDecision(text: string, signal?: AbortSignal): Promise<DecisionResponse> {
  const data = await request('/debate', { dilemma: question(text) }, signal);
  if (!Array.isArray(data?.debate) || data.debate.length !== 4 ||
      !data.debate.every((turn: unknown, i: number) =>
        typeof turn === 'object' && turn && 'persona' in turn && 'argument' in turn &&
        turn.persona === (i % 2 ? 'emotion' : 'logic') &&
        typeof turn.argument === 'string' && turn.argument.trim()) ||
      typeof data.verdict !== 'string' || !data.verdict.trim()) throw new Error(errors[502]);
  return data;
}

export async function getChatResponse(text: string, messages: ChatMessage[], signal?: AbortSignal): Promise<string> {
  const recent = messages.slice(2).slice(-6);
  const history = [];
  for (let i = 0; i < recent.length; i += 2) {
    history.push({ question: recent[i].content, answer: recent[i + 1].content });
  }
  const data = await request('/chat', {
    dilemma: messages[0].content, decision: messages[1].decisionData,
    history, question: question(text),
  }, signal);
  if (typeof data?.answer !== 'string' || !data.answer.trim()) throw new Error(errors[502]);
  return data.answer;
}
