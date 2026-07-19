import type { ConversationExtractor, ExtractedMessage } from "@/types/ocr";

const MOCK_EXTRACTION_DELAY_MS = 700;

function wait(milliseconds: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, milliseconds));
}

/**
 * Temporary OCR adapter. Its interface intentionally mirrors future vision/OCR
 * providers, so the import experience does not need to change when it is replaced.
 */
const mockExtractor: ConversationExtractor = {
  async extractConversation(images): Promise<ExtractedMessage[]> {
    if (images.length === 0) {
      return [];
    }

    await wait(MOCK_EXTRACTION_DELAY_MS);

    return [
      { id: "extracted-1", speaker: "Person A", message: "Hey, are you free tonight?" },
      { id: "extracted-2", speaker: "Person B", message: "Sorry, I am busy." },
    ];
  },
};

export function extractConversation(images: readonly File[]): Promise<ExtractedMessage[]> {
  return mockExtractor.extractConversation(images);
}
