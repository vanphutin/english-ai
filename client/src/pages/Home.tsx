import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { getFolders } from "../api/endpoints/folders";
import {
  Button,
  Card,
  LoadingSpinner,
  ErrorMessage,
  Header,
} from "../components/common";
import type { Folder } from "../api/types/folder";

export const Home: React.FC = () => {
  const {
    data: folders,
    isLoading,
    error,
  } = useQuery<Folder[]>({
    queryKey: ["folders", "home"],
    queryFn: () => getFolders({ is_public: true, limit: 6, offset: 0 }),
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-accent/5 via-background-light to-background-light dark:from-accent-dark/10 dark:via-background-dark dark:to-background-dark transition-colors">
      {/* Transparent header */}
      <Header title="Vocabulary Learning" />

      <main className="container mx-auto px-4 pt-24 pb-12">
        {/* ==== Hero / Banner Section ==== */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-accent to-indigo-500 dark:from-accent-dark dark:to-indigo-700 text-white py-16 px-6 text-center shadow-xl">
          <div className="relative z-10">
            <h2 className="text-4xl font-extrabold mb-4">
              Learn English Vocabulary Smarter
            </h2>
            <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
              Interactive folders, lessons, and exercises designed to boost your
              vocabulary effectively.
            </p>
            <Link to="/folders">
              <Button
                variant="secondary"
                className="text-lg px-6 py-3 rounded-xl shadow-md hover:shadow-lg"
              >
                🚀 Explore Folders
              </Button>
            </Link>
          </div>

          {/* Background decorations */}
          <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-black/10 opacity-30 backdrop-blur-2xl"></div>
        </section>

        {/* ==== Featured Folders ==== */}
        <section className="mt-16">
          <h2 className="text-3xl font-bold text-text mb-8 text-center">
            ✨ Featured Folders
          </h2>

          {isLoading && <LoadingSpinner className="mx-auto h-10 w-10" />}
          {error && <ErrorMessage message={error.message} />}
          {folders && folders.length === 0 && (
            <p className="text-text-muted text-center">
              No public folders available.
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {folders?.map((folder) => (
              <Card
                key={folder.id}
                className="bg-white/70 dark:bg-white/10 backdrop-blur-md border border-white/20 shadow-lg hover:shadow-xl transition-all"
              >
                <h3 className="text-xl font-bold text-text">{folder.name}</h3>
                <p className="text-text-muted mt-2 line-clamp-3">
                  {folder.description || "No description"}
                </p>
                <p className="text-sm text-text-muted mt-2">
                  📅 {new Date(folder.created_at).toLocaleDateString()}
                </p>
                <Link to={`/folders/${folder.id}/lessons`}>
                  <Button variant="primary" className="mt-4 w-full rounded-lg">
                    Start Learning
                  </Button>
                </Link>
              </Card>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};
