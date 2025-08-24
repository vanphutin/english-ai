// src/components/features/StreamVocabulary/SavedVocabularyCards.tsx
import type { VocabularyCard } from "../../../hooks/useContentGeneratorStream";
import { Card } from "../../common";
import { VocabularyCardItem } from "./VocabularyCardItem";

interface SavedVocabularyCardsProps {
  savedCards: VocabularyCard[];
  onEdit: (card: VocabularyCard) => void;
  onDelete: (id: string) => void;
}

export const SavedVocabularyCards: React.FC<SavedVocabularyCardsProps> = ({
  savedCards,
  onEdit,
  onDelete,
}) => {
  if (savedCards.length === 0) return null;

  return (
    <Card>
      <h3 className="text-xl font-semibold text-base mb-6 flex items-center">
        <span className="bg-accent text-white rounded-full w-6 h-6 flex items-center justify-center text-sm mr-3">
          {savedCards.length}
        </span>
        Saved Vocabulary Cards
      </h3>

      <div className="space-y-4">
        {savedCards.map((card, index) => (
          <VocabularyCardItem
            key={card.id + index}
            card={card}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </Card>
  );
};
