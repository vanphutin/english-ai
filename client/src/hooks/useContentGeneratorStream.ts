import { useState, useRef } from "react";

export interface EvaluationResult {
  score: number;
  grammar_and_pos_corrections: string;
  perfect_version: string;
  mistakes_explanation: string;
}

export interface CompletedSentence {
  vietnamese: string;
  userTranslation: string;
  evaluation: EvaluationResult;
}

export type StreamStatus = "idle" | "streaming" | "stopped";

export const useContentGeneratorStream = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [level, setLevel] = useState("beginner");
  const [contentType, setContentType] = useState("");
  const [status, setStatus] = useState<StreamStatus>("idle");
  const [output, setOutput] = useState("");
  const [controller, setController] = useState<AbortController | null>(null);
  const [sentences, setSentences] = useState<string[]>([]);
  const [currentSentenceIndex, setCurrentSentenceIndex] = useState(0);
  const [userTranslation, setUserTranslation] = useState("");
  const [evaluationResult, setEvaluationResult] =
    useState<EvaluationResult | null>(null);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [completedSentences, setCompletedSentences] = useState<
    CompletedSentence[]
  >([]);

  const autoNextTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ---- Helpers ----
  const processSentences = (text: string) => {
    const newSentences = text
      .split(/[.!?。！？]+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 5);

    if (newSentences.length > sentences.length) {
      setSentences(newSentences);
    }
  };

  const resetSession = () => {
    if (controller) controller.abort();

    setStatus("idle");
    setOutput("");
    setSentences([]);
    setCurrentSentenceIndex(0);
    setUserTranslation("");
    setEvaluationResult(null);
    setCompletedSentences([]);
    setController(null);
    setIsCollapsed(false);
    if (autoNextTimer.current) clearTimeout(autoNextTimer.current);
    // Don't reset isCollapsed when resetting session
  };

  // ---- Stream content ----
  const startStream = async () => {
    if (status === "streaming" || !contentType.trim()) return;

    const abortController = new AbortController();

    setController(abortController);
    setStatus("streaming");
    setOutput("");
    setSentences([]);
    setCurrentSentenceIndex(0);
    setUserTranslation("");
    setEvaluationResult(null);
    setCompletedSentences([]);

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
          body: JSON.stringify({
            contentType: contentType.trim(),
            level,
          }),
          signal: abortController.signal,
        }
      );

      if (!response.body) throw new Error("No response body");

      if (response.status === 200) setIsCollapsed(true);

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

                // Auto scroll mỗi khi có chunk mới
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
      // If there's an error, you might want to expand the config again
      setIsCollapsed(false);
    }
  };

  const stopStream = () => {
    if (controller) controller.abort();
    setStatus("stopped");
  };

  // ---- Evaluate sentence ----
  const evaluateCurrentSentence = async () => {
    if (!userTranslation.trim() || isEvaluating) return;
    const currentSentence = sentences[currentSentenceIndex];
    if (!currentSentence) return;

    const abortController = new AbortController();
    setIsEvaluating(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/ai/evaluate-translation/stream`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "text/event-stream",
            "Cache-Control": "no-cache",
          },
          body: JSON.stringify({
            original: currentSentence,
            userTranslation: userTranslation.trim(),
          }),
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

            if (
              (event === "parsed" ||
                (event === "chunk" && parsedData?.type === "parsed")) &&
              parsedData?.data
            ) {
              const evaluation: EvaluationResult = parsedData.data;
              setEvaluationResult(evaluation);

              setCompletedSentences((prev) => [
                ...prev,
                {
                  vietnamese: currentSentence,
                  userTranslation: userTranslation.trim(),
                  evaluation,
                },
              ]);

              if (autoNextTimer.current) clearTimeout(autoNextTimer.current);
              autoNextTimer.current = setTimeout(
                () => handleNextSentence(),
                60000
              );
            }
          }
        }
      }
    } catch (error) {
      console.error("Evaluation error:", error);
    } finally {
      setIsEvaluating(false);
    }
  };

  const handleNextSentence = () => {
    if (autoNextTimer.current) clearTimeout(autoNextTimer.current);
    setCurrentSentenceIndex((prev) => prev + 1);
    setUserTranslation("");
    setEvaluationResult(null);
  };

  // 🎯 EXPAND CONFIG: Helper function to expand config (useful for errors or manual control)
  const expandConfig = () => {
    setIsCollapsed(false);
  };

  const currentSentence = sentences[currentSentenceIndex];
  const isComplete =
    currentSentenceIndex >= sentences.length &&
    sentences.length > 0 &&
    status === "stopped";

  return {
    // states
    level,
    setLevel,
    contentType,
    setContentType,
    status,
    output,
    sentences,
    currentSentenceIndex,
    userTranslation,
    setUserTranslation,
    evaluationResult,
    isEvaluating,
    completedSentences,
    currentSentence,
    isComplete,
    isCollapsed,
    // actions
    startStream,
    stopStream,
    resetSession,
    evaluateCurrentSentence,
    handleNextSentence,
    setIsCollapsed,
    expandConfig,
  };
};
