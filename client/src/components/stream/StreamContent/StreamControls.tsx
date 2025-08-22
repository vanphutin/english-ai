import { Play, Square, RotateCcw } from "lucide-react";
import { Button } from "../../common";

interface Props {
  status: "idle" | "streaming" | "stopped";
  contentType: string;
  startStream: () => void;
  stopStream: () => void;
  resetSession: () => void;
}

export const StreamControls: React.FC<Props> = ({
  status,
  contentType,
  startStream,
  stopStream,
  resetSession,
}) => (
  <div className="flex gap-3">
    {status === "idle" && (
      <Button
        variant="primary"
        className="flex-1 flex items-center justify-center rounded-xl"
        onClick={startStream}
        disabled={!contentType.trim()}
      >
        <Play className="w-4 h-4 mr-2" /> Generate Content
      </Button>
    )}
    {status === "streaming" && (
      <Button
        variant="primary"
        className="flex-1 flex items-center justify-center rounded-xl"
        onClick={stopStream}
      >
        <Square className="w-4 h-4 mr-2" /> Stop Generation
      </Button>
    )}
    {status === "stopped" && (
      <Button
        variant="secondary"
        className="flex-1 flex items-center justify-center rounded-xl"
        onClick={resetSession}
      >
        <RotateCcw className="w-4 h-4 mr-2" /> Reset Session
      </Button>
    )}
  </div>
);
