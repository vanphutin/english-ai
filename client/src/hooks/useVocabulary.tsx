import { useState } from "react";
import type { Vocabulary } from "../api/types/vocabulary";
import { createVocabulary, updateVocabulary } from "../api";

export type StreamStatus = "idle" | "streaming" | "stopped";

export interface VocabularyCard extends Vocabulary {
  id: number | undefined;
}

export const useVocabulary = () => {
  const [vocab, setVocab] = useState<Vocabulary>({
    word_en: "",
    pos: "noun",
    level: "A1",
    definition_en: "",
    definition_vi: "",
    example_en: "",
    example_vi: "",
    synonyms: "",
    antonyms: "",
    pronunciation: "",
    created_at: "",
    updated_at: "",
    lesson_id: null,
  });

  const [savedCards, setSavedCards] = useState<VocabularyCard[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [status, setStatus] = useState<StreamStatus>("idle");
  const [controller, setController] = useState<AbortController | null>(null);

  const generateVocabularyStream = async (word: string) => {
    if (status === "streaming" || !word.trim()) return;

    const abortController = new AbortController();
    setController(abortController);
    setStatus("streaming");

    // Reset vocabulary data except the word
    setVocab({
      word_en: word.trim(),
      pos: "noun",
      level: "A1",
      definition_en: "",
      definition_vi: "",
      example_en: "",
      example_vi: "",
      synonyms: "",
      antonyms: "",
      pronunciation: "",
      created_at: "",
      updated_at: "",
      lesson_id: null,
    });

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/ai/vocab/auto/stream`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "text/event-stream",
            "Cache-Control": "no-cache",
          },
          body: JSON.stringify({ word: word.trim() }),
          signal: abortController.signal,
        }
      );

      if (!response.body) throw new Error("No response body");

      const reader = response.body.getReader();
      const decoder = new TextDecoder("utf-8");
      let buffer = "";
      let partialJson = "";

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
              partialJson += parsedData.data.content;

              // Try to parse the accumulated JSON
              try {
                const vocabData = JSON.parse(partialJson);

                // Update vocab state with parsed data
                setVocab((prev) => ({
                  ...prev,
                  word_en: vocabData.word_en || word.trim(),
                  pos: vocabData.pos?.toLowerCase() || prev.pos,
                  level: vocabData.level?.toLowerCase() || prev.level,
                  definition_en: vocabData.definition_en || prev.definition_en,
                  definition_vi: vocabData.definition_vi || prev.definition_vi,
                  example_en: vocabData.example_en || prev.example_en,
                  example_vi: vocabData.example_vi || prev.example_vi,
                  synonyms: vocabData.synonyms || prev.synonyms,
                  antonyms: vocabData.antonyms || prev.antonyms,
                  pronunciation: vocabData.pronunciation || prev.pronunciation,
                }));
              } catch {
                // JSON is still incomplete, continue accumulating
              }
            } else if (event === "end") {
              // Final attempt to parse complete JSON
              try {
                const vocabData = JSON.parse(partialJson);
                setVocab((prev) => ({
                  ...prev,
                  word_en: vocabData.word_en || word.trim(),
                  pos: vocabData.pos?.toLowerCase() || prev.pos,
                  level: vocabData.level?.toLowerCase() || prev.level,
                  definition_en: vocabData.definition_en || prev.definition_en,
                  definition_vi: vocabData.definition_vi || prev.definition_vi,
                  example_en: vocabData.example_en || prev.example_en,
                  example_vi: vocabData.example_vi || prev.example_vi,
                  synonyms: vocabData.synonyms || prev.synonyms,
                  antonyms: vocabData.antonyms || prev.antonyms,
                  pronunciation: vocabData.pronunciation || prev.pronunciation,
                }));
              } catch {
                console.warn("Could not parse final vocabulary JSON");
              }
              setStatus("stopped");
            }
          }
        }
      }
      setStatus("stopped");
    } catch (error) {
      console.error("Vocabulary stream error:", error);
      setStatus("stopped");
    }
  };

  const stopVocabularyStream = () => {
    if (controller) controller.abort();
    setStatus("stopped");
  };

  const saveVocabulary = async (lessonId?: number) => {
    if (!vocab.word_en.trim()) return;

    try {
      if (editingId) {
        await updateVocabulary(Number(editingId), {
          ...vocab,
          lesson_id: lessonId,
        });
        setSavedCards((cards) =>
          cards.map((card) =>
            String(card.id) === editingId
              ? { ...vocab, id: Number(editingId) }
              : card
          )
        );
        setEditingId(null);
      } else {
        const payload = {
          ...vocab,
          pos: vocab.pos ?? "noun",
          definition_en: vocab.definition_en ?? "",
          definition_vi: vocab.definition_vi ?? "",
          example_en: vocab.example_en ?? "",
          example_vi: vocab.example_vi ?? "",
          lesson_id: typeof lessonId === "number" ? lessonId : undefined,
        };

        const res = await createVocabulary(payload);
        const newId =
          res.vocabularyId || res.linkResult?.insertId || Date.now();

        setSavedCards((cards) => [...cards, { ...vocab, id: newId }]);
      }
    } catch (error) {
      console.error("Save vocabulary error:", error);
    }
  };

  const editVocabulary = (card: VocabularyCard) => {
    setVocab({
      word_en: card.word_en,
      pos: card.pos,
      level: card.level,
      definition_en: card.definition_en,
      definition_vi: card.definition_vi,
      example_en: card.example_en || "",
      example_vi: card.example_vi || "",
      synonyms: card.synonyms || "",
      antonyms: card.antonyms || "",
      pronunciation: card.pronunciation || "",
      created_at: card.created_at,
      updated_at: card.updated_at,
      lesson_id: card.lesson_id,
    });
    setEditingId(card.id !== undefined ? String(card.id) : null);
  };

  const deleteVocabulary = (id: string) => {
    setSavedCards((cards) => cards.filter((card) => String(card.id) !== id));
  };

  const clearVocabulary = () => {
    setVocab({
      word_en: "",
      pos: "noun",
      level: "A1",
      definition_en: "",
      definition_vi: "",
      example_en: "",
      example_vi: "",
      synonyms: "",
      antonyms: "",
      pronunciation: "",
      created_at: "",
      updated_at: "",
      lesson_id: null,
    });
    setEditingId(null);
  };

  return {
    vocab,
    setVocab,
    savedCards,
    setSavedCards,
    editingId,
    status,
    generateVocabularyStream,
    stopVocabularyStream,
    saveVocabulary,
    editVocabulary,
    deleteVocabulary,
    clearVocabulary,
  };
};
