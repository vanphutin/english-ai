import type { EvaluationResult } from "../../../api/types/evaluationResult";
import { Card } from "../../common";

interface Props {
  evaluationResult: EvaluationResult | null;
}

export const StreamEvaluationPanel: React.FC<Props> = ({
  evaluationResult,
}) => {
  if (!evaluationResult) {
    return (
      <Card className="p-6 h-full flex items-center justify-center text-gray-500 dark:text-gray-400">
        Waiting for your submission...
      </Card>
    );
  }

  return (
    <Card className="p-6 rounded-2xl shadow-lg backdrop-blur-md bg-white/80 dark:bg-dark-700/60 space-y-4">
      {!evaluationResult ? (
        <p className="text-gray-500 dark:text-gray-400 text-center">
          ✨ Submit your translation to see AI feedback
        </p>
      ) : (
        <>
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              AI Feedback
            </h3>
            <span
              className={`px-4 py-1 rounded-full text-sm font-bold shadow ${
                evaluationResult.score >= 80
                  ? "bg-green-500/20 text-green-800 dark:text-green-300"
                  : evaluationResult.score >= 60
                  ? "bg-yellow-500/20 text-yellow-800 dark:text-yellow-300"
                  : "bg-red-500/20 text-red-800 dark:text-red-300"
              }`}
            >
              {evaluationResult.score}/100
            </span>
          </div>
          <div className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
            <p>
              <strong>Perfect:</strong> {evaluationResult.perfect_version}
            </p>
            {evaluationResult.grammar_and_pos_corrections && (
              <p>
                <strong>Corrections:</strong>{" "}
                {evaluationResult.grammar_and_pos_corrections}
              </p>
            )}
            {evaluationResult.mistakes_explanation && (
              <p>
                <strong>Explanation:</strong>{" "}
                {evaluationResult.mistakes_explanation}
              </p>
            )}
            {evaluationResult.structure_grammar && (
              <p>
                <strong>Structure grammar:</strong>
                {evaluationResult.structure_grammar}
              </p>
            )}
          </div>
        </>
      )}
    </Card>
  );
};
