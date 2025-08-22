import { useState } from "react";
import { useGenerateVocabularyStream } from "../../hooks/useStream";
import {
  Button,
  Card,
  ErrorMessage,
  Header,
  LoadingSpinner,
} from "../../components/common";

export const StreamVocabularyPage: React.FC = () => {
  const [word, setWord] = useState("");

  const {
    data: vocabData,
    isLoading,
    error,
  } = useGenerateVocabularyStream(word);

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark">
      <Header title="Generate Vocabulary" />
      <div className="container mx-auto p-4 pt-24">
        <Card className="bg-white dark:bg-gray-800">
          <h2 className="text-2xl font-semibold text-text mb-6">
            Generate Vocabulary
          </h2>

          <div className="mb-4">
            <label className="block text-text">Word</label>
            <input
              type="text"
              value={word}
              onChange={(e) => setWord(e.target.value)}
              className="mt-1 p-2 border rounded w-full bg-white dark:bg-gray-700 text-text"
            />
          </div>

          <Button
            variant="primary"
            onClick={() => setWord(word.trim())}
            disabled={!word}
          >
            Generate
          </Button>

          {isLoading && <LoadingSpinner className="mt-4 mx-auto" />}
          {error && <ErrorMessage message={error} className="mt-4" />}
          {vocabData && (
            <div className="mt-6 p-4 bg-gray-100 dark:bg-gray-700 rounded-lg space-y-2">
              <p className="text-text">
                <strong>Word:</strong> {vocabData.word_en}
              </p>
              <p className="text-text">
                <strong>Level:</strong> {vocabData.level}
              </p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};
