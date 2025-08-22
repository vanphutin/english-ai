import { useEffect, useState } from "react";
import {
  generateContentStream,
  evaluateTranslationStream,
  generateVocabularyStream,
  type StreamChunk,
  type StreamParsed,
  type TranslationEvaluation,
} from "../api/endpoints/stream";
import type { Vocabulary } from "../api/types/vocabulary";
import type { LessonLevel } from "../api/types/lesson";

export const useGenerateContentStream = (
  level: LessonLevel,
  contentType: string
) => {
  const [data, setData] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortController = new AbortController();

  useEffect(() => {
    setIsLoading(true);
    generateContentStream(
      level,
      contentType,
      (chunk: StreamChunk | StreamParsed<string>) => {
        if (chunk.type === "chunk") {
          setData((prev) => [...prev, chunk.content]);
        } else if (chunk.type === "complete") {
          setIsLoading(false);
        } else if (chunk.type === "error") {
          setError(chunk.message);
          setIsLoading(false);
        }
      },
      abortController
    );

    return () => {
      abortController.abort();
    };
  }, [level, contentType]);

  return { data, isLoading, error };
};

export const useEvaluateTranslationStream = (
  original: string,
  userTranslation: string
) => {
  const [data, setData] = useState<TranslationEvaluation | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortController = new AbortController();

  useEffect(() => {
    if (!original || !userTranslation) return;

    setIsLoading(true);
    evaluateTranslationStream(
      { original, userTranslation },
      (chunk: StreamChunk | StreamParsed<TranslationEvaluation>) => {
        if (chunk.type === "parsed") {
          setData(chunk.data);
        } else if (chunk.type === "complete") {
          setIsLoading(false);
        } else if (chunk.type === "error") {
          setError(chunk.message);
          setIsLoading(false);
        }
      },
      abortController
    );

    return () => {
      abortController.abort();
    };
  }, [original, userTranslation]);

  return { data, isLoading, error };
};

export const useGenerateVocabularyStream = (word: string) => {
  const [data, setData] = useState<Vocabulary | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortController = new AbortController();

  useEffect(() => {
    if (!word) return;

    setIsLoading(true);
    generateVocabularyStream(
      word,
      (chunk: StreamChunk | StreamParsed<Vocabulary>) => {
        if (chunk.type === "parsed") {
          setData(chunk.data);
        } else if (chunk.type === "complete") {
          setIsLoading(false);
        } else if (chunk.type === "error") {
          setError(chunk.message);
          setIsLoading(false);
        }
      },
      abortController
    );

    return () => {
      abortController.abort();
    };
  }, [word]);

  return { data, isLoading, error };
};
