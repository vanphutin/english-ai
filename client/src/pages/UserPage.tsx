import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { UserRole } from "../api/types/userRole";
import type { User } from "../api/types/user";
import { createUser, deleteUser, getUsers, updateUser } from "../api";
import {
  Button,
  Card,
  ErrorMessage,
  Header,
  LoadingSpinner,
  Modal,
} from "../components/common";

export const UserPage: React.FC = () => {
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "student" as UserRole,
  });

  const {
    data: users,
    isLoading,
    error,
  } = useQuery<User[]>({
    queryKey: ["users"],
    queryFn: () => getUsers({ limit: 10, offset: 0 }),
  });

  const createMutation = useMutation({
    mutationFn: createUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      setIsModalOpen(false);
      setFormData({ name: "", email: "", role: "student" });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<User> }) =>
      updateUser(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      setIsModalOpen(false);
      setEditingUser(null);
      setFormData({ name: "", email: "", role: "student" });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingUser) {
      updateMutation.mutate({ id: editingUser.id, data: formData });
    } else {
      createMutation.mutate(formData);
    }
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setFormData({
      name: user.name,
      email: user.email,
      role: user.role,
    });
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark">
      <Header title="Users" />
      <div className="container mx-auto p-4">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-text-light dark:text-text-dark">
            Users
          </h1>
          <Button variant="primary" onClick={() => setIsModalOpen(true)}>
            Create User
          </Button>
        </div>

        {isLoading && <LoadingSpinner className="mx-auto" />}
        {error && <ErrorMessage message={error.message} />}
        {users && users.length === 0 && (
          <p className="text-text-light dark:text-text-dark text-center">
            No users available.
          </p>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {users?.map((user) => (
            <Card key={user.id} className="bg-white dark:bg-gray-800">
              <h3 className="text-xl font-bold text-text-light dark:text-text-dark">
                {user.name.trim()}
              </h3>
              <p className="text-text-light dark:text-text-dark mt-2">
                Email: {user.email}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                Role: {user.role}
              </p>
              <div className="flex gap-2 mt-4">
                <Button variant="secondary" onClick={() => handleEdit(user)}>
                  Edit
                </Button>
                <Button
                  variant="danger"
                  onClick={() => deleteMutation.mutate(user.id)}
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
            setEditingUser(null);
            setFormData({ name: "", email: "", role: "student" });
          }}
          title={editingUser ? "Edit User" : "Create User"}
        >
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-text-light dark:text-text-dark">
                Username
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
                Email
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="mt-1 p-2 border rounded w-full bg-white dark:bg-gray-700 text-text-light dark:text-text-dark"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-text-light dark:text-text-dark">
                Role
              </label>
              <select
                value={formData.role}
                onChange={(e) =>
                  setFormData({ ...formData, role: e.target.value as UserRole })
                }
                className="mt-1 p-2 border rounded w-full bg-white dark:bg-gray-700 text-text-light dark:text-text-dark"
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <Button
              type="submit"
              variant="primary"
              isLoading={createMutation.isPending || updateMutation.isPending}
            >
              {editingUser ? "Update" : "Create"}
            </Button>
          </form>
        </Modal>
      </div>
    </div>
  );
};
