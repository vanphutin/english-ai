import { Card } from "../../common";

interface Props {
  currentSentence: string;
  currentSentenceIndex: number;
  total: number;
}

export const StreamSentenceCard: React.FC<Props> = ({
  currentSentence,
  currentSentenceIndex,
  total,
}) => (
  <Card className="p-6 bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-2xl shadow">
    <h3 className="text-sm font-medium mb-3 text-gray-600 dark:text-gray-400">
      Vietnamese Sentence ({currentSentenceIndex + 1}/{total})
    </h3>
    <p className="text-lg font-medium text-gray-900 dark:text-white">
      {currentSentence}.
    </p>
  </Card>
);
