import type { z } from "zod";

import type {
  alternativeReplySchema,
  analysisSchema,
  emotionTimelineItemSchema,
  rootCauseSchema,
  turningPointSchema,
} from "@/lib/schema";

export type Analysis = z.infer<typeof analysisSchema>;
export type TurningPoint = z.infer<typeof turningPointSchema>;
export type RootCause = z.infer<typeof rootCauseSchema>;
export type EmotionTimelineItem = z.infer<typeof emotionTimelineItemSchema>;
export type AlternativeReply = z.infer<typeof alternativeReplySchema>;
