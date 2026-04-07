// ============================================================
//  api.js — OpenRouter streaming API wrapper
// ============================================================

const OPENROUTER_API_KEY = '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';
const API_URL = 'https://openrouter.ai/api/v1/chat/completions';

/**
 * Available models displayed in the model switcher.
 * id      — OpenRouter model identifier
 * name    — Short display name
 * desc    — Subtitle shown in dropdown
 * free    — Whether the model is on the free tier
 */
export const MODELS = [
  {
    id: 'qwen/qwen3-235b-a22b:free',
    name: 'Qwen3 235B',
    desc: 'Most capable — Qwen3 flagship',
    free: true,
  },
  {
    id: 'qwen/qwen3.6-plus:free',
    name: 'Qwen3.6 Plus',
    desc: 'Balanced speed & quality',
    free: true,
  },
  {
    id: 'meta-llama/llama-3.3-70b-instruct:free',
    name: 'Llama 3.3 70B',
    desc: 'Meta open-source powerhouse',
    free: true,
  },
  {
    id: 'google/gemma-3-27b-it:free',
    name: 'Gemma 3 27B',
    desc: "Google's open model",
    free: true,
  },
  {
    id: 'deepseek/deepseek-r1:free',
    name: 'DeepSeek R1',
    desc: 'Advanced reasoning model',
    free: true,
  },
  {
    id: 'mistralai/mistral-7b-instruct:free',
    name: 'Mistral 7B',
    desc: 'Fast & efficient open model',
    free: true,
  },
];

export const DEFAULT_MODEL = MODELS[1]; // Qwen3.6 Plus

/**
 * Stream a chat completion from OpenRouter.
 *
 * @param {object[]} messages      — array of { role, content }
 * @param {string}   modelId       — model identifier
 * @param {AbortSignal} signal     — AbortController signal
 * @param {function} onToken       — called for each streamed token string
 * @param {function} onDone        — called when stream completes normally
 * @param {function} onError       — called on non-abort errors
 */
export async function streamChatCompletion({ messages, modelId, signal, onToken, onDone, onError }) {
  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      signal,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${OPENROUTER_API_KEY}`,
        'HTTP-Referer': 'https://chatgpt-clone.app',
        'X-Title': 'ChatGPT Clone',
      },
      body: JSON.stringify({
        model: modelId,
        messages,
        stream: true,
        max_tokens: 2048,
      }),
    });

    if (!res.ok) {
      const errBody = await res.text().catch(() => '');
      throw new Error(`HTTP ${res.status}: ${errBody}`);
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() ?? '';

      for (const line of lines) {
        if (!line.trim() || !line.startsWith('data:')) continue;
        const data = line.slice(5).trim();
        if (data === '[DONE]') continue;

        try {
          const json = JSON.parse(data);
          const delta = json.choices?.[0]?.delta?.content ?? '';
          if (delta) onToken(delta);
        } catch {
          // Malformed SSE chunk — skip
        }
      }
    }

    onDone();
  } catch (err) {
    if (err.name === 'AbortError') {
      onDone(); // User stopped — treat as normal completion
    } else {
      onError(err);
    }
  }
}
