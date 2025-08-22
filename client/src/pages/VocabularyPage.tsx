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
import type { Vocabulary, VocabularyLevel } from "../api/types/vocabulary";
import {
  createVocabulary,
  deleteVocabulary,
  getVocabulariesByLesson,
  updateVocabulary,
} from "../api";

export const VocabularyPage: React.FC = () => {
  const { lessonId } = useParams<{ lessonId: string }>();
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingVocabulary, setEditingVocabulary] = useState<Vocabulary | null>(
    null
  );
  const [formData, setFormData] = useState({
    word: "",
    level: "A1" as VocabularyLevel,
    pos: "",
    definition_en: "",
    definition_vi: "",
    example_en: "",
    example_vi: "",
  });

  const {
    data: vocabularies,
    isLoading,
    error,
  } = useQuery<Vocabulary[]>({
    queryKey: ["vocabularies", lessonId],
    queryFn: () => getVocabulariesByLesson(Number(lessonId)),
  });

  const createMutation = useMutation({
    mutationFn: (
      data: Omit<Vocabulary, "id" | "created_at" | "updated_at"> & {
        pos: string;
        definition_en: string;
        definition_vi: string;
        example_en: string;
        example_vi: string;
        lesson_id?: number;
      }
    ) => createVocabulary({ ...data, lesson_id: Number(lessonId) }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["vocabularies", lessonId] });
      setIsModalOpen(false);
      setFormData({
        word: "",
        level: "A1",
        pos: "",
        definition_en: "",
        definition_vi: "",
        example_en: "",
        example_vi: "",
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<Vocabulary> }) =>
      updateVocabulary(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["vocabularies", lessonId] });
      setIsModalOpen(false);
      setEditingVocabulary(null);
      setFormData({
        word: "",
        level: "A1",
        pos: "",
        definition_en: "",
        definition_vi: "",
        example_en: "",
        example_vi: "",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteVocabulary,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["vocabularies", lessonId] });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingVocabulary) {
      updateMutation.mutate({ id: editingVocabulary.id, data: formData });
    } else {
      createMutation.mutate(formData);
    }
  };

  const handleEdit = (vocab: Vocabulary) => {
    setEditingVocabulary(vocab);
    setFormData({
      word: vocab.word_en,
      level: vocab.level,
      pos: "",
      definition_en: "",
      definition_vi: "",
      example_en: "",
      example_vi: "",
    });
    setIsModalOpen(true);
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
        {vocabularies?.map((vocab) => (
          <Card key={vocab.id} className="bg-white dark:bg-gray-800">
            <h3 className="text-xl font-bold text-text-light dark:text-text-dark">
              {vocab.word_en}
            </h3>
            <p className="text-text-light dark:text-text-dark mt-2">
              Level: {vocab.level}
            </p>
            <div className="flex gap-2 mt-4">
              <Button variant="secondary" onClick={() => handleEdit(vocab)}>
                Edit
              </Button>
              <Button
                variant="danger"
                onClick={() => deleteMutation.mutate(vocab.id)}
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
        onClose={() => {
          setIsModalOpen(false);
          setEditingVocabulary(null);
          setFormData({
            word: "",
            level: "A1",
            pos: "",
            definition_en: "",
            definition_vi: "",
            example_en: "",
            example_vi: "",
          });
        }}
        title={editingVocabulary ? "Edit Vocabulary" : "Add Vocabulary"}
      >
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-text-light dark:text-text-dark">
              Word
            </label>
            <input
              type="text"
              value={formData.word}
              onChange={(e) =>
                setFormData({ ...formData, word: e.target.value })
              }
              className="mt-1 p-2 border rounded w-full bg-white dark:bg-gray-700 text-text-light dark:text-text-dark"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-text-light dark:text-text-dark">
              Level
            </label>
            <select
              value={formData.level}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  level: e.target.value as VocabularyLevel,
                })
              }
              className="mt-1 p-2 border rounded w-full bg-white dark:bg-gray-700 text-text-light dark:text-text-dark"
            >
              <option value="beginner">Beginner</option>
              <option value="medium">Medium</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>
          <div className="mb-4">
            <label className="block text-text-light dark:text-text-dark">
              Part of Speech
            </label>
            <input
              type="text"
              value={formData.pos}
              onChange={(e) =>
                setFormData({ ...formData, pos: e.target.value })
              }
              className="mt-1 p-2 border rounded w-full bg-white dark:bg-gray-700 text-text-light dark:text-text-dark"
            />
          </div>
          <div className="mb-4">
            <label className="block text-text-light dark:text-text-dark">
              Definition (English)
            </label>
            <input
              type="text"
              value={formData.definition_en}
              onChange={(e) =>
                setFormData({ ...formData, definition_en: e.target.value })
              }
              className="mt-1 p-2 border rounded w-full bg-white dark:bg-gray-700 text-text-light dark:text-text-dark"
            />
          </div>
          <div className="mb-4">
            <label className="block text-text-light dark:text-text-dark">
              Definition (Vietnamese)
            </label>
            <input
              type="text"
              value={formData.definition_vi}
              onChange={(e) =>
                setFormData({ ...formData, definition_vi: e.target.value })
              }
              className="mt-1 p-2 border rounded w-full bg-white dark:bg-gray-700 text-text-light dark:text-text-dark"
            />
          </div>
          <div className="mb-4">
            <label className="block text-text-light dark:text-text-dark">
              Example (English)
            </label>
            <input
              type="text"
              value={formData.example_en}
              onChange={(e) =>
                setFormData({ ...formData, example_en: e.target.value })
              }
              className="mt-1 p-2 border rounded w-full bg-white dark:bg-gray-700 text-text-light dark:text-text-dark"
            />
          </div>
          <div className="mb-4">
            <label className="block text-text-light dark:text-text-dark">
              Example (Vietnamese)
            </label>
            <input
              type="text"
              value={formData.example_vi}
              onChange={(e) =>
                setFormData({ ...formData, example_vi: e.target.value })
              }
              className="mt-1 p-2 border rounded w-full bg-white dark:bg-gray-700 text-text-light dark:text-text-dark"
            />
          </div>
          <Button
            type="submit"
            variant="primary"
            isLoading={createMutation.isPending || updateMutation.isPending}
          >
            {editingVocabulary ? "Update" : "Add"}
          </Button>
        </form>
      </Modal>
    </div>
  );
};
