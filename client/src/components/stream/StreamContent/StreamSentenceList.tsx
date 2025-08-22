import React from "react";
import { Loader2, Send } from "lucide-react";
import type { EvaluationResult } from "../../../api/types/evaluationResult";

interface Props {
  sentences: string[];
  currentSentenceIndex: number;
  userTranslation: string;
  setUserTranslation: (v: string) => void;
  evaluateCurrentSentence: () => void;
  handleNextSentence: () => void;
  isEvaluating: boolean;
  evaluationResult: EvaluationResult | null;
}

export const StreamSentenceList: React.FC<Props> = ({
  sentences,
  currentSentenceIndex,
  userTranslation,
  setUserTranslation,
  evaluateCurrentSentence,
  handleNextSentence,
  isEvaluating,
  evaluationResult,
}) => {
  return (
    <div className="p-6 rounded-xl border-2 border-muted bg-surface shadow-md space-y-4">
      {/* Toàn bộ đoạn văn */}
      <p className="leading-relaxed text-base flex flex-wrap gap-1">
        {sentences.map((sentence, idx) => {
          const isActive = idx === currentSentenceIndex;
          const isDone = idx < currentSentenceIndex;
          // const isLocked = idx > currentSentenceIndex;

          return (
            <span
              key={idx}
              className={`transition rounded-md ${
                isActive
                  ? " from-blue-500/20 to-indigo-500/20 text-pink-500 dark:text-pink-400 font-bold  "
                  : isDone
                  ? "  text-white dark:text-white"
                  : " text-gray-400 dark:text-gray-500"
              }`}
            >
              {sentence}.
            </span>
          );
        })}
      </p>

      {/* Ô nhập chỉ cho câu active */}
      {sentences[currentSentenceIndex] && (
        <div className="space-y-3">
          <label className="text-sm text-muted block">
            Translate the highlighted sentence:
          </label>
          <textarea
            value={userTranslation}
            onChange={(e) => setUserTranslation(e.target.value)}
            rows={3}
            placeholder="Type your English translation..."
            className="w-full p-3 rounded-lg border border-color bg-bg text-base focus:ring-2 focus:ring-accent disabled:opacity-50"
            disabled={isEvaluating || !!evaluationResult}
          />

          <div className="flex gap-3">
            <button
              onClick={evaluateCurrentSentence}
              disabled={
                !userTranslation.trim() || isEvaluating || !!evaluationResult
              }
              className="flex items-center justify-center px-4 py-2 rounded-lg bg-accent text-white hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isEvaluating ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Send className="w-4 h-4 mr-2" />
              )}
              {isEvaluating ? "Evaluating..." : "Submit"}
            </button>

            {evaluationResult && (
              <button
                onClick={handleNextSentence}
                className="px-4 py-2 rounded-lg bg-muted hover:opacity-80"
              >
                Next →
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
