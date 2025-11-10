// lib/ai.ts
/**
 * callAI(prompt) - placeholder wrapper for calling OpenAI or another LLM.
 * Replace with your preferred API and add secure key handling (do NOT store keys in client code for production).
 */
export async function callAI(prompt: string): Promise<string> {
  // For demo: simple canned responses. Replace this with fetch/axios to your backend that proxies calls to OpenAI.
  if (prompt.toLowerCase().includes("save") || prompt.toLowerCase().includes("goal")) {
    return `Nice! I can help you save for that. Want me to automate small transfers toward "${prompt}"?`;
  }
  // fallback
  return `I hear you: "${prompt}". Tell me more or ask me to create a savings plan.`;
}
