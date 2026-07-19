import { generateObject } from "ai";

import { assertAIConfiguration, model } from "@/lib/ai";
import { buildAnalysisPrompt, ANALYSIS_SYSTEM_PROMPT } from "@/lib/prompt";
import { analysisSchema } from "@/lib/schema";
import type { Analysis } from "@/types/analysis";

export class ConversationAnalysisError extends Error {
  constructor(message: string, options?: ErrorOptions) {
    super(message, options);
    this.name = "ConversationAnalysisError";
  }
}

/**
 * Produces a Zod-validated communication analysis.
 * `generateObject` rejects invalid model output, so this function never returns
 * a partial or manually parsed object.
 */
export async function analyzeConversation(
  conversation: string,
): Promise<Analysis> {
  try {
    assertAIConfiguration();

    const { object } = await generateObject({
      model,
      schema: analysisSchema,
      schemaName: "conversation_analysis",
      schemaDescription:
        "An objective communication coaching analysis of a supplied conversation.",
      system: ANALYSIS_SYSTEM_PROMPT,
      prompt: buildAnalysisPrompt(conversation),
      temperature: 0.2,
      maxOutputTokens: 1200,
    });

    return object;
  } catch (error) {
    throw new ConversationAnalysisError(
      "Unable to analyze the conversation at this time.",
      { cause: error },
    );
  }
}
