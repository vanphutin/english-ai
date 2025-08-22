import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useParams, Link, Outlet } from "react-router-dom";
import type { Lesson, LessonLevel } from "../api/types/lesson";
import { createLesson, deleteLesson, getLessons, updateLesson } from "../api";
import {
  Button,
  Card,
  ErrorMessage,
  Header,
  LoadingSpinner,
  Modal,
} from "../components/common";

export const LessonPage: React.FC = () => {
  const { folderId } = useParams<{ folderId: string }>();
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingLesson, setEditingLesson] = useState<Lesson | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    text: "",
    level: "beginner" as LessonLevel,
  });

  const {
    data: lessons,
    isLoading,
    error,
  } = useQuery<Lesson[]>({
    queryKey: ["lessons", folderId],
    queryFn: () => getLessons(Number(folderId)),
  });

  const createMutation = useMutation({
    mutationFn: (
      data: Omit<Lesson, "id" | "folder_id" | "created_at" | "updated_at">
    ) => createLesson(Number(folderId), data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["lessons", folderId] });
      setIsModalOpen(false);
      setFormData({ title: "", text: "", level: "beginner" });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<Lesson> }) =>
      updateLesson(Number(folderId), id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["lessons", folderId] });
      setIsModalOpen(false);
      setEditingLesson(null);
      setFormData({ title: "", text: "", level: "beginner" });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => deleteLesson(Number(folderId), id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["lessons", folderId] });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingLesson) {
      updateMutation.mutate({ id: editingLesson.id, data: formData });
    } else {
      createMutation.mutate(formData);
    }
  };

  const handleEdit = (lesson: Lesson) => {
    setEditingLesson(lesson);
    setFormData({
      title: lesson.title,
      text: lesson.text,
      level: lesson.level,
    });
    setIsModalOpen(true);
  };

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-text-light dark:text-text-dark">
          Lessons
        </h1>
        <Button variant="primary" onClick={() => setIsModalOpen(true)}>
          Create Lesson
        </Button>
      </div>

      {isLoading && <LoadingSpinner className="mx-auto" />}
      {error && <ErrorMessage message={error.message} />}
      {lessons && lessons.length === 0 && (
        <p className="text-text-light dark:text-text-dark text-center">
          No lessons available.
        </p>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {lessons?.map((lesson) => (
          <Card key={lesson.id} className="bg-white dark:bg-gray-800">
            <h3 className="text-xl font-bold text-text-light dark:text-text-dark">
              {lesson.title}
            </h3>
            <p className="text-text-light dark:text-text-dark mt-2 line-clamp-3">
              {lesson.text}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
              Level: {lesson.level}
            </p>
            <div className="flex gap-2 mt-4">
              <Link
                to={`/folders/${folderId}/lessons/${lesson.id}/vocabularies`}
              >
                <Button variant="primary" className="w-full">
                  View Vocabularies
                </Button>
              </Link>
              <Button variant="secondary" onClick={() => handleEdit(lesson)}>
                Edit
              </Button>
              <Button
                variant="danger"
                onClick={() => deleteMutation.mutate(lesson.id)}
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
          setEditingLesson(null);
          setFormData({ title: "", text: "", level: "beginner" });
        }}
        title={editingLesson ? "Edit Lesson" : "Create Lesson"}
      >
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-text-light dark:text-text-dark">
              Title
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              className="mt-1 p-2 border rounded w-full bg-white dark:bg-gray-700 text-text-light dark:text-text-dark"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-text-light dark:text-text-dark">
              Text
            </label>
            <textarea
              value={formData.text}
              onChange={(e) =>
                setFormData({ ...formData, text: e.target.value })
              }
              className="mt-1 p-2 border rounded w-full bg-white dark:bg-gray-700 text-text-light dark:text-text-dark"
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
                  level: e.target.value as LessonLevel,
                })
              }
              className="mt-1 p-2 border rounded w-full bg-white dark:bg-gray-700 text-text-light dark:text-text-dark"
            >
              <option value="beginner">Beginner</option>
              <option value="medium">Medium</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>
          <Button
            type="submit"
            variant="primary"
            isLoading={createMutation.isPending || updateMutation.isPending}
          >
            {editingLesson ? "Update" : "Create"}
          </Button>
        </form>
      </Modal>
      <Outlet />
    </div>
  );
};
