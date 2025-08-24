// src/components/features/StreamVocabulary/VocabularyInputForm.tsx
import { Wand2 } from "lucide-react";
import { Button, LoadingSpinner } from "../../common";

interface VocabularyInputFormProps {
  inputWord: string;
  setInputWord: (word: string) => void;
  onGenerate: () => void;
  isLoading: boolean;
  disabled?: boolean;
}

export const VocabularyInputForm: React.FC<VocabularyInputFormProps> = ({
  inputWord,
  setInputWord,
  onGenerate,
  isLoading,
  disabled = false,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
      <div>
        <label className="block text-sm font-medium text-base mb-2">
          English Word *
        </label>
        <input
          type="text"
          value={inputWord}
          onChange={(e) => setInputWord(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onGenerate()}
          className="w-full px-4 py-3 border border-color rounded-xl bg-surface text-base focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
          placeholder="Enter a word to generate..."
          disabled={disabled || isLoading}
        />
      </div>

      <Button
        onClick={onGenerate}
        disabled={!inputWord.trim() || isLoading || disabled}
        isLoading={isLoading}
        className="h-12"
      >
        {isLoading ? (
          <>
            <LoadingSpinner className="mr-2 h-4 w-4" />
            Generating...
          </>
        ) : (
          <>
            <Wand2 className="w-4 h-4 mr-2" />
            Generate with AI
          </>
        )}
      </Button>
    </div>
  );
};
