// src/components/features/StreamVocabulary/VocabularyEmptyState.tsx
import { Sparkles } from "lucide-react";
import { Card } from "../../common";

export const VocabularyEmptyState: React.FC = () => {
  return (
    <Card>
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-gradient mx-auto rounded-2xl flex items-center justify-center mb-4">
          <Sparkles className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-lg font-semibold text-base mb-2">
          Start Building Your Vocabulary
        </h3>
        <p className="text-muted mb-6 max-w-md mx-auto">
          Enter any English word above and let AI generate a comprehensive
          vocabulary card with definitions, examples, and more.
        </p>
        <div className="flex justify-center gap-4 text-sm text-muted">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 bg-accent rounded-full"></span>
            AI-powered definitions
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 bg-success rounded-full"></span>
            Bilingual examples
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 bg-warning rounded-full"></span>
            Synonyms & antonyms
          </span>
        </div>
      </div>
    </Card>
  );
};
