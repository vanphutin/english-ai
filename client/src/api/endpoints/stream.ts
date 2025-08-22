import type { LessonLevel } from "../types/lesson";
import type { Vocabulary } from "../types/vocabulary";

export interface StreamChunk {
  type: "chunk" | "complete" | "error";
  content: string;
  message: string;
}

export interface TranslationEvaluation {
  score: number;
  grammar_and_pos_corrections: string;
  perfect_version: string;
  mistakes_explanation: string;
}

export interface StreamParsed<T> {
  type: "parsed";
  data: T;
  message: string;
}

// Helper function to process SSE stream
const processStream = async (
  response: Response,
  onChunk: (chunk: StreamChunk | StreamParsed<any>) => void,
  signal?: AbortSignal
) => {
  if (!response.body) throw new Error("No stream body available");

  const reader = response.body.getReader();
  const decoder = new TextDecoder();

  while (true) {
    const { done, value } = await reader.read();
    if (done || signal?.aborted) break;

    const chunk = decoder.decode(value);
    const lines = chunk.split("\n\n");

    for (const line of lines) {
      if (line.startsWith("data: ")) {
        try {
          const data = JSON.parse(line.replace("data: ", ""));
          onChunk(data);
        } catch (err) {
          console.error("Error parsing stream chunk:", err);
        }
      }
    }
  }
};

export const generateContentStream = (
  level: LessonLevel,
  contentType: string,
  onChunk: (chunk: StreamChunk | StreamParsed<string>) => void,
  abortController?: AbortController
): void => {
  const url = `/stream/generate-content/stream?level=${level}&contentType=${contentType}`;
  fetch(url, {
    method: "GET",
    headers: {
      Accept: "text/event-stream",
      "Cache-Control": "no-cache",
    },
    signal: abortController?.signal,
  }).then((response) =>
    processStream(response, onChunk, abortController?.signal)
  );
};

export const evaluateTranslationStream = async (
  data: { original: string; userTranslation: string },
  onChunk: (chunk: StreamChunk | StreamParsed<TranslationEvaluation>) => void,
  abortController?: AbortController
): Promise<void> => {
  const url = `/stream/evaluate-translation/stream`;
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "text/event-stream",
      "Cache-Control": "no-cache",
    },
    body: JSON.stringify(data),
    signal: abortController?.signal,
  });
  await processStream(response, onChunk, abortController?.signal);
};

export const generateVocabularyStream = (
  word: string,
  onChunk: (chunk: StreamChunk | StreamParsed<Vocabulary>) => void,
  abortController?: AbortController
): void => {
  const url = `/stream/generate-vocabulary/stream?word=${word}`;
  fetch(url, {
    method: "GET",
    headers: {
      Accept: "text/event-stream",
      "Cache-Control": "no-cache",
    },
    signal: abortController?.signal,
  }).then((response) =>
    processStream(response, onChunk, abortController?.signal)
  );
};
