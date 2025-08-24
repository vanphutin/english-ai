// src/components/features/StreamVocabulary/VocabularyCardItem.tsx
import { Edit3, Trash2 } from "lucide-react";
import { Button } from "../../common";
import type { VocabularyCard } from "../../../hooks/useContentGeneratorStream";

interface VocabularyCardItemProps {
  card: VocabularyCard;
  onEdit: (card: VocabularyCard) => void;
  onDelete: (id: string) => void;
}

export const VocabularyCardItem: React.FC<VocabularyCardItemProps> = ({
  card,
  onEdit,
  onDelete,
}) => {
  return (
    <div className="group p-6 bg-surface rounded-2xl border border-color hover:shadow-md transition-all">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h4 className="text-xl font-bold text-base flex items-center gap-3">
            <span className="text-2xl">{card.word_en}</span>
            {card.pronunciation && (
              <span className="text-sm text-muted font-normal bg-muted px-3 py-1 rounded-full">
                {card.pronunciation}
              </span>
            )}
          </h4>
          <div className="flex gap-2 mt-2">
            <span className="text-xs px-3 py-1 bg-accent/10 text-accent rounded-full font-medium">
              {card.pos.toUpperCase()}
            </span>
            <span className="text-xs px-3 py-1 bg-muted text-base rounded-full font-medium">
              Level {card.level.toUpperCase()}
            </span>
          </div>
        </div>

        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            variant="secondary"
            onClick={() => onEdit(card)}
            className="h-9 w-9 px-0"
          >
            <Edit3 className="w-4 h-4" />
          </Button>
          <Button
            variant="danger"
            onClick={() => onDelete(card.id)}
            className="h-9 w-9 px-0"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        {/* Definitions */}
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <h5 className="text-sm font-semibold text-base">
              English Definition
            </h5>
            <p className="text-sm text-muted leading-relaxed">
              {card.definition_en}
            </p>
          </div>
          <div className="space-y-2">
            <h5 className="text-sm font-semibold text-base">
              Vietnamese Definition
            </h5>
            <p className="text-sm text-muted leading-relaxed">
              {card.definition_vi}
            </p>
          </div>
        </div>

        {/* Examples */}
        {(card.example_en || card.example_vi) && (
          <div className="grid md:grid-cols-2 gap-4 pt-3 border-t border-muted">
            {card.example_en && (
              <div className="space-y-2">
                <h5 className="text-sm font-semibold text-base">
                  Example (EN)
                </h5>
                <p className="text-sm text-muted italic bg-muted/50 p-3 rounded-lg">
                  "{card.example_en}"
                </p>
              </div>
            )}
            {card.example_vi && (
              <div className="space-y-2">
                <h5 className="text-sm font-semibold text-base">
                  Example (VI)
                </h5>
                <p className="text-sm text-muted italic bg-muted/50 p-3 rounded-lg">
                  "{card.example_vi}"
                </p>
              </div>
            )}
          </div>
        )}

        {/* Synonyms & Antonyms */}
        {(card.synonyms || card.antonyms) && (
          <div className="flex flex-wrap gap-4 pt-3 border-t border-muted">
            {card.synonyms && (
              <div className="space-y-2">
                <h5 className="text-sm font-semibold text-success">
                  ✓ Synonyms
                </h5>
                <div className="flex flex-wrap gap-1">
                  {card.synonyms.split(",").map((syn, i) => (
                    <span
                      key={i}
                      className="text-xs px-2 py-1 bg-success/10 text-success rounded-md"
                    >
                      {syn.trim()}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {card.antonyms && (
              <div className="space-y-2">
                <h5 className="text-sm font-semibold text-error">✗ Antonyms</h5>
                <div className="flex flex-wrap gap-1">
                  {card.antonyms.split(",").map((ant, i) => (
                    <span
                      key={i}
                      className="text-xs px-2 py-1 bg-error/10 text-error rounded-md"
                    >
                      {ant.trim()}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
