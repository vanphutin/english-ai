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
      <p className="leading-relaxed text-base">
        {sentences.map((sentence, idx) => {
          const isActive = idx === currentSentenceIndex;
          const isDone = idx < currentSentenceIndex;

          // Regex hỗ trợ tiếng Việt và tìm tiêu đề trong **...**
          const match = sentence.match(/\*\*(.*?)\*\*/u); // Thêm flag 'u' để hỗ trợ Unicode
          const hasTitle = !!match;
          const title = hasTitle ? match[1].trim() : "";

          // Xóa tiêu đề và làm sạch nội dung
          const content = hasTitle
            ? sentence.replace(/\*\*(.*?)\*\*/u, "").trim()
            : sentence.trim();

          // Kiểm tra dấu câu kết thúc (., !, ?) để tránh thêm dấu chấm dư thừa
          const endsWithPunctuation = /[.!?]$/.test(content);

          return (
            <React.Fragment key={idx}>
              {hasTitle && (
                <h2 className="text-xl font-extrabold text-blue-600 dark:text-blue-400 mb-2 text-center">
                  {title}
                </h2>
              )}
              {content && (
                <span
                  className={`transition ${
                    isActive
                      ? "from-blue-500/20 to-indigo-500/20 text-pink-500 dark:text-pink-400 font-bold"
                      : isDone
                      ? "text-white dark:text-white"
                      : "text-gray-400 dark:text-gray-500"
                  }`}
                >
                  {content}
                  {!endsWithPunctuation && "."}
                </span>
              )}{" "}
              {/* Khoảng trắng sau câu */}
            </React.Fragment>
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
