import { z } from "zod";

const speakerSchema = z.string().trim().min(1).describe("The speaker label used in the conversation.");
const messageIndexSchema = z.number().int().min(0).describe("Zero-based index of the relevant message.");

export const turningPointSchema = z.object({
  messageIndex: messageIndexSchema,
  speaker: speakerSchema,
  message: z.string().trim().min(1),
  explanation: z.string().trim().min(1),
}).strict();

export const rootCauseSchema = z.object({
  title: z.string().trim().min(1),
  description: z.string().trim().min(1),
}).strict();

export const emotionTimelineItemSchema = z.object({
  messageIndex: messageIndexSchema,
  speaker: speakerSchema,
  emotion: z.string().trim().min(1),
  confidence: z.number().min(0).max(1),
}).strict();

export const alternativeReplySchema = z.object({
  originalMessage: z.string().trim().min(1),
  improvedMessage: z.string().trim().min(1),
  reason: z.string().trim().min(1),
}).strict();

/** The complete, validated output returned by the conversation coach. */
export const analysisSchema = z.object({
  summary: z.string().trim().min(1).describe("A short, objective paragraph summarizing the conversation."),
  communicationScore: z.number().int().min(0).max(100),
  turningPoint: turningPointSchema,
  rootCauses: z.array(rootCauseSchema),
  emotionTimeline: z.array(emotionTimelineItemSchema),
  alternativeReplies: z.array(alternativeReplySchema),
  lessons: z.array(z.string().trim().min(1)),
}).strict();

export const analyzeConversationRequestSchema = z.object({
  conversation: z.string().trim().min(1, "Conversation cannot be empty.").max(50_000, "Conversation is too long."),
});
