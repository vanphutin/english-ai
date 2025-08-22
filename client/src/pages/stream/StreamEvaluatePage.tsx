import { useState } from "react";
import { useEvaluateTranslationStream } from "../../hooks/useStream";
import {
  Button,
  Card,
  ErrorMessage,
  Header,
  LoadingSpinner,
} from "../../components/common";

export const StreamEvaluatePage: React.FC = () => {
  const [original, setOriginal] = useState("");
  const [userTranslation, setUserTranslation] = useState("");

  const {
    data: evalData,
    isLoading,
    error,
  } = useEvaluateTranslationStream(original, userTranslation);

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark">
      <Header title="Evaluate Translation" />
      <div className="container mx-auto p-4 pt-24">
        <Card className="bg-white dark:bg-gray-800">
          <h2 className="text-2xl font-semibold text-text mb-6">
            Evaluate Translation
          </h2>

          <div className="mb-4">
            <label className="block text-text">Original (Vietnamese)</label>
            <input
              type="text"
              value={original}
              onChange={(e) => setOriginal(e.target.value)}
              className="mt-1 p-2 border rounded w-full bg-white dark:bg-gray-700 text-text"
            />
          </div>

          <div className="mb-4">
            <label className="block text-text">
              Your Translation (English)
            </label>
            <input
              type="text"
              value={userTranslation}
              onChange={(e) => setUserTranslation(e.target.value)}
              className="mt-1 p-2 border rounded w-full bg-white dark:bg-gray-700 text-text"
            />
          </div>

          <Button
            variant="primary"
            disabled={!original || !userTranslation}
            onClick={() => {}}
          >
            Evaluate
          </Button>

          {isLoading && <LoadingSpinner className="mt-4 mx-auto" />}
          {error && <ErrorMessage message={error} className="mt-4" />}
          {evalData && (
            <div className="mt-6 p-4 bg-gray-100 dark:bg-gray-700 rounded-lg space-y-2">
              <p className="text-text">
                <strong>Score:</strong> {evalData.score}
              </p>
              <p className="text-text">
                <strong>Corrections:</strong>{" "}
                {evalData.grammar_and_pos_corrections}
              </p>
              <p className="text-text">
                <strong>Perfect Version:</strong> {evalData.perfect_version}
              </p>
              <p className="text-text">
                <strong>Explanation:</strong> {evalData.mistakes_explanation}
              </p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};
