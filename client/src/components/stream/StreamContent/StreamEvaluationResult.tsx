import { Card } from "../../common";

interface Props {
  evaluationResult: {
    score: number;
    perfect_version: string;
    grammar_and_pos_corrections?: string;
    mistakes_explanation?: string;
  };
}

export const StreamEvaluationResult: React.FC<Props> = ({
  evaluationResult,
}) => (
  <Card className="p-6 bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-2xl shadow">
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-lg font-semibold">Evaluation Results</h3>
      <div
        className={`px-3 py-1 rounded-full text-sm font-bold ${
          evaluationResult.score >= 80
            ? "bg-green-100 text-green-800"
            : evaluationResult.score >= 60
            ? "bg-yellow-100 text-yellow-800"
            : "bg-red-100 text-red-800"
        }`}
      >
        {evaluationResult.score}/100
      </div>
    </div>

    <div className="space-y-4 text-sm">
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
          <strong>Explanation:</strong> {evaluationResult.mistakes_explanation}
        </p>
      )}
    </div>
  </Card>
);
