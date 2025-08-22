// import { StreamTranslationInput } from "../../components/stream/StreamContent/StreamTranslationInput";
// import { StreamEvaluationResult } from "../../components/stream/StreamContent/StreamEvaluationResult";
// import { StreamCompletedList } from "../../components/stream/StreamContent/StreamCompletedList";
// import { StreamSentenceCard } from "../../components/stream/StreamContent/StreamSentenceCard";
import { Header } from "../../components/common";
import { StreamConfig } from "../../components/stream/StreamContent/StreamConfig";
import { StreamControls } from "../../components/stream/StreamContent/StreamControls";
import { StreamEvaluationPanel } from "../../components/stream/StreamContent/StreamEvaluationPanel";
import { StreamHeader } from "../../components/stream/StreamContent/StreamHeader";
import { StreamSentenceList } from "../../components/stream/StreamContent/StreamSentenceList";
import { useContentGeneratorStream } from "../../hooks/useContentGeneratorStream";

export const StreamContentPage: React.FC = () => {
  const {
    level,
    setLevel,
    contentType,
    setContentType,
    status,
    startStream,
    stopStream,
    resetSession,
    sentences,
    currentSentenceIndex,
    userTranslation,
    setUserTranslation,
    evaluateCurrentSentence,
    handleNextSentence,
    isEvaluating,
    evaluationResult,
    isCollapsed,
    setIsCollapsed,
    // completedSentences,
  } = useContentGeneratorStream();

  return (
    <div className="min-h-screen bg-gradient-to-b from-accent/5 to-background-light dark:from-accent-dark/10 dark:to-background-dark">
      <Header title="Stream APIs" />

      <div className="max-w-7xl mx-auto space-y-8  px-4 pt-24 pb-12">
        {/* Header */}
        <StreamHeader />

        {/* Config */}
        <StreamConfig
          level={level}
          setLevel={setLevel}
          contentType={contentType}
          setContentType={setContentType}
          status={status}
          isCollapsed={isCollapsed}
          setIsCollapsed={setIsCollapsed}
        />

        {/* Controls */}
        <StreamControls
          status={status}
          contentType={contentType}
          startStream={startStream}
          stopStream={stopStream}
          resetSession={resetSession}
        />

        {/* Progress Bar */}
        {sentences.length > 0 && (
          <div className="w-full h-2 rounded-full bg-muted overflow-hidden">
            <div
              className="h-2 bg-gradient transition-all"
              style={{
                width: `${
                  ((currentSentenceIndex + 1) / sentences.length) * 100
                }%`,
              }}
            />
          </div>
        )}

        {/* Main Content (2 columns) */}
        {sentences.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {" "}
            {/* Left 65% */}
            <div className="lg:col-span-2 space-y-6">
              <StreamSentenceList
                sentences={sentences}
                currentSentenceIndex={currentSentenceIndex}
                userTranslation={userTranslation}
                setUserTranslation={setUserTranslation}
                evaluateCurrentSentence={evaluateCurrentSentence}
                handleNextSentence={handleNextSentence}
                isEvaluating={isEvaluating}
                evaluationResult={evaluationResult}
              />
            </div>
            {/* Right 35% */}
            <div>
              <StreamEvaluationPanel evaluationResult={evaluationResult} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
