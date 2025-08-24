import { useState, useRef } from "react";
import type { EvaluationResult } from "../api/types/evaluationResult";

export interface CompletedSentence {
  vietnamese: string;
  userTranslation: string;
  evaluation: EvaluationResult;
}

export const useSentenceEvaluation = () => {
  const [currentSentenceIndex, setCurrentSentenceIndex] = useState(0);
  const [userTranslation, setUserTranslation] = useState("");
  const [evaluationResult, setEvaluationResult] =
    useState<EvaluationResult | null>(null);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [completedSentences, setCompletedSentences] = useState<
    CompletedSentence[]
  >([]);

  const autoNextTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const evaluateSentence = async (sentence: string) => {
    if (!userTranslation.trim() || isEvaluating || !sentence) return;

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
            original: sentence,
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
                  vietnamese: sentence,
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

  const resetEvaluation = () => {
    setCurrentSentenceIndex(0);
    setUserTranslation("");
    setEvaluationResult(null);
    setCompletedSentences([]);
    if (autoNextTimer.current) clearTimeout(autoNextTimer.current);
  };

  return {
    currentSentenceIndex,
    userTranslation,
    setUserTranslation,
    evaluationResult,
    isEvaluating,
    completedSentences,
    evaluateSentence,
    handleNextSentence,
    resetEvaluation,
  };
};
