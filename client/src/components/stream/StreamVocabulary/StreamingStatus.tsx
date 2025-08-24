// src/components/features/StreamVocabulary/StreamingStatus.tsx
import { Button, LoadingSpinner } from "../../common";

interface StreamingStatusProps {
  onStop: () => void;
}

export const StreamingStatus: React.FC<StreamingStatusProps> = ({ onStop }) => {
  return (
    <div className="flex items-center justify-center py-8">
      <div className="text-center space-y-3">
        <LoadingSpinner size={32} className="mx-auto" />
        <p className="text-muted animate-pulse">
          AI is generating vocabulary data...
        </p>
        <Button variant="secondary" onClick={onStop} className="text-sm">
          Stop Generation
        </Button>
      </div>
    </div>
  );
};
