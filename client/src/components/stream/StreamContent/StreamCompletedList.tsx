import { Card } from "../../common";

interface CompletedSentence {
  vietnamese: string;
  userTranslation: string;
  evaluation: {
    score: number;
    perfect_version: string;
  };
}

interface Props {
  completedSentences: CompletedSentence[];
}

export const StreamCompletedList: React.FC<Props> = ({
  completedSentences,
}) => (
  <Card className="p-6 bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-2xl shadow">
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-lg font-semibold">
        Completed ({completedSentences.length})
      </h3>
      <div className="text-sm text-gray-500 dark:text-gray-400">
        Avg:{" "}
        {Math.round(
          completedSentences.reduce(
            (sum, item) => sum + item.evaluation.score,
            0
          ) / completedSentences.length
        )}
        /100
      </div>
    </div>

    <div className="space-y-3 max-h-80 overflow-y-auto">
      {completedSentences.map((item, index) => (
        <div key={index} className="p-4 rounded-xl bg-gray-50 dark:bg-gray-700">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              Sentence {index + 1}
            </span>
            <span
              className={`px-2 py-1 rounded text-xs font-bold ${
                item.evaluation.score >= 80
                  ? "bg-green-100 text-green-800"
                  : item.evaluation.score >= 60
                  ? "bg-yellow-100 text-yellow-800"
                  : "bg-red-100 text-red-800"
              }`}
            >
              {item.evaluation.score}/100
            </span>
          </div>
          <p className="text-sm">
            <strong>VI:</strong> {item.vietnamese}
          </p>
          <p className="text-sm">
            <strong>Your:</strong> {item.userTranslation}
          </p>
          <p className="text-sm text-green-600 dark:text-green-400">
            <strong>Perfect:</strong> {item.evaluation.perfect_version}
          </p>
        </div>
      ))}
    </div>
  </Card>
);
