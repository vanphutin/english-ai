import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link, Outlet } from "react-router-dom";
import {
  getFolders,
  createFolder,
  updateFolder,
  deleteFolder,
} from "../api/endpoints/folders";
import {
  Button,
  Card,
  LoadingSpinner,
  ErrorMessage,
  Modal,
  Header,
} from "../components/common";
import type { Folder } from "../api/types/folder";

export const FolderPage: React.FC = () => {
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingFolder, setEditingFolder] = useState<Folder | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    user_id: 1,
    description: "",
    is_public: false,
  });

  const {
    data: folders,
    isLoading,
    error,
  } = useQuery<Folder[]>({
    queryKey: ["folders"],
    queryFn: () => getFolders({ limit: 12, offset: 0 }),
  });

  const createMutation = useMutation({
    mutationFn: createFolder,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["folders"] });
      closeModal();
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<Folder> }) =>
      updateFolder(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["folders"] });
      closeModal();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteFolder,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["folders"] });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingFolder) {
      updateMutation.mutate({ id: editingFolder.id, data: formData });
    } else {
      createMutation.mutate(formData);
    }
  };

  const handleEdit = (folder: Folder) => {
    setEditingFolder(folder);
    setFormData({
      name: folder.name,
      description: folder.description || "",
      is_public: folder.is_public,
      user_id: folder.user_id,
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingFolder(null);
    setFormData({ name: "", description: "", is_public: false, user_id: 1 });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-accent/5 via-background-light to-background-light dark:from-accent-dark/10 dark:via-background-dark dark:to-background-dark transition-colors">
      <Header title="Folders" />

      <div className="container mx-auto px-4 pt-24 pb-12">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-bold text-text">📂 My Folders</h1>
          <Button
            variant="primary"
            className="rounded-xl shadow-md"
            onClick={() => setIsModalOpen(true)}
          >
            ＋ New Folder
          </Button>
        </div>

        {isLoading && <LoadingSpinner className="mx-auto h-10 w-10" />}
        {error && <ErrorMessage message={error.message} />}
        {folders && folders.length === 0 && (
          <p className="text-text-muted text-center">No folders created yet.</p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {folders?.map((folder) => (
            <Card
              key={folder.id}
              className="bg-white/70 dark:bg-white/10 backdrop-blur-md border border-white/20 shadow-md hover:shadow-xl transition-all p-5 flex flex-col"
            >
              <h3 className="text-xl font-bold text-text mb-2">
                {folder.name}
              </h3>
              <p className="text-text-muted line-clamp-2 mb-4">
                {folder.description || "No description"}
              </p>
              <p className="text-sm text-text-muted mb-6">
                {folder.is_public ? "🌍 Public" : "🔒 Private"}
              </p>

              <div className="mt-auto flex gap-2">
                <Link to={`/folders/${folder.id}/lessons`} className="flex-1">
                  <Button
                    variant="primary"
                    className="w-full rounded-lg shadow-sm"
                  >
                    View
                  </Button>
                </Link>
                <Button
                  variant="secondary"
                  onClick={() => handleEdit(folder)}
                  className="rounded-lg"
                >
                  Edit
                </Button>
                <Button
                  variant="danger"
                  onClick={() => deleteMutation.mutate(folder.id)}
                  isLoading={deleteMutation.isPending}
                  className="rounded-lg"
                >
                  Delete
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* ==== Modal Form ==== */}
        <Modal
          isOpen={isModalOpen}
          onClose={closeModal}
          title={editingFolder ? "Edit Folder" : "Create Folder"}
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text mb-1">
                Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full rounded-xl border border-border bg-white/70 dark:bg-white/10 backdrop-blur-md p-3 text-text shadow-sm focus:border-accent focus:ring-2 focus:ring-accent outline-none transition"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text mb-1">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="w-full rounded-xl border border-border bg-white/70 dark:bg-white/10 backdrop-blur-md p-3 text-text shadow-sm focus:border-accent focus:ring-2 focus:ring-accent outline-none transition"
                rows={3}
              />
            </div>

            <label className="flex items-center gap-2 text-text text-sm">
              <input
                type="checkbox"
                checked={formData.is_public}
                onChange={(e) =>
                  setFormData({ ...formData, is_public: e.target.checked })
                }
                className="rounded border-border text-accent focus:ring-accent"
              />
              Public
            </label>

            <div className="pt-2">
              <Button
                type="submit"
                variant="primary"
                isLoading={createMutation.isPending || updateMutation.isPending}
                className="rounded-xl w-full"
              >
                {editingFolder ? "Update Folder" : "Create Folder"}
              </Button>
            </div>
          </form>
        </Modal>
      </div>
      <Outlet />
    </div>
  );
};
