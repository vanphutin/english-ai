import { Send, Loader2, ChevronRight } from "lucide-react";
import { Button } from "../../common";

interface Props {
  userTranslation: string;
  setUserTranslation: (val: string) => void;
  evaluateCurrentSentence: () => void;
  handleNextSentence: () => void;
  isEvaluating: boolean;
  evaluationResult: any;
}

export const StreamTranslationInput: React.FC<Props> = ({
  userTranslation,
  setUserTranslation,
  evaluateCurrentSentence,
  handleNextSentence,
  isEvaluating,
  evaluationResult,
}) => (
  <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-2xl shadow p-6">
    <label className="block text-sm font-medium mb-3">Your Translation</label>
    <textarea
      value={userTranslation}
      onChange={(e) => setUserTranslation(e.target.value)}
      rows={3}
      placeholder="Type your English translation..."
      disabled={isEvaluating || evaluationResult !== null}
      className="w-full rounded-xl border px-3 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-none focus:ring-2 focus:ring-blue-500"
    />

    <div className="mt-4 flex gap-3">
      <Button
        variant="primary"
        className="flex-1 flex items-center justify-center rounded-xl"
        onClick={evaluateCurrentSentence}
        disabled={
          !userTranslation.trim() || isEvaluating || evaluationResult !== null
        }
      >
        {isEvaluating ? (
          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
        ) : (
          <Send className="w-4 h-4 mr-2" />
        )}
        {isEvaluating ? "Evaluating..." : "Submit"}
      </Button>

      {evaluationResult && (
        <Button
          variant="secondary"
          className="rounded-xl"
          onClick={handleNextSentence}
        >
          Next <ChevronRight className="w-4 h-4 ml-1 inline" />
        </Button>
      )}
    </div>
  </div>
);
