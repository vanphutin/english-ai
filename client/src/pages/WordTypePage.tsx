import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getWordTypes,
  createWordType,
  updateWordType,
  deleteWordType,
} from "../api/endpoints/wordTypes";
import {
  Button,
  Card,
  LoadingSpinner,
  ErrorMessage,
  Modal,
  Header,
} from "../components/common";
import type { WordType } from "../api/types/wordType";

export const WordTypePage: React.FC = () => {
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingWordType, setEditingWordType] = useState<WordType | null>(null);
  const [formData, setFormData] = useState({ name: "", description: "" });

  const {
    data: wordTypes,
    isLoading,
    error,
  } = useQuery<WordType[]>({
    queryKey: ["wordTypes"],
    queryFn: getWordTypes,
  });

  const createMutation = useMutation({
    mutationFn: createWordType,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["wordTypes"] });
      setIsModalOpen(false);
      setFormData({ name: "", description: "" });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<WordType> }) =>
      updateWordType(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["wordTypes"] });
      setIsModalOpen(false);
      setEditingWordType(null);
      setFormData({ name: "", description: "" });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteWordType,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["wordTypes"] });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingWordType) {
      updateMutation.mutate({ id: editingWordType.id, data: formData });
    } else {
      createMutation.mutate(formData);
    }
  };

  const handleEdit = (wordType: WordType) => {
    setEditingWordType(wordType);
    setFormData({
      name: wordType.name,
      description: wordType.description || "",
    });
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark">
      <Header title="Word Types" />
      <div className="container mx-auto p-4">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-text-light dark:text-text-dark">
            Word Types
          </h1>
          <Button variant="primary" onClick={() => setIsModalOpen(true)}>
            Create Word Type
          </Button>
        </div>

        {isLoading && <LoadingSpinner className="mx-auto" />}
        {error && <ErrorMessage message={error.message} />}
        {wordTypes && wordTypes.length === 0 && (
          <p className="text-text-light dark:text-text-dark text-center">
            No word types available.
          </p>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {wordTypes?.map((wordType) => (
            <Card key={wordType.id} className="bg-white dark:bg-gray-800">
              <h3 className="text-xl font-bold text-text-light dark:text-text-dark">
                {wordType.name}
              </h3>
              <p className="text-text-light dark:text-text-dark mt-2 line-clamp-3">
                {wordType.description || "No description"}
              </p>
              <div className="flex gap-2 mt-4">
                <Button
                  variant="secondary"
                  onClick={() => handleEdit(wordType)}
                >
                  Edit
                </Button>
                <Button
                  variant="danger"
                  onClick={() => deleteMutation.mutate(wordType.id)}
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
            setEditingWordType(null);
            setFormData({ name: "", description: "" });
          }}
          title={editingWordType ? "Edit Word Type" : "Create Word Type"}
        >
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-text-light dark:text-text-dark">
                Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="mt-1 p-2 border rounded w-full bg-white dark:bg-gray-700 text-text-light dark:text-text-dark"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-text-light dark:text-text-dark">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="mt-1 p-2 border rounded w-full bg-white dark:bg-gray-700 text-text-light dark:text-text-dark"
              />
            </div>
            <Button
              type="submit"
              variant="primary"
              isLoading={createMutation.isPending || updateMutation.isPending}
            >
              {editingWordType ? "Update" : "Create"}
            </Button>
          </form>
        </Modal>
      </div>
    </div>
  );
};
