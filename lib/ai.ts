import { createOpenRouter } from "@openrouter/ai-sdk-provider";

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;
const DEFAULT_MODEL = "openai/gpt-4.1-mini";

export const openrouter = createOpenRouter({
  apiKey: OPENROUTER_API_KEY,
});

/** Shared model instance for server-side AI operations. */
export const model = openrouter.chat(DEFAULT_MODEL);

export class AIConfigurationError extends Error {
  constructor() {
    super("OPENROUTER_API_KEY is not configured.");
    this.name = "AIConfigurationError";
  }
}

export function assertAIConfiguration(): void {
  if (!OPENROUTER_API_KEY) {
    throw new AIConfigurationError();
  }
}
