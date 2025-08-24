import { useState } from "react";
import type { EvaluationResult } from "../api/types/evaluationResult";
import type { Vocabulary } from "../api/types/vocabulary";

export interface CompletedSentence {
  vietnamese: string;
  userTranslation: string;
  evaluation: EvaluationResult;
}

interface Payload {
  level: string;
  contentType?: string;
  vocabularyIds?: number[];
}

export type StreamStatus = "idle" | "streaming" | "stopped";

export const useContentStream = () => {
  const [level, setLevel] = useState("beginner");
  const [contentType, setContentType] = useState("");
  const [status, setStatus] = useState<StreamStatus>("idle");
  const [output, setOutput] = useState("");
  const [controller, setController] = useState<AbortController | null>(null);
  const [sentences, setSentences] = useState<string[]>([]);
  const [selectedVocabularies, setSelectedVocabularies] = useState<
    Vocabulary[]
  >([]);
  const [useVocabularyMode, setUseVocabularyMode] = useState(false);

  const processSentences = (text: string) => {
    const newSentences = text
      .split(/[.!?。！？]+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 5);

    if (newSentences.length > sentences.length) {
      setSentences(newSentences);
    }
  };

  const startStream = async () => {
    if (status === "streaming") return;
    if (!contentType.trim() && selectedVocabularies.length === 0) return;

    const payload: Payload = { level };
    if (contentType.trim()) payload.contentType = contentType.trim();
    if (selectedVocabularies.length)
      payload.vocabularyIds =
        selectedVocabularies
          .map((v) => v.id)
          .filter((id): id is number => id !== undefined) || [];

    const abortController = new AbortController();
    setController(abortController);
    setStatus("streaming");
    setOutput("");
    setSentences([]);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/ai/generate-content/stream`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "text/event-stream",
            "Cache-Control": "no-cache",
          },
          body: JSON.stringify(payload),
          signal: abortController.signal,
        }
      );

      if (!response.body) throw new Error("No response body");

      const reader = response.body.getReader();
      const decoder = new TextDecoder("utf-8");
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n\n");
        buffer = lines.pop() || "";

        for (const line of lines) {
          const eventMatch = line.match(/event:\s*(\w+)/);
          const dataMatch = line.match(/data:\s*"(.*)"/s);

          if (eventMatch && dataMatch) {
            const event = eventMatch[1];
            const rawString = dataMatch[1];
            let parsedData;

            try {
              parsedData = JSON.parse(JSON.parse(`"${rawString}"`));
            } catch {
              continue;
            }

            if (event === "chunk" && parsedData?.data?.content) {
              setOutput((prev) => {
                const newOutput = prev + parsedData.data.content;
                processSentences(newOutput);

                window.scrollTo({
                  top: document.body.scrollHeight,
                  behavior: "smooth",
                });

                return newOutput;
              });
            } else if (event === "end") {
              setStatus("stopped");
            }
          }
        }
      }
      setStatus("stopped");
    } catch (error) {
      console.error("Stream error:", error);
      setStatus("stopped");
    }
  };

  const stopStream = () => {
    if (controller) controller.abort();
    setStatus("stopped");
  };

  const resetStream = () => {
    if (controller) controller.abort();
    setStatus("idle");
    setOutput("");
    setSentences([]);
    setController(null);
    setUseVocabularyMode(false);
    setSelectedVocabularies([]);
  };

  return {
    level,
    setLevel,
    contentType,
    setContentType,
    status,
    output,
    sentences,
    startStream,
    stopStream,
    resetStream,
    selectedVocabularies,
    setSelectedVocabularies,
    useVocabularyMode,
    setUseVocabularyMode,
  };
};
