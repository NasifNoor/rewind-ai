import { analysisSchema } from "@/lib/schema";
import type { Analysis } from "@/types/analysis";

const ANALYSIS_STORAGE_KEY = "analysis";

export type StoredAnalysisResult =
  | { status: "ready"; analysis: Analysis }
  | { status: "empty" }
  | { status: "corrupted" }
  | { status: "unavailable" };

export function saveAnalysis(analysis: Analysis): boolean {
  try {
    window.sessionStorage.setItem(ANALYSIS_STORAGE_KEY, JSON.stringify(analysis));
    return true;
  } catch {
    return false;
  }
}

export function getAnalysis(): StoredAnalysisResult {
  let serializedAnalysis: string | null;

  try {
    serializedAnalysis = window.sessionStorage.getItem(ANALYSIS_STORAGE_KEY);
  } catch {
    return { status: "unavailable" };
  }

  if (serializedAnalysis === null) {
    return { status: "empty" };
  }

  try {
    const parsedAnalysis: unknown = JSON.parse(serializedAnalysis);
    const validatedAnalysis = analysisSchema.safeParse(parsedAnalysis);

    if (validatedAnalysis.success) {
      return { status: "ready", analysis: validatedAnalysis.data };
    }
  } catch {
    // Invalid JSON is handled by clearing the stale session value below.
  }

  clearAnalysis();
  return { status: "corrupted" };
}

export function clearAnalysis(): void {
  try {
    window.sessionStorage.removeItem(ANALYSIS_STORAGE_KEY);
  } catch {
    // Storage can be unavailable in private or restricted browsing contexts.
  }
}
