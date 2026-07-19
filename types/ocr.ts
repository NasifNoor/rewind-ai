export type ExtractedMessage = {
  id: string;
  speaker: string;
  message: string;
};

export type UploadedScreenshot = {
  id: string;
  file: File;
  previewUrl: string;
};

/** Contract implemented by mock and future OCR providers. */
export interface ConversationExtractor {
  extractConversation(images: readonly File[]): Promise<ExtractedMessage[]>;
}
