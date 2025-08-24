import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import {
  Button,
  Card,
  LoadingSpinner,
  ErrorMessage,
  Modal,
} from "../components/common";
import { VocabularyFormFields } from "../components/stream/StreamVocabulary";
import type { Vocabulary, VocabularyLevel } from "../api/types/vocabulary";
import {
  createVocabulary,
  deleteVocabulary,
  getVocabulariesByLesson,
  updateVocabulary,
} from "../api";
import { useVocabulary } from "../hooks/useVocabulary";

export const VocabularyPage: React.FC = () => {
  const { lessonId } = useParams<{ lessonId: string }>();
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingVocabulary, setEditingVocabulary] = useState<Vocabulary | null>(
    null
  );
  const [manualMode, setManualMode] = useState(false);
  const [wordToGenerate, setWordToGenerate] = useState("");

  // Validate lessonId
  const parsedLessonId = lessonId ? Number(lessonId) : NaN;
  if (isNaN(parsedLessonId)) {
    console.error("Invalid lessonId:", lessonId);
  }

  // Use the vocabulary hook for AI generation
  const {
    vocab,
    setVocab,
    status: vocabStatus,
    generateVocabularyStream,
    clearVocabulary,
  } = useVocabulary();

  // Traditional form data for manual input
  const [formData, setFormData] = useState<Vocabulary>({
    id: 0,
    word_en: "",
    level: "A1" as VocabularyLevel,
    pos: null,
    definition_en: null,
    definition_vi: null,
    example_en: null,
    example_vi: null,
    synonyms: null,
    antonyms: null,
    pronunciation: null,
    created_at: "",
    updated_at: "",
    lesson_id: parsedLessonId,
  });

  const {
    data: vocabularies,
    isLoading,
    error,
  } = useQuery<Vocabulary[]>({
    queryKey: ["vocabularies", lessonId],
    queryFn: () => getVocabulariesByLesson(parsedLessonId),
    enabled: !isNaN(parsedLessonId),
  });

  const createMutation = useMutation({
    mutationFn: (data: Omit<Vocabulary, "id" | "created_at" | "updated_at">) =>
      createVocabulary({ ...data, lesson_id: parsedLessonId }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["vocabularies", lessonId] });
      closeModal();
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<Vocabulary> }) =>
      updateVocabulary(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["vocabularies", lessonId] });
      closeModal();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteVocabulary,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["vocabularies", lessonId] });
    },
  });

  const isFormValid = (data: Vocabulary) => {
    return !!data.word_en?.trim() && !!data.level;
  };

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (manualMode) {
      if (!isFormValid(formData)) return;
      if (editingVocabulary) {
        updateMutation.mutate({
          id: editingVocabulary.id,
          data: formData,
        });
      } else {
        createMutation.mutate(formData);
      }
    } else {
      if (!isFormValid(vocab)) return;
      if (editingVocabulary) {
        updateMutation.mutate({
          id: editingVocabulary.id || 0,
          data: {
            word_en: vocab.word_en,
            level: vocab.level,
            pos: vocab.pos,
            definition_en: vocab.definition_en,
            definition_vi: vocab.definition_vi,
            example_en: vocab.example_en,
            example_vi: vocab.example_vi,
            synonyms: vocab.synonyms,
            antonyms: vocab.antonyms,
            pronunciation: vocab.pronunciation,
            lesson_id: parsedLessonId,
          },
        });
      } else {
        createMutation.mutate({
          word_en: vocab.word_en,
          level: vocab.level,
          pos: vocab.pos,
          definition_en: vocab.definition_en,
          definition_vi: vocab.definition_vi,
          example_en: vocab.example_en,
          example_vi: vocab.example_vi,
          synonyms: vocab.synonyms,
          antonyms: vocab.antonyms,
          pronunciation: vocab.pronunciation,
          lesson_id: parsedLessonId,
        });
      }
    }
  };

  const handleEdit = (vocabulary: Vocabulary) => {
    setEditingVocabulary(vocabulary);
    if (manualMode) {
      setFormData({
        id: vocabulary.id,
        word_en: vocabulary.word_en,
        level: vocabulary.level,
        pos: vocabulary.pos || null,
        definition_en: vocabulary.definition_en || null,
        definition_vi: vocabulary.definition_vi || null,
        example_en: vocabulary.example_en || null,
        example_vi: vocabulary.example_vi || null,
        synonyms: vocabulary.synonyms || null,
        antonyms: vocabulary.antonyms || null,
        pronunciation: vocabulary.pronunciation || null,
        created_at: vocabulary.created_at,
        updated_at: vocabulary.updated_at,
        lesson_id: vocabulary.lesson_id,
      });
    } else {
      setVocab({
        word_en: vocabulary.word_en,
        level: vocabulary.level,
        pos: vocabulary.pos || null,
        definition_en: vocabulary.definition_en || null,
        definition_vi: vocabulary.definition_vi || null,
        example_en: vocabulary.example_en || null,
        example_vi: vocabulary.example_vi || null,
        synonyms: vocabulary.synonyms || null,
        antonyms: vocabulary.antonyms || null,
        pronunciation: vocabulary.pronunciation || null,
        created_at: vocabulary.created_at,
        updated_at: vocabulary.updated_at,
        lesson_id: vocabulary.lesson_id,
      });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingVocabulary(null);
    setManualMode(false);
    setWordToGenerate("");
    clearVocabulary();
    setFormData({
      id: 0,
      word_en: "",
      level: "A1" as VocabularyLevel,
      pos: null,
      definition_en: null,
      definition_vi: null,
      example_en: null,
      example_vi: null,
      synonyms: null,
      antonyms: null,
      pronunciation: null,
      created_at: "",
      updated_at: "",
      lesson_id: parsedLessonId,
    });
  };

  const handleGenerateVocabulary = async () => {
    if (!wordToGenerate.trim()) return;
    await generateVocabularyStream(wordToGenerate.trim());
  };

  const handleModeSwitch = (isManual: boolean) => {
    setManualMode(isManual);
    if (isManual) {
      clearVocabulary();
    } else {
      setFormData({
        id: 0,
        word_en: "",
        level: "A1" as VocabularyLevel,
        pos: null,
        definition_en: null,
        definition_vi: null,
        example_en: null,
        example_vi: null,
        synonyms: null,
        antonyms: null,
        pronunciation: null,
        created_at: "",
        updated_at: "",
        lesson_id: parsedLessonId,
      });
    }
  };
  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-text-light dark:text-text-dark">
          Vocabularies
        </h1>
        <Button variant="primary" onClick={() => setIsModalOpen(true)}>
          Add Vocabulary
        </Button>
      </div>

      {isLoading && <LoadingSpinner className="mx-auto" />}
      {error && <ErrorMessage message={error.message} />}
      {vocabularies && vocabularies.length === 0 && (
        <p className="text-text-light dark:text-text-dark text-center">
          No vocabularies available.
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {vocabularies?.map((vocabulary) => (
          <Card key={vocabulary.id} className="bg-white dark:bg-gray-800 p-4">
            <h3 className="text-xl font-bold text-text-light dark:text-text-dark mb-2">
              {vocabulary.word_en}
            </h3>
            <div className="space-y-2 text-sm text-text-light dark:text-text-dark mb-4">
              <p>
                <strong>Level:</strong> {vocabulary.level}
              </p>
              {vocabulary.pos && (
                <p>
                  <strong>POS:</strong> {vocabulary.pos}
                </p>
              )}
              {vocabulary.definition_en && (
                <p>
                  <strong>Definition:</strong> {vocabulary.definition_en}
                </p>
              )}
              {vocabulary.definition_vi && (
                <p>
                  <strong>Nghĩa:</strong> {vocabulary.definition_vi}
                </p>
              )}
              {vocabulary.example_en && (
                <p>
                  <strong>Example:</strong> {vocabulary.example_en}
                </p>
              )}
              {vocabulary.pronunciation && (
                <p>
                  <strong>Pronunciation:</strong> {vocabulary.pronunciation}
                </p>
              )}
            </div>
            <div className="flex gap-2 mt-4">
              <Button
                variant="secondary"
                onClick={() => handleEdit(vocabulary)}
                className="flex-1"
              >
                Edit
              </Button>
              <Button
                variant="danger"
                onClick={() => deleteMutation.mutate(vocabulary.id!)}
                disabled={deleteMutation.isPending}
              >
                Delete
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingVocabulary ? "Edit Vocabulary" : "Add Vocabulary"}
        className="max-w-2xl"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit(e);
          }}
        >
          {!editingVocabulary && (
            <div className="flex gap-2 p-2 bg-gray-100 dark:bg-gray-800 rounded-lg">
              <Button
                type="button"
                variant={!manualMode ? "primary" : "secondary"}
                onClick={() => handleModeSwitch(false)}
                className="flex-1"
              >
                🤖 AI Generate
              </Button>
              <Button
                type="button"
                variant={manualMode ? "primary" : "secondary"}
                onClick={() => handleModeSwitch(true)}
                className="flex-1"
              >
                ✏️ Manual Input
              </Button>
            </div>
          )}

          {!manualMode && (
            <div className="space-y-4">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter word to generate..."
                  value={wordToGenerate}
                  onChange={(e) => setWordToGenerate(e.target.value)}
                  className="flex-1 p-3 border rounded-lg bg-white dark:bg-gray-700 text-text-light dark:text-text-dark"
                />
                <Button
                  type="button"
                  onClick={handleGenerateVocabulary}
                  disabled={
                    vocabStatus === "streaming" || !wordToGenerate.trim()
                  }
                  isLoading={vocabStatus === "streaming"}
                >
                  Generate
                </Button>
              </div>

              {vocabStatus === "streaming" && (
                <div className="text-center py-4">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary mx-auto mb-2"></div>
                  <p className="text-sm text-gray-600">
                    Generating vocabulary...
                  </p>
                </div>
              )}

              {vocab.word_en && (
                <VocabularyFormFields
                  vocab={vocab}
                  setVocab={setVocab}
                  onSave={handleSubmit}
                  onClear={clearVocabulary}
                  editingId={editingVocabulary?.id!.toString() || null}
                />
              )}
            </div>
          )}

          {manualMode && (
            <VocabularyFormFields
              vocab={formData}
              setVocab={setFormData}
              onSave={handleSubmit}
              onClear={() =>
                setFormData({
                  id: 0,
                  word_en: "",
                  level: "A1" as VocabularyLevel,
                  pos: null,
                  definition_en: null,
                  definition_vi: null,
                  example_en: null,
                  example_vi: null,
                  synonyms: null,
                  antonyms: null,
                  pronunciation: null,
                  created_at: "",
                  updated_at: "",
                  lesson_id: parsedLessonId,
                })
              }
              editingId={editingVocabulary?.id!.toString() || null}
            />
          )}

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="secondary"
              onClick={closeModal}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              isLoading={createMutation.isPending || updateMutation.isPending}
              disabled={
                (!manualMode && !isFormValid(vocab)) ||
                (manualMode && !isFormValid(formData)) ||
                vocabStatus === "streaming"
              }
              className="flex-1"
            >
              {editingVocabulary ? "Update" : "Add"} Vocabulary
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
